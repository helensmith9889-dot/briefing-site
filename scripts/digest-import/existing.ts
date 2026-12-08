import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { BriefImage } from './types.ts';

export type Catalog = {
  slugByCanonical: Map<string, string>;
  imagesByCanonical: Map<string, BriefImage[]>;
};

const ITEM_SPLIT = /\n  - date:/;

export function loadCatalog(briefsDir: string): Catalog {
  const slugByCanonical = new Map<string, string>();
  const imagesByCanonical = new Map<string, BriefImage[]>();
  let files: string[] = [];
  try {
    files = readdirSync(briefsDir).filter((f) => f.endsWith('.md'));
  } catch {
    return { slugByCanonical, imagesByCanonical };
  }
  for (const file of files) {
    const text = readFileSync(path.join(briefsDir, file), 'utf8');
    const blocks = text.split(ITEM_SPLIT);
    for (const block of blocks.slice(1)) {
      const slug = matchField(block, 'slug');
      const canonical = matchField(block, 'canonicalUrl');
      if (slug && canonical) slugByCanonical.set(canonical, slug);
      const images = parseImages(block);
      if (canonical && images.length) imagesByCanonical.set(canonical, images);
    }
  }
  return { slugByCanonical, imagesByCanonical };
}

function matchField(block: string, key: string): string {
  const m = block.match(new RegExp(`${key}:\\s*(?:"((?:\\\\.|[^"\\\\])*)"|(\\S+))`));
  if (!m) return '';
  if (m[1] != null) return m[1].replace(/\\"/g, '"');
  return m[2].replace(/^"|"$/g, '');
}

function parseImages(block: string): BriefImage[] {
  const section = block.match(/\n\s+images:\n((?:\s{6}-[\s\S]*?)?)(?=\n\s{2}- date:|\n---|\n\s{4}\w+:|$)/);
  if (!section) return [];
  if (/images:\s*\[\s*\]/.test(block)) return [];
  const imgs: BriefImage[] = [];
  const chunks = section[1].split(/\n\s{6}- /).filter(Boolean);
  for (const chunk of chunks) {
    const src = chunk.match(/src:\s*"([^"]+)"/)?.[1];
    const alt = chunk.match(/alt:\s*(?:"((?:\\.|[^"\\])*)"|(\S+))/)?.[1] || '';
    const canonicalUrl = chunk.match(/canonicalUrl:\s*"([^"]+)"/)?.[1];
    if (src && canonicalUrl) imgs.push({ src, alt, canonicalUrl });
  }
  return imgs;
}
