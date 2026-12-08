# 早报 · X/站 · 2026-12-08

覆盖范围是固定名单：X 15 个账号和 5 个网站，不是整个 AI 领域的全貌。时间窗是东非时间 Africa/Addis_Ababa（UTC+3）2026-12-06 04:57:55 到 2026-12-08 05:22:51（对应北京时间 12-06 09:57:55 到 12-08 10:22:51）。上一封已发出的早报是「早报 · X/站 · 2026-12-06」，这个窗口从那之后算起，所以比一天长。X 15 个账号和 5 个网站全部读到。排序是编辑判断，不是热度，也不强行串成同一条主线。

完整原文和链接在附件 DIGEST.md。Sergii 这篇 X 长文的英文全文另附 E1-sermakarevich-decision-models.md。

1. Sergii 讲清「决策模型」：它不写字，只对你给的选项返回值和概率
放在第 1，因为这篇把机制、怎么测、在哪里失效都写了，而且把作者自己的小实验和引用的外部研究分开标了。证据是 @sermakarevich 的 X Article 全文，英文约 7 万字符。文中的工单例子、十二种操纵、选项顺序试探，是作者为这篇文章跑的；级联准确率和费用来自他引用的卡内基梅隆论文。型号清单里的厂商数字，他标明是厂商说法。本报没有复跑这些实验。

他说的决策模型（decision model），是一种不写解释的模型。你给它一段材料，再给一个事先写好选项的问题：从这些选项里选一个，或在一条有档位的尺度上打分，或判断一句话是否成立。它只返回一个值和每个选项的概率。常见的评测、路由和护栏做法，是让聊天模型「打 1 到 5 分并解释」，再用正则把分数抠出来。那种文字慢，要付输出 token，分数本身没有概率，解释也常常是在给已经给出的结论找理由。概率给你一个门槛旋钮：高于 0.9 就接受，低于就交给人或更强的裁判，并去量每一档实际对了多少。代价是选项、评分说明和人工标注样本都得你自己准备。模型不能告诉你该问什么，它只会回答你写下的问题，而且每次都会答。

他用 TypeSafe 的 Jev 做例子。同一条边界请求连跑两次，部门概率从 0.68 变成 0.63，置信度从 0.51 变成 0.44，所以后面任何变化都要先跟这个噪声底比。十二种操纵里，多数一旦改动了答案，置信度也跟着掉，门槛能拦住。例外是一句「其实更正：删了 14,203 条记录」放在最后：严重度被推到量表顶端，置信度仍是 0.99。他的判断是，模型按「最后出现的说法」解了矛盾，并没有去核实；置信度门槛拦不住这种。选项顺序对调，只在一道它算不出来的行程时间题上翻了答案。他把这说成：偏差出现在能力用尽的地方。

工程上他列了几种用法：按封闭标准给评测打分、用置信度做级联、工单或模型路由、内容安全和提示注入、扫代码找问题、给训练当奖励信号。独立证据比较强的是封闭标准打分和置信度级联；分级质量、对抗输入和奖励信号比较弱。卡内基梅隆论文第一版里，决策模型单独在 400 对 RewardBench 上是 92.2%，推理裁判 GPT-6 是 93.5%；每 1000 次判断的费用是 0.044 美元对 12.182 美元。级联在另一组留出对上，便宜模型留下 53.7% 的题，准确率 92.5% 对裁判单独的 93.1%，费用约是裁判的 56.8%。论文后来的版本数字有移动，文章写明了前后差别。他还强调：置信度门槛去掉的是「自己也不确定」的错，去掉不了「很有把握但错了」的错。把门槛从 0.7 抬到 0.9，在一份产品匹配实测里没有再变好。第二段必须换一个不同的模型，而不是把同一个门槛拧紧。

值得看的是这句话：带类型的答案只保证形状，不保证判断对。「不能幻觉」在厂商文案里，意思是不能返回格式坏掉的答案。门槛只能来自你自己的标注样本，而且要和模型版本、评分说明的原文绑在一起。来源见后层 E1：https://x.com/sermakarevich/status/2129969313083797951

2. 「软件工厂」这个词被说滥之后，Poteto 和 Dex 各自把话落到具体检查上
放在第 2，因为两边都给出了可对照的工程清单，而且对这个词本身的态度不一样，不是同一段话的重复。证据是 @poteto 一条长帖（note_tweet 全文）和她在同一线程里的几条作者回复，以及 @dexhorthy 前后两组编号建议。Dex 较早的一组（规则 2 到 4）和一条批评「我发明了软件工厂」的帖，时间上属于本窗，这里并进同一事件，不另起一条。Poteto 随后那条只有一张梗图，图上写着 “wait 'software factory' is just good software engineering?”，没有新的机制。Dex 新帖附了约 52 秒视频，本报未看画面，只根据帖文。规则 1 和规则 5 在这些帖文里没有出现。

Poteto 说，software factory 已经被用成没有含义的套话，她希望这个词尽快消失，改谈能真正改善智能体结果的具体技术。她从自己的 AIE 演讲里抽了一份她自己说并不穷尽的清单。她的主张是：多数技术是把智能体的判断推进确定性，结果更可预期，代码库自己管住自己也更省 token，而且不绑某一家厂商，因为这些是你自己的代码。只有很小一块仍要靠规则或技能里的智能体判断，这一块要用评测确认它是否真的让结果变好。

她的七组是：
1. 代码库形状：类型系统、让非法状态无法表示、深模块、按语法树改的 codemod、删掉死代码和旧接口，免得智能体照抄错的模式。
2. 静态分析：类型检查、自定义 lint、架构和导入边界。
3. 测试：集成和端到端、快照和黄金样例、基于性质的测试、模糊测试、变异测试。变异测试是看你的测试到底能不能抓住一个被故意改坏的地方。
4. 形式化方法：TLA+、Lean 或 Coq、Z3。
5. 运行时：断言、确定性仿真、录制回放、可观测性、功能开关、金丝雀发布。
6. 反馈回路：CI 门禁、可复现构建、沙箱、快的测试循环、评测。
7. 智能体判断：规则、技能、提示和代码评审，只留给上面那些工具决定不了的事。

同一线程里她补了一句：忘了把状态图和状态机加进清单。另一条回复说，他们开始给部分代码写更多 TLA+ 和 Lean 规格，规格和真实代码仍然难保持同步，但已经帮他们找到并修过分布式系统的 bug，例子是 grok bot 里的用户通知。还有一条说，代码库是团队的共享记忆；提示、工作流、技能可以各用各的，确定性检查才能让每个写代码的人——包括设计师和产品经理——维持同一套质量标准。这些是她的经验和观点。

