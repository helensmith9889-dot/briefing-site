# briefing-site

固定名单「X/站早报」的公开归档站：一日一刊，按日期 / 来源浏览。内容在列表页为**短摘录 + 中文译文 + 结构化摘要**；每条另有「查看全文翻译」页，展示清洗全文与中文逐行对照。版权归原作者，请以原文为准。

技术栈：Astro（Content Collections）+ pnpm。可部署到 Cloudflare Pages 免费档（`*.pages.dev`）。**域名需另购**；Pages 免费托管不含域名费。

## 本地开发

需要 Node `>=22.23.4`（Astro 7.4 要求）。Cloudflare Pages 的 `NODE_VERSION` 需与此一致。

```bash
pnpm install
pnpm dev          # http://127.0.0.1:4321
pnpm build
pnpm preview      # http://127.0.0.1:4321
```

## 信息架构

| 路径 | 说明 |
| --- | --- |
| `/` | 最新一期 + 最近日期列表；切换到「按来源」 |
| `/d/YYYY-MM-DD` | 该日早报（概览）；若当天有已验证转 MD，另列一节。可用 `?source=<id>` 筛选早报 |
| `/d/YYYY-MM-DD/<slug>` | 早报该条清洗全文 + 中文逐行对照 |
| `/d/YYYY-MM-DD/zhuan/<slug>` | 当天转 MD 原归档正文 + 原链接 |
| `/sources` | 27 个来源索引（X 17 + 站点 10） |
| `/sources/:id` | 该来源跨日早报条目（倒序）；可用 `?date=YYYY-MM-DD` |
| `/about` | 范围与版权 |
| 404 | 未找到 |

## 内容添加约定

每日推荐：用仓库内脚本从 DIGEST 导入（详见 [`import/README.md`](import/README.md)），不要手改 production Cron。

```bash
pnpm import:digest -- /path/to/DIGEST.md
pnpm import:zhuan-md -- --date YYYY-MM-DD /path/to/zhuan-md-YYYY-MM-DD
pnpm build
```

1. 在 `src/content/briefs/YYYY-MM-DD.md` 新增一日一刊（frontmatter 含 `date` 与 `items[]`）。
2. `items[]` 字段：`date`、`sourceId`、`sourceName`、`sourceUrl`、`canonicalUrl`、`slug`、`theme`、`excerpt`、`excerptZh`、`summary`，可选 `images`。
3. 全文对照写在 `src/content/fulltexts/<slug>.json`（`pairs[].original` / `pairs[].zh`），由 `slug` 接到条目；不要把全文写进概览页。
4. 固定 27 源表（`src/lib/sources.ts`：X 17 + 站点 10）仍是来源索引页的目录，不要为了上架把名单外作者写进去。DIGEST 入选条目即使作者不在该表里也要写入当天早报刊；YouTube 与屏蔽名单除外。转 MD 是另一条导入路径，不走这份名单。
5. 概览摘录：清洗原文前 2–3 句（schema 上限 900 字）+ 对应中文 + 要点。不要把整帖/整文写进概览 collection。转 MD 详情页展示原归档正文，不要改写成摘要。
6. **缺某日不造假；无合格早报条目不发空刊**（不要提交只有空 `items` 的文件）。没有当天转 MD 归档时不要生成空的转 MD 区块。
7. 原始 DIGEST 不要当公开 collection。脚本接受 DIGEST 路径或日期目录，**不**假设早报机器人箱子上的 `/workspace/x-digest-…` 布局，也**不**爬 X。转 MD 只导入指定 `--date` 的已验证 Markdown，不要把历史全部补发。

采集缺口（转帖/卡片帖/外链长文）见 [`import/CAPTURE-QUALITY.md`](import/CAPTURE-QUALITY.md)。

## Cloudflare Pages（免费档）

建议项目名：`briefing-site`。框架预设：Astro。

- 构建命令：`pnpm build`
- 输出目录：`dist`
- 生产分支：`main`（推仓后配置；本 README 不代替部署操作）
- 首次部署得到 `https://<project>.pages.dev`

### 自定义域名与费用边界

1. 域名需**自行购买**（本项目与 Pages 免费档托管**不含**域名费）。
2. 在域名注册商处添加 Cloudflare Pages 要求的 DNS 记录（CNAME/TXT，以控制台当前说明为准）。
3. 在 Pages 项目 Custom domains 绑定该域名并等待证书生效。
4. 不要在本仓库流程里代购或付款域名。

## 许可

- 代码：MIT（见 `LICENSE`）。
- 站点展示内容：摘录 + 译文 + 摘要，**版权归原作者**；本站仅作公开归档索引。

## 移除请求

原作者或权利人如需移除某条摘录，请联系站点维护者并提供原文链接与说明，我们会尽快处理。
