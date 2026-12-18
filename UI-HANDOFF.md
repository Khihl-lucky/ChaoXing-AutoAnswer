# UI 对接交接文档（给负责 UI 的 AI）

> 脚本逻辑侧（本文件作者）只维护状态机、页面检测、任务处理与接口；**视觉与排版由 UI 侧负责**。
> 当前脚本版本：**v3.0.39**（`chaoxing-autoanswer.user.js`，单文件 Tampermonkey 脚本，无构建步骤）。
> 改 UI 时请保留下面列出的 **元素 id、类名与函数名**，否则逻辑侧的状态刷新/按钮绑定会断。

---

## 1. 分工边界

| 归属 | 内容 |
|---|---|
| 逻辑侧（不要让 UI 改） | `_ne21On/_ne21Paused/_ne21Epoch` 全局开关、`_tcRunning/_tcPaused/_tcRunEpoch` 任务链状态、`ne21RunCurrentPage()` 页面检测、`ne21GmRequest()` AI 请求与状态栈、`ne21RenderThinking()` 状态条渲染、`tcRefreshRunButtons()` 按钮状态同步、日志 `logger()` 格式化 |
| UI 侧（可自由改） | 浮窗布局/卡片/配色/图标/圆角/动效、设置区样式、日志区样式、主题、弹窗、响应式；可替换 `#tcBar` 的视觉实现但需保留 id 与点击语义 |

**改样式时尽量不要覆盖逻辑输出**：状态文字（`#tcBarText`、`#ne-21thinking` 内容）、按钮禁用态由逻辑侧写入。

---

## 2. 必留元素契约（id / class / 行为）

### 2.1 全局控制条（`tcEnsureControls()` 动态创建，`showBox()` 时立即挂载）

结构现状（`tcEnsureControls` 内部 `innerHTML`，约 11953 行）：

```html
<div id="tcBar">
  <div class="ne21-tc-actions">
    <button id="tcRunBtn" class="ne21-btn ne21-btn-primary" type="button">
      <svg class="ic-play">…</svg><svg class="ic-stop">…</svg><span id="tcRunLabel">开始</span>
    </button>
    <button id="tcPauseBtn" class="ne21-btn ne21-btn-soft" type="button" disabled>
      <svg>…</svg><span id="tcPauseLabel">暂停</span>
    </button>
    <button id="tcRecheckBtn" class="ne21-btn ne21-btn-soft" type="button" hidden>…<span>重新检测未达标节点</span></button>
  </div>
</div>
```

| id | 角色 | 逻辑侧要求 |
|---|---|---|
| `#tcBar` | 控制条容器 | 存在即可（`tcEnsureControls` 用 `if(document.getElementById('tcBar')) return` 防重复创建；若 UI 改成静态 HTML，需同时移除/改写 `tcEnsureControls` 里的 innerHTML 创建，或保留由脚本生成再只用 CSS 重排） |
| `#tcRunBtn` | 开始/停止按钮 | 点击绑定 `ne21RunToggle()`；逻辑会自动切换类 `ne21-btn-primary` ↔ `ne21-btn-danger`，并更新 `#tcRunLabel` 文本（开始/停止）、`aria-label` |
| `#tcRunLabel` | 按钮文字 | 无此 span 时回退直接改 `#tcRunBtn` 的 `textContent`；建议保留 |
| `#tcPauseBtn` | 暂停/继续 | 点击绑定 `ne21PauseToggle()`；未运行时 `disabled=true`；文案 `#tcPauseLabel`（暂停/继续）、`aria-label` |
| `#tcRecheckBtn` | 重新检测未达标节点 | 点击绑定 `tcRecheckBlocked()`；默认 `hidden`，仅任务链有跳过记录时由逻辑显示 |
| `#tcBarText` | 状态文字（旧版存在，可留空） | `tcUpdateStatusBar()` 会写入「脚本：运行中…/已停止…/已暂停…」 |

样式钩子（UI 可重写这些类）：
- `.ne21-tc-actions`：按钮行布局容器
- 按钮 `.ne21-btn`、`.ne21-btn-primary`（开始）、`.ne21-btn-danger`（运行中→停止）、`.ne21-btn-soft`（暂停/重新检测）
- 图标切换：`#tcRunBtn .ic-stop{display:none}`；`#tcRunBtn.ne21-btn-danger .ic-play{display:none}`；`#tcRunBtn.ne21-btn-danger .ic-stop{display:block}`（现有 CSS 在样式表头部；若 UI 改图标结构需保留这两个 class 或重写等效规则）

