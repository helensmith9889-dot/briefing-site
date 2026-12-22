---
date: "2026-12-22"
slug: addyosmani-760171
title: "给编程 Agent 做测试"
canonicalUrl: "https://x.com/addyosmani/status/2133821323004760171"
authorHandle: "addyosmani"
authorName: "Addy Osmani"
sourceUrl: "https://x.com/addyosmani"
originalFilename: "给编程Agent做测试.md"
classification: "Agent"
---

# 给编程 Agent 做测试

- **原始标题：** Testing for coding agents
- **作者：** Addy Osmani（@addyosmani）
- **发布时间：** 2026-12-18 10:07:02（非洲/亚的斯亚贝巴时间，UTC+3；取自 X 帖 `created_at` 2026-12-18T07:07:02.000Z）
- **抓取时间：** 2026-12-22 03:28:09（非洲/亚的斯亚贝巴时间，UTC+3）
- **规范URL：** https://x.com/addyosmani/status/2133821323004760171
- **原链接：** https://x.com/addyosmani/status/2133821323004760171
- **官方 X Article：** https://x.com/i/article/2133335290442067968
- **文章标题：** Testing for coding agents
- **正文完整状态：** 完整。当前帖由公开 X API 返回的可见 `text` 仅为短链 `https://t.co/WykMiJ4ElP`（23 字符），无 `note_tweet`/`note_post` 截断。该短链展开为官方 X Article https://x.com/i/article/2133335290442067968。Article 的 `plain_text`（13792 字符，116 段 / 67 段非空）已全文收录，不编造缺失正文。英文原文逐段附中文翻译。无引用帖。`plain_text` 中没有配图插入标记（无 FFFC），即未提供配图插入偏移；封面置于文首，8 张正文配图按 `media_entities` 顺序列在正文之后，并附各自图面文字的转录与翻译，不把图注编造为正文位置。文末 Pangram 分析图（配图 1）的位置未由 API 给出。本帖与此前已归档的两条 addyosmani 帖 `x:status:2128026328871952420`、`x:status:2119332146485891501` ID 不同，新建独立条目，不覆盖旧档。
- **线程：** 按 `conversation_id:2133821323004760171` 检索会话，共 186 条（含主帖），第 9 页无结果。作者在会话中有 5 条回复，均为对评论的简短回应，不是文章正文的延续，按时间附在文末「作者在会话中的回复」，并附上各自回复的评论作为上下文。其余为其他用户的评论及 bot、Grok 的回复，不并入正文。

> 来源层次（同一份用户帖 Markdown）：
> 1. **X 帖** @addyosmani（本条目规范 URL）：可见正文仅为指向官方 X Article 的短链。
> 2. **本帖挂载的官方 X Article**《Testing for coding agents》：全文 `plain_text` 与 9 张官方配图（封面 1 + media_entities 8）。
>
> 英文逐行原文 + 中文对照。专有名词、产品名、命令与标识符（如 CLAUDE.md、Playwright、fast-check、TLA+、sed）与 @handle 保留。

**帖文可见正文：**

https://t.co/WykMiJ4ElP

短链展开：`https://t.co/WykMiJ4ElP` → https://x.com/i/article/2133335290442067968

**官方 X Article 全文（英文原文逐段附中文翻译）：**

**文章封面：**

