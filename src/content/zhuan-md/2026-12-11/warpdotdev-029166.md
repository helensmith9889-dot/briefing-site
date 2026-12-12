---
date: "2026-12-11"
slug: warpdotdev-029166
title: "介绍 Open Factory Spec：面向软件工厂的开放规范"
canonicalUrl: "https://x.com/warpdotdev/status/2131089309084029166"
authorHandle: "warpdotdev"
authorName: "Warp"
sourceUrl: "https://x.com/warpdotdev"
originalFilename: "介绍Open-Factory-Spec-面向软件工厂的开放规范.md"
classification: "Agent"
---

# 介绍 Open Factory Spec：面向软件工厂的开放规范

- **原始标题：** Introducing the Open Factory Spec: An open specification for software factories
- **作者：** Warp（@warpdotdev）
- **发布时间：** 2026-12-10 21:10:59（非洲/亚的斯亚贝巴时间，UTC+3；取自 X 帖 `created_at` 2026-12-10T18:10:59.000Z）
- **抓取时间：** 2026-12-11 16:57:33（非洲/亚的斯亚贝巴时间，UTC+3）
- **规范URL：** https://x.com/warpdotdev/status/2131089309084029166
- **原链接：** https://x.com/warpdotdev/status/2131089309084029166
- **官方 X Article：** https://x.com/i/article/2131080833859825664
- **文章标题：** Introducing the Open Factory Spec: An open specification for software factories
- **正文完整状态：** 完整。可见 `text`（英文，278 字符，无 `note_tweet`/`note_post` 截断）已完整收录。短链 `https://t.co/0pplOoEE44` 展开为官方 X Article https://x.com/i/article/2131080833859825664 。Article 的 `plain_text`（7074 字符）已全文收录，不编造缺失正文。英文原文按「一行原文、一行中文翻译」排列。Article 结构（标题、列表、加粗、链接）与配图位置取自公开的文章块结构，其 48 个非媒体块与 `plain_text` 的 48 个非空段逐段一致；文中链接按块内链接位置还原。

**帖文可见正文（英文原文 + 中文翻译）：**

Today, we're publishing the Open Factory Spec (OFS), an open spec for defining software factories as code.

今天，我们发布了 Open Factory Spec（OFS），这是一个用代码定义软件工厂的开放规范。

The systems that build software deserve the same rigor as the software they produce. We're sharing the spec behind Warp Factories as a foundation.

构建软件的系统，理应获得与它们所产出的软件同样的严谨对待。我们把 Warp Factories 背后的规范分享出来，作为共同的基础。

短链展开：`https://t.co/0pplOoEE44` → https://x.com/i/article/2131080833859825664

**本帖官方 X Article 全文（英文原文 + 中文翻译）：**

**文章封面：**

