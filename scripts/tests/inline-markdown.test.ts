import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  renderInlineMarkdown,
  UNRENDERED_MD_BOLD_RE,
  UNRENDERED_MD_CODE_RE,
  UNRENDERED_MD_LINK_RE,
} from '../../src/lib/inline-markdown.ts';
import { auditPageHtml } from '../audit-detail-pages.ts';
import {
  markdownToPairedBlocks,
  parseMarkdownToBlocks,
  refineStructuredBlocks,
} from '../../src/lib/markdown-blocks.ts';

test('renders bold, italic, code, and http links without canonical attr', () => {
  const html = renderInlineMarkdown(
    'Use **bold** and `code` plus [Open Spec](https://example.com/x) and *italic*.',
  );
  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<code>code<\/code>/);
  assert.match(html, /<em>italic<\/em>/);
  assert.match(html, /<a href="https:\/\/example.com\/x" target="_blank" rel="noopener noreferrer">Open Spec<\/a>/);
  assert.doesNotMatch(html, /data-canonical-url/);
});

test('escapes HTML and rejects javascript URLs', () => {
  const html = renderInlineMarkdown('**<script>alert(1)</script>** and [x](javascript:alert(1))');
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /javascript:/);
});

test('does not treat glob stars as bold', () => {
  const html = renderInlineMarkdown('merging app/**, model_serving/**, tests/** into staging');
  assert.doesNotMatch(html, /<strong>/);
  assert.equal(UNRENDERED_MD_BOLD_RE.test('merging app/**, model_serving/**, tests/** into staging'), false);
});

test('bold and links can wrap inline code', () => {
  const html = renderInlineMarkdown('**先 `tools`，再 `system`** and [`cfg`](https://example.com/a)');
  assert.match(html, /<strong>先 <code>tools<\/code>，再 <code>system<\/code><\/strong>/);
  assert.match(html, /<a href="https:\/\/example.com\/a"[^>]*><code>cfg<\/code><\/a>/);
});

test('double-backtick code spans can contain backticks', () => {
  const html = renderInlineMarkdown('symbols: `**a**`、`` `x` ``、`a b`、`(y)`');
  assert.match(html, /<code>\*\*a\*\*<\/code>/);
  assert.match(html, /<code>`x`<\/code>/);
  assert.match(html, /<code>a b<\/code>/);
  assert.match(html, /<code>\(y\)<\/code>/);
  const visible = html.replace(/<code>[\s\S]*?<\/code>/g, ' ');
  assert.equal(UNRENDERED_MD_CODE_RE.test(visible), false);
});

test('keeps relative markdown links as labels only', () => {
  const html = renderInlineMarkdown('See [Guide](docs/GUIDE.md).');
  assert.match(html, /See Guide\./);
  assert.doesNotMatch(html, /href=/);
});

test('refineStructuredBlocks turns > paragraphs into quotes without prefixes', () => {
  const blocks = refineStructuredBlocks(
    [
      {
        type: 'paragraph',
        original: '> Story time!\n>\n> > Run popular coding app',
        translation: '> 讲个故事！',
      },
    ],
    'en',
  );
  assert.equal(blocks[0].type, 'quote');
  assert.equal(blocks[0].original.includes('Story time!'), true);
  assert.doesNotMatch(blocks[0].original, /^>/m);
  assert.doesNotMatch(blocks[0].original, /> Run popular/);
});

test('empty fence closer is ignored and images end the fence', () => {
  const blocks = parseMarkdownToBlocks(`\`\`\`markdown
\`\`\`
# CLAUDE.md
Run: \`npm run dev\`.

> ![](https://example.com/a.jpg)

After image
`);
  assert.equal(blocks[0].type, 'code');
  if (blocks[0].type === 'code') {
    assert.match(blocks[0].original, /CLAUDE\.md/);
    assert.match(blocks[0].original, /npm run dev/);
    assert.doesNotMatch(blocks[0].original, /After image/);
  }
  assert.equal(blocks.some((b) => b.type === 'image'), true);
});

