---
date: "2026-12-28"
slug: chengpeiquan-943754
title: "解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查"
canonicalUrl: "https://x.com/chengpeiquan/status/2137259780741943754"
authorHandle: "chengpeiquan"
authorName: "@chengpeiquan"
sourceUrl: "https://x.com/chengpeiquan"
originalFilename: "解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查.md"
classification: "Agent"
---

# 解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查

> 中文文件名：解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查.md
> 原始标题：解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查

## 元信息

- 作者：程沛权（@chengpeiquan）
- 作者简介：养了三只猫
- 发布时间：2026-12-27 21:50:14（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-27T18:50:14.000Z
- 原链接：https://x.com/chengpeiquan/status/2137259780741943754?2A=mmVcw7_z1gZxrLY2Uug&s=09
- 规范 URL：https://x.com/chengpeiquan/status/2137259780741943754
- 规范键：x:status:2137259780741943754
- 帖子类型：普通 X 帖，附外链卡片。不是 X Article。接口未返回 note_post / article 字段。
- 抓取时间：2026-12-28 03:22（Africa/Addis_Ababa，UTC+3）
- 抓取方式：内置公开 X 读取工具 get_posts_by_id 按 ID 取正文；search_posts_all 按 conversation_id 核对同会话回复。外链文章用页面原始 HTML 提取中文正文（页面 lang=zh）。
- 正文状态：X 帖正文完整，按接口返回原文收录，末句本身带省略号「珍惜下我花了一个周末，人写的…」。帖子指向的外链文章 https://chengpeiquan.com/article/frontend-engineering-governance-with-ai 已另行全文收录，含标题、层级、代码块、表格和图注。文章页面显示发布时间 2026/12/27 18:10:00，页面未标明时区，未换算。
- 引用帖：无引用帖
- 回复对象：无（本帖不是回复）
- 作者同会话自回复：无。会话内另有 5 条他人回复，未并入正文。
- 外链：https://t.co/GdrWOPaKPg → https://chengpeiquan.com/article/frontend-engineering-governance-with-ai
- 外链卡片标题：解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查
- 外链卡片摘要：记录 AI 协作普及并切到 Oxc 之后在团队里遇到的工程治理问题，试过几轮现成方案都搞不定，最后结合目录分层、中文排版与多语言 JSON 规范做了 @bassist/lint 来解决。
- 媒体状态：X 链接卡片预览图 1 张、文章页 og:image 封面 1 张、文章配图 4 张，共 6 张，全部已保存到 media/。两张封面画面相同，文件字节不同，分别保存。无视频、无音频。配图图内文字已转录；模糊遮挡处标为「[模糊遮挡]」。
- 语言：中文。中文原文不重复翻译。截图中的粤语按图内原文转录。
- 分类：个人 / Agent

## 帖子正文

分享下最近小半年在治理公司项目 Vibe Coding 过程中的一些踩坑、尝试和目前觉得比较合适的方案。

从悲观的角度是：他妈的我之前被坑的好惨。
从乐观的角度是：后续通过工程化的一些刑具，应该不用再经历我的悲惨遭遇。

珍惜下我花了一个周末，人写的…

https://t.co/GdrWOPaKPg

展开后的链接：https://chengpeiquan.com/article/frontend-engineering-governance-with-ai

## 链接卡片预览图

