---
date: "2027-01-01"
slug: iamdailun-127175
title: "顶级开发者的Agent配置：T3 Code创始人Theo的10条神级提示词"
canonicalUrl: "https://x.com/iamdailun/status/2138581256896127175"
authorHandle: "iamdailun"
authorName: "戴伦"
sourceUrl: "https://x.com/iamdailun"
originalFilename: "顶级开发者的Agent配置：T3 Code创始人Theo的10条神级提示词.md"
classification: "Agent"
lang: "zh"
---

- **原文语言：** 主帖与 X Article 正文为中文；文末总提示词为英文
- **版本：** v1
- **抓取说明：** 按 ID 直接读取时，文章正文有 2 处出现乱码替换字符；内置 X 会话检索返回的同一文章附带副本内容完整。除这 2 处外，两份正文完全一致，本归档采用该完整副本，对应字符分别为“库”和“最”。

用 AI 写了一年代码，今年最后一天，是时候让 AI 给自己擦屁股了！ 

T3 Code 创始人 Theo 分享了自家项目里实战跑通的 10 条 Agent 过夜提示词，一条帖子直接干出 200万+浏览、2.6万+收藏。

直接把文章链接发给你的 Claude、Codex、Gemini，别把 2026 的屎山代码带进 2027！ https://t.co/lOrtKULMr0

主帖中的短链接 https://t.co/lOrtKULMr0 指向 https://x.com/i/article/2138317032080941056 。

## X Article：顶级开发者的Agent配置：T3 Code创始人Theo的10条神级提示词

![](/images/zhuan-md/2027-01-01/iamdailun-127175/media/01-封面.jpg)

T3 Code 创始人 · Theo

顶级开发者

Agent配置10招

T3

### 文章正文

前几天，T3 Code 创始人、知名全栈开发者 Theo（@theo，48.2 万粉）在 X 上公开了自己用来维护代码仓库的 10 条 Agent 提示词和配置思路。这条帖子很快拿到 210 万浏览、9,296 赞和 2.5 万收藏，不少开发者直接照抄进 Claude Code 和 Codex 跑了一整晚。

（⚠️文末附完整原版提示词，可直接复制本文链接给agent）

发帖的契机很直接：2026 年 12 月底，Claude 订阅正好遇上额度重置加上 2 倍用量加成，Theo 说现在很难把额度用完，索性把自己在真实项目里跑过的一整套“给代码库和 Agent 同时提速”的提示词全放了出来。他在最后一条补充里提到，这 10 条几乎都在自家真实代码库里跑过，效果好到连自己都意外，而且多数任务可以直接在手机上发出去，睡一觉起来收结果。

如果只看英文原帖，里面夹着 Evals、worktree、Slop Audit、PR、CI 这类工程词，读起来容易发懵。整套配置跑起来就 5 步：

1. 留历史：先把所有 Agent 的历史记录留足 6 个月；

2. 找优化：让 Agent 翻历史、扫代码，挖出算力、等待、成本、测试和构建里的拖累；

3. 派第二个 Agent 证伪：不听一面之词，专门派另一个 Agent 尝试证明每条发现是错的；

4. 开 PR 分级：扛住挑战的优化，单独提交修改草稿（PR，即 Pull Request），按收益大小和高中低风险排序；

5. 人工把门：关闭旧单子，以及涉及计费、登录权限、数据迁移和删数据的改动，必须等人类点头（文末 49 行整理版还把“删除测试”也收紧成了必须先批准）

下面按原帖顺序，把这 10 条提示词完整还原出来，并把每条的关键机制和术语用大白话补一句说明。

#### 第一组（步骤 01–03）：先留半年历史，给 Agent 自己减负

前三条的重点很一致：先别急着改业务代码，先把 AI 干活的环境和记录理顺，后面几招才有账可查。

##### 01｜把 Agent 历史记录至少保留 6 个月

Theo 说这步最轻，却给后面好几步铺路——步骤 02、03 的瓶颈排查和步骤 05 的错题评测，全都要回头翻你的 Agent 历史记录：

检查我所有机器上所有代码 Agent（例如 Claude Code、Codex、Antigravity 等）的配置文件，确保它们全部至少保留 6 个月的历史记录

##### 02｜审计算力瓶颈（标签：COMPUTE WINS）

Theo 建议最先跑这条。电脑 CPU 和内存不卡了，Agent 才能同时并行干更多活：

审计我在这个代码库里使用 Agent 的历史记录，找出我们被 CPU、内存和算力可用性卡脖子的地方。怎么优化代码库和工作流来减少算力消耗？把找到的所有优化点分别提 PR，按收益大小和风险等级（高、中、低）排序，在描述顶部统一标上 "COMPUTE WINS"

##### 03｜加速慢工具调用（标签：TOOL CALL WINS）

和第 2 步同样的翻旧账思路，只是专门盯“Agent 在哪些工具调用上干等太久”。注意这里的“提速 10 倍”是写在提示词里的优化目标，原帖没有给出实测提速倍数：

审计我在这个代码库里使用 Agent 的历史记录，找出工具调用很慢的地方。有多少时间花在等待上？哪些环节能提速 10 倍？为所有发现的优化点提 PR，按收益大小和风险等级（高、中、低）排序，在描述顶部统一标上 "TOOL CALL WINS"

#### 第二组（步骤 04–06）：激将法挖性能、历史转考题、双 Agent 清废代码

这三条是全串互动最高的部分，单是第 4 条就拿了 60.9 万浏览和 4,171 次收藏。

##### 04｜用激将法狩猎隐藏的 10 倍性能提升（标签：10WH）

这条的灵感来自电商平台 Shopify 的 CEO Tobi Lütke（@tobi）。原帖的做法是让主 Agent 自己新开一个 Claude Opus（Claude 旗舰推理模型）子线程，故意告诉它“我朋友看过这个应用，说里面藏着 10 倍以上的性能提升”，再由主 Agent 每隔 1 到 2 小时巡检催促（你也可以手动新开对话照着催）

这里有两个细节特别关键：一是硬性规定“没有数据，不谈理论”，动手前必须先测出当前速度，每个修复放进独立的 worktree（可以理解成互不干扰的独立工作副本）里改，再测改完的数据，连超大账号、弱网、老设备和断网重连这些坏情况也要一起测；二是每隔 1 到 2 小时催一次，一旦它停下来，就用第二段话继续刺激它往深处挖：

