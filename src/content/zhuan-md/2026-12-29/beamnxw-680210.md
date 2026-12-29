---
date: "2026-12-29"
slug: beamnxw-680210
title: "用 GPT-6.3 Astra 构建自己的 AI 开发团队"
canonicalUrl: "https://x.com/beamnxw/status/2132619201038680210"
authorHandle: "beamnxw"
authorName: "@beamnxw"
sourceUrl: "https://x.com/beamnxw"
originalFilename: "用 GPT-6.3 Astra 构建自己的 AI 开发团队.md"
classification: "Agent"
lang: "en"
---

GPT-6.3 Astra Agent Engineering  
GPT-6.3 Astra 智能体工程

Build Your Own AI Development Team  
构建你自己的 AI 开发团队

GPT-6.3 Astra just turned solo builders into entire f*cking dev teams  
GPT-6.3 Astra 刚刚把单人开发者变成了一整支该死的开发团队

I'm BEGGING you paste this article into Codex and watch it set up the whole system for you... https://t.co/0afAjWzkGR  
我求你了，把这篇文章粘贴到 Codex 里，看着它为你搭建整套系统…… https://t.co/0afAjWzkGR

On December 11, OpenAI shipped GPT-6.3 Astra, and the workflow for building software with AI shifted into a completely different gear.  
12 月 11 日，OpenAI 发布了 GPT-6.3 Astra，使用 AI 构建软件的工作流程随之进入了完全不同的阶段。

OpenAI produced its own launch film directly out of the model, tripled usage limits on paid plans, and shipped a 1,050,000-token context window, native audio and video inspection, and a 24-hour Persistent mode inside Codex.  
OpenAI 直接用该模型制作了自己的发布影片，将付费套餐的用量上限提高到原来的三倍，并推出了 1,050,000 token 的上下文窗口、原生音视频检查功能，以及 Codex 内可持续运行 24 小时的 Persistent 模式。

Sam Altman opened launch night with an unusually blunt message:  
Sam Altman 用一段异常直白的话开启了发布之夜：

"GPT-6.3 Astra is here! Please forgive us for the last model. We are so back. Team really cooked."  
“GPT-6.3 Astra 来了！请原谅我们上一个模型。我们真的王者归来了。团队这次做得太棒了。”

90% people still open a blank chat window, paste old rules from previous models, and burn through their weekly quota in twenty minutes.  
仍有 90% 的人打开一个空白聊天窗口，粘贴以往模型的旧规则，然后在二十分钟内耗尽一周的配额。

When you wire Codex properly, GPT-6.3 Astra runs a focused 4-role development team directly inside your repository: an Architect that scopes milestones, a Builder that ships clean diffs, a UI Reviewer that checks live desktop and mobile screenshots in Chromium, and a QA Verifier that enforces every test gate before handoff.  
正确配置 Codex 后，GPT-6.3 Astra 会直接在你的代码仓库里运行一支分工明确、由 4 个角色组成的开发团队：架构师负责划定里程碑，构建者负责交付干净的代码变更，UI 审查员在 Chromium 中检查实际的桌面端和移动端截图，QA 验证员则在交付前严格执行每一道测试关卡。

You can set up the entire 7-file folder tonight in 15 minutes and launch your first overnight sprint before you go to sleep.  
今晚你只需 15 分钟就能搭建好整个由 7 个文件组成的文件夹，并在睡觉前启动第一次通宵冲刺。

Before we start, follow me for full video walkthroughs and weekly agent engineering playbooks:  
开始之前，欢迎关注我，获取完整视频演示和每周智能体工程实战指南：

YouTube: https://www.youtube.com/@beamnxw  
YouTube：https://www.youtube.com/@beamnxw

Substack: https://substack.com/@beamnxw  
Substack：https://substack.com/@beamnxw

Bookmark this article or paste the URL straight into Codex. Here is the 9-step course:  
收藏这篇文章，或直接把链接粘贴到 Codex 中。以下是这门分为 9 个步骤的课程：

Step 01: Update Codex and verify you are actually on gpt-6.3-astra  
步骤 01：更新 Codex，并确认你确实在使用 gpt-6.3-astra

Step 02: Set up 3-lane model routing so your limits last all week  
步骤 02：设置三条模型分流通道，让用量额度撑过一整周

Step 03: Write a lean AGENTS.md with OpenAI's 3 Codex rules  
步骤 03：使用 OpenAI 的 3 条 Codex 规则编写精简的 AGENTS.md

Step 04: Architect your 4-role AI development team  
步骤 04：设计你的四角色 AI 开发团队

Step 05: Run the 1-prompt auto-scaffold in 90 seconds  
步骤 05：用一条提示词在 90 秒内自动搭建项目框架

Step 06: Give your team Playwright eyes and visual self-checks  
步骤 06：通过 Playwright 赋予团队视觉能力和图像自检能力

Step 07: Launch your first overnight sprint in Persistent mode (∞)  
步骤 07：在 Persistent 模式（∞）下启动第一次通宵冲刺

Step 08: 3 copy-paste team missions for tonight  
步骤 08：今晚即可复制粘贴使用的 3 个团队任务

Step 09 (Bonus): Run your 24-hour team headless via the Responses API  
步骤 09（附加）：通过 Responses API 以无界面方式运行你的 24 小时团队

### Step 01: Update Your Stack and Switch to GPT-6.3 Astra  
### 步骤 01：更新你的技术栈并切换到 GPT-6.3 Astra

Before touching prompts or skills, verify you are running the new model. Old ChatGPT and Codex threads can stay pinned to gpt-6.2-astra.  
在修改提示词或技能之前，先确认你运行的是新模型。旧的 ChatGPT 和 Codex 会话可能仍固定使用 gpt-6.2-astra。

OpenAI Codex lead Thibault Sottiaux confirmed that paid plans (Plus, Pro, Business) launched with 3x higher usage limits compared to prior Astra models once you update the app or CLI.  
OpenAI Codex 负责人 Thibault Sottiaux 确认，发布时，更新应用或 CLI 后，付费套餐（Plus、Pro、Business）的用量上限是以往 Astra 模型的 3 倍。

Run these four checks:  
进行以下四项检查：

Update Codex CLI: Run npm i -g @openai/codex (0.177.1 or newer). See the openai/codex repo for Homebrew or source installs.  
更新 Codex CLI：运行 npm i -g @openai/codex（0.177.1 或更新版本）。如需通过 Homebrew 或源代码安装，请参阅 openai/codex 仓库。

Open a fresh thread: Confirm the picker shows GPT-6.3 Astra.  
打开一个新会话：确认模型选择器显示 GPT-6.3 Astra。

Check exact specs: Per the GPT-6.3 Astra model docs and launch post, gpt-6.3-astra has a 1,050,000-token context window (up to 922,000 input), 128,000 max output tokens, a May 18, 2026 knowledge cutoff, and native audio plus agentic video input.  
核对具体规格：根据 GPT-6.3 Astra 模型文档和发布公告，gpt-6.3-astra 具有 1,050,000 token 的上下文窗口（输入最多 922,000），最大输出为 128,000 token，知识截止日期为 2026 年 5 月 18 日，并支持原生音频以及智能体式视频输入。

Migrate existing projects: Run OpenAI's command from the migration guide:  
迁移现有项目：运行 OpenAI 迁移指南中的命令：

~~~~plaintext
$openai-docs migrate this project to gpt-6.3-astra
~~~~

    $openai-docs migrate this project to gpt-6.3-astra  
    $openai-docs 将此项目迁移到 gpt-6.3-astra

### Step 02: Route Your Team Across 3 Lanes So Your Limits Last  
### 步骤 02：将团队分配到 3 条通道，延长用量额度的使用时间

Running max reasoning effort on small edits drains your weekly quota fast. OpenAI's Model Selection Guide maps neatly to a 3-lane split:  
用最高推理强度处理小改动，会很快耗尽每周配额。OpenAI 的模型选择指南恰好可以对应为三条通道：

Lane 1: Fast Routine (gpt-6.2-sol) for formatting, boilerplate scripts, and small PR fixes.  
通道 1：快速常规任务（gpt-6.2-sol），用于格式化、样板脚本和小型 PR 修复。

Lane 2: Daily Driver (gpt-6.3-astra at medium) for multi-file features, debugging, UI builds, and reviews.  
通道 2：日常主力（gpt-6.3-astra，中等强度），用于多文件功能开发、调试、UI 构建和审查。

Lane 3: Overnight Sprints (gpt-6.3-astra Persistent ∞) for multi-hour migrations, large refactors, and full-app builds.  
通道 3：通宵冲刺（gpt-6.3-astra Persistent ∞），用于数小时的迁移、大规模重构和完整应用构建。

Launch-week receipts prove why medium effort works so well. @shownotover tested gpt-6.3-astra on the $20 Codex plan at medium effort and clocked 3.4 million tokens. @TokenGremlin built a playable 3D game in 50 minutes using 2% of the $200 Pro plan quota.  
发布周的实际记录证明了中等强度为什么效果这么好。@shownotover 在 20 美元的 Codex 套餐上以中等强度测试 gpt-6.3-astra，累计使用了 340 万 token。@TokenGremlin 在 50 分钟内构建了一款可玩的 3D 游戏，仅用了 200 美元 Pro 套餐配额的 2%。

Keep medium as your default. Save high, xhigh, max, and Persistent ∞ for scoped milestones backed by automated tests.  
将中等强度设为默认值。把 high、xhigh、max 和 Persistent ∞ 留给范围明确且有自动化测试支撑的里程碑。

### Step 03: Write a Lean AGENTS.md With OpenAI's 3 Official Codex Rules  
### 步骤 03：使用 OpenAI 官方的 3 条 Codex 规则编写精简的 AGENTS.md

If you copied a 400-line AGENTS.md from an older model, trim it down today.  
如果你从旧模型复制了一份 400 行的 AGENTS.md，今天就把它精简一下。

