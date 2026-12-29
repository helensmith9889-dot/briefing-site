import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

export type DigestRef = { date?: string; path: string };

const DATE_DIR = /(?:^|\/)(?:x-digest-)?(\d{4}-\d{2}-\d{2})(?:\/|$)/;
const DATE_FILE = /(\d{4}-\d{2}-\d{2})\.md$/;

export function discover(inputs: string[], opts: { date?: string; from?: string; to?: string }): DigestRef[] {
  const found: DigestRef[] = [];
  for (const input of inputs) {
    const abs = path.resolve(input);
    if (!existsSync(abs)) {
      throw new Error(`找不到输入：${input}`);
    }
    const st = statSync(abs);
    if (st.isFile()) {
      found.push(refFromPath(abs));
      continue;
    }
    found.push(...walkDir(abs));
  }
  let out = found;
  if (opts.date) out = out.filter((r) => (r.date || guessDate(r.path)) === opts.date);
  if (opts.from) out = out.filter((r) => (r.date || '') >= opts.from!);
  if (opts.to) out = out.filter((r) => (r.date || '') <= opts.to!);
  const seen = new Set<string>();
  return out.filter((r) => {
    if (seen.has(r.path)) return false;
    seen.add(r.path);
    return true;
  });
}

function walkDir(dir: string): DigestRef[] {
  const out: DigestRef[] = [];
  const entries = readdirSync(dir, { withFileTypes: true });
  const digestHere = entries.find((e) => e.isFile() && /^DIGEST\.md$/i.test(e.name));
  if (digestHere) {
    out.push(refFromPath(path.join(dir, digestHere.name)));
  }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isFile()) {
      if (/^DIGEST\.md$/i.test(e.name)) continue;
      if (DATE_FILE.test(e.name) && !/REWRITE|INDEX|README/i.test(e.name)) {
        out.push(refFromPath(p));
      }
      if (e.name.endsWith('.json') && e.name !== 'manifest.json' && !/package|tsconfig|lock/i.test(e.name)) {
        out.push(refFromPath(p));
      }
      continue;
    }
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === '.git' || e.name === 'dist') continue;
      out.push(...walkDir(p));
    }
  }
  return out;
}

function refFromPath(p: string): DigestRef {
  return { path: p, date: guessDate(p) };
}

function guessDate(p: string): string | undefined {
  return p.match(DATE_DIR)?.[1] || p.match(DATE_FILE)?.[1];
}
