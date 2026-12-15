import { itemHref, type BriefItem } from './briefs';
import { zhuanHref, type ZhuanEntry } from './zhuan-md';

export const TODAY_FOCUS_TITLE = '今天应该关注什么';
const MAX_FOCUS_LINES = 5;

export type TodayFocusLine = {
  text: string;
  detail?: string;
  href: string;
};

function stripMarkup(s: string): string {
  return s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_~`]+/g, '')
    .replace(/^#+\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstSentence(s: string): string {
  const t = stripMarkup(s).replace(/^[-*•]\s+/, '');
  if (!t) return '';
  const match = t.match(/^.+?[。！？]/);
  return (match ? match[0] : t).trim();
}

function isWeakDetail(s: string): boolean {
  if (s.length < 16) return true;
  if (/^(快速掌握|它是什么|是什么|摘要|要点)[。：:\s]*$/.test(s)) return true;
  if (s.startsWith('快速掌握')) return true;
  if ((s.match(/ - /g) ?? []).length >= 2) return true;
  return false;
}

function clip(s: string, max = 90): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const pause = Math.max(cut.lastIndexOf('，'), cut.lastIndexOf('、'), cut.lastIndexOf(' '));
  return `${(pause >= 24 ? cut.slice(0, pause) : cut).trim()}…`;
}

function isMetaTakeaway(s: string): boolean {
  if (/^\[/.test(s) && s.length < 48) return true;
  if (/^来自 X 新闻故事/.test(s)) return true;
  if (/^补发现：/.test(s)) return true;
  if (/这是作者的论证/.test(s)) return true;
  if (/这是他的个人经验/.test(s)) return true;
  if (/没有附/.test(s) && s.length < 48) return true;
  if (/厂商没有点名/.test(s)) return true;
  return false;
}

function usefulTakeaway(summary: string[] | undefined): string | undefined {
  if (!summary?.length) return undefined;
  for (const raw of summary) {
    const s = stripMarkup(raw);
    if (!s || isMetaTakeaway(s)) continue;
    const body = s.replace(/^发生了什么：/, '').trim();
    if (body.length >= 10) return clip(body);
  }
  return undefined;
}

function distinctDetail(title: string, candidate: string | undefined): string | undefined {
  if (!candidate || isWeakDetail(candidate)) return undefined;
  if (candidate === title) return undefined;
  if (title.includes(candidate) || candidate.includes(title)) return undefined;
  return candidate;
}

function lineFromBrief(item: BriefItem): TodayFocusLine {
  const text = stripMarkup(item.theme);
  const detail =
    distinctDetail(text, clip(firstSentence(item.excerptZh))) ??
    distinctDetail(text, usefulTakeaway(item.summary));
  return { text, detail, href: itemHref(item) };
}

function lineFromZhuan(entry: ZhuanEntry): TodayFocusLine {
  return {
    text: stripMarkup(entry.data.title),
    href: zhuanHref(entry),
  };
}

/**
 * Build this page's 「今天应该关注什么」 lines from that day's already-published
 * briefing items and 转 MD. Deterministic, same-date only, no invented facts.
 */
export function buildTodayFocus(
  items: BriefItem[],
  zhuan: ZhuanEntry[],
  max = MAX_FOCUS_LINES,
): TodayFocusLine[] {
  const briefs = items.map(lineFromBrief).filter((line) => line.text);
  const zhuans = zhuan.map(lineFromZhuan).filter((line) => line.text);

  if (briefs.length === 0) return zhuans.slice(0, max);
  if (zhuans.length === 0) return briefs.slice(0, max);

  const total = briefs.length + zhuans.length;
  if (total <= max) return [...briefs, ...zhuans];

  const briefTake = Math.min(briefs.length, max - 1);
  const zhuanTake = Math.min(zhuans.length, max - briefTake);
  return [...briefs.slice(0, briefTake), ...zhuans.slice(0, zhuanTake)];
}