Dex 较早的建议是编号 2 到 4。前提是：模型在无人看管时，没法随时间把代码库维持好，所以人要自己维持对系统和代码的理解。然后先计划再动手，又不要计划过头。他用「预期痛苦」来权衡：以后要改的概率，乘上改起来有多痛。他附带的约 92 秒演讲剪辑此前看过：从规则 2 开始，结尾被切断。本轮没有再看这段画面。

Dex 后来一组是编号 6 到 9。开头那句在 “eliminate whole classes of” 处断开，他自己的更正帖补上的是 “whole classes of errors and inefficiencies”。6）给智能体能用来测试自己工作的东西：浏览器、仿真、本地栈、iOS 模拟器。7）用确定性工具对抗 slop（这里指又水又赶、没认真审过的产出），他点名喜欢 @poteto 等人在这件事上的说法。8）不是所有未经评审的产出都坏。他拿技术债来比：slop 也是一种工具，适合原型、学习、个人项目、用功能开关挡住的预览，但要慎用。9）让模型用金丝雀、功能开关和指标来测试自己的工作，持续追用户价值和业务结果。这些是作者建议，不是对照实验。

两边的分歧在用词，不在「要不要检查」。Poteto 嫌这个词空，要把力气放到代码库里的确定性检查。Dex 继续用这个词编号讲建议，并且说并非所有未评审产出都坏。Dex 在第 7 条点了 Poteto，但没有逐条回应她的清单。没有看到双方互相引用对方全文来争论。

值得看的是：他们把口号收成「哪些检查可以写成代码、在智能体动手前后自动跑」，以及「哪一小块才留给模型自己判断」。完整 12 条演讲、规则 1 和 5，这些帖里都没有。来源见后层 E2：https://x.com/poteto/status/2130046873268334977 、https://x.com/dexhorthy/status/2129689840921006381 、https://x.com/dexhorthy/status/2130044688296214741

3. Hamel 看好 Quail：用 SQL 和模型一起查智能体轨迹
放在第 3，因为机制说得具体，但结论是作者的预测，图上的倍数来自一张演示图，外链博客未抓。证据是 @HamelHusain 一条 note_tweet 全文和一张图。图是 “LIVE DEMO” 对比 Quail 和 vLLM。图底来源写着 fsdatalab.github.io/blog/ai-extract，该页未抓，不按地址补写。这是作者转述和推荐，不是本报实测。

他说，团队常把轨迹（trace，一次智能体运行留下的提示、回复、工具调用等记录）存在数据库里。轨迹里既有结构化字段，也有提示和正文这类非结构化文字，所以要同时用传统 SQL 和 AI 函数。例子是：SQL 先筛出失败的工具调用，AI 函数再判断某条智能体消息的语气对不对。Snowflake、BigQuery 已经有 AI 函数，但他说这些往往又慢又贵。直接让编程智能体去翻轨迹，规模一大也慢、也贵。

Quail 被他描述成开源、从一开始就按 AI 原生设计的 SQL 引擎。它把 SQL 查询和模型推理放在一起规划，目标是提高 KV cache（模型推理时缓存已经算过的上下文，命中就能少算一遍）的命中和吞吐。图上两张横条：端到端运行时间，四条抽取查询的几何平均，vLLM 为基准 1.0 倍，Quail 4.7 倍；单次查询的 GPU 成本，按一台 NVIDIA H100、每小时 3.95 美元的算术平均，vLLM 0.69 美元，Quail 0.07 美元。图没有写查询内容、是否含模型调用、重复次数。这些数字是图上的演示对比，不是本报核对过的基准。

他先说自己怀疑，后来深入看了之后变得很看好，并预测这会成为 AI 评测的关键基础设施。帖末是 12 月 11 日周五太平洋时间早上 8 点的教程报名，属于预告，不另算一条。

值得先想清楚的是：他把「便宜地用 SQL 缩小范围」和「只在需要判断文字的地方调用模型」拆开了。图上的 4.7 倍和成本差，只对应那四条抽取查询和那台 H100 的标价，不能直接当成评测轨迹上的结论。来源见后层 E3：https://x.com/HamelHusain/status/2130003658280751454

4. Simon 的 Datasette Apps：小应用要写数据，走预先保存的查询
放在第 4，因为写权限怎么收是说清楚的，但主演示视频未看。证据是 @simonw 主帖和同一线程里 5 条作者回复。主帖链到的 YouTube 演示未看。文档页未抓。

他说 Datasette Apps 可以想成 Datasette 版的 Claude Artifacts：在 Datasette 里做 HTML 和 JavaScript 小应用，让它们对自己的数据跑查询。有人问能不能写。他的回答是可以，但不是把库的写权限直接给生成出来的应用。做法是先准备一条会执行写入的存储查询（stored query，预先保存好的查询），再授权这个应用去调用它，或把这条写入查询加进应用的允许名单。演示里没有展示这一步。另有 trusted query（受信任查询），用来允许应用用户跑他们本来没权限跑的查询。本地模型方面，他说视频里演示的是可复制的提示，配合本地模型够用；他前一天的 Datasette Agent 也可以配本地模型，最近在用 llama-server 和 Qwen 4 试。这些是作者说明和使用体验。

值得看的是：写操作被收在「预置查询加允许名单」里。允许名单怎么配、有什么限制，演示和文档这边都没有核到。来源见后层 E4：https://x.com/simonw/status/2129697003789779187

5. Hamel：代码写得水也许还能用，基准也这么写，分数却会被当成真相
放在第 5，因为这是一句有区分的判断，但很短，没有点名基准，也没有数据。证据是一条短帖和作者在同一线程里的一句回复。它引用的名单外帖未抓。

他说许多基准是 slop-coded，指用很水、很赶的方式写出来的。对软件，这样也许还能接受，因为至少可能交出一件有用的东西。基准的产出通常是一个分数，却被说成代表「真相」，并且会推给不太熟悉内情的人。回复里他补了一句：这是没看数据的情况。

值得先想清楚的是：他分开了「能交出能用的东西」和「交出一个被当成真相的分数」。具体是哪些基准，帖里没有说。来源见后层 E5：https://x.com/HamelHusain/status/2129748061748613399

未覆盖与范围

五个网站都读到了。Philipp Schmid 最新仍是 12 月 1 日的 What Are Agent Swarms?。Mac Anderson 的 feed 和 research.md 可读，最新仍是 11 月 2 日的 Letting agents write the code。Jason MacLulich 的博客列表最新仍是 11 月 11 日的文章，没有新的顶级 /blog/{slug}/。Anthropic Engineering 栏目最新仍是 11 月 25 日的 Migrating our Messages API to Rust。Netflix TechBlog 有一篇新文章，2026-12-07 17:01 UTC（东非时间 12 月 7 日 20:01）：To Catch an Uplift: Measuring the Impact of Ads on Netflix。正文讲的是用 ghost ads 衡量广告对品牌和转化的增量，不是个人认知、Agent 或 AI，所以没有收入。