第一轮（新开 Opus 线程发出）：我朋友看了这个应用，说运行时里藏着一个 10 倍以上的性能提升。把它找出来用大量子 Agent 搜遍所有可能的位置：启动、渲染、网络、数据库、内存、后台任务。提任何方案前先测出今天的数据。没有数据，不谈理论当你对某个点有把握时，给它配一个独立的 Agent 和独立 worktree 去写修复，并测出改动前后的数据。把糟糕的条件也测一遍：超大账号、弱网环境、老旧设备、断网重连把找到的优化点分别提 PR，顶部统一标上 "10WH (10x Win Hunt)"提完 PR 后，维护一份按收益大小和风险等级（高、中、低）排序的动态清单追问（每隔 1–2 小时检查一次，如果停滞就发这句）：这些改进确实挺厉害，但我朋友说这些都不是他找到的那个。继续找。如果有 PR 的风险还不是“低风险”，让负责它的 Agent 尽量把风险修掉。我要尽可能多的高收益、低风险 PR

##### 05｜把历史踩坑做成自动评测集（Evals）

Eval（评测集）说白了就是“自动错题本”。让 Agent 扫遍你所有工具的历史记录，把反复栽过的跟头抽出来，连同当时用的技能、工具、系统提示词和 CLAUDE.md / AGENTS.md（给 AI 看的项目规则说明书）放进一个好改的测试环境里。先验证它确实还会像平时那样犯错，再让它自己反复改提示词和工具，把分数拉上去。（照抄时记得把末句的“4 小时后重置”删掉或改成你自己的时间窗口；用 Codex 跑就把工具名替换掉。）

扫一遍我整个 Agent 车队的全部历史记录，把反复出现的失败案例拎出来，帮我做成一套用来改进本项目工具链质量的 Eval。理想情况下，我们应该能在一个方便编辑修改的简单测试环境里，连同技能、工具、系统提示词、CLAUDE.md 和 AGENTS.md（原帖写作 agentmd）一起，完整复现 Agent 遇到过的具体失败点抽完这些案例并做成 Eval 后，先确认它们仍会像真实使用时那样失败。确认之后，开始迭代这些系统提示词、技能和工具，把我们原本很难看的 Eval 分数尽可能拉高记得直接在 Claude Code 里跑这套 Eval，这样能用上我订阅里带补贴的额度。额度 4 小时后重置，在这之前尽量高度并行，能跑多少跑多少

##### 06｜全库清剿 AI 垃圾代码（SLOP AUDIT，只出报告不改代码）

用 AI 写久了，仓库里难免堆满“看着像那么回事、实际毫无用处”的废代码（英文里常叫 Slop）。Theo 在这条里设计了一套找茬 Agent 对抗辩护 Agent 的机制：第一个 Agent 对照 6 类废代码清单通读全部文件，第二个 Agent 的唯一任务是证明这段代码其实删不得（不仅查普通引用，还要查配置、入口、构建脚本、动态加载和别人安装或分叉的依赖）。最后只交体检报告，一行代码都不改：

我派你去做一次深度 SLOP AUDIT（AI 垃圾代码审计）。用工作流调动大量子 Agent，不要放过任何角落1. 先上网搜真实案例，把大模型常往代码库里塞的垃圾整理成一份清单：永远不会挂的测试、什么也不干的空壳封装、复读代码本身的废话注释、没人需要的“兼容旧版”代码、不可能触发的防御分支、同一段逻辑写三遍2. 对照清单，完整阅读每一个源码和测试文件，不要抽样3. 把每条发现交给第二个 Agent，它的任务是证明这段代码其实有必要存在。普通 import 引用以外，还要查配置文件、入口点、构建脚本、动态加载，以及别人安装或 fork 时的依赖4. 合并重复项，同一行代码只算一次现在不要改任何代码。回来汇报有哪些类型的垃圾代码、都在哪、能删多少行、每组删掉的风险有多高，以及排查途中顺带发现的真正 Bug

#### 第三组（步骤 07–10）：省云账单、清积压 PR、删废单测、给 CI 提速

后四条更偏中大型项目与团队仓库维护，亮点在于把“什么能让 AI 自动干、什么必须人类签字”划得很死。后面会多次提到 CI（持续集成），它指的是每次改完代码后自动跑的检查与打包流水线：

##### 07｜省云账单、缩短用户等待时间

动手前同样先派独立 Agent 证伪每个点子；无副作用的小优化可自行合并，但碰上计费、登录鉴权、数据迁移、删数据必须停下来等人批；最后还加了防空转的退出条件——连续两轮找不到值得上线的内容就自动停：

把这个代码库里所有烧钱或让用户干等的地方全挖出来：重复查数据库、查出远超实际需要的字段、缺缓存、超大响应体、噪点日志、没人需要却一直在跑的定时任务。能查服务商和账单的地方就去查，查不到立刻问我动手之前，先让一个独立的 Agent 尝试证明每个点子是错的。只有扛住挑战的才推进每个优化点单独提一个小 PR，配独立子 Agent 和改动前后数字，一直盯到 CI 变绿、评审意见处理完没副作用的稳赚优化你自己合并。凡是涉及计费、鉴权、数据迁移或删数据的，等我来定没点子时，问一个全新子 Agent“还能怎么减少数据库往返？”然后继续。连续两轮找不到值得上线的内容就停

##### 08｜清理积压的 PR 和 Issue

一次用约 30 个 Agent 并行审全库未关闭的 PR 和问题单，但把安全护栏卡得很严：维护者近 7 天动过的绝不碰；动手关闭前先汇报总数、20 个示例（含最没把握的）和 3 条拟发留言模板，等人类批了再复查新动态并留自动化说明：