![封面：灰底上散布黄绿色小方块，中央白色卡片写着「Open Factory Spec」「An open specification for software factories」](/images/zhuan-md/2026-12-11/warpdotdev-029166/media/cover-HZMfJgOW8AAAuoR.jpg)
  - 本地保存副本：[media/cover-HZMfJgOW8AAAuoR.jpg](/images/zhuan-md/2026-12-11/warpdotdev-029166/media/cover-HZMfJgOW8AAAuoR.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1N-jQvQP1ma1EwDSYsZ6edqfUeBcc5KeB/view
  - Drive文件ID：1N-jQvQP1ma1EwDSYsZ6edqfUeBcc5KeB
  - 源地址：https://pbs.twimg.com/media/HZMfJgOW8AAAuoR.jpg
  - 保存状态：已保存（本帖官方 X Article 封面 photo，官方 orig，1600×640 JPEG，77147 字节）

Introducing the Open Factory Spec: An open specification for software factories

介绍 Open Factory Spec：面向软件工厂的开放规范

Today, we're publishing the [Open Factory Spec](https://www.warp.dev/open-source/open-factory-spec) (OFS), an open specification for defining software factories as code, under the [MIT License](https://opensource.org/license/mit).

今天，我们发布了 [Open Factory Spec](https://www.warp.dev/open-source/open-factory-spec)（OFS），这是一个用代码定义软件工厂的开放规范，采用 [MIT 许可证](https://opensource.org/license/mit)。

The systems that build software should be engineered with the same rigor as the software they produce. We're sharing the specification behind Warp Factories to give others a foundation for building their own software factories, tools, and infrastructure.

构建软件的系统，应当以与它们所产出的软件同样的严谨态度来设计。我们分享 Warp Factories 背后的规范，为他人构建自己的软件工厂、工具和基础设施提供一个基础。

## **What is a software factory?**

## 什么是软件工厂？

There's been a lot of discussion recently about what constitutes a software factory, how one should be architected, and what it takes to operate one effectively.

最近有很多讨论，围绕什么算是软件工厂、软件工厂应当如何架构，以及有效运营一个软件工厂需要什么。

As the industry increasingly moves toward agentic software development, we think there's value in grounding this discussion in something concrete: a technical specification that describes the components of a software factory and how they fit together.

随着行业日益转向智能体（agentic）软件开发，我们认为有必要让这场讨论落到具体的东西上：一份技术规范，描述软件工厂的各个组成部分以及它们如何协同配合。

By publishing the [Open Factory Spec](https://www.warp.dev/open-source/open-factory-spec), we're putting forward our perspective on what a software factory is and how it should be architected, informed by our experience building and operating a factory platform for ourselves and our customers.

通过发布 [Open Factory Spec](https://www.warp.dev/open-source/open-factory-spec)，我们提出了自己对软件工厂是什么、应当如何架构的看法，这些看法来自我们为自己和客户构建、运营工厂平台的经验。

Our hope is that this specification provides a common reference point for the industry to discuss, implement, and build upon.

我们希望这份规范能为行业提供一个共同的参照点，便于讨论、实现并在其上继续构建。

We also hope it provides the basis for sharing factory architectures and components across teams, and as part of this, we are publishing specs for common factory shapes we and our customers find useful.

我们也希望它能为团队之间共享工厂架构和组件奠定基础；为此，我们正在发布一些常见工厂形态的规范，这些形态是我们和客户都认为有用的。

## **Software factories should be defined in code**

## 软件工厂应当用代码定义

As engineering organizations move from individual coding agents to software factories, they're building increasingly sophisticated systems of agents, workflows, automations, and feedback loops.

随着工程组织从单个编码智能体转向软件工厂，它们正在构建日益复杂的智能体、工作流、自动化和反馈回路系统。

These systems encode an organization's engineering knowledge: how work is distributed, how software is written and reviewed, what quality standards are enforced, and how performance is measured.

这些系统编码了一个组织的工程知识：工作如何分配、软件如何编写和评审、执行哪些质量标准，以及如何衡量绩效。

The factory itself becomes a critical piece of engineering architecture. How it's defined, maintained, and improved will increasingly determine an organization's ability to produce high-quality software at scale.

工厂本身成为工程架构中的关键一环。它如何被定义、维护和改进，将越来越决定一个组织大规模产出高质量软件的能力。

Just as infrastructure as code changed how we provision and manage infrastructure, factories as code will change how we define, operate, and improve the systems that build software.

正如基础设施即代码改变了我们配置和管理基础设施的方式，工厂即代码也将改变我们定义、运营和改进构建软件的系统的方式。

## **Engineering the system that engineers your software**

## 设计那个设计你的软件的系统

Defining a software factory declaratively and in code enables teams to apply established software engineering practices to the factory itself.

以声明式方式、用代码定义软件工厂，使团队能够把成熟的软件工程实践应用到工厂本身。

- **Version it:** Track how the factory evolves, review changes through pull requests, and roll back when necessary.
- **版本化（Version it）：** 跟踪工厂如何演进，通过 Pull Request 评审变更，并在必要时回滚。
- **Reproduce it:** Establish consistent configurations that can be shared across teams, projects, and environments.
- **复现（Reproduce it）：** 建立一致的配置，可在团队、项目和环境之间共享。
- **Extend it:** Compose factories from reusable agents, workflows, skills, and evaluation criteria.
- **扩展（Extend it）：** 用可复用的智能体、工作流、技能和评估标准组合出工厂。
- **Improve it:** Experiment with different configurations, measure their impact, and systematically improve performance over time.
- **改进（Improve it）：** 尝试不同的配置，衡量其影响，并随着时间推移系统地提升性能。

Versioning is particularly important. Software factories are constantly evolving as teams adopt new models, refine agent instructions, introduce workflows, and adjust quality standards.

版本化尤为重要。随着团队采用新模型、完善智能体指令、引入工作流并调整质量标准，软件工厂在不断演进。

When a factory's performance improves or regresses, teams need to understand what changed. By versioning the factory and measuring its performance, engineering organizations can systematically evaluate which architectural decisions lead to better software, greater throughput, and lower costs.

当工厂的性能提升或下降时，团队需要弄清楚发生了什么变化。通过对工厂进行版本化并衡量其性能，工程组织可以系统地评估哪些架构决策能带来更好的软件、更高的吞吐量和更低的成本。

A version-controlled factory provides the foundation for continuous improvement.

受版本控制的工厂，为持续改进奠定了基础。

## **Introducing the Open Factory Spec**

## 介绍 Open Factory Spec

![配图 1：灰格背景上的「OPEN FACTORY SPEC」目录树示例，含 my-factory/、factory.yaml、stages/、automations/、workers/、runners/、webhooks/、skills/、scorers/、benchmarks/ 等，右下角 warp 标志](/images/zhuan-md/2026-12-11/warpdotdev-029166/media/01-HZMlR8zXMAIkIqi.jpg)
  - 本地保存副本：[media/01-HZMlR8zXMAIkIqi.jpg](/images/zhuan-md/2026-12-11/warpdotdev-029166/media/01-HZMlR8zXMAIkIqi.jpg)
  - Drive素材链接：https://drive.google.com/file/d/1ZPSH8Vvd6lnxTT25RPMWF0V_95SNU_gY/view
  - Drive文件ID：1ZPSH8Vvd6lnxTT25RPMWF0V_95SNU_gY
  - 源地址：https://pbs.twimg.com/media/HZMlR8zXMAIkIqi.jpg
  - 保存状态：已保存（本帖官方 X Article 配图 1，插于「Introducing the Open Factory Spec」标题之后，官方 orig，1920×1205 JPEG，99606 字节）

The Open Factory Spec (OFS) is a declarative specification for defining the architecture and behavior of a software factory.

Open Factory Spec（OFS）是一个声明式规范，用于定义软件工厂的架构和行为。

It defines a directory structure with a factory.yaml file as its entry point and a set of supporting files that, together, describe how a software factory operates. This includes:

它定义了一种目录结构，以 factory.yaml 文件作为入口，并配有一组支持文件，这些文件共同描述软件工厂如何运作。其中包括：

- **Agents:** Their responsibilities, instructions, skills, and model configurations.
- **智能体（Agents）：** 它们的职责、指令、技能和模型配置。
- **Workflows:** How work moves between agents, humans, and systems.
- **工作流（Workflows）：** 工作如何在智能体、人和系统之间流转。
- **Automations:** How work is initiated through events, schedules, and integrations.
- **自动化（Automations）：** 工作如何通过事件、定时计划（schedules）和集成来启动。
- **Governance:** The permissions, execution environments, and approval gates that control how agents operate.
- **治理（Governance）：** 控制智能体如何运行的权限、执行环境和审批关卡。
- **Evaluation:** How factory performance is measured, benchmarked, and improved.
- **评估（Evaluation）：** 如何衡量、基准测试和改进工厂的性能。

Together, these files form a version-controlled definition of a software factory that can be maintained and evolved in a repository, just like any other software project.

这些文件共同构成软件工厂的受版本控制的定义，可以像任何其他软件项目一样，在代码仓库中维护和演进。

We've developed this specification through our experience building Warp Factories and operating software factories internally and for customers at scale, merging tens of thousands of PRs through them.

这份规范是我们在构建 Warp Factories，以及在内部和为客户大规模运营软件工厂的经验中形成的，通过这些工厂合并了数万个 PR。

Rather than keeping the specification specific to Warp, we're publishing it under the MIT License so others can adopt it, extend it, and build their own implementations.

我们没有把这份规范限定为 Warp 专有，而是以 MIT 许可证发布它，以便他人采用、扩展并构建自己的实现。

## **A foundation for an open ecosystem**

## 开放生态的基础

The software factory ecosystem will benefit from shared architectural conventions.

软件工厂生态将受益于共享的架构约定。

A fundamental principle of the specification is the separation of a [software factory's definition](https://www.warp.dev/factories/configuration) from the infrastructure that runs it. The specification defines how a factory is configured and how it should operate, while leaving room for different implementations.

该规范的一个基本原则，是把[软件工厂的定义与运行它的基础设施](https://www.warp.dev/factories/configuration)分离开来。规范定义工厂如何配置以及应当如何运作，同时为不同的实现留出空间。

To implement the specification, developers can build a runtime that interprets factory.yaml and its supporting files, orchestrates agents and workflows, provisions execution environments, enforces permissions and quality gates, and measures factory performance.

要实现该规范，开发者可以构建一个运行时，用于解析 factory.yaml 及其支持文件、编排智能体和工作流、配置执行环境、执行权限和质量关卡，并衡量工厂性能。

Warp Factories is one implementation of this specification, and we hope others will build their own.

Warp Factories 是该规范的一种实现，我们希望其他人也能构建自己的实现。

![配图 2：示意图，顶部「Open factory specification」（factory/、factory.yaml、supporting files）向下分支到「Warp Factories — Our implementation」「Custom runtime — Possible implementation」「Other providers — Possible implementation」，右下角 warp 标志](/images/zhuan-md/2026-12-11/warpdotdev-029166/media/02-HZNa2OBWUA8i-lT.png)
  - 本地保存副本：[media/02-HZNa2OBWUA8i-lT.png](/images/zhuan-md/2026-12-11/warpdotdev-029166/media/02-HZNa2OBWUA8i-lT.png)
  - Drive素材链接：https://drive.google.com/file/d/1F_dpwSl_L_9C7yNiwuP7vQyBs01r_AL5/view
  - Drive文件ID：1F_dpwSl_L_9C7yNiwuP7vQyBs01r_AL5
  - 源地址：https://pbs.twimg.com/media/HZNa2OBWUA8i-lT.png
  - 保存状态：已保存（本帖官方 X Article 配图 2，插于「Warp Factories is one implementation…」之后，官方 orig，3456×2168 PNG，111250 字节）

Engineering organizations should be able to invest in building and improving their software factories without locking themselves into any one infrastructure provider. The engineering knowledge, workflows, and quality standards encoded in a factory should be able to evolve independently of the infrastructure that runs it.

工程组织应当能够投入资源构建和改进自己的软件工厂，而不被锁定在任何单一的基础设施提供商上。工厂中编码的工程知识、工作流和质量标准，应当能够独立于运行它的基础设施而演进。

A common specification creates opportunities for engineering teams to share reusable factory configurations, developers to build complementary tools, and infrastructure providers to develop their own implementations.

共同的规范为工程团队共享可复用的工厂配置、开发者构建互补工具、基础设施提供商开发自己的实现创造了机会。

By publishing the Open Factory Spec under the MIT License, we're giving developers and organizations the freedom to adopt it, extend it, and build on top of it, including for commercial use.

通过以 MIT 许可证发布 Open Factory Spec，我们让开发者和组织能够自由地采用、扩展并在其之上构建，包括用于商业用途。

Our goal is to accelerate innovation across the software factory ecosystem by giving others a common foundation to build on, rather than having every organization solve the same foundational problems independently.

我们的目标是为他人提供一个共同的构建基础，从而加速整个软件工厂生态的创新，而不是让每个组织各自独立解决同样的基础问题。

## **Looking ahead**

## 展望未来

We're still in the early days of software factory engineering. As an industry, we're learning how to architect systems of agents, measure their effectiveness, and continuously improve the way software gets built.

软件工厂工程仍处于早期阶段。作为一个行业，我们正在学习如何架构智能体系统、衡量其有效性，并持续改进软件的构建方式。

Our vision is for the Open Factory Spec to eventually become a shared industry standard for defining software factories. While Warp will initially maintain the specification, we intend to open its development to broader community participation over time.

我们的愿景是让 Open Factory Spec 最终成为定义软件工厂的共享行业标准。虽然 Warp 最初会维护这份规范，但我们打算随着时间推移，将其开发向更广泛的社区参与开放。

For now, we encourage developers and organizations to explore the specification, adopt it, and build on it.

目前，我们鼓励开发者和组织探索这份规范、采用它，并在其之上构建。

We're excited to see what others build.

我们很期待看到其他人会构建出什么。

[Explore the specification](https://www.warp.dev/open-source/open-factory-spec)

[探索这份规范](https://www.warp.dev/open-source/open-factory-spec)

**文中外链（Article `entities.urls`）：**

- https://www.warp.dev/open-source/open-factory-spec
- https://opensource.org/license/mit
- https://www.warp.dev/factories/configuration

**媒体汇总：**

- 已保存静态图 3 张：Article 封面 1 + 配图 2。
- 未下载视频：无。