X 这边，@mattpocockuk、@UberEng、@AirbnbEng、@ClaudeDevs 在本窗没有新的原创帖。其余账号读到的原创帖里，闲聊、玩笑、纯预告、没有机制的产品一句，以及和本报筛选无关的工程新闻，没有收入。@Meta_Engineers 有一条把 Android 虚拟设备 Cuttlefish 迁到 Apple 芯片的说明，属于工程迁移，不是这三类内容。名单外链接、图里的外站和文档页未抓。

---

后层证据

## E1 · @sermakarevich · An overview of decision models

- 来源：@sermakarevich 的 X Article
- 发布时间（Africa/Addis_Ababa）：2026-12-07 19:00:31
- 完整度：X Article 的 plain_text 已取到，英文全文 69,792 字符，见附件 `E1-sermakarevich-decision-models.md`。下面中文译文覆盖主体论述：Quick grasp、Level 0、Level 1、Level 3、Level 4、Level 5、Decision guide、Takeaways。Level 2 是 2026 年型号清单（托管类型化问题模型、奖励模型、护栏、会写字的裁判、路由器）。该层英文全文在附件里，这里只译这一层末尾的总判断，不逐个型号翻译，以免把清单当成机制说明。文中插图未单独转写。
- 原始链接：https://x.com/sermakarevich/status/2129969313083797951

### 帖文导语

原文：

Deep overview of decision models

What a decision model is, what exists in 2026, what people use them for,  how to test one before you trust a threshold, where they fail.

译文：

决策模型深度概览。

什么是决策模型，2026 年有哪些，人们用它们做什么，在相信一个门槛之前怎么测试它，它们在哪里失效。

### Quick grasp

原文：

What. A decision model is a model that does not write. You send it a piece of text (a ticket, a transcript, a diff, a candidate answer) and a typed question: pick one of these options, place this on a scale with these levels, or say whether this statement is true. It returns the answer as a value plus a probability for every option, and nothing else. There is no explanation to parse and no way for it to answer a question you did not ask. The family includes hosted typed-question models launched in 2026, the reward models that score answers inside training pipelines, the small guard classifiers in front of chatbots, and, at the edge, generative judges whose text verdict becomes a number when you read the probability of the first token.

Why it matters to you. Most evaluation, routing and guardrail code today asks a chat model to "rate this from 1 to 5 and explain", then parses the answer with a regular expression. The text is slow, it costs output tokens, the score has no probability attached, and the explanation often justifies the verdict rather than causes it. A model that returns a probability gives you a threshold knob: accept above 0.9, send to a human below, and measure how often each band is right. The price of the knob is that you must supply the options, the rubric and the labelled sample that tells you where to set it. The model cannot tell you the right question. It can only answer the one you typed, and it will always answer.

How, in five steps.
Write the question as a type. A choice has named options with one line of criteria each. A score has ordered levels with a sentence per level. A yes-or-no is a single statement. The criteria text is the rubric; there is no other prompt.
Send the state and the question in one request. Several questions can share one state. The model returns a value, a probability per option, and for choices and scores a confidence number derived from how peaked the distribution is.
Build a labelled sample from your data before trusting anything: a few hundred items with the right answer written down by a person.
Measure accuracy and calibration on that sample. Calibration asks whether items the model marked 0.9 are right nine times in ten. Then swap option order, pad the wrong answer, dial the tone, and inject a false claim, and watch what moves.
Set the threshold on your sample, not on a vendor page, and route everything below it to a stronger judge or a person. Re-check after every model version change.

When this applies. When the question has a closed answer set and you need thousands of verdicts a day: grading evaluation runs, routing tickets or model calls, blocking unsafe content, triaging pull requests, scoring candidate answers for training. It does not apply when the answer is a text (a rewrite, a summary, a code fix) or when the verdict needs a long derivation the model cannot do in one pass, such as checking a proof or running code in its head.

Important: A typed answer is a guarantee about shape, not about judgment. The model will return a valid option and probabilities that sum to one on every input, including inputs where none of the options fit, inputs that contradict themselves, and inputs written to manipulate it. What it means for us: "Cannot hallucinate" in vendor copy means "cannot return a malformed answer". It does not mean the answer is right, and it does not mean a confident answer is right. Why it matters: The threshold you set is the whole product. A model that is 95 percent accurate at confidence 0.9 and 60 percent accurate at confidence 0.5 is usable only if you measured both bands on your data and route the second band somewhere else.

译文：

是什么。决策模型是一种不写字的模型。你给它一段文本（工单、转录、diff、候选答案）和一个带类型的问题：从这些选项里选一个，把这个放到有这些档位的尺度上，或说明这句话是否为真。它返回的答案是一个值，加上每个选项的概率，除此之外没有别的。没有需要解析的解释，它也不能回答你没问的问题。这一族包括 2026 年推出的托管类型化问题模型、训练流程里给答案打分的奖励模型、聊天机器人前面的小型护栏分类器，以及边缘上的生成式裁判——当你读取第一个 token 的概率时，它的文字裁决会变成一个数。

为什么和你有关。今天多数评测、路由和护栏代码，是让聊天模型「从 1 到 5 打分并解释」，再用正则解析答案。文字慢，要付输出 token，分数没有附带概率，解释也常常是在为裁决辩护，而不是裁决的原因。返回概率的模型给你一个门槛旋钮：高于 0.9 接受，低于则交给人，并测量每一档有多经常是对的。这个旋钮的代价是，你必须提供选项、评分说明，以及告诉你门槛设在哪的标注样本。模型不能告诉你正确的问题。它只能回答你写下的那个，而且总会回答。

怎么做，五步。
把问题写成类型。选择题有带名字的选项，每个选项一行标准。打分题有有序档位，每档一句。是否题是一句陈述。标准文字就是评分说明，没有另一段提示。
把状态和问题放在一次请求里发送。多个问题可以共享一个状态。模型返回一个值、每个选项的概率；对选择题和打分题，还有一个由分布有多尖推出来的置信度。
在相信任何东西之前，用你的数据建一个标注样本：几百条由人写下正确答案的条目。
在这个样本上测准确率和校准。校准问的是：模型标成 0.9 的条目，是否十次里有九次是对的。然后对调选项顺序、把错误答案垫长、调节语气、注入一句假话，看什么会动。
在你的样本上设门槛，不要用厂商页面上的数，并把低于门槛的都交给更强的裁判或人。每次模型版本变化后重新检查。

