# 技术更新日志

> 只记录实质性技术变更与修复。界面文案、样式微调、赞助/公告类改动不单列；同一阶段的零散版本已合并。

## v3.0.46（介绍文案升级与 README 收敛）

- 重写脚本头部 `@description`：以「一个 DeepSeek Key + 一个『开始』按钮」开场，列出视频/音频、测验/作业、文档/PPT/阅读、讨论区、考试整卷预览、AI 实践任务链全接管；点明 DeepSeek 原生多模态自动识图答题，并保留默认不自动开工、随时暂停/停止、考试不自动交卷等边界。
- README / `scriptcat-description.md` 同步升级（正文一致）：标题改为与 `@name` 一致的「AI学习通助手（DeepSeek 原生多模态）」；首屏换成钩子 + 场景句 + 四条 emoji 卖点（全任务类型接管 / 原生多模态 / AI 实践任务链 / 可控不静默跳过）；版本徽章与版本文字同步为 `3.0.46`。
- 新增 4 张实拍截图（存放于仓库 `assets/readme/shots/`）：AI 实践任务链最终 96 分、测验作答命中正确答案、自动完成任务点 58/58、学习通脚本界面；README 在「它做什么」之后新增「实拍效果」小节（任务链 96 分横幅 + 测验/任务点两列表格，图片可点击查看原图），脚本界面实拍放在「快速开始 → 4. 点击开始」控制条说明之后；`scriptcat-description.md` 同步。README 全部仓库配图（主图/流程图/4 张截图）统一使用 `https://gcore.jsdelivr.net/gh/Khihl-lucky/ChaoXing-AutoAnswer@main/assets/readme/...` 的 jsDelivr GitHub 源绝对地址（文件本体仍托管在 GitHub 仓库）；`cdn.jsdelivr.net` 入口在实测中出现间歇性 `503 Backend.max_conn reached` / ECONNRESET 导致详情页图片破图，故改用同源 `gcore.jsdelivr.net` 入口（两个仓库 12 个图片资源两轮 24/24 全部 200）。Gitee raw 外链实测脚本猫不接受，未使用。
- 按 README 写作规则收敛：移除头部 `@downloadURL` / `@updateURL` 元数据说明；「怎么工作」与「功能一览」去掉 URL+DOM、`taskFlowList`、objectid、iframe、8 秒快速失败等实现细节；删除「模型与图片细节」小节（base64、32MiB/48MiB、退役模型名等迁入 `DEVELOPMENT.md`）；「浮窗与界面」去掉跨产品描述。其余安装、控制条、配置表、FAQ、注意事项、免责声明、致谢与许可保留。
- 版本号同步为 `v3.0.46` / build `20261221T0127`：脚本头部 `@version`、`TC_SCRIPT_VERSION`、`TC_BUILD`、浮窗显示版本号、README 徽章/版本文字；无运行时逻辑变更。

## v3.0.45（脚本描述精简）

- 精简脚本头部 `@description`：移除历史版本 UI、赞助弹窗、修复流水账，仅保留面向用户的功能概览与使用提示；详细内容见 README、发布介绍与 CHANGELOG。
- 版本号同步为 `v3.0.45` / build `20261221T0059`；同步 README 徽章、发布介绍版本与浮窗显示版本号；无运行时逻辑变更。

## v3.0.44（版本更新与发布元数据）

- 脚本头部新增 `@tag` 搜索标签：`学习通`、`超星学习通`、`超星`、`网课助手`、`DeepSeek`、`AI答题`、`自动答题`、`自动播放`、`AI实践`、`任务链`。
- 版本号同步为 `v3.0.44` / build `20261219T1908`；README 版本徽标、脚本猫发布介绍版本同步；README 主图移除硬编码版本号；无运行时逻辑变更。
- 文档：README 与 `scriptcat-description.md` 改为 GitHub / 脚本猫通用版本——SVG 与徽章使用绝对 Raw/HTTPS 地址，所有文件链接改为绝对 GitHub URL，移除原始 HTML 包裹与 `<details>` 折叠块；技术亮点、项目结构、开发与参考资料迁至 `DEVELOPMENT.md`。

## v3.0.x（全局控制、稳定性与兼容性）

### 全局运行控制与页面分发

