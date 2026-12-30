---
date: "2026-12-30"
slug: marcjaner-563741
title: "用编程智能体优化 CI 性能"
canonicalUrl: "https://x.com/marcjaner_/status/2137956246510563741"
authorHandle: "marcjaner_"
authorName: "Marc Janer"
sourceUrl: "https://x.com/marcjaner_"
originalFilename: "用编程智能体优化CI性能.md"
classification: "Agent"
lang: "fr"
---

- **原文语言：** 西班牙语
- **版本：** v1

Cada vez que abres una PR y te toca esperar 15 minutos a que pase la CI piensas que habría que dedicarle tiempo a optimizarla.  
每次你提交一个 PR，不得不花 15 分钟等待 CI 通过时，你都会想，应该花点时间优化一下 CI。  

Y al rato se te olvida.  
过了一会儿，你就忘了。  

Pues hace unos días vi unos prompts que compartió @theo por aquí y me animé a probarlos en la CI.  
前几天，我在这里看到 @theo 分享的一些提示词，于是决定在 CI 上试试。  

Le pedí al agent que consiguiese que la CI tardase la mitad (con un stretch goal de 4x), que probase cada cambio por separado en GitHub Actions y que comprobase que seguían corriendo los mismos tests.  
我要求智能体把 CI 耗时缩短一半（挑战目标是提速 4 倍），在 GitHub Actions 中分别测试每一项改动，并确认仍然运行着相同的测试。  

Y creo que es de los mejores casos de uso que he encontrado para los coding agents. Tienes una métrica muy clara que quieres optimizar y el propio agent puede ir haciendo experimentos y comprobar qué funciona y qué no.  
我认为，这是我发现的编程智能体最佳应用场景之一。你有一个非常明确、想要优化的指标，而智能体自己可以不断进行实验，检查哪些方法有效、哪些无效。  

En frontend se ha pasado un poco con el stretch goal jajaja.  
在前端方面，它把挑战目标超额完成了一些，哈哈哈。  

![](/images/zhuan-md/2026-12-30/marcjaner-563741/media/01-主帖.jpg)

CI performance  
CI 性能  

5 repositories  
5 个仓库  

Frontend tests ran 5.4× faster with an estimated 36% drop in runner costs.  
前端测试的运行速度达到原来的 5.4 倍，运行器成本估计下降了 36%。  

Check  
检查项  

Before  
优化前  

After  
优化后  

Speedup  
加速倍数  

Frontend tests | 8m36s | 1m36s | 5.4×  
前端测试 | 8 分 36 秒 | 1 分 36 秒 | 5.4×  

Web checks | 4m13s | 1m29s | 2.8×  
Web 检查 | 4 分 13 秒 | 1 分 29 秒 | 2.8×  

Backend B · PR | 15m24s | 5m59s | 2.6×  
后端 B · PR | 15 分 24 秒 | 5 分 59 秒 | 2.6×  

Backend A · PR | 8m25s | 3m30s | 2.4×  
后端 A · PR | 8 分 25 秒 | 3 分 30 秒 | 2.4×  

Mobile coverage | 1m40s | 1m09s | 1.4×  
移动端测试覆盖率 | 1 分 40 秒 | 1 分 9 秒 | 1.4×  

Backend A · integration | 19m26s | 13m50s | 1.4×  
后端 A · 集成测试 | 19 分 26 秒 | 13 分 50 秒 | 1.4×  

#### 图内表格整理

| Check<br>检查项 | Before<br>优化前 | After<br>优化后 | Speedup<br>加速倍数 |
| --- | --- | --- | --- |
| Frontend tests<br>前端测试 | 8m36s | 1m36s | 5.4× |
| Web checks<br>Web 检查 | 4m13s | 1m29s | 2.8× |
| Backend B · PR<br>后端 B · PR | 15m24s | 5m59s | 2.6× |
| Backend A · PR<br>后端 A · PR | 8m25s | 3m30s | 2.4× |
| Mobile coverage<br>移动端测试覆盖率 | 1m40s | 1m09s | 1.4× |
| Backend A · integration<br>后端 A · 集成测试 | 19m26s | 13m50s | 1.4× |

## 同会话线程

按会话 ID 检索并读取至最后一页，共检索到主帖及 4 条他人回复，与主帖显示的 4 条回复数量一致。未发现作者续帖或作者回复。

## 链接

- 主帖附件短链接 https://t.co/btZcDMOBwi 展开后为 https://x.com/marcjaner_/status/2137956246510563741/photo/1
- 主帖提到的 @theo 分享的提示词未附具体链接，本次归档未收录这些提示词。
