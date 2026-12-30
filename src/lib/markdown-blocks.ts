import {
  type ArticleBlock,
  type ListBlock,
  detectLang,
  hanCount,
  hanRatio,
  isChineseLang,
  isLikelyTranslationOf,
  isPrimarilyJapanese,
  looksLikeChinese,
  originalTextOf,
  shouldShowTranslation,
} from './article.ts';
import {
  looksLikeQuoteBlock,
  stripArchiveChrome,
  stripEditorialDecorators,
  stripQuoteMarkers,
} from './forbidden.ts';

const FENCE_OPEN = /^(`{3,}|~{3,})([a-zA-Z0-9_+-]*)\s*$/;
const IMAGE_RE = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/;
const HEADING_RE = /^(#{1,6})\s+(.+)$/;
const UL_RE = /^[-*+]\s+(.+)$/;
const OL_RE = /^\d+\.\s+(.+)$/;
const QUOTE_RE = /^\s*>\s?(.*)$/;
const FENCE_INTERRUPT_RE = /^(?:代码块(?:语言标注|逐行对照|译文)|原文代码|逐行中文对照)/;

function isFenceClose(line: string): boolean {
  return /^(`{3,}|~{3,})\s*$/.test(line.trim());
}

function fenceInfo(match: RegExpMatchArray): string {
  return match[2] || '';
}

function shouldEndFence(line: string): boolean {
  const t = line.trim();
  if (!t) return false;
  if (/^#{2,6}\s+/.test(t.replace(/^(?:>\s?)+/, ''))) return true;
  const unquoted = t.replace(/^(?:>\s?)+/, '').trim();
  if (IMAGE_RE.test(unquoted) || /!\[[^\]]*\]\([^)]+\)/.test(unquoted)) return true;
  if (FENCE_INTERRUPT_RE.test(t) || FENCE_INTERRUPT_RE.test(unquoted)) return true;
  if (!/^\s/.test(line) && /[\u4e00-\u9fff]/.test(unquoted) && unquoted.length > 18 && !/^[A-Za-z0-9_.-]+:/.test(unquoted)) {
    return true;
  }
  return false;
}

function matchingFenceClose(lines: string[], start: number): number {
  let i = start;
  while (i < lines.length && isFenceClose(lines[i])) i += 1;
  for (; i < lines.length; i++) {
    const t = lines[i].trim();
    if (isFenceClose(lines[i])) return i;
    if (FENCE_OPEN.test(t) && !isFenceClose(lines[i])) return -1;
  }
  return -1;
}

