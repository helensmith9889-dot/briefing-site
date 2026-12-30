/** Safe inline Markdown → HTML. Escape first; never inject raw HTML. */

const MD_BOLD_RE = /\*\*(?![\s,、/\\*])([^*]+?)\*\*/g;
const MD_ITALIC_RE = /(?<!\*)\*(?![,\s/\\])([^*\n]+?)\*(?!\*)/g;
const MD_HTTP_LINK_RE = /\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/gi;
const MD_ANY_LINK_RE = /\[([^\]]*)\]\(([^)]+)\)/g;

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHttpHref(raw: string): string | null {
  const href = raw.replace(/&amp;/g, '&').trim();
  try {
    const u = new URL(href);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (u.username || u.password) return null;
    return escapeHtml(u.toString());
  } catch {
    return null;
  }
}

function formatDecorations(escaped: string): string {
  let s = escaped.replace(MD_HTTP_LINK_RE, (_m, label: string, url: string) => {
    const href = safeHttpHref(url);
    const text = label || href || '';
    if (!href) return text;
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  });
  s = s.replace(MD_ANY_LINK_RE, '$1');
  s = s.replace(MD_BOLD_RE, '<strong>$1</strong>');
  s = s.replace(MD_ITALIC_RE, '<em>$1</em>');
  return s;
}

function findBacktickCloser(rest: string, n: number): number {
  let i = 0;
  while (i < rest.length) {
    if (rest[i] !== '`') {
      i += 1;
      continue;
    }
    let m = 0;
    while (rest[i + m] === '`') m += 1;
    if (m === n) return i;
    i += m;
  }
  return -1;
}

function extractInlineCode(escaped: string, codes: string[]): string {
  let i = 0;
  let out = '';
  while (i < escaped.length) {
    if (escaped[i] !== '`') {
      out += escaped[i];
      i += 1;
      continue;
    }
    let n = 0;
    while (escaped[i + n] === '`') n += 1;
    const rest = escaped.slice(i + n);
    const closer = findBacktickCloser(rest, n);
    if (closer < 0) {
      out += escaped.slice(i, i + n);
      i += n;
      continue;
    }
    let content = rest.slice(0, closer);
    if (content.startsWith(' ') && content.endsWith(' ') && content.trim()) {
      content = content.slice(1, -1);
    }
    const idx = codes.length;
    codes.push(content);
    out += `@@CODE${idx}@@`;
    i = i + n + closer + n;
  }
  return out;
}

/** Render author inline Markdown. Links never receive data-canonical-url. */
export function renderInlineMarkdown(raw: string): string {
  if (!raw) return '';
  const escaped = escapeHtml(raw);
  const codes: string[] = [];
  const withPh = extractInlineCode(escaped, codes);
  let html = formatDecorations(withPh);
  html = html.replace(/@@CODE(\d+)@@/g, (_m, n: string) => `<code>${codes[Number(n)] ?? ''}</code>`);
  return html.replace(/\n/g, '<br>');
}

export const UNRENDERED_MD_BOLD_RE = /\*\*(?![\s,、/\\*])([^*]+?)\*\*/;
export const UNRENDERED_MD_CODE_RE = /`[^`\n]+`/;
export const UNRENDERED_MD_LINK_RE = /\[[^\]]*\]\(https?:\/\/[^)]+\)/;
export const LITERAL_QUOTE_PREFIX_RE = /^[ \t]*>[ \t]+\S/m;
