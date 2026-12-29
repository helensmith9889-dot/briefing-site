import {
  type ArticleBlock,
  type ListBlock,
  detectLang,
  isChineseLang,
  looksLikeChinese,
  shouldShowTranslation,
} from './article.ts';

const FENCE_OPEN = /^```([a-zA-Z0-9_+-]*)\s*$/;
const IMAGE_RE = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/;
const HEADING_RE = /^(#{1,4})\s+(.+)$/;
const UL_RE = /^[-*+]\s+(.+)$/;
const OL_RE = /^\d+\.\s+(.+)$/;
const QUOTE_RE = /^>\s?(.*)$/;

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
      const lang = fence[1] || '';
      const body: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== '```') {
        body.push(lines[i]);
        i += 1;
      }
      blocks.push({ type: 'code', original: body.join('\n'), translation: null, lang });
      i += 1;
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

    const img = line.trim().match(IMAGE_RE);
    if (img) {
      flushParagraph(para, blocks);
      blocks.push({ type: 'image', original: '', translation: null, src: img[2].trim(), alt: '' });
      i += 1;
      continue;
    }

    const quote = line.match(QUOTE_RE);
    if (quote) {
      flushParagraph(para, blocks);
      const quoted: string[] = [quote[1]];
      i += 1;
      while (i < lines.length) {
        const q = lines[i].match(QUOTE_RE);
        if (!q) break;
        quoted.push(q[1]);
        i += 1;
      }
      const original = quoted.join('\n').trim();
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

function isChineseLike(text: string): boolean {
  return looksLikeChinese(text);
}

function pairLinePairs(lines: string[]): { original: string; translation: string | null }[] {
  const out: { original: string; translation: string | null }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const a = lines[i];
    const b = lines[i + 1];
    if (b != null && !isChineseLike(a) && isChineseLike(b)) {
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
    if (cur.type === 'paragraph') {
      const lines = cur.original.split('\n').filter((l) => l.trim());
      if (lines.length >= 2) {
        for (const pair of pairLinePairs(lines)) {
          exploded.push({ type: 'paragraph', original: pair.original, translation: pair.translation });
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
      !isChineseLike(cur.original) &&
      isChineseLike(next.original)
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
      !isChineseLike(cur.original) &&
      isChineseLike(next.original)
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
  return detectLang(blocks.map((b) => (b.type === 'image' || b.type === 'thread_break' ? '' : b.original)).join('\n'));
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
  const raw = parseMarkdownToBlocks(markdown);
  const lang = langHint || inferLangFromBlocks(raw);
  return { lang, blocks: pairBilingualBlocks(raw, lang) };
}

function looksLikeMarkdownBlob(text: string): boolean {
  return /^(#{1,6}\s|>\s|```|[-*]\s|\d+\.\s)/m.test(text.trim()) || text.includes('\n\n');
}

export function refineStructuredBlocks(blocks: ArticleBlock[], lang: string): ArticleBlock[] {
  const out: ArticleBlock[] = [];
  for (const b of blocks) {
    if (b.type !== 'paragraph' || !looksLikeMarkdownBlob(b.original)) {
      out.push(b);
      continue;
    }
    const origParts = parseMarkdownToBlocks(b.original);
    const trParts = b.translation ? parseMarkdownToBlocks(b.translation) : [];
    if (origParts.length <= 1 && trParts.length <= 1) {
      out.push(b);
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