/** Turn `> ```lang` archive quoting into real fences so code is not rendered as a quote. */
export function unwrapQuotedFences(markdown: string): string {
  const lines = (markdown || '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let inQuotedFence = false;
  for (const line of lines) {
    const quoted = /^\s*>\s?/.test(line);
    const unquoted = line.replace(/^\s*>\s?/, '');
    if (!inQuotedFence) {
      if (quoted && FENCE_OPEN.test(unquoted.trim()) && !isFenceClose(unquoted)) {
        inQuotedFence = true;
        out.push(unquoted);
        continue;
      }
      out.push(line);
      continue;
    }
    out.push(unquoted);
    if (isFenceClose(unquoted)) inQuotedFence = false;
  }
  return out.join('\n');
}

/** Insert missing closing fences before the next opener, heading, image, or editorial interrupt. */
export function closeDanglingFences(markdown: string): string {
  const lines = (markdown || '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let inFence = false;
  let fenceLang = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();
    if (!inFence) {
      const open = t.match(FENCE_OPEN);
      if (open) {
        inFence = true;
        fenceLang = fenceInfo(open);
      }
      out.push(line);
      continue;
    }
    if (isFenceClose(line) && FENCE_OPEN.test(out[out.length - 1]?.trim() || '')) {
      continue;
    }
    if (isFenceClose(line)) {
      inFence = false;
      fenceLang = '';
      out.push(line);
      continue;
    }
    const nestedOpen = t.match(FENCE_OPEN);
    const closedAt = matchingFenceClose(lines, i);
    if (nestedOpen && !isFenceClose(line)) {
      out.push('```');
      inFence = false;
      fenceLang = '';
      i -= 1;
      continue;
    }
    if (closedAt < 0 && shouldEndFence(line)) {
      out.push('```');
      inFence = false;
      fenceLang = '';
      i -= 1;
      continue;
    }
    out.push(line);
  }
  if (inFence) out.push('```');
  return out.join('\n');
}

function flushParagraph(lines: string[], blocks: ArticleBlock[]): void {
  const text = lines.join('\n').trim();
  lines.length = 0;
  if (!text) return;
  blocks.push({ type: 'paragraph', original: text, translation: null });
}

export function parseMarkdownToBlocks(markdown: string): ArticleBlock[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: ArticleBlock[] = [];
  let i = 0;
  const para: string[] = [];

  while (i < lines.length) {
    const line = lines[i];

    const fence = line.trim().match(FENCE_OPEN);
    if (fence) {
      flushParagraph(para, blocks);
      const lang = fenceInfo(fence);
      const body: string[] = [];
      i += 1;
      const closedAt = matchingFenceClose(lines, i);
      while (i < lines.length) {
        const t = lines[i].trim();
        if (isFenceClose(lines[i]) && body.length === 0) {
          i += 1;
          continue;
        }
        if (isFenceClose(lines[i])) {
          i += 1;
          break;
        }
        if (t.match(FENCE_OPEN) && !isFenceClose(lines[i])) break;
        if (closedAt < 0 && shouldEndFence(lines[i])) break;
        body.push(lines[i]);
        i += 1;
      }
      blocks.push({
        type: 'code',
        original: body.join('\n').replace(/\n+$/, ''),
        translation: null,
        lang,
      });
      continue;
    }

    if (/^---+\s*$/.test(line.trim()) && para.length === 0) {
      blocks.push({ type: 'thread_break', original: '', translation: null });
      i += 1;
      continue;
    }

    const heading = line.match(HEADING_RE);
    if (heading) {
      flushParagraph(para, blocks);
      const level = Math.min(Math.max(heading[1].length, 2), 4) as 2 | 3 | 4;
      blocks.push({ type: 'heading', original: heading[2].trim(), translation: null, level });
      i += 1;
      continue;
    }

    const img = line
      .trim()
      .replace(/^(?:>\s?)+/, '')
      .trim()
      .match(IMAGE_RE);
    if (img) {
      flushParagraph(para, blocks);
      blocks.push({ type: 'image', original: '', translation: null, src: img[2].trim(), alt: '' });
      i += 1;
      continue;
    }

    const quote = line.match(QUOTE_RE);
    if (quote) {
      flushParagraph(para, blocks);
      const quoted: string[] = [stripQuoteMarkers(line)];
      i += 1;
      while (i < lines.length) {
        if (!QUOTE_RE.test(lines[i]) && lines[i].trim() !== '') break;
        if (QUOTE_RE.test(lines[i])) quoted.push(stripQuoteMarkers(lines[i]));
        else quoted.push('');
        i += 1;
      }
      const original = quoted.join('\n').replace(/\n+$/, '').trim();
      if (original) blocks.push({ type: 'quote', original, translation: null });
      continue;
    }

    const ul = line.match(UL_RE);
    const ol = line.match(OL_RE);
    if (ul || ol) {
      flushParagraph(para, blocks);
      const ordered = Boolean(ol);
      const items: ListBlock['items'] = [];
      const itemRe = ordered ? OL_RE : UL_RE;
      while (i < lines.length) {
        const m = lines[i].match(itemRe);
        if (!m) break;
        items.push({ original: m[1].trim(), translation: null });
        i += 1;
      }
      if (items.length) {
        blocks.push({
          type: 'list',
          original: items.map((it) => it.original).join('\n'),
          translation: null,
          ordered,
          items,
        });
      }
      continue;
    }

    if (!line.trim()) {
      flushParagraph(para, blocks);
      i += 1;
      continue;
    }

    para.push(line);
    i += 1;
  }
  flushParagraph(para, blocks);
  return blocks;
}

const KEEP_ORIGINAL_LABEL = /名称、标识符或按键，保留原文/;
const TABLE_SEP_RE = /^\s*\|?[\s:|-]+\|[\s:|-]*$/;

function pairLinePairs(lines: string[]): { original: string; translation: string | null }[] {
  const out: { original: string; translation: string | null }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const a = lines[i];
    const b = lines[i + 1];
    const c = lines[i + 2];
    if (b != null && KEEP_ORIGINAL_LABEL.test(b)) {
      out.push({ original: a, translation: a });
      i += 1;
      continue;
    }
    if (TABLE_SEP_RE.test(a)) {
      continue;
    }
    if (b != null && TABLE_SEP_RE.test(b) && c != null && !looksLikeChinese(a) && isLikelyTranslationOf(a, c)) {
      out.push({ original: a, translation: c });
      i += 2;
      continue;
    }
    if (b != null && !looksLikeChinese(a) && isLikelyTranslationOf(a, b)) {
      out.push({ original: a, translation: b });
      i += 1;
    } else {
      out.push({ original: a, translation: null });
    }
  }
  return out;
}