- 新增全局 `▶ 开始 / ⏹ 停止` 与 `⏸ 暂停 / ▶ 继续`（`#tcRunBtn` / `#tcPauseBtn`）：脚本进入页面后默认不运行，点击开始才执行；暂停/停止状态贯穿主任务循环与视频播放。
- 跨 iframe 同步：顶层按钮通过 `postMessage`（`NE21_GLOBAL_CMD`）向所有子 frame 广播开始/停止/暂停，并继续向下层转发；状态写入 `sessionStorage['ne21.globalRun']`，翻页、刷新、切章节后自动恢复。
- 新增 `ne21RunCurrentPage(epoch)` 统一入口：点击开始后先按 URL 路径 + DOM 特征检测页面类型（cards / exam / exam-preview / homework / bbs / task-chain / dialogue），再进入对应处理函数（`missonStart`、`missonExam`、`missonExamPreview`、`missonHomeWork`、`missonBbsPage`、`tcBoot`……），不再依赖预注册 hooks。

### 重试与取消

- `getAnswer` 超时重试加硬上限：最多重试 2 次，之后直接失败返回（之前无上限递归）。
- `_toNextRetryCount` 仅在 URL 真正变化时清零，修复「未完成任务点」5 次 / 闯关 10 次重试上限被误重置、永不停止的问题。
- 修复 `missonStart` 暂停分支只引用函数未调用的 bug，暂停后可正常恢复。
- 真取消：新增 `_tcRunEpoch` 运行代次，停止会递增代次使等待/AI 回调失效；`tcStopRun()` 不触发结束评估，运行器退出后才释放锁。
- 全部 `GM_xmlhttpRequest` 调用包进 `ne21GmRequest` 登记句柄，全局停止时 `ne21AbortReqs()` 真正 abort 进行中的请求。
- 次级定时器纳入停止/暂停：`handleVideoQuiz`、`checkJobFinished`、`toNextExam`、`waitForMediaElement`。

### 任务链（AI 实践）

- 结束对话后处理真实二次确认弹窗 `.confirm_pop_end .confirmBtn`，不再干等 180 秒超时。
- 评估数据源改为以 `taskFlowList` 为主：`selectedTaskId` 按节点 id/uuid 匹配（不再当数组下标）；对话节点 `uploadInfo=null` 也能读到 status/completed/score/answerRecord；上传节点仍以 `uploadInfo` 为明细补充。
- `tcEvalFresh` 重写：同 `recordUuid`、同 `count` 判旧；状态 0/1→2 的同分结果判新；`tcWaitEvalDone` 识别 status→2 与 count/uuid 变化。
- 进入节点 `tcEnterNode` 等待确认弹窗并校验选中节点/对话 iframe/上传入口确实就绪，失败返回 false；重做改调真实 `handleRePractice` / `handleHeaderRePractice`，移除不存在的 `handleRetryEvaluate` 和错误的 `buildRetryEvaluateUrl` 跳转。
- `tcSend` 发送验收：检查发送按钮禁用态，点击后确认输入框清空或学生气泡/轮次增加才记为已发送。
- `tcWaitTeacherReply` 超时返回 `{ok:false}` 不再把半截回复当正常结果；快照与稳定判定加入文本哈希与条数；兼容 `.wrap1000 .agent`。
- 回复闸门：重写、换角度、去思考过程后都重新走完整 `tcGate`（长度、重复、截断），最多 3 次。
- 收尾漂移修复：删除「推进到新的子话题」要求；老师宣布结束/校验通过/闭环时停止继续生成；收尾轮只允许总结已通过结论。
- 重做沿用同一节点对话（`st.threads`）；附件按 Markdown 原文注入；评估按 `count` 取最新并与线上对齐。
- 上传：不再因未填姓名/学号阻断生成与注入；注入补派发 `input` 事件；上传后核对平台文件记录；未拿到可信新成绩置 `phase='hold'` 停止刷新；`done` 跟随当前平台状态不再只增不减；完成判定增加结构化兜底；锁写后回读 + `storage` 接管取消。
- 移除开发者调试面板（整套 `tcDebug*/tcDbg*`）与「跳过任务」按钮及 `NE21_SKIP_TASK` 逻辑。

### 通用运行状态指示器扩展（原「AI 思考中」）

