import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { detectLang, originalTextOf } from '../../src/lib/article.ts';
import {
  isArchiveChromeLine,
  META_LINE_RE,
  REPLY_TAIL_RE,
  stripArchiveChrome,
  stripEditorialDecorators,
} from '../../src/lib/forbidden.ts';
import {
  closeDanglingFences,
  markdownToPairedBlocks,
  unwrapQuotedFences,
} from '../../src/lib/markdown-blocks.ts';
import { yamlQuote, yamlScalar } from '../digest-import/yaml.ts';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_ROOT = path.resolve(HERE, '../..');

const DRIVE_ID_RE = /https?:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/gi;
const DRIVE_ID_ONLY_RE = /Drive文件ID：\s*([A-Za-z0-9_-]+)/g;
const MEDIA_FILE_RE = /(?:media\/|文件[：:]\s*`?|已保存副本[：:]\s*\[)([A-Za-z0-9._-]+\.(?:png|jpe?g|webp|gif))/i;

const DROP_HEADING_RE =
  /^(元信息|媒体汇总|媒体清单|素材清单|媒体表|配图清单|归档说明|抓取说明|互动数据|文章内链接汇总|同会话附注|会话回复)(?:\s|[（(]|$)/;

const DROP_OTHER_USER_RE =
  /其他回复|其他账号回复|不并入正文|未并入正文|其余均为其他用户|其余回复均来自其他账号|同会话他人回复|附注：同会话|同会话附注|同会话其他账号|非本帖正文|非线程续写|会话中的其他回复|同会话中的回复/;

const IMAGE_SECTION_RE = /^(配图|图片|封面|文章封面|图中文字转录|图片文字转录|配图文字转录|配图与文字转录|图内文字转录|视频预览图|素材\s*\d+)(?:\s|[（(]|$)/;

const KEEP_SECTION_HINT =
  /正文|引用帖|作者后续|作者同线程|续帖|线程|X Article|文章正文|帖文|嵌入帖/;

const DROP_HEADING_RE_EXTRA = /^(文中外链|原文中的外链|配图 URL)/;

const CHROME_LINE_RE =
  /^\s*(?:短链(?:展开)?[：:]|帖内(?:图片|引用)?链接[：:]|导语链接展开[：:]|(?:[-*]\s+)?链接[：:]\s*https?:\/\/|t\.co\/|https:\/\/t\.co\/)/i;

const ARCHIVE_LABEL_LINE_RE =
  /^(?:\*{0,2})(?:原文代码／提示词|逐行中文对照|图示说明|图内文字转录|（名称、标识符或按键，保留原文）)/;

const REPLY_TAIL_START = REPLY_TAIL_RE;

const IMAGE_META_LINE_RE =
  /^\s*(?:>\s*)?(?:[-*]\s+)?(?:\*\*)?(?:本地保存副本|已保存副本|Drive素材链接|Drive文件ID|源地址|保存状态|图片状态|状态：已保存|源链接|帖内位置|alt 文本|文件：|类型：|来源：|页面配图|图面可见文字|图中可见文字|图中文字转录|图片源链接|媒体源链接|原图下载链接|下载链接|X\s*图片说明|作者图片说明|图片说明|图片文字转录状态|归档位置|视频源链接|视频 HLS 链接|短链接|展开链接|X\s*替代文本|替代文本|尺寸)/;

const ARCHIVAL_QUOTE_RE = /^\s*>\s*(?:中文文件名|原始标题|原始标题中文|归档说明)[：:]/;

export type RemovalCategory =
  | 'duplicate-title'
  | 'metadata-heading'
  | 'metadata-bold-list'
  | 'media-summary'
  | 'other-user-replies'
  | 'nested-frontmatter'
  | 'image-meta'
  | 'chrome-line'
  | 'drive-rewrite';

export type ZhuanCleanupResult = {
  file: string;
  date: string;
  slug: string;
  title: string;
  changed: boolean;
  exception?: string;
  driveRewritten: number;
  removals: Record<RemovalCategory, number>;
  beforeChars: number;
  afterChars: number;
  next?: string;
};

export type ZhuanCleanupReport = {
  cleaned: number;
  unchanged: number;
  driveFixed: number;
  exceptions: { file: string; reason: string }[];
  results: ZhuanCleanupResult[];
};

function emptyRemovals(): Record<RemovalCategory, number> {
  return {
    'duplicate-title': 0,
    'metadata-heading': 0,
    'metadata-bold-list': 0,
    'media-summary': 0,
    'other-user-replies': 0,
    'nested-frontmatter': 0,
    'image-meta': 0,
    'chrome-line': 0,
    'drive-rewrite': 0,
  };
}

export function splitFrontmatter(raw: string): { fm: string; body: string; fields: Record<string, string> } {
  const text = raw.replace(/^\uFEFF/, '');
  if (!text.startsWith('---')) return { fm: '', body: text, fields: {} };
  const end = text.indexOf('\n---', 3);
  if (end < 0) return { fm: '', body: text, fields: {} };
  const fm = text.slice(4, end).trim();
  const body = text.slice(end + 4).replace(/^\n+/, '');
  const fields: Record<string, string> = {};
  for (const line of fm.split('\n')) {
    const m = line.match(/^([A-Za-z][A-Za-z0-9_]*)\s*:\s*(.*)$/);
    if (!m) continue;
    fields[m[1]] = m[2].trim().replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"');
  }
  return { fm, body, fields };
}

function walkMedia(dir: string, prefix = ''): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const n of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${n.name}` : n.name;
    if (n.isDirectory()) out.push(...walkMedia(path.join(dir, n.name), rel));
    else if (/\.(?:png|jpe?g|webp|gif)$/i.test(n.name)) out.push(rel);
  }
  return out;
}

