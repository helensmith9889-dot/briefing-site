---
date: "2026-12-15"
slug: grok-reinvent-the-sdlc-around-superintelligence
title: "围绕超级智能重塑 SDLC"
canonicalUrl: "https://grok.com/news/reinvent-the-sdlc-around-superintelligence"
authorHandle: "grok"
authorName: "Lauren Tan"
sourceUrl: "https://grok.com"
originalFilename: "围绕超级智能重塑SDLC-代码库即记忆与Agent自我验证指南.md"
classification: "Agent"
---

# 围绕超级智能重塑 SDLC

- **原始标题：** Reinventing the SDLC around superintelligence
- **副标题：** A guide to adapting the software development lifecycle for agents: the codebase as memory, verification agents can run themselves, and where judgment belongs.
- **作者：** Lauren Tan（页面 `article:author` 与结构化数据）；栏目：Grok Build · News（grok.com）
- **发布时间：** 2026-12-14（页面仅标注日期「14 Dec 2026」，`<time datetime="2026-12-14">`，结构化数据 `datePublished` 为 2026-12-14T00:00:00Z，未给出具体时刻，故不补时刻）
- **抓取时间：** 2026-12-15 02:54:50（非洲/亚的斯亚贝巴时间，UTC+3）
- **规范URL：** https://grok.com/news/reinvent-the-sdlc-around-superintelligence
- **原链接：** https://grok.com/news/reinvent-the-sdlc-around-superintelligence
- **正文完整状态：** 完整（按页面当前内容照录）。正文取自当前页面 `<article>` 的 HTML，已去掉导航、面包屑、推荐和页脚；当前页面正文与先前抓取的页面副本逐字一致，并与 WebFetch 返回的正文一致。英文原文按「一行原文、一行中文翻译」排列；代码块先照录原文代码块，再附中文注释代码块。注意：正文中有一段在页面源码里本身就止于「…make large refactors more so」，句子没有写完，此处按原样保留，未补写。倒金字塔图为页面上的 SVG 图形，其 5 个层级文字已按原文收录。本条为用户单独交付的链接，单独归档；ericzakariasson 帖档案中对该页面只记录了标题、作者、链接和简介，该档案未改动。

Reinventing the SDLC around superintelligence

围绕超级智能重塑 SDLC

A guide to adapting the software development lifecycle for agents: the codebase as memory, verification agents can run themselves, and where judgment belongs.

一份让软件开发生命周期适应 Agent 的指南：代码库即记忆、Agent 能自行运行的验证，以及判断应当放在哪里。

**页面配图（og:image）：**

![页面配图：浅色背景上的一个窗口，命令行中写着「Find every copied workaround」，下方是「48 agents running」和一片圆点阵列，多数为蓝色](/images/zhuan-md/2026-12-15/grok-reinvent-the-sdlc-around-superintelligence/media/og-sdlc-og-image-c6b007f2.png)
  - 本地保存副本：[media/og-sdlc-og-image-c6b007f2.png](/images/zhuan-md/2026-12-15/grok-reinvent-the-sdlc-around-superintelligence/media/og-sdlc-og-image-c6b007f2.png)
  - Drive素材链接：https://drive.google.com/file/d/1EXzQWP084GrWOqVrQoHEvimLkbqJLlGO/view
  - Drive文件ID：1EXzQWP084GrWOqVrQoHEvimLkbqJLlGO
  - 源地址：https://media.x.ai/v1/website/sdlc-og-image-c6b007f2.png
  - 保存状态：已保存（页面 og:image，3600×1890 PNG，180214 字节；页面正文内没有其他图片）

Many teams have agents writing most of their code, yet still review changes one by one. This limits the productive returns teams are actually able to realize.

许多团队已经让 Agent 编写了大部分代码，却仍然逐个评审改动。这限制了团队实际能够获得的生产力回报。

To get more of the full potential of agents, teams need to redesign the SDLC around the unique capabilities of agents, rather than trying to retrofit a human process to agentic capabilities.

为了更多地发挥 Agent 的全部潜力，团队需要围绕 Agent 的独特能力重新设计 SDLC，而不是试图把一套为人设计的流程硬套到 Agent 的能力上。

