import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pairsToBlocks, cleanPairText } from '../../src/lib/pairs-blocks.ts';
import { shouldShowTranslation } from '../../src/lib/article.ts';
import { extractChunks } from '../digest-import/parse.ts';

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
