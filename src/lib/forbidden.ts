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
  'entities.urls',
  '被译原文',
  '正文完整状态',
  '归档说明',
  '配图 URL（未看画面）',
  '并入来源',
  '文中外链',
  '原文中的外链',
  '附注：同会话回复',
  '附注：同会话',
  '不并入正文',
  '未并入正文',
  '同会话他人回复',
  '同会话其他账号',
  '原文代码／提示词',
  '逐行中文对照',
  '文章内链接汇总',
  '归档位置：',
  '图片文字转录状态',
  '作者后续对他人的回复未并入',
  '接口未提供替代文本',
  'X 未提供替代文本',
  '归档时根据图内内容添加',
  '图片源链接：',
  '媒体源链接：',
  '视频源链接：',
  '接口未返回 alt_text',
] as const;

export const FORBIDDEN_BODY_PATTERNS: { id: string; re: RegExp }[] = [
  { id: 'meta-heading', re: /^#{1,4}\s*(?:引用帖)?元信息\s*$/m },
  { id: 'media-summary', re: /^#{1,4}\s*(媒体汇总|媒体清单|素材清单|媒体表|配图清单)\s*$/m },
  { id: 'other-user-replies', re: /^#{1,4}\s*.*(?:其他回复|其他账号回复|不并入正文|未并入正文|同会话他人回复|附注：同会话).*$/m },
  { id: 'same-thread-notes', re: /附注：同会话|同会话他人回复|同会话其他账号|同会话附注/ },
  { id: 'not-in-body', re: /不并入正文|未并入正文/ },
  { id: 'code-orig-label', re: /原文代码／提示词/ },
  { id: 'line-by-line-label', re: /逐行中文对照/ },
  { id: 'article-link-index', re: /文章内链接汇总/ },
  { id: 'archive-location', re: /归档位置[：:]/ },
  { id: 'image-transcript-status', re: /图片文字转录状态/ },
  { id: 'replies-not-merged', re: /作者后续对他人的回复未并入/ },
  { id: 'missing-alt-note', re: /接口未提供替代|X 未提供替代文本|归档时根据图内内容添加/ },
  { id: 'media-source-link', re: /(?:图片源链接|媒体源链接|原图下载链接|视频源链接)[：:]/ },
  { id: 'missing-alt-api', re: /接口未返回 alt_text/ },
  { id: 'asset-heading', re: /^#{1,6}\s+素材\s*\d+/m },
  { id: 'bold-meta-author', re: /^\s*[-*]\s+\*\*作者：\*\*/m },
  { id: 'bold-meta-time', re: /^\s*[-*]\s+\*\*发布时间：\*\*/m },
  { id: 'bold-meta-url', re: /^\s*[-*]\s+\*\*(?:规范URL|原链接)：\*\*/m },
  { id: 'drive-view-link', re: /https?:\/\/drive\.google\.com\/file\/d\/[^/\s)]+\/view/i },
  { id: 'drive-file-id-line', re: /^\s*[-*]\s+Drive文件ID：/m },
  { id: 'nested-frontmatter', re: /\n---\n(?:[a-zA-Z][^\n]*:\s[^\n]*\n)+---\n/ },
  { id: 'entities-urls', re: /entities\.urls/ },
  { id: 'translated-source', re: /被译原文/ },
  { id: 'body-complete-status', re: /正文完整状态/ },
  { id: 'archive-note', re: /归档说明/ },
  { id: 'unviewed-image-urls', re: /配图 URL（未看画面）/ },
  { id: 'merged-source', re: /并入来源/ },
  { id: 'article-ext-links', re: /文中外链|原文中的外链/ },
];

export const EDITORIAL_HEADING_RE =
  /^(?:#{1,6}\s+)?(?:\d+\.\s+)?(?:`?@[\w.-]+`?\s*)?(?:\([^)]{0,80}\)\s*)?(?:X\s+)?(?:原帖|主帖|续帖|被引用原帖|引用帖|官网续帖|FAQ\s*引用帖|线程|嵌入帖|帖子导语|文章嵌入帖|作者续帖|作者后续回复|引用图)(?:\s|$|[（(:：]|（)/;

export const REPLY_TAIL_RE =
  /附注：同会话|同会话他人回复|同会话其他账号|同会话附注|不并入正文|未并入正文|非本帖正文|非线程续写/;

export const EDITORIAL_LABEL_RE =
  /Africa\/Addis_Ababa|一手报告执行摘要|官方撤回更新帖|Page image:/i;

const META_LABEL =
  '(?:作者(?:简介|\\/公众号)?|原始标题|副标题|发布时间|抓取时间|抓取方式|原链接|原始链接|文章链接|规范\\s*URL|规范键|官方 X Article|X Article|文章标题|正文完整状态|正文状态|媒体汇总|媒体状态|归档说明|归档位置|帖子类型|回复对象|作者同会话自回复|分类|互动|语言|引用帖|原文出处|帖文可见正文|可见正文|中文主标题|被译原文|帖文正文(?:全文)?|帖文全文|图片转录说明|图片文字转录状态|转录说明|同一作者旧档|链接目标|正文短链展开|正文中的短链展开|文中外链|原文中的外链|附图（视频预览图）|页面配图|文章封面|图片源链接|媒体源链接|原图下载链接|下载链接(?:（原图）)?|X\\s*图片说明|作者图片说明|图片说明(?:（alt）)?|X\\s*替代文本|替代文本|视频源链接|视频 HLS 链接|短链接|展开链接|线程起点|会话\\s*ID)';

export const META_LINE_RE = new RegExp(
  `^\\s*(?:[-*]\\s+)?(?:\\*\\*)?${META_LABEL}(?:\\*\\*)?(?:[：:]|（|\\/)`,
);

const ARCHIVE_SECTION_START =
  /外链|entities\.urls|配图 URL（未看画面）|已保存静态图|未下载视频|plain_text 中未写出/;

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
  if (/^(?:#{1,6}\s+)?并入来源/.test(t)) return true;
  if (/^(?:#{1,6}\s+)?配图 URL（未看画面）/.test(t)) return true;
  if (/^(?:#{1,6}\s+)?(?:附注：同会话|同会话他人回复|同会话附注|同会话其他账号|文章内链接汇总)/.test(t)) {
    return true;
  }
  if (/^(?:#{1,6}\s+)?素材\s*\d+/.test(t)) return true;
  if (/^#{1,6}\s+图\s*\d+/.test(t)) return true;
  if (REPLY_TAIL_RE.test(t) && /^#{1,6}\s+/.test(t)) return true;
  return false;
}

export function isArchiveChromeLine(line: string): boolean {
  const raw = line.trim().replace(/^(?:>\s?)+/, '').trim();
  if (!raw) return false;
  if (isEditorialHeadingLine(raw)) return true;
  if (META_LINE_RE.test(raw)) return true;
  if (/entities\.urls/.test(raw)) return true;
  if (/被译原文|正文完整状态|归档说明/.test(raw)) return true;
  if (/配图 URL（未看画面）/.test(raw)) return true;
  if (/并入来源/.test(raw)) return true;
  if (/文中外链|原文中的外链/.test(raw)) return true;
  if (/^帖文没有文字内容/.test(raw)) return true;
  if (/^已保存静态图/.test(raw)) return true;
  if (/^未下载(?:视频)?[：:]/.test(raw) || /^未下载视频/.test(raw)) return true;
  if (/^封面为插画/.test(raw)) return true;
  if (/^图中文字[（(]/.test(raw)) return true;
  if (/短链展开/.test(raw) && raw.length < 280) return true;
  if (/按\s*`?conversation_id/.test(raw)) return true;
  if (/^\*\*(?:嵌入帖|原帖|X Article|官方 X Article|链接|说明|未下载)[^*]*\*\*[：:]?\s*$/.test(raw)) {
    return true;
  }
  if (/嵌入帖(?:引用|回复)的帖子/.test(raw)) return true;
  if (/视频状态/.test(raw) && /未下载/.test(raw)) return true;
  if (/亚的斯亚贝巴/.test(raw) && /(?:嵌入帖|UTC\s*\+?\s*3)/.test(raw)) return true;
  if (/版本差异/.test(raw) && /原文照录/.test(raw)) return true;
  if (/^代码块(?:语言标注|逐行对照|译文)/.test(raw)) return true;
  if (/^(?:原文代码／提示词|逐行中文对照)/.test(raw)) return true;
  if (/^图示说明[：:]/.test(raw)) return true;
  if (/^导语链接展开[：:]/.test(raw)) return true;
  if (/（名称、标识符或按键，保留原文）/.test(raw)) return true;
  if (/^[\s*]*图内文字转录/.test(raw) && raw.length < 80) return true;
  if (/^(?:#{1,6}\s+)?(?:引用帖)?元信息\s*$/.test(raw)) return true;
  if (/^(?:引用链接|展开后的链接|帖子媒体链接|引用帖原文附带的图片链接|文章链接|源链接|图片源链接|媒体源链接|原图下载链接)[：:(（]/.test(raw)) return true;
  if (/^(?:[-*]\s+)?链接[：:]\s*https?:\/\//i.test(raw)) return true;
  if (/^(?:[-*]\s+)?下载链接(?:（原图）)?[：:]\s*https?:\/\//.test(raw)) return true;
  if (/^(?:[-*]\s+)?(?:视频源链接|视频 HLS 链接|短链接|展开链接|引用帖附件短链接)[：:]/.test(raw)) return true;
  if (/^(?:[-*]\s+)?(?:X\s*)?替代文本/.test(raw)) return true;
  if (/^(?:[-*]\s+)?尺寸[：:]\s*\d+\s*[x×]\s*\d+/.test(raw)) return true;
  if (/接口未返回 alt/.test(raw)) return true;
  if (/pbs\.twimg\.com/.test(raw) && /^(?:[-*]\s+)?(?:https?:\/\/|\S+链接)/.test(raw)) return true;
  if (/接口未提供替代|X 未提供替代文本|未提供替代文字/.test(raw) && raw.length < 240) return true;
  if (/归档时根据图内内容添加/.test(raw)) return true;
  if (/作者后续对他人的回复未并入/.test(raw)) return true;
  if (/^(?:[-*]\s+)?(?:线程起点|会话\s*ID)[：:]/.test(raw)) return true;
  if (/^#{1,6}\s+线程起点/.test(raw)) return true;
  if (/^<a\s+id=/.test(raw)) return true;
  if (/^#{1,6}\s+图\s*\d+/.test(raw)) return true;
  if (REPLY_TAIL_RE.test(raw) && !/^#{1,6}\s+/.test(raw) && raw.length < 220) return true;
  if (/^[`\s]+$/.test(raw)) return true;
  return false;
}

export function stripEditorialDecorators(text: string): string {
  return (text || '')
    .split('\n')
    .map((line) => {
      const quote = line.match(/^((?:\s*>\s?)+)/);
      const rest = quote ? line.slice(quote[1].length) : line;
      const stripped = rest.replace(
        /^\*\*(?:嵌入帖(?:引用的帖子|回复的帖子)?|引用帖|原帖|X Article|官方 X Article|链接|说明|未下载|附图)[^*]*\*\*[：:]?\s*/,
        '',
      );
      return quote ? `${quote[1]}${stripped}` : stripped;
    })
    .join('\n');
}

export function isArchiveUrlListLine(line: string): boolean {
  const t = line.trim();
  if (!t) return true;
  if (/^[-*]\s+https?:\/\//i.test(t)) return true;
  if (/^https?:\/\//i.test(t)) return true;
  if (/^[-*]\s+.+:\s*https?:\/\//i.test(t)) return true;
  return false;
}

export function stripEditorialHeadings(text: string): string {
  return stripArchiveChrome(text);
}

export function stripArchiveChrome(text: string): string {
  const lines = (text || '').split('\n');
  const out: string[] = [];
  let skippingUrlList = false;
  let inFence = false;
  let skippingReplyTail = false;
  for (const line of lines) {
    if (/^(`{3,}|~{3,})/.test(line.trim())) {
      inFence = !inFence;
      if (!skippingReplyTail) out.push(line);
      skippingUrlList = false;
      continue;
    }
    if (inFence) {
      if (!skippingReplyTail) out.push(line);
      continue;
    }
    const raw = line.trim().replace(/^(?:>\s?)+/, '').trim();
    if (skippingReplyTail) {
      if (/^#{1,2}\s+/.test(raw) && !REPLY_TAIL_RE.test(raw) && !isArchiveChromeLine(line)) {
        skippingReplyTail = false;
      } else {
        continue;
      }
    }
    if (REPLY_TAIL_RE.test(raw)) {
      skippingReplyTail = true;
      continue;
    }
    if (isArchiveChromeLine(line)) {
      skippingUrlList = ARCHIVE_SECTION_START.test(line);
      continue;
    }
    if (skippingUrlList) {
      if (isArchiveUrlListLine(line)) continue;
      skippingUrlList = false;
    }
    out.push(line);
  }
  return out
    .join('\n')
    .replace(/```\s*\n+(?=!\[)/g, '')
    .replace(/```\s*\n+(?=#{1,6}\s)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function stripQuoteMarkers(text: string): string {
  return (text || '')
    .split('\n')
    .map((line) => line.replace(/^(?:\s*>\s?)+/, ''))
    .join('\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

export function looksLikeQuoteBlock(text: string): boolean {
  const lines = (text || '').split('\n').filter((l) => l.trim());
  if (lines.length === 0) return false;
  const quoted = lines.filter((l) => /^\s*>/.test(l)).length;
  return quoted === lines.length || (quoted >= 2 && quoted / lines.length >= 0.7);
}