This begins with the environment agents work in. Because agents are LLMs, the quality of the input has significant influence over the outcome. The codebase is thus a form of memory for agents. They read what is there and extend the patterns they find, so the choices engineers have made over years - both the good and the bad - end up shaping thousands of future changes.

这一切从 Agent 工作的环境开始。因为 Agent 是 LLM，输入的质量对结果有很大影响。因此，代码库对 Agent 来说是一种记忆。它们阅读已有的内容，并延续从中发现的模式，所以工程师多年来做出的选择——无论好坏——最终都会影响未来成千上万次改动。

An agent also needs a way to learn from what the software actually does. Without access to the application and the tools to inspect its behavior, an agent is just a brain in a vat, dependent on an engineer to tell it whether its work succeeded. Once an agent can verify its own work, it can catch a failed attempt and keep working without waiting for an engineer to report back.

Agent 还需要一种办法，从软件实际的行为中学习。如果无法访问应用，也没有工具检查它的行为，Agent 就只是一个「缸中之脑」，只能依赖工程师告诉它工作是否成功。一旦 Agent 能够验证自己的工作，它就能发现失败的尝试并继续工作，而不必等工程师反馈。

The engineer’s judgment increasingly has to reach agents through the environment they work in. That means shaping the codebase they inherit and giving them ways to check what they produce. As confidence in that environment grows, a team can let agents carry more work through to completion and review the results without overseeing every attempt. The ambition is to make high quality software at a scale that was impossible when each piece of work needed a person beside it.

工程师的判断越来越需要通过 Agent 工作的环境传递给它们。这意味着要塑造它们继承的代码库，并给它们提供检查自己产出的方法。随着对这个环境的信心增强，团队可以让 Agent 把更多工作推进到完成，并评审结果，而不必监督每一次尝试。其目标是以一种规模生产高质量软件，而这种规模在每项工作都需要有人在旁陪伴时是不可能实现的。

Some call this a software factory. A large commercial kitchen feels closer to the goal, where the chef’s judgment shapes the whole operation and shows up in every dish, allowing quality to hold even at a scale where they can’t personally touch or even taste every dish.

有人称之为软件工厂。大型商业厨房更接近这个目标：主厨的判断塑造了整个运营，并体现在每一道菜里，即使规模大到主厨无法亲自接触甚至品尝每一道菜，品质依然能够保持。

This guide is about adapting the software development lifecycle to make that possible.

本指南讲的就是如何调整软件开发生命周期，让这一切成为可能。

## Shape the codebase agents inherit

## 塑造 Agent 继承的代码库

Every software team has accumulated years of decisions in its codebase, many too small or too old for anyone to remember making. When agents write the next generation of code, those decisions take on a new life. An agent reads an old workaround as an example of how to solve a current problem, and its version becomes another example for the agents that follow. At the pace agents can now work, a pattern can spread through a codebase before anyone has thought to ask whether it was a good idea in the first place.

每个软件团队都在代码库里积累了多年的决策，其中许多太小或太久远，已经没人记得当初是怎么做的。当 Agent 编写下一代代码时，这些决策获得了新生。Agent 会把一个旧的变通做法当作解决当前问题的示例来读，而它写出的版本又会成为后续 Agent 的另一个示例。以 Agent 现在的工作速度，一个模式可能在任何人想到要问它当初是不是个好主意之前，就已经在代码库中扩散开来。

Consider a lint rule that has been suppressed in a few files. An engineer may understand why those exceptions exist and know better than to make another one. An agent sees a comment that makes the warning go away. If it copies that comment whenever the rule gets in its way, the exception starts to behave like a virus. It spreads because each new instance makes the pattern look more established to the next agent.

设想一条 lint 规则在少数几个文件里被抑制了。工程师可能明白这些例外为什么存在，也知道最好不要再多加一个。而 Agent 看到的是一条能让警告消失的注释。如果每当这条规则碍事时它都照抄这条注释，这个例外就开始像病毒一样行事。它之所以扩散，是因为每一个新实例都会让这个模式在下一个 Agent 看来显得更加确立。

```typescript
// billing/legacy.ts, 2021: one reasonable exception
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const payload: any = JSON.parse(raw);
 
// invoices/export.ts, agent-written yesterday, copied from above
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rows: any = data.items;
```

代码块语言标注：TypeScript