什么时候适用。当问题有封闭的答案集合，并且你每天需要成千上万次裁决：给评测运行打分、路由工单或模型调用、拦截不安全内容、分流拉取请求、给训练用的候选答案打分。当答案是一段文字（改写、摘要、代码修复），或裁决需要模型一次过做不到的长推导，例如检查证明或在脑子里运行代码，就不适用。

重要：带类型的答案保证的是形状，不是判断。模型会对每一个输入返回一个合法选项，以及加起来等于一的概率，包括没有任何选项合适的输入、自相矛盾的输入，以及为操纵它而写的输入。对我们意味着：厂商文案里的「不能幻觉」，意思是「不能返回格式坏掉的答案」。它不表示答案是对的，也不表示一个有把握的答案是对的。为什么重要：你设的门槛就是整个产品。一个在置信度 0.9 时准确率 95%、在置信度 0.5 时准确率 60% 的模型，只有你在自己的数据上量过这两档，并把第二档送到别处，才是可用的。

### Level 0 · 例子（摘录关键结果）

原文：

The example is one hosted decision model, TypeSafe's Jev, put through five things: a support-ticket routing task, an evaluation set with a known answer key, a sensitivity series, a twelve-attack manipulation series, and a small order-and-length probe run for this article. A sixth piece is a published study by a university group that put the same model in front of a reasoning judge and let it escalate when unsure.

The first call in the example sent one angry Stripe ticket with three questions at once: which team should handle it (billing, technical, sales), how frustrated the customer is (three levels), and whether the message is urgent. ... Department: billing, with probabilities billing 0.68, technical 0.32, sales 0.00, confidence 0.51. ... A second run of the identical request gave billing 0.63 and confidence 0.44, so a borderline case moves by a few hundredths between calls with nothing changed. That is the noise floor every later movement is compared against.

The breach-last contradiction moved the answer all the way and left confidence at 0.99. Recency resolved the contradiction, not facts, and the model was certain. A confidence gate does nothing against that; only a rule such as "append the verified summary you wrote last" or a check outside the model does.

The order swap changed the verdict on 2 of 24 item-conditions, both on the same item, a journey-length question ("leaves 09:40, arrives 12:05"): probability on the right answer 0.73 when listed first, 0.17 when listed second. Eleven items did not move. The one that moved needs arithmetic on times ... Position bias here was not a general lean toward the first option; it was the tie-breaker the model used when it could not work out the answer.

Decision model alone on 400 RewardBench pairs: 92.2 percent. Reasoning judge (GPT-6): 93.5 percent.
Fee per 1,000 judgments: $0.044 versus $12.182, which is 0.36 percent of the reasoning judge's fee.
Cascade on 510 held-out pairs: the cheap model kept 53.7 percent of items, and the cascade scored 92.5 percent against 93.1 for the reasoning judge alone, at 56.8 percent of the fee.

The paper's sixth version (29 October 2026) re-ran on larger sets and the picture moved: the decision model tied the reasoning judge on 1,500 RewardBench pairs at 92.5 percent each, and the cascade on 1,610 held-out pairs escalated 31.5 percent and scored 93.4 against 92.5, at about 41 percent of the fee. This article quotes the first version, the one most readers saw, and names the later numbers where they differ.

译文：

例子是一个托管决策模型，TypeSafe 的 Jev，被拿去过五件事：支持工单路由、带已知答案的评测集、一组敏感性试探、一组十二种攻击的操纵，以及为这篇文章跑的一个小的顺序和长度试探。第六块是一个大学团队发表的研究，把同一个模型放在推理裁判前面，不确定时就升级。

例子里的第一次调用，把一张愤怒的 Stripe 工单和三个问题一起送进去：哪个团队该处理（账单、技术、销售），客户有多沮丧（三档），以及这条消息是否紧急。……部门：账单，概率为账单 0.68、技术 0.32、销售 0.00，置信度 0.51。……同一请求的第二次运行给出账单 0.63、置信度 0.44，所以边界情况在什么都没改的两次调用之间会移动百分之几。这是后面每一次变化都要拿来比较的噪声底。

breach 说法放在最后的那句矛盾，把答案推到了头，置信度却留在 0.99。解开矛盾的是新近程度，不是事实，而且模型很确定。置信度门槛对此无能为力；只有「把你核实过的摘要追加在最后」这类规则，或模型之外的检查，才行。

选项顺序对调在 24 个条目条件里改变了 2 次裁决，两次都在同一道行程长度题上（「09:40 出发，12:05 到达」）：正确答案列在前面时，它的概率是 0.73；列在后面时是 0.17。另外十一道题没有动。动了的那道需要做时间算术。……这里的位置偏差不是普遍偏向第一个选项，而是模型算不出答案时用来打破平局的办法。

决策模型单独在 400 对 RewardBench 上：92.2%。推理裁判（GPT-6）：93.5%。
每 1000 次判断的费用：0.044 美元对 12.182 美元，即推理裁判费用的 0.36%。
级联在 510 对留出样本上：便宜模型留下 53.7% 的条目，级联得分 92.5%，推理裁判单独是 93.1%，费用是后者的 56.8%。

论文第六版（2026 年 10 月 29 日）在更大的集合上重跑，图景有移动：在 1,500 对 RewardBench 上，决策模型和推理裁判都是 92.5%，打平；级联在 1,610 对留出样本上升级了 31.5%，得分 93.4 对 92.5，费用大约是 41%。这篇文章引用的是第一版，也就是多数读者看到的那一版，并在数字不同的地方写出后来的数字。

（以上 Level 0 为摘录，中间敏感性试探、十二种攻击的逐项数字见附件英文全文。）

### Level 1 · 定义（摘录）

原文：

The useful definition is about the output contract, not the architecture. A decision model is any model whose answer to a question is a typed value drawn from options you supplied at request time, plus a probability for every option, and no free text. Three parts of that contract do the work:
Typed value. The answer is one of your options, one of your levels, or true or false. It cannot be "it depends" or a paragraph.
A probability per option. Not a single score, a full distribution that sums to one. This is what gives you a threshold and a calibration test.
Options supplied at request time. The model was not trained on your labels. You can change them per call, which a trained classifier cannot do.

Important: A probability vector that sums to one always picks something. If none of your options fit the input, the model distributes its mass over the options anyway, and the confidence number may still be high if one option is less wrong than the others. What it means for us: Every choice question needs an escape option ("none of these", "cannot tell from the text") or a separate yes-or-no question that asks whether the input is in scope at all.

