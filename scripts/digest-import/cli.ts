import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { CliOptions, DayResult, PublicItem } from './types.ts';
import { discover } from './discover.ts';
import { loadCatalog } from './existing.ts';
import { materializeImages } from './images.ts';
import {
  buildDayItems,
  discoverSidecar,
  parseDigestFile,
  parseEvidenceBlocks,
  type EvidenceBlock,
} from './parse.ts';
import { renderBrief, renderFulltext } from './render.ts';
import { loadStructuredDigestFiles } from './from-structured.ts';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(HERE, '../..');

export function parseArgs(argv: string[], repoRoot = DEFAULT_ROOT): CliOptions {
  const opts: CliOptions = {
    inputs: [],
    dryRun: false,
    downloadImages: true,
    writeFulltext: true,
    repoRoot,
  };
  const args = argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--no-images') opts.downloadImages = false;
    else if (a === '--no-fulltext') opts.writeFulltext = false;
    else if (a === '--date') opts.date = args[++i];
    else if (a === '--from') opts.from = args[++i];
    else if (a === '--to') opts.to = args[++i];
    else if (a === '--root') opts.repoRoot = path.resolve(args[++i]);
    else if (a === '--help' || a === '-h') opts.inputs.push('__help__');
    else if (a.startsWith('-')) throw new Error(`未知参数：${a}`);
    else opts.inputs.push(a);
  }
  return opts;
}

export function helpText(): string {
  return `将「X 早报」DIGEST.md 或结构化 JSON 导入本仓公开归档（briefs + fulltexts）。

用法：
  pnpm import:digest -- <DIGEST.md 或目录> [更多路径]
  pnpm import:digest -- --date 2026-12-08 import/samples
  pnpm import:digest -- import/drop-in/x-digest/2026-12-29
  pnpm import:digest -- --dry-run import/samples/2026-12-08/DIGEST.md

输入约定（不假设早报机器人箱子路径）：
  - 结构化 JSON：import/drop-in/x-digest/YYYY-MM-DD/<slug>.json（推荐，见 import/README.md）
  - 单个 DIGEST.md / 某日 .md（过渡期仍支持）
  - 含 DIGEST.md 的目录
  - 日期子目录 YYYY-MM-DD/DIGEST.md
  - x-digest-YYYY-MM-DD/DIGEST.md（若你本地仍用这个文件夹名）

默认对给定日期幂等覆盖 src/content/briefs/YYYY-MM-DD.md。
过滤后 0 条可发布条目时不写空刊。不造缺失日。
DIGEST 入选条目即使作者不在固定 27 源表里也会写入；YouTube 与屏蔽名单仍过滤。

本脚本不爬 X。DIGEST 里已有清洗原文 + 译文即可完成 MVP。
DIGEST 中写明的配图 URL（如 pbs.twimg.com、带图扩展名的站点 CDN）才会下载进 public/。
`;
}

