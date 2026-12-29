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

const itemSchema = z.object({
  date: dateString,
  sourceId: z.string(),
  sourceName: z.string(),
  sourceUrl: z.string().url(),
  canonicalUrl: z.string().url(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  theme: z.string(),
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

const translation = z.string().nullable();

const blockSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('paragraph'),
    original: z.string().min(1),
    translation,
  }),
  z.object({
    type: z.literal('heading'),
    original: z.string().min(1),
    translation,
    level: z.union([z.literal(2), z.literal(3), z.literal(4)]).optional().default(2),
  }),
  z.object({
    type: z.literal('quote'),
    original: z.string().min(1),
    translation,
  }),
  z.object({
    type: z.literal('list'),
    original: z.string().min(1),
    translation,
    ordered: z.boolean().optional().default(false),
    items: z.array(z.object({ original: z.string().min(1), translation })),
  }),
  z.object({
    type: z.literal('code'),
    original: z.string().min(1),
    translation,
    lang: z.string().optional().default(''),
  }),
  z.object({
    type: z.literal('image'),
    original: z.string().optional().default(''),
    translation: z.null().optional().default(null),
    src: z.string().min(1),
    alt: z.string().optional().default(''),
  }),
  z.object({
    type: z.literal('thread_break'),
    original: z.string().optional().default(''),
    translation: z.null().optional().default(null),
  }),
]);

const fulltexts = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/fulltexts' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    canonicalUrl: z.string().url(),
    lang: z.string().min(1),
    blocks: z.array(blockSchema).min(1),
  }),
});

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
    lang: z.string().optional().default(''),
  }),
});

export const collections = { briefs, fulltexts, zhuanMd };
