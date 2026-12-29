import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanPairText, pairsToBlocks } from '../../src/lib/pairs-blocks.ts';
import { originalTextOf, type ArticleBlock } from '../../src/lib/article.ts';
import { refineStructuredBlocks } from '../../src/lib/markdown-blocks.ts';

const SKIP_DATES = new Set(['2026-12-10', '2026-12-19', '2026-12-20', '2026-12-21']);

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_ROOT = path.resolve(HERE, '../..');

export type FulltextCleanupResult = {
  file: string;
  slug: string;
  changed: boolean;
  exception?: string;
  beforePairs: number;
  afterBlocks: number;
};

export type FulltextCleanupReport = {
  cleaned: number;
  unchanged: number;
  exceptions: { file: string; reason: string }[];
  synthesized: number;
  results: FulltextCleanupResult[];
};

type LegacyFulltext = {
  slug: string;
  canonicalUrl: string;
  lang?: string;
  pairs?: { original: string; zh: string }[];
  blocks?: unknown[];
};

function listFulltexts(repoRoot: string): string[] {
  const dir = path.join(repoRoot, 'src/content/fulltexts');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => path.join(dir, f))
    .sort();
}

function skippedSlugs(repoRoot: string): Set<string> {
  const skip = new Set<string>();
  const dir = path.join(repoRoot, 'src/content/briefs');
  if (!existsSync(dir)) return skip;
  for (const date of SKIP_DATES) {
    const file = path.join(dir, `${date}.md`);
    if (!existsSync(file)) continue;
    const text = readFileSync(file, 'utf8');
    for (const m of text.matchAll(/\n    slug:\s*(\S+)/g)) {
      skip.add(m[1].replace(/^"|"$/g, ''));
    }
  }
  return skip;
}