```
// billing/legacy.ts，2021 年：一个合理的例外
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const payload: any = JSON.parse(raw);
 
// invoices/export.ts，昨天由 Agent 编写，照抄自上面
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rows: any = data.items;
```

（以上为中文注释版，代码本身保留原文。）

```rust
// legacy/parse.rs, 2021
#[allow(clippy::unwrap_used)]
let cfg = toml::from_str(&raw).unwrap();
 
// sync/worker.rs, agent-written, copied from above
#[allow(clippy::unwrap_used)]
let job = queue.pop().unwrap();
```

代码块语言标注：Rust

```
// legacy/parse.rs，2021 年
#[allow(clippy::unwrap_used)]
let cfg = toml::from_str(&raw).unwrap();
 
// sync/worker.rs，由 Agent 编写，照抄自上面
#[allow(clippy::unwrap_used)]
let job = queue.pop().unwrap();
```

（以上为中文注释版，代码本身保留原文。）

As agents take on more of the writing, maintaining the codebase becomes a way to guide work that engineers will never direct individually. Teams need to keep the approaches they want agents to use easy to find, while removing the examples that lead them astray. The place to begin is with the mistakes engineers already find themselves correcting. Ask the people who know the codebase best what they would fix if they had time to work on its foundations.

随着 Agent 承担越来越多的编写工作，维护代码库本身就成了一种引导工作的方式，而这些工作工程师永远不会逐一指挥。团队需要让希望 Agent 采用的做法容易被找到，同时移除那些把它们引入歧途的示例。入手之处，是工程师们已经发现自己在纠正的那些错误。问问最了解代码库的人：如果有时间处理代码库的基础，他们会修什么。

> Tip: **Find what the agent copied.** Pick a recent agent change you corrected. Read the files the agent consulted and identify the example that may have led it there. Fix that example before adding another instruction.
> 提示：**找出 Agent 照抄了什么。** 挑一个你纠正过的近期 Agent 改动。阅读 Agent 查阅过的文件，找出可能把它引向那里的示例。在添加另一条指令之前，先修正那个示例。

Then watch agents at work. Look at the files they read when they make a bad change and trace the decision back to what they found there. That investigation often reveals a pattern the team has lived with for years, or an API that makes the wrong approach easier than the right one.

然后观察 Agent 的工作过程。看看它们做出糟糕改动时读了哪些文件，把这个决定追溯到它们在那里发现的内容。这种调查往往会揭示一个团队已经忍受多年的模式，或者一个让错误做法比正确做法更容易的 API。

When engineers find a pattern they want to eliminate, they can often turn that judgment into a mechanical constraint, or refactor the code so that the problem is categorically eliminated.

当工程师发现一个想要消除的模式时，他们往往可以把这种判断转化为机械化的约束，或者重构代码，从根本上消除这个问题。

To stop anti-patterns from spreading further, write a lint rule for it and run the rule across the codebase. The violations give agents a concrete cleanup job. Once they have removed the old instances, enforce the rule in CI so the pattern cannot return. Leaving the old code in place under suppressions is tempting, but agents may copy the suppressions along with the code.

为了阻止反模式进一步扩散，为它写一条 lint 规则，并在整个代码库上运行这条规则。这些违规项给了 Agent 一个具体的清理任务。等它们清除了旧的实例之后，在 CI 中强制执行这条规则，让这个模式无法卷土重来。把旧代码留在抑制注释之下很有诱惑力，但 Agent 可能会连同代码一起照抄这些抑制注释。

For deeper problems, change the API or the structure of the code so that the bad approach is harder to express in the first place. Architecture and good API design have an outsized impact on agents' ability to write good code, and they also enable a single engineer to make large refactors more so

对于更深层次的问题，改变 API 或代码结构，让错误的做法从一开始就更难表达。架构和良好的 API 设计对 Agent 写出好代码的能力有超乎寻常的影响，它们还能让单个工程师进行大规模重构 more so（原文如此，句子在页面上到此中断）

> 注：此段在页面源码中止于「more so」，句子未完，按原样保留。

Imagine the codebase as a bonsai growing at a speed no gardener has seen before. Agents keep adding branches, and the tree takes its shape from what was already there. Engineers have to keep watching how it grows, pruning bad patterns and putting constraints in place to guide new growth. There is no finished state to reach. As the codebase changes, so does the memory the next agent inherits.

