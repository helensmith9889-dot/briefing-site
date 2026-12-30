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
const HIRAGANA_RE = /\p{Script=Hiragana}/u;
const KATAKANA_RE = /\p{Script=Katakana}/u;
const ARABIC_RE = /[\u0600-\u06FF]/;
const CYRILLIC_RE = /[\u0400-\u04FF]/;

export function hanCount(text: string): number {
  return [...text].filter((c) => HAN_RE.test(c)).length;
}

export function kanaCount(text: string): number {
  return [...text].filter((c) => HIRAGANA_RE.test(c) || KATAKANA_RE.test(c)).length;
}

export function hanRatio(text: string): number {
  const chars = [...text.replace(/\s+/g, '')];
  if (chars.length === 0) return 0;
  return chars.filter((c) => HAN_RE.test(c)).length / chars.length;
}

/** True when kana is a real writing system in the text, not a stray name/quote. */
export function isPrimarilyJapanese(text: string): boolean {
  const han = hanCount(text);
  const kana = kanaCount(text);
  if (kana === 0) return false;
  const cjk = han + kana;
  if (cjk === 0) return false;
  return kana >= 6 && kana / cjk >= 0.08;
}

export function looksLikeChinese(text: string): boolean {
  if (!text.trim()) return false;
  if (isPrimarilyJapanese(text) || ARABIC_RE.test(text) || CYRILLIC_RE.test(text)) return false;
  return hanRatio(text) >= 0.28;
}

export function detectLang(text: string): string {
  const t = text || '';
  if (isPrimarilyJapanese(t)) return 'ja';
  if (ARABIC_RE.test(t)) return 'ar';
  if (CYRILLIC_RE.test(t)) return 'ru';
  if (hanRatio(t) >= 0.25) return 'zh';
  if (/[àâäéèêëïîôùûçœ]/i.test(t) && /\b(le|la|les|des|une|est|dans|pour)\b/i.test(t)) return 'fr';
  if (/[áéíóúñ¿¡]/i.test(t) && /\b(el|la|los|las|que|una|para)\b/i.test(t)) return 'es';
  return 'en';
}

function identKey(text: string): string {
  return text
    .replace(/[：:]/g, ':')
    .replace(/[／/]/g, '/')
    .replace(/\s+/g, '')
    .toLowerCase();
}

/** URLs, numbers, and identifiers copied onto the next line as a "translation". */
export function isIdentifierDuplicate(a: string, b: string): boolean {
  const na = identKey(a);
  const nb = identKey(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const strip = (s: string) => s.replace(/[^\w./@%+-]/g, '');
  const sa = strip(na);
  const sb = strip(nb);
  return Boolean(sa && sa === sb && sa.length >= 2);
}

/** Weaker than looksLikeChinese: enough to pair a foreign line with its Chinese follow-up. */
export function isLikelyTranslationOf(original: string, candidate: string): boolean {
  if (!candidate.trim()) return false;
  if (!looksLikeChinese(original) && isIdentifierDuplicate(original, candidate)) return true;
  const hCand = hanCount(candidate);
  const hOrig = hanCount(original);
  const looksZh = looksLikeChinese(candidate) || (hCand > 0 && hCand > hOrig);
  if (!looksZh) return false;
  // A real line-by-line translation is near the source length, not a following section.
  if (candidate.length > original.length * 4 + 80) return false;
  return true;
}

const BARE_IDENT_RE =
  /^(?:[@#][\w.]+|https?:\/\/\S+|[\d\s./:：~%-]+|[A-Za-z0-9_./+~`<>'\[\]-]{1,60}|[↕→←↑↓+\-*/=<>~|]+)$/i;

export function isBareIdentifier(text: string): boolean {
  const t = text.trim().replace(/^\*+|\*+$/g, '').trim();
  if (!t) return true;
  if (t.length <= 4 && hanCount(t) === 0) return true;
  if (BARE_IDENT_RE.test(t)) return true;
  if (/^图\s*\d+/.test(t)) return true;
  const words = t.split(/\s+/).filter(Boolean);
  if (
    hanCount(t) === 0 &&
    words.length <= 6 &&
    t.length < 56 &&
    !/[.!?。](?:\s|$)/.test(t) &&
    !/[!?。]/.test(t)
  ) {
    return true;
  }
  // Archive reply headings: "1. Ben Holmes（@BHolmesDev）"
  if (
    hanCount(t) === 0 &&
    /^\d+\.\s+\S/.test(t) &&
    /(?:（@[\w.]+）|\(@[\w.]+\))/.test(t) &&
    t.length < 80
  ) {
    return true;
  }
  return false;
}

export function isAlreadyBilingual(text: string): boolean {
  if (hanCount(text) < 2 || !/[A-Za-z]{3,}/.test(text)) return false;
  if (hanRatio(text) >= 0.1) return true;
  // Table cells with EN<br>ZH already carry the translation inline.
  return /<br\s*\/?>/i.test(text) && /^\s*\|/.test(text);
}

export function needsTranslation(lang: string, original: string): boolean {
  if (isChineseLang(lang)) return false;
  if (!original.trim()) return false;
  if (looksLikeChinese(original)) return false;
  if (isAlreadyBilingual(original)) return false;
  if (isBareIdentifier(original)) return false;
  return true;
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