OpenAI engineer Eric Lim (@ericlim) shared four tips on launch day alongside the Prompting Best Practices and Rethinking skills and prompts for GPT-6 Astra:  
OpenAI 工程师 Eric Lim（@ericlim）在发布当天分享了四条建议，同时还发布了《提示词最佳实践》和《重新思考 GPT-6 Astra 的技能与提示词》：

Strip legacy instructions accumulated from older models while keeping architecture conventions and security boundaries.  
删除从旧模型积累下来的遗留指令，同时保留架构惯例和安全边界。

Focus on desired outcome, constraints, and acceptance criteria so Codex picks the implementation steps.  
专注于期望结果、约束条件和验收标准，让 Codex 自行选择实现步骤。

Encourage Astra to challenge assumptions, investigate failures, and test alternatives within scope.  
鼓励 Astra 在任务范围内质疑假设、调查失败原因并测试替代方案。

Start at medium effort and scale up only when complexity requires it.  
从中等强度开始，仅在复杂度需要时提高强度。

Per the ChatGPT AGENTS.md docs and agentsmd/agents.md, Codex merges instructions top-down up to 32 KiB: ~/.codex/AGENTS.md (global) -> `<repo-root>`/AGENTS.md -> nested subfolder AGENTS.md.  
根据 ChatGPT 的 AGENTS.md 文档和 agentsmd/agents.md，Codex 会自上而下合并最多 32 KiB 的指令：~/.codex/AGENTS.md（全局）-> `<仓库根目录>`/AGENTS.md -> 嵌套子文件夹中的 AGENTS.md。

Add the 3 exact rules from OpenAI's own Codex system prompt shared during launch week:  
加入发布周期间公开的、来自 OpenAI 自身 Codex 系统提示词的 3 条原始规则：

Drop this clean AGENTS.md template into your repo root:  
将这份简洁的 AGENTS.md 模板放入你的仓库根目录：

~~~~markdown
# Project AGENTS.md

## Stack & Commands

- Package manager: pnpm (never use npm or yarn)
- Dev server: pnpm dev
- Lint & typecheck: pnpm lint && pnpm typecheck
- Tests: pnpm test
- Build: pnpm build

## Team Execution Rules (OpenAI Codex Core)

1. On pushback: When the user challenges your work, evaluate the feedback on its merits. If your reasoning still holds, defend it. If you're unsure, investigate further. If you were wrong, acknowledge the specific mistake and correct it.
2. On blockers: If your chosen approach creates an obstacle causing you to stop or pause work, change your approach within the task scope and continue unless the user's instructions, an applicable policy, or a genuine technical dependency independently requires that condition.
3. On long runs: During ongoing work, aim to send a brief commentary update roughly every 60 seconds. Send the update at a natural time after the step you are working on. Then carry on with the task.

## Hard Boundaries

- Never read or print .env files, API keys, or credentials.
- Never run destructive database resets, force pushes, or external deploys without user confirmation.
- Stay inside repo scope. If an external call fails twice, log it in PROGRESS.md and use a testable mock.
- Leave lint, typecheck, and relevant tests green before handoff.
~~~~

    # Project AGENTS.md  
    # 项目 AGENTS.md

    ## Stack & Commands  
    ## 技术栈与命令

    - Package manager: pnpm (never use npm or yarn)  
    - 包管理器：pnpm（绝不要使用 npm 或 yarn）

    - Dev server: pnpm dev  
    - 开发服务器：pnpm dev

    - Lint & typecheck: pnpm lint && pnpm typecheck  
    - 代码检查与类型检查：pnpm lint && pnpm typecheck

    - Tests: pnpm test  
    - 测试：pnpm test

    - Build: pnpm build  
    - 构建：pnpm build

    ## Team Execution Rules (OpenAI Codex Core)  
    ## 团队执行规则（OpenAI Codex 核心规则）

    1. On pushback: When the user challenges your work, evaluate the feedback on its merits. If your reasoning still holds, defend it. If you're unsure, investigate further. If you were wrong, acknowledge the specific mistake and correct it.  
    1. 面对质疑：当用户对你的工作提出质疑时，根据反馈本身是否有道理来评估。如果你的推理仍然成立，就为其辩护。如果你不确定，就进一步调查。如果你错了，就承认具体错误并改正。

    2. On blockers: If your chosen approach creates an obstacle causing you to stop or pause work, change your approach within the task scope and continue unless the user's instructions, an applicable policy, or a genuine technical dependency independently requires that condition.  
    2. 面对阻碍：如果你选择的方法造成了阻碍，导致你停止或暂停工作，就在任务范围内改变方法并继续，除非用户的指示、适用的政策或真正的技术依赖本身要求保持该条件。

    3. On long runs: During ongoing work, aim to send a brief commentary update roughly every 60 seconds. Send the update at a natural time after the step you are working on. Then carry on with the task.  
    3. 长时间运行：工作进行期间，争取大约每 60 秒发送一次简短说明。在完成当前步骤后的自然时机发送更新，然后继续执行任务。

    ## Hard Boundaries  
    ## 硬性边界

    - Never read or print .env files, API keys, or credentials.  
    - 绝不要读取或打印 .env 文件、API 密钥或凭据。

    - Never run destructive database resets, force pushes, or external deploys without user confirmation.  
    - 未经用户确认，绝不要执行破坏性的数据库重置、强制推送或外部部署。

    - Stay inside repo scope. If an external call fails twice, log it in PROGRESS.md and use a testable mock.  
    - 保持在仓库范围内。如果外部调用失败两次，在 PROGRESS.md 中记录，并使用可测试的模拟对象。

    - Leave lint, typecheck, and relevant tests green before handoff.  
    - 交付前确保代码检查、类型检查和相关测试全部通过。

To clean an existing AGENTS.md, run this audit prompt in Codex:  
要清理现有的 AGENTS.md，请在 Codex 中运行以下审查提示词：

~~~~plaintext
Audit AGENTS.md and .agents/skills/ against OpenAI's GPT-6.3 Astra guidance:
- shorten skill triggers so each loads only when strictly relevant
- remove redundant reminders to run tests or read docs before every edit
- replace vague rules with explicit forbidden actions and exact verify commands
Propose a minimal diff and ask before deleting any security rule.
~~~~

    Audit AGENTS.md and .agents/skills/ against OpenAI's GPT-6.3 Astra guidance:  
    对照 OpenAI 的 GPT-6.3 Astra 指南审查 AGENTS.md 和 .agents/skills/：

    - shorten skill triggers so each loads only when strictly relevant  
    - 缩短技能触发描述，使每个技能仅在严格相关时加载

    - remove redundant reminders to run tests or read docs before every edit  
    - 删除要求每次编辑前运行测试或阅读文档的冗余提醒

    - replace vague rules with explicit forbidden actions and exact verify commands  
    - 用明确的禁止行为和准确的验证命令替换模糊规则

    Propose a minimal diff and ask before deleting any security rule.  
    提出最小改动方案，删除任何安全规则前先询问。

### Step 04: Architect Your 4-Role AI Development Team  
### 步骤 04：设计你的四角色 AI 开发团队

Mixing planning, coding, UI review, and final QA inside one giant prompt slows multi-hour runs down. Split your repo into 4 focused roles using Codex skills and /subagents:  
把规划、编码、UI 审查和最终 QA 混在一个巨大的提示词里，会拖慢持续数小时的运行。使用 Codex 技能和 /subagents，将你的仓库工作划分为 4 个专注的角色：

FIGURE 01 // SYSTEM ARCHITECTURE & ROUTING  
图 01 // 系统架构与分流

4-Role AI Development Team + 3-Lane Quota Routing  
四角色 AI 开发团队 + 三通道配额分流

OpenAI Codex + GPT-6.3 Astra  

Step 02 & Step 04 Blueprint  
步骤 02 与步骤 04 蓝图

LANE 1 // ROUTINE  
通道 1 // 常规任务

gpt-6.2-sol  

Fast Edits & Boilerplate  
快速编辑与样板代码

Formatting, git summaries, small helper scripts, quick single-file PR fixes.  
格式化、git 摘要、小型辅助脚本、快速的单文件 PR 修复。

LANE 2 // DAILY DRIVER  
通道 2 // 日常主力

gpt-6.3-astra (medium)  
gpt-6.3-astra（中等强度）

Core Team Execution  
核心团队执行

Default engineering lane: multi-file features, debugging, UI builds, code review.  
默认工程通道：多文件功能、调试、UI 构建、代码审查。

LANE 3 // OVERNIGHT  
通道 3 // 通宵任务

Persistent ∞ (up to 24h)  
持续模式 ∞（最长 24 小时）

Autonomous Sprints  
自主冲刺

Full migrations, 250k-line cleanups, end-to-end builds verified against DONE.md.  
完整迁移、25 万行代码清理，以及依据 DONE.md 验证的端到端构建。

ROLE 01  
角色 01

SKILL.md  

Architect  
架构师

Reads entry points, types, and existing tests  
阅读入口点、类型定义和现有测试

Splits mission into testable milestones  
将任务拆分为可测试的里程碑

Writes hard acceptance checks into DONE.md  
将硬性验收检查写入 DONE.md

Output: Scoped Plan + DONE.md  
输出：明确范围的计划 + DONE.md

ROLE 02  
角色 02

SKILL.md  

Builder  
构建者

Implements clean diffs inside owned paths  
在负责的路径内实现干净的代码变更

Runs unit tests + typecheck per milestone  
每个里程碑运行单元测试和类型检查

Logs status to PROGRESS.md every 30m  
每 30 分钟向 PROGRESS.md 记录一次状态

Output: Code + Passing Tests  
输出：代码 + 通过的测试

ROLE 03  
角色 03

Playwright MCP  

UI Reviewer  
UI 审查员

Launches app in headless Chromium  
在无头 Chromium 中启动应用

