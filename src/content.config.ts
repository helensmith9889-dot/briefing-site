import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const dateString = z.union([z.string(), z.date()]).transform((v) =>
  typeof v === 'string' ? v : v.toISOString().slice(0, 10)
);

const imageSchema = z.object({
  src: z.string(),
  alt: z.string().default(''),
  canonicalUrl: z.string().url(),
});

const pairSchema = z.object({
  original: z.string().min(1),
  zh: z.string().min(1),
});

const itemSchema = z.object({
  date: dateString,
  sourceId: z.string(),
  sourceName: z.string(),
  sourceUrl: z.string().url(),
  canonicalUrl: z.string().url(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  theme: z.string(),
  // 2–3 sentence excerpts (not full posts/articles). Soft cap keeps schema honest.
  excerpt: z.string().max(900),
  excerptZh: z.string().max(900),
  summary: z.array(z.string()),
  images: z.array(imageSchema).optional().default([]),
});

const briefs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/briefs' }),
  schema: z.object({
    date: dateString,
    items: z.array(itemSchema).min(1),
  }),
});

// Line-by-line cleaned original + Chinese pairs, joined to items by slug.
const fulltexts = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/fulltexts' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    canonicalUrl: z.string().url(),
    pairs: z.array(pairSchema).min(1),
  }),
});

// User-archived 转 MD (full original markdown). Not filtered by the briefing source list.
const zhuanMd = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/zhuan-md' }),
  schema: z.object({
    date: dateString,
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(1),
    canonicalUrl: z.string().url(),
    authorHandle: z.string().min(1),
    authorName: z.string().min(1),
    sourceUrl: z.string().url(),
    originalFilename: z.string().optional().default(''),
    classification: z.string().optional().default(''),
  }),
});

export const collections = { briefs, fulltexts, zhuanMd };
