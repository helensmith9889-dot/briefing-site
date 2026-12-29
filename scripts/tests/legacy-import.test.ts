import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pairsToBlocks, cleanPairText } from '../../src/lib/pairs-blocks.ts';
import { detectLang, needsTranslation, shouldShowTranslation } from '../../src/lib/article.ts';
import { extractChunks } from '../digest-import/parse.ts';
import { markdownToPairedBlocks } from '../../src/lib/markdown-blocks.ts';
import { cleanZhuanBody } from '../cleanup/zhuan-md.ts';
import { FORBIDDEN_BODY_PATTERNS, FORBIDDEN_DETAIL_STRINGS, stripArchiveChrome } from '../../src/lib/forbidden.ts';

test('legacy pairs convert to blocks and keep translation', () => {
  const { lang, blocks } = pairsToBlocks([
    { original: '### 1. `@theo` 主帖（`2137680009653592282`）\nHello there.', zh: '### 1. 主帖\n你好。' },
  ]);
  assert.equal(lang, 'en');
  assert.ok(blocks.some((b) => b.original.includes('Hello there')));
  assert.ok(!blocks.some((b) => /主帖/.test(b.original)));
});

test('legacy editorial heading strip', () => {
  const cleaned = cleanPairText('### 1. `@addyosmani` 官方撤回更新帖（`2137717905844519226`）\nAn update.');
  assert.equal(cleaned, 'An update.');
});

test('strips Page image labels and numbered archive headings', () => {
  const cleaned = cleanPairText(
    '### 2. Claude Help Center 官方声明全文\n\nPage image: https://example.com/x.png\n\nWe removed the test.',
  );
  assert.equal(cleaned, 'We removed the test.');
  assert.doesNotMatch(cleaned, /Page image/);
  assert.doesNotMatch(cleaned, /官方声明全文/);
});

test('Chinese original does not show translation', () => {
  assert.equal(shouldShowTranslation('zh', '中文原文在此。', '中文原文在此。'), false);
  assert.equal(shouldShowTranslation('en', 'Hello.', '你好。'), true);
});

test('legacy DIGEST extractChunks still parses orig/zh pairs', () => {
  const chunks = extractChunks(`### 原文
Hello world.

### 对应中文翻译
你好世界。
`);
  assert.equal(chunks.length, 1);
  assert.equal(chunks[0].original.includes('Hello world'), true);
  assert.equal(chunks[0].zh.includes('你好世界'), true);
});

test('legacy DIGEST hard-fails when original has no translation', () => {
  assert.throws(
    () =>
      extractChunks(`### 原文
Hello world without translation.
`),
    /non-Chinese article is missing translation/,
  );
});

test('Chinese article with occasional kana is zh, not ja', () => {
  const zh = `我们正处于一个知识过剩的时代。收藏上千篇文章。皮蛋の菠萝只是一个偶尔出现的名字。学习的终点不是知识储备，而是认知升级与能力成长。树根土壤太阳树干树枝叶子雨水肥料修剪年轮风雨花朵嫁接果实种子森林原则。`;
  assert.equal(detectLang(zh), 'zh');
  const ja = `これは日本語の文章です。ひらがなとカタカナが十分に含まれています。知識を学ぶことは大切です。毎日少しずつ練習しましょう。`;
  assert.equal(detectLang(ja), 'ja');
});

test('interleaved English+Chinese legacy archive pairs translations', () => {
  const { lang, blocks } = markdownToPairedBlocks(`On December 11, OpenAI shipped GPT-6.3 Astra.
12 月 11 日，OpenAI 发布了 GPT-6.3 Astra。

You can set up the folder tonight.
今晚你就能搭好这个文件夹。
`);
  assert.equal(lang, 'en');
  const paras = blocks.filter((b) => b.type === 'paragraph');
  assert.ok(paras.some((b) => /OpenAI shipped/.test(b.original) && /发布了/.test(b.translation || '')));
  assert.ok(paras.some((b) => /set up the folder/.test(b.original) && /搭好/.test(b.translation || '')));
  assert.equal(
    paras.filter((b) => needsTranslation(lang, b.original) && !(b.translation && b.translation.trim())).length,
    0,
  );
});