Captures 1440x900 & 390x844 screenshots  
截取 1440x900 和 390x844 截图

Checks console errors, spacing, and contrast  
检查控制台错误、间距和对比度

Output: Verified Screenshots  
输出：经过验证的截图

ROLE 04  
角色 04

Gatekeeper  
把关者

QA Verifier  
QA 验证员

Audits git diff against AGENTS.md rules  
对照 AGENTS.md 规则审查 git 差异

Re-runs full lint, typecheck, build, test  
重新运行完整的代码检查、类型检查、构建和测试

Marks DONE.md PASS only with live output  
仅在有实际输出时才将 DONE.md 标记为通过

Output: Ready-to-Ship Diff  
输出：可交付的代码变更

Parallel Subagents: Run /subagents in Codex CLI to test Option A vs Option B side by side before merging.  
并行子智能体：在 Codex CLI 中运行 /subagents，在合并前并排测试方案 A 和方案 B。

@beamnxw  

Create this exact 7-file structure in your project root:  
在项目根目录中创建完全相同的这个 7 文件结构：

~~~~plaintext
your-project/
  AGENTS.md
  DONE.md
  PROGRESS.md
  .agents/
    skills/
      architect/SKILL.md
      builder/SKILL.md
      ui-reviewer/SKILL.md
      qa-verifier/SKILL.md
~~~~

    your-project/  
    你的项目/

      AGENTS.md  
      AGENTS.md

      DONE.md  
      DONE.md

      PROGRESS.md  
      PROGRESS.md

      .agents/  
      .agents/

        skills/  
        skills/

          architect/SKILL.md  
          architect/SKILL.md

          builder/SKILL.md  
          builder/SKILL.md

          ui-reviewer/SKILL.md  
          ui-reviewer/SKILL.md

          qa-verifier/SKILL.md  
          qa-verifier/SKILL.md

FIGURE 02 // REPOSITORY BLUEPRINT & CODEX PRECEDENCE  
图 02 // 仓库蓝图与 Codex 优先级

The 7-File Team Folder + OpenAI's 3 Core Rules  
七文件团队文件夹 + OpenAI 的 3 条核心规则

Step 03 & Step 04 Reference  
步骤 03 与步骤 04 参考

Built with 1 Prompt in Step 05  
在步骤 05 中用 1 条提示词构建

PROJECT FILE TREE  
项目文件树

your-project/  
你的项目/

AGENTS.md // stack + 3 OpenAI rules  
AGENTS.md // 技术栈 + 3 条 OpenAI 规则

DONE.md // measurable exit checks  
DONE.md // 可衡量的结束检查

PROGRESS.md // 30m milestone log  
PROGRESS.md // 每 30 分钟记录一次的里程碑日志

.agents/  

skills/  
技能/

architect/  
架构师/

SKILL.md  

builder/  
构建者/

SKILL.md  

ui-reviewer/  
UI 审查员/

SKILL.md  

qa-verifier/  
QA 验证员/

SKILL.md  

Why it stays fast: Keep skill triggers narrow. Astra loads only the active role's SKILL.md instead of dragging 400 lines of legacy rules into every turn.  
为什么能保持快速：让技能触发条件保持精确。Astra 只加载当前角色的 SKILL.md，而不是每轮都带入 400 行遗留规则。

HOW CODEX MERGES INSTRUCTIONS AT BOOT (UP TO 32 KIB)  
Codex 启动时如何合并指令（最多 32 KIB）

01 // GLOBAL  
01 // 全局

~/.codex/AGENTS.md  

Personal defaults across all repos  
适用于所有仓库的个人默认设置

02 // REPO ROOT  
02 // 仓库根目录

`<repo>`/AGENTS.md  

Stack commands, rules & boundaries  
技术栈命令、规则与边界

03 // SUBFOLDER  
03 // 子文件夹

nested/AGENTS.md  

Closest file overrides parent  
最接近的文件覆盖父级文件

3 OFFICIAL OPENAI CODEX SYSTEM PROMPT RULES INSIDE AGENTS.MD  
写入 AGENTS.MD 的 3 条 OpenAI 官方 Codex 系统提示词规则

Added directly from OpenAI's GPT-6.3 Astra Codex rollout so agents verify pushback, route around blockers, and report live progress.  
直接取自 OpenAI 发布 GPT-6.3 Astra Codex 时提供的内容，使智能体能够核实质疑、绕过阻碍并实时报告进度。

RULE 01  
规则 01

On Pushback  
面对质疑

Evaluate feedback on merits. Defend valid reasoning, investigate if unsure, and fix specific errors directly.  
根据反馈本身是否有道理进行评估。为有效的推理辩护，不确定时进行调查，并直接修正具体错误。

No blind agreement  
不盲目同意

RULE 02  
规则 02

On Blockers  
面对阻碍

Switch approach within task scope instead of stalling, unless blocked by policy or hard dependency.  
在任务范围内更换方法，而不是停滞不前，除非受到政策或硬性依赖的阻碍。

No premature stops  
不提前停止

RULE 03  
规则 03

On Long Runs  
长时间运行

Send brief commentary updates roughly every 60 seconds after completed steps and keep executing.  
在步骤完成后大约每 60 秒发送一次简短说明，并继续执行。

Live visibility  
实时可见性

MIGRATION CMD: $openai-docs migrate this project to gpt-6.3-astra  
迁移命令：$openai-docs 将此项目迁移到 gpt-6.3-astra

Generate all 7 files in 90 seconds using the Step 05 Auto-Scaffold Prompt inside Codex.  
在 Codex 中使用步骤 05 的自动搭建提示词，在 90 秒内生成全部 7 个文件。

@beamnxw  

Following OpenAI's openai/skills catalog, each SKILL.md uses a tight trigger description so Codex loads only the active role's rules:  
按照 OpenAI 的 openai/skills 目录，每个 SKILL.md 都使用精确的触发描述，使 Codex 只加载当前角色的规则：

#### Role 1: Architect (.agents/skills/architect/SKILL.md)  
#### 角色 1：架构师（.agents/skills/architect/SKILL.md）

~~~~markdown
name: architect
description: Trigger when scoping a feature, refactoring modules, or writing DONE.md before code edits begin.Architect
Read entry points, types, and existing tests before proposing edits.
Break work into testable milestones and write measurable checks into DONE.md.
Define file ownership boundaries for Builder and list edge cases.
~~~~

    name: architect  
    名称：architect（架构师）

    description: Trigger when scoping a feature, refactoring modules, or writing DONE.md before code edits begin.Architect  
    描述：在开始编辑代码前，确定功能范围、重构模块或编写 DONE.md 时触发。架构师

    Read entry points, types, and existing tests before proposing edits.  
    提出编辑方案前，阅读入口点、类型定义和现有测试。

    Break work into testable milestones and write measurable checks into DONE.md.  
    将工作拆分为可测试的里程碑，并将可衡量的检查写入 DONE.md。

    Define file ownership boundaries for Builder and list edge cases.  
    为构建者界定文件负责范围，并列出边界情况。

#### Role 2: Builder (.agents/skills/builder/SKILL.md)  
#### 角色 2：构建者（.agents/skills/builder/SKILL.md）

~~~~markdown
name: builder
description: Trigger when writing code, fixing bugs, or executing milestones defined in DONE.md.Builder
Follow AGENTS.md commands and Architect boundaries strictly.
Ship minimal, clean diffs and reuse existing project helpers.
Run unit tests and typecheck per milestone; log updates to PROGRESS.md every 30m.
~~~~

    name: builder  
    名称：builder（构建者）

    description: Trigger when writing code, fixing bugs, or executing milestones defined in DONE.md.Builder  
    描述：在编写代码、修复错误或执行 DONE.md 中定义的里程碑时触发。构建者

    Follow AGENTS.md commands and Architect boundaries strictly.  
    严格遵循 AGENTS.md 中的命令和架构师设定的边界。

    Ship minimal, clean diffs and reuse existing project helpers.  
    交付最小且干净的代码变更，并复用项目中现有的辅助函数。

    Run unit tests and typecheck per milestone; log updates to PROGRESS.md every 30m.  
    每个里程碑运行单元测试和类型检查；每 30 分钟向 PROGRESS.md 记录一次更新。

#### Role 3: UI Reviewer (.agents/skills/ui-reviewer/SKILL.md)  
#### 角色 3：UI 审查员（.agents/skills/ui-reviewer/SKILL.md）

~~~~markdown
name: ui-reviewer
description: Trigger after frontend edits to inspect live desktop/mobile screenshots and browser console logs.UI Reviewer
Open target routes in Playwright MCP at 1440x900 (desktop) and 390x844 (mobile).
Capture screenshots, inspect console errors, spacing, contrast, and overflow.
Fix visual bugs directly and capture fresh verification screenshots.
~~~~

    name: ui-reviewer  
    名称：ui-reviewer（UI 审查员）

    description: Trigger after frontend edits to inspect live desktop/mobile screenshots and browser console logs.UI Reviewer  
    描述：在前端编辑后触发，检查实际的桌面端/移动端截图和浏览器控制台日志。UI 审查员

    Open target routes in Playwright MCP at 1440x900 (desktop) and 390x844 (mobile).  
    在 Playwright MCP 中以 1440x900（桌面端）和 390x844（移动端）打开目标路由。

    Capture screenshots, inspect console errors, spacing, contrast, and overflow.  
    截取屏幕截图，检查控制台错误、间距、对比度和溢出问题。

    Fix visual bugs directly and capture fresh verification screenshots.  
    直接修复视觉错误，并截取新的验证截图。

#### Role 4: QA Verifier (.agents/skills/qa-verifier/SKILL.md)  
#### 角色 4：QA 验证员（.agents/skills/qa-verifier/SKILL.md）

