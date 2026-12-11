# 采集缺口备忘（DIGEST → 站点）

对照附件样本 DIGEST、本仓已导入刊、以及生产站 `https://news.magiczone.fun`。标签：

- **源侧采集**：早报 DIGEST 里就没有（或只有标题/卡片/「未抓」声明）
- **导入截断**：旧转换脚本把句子切坏或误拿了层标题
- **故意摘录**：概览只保留 2–3 句，全文应在 fulltexts

本仓导入脚本能消费 DIGEST 里已有的清洗双语，不能代替早报去爬 X。日更路径与交接约定见 [`README.md`](README.md)（网站是唯一公开出口；本仓不建 Cron、不发邮件）。

## 1. 导入截断：`gpt-6.2-sol` 在句点处被切开

- 例：Theo 2026-12-05，https://x.com/theo/status/2128958902129832313
- 旧 `convert_digests.py` 样本 collection 把摘录写成 `Be careful using gpt-6.`（把型号 `gpt-6.2-sol` 的 `.` 当成句号）。
- 生产站已手改回完整 2 句。DIGEST 后层原文是完整的，**不是源侧缺失**。
- 根因：**导入截断**（按 `.` 分句，未排除 `数字.数字`）。
- 修复：本流水线的分句跳过版本号里的点；回归时用该条 DIGEST 看摘录是否仍含 `gpt-6.2-sol`。

同类：Sergii 周文选旧导入用了层标题 `Top 21 AI/Agentic articles of the week (49).` 当摘录；DIGEST 短帖确实只有卡片，X Article 正文在 sidecar `E3-sermakarevich-weekly.md`。生产站后来改用文中 MemRSI 段。卡片当摘录 = **源侧**（sidecar 未随 DIGEST 提供）+ 旧导入不会去读 article plain_text。

## 2. 源侧：X Article 全文放在未随包提供的 sidecar

- 例：2026-12-08 Sergii「决策模型」，https://x.com/sermakarevich/status/2129969313083797951
- DIGEST 写明英文全文 69,792 字符在 `E1-sermakarevich-decision-models.md`；后层只摘了 Quick grasp / 各 Level。
- 附件 handoff **没有**这份 sidecar。站点最多导入 DIGEST 里已译的章节。
- 根因：**源侧采集**（全文在机器人附件，不在 DIGEST.md）。
- 本仓能做的：若 sidecar 与 DIGEST 放在同一目录且含双语，会并入 fulltext；**不会**为 7 万字符英文机翻，也不会去拉 X Article。
- 需要早报机器人：把双语全文内联进后层，或把 sidecar 一起交给导入目录。

## 3. 源侧：卡片/摘要帖 + 未抓的二级文章页

- 例 A：Hamel 2026-12-08 Quail，https://x.com/HamelHusain/status/2130003658280751454  
  DIGEST 有 note_tweet 全文和图上的 4.7× / $0.07，但写明 `fsdatalab.github.io/blog/ai-extract` **未抓**。数字只存在于配图转写。根因：**源侧**（二级文章未采集）。本仓可下载 DIGEST 里写明的可下载图 URL（`pbs.twimg.com` 或带图扩展名的站点 CDN）；**默认不抓**该博客。若以后要补，应让机器人抓正文，或由维护者显式提供译文，而不是改生产 Cron。
- 例 B：Simon 2026-11-24 datasette-charts，https://x.com/simonw/status/2125007029442114041  
  推文链到 `simonwillison.net/2026/Nov/23/datasette-charts/`。生产 fulltext 只有这一条推文。`simonwillison.net` 不在固定站点名单里。根因：**源侧**（早报只采 X 正文）+ **名单边界**。本仓不应把任意外链博文默认抓进来。
- 例 C：Antigravity 2026-12-05 云端能力串，主帖完整，续帖「Learn more」指向 `antigravity.google/docs/remote-agents/`，DIGEST 标明文档页未抓。概览要点里的「链到 ，该文档页未抓」来自源侧，不是导入丢链接。

## 转帖 / 引用

- 名单外被引帖（如 Hamel 2026-12-08 短帖「引用的名单外帖未抓」、poteto 所引 `@build`）按设计不升格成独立条目，也不把别人的正文并进摘录。
- 作者自己的 note_tweet / 作者续帖：DIGEST 有双语就写入 fulltext（与现网 Antigravity 线程一致）。
- 被截断的 Dex 规则 6–9 开头半句：DIGEST 已用更正帖补全，属源侧修复，导入应保留补全后的正文。

## 故意摘录 vs 漏内容

概览短，详情页才是全文，这是产品规则，不是 bug。若详情页仍然只有一句，先看 DIGEST 后层是否也只有一句（短帖本身如此，如部分 Simon / Theo），再看是否 sidecar/外链没给。