export function pairBilingualBlocks(blocks: ArticleBlock[], lang: string): ArticleBlock[] {
  if (isChineseLang(lang)) {
    return blocks.map((b) => {
      if (b.type === 'image' || b.type === 'thread_break') return b;
      if (b.type === 'list') {
        return {
          ...b,
          translation: null,
          items: b.items.map((it) => ({ original: it.original, translation: null })),
        };
      }
      return { ...b, translation: null };
    });
  }

  const exploded: ArticleBlock[] = [];
  for (const cur of blocks) {
    if (cur.type === 'paragraph' || cur.type === 'quote') {
      const lines = cur.original.split('\n').filter((l) => l.trim());
      if (lines.length >= 2) {
        for (const pair of pairLinePairs(lines)) {
          exploded.push({ type: cur.type, original: pair.original, translation: pair.translation });
        }
        continue;
      }
    }
    if (cur.type === 'list') {
      const pairedItems = pairLinePairs(cur.items.map((it) => it.original));
      if (pairedItems.some((p) => p.translation)) {
        exploded.push({
          type: 'list',
          original: pairedItems.map((p) => p.original).join('\n'),
          translation: pairedItems.map((p) => p.translation || '').join('\n'),
          ordered: cur.ordered,
          items: pairedItems.map((p) => ({ original: p.original, translation: p.translation })),
        });
        continue;
      }
    }
    exploded.push(cur);
  }

  const out: ArticleBlock[] = [];
  for (let i = 0; i < exploded.length; i++) {
    const cur = exploded[i];
    const next = exploded[i + 1];
    if (cur.type === 'image' || cur.type === 'thread_break') {
      out.push(cur);
      continue;
    }
    if (cur.translation) {
      out.push(cur);
      continue;
    }
    if (
      next &&
      next.type === cur.type &&
      cur.type !== 'list' &&
      cur.type !== 'code' &&
      !looksLikeChinese(cur.original) &&
      (looksLikeChinese(next.original) ||
        (isLikelyTranslationOf(cur.original, next.original) &&
          cur.original.length < 80 &&
          next.original.length < 80))
    ) {
      out.push({
        ...cur,
        translation: next.original,
      });
      i += 1;
      continue;
    }
    if (
      cur.type === 'list' &&
      next?.type === 'list' &&
      cur.ordered === next.ordered &&
      cur.items.length === next.items.length &&
      !looksLikeChinese(cur.original) &&
      (looksLikeChinese(next.original) ||
        (isLikelyTranslationOf(cur.original, next.original) &&
          cur.original.length < 80 &&
          next.original.length < 80))
    ) {
      out.push({
        ...cur,
        translation: next.original,
        items: cur.items.map((it, idx) => ({
          original: it.original,
          translation: next.items[idx]?.original ?? null,
        })),
      });
      i += 1;
      continue;
    }
    out.push(cur);
  }
  return out;
}

export function inferLangFromBlocks(blocks: ArticleBlock[]): string {
  return detectLang(originalTextOf(blocks));
}

function inferLangAfterPairing(raw: ArticleBlock[], paired: ArticleBlock[]): string {
  const rawText = originalTextOf(raw);
  const orig = originalTextOf(paired);
  if (isPrimarilyJapanese(orig) || isPrimarilyJapanese(rawText)) return 'ja';
  if (hanRatio(orig) >= 0.28) return 'zh';
  const rawHan = hanCount(rawText);
  const origHan = hanCount(orig);
  if (rawHan > 80 && origHan < rawHan * 0.35) return detectLang(orig);
  return detectLang(rawText);
}