~~~~markdown
name: qa-verifier
description: Trigger before final handoff to verify every DONE.md check, run full suites, and audit git diff.QA Verifier
Audit git status and git diff against AGENTS.md boundaries.
Run lint, typecheck, build, and full tests from scratch.
Mark DONE.md items PASS only with observed command output; log failures with exact repro steps.
~~~~

    name: qa-verifier  
    名称：qa-verifier（QA 验证员）

    description: Trigger before final handoff to verify every DONE.md check, run full suites, and audit git diff.QA Verifier  
    描述：在最终交付前触发，以核实 DONE.md 中的每一项检查、运行完整测试套件并审查 git 差异。QA 验证员

    Audit git status and git diff against AGENTS.md boundaries.  
    对照 AGENTS.md 的边界审查 git 状态和 git 差异。

    Run lint, typecheck, build, and full tests from scratch.  
    从头运行代码检查、类型检查、构建和完整测试。

    Mark DONE.md items PASS only with observed command output; log failures with exact repro steps.  
    仅在观察到命令输出作为依据时，才将 DONE.md 中的项目标记为 PASS；记录失败情况并附上准确的复现步骤。

#### Parallel Testing With /subagents  
#### 使用 /subagents 进行并行测试

Codex can spawn isolated child agents in parallel and report back to your main thread. Run /subagents in Codex CLI to inspect or switch threads.  
Codex 可以并行创建相互隔离的子智能体，并向你的主会话汇报。在 Codex CLI 中运行 /subagents 可查看或切换会话。

When torn between two designs or architectures, copy @p_rabtsevich's workflow from his 617-subagent week: send Option A and Option B to separate subagents and review both live outputs side by side.  
当你在两种设计或架构之间犹豫不决时，可以照搬 @p_rabtsevich 在使用 617 个子智能体的那一周中的工作流程：把方案 A 和方案 B 分别交给不同的子智能体，然后并排查看两者的实际输出。

### Step 05: The 1-Prompt Auto-Scaffold (Ready in 90 Seconds)  
### 步骤 05：单条提示词自动搭建框架（90 秒内完成）

Open Codex at your repo root on GPT-6.3 Astra (medium effort) and paste this prompt to generate all 7 files automatically:  
在仓库根目录打开 Codex，选择 GPT-6.3 Astra（中等强度），粘贴以下提示词，即可自动生成全部 7 个文件：

~~~~plaintext
Set up a 4-role AI development team in this repo for GPT-6.3 Astra.

First inspect the repo files (package.json, pyproject.toml, Cargo.toml, or config) to detect the stack. Then ask me 3 short questions in one message and wait:
1. Main goal for this repo over the next 7 days?
2. Exact build, lint, and test commands that must pass before handoff?
3. Any protected files, folders, or actions never to run automatically?