test('genuine English article without translation still hard-fails', () => {
  const { lang, blocks } = markdownToPairedBlocks(
    'This English essay has several sentences and no Chinese translation at all.\n\nIt continues in English only, discussing software teams.',
  );
  assert.equal(lang, 'en');
  const missing = blocks.some(
    (b) =>
      (b.type === 'paragraph' || b.type === 'heading' || b.type === 'quote') &&
      needsTranslation(lang, b.original) &&
      !(b.translation && b.translation.trim()),
  );
  assert.equal(missing, true);
});

test('strips 附注：同会话回复 and related archive metadata', () => {
  const raw = `# Title

Hello world.

你好世界。

## 附注：同会话回复

### 皮蛋の菠萝（@nizamblack）

someone else said this

## 媒体汇总

| 文件 | Drive |
`;
  const { body } = cleanZhuanBody(raw, {
    title: 'Title',
    date: '2026-12-29',
    slug: 'demo-1',
    repoRoot: '/tmp/does-not-matter',
  });
  const stripped = stripArchiveChrome(body);
  assert.match(stripped, /Hello world/);
  assert.doesNotMatch(stripped, /附注：同会话/);
  assert.doesNotMatch(stripped, /皮蛋の菠萝/);
  assert.doesNotMatch(stripped, /someone else said/);
  assert.doesNotMatch(stripped, /媒体汇总/);
  for (const s of ['附注：同会话回复', '不并入正文', '同会话他人回复'] as const) {
    assert.ok(FORBIDDEN_DETAIL_STRINGS.includes(s));
  }
  assert.ok(FORBIDDEN_BODY_PATTERNS.some((p) => p.id === 'same-thread-notes'));
  assert.ok(FORBIDDEN_BODY_PATTERNS.some((p) => p.id === 'not-in-body'));
});

test('strips archive media metadata and reply-not-merged notes', () => {
  const raw = `# Title

Hello world.

你好世界。

- 归档位置：个人 / 待整理
- 图片文字转录状态：部分截断
- 图片源链接：https://pbs.twimg.com/media/abc.jpg
- X 图片说明：接口未提供替代文本。
- 媒体源链接：https://pbs.twimg.com/media/abc.jpg
- 视频源链接：https://video.twimg.com/amplify_video/1.mp4
- X 替代文本：无（接口未返回 alt_text）
- 尺寸：512×2048；类型：image/jpeg
- 作者后续对他人的回复未并入。
- 线程起点：https://x.com/a/status/1
- 会话 ID：123
`;
  const { body } = cleanZhuanBody(raw, {
    title: 'Title',
    date: '2026-12-29',
    slug: 'demo-meta',
    repoRoot: '/tmp/does-not-matter',
  });
  assert.match(body, /Hello world/);
  assert.doesNotMatch(body, /归档位置/);
  assert.doesNotMatch(body, /图片文字转录状态/);
  assert.doesNotMatch(body, /图片源链接/);
  assert.doesNotMatch(body, /接口未提供替代文本/);
  assert.doesNotMatch(body, /媒体源链接/);
  assert.doesNotMatch(body, /作者后续对他人的回复未并入/);
  assert.doesNotMatch(body, /线程起点：https/);
  assert.doesNotMatch(body, /会话 ID：123/);
  assert.doesNotMatch(body, /视频源链接/);
  assert.doesNotMatch(body, /接口未返回 alt_text/);
  assert.doesNotMatch(body, /尺寸：512/);
  for (const s of ['归档位置：', '图片源链接：', '媒体源链接：', '作者后续对他人的回复未并入'] as const) {
    assert.ok(FORBIDDEN_DETAIL_STRINGS.includes(s));
  }
});