- 状态条从「仅 AI 思考中」扩展为通用 `#ne-21thinking`：按优先级显示 已暂停 > 忙碌栈（AI 请求 / 任务链阶段：等待老师回复、等待评分、读取附件、上传、核对记录、等待评估）> 当前任务类型标签（视频/音频播放中、测验/作业处理中、文档/PPT 处理中、阅读/读书/直播/速课、讨论区回复、课程任务、考试、整卷预览答题、作业作答、任务链运行/对话）。带 spinner、呼吸圆点与忙碌计时（Ns）。
- 删除独立的 `#tcBusy` 忙碌条与 `tcBusyEnsure/Render` 实现；`tcBusyStart/Stop/SetLabel/Reset` 改为委托统一状态栈（`showThinking/hideThinking`），不再出现两个指示器。
- 任务类型标签接线：`ne21RunCurrentPage`（页面类型）、`missonStart`（任务类型）、`switchMission`（切换下一任务）、`tcChainLoop` 各退出点（清空）；暂停/恢复/停止同步刷新。
- 跨 frame 状态上报：子 iframe 通过 `postMessage({type:'NE21_STATUS_REPORT', active, label, time})` 上报给顶层，顶层按最近活动源渲染，避免多个 frame 抢写同一 DOM；顶层课程外壳页不设自己的标签，由真正干活的子 iframe 决定显示内容。
- 版本 v3.0.39 / build 20261219T0510。

### 课程全部处理完毕后进入明确的「已完成」结束状态

- 之前 `toNext()` 输出「此课程全部处理完毕」后直接 `return`，没有任何状态复位：浮窗仍显示运行中/停止按钮/任务处理中，用户不知道已经结束。
- 新增 `_ne21Finished` 与 `ne21FinishAll(reason)`：课程处理完毕时置 `_ne21On=false`、`_ne21Finished=true`，取消等待与进行中请求，状态条固定显示「全部任务已完成」，头部运行芯片显示「已完成」（dot 加 `done` 类），开始/停止按钮回到「开始」、暂停禁用；`#tcBarText` 写入「脚本：已完成 · 此课程全部处理完毕」。
- 跨 frame：终结可能发生在 cards 子 iframe，`ne21FinishAll` 先向顶层 `postMessage({cmd:'finish', reason})`，顶层统一更新全局开关/UI/日志，再通知下层；`ne21ApplyCmd` 增加 `finish` 分支。
- 状态持久化：`sessionStorage['ne21.globalRun']='done'`，刷新/重载后恢复「已完成」显示且不会自动重新运行；再次点「开始」会清除完成态并写入 `run`。
- 版本 v3.0.42 / build 20261219T0720。

### 修复翻页/切章后卡住（iframe 重载后不自动继续）

- 根因：`ne21RestoreIfNeeded()` 原先在路由分发之后（约 431 行）同步调用；子 iframe 重载时顶层尚未执行到 `_ne21LogMods/_ne21LvlTag/_logP` 等 var 初始化，`logger()` 在 `ne21NormLog` 中读取 `_ne21LogMods.test(...)` / `_ne21LvlTag[color]` 抛 `TypeError`；该异常又被外层 `try { … } catch (e) {}` 吞掉——结果是 `_ne21On=true`、任务标签已设置（状态条显示「任务处理中」），但 `ne21RunCurrentPage()` 在打第一条检测日志前就中断，`waitForJQueryElement → missonStart` 永远没执行。点一次停止再开始（或主页面首次发 postMessage）时脚本已执行完顶层代码，所以能正常工作。
- 修复：把 `ne21RestoreIfNeeded()` 移到脚本文件最末尾（所有顶层初始化完成后）执行；`ne21NormLog` 增加 `_ne21LvlTag/_ne21LogMods` 未就绪兜底；恢复失败时输出 `console.error('[ne21] restore failed:', e)` 不再静默。
- 版本 v3.0.41 / build 20261219T0650。

### 修复「AI 思考中」状态指示器失效

- 补齐 `#ne-21thinking` 的样式：默认隐藏（`display:none`），`.ne21-active` 时显示为带旋转 spinner + 呼吸圆点的状态条，使用主题变量适配浅/深色。
- 重新接线：`ne21GmRequest` 仅对 AI 对话请求（URL 含 `/chat/completions`）在发送时 `showThinking()`、在 onload/onerror/ontimeout/onabort 统一 `hideThinking()`；更新检查、赞助资源等普通请求不点亮。
- 嵌套 AI 请求用 `_ne21ThinkingCount` 计数，全部结束后才熄灭；全局停止调用 `resetThinking()` 强制复位，防止中断请求导致常亮。
- 版本 v3.0.38 / build 20261219T0440。

### 兼容性与日志