这个仓库里积压了太多未关闭的 PR 和 Issue。帮我在不丢掉重要内容的前提下尽量多关掉一些。现在有了 Agent，写代码成本低了，就按这个思路处理审查仓库里当前所有未关闭的 Issue 和 PR，一个不漏。用工作流并发约 30 个 Agent，别把这台机器跑崩，注意控制内存和 CPU 占用确保每个审查 Agent 都读完整个 PR/Issue，对照当前代码、近期提交和历史已关条目。只要是已修复、重复、过时、超出范围或太小无关紧要的就关掉，倾向于关闭，反正随时能重开维护者过去 7 天内动过的条目一律不动关闭任何条目之前，先给我看总数、20 个示例（包括你最没把握的那些）以及 3 条留言样本我批准之后，关闭前再复核每条有没有新动态，留一句简短原因，注明这是自动清理、误关可重开。注意省着用 GitHub 速率限制（想更高效可以参考 T3 Code 仓库的做法）。最后列出我应该最先查看的剩余条目

##### 09｜清理慢、飘、没用的单元测试

很多项目跑测试动辄十几分钟，还经常无故报错（即 Flaky 不稳定测试）。Theo 的做法是先连跑 10 遍全量测试抓出时好时坏的测试，再翻过去 30 天的失败记录，把真正拦住过 Bug 的保下来，剩下的派一群便宜的小 Agent 逐个分出“保留、精简、删除”：

这个仓库的测试又慢、又不稳定，还堆满垃圾。我要做一次大清理，我敢打赌删掉一半都没人察觉先测基线：总测试耗时、CI 实际总耗时（从触发到跑完的真实等待时长），以及 CI 无故失败的频率。把全量测试连跑 10 遍来抓不稳定测试之后翻查过去 30 天真实 PR 和我本地用 Agent 时的所有 CI 失败记录，找出真正抓到过错误或拦住过老功能改坏（回归）的测试，标记为“好测试”再用工作流派一群便宜的小 Agent，把剩下的测试分别标为保留、精简或删除。删掉永远不会挂的测试、重复类型系统已经保证过的测试、测框架本身而不是测业务代码的测试，以及检查某个已删功能是否仍然不存在的测试（这种真的存在）没做出一个带改动前后对比数据的 PR 之前别回来。如果 CI 实际总耗时没降下来，查出是什么拖慢了它，一并修掉

##### 10｜让 CI 快得多、也更省钱（标签：CI Win）

这条是全串阅读量第二高的单条（39.5 万浏览 / 3,080 收藏），明确设了“至少快 2 倍、目标 4 倍”的目标，还要求每个 PR 换算出 30 天省下的时间和美元费用：

受够了我们的 CI 这么慢。我知道至少能提速 2 倍，目标冲 4 倍找出可以拆分和并行化的地方。去 GitHub 看 T3 Code 仓库找灵感，他们已经做到 10 分钟内完成五六个平台的构建发布如果我们还在用原生 GitHub Actions 或同类慢平台，评估一下 Blacksmith、Depot 这类更快的平台来进一步提速为找到的每个优化点提 PR，描述顶部标 "CI Win"，开头写清三件事：1. 即时提速，例如：2m31s -> 1m54s（缩减 x%）2. 按 30 天估算省下的时间与费用，例如：30 天：852 小时 -> 205 小时（约省 $85）3. 合并风险（高、中、低）在回复里把你提的所有 PR 按收益大小和风险排序（高收益低风险排最前）。如果你找到的优化足够多，问我拿权限，我会让你开始自动合并低风险那些

#### 跑一晚真有用吗？核对一次真实实测，顺便给“快 4 倍”泼点冷水

看完 10 条提示词，自然会问两个问题：真实跑起来效果怎么样？会不会把订阅额度一夜烧干？

先看一份公开实测。开发者 Peter（@peterpme）在 12 月 25 日照着 Theo 的提示词，睡前挂在自己项目上跑了一通宵。第二天一早他晒出的结果挺具体：

Agent 开 worktree 独立副本干活时，CPU 占用降了 5 倍；

Agent 干完活不再动不动停下来问“要不要继续”；

一口气分诊理清了仓库里积压的 97 个 PR；

顺带揪出了一个夜间偶发失败测试背后藏着的真 Bug；

所有 Agent 的历史保留时间从 30 天拉长到了 1 年

让人意外的是额度消耗：这一整晚跑下来，只用掉了他每周 Claude 订阅额度的 3%。（注：以上为 @peterpme 在 X 平台公开自述的个人仓库实测结果，未附完整仓库对比日志；Theo 本人也只表示“效果意外好用”，未公开自家仓库的具体提速数字。）

如果你维护的是个人小工具或中小项目，不要直接把 49 行总提示词整坨丢进去一键全跑。一来 08（30 并发清积压 PR）和 10（多平台 CI 换云厂商）小项目根本用不上，硬跑只会白烧额度；二来一觉醒来面对几十个 PR，光人工审查就能把你累趴。更稳的做法是先跑 01（留 6 个月历史） 和 06（只出报告不改代码的废代码体检），摸清自己项目的底子，再挑最痛的那一条单跑

#### 附：可直接复制的 49 行英文总提示词（Master Prompt）

下面这份是按 Theo 原帖 10 步整理出的 49 行执行版总提示词，顶部已经补齐了“只开 PR 不推 main、删除或关闭前必须等批准、涉及计费/鉴权/迁移/删数据必须人工审批、先测前后数据、按收益和风险分级排序”五条硬规矩。相比 Theo 原帖，这份 49 行版本还收紧了权限——把原帖里“允许自动合并”“直接删废单测”的口子全改成了必须先等人类批准，更适合直接抄作业

需要完整留存原版或丢给 Claude Code / Codex / Gemini 按需删减步骤的，可以直接复制本文链接！

### 文末英文总提示词：原始可复制版本

以下保留 X 返回的完整原始代码块，共 49 行。其后为逐行中英文对照。

~~~text
Run Theo's (@theo) codebase speed playbook on this repository, in order.

Ground rules for every step:
- Work on branches and open PRs. Never push to main.
- Do not delete code, tests, PRs, issues or data until I approve.
- Anything touching billing, auth, migrations or deleting data waits for me.
- Measure before and after. No number, no theory.
- Rank every win by size of win and risk (high, medium, low).

01. Keep agent history
Go through all the agent configs on all my machines for the code agents I use, such as Claude Code, Codex, Antigravity etc. Make sure they all preserve history for at least 6 months. Show me any config change before you make it.

