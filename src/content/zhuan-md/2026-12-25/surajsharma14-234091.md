---
date: "2026-12-25"
slug: surajsharma14-234091
title: "恳请你学会这 20 个 AI 概念"
canonicalUrl: "https://x.com/suraj_sharma14/status/2136378918542234091"
authorHandle: "suraj_sharma14"
authorName: "@suraj_sharma14"
sourceUrl: "https://x.com/suraj_sharma14"
originalFilename: "恳请你学会这20个AI概念.md"
classification: "待整理"
---

# 恳请你学会这 20 个 AI 概念

原始标题 / 帖子原文：

I am begging you to learn these 20 AI concepts :

恳请你学会这 20 个 AI 概念：

## 元信息

- 作者：Suraj Sharma（@suraj_sharma14）
- 发布时间：2026-12-25 11:30:00（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-25T08:30:00.000Z
- 原链接：https://x.com/suraj_sharma14/status/2136378918542234091?9W=OV9kxEo8oeTQMXP2_dQ&s=09
- 规范 URL：https://x.com/suraj_sharma14/status/2136378918542234091
- 规范键：x:status:2136378918542234091
- 抓取时间：2026-12-25 15:48:24（Africa/Addis_Ababa，UTC+3）
- 语言：英文（配图文字为英文，下文按一行原文、一行中文翻译排列）
- 正文状态：帖子文字完整。附图共 20 张，均已保存。图面编号为 FIG. 01–06、08–18，未见 FIG. 07、FIG. 19、FIG. 20。附件 07 与 06 字节完全相同（均为 FIG. 06 Fine-Tuning），附件 13 与 12 字节完全相同（均为 FIG. 12 Tool Calling），附件 18 与 17 字节完全相同（均为 FIG. 16 Distillation）。因此 20 个附件里只有 17 张不同的概念图。缺失的图面不补写。评论区有人指出第 7、19、20 张缺失；作者回复称会补到评论区，但截至抓取时，作者在该会话中的回复没有附带图片。
- 线程：会话 ID 为 2136378918542234091。作者另有一条直接回复本帖的自回复（2026-12-25 14:41:34，UTC+3），正文只有一个引用链接，引用其本人另一条长帖。该自回复与被引用帖收录于文末，不并入 20 张概念图。
- 引用帖：主帖本身无引用。作者自回复引用了 https://x.com/suraj_sharma14/status/2136288321605374444
- 媒体：图片 20 张，无视频，无音频，无图说明（alt_text 未返回）
- 分类：个人 / 待整理（内容是通用 AI 概念图解，覆盖 Token、RAG、Agent、MCP 等，不完全属于 Agent 或生图视频）

## 帖子正文

I am begging you to learn these 20 AI concepts :

恳请你学会这 20 个 AI 概念：

（原文末尾的图片链接 https://t.co/Tv1isPALQj 指向本帖附图。）

## 配图文字转录

### 图 01 · FIG. 01 · Tokens