function listBriefItems(repoRoot: string): { slug: string; canonicalUrl: string; excerpt: string; excerptZh: string }[] {
  const dir = path.join(repoRoot, 'src/content/briefs');
  const items: { slug: string; canonicalUrl: string; excerpt: string; excerptZh: string }[] = [];
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(path.join(dir, name), 'utf8');
    const chunks = text.split(/\n  - date:/).slice(1);
    for (const chunk of chunks) {
      const slug = chunk.match(/\n    slug:\s*(\S+)/)?.[1]?.replace(/^"|"$/g, '') || '';
      const canonicalUrl = chunk.match(/\n    canonicalUrl:\s*"(.*)"/)?.[1] || '';
      const excerpt = chunk.match(/\n    excerpt:\s*"(.*)"/)?.[1]?.replace(/\\"/g, '"') || '';
      const excerptZh = chunk.match(/\n    excerptZh:\s*"(.*)"/)?.[1]?.replace(/\\"/g, '"') || '';
      if (slug) items.push({ slug, canonicalUrl, excerpt, excerptZh });
    }
  }
  return items;
}

function cleanExistingBlocks(blocks: ArticleBlock[]): ArticleBlock[] {
  const out: ArticleBlock[] = [];
  for (const block of blocks) {
    if (block.type === 'image' || block.type === 'thread_break') {
      out.push(block);
      continue;
    }
    if (block.type === 'list') {
      const items = block.items
        .map((it) => ({
          original: cleanPairText(it.original),
          translation: it.translation ? cleanPairText(it.translation) : it.translation,
        }))
        .filter((it) => it.original.trim());
      if (items.length === 0) continue;
      out.push({
        ...block,
        items,
        original: items.map((it) => it.original).join('\n'),
        translation: block.translation ? items.map((it) => it.translation || '').join('\n') : block.translation,
      });
      continue;
    }
    const original = cleanPairText(block.original || '');
    if (!original) continue;
    const translation = block.translation ? cleanPairText(block.translation) : block.translation;
    out.push({ ...block, original, translation });
  }
  return refineStructuredBlocks(out, 'en');
}

export function cleanupFulltextJson(raw: string): { json: string; changed: boolean; exception?: string; slug: string; beforePairs: number; afterBlocks: number } {
  const data = JSON.parse(raw) as LegacyFulltext;
  const slug = data.slug;
  const canonicalUrl = data.canonicalUrl;
  if (!slug || !canonicalUrl) {
    return { json: raw, changed: false, exception: 'missing slug or canonicalUrl', slug: slug || '', beforePairs: 0, afterBlocks: 0 };
  }
  const pairs = Array.isArray(data.pairs) ? data.pairs : [];
  if (pairs.length === 0 && Array.isArray(data.blocks) && data.blocks.length > 0 && data.lang) {
    const blocks = cleanExistingBlocks(data.blocks as ArticleBlock[]);
    if (originalTextOf(blocks).replace(/\s+/g, '').length < 8) {
      return {
        json: raw,
        changed: false,
        exception: 'cleanup would drop original text; preserved existing blocks',
        slug,
        beforePairs: 0,
        afterBlocks: data.blocks.length,
      };
    }
    const normalized = `${JSON.stringify({ slug, canonicalUrl, lang: data.lang, blocks }, null, 2)}\n`;
    return { json: normalized, changed: normalized !== raw, slug, beforePairs: 0, afterBlocks: blocks.length };
  }
  const { lang, blocks } = pairsToBlocks(pairs, data.lang);
  if (originalTextOf(blocks).replace(/\s+/g, '').length < 8) {
    return {
      json: raw,
      changed: false,
      exception: 'cleanup would drop original text; preserved existing pairs',
      slug,
      beforePairs: pairs.length,
      afterBlocks: 0,
    };
  }
  const next = `${JSON.stringify({ slug, canonicalUrl, lang, blocks }, null, 2)}\n`;
  return { json: next, changed: next !== raw, slug, beforePairs: pairs.length, afterBlocks: blocks.length };
}

export function runFulltextCleanup(opts: { repoRoot?: string; write: boolean }): FulltextCleanupReport {
  const repoRoot = opts.repoRoot || DEFAULT_ROOT;
  const files = listFulltexts(repoRoot);
  const results: FulltextCleanupResult[] = [];
  const exceptions: { file: string; reason: string }[] = [];
  let cleaned = 0;
  let unchanged = 0;
  let synthesized = 0;

  const known = new Set(files.map((f) => path.basename(f, '.json')));
  const briefItems = listBriefItems(repoRoot);
  const skip = skippedSlugs(repoRoot);

  for (const file of files) {
    const slug = path.basename(file, '.json');
    if (skip.has(slug)) {
      unchanged += 1;
      results.push({
        file: path.relative(repoRoot, file),
        slug,
        changed: false,
        beforePairs: 0,
        afterBlocks: 0,
      });
      continue;
    }
    const raw = readFileSync(file, 'utf8');
    const r = cleanupFulltextJson(raw);
    const rel = path.relative(repoRoot, file);
    const row: FulltextCleanupResult = {
      file: rel,
      slug: r.slug,
      changed: r.changed,
      exception: r.exception,
      beforePairs: r.beforePairs,
      afterBlocks: r.afterBlocks,
    };
    results.push(row);
    if (r.exception) exceptions.push({ file: rel, reason: r.exception });
    if (r.changed && !r.exception) {
      cleaned += 1;
      if (opts.write) writeFileSync(file, r.json);
    } else if (!r.changed) {
      unchanged += 1;
    }
  }

  for (const item of briefItems) {
    if (known.has(item.slug) || skip.has(item.slug)) continue;
    if (!item.excerpt.trim()) {
      exceptions.push({ file: `src/content/fulltexts/${item.slug}.json`, reason: 'no fulltext and excerpt empty; skipped synthesize' });
      continue;
    }
    const { lang, blocks } = pairsToBlocks([{ original: item.excerpt, zh: item.excerptZh || item.excerpt }]);
    const json = `${JSON.stringify({ slug: item.slug, canonicalUrl: item.canonicalUrl, lang, blocks }, null, 2)}\n`;
    const dest = path.join(repoRoot, 'src/content/fulltexts', `${item.slug}.json`);
    results.push({
      file: path.relative(repoRoot, dest),
      slug: item.slug,
      changed: true,
      beforePairs: 1,
      afterBlocks: blocks.length,
    });
    synthesized += 1;
    cleaned += 1;
    if (opts.write) writeFileSync(dest, json);
  }

  return { cleaned, unchanged, exceptions, synthesized, results };
}

function formatReport(report: FulltextCleanupReport, dryRun: boolean): string {
  return [
    `fulltext cleanup ${dryRun ? '(dry-run)' : '(write)'}`,
    `cleaned: ${report.cleaned}  unchanged: ${report.unchanged}  synthesized: ${report.synthesized}  exceptions: ${report.exceptions.length}`,
    ...report.exceptions.map((e) => `  - ${e.file}: ${e.reason}`),
  ].join('\n');
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const write = process.argv.includes('--write');
  const report = runFulltextCleanup({ write });
  console.log(formatReport(report, !write));
  const out = write ? 'scripts/cleanup/fulltexts.report.json' : 'scripts/cleanup/fulltexts.dry-run.json';
  writeFileSync(
    path.join(DEFAULT_ROOT, out),
    JSON.stringify(
      {
        cleaned: report.cleaned,
        unchanged: report.unchanged,
        synthesized: report.synthesized,
        exceptions: report.exceptions,
        files: report.results,
      },
      null,
      2,
    ),
  );
}