02. Compute bottlenecks
Audit my history using agents in this codebase and find places where we were bottlenecked by CPU, RAM and compute availability. How can we optimize our codebase and our workflows to use less compute? Open PRs for all the wins you find, rank them by size of win and level of risk (high, medium and low). Label them all "COMPUTE WINS" at the top of the description.

03. Slow tool calls
Audit my history using agents in this codebase and find places where tool calls were slow. How much time is spent waiting on things? What things can we speed up by 10x? Open PRs for all the wins you find, rank them by size of win and level of risk (high, medium and low). Label them all "TOOL CALL WINS" at the top of the description.

04. Hidden 10x win hunt
Start a new thread with: "My friend looked at this app and said there's a 10x+ performance win hiding in the runtime. Find it. Use lots of subagents to hunt everywhere it could be: startup, rendering, network, database, memory, background work. Measure what happens today before you propose anything. No number, no theory. When you're confident in one, give it its own agent and worktree to build the fix and measure before and after. Test the bad conditions too: huge accounts, slow networks, old devices, a dropped connection. File PRs for the wins you find. Label all of them "10WH (10x Win Hunt)". Keep a running rank by size of win and level of risk."
Check in every 1-2 hours. If it stalled, send: "these are all impressive wins, but my friend said none of them are the one they found. Keep hunting. If any PRs aren't already at "low risk", tell the agent that owns them to fix the risks where possible. I want as many low risk, high win PRs as possible"

05. History into evals
Go through my entire history across the fleet, take the failure cases that pop up regularly, and turn them into an eval for the tooling in this project, with skills, tools, system prompt and CLAUDE.md / AGENTS.md in a simple test environment. Confirm the evals still fail the way they did in real usage. Then iterate on system prompts, skills and tools to take a bad score as high as possible. Parallelize heavily.

06. Slop audit (report only)
Run a SLOP AUDIT with tons of subagents.
1. Search the web for real examples of the junk LLMs add to codebases and turn them into a catalog: tests that can't fail, wrappers that do nothing, comments that repeat the code, "legacy" support nobody needs, handling for cases that can't happen, the same logic written three times.
2. Read every source and test file in full against that catalog. No sampling.
3. Give every finding to a second agent whose job is to prove the code is needed. Check config, entry points, build scripts, dynamic loading and anything other people install or fork.
4. Merge duplicates so each line is only counted once.
Don't change any code. Report the types of slop, where they are, how many lines can go, how risky each group is and any real bugs found.

07. Cost and wait time
Dig through this codebase for everything that costs us money or makes users wait: repeated database trips, queries that fetch more than they use, missing caches, huge payloads, noisy logs, jobs that run when nobody needs them. Check the providers and bills where you can, and ask me if you can't.
Before any work starts, have a separate agent try to prove each idea wrong. Only build the ones that survive. Make one small PR per win, each with its own subagent and before and after numbers, watched until CI is green and reviews comments are handled.
When you run out of ideas, ask a fresh subagent "how else can we trim database trips?" and go again. Stop when two rounds in a row find nothing worth shipping.

08. PR and issue cleanup (ask before closing)
Review every open issue and PR, with about 30 agents at a time, watching RAM and CPU. Check each against current code, recent commits and past closed items. Propose closing it if it's fixed, a duplicate, stale, out of scope or too small to matter. Leave alone anything a maintainer touched in the last 7 days.
Before closing anything, show me the totals, 20 examples including the ones you're least sure about, and 3 sample comments. After I approve, recheck each one for new activity, leave a short reason, and say it was an automated pass and we'll reopen it if we got it wrong.

09. Useless test purge (ask before deleting)
Get a baseline: total test time, CI wall time and how often CI fails for no good reason. Run the full suite 10 times to catch flakes. Check CI failures in real PRs and my local agent use over the last 30 days, and flag tests that caught mistakes or prevented regressions as "good tests". Use a swarm of small, cheap agents to mark the rest keep, trim or delete. Show me the delete list and wait for my approval. Then open one PR with before and after numbers. If CI wall time didn't drop, find out what's holding it up and fix that too.

10. Faster CI
Make CI at least 2x faster. Aim for 4x. Find places to break things up and parallelize. If we're on stock GitHub Actions or similarly slow, evaluate faster platforms like Blacksmith and Depot. Open PRs labeled "CI Win" that state the immediate improvement, estimated 30-day time and cost savings, and merge risk. Rank them by size of win and risk. Ask me before auto merging any low risk PR.

Finish with one summary: every PR opened, its label, win size and risk, plus anything waiting for my approval.
~~~

### 文末英文总提示词：逐行中英文对照

Run Theo's (@theo) codebase speed playbook on this repository, in order.  
按顺序在这个代码仓库上运行 Theo（@theo）的代码库提速手册。  

Ground rules for every step:  
每一步都要遵守的基本规则：  

- Work on branches and open PRs. Never push to main.  
  - 在分支上工作并提交 PR。绝不推送到 main。  

- Do not delete code, tests, PRs, issues or data until I approve.  
  - 在我批准之前，不要删除代码、测试、PR、Issue 或数据。  

- Anything touching billing, auth, migrations or deleting data waits for me.  
  - 任何涉及计费、身份验证与授权、数据迁移或删除数据的改动，都要等我决定。  

- Measure before and after. No number, no theory.  
  - 改动前后都要测量。没有数据，不谈理论。  

- Rank every win by size of win and risk (high, medium, low).  
  - 按收益大小和风险（高、中、低）为每项优化排序。  

01. Keep agent history  
    01. 保留 Agent 历史记录  

Go through all the agent configs on all my machines for the code agents I use, such as Claude Code, Codex, Antigravity etc. Make sure they all preserve history for at least 6 months. Show me any config change before you make it.  
检查我所有机器上所使用的代码 Agent（例如 Claude Code、Codex、Antigravity 等）的全部 Agent 配置。确保它们全部至少保留 6 个月的历史记录。进行任何配置更改之前，先把更改内容给我看。  

02. Compute bottlenecks  
    02. 算力瓶颈  

