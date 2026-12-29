import type { ArticleBlock } from './article.ts';
import { detectLang, isChineseLang } from './article.ts';
import { isArchiveUrlListLine, stripArchiveChrome, stripEditorialDecorators } from './forbidden.ts';
import { parseFulltextPairs } from './fulltext.ts';
import { refineStructuredBlocks } from './markdown-blocks.ts';
import type { FullPair } from './briefs.ts';

const STRAY_SYMBOL_RE = /[\uFFFD\uFFFE\uFFFF]/g;

export function cleanPairText(text: string): string {
  let t = stripEditorialDecorators(stripArchiveChrome(text || ''));
  t = t.replace(/^(?:#{1,6}\s+)*(?:Key takeaways|核心要点)[：:]\s*/gim, '');
  t = t.replace(STRAY_SYMBOL_RE, '');
  t = t.replace(/[ \t]+\n/g, '\n');
  t = t.replace(/\n{3,}/g, '\n\n');
  t = t.trim();
  const nonempty = t.split('\n').filter((l) => l.trim());
  if (
    nonempty.length > 0 &&
    nonempty.every((l) => isArchiveUrlListLine(l)) &&
    /pbs\.twimg\.com|cdn-images-1\.medium\.com|twimg\.com\/media/i.test(t)
  ) {
    return '';
  }
  return t;
}

export function cleanPairs(pairs: FullPair[]): FullPair[] {
  const out: FullPair[] = [];
  for (const p of pairs) {
    const original = cleanPairText(p.original);
    const zh = cleanPairText(p.zh);
    if (!original && !zh) continue;
    if (!original) continue;
    out.push({ original, zh: zh || original });
  }
  return out;
}

export function pairsToBlocks(pairs: FullPair[], langHint?: string): { lang: string; blocks: ArticleBlock[] } {
  const cleaned = cleanPairs(pairs);
  const lang = langHint || detectLang(cleaned.map((p) => p.original).join('\n\n'));
  const zhLang = isChineseLang(lang);
  const { blocks: parsed } = parseFulltextPairs(cleaned);
  const blocks: ArticleBlock[] = [];

  for (const b of parsed) {
    if (b.kind === 'heading') {
      blocks.push({
        type: 'heading',
        original: b.original,
        translation: zhLang ? null : b.zh,
        level: (b.level === 3 || b.level === 4 ? b.level : 2) as 2 | 3 | 4,
      });
      continue;
    }
    if (b.kind === 'code') {
      blocks.push({ type: 'code', original: b.code, translation: null, lang: b.lang });
      continue;
    }
    if (b.kind === 'link') {
      blocks.push({ type: 'paragraph', original: b.url, translation: zhLang ? null : b.url });
      continue;
    }
    blocks.push({
      type: 'paragraph',
      original: b.original,
      translation: zhLang ? null : b.zh,
    });
  }
  return { lang, blocks: refineStructuredBlocks(blocks, lang) };
}
