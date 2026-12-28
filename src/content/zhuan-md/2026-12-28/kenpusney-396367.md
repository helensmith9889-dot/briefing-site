---
date: "2026-12-28"
slug: kenpusney-396367
title: "防止 Vibe Coding 代码腐化：把历史经验沉淀成持续演进的规则集"
canonicalUrl: "https://x.com/kenpusney/status/2137446691565396367"
authorHandle: "kenpusney"
authorName: "@kenpusney"
sourceUrl: "https://x.com/kenpusney"
originalFilename: "防止VibeCoding代码腐化把历史经验沉淀成持续演进的规则集.md"
classification: "Agent"
---

# 防止 Vibe Coding 代码腐化：把历史经验沉淀成持续演进的规则集

> 中文文件名：防止VibeCoding代码腐化把历史经验沉淀成持续演进的规则集.md
> 原始标题：防止 Vibe Coding 代码腐化 —— 把历史经验沉淀成持续演进的规则集

## 元信息

- 作者：Kimmy（@kenpusney）
- 作者简介：

  一切问题的根源在于路径依赖。Path dependency is the root of all evil.

  prev. @thoughtworks & @CloudKitchens

  曾任 @thoughtworks 与 @CloudKitchens

- 原始标题：防止 Vibe Coding 代码腐化 —— 把历史经验沉淀成持续演进的规则集
- 帖子文字：

  Histories make agents wise.

  历史让智能体变得明智。

- 发布时间：2026-12-28 10:12:57（Africa/Addis_Ababa，UTC+3）；原始时间 2026-12-28T07:12:57.000Z
- 原链接：https://x.com/kenpusney/status/2137446691565396367?9W=pylMm1R1Um6BIrW-gbQ&s=09
- 规范 URL：https://x.com/kenpusney/status/2137446691565396367
- 规范键：x:status:2137446691565396367
- 帖子类型：X Article（文章 ID 2137441131449421824，https://x.com/i/article/2137441131449421824）。帖子本身只有一句英文加文章链接，主体内容是文章全文。
- 抓取时间：2026-12-28 18:43（Africa/Addis_Ababa，UTC+3）
- 抓取方式：内置公开 X 读取工具 get_posts_by_id 按 ID 取 article 字段（标题、plain_text、代码块、封面与正文图片）；search_posts_all 按 conversation_id 查同会话回复。文章块结构（标题层级、列表、加粗、图片与代码块位置）参照公开镜像 api.fxtwitter.com 返回的同一文章内容块。图片从 pbs.twimg.com 公开原图下载。
- 正文状态：完整。文章全文按 X 接口 article.plain_text 收录，未截断；4 个代码块按接口原文收录。首次读取时接口在“老仓库——刚一上规则”处把第二个破折号返回为 3 个乱码占位符（U+FFFD），再次读取同一接口时该处为正常的“——”，本文采用正常版本。另：公开镜像 api.fxtwitter.com 在“元规则”一节有一句与 X 接口不同（镜像作“把这类规则当协作式的契约，而不是最终裁判”，X 接口作“把这类规则当成绊马索（Tripwire），而不是终审法官”），本文以 X 接口原文为准。
- 语言：文章正文为中文，不重复翻译；帖子英文文字、英文代码块及图内英文按“一行原文 + 一行中文翻译”排列。
- 引用帖：无
- 回复对象：无（本帖不是回复）
- 作者同会话自回复：无。同会话检索共 2 条：本帖与 1 条其他账号回复（附于文末）。
- 媒体状态：图片 4 张（封面 1 张、正文配图 3 张），全部已保存到本条目 media/。无视频，无音频。接口未返回 alt 文本。
- 互动（抓取时）：回复 1，转发 4，引用 0，点赞 28，收藏 30，浏览 1651

## 帖子正文

Histories make agents wise.

历史让智能体变得明智。

文章链接：https://x.com/i/article/2137441131449421824

