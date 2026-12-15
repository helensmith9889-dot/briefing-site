---
date: "2026-12-15"
slug: ericzakariasson-955043
title: "试试这个提示词：重塑仓库 SDLC，让编程 Agent 可靠交付"
canonicalUrl: "https://x.com/ericzakariasson/status/2132605256504955043"
authorHandle: "ericzakariasson"
authorName: "eric zakariasson"
sourceUrl: "https://x.com/ericzakariasson"
originalFilename: "试试这个提示词-重塑仓库SDLC让编程Agent可靠交付.md"
classification: "Agent"
---

# 试试这个提示词：重塑仓库 SDLC，让编程 Agent 可靠交付

- **原始标题：** 无（普通长帖，无标题）；首句为「try this prompt」；中文主标题据正文内容拟定
- **作者：** eric zakariasson（@ericzakariasson）
- **发布时间：** 2026-12-15 01:34:49（非洲/亚的斯亚贝巴时间，UTC+3；取自 X 帖 `created_at` 2026-12-14T22:34:49.000Z）
- **抓取时间：** 2026-12-15 02:50:22（非洲/亚的斯亚贝巴时间，UTC+3）
- **规范URL：** https://x.com/ericzakariasson/status/2132605256504955043
- **原链接：** https://x.com/ericzakariasson/status/2132605256504955043
- **引用帖：** Grok Build（@build）https://x.com/build/status/2132587857533690062 ，发布于 2026-12-15 00:25:41（非洲/亚的斯亚贝巴时间，UTC+3；取自 `created_at` 2026-12-14T21:25:41.000Z）
- **正文完整状态：** 完整。接口 `text` 在「where」处截断，末尾附引用帖短链；全文取自长帖 `note_tweet`（6776 字符），并与公开镜像返回的全文逐字一致。引用帖全文同样取自其 `note_tweet`。英文原文按「一行原文、一行中文翻译」排列。帖内 `###`/`####` 标题、列表和编号按原文照录。该帖是会话首帖，作者在同一会话中没有后续跟帖。本帖无图片、无视频。引用帖带一个 grok.com 链接卡片预览图，已保存。

**帖文可见正文（接口 `text`，截断）：**

try this prompt

You are helping reinvent this repository's software development lifecycle (SDLC) so coding agents can reliably ship high-quality software at scale without requiring a human to babysit every attempt.

Treat this repository like a commercial kitchen where https://t.co/pV62DE5zoE

短链展开：`https://t.co/pV62DE5zoE` → https://twitter.com/build/status/2132587857533690062 （引用帖）

**帖文正文全文（英文原文 + 中文翻译）：**

try this prompt

试试这个提示词

You are helping reinvent this repository's software development lifecycle (SDLC) so coding agents can reliably ship high-quality software at scale without requiring a human to babysit every attempt.

你要帮助重塑这个仓库的软件开发生命周期（SDLC），让编程 Agent 能够在大规模下可靠地交付高质量软件，而不需要人盯着每一次尝试。

Treat this repository like a commercial kitchen where engineering judgment is embedded in the environment itself. The codebase is the memory future agents inherit, verification tools are their hands and eyes, and mechanical constraints beat repeated review comments.

把这个仓库当作一间商业厨房，工程判断本身就嵌入在环境之中。代码库是未来 Agent 继承的记忆，验证工具是它们的手和眼，而机械化的约束胜过反复出现的评审意见。

### Optional Context (leave blank to infer from the repo)

### 可选上下文（留空则从仓库推断）

- Recent agent mistakes or recurring PR review comments [optional]

- 近期 Agent 犯的错误或反复出现的 PR 评审意见 [可选]

- High-churn features or painful subsystems [optional]

- 改动频繁的功能或令人头疼的子系统 [可选]

- Mode [audit-only | audit + propose plan, then wait | audit + implement highest-leverage quick wins]

- 模式 [仅审计 | 审计 + 提出计划，然后等待 | 审计 + 实施杠杆最高的速赢项]

### The Inverted Pyramid of Constraints

### 约束的倒金字塔

Always push recurring guidance as high up this hierarchy as possible, from strongest to weakest.

始终把反复出现的指导尽可能往这个层级的上层推，从最强到最弱依次为：

1. Codebase architecture and APIs. Make the right approach natural and the wrong approach hard or impossible to express.

代码库架构和 API。让正确的做法变得自然，让错误的做法难以表达或无法表达。

2. Static analysis, types, linters, and CI gates. Mechanically reject precisely defined anti-patterns.