export function blocksToMarkdown(blocks: ArticleBlock[], lang: string): string {
  const parts: string[] = [];
  for (const b of blocks) {
    if (b.type === 'thread_break') {
      parts.push('---');
      continue;
    }
    if (b.type === 'image') {
      parts.push(`![](${b.src})`);
      continue;
    }
    if (b.type === 'heading') {
      const hashes = '#'.repeat(b.level ?? 2);
      parts.push(`${hashes} ${b.original}`);
      if (shouldShowTranslation(lang, b.original, b.translation)) {
        parts.push(`${hashes} ${b.translation}`);
      }
      continue;
    }
    if (b.type === 'quote') {
      parts.push(
        b.original
          .split('\n')
          .map((l) => `> ${l}`)
          .join('\n'),
      );
      if (shouldShowTranslation(lang, b.original, b.translation)) {
        parts.push(
          b.translation
            .split('\n')
            .map((l) => `> ${l}`)
            .join('\n'),
        );
      }
      continue;
    }
    if (b.type === 'code') {
      parts.push(`\`\`\`${b.lang || ''}\n${b.original}\n\`\`\``);
      continue;
    }
    if (b.type === 'list') {
      const marker = (n: number) => (b.ordered ? `${n + 1}. ` : '- ');
      parts.push(b.items.map((it, n) => `${marker(n)}${it.original}`).join('\n'));
      if (shouldShowTranslation(lang, b.original, b.translation)) {
        parts.push(b.items.map((it, n) => `${marker(n)}${it.translation || ''}`).join('\n'));
      }
      continue;
    }
    parts.push(b.original);
    if (shouldShowTranslation(lang, b.original, b.translation)) {
      parts.push(b.translation);
    }
  }
  return `${parts.join('\n\n').trim()}\n`;
}

export function markdownToPairedBlocks(markdown: string, langHint?: string): { lang: string; blocks: ArticleBlock[] } {
  const prepared = stripEditorialDecorators(
    stripArchiveChrome(closeDanglingFences(unwrapQuotedFences(markdown || ''))),
  );
  const raw = parseMarkdownToBlocks(prepared);
  if (langHint && isChineseLang(langHint)) {
    return { lang: langHint, blocks: pairBilingualBlocks(raw, langHint) };
  }
  const paired = pairBilingualBlocks(raw, langHint || 'en');
  const lang = langHint || inferLangAfterPairing(raw, paired);
  if (!langHint && isChineseLang(lang)) {
    return { lang, blocks: pairBilingualBlocks(raw, lang) };
  }
  return { lang, blocks: paired };
}

function looksLikeMarkdownBlob(text: string): boolean {
  return /^(#{1,6}\s|\s*>\s?|```|[-*]\s|\d+\.\s)/m.test(text.trim()) || text.includes('\n\n');
}

function isStructuredPart(parts: ArticleBlock[]): boolean {
  if (parts.length > 1) return true;
  return Boolean(parts[0] && parts[0].type !== 'paragraph');
}

export function refineStructuredBlocks(blocks: ArticleBlock[], lang: string): ArticleBlock[] {
  const out: ArticleBlock[] = [];
  for (const b of blocks) {
    if (b.type === 'quote') {
      out.push({
        ...b,
        original: stripQuoteMarkers(b.original),
        translation: b.translation ? stripQuoteMarkers(b.translation) : b.translation,
      });
      continue;
    }
    const origLooksMd = looksLikeMarkdownBlob(b.original);
    const trLooksMd = Boolean(b.translation && looksLikeMarkdownBlob(b.translation));
    if (b.type !== 'paragraph' || (!origLooksMd && !trLooksMd)) {
      if (b.type === 'paragraph' && b.translation && /^\s*>/.test(b.translation.trim())) {
        out.push({
          type: 'quote',
          original: stripQuoteMarkers(b.original),
          translation: stripQuoteMarkers(b.translation),
        });
        continue;
      }
      out.push(b);
      continue;
    }
    const origParts = parseMarkdownToBlocks(stripEditorialDecorators(stripArchiveChrome(b.original)));
    const trParts = b.translation
      ? parseMarkdownToBlocks(stripEditorialDecorators(stripArchiveChrome(b.translation)))
      : [];
    if (!isStructuredPart(origParts) && !isStructuredPart(trParts)) {
      const original = stripQuoteMarkers(b.original);
      const translation = b.translation ? stripQuoteMarkers(b.translation) : b.translation;
      if (looksLikeQuoteBlock(b.original) || /^\s*>/.test(b.original.trim())) {
        out.push({ type: 'quote', original, translation });
        continue;
      }
      out.push({ ...b, original, translation });
      continue;
    }
    for (let i = 0; i < origParts.length; i++) {
      const o = origParts[i];
      const t = trParts[i];
      if (o.type === 'image' || o.type === 'thread_break' || o.type === 'code') {
        out.push(o);
        continue;
      }
      if (o.type === 'list') {
        out.push({
          ...o,
          translation: t?.type === 'list' ? t.original : o.translation,
          items: o.items.map((it, idx) => ({
            original: it.original,
            translation: t?.type === 'list' ? t.items[idx]?.original ?? null : it.translation,
          })),
        });
        continue;
      }
      out.push({
        ...o,
        translation: t && t.type === o.type ? t.original : o.translation,
      });
    }
  }
  return out;
}
