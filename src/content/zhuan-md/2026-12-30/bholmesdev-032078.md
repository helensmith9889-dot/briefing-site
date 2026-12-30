---
date: "2026-12-30"
slug: bholmesdev-032078
title: "该改进智能体的验证循环了"
canonicalUrl: "https://x.com/BHolmesDev/status/2138010573598032078"
authorHandle: "BHolmesDev"
authorName: "Ben Holmes"
sourceUrl: "https://x.com/BHolmesDev"
originalFilename: "该改进智能体的验证循环了（It's time to fix your agent's verification loop）.md"
classification: "Agent"
lang: "en"
---

- **版本：** v1

It's time to fix your coding agent's verification loop.  
现在是时候修复你的编程智能体的验证循环了。

Here's how to make your tests:  
以下是让你的测试具备以下特点的方法：

- Lean: Cover just the essentials  
- 精简：只覆盖最基本的内容

- Fast: Speed up your linters and test runners  
- 快速：加快代码检查工具和测试运行器的速度

- Robust: fill coverage gaps with QA agents, property tests, and formal verification https://t.co/VYpWnvvU0c  
- 稳健：用 QA 智能体、属性测试和形式化验证填补覆盖空白 https://t.co/VYpWnvvU0c

主帖链接展开：https://x.com/i/article/2138005409021763584

## X Article 正文

### It's time to fix your agent's verification loop  
### 该改进智能体的验证循环了

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/01-封面.png)

图说明：文章封面：黑色背景上的迷宫，一条白色虚线路径穿过 agent 和 verification 区域，并最终延伸到右侧。

agent  
智能体

verification  
验证

Verification is the single biggest contributor to the code review bottleneck.  
验证是造成代码审查瓶颈的最大单一因素。

This is the conclusion our team reached a couple months ago. We automated coding effectively, but when reviewing the output on the other side… we just couldn’t trust hitting “merge” with the information our agents gave us.  
这是我们团队几个月前得出的结论。我们有效地实现了编码自动化，但在审查另一端的输出时……凭借智能体给我们的信息，我们就是不敢点击“合并”。

The main reason was distrust in our test suite. Were tests covering the right areas? Did the agent try this out before showing it to me? And are there better ways to test agent output, beyond unit, integration, and E2E?  
主要原因是不信任我们的测试套件。测试覆盖的是正确的领域吗？智能体在把结果展示给我之前试用过吗？除了单元测试、集成测试和端到端测试，还有更好的方法来测试智能体的输出吗？

If you’ve been wondering about this, it’s time to improve your agent verification loop. This post will cover three areas you can improve today, making your tests lean, fast, and robust:  
如果你也一直在思考这个问题，现在是时候改进你的智能体验证循环了。本文将介绍三个你今天就可以改进的方面，让你的测试变得精简、快速且稳健：

Lean: Trim your test suite down to the essentials by designing those tests around behavior worth verifying, and removing unnecessary noise.  
精简：围绕值得验证的行为设计测试，并去除不必要的噪声，从而把测试套件精简到只剩最基本的内容。

Fast: Optimize the performance of your linter and test runner so agents can inexpensively verify their work on every turn of a conversation.  
快速：优化代码检查工具和测试运行器的性能，让智能体能够以低成本在对话的每一轮中验证自己的工作。

Robust: Fill remaining coverage gaps by testing the rules that govern your application, from QA agents to property checking to formal verification methods.  
稳健：通过测试支配应用行为的规则来填补剩余的覆盖空白，手段包括 QA 智能体、属性检查以及形式化验证方法。

### TL;DR  
### 太长不看版

To trust agents at the code review step, you need stronger verification across the board: unit, integration, E2E, QA testing, and formal verification methods. We’ll dive deep on each component throughout this article, but here’s a checklist you can share with your team:  
要在代码审查步骤信任智能体，你需要全面加强验证：单元测试、集成测试、端到端测试、QA 测试以及形式化验证方法。本文将深入探讨各个组成部分，下面先给出一份你可以与团队分享的检查清单：

Trim the “weeds” from your test suite garden. Agents mimic the test practices they see, so make sure your codebase’s tests are worth copying. Use Matt Pocock’s /tdd skill to uncover poor patterns and strip tests down to their essentials. For us, this meant deleting tests that were tightly coupled to the implementation, and covering critical funnels like pricing and signup with good E2E testing tools like Playwright.  
清除测试套件花园里的“杂草”。智能体会模仿它们看到的测试实践，所以要确保你代码库中的测试值得复制。使用 Matt Pocock 的 /tdd 技能找出不良模式，并把测试精简到最基本的内容。对我们来说，这意味着删除与实现紧密耦合的测试，并使用 Playwright 等优秀的端到端测试工具覆盖定价和注册等关键流程。

Speed up your linter and test runner. Agents run tests at each turn of a conversation, so make sure they run fast enough to keep you in flow. For web apps in particular, start by migrating old libraries like Jest to modern tools like Vitest. For linting, enable caching if your linter supports it (see eslint --cache), and offload rules to faster options like Oxlint or Biome for web development. Finally, have an agent hillclimb on your CI time to find the right amount of parallelization to speed things up.  
加快代码检查工具和测试运行器的速度。智能体在对话的每一轮都会运行测试，所以要确保测试运行得足够快，让你保持流畅的工作节奏。尤其是对于 Web 应用，先把 Jest 等旧库迁移到 Vitest 等现代工具。对于代码检查，如果你的检查工具支持缓存，就启用它（参见 eslint --cache），并将规则交给更快的选项，例如 Web 开发中的 Oxlint 或 Biome。最后，让一个智能体对你的 CI 耗时进行爬山式优化，以找到合适的并行程度来加快速度。

Set up a QA agent. It’s easier to trust agent PRs when they can QA their own work. Set up a computer use agent with access to your staging environment, and have it click through common user flows to test new features and roll back issues before they reach production. Warp Factories helps with computer use and cloud sandboxing.  
设置一个 QA 智能体。当智能体能够自行对工作进行质量检查时，就更容易信任它们的 PR。设置一个可以访问预发布环境的计算机操作智能体，让它逐步点击常见的用户流程，测试新功能，并在问题进入生产环境之前回滚。Warp Factories 可以帮助实现计算机操作和云端沙箱。

Use robust verification tools. Standard tests only go as far as the edge cases you can think of. Now, there are tools that can consider many thousands of scenarios before you ship. Property testing methods like fast-check and Go fuzzing are a great starting point, while model checkers like TLA+ are worth exploring for mission-critical backends to uncover race conditions.  
使用稳健的验证工具。标准测试只能覆盖你能想到的边界情况。现在，有些工具可以在发布前考虑成千上万种场景。fast-check 和 Go 模糊测试等属性测试方法是很好的起点，而对于关键任务型后端，值得探索 TLA+ 等模型检查器来发现竞态条件。

Understand the frontier of programming languages. There are new programming languages that build faster, mathematically verified code like Bend and Rattle. It’s too early to migrate to these languages in my opinion, but in the coming year, I suspect full-scale language migrations will be at the top of most teams’ “investigate this” lists.  
了解编程语言的前沿。一些新的编程语言能够构建更快、经过数学验证的代码，例如 Bend 和 Rattle。在我看来，现在迁移到这些语言还为时过早，但我猜想，在未来一年里，全面的编程语言迁移将位列大多数团队“需要研究”清单的前列。

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/05-文章-04.jpg)

图说明：三项测试改进的总览信息图：精简、快速和稳健，稳健部分又包括 QA 智能体、属性测试和模型检查器。图中的 Markdown 测试样本符号包括：`**a**`、`_6_`、`[x]`、`a!`、`~~b~~`、`#`、`` `x` ``、`a b`、`(y)`。