Audit my history using agents in this codebase and find places where we were bottlenecked by CPU, RAM and compute availability. How can we optimize our codebase and our workflows to use less compute? Open PRs for all the wins you find, rank them by size of win and level of risk (high, medium and low). Label them all "COMPUTE WINS" at the top of the description.  
审计我在这个代码库中使用 Agent 的历史记录，找出我们受到 CPU、内存和算力可用性限制的地方。我们怎样优化代码库和工作流，以减少算力消耗？为找到的所有优化点提交 PR，按收益大小和风险等级（高、中、低）排序。在所有 PR 的描述顶部统一标注 "COMPUTE WINS"。  

03. Slow tool calls  
    03. 缓慢的工具调用  

Audit my history using agents in this codebase and find places where tool calls were slow. How much time is spent waiting on things? What things can we speed up by 10x? Open PRs for all the wins you find, rank them by size of win and level of risk (high, medium and low). Label them all "TOOL CALL WINS" at the top of the description.  
审计我在这个代码库中使用 Agent 的历史记录，找出工具调用缓慢的地方。有多少时间花在等待上？哪些环节能提速 10 倍？为找到的所有优化点提交 PR，按收益大小和风险等级（高、中、低）排序。在所有 PR 的描述顶部统一标注 "TOOL CALL WINS"。  

04. Hidden 10x win hunt  
    04. 搜寻隐藏的 10 倍性能提升  

Start a new thread with: "My friend looked at this app and said there's a 10x+ performance win hiding in the runtime. Find it. Use lots of subagents to hunt everywhere it could be: startup, rendering, network, database, memory, background work. Measure what happens today before you propose anything. No number, no theory. When you're confident in one, give it its own agent and worktree to build the fix and measure before and after. Test the bad conditions too: huge accounts, slow networks, old devices, a dropped connection. File PRs for the wins you find. Label all of them "10WH (10x Win Hunt)". Keep a running rank by size of win and level of risk."  
用以下内容开启一个新线程："我的朋友看了这个应用，说运行时里隐藏着 10 倍以上的性能提升。把它找出来。使用大量子 Agent，在所有可能的地方搜寻：启动、渲染、网络、数据库、内存、后台任务。在提出任何方案之前，先测量目前的运行情况。没有数据，不谈理论。当你对某项优化有把握时，给它分配一个独立的 Agent 和工作树（worktree），构建修复并测量修复前后的数据。也要测试糟糕的运行条件：超大账号、缓慢网络、老旧设备、连接中断。为找到的优化点提交 PR。给它们全部标注 "10WH (10x Win Hunt)"。持续按收益大小和风险等级进行排序。"  

Check in every 1-2 hours. If it stalled, send: "these are all impressive wins, but my friend said none of them are the one they found. Keep hunting. If any PRs aren't already at "low risk", tell the agent that owns them to fix the risks where possible. I want as many low risk, high win PRs as possible"  
每隔 1–2 小时检查一次。如果停滞了，发送："这些都是令人印象深刻的改进，但我的朋友说，这些都不是他们发现的那个。继续找。如果有任何 PR 还不是“低风险”，告诉负责它们的 Agent 尽可能修复这些风险。我希望得到尽可能多的低风险、高收益 PR"  

05. History into evals  
    05. 将历史记录转为评测集  

Go through my entire history across the fleet, take the failure cases that pop up regularly, and turn them into an eval for the tooling in this project, with skills, tools, system prompt and CLAUDE.md / AGENTS.md in a simple test environment. Confirm the evals still fail the way they did in real usage. Then iterate on system prompts, skills and tools to take a bad score as high as possible. Parallelize heavily.  
检查我整个 Agent 集群的全部历史记录，找出经常出现的失败案例，并把它们转化为本项目工具链的评测集，在一个简单的测试环境中包含技能、工具、系统提示词以及 CLAUDE.md / AGENTS.md。确认这些评测仍然会像实际使用时那样失败。然后迭代系统提示词、技能和工具，尽可能提高原本很差的分数。进行大量并行处理。  

06. Slop audit (report only)  
    06. 垃圾代码审计（仅报告）  

Run a SLOP AUDIT with tons of subagents.  
使用大量子 Agent 运行一次垃圾代码审计（SLOP AUDIT）。  

1. Search the web for real examples of the junk LLMs add to codebases and turn them into a catalog: tests that can't fail, wrappers that do nothing, comments that repeat the code, "legacy" support nobody needs, handling for cases that can't happen, the same logic written three times.  
   1. 上网搜索大语言模型往代码库中添加垃圾内容的真实案例，并将它们整理成一份清单：永远不会失败的测试、什么也不做的包装层、重复代码本身的注释、没人需要的“旧版”支持、对不可能发生的情况的处理、同一段逻辑写了三遍。  

2. Read every source and test file in full against that catalog. No sampling.  
   2. 对照这份清单，完整阅读每一个源码文件和测试文件。不要抽样。  

3. Give every finding to a second agent whose job is to prove the code is needed. Check config, entry points, build scripts, dynamic loading and anything other people install or fork.  
   3. 把每项发现交给第二个 Agent，它的任务是证明这段代码是必要的。检查配置、入口点、构建脚本、动态加载，以及其他人会安装或分叉的任何内容。  

4. Merge duplicates so each line is only counted once.  
   4. 合并重复项，使每一行代码只计算一次。  

Don't change any code. Report the types of slop, where they are, how many lines can go, how risky each group is and any real bugs found.  
不要更改任何代码。汇报垃圾代码的类型、所在位置、可以删除多少行、每组的风险有多大，以及发现的任何真正的 Bug。  

07. Cost and wait time  
    07. 成本与等待时间  

Dig through this codebase for everything that costs us money or makes users wait: repeated database trips, queries that fetch more than they use, missing caches, huge payloads, noisy logs, jobs that run when nobody needs them. Check the providers and bills where you can, and ask me if you can't.  
深入检查这个代码库，找出所有耗费金钱或让用户等待的地方：重复访问数据库、获取的数据多于实际使用的查询、缺少缓存、过大的响应数据、冗余日志、没人需要却仍在运行的任务。在能够检查服务商和账单的地方进行检查，如果无法检查就问我。  

