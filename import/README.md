# DIGEST 导入流水线

把「X 早报」机器人写出的 `DIGEST.md` 转成本站公开归档：

- `src/content/briefs/YYYY-MM-DD.md`（概览：2–3 句清洗原文 + 中文 + 要点 + 配图）
- `src/content/fulltexts/<slug>.json`（清洗全文逐段对照，供 `/d/YYYY-MM-DD/<slug>/`）
- `public/images/briefs/YYYY-MM-DD/`（仅当 DIGEST 里已经写了图片 URL）

**不爬 X。** MVP 只消费 DIGEST（及同目录下 DIGEST 点名的 sidecar `.md`）里已经清洗好的原文/译文。没有 DIGEST 的日子不造刊。

## 每日怎么跑

早报机器人把当天 DIGEST 放到你方便的路径即可，不必是箱子上的 `/workspace/x-digest-YYYY-MM-DD/`。然后在本仓根目录：

```bash
pnpm import:digest -- /path/to/x-digest-2026-12-08/DIGEST.md
# 或目录（自动找 DIGEST.md / YYYY-MM-DD/DIGEST.md / x-digest-YYYY-MM-DD/DIGEST.md）
pnpm import:digest -- /path/to/digests --date 2026-12-08
pnpm import:digest -- /path/to/digests --from 2026-12-05 --to 2026-12-08
```

同一日期默认**幂等覆盖**该日 brief。过滤后 0 条合格 13 源条目则不写空文件。

写完后本地确认：

```bash
pnpm build
```

把变更提交、推到 `main`（或开 PR）后，Cloudflare Pages 会按现有生产配置构建。本流水线**不**创建 Cron、不改 Pages/DNS、不发邮件、不动早报机器人。

演示样本：`import/samples/2026-12-08/DIGEST.md`。

```bash
pnpm import:digest -- import/samples/2026-12-08/DIGEST.md
```

常用开关：`--dry-run`（只报告不写盘）、`--no-images`、`--no-fulltext`、`--date YYYY-MM-DD`。

## 名单与摘录

只写入 `src/lib/sources.ts` 的 13 源。DIGEST 里的 ShopifyEng、ClaudeDevs、Netflix TechBlog 等会被过滤并打印原因。

概览摘录：优先取后层证据里的清洗原文前 2–3 句（不超过 900 字），丢掉 Learn more / t.co 导航。全文对照只进 `fulltexts`，不进概览。

配图：只下载 DIGEST 已给出的 URL（常见为 `pbs.twimg.com`），落库后可点回 canonical，版权仍归原作者。DIGEST 没写图片 URL 时不虚构、也不去 X 接口补媒体。

## 早报机器人仍需提供什么

本仓脚本补不了这些缺口（详见 `import/CAPTURE-QUALITY.md`）：

- 未写入 DIGEST 的 X 长文 / 被引帖 / 外链博文正文
- 只有英文、没有对应中文的 sidecar（本站 fulltext 需要双语 pair，不会机翻补全）
- 视频画面、未转写截图里的字
- 名单外账号与站点

若 DIGEST 只给了标题或卡片摘要，可选的补偿是：把双语全文放进 DIGEST 后层，或把 sidecar 放到 DIGEST 同目录并在正文里点名文件。不要在本脚本里默认抓取 X 或任意外链。