1 Make it lean  
1 让测试精简

Remove brittle tests  
删除脆弱的测试

× Tightly coupled to implementation  
× 与实现紧密耦合

× Testing the wrong thing  
× 测试了错误的内容

× Purely tautological  
× 纯粹同义反复

Test critical flows  
测试关键流程

✓ Model the environment closely  
✓ 紧密模拟实际环境

✓ Use real E2E libraries, not brittle mocks  
✓ 使用真正的端到端测试库，而不是脆弱的模拟

2 Make it fast  
2 让测试快速

Upgrade legacy libraries  
升级旧版库

Jest → Vitest  
Jest → Vitest（测试运行器迁移）

ESLint → Oxlint  
ESLint → Oxlint（代码检查工具迁移）

TypeScript v5 → v7  
TypeScript v5 → v7（版本升级）

Speed up the toolchain  
加快工具链速度

Parallelize and shard test runners  
并行化测试运行器并进行分片

Use caching  
使用缓存

Rewrite lint checks for faster libraries  
针对更快的库重写代码检查

3 Make it robust  
3 让测试稳健

QA agent  
QA 智能体

Pre-merge: Use computer-use tools in mock environments to verify the full-stack experience works.  
合并前：在模拟环境中使用计算机操作工具，验证全栈体验是否正常。

Post-merge: Run agents in a production-like staging environment with test credentials. Issues lead to revert PRs  
合并后：使用测试凭据，在类似生产环境的预发布环境中运行智能体。发现问题会触发回滚 PR

Preview  
预览

Staging  
预发布环境

Property tests  
属性测试

fast-check, Go fuzzing  
fast-check、Go 模糊测试

Define rules that must hold for all cases.  
定义在所有情况下都必须成立的规则。

Let the property checker generate cases to find ones that break the rule.  
让属性检查器生成测试用例，以找出打破规则的用例。

Model checkers  
模型检查器

TLA+, TLA-ts  
TLA+、TLA-ts（模型检查工具）

Model your application as a state machine  
将你的应用建模为状态机

Define rules that the machine must follow  
定义状态机必须遵循的规则

Let the model checker walk through every sequence of events to find cases that break  
让模型检查器遍历每一个事件序列，以找出打破规则的情况

Initial state  
初始状态

Rule violated  
违反规则

### Make it lean: trim your test suite to the essentials  
### 让测试精简：把测试套件精简到最基本的内容

Agents love writing tests. More specifically, they love copying whatever testing patterns already exist in your codebase.  
智能体很喜欢写测试。更具体地说，它们喜欢复制你代码库中已经存在的任何测试模式。

In the best case, agents will mimic best practices and ensure every PR is well tested. In the worst case, you’ll find a sprawl of noisy unit tests and inaccurate mock environments that slow your agents down, all without really validating their code works as expected.  
在最好的情况下，智能体会模仿最佳实践，并确保每个 PR 都经过充分测试。在最坏的情况下，你会发现大量噪声单元测试和不准确的模拟环境四处蔓延，拖慢智能体的速度，而且根本没有真正验证其代码能否按预期工作。

Our team was definitely suffering from the sprawl. On our marketing site, where non-developers have been shipping changes with agents over the past few months, an audit turned up hundreds of test files that brought little to no value, while adding an extra 2-3 minutes of checks to each turn of a conversation.  
我们团队无疑正深受这种蔓延之苦。在我们的营销网站上，过去几个月里非开发人员一直使用智能体发布更改；一次审计发现了数百个几乎没有价值的测试文件，同时还让对话的每一轮额外增加了 2-3 分钟的检查时间。

This led our designers to stop using agents to try new ideas; the iteration loop was just too slow.  
这导致我们的设计师停止使用智能体尝试新想法；迭代循环实在太慢了。

So, we set out to slim down the testing loop to its essentials. These were the most common failure modes we needed to fix, which you may find in your own full-stack web apps as well:  
于是，我们着手把测试循环精简到最基本的内容。以下是我们需要修正的最常见问题类型，你可能也会在自己的全栈 Web 应用中发现这些问题：

Tests tightly coupled to the implementation: This was the largest bucket, with tests reaching into the internals of an app’s functions instead of testing external behavior. For our marketing site, these tests usually asserted that pages rendered the exact HTML and CSS their React components promised to render, like a snapshot test stitched together with CSS regexes and HTML renderers. These tests were, of course, very brittle, and would need to be rewritten as we evolved the contents of each page. We decided to drop them all.  
与实现紧密耦合的测试：这是最大的一类，这些测试深入应用函数的内部，而不是测试外部行为。对于我们的营销网站，这些测试通常会断言页面渲染出了其 React 组件所承诺的完全相同的 HTML 和 CSS，就像一个用 CSS 正则表达式和 HTML 渲染器拼接起来的快照测试。这些测试当然非常脆弱，随着我们更新每个页面的内容，它们都需要重写。我们决定把它们全部删除。

Mocks that didn’t mirror production behavior: Without direction or the right libraries pre-installed, models can get… creative. For example, our marketing team wanted end-to-end testing for critical flows like the “getting started” email onboarding flow. The project didn’t have end-to-end testing set up yet, and instead of reaching for Playwright (a popular E2E testing library for web apps), the agent decided to invent its own integration tests with the libraries it had available. This led to an awkward mock-fest to emulate rendering the webpage without actually doing so, using global stubs for third-party libraries like ChiliPiper that didn’t mirror the real world. A rewrite using Playwright gave us a much more accurate, and shorter, set of assertions.  
未能反映生产环境行为的模拟：如果没有指导，也没有预先安装正确的库，模型可能会变得……很有“创意”。例如，我们的营销团队希望对关键流程进行端到端测试，比如“入门指南”电子邮件引导流程。该项目尚未设置端到端测试，而智能体没有使用 Playwright（一个流行的 Web 应用端到端测试库），而是决定用手头可用的库自行发明集成测试。这导致了一场别扭的模拟盛宴：它模拟渲染网页，却没有真正渲染，并为 ChiliPiper 等第三方库使用了无法反映现实情况的全局桩。使用 Playwright 重写后，我们得到了一组准确得多、也更简短的断言。

Testing surfaces we hadn’t agreed to test: This includes tests that could be valuable to add, but covered domains that didn’t have the value to justify the runtime. One example was our brand playground, an internal tool that doesn’t need the same testing rigor that production pages do.  
测试我们并未同意测试的部分：这包括那些添加后可能有价值、但所覆盖领域的价值不足以抵偿运行时间的测试。一个例子是我们的品牌试验平台，这是一个内部工具，不需要与生产页面相同的测试严谨程度。

Pruning these tests trimmed our marketing site’s test suite from 340 tests to 122, reducing a 102 second CI time to just 17.5 seconds (a near 6x speed increase). 102 seconds may not sound like a long time to begin with, but consider how often an agent re-runs the test suite throughout a conversation to verify its work. For our design team, it made the difference for whether they’d use agents at all.  
删减这些测试后，我们营销网站的测试套件从 340 个测试减少到 122 个，CI 时间从 102 秒缩短到仅 17.5 秒（速度提高了近 6 倍）。102 秒起初听起来可能不算长，但请考虑智能体在一次对话中为了验证自己的工作会多么频繁地重新运行测试套件。对我们的设计团队来说，这决定了他们是否还会使用智能体。