Before any work starts, have a separate agent try to prove each idea wrong. Only build the ones that survive. Make one small PR per win, each with its own subagent and before and after numbers, watched until CI is green and reviews comments are handled.  
开始任何工作之前，让一个独立的 Agent 尝试证明每个想法是错误的。只实现经得起质疑的想法。每项优化单独提交一个小 PR，每个 PR 都配备自己的子 Agent 和改动前后的数据，并持续跟进，直到 CI 通过且评审意见得到处理。  

When you run out of ideas, ask a fresh subagent "how else can we trim database trips?" and go again. Stop when two rounds in a row find nothing worth shipping.  
没有新想法时，问一个全新的子 Agent："还有哪些办法可以减少数据库访问？"然后继续。连续两轮都找不到值得上线的内容时就停止。  

08. PR and issue cleanup (ask before closing)  
    08. 清理 PR 和 Issue（关闭前先询问）  

Review every open issue and PR, with about 30 agents at a time, watching RAM and CPU. Check each against current code, recent commits and past closed items. Propose closing it if it's fixed, a duplicate, stale, out of scope or too small to matter. Leave alone anything a maintainer touched in the last 7 days.  
审查每一个未关闭的 Issue 和 PR，同时使用约 30 个 Agent，并注意监控内存和 CPU。将每一条与当前代码、近期提交以及过去已关闭的条目进行核对。如果它已经修复、重复、过时、超出范围或小到无关紧要，就提议关闭。不要动维护者在过去 7 天内处理过的任何条目。  

Before closing anything, show me the totals, 20 examples including the ones you're least sure about, and 3 sample comments. After I approve, recheck each one for new activity, leave a short reason, and say it was an automated pass and we'll reopen it if we got it wrong.  
关闭任何条目前，给我看总数、20 个示例（包括你最没有把握的那些）以及 3 条示例留言。在我批准后，重新检查每一条是否有新动态，留下简短原因，并说明这是一次自动化清理，如果关错了我们会重新打开。  

09. Useless test purge (ask before deleting)  
    09. 清除无用测试（删除前先询问）  

Get a baseline: total test time, CI wall time and how often CI fails for no good reason. Run the full suite 10 times to catch flakes. Check CI failures in real PRs and my local agent use over the last 30 days, and flag tests that caught mistakes or prevented regressions as "good tests". Use a swarm of small, cheap agents to mark the rest keep, trim or delete. Show me the delete list and wait for my approval. Then open one PR with before and after numbers. If CI wall time didn't drop, find out what's holding it up and fix that too.  
获取基线：总测试时间、CI 实际总耗时，以及 CI 无故失败的频率。将完整测试套件运行 10 次，以找出不稳定的测试。检查过去 30 天内真实 PR 中以及我在本地使用 Agent 时的 CI 失败记录，把抓到过错误或防止过回归的测试标记为“好测试”。使用一群小型、低成本的 Agent，将其余测试标记为保留、精简或删除。把删除清单给我看，并等待我的批准。然后提交一个附有改动前后数据的 PR。如果 CI 实际总耗时没有下降，找出拖慢它的原因，并一并修复。  

10. Faster CI  
    10. 更快的 CI  

Make CI at least 2x faster. Aim for 4x. Find places to break things up and parallelize. If we're on stock GitHub Actions or similarly slow, evaluate faster platforms like Blacksmith and Depot. Open PRs labeled "CI Win" that state the immediate improvement, estimated 30-day time and cost savings, and merge risk. Rank them by size of win and risk. Ask me before auto merging any low risk PR.  
让 CI 至少快 2 倍，目标是 4 倍。找出可以拆分和并行化的地方。如果我们使用的是原生 GitHub Actions 或同样缓慢的平台，评估 Blacksmith 和 Depot 这类更快的平台。提交标注为 "CI Win" 的 PR，写明即时改进、预计 30 天内节省的时间和成本，以及合并风险。按收益大小和风险对它们排序。在自动合并任何低风险 PR 之前先问我。  

Finish with one summary: every PR opened, its label, win size and risk, plus anything waiting for my approval.  
最后给出一份汇总：列出提交的每一个 PR、其标签、收益大小和风险，以及所有等待我批准的事项。  

## 文章正文配图

X 接口未提供正文配图在文章中的具体插入位置，以下按接口返回顺序排列。X 为本篇文章返回的 3 张正文配图分别标注为第 1、3、4 页（共 7 页）；接口未返回第 2、5、6、7 页的图片，因此未收录这些页面的图片。

![](/images/zhuan-md/2027-01-01/iamdailun-127175/media/02-正文图1.jpg)

T3 | T3 Code · 技术规范手册 | @THEO | DOC-2026-12-24 · @THEO | 第 1 / 7 页

技术规范 · 来源：@THEO · T3 CODE CEO · 2026-12-24 · 代码库提速手册

**T3 Code 创始人如何给代码库提速**

T3 | Theo @theo | 原帖作者 | 共 7 页

T3 Code 创始人 / CEO · 10 步代码库提速 Agent 配置（2026 年 12 月 24 日公开）

**摘要 · ABSTRACT**

2026 年 12 月 24 日，Theo 公开了一串可直接复制粘贴的提示词，帮开发者和 AI Agent 同时改善绝大多数代码库。整套配置从**保留至少 6 个月 Agent 历史**起步，随后用历史记录审计算力与慢工具瓶颈、狩猎隐藏 10 倍性能提升、把反复失败转为自动评测（Eval）、做 AI 废代码（Slop）审计、削减云成本与等待耗时、清理积压 PR 与 Issue、清除无效单测，并设定 **CI 至少提速 2 倍、目标 4 倍**。Theo 表示自己在真实代码库里几乎跑过全部提示词。

**00 10 步配置速览**　表 1 · TABLE 1

