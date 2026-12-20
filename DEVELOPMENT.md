# 学习通AI助手 · 开发与参考资料

> 面向开发者与贡献者；用户使用说明见 [README.md](https://github.com/Khihl-lucky/ChaoXing-AutoAnswer/blob/main/README.md)。

## 技术亮点

- **全局开关跨 iframe**：顶层按钮通过 `postMessage` 广播开始/停止/暂停到各 iframe，不会出现“顶层点了子 iframe 还在停”。
- **统一页面检测与分发**：`ne21RunCurrentPage()` 按 URL + DOM 特征判断页面类型，再进入对应的任务处理函数（`missonStart` / `missonExam` / `missonHomeWork` / `tcBoot` 等）。
- **原生多模态分流**：一个 Key，文本走文本模型，图片自动转视觉模型，避免接口 400。
- **三级答案匹配**：精确匹配 → Levenshtein 编辑距离 → 字母回退；内置 Typr.js + MD5 还原超星 `font-cxsecret` 混淆字体。
- **状态以平台为准**：完成标记、节点分数、作答记录都读平台结构化数据并校验新鲜度，不拿旧成绩当新结果。
- **可控与可恢复**：停止会取消等待并 abort 进行中的请求；重试有上限（AI 超时 2 次、未完成任务点 5/10 次）；日志跨 iframe 去重。

## 内部实现与 README 迁入细节（v3.0.46）

- **页面检测与分发**：`ne21RunCurrentPage()` 依据 URL 路径与 DOM 特征识别课程任务（cards）、考试（exam / exam-preview）、作业（homework）、讨论区（bbs）、任务链（task-chain / dialogue）等页面类型，再进入对应处理函数（`missonStart`、`missonExam`、`missonExamPreview`、`missonHomeWork`、`missonBbsPage`、`tcBoot` 等）。
- **任务匹配**：课程页解析附件列表，按模块路径/objectid 配对容器与 iframe；每类任务由独立处理器执行。视频/音频完成状态轮询；取到错误 iframe 时 8 秒快速失败，避免卡死。
- **状态校验**：以平台结构化状态为准——完成标记、节点分数、`taskFlowList`、`uploadInfo`、作答记录与新鲜度校验；不拿旧成绩当新结果，读不到可信结果时停下提示。
- **模型与图片请求细节**：

  | 模型名 | Context | Vision | 脚本用途 |
  |---|---:|---|---|
  | `deepseek-flash` | 1M | 支持 | 文本与图片默认模型 |
  | `deepseek-v4-pro` | 1M | 不支持 | 可选纯文本强推理，图片题仍转交 `deepseek-flash` |

  图片以 base64 `data:image/png` 内联在 `user` 消息中，`detail: "high"`；单张上限 32 MiB，请求体上限 48 MiB。旧的 `deepseek-v4-flash` / `-vision-exp` 已退役，脚本将其视为支持视觉，便于第三方中转兼容。
- **v3.0.46**：仅升级脚本头部 `@description`、README / `scriptcat-description.md` 文案与版本元数据（3.0.46 / build 20261221T0127）；无运行时逻辑变更。

## 项目结构

```text
学习通脚本/
├── chaoxing-autoanswer.user.js   # 主脚本（约 1.2 万行，油猴直接安装）
├── assets/readme/                # README 用 SVG（hero / 流程图）
├── DEVELOPMENT.md                # 开发与参考资料
├── CHANGELOG.md                  # 技术更新记录（按阶段合并）
└── README.md
```

## 开发

直接编辑 `chaoxing-autoanswer.user.js`，在 Tampermonkey 里加载本地文件即可调试；没有构建步骤。改动后同步更新脚本头部 `@version` 与 `TC_BUILD`，便于定位问题版本。

## 参考资料

- [DeepSeek 模型与定价](https://api-docs.deepseek.com/zh-cn/quick_start/pricing)
- [DeepSeek Vision 图片输入指南](https://api-docs.deepseek.com/zh-cn/guides/vision)