We used Matt Pocock’s /tdd skill to uncover these buckets, and we’ve added this as a skill for agents to reference going forward. Beyond the skill though, we expect benefits to come from the codebase itself showing the practices we want our agents to mimic.  
我们使用 Matt Pocock 的 /tdd 技能找出了这些问题类别，并已将其添加为一个技能，供智能体今后参考。不过，除了这个技能之外，我们还期望从代码库本身获益，即代码库展示出我们希望智能体模仿的实践。

If you also find agents writing needless tests, see if they’re copying patterns that you wouldn’t mimic yourself, and remove them before they spread. Lauren Tan calls this “gardening” and “pulling weeds,” which I quite like as a metaphor.  
如果你也发现智能体在编写不必要的测试，请查看它们是否在复制你自己都不会模仿的模式，并在这些模式扩散之前将其移除。Lauren Tan 把这称为“打理花园”和“拔除杂草”，我很喜欢这个比喻。

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/09-文章-08.jpg)

图说明：精简测试的信息图：删除脆弱的测试，并测试关键流程。

1 Make it lean  
1 让测试精简

Remove brittle tests  
删除脆弱的测试

× Tightly coupled to implementation  
× 与实现紧密耦合

× Testing the wrong thing  
× 测试了错误的内容

× Purely tautological  
× 纯粹同义反复

Test critical flows  
测试关键流程

✓ Model the environment closely  
✓ 紧密模拟实际环境

✓ Use real E2E libraries, not brittle mocks  
✓ 使用真正的端到端测试库，而不是脆弱的模拟

### Make it fast: speed up static checks  
### 让测试快速：加快静态检查

Once you've trimmed your test suite down to the essentials, it’s time to optimize its speed to tighten that collaboration loop even further.  
一旦你把测试套件精简到最基本的内容，就该优化其速度，让协作循环更加紧凑。

This comes down to tuning the tools that run those tests, and in web development, there’s a surprising amount of low-hanging fruit. Just looking at JS libraries, 82% of developers still rely on ESLint according to this year’s State of JS survey, and 78% still use Jest over more efficient runners like Vitest.  
这归根结底是调优运行这些测试的工具，而在 Web 开发中，有多得令人惊讶的唾手可得的优化机会。仅看 JS 库，根据今年的 State of JS 调查，82% 的开发者仍依赖 ESLint，78% 的开发者仍使用 Jest，而不是 Vitest 等更高效的运行器。

On our marketing site, older TypeScript, ESLint, and Prettier setups added up to 40 to 50 seconds per pnpm lint run, and up to 100 seconds on the full-stack application powering Warp Factories. Agents love to run these checks on every turn, so it’s worthwhile to shave off as many seconds as possible. Here’s a checklist we used for our own web apps:  
在我们的营销网站上，较旧的 TypeScript、ESLint 和 Prettier 配置让每次 pnpm lint 运行耗时累积达到 40 到 50 秒，而在支撑 Warp Factories 的全栈应用上最长可达 100 秒。智能体喜欢在每一轮都运行这些检查，所以尽可能缩短每一秒都是值得的。以下是我们为自己的 Web 应用使用的检查清单：

First, turn on ESLint caching. This is the simplest improvement you can make if it’s not enabled already. Turning on caching across our repos reduced repeat runs from a minute+ to under 2 seconds.  
首先，开启 ESLint 缓存。如果尚未启用，这是你能做的最简单的改进。在我们所有代码仓库中开启缓存后，重复运行的时间从一分钟以上减少到 2 秒以内。

Next, shard and parallelize your test runners in CI. If you’re using cloud runners like GitHub Actions, you’ll need to balance CPU and memory costs for this to work well; it’s easier to parallelize unit tests in TypeScript vs. native end-to-end tests on an iOS app. Try having an agent find the right balance, setting a goal to minimize CI time with the right amount of parallelization. Then, ask for a comparison report and pick a baseline.  
其次，在 CI 中对测试运行器进行分片并并行化。如果你使用 GitHub Actions 等云端运行器，需要平衡 CPU 和内存成本才能让它良好运行；与 iOS 应用上的原生端到端测试相比，TypeScript 中的单元测试更容易并行化。可以尝试让一个智能体寻找合适的平衡点，设定目标为通过适当程度的并行化来最小化 CI 时间。然后，要求它给出一份对比报告，并选定一个基准。

Finally, delegate standard checks to Rust-based linters like Oxlint or Biome. ESLint runs in JavaScript, which accounts for most of its runtime cost. Modern Rust-based linters complete orders of magnitude faster. Oxlint (now past 1.0) is the closest drop-in replacement for ESLint, especially if you already bundle your applications with Vite. Biome is a notable option as well, which covers both linting and formatting in one tool.  
最后，将标准检查交给 Oxlint 或 Biome 等基于 Rust 的代码检查工具。ESLint 运行在 JavaScript 中，这造成了它的大部分运行时开销。现代基于 Rust 的代码检查工具完成速度快几个数量级。Oxlint（现已超过 1.0 版本）是最接近 ESLint 直接替代品的工具，尤其是如果你已经使用 Vite 打包应用。Biome 也是一个值得关注的选项，它在一个工具中同时涵盖代码检查和格式化。

That said, neither covers 100% of the ESLint plugin ecosystem yet, particularly React Compiler rules, Tailwind CSS, or custom internal plugins. You’ll also need to use a modern TypeScript version to use Oxlint for type-aware rules. For our codebase, we landed on a hybrid setup with Oxlint for most lint rules and ESLint for the rest.  
话虽如此，两者目前都还不能覆盖 100% 的 ESLint 插件生态，特别是 React Compiler 规则、Tailwind CSS 或自定义内部插件。你还需要使用较新的 TypeScript 版本，才能用 Oxlint 运行类型感知规则。对于我们的代码库，我们最终采用了混合配置：大多数代码检查规则使用 Oxlint，其余使用 ESLint。

These changes reduced the lint times on our largest codebase from 1 minute 14 seconds to 50 seconds from a cold cache, a 33% reduction. The React compiler’s recent port to Rust seems promising to drive this down further; 30 seconds of that linting time comes from ESLint React Compiler checks alone. Plus, a 2 second cached run with ESLint caching enabled improves agent follow-up times immensely.  
这些更改使我们最大的代码库在冷缓存下的代码检查时间从 1 分 14 秒减少到 50 秒，减少了 33%。React compiler 最近移植到 Rust，似乎有望进一步降低这一时间；其中仅 ESLint 的 React Compiler 检查就占了 30 秒。此外，启用 ESLint 缓存后，缓存运行只需 2 秒，这大大缩短了智能体后续跟进的时间。

Combine a trimmed test suite with a cached linter, and a 15-to-20-minute agent iteration can drop to just a couple of minutes.  
将精简后的测试套件与带缓存的代码检查工具结合起来，一次 15 到 20 分钟的智能体迭代可以缩短到仅几分钟。

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/06-文章-05.jpg)

图说明：加快测试速度的信息图，分为升级旧版库和加快工具链两部分。

2 Make it fast  
2 让测试快速

Upgrade legacy libraries  
升级旧版库

Jest → Vitest  
Jest → Vitest（测试运行器迁移）

ESLint → Oxlint  
ESLint → Oxlint（代码检查工具迁移）

TypeScript v5 → v7  
TypeScript v5 → v7（版本升级）

Speed up the toolchain  
加快工具链速度

Parallelize and shard test runners  
并行化测试运行器并进行分片

Use caching  
使用缓存

Rewrite lint checks for faster libraries  
针对更快的库重写代码检查

### Make it robust: QA agents, property testing, and formal verification  
### 让测试稳健：QA 智能体、属性测试和形式化验证

Alright, we’ve sped up the test suite and ensured that all coverage is high quality. Now let’s revisit that conversation about “trust.”  
好了，我们已经加快了测试套件的速度，并确保所有覆盖都是高质量的。现在让我们回到关于“信任”的讨论。