![图 01](https://drive.google.com/file/d/1nZS6uQq-r7c0t0LJ0_DHdjxgFxv8txsJ/view)

- 保存状态：已保存
- Drive 副本：[media/01.jpg](https://drive.google.com/file/d/1nZS6uQq-r7c0t0LJ0_DHdjxgFxv8txsJ/view)
- 源链接：https://pbs.twimg.com/media/HaDAQgWagAE64-l.jpg
- 说明：图面标题 Tokens。无裁切。


FIG. 01

图 01

"Tokenization is unbelievable!"

“分词简直不可思议！”

Token | ization | is | un | bel | iev | able | !

Token | ization | is | un | bel | iev | able | !

#1 #2 #3 #4 #5 #6 #7 #8

第 1 至第 8 个 token

text → 8 tokens, each mapped to an ID in the model's vocabulary

文本 → 8 个 token，每个都映射到模型词表中的一个 ID

AI CONCEPTS · 01 / 20　　TOKENS

AI 概念 · 01 / 20　　Token（词元）

Tokens

Token（词元）

THE IDEA

核心概念

Models don't read words the way we do. Text is first split into small chunks called tokens: whole words, word pieces or single characters. The model only ever sees those tokens.

模型并不像我们那样阅读单词。文本会先被切成称为 token 的小块：完整单词、单词片段或单个字符。模型始终只能看到这些 token。

WHAT TO KNOW

需要知道的

1 Tokens are what you pay for.

1 你付费的对象是 token。

API prices and context limits are counted in tokens, not words.

API 价格和上下文上限按 token 计数，而不是按单词。

2 Roughly 1 token ≈ ¾ of an English word.

2 大约 1 个 token ≈ 四分之三 个英文单词。

Code, rare words and other languages often split into more tokens.

代码、生僻词和其他语言常常会被切成更多 token。

3 Check the split before blaming the model.

3 在责怪模型之前，先检查切分结果。

Odd behaviour on counting letters or spelling often comes from how words get tokenized.

在数字母或拼写上的奇怪表现，往往来自单词被分词的方式。

BEST FREE RESOURCES

最佳免费资源

- Let's build the GPT Tokenizer — Andrej Karpathy
- Let's build the GPT Tokenizer — Andrej Karpathy（一起从零构建 GPT 分词器）
- Tiktokenizer — interactive tokenizer
- Tiktokenizer — 交互式分词器
- Byte-Pair Encoding tokenization — Hugging Face NLP Course
- Byte-Pair Encoding tokenization — Hugging Face NLP 课程（字节对编码分词）

PAPER: Neural Machine Translation of Rare Words with Subword Units, Sennrich et al. (2016)

论文：Neural Machine Translation of Rare Words with Subword Units，Sennrich 等（2016）（用子词单元进行生僻词神经机器翻译）

@suraj_sharma14

### 图 02 · FIG. 02 · Embeddings

![图 02](https://drive.google.com/file/d/1wU8dynT1TKZ5U7I3tExlpdJ3odLp7mgR/view)

- 保存状态：已保存
- Drive 副本：[media/02.jpg](https://drive.google.com/file/d/1wU8dynT1TKZ5U7I3tExlpdJ3odLp7mgR/view)
- 源链接：https://pbs.twimg.com/media/HaDAUGfbEAE53TG.jpg
- 说明：图面标题 Embeddings。散点标签：puppy、dog、cat、kitten、pizza、burger、automobile、car、truck。无裁切。


FIG. 02

图 02

puppy / dog / cat / kitten

小狗 / 狗 / 猫 / 小猫

pizza / burger

披萨 / 汉堡

automobile / car / truck

汽车 / 轿车 / 卡车

AI CONCEPTS · 02 / 20　　EMBEDDINGS

AI 概念 · 02 / 20　　嵌入

Embeddings

嵌入（Embeddings）

THE IDEA

核心概念

An embedding turns a piece of text into a list of numbers, a vector. Texts with similar meanings get vectors that sit close together.

嵌入把一段文本变成一串数字，也就是向量。含义相近的文本，其向量会彼此靠近。

WHAT TO KNOW

需要知道的

1 Meaning becomes distance.

1 含义变成了距离。

"car" and "automobile" land near each other even though they share no letters.

“car”和“automobile”即使没有共同字母，也会落在彼此附近。

2 They power search and RAG.

2 它们支撑搜索和 RAG。

Find relevant docs by comparing the query's vector with your documents' vectors.

通过比较查询向量与文档向量，找出相关文档。

3 Same model for queries and docs.

3 查询和文档要用同一个模型。

Vectors from different embedding models can't be compared with each other.

来自不同嵌入模型的向量不能互相比较。

BEST FREE RESOURCES

最佳免费资源

- The Illustrated Word2vec — Jay Alammar
- The Illustrated Word2vec — Jay Alammar（图解 Word2vec）
- Embeddings, ML Crash Course — Google
- Embeddings, ML Crash Course — Google（嵌入，机器学习速成课程）
- Vector embeddings guide — OpenAI
- Vector embeddings guide — OpenAI（向量嵌入指南）

PAPER: Efficient Estimation of Word Representations in Vector Space, Mikolov et al. (2013)

论文：Efficient Estimation of Word Representations in Vector Space，Mikolov 等（2013）（向量空间中词表示的高效估计）

@suraj_sharma14

### 图 03 · FIG. 03 · RAG

![图 03](https://drive.google.com/file/d/13lXVkGqtjpWthHoWFqJv1qxBmQ8O7-G6/view)

- 保存状态：已保存
- Drive 副本：[media/03.jpg](https://drive.google.com/file/d/13lXVkGqtjpWthHoWFqJv1qxBmQ8O7-G6/view)
- 源链接：https://pbs.twimg.com/media/HaDAfAsbgAAJ7nj.jpg
- 说明：图面标题 RAG。流程图文字：question → embed + search → your docs → top chunks → prompt = question + chunks → LLM → grounded answer。无裁切。


FIG. 03

图 03

question → embed + search → your docs → top chunks → prompt = question + chunks → LLM → grounded answer

问题 → 嵌入并检索 → 你的文档 → 最相关片段 → 提示词 = 问题 + 片段 → LLM → 有依据的回答

AI CONCEPTS · 03 / 20　　RAG

AI 概念 · 03 / 20　　RAG

RAG

RAG（检索增强生成）

THE IDEA

核心概念

RAG means retrieval-augmented generation. Before the model answers, the system searches your documents for relevant chunks and puts them into the prompt, so the answer is grounded in your data.

RAG 指检索增强生成。在模型作答之前，系统会在你的文档中搜索相关片段并放入提示词，从而使回答建立在你的数据之上。

WHAT TO KNOW

需要知道的

1 Retrieval quality decides answer quality.

1 检索质量决定回答质量。

If the right chunk isn't found, the model can't use it.

如果找不到正确的片段，模型就无法使用它。

2 Update docs, not the model.

2 更新文档，而不是更新模型。

New information just means re-indexing, with no retraining.

新信息只需重新建立索引，无需重新训练。

3 Chunking and search matter.

3 分块和检索方式很重要。

Chunk size, overlap and hybrid keyword + vector search often matter more than the LLM.

分块大小、重叠，以及关键词与向量的混合检索，往往比 LLM 本身更重要。

BEST FREE RESOURCES

最佳免费资源

- What is RAG? — Pinecone
- What is RAG? — Pinecone（什么是 RAG？）
- Retrieval Augmented Generation (RAG) — Prompt Engineering Guide
- Retrieval Augmented Generation (RAG) — Prompt Engineering Guide（检索增强生成）
- What is retrieval-augmented generation? — IBM Research
- What is retrieval-augmented generation? — IBM Research（什么是检索增强生成？）

PAPER: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, Lewis et al. (2020)

论文：Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks，Lewis 等（2020）（面向知识密集型 NLP 任务的检索增强生成）

@suraj_sharma14

### 图 04 · FIG. 04 · Context Windows

![图 04](https://drive.google.com/file/d/1L2MzePYmnzqocifKhL8kxjsUorzw8RN9/view)

- 保存状态：已保存
- Drive 副本：[media/04.jpg](https://drive.google.com/file/d/1L2MzePYmnzqocifKhL8kxjsUorzw8RN9/view)
- 源链接：https://pbs.twimg.com/media/HaDAkd3bEAA-3MG.jpg
- 说明：图面标题 Context Windows。示意图：context window (token limit) 内依次为 system、chat history、docs、question、reply；下方 start: remembered well / middle: easier to miss / end: remembered well。无裁切。


FIG. 04

图 04

context window (token limit)

上下文窗口（token 上限）

system | chat history | docs | question | reply

系统提示 | 聊天历史 | 文档 | 问题 | 回复

start: remembered well　　middle: easier to miss　　end: remembered well

开头：记得较牢　　中间：更容易遗漏　　结尾：记得较牢

AI CONCEPTS · 04 / 20　　CONTEXT WINDOWS

AI 概念 · 04 / 20　　上下文窗口

Context Windows

上下文窗口

THE IDEA

核心概念

The context window is the maximum number of tokens a model can take in at once. Your prompt, chat history, documents and the reply all share that same space.

上下文窗口是模型一次最多能接收的 token 数量。你的提示词、聊天历史、文档和回复都共用这一空间。

WHAT TO KNOW

需要知道的

1 Longer context ≠ better recall.

1 更长的上下文 ≠ 更好的回忆。

Models can miss facts buried in the middle of a long input.

模型可能漏掉埋在长输入中间的事实。

2 Everything counts toward the limit.

2 所有内容都计入上限。

System prompt, history, retrieved docs and output all use up the window.

系统提示、历史、检索到的文档和输出都会占用窗口。

3 Put key info at the start or end.

3 把关键信息放在开头或结尾。

Important instructions are easier to follow at the edges than lost in the middle.

重要指令放在两端比埋在中间更容易被遵循。

BEST FREE RESOURCES

最佳免费资源

- Context windows — Claude Platform Docs
- Context windows — Claude Platform Docs（上下文窗口）
- Prompting long context windows — Anthropic
- Prompting long context windows — Anthropic（为长上下文窗口写提示）
- Lost in the Middle — Liu et al., arXiv
- Lost in the Middle — Liu 等，arXiv（迷失在中间）

PAPER: Lost in the Middle: How Language Models Use Long Contexts, Liu et al. (2023)

论文：Lost in the Middle: How Language Models Use Long Contexts，Liu 等（2023）（迷失在中间：语言模型如何使用长上下文）

@suraj_sharma14

### 图 05 · FIG. 05 · Attention

![图 05](https://drive.google.com/file/d/1H9WNaIKQ4MnCapFSM9De7scOAkZy5VHB/view)

- 保存状态：已保存
- Drive 副本：[media/05.jpg](https://drive.google.com/file/d/1H9WNaIKQ4MnCapFSM9De7scOAkZy5VHB/view)
- 源链接：https://pbs.twimg.com/media/HaDAoocboAAq-ya.jpg
- 说明：图面标题 Attention。句子 The animal didn't cross the street because it was tired，粗线表示更强注意力。无裁切。


FIG. 05

图 05

The animal didn't cross the street because it was tired

那只动物没有过马路，因为它累了

thicker line = stronger attention: "it" attends most to "animal"

线条越粗 = 注意力越强：“it”最关注“animal”

AI CONCEPTS · 05 / 20　　ATTENTION

AI 概念 · 05 / 20　　注意力

Attention

注意力（Attention）

THE IDEA

核心概念

Attention lets every token look at the other tokens and decide which ones matter for understanding it. That's how a model works out, for example, what "it" refers to.

注意力让每个 token 都能查看其他 token，并判断哪些 token 对理解它自己更重要。模型就是这样弄清例如“it”指的是什么。

WHAT TO KNOW

需要知道的

1 Queries, keys and values.

1 查询、键和值。

Each token asks a question (query), other tokens offer labels (keys), and the best matches share their content (values).

每个 token 提出一个问题（query），其他 token 提供标签（keys），最匹配的那些分享其内容（values）。

2 Every token can see every other.

2 每个 token 都能看到其他所有 token。

This is what lets transformers capture long-range links in text.

这正是 transformer 能够捕捉文本中远距离联系的原因。

3 Cost grows fast with length.

3 成本随长度快速增长。

Comparing every token with every other gets expensive as context grows.

随着上下文变长，让每个 token 与其他所有 token 两两比较会变得昂贵。

BEST FREE RESOURCES

最佳免费资源

- The Illustrated Transformer — Jay Alammar
- The Illustrated Transformer — Jay Alammar（图解 Transformer）
- Let's build GPT: from scratch, in code — Andrej Karpathy
- Let's build GPT: from scratch, in code — Andrej Karpathy（用代码从零构建 GPT）
- A Mathematical Framework for Transformer Circuits — Anthropic
- A Mathematical Framework for Transformer Circuits — Anthropic（Transformer 电路的数学框架）

PAPER: Attention Is All You Need, Vaswani et al. (2017)

论文：Attention Is All You Need，Vaswani 等（2017）（注意力就是你所需要的一切）

@suraj_sharma14

### 图 06 · FIG. 06 · Fine-Tuning

![图 06](https://drive.google.com/file/d/1HTaJYnGvgkAspd85bJ3ATdTIOGWWIJOo/view)

- 保存状态：已保存
- Drive 副本：[media/06.jpg](https://drive.google.com/file/d/1HTaJYnGvgkAspd85bJ3ATdTIOGWWIJOo/view)
- 源链接：https://pbs.twimg.com/media/HaDArj3aQAEpaYy.jpg
- 说明：图面标题 Fine-Tuning。流程图：pretrained LLM（knows language in general）→ your examples → fine-tuned LLM（your task, style, format）。无裁切。


FIG. 06

图 06

pretrained LLM → your examples → fine-tuned LLM

预训练 LLM → 你的示例 → 微调后的 LLM

knows language in general　　your examples　　your task, style, format

总体上懂得语言　　你的示例　　你的任务、风格、格式

AI CONCEPTS · 06 / 20　　FINE-TUNING

AI 概念 · 06 / 20　　微调

Fine-Tuning

微调（Fine-Tuning）

THE IDEA

核心概念

Fine-tuning takes a pretrained model and trains it a bit more on your own examples. The model keeps what it already knows and picks up your task, style or format.

微调是拿一个预训练模型，再用你自己的示例继续训练一点。模型会保留它已经知道的内容，并学会你的任务、风格或格式。

WHAT TO KNOW

需要知道的

1 Great for style and format.

1 很适合风格和格式。

Fine-tuning teaches how to respond better than it teaches new facts.

微调更擅长教会如何回应，而不是教会新事实。

2 Data quality beats data size.

2 数据质量胜过数据规模。

A few hundred clean, consistent examples often beat thousands of messy ones.

几百条干净、一致的示例，往往胜过数千条杂乱的示例。

3 Try prompting and RAG first.

3 先尝试提示词和 RAG。

Fine-tuning costs time and money, so use it when simpler options fall short.

微调耗费时间和金钱，因此应在更简单的办法不够用时再使用。

BEST FREE RESOURCES

最佳免费资源

- LLM Course, Ch. 3: Fine-tuning — Hugging Face
- LLM Course, Ch. 3: Fine-tuning — Hugging Face（LLM 课程第 3 章：微调）
- Fine-tuning docs — Hugging Face Transformers
- Fine-tuning docs — Hugging Face Transformers（微调文档）
- Supervised fine-tuning guide — OpenAI
- Supervised fine-tuning guide — OpenAI（监督微调指南）

PAPER: Universal Language Model Fine-tuning for Text Classification, Howard & Ruder (2018)

论文：Universal Language Model Fine-tuning for Text Classification，Howard 与 Ruder（2018）（用于文本分类的通用语言模型微调）

@suraj_sharma14

### 图 07 · 与图 06 重复（图面仍为 FIG. 06 · Fine-Tuning）

![图 07](https://drive.google.com/file/d/1bKA3sW2FOrlHiVBIERtlMjINUJDGiu4w/view)

- 保存状态：已保存
- Drive 副本：[media/07.jpg](https://drive.google.com/file/d/1bKA3sW2FOrlHiVBIERtlMjINUJDGiu4w/view)
- 源链接：https://pbs.twimg.com/media/HaDAuwDaMAAxiXY.jpg
- 说明：与附件 06 字节完全相同（SHA256 2c232492f27c2fa887cca3d2d26b18bb583f695a4adfa3215756d568924eb9e3）。图面编号是 FIG. 06，不是 FIG. 07。原帖没有单独的 FIG. 07 图片。文字与图 06 相同，此处不重复转录。


此附件与图 06 为同一张 FIG. 06 Fine-Tuning 图，文字见上一节。

### 图 08 · FIG. 08 · Reinforcement Learning (RL)

![图 08](https://drive.google.com/file/d/1-e7zNlJCwg00TsNOiDHl1pZC6tT9zSHK/view)

- 保存状态：已保存
- Drive 副本：[media/08.jpg](https://drive.google.com/file/d/1-e7zNlJCwg00TsNOiDHl1pZC6tT9zSHK/view)
- 源链接：https://pbs.twimg.com/media/HaDAykEa4AAsKQz.jpg
- 说明：图面标题 Reinforcement Learning (RL)。循环：LLM (policy) → answer (action) → reward / checker（+1 correct · 0 wrong）→ reward → update the model。无裁切。


FIG. 08

图 08

LLM (policy) → answer (action) → reward / checker

LLM（策略）→ 回答（动作）→ 奖励 / 检查器

+1 correct · 0 wrong

正确 +1 · 错误 0

reward → update the model

奖励 → 更新模型

AI CONCEPTS · 08 / 20　　REINFORCEMENT LEARNING (RL)

AI 概念 · 08 / 20　　强化学习（RL）

Reinforcement Learning (RL)

强化学习（RL）

THE IDEA

核心概念

Reinforcement learning trains a model through trial and error. It tries actions, gets a reward or penalty, and adjusts to earn more reward over time.

强化学习通过试错来训练模型。它尝试动作，获得奖励或惩罚，并不断调整，以便随着时间获得更多奖励。

WHAT TO KNOW

需要知道的

1 Reward shapes behaviour.

1 奖励塑造行为。

The model optimises whatever you reward, so a bad reward teaches bad habits.

模型会优化你所奖励的任何东西，因此糟糕的奖励会教出坏习惯。

2 RLHF learns from human preferences.

2 RLHF 从人类偏好中学习。

People rank answers, a reward model learns those rankings, and the LLM is trained on them.

人们给回答排序，奖励模型学习这些排序，然后用它们训练 LLM。

3 Verifiable rewards power reasoning models.

3 可验证的奖励支撑推理模型。

Maths and code can be checked automatically, which gives a clear reward signal.

数学和代码可以自动检查，从而给出清晰的奖励信号。

BEST FREE RESOURCES

最佳免费资源

- Spinning Up in Deep RL — OpenAI
- Spinning Up in Deep RL — OpenAI（深度强化学习入门）
- Deep Reinforcement Learning Course — Hugging Face
- Deep Reinforcement Learning Course — Hugging Face（深度强化学习课程）
- Illustrating Reinforcement Learning from Human Feedback — Hugging Face
- Illustrating Reinforcement Learning from Human Feedback — Hugging Face（图解基于人类反馈的强化学习）

PAPER: Training language models to follow instructions with human feedback, Ouyang et al. (2022)

论文：Training language models to follow instructions with human feedback，Ouyang 等（2022）（用人类反馈训练语言模型遵循指令）

@suraj_sharma14

### 图 09 · FIG. 09 · Evals

![图 09](https://drive.google.com/file/d/1n-Ko4aUU2XOA3rriR5i8o0E-x6_Q9tj8/view)

- 保存状态：已保存
- Drive 副本：[media/09.jpg](https://drive.google.com/file/d/1n-Ko4aUU2XOA3rriR5i8o0E-x6_Q9tj8/view)
- 源链接：https://pbs.twimg.com/media/HaDA2v0boAAeOLu.jpg
- 说明：图面标题 Evals。流程：test set → LLM app → case 1 ✓ / case 2 ✗ / case 3 ✓ / case 4 ✓ → score 3 / 4；下方 change the prompt or model → re-run → compare scores。无裁切。


FIG. 09

图 09

test set → LLM app → case 1 ✓　case 2 ✗　case 3 ✓　case 4 ✓ → score 3 / 4

测试集 → LLM 应用 → 用例 1 ✓　用例 2 ✗　用例 3 ✓　用例 4 ✓ → 得分 3 / 4

change the prompt or model → re-run → compare scores

修改提示词或模型 → 重新运行 → 比较得分

AI CONCEPTS · 09 / 20　　EVALS

AI 概念 · 09 / 20　　评测

Evals

评测（Evals）

THE IDEA

核心概念

Evals are tests that measure how well an AI system does its job. You run a set of inputs, score the outputs, and compare before and after every change.

评测是衡量 AI 系统完成任务好坏的测试。你运行一组输入，给输出打分，并在每次改动前后进行比较。

WHAT TO KNOW

需要知道的

1 If you can't measure it, you can't improve it.

1 无法衡量，就无法改进。

Without evals, prompt tweaks are guesswork.

没有评测，调整提示词就只是猜测。

2 Build evals from real failures.

2 用真实失败来构建评测。

Collect cases where your product went wrong and turn them into tests.

收集产品出错的案例，并把它们变成测试。

3 Mix automatic and human grading.

3 结合自动评分和人工评分。

Exact checks work for clear answers; rubrics or LLM judges help with open-ended ones.

精确检查适用于答案明确的情况；评分量表或 LLM 评审有助于开放式问题。

BEST FREE RESOURCES

最佳免费资源

- Your AI Product Needs Evals — Hamel Husain
- Your AI Product Needs Evals — Hamel Husain（你的 AI 产品需要评测）
- Demystifying evals for AI agents — Anthropic
- Demystifying evals for AI agents — Anthropic（揭开 AI 智能体评测的神秘面纱）
- openai/evals — OpenAI, GitHub
- openai/evals — OpenAI, GitHub

PAPER: Holistic Evaluation of Language Models (HELM), Liang et al. (2022)

论文：Holistic Evaluation of Language Models (HELM)，Liang 等（2022）（语言模型的整体评估）

@suraj_sharma14

### 图 10 · FIG. 10 · AI Agents

![图 10](https://drive.google.com/file/d/1iJSBXcwpUWsbhzLUgH5X11CwZETvIUT5/view)

- 保存状态：已保存
- Drive 副本：[media/10.jpg](https://drive.google.com/file/d/1iJSBXcwpUWsbhzLUgH5X11CwZETvIUT5/view)
- 源链接：https://pbs.twimg.com/media/HaDA88LaoAAYQcO.jpg
- 说明：图面标题 AI Agents。循环：goal → LLM decides next step → act → tools → results → observe 回到 LLM；下方 repeat until the task is done。无裁切。


FIG. 10

图 10

goal → LLM decides next step → act → tools → results → observe

目标 → LLM 决定下一步 → 行动 → 工具 → 结果 → 观察

repeat until the task is done

重复直到任务完成

AI CONCEPTS · 10 / 20　　AI AGENTS

AI 概念 · 10 / 20　　AI 智能体

AI Agents

AI 智能体

THE IDEA

核心概念

An AI agent is an LLM that works in a loop: it decides the next step, uses a tool, looks at the result, and repeats until the task is done.

AI 智能体是在循环中工作的 LLM：它决定下一步，使用工具，查看结果，并重复直到任务完成。

WHAT TO KNOW

需要知道的

1 Start with the simplest workflow.

1 从最简单的工作流开始。

Add autonomy only when fixed steps can't handle the task.

只有当固定步骤无法处理任务时，才增加自主性。

2 Tools and feedback make the agent.

2 工具和反馈造就智能体。

The model needs ways to act and a way to see what happened.

模型需要能够行动的方式，以及能够看到发生了什么的方式。

3 Mistakes compound over steps.

3 错误会随着步骤累积。

Give agents step limits, checks and a clear stopping condition.

给智能体设置步数上限、检查点和清晰的停止条件。

BEST FREE RESOURCES

最佳免费资源

- Building effective agents — Anthropic
- Building effective agents — Anthropic（构建有效的智能体）
- AI Agents Course — Hugging Face
- AI Agents Course — Hugging Face（AI 智能体课程）
- LLM Powered Autonomous Agents — Lilian Weng
- LLM Powered Autonomous Agents — Lilian Weng（LLM 驱动的自主智能体）

SOURCE: Anthropic, Building effective agents (2024)

来源：Anthropic，Building effective agents（2024）

@suraj_sharma14

### 图 11 · FIG. 11 · MCP

![图 11](https://drive.google.com/file/d/1QiRw6xL_VestqPl3FW9-4QNq2dxQNms1/view)

- 保存状态：已保存
- Drive 副本：[media/11.jpg](https://drive.google.com/file/d/1QiRw6xL_VestqPl3FW9-4QNq2dxQNms1/view)
- 源链接：https://pbs.twimg.com/media/HaDBEIAawAAPCvc.jpg
- 说明：图面标题 MCP。示意：AI app (MCP client) ↔ MCP standard protocol ↔ files / database / APIs / tools。无裁切。


FIG. 11

图 11

AI app (MCP client) ↔ MCP standard protocol ↔ files / database / APIs / tools

AI 应用（MCP 客户端）↔ MCP 标准协议 ↔ 文件 / 数据库 / API / 工具

AI CONCEPTS · 11 / 20　　MCP

AI 概念 · 11 / 20　　MCP

MCP

MCP（模型上下文协议）

THE IDEA

核心概念

MCP (Model Context Protocol) is an open standard for connecting AI apps to tools and data. Build one MCP server for a tool, and any MCP-compatible app can use it.

MCP（模型上下文协议）是把 AI 应用连接到工具和数据的开放标准。为一个工具构建一个 MCP 服务器，任何兼容 MCP 的应用都可以使用它。

WHAT TO KNOW

需要知道的

1 Often called "USB-C for AI apps".

1 常被称为“AI 应用的 USB-C”。

One standard plug replaces a custom integration for every app and tool pair.

一个标准插头，取代每一对应用和工具之间的定制集成。

2 Clients talk to servers.

2 客户端与服务器对话。

The AI app is the client; each server exposes tools, resources or prompts.

AI 应用是客户端；每个服务器暴露工具、资源或提示词。

3 Vet the servers you connect.

3 审查你所连接的服务器。

A server can run actions on your behalf, so only add ones you trust.

服务器可以代表你执行操作，因此只添加你信任的服务器。

BEST FREE RESOURCES

最佳免费资源

- What is the Model Context Protocol? — modelcontextprotocol.io
- What is the Model Context Protocol? — modelcontextprotocol.io（什么是模型上下文协议？）
- Introducing the Model Context Protocol — Anthropic
- Introducing the Model Context Protocol — Anthropic（介绍模型上下文协议）
- MCP architecture — modelcontextprotocol.io docs
- MCP architecture — modelcontextprotocol.io 文档（MCP 架构）

SOURCE: Anthropic, Introducing the Model Context Protocol (2024)

来源：Anthropic，Introducing the Model Context Protocol（2024）

@suraj_sharma14

### 图 12 · FIG. 12 · Tool Calling

![图 12](https://drive.google.com/file/d/1cyNhwfN_HpJQvR9Rk4t1YU08yQZk4LF_/view)

- 保存状态：已保存
- Drive 副本：[media/12.jpg](https://drive.google.com/file/d/1cyNhwfN_HpJQvR9Rk4t1YU08yQZk4LF_/view)
- 源链接：https://pbs.twimg.com/media/HaDBJT4bMAA4zCs.jpg
- 说明：图面标题 Tool Calling。循环：LLM → 1 · model requests a tool call get_weather(city="Delhi") → your code → 2 · runs it → 3 · result back { temp: 24°C, sky: "clear" } → LLM。无裁切。


FIG. 12

图 12

1 · model requests a tool call

1 · 模型请求一次工具调用

get_weather(city="Delhi")

get_weather(city="Delhi")

your code

你的代码

2 · runs it

2 · 执行它

3 · result back

3 · 返回结果

{ temp: 24°C, sky: "clear" }

{ temp: 24°C, sky: "clear" }

AI CONCEPTS · 12 / 20　　TOOL CALLING

AI 概念 · 12 / 20　　工具调用

Tool Calling

工具调用（Tool Calling）

THE IDEA

核心概念

Tool calling lets a model ask your code to do something, like search the web or check an order. The model picks a tool and its inputs, your code runs it, and the result goes back to the model.

工具调用让模型可以请求你的代码去做某件事，例如搜索网页或查询订单。模型选择工具及其输入，你的代码执行它，结果再返回给模型。

WHAT TO KNOW

需要知道的

1 The model asks, your code acts.

1 模型提出请求，你的代码执行。

The model never runs anything itself; it only returns the tool name and arguments.

模型自己从不执行任何东西；它只返回工具名称和参数。

2 Descriptions are the interface.

2 描述就是接口。

Clear tool names and parameter descriptions help the model choose correctly.

清晰的工具名称和参数描述有助于模型做出正确选择。

3 Validate before you run.

3 执行前先校验。

Check arguments and permissions, especially for tools that change data.

检查参数和权限，尤其是会修改数据的工具。

BEST FREE RESOURCES

最佳免费资源

- Function calling guide — OpenAI
- Function calling guide — OpenAI（函数调用指南）
- Tool use with Claude — Claude Platform Docs
- Tool use with Claude — Claude Platform Docs（在 Claude 中使用工具）
- What are Tools? — Hugging Face Agents Course
- What are Tools? — Hugging Face Agents Course（什么是工具？）

PAPER: Toolformer: Language Models Can Teach Themselves to Use Tools, Schick et al. (2023)

论文：Toolformer: Language Models Can Teach Themselves to Use Tools，Schick 等（2023）（Toolformer：语言模型可以自学使用工具）

@suraj_sharma14

### 图 13 · 与图 12 重复（图面仍为 FIG. 12 · Tool Calling）

![图 13](https://drive.google.com/file/d/1HnsmI4V2igLjPsb37E4LR4OApTHYzUsv/view)

- 保存状态：已保存
- Drive 副本：[media/13.jpg](https://drive.google.com/file/d/1HnsmI4V2igLjPsb37E4LR4OApTHYzUsv/view)
- 源链接：https://pbs.twimg.com/media/HaDBMRDaAAAS0my.jpg
- 说明：与附件 12 字节完全相同（SHA256 6238b06020e1b8896eb5699f5982bf3c93dff74ff940dda606e27640de8b9b67）。图面编号是 FIG. 12，不是新的概念图。文字与图 12 相同，此处不重复转录。


此附件与图 12 为同一张 FIG. 12 Tool Calling 图，文字见上一节。

### 图 14 · FIG. 13 · KV Cache

![图 14](https://drive.google.com/file/d/1DjjuwH9ewBvZubWcXVxH6dPs2Dt4u-WO/view)

- 保存状态：已保存
- Drive 副本：[media/14.jpg](https://drive.google.com/file/d/1DjjuwH9ewBvZubWcXVxH6dPs2Dt4u-WO/view)
- 源链接：https://pbs.twimg.com/media/HaDBNJmaMAAWo6z.jpg
- 说明：附件顺序第 14 张，图面编号为 FIG. 13。示意：already processed 的 The cat sat on，各自对应 K·V，框为 KV cache (stored, not recomputed)；new token the → next token，reads cached K, V。无裁切。


FIG. 13

图 13

already processed　　new token

已处理　　新 token

The　cat　sat　on　　the

The　cat　sat　on　　the

K · V　K · V　K · V　K · V

K · V　K · V　K · V　K · V

KV cache (stored, not recomputed)

KV 缓存（已存储，不再重新计算）

next token　　reads cached K, V

下一个 token　　读取已缓存的 K、V

AI CONCEPTS · 13 / 20　　KV CACHE

AI 概念 · 13 / 20　　KV 缓存

KV Cache

KV 缓存

THE IDEA

核心概念

Models write text one token at a time. The KV cache stores the keys and values already computed for earlier tokens, so each new token doesn't redo all that work.

模型一次写出一个 token。KV 缓存保存先前 token 已经算好的键和值，因此每个新 token 不必把这些工作全部重做。

WHAT TO KNOW

需要知道的

1 It makes generation much faster.

1 它让生成快得多。

Without it, every new token would recompute attention over the whole sequence.

没有它，每个新 token 都要对整个序列重新计算注意力。

2 It eats GPU memory.

2 它会占用 GPU 显存。

The cache grows with context length and batch size, which limits how many users fit.

缓存会随上下文长度和批大小增长，从而限制能同时容纳的用户数。

3 Reuse repeated prefixes.

3 复用重复的前缀。

Prompt caching reuses the cache for a shared prefix, like a fixed system prompt.

提示缓存会为共享前缀复用缓存，例如固定的系统提示。

BEST FREE RESOURCES

最佳免费资源

- Cache strategies — Hugging Face Transformers
- Cache strategies — Hugging Face Transformers（缓存策略）
- The KV Cache: Memory Usage in Transformers — Efficient NLP, YouTube
- The KV Cache: Memory Usage in Transformers — Efficient NLP, YouTube（KV 缓存：Transformer 中的内存占用）
- KV Cache from scratch in nanoVLM — Hugging Face
- KV Cache from scratch in nanoVLM — Hugging Face（在 nanoVLM 中从零实现 KV 缓存）

PAPER: Efficient Memory Management for LLM Serving with PagedAttention, Kwon et al. (2023)

论文：Efficient Memory Management for LLM Serving with PagedAttention，Kwon 等（2023）（用 PagedAttention 实现 LLM 服务的高效内存管理）

@suraj_sharma14

### 图 15 · FIG. 14 · Quantization

![图 15](https://drive.google.com/file/d/1-lR75HwqpxzCt8a996Vf-m7m2UXrizRw/view)

- 保存状态：已保存
- Drive 副本：[media/15.jpg](https://drive.google.com/file/d/1-lR75HwqpxzCt8a996Vf-m7m2UXrizRw/view)
- 源链接：https://pbs.twimg.com/media/HaDBONGb0AAFSjJ.jpg
- 说明：附件顺序第 15 张，图面编号为 FIG. 14。示意：FP16 一行 0.83、-0.21、0.47、-0.66、0.12、0.95、-0.38、0.55，向下映射到 4-bit 一行 7、3、6、1、4、7、2、5；说明 precise decimals → a small set of integer levels。无裁切。


FIG. 14

图 14

FP16: 0.83　-0.21　0.47　-0.66　0.12　0.95　-0.38　0.55

FP16：0.83　-0.21　0.47　-0.66　0.12　0.95　-0.38　0.55

4-bit: 7　3　6　1　4　7　2　5

4 位：7　3　6　1　4　7　2　5

precise decimals → a small set of integer levels

精确小数 → 少量整数等级

AI CONCEPTS · 14 / 20　　QUANTIZATION

AI 概念 · 14 / 20　　量化

Quantization

量化（Quantization）

THE IDEA

核心概念

Quantization stores a model's weights with fewer bits, for example 16-bit down to 8-bit or 4-bit. The model gets smaller and often faster, with some loss in precision.

量化用更少的位数存储模型权重，例如从 16 位降到 8 位或 4 位。模型会变小，而且往往更快，但会损失一些精度。

WHAT TO KNOW

需要知道的

1 Less memory, lower cost.

1 更少内存，更低成本。

Smaller weights mean big models can run on cheaper GPUs or even laptops.

更小的权重意味着大模型可以在更便宜的 GPU 甚至笔记本电脑上运行。

2 Lower bits, more quality risk.

2 位数越低，质量风险越大。

Check quality with evals after quantizing, especially at 4-bit and below.

量化之后用评测检查质量，尤其是 4 位及以下。

3 QLoRA fine-tunes quantized models.

3 QLoRA 用于微调量化模型。

It trains LoRA adapters on top of a frozen 4-bit base model.

它在冻结的 4 位基座模型之上训练 LoRA 适配器。

BEST FREE RESOURCES

最佳免费资源

- A Visual Guide to Quantization — Maarten Grootendorst
- A Visual Guide to Quantization — Maarten Grootendorst（量化图解指南）
- Quantization overview — Hugging Face Transformers
- Quantization overview — Hugging Face Transformers（量化概述）
- A Gentle Introduction to 8-bit Matrix Multiplication — Hugging Face
- A Gentle Introduction to 8-bit Matrix Multiplication — Hugging Face（8 位矩阵乘法浅介）

PAPER: LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale, Dettmers et al. (2022)

论文：LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale，Dettmers 等（2022）（LLM.int8()：面向大规模 Transformer 的 8 位矩阵乘法）

@suraj_sharma14

### 图 16 · FIG. 15 · Mixture of Experts (MoE)

![图 16](https://drive.google.com/file/d/1_D-h9PbV8fa3HNI1t2KZP_IhbK2KvSqu/view)

- 保存状态：已保存
- Drive 副本：[media/16.jpg](https://drive.google.com/file/d/1_D-h9PbV8fa3HNI1t2KZP_IhbK2KvSqu/view)
- 源链接：https://pbs.twimg.com/media/HaDBPGYbUAAeVGD.jpg
- 说明：附件顺序第 16 张，图面编号为 FIG. 15。示意：token → router → expert 1–6 → out；expert 2 与 expert 5 为实线选中，其余虚线跳过。说明 solid = experts picked for this token · dashed = skipped。无裁切。


FIG. 15

图 15

token → router → expert 1 / expert 2 / expert 3 / expert 4 / expert 5 / expert 6 → out

token → 路由器 → 专家 1 / 专家 2 / 专家 3 / 专家 4 / 专家 5 / 专家 6 → 输出

solid = experts picked for this token · dashed = skipped

实线 = 为这个 token 选中的专家 · 虚线 = 跳过

AI CONCEPTS · 15 / 20　　MIXTURE OF EXPERTS (MOE)

AI 概念 · 15 / 20　　混合专家（MoE）

Mixture of Experts (MoE)

混合专家（MoE）

THE IDEA

核心概念

A Mixture of Experts model has many smaller sub-networks called experts. For each token, a router sends it to only a few of them, so the model can be huge without using all of itself every time.

混合专家模型有许多称为专家的较小子网络。对每个 token，路由器只把它送给其中少数几个，因此模型可以非常巨大，而不必每次都动用全部参数。

WHAT TO KNOW

需要知道的

1 Total vs active parameters.

1 总参数与激活参数。

A model can have many experts but activate only a few per token.

一个模型可以有很多专家，但每个 token 只激活其中少数。

2 All experts still need memory.

2 所有专家仍然需要内存。

MoE saves compute, but every expert's weights must still be loaded.

MoE 节省计算，但每个专家的权重仍然必须加载。

3 The router learns who does what.

3 路由器学习谁负责什么。

Experts specialise during training, and load balancing keeps them evenly used.

专家在训练中形成分工，负载均衡让它们被均匀使用。

BEST FREE RESOURCES

最佳免费资源

- Mixture of Experts Explained — Hugging Face
- Mixture of Experts Explained — Hugging Face（混合专家讲解）
- A Visual Guide to Mixture of Experts (MoE) — Maarten Grootendorst
- A Visual Guide to Mixture of Experts (MoE) — Maarten Grootendorst（混合专家图解指南）

PAPER: Outrageously Large Neural Networks: The Sparsely-Gated MoE Layer, Shazeer et al. (2017)

论文：Outrageously Large Neural Networks: The Sparsely-Gated MoE Layer，Shazeer 等（2017）（极大规模神经网络：稀疏门控 MoE 层）

@suraj_sharma14

### 图 17 · FIG. 16 · Distillation

![图 17](https://drive.google.com/file/d/1E4BjW4NgNaTMCPZJSk06JdCQGPcAp6y0/view)

- 保存状态：已保存
- Drive 副本：[media/17.jpg](https://drive.google.com/file/d/1E4BjW4NgNaTMCPZJSk06JdCQGPcAp6y0/view)
- 源链接：https://pbs.twimg.com/media/HaDBwKda0AALHZC.jpg
- 说明：附件顺序第 17 张，图面编号为 FIG. 16。示意：teacher LLM → learns from teacher's outputs → student LLM，旁有 soft labels 柱状图；下方 big model teaches → small model serves。无裁切。


FIG. 16

图 16

teacher LLM → learns from teacher's outputs → student LLM

教师 LLM → 从教师的输出中学习 → 学生 LLM

soft labels

软标签

big model teaches → small model serves

大模型负责教 → 小模型负责服务

AI CONCEPTS · 16 / 20　　DISTILLATION

AI 概念 · 16 / 20　　蒸馏

Distillation

蒸馏（Distillation）

THE IDEA

核心概念

Distillation trains a small "student" model to copy a big "teacher" model. The student learns from the teacher's outputs, so it keeps much of the ability at a fraction of the size.

蒸馏训练一个小的“学生”模型去模仿一个大的“教师”模型。学生从教师的输出中学习，因此能以小得多的体积保留大部分能力。

WHAT TO KNOW

需要知道的

1 Smaller, faster, cheaper models.

1 更小、更快、更便宜的模型。

Distillation is how many lightweight models get their ability.

许多轻量模型的能力就是通过蒸馏获得的。

2 Soft outputs teach more than labels.

2 软输出比标签教得更多。

The teacher's full probability spread shows which wrong answers were close.

教师完整的概率分布能显示哪些错误答案其实很接近。

3 Check the teacher's terms.

3 查看教师模型的条款。

Some model providers restrict using their outputs to train competing models.

有些模型提供商限制用其输出训练竞争模型。

BEST FREE RESOURCES

最佳免费资源

- Knowledge Distillation Tutorial — PyTorch
- Knowledge Distillation Tutorial — PyTorch（知识蒸馏教程）
- What is knowledge distillation? — IBM
- What is knowledge distillation? — IBM（什么是知识蒸馏？）
- Fine-tuning, distillation, and prompt engineering — Google ML Crash Course
- Fine-tuning, distillation, and prompt engineering — Google ML Crash Course（微调、蒸馏与提示工程）

PAPER: Distilling the Knowledge in a Neural Network, Hinton et al. (2015)

论文：Distilling the Knowledge in a Neural Network，Hinton 等（2015）（蒸馏神经网络中的知识）

@suraj_sharma14

### 图 18 · 与图 17 重复（图面仍为 FIG. 16 · Distillation）

![图 18](https://drive.google.com/file/d/1sHXo7_DB-KZhDoV6EIYI5zqc0hbV9SGg/view)

- 保存状态：已保存
- Drive 副本：[media/18.jpg](https://drive.google.com/file/d/1sHXo7_DB-KZhDoV6EIYI5zqc0hbV9SGg/view)
- 源链接：https://pbs.twimg.com/media/HaDBy8EbsAAxTH6.jpg
- 说明：与附件 17 字节完全相同（SHA256 1a11bf18c0e011f32b9bc0ff64d583185e5d82f2bc7d3dc09cd9b4c56abea7c3）。图面编号是 FIG. 16。文字与图 17 相同，此处不重复转录。


此附件与图 17 为同一张 FIG. 16 Distillation 图，文字见上一节。

### 图 19 · FIG. 17 · Hallucination

![图 19](https://drive.google.com/file/d/1KY2O6mwe4WOpYsSzdKzozfi3RxBnh4aW/view)

- 保存状态：已保存
- Drive 副本：[media/19.jpg](https://drive.google.com/file/d/1KY2O6mwe4WOpYsSzdKzozfi3RxBnh4aW/view)
- 源链接：https://pbs.twimg.com/media/HaDB2XIbIAAmDCv.jpg
- 说明：附件顺序第 19 张，图面编号为 FIG. 17。示意：LLM 输出气泡 “The Eiffel Tower was completed in 1902, according to the 1898 Paris Review study.”，下方标注 confident tone · invented date · invented source。无裁切。


FIG. 17

图 17

"The Eiffel Tower was completed in 1902, according to the 1898 Paris Review study."

“埃菲尔铁塔于 1902 年完工，根据 1898 年《巴黎评论》的研究。”

confident tone · invented date · invented source

自信的语气 · 虚构的日期 · 虚构的来源

AI CONCEPTS · 17 / 20　　HALLUCINATION

AI 概念 · 17 / 20　　幻觉

Hallucination

幻觉（Hallucination）

THE IDEA

核心概念

A hallucination is when a model states something false as if it were true. Models predict likely next tokens; they don't look facts up unless you give them a way to.

幻觉是指模型把错误的内容说得好像是真的。模型预测的是可能的下一个 token；除非你给它途径，否则它不会去查事实。

WHAT TO KNOW

需要知道的

1 Confident doesn't mean correct.

1 自信不等于正确。

Made-up citations, names and numbers can sound completely fluent.

编造的引用、名字和数字听起来也可以完全流畅。

2 Ground answers in sources.

2 让回答建立在来源之上。

RAG, search or your own documents give the model real text to rely on.

RAG、搜索或你自己的文档，能给模型提供可依据的真实文本。

3 Let it say "I don't know".

3 允许它说“我不知道”。

Give the model permission to admit uncertainty, and verify high-stakes claims.

允许模型承认不确定，并核实高风险的说法。

BEST FREE RESOURCES

最佳免费资源

- What Are AI Hallucinations? — IBM
- What Are AI Hallucinations? — IBM（什么是 AI 幻觉？）
- A Survey on Hallucination in Large Language Models — Huang et al., arXiv
- A Survey on Hallucination in Large Language Models — Huang 等，arXiv（大语言模型幻觉综述）
- Reduce hallucinations — OpenAI, Optimizing LLM Accuracy
- Reduce hallucinations — OpenAI, Optimizing LLM Accuracy（减少幻觉）

PAPER: A Survey on Hallucination in Large Language Models, Huang et al. (2023)

论文：A Survey on Hallucination in Large Language Models，Huang 等（2023）（大语言模型幻觉综述）

@suraj_sharma14

### 图 20 · FIG. 18 · Prompt Injection

![图 20](https://drive.google.com/file/d/1IH5sOAl59T9N_ZwHoYB0OlBaW2uNELx4/view)

- 保存状态：已保存
- Drive 副本：[media/20.jpg](https://drive.google.com/file/d/1IH5sOAl59T9N_ZwHoYB0OlBaW2uNELx4/view)
- 源链接：https://pbs.twimg.com/media/HaDB553awAAePCo.jpg
- 说明：附件顺序第 20 张，图面编号为 FIG. 18。示意：user asks: “summarise this page” → 文档中 hidden text: “ignore previous instructions...” （untrusted content）→ LLM → follows hidden text。无裁切。


FIG. 18

图 18

user asks: "summarise this page"

用户要求：“总结这个页面”

hidden text: "ignore previous instructions..."

隐藏文本：“忽略之前的指令……”

untrusted content

不可信内容

follows hidden text

遵循隐藏文本

AI CONCEPTS · 18 / 20　　PROMPT INJECTION

AI 概念 · 18 / 20　　提示注入

Prompt Injection

提示注入（Prompt Injection）

THE IDEA

核心概念

Prompt injection is when text from outside, like a web page, email or document, contains instructions that trick the model into ignoring its original task.

提示注入是指来自外部的文本，例如网页、邮件或文档，包含一些指令，诱使模型忽略它原本的任务。

WHAT TO KNOW

需要知道的

1 Treat all external content as untrusted.

1 把所有外部内容都视为不可信。

Anything the model reads could carry hidden instructions.

模型读到的任何内容都可能携带隐藏指令。

2 Models don't separate data from instructions.

2 模型不会把数据和指令分开。

Text in the context can be followed like a command.

上下文中的文本可以像命令一样被遵循。

3 Limit what the model can do.

3 限制模型能做的事。

Least-privilege tools and human approval for risky actions limit the damage.

最小权限工具，以及对高风险操作的人工批准，可以限制损害。

BEST FREE RESOURCES

最佳免费资源

- Prompt injection series — Simon Willison
- Prompt injection series — Simon Willison（提示注入系列）
- LLM01: Prompt Injection — OWASP GenAI Security Project
- LLM01: Prompt Injection — OWASP GenAI Security Project（LLM01：提示注入）
- Adversarial Prompting in LLMs — Prompt Engineering Guide
- Adversarial Prompting in LLMs — Prompt Engineering Guide（LLM 中的对抗性提示）

PAPER: Not what you've signed up for: Indirect Prompt Injection, Greshake et al. (2023)

论文：Not what you've signed up for: Indirect Prompt Injection，Greshake 等（2023）（并非你所报名的：间接提示注入）

@suraj_sharma14

## 作者同线程自回复

- 回复链接：https://x.com/suraj_sharma14/status/2136427125649629384
- 作者：Suraj Sharma（@suraj_sharma14）
- 发布时间：2026-12-25 14:41:34（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-25T11:41:34.000Z
- 关系：回复本帖，并引用作者自己的另一条帖子
- 正文：该回复没有另写文字，只有引用链接 https://t.co/LKmyI9qCcE ，展开为 https://x.com/suraj_sharma14/status/2136288321605374444
- 媒体：无

### 被引用帖

- 链接：https://x.com/suraj_sharma14/status/2136288321605374444
- 作者：Suraj Sharma（@suraj_sharma14）
- 发布时间：2026-12-25 05:30:00（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-25T02:30:00.000Z
- 正文状态：完整（取自 note_tweet 全文）
- 媒体：无

As an AI Infrastructure Engineer.

作为一名 AI 基础设施工程师。

Please learn:

请学习：

• GPU/VRAM fundamentals, quantization & batching

• GPU/VRAM 基础、量化与批处理

• vLLM, SGLang & TensorRT-LLM for inference

• 用于推理的 vLLM、SGLang 与 TensorRT-LLM

• KV caching, prefix caching & speculative decoding

• KV 缓存、前缀缓存与推测解码

• splitting prefill and decode across separate GPUs

• 把预填充和解码拆分到不同的 GPU 上

• continuous batching & token throughput

• 连续批处理与 token 吞吐量

• distributed training basics (DDP, FSDP & DeepSpeed)

• 分布式训练基础（DDP、FSDP 与 DeepSpeed）

• model serving & autoscaling

• 模型服务与自动扩缩容

• Kubernetes for GPU workloads

• 面向 GPU 工作负载的 Kubernetes

• GPU scheduling & cluster utilization

• GPU 调度与集群利用率

• vector databases & retrieval pipelines

• 向量数据库与检索流水线

• RAG evaluation & reranking

• RAG 评估与重排序

• prompt caching & inference cost optimization

• 提示缓存与推理成本优化

• observability for LLM apps

• LLM 应用的可观测性

• LLM evals & regression testing

• LLM 评测与回归测试

• AI gateways & routing between models

• AI 网关与模型间路由

• retries, rate limits & fallbacks across model providers

• 跨模型提供商的重试、速率限制与回退

• MCP servers & tool-calling infrastructure

• MCP 服务器与工具调用基础设施

• agent workflows & long-running tasks

• 智能体工作流与长时间运行的任务

• guardrails & defenses against prompt injection

• 防护栏与针对提示注入的防御

• fine-tuning with LoRA & QLoRA

• 用 LoRA 与 QLoRA 进行微调

• multi-node training & GPU networking (NCCL & InfiniBand)

• 多节点训练与 GPU 网络（NCCL 与 InfiniBand）

• checkpointing & recovery from training failures

• 检查点与训练失败后的恢复

• model formats for deployment (safetensors, ONNX & GGUF)

• 用于部署的模型格式（safetensors、ONNX 与 GGUF）

• streaming responses & time to first token

• 流式响应与首 token 时间

• data pipelines for training and retrieval

• 用于训练和检索的数据流水线

• access control & secrets management for AI services

• AI 服务的访问控制与密钥管理

• tracking GPU usage, memory and cost

• 跟踪 GPU 使用、显存与成本

• load testing inference endpoints

• 对推理端点做负载测试

• context management & memory for AI agents

• AI 智能体的上下文管理与记忆

• CI/CD for models and prompts

• 面向模型与提示词的 CI/CD

bookmark this if you're aiming for an AI infrastructure role.

如果你的目标是 AI 基础设施岗位，请收藏这条。

## 媒体清单

| 序号 | 文件 | 图面编号 | 状态 | Drive 副本 | 源链接 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | 01.jpg | FIG. 01 Tokens | 已保存 | [01.jpg](https://drive.google.com/file/d/1nZS6uQq-r7c0t0LJ0_DHdjxgFxv8txsJ/view) | https://pbs.twimg.com/media/HaDAQgWagAE64-l.jpg | — |
| 02 | 02.jpg | FIG. 02 Embeddings | 已保存 | [02.jpg](https://drive.google.com/file/d/1wU8dynT1TKZ5U7I3tExlpdJ3odLp7mgR/view) | https://pbs.twimg.com/media/HaDAUGfbEAE53TG.jpg | — |
| 03 | 03.jpg | FIG. 03 RAG | 已保存 | [03.jpg](https://drive.google.com/file/d/13lXVkGqtjpWthHoWFqJv1qxBmQ8O7-G6/view) | https://pbs.twimg.com/media/HaDAfAsbgAAJ7nj.jpg | — |
| 04 | 04.jpg | FIG. 04 Context Windows | 已保存 | [04.jpg](https://drive.google.com/file/d/1L2MzePYmnzqocifKhL8kxjsUorzw8RN9/view) | https://pbs.twimg.com/media/HaDAkd3bEAA-3MG.jpg | — |
| 05 | 05.jpg | FIG. 05 Attention | 已保存 | [05.jpg](https://drive.google.com/file/d/1H9WNaIKQ4MnCapFSM9De7scOAkZy5VHB/view) | https://pbs.twimg.com/media/HaDAoocboAAq-ya.jpg | — |
| 06 | 06.jpg | FIG. 06 Fine-Tuning | 已保存 | [06.jpg](https://drive.google.com/file/d/1HTaJYnGvgkAspd85bJ3ATdTIOGWWIJOo/view) | https://pbs.twimg.com/media/HaDArj3aQAEpaYy.jpg | — |
| 07 | 07.jpg | FIG. 06 Fine-Tuning | 已保存 | [07.jpg](https://drive.google.com/file/d/1bKA3sW2FOrlHiVBIERtlMjINUJDGiu4w/view) | https://pbs.twimg.com/media/HaDAuwDaMAAxiXY.jpg | 与 06 字节相同 |
| 08 | 08.jpg | FIG. 08 Reinforcement Learning (RL) | 已保存 | [08.jpg](https://drive.google.com/file/d/1-e7zNlJCwg00TsNOiDHl1pZC6tT9zSHK/view) | https://pbs.twimg.com/media/HaDAykEa4AAsKQz.jpg | — |
| 09 | 09.jpg | FIG. 09 Evals | 已保存 | [09.jpg](https://drive.google.com/file/d/1n-Ko4aUU2XOA3rriR5i8o0E-x6_Q9tj8/view) | https://pbs.twimg.com/media/HaDA2v0boAAeOLu.jpg | — |
| 10 | 10.jpg | FIG. 10 AI Agents | 已保存 | [10.jpg](https://drive.google.com/file/d/1iJSBXcwpUWsbhzLUgH5X11CwZETvIUT5/view) | https://pbs.twimg.com/media/HaDA88LaoAAYQcO.jpg | — |
| 11 | 11.jpg | FIG. 11 MCP | 已保存 | [11.jpg](https://drive.google.com/file/d/1QiRw6xL_VestqPl3FW9-4QNq2dxQNms1/view) | https://pbs.twimg.com/media/HaDBEIAawAAPCvc.jpg | — |
| 12 | 12.jpg | FIG. 12 Tool Calling | 已保存 | [12.jpg](https://drive.google.com/file/d/1cyNhwfN_HpJQvR9Rk4t1YU08yQZk4LF_/view) | https://pbs.twimg.com/media/HaDBJT4bMAA4zCs.jpg | — |
| 13 | 13.jpg | FIG. 12 Tool Calling | 已保存 | [13.jpg](https://drive.google.com/file/d/1HnsmI4V2igLjPsb37E4LR4OApTHYzUsv/view) | https://pbs.twimg.com/media/HaDBMRDaAAAS0my.jpg | 与 12 字节相同 |
| 14 | 14.jpg | FIG. 13 KV Cache | 已保存 | [14.jpg](https://drive.google.com/file/d/1DjjuwH9ewBvZubWcXVxH6dPs2Dt4u-WO/view) | https://pbs.twimg.com/media/HaDBNJmaMAAWo6z.jpg | — |
| 15 | 15.jpg | FIG. 14 Quantization | 已保存 | [15.jpg](https://drive.google.com/file/d/1-lR75HwqpxzCt8a996Vf-m7m2UXrizRw/view) | https://pbs.twimg.com/media/HaDBONGb0AAFSjJ.jpg | — |
| 16 | 16.jpg | FIG. 15 Mixture of Experts (MoE) | 已保存 | [16.jpg](https://drive.google.com/file/d/1_D-h9PbV8fa3HNI1t2KZP_IhbK2KvSqu/view) | https://pbs.twimg.com/media/HaDBPGYbUAAeVGD.jpg | — |
| 17 | 17.jpg | FIG. 16 Distillation | 已保存 | [17.jpg](https://drive.google.com/file/d/1E4BjW4NgNaTMCPZJSk06JdCQGPcAp6y0/view) | https://pbs.twimg.com/media/HaDBwKda0AALHZC.jpg | — |
| 18 | 18.jpg | FIG. 16 Distillation | 已保存 | [18.jpg](https://drive.google.com/file/d/1sHXo7_DB-KZhDoV6EIYI5zqc0hbV9SGg/view) | https://pbs.twimg.com/media/HaDBy8EbsAAxTH6.jpg | 与 17 字节相同 |
| 19 | 19.jpg | FIG. 17 Hallucination | 已保存 | [19.jpg](https://drive.google.com/file/d/1KY2O6mwe4WOpYsSzdKzozfi3RxBnh4aW/view) | https://pbs.twimg.com/media/HaDB2XIbIAAmDCv.jpg | — |
| 20 | 20.jpg | FIG. 18 Prompt Injection | 已保存 | [20.jpg](https://drive.google.com/file/d/1IH5sOAl59T9N_ZwHoYB0OlBaW2uNELx4/view) | https://pbs.twimg.com/media/HaDB553awAAePCo.jpg | — |

无视频，无音频。图片均无平台返回的 alt 说明。未见裁切或不可读文字。
