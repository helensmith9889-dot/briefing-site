import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { BriefImage } from './types.ts';

const UA = 'briefing-site-import/1.0 (+https://news.magiczone.fun)';

function extFromUrl(url: string): string {
  const p = url.split('?')[0].toLowerCase();
  if (p.endsWith('.png')) return 'png';
  if (p.endsWith('.webp')) return 'webp';
  if (p.endsWith('.gif')) return 'gif';
  return 'jpg';
}

function isRemote(src: string): boolean {
  return /^https?:\/\//i.test(src);
}

export async function materializeImages(opts: {
  date: string;
  slug: string;
  images: BriefImage[];
  publicDir: string;
  download: boolean;
}): Promise<{ images: BriefImage[]; warnings: string[] }> {
  const warnings: string[] = [];
  const out: BriefImage[] = [];
  let n = 0;
  for (const img of opts.images) {
    if (!img.src) continue;
    if (!isRemote(img.src)) {
      out.push(img);
      continue;
    }
    if (!opts.download) {
      warnings.push(`跳过下载图片（--no-images）：${img.src}`);
      continue;
    }
    n += 1;
    const ext = extFromUrl(img.src);
    const rel = `/images/briefs/${opts.date}/${opts.slug}-${n}.${ext}`;
    const dest = path.join(opts.publicDir, rel.replace(/^\//, ''));
    const ok = await download(img.src, dest);
    if (!ok) {
      warnings.push(`图片下载失败，未写入条目：${img.src}`);
      continue;
    }
    out.push({ src: rel, alt: img.alt || '原帖配图', canonicalUrl: img.canonicalUrl });
  }
  return { images: out, warnings };
}

async function download(url: string, dest: string): Promise<boolean> {
  mkdirSync(path.dirname(dest), { recursive: true });
  if (existsSync(dest)) return true;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: 'image/*' },
      redirect: 'follow',
      signal: AbortSignal.timeout(45_000),
    });
    if (!res.ok) return false;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 200) return false;
    writeFileSync(dest, buf);
    return true;
  } catch {
    return false;
  }
}