test('quoted fences become real code blocks and drop 代码块译文 chrome', () => {
  const { blocks } = markdownToPairedBlocks(
    `> \`\`\`markdown
> - Draft locally
> \`\`\`
>
> 代码块译文：
>
> - 先在本地起草
`,
    'zh',
  );
  assert.equal(blocks[0].type, 'code');
  if (blocks[0].type === 'code') {
    assert.match(blocks[0].original, /Draft locally/);
    assert.doesNotMatch(blocks[0].original, /代码块译文/);
  }
  assert.equal(
    blocks.some((b) => b.type !== 'code' && 'original' in b && /代码块译文/.test(b.original)),
    false,
  );
});

test('unclosed fences close before the next opener or heading', () => {
  const blocks = parseMarkdownToBlocks(`Intro

\`\`\`yaml
id: core-no-upward-import
language: typescript

代码块逐行对照：

id: core-no-upward-import

## Next heading

body after
`);
  const types = blocks.map((b) => b.type);
  assert.deepEqual(types, ['paragraph', 'code', 'paragraph', 'paragraph', 'heading', 'paragraph']);
  assert.equal(blocks[1].type, 'code');
  if (blocks[1].type === 'code') {
    assert.match(blocks[1].original, /id: core-no-upward-import/);
    assert.doesNotMatch(blocks[1].original, /Next heading/);
  }
});

test('audit flags leftover archive metadata and raw markdown', () => {
  const bad = `<html><body>
    <a class="reader-back" href="/">back</a>
    <h1>Title</h1>
    <article data-lang="en">
      <a data-canonical-url="https://x.com/a/status/1">查看原文</a>
      <p class="pair-original">**归档说明：** leftover [link](https://example.com) and \`code\`</p>
      <p class="pair-original">&gt; quoted as paragraph</p>
      <p class="pair-translation">ok</p>
    </article>
  </body></html>`;
  const issues = auditPageHtml(bad);
  assert.ok(issues.some((i) => i.includes('归档说明') || i.includes('forbidden')));
  assert.ok(issues.some((i) => i.includes('unrendered markdown')));
  assert.ok(issues.some((i) => i.includes('literal blockquote prefix')));
});

test('audit allows markdown headings inside an English code sample', () => {
  const html = `<html><body>
    <a class="reader-back" href="/">back</a>
    <h1>Title</h1>
    <article data-lang="en">
      <a data-canonical-url="https://x.com/a/status/1">查看原文</a>
      <pre class="article-code"><code># Project AGENTS.md
## Stack &amp; Commands
- Tests: pnpm test
</code></pre>
      <p class="pair-original">Hello there friends.</p>
      <p class="pair-translation">你好朋友们。</p>
    </article>
  </body></html>`;
  const issues = auditPageHtml(html);
  assert.deepEqual(issues, []);
});

test('audit flags a code block that swallowed headings', () => {
  const html = `<html><body>
    <a class="reader-back" href="/">back</a>
    <h1>Title</h1>
    <article data-lang="zh">
      <a data-canonical-url="https://x.com/a/status/1">查看原文</a>
      <p class="pair-original">ok</p>
      <pre class="article-code"><code>id: x
## 逐步演进的规则集
![](/images/zhuan-md/x.jpg)
</code></pre>
    </article>
  </body></html>`;
  const issues = auditPageHtml(html);
  assert.ok(issues.some((i) => i.includes('runaway code block')));
});

test('audit accepts rendered inline markdown', () => {
  const good = `<html><body>
    <a class="reader-back" href="/">back</a>
    <h1>Title</h1>
    <article data-lang="en">
      <a data-canonical-url="https://x.com/a/status/1">查看原文</a>
      <p class="pair-original">Use <strong>bold</strong> and <code>code</code> plus <a href="https://example.com" target="_blank" rel="noopener noreferrer">Open Spec</a>.</p>
      <blockquote class="pair-original">Story time</blockquote>
      <p class="pair-translation">好的。</p>
    </article>
  </body></html>`;
  const issues = auditPageHtml(good);
  assert.deepEqual(issues, []);
  assert.equal(UNRENDERED_MD_LINK_RE.test('no links here'), false);
  assert.equal(UNRENDERED_MD_CODE_RE.test('plain'), false);
});
