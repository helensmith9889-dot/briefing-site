# 导入流水线

把「X 早报」与「链接转 MD」写入本仓公开归档。早报**不再靠邮件交付**；**网站是唯一公开出口**。

## 上游结构化 JSON（现行交接格式）

`X 早报` 与 `链接转 MD` 请按下面的 JSON 交文件。机器可读 schema：[`schema/article.v1.json`](schema/article.v1.json)。样例：[`samples/structured/`](samples/structured/)。

### 每个条目一份 JSON

公共字段（两套流水线共用）：

| 字段 | 规则 |
| --- | --- |
| `canonicalUrl` | 必填，合法 `http://` / `https://` 原文链接。站点详情页只渲染这一条。 |
| `lang` | 必填。原文语言，如 `"en"` `"ja"` `"zh"`。原文已是中文时必须 `"zh"`，且 `translation` 一律 `null`（禁止把中文再译一遍）。 |
| `blocks` | 必填、有序。只允许下面的 `type`。缺原文、缺合法 `canonicalUrl`、或非中文缺译文时导入**硬失败**，不会静默丢掉段落。 |

每个 block：

| `type` | 必填字段 | 说明 |
| --- | --- | --- |
| `paragraph` | `original`, `translation` | 一段正文。`lang` 为 `"zh"` 时 `translation` 必须是 `null`。 |
| `heading` | `original`, `translation`, `level` (`2`/`3`/`4`) | 文章标题，不是归档元数据。 |
| `quote` | `original`, `translation` | 原帖引用。 |
| `list` | `items[]`（每项 `original` + `translation`）, `ordered` | 列表。 |
| `code` | `original`, `lang`（围栏语言，可空） | 代码。`translation` 可为 `null`。 |
| `image` | `src` | 原帖配图路径或 URL。不要写图注。 |
| `thread_break` | （无正文） | 作者续帖分隔。 |

**禁止写入：** 目录/大纲、来源/作者/日期/版权栏、核心要点、图注、媒体汇总/媒体清单/素材清单/媒体表/配图清单、他人回复备忘、嵌套 frontmatter、Drive 浏览页链接。

### 落点（drop-in）

```
import/drop-in/x-digest/YYYY-MM-DD/<slug>.json     # X 早报
import/drop-in/zhuan-md/YYYY-MM-DD/<slug>.json     # 链接转 MD
```

- 早报 JSON 可另含：`date`、`theme`、`excerpt`、`excerptZh`、`summary`、`images`、`sourceId`（可选；不要为了上架把名单外作者写进 `src/lib/sources.ts`）。
- 转 MD JSON 另含：`date`、`title`、`authorHandle`、`authorName`、`sourceUrl`。`date`/`slug`/`title` 决定 URL，不要事后改。

```bash
pnpm import:digest -- import/drop-in/x-digest/2026-12-29
pnpm import:zhuan-md -- --date 2026-12-29 import/drop-in/zhuan-md/2026-12-29
pnpm validate   # 构建闸门，pnpm build / CI 会跑
```

过渡期仍接受旧 `DIGEST.md` 与旧「链接转 MD」目录（含 `manifest.json`）。新条目请改交 JSON。

---

# DIGEST 导入流水线（遗留 Markdown）

把「X 早报」写出的 `DIGEST.md` 转成本站公开归档。早报**不再靠邮件交付**；**网站是唯一公开出口**。

- `src/content/briefs/YYYY-MM-DD.md`（概览：2–3 句清洗原文 + 中文 + 要点 + 配图）
- `src/content/fulltexts/<slug>.json`（清洗全文逐段对照，供 `/d/YYYY-MM-DD/<slug>/`）
- `public/images/briefs/YYYY-MM-DD/`（仅当 DIGEST 里已经写了图片 URL）

## 日更路径（网站交付）

固定顺序。本仓**不建 Cron**；日更靠下面的命令 + 推 `main`。Cloudflare Pages 沿用现有生产配置，本仓不改 Pages / DNS。

1. X 早报产出当天 `DIGEST.md`
2. 本仓 `pnpm import:digest -- <DIGEST路径>`
3. `pnpm build` 自检
4. commit / push `main`
5. Cloudflare Pages 自动构建
6. 公开站：https://news.magiczone.fun

导入并构建后，当天页面顶部会自动带上「今天应该关注什么」。

本仓不爬 X、不发邮件、不造空日。没有 DIGEST 的日子不写刊。

## 与 X 早报的交接约定

### 输入文件

- 当天 `DIGEST.md`。
- 若有 sidecar（如 `E*-*.md`），必须与 DIGEST **同目录**，且 DIGEST 正文点名该文件名。脚本才会并入 fulltext。

### 推荐落点

文档约定，**非强制路径**。仓库外任意目录均可，例如：

- `digests/YYYY-MM-DD/DIGEST.md`
- `x-digest-YYYY-MM-DD/DIGEST.md`

**不**依赖箱子 `/workspace/...`。CLI 用参数传入路径，不假设早报机器人的工作目录。

### DIGEST 必须已含

