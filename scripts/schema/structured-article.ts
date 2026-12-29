import { ARTICLE_BLOCK_TYPES, isChineseLang, isValidHttpUrl, type ArticleBlock, type StructuredArticle } from '../../src/lib/article.ts';

export type DigestStructuredInput = StructuredArticle & {
  date: string;
  slug?: string;
  theme?: string;
  excerpt?: string;
  excerptZh?: string;
  summary?: string[];
  images?: { src: string; alt?: string; canonicalUrl?: string }[];
  sourceId?: string;
  sourceName?: string;
  sourceUrl?: string;
};

export type ZhuanStructuredInput = StructuredArticle & {
  date: string;
  slug?: string;
  title: string;
  authorHandle: string;
  authorName: string;
  sourceUrl: string;
  originalFilename?: string;
  classification?: string;
};

const ALLOWED_ARTICLE = new Set(['canonicalUrl', 'lang', 'blocks']);
const ALLOWED_DIGEST = new Set([
  ...ALLOWED_ARTICLE,
  'date',
  'slug',
  'theme',
  'excerpt',
  'excerptZh',
  'summary',
  'images',
  'sourceId',
  'sourceName',
  'sourceUrl',
]);
const ALLOWED_ZHUAN = new Set([
  ...ALLOWED_ARTICLE,
  'date',
  'slug',
  'title',
  'authorHandle',
  'authorName',
  'sourceUrl',
  'originalFilename',
  'classification',
]);

function fail(label: string, message: string): never {
  throw new Error(`${label}: ${message}`);
}

function asRecord(raw: unknown, label: string): Record<string, unknown> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail(label, 'article must be a JSON object');
  return raw as Record<string, unknown>;
}

function rejectUnknown(obj: Record<string, unknown>, allowed: Set<string>, label: string): void {
  for (const key of Object.keys(obj)) {
    if (!allowed.has(key)) fail(label, `unknown field "${key}" (whitelist only)`);
  }
}

function parseBlock(raw: unknown, label: string, index: number): ArticleBlock {
  const loc = `${label} blocks[${index}]`;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail(loc, 'block must be an object');
  const b = raw as Record<string, unknown>;
  const type = b.type;
  if (typeof type !== 'string' || !ARTICLE_BLOCK_TYPES.includes(type as ArticleBlock['type'])) {
    fail(loc, `invalid type "${String(type)}"`);
  }
  if (type === 'thread_break') {
    return { type: 'thread_break', original: '', translation: null };
  }
  if (type === 'image') {
    const src = typeof b.src === 'string' ? b.src.trim() : typeof b.original === 'string' ? b.original.trim() : '';
    if (!src) fail(loc, 'image block is missing src');
    return { type: 'image', original: '', translation: null, src, alt: typeof b.alt === 'string' ? b.alt : '' };
  }
  const original = typeof b.original === 'string' ? b.original : '';
  if (!original.trim()) fail(loc, 'original text is missing');
  const translation = b.translation == null ? null : typeof b.translation === 'string' ? b.translation : fail(loc, 'translation must be string or null');
  if (type === 'heading') {
    const level = b.level === 3 || b.level === 4 ? b.level : 2;
    return { type: 'heading', original, translation, level };
  }
  if (type === 'code') {
    return { type: 'code', original, translation, lang: typeof b.lang === 'string' ? b.lang : '' };
  }
  if (type === 'list') {
    const itemsRaw = Array.isArray(b.items) ? b.items : original.split('\n').filter(Boolean);
    const items = itemsRaw.map((it, i) => {
      if (typeof it === 'string') return { original: it, translation: null };
      if (it && typeof it === 'object' && typeof (it as { original?: unknown }).original === 'string') {
        const row = it as { original: string; translation?: string | null };
        return { original: row.original, translation: row.translation ?? null };
      }
      fail(`${loc}.items[${i}]`, 'list item original text is missing');
    });
    if (items.length === 0) fail(loc, 'original text is missing');
    return {
      type: 'list',
      original: items.map((it) => it.original).join('\n'),
      translation,
      ordered: b.ordered === true,
      items,
    };
  }
  return { type: type as 'paragraph' | 'quote', original, translation };
}

