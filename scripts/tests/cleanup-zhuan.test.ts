import assert from 'node:assert/strict';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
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

test('strips 附注：同会话他人回复 tails and 原文代码 labels', () => {
  const body = `# Hello Title

Hello world.

你好世界。

（名称、标识符或按键，保留原文）

## 附注：同会话他人回复

### 路人甲（@other）

unrelated comment

## 文章内链接汇总

- https://example.com
`;
  const { body: out } = cleanZhuanBody(body, {
    title: 'Hello Title',
    date: '2026-12-29',
    slug: 'demo-reply',
    repoRoot: '/tmp/does-not-matter',
  });
  assert.match(out, /Hello world/);
  assert.doesNotMatch(out, /附注：同会话/);
  assert.doesNotMatch(out, /路人甲/);
  assert.doesNotMatch(out, /unrelated comment/);
  assert.doesNotMatch(out, /文章内链接汇总/);
  assert.doesNotMatch(out, /名称、标识符或按键，保留原文/);
});

test('rewrites Drive image links when mapped', () => {
  const md = '![图 1](https://drive.google.com/file/d/abc123/view)\n';
  const map = new Map([['abc123', '/images/zhuan-md/2026-12-28/demo/media/01-photo.jpg']]);
  const { text, count } = rewriteDriveImages(md, map, ['01-photo.jpg'], '/images/zhuan-md/2026-12-28/demo');
  assert.equal(count, 1);
  assert.equal(text.trim(), '![](/images/zhuan-md/2026-12-28/demo/media/01-photo.jpg)');
});

test('strips entities.urls, 被译原文, 正文完整状态, 归档说明', () => {
  const body = `- **X Article：** https://x.com/i/article/1
- **被译原文：** https://x.com/a/status/1
- **正文完整状态：** 完整。接口 text 完整。
- **归档说明：** 图片中的文字为转录。

Hello world.

你好世界。

**文中外链（Article \`entities.urls\`）：**

- https://example.com/a
`;
  const { body: out } = cleanZhuanBody(body, {
    title: 'Hello Title',
    date: '2026-12-15',
    slug: 'demo-123',
    repoRoot: '/tmp/does-not-matter',
  });
  assert.match(out, /Hello world/);
  assert.doesNotMatch(out, /entities\.urls/);
  assert.doesNotMatch(out, /被译原文/);
  assert.doesNotMatch(out, /正文完整状态/);
  assert.doesNotMatch(out, /归档说明/);
  assert.doesNotMatch(out, /文中外链/);
});

test('closes unclosed fences and drops 代码块逐行对照 chrome', () => {
  const body = `Intro

\`\`\`yaml
id: demo
language: typescript

代码块逐行对照：

id: demo

## Next
`;
  const { body: out } = cleanZhuanBody(body, {
    title: 'Hello Title',
    date: '2026-12-28',
    slug: 'demo-123',
    repoRoot: '/tmp/does-not-matter',
  });
  assert.match(out, /```yaml/);
  assert.match(out, /```/);
  assert.doesNotMatch(out, /代码块逐行对照/);
  const first = out.indexOf('```yaml');
  const close = out.indexOf('```', first + 3);
  const heading = out.indexOf('## Next');
  assert.ok(close > 0 && heading > close);
});

test('buildDriveMap reads filename from table', () => {
  const body = `| 01 | 01-photo.jpg | pic | https://drive.google.com/file/d/abc123/view |\n`;
  const map = buildDriveMap(body, ['01-photo.jpg'], '/images/zhuan-md/2026-12-28/demo');
  assert.equal(map.get('abc123'), '/images/zhuan-md/2026-12-28/demo/media/01-photo.jpg');
});

test('cleanZhuanBody rewrites Drive images from archive mediaDir', () => {
  const tmp = '/tmp/zhuan-md-media-fixture';
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(path.join(tmp, 'media'), { recursive: true });
  writeFileSync(path.join(tmp, 'media', '01-主帖.jpg'), 'x');
  const body = `Hello world.

![图 01](https://drive.google.com/file/d/abc123/view)

- **文件：** 01-主帖.jpg
- **Drive 副本：** [01-主帖.jpg](https://drive.google.com/file/d/abc123/view)
`;
  const { body: out, driveRewritten } = cleanZhuanBody(body, {
    title: 'Hello Title',
    date: '2026-12-30',
    slug: 'demo-media',
    repoRoot: '/tmp/does-not-matter',
    mediaDir: path.join(tmp, 'media'),
  });
  assert.equal(driveRewritten > 0, true);
  assert.match(out, /\/images\/zhuan-md\/2026-12-30\/demo-media\/media\/01-主帖\.jpg/);
  assert.doesNotMatch(out, /drive\.google\.com/);
  rmSync(tmp, { recursive: true, force: true });
});
