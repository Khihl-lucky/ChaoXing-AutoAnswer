# 学习通AI助手（DeepSeek 原生多模态）

![超星学习通自动化助手](https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/assets/readme/hero.svg)

![版本 3.0.44](https://img.shields.io/badge/version-3.0.44-38BDF8?style=flat-square) ![MIT 许可证](https://img.shields.io/badge/license-MIT-22D3EE?style=flat-square) ![Tampermonkey 用户脚本](https://img.shields.io/badge/Tampermonkey-用户脚本-A9B8CE?style=flat-square) ![DeepSeek 原生多模态](https://img.shields.io/badge/DeepSeek-原生多模态-7C8AA5?style=flat-square)

版本：v3.0.44 · 许可：MIT · 非官方用户脚本

**一个 DeepSeek API Key + 一个「开始」按钮**：视频、音频、测验、作业、文档/PPT、阅读、直播、讨论区、考试等课程任务，交给它跑。脚本默认不自动开工，什么时候开始、暂停、停止都由你决定。

## 它做什么

- **全任务类型接管**：视频/音频自动播放与倍速、测验与作业 AI 作答、文档/PPT/阅读任务、读书/速课/直播、讨论区自动回复、考试整卷预览答题。
- **原生多模态**：纯文本题走 `deepseek-flash`，图片题自动截图识别；也可切到 `deepseek-v4-pro` 做强推理，图片仍交给 `deepseek-flash`。
- **可控、不静默跳过**：浮窗提供 `▶ 开始 / ⏹ 停止` 与 `⏸ 暂停 / ▶ 继续`；未达合格分、附件读取失败、上传未落库、评估读不到都会停下提示，而不是假装完成。
- **覆盖 AI 实践任务链**：作为任务类型之一，支持对话节点与上传作品节点自动完成，按平台评分迭代。

## 快速开始

### 1. 安装脚本管理器

前往脚本管理器官网安装浏览器扩展：**脚本猫（ScriptCat）**、**Tampermonkey** 或 **Violentmonkey**，建议使用现代 Chromium 内核浏览器。

### 2. 安装脚本

- **直接通过当前网站提供的安装途径安装**：在当前脚本网站页面点击安装入口即可；也可以使用下面的 Raw / 镜像地址手动安装。

**[➡️ 安装 chaoxing-autoanswer.user.js（GitHub Raw）](https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/chaoxing-autoanswer.user.js)**

国内网络打不开 `raw.githubusercontent.com` 时，用下面的镜像安装（均跟随 `main` 分支最新脚本）：

- **[安装 chaoxing-autoanswer.user.js（ghproxy 镜像）](https://ghproxy.net/https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/chaoxing-autoanswer.user.js)**
- **[安装 chaoxing-autoanswer.user.js（gh-proxy 镜像）](https://gh-proxy.com/https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/chaoxing-autoanswer.user.js)**

也可以手动新建脚本，把 [chaoxing-autoanswer.user.js](https://github.com/Khihl-lucky/ChaoXing-AutoAnswer/blob/main/chaoxing-autoanswer.user.js) 全文粘贴进去保存。

> 脚本头部带 `@downloadURL` / `@updateURL`，装一次之后由脚本管理器自动检查更新。

### 3. 填 API Key

打开任意学习通页面，打开脚本浮窗的 **设置**，填入 DeepSeek API Key（在 [platform.deepseek.com](https://platform.deepseek.com) 获取）。文本题与图片题共用这一个 Key；API 费用按 DeepSeek 用量计费，Key 自备。

### 4. 点击「开始」

打开课程页面，浮窗顶部是脚本控制条：

| 按钮 | 作用 |
|---|---|
| `▶ 开始` / `⏹ 停止` | 全局总开关：点击开始后先检测当前页面类型，再进入对应任务处理函数；再点一次停止全部自动操作 |
| `⏸ 暂停` / `▶ 继续` | 暂停当前运行（视频会暂停播放），恢复后继续 |

> 进入页面默认**不会自动运行**；开始状态会记录在当前标签页，翻页/切章节后自动恢复。日志实时显示在浮窗里，切换任务不会清空历史。

## 怎么工作

![脚本工作流程](https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/assets/readme/workflow.svg)

1. **检测页面**：点击 `▶ 开始` 后，按当前 URL 与 DOM 特征判断页面类型（课程任务、考试、作业、讨论区、任务链等），再分发到对应处理函数。
2. **匹配任务**：课程页解析附件列表，按模块路径/objectid 配对容器与 iframe；每类任务由独立处理器执行。
3. **执行任务**：视频播放/答题/文档翻阅等均在主循环中进行，支持随时暂停与停止；停止会取消等待并中断进行中的请求。
4. **校验状态**：以平台结构化状态为准（完成标记、`taskFlowList`、未作答校验），不靠文案猜测；拿不到可信结果时停下提示，由你决定。

## 功能一览

| 任务类型 | 处理方式 |
|---|---|
| 视频 / 音频 | 自动播放、倍速、静音；人脸识别弹窗检测；完成状态轮询；拿到错 iframe 时 8 秒快速失败 |
| 测验 / 作业 | AI 搜题作答；精确匹配 → Levenshtein 模糊 → 字母回退；阅读理解/完形填空复合题自动展开子题；提交前校验未作答 |
| 文档 / PPT / 阅读 | 递归 iframe 逐屏滚动，触底提交；45s 超时与跨域降级；附件按模块/objectid 与容器配对 |
| 读书 / 速课 / 直播 | 调用对应任务接口，进度上报 |
| 讨论区 | AI 自动回复（弹窗内跨域读取上下文） |
| 考试 | 整卷预览模式自动答题，不自动交卷；提交前提示未作答题目 |
| AI 实践任务链 | 对话节点与上传作品节点自动完成，按平台评分迭代 |

## 浮窗与界面

- **U校园同款风格**：极光玻璃浮窗、状态 chips（API / 模型 / 运行状态）、分组设置卡片、深色毛玻璃日志终端。
- **浅色 / 深色双主题**：默认跟随系统，头部月亮/太阳按钮切换并记忆。
- **工具与设置**：设置 / 日志 / 关于工具栏；设置按 DeepSeek、视频/答题/测验、AI 实践任务链分组。
- **每日三页弹窗**：脚本介绍 → 赞助码 → 赞助人名单，读完后手动关闭；「关于」打开同一弹窗；浮窗底部带赞助二维码与作者署名。

## 配置

### DeepSeek

| 参数 | 说明 | 默认值 |
|---|---|---|
| API 密钥 | `sk-` 开头的 DeepSeek 密钥 | — |
| API 地址 | DeepSeek 端点或兼容中转地址 | `https://api.deepseek.com` |
| 文本模型 | `deepseek-flash`（快、支持图片）/ `deepseek-v4-pro`（强推理、纯文本） | `deepseek-flash` |
| 图片题处理 | `自动路由` / `总是用多模态` / `只用文本模型` | `自动路由` |

### 模型与图片细节

| 模型名 | Context | Vision | 脚本用途 |
|---|---:|---|---|
| `deepseek-flash` | 1M | 支持 | 文本与图片默认模型 |
| `deepseek-v4-pro` | 1M | 不支持 | 可选纯文本强推理，图片题仍转交 `deepseek-flash` |

- 图片以 base64 `data:image/png` 内联在 `user` 消息中，`detail: "high"`；单张上限 32 MiB，请求体上限 48 MiB。
- 旧的 `deepseek-v4-flash` / `-vision-exp` 已被官方退役，脚本已将其视为支持视觉，便于第三方中转兼容。

### 视频 / 答题 / 测验

| 参数 | 说明 | 默认值 |
|---|---|---|
| 播放倍速 | 视频/音频速度，平台禁用倍速时自动回退 1× | `1×` |
| 复习模式 | 补挂视频时长，不跳过已完成视频 | 关闭 |
| 搜题间隔 | 两次 AI 请求之间的最小间隔（秒） | `0` |
| 好学生模式 | 只加粗答案，不自动选择 | 关闭 |
| 相似度匹配 | Levenshtein 模糊匹配答案 | 开启 |
| 测验自动提交 | 答题完成后自动提交；有未作答题目时会停住 | 关闭 |
| 强制提交 | 忽略未作答校验强制提交 | 关闭 |

### AI 实践 · 任务链（可选功能）

| 参数 | 说明 | 默认值 |
|---|---|---|
| 启用任务链自动作答 | 是否处理 AI 实践任务链页面 | 开启 |
| 自动生成并提交实验报告 | 上传作品节点自动生成文档 | 开启 |
| 演练模式 | 只生成回复并写日志，不真正发送 | 关闭 |
| 生成后直接上传 | 跳过预览直接提交 | 关闭 |
| 输出上限 | 单轮输出 token，`0` 表示交给服务端决定 | `0` |
| 目标轮数/节点 | 每个情景对话节点作答轮数 | `20` |
| 节点合格分 | 低于该分数视为未通过并重做（可按页面解锁条件自动跟随） | `61` |
| 姓名 / 学号 / 班级 | 实验报告封面与文件名（选填） | — |

## 常见问题

### 为什么进入页面后什么都没发生？

脚本默认不自动开工。请点浮窗控制条的 `▶ 开始`，脚本会先检测当前页面类型，再开始处理。

### 文档 / PPT 任务卡住了怎么办？

可能是预览页跨域或平台页面结构变化。点 `⏹ 停止` 后手动处理该任务；日志会给出「跨域限制，降级为直接提交」或超时提示。

### API 请求失败？

看日志里的错误信息：常见原因是 Key 无效、余额不足或代理不通。检查 API 地址与系统时间。脚本最多对超时自动重试 2 次。

### 图片题识别不出来？

确认「图片题处理」不是「只用文本模型」，多模态模型填 `deepseek-flash`（`deepseek-v4-pro` 不支持图片）。报 400 时脚本会自动改走多模态模型并在日志里警告。

### 视频没有倍速？

部分课程禁用了倍速菜单，脚本会回退到 1×，避免进度被平台清零。

### 考试会自动交卷吗？

不会。整卷预览模式答完题后由你核对并手动交卷；提交前脚本会提示还有哪些题没作答。

## 注意事项

- 脚本进入页面后默认不自动运行，需要手动点击 `▶ 开始`；考试整卷预览答完后不会自动交卷。
- 图片题默认使用支持视觉的 `deepseek-flash`；使用纯文本模型时图片题不会被识别。
- DeepSeek API Key 与 API 费用由用户自备；请妥善保管 Key。
- 请遵守学校、课程与目标平台的使用规定，仅在允许的课程与账号环境中使用。

## 免责声明

本项目仅用于学习与研究目的，包括脚本调试、前端自动化研究和页面行为分析。使用者应遵守目标平台的使用规定，不得将本项目用于违反相关服务条款的行为。因不当使用产生的一切后果由使用者自行承担，项目作者不对此负责。

## 致谢

- [DeepSeek](https://www.deepseek.com/) — 文本推理与原生多模态视觉模型
- DeepSeek Harness — AI 辅助开发

## 更新日志与许可

- 技术更新记录见 [CHANGELOG.md](https://github.com/Khihl-lucky/ChaoXing-AutoAnswer/blob/main/CHANGELOG.md)。
- 本项目采用 [MIT License](https://github.com/Khihl-lucky/ChaoXing-AutoAnswer/blob/main/LICENSE)，MIT © Khihl-lucky。
