import { getCollection, type CollectionEntry } from 'astro:content';

export type BriefEntry = CollectionEntry<'briefs'>;
export type BriefItem = BriefEntry['data']['items'][number];

export async function getBriefsSorted(): Promise<BriefEntry[]> {
  const all = await getCollection('briefs');
  return all.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export async function getBriefByDate(date: strDate): Promise<BriefEntry | undefined> {
  const all = await getCollection('briefs');
  return all.find((b) => b.data.date === date);
}

type strDate = string;

export async function getItemsBySource(sourceId: string): Promise<BriefItem[]> {
  const briefs = await getBriefsSorted();
  const items: BriefItem[] = [];
  for (const b of briefs) {
    for (const it of b.data.items) {
      if (it.sourceId === sourceId) items.push(it);
    }
  }
  return items;
}

export function groupByTheme(items: BriefItem[]): { theme: string; items: BriefItem[] }[] {
  const map = new Map<string, BriefItem[]>();
  for (const it of items) {
    const list = map.get(it.theme) ?? [];
    list.push(it);
    map.set(it.theme, list);
  }
  return [...map.entries()].map(([theme, items]) => ({ theme, items }));
}
