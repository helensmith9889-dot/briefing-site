import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  cpSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { yamlQuote, yamlScalar } from '../digest-import/yaml.ts';
import { isValidHttpUrl, originalTextOf, isChineseLang, needsTranslation } from '../../src/lib/article.ts';
import { blocksToMarkdown, markdownToPairedBlocks } from '../../src/lib/markdown-blocks.ts';
import { parseZhuanStructured, isStructuredArticleJson } from '../schema/structured-article.ts';
import { cleanZhuanBody } from '../cleanup/zhuan-md.ts';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(HERE, '../..');
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type ManifestEntry = {
  archive_date?: string;
  url?: string;
  filename?: string;
  sha256?: string;
  local_dir?: string;
  stage?: string;
  classification?: string;
};

export type ZhuanItem = {
  date: string;
  slug: string;
  title: string;
  canonicalUrl: string;
  authorHandle: string;
  authorName: string;
  sourceUrl: string;
  originalFilename: string;
  classification: string;
  markdownPath: string;
  mediaDir?: string;
  body: string;
  lang: string;
};

export type CliOptions = {
  inputs: string[];
  date?: string;
  dryRun: boolean;
  repoRoot: string;
};

export type RunResult = {
  date: string;
  archivePath: string;
  items: ZhuanItem[];
  skipped: { reason: string; detail: string }[];
  written: number;
  warnings: string[];
};

export function parseArgs(argv: string[], repoRoot = DEFAULT_ROOT): CliOptions {
  const opts: CliOptions = { inputs: [], dryRun: false, repoRoot };
  const args = argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--') continue;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--date') opts.date = args[++i];
    else if (a === '--root') opts.repoRoot = path.resolve(args[++i]);
    else if (a === '--help' || a === '-h') opts.inputs.push('__help__');
    else if (a.startsWith('-')) throw new Error(`未知参数：${a}`);
    else opts.inputs.push(a);
  }
  return opts;
}

export function helpText(): string {
  return `将当天「链接转 MD」归档导入本仓公开站（不走早报白名单，不改早报刊）。

用法：
  pnpm import:zhuan-md -- --date 2026-12-11 /path/to/zhuan-md-2026-12-11
  pnpm import:zhuan-md -- --date 2026-12-11 import/drop-in/zhuan-md/2026-12-11
  pnpm import:zhuan-md -- --dry-run --date 2026-12-11 /path/to/zhuan-md-2026-12-11

输入（二选一）：
  - 结构化 JSON：import/drop-in/zhuan-md/YYYY-MM-DD/<slug>.json（推荐，见 import/README.md）
  - 含 manifest.json 的当天目录（解压后的 zhuan-md-YYYY-MM-DD/，过渡期仍支持）

--date 必填，只写入该归档日。manifest 里其他日期、没有 Markdown、sha256 对不上的条目一律跳过。
原链接可以是 X 帖或网页（例如 grok.com），不走早报固定源白名单。
过滤后 0 篇则不写盘、不造空日、不删已有该日转 MD。

缺原文、缺合法 canonicalUrl、或非中文缺译文时硬失败，不会静默丢掉段落。
本脚本不爬 X、不改早报导入、不改源名单。相对路径 media/ 会改写成站点绝对路径以便上线。
`;
}

export async function run(opts: CliOptions): Promise<RunResult> {
  if (opts.inputs.includes('__help__') || opts.inputs.length === 0) {
    process.stdout.write(helpText());
    if (opts.inputs.length === 0) process.exitCode = 1;
    return emptyResult();
  }
  if (!opts.date || !DATE_RE.test(opts.date)) {
    throw new Error('必须用 --date YYYY-MM-DD 指定归档日。只写入这一天。');
  }

  const structured = tryStructuredDir(opts.inputs[0], opts.date);
  if (structured) return importStructured(opts, structured);

  const archivePath = resolveArchiveDir(opts.inputs[0], opts.date);
  const manifestPath = path.join(archivePath, 'manifest.json');
  if (!existsSync(manifestPath)) {
    throw new Error(`找不到 manifest.json：${manifestPath}`);
  }

  const manifest = readManifest(manifestPath);
  const skipped: RunResult['skipped'] = [];
  const warnings: string[] = [];
  const items: ZhuanItem[] = [];
  const usedSlugs = new Set<string>();

  for (const entry of manifest) {
    const archiveDate = (entry.archive_date || '').trim();
    if (archiveDate !== opts.date) {
      skipped.push({
        reason: `归档日不是 ${opts.date}`,
        detail: `${entry.filename || entry.url || JSON.stringify(entry)}（${archiveDate || '无日期'}）`,
      });
      continue;
    }
    const built = buildItem(archivePath, entry, opts.date, usedSlugs, opts.repoRoot);
    if ('skip' in built) {
      skipped.push(built.skip);
      continue;
    }
    usedSlugs.add(built.item.slug);
    items.push(built.item);
    warnings.push(...built.warnings);
  }

  const result: RunResult = {
    date: opts.date,
    archivePath,
    items,
    skipped,
    written: 0,
    warnings,
  };
  printResult(result);

  if (items.length === 0) {
    warnings.push(`${opts.date}：合格 0 篇，不写空的转 MD，也不造这一天。`);
    for (const w of warnings) console.log(`  ! ${w}`);
    return result;
  }

  if (!opts.dryRun) {
    writeDay(opts.repoRoot, opts.date, items);
    result.written = items.length;
  }
  return result;
}