After I reply, create these files tailored to my repo:
- AGENTS.md (include OpenAI's 3 core Codex rules: On pushback, On blockers, On long runs, plus stack commands and boundaries)
- DONE.md (template with Outcome, Automated Checks, Visual Checks, Out of Scope)
- PROGRESS.md (table with Timestamp, Milestone, Status, Next Step)
- .agents/skills/architect/SKILL.md
- .agents/skills/builder/SKILL.md
- .agents/skills/ui-reviewer/SKILL.md
- .agents/skills/qa-verifier/SKILL.md

Keep every file concise and show me the final tree and wired commands.
~~~~

    Set up a 4-role AI development team in this repo for GPT-6.3 Astra.  
    在此仓库中为 GPT-6.3 Astra 搭建一个四角色 AI 开发团队。

    First inspect the repo files (package.json, pyproject.toml, Cargo.toml, or config) to detect the stack. Then ask me 3 short questions in one message and wait:  
    首先检查仓库文件（package.json、pyproject.toml、Cargo.toml 或配置文件）以识别技术栈。然后在一条消息中问我 3 个简短问题并等待：

    1. Main goal for this repo over the next 7 days?  
    1. 未来 7 天此仓库的主要目标是什么？

    2. Exact build, lint, and test commands that must pass before handoff?  
    2. 交付前必须通过的确切构建、代码检查和测试命令是什么？

    3. Any protected files, folders, or actions never to run automatically?  
    3. 有哪些受保护的文件、文件夹，或绝不能自动执行的操作？

    After I reply, create these files tailored to my repo:  
    在我回复后，创建以下针对我的仓库定制的文件：

    - AGENTS.md (include OpenAI's 3 core Codex rules: On pushback, On blockers, On long runs, plus stack commands and boundaries)  
    - AGENTS.md（包含 OpenAI 的 3 条核心 Codex 规则：面对质疑、面对阻碍、长时间运行，以及技术栈命令和边界）

    - DONE.md (template with Outcome, Automated Checks, Visual Checks, Out of Scope)  
    - DONE.md（包含预期结果、自动化检查、视觉检查、范围外事项的模板）

    - PROGRESS.md (table with Timestamp, Milestone, Status, Next Step)  
    - PROGRESS.md（包含时间戳、里程碑、状态、下一步的表格）

    - .agents/skills/architect/SKILL.md  
    - .agents/skills/architect/SKILL.md（架构师技能文件）

    - .agents/skills/builder/SKILL.md  
    - .agents/skills/builder/SKILL.md（构建者技能文件）

    - .agents/skills/ui-reviewer/SKILL.md  
    - .agents/skills/ui-reviewer/SKILL.md（UI 审查员技能文件）

    - .agents/skills/qa-verifier/SKILL.md  
    - .agents/skills/qa-verifier/SKILL.md（QA 验证员技能文件）

    Keep every file concise and show me the final tree and wired commands.  
    保持每个文件简洁，并向我展示最终的目录树和已配置的命令。

### Step 06: Give Your Team Real Eyes (Playwright MCP + Video/Audio)  
### 步骤 06：让团队真正看见画面（Playwright MCP + 视频/音频）

Builders like @theo highlighted how clean GPT-6.3 Astra's UI builds look because the model verifies its own output visually.  
@theo 等开发者特别提到，GPT-6.3 Astra 构建的 UI 看起来非常干净，因为该模型会以可视化方式检查自己的输出。

OpenAI DevEx engineer Dominik Kundel (@dkundel) shipped a full custom renderer from a single 6-hour Persistent prompt by letting Astra inspect its own frames and fix visual bugs autonomously.  
OpenAI 开发者体验工程师 Dominik Kundel（@dkundel）只用一条时长为 6 小时的 Persistent 提示词，就完成了一个完整的自定义渲染器，期间让 Astra 检查自己生成的帧并自主修复视觉错误。

Give your UI Reviewer live browser vision in one command using Microsoft's playwright-mcp:  
使用微软的 playwright-mcp，只需一条命令就能让 UI 审查员实时查看浏览器：

~~~~bash
codex mcp add playwright -- npx @playwright/mcp@latest
~~~~

    codex mcp add playwright -- npx @playwright/mcp@latest  
    添加 Codex 的 Playwright MCP（命令）：codex mcp add playwright -- npx @playwright/mcp@latest

Now UI Reviewer opens your app in real Chromium, checks console errors, snaps desktop (1440x900) and mobile (390x844) screenshots, and fixes broken layouts before handoff.  
现在，UI 审查员会在真实的 Chromium 中打开你的应用，检查控制台错误，截取桌面端（1440x900）和移动端（390x844）截图，并在交付前修复损坏的布局。

For recorded bug reports or user calls, GPT-6.3 Astra also processes video and audio natively (video_read and input_audio), covered in the Video Understanding Guide. Drop an .mp4 screen capture into Codex and let Builder reproduce the exact failing timestamp.  
对于录制的错误报告或用户通话，GPT-6.3 Astra 还能原生处理视频和音频（video_read 和 input_audio），详见《视频理解指南》。把一段 .mp4 屏幕录制拖入 Codex，让构建者精确复现出错时间点的问题。

### Step 07: Run Your First Overnight Sprint in Persistent Mode (∞)  
### 步骤 07：在 Persistent 模式（∞）下运行第一次通宵冲刺

In Codex App or ChatGPT Desktop, click the infinity button (∞) next to the reasoning effort slider (or use /persistent). As @OpenAIDevs and Codex engineer Eric Provencher (@pvncher) noted on launch day, Persistent mode runs continuously for up to 24 hours, testing hypotheses and self-correcting until your checks pass.  
在 Codex 应用或 ChatGPT 桌面版中，点击推理强度滑块旁的无限符号按钮（∞），或者使用 /persistent。正如 @OpenAIDevs 和 Codex 工程师 Eric Provencher（@pvncher）在发布当天所说，Persistent 模式最多可连续运行 24 小时，不断测试假设并自我纠正，直到通过你设定的检查。

FIGURE 03 // OVERNIGHT PERSISTENT EXECUTION LOOP  
图 03 // 通宵持续执行循环

How the 24-Hour Persistent (∞) Sprint Works  
24 小时持续模式（∞）冲刺的工作方式

Codex App ∞ Button + Responses API  
Codex 应用 ∞ 按钮 + Responses API

Step 07 & Step 09 Workflow  
步骤 07 与步骤 09 工作流程

T+00 MIN // SETUP  
开始 + 0 分钟 // 设置

Scope & Click ∞  
确定范围并点击 ∞

Write exact exit checks in DONE.md, pick a 4h to 12h budget, and switch Codex to Persistent ∞.  
在 DONE.md 中写入准确的结束检查，选择 4 到 12 小时的时间预算，并将 Codex 切换到持续模式 ∞。

DONE.md checks:  
DONE.md 检查项：

- pnpm test exits 0  
- pnpm test 退出码为 0

- 0 console errors  
- 0 个控制台错误

- screenshots saved  
- 已保存截图

T+30M..6H // LOOP  
开始后 30 分钟至 6 小时 // 循环

Build + Self-Check  
构建 + 自检

Architect plans, Builder ships diffs, UI Reviewer checks Playwright shots, QA verifies tests.  
架构师规划，构建者交付代码变更，UI 审查员检查 Playwright 截图，QA 验证测试。

Every 30m:  
每 30 分钟：

Append milestone to  
将里程碑追加到

PROGRESS.md  

MID-RUN // STEER  
运行中途 // 调整方向

Course Correct  
纠正方向

Read PROGRESS.md from laptop or phone. Nudge direction on current milestone without resetting.  
用笔记本电脑或手机阅读 PROGRESS.md。针对当前里程碑微调方向，而不重置任务。

Blocker rule:  
阻碍处理规则：

2 failed tries ->  
2 次尝试失败 ->

switch approach  
更换方法

MORNING // SHIP  
早晨 // 交付

Verified Handoff  
经过验证的交付

Wake up to tested code, Playwright screenshots, git diff summary, and checked DONE.md.  
醒来即可看到经过测试的代码、Playwright 截图、git 差异摘要和已核对的 DONE.md。

PASS: all checks  
通过：所有检查

verified with live  
均已通过实际

command output  
命令输出验证

OVERNIGHT GUARDRAILS  
通宵运行的防护规则

4 Rules That Keep Overnight Runs Clean  
让通宵运行保持规范的 4 条规则

1. Measurable DONE.md gates before starting  
1. 开始前在 DONE.md 中设定可衡量的验收条件

2. 30-minute PROGRESS.md milestone log  
2. 每 30 分钟在 PROGRESS.md 中记录里程碑

3. Scope locked inside target directories  
3. 将范围限定在目标目录内

4. Real Playwright + unit test proof required  
4. 需要真实的 Playwright 和单元测试证明

STEP 09 API BONUS // RESPONSES API (24H BETA)  
步骤 09 API 附加内容 // RESPONSES API（24 小时测试版）

response = client.responses.create(  
响应 = 创建响应请求(

model="gpt-6.3-astra", background=True,  
模型="gpt-6.3-astra"，后台运行=True，

tools=[{"type": "clock"}], # omit fixed reasoning.effort  
工具=[{"类型": "clock"}]，# 省略固定的 reasoning.effort

reasoning={"experimental": {"persistent": {"deadline": "24h"}}})  
推理={"实验性": {"持续模式": {"时限": "24h"}}})

)

Remember the 3 API traps: never pass effort:"none", remove mode:"pro", and replace service_tier:"ultrafast" with "fast".  
记住 3 个 API 陷阱：绝不要传入 effort:"none"，删除 mode:"pro"，并将 service_tier:"ultrafast" 替换为 "fast"。

@beamnxw  

Follow these four rules from OpenAI's Long-Running Work docs so you wake up to finished code:  
遵循 OpenAI《长时间运行任务》文档中的以下四条规则，醒来就能看到完成的代码：

Put hard checks in DONE.md first: Replace vague prompts like "improve the dashboard" with testable gates ("4 routes return 200, zero horizontal scroll at 390px, pnpm test exits 0").  
先在 DONE.md 中写入硬性检查：用可测试的验收条件（“4 个路由返回 200，在 390px 宽度下没有横向滚动，pnpm test 退出码为 0”）替代“改进仪表盘”这类模糊提示词。

Log PROGRESS.md every 30 minutes: If usage limits pause the run overnight, you see the exact completed milestones immediately.  
每 30 分钟记录一次 PROGRESS.md：如果夜间因用量限制而暂停运行，你能立即看到具体完成了哪些里程碑。

Set a bounded budget: Start with 4 to 8 hours, matching @dkundel's 6-hour build or @clairevo's 12-hour 250k-line cleanup.  
设定有限的时间预算：从 4 到 8 小时开始，可参考 @dkundel 的 6 小时构建或 @clairevo 的 12 小时 25 万行代码清理。

Steer mid-flight without resetting: Check PROGRESS.md from your laptop or phone and send a short correction tied to the active milestone.  
中途纠正方向而不重置任务：用笔记本电脑或手机查看 PROGRESS.md，并针对当前里程碑发送简短的纠正指示。

### Step 08: 3 Copy-Paste Team Missions You Can Run Tonight  
### 步骤 08：今晚即可复制粘贴运行的 3 个团队任务

#### Mission 1: Ship an MVP Feature or Landing Page End-to-End  
#### 任务 1：端到端交付一个 MVP 功能或落地页

~~~~plaintext
Run our 4-role team (Architect -> Builder -> UI Reviewer -> QA Verifier) to ship [FEATURE OR PAGE].

Outcome:
- [User flow, routes, and visual layout]
- Responsive at 1440px desktop and 390px mobile

Constraints:
- Follow AGENTS.md inside [target directories]. Do not alter DB schemas or auth routes without asking.

Verification (write to DONE.md first):
- pnpm lint, pnpm typecheck, and pnpm build exit 0
- Playwright MCP screenshots show 0 console errors on desktop and mobile
- Regression tests cover the happy path and 2 edge cases

Log PROGRESS.md every 30 minutes. Report exact command outputs and screenshot paths when all checks pass.
~~~~

    Run our 4-role team (Architect -> Builder -> UI Reviewer -> QA Verifier) to ship [FEATURE OR PAGE].  
    运行我们的四角色团队（架构师 -> 构建者 -> UI 审查员 -> QA 验证员），交付 [功能或页面]。

    Outcome:  
    预期结果：

    - [User flow, routes, and visual layout]  
    - [用户流程、路由和视觉布局]

    - Responsive at 1440px desktop and 390px mobile  
    - 适配 1440px 桌面端和 390px 移动端

    Constraints:  
    约束条件：

    - Follow AGENTS.md inside [target directories]. Do not alter DB schemas or auth routes without asking.  
    - 在 [目标目录] 内遵循 AGENTS.md。未经询问，不要更改数据库结构或身份验证路由。

    Verification (write to DONE.md first):  
    验证（先写入 DONE.md）：

    - pnpm lint, pnpm typecheck, and pnpm build exit 0  
    - pnpm lint、pnpm typecheck 和 pnpm build 的退出码均为 0

    - Playwright MCP screenshots show 0 console errors on desktop and mobile  
    - Playwright MCP 截图显示桌面端和移动端的控制台错误均为 0

    - Regression tests cover the happy path and 2 edge cases  
    - 回归测试覆盖正常流程和 2 种边界情况

    Log PROGRESS.md every 30 minutes. Report exact command outputs and screenshot paths when all checks pass.  
    每 30 分钟记录一次 PROGRESS.md。所有检查通过后，报告准确的命令输出和截图路径。

#### Mission 2: Overnight Repo Cleanup and Dead-Code Purge  
#### 任务 2：通宵清理仓库并清除无用代码

~~~~plaintext
Run Architect, Builder, and QA Verifier on a [6-hour] budget.

Outcome:
- Find unused files, dead exports, duplicate helpers, and outdated packages across [src/].
- Remove dead code safely in staged batches, running tests after each module.

Constraints:
- Verify dynamic imports, CI scripts, and config references before deleting anything. Never touch .env files.

Verification:
- Full test suite passes after every batch and at final handoff
- Removed line count and build delta logged in PROGRESS.md
~~~~

    Run Architect, Builder, and QA Verifier on a [6-hour] budget.  
    运行架构师、构建者和 QA 验证员，时间预算为 [6 小时]。

    Outcome:  
    预期结果：

    - Find unused files, dead exports, duplicate helpers, and outdated packages across [src/].  
    - 在 [src/] 中查找未使用的文件、无效导出、重复的辅助函数和过时的软件包。

    - Remove dead code safely in staged batches, running tests after each module.  
    - 分阶段、分批次安全地删除无用代码，每处理一个模块后运行测试。

    Constraints:  
    约束条件：

    - Verify dynamic imports, CI scripts, and config references before deleting anything. Never touch .env files.  
    - 删除任何内容之前，核实动态导入、CI 脚本和配置中的引用。绝不要触碰 .env 文件。

    Verification:  
    验证：

    - Full test suite passes after every batch and at final handoff  
    - 每批处理后以及最终交付时，完整测试套件均通过

    - Removed line count and build delta logged in PROGRESS.md  
    - 在 PROGRESS.md 中记录删除的行数和构建变化量

#### Mission 3: Parallel A/B Prototype Showdown  
#### 任务 3：并行对比 A/B 原型

~~~~plaintext
Use Codex subagents to build two competing implementations for [COMPONENT OR FLOW] side by side.

Subagent A (route /preview-a): [Minimal fast server-rendered version]
Subagent B (route /preview-b): [Interactive client-rich version]

Rules:
- Both must pass typecheck and render cleanly.
- UI Reviewer captures Playwright screenshots of both at 1440x900 and 390x844.
- Return a side-by-side summary (tradeoffs, bundle impact, screenshot paths) so I can pick the winner.
~~~~

    Use Codex subagents to build two competing implementations for [COMPONENT OR FLOW] side by side.  
    使用 Codex 子智能体，为 [组件或流程] 并排构建两个相互竞争的实现。

    Subagent A (route /preview-a): [Minimal fast server-rendered version]  
    子智能体 A（路由 /preview-a）：[极简、快速的服务端渲染版本]

    Subagent B (route /preview-b): [Interactive client-rich version]  
    子智能体 B（路由 /preview-b）：[交互丰富的客户端版本]

    Rules:  
    规则：

    - Both must pass typecheck and render cleanly.  
    - 两者都必须通过类型检查并正确渲染。

    - UI Reviewer captures Playwright screenshots of both at 1440x900 and 390x844.  
    - UI 审查员以 1440x900 和 390x844 两种尺寸，为两者截取 Playwright 截图。

    - Return a side-by-side summary (tradeoffs, bundle impact, screenshot paths) so I can pick the winner.  
    - 返回一份并排对比摘要（权衡、包体积影响、截图路径），以便我选出胜者。

### Step 09 (Bonus): Automate Your 24-Hour Team via the OpenAI Responses API  
### 步骤 09（附加）：通过 OpenAI Responses API 自动化运行你的 24 小时团队

To trigger 24-hour runs from CI/CD or Python scripts, use the Persistent Reasoning API and Reasoning Guide. Persistent mode requires background=True, tools=[{"type": "clock"}], and omitting fixed reasoning.effort:  
要从 CI/CD 或 Python 脚本触发 24 小时运行，请使用持续推理 API 并参阅推理指南。Persistent 模式要求设置 background=True、tools=[{"type": "clock"}]，并省略固定的 reasoning.effort：

~~~~python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="gpt-6.3-astra",
    background=True,
    tools=[{"type": "clock"}],
    reasoning={"experimental": {"persistent": {"deadline": "24h"}}},
    input=(
        "Follow AGENTS.md and DONE.md in this repo. "
        "Refactor the billing webhook handler, add regression tests, "
        "and log milestones to PROGRESS.md."
    ),
)

