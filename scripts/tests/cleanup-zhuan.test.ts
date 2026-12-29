import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanZhuanBody, rewriteDriveImages, buildDriveMap } from '../cleanup/zhuan-md.ts';

test('strips metadata, media summary, other-user notes, duplicate title', () => {
  const body = `# Hello Title

## 元信息

- 作者：Someone
- 原链接：https://x.com/a/status/1

## 帖子正文

Hello world.

你好世界。

## 媒体汇总

| 序号 | 文件 | Drive 链接 |
| --- | --- | --- |
| 01 | 01-photo.jpg | https://drive.google.com/file/d/abc/view |

## 会话中的其他回复（仅记录，不并入正文）

Someone else said something.
`;
  const { body: out, removals } = cleanZhuanBody(body, {
    title: 'Hello Title',
    date: '2026-12-28',
    slug: 'demo-123',
    repoRoot: '/tmp/does-not-matter',
  });
  assert.equal(removals['duplicate-title'] > 0, true);
  assert.equal(removals['metadata-heading'] > 0, true);
  assert.equal(removals['media-summary'] > 0, true);
  assert.equal(removals['other-user-replies'] > 0, true);
  assert.match(out, /Hello world/);
  assert.doesNotMatch(out, /元信息/);
  assert.doesNotMatch(out, /媒体汇总/);
  assert.doesNotMatch(out, /Someone else said/);
});

test('rewrites Drive image links when mapped', () => {
  const md = '![图 1](https://drive.google.com/file/d/abc123/view)\n';
  const map = new Map([['abc123', '/images/zhuan-md/2026-12-28/demo/media/01-photo.jpg']]);
  const { text, count } = rewriteDriveImages(md, map, ['01-photo.jpg'], '/images/zhuan-md/2026-12-28/demo');
  assert.equal(count, 1);
  assert.equal(text.trim(), '![](/images/zhuan-md/2026-12-28/demo/media/01-photo.jpg)');
});

test('buildDriveMap reads filename from table', () => {
  const body = `| 01 | 01-photo.jpg | pic | https://drive.google.com/file/d/abc123/view |\n`;
  const map = buildDriveMap(body, ['01-photo.jpg'], '/images/zhuan-md/2026-12-28/demo');
  assert.equal(map.get('abc123'), '/images/zhuan-md/2026-12-28/demo/media/01-photo.jpg');
});
