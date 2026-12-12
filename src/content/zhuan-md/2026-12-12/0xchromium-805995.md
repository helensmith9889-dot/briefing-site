---
date: "2026-12-12"
slug: "0xchromium-805995"
title: "Gemini 4 Neon：如何搭建一个在你睡觉时也能把活干完的 Agent 团队（完整指南）"
canonicalUrl: "https://x.com/0xchromium/status/2126685503021805995"
authorHandle: "0xchromium"
authorName: "Chrome"
sourceUrl: "https://x.com/0xchromium"
originalFilename: "Gemini4-Neon-如何搭建睡觉时也能把活干完的Agent团队-完整指南.md"
---

# Gemini 4 Neon：如何搭建一个在你睡觉时也能把活干完的 Agent 团队（完整指南）

- **原始标题：** Gemini 4 Neon: How to Build an Agent Team That Finishes the Job While You're Asleep (Full Guide)
- **作者：** Chrome（@0xchromium）
- **发布时间：** 2026-11-28 17:31:50（非洲/亚的斯亚贝巴时间，UTC+3；取自 X 帖 `created_at` 2026-11-28T14:31:50.000Z）
- **抓取时间：** 2026-12-12 13:57:53（非洲/亚的斯亚贝巴时间，UTC+3）
- **规范URL：** https://x.com/0xchromium/status/2126685503021805995
- **原链接：** https://x.com/0xchromium/status/2126685503021805995
- **官方 X Article：** https://x.com/i/article/2126673487766880256
- **文章标题：** Gemini 4 Neon: How to Build an Agent Team That Finishes the Job While You're Asleep (Full Guide)
- **正文完整状态：** 完整。可见 `text` 仅为短链 `https://t.co/PRz57mboDR`，短链首个 Location 为官方 X Article https://x.com/i/article/2126673487766880256 。Article 的 `plain_text` 已全文收录，不编造缺失正文。Article 内 6 个代码块不在 `plain_text` 中，其全文取自 Article `entities.code` 与文章块结构，按原文代码块格式收录。英文原文按「一行原文、一行中文翻译」排列；代码块先照录原文代码块，再附中文译文代码块。Article 结构（标题、列表、加粗、分隔线、代码块、配图、嵌入帖）与位置取自公开的文章块结构。文中嵌入 4 条他人帖子（@GoogleDeepMind、@antigravity ×2、@_mohansolo），正文均已收录并附中文翻译；其中 2 条 @antigravity 帖各带 1 个视频，视频未下载，保留源链接，预览图已保存；@GoogleDeepMind 帖配图已保存。

**帖文可见正文：**

https://t.co/PRz57mboDR

短链展开：`https://t.co/PRz57mboDR` → https://x.com/i/article/2126673487766880256

**本帖官方 X Article 全文（英文原文 + 中文翻译）：**

**文章封面：**

