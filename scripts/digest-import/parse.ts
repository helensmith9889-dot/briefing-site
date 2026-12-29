import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  BLOCKED_HANDLES,
  guestSourceFromHandle,
  guestSourceFromUrl,
  isBlockedHandle,
  isBlockedUrl,
  pickCanonical,
  sourceFromHandle,
  sourceFromUrl,
} from './allowlist.ts';
import type { SourceMeta } from '../../src/lib/sources.ts';
import {
  cleanText,
  extractStatusId,
  extractUrls,
  isHeadingLike,
  slugFor,
  stripChrome,
  takeSentences,
} from './text.ts';
import type { FilteredItem, FullPair, PublicItem } from './types.ts';
import { pairsToBlocks } from '../../src/lib/pairs-blocks.ts';
import { isValidHttpUrl, looksLikeChinese } from '../../src/lib/article.ts';

export type FrontItem = {
  num: string;
  title: string;
  body: string;
  eRefs: string[];
  urls: string[];
};

export type BilingualChunk = {
  original: string;
  zh: string;
  statusId?: string;
  heading?: string;
  quoted?: boolean;
};

export type EvidenceBlock = {
  id: string;
  header: string;
  body: string;
  handles: string[];
  urls: string[];
  imageUrls: { url: string; alt: string }[];
  chunks: BilingualChunk[];
  sidecars: string[];
};