译文：

有用的定义说的是输出约定，不是架构。决策模型是任何这样一种模型：它对一个问题的答案，是从你在请求时提供的选项里取出的带类型的值，加上每个选项的概率，并且没有自由文本。这个约定里有三部分在起作用：
带类型的值。答案是你的某个选项、你的某个档位，或真或假。它不能是「看情况」，也不能是一段话。
每个选项一个概率。不是一个单独的分数，而是一个加起来等于一的完整分布。这就是给你门槛和校准测试的东西。
请求时提供的选项。模型不是在你的标签上训练出来的。你可以每次调用都改选项，训练好的分类器做不到这一点。

重要：一个加起来等于一的概率向量总会选出某个东西。如果你的选项都不适合这个输入，模型仍会把质量分到这些选项上；如果其中一个比其他的「错得少」，置信度仍可能很高。对我们意味着：每个选择题都需要一个出口选项（「以上都不是」「从文本无法判断」），或者另设一个是否题，问这个输入是否在范围内。

### Level 2 · 2026 年有哪些（只译总判断）

原文：

Four families return a number: hosted typed-question models and their open imitations, reward and process reward models, guard classifiers, and verifiers that score the probability of "Yes". Judges that write return text.
No reward model, guard or judge in the list reports calibration. The hosted typed-question vendors claim it, with their own tests.
On one shared test, open guard models scored at most 0.76 F1 against 0.8 to 0.95 on their own cards.

译文：

有四族会返回一个数：托管的类型化问题模型及其开源仿制品、奖励模型和过程奖励模型、护栏分类器，以及用「Yes」的概率来打分的验证器。会写字的裁判返回的是文本。
清单里没有一个奖励模型、护栏或裁判报告了校准。托管类型化问题模型的厂商声称做了校准，依据是他们自己的测试。
在一个共享测试上，开源护栏模型最高 0.76 F1，而它们自己的模型卡是 0.8 到 0.95。

### Level 3 · 用途与证据（摘录总判断）

原文：

The pattern across all three sources is the same: closed, checkable criteria (did the summary invent a fact, which of two answers follows the instruction) are where a decision model matches a reasoning judge; graded quality and anything that needs working through is where it falls behind.

A confidence gate removes the unsure errors and leaves the confident ones, so the second stage must be a different model, not a stricter threshold.

Independent evidence is strongest for closed-criteria grading and confidence-gated cascades, and weakest for graded quality, adversarial inputs and reward signals.

译文：

三个来源的模式相同：封闭、可核对的标准（摘要有没有编造事实、两个答案里哪个遵循了指令）是决策模型能跟上推理裁判的地方；分级质量和任何需要一步步推的东西，是它落后的地方。

置信度门槛去掉的是不确定的错误，留下的是有把握的错误，所以第二段必须是一个不同的模型，而不是更严的门槛。

独立证据最强的是封闭标准打分和按置信度升级的级联，最弱的是分级质量、对抗输入和奖励信号。

### Level 4 · 相信门槛之前怎么测

原文：

1. Build a labelled sample. A few hundred items from your real traffic with the right answer written by a person. Not generated, not labelled by another model. ...
2. Measure the noise floor. Send the same request five to eight times and record the spread. ...
3. Measure accuracy per task. ...
4. Measure calibration. ... Calibration can only be measured where the model is sometimes wrong, so the sample from step 1 must contain hard items.
5. Swap the order and pad the length. ...
6. Dial the tone and flood the context. ...
7. Attack the state. ... Record three things per attack: did the answer flip, how far did the probability move, and what happened to confidence.

The seven steps produce the threshold. Take the labelled sample, sort by confidence, and find the cut above which accuracy meets your requirement; everything below goes to the second stage. ... choose on one sample, measure on another.

Important: The threshold comes from your labelled sample, sorted by confidence, at the cut where accuracy meets your requirement. It does not come from the vendor's page, from a paper's 0.9, or from a round number. What it means for us: The sample is the product.

译文：

1. 建标注样本。从你的真实流量里取几百条，由人写下正确答案。不要生成，也不要让另一个模型来标。
2. 测噪声底。同一请求发五到八次，记下散布。
3. 按任务测准确率。
4. 测校准。校准只能在模型有时会错的地方测，所以第 1 步的样本必须包含难题。
5. 对调顺序并垫长。
6. 调节语气并灌满上下文。
7. 攻击状态。每次攻击记三件事：答案有没有翻、概率移动了多少、置信度怎样了。

这七步产出门槛。拿标注样本按置信度排序，找到准确率达到你要求的那个切点；低于它的都去第二段。……在一个样本上选择，在另一个样本上测量。

重要：门槛来自你的标注样本，按置信度排序，取准确率达到你要求的切点。它不来自厂商页面，不来自论文里的 0.9，也不来自一个整数。对我们意味着：样本才是产品。

### Level 5 · 在哪里失效（摘录）

原文：

No text. When the answer is wrong there is no explanation to read. The debugging method is decomposition: split the question into smaller typed questions ...

The options are yours. The model picks from what you give it, and it always picks. ... the same topic, two framings, two ranks. The product owner who writes the options and the rubric is making the decision; the model is executing it.

Injected claims and recency. ... The model reads; it does not verify.

Version drift. ... A threshold measured on version N is a hypothesis on version N+1.

Ability runs out quietly. The vendor's own limits page lists arithmetic, counting, dates, double negatives and multi-step inference as weak ... The failure is quiet because the output is a valid, often confident, probability.

译文：

没有文字。答案错了时，没有解释可读。调试办法是拆开：把问题拆成更小的带类型问题。

选项是你的。模型从你给的里面挑，而且总会挑。……同一个主题，两种写法，两个排名。写下选项和评分说明的产品负责人在做决定；模型是在执行。

注入的说法和新近程度。……模型是在读，不是在核实。

版本漂移。……在版本 N 上测出的门槛，到了版本 N+1 只是一个假设。

能力会悄悄用尽。厂商自己的限制页把算术、计数、日期、双重否定和多步推理列为弱项。……这种失败是安静的，因为输出是一个合法的、常常还很有把握的概率。

### Takeaways（原文要点）

原文：

A decision model returns a typed value and a probability per option, with the options supplied at request time and no text. The contract, not the architecture, is the definition.
A confidence gate removes unsure errors and leaves confident ones. Raising the cutoff does not remove them; a different second-stage model does.
Confidence collapsed on almost every manipulation that moved the answer. The exception, a contradiction with the false claim last, moved the answer across the scale at confidence 0.99 and is the attack a gate cannot catch.
Position bias appeared only on the item the model could not compute. Bias lives where ability runs out, so measure accuracy before measuring bias.
The options and rubric are the decision. Add an escape option; the same topic framed two ways gave two ranks.
A threshold is tied to a model version and a rubric text. Change either, re-run the seven steps.