- 清洗原文、对应中文、要点
- 有图则写可下载的图片 URL（如 `pbs.twimg.com`，或带 `.png`/`.jpg` 的站点 CDN）
- 全文双语优先内联后层；过长时用 sidecar 随包，且 DIGEST 点名文件名

### 本仓明确不做

- 不爬 X
- 不发邮件
- 不造空日
- 不建 Cron
- 不改 Cloudflare Pages / DNS 生产配置

## 命令

在本仓根目录：

```bash
pnpm import:digest -- /path/to/x-digest-2026-12-08/DIGEST.md
# 或目录（自动找 DIGEST.md / YYYY-MM-DD/DIGEST.md / x-digest-YYYY-MM-DD/DIGEST.md）
pnpm import:digest -- /path/to/digests --date 2026-12-08
pnpm import:digest -- /path/to/digests --from 2026-12-05 --to 2026-12-08
```

同一日期默认**幂等覆盖**该日 brief。过滤后 0 条可发布条目则不写空文件。

写完后本地自检：

```bash
pnpm build
```

然后 commit、push `main`。Pages 会按现有生产配置构建到 https://news.magiczone.fun。

演示样本：`import/samples/2026-12-08/DIGEST.md`。

```bash
pnpm import:digest -- import/samples/2026-12-08/DIGEST.md
```

常用开关：`--dry-run`（只报告不写盘）、`--no-images`、`--no-fulltext`、`--date YYYY-MM-DD`。

## 转 MD 日更路径（与早报分开）

把用户自己归档的「链接转 Markdown」接到公开站。按**归档当天**归入当天发布，不改写正文，不走早报固定源白名单。

早报例行（上面 1–6 步）不要改。云盘归档规则、邮件、YouTube 也不在本仓处理。

1. 解压当天已验证归档，得到 `zhuan-md-YYYY-MM-DD/`（内含 `manifest.json` 与每个条目的 Markdown + `media/`）
2. 本仓 `pnpm import:zhuan-md -- --date YYYY-MM-DD /path/to/zhuan-md-YYYY-MM-DD`
3. `pnpm build` 自检
4. commit / push（与早报相同的站点出口）

没有当天归档就不要跑、不要造空日、不要生成空的转 MD 区块。不要把更早日期一并补发。`--date` 必填，只写入这一天。manifest 里其他日期、没有 Markdown（仍在转换）、sha256 对不上的条目会跳过。

```bash
pnpm import:zhuan-md -- --date 2026-12-11 /path/to/zhuan-md-2026-12-11
pnpm import:zhuan-md -- --dry-run --date 2026-12-11 /path/to/zhuan-md-2026-12-11
```

写入：

- `src/content/zhuan-md/YYYY-MM-DD/<slug>.md`（原归档正文 + 站点用的 YAML）
- `public/images/zhuan-md/YYYY-MM-DD/<slug>/media/`（相对路径 `media/` 改写成 `/images/zhuan-md/...` 以便上线）

站点：`/d/YYYY-MM-DD` 在当天确有转 MD 时多一节；详情 `/d/YYYY-MM-DD/zhuan/<slug>`。该日早报刊保持不动。过滤后 0 篇则不写盘、不删已有该日转 MD。

## 仍缺、须 X 早报侧补齐的交接项

本仓脚本只消费 DIGEST / sidecar 里已经写好的清洗双语，补不了下面这些（详见 [`CAPTURE-QUALITY.md`](CAPTURE-QUALITY.md)）：

- **固定 DIGEST 落点 / 交接方式**：本仓只约定推荐目录名，不假定箱子路径；需要早报侧固定「DIGEST 放到哪、何时可导入」。
- **二级页与转帖正文写入 DIGEST**：外链博文、X Article、被引帖正文默认不抓；没有写入 DIGEST 的内容进不了站。
- **双语 sidecar 随包**：只有英文、没有对应中文的 sidecar 不会机翻进站。
- **图 URL 写入后层**：DIGEST 没写图片 URL 时不虚构、也不去 X 接口补媒体。

另外仍属早报侧范围：未写入 DIGEST 的名单外正文、视频画面与未转写截图里的字。已写入 DIGEST 的名单外条目本仓会导入。

## 名单与摘录

固定 27 源表（`src/lib/sources.ts`：X 17 + 站点 10）只用于来源索引，不决定 DIGEST 条目能不能上站。DIGEST 入选条目即使作者不在表里也会写入当天早报刊，热榜 / 破圈同样；不要为了上架把这些人加进源表。仍过滤并打印原因的是 YouTube、屏蔽 handle（如 `@Claude` / `@YouTube`）和屏蔽站点（如 claude.com、shopify.engineering）。转 MD 不走这条屏蔽名单。

概览摘录：优先取后层证据里的清洗原文前 2–3 句（不超过 900 字），丢掉 Learn more / t.co 导航。全文对照只进 `fulltexts`，不进概览。

配图：只下载 DIGEST 已给出的可下载图片 URL（`pbs.twimg.com`，或「图 URL / 图片」行里带图扩展名的地址，例如 Cloudinary），落库后可点回 canonical，版权仍归原作者。不限于 X 媒体。
