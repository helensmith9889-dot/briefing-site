---
date: "2026-12-22"
slug: scoobydooby07-260552
title: "每个开发者都应了解的 4 个软件工程概念"
canonicalUrl: "https://x.com/scooby_dooby07/status/2133777155637260552"
authorHandle: "scooby_dooby07"
authorName: "Mohit"
sourceUrl: "https://x.com/scooby_dooby07"
originalFilename: "每个开发者都应了解的4个软件工程概念.md"
classification: "待整理"
lang: "en"
---

4 Software Engineering Concepts Every Developer Should Know

每个开发者都应了解的 4 个软件工程概念

![](/images/zhuan-md/2026-12-22/scoobydooby07-260552/media/01-HZyy_V_awAAM7eY.jpg)

![](/images/zhuan-md/2026-12-22/scoobydooby07-260552/media/02-HZyy_wbasAA0wOf.jpg)

![](/images/zhuan-md/2026-12-22/scoobydooby07-260552/media/03-HZyzAOzaYAAYtuL.jpg)

**PROCESS**

**进程**

*An independent program with its own memory and resources.*  
*一个独立的程序，拥有自己的内存和资源。*

*✗ heavier, higher overhead, more isolated*  
*✗ 更重，开销更高，隔离性更强*

**THREAD**

*A lightweight unit of execution within a process that shares the same resources.*  
*进程内的轻量级执行单元，共享相同的资源。*

*✓ lighter, faster, and shares resources*  
*✓ 更轻、更快，并且共享资源*

#### Process vs Thread  
#### 进程与线程

**Process** is an independent program in execution with its own memory space and resources (e.g., a Chrome process, a VS Code process).  
**进程**是正在执行的独立程序，拥有自己的内存空间和资源（例如一个 Chrome 进程、一个 VS Code 进程）。

**Thread** is a lightweight unit of execution within a process that shares the process's resources (e.g., multiple threads handling requests in a web server).  
**线程**是进程内的轻量级执行单元，共享该进程的资源（例如 Web 服务器中处理请求的多个线程）。

**The idea: a process is a separate container, while threads are smaller tasks running inside it.**  
**核心思路：进程是一个独立的容器，而线程是在其中运行的更小的任务。**

You've met it: a house (process) with multiple people (threads) working inside it.  
你其实见过它：一栋房子（进程）里有多个人（线程）在工作。

**CACHING**

**缓存**

*Client → Cache (fast copy) ↔ Server (original data)*  
*客户端 → 缓存（快速副本） ↔ 服务器（原始数据）*

*✗ without it, the app fetches the same data repeatedly*  
*✗ 没有它，应用会反复获取相同的数据*

**BUFFERING**

**缓冲**

*Producer (e.g., video) → Buffer (temporary storage) → Consumer (e.g., video player)*  
*生产者（例如视频） → 缓冲区（临时存储） → 消费者（例如视频播放器）*

*✓ smooths the data flow and handles speed differences*  
*✓ 平滑数据流，并处理速度差异*

#### Caching vs Buffering  
#### 缓存与缓冲

**Caching** is the process of storing a copy of frequently accessed data closer to the user (e.g., in-memory cache, Redis, CDN) to serve it faster.  
**缓存**是把经常访问的数据的副本存储在离用户更近的地方（例如内存缓存、Redis、CDN），以便更快地提供数据的过程。

**Buffering** is the process of temporarily holding data (e.g., in a memory buffer or queue) to handle differences in speed between a producer and a consumer.  
**缓冲**是临时保存数据（例如放在内存缓冲区或队列中），以应对生产者和消费者之间速度差异的过程。

**The idea: caching reuses data for speed, while buffering smooths the flow of data between systems.**  
**核心思路：缓存通过复用数据来提速，而缓冲则让系统之间的数据流动更加平滑。**

You've met it: a cached product page loads instantly, while a video buffer prevents stuttering during playback.  
你其实见过它：缓存过的商品页面能瞬间加载，而视频缓冲可以防止播放时卡顿。

**OPTIMISTIC LOCKING**

**乐观锁**

*User A / User B → Update (if version matches) → v2 · v2 (if no conflict)*  
*用户 A / 用户 B → 更新（如果版本匹配） → v2 · v2（如果没有冲突）*

*✗ may cause write conflicts (requires retry)*  
*✗ 可能导致写冲突（需要重试）*

**PESSIMISTIC LOCKING**

**悲观锁**

*User A → Lock (exclusive) → Update → Unlock；User B → Wait (blocked) until unlocks*  
*用户 A → 锁（独占） → 更新 → 解锁；用户 B → 等待（被阻塞）直到解锁*

*✓ prevents conflicts but can reduce concurrency*  
*✓ 防止冲突，但可能降低并发性*

#### Optimistic vs Pessimistic Locking  
#### 乐观锁与悲观锁

**Optimistic locking** assumes conflicts are rare. It lets multiple users update and checks for conflicts at commit time (e.g., using a version number).  
**乐观锁**假设冲突很少发生。它允许多个用户进行更新，并在提交时检查是否有冲突（例如使用版本号）。

**Pessimistic locking** assumes conflicts are likely. It locks the data before updating so no one else can modify it until the lock is released.  
**悲观锁**假设冲突很可能发生。它在更新之前锁定数据，这样在锁释放之前，其他人都无法修改它。

**The idea: optimistic locking favors performance and concurrency, while pessimistic locking favors safety and consistency.**  
**核心思路：乐观锁偏向性能和并发，而悲观锁偏向安全和一致性。**

You've met it: a Google Doc (optimistic) where rare conflicts are resolved, vs a bank transfer (pessimistic) that locks your account during the transaction.  
你其实见过它：Google 文档（乐观锁）会处理偶发的冲突；而银行转账（悲观锁）会在交易期间锁定你的账户。

**COMPILER**

**编译器**

*Source Code (e.g., C, C++) → Compile (translate entire program) → Executable (.exe / binary)*  
*源代码（例如 C、C++） → 编译（翻译整个程序） → 可执行文件（.exe / 二进制）*

*✗ slower to build but produces a fast, standalone program*  
*✗ 构建较慢，但生成快速、可独立运行的程序*

**INTERPRETER**

**解释器**

*Source Code (e.g., Python, JavaScript) → Interpret (translate & execute line by line) → Runs (directly)*  
*源代码（例如 Python、JavaScript） → 解释（逐行翻译并执行） → 运行（直接运行）*

*✓ faster to start but generally slower at runtime*  
*✓ 启动更快，但运行时通常较慢*

#### Compiler vs Interpreter  
#### 编译器与解释器

**Compiler** translates the entire source code into machine code (a binary) before running it.  
**编译器**在运行之前，把整个源代码翻译成机器码（二进制）。

**Interpreter** translates and executes the source code line by line at runtime.  
**解释器**在运行时逐行翻译并执行源代码。

**The idea: a compiler gives you a pre-built, faster program, while an interpreter is more flexible and easier to use (for development and testing).**  
**核心思路：编译器给你一个预先构建好的、更快的程序，而解释器更灵活、更易用（便于开发和测试）。**

You've met them: C/C++ (compiled) vs Python/JavaScript (interpreted).  
你其实见过它们：C/C++（编译型）与 Python/JavaScript（解释型）。

- 图片：4 张，全部已保存。
- 视频：无。
- 音频：无。