把代码库想象成一株盆景，它的生长速度是任何园丁都未曾见过的。Agent 不断添加枝条，而这棵树的形态取决于原本已有的东西。工程师必须持续观察它如何生长，修剪坏的模式，并设置约束来引导新的生长。没有一个可以到达的完成状态。随着代码库变化，下一个 Agent 继承的记忆也随之变化。

> Tip: **Ask what your best engineers would remove.** Give them a hypothetical week with no feature work. What old patterns would they delete? Use agents to help make the changes, then add checks that keep the patterns from returning.
> 提示：**问问你最好的工程师会移除什么。** 假设给他们一周时间，不做任何新功能开发。他们会删除哪些旧模式？用 Agent 帮助完成这些改动，然后添加检查，防止这些模式卷土重来。

## Give agents hands and eyes

## 给 Agent 双手和眼睛

An agent can read a codebase and produce a convincing explanation of what went wrong. It can also be completely mistaken. Human engineers make mistakes too, and no one ever expected a colleague reading a PR to catch every bug. Teams have always decided how much evidence they need before trusting a change. Agents make that decision more consequential because they can produce far more work than people can check by reading each change. Until an agent can observe the consequences of its own work, it has no way to tell a good theory from a plausible mistake. Verification lets it encounter the software itself, find out when it was wrong, and keep working. Without that feedback, the engineer becomes the agent’s eyes and every attempt eventually comes back through that person.

Agent 能读懂代码库，并对哪里出了问题给出令人信服的解释。它也可能完全错了。人类工程师也会犯错，从来没有人指望一位阅读 PR 的同事能发现每一个 bug。团队一直都在决定，在信任一项改动之前需要多少证据。Agent 让这个决定的影响更大，因为它们能产出的工作量远远超过人们逐个阅读改动所能检查的量。在 Agent 能够观察自己工作的后果之前，它无法分辨一个好的理论和一个看似合理的错误。验证让它能够直接接触软件本身，发现自己何时错了，并继续工作。没有这种反馈，工程师就成了 Agent 的眼睛，每一次尝试最终都要经过这个人。

This does not require a new theory of testing. Engineers already have ways to find out what their software does. The question is whether an agent can use those methods without a person acting as the interface. For a web application, that may mean letting it run the app and take a performance trace. It can make a change, take another trace, and see whether the result improved. If it diagnosed the wrong bottleneck, it can discover that without waiting for an engineer to explain the trace back to it.

这并不需要一套新的测试理论。工程师已经有办法弄清楚自己的软件做了什么。问题在于，Agent 能否在没有人充当接口的情况下使用这些方法。对于 Web 应用，这可能意味着让它运行应用并采集性能追踪。它可以做一处改动，再采集一次追踪，看看结果是否改善。如果它诊断错了瓶颈，它可以自己发现这一点，而不必等工程师把追踪解释给它听。

> Tip: **Build one verification path.** Choose a feature an agent works on often. Give it a reliable way to launch the app, reach that feature, and capture evidence of what happened. Ask an agent unfamiliar with the setup to use it.
> 提示：**构建一条验证路径。** 选一个 Agent 经常处理的功能。给它一种可靠的方式来启动应用、进入该功能，并采集所发生情况的证据。请一个不熟悉这套设置的 Agent 来使用它。

For an agent to do this reliably across a large product, access to the application is only the beginning. A small CLI that drives the app and captures evidence can be more useful than pages of instructions about where to click. Agents may also need a map of how to reach its features. Otherwise they can spend their time wandering through the interface, confidently testing something adjacent to the thing they changed. These tools deserve the care a team gives any other piece of critical engineering infrastructure.

要让 Agent 在大型产品中可靠地做到这一点，能够访问应用只是开始。一个驱动应用并采集证据的小型 CLI，可能比大篇讲解该点哪里的说明更有用。Agent 可能还需要一张如何到达各个功能的地图。否则，它们可能会把时间花在界面里四处摸索，自信满满地测试某个与它们所改之处相邻的东西。这些工具值得团队像对待任何其他关键工程基础设施一样用心对待。