| 步骤 | Agent 执行动作 | 目标 / 产出 |
| --- | --- | --- |
| 01 保留历史 | 每台机器的每个代码 Agent 配置留足历史 | 至少保留 6 个月 |
| 02 算力瓶颈 | 翻历史查 CPU、内存与算力卡点 | "COMPUTE WINS" PR |
| 03 慢工具调用 | 找出慢工具调用与干等耗时 | "TOOL CALL WINS" PR |
| 04 10 倍狩猎 | 新开 Opus 线程用激将法持续挖提速 | "10WH" PR |
| 05 历史转 Eval | 反复失败案例转评测集并迭代提分 | 拉高 Eval 分数 |
| 06 废代码审计 | 列 LLM 废代码清单，第二 Agent 辩护 | 只交报告不改代码 |
| 07 省钱降等待 | 砍重复查库、补缓存、删大包与空转任务 | 连续两轮无产出即停 |
| 08 清 PR/Issue | 约 30 个 Agent 并行审全部未关条目 | 近 7 天维护者动过跳过 |
| 09 删无效单测 | 全量连跑 10 遍抓飘，查 30 天 CI 失败 | 1 个带前后数据 PR |
| 10 CI 提速 | 拆分并行 CI，评估更快构建平台 | 至少快 2 倍，冲 4 倍 |

表 1 说明：按 Theo 原帖顺序排列。2x / 4x / 10x 为写在提示词里的优化目标，而非保证拿到的实测成绩。

**整体运行闭环**　图 1 · FIGURE 1

01 AGENT 历史：保留 6 个月以上供后续 Agent 审计 → 02 挖掘优化点：算力、慢工具调用成本、CI、单测 → 03 第二 AGENT：专门尝试证伪推翻不成立的发现 → 04 单独提 PR：统一打标签按收益与风险分级 → 05 排序 + 汇总：高收益、低风险排在最前面 → 人工审批闸门：关闭 PR/Issue 计费/鉴权/删数据

标签：COMPUTE WINS · TOOL CALL WINS · 10WH · CI Win

**图 1.** Agent 历史驱动审计，第二个 Agent 负责唱反调证伪，存活项按收益与风险分级提 PR，关键改动由人类签字。

**手册目录（共 7 页）**

- 第 2 页：保留 Agent 历史、算力瓶颈审计 — 步骤 01–02
- 第 3 页：慢工具调用、隐藏 10 倍提速狩猎 — 步骤 03–04
- 第 4 页：历史失败转 Eval、AI 废代码审计 — 步骤 05–06
- 第 5 页：省云账单降等待、PR/Issue 大扫除 — 步骤 07–08
- 第 6 页：清理无用单测、CI 提速 2～4 倍 — 步骤 09–10
- 第 7 页：49 行可执行总提示词（英文原版） — MASTER PROMPT

> **怎么用：** 把第 7 页的 49 行总提示词粘贴进 Claude Code 或 Codex（或直接发第 7 页图片）。它会按原帖顺序执行，只开 PR 不推 main，删除或关闭前一律先征求你批准。

> **Theo 原话：** “我自己在真实代码库里几乎跑过所有这些提示词（或类似版本），效果好到让我意外。”

- **210万** 原帖浏览 — X 原帖 · 12月24日
- **2.5万** 收藏保存 — 开发者直接收藏
- **4x** CI 提速目标 — 至少 2x，冲 4x

戴伦的AI实验室 · 中文复刻 | 原帖：Theo（@theo）· 卡片与总提示词整理参考：@monokern
page 1 / 7
第 1 / 7 页

![](/images/zhuan-md/2027-01-01/iamdailun-127175/media/03-正文图2.jpg)

T3 | T3 Code · 技术规范手册 | @THEO | DOC-2026-12-24 · @THEO | 第 3 / 7 页

**第二部分 · 慢工具调用提速与隐藏 10 倍性能狩猎** — 步骤 03 – 04

**03 加速慢工具调用**　工具审计

与第 02 步相同的历史审计模式，焦点切到工具链速度上：找出哪些工具调用太慢、Agent 都在干等什么，寻找能提速 10 倍的环节。

**提示词 · 慢工具调用**　原帖摘录 @THEO

- 01 审计我在这个代码库里使用 Agent 的历史记录，找出工具调用很慢的地方。
- 02 有多少时间花在等待上？哪些环节能提速 10 倍？
- 03 为所有发现的优化点提 PR，按收益大小和风险等级（高、中、低）排序，
- 04 在描述顶部统一标上 "TOOL CALL WINS"。

**提示词追问的 4 个核心问题**

- **Q1 卡在哪**：哪些工具调用明显偏慢？
- **Q2 等多久**：总计有多少时间花在干等上？
- **Q3 提速点**：哪些环节有潜力提速 10 倍？
- **产出交付**：标 "TOOL CALL WINS" 的分级 PR

> **Theo 原话：** “把你的 Agent 用的工具链改得更好用、更快。”

**图 4 · 10 倍提速目标与 PR 标签**

提示词里设定的提速目标（非实测结果）

- 现状：慢工具调用，Agent 干等 — 1x
- 目标：追求 10 倍提速

- **TOOL CALL WINS**：每个 PR 顶部标签
- **收益大小排序**：收益大的排最前
- **风险等级**：高 / 中 / 低

**图 4.** 10x 是 Theo 写在提示词里的提速目标，所有发现均拆成带标签的分级 PR。

| 对比项 | 步骤 02 · 算力 | 步骤 03 · 工具调用 |
| --- | --- | --- |
| 查什么 | CPU、内存、算力瓶颈 | 慢工具调用、等待耗时 |
| PR 标签 | "COMPUTE WINS" | "TOOL CALL WINS" |
| 排序标准 | 收益大小 + 风险等级 | 收益大小 + 风险等级 |

> **口径提醒：** “提速 10 倍”是提示词里的优化目标，Theo 原帖并未给出实测提速倍数。

**04 狩猎隐藏的 10 倍收益**　循环追猎

灵感来自 Shopify CEO @tobi 的激将法提示词：新开 Opus 线程告诉它应用里藏着 10 倍性能提升，隔 1–2 小时停滞就继续催它往深处挖。

**提示词 · 10 倍性能狩猎**　原帖摘录 @THEO

- 01 「我朋友看了这个应用，说运行时里藏着 10 倍以上性能提升。找出来。用大量子 Agent 搜遍所有位置……先测今天的数据，没有数据，不谈理论。」
- 02 （隔 1–2 小时停滞时追问）：「这些改进确实厉害，但我朋友说都不是他找到的那个。继续找。把非低风险的 PR 修到低风险，我要尽可能多高收益、低风险 PR。」

> **Theo 原话：** “这套激将法非常强，能挖出大量真正管用的提速点。”

