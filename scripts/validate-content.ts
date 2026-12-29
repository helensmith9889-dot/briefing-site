import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isChineseLang, isDuplicateChinese, isValidHttpUrl, originalTextOf, type ArticleBlock } from '../src/lib/article.ts';
import { FORBIDDEN_BODY_PATTERNS, FORBIDDEN_DETAIL_STRINGS } from '../src/lib/forbidden.ts';
import { markdownToPairedBlocks } from '../src/lib/markdown-blocks.ts';
import { splitFrontmatter } from './cleanup/zhuan-md.ts';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(HERE, '..');

export type AllowlistEntry = {
  id: string;
  reason: string;
  skip?: Array<'original' | 'translation' | 'boilerplate' | 'images'>;
};

export type ValidationIssue = {
  id: string;
  check: string;
  message: string;
};

function loadAllowlist(repoRoot: string): Map<string, AllowlistEntry> {
  const file = path.join(repoRoot, 'src/content/validation-allowlist.json');
  if (!existsSync(file)) return new Map();
  const raw = JSON.parse(readFileSync(file, 'utf8')) as { entries?: AllowlistEntry[] };
  const map = new Map<string, AllowlistEntry>();
  for (const e of raw.entries || []) map.set(e.id, e);
  return map;
}

function allowed(allow: Map<string, AllowlistEntry>, id: string, check: string): boolean {
  const e = allow.get(id);
  if (!e) return false;
  if (!e.skip || e.skip.length === 0) return true;
  if (check === 'original' && e.skip.includes('original')) return true;
  if (check === 'translation' && e.skip.includes('translation')) return true;
  if (check === 'boilerplate' && e.skip.includes('boilerplate')) return true;
  if (check === 'images' && e.skip.includes('images')) return true;
  return false;
}

function localImageExists(repoRoot: string, src: string): boolean {
  if (!src.startsWith('/')) return true;
  const file = path.join(repoRoot, 'public', src.replace(/^\//, ''));
  return existsSync(file);
}

function checkBlocks(
  id: string,
  lang: string,
  canonicalUrl: string,
  blocks: ArticleBlock[],
  bodyText: string,
  repoRoot: string,
  allow: Map<string, AllowlistEntry>,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!canonicalUrl || !isValidHttpUrl(canonicalUrl)) {
    issues.push({ id, check: 'canonicalUrl', message: 'canonicalUrl is missing or invalid' });
  }
  const original = originalTextOf(blocks);
  if (original.replace(/\s+/g, '').length < 8 && !allowed(allow, id, 'original')) {
    issues.push({ id, check: 'original', message: 'original text is missing' });
  }
  if (!isChineseLang(lang) && !allowed(allow, id, 'translation')) {
    const textBlocks = blocks.filter((b) => b.type === 'paragraph' || b.type === 'heading' || b.type === 'quote');
    const missing = textBlocks.filter((b) => b.original.trim() && !(b.translation && b.translation.trim()));
    if (missing.length === textBlocks.length && textBlocks.length > 0) {
      issues.push({ id, check: 'translation', message: 'non-Chinese article is missing translation' });
    }
  }
  if (isChineseLang(lang)) {
    for (const b of blocks) {
      if ('translation' in b && b.translation && isDuplicateChinese(b.original, b.translation) && !allowed(allow, id, 'translation')) {
        issues.push({ id, check: 'chinese-duplication', message: 'Chinese original would render twice' });
        break;
      }
    }
  }
  if (!allowed(allow, id, 'boilerplate')) {
    for (const pat of FORBIDDEN_BODY_PATTERNS) {
      if (pat.re.test(bodyText)) {
        issues.push({ id, check: 'boilerplate', message: `forbidden pattern: ${pat.id}` });
      }
    }
    for (const s of FORBIDDEN_DETAIL_STRINGS) {
      if (bodyText.includes(s)) {
        issues.push({ id, check: 'boilerplate', message: `forbidden string: ${s}` });
      }
    }
  }
  if (!allowed(allow, id, 'images')) {
    for (const b of blocks) {
      if (b.type !== 'image') continue;
      if (b.src.startsWith('/images/') && !localImageExists(repoRoot, b.src)) {
        issues.push({ id, check: 'images', message: `missing local image ${b.src}` });
      }
    }
  }
  return issues;
}

export function validateRepo(repoRoot = DEFAULT_ROOT): { ok: boolean; issues: ValidationIssue[] } {
  const allow = loadAllowlist(repoRoot);
  const issues: ValidationIssue[] = [];

  const fullDir = path.join(repoRoot, 'src/content/fulltexts');
  for (const name of readdirSync(fullDir).filter((f) => f.endsWith('.json'))) {
    const file = path.join(fullDir, name);
    const data = JSON.parse(readFileSync(file, 'utf8')) as {
      slug?: string;
      canonicalUrl?: string;
      lang?: string;
      blocks?: ArticleBlock[];
      pairs?: unknown;
    };
    const id = `fulltext:${data.slug || name}`;
    if (data.pairs && !data.blocks) {
      issues.push({ id, check: 'schema', message: 'legacy pairs remain; run fulltext cleanup' });
      continue;
    }
    if (!data.lang || !Array.isArray(data.blocks)) {
      issues.push({ id, check: 'schema', message: 'missing lang or blocks' });
      continue;
    }
    issues.push(
      ...checkBlocks(id, data.lang, data.canonicalUrl || '', data.blocks, JSON.stringify(data.blocks), repoRoot, allow),
    );
  }

  const zhuanRoot = path.join(repoRoot, 'src/content/zhuan-md');
  for (const dateDir of readdirSync(zhuanRoot)) {
    const dir = path.join(zhuanRoot, dateDir);
    for (const name of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const file = path.join(dir, name);
      const raw = readFileSync(file, 'utf8');
      const { fields, body } = splitFrontmatter(raw);
      const id = `zhuan:${fields.date || dateDir}/${fields.slug || name}`;
      if (!fields.canonicalUrl || !isValidHttpUrl(fields.canonicalUrl)) {
        issues.push({ id, check: 'canonicalUrl', message: 'canonicalUrl is missing or invalid' });
      }
      const { lang, blocks } = markdownToPairedBlocks(body, fields.lang);
      issues.push(...checkBlocks(id, lang, fields.canonicalUrl || '', blocks, body, repoRoot, allow));
    }
  }

  return { ok: issues.length === 0, issues };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const result = validateRepo();
  if (!result.ok) {
    console.error(`validate: ${result.issues.length} issue(s)`);
    for (const i of result.issues.slice(0, 80)) {
      console.error(`  - ${i.id} [${i.check}] ${i.message}`);
    }
    if (result.issues.length > 80) console.error(`  … ${result.issues.length - 80} more`);
    process.exit(1);
  }
  console.log('validate: ok');
}