If you stop at static checks, most of your agent PRs will include a line like this:  
如果你止步于静态检查，你的大多数智能体 PR 都会包含这样一行：

Testing: Ran 141 tests, 100% passing.  
测试：运行了 141 个测试，100% 通过。

Is that enough for you to trust hitting “merge?” For most changes, probably not. These are some of the questions that we had:  
这足以让你放心地点击“合并”吗？对大多数更改来说，可能不够。以下是我们当时的一些问题：

Do these tests exhaust every possible scenario?  
这些测试穷尽了每一种可能的场景吗？

Did the design of frontend changes match our expectations?  
前端更改的设计符合我们的预期吗？

If there’s a problem, will someone be able to catch it?  
如果出现问题，会有人能够发现它吗？

To address these, you’ll need to go beyond the old test pyramid of “unit -> integration -> E2E.” We’ll cover a few ideas here:  
为了解决这些问题，你需要超越“单元测试 -> 集成测试 -> 端到端测试”这一传统测试金字塔。这里我们将介绍几种思路：

Automated QA to have agents explore apps, pre and post merge, to uncover bugs in end-to-end flows  
自动化 QA：让智能体在合并前后探索应用，以发现端到端流程中的缺陷

Property testing to go from testing edge cases to defining “rules” that guide how your app behaves  
属性测试：从测试边界情况，转向定义指导应用行为的“规则”

Formal verification to make the wrong outcome mathematically impossible (yes, really)  
形式化验证：使错误的结果在数学上不可能发生（是的，真的）

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/07-文章-06.jpg)

图说明：提高测试稳健性的信息图，分为 QA 智能体、属性测试和模型检查器三栏。图中的 Markdown 测试样本符号包括：`**a**`、`_6_`、`[x]`、`a!`、`~~b~~`、`#`、`` `x` ``、`a b`、`(y)`。

3 Make it robust  
3 让测试稳健

Preview  
预览

Staging  
预发布环境

QA agent  
QA 智能体

Pre-merge: Use computer-use tools in mock environments to verify the full-stack experience works.  
合并前：在模拟环境中使用计算机操作工具，验证全栈体验是否正常。

Post-merge: Run agents in a production-like staging environment with test credentials. Issues lead to revert PRs  
合并后：使用测试凭据，在类似生产环境的预发布环境中运行智能体。发现问题会触发回滚 PR

Property tests  
属性测试

fast-check, Go fuzzing  
fast-check、Go 模糊测试

Define rules that must hold for all cases.  
定义在所有情况下都必须成立的规则。

Let the property checker generate cases to find ones that break the rule.  
让属性检查器生成测试用例，以找出打破规则的用例。

Initial state  
初始状态

Rule violated  
违反规则

Model checkers  
模型检查器

TLA+, TLA-ts  
TLA+、TLA-ts（模型检查工具）

Model your application as a state machine  
将你的应用建模为状态机

Define rules that the machine must follow  
定义状态机必须遵循的规则

Let the model checker walk through every sequence of events to find cases that break  
让模型检查器遍历每一个事件序列，以找出打破规则的情况

### Navigate the app with computer-use QA agents  
### 使用计算机操作 QA 智能体浏览应用

The first step to tighter coverage is giving agents a way to verify their work. This means sandboxing locally or in the cloud, and standing up a predictable environment in that sandbox with the tools to navigate the same way an engineer would.  
提高覆盖严谨度的第一步，是给智能体提供一种验证自身工作的方式。这意味着在本地或云端建立沙箱，并在该沙箱中搭建一个可预测的环境，提供与工程师相同的浏览工具。

For a full-stack web application, that means:  
对于全栈 Web 应用，这意味着：

Standing up a staging database you wouldn’t mind an agent navigating.  
搭建一个你不介意让智能体浏览的预发布数据库。

Giving the agent auth permissions to click around the built application, isolating agent test accounts to manage what they can access.  
授予智能体进行身份验证并在已构建的应用中点击操作的权限，隔离智能体测试账户，以管理它们能访问的内容。

Providing a browser and computer use tools to walk around the site, take screenshots, and ideally, record end-to-end user flows for human review. This is baked into most modern agent harnesses, including Warp Factories.  
提供浏览器和计算机操作工具，用于浏览网站、截取屏幕截图，并最好能录制端到端用户流程供人工审查。包括 Warp Factories 在内的大多数现代智能体运行框架都内置了这些功能。

The trickiest part is giving the agents a production-grade environment to test the application as a QA tester might. We needed to consider authentication gateways, mocking calls to external services like Slack or Linear, and even granting the agent test credits via Stripe to send requests against our agentic features.  
最棘手的部分是为智能体提供一个生产级环境，让它们像 QA 测试人员那样测试应用。我们需要考虑身份验证网关、模拟对 Slack 或 Linear 等外部服务的调用，甚至通过 Stripe 为智能体提供测试额度，以便向我们的智能体功能发送请求。

Ideally, the agent will run its proposed changes in this production-grade environment before merging, posting live recordings to verify its work. For us, it was prohibitively expensive to stand up a preview of our staging deployment for every PR branch, so we use a hybrid approach:  
理想情况下，智能体会在合并前于这个生产级环境中运行其提出的更改，并发布实时录制内容来验证其工作。对我们来说，为每个 PR 分支搭建一个预发布部署的预览版本成本高得无法承受，所以我们采用了一种混合方案：

Pre-merge, have agents set up a mock environment (similar to what we’d use for local development) to verify their work and publish screenshots and recordings to every PR. This means authentication and agentic features are all mocked out. Still, it verifies that the frontend matches our design expectations, and business logic is fully functional.  
合并前，让智能体搭建一个模拟环境（类似于我们用于本地开发的环境）来验证其工作，并在每个 PR 中发布截图和录制内容。这意味着身份验证和智能体功能全部都是模拟的。不过，这仍然能验证前端是否符合我们的设计预期，以及业务逻辑是否完全正常。

Post-merge, run an agent against our live staging deployment to verify the change end-to-end. For us, this introduces logins and agentic features of our app using a Stripe test account. If it finds any show-stoppers, that agent can open a clean revert PR before those staging changes land in production.  
合并后，运行一个智能体，针对我们实际运行的预发布部署进行端到端更改验证。对我们来说，这会引入登录功能，以及使用 Stripe 测试账户运行我们应用的智能体功能。如果它发现任何严重阻碍性问题，该智能体可以在这些预发布更改进入生产环境之前创建一个干净的回滚 PR。

For simpler surfaces like a marketing site, you may move all of this verification to a pre-merge step. The goal is to ensure that agents a) have some way to QA what users will do as closely as possible, and b) have the tools to roll back issues before they hit production.  
对于营销网站等较简单的应用界面，你可以将所有这些验证都移到合并前的步骤。目标是确保智能体 a）有某种方式尽可能贴近用户实际操作地进行 QA，以及 b）拥有在问题进入生产环境之前进行回滚的工具。

We’ve modeled this flow in our own team’s setup using a Factory Blueprint, an open-source specification to define the steps an agent should follow and how tasks should be delegated across cloud sandboxes. When a PR is merged, we trigger a “post merge live QA” agent with access to our staging environment, and allow it to open revert PRs when problems are discovered:  
我们使用 Factory Blueprint 在自己团队的配置中对这一流程进行了建模。Factory Blueprint 是一个开源规范，用于定义智能体应遵循的步骤，以及任务应如何在云端沙箱之间分配。当一个 PR 被合并时，我们会触发一个可访问预发布环境的“合并后实时 QA”智能体，并允许它在发现问题时创建回滚 PR：

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/03-文章-02.jpg)

