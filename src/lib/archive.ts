import { getBriefsSorted, type BriefEntry } from './briefs';
import { getZhuanSorted, type ZhuanEntry } from './zhuan-md';

export type ArchiveDay = {
  date: string;
  brief?: BriefEntry;
  briefCount: number;
  zhuanCount: number;
  zhuan: ZhuanEntry[];
};

export function dayCountLabel(day: Pick<ArchiveDay, 'briefCount' | 'zhuanCount'>): string {
  const parts: string[] = [];
  if (day.briefCount > 0) parts.push(`${day.briefCount} 条`);
  if (day.zhuanCount > 0) parts.push(`${day.zhuanCount} 转 MD`);
  return parts.join(' · ');
}

export async function getArchiveDays(): Promise<ArchiveDay[]> {
  const briefs = await getBriefsSorted();
  const zhuan = await getZhuanSorted();
  const map = new Map<string, ArchiveDay>();

  for (const b of briefs) {
    map.set(b.data.date, {
      date: b.data.date,
      brief: b,
      briefCount: b.data.items.length,
      zhuanCount: 0,
      zhuan: [],
    });
  }
  for (const z of zhuan) {
    const existing = map.get(z.data.date);
    if (existing) {
      existing.zhuan.push(z);
      existing.zhuanCount = existing.zhuan.length;
    } else {
      map.set(z.data.date, {
        date: z.data.date,
        briefCount: 0,
        zhuanCount: 1,
        zhuan: [z],
      });
    }
  }

  return [...map.values()].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArchiveDay(date: string): Promise<ArchiveDay | undefined> {
  const days = await getArchiveDays();
  return days.find((d) => d.date === date);
}
