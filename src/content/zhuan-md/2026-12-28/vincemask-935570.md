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
lang: "zh"
---

用 Claude Code 或 Codex 开发时，可以在 Prompt 末尾加上这段话：

在实现需求的过程中，记录所有我没有明确要求、由你自行决定的架构、设计和交互方案。任务完成后，列出这些决策、选择的理由，以及考虑过的其他方案。

AI 写出来的代码难以维护，很多时候是因为它擅自做了太多决策。

比如原本只需要改一个按钮，它顺手封装了一个组件，又加了一层状态管理。这些改动可能都能正常运行，但会给后续维护增加成本。

把这些决策显式记录下来，Review 代码时就知道哪些改动值得保留，哪些复杂度可以直接删掉。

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

- 链接：https://x.com/LDT0545/status/2137018844363268520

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

- 链接：https://x.com/PengAgent/status/2137516289920798894

@vincemask 这招好，最怕它顺手多封装一层，回头自己都看不懂为啥这么写

### 回复 2

- 链接：https://x.com/WickCue/status/2137535035423023325

@vincemask 这个清单还有个好处：下次改需求时，不用通读代码猜它当时为什么这么选。再让它标一下哪些决策容易改、哪些一改就牵一发动全身，维护时先看哪儿就很清楚了。