图说明：Factory Blueprint 工作流界面截图，左侧为合并后实时 QA、合并关卡、功能开关和结束节点，右侧显示选中节点的配置与转移关系。

End  
结束

Orchestrated by foreman  
由 foreman 编排

merge-gate  
合并关卡（节点名称）

4 runs  
4 次运行

Orchestrated by merge-gate  
由合并关卡编排

post-merge-live-qa  
合并后实时质量检查（节点名称）

0 runs  
0 次运行

Orchestrated by foreman  
由 foreman 编排

prod-feature-flag-wakeup  
生产环境功能开关唤醒（节点名称）

0 runs  
0 次运行

Orchestrated by foreman  
由 foreman 编排

End  
结束

1 run  
1 次运行

post-merge-live-qa  
合并后实时质量检查（节点名称）

Shared  
已共享

post-merge-live-qa  
合并后实时质量检查（节点名称）

Wait for staging rollout, verify the merged warp-server changes in isolation, report outcomes, and route confirmed eligible failures to auto-revert.  
等待预发布环境部署，在隔离环境中验证已合并的 warp-server 更改，报告结果，并将已确认且符合条件的故障转交自动回滚。

Config  
配置

Runs  
运行记录

Worker  
工作节点

foreman  
工头（节点名称）

Prompt  
提示词

The original foreman drives this stage. Read `post-…  
原来的 foreman 驱动此阶段。阅读 `post-…（截图中此处被截断）

Transitions  
状态转移

3  
3

post-merge-live-qa → engineering  
合并后实时质量检查 → 工程

post-merge-live-qa → prod-feature-flag-wakeup  
合并后实时质量检查 → 生产环境功能开关唤醒

post-merge-live-qa → End  
合并后实时质量检查 → 结束

Here’s an interactive Factory Blueprints demo if you want to learn more about it.  
如果你想进一步了解，这里有一个交互式 Factory Blueprints 演示。

### Close the 90%-to-99% testing gap with property testing  
### 用属性测试缩小从 90% 到 99% 的测试差距

Everything we’ve explored so far tries to verify the app works as expected using discrete flows:  
到目前为止，我们探讨的所有内容都试图使用离散的流程来验证应用是否按预期工作：

Write a unit test that asserts X case always passes  
编写一个单元测试，断言 X 情况始终通过

Write an E2E test that asserts X user flow always works  
编写一个端到端测试，断言 X 用户流程始终正常工作

QA X user flow and try a few divergent paths to see if bugs emerge  
对 X 用户流程进行 QA，并尝试几条不同的路径，看是否会出现缺陷

As we verify cases like this, we’re slowly uncovering the “bad states” our application can be in to prevent those states from happening.  
随着我们验证这类情况，我们会逐渐发现应用可能处于的“不良状态”，以防止这些状态发生。

With enough reps, we may uncover 80-90% of these “bad states” and fix them in code. This was SOTA for software development up until now.  
经过足够多次的重复，我们可能会发现其中 80-90% 的“不良状态”，并在代码中修复它们。这是迄今为止软件开发的最先进水平。

But now that agents are capable enough to code anything we ask… are there ways to get closer to 100%?  
但现在，智能体已经有能力编写我们要求的任何代码……有没有办法更接近 100% 呢？

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/08-文章-07.png)

图说明：尚未加入属性检查时的不良状态验证覆盖图，共 20 个格子，其中 8 个格子未覆盖。

Bad states to verify  
待验证的不良状态

S  
S：静态测试（格子标记）

Q  
Q：质量检查（格子标记）

U  
U：用户反馈（格子标记）

–  
–：未覆盖（格子标记）

S Static tests 7  
S 静态测试 7

Q QA 3  
Q 质量检查 3

U User feedback 2  
U 用户反馈 2

– Uncovered 8  
– 未覆盖 8

Turns out, there’s a number of tools that have existed for engineers to close the test coverage gap - they’ve just been prohibitively expensive or too complex for most teams to consider.  
事实证明，工程师早已有许多工具可以用来弥补测试覆盖差距——只是这些工具的成本高得难以承受，或者过于复杂，以至于大多数团队不会考虑使用。

The simplest of these is property testing, particularly using sampling libraries like fast-check in JavaScript or fuzzing in Golang. Property tests let you define “properties” or “rules” that govern how your app functions, where a property must always hold true for any given input.  
其中最简单的是属性测试，尤其是使用 JavaScript 中的 fast-check 等采样库，或 Golang 中的模糊测试。属性测试让你能够定义支配应用如何运行的“属性”或“规则”，其中一个属性对于任意给定输入都必须始终成立。

Take this example property that may govern how a Markdown editor functions:  
以下面这个可能支配 Markdown 编辑器运行方式的属性为例：

The serializer should always convert Markdown -> HTML -> Markdown without data loss.  
序列化程序应始终能够将 Markdown -> HTML -> Markdown 进行转换，且不丢失数据。

You could define thousands of scenarios and edge cases by hand to verify if this holds true. But it's hard for you and for agents (today at least) to exhaust them all by hand. You’d need to consider every possible combination of Markdown syntax symbols, which explodes exponentially the more symbols you support.  
你可以手动定义数千种场景和边界情况，以验证这一属性是否成立。但对你和智能体来说（至少在今天），手动穷尽所有这些情况都很困难。你需要考虑 Markdown 语法符号的每一种可能组合，而随着你支持的符号增多，组合数量会呈指数级爆炸增长。

This is where a sampling library like fast-check comes in. This checker lets you start by defining a rule as we’ve done above, and hand it a dictionary of all of the possible values it should try and use to “break” that rule. In our case, this would be the set of Markdown syntax symbols to try, special characters to consider, and the overall number of documents to test. Think of this like a fancy unit test generator that can ramp through thousands of possibilities programmatically. As the checker runs, it will narrow down a wide sample set to a subset of counterexamples that break the rule.  
这时就需要 fast-check 这样的采样库了。这个检查器让你可以先像上面那样定义一条规则，然后交给它一个字典，其中包含它应该尝试并用来“打破”该规则的所有可能值。在我们的例子中，这将是要尝试的 Markdown 语法符号集合、要考虑的特殊字符，以及要测试的文档总数。你可以把它看作一个高级的单元测试生成器，能够以编程方式快速遍历数千种可能性。随着检查器运行，它会将广泛的样本集缩小为一组打破该规则的反例。

This example asserts that any Markdown document can survive a serialization round trip, sampling 5000 documents with a variety of formatting marks and special characters:  
这个示例断言任何 Markdown 文档都能经受一次序列化往返转换，并对 5000 个包含各种格式标记和特殊字符的文档进行采样：

~~~typescript
import fc from "fast-check";
import { describe, it } from "vitest";

const literal = fc.string({
  unit: fc.constantFrom("a", "b", " ", "é", "📝", "*", "_", "~", "`", "[", "]", "(", ")", "#", "!"),
  minLength: 1,
  maxLength: 40,
});

describe("Markdown serialization properties", () => {
  it("preserves literal punctuation as text across a round trip", () => {
    fc.assert(
      fc.property(
        literal.map((v) => v.trim()).filter(Boolean),
        (value) => {
          expectInlineRoundTrip([text(value)]);
        },
      ),
      { numRuns: 5_000 },
    );
  });
});
~~~

代码中的文字说明翻译（代码本身保留原文）：

Markdown serialization properties  
Markdown 序列化属性

preserves literal punctuation as text across a round trip  
在往返转换中将标点原样保留为文本

