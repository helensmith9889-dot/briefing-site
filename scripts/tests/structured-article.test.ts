import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  parseStructuredArticle,
  parseDigestStructured,
  parseZhuanStructured,
} from '../schema/structured-article.ts';

const enArticle = {
  canonicalUrl: 'https://x.com/example/status/123',
  lang: 'en',
  blocks: [
    { type: 'paragraph', original: 'Hello world.', translation: '你好世界。' },
    { type: 'image', src: '/images/briefs/2026-12-08/example-1.jpg', alt: '', original: '', translation: null },
    { type: 'quote', original: 'A quoted line.', translation: '一句引用。' },
  ],
};

const zhArticle = {
  canonicalUrl: 'https://x.com/dotey/status/123',
  lang: 'zh',
  blocks: [{ type: 'paragraph', original: '这是中文原文，不需要再翻译一遍。', translation: null }],
};

test('structured JSON: English original with images and quotes', () => {
  const parsed = parseStructuredArticle(enArticle, 'en.json');
  assert.equal(parsed.lang, 'en');
  assert.equal(parsed.blocks.length, 3);
  assert.equal(parsed.blocks[1].type, 'image');
});

test('structured JSON: Chinese original omits translation', () => {
  const parsed = parseStructuredArticle(zhArticle, 'zh.json');
  assert.equal(parsed.lang, 'zh');
  assert.equal(parsed.blocks[0].translation, null);
});

test('hard fail: missing original text', () => {
  assert.throws(
    () => parseStructuredArticle({ ...enArticle, blocks: [] }, 'empty.json'),
    /original text is missing/,
  );
});

test('hard fail: invalid canonicalUrl', () => {
  assert.throws(
    () => parseStructuredArticle({ ...enArticle, canonicalUrl: 'not-a-url' }, 'bad-url.json'),
    /canonicalUrl is missing or invalid/,
  );
});

test('hard fail: non-Chinese missing translation', () => {
  assert.throws(
    () =>
      parseStructuredArticle(
        {
          canonicalUrl: 'https://x.com/a/status/1',
          lang: 'en',
          blocks: [{ type: 'paragraph', original: 'Hello', translation: null }],
        },
        'no-zh.json',
      ),
    /non-Chinese article is missing translation/,
  );
});

test('hard fail: unknown fields are rejected', () => {
  assert.throws(
    () => parseStructuredArticle({ ...enArticle, authorBio: 'nope' }, 'extra.json'),
    /unknown field/,
  );
});

test('digest structured input requires date', () => {
  const parsed = parseDigestStructured({ ...enArticle, date: '2026-12-29', theme: 'Hello' }, 'd.json');
  assert.equal(parsed.date, '2026-12-29');
  assert.equal(parsed.theme, 'Hello');
});

test('zhuan structured input requires title and author', () => {
  const parsed = parseZhuanStructured(
    {
      ...enArticle,
      date: '2026-12-29',
      title: 'A post',
      authorHandle: 'example',
      authorName: 'Example',
      sourceUrl: 'https://x.com/example',
    },
    'z.json',
  );
  assert.equal(parsed.title, 'A post');
});
