---
date: "2026-12-25"
slug: aitechworld195-961016
title: "8 种 RAG 架构图解"
canonicalUrl: "https://x.com/aitechworld195/status/2136153423619961016"
authorHandle: "aitechworld195"
authorName: "@aitechworld195"
sourceUrl: "https://x.com/aitechworld195"
originalFilename: "8种RAG架构图解.md"
classification: "待整理"
---

# 8 种 RAG 架构图解

原始标题 / 帖子原文：

8 RAG Architectures Visually Explained.

8 种 RAG 架构图解。

## 元信息

- 作者：Al Tech World（@aitechworld195）
- 发布时间：2026-12-24 20:33:58（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-24T17:33:58.000Z
- 原链接：https://x.com/aitechworld195/status/2136153423619961016?wN=Jx-QcgY9qn02a-BSPZo&s=09
- 规范 URL：https://x.com/aitechworld195/status/2136153423619961016
- 规范键：x:status:2136153423619961016
- 抓取时间：2026-12-25 19:15:46（Africa/Addis_Ababa，UTC+3）
- 语言：英文（配图文字为英文，下文按一行原文、一行中文翻译排列）
- 正文状态：完整。帖子文字只有一句，主体内容在 9 张配图中：1 张封面加 8 张架构图。9 张均已保存，图中文字均清晰可读，未见裁切。
- 线程：会话 ID 为 2136153423619961016。按 conversation_id 检索作者本人帖子，只有这一条，没有同线程续帖。
- 引用帖：无
- 媒体：图片 9 张，无视频，无音频
- 分类：个人 / 待整理（内容是 RAG 架构图解，虽涉及 Agentic RAG，但整体是检索架构说明，不完全属于 Agent 或生图视频）

## 帖子正文

8 RAG Architectures Visually Explained.

8 种 RAG 架构图解。

（原文末尾的图片链接 https://t.co/lWJwo2b68q 指向本帖附图。）

## 配图文字转录

### 图 01 · 封面