Running this test against a real Markdown editor I’ve built called Hubble.md uncovered 8 edge cases right away, one being deceptively simple: saving a file with a single # character at the start of a paragraph.  
针对我开发的一个真实 Markdown 编辑器 Hubble.md 运行这个测试，立刻发现了 8 个边界情况，其中一个看似简单得出人意料：保存一个在段落开头只有单个 # 字符的文件。

Of course, fuzz checkers are only as good as the rules you have defined, the breadth of the dictionary, and the number of samples you test. But they’re an invaluable and cheap tool to stress test backend services and discrete functions like our serializer here. This is why backend languages like Golang have built-in utilities for this; Go fuzzing is a mainstay for our security team.  
当然，模糊检查器的效果取决于你所定义的规则、字典的广度以及测试样本的数量。但它们是极其宝贵且成本低廉的工具，可用于对后端服务和像这里的序列化程序这样的独立函数进行压力测试。这就是为什么 Golang 等后端语言内置了用于此目的的工具；Go 模糊测试是我们安全团队的主要手段之一。

### Model-checking race conditions with TLA+  
### 使用 TLA+ 对竞态条件进行模型检查

With property checking in place, our test coverage map should have more states uncovered:  
有了属性检查，我们的测试覆盖图应当能发现更多状态：

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/04-文章-03.png)

图说明：加入属性检查后的不良状态验证覆盖图，共 20 个格子，其中仅 1 个格子未覆盖。

Bad states to verify  
待验证的不良状态

S  
S：静态测试（格子标记）

P  
P：属性检查（格子标记）

Q  
Q：质量检查（格子标记）

U  
U：用户反馈（格子标记）

–  
–：未覆盖（格子标记）

S Static tests 7  
S 静态测试 7

Q QA 3  
Q 质量检查 3

U User feedback 2  
U 用户反馈 2

P Property checks 7  
P 属性检查 7

– Uncovered 1  
– 未覆盖 1

Still, this leaves a gap for the last mile of logic that thousands of samples can’t catch. On mission-critical systems, passing 10,000 generated cases might still keep you up at night wondering whether the production incident sits on sample 10,001.  
不过，这仍然给最后一段逻辑留下了空白，而这些逻辑是数千个样本无法捕捉的。在关键任务型系统中，通过 10,000 个生成的测试用例，可能仍会让你彻夜难眠，担心生产事故就发生在第 10,001 个样本上。

That's why foundational systems like AWS S3 lean on formal verification: a way to mathematically prove that a rule holds for every reachable state, rather than relying on random sampling.  
这就是为什么 AWS S3 等基础系统依赖形式化验证：一种以数学方式证明某条规则对每个可达状态都成立的方法，而不是依赖随机采样。

One of the most battle-tested ways to do this is model checking using tools like TLA+. This tool focuses on sequences of events, making it a great fit for testing against race conditions in backend systems.  
实现这一点的最久经考验的方法之一，是使用 TLA+ 等工具进行模型检查。这个工具专注于事件序列，因此非常适合测试后端系统中的竞态条件。

Similar to property testing, model checking lets you define rules (called invariants in TLA+) that govern your application, and uses a model checker called TLC to find cases that break those rules. But to ensure that the model checker can test every case, instead of an arbitrary sample, we need to introduce a new concept: the model.  
与属性测试类似，模型检查让你能够定义支配应用的规则（在 TLA+ 中称为不变式），并使用一个名为 TLC 的模型检查器来找出打破这些规则的情况。但为了确保模型检查器能够测试每一种情况，而不是任意样本，我们需要引入一个新概念：模型。

Think of models as state machines, with sets of actions you can perform to move from one state to the next. The model checker will test all possible sequences of those actions within a given bound, and check whether each state of the app matches what we expect.  
把模型看作状态机，其中包含一组你可以执行的动作，以便从一个状态转移到下一个状态。模型检查器会测试给定界限内这些动作的所有可能序列，并检查应用的每个状态是否符合我们的预期。

For example, say we add a cloud sync service to our Markdown editor from earlier so notes stay in sync across multiple devices. Each device can edit files locally while offline, then sync its changes with a central server once it reconnects.  
例如，假设我们给前面提到的 Markdown 编辑器添加一个云同步服务，使笔记在多个设备之间保持同步。每个设备都可以在离线时于本地编辑文件，然后在重新连接后将其更改同步到中央服务器。

When two devices edit the same file, there's one invariant we always want our sync engine to follow:  
当两个设备编辑同一个文件时，有一条不变式是我们始终希望同步引擎遵循的：

Syncing a note should never silently overwrite an unseen edit from another device. Keep both versions using a conflict file.  
同步笔记时，绝不应悄无声息地覆盖来自另一台设备的、尚未看到的编辑。应使用冲突文件保留两个版本。

There’s a few actions we can model to test this, where (client) is the device that fires the action:  
我们可以对几个动作进行建模来测试这一点，其中 (client) 是触发该动作的设备：

Edit(client) - modify the file locally  
Edit(client) - 在本地修改文件

SyncRead(client) - pull the latest changes from the server  
SyncRead(client) - 从服务器拉取最新更改

SyncWrite(client) - push the updated state back to the server  
SyncWrite(client) - 将更新后的状态推送回服务器

There’s also a few states these actions could affect in our app:  
这些动作还可能影响我们应用中的一些状态：

server { content, version } - the state of a given note on the server  
server { content, version } - 某条给定笔记在服务器上的状态

local(client) { content, version, isDirty } - the state of a given note on the client  
local(client) { content, version, isDirty } - 某条给定笔记在客户端上的状态

conflicts - set of conflict versions tracked  
conflicts - 记录的冲突版本集合

If we tried to verify this with property checkers like fast-check, we could fire random sequences of Edit, SyncRead, and SyncWrite calls and check the resulting state to see what breaks. But how many random samples would we need to generate to try every possible scenario? 100? 1000? 1 million? It’s possible to compute a guess, but it would probably be a much larger sample than it needs to be.  
如果我们尝试用 fast-check 等属性检查器来验证这一点，我们可以发起随机的 Edit、SyncRead 和 SyncWrite 调用序列，并检查由此产生的状态，看哪里出了问题。但我们需要生成多少个随机样本，才能尝试每一种可能的场景？100 个？1000 个？100 万个？可以计算出一个估计值，但它可能比实际需要的样本量大得多。

It helps to think of these states less like a random sequence, and more like a “graph” we can explore of all possible scenarios. As we explore, we can keep track of the state our app is in, and use this to dedupe similar outcomes and decide what to test next.  
把这些状态看作一张可以探索的、包含所有可能场景的“图”，而不是一个随机序列，会有所帮助。在探索过程中，我们可以跟踪应用所处的状态，并利用它来对相似的结果去重，以及决定下一步测试什么。

This reduces our problem space dramatically, and makes it possible to explore every scenario without guessing.  
这大大缩小了我们的问题空间，并使我们无需猜测就能探索每一种场景。

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/02-文章-01.png)

图说明：状态去重示意图：客户端 A 和客户端 B 以相反顺序编辑，最终进入同一状态，之后只需从该状态继续探索一次。

Client A edits  
客户端 A 进行编辑

Client B edits  
客户端 B 进行编辑

Client B edits  
客户端 B 进行编辑

Client A edits  
客户端 A 进行编辑

A and B both have edits  
A 和 B 都有编辑内容

Explore once from here  
从这里开始只探索一次

A set of sequences that both land on the same state. When this happens, we can  
一组最终都进入同一状态的序列。当出现这种情况时，我们可以

dedupe and continue exploring from that point.  
进行去重，并从该处继续探索。

