import { SOURCES, type SourceMeta } from '../../src/lib/sources.ts';

export const SOURCE_BY_ID: Record<string, SourceMeta> = Object.fromEntries(
  SOURCES.map((s) => [s.id, s]),
);

export const SOURCE_BY_ID_LOWER: Record<string, SourceMeta> = Object.fromEntries(
  SOURCES.map((s) => [s.id.toLowerCase(), s]),
);

/**
 * Handles that may appear in DIGESTs but are not official sources.
 * Official X accounts (ShopifyEng, AirbnbEng, ClaudeDevs, UberEng,
 * Meta_Engineers, …) must not be listed here.
 */
export const BLOCKED_HANDLES = [
  'Claude',
  'Netflix',
  'YouTube',
  'build',
  'NetflixTechBlog',
] as const;

const BLOCKED_LOWER = new Set(BLOCKED_HANDLES.map((h) => h.toLowerCase()));

/**
 * Website hosts that are not official sources. Official site columns
 * (anthropic.com/engineering, netflixtechblog.com, …) must not be listed here.
 * Company eng blogs that are only official as X accounts stay blocked as sites.
 */
export const BLOCKED_HOSTS = [
  'shopify.engineering',
  'airbnb.tech',
  'claude.com',
  'code.claude.com',
  'platform.claude.com',
];

for (const source of SOURCES) {
  if (source.platform === 'X' && BLOCKED_LOWER.has(source.id.toLowerCase())) {
    throw new Error(`official X source ${source.id} must not be in BLOCKED_HANDLES`);
  }
  if (source.platform !== '站点') continue;
  let host: string;
  try {
    host = new URL(source.url).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    continue;
  }
  if (BLOCKED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) {
    throw new Error(`official site ${source.id} host ${host} must not be in BLOCKED_HOSTS`);
  }
}

export function sourceFromHandle(handle: string): SourceMeta | undefined {
  return SOURCE_BY_ID_LOWER[handle.toLowerCase()];
}

export function isBlockedHandle(handle: string): boolean {
  return BLOCKED_LOWER.has(handle.toLowerCase());
}

function siteMatches(source: SourceMeta, url: string): boolean {
  if (source.platform !== '站点') return false;
  try {
    const incoming = new URL(url);
    const listed = new URL(source.url);
    const host = incoming.hostname.replace(/^www\./, '').toLowerCase();
    const listedHost = listed.hostname.replace(/^www\./, '').toLowerCase();
    if (host !== listedHost && !host.endsWith(`.${listedHost}`)) return false;
    const prefix = listed.pathname.replace(/\/+$/, '').toLowerCase();
    if (!prefix) return true;
    return incoming.pathname.toLowerCase().startsWith(prefix);
  } catch {
    return false;
  }
}

export function sourceFromUrl(url: string): SourceMeta | undefined {
  const x = url.match(/https?:\/\/(?:www\.)?(?:x|twitter)\.com\/([^/?#]+)/i);
  if (x) {
    const handle = x[1];
    if (/^i$/i.test(handle) || handle.toLowerCase() === 'intent') return undefined;
    return sourceFromHandle(handle);
  }
  for (const source of SOURCES) {
    if (siteMatches(source, url)) return source;
  }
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

export function pickCanonical(urls: string[], sourceId: string): string {
  const prefer = urls.filter((u) => {
    if (/^(https?:\/\/(?:www\.)?(?:x|twitter)\.com\/)/i.test(u)) {
      return new RegExp(`\\.com/${sourceId}(/|$)`, 'i').test(u) && /status\/\d+/i.test(u);
    }
    const src = sourceFromUrl(u);
    return src?.id.toLowerCase() === sourceId.toLowerCase();
  });
  return (prefer[0] || urls.find((u) => /status\/\d+/i.test(u)) || urls[0] || '').replace(
    /[).,;]+$/g,
    '',
  );
}
