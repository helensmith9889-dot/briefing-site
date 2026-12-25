---
date: "2026-12-25"
slug: ematsyuk-572710
title: "单元测试已死，而且这样也挺好"
canonicalUrl: "https://x.com/e_matsyuk/status/2135801619799572710"
authorHandle: "e_matsyuk"
authorName: "Evgenii Matsiuk"
sourceUrl: "https://x.com/e_matsyuk"
originalFilename: "单元测试已死，而且这样也挺好.md"
classification: "Agent"
---

# 单元测试已死，而且这样也挺好

- **原始标题：** Unit Tests Are Dead. And That’s Fine
- **作者：** Evgenii Matsiuk（@e_matsyuk）
- **发布时间：** 2026-12-23 21:16:02（Africa/Addis_Ababa 时间，UTC+3；取自 X 帖 `created_at` 2026-12-23T18:16:02.000Z）
- **抓取时间：** 2026-12-25 15:48:54（Africa/Addis_Ababa 时间，UTC+3）
- **规范 URL（查重键）：** https://x.com/e_matsyuk/status/2135801619799572710
- **原链接：** https://x.com/e_matsyuk/status/2135801619799572710?9W=J4OypqmERjHajAFpsR4&s=09
- **官方 X Article：** https://x.com/i/article/2135762822361432064
- **文章标题：** Unit Tests Are Dead. And That’s Fine
- **正文状态：** 完整。帖文可见正文为 “What do you think about Unit Tests?” 加指向官方 X Article 的短链。Article 的 `article.plain_text` 已全文收录；配图位置、分隔线和内嵌链接按公开文章块结构还原，不编造缺失正文。英文原文逐段附中文翻译。无引用帖。同一会话中作者对评论的 19 条回复按时间附在文末，并附上各自回复的评论作为上下文。
- **分类：** 个人 / Agent。文章讨论 AI 时代编码 Agent 写出代码后，经典单元测试、契约集成测试、E2E 与安全部署的取舍，属于 Agent 编程与测试主题。
- **媒体：** 文章封面 1 张 + 正文配图 2 张，全部已保存到 `media/`。另有一条评论附 GIF：GIF 本身未下载，预览图已保存。无音频。

> 英文逐行原文 + 中文对照。专有名词、产品名与 @handle 保留。

## 帖文可见正文

What do you think about Unit Tests? https://t.co/hgPuQAvxvk

你怎么看单元测试？ https://t.co/hgPuQAvxvk

短链展开：`https://t.co/hgPuQAvxvk` → https://x.com/i/article/2135762822361432064

## 官方 X Article 全文

**文章标题：** Unit Tests Are Dead. And That’s Fine

**文章标题（中文）：** 单元测试已死，而且这样也挺好

### 封面

