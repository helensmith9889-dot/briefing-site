/** Boilerplate / chrome that must never appear on a rendered detail page. */
export const FORBIDDEN_DETAIL_STRINGS = [
  '目录大纲',
  '核心要点',
  '版权归原作者',
  '逐段中英对照全文',
  '图文归档 · 版权归原作者',
  '归档原文 · 未改写成摘要',
  '本站仅作双语工程归档',
  '本站按用户归档日展示转 MD',
] as const;

export const FORBIDDEN_BODY_PATTERNS: { id: string; re: RegExp }[] = [
  { id: 'meta-heading', re: /^#{1,4}\s*元信息\s*$/m },
  { id: 'media-summary', re: /^#{1,4}\s*(媒体汇总|媒体清单|素材清单|媒体表|配图清单)\s*$/m },
  { id: 'other-user-replies', re: /^#{1,4}\s*.*(?:其他回复|其他账号回复|不并入正文).*$/m },
  { id: 'bold-meta-author', re: /^\s*[-*]\s+\*\*作者：\*\*/m },
  { id: 'bold-meta-time', re: /^\s*[-*]\s+\*\*发布时间：\*\*/m },
  { id: 'bold-meta-url', re: /^\s*[-*]\s+\*\*(?:规范URL|原链接)：\*\*/m },
  { id: 'drive-view-link', re: /https?:\/\/drive\.google\.com\/file\/d\/[^/\s)]+\/view/i },
  { id: 'drive-file-id-line', re: /^\s*[-*]\s+Drive文件ID：/m },
  { id: 'nested-frontmatter', re: /\n---\n(?:[a-zA-Z][^\n]*:\s[^\n]*\n)+---\n/ },
];

export const EDITORIAL_HEADING_RE =
  /^(?:#{1,6}\s+)?(?:\d+\.\s+)?(?:`?@[\w.-]+`?\s*)?(?:\([^)]{0,80}\)\s*)?(?:X\s+)?(?:原帖|主帖|续帖|被引用原帖|引用帖|官网续帖|FAQ\s*引用帖|线程)(?:\s|$|[（(:：]|（)/;

export const EDITORIAL_LABEL_RE =
  /Africa\/Addis_Ababa|一手报告执行摘要|官方撤回更新帖|Page image:/i;

export function isEditorialHeadingLine(line: string): boolean {
  const t = line.trim();
  if (!t) return false;
  if (EDITORIAL_HEADING_RE.test(t)) return true;
  if (EDITORIAL_LABEL_RE.test(t)) return true;
  if (/^#{1,6}\s+\d+\.\s+`@/.test(t)) return true;
  if (/^#{1,6}\s+\d+\.\s+@/.test(t)) return true;
  if (/^#{1,6}\s+\d+\.\s+/.test(t) && /主帖|续帖|原帖|更新帖|官方声明|执行摘要|节选|引用帖|被引用|全文/.test(t)) {
    return true;
  }
  if (/^#{1,6}\s+.+\(.*\d{15,19}.*\)/.test(t) && /主帖|续帖|原帖|更新帖/.test(t)) return true;
  if (/Africa\/Addis_Ababa/.test(t) && /^#{1,6}\s+/.test(t)) return true;
  if (/^\*\*(?:批评帖原文|停用实验帖原文|引用帖原文|官方声明)/.test(t)) return true;
  if (/^(?:#{1,6}\s+)?(?:Key takeaways|核心要点)[：:]?\s*$/i.test(t)) return true;
  return false;
}

export function stripEditorialHeadings(text: string): string {
  return text
    .split('\n')
    .filter((line) => !isEditorialHeadingLine(line))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
