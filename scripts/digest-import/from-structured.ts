import { readFileSync } from 'node:fs';
import path from 'node:path';
import { originalTextOf, shouldShowTranslation } from '../../src/lib/article.ts';
import { refineStructuredBlocks } from '../../src/lib/markdown-blocks.ts';
import { parseDigestStructured, type DigestStructuredInput } from '../schema/structured-article.ts';
import { guestSourceFromUrl, sourceFromUrl } from './allowlist.ts';
import { listedSource } from '../../src/lib/sources.ts';
import { slugFor, takeSentences } from './text.ts';
import type { PublicItem } from './types.ts';
import type { SourceMeta } from '../../src/lib/sources.ts';

function resolveSource(input: DigestStructuredInput): SourceMeta {
  if (input.sourceId) {
    const listed = listedSource(input.sourceId);
    if (listed) return listed;
    return {
      id: input.sourceId,
      name: input.sourceName || input.sourceId,
      platform: 'X',
      url: input.sourceUrl || input.canonicalUrl,
    };
  }
  return (
    sourceFromUrl(input.canonicalUrl) ||
    guestSourceFromUrl(input.canonicalUrl) || {
      id: 'guest',
      name: input.sourceName || 'guest',
      platform: 'X',
      url: input.sourceUrl || input.canonicalUrl,
    }
  );
}

function excerptFromArticle(input: DigestStructuredInput): { excerpt: string; excerptZh: string } {
  if (input.excerpt) {
    return { excerpt: input.excerpt.slice(0, 900), excerptZh: (input.excerptZh || input.excerpt).slice(0, 900) };
  }
  const original = originalTextOf(input.blocks);
  const translated = input.blocks
    .map((b) => (shouldShowTranslation(input.lang, b.original, b.translation) ? b.translation : ''))
    .filter(Boolean)
    .join('\n\n');
  return {
    excerpt: takeSentences(original, 3).slice(0, 900),
    excerptZh: takeSentences(translated || original, 3).slice(0, 900),
  };
}

export function publicItemFromStructured(
  input: DigestStructuredInput,
  usedSlugs: Set<string>,
): PublicItem {
  const src = resolveSource(input);
  let slug = input.slug || slugFor(src.id, input.canonicalUrl);
  if (usedSlugs.has(slug)) {
    let n = 2;
    while (usedSlugs.has(`${slug}-${n}`)) n += 1;
    slug = `${slug}-${n}`;
  }
  usedSlugs.add(slug);
  const { excerpt, excerptZh } = excerptFromArticle(input);
  const theme = input.theme || takeSentences(originalTextOf(input.blocks), 1, 80) || slug;
  const images = (input.images || []).map((img) => ({
    src: img.src,
    alt: img.alt || '',
    canonicalUrl: img.canonicalUrl || input.canonicalUrl,
  }));
  return {
    date: input.date,
    sourceId: src.id,
    sourceName: input.sourceName || src.name,
    sourceUrl: input.sourceUrl || src.url,
    canonicalUrl: input.canonicalUrl,
    slug,
    theme,
    excerpt,
    excerptZh,
    summary: input.summary || [],
    images,
    pairs: [],
    lang: input.lang,
    blocks: refineStructuredBlocks(input.blocks, input.lang),
  };
}

export function loadStructuredDigestFiles(files: string[]): PublicItem[] {
  const used = new Set<string>();
  const items: PublicItem[] = [];
  for (const file of files) {
    const raw = JSON.parse(readFileSync(file, 'utf8')) as unknown;
    const parsed = parseDigestStructured(raw, path.basename(file));
    items.push(publicItemFromStructured(parsed, used));
  }
  return items;
}
