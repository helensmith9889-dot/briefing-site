import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const DIST = path.join(ROOT, 'dist');

const FORBIDDEN = [
  '目录大纲',
  '核心要点',
  '版权归原作者',
  '逐段中英对照全文',
  '归档原文 · 未改写成摘要',
  '图文归档 · 版权归原作者',
  '本站仅作双语工程归档',
  '本站按用户归档日展示转 MD',
  '媒体汇总',
  '素材清单',
  '媒体清单',
  '媒体表',
  '配图清单',
];

type PageResult = {
  file: string;
  url: string;
  ok: boolean;
  issues: string[];
};

function walkHtml(dir: string, acc: string[] = []): string[] {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walkHtml(p, acc);
    else if (name === 'index.html') acc.push(p);
  }
  return acc;
}

function isDetailPage(file: string): boolean {
  const rel = path.relative(path.join(DIST, 'd'), file);
  if (rel.startsWith('..')) return false;
  const parts = rel.split(path.sep);
  if (parts.length === 2) return false;
  return parts.includes('zhuan') || parts.length >= 3;
}

function auditPage(file: string): PageResult {
  const raw = readFileSync(file, 'utf8');
  const html = raw.replace(/<head[\s\S]*?<\/head>/i, '');
  const rel = path.relative(DIST, file);
  const url = '/' + rel.replace(/index\.html$/, '').replace(/\\/g, '/').replace(/\/$/, '');
  const issues: string[] = [];

  if (!/<h1[\s\S]*?>[\s\S]+?<\/h1>/.test(html)) issues.push('missing title h1');
  if (!/class="[^"]*reader-back[^"]*"/.test(html)) issues.push('missing back link');

  const canonical = [...html.matchAll(/data-canonical-url="([^"]+)"/g)].map((m) => m[1]);
  if (canonical.length !== 1) issues.push(`canonicalUrl count ${canonical.length}, expected 1`);

  if (!/class="[^"]*pair-original[^"]*"/.test(html) && !/<p>这条尚未写入原文/.test(html)) {
    issues.push('missing original text');
  }

  const lang = html.match(/data-lang="([^"]+)"/)?.[1] || '';
  if (lang && lang !== 'zh' && !/pair-translation/.test(html) && !/<p>这条尚未写入原文/.test(html)) {
    issues.push('non-Chinese page missing translation');
  }
  if (lang === 'zh' && (html.match(/class="[^"]*pair-translation[^"]*"/g) || []).length > 0) {
    issues.push('Chinese original rendered a translation (duplicate Chinese risk)');
  }

  for (const s of FORBIDDEN) {
    if (html.includes(s)) issues.push(`forbidden: ${s}`);
  }
  if (/class="[^"]*reader-outline[^"]*"/.test(html)) issues.push('TOC/sidebar present');
  if (/class="[^"]*takeaways-callout[^"]*"/.test(html)) issues.push('takeaways present');
  if (/<figcaption[\s>]/.test(html)) issues.push('image caption present');
  if (/class="[^"]*article-footer-note[^"]*"/.test(html)) issues.push('footer copyright present');

  return { file: rel, url, ok: issues.length === 0, issues };
}

export function auditDetailPages(): { total: number; ok: number; fail: PageResult[] } {
  const files = walkHtml(path.join(DIST, 'd')).filter(isDetailPage);
  const results = files.map(auditPage);
  return {
    total: results.length,
    ok: results.filter((r) => r.ok).length,
    fail: results.filter((r) => !r.ok),
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const r = auditDetailPages();
  console.log(`detail pages: ${r.ok}/${r.total} ok`);
  for (const f of r.fail.slice(0, 40)) {
    console.error(`  FAIL ${f.url}: ${f.issues.join('; ')}`);
  }
  if (r.fail.length > 40) console.error(`  … ${r.fail.length - 40} more`);
  if (r.ok !== r.total) process.exit(1);
}
