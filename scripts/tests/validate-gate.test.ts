import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { validateRepo } from '../validate-content.ts';

function fixtureRepo(): string {
  const root = mkdtempSync(path.join(os.tmpdir(), 'briefing-validate-'));
  mkdirSync(path.join(root, 'src/content/fulltexts'), { recursive: true });
  mkdirSync(path.join(root, 'src/content/zhuan-md/2026-12-28'), { recursive: true });
  mkdirSync(path.join(root, 'src/content/briefs'), { recursive: true });
  mkdirSync(path.join(root, 'public/images/zhuan-md/2026-12-28/ok-123456/media'), { recursive: true });
  writeFileSync(path.join(root, 'src/content/validation-allowlist.json'), JSON.stringify({ entries: [] }));
  writeFileSync(
    path.join(root, 'src/content/fulltexts/ok-123.json'),
    JSON.stringify({
      slug: 'ok-123',
      canonicalUrl: 'https://x.com/a/status/1',
      lang: 'en',
      blocks: [{ type: 'paragraph', original: 'Hello there friends.', translation: '你好朋友们。' }],
    }),
  );
  writeFileSync(
    path.join(root, 'src/content/zhuan-md/2026-12-28/ok-123456.md'),
    `---
date: "2026-12-28"
slug: ok-123456
title: "Hello"
canonicalUrl: "https://x.com/a/status/1"
authorHandle: "a"
authorName: "A"
sourceUrl: "https://x.com/a"
lang: "en"
---

Hello there friends.

你好朋友们。
`,
  );
  return root;
}

test('validate passes a clean repo', () => {
  const root = fixtureRepo();
  try {
    const result = validateRepo(root);
    assert.equal(result.ok, true, JSON.stringify(result.issues, null, 2));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('validate fails missing canonicalUrl', () => {
  const root = fixtureRepo();
  try {
    writeFileSync(
      path.join(root, 'src/content/fulltexts/bad.json'),
      JSON.stringify({
        slug: 'bad-item',
        canonicalUrl: 'notaurl',
        lang: 'en',
        blocks: [{ type: 'paragraph', original: 'Hello there friends.', translation: '你好。' }],
      }),
    );
    const result = validateRepo(root);
    assert.equal(result.ok, false);
    assert.ok(result.issues.some((i) => i.check === 'canonicalUrl' || i.message.includes('canonicalUrl')));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('validate fails missing original text', () => {
  const root = fixtureRepo();
  try {
    writeFileSync(
      path.join(root, 'src/content/fulltexts/empty-1.json'),
      JSON.stringify({
        slug: 'empty-1',
        canonicalUrl: 'https://x.com/a/status/2',
        lang: 'en',
        blocks: [{ type: 'paragraph', original: 'Hi', translation: '你好。' }],
      }),
    );
    const result = validateRepo(root);
    assert.equal(result.ok, false);
    assert.ok(result.issues.some((i) => i.check === 'original' || i.check === 'schema'));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('validate fails archive metadata leaks', () => {
  const root = fixtureRepo();
  try {
    writeFileSync(
      path.join(root, 'src/content/zhuan-md/2026-12-28/ok-123456.md'),
      `---
date: "2026-12-28"
slug: ok-123456
title: "Hello"
canonicalUrl: "https://x.com/a/status/1"
authorHandle: "a"
authorName: "A"
sourceUrl: "https://x.com/a"
lang: "en"
---

Hello there friends.

你好朋友们。

## 附注：同会话回复

unrelated reply leftover

**被译原文：** https://x.com/a/status/2
**正文完整状态：** 完整。
**归档说明：** 不要出现。
entities.urls leftover
配图 URL（未看画面）
## 并入来源 B · leftover
`,
    );
    const result = validateRepo(root);
    assert.equal(result.ok, false);
    const messages = result.issues.map((i) => i.message).join('\n');
    assert.match(messages, /被译原文|正文完整状态|归档说明|entities\.urls|配图 URL|并入来源|附注：同会话|same-thread-notes/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('validate fails newly discovered archive metadata leaks', () => {
  const root = fixtureRepo();
  try {
    writeFileSync(
      path.join(root, 'src/content/zhuan-md/2026-12-28/ok-123456.md'),
      `---
date: "2026-12-28"
slug: ok-123456
title: "Hello"
canonicalUrl: "https://x.com/a/status/1"
authorHandle: "a"
authorName: "A"
sourceUrl: "https://x.com/a"
lang: "en"
---

Hello there friends.

你好朋友们。

- 归档位置：个人 / 待整理
- 图片源链接：https://pbs.twimg.com/media/abc.jpg
- 作者后续对他人的回复未并入。
`,
    );
    const result = validateRepo(root);
    assert.equal(result.ok, false);
    const messages = result.issues.map((i) => i.message).join('\n');
    assert.match(messages, /归档位置|图片源链接|作者后续对他人的回复未并入|archive-location|media-source-link|replies-not-merged/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('validate fails media-summary boilerplate leak', () => {
  const root = fixtureRepo();
  try {
    writeFileSync(
      path.join(root, 'src/content/zhuan-md/2026-12-28/ok-123456.md'),
      `---
date: "2026-12-28"
slug: ok-123456
title: "Hello"
canonicalUrl: "https://x.com/a/status/1"
authorHandle: "a"
authorName: "A"
sourceUrl: "https://x.com/a"
lang: "en"
---

Hello there friends.

你好朋友们。

## 媒体汇总

| 文件 | Drive |
`,
    );
    const result = validateRepo(root);
    assert.equal(result.ok, false);
    assert.ok(result.issues.some((i) => i.check === 'boilerplate'));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
