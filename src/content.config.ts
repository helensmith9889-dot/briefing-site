import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const dateString = z.union([z.string(), z.date()]).transform((v) =>
  typeof v === 'string' ? v : v.toISOString().slice(0, 10)
);

const itemSchema = z.object({
  date: dateString,
  sourceId: z.string(),
  sourceName: z.string(),
  sourceUrl: z.string().url(),
  canonicalUrl: z.string().url(),
  theme: z.string(),
  excerpt: z.string().max(220),
  excerptZh: z.string().max(220),
  summary: z.array(z.string()),
});

const briefs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/briefs' }),
  schema: z.object({
    date: dateString,
    items: z.array(itemSchema).min(1),
  }),
});

export const collections = { briefs };