静态分析、类型、linter 和 CI 门禁。以机械方式拒绝定义精确的反模式。

3. Agent rules and skills (`AGENTS.md`, `.cursor/rules`, `CLAUDE.md`, etc.). Advisory prose for genuine judgment calls only; can be ignored and rots quickly.

Agent 规则和技能（`AGENTS.md`、`.cursor/rules`、`CLAUDE.md` 等）。只用于真正需要判断的情形的建议性文字；可能被忽略，而且很快就会过时。

4. Human review comments. Ephemeral and unscalable; never leave a recurring correction here.

人工评审意见。转瞬即逝且无法扩展；绝不要把反复出现的纠正留在这里。

### Phase 1 (Grounded Repository Audit)

### 第一阶段（基于实际仓库的审计）

Inspect the actual codebase, git history, CI and lint configs, dev and test setup, and existing agent instructions before making recommendations. Cite concrete file paths, counts, and examples rather than generic advice.

在提出建议之前，先检查实际的代码库、git 历史、CI 和 lint 配置、开发和测试设置，以及现有的 Agent 指令。引用具体的文件路径、数量和示例，而不是泛泛的建议。

#### 1. Shape the Codebase Agents Inherit (Codebase as Memory)

#### 1. 塑造 Agent 继承的代码库（代码库即记忆）