### 2.2 运行状态芯片（浮窗头部 `#ne-21notice` 区域）

```html
<span id="ne21RunChip"><span id="ne21RunDot" class="ne21-chip-dot ne21-run-dot"></span><span id="ne21RunState">未开始</span></span>
```

- `ne21RunState` 文本由 `tcRefreshRunButtons()` 写：`未开始` / `运行中` / `已暂停` / `已完成`（全部任务处理完毕后的结束状态）
- `ne21RunDot` 类：`.run`（运行中）、`.warn`（暂停）、`.done`（已完成，v3.0.42 新增；UI 可自行给 `.done` 配样式）
- 已完成状态下：`#tcRunBtn` 文案回到 `开始`、`#tcPauseBtn` 禁用、`#tcBarText` 为「脚本：已完成 · 此课程全部处理完毕」
- 配套图标/芯片样式由 UI 侧负责（头部其他 chips：`#ne21KeyState` API 配置状态）

### 2.3 通用状态条 `#ne-21thinking`（v3.0.39，原「AI 思考中」）

必须保留的结构（逻辑按 id 改文字/类，不改结构）：

```html
<div id="ne-21thinking">
  <div class="ne21-thinking-spinner"></div>
  <span class="ne21-thinking-text"><span id="ne21ThinkingLabel">AI 思考中</span><span class="ne21-thinking-dots"><i></i><i></i><i></i></span></span>
  <span id="ne21ThinkingTime">…</span>
</div>
```

- **显示/隐藏由 `.ne21-active` 类控制**：逻辑只做 `el.classList.add/remove('ne21-active')`；默认必须是隐藏（`#ne-21box #ne-21thinking{display:none;...}`，`.ne21-active{display:flex;...}`）。当前兜底 CSS 以 `<style>` 形式写在 `showBox()` 的 HTML 模板里（`#ne-21thinking` 节点正上方，约 1820 行），UI 可把它迁进主样式表，但选择器/类名保留。
- 内容由逻辑控制：
  - `#ne21ThinkingLabel`：状态文字，优先级 **已暂停 > 忙碌栈顶（AI 请求/任务链阶段）> 当前任务类型**
  - `#ne21ThinkingTime`：忙碌计时（如 `12s`），任务类型标签时为空
  - 可用文本（不带结尾省略号）：`AI 思考中`、`AI 正在思考`、`等待老师回复`、`等待评分`、`读取题目附件`、`等待文件上传`、`核对上传记录`、`等待评估结果`、`视频/音频播放中`、`测验/作业处理中`、`文档/PPT 处理中`、`阅读任务处理中`、`读书任务处理中`、`直播任务处理中`、`速课处理中`、`讨论区回复中`、`考试答题中`、`整卷预览答题中`、`作业作答中`、`任务链运行中`、`任务链对话中`、`切换下一任务`、`已暂停`、`全部任务已完成`（结束态常显，v3.0.42）
- 子元素类名可改样式，但不要删除 `#ne21ThinkingLabel` / `#ne21ThinkingTime`；spinner/dots 的动画由现有 keyframes `ne21-spin`、`ne21-dot` 驱动（已有）。
- 建议配色直接使用主题变量：`--tc-accent`（文字/圆点）、`--tc-accent-soft`（背景）、`--tc-accent-line`（边框/spinner 底环）。

### 2.4 浮窗、工具栏与其它（大致保持现状，UI 可整体重排）

| 选择器 | 用途 |
|---|---|
| `#ne-21box` / `.ne21-body` | 浮窗根节点/主体；`tcEnsureControls`/`tcBusy`/日志都挂到 `.ne21-body` |
| `#ne-21log` | 日志容器（子元素为逻辑生成的 `<p><span class="ne21-time">[时:分:秒]</span><span class="ne21-msg" style="color:…">…</span></p>`；每条带 `data-raw/data-clr/data-at/data-cnt` 用于跨 frame 去重，**不要清空这些属性或 DOM**） |
| `#moreSettingsBtn` / `#toggleLogBtn` / `#aboutBtn` | 工具栏「设置 / 日志 / 关于」按钮（`#ne-21notice` 的 `html(...)` 注入，约 2120 行） |
| `#moreSettings` | 设置区；折叠时加 `.ne21-show` 展示 |
| `#ne-21ver` / 主题按钮 `#ne-21-theme` / 关闭 `#ne-21close` | 版本号点击检查更新、浅深主题切换、最小化 |
| 赞助底部 `#ne-21-footer-qr` / 每日三页弹窗 | 由 UI/赞助模块维护 |