function localMediaFiles(repoRoot: string, date: string, slug: string): string[] {
  return walkMedia(path.join(repoRoot, 'public/images/zhuan-md', date, slug, 'media'));
}

function resolveLocalRel(candidate: string, localFiles: string[]): string | undefined {
  const trimmed = candidate.replace(/^media\//, '');
  if (localFiles.includes(trimmed)) return trimmed;
  const base = trimmed.split('/').pop() || trimmed;
  return localFiles.find((f) => f === base || f.endsWith(`/${base}`));
}

function relFromLine(line: string, localFiles: string[]): string | undefined {
  const pubs = [
    ...line.matchAll(/\/images\/zhuan-md\/[^/\s]+\/[^/\s]+\/media\/([A-Za-z0-9._/-]+\.(?:png|jpe?g|webp|gif))/gi),
  ];
  for (const hit of pubs) {
    const mapped = resolveLocalRel(hit[1], localFiles);
    if (mapped) return mapped;
  }
  const mdLink = line.match(/\[((?:media\/)?[A-Za-z0-9._/-]+\.(?:png|jpe?g|webp|gif))\]/i);
  if (mdLink) {
    const mapped = resolveLocalRel(mdLink[1], localFiles);
    if (mapped) return mapped;
  }
  const tableFile = line.match(/\|\s*((?:article\/)?[A-Za-z0-9._-]+\.(?:png|jpe?g|webp|gif))\s*\|/i);
  if (tableFile) {
    const mapped = resolveLocalRel(tableFile[1], localFiles);
    if (mapped) return mapped;
  }
  const fileHit = line.match(MEDIA_FILE_RE);
  if (fileHit) {
    const mapped = resolveLocalRel(fileHit[1], localFiles);
    if (mapped) return mapped;
  }
  return localFiles.find((f) => line.includes(f));
}

export function buildDriveMap(body: string, localFiles: string[], publicPrefix: string): Map<string, string> {
  const map = new Map<string, string>();
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const ids = [...lines[i].matchAll(new RegExp(DRIVE_ID_RE, 'gi'))].map((m) => m[1]);
    const idOnly = [...lines[i].matchAll(new RegExp(DRIVE_ID_ONLY_RE, 'g'))].map((m) => m[1]);
    const allIds = [...ids, ...idOnly];
    if (allIds.length === 0) continue;
    let mapped: string | undefined;
    for (let d = 0; d <= 8 && !mapped; d++) {
      const idxs = d === 0 ? [i] : [i - d, i + d];
      for (const idx of idxs) {
        if (idx < 0 || idx >= lines.length) continue;
        mapped = relFromLine(lines[idx], localFiles);
        if (mapped) break;
      }
    }
    if (!mapped && allIds.length === 1 && localFiles.length === 1) mapped = localFiles[0];
    if (!mapped) continue;
    for (const id of allIds) {
      if (!map.has(id)) map.set(id, `${publicPrefix}/media/${mapped}`);
    }
  }
  return map;
}