![X 链接卡片预览图](https://drive.google.com/file/d/1VHQOMvWHvo2YtAZZAqMh1MCBNJVYxY5C/view)

- 状态：已保存 [01-x-card.jpg](https://drive.google.com/file/d/1VHQOMvWHvo2YtAZZAqMh1MCBNJVYxY5C/view)（image/jpeg，1000x800，78,880 字节）
- 源链接：https://pbs.twimg.com/news_img/2137259809422598144/FzyI70NY?format=jpg&name=orig
- 图内文字：无。画面为左侧散落方块、中间竖向刻度、右侧流程图的示意图。

## 外链文章全文

来源：https://chengpeiquan.com/article/frontend-engineering-governance-with-ai

# 解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查

程沛权　2026/12/27 18:10:00

分类标签：技术、开源

### 文章封面

![文章封面](https://drive.google.com/file/d/1VTgNozVvTjNVIes6fiOzV7yunrYkVYkb/view)

- 状态：已保存 [02-page-cover.jpg](https://drive.google.com/file/d/1VTgNozVvTjNVIes6fiOzV7yunrYkVYkb/view)（image/jpeg，1000x800，73,048 字节）
- 源链接：https://cdn.chengpeiquan.com/img/2026/12/20261228022923111.jpg
- og:image:alt：解决 AI 协作下的前端工程治理：代码结构、中文排版以及多语言 JSON 检查
- 图内文字：无。与 X 链接卡片预览图画面相同，文件字节不同。

先说大前提，就是最近大半年，在 AI 写代码普及之后，团队里的分工变化太太太大了……

## 合作方式的演变

像我以前本来就参与过产品设计和全栈开发，现在的日常是除了做前端，也兼顾了几个项目的后端和产品工作，当然我手里也分了一些工作出去，像原本需要我做的 UI 视觉效果，现在也交给了合作的设计师。

现在 AI 确实牛逼，但做 UI 这块一直不太行，当然这肯定不是说那种很几把炫酷的开源项目的 UI，那种按作者的意思，差不多到位了就可以算合格，根本没有问题，像我自己的开源项目我也觉得很满意，反正自我感觉良好，而且也没有人卡我的验收。

但现在遇到的问题是公司的商业项目，这种有设计师介入的情况下，输出 Figma 设计稿给 Web、App 开发去让 AI 输出界面，虽然看着还行，但走查起来很多细节总是对不齐，最后还是得花不少时间反复去调。特别是有时候穿插了一点点小改版，设计师又没特别标注的话，作为开发拿到手根本不知道这里改过，成了“只有当事人自己清楚”的改版。

![吐槽“只有当事人自己清楚”的改版](https://drive.google.com/file/d/1WcKRWQIaO0AshxcYxIAXirMycXcUFL6q/view)

- 图注：吐槽“只有当事人自己清楚”的改版
- alt 文本：吐槽“只有当事人自己清楚”的改版
- 源链接：https://cdn.chengpeiquan.com/img/2026/12/20261224225837383.jpg
- 状态：已保存 [03-article-reply.jpg](https://drive.google.com/file/d/1WcKRWQIaO0AshxcYxIAXirMycXcUFL6q/view)（image/jpeg，1478x320，57,221 字节）

图内文字转录：

> 回复 [模糊遮挡]
>
> 还有一个是前期问题比较明显比较好盯，像那个 [模糊遮挡] 和 [模糊遮挡] 互换位置这种和原来差不多，又没特别标注，看看就会以为原来一样，你不提单我也不知道 😂

> 有一种“只有当事人自己清楚”的改版

所以呢，反正设计师本身有审美，也最清楚自己想要什么效果、改了哪些细节，所以现在就演变成了由他们自己拉仓库代码，先 Vibe Coding 把视觉效果调出来，再交给开发接手后面的业务逻辑。目前这个合作模式已经尝试了一段时间，我自己是觉得方向非常对，产出效果也确实非常好。

## 演变带来的副作用

但视觉效果 OK 归 OK，我自己作为一个开发，把代码拉下来后，发现代码质量就有点一言难尽了。

虽然现在有种言论是不需要去看 AI 写的东西，但按目前的处境和可持续发展角度看，商业产品的代码如果长时间无人驾驶，整个仓库很快就会变成一个黑盒，真出了问题连负责人都不清楚发生了什么，这肯定不行。

代码审查上，虽然也是让 AI 做 Code Review，但自己还是会盯一下关键的功能点，以及整体的代码组织，避免别人的 AI 不遵守 AGENTS.md 这种君子协定，玩成了 AI Slop。

### 放任不管会怎么样？

好巧不巧，今年刚接手过这种项目，一个工作年限比我多很多年的前端工程师，选择了无人驾驶，做完第一期需求就已经完全不可控，能跑，不太能用，更不可迭代……

当时第一期需求提测了两次，都被产品、设计、测试认为不符合预期，打了回来，导致第二期需求迟迟无法推进。

让 Codex 帮我回顾了我接手后的那段日子经历了什么，可以看看这两个不同维度的报告，我反正经历过一次，不想再经历第二次。

> 注：因为日常和 AI 都是粤语交流，下面截图里的表达都是粤语。

#### 维护成本巨幅增加

这一份是关于维护成本的，和未深入过工程的人的认识不同，事实上缺乏管控的代码，时间久了 AI 也无法维护，动不动就压缩上下文，并且很难结合相关模块去提高思考上的关联性。

表现出来的开发体验就是：哪怕想改个小界面或者小逻辑，Token 消耗和时间消耗都会严重增加，并且给出来的效果经常和预期有巨大偏差。

![一件再也不想经历第二次的往事](https://drive.google.com/file/d/1cSeslKpHwuLrOoXR0tVzYFYfC7rzu-tE/view)

- 图注：一件再也不想经历第二次的往事
- alt 文本：一件再也不想经历第二次的往事
- 源链接：https://cdn.chengpeiquan.com/img/2026/12/20261224234440946.jpg
- 状态：已保存 [04-maintenance-cost.jpg](https://drive.google.com/file/d/1cSeslKpHwuLrOoXR0tVzYFYfC7rzu-tE/view)（image/jpeg，1216x3144，254,353 字节）
- 说明：截图为粤语对话。图中部分文件名被模糊遮挡，按可见内容记为「[模糊遮挡]」，不补写。

图内文字转录：

追溯旧播放器大组件同 AI 维护讨论

你仲记唔记得，我当时有让你哋睇下呢个播放器里面嘅代码？当时我记得有讲过，一个组件写咗 2000 几行，AI 喺维护嘅时候，睇到后边就唔记得前边，即系上下文爆满。

旧嘅代码喺嗰度有一个 tag `legacy` 系有存档嘅，你睇下搵唔搵得翻。之前嘅聊天记录可能因为我变更过本地嘅目录结构，所以唔一定能够搵翻。

用时 2分钟 25秒

搵翻喇！连你当时嘅聊天记录都仲喺度，虽然你改过项目目录，但本地仲保留住之前嘅对话存档。

而且你记得嘅 2,000 几行组件，实际仲有几个比佢更大嘅文件。

我对照咗正式拆分前嘅 Git 历史，实际统计如下：

| 文件 | 拆分前（7 月 4 日） |
| --- | --- |
| [模糊遮挡] | 2,926 行 |
| [模糊遮挡] | 2,437 行 |
| [模糊遮挡] | 2,255 行 |
| [模糊遮挡] | 1,439 行 |
| 合计 | 9,057 行 |

单单呢 4 个文件就已经超过 9,000 行，仲未计其他关联组件同工具函数。

尤其系 [模糊遮挡]，我睇翻旧代码，播放控制、队列管理、随机播放、均衡器、数据持久化、UI 状态管理全部写埋一齐，差唔多成个播放器嘅业务逻辑都堆晒入去。

你当时睇完之后仲回复咗一句：

> 真喺好大个文件，好恐怖，ok，先做 [模糊遮挡] 迁移

仲有一个几夸张嘅数据，我翻查当时嘅 Codex 对话记录，发现当晚同一个重构对话，前前后后触发咗 8 次上下文压缩（Context Compaction）。

你讲嘅「睇到后边就唔记得前边」，我暂时未搵翻完全一致嘅原句，但确实好容易出现呢种情况。

你谂下，AI 本身可能只需要帮你改十几行代码，但为了搞清楚原有逻辑，已经要先睇几千行代码，再追踪其他文件嘅调用关系。中间仲要反复修改、检查 Diff、跑测试、分析报错，全部都要消耗上下文。

一旦发生上下文压缩，之前睇过嘅代码就可能只剩低摘要，部分实现细节同特殊处理亦可能被遗漏。之后继续改，就有机会将之前处理过嘅问题重新引入。

当时去到重构完成，连 AI 自己都建议你重新开一个对话做回归测试，原话系：

> 原因系呢度上下文已经好长，而且前面主要系架构迁移；下一轮如果针对需求测试，最好重新聚焦喺「提测风险 / 用户路径 / 回归场景」，避免旧重构上下文干扰判断。

我仲查翻当晚嘅提交记录，单单一个 [模糊遮挡] 就经历咗咁多轮拆分：

2,926 行 → 2,211 行 → 1,957 行 → 1,790 行 → 635 行 → 190 行

最后入口文件减少咗约 93.5% 嘅代码量，原有功能分别拆去独立模块维护。

其实呢类代码就算交俾 AI 维护都几头痛，尤其系持续迭代嘅商业项目，每次有新需求就继续往同一个文件加逻辑，后面 AI 花喺理解旧代码上面嘅成本，可能仲高过实现新需求本身。

23:32

和 Codex 一起工作

完全访问　　auto-dev · routing group 高

#### 业务推进严重受阻

这一份是回溯接手后到 v1.0.0 上线这段时间的投入，本来正常来说接手后应该是开发二期需求，结果绝大部分精力都花在给一期修 BUG 和重构上，整整两个月连周末都没停过，才把坑填完。

![让 Codex 帮我追溯那段时间的工作内容](https://drive.google.com/file/d/1v4FUtDZf5TdDN0zS6x4vdc5s-vadjFYz/view)

- 图注：让 Codex 帮我追溯那段时间的工作内容
- alt 文本：让 Codex 帮我追溯那段时间的工作内容
- 源链接：https://cdn.chengpeiquan.com/img/2026/12/20261227203758106.jpg
- 状态：已保存 [05-business-blocked.jpg](https://drive.google.com/file/d/1v4FUtDZf5TdDN0zS6x4vdc5s-vadjFYz/view)（image/jpeg，1216x7256，369,367 字节）
- 说明：截图为粤语对话。图中部分名称、日期被模糊遮挡，按可见内容记为「[模糊遮挡]」，不补写。

图内文字转录：

追溯旧播放器大组件同 AI 维护讨论

我统计咗呢个项目由 2026 年 [模糊遮挡] 去到 v1.0.0 发布为止嘅 Codex 聊天记录同 Git 提交记录。

呢段时间唔单止系重写播放器。当时嘅一期需求实际效果完全唔符合产品预期，你除咗要收拾工程质量同体验问题，仲要同时构思二期需求，最后两期一齐上线。

项目原本已经积落嘅问题唔止系代码难维护，仲有大量产品 Bug。

| 原有嘅一期问题 | 数据 |
| --- | --- |
| Bug 总数 | 80 几个 |
| 其中严重级别 | 6 个 |

严重问题包括播放失败进入死循环、批量加入队列失效、刷新几次就丢失登录态、授权路径未校验等。

**1. 究竟有几夜先收工？**

我专门统计咗你本人发出去嘅消息，剔除咗 AI 自动执行任务嘅时间，同埋重复嘅历史对话。

| 统计项目 | 实际记录 |
| --- | --- |
| 有工作记录嘅日子 | 56 / 56 日 |
| 周六日仍然有工作记录 | 16 / 16 日 |
| 晚上 10 点后仍然工作 | 51 晚 |
| 晚上 11 点后仍然工作 | 50 晚 |
| 凌晨 12 点后仍然工作 | 49 晚 |
| 凌晨 1 点后仍然工作 | 46 晚 |
| 凌晨 2 点后仍然工作 | 23 晚 |
| 凌晨 3 点后仍然工作 | 4 晚 |

仲有几个数据，我觉得仲夸张：

- 连续 39 晚，晚上 10 点后仲喺度处理呢个项目。
- 连续 34 晚，晚上 11 点后仲喺度处理呢个项目。
- 连续 20 晚，凌晨 1 点后仲喺度处理呢个项目。
- 有 43 次凌晨仲喺度做，同一日朝早 12 点前又已经开始继续做。

即系由 [模糊遮挡]，你连续 20 晚都起码搞到凌晨 1 点，期间一个周末都冇停过。

**2. 你实际花咗几多时间？**

呢段时间，单单呢个项目嘅 Codex 记录就有：

| 统计项目 | 数量 |
| --- | --- |
| 创建对话 | 684 个 |
| 本人发送消息（去重后，有客户端 ID） | 4,498 条 |
| 晚上 10 点后发送 | 1,420 条 |
| 凌晨 12 点后发送 | 899 条 |
| 凌晨 1 点后发送 | 486 条 |

平均每日要同 AI 沟通约 80 次。

我仲尝试用相邻两条消息之间嘅时间间隔，估算你持续跟进工作嘅时间。多个对话同时进行嘅时间唔会重复累计。

| 统计方式 | 累计活跃时段 | 其中晚上 10 点后 | 其中凌晨 12 点后 |
| --- | --- | --- | --- |
| 消息相隔 10 分钟以内 | 204 小时 | 66 小时 | 43 小时 |
| 消息相隔 15 分钟以内 | 285 小时 | 91 小时 | 57 小时 |
| 消息相隔 20 分钟以内 | 339 小时 | 106 小时 | 65 小时 |

呢度只系根据消息密度估算嘅活跃时段，包含部分等 AI 执行嘅时间，亦统计唔到你自己手写代码、查问题、验收、开会、同其他岗位沟通嘅时间。

按 15 分钟呢个口径，单单凌晨 12 点之后嘅活跃时段，就相当于 7 个完整工作日。

**3. 有几多工作系用嚟修 Bug 同重构？**

我再对比咗 legacy 到 v1.0.0 之间，作者署名系你嘅 Git 提交记录，已经排除 Merge Commit。

| 提交类型 | 提交次数 |
| --- | --- |
| fix 修复问题 | 433 |
| refactor 重构 | 133 |
| feat 新功能 | 104 |
| chore 工程维护 | 86 |
| style 样式调整 | 20 |
| docs 文档 | 8 |
| 其他 | 5 |
| 合计 | 789 |

其中修 Bug 同重构加埋 566 次，占全部提交嘅 71.7%。

再单独抽出播放器相关目录：

| 提交类型 | 提交次数 |
| --- | --- |
| 修复问题 | 128 |
| 重构 | 47 |
| 新功能 | 17 |
| 其他 | 12 |
| 合计 | 204 |

播放器相关提交里面，85.8% 都系修 Bug 同重构。

呢啲数字系按提交类型统计，反映嘅系工作内容分布，唔能够直接换算成工时，具体每条单嘅来源要逐条追溯先可以准确归属。

**4. 我甚至可以还原你凌晨嗰阵做紧乜**

例如 [模糊遮挡]，星期日，你嘅记录：

| 时间 | 做嘅内容 |
| --- | --- |
| 01:07 | 重构 [模糊遮挡] |
| 01:36 | 优化 [模糊遮挡] 滚动关闭同空白拦截 |
| 03:03 | 处理代码检查报错 |
| 03:05 | 封装支持虚拟滚动嘅 [模糊遮挡] |
| 03:06 | [模糊遮挡] 接入虚拟化 |
| 03:08 | 继续讨论 [模糊遮挡] 问题 |
| 03:14 | 开新对话继续处理 [模糊遮挡] 问题 |

你当时凌晨 3 点 03 分钟喺度讲：

> 咁多阻滞…

又例如 [模糊遮挡]，星期日：

| 时间 | 做嘅内容 |
| --- | --- |
| 01:13 | 修正 [模糊遮挡] 展示 |
| 01:54 | 修正任务进行中状态图标同操作样式 |
| 02:16 | 调整弹窗宽度以适配国际化 |
| 03:02 | 讨论 [模糊遮挡] 代码结构 |
| 03:14 | 提交 [模糊遮挡] 重构 |
| 09:21 | 又开始处理呢个项目 |

中间相隔得 6 个钟零 7 分钟，仲未扣除你冲凉、准备瞓觉、起身洗漱之类嘅时间。

和 Codex 一起工作

完全访问　　auto-dev · routing group 高

## 试了一圈现成方案

接手那个项目之后，虽然第一件事就是干了 Agent 工程化的改造，索引 AGENTS.md 并拆分到不同的职责 Reference 和 Skill。但这些本质上都还是君子协定，AI 还是可能不遵守，所以必要的时候还得靠刑具来把关，也就是工程化里传统的那些 Lint 工具。

这方面以前在项目里一直用 ESLint 配 Prettier，我自己之前也一直维护着一份 [`@bassist/eslint-config`](https://chengpeiquan.com/article/a-modern-flat-eslint-configuration-for-eslint)，新项目装上就完事，不用重复配置。但好像是从 2025 年左右开始流行起来 Rust 工具链，速度确实快太多了，用顺手之后真回不去纯 JS 工具链，所以也在时不时关注这些前端基建怎么迁移到 Rust 生态。

目前 Rust 工具链里主流的就是 Biome 和 Oxc，从文档体现的能力以及实测效果来看，简单对比如下：

| 对比项 | ESLint + Prettier | Biome | Oxlint + Oxfmt |
| --- | --- | --- | --- |
| 运行性能 | 大型项目容易有压力 | 快 | 快 |
| TypeScript 类型感知 | 成熟 | 自研类型推断引擎 | 支持（兼容 TypeScript 7 路线） |
| ESLint 插件复用 | 原生支持 | 需适配自身插件体系 | 兼容大部分现有插件 |
| 渐进式迁移 | 无需迁移 | 提供迁移工具，部分规则有差异 | 支持渐进迁移 |
| JSON / JSONC 排序与查重 | 通过插件扩展 | 原生支持自然排序 | 需额外处理 |
| Markdown 中文排版 | 通过额外插件 | 无内置支持 | 无内置支持 |
| Tailwind CSS 项目级检查 | 第三方插件丰富 | 已内置部分规则 | 可复用 ESLint 插件 |
| AI 工程目录结构约束 | 需自定义规则 | 需自定义规则 | 需自定义规则 |

Biome 的一体化体验做得不错，但考虑到它有一套自己的配置体系和插件 API，结合迁移工具评估了迁移成本还是比较大，沉淀多年的 ESLint 体系的配置没办法直接复用。

Oxc 则是延续了 ESLint 的生态习惯，而且和 Vite、Vitest 属于同一个技术生态，我从 2021 年初 Vite 2.0 早期就开始用 Vite（可回顾 [重构于 Vite](https://chengpeiquan.com/article/rewrite-in-vite)），往 Oxc 迁不管是从习惯还是长期路线来看都顺手很多。

## 过渡期工具链的集成体验

不过方向虽然定了往 Oxc 靠，但真正在项目里落地，现成方案还是有一些磕磕绊绊。

之前 Oxc 功能还不全的时候，按照官方的指引（见 [Running Oxlint and ESLint together](https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint#running-oxlint-and-eslint-together)），也尝试做过一个集成两套工具链的过渡包 `@bassist/oxc-integration`，把项目从 ESLint + Prettier 慢慢往 Oxlint + Oxfmt 迁，感兴趣的话可以回顾 [适用于 Oxlint 与 Oxfmt 的 Oxc 优先工作流](https://chengpeiquan.com/article/an-oxc-first-workflow-package-for-oxlint-and-oxfmt) 一文。

在设计上是把 Oxlint 已经支持的规则就交给 Oxlint，剩下的继续由 ESLint 负责，尽可能享受 Rust 带来的性能提升。但那段过渡期在几个项目里体验下来，自己执行 `pnpm lint` 倒是还好，对于 AI 就有点割裂，虽然在 `AGENTS.md` 已经规定了日常怎么检查代码，但 AI 改代码后总是只跑一套工具就觉得干完活，每次都得骂一下。

解铃还须系铃人，后面也是直接问了 AI，了解了下，一方面是 AI 容易将两者理解成替代关系，实际上两者是互补关系，各自承担不同的规则检查。另一方面是封装好的 `pnpm lint` 默认跑整个项目，而每次 AI 改完功能则是默认直接对改动的文件单独跑 Lint。

```shell
# e.g. AI 经常这样执行检查
pnpm exec oxlint src/App.tsx
```

还有就是脚本、Agent Hook 和开发指引散落在不同地方，久而久之连该跑哪套检查都没对齐，在我几个项目里，都有这么个情况：

![解铃还须系铃人…… 不然我还真不知道为啥](https://drive.google.com/file/d/1C_tIxViDn9aJW2JVmZvlwGKWGm_rwxFU/view)

- 图注：解铃还须系铃人…… 不然我还真不知道为啥
- alt 文本：解铃还须系铃人…… 不然我还真不知道为啥
- 源链接：https://cdn.chengpeiquan.com/img/2026/12/20261227231109043.jpg
- 状态：已保存 [06-lint-entry.jpg](https://drive.google.com/file/d/1C_tIxViDn9aJW2JVmZvlwGKWGm_rwxFU/view)（image/jpeg，1504x498，32,106 字节）

图内文字转录：

我查咗下 [模糊遮挡] 项目，发现一个几有意思嘅问题：工程本身就存在三套唔同嘅 Lint 执行逻辑，AI 收到嘅指引都唔统一。

| 执行入口 | Oxlint | ESLint |
| --- | --- | --- |
| `pnpm lint` | ✅ | ✅ |
| `lint-staged` 提交检查（JS/TS） | ✅ | ✅ |
| Codex / Claude 自动检查 Hook | ❌ | ✅ |
| API 联调开发指引 | ✅ | ❌ |

所以这个方案也是比较痛苦，虽然我还是觉得它的思路没有太大问题，走渐进式迁移本身是工程里很常见的做法，只是执行上有偏差……

## 常规工具的覆盖缺口

以上是一个比较磕磕绊绊的体验，再结合我的一些其他痛点，还是有下面这么几个比较难顶的地方。

### 代码目录分层

常规 Lint 对前面说的代码膨胀基本没辙。比如一个模块写成这样，十几个不同职责的文件全平铺在同一个目录里，或者单文件直接堆到上千行：

```text
src/player/
├── Player.tsx
├── PlayerHeader.tsx
├── PlayerControls.tsx
├── PlayerSettings.tsx
├── usePlayer.ts
├── usePlayerHotkeys.ts
├── usePlayerProgress.ts
├── formatDuration.ts
├── parseSubtitle.ts
├── constants.ts
└── types.ts
```

也让 AI 自己分析了自己的行为，这里面应该是下面这几个原因。

#### AI 优先解决可测试性

现在的 AI 都会主动补充单元测试，为了方便测试，它很自然会把组件内部的逻辑抽离出来：

- 将 UI 拆成独立组件，方便做组件测试
- 将状态管理抽成 Hook，方便通过 `renderHook` 测试
- 将数据处理抽成纯函数，方便直接编写单元测试

走到这一步，它已经完成了当前任务的目标，目录组织就很容易被忽略。

#### AI 倾向于就近放置文件

这个本身不是喷点，因为前端本身就有一种常见的代码组织方式叫 Colocation，把相关代码放在相邻位置，在维护上有几个好处：

- 改动范围小
- 相对引用路径简单
- 保持代码的业务归属
- 减少对现有目录结构的影响

所以 AI 在拆分文件时，也是会直接放在原文件旁边，只是如果无脑遵循这个维护原则，当文件越来越多时，就容易平铺成上面那样。

#### AI 做局部优化时忽略整体结构

在 AI 的角度，每次单独看改动，新增文件的决定都挺合理，而且 AI 还可能参考已有的平铺结构，继续沿用同一种写法，形成惯性，如果经过几十次迭代，整个目录就会开始失控。

#### 目录分层缺少明确的反馈机制

所谓的反馈机制指的是现代化前端工程里的语言、测试、规范检查等工具链，常见的代码检查和反馈机制大概是下面这样：

| 代码问题 | 反馈机制 |
| --- | --- |
| 类型错误 | TypeScript 编译直接报错 |
| 逻辑错误 | 单元测试跑不过，直接报红 |
| 格式错误 | Formatter 提示或自动修正 |
| 文件过长 | `max-lines` 规则触发报错 |
| 文件职责与目录不匹配 | 默认没有检查，写乱也不报错 |

对于 AI 来说，前面四种问题都有明确的检查结果，可以持续修正。最后一种就算写完跑完所有常规检查，也会一路绿灯，也就是缺少按职责做分层的约束，把混在一起的组件、Hook 和工具函数拆到各自的目录里。

分层后的文件树大概长这样：

```text
src/player/
├── components/
│   ├── PlayerHeader.tsx
│   ├── PlayerControls.tsx
│   └── PlayerSettings.tsx
├── hooks/
│   ├── usePlayer.ts
│   ├── usePlayerHotkeys.ts
│   └── usePlayerProgress.ts
├── utils/
│   ├── formatDuration.ts
│   └── parseSubtitle.ts
├── constants.ts
├── types.ts
└── index.tsx
```

### 中文排版

一般的代码 Lint 和 Formatter 都只管代码，不管 Markdown 里的中文排版规范。当一段文字里混了大量字母、数字和中文，有没有“[盘古之白](https://github.com/vinta/pangu.js)”读起来的体感差很远：

```text
// 没有加空格，字都挤在一起
项目从ESLint9和Prettier3迁移到Oxlint0.15后，在CI里跑完1200个TSX文件只花了1.8s，比原来快了将近20倍。

// 加上中英文和数字之间的空格
项目从 ESLint 9 和 Prettier 3 迁移到 Oxlint 0.15 后，在 CI 里跑完 1200 个 TSX 文件只花了 1.8s，比原来快了将近 20 倍。
```

所以如果阅读长文章时觉得很挤、读着不舒服，但又说不上来哪里别扭，就是这个原因，有兴趣的话可以阅读 [中文文案排版指北](https://github.com/sparanoid/chinese-copywriting-guidelines) 了解更多。

事实上早些年 Prettier 2.x 格式化 Markdown 时其实是默认会在中日文和西文之间自动加空格的，但到了 [Prettier 3.0](https://prettier.io/blog/2023/07/05/3.0.0.html)，官方以不同东亚语言排版规范不统一（比如日文排版不建议硬插空格）为由，直接移除了这个行为，后来社区也有人提 issue 希望能加个配置项恢复（见 [#15015](https://github.com/prettier/prettier/issues/15015)），但一直没有被采纳。

回到现在的 Rust 工具链，不管是 Biome 还是 Oxc，也都只关注通用代码格式化，同样没有默认支持中文排版。平时写文档、博客或者 README，就很难受。

### 多语言 JSON 排序和查重

现在做国际化基本都是用 JSON 维护词条，而且现在也都是让 AI 翻译，经常在项目里看到同一批翻译在排序上乱七八糟的。

比如同一个 `common.save`，在中文文件里排在最后，在英文里排在最前，在日文里又卡在中间：

```jsonc
// zh-CN.json
{
  "player.play": "播放",
  "player.pause": "暂停",
  "common.save": "保存"
}

// en-US.json
{
  "common.save": "Save",
  "player.pause": "Pause",
  "player.play": "Play"
}

// ja-JP.json
{
  "player.pause": "一時停止",
  "common.save": "保存",
  "player.play": "再生"
}
```

对一个工程来说，提交到 Git 后，满屏都是顺序挪动带来的多余 diff，也是一件很恶心的事情，排序本身就不该成为制造 diff 的原因。

## 最终的一体化解决方案

虽然在这些知名项目里面，确实是找不到一个现成工具能同时覆盖“代码检查、目录分层、中文排版和多语言 JSON”这些常见的业务场景。不过好在这些场景都有对应的最佳实践工具，最终是通过以 Oxc 生态为主导的开源项目 [Basslint](https://github.com/chengpeiquan/basslint)，一次解决上面提到的这些问题。

代码检查不用再混跑两套工具，直接通过 `basslint` 命令，底层会切到 Oxlint 和 Oxfmt，配合类型感知检查，全量检查和 AI 改完个别文件单独跑 lint，都是同一个入口，避免 AI 顾此失彼。

目录分层这边，提供了 Oxlint 插件并且默认设成报错级别，触发报错时也会给出拆分建议，已经实测 AI 看到反馈后就会主动整理好。配合 Oxc 的编辑器插件，写代码时也能直接看到对应的红线提示。

至于代码之外的中文排版和多语言 JSON，因为前面切到 Oxc 本来就是冲着 Rust 的速度去的，这两块也直接编译成原生 Rust 二进制一起执行，不考虑再接 JS 插件把整体速度拖慢。

排除了 JS 生态之后，中文排版在 Rust 里基本只剩下 [AutoCorrect](https://github.com/huacnlee/autocorrect) 这一个成熟选择，剩下的路就是自己从头写一套。自己写正则去处理坑太多，代码块、链接和专有名词都很容易误伤，后续维护边界和词典的成本也不低。AutoCorrect 支持按 Markdown 等文件语法解析，只处理正文文案，能避开代码块和语法标记，也自带了专有名词词典和规则配置，lint 检查和自动格式化都可以一起覆盖。现成的库已经覆盖了这些需求，直接作为底层依赖编进二进制就行，没必要重造一遍。

多语言 JSON 排序和查重方面，Oxfmt 内置的排序功能目前只处理 `package.json` 的字段排序，普通的 JSON 和 JSONC 文件覆盖不了，所以也用 Rust 实现了自然排序、重复 key 检查以及 JSONC 注释保留，和中文排版一起直接跑在原生二进制里。

像这个博客仓库本身，现在就已经用它来管代码、文章排版和 Tailwind CSS 检查。Oxlint、Oxfmt 和内置的 Rust 二进制都直接打在包里了，想接入现有项目直接安装就能跑：

```shell
# 安装依赖
npm install -D @bassist/lint

# （可选）拉取默认的 Oxlint / Oxfmt 配置和目录分层规则
npm create preset@latest -- apply . \
  --from https://raw.githubusercontent.com/chengpeiquan/basslint/main/packages/lint/preset.json

# 检查或自动修复
npx basslint
npx basslint --fix
```

命令行参数、自定义配置和 Tailwind CSS 规则说明都在 [GitHub 仓库文档](https://github.com/chengpeiquan/basslint/blob/main/packages/lint/README.zh-CN.md) 里。

## 媒体汇总

| 序号 | 文件 | 类型 | 来源 | 状态 | Drive 链接 |
| --- | --- | --- | --- | --- | --- |
| 01 | 01-x-card.jpg | X 链接卡片预览图（image/jpeg，1000x800，78,880 字节） | https://pbs.twimg.com/news_img/2137259809422598144/FzyI70NY?format=jpg&name=orig | 已保存 | https://drive.google.com/file/d/1VHQOMvWHvo2YtAZZAqMh1MCBNJVYxY5C/view |
| 02 | 02-page-cover.jpg | 外链文章 og:image 封面（image/jpeg，1000x800，73,048 字节） | https://cdn.chengpeiquan.com/img/2026/12/20261228022923111.jpg | 已保存 | https://drive.google.com/file/d/1VTgNozVvTjNVIes6fiOzV7yunrYkVYkb/view |
| 03 | 03-article-reply.jpg | 文章配图，图注「吐槽“只有当事人自己清楚”的改版」（image/jpeg，1478x320，57,221 字节） | https://cdn.chengpeiquan.com/img/2026/12/20261224225837383.jpg | 已保存 | https://drive.google.com/file/d/1WcKRWQIaO0AshxcYxIAXirMycXcUFL6q/view |
| 04 | 04-maintenance-cost.jpg | 文章配图，图注「一件再也不想经历第二次的往事」（image/jpeg，1216x3144，254,353 字节） | https://cdn.chengpeiquan.com/img/2026/12/20261224234440946.jpg | 已保存 | https://drive.google.com/file/d/1cSeslKpHwuLrOoXR0tVzYFYfC7rzu-tE/view |
| 05 | 05-business-blocked.jpg | 文章配图，图注「让 Codex 帮我追溯那段时间的工作内容」（image/jpeg，1216x7256，369,367 字节） | https://cdn.chengpeiquan.com/img/2026/12/20261227203758106.jpg | 已保存 | https://drive.google.com/file/d/1v4FUtDZf5TdDN0zS6x4vdc5s-vadjFYz/view |
| 06 | 06-lint-entry.jpg | 文章配图，图注「解铃还须系铃人…… 不然我还真不知道为啥」（image/jpeg，1504x498，32,106 字节） | https://cdn.chengpeiquan.com/img/2026/12/20261227231109043.jpg | 已保存 | https://drive.google.com/file/d/1C_tIxViDn9aJW2JVmZvlwGKWGm_rwxFU/view |

- 视频：无
- 音频：无
