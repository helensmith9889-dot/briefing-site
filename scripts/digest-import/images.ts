import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { BriefImage } from './types.ts';

const UA = 'briefing-site-import/1.0 (+https://news.magiczone.fun)';
const IMAGE_EXTS = ['png', 'jpg', 'webp', 'gif'] as const;

function extFromUrl(url: string): string {
  const p = url.split('?')[0].toLowerCase();
  if (p.endsWith('.png')) return 'png';
  if (p.endsWith('.webp')) return 'webp';
  if (p.endsWith('.gif')) return 'gif';
  return 'jpg';
}

function extFromBuffer(buf: Buffer, fallback: string): string {
  if (buf.length >= 4 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return 'png';
  }
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.length >= 6 && buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return 'gif';
  }
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return 'webp';
  }
  return fallback;
}

/** 按 URL 扩展名优先要原格式；Cloudinary f_auto 仍可能改格式，落盘时再按魔数改扩展名。 */
function acceptForUrl(url: string): string {
  const ext = extFromUrl(url);
  if (ext === 'png') return 'image/png,image/jpeg;q=0.9,*/*;q=0.8';
  if (ext === 'jpg') return 'image/jpeg,image/png;q=0.9,*/*;q=0.8';
  if (ext === 'webp') return 'image/webp,image/png;q=0.9,*/*;q=0.8';
  if (ext === 'gif') return 'image/gif,image/png;q=0.9,*/*;q=0.8';
  return 'image/*,*/*;q=0.8';
}

function isRemote(src: string): boolean {
  return /^https?:\/\//i.test(src);
}

function relFor(date: string, slug: string, n: number, ext: string): string {
  return `/images/briefs/${date}/${slug}-${n}.${ext}`;
}

function findExistingRel(publicDir: string, date: string, slug: string, n: number, guessed: string): string | undefined {
  const ordered = [guessed, ...IMAGE_EXTS.filter((e) => e !== guessed)];
  for (const ext of ordered) {
    const rel = relFor(date, slug, n, ext);
    if (existsSync(path.join(publicDir, rel.replace(/^\//, '')))) return rel;
  }
  return undefined;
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
    const guessed = extFromUrl(img.src);
    const existing = findExistingRel(opts.publicDir, opts.date, opts.slug, n, guessed);
    if (existing) {
      out.push({ src: existing, alt: img.alt || '原帖配图', canonicalUrl: img.canonicalUrl });
      continue;
    }
    const buf = await downloadBuffer(img.src);
    if (!buf) {
      warnings.push(`图片下载失败，未写入条目：${img.src}`);
      continue;
    }
    const ext = extFromBuffer(buf, guessed);
    const rel = relFor(opts.date, opts.slug, n, ext);
    const dest = path.join(opts.publicDir, rel.replace(/^\//, ''));
    mkdirSync(path.dirname(dest), { recursive: true });
    writeFileSync(dest, buf);
    out.push({ src: rel, alt: img.alt || '原帖配图', canonicalUrl: img.canonicalUrl });
  }
  return { images: out, warnings };
}

async function downloadBuffer(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: acceptForUrl(url) },
      redirect: 'follow',
      signal: AbortSignal.timeout(45_000),
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 200) return null;
    return buf;
  } catch {
    return null;
  }
}