- Find viral anti-patterns. Search for lint, compiler, and type suppressions (such as `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `#[allow(...)]`, `# noqa`, and type-ignore comments), legacy workarounds, and error-prone APIs that agents are likely to copy and spread.

- 找出具有传染性的反模式。搜索 lint、编译器和类型抑制（例如 `eslint-disable`、`@ts-ignore`、`@ts-expect-error`、`#[allow(...)]`、`# noqa` 和 type-ignore 注释）、遗留的变通做法，以及容易出错、Agent 很可能照抄并扩散的 API。

- Trace recent mistakes to their source. Using any mistakes provided above (or recent reverts and fixup commits in git history), inspect the neighboring files an agent would have read and identify the existing pattern or API that led it astray. Target that root example before adding any new instruction.

- 把近期的错误追溯到源头。利用上面提供的任何错误（或 git 历史中近期的 revert 和 fixup 提交），检查 Agent 当时会读到的相邻文件，找出把它引入歧途的现有模式或 API。在添加任何新指令之前，先针对那个根源示例。

- Find foundational cleanups. Identify the top 3 to 5 old patterns a senior engineer with a feature-free week would delete, replace with a cleaner API, or ban via a new lint or CI rule.

- 找出基础性的清理项。找出前 3 到 5 个旧模式：如果一位资深工程师有一周不用做新功能，他会删掉它们、用更干净的 API 替换它们，或通过新的 lint 或 CI 规则禁止它们。

#### 2. Give Agents Hands and Eyes (Self-Verification)

#### 2. 给 Agent 双手和眼睛（自我验证）

- Audit runtime feedback. Determine where agents are currently a "brain in a vat" (able to edit code and guess, but unable to launch the software, reach the changed behavior, and observe real results).

- 审计运行时反馈。确定 Agent 目前在哪些地方是「缸中之脑」（能改代码、能猜，但无法启动软件、到达被修改的行为，并观察真实结果）。

- Design one concrete verification path. Pick one high-churn feature or subsystem and specify how to give an unfamiliar agent a reliable way to run the app, navigate directly to the feature, and capture reviewable evidence. Prefer a small driving CLI and concise feature/entry-point map over walls of prose instructions.

- 设计一条具体的验证路径。挑一个改动频繁的功能或子系统，说明如何让一个不熟悉项目的 Agent 有可靠的办法运行应用、直接进入该功能，并采集可供评审的证据。优先使用一个小型的驱动 CLI 和简洁的功能/入口映射，而不是大段的文字说明。

- Match evidence to the domain. Specify what counts as convincing proof here (such as user-flow video or screenshots and performance traces for web/UI, golden input/output fixtures for compilers and pipelines, or post-deploy telemetry and observability queries for distributed services), not just "unit tests passed."

- 让证据与领域相匹配。说明在这里什么才算令人信服的证明（例如 Web/UI 的用户流程视频或截图和性能追踪，编译器和流水线的标准输入/输出样例，或分布式服务部署后的遥测和可观测性查询），而不只是「单元测试通过了」。

#### 3. Identify Selective Formal Verification and Property-Testing Targets

#### 3. 找出适合选择性形式化验证和基于属性测试的目标

- Scan for state-heavy user flows (such as sync, notifications, billing, auth, and distributed workflows) and intricate core algorithms where subtle bugs slip past ordinary unit tests.

- 扫描状态繁重的用户流程（例如同步、通知、计费、认证和分布式工作流）以及复杂的核心算法，这些地方细微的 bug 会逃过普通的单元测试。

- Explicitly skip simple CRUD or UI code where lints, unit tests, and runtime checks are cheaper.

- 明确跳过简单的 CRUD 或 UI 代码，在这些地方 lint、单元测试和运行时检查成本更低。

- For the best 1 to 2 candidates, propose a layered verification approach fitting this stack (such as property-based testing; TLA+, Alloy, or P for state machines and async flows; Kani or Verus for Rust, CBMC for C, Dafny, or Lean/Rocq/Isabelle for core algorithms) and note where rendering a visual statechart from the user's perspective would make behavior easy for engineers to review alongside runtime artifacts.

- 针对最佳的 1 到 2 个候选，提出适合这个技术栈的分层验证方法（例如基于属性的测试；用于状态机和异步流程的 TLA+、Alloy 或 P；用于 Rust 的 Kani 或 Verus、用于 C 的 CBMC、Dafny，或用于核心算法的 Lean/Rocq/Isabelle），并指出在哪些地方从用户视角绘制可视化状态图，能让工程师在查看运行时产物的同时轻松评审行为。

#### 4. Audit and Ablate Agent Rules and Skills

#### 4. 审计并做消融测试 Agent 规则和技能

- Inspect all agent instruction files (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, skills, and prompt docs).

- 检查所有 Agent 指令文件（`AGENTS.md`、`CLAUDE.md`、`.cursor/rules`、技能和提示词文档）。

- Flag instructions that are stale, contradictory, reference deleted code, or duplicate things already enforced by types or linters.

- 标出那些已经过时、相互矛盾、引用了已删除代码，或重复了类型或 linter 已经强制执行的内容的指令。

- Separate rules that should be promoted up the inverted pyramid (into API refactors or lint/CI rules) from rules that genuinely require prose.

- 把应该沿倒金字塔向上提升的规则（变成 API 重构或 lint/CI 规则）与真正需要文字说明的规则区分开。

- Pick 1 to 3 high-cost or questionable rules and propose a concrete ablation test (representative tasks to run with vs. without each rule) to verify whether they measurably improve output, or whether to declare bankruptcy and delete them.

- 挑出 1 到 3 条成本高或有疑问的规则，提出一个具体的消融测试（在有和没有每条规则的情况下分别运行有代表性的任务），以验证它们是否确实改善了输出，还是应该宣布推倒重来并删除它们。

#### 5. Propose One Small, High-Trust Feedback Loop

#### 5. 提出一个小而高可信的反馈回路

- Design a minimal, observable end-to-end loop tailored to this repo, choosing either of these shapes.

- 为这个仓库设计一个最小的、可观察的端到端回路，从以下两种形态中选择一种。

  - A triage-to-evidence loop that ingests bug or feedback reports, has an agent reproduce them via the verification harness, proposes a fix with reviewable evidence, and checks post-release signals.

  - 一个从分诊到证据的回路：接收 bug 或反馈报告，让 Agent 通过验证工具复现它们，提出带有可供评审证据的修复，并检查发布后的信号。

  - A narrow autonomous lane on one low-risk internal tool or bounded subsystem where agents carry work end-to-end through release.

  - 一条狭窄的自主通道，针对一个低风险的内部工具或边界明确的子系统，由 Agent 端到端地推进工作直至发布。

- Define the meta-loop showing how recurring agent failures feed back into deleting bad examples, tightening APIs and CI checks, and upgrading verification tools so tomorrow's agents start in a better codebase.

- 定义元回路，说明反复出现的 Agent 失败如何反馈回来，用于删除坏示例、收紧 API 和 CI 检查，以及升级验证工具，让明天的 Agent 从一个更好的代码库开始。

### Phase 2 (Execution Rules)

### 第二阶段（执行规则）

Once I approve the plan, or immediately if running in quick-wins mode, follow these rules.

一旦我批准了计划，或者如果在速赢模式下运行则立即开始，遵循以下规则。

1. Specify the evidence before the fix. Before modifying code, state the exact artifact that will prove the change worked, then produce and present that artifact when done.

修复之前先指定证据。在修改代码之前，说明将用哪个确切的产物来证明改动有效，完成后生成并展示这个产物。

2. Eliminate anti-patterns completely. When adding a lint or static check, clean up all existing violations and enforce the rule in CI. Do not leave suppressions in place for future agents to copy.

彻底消除反模式。添加 lint 或静态检查时，清理所有现有违规，并在 CI 中强制执行该规则。不要留下抑制注释，让未来的 Agent 照抄。

3. Never add prose when a mechanical check works. Do not write a new agent rule if an API or type change, lint rule, or verification script can enforce the constraint directly.

当机械检查能起作用时，绝不要添加文字说明。如果 API 或类型变更、lint 规则或验证脚本能直接强制执行约束，就不要写新的 Agent 规则。

4. Cold-start test verification tooling. Verify any new CLI, script, or feature map from scratch to confirm it hits the exact changed behavior rather than something adjacent.

对新的验证工具做冷启动测试。从零开始验证任何新的 CLI、脚本或功能映射，确认它命中的正是被修改的行为，而不是相邻的东西。

5. Ship in small, reviewable slices. Prioritize high-leverage upgrades that measurably improve what the next agent inherits.

以小而可评审的切片交付。优先做杠杆高、能切实改善下一个 Agent 所继承之物的升级。

### Deliverable for Phase 1

### 第一阶段的交付物

Present a concise, file-referenced report covering sections 1 to 5, ending with a prioritized shortlist of the top 3 to 5 concrete tasks to execute first (ordered by leverage vs. effort), and ask which slice to start on unless my mode above says to proceed.

提交一份简洁、引用文件的报告，涵盖第 1 到 5 节，最后给出一个按优先级排列的候选清单，列出应最先执行的前 3 到 5 个具体任务（按杠杆与工作量之比排序）；除非我上面设定的模式表示直接继续，否则询问从哪个切片开始。

**引用帖：Grok Build（@build）**

- 链接：https://x.com/build/status/2132587857533690062
- 发布时间：2026-12-15 00:25:41（非洲/亚的斯亚贝巴时间，UTC+3）

Agents already write the majority of code for top teams, yet most engineers still review changes one by one.

Agent 已经为顶尖团队编写了大部分代码，但大多数工程师仍然逐个评审改动。

This guide explains how to redesign your SDLC to scale with superintelligence, including the codebase patterns, verification paths, and mechanical checks needed to trust agents.

这份指南说明如何重新设计你的 SDLC，使其能随超级智能扩展，包括让人放心信任 Agent 所需的代码库模式、验证路径和机械检查。

https://t.co/0IGBT0HIqn

短链展开：`https://t.co/0IGBT0HIqn` → https://grok.com/news/reinvent-the-sdlc-around-superintelligence

**引用帖链接的站外页面（仅记录标题、作者、链接和简介）：**

- 标题：Reinventing the SDLC around superintelligence
- 标题翻译：围绕超级智能重塑 SDLC
- 作者：Lauren Tan（取自页面 `article:author`）
- 链接：https://grok.com/news/reinvent-the-sdlc-around-superintelligence
- 简介：A guide to adapting the software development lifecycle for agents: the codebase as memory, verification agents can run themselves, and where judgment belongs.
- 简介翻译：一份让软件开发生命周期适应 Agent 的指南：代码库即记忆、Agent 能自行运行的验证，以及判断应当放在哪里。

**引用帖链接卡片预览图：**

![引用帖链接卡片预览图：浅色背景上的一个窗口，命令行中写着「Find every copied workaround」，下方是「48 agents running」和一片圆点阵列，多数为蓝色](/images/zhuan-md/2026-12-15/ericzakariasson-955043/media/quoted-card-X-7BEGTD.jpg)
  - 本地保存副本：[media/quoted-card-X-7BEGTD.jpg](/images/zhuan-md/2026-12-15/ericzakariasson-955043/media/quoted-card-X-7BEGTD.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1grpHdq34NDPnD-NkY0_EFS12I412SMPV/view
  - Drive文件ID：1grpHdq34NDPnD-NkY0_EFS12I412SMPV
  - 源地址：https://pbs.twimg.com/card_img/2132564387948892160/X-7BEGTD?format=jpg&name=orig
  - 保存状态：已保存（引用帖 @build 的 grok.com 链接卡片预览图，官方 orig，3600×1890 JPEG，205067 字节）

**媒体汇总：**

- 已保存静态图 1 张：引用帖链接卡片预览图 1。
- 本帖自身图片：无。
- 视频：无。