export function rewriteDriveImages(
  body: string,
  driveMap: Map<string, string>,
  localFiles: string[],
  publicPrefix: string,
): { text: string; count: number } {
  let count = 0;
  let n = 0;
  const text = body.replace(/!\[([^\]]*)\]\((https?:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)[^)]*)\)/g, (_m, _alt, _url, id) => {
    const mapped = driveMap.get(id);
    if (mapped) {
      count += 1;
      return `![](${mapped})`;
    }
    if (n < localFiles.length) {
      const src = `${publicPrefix}/media/${localFiles[n]}`;
      n += 1;
      count += 1;
      return `![](${src})`;
    }
    return `![](${_url})`;
  });
  return { text, count };
}

function headingText(line: string): string {
  return line.replace(/^#{1,4}\s+/, '').trim();
}

function isAuthorContinuation(title: string): boolean {
  return /后续线程|后续回复|续帖|作者同线程/.test(title) && !DROP_OTHER_USER_RE.test(title);
}

function isOtherUserSection(title: string): boolean {
  if (isAuthorContinuation(title)) return false;
  if (DROP_OTHER_USER_RE.test(title)) return true;
  if (/非作者|其他用户|其他账号|他人回复/.test(title)) return true;
  if (/同会话/.test(title) && /回复|附注/.test(title) && !isAuthorContinuation(title)) return true;
  return false;
}

function isDropHeading(title: string): boolean {
  const t = title.replace(/[：:]\s*$/, '').trim();
  if (DROP_HEADING_RE.test(t)) return true;
  if (DROP_HEADING_RE_EXTRA.test(t)) return true;
  if (/entities\.urls/.test(t)) return true;
  if (isOtherUserSection(t)) return true;
  if (/^素材\s*\d+/.test(t)) return true;
  if (/文章内链接汇总/.test(t)) return true;
  if (/^(?:引用帖)?元信息$/.test(t)) return true;
  return false;
}

function isImageSection(title: string): boolean {
  return IMAGE_SECTION_RE.test(title.replace(/[：:]\s*$/, '').trim());
}

function stripNestedFrontmatter(text: string, removals: Record<RemovalCategory, number>): string {
  const next = text.replace(/\n---\n(?:[A-Za-z][^\n]*:\s[^\n]*\n)+---\n/g, () => {
    removals['nested-frontmatter'] += 1;
    return '\n';
  });
  return next;
}

function cleanImageSection(section: string, removals: Record<RemovalCategory, number>): string {
  const kept: string[] = [];
  for (const line of section.split('\n')) {
    if (IMAGE_META_LINE_RE.test(line) || /^\s*[-*]\s+.*drive\.google\.com/.test(line)) {
      removals['image-meta'] += 1;
      continue;
    }
    if (/^\s*\|.*(?:Drive|文件|类型|来源|状态).*\|\s*$/.test(line)) {
      removals['media-summary'] += 1;
      continue;
    }
    if (/^\s*\|[-:| ]+\|\s*$/.test(line) && kept.length && /\|\s*序号/.test(kept[kept.length - 1] || '')) {
      removals['media-summary'] += 1;
      kept.pop();
      continue;
    }
    kept.push(line);
  }
  return kept.join('\n');
}

function cleanPreamble(preamble: string, title: string, removals: Record<RemovalCategory, number>): string {
  const lines = preamble.split('\n');
  const out: string[] = [];
  let i = 0;
  if (lines[0]?.match(/^#\s+/)) {
    const h = lines[0].replace(/^#\s+/, '').trim();
    if (h === title || title.includes(h) || h.includes(title)) {
      removals['duplicate-title'] += 1;
      i = 1;
      while (i < lines.length && !lines[i].trim()) i += 1;
    }
  }
  let inMetaList = true;
  for (; i < lines.length; i++) {
    const line = lines[i];
    if (ARCHIVAL_QUOTE_RE.test(line)) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    if (inMetaList && (META_LINE_RE.test(line) || isArchiveChromeLine(line))) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    if (inMetaList && /^\s+/.test(line) && line.trim() && out.length === 0) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    if (line.trim()) inMetaList = false;
    if (isArchiveChromeLine(line) || META_LINE_RE.test(line)) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    if (CHROME_LINE_RE.test(line) || /^短链展开：/.test(line.trim()) || ARCHIVE_LABEL_LINE_RE.test(line.trim())) {
      removals['chrome-line'] += 1;
      continue;
    }
    if (REPLY_TAIL_START.test(line.trim())) {
      removals['other-user-replies'] += 1;
      break;
    }
    if (
      /^\*\*(?:帖文可见正文|本帖官方 X Article 全文|官方 X Article 全文|文章封面|图中文字转录|媒体汇总|归档说明|线程)[^*]*\*\*[：:]?\s*$/.test(
        line.trim(),
      )
    ) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    if (/^原始标题\s*\/\s*帖子原文/.test(line.trim()) || /^原始标题[：:]/.test(line.trim())) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    if (/^原文作者[：:]/.test(line.trim()) || /查看原文/.test(line)) {
      removals['chrome-line'] += 1;
      continue;
    }
    out.push(line);
  }
  return out.join('\n');
}

function harvestImages(section: string): string[] {
  return [...section.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]);
}

function cleanKeptSection(section: string, heading: string, removals: Record<RemovalCategory, number>): string {
  let text = section;
  if (isImageSection(heading)) text = cleanImageSection(text, removals);
  const lines: string[] = [];
  for (const line of text.split('\n')) {
    if (META_LINE_RE.test(line) || isArchiveChromeLine(line)) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    if (IMAGE_META_LINE_RE.test(line)) {
      removals['image-meta'] += 1;
      continue;
    }
    if (CHROME_LINE_RE.test(line) || ARCHIVE_LABEL_LINE_RE.test(line.trim())) {
      removals['chrome-line'] += 1;
      continue;
    }
    if (REPLY_TAIL_START.test(line.trim())) {
      removals['other-user-replies'] += 1;
      break;
    }
    if (
      /^\*\*(?:帖文可见正文|本帖官方 X Article 全文|官方 X Article 全文|文章封面|图中文字转录|媒体汇总)[^*]*\*\*[：:]?\s*$/.test(
        line.trim(),
      )
    ) {
      removals['metadata-bold-list'] += 1;
      continue;
    }
    lines.push(line);
  }
  return lines.join('\n');
}

export function cleanZhuanBody(
  body: string,
  opts: { title: string; date: string; slug: string; repoRoot: string; mediaDir?: string },
): { body: string; removals: Record<RemovalCategory, number>; driveRewritten: number } {
  const removals = emptyRemovals();
  const publicPrefix = `/images/zhuan-md/${opts.date}/${opts.slug}`;
  const localFiles =
    opts.mediaDir && existsSync(opts.mediaDir) && statSync(opts.mediaDir).isDirectory()
      ? walkMedia(opts.mediaDir)
      : localMediaFiles(opts.repoRoot, opts.date, opts.slug);
  const driveMap = buildDriveMap(body, localFiles, publicPrefix);
  const rewritten = rewriteDriveImages(body, driveMap, localFiles, publicPrefix);
  let text = stripEditorialDecorators(rewritten.text);
  removals['drive-rewrite'] = rewritten.count;

  text = stripNestedFrontmatter(text, removals);

  const lines = text.split('\n');
  const starts: { i: number; heading: string }[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) starts.push({ i, heading: headingText(lines[i]) });
  }

  const harvested: string[] = [];
  const parts: string[] = [];

  const preamble = starts.length ? lines.slice(0, starts[0].i).join('\n') : lines.join('\n');
  parts.push(cleanPreamble(preamble, opts.title, removals));

  for (let s = 0; s < starts.length; s++) {
    const start = starts[s];
    const end = s + 1 < starts.length ? starts[s + 1].i : lines.length;
    const chunk = lines.slice(start.i + 1, end).join('\n');
    const heading = start.heading;

    if (isDropHeading(heading)) {
      if (isOtherUserSection(heading)) {
        removals['other-user-replies'] += 1;
      } else if (/媒体|素材|配图清单/.test(heading)) {
        removals['media-summary'] += 1;
        harvested.push(...harvestImages(chunk));
      } else {
        removals['metadata-heading'] += 1;
      }
      continue;
    }

    const cleaned = cleanKeptSection(chunk, heading, removals);
    if (isImageSection(heading)) {
      parts.push(cleaned);
    } else if (KEEP_SECTION_HINT.test(heading) || !DROP_HEADING_RE.test(heading)) {
      const keepHeading =
        !/^(帖子正文|帖文正文|正文|文章正文|线程|帖子导语|导语)(?:\s|[（(]|$)/.test(heading) &&
        !/作者后续|作者同线程|续帖/.test(heading);
      parts.push(keepHeading ? `## ${heading}\n\n${cleaned}` : cleaned);
    }
  }

  let out = parts.join('\n\n');
  const existingImgs = new Set(harvestImages(out));
  const missing = harvested.filter((src) => !existingImgs.has(src) && !src.includes('drive.google.com'));
  if (missing.length) {
    out += `\n\n${missing.map((src) => `![](${src})`).join('\n\n')}`;
  }

  const rewrittenSrcs = [...rewritten.text.matchAll(/!\[[^\]]*\]\((\/images\/zhuan-md\/[^)]+)\)/g)].map((m) => m[1]);
  out = finalSanitize(out, removals);
  const keptImgs = new Set(harvestImages(out));
  const lost = rewrittenSrcs.filter((src) => !keptImgs.has(src));
  if (lost.length) {
    out += `\n\n${[...new Set(lost)].map((src) => `![](${src})`).join('\n\n')}`;
  }
  if (out) out += '\n';
  return { body: out, removals, driveRewritten: rewritten.count };
}

