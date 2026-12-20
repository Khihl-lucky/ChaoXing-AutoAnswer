# 学习通AI助手 · 开发与参考资料

> 面向开发者与贡献者；用户使用说明见 [README.md](https://github.com/Khihl-lucky/ChaoXing-AutoAnswer/blob/main/README.md)。

## 技术亮点

- **全局开关跨 iframe**：顶层按钮通过 `postMessage` 广播开始/停止/暂停到各 iframe，不会出现“顶层点了子 iframe 还在停”。
- **统一页面检测与分发**：`ne21RunCurrentPage()` 按 URL + DOM 特征判断页面类型，再进入对应的任务处理函数（`missonStart` / `missonExam` / `missonHomeWork` / `tcBoot` 等）。
- **原生多模态分流**：一个 Key，文本走文本模型，图片自动转视觉模型，避免接口 400。
- **三级答案匹配**：精确匹配 → Levenshtein 编辑距离 → 字母回退；内置 Typr.js + MD5 还原超星 `font-cxsecret` 混淆字体。
- **状态以平台为准**：完成标记、节点分数、作答记录都读平台结构化数据并校验新鲜度，不拿旧成绩当新结果。
- **可控与可恢复**：停止会取消等待并 abort 进行中的请求；重试有上限（AI 超时 2 次、未完成任务点 5/10 次）；日志跨 iframe 去重。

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