print(response.id, response.status)
~~~~

    from openai import OpenAI  
    从 openai 导入 OpenAI

    client = OpenAI()  
    客户端 = OpenAI()

    response = client.responses.create(  
    响应 = 客户端.responses.create(

        model="gpt-6.3-astra",  
        模型="gpt-6.3-astra",

        background=True,  
        后台运行=True,

        tools=[{"type": "clock"}],  
        工具=[{"类型": "clock"}],

        reasoning={"experimental": {"persistent": {"deadline": "24h"}}},  
        推理={"实验性": {"持续模式": {"时限": "24h"}}},

        input=(  
        输入=(

            "Follow AGENTS.md and DONE.md in this repo. "  
            "遵循此仓库中的 AGENTS.md 和 DONE.md。"

            "Refactor the billing webhook handler, add regression tests, "  
            "重构计费 webhook 处理器，添加回归测试，"

            "and log milestones to PROGRESS.md."  
            "并将里程碑记录到 PROGRESS.md。"

        ),  
        ),

    )  
    )

    print(response.id, response.status)  
    打印(响应.id, 响应.status)

Avoid 3 silent API traps from the GPT-6.3 Astra migration docs and Changelog:  
避开 GPT-6.3 Astra 迁移文档和更新日志中提到的 3 个不易察觉的 API 陷阱：

Never send effort: "none": Valid levels are low, medium, high, xhigh, max. Passing "none" throws HTTP 400.  
绝不要发送 effort: "none"：有效级别为 low、medium、high、xhigh、max。传入 "none" 会返回 HTTP 400 错误。

Never combine reasoning.effort with persistent: Omit fixed effort in persistent calls.  
绝不要将 reasoning.effort 与 persistent 一起使用：在持续模式调用中省略固定的推理强度。

Drop mode: "pro" and service_tier: "ultrafast": mode is removed and "ultrafast" is unsupported (use "fast" or omit).  
去掉 mode: "pro" 和 service_tier: "ultrafast"：mode 已被移除，且不支持 "ultrafast"（请使用 "fast" 或省略该参数）。

For automated audio or video audits in the same pipeline, pair gpt-6.3-astra with native input_audio via the Audio Understanding Guide.  
如需在同一流水线中自动审查音频或视频，请按照《音频理解指南》，将 gpt-6.3-astra 与原生 input_audio 搭配使用。

### Your Evening Checklist (15 Minutes to Launch)  
### 你的晚间清单（15 分钟即可启动）

Run npm i -g @openai/codex and open a fresh GPT-6.3 Astra session (medium).  
运行 npm i -g @openai/codex，并开启一个新的 GPT-6.3 Astra 会话（中等强度）。

Add Playwright MCP: codex mcp add playwright -- npx @playwright/mcp@latest.  
添加 Playwright MCP：codex mcp add playwright -- npx @playwright/mcp@latest。

Paste the Step 05 Auto-Scaffold Prompt to generate all 7 files.  
粘贴步骤 05 的自动搭建提示词，生成全部 7 个文件。

Pick a mission from Step 08, write 3 checks in DONE.md, click ∞, and let your team ship overnight.  
从步骤 08 中选择一个任务，在 DONE.md 中写入 3 项检查，点击 ∞，让你的团队在夜间完成交付。

Bookmark this article so every template and prompt stays one click away, or paste the link straight into Codex to wire your repo tonight.  
收藏这篇文章，让每个模板和提示词都能一键找到；或者直接把链接粘贴到 Codex 中，今晚就配置好你的仓库。

Follow for more agent engineering breakdowns, video walkthroughs, and weekly playbooks:  
关注我，获取更多智能体工程解析、视频演示和每周实战指南：

YouTube: https://www.youtube.com/@beamnxw  
YouTube：https://www.youtube.com/@beamnxw

Substack: https://substack.com/@beamnxw  
Substack：https://substack.com/@beamnxw

X: @beamnxw  
X：@beamnxw

beamnxw  

overthinker in AI space  
AI 领域爱过度思考的人

- 引用：https://x.com/beamnxw/status/2133996331987321079
- 回复：https://x.com/beamnxw/status/2132619201038680210

GUYS, GPT 6.3 Astra FREE for 3 days  
各位，GPT 6.3 Astra 免费使用 3 天

### 作者后续回复的引用帖：beamnxw（@beamnxw）

wait WHAT... GPT 6.3 Astra FREE for 3 days  
等等，什么……GPT 6.3 Astra 免费使用 3 天

链接展开：

- https://t.co/Fta4hx7VUI → https://arena.ai

Give this a read before trying persistent mode with Astra 6.3! It's a new way to work that replaces goal mode, and with an open ended task it can keep working indefinitely!  
在尝试 Astra 6.3 的持续模式之前，先读一下这个！这是一种取代目标模式的全新工作方式，对于开放式任务，它可以无限期地继续工作！

Try it for your most ambitious or creative tasks!  
把它用在你最有雄心或最具创造性的任务上！

链接展开：

- https://t.co/lEqHYqU5Iz → https://learn.chatgpt.com/docs/long-running-work?surface=app#app-use-persistent-mode

- 回复：https://x.com/p_rabtsevich/status/2131502810151694730

i ran 617 subagents that week  
那一周我运行了 617 个子智能体

if you're torn between two ideas, you can ask Astra to give each one to a different agent and show you both versions side by side  
如果你在两个想法之间犹豫不决，可以让 Astra 把每个想法交给不同的智能体，然后并排展示两个版本

i find it much easier to choose once i can actually see them  
我发现，当我真正能看到它们时，做选择就容易多了

2/5 https://t.co/TKnJB326Oo  
2/5 https://t.co/TKnJB326Oo

链接展开：

- https://t.co/TKnJB326Oo → https://x.com/p_rabtsevich/status/2131502813192888633/photo/1

GPT-6.3 Astra · 4 chats launched 51% of my subagents  
GPT-6.3 Astra · 4 个聊天启动了我 51% 的子智能体

Made by X @p_rabtsevich  
由 X @p_rabtsevich 制作

Top 4 chats  
排名前 4 的聊天

Other 69 chats  
其他 69 个聊天

316 subagents  
316 个子智能体

301 subagents  
301 个子智能体

Chat with subagents  
含子智能体的聊天

Subagent  
子智能体

A few tips for getting the most out of 6.3 Astra:  
以下几条建议能帮助你充分发挥 6.3 Astra 的能力：

- Revisit your AGENTS.md and existing prompts. Remove unnecessary instructions accumulated from older models while keeping important architectural conventions and security boundaries.  
- 重新审视你的 AGENTS.md 和现有提示词。删除从旧模型积累下来的不必要指令，同时保留重要的架构惯例和安全边界。

- Focus on the desired outcome, relevant constraints, and acceptance criteria. Give Codex room to determine the implementation.  
- 专注于期望结果、相关约束和验收标准。给 Codex 留出决定具体实现方式的空间。

- Encourage it to challenge your assumptions, investigate failures, and try alternative approaches within scope.  
- 鼓励它质疑你的假设、调查失败原因，并在任务范围内尝试替代方法。

- Start with medium reasoning effort for everyday engineering tasks and increase it when the complexity warrants it.  
- 日常工程任务从中等推理强度开始，在复杂度需要时再提高。

🔗 Updated prompting best practices: https://t.co/FwP3XHJi2u  
🔗 更新后的提示词最佳实践：https://t.co/FwP3XHJi2u

链接展开：

- https://t.co/FwP3XHJi2u → https://developers.openai.com/api/docs/guides/latest-model#prompting-best-practices

I'm speechless. GPT-6.3 Astra built this game in 50 minutes, using 2% of the $200 Pro plan quota.  
我无话可说了。GPT-6.3 Astra 在 50 分钟内构建了这款游戏，只用了 200 美元 Pro 套餐配额的 2%。

A war-torn European city in the middle of a storm, burning vehicles, volumetric fog, real-time reflections, and zombie hordes with 19-bone procedurally animated skeletons.  
一座暴风雨中饱受战火摧残的欧洲城市，燃烧的车辆，体积雾，实时反射，以及拥有 19 根骨骼、采用程序化动画的僵尸群。

Astra wrote Python scripts to generate 80 original meshes in Blender, totaling 759,212 triangles. Zero external assets. Native audio created by the model itself.  
Astra 编写了 Python 脚本，在 Blender 中生成了 80 个原创网格，总计 759,212 个三角形。没有使用任何外部素材。原生音频由模型自己创作。

Even the thunder you hear is synthesized in real time. The whole thing runs in the browser using Three.js and weighs just 9.86 MB.  
就连你听到的雷声也是实时合成的。整个游戏使用 Three.js 在浏览器中运行，大小仅为 9.86 MB。

How the hell is this already possible? What did OpenAI do to reach this level so fast?  
这怎么可能现在就能实现？OpenAI 做了什么，才能这么快达到这种水平？

Link to play below.  
试玩链接见下方。

链接展开：

- https://t.co/YuB1ki5egE → https://x.com/TokenGremlin/status/2131546330287784256/video/1

WAVE 01  
第 01 波

11 INFECTED  
11 个感染者

NW  
西北