function emptyResult(): RunResult {
  return { date: '', archivePath: '', items: [], skipped: [], written: 0, warnings: [] };
}

function tryStructuredDir(input: string, date: string): string[] | null {
  const abs = path.resolve(input);
  if (!existsSync(abs)) return null;
  const st = statSync(abs);
  const files: string[] = [];
  if (st.isFile() && abs.endsWith('.json')) {
    files.push(abs);
  } else if (st.isDirectory()) {
    const names = readdirSync(abs).filter((n) => n.endsWith('.json') && n !== 'manifest.json');
    for (const n of names) files.push(path.join(abs, n));
    const nested = path.join(abs, date);
    if (existsSync(nested) && statSync(nested).isDirectory()) {
      for (const n of readdirSync(nested).filter((x) => x.endsWith('.json'))) {
        files.push(path.join(nested, n));
      }
    }
  }
  if (files.length === 0) return null;
  try {
    const first = JSON.parse(readFileSync(files[0], 'utf8')) as unknown;
    if (!isStructuredArticleJson(first)) return null;
  } catch {
    return null;
  }
  return files;
}

function importStructured(opts: CliOptions, files: string[]): RunResult {
  const items: ZhuanItem[] = [];
  const usedSlugs = new Set<string>();
  const skipped: RunResult['skipped'] = [];
  for (const file of files) {
    const raw = JSON.parse(readFileSync(file, 'utf8')) as unknown;
    const parsed = parseZhuanStructured(raw, path.basename(file));
    if (parsed.date !== opts.date) {
      skipped.push({ reason: `归档日不是 ${opts.date}`, detail: file });
      continue;
    }
    let slug = parsed.slug || slugFrom(parsed.authorHandle, parsed.canonicalUrl);
    if (usedSlugs.has(slug)) {
      let n = 2;
      while (usedSlugs.has(`${slug}-${n}`)) n += 1;
      slug = `${slug}-${n}`;
    }
    usedSlugs.add(slug);
    const body = blocksToMarkdown(parsed.blocks, parsed.lang);
    items.push({
      date: parsed.date,
      slug,
      title: parsed.title,
      canonicalUrl: parsed.canonicalUrl,
      authorHandle: parsed.authorHandle,
      authorName: parsed.authorName,
      sourceUrl: parsed.sourceUrl,
      originalFilename: parsed.originalFilename || path.basename(file),
      classification: parsed.classification || '',
      markdownPath: file,
      body,
      lang: parsed.lang,
    });
  }
  const result: RunResult = {
    date: opts.date!,
    archivePath: path.dirname(files[0]),
    items,
    skipped,
    written: 0,
    warnings: [],
  };
  printResult(result);
  if (items.length === 0) return result;
  if (!opts.dryRun) {
    writeDay(opts.repoRoot, opts.date!, items);
    result.written = items.length;
  }
  return result;
}

function assertPublishable(label: string, canonicalUrl: string, lang: string, body: string): void {
  if (!canonicalUrl || !isValidHttpUrl(canonicalUrl)) {
    throw new Error(`${label}: canonicalUrl is missing or invalid`);
  }
  const { blocks } = markdownToPairedBlocks(body, lang);
  if (originalTextOf(blocks).replace(/\s+/g, '').length < 8) {
    throw new Error(`${label}: original text is missing`);
  }
  if (!isChineseLang(lang)) {
    const missing = blocks.some(
      (b) =>
        (b.type === 'paragraph' || b.type === 'heading' || b.type === 'quote') &&
        needsTranslation(lang, b.original) &&
        !(b.translation && b.translation.trim()),
    );
    if (missing) throw new Error(`${label}: non-Chinese article is missing translation`);
  }
}