封面图（已保存）：[01-cover.jpg](https://drive.google.com/file/d/1PJO4LWcyYnJqPbY4UzknF6SXcywgN9aU/view)　源：https://pbs.twimg.com/media/Ham8C0HbIAEjcgd.jpg

![封面图](https://drive.google.com/file/d/1PJO4LWcyYnJqPbY4UzknF6SXcywgN9aU/view)

封面为插画，无图内文字。

## 文章全文

# 防止 Vibe Coding 代码腐化 —— 把历史经验沉淀成持续演进的规则集

AI 写代码普及以后，软件工程里最让人头疼的矛盾其实已经换了一副面孔——过去大家焦虑的是“写得太慢”，现在真正要命的是“腐化得太快”。

这倒不是模型蠢，恰恰是因为它太聪明、太务实了。Coding Agent 接手一个任务，它的第一目标永远是用阻力最小的路径把眼前这关混过去：遇到跨模块依赖报错，顺手加个条件编译或者把私有成员改成公开；遇到 lint 告警，随手贴一行局部 allow 或 ignore；需要复用两个平行模块里的逻辑，懒得抽公共层，直接跨过去 import 一把完事。测试全绿，PR 合并，需求按时交付——但架构边界就在这一次次“先跑通再说”里悄悄烂掉了，直到某天谁也改不动，只能停下来还一笔昂贵的重构债。

很多人第一反应是把规范写进 AGENTS.md 或者团队 Wiki。有用吗？有用，但不多。文字规范本质上是软约束，跟挂在墙上的“请勿吸烟”差不多——上下文一长、换了个会话、或者模型切了一轮，该忘的照样会忘。真正中用的办法，是把工程共识变成机器可执行的硬边界；而在现有的静态检查工具里，ast-grep 是介入成本较低、性价比相对比较高的那一个。

## 为什么是 ast-grep

你当然可以直接通过传统 linter 或者 rg 来对代码格式进行限制。不过相比较而言，传统 linter 扩展能力有限，新规则添加起来也不够灵活；而 rg 等正则引擎则又太过灵活并且没办法更好利用程序的上下文来充分简化规则结构，导致匹配模式可能写成非常复杂的一串。

而 ast-grep 的思路其实非常直接：它的底层是 **Tree-sitter**，先把源码解析成具象语法树（CST / AST），再在树结构上做匹配。

正文配图 1（已保存）：[02-photo.jpg](https://drive.google.com/file/d/1lPCUWkmSisumxi4eOt8d7E43Dv3rf_7I/view)　源：https://pbs.twimg.com/media/Ham3kR0bQAAvuvL.jpg

![正文配图 1：ast-grep 工作原理](https://drive.google.com/file/d/1lPCUWkmSisumxi4eOt8d7E43Dv3rf_7I/view)

图内文字转录：

> **ast-grep 工作原理**
>
> —— 结构化代码搜索与规则 匹配 (How ast-grep Works)
>
> 结构化代码搜索与规则匹配（ast-grep 如何工作）
>
> 源代码文本
>
> function greet() {
>   console.log('hello');
> }
>
> 输入源码文本
>
> 解析 (Parse)
>
> 解析（Parse）
>
> Tree-sitter 解析器
>
> 生成具体语法树
>
> 语法树 (CST / AST)
>
> 语法树（CST / AST）
>
> Program
>
> 程序（Program）
>
> Function (greet)
>
> 函数（greet）
>
> Block
>
> 代码块（Block）
>
> CallExpression
>
> 调用表达式（CallExpression）
>
> console.log
>
> 'hello'
>
> YAML 规则与模式
>
> id: find-console
>
> language: javascript
>
> rule:
>
>   pattern: console.log($MSG)
>
> 元变量 (Meta Variable)
>
> 元变量（Meta Variable）
>
> 树结构匹配引擎
>
> AST 节点结构比对
>
> 模式规则匹配 (Tree Matching)
>
> 模式规则匹配（Tree Matching）
>
> 高效 Rust 引擎
>
> 输出结果
>
> 精准命中 / 拦截逃生门
>
> ✓ Match: console.log('hello')
>
> ✓ 匹配：console.log('hello')
>
> Rule: find-console
>
> 规则：find-console
>
> 结构化捕获 $MSG = 'hello'

这一步转换带来的工程收益是立竿见影的。首先是抗格式扰动，无论代码怎么换行、加空格还是插行内注释，语法树里的节点关系不变，规则不会因为一次自动格式化就破防；其次是能表达树上的结构关系——除了找某个节点，还能用 has（子节点）、inside（祖先）、follows / precedes（兄弟节点）精确框定上下文，做到“只拦不该出现的依赖，不误伤合法路径”；第三是轻量且跨语言，相比给每种语言单独写编译器插件或类型检查扩展，ast-grep 不需要启动编译链，毫秒级扫完整个仓库，结合 Tree-sitter 的能力，可以同时使用不同的规则集来处理 Rust、TypeScript、Go、Python 等主流技术栈。

说白了，你可以把它当成多语言、轻量级的 ArchUnit——它不打算取代编译器和类型系统，它专门管那些“编译器觉得合法、但人一眼就能看出不对劲”的结构问题。

## 一个简单的示例

光讲方法论容易显得纸上谈兵，直接看一条真实的规则就直观了。下面是一条典型的“禁止核心层反向依赖业务层”的规则，外加它的配对自测：

```yaml
id: core-no-upward-import
language: typescript
severity: error
message: "core/ must stay independent of features/ to keep the dependency DAG unidirectional (#142)."
files:
  - "src/core/**/*.ts"
ignores:
  - "src/core/legacy-bridge.ts" # Reason: 历史过渡桥接层，待 v2 路由迁移完成后移除 (#189)
rule:
  kind: import_statement
  has:
    field: source
    regex: '["''](\.\./)+features/|["'']@/features/'
```

代码块逐行对照：

id: core-no-upward-import

id：core-no-upward-import（核心层禁止向上导入）

language: typescript

语言：typescript

severity: error

严重级别：error（错误）

message: "core/ must stay independent of features/ to keep the dependency DAG unidirectional (#142)."

提示信息：“core/ 必须保持独立于 features/，以保证依赖 DAG（有向无环图）单向（#142）。”

files:

文件：

  - "src/core/**/*.ts"

ignores:

忽略：

  - "src/core/legacy-bridge.ts" # Reason: 历史过渡桥接层，待 v2 路由迁移完成后移除 (#189)

  - "src/core/legacy-bridge.ts" # 原因：历史过渡桥接层，待 v2 路由迁移完成后移除 (#189)

rule:

规则：

  kind: import_statement

  种类：import_statement（导入语句）

  has:

  包含（has）：

    field: source

    字段：source（来源）

    regex: '["''](\.\./)+features/|["'']@/features/'

    正则：'["''](\.\./)+features/|["'']@/features/'（匹配以相对路径 ../ 或别名 @/ 指向 features/ 的导入来源）

再配一个几行的单元测试文件，把合法和非法写法钉死：

```yaml
id: core-no-upward-import
valid:
  - "import { hash } from './utils';"
invalid:
  - "import { BillingService } from '../features/billing';"
  - "import { AuthUser } from '@/features/auth';"
```

代码块逐行对照：

id: core-no-upward-import

valid:

合法（valid）：

  - "import { hash } from './utils';"

invalid:

非法（invalid）：

  - "import { BillingService } from '../features/billing';"

  - "import { AuthUser } from '@/features/auth';"

就这么点东西，没有复杂的插件脚手架，也不用啃编译器 API。扫一眼就知道这条规则在防什么、为什么放过了 legacy-bridge.ts。

## 逐步演进的规则集

引入架构 lint 时，拍脑袋定出来的规则往往既苛刻又脱离实际，运行两周误报一堆，最后大家烦了，直接把整个检查关掉——这就纯粹是在浪费时间。

真正能活下来的规则集，一定是逐步精化（Ratchet / 棘轮）出来的。按来源划分，它通常会自然沉淀成三层：

正文配图 2（已保存）：[03-photo.jpg](https://drive.google.com/file/d/1rje7xReuJHxUI_PQ6Dxrlb9dlRhX97Uy/view)　源：https://pbs.twimg.com/media/Ham3s_9boAAJjCr.jpg

![正文配图 2：规则集三层金字塔](https://drive.google.com/file/d/1rje7xReuJHxUI_PQ6Dxrlb9dlRhX97Uy/view)

图内文字转录：

> 顶层：项目专属
> Agent 防错规则
>
> 来自 refactor / fix 提交与 Review 踩坑
>
> 来自 refactor / fix（重构 / 修复）提交与 Review（评审）踩坑
>
> 中层：语言与生态惯例规则
>
> 逃生门注解 · 公开 API 契约 · 脆弱测试断言
>
> 底层：跨仓库通用架构规则
>
> 分层 DAG · 禁止平行模块互引 · 禁用全局静默
>
> 逐步精化 (Ratchet)
>
> 逐步精化（Ratchet，棘轮）
>
> 从历史中长出来

底层规则很容易跨仓库复用，只要项目有分层和模块边界，禁止下层反引上层、禁止平行模块互引这类规矩在哪儿都成立；中层规则跟语言生态绑定，用来堵住常见的 lint 绕过和脆弱写法。

但真正值钱的，其实是顶层那些带着强烈项目印记的规则——它们全部来自代码变更历史和真实上下文。哪次重构费了老大劲才把耦合拆干净、哪类低级错误 Agent 反复犯了三次，就把那次教训抽成一条确定性规则钉进仓库。规则离真实事故越近，信噪比就越高。

## 元规则 —— 保护你的规则现场

静态 lint 只能描述“不准出现什么结果”，却没法完整保留“当初为什么不这么做”的因果上下文；时间一长，这东西会不会演变成教条，逼着人和 Agent 为了过检查把代码硬扭成另一种怪形状？

这个问题确实存在，而且靠嘴上强调“要灵活”是解决不了的。我的看法是，首先要在定位上把这类规则当成绊马索（Tripwire），而不是终审法官——它的目的不是消灭一切例外，而是让人和 Agent 在打破约定前停下来显式举证；其次，在机制上把“写明原因”也纳入硬约束：

- **每条规则的 message 必须带 Why 和出处**：不能干巴巴地写“禁止 XX”，必须说明背后的原因，并挂上对应的短 commit hash 或 issue / PR 编号（比如 #142），触发报错时直接把历史上下文递到眼前。
- **例外集中记账，禁止无理由静默**：与其在业务代码里到处贴裸的忽略注释，不如把合理的模块/文件级例外收口到规则 YAML 的 ignores: 里，每一条都强制写上行内 # Reason: 说明为什么放开、什么时候回收。
- **用 YAML 元规则自检规则库**：ast-grep 本身就支持解析 YAML，完全可以写两条十几行的元规则来扫描 rules/ 目录本身——强制校验每条规则的 message 至少包含一个短 commit hash 或 #<num> 引用，每条 ignores: 必须紧跟 # Reason: 注释：

```yaml
id: ast-grep-rule-message-requires-ref
language: yaml
severity: error
message: "Rule `message:` must cite a short commit hash or `#<num>` reference explaining why it exists (#201)."
files:
  - "tools/ast-grep/rules/*.yml"
rule:
  kind: block_mapping_pair
  all:
    - has:
        field: key
        regex: '^message$'
    - has:
        field: value
        not:
          regex: '(#[0-9]+|\b[0-9a-f]{7,40}\b)'
---
id: ast-grep-ignore-requires-reason-comment
language: yaml
severity: error
message: "Every `ignores:` entry must carry an inline `# Reason:` comment (#201)."
files:
  - "tools/ast-grep/rules/*.yml"
rule:
  kind: block_sequence_item
  inside:
    kind: block_mapping_pair
    stopBy: end
    has:
      field: key
      regex: '^ignores$'
  not:
    precedes:
      kind: comment
      regex: '^#\s*Reason\b'
      stopBy:
        not:
          kind: comment
```

代码块逐行对照：

id: ast-grep-rule-message-requires-ref

id：ast-grep-rule-message-requires-ref（ast-grep 规则的 message 必须带引用）

language: yaml

语言：yaml

severity: error

严重级别：error（错误）

message: "Rule `message:` must cite a short commit hash or `#<num>` reference explaining why it exists (#201)."

提示信息：“规则的 `message:` 必须引用一个短 commit hash 或 `#<num>` 编号，说明它为何存在（#201）。”

files:

文件：

  - "tools/ast-grep/rules/*.yml"

rule:

规则：

  kind: block_mapping_pair

  种类：block_mapping_pair（块映射键值对）

  all:

  全部满足（all）：

    - has:

    - 包含（has）：

        field: key

        字段：key（键）

        regex: '^message$'

        正则：'^message$'

    - has:

    - 包含（has）：

        field: value

        字段：value（值）

        not:

        非（not）：

          regex: '(#[0-9]+|\b[0-9a-f]{7,40}\b)'

          正则：'(#[0-9]+|\b[0-9a-f]{7,40}\b)'（匹配 #<数字> 或 7 至 40 位十六进制短 hash）

---

---（YAML 文档分隔符）

id: ast-grep-ignore-requires-reason-comment

id：ast-grep-ignore-requires-reason-comment（ast-grep 忽略项必须带原因注释）

language: yaml

语言：yaml

severity: error

严重级别：error（错误）

message: "Every `ignores:` entry must carry an inline `# Reason:` comment (#201)."

提示信息：“每个 `ignores:` 条目都必须带有行内 `# Reason:` 注释（#201）。”

files:

文件：

  - "tools/ast-grep/rules/*.yml"

rule:

规则：

  kind: block_sequence_item

  种类：block_sequence_item（块序列项）

  inside:

  位于内部（inside）：

    kind: block_mapping_pair

    种类：block_mapping_pair（块映射键值对）

    stopBy: end

    停止条件：end（一直查找到末尾）

    has:

    包含（has）：

      field: key

      字段：key（键）

      regex: '^ignores$'

      正则：'^ignores$'

  not:

  非（not）：

    precedes:

    前面紧邻（precedes）：

      kind: comment

      种类：comment（注释）

      regex: '^#\s*Reason\b'

      正则：'^#\s*Reason\b'

      stopBy:

      停止条件：

        not:

        非（not）：

          kind: comment

          种类：comment（注释）

这样一来，连“为什么定这条规则、为什么开了这个口子”也被焊进了自动化检查里——真遇到合理例外，要么堂堂正正写清楚 # Reason:，要么说明这条规则本来就提炼太宽了，进一步收窄或删掉，反而避免了机械教条。

## 接入你的工作流

把 ast-grep 放进 Vibe Coding 的工作流之后，整个开发循环就不再是“写完就烂”，而是一个会自我加固的闭环：

正文配图 3（已保存）：[04-photo.jpg](https://drive.google.com/file/d/1SkIE8ZrGNwJ01zXYMSnu-hFerOeuDlmF/view)　源：https://pbs.twimg.com/media/Ham3v8Mb0AABMu3.jpg

![正文配图 3：架构棘轮闭环](https://drive.google.com/file/d/1SkIE8ZrGNwJ01zXYMSnu-hFerOeuDlmF/view)

图内文字转录：

> 1. Agent 编写或修改代码
>
> 2. 确定性门禁
>
> Git / Agent Hook + CI 必过检查
>
> 通过
>
> 3. Review / Refactor
>
> 3. Review / Refactor（评审 / 重构）
>
> 发现新的腐化或合理例外
>
> 沉淀新规则 / # Reason
>
> 沉淀新规则 / # Reason（原因）
>
> 4. 规则库与配对测试
>
> 含 YAML 元规则自检
>
> 写入棘轮约定
>
> 命中规则 · 反馈 Why
>
> 命中规则 · 反馈 Why（原因）
>
> 架构棘轮
>
> 更新门禁

最后再补充两点落地时必须清醒认识的边界。

- 第一是**强制执行层不能靠自觉**。只在文档里说“请记得运行 ast-grep scan”跟没装一样；必须把它挂进确定性的触发点——本地接入 Git Hook 或 Coding Agent 的生命周期 Hook（如编辑后校验），远端接入项目统一的 lint 命令与 CI 必过检查，同时执行 ast-grep scan 和 ast-grep test，保证规则本身和业务代码一起受检。
- 第二是**认清能力边界，别把 ast-grep 当银弹**。它是基于单文件语法树的模式匹配，强项在快速、精准、零编译依赖；一旦涉及跨文件的复杂依赖图环路检测、构建工具的动态路径别名解析（如复杂的 tsconfig paths 或 bundler alias），或者真正的类型级封装，就应该交给专门的依赖分析工具（比如 dependency-cruiser）或语言/构建系统自带的可见性隔离机制（比如拆 crate / package）。让编译器管类型与可见性，让依赖图工具管宏观拓扑，让 ast-grep 管语法层的结构边界与逃生门，各自干好自己最擅长的活，这套防线才真正稳固。

另外，对于跑了好几年的老仓库——刚一上规则，扫出来两百个存量违规，难道要停掉业务花两周全改完吗？显然不现实。

务实的做法就四个字：**冻结基线（Baseline）**。先把存量违规的文件或目录统一收口到规则的 ignores: 列表里，并标上 # Reason: legacy baseline, clean up incrementally（或者在 CI 里只对当前 PR 变更的 diff 文件执行 ast-grep scan）。核心思路是先止血、不扩创面：存量先认账，增量零容忍。以后每次日常需求或顺手重构碰到这些老文件，顺便清理掉几处，再把对应的 ignores: 删掉一行。规则集就会像棘轮一样，只进不退地把代码库往干净的方向拉。

> 上文英文片段对照：
>
> # Reason: legacy baseline, clean up incrementally
>
> # 原因：遗留基线，逐步清理

以上。

## 附：可直接复用的 4 步初始化提示词

如果想在自己的项目里快速把这套机制搭起来，直接把下面这段提示词交给具备仓库读写和终端执行能力的 Coding Agent 即可：

```
请帮我为当前项目引入 `ast-grep`，建立一套随代码演进逐步精化的架构与代码风格约束机制，防止长期开发与 AI 辅助编码带来的架构腐化。请按以下 4 步完成：

1. 设置和配置 ast-grep
   - 检查项目语言、目录结构与现有规范（文件头、格式化与 lint 约定）。
   - 初始化 `ast-grep` 配置（如 `sgconfig.yml`），建立规则目录（`rules/`）与配对测试目录（`rule-tests/`）。
   - 建立基础 YAML 元规则：要求每条规则的 `message` 必须包含原因说明与出处（短 commit hash 或 `#<num>` 引用），每条 `ignores:` 必须附带行内 `# Reason:` 注释。

2. 自动发现可复用的规则
   - 结合项目上下文、模块分层、现有文档与代码变更历史（重点关注 `refactor`、`fix` 提交和常见审查问题），提炼确定性高、零误报的机械规则。
   - 区分“可跨仓库复用的通用分层/隔离规则”与“针对本项目高频 Agent 失误的专属规则”；需要主观设计权衡的问题不强行写成静态规则。
   - 注意语法树层面的完整覆盖（分组/嵌套导入、相对路径、重导出别名、多行格式与模块级属性），为每条规则编写 `valid` / `invalid` 配对测试。
   - 运行 `ast-grep test` 和 `ast-grep scan` 验证；若存量违规较少则做最小化修复，若存量较多则通过带 `# Reason:` 的 `ignores:` 冻结基线，优先拦截增量。

3. 配置到自动化检查的工具链中
   - 将 `ast-grep scan` 和 `ast-grep test` 接入项目现有的统一 lint / check 命令（以及可选的 Git Hook / Agent Hook），确保本地和 CI 一致执行。
   - 保持最小侵入：若涉及敏感的 CI workflow 或既有自动化配置，默认不要直接修改，在总结中给出可选的接入建议即可。

4. 集成进 AGENT 规则中
   - 在项目的 Agent 规范文件（如 `AGENTS.md`）中补充简洁指引：说明规则与测试的位置、运行方式，以及“规则棘轮”原则——后续在 `refactor`、`fix` 或 Review 中发现可机械判定的边界问题或逃生门时，在同一 PR 中补充规则与配对测试；遇到合理例外时显式记录 `# Reason:` 或修订规则。
   - 最后汇总：新增了哪些规则及其出处、当前代码扫描结果（修复了什么或冻结了哪些基线）、工具链与 Agent 规范如何衔接，以及后续演进方式。
```

## 同会话其他账号回复（附注，不并入正文）

- 代码之力（@ShiningRay），2026-12-28 10:39:32（Africa/Addis_Ababa，UTC+3），回复本帖：[查看回复](https://x.com/ShiningRay/status/2137453378515112295)

  @kenpusney 支持

## 媒体汇总

| 序号 | 文件 | 内容 | 类型 | 状态 | Drive 链接 | 源链接 | 本地字节 | SHA256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | 01-cover.jpg | 文章封面（插画，无图内文字） | 图片 JPEG 2688×1512 | 已保存 | https://drive.google.com/file/d/1PJO4LWcyYnJqPbY4UzknF6SXcywgN9aU/view | https://pbs.twimg.com/media/Ham8C0HbIAEjcgd.jpg | 2799284 | e258b0739f21586e13884ae5582e128f0708a9c3df99dc961561750d6a3fee39 |
| 02 | 02-photo.jpg | 正文配图 1：ast-grep 工作原理 | 图片 JPEG 1344×756 | 已保存 | https://drive.google.com/file/d/1lPCUWkmSisumxi4eOt8d7E43Dv3rf_7I/view | https://pbs.twimg.com/media/Ham3kR0bQAAvuvL.jpg | 162602 | fe4cb2e88cabbcdad54b88c082461606e31c7eb17c7fdbe8795f4f334ca5af20 |
| 03 | 03-photo.jpg | 正文配图 2：规则集三层金字塔 | 图片 JPEG 1344×756 | 已保存 | https://drive.google.com/file/d/1rje7xReuJHxUI_PQ6Dxrlb9dlRhX97Uy/view | https://pbs.twimg.com/media/Ham3s_9boAAJjCr.jpg | 117060 | ba88241ca30c1dfbb2174b0ce6567b55a375c455940412a749ab133486cf06c3 |
| 04 | 04-photo.jpg | 正文配图 3：架构棘轮闭环 | 图片 JPEG 1344×756 | 已保存 | https://drive.google.com/file/d/1SkIE8ZrGNwJ01zXYMSnu-hFerOeuDlmF/view | https://pbs.twimg.com/media/Ham3v8Mb0AABMu3.jpg | 114958 | 884bfc42c53493757cd970ab18b17164c391b1a163a361e021886fc2d54e6790 |

无视频，无音频。
