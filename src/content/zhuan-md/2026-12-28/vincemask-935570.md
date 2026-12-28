---
date: "2026-12-28"
slug: vincemask-935570
title: "让 AI 记录未明确要求的架构、设计和交互决策"
canonicalUrl: "https://x.com/vincemask/status/2137511338863935570"
authorHandle: "vincemask"
authorName: "@vincemask"
sourceUrl: "https://x.com/vincemask"
originalFilename: "让AI记录未明确要求的架构设计和交互决策.md"
classification: "Agent"
---

# 让 AI 记录未明确要求的架构、设计和交互决策

> 中文文件名：让AI记录未明确要求的架构设计和交互决策.md
> 原始标题：无（普通 X 长帖，接口未返回标题）。首句原文：用 Claude Code 或 Codex 开发时，可以在 Prompt 末尾加上这段话：

## 元信息

- 作者：Vince 聊开发（@vincemask）
- 作者简介：

  AI Coding · Agent 工作流 · 工程实践｜Claude Code & Grok Bot 重度用户｜分享 CC 稳定使用指南

  AI 编程 · Agent 工作流 · 工程实践｜Claude Code 与 Grok Bot 重度用户｜分享 CC 稳定使用指南

- 发布时间：2026-12-28 14:29:50（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-28T11:29:50.000Z
- 原链接：https://x.com/vincemask/status/2137511338863935570?Ki=g84x9FA6DgLhcmkmJFQ&s=09
- 规范 URL：https://x.com/vincemask/status/2137511338863935570
- 规范键：x:status:2137511338863935570
- 帖子类型：普通 X 长帖（note_tweet 全文），引用 @LDT0545 的英文帖子。不是 X Article，无外链文章。
- 抓取时间：2026-12-28 18:44（Africa/Addis_Ababa，UTC+3）
- 抓取方式：内置公开 X 读取工具 get_posts_by_id 按 ID 取正文（note_tweet.text）和引用帖；get_posts_by_ids 复核引用帖全文；search_posts_all 按 conversation_id 翻页检索同会话回复。
- 正文状态：完整。长帖全文按接口 note_tweet.text 收录，未截断。接口短文本 text 只含前两段，未采用。引用帖全文另行收录。
- 引用帖：Tobi（@LDT0545）https://x.com/LDT0545/status/2137018844363268520 ，英文，全文见下文。帖内短链 https://t.co/vOID2SMr9J 展开为 https://twitter.com/LDT0545/status/2137018844363268520
- 回复对象：无（本帖不是回复）
- 作者同会话自回复：无。按 conversation_id 翻页检索（第 2 页结果为 0），作者本人只出现原帖；其余 2 条回复来自其他账号，未并入正文，附于文末。
- 媒体状态：本帖、引用帖及同会话回复均无图片、视频或音频（接口未返回任何媒体）。
- 语言：中文。中文原文不重复翻译。正文中的英文产品名和术语保留在原句中，并在段落后按“一行原文 + 一行中文翻译”补出译名。引用帖为英文，按一行原文一行中文翻译排列。
- 分类：个人 / Agent

## 帖子正文

用 Claude Code 或 Codex 开发时，可以在 Prompt 末尾加上这段话：

在实现需求的过程中，记录所有我没有明确要求、由你自行决定的架构、设计和交互方案。任务完成后，列出这些决策、选择的理由，以及考虑过的其他方案。

AI 写出来的代码难以维护，很多时候是因为它擅自做了太多决策。

比如原本只需要改一个按钮，它顺手封装了一个组件，又加了一层状态管理。这些改动可能都能正常运行，但会给后续维护增加成本。

把这些决策显式记录下来，Review 代码时就知道哪些改动值得保留，哪些复杂度可以直接删掉。

帖内引用链接：https://t.co/vOID2SMr9J （展开为 https://twitter.com/LDT0545/status/2137018844363268520）

### 正文中的英文名称与术语

- Claude Code

  Anthropic 推出的命令行 AI 编程工具（名称保留原文）

- Codex

  OpenAI 的 AI 编程工具（名称保留原文）

- Prompt

  提示词

- Review

  审查、评审

## 引用帖

- 作者：Tobi（@LDT0545）
- 发布时间：2026-12-27 05:52:51（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-27T02:52:51.000Z
- 链接：https://x.com/LDT0545/status/2137018844363268520
- 语言：英文
- 媒体：无

> i'm begging you to add this one line to your claude code and codex prompts.
>
> 我求你在你的 Claude Code 和 Codex 提示词里加上这一句话。
>
> most ai slop doesn't come from broken code. it comes from the agent making silent design decisions you never asked for.
>
> 大多数 AI 垃圾产出并不是来自坏掉的代码，而是来自智能体悄悄做出了你从未要求的设计决策。
>
> paste this at the end of your next prompt:
>
> 把这段贴在你下一条提示词的末尾：
>
> "while you implement this, keep a running list of every taste, architecture, or UX decision that wasn't in my prompt. show me the list at the end with the other options you considered."
>
> “在你实现这个的过程中，持续记录每一项不在我提示词里的品味、架构或 UX 决策。结束时把这份清单给我，并附上你为每一项考虑过的其他选项。”
>
> you'll catch weird abstractions and bloated UI before they ever touch a PR.
>
> 这样你就能在那些奇怪的抽象和臃肿的 UI 进入 PR 之前发现它们。

## 附注：同会话其他账号的回复（未并入正文）

### 回复 1

- 作者：Evan（@PengAgent）
- 发布时间：2026-12-28 14:49:31（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-28T11:49:31.000Z
- 链接：https://x.com/PengAgent/status/2137516289920798894

@vincemask 这招好，最怕它顺手多封装一层，回头自己都看不懂为啥这么写

### 回复 2

- 作者：WickCue｜每日AI工作流（@WickCue）
- 发布时间：2026-12-28 16:04:00（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-28T13:04:00.000Z
- 链接：https://x.com/WickCue/status/2137535035423023325

@vincemask 这个清单还有个好处：下次改需求时，不用通读代码猜它当时为什么这么选。再让它标一下哪些决策容易改、哪些一改就牵一发动全身，维护时先看哪儿就很清楚了。

## 媒体汇总

| 序号 | 文件 | 类型 | 来源 | 状态 | Drive 链接 |
| --- | --- | --- | --- | --- | --- |
| — | — | 无 | — | 本帖无图片、视频或音频 | — |

- 图片：无
- 视频：无
- 音频：无