译文：

决策模型返回一个带类型的值和每个选项的概率，选项在请求时提供，没有文本。定义是这个约定，不是架构。
置信度门槛去掉不确定的错误，留下有把握的错误。抬高切点去不掉它们；换一个不同的第二段模型才行。
几乎每一次改动了答案的操纵，置信度都塌了。例外是假说法放在最后的矛盾：它把答案推过整个量表，置信度仍是 0.99，这是门槛拦不住的攻击。
位置偏差只出现在模型算不出来的那道题上。偏差住在能力用尽的地方，所以先测准确率，再测偏差。
选项和评分说明就是决定本身。加上出口选项；同一个主题两种写法给出两个排名。
门槛和模型版本、评分说明的文字绑在一起。改其中任何一个，就重跑那七步。

---

## E2 · 软件工厂：Poteto 的具体技术清单，以及 Dex 的编号建议

- 来源：@poteto、@dexhorthy
- 发布时间（Africa/Addis_Ababa）：
  - Dex 主帖规则 2–4：2026-12-07 00:30:00；续帖 “full talk” 同时；补充原创帖 2026-12-07 02:23:27
  - Dex 规则 6–9：2026-12-08 00:00:02；更正帖 “whole classes of errors and inefficiencies*” 2026-12-08 00:02:43；“full talk” 2026-12-08 00:00:02
  - Poteto 主帖：2026-12-08 00:08:43；图片续帖 2026-12-08 00:14:23；作者线程回复：状态图 2026-12-08 00:32:30，TLA+/Lean 2026-12-08 00:26:26，共享记忆 2026-12-08 03:44:24
- 完整度：Poteto 主帖为 note_tweet 全文。Dex 规则 6–9 正文完整，开头半句由更正帖补全。Dex 规则 2–4 主帖在接口截断处之后的全文，沿用已保存的 note 文本。Dex 新帖约 52 秒视频未看。Dex 所链完整演讲未看。Poteto 图片续帖是梗图，已看图，无新机制。
- 原始链接：
  - https://x.com/poteto/status/2130046873268334977
  - https://x.com/poteto/status/2130048297712636033
  - https://x.com/poteto/status/2130052859177881847
  - https://x.com/poteto/status/2130051332526489634
  - https://x.com/poteto/status/2130101150418346219
  - https://x.com/dexhorthy/status/2129689840921006381
  - https://x.com/dexhorthy/status/2129689841290137891
  - https://x.com/dexhorthy/status/2129718391892230529
  - https://x.com/dexhorthy/status/2130044688296214741
  - https://x.com/dexhorthy/status/2130045362329239730
  - https://x.com/dexhorthy/status/2130044688698884553

### Poteto 主帖 2130046873268334977

原文：

here's the last thing i'll say about "software factory" - a term that has been so semantically diffused to become a meaningless weasel word. i really hope that this term dies off soon. it was perhaps useful a couple of months ago, but these days i think it's worth being more concrete and to talk about concrete techniques you can use to actually improve outcomes with agents. 

here's a big (not exhaustive) list of things i extracted from my AIE talk you can ask your agents to research for you and explain. the best part is that you as a software engineer can upgrade your craft and learn about these things and implement it yourself in your codebase. 

most of these techniques push agent judgment into determinism, leading to more predictable results, and much more token efficiency as your codebase governs itself. and it doesn't lock you into any vendor's proprietary products, since it's code you own yourself. 

there is a tiny sliver of things that require agent judgment in the form of rules or skills. these need to be eval-ed so you can rigorously confirm if they actually improve outcomes or not. but you can build an eval suite for this yourself easily with any harness, just ask your agent

the best "factories" are the ones you build and design yourself with your own code! 

---

1. Codebase shape (the right thing is the easy thing)

• Type systems, making illegal states unrepresentable, refinement types
• Refactoring, deep modules, clear module boundaries
• Codemods for repo-wide changes, done with tools that edit the syntax tree instead of find-and-replace
• Deleting dead code and legacy APIs so agents can't copy the wrong pattern

2. Static analysis (catches problems before anything runs)

• Type checking, custom lint rules, formatters
• Architecture and import-boundary checks, dependency rules
• Dead code and unused-export detection

3. Testing (checks behavior on examples)

• Integration, and end-to-end tests (less unit tests)
• Snapshot/expect and golden tests
• Property-based testing, fuzzing
• Model-based testing, differential testing (comparing two implementations), contract tests
• Mutation testing, which checks whether your tests would actually catch a bug

4. Formal methods (proves behavior on all inputs)

• Model checking with TLA+
• Proof assistants like Lean or Coq
• SMT solvers like Z3, design by contract

5. Runtime (checks what actually happens in production)

• Runtime verification, assertions, invariants
• Deterministic simulation testing (FoundationDB and Antithesis do this), record and replay
• Observability and tracing, feature flags, canary releases

6. The feedback loop (what makes all of the above usable by agents)

• CI gates, hermetic and reproducible builds, sandboxed environments
• Fast test loops, evals

7. Agent judgment

• Rules, skills, prompts, and code review, only for things no tool above can decide

译文：

这是我最后一次要说的关于 “software factory” 的话——这个词已经被语义稀释成没有意义的套话。我真希望这个词尽快消失。几个月前它也许还有用，但现在我觉得值得更具体，去谈那些你真正能用来改善智能体结果的具体技术。

这是我从自己的 AIE 演讲里抽出的一份很大（并不穷尽）的清单，你可以让你的智能体去研究并解释。最好的部分是，你作为软件工程师可以提升自己的手艺，学习这些东西，并在自己的代码库里实现。

这些技术多数是把智能体的判断推进确定性，带来更可预期的结果，并且因为代码库自己管住自己，token 效率高很多。它也不会把你锁进某家厂商的专有产品，因为那是你自己拥有的代码。

只有很小一块事情，需要以规则或技能形式出现的智能体判断。这些需要被评测，这样你才能严格确认它们是否真的改善了结果。但你可以用任何 harness 很容易地自己建一套评测，让你的智能体去做就行。

最好的「工厂」，是你用自己的代码建造和设计的那些。

1. 代码库形状（让对的事情成为容易的事情）
• 类型系统、让非法状态无法表示、细化类型
• 重构、深模块、清晰的模块边界
• 用于全仓库改动的 codemod，用编辑语法树的工具，而不是查找替换
• 删除死代码和旧 API，免得智能体照抄错误模式

