import type { FullPair } from './briefs.ts';

export type ParsedBlock =
  | { kind: 'heading'; level: number; zh: string; original: string; id: string }
  | { kind: 'code'; lang: string; code: string; id: string }
  | { kind: 'link'; url: string }
  | { kind: 'pair'; zh: string; original: string };

export type HeadingAnchor = {
  id: string;
  zh: string;
  original: string;
};

const CODE_ZH_PREFIX = '「代码示例（保持原文）」';
const HEADING_RE = /^(#{1,4})\s+(.+)$/;
const FENCE_RE = /^```([a-zA-Z0-9_+-]*)\n?([\s\S]*?)```$/;
const URL_ONLY_RE = /^https?:\/\/\S+$/i;

function stripHeading(text: string): { level: number; text: string } | null {
  const m = text.trim().match(HEADING_RE);
  if (!m) return null;
  return { level: Math.min(Math.max(m[1].length, 2), 4), text: m[2].trim() };
}

function unwrapFence(raw: string): { lang: string; code: string } | null {
  const trimmed = raw.trim();
  const m = trimmed.match(FENCE_RE);
  if (!m) return null;
  return {
    lang: m[1].trim() || 'Original',
    code: m[2].replace(/\n$/, ''),
  };
}

/**
 * Parse raw bilingual JSON pairs into semantic editorial blocks:
 * - Deduplicates fenced code snippets into a single shared code block
 * - Promotes markdown headings into anchored section headings
 * - Deduplicates identical bare-URL reference lines
 * - Preserves normal paragraphs as interleaved Chinese-then-English pairs
 */
export function parseFulltextPairs(pairs: FullPair[]): {
  blocks: ParsedBlock[];
  headings: HeadingAnchor[];
} {
  const blocks: ParsedBlock[] = [];
  const headings: HeadingAnchor[] = [];
  let headingSeq = 0;
  let codeSeq = 0;

  for (const pair of pairs) {
    const origTrim = pair.original.trim();
    const zhTrim = pair.zh.trim();

    const isCode = origTrim.startsWith('```') || zhTrim.startsWith(CODE_ZH_PREFIX);
    if (isCode) {
      const strippedZh = zhTrim.startsWith(CODE_ZH_PREFIX)
        ? zhTrim.slice(CODE_ZH_PREFIX.length).trim()
        : zhTrim;
      const parsed = unwrapFence(origTrim) ?? unwrapFence(strippedZh);
      codeSeq += 1;
      if (parsed) {
        blocks.push({
          kind: 'code',
          lang: parsed.lang,
          code: parsed.code,
          id: `code-${codeSeq}`,
        });
      } else {
        blocks.push({
          kind: 'code',
          lang: 'Original',
          code: origTrim.replace(/^```|```$/g, '').trim(),
          id: `code-${codeSeq}`,
        });
      }
      continue;
    }

    const origHeading = stripHeading(origTrim);
    const zhHeading = stripHeading(zhTrim);
    if (origHeading || zhHeading) {
      headingSeq += 1;
      const id = `sec-${headingSeq}`;
      const zhText = zhHeading?.text ?? zhTrim;
      const origText = origHeading?.text ?? origTrim;
      const level = zhHeading?.level ?? origHeading?.level ?? 2;
      blocks.push({ kind: 'heading', level, zh: zhText, original: origText, id });
      headings.push({ id, zh: zhText, original: origText });
      continue;
    }

    if (origTrim === zhTrim && URL_ONLY_RE.test(origTrim)) {
      blocks.push({ kind: 'link', url: origTrim });
      continue;
    }

    blocks.push({ kind: 'pair', zh: pair.zh, original: pair.original });
  }

  return { blocks, headings };
}