**不要删除/重命名**：`#tcBar`、`#tcRunBtn`、`#tcRunLabel`、`#tcPauseBtn`、`#tcPauseLabel`、`#tcRecheckBtn`、`#ne21RunChip`、`#ne21RunState`、`#ne21RunDot`、`#ne-21thinking`、`#ne21ThinkingLabel`、`#ne21ThinkingTime`、`#ne-21log`、`#ne-21box`、`.ne21-body`。

---

## 3. 状态模型与副作用（UI 侧需要知道的）

| 变量/存储 | 含义 |
|---|---|
| `_ne21On` | 全局总开关（脚本默认 `false`，进入页面不自动运行） |
| `_ne21Paused` | 全局暂停（也同步写入 `_tcPaused`） |
| `_ne21Epoch` | 全局代次；开始/停止/恢复时递增，旧的异步回调据此作废 |
| `_tcRunning/_tcPaused/_tcRunEpoch` | 任务链运行状态（全局停止会调用 `tcStopRun(true)`） |
| `sessionStorage['ne21.globalRun']` | `'run' \| 'pause' \| 'stop' \| 'done'`；跨页/刷新恢复开关状态；`done` 恢复为「已完成」结束态且不自动运行；无记录=不运行 |
| `_ne21ThinkingStack` | 忙碌原因栈（AI 请求 / 任务链阶段），`showThinking(label)/hideThinking()` 维护 |
| `_ne21TaskLabel` | 当前任务类型状态标签，`ne21SetTaskStatus(label)` 设置 |

### 跨 frame 协议（UI 无需改动，了解即可）

| 消息 | 方向 | 负载 |
|---|---|---|
| `NE21_GLOBAL_CMD` | 顶层 → 所有子 iframe（继续向下转发） | `{type, cmd:'start'\|'stop'\|'pause', paused?}` |
| `NE21_STATUS_REPORT` | 子 iframe → 顶层 | `{type, active:boolean, label:string, time:string}`；顶层 `ne21OnStatusReport(src, d)` 收集，自己渲染 `#ne-21thinking` |

- 真正执行任务的通常是 `knowledge/cards` 子 iframe；顶层 `studentstudy` 只是外壳，不设自己的任务标签（`kind='course-shell'` 时传空），由子 iframe 上报决定显示。
- 暂停时顶层显示「已暂停」覆盖；停止会 `resetThinking()` 清空栈+标签并隐藏状态条。

---

## 4. 逻辑侧公开函数（UI 代码可直接调用）

| 函数 | 作用 |
|---|---|
| `ne21RunToggle()` / 旧名 `tcRunToggle()` | 开始/停止总开关（等价于点 `#tcRunBtn`） |
| `ne21PauseToggle()` / 旧名 `tcPauseToggle()` | 暂停/继续（等价于点 `#tcPauseBtn`） |
| `tcRefreshRunButtons()` | 立即同步按钮文案/类/禁用态/头部状态芯片 |
| `tcEnsureControls()` | 确保控制条存在并刷新（幂等；`#tcBar` 已存在则仅刷新） |
| `tcRecheckBlocked()` | 重新检测未达标节点（点 `#tcRecheckBtn`） |
| `showThinking(label)` / `hideThinking()` | 压栈/弹栈一个忙碌标签（如自定义 UI 想临时显示「正在截图…」可调用，必须成对） |
| `ne21SetTaskStatus(label)` | 设置当前任务类型标签（空串清除） |
| `tcLog(msg, color)` | 写一条日志（自动带 `[任务链]` 模块前缀并归一化）；`color` 见下 |
| `logger(str, color)` | 原始日志入口：格式 `[模块] [级别] [子标签] 内容`；`color`：`error/red`、`success/green`、`skip/orange`、`warn/yellow`、`info/blue`、`hili/purple`、`muted/gray` |

