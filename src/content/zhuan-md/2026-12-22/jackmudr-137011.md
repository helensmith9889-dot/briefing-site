---
date: "2026-12-22"
slug: jackmudr-137011
title: "谷歌开源 Harness²：让 AI 自己优化提示词、记忆和 Skills"
canonicalUrl: "https://x.com/Jackmudr/status/2133930537526137011"
authorHandle: "Jackmudr"
authorName: "Jack"
sourceUrl: "https://x.com/Jackmudr"
originalFilename: "谷歌开源Harness²-让AI自己优化提示词记忆和Skills.md"
classification: "Agent"
---

# 谷歌开源 Harness²：让 AI 自己优化提示词、记忆和 Skills

- **原始标题：** 无（普通长帖，无标题）。正文首句「谷歌开源了一个能让AI自己优化提示词、记忆和Skills的框架，连模型权重都不用改，Agent干活的能力就能往上涨！」
- **作者：** Jack（@Jackmudr）
- **发布时间：** 2026-12-18 17:21:01（非洲/亚的斯亚贝巴时间，UTC+3；取自 X 帖 `created_at` 2026-12-18T14:21:01.000Z）
- **抓取时间：** 2026-12-22 03:22:13（非洲/亚的斯亚贝巴时间，UTC+3）
- **规范URL：** https://x.com/Jackmudr/status/2133930537526137011
- **原链接：** https://x.com/Jackmudr/status/2133930537526137011
- **正文完整状态：** 完整。这是长帖，接口 `text` 只含开头，完整正文取自 `note_tweet.text`；无 `article`（非 X Article）。原帖为中文，按原文照录，不重复翻译。主帖无图片、视频或音频附件。
- **线程：** 按 `conversation_id:2133930537526137011` 检索会话，共 62 条（含主帖），第 4 页无结果。作者没有发布延续正文的追加帖；作者在会话中的 5 条回复（均为中文简短回应）按时间附在文末「作者在会话中的回复」，并附上各自回复的评论作为上下文。其余为其他用户的评论及 Grok、Grok Bot 的回复，不并入正文。
- **归档说明：** 正文段落按原文分段照录。原文中单独成行的三个小标题「自己找出最合适的配置」「吃过的亏不用再吃一遍」「不换模型也能提升能力」以三级标题呈现。原文中的提示词引文（「……」）以引用块呈现。两个短链后以括号标注接口给出的展开地址，短链本身保留。

## 帖文正文（中文原文）

谷歌开源了一个能让AI自己优化提示词、记忆和Skills的框架，连模型权重都不用改，Agent干活的能力就能往上涨！

项目叫 Harness²，Google Research 出品，Apache 2.0 开源协议。

平时用 Claude Code、Codex 干活，遇到AI反复犯同一个错误，我们还得手动修改规则、补充提示词、调整Skills。

这套框架直接把优化工作也交给了AI。

### 自己找出最合适的配置

遇到新任务，AI会主动修改自己的提示词、工具和Skills，拿不同版本反复测试，最后把表现最好的部分组合起来。

### 吃过的亏不用再吃一遍

每次完成任务，都会把有效的修改方案和经验保存下来，下次遇到类似问题，直接用优化后的配置干活。

### 不换模型也能提升能力

谷歌拿 GLM-5 和 Gemini 3.5 Flash 做了测试，在办公、网页和编程等任务的综合评测中，最高提升了11.5分。

目前支持 Codex 和 OpenCode，官方还提供了不需要API Key就能运行的本地Demo。

GitHub开源仓库：  
https://t.co/wN6Kmx27JG （展开：https://github.com/google-research/harness2）

研究论文：  
https://t.co/rFmt99dTzm （展开：https://arxiv.org/abs/2610.14224）

想体验的兄弟，直接把仓库地址和下面这段提示词丢给Codex：

> 「阅读 Harness² 官方文档，检测我的本地环境，完成项目安装并运行官方Demo。
>
> 然后结合我现有的 AGENTS.md、Skills、MCP、记忆系统和工作流，设计一套Agent自动优化方案。
>
> 选择3个我经常执行的任务，对比优化前后的成功率、执行耗时和Token消耗。
>
> 将有效的优化经验持久化保存，供后续任务使用。设置最大迭代次数和成本上限，保留原始配置及安全权限，支持随时回滚。未经确认不得修改现有配置。」

这玩意最值得折腾的地方，是以后那些天天需要重复执行的任务，AI可以自己琢磨怎么干得更好，而不是每次都等着你去改提示词。

很多时候真没必要急着花钱换模型，先看看自己的Agent到底配成了什么样。

## 作者在会话中的回复（按时间）

以下为作者 @Jackmudr 在本帖会话中的回复，按时间排列。它们是对其他用户评论的回应，不是正文的延续。

**2026-12-18 18:08:44（UTC+3）· 回复 @Kinzhixun** · https://x.com/Jackmudr/status/2133942545176805479

被回复的评论（@Kinzhixun）：不用自己老改提示词了，记得把迭代上限卡死

@Kinzhixun 确实，不卡死直接无限套娃了

**2026-12-18 20:38:47（UTC+3）· 回复 @muxiaoqiang888** · https://x.com/Jackmudr/status/2133980306931941816

被回复的评论（@muxiaoqiang888）：不用改权重就能自己优化记忆和Skills，这要是真跑顺了，Agent确实省很多调教功夫

@muxiaoqiang888 确实，省下来的时间全够喝咖啡了

**2026-12-18 20:39:21（UTC+3）· 回复 @0xKillCoin** · https://x.com/Jackmudr/status/2133980451916378604

被回复的评论（@0xKillCoin）：AI自己改提示词，以后我干啥

@0xKillCoin 只能去卷

**2026-12-19 07:53:53（UTC+3）· 回复 @sofasay** · https://x.com/Jackmudr/status/2134150204320514208

被回复的评论（@sofasay）：我还是倾向于人工触发迭代

@sofasay 关键时刻还是得人把关

**2026-12-19 07:55:31（UTC+3）· 回复 @aldnlog** · https://x.com/Jackmudr/status/2134150613995024725

被回复的评论（@aldnlog）：我AGENTS.md都几十条了，它自己改靠谱吗

@aldnlog 还得是定期人工精简才行

**媒体汇总：**

- 图片：无。
- 视频：无。
- 音频：无。
