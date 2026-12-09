import { SOURCE_COUNT } from '../../src/lib/sources.ts';
import { yamlQuote, yamlScalar } from './yaml.ts';
import type { PublicItem } from './types.ts';

export function renderBrief(date: string, items: PublicItem[]): string {
  const lines: string[] = ['---', `date: "${date}"`, 'items:'];
  for (const it of items) {
    lines.push(`  - date: "${it.date}"`);
    lines.push(`    sourceId: ${it.sourceId}`);
    lines.push(`    sourceName: ${yamlScalar(it.sourceName)}`);
    lines.push(`    sourceUrl: ${yamlQuote(it.sourceUrl)}`);
    lines.push(`    canonicalUrl: ${yamlQuote(it.canonicalUrl)}`);
    lines.push(`    slug: ${it.slug}`);
    lines.push(`    theme: ${yamlQuote(it.theme)}`);
    lines.push(`    excerpt: ${yamlQuote(it.excerpt)}`);
    lines.push(`    excerptZh: ${yamlQuote(it.excerptZh)}`);
    lines.push('    summary:');
    for (const s of it.summary) lines.push(`      - ${yamlQuote(s)}`);
    if (it.images.length) {
      lines.push('    images:');
      for (const img of it.images) {
        lines.push(`      - src: "${img.src}"`);
        lines.push(`        alt: ${yamlQuote(img.alt || '')}`);
        lines.push(`        canonicalUrl: "${img.canonicalUrl}"`);
      }
    } else {
      lines.push('    images: []');
    }
  }
  lines.push('---', '');
  lines.push(`# 早报 · ${date}`, '');
  lines.push(
    `本期公开收录 ${items.length} 条（已按固定 ${SOURCE_COUNT} 源过滤；短摘录 + 中文译文 + 摘要，请以原文为准）。`,
    '',
  );
  for (const it of items) {
    lines.push(`## ${it.theme}`, '');
    lines.push(`### ${it.sourceName}（\`${it.sourceId}\`）`, '');
    lines.push(`- 日期：${it.date}`);
    lines.push(`- 原文：<${it.canonicalUrl}>`);
    lines.push(`- 摘录：${it.excerpt}`);
    lines.push(`- 译文：${it.excerptZh}`);
    if (it.images.length) {
      lines.push(`- 配图：${it.images.length} 张（版权归原作者）`);
    }
    lines.push('- 要点：');
    for (const s of it.summary) lines.push(`  - ${s}`);
    lines.push('');
  }
  return `${lines.join('\n').replace(/\n+$/, '')}\n`;
}

export function renderFulltext(item: PublicItem): string {
  return `${JSON.stringify(
    {
      slug: item.slug,
      canonicalUrl: item.canonicalUrl,
      pairs: item.pairs.map((p) => ({ original: p.original, zh: p.zh })),
    },
    null,
    2,
  )}\n`;
}