What counts as convincing evidence depends on the software. A compiler can be checked against fixtures with known inputs and outputs. A change to a distributed service may be harder to judge until it runs under traffic, so the agent will need observability after deployment and the team may still need to make a call with incomplete information. Verification is a spectrum, as it has always been for human engineers. The useful question is how the team would have checked this work before agents, and how much of that investigation an agent can now perform for itself.

什么才算令人信服的证据，取决于软件本身。编译器可以用已知输入和输出的样例来检查。对分布式服务的改动，在它承受流量运行之前可能更难判断，因此 Agent 需要部署后的可观测性，而团队可能仍然需要在信息不完整的情况下做出判断。验证是一个连续的谱系，对人类工程师来说一直如此。有用的问题是：在有 Agent 之前，团队会如何检查这项工作，以及现在 Agent 能为自己完成其中多少调查。

> Tip: **Specify the evidence before the fix.** For the next task, decide what would convince an engineer the change worked. Have the agent produce that artifact as part of its work.
> 提示：**修复之前先指定证据。** 对于下一项任务，先决定什么能让工程师相信改动有效。让 Agent 在工作过程中产出这个产物。

The agent should bring back something an engineer can actually judge. A video of a repaired user flow or a trace showing a performance improvement can convey more than a claim that the tests passed, and often more than a long diff. If the evidence is weak, the team can improve the agent’s tools or narrow the work entrusted to it. As those tools improve, agents can take more attempts on their own, and the engineer can spend less time serving as their connection to the software.

Agent 应该带回工程师真正能够判断的东西。一段修复后用户流程的视频，或一份显示性能提升的追踪，能传达的信息可能比一句「测试通过了」更多，而且往往比一大段 diff 更多。如果证据薄弱，团队可以改进 Agent 的工具，或者缩小托付给它的工作范围。随着这些工具的改进，Agent 可以自行进行更多尝试，工程师也可以少花时间充当它们与软件之间的连接。

## Formally verify complex flows and algorithms

## 对复杂流程和算法进行形式化验证

Formal verification checks software by modeling its rules and proving that every reachable state or logical step obeys them, rather than testing only the examples someone remembered to write. Formal methods and property-based testing are not new, yet most product teams avoided them because specifications and proofs were hard to write and hard to understand. Agents change those economics. When agents can author and run deep checks themselves, teams can verify software to a degree that was rarely practical by hand.

形式化验证通过建模软件的规则，并证明每一个可达状态或逻辑步骤都遵守这些规则来检查软件，而不是只测试某人记得写下的那些例子。形式化方法和基于属性的测试并不新鲜，但大多数产品团队过去都回避它们，因为规范和证明难写也难懂。Agent 改变了这种经济账。当 Agent 能够自己编写并运行深入的检查时，团队可以把软件验证到手工方式很少能实际做到的程度。

Teams can choose from many formal verification tools and approaches. For example, TLA+ models state machines for major user flows, such as notifications across platforms, and checks that every state is handled. Other design tools include Alloy for relational models and P for asynchronous state machines. Lean proves that an implementation obeys its rules at every logical step and catches bugs in core algorithms such as a virtualization library. Proof assistants like Rocq and Isabelle take the same approach. Engineers can also verify source code directly with verification-aware languages such as Dafny, deductive verifiers like Verus for Rust, or bounded model checkers including Kani for Rust and CBMC for C.

团队可以从许多形式化验证工具和方法中选择。例如，TLA+ 为主要用户流程（如跨平台通知）的状态机建模，并检查每一个状态都得到了处理。其他设计工具包括用于关系模型的 Alloy 和用于异步状态机的 P。Lean 证明一个实现在每个逻辑步骤都遵守其规则，并能发现核心算法（如虚拟化库）中的 bug。Rocq 和 Isabelle 等证明助手采用同样的方法。工程师还可以用 Dafny 这类面向验证的语言、Verus 这类用于 Rust 的演绎验证器，或 Kani（用于 Rust）和 CBMC（用于 C）这类有界模型检查器，直接验证源代码。

Formal verification does not catch everything, and teams should layer it onto an existing environment rather than replace static analysis or runtime checks. It pays off on state-heavy user flows and intricate algorithms where subtle bugs slip past ordinary tests and take days of manual work to fix. Simpler product code rarely justifies writing a model or proof when lints, unit tests, and runtime verification already catch mistakes at lower cost.