export async function run(opts: CliOptions): Promise<DayResult[]> {
  if (opts.inputs.includes('__help__') || opts.inputs.length === 0) {
    process.stdout.write(helpText());
    if (opts.inputs.length === 0) process.exitCode = 1;
    return [];
  }
  const refs = discover(opts.inputs, {
    date: opts.date,
    from: opts.from,
    to: opts.to,
  });
  if (refs.length === 0) {
    throw new Error('没有找到任何 DIGEST。请传入文件或目录。');
  }
  const briefsDir = path.join(opts.repoRoot, 'src/content/briefs');
  const fulltextsDir = path.join(opts.repoRoot, 'src/content/fulltexts');
  const publicDir = path.join(opts.repoRoot, 'public');
  const catalog = loadCatalog(briefsDir);
  const results: DayResult[] = [];

  const jsonRefs = refs.filter((r) => r.path.endsWith('.json'));
  const mdRefs = refs.filter((r) => !r.path.endsWith('.json'));

  const jsonByDate = new Map<string, string[]>();
  for (const ref of jsonRefs) {
    const date = opts.date || ref.date;
    if (!date) throw new Error(`无法从 ${ref.path} 解析日期，请传 --date`);
    const list = jsonByDate.get(date) ?? [];
    list.push(ref.path);
    jsonByDate.set(date, list);
  }
  for (const [date, files] of jsonByDate) {
    const builtItems = loadStructuredDigestFiles(files);
    const warnings: string[] = [];
    const items: PublicItem[] = [];
    for (const item of builtItems) {
      const imgs = await materializeImages({
        date,
        slug: item.slug,
        images: item.images,
        publicDir,
        download: opts.downloadImages,
      });
      warnings.push(...imgs.warnings);
      items.push({ ...item, images: imgs.images });
      catalog.slugByCanonical.set(item.canonicalUrl, item.slug);
    }
    const result: DayResult = {
      date,
      digestPath: files[0],
      items,
      filtered: [],
      warnings,
    };
    results.push(result);
    if (items.length === 0) {
      warnings.push(`${date}：过滤后 0 条，不写空刊（也不造这一天）。`);
      printDay(result);
      continue;
    }
    if (!opts.dryRun) {
      mkdirSync(briefsDir, { recursive: true });
      writeFileSync(path.join(briefsDir, `${date}.md`), renderBrief(date, items));
      if (opts.writeFulltext) {
        mkdirSync(fulltextsDir, { recursive: true });
        for (const item of items) {
          if (!item.blocks.length) throw new Error(`${item.slug}: original text is missing`);
          writeFileSync(path.join(fulltextsDir, `${item.slug}.json`), renderFulltext(item));
        }
      }
    }
    printDay(result);
  }

  for (const ref of mdRefs) {
    const parsed = parseDigestFile(ref.path, opts.date || ref.date);
    attachSidecars(parsed.evidence, ref.path);
    const built = buildDayItems({
      date: parsed.date,
      digestPath: ref.path,
      frontItems: parsed.frontItems,
      evidence: parsed.evidence,
      catalog,
    });
    const warnings = [...built.warnings];
    const items: PublicItem[] = [];
    for (const item of built.items) {
      const imgs = await materializeImages({
        date: parsed.date,
        slug: item.slug,
        images: item.images,
        publicDir,
        download: opts.downloadImages,
      });
      warnings.push(...imgs.warnings);
      items.push({ ...item, images: imgs.images });
      catalog.slugByCanonical.set(item.canonicalUrl, item.slug);
    }

    const result: DayResult = {
      date: parsed.date,
      digestPath: ref.path,
      items,
      filtered: built.filtered,
      warnings,
    };
    results.push(result);

    if (items.length === 0) {
      warnings.push(`${parsed.date}：过滤后 0 条，不写空刊（也不造这一天）。`);
      printDay(result);
      continue;
    }

    if (!opts.dryRun) {
      mkdirSync(briefsDir, { recursive: true });
      writeFileSync(path.join(briefsDir, `${parsed.date}.md`), renderBrief(parsed.date, items));
      if (opts.writeFulltext) {
        mkdirSync(fulltextsDir, { recursive: true });
        for (const item of items) {
          if (!item.blocks.length) throw new Error(`${item.slug}: original text is missing`);
          writeFileSync(path.join(fulltextsDir, `${item.slug}.json`), renderFulltext(item));
        }
      }
    }
    printDay(result);
  }
  return results;
}

function attachSidecars(evidence: EvidenceBlock[], digestPath: string): void {
  for (const block of evidence) {
    for (const name of block.sidecars) {
      const found = discoverSidecar(digestPath, name);
      if (!found) continue;
      const extra = parseEvidenceBlocks(`## ${block.id} · sidecar\n${readFileSync(found, 'utf8')}`);
      for (const e of extra) {
        if (e.chunks.length) block.chunks.push(...e.chunks);
      }
    }
  }
}

function printDay(day: DayResult): void {
  const sources = [...new Set(day.items.map((i) => i.sourceId))].join(', ') || '—';
  console.log(
    `${day.date}  公开 ${day.items.length} 条  过滤 ${day.filtered.length} 条  来源：${sources}`,
  );
  for (const it of day.items) {
    console.log(`  - ${it.slug}  ${it.sourceId}  ${it.canonicalUrl}`);
  }
  for (const f of day.filtered) {
    console.log(`  × ${f.reason}  ${f.title.slice(0, 60)}`);
  }
  for (const w of day.warnings) console.log(`  ! ${w}`);
}
