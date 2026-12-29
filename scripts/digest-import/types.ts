import type { ArticleBlock } from '../../src/lib/article.ts';

export type BriefImage = {
  src: string;
  alt: string;
  canonicalUrl: string;
};

export type FullPair = {
  original: string;
  zh: string;
};

export type PublicItem = {
  date: string;
  sourceId: string;
  sourceName: string;
  sourceUrl: string;
  canonicalUrl: string;
  slug: string;
  theme: string;
  excerpt: string;
  excerptZh: string;
  summary: string[];
  images: BriefImage[];
  pairs: FullPair[];
  lang: string;
  blocks: ArticleBlock[];
};

export type FilteredItem = {
  date: string;
  title: string;
  reason: string;
  urls: string[];
};

export type DayResult = {
  date: string;
  digestPath: string;
  items: PublicItem[];
  filtered: FilteredItem[];
  warnings: string[];
};

export type CliOptions = {
  inputs: string[];
  date?: string;
  from?: string;
  to?: string;
  dryRun: boolean;
  downloadImages: boolean;
  writeFulltext: boolean;
  repoRoot: string;
};