形式化验证并不能发现所有问题，团队应该把它叠加在现有环境之上，而不是取代静态分析或运行时检查。它在状态繁重的用户流程和复杂算法上最有回报，这些地方细微的 bug 会逃过普通测试，并需要数天的人工工作来修复。对于较简单的产品代码，当 lint、单元测试和运行时验证已经能以更低成本发现错误时，很少值得去写模型或证明。

A formal model also produces an artifact an engineer can judge directly. Writing it helps a team reason clearly about how the product should behave and reveals whether an agent understood the goal and intent behind a change. Rendering a state machine as a visual statechart from the user's point of view lets an engineer review behavior alongside videos and screenshots of the running application, rather than tracing state transitions through a long diff.

形式化模型还会产出一个工程师可以直接判断的产物。编写它有助于团队清晰地推理产品应该如何表现，并揭示 Agent 是否理解了某项改动背后的目标和意图。从用户视角把状态机渲染成可视化状态图，能让工程师在查看运行中应用的视频和截图的同时评审行为，而不必在一大段 diff 里追踪状态转换。

## The inverted pyramid of constraints

## 约束的倒金字塔

Engineering teams have long relied on experienced reviewers to supply judgment the codebase itself does not contain. With many agents working in parallel, that becomes a strange arrangement. Each agent can encounter the same trap as though nobody had found it before, while an engineer keeps supplying a memory the system refuses to retain. The correction needs to reach future agents without depending on that engineer being present.

长期以来，工程团队一直依赖有经验的评审者来提供代码库本身不具备的判断。当许多 Agent 并行工作时，这就成了一种奇怪的安排。每个 Agent 都可能像从没人发现过一样撞上同一个陷阱，而工程师则不断提供系统拒绝保留的记忆。这种纠正需要在不依赖那位工程师在场的情况下传达给未来的 Agent。

Think of the ways to carry that judgment as an inverted pyramid. The pyramid describes how strongly each kind of guidance can shape an agent’s behavior.

可以把承载这种判断的各种方式想象成一个倒金字塔。这个金字塔描述了每一种指导能够在多大程度上塑造 Agent 的行为。

倒金字塔图（页面 SVG）各层级，自上而下：

1. Codebase (good api design, architecture, refactoring)

   代码库 （良好的 API 设计、架构、重构）

2. Static analysis (lints, types, compilers, tests, ci)

   静态分析 （lint、类型、编译器、测试、CI）

3. Verification (formal, runtime)

   验证 （形式化、运行时）

4. Prose (rules, skills, AGENTS.md)

   文字说明 （规则、技能、AGENTS.md）

5. Human review

   人工评审

The broadest part is the codebase itself. Its architecture and APIs shape what an agent finds possible and natural to do. Static analysis comes next, catching mistakes that can be defined precisely. Rules and skills can guide work that requires judgment, but they are advice, and advice can be disregarded. At the narrow tip are corrections that exist only in a person’s review comments. The further down the pyramid a team relies for a recurring correction, the more often it will have to make it again.

最宽的部分是代码库本身。它的架构和 API 决定了 Agent 觉得什么是可能的、什么是自然的做法。接下来是静态分析，它能捕捉那些可以被精确定义的错误。规则和技能可以引导需要判断的工作，但它们只是建议，而建议是可以被无视的。在狭窄的顶端，是只存在于某人评审意见中的纠正。对于反复出现的纠正，团队依赖的层级在金字塔中越靠下，就越需要反复做出同样的纠正。

Many teams have already spent a year or two adding rules whenever an agent makes a mistake. That is a natural response, but the instructions can accumulate faster than anyone checks whether they still help. When they begin to contradict each other or describe code that no longer exists, it may be time to declare bankruptcy on the rules. Use ablation to find out which ones actually matter. Turn a rule off, run the same work again, and compare what the agent does. Evals can tell a team whether a skill improves the result. If removing an instruction changes nothing, it may have been taking up space in the agent’s context without doing any work.