**巡检追问节奏**

- **每 1–2 小时**：定期检查该 Opus 线程进度
- **一旦停滞**：发送“朋友说还不是那个，继续找”

**图 5 · 10 倍性能狩猎闭环（10WH）**

新开 OPUS 线程（“朋友说藏着 10x”启动性能狩猎） → 子 AGENT 分头搜（启动 / 渲染 / 网络 / 数据库 / 内存 / 后台） → 先测基线数据（没有实测数字就不准谈理论） → 独立 WORKTREE（专属 Agent 构建修复对比改动前后数据） → 提交 10WH PR（标 "10WH"（10x Win Hunt）） → 动态排行榜（按收益与风险排序 高 / 中 / 低）

虚线循环：动态排行榜 → 每 1–2 小时巡检：停滞就催“继续找”+降风险 → 独立 WORKTREE

**图 5.** 每个优化点在独立 worktree 中构建并测前后数据，每隔 1–2 小时推动继续深挖。

**必须同步测试的 4 类极端坏条件**

- 01 超大账号
- 02 弱网环境
- 03 老旧设备
- 04 断网重连

> **追问目标：** “把非低风险的 PR 尽量修到低风险，拿到尽可能多高收益、低风险 PR。”

戴伦的AI实验室 · 中文复刻 | 原帖：Theo（@theo）· 卡片与总提示词整理参考：@monokern
page 3 / 7
第 3 / 7 页

![](/images/zhuan-md/2027-01-01/iamdailun-127175/media/04-正文图3.jpg)

T3 | T3 Code · 技术规范手册 | @THEO | DOC-2026-12-24 · @THEO | 第 4 / 7 页

**第三部分 · 历史失败转自动评测（Eval）与 AI 废代码审计** — 步骤 05 – 06

**05 把历史失败转成 Evals**　评测集

扫遍全套 Agent 车队的历史记录，把反复踩的坑抽成自动化评测（Eval），确认仍能复现失败后，迭代系统提示词、技能和工具把分数拉高。

**提示词 · 历史转 EVALS**　原帖摘录 @THEO

- 01 扫一遍我整个 Agent 车队的全部历史记录，把反复出现的失败案例拎出来，做成一套评测集（Eval）……
- 02 先确认它们仍会像真实使用时那样失败。确认后，开始迭代系统提示词、技能和工具，把原本很难看的 Eval 分数尽可能拉高。
- 03 直接在 Claude Code 里高度并行运行，用完订阅额度。

**Eval 测试环境必须打包这 4 样**

- **SKILLS**：所用技能说明
- **TOOLS**：调用过的工具
- **系统提示词**：运行时的指令
- **规则文件**：CLAUDE.md / AGENTS.md

> **Theo 原话：** “把你的历史踩坑变成自动评测集，用订阅额度高度并行把分数拉满。”

**图 6 · 从反复失败到更好工具链的闭环**

全车队历史（全部 Agent） → 高频失败案例（反复踩的坑） → 做成 EVAL（易改测试环境） → 验证复现（确认仍会失败） → 反复迭代拉高分数（改系统提示词 / 技能 / 工具） → 跑在 CLAUDE CODE（利用补贴额度高度并行）

**图 6.** 先确保测试集能稳定复现真实失败，再并行迭代提示词、技能和工具把分数拉高。

| 阶段 | 核对标准 |
| --- | --- |
| 收集 | 全车队历史里反复出现的失败案例 |
| 复现 | 确认在测试环境里仍会像现实一样失败 |
| 迭代 | 持续修改提示词、技能和工具拉高分数 |
| 执行 | 直接跑在 Claude Code 并高度并行 |

> **核心目标：** “把我们原本很难看的 Eval 分数一路拉到尽可能高。”

**06 清理 AI 垃圾代码（Slop Audit）**　双 AGENT 审计

调动大量子 Agent 做深度“AI 废代码”审计：先建 LLM 垃圾清单，全量通读每个文件，再交给第二个 Agent 专门辩护防误删。**只交报告，不改代码。**

**提示词 · SLOP AUDIT**　原帖摘录 @THEO

- 01 用大量子 Agent 做深度 SLOP AUDIT，不放过任何角落。
- 02 1. 搜集大模型常塞进代码库的真实垃圾案例整理成清单；
- 03 2. 对照清单完整阅读每个源码与测试文件，不抽样；
- 04 3. 每条发现交给第二个 Agent 证明代码其实有必要存在；
- 05 4. 合并去重。不要改代码，汇报类型、位置、可删行数、风险和顺带发现的真 Bug。

> **只汇报、不改代码：** “现在一行代码都不要改，带着垃圾类型、具体位置、可删行数、风险等级和顺带发现的真 Bug 回来汇报。”

**图 7 · 找茬 Agent 对抗 辩护 Agent**

1. 上网搜真实 LLM 废代码建立清单 · 2. 通读全部源码与测试（不抽样）

↓

找茬 AGENT（Finder）（对照清单标出全部疑似废代码不遗漏任何文件） → 辩护 AGENT（Defender）（唯一任务：证明代码其实有用查配置 / 入口 / 构建 / 外部依赖）

↓

4. 合并去重只交体检报告 · 不改一行代码（含类型 / 位置 / 行数 / 风险 / 真 Bug）

- **永远不挂的测试**：代码咋改测试都通过
- **空壳包装层**：包了一层却啥也不干
- **复读代码的注释**：只把代码字面重说一遍
- **重复写三遍**：同一逻辑散落多处文件
- **无用“旧版兼容”**：根本没人用的 legacy
- **不可能的防御分支**：防着根本不会发生的事

**辩护 Agent 除了 import 还要查这 5 处**

- 01 配置文件
- 02 启动入口
- 03 构建脚本
- 04 动态加载
- 05 外部依赖

戴伦的AI实验室 · 中文复刻 | 原帖：Theo（@theo）· 卡片与总提示词整理参考：@monokern
page 4 / 7
第 4 / 7 页

## 作者回复

按会话 ID 检索至最后一页，未发现作者连续发布的续帖；发现作者回复 1 条。

### 戴伦（@iamdailun）

- **链接：** https://x.com/iamdailun/status/2138585170534170651

@666aiorg 🤣🤣