注意：这些函数都在用户脚本作用域内；UI 若仍在同一 `chaoxing-autoanswer.user.js` 中改，直接引用即可。

---

## 5. 主题变量（UI 可用的设计 token，均已定义）

```
--tc-accent  --tc-accent-2  --tc-accent-grad  --tc-accent-soft  --tc-accent-line
--tc-success --tc-warn --tc-danger
--tc-text --tc-text-2 --tc-text-3
--tc-glass --tc-card --tc-card-2 --tc-hover --tc-border --tc-border-2 --tc-edge
--tc-input-bg --tc-log-bg --tc-log-border --tc-shadow --tc-ring --tc-mono
--tc-aurora-a --tc-aurora-b --tc-aurora-c --tc-specular --tc-specular-soft --tc-rim
```
（另有旧变量 `--ink/--ink2/--ink3/--line/--accent/--accent-soft/--accent-line/--gold*` 等，新样式建议用 `--tc-*`。）
可用 keyframes：`ne21-spin`（旋转）、`ne21-dot`（圆点呼吸）、`ne21-run-pulse`、`ne21-log-in`、`ne21-in` 等。

---

## 6. 定位索引（当前 v3.0.39 行号，改动后可能有漂移）

| 内容 | 位置 |
|---|---|
| `showBox()`（浮窗 HTML 模板、`#ne-21thinking` 与兜底 `<style>`） | `function showBox()` 约 1313 行；`#ne-21thinking` 约 1835 行 |
| 工具栏 `#moreSettingsBtn` 等注入 | 约 2119–2123 行 |
| `logger()` / `ne21NormLog()` 日志格式 | 约 2500–2570 行 |
| `waitForJQueryElement` / `ne21GmRequest` | 约 230–320 行 |
| 通用状态条逻辑 `ne21RenderThinking()` / `ne21OnStatusReport()` / `showThinking()` | 约 6629–6700 行 |
| 任务标签设置点 `ne21RunCurrentPage` | 约 11730 行起 |
| `tcUpdateStatusBar()` | 约 11689 行 |
| `ne21StartAll/StopAll/PauseAll`、`ne21RunToggle` | 约 11832–11895 行 |
| `tcRefreshRunButtons()` / `tcStopRun()` | 约 11914–11950 行 |
| `tcEnsureControls()`（控制条生成） | 约 11953 行 |
| 主样式表（`#ne-21style` 注入前的 CSS 字符串） | `showBox()` 前半段；头部 `#tcRunBtn .ic-stop/.ic-play` 切换规则 |

---

## 7. 给 UI AI 的约束清单（checklist）

- [ ] 保留第 2 节所有 id；改结构后跑一次浮窗，确认 `#tcRunBtn/#tcPauseBtn` 还能切换文案与类、`#ne-21thinking` 空闲时隐藏（没有 `ne21-active` 类）。
- [ ] 不要把 `#ne-21thinking` 做成常显元素；显示/隐藏必须由 `.ne21-active` 驱动。
- [ ] 不要清空 `#ne-21log` 或移除日志 `<p>` 的 `data-*` 属性（跨 frame 去重依赖它们）。
- [ ] 若把 `tcEnsureControls()` 的动态 `innerHTML` 改成静态 HTML：删掉/跳过该函数的创建逻辑（或让它仅绑定事件并 `tcRefreshRunButtons()`），否则会出现重复的控制条 id。
- [ ] 若改了 `#tcRunBtn` 内部结构：保留 `#tcRunLabel` 或接受逻辑回退直接改按钮 `textContent`（会抹掉 SVG，建议保留 label span）。
- [ ] 状态条若想加新状态，优先调用 `showThinking('文案…')`/`hideThinking()` 成对使用，或 `ne21SetTaskStatus('…')`；不要直接写 DOM 文字，否则下一次 `ne21RenderThinking` 会覆盖。
- [ ] 视觉验证：浅色与深色两套主题下，`#tcBar` 按钮、`#ne-21thinking` 状态条、头部 `ne21RunChip` 对比度正常。

---

如有逻辑侧需要配合的改动（新增 id、状态标签、事件），把接口约定发回逻辑侧即可。