const DATE_RE = /(\d{4}-\d{2}-\d{2})/;
const ITEM_START_RE = /^(?:#{1,3}\s+)?(\d+)\.\s+(.+)$/;
const EVID_START_RE = /^(?:#{1,3}\s+)?(E\d+[a-z]?)\s*[·.]\s+(.+)$/;
const STATUS_IN_HEADING_RE = /(\d{15,19})/;
const SIDECAR_RE = /(?:附件|见附件|另附)\s*`?([A-Za-z0-9._-]+\.md)`?|`((?:E\d+[a-z]?-)[A-Za-z0-9._-]+\.md)`/g;
const QUOTE_HEADING_RE = /所引|引用的名单外|引用帖(?!文)|转引/;
// 「原文」必须是小节标题本身（可带括号说明或冒号），不能当前缀。
// 否则 sidecar 里的「### 原文中的代码块」会把英文正文冲掉。
const ORIG_START_RE =
  /^(?:#{1,3}\s+)?(?:实质原文|主帖实质原文|续帖\s*\d*\s*实质原文|原文)(?=$|[（(：:\s])(?:[（(][^）)]+[）)])?[：:]?\s*(.*)$/;
const ZH_START_RE =
  /^(?:#{1,3}\s+)?(?:对应中文翻译|对应中文译文|对应中文|中文翻译|中文译文|译文)[：:]?\s*(.*)$/;

export function splitFrontEvidence(text: string): { front: string; evidence: string } {
  const markers = [
    '\n# 后层证据',
    '\n## 后层证据',
    '\n## 后层：原文、译文与链接',
    '\n后层证据\n',
    '\n后层证据',
  ];
  let idx = -1;
  for (const m of markers) {
    const i = text.indexOf(m);
    if (i >= 0 && (idx < 0 || i < idx)) idx = i;
  }
  if (idx >= 0) return { front: text.slice(0, idx), evidence: text.slice(idx) };
  const dashed = text.search(/\n---\s*\n+后层/);
  if (dashed >= 0) return { front: text.slice(0, dashed), evidence: text.slice(dashed) };
  return { front: text, evidence: '' };
}

export function extractDate(text: string, fallback?: string): string | undefined {
  const heading = text.match(/早报[^\n]*?(\d{4}-\d{2}-\d{2})/);
  if (heading) return heading[1];
  const any = text.match(DATE_RE);
  return fallback || any?.[1];
}

function upcomingHas(lines: string[], start: number, test: RegExp, window = 12): boolean {
  let seen = 0;
  for (let i = start + 1; i < lines.length && seen < window; i++) {
    const t = lines[i].trim();
    if (!t) continue;
    seen++;
    if (test.test(t)) return true;
  }
  return false;
}

function looksLikeEditorialItem(lines: string[], i: number, lastNum: number): boolean {
  const m = lines[i].match(ITEM_START_RE);
  if (!m) return false;
  const num = Number(m[1]);
  if (!Number.isFinite(num) || num < 1) return false;
  if (lastNum === 0 && num !== 1) return false;
  if (lastNum > 0 && num !== lastNum + 1) return false;
  return upcomingHas(lines, i, /^(放在第|放在第一)/, 4);
}

function isItemsEnd(line: string): boolean {
  const t = line.trim();
  return (
    /^#{1,3}\s*未覆盖/.test(t) ||
    /^未覆盖与范围/.test(t) ||
    /^未覆盖/.test(t) ||
    /^五个网站都读到/.test(t) ||
    /^X 15 个账号全部读到/.test(t) ||
    /^X 这边/.test(t)
  );
}

export function parseFrontItems(front: string): FrontItem[] {
  const lines = front.split('\n');
  const items: FrontItem[] = [];
  let current: { num: string; title: string; lines: string[] } | null = null;

  const push = () => {
    if (!current) return;
    const body = current.lines.join('\n').trim();
    const blob = `${current.title}\n${body}`;
    items.push({
      num: current.num,
      title: current.title.replace(/（补发现）/g, '').trim(),
      body,
      eRefs: [...new Set((blob.match(/\bE\d+[a-z]?\b/g) || []).map((e) => e.toUpperCase()))],
      urls: extractUrls(blob),
    });
    current = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const m = line.match(ITEM_START_RE);
    const lastNum = current ? Number(current.num) : items.length ? Number(items[items.length - 1].num) : 0;
    if (m && looksLikeEditorialItem(lines, i, lastNum)) {
      push();
      current = { num: m[1], title: m[2].trim(), lines: [] };
      continue;
    }
    if (current && isItemsEnd(line)) {
      push();
      break;
    }
    if (current) current.lines.push(line);
  }
  push();
  return items;
}

export function parseEvidenceBlocks(evidence: string): EvidenceBlock[] {
  const lines = evidence.split('\n');
  const starts: { i: number; id: string; header: string }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(EVID_START_RE);
    if (m) starts.push({ i, id: m[1].toUpperCase(), header: m[2].trim() });
  }
  const blocks: EvidenceBlock[] = [];
  for (let s = 0; s < starts.length; s++) {
    const start = starts[s];
    const end = s + 1 < starts.length ? starts[s + 1].i : lines.length;
    const body = lines.slice(start.i + 1, end).join('\n');
    const headerHandles = [...start.header.matchAll(/@([A-Za-z0-9_]+)/g)].map((m) => m[1]);
    const urls = extractUrls(`${start.header}\n${body}`).filter(
      (u) => !/t\.co\//.test(u) && !/youtube\.com|youtu\.be/.test(u),
    );
    const imageUrls = extractImageUrls(body);
    const sidecars = [...`${start.header}\n${body}`.matchAll(SIDECAR_RE)].map(
      (m) => m[1] || m[2],
    );
    blocks.push({
      id: start.id,
      header: start.header,
      body,
      handles: headerHandles,
      urls,
      imageUrls,
      chunks: extractChunks(body),
      sidecars: [...new Set(sidecars.filter(Boolean))],
    });
  }
  return blocks;
}

const IMAGE_LABEL_RE = /(?:图\s*URL|图片|配图|截图|附图)/i;
const ANY_HTTP_URL_RE = /https?:\/\/[^\s)\]>'"，）。]+/gi;
const IMAGE_EXT_RE = /\.(?:png|jpe?g|webp|gif)$/i;

function cleanUrl(raw: string): string {
  return raw.replace(/[).,;，）。]+$/g, '');
}

/** DIGEST 标明的可下载图：有图扩展名、X 媒体，或 Cloudinary 图片投递。 */
function isDownloadableImageUrl(url: string): boolean {
  const pathOnly = url.split('?')[0];
  if (IMAGE_EXT_RE.test(pathOnly)) return true;
  if (/^https?:\/\/pbs\.twimg\.com\//i.test(url)) return true;
  if (/^https?:\/\/res\.cloudinary\.com\/[^/]+\/image\//i.test(url)) return true;
  return false;
}

const LIST_ITEM_RE = /^(\s*)(?:[-*+]|\d+\.)\s+(.*)$/;

function urlsOnLine(line: string): string[] {
  return [...line.matchAll(ANY_HTTP_URL_RE)].map((m) => cleanUrl(m[0]));
}

function extractImageUrls(body: string): { url: string; alt: string }[] {
  const out: { url: string; alt: string }[] = [];
  const seen = new Set<string>();
  const add = (url: string, alt: string) => {
    if (!url || seen.has(url) || !isDownloadableImageUrl(url)) return;
    seen.add(url);
    out.push({ url, alt });
  };

  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!IMAGE_LABEL_RE.test(line)) continue;
    const onLine = urlsOnLine(line);
    for (const url of onLine) {
      const idx = line.indexOf(url);
      const ctx = idx >= 0 ? line.slice(Math.max(0, idx - 40), idx + url.length) : line;
      add(url, guessAlt(ctx));
    }
    // 标签单独一行、URL 在下面的列表项里（如 Netflix「图 URL：」+ 缩进的 CDN .png）。
    // 只在标签行本身没有 URL 时继续；列表一结束或遇到非配图链接就停。
    if (onLine.length > 0) continue;
    while (i + 1 < lines.length) {
      const next = lines[i + 1];
      if (!next.trim()) break;
      const item = next.match(LIST_ITEM_RE);
      if (!item) break;
      const downloadable = urlsOnLine(item[2]).filter((u) => isDownloadableImageUrl(u));
      if (downloadable.length === 0) break;
      for (const url of downloadable) add(url, guessAlt(next));
      i += 1;
    }
  }

  // 无「图 URL」标签时，仍收下后层里的 X 媒体（历史 DIGEST 写法）。
  for (const m of body.matchAll(/https:\/\/pbs\.twimg\.com\/[^\s)\]>'"，）。]+/g)) {
    add(cleanUrl(m[0]), '原帖配图');
  }
  return out;
}

function guessAlt(context: string): string {
  if (/视频/.test(context)) return '视频预览帧';
  if (/截图/.test(context)) return '原帖截图';
  if (/封面|cover/i.test(context)) return 'article cover';
  return '原帖配图';
}

/** DIGEST 结构小节，不是文章正文里的标题。 */
function isDigestStructureHeading(line: string): boolean {
  return /^(?:#{1,3}\s+)?(?:附图|续帖|所引|引用的名单外|转写)/.test(line.trim());
}

/** 后层条目元数据，不是译文正文。 */
function isDigestMetadataLine(line: string): boolean {
  const t = line.trim();
  if (/^(?:-\s*)?(?:原始链接|发布时间|完整度)[：:]/.test(t)) return true;
  if (/^-\s*来源[：:]/.test(t)) return true;
  return false;
}

export function extractChunks(body: string): BilingualChunk[] {
  const lines = body.split('\n');
  const chunks: BilingualChunk[] = [];
  let statusId: string | undefined;
  let heading: string | undefined;
  let quoted = false;
  let mode: 'idle' | 'orig' | 'zh' = 'idle';
  let orig: string[] = [];
  let zh: string[] = [];

  const flush = () => {
    const original = stripChrome(orig.join('\n'));
    const zhText = stripChrome(zh.join('\n'));
    orig = [];
    zh = [];
    mode = 'idle';
    if (!original && !zhText) return;
    if (!original) {
      throw new Error('original text is missing');
    }
    if (!zhText && !looksLikeChinese(original)) {
      throw new Error('non-Chinese article is missing translation');
    }
    if (quoted) return;
    if (original.length < 8 && zhText.length < 8) return;
    chunks.push({ original, zh: zhText, statusId, heading, quoted });
  };

  for (const line of lines) {
    const origM = line.match(ORIG_START_RE);
    const zhM = line.match(ZH_START_RE);
    const statusHit = line.match(STATUS_IN_HEADING_RE);
    const markdownHead = /^(?:#{1,3}\s+)/.test(line);
    const digestStructureHead = isDigestStructureHeading(line);
    const sectionHead =
      markdownHead ||
      (statusHit && /主帖|续帖|规则|回复|作者/.test(line));

    if (origM && !zhM) {
      if (mode !== 'idle') flush();
      mode = 'orig';
      orig = [];
      zh = [];
      if (sectionHead) {
        heading = line.replace(/^#{1,3}\s+/, '').trim();
        quoted = QUOTE_HEADING_RE.test(heading);
      }
      if (statusHit) statusId = statusHit[1];
      if (origM[1].trim()) orig.push(origM[1].trim());
      continue;
    }
    if (zhM) {
      if (mode === 'zh') flush();
      mode = 'zh';
      if (zhM[1].trim()) zh.push(zhM[1].trim());
      continue;
    }

    if (sectionHead) {
      // DIGEST 后层会在「### 原文」块里写「主帖 123 / 作者续帖 123」。
      // 这些不是新的双语小节，不能在译文出现前把原文冲掉。
      if (!markdownHead && (mode === 'orig' || mode === 'zh')) {
        if (mode === 'orig') orig.push(line);
        else zh.push(line);
        if (statusHit) statusId = statusHit[1];
        continue;
      }
      // 站点文章正文里的 # / ## / ### 标题（如 LeadDev）不是 DIGEST 小节。
      if (markdownHead && !digestStructureHead && (mode === 'orig' || mode === 'zh')) {
        if (mode === 'orig') orig.push(line);
        else zh.push(line);
        continue;
      }
      if (mode !== 'idle') flush();
      heading = line.replace(/^#{1,3}\s+/, '').trim();
      if (statusHit) statusId = statusHit[1];
      quoted = QUOTE_HEADING_RE.test(heading);
      continue;
    }

    if (mode === 'orig') {
      orig.push(line);
    } else if (mode === 'zh') {
      // 只把后层元数据列表当结束，不把译文里的「来源：…」当成截断。
      if (isDigestMetadataLine(line) && stripChrome(zh.join('\n'))) {
        flush();
        continue;
      }
      if (/^---+\s*$/.test(line) && stripChrome(zh.join('\n'))) {
        flush();
        continue;
      }
      zh.push(line);
    }
  }
  flush();
  return chunks;
}

export function discoverSidecar(
  digestPath: string,
  filename: string,
): string | undefined {
  const dir = path.dirname(digestPath);
  const candidates = [
    path.join(dir, filename),
    path.join(dir, 'attachments', filename),
    path.join(dir, 'assets', filename),
  ];
  return candidates.find((p) => existsSync(p));
}

function pairsFromChunks(chunks: BilingualChunk[], statusId?: string): FullPair[] {
  const matched = statusId
    ? chunks.filter((c) => !c.statusId || c.statusId === statusId)
    : chunks;
  const source = matched.length ? matched : chunks;
  const pairs: FullPair[] = [];
  for (const c of source) {
    pairs.push(...expandPair(c.original, c.zh));
  }
  return pairs.filter((p) => p.original.trim() && p.zh.trim());
}

function expandPair(original: string, zh: string): FullPair[] {
  const oParts = splitParas(original);
  const zParts = splitParas(zh);
  if (oParts.length > 1 && oParts.length === zParts.length) {
    return oParts.map((o, i) => ({ original: o, zh: zParts[i] }));
  }
  if (oParts.length > 1 && Math.abs(oParts.length - zParts.length) <= 1 && zParts.length > 1) {
    const n = Math.min(oParts.length, zParts.length);
    const out = [];
    for (let i = 0; i < n; i++) out.push({ original: oParts[i], zh: zParts[i] });
    if (oParts.length > n) {
      out[out.length - 1].original += `\n\n${oParts.slice(n).join('\n\n')}`;
    }
    if (zParts.length > n) {
      out[out.length - 1].zh += `\n\n${zParts.slice(n).join('\n\n')}`;
    }
    return out;
  }
  return [{ original: cleanText(original), zh: cleanText(zh) }];
}

function splitParas(text: string): string[] {
  const cleaned = cleanText(text);
  const numbered = cleaned.split(/\n(?=\d+\.\s)/).map((p) => p.trim()).filter(Boolean);
  if (numbered.length >= 4) return numbered;
  return cleaned.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

function excerptFromPairs(pairs: FullPair[]): { excerpt: string; excerptZh: string } {
  const usable = pairs.filter((p) => {
    const o = stripLeadingUrls(p.original);
    if (!o) return false;
    if (isChromeLineish(o)) return false;
    if (isHeadingLike(o) && o.length < 120) return false;
    return true;
  });
  const laterLong = usable.find((p) => stripLeadingUrls(p.original).length >= 180);
  const firstLen = usable[0] ? stripLeadingUrls(usable[0].original).length : 0;
  const laterLen = laterLong ? stripLeadingUrls(laterLong.original).length : 0;
  const startIdx =
    firstLen > 0 &&
    laterLong &&
    laterLen > firstLen * 1.8 &&
    firstLen < 250
      ? usable.indexOf(laterLong)
      : 0;
  const source = startIdx >= 0 ? usable.slice(startIdx) : usable;
  const orig: string[] = [];
  const zh: string[] = [];
  for (const p of source) {
    orig.push(stripLeadingUrls(p.original));
    zh.push(stripLeadingUrls(p.zh));
    const joined = orig.join(' ');
    if (joined.length >= 280 || orig.length >= 3) break;
  }
  const excerpt = takeSentences(orig.join('\n\n') || pairs[0]?.original || '', 3);
  const excerptZh = takeSentences(zh.join('\n\n') || pairs[0]?.zh || '', 3);
  return { excerpt, excerptZh };
}

function stripLeadingUrls(text: string): string {
  return cleanText(
    text
      .split('\n')
      .filter((l) => !/^https?:\/\/\S+$/i.test(l.trim()))
      .join('\n'),
  );
}

function isChromeLineish(text: string): boolean {
  const t = text.trim();
  return /^Learn more\b/i.test(t) || /^full talk:/i.test(t) || /^https?:\/\/\S+$/i.test(t);
}

function summaryFromFront(body: string, title: string): string[] {
  let text = body.replace(/来源见后层[^\n]+/g, '').replace(/详见后层证据[^\n]+/g, '');
  text = text.replace(/https?:\/\/\S+/g, '');
  const paras = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const bullets: string[] = [];
  const pushSent = (s: string) => {
    const t = s.replace(/^\*\*[^*]+\*\*[：:]?\s*/, '').trim();
    if (t.length < 10) return;
    if (/^(放在第|证据是|完整原文|来源)/.test(t)) return;
    if (bullets.includes(t)) return;
    bullets.push(takeSentences(t, 1, 220));
  };
  for (const p of paras) {
    if (/^她的七组|^他的七组|^\d+\.\s+\S+：/.test(p) && p.length > 80) continue;
    if (p.startsWith('- ')) {
      for (const line of p.split('\n')) {
        if (line.trim().startsWith('- ')) pushSent(line.trim().slice(2));
      }
      if (bullets.length >= 5) break;
      continue;
    }
    const sents = p.split(/(?<=[。！？])\s*/).map((s) => s.trim()).filter(Boolean);
    for (const s of sents) {
      if (/^放在第/.test(s) || /^放在第一/.test(s)) continue;
      pushSent(s);
      if (bullets.length >= 5) break;
    }
    if (bullets.length >= 5) break;
  }
  return bullets.slice(0, 5).filter(Boolean).length
    ? bullets.slice(0, 5)
    : [takeSentences(title, 1, 120)];
}

type Catalog = {
  slugByCanonical: Map<string, string>;
};

export function buildDayItems(opts: {
  date: string;
  digestPath: string;
  frontItems: FrontItem[];
  evidence: EvidenceBlock[];
  catalog: Catalog;
}): { items: PublicItem[]; filtered: FilteredItem[]; warnings: string[] } {
  const evidMap = new Map(opts.evidence.map((e) => [e.id, e]));
  const items: PublicItem[] = [];
  const filtered: FilteredItem[] = [];
  const warnings: string[] = [];
  const usedSlugs = new Set<string>();

  for (const front of opts.frontItems) {
    const evids = front.eRefs.map((id) => evidMap.get(id)).filter(Boolean) as EvidenceBlock[];
    const blob = [front.title, front.body, ...evids.map((e) => `${e.header}\n${e.body}`)].join('\n');

    const candidates = collectCanonicals(front, evids);
    if (candidates.length === 0) {
      const blockedHits = [...blob.matchAll(/@([A-Za-z0-9_]+)/g)]
        .map((m) => m[1])
        .filter((h) => isBlockedHandle(h));
      filtered.push({
        date: opts.date,
        title: front.title,
        reason: blockedHits.length > 0 ? `名单外 @${blockedHits[0]}` : '无法解析可发布的原文链接',
        urls: extractUrls(blob).slice(0, 4),
      });
      continue;
    }

    const split = candidates.length > 1;
    for (const cand of candidates) {
      const src = cand.source;
      const chunks = evids.flatMap((e) => e.chunks);
      const statusId = extractStatusId(cand.canonicalUrl);
      let pairs = pairsFromChunks(chunks, statusId);
      if (pairs.length === 0) pairs = pairsFromChunks(chunks);
      const { excerpt, excerptZh } = excerptFromPairs(pairs);
      const theme = split ? `${src.name}：${front.title}` : front.title;
      const slug = uniqueSlug(cand.canonicalUrl, src.id, opts.catalog, usedSlugs);
      usedSlugs.add(slug);
      const images = evids.flatMap((e) =>
        e.imageUrls
          .filter((img) => isImageForCanonical(img.url, cand.canonicalUrl, e, statusId))
          .map((img) => ({
            src: img.url,
            alt: img.alt,
            canonicalUrl: cand.canonicalUrl,
          })),
      );
      if (!excerpt) {
        throw new Error(`${opts.date} ${slug}: original text is missing`);
      }
      if (!cand.canonicalUrl || !isValidHttpUrl(cand.canonicalUrl)) {
        throw new Error(`${opts.date} ${slug}: canonicalUrl is missing or invalid`);
      }
      const sourcePairs = pairs.length ? pairs : [{ original: excerpt, zh: excerptZh || excerpt }];
      const converted = pairsToBlocks(sourcePairs);
      if (converted.lang !== 'zh') {
        const missingZh = converted.blocks.some(
          (b) =>
            (b.type === 'paragraph' || b.type === 'heading' || b.type === 'quote') &&
            b.original.trim() &&
            !(b.translation && b.translation.trim()),
        );
        if (missingZh) {
          throw new Error(`${opts.date} ${slug}: non-Chinese article is missing translation`);
        }
      }
      items.push({
        date: opts.date,
        sourceId: src.id,
        sourceName: src.name,
        sourceUrl: src.url,
        canonicalUrl: cand.canonicalUrl,
        slug,
        theme,
        excerpt: excerpt.slice(0, 900),
        excerptZh: (excerptZh || excerpt).slice(0, 900),
        summary: summaryFromFront(front.body, front.title),
        images,
        pairs: sourcePairs,
        lang: converted.lang,
        blocks: converted.blocks,
      });
    }
  }

  return { items, filtered, warnings };
}

function uniqueSlug(
  canonicalUrl: string,
  sourceId: string,
  catalog: Catalog,
  used: Set<string>,
): string {
  const reused = catalog.slugByCanonical.get(canonicalUrl);
  if (reused && !used.has(reused)) return reused;
  let slug = slugFor(sourceId, canonicalUrl);
  if (!used.has(slug)) return slug;
  let n = 2;
  while (used.has(`${slug}-${n}`)) n++;
  return `${slug}-${n}`;
}

type CanonicalCandidate = { source: SourceMeta; canonicalUrl: string };

function pushCanonical(
  out: CanonicalCandidate[],
  seen: Set<string>,
  source: SourceMeta,
  url: string,
): void {
  if (!url || seen.has(url)) return;
  if (isBlockedUrl(url)) return;
  if (!/status\/\d+/i.test(url) && source.platform === 'X') return;
  seen.add(url);
  out.push({ source, canonicalUrl: url });
}

function collapseSameSource(out: CanonicalCandidate[]): CanonicalCandidate[] {
  const distinctSources = new Set(out.map((c) => c.source.id.toLowerCase()));
  if (distinctSources.size === 1 && out.length > 1) return [out[0]];
  return out;
}

function collectCanonicals(front: FrontItem, evids: EvidenceBlock[]): CanonicalCandidate[] {
  const frontSourceLine =
    front.body.match(/来源见后层[^\n]+/)?.[0] ||
    front.body.match(/详见后层证据[^\n]+/)?.[0] ||
    '';
  const preferredUrls = extractUrls(frontSourceLine);
  const allUrls = [
    ...preferredUrls,
    ...evids.flatMap((e) => {
      const originalLine = e.body.match(/原始链接[：:]?\s*\n?([\s\S]{0,800})/);
      return originalLine ? extractUrls(originalLine[1]) : e.urls;
    }),
    ...front.urls,
  ];
  const out: CanonicalCandidate[] = [];
  const seen = new Set<string>();
  const consider = preferredUrls.length ? preferredUrls : allUrls;
  for (const url of consider) {
    const src = sourceFromUrl(url);
    if (!src) continue;
    pushCanonical(out, seen, src, url);
  }
  // One editorial item + one listed author → keep the first canonical (thread/event).
  // Split only when multiple listed sources share the item (e.g. poteto + dexhorthy).
  let collapsed = collapseSameSource(out);
  if (collapsed.length > 0) return collapsed;

  // DIGEST 入选条目即使作者不在固定 27 源表里也要上站。不把这些作者写进源表。
  for (const url of consider) {
    const src = guestSourceFromUrl(url);
    if (!src) continue;
    pushCanonical(out, seen, src, url);
  }
  collapsed = collapseSameSource(out);
  if (collapsed.length > 0) return collapsed;

  for (const e of evids) {
    for (const h of e.handles) {
      const src = sourceFromHandle(h) ?? guestSourceFromHandle(h);
      if (!src) continue;
      const canonical = pickCanonical(e.urls.concat(front.urls), src.id);
      if (!canonical) continue;
      pushCanonical(out, seen, src, canonical);
    }
  }
  return collapseSameSource(out);
}

function isImageForCanonical(
  _imageUrl: string,
  canonicalUrl: string,
  evid: EvidenceBlock,
  statusId?: string,
): boolean {
  if (evid.urls.filter((u) => sourceFromUrl(u)).length <= 1) return true;
  if (!statusId) return true;
  const idx = evid.body.indexOf(_imageUrl);
  if (idx < 0) return true;
  const window = evid.body.slice(Math.max(0, idx - 400), idx + 80);
  if (window.includes(statusId)) return true;
  if (window.includes(extractStatusId(canonicalUrl) || '')) return true;
  // If the image sits in a subsection for this status, keep it; otherwise keep for first candidate only
  return !STATUS_IN_HEADING_RE.test(window);
}

export function parseDigestFile(
  digestPath: string,
  fallbackDate?: string,
): {
  date: string;
  frontItems: FrontItem[];
  evidence: EvidenceBlock[];
  text: string;
} {
  const text = readFileSync(digestPath, 'utf8');
  const date = extractDate(text, fallbackDate);
  if (!date) throw new Error(`无法从 ${digestPath} 解析日期，请传 --date`);
  const { front, evidence: evidText } = splitFrontEvidence(text);
  let frontItems = parseFrontItems(front);
  if (frontItems.length === 0) {
    frontItems = parseAtHandleItems(front, date);
  }
  const evidence = parseEvidenceBlocks(evidText || text);
  return { date, frontItems, evidence, text };
}

/** Older 2026-11-23 style: `### @handle · title` */
function parseAtHandleItems(front: string, _date: string): FrontItem[] {
  const parts = front.split(/^###\s+/m);
  const items: FrontItem[] = [];
  let n = 0;
  for (const part of parts.slice(1)) {
    const header = part.split('\n', 1)[0].trim();
    const body = part.slice(header.length).trim();
    n += 1;
    items.push({
      num: String(n),
      title: header.replace(/^@[A-Za-z0-9_]+\s*·\s*/, ''),
      body: `来源见后层 E${n}：\n${body}`,
      eRefs: [`E${n}`],
      urls: extractUrls(body),
    });
  }
  return items;
}

export { BLOCKED_HANDLES };