![封面：「Gemini 4 Neon — An Agent Team That Finishes the Job While You're Asleep」（FULL GUIDE），右侧 TEAM BOARD 看板：COORDINATOR 计划已批准、简报已发出、已签收；LANE 1 /api · worker 1 与 LANE 2 /billing · worker 2 各有 COORDINATOR / WORKER / CHECKER 卡片（8 findings max、proof、PASS）；底部 4 roles, 1 job each / a checker that can't edit / proof on every claim / runs overnight](/images/zhuan-md/2026-12-12/0xchromium-805995/media/cover-HYN395mXUAAJMWz.jpg)
  - 本地保存副本：[media/cover-HYN395mXUAAJMWz.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/cover-HYN395mXUAAJMWz.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1RtixQku5lFwdfQg0ojf5jre-aOBzDN6r/view
  - Drive文件ID：1RtixQku5lFwdfQg0ojf5jre-aOBzDN6r
  - 源地址：https://pbs.twimg.com/media/HYN395mXUAAJMWz.jpg
  - 保存状态：已保存（本帖官方 X Article 封面 photo，官方 orig，3000×1200 JPEG，241124 字节）

Gemini 4 Neon: How to Build an Agent Team That Finishes the Job While You're Asleep (Full Guide)

Gemini 4 Neon：如何搭建一个在你睡觉时也能把活干完的 Agent 团队（完整指南）

One number explains why your results with a new model never match the demos
有一个数字可以解释：为什么你用新模型得到的结果，总是和演示对不上

On Google's own bug-finding test, Gemini 4 Neon scores 12.8% running bare, and 39.0% running inside Antigravity
在 Google 自己的找 bug 测试中，Gemini 4 Neon 裸跑时得分 12.8%，而在 Antigravity 中运行时得分 39.0%

Same weights, same knowledge, three times the result
同样的权重，同样的知识，结果却是三倍

Nothing was added to the model, something was added around it: a planner who reads before deciding, workers who each own one area, and a checker who gets to say no
模型本身什么都没加，加的是它周围的东西：一个先阅读再决策的规划者、各自负责一个领域的工作者，以及一个有权说「不」的检查者

> **嵌入帖** Google DeepMind（@GoogleDeepMind） · https://x.com/GoogleDeepMind/status/2123167884411077030
> 发布时间：2026-11-19 00:34:04（非洲/亚的斯亚贝巴时间，UTC+3；取自该帖 `created_at` 2026-11-18T21:34:04.000Z）
>
> Gemini 4 Neon is rolling out now.
> Gemini 4 Neon 现已开始推出。
>
> Sitting between Carbon and Hydrogen, it brings frontier intelligence and fast task completion for complex software engineering, knowledge work, and science.
> 它介于 Carbon 和 Hydrogen 之间，为复杂的软件工程、知识工作和科学研究带来前沿智能和快速的任务完成能力。
>
> 该帖附带 1 张图片（短链 `https://t.co/qfOLW06FOm` → https://x.com/GoogleDeepMind/status/2123167884411077030/photo/1 ），已保存。

> ![嵌入帖配图：Gemini 4 Neon、Claude Opus 5.5、GPT-6.2 Sol 的基准测试对比表；其中 SWE-sweep 的 Provider harness 一行 Gemini 4 Neon 为 39.0%，Mini-SWE harness 一行 Gemini 4 Neon 为 12.8%](/images/zhuan-md/2026-12-12/0xchromium-805995/media/07-embedded-deepmind-photo-HXb_xtqWIAAVtPL.png)
>  - 本地保存副本：[media/07-embedded-deepmind-photo-HXb_xtqWIAAVtPL.png](/images/zhuan-md/2026-12-12/0xchromium-805995/media/07-embedded-deepmind-photo-HXb_xtqWIAAVtPL.png)
>  - Drive素材链接：https://drive.google.com/file/d/1Y5TJmQe-CEa_epMQn1nTO-TymHs7dEpS/view
>  - Drive文件ID：1Y5TJmQe-CEa_epMQn1nTO-TymHs7dEpS
>  - 源地址：https://pbs.twimg.com/media/HXb_xtqWIAAVtPL.png
>  - 保存状态：已保存（嵌入帖 @GoogleDeepMind 配图，官方 orig，3840×3342 PNG，224913 字节）

That's the whole subject of this guide
这就是本指南的全部主题

Four agents, written out properly, running on your own project by tonight
四个 Agent，完整写出来，今晚就能在你自己的项目上跑起来

---

## Part 1: What a team actually means here

## 第 1 部分：这里所说的「团队」到底是什么

A team isn't more chat windows
团队并不是开更多聊天窗口

It's four seats with four different jobs, and the rule that makes it work is that every agent owns exactly one of them
它是四个席位、四种不同的工作，而让它运转起来的规则是：每个 Agent 恰好只负责其中一个席位

**The four seats:**
**四个席位：**

- **The coordinator**, running Neon at high effort, reads the project, splits the work, writes the briefs, repairs the plan when something stalls, and signs off at the end
- **协调者（The coordinator）**，以高 effort 运行 Neon，负责阅读项目、拆分工作、撰写任务简报、在某件事停滞时修复计划，并在最后签字确认

- **Worker one and worker two**, running a cheaper model, each own one area with their own working copy, and never touch the other's files
- **工作者一和工作者二（Worker one and worker two）**，运行更便宜的模型，各自负责一个领域，拥有自己的工作副本，并且从不碰对方的文件

- **The checker**, running a different model entirely, reads everything, changes nothing, and decides what counts as finished
- **检查者（The checker）**，运行一个完全不同的模型，阅读所有内容，不改动任何东西，并决定什么才算完成

![配图 1：「Four Seats, One Job Each」，四张角色卡 Coordinator（neon · high）、Worker 1（cheaper model）、Worker 2（cheaper model）、Checker（different model），各自列出 OWNS / NEVER / HANDS TO / PROOF](/images/zhuan-md/2026-12-12/0xchromium-805995/media/01-HYN4G6tWAAA9jdQ.jpg)
  - 本地保存副本：[media/01-HYN4G6tWAAA9jdQ.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/01-HYN4G6tWAAA9jdQ.jpg)
  - Drive素材链接：https://drive.google.com/file/d/12VQ6Xp6eqPY0L6ZH7Gx1A7k1u_GCs0GS/view
  - Drive文件ID：12VQ6Xp6eqPY0L6ZH7Gx1A7k1u_GCs0GS
  - 源地址：https://pbs.twimg.com/media/HYN4G6tWAAA9jdQ.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 1，位于第 1 部分四个席位介绍之后，官方 orig，2400×1350 JPEG，203476 字节）

**Why four and not nine:**
**为什么是四个，而不是九个：**

Four is the smallest number where the thing you came for actually appears: parallel work, a real handover, and a judgment that isn't self-issued
四是能真正出现你所期待的东西的最小数目：并行工作、真正的交接，以及不是自己给自己下的判断

Nine agents on day one means nine chances to be wrong in parallel, and every one of them spends your quota whether it was needed or not
第一天就上九个 Agent，意味着同时出错的机会也有九个，而且不管是否需要，每一个都会消耗你的配额

Add a fifth only when the first four have run for a week without you correcting them
只有当前四个已经连续运行一周而你无需纠正它们时，才加入第五个

**Why the checker is on a different model:**
**为什么检查者要用不同的模型：**

Two instances of the same model share the same blind spots
同一模型的两个实例有相同的盲点

Ask one to check the other and it agrees with itself in a tone that sounds like review
让其中一个去检查另一个，它会用一种听起来像是在评审的语气同意自己

---

## Part 2: The three switches before your first run

## 第 2 部分：首次运行前的三个开关

Install the desktop app or the CLI, sign in with the account that carries your paid plan, and open the settings before you start anything
安装桌面应用或 CLI，用带有你付费套餐的账户登录，并在开始任何事情之前打开设置

- **Permissions:**
- **权限：**

Decide now what stops the work and what doesn't
现在就决定什么会让工作停下，什么不会

Reading files, running tests and editing inside the project folder should pass without asking
读取文件、运行测试以及在项目文件夹内编辑，应当无需询问直接放行

Anything that leaves the machine, deletes, deploys or spends money should stop and wait
任何会离开本机、删除、部署或花钱的操作，都应当停下来等待

![配图 2：「Decide What Stops the Work」，左侧「Passes on its own」：reading files、running tests、editing inside the project folder、writing drafts（auto）；右侧「Stops and waits for you」：anything that leaves the machine、deleting、deploying、spending money（waits）](/images/zhuan-md/2026-12-12/0xchromium-805995/media/02-HYN4OPnXoAAQxq9.jpg)
  - 本地保存副本：[media/02-HYN4OPnXoAAQxq9.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/02-HYN4OPnXoAAQxq9.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1WdAnfuLWKOZN5pSF6HFtDm3h7OYAmyZb/view
  - Drive文件ID：1WdAnfuLWKOZN5pSF6HFtDm3h7OYAmyZb
  - 源地址：https://pbs.twimg.com/media/HYN4OPnXoAAQxq9.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 2，位于第 2 部分权限划分之后，官方 orig，2400×1350 JPEG，194202 字节）

That split is the one you'll adjust all week, and Part 8 is about what happens when it stops at 3am
这个划分是你整周都会调整的那一项，第 8 部分会讲当它在凌晨 3 点停下时会发生什么

- **Keep the machine awake:**
- **让机器保持唤醒：**

A laptop that goes to sleep takes the run down with it
笔记本电脑一旦休眠，运行也会随之中断

Turn sleep prevention on before your first long job, rather than after you lose one
在第一个长任务之前就打开防休眠，而不是在丢掉一次运行之后才打开

- **Remote control:**
- **远程控制：**

Turn it on now even if you plan to watch everything
即使你打算全程盯着，现在也把它打开

It takes ten seconds, and it's the one setting you'll wish you'd flipped before your first overnight run
这只需要十秒钟，而且它是你会希望在第一次通宵运行之前就打开的那个设置

---

## Part 3: Who plans, who types

## 第 3 部分：谁来规划，谁来敲字

The expensive model thinking about every rename is how a quota disappears by lunch
让昂贵的模型去琢磨每一次重命名，正是配额到午饭时就耗光的原因

- **The pairing:**
- **搭配方式：**

Put Neon on planning and judgment, and a cheaper sibling on the keystrokes
让 Neon 负责规划和判断，让一个更便宜的同系模型负责敲键盘

The planner reads the project in a mode where it can't change anything, writes the plan, hands out the work, and takes control back when an executor gets stuck twice on the same step or hits a decision the plan never made
规划者以一种无法改动任何东西的模式阅读项目，写出计划，分派工作，并在执行者在同一步骤上卡住两次、或遇到计划从未做出的决策时，把控制权拿回来

You're paying for the thinking, and the typing is the cheap part
你花钱买的是思考，而打字是便宜的那部分

- **Effort, by job:**
- **按工作设置 effort：**

Four levels exist, and the default isn't the same in every place you run it, so set it on purpose rather than inheriting one
共有四个级别，而且默认值在你运行它的每个地方并不相同，所以要有意识地设置，而不是沿用某个默认值

- **Low:** bulk work you can check at a glance, renames, extraction, formatting
- **Low（低）：**一眼就能检查的批量工作，如重命名、提取、格式化

- **Medium:** interactive work where you're sitting there answering
- **Medium（中）：**你坐在旁边随时回答的交互式工作

- **High:** planning, review, anything that runs while you're away
- **High（高）：**规划、评审，以及任何在你不在时运行的工作

- **The level above high:** the one hard job of the week, after you've seen it pay for itself at least once
- **高于 high 的那一级：**本周唯一的硬骨头任务，而且要在你至少一次看到它物有所值之后再用

The cost curve climbs much faster than the quality curve, which is why most of this guide runs on high
成本曲线的攀升速度远快于质量曲线，这就是本指南大部分内容都在 high 上运行的原因

> **嵌入帖** Google Antigravity（@antigravity） · https://x.com/antigravity/status/2120279327589773639
> 发布时间：2026-11-11 01:15:59（非洲/亚的斯亚贝巴时间，UTC+3；取自该帖 `created_at` 2026-11-10T22:15:59.000Z）
>
> Announcing /swarm, a new slash command in Google Antigravity for orchestrating specialized agents in parallel across the desktop app and CLI.
> 正式推出 /swarm，这是 Google Antigravity 中的一个新斜杠命令，用于在桌面应用和 CLI 中并行编排多个专职 Agent。
>
> Turn a single prompt into a coordinated multi-agent workflow where agents plan, build, and verify together on a live message board, with the flexibility to mix and match different models for each role.
> 把一条提示词变成协调一致的多 Agent 工作流，各 Agent 在一个实时消息看板上共同规划、构建和验证，并且可以灵活地为每个角色搭配不同的模型。
>
> 短链 `https://t.co/dPP5VffVRG` 指向该帖视频 https://x.com/antigravity/status/2120279327589773639/video/1
> 视频（未下载，保留源链接）：时长 7.7 秒；MP4 https://video.twimg.com/amplify_video/2120279299131412480/vid/avc1/1920x1080/OL96C7qXCb42QmGq.mp4 ；HLS https://video.twimg.com/amplify_video/2120279299131412480/pl/ByQYWDsk-BHWRYvb.m3u8

> ![嵌入帖视频预览图：Antigravity「Swarm」界面，输入框中键入「/」后弹出斜杠命令列表（debug、deploy、groups teamwork-preview、rate_review 等）](/images/zhuan-md/2026-12-12/0xchromium-805995/media/09-embedded-video-preview-antigravity-swarm--9Yv_Vs0vUcFbfF9.jpg)
>  - 本地保存副本：[media/09-embedded-video-preview-antigravity-swarm--9Yv_Vs0vUcFbfF9.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/09-embedded-video-preview-antigravity-swarm--9Yv_Vs0vUcFbfF9.jpg)
>  - Drive素材链接：https://drive.google.com/file/d/1TDJfgi90Fu0-7S1ihl_jkMmEmHcZuPW-/view
>  - Drive文件ID：1TDJfgi90Fu0-7S1ihl_jkMmEmHcZuPW-
>  - 源地址：https://pbs.twimg.com/amplify_video_thumb/2120279299131412480/img/-9Yv_Vs0vUcFbfF9.jpg
>  - 保存状态：已保存（嵌入帖视频预览图，官方 orig，1200×675 JPEG，35383 字节）

---

## Part 4: Write the four roles down

## 第 4 部分：把四个角色写下来

An agent without written limits re-decides its own scope on every run
没有书面限制的 Agent，每次运行都会重新决定自己的范围

Each role is a short file, and the same six lines describe all four
每个角色是一个简短的文件，同样的六行可以描述全部四个角色

```
NAME:      [one word, how everybody addresses it]
OWNS:      [one area, one sentence]
NEVER:     [the two or three things that belong to somebody else]
HANDS TO:  [who picks the work up next]
DONE MEANS: [the exact test that says this is finished]
PROOF:     [what it leaves behind so the checker can confirm it]
```

中文翻译：

```
NAME（名称）：      [一个词，大家平时怎么称呼它]
OWNS（负责）：      [一个领域，一句话]
NEVER（绝不）：     [属于别人的那两三件事]
HANDS TO（交给）：  [下一个接手工作的是谁]
DONE MEANS（完成意味着）： [判断这件事已完成的确切测试]
PROOF（证明）：     [它留下什么，让检查者能够确认]
```

- **The NEVER line is the one everybody skips:**
- **NEVER 这一行是所有人都会跳过的那一行：**

Without it the coordinator starts writing code because explaining was slower, and a worker starts making decisions because the brief felt thin
没有它，协调者会因为觉得解释太慢而开始自己写代码，工作者会因为觉得简报太单薄而开始自己做决定

Both feel helpful in the moment, and both produce work nobody agreed to
两者在当时都显得很有帮助，而且两者都会产出没人同意过的工作

- **PROOF is what separates a team from a group chat:**
- **PROOF 是区分团队和群聊的关键：**

A worker that reports "done" gives you a claim
工作者报告「done（完成）」时，给你的只是一个说法

A worker that reports "done, here's the command I ran, here's its output, here's the file I changed" gives the checker something to open
工作者报告「done，这是我运行的命令，这是它的输出，这是我改动的文件」时，就给了检查者可以打开核实的东西

![配图 3：「A Claim vs. Proof」，左侧「A CLAIM」只有「done ✓」，检查者能打开的是 nothing；右侧「PROOF」：done, 8 findings fixed，附命令与输出（npm test billing，42 passed, 0 failed）、FILES CHANGED、SKIPPED](/images/zhuan-md/2026-12-12/0xchromium-805995/media/03-HYN4dhuXUAIr0uG.jpg)
  - 本地保存副本：[media/03-HYN4dhuXUAIr0uG.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/03-HYN4dhuXUAIr0uG.jpg)
  - Drive素材链接：https://drive.google.com/file/d/14JxHD17w5Ug_4AX9fYhD7SC0mCasw0De/view
  - Drive文件ID：14JxHD17w5Ug_4AX9fYhD7SC0mCasw0De
  - 源地址：https://pbs.twimg.com/media/HYN4dhuXUAIr0uG.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 3，位于第 4 部分关于 PROOF 的段落之间，官方 orig，2400×1350 JPEG，156759 字节）

Make the proof part of the role rather than something you ask for afterwards
把证明作为角色的一部分，而不是事后才去索要

**The shared block, identical in all four:**
**共享模块，四个角色中完全相同：**

```
Rules for every agent on this project:

Work only inside your own area, as written in your role

Before you start, read the brief and the role of whoever
worked before you
If either contradicts your task, stop and say so rather
than deciding for yourself

Every claim needs something I can open: a file, a command
and its output, or a line number
Anything you inferred gets labelled as a guess

When you finish, leave your proof where your role says,
then say in one line what you did and what you skipped

Nothing leaves this machine without my approval
Drafts are always fine
```

中文翻译：

```
本项目所有 Agent 的规则：

只在你自己的领域内工作，按你角色中所写的来

开始之前，先阅读简报以及在你之前工作的那位的角色
如果其中任何一个与你的任务相矛盾，停下来说明，
而不是自己做决定

每个说法都需要有我能打开的东西：一个文件、一条命令
及其输出，或一个行号
任何你推断出来的内容都要标注为猜测

完成时，把你的证明留在角色指定的位置，
然后用一句话说明你做了什么、跳过了什么

未经我批准，任何东西都不能离开这台机器
草稿总是可以的
```

Have the coordinator write the role files, then edit them yourself:
让协调者来写角色文件，然后你自己去编辑它们：

```
Read this project and propose four role files using the
six-line format I gave you

One coordinator, two workers split by area, one checker

For the two workers, split the project so their areas don't
overlap at any point, and tell me where you drew the line
and why

For the checker, write a role that can confirm or reject
work without ever editing it

Show me all four before creating anything
```

中文翻译：

```
阅读这个项目，用我给你的六行格式
提出四个角色文件

一个协调者，两个按领域划分的工作者，一个检查者

对于两个工作者，划分项目时要让他们的领域在任何地方
都不重叠，并告诉我你把界线画在哪里
以及为什么

对于检查者，写一个能够确认或拒绝
工作、但从不编辑它的角色

在创建任何东西之前，先把四个都给我看
```

The useful part of that prompt is the sentence about where the line was drawn
这个提示词中有用的部分，是关于界线画在哪里的那句话

If the coordinator can't explain the split in one sentence, the split is wrong, and you'll find out two hours into a run instead
如果协调者无法用一句话解释这个划分，那这个划分就是错的，而你会在运行两小时后才发现这一点

---

## Part 5: The checker

## 第 5 部分：检查者

Of the four roles, this is the one that pays for itself fastest
在四个角色中，这是最快能收回成本的一个

- **What it does:**
- **它做什么：**

Opens every file a worker claims to have changed, runs the test the brief named, compares what the worker reported with what's actually there, and returns a verdict per item
打开工作者声称改动过的每一个文件，运行简报中指定的测试，把工作者报告的内容与实际存在的内容进行对比，并对每一项返回一个裁定

![配图 4：「Opens Everything, Changes Nothing」，检查者裁定表（ITEM / WHAT IT ACTUALLY SAW / VERDICT：PASS ×5、UNCHECKED ×1），右侧「Three nevers」：never edits a file、never runs a fix、never rewrites a report](/images/zhuan-md/2026-12-12/0xchromium-805995/media/04-HYN4jl0WUAA25Qm.jpg)
  - 本地保存副本：[media/04-HYN4jl0WUAA25Qm.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/04-HYN4jl0WUAA25Qm.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1yKLJcrD62stTyehBYCtmJjlbHZ7SQSm-/view
  - Drive文件ID：1yKLJcrD62stTyehBYCtmJjlbHZ7SQSm-
  - 源地址：https://pbs.twimg.com/media/HYN4jl0WUAA25Qm.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 4，位于第 5 部分「What it does」之后，官方 orig，2400×1350 JPEG，186805 字节）

- **What it must never do:**
- **它绝对不能做什么：**

Fix anything
修复任何东西

A checker with edit rights quietly becomes a second worker, and then nobody is checking
拥有编辑权限的检查者会悄悄变成第二个工作者，然后就没有人在做检查了

**The role, in full:**
**完整的角色定义：**

```
You check work, nothing else

For every item a worker reports:
- open the file and the line it names, and confirm it exists
- run the test the brief named, and paste the real output
- compare the claim with what you actually see
- check the item against the brief, never against what
  sounds reasonable

Return a table: item, PASS or FAIL, and for every FAIL
one line on what's missing

Never edit a file, never run a fix, never rewrite a report
If an item can't be checked from what's here, mark it
UNCHECKED and say what's missing
```

中文翻译：

```
你只检查工作，不做别的

对于工作者报告的每一项：
- 打开它指出的文件和行，确认其存在
- 运行简报中指定的测试，并粘贴真实输出
- 把说法与你实际看到的内容进行对比
- 依据简报检查该项，绝不要依据
  听起来合理的东西

返回一个表格：项目、PASS 或 FAIL，对于每个 FAIL
用一行说明缺少什么

绝不编辑文件，绝不运行修复，绝不改写报告
如果某项无法根据现有内容进行检查，就标记为
UNCHECKED，并说明缺少什么
```

- **Two failures this catches in week one:**
- **它在第一周就能抓到的两种失败：**

A test that passes because somebody made the test weaker
一个因为有人把测试改弱了而通过的测试

A finding that reads beautifully and points at a line that doesn't exist
一个读起来很漂亮、却指向一个并不存在的行的发现

---

## Part 6: The first run, in two passes

## 第 6 部分：首次运行，分两轮

Resist giving the team write access on day one
第一天不要给团队写权限

- **Pass one, read-only:**
- **第一轮，只读：**

Ask for an audit instead of a change
要求做一次审计，而不是一次改动

```
Run this as a team, read-only, nothing gets edited

Coordinator: split this project into two areas and brief
one worker on each

Worker 1: [first area, named exactly]
Worker 2: [second area, named exactly]

Each worker reports at most 8 findings, and every finding
carries the file, the line, and why it matters to me

Checker: open every file and line referenced, and reject
anything you can't confirm

Coordinator: give me one ranked list at the end, with the
rejected items listed separately so I can see what got caught
```

中文翻译：

```
以团队方式运行，只读，不编辑任何东西

协调者：把这个项目拆成两个领域，并分别向
每个工作者做简报

Worker 1：[第一个领域，准确命名]
Worker 2：[第二个领域，准确命名]

每个工作者最多报告 8 个发现，每个发现
都要带上文件、行号，以及它为什么对我重要

检查者：打开所有被引用的文件和行，拒绝
任何你无法确认的东西

协调者：最后给我一份排序后的清单，并把
被拒绝的项目单独列出，让我能看到哪些被拦下了
```

Read that rejected list first, before the findings
先读那份被拒绝的清单，再看发现

It tells you how well your roles are written, which is the thing you're actually testing on run one
它会告诉你角色写得有多好，而这正是你在第一次运行时真正要测试的东西

Then spot-check two findings by hand
然后手动抽查两个发现

- **Pass two, with ownership:**
- **第二轮，赋予所有权：**

Now the same team gets write access, on a branch, with a plan you approve before anything changes
现在同一个团队获得写权限，在一个分支上工作，并且在任何改动之前要有一份经你批准的计划

Set the plan to always wait for your approval, read it like you'd read a junior's first proposal, and send it back if the split looks wrong
把计划设置为始终等待你的批准，像阅读初级员工的第一份提案那样阅读它，如果划分看起来不对就把它退回去

The approval step feels slow for the first two runs and then saves you a whole afternoon on the third
批准这一步在前两次运行时会让人觉得慢，但到第三次时会为你省下整整一个下午

---

## Part 7: Watching four agents without four screens

## 第 7 部分：不用四个屏幕也能看着四个 Agent

The reason this is manageable is that the work happens on one shared board rather than in separate chats
之所以这件事可以管理，是因为工作发生在一块共享看板上，而不是分散在各个聊天里

**What you're reading:**
**你在看什么：**

Who's working, who's waiting, which brief each worker got, and what the checker has rejected
谁在工作，谁在等待，每个工作者拿到了哪份简报，以及检查者拒绝了什么

Idle agents spend nothing while they wait, so the board being quiet in places is normal
空闲的 Agent 在等待时不消耗任何东西，所以看板上某些地方安静是正常的

**When to step in:**
**何时介入：**

- **Two workers reporting on the same file** means your split failed, so stop and fix the roles rather than the output
- **两个工作者报告同一个文件**，说明你的划分失败了，所以停下来修复角色，而不是修复输出

- **The checker passing everything in the first ten minutes** means it was handed claims that were too vague to reject
- **检查者在最初十分钟内全部放行**，说明交给它的说法太模糊，模糊到无法拒绝

- **A worker going quiet for a long stretch** usually means it's stuck on a step it can't name, and a direct message to that worker is cheaper than letting it grind
- **某个工作者长时间没有动静**，通常意味着它卡在一个自己说不出名字的步骤上，直接给那个工作者发消息，比让它一直空耗更划算

You can write to one worker without stopping the rest, and that's the whole advantage of the board over a single chat
你可以给某一个工作者写消息而不打断其余的，这就是看板相对于单个聊天的全部优势

---

## Part 8: Approvals, and the phone

## 第 8 部分：审批，以及手机

Here's the part that decides whether your team can work without you
下面这部分决定了你的团队能否在没有你的情况下工作

- **The 3am problem:**
- **凌晨 3 点问题：**

Permissions exist so that risky steps wait for a human
权限的存在，是为了让有风险的步骤等待人工处理

At noon that's a two-second click
在中午，那只是一次两秒钟的点击

At 3am it's eight hours of a run standing still because an agent wanted to install one package
在凌晨 3 点，那就是一次运行因为某个 Agent 想安装一个软件包而原地停滞八小时

Half of the people who try an overnight job once and give up were stopped by exactly this, rather than by anything the model did
那些试过一次通宵任务就放弃的人中，有一半正是被这个问题拦住的，而不是被模型本身做的任何事拦住的

- **Two things fix it, and you need both:**
- **有两件事能解决它，而且两件都需要：**

Decide in advance, before the run, which categories pass on their own and which are worth stopping for
在运行之前提前决定，哪些类别可以自行放行，哪些值得停下来等待

Then turn on remote control, scan the code with your phone, and keep the ability to answer a question from wherever you are
然后打开远程控制，用手机扫码，保留随时随地回答问题的能力

> **嵌入帖** Google Antigravity（@antigravity） · https://x.com/antigravity/status/2118530564428833010
> 发布时间：2026-11-06 05:27:01（非洲/亚的斯亚贝巴时间，UTC+3；取自该帖 `created_at` 2026-11-06T02:27:01.000Z）
>
> We want Antigravity to be working for you all the time. We’ve been rolling out remote agents this week. Your tasks run in independent cloud virtual machines. Fire off a task, step away for coffee, unblock permissions from your phone, and come back to passed tests and a clean pull request. Available on all paid consumer plans.
> 我们希望 Antigravity 始终为你工作。本周我们一直在推出远程 Agent。你的任务会在独立的云端虚拟机中运行。发出一个任务，去喝杯咖啡，用手机解除权限阻塞，回来时就能看到通过的测试和一个干净的拉取请求。所有付费消费者套餐均可用。
>
> 短链 `https://t.co/4uHvjpUDd0` 指向该帖视频 https://x.com/antigravity/status/2118530564428833010/video/1
> 视频（未下载，保留源链接）：时长 59.8 秒；MP4 https://video.twimg.com/amplify_video/2118530363060334592/vid/avc1/1920x1080/-6wNXUfl0Wc0wmeq.mp4 ；HLS https://video.twimg.com/amplify_video/2118530363060334592/pl/GVSSDSPWBruvuFCk.m3u8

> ![嵌入帖视频预览图：Google Antigravity 产品工程负责人 Kevin Hou 坐在笔记本电脑前讲解](/images/zhuan-md/2026-12-12/0xchromium-805995/media/08-embedded-video-preview-antigravity-remote-Fg8XCXJQcsDOpgG7.jpg)
>  - 本地保存副本：[media/08-embedded-video-preview-antigravity-remote-Fg8XCXJQcsDOpgG7.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/08-embedded-video-preview-antigravity-remote-Fg8XCXJQcsDOpgG7.jpg)
>  - Drive素材链接：https://drive.google.com/file/d/1xOEIdwOm215NwbGZuP2PtYHrKfwzdY0v/view
>  - Drive文件ID：1xOEIdwOm215NwbGZuP2PtYHrKfwzdY0v
>  - 源地址：https://pbs.twimg.com/amplify_video_thumb/2118530363060334592/img/Fg8XCXJQcsDOpgG7.jpg
>  - 保存状态：已保存（嵌入帖视频预览图，官方 orig，1200×675 JPEG，70551 字节）

**The honest trade:**
**诚实的取舍：**

The fewer questions an agent asks, the more it finishes, and the more it can finish wrong
Agent 问的问题越少，它完成的就越多，而它可能错误地完成的也就越多

So the line isn't about how much you trust the model, it's about what you can undo in the morning
所以这条界线不在于你有多信任模型，而在于早上你能撤销什么

Work on a branch, let reversible things through, and keep a human on anything that touches the outside world
在分支上工作，让可逆的事情通过，凡是触及外部世界的事情都保留人工把关

---

## Part 9: Make the team keep what you taught it

## 第 9 部分：让团队记住你教给它的东西

Every correction you type normally dies when the session ends
你输入的每一条纠正，通常都会在会话结束时消失

You explain the same convention on Monday, and again on Thursday, to the same agent
周一你向同一个 Agent 解释同一条约定，周四又解释一遍

- **Turn corrections into standing rules:**
- **把纠正变成长期规则：**

At the end of a session, have the team propose what it learned as permanent project rules, and approve them one at a time
在会话结束时，让团队把它学到的东西作为永久的项目规则提出来，并逐条批准

```
Before we finish, go back over this session

List every correction I made, and for each one say whether
it was about this task only or about how this project works

For the second kind, propose one line to add to the project
rules, written so a new agent can follow it without this
conversation

Show me each line separately and wait for my yes
Propose nothing from my corrections about the task itself
```

中文翻译：

```
在我们结束之前，回顾一下这次会话

列出我做过的每一条纠正，并对每一条说明它
只与这个任务有关，还是与这个项目的运作方式有关

对于第二类，提出一行要加入项目
规则的内容，写法要让一个新的 Agent 无需这次
对话也能照着执行

把每一行分别给我看，并等我同意
对于我关于任务本身的纠正，不要提出任何内容
```

![配图 5：「Corrections Become Rules」，左侧本次会话的 4 条纠正（标 PROJECT / THIS TASK），右侧 PROJECT_RULES.md 及「PROPOSED · WAITS FOR YOUR YES」待批准条目](/images/zhuan-md/2026-12-12/0xchromium-805995/media/05-HYN4yeRW0AA5mcw.jpg)
  - 本地保存副本：[media/05-HYN4yeRW0AA5mcw.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/05-HYN4yeRW0AA5mcw.jpg)
  - Drive素材链接：https://drive.google.com/file/d/15cuL3NiHeXRLFd6af1fI3XdW0GbOZpAA/view
  - Drive文件ID：15cuL3NiHeXRLFd6af1fI3XdW0GbOZpAA
  - 源地址：https://pbs.twimg.com/media/HYN4yeRW0AA5mcw.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 5，位于第 9 部分提出规则的代码块之后，官方 orig，2400×1350 JPEG，192555 字节）

**What belongs in there:**
**什么应该放进去：**

Conventions, commands that actually work in this repo, the files nobody touches, the format you want reports in
约定、在这个仓库中确实可行的命令、没人会碰的文件、你希望报告采用的格式

- **What doesn't:**
- **什么不应该放进去：**

Anything tied to this week's task, which turns into a rule that quietly makes future runs worse
任何与本周任务绑定的东西，它会变成一条悄悄让以后的运行变差的规则

- **Clean it out monthly:**
- **每月清理一次：**

A rule whose reason is gone makes the whole team timid, and timid agents stop early and hand you work to finish yourself
一条已经失去理由的规则会让整个团队变得畏首畏尾，而畏首畏尾的 Agent 会提前停下，把活留给你自己收尾

---

## Part 10: What breaks, and how you spot it

## 第 10 部分：什么会出问题，以及如何发现

Four failures account for most bad runs
四种失败占了大多数糟糕运行的原因

- **The test got weaker, not the code stronger:**
- **是测试变弱了，而不是代码变强了：**

A suite goes green because an assertion was loosened
测试套件变绿，是因为某个断言被放宽了

Spot it by reading the test diff before the code diff, every single time
发现它的办法是：每一次都先读测试的 diff，再读代码的 diff

- **A confident finding that points nowhere:**
- **一个自信满满却无所指向的发现：**

The file is real, the line number isn't, or the function was renamed last month
文件是真的，行号却不是，或者那个函数上个月已经被重命名了

This is exactly what the checker exists for, and it's why the checker has to open files rather than reason about them
这正是检查者存在的意义，也是检查者必须打开文件、而不是凭推理去判断文件的原因

- **Two workers editing the same thing:**
- **两个工作者编辑同一个东西：**

Your split was written by area in words but the areas overlap in files
你的划分在文字上是按领域写的，但这些领域在文件层面是重叠的

Fix the roles, never the output
修复角色，永远不要修复输出

- **Done declared early:**
- **过早宣布完成：**

A worker finishes, the report sounds complete, and three items from the brief were quietly dropped
工作者完成了，报告听起来很完整，而简报中的三项被悄悄漏掉了

The cure is in the brief: DONE MEANS has to be a test somebody else can run, rather than a description
解决办法就在简报里：DONE MEANS 必须是别人也能运行的一个测试，而不是一段描述

---

## Part 11: What a team costs, and where it leaks

## 第 11 部分：一个团队的成本，以及它在哪里漏钱

A team is not free, and four agents working in parallel spend roughly like four agents working in parallel
团队不是免费的，四个 Agent 并行工作，花费大致就像四个 Agent 并行工作

**Where the money actually goes:**
**钱实际上花在哪里：**

Repeated reading of the same project is the biggest line, and it's also the one with a discount: cached input runs at a fraction of fresh input, so a stable brief at the top of every prompt is worth real money
反复读取同一个项目是最大的一项，它同时也是有折扣的一项：缓存输入的价格只是新输入的一小部分，所以在每个提示词顶部放一份稳定的简报，是真能省钱的

What breaks that discount is anything changing at the top of your prompt, a timestamp being the classic example
破坏这项折扣的，是提示词顶部任何会变化的东西，时间戳就是典型例子

**Three rules that keep the bill sane:**
**让账单保持合理的三条规则：**

- **Never run a team on a job one agent can finish in two minutes**, because the briefing and merging cost more than the work
- **永远不要让一个团队去做一个 Agent 两分钟就能完成的工作**，因为写简报和合并的成本比工作本身还高

- **Keep the expensive model on planning, review and the final call**, and everything else on the cheap one
- **让昂贵的模型负责规划、评审和最终拍板**，其他一切都交给便宜的模型

- **Turn off overage billing until you know your weekly burn**, so a bad Tuesday costs you a pause rather than a bill
- **在你了解自己每周的消耗之前，关闭超额计费**，这样一个糟糕的星期二让你付出的只是一次暂停，而不是一张账单

**And the number moves under you:**
**而且这个数字会在你脚下变动：**

The harness is being optimized weekly, so what you measured last week isn't what you'll spend this week
harness 每周都在被优化，所以你上周测出来的，并不是你这周要花的

> **嵌入帖** Varun Mohan（@_mohansolo） · https://x.com/_mohansolo/status/2125337132021780867
> 发布时间：2026-11-25 00:13:53（非洲/亚的斯亚贝巴时间，UTC+3；取自该帖 `created_at` 2026-11-24T21:13:53.000Z）
>
> We've optimized the AGY harness even more in the new release.
> 在新版本中，我们进一步优化了 AGY harness。
>
> On Neon, it now consumes 12% less quota per task and finishes tasks 17% faster!
> 在 Neon 上，它现在每个任务消耗的配额减少了 12%，完成任务的速度提升了 17%！
>
> We are relentlessly making Antigravity better, cheaper, and faster for our users.
> 我们正在不懈地为用户把 Antigravity 做得更好、更便宜、更快。
>
> More to come today 👀
> 今天还有更多内容 👀
>
> 该帖无媒体。

Measure your own burn on your own project, rather than quoting anybody's published figure, mine included
在你自己的项目上测量你自己的消耗，而不要引用任何人公布的数字，包括我的

---

## Part 12: Build it tonight

## 第 12 部分：今晚就搭起来

- **Twenty minutes, the setup:**
- **二十分钟，环境准备：**

Install, sign in, set your permission split, keep the machine awake, turn on remote control
安装，登录，设置你的权限划分，让机器保持唤醒，打开远程控制

- **Thirty minutes, the roles:**
- **三十分钟，角色：**

Have the coordinator propose the four role files, then rewrite the NEVER and DONE MEANS lines yourself, because those two are about your project and nobody else can write them
让协调者提出四个角色文件，然后你自己重写 NEVER 和 DONE MEANS 这两行，因为这两行关乎你的项目，别人都写不了

![配图 6：「Ninety-Five Minutes Tonight」，五个步骤：20 MIN Setup、30 MIN The roles、30 MIN Read-only run、15 MIN The rules、TOMORROW Write access](/images/zhuan-md/2026-12-12/0xchromium-805995/media/06-HYN46UuWcAA9uUQ.jpg)
  - 本地保存副本：[media/06-HYN46UuWcAA9uUQ.jpg](/images/zhuan-md/2026-12-12/0xchromium-805995/media/06-HYN46UuWcAA9uUQ.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1bOkV8lMPg3gpyCO_7EtGwXPIGhFw8xbZ/view
  - Drive文件ID：1bOkV8lMPg3gpyCO_7EtGwXPIGhFw8xbZ
  - 源地址：https://pbs.twimg.com/media/HYN46UuWcAA9uUQ.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 6，位于第 12 部分角色步骤之后，官方 orig，2400×1350 JPEG，205458 字节）

- **Thirty minutes, the read-only run:**
- **三十分钟，只读运行：**

Two areas, eight findings each, the checker rejecting whatever it can't confirm
两个领域，每个最多八个发现，检查者拒绝任何它无法确认的东西

Read the rejected list, then verify two findings by hand
阅读被拒绝的清单，然后手动核实两个发现

- **Fifteen minutes, the rules:**
- **十五分钟，规则：**

End the session by turning your corrections into project rules, approving each one
在会话结束时，把你的纠正转化为项目规则，逐条批准

- **Tomorrow:**
- **明天：**

The same team, write access, on a branch, with a plan you approve
同一个团队，写权限，在一个分支上，并附一份经你批准的计划

---

## Conclusion

## 结语

The model you run is the smallest decision here
你运行哪个模型，是这里最小的一个决定

Four roles with one job each, a checker that can't edit, proof attached to every claim, and permissions you decided before the run instead of during it
四个角色各司其职，一个不能编辑的检查者，每个说法都附带证明，以及你在运行之前而不是运行之中就决定好的权限

That's what turns 12.8 into 39.0, and none of it is a prompt trick
这就是把 12.8 变成 39.0 的东西，而且这一切都不是提示词技巧

Write the four role files tonight and give the team one read-only job
今晚就写下四个角色文件，并交给团队一个只读任务

By the second run you'll stop reading the findings first, and start reading what the checker threw out
到第二次运行时，你会不再先读发现，而是开始先读检查者扔掉了什么

**嵌入帖汇总：**

- Google DeepMind（@GoogleDeepMind） · https://x.com/GoogleDeepMind/status/2123167884411077030 · 发布 2026-11-19 00:34:04（UTC+3）
- Google Antigravity（@antigravity） · https://x.com/antigravity/status/2120279327589773639 · 发布 2026-11-11 01:15:59（UTC+3）
- Google Antigravity（@antigravity） · https://x.com/antigravity/status/2118530564428833010 · 发布 2026-11-06 05:27:01（UTC+3）
- Varun Mohan（@_mohansolo） · https://x.com/_mohansolo/status/2125337132021780867 · 发布 2026-11-25 00:13:53（UTC+3）

**媒体汇总：**

- 已保存静态图 10 张：Article 封面 1 + 配图 6 + 嵌入帖 @GoogleDeepMind 配图 1 + 嵌入帖 @antigravity 视频预览图 2。
- 未下载视频：2 个（嵌入帖 @antigravity 的两个视频，已保留源链接）。