许多团队已经花了一两年时间，每当 Agent 犯错就添加规则。这是一种自然的反应，但这些指令积累的速度可能比任何人检查它们是否仍然有帮助的速度还快。当它们开始相互矛盾，或者描述已经不存在的代码时，也许就到了对这些规则宣布推倒重来的时候。用消融测试来找出哪些规则真正重要。关掉一条规则，重新运行同样的工作，比较 Agent 的表现。评估（Evals）可以告诉团队某个技能是否改善了结果。如果移除一条指令没有任何影响，它可能只是占用了 Agent 上下文中的空间，却没有起任何作用。

> Tip: **Ablate a rule.** Choose an agent rule the team believes is important. Run representative tasks with and without it and compare the results. If it helps, keep it current. If it does nothing, remove it or put the judgment somewhere enforceable.
> 提示：**对一条规则做消融测试。** 选一条团队认为重要的 Agent 规则。在有和没有这条规则的情况下分别运行有代表性的任务，并比较结果。如果它有帮助，就保持它是最新的。如果它毫无作用，就移除它，或者把这项判断放到可以强制执行的地方。

Teams will work at several levels at once. But when an engineer keeps correcting the same mistake, it is worth asking whether the answer belongs in prose at all. A change to an API or a check that fails in CI can make the bad path impossible, even for an agent that never read the rule.

团队会同时在多个层级上开展工作。但当工程师不断纠正同一个错误时，值得问一问：答案到底该不该写成文字。对 API 的一处改动，或一项在 CI 中失败的检查，可以让错误的路径变得不可能，即使对于从未读过这条规则的 Agent 也是如此。

## Build a loop you can trust

## 构建一个你能信任的回路

Once agents can draw guidance from the codebase and test their own work, the development lifecycle can begin to respond to what happens in the product. A team already collecting feedback in Slack might have a Grok Bot watch for reports of broken behavior and send them to a Cursor cloud agent. The agent can run the application to reproduce the problem and bring back a proposed fix with evidence. After release, it can check whether the fix holds. If the same mistake keeps appearing, engineers can change the codebase so future agents stop making it.

一旦 Agent 能够从代码库中获取指导并测试自己的工作，开发生命周期就可以开始对产品中发生的事情做出响应。一个已经在 Slack 中收集反馈的团队，可以让一个 Grok Bot 留意关于行为异常的报告，并把它们发送给一个 Cursor 云端 Agent。这个 Agent 可以运行应用来复现问题，并带回一个附有证据的修复方案。发布之后，它可以检查这个修复是否有效。如果同样的错误不断出现，工程师可以修改代码库，让未来的 Agent 不再犯这个错误。

A team should start with a version of that loop small enough to understand. It might have agents triage reports across the product and bring their findings to an engineer, adding proposed fixes only after those investigations prove reliable. Or it might choose one internal tool where agents can carry work all the way through release, then extend that approach to other products.

团队应该从一个小到足以理解的回路版本开始。它可以让 Agent 对整个产品的报告进行分诊，并把调查结果交给工程师，只有在这些调查被证明可靠之后，才加入修复方案。或者，它可以选一个内部工具，让 Agent 把工作一直推进到发布，然后再把这种做法扩展到其他产品。

The small loop lets engineers watch how agents work before trusting them with more. Every recurring failure gives the team a chance to change the environment instead of delivering the same correction in chat.

这个小回路让工程师可以在把更多工作托付给 Agent 之前，先观察它们如何工作。每一次反复出现的失败，都让团队有机会改变环境，而不是在聊天里重复同样的纠正。

One morning, an engineer wakes to 20 agent-written PRs and finds that one copied an old workaround. They trace it to the example the agent followed, remove that example, and add a check that rejects the pattern. Tomorrow’s agents begin in a different codebase. None of them remembers the correction, but the codebase does. Do this enough, and a team can go from babysitting a handful of agents to trusting hundreds of them to ship high-quality code.

一天早上，一位工程师醒来，看到 20 个由 Agent 编写的 PR，发现其中一个照抄了一个旧的变通做法。他们把它追溯到 Agent 所仿照的那个示例，移除那个示例，并添加一项拒绝该模式的检查。明天的 Agent 将从一个不同的代码库开始。它们谁也不记得那次纠正，但代码库记得。这样做得足够多，团队就可以从照看少数几个 Agent，转变为信任数百个 Agent 去交付高质量的代码。

**媒体汇总：**

- 已保存静态图 1 张：页面 og:image 1。
- 视频：无。