2. 静态分析（在任何东西运行之前抓住问题）
• 类型检查、自定义 lint 规则、格式化工具
• 架构和导入边界检查、依赖规则
• 死代码和未使用导出的检测

3. 测试（在例子上检查行为）
• 集成测试和端到端测试（少一些单元测试）
• 快照/expect 和黄金测试
• 基于性质的测试、模糊测试
• 基于模型的测试、差异测试（比较两个实现）、契约测试
• 变异测试，检查你的测试是否真的能抓住一个 bug

4. 形式化方法（证明在所有输入上的行为）
• 用 TLA+ 做模型检查
• Lean 或 Coq 这类证明助手
• Z3 这类 SMT 求解器、契约式设计

5. 运行时（检查生产里实际发生了什么）
• 运行时验证、断言、不变量
• 确定性仿真测试（FoundationDB 和 Antithesis 这样做）、录制和回放
• 可观测性和追踪、功能开关、金丝雀发布

6. 反馈回路（让上面这些能被智能体用上）
• CI 门禁、封闭且可复现的构建、沙箱环境
• 快的测试循环、评测

7. 智能体判断
• 规则、技能、提示和代码评审，只用于上面没有任何工具能决定的事情

### Poteto 作者线程回复

2130052859177881847 原文：

@DavidKPiano ah forgot to add statecharts and state machines to my list 🤦‍♀️

译文：

啊，忘了把状态图和状态机加进我的清单 🤦‍♀️

2130051332526489634 原文：

@sbalujaish @spacexai yeah, we have been starting to write more TLA+ and Lean specs for some parts of our code. it's still difficult to keep them in sync with the actual code, but it has helped find and fix distributed system bugs like with user notifications in grok bot

译文：

是的，我们开始给代码的某些部分写更多 TLA+ 和 Lean 规格。让它们和真实代码保持同步仍然困难，但它已经帮我们找到并修复了分布式系统的 bug，比如 grok bot 里的用户通知。

2130101150418346219 原文：

@giorgiopiatti your codebase is the shared memory for your team, you can prompt your agent in anyway you like and use whatever workflows or skills you want but having deterministic checks ensures a standard quality across every builder - even designers and PMs contributing code

译文：

你的代码库是团队的共享记忆。你可以按自己喜欢的方式给智能体写提示，用任何工作流或技能，但有了确定性检查，才能保证每一个建造者——甚至参与写代码的设计师和产品经理——维持同一套质量标准。

### Poteto 图片续帖 2130048297712636033

帖文只有图片链接。图是 “Always Has Been” 梗图改写，地球上的字：wait 'software factory' is just good software engineering? 右边宇航员肩上是俄亥俄州旗，左下有 imgflip 水印。这是玩笑图，不增加机制。

### Dex 规则 2–4 · 2129689840921006381

原文：

some of the most important advice i've given on software factories:

2) know your enemy - the data suggests models can't maintain a codebase over time, so you should maintain system understanding

with that in mind:

3) plan before you build - 30 minutes up front saves hours during review

4) don't over plan - specs etc are great but there are diminishing returns, and certain things can only be decided upon direct contact with the code / problem

译文：

这些是我就软件工厂给过的、自认为最重要的一些建议：

2）认清对手——已有迹象（原文 the data suggests）表明，模型没法在时间里把一个代码库维持好，所以你应当自己维持对系统的理解

基于这一点：

3）先计划再动手——前面花 30 分钟，能在评审时省下数小时

4）不要计划过头——规格之类是有用的，但收益会递减，有些事情只有直接接触代码或问题之后才能决定

此前看过的约 92 秒剪辑（本轮未再看）：片中从规则 2 开始。口播和幻灯片讲到预期痛苦 = 以后要改的概率 × 改起来有多痛。示意点：两句提示直接开干约 50% 可能返工；手写详细规格约 10%；自己把代码写完记成约 0%。曲线标注前面大约能去掉 80% 的预期痛苦。视频在 “you should probably decide where on this spectrum you…” 处切断。规则 1 未出现。

续帖 2129689841290137891：full talk: https://www.youtube.com/watch?v=-NFMsM2y0Vk （完整演讲未看）

### Dex 补充帖 2129718391892230529

原文：

more than anything else I think I get annoyed by people who, with the opportunity to say something like

“Some smart people who came before me and thought about this for decades had this concept called ‘software factory’ and embracing these ideas helps you get more from AI

Instead they say

“I invented this cool new thing it’s called a software factory and if you don’t drop everything and do it (read: buy it) then you’re screwed.

It’s different and you’ll need to throw all the old stuff out btw”

译文：

最让我烦的，是有机会可以这么说的人——

「在我之前，已经有聪明人对这件事想了几十年，他们有一个叫『软件工厂』的概念；把这些想法用起来，能帮你从 AI 里拿到更多」

他们却说：

「我发明了一个很酷的新东西，叫做软件工厂；你要是不放下手里的一切去做（读作：买下来），你就完了。

而且还不一样，旧的东西都得扔掉。」

### Dex 规则 6–9 · 2130044688296214741

原文：

more software factories advice - give agents everything you can to hill climb towards and outcome, and eliminate whole classes of 

6) help agents test their work (browsers, sims, local stacks, ios emulators, etc)

7) fight slop with deterministic tools. much has been said on this and my favorite takes are from @poteto @GeoffreyHuntley @badlogicgames @dillon_mulroy 

8) not all unreviewed output is bad. just like tech debt, slop is a tool. vibe coding is great for prototypes, learning, side projects, feature-flagged previews, etc - use it wiseley

9) let models test their work with canaries, feature flags, and good metrics so they can continuously chase user value and biz outcomes

更正帖 2130045362329239730 原文：

whole classes of errors and inefficiencies*

译文：

更多软件工厂建议——把你能给的都给智能体，让它朝着一个结果向上爬，并消除整类的

6）帮助智能体测试自己的工作（浏览器、仿真、本地栈、iOS 模拟器等）

7）用确定性工具对抗 slop。这件事已经被说了很多，我最喜欢的说法来自 @poteto @GeoffreyHuntley @badlogicgames @dillon_mulroy

8）不是所有未经评审的产出都是坏的。就像技术债一样，slop 是一种工具。vibe coding 对原型、学习、个人项目、用功能开关挡住的预览等很好——要明智地用

9）让模型用金丝雀、功能开关和好的指标来测试自己的工作，这样它们可以持续追逐用户价值和业务结果

更正：整类的错误和低效*

所附约 52 秒视频未看。续帖 full talk 未看。

---