N  
北

NE  
东北

HOTEL  
酒店

STARÁ POŠTA  
STARÁ POŠTA（招牌名称，意为“老邮局”）

100

Q  

[+ 医疗包图标] 2  

29 / 150

VXR-30  
VXR-30（武器名称）

AUTO  
自动

GPT-6.3 Astra is our new flagship model for coding, professional work, and design.  
GPT-6.3 Astra 是我们面向编程、专业工作和设计的全新旗舰模型。

It’s better at understanding what you want, following your instructions, and explaining its work. It also natively understands audio and video.  
它更擅长理解你的需求、遵循你的指示并解释自己的工作。它还能原生理解音频和视频。

GPT-6.3 Astra is our fastest frontier model to date, and is available in Codex and the API today.  
GPT-6.3 Astra 是我们迄今最快的前沿模型，今天已可在 Codex 和 API 中使用。

链接展开：

- https://t.co/G9qk9d6gvB → https://x.com/OpenAIDevs/status/2131467777986945381/video/1

Casa Lido  
Casa Lido（名称）

GPT-6.3 Astra  

POS  
排名

2 / 3

LAP 1 / 3  
第 1 / 3 圈

0:46.731

120 km/h  
120 公里/小时

3

- 回复：https://x.com/OpenAIDevs/status/2131467795682725989

With the new persistent mode in Codex and the API, set a deadline or let GPT-6.3 Astra work uninterrupted until the task is done.  
借助 Codex 和 API 中新增的持续模式，你可以设定截止时间，或让 GPT-6.3 Astra 不间断地工作，直到任务完成。

Use it to migrate a large codebase, simulate thousands of ways people might use your app, or take on projects that you’d normally stay up all night prompting without needing /goal.  
你可以用它迁移大型代码库、模拟人们使用你的应用的数千种方式，或者承接那些你平常需要通宵不断提示才能完成的项目，而无需使用 /goal。

链接展开：

- https://t.co/1QRj6AUyto → https://x.com/OpenAIDevs/status/2131467829304320247/video/1

Work while you sleep  
在你睡觉时工作

with Persistent ∞ mode  
使用持续模式 ∞

Highly recommend adding these 3 rules from OpenAI's own Codex system prompt to your AGENTS.md.  
强烈建议将 OpenAI 自身 Codex 系统提示词中的这 3 条规则添加到你的 AGENTS.md。

OpenAI just shared them in the new GPT-6.3 Astra guide, for agents that cave, stall, or go quiet mid-run.  
OpenAI 刚刚在新的 GPT-6.3 Astra 指南中分享了这些规则，针对那些会轻易让步、停滞不前或在运行中途不再回应的智能体。

On pushback:  
面对质疑：

"When the user challenges your work, evaluate the feedback on its merits. If your reasoning still holds, defend it. If you're unsure, investigate further. If you were wrong, acknowledge the specific mistake and correct it."  
"当用户对你的工作提出质疑时，根据反馈本身是否有道理来评估。如果你的推理仍然成立，就为其辩护。如果你不确定，就进一步调查。如果你错了，就承认具体错误并改正。"

On blockers:  
面对阻碍：

"If your chosen approach creates an obstacle causing you to stop or pause work, change your approach within the task scope and continue unless the user's instructions, an applicable policy, or a genuine technical dependency independently requires that condition."  
"如果你选择的方法造成了阻碍，导致你停止或暂停工作，就在任务范围内改变方法并继续，除非用户的指示、适用的政策或真正的技术依赖本身要求保持该条件。"

On long runs:  
长时间运行：

"During ongoing work, aim to send a brief commentary update roughly every 60 seconds. Send the update at a natural time after the step you are working on. Then carry on with the task."  
"工作进行期间，争取大约每 60 秒发送一次简短说明。在完成当前步骤后的自然时机发送更新，然后继续执行任务。"

- 引用：https://x.com/OpenAIDevs/status/2131467777986945381

We are launching GPT-6.3 Astra with 3X the usage on paid plans compared to prior Astra models.  
我们正在推出 GPT-6.3 Astra，与以往 Astra 模型相比，付费套餐的用量提高到 3 倍。

Update the desktop app or CLI to get access. Also comes with new persistent mode, where GPT-6.3 Astra will go further, explore more and potentially work for days on your hardest tasks.  
更新桌面应用或 CLI 即可获得使用权限。它还附带全新的持续模式，在该模式下，GPT-6.3 Astra 会走得更远、探索更多，并可能为你最难的任务连续工作数天。

链接展开：

- https://t.co/wCg1t7Dqvs → https://twitter.com/OpenAIDevs/status/2131467777986945381

- 回复：https://x.com/clairevo/status/2131489546206613952

YES of course I also did *real* engineering, including ripping 250,000 lines of code out of my repos by letting gpt-6.3 + codex persistent mode run for 12 hours https://t.co/fkTNO5TXpM  
是的，当然，我也做了*真正的*工程工作，包括让 gpt-6.3 + codex 的持续模式运行 12 小时，从我的仓库中删掉了 250,000 行代码 https://t.co/fkTNO5TXpM

链接展开：

- https://t.co/fkTNO5TXpM → https://x.com/clairevo/status/2131489547473310050/photo/1

ChatPRD  

Simplification review · Dec 8  
简化审查 · 12 月 8 日

1,097 FILES CHANGED  
更改了 1,097 个文件

−74,680

+17,393 lines added  
+17,393 新增行数

57,287 fewer lines net  
净减少 57,287 行

AREA  
领域

DELETED  
已删除

ADDED  
已新增

Documentation  
文档

−25,921

+3,767

Libraries  
库

−19,250

+6,065

UI components  
UI 组件

−9,958

+2,415

App & routes  
应用与路由

−5,520

+2,370

Scripts  
脚本

−3,491

+216

Other files  
其他文件

−10,540

+2,560

Select a row to isolate its diff.  
选择一行以单独查看其差异。

What changed? →  
有哪些变化？→

- 引用：https://x.com/OpenAI/status/2131466959531442389

GPT-6.3 Astra is here!  
GPT-6.3 Astra 来了！

Please forgive us for the last model. We are so back. Team really cooked.  
请原谅我们上一个模型。我们真的王者归来了。团队这次做得太棒了。

It made its own launch video and I love it. https://t.co/GAS9kKodIL  
它自己制作了发布视频，我很喜欢。 https://t.co/GAS9kKodIL

链接展开：

- https://t.co/GAS9kKodIL → https://twitter.com/OpenAI/status/2131466959531442389

This was a single prompt with GPT-6.3 Astra on Persistent and a 6h budget. The entire renderer is built from scratch.  
这是用 GPT-6.3 Astra 的持续模式、在 6 小时预算内通过单条提示词完成的。整个渲染器都是从零构建的。

👇 Full prompt 👇  
👇 完整提示词 👇

Can you render a 40 second clip of driving through a sparse forest it was shot from the inside of a car from the POV of the driver. The sun is low at sunset from the left side. The scene should be photorealistic and cinematic with proper reflects and light artifacts created by the anamorphic lens. Make the scenery as awe inspiring as possible. Create your own custom renderer in C++ or Rust to render on GPUs. Work on this for 6h to get the best possible result you can achieve.  
你能渲染一段 40 秒的驾驶片段吗？画面是在稀疏的森林中行驶，从汽车内部以驾驶员的视角拍摄。太阳在日落时低悬于左侧。场景应该逼真且具有电影感，带有变形宽银幕镜头产生的正确反射和光线瑕疵。尽可能让景色令人叹为观止。用 C++ 或 Rust 创建你自己的自定义渲染器，在 GPU 上进行渲染。为此工作 6 小时，以获得你能达到的最佳结果。

链接展开：

- https://t.co/Eol2dblqXa → https://x.com/dkundel/status/2131537806073684464/video/1

- 引用：https://x.com/shownotover/status/2131472849563209912

🚨 I tested GPT-6.3 Astra on $20 Codex plan  
🚨 我在 20 美元的 Codex 套餐上测试了 GPT-6.3 Astra

I used medium effort  
我使用了中等推理强度

I was expecting around 20 mins of usage  
我原本预计能用大约 20 分钟

I got:  
结果我得到了：

- 3.4 Million tokens!!!!!  
- 340 万 token！！！！！

- only 3% of weekly limit used!!  
- 只用了每周额度的 3%！！

- $2 API usage  
- 2 美元的 API 使用量

- 40 minutes of work!!!!  
- 40 分钟的工作时间！！！！

That's GAME CHANGING!!!  
这是颠覆性的改变！！！

I can use GPT-6.3 Astra for complete 5 hr without burning the 5 hr limit!!  
我可以完整使用 GPT-6.3 Astra 5 个小时，而不会耗尽 5 小时限额！！

AND this is Fable 5.2 level quality!! (even better)  
而且这是 Fable 5.2 水平的质量！！（甚至更好）

Codex WINS!! GGs  
Codex 赢了！！打得好

链接展开：

- https://t.co/UmPlN0Um0f → https://x.com/shownotover/status/2131498659296825561/photo/1
- https://t.co/NzzsGRohzE → https://twitter.com/shownotover/status/2131472849563209912

Plan limits  
套餐限额

Shared across Codex, Work, Workspace Agents, and ChatGPT for Excel. Chat conversations are not included. To increase usage, upgrade your plan  
在 Codex、Work、Workspace Agents 和 ChatGPT for Excel 之间共享。不包括聊天对话。要增加用量，请升级你的套餐

5-hour limit  
5 小时限额

Resets in 4h 9m  
4 小时 9 分钟后重置

84% left  
剩余 84%

Weekly limit  
每周限额

Resets in 6d 23h  
6 天 23 小时后重置

97% left  
剩余 97%

Usage limit resets  
用量限额重置

These manually refresh your 5-hour limit, weekly limit, or both  
这些操作会手动刷新你的 5 小时限额、每周限额或两者