function finalSanitize(text: string, removals: Record<RemovalCategory, number>): string {
  const stripped = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '![]($2)');
  const lines: string[] = [];
  const seenImages = new Set<string>();
  let skipFollow = false;
  for (const line of stripped.split('\n')) {
    const t = line.trim();
    if (
      IMAGE_META_LINE_RE.test(line) ||
      (/drive\.google\.com\/file\/d\//i.test(line) && !/^!\[]\(\/images\//.test(t))
    ) {
      removals['image-meta'] += 1;
      if (/图面可见文字|图中可见文字|图中文字转录/.test(line)) skipFollow = true;
      continue;
    }
    if (/^\s*>\s*(?:来源层次|中文文件名|原始标题|归档说明|可见正文仅为)/.test(line)) {
      removals['metadata-bold-list'] += 1;
      skipFollow = true;
      continue;
    }
    if (skipFollow) {
      if (!t) {
        lines.push(line);
        continue;
      }
      if (/^\s/.test(line) || /^\s*>/.test(line)) {
        removals['image-meta'] += 1;
        continue;
      }
      skipFollow = false;
    }
    if (
      /^#{1,4}\s+(配图|图片|封面|文章封面|图中文字转录|图片文字转录|配图文字转录|配图与文字转录|图内文字转录|视频预览图|素材\s*\d+|文章内链接汇总)(?:\s|[（(:：]|$)/.test(
        t,
      )
    ) {
      removals['media-summary'] += 1;
      continue;
    }
    if (REPLY_TAIL_START.test(t)) {
      removals['other-user-replies'] += 1;
      break;
    }
    if (ARCHIVE_LABEL_LINE_RE.test(t)) {
      removals['chrome-line'] += 1;
      continue;
    }
    if (
      /^\*\*(?:页面配图|文章封面|官方 X Article|文章官方配图|配图\s*\d+)/.test(t) ||
      /media_entities|不把图注编造/.test(t)
    ) {
      removals['chrome-line'] += 1;
      continue;
    }
    if (/^原文作者[：:]/.test(t) || /查看原文/.test(t)) {
      removals['chrome-line'] += 1;
      continue;
    }
    const img = t.match(/^!\[\]\(([^)]+)\)$/);
    if (img) {
      if (seenImages.has(img[1])) continue;
      seenImages.add(img[1]);
      lines.push(`![](${img[1]})`);
      continue;
    }
    lines.push(line);
  }
  const joined = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return closeDanglingFences(unwrapQuotedFences(stripArchiveChrome(joined)));
}