Model checkers like TLA+ will generate and explore this graph automatically based on the states and actions you specify. That said, it’ll only exhaust all of the scenarios within the “bounds” that you set. Here are some bounds we might set for our sync engine:  
TLA+ 等模型检查器会根据你指定的状态和动作，自动生成并探索这张图。不过，它只会穷尽你设置的“界限”内的所有场景。以下是我们可能为同步引擎设置的一些界限：

We want to test at least 3 clients connecting and syncing their changes at once  
我们希望测试至少 3 个客户端同时连接并同步其更改

We want to consider different timing scenarios, where one client could cycle through an “edit” and a “sync” 2 times before another client completes that cycle once  
我们希望考虑不同的时序场景，其中一个客户端可能在另一个客户端完成一次“编辑”和“同步”循环之前，已经完成了 2 次这样的循环

You could ratchet this up to more clients and cycles depending on the load you expect that system to have. But in practice, a small scope should be sufficient to catch production failures. This follows the “small scope hypothesis” practiced by teams like AWS, where almost any concurrency bug shows up with 2-3 clients interacting at once.  
你可以根据预期该系统承受的负载，将客户端和循环的数量进一步提高。但在实践中，较小的范围应该就足以发现生产环境中的故障。这遵循了 AWS 等团队所实践的“小范围假设”，即几乎任何并发缺陷都会在 2-3 个客户端同时交互时显现出来。

Running a TLA+ model of a real sync service I’ve been building, I uncovered a few examples where the app was incorrectly losing edits without generating a conflict file. It also caught a race condition where a local save could wipe out remote edits without the user noticing. TLC explored 46,826 states to figure this out, and I would have needed 46,826 matching unit tests, or hundreds of thousands of property check runs, to reach that conclusion otherwise.  
我运行了一个用 TLA+ 编写的模型，对应我一直在构建的一个真实同步服务，发现了几个应用错误地丢失编辑内容、却没有生成冲突文件的例子。它还捕捉到了一个竞态条件：本地保存可能在用户不知情的情况下清除远程编辑。TLC 探索了 46,826 个状态才找出这些问题；否则，我需要 46,826 个对应的单元测试，或者数十万次属性检查运行，才能得出这一结论。

Before adopting TLA+ right away, there are drawbacks to TLA+ worth keeping in mind:  
在立即采用 TLA+ 之前，TLA+ 有一些缺点值得牢记：

Models can drift from production code: Traditional checkers like TLA+ use their own specification language (.tla files run on a Java checker) separate from your app. This is like checking a “blueprint” of your app rather than the underlying code, and you’ll need to keep the two in sync as your backend evolves. Newer projects like TLA-ts are starting to close this gap for web projects by transpiling application code directly into TLA+.  
模型可能与生产代码逐渐偏离：TLA+ 等传统检查器使用自己的规范语言（.tla 文件在 Java 检查器上运行），与你的应用是分开的。这就像检查应用的“蓝图”，而不是底层代码，并且你需要随着后端的演进而保持两者同步。TLA-ts 等较新的项目正开始通过将应用代码直接转译为 TLA+，来为 Web 项目弥合这一差距。

Checkers only guard the rules you define: Just like fast-check, model checkers are only as good as the rules you come up with. Still, defining high-level rules for how a system should behave is far easier than dreaming up thousands of failure sequences by hand.  
检查器只会守护你定义的规则：就像 fast-check 一样，模型检查器的效果取决于你想出的规则。尽管如此，为系统应如何运行定义高层规则，远比手动设想数千种故障序列容易。

### Mathematically verified code  
### 经过数学验证的代码

Once you’ve added property testing to your applications, and model checking for critical backend systems, your test coverage should be more than sufficient.  
一旦你为应用添加了属性测试，并为关键后端系统添加了模型检查，你的测试覆盖应该就绰绰有余了。

Still, you might be wondering what the future of programming looks like if we take it to its natural conclusion: verifying everything as thoroughly as possible so code just… can’t be wrong. That’s where newer programming languages like Bend and Rattle come into play.  
尽管如此，你可能想知道，如果把这件事推向其自然结局，编程的未来会是什么样子：尽可能彻底地验证一切，让代码就是……不可能出错。这正是 Bend 和 Rattle 等较新编程语言发挥作用的地方。

Bend is a new programming language that can verify, with mathematical certainty, that a function works as expected for any given input. Similar to TLA+, it uses rules (called “laws” in Bend) to understand what must hold true, and it considers every possible scenario to assert your application is sound.  
Bend 是一种新的编程语言，能够以数学上的确定性验证一个函数对任意给定输入都能按预期工作。与 TLA+ 类似，它使用规则（在 Bend 中称为“定律”）来理解必须成立的条件，并考虑每一种可能的场景，以断言你的应用是正确的。

But unlike TLA+, it isn’t limited to modeling sequences of events; it can model any line of code that you write. Bend uses mathematical proofs to accomplish this, bringing the same proof-checking approach used by math theorem provers like Lean to verify entire software programs.  
但与 TLA+ 不同，它不限于对事件序列建模；它可以为你编写的任意一行代码建模。Bend 使用数学证明来实现这一点，将 Lean 等数学定理证明器所使用的相同证明检查方法，引入到整个软件程序的验证中。

In practice, Bend lets you write your implementation using .bend files, with a compiler to bridge this code into common application languages like JavaScript. Alongside this code, you can define “laws” that this code should follow, with law blocks declaring properties that must hold across all inputs.  
在实践中，Bend 允许你使用 .bend 文件编写实现，并通过编译器将这些代码桥接到 JavaScript 等常见的应用开发语言。除了这些代码，你还可以定义这些代码应遵循的“定律”，由定律块声明在所有输入下都必须成立的属性。

I’ll confess that writing these proofs is quite tricky, and the use of a new programming syntax doesn’t help much with human understanding. Below is a sample LAWS.bend file an agent wrote for me to verify a utility for updating backlinks on a Markdown document whenever a file moves on the filesystem. This law asserts that the path is always updated correctly no matter the input:  
我得承认，编写这些证明相当棘手，而使用一种新的编程语法对人类理解也没有太大帮助。下面是一个智能体为我编写的 LAWS.bend 文件示例，用于验证一个工具：每当文件系统上的某个文件被移动时，该工具会更新 Markdown 文档上的反向链接。这条定律断言，无论输入是什么，路径总能被正确更新：

~~~
import Base
import ./paths.bend as Paths

law source_move:
  for +oldSource: Paths.Path
  for +oldLink: Paths.Link
  for +newSource: Paths.Path
  {Paths.resolve(newSource, Paths.rebase(newSource, Paths.resolve(oldSource, oldLink))) == Paths.resolve(oldSource, oldLink) : Paths.Path}
~~~

代码含义翻译（代码本身保留原文）：source_move 定律声明，对于任意旧源路径、旧链接和新源路径，从新源路径解析重新定位后的链接，所得结果始终等于从旧源路径解析原链接所得的路径。

It takes a great deal of trust in our agents to move to abstract systems like this. Still, with the right infrastructure in place (QA testing, supplementary test coverage, raw model intelligence), we may let agents write these proofs for us and trust that they’re sound. This leaves the “laws” as the final piece where human judgment is needed, leaving all of the code to the machines.  
转向这样的抽象系统，需要对我们的智能体抱有极大的信任。尽管如此，在具备合适的基础设施（QA 测试、补充测试覆盖、模型本身的智能）后，我们可以让智能体为我们编写这些证明，并相信这些证明是正确的。这样，“定律”就成了最后一处需要人类判断的部分，而所有代码都交给机器。