![封面：左侧标题 Testing for coding agents，右侧阶梯状排列六类检查](https://drive.google.com/file/d/1Mxc0Ae4g6CZ77ZSngmNO5NBCiAg9sRvZ/view)

  - 本地保存副本：[media/article/cover-HZy7mYNbUAA7Emz.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/cover-HZy7mYNbUAA7Emz.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1Mxc0Ae4g6CZ77ZSngmNO5NBCiAg9sRvZ/view
  - Drive文件ID：1Mxc0Ae4g6CZ77ZSngmNO5NBCiAg9sRvZ
  - 源地址：https://pbs.twimg.com/media/HZy7mYNbUAA7Emz.jpg
  - 保存状态：已保存（官方 orig，102112 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - TLA+ / property-based / end-to-end / integration / unit / types, lint, build  
      TLA+ / 基于属性 / 端到端 / 集成 / 单元 / 类型、lint、构建

The most effective thing you can do to improve agent performance is to give it a way to check its work.  This lets it self-correct. The more automated validation you can run, the more you can give to agents. I'm going to cover how I think different kinds of tests fit in agentic coding.  
提升 Agent 性能最有效的一件事，就是给它一种检验自己工作的方式。这让它能够自我纠正。你能运行的自动化校验越多，能交给 Agent 的事情就越多。本文将介绍我对各类测试如何融入 Agent 编程的看法。

Without a validation check, agents will stop when their code appears to be correct. This leaves you finding the bug, describing the bug, and waiting for another attempt. With a validation check, agents can see the check fail and read the error message, allowing them to retry before you ever get involved.  
如果没有校验检查，Agent 会在代码看起来正确时就停下。这样就会变成你去发现 bug、描述 bug，然后等待它再试一次。有了校验检查，Agent 能看到检查失败并读到错误信息，从而在你介入之前就自行重试。

This matters more the more agents you have. You might be able to carefully review one diff at a time, but you certainly can’t do that for ten at once. About 90% of the Claude Code team’s code is written by Claude. Without verification loops you can really only run one or two Claudes at a time, and with them you can run dozens.  
你拥有的 Agent 越多，这一点就越重要。你也许能一次仔细审查一个 diff，但绝不可能同时审查十个。Claude Code 团队大约 90% 的代码是由 Claude 编写的。没有验证循环，你实际上一次只能运行一两个 Claude；有了验证循环，你就能同时运行几十个。

### What an agent needs from a check

### Agent 需要从检查中得到什么

For the agent to be able to validate, you need to be able to rely on it to run that validation on its own:  
要让 Agent 能够校验，你必须能够放心让它自己去运行这项校验：

• The agent must be able to run the validation in one step (no manual login or starting a service)  
• Agent 必须能一步运行校验（不需要手动登录或启动服务）

• The validation must clearly pass or fail (no need for the agent to interpret the output)  
• 校验必须能明确通过或失败（不需要 Agent 去解读输出）

• The validation must include useful information in the failure case (“Expected total $40, got $45” is better than just “Test failed”)  
• 校验在失败时必须包含有用的信息（「Expected total $40, got $45」比单纯的「Test failed」更好）

• The validation must be deterministic (the agent shouldn’t be able to get away with flaky tests by just re-running)  
• 校验必须是确定性的（Agent 不应能靠反复重跑来蒙混过不稳定的测试）

• The validation should be fast enough to run many times (a test that takes an hour will just run at the end)  
• 校验应当足够快，以便多次运行（一个要跑一小时的测试，只会在最后才运行）

Type checkers, linters, and builds already do all of this, so turn those on first.  
类型检查器、linter 和构建已经满足以上所有条件，所以先把它们打开。

They catch a lot of small issues, but can’t say whether the application is correct. That’s the job of tests, and different types of tests will catch different issues.  
它们能发现很多小问题，但无法判断应用是否正确。那是测试的工作，而不同类型的测试会发现不同的问题。

### Unit and integration tests

### 单元测试与集成测试

Unit tests check small pieces of your code – you can test a lot but it doesn’t mean the app works. If the agent is writing both the code and the test, it can easily get both wrong in the same direction.  
单元测试检查代码中的小片段——你可以测试很多东西，但这并不意味着应用能正常工作。如果代码和测试都由 Agent 编写，它很容易让两者朝同一个方向出错。

For example, you might ask an agent to implement a 10% discount for orders over $100. The agent might read that as “$100 or more”, write code to compute total >= 100, and then write a test to confirm that an order of $100 triggers a discount. The test passes, but it only proves that the code behaves the way the agent thought you wanted.  
例如，你可能让 Agent 为超过 $100 的订单实现 10% 的折扣。Agent 可能把它理解为「$100 或以上」，写出计算 total >= 100 的代码，然后写一个测试来确认 $100 的订单会触发折扣。测试通过了，但它只证明代码的行为符合 Agent 以为你想要的样子。

Unit tests written by agents can be improved by giving them the inputs and outputs. “A $100 order should cost $100, a $101 order should cost $90.90” is one line and there’s nothing left to guess. Have the agent write the test first and watch it fail. If it’s never failed, you don’t know if the test actually checks anything. For bug fixes, ask for a reproduction test before the fix. That way you know the fix caused the test to pass.  
要改进 Agent 编写的单元测试，可以给它输入和输出。「一笔 $100 的订单应付 $100，一笔 $101 的订单应付 $90.90」只需一行，就没有任何可猜测的余地了。让 Agent 先写测试，并看着它失败。如果它从未失败过，你就不知道这个测试是否真的检查了什么。对于 bug 修复，要求在修复之前先写一个能复现问题的测试。这样你就知道是修复让测试通过的。

### Integration tests

### 集成测试

Unit tests are great for fast feedback, but they’re not enough on their own.  
单元测试非常适合快速反馈，但单靠它们还不够。

Integration tests check that those pieces work together, like your API and your database. They will find issues that don’t belong to one part or the other, like something renamed in your code but not in your migration, or a date that’s stored in one timezone but read in another, or an API returning null when a consumer expects an empty list.  
集成测试检查这些部分能否协同工作，比如你的 API 和数据库。它们会发现不属于某一个部分的问题，比如代码里改了名但迁移里没改，或者日期以一个时区存储却以另一个时区读取，或者 API 返回 null 而调用方期望的是空列表。

Wherever possible, use real services in your integration tests. A real Postgres instance in a container will catch invalid queries or missing constraints, for example, whereas using a mocked database won’t.  
只要可能，就在集成测试中使用真实服务。例如，容器中的真实 Postgres 实例能发现无效查询或缺失的约束，而使用模拟数据库则不能。

Mock out services you can’t control, like a payment provider, but try to use their test mode if available.  
对于你无法控制的服务，比如支付服务商，可以用 mock 代替，但如果有测试模式，尽量使用它们的测试模式。

### End-to-end tests

### 端到端测试

End-to-end tests go through your app like a user would. If you sell things, one user journey is finding a product, adding it to the cart and paying for it. Your end-to-end test contract with the agent is: don’t change the test, just make this pass.  
端到端测试会像用户一样走完你的应用。如果你在卖东西，一条用户旅程就是找到商品、加入购物车并付款。你与 Agent 之间的端到端测试约定是：不要改测试，只要让它通过。

This is harder for an agent to cheat on because it isn’t part of the implementation. The agent can completely rewrite the cart, switch to a different state library, restructure the API, and still get the same result from the test, which is that a user can buy a product. Because of this, end-to-end tests are a good way to hand off a big change where you agree on what the user should be able to do and leave the implementation to the agent.  
Agent 更难在这上面作弊，因为它不属于实现的一部分。Agent 可以完全重写购物车、换用不同的状态库、重构 API，而测试得到的结果仍然相同，即用户能够购买商品。因此，端到端测试很适合用来交接一项大改动：你们就用户应当能做什么达成一致，把实现交给 Agent。

Of course, harder to cheat on doesn’t mean impossible. The agent could always just hardcode the response or special case for the test user. Testing at multiple points can help, such as verifying both that the total is correct on the confirmation page after payment and that the order appears in the order history.  
当然，更难作弊并不意味着不可能。Agent 总可以直接硬编码响应，或者为测试用户做特殊处理。在多个节点进行测试会有帮助，比如既验证付款后确认页上的总额是否正确，也验证该订单是否出现在订单历史中。

You only know about the journeys you test, though, so start with the ones that matter most. A good way to pick those is to ask what you’d want to be woken up for in the middle of the night. Signing up, logging in, and purchasing are usually on the list, while changing an avatar is usually not. Then add the ways those journeys can go wrong, like a payment failing or an item in the cart running out of stock.  
不过，你只知道你测试过的那些旅程，所以先从最重要的开始。挑选它们的一个好办法，是问自己半夜被叫醒时你会希望是因为什么事。注册、登录和购买通常在名单上，而更换头像通常不在。然后再加上这些旅程可能出错的方式，比如付款失败，或者购物车里的某件商品缺货。

End-to-end tests are slower than unit tests, and a big reason why they’re flaky is lack of investment. Seeded data, reliable selectors, a hermetic environment and running them in parallel all help a lot.  
端到端测试比单元测试慢，而它们不稳定的一个重要原因是投入不足。预置数据、可靠的选择器、封闭的环境以及并行运行，都能带来很大帮助。

Seeded data means each test starts with a known state. Every test should have its own user and data so there’s no dependency on previous tests. Reliable selectors find the “Add to cart” button by its label like a user would, so a CSS change won’t break your test. A hermetic environment means the test doesn’t depend on anything outside itself, so run the app, the database and any mocks locally. Running in parallel works only if there’s no shared data, so make sure you have data seeding correct first.  
预置数据意味着每个测试都从一个已知状态开始。每个测试都应当有自己的用户和数据，这样就不依赖之前的测试。可靠的选择器会像用户一样通过标签找到「Add to cart」按钮，这样 CSS 改动就不会破坏你的测试。封闭的环境意味着测试不依赖自身之外的任何东西，所以要在本地运行应用、数据库和所有 mock。并行运行只有在没有共享数据时才可行，所以先确保数据预置是正确的。

Another common cause of flakiness is waiting. Artificially waiting for two seconds is too short for slow machines and wasteful for fast machines. Instead, wait for something like the confirmation message to appear. Flaky tests should be treated as bugs. Teams learn to ignore a flaky test suite, and agents can’t distinguish between flakes and genuine bugs.  
另一个常见的不稳定原因是等待。人为等待两秒，对慢机器来说太短，对快机器来说又是浪费。应该改为等待某个事件，比如确认消息出现。不稳定的测试应当被视为 bug。团队会学会忽略一个不稳定的测试套件，而 Agent 无法区分不稳定的失败和真正的 bug。

### Property-based tests

### 基于属性的测试

Property-based tests are great as well – rather than writing test cases, write down what should always be true, like the cart total never going below zero, and have fast-check or Hypothesis generate the cases. It’s harder for the agent to write code to fit the inputs because it doesn’t know what they’ll be.  
基于属性的测试也很棒——与其编写测试用例，不如写下应当始终成立的性质，比如购物车总额永远不会低于零，然后让 fast-check 或 Hypothesis 生成用例。Agent 更难写出迎合输入的代码，因为它不知道输入会是什么。

For the cart, it’ll try an empty cart with a coupon, or a coupon that’s more than the order, without you needing to come up with it. When something fails it shrinks it down to the simplest case, like “no items, 1 cent coupon”, and you can hand that straight to an agent.  
对于购物车，它会尝试带优惠券的空购物车，或者优惠券金额大于订单金额的情况，而不需要你去想出来。当某项失败时，它会把它缩减到最简单的情形，比如「没有商品，1 美分优惠券」，你可以直接把它交给 Agent。

Generating properties is the hardest part of property-based testing. You’ll see these patterns a lot:  
生成属性是基于属性测试中最难的部分。你经常会看到这些模式：

• Round trips: saving something and loading it will give you back the same thing.  
• 往返：保存某样东西再加载它，应该得到同样的东西。

• Boundaries: a total will never be negative, inventory will never be negative.  
• 边界：总额永远不会为负，库存永远不会为负。

• Idempotence: doing something twice is the same as doing it once. For example, processing a webhook twice will have the same result as processing it once.  
• 幂等性：做两次和做一次的结果相同。例如，处理两次 webhook 的结果应与处理一次相同。

• Consistency: a fast implementation will produce the same result as a slow one that is known to be correct.  
• 一致性：一个快速实现应与一个已知正确的慢速实现产生相同结果。

It’s rare you can get away with a single property. A cart total that always returns zero will never go below zero either. Pair it with another property, like when no coupon is passed, the total is the sum of the price times the quantity. You can ask an agent to come up with properties. But ultimately it’s up to you to choose the properties that are true for your application. Areas to look for are pricing, permissions, parsing, and dates.  
很少能只靠一个属性就够用。一个总是返回零的购物车总额，也永远不会低于零。把它与另一个属性搭配，比如当没有传入优惠券时，总额等于价格乘以数量之和。你可以让 Agent 提出属性。但最终要由你来选择对你的应用成立的属性。值得关注的领域有定价、权限、解析和日期。

### TLA+ specs

### TLA+ 规约

TLA+ specs are used to design concurrent, queueing, and distributed protocols. You write down the design, and a model checker goes through the different orders things can happen in and looks for the ones that break it. You can do that before you write any code.  
TLA+ 规约用于设计并发、队列和分布式协议。你写下设计，模型检查器会遍历事情可能发生的不同顺序，并找出那些会破坏设计的顺序。你可以在写任何代码之前就这样做。

Imagine a job queue where a worker grabs a job, does it, and marks it as done. When a worker fails, its claim will eventually expire and be picked up by another worker. Seems OK, but what if the first worker just wasn’t finished yet? Then it completes, and the customer is billed twice. This is hard to catch with regular tests because it only happens when things run in a particular order.  
设想一个任务队列：一个 worker 领取任务、执行它，然后把它标记为完成。当某个 worker 失败时，它的领取最终会过期，并被另一个 worker 接手。看起来没问题，但如果第一个 worker 只是还没做完呢？那么它完成后，客户就会被扣两次款。这很难用常规测试发现，因为它只在事情以特定顺序运行时才会发生。

A model checker will try every possible order in your model. When it finds a failure, you get a sequence of events that can cause it, and you can then adjust your design. For example, you could give every claim a number, and have the billing step reject old claims. Then you can re-run the checker to see if it’s fixed.  
模型检查器会尝试你模型中所有可能的顺序。当它发现失败时，你会得到一串可能导致失败的事件序列，然后你可以据此调整设计。例如，你可以给每次领取一个编号，并让扣款步骤拒绝旧的领取。然后你可以重新运行检查器，看看是否已经修复。

You still have to test the code itself. The checker looks at the design, usually in a simple way, e.g., with three workers and two jobs. It knows nothing about whether your code actually implements the design, but you can translate the same rules to the code as property-based tests or as assertions.  
你仍然必须测试代码本身。检查器查看的是设计，通常以简化的方式，例如用三个 worker 和两个任务。它完全不知道你的代码是否真正实现了这个设计，但你可以把同样的规则转化为代码中的基于属性的测试或断言。

Writing TLA+ is costly and tedious, but agents are good at writing and maintaining formal specs, so it’s much easier to maintain them now. You still have to check the spec says what you meant. Read through the rules closely (they’re usually only a few lines) and ask the agent to explain them in natural language. Then, have it break the design on purpose and make sure the checker complains. If it doesn’t, then you’re checking something different than you think.  
编写 TLA+ 成本高且繁琐，但 Agent 擅长编写和维护形式化规约，所以现在维护它们容易多了。你仍然必须检查规约表达的是你的本意。仔细通读这些规则（通常只有几行），并让 Agent 用自然语言解释它们。然后，让它故意破坏设计，确保检查器会报错。如果没有报错，那么你检查的东西就和你以为的不一样。

This is probably not necessary for most apps. But if you have multiple things touching the same state, and it’s costly to get wrong, like payments, locking, retries, or device sync, it can be worth it.  
对大多数应用来说，这可能没有必要。但如果你有多个东西在操作同一份状态，而且出错代价很高，比如支付、加锁、重试或设备同步，那么它可能是值得的。

### Building an e2e suite with Claude Code

### 用 Claude Code 构建端到端测试套件

If you don’t have a comprehensive e2e test suite, you can have Claude Code build one for you. Use this workflow / prompt:  
如果你还没有一套完整的端到端测试套件，可以让 Claude Code 为你构建一套。使用下面这个工作流 / 提示词：

1. Identify the critical user journeys based on the codebase  
1. 根据代码库识别关键用户旅程

2. Help me check the list  
2. 帮我检查这份清单

3. Set up the test framework (Playwright is a good default choice)  
3. 搭建测试框架（Playwright 是不错的默认选择）

4. Make one of the user journeys pass using seeded data and a one-line command  
4. 使用预置数据和一行命令，让其中一条用户旅程通过

5. Add the rest of the journeys – write each test one by one and make it pass  
5. 添加其余的旅程——逐个编写每个测试并让它通过

6. Make it run on a real browser – make sure it finds things the way a user would, like a button by its label  
6. 让它在真实浏览器中运行——确保它像用户那样查找元素，比如通过标签找按钮

7. Put the test command in CLAUDE.md – then write a hook that stops the agent from changing tests without asking, and another that makes sure the test command gets run  
7. 把测试命令写进 CLAUDE.md——然后写一个 hook，阻止 Agent 未经询问就修改测试；再写一个 hook，确保测试命令会被运行

Checking the list is the most important step, as the rest builds on it. Your code tells you what the app can do but it can’t tell you what the business cares about, so iterate on the list of user journeys and make sure it includes what’s important and excludes what’s not critical.  
检查清单是最重要的一步，因为其余工作都建立在它之上。你的代码能告诉你应用能做什么，但无法告诉你业务关心什么，所以要反复迭代用户旅程清单，确保它包含重要的内容，并排除不关键的内容。

Check that the expected behavior for each journey is correct (and not a bug) and fix it if needed.  
检查每条旅程的预期行为是否正确（而不是一个 bug），如有需要就修正它。

For the first journey, pick a complex one that uses most of the system, like checkout. That way you can solve logging in, seeding, and third-party services in one go. Make sure you read the test carefully, because this will be the pattern for the rest. If you write a new test that fails, ask Claude if the test or the app is wrong before it changes anything. You’ll probably find actual bugs! Once a test passes, try and break the feature on purpose to ensure the test fails.  
对于第一条旅程，选一条会用到系统大部分部分的复杂旅程，比如结账。这样你可以一次解决登录、数据预置和第三方服务的问题。务必仔细阅读这个测试，因为它会成为其余测试的模式。如果你写了一个新测试却失败了，在 Claude 改动任何东西之前，先问它是测试错了还是应用错了。你很可能会发现真正的 bug！一旦某个测试通过，试着故意破坏该功能，确保测试会失败。

CLAUDE.md provides instructions for Claude, but it’s still an instruction and can be skipped. A hook is a script that Claude Code runs automatically. Once you have a test suite, you should turn these on or else the first one will interrupt you on every new test.  
CLAUDE.md 为 Claude 提供指令，但它仍然只是一条指令，可能会被跳过。hook 是 Claude Code 会自动运行的脚本。一旦你有了测试套件，就应该把这些打开，否则第一个 hook 会在每次新增测试时打断你。

There are a few important things to keep in mind with these hooks. The first hook, the one that protects your tests, only applies to editing tools that Claude can use. You can still update a test file using a shell command like sed. To prevent problems, run the test suite as part of your CI workflow, and make sure that pull requests that affect the e2e folder require manual review. The second hook runs your test command every time Claude completes a turn. If the full end-to-end test suite is too slow to run on every interaction, consider running a handful of the most important flows and leave the rest for your CI workflow.  
使用这些 hook 时有几点需要注意。第一个 hook，也就是保护你测试的那个，只对 Claude 能使用的编辑工具生效。你仍然可以用 sed 之类的 shell 命令更新测试文件。为了防止问题，把测试套件作为 CI 工作流的一部分运行，并确保影响 e2e 文件夹的拉取请求需要人工审查。第二个 hook 会在 Claude 每完成一轮时运行你的测试命令。如果完整的端到端测试套件太慢，无法在每次交互时都运行，可以考虑只运行少数几个最重要的流程，把其余的留给你的 CI 工作流。

### Your test suite decides what you can delegate

### 你的测试套件决定了你能委派多少

Great engineering is writing tests so you can make changes.  
优秀的工程，就是编写测试以便你能够做出改动。

Engineering teams tend to be able to use their intuition to hide the fact that their test suite is weak. Someone on the team might remember that you can’t touch the date handling code without breaking the billing code, or that you have to manually test a specific page before making a release. Agents mostly can’t do that. They have to work from the repository and the prompts they receive. So a rule that only exists in someone’s head is basically non-existent.  
工程团队往往能凭直觉掩盖测试套件薄弱的事实。团队里可能有人记得，不能碰日期处理代码，否则会破坏计费代码；或者发布前必须手动测试某个特定页面。Agent 大多做不到这一点。它们只能依据代码库和收到的提示词来工作。所以，一条只存在于某人脑中的规则，基本上等于不存在。

Every time you identify something that you would have tested but didn’t, convert it into a test case. You only need to explain this once, and then it becomes a fact that the agent and new team members always know.  
每当你发现某件事你本会去测试却没有测，就把它转化为一个测试用例。你只需要解释一次，之后它就成了 Agent 和新团队成员始终知道的事实。

When the critical paths are covered with tests you trust, you can give an agent a large change and check the result works. If they aren’t, stick with smaller changes and read the diff – or have the agent write the tests first.  
当关键路径被你信任的测试覆盖时，你可以交给 Agent 一项大改动，并检查结果是否可用。如果没有，就坚持做较小的改动并阅读 diff——或者让 Agent 先写测试。

You still have to make some of the calls yourself. A test suite can’t tell you if it’s worth building a feature, if the UI/UX looks right, or if the code will be maintainable in a year. You also need to evaluate the security of your code. The test suite mainly covers the expected user flows.  
有些判断你仍然必须自己来做。测试套件无法告诉你某个功能是否值得做、UI/UX 看起来是否合适，或者代码一年后是否还能维护。你还需要评估代码的安全性。测试套件主要覆盖预期的用户流程。

If you don’t know where to begin, pick a critical user journey that you don’t want to break, and get it passing with a single command.  
如果你不知道从哪里开始，就挑一条你不想让它出问题的关键用户旅程，用一条命令让它通过。

The quality of your test suite decides how much you can safely offload to agents, and you can also use them to write the tests you’re missing.  
你的测试套件的质量，决定了你能安全地交给 Agent 多少工作，而且你也可以用 Agent 来编写你缺少的测试。

**文章官方配图（`media_entities` 顺序；`plain_text` 未提供插入偏移，故不把图注编造为正文位置，一律在此列出并指向已保存副本。封面已在文首给出，此处不再重复）：**

**配图 1：Pangram 分析条**

![配图 1：Pangram 分析条](https://drive.google.com/file/d/131t1_JeS8WgVegsn4aGcUIyUnqvHHEzl/view)

  - 本地保存副本：[media/article/01-HZy29tYbEAA_XfL.png](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/01-HZy29tYbEAA_XfL.png)
  - Drive素材链接：https://drive.google.com/file/d/131t1_JeS8WgVegsn4aGcUIyUnqvHHEzl/view
  - Drive文件ID：131t1_JeS8WgVegsn4aGcUIyUnqvHHEzl
  - 源地址：https://pbs.twimg.com/media/HZy29tYbEAA_XfL.png
  - 保存状态：已保存（官方 orig，35286 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Human-Written  
      人工撰写
    - AI 4% · AI-assisted 0% · Human 96%  
      AI 4% · AI 辅助 0% · 人工 96%
    - Analysis by Pangram suggests that most of this text was written by a human.  
      Pangram 的分析表明，这段文字大部分由人工撰写。

**配图 2：unit tests（单元测试）示意图**

![配图 2：unit tests（单元测试）示意图](https://drive.google.com/file/d/1xxJIlkQ_S2dTPMlk6iXGhu-lzG18_MjK/view)

  - 本地保存副本：[media/article/02-HZy8vH0a0AAnAnz.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/02-HZy8vH0a0AAnAnz.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1xxJIlkQ_S2dTPMlk6iXGhu-lzG18_MjK/view
  - Drive文件ID：1xxJIlkQ_S2dTPMlk6iXGhu-lzG18_MjK
  - 源地址：https://pbs.twimg.com/media/HZy8vH0a0AAnAnz.jpg
  - 保存状态：已保存（官方 orig，148198 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - unit tests  
      单元测试
    - Tests isolated parts with known inputs and outputs  
      用已知的输入和输出测试孤立的部分
    - $101 → applyDiscount() → $90.90  
      $101 → applyDiscount() → $90.90
    - The test gives one function a known input and checks its output  
      测试给一个函数一个已知输入，并检查它的输出
    - @addyosmani  
      @addyosmani

**配图 3：测试金字塔总览**

![配图 3：测试金字塔总览](https://drive.google.com/file/d/1Q8inEwftKxiLLJgaLfeWHP_ChxnzM0Vo/view)

  - 本地保存副本：[media/article/03-HZy7aCla0AAO6QM.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/03-HZy7aCla0AAO6QM.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1Q8inEwftKxiLLJgaLfeWHP_ChxnzM0Vo/view
  - Drive文件ID：1Q8inEwftKxiLLJgaLfeWHP_ChxnzM0Vo
  - 源地址：https://pbs.twimg.com/media/HZy7aCla0AAO6QM.jpg
  - 保存状态：已保存（官方 orig，198785 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - TLA+ — Checks every possible order of steps in a system's design  
      TLA+ — 检查系统设计中每一种可能的步骤顺序
    - property-based — Checks that a rule holds for many generated inputs  
      基于属性 — 检查一条规则对大量生成的输入都成立
    - end-to-end — Tests a complete user workflow in the running app  
      端到端 — 在运行中的应用里测试完整的用户工作流
    - integration — Tests that separate parts work correctly together  
      集成 — 测试相互独立的部分能否正确协同工作
    - unit — Tests isolated parts with known inputs and outputs  
      单元 — 用已知的输入和输出测试孤立的部分
    - types, lint, build — Catches errors without running the code  
      类型、lint、构建 — 不运行代码就能发现错误
    - @addyosmani  
      @addyosmani

**配图 4：types, lint, build（类型、lint、构建）示意图**

![配图 4：types, lint, build（类型、lint、构建）示意图](https://drive.google.com/file/d/1F63_ho43Ub7JsMUeBlwa80zJKIfa6Fqo/view)

  - 本地保存副本：[media/article/04-HZy9zwwbQAAi6dy.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/04-HZy9zwwbQAAi6dy.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1F63_ho43Ub7JsMUeBlwa80zJKIfa6Fqo/view
  - Drive文件ID：1F63_ho43Ub7JsMUeBlwa80zJKIfa6Fqo
  - 源地址：https://pbs.twimg.com/media/HZy9zwwbQAAi6dy.jpg
  - 保存状态：已保存（官方 orig，166622 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - types, lint, build  
      类型、lint、构建
    - Catches errors without running the code  
      不运行代码就能发现错误
    - 1 function total(cart) { / 2   const sum: number = "45" / 3   return sum / 4 }  
      1 function total(cart) { / 2   const sum: number = "45" / 3   return sum / 4 }
    - Type 'string' is not assignable to type 'number'  
      类型「string」不能赋值给类型「number」
    - 0 lines run  
      运行了 0 行
    - The type checker finds the error before the code runs  
      类型检查器在代码运行之前就发现了错误
    - @addyosmani  
      @addyosmani

**配图 5：end-to-end tests（端到端测试）示意图**

![配图 5：end-to-end tests（端到端测试）示意图](https://drive.google.com/file/d/1fFZfjp1LSAhnIGLJY3LbPevpo2YHbdsN/view)

  - 本地保存副本：[media/article/05-HZy9PPjaQAAw-21.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/05-HZy9PPjaQAAw-21.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1fFZfjp1LSAhnIGLJY3LbPevpo2YHbdsN/view
  - Drive文件ID：1fFZfjp1LSAhnIGLJY3LbPevpo2YHbdsN
  - 源地址：https://pbs.twimg.com/media/HZy9PPjaQAAw-21.jpg
  - 保存状态：已保存（官方 orig，161624 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - end-to-end tests  
      端到端测试
    - Tests a complete user workflow in the running app  
      在运行中的应用里测试完整的用户工作流
    - find a product → add to cart → pay  
      找到商品 → 加入购物车 → 付款
    - ✓ Order confirmed  
      ✓ 订单已确认
    - The test follows a user from the first click to order confirmation  
      测试跟随用户从第一次点击一直到订单确认
    - @addyosmani  
      @addyosmani

**配图 6：integration tests（集成测试）示意图**

![配图 6：integration tests（集成测试）示意图](https://drive.google.com/file/d/1uTkiX31dEfcXyyASJfQDeHJuX252FPJJ/view)

  - 本地保存副本：[media/article/06-HZy9BKIb0AA1ZEP.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/06-HZy9BKIb0AA1ZEP.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1uTkiX31dEfcXyyASJfQDeHJuX252FPJJ/view
  - Drive文件ID：1uTkiX31dEfcXyyASJfQDeHJuX252FPJJ
  - 源地址：https://pbs.twimg.com/media/HZy9BKIb0AA1ZEP.jpg
  - 保存状态：已保存（官方 orig，147047 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - integration tests  
      集成测试
    - Tests that separate parts work correctly together  
      测试相互独立的部分能否正确协同工作
    - cart — checked here — payments；cart — database — payments  
      cart — 在此检查 — payments；cart — database — payments
    - The test checks how the cart and payment services exchange data  
      测试检查购物车服务与支付服务之间如何交换数据
    - @addyosmani  
      @addyosmani

**配图 7：property-based（基于属性）示意图**

![配图 7：property-based（基于属性）示意图](https://drive.google.com/file/d/1PLA2PtjxjKukOoj7A2N3oleQolEpqBRo/view)

  - 本地保存副本：[media/article/07-HZy9byha4AExteV.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/07-HZy9byha4AExteV.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1PLA2PtjxjKukOoj7A2N3oleQolEpqBRo/view
  - Drive文件ID：1PLA2PtjxjKukOoj7A2N3oleQolEpqBRo
  - 源地址：https://pbs.twimg.com/media/HZy9byha4AExteV.jpg
  - 保存状态：已保存（官方 orig，172033 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - property-based  
      基于属性
    - Checks that a rule holds for many generated inputs  
      检查一条规则对大量生成的输入都成立
    - rule: total ≥ 0, for every cart  
      规则：对每一个购物车，total ≥ 0
    - generated inputs  
      生成的输入
    - no items, 1¢ coupon / total = -1¢  
      没有商品，1 美分优惠券 / total = -1¢
    - The tool reduces a failing input to the simplest case that fails  
      工具把失败的输入缩减到会失败的最简单情形
    - @addyosmani  
      @addyosmani

**配图 8：TLA+ 示意图**

![配图 8：TLA+ 示意图](https://drive.google.com/file/d/1GA15Yl8E9i3wzFl_A62srcs4celD53kJ/view)

  - 本地保存副本：[media/article/08-HZy9m87bwAAaxG7.jpg](/images/zhuan-md/2026-12-22/addyosmani-760171/media/article/08-HZy9m87bwAAaxG7.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1GA15Yl8E9i3wzFl_A62srcs4celD53kJ/view
  - Drive文件ID：1GA15Yl8E9i3wzFl_A62srcs4celD53kJ
  - 源地址：https://pbs.twimg.com/media/HZy9m87bwAAaxG7.jpg
  - 保存状态：已保存（官方 orig，143451 字节）
  - 图面可见文字（英文原文 + 中文翻译）：
    - Testing for coding agents  
      给编程 Agent 做测试
    - TLA+  
      TLA+
    - Checks every possible order of steps in a system's design  
      检查系统设计中每一种可能的步骤顺序
    - start … bad state  
      start（起点）…… bad state（坏状态）
    - TLA+ explores every path and finds the one that reaches a bad state  
      TLA+ 探索每一条路径，并找出那条会到达坏状态的路径
    - @addyosmani  
      @addyosmani

## 作者在会话中的回复

- 2133822821205975065（2026-12-18 10:12:59 UTC+3），回复 GargeyaS 的评论：

  > It's actually quite hard to figure this out. And not just by yourself, it's harder even when you work with a really intelligent agent.  
  > 这件事其实很难弄清楚。而且不只是你自己一个人时难，即使你和一个非常聪明的 Agent 合作，也更难。

  @GargeyaS it's involved but i think e2e is often a good place to start if nothing else  
  @GargeyaS 这事挺复杂的，但我觉得如果没有别的办法，端到端测试通常是个不错的起点

- 2133833184622342286（2026-12-18 10:54:10 UTC+3），回复 vishalsingh2972 的评论：

  > loved it :)  
  > 很喜欢 :)

  @vishalsingh2972 Hope it's useful to folks :)  
  @vishalsingh2972 希望对大家有用 :)

- 2133958061383696797（2026-12-18 19:10:23 UTC+3），回复 ashenkin 的评论：

  > I've found unit tests to be largely worse than useless - they require tons of maintenance and almost never catch anything.  I now just rely on e2e.  
  > 我发现单元测试基本上还不如没有——它们需要大量维护，却几乎从来发现不了什么。我现在只依赖端到端测试。

  @ashenkin I've been favoring e2e, property tests and TLA+ for a while now for similar reasons.  
  @ashenkin 出于类似的原因，我一段时间以来一直更偏爱端到端测试、基于属性的测试和 TLA+。

- 2133958323955450238（2026-12-18 19:11:26 UTC+3），回复 yusuftayman 的评论：

  > Really liked the TLA+ part. I've been doing this at work for a while and just open-sourced it. …  
  > 非常喜欢 TLA+ 那部分。我在工作中这样做已经有一段时间了，刚刚把它开源了。……

  @yusuftayman Very cool!  
  @yusuftayman 太酷了！

- 2134186149891764357（2026-12-19 10:16:44 UTC+3），回复 Shashwat_web3 的评论：

  > That $100 example is so good. I'd rather have Claude Code ask me 5 annoying questions upfront than make one wrong assumption and build everything around it.  
  > 那个 $100 的例子太好了。我宁愿让 Claude Code 一开始就问我 5 个烦人的问题，也不愿它做一个错误的假设，然后围绕这个假设构建一切。

  @Shashwat_web3 Thanks! Forcing the agent to restate the acceptance criteria and get a quick confirm before it writes any code or tests has been useful.  
  @Shashwat_web3 谢谢！让 Agent 在写任何代码或测试之前先复述验收标准并快速确认一下，一直很有用。

**媒体汇总：**

- 已保存静态图 9 张：文章封面 1 张 + 正文配图 8 张。本帖无独立配图附件（可见正文仅为 Article 短链）。
  - 封面 `media/article/cover-HZy7mYNbUAA7Emz.jpg`：**已保存** → https://drive.google.com/file/d/1Mxc0Ae4g6CZ77ZSngmNO5NBCiAg9sRvZ/view
  - 配图 1 `media/article/01-HZy29tYbEAA_XfL.png`：**已保存** → https://drive.google.com/file/d/131t1_JeS8WgVegsn4aGcUIyUnqvHHEzl/view
  - 配图 2 `media/article/02-HZy8vH0a0AAnAnz.jpg`：**已保存** → https://drive.google.com/file/d/1xxJIlkQ_S2dTPMlk6iXGhu-lzG18_MjK/view
  - 配图 3 `media/article/03-HZy7aCla0AAO6QM.jpg`：**已保存** → https://drive.google.com/file/d/1Q8inEwftKxiLLJgaLfeWHP_ChxnzM0Vo/view
  - 配图 4 `media/article/04-HZy9zwwbQAAi6dy.jpg`：**已保存** → https://drive.google.com/file/d/1F63_ho43Ub7JsMUeBlwa80zJKIfa6Fqo/view
  - 配图 5 `media/article/05-HZy9PPjaQAAw-21.jpg`：**已保存** → https://drive.google.com/file/d/1fFZfjp1LSAhnIGLJY3LbPevpo2YHbdsN/view
  - 配图 6 `media/article/06-HZy9BKIb0AA1ZEP.jpg`：**已保存** → https://drive.google.com/file/d/1uTkiX31dEfcXyyASJfQDeHJuX252FPJJ/view
  - 配图 7 `media/article/07-HZy9byha4AExteV.jpg`：**已保存** → https://drive.google.com/file/d/1PLA2PtjxjKukOoj7A2N3oleQolEpqBRo/view
  - 配图 8 `media/article/08-HZy9m87bwAAaxG7.jpg`：**已保存** → https://drive.google.com/file/d/1GA15Yl8E9i3wzFl_A62srcs4celD53kJ/view
- 未下载视频：无（本帖与文章附件均为静态图）。
- 音频：无。
