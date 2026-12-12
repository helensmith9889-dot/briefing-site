import { getCollection, type CollectionEntry } from 'astro:content';

export type ZhuanEntry = CollectionEntry<'zhuanMd'>;

export async function getZhuanSorted(): Promise<ZhuanEntry[]> {
  const all = await getCollection('zhuanMd');
  return all.sort((a, b) => {
    const byDate = b.data.date.localeCompare(a.data.date);
    if (byDate !== 0) return byDate;
    return a.data.slug.localeCompare(b.data.slug);
  });
}

export async function getZhuanByDate(date: string): Promise<ZhuanEntry[]> {
  const all = await getZhuanSorted();
  return all.filter((z) => z.data.date === date);
}

export function zhuanHref(entry: ZhuanEntry): string {
  return `/d/${entry.data.date}/zhuan/${entry.data.slug}`;
}