export function renderZhuanMarkdown(fields: Record<string, string>, body: string): string {
  const keys = [
    'date',
    'slug',
    'title',
    'canonicalUrl',
    'authorHandle',
    'authorName',
    'sourceUrl',
    'originalFilename',
    'classification',
    'lang',
  ];
  const lines = ['---'];
  for (const k of keys) {
    if (fields[k] == null || fields[k] === '') continue;
    if (k === 'slug') lines.push(`slug: ${yamlScalar(fields[k])}`);
    else lines.push(`${k}: ${yamlQuote(fields[k])}`);
  }
  for (const [k, v] of Object.entries(fields)) {
    if (keys.includes(k) || v == null || v === '') continue;
    lines.push(`${k}: ${yamlQuote(v)}`);
  }
  const bodyOut = body.replace(/^\uFEFF/, '').replace(/^\n+/, '');
  return `${lines.join('\n')}\n---\n\n${bodyOut.endsWith('\n') ? bodyOut : `${bodyOut}\n`}`;
}

export function cleanupZhuanFile(
  file: string,
  repoRoot: string,
): ZhuanCleanupResult {
  const raw = readFileSync(file, 'utf8');
  const { fields, body } = splitFrontmatter(raw);
  const date = fields.date || path.basename(path.dirname(file));
  const slug = fields.slug || path.basename(file, '.md');
  const title = fields.title || '';
  const removals = emptyRemovals();
  const result: ZhuanCleanupResult = {
    file: path.relative(repoRoot, file),
    date,
    slug,
    title,
    changed: false,
    driveRewritten: 0,
    removals,
    beforeChars: body.length,
    afterChars: body.length,
  };

  try {
    const cleaned = cleanZhuanBody(body, { title, date, slug, repoRoot });
    result.removals = cleaned.removals;
    result.driveRewritten = cleaned.driveRewritten;
    const { lang, blocks } = markdownToPairedBlocks(cleaned.body, detectLang(cleaned.body));
    const original = originalTextOf(blocks);
    if (original.replace(/\s+/g, '').length < 12 && body.replace(/\s+/g, '').length >= 40) {
      result.exception = 'cleanup would drop original text; preserved existing body';
      result.afterChars = body.length;
      return result;
    }
    const nextFields = { ...fields, date, slug, title, lang };
    const next = renderZhuanMarkdown(nextFields, cleaned.body);
    result.afterChars = cleaned.body.length;
    result.changed = next !== raw;
    if (result.changed) result.next = next;
    return result;
  } catch (err) {
    result.exception = err instanceof Error ? err.message : String(err);
    return result;
  }
}