export function parseStructuredArticle(raw: unknown, label: string): StructuredArticle {
  const obj = asRecord(raw, label);
  rejectUnknown(obj, ALLOWED_ARTICLE, label);
  const canonicalUrl = typeof obj.canonicalUrl === 'string' ? obj.canonicalUrl.trim() : '';
  if (!canonicalUrl || !isValidHttpUrl(canonicalUrl)) fail(label, 'canonicalUrl is missing or invalid');
  const lang = typeof obj.lang === 'string' ? obj.lang.trim() : '';
  if (!lang) fail(label, 'lang is missing');
  if (!Array.isArray(obj.blocks) || obj.blocks.length === 0) fail(label, 'original text is missing (empty blocks)');
  const blocks = obj.blocks.map((b, i) => parseBlock(b, label, i));
  const hasOriginal = blocks.some((b) => b.type !== 'image' && b.type !== 'thread_break' && b.original.trim());
  if (!hasOriginal) fail(label, 'original text is missing');
  if (!isChineseLang(lang)) {
    const missing = blocks.find(
      (b) =>
        (b.type === 'paragraph' || b.type === 'heading' || b.type === 'quote') &&
        b.original.trim() &&
        !(b.translation && b.translation.trim()),
    );
    if (missing) fail(label, 'non-Chinese article is missing translation');
  }
  return { canonicalUrl, lang, blocks };
}

export function parseDigestStructured(raw: unknown, label: string): DigestStructuredInput {
  const obj = asRecord(raw, label);
  rejectUnknown(obj, ALLOWED_DIGEST, label);
  const article = parseStructuredArticle(
    { canonicalUrl: obj.canonicalUrl, lang: obj.lang, blocks: obj.blocks },
    label,
  );
  const date = typeof obj.date === 'string' ? obj.date.trim() : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(label, 'date is missing or invalid');
  return {
    ...article,
    date,
    slug: typeof obj.slug === 'string' ? obj.slug : undefined,
    theme: typeof obj.theme === 'string' ? obj.theme : undefined,
    excerpt: typeof obj.excerpt === 'string' ? obj.excerpt : undefined,
    excerptZh: typeof obj.excerptZh === 'string' ? obj.excerptZh : undefined,
    summary: Array.isArray(obj.summary) ? obj.summary.map(String) : undefined,
    images: Array.isArray(obj.images) ? (obj.images as DigestStructuredInput['images']) : undefined,
    sourceId: typeof obj.sourceId === 'string' ? obj.sourceId : undefined,
    sourceName: typeof obj.sourceName === 'string' ? obj.sourceName : undefined,
    sourceUrl: typeof obj.sourceUrl === 'string' ? obj.sourceUrl : undefined,
  };
}

export function parseZhuanStructured(raw: unknown, label: string): ZhuanStructuredInput {
  const obj = asRecord(raw, label);
  rejectUnknown(obj, ALLOWED_ZHUAN, label);
  const article = parseStructuredArticle(
    { canonicalUrl: obj.canonicalUrl, lang: obj.lang, blocks: obj.blocks },
    label,
  );
  const date = typeof obj.date === 'string' ? obj.date.trim() : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(label, 'date is missing or invalid');
  const title = typeof obj.title === 'string' ? obj.title.trim() : '';
  if (!title) fail(label, 'title is missing');
  const authorHandle = typeof obj.authorHandle === 'string' ? obj.authorHandle.trim() : '';
  const authorName = typeof obj.authorName === 'string' ? obj.authorName.trim() : '';
  const sourceUrl = typeof obj.sourceUrl === 'string' ? obj.sourceUrl.trim() : '';
  if (!authorHandle || !authorName) fail(label, 'authorHandle/authorName is missing');
  if (!sourceUrl || !isValidHttpUrl(sourceUrl)) fail(label, 'sourceUrl is missing or invalid');
  return {
    ...article,
    date,
    slug: typeof obj.slug === 'string' ? obj.slug : undefined,
    title,
    authorHandle,
    authorName,
    sourceUrl,
    originalFilename: typeof obj.originalFilename === 'string' ? obj.originalFilename : undefined,
    classification: typeof obj.classification === 'string' ? obj.classification : undefined,
  };
}

export function isStructuredArticleJson(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
  const o = raw as Record<string, unknown>;
  return typeof o.canonicalUrl === 'string' && typeof o.lang === 'string' && Array.isArray(o.blocks);
}