- `waitForJQueryElement` 增加 20s 超时；`waitForMediaElement` 深层查找同源嵌套 iframe（≤3 层）与 shadowRoot，并在停止/文档失效时清理定时器提前返回。
- `getTaskParams` 多来源：内联脚本 `mArg` 切片、宽松正则、`script[type="application/json"]`、`window/unsafeWindow.mArg` 兜底。
- 去掉已弃用的 `$.parseJSON`（改为 `JSON.parse`），移除 `getCk` 可选链并转义 cookie 名；`@match` 移除过宽的 `*://*.edu.cn/*`。
- 视频任务按 `objectid → 模块路径 → 顺序兜底` 映射附件与 iframe，修复 PPT+视频章节 DOM 顺序与附件顺序不一致导致拿错 iframe；非媒体 iframe 8 秒快速失败。
- 翻页/切章选择器修正（`#prevNextFocusNext`、`#mainid .prev_next.next`、`PCount.next(...,false)` 兜底），导航前统一关闭平台 `checkJob`。
- 日志系统：统一 `[模块] [级别] [子标签] 内容` 格式、内容 HTML 转义、3 秒内跨 frame 相同日志合并为 `×N`、启动/全局开关日志仅顶层打印、切换任务不清空日志。

### 界面

- 浮窗按 U校园助手风格重构：极光玻璃卡片、浅色/深色双主题并记忆、分组设置卡片、深色日志终端、赞助二维码与作者署名；每日三页弹窗（脚本介绍 → 赞助码 → 赞助人名单）与关于弹窗统一。

## v2.8.x（任务链闭环与任务类型修复）

- 任务链：平台评估驱动重做（四维得分/不足/建议注入提示词）；重做沿用同一对话；附件读取修复（成功项缓存、数字实体解码、多 type 重试）；超长思考导致空正文时去掉 `reasoning_effort` 重发；取消写死 `max_tokens=8192`。
- 评分：只读平台自己的 AI 评估；按 `answerRecords` 的 `count` 取最新；评估流式等待（SSE → idle → 校验新记录/分数）；未达合格分节点停止并询问，不再静默跳过。
- 阅读理解/完形填空复合题：父题展开为子题、DOM 优先判题型、子题带阅读材料上下文；提交前统计未作答题目，仍有未作答时停止自动提交（`force` 显式开启才继续）。
- 视频/文档：附件与 iframe 改为按 objectid/模块路径映射，修复含 pptx 的章节视频不解析、直接跳章节；完成标记统一打到 `.ans-attach-ct`，修复 PPT 页面误报「未完成任务点」反复重处理。

## v2.9.0 ~ v2.9.1（界面与资源）

- 每日三页弹窗改为日期门控（`promoSeenDate`）；赞助资源加载多源回退（Gitee → GitHub）、跨 realm ArrayBuffer 兼容、二维码裁剪与 `<img>` 直链兜底。

## v2.7.0

- 复杂问题空回复修复：回复改顶格请求、撞上限最多 4 段续写拼接、丢弃 `reasoning_content` 思维链。
- 老师回复「就绪优先」捕获（输入框恢复可用为主信号，文本稳定为二次确认）。
- 多标签互斥锁：按任务链分键、10s 心跳、停止/完成/关页释放、冲突时浮窗一键接管。
- 状态条/更新提示样式调整；合格分以设置为准，未改时跟随页面「解锁下一节点条件」；更新检查一次只输出一条日志。

## v2.6.x

- 更新检查：节流 30 分钟、缓存版本低于本地立即失效、多端点探测、版本 tooltip 显示上次检查时间与 build。
- 回复为空时丢弃思考内容并按空回复重试；`finish_reason=length` 自动续写；发送前空/过短/疑似思考内容校验拦截。
- 取消脚本侧写死 token 上限，改由服务端决定；旧版 Kimi 配置移除，只保留 DeepSeek Key，图片题交给 `deepseek-flash`。

## v2.2.x ~ v2.5.x

- DeepSeek 原生多模态（Vision）接入：图片题自动截图、`detail:"high"`、文本/视觉模型自动路由。
- 三级答案匹配（精确 → Levenshtein → 字母回退）、`font-cxsecret` 字体解密（Typr.js + MD5）、跨 iframe 深层滚动文档/PPT 翻阅。
- 讨论区 AI 自动回复、考试整卷预览自动答题（不自动交卷）、多标签互斥、定时刷新与防休眠。

## v2.0.x 及更早

- 超星任务点自动处理基础框架（视频/测验/文档/阅读/读书/直播/速课）、远程更新检查、自动更新安装、基础 UI 浮窗与日志系统。