const SKIP_DATES = new Set(['2026-12-10', '2026-12-19', '2026-12-20', '2026-12-21']);

export function listZhuanFiles(repoRoot = DEFAULT_ROOT): string[] {
  const root = path.join(repoRoot, 'src/content/zhuan-md');
  const out: string[] = [];
  for (const dateDir of readdirSync(root)) {
    if (SKIP_DATES.has(dateDir)) continue;
    const dir = path.join(root, dateDir);
    for (const name of readdirSync(dir)) {
      if (name.endsWith('.md')) out.push(path.join(dir, name));
    }
  }
  return out.sort();
}

export function runZhuanCleanup(opts: { repoRoot?: string; write: boolean }): ZhuanCleanupReport {
  const repoRoot = opts.repoRoot || DEFAULT_ROOT;
  const files = listZhuanFiles(repoRoot);
  const results: ZhuanCleanupResult[] = [];
  const exceptions: { file: string; reason: string }[] = [];
  let cleaned = 0;
  let unchanged = 0;
  let driveFixed = 0;

  for (const file of files) {
    const r = cleanupZhuanFile(file, repoRoot);
    results.push(r);
    if (r.exception) exceptions.push({ file: r.file, reason: r.exception });
    if (r.driveRewritten > 0) driveFixed += 1;
    if (r.changed && !r.exception) {
      cleaned += 1;
      if (opts.write) {
        if (r.next) writeFileSync(path.join(repoRoot, r.file), r.next);
      }
    } else if (!r.changed && !r.exception) {
      unchanged += 1;
    } else if (r.exception && !r.changed) {
      unchanged += 1;
    }
  }

  return { cleaned, unchanged, driveFixed, exceptions, results };
}