![封面：墓碑上写着 R.I.P. UNIT TESTS](https://drive.google.com/file/d/1WJwDx0lqwwXDI3zdzDTWP1BF67V5VRFx/view)

- 图片 `01-cover.jpg`：文章封面，图片状态：**已保存** → [media/01-cover.jpg](https://drive.google.com/file/d/1WJwDx0lqwwXDI3zdzDTWP1BF67V5VRFx/view)
- Drive 文件 ID：`1WJwDx0lqwwXDI3zdzDTWP1BF67V5VRFx`
- 源地址：https://pbs.twimg.com/media/HaPAQh0XkAAGwLr.jpg
- 图面可见文字：
  - R.I.P.
    安息吧
  - UNIT TESTS
    单元测试

I've spent a big part of my career on tests. All kinds of them.

我职业生涯的很大一部分都花在测试上。各种各样的测试。

In 2016 I gave a talk at Mobius, ["Writing Testable Code"](https://youtu.be/AlxMGxs2QnM) *(in Russian)*, about clean architecture and how to design it so your code can be covered with unit tests. Later we built the Kaspresso framework, so UI and E2E tests would stop being a constant pain and become a reliable tool ([my talk at Mobilization IX 2019](https://www.youtube.com/watch?v=xiVDqMlTdbM)). And then I co-founded MarathonLabs, a company that helps you run tests fast ([my talk at Heisenbug 2024](https://www.youtube.com/watch?v=_Z5HJ8Ry-P4) *(in Russian)*).

2016 年，我在 Mobius 做了一场演讲，[“Writing Testable Code”](https://youtu.be/AlxMGxs2QnM)（俄语），讲的是整洁架构，以及如何设计架构，让代码能被单元测试覆盖。后来我们做了 Kaspresso 框架，让 UI 测试和 E2E 测试不再一直是件痛苦的事，而成为可靠的工具（[我在 Mobilization IX 2019 的演讲](https://www.youtube.com/watch?v=xiVDqMlTdbM)）。再后来，我联合创办了 MarathonLabs，一家帮助你快速运行测试的公司（[我在 Heisenbug 2024 的演讲](https://www.youtube.com/watch?v=_Z5HJ8Ry-P4)（俄语））。

Long story short: if anyone has been pushing for tests for most of their career, it's me.

长话短说：如果说有谁在职业生涯的大部分时间里一直在推动测试，那就是我。

But over the last year or so, the industry has made such a leap that things which seemed set in stone for years now have to be rethought from scratch. And the first thing on my chopping block is classic unit tests. Along with a good chunk of integration tests.

但在过去一年左右，行业发生了巨大的跃迁，以至于多年来看似板上钉钉的东西，现在都必须从头重新思考。而我砧板上的第一样东西，就是经典单元测试。还有相当一部分集成测试。

## Why we needed unit tests in the first place

## 我们当初为什么需要单元测试

![配图 02：经典测试金字塔](https://drive.google.com/file/d/1dIR8tjxvtbG3-GAYyr7h03iJH3HjfRaT/view)

- 图片 `02.jpg`：正文配图，位于小节标题 “Why we needed unit tests in the first place” 之后，图片状态：**已保存** → [media/02.jpg](https://drive.google.com/file/d/1dIR8tjxvtbG3-GAYyr7h03iJH3HjfRaT/view)
- Drive 文件 ID：`1dIR8tjxvtbG3-GAYyr7h03iJH3HjfRaT`
- 源地址：https://pbs.twimg.com/media/HaPARC-W8AAcmV9.jpg
- 图面可见文字：
  - The Classic Testing Pyramid
    经典测试金字塔
  - E2E tests
    端到端测试
  - Integration tests
    集成测试
  - Unit tests
    单元测试

Let's recall the classic testing pyramid. At the bottom are unit tests, which check specific methods and classes. Above them are integration tests, where a group of classes is tested behind a clear interface. At the top is E2E: full verification of the whole system.

让我们回顾经典的测试金字塔。底层是单元测试，检查具体的方法和类。其上是集成测试，在清晰的接口背后测试一组类。顶层是 E2E：对整个系统的完整验证。

The top of the pyramid was always obvious: you check that the product actually works. The bottom, though, regularly raised the question "why are we writing this?" For myself, I always had exactly two reasons.

金字塔的顶层一直很明确：你要检查产品是否真的能用。但底层却经常引出这个问题：“我们为什么要写这个？”对我自己来说，一直正好有两个理由。

**First, quality.** Making sure the code you wrote works correctly and does exactly what's expected of it.

**第一，质量。** 确保你写的代码正确运行，并且完全做到对它的预期。

**Second, architecture.** And I always considered this one even more important than the first. Unit tests were the best measure of how well you'd designed your code. If something's off with how things are split into entities, or with the dependencies, you feel it instantly, the moment you sit down to write a unit test. It hurts, you have to jump through hoops and pile up mocks. And right there it's clear: there's a design problem, and it needs reworking.

**第二，架构。** 而且我一直认为这一点甚至比第一点更重要。单元测试是衡量你把代码设计得好不好的最佳标尺。如果实体的划分或依赖关系有问题，你一坐下来写单元测试就会立刻感觉到。这很痛苦，你不得不绕来绕去，堆上一堆 mock。而就在那里，问题很清楚：设计有问题，需要返工。

Both arguments worked great for years. Let's see what happened to them in the AI era.

这两个论点多年来都非常有效。让我们看看它们在 AI 时代发生了什么。

## Argument #1: quality is no longer about unit tests

## 论点 #1：质量已经不再取决于单元测试

Modern models already write code at the level of a solid, confident mid-level engineer. What's more, they can check it themselves and catch all kinds of edge cases. You've probably seen more than once how AI dutifully handles scenarios that are theoretically possible but in practice will almost never happen. My working skill even has a separate rule for this: if an edge case is unlikely, just ignore it and let whatever happens happen.

现代模型写代码的水平，已经达到一个扎实、自信的中级工程师。更进一步，它们还能自己检查代码，并发现各种边界情况。你大概不止一次见过，AI 尽职地处理那些理论上可能、但实际上几乎不会发生的场景。我自己在用的 skill 甚至为此单独写了一条规则：如果某个边界情况不太可能发生，就直接忽略它，该怎样就怎样。

And when the process is set up as a loop, where one agent with one model writes the code and a second agent with a different model reviews it and looks for bugs, quality gets even higher.

而当流程被设置成一个循环——一个 Agent 用一个模型写代码，另一个 Agent 用另一个模型审查并查找 bug——质量还会更高。

Be honest: when was the last time AI generated code for you with an obvious logic error? Not because the requirements were unclear or contradictory, but because the model itself couldn't handle the logic?

老实说：上一次 AI 给你生成的代码里有明显逻辑错误，是什么时候？不是因为需求不清楚或互相矛盾，而是因为模型本身处理不了这段逻辑？

Let's be real: most problems today don't come from AI writing a method badly. They come from developers not fully understanding what they want and how the system should work. AI doesn't take away our job of thinking and understanding what's going on. And unit tests on methods won't save you here. They'll just neatly lock in your own wrong requirements.

说实话：今天的大多数问题，并不是 AI 把某个方法写坏了。而是开发者没有完全想清楚自己要什么，以及系统应该如何工作。AI 并没有拿走我们思考、理解正在发生什么的工作。而针对方法的单元测试在这里救不了你。它们只会把你自己错误的需求整整齐齐地固定下来。

## Argument #2: architecture, because we no longer write this code by hand

## 论点 #2：架构，因为这些代码已经不再由我们手写

The last time I wrote code by hand was over a year ago. Today agents write all of it for me. That doesn't mean I've stopped caring about architecture. We just start caring about it from a different angle.

我上一次手写代码，已经是一年多以前。今天，所有代码都由 Agent 替我写。这并不意味着我不再关心架构。我们只是开始从另一个角度关心它。

At today's development speed, we simply don't have time to analyze micro-architecture at the level of every class and method. The engineer moves up a level: overall architecture, module boundaries, direction, prototyping. The details inside are increasingly left to the agent.

以今天的开发速度，我们根本没有时间在每个类、每个方法的层面分析微观架构。工程师上移了一层：整体架构、模块边界、方向、原型。内部细节越来越多地交给 Agent。

So how do you keep micro-architecture under control without unit tests? That's a separate, bigger topic, and my colleague Lauren Tan (@poteto) covers it really well — she ships thousands of PRs a month into production with agents and breaks down her approach in [her AI Engineer talk](https://youtu.be/O_zcc6Xl12g), [her checklist on X](https://x.com/poteto/status/2130046873268334977), and [her guide to pstack](https://x.com/poteto/status/2097732320606507506). In short, you work through the rules you care about with your agents early on. What you end up with is a mix of deterministic checks for everything that can be verified automatically (static analysis and similar tools), plus a distilled set of skills for the rest. Following those, agents consistently produce readable, predictable code at the quality bar you expect. And if later something still stops sitting right with you, refactoring with AI takes minutes.

那么，没有单元测试，怎样把微观架构控制住？这是另一个更大的话题，我的同事 Lauren Tan（@poteto）讲得非常好——她用 Agent 每月向生产环境交付数千个 PR，并在[她的 AI Engineer 演讲](https://youtu.be/O_zcc6Xl12g)、[她在 X 上的清单](https://x.com/poteto/status/2130046873268334977)和[她的 pstack 指南](https://x.com/poteto/status/2097732320606507506)里拆解了自己的方法。简而言之，你要尽早和 Agent 一起把你在意的规则过一遍。最后得到的，是一套组合：对所有能自动验证的东西做确定性检查（静态分析及类似工具），再加上为其余部分提炼出的一组 skill。遵循这些，Agent 能持续产出可读、可预期、达到你所期望质量标准的代码。如果之后仍有什么让你觉得不对，用 AI 重构只需几分钟。

There's one more thing. The industry moved past the cult of perfect code for its own sake a long time ago. What it wants now is speed and *acceptable quality*. Acceptable quality means the code reliably does its job for the user. How exactly the classes are laid out inside is no longer the priority.

还有一点。行业早就走过了为完美代码本身而追求完美代码的崇拜。它现在要的是速度和*可接受的质量*。可接受的质量，是指代码能可靠地为用户完成它的工作。类在内部究竟如何排布，已经不再是优先事项。

## What unit tests have turned into today

## 单元测试今天变成了什么

If both main arguments no longer hold, let's look at what's happening in real repositories right now.

如果两个主要论点都不再成立，那就看看真实代码仓库里现在正在发生什么。

Agents generate a huge number of unit tests. It's easy to get to the point where half the codebase, sometimes more, is tests. Let's be honest: we don't read these tests. We don't dig into them.

Agent 会生成大量单元测试。很容易就到了这样一种程度：代码库的一半、有时甚至更多，都是测试。老实说：我们不读这些测试。我们也不会去深挖它们。

So AI does whatever it wants in there. It tests the *implementation*, not the *intent*. Worse, agents fit the tests to their own code, not the other way around. An agent will always find a way to mock something so CI turns green. The result is a dangerous illusion of safety, and classic unit tests for the sake of unit tests.

于是 AI 在里面想怎么做就怎么做。它测试的是*实现*，而不是*意图*。更糟的是，Agent 会让测试去适配它自己的代码，而不是反过来。Agent 总能找到办法 mock 掉某些东西，好让 CI 变绿。结果是一种危险的安全错觉，以及为了单元测试而写的经典单元测试。

And yes, all those TDD loops may have made some sense earlier this year. But now? Come on, TDD? Seriously? Why spend time and context on that?

没错，那些 TDD 循环在今年早些时候也许还有点意义。但现在？拜托，TDD？认真的吗？为什么要把时间和上下文花在这上面？

## What stays alive

## 什么仍然保留

Does that mean tests aren't needed at all anymore? No.

这是否意味着测试已经完全不需要了？不是。

**First, E2E tests.** Their value only grows in the AI era. When code shows up at huge speed, you need to check that the whole system actually works for the user.

**第一，E2E 测试。** 它们的价值在 AI 时代只会增长。当代码以极高速度出现时，你需要检查整个系统是否真的能为用户工作。

**Second, contract integration tests.** But only for important modules with complex domain logic and a clear input → output boundary. That's where it makes sense to spell out the scenarios: what you feed in, and what you expect to get out. In essence, it's part of the module's contract. Everything else, like covering individual classes and methods, no longer makes sense.

**第二，契约集成测试。** 但只针对具有复杂领域逻辑、并且有清晰的输入 → 输出边界的重要模块。在那里，把场景写清楚才有意义：你输入什么，以及你期望得到什么。本质上，这是模块契约的一部分。其他一切，比如覆盖单个类和方法，已经不再有意义。

**And third, safe deploys.** In the AI era, this should be set up before anything else: every change behind feature flags, clear metrics and alerts. If something does slip through, you just switch the feature off, instead of relying on thousands of generated unit tests with mocks. This deserves a separate conversation, but there's no way around it today.

**第三，安全部署。** 在 AI 时代，这件事应该最先搭好：每一次变更都放在功能开关后面，并配上清晰的指标和告警。如果真有什么漏过去了，你只需关掉这个功能，而不是依赖成千上万个带 mock 的生成单元测试。这值得单独讨论，但今天已经绕不开它。

---

The testing pyramid was built for a world where humans wrote code slowly and expensively. That world is gone.

测试金字塔是为这样一个世界建立的：人类缓慢而昂贵地编写代码。那个世界已经不在了。

![配图 03：AI 时代的测试金字塔](https://drive.google.com/file/d/1T4tOm3f_vsxTazTiy6DXlgUZkJphV0AW/view)

- 图片 `03.jpg`：正文配图，位于 “The testing pyramid was built for a world where humans wrote code slowly and expensively. That world is gone.” 之后、 “Classic unit tests have had their day, and honestly, that's fine.” 之前，图片状态：**已保存** → [media/03.jpg](https://drive.google.com/file/d/1T4tOm3f_vsxTazTiy6DXlgUZkJphV0AW/view)
- Drive 文件 ID：`1T4tOm3f_vsxTazTiy6DXlgUZkJphV0AW`
- 源地址：https://pbs.twimg.com/media/HaPARkLXMAA1Yqg.jpg
- 图面可见文字：
  - The Testing Pyramid in the AI Era
    AI 时代的测试金字塔
  - The bottom line: what stays and what gets cut
    底线：什么留下，什么被砍掉
  - E2E tests
    端到端测试
  - Contract integration tests
    契约集成测试
  - Main focus
    主要重点
  - they check that the whole system works for the user
    它们检查整个系统是否为用户正常工作
  - Targeted contracts
    有针对性的契约
  - only critical domain logic
    仅关键领域逻辑
  - CUT OFF
    砍掉
  - Regular integration tests
    常规集成测试
  - Classic unit tests
    经典单元测试
  - Why we drop them
    我们为什么放弃它们
  - Expensive noise: tests get fitted to the code, break with every AI refactoring, and give no guarantees
    昂贵的噪音：测试被迁就着去适配代码，每次 AI 重构都会失效，而且不提供任何保证
  - Safe deploys:
    安全部署：
  - feature flags
    功能开关
  - metrics
    指标
  - alerts
    告警

Classic unit tests have had their day, and honestly, that's fine.

经典单元测试的时代已经过去，老实说，这样也挺好。

Do you still write unit tests in the AI era? Or have you stopped reading them too?

在 AI 时代，你还写单元测试吗？还是你也已经不再读它们了？

## 作者在会话中的回复

按 `conversation_id:2135801619799572710` 检索作者 @e_matsyuk 在该会话中的帖子，共 20 条（含主帖）。其余 19 条都是作者对评论的回复，不是文章正文的延续，按时间附在这里，并附上各自回复的评论。时间均为 Africa/Addis_Ababa（UTC+3）。

1. 作者回复 `2135888254788346252`（2026-12-24 03:00:17 UTC+3），回复 Михаил Рубанов（@akaDuality）的评论 `2135880916954427545`（2026-12-24 02:31:08 UTC+3）：

   > @e_matsyuk We need broader, more sociable tests. Wrote a book about auto-testing on iOS and all principles works great with AI giving to me artifact-review approach: screenshots, snapshots, covered scenarios, mermaid-schemes
   >
   > @e_matsyuk 我们需要更宽泛、更便于协作的测试。我写过一本关于 iOS 自动化测试的书，所有原则在 AI 下都很好用，它给了我一种基于产物审查的方法：截图、快照、已覆盖场景、mermaid 图
   >
   > https://t.co/Q73dEI1p0O → https://bookshelf.dev/testing-book
   >
   > https://x.com/akaDuality/status/2135880916954427545

   @akaDuality Interesting reading! How many books have you already published?

   @akaDuality 读起来很有意思！你已经出版了多少本书？

   https://x.com/e_matsyuk/status/2135888254788346252

2. 作者回复 `2135888539954925918`（2026-12-24 03:01:25 UTC+3），回复 István Pató（@patoistvan）的评论 `2135864232029851938`（2026-12-24 01:24:50 UTC+3）：

   > @e_matsyuk Unit tests are important, but there is a new tool: formal verification. We need to rethink the unit test role.
   >
   > @e_matsyuk 单元测试很重要，但有一个新工具：形式化验证。我们需要重新思考单元测试的角色。
   >
   > https://x.com/patoistvan/status/2135864232029851938

   @patoistvan Unit tests or just tests? Could you explore what is formal verification for you?

   @patoistvan 是单元测试，还是泛指测试？你能展开讲讲，对你来说形式化验证是什么吗？

   https://x.com/e_matsyuk/status/2135888539954925918

3. 作者回复 `2135888734960652380`（2026-12-24 03:02:11 UTC+3），回复 Henry Paradiz（@0xtechnexus）的评论 `2135838664009945096`（2026-12-23 23:43:14 UTC+3）：

   > @e_matsyuk Depends on how important the thing you're working on is.
   >
   > @e_matsyuk 取决于你正在做的事情有多重要。
   >
   > https://x.com/0xtechnexus/status/2135838664009945096

   @0xtechnexus Yeah, definitely. But I am talking about 95% of all products.

   @0xtechnexus 是的，当然。但我说的是全部产品中的 95%。

   https://x.com/e_matsyuk/status/2135888734960652380

4. 作者回复 `2135888962480689282`（2026-12-24 03:03:06 UTC+3），回复 kvick（@kvickart）的评论 `2135834433903333801`（2026-12-23 23:26:25 UTC+3）：

   > last month I told my agent to delete all the unit tests for this app I've been working on for a year.
   >
   > The tests were hitting a point where it was taking 20-40 minutes for the agents to commit because they were waiting on tests leading to massive commit traffic
   >
   > I had a few bugs but everything was fine after like a day and just as stable as it was before
   >
   > 上个月，我让我的 Agent 删掉这个我已经做了一年的应用的全部单元测试。
   >
   > 这些测试已经到了这样一种程度：Agent 提交一次要等 20–40 分钟，因为它们在等测试跑完，导致大量提交拥堵
   >
   > 我遇到过几个 bug，但大约一天之后一切都正常了，而且和以前一样稳定
   >
   > https://x.com/kvickart/status/2135834433903333801

   @kvickart yeah..

   @kvickart 是啊……

   https://x.com/e_matsyuk/status/2135888962480689282

5. 作者回复 `2135889197244297306`（2026-12-24 03:04:02 UTC+3），回复 Eugene Ray（@monomyth）的评论 `2135816747043393672`（2026-12-23 22:16:08 UTC+3）：

   > LLMs generate unit tests because they are trained on data with unit tests in it. Unit testing is a cult, same as Agile, Pair Programming and many others that raised and died.
   >
   > In reality we don't care how we reach our goals, we just care that we reach them, and that the cost is not too high. It's ok for code to have bugs and mistakes as it is never complete, it's not different from our own DNA. As long as it does what is needed, it is all that matters. And the rest only matters in competition (survival).
   >
   > So how do we measure that what LLM produced is reaching the goal of doing what it meant to do? Not with unit testing, right?
   >
   > LLM 生成单元测试，是因为它们是在包含单元测试的数据上训练出来的。单元测试是一种崇拜，和敏捷、结对编程以及许多兴起又消亡的东西一样。
   >
   > 实际上，我们并不关心如何达成目标，我们只关心目标达成了，而且成本不要太高。代码有 bug 和错误没关系，因为它永远不会完成，这和我们自己的 DNA 没有区别。只要它做了需要做的事，这就够了。其余的只在竞争（生存）中才重要。
   >
   > 那么，我们如何衡量 LLM 产出的东西是否达成了它本该完成的目标？不是靠单元测试，对吧？
   >
   > https://x.com/monomyth/status/2135816747043393672

   @monomyth Right..

   @monomyth 对……

   https://x.com/e_matsyuk/status/2135889197244297306

6. 作者回复 `2135889731795964394`（2026-12-24 03:06:09 UTC+3），回复 andré（@itsandreramon）的评论 `2135836541692059898`（2026-12-23 23:34:48 UTC+3）：

   > @e_matsyuk @theapache64 them require code review from colleagues. Untested code silently just breaks contracts and nobody will catch it, even the best model needs 4 rounds of review until everything is perfect.
   >
   > @e_matsyuk @theapache64 它们需要同事做代码审查。未经测试的代码会悄悄破坏契约，而且没人会发现；即使是最好的模型，也需要 4 轮审查才能让一切完美。
   >
   > https://x.com/itsandreramon/status/2135836541692059898

   @itsandreramon @theapache64 I would say that critical domain should be still covered by unit tests, for sure. But other things - no. If you need to verify your code you just may ask another agent with another model to check it.

   @itsandreramon @theapache64 我会说，关键领域当然仍应由单元测试覆盖。但其他东西——不必。如果你需要验证代码，完全可以让另一个使用不同模型的 Agent 去检查。

   https://x.com/e_matsyuk/status/2135889731795964394

7. 作者回复 `2135889864470270415`（2026-12-24 03:06:41 UTC+3），回复 Вадим（@Marsianin781177）的评论 `2135868633582612957`（2026-12-24 01:42:19 UTC+3）：

   > @e_matsyuk https://t.co/JEHTO9XvNS
   >
   > @e_matsyuk https://t.co/JEHTO9XvNS
   >
   > 该评论没有文字，只有一张 GIF。GIF 未下载。源链接：https://video.twimg.com/tweet_video/HaQhNAIW8AAEm9s.mp4
   >
   > 预览图状态：**已保存** → [media/04-comment-gif-preview.jpg](https://drive.google.com/file/d/1nzqm19XOe3iml42Lt2SMV777GZakfaVM/view)
   >
   > ![评论 GIF 预览图：一个穿黄衣的小男孩](https://drive.google.com/file/d/1nzqm19XOe3iml42Lt2SMV777GZakfaVM/view)
   >
   > 预览图上没有文字。
   >
   > https://x.com/Marsianin781177/status/2135868633582612957

   @Marsianin781177 you strongly agree, I know it

   @Marsianin781177 你强烈同意，我知道的

   https://x.com/e_matsyuk/status/2135889864470270415

8. 作者回复 `2135889925077885128`（2026-12-24 03:06:55 UTC+3），回复 Jun（@cloneisjun）的评论 `2135831678170095727`（2026-12-23 23:15:28 UTC+3）：

   > @e_matsyuk I'd keep property tests for parsers. They can check round trips across thousands of inputs without mocking internals.
   >
   > @e_matsyuk 我会为解析器保留基于属性的测试。它们可以在成千上万个输入上检查往返结果，而不必 mock 内部实现。
   >
   > https://x.com/cloneisjun/status/2135831678170095727

   @cloneisjun makes sense

   @cloneisjun 有道理

   https://x.com/e_matsyuk/status/2135889925077885128

9. 作者回复 `2135890039737651262`（2026-12-24 03:07:23 UTC+3），回复 Михаил Рубанов（@akaDuality）的评论 `2135888715780157740`（2026-12-24 03:02:07 UTC+3）：

   > @e_matsyuk 3 books: 2 of mine about testing and accessibility and 1 from another author about Metal
   >
   > @e_matsyuk 3 本书：我自己的 2 本，关于测试和无障碍；另 1 本是其他作者写的，关于 Metal
   >
   > https://x.com/akaDuality/status/2135888715780157740

   @akaDuality Machine!

   @akaDuality 太强了！

   https://x.com/e_matsyuk/status/2135890039737651262

10. 作者回复 `2136094358193508598`（2026-12-24 16:39:16 UTC+3），回复 Anton Korzunov（@theKashey）的评论 `2135926806486323477`（2026-12-24 05:33:28 UTC+3）：

    > Classic well structured unit tests are even more required in the "AI era", as only they can explain the model what it should do and prevent slope.
    >
    > There is another question around who will test the tests, and there are answers for that around, especially because of AI.
    >
    > With code and test being cheaper to create, it's quite beneficial to have tens of thousands little checks scaffolding the expected outcome.
    >
    > 经典、结构良好的单元测试在“AI 时代”甚至更有必要，因为只有它们能向模型解释它应该做什么，并防止质量滑坡。
    >
    > 还有另一个问题：谁来测试这些测试。对此也有一些答案，尤其是因为有了 AI。
    >
    > 代码和测试的创建成本都更低了，用成千上万个小检查来支撑预期结果，是相当有好处的。
    >
    > https://x.com/theKashey/status/2135926806486323477

    @theKashey Fair point, but I'd flip the question: if code and tests are cheap, why scaffold the model with tens of thousands of unit tests instead of just having another model review the code against the spec? To me, unit tests feel like micromanaging agents that are already grown up enough to work without them.

    @theKashey 说得有道理，但我会把问题反过来：如果代码和测试都很便宜，为什么还要用成千上万个单元测试去给模型搭脚手架，而不是直接让另一个模型对照规格审查代码？对我来说，单元测试感觉像是在微观管理那些已经足够成熟、不靠它们也能工作的 Agent。

    https://x.com/e_matsyuk/status/2136094358193508598

11. 作者回复 `2136094361339191766`（2026-12-24 16:39:17 UTC+3），回复 Vitaly（@nik0norov）的评论 `2136061340699812021`（2026-12-24 14:28:04 UTC+3）：

    > @monomyth @e_matsyuk Interesting analogy with DNA, but I think it has its limitations. Life as a whole does not perish because of a single error in DNA, but that same error can be fatal to an individual organism. I’d prefer software I’m working on, not only industry as a whole, to survive
    >
    > @monomyth @e_matsyuk DNA 的类比很有意思，但我觉得它有局限。生命整体不会因为 DNA 里的一个错误而灭亡，但同一个错误对单个有机体可能是致命的。我更希望我正在做的软件能够存活，而不只是整个行业能够存活
    >
    > https://x.com/nik0norov/status/2136061340699812021

    @nik0norov @monomyth Fair catch on the analogy :) That's why I'm not saying "ship blind" - E2E, contract tests on critical modules, feature flags and alerts keep the organism alive. I just don't think classic class-level unit tests are doing that job anymore.

    @nik0norov @monomyth 这个类比抓得很准 :) 所以我并不是在说“闭着眼睛发布”——E2E、关键模块上的契约测试、功能开关和告警，会让这个有机体活下去。我只是不认为经典的类级别单元测试还在做这件事。

    https://x.com/e_matsyuk/status/2136094361339191766

12. 作者回复 `2136094368813486334`（2026-12-24 16:39:18 UTC+3），回复 Kuldeep（@Kuldeep72545937）的评论 `2135890481750118512`（2026-12-24 03:09:08 UTC+3）：

    > @e_matsyuk love them right before a refactor, hate them when they only test mocks
    >
    > @e_matsyuk 重构前夕我爱它们，当它们只测试 mock 时我讨厌它们
    >
    > https://x.com/Kuldeep72545937/status/2135890481750118512

    @Kuldeep72545937 Exact pain point. And agents love writing the second kind.

    @Kuldeep72545937 正是这个痛点。而且 Agent 很爱写后一种。

    https://x.com/e_matsyuk/status/2136094368813486334

13. 作者回复 `2136094370944143387`（2026-12-24 16:39:19 UTC+3），回复 Ali（@Ali_Homsi）的评论 `2135860844470960413`（2026-12-24 01:11:22 UTC+3）：

    > @e_matsyuk been relying more on verification tests lately.. only reviewing the critical stuff manually
    >
    > @e_matsyuk 最近更多依赖验证测试……只手动审查关键部分
    >
    > https://x.com/Ali_Homsi/status/2135860844470960413

    @Ali_Homsi Same here - focus human review on the critical parts and let higher-level checks handle the rest.

    @Ali_Homsi 我也一样——把人工审查集中在关键部分，其余交给更高层级的检查。

    https://x.com/e_matsyuk/status/2136094370944143387

14. 作者回复 `2136094714394808618`（2026-12-24 16:40:41 UTC+3），回复 Milan Radović（@MilanRadovic87）的评论 `2136055553457852800`（2026-12-24 14:05:04 UTC+3）：

    > @e_matsyuk Every level of testing need to exist.
    > Unit tests are not dead, they are valuable for specific cases.
    >
    > E2E testing can cover most cases, but not in depth as integration tests. Also Unit tests are fast compared to other.
    >
    > My advice: Mock as least as possible.
    >
    > @e_matsyuk 每一层测试都需要存在。
    > 单元测试没有死，它们在特定情况下有价值。
    >
    > E2E 测试能覆盖大多数情况，但深度不如集成测试。另外，单元测试和其他测试相比很快。
    >
    > 我的建议：尽量少 mock。
    >
    > https://x.com/MilanRadovic87/status/2136055553457852800

    @MilanRadovic87 Quick question though: why still test individual functions and classes? With AI agents today, that feels like micromanagement. Testing bigger modules that cover important core logic behind a clear interface with clear dependencies still makes sense - just not every class inside.

    @MilanRadovic87 不过有个小问题：为什么还要测试单个函数和类？以今天的 AI Agent 来看，这感觉像微观管理。测试更大的模块——它们在清晰接口和清晰依赖之后覆盖重要的核心逻辑——仍然有意义，只是不必测试里面的每一个类。

    https://x.com/e_matsyuk/status/2136094714394808618

15. 作者回复 `2136176751583658148`（2026-12-24 22:06:40 UTC+3），回复 Gabor Varadi（@Zhuinden）的评论 `2136144211850260664`（2026-12-24 19:57:22 UTC+3）：

    > @e_matsyuk If a meaningful unit test is "not a unit test, it's actually an integration test", then what people historically called "unit tests" up to this point offered zero value, and just made it harder to change code.
    >
    > Maybe it made SonarQube and some managers looking at metrics happier.
    >
    > @e_matsyuk 如果一个有意义的单元测试“不是单元测试，其实是集成测试”，那么人们此前历史上称为“单元测试”的东西就毫无价值，而且只会让改代码更难。
    >
    > 也许它让 SonarQube 和一些盯着指标的管理者更高兴。
    >
    > https://x.com/Zhuinden/status/2136144211850260664

    @Zhuinden Exact reason I dropped the "unit vs integration" label debate. One test across a real module boundary beats twenty mock-heavy class tests every time.

    @Zhuinden 这正是我放下“单元测试还是集成测试”这种标签争论的原因。一个跨越真实模块边界的测试，每次都胜过二十个充满 mock 的类测试。

    https://x.com/e_matsyuk/status/2136176751583658148

16. 作者回复 `2136176800816370117`（2026-12-24 22:06:52 UTC+3），回复 Ivan Milosavljević（@_The_Java_Guy_）的评论 `2136151990011109743`（2026-12-24 20:28:16 UTC+3）：

    > @e_matsyuk @theKashey If you think a model can "just" review the code against the spec, why would you need code at all? Spec is the king, generate code on the fly from it when needed.
    >
    > @e_matsyuk @theKashey 如果你认为模型可以“直接”对照规格审查代码，那为什么还需要代码？规格才是王，需要时再从规格即时生成代码。
    >
    > https://x.com/_The_Java_Guy_/status/2136151990011109743

    @_The_Java_Guy_ @theKashey Interesting point about specs - honestly, the bigger question for me is what a "spec" even becomes next. A separate markdown file? Still code? Or maybe a new kind of language designed specifically for working with agents?

    @_The_Java_Guy_ @theKashey 关于规格的观点很有意思——老实说，对我来说更大的问题是，“规格”接下来到底会变成什么。一个单独的 markdown 文件？仍然是代码？还是也许一种专门为与 Agent 协作而设计的新语言？

    https://x.com/e_matsyuk/status/2136176800816370117

17. 作者回复 `2136176826368000357`（2026-12-24 22:06:58 UTC+3），回复 Artem Viter（@ardmn___）的评论 `2136167621309726730`（2026-12-24 21:30:23 UTC+3）：

    > @e_matsyuk Great read! I agree on E2E, but I don't think unit tests are dead. I wrote up why: https://t.co/iLJkqGIrcg
    >
    > @e_matsyuk 写得很好！我同意关于 E2E 的部分，但我不认为单元测试已经死了。我写了原因：https://t.co/iLJkqGIrcg
    >
    > https://t.co/iLJkqGIrcg → https://viter.dev/blog/unit-tests-ai-era/
    >
    > https://x.com/ardmn___/status/2136167621309726730

    @ardmn___ Appreciate the write-up! That's a fair point about changed test expectations being a review signal - though I'd still ask whether the signal is worth maintaining the whole unit layer vs checking the diff against the spec (and keeping contract tests on core modules). Will give your post a full read!

    @ardmn___ 感谢这篇写出来的内容！关于“测试预期发生变化本身就是一种审查信号”，这一点说得有道理——不过我仍会问，这个信号是否值得维护整个单元测试层，还是对照规格检查 diff（并在核心模块上保留契约测试）。我会把你的文章完整读一遍！

    https://x.com/e_matsyuk/status/2136176826368000357

18. 作者回复 `2136176852523721101`（2026-12-24 22:07:04 UTC+3），回复 Sébastien Lehmstedt（@slehmstedt）的评论 `2136073759370965389`（2026-12-24 15:17:25 UTC+3）：

    > @e_matsyuk When we'll written, they pair well with e2e tests. Fast, reliable, order independent. You can write them around use cases, so they are human readable, and resilient to inner use case refactoring. Use e2e for what unit can't provide : real database queries, module communication
    >
    > @e_matsyuk 写得好的时候，它们和 e2e 测试配合得很好。快、可靠、与顺序无关。你可以围绕用例来写它们，所以它们对人可读，并且能承受用例内部的重构。用 e2e 去做单元测试提供不了的事：真实的数据库查询、模块通信
    >
    > https://x.com/slehmstedt/status/2136073759370965389

    @slehmstedt When they're written around use cases and survive internal refactoring, I actually agree - that's basically the module-level contract test I kept in the article. It's the class-by-class mock-heavy unit tests I'm ready to let go.

    @slehmstedt 当它们围绕用例来写、并且能经受内部重构时，我其实同意——这基本上就是我在文章里保留的模块级契约测试。我准备放下的，是那种逐个类、充满 mock 的单元测试。

    https://x.com/e_matsyuk/status/2136176852523721101

19. 作者回复 `2136176872664740316`（2026-12-24 22:07:09 UTC+3），回复 OneWayTrip Investing（@OnewaytripInv）的评论 `2136142219471913240`（2026-12-24 19:49:27 UTC+3）：

    > @e_matsyuk I’d rather never think about unit test
    >
    > @e_matsyuk 我宁愿永远不用去想单元测试
    >
    > https://x.com/OnewaytripInv/status/2136142219471913240

    @OnewaytripInv Same 😅 As long as E2E and alerts have my back.

    @OnewaytripInv 我也是 😅 只要 E2E 和告警能给我兜底。

    https://x.com/e_matsyuk/status/2136176872664740316

## 媒体汇总

| 编号 | 文件 | 内容 | 状态 | Drive 链接 | 源地址 |
| --- | --- | --- | --- | --- | --- |
| 01 | `01-cover.jpg` | 文章封面：R.I.P. UNIT TESTS | 已保存 | https://drive.google.com/file/d/1WJwDx0lqwwXDI3zdzDTWP1BF67V5VRFx/view | https://pbs.twimg.com/media/HaPAQh0XkAAGwLr.jpg |
| 02 | `02.jpg` | 正文配图：The Classic Testing Pyramid | 已保存 | https://drive.google.com/file/d/1dIR8tjxvtbG3-GAYyr7h03iJH3HjfRaT/view | https://pbs.twimg.com/media/HaPARC-W8AAcmV9.jpg |
| 03 | `03.jpg` | 正文配图：The Testing Pyramid in the AI Era | 已保存 | https://drive.google.com/file/d/1T4tOm3f_vsxTazTiy6DXlgUZkJphV0AW/view | https://pbs.twimg.com/media/HaPARkLXMAA1Yqg.jpg |
| 04 | `04-comment-gif-preview.jpg` | 评论 @Marsianin781177 所附 GIF 的预览图；GIF 未下载 | 已保存（预览图） | https://drive.google.com/file/d/1nzqm19XOe3iml42Lt2SMV777GZakfaVM/view | https://pbs.twimg.com/tweet_video_thumb/HaQhNAIW8AAEm9s.jpg |

- 文章静态图 3 张：已保存。
- 评论 GIF：未下载，预览图已保存。GIF 源：https://video.twimg.com/tweet_video/HaQhNAIW8AAEm9s.mp4
- 音频：无。
- 图面文字均清晰可读，没有被边缘裁切或字迹过小而无法转录的情况。
