import { SOURCES, type SourceMeta } from '../../src/lib/sources.ts';

export const SOURCE_BY_ID: Record<string, SourceMeta> = Object.fromEntries(
  SOURCES.map((s) => [s.id, s]),
);

export const SOURCE_BY_ID_LOWER: Record<string, SourceMeta> = Object.fromEntries(
  SOURCES.map((s) => [s.id.toLowerCase(), s]),
);

/** X handles / site hosts that appear in DIGESTs but must not become public items. */
export const BLOCKED_HANDLES = [
  'ShopifyEng',
  'AirbnbEng',
  'ClaudeDevs',
  'Claude',
  'Meta_Engineers',
  'UberEng',
  'Netflix',
  'YouTube',
  'build',
  'NetflixTechBlog',
] as const;

const BLOCKED_LOWER = new Set(BLOCKED_HANDLES.map((h) => h.toLowerCase()));

export const BLOCKED_HOSTS = [
  'shopify.engineering',
  'airbnb.tech',
  'anthropic.com',
  'netflixtechblog.com',
  'claude.com',
  'code.claude.com',
  'platform.claude.com',
];

export function sourceFromHandle(handle: string): SourceMeta | undefined {
  return SOURCE_BY_ID_LOWER[handle.toLowerCase()];
}

export function isBlockedHandle(handle: string): boolean {
  return BLOCKED_LOWER.has(handle.toLowerCase());
}

export function sourceFromUrl(url: string): SourceMeta | undefined {
  const x = url.match(/https?:\/\/(?:www\.)?(?:x|twitter)\.com\/([^/?#]+)/i);
  if (x) {
    const handle = x[1];
    if (/^i$/i.test(handle) || handle.toLowerCase() === 'intent') return undefined;
    return sourceFromHandle(handle);
  }
  if (/philschmid\.de/i.test(url)) return SOURCE_BY_ID.philschmid;
  if (/macanderson\.com/i.test(url)) return SOURCE_BY_ID.macanderson;
  if (/maclulich\.com/i.test(url)) return SOURCE_BY_ID.maclulich;
  return undefined;
}

export function isBlockedUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    if (BLOCKED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return true;
  } catch {
    /* ignore */
  }
  const x = url.match(/https?:\/\/(?:www\.)?(?:x|twitter)\.com\/([^/?#]+)/i);
  if (x && isBlockedHandle(x[1])) return true;
  return false;
}