function formatReport(report: ZhuanCleanupReport, dryRun: boolean): string {
  const cats: RemovalCategory[] = [
    'duplicate-title',
    'metadata-heading',
    'metadata-bold-list',
    'media-summary',
    'other-user-replies',
    'nested-frontmatter',
    'image-meta',
    'chrome-line',
    'drive-rewrite',
  ];
  const totals = emptyRemovals();
  for (const r of report.results) {
    for (const c of cats) totals[c] += r.removals[c];
  }
  const lines = [
    `zhuan-md cleanup ${dryRun ? '(dry-run)' : '(write)'}`,
    `files: ${report.results.length}  cleaned: ${report.cleaned}  unchanged: ${report.unchanged}  drive-fixed: ${report.driveFixed}  exceptions: ${report.exceptions.length}`,
    'removal totals:',
    ...cats.map((c) => `  ${c}: ${totals[c]}`),
  ];
  if (report.exceptions.length) {
    lines.push('exceptions:');
    for (const e of report.exceptions) lines.push(`  - ${e.file}: ${e.reason}`);
  }
  return lines.join('\n');
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const write = process.argv.includes('--write');
  const report = runZhuanCleanup({ write });
  console.log(formatReport(report, !write));
  writeFileSync(
    path.join(DEFAULT_ROOT, write ? 'scripts/cleanup/zhuan-md.report.json' : 'scripts/cleanup/zhuan-md.dry-run.json'),
    JSON.stringify(
      {
        cleaned: report.cleaned,
        unchanged: report.unchanged,
        driveFixed: report.driveFixed,
        exceptions: report.exceptions,
        totals: report.results.reduce(
          (acc, r) => {
            for (const [k, v] of Object.entries(r.removals)) acc[k] = (acc[k] || 0) + v;
            return acc;
          },
          {} as Record<string, number>,
        ),
        files: report.results.map((r) => ({
          file: r.file,
          changed: r.changed,
          exception: r.exception || null,
          driveRewritten: r.driveRewritten,
          removals: r.removals,
          beforeChars: r.beforeChars,
          afterChars: r.afterChars,
        })),
      },
      null,
      2,
    ),
  );
}