![图 01](https://drive.google.com/file/d/10sRhzsrIvwzbBq7JMkWyGI-cBN-yMu_s/view)

- 保存状态：已保存
- Drive 副本：[media/01.jpg](https://drive.google.com/file/d/10sRhzsrIvwzbBq7JMkWyGI-cBN-yMu_s/view)
- 源链接：https://pbs.twimg.com/media/HaUkJrbaEAA-Q4G.jpg
- 图说明：平台未返回 alt_text
- 说明：封面。目录列出 8 种架构。无裁切。


AI ENGINEERING / ARCHITECTURES / RAG

AI 工程 / 架构 / RAG

8

8

RAG Architectures

RAG 架构

How different retrieval pipelines work, when to use them, and their trade-offs.

不同检索流水线如何工作、何时使用，以及它们的取舍。

original query

原始查询

User query → Embed query → Vector search → Top-k chunks → Build prompt → LLM answer

用户查询 → 嵌入查询 → 向量检索 → Top-k 片段 → 构建提示词 → LLM 回答

ARCHITECTURE INDEX // 01-08

架构索引 // 01-08

01 Naive RAG　　05 Corrective RAG

01 朴素 RAG　　05 纠正式 RAG

02 Multi-Query RAG　　06 GraphRAG

02 多查询 RAG　　06 GraphRAG（图 RAG）

03 Hybrid Search RAG　　07 Agentic RAG

03 混合检索 RAG　　07 智能体式 RAG

04 Self-RAG　　08 Multi-Hop RAG

04 Self-RAG（自我反思 RAG）　　08 多跳 RAG

Swipe to explore all 8 →

滑动查看全部 8 种 →

### 图 02 · 01 Naive RAG

![图 02](https://drive.google.com/file/d/1w1__faUhh9wONOJCTqseMFdBjfC8E6Li/view)

- 保存状态：已保存
- Drive 副本：[media/02.jpg](https://drive.google.com/file/d/1w1__faUhh9wONOJCTqseMFdBjfC8E6Li/view)
- 源链接：https://pbs.twimg.com/media/HaUkKM9bUAAFycE.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 01 / 08，Naive RAG。无裁切。


FOUNDATIONAL RAG　　01

基础 RAG　　01

Naive RAG

朴素 RAG

Retrieve relevant document chunks and use them as context to generate an answer.

检索相关文档片段，并把它们作为上下文来生成回答。

DOCUMENT INDEXING (OFFLINE)

文档索引（离线）

Source Documents → Chunking → Embedding Model → Vector Database

源文档 → 分块 → 嵌入模型 → 向量数据库

RETRIEVAL & GENERATION (QUERY TIME)

检索与生成（查询时）

User Query → Query Embedding → Similarity Search → Top-k Chunks → Augmented Prompt → LLM → Generated Answer

用户查询 → 查询嵌入 → 相似度检索 → Top-k 片段 → 增强提示词 → LLM → 生成的回答

query vector

查询向量

top-k matches

top-k 匹配结果

original query

原始查询

WHEN TO USE

何时使用

Document Q&A, knowledge-base assistants and baseline RAG systems.

文档问答、知识库助手，以及基线 RAG 系统。

TRADE-OFF

取舍

Easy to implement, but heavily dependent on retrieval quality.

易于实现，但高度依赖检索质量。

AI ENGINEERING | 01 / 08

AI 工程 | 01 / 08

### 图 03 · 02 Multi-Query RAG

![图 03](https://drive.google.com/file/d/1FlBs78j59X_hCBE0DdFez8W_ey3q3Kyy/view)

- 保存状态：已保存
- Drive 副本：[media/03.jpg](https://drive.google.com/file/d/1FlBs78j59X_hCBE0DdFez8W_ey3q3Kyy/view)
- 源链接：https://pbs.twimg.com/media/HaUkKqMacAAgz8L.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 02 / 08，Multi-Query RAG。无裁切。


QUERY OPTIMIZATION　　02

查询优化　　02

Multi-Query RAG

多查询 RAG

Generate multiple query variations to retrieve a broader set of relevant information.

生成多个查询变体，以检索更广泛的相关信息。

Original Query

原始查询

How can I reduce LLM inference costs?

我怎样才能降低 LLM 推理成本？

LLM Query Generation

LLM 查询生成

LLM inference cost optimization — Query 1

LLM 推理成本优化 — 查询 1

Efficient LLM serving techniques — Query 2

高效的 LLM 服务技术 — 查询 2

Reducing GPU costs for LLM deployment — Query 3

降低 LLM 部署的 GPU 成本 — 查询 3

Shared Vector Database

共享向量数据库

Retrieved Chunks 1：A　B　C

检索到的片段 1：A　B　C

Retrieved Chunks 2：B　D　E

检索到的片段 2：B　D　E

Retrieved Chunks 3：C　E　F

检索到的片段 3：C　E　F

Merge & Deduplicate

合并并去重

Unique Chunks

唯一片段

A, B, C, D, E, F

A, B, C, D, E, F

Augmented Prompt

增强提示词

Original Query + Unique Chunks

原始查询 + 唯一片段

LLM

LLM

Generated Answer

生成的回答

WHEN TO USE

何时使用

Complex or ambiguous queries where a single search may miss relevant information.

复杂或含糊的查询，单次检索可能漏掉相关信息。

TRADE-OFF

取舍

Can improve retrieval coverage at the cost of additional query-generation and retrieval overhead.

可以提升检索覆盖面，但代价是额外的查询生成和检索开销。

AI ENGINEERING | 02 / 08

AI 工程 | 02 / 08

### 图 04 · 03 Hybrid Search RAG

![图 04](https://drive.google.com/file/d/1texibsH06b_yAn4DB3Fcz3sh0ZGaA9pS/view)

- 保存状态：已保存
- Drive 副本：[media/04.jpg](https://drive.google.com/file/d/1texibsH06b_yAn4DB3Fcz3sh0ZGaA9pS/view)
- 源链接：https://pbs.twimg.com/media/HaUkLJcacAAtkDH.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 03 / 08，Hybrid Search RAG。无裁切。


RETRIEVAL OPTIMIZATION　　03

检索优化　　03

Hybrid Search RAG

混合检索 RAG

Combine semantic and keyword search to retrieve context based on meaning and terminology.

结合语义检索和关键词检索，按含义和术语来检索上下文。

User Query

用户查询

How do I fix an HTTP 429 error?

我该如何修复 HTTP 429 错误？

SEMANTIC SEARCH

语义检索

Query Embedding → Vector Index → Semantically Relevant Chunks

查询嵌入 → 向量索引 → 语义相关片段

API rate limiting

API 速率限制

Exponential backoff

指数退避

Request throttling

请求限流

KEYWORD SEARCH

关键词检索

BM25 Search → Inverted Index → Lexically Relevant Chunks

BM25 检索 → 倒排索引 → 词面相关片段

HTTP 429

HTTP 429

Too Many Requests

请求过多

Retry-After header

Retry-After 响应头

Rank Fusion (e.g., RRF)

排序融合（例如 RRF）

Top-k Ranked Chunks

Top-k 排序片段

#1　#2　#3

#1　#2　#3

Augmented Prompt

增强提示词

Original Query + Top-k Chunks

原始查询 + Top-k 片段

LLM

LLM

Generated Answer

生成的回答

WHEN TO USE

何时使用

Technical documentation and knowledge bases where both meaning and terminology matter.

技术文档和知识库，其中含义和术语都很重要。

TRADE-OFF

取舍

Can improve retrieval coverage, but adds ranking complexity and computational overhead.

可以提升检索覆盖面，但会增加排序复杂度和计算开销。

AI ENGINEERING | 03 / 08

AI 工程 | 03 / 08

### 图 05 · 04 Self-RAG

![图 05](https://drive.google.com/file/d/1mPDlKWNwqZT6P2xJMg4SviJPZERA2xkD/view)

- 保存状态：已保存
- Drive 副本：[media/05.jpg](https://drive.google.com/file/d/1mPDlKWNwqZT6P2xJMg4SviJPZERA2xkD/view)
- 源链接：https://pbs.twimg.com/media/HaUkLpAbIAAor0R.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 04 / 08，Self-RAG。图中反思标记为 Retrieve、IsREL、IsSUP、IsUSE。无裁切。


ADAPTIVE RETRIEVAL　　04

自适应检索　　04

Self-RAG

Self-RAG（自我反思 RAG）

Retrieve information on demand and use self-reflection to assess response quality and grounding.

按需检索信息，并用自我反思来评估回答质量和依据是否充分。

User Query

用户查询

Self-RAG Model

Self-RAG 模型

Retrieve　IsREL　IsSUP　IsUSE

Retrieve　IsREL　IsSUP　IsUSE

Retrieval Decision:

检索决策：

Is external info needed?

是否需要外部信息？

Next segment

下一段

RETRIEVAL NEEDED

需要检索

Retrieve Passages

检索段落

Assess Relevance (IsREL)

评估相关性（IsREL）

Is passage relevant?

段落是否相关？

Generate Response Segment

生成回答片段

using context

使用上下文

Assess Factual Support & Usefulness (IsSUP, IsUSE)

评估事实支持与有用性（IsSUP、IsUSE）

Supported? Useful?

有依据吗？有用吗？

YES

是

RETRIEVAL NOT NEEDED

不需要检索

Generate Response Segment Directly

直接生成回答片段

Assess Usefulness (IsUSE)

评估有用性（IsUSE）

More segments to generate?

还要生成更多片段吗？

NO

否

Final Response Synthesis

最终回答综合

Return the best sequence

返回最佳序列

Final Response

最终回答

WHEN TO USE

何时使用

Applications where retrieval needs vary and factual grounding is important.

检索需求会变化、且事实依据很重要的应用。

TRADE-OFF

取舍

Can reduce unnecessary retrieval, but the original method requires specialized model training and more complex inference.

可以减少不必要的检索，但原始方法需要专门的模型训练和更复杂的推理。

AI ENGINEERING | 04 / 08

AI 工程 | 04 / 08

### 图 06 · 05 Corrective RAG

![图 06](https://drive.google.com/file/d/1tgh-EQhi44wL5a-XBNk5Xuyb5kCLr4eH/view)

- 保存状态：已保存
- Drive 副本：[media/06.jpg](https://drive.google.com/file/d/1tgh-EQhi44wL5a-XBNk5Xuyb5kCLr4eH/view)
- 源链接：https://pbs.twimg.com/media/HaUkMHJaoAA1tL0.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 05 / 08，Corrective RAG。无裁切。


RETRIEVAL CORRECTION　　05

检索校正　　05

Corrective RAG

纠正式 RAG

Evaluate retrieved information and correct weak or unreliable context before generating an answer.

评估检索到的信息，并在生成回答之前纠正薄弱或不可靠的上下文。

User Query

用户查询

Retriever

检索器

Retrieved Documents

检索到的文档

Retrieval Evaluator

检索评估器

Scores retrieved documents for relevance

为检索到的文档的相关性打分

CORRECT

正确

Refine Retrieved Knowledge

精炼检索到的知识

(filter / extract relevant content)

（过滤 / 提取相关内容）

AMBIGUOUS

不确定

Refine Knowledge + Web Search Supplement

精炼知识 + 网络搜索补充

INCORRECT

错误

Discard & Web Search Alternative

丢弃并改用网络搜索

Refined Knowledge Context

精炼后的知识上下文

Augmented Prompt

增强提示词

(Original Query + Refined Context)

（原始查询 + 精炼后的上下文）

LLM

LLM

Generated Answer

生成的回答

WHEN TO USE

何时使用

Knowledge bases with inconsistent retrieval quality or incomplete information.

检索质量不稳定或信息不完整的知识库。

TRADE-OFF

取舍

Can improve robustness but introduces evaluation overhead and potential external search latency.

可以提升稳健性，但会引入评估开销，以及潜在的外部搜索延迟。

AI ENGINEERING | 05 / 08

AI 工程 | 05 / 08

### 图 07 · 06 GraphRAG

![图 07](https://drive.google.com/file/d/1IKtppQZki_sInrPitSHMfmpHcOmXAGUN/view)

- 保存状态：已保存
- Drive 副本：[media/07.jpg](https://drive.google.com/file/d/1IKtppQZki_sInrPitSHMfmpHcOmXAGUN/view)
- 源链接：https://pbs.twimg.com/media/HaUkMlyaIAI2D5a.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 06 / 08，GraphRAG。知识图谱可见标签：Company A、Company B、Research Team、Product X、Market Y、Competitor Z，以及关系 acquires、has team、develops、maintains。无裁切。


GRAPH-BASED RETRIEVAL　　06

基于图的检索　　06

GraphRAG

GraphRAG（图 RAG）

Retrieve information through connected entities and relationships within a knowledge graph.

通过知识图谱中相互连接的实体和关系来检索信息。

GRAPH INDEXING

图索引

Source Documents → Extract Entities & Relations → Knowledge Graph Construction

源文档 → 抽取实体与关系 → 构建知识图谱

Company A — acquires → Company B

Company A — 收购 → Company B

Company B — has team → Research Team

Company B — 拥有团队 → Research Team

Research Team — maintains → Product X

Research Team — 维护 → Product X

Company B — develops → Product X

Company B — 开发 → Product X

Company B —（无关系文字的边）→ Market Y

Company B —（无关系文字的边）→ Market Y

Competitor Z

Competitor Z

（转录说明：左侧另有两个灰色节点，图上没有写出名称。Company A 有一条浅色边连向其中一个灰色节点，该灰色节点再连向 Competitor Z。这些浅色边上没有关系文字。）

ENTITY-BASED RETRIEVAL

基于实体的检索

User Query

用户查询

Which product does the research team at the company acquired by Company A maintain?

被 Company A 收购的那家公司的研究团队维护的是哪个产品？

Identify Relevant Entities

识别相关实体

(Company A)

（Company A）

Graph Traversal & Neighborhood Retrieval

图遍历与邻域检索

Retrieve Connected Nodes & Supporting Evidence

检索相连节点与支持证据

Augmented Prompt

增强提示词

(Original Query + Retrieved Graph Substructure / Facts)

（原始查询 + 检索到的图子结构 / 事实）

LLM

LLM

Generated Answer

生成的回答

Product X (developed by Company B, maintained by Research Team)

Product X（由 Company B 开发，由 Research Team 维护）

WHEN TO USE

何时使用

Relationship-heavy datasets, interconnected knowledge and complex information discovery.

关系密集的数据集、相互关联的知识，以及复杂的信息发现。

TRADE-OFF

取舍

Graph construction and maintenance add indexing cost and complexity.

图的构建和维护会增加索引成本和复杂度。

AI ENGINEERING | 06 / 08

AI 工程 | 06 / 08

### 图 08 · 07 Agentic RAG

![图 08](https://drive.google.com/file/d/16cVzA3FbW4IirSxsoFH5SRZoDWsCkuub/view)

- 保存状态：已保存
- Drive 副本：[media/08.jpg](https://drive.google.com/file/d/16cVzA3FbW4IirSxsoFH5SRZoDWsCkuub/view)
- 源链接：https://pbs.twimg.com/media/HaUkNIFbkAA3wkX.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 07 / 08，Agentic RAG。无裁切。


AGENT-DRIVEN RETRIEVAL　　07

智能体驱动的检索　　07

Agentic RAG

智能体式 RAG

Use an agent to plan retrieval, select tools and gather additional evidence when needed.

用智能体规划检索、选择工具，并在需要时收集更多证据。

User Query

用户查询

Retrieval Agent

检索智能体

Planner / Tool Selector

规划器 / 工具选择器

Select one or more tools

选择一个或多个工具

Vector Search — Tool 1

向量检索 — 工具 1

Keyword Search — Tool 2

关键词检索 — 工具 2

SQL Database — Tool 3

SQL 数据库 — 工具 3

Web Search — Tool 4

网络搜索 — 工具 4

Return Results / Evidence

返回结果 / 证据

Evaluate Evidence:

评估证据：

Is information sufficient?

信息是否足够？

YES

是

NO

否

Refine Plan / Select Another Tool

完善计划 / 选择另一个工具

Augmented Context & Evidence

增强后的上下文与证据

LLM Synthesis

LLM 综合

Final Answer

最终回答

WHEN TO USE

何时使用

Complex research tasks and applications involving multiple information sources.

复杂的研究任务，以及涉及多个信息来源的应用。

TRADE-OFF

取舍

Greater flexibility, but potentially higher latency, cost and orchestration complexity.

灵活性更高，但延迟、成本和编排复杂度可能更高。

AI ENGINEERING | 07 / 08

AI 工程 | 07 / 08

### 图 09 · 08 Multi-Hop RAG

![图 09](https://drive.google.com/file/d/12BwvDvVxTQdwTSqmEjX8gkFDm4PpZSQO/view)

- 保存状态：已保存
- Drive 副本：[media/09.jpg](https://drive.google.com/file/d/12BwvDvVxTQdwTSqmEjX8gkFDm4PpZSQO/view)
- 源链接：https://pbs.twimg.com/media/HaUkNpPbgAASIZ0.jpg
- 图说明：平台未返回 alt_text
- 说明：架构 08 / 08，Multi-Hop RAG。无裁切。


ITERATIVE RETRIEVAL　　08

迭代检索　　08

Multi-Hop RAG

多跳 RAG

Retrieve information across multiple steps, using earlier evidence to guide subsequent searches.

分多步检索信息，用先前的证据指导后续搜索。

User Query

用户查询

What is the capital of the country where Python was created?

Python 被创造出来的那个国家的首都是哪里？

RETRIEVAL HOP 1

检索第 1 跳

Search Query 1

搜索查询 1

Where was Python created?

Python 是在哪里被创造的？

Retrieve Fact 1

检索事实 1

Vector DB / Knowledge base search

向量数据库 / 知识库检索

Evidence 1:

证据 1：

The Netherlands

荷兰

RETRIEVAL HOP 2 (Informed by Hop 1)

检索第 2 跳（由第 1 跳提供信息）

Search Query 2

搜索查询 2

What is the capital of the Netherlands?

荷兰的首都是哪里？

Retrieve Fact 2

检索事实 2

Vector DB / Knowledge base search

向量数据库 / 知识库检索

Evidence 2:

证据 2：

Amsterdam

阿姆斯特丹

Combined Evidence & Context

合并后的证据与上下文

Evidence 1: The Netherlands + Evidence 2: Amsterdam

证据 1：荷兰 + 证据 2：阿姆斯特丹

Augmented Prompt

增强提示词

Original Query + Combined Evidence

原始查询 + 合并后的证据

LLM

LLM

Final Answer:

最终回答：

Amsterdam

阿姆斯特丹

WHEN TO USE

何时使用

Questions requiring connections between facts across multiple documents or sources.

需要把多个文档或来源中的事实联系起来的问题。

TRADE-OFF

取舍

Supports complex information discovery, but errors in earlier retrieval steps can propagate.

支持复杂的信息发现，但较早检索步骤中的错误可能会传播下去。

AI ENGINEERING | 08 / 08

AI 工程 | 08 / 08

## 媒体清单

| 序号 | 文件 | 内容 | 状态 | Drive 副本 | 源链接 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | 01.jpg | 封面：8 RAG Architectures | 已保存 | [01.jpg](https://drive.google.com/file/d/10sRhzsrIvwzbBq7JMkWyGI-cBN-yMu_s/view) | https://pbs.twimg.com/media/HaUkJrbaEAA-Q4G.jpg | — |
| 02 | 02.jpg | 01 Naive RAG | 已保存 | [02.jpg](https://drive.google.com/file/d/1w1__faUhh9wONOJCTqseMFdBjfC8E6Li/view) | https://pbs.twimg.com/media/HaUkKM9bUAAFycE.jpg | — |
| 03 | 03.jpg | 02 Multi-Query RAG | 已保存 | [03.jpg](https://drive.google.com/file/d/1FlBs78j59X_hCBE0DdFez8W_ey3q3Kyy/view) | https://pbs.twimg.com/media/HaUkKqMacAAgz8L.jpg | — |
| 04 | 04.jpg | 03 Hybrid Search RAG | 已保存 | [04.jpg](https://drive.google.com/file/d/1texibsH06b_yAn4DB3Fcz3sh0ZGaA9pS/view) | https://pbs.twimg.com/media/HaUkLJcacAAtkDH.jpg | — |
| 05 | 05.jpg | 04 Self-RAG | 已保存 | [05.jpg](https://drive.google.com/file/d/1mPDlKWNwqZT6P2xJMg4SviJPZERA2xkD/view) | https://pbs.twimg.com/media/HaUkLpAbIAAor0R.jpg | — |
| 06 | 06.jpg | 05 Corrective RAG | 已保存 | [06.jpg](https://drive.google.com/file/d/1tgh-EQhi44wL5a-XBNk5Xuyb5kCLr4eH/view) | https://pbs.twimg.com/media/HaUkMHJaoAA1tL0.jpg | — |
| 07 | 07.jpg | 06 GraphRAG | 已保存 | [07.jpg](https://drive.google.com/file/d/1IKtppQZki_sInrPitSHMfmpHcOmXAGUN/view) | https://pbs.twimg.com/media/HaUkMlyaIAI2D5a.jpg | — |
| 08 | 08.jpg | 07 Agentic RAG | 已保存 | [08.jpg](https://drive.google.com/file/d/16cVzA3FbW4IirSxsoFH5SRZoDWsCkuub/view) | https://pbs.twimg.com/media/HaUkNIFbkAA3wkX.jpg | — |
| 09 | 09.jpg | 08 Multi-Hop RAG | 已保存 | [09.jpg](https://drive.google.com/file/d/12BwvDvVxTQdwTSqmEjX8gkFDm4PpZSQO/view) | https://pbs.twimg.com/media/HaUkNpPbgAASIZ0.jpg | — |

无视频，无音频。图片均无平台返回的 alt 说明。
