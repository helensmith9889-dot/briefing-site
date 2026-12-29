const EXCERPT_MAX = 900;

export function cleanText(input: string): string {
  let t = (input || '').replace(/\r\n/g, '\n').replace(/\u00a0/g, ' ');
  t = t.replace(/&amp;/g, '&');
  t = t.replace(/https:\/\/t\.co\/\w+/g, '');
  t = t.replace(/[ \t]+\n/g, '\n');
  t = t.replace(/\n{3,}/g, '\n\n');
  t = t.replace(/[ \t]{2,}/g, ' ');
  return t.trim();
}

/** Drop reply/nav chrome that should not be published as excerpt or fulltext. */
export function isChromeLine(line: string): boolean {
  const s = line.trim();
  if (!s) return false;
  if (/^Learn more\b/i.test(s)) return true;
  if (/^full talk:/i.test(s)) return true;
  if (/^Sign up at\b/i.test(s)) return true;
  if (/^Download\b/i.test(s) && s.length < 40) return true;
  if (/^(原文|译文|对应中文)[：:]?$/.test(s)) return true;
  if (/entities\.urls|被译原文|正文完整状态|归档说明|配图 URL（未看画面）|并入来源/.test(s)) return true;
  return false;
}

export function stripChrome(text: string): string {
  return cleanText(
    text
      .split('\n')
      .filter((l) => !isChromeLine(l))
      .join('\n'),
  );
}

export function extractUrls(text: string): string[] {
  const found = text.match(/https?:\/\/[^\s)\]>'"]+/g) || [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of found) {
    const u = raw.replace(/[).,;，）。]+$/g, '');
    if (seen.has(u)) continue;
    seen.add(u);
    out.push(u);
  }
  return out;
}

export function extractStatusId(url: string): string | undefined {
  const m = url.match(/status\/(\d+)/i);
  return m?.[1];
}

export function isHeadingLike(text: string): boolean {
  const t = text.trim();
  if (!t) return true;
  if (/^#{1,4}\s+/.test(t)) return true;
  if (t.length <= 80 && !/[.!?。！？]/.test(t) && t.split(/\s+/).length <= 12) return true;
  return false;
}

/**
 * Split English on sentence boundaries without treating `gpt-6.2-sol` or `0.99` as ends.
 * Chinese splits on 。！？.
 */
export function splitSentences(text: string): string[] {
  const t = cleanText(text).replace(/\n+/g, ' ');
  if (!t) return [];
  if (/[\u4e00-\u9fff]/.test(t) && /[。！？]/.test(t)) {
    const parts = t.split(/(?<=[。！？])\s*/);
    return parts.map((p) => p.trim()).filter(Boolean);
  }
  const parts: string[] = [];
  let buf = '';
  for (let i = 0; i < t.length; i++) {
    buf += t[i];
    const ch = t[i];
    if (ch !== '.' && ch !== '!' && ch !== '?') continue;
    const prev = t[i - 1] || '';
    const next = t[i + 1] || '';
    if (ch === '.' && /\d/.test(prev) && /\d/.test(next)) continue;
    if (ch === '.' && /[A-Za-z]/.test(prev) && /[A-Za-z]/.test(next)) continue;
    if (next && !/\s/.test(next) && next !== '"' && next !== "'") continue;
    let j = i + 1;
    while (j < t.length && /\s/.test(t[j])) j++;
    const nxt = t[j] || '';
    if (!nxt || /[A-Z0-9"'@#]/.test(nxt) || nxt === '—' || nxt === '-') {
      parts.push(buf.trim());
      buf = '';
    }
  }
  if (buf.trim()) parts.push(buf.trim());
  return parts.filter((p) => p && !/^[\W_]+$/.test(p));
}

export function takeSentences(text: string, maxN = 3, maxChars = EXCERPT_MAX): string {
  const cleaned = stripChrome(text);
  if (!cleaned) return '';
  const numbered = cleaned.match(/^\s*\d+[\.)]\s+.+/m);
  if (numbered && /^\s*1[\.)]\s+/m.test(cleaned) && /^\s*2[\.)]\s+/m.test(cleaned)) {
      const lead = cleaned.split(/\n\s*\d+[\.)]\s+/)[0].trim();
    const items = [...cleaned.matchAll(/^\s*\d+[\.)]\s+(.+)$/gm)].map((m) => m[1].trim());
    if (items.length >= 2) {
      const list = items.slice(0, lead ? Math.max(1, maxN - 1) : maxN).map((it, i) => `${i + 1}. ${it}`).join(' ');
      const leadSent = lead ? splitSentences(lead).slice(0, 1).join(' ') : '';
      const joined = leadSent ? `${leadSent} ${list}` : list;
      return clip(joined, maxChars);
    }
  }
  const parts = splitSentences(cleaned);
  if (parts.length === 0) return clip(cleaned.replace(/\n+/g, ' '), maxChars);
  const out: string[] = [];
  for (const part of parts) {
    const candidate = out.length ? `${out.join(' ')} ${part}` : part;
    if (out.length && candidate.length > maxChars) break;
    out.push(part);
    if (out.length >= maxN) break;
  }
  return clip(out.join(' '), maxChars);
}

function clip(s: string, max: number): string {
  const t = s.trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const marks = ['。', '！', '？', '.', '!', '?'];
  let best = -1;
  for (const m of marks) {
    const i = cut.lastIndexOf(m);
    if (i >= max / 3) best = Math.max(best, i);
  }
  if (best > 0) return cut.slice(0, best + 1).trim();
  const sp = cut.lastIndexOf(' ');
  return (sp > max / 2 ? cut.slice(0, sp) : cut).trim();
}

export function kebab(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function slugFor(sourceId: string, canonicalUrl: string): string {
  const prefix = kebab(sourceId);
  const status = extractStatusId(canonicalUrl);
  if (status) return `${prefix}-${status.slice(-6)}`;
  try {
    const path = new URL(canonicalUrl).pathname.replace(/\/+$/, '');
    const last = path.split('/').filter(Boolean).pop() || 'item';
    return `${prefix}-${kebab(last)}`;
  } catch {
    return `${prefix}-${kebab(canonicalUrl).slice(-12)}`;
  }
}

export const EXCERPT_CHAR_MAX = EXCERPT_MAX;
