export const ARTICLE_BLOCK_TYPES = [
  'paragraph',
  'heading',
  'quote',
  'list',
  'code',
  'image',
  'thread_break',
] as const;

export type ArticleBlockType = (typeof ARTICLE_BLOCK_TYPES)[number];

export type TextBlock = {
  type: 'paragraph' | 'heading' | 'quote' | 'code';
  original: string;
  translation: string | null;
  level?: 2 | 3 | 4;
  lang?: string;
};

export type ListBlock = {
  type: 'list';
  original: string;
  translation: string | null;
  ordered: boolean;
  items: { original: string; translation: string | null }[];
};

export type ImageBlock = {
  type: 'image';
  original: string;
  translation: null;
  src: string;
  alt: string;
};

export type ThreadBreakBlock = {
  type: 'thread_break';
  original: '';
  translation: null;
};

export type ArticleBlock = TextBlock | ListBlock | ImageBlock | ThreadBreakBlock;

export type StructuredArticle = {
  canonicalUrl: string;
  lang: string;
  blocks: ArticleBlock[];
};

const HAN_RE = /\p{Script=Han}/u;
const KANA_RE = /[\u3040-\u30ff]/;
const ARABIC_RE = /[\u0600-\u06FF]/;
const CYRILLIC_RE = /[\u0400-\u04FF]/;

export function hanRatio(text: string): number {
  const chars = [...text.replace(/\s+/g, '')];
  if (chars.length === 0) return 0;
  return chars.filter((c) => HAN_RE.test(c)).length / chars.length;
}

export function looksLikeChinese(text: string): boolean {
  if (!text.trim()) return false;
  if (KANA_RE.test(text) || ARABIC_RE.test(text) || CYRILLIC_RE.test(text)) return false;
  return hanRatio(text) >= 0.28;
}

export function detectLang(text: string): string {
  const t = text || '';
  if (KANA_RE.test(t)) return 'ja';
  if (ARABIC_RE.test(t)) return 'ar';
  if (CYRILLIC_RE.test(t)) return 'ru';
  if (hanRatio(t) >= 0.25) return 'zh';
  if (/[àâäéèêëïîôùûçœ]/i.test(t) && /\b(le|la|les|des|une|est|dans|pour)\b/i.test(t)) return 'fr';
  if (/[áéíóúñ¿¡]/i.test(t) && /\b(el|la|los|las|que|una|para)\b/i.test(t)) return 'es';
  return 'en';
}

export function isChineseLang(lang: string | undefined): boolean {
  return (lang || '').toLowerCase().startsWith('zh');
}

export function normalizeForCompare(text: string): string {
  return text
    .replace(/[#>*_`~\-\[\]()]/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
}

export function isDuplicateChinese(original: string, translation: string | null | undefined): boolean {
  if (!translation) return false;
  if (!looksLikeChinese(original) || !looksLikeChinese(translation)) return false;
  const a = normalizeForCompare(original);
  const b = normalizeForCompare(translation);
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.length >= 12 && (a.includes(b) || b.includes(a))) return true;
  return false;
}

export function shouldShowTranslation(
  lang: string,
  original: string,
  translation: string | null | undefined,
): translation is string {
  if (isChineseLang(lang)) return false;
  if (!translation || !translation.trim()) return false;
  if (isDuplicateChinese(original, translation)) return false;
  if (normalizeForCompare(original) === normalizeForCompare(translation)) return false;
  return true;
}

export function originalTextOf(blocks: ArticleBlock[]): string {
  return blocks
    .map((b) => {
      if (b.type === 'image' || b.type === 'thread_break') return '';
      if (b.type === 'list') return b.items.map((i) => i.original).join('\n');
      return b.original;
    })
    .filter(Boolean)
    .join('\n\n');
}

export function imageSrcs(blocks: ArticleBlock[]): string[] {
  return blocks.filter((b): b is ImageBlock => b.type === 'image').map((b) => b.src);
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function emptyAltImage(src: string, alt = ''): ImageBlock {
  return { type: 'image', original: '', translation: null, src, alt };
}
