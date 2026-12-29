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

/** Render author inline Markdown. Links never receive data-canonical-url. */
export function renderInlineMarkdown(raw: string): string {
  if (!raw) return '';
  const escaped = escapeHtml(raw);
  const codes: string[] = [];
  const withPh = escaped.replace(/`([^`]+)`/g, (_m, code: string) => {
    const i = codes.length;
    codes.push(code);
    return `@@CODE${i}@@`;
  });
  let html = formatDecorations(withPh);
  html = html.replace(/@@CODE(\d+)@@/g, (_m, n: string) => `<code>${codes[Number(n)] ?? ''}</code>`);
  return html.replace(/\n/g, '<br>');
}

export const UNRENDERED_MD_BOLD_RE = /\*\*(?![\s,、/\\*])([^*]+?)\*\*/;
export const UNRENDERED_MD_CODE_RE = /`[^`\n]+`/;
export const UNRENDERED_MD_LINK_RE = /\[[^\]]*\]\(https?:\/\/[^)]+\)/;
export const LITERAL_QUOTE_PREFIX_RE = /^[ \t]*>[ \t]+\S/m;