function resolveArchiveDir(input: string, date: string): string {
  const abs = path.resolve(input);
  if (!existsSync(abs)) throw new Error(`找不到输入：${input}`);
  const st = statSync(abs);
  if (st.isFile()) throw new Error('请传入解压后的目录（含 manifest.json），不要直接传 zip。');
  const here = path.join(abs, 'manifest.json');
  if (existsSync(here)) return abs;
  const nested = path.join(abs, `zhuan-md-${date}`, 'manifest.json');
  if (existsSync(nested)) return path.join(abs, `zhuan-md-${date}`);
  const named = path.join(abs, `zhuan-md-${date}`);
  if (existsSync(named)) return named;
  throw new Error(`目录里没有 manifest.json，也没有 zhuan-md-${date}/：${abs}`);
}

function readManifest(file: string): ManifestEntry[] {
  const raw = JSON.parse(readFileSync(file, 'utf8')) as unknown;
  if (!Array.isArray(raw)) throw new Error('manifest.json 必须是数组。');
  return raw as ManifestEntry[];
}

function buildItem(
  archivePath: string,
  entry: ManifestEntry,
  date: string,
  usedSlugs: Set<string>,
  repoRoot: string,
): { item: ZhuanItem; warnings: string[] } | { skip: { reason: string; detail: string } } {
  const warnings: string[] = [];
  const url = (entry.url || '').trim();
  const filename = (entry.filename || '').trim();
  const localDir = (entry.local_dir || '').trim();
  const label = filename || url || localDir || '(无名条目)';
  if (!url) return { skip: { reason: '没有原链接', detail: label } };
  if (!localDir) return { skip: { reason: '没有 local_dir', detail: label } };

  const dir = path.join(archivePath, localDir);
  if (!existsSync(dir) || !statSync(dir).isDirectory()) {
    return { skip: { reason: '找不到条目目录', detail: `${label} → ${localDir}` } };
  }

  const mdPath = filename ? path.join(dir, filename) : findMarkdown(dir);
  if (!mdPath || !existsSync(mdPath)) {
    return { skip: { reason: '没有 Markdown（可能仍在转换）', detail: label } };
  }

  const bytes = readFileSync(mdPath);
  if (entry.sha256) {
    const actual = createHash('sha256').update(bytes).digest('hex');
    if (actual !== entry.sha256.toLowerCase()) {
      return {
        skip: {
          reason: 'sha256 与 manifest 不一致',
          detail: `${label} 期望 ${entry.sha256} 实际 ${actual}`,
        },
      };
    }
  }

  const markdown = bytes.toString('utf8');
  const { handle, sourceUrl } = parseCanonicalUrl(url);
  if (!handle) return { skip: { reason: '原链接无法解析', detail: url } };

  const title = firstHeading(markdown) || stripMdExt(filename) || `${handle} 转 MD`;
  const author = parseAuthor(markdown, handle);
  let slug = slugFrom(handle, url);
  if (usedSlugs.has(slug)) {
    let n = 2;
    while (usedSlugs.has(`${slug}-${n}`)) n++;
    slug = `${slug}-${n}`;
  }
  if (!SLUG_RE.test(slug)) {
    return { skip: { reason: '无法生成合法 slug', detail: `${label} → ${slug}` } };
  }

  const mediaDir = path.join(dir, 'media');
  const publicPrefix = `/images/zhuan-md/${date}/${slug}`;
  const rewritten = rewriteMediaPaths(markdown, publicPrefix);
  const cleaned = cleanZhuanBody(rewritten, {
    title,
    date,
    slug,
    repoRoot,
    mediaDir: existsSync(mediaDir) && statSync(mediaDir).isDirectory() ? mediaDir : undefined,
  });
  const { lang } = markdownToPairedBlocks(cleaned.body);
  assertPublishable(slug, url, lang, cleaned.body);
  if (existsSync(mediaDir) && !statSync(mediaDir).isDirectory()) {
    warnings.push(`${slug}: media 不是目录，跳过配图复制`);
  }

  return {
    item: {
      date,
      slug,
      title,
      canonicalUrl: url,
      authorHandle: handle,
      authorName: author,
      sourceUrl,
      originalFilename: path.basename(mdPath),
      classification: (entry.classification || '').trim(),
      markdownPath: mdPath,
      mediaDir: existsSync(mediaDir) && statSync(mediaDir).isDirectory() ? mediaDir : undefined,
      body: cleaned.body,
      lang,
    },
    warnings,
  };
}

