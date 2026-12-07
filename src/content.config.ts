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

export const collections = { briefs };
