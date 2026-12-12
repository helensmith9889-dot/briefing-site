---
date: "2026-12-12"
slug: "0xwhrrari-000560"
title: "Harness 工程：如何构建不会散架的 AI Agent"
canonicalUrl: "https://x.com/0xwhrrari/status/2093685107534000560"
authorHandle: "0xwhrrari"
authorName: "rari🈀"
sourceUrl: "https://x.com/0xwhrrari"
originalFilename: "Harness工程-如何构建不会散架的AI-Agent.md"
---

# Harness 工程：如何构建不会散架的 AI Agent

- **原始标题：** Harness Engineering: How to Build AI Agents That Don't Fall Apart
- **作者：** rari🈀（@0xwhrrari）
- **发布时间：** 2026-08-29 16:00:03（非洲/亚的斯亚贝巴时间，UTC+3；取自 X 帖 `created_at` 2026-08-29T13:00:03.000Z）
- **抓取时间：** 2026-12-12 13:54:47（非洲/亚的斯亚贝巴时间，UTC+3）
- **规范URL：** https://x.com/0xwhrrari/status/2093685107534000560
- **原链接：** https://x.com/0xwhrrari/status/2093685107534000560
- **官方 X Article：** https://x.com/i/article/2093441687989186560
- **文章标题：** Harness Engineering: How to Build AI Agents That Don't Fall Apart
- **正文完整状态：** 完整。可见 `text` 仅为短链 `https://t.co/3ANIWs48lJ`（23 字符），无 `note_tweet`/`note_post` 截断。短链首个 Location 为官方 X Article https://x.com/i/article/2093441687989186560 。Article 的 `plain_text`（8161 字符）已全文收录，不编造缺失正文。Article 内 16 个代码块不在 `plain_text` 中，其全文取自 Article `entities.code` 与文章块结构，按原文代码块格式收录。英文原文按「一行原文、一行中文翻译」排列；代码块先照录原文代码块，再附中文译文代码块（JSON 键名保留原文并加中文注释）。Article 结构（标题、引用、加粗、分隔线、链接、代码块）与配图位置取自公开的文章块结构；`plain_text` 中的空行对应分隔线、代码块、配图和嵌入帖的位置，其余文本行与块内容一致。文中嵌入官方帖 @claudeai https://x.com/claudeai/status/2041927687460024721 ，其正文已收录并附中文翻译；该帖视频未下载，保留源链接，预览图已保存。文中 Substack 订阅链接已去除 utm 跟踪参数。

**帖文可见正文：**

https://t.co/3ANIWs48lJ

短链展开：`https://t.co/3ANIWs48lJ` → https://x.com/i/article/2093441687989186560

**本帖官方 X Article 全文（英文原文 + 中文翻译）：**

**文章封面：**