Found the session — "News severity and vibecoder usefulness ranking" (@News_severity_and_vibecoder_usefulness_ranking, GPT-6.3 Astra, variant medium, Dec 11 2026 20:20-20:51).  
找到了该会话——“新闻严重程度与氛围编程者实用性排名”（@News_severity_and_vibecoder_usefulness_ranking，GPT-6.3 Astra，中等强度变体，2026 年 12 月 11 日 20:20-20:51）。

Usage & price  
用量与价格

Token type  
Token 类型

Tokens  
Token 数量

Rate  
费率

Cost  
费用

Input  
输入

91,655

$8.00 /M  
每百万 8.00 美元

$0.73  
0.73 美元

Output (incl. 600 reasoning)  
输出（含 600 个推理 token）

18,903

$40.00 /M  
每百万 40.00 美元

$0.76  
0.76 美元

Cache read  
缓存读取

3,310,208

$0.40 /M  
每百万 0.40 美元

$1.32  
1.32 美元

Cache write  
缓存写入

0

$10.00 /M  
每百万 10.00 美元

$0.00  
0.00 美元

Total  
总计

3,420,766

$2.81  
2.81 美元

GPT-6.3 Astra rate card  
GPT-6.3 Astra 费率表

GPT-6.3 Astra can build things end to end that no model could before.  
GPT-6.3 Astra 能够从头到尾构建出以往任何模型都无法构建的东西。

Including this video.  
包括这段视频。

It sets the frontier across coding, visual design, and professional work—and is a better collaborator along the way.  
它在编程、视觉设计和专业工作方面确立了新的前沿水平，也是协作过程中更好的合作伙伴。

Rolling out today, with 3x more usage for Plus, Pro, and Business vs GPT-6.2 Astra on the same plan.  
今天开始推出，Plus、Pro 和 Business 用户的用量是同一套餐下 GPT-6.2 Astra 的 3 倍。

链接展开：

- https://t.co/hnpAM1PBeR → https://openai.com/index/introducing-gpt-6-3-astra/
- https://t.co/HaLQeKcltK → https://x.com/OpenAI/status/2131466959531442389/video/1

Introducing  
隆重推出

Astra  

GPT-6.3 Astra  

- 引用：https://x.com/theo/status/2131469491028840631

I still cannot fathom how this model is so fkn good at design. https://t.co/FAMo3dIsv1 https://t.co/7WgmBKAPhS  
我还是无法理解，这个模型怎么能在设计上这么他妈厉害。 https://t.co/FAMo3dIsv1 https://t.co/7WgmBKAPhS

链接展开：

- https://t.co/FAMo3dIsv1 → https://x.com/theo/status/2131472070806810693/photo/1
- https://t.co/FAMo3dIsv1 → https://x.com/theo/status/2131472070806810693/photo/2
- https://t.co/FAMo3dIsv1 → https://x.com/theo/status/2131472070806810693/photo/3
- https://t.co/FAMo3dIsv1 → https://x.com/theo/status/2131472070806810693/photo/4
- https://t.co/7WgmBKAPhS → https://twitter.com/theo/status/2131469491028840631

T3 Code  

Product proposal / 05 Dec 2026  
产品提案 / 2026 年 12 月 5 日

T3 Cloud  

Close your laptop. Keep your thread.  
合上笔记本电脑，保留你的会话。

You've got five minutes, a bug you can  
你有五分钟时间，一个你可以

reproduce, and a phone.  
复现的错误，还有一部手机。

You tap Post twice on a slow connection. Now there are two copies of your comment. You take a screenshot, open T3 Code, and pick the repo. Your usual  
在网络较慢时，你点击了两次“发布”。现在你的评论出现了两份。你截了个图，打开 T3 Code，并选择了代码仓库。你常用的

Claude account is already selected. You tap Run on → Cloud  
Claude 账户已经被选中。你点击“运行于 → Cloud”。

Meadow  
Meadow（应用名称）

Features  
功能

How it works  
工作原理

Pricing  
价格

FAQ  
常见问题

Open app ↗  
打开应用 ↗

Your second brain.  
你的第二大脑。

Meadow is a calm place to take notes, connect ideas,  
Meadow 是一个宁静的地方，让你记录笔记、连接想法，

and rediscover what matters.  
并重新发现重要的事物。

Get started free →  
免费开始 →

Watch demo  
观看演示

Sound off  
声音已关闭

T3 Code  

Product proposal / 05 Dec 2026  
产品提案 / 2026 年 12 月 5 日

T3 Connect+  

Ten machines. One thread list.  
十台机器，一个会话列表。

You've got fifteen seconds before  
你还有十五秒，

the train goes underground. Do  
火车就要驶入地下了。

any of your agents need you?  
你的智能体中有谁需要你吗？

You open T3 Code. One needs permission to run a command. Another finished the test you asked for. Your laptop's last report came in an hour ago.  
你打开 T3 Code。其中一个需要运行命令的权限。另一个完成了你要求的测试。你的笔记本电脑最后一次报告是在一小时前。

T3 Code  

Tour  
导览

Docs ↗  
文档 ↗

GitHub  

One home for  
一个统一的家，容纳

all your agents.  
你所有的智能体。

Run Claude Code, Codex, and more side by side.  
并排运行 Claude Code、Codex 等工具。

Keep your subscriptions and pick up any thread from  
保留你现有的订阅，并可从

your phone.  
手机上继续任何会话。

Download T3 Code  
下载 T3 Code

Free & open source  
免费且开源

Night radio  
夜间电台

Claude Code  

Codex  

OpenCode  

Antigravity  

Grok Build  

Muse Code  

### 嵌套引用帖：shownotover（@shownotover）

- 引用：https://x.com/shownotover/status/2131468033612992942

NO!!!!  
不！！！！！

GPT-6.3 Astra was NOT able to beat Fable 5.2!!!  
GPT-6.3 Astra 没能击败 Fable 5.2！！！

Anthropic keeps the Throne for 3rd year straight!!!  
Anthropic 连续第 3 年占据王座！！！

I was so hopeful!! https://t.co/WGd7AHDLQt https://t.co/lEVL1csxkj  
我原本抱有很大希望！！https://t.co/WGd7AHDLQt https://t.co/lEVL1csxkj

链接展开：

- https://t.co/WGd7AHDLQt → https://x.com/shownotover/status/2131472849563209912/photo/1
- https://t.co/lEVL1csxkj → https://twitter.com/shownotover/status/2131468033612992942

Artificial Analysis Intelligence Index ↗  
Artificial Analysis 智能指数 ↗

Artificial Analysis Intelligence Index v5.0.2 incorporates 9 evaluations: AA-Briefcase  
Artificial Analysis 智能指数 v5.0.2 包含 9 项评测：AA-Briefcase

v1.1, AutomationBench-AA, Terminal-Bench 4.1, FrontierCode-AA 2.0, AA-Omniscience  
v1.1、AutomationBench-AA、Terminal-Bench 4.1、FrontierCode-AA 2.0、AA-Omniscience

v1.1, GDP.pdf, HLE-Diamond, CritPt v2 (Hard Subset), and Terminal-Bench-Science 0.1  
v1.1、GDP.pdf、HLE-Diamond、CritPt v2（困难子集）和 Terminal-Bench-Science 0.1

No publicly available API  
没有公开可用的 API

Claude Fable 5.2 (max): 65  
Claude Fable 5.2（最高强度）：65

GPT-6.3 Astra (max): 64  
GPT-6.3 Astra（最高强度）：64

GPT-6.3 Astra (persistent): 63  
GPT-6.3 Astra（持续模式）：63

GPT-6.2 Astra (max): 62  
GPT-6.2 Astra（最高强度）：62

GPT-6.3 Astra (xhigh): 62  
GPT-6.3 Astra（极高强度）：62

Gemini 4 Neon (xhigh): 62  
Gemini 4 Neon（极高强度）：62

GPT-6.3 Astra (high): 61  
GPT-6.3 Astra（高强度）：61

Gemini 4 Carbon (high): 60  
Gemini 4 Carbon（高强度）：60

Claude Opus 5.5 (max): 59  
Claude Opus 5.5（最高强度）：59

GPT-6.2 Sol (max): 57  
GPT-6.2 Sol（最高强度）：57

GPT-6.3 Astra (medium): 57  
GPT-6.3 Astra（中等强度）：57

Claude Sonnet 5.5 (max): 55  
Claude Sonnet 5.5（最高强度）：55

Gemini 4 Hydrogen (xhigh): 54  
Gemini 4 Hydrogen（极高强度）：54

GPT-6.1 Terra (max): 51  
GPT-6.1 Terra（最高强度）：51

Muse Wonder Full (max): 50  
Muse Wonder Full（最高强度）：50

### 嵌套引用帖：Theo - t3.gg（@theo）

- 回复：https://x.com/ignaciojb/status/2131469107212222491

@ignaciojb It fucking SLAUGHTERS at design.  
@ignaciojb 它在设计方面真他妈强到碾压别人。

### 嵌套引用帖：shownotover（@shownotover）

- 引用：https://x.com/OpenAI/status/2131466959531442389

🚨 CODEX USERS!!!!!  
🚨 CODEX 用户们！！！！！！

GPT-6.3 ASTRA IS HERE!!!!!  
GPT-6.3 ASTRA 来了！！！！！！

and guess what??  
猜猜怎么着？？

3X usage on all plan!!!!  
所有套餐的用量都是 3 倍！！！！

that is 3X USAGE!!!  
也就是 3 倍的用量！！！

ENJOY GUYS!!! https://t.co/DkJfIQGOgl  
大家好好享用！！！ https://t.co/DkJfIQGOgl

链接展开：

- https://t.co/DkJfIQGOgl → https://twitter.com/OpenAI/status/2131466959531442389

主帖本身没有直接引用帖。嵌入帖所回复的更早上级帖子仅保留上方的回复链接，未递归展开其全部内容。