function findMarkdown(dir: string): string | undefined {
  const names = readdirSync(dir).filter((n) => n.endsWith('.md') && !n.startsWith('.'));
  if (names.length === 1) return path.join(dir, names[0]);
  return undefined;
}

function parseCanonicalUrl(url: string): { handle: string; sourceUrl: string } {
  const x = url.match(/https?:\/\/(?:www\.)?(?:x|twitter)\.com\/([^/?#]+)\/status\/(\d+)/i);
  if (x) return { handle: x[1], sourceUrl: `https://x.com/${x[1]}` };
  try {
    const u = new URL(url);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return { handle: '', sourceUrl: url };
    const host = u.hostname.replace(/^www\./i, '').split('.')[0] || '';
    if (!host) return { handle: '', sourceUrl: url };
    return { handle: host, sourceUrl: u.origin };
  } catch {
    return { handle: '', sourceUrl: url };
  }
}

function slugFrom(handle: string, url: string): string {
  const status = url.match(/status\/(\d+)/i)?.[1] || '';
  const h = handle.toLowerCase().replace(/[^a-z0-9]+/g, '');
  if (status) return `${h}-${status.slice(-6) || 'post'}`;
  try {
    const path = new URL(url).pathname.replace(/\/+$/, '');
    const last = (path.split('/').filter(Boolean).pop() || 'post')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return `${h}-${last || 'post'}`;
  } catch {
    return `${h}-post`;
  }
}

function firstHeading(markdown: string): string {
  const m = markdown.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : '';
}

function stripMdExt(name: string): string {
  return name.replace(/\.md$/i, '').trim();
}

function parseAuthor(markdown: string, handle: string): string {
  const m = markdown.match(/\*\*作者：\*\*\s*(.+)/);
  if (!m) return `@${handle}`;
  const raw = m[1]
    .replace(/（@[^）]+）|\(@[^)]+\)/g, '')
    .split(/[；;]/)[0]
    .replace(/（[^）]*）|\([^)]*\)/g, '')
    .trim();
  return raw || `@${handle}`;
}

export function rewriteMediaPaths(markdown: string, publicPrefix: string): string {
  return markdown.replace(/\]\((?:\.\.?\/)?media\//g, `](${publicPrefix}/media/`);
}

function writeDay(repoRoot: string, date: string, items: ZhuanItem[]): void {
  const contentDir = path.join(repoRoot, 'src/content/zhuan-md', date);
  const publicDir = path.join(repoRoot, 'public/images/zhuan-md', date);
  rmSync(contentDir, { recursive: true, force: true });
  rmSync(publicDir, { recursive: true, force: true });
  mkdirSync(contentDir, { recursive: true });
  mkdirSync(publicDir, { recursive: true });

  for (const item of items) {
    writeFileSync(path.join(contentDir, `${item.slug}.md`), renderZhuanFile(item));
    if (item.mediaDir) {
      const dest = path.join(publicDir, item.slug, 'media');
      mkdirSync(path.dirname(dest), { recursive: true });
      cpSync(item.mediaDir, dest, { recursive: true });
    }
  }
}

export function renderZhuanFile(item: ZhuanItem): string {
  const lines = [
    '---',
    `date: ${yamlQuote(item.date)}`,
    `slug: ${yamlScalar(item.slug)}`,
    `title: ${yamlQuote(item.title)}`,
    `canonicalUrl: ${yamlQuote(item.canonicalUrl)}`,
    `authorHandle: ${yamlQuote(item.authorHandle)}`,
    `authorName: ${yamlQuote(item.authorName)}`,
    `sourceUrl: ${yamlQuote(item.sourceUrl)}`,
    `originalFilename: ${yamlQuote(item.originalFilename)}`,
  ];
  if (item.classification) lines.push(`classification: ${yamlQuote(item.classification)}`);
  if (item.lang) lines.push(`lang: ${yamlQuote(item.lang)}`);
  const body = item.body.replace(/^\uFEFF/, '').replace(/^\n+/, '');
  return `${lines.join('\n')}\n---\n\n${body.endsWith('\n') ? body : `${body}\n`}`;
}

function printResult(result: RunResult): void {
  console.log(`${result.date}  转 MD 合格 ${result.items.length} 篇  跳过 ${result.skipped.length} 篇`);
  for (const it of result.items) {
    console.log(`  - ${it.slug}  @${it.authorHandle}  ${it.canonicalUrl}`);
  }
  for (const s of result.skipped) {
    console.log(`  × ${s.reason}  ${s.detail.slice(0, 80)}`);
  }
  for (const w of result.warnings) console.log(`  ! ${w}`);
}