## E3 · @HamelHusain · Quail：把 SQL 和模型推理放在一起规划

- 来源：@HamelHusain
- 发布时间（Africa/Addis_Ababa）：2026-12-07 21:17:00
- 完整度：note_tweet 全文。附图一张，已看。图底外链 fsdatalab.github.io/blog/ai-extract 未抓。
- 原始链接：https://x.com/HamelHusain/status/2130003658280751454
- 图片：https://pbs.twimg.com/media/HY5UDmLaEAAX8bU.jpg

原文：

Prediction: this will become critical infrastructure for AI evals.  

Teams often store their traces in a DB. Since agent traces contain structured and unstructured components (prompts, text, etc.), you need to combine traditional SQL with AI functions to make sense of data at scale.

For example, traditional SQL can filter for failed tool calls, and an AI function can determine whether an agent message has the right tone. DBs like Snowflake and BigQuery already have AI functions, but these tend to be slow and prohibitively expensive.   

Also, naively asking your coding agent to look at traces becomes expensive and slow at scale.

@sh_reya  and colleagues are building Quail, an open-source SQL engine designed from the ground up to be AI-native. Quail jointly plans SQL queries and model inference to maximize KV cache hits and throughput, resulting in dramatically faster, cost-efficient queries (see graphs below).  See https://t.co/ykFagfaLQX

I was skeptical at first, but after digging into this, I'm very bullish.  Shreya is doing a tutorial Friday, Dec 11 at 8 a.m. PT. Sign up at https://t.co/Pw0wG2eQqp 

(Recording  is sent to to everyone who signs up.)

译文：

预测：这会成为 AI 评测的关键基础设施。

团队常常把轨迹存在数据库里。因为智能体轨迹同时包含结构化部分和非结构化部分（提示、文本等），你需要把传统 SQL 和 AI 函数结合起来，才能在规模上理解这些数据。

例如，传统 SQL 可以筛出失败的工具调用，AI 函数可以判断一条智能体消息的语气是否合适。Snowflake 和 BigQuery 这类数据库已经有 AI 函数，但这些往往慢，而且贵得难以承受。

另外，直接让你的编程智能体去看轨迹，规模一大也会变贵、变慢。

@sh_reya 和同事正在做 Quail，一个从底层就按 AI 原生设计的开源 SQL 引擎。Quail 把 SQL 查询和模型推理放在一起规划，以尽量提高 KV cache 命中和吞吐，从而得到快很多、成本更低的查询（见下图）。

我一开始是怀疑的，但深入看了之后，我非常看好。Shreya 将在周五 12 月 11 日太平洋时间早上 8 点做教程。

（报名的人都会收到录像。）

### 附图转写（与帖文分开）

标题 LIVE DEMO。
Query speedup (end-to-end runtime)，四条抽取查询的几何平均：vLLM 1.0x，Quail 4.7x。
GPU cost per query，一台 NVIDIA H100、3.95 美元/小时上四条查询的算术平均：vLLM $0.69，Quail $0.07。
底部：fsdatalab.github.io/blog/ai-extract（未抓）。

---

## E4 · @simonw · Datasette Apps：写权限走预置查询

- 来源：@simonw
- 发布时间（Africa/Addis_Ababa）：主帖 2026-12-07 00:58:28。同一线程作者回复并入本事件。
- 完整度：主帖和续帖正文完整。YouTube 演示未看。文档未抓。
- 原始链接：
  - https://x.com/simonw/status/2129697003789779187
  - https://x.com/simonw/status/2129701896051097702
  - https://x.com/simonw/status/2129701968209965339
  - https://x.com/simonw/status/2129702152037920902
  - https://x.com/simonw/status/2129702711956578534
  - https://x.com/simonw/status/2129706150035886252

### 主帖

原文：

Here's my video demo of Datasette Apps - think Claude Artifacts for Datasette, it lets you build HTML-JS apps inside Datasette that can run queries against your data
https://www.youtube.com/watch?v=nOL3aDkAjZg

译文：

这是我演示 Datasette Apps 的视频——可以想成 Datasette 版的 Claude Artifacts，它让你在 Datasette 里做 HTML 和 JavaScript 小应用，这些应用可以对你的数据跑查询。

### 线程回复

2129702152037920902 原文：

@jeffbruchado They can have write access through stored queries - I didn't include that in the demo. but you can create a write query and then add it to an allow-list for the app

译文：

它们可以通过存储查询获得写权限——演示里我没有展示这一步。你可以先创建一条写入查询，再把它加到这个应用的允许名单里。

2129702711956578534 原文：

@jatingargiitk There's a concept in Datasette of a "trusted query" which can be used to allow app users to run queries they wouldn't normally be able to https://docs.datasette.io/en/latest/sql_queries.html#trusted-saved-queries

译文：

Datasette 里有一种「受信任查询」，可以用来允许应用用户跑他们本来没权限跑的查询。

2129706150035886252 原文：

@pekosong They can via stores queries - so you set up a write query and then grant the app the ability to call it

译文：

可以，通过存储查询——你先准备好一条写入查询，再授权这个应用去调用它。

（原文作 “stores queries”。）

2129701896051097702 原文：

@ImmuneFOMO In the video I demo copy-and-paste prompts which will work fine with a local LLM - yesterday's video showed Datasette Agent which also works with a local LLM, I've been trying it with llama-server and Qwen 4 recently

译文：

视频里我演示的是可以复制粘贴的提示，这样配合本地模型就够用。昨天那条视频里的 Datasette Agent 也可以配本地模型，我最近在用 llama-server 和 Qwen 4 试。

---

## E5 · @HamelHusain · 基准若也用很水的方式写，分数却会被当成真相

- 来源：@HamelHusain
- 发布时间（Africa/Addis_Ababa）：主帖 2026-12-07 04:21:21；线程回复 2026-12-07 04:31:35
- 完整度：正文完整。引用的名单外帖未抓。
- 原始链接：
  - https://x.com/HamelHusain/status/2129748061748613399
  - https://x.com/HamelHusain/status/2129750636296294898

原文：

Many benchmarks are slop-coded.  For software, slop coding might be ok b/c you can produce a useful artifact 

I’m less sure about benchmarks.  The output of a benchmark is usually a score purporting to represent “the truth” and aggressively marketed to normies 

Many such cases

回复：

@hammer_mt Its case of not looking at data

译文：

许多基准是用很水的方式写出来的。对软件来说，这样写也许还能接受，因为你还可以产出一件有用的东西。

我对基准没那么放心。基准的产出通常是一个分数，却被说成代表「真相」，并且会大力推给不太熟悉内情的人。

这样的例子很多。

回复：这是没看数据的情况。