There are a couple of languages popping up to take this idea further, namely Anthropic’s programming language called Rattle. This language is a step up on Rust in terms of performance, while using mathematical proofs with their own proof assistant, AnTT, to verify correctness. There’s also Blood, a language from the OpenCode team that promises similar gains. I expect 2027 to be an interesting time with wildly new tools and language migrations coming within reach.  
最近出现了几种语言，试图进一步推进这一想法，主要是 Anthropic 的一种名为 Rattle 的编程语言。这种语言在性能上比 Rust 更进一步，同时使用数学证明及其自己的证明助手 AnTT 来验证正确性。还有 Blood，这是 OpenCode 团队推出的一种语言，承诺带来类似的提升。我预计 2027 年将是一个有趣的时期，全新的工具和编程语言迁移都将变得触手可及。

### Start with the lowest-hanging fruit  
### 从最容易实现的改进开始

Hopefully this gave you an idea of how to improve your verification loops today, from the simplest improvements to the most complex.  
希望本文让你了解了今天如何改进你的验证循环，从最简单的改进到最复杂的改进。

I’d suggest starting with the lowest-hanging fruit: run /tdd and remove some bad unit tests, update your linters to newer tooling, and try a property test to see what edge cases it uncovers. Then, try out some deeper testing flows, like a QA agent to click around your applications and model checks like TLA+ for especially critical systems.  
我建议从最容易实现的改进开始：运行 /tdd 并删除一些糟糕的单元测试，将代码检查工具更新为较新的工具，并尝试一个属性测试，看看它能发现哪些边界情况。然后，尝试一些更深入的测试流程，例如使用 QA 智能体在你的应用中四处点击，以及为特别关键的系统使用 TLA+ 等模型检查。

If you want to go deeper on fast-check, TLA+, and Bend, I recorded a full formal verification tutorial on YouTube. You can also check out Warp Factories (and our hands-on Warp Learn course) if you want to automate these testing flows, specifically for enforcing testing practices and setting up a QA agent.  
如果你想深入了解 fast-check、TLA+ 和 Bend，我在 YouTube 上录制了一套完整的形式化验证教程。如果你想自动化这些测试流程，特别是为了强制执行测试实践和设置 QA 智能体，你也可以看看 Warp Factories（以及我们的实操课程 Warp Learn）。

## 作者回复（按时间排序）

检索到 2 条作者回复，均为对其他用户评论的回应，未发现作者直接续写主帖的连续线程。

### 1. Ben Holmes（@BHolmesDev）

- **链接：** https://x.com/BHolmesDev/status/2138061695725785373

@asafebgi True for any tech article these days huh  
@asafebgi 如今任何技术文章都是这样，对吧

### 2. Ben Holmes（@BHolmesDev）

- **链接：** https://x.com/BHolmesDev/status/2138072364185239724

@kcwolfy_ @grok Here you go https://t.co/5hOSr6qGf6  
@kcwolfy_ @grok 给你 https://t.co/5hOSr6qGf6

![](/images/zhuan-md/2026-12-30/bholmesdev-032078/media/10-作者回复.jpg)

图说明：作者回复中附带的三项测试改进总览图，内容与文章中的图 05 基本相同，但两个文件的字节不同。图中的 Markdown 测试样本符号包括：`**a**`、`_6_`、`[x]`、`a!`、`~~b~~`、`#`、`` `x` ``、`a b`、`(y)`。

1 Make it lean  
1 让测试精简

Remove brittle tests  
删除脆弱的测试

× Tightly coupled to implementation  
× 与实现紧密耦合

× Testing the wrong thing  
× 测试了错误的内容

× Purely tautological  
× 纯粹同义反复

Test critical flows  
测试关键流程

✓ Model the environment closely  
✓ 紧密模拟实际环境

✓ Use real E2E libraries, not brittle mocks  
✓ 使用真正的端到端测试库，而不是脆弱的模拟

2 Make it fast  
2 让测试快速

Upgrade legacy libraries  
升级旧版库

Jest → Vitest  
Jest → Vitest（测试运行器迁移）

ESLint → Oxlint  
ESLint → Oxlint（代码检查工具迁移）

TypeScript v5 → v7  
TypeScript v5 → v7（版本升级）

Speed up the toolchain  
加快工具链速度

Parallelize and shard test runners  
并行化测试运行器并进行分片

Use caching  
使用缓存

Rewrite lint checks for faster libraries  
针对更快的库重写代码检查

3 Make it robust  
3 让测试稳健

QA agent  
QA 智能体

Pre-merge: Use computer-use tools in mock environments to verify the full-stack experience works.  
合并前：在模拟环境中使用计算机操作工具，验证全栈体验是否正常。

Post-merge: Run agents in a production-like staging environment with test credentials. Issues lead to revert PRs  
合并后：使用测试凭据，在类似生产环境的预发布环境中运行智能体。发现问题会触发回滚 PR

Preview  
预览

Staging  
预发布环境

Property tests  
属性测试

fast-check, Go fuzzing  
fast-check、Go 模糊测试

Define rules that must hold for all cases.  
定义在所有情况下都必须成立的规则。

Let the property checker generate cases to find ones that break the rule.  
让属性检查器生成测试用例，以找出打破规则的用例。

Model checkers  
模型检查器

TLA+, TLA-ts  
TLA+、TLA-ts（模型检查工具）

Model your application as a state machine  
将你的应用建模为状态机

Define rules that the machine must follow  
定义状态机必须遵循的规则

Let the model checker walk through every sequence of events to find cases that break  
让模型检查器遍历每一个事件序列，以找出打破规则的情况

Initial state  
初始状态

Rule violated  
违反规则

## 文章附带链接

以下为 X 接口返回的文章链接实体，已去重；接口未提供这些链接在正文中的锚点文字。

- <https://demo.warp.dev/factory/acme-engineering/blueprint>
- <https://github.com/anthropics/rattle>
- <https://lean-lang.org/>
- <https://fast-check.dev/>
- <https://www.warp.dev/factories>
- <https://biomejs.dev/>
- <https://github.com/bholmesdev/hubble.md>
- <https://playwright.dev/>
- <https://bend-lang.com/>
- <https://go.dev/doc/security/fuzz/>
- <https://lamport.azurewebsites.net/tla/tla.html>
- <https://vitest.dev/>
- <https://www.youtube.com/watch?v=V549brOY5ow>
- <https://www.aihero.dev/skills-tdd>
- <https://protocols-made-fun.com/small-scope.html>
- <https://eslint.org/docs/latest/use/command-line-interface#caching>
- <https://learntla.com/>
- <https://www.tla-ts.com/>
- <https://2026.stateofjs.com/en-US/libraries/testing/>
- <https://blood-lang.org/>
- <https://www.amazon.science/publications/using-lightweight-formal-methods-to-validate-a-key-value-storage-node-in-amazon-s3>
- <https://github.com/warpdotdev/open-factory-spec>
- <https://github.com/bendlang/bend>
- <https://docs.warp.dev/factories/use-cases/computer-use-verification/>
- <https://x.com/poteto>
- <https://oxc.rs/docs/guide/usage/linter.html>
- <https://jestjs.io/docs/snapshot-testing>
- <https://github.com/bholmesdev/hubble.md/pull/402>
- <https://www.warp.dev/learn>
- <https://2026.stateofjs.com/en-US/other-tools>
- <https://vite.dev/>
- <https://x.com/poteto/status/2090546476464451907?wN=YOOGIdqiXnQDG3o5fYM&s=20>
- <https://docs.warp.dev/factories/environments/configuring-environments/>
- <https://oxc.rs/docs/guide/usage/linter>
- <https://github.com/react/react/pull/36173>

上述 YouTube 链接是文章中的外部视频链接，未下载视频。本帖附带媒体中没有视频或音频。