![封面：「HARNESS ENGINEERING — HOW TO BUILD AI AGENTS THAT DON'T FALL APART」，示意图：REQUEST 进入 THE AGENT HARNESS（CONTRACT、CONTEXT、STATE、TOOLS、PERMISSIONS、EVIDENCE 围绕 MODEL），输出 RESULT；底部 CONTRACT / CONTEXT / TOOLS / POLICY / RECOVERY](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/cover-HQ1mN7uXgAA5EmN.jpg)
  - 本地保存副本：[media/cover-HQ1mN7uXgAA5EmN.jpg](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/cover-HQ1mN7uXgAA5EmN.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1P-faUfuq_eFV42P8XJiuD3aRPCA-cG19/view
  - Drive文件ID：1P-faUfuq_eFV42P8XJiuD3aRPCA-cG19
  - 源地址：https://pbs.twimg.com/media/HQ1mN7uXgAA5EmN.jpg
  - 保存状态：已保存（本帖官方 X Article 封面 photo，官方 orig，1500×600 JPEG，63690 字节）

Harness Engineering: How to Build AI Agents That Don't Fall Apart

Harness 工程：如何构建不会散架的 AI Agent

Most people respond to a failing agent by changing the prompt
大多数人遇到 Agent 失败时，第一反应是改提示词

Then they change the model
然后换模型

Then they add a larger context window
然后加大上下文窗口

The agent still forgets decisions
Agent 还是会忘记做过的决定

It still uses the wrong tool
还是会用错工具

It still skips verification
还是会跳过验证

It still gets stuck in the same loop
还是会卡在同一个循环里

The problem is not always the intelligence
问题并不总是出在智能水平上

The problem is the environment around it
问题出在它周围的环境

That environment is the harness
这个环境就是 harness（运行框架）

And designing it is harness engineering
而设计这个环境，就是 harness engineering（Harness 工程）

**Dario Amodei, CEO of Anthropic**, said it directly while explaining how Claude Code emerged
**Anthropic CEO Dario Amodei** 在解释 Claude Code 如何诞生时，直接说出了这一点

> **"Of course, you need an interface, you need a harness to use them"**
> **"当然，你需要一个界面，你需要一个 harness 来使用它们"**

> I publish practical breakdowns of AI agents, workflows, and production systems on Substack [Join the newsletter here](https://whrrari.substack.com/subscribe?next=https%3A%2F%2Fsubstack.com%2F%40whrrari%2Fnotes&just_signed_up=true)
> 我在 Substack 上发布关于 AI Agent、工作流和生产系统的实用拆解。**[在这里订阅 newsletter](https://whrrari.substack.com/subscribe?next=https%3A%2F%2Fsubstack.com%2F%40whrrari%2Fnotes&just_signed_up=true)**

---

## The model is only the reasoning engine

## 模型只是推理引擎

A model can suggest the next action
模型可以提出下一步行动

It cannot create a reliable operating environment by itself
但它无法凭自身构建一个可靠的运行环境

The harness decides what the model can see, what it can touch, what survives between sessions, what counts as evidence, and when the run must stop
harness 决定模型能看到什么、能触碰什么、哪些东西能跨会话保留下来、什么算作证据，以及运行何时必须停止

```
MODEL
reasons and proposes actions

HARNESS
selects context
exposes tools
stores state
enforces permissions
checks results
records traces
recovers from failure
```

中文翻译：

```
模型（MODEL）
进行推理并提出行动

Harness
选择上下文
开放工具
存储状态
执行权限控制
检查结果
记录追踪
从失败中恢复
```

The prompt is one component inside this system
提示词只是这个系统中的一个组成部分

The model is another
模型是另一个组成部分

The product is what happens when every surrounding component works together
产品则是周围所有组成部分协同工作时产生的结果

> **Prompt engineering improves the instruction**
> **提示词工程改进的是指令**
>
> **Harness engineering improves the conditions under which the instruction is executed**
> **Harness 工程改进的是执行指令时所处的条件**

---

## The same model can become a completely different agent

## 同一个模型可以变成一个完全不同的 Agent

Put the same model inside a chat box and it answers questions
把同一个模型放进聊天框，它会回答问题

Put it inside a repository with terminal access, tests, browser tools, project memory, isolated worktrees, and a review loop and it can ship software
把它放进一个拥有终端访问、测试、浏览器工具、项目记忆、隔离 worktree 和评审循环的代码仓库，它就能交付软件

The weights did not change
权重没有变

The harness did
变的是 harness

OpenAI described the same shift while building an agent-first codebase with Codex
OpenAI 在用 Codex 构建 agent-first（以 Agent 为先）代码库时，描述了同样的转变

Their early progress was slow because the environment was underspecified, not because the model lacked raw capability
他们早期进展缓慢，是因为环境没有被充分定义，而不是因为模型缺乏原始能力

The response was not to tell the agent to try harder
应对方式不是让 Agent 再努力一点

It was to ask what capability was missing and make that capability both legible and enforceable
而是追问缺少了什么能力，并让这种能力既清晰可见、又可被强制执行

> **"The environment was underspecified"**
> **"环境没有被充分定义"**
>
> **OpenAI, [Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/)**
> **[OpenAI, Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/)**

This is the central idea
这就是核心思想

When an agent fails repeatedly, stop editing adjectives in the prompt
当 Agent 反复失败时，别再修改提示词里的形容词了

Inspect the system around the model
去检查模型周围的系统

---

## A production harness has seven jobs

## 生产级 harness 有七项职责

![配图 1：「SEVEN JOBS OF THE AGENT HARNESS」，七个环节：01 CONTRACT、02 CONTEXT、03 TOOLS、04 STATE、05 SENSORS、06 POLICY、07 TRACES](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/01-HQ1oAGxWsAAttaT.jpg)
  - 本地保存副本：[media/01-HQ1oAGxWsAAttaT.jpg](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/01-HQ1oAGxWsAAttaT.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1FheXRYjrq4074oGjoRds2dA0g8r7yukZ/view
  - Drive文件ID：1FheXRYjrq4074oGjoRds2dA0g8r7yukZ
  - 源地址：https://pbs.twimg.com/media/HQ1oAGxWsAAttaT.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 1，位于「A production harness has seven jobs」标题之后，官方 orig，1500×720 JPEG，67775 字节）

---

## 1. Turn the request into a contract

## 1. 把请求转化为契约

Before the agent acts, convert the request into a bounded object
在 Agent 行动之前，把请求转换成一个有边界的对象

```
{
  "goal": "ship the feature",
  "inputs": ["issue", "repository", "design"],
  "output": "reviewable pull request",
  "constraints": ["no schema changes", "preserve public API"],
  "done_when": ["tests pass", "visual check passes", "review passes"]
}
```

中文翻译：

```
{
  "goal"（目标）: "交付该功能",
  "inputs"（输入）: ["issue", "代码仓库", "设计稿"],
  "output"（输出）: "可供评审的 pull request",
  "constraints"（约束）: ["不改动 schema", "保持公共 API"],
  "done_when"（完成条件）: ["测试通过", "视觉检查通过", "评审通过"]
}
```

The contract protects the task from silent redefinition
契约保护任务不被悄悄重新定义

Without it, the agent can complete a different job and still declare success
没有它，Agent 可能完成了另一项工作，却仍然宣布成功

---

## 2. Give the agent a map

## 2. 给 Agent 一张地图

Agents need project knowledge
Agent 需要项目知识

They do not need every document in every context window
但它们不需要在每个上下文窗口里装进每一份文档

Use a small root guide that tells the agent where to look
使用一份简短的根指南，告诉 Agent 该去哪里查找

```
AGENTS.md
  -> architecture map
  -> testing map
  -> product rules
  -> security rules
  -> task-specific guides
```

中文翻译：

```
AGENTS.md
  -> 架构地图
  -> 测试地图
  -> 产品规则
  -> 安全规则
  -> 任务专用指南
```

A map preserves context
地图能保留上下文

A giant manual consumes it
庞大的手册则会消耗上下文

Keep the detailed knowledge close to the code, tool, or workflow it governs
把详细知识放在它所约束的代码、工具或工作流附近

Load it only when the current task needs it
只在当前任务需要时才加载

---

## 3. Expose the right tools inside the right environment

## 3. 在合适的环境中开放合适的工具

Tool access is not a list of buttons
工具访问不只是一排按钮

It is an interface between the model and the real world
它是模型与真实世界之间的接口

Every tool needs a clear purpose, predictable output, explicit failure state, and a permission boundary
每个工具都需要明确的用途、可预测的输出、显式的失败状态和权限边界

```
READ FILES       allowed by default
RUN TESTS        allowed inside sandbox
WRITE FILES      allowed inside workspace
ACCESS NETWORK   scoped by task
DEPLOY           requires approval
DELETE DATA      requires approval
```

中文翻译：

```
读取文件（READ FILES）       默认允许
运行测试（RUN TESTS）        允许在沙箱内进行
写入文件（WRITE FILES）      允许在工作区内进行
访问网络（ACCESS NETWORK）   按任务限定范围
部署（DEPLOY）           需要审批
删除数据（DELETE DATA）      需要审批
```

Good tools reduce ambiguity before the model has a chance to reason badly
好的工具能在模型有机会做出错误推理之前减少歧义

Bad tools force the model to guess what happened
糟糕的工具则迫使模型去猜发生了什么

---

## 4. Externalize memory into durable state

## 4. 把记忆外置为持久状态

The conversation is not the system of record
对话不是系统的事实记录（system of record）

Store decisions, artifacts, failures, and open risks outside the context window
把决策、产物、失败和未解决的风险存放在上下文窗口之外

```
{
  "task_id": "task_042",
  "current_step": "verify_ui",
  "artifacts": ["build.zip", "report.md", "screenshot.png"],
  "decisions": ["keep existing schema"],
  "failures": ["mobile overflow at 390px"],
  "pending": ["human approval"]
}
```

中文翻译：

```
{
  "task_id"（任务 ID）: "task_042",
  "current_step"（当前步骤）: "verify_ui"（验证 UI）,
  "artifacts"（产物）: ["build.zip", "report.md", "screenshot.png"],
  "decisions"（决策）: ["保留现有 schema"],
  "failures"（失败）: ["390px 宽度下移动端溢出"],
  "pending"（待处理）: ["人工审批"]
}
```

The next session should inherit the state of the work, not a lossy retelling of the conversation
下一次会话应当继承工作的状态，而不是对对话的有损复述

This is how an agent survives context resets, crashes, and handoffs
Agent 正是这样挺过上下文重置、崩溃和交接的

---

## 5. Add sensors before adding autonomy

## 5. 先加传感器，再加自主性

An agent cannot correct what it cannot observe
Agent 无法纠正它观察不到的东西

Tests, linters, screenshots, logs, metrics, and schema validators turn vague quality into evidence
测试、linter、截图、日志、指标和 schema 校验器，把模糊的质量变成证据

```
CODE       -> tests + type checks + lint
UI         -> render + screenshot + visual inspection
RESEARCH   -> source check + contradiction check
DATA       -> schema + range + freshness checks
```

中文翻译：

```
代码（CODE）       -> 测试 + 类型检查 + lint
界面（UI）         -> 渲染 + 截图 + 视觉检查
研究（RESEARCH）   -> 来源核查 + 矛盾核查
数据（DATA）       -> schema + 范围 + 新鲜度检查
```

The model creates an artifact
模型创建产物

The environment produces evidence about the artifact
环境产出关于该产物的证据

The harness decides whether that evidence is enough to continue
harness 决定这些证据是否足以继续

---

## 6. Enforce permissions outside the model

## 6. 在模型之外执行权限控制

The model can recommend an action
模型可以建议某个操作

The harness must authorize it
harness 必须授权它

```
MODEL SUGGESTS -> POLICY CHECKS -> TOOL EXECUTES
```

中文翻译：

```
模型建议 -> 策略检查 -> 工具执行
```

This separation matters most when the action is expensive, irreversible, or touches another person
当操作代价高昂、不可逆，或涉及他人时，这种分离最为重要

Do not ask the same probabilistic system to invent the plan, approve the risk, and execute the side effect
不要让同一个概率系统既制定计划、又批准风险、还执行副作用

---

## 7. Record traces and recover locally

## 7. 记录追踪并在局部恢复

Every run should leave a readable trail
每次运行都应该留下一条可读的轨迹

```
request
selected context
tool calls
state changes
verification results
retries
cost
final artifact
rollback point
```

中文翻译：

```
请求
选定的上下文
工具调用
状态变更
验证结果
重试
成本
最终产物
回滚点
```

Without traces, failure becomes a mystery
没有追踪，失败就成了谜

With traces, failure becomes input for the next harness improvement
有了追踪，失败就成了下一次 harness 改进的输入

---

## Instructions should become infrastructure

## 指令应当变成基础设施

Most teams keep important rules in prose
大多数团队把重要规则写成文字说明

The agent reads them
Agent 会阅读它们

Then eventually ignores one
然后最终会忽略其中某一条

The stronger pattern is to encode the important rule twice
更强的模式是把重要规则编码两次

First as guidance the agent can understand
第一次作为 Agent 能理解的指引

Then as a mechanical check the agent cannot bypass
然后作为 Agent 无法绕过的机械检查

```
GUIDE
"UI code may not query the database directly"

CHECK
lint fails when UI imports the repository layer
```

中文翻译：

```
指引（GUIDE）
"UI 代码不得直接查询数据库"

检查（CHECK）
当 UI 导入 repository 层时，lint 报错
```

The guide explains the reason
指引解释原因

The check enforces the boundary
检查执行边界

This turns a past failure into a permanent system improvement
这把一次过去的失败变成了永久性的系统改进

The next agent does not need to remember the incident
下一个 Agent 不需要记住那次事故

The harness remembers for it
harness 会替它记住

---

## The loop belongs to the harness

## 循环属于 harness

Long-running work needs iteration
长时间运行的工作需要迭代

But "keep trying until it works" is not a control system
但"一直试到成功为止"并不是一个控制系统

A useful loop has evidence, bounded retries, a budget, and an escalation path
一个有用的循环具备证据、有上限的重试、预算和升级路径

```
for (let attempt = 1; attempt <= 3; attempt += 1) {
  const artifact = await build(state)
  const evidence = await verify(artifact)

  if (evidence.pass) return artifact

  state.failures.push(evidence.gap)
  state.repair = evidence.repair
}

return requestHumanReview(state)
```

中文翻译：

```
for (let attempt = 1; attempt <= 3; attempt += 1) {   // 最多尝试 3 次
  const artifact = await build(state)               // 构建产物
  const evidence = await verify(artifact)           // 验证产物，得到证据

  if (evidence.pass) return artifact                // 证据通过则返回产物

  state.failures.push(evidence.gap)                 // 记录差距
  state.repair = evidence.repair                    // 记录修复方案
}

return requestHumanReview(state)                    // 超过上限则请求人工评审
```

The model should decide how to repair the local gap
模型应当决定如何修复局部差距

The harness should decide whether another attempt is allowed
harness 应当决定是否允许再尝试一次

Anthropic reached a similar conclusion in its work on long-running agents
Anthropic 在其关于长时间运行 Agent 的工作中得出了类似的结论

Structured artifacts preserve continuity across sessions, while a separate evaluator gives the builder concrete feedback instead of letting it approve its own work
结构化产物能在会话之间保持连续性，而独立的评估者会给构建者具体的反馈，而不是让它自己批准自己的工作

> **"Find the simplest solution possible, and only increase complexity when needed"**
> **"找到尽可能简单的解决方案，只在必要时增加复杂度"**
>
> **Anthropic, [Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps)**
> **[Anthropic, Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps)**

---

## Failure should upgrade the system

## 失败应当升级系统

![配图 2：「FAILURE BECOMES INFRASTRUCTURE」，流程 RUN → OBSERVE → CLASSIFY → REPAIR → VERIFY → ACCEPT，失败时回到 CLASSIFY 重试，并向下形成 PERMANENT HARNESS UPDATE](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/02-HQ1pxJvWAAAXXOY.jpg)
  - 本地保存副本：[media/02-HQ1pxJvWAAAXXOY.jpg](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/02-HQ1pxJvWAAAXXOY.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1yzn75JKv3d8eQdLZoXS_L0WXPYZGij-1/view
  - Drive文件ID：1yzn75JKv3d8eQdLZoXS_L0WXPYZGij-1
  - 源地址：https://pbs.twimg.com/media/HQ1pxJvWAAAXXOY.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 2，位于「Failure should upgrade the system」标题之后，官方 orig，1500×720 JPEG，61673 字节）

Most people repair the current output
大多数人修复的是当前的输出

Harness engineers repair the class of failure
Harness 工程师修复的是这一类失败

```
MISSING CONTEXT   -> add a map or retrieval rule
WRONG TOOL        -> improve tool description or routing
BAD OUTPUT        -> add a validator or stronger contract
REPEATED LOOP     -> add a retry cap and escalation
UNSAFE ACTION     -> add a permission gate
LOST DECISION     -> store it in durable state
UNKNOWN FAILURE   -> add tracing and evidence capture
```

中文翻译：

```
上下文缺失（MISSING CONTEXT）   -> 添加地图或检索规则
用错工具（WRONG TOOL）        -> 改进工具描述或路由
输出不佳（BAD OUTPUT）        -> 添加校验器或更强的契约
反复循环（REPEATED LOOP）     -> 添加重试上限和升级机制
不安全操作（UNSAFE ACTION）     -> 添加权限关卡
决策丢失（LOST DECISION）     -> 将其存入持久状态
未知失败（UNKNOWN FAILURE）   -> 添加追踪和证据采集
```

The immediate patch fixes one run
眼前的补丁只修好一次运行

The harness change improves every run after it
harness 的改动会改进之后的每一次运行

That is the compounding advantage
这就是复利优势

> **A good harness converts agent mistakes into infrastructure**
> **一个好的 harness 能把 Agent 的错误转化为基础设施**

---

## Separate the brain, the hands, and the history

## 把大脑、双手和历史分开

A reliable agent is easier to reason about when three components are separate
当三个组件相互分离时，可靠的 Agent 更容易理解

```
BRAIN
the model that reasons

HANDS
the sandbox and tools that act

HISTORY
the append-only record of what happened
```

中文翻译：

```
大脑（BRAIN）
负责推理的模型

双手（HANDS）
执行动作的沙箱和工具

历史（HISTORY）
记录所发生事件的只追加记录
```

If the sandbox dies, the history survives
如果沙箱挂了，历史仍然保留

If the model changes, the tools and policy remain inspectable
如果模型更换了，工具和策略仍然可以检查

If a task resumes, a new session can reconstruct the state from artifacts and traces
如果任务恢复，新的会话可以从产物和追踪中重建状态

**Anthropic's Managed Agents architecture makes this separation explicit through the session, harness, and sandbox**
**Anthropic 的 Managed Agents 架构通过 session、harness 和 sandbox，明确体现了这种分离**

> **嵌入帖** Claude（@claudeai）· https://x.com/claudeai/status/2041927687460024721
> 发布时间：2026-04-08 20:14:32（非洲/亚的斯亚贝巴时间，UTC+3；取自该帖 `created_at` 2026-04-08T17:14:32.000Z）
>
> Introducing Claude Managed Agents: everything you need to build and deploy agents at scale.
> 隆重推出 Claude Managed Agents：构建和部署可扩展 Agent 所需的一切。
>
> It pairs an agent harness tuned for performance with production infrastructure, so you can go from prototype to launch in days.
> 它将针对性能调优的 Agent harness 与生产级基础设施相结合，让你在几天内就能从原型走向发布。
>
> Now in public beta on the Claude Platform. https://t.co/vHYfiC1G56
> 现已在 Claude Platform 上开启公开测试。 https://t.co/vHYfiC1G56
>
> 短链 `https://t.co/vHYfiC1G56` 指向该帖视频 https://x.com/claudeai/status/2041927687460024721/video/1
>
> 视频（未下载，保留源链接）：时长 59.0 秒；MP4 https://video.twimg.com/amplify_video/2041916153136603136/vid/avc1/1920x1080/g98uJH0IZITToAdK.mp4 ；HLS https://video.twimg.com/amplify_video/2041916153136603136/pl/BrOhy51Mx1PjLdMb.m3u8

![嵌入帖视频预览图：Claude Managed Agents 会话界面「Build investment thesis for BuyCo」，显示 Transcript 时间线与 Orchestrator 等子 Agent 的运行记录](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/03-embedded-video-preview-HFZiwfuWkAEHrrV.jpg)
  - 本地保存副本：[media/03-embedded-video-preview-HFZiwfuWkAEHrrV.jpg](/images/zhuan-md/2026-12-12/0xwhrrari-000560/media/03-embedded-video-preview-HFZiwfuWkAEHrrV.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1IkFrJyaZ4HToJbxOBqpWSpZEHB4mmNZG/view
  - Drive文件ID：1IkFrJyaZ4HToJbxOBqpWSpZEHB4mmNZG
  - 源地址：https://pbs.twimg.com/media/HFZiwfuWkAEHrrV.jpg
  - 保存状态：已保存（嵌入帖视频预览图，官方 orig，3840×2160 JPEG，329035 字节）

The important part is not the vendor
重要的不是厂商

It is the architecture
而是架构

The reasoning engine should not also be the filesystem, permission system, memory database, and audit log
推理引擎不应该同时充当文件系统、权限系统、记忆数据库和审计日志

---

## Give every run a change receipt

## 给每次运行一份变更回执

When the agent finishes, do not keep only the final output
当 Agent 完成时，不要只保留最终输出

Keep a compact receipt that explains how the output was produced
保留一份简洁的回执，说明这个输出是如何产生的

```
{
  "context_sources": ["issue", "repo_map", "design_spec"],
  "policy_version": "v12",
  "model_route": "complex_coding",
  "tools_used": ["shell", "browser", "tests"],
  "tests": { "passed": 42, "failed": 0 },
  "human_corrections": 1,
  "retries": 2,
  "cost_usd": 3.84,
  "accepted_artifact": "pr_1842",
  "rollback_point": "commit_7f3a"
}

```

中文翻译：

```
{
  "context_sources"（上下文来源）: ["issue", "repo_map", "design_spec"],
  "policy_version"（策略版本）: "v12",
  "model_route"（模型路由）: "complex_coding",
  "tools_used"（使用的工具）: ["shell", "browser", "tests"],
  "tests"（测试）: { "passed"（通过）: 42, "failed"（失败）: 0 },
  "human_corrections"（人工纠正次数）: 1,
  "retries"（重试次数）: 2,
  "cost_usd"（成本，美元）: 3.84,
  "accepted_artifact"（被接受的产物）: "pr_1842",
  "rollback_point"（回滚点）: "commit_7f3a"
}
```

This makes model upgrades comparable
这让模型升级可以比较

It makes regressions attributable
让性能回退可以归因

It makes audits possible
让审计成为可能

And it prevents the final answer from hiding a broken process
并防止最终答案掩盖一个有问题的过程

---

## Start with the smallest harness that closes the loop

## 从能闭合循环的最小 harness 开始

Harness engineering does not mean building a platform before the first task
Harness 工程并不意味着在第一个任务之前就先搭一个平台

Start with the smallest system that can observe, verify, and recover
从能观察、验证和恢复的最小系统开始

```
LEVEL 0
prompt + model

LEVEL 1
project guide + tools

LEVEL 2
structured state + tests + bounded loop

LEVEL 3
permissions + traces + recovery + human gates
```

中文翻译：

```
第 0 级（LEVEL 0）
提示词 + 模型

第 1 级（LEVEL 1）
项目指南 + 工具

第 2 级（LEVEL 2）
结构化状态 + 测试 + 有上限的循环

第 3 级（LEVEL 3）
权限 + 追踪 + 恢复 + 人工关卡
```

Move up only when the task earns the complexity
只有当任务值得这份复杂度时，再向上升级

A short low-risk task may need one prompt and one review
一个简短、低风险的任务，可能只需要一个提示词和一次评审

A six-hour coding run that can edit files, access the network, and open a pull request needs a real harness
一次可以编辑文件、访问网络并打开 pull request 的六小时编码运行，则需要一个真正的 harness

The harness should be smaller than the failure surface it controls
harness 应当小于它所控制的故障面

---

## The harness engineering checklist

## Harness 工程检查清单

Before you trust an agent with real work, ask
在把真实工作交给一个 Agent 之前，先问

```
[ ] Is success defined before execution begins
[ ] Can the agent find the right project knowledge without loading everything
[ ] Does every tool have a clear contract and failure state
[ ] Is execution isolated from production systems
[ ] Are important decisions stored outside the conversation
[ ] Does every risky transition have evidence
[ ] Are irreversible actions protected by approval
[ ] Does every loop have a retry cap and budget
[ ] Can the run resume after interruption
[ ] Can you explain every tool call and state change
[ ] Does failure update a guide, test, tool, or policy
[ ] Can the final artifact be rolled back

```

中文翻译：

```
[ ] 是否在开始执行之前就定义了成功标准
[ ] Agent 能否在不加载全部内容的情况下找到正确的项目知识
[ ] 每个工具是否都有清晰的契约和失败状态
[ ] 执行是否与生产系统隔离
[ ] 重要决策是否存放在对话之外
[ ] 每个有风险的转换是否都有证据
[ ] 不可逆操作是否受审批保护
[ ] 每个循环是否都有重试上限和预算
[ ] 运行中断后能否恢复
[ ] 你能否解释每一次工具调用和状态变更
[ ] 失败是否会更新指南、测试、工具或策略
[ ] 最终产物能否回滚
```

If several answers are no, a stronger model will not make the system reliable
如果有好几个答案是「否」，更强的模型也不会让系统变得可靠

It will only make the failure more expensive
它只会让失败的代价更高

---

## The real shift

## 真正的转变

Prompt engineering tells the model what to do
提示词工程告诉模型该做什么

Context engineering decides what the model sees
上下文工程决定模型看到什么

Harness engineering builds the world in which the model acts
Harness 工程构建模型行动所处的世界

```
PROMPT      -> instruction
CONTEXT     -> working view
HARNESS     -> operating system
LOOP        -> local improvement
GRAPH       -> coordination
```

中文翻译：

```
提示词（PROMPT）      -> 指令
上下文（CONTEXT）     -> 工作视图
Harness     -> 操作系统
循环（LOOP）        -> 局部改进
图（GRAPH）       -> 协调
```

The model may change next month
模型可能下个月就换了

The tools, tests, state, policies, and traces can keep improving
工具、测试、状态、策略和追踪可以持续改进

That is why the durable advantage is moving out of the prompt and into the system around it
这就是为什么持久的优势正从提示词转移到它周围的系统

The best builders will not only ask which model is smartest
最优秀的构建者不会只问哪个模型最聪明

They will ask which environment makes that intelligence reliable
他们会问哪种环境能让这种智能变得可靠

That is harness engineering
这就是 harness engineering

---

## If you read this far

## 如果你读到了这里

**-> Subscribe to my [Substack](https://whrrari.substack.com/subscribe?next=https%3A%2F%2Fsubstack.com%2F%40whrrari%2Fnotes&just_signed_up=true)**
**-> [订阅我的 Substack](https://whrrari.substack.com/subscribe?next=https%3A%2F%2Fsubstack.com%2F%40whrrari%2Fnotes&just_signed_up=true)**

**-> Join my [Telegram](https://t.me/+qqS3Qn-x1305ZmUy)**
**-> [加入我的 Telegram](https://t.me/+qqS3Qn-x1305ZmUy)**

**-> Bookmark the article so you can use the checklist when you build your next agent**
**-> 收藏这篇文章，这样你在构建下一个 Agent 时就能用上这份检查清单**

**-> Follow @0xwhrrari for more practical breakdowns of agent systems**
**-> 关注 @0xwhrrari，获取更多关于 Agent 系统的实用拆解**

**文中外链（Article `entities.urls`，Substack 链接已去除 utm 跟踪参数）：**

- https://openai.com/index/harness-engineering/
- https://www.anthropic.com/engineering/harness-design-long-running-apps
- https://t.me/+qqS3Qn-x1305ZmUy
- https://whrrari.substack.com/subscribe?next=https%3A%2F%2Fsubstack.com%2F%40whrrari%2Fnotes&just_signed_up=true

**媒体汇总：**

- 已保存静态图 4 张：Article 封面 1 + 配图 2 + 嵌入帖视频预览图 1。
- 未下载视频：1 个（嵌入帖 @claudeai 的视频，已保留源链接）。
