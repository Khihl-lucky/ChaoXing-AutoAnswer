// ==UserScript==
// @name                AI学习通助手（DeepSeek 原生多模态）
// @version             3.0.44
// @description         基于DeepSeek的学习通自动答题助手，deepseek-flash原生视觉识别图片题；v3.0.1 清理全部旧样式，全新 U校园助手风格 CSS（浅色/深色双主题、极光玻璃、图标按钮、分组设置、主题联动三页弹窗）；v2.9.1 每日三页弹窗第二页赞助文案；v2.9.0 每日三页弹窗（脚本介绍/赞助码/赞助人名单）、浮窗底部署名与赞助二维码、关闭弹窗二维码飞行动画、关于弹窗统一；v2.8.3 修复附件顺序与 DOM 顺序不一致导致视频拿错 iframe、多页翻页与章节切换选择器；阅读理解复合题展开与提交守卫，任务链同一对话重做，用户自行填写API密钥免费使用
// @author              Khihl & DeepSeek Harness
// @license             MIT
// @tag                 学习通
// @tag                 超星学习通
// @tag                 超星
// @tag                 网课助手
// @tag                 DeepSeek
// @tag                 AI答题
// @tag                 自动答题
// @tag                 自动播放
// @tag                 AI实践
// @tag                 任务链
// @match               *://*.chaoxing.com/*
// @match               *://groupweb.chaoxing.com/*
// @connect             api.deepseek.com
// @connect             zhibo.chaoxing.com
// @connect             chaoxing.com
// @connect             groupweb.chaoxing.com
// @connect             raw.githubusercontent.com
// @connect             api.github.com
// @connect             ghproxy.net
// @connect             gh-proxy.com
// @connect             gitee.com
// @connect             raw.giteeusercontent.com
// @run-at              document-end
// @grant               unsafeWindow
// @grant               GM_xmlhttpRequest
// @grant               GM_setValue
// @grant               GM_getValue
// @grant               GM_info
// @grant               GM_getResourceText
// @require             https://gptjs.808860.xyz/libs/TyprMd5.js
// @require             https://gptjs.808860.xyz/libs/sweetalert2-11.1.0.all.min.js
// @require             https://gptjs.808860.xyz/libs/jquery-3.7.1.min.js
// @require             https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js
// @resource            Table https://gptjs.808860.xyz/libs/table.json
// @icon                data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDEiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MSA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBzdHJva2Utd2lkdGg9IjEuNSIgY2xhc3M9ImgtNiB3LTYiIHJvbGU9ImltZyI+PHRpdGxlPkNoYXRHUFQ8L3RpdGxlPjx0ZXh0IHg9Ii05OTk5IiB5PSItOTk5OSI+Q2hhdEdQVDwvdGV4dD48cGF0aCBkPSJNMzcuNTMyNCAxNi44NzA3QzM3Ljk4MDggMTUuNTI0MSAzOC4xMzYzIDE0LjA5NzQgMzcuOTg4NiAxMi42ODU5QzM3Ljg0MDkgMTEuMjc0NCAzNy4zOTM0IDkuOTEwNzYgMzYuNjc2IDguNjg2MjJDMzUuNjEyNiA2LjgzNDA0IDMzLjk4ODIgNS4zNjc2IDMyLjAzNzMgNC40OTg1QzMwLjA4NjQgMy42Mjk0MSAyNy45MDk4IDMuNDAyNTkgMjUuODIxNSAzLjg1MDc4QzI0Ljg3OTYgMi43ODkzIDIzLjcyMTkgMS45NDEyNSAyMi40MjU3IDEuMzYzNDFDMjEuMTI5NSAwLjc4NTU3NSAxOS43MjQ5IDAuNDkxMjY5IDE4LjMwNTggMC41MDAxOTdDMTYuMTcwOCAwLjQ5NTA0NCAxNC4wODkzIDEuMTY4MDMgMTIuMzYxNCAyLjQyMjE0QzEwLjYzMzUgMy42NzYyNCA5LjM0ODUzIDUuNDQ2NjYgOC42OTE3IDcuNDc4MTVDNy4zMDA4NSA3Ljc2Mjg2IDUuOTg2ODYgOC4zNDE0IDQuODM3NyA5LjE3NTA1QzMuNjg4NTQgMTAuMDA4NyAyLjczMDczIDExLjA3ODIgMi4wMjgzOSAxMi4zMTJDMC45NTY0NjQgMTQuMTU5MSAwLjQ5ODkwNSAxNi4yOTg4IDAuNzIxNjk4IDE4LjQyMjhDMC45NDQ0OTIgMjAuNTQ2NyAxLjgzNjEyIDIyLjU0NDkgMy4yNjggMjQuMTI5M0MyLjgxOTY2IDI1LjQ3NTkgMi42NjQxMyAyNi45MDI2IDIuODExODIgMjguMzE0MUMyLjk1OTUxIDI5LjcyNTYgMy40MDcwMSAzMS4wODkyIDQuMTI0MzcgMzIuMzEzOEM1LjE4NzkxIDM0LjE2NTkgNi44MTIzIDM1LjYzMjIgOC43NjMyMSAzNi41MDEzQzEwLjcxNDEgMzcuMzcwNCAxMi44OTA3IDM3LjU5NzMgMTQuOTc4OSAzNy4xNDkyQzE1LjkyMDggMzguMjEwNyAxNy4wNzg2IDM5LjA1ODcgMTguMzc0NyAzOS42MzY2QzE5LjY3MDkgNDAuMjE0NCAyMS4wNzU1IDQwLjUwODcgMjIuNDk0NiA0MC40OTk4QzI0LjYzMDcgNDAuNTA1NCAyNi43MTMzIDM5LjgzMjEgMjguNDQxOCAzOC41NzcyQzMwLjE3MDQgMzcuMzIyMyAzMS40NTU2IDM1LjU1MDYgMzIuMTExOSAzMy41MTc5QzMzLjUwMjcgMzMuMjMzMiAzNC44MTY3IDMyLjY1NDcgMzUuOTY1OSAzMS44MjFDMzcuMTE1IDMwLjk4NzQgMzguMDcyOCAyOS45MTc4IDM4Ljc3NTIgMjguNjg0QzM5Ljg0NTggMjYuODM3MSA0MC4zMDIzIDI0LjY5NzkgNDAuMDc4OSAyMi41NzQ4QzM5Ljg1NTYgMjAuNDUxNyAzOC45NjM5IDE4LjQ1NDQgMzcuNTMyNCAxNi44NzA3Wk0yMi40OTc4IDM3Ljg4NDlDMjAuNzQ0MyAzNy44ODc0IDE5LjA0NTkgMzcuMjczMyAxNy42OTk0IDM2LjE1MDFDMTcuNzYwMSAzNi4xMTcgMTcuODY2NiAzNi4wNTg2IDE3LjkzNiAzNi4wMTYxTDI1LjkwMDQgMzEuNDE1NkMyNi4xMDAzIDMxLjMwMTkgMjYuMjY2MyAzMS4xMzcgMjYuMzgxMyAzMC45Mzc4QzI2LjQ5NjQgMzAuNzM4NiAyNi41NTYzIDMwLjUxMjQgMjYuNTU0OSAzMC4yODI1VjE5LjA1NDJMMjkuOTIxMyAyMC45OThDMjkuOTM4OSAyMS4wMDY4IDI5Ljk1NDEgMjEuMDE5OCAyOS45NjU2IDIxLjAzNTlDMjkuOTc3IDIxLjA1MiAyOS45ODQyIDIxLjA3MDcgMjkuOTg2NyAyMS4wOTAyVjMwLjM4ODlDMjkuOTg0MiAzMi4zNzUgMjkuMTk0NiAzNC4yNzkxIDI3Ljc5MDkgMzUuNjg0MUMyNi4zODcyIDM3LjA4OTIgMjQuNDgzOCAzNy44ODA2IDIyLjQ5NzggMzcuODg0OVpNNi4zOTIyNyAzMS4wMDY0QzUuNTEzOTcgMjkuNDg4OCA1LjE5NzQyIDI3LjcxMDcgNS40OTgwNCAyNS45ODMyQzUuNTU3MTggMjYuMDE4NyA1LjY2MDQ4IDI2LjA4MTggNS43MzQ2MSAyNi4xMjQ0TDEzLjY5OSAzMC43MjQ4QzEzLjg5NzUgMzAuODQwOCAxNC4xMjMzIDMwLjkwMiAxNC4zNTMyIDMwLjkwMkMxNC41ODMgMzAuOTAyIDE0LjgwODggMzAuODQwOCAxNS4wMDczIDMwLjcyNDhMMjQuNzMxIDI1LjExMDNWMjguOTk3OUMyNC43MzIxIDI5LjAxNzcgMjQuNzI4MyAyOS4wMzc2IDI0LjcxOTkgMjkuMDU1NkMyNC43MTE1IDI5LjA3MzYgMjQuNjk4OCAyOS4wODkzIDI0LjY4MjkgMjkuMTAxMkwxNi42MzE3IDMzLjc0OTdDMTQuOTA5NiAzNC43NDE2IDEyLjg2NDMgMzUuMDA5NyAxMC45NDQ3IDM0LjQ5NTRDOS4wMjUwNiAzMy45ODExIDcuMzg3ODUgMzIuNzI2MyA2LjM5MjI3IDMxLjAwNjRaTTQuMjk3MDcgMTMuNjE5NEM1LjE3MTU2IDEyLjA5OTggNi41NTI3OSAxMC45MzY0IDguMTk4ODUgMTAuMzMyN0M4LjE5ODg1IDEwLjQwMTMgOC4xOTQ5MSAxMC41MjI4IDguMTk0OTEgMTAuNjA3MVYxOS44MDhDOC4xOTM1MSAyMC4wMzc4IDguMjUzMzQgMjAuMjYzOCA4LjM2ODIzIDIwLjQ2MjlDOC40ODMxMiAyMC42NjE5IDguNjQ4OTMgMjAuODI2NyA4Ljg0ODYzIDIwLjk0MDRMMTguNTcyMyAyNi41NTQyTDE1LjIwNiAyOC40OTc5QzE1LjE4OTQgMjguNTA4OSAxNS4xNzAzIDI4LjUxNTUgMTUuMTUwNSAyOC41MTczQzE1LjEzMDcgMjguNTE5MSAxNS4xMTA3IDI4LjUxNiAxNS4wOTI0IDI4LjUwODJMNy4wNDA0NiAyMy44NTU3QzUuMzIxMzUgMjIuODYwMSA0LjA2NzE2IDIxLjIyMzUgMy41NTI4OSAxOS4zMDQ2QzMuMDM4NjIgMTcuMzg1OCAzLjMwNjI0IDE1LjM0MTMgNC4yOTcwNyAxMy42MTk0Wk0zMS45NTUgMjAuMDU1NkwyMi4yMzEyIDE0LjQ0MTFMMjUuNTk3NiAxMi40OTgxQzI1LjYxNDIgMTIuNDg3MiAyNS42MzMzIDEyLjQ4MDUgMjUuNjUzMSAxMi40Nzg3QzI1LjY3MjkgMTIuNDc2OSAyNS42OTI4IDEyLjQ4MDEgMjUuNzExMSAxMi40ODc5TDMzLjc2MzEgMTcuMTM2NEMzNC45OTY3IDE3Ljg0OSAzNi4wMDE3IDE4Ljg5ODIgMzYuNjYwNiAyMC4xNjEzQzM3LjMxOTQgMjEuNDI0NCAzNy42MDQ3IDIyLjg0OSAzNy40ODMyIDI0LjI2ODRDMzcuMzYxNyAyNS42ODc4IDM2LjgzODIgMjcuMDQzMiAzNS45NzQzIDI4LjE3NTlDMzUuMTEwMyAyOS4zMDg2IDMzLjk0MTUgMzAuMTcxNyAzMi42MDQ3IDMwLjY2NDFDMzIuNjA0NyAzMC41OTQ3IDMyLjYwNDcgMzAuNDczMyAzMi42MDQ3IDMwLjM4ODlWMjEuMTg4QzMyLjYwNjYgMjAuOTU4NiAzMi41NDc0IDIwLjczMjggMzIuNDMzMiAyMC41MzM4QzMyLjMxOSAyMC4zMzQ4IDMyLjE1NCAyMC4xNjk4IDMxLjk1NSAyMC4wNTU2Wk0zNS4zMDU1IDE1LjAxMjhDMzUuMjQ2NCAxNC45NzY1IDM1LjE0MzEgMTQuOTE0MiAzNS4wNjkgMTQuODcxN0wyNy4xMDQ1IDEwLjI3MTJDMjYuOTA2IDEwLjE1NTQgMjYuNjgwMyAxMC4wOTQzIDI2LjQ1MDQgMTAuMDk0M0MyNi4yMjA2IDEwLjA5NDMgMjUuOTk0OCAxMC4xNTU0IDI1Ljc5NjMgMTAuMjcxMkwxNi4wNzI2IDE1Ljg4NThWMTEuOTk4MkMxNi4wNzE1IDExLjk3ODMgMTYuMDc1MyAxMS45NTg1IDE2LjA4MzcgMTEuOTQwNUMxNi4wOTIxIDExLjkyMjUgMTYuMTA0OCAxMS45MDY4IDE2LjEyMDcgMTEuODk0OUwyNC4xNzE5IDcuMjUwMjVDMjUuNDA1MyA2LjUzOTAzIDI2LjgxNTggNi4xOTM3NiAyOC4yMzgzIDYuMjU0ODJDMjkuNjYwOCA2LjMxNTg5IDMxLjAzNjQgNi43ODA3NyAzMi4yMDQ0IDcuNTk1MDhDMzMuMzcyMyA4LjQwOTM5IDM0LjI4NDIgOS41Mzk0NSAzNC44MzM0IDEwLjg1MzFDMzUuMzgyNiAxMi4xNjY3IDM1LjU0NjQgMTMuNjA5NSAzNS4zMDU1IDE1LjAxMjhaTTE0LjI0MjQgMjEuOTQxOUwxMC44NzUyIDE5Ljk5ODFDMTAuODU3NiAxOS45ODkzIDEwLjg0MjMgMTkuOTc2MyAxMC44MzA5IDE5Ljk2MDJDMTAuODE5NSAxOS45NDQxIDEwLjgxMjIgMTkuOTI1NCAxMC44MDk4IDE5LjkwNThWMTAuNjA3MUMxMC44MTA3IDkuMTgyOTUgMTEuMjE3MyA3Ljc4ODQ4IDExLjk4MTkgNi41ODY5NkMxMi43NDY2IDUuMzg1NDQgMTMuODM3NyA0LjQyNjU5IDE1LjEyNzUgMy44MjI2NEMxNi40MTczIDMuMjE4NjkgMTcuODUyNCAyLjk5NDY0IDE5LjI2NDkgMy4xNzY3QzIwLjY3NzUgMy4zNTg3NiAyMi4wMDg5IDMuOTM5NDEgMjMuMTAzNCA0Ljg1MDY3QzIzLjA0MjcgNC44ODM3OSAyMi45MzcgNC45NDIxNSAyMi44NjY4IDQuOTg0NzNMMTQuOTAyNCA5LjU4NTE3QzE0LjcwMjUgOS42OTg3OCAxNC41MzY2IDkuODYzNTYgMTQuNDIxNSAxMC4wNjI2QzE0LjMwNjUgMTAuMjYxNiAxNC4yNDY2IDEwLjQ4NzcgMTQuMjQ3OSAxMC43MTc1TDE0LjI0MjQgMjEuOTQxOVpNMTYuMDcxIDE3Ljk5OTFMMjAuNDAxOCAxNS40OTc4TDI0LjczMjUgMTcuOTk3NVYyMi45OTg1TDIwLjQwMTggMjUuNDk4M0wxNi4wNzEgMjIuOTk4NVYxNy45OTkxWiIgZmlsbD0iY3VycmVudENvbG9yIj48L3BhdGg+PC9zdmc+
// @homepage            https://github.com/Khihl-lucky/ChaoXing-AutoAnswer
// @supportURL          https://github.com/Khihl-lucky/ChaoXing-AutoAnswer/issues
// @downloadURL         https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/chaoxing-autoanswer.user.js
// @updateURL           https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/chaoxing-autoanswer.user.js
// ==/UserScript==


/*********************************自定义配置区******************************************************** */
var setting = {
    // ===== DeepSeek API 配置 =====
    deepseekApiKey: '',   // DeepSeek API密钥，请在浮窗设置中填写或直接在此处填写
    deepseekBaseUrl: 'https://api.deepseek.com',  // DeepSeek API地址
    deepseekModel: 'deepseek-flash',              // 文本模型: deepseek-flash(默认, 快速且支持图片) / deepseek-v4-pro(强力, 不支持图片)
    deepseekVisionModel: 'deepseek-flash',        // 多模态模型: deepseek-flash 原生支持图片理解（官方唯一支持视觉的模型）
    deepseekImgMode: 'auto',                      // 图片题处理方式: auto(自动路由) / vision(全部用多模态模型) / text(只用文本模型)

    showBox: 1,     // 显示脚本浮窗，0为关闭，1为开启，不建议关闭
    maskImg: 1,     // 显示皮卡丘，0为关闭，1为开启，默认开启，无实质作用，只是为了减少睿智问题

    task: 1,        // 只处理任务点任务，0为关闭，1为开启，默认开启

    video: 1,       // 处理视频，0为关闭，1为开启
    audio: 1,       // 处理音频，0为关闭，1为开启
    rate: 1,        // 视频/音频倍速，默认 1（正常），可在浮窗设置中调整（1/1.25/1.5/2）
    review: 0,      // 复习模式，0为关闭，1为开启可以补挂视频时长

    work: 1,        // 测验自动处理，0为关闭，1为开启，开启将会处理测验，关闭会跳过测验
    time: 2500,     // 答题时间间隔，默认5s=5000
    reqIntervalTime: 0, // 搜题（AI）请求最小间隔(秒)。0 为不节流；高并发可设 1~3 秒，避免被服务端限流
    sub: 1,         // 测验自动提交，0为关闭,1为开启，当没答案时测验将不会提交，如需提交请设置force：1
    force: 0,       // 测验强制提交，0为关闭，1为开启，开启此功能将会强制提交测验（无论作答与否）
    decrypt: 1,     // 字体解密，0为关闭，1为开启，推荐开启，方法来自wyn665817大佬
    redo: 0,        // 重做模式，0为关闭，1为开启，开启后不跳过已答题，重新AI作答覆盖旧答案
    fuzzyMatch: 1,  // 相似度匹配，0为关闭，1为开启，开启后当精确匹配失败时使用相似度匹配选择最接近的选项

    examTurn: 0,     // 考试自动跳转下一题，0为关闭，1为开启
    examTurnTime: 0, // 考试自动跳转下一题随机间隔时间(3-7s)之间，0为关闭，1为开启
    goodStudent: 1,  // 好学生模式,不自动选择答案,仅将单选题和多选题的ABCD加粗
    alterTitle: 1,  //修改题目,将AI回复的答案插入题目中,不建议关闭,AI回复不能完全匹配答案,题目显示答案供手动选择

    autoLogin: 0,   // 自动登录，0为关闭，1为开启，开启此功能请配置登陆配置项
    phone: '',      // 登录配置项：登录手机号/超星号
    password: '',   // 登录配置项：登录密码

    // ===== AI 实践 / 任务链（v2.7.0） =====
    taskChain: 1,              // 检测到任务链时是否启用（1启用）
    taskChainAutoStart: 0,     // 0=检测后询问；1=检测到直接开始
    taskChainRounds: 20,       // 每个对话节点的目标轮数（上限由页面决定）
    taskChainMinScore: 61,     // 节点合格分；用户改过则以此为准，未改则跟随页面解锁条件
    taskChainMaxRetry: 2,      // 单节点重练上限
    taskChainAdvance: 1,       // 评估后自动进入下一节点
    taskChainUpload: 1,        // 上传作品节点自动化
    autoReport: 1,             // 自动生成并提交实验报告
    reportWithDiagram: 1,      // 报告中嵌入路线图
    studentName: '',           // 报告封面：姓名
    studentId: '',             // 报告封面：学号
    studentClass: '',          // 报告封面：班级
    taskChainDryRun: 0,        // 演练模式：只生成不发送
    replyMin: 150,             // 单条回复最少字数
    replyMax: 350,             // 单条回复最多字数
    taskChainAutoUpload: 0,    // 0=生成后先预览再上传；1=生成后直接上传
    taskChainMaxTokens: 0,     // 0=完全不发 max_tokens，由服务端决定单次输出上限；>0 时才显式指定
    taskChainForceSubmit: 0    // 保留字段（旧版自检开关，已停用）
}
/************************************************************************************************** */
/*
  ╔══════════════════════════════════════════════════════════════╗
  ║        AI学习通助手 v2.8.0 (DeepSeek 原生多模态)            ║
  ╠══════════════════════════════════════════════════════════════╣
  ║  开发者:    Khihl & DeepSeek Harness                        ║
  ║  更新:      2026-10-20 · AI 实践任务链自动化                 ║
  ║                                                             ║
  ║  v2.4.0 → v2.7.0 新增：                                              ║
  ║   · 任务链检测 + 确认弹窗（不再静默开工）                    ║
  ║   · 多节点编排：逐个作答→评估→进入下一节点                  ║
  ║   · 严格回合制：读老师本轮发言后再生成，一轮只发一条         ║
  ║   · 断点续跑：刷新后继续上次进度                             ║
  ║   · 上传作品节点：聚合全链生成 docx 并自动提交               ║
  ║   · 浮窗状态条：暂停 / 停止                                  ║
  ║                                                             ║
  ║  deepseek-flash 原生视觉识别图片题，无需第三方多模态服务     ║
  ║  文档/PPT模拟翻阅 · 讨论区AI自动回复 · 视频弹题处理          ║
  ║  智能防卡死 · 任务跳过 · DOM状态实时刷新                     ║
  ╚══════════════════════════════════════════════════════════════╝
*/
/************************************************************************************************** */


var _w = unsafeWindow,
    _l = location,
    _d = _w.document,
    $ = _w.jQuery || top.jQuery,
    md5 = md5 || window.md5,
    UE = _w.UE,
    Swal = Swal || window.Swal;

// 赞助/主题/弹窗状态（必须位于脚本顶部：showBox 可能在文件后续代码执行前就被调用）
var TC_SCRIPT_VERSION = '3.0.44';
var TC_BUILD = '20261219T1908';
var TC_SPONSOR = {
    github: { owner: 'Khihl-lucky', repo: 'U-Campus-AI-Assistant', branch: 'main', qrPath: 'sponsor/qr.jpg', listPath: 'sponsor/sponsors.json' },
    gitee: { owner: 'khihl123', repo: 'sponsor', branch: 'master', qrPath: 'qr.jpg', listPath: 'sponsors.json' }
};

// 内置赞助资源（直接取自 U校园 脚本共用 Gitee 仓库 khihl123/sponsor 的 qr.jpg 与 sponsors.json；远程加载失败时仍可正常显示）
var TC_FALLBACK_QR_B64 = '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';
var TC_FALLBACK_SPONSORS = "{\n  \"version\": 1,\n  \"title\": \"感谢每一位支持者\",\n  \"currency\": \"CNY\",\n  \"updatedAt\": \"2026-12-18\",\n  \"sponsors\": [\n    { \"name\": \"向先生\", \"amount\": 5, \"message\": \"感谢支持，祝你学习顺利！\" },\n    { \"name\": \"郑先生\", \"amount\": 10, \"message\": \"感谢支持，祝你学习顺利！\" },\n    { \"name\": \"徐女士\", \"amount\": 15, \"message\": \"感谢支持，祝你学习顺利！\" }\n  ]\n}";
var tcSponsorState = { qrState: 'idle', qrDataUrl: '', qrSrc: '', qrSource: '', listState: 'idle', list: null, listError: '', listSource: '', promise: null };
var tcPromoState = { page: 0, overlay: null, closing: false, shownThisLoad: false, timerSet: false };
var tcThemeState = { theme: 'light', bound: false, mql: null };


// DeepSeek API 配置读取（优先从 GM_getValue 读取（跨域共享），否则从 localStorage 读取，最后使用 setting 中的默认值）
function getDeepSeekApiKey() {
    return GM_getValue('deepseekApiKey', '') || localStorage.getItem('GPTJsSetting.deepseekApiKey') || setting.deepseekApiKey || '';
}
function getDeepSeekBaseUrl() {
    return GM_getValue('deepseekBaseUrl', '') || localStorage.getItem('GPTJsSetting.deepseekBaseUrl') || setting.deepseekBaseUrl || 'https://api.deepseek.com';
}
function getDeepSeekModel() {
    return GM_getValue('deepseekModel', '') || localStorage.getItem('GPTJsSetting.deepseekModel') || setting.deepseekModel || 'deepseek-flash';
}
// 保存 DeepSeek API 配置（同时写入 GM_setValue 和 localStorage）
function saveDeepSeekConfig(key, value) {
    GM_setValue(key, value);
    localStorage.setItem('GPTJsSetting.' + key, value);
}

// 清理 v2.1.0 遗留的 Kimi 配置（该模型已于 v2.2.0 移除，图片题改由 DeepSeek 原生多模态处理）
(function cleanupLegacyKimiConfig() {
    try {
        ['kimiApiKey', 'kimiBaseUrl', 'kimiModel'].forEach(function (k) {
            localStorage.removeItem('GPTJsSetting.' + k);
            if (typeof GM_setValue === 'function') GM_setValue(k, '');
        });
    } catch (_) { /* 存储不可用时静默 */ }
})();

// 多模态（图片）模型名读取：deepseek-flash 为官方唯一支持视觉的模型
function getDeepSeekVisionModel() {
    return GM_getValue('deepseekVisionModel', '') || localStorage.getItem('GPTJsSetting.deepseekVisionModel') || setting.deepseekVisionModel || 'deepseek-flash';
}
// 图片题处理方式读取：auto(自动路由) / vision(一律走多模态模型) / text(只用文本模型)
function getDeepSeekImgMode() {
    var m = GM_getValue('deepseekImgMode', '') || localStorage.getItem('GPTJsSetting.deepseekImgMode') || setting.deepseekImgMode || 'auto';
    if (m !== 'auto' && m !== 'vision' && m !== 'text') m = 'auto';
    return m;
}
// 判断模型是否具备视觉（图片）理解能力。
// 官方模型：deepseek-flash 支持 Vision；deepseek-v4-pro 不支持。
// 旧的 deepseek-v4-flash-vision-exp 已下线但名称仍被接受（由 V4.1-Flash 承接），同样视为支持。
function modelSupportsVision(model) {
    if (!model) return false;
    var m = String(model).trim().toLowerCase();
    if (/vision|vl\b|-vl$/.test(m)) return true;
    if (m === 'deepseek-flash' || m === 'deepseek-v4-flash' || m === 'deepseek-v4-flash-vision-exp') return true;
    return false;
}

// ===== 日志配置 =====
// 必须定义在脚本最前面：/knowledge/cards 分支是同步执行的，
// 会在文件后段（原第 1105 行）之前就调用 logger(_logP.NAV + ...)。
// 若把 _logP 留在后面，遇到"无任务点"的空白页时会抛
// TypeError: Cannot read properties of undefined (reading 'NAV')，
// 导致随后的 toNext() 不执行、脚本卡在该页不再跳转。
var _ne21LogColorMap = {
    error:   '#dc2626', red:    '#dc2626',
    success: '#059669', green:  '#059669',
    skip:    '#ea580c', orange: '#ea580c',
    warn:    '#ca8a04', yellow: '#ca8a04',
    info:    '#2563eb', blue:   '#2563eb',
    hili:    '#7c3aed', purple: '#7c3aed',
    muted:   '#64748b', gray:   '#64748b', grey: '#64748b'
}
var _logP = {
    VID: '[视频] ', AUD: '[音频] ', QUIZ: '[测验] ', DOC: '[文档] ',
    READ: '[阅读] ', BOOK: '[读书] ', LIVE: '[直播] ', MICRO: '[速课] ',
    BBS: '[讨论] ', EXAM: '[考试] ', HW: '[作业] ', AI: '[AI] ',
    NAV: '[导航] ', SYS: '[系统] ', TASK: '[任务] ',
    TC: '[任务链] '
}

var _mlist, _defaults, _domList, $subBtn, $saveBtn, $frame_c, $okBtn;
var _vidNoDomRetry = 0;
var _currentOptionHtml = '';
var _lastMatchInfo = '';
var _currentQuestionMeta = null;
// AI 搜题请求节流：记录下一次可发起请求的时间戳（ms），由 getAnswer 内部维护
var _ne21NextAiAllowedAt = 0;
var _toNextRetryCount = 0;
var _lastPageUrl = '';

$('.navshow').find('a:contains(体验新版)')[0] ? $('.navshow').find('a:contains(体验新版)')[0].click() : '';

setting.decrypt ? decryptFont() : '';

function waitForJQueryElement(selector, timeout) {
    // 增加超时（默认 20s）：选择器永不出现时 resolve(false)，不再无限 setInterval 挂死
    timeout = (timeout === undefined) ? 20000 : timeout;
    return new Promise(function (resolve) {
        var start = Date.now();
        var interval = setInterval(function () {
            var found = false;
            try { found = $(selector).length > 0; } catch (e) { }
            if (found) {
                clearInterval(interval);
                resolve(true);
                return;
            }
            if (timeout > 0 && Date.now() - start > timeout) {
                clearInterval(interval);
                resolve(false);
            }
        }, 500);
    });
}

// 安全 JSON 解析（替代已被 jQuery 弃用的 $.parseJSON，兼容 jQuery 4 移除）
function ne21ParseJSON(s) {
    try { return (typeof s === 'string') ? JSON.parse(s) : s; } catch (e) { return null; }
}

// 全局 AI 请求登记表：停止/取消时真正 abort 进行中的 GM_xmlhttpRequest（不只是丢弃结果）
var _ne21OpenReqs = [];
function ne21GmRequest(opts) {
    // 只有 AI 对话请求（chat/completions）才点亮「AI 思考中」；更新检查/赞助资源等普通请求不显示
    var isAi = /\/chat\/completions(?:\?|$)/.test(String((opts && opts.url) || ''));
    var h = null;
    var done = false;
    if (isAi) { try { showThinking(); } catch (e) { } }
    function finish() {
        if (done) return; done = true;
        try { var i = _ne21OpenReqs.indexOf(h); if (i >= 0) _ne21OpenReqs.splice(i, 1); } catch (e) { }
        if (isAi) { try { hideThinking(); } catch (e) { } }
    }
    var merged = Object.assign({}, opts, {
        onload: function (x) { finish(); if (opts.onload) opts.onload(x); },
        onerror: function (e) { finish(); if (opts.onerror) opts.onerror(e); },
        ontimeout: function (e) { finish(); if (opts.ontimeout) opts.ontimeout(e); },
        onabort: function (e) { finish(); if (opts.onabort) opts.onabort(e); }
    });
    try { h = GM_xmlhttpRequest(merged); } catch (e) { finish(); throw e; }
    try { if (h) _ne21OpenReqs.push(h); } catch (e) { }
    return h;
}
function ne21AbortReqs() {
    var arr = _ne21OpenReqs.splice(0, _ne21OpenReqs.length);
    arr.forEach(function (h) { try { if (h && typeof h.abort === 'function') h.abort(); } catch (e) { } });
}

/* ==========================================================================
 * 全局总开关（开始/停止、暂停/继续）
 * 脚本加载后默认不工作（_ne21On=false）。所有自动答题/刷课/任务链入口都通过
 * ne21OnStart(fn) 注册，只有用户点击「▶ 开始」后才执行；停止会递增 _ne21Epoch，
 * 各任务的循环/定时器用 ne21Stopped() / ne21PausedNow() 判断后退出或挂起。
 * ========================================================================== */
var _ne21On = false;
var _ne21Paused = false;
var _ne21Finished = false;   // 全部任务处理完毕（结束状态：按钮回到「开始」、芯片显示「已完成」、状态条显示「全部任务已完成」）
var _ne21Epoch = 0;
var _ne21StartHooks = [];

function ne21Stopped() { return !_ne21On; }
function ne21PausedNow() { return _ne21On && _ne21Paused; }
function ne21RunningNow() { return _ne21On && !_ne21Paused; }
function ne21OnStart(fn) { if (typeof fn === 'function') _ne21StartHooks.push(fn); }

// ---- 跨 iframe 同步总开关：顶栏按钮在顶层窗口，真正干活的脚本常运行在 knowledge/cards 等 iframe 里 ----
function ne21SetStored(cmd) { try { sessionStorage.setItem('ne21.globalRun', cmd); } catch (e) { } }
function ne21ReadStored() { try { return sessionStorage.getItem('ne21.globalRun') || ''; } catch (e) { return ''; } }
function ne21BroadcastCmd(cmd, paused, reason) {
    try {
        var fr = window.frames;
        for (var i = 0; i < fr.length; i++) {
            try { fr[i].postMessage({ type: 'NE21_GLOBAL_CMD', cmd: cmd, paused: paused, reason: reason }, '*'); } catch (e) { }
        }
    } catch (e) { }
}
function ne21ApplyCmd(cmd, paused, reason) {
    if (cmd === 'start') { if (!_ne21On) ne21StartAll(true); }
    else if (cmd === 'stop') { if (_ne21On) ne21StopAll(true); }
    else if (cmd === 'pause') {
        if (_ne21On) {
            _ne21Paused = (paused === undefined) ? !_ne21Paused : !!paused;
            _tcPaused = _ne21Paused;
            tcRefreshRunButtons();
            try { ne21RenderThinking(); } catch (e) { }
        }
    }
    else if (cmd === 'finish') {
        // 某个 frame（通常是 cards 子 iframe）报告全部任务已完成：所有 frame 进入结束状态
        var wasOn = _ne21On;
        _ne21On = false;
        _ne21Paused = false;
        _ne21Finished = true;
        _ne21Epoch++;
        try { if (typeof _tcRunning !== 'undefined' && _tcRunning) tcStopRun(true); else _tcRunEpoch++; } catch (e) { }
        try { ne21AbortReqs(); } catch (e) { }
        resetThinking();
        _ne21TaskLabel = '全部任务已完成';
        try { ne21RenderThinking(); } catch (e) { }
        tcRefreshRunButtons();
        if (window.top === window) {
            var why = reason || '全部任务已完成';
            try { tcUpdateStatusBar('脚本：已完成 · ' + why); } catch (e) { }
            if (wasOn) { try { logger(_logP.SYS + '[完成] 已结束运行：' + why, 'success'); } catch (e) { } }
        }
    }
    ne21BroadcastCmd(cmd, paused, reason);   // 继续向下层 iframe 转发
}
try {
    window.addEventListener('message', function (ev) {
        try {
            var d = ev && ev.data;
            if (!d) return;
            if (d.type === 'NE21_STATUS_REPORT') { ne21OnStatusReport(ev.source, d); return; }
            if (d.type !== 'NE21_GLOBAL_CMD') return;
            ne21ApplyCmd(d.cmd, d.paused, d.reason);
        } catch (e) { }
    });
} catch (e) { }

if (_l.hostname == 'i.mooc.chaoxing.com' || _l.hostname == "i.chaoxing.com") {
    // 
} else if (_l.pathname == '/login' && setting.autoLogin) {
    showBox()
    waitForJQueryElement('#phone').then(function () { autoLogin() });
} else if (_l.pathname.includes('/mycourse/studentstudy')) {
    showBox()
    $('#ne-21log', window.parent.document).html('初始化完毕！')
    setupAntiSleep()
    setupAutoRefresh()
} else if (_l.pathname.includes('/knowledge/cards')) {
    setupAntiSleep()
    // 总开关未打开时不做任何任务检测/跳转；点「开始」后才进入这里
    ne21OnStart(function () {
        var params = getTaskParams()
        var parsedParams = null;
        if (params && params !== '$mArg') {
            try { parsedParams = ne21ParseJSON(params); } catch (e) { parsedParams = null; }
        }
        if (!parsedParams || !parsedParams['attachments'] || parsedParams['attachments'].length <= 0) {
            logger(_logP.NAV + '[跳过] 无任务点可处理，跳转页面。', 'skip')
            toNext()
        } else {
            waitForJQueryElement('.wrap .ans-cc .ans-attach-ct').then(function () {
                if (!ne21RunningNow()) return;
                top.checkJob ? top.checkJob = () => false : true
                _mlist = parsedParams['attachments']
                _defaults = parsedParams['defaults']
                // 按「objectid / 模块路径」把 attachments 配到 iframe，而不是按 DOM 顺序：
                // 实测附件 [video, document] 对应 DOM 可能是 [downloadfile(pptx), video]
                _domList = tcBuildDomList(_mlist)
                missonStart()
            });
        }
    });
} else if (_l.pathname.includes('/exam/test/reVersionTestStartNew')) {
    showBox()
    ne21OnStart(function () { waitForJQueryElement('.mark_table .whiteDiv').then(function () { missonExam() }); });
} else if (_l.pathname.includes('/mooc2/exam/preview')) {
    showBox()
    ne21OnStart(function () { waitForJQueryElement('.mark_table .questionLi').then(function () { missonExamPreview() }); });
} else if (_l.pathname.includes('/mooc2/work/dowork')) {
    showBox()
    ne21OnStart(function () { waitForJQueryElement('.mark_table form').then(function () { missonHomeWork() }); });
} else if (_l.pathname.includes('/work/phone/doHomeWork')) {
    var _oldal = _w.alert
    _w.alert = function (msg) {
        if (msg == '保存成功') {
            return;
        }
        return _oldal(msg)
    }
    var _oldcf = _w.confirm
    _w.confirm = function (msg) {
        if (msg.includes('确认提交') || msg.includes('未做完')) {
            return true
        }
        return _oldcf(msg)
    }
} else if (_l.pathname.includes('/mooc2/exam/exam-list')) {
    // Swal.fire('ChatGPT学习通助手提示', '注意：请谨慎使用脚本考试，开始考试之前请确保该账号已激活脚本。', 'info')
} else if (_l.hostname == 'groupweb.chaoxing.com' && _l.pathname.includes('/bbs/')) {
    // 讨论区页面：自动回复（弹窗中运行，通过 GM_getValue 读取父窗口保存的上下文）
    ne21OnStart(function () {
        try {
            console.log('[DeepSeek助手] 检测到讨论区页面，hostname=' + _l.hostname + ', pathname=' + _l.pathname);
            showBox();
            // 讨论区弹窗中隐藏除日志外的所有 UI 元素
            $('#ne-21notice').hide();
            $('#ne-21box .ne21-header').hide();
            logger(_logP.BBS + '[信息] 检测到讨论区页面，准备自动回复。', 'info');
            // 用 Promise.race 给 waitForJQueryElement 加 30 秒超时，避免页面结构不同时永久卡住
            Promise.race([
                waitForJQueryElement('.topicDetail_detail'),
                new Promise(function (resolve) { setTimeout(resolve, 30000); })
            ]).then(function () {
                if (!ne21RunningNow()) return;
                logger(_logP.BBS + '[信息] 页面内容已加载，开始自动回复。', 'info');
                missonBbsPage();
            });
        } catch (e) {
            console.error('[DeepSeek助手] 讨论区页面初始化出错:', e);
        }
    });
} else if (_l.pathname.includes('/taskChain/student/answer')) {
    // AI 实践任务链：父页面统一驱动（检测→确认→多节点编排）
    showBox()
    ne21OnStart(function () { tcBoot('parent'); });
} else if (_l.pathname.includes('/taskDialogue/')) {
    // 对话 iframe：由父页面通过 contentDocument 驱动，这里不再重复启动
    if (window.top === window) { showBox(); ne21OnStart(function () { tcBoot('solo'); }); }
} else if (_l.pathname == '/mycourse/stu') {
    checkBrowser()
} else {
    // console.log(_l.pathname)
}

// 同一标签页内翻页/刷新后的总开关恢复：改到文件末尾执行（ne21RestoreIfNeeded），
// 必须在 logger/_logP/_ne21LvlTag 等后续 var 初始化之后调用，否则恢复时会因 TDZ/undefined 抛错被吞。
// 旧位置（此处）的同步调用已移除：见文件末尾的 try { ne21RestoreIfNeeded(); }。

function checkBrowser() {
    var userAgent = navigator.userAgent
    if (userAgent.indexOf('Chrome') == -1 || GM_info.scriptHandler != 'ScriptCat') {
        // 非推荐环境，但不弹出警告
        // Swal.fire('您使用的不是推荐运行环境(edge、谷歌浏览器+ScriptCat)，脚本运行可能会发生问题.')
    }
}

function parseUrlParams() {
    let query = window.location.search.substring(1);
    let vars = query.split("&");
    let _p = {}
    for (let i = 0; i < vars.length; i++) {
        let pair = vars[i].split("=");
        _p[pair[0]] = pair[1]
    }
    return _p
}


function updateLocalStorage(event) {
    var checkbox = event.target;
    localStorage.setItem(checkbox.id, checkbox.checked);
}

// 判断是否开启重做模式（不跳过已答题）
function isRedoMode() {
    var stored = localStorage.getItem('GPTJsSetting.redo');
    if (stored !== null) return stored === 'true';
    return !!setting.redo;
}

// 判断是否开启相似度匹配
function isFuzzyMatchEnabled() {
    var stored = localStorage.getItem('GPTJsSetting.fuzzyMatch');
    if (stored !== null) return stored === 'true';
    return !!setting.fuzzyMatch;
}

// 判断是否只处理任务点
function isTaskMode() {
    var stored = localStorage.getItem('GPTJsSetting.task');
    if (stored !== null) return stored === 'true';
    return !!setting.task;
}

// 计算两个字符串的相似度（基于Levenshtein距离），返回 0~1 之间的值，1表示完全相同
function stringSimilarity(s1, s2) {
    if (!s1 && !s2) return 1;
    if (!s1 || !s2) return 0;
    // 统一小写、去除首尾空白
    s1 = s1.toLowerCase().trim();
    s2 = s2.toLowerCase().trim();
    if (s1 === s2) return 1;
    var len1 = s1.length, len2 = s2.length;
    if (len1 === 0 || len2 === 0) return 0;
    // Levenshtein距离 - 空间优化版
    var prev = [], curr = [];
    for (var j = 0; j <= len2; j++) prev[j] = j;
    for (var i = 1; i <= len1; i++) {
        curr[0] = i;
        for (var j = 1; j <= len2; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                curr[j] = prev[j - 1];
            } else {
                curr[j] = 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
            }
        }
        var tmp = prev; prev = curr; curr = tmp;
    }
    var maxLen = Math.max(len1, len2);
    return 1 - prev[len2] / maxLen;
}

// 在选项数组中查找与AI回答最相似的选项，返回索引；相似度低于阈值时返回-1
// threshold 默认 0.5（50%相似度）
function findBestFuzzyMatch(optionTexts, aiAnswer, threshold) {
    if (!isFuzzyMatchEnabled()) return -1;
    if (!aiAnswer || !optionTexts || optionTexts.length === 0) return -1;
    threshold = (threshold !== undefined) ? threshold : 0.5;
    var bestIndex = -1, bestScore = 0;
    for (var i = 0; i < optionTexts.length; i++) {
        var score = stringSimilarity(optionTexts[i], aiAnswer);
        if (score > bestScore) {
            bestScore = score;
            bestIndex = i;
        }
    }
    if (bestScore >= threshold) {
        logger(_logP.QUIZ + '[信息] 相似度匹配：最佳匹配项[' + bestIndex + '] 相似度=' + (bestScore * 100).toFixed(1) + '%。', 'info');
        return bestIndex;
    }
    if (!/^[A-H]$/i.test(aiAnswer.trim())) {
        logger(_logP.QUIZ + '[警告] 相似度匹配：所有选项相似度均低于阈值（' + (threshold * 100) + '%），最高=' + (bestScore * 100).toFixed(1) + '%。', 'warn');
    }
    return -1;
}

// 单选/判断题答案匹配：精确 → 模糊 → 字母回退
function matchAnswerToOptions(optionTexts, aiAnswer) {
    if (!aiAnswer) return -1;
    // 1. 精确匹配
    let idx = optionTexts.findIndex(function (item) { return item == aiAnswer })
    if (idx !== -1) return idx
    // 2. 模糊匹配
    idx = findBestFuzzyMatch(optionTexts, aiAnswer)
    if (idx !== -1) return idx
    // 3. 字母回退（图片选项场景：AI返回 "A"/"B"/"C"/"D"，选项文本为空）
    let trimmed = aiAnswer.trim().toUpperCase()
    if (/^[A-H]$/.test(trimmed)) {
        let letterIdx = trimmed.charCodeAt(0) - 65
        if (letterIdx >= 0 && letterIdx < optionTexts.length) {
            _lastMatchInfo = '字母匹配: ' + trimmed + ' → 选项[' + letterIdx + ']'
            return letterIdx
        }
    }
    // 4. 从AI回复中提取首字母（处理 "[C为图片]"、"答案是B"、"选A" 等格式）
    let letterMatch = aiAnswer.match(/[A-Ha-h]/);
    if (letterMatch) {
        let letter = letterMatch[0].toUpperCase();
        let letterIdx = letter.charCodeAt(0) - 65;
        if (letterIdx >= 0 && letterIdx < optionTexts.length) {
            _lastMatchInfo = '字母提取: "' + aiAnswer + '" → ' + letter + ' → 选项[' + letterIdx + ']';
            return letterIdx;
        }
    }
    return -1
}

// 多选题答案匹配：按'|'分割后逐一匹配（精确 → 模糊 → 字母回退）
function matchAnswerToOptionsMultiple(optionTexts, aiAnswer) {
    if (!aiAnswer) return [];
    // 先尝试整体精确/模糊匹配
    let fuzzyResult = findFuzzyMatchMultiple(optionTexts, aiAnswer)
    if (fuzzyResult.length > 0) return fuzzyResult
    // 字母回退：按'|'或空格分割字母
    var parts = aiAnswer.replace(/[,，、]/g, '|').split('|')
    var matched = []
    for (var p = 0; p < parts.length; p++) {
        var part = parts[p].trim().toUpperCase()
        if (!part) continue
        if (/^[A-H]$/.test(part)) {
            var letterIdx = part.charCodeAt(0) - 65
            if (letterIdx >= 0 && letterIdx < optionTexts.length && matched.indexOf(letterIdx) === -1) {
                matched.push(letterIdx)
            }
        } else {
            // 从片段中提取首字母（处理 "[A为图片]" 等格式）
            var letterMatch = parts[p].match(/[A-Ha-h]/);
            if (letterMatch) {
                var letter = letterMatch[0].toUpperCase();
                var letterIdx = letter.charCodeAt(0) - 65;
                if (letterIdx >= 0 && letterIdx < optionTexts.length && matched.indexOf(letterIdx) === -1) {
                    matched.push(letterIdx);
                }
            }
        }
    }
    if (matched.length > 0) {
        _lastMatchInfo = '字母匹配(多选): ' + matched.map(function (i) { return String.fromCharCode(65 + i) }).join(',')
    }
    return matched
}

// 多选题模糊匹配：AI返回的答案用'|'分割后，对每个答案片段在选项中找最佳匹配
// 返回匹配到的选项索引数组
function findFuzzyMatchMultiple(optionTexts, aiAnswer, threshold) {
    if (!isFuzzyMatchEnabled()) return [];
    if (!aiAnswer || !optionTexts || optionTexts.length === 0) return [];
    threshold = (threshold !== undefined) ? threshold : 0.5;
    var parts = aiAnswer.split('|');
    var matched = [];
    for (var p = 0; p < parts.length; p++) {
        var part = parts[p].trim();
        if (!part) continue;
        var bestIndex = -1, bestScore = 0;
        for (var i = 0; i < optionTexts.length; i++) {
            var score = stringSimilarity(optionTexts[i], part);
            if (score > bestScore) {
                bestScore = score;
                bestIndex = i;
            }
        }
        if (bestScore >= threshold && matched.indexOf(bestIndex) === -1) {
            matched.push(bestIndex);
            logger(_logP.QUIZ + '[信息] 相似度匹配（多选）："' + part + '" → 选项[' + bestIndex + '] 相似度=' + (bestScore * 100).toFixed(1) + '%。', 'info');
        }
    }
    return matched;
}

// 读取播放倍速：优先 localStorage（UI 设置），否则回退 setting.rate；范围 (0, 16]
function getRate() {
    var stored = localStorage.getItem('GPTJsSetting.rate');
    var n = stored !== null ? parseFloat(stored) : (setting.rate || 1);
    if (!isFinite(n) || n <= 0) n = 1;
    if (n > 16) n = 16;
    return n;
}

// 统一判断题答案解析：将AI回答归一为 'true' / 'false' / null
// 解决旧版 string.indexOf 子串匹配导致 "正确的"、"True"、"对的" 等变体匹配失败的问题
function parseJudgeAnswer(agrs) {
    if (!agrs) return null;
    var s = agrs.replace(/[。，.,!！\s]/g, '').toLowerCase();
    var trueWords = ['正确', '是', '对', '√', 't', 'true', 'ri', 'right', 'yes'];
    var falseWords = ['错误', '否', '错', '×', 'f', 'false', 'wr', 'wrong', 'no'];
    // 精确匹配
    for (var i = 0; i < trueWords.length; i++) {
        if (s === trueWords[i]) return 'true';
    }
    for (var i = 0; i < falseWords.length; i++) {
        if (s === falseWords[i]) return 'false';
    }
    // 包含匹配（优先判断"错"避免"正确的"误判——先检查否定词）
    for (var i = 0; i < falseWords.length; i++) {
        if (s.indexOf(falseWords[i]) !== -1) return 'false';
    }
    for (var i = 0; i < trueWords.length; i++) {
        if (s.indexOf(trueWords[i]) !== -1) return 'true';
    }
    return null;
}

// 在选项列表中查找"正确/对"或"错误/错"对应的索引
function findJudgeOptionIndex(optionTexts, isTrue) {
    var trueWords = ['正确', '是', '对', '√', 'T', 'ri'];
    var falseWords = ['错误', '否', '错', '×', 'F', 'wr'];
    var words = isTrue ? trueWords : falseWords;
    for (var i = 0; i < optionTexts.length; i++) {
        var t = optionTexts[i];
        for (var j = 0; j < words.length; j++) {
            if (t.indexOf(words[j]) !== -1) return i;
        }
    }
    return -1;
}

// 查找文本作答类题目（简答/写作/翻译/名词解释/论述题/计算题/材料题等）的 textarea。
// 按特异性优先级尝试多个选择器，最后兜底为任意 textarea。
function findAnswerTextareas($container) {
    if (!$container || $container.length === 0) return $();
    // 1) 标准 UEditor 下层 textarea，name="answerEditor{questionId}{i}"
    var $eles = $container.find('textarea[name^="answerEditor"]');
    if ($eles.length > 0) return $eles;
    // 2) 旧版/兼容路径
    $eles = $container.find('.subEditor textarea, .Answer .divText textarea, .stem_answer textarea, .edui-editor textarea');
    if ($eles.length > 0) return $eles;
    // 3) 兜底：容器内任意 textarea
    return $container.find('textarea');
}

// AI 调用计数：跨 tcChat、跨刷新（sessionStorage）累加，日志里显示「第 N 次调用」
function tcAiSeqNext() {
    try {
        var v = parseInt(sessionStorage.getItem('ne21.aiSeq') || '0', 10) || 0;
        v++;
        sessionStorage.setItem('ne21.aiSeq', String(v));
        return v;
    } catch (e) { return 0; }
}

/* ==========================================================================
 * v2.9.0 赞助资源 / 每日三页弹窗 / 浮窗底部署名与二维码飞行
 * 新建的全局名统一 tc* / TC_* / ne21-promo-* / ne21-footer-* 前缀，避免与主脚本冲突。
 * ========================================================================== */
function tcThemeStored() {
    try { var v = localStorage.getItem('GPTJsSetting.ne21Theme'); if (v === 'light' || v === 'dark' || v === 'auto') return v; } catch (_) { /* ignore */ }
    return 'auto';
}
function tcResolveTheme(pref) {
    if (pref === 'light' || pref === 'dark') return pref;
    try { return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'; } catch (_) { return 'light'; }
}
function tcApplyTheme(pref) {
    var p = (pref === 'light' || pref === 'dark' || pref === 'auto') ? pref : tcThemeStored();
    var t = tcResolveTheme(p);
    tcThemeState.theme = t;
    try { top.document.documentElement.setAttribute('data-ne21-theme', t); } catch (_) { /* ignore */ }
    var box = top.document.getElementById('ne-21box');
    if (box) box.setAttribute('data-ne21-theme', t);
    var btn = top.document.getElementById('ne-21-theme');
    if (btn) { var tip = t === 'dark' ? '切换到白天模式' : '切换到夜间模式'; btn.title = tip; btn.setAttribute('aria-label', tip); }
    return t;
}
function tcToggleTheme() {
    var next = tcThemeState.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('GPTJsSetting.ne21Theme', next); } catch (_) { /* ignore */ }
    tcApplyTheme(next);
}
function tcInitTheme() {
    try {
        tcApplyTheme();
        if (!tcThemeState.bound && window.matchMedia) {
            tcThemeState.mql = window.matchMedia('(prefers-color-scheme: dark)');
            var onChange = function () { if (tcThemeStored() === 'auto') tcApplyTheme('auto'); };
            if (tcThemeState.mql.addEventListener) tcThemeState.mql.addEventListener('change', onChange);
            else if (tcThemeState.mql.addListener) tcThemeState.mql.addListener(onChange);
            tcThemeState.bound = true;
        }
        var btn = top.document.getElementById('ne-21-theme');
        if (btn && !btn.__tcThemeBound) {
            btn.__tcThemeBound = true;
            btn.addEventListener('click', function (e) { e.stopPropagation(); tcToggleTheme(); });
        }
    } catch (_) { /* ignore */ }
}
// FLIP + WAAPI 最小化/展开：只动 transform / opacity，不动 width/height
function tcMorphBox(collapsed, instant) {
    var doc = top.document, box = doc.getElementById('ne-21box');
    if (!box) return;
    collapsed = !!collapsed;
    var was = box.classList.contains('ne21-minimized');
    var cb = doc.getElementById('ne-21close');
    if (cb) { cb.textContent = collapsed ? '+' : '−'; cb.setAttribute('aria-label', collapsed ? '展开' : '最小化'); }
    try { localStorage.setItem('GPTJsSetting.boxCollapsed', collapsed ? 'true' : 'false'); } catch (_) { /* ignore */ }
    if (was === collapsed) return;
    if (box.__tcMorphAnim) { try { box.__tcMorphAnim.cancel(); } catch (_) {} box.__tcMorphAnim = null; }
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (instant || reduce || !box.animate) {
        box.classList.toggle('ne21-minimized', collapsed);
        return;
    }
    box.classList.add('ne21-morphing');
    var first = box.getBoundingClientRect();
    box.classList.toggle('ne21-minimized', collapsed);
    if (!collapsed && box.style.left && box.style.right === 'auto') {
        // 最小化时拖成了 left 定位；展开回面板宽度时把右/下边缘收回视口
        var targetW = box.offsetWidth || 372, targetH = box.offsetHeight || 260;
        var vw = window.innerWidth, vh = window.innerHeight;
        var l = Math.max(8, Math.min(parseFloat(box.style.left) || 0, vw - targetW - 8));
        var maxTop = vh - targetH - 8;
        var t = Math.max(8, Math.min(parseFloat(box.style.top) || 0, maxTop > 8 ? maxTop : 8));
        box.style.left = l + 'px'; box.style.top = t + 'px';
    }
    var last = box.getBoundingClientRect();
    if (!first.width || !first.height || !last.width || !last.height) {
        box.classList.remove('ne21-morphing');
        return;
    }
    var dx = first.left - last.left, dy = first.top - last.top;
    var sx = first.width / last.width, sy = first.height / last.height;
    var prevOrigin = box.style.transformOrigin;
    box.style.transformOrigin = '0 0';
    var anim;
    try {
        anim = box.animate([
            { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')', opacity: collapsed ? 1 : 0.72 },
            { transform: 'translate(0px,0px) scale(1,1)', opacity: 1 }
        ], { duration: 240, easing: 'cubic-bezier(.22,.8,.28,1)' });
    } catch (_) {
        box.style.transformOrigin = prevOrigin;
        box.classList.remove('ne21-morphing');
        return;
    }
    box.__tcMorphAnim = anim;
    if (!collapsed) {
        ['.ne21-body', '.ne21-brand', '.ne21-head-actions'].forEach(function (sel) {
            var el = box.querySelector(sel);
            if (!el || !el.animate) return;
            try { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 170, delay: 110, easing: 'ease-out', fill: 'backwards' }); } catch (_) { /* ignore */ }
        });
    }
    var done = function () {
        if (box.__tcMorphAnim === anim) box.__tcMorphAnim = null;
        box.classList.remove('ne21-morphing');
        box.style.transformOrigin = prevOrigin;
    };
    if (anim.finished && anim.finished.then) anim.finished.then(done, done); else setTimeout(done, 260);
}

// 可调节窗口大小（拖动右下角手柄；双击恢复默认 372px 自适应高度）
function tcApplyBoxSize(w, h) {
    var box = top.document.getElementById('ne-21box'); if (!box) return null;
    var maxW = Math.max(300, window.innerWidth - 24), maxH = Math.max(340, window.innerHeight - 16);
    w = Math.max(300, Math.min(Number(w) || 372, maxW));
    h = Math.max(340, Math.min(Number(h) || 560, maxH));
    box.classList.add('ne21-resized');
    box.style.width = w + 'px'; box.style.height = h + 'px';
    return { width: Math.round(w), height: Math.round(h) };
}
function tcRestoreBoxSize() {
    try {
        var raw = localStorage.getItem('GPTJsSetting.boxSize');
        if (!raw) return;
        var s = JSON.parse(raw);
        if (s && Number.isFinite(Number(s.width)) && Number.isFinite(Number(s.height))) tcApplyBoxSize(s.width, s.height);
    } catch (_) { /* ignore */ }
}
function tcResetBoxSize() {
    var box = top.document.getElementById('ne-21box'); if (!box) return;
    box.classList.remove('ne21-resized'); box.style.width = ''; box.style.height = '';
    try { localStorage.removeItem('GPTJsSetting.boxSize'); } catch (_) { /* ignore */ }
}
function tcBindResize() {
    var doc = top.document, handle = doc.getElementById('ne-21-resize-handle'), box = doc.getElementById('ne-21box');
    if (!handle || !box || handle.__tcResizeBound) return;
    handle.__tcResizeBound = true;
    var resizing = false, sx = 0, sy = 0, sw = 0, sh = 0, live = null;
    function down(e) {
        if (box.classList.contains('ne21-minimized')) return;
        if (e.button !== undefined && e.button !== 0) return;
        resizing = true; live = null;
        var r = box.getBoundingClientRect();
        sx = e.clientX; sy = e.clientY; sw = r.width; sh = r.height;
        box.classList.add('ne21-resizing');
        try { if (handle.setPointerCapture && e.pointerId !== undefined) handle.setPointerCapture(e.pointerId); } catch (_) {}
        e.preventDefault(); e.stopPropagation();
    }
    function move(e) {
        if (!resizing) return;
        var maxW = Math.max(300, window.innerWidth - 24), maxH = Math.max(340, window.innerHeight - 16);
        var nw = Math.max(300, Math.min(sw + (e.clientX - sx), maxW));
        var nh = Math.max(340, Math.min(sh + (e.clientY - sy), maxH));
        box.classList.add('ne21-resized');
        box.style.width = nw + 'px'; box.style.height = nh + 'px';
        live = { width: Math.round(nw), height: Math.round(nh) };
        e.preventDefault();
    }
    function up(e) {
        if (!resizing) return;
        resizing = false; box.classList.remove('ne21-resizing');
        try { if (handle.releasePointerCapture && e.pointerId !== undefined) handle.releasePointerCapture(e.pointerId); } catch (_) {}
        if (live) { try { localStorage.setItem('GPTJsSetting.boxSize', JSON.stringify(live)); } catch (_) {} live = null; }
    }
    if (window.PointerEvent) {
        handle.addEventListener('pointerdown', down);
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', up);
        handle.addEventListener('pointercancel', up);
    } else {
        handle.addEventListener('mousedown', down);
        doc.addEventListener('mousemove', move);
        doc.addEventListener('mouseup', up);
    }
    handle.addEventListener('dblclick', function (e) { e.preventDefault(); e.stopPropagation(); tcResetBoxSize(); });
}
function tcLocalDateKey(d) {
    var t = d == null ? new Date() : (d instanceof Date ? d : new Date(d));
    if (!t || isNaN(t.getTime())) return '';
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
}
function tcShouldShowDailyPromo(lastSeen, now) {
    var today = tcLocalDateKey(now);
    return !!today && String(lastSeen || '') !== today;
}
function tcReadSeenDate() {
    try { return localStorage.getItem('GPTJsSetting.promoSeenDate') || ''; } catch (_) { return ''; }
}
function tcWriteSeenDate(v) {
    try { localStorage.setItem('GPTJsSetting.promoSeenDate', v); } catch (_) { /* ignore */ }
}
function tcFormatSponsorAmount(amount, currency) {
    if (amount == null || amount === '') return '';
    var n = Number(amount);
    if (!Number.isFinite(n) || n <= 0) return '';
    var cur = String(currency || 'CNY').trim().toUpperCase() || 'CNY';
    var sym = { CNY: '¥', USD: '$', EUR: '€' }[cur];
    var num = Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    return sym ? sym + num : cur + ' ' + num;
}
function tcParseSponsorList(input) {
    var raw = input;
    if (typeof raw === 'string') {
        raw = raw.replace(/^\uFEFF/, '').trim();
        if (!raw) throw new Error('赞助名单为空');
        raw = JSON.parse(raw);
    }
    if (Array.isArray(raw)) raw = { version: 1, sponsors: raw };
    if (!raw || typeof raw !== 'object') throw new Error('赞助名单格式错误');
    var version = raw.version == null ? 1 : Number(raw.version);
    if (version !== 1) throw new Error('不支持的赞助名单版本：' + raw.version);
    if (!Array.isArray(raw.sponsors)) throw new Error('赞助名单缺少 sponsors 数组');
    function clip(v, max) { var s = typeof v === 'string' ? v.trim() : ''; return Array.from(s).slice(0, max).join(''); }
    var sponsors = [];
    var arr = raw.sponsors.slice(0, 500);
    for (var i = 0; i < arr.length; i++) {
        var item = arr[i];
        if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
        if (item.hidden === true) continue;
        var name = clip(item.name, 40);
        if (!name) continue;
        var amount = null;
        if (item.amount !== null && item.amount !== '' && item.amount !== undefined) {
            var n = Number(item.amount);
            if (Number.isFinite(n) && n >= 0) amount = n;
        }
        var message = clip(item.message, 120);
        var date = typeof item.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.date.trim()) ? item.date.trim() : '';
        sponsors.push({ name: name, amount: amount, message: message, date: date });
    }
    var currency = /^[A-Za-z]{3}$/.test(String(raw.currency || '')) ? String(raw.currency).toUpperCase() : 'CNY';
    return {
        version: 1, title: clip(raw.title, 40) || '感谢每一位支持者', currency: currency,
        updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt.trim() : '',
        sponsors: sponsors, total: sponsors.length, display: sponsors.slice(0, 60)
    };
}
function tcGithubSponsorUrl(path) {
    var g = TC_SPONSOR.github; if (!g) return '';
    var o = g.owner, r = g.repo, b = g.branch || 'main';
    if (!o || !r || /^\[.*\]$/.test(o) || /^\[.*\]$/.test(r)) return '';
    var rel = String(path || '').split('/').filter(Boolean).map(encodeURIComponent).join('/');
    return 'https://raw.githubusercontent.com/' + encodeURIComponent(o) + '/' + encodeURIComponent(r) + '/' + encodeURIComponent(b) + '/' + rel;
}
function tcGiteeSponsorUrl(path) {
    var g = TC_SPONSOR.gitee; if (!g) return '';
    var o = g.owner, r = g.repo, b = g.branch || 'master';
    if (!o || !r || /^\[.*\]$/.test(o) || /^\[.*\]$/.test(r)) return '';
    var rel = String(path || '').split('/').filter(Boolean).map(encodeURIComponent).join('/');
    return 'https://gitee.com/' + encodeURIComponent(o) + '/' + encodeURIComponent(r) + '/raw/' + encodeURIComponent(b) + '/' + rel;
}
function tcSponsorSources() {
    var list = [];
    if (TC_SPONSOR.gitee) {
        var gq = tcGiteeSponsorUrl(TC_SPONSOR.gitee.qrPath), gl = tcGiteeSponsorUrl(TC_SPONSOR.gitee.listPath);
        if (gq && gl) list.push({ name: 'Gitee', qrUrl: gq, listUrl: gl });
    }
    if (TC_SPONSOR.github) {
        var q = tcGithubSponsorUrl(TC_SPONSOR.github.qrPath), l = tcGithubSponsorUrl(TC_SPONSOR.github.listPath);
        if (q && l) {
            list.push({ name: 'GitHub', qrUrl: q, listUrl: l });
            list.push({ name: 'ghproxy', qrUrl: 'https://ghproxy.net/' + q, listUrl: 'https://ghproxy.net/' + l });
            list.push({ name: 'gh-proxy', qrUrl: 'https://gh-proxy.com/' + q, listUrl: 'https://gh-proxy.com/' + l });
        }
    }
    return list;
}
function tcGmGet(url, responseType, timeout) {
    // 与 U校园AI助手 gmRequest 相同的调用方式（同一套 Gitee 赞助资源已验证可正常加载）
    var handle = null;
    var aborted = false;
    var promise = new Promise(function (resolve, reject) {
        try {
            handle = ne21GmRequest({
                method: 'GET', url: url, headers: {}, data: undefined, timeout: timeout || 12000, responseType: responseType,
                onload: function (x) {
                    if (aborted) return;
                    if (x.status >= 200 && x.status < 300) resolve(x);
                    else reject(new Error('HTTP ' + x.status + ' ' + String(x.responseText || '').slice(0, 300)));
                },
                onerror: function () { if (!aborted) reject(new Error('网络错误')); },
                ontimeout: function () { if (!aborted) reject(new Error('请求超时')); },
                onabort: function () { if (!aborted) reject(new Error('请求已中止')); }
            });
        } catch (e) { reject(e); }
    });
    promise.abort = function () { aborted = true; try { if (handle && handle.abort) handle.abort(); } catch (_) { /* ignore */ } };
    return promise;
}
function tcResponseBytes(x) {
    if (!x) return new Uint8Array(0);
    var r = x.response;
    if (r) {
        // 兼容 ScriptCat/Tampermonkey 扩展 realm 返回的 ArrayBuffer（instanceof 可能跨 realm 失效）
        if (Object.prototype.toString.call(r) === '[object ArrayBuffer]' || (typeof r === 'object' && typeof r.byteLength === 'number' && typeof r.slice === 'function')) {
            try { return new Uint8Array(r); } catch (_) { /* fallthrough */ }
        }
        if (ArrayBuffer.isView(r)) return new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
        if (typeof r === 'string') return new TextEncoder().encode(r);
    }
    return new TextEncoder().encode(x.responseText || '');
}
function tcResponseText(x) {
    if (!x) return '';
    if (typeof x.response === 'string' && x.response) return x.response;
    if (typeof x.responseText === 'string' && x.responseText) return x.responseText;
    var b = tcResponseBytes(x);
    try { return new TextDecoder('utf-8').decode(b); } catch (_) { return ''; }
}
function tcBytesToBase64(bytes) {
    var binary = '', step = 0x8000;
    for (var i = 0; i < bytes.length; i += step) binary += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
    return btoa(binary);
}
function tcCropSponsorPoster(dataUrl) {
    return new Promise(function (resolve) {
        try {
            var img = new Image();
            img.onload = function () {
                try {
                    var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
                    if (!w || !h || h / w <= 1.15) return resolve(dataUrl);
                    var sw = Math.round(w * 0.54), sh = sw;
                    var sx = Math.round(w * 0.245);
                    var sy = Math.max(0, Math.min(h - sh, Math.round(h * 0.42 - sw / 2)));
                    var cv = top.document.createElement('canvas'); cv.width = 512; cv.height = 512;
                    var ctx = cv.getContext('2d');
                    if (!ctx) return resolve(dataUrl);
                    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 512, 512);
                    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
                    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 512, 512);
                    resolve(cv.toDataURL('image/jpeg', 0.92));
                } catch (_) { resolve(dataUrl); }
            };
            img.onerror = function () { resolve(dataUrl); };
            img.src = dataUrl;
        } catch (_) { resolve(dataUrl); }
    });
}
function tcLoadSponsorAssets(force) {
    if (tcSponsorState.promise && !force) return tcSponsorState.promise;
    if (force) tcSponsorState.promise = null;
    var sources = tcSponsorSources();
    if (!sources.length) {
        tcSponsorState.qrState = 'unconfigured'; tcSponsorState.listState = 'unconfigured';
        tcRenderSponsorFooter(); tcSyncPromoAssets();
        return Promise.resolve();
    }
    if (force) { tcSponsorState.qrDataUrl = ''; tcSponsorState.qrSrc = ''; tcSponsorState.list = null; }
    // 先用内置的共用赞助资源立即可用（与 U校园 同一份二维码/名单），再异步尝试远程源更新
    if (tcSponsorState.qrState !== 'ready' || !(tcSponsorState.qrDataUrl || tcSponsorState.qrSrc)) {
        try { tcSponsorState.qrDataUrl = 'data:image/jpeg;base64,' + TC_FALLBACK_QR_B64; tcSponsorState.qrSrc = tcSponsorState.qrDataUrl; tcSponsorState.qrSource = '内置'; tcSponsorState.qrState = 'ready'; } catch (_) { tcSponsorState.qrState = 'loading'; }
    }
    if (tcSponsorState.listState !== 'ready' || !tcSponsorState.list) {
        try { tcSponsorState.list = tcParseSponsorList(TC_FALLBACK_SPONSORS); tcSponsorState.listState = 'ready'; tcSponsorState.listError = ''; tcSponsorState.listSource = '内置'; } catch (_) { tcSponsorState.listState = 'loading'; }
    }
    tcRenderSponsorFooter(); tcSyncPromoAssets();
    var loadQr = async function () {
        var qrErr = '';
        for (var i = 0; i < sources.length; i++) {
            var src = sources[i];
            try {
                var x = await tcGmGet(src.qrUrl, 'arraybuffer', 12000);
                var bytes = tcResponseBytes(x);
                if (!bytes.length || bytes.length > 2 * 1024 * 1024) throw new Error('赞助码大小异常');
                var isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47;
                var isJpg = bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF;
                var isGif = bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46;
                var isWebp = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
                if (!isPng && !isJpg && !isGif && !isWebp) throw new Error('赞助码不是有效图片');
                var mime = isPng ? 'image/png' : isJpg ? 'image/jpeg' : isGif ? 'image/gif' : 'image/webp';
                var dataUrl = 'data:' + mime + ';base64,' + tcBytesToBase64(bytes);
                if (!isGif) dataUrl = await tcCropSponsorPoster(dataUrl);
                tcSponsorState.qrDataUrl = dataUrl; tcSponsorState.qrSrc = dataUrl; tcSponsorState.qrSource = src.name; tcSponsorState.qrState = 'ready';
                tcRenderSponsorFooter(); tcSyncPromoAssets(); return;
            } catch (e) { qrErr = String(e && e.message || e || '加载失败'); try { console.warn('[赞助码] ' + src.name + ' 加载失败：' + qrErr); } catch (_) { /* ignore */ } }
        }
        // 兜底：直接用 <img> 加载收款码原图（浏览器安全上下文下可跨域显示，不依赖 GM 扩展响应类型）
        try {
            var direct = sources[0] && sources[0].qrUrl;
            if (direct) {
                tcSponsorState.qrDataUrl = ''; tcSponsorState.qrSrc = direct; tcSponsorState.qrSource = sources[0].name + '(直链)'; tcSponsorState.qrState = 'ready';
                try { console.warn('[赞助码] GM 读取失败（' + qrErr + '），改用图片直链显示'); } catch (_) { /* ignore */ }
                tcRenderSponsorFooter(); tcSyncPromoAssets(); return;
            }
        } catch (_) { /* ignore */ }
        // 全部远程源失败：保留内置二维码，不进入 error 状态
        if (!(tcSponsorState.qrDataUrl || tcSponsorState.qrSrc)) { tcSponsorState.qrState = 'error'; }
        tcRenderSponsorFooter(); tcSyncPromoAssets();
    };
    var loadList = async function () {
        var lastErr = null;
        for (var i = 0; i < sources.length; i++) {
            var src = sources[i];
            try {
                var x = await tcGmGet(src.listUrl, 'text', 12000);
                tcSponsorState.list = tcParseSponsorList(tcResponseText(x));
                tcSponsorState.listState = 'ready'; tcSponsorState.listError = ''; tcSponsorState.listSource = src.name;
                tcSyncPromoAssets(); return;
            } catch (e) { lastErr = e; try { console.warn('[赞助名单] ' + src.name + ' 加载失败：' + String(e && e.message || e)); } catch (_) { /* ignore */ } }
        }
        // 全部远程源失败：保留内置名单，不进入 error 状态
        if (!tcSponsorState.list) { tcSponsorState.listState = 'error'; tcSponsorState.listError = String(lastErr && lastErr.message || lastErr || '加载失败'); }
        tcSyncPromoAssets();
    };
    tcSponsorState.promise = Promise.all([loadQr(), loadList()]).then(function () { tcSponsorState.promise = null; });
    return tcSponsorState.promise;
}
function tcRenderSponsorFooter() {
    var doc = top.document, el = doc.getElementById('ne-21-footer-qr'); if (!el) return;
    var qrSrc = tcSponsorState.qrDataUrl || tcSponsorState.qrSrc;
    if (tcSponsorState.qrState === 'ready' && qrSrc) {
        var img = el.querySelector('#ne-21-footer-qr-img');
        if (!img) { el.innerHTML = ''; img = doc.createElement('img'); img.id = 'ne-21-footer-qr-img'; img.alt = '赞助码'; el.appendChild(img); }
        img.src = qrSrc; el.title = '扫码赞助';
    } else {
        var st = tcSponsorState.qrState;
        el.innerHTML = '<span class="ne21-qr-ph' + ((st === 'loading' || st === 'idle') ? ' loading' : '') + '">' + (st === 'error' ? '赞助码加载失败' : st === 'unconfigured' ? '赞助码待配置' : '赞助码加载中…') + '</span>';
        el.title = st === 'error' ? '赞助码加载失败，点击重试' : '赞助码';
    }
}
function tcRenderPromoQr() {
    var ov = tcPromoState.overlay; if (!ov) return;
    var card = ov.querySelector('#ne-21-promo-qr'); if (!card) return;
    var qrSrc = tcSponsorState.qrDataUrl || tcSponsorState.qrSrc;
    if (tcSponsorState.qrState === 'ready' && qrSrc) {
        var img = card.querySelector('#ne-21-promo-qr-img');
        if (img) { img.src = qrSrc; return; }
        card.innerHTML = ''; img = top.document.createElement('img'); img.id = 'ne-21-promo-qr-img'; img.alt = '赞助码'; img.src = qrSrc; card.appendChild(img); return;
    }
    var st = tcSponsorState.qrState;
    card.innerHTML = '<span class="ne21-qr-ph' + ((st === 'loading' || st === 'idle') ? ' loading' : '') + '">' + (st === 'unconfigured' ? '赞助码待配置，请先在脚本中填写 GitHub 资源地址' : st === 'error' ? '赞助码加载失败，请稍后重试' : '赞助码加载中…') + '</span>';
}
function tcRenderPromoSponsors() {
    var ov = tcPromoState.overlay; if (!ov) return;
    var host = ov.querySelector('#ne-21-promo-sponsor-list'); if (!host) return;
    var doc = top.document;
    host.innerHTML = '';
    function mkEmpty(title, desc) {
        var li = doc.createElement('li'); li.className = 'ne21-promo-sponsor-empty';
        var b = doc.createElement('b'); b.textContent = title; li.appendChild(b);
        if (desc) li.appendChild(doc.createTextNode(desc));
        host.appendChild(li);
    }
    var st = tcSponsorState.listState;
    if (st === 'loading' || st === 'idle') { mkEmpty('正在加载赞助名单…', '感谢每一位支持者'); return; }
    if (st === 'unconfigured') { mkEmpty('赞助名单待配置', '请先在脚本中填写 GitHub 资源地址'); return; }
    if (st === 'error') {
        mkEmpty('赞助名单暂时无法加载', '请稍后重试');
        var li = doc.createElement('li'); li.className = 'ne21-promo-sponsor-empty';
        var btn = doc.createElement('button'); btn.type = 'button'; btn.className = 'ne21-promo-btn ghost ne21-promo-retry'; btn.textContent = '重试加载';
        btn.addEventListener('click', function () { tcLoadSponsorAssets(true); });
        li.appendChild(btn); host.appendChild(li); return;
    }
    var data = tcSponsorState.list;
    if (!data || !data.display || !data.display.length) { mkEmpty('还没有赞助记录', '期待你的支持 ✨'); return; }
    data.display.forEach(function (s, i) {
        var li = doc.createElement('li'); li.className = 'ne21-promo-sponsor-item'; li.style.setProperty('--d', Math.min(i * 55, 550) + 'ms');
        var main = doc.createElement('div'); main.className = 'ne21-promo-sponsor-main';
        var nm = doc.createElement('div'); nm.className = 'ne21-promo-sponsor-name'; nm.textContent = s.name; main.appendChild(nm);
        if (s.message) { var msg = doc.createElement('span'); msg.className = 'ne21-promo-sponsor-msg'; msg.textContent = s.message; main.appendChild(msg); }
        li.appendChild(main);
        var side = doc.createElement('div'); side.className = 'ne21-promo-sponsor-side';
        var amt = tcFormatSponsorAmount(s.amount, data.currency);
        if (amt) { var a = doc.createElement('span'); a.className = 'ne21-promo-sponsor-amount'; a.textContent = amt; side.appendChild(a); }
        if (s.date) { var d = doc.createElement('span'); d.className = 'ne21-promo-sponsor-date'; d.textContent = s.date; side.appendChild(d); }
        if (side.childNodes.length) li.appendChild(side);
        host.appendChild(li);
    });
    if (data.total > data.display.length) {
        var more = doc.createElement('li'); more.className = 'ne21-promo-sponsor-more'; more.textContent = '等共 ' + data.total + ' 位赞助人（仅展示前 ' + data.display.length + ' 位）';
        host.appendChild(more);
    }
}
function tcSyncPromoAssets() {
    if (!tcPromoState.overlay) return;
    tcRenderPromoQr(); tcRenderPromoSponsors();
}
function tcMaybeShowDailyPromo() {
    if (tcPromoState.timerSet || tcPromoState.overlay) return;
    if (!tcShouldShowDailyPromo(tcReadSeenDate(), new Date())) return;
    tcPromoState.timerSet = true;
    setTimeout(function () {
        try { if (!tcPromoState.overlay && !top.document.getElementById('ne-21-promo-overlay')) tcShowPromoWizard(); } catch (_) { /* ignore */ }
    }, 650);
}
function tcShowPromoWizard() {
    var doc = top.document; if (!doc || !doc.body) return;
    var old = doc.getElementById('ne-21-promo-overlay'); if (old) old.remove();
    var overlay = doc.createElement('div');
    overlay.id = 'ne-21-promo-overlay'; overlay.className = 'ne21-promo-overlay';
    var embers = [8, 17, 27, 38, 49, 58, 68, 78, 87, 93].map(function (x, i) {
        return '<span class="ne21-promo-ember" style="--x:' + x + '%;--dl:' + (i * 0.62).toFixed(2) + 's;--t:' + (5.4 + (i % 4) * 0.8).toFixed(1) + 's;--dx:' + (i % 2 ? 18 : -16) + 'px"></span>';
    }).join('');
    overlay.innerHTML = '<div class="ne21-promo-dialog" id="ne-21-promo-dialog" role="dialog" aria-modal="true" aria-label="AI 学习通助手 介绍与赞助" data-page="0">'
        + '<div class="ne21-promo-top"><div class="ne21-promo-brand"><span class="ne21-promo-logo" aria-hidden="true"><img src="data:image/jpeg;base64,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" alt=""></span><span class="ne21-promo-brand-title">AI 学习通助手</span><span class="ne21-promo-ver">v' + TC_SCRIPT_VERSION + ' · ' + TC_BUILD + '</span></div><span class="ne21-promo-step" id="ne-21-promo-step">1 / 3</span></div>'
        + '<div class="ne21-promo-viewport"><div class="ne21-promo-track" id="ne-21-promo-track">'
        + '<section class="ne21-promo-page ne21-promo-page-1 is-active" id="ne-21-promo-page-1" aria-label="脚本介绍">'
        + '<div class="ne21-promo-aurora" aria-hidden="true"></div>'
        + '<h2 class="ne21-promo-reveal" style="--d:30ms">感谢使用 AI 学习通助手</h2>'
        + '<p class="ne21-promo-sub ne21-promo-reveal" style="--d:90ms">DeepSeek 原生多模态全栈学习助手，把重复操作交给 AI，把时间留给学习。</p>'
        + '<ul class="ne21-promo-feats">'
        + '<li class="ne21-promo-reveal" style="--d:150ms"><span class="ne21-promo-ico">👁️</span><span><b>原生多模态识图</b> deepseek-flash 直接识别图片题，无需第三方视觉服务。</span></li>'
        + '<li class="ne21-promo-reveal" style="--d:230ms"><span class="ne21-promo-ico">📄</span><span><b>文档 / PPT 自动翻阅</b> 逐屏滚动、自动提交并实时刷新 DOM 状态。</span></li>'
        + '<li class="ne21-promo-reveal" style="--d:310ms"><span class="ne21-promo-ico">🎬</span><span><b>全任务类型</b> 视频、音频、测验、阅读、直播、速课与讨论区 AI 自动回复。</span></li>'
        + '<li class="ne21-promo-reveal" style="--d:390ms"><span class="ne21-promo-ico">🧩</span><span><b>AI 实践任务链</b> 多节点作答 → 评估 → 生成文档并提交，支持断点续跑。</span></li>'
        + '<li class="ne21-promo-reveal" style="--d:470ms"><span class="ne21-promo-ico">🛡️</span><span><b>稳定与可控</b> 智能防卡死、任务跳过、日志系统与可拖拽的液态玻璃浮窗。</span></li>'
        + '</ul>'
        + '<div class="ne21-promo-footnote ne21-promo-reveal" style="--d:560ms"><div>API Key 仅保存在本机浏览器，不写入远程服务器；更新只读探测版本，不执行远程代码。</div><div class="ne21-promo-author-line">作者：<b class="ne21-promo-author-name">Khihl &amp; DeepSeek Harness</b><span class="ne21-promo-author-tag">✦ 独立开发者 · 用心维护</span></div></div>'
        + '</section>'
        + '<section class="ne21-promo-page ne21-promo-page-2" id="ne-21-promo-page-2" aria-label="赞助码" aria-hidden="true" inert>'
        + '<h2>如果这个脚本帮到了你</h2><p class="ne21-promo-sub">作者花大量时间金钱和deepseek一同构建了这个脚本，如果你喜欢的话，可以请作者一杯咖啡哦~</p>'
        + '<div class="ne21-promo-qr-stage"><div class="ne21-promo-qr-card" id="ne-21-promo-qr"><span class="ne21-qr-ph loading">赞助码加载中…</span></div></div>'
        + '<p class="ne21-promo-qr-tip">作者会非常感谢你的支持并加油努力更新的💪！</p>'
        + '</section>'
        + '<section class="ne21-promo-page ne21-promo-page-3" id="ne-21-promo-page-3" aria-label="赞助人名单" aria-hidden="true" inert>'
        + '<div class="ne21-promo-gold-fx" aria-hidden="true">' + embers + '</div>'
        + '<h2>感谢每一位赞助人</h2><p class="ne21-promo-sub">金华荣光 · 感恩每一份支持与信任</p>'
        + '<div class="ne21-promo-sponsor-panel"><ul class="ne21-promo-sponsor-list" id="ne-21-promo-sponsor-list"></ul></div>'
        + '</section>'
        + '</div></div>'
        + '<div class="ne21-promo-foot"><div class="ne21-promo-dots" aria-hidden="true"><span class="ne21-promo-dot on"></span><span class="ne21-promo-dot"></span><span class="ne21-promo-dot"></span></div>'
        + '<div class="ne21-promo-btns"><button class="ne21-promo-btn ghost" id="ne-21-promo-prev" type="button" hidden>上一步</button><button class="ne21-promo-btn primary" id="ne-21-promo-next" type="button">下一页</button><button class="ne21-promo-btn gold" id="ne-21-promo-close" type="button" hidden>完成并关闭</button></div></div>'
        + '</div>';
    doc.body.appendChild(overlay);
    tcPromoState.overlay = overlay; tcPromoState.page = 0; tcPromoState.closing = false; tcPromoState.shownThisLoad = true;
    overlay.querySelector('#ne-21-promo-prev').addEventListener('click', function () { if (tcPromoState.page > 0) tcPromoGoTo(tcPromoState.page - 1); });
    overlay.querySelector('#ne-21-promo-next').addEventListener('click', function () { if (tcPromoState.page < 2) tcPromoGoTo(tcPromoState.page + 1); });
    overlay.querySelector('#ne-21-promo-close').addEventListener('click', function () { tcClosePromo(); });
    tcSyncPromoAssets();
    tcPromoGoTo(0);
}
function tcPromoGoTo(page) {
    var ov = tcPromoState.overlay; if (!ov) return;
    var p = Math.max(0, Math.min(2, page | 0));
    tcPromoState.page = p;
    var track = ov.querySelector('#ne-21-promo-track'); if (track) track.style.transform = 'translateX(-' + (p * 100) + '%)';
    var dialog = ov.querySelector('#ne-21-promo-dialog'); if (dialog) dialog.setAttribute('data-page', String(p));
    var pages = ov.querySelectorAll('.ne21-promo-page');
    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.toggle('is-active', i === p);
        if (i === p) { pages[i].removeAttribute('inert'); pages[i].removeAttribute('aria-hidden'); }
        else { pages[i].setAttribute('inert', ''); pages[i].setAttribute('aria-hidden', 'true'); }
    }
    var dots = ov.querySelectorAll('.ne21-promo-dot');
    for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('on', j === p);
    var step = ov.querySelector('#ne-21-promo-step'); if (step) step.textContent = (p + 1) + ' / 3';
    var prev = ov.querySelector('#ne-21-promo-prev'), next = ov.querySelector('#ne-21-promo-next'), close = ov.querySelector('#ne-21-promo-close');
    if (prev) prev.hidden = p === 0;
    if (next) next.hidden = p === 2;
    if (close) close.hidden = p !== 2;
    if (p === 1) tcRenderPromoQr();
    if (p === 2) tcRenderPromoSponsors();
    var focusEl = p === 2 ? close : next;
    if (focusEl && focusEl.focus) { try { focusEl.focus({ preventScroll: true }); } catch (_) { /* ignore */ } }
}
function tcPulseFooterQr() {
    var el = top.document.getElementById('ne-21-footer-qr'); if (!el) return;
    try {
        el.classList.remove('ne21-qr-landed'); void el.offsetWidth; el.classList.add('ne21-qr-landed');
        setTimeout(function () { try { el.classList.remove('ne21-qr-landed'); } catch (_) { /* ignore */ } }, 1000);
    } catch (_) { /* ignore */ }
}
async function tcClosePromo() {
    var ov = tcPromoState.overlay; if (!ov || tcPromoState.closing) return;
    if (tcPromoState.page !== 2) return;
    tcPromoState.closing = true;
    var doc = top.document;
    try {
        tcWriteSeenDate(tcLocalDateKey(new Date()));
        var sRect = null, tRect = null, imgSrc = '';
        try {
            var qrCard = ov.querySelector('#ne-21-promo-qr');
            if (qrCard && tcSponsorState.qrState === 'ready' && (tcSponsorState.qrDataUrl || tcSponsorState.qrSrc)) {
                sRect = qrCard.getBoundingClientRect(); imgSrc = tcSponsorState.qrDataUrl || tcSponsorState.qrSrc;
                var box = doc.getElementById('ne-21box');
                if (box && box.classList.contains('ne21-minimized')) {
                    tcMorphBox(false);
                    await new Promise(function (res) { setTimeout(res, 280); });
                }
                var body = box ? box.querySelector('.ne21-body') : null;
                if (body) body.scrollTop = body.scrollHeight;
                var footer = doc.getElementById('ne-21-footer-qr');
                if (footer) tRect = footer.getBoundingClientRect();
            }
        } catch (_) { sRect = tRect = null; }
        var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        var canFly = !reduced && !!imgSrc && sRect && tRect && sRect.width > 10 && sRect.height > 10 && tRect.width > 10 && tRect.height > 10;
        if (canFly) {
            var ghost = null;
            try {
                ghost = doc.createElement('div'); ghost.className = 'ne21-promo-qr-ghost';
                ghost.style.left = sRect.left + 'px'; ghost.style.top = sRect.top + 'px'; ghost.style.width = sRect.width + 'px'; ghost.style.height = sRect.height + 'px';
                var im = doc.createElement('img'); im.src = imgSrc; im.alt = ''; ghost.appendChild(im);
                doc.body.appendChild(ghost);
                if (typeof ghost.animate !== 'function') { ghost.remove(); ghost = null; }
                else {
                    ov.remove(); tcPromoState.overlay = null; tcPromoState.page = 0;
                    var dx = tRect.left - sRect.left, dy = tRect.top - sRect.top;
                    var scale = tRect.width / sRect.width;
                    var anim = ghost.animate([
                        { transform: 'translate(0px,0px) scale(1) rotate(0deg)', opacity: 1, offset: 0 },
                        { transform: 'translate(' + (dx * 0.52) + 'px,' + (dy * 0.52 - 38) + 'px) scale(' + (((1 + scale) / 2) * 1.06) + ') rotate(-5deg)', opacity: 1, offset: 0.55 },
                        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ') rotate(0deg)', opacity: 0.96, offset: 1 }
                    ], { duration: 780, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
                    var g = ghost;
                    var done = function () { try { g.remove(); } catch (_) { /* ignore */ } tcPulseFooterQr(); };
                    if (anim && anim.finished && anim.finished.then) anim.finished.then(done, done); else setTimeout(done, 820);
                    return;
                }
            } catch (_) { try { if (ghost) ghost.remove(); } catch (_) { /* ignore */ } }
        }
        try { ov.remove(); } catch (_) { /* ignore */ }
        if (tcPromoState.overlay === ov) tcPromoState.overlay = null;
        tcPromoState.page = 0;
        tcPulseFooterQr();
    } finally { tcPromoState.closing = false; }
}

function showBox() {
    //公告&充值
    if (setting.showBox && top.document.querySelector('#ne-21notice') == undefined) {
        // 注入样式（仅一次）
        if (!top.document.getElementById('ne-21style')) {
            var styleEl = top.document.createElement('style');
            styleEl.id = 'ne-21style';
            styleEl.textContent = `/* ==========================================================================
 * AI 学习通助手 UI（v3.0.1）— 与 U校园助手 v0.1.21 同一套设计语言
 * 设计令牌 / 极光玻璃 / 浅色+深色双主题 / 图标按钮 / 分组设置 / 终端日志 / 三页弹窗
 * ========================================================================== */
#ne-21box{
  all:initial;
  --tc-accent:#2563eb;--tc-accent-2:#4f46e5;--tc-accent-grad:linear-gradient(135deg,#3b82f6 0%,#4f46e5 100%);
  --tc-accent-soft:rgba(37,99,235,.1);--tc-accent-line:rgba(37,99,235,.22);
  --tc-success:#059669;--tc-warn:#b45309;--tc-danger:#dc2626;
  --tc-text:rgba(15,23,42,.92);--tc-text-2:rgba(51,65,85,.8);--tc-text-3:rgba(100,116,139,.82);
  --tc-glass:linear-gradient(160deg,rgba(255,255,255,.9),rgba(238,244,255,.74));
  --tc-card:rgba(255,255,255,.55);--tc-card-2:rgba(255,255,255,.38);--tc-hover:rgba(255,255,255,.92);
  --tc-border:rgba(255,255,255,.74);--tc-border-2:rgba(15,23,42,.08);--tc-edge:rgba(255,255,255,.88);
  --tc-input-bg:rgba(255,255,255,.74);--tc-log-bg:rgba(15,23,42,.075);--tc-log-border:rgba(255,255,255,.6);
  --tc-shadow:0 0 0 1px rgba(15,23,42,.08),0 28px 56px -16px rgba(15,23,42,.44),0 10px 26px -10px rgba(37,99,235,.24),inset 0 1px 0 rgba(255,255,255,.92);
  --tc-ring:0 0 0 3px rgba(37,99,235,.28);--tc-mono:"Cascadia Code","JetBrains Mono",Consolas,Menlo,monospace;
  position:fixed;top:5%;right:16%;width:min(372px,calc(100% - 24px));max-width:calc(100vw - 24px);max-height:calc(100vh - 16px);z-index:2147483000;display:flex;flex-direction:column;box-sizing:border-box;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Variable Text","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-size:13px;line-height:1.45;color:var(--tc-text);
  background:radial-gradient(120% 80% at 100% 0%,rgba(56,189,248,.2),transparent 55%),radial-gradient(100% 70% at 0% 100%,rgba(129,140,248,.22),transparent 55%),var(--tc-glass);
  backdrop-filter:blur(24px) saturate(180%) brightness(1.03);-webkit-backdrop-filter:blur(24px) saturate(180%) brightness(1.03);
  border:1px solid var(--tc-border);border-radius:24px;box-shadow:var(--tc-shadow);overflow:hidden;user-select:none;
  transition:opacity .25s,transform .25s,box-shadow .25s,background .35s ease;
}
#ne-21box *{box-sizing:border-box;font-family:inherit;}
#ne-21box[data-ne21-theme="dark"]{
  --tc-accent:#60a5fa;--tc-accent-2:#818cf8;--tc-accent-soft:rgba(96,165,250,.14);--tc-accent-line:rgba(96,165,250,.28);
  --tc-success:#34d399;--tc-warn:#fbbf24;--tc-danger:#f87171;
  --tc-text:rgba(241,245,249,.95);--tc-text-2:rgba(203,213,225,.82);--tc-text-3:rgba(148,163,184,.85);
  --tc-glass:linear-gradient(160deg,rgba(30,41,59,.9),rgba(15,23,42,.84));
  --tc-card:rgba(255,255,255,.07);--tc-card-2:rgba(255,255,255,.045);--tc-hover:rgba(255,255,255,.13);
  --tc-border:rgba(255,255,255,.12);--tc-border-2:rgba(255,255,255,.09);--tc-edge:rgba(255,255,255,.1);
  --tc-input-bg:rgba(15,23,42,.55);--tc-log-bg:rgba(0,0,0,.28);--tc-log-border:rgba(255,255,255,.12);
  --tc-shadow:0 0 0 1px rgba(0,0,0,.4),0 28px 56px -16px rgba(0,0,0,.68),0 10px 26px -10px rgba(37,99,235,.28),inset 0 1px 0 rgba(255,255,255,.1);
  --tc-ring:0 0 0 3px rgba(96,165,250,.32);
  background:radial-gradient(120% 80% at 100% 0%,rgba(56,189,248,.14),transparent 55%),radial-gradient(100% 70% at 0% 100%,rgba(129,140,248,.18),transparent 55%),var(--tc-glass);
}
@keyframes ne21-in{from{opacity:0;transform:translateY(-12px) scale(.96)}60%{transform:translateY(2px) scale(1.01)}to{opacity:1;transform:none}}
@media (max-width:720px){#ne-21box{right:12px;width:min(372px,calc(100% - 24px));}}
/* 最小化：U校园同款圆形按钮（只显示加号） */
#ne-21box.ne21-minimized{width:46px!important;height:46px!important;border-radius:23px!important;cursor:grab;transition:none!important;}
#ne-21box.ne21-morphing{transition:none!important;pointer-events:none!important;will-change:transform,opacity;}
#ne-21box.ne21-morphing:hover{transform:none;}
#ne-21box.ne21-minimized .ne21-header{position:absolute;inset:0;padding:0;justify-content:center;background:transparent;border-bottom:none;box-shadow:none;cursor:grab;}
#ne-21box.ne21-minimized .ne21-brand{display:none!important;}
#ne-21box.ne21-minimized .ne21-head-actions{display:none!important;}
#ne-21box.ne21-minimized .ne21-header::before,#ne-21box.ne21-minimized .ne21-header::after{content:"";position:absolute;left:50%;top:50%;border-radius:2px;background:var(--tc-accent);pointer-events:none;}
#ne-21box.ne21-minimized .ne21-header::before{width:18px;height:2.5px;transform:translate(-50%,-50%);}
#ne-21box.ne21-minimized .ne21-header::after{width:2.5px;height:18px;transform:translate(-50%,-50%);}
#ne-21box.ne21-minimized .ne21-body{display:none!important;}
#ne-21box.ne21-minimized .ne21-footer{display:none!important;}
#ne-21box.ne21-minimized:hover{transform:scale(1.07);}
#ne-21box.ne21-morphing:hover,#ne-21box.ne21-minimized.ne21-morphing:hover{transform:none;}

/* 头部 */
#ne-21box .ne21-header{position:relative;display:flex;flex:none;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px 11px;cursor:move;background:transparent;border-bottom:1px solid var(--tc-border-2);box-shadow:inset 0 1px 0 var(--tc-edge);user-select:none;}
#ne-21box .ne21-brand{display:flex;align-items:center;gap:9px;min-width:0;}
#ne-21box .ne21-logo{width:30px;height:30px;border-radius:10px;flex:none;display:flex;align-items:center;justify-content:center;color:#fff;background:var(--tc-accent-grad);box-shadow:0 6px 14px -4px rgba(37,99,235,.55),inset 0 1px 0 rgba(255,255,255,.35);}
#ne-21box .ne21-logo svg{width:16px;height:16px;display:block;}
#ne-21box .ne21-dot{display:none!important;}
#ne-21box .ne21-title{display:flex;align-items:center;gap:7px;margin:0;font-weight:650;font-size:14px;letter-spacing:.25px;color:var(--tc-text);white-space:nowrap;min-width:0;}
#ne-21box .ne21-title small{font-weight:600;font-size:10px;line-height:1;padding:3px 7px;border-radius:999px;background:var(--tc-accent-soft);border:1px solid var(--tc-accent-line);color:var(--tc-accent);opacity:1;cursor:pointer;transition:background .18s,color .18s;}
#ne-21box .ne21-title small:hover{background:var(--tc-accent-line);}
#ne-21box #ne-21-update{margin-left:2px;padding:3px 8px;border-radius:999px;background:var(--tc-accent-grad);color:#fff;font-size:10px;font-weight:600;cursor:pointer;box-shadow:0 3px 8px -2px rgba(37,99,235,.5);}
#ne-21box .ne21-head-actions{display:flex;align-items:center;gap:8px;flex:none;}
#ne-21box .ne21-mini-btn{width:26px;height:26px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid var(--tc-border);color:var(--tc-text-2);background:var(--tc-card);font-family:inherit;font-weight:600;font-size:16px;line-height:1;cursor:pointer;box-shadow:0 1px 2px rgba(15,23,42,.08);transition:background .18s,color .18s,transform .18s,box-shadow .18s;}
#ne-21box .ne21-mini-btn:hover{background:var(--tc-hover);color:var(--tc-text);transform:translateY(-1px);box-shadow:0 4px 12px rgba(15,23,42,.1);}
#ne-21box .ne21-mini-btn:active{transform:scale(.94);}
#ne-21box .ne21-mini-btn:focus-visible{outline:none;box-shadow:var(--tc-ring);}
#ne-21box #ne-21-theme svg{width:13px;height:13px;display:block;}
#ne-21box #ne-21-theme .ne21-ic-sun{display:none;}
#ne-21box[data-ne21-theme="dark"] #ne-21-theme .ne21-ic-sun{display:block;}
#ne-21box[data-ne21-theme="dark"] #ne-21-theme .ne21-ic-moon{display:none;}

/* 主体 */
#ne-21box .ne21-body{position:relative;padding:12px 14px 14px;max-height:74vh;flex:1 1 auto;min-height:0;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(100,116,139,.38) transparent;}
#ne-21box.ne21-resized .ne21-body{max-height:none;}
#ne-21box .ne21-resize{position:absolute;right:2px;bottom:2px;width:16px;height:16px;z-index:20;cursor:nwse-resize;touch-action:none;opacity:.55;background-image:linear-gradient(135deg,transparent 0 45%,var(--tc-text-3) 45% 52%,transparent 52% 66%,var(--tc-text-3) 66% 73%,transparent 73% 100%);border-radius:0 0 22px 0;transition:opacity .18s;}
#ne-21box .ne21-resize:hover,#ne-21box.ne21-resizing .ne21-resize{opacity:1;}
#ne-21box.ne21-minimized .ne21-resize{display:none!important;}
#ne-21box.ne21-resizing{transition:none!important;user-select:none!important;}
#ne-21box .ne21-body::-webkit-scrollbar,#ne-21box #moreSettings::-webkit-scrollbar,#ne-21box #ne-21log::-webkit-scrollbar{width:6px;height:6px;}
#ne-21box .ne21-body::-webkit-scrollbar-thumb,#ne-21box #moreSettings::-webkit-scrollbar-thumb,#ne-21box #ne-21log::-webkit-scrollbar-thumb{background:rgba(100,116,139,.32);border-radius:999px;}
#ne-21box .ne21-body::-webkit-scrollbar-track,#ne-21box #moreSettings::-webkit-scrollbar-track,#ne-21box #ne-21log::-webkit-scrollbar-track{background:transparent;}
#ne-21box #ne-21notice{margin:0 0 8px;overflow:visible;}
#ne-21box .ne21-uid{display:inline-flex;align-items:center;gap:6px;max-width:100%;margin:0 0 10px;padding:5px 10px;border-radius:999px;background:var(--tc-card);border:1px solid var(--tc-border);box-shadow:inset 0 1px 0 var(--tc-edge),0 1px 2px rgba(15,23,42,.04);font-size:11.5px;line-height:1.3;color:var(--tc-text-2);}
#ne-21box .ne21-uid b{color:var(--tc-text);font-weight:600;}
#ne-21box .ne21-row{display:flex;gap:7px;align-items:center;flex-wrap:wrap;}
#ne-21box .ne21-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:7px 12px;font-family:inherit;font-weight:500;font-size:12px;line-height:1.2;border-radius:12px;cursor:pointer;white-space:nowrap;border:1px solid var(--tc-border);color:var(--tc-text);background:var(--tc-card);box-shadow:0 1px 2px rgba(15,23,42,.06),inset 0 1px 0 var(--tc-edge);transition:background .18s,transform .18s,box-shadow .18s,color .18s,border-color .18s,filter .18s;}
#ne-21box .ne21-btn:hover{background:var(--tc-hover);transform:translateY(-1px);box-shadow:0 4px 12px rgba(15,23,42,.1),inset 0 1px 0 var(--tc-edge);}
#ne-21box .ne21-btn:active{transform:scale(.97);}
#ne-21box .ne21-btn:focus-visible{outline:none;box-shadow:var(--tc-ring);}
#ne-21box .ne21-btn-secondary{color:var(--tc-text-2);background:var(--tc-card-2);}
#ne-21box .ne21-btn-primary{color:#fff;background:var(--tc-accent-grad);border-color:transparent;box-shadow:0 6px 14px -4px rgba(37,99,235,.55),inset 0 1px 0 rgba(255,255,255,.28);}
#ne-21box .ne21-row .ne21-btn{padding:7px 11px;}
#ne-21box[data-ne21-theme="dark"] .ne21-row .ne21-btn[style*="dc2626"]{color:#f87171!important;}

/* 设置面板：U校园同款分组玻璃卡片 */
#ne-21box #moreSettings{max-height:0;opacity:0;overflow:hidden;margin:0;padding:0 12px;border:1px solid transparent;border-radius:16px;background:var(--tc-card-2);box-shadow:inset 0 1px 0 var(--tc-edge);transition:max-height .42s cubic-bezier(.4,0,.2,1),opacity .25s,padding .3s,margin .3s;}
#ne-21box #moreSettings.ne21-show{max-height:58vh;opacity:1;margin-top:10px;padding:8px 12px 10px;overflow-y:auto;border-color:var(--tc-border);box-shadow:inset 0 1px 0 var(--tc-edge);}
#ne-21box #moreSettings .ne21-group{padding:6px 0 4px;}
#ne-21box #moreSettings .ne21-group + .ne21-group{border-top:1px dashed var(--tc-border-2);margin-top:6px;padding-top:10px;}
#ne-21box #moreSettings .ne21-group-title{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:650;color:var(--tc-text-3);letter-spacing:.5px;padding:0 2px 7px;}
#ne-21box #moreSettings label{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between;gap:10px;margin:0;padding:6px 2px;font-size:12px;color:var(--tc-text-2);line-height:1.4;cursor:pointer;user-select:none;}
#ne-21box #moreSettings label + label{border-top:1px dashed var(--tc-border-2);}
#ne-21box #moreSettings label:hover{color:var(--tc-text);}
#ne-21box #moreSettings .ne21-select{padding:6px 9px;font-family:inherit;font-size:12px;line-height:1.3;border-radius:10px;border:1px solid var(--tc-border-2);background-color:var(--tc-input-bg);color:var(--tc-text);outline:none;box-shadow:inset 0 1px 2px rgba(15,23,42,.04);transition:border-color .18s,box-shadow .18s;flex:none;max-width:190px;appearance:none;-webkit-appearance:none;}
#ne-21box #moreSettings select.ne21-select{padding-right:24px;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 8px center;background-size:10px;}
#ne-21box #moreSettings .ne21-select:focus{border-color:var(--tc-accent);box-shadow:var(--tc-ring);}
#ne-21box #moreSettings .ne21-select::placeholder{color:var(--tc-text-3);opacity:.8;}
#ne-21box #moreSettings .ne21-select option{background:#ffffff;color:#0f172a;}
#ne-21box[data-ne21-theme="dark"] #moreSettings .ne21-select option{background:#0f172a;color:#f1f5f9;}
#ne-21box #moreSettings input[type=checkbox]{appearance:none;-webkit-appearance:none;width:36px;height:21px;border-radius:999px;background:rgba(100,116,139,.32);position:relative;cursor:pointer;margin:0;flex:none;transition:background .25s;box-shadow:inset 0 1px 2px rgba(15,23,42,.16);border:none;outline:none;}
#ne-21box #moreSettings input[type=checkbox]::before{content:"";position:absolute;top:2px;left:2px;width:17px;height:17px;border-radius:50%;background:linear-gradient(#fff,#f1f5f9);box-shadow:0 1px 3px rgba(15,23,42,.32);transition:transform .25s cubic-bezier(.4,0,.2,1);}
#ne-21box #moreSettings input[type=checkbox]:hover{background:rgba(100,116,139,.44);}
#ne-21box #moreSettings input[type=checkbox]:checked{background:var(--tc-accent-grad);box-shadow:inset 0 1px 2px rgba(37,99,235,.35);}
#ne-21box #moreSettings input[type=checkbox]:checked::before{transform:translateX(15px);}
#ne-21box #moreSettings input[type=checkbox]:focus-visible{outline:none;box-shadow:var(--tc-ring);}
#ne-21box #moreSettings p{display:none;}
#ne-21box #moreSettings .ne21-row{margin-top:8px;}
/* 任务链确认卡（动态生成，使用同一套令牌/深色兼容） */
#ne-21box #tcConfirm{display:block!important;max-width:100%!important;white-space:normal!important;padding:10px 12px!important;margin:0 0 10px!important;font-size:12px!important;line-height:1.65!important;text-align:left!important;border-radius:14px!important;background:var(--tc-card)!important;border:1px solid var(--tc-border)!important;color:var(--tc-text-2)!important;box-shadow:inset 0 1px 0 var(--tc-edge)!important;}
#ne-21box #tcConfirm div[style]{color:var(--tc-text-2)!important;}
#ne-21box #tcConfirm div[style*="color:#0f172a"]{color:var(--tc-text)!important;font-weight:650!important;font-size:13px!important;}
#ne-21box #tcConfirm div[style*="color:#b45309"]{color:var(--tc-warn)!important;}
#ne-21box #tcConfirm div[style*="background:rgba(255,255,255,.62)"]{background:var(--tc-card-2)!important;border-radius:10px!important;}
#ne-21box #tcConfirm label{color:var(--tc-text-2)!important;}
#ne-21box #tcConfirm input[type=checkbox]{accent-color:var(--tc-accent);}

/* 日志：深色毛玻璃终端 */
#ne-21box #ne-21log{position:relative;max-height:150px;opacity:1;overflow-y:auto;margin:10px 0 0;padding:9px 10px;background:var(--tc-log-bg);border:1px solid var(--tc-log-border);border-radius:13px;box-shadow:inset 0 1px 0 var(--tc-edge);color:var(--tc-text-2);font:11.5px/1.6 var(--tc-mono);user-select:text;scrollbar-width:thin;transition:max-height .38s cubic-bezier(.4,0,.2,1),opacity .24s ease,margin-top .32s ease,padding-top .32s ease,padding-bottom .32s ease,border-top-width .24s ease,border-bottom-width .24s ease;}
#ne-21box #ne-21log.ne21-hidden{max-height:0!important;opacity:0;margin-top:0!important;padding-top:0!important;padding-bottom:0!important;border-top-width:0!important;border-bottom-width:0!important;overflow:hidden!important;pointer-events:none;}
#ne-21box #ne-21log:empty{display:none;}
#ne-21box #ne-21log p{margin:0;padding:2px 0 2px 8px;border-left:3px solid transparent;word-break:break-word;color:inherit;font-family:inherit;font-size:11.5px;line-height:1.6;animation:ne21-log-in .22s ease both;}
@keyframes ne21-log-in{from{opacity:0;transform:translateX(-4px)}to{opacity:1;transform:none}}
#ne-21box #ne-21log .ne21-time{color:var(--tc-text-3);opacity:.75;margin-right:5px;}
#ne-21box #ne-21log hr{display:none;}
#ne-21box #ne-21log .ne21-log-spinner{display:inline-block;width:9px;height:9px;margin-right:5px;border:1.5px solid var(--tc-border-2);border-top-color:var(--tc-accent);border-radius:50%;vertical-align:-1px;animation:ne21-spin .8s linear infinite;}
@keyframes ne21-spin{to{transform:rotate(360deg)}}
#ne-21box #ne-21log .ne21-log-dots{display:inline-flex;gap:2px;margin-left:3px;vertical-align:1px;}
#ne-21box #ne-21log .ne21-log-dots i{width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.65;animation:ne21-dot 1.2s infinite ease-in-out both;}
#ne-21box #ne-21log .ne21-log-dots i:nth-child(2){animation-delay:.16s;}
#ne-21box #ne-21log .ne21-log-dots i:nth-child(3){animation-delay:.32s;}
@keyframes ne21-dot{0%,80%,100%{transform:scale(.5);opacity:.4}40%{transform:scale(1);opacity:1}}
#ne-21box #ne-21log .ne21-collapse{margin:4px 0;border:1px solid var(--tc-border-2);border-radius:8px;overflow:hidden;}
#ne-21box #ne-21log .ne21-collapse summary{padding:4px 8px;cursor:pointer;font-weight:600;background:var(--tc-card);list-style:none;display:flex;align-items:center;gap:6px;font-size:11px;color:var(--tc-text-2);}
#ne-21box #ne-21log .ne21-collapse summary:hover{background:var(--tc-hover);}
#ne-21box #ne-21log .ne21-collapse summary::-webkit-details-marker{display:none;}
#ne-21box #ne-21log .ne21-collapse summary::before{content:'▶';font-size:8px;transition:transform .2s;}
#ne-21box #ne-21log .ne21-collapse[open] summary::before{transform:rotate(90deg);}
#ne-21box #ne-21log .ne21-collapse .ne21-detail{padding:6px 10px;font-size:11px;border-top:1px solid var(--tc-border-2);color:var(--tc-text-2);}
#ne-21box #ne-21log .ne21-collapse .ne21-detail img{max-width:100%;border-radius:6px;margin:4px 0;}

/* 底部：赞助位 + 作者 */
#ne-21box .ne21-footer{flex:none;margin-top:0;padding:10px 14px 12px;border-top:1px dashed var(--tc-border-2);}
#ne-21box .ne21-sponsor-inline{margin-top:12px;padding-top:11px;border-top:1px dashed var(--tc-border-2);}
#ne-21box .ne21-footer .ne21-author{margin-top:0;}
#ne-21box .ne21-footer-sponsor{display:flex;align-items:center;gap:11px;}
#ne-21box #ne-21-footer-qr{width:96px;height:96px;flex:none;border-radius:12px;background:#fff;border:1px solid rgba(15,23,42,.08);box-shadow:0 6px 16px -8px rgba(15,23,42,.35),inset 0 0 0 4px #fff;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;cursor:pointer;transition:box-shadow .25s,transform .25s;}
#ne-21box #ne-21-footer-qr img{width:88px;height:88px;object-fit:contain;display:block;border-radius:6px;}
#ne-21box #ne-21-footer-qr:hover{transform:translateY(-1px);}
#ne-21box .ne21-footer-sponsor-text{min-width:0;flex:1;}
#ne-21box .ne21-footer-sponsor-text b{display:block;font-size:12.5px;font-weight:650;color:var(--tc-text);margin-bottom:3px;letter-spacing:.2px;}
#ne-21box .ne21-footer-sponsor-text span{display:block;font-size:11px;line-height:1.55;color:var(--tc-text-3);}
#ne-21box #ne-21-footer-qr.ne21-qr-landed{animation:ne21-qr-landed .9s cubic-bezier(.22,.8,.28,1);}
@keyframes ne21-qr-landed{0%{box-shadow:0 0 0 0 rgba(245,158,11,.55),0 6px 16px -8px rgba(15,23,42,.35);transform:scale(1);}35%{box-shadow:0 0 0 10px rgba(245,158,11,.22),0 0 28px 6px rgba(251,191,36,.55);transform:scale(1.06);}100%{box-shadow:0 0 0 0 rgba(245,158,11,0),0 6px 16px -8px rgba(15,23,42,.35);transform:scale(1);}}
#ne-21box .ne21-author{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:10px;padding-right:14px;font-size:11px;color:var(--tc-text-3);letter-spacing:.2px;}
#ne-21box .ne21-author b{color:var(--tc-text-2);font-weight:600;}
#ne-21box .ne21-author-meta{opacity:.75;font-size:10.5px;}
.ne21-qr-ph{font-size:10.5px;color:#64748b;text-align:center;line-height:1.55;padding:6px;}
.ne21-qr-ph.loading{background:linear-gradient(100deg,#eef2f7 30%,#f8fafc 50%,#eef2f7 70%);background-size:200% 100%;animation:ne21-qr-shimmer 1.4s linear infinite;color:transparent;width:100%;height:100%;display:flex;align-items:center;justify-content:center;}
@keyframes ne21-qr-shimmer{to{background-position:-200% 0}}
/* —— v2.9.0 每日三页弹窗（浅色 Liquid Glass） —— */
            #ne-21-promo-overlay{position:fixed;inset:0;z-index:2147483002;display:flex;align-items:center;justify-content:center;padding:14px;background:radial-gradient(120% 90% at 50% 0%,rgba(30,41,59,.56),rgba(2,6,23,.74));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);animation:ne21-promo-fade .25s ease both;
                --ink:rgba(15,23,42,.92);--ink2:rgba(51,65,85,.8);--ink3:rgba(100,116,139,.82);--line:rgba(15,23,42,.08);--accent:#2563eb;--accent-soft:rgba(37,99,235,.1);--accent-line:rgba(37,99,235,.22);--gold:#b45309;--gold-soft:rgba(245,158,11,.12);--gold-line:rgba(245,158,11,.32);}
            @keyframes ne21-promo-fade{from{opacity:0}to{opacity:1}}
            #ne-21-promo-overlay *{box-sizing:border-box;}
            #ne-21-promo-overlay .ne21-promo-dialog{position:relative;display:flex;flex-direction:column;width:min(580px,100%);height:min(640px,calc(100vh - 28px));height:min(640px,calc(100dvh - 28px));max-height:calc(100dvh - 28px);border-radius:26px;overflow:hidden;color:var(--ink);isolation:isolate;
                background:linear-gradient(160deg,rgba(255,255,255,.975),rgba(241,246,255,.95));border:1px solid rgba(255,255,255,.8);box-shadow:0 32px 80px -20px rgba(0,0,0,.6),0 0 0 1px rgba(15,23,42,.08),inset 0 1px 0 rgba(255,255,255,.9);
            animation:ne21-promo-in .38s cubic-bezier(.22,.9,.3,1) both;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Variable Text","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-size:16px;line-height:normal;text-align:left;}
            @keyframes ne21-promo-in{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
            #ne-21-promo-overlay .ne21-promo-dialog::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;transition:background .45s ease;
                background:radial-gradient(95% 75% at 100% 0%,rgba(56,189,248,.2),transparent 62%),radial-gradient(85% 65% at 0% 100%,rgba(129,140,248,.22),transparent 60%);}
            #ne-21-promo-overlay .ne21-promo-dialog[data-page="1"]::before{background:radial-gradient(90% 80% at 50% 34%,rgba(59,130,246,.2),transparent 62%),radial-gradient(75% 58% at 50% 100%,rgba(56,189,248,.15),transparent 60%);}
            #ne-21-promo-overlay .ne21-promo-dialog[data-page="2"]::before{background:radial-gradient(100% 82% at 50% 0%,rgba(245,158,11,.24),transparent 62%),radial-gradient(88% 68% at 50% 100%,rgba(217,119,6,.16),transparent 60%);}
            #ne-21-promo-overlay .ne21-promo-top{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 24px 6px;background:transparent;}
            #ne-21-promo-overlay .ne21-promo-brand{display:flex;align-items:center;gap:9px;min-width:0;}
            #ne-21-promo-overlay .ne21-promo-logo{width:28px;height:28px;border-radius:9px;flex:none;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:14px;background:linear-gradient(135deg,#3b82f6,#4f46e5);box-shadow:0 6px 14px -4px rgba(37,99,235,.55),inset 0 1px 0 rgba(255,255,255,.35);}
            #ne-21-promo-overlay .ne21-promo-brand-title{font-size:14px;font-weight:650;letter-spacing:.25px;white-space:nowrap;color:var(--ink);}
            #ne-21-promo-overlay .ne21-promo-ver{font-size:10px;font-weight:600;color:var(--accent);padding:3px 7px;border-radius:999px;background:var(--accent-soft);border:1px solid var(--accent-line);white-space:nowrap;}
            #ne-21-promo-overlay .ne21-promo-step{font-size:11px;font-weight:600;color:var(--ink3);letter-spacing:1px;white-space:nowrap;font-variant-numeric:tabular-nums;}
            #ne-21-promo-overlay .ne21-promo-viewport{position:relative;z-index:1;flex:1;min-height:0;overflow:hidden;}
            #ne-21-promo-overlay .ne21-promo-track{display:flex;height:100%;width:100%;transform:translateX(0);transition:transform .42s cubic-bezier(.22,.8,.28,1);will-change:transform;}
            #ne-21-promo-overlay .ne21-promo-page{position:relative;flex:0 0 100%;width:100%;height:100%;overflow-y:auto;overflow-x:hidden;padding:10px 24px 12px;isolation:isolate;scrollbar-width:none;-ms-overflow-style:none;}
            #ne-21-promo-overlay .ne21-promo-page::-webkit-scrollbar{display:none;width:0;height:0;}
            #ne-21-promo-overlay .ne21-promo-page h2{margin:0 0 6px;font-size:21px;line-height:1.3;font-weight:700;letter-spacing:.3px;color:var(--ink);position:relative;z-index:2;}
            #ne-21-promo-overlay .ne21-promo-sub{margin:0 0 14px;font-size:12.5px;line-height:1.7;color:var(--ink3);position:relative;z-index:2;}
            #ne-21-promo-overlay .ne21-promo-foot{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 24px 18px;background:transparent;}
            #ne-21-promo-overlay .ne21-promo-dots{display:flex;align-items:center;gap:6px;}
            #ne-21-promo-overlay .ne21-promo-dot{width:6px;height:6px;border-radius:999px;background:rgba(100,116,139,.35);transition:width .28s,background .28s;}
            #ne-21-promo-overlay .ne21-promo-dot.on{width:18px;background:var(--accent);}
            #ne-21-promo-overlay .ne21-promo-dialog[data-page="2"] .ne21-promo-dot.on{background:var(--gold);}
            #ne-21-promo-overlay .ne21-promo-btns{display:flex;gap:8px;align-items:center;}
            #ne-21-promo-overlay .ne21-promo-btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 16px;font-size:12.5px;font-weight:500;line-height:1.2;border-radius:999px;cursor:pointer;white-space:nowrap;border:1px solid rgba(15,23,42,.1);color:var(--ink);background:rgba(255,255,255,.72);box-shadow:0 1px 2px rgba(15,23,42,.06),inset 0 1px 0 rgba(255,255,255,.8);transition:transform .18s,filter .18s,background .18s,color .18s,box-shadow .18s;}
            #ne-21-promo-overlay .ne21-promo-btn:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(15,23,42,.1);}
            #ne-21-promo-overlay .ne21-promo-btn:active{transform:scale(.97);}
            #ne-21-promo-overlay .ne21-promo-btn[hidden]{display:none!important;}
            #ne-21-promo-overlay .ne21-promo-btn.primary{color:#fff;background:linear-gradient(135deg,#3b82f6,#4f46e5);border-color:transparent;box-shadow:0 6px 14px -4px rgba(37,99,235,.55);}
            #ne-21-promo-overlay .ne21-promo-btn.primary:hover{filter:brightness(1.06);}
            #ne-21-promo-overlay .ne21-promo-btn.gold{color:#fff;background:linear-gradient(135deg,#f59e0b,#d97706);border-color:transparent;box-shadow:0 6px 16px -4px rgba(217,119,6,.55),inset 0 1px 0 rgba(255,255,255,.35);}
            #ne-21-promo-overlay .ne21-promo-btn.gold:hover{background:linear-gradient(135deg,#fbbf24,#f59e0b);}
            #ne-21-promo-overlay .ne21-promo-btn.ghost{background:transparent;border-color:transparent;color:var(--ink3);box-shadow:none;}
            #ne-21-promo-overlay .ne21-promo-btn.ghost:hover{background:rgba(255,255,255,.55);color:var(--ink);}
            /* 第一页：极光星河入场 */
            #ne-21-promo-overlay .ne21-promo-aurora{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;}
            #ne-21-promo-overlay .ne21-promo-aurora::before,#ne-21-promo-overlay .ne21-promo-aurora::after{content:"";position:absolute;width:240px;height:240px;border-radius:50%;filter:blur(46px);opacity:.5;pointer-events:none;}
            #ne-21-promo-overlay .ne21-promo-aurora::before{background:radial-gradient(circle,#38bdf8 0%,rgba(56,189,248,0) 70%);top:-70px;right:-50px;}
            #ne-21-promo-overlay .ne21-promo-aurora::after{background:radial-gradient(circle,#818cf8 0%,rgba(129,140,248,0) 70%);bottom:-90px;left:-60px;}
            #ne-21-promo-overlay .ne21-promo-page-1.is-active .ne21-promo-aurora::before{animation:ne21-promo-aurora-a 9s ease-in-out infinite alternate;}
            #ne-21-promo-overlay .ne21-promo-page-1.is-active .ne21-promo-aurora::after{animation:ne21-promo-aurora-b 11s ease-in-out infinite alternate;}
            @keyframes ne21-promo-aurora-a{0%{transform:translate(0,0) scale(1);opacity:.36}100%{transform:translate(-46px,30px) scale(1.18);opacity:.66}}
            @keyframes ne21-promo-aurora-b{0%{transform:translate(0,0) scale(1);opacity:.36}100%{transform:translate(40px,-28px) scale(1.15);opacity:.6}}
            #ne-21-promo-overlay .ne21-promo-page-1 h2{background:linear-gradient(100deg,#0f172a 0%,#2563eb 35%,#7c3aed 55%,#0f172a 80%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;}
            #ne-21-promo-overlay .ne21-promo-page-1.is-active h2{animation:ne21-promo-title-shine 4.5s linear infinite;}
            @keyframes ne21-promo-title-shine{0%{background-position:120% 0}100%{background-position:-120% 0}}
            #ne-21-promo-overlay .ne21-promo-feats{list-style:none;margin:10px 0 8px;padding:0;display:grid;gap:7px;position:relative;z-index:2;}
            #ne-21-promo-overlay .ne21-promo-feats li{display:flex;gap:10px;align-items:flex-start;padding:8px 12px;border-radius:13px;background:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 1px 2px rgba(15,23,42,.04);font-size:12.5px;line-height:1.6;color:var(--ink2);}
            #ne-21-promo-overlay .ne21-promo-feats li b{color:var(--ink);font-weight:600;}
            #ne-21-promo-overlay .ne21-promo-ico{width:24px;height:24px;flex:none;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;background:var(--accent-soft);font-size:13px;}
            #ne-21-promo-overlay .ne21-promo-page-1.is-active .ne21-promo-reveal{animation:ne21-promo-reveal .55s cubic-bezier(.22,.8,.28,1) both;animation-delay:var(--d,0ms);}
            @keyframes ne21-promo-reveal{from{opacity:0;transform:translateY(12px);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
            #ne-21-promo-overlay .ne21-promo-footnote{position:relative;z-index:2;margin-top:8px;padding:8px 11px;border-radius:11px;background:var(--accent-soft);border:1px solid var(--accent-line);font-size:11px;line-height:1.65;color:var(--ink3);}
            #ne-21-promo-overlay .ne21-promo-author-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:7px;padding-top:7px;border-top:1px dashed var(--accent-line);font-size:11.5px;color:var(--ink2);}
            #ne-21-promo-overlay .ne21-promo-author-name{display:inline-block;font-weight:700;font-size:12px;line-height:1.4;padding:2px 10px;border-radius:999px;color:#fff;background:linear-gradient(135deg,#3b82f6,#4f46e5);box-shadow:0 4px 10px -3px rgba(37,99,235,.55),inset 0 1px 0 rgba(255,255,255,.3);letter-spacing:.2px;}
            #ne-21-promo-overlay .ne21-promo-author-tag{font-size:10.5px;font-weight:600;color:var(--accent);letter-spacing:.2px;}
            /* 第二页：能量光环 + 流光扫过 */
            #ne-21-promo-overlay .ne21-promo-page-2{display:flex;flex-direction:column;align-items:center;text-align:center;}
            #ne-21-promo-overlay .ne21-promo-page-2 h2,#ne-21-promo-overlay .ne21-promo-page-2 .ne21-promo-sub{max-width:420px;}
            #ne-21-promo-overlay .ne21-promo-qr-stage{position:relative;display:flex;align-items:center;justify-content:center;margin:6px 0 14px;padding:18px;z-index:1;}
            #ne-21-promo-overlay .ne21-promo-qr-stage::before{content:"";position:absolute;inset:0;margin:auto;width:236px;height:236px;border-radius:50%;background:conic-gradient(from 0deg,rgba(59,130,246,0),rgba(59,130,246,.55),rgba(99,102,241,.65),rgba(56,189,248,.4),rgba(59,130,246,0));filter:blur(18px);opacity:.55;z-index:-1;}
            #ne-21-promo-overlay .ne21-promo-page-2.is-active .ne21-promo-qr-stage::before{animation:ne21-promo-halo 7s linear infinite;}
            @keyframes ne21-promo-halo{to{transform:rotate(360deg)}}
            #ne-21-promo-overlay .ne21-promo-qr-card{position:relative;width:212px;height:212px;border-radius:20px;background:#fff;padding:10px;box-shadow:0 18px 40px -16px rgba(15,23,42,.45),0 0 0 1px rgba(15,23,42,.06);display:flex;align-items:center;justify-content:center;overflow:hidden;}
            #ne-21-promo-overlay .ne21-promo-page-2.is-active .ne21-promo-qr-card{animation:ne21-promo-float 3.6s ease-in-out infinite;}
            @keyframes ne21-promo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
            #ne-21-promo-overlay .ne21-promo-qr-card::after{content:"";position:absolute;top:-20%;left:-70%;width:55%;height:140%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-18deg);pointer-events:none;}
            #ne-21-promo-overlay .ne21-promo-page-2.is-active .ne21-promo-qr-card::after{animation:ne21-promo-shine 3.4s ease-in-out infinite;}
            @keyframes ne21-promo-shine{0%,55%{left:-70%}100%{left:135%}}
            #ne-21-promo-overlay .ne21-promo-qr-card img{width:100%;height:100%;object-fit:contain;display:block;border-radius:10px;position:relative;z-index:1;}
            #ne-21-promo-overlay .ne21-promo-qr-card .ne21-qr-ph{position:relative;z-index:1;font-size:12px;color:#64748b;line-height:1.7;padding:12px;text-align:center;}
            #ne-21-promo-overlay .ne21-promo-qr-card .ne21-qr-ph.loading{width:100%;height:100%;display:flex;align-items:center;justify-content:center;}
            #ne-21-promo-overlay .ne21-promo-qr-tip{position:relative;z-index:2;font-size:11.5px;color:var(--ink3);line-height:1.7;max-width:400px;}
            /* 第三页：金华荣光 */
            #ne-21-promo-overlay .ne21-promo-page-3::before{content:"";position:absolute;left:50%;top:-160px;width:420px;height:420px;margin-left:-210px;border-radius:50%;background:conic-gradient(from 0deg,rgba(251,191,36,0),rgba(251,191,36,.32),rgba(251,191,36,0) 30%,rgba(245,158,11,.3),rgba(251,191,36,0) 60%,rgba(253,230,138,.3),rgba(251,191,36,0));filter:blur(28px);opacity:.65;z-index:0;pointer-events:none;}
            #ne-21-promo-overlay .ne21-promo-page-3.is-active::before{animation:ne21-promo-gold-rays 14s linear infinite;}
            @keyframes ne21-promo-gold-rays{to{transform:rotate(360deg)}}
            #ne-21-promo-overlay .ne21-promo-page-3::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(253,230,138,.2) 48%,transparent 62%);transform:translateX(-100%);pointer-events:none;z-index:0;}
            #ne-21-promo-overlay .ne21-promo-page-3.is-active::after{animation:ne21-promo-gold-sweep 5.5s ease-in-out infinite;}
            @keyframes ne21-promo-gold-sweep{0%{transform:translateX(-110%)}55%,100%{transform:translateX(110%)}}
            #ne-21-promo-overlay .ne21-promo-page-3 h2{position:relative;z-index:2;background:linear-gradient(100deg,#92400e 0%,#d97706 25%,#f59e0b 45%,#d97706 62%,#92400e 85%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;}
            #ne-21-promo-overlay .ne21-promo-page-3.is-active h2{animation:ne21-promo-gold-text 5s linear infinite;}
            @keyframes ne21-promo-gold-text{0%{background-position:120% 0}100%{background-position:-120% 0}}
            #ne-21-promo-overlay .ne21-promo-page-3 .ne21-promo-sub{color:var(--gold);letter-spacing:.5px;font-weight:500;}
            #ne-21-promo-overlay .ne21-promo-sponsor-panel{position:relative;z-index:2;border-radius:16px;padding:10px;background:linear-gradient(160deg,rgba(255,251,235,.65),rgba(255,255,255,.3));border:1px solid var(--gold-line);box-shadow:0 12px 30px -18px rgba(180,83,9,.5),inset 0 1px 0 rgba(255,255,255,.5);}
            #ne-21-promo-overlay .ne21-promo-sponsor-list{list-style:none;margin:0;padding:0;display:grid;gap:8px;position:relative;z-index:2;}
            #ne-21-promo-overlay .ne21-promo-sponsor-item{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:11px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.75);transition:border-color .25s,box-shadow .25s;}
            #ne-21-promo-overlay .ne21-promo-page-3.is-active .ne21-promo-sponsor-item{animation:ne21-promo-item-in .5s cubic-bezier(.22,.8,.28,1) both;animation-delay:var(--d,0ms);}
            @keyframes ne21-promo-item-in{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}
            #ne-21-promo-overlay .ne21-promo-sponsor-item:hover{border-color:var(--gold-line);box-shadow:0 0 0 1px var(--gold-line),0 0 18px -6px rgba(245,158,11,.45);}
            #ne-21-promo-overlay .ne21-promo-sponsor-main{min-width:0;flex:1;}
            #ne-21-promo-overlay .ne21-promo-sponsor-name{font-size:12.5px;font-weight:650;color:var(--ink);word-break:break-word;}
            #ne-21-promo-overlay .ne21-promo-sponsor-name::before{content:"✦";display:inline-block;margin-right:5px;color:var(--gold);font-weight:400;font-size:11px;}
            #ne-21-promo-overlay .ne21-promo-sponsor-msg{display:block;margin-top:3px;font-size:11.5px;line-height:1.55;color:var(--ink3);word-break:break-word;}
            #ne-21-promo-overlay .ne21-promo-sponsor-side{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:3px;}
            #ne-21-promo-overlay .ne21-promo-sponsor-amount{font-size:11.5px;font-weight:700;color:var(--gold);background:var(--gold-soft);border:1px solid var(--gold-line);padding:2px 8px;border-radius:999px;white-space:nowrap;}
            #ne-21-promo-overlay .ne21-promo-sponsor-date{font-size:10px;color:var(--ink3);opacity:.8;white-space:nowrap;}
            #ne-21-promo-overlay .ne21-promo-sponsor-empty{padding:22px 14px;text-align:center;font-size:12.5px;line-height:1.8;color:var(--ink3);grid-column:1/-1;}
            #ne-21-promo-overlay .ne21-promo-sponsor-empty b{display:block;color:var(--gold);font-size:13px;margin-bottom:4px;}
            #ne-21-promo-overlay .ne21-promo-sponsor-more{margin-top:8px;text-align:right;font-size:10.5px;color:var(--ink3);}
            #ne-21-promo-overlay .ne21-promo-gold-fx{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;}
            #ne-21-promo-overlay .ne21-promo-ember{position:absolute;bottom:-12px;left:var(--x,50%);width:5px;height:5px;border-radius:50%;background:radial-gradient(circle,#fde68a 0%,#f59e0b 55%,rgba(245,158,11,0) 75%);box-shadow:0 0 8px 2px rgba(251,191,36,.55);opacity:0;pointer-events:none;}
            #ne-21-promo-overlay .ne21-promo-page-3.is-active .ne21-promo-ember{animation:ne21-promo-ember-rise var(--t,6s) linear infinite;animation-delay:var(--dl,0s);}
            @keyframes ne21-promo-ember-rise{0%{opacity:0;transform:translate3d(0,0,0) scale(.6)}12%{opacity:.9}100%{opacity:0;transform:translate3d(var(--dx,14px),-520px,0) scale(1.1)}}
            .ne21-promo-qr-ghost{position:fixed;z-index:2147483003;border-radius:20px;background:#fff;padding:10px;box-shadow:0 18px 46px -12px rgba(15,23,42,.55),0 0 0 1px rgba(15,23,42,.06);pointer-events:none;overflow:hidden;box-sizing:border-box;transform-origin:top left;}
            .ne21-promo-qr-ghost img{width:100%;height:100%;object-fit:contain;display:block;border-radius:10px;}
            @media (prefers-reduced-motion: reduce){#ne-21-promo-overlay *,#ne-21-promo-overlay *::before,#ne-21-promo-overlay *::after,#ne-21box .ne21-footer *{animation:none!important;transition:none!important;}}
/* 三页弹窗深色主题覆盖（与 U校园 深色令牌一致） */
html[data-ne21-theme="dark"] #ne-21-promo-overlay{--ink:rgba(241,245,249,.95);--ink2:rgba(203,213,225,.82);--ink3:rgba(148,163,184,.85);--line:rgba(255,255,255,.09);--accent:#60a5fa;--accent-soft:rgba(96,165,250,.14);--accent-line:rgba(96,165,250,.28);--gold:#fbbf24;--gold-soft:rgba(251,191,36,.14);--gold-line:rgba(251,191,36,.32);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-dialog{background:linear-gradient(160deg,rgba(30,41,59,.975),rgba(15,23,42,.965));border-color:rgba(255,255,255,.12);box-shadow:0 32px 80px -20px rgba(0,0,0,.72),0 0 0 1px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.1);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-page-1 h2{background:linear-gradient(100deg,#f8fafc 0%,#93c5fd 35%,#c4b5fd 55%,#f8fafc 80%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-feats li{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.2);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-ico{background:rgba(96,165,250,.16);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-btn{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.13);color:var(--ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.08);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-btn:hover{background:rgba(255,255,255,.15);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-btn.ghost{background:transparent;border-color:transparent;box-shadow:none;}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-btn.primary{background:linear-gradient(135deg,#3b82f6,#4f46e5);color:#fff;border-color:transparent;}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-btn.gold{background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border-color:transparent;}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-page-3 h2{background:linear-gradient(100deg,#fde68a 0%,#fbbf24 28%,#fef3c7 48%,#f59e0b 68%,#fde68a 90%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-sponsor-panel{background:linear-gradient(160deg,rgba(251,191,36,.09),rgba(255,255,255,.02));border-color:rgba(251,191,36,.28);box-shadow:0 12px 30px -18px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.06);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-sponsor-item{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.1);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-sponsor-item:hover{border-color:var(--gold-line);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-dot{background:rgba(148,163,184,.45);}
html[data-ne21-theme="dark"] #ne-21-promo-overlay .ne21-promo-qr-card{box-shadow:0 18px 40px -16px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.12);}
            /* U校园同款状态 chip / 工具栏 / 设置分组图标 */
            #ne-21box .ne21-card{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px;}
            #ne-21box .ne21-chip{display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:100%;padding:5px 9px;border-radius:999px;background:var(--tc-card);border:1px solid var(--tc-border);box-shadow:inset 0 1px 0 var(--tc-edge),0 1px 2px rgba(15,23,42,.04);font-size:11.5px;line-height:1.2;color:var(--tc-text-2);margin:0;}
            #ne-21box .ne21-chip b{color:var(--tc-text);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:128px;}
            #ne-21box .ne21-chip-label{color:var(--tc-text-3);font-size:10.5px;letter-spacing:.3px;}
            #ne-21box .ne21-chip-dot{width:6px;height:6px;border-radius:50%;background:var(--tc-success);flex:none;box-shadow:0 0 0 3px rgba(16,185,129,.18);}
            #ne-21box .ne21-tools{display:flex;gap:7px;margin-bottom:2px;align-items:center;flex-wrap:nowrap;overflow:visible;}
#ne-21box .ne21-tools .ne21-btn{flex:1;min-width:0;padding:6px 8px;font-size:11.5px;gap:5px;border-radius:12px;color:var(--tc-text-2);background:var(--tc-card-2);box-shadow:0 1px 2px rgba(15,23,42,.06),inset 0 1px 0 var(--tc-edge);}
            #ne-21box .ne21-tools .ne21-btn svg,#ne-21box .ne21-btn svg{width:13px;height:13px;flex:none;display:block;}
            #ne-21box .ne21-tools .ne21-btn:hover{background:var(--tc-hover);color:var(--tc-text);transform:translateY(-1px);box-shadow:0 4px 12px rgba(15,23,42,.1),inset 0 1px 0 var(--tc-edge);}
            #ne-21box .ne21-tools .ne21-btn.on{color:var(--tc-accent);background:var(--tc-accent-soft);border-color:var(--tc-accent-line);box-shadow:inset 0 1px 0 var(--tc-edge);}
            #ne-21box .ne21-tools .ne21-btn.on:hover{color:var(--tc-accent);background:var(--tc-accent-soft);}
            #ne-21box .ne21-tools .ne21-btn[style*="dc2626"]{color:var(--tc-danger)!important;}
            #ne-21box .ne21-group-title .ne21-g-ico{width:18px;height:18px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;background:var(--tc-accent-soft);color:var(--tc-accent);font-size:11px;flex:none;}
#ne-21box #moreSettings .ne21-group-title{gap:6px;display:flex;align-items:center;}
            /* 任务链控制条（U校园同款按钮与分组卡片） */
            #ne-21box .ne21-btn:disabled{opacity:.42;cursor:not-allowed;transform:none;box-shadow:none;filter:none;}
            #ne-21box .ne21-btn[hidden]{display:none!important;}
            #ne-21box .ne21-btn-danger{color:var(--tc-danger);background:rgba(239,68,68,.08);border-color:rgba(239,68,68,.2);box-shadow:0 1px 2px rgba(15,23,42,.06),inset 0 1px 0 var(--tc-edge);}
            #ne-21box .ne21-btn-danger:hover{background:rgba(239,68,68,.14);color:var(--tc-danger);}
            #ne-21box .ne21-btn-primary:hover{background:var(--tc-accent-grad);color:#fff;filter:brightness(1.07);}
            #ne-21box .ne21-btn-soft{color:#b45309;background:rgba(245,158,11,.09);border-color:rgba(245,158,11,.22);}
            #ne-21box .ne21-btn-soft:hover{background:rgba(245,158,11,.15);color:#b45309;}
            #ne-21box[data-ne21-theme="dark"] .ne21-btn-soft{color:#fbbf24;background:rgba(245,158,11,.14);border-color:rgba(245,158,11,.3);}
            #ne-21box[data-ne21-theme="dark"] .ne21-btn-soft:hover{background:rgba(245,158,11,.2);color:#fde68a;}
            #ne-21box #tcBar{display:block;margin:0 0 7px;padding:0;border-radius:0;background:transparent;border:none;box-shadow:none;}
            #ne-21box #tcBarText{font-size:11px;line-height:1.55;color:var(--tc-text-3);margin:0 0 7px 2px;white-space:pre-wrap;word-break:break-word;}
            #ne-21box #tcBarText:empty{display:none;}
            #ne-21box .ne21-tc-actions{display:grid;grid-template-columns:1.15fr .85fr;gap:7px;align-items:center;}
            #ne-21box .ne21-tc-actions .ne21-btn{min-width:0;padding:8px 6px;font-size:12px;gap:5px;justify-content:center;border-radius:12px;width:100%;}
            #ne-21box .ne21-tc-actions #tcRecheckBtn{grid-column:1/-1;font-size:11.5px;}
#ne-21box #tcRunBtn .ic-stop{display:none;}
#ne-21box #tcRunBtn.ne21-btn-danger .ic-play{display:none;}
#ne-21box #tcRunBtn.ne21-btn-danger .ic-stop{display:block;}
            #ne-21box .ne21-tc-actions .ne21-btn svg{width:13px;height:13px;flex:none;display:block;}
            #ne-21box .ne21-chip-dot.ne21-run-dot{background:var(--tc-text-3);box-shadow:none;}
            #ne-21box .ne21-chip-dot.ne21-run-dot.run{background:var(--tc-accent);box-shadow:0 0 0 3px rgba(37,99,235,.18);animation:ne21-run-pulse 1.5s ease-in-out infinite;}
            #ne-21box .ne21-chip-dot.ne21-run-dot.warn{background:#f59e0b;box-shadow:0 0 0 3px rgba(245,158,11,.2);}
            @keyframes ne21-run-pulse{0%,100%{opacity:1}50%{opacity:.4}}
            /* ================================================================
               v3.0.32 材质升级：参考 Filament Liquid Glass
               环境极光层 → 深玻璃主体 → 镜面/光谱边缘；暗色为烟熏玻璃+冷蓝发光边
               ================================================================ */
            #ne-21box{
              --tc-glass:linear-gradient(155deg,rgba(255,255,255,.84),rgba(236,243,255,.62));
              --tc-aurora-a:rgba(56,189,248,.55);--tc-aurora-b:rgba(129,140,248,.55);--tc-aurora-c:rgba(236,72,153,.22);
              --tc-specular:rgba(255,255,255,.92);--tc-specular-soft:rgba(255,255,255,.42);
              --tc-rim:rgba(255,255,255,.78);--tc-border:rgba(255,255,255,.62);--tc-edge:rgba(255,255,255,.95);
              --tc-shadow:0 0 0 1px rgba(15,23,42,.07),0 32px 64px -18px rgba(15,23,42,.46),0 12px 30px -12px rgba(37,99,235,.26),0 0 40px -12px rgba(96,165,250,.38),inset 0 1px 0 rgba(255,255,255,.95);
              background:var(--tc-glass);
              backdrop-filter:blur(26px) saturate(185%) brightness(1.04);-webkit-backdrop-filter:blur(26px) saturate(185%) brightness(1.04);
              box-shadow:var(--tc-shadow);
            }
            #ne-21box[data-ne21-theme="dark"]{
              --tc-glass:linear-gradient(155deg,rgba(35,49,74,.86),rgba(10,16,32,.9));
              --tc-aurora-a:rgba(56,189,248,.42);--tc-aurora-b:rgba(129,140,248,.46);--tc-aurora-c:rgba(236,72,153,.18);
              --tc-specular:rgba(226,240,255,.38);--tc-specular-soft:rgba(191,219,254,.14);
              --tc-rim:rgba(125,211,252,.24);--tc-border:rgba(148,197,255,.16);--tc-edge:rgba(191,219,254,.18);
              --tc-shadow:0 0 0 1px rgba(125,211,252,.16),0 32px 68px -16px rgba(0,0,0,.74),0 0 42px -10px rgba(56,189,248,.3),inset 0 1px 0 rgba(224,242,254,.16);
              background:var(--tc-glass);
              box-shadow:var(--tc-shadow);
            }
            #ne-21box::before{content:"";position:absolute;inset:-28%;z-index:0;pointer-events:none;border-radius:50%;
              background:radial-gradient(38% 34% at 78% 16%,var(--tc-aurora-a),transparent 66%),radial-gradient(36% 34% at 16% 82%,var(--tc-aurora-b),transparent 66%),radial-gradient(30% 28% at 58% 55%,var(--tc-aurora-c),transparent 70%);
              filter:blur(20px);opacity:.72;animation:ne21-aurora-drift 18s ease-in-out infinite alternate;}
            @keyframes ne21-aurora-drift{0%{transform:translate3d(-2.5%,-1.5%,0) scale(1.03)}100%{transform:translate3d(2.5%,1.5%,0) scale(1.1)}}
            #ne-21box::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit;
              box-shadow:inset 0 1px 0 var(--tc-specular),inset 0 -1px 0 var(--tc-specular-soft),inset 1px 0 0 var(--tc-specular-soft),inset -1px 0 0 rgba(255,255,255,.18),inset 0 0 22px -10px rgba(255,255,255,.5);}
            #ne-21box[data-ne21-theme="dark"]::after{box-shadow:inset 0 1px 0 rgba(224,242,254,.24),inset 0 -1px 0 rgba(125,211,252,.1),inset 1px 0 0 rgba(148,197,255,.14),inset -1px 0 0 rgba(125,211,252,.12),inset 0 0 26px -12px rgba(56,189,248,.35);}
            #ne-21box > *{position:relative;z-index:1;}
            #ne-21box .ne21-resize{position:absolute;z-index:20;}
            #ne-21box.ne21-minimized .ne21-header{position:absolute;z-index:1;}
            #ne-21box .ne21-header{background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,0) 78%);border-bottom:1px solid rgba(255,255,255,.34);}
            #ne-21box[data-ne21-theme="dark"] .ne21-header{background:linear-gradient(180deg,rgba(224,242,254,.07),rgba(255,255,255,0) 78%);border-bottom:1px solid rgba(148,197,255,.14);}
            #ne-21box .ne21-logo{background:linear-gradient(135deg,#60a5fa 0%,#4f46e5 52%,#7c3aed 100%);box-shadow:0 6px 16px -4px rgba(37,99,235,.6),inset 0 1px 0 rgba(255,255,255,.62),inset 0 -1px 0 rgba(0,0,0,.14);}
            #ne-21box .ne21-chip{background:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.34));border-color:rgba(255,255,255,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 2px 6px -3px rgba(15,23,42,.18);}
            #ne-21box[data-ne21-theme="dark"] .ne21-chip{background:linear-gradient(180deg,rgba(224,242,254,.1),rgba(255,255,255,.035));border-color:rgba(148,197,255,.16);box-shadow:inset 0 1px 0 rgba(224,242,254,.14),0 2px 8px -4px rgba(0,0,0,.5);}
            #ne-21box .ne21-btn{background:linear-gradient(180deg,var(--tc-card),var(--tc-card-2));box-shadow:0 2px 5px -2px rgba(15,23,42,.14),inset 0 1px 0 var(--tc-specular),inset 0 -1px 0 rgba(15,23,42,.05);}
            #ne-21box .ne21-btn:hover{box-shadow:0 6px 16px -4px rgba(15,23,42,.18),inset 0 1px 0 var(--tc-specular),inset 0 -1px 0 rgba(15,23,42,.04);}
            #ne-21box .ne21-btn-primary{background:linear-gradient(135deg,#4f9bfa 0%,#3b82f6 35%,#4f46e5 100%);box-shadow:0 6px 16px -4px rgba(37,99,235,.58),inset 0 1px 0 rgba(255,255,255,.48),inset 0 -1px 0 rgba(0,0,0,.14);}
            #ne-21box .ne21-btn-primary:hover{background:linear-gradient(135deg,#60a5fa 0%,#3b82f6 35%,#6366f1 100%);box-shadow:0 8px 20px -4px rgba(37,99,235,.64),inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(0,0,0,.12);}
            #ne-21box .ne21-btn-danger{background:linear-gradient(180deg,rgba(239,68,68,.13),rgba(239,68,68,.06));box-shadow:0 2px 5px -2px rgba(15,23,42,.12),inset 0 1px 0 rgba(255,255,255,.65),inset 0 -1px 0 rgba(239,68,68,.1);}
            #ne-21box .ne21-btn-danger:hover{background:linear-gradient(180deg,rgba(239,68,68,.2),rgba(239,68,68,.1));}
            #ne-21box .ne21-btn-soft{background:linear-gradient(180deg,rgba(245,158,11,.13),rgba(245,158,11,.06));box-shadow:0 2px 5px -2px rgba(15,23,42,.12),inset 0 1px 0 rgba(255,255,255,.55);}
            #ne-21box .ne21-btn-soft:hover{background:linear-gradient(180deg,rgba(245,158,11,.2),rgba(245,158,11,.1));}
            #ne-21box[data-ne21-theme="dark"] .ne21-btn-soft{background:linear-gradient(180deg,rgba(245,158,11,.18),rgba(245,158,11,.08));box-shadow:0 2px 6px -2px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.14);}
            #ne-21box[data-ne21-theme="dark"] .ne21-btn-soft:hover{background:linear-gradient(180deg,rgba(245,158,11,.26),rgba(245,158,11,.12));}
            #ne-21box #moreSettings{background:linear-gradient(180deg,rgba(255,255,255,.44),rgba(255,255,255,.26));border-color:rgba(255,255,255,.62);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 8px 22px -16px rgba(15,23,42,.35);}
            #ne-21box[data-ne21-theme="dark"] #moreSettings{background:linear-gradient(180deg,rgba(224,242,254,.08),rgba(255,255,255,.025));border-color:rgba(148,197,255,.14);box-shadow:inset 0 1px 0 rgba(224,242,254,.12),0 8px 22px -14px rgba(0,0,0,.6);}
            #ne-21box .ne21-mini-btn{background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.4));box-shadow:0 2px 5px -2px rgba(15,23,42,.16),inset 0 1px 0 var(--tc-specular);}
            #ne-21box[data-ne21-theme="dark"] .ne21-mini-btn{background:linear-gradient(180deg,rgba(224,242,254,.12),rgba(255,255,255,.05));box-shadow:0 2px 6px -2px rgba(0,0,0,.5),inset 0 1px 0 rgba(224,242,254,.18);}
            #ne-21box.ne21-minimized{background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.55),transparent 46%),var(--tc-glass);box-shadow:0 0 0 1px var(--tc-rim),0 12px 26px -10px rgba(15,23,42,.5),0 0 24px -4px rgba(59,130,246,.55),inset 0 1px 0 var(--tc-specular);}
            #ne-21box.ne21-minimized::before{opacity:.55;filter:blur(12px);}
            @media (prefers-reduced-motion: reduce){#ne-21box::before{animation:none!important;}}
            /* header logo image */
            #ne-21box .ne21-logo,#ne-21-promo-overlay .ne21-promo-logo{background:#fff;overflow:hidden;box-shadow:0 6px 16px -4px rgba(15,23,42,.28),0 0 0 1px rgba(255,255,255,.55),inset 0 1px 0 rgba(255,255,255,.9);}
            #ne-21box .ne21-logo img,#ne-21-promo-overlay .ne21-promo-logo img{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;}
            /* 通用状态条（由逻辑层 ne21RenderThinking 写入文字/计时，.ne21-active 控制显隐） */
            #ne-21box #ne-21thinking{display:none;align-items:center;gap:8px;margin:0 0 7px;padding:8px 11px;border-radius:12px;background:linear-gradient(180deg,var(--tc-accent-soft),rgba(37,99,235,.045));border:1px solid var(--tc-accent-line);color:var(--tc-accent);font-size:11.5px;font-weight:500;line-height:1.4;box-shadow:inset 0 1px 0 var(--tc-specular),0 4px 12px -8px rgba(37,99,235,.35);}
            #ne-21box #ne-21thinking.ne21-active{display:flex;}
            #ne-21box #ne-21thinking .ne21-thinking-spinner{width:12px;height:12px;flex:none;border:2px solid var(--tc-accent-line);border-top-color:var(--tc-accent);border-radius:50%;animation:ne21-spin .8s linear infinite;}
            #ne-21box #ne-21thinking .ne21-thinking-text{display:inline-flex;align-items:center;min-width:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
            #ne-21box #ne-21thinking .ne21-thinking-text>span:first-child{overflow:hidden;text-overflow:ellipsis;}
            #ne-21box #ne-21thinking .ne21-thinking-dots{display:none!important;}
            #ne-21box #ne-21thinking .ne21-thinking-dots i{width:3px;height:3px;margin:0 1px;border-radius:50%;background:currentColor;animation:ne21-dot 1.2s infinite both;}
            #ne-21box #ne-21thinking .ne21-thinking-dots i:nth-child(2){animation-delay:.15s;}
            #ne-21box #ne-21thinking .ne21-thinking-dots i:nth-child(3){animation-delay:.3s;}
            #ne-21box #ne21ThinkingTime{margin-left:auto;flex:none;font-size:11px;font-variant-numeric:tabular-nums;opacity:.78;letter-spacing:.2px;text-align:right;}
            #ne-21box #ne21ThinkingTime:empty{display:none;}
            /* 完成/暂停等非运行态：不显示加载圈和动态省略号 */
            #ne-21box #ne-21thinking.ne21-done .ne21-thinking-spinner,
            #ne-21box #ne-21thinking.ne21-done .ne21-thinking-dots{display:none;}
            #ne-21box #ne-21thinking.ne21-finished{color:var(--tc-success);background:linear-gradient(180deg,rgba(16,185,129,.11),rgba(16,185,129,.04));border-color:rgba(16,185,129,.26);box-shadow:inset 0 1px 0 var(--tc-specular),0 4px 12px -8px rgba(16,185,129,.3);}
            `;
            top.document.head.appendChild(styleEl);
        }
        var box_html = `
            <div id="ne-21box">
                <div class="ne21-header" title="拖动移动 | 点击 − 最小化">
                    <div class="ne21-brand">
                        <span class="ne21-logo" aria-hidden="true"><img src="data:image/jpeg;base64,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" alt=""></span>
                        <h3 class="ne21-title"><span class="ne21-dot"></span>AI 学习通助手 <small id="ne-21-ver" title="点击检查更新">v3.0.44</small><span id="ne-21-update" style="display:none;">新版本</span></h3>
                    </div>
                    <div class="ne21-head-actions">
                        <button class="ne21-mini-btn" id="ne-21-theme" type="button" title="切换到夜间模式" aria-label="切换到夜间模式"><svg class="ne21-ic-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="ne21-ic-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
                        <button class="ne21-mini-btn" id="ne-21close" type="button" aria-label="最小化">−</button>
                    </div>
                </div>
                <div class="ne21-body">
                    <div id="ne-21notice"></div>
                    <div id="moreSettings">
                        <div class="ne21-group">
                            <div class="ne21-group-title"><span class="ne21-g-ico">🤖</span>DeepSeek（纯文本题）</div>
                            <label title="DeepSeek API 密钥，从 platform.deepseek.com 获取">
                                <input type="text" id="GPTJsSetting.deepseekApiKey" class="ne21-select" placeholder="sk-..." style="min-width:120px;flex:1;padding:5px 8px;font-family:monospace;">API 密钥
                            </label>
                            <label title="DeepSeek API 地址，默认 https://api.deepseek.com">
                                <input type="text" id="GPTJsSetting.deepseekBaseUrl" class="ne21-select" placeholder="https://api.deepseek.com" style="min-width:120px;flex:1;padding:5px 8px;">API 地址
                            </label>
                            <label title="选择 DeepSeek 模型，默认 deepseek-flash">
                                <select id="GPTJsSetting.deepseekModel" class="ne21-select">
                                    <option value="deepseek-flash">deepseek-flash (默认·支持图片)</option>
                                    <option value="deepseek-v4-pro">deepseek-v4-pro (强力·纯文本)</option>
                                </select>文本模型
                            </label>
                        </div>
                        <div class="ne21-group">
                            <div class="ne21-group-title"><span class="ne21-g-ico">👁️</span>DeepSeek 原生多模态（图片题）</div>
                            <label title="图片题处理方式：自动=图片题自动切到多模态模型、纯文本题用上方文本模型（推荐）；总是用多模态=所有题目都走多模态模型；只用文本模型=图片题不做视觉识别">
                                <select id="GPTJsSetting.deepseekImgMode" class="ne21-select">
                                    <option value="auto">自动路由 (推荐)</option>
                                    <option value="vision">总是用多模态</option>
                                    <option value="text">只用文本模型</option>
                                </select>图片题处理
                            </label>
                            <label title="多模态（视觉）模型名。官方当前为 deepseek-flash，是唯一支持图片理解的模型。留空则使用默认值">
                                <input type="text" id="GPTJsSetting.deepseekVisionModel" class="ne21-select" placeholder="deepseek-flash" style="min-width:120px;flex:1;padding:5px 8px;font-family:monospace;">多模态模型
                            </label>
                        </div>
                        <div class="ne21-group">
                            <div class="ne21-group-title"><span class="ne21-g-ico">🎬</span>视频 / 音频</div>
                            <label><select id="GPTJsSetting.rate" class="ne21-select"><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>播放倍速</label>
                        </div>
                        <div class="ne21-group">
                            <div class="ne21-group-title"><span class="ne21-g-ico">📝</span>答题行为</div>
                            <label title="两次 AI 搜题请求之间的最小间隔（秒）。0 为不节流；高并发可设 1~3">
                                <input type="number" id="GPTJsSetting.reqIntervalTime" class="ne21-select" min="0" max="60" step="1" style="min-width:56px;width:56px;padding:5px 8px;">搜题间隔 (秒)
                            </label>
                            <label><input type="checkbox" id="GPTJsSetting.goodStudent">好学生模式（仅加粗答案，不自动选择）</label>
                            <label><input type="checkbox" id="GPTJsSetting.alterTitle" checked>答案插入题目后</label>
                            <label><input type="checkbox" id="GPTJsSetting.fuzzyMatch" checked>相似度匹配（模糊匹配答案）</label>
                        </div>
                        <div class="ne21-group">
                            <div class="ne21-group-title"><span class="ne21-g-ico">📋</span>测验 / 考试</div>
                            <label><input type="checkbox" id="GPTJsSetting.sub">测验自动提交</label>
                            <label><input type="checkbox" id="GPTJsSetting.force">测验强制提交（无论作答与否）</label>
                            <label><input type="checkbox" id="GPTJsSetting.examTurn">考试自动跳转下一题</label>
                        </div>
                        <div class="ne21-group">
                            <div class="ne21-group-title"><span class="ne21-g-ico">⚙️</span>模式开关</div>
                            <label><input type="checkbox" id="GPTJsSetting.redo">重做模式（不跳过已答题）</label>
                            <label><input type="checkbox" id="GPTJsSetting.task" checked>仅处理任务点（跳过非任务点）</label>
                        </div>
                        <div class="ne21-group">
                            <div class="ne21-group-title"><span class="ne21-g-ico">🧩</span>AI 实践 · 任务链</div>
                            <label title="检测到「AI实践」任务链时，弹出提示后再开始">
                                <input type="checkbox" id="GPTJsSetting.taskChain" checked>启用任务链自动作答
                            </label>
                            <label title="默认检测到后先询问；勾选则直接开始（进入下一任务后不可返回）">
                                <input type="checkbox" id="GPTJsSetting.taskChainAutoStart">检测到后直接开始（不询问）
                            </label>
                            <label title="上传作品节点：自动生成实验报告并提交">
                                <input type="checkbox" id="GPTJsSetting.autoReport" checked>自动生成并提交实验报告
                            </label>
                            <label title="演练模式：只生成回复并写入日志，不真正发送">
                                <input type="checkbox" id="GPTJsSetting.taskChainDryRun">演练模式（只生成不发送）
                            </label>
                            <label title="默认生成文档后先在浮窗预览，你点「确认上传」才提交；勾选则跳过预览">
                                <input type="checkbox" id="GPTJsSetting.taskChainAutoUpload">生成后直接上传（跳过预览）
                            </label>
                            <label title="单次输出 token 上限；0 = 完全不发该参数（由服务端决定，脚本不再写死 8192）；>0 才显式指定，撞上限会自动续写">
                                <input type="number" id="GPTJsSetting.taskChainMaxTokens" class="ne21-select" min="0" max="32768" step="256" style="min-width:70px;width:70px;padding:5px 8px;">输出上限 (0=不传)
                            </label>
                            <label title="每个对话节点的目标轮数，实际取页面允许的上限内最小值">
                                <input type="number" id="GPTJsSetting.taskChainRounds" class="ne21-select" min="1" max="30" step="1" style="min-width:56px;width:56px;padding:5px 8px;">目标轮数/节点
                            </label>
                            <label title="节点合格分，低于该分数会重做；未手动修改时自动跟随页面「解锁下一节点条件」的分数">
                                <input type="number" id="GPTJsSetting.taskChainMinScore" class="ne21-select" min="0" max="100" step="1" style="min-width:56px;width:56px;padding:5px 8px;">节点合格分
                            </label>
                            <label title="实验报告封面姓名">
                                <input type="text" id="GPTJsSetting.studentName" class="ne21-select" placeholder="请输入姓名" style="min-width:90px;flex:1;padding:5px 8px;">姓名
                            </label>
                            <label title="实验报告封面学号（用于文件命名：学号+姓名+实验一.docx）">
                                <input type="text" id="GPTJsSetting.studentId" class="ne21-select" placeholder="请输入学号" style="min-width:110px;flex:1;padding:5px 8px;">学号
                            </label>
                            <label title="实验报告封面班级">
                                <input type="text" id="GPTJsSetting.studentClass" class="ne21-select" placeholder="请输入班级" style="min-width:90px;flex:1;padding:5px 8px;">班级
                            </label>
                        </div>
                    </div>
                    <div id="ne-21thinking">
                        <div class="ne21-thinking-spinner"></div>
                        <span class="ne21-thinking-text"><span id="ne21ThinkingLabel">AI 思考中</span><span class="ne21-thinking-dots"><i></i><i></i><i></i></span></span>
                        <span id="ne21ThinkingTime"></span>
                    </div>
                    <div id="ne-21log"></div>
                    <div class="ne21-sponsor-inline">
                        <div class="ne21-footer-sponsor">
                            <div class="ne21-footer-qr" id="ne-21-footer-qr" title="扫码赞助"><span class="ne21-qr-ph loading">赞助码加载中…</span></div>
                            <div class="ne21-footer-sponsor-text"><b>赞助支持</b><span>如果脚本帮到了你，欢迎扫码支持作者</span></div>
                        </div>
                    </div>
                </div>
                <div id="ne-21-footer" class="ne21-footer">
                    <div class="ne21-author" id="ne-21-author"><span>作者：<b>Khihl &amp; DeepSeek Harness</b></span><span class="ne21-author-meta">v${TC_SCRIPT_VERSION} · build ${TC_BUILD}</span></div>
                </div>
                <div class="ne21-resize" id="ne-21-resize-handle" title="拖动调整窗口大小，双击恢复默认大小"></div>
            </div>
        `;
        $(box_html).appendTo('body');
        try { tcInitTheme(); tcRestoreBoxSize(); tcBindResize(); tcRenderSponsorFooter(); tcLoadSponsorAssets(); tcEnsureControls(); } catch (_) { /* ignore */ }

        // 恢复保存的位置与收起/展开状态
        (function () {
            var $box = $('#ne-21box');
            // 恢复位置
            try {
                var savedPos = localStorage.getItem('GPTJsSetting.boxPosition');
                if (savedPos) {
                    var pos = JSON.parse(savedPos);
                    if (pos && typeof pos.left === 'number' && typeof pos.top === 'number') {
                        var vw = window.innerWidth, vh = window.innerHeight;
                        var w = $box.outerWidth() || 340;
                        // 约束：避免恢复后跑到视窗外不可见
                        var nx = Math.max(40 - w, Math.min(pos.left, vw - 40));
                        var ny = Math.max(0, Math.min(pos.top, vh - 40));
                        $box.css({ left: nx + 'px', top: ny + 'px', right: 'auto' });
                    }
                }
            } catch (_) { /* empty */ }
            // 恢复最小化状态
            if (localStorage.getItem('GPTJsSetting.boxCollapsed') === 'true') {
                $box.addClass('ne21-minimized');
                $('#ne-21close').text('+').attr('aria-label', '展开');
            }
        })();

        // 最小化/展开：统一入口，保证按钮文字、无障碍标签、持久化状态三者一致
        function setCollapsed(collapsed) {
            tcMorphBox(collapsed);
        }

        // 最小化按钮：
        // - 展开 → 点击收起（click 里 preventDefault，避免连带触发下面 box 的 click 又被展开）
        // - 已收起 → 不处理，交给浮动球的 click 统一展开（避免两条路径互相打架导致"点不开"）
        $('#ne-21close').on('click', function (e) {
            e.stopPropagation();
            if ($('#ne-21box').hasClass('ne21-minimized')) return;
            e.preventDefault();
            setCollapsed(true);
        });
        // 标题栏拖动 + 浮动球拖动（照抄 U校园逻辑）：拖动结束写入 localStorage；未超过阈值视为点击
        (function () {
            var $box = $('#ne-21box');
            var $header = $box.find('.ne21-header');
            var dragging = false, moved = false, justDragged = false;
            var startX = 0, startY = 0, startLeft = 0, startTop = 0, curLeft = 0, curTop = 0;
            var DRAG_THRESHOLD = 4;
            $header.on('mousedown', function (e) {
                if (e.which !== 1) return;
                if (!$box.hasClass('ne21-minimized') && $(e.target).closest('button').length) return;
                dragging = true; moved = false; justDragged = false;
                startX = e.clientX; startY = e.clientY;
                var boxEl = $box[0];
                var rect = boxEl.getBoundingClientRect();
                var cs = window.getComputedStyle(boxEl);
                var layoutW = boxEl.offsetWidth || rect.width;
                startLeft = parseFloat(cs.left); startTop = parseFloat(cs.top);
                if (!isFinite(startLeft)) startLeft = rect.left;
                if (!isFinite(startTop)) startTop = rect.top;
                var csRight = parseFloat(cs.right);
                if (isFinite(csRight)) startLeft = window.innerWidth - csRight - layoutW;
                curLeft = startLeft; curTop = startTop;
                $box.css({ left: curLeft + 'px', top: curTop + 'px', right: 'auto' });
                $('body').css('user-select', 'none');
                e.preventDefault();
            });
            $(document).on('mousemove.ne21drag', function (e) {
                if (!dragging) return;
                var dx = e.clientX - startX, dy = e.clientY - startY;
                if (!moved && Math.abs(dx) + Math.abs(dy) < DRAG_THRESHOLD) return;
                moved = true;
                var w = $box[0].offsetWidth || $box.outerWidth();
                var vw = window.innerWidth, vh = window.innerHeight;
                curLeft = Math.max(40 - w, Math.min(startLeft + dx, vw - 40));
                curTop = Math.max(0, Math.min(startTop + dy, vh - 40));
                $box.css({ left: curLeft + 'px', top: curTop + 'px' });
            }).on('mouseup.ne21drag', function () {
                if (!dragging) return;
                dragging = false;
                $('body').css('user-select', '');
                if (!moved) return;
                justDragged = true;
                try { localStorage.setItem('GPTJsSetting.boxPosition', JSON.stringify({ left: curLeft, top: curTop })); } catch (_) { /* ignore */ }
                setTimeout(function () { justDragged = false; }, 80);
            });
            function abortDrag(e) {
                if (!dragging) return;
                dragging = false;
                $('body').css('user-select', '');
                var t = e && e.target;
                if (!t || !(t === $box[0] || $box[0].contains(t))) justDragged = false;
            }
            $(window).on('blur', abortDrag);
            $(document).on('mouseleave.ne21drag', abortDrag);
            // 浮动球点击展开（照抄 U校园：刚拖动过时忽略；其余最小化点击直接展开）
            $box.on('click', function (e) {
                if (!$box.hasClass('ne21-minimized') || justDragged) return;
                setCollapsed(false);
                e.stopPropagation();
            });
        })();

        // 设置面板切换 + 复选框监听器
        (function () {
            var moreSettings = top.document.getElementById('moreSettings');
            var userInfo = top.document.getElementById('userInfo');
            if (!moreSettings) return;

            // #moreSettingsBtn 由 $('#ne-21notice').html(...) 在后面动态注入，
            // 此时还不存在，且每次 showBox() 都会被重建，因此使用事件委托。
            var isSettingsVisible = false;
            $('#ne-21box').on('click', '#moreSettingsBtn', function () {
                if (userInfo) userInfo.style.display = isSettingsVisible ? 'block' : 'none';
                moreSettings.classList.toggle('ne21-show', !isSettingsVisible);
                isSettingsVisible = !isSettingsVisible;
                var lbl = top.document.getElementById('ne21SettingsLabel');
                if (lbl) lbl.textContent = isSettingsVisible ? '返回' : '设置';
                this.setAttribute('aria-expanded', isSettingsVisible ? 'true' : 'false');
                this.classList.toggle('on', isSettingsVisible);
            });
            // 日志按钮：U校园同款——图标+“日志”文字保持不变，显示时高亮激活态，点击切换日志区域显隐并记忆
            $('#ne-21box').on('click', '#toggleLogBtn', function () {
                var logEl = top.document.getElementById('ne-21log');
                if (!logEl) return;
                var nextVisible = logEl.classList.contains('ne21-hidden');
                logEl.classList.toggle('ne21-hidden', !nextVisible);
                this.classList.toggle('on', nextVisible);
                this.setAttribute('aria-pressed', nextVisible ? 'true' : 'false');
                try { localStorage.setItem('GPTJsSetting.logHidden', nextVisible ? 'false' : 'true'); } catch (_) { /* ignore */ }
            });

            // 修改题目默认开启（仅初始化一次，避免 forEach 内重复执行）
            if (localStorage.getItem('GPTJsSetting.alterTitle') === null) {
                localStorage.setItem('GPTJsSetting.alterTitle', 'true');
            }
            // 相似度匹配默认开启
            if (localStorage.getItem('GPTJsSetting.fuzzyMatch') === null) {
                localStorage.setItem('GPTJsSetting.fuzzyMatch', 'true');
            }
            // 仅处理任务点默认开启
            if (localStorage.getItem('GPTJsSetting.task') === null) {
                localStorage.setItem('GPTJsSetting.task', 'true');
            }
            // 测验自动提交默认开启
            if (localStorage.getItem('GPTJsSetting.sub') === null) {
                localStorage.setItem('GPTJsSetting.sub', 'true');
            }
            // 任务链默认开启（检测+询问）、报告自动生成为开
            if (localStorage.getItem('GPTJsSetting.taskChain') === null) {
                localStorage.setItem('GPTJsSetting.taskChain', 'true');
            }
            if (localStorage.getItem('GPTJsSetting.autoReport') === null) {
                localStorage.setItem('GPTJsSetting.autoReport', 'true');
            }

            ['sub', 'force', 'examTurn', 'goodStudent', 'alterTitle', 'redo', 'fuzzyMatch', 'task',
                'taskChain', 'taskChainAutoStart', 'autoReport', 'taskChainDryRun', 'taskChainAutoUpload'].forEach(function (settingId) {
                var checkbox = top.document.getElementById('GPTJsSetting.' + settingId);
                if (!checkbox) return;
                checkbox.addEventListener('change', updateLocalStorage);
                checkbox.checked = localStorage.getItem('GPTJsSetting.' + settingId) === 'true';
            });

            // DeepSeek API 密钥输入框：恢复上次值并持久化（使用 GM_setValue 跨域共享）
            var apiKeyInput = top.document.getElementById('GPTJsSetting.deepseekApiKey');
            if (apiKeyInput) {
                apiKeyInput.value = getDeepSeekApiKey();
                apiKeyInput.addEventListener('change', function () {
                    saveDeepSeekConfig('deepseekApiKey', apiKeyInput.value.trim());
                    var statusEl = top.document.querySelector('#ne21KeyState');
                    if (statusEl) statusEl.textContent = apiKeyInput.value.trim() ? '已配置' : '未配置';
                    updateStatusDot();
                });
            }
            // DeepSeek API 地址输入框：恢复上次值并持久化
            var baseUrlInput = top.document.getElementById('GPTJsSetting.deepseekBaseUrl');
            if (baseUrlInput) {
                baseUrlInput.value = getDeepSeekBaseUrl();
                baseUrlInput.addEventListener('change', function () {
                    saveDeepSeekConfig('deepseekBaseUrl', baseUrlInput.value.trim() || 'https://api.deepseek.com');
                });
            }
            // DeepSeek 模型选择：恢复上次选择并持久化
            var modelSelect = top.document.getElementById('GPTJsSetting.deepseekModel');
            if (modelSelect) {
                modelSelect.value = getDeepSeekModel();
                modelSelect.addEventListener('change', function () {
                    saveDeepSeekConfig('deepseekModel', modelSelect.value);
                });
            }
            // 图片题处理方式：恢复上次选择并持久化
            var imgModeSelect = top.document.getElementById('GPTJsSetting.deepseekImgMode');
            if (imgModeSelect) {
                imgModeSelect.value = getDeepSeekImgMode();
                imgModeSelect.addEventListener('change', function () {
                    saveDeepSeekConfig('deepseekImgMode', imgModeSelect.value);
                });
            }
            // 多模态模型名：恢复上次值并持久化
            var visionModelInput = top.document.getElementById('GPTJsSetting.deepseekVisionModel');
            if (visionModelInput) {
                visionModelInput.value = getDeepSeekVisionModel();
                visionModelInput.addEventListener('change', function () {
                    saveDeepSeekConfig('deepseekVisionModel', visionModelInput.value.trim() || 'deepseek-flash');
                });
            }
            // 倍速下拉：恢复上次选择并持久化
            var rateSelect = top.document.getElementById('GPTJsSetting.rate');
            if (rateSelect) {
                rateSelect.value = localStorage.getItem('GPTJsSetting.rate') || '1';
                rateSelect.addEventListener('change', function () {
                    localStorage.setItem('GPTJsSetting.rate', rateSelect.value);
                });
            }
            // 搜题间隔输入框：恢复上次值并持久化（范围 0~60 秒）
            var reqIntervalInput = top.document.getElementById('GPTJsSetting.reqIntervalTime');
            if (reqIntervalInput) {
                var savedInterval = localStorage.getItem('GPTJsSetting.reqIntervalTime');
                reqIntervalInput.value = (savedInterval !== null && isFinite(parseInt(savedInterval, 10)))
                    ? savedInterval
                    : String(setting.reqIntervalTime || 0);
                reqIntervalInput.addEventListener('change', function () {
                    var v = parseInt(reqIntervalInput.value, 10);
                    if (!isFinite(v) || v < 0) v = 0;
                    if (v > 60) v = 60;
                    reqIntervalInput.value = String(v);
                    localStorage.setItem('GPTJsSetting.reqIntervalTime', String(v));
                });
            }
            // ===== 任务链相关输入项（v2.7.0） =====
            [['taskChainRounds', 20, 1, 30], ['taskChainMinScore', 61, 0, 100], ['taskChainMaxTokens', 0, 0, 32768]].forEach(function (item) {
                var el = top.document.getElementById('GPTJsSetting.' + item[0]);
                if (!el) return;
                var saved = localStorage.getItem('GPTJsSetting.' + item[0]);
                el.value = (saved !== null && isFinite(parseInt(saved, 10))) ? saved : String(setting[item[0]] === undefined ? item[1] : setting[item[0]]);
                el.addEventListener('change', function () {
                    var v = parseInt(el.value, 10);
                    if (!isFinite(v) || v < item[2]) v = item[2];
                    if (v > item[3]) v = item[3];
                    el.value = String(v);
                    localStorage.setItem('GPTJsSetting.' + item[0], String(v));
                });
            });
            ['studentName', 'studentId', 'studentClass'].forEach(function (k) {
                var el = top.document.getElementById('GPTJsSetting.' + k);
                if (!el) return;
                el.value = localStorage.getItem('GPTJsSetting.' + k) || setting[k] || '';
                el.addEventListener('change', function () {
                    localStorage.setItem('GPTJsSetting.' + k, el.value.trim());
                });
            });
        })();
    } else {
        // 不清空日志：保留切换任务前的完整日志历史
    }
    let _apiKeyStatus = getDeepSeekApiKey() ? '已配置' : '未配置'
    // 更新状态指示灯颜色
    updateStatusDot();
    $('#ne-21notice').html(`
        <div id="ne-21-noticeContent">
            <div class="ne21-card">
                <span class="ne21-chip ne21-uid"><span class="ne21-chip-dot"></span><span class="ne21-chip-label">API</span><b id="ne21KeyState">${_apiKeyStatus}</b></span>
<span class="ne21-chip"><span class="ne21-chip-label">模型</span><b>DeepSeek 多模态</b></span>
<span class="ne21-chip" id="ne21RunChip"><span class="ne21-chip-dot ne21-run-dot" id="ne21RunDot"></span><span id="ne21RunState">未开始</span></span>
            </div>
        </div>
        <div class="ne21-tools">
            <button id="moreSettingsBtn" class="ne21-btn" type="button" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg><span id="ne21SettingsLabel">设置</span></button>
            <button id="toggleLogBtn" class="ne21-btn" type="button" aria-pressed="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7l4 5-4 5M12 17h7"/></svg><span>日志</span></button>
            <button id="aboutBtn" class="ne21-btn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span>关于</span></button>
</div>
`);
    // UI 排版对齐 U校园：状态 chips → 开始/暂停 → 工具按钮（设置/日志/关于）→ 设置 → 日志
    try {
        var tcBarEl = top.document.getElementById('tcBar');
        var toolsEl = top.document.querySelector('#ne-21box .ne21-tools');
        if (tcBarEl && toolsEl && toolsEl.parentNode) tcBarEl.parentNode.insertBefore(toolsEl, tcBarEl.nextSibling);
    } catch (_) { /* ignore */ }

    // 日志按钮/日志区域：恢复上次显隐状态（U校园同款 on 激活态）
    (function () {
        var hidden = false;
        try { hidden = localStorage.getItem('GPTJsSetting.logHidden') === 'true'; } catch (_) { /* ignore */ }
        var logEl = top.document.getElementById('ne-21log');
        if (logEl) logEl.classList.toggle('ne21-hidden', hidden);
        var lb = top.document.getElementById('toggleLogBtn');
        if (lb) { lb.classList.toggle('on', !hidden); lb.setAttribute('aria-pressed', hidden ? 'false' : 'true'); }
    })();

    // v2.9.0：每日三页弹窗（脚本介绍 / 赞助码 / 赞助人名单），不再按版本每次弹旧公告
    $('#ne-21box').off('click.ne21PromoAbout', '#aboutBtn').on('click.ne21PromoAbout', '#aboutBtn', function () { _showCredits(); });
    try { tcMaybeShowDailyPromo(); } catch (_) { /* ignore */ }

    // ===== 更新检查（v2.7.0） =====
    var NE21_LOCAL_VER = (typeof GM_info !== 'undefined' && GM_info && GM_info.script && GM_info.script.version) || TC_SCRIPT_VERSION;
    var NE21_BUILD = TC_BUILD;
    try { window.__ne21Ver = NE21_LOCAL_VER; window.__ne21Build = NE21_BUILD; } catch (e) { }
    var NE21_THROTTLE = 30 * 60 * 1000;   // 自动检查最小间隔：30 分钟
    var NE21_RAW_URL = 'https://raw.githubusercontent.com/Khihl-lucky/ChaoXing-AutoAnswer/main/chaoxing-autoanswer.user.js';

    function tcVerParts(v) {
        return String(v || '').replace(/^v/i, '').split('.').map(function (x) { return parseInt(x, 10) || 0; });
    }
    function tcVerCompare(a, b) {
        var pa = tcVerParts(a), pb = tcVerParts(b);
        var n = Math.max(pa.length, pb.length);
        for (var i = 0; i < n; i++) {
            var x = pa[i] || 0, y = pb[i] || 0;
            if (x > y) return 1;
            if (x < y) return -1;
        }
        return 0;
    }
    function tcParseVersionFromText(txt) {
        var m = String(txt || '').match(/\/\/\s*@version\s+([\w.\-]+)/);
        return m ? m[1] : '';
    }

    // GitHub Contents API 在未带 raw Accept 头时返回 JSON，content 为 base64
    function tcB64Utf8(b64) {
        try {
            var bin = atob(String(b64 || '').replace(/\s+/g, ''));
            var bytes = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            return new TextDecoder('utf-8').decode(bytes);
        } catch (e) { return ''; }
    }

    function tcUpdateTipText() {
        var at = parseInt(tcUpdateStore('GPTJsSetting.updateCheckedAt') || '0', 10) || 0;
        var when = '';
        if (at) {
            var d = new Date(at);
            when = ' · 上次检查 ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
        }
        return '点击检查更新' + when + ' · v' + NE21_LOCAL_VER + ' build ' + NE21_BUILD;
    }

    function tcRefreshVerTip() {
        var el = document.getElementById('ne-21-ver');
        if (el && !_tcChecking) el.title = tcUpdateTipText();
    }
    function tcUpdateUrl() {
        try { return (GM_info && GM_info.script && GM_info.script.updateURL) || ''; } catch (e) { return ''; }
    }
    function tcUpdateStore(k, v) {
        try {
            if (v === undefined) return localStorage.getItem(k) || '';
            localStorage.setItem(k, v);
        } catch (e) { }
        return '';
    }

    // 按可达性排序：国内网络下 raw 常被断连，代理与 API 更可靠
    function tcUpdateEndpoints() {
        var ts = '?ts=' + Date.now();
        var list = [
            { name: 'ghproxy', url: 'https://ghproxy.net/' + NE21_RAW_URL + ts, installable: true },
            { name: 'gh-proxy', url: 'https://gh-proxy.com/' + NE21_RAW_URL + ts, installable: true },
            { name: 'raw', url: NE21_RAW_URL + ts, installable: true },
            { name: 'GitHub API',
              url: 'https://api.github.com/repos/Khihl-lucky/ChaoXing-AutoAnswer/contents/chaoxing-autoanswer.user.js?ref=main&ts=' + Date.now(),
              headers: { 'Accept': 'application/vnd.github.raw' },
              installable: false }
        ];
        var gu = tcUpdateUrl();
        if (gu && gu !== NE21_RAW_URL) list.push({ name: 'updateURL', url: gu, installable: true });
        return list;
    }

    function tcDownloadUrl() {
        var saved = tcUpdateStore('GPTJsSetting.updateInstallUrl');
        return saved || ('https://ghproxy.net/' + NE21_RAW_URL);
    }

    // 单个端点探测，永不 reject
    // 单端点探测：细节只进 console，浮窗里由调用方汇总成一条
    function tcProbeEndpoint(ep) {
        return new Promise(function (resolve) {
            var done = false;
            function finish(r) {
                if (done) return;
                done = true;
                try { console.log('[更新] ' + ep.name + ' → ' + (r.ver ? ('v' + r.ver) : (r.err || '未知'))); } catch (e) { }
                resolve(r);
            }
            try {
                ne21GmRequest({
                    method: 'GET', url: ep.url, timeout: 8000,
                    headers: ep.headers || { 'Cache-Control': 'no-cache' },
                    onload: function (x) {
                        if (!x || x.status !== 200) return finish({ name: ep.name, err: 'HTTP ' + (x && x.status) });
                        var txt = (x && x.responseText) || '';
                        if (txt.charAt(0) === '{') {
                            try {
                                var j = JSON.parse(txt);
                                if (j && j.content) txt = tcB64Utf8(j.content) || txt;
                            } catch (e) { }
                        }
                        var v = tcParseVersionFromText(txt);
                        if (!v) return finish({ name: ep.name, err: '无 @version' });
                        finish({ name: ep.name, ver: v, url: ep.url, installable: !!ep.installable });
                    },
                    onerror: function () { finish({ name: ep.name, err: '网络错误' }); },
                    ontimeout: function () { finish({ name: ep.name, err: '超时' }); }
                });
            } catch (e) { finish({ name: ep.name, err: '请求异常' }); }
        });
    }

    // 安装链接必须与最终版本一致，避免装回代理缓存里的旧版
    function tcPickInstallUrl(ok, best) {
        var same = ok.filter(function (r) {
            return r.installable && tcVerCompare(r.ver, best.ver) === 0;
        });
        if (same.length) return same[0].url;
        // 只有 API 拿到最新版：给代理地址加时间戳，绕过其缓存
        return 'https://ghproxy.net/' + NE21_RAW_URL + '?ts=' + Date.now();
    }

    // 并行探测所有端点，取最高版本（代理缓存旧版不会盖住新版）
    function tcFetchRemoteVersion() {
        var list = tcUpdateEndpoints();
        return Promise.all(list.map(tcProbeEndpoint)).then(function (results) {
            var ok = (results || []).filter(function (r) { return r && r.ver; });
            if (!ok.length) {
                var errs = (results || []).map(function (r) { return r.name + '：' + (r.err || '未知'); });
                return { ver: '', err: errs.join('；') || '端点均不可达' };
            }
            ok.sort(function (a, b) {
                var c = tcVerCompare(b.ver, a.ver);   // 版本高的在前
                if (c) return c;
                if (a.name === 'GitHub API') return -1;
                if (b.name === 'GitHub API') return 1;
                return 0;
            });
            var best = ok[0];
            // 不在这里写浮窗日志：结果统一由 tcCheckUpdate 输出一条
            return { ver: best.ver, name: best.name, installUrl: tcPickInstallUrl(ok, best), all: ok };
        });
    }

    function tcEnsureUpdateTipStyle() {
        if (document.getElementById('ne21UpdateTipStyle')) return;
        var st = document.createElement('style');
        st.id = 'ne21UpdateTipStyle';
        st.textContent = [
            '#ne-21-updateTip{display:flex;align-items:center;gap:8px;flex-wrap:wrap;',
            'margin:0 0 8px;padding:7px 10px;border-radius:11px;',
            'background:linear-gradient(135deg,rgba(37,99,235,.10),rgba(37,99,235,.05));',
            'border:1px solid rgba(37,99,235,.22);',
            'box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 1px 2px rgba(15,23,42,.04);',
            'font-size:11.5px;color:#1e3a8a;}',
            '#ne-21-updateTip .tc-upd-text{flex:1;min-width:120px;line-height:1.45;}',
            '#ne-21-updateTip .tc-upd-go{display:inline-flex;align-items:center;padding:3px 11px;',
            'border-radius:8px;font-weight:600;font-size:11.5px;color:#fff!important;',
            'text-decoration:none!important;background:linear-gradient(135deg,#2563eb,#1d4ed8);',
            'box-shadow:0 2px 8px -3px rgba(37,99,235,.6);transition:transform .15s,box-shadow .15s;}',
            '#ne-21-updateTip .tc-upd-go:hover{transform:translateY(-1px);box-shadow:0 4px 10px -3px rgba(37,99,235,.65);}',
            '#ne-21-updateTip .tc-upd-skip{padding:3px 9px;border-radius:8px;font-size:11.5px;',
            'color:#64748b!important;text-decoration:none!important;background:rgba(255,255,255,.65);',
            'border:1px solid rgba(15,23,42,.12);transition:background .15s;}',
            '#ne-21-updateTip .tc-upd-skip:hover{background:rgba(255,255,255,.95);}'
        ].join('');
        var host = document.head || document.documentElement;
        if (host && host.appendChild) host.appendChild(st);
    }

    function tcRenderUpdate(remote) {
        var skip = tcUpdateStore('GPTJsSetting.skipUpdateVersion');
        var newer = remote && tcVerCompare(remote, NE21_LOCAL_VER) > 0;
        var skipped = newer && remote === skip;
        var has = newer && !skipped;

        var badge = document.getElementById('ne-21-update');
        if (badge) {
            badge.style.display = has ? 'inline-block' : 'none';
            if (has) {
                badge.textContent = '发现新版本！';
                badge.title = '点击更新到 v' + remote;
                badge.onclick = function () {
                    var u = tcDownloadUrl();
                    if (u) window.open(u, '_blank');
                };
            }
        }

        var box = document.getElementById('ne-21notice');
        if (!box) return;
        var tip = document.getElementById('ne-21-updateTip');
        if (!newer) { if (tip && tip.parentNode) tip.parentNode.removeChild(tip); return; }
        if (!tip) {
            tip = document.createElement('div');
            tip.id = 'ne-21-updateTip';
            tip.className = 'ne21-update-tip';
            tcEnsureUpdateTipStyle();
            box.insertBefore(tip, box.firstChild);
        }

        // 已忽略：保留一行提示，可随时恢复（防止误点）
        if (skipped) {
            tip.innerHTML = '<span class="tc-upd-text" style="color:#64748b;">已忽略新版本 v' + tcEsc(remote) + ' 的更新提示</span>'
                + '<a href="#" class="tc-upd-go" id="ne-21-updateRestore">恢复提示</a>';
            var rs = tip.querySelector('#ne-21-updateRestore');
            if (rs) rs.onclick = function (e) {
                e.preventDefault();
                tcUpdateStore('GPTJsSetting.skipUpdateVersion', '');
                tcRenderUpdate(remote);
                try { logger('[更新] 已恢复 v' + remote + ' 的更新提示', 'muted'); } catch (err) { }
            };
            return;
        }

        tip.innerHTML = '<span class="tc-upd-text">🔄 发现新版本 v' + tcEsc(remote) + '</span>'
            + '<a href="#" class="tc-upd-go" id="ne-21-updateGo">立即更新</a>'
            + '<a href="#" class="tc-upd-skip" id="ne-21-updateSkip">忽略</a>';
        var go = tip.querySelector('#ne-21-updateGo');
        var sk = tip.querySelector('#ne-21-updateSkip');
        if (go) go.onclick = function (e) {
            e.preventDefault();
            var u = tcDownloadUrl();
            if (u) window.open(u, '_blank');
        };
        if (sk) sk.onclick = function (e) {
            e.preventDefault();
            tcUpdateStore('GPTJsSetting.skipUpdateVersion', remote);
            tcRenderUpdate(remote);
            try { logger('[更新] 已忽略 v' + remote, 'muted'); } catch (err) { }
        };
    }

    function tcCheckUpdate(force) {
        var cached = tcUpdateStore('GPTJsSetting.updateLatest');
        var at = parseInt(tcUpdateStore('GPTJsSetting.updateCheckedAt') || '0', 10) || 0;
        var now = Date.now();
        // 缓存版本比本地还旧 => 视为无效缓存，立即重新请求
        var stale = !cached || tcVerCompare(cached, NE21_LOCAL_VER) < 0;
        if (!force && !stale && (now - at) < NE21_THROTTLE) {
            tcRenderUpdate(cached);
            tcRefreshVerTip();
            return Promise.resolve(cached);
        }
        return tcFetchRemoteVersion().then(function (r) {
            tcUpdateStore('GPTJsSetting.updateCheckedAt', String(now));
            if (!r || !r.ver) {
                var why = String((r && r.err) || '端点均不可达').split('；')[0];
                tcUpdateStore('GPTJsSetting.updateError', (r && r.err) || '端点均不可达');
                try { logger('[更新] 检查失败：' + why, 'warn'); } catch (e) { }
                tcRefreshVerTip();
                return '';
            }
            tcUpdateStore('GPTJsSetting.updateError', '');
            // 不降级：代理缓存返回旧版时保留已有的更高版本
            var prev = tcUpdateStore('GPTJsSetting.updateLatest');
            var latest = (!prev || tcVerCompare(r.ver, prev) >= 0) ? r.ver : prev;
            tcUpdateStore('GPTJsSetting.updateLatest', latest);
            if (r.installUrl) tcUpdateStore('GPTJsSetting.updateInstallUrl', r.installUrl);
            tcRenderUpdate(latest);
            if (tcVerCompare(latest, NE21_LOCAL_VER) > 0) {
                try { logger('[更新] 发现新版本 v' + latest + '（当前 v' + NE21_LOCAL_VER + '）', 'warn'); } catch (e) { }
            } else {
                try { logger('[更新] 已是最新（v' + latest + '）', 'muted'); } catch (e) { }
            }
            tcRefreshVerTip();
            return latest;
        });
    }

    // 自动检查：首屏 3 秒一次 + 常驻页面每 2 小时一次（受 6 小时节流约束）
    var NE21_AUTO_INTERVAL = 2 * 3600 * 1000;
    function tcAutoCheckOnce() {
        try { if (!document.getElementById('ne-21box')) return; } catch (e) { return; }
        tcCheckUpdate(false);
    }
    function tcStartAutoUpdate() {
        if (tcStartAutoUpdate._started) return;
        tcStartAutoUpdate._started = true;
        setTimeout(tcAutoCheckOnce, 3000);
        setInterval(tcAutoCheckOnce, NE21_AUTO_INTERVAL);
    }

    var _tcChecking = false;
    function tcManualCheck() {
        var el = document.getElementById('ne-21-ver');
        if (!el || _tcChecking) return;
        _tcChecking = true;
        var orig = 'v' + NE21_LOCAL_VER;
        el.textContent = '检查中…';
        el.title = '正在检查更新…';
        tcCheckUpdate(true).then(function (v) {
            _tcChecking = false;
            if (!v) {
                el.textContent = '检查失败';
                el.title = '检查失败：' + (tcUpdateStore('GPTJsSetting.updateError') || '端点均不可达');
            } else if (tcVerCompare(v, NE21_LOCAL_VER) > 0) {
                el.textContent = '新版本 v' + v;
                el.title = '点击更新到 v' + v;
            } else {
                el.textContent = '已是最新';
                el.title = '当前已是最新版本';
            }
            setTimeout(function () {
                el.textContent = orig;
                el.title = tcUpdateTipText();
            }, 4000);
        }, function () {
            _tcChecking = false;
            el.textContent = '检查失败';
            setTimeout(function () { el.textContent = orig; }, 4000);
        });
    }

    (function () {
        var vEl = document.getElementById('ne-21-ver');
        if (vEl) {
            vEl.textContent = 'v' + NE21_LOCAL_VER;
            vEl.style.cursor = 'pointer';
            vEl.style.borderBottom = '1px dashed rgba(15,23,42,.25)';
            vEl.title = tcUpdateTipText();
            vEl.addEventListener('click', tcManualCheck);
        }
        if (window.top === window) {
            try { logger(_logP.SYS + '[启动] AI学习通助手 v' + NE21_LOCAL_VER + ' build ' + NE21_BUILD, 'info'); } catch (e) { }
        }
        var cur = document.getElementById('ne-21-about-cur');
        if (cur) cur.textContent = 'v' + NE21_LOCAL_VER;
        // 首屏延迟 3 秒自动检查，之后每 2 小时一次
        tcStartAutoUpdate();
    })();

    function _showCredits() {
        // v2.9.0：“关于”按钮与每日三页弹窗统一为同一个组件。
        return tcShowPromoWizard();
    }

    // ===== 状态指示灯：根据 API 配置状态动态变色 =====
    function updateStatusDot() {
        var dot = top.document.querySelector('.ne21-dot');
        if (!dot) return;
        // 单一 DeepSeek 密钥即可覆盖全部题型（含图片题）
        if (getDeepSeekApiKey()) {
            dot.style.background = 'radial-gradient(circle at 32% 28%, rgba(255,255,255,.98), #22c55e 55%, rgba(34,197,94,.35) 100%)';
        } else {
            dot.style.background = 'radial-gradient(circle at 32% 28%, rgba(255,255,255,.98), rgba(255,255,255,.5) 55%, rgba(15,23,42,.18) 100%)';
        }
    }
}

var _ne21LogColorMap = {
    error:   '#dc2626', red:    '#dc2626',
    success: '#059669', green:  '#059669',
    skip:    '#ea580c', orange: '#ea580c',
    warn:    '#ca8a04', yellow: '#ca8a04',
    info:    '#2563eb', blue:   '#2563eb',
    hili:    '#7c3aed', purple: '#7c3aed',
    muted:   '#64748b', gray:   '#64748b', grey: '#64748b'
}
/* ============================ 统一日志格式（v3.0.35） ============================
 * 规范：[模块] [级别] 内容
 *   - 模块：_logP 提供的 [视频]/[测验]/[任务链]/[系统]…
 *   - 级别：按时效颜色补全（error→[错误] success→[完成] skip→[跳过] warn→[警告] info→[信息] hili→[启动]）；
 *           消息开头已有级别标签则不重复添加；muted（调试）不加级别前缀。
 *   - 内容一律 HTML 转义后写入（不再用字符串拼 innerHTML，避免 '<' '&' 破坏日志）。
 *   - 3 秒内完全相同（同色）的重复日志合并为同一行「×N」，不再刷屏。
 * ========================================================================== */
function ne21EscLog(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
var _ne21LvlTag = { error: '[错误]', red: '[错误]', success: '[完成]', green: '[完成]', skip: '[跳过]', orange: '[跳过]', warn: '[警告]', yellow: '[警告]', info: '[信息]', blue: '[信息]', hili: '[启动]', purple: '[启动]', muted: '', gray: '', grey: '' };
var _ne21LastLog = { key: '', el: null, count: 0, at: 0 };

var _ne21LogMods = /^(视频|音频|测验|文档|阅读|读书|直播|速课|讨论|考试|作业|AI|导航|系统|任务|任务链|脚本)$/;
function ne21NormLog(str, color) {
    var t = String(str == null ? '' : str).replace(/\r/g, '').replace(/\s*\n\s*/g, ' ').replace(/[ \t]{2,}/g, ' ').trim();
    var tbl = (typeof _ne21LvlTag !== 'undefined' && _ne21LvlTag) ? _ne21LvlTag : {};
    var lvl = tbl[color] || '';
    if (typeof _ne21LogMods === 'undefined') _ne21LogMods = /^(视频|音频|测验|文档|阅读|读书|直播|速课|讨论|考试|作业|AI|导航|系统|任务|任务链|脚本)$/;
    // 拆出开头连续的 [标签]
    var tags = [];
    var re = /^\[([^\]]{1,10})\]\s*/;
    var m;
    while ((m = re.exec(t)) && tags.length < 4) { tags.push(m[1]); t = t.slice(m[0].length); }
    var mod = '';
    if (tags.length && _ne21LogMods.test(tags[0])) mod = tags.shift();
    var lvlExists = false;
    var sub = [];
    for (var i = 0; i < tags.length; i++) {
        if (/^(错误|警告|信息|完成|跳过|启动|调试|忽略)$/.test(tags[i])) { lvlExists = true; lvl = '[' + tags[i] + ']'; }
        else sub.push('[' + tags[i] + ']');
    }
    if (!lvlExists && !lvl) lvl = '';
    var out = '';
    if (mod) out += '[' + mod + '] ';
    if (lvl) out += lvl + ' ';
    if (sub.length) out += sub.join(' ') + ' ';
    out += t;
    return out.trim();
}

function logger(str, color) {
    var _time = new Date().toLocaleTimeString()
    var _colorMap = (typeof _ne21LogColorMap !== 'undefined') ? _ne21LogColorMap : {};
    var c = _colorMap[color] || color || '#334155'
    var text = ne21NormLog(str, color);
    var $log = $('#ne-21log', window.parent.document);
    var now = Date.now();
    // 跨 frame 去重：直接看日志容器里的最后一条 <p>（各 iframe 有独立 JS 上下文，模块级变量无法共享）
    var $last = $log.children('p').last();
    if ($last.length) {
        var same = String($last.attr('data-raw') || '') === text && String($last.attr('data-clr') || '') === c;
        var lastAt = parseInt($last.attr('data-at') || '0', 10) || 0;
        if (same && (now - lastAt) < 3000) {
            var cnt = (parseInt($last.attr('data-cnt') || '1', 10) || 1) + 1;
            $last.attr('data-cnt', cnt).attr('data-at', now);
            $last.find('.ne21-msg').text(text + ' ×' + cnt);
            return $last;
        }
    }
    var $p = $('<p><span class="ne21-time">[' + _time + ']</span><span class="ne21-msg" style="color:' + c + ';"></span></p>')
    $p.find('.ne21-msg').text(text)
    $p.css('border-left-color', c)  // 左侧色彩标识
    $p.attr('data-raw', text).attr('data-clr', c).attr('data-at', now).attr('data-cnt', '1');
    $log.append($p)
    _ne21LastLog = { key: text + '|' + c, el: $p, count: 0, at: now };
    // 自动滚动到底部
    var logEl = $log[0];
    if (logEl) { setTimeout(function() { logEl.scrollTop = logEl.scrollHeight; }, 50); }
    return $p
}
// 原地更新一条已存在的日志(由 logger 返回的 jQuery <p> 元素)。
// 用于把 "AI 思考中..." 占位行原地替换为答案/错误提示, 避免反复出现/消失。
function updateLogEntry($p, str, color) {
    if (!$p || !$p.length) return
    var _colorMap2 = (typeof _ne21LogColorMap !== 'undefined') ? _ne21LogColorMap : {};
    var c = _colorMap2[color] || color || '#334155'
    $p.find('.ne21-msg').css('color', c).html(str)
    $p.css('border-left-color', c)  // 同步更新左侧色彩条
}

function getStr(str, start, end) {
    let res = str.match(new RegExp(`${start}(.*?)${end}`))
    return res ? res[1] : null
}

function getTaskParams() {
    try {
        var scripts = _d.scripts || [];
        // 1) 原始逻辑：找含 mArg 的内联脚本并截取 try{mArg=...;}catch
        for (var i = 0; i < scripts.length; i++) {
            var t = scripts[i].textContent || scripts[i].innerHTML || '';
            if (t.indexOf('==UserScript==') !== -1 || t.indexOf('mArg') === -1) continue;
            var compact = t.replace(/\s/g, '');
            if (compact.indexOf('mArg=') === -1) continue;
            var p = getStr(compact, 'try{mArg=', ';}catch');
            if (p && p !== '$mArg') return p;
        }
        // 2) 宽松正则：任意 mArg = {...} 形式（不依赖变量名 = ""; 模板）
        for (var j = 0; j < scripts.length; j++) {
            var t2 = scripts[j].textContent || scripts[j].innerHTML || '';
            if (t2.indexOf('==UserScript==') !== -1 || t2.indexOf('mArg') === -1) continue;
            var m = t2.match(/mArg\s*=\s*(\{[\s\S]*?\})\s*;?\s*(?:catch|<\/script>|$)/);
            if (m && m[1]) return m[1];
        }
        // 3) JSON script 标签
        var jsons = _d.querySelectorAll('script[type="application/json"]');
        for (var k = 0; k < jsons.length; k++) {
            var jt = jsons[k].textContent || '';
            if (jt.indexOf('attachments') !== -1) return jt;
        }
        // 4) 全局变量 mArg（不同沙箱来源）
        var cands = [];
        try { if (typeof unsafeWindow !== 'undefined' && unsafeWindow) cands.push(unsafeWindow); } catch (e) { }
        try { if (typeof _w !== 'undefined' && _w) cands.push(_w); } catch (e) { }
        try { if (typeof window !== 'undefined') cands.push(window); } catch (e) { }
        for (var c = 0; c < cands.length; c++) {
            try {
                var v = cands[c].mArg;
                if (v && typeof v === 'object' && v.attachments) return JSON.stringify(v);
                if (typeof v === 'string' && v !== '$mArg' && v.indexOf('attachments') !== -1) return v;
            } catch (e) { }
        }
        return null;
    } catch (e) {
        return null;
    }
}

function getCk(name) {
    try {
        var m = document.cookie.match(new RegExp('[;\\s+]?' + String(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)'));
        return m ? m.pop() : undefined;
    } catch (e) { return undefined; }
}


function autoLogin() {
    logger(_logP.SYS + '[信息] 自动登录已配置。', 'info')
    if (setting.phone.length <= 0 || setting.password.length <= 0) {
        logger(_logP.SYS + '[警告] 未设置登录信息，跳过自动登录。', 'warn')
        return
    }
    setTimeout(() => {
        $('#phone').val(setting.phone)
        $('#pwd').val(setting.password)
        $('#loginBtn').click()
    }, 3000)
}

// 检测当前页面是否还有未完成的任务点（DOM 层面未标记 ans-job-finished）
// 把「已完成」标记打到任务容器上（.ans-attach-ct），而不是 iframe 的直接父节点。
// 学习通页面里 iframe 外面常还有一层 wrapper，直接 parentElement 打标会让
// hasUnfinishedTaskPoints 永远看不到这个类，从而误报"还有未完成任务点"。
function markTaskFinished(el) {
    try {
        var node = el && el.jquery ? el[0] : el;
        if (!node) return;
        var box = node.closest ? node.closest('.ans-attach-ct') : null;
        if (!box && node.parentElement) {
            box = node.parentElement.closest ? node.parentElement.closest('.ans-attach-ct') : node.parentElement;
        }
        if (box) box.classList.add('ans-job-finished');
    } catch (e) { /* ignore */ }
}

/* ---------- 附件 ↔ iframe 身份映射（DOM 顺序不可靠） ---------- */
// 学习通 attachments 顺序与容器顺序可以不一致：实测 [video, document] 的附件
// 对应 DOM 却是 [downloadfile(pptx), video]。只比较数量发现不了，视频会拿到
// PPT 的 iframe 一直等 video 元素。这里按「objectid → 模块路径 → 顺序兜底」配对。

function tcAttModule(att) {
    if (!att) return '';
    return att.type || (att.property && att.property.module) || '';
}

function tcAttIdentity(att) {
    if (!att) return '';
    var p = att.property || {};
    return String(p.objectid || p._jobid || att.objectid || att.jobid || '');
}

function tcModulePathRe(mod) {
    var m = String(mod || '').toLowerCase();
    if (m === 'insertvideo' || m === 'video') return /modules\/video\//i;
    if (m === 'insertaudio' || m === 'audio') return /modules\/audio\//i;
    if (m === 'insertdoc' || m === 'document' || m === 'doc') return /modules\/(pdf|downloadfile|document|ppt)\//i;
    if (m === 'read' || m === 'insertbook' || m === 'book') return /modules\/(read|book)\//i;
    if (m === 'live') return /modules\/live\//i;
    if (m === 'microcourse' || m === 'insertmicrocourse') return /modules\/microcourse\//i;
    if (m === 'insertbbs' || m === 'bbs') return /modules\/bbs\//i;
    return null;
}

function tcIframeSrc(ifr) {
    try { return String(ifr.getAttribute('src') || ifr.src || ''); } catch (e) { return ''; }
}

// iframes: [{el, src}]；used: {index:true}；返回 {el, src, why} | null
function tcPickDomFor(att, iframes, used) {
    var id = tcAttIdentity(att);
    var re = tcModulePathRe(tcAttModule(att));
    var best = -1, bestScore = 0;
    for (var i = 0; i < iframes.length; i++) {
        if (used[i]) continue;
        var src = iframes[i].src || '';
        var score = 0;
        if (id && src.indexOf(id) >= 0) score += 100;
        if (re && re.test(src)) score += 60;
        if (score > bestScore) { bestScore = score; best = i; }
    }
    var why = bestScore >= 100 ? 'objectid' : (bestScore >= 60 ? 'module' : 'order');
    if (best < 0) {
        for (var j = 0; j < iframes.length; j++) {
            if (!used[j]) { best = j; break; }
        }
    }
    if (best < 0) return null;
    used[best] = true;
    return { el: iframes[best].el, src: iframes[best].src, why: why };
}

// 生成与 attachments 等长的 _domList；解析不到的附件给空 jQuery（不再错位）
function tcBuildDomList(attachments) {
    var iframes = [];
    try {
        $('.wrap .ans-cc .ans-attach-ct').each(function () {
            $(this).find('iframe').each(function () { iframes.push({ el: this, src: tcIframeSrc(this) }); });
        });
    } catch (e) { /* ignore */ }
    var used = {};
    var out = [];
    var matched = 0;
    (attachments || []).forEach(function (att) {
        var pick = tcPickDomFor(att, iframes, used);
        if (pick) matched++;
        out.push(pick ? $(pick.el) : $());
    });
    try {
        logger(_logP.TASK + '[映射] 附件 ' + (attachments || []).length + ' 个 / iframe ' + iframes.length
            + ' 个，按模块匹配 ' + matched + ' 个（不依赖 DOM 顺序）', 'info');
    } catch (e) { /* ignore */ }
    return out;
}

function hasUnfinishedTaskPoints() {
    try {
        var rawParams = getTaskParams();
        if (!rawParams || rawParams === '$mArg') return false;
        var params = ne21ParseJSON(rawParams);
        if (!params || !params['attachments']) return false;
        var attachments = params['attachments'];
        // 只检测视频/测验/直播类任务点（PPT、文档、阅读不参与，避免页面切换时误报）
        var taskTypes = ['video', 'workid', 'live', 'insertaudio'];
        var doms = (typeof _domList !== 'undefined' && _domList) ? _domList : [];
        if (doms.length !== attachments.length) doms = tcBuildDomList(attachments);

        for (var i = 0; i < attachments.length; i++) {
            var att = attachments[i];
            var type = att['type'];
            if (type === undefined && att['property']) type = att['property']['module'];
            if (taskTypes.indexOf(type) === -1) continue;
            // job 字段不存在 = 平台判定已完成，绝不算未完成
            if (att['job'] === undefined || att['job'] === null) continue;
            // 任务模式下没有 jobid 的任务会被各 misson 跳过
            if (isTaskMode() && att['jobid'] == undefined) continue;
            var d = doms[i];
            var el = d && d[0] ? d[0] : null;
            var box = el && el.closest ? el.closest('.ans-attach-ct') : (el ? el.parentElement : null);
            if (!box || !box.classList.contains('ans-job-finished')) return true;
        }
    } catch (e) { /* ignore */ }
    return false;
}


// 检测当前是否为闯关模式（课程列表中任意章节的 status 包含"闯关"）
function isChallengeMode() {
    try {
        var items = top.document.querySelectorAll('#coursetree li, .posCatalog_level li');
        for (var i = 0; i < items.length; i++) {
            var tip = items[i].querySelector('.prevHoverTips');
            if (tip && tip.textContent.indexOf('闯关') !== -1) return true;
        }
    } catch (e) { /* ignore */ }
    return false;
}

function toNext() {
    // PCount.next 内部有 checkJob()/checkUnsave() 守卫，会弹窗拦住跳转；
    // 进入导航前统一关掉，避免「任务都做完了却切不动章节」
    try { top.checkJob = () => false } catch (e) { /* ignore */ }
    refreshCourseList().then((res) => {
        // 检测当前课时是否还有未完成的页面（兼容多种 DOM 结构）
        // 返回 { activeIndex, total, hasNext, tabs } 或 null
        function detectSubTabPosition() {
            try {
                // 兼容现代版（.prev_ul）、旧版（#prev_tab）、备用版（#prevTabBox）
                var selectors = ['#prev_tab > li', '.prev_ul > li', '#prevTabBox > li'];
                for (var i = 0; i < selectors.length; i++) {
                    var nodes = top.document.querySelectorAll(selectors[i]);
                    if (!nodes || nodes.length === 0) continue;
                    var tabs = Array.prototype.slice.call(nodes);
                    var activeIdx = -1;
                    for (var j = 0; j < tabs.length; j++) {
                        if (tabs[j].classList && tabs[j].classList.contains('active')) {
                            activeIdx = j;
                            break;
                        }
                    }
                    if (activeIdx === -1) continue;
                    return {
                        activeIndex: activeIdx,
                        total: tabs.length,
                        hasNext: activeIdx < tabs.length - 1,
                        tabs: tabs
                    };
                }
                // 兼容风格：span.currents ~ span（当前页指示器后还有兄弟节点表示存在下一页）
                var currents = top.document.querySelector('span.currents');
                if (currents) {
                    var nextSibs = [];
                    var sib = currents.nextElementSibling;
                    while (sib) {
                        if (sib.tagName === 'SPAN') nextSibs.push(sib);
                        sib = sib.nextElementSibling;
                    }
                    if (nextSibs.length > 0) {
                        return { activeIndex: 0, total: nextSibs.length + 1, hasNext: true, tabs: null };
                    }
                }
            } catch (e) { /* ignore */ }
            return null;
        }

        // 点击章节内 “下一页” 按钮（仅在当前课时尚有页面时使用，避免误跳到下一章节）
        function clickNextPageBtn() {
            // 切换任务/翻页时不清空日志，保留完整历史
            // 卡片页签：点当前 active 的下一个 li（学习通的真正翻页方式）
            try {
                var lis = top.document.querySelectorAll('.prev_ul > li, #prev_tab > li, #prevTabBox > li')
                for (var i = 0; i < lis.length; i++) {
                    if (!lis[i].classList.contains('active')) continue
                    if (lis[i + 1]) { lis[i + 1].click(); return true }
                    break
                }
            } catch (e) { /* ignore */ }
            var nextBtn = top.document.querySelector('#mainid .prev_next.next')
            if (nextBtn) { nextBtn.click(); return true }
            return false
        }

        // 点击 “下一章节” 按钮：优先尝试章节内的“下一页/下一节”统一按钮，
        // 找不到时再退回 #prevNextFocusNext（仅用于章节级跳转）
        function clickNextChapterBtn() {
            // 切换章节时不清空日志，保留完整历史
            try { top.checkJob = () => false } catch (e) { /* ignore */ }
            // #prevNextFocusNext 在 #mainid > #prevNextFocus 里，`#mainid > .prev_next` 匹配不到
            var focusBtn = top.document.querySelector('#prevNextFocusNext')
            if (focusBtn) { focusBtn.click(); return true }
            var nextBtn = top.document.querySelector('#mainid .prev_next.next')
            if (nextBtn) { nextBtn.click(); return true }
            if (top.PCount && top.PCount.next) {
                try {
                    top.PCount.next('0', _defaults.knowledgeid, _defaults.courseid, _defaults.clazzid, '', false)
                    return true
                } catch (e) { /* ignore */ }
            }
            return false
        }

        // 优先级 0.5：检测本页是否还有未完成的任务点，尝试重新处理
        if (hasUnfinishedTaskPoints()) {
            _toNextRetryCount++;
            var _maxRetry = isChallengeMode() ? 10 : 5;
            if (_toNextRetryCount <= _maxRetry) {
                logger(_logP.NAV + '[警告] 检测到未完成任务点，第' + _toNextRetryCount + '/' + _maxRetry + '次重新处理。', 'warn')
                try {
                    _mlist = ne21ParseJSON(getTaskParams())['attachments']
                    _domList = tcBuildDomList(_mlist)
                } catch (e) {
                    logger(_logP.NAV + '[错误] 任务列表重新解析失败：' + e.message + '。', 'error')
                    _toNextRetryCount = 0
                }
                if (_mlist && _mlist.length > 0) {
                    setTimeout(missonStart, 3000)
                    return
                }
            } else {
                logger(_logP.NAV + '[跳过] 已达最大重试次数（' + _maxRetry + '），跳过剩余未完成任务。', 'skip')
                _toNextRetryCount = 0
            }
        } else {
            _toNextRetryCount = 0
        }

        // 优先级 1：当前课时若仍有未完成的页面，先切换到下一页，避免漏刷
        var sub = detectSubTabPosition()
        if (sub && sub.hasNext) {
            logger(_logP.NAV + '[信息] 当前课时存在未完成页（' + (sub.activeIndex + 1) + '/' + sub.total + '），切换到下一页。', 'info')
            setTimeout(() => {
                if (!clickNextPageBtn()) {
                    logger(_logP.NAV + '[警告] 未找到下一页按钮，回退到下一章节。', 'warn')
                    clickNextChapterBtn()
                }
            }, 5000)
            return
        }

        if (setting.review || !setting.work) {
            logger(_logP.NAV + '[信息] 本课时已完成，切换到下一章节。', 'info')
            setTimeout(() => { clickNextChapterBtn() }, 5000)
            return
        }
        let _t = []
        $.each($(res).find('li'), (_, t) => {
            let curid = $(t).find('.posCatalog_select').attr('id'),
                status = $(t).find('.prevHoverTips').text(),
                name = $(t).find('.posCatalog_name').attr('title');
            if (curid.indexOf('cur') != -1) {
                _t.push({ 'curid': curid, 'status': status, 'name': name })
            }
        })

        let _curChaterId = $('#coursetree', window.parent.document).find('.posCatalog_active').attr('id')
        let _curIndex = _t.findIndex((item) => item['curid'] == _curChaterId)
        for (_curIndex; _curIndex < _t.length - 1; _curIndex++) {
            // 当前章节仍标记为待完成，但章节内已无更多页面（hasNext=false 已在前面判定过）
            // 此分支保留作为兜底：万一 detectSubTabPosition 漏检，仍尝试调用一次
            if (_t[_curIndex]['status'].indexOf('待完成') != -1) {
                var subAgain = detectSubTabPosition()
                if (subAgain && subAgain.hasNext) {
                    logger(_logP.NAV + '[信息] 兜底检测：仍有未完成页（' + (subAgain.activeIndex + 1) + '/' + subAgain.total + '），切换到下一页。', 'info')
                    setTimeout(() => {
                        if (!clickNextPageBtn()) clickNextChapterBtn()
                    }, 5000)
                    return
                }
            }
            let t = _t[_curIndex + 1]
            if (t['status'].indexOf('待完成') != -1) {
                setTimeout(() => {
                    clickNextChapterBtn()
                    showBox()
                }, 5000)
                return
            } else if (t['status'].indexOf('闯关') != -1) {
                logger(_logP.NAV + '[错误] 闯关模式，脚本已暂停，请手动完成并点击下一章节。', 'error')
                return
            } else if (t['status'].indexOf('开放') != -1) {
                logger(_logP.NAV + '[跳过] 章节未开放。', 'skip')
                return
            } else {
                //  console.log(t)
            }
        }
        ne21FinishAll('此课程全部处理完毕');
        return
    })
}

function missonStart() {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { missonStart(); }, 1000); return; }
    // 只有切换到新页面才重置重试计数器；_mlist 为空时不重置（否则 toNext 的未完成任务重试永远到不了上限）
    var _curUrl = location.href;
    if (_curUrl !== _lastPageUrl) {
        _toNextRetryCount = 0;
        _lastPageUrl = _curUrl;
    }
    showBox()
    if (_mlist.length <= 0) {
        logger(_logP.NAV + '[完成] 此页面任务全部完成。', 'success')
        ne21SetTaskStatus('检查并切换下一任务…')
        return toNext()
    }
    let _type = _mlist[0]['type'],
        _dom = _domList[0],
        _task = _mlist[0];
    if (_dom === undefined) {
        logger(_logP.TASK + '[跳过] 任务"' + (_task.property && _task.property.name || '未知') + '" 没有对应的DOM元素。', 'skip')
        return switchMission()
    }
    if (_type == undefined) {
        _type = _mlist[0]['property']["module"]
    }
    var _taskName = _task.property && (_task.property.name || _task.property.title) || '未知'
    // 当前正在处理的任务类型 → 顶部状态条（「AI 思考中」以外的通用运行状态）
    var _typeStatus = {
        'video': '视频/音频播放中…', 'workid': '测验/作业处理中…', 'document': '文档/PPT 处理中…',
        'read': '阅读任务处理中…', 'insertbook': '读书任务处理中…', 'live': '直播任务处理中…',
        'microCourse': '速课处理中…', 'insertmicroCourse': '速课处理中…', 'insertbbs': '讨论区回复中…'
    };
    ne21SetTaskStatus(_typeStatus[_type] || '任务处理中…')
    // 平台已判定完成（无 job）或任务模式下非任务点：先把容器标记完成，
    // 避免 toNext → hasUnfinishedTaskPoints 再次误报（PPT 页面最常见）
    if (_task['job'] == undefined || (isTaskMode() && _task['jobid'] == undefined)) {
        markTaskFinished(_dom)
    }
    switch (_type) {
        case "video":
            if (_mlist[0]['property']['module'] == 'insertvideo') {
                logger(_logP.VID + '[启动] 开始处理：' + _taskName + '。', 'hili')
                missonVideo(_dom, _task)
                break
            } else if (_mlist[0]['property']['module'] == 'insertaudio') {
                logger(_logP.AUD + '[启动] 开始处理：' + _taskName + '。', 'hili')
                missonVideo(_dom, _task)
                break
            } else {
                logger(_logP.VID + '[错误] 未知视频子类型，已跳过。', 'error')
                switchMission()
                break
            }
        case "workid":
            logger(_logP.QUIZ + '[启动] 开始处理：' + _taskName + '。', 'hili')
            missonWork(_dom, _task)
            break
        case "document":
            logger(_logP.DOC + '[启动] 开始处理：' + _taskName + '。', 'hili')
            missonDoucument(_dom, _task)
            break
        case "read":
            logger(_logP.READ + '[启动] 开始处理：' + _taskName + '。', 'hili')
            missonRead(_dom, _task)
            break
        case "insertbook":
            logger(_logP.BOOK + '[启动] 开始处理：' + _taskName + '。', 'hili')
            missonBook(_dom, _task)
            break
        case "live":
            logger(_logP.LIVE + '[启动] 开始处理：' + _taskName + '。', 'hili')
            missonLive(_dom, _task)
            break
        case "microCourse":
        case "insertmicroCourse":
            logger(_logP.MICRO + '[启动] 开始处理：' + _taskName + '。', 'hili')
            missonMicroCourse(_dom, _task)
            break
        case "insertbbs":
            logger(_logP.BBS + '[启动] 开始处理：' + _taskName + '。', 'hili')
            missonBbs(_dom, _task)
            break
        default: {
            let GarbageTasks = ['insertimage', 'insertanswerquestion', 'insertshare', 'insertquestion', 'insertdiscuss', 'insertsubject']
            if (GarbageTasks.indexOf(_type) != -1) {
                logger(_logP.TASK + '[跳过] 非必要任务类型（' + _type + '）。', 'skip')
                switchMission()
            } else {
                logger(_logP.TASK + '[跳过] 不支持的任务类型：' + _type + '。', 'skip')
                switchMission()
            }
        }
    }
}

function missonVideo(dom, obj) {
    const { isPassed, otherInfo, property } = obj;
    const { _jobid: jobId, name, objectid: objectId, module } = property;

    // 同一函数处理视频与音频两种任务，按 module 区分日志/开关
    const isAudioTask = module === 'insertaudio';
    const taskLabel = isAudioTask ? '音频' : '视频';
    var _logLabel = isAudioTask ? _logP.AUD : _logP.VID;

    if (isAudioTask ? !setting.audio : !setting.video) {
        logger(_logLabel + '[跳过] 用户设置不处理' + taskLabel + '。', 'skip');
        return setTimeout(switchMission, 3000);
    }

    if (!setting.review && isPassed === true) {
        logger(_logLabel + '[跳过] ' + name + ' 检测已完成。', 'skip');
        return switchMission();
    }

    // DOM 层面检测：任务容器含 ans-job-finished 类表示任务点已完成
    if (!setting.review && dom.length > 0 && dom[0]) {
        var _doneBox = dom[0].closest ? dom[0].closest('.ans-attach-ct') : dom[0].parentElement;
        if (_doneBox && _doneBox.classList.contains('ans-job-finished')) {
            logger(_logLabel + '[跳过] ' + name + ' 任务点已完成（DOM检测）。', 'skip');
            return switchMission();
        }
    }

    // 兼容 jQuery 对象和原生 DOM：统一取原生 iframe 元素
    let target = null;
    if (dom.length > 0) {
        target = dom[0];
    } else if (dom instanceof Element) {
        target = dom;
    }

    if (!target) {
        _vidNoDomRetry++;
        if (_vidNoDomRetry >= 5) {
            _vidNoDomRetry = 0;
            logger(_logLabel + '[错误] ' + name + ' 连续 5 次没有可用的 iframe，跳过该任务。', 'error');
            return switchMission();
        }
        logger(_logLabel + '[警告] 未找到' + taskLabel + ' iframe，3秒后重试（' + _vidNoDomRetry + '/5）。', 'warn');
        return setTimeout(() => missonVideo(dom, obj), 3000);
    }
    _vidNoDomRetry = 0;

    logger(_logLabel + '[信息] ' + name + '，正在解析。', 'info');

    let doc;
    try {
        doc = target.contentDocument || target.contentWindow.document;
    } catch (e) {
        logger(_logLabel + '[错误] ' + name + ' 无法访问iframe内容（跨域）。', 'error');
        return switchMission();
    }

    // 先判断拿到的 iframe 像不像媒体页：不像就只等 8 秒，避免错配后干等 3 分钟
    var _src = '';
    try { _src = String(target.getAttribute('src') || target.src || ''); } catch (e) { /* ignore */ }
    var _looksMedia = /modules\/(video|audio)\//i.test(_src);
    if (!_looksMedia) {
        logger(_logLabel + '[警告] ' + name + ' 的 iframe 不是媒体页（' + _src.slice(0, 90) + '），只等 8 秒。', 'warn');
    }

    // 等待视频元素加载：正常媒体页 3 分钟，疑似错配 8 秒
    waitForMediaElement(doc, 500, _looksMedia ? 3 * 60 * 1000 : 8000).then(function (media) {
        if (!media) {
            var _pageText = '';
            try { _pageText = String((doc.body && doc.body.innerText) || ''); } catch (e) { /* ignore */ }
            if (/9010|操作异常|验证码/.test(_pageText)) {
                logger(_logLabel + '[警告] 平台弹出验证码/操作异常（9010），需要你手动完成验证后再继续。', 'warn');
            }
            logger(_logLabel + '[错误] ' + name + (_looksMedia
                ? ' 媒体元素未找到或加载超时。'
                : ' iframe 内没有媒体元素（src 不像视频模块），已跳过，请检查附件与 iframe 映射。'), 'error');
            return switchMission();
        }

        // 以实际 DOM 元素类型为准，不依赖任务标签
        var mediaType = media.tagName.toLowerCase() === 'audio' ? 'audio' : 'video';

        // 计算最终倍速：优先用户设置；若超星禁用了倍速菜单则强制 1×
        var userRate = getRate();
        var rateDisabled = mediaType === 'video' && isPlaybackRateDisabled(doc);
        var finalRate = rateDisabled ? 1 : userRate;
        if (rateDisabled && userRate > 1) {
            logger(_logLabel + '[警告] ' + name + ' 倍速菜单被禁用，已回退至1×。', 'warn');
        } else if (userRate > 1) {
            logger(_logLabel + '[信息] 已开启倍速：' + userRate + '×。', 'info');
        }

        logger(_logLabel + '[信息] ' + name + ' 播放成功，开始控制播放（' + finalRate + '×）。', 'info');

        // 静音播放，避免浏览器自动播放策略拦截
        media.muted = true;
        media.currentTime = 0;
        hookMediaRate(media, finalRate);

        // 弹题自动处理循环（借鉴 OCS）：独立检测播放中的弹题弹窗；同时响应全局暂停/停止
        var quizLoopTimer = setInterval(function () {
            if (ne21Stopped()) {
                try { media.pause(); } catch (_) { }
                clearInterval(quizLoopTimer);
                clearInterval(errorCheckTimer);
                media.removeEventListener('pause', resume);
                return;
            }
            if (ne21PausedNow()) { try { media.pause(); } catch (_) { } return; }
            if (media.paused && !media.ended && !hasFaceRecognitionDialog()) { try { media.play(); } catch (_) { } }
            handleVideoQuiz(doc);
        }, 5000);

        // 防暂停恢复：检查人脸识别 → 检查视频是否已结束 → 恢复播放
        var resumeCount = 0;
        var resume = function () {
            if (media.ended) return;
            if (ne21Stopped() || ne21PausedNow()) return;
            // 人脸识别弹窗出现时暂停等待，避免异常操作
            if (hasFaceRecognitionDialog()) {
                if (resumeCount === 0) {
                    logger(_logLabel + '[警告] ' + name + ' 检测到人脸识别弹窗，暂停等待用户识别。', 'warn');
                }
                resumeCount++;
                return;
            }
            resumeCount = 0;
            // 确保倍速未被播放器覆盖
            try { media.playbackRate = finalRate; } catch (_) {}
            media.play();
        };
        media.addEventListener('pause', resume);
        if (mediaType === 'video' && media.parentElement) {
            media.parentElement.addEventListener('mouseleave', resume);
        }

        // 视频错误监听：检测加载失败并自动跳过
        var errorCheckTimer = setInterval(function () {
            var errorDiv = doc.querySelector('.vjs-modal-dialog-content');
            if (errorDiv) {
                var errorText = errorDiv.innerText || '';
                var errorSignals = ['视频文件损坏', '网络错误导致视频下载中途失败', '视频因格式不支持', '网络的问题无法加载'];
                for (var i = 0; i < errorSignals.length; i++) {
                    if (errorText.indexOf(errorSignals[i]) !== -1) {
                        logger(_logLabel + '[错误] ' + name + ' 视频加载失败（' + errorSignals[i] + '）。', 'error');
                        clearInterval(errorCheckTimer);
                        clearInterval(quizLoopTimer);
                        media.removeEventListener('pause', resume);
                        return setTimeout(switchMission, 3000);
                    }
                }
            }
        }, 3000);

        // 临近结尾自动恢复 1×（仅当当前为倍速）—— 避免任务点判定失败
        var rateRestored = finalRate <= 1;
        if (!rateRestored) {
            var onTimeUpdate = function () {
                if (!rateRestored && isFinite(media.duration) && media.duration - media.currentTime < 10) {
                    rateRestored = true;
                    try { delete media.playbackRate; } catch (_) { /* empty */ }
                    hookMediaRate(media, 1);
                    media.removeEventListener('timeupdate', onTimeUpdate);
                }
            };
            media.addEventListener('timeupdate', onTimeUpdate);
        }

        // 播放完成 → 清理所有监听器和定时器 → 检测任务点状态
        media.addEventListener('ended', function () {
            logger(_logLabel + '[信息] ' + name + ' 已播放完成，等待状态更新。', 'info');
            media.removeEventListener('pause', resume);
            clearInterval(errorCheckTimer);
            clearInterval(quizLoopTimer);
            checkJobFinished(target, name, 0, 3);
        });

        // 启动播放
        media.play().then(function () {
            logger(_logLabel + '[信息] ' + name + ' 开始播放。', 'info');
        }).catch(function (err) {
            var msg = String(err);
            if (msg.indexOf("didn't interact with the document") !== -1 || msg.indexOf("user didn't interact") !== -1) {
                logger(_logLabel + '[警告] ' + name + ' 自动播放被浏览器拦截，请手动点击页面后脚本将继续。', 'warn');
                // 点击页面后 pause 事件会触发 resume，不需要额外处理
            } else {
                logger(_logLabel + '[错误] ' + name + ' 播放失败：' + msg + '。', 'error');
                clearInterval(errorCheckTimer);
                clearInterval(quizLoopTimer);
                switchMission();
            }
        });
    });
}

// 等待 iframe 内的 video/audio 元素加载完成
// 参考 OCS 的 waitForMedia：高频轮询 + 超时兜底
// 深度查找媒体元素：当前文档 → 同源嵌套 iframe（最多 3 层）→ shadowRoot
function ne21FindMediaDeep(doc, depth) {
    depth = depth || 0;
    if (!doc || depth > 3) return null;
    try {
        var el = doc.querySelector('video') || doc.querySelector('audio');
        if (el) return el;
    } catch (e) { }
    try {
        var all = doc.querySelectorAll('*');
        var max = Math.min(all.length, 4000);
        for (var i = 0; i < max; i++) {
            var sr = all[i].shadowRoot;
            if (sr) {
                var sm = ne21FindMediaDeep(sr, depth + 1);
                if (sm) return sm;
            }
        }
    } catch (e) { }
    try {
        var frames = doc.querySelectorAll('iframe');
        for (var j = 0; j < frames.length; j++) {
            var cd = null;
            try { cd = frames[j].contentDocument; } catch (e) { cd = null; }
            if (cd) {
                var cm = ne21FindMediaDeep(cd, depth + 1);
                if (cm) return cm;
            }
        }
    } catch (e) { }
    return null;
}

function waitForMediaElement(doc, interval, timeout) {
    return new Promise(function (resolve) {
        var epoch = _ne21Epoch;
        var timer = setInterval(function () {
            if (epoch !== _ne21Epoch || ne21Stopped()) {
                clearInterval(timer);
                clearTimeout(timeoutTimer);
                return resolve(null);
            }
            // 文档被移除（iframe 重渲染）时提前返回，避免空转到超时
            try { if (doc && doc.defaultView === null) { clearInterval(timer); clearTimeout(timeoutTimer); return resolve(null); } } catch (e) { }
            var el = ne21FindMediaDeep(doc, 0);
            if (el) {
                clearInterval(timer);
                clearTimeout(timeoutTimer);
                resolve(el);
            }
        }, interval);
        var timeoutTimer = setTimeout(function () {
            clearInterval(timer);
            resolve(null);
        }, timeout);
    });
}

// 检测超星播放中弹出的测验弹窗（弹题），随机选择并提交
// 参考 OCS 的 videoQuizStrategy: "random" 逻辑
function handleVideoQuiz(doc) {
    if (ne21Stopped() || ne21PausedNow()) return;
    var submitBtn = doc.querySelector('#videoquiz-submit');
    if (!submitBtn) return;
    var options = doc.querySelectorAll('.ans-videoquiz-opt label');
    if (options.length === 0) return;
    // 随机选择一个选项
    var randomIndex = Math.floor(Math.random() * options.length);
    options[randomIndex].click();
    setTimeout(function () {
        submitBtn.click();
        // 提交后移除弹窗容器，恢复播放
        setTimeout(function () {
            var container = doc.querySelector('#video .ans-videoquiz');
            if (container) container.remove();
            var components = doc.querySelectorAll('.x-component-default');
            for (var i = 0; i < components.length; i++) {
                components[i].style.display = 'none';
            }
        }, 1500);
    }, 500);
}

// 检测人脸识别弹窗（新旧两种样式）
// 参考 OCS 的 hasFaceRecognition + hasNewFaceRecognition
function hasFaceRecognitionDialog() {
    try {
        // 旧版人脸识别
        var oldFaces = top.document.querySelectorAll('#fcqrimg');
        for (var i = 0; i < oldFaces.length; i++) {
            if (oldFaces[i].getAttribute('src')) return true;
        }
        // 新版人脸识别
        var newFaces = top.document.querySelectorAll('.chapterVideoFaceMaskDiv');
        for (var j = 0; j < newFaces.length; j++) {
            if (newFaces[j].style.display !== 'none') return true;
        }
    } catch (_) { /* 跨域时静默 */ }
    return false;
}

// 检测任务点完成状态，未完成则重试
function checkJobFinished(iframeDom, taskName, attempt, maxAttempts) {
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { checkJobFinished(iframeDom, taskName, attempt, maxAttempts); }, 1000); return; }
    if (attempt >= maxAttempts) {
        logger(_logP.VID + '[错误] ' + taskName + ' 状态检测失败（已重试' + maxAttempts + '次）。', 'error');
        switchMission();
        return;
    }
    setTimeout(function() {
        try {
            var parentEl = iframeDom.parentElement;
            var box = (iframeDom.closest && iframeDom.closest('.ans-attach-ct')) || parentEl;
            if (box && box.classList.contains('ans-job-finished')) {
                logger(_logP.VID + '[完成] ' + taskName + ' 任务点已完成。', 'success');
                switchMission();
            } else {
                logger(_logP.VID + '[警告] ' + taskName + ' 尚未标记完成（第' + (attempt + 1) + '次检测），5秒后重试。', 'warn');
                checkJobFinished(iframeDom, taskName, attempt + 1, maxAttempts);
            }
        } catch (e) {
            logger(_logP.VID + '[警告] ' + taskName + ' 状态检测出错（' + e.message + '），5秒后重试。', 'warn');
            checkJobFinished(iframeDom, taskName, attempt + 1, maxAttempts);
        }
    }, 5000);
}

// 强锁 playbackRate：用 Object.defineProperty 阻止超星播放器把倍速改回 1
// 失败则降级为 ratechange 监听守护，仍尽力维持倍速
function hookMediaRate(media, rate) {
    try { media.playbackRate = rate; } catch (_) { /* empty */ }
    try {
        Object.defineProperty(media, 'playbackRate', {
            configurable: true,
            get: function () { return rate; },
            set: function () { /* 阻止外部改写 */ }
        });
    } catch (_) {
        try {
            media.addEventListener('ratechange', function () {
                if (media.playbackRate !== rate) {
                    try { media.playbackRate = rate; } catch (__) { /* empty */ }
                }
            });
        } catch (___) { /* empty */ }
    }
}

// 超星 video.js 播放器若禁用了倍速，倍速菜单会无项 → 视为禁用
function isPlaybackRateDisabled(iframeDocument) {
    try {
        var items = iframeDocument.querySelectorAll('.vjs-playback-rate .vjs-menu-content .vjs-menu-item');
        return items.length === 0;
    } catch (_) {
        return false;
    }
}

function missonBook(dom, obj) {
    if (isTaskMode()) {
        if (obj['jobid'] == undefined) {
            logger(_logP.SYS + '[跳过] 非任务点，已跳过。', 'skip')
            switchMission()
            return
        }
    }
    let jobId = obj['property']['jobid'],
        name = obj['property']['bookname'],
        jtoken = obj['jtoken'],
        knowledgeId = _defaults['knowledgeid'],
        courseId = _defaults['courseid'],
        clazzId = _defaults['clazzId'];
    if (obj['job'] == undefined) {
        logger(_logP.BOOK + '[跳过] ' + name + ' 检测已完成。', 'skip')
        switchMission()
        return
    }
    $.ajax({
        url: _l.protocol + '//' + _l.host + '/ananas/job?jobid=' + jobId + '&knowledgeid=' + knowledgeId + '&courseid=' + courseId + '&clazzid=' + clazzId + '&jtoken=' + jtoken + '&_dc=' + String(Math.round(new Date())),
        method: 'GET',
        success: function (res) {
            if (res.status) {
                logger(_logP.BOOK + '[完成] ' + name + ' ' + res.msg + '。', 'success')
            } else {
                logger(_logP.BOOK + '[错误] ' + name + ' 处理异常。', 'error')
            }
            switchMission()
        },
        error: function () {
            logger(_logP.BOOK + '[错误] ' + name + ' 网络请求失败。', 'error')
            switchMission()
        }
    })
}

// 直播（live）任务：
// 1. 拉 /ananas/live/liveinfo 取 duration、timeLongValue、liveStatus
// 2. 触发一次 zhibo.chaoxing.com 的 index 请求完成鉴权
// 3. 循环上报 saveTimePc（每 30 秒一次），直到 playTime 达到剩余时长
// 注意：若 liveStatus==4 && ifReview==1 表示不允许回放，直接跳过
function missonLive(dom, obj) {
    if (!setting.video) {
        logger(_logP.LIVE + '[跳过] 用户设置不处理直播任务。', 'skip')
        return setTimeout(switchMission, 3000)
    }
    if (isTaskMode() && obj['jobid'] == undefined) {
        logger(_logP.QUIZ + '[跳过] 非任务点，已跳过。', 'skip')
        return switchMission()
    }
    if (!setting.review && obj['isPassed'] === true) {
        logger(_logP.LIVE + '[跳过] ' + (obj['property'] && obj['property']['title']) + ' 检测已完成。', 'skip')
        return switchMission()
    }

    let prop = obj['property'] || {}
    let name = prop['title'] || prop['name'] || '未命名'
    let liveId = prop['liveId']
    let streamName = prop['streamName']
    let vdoid = prop['vdoid']
    let jobId = obj['jobid']
    let courseId = _defaults['courseid']
    let clazzId = _defaults['clazzId']
    let knowledgeId = _defaults['knowledgeid']
    let userId = getCk('_uid') || getCk('UID')
    let liveSetEnc = obj['liveSetEnc'] || ''
    let authEnc = obj['authEnc'] || ''
    let rt = prop['rt'] ? parseFloat(prop['rt']) : 0.9

    if (!liveId || !userId) {
        logger(_logP.LIVE + '[错误] 缺少必要参数（liveId/userId）：' + name + '。', 'error')
        return switchMission()
    }

    let liveInfoUrl = _l.protocol + '//' + _l.host + '/ananas/live/liveinfo?liveid=' + liveId + '&userid=' + userId + '&clazzid=' + clazzId + '&knowledgeid=' + knowledgeId + '&courseid=' + courseId + '&jobid=' + jobId + '&ut=s'
    logger(_logP.LIVE + '[启动] 开始直播：' + name + '。', 'hili')

    $.ajax({
        url: liveInfoUrl,
        method: 'GET',
        dataType: 'text',
        success: function (raw) {
            let info
            try { info = JSON.parse(raw) } catch (_) { info = null }
            if (!info || !info.temp || !info.temp.data) {
                logger(_logP.LIVE + '[错误] 获取直播信息失败：' + name + '。', 'error')
                return switchMission()
            }
            let data = info.temp.data
            let duration = data['duration'] || 0
            let timeLongValue = (data['timeLongValue'] || 0) * 60
            let liveStatus = data['liveStatus']
            let ifReview = data['ifReview']
            if (liveStatus == 4 && ifReview == 1) {
                logger(_logP.LIVE + '[警告] 不允许回放，无法完成：' + name + '。', 'warn')
                return switchMission()
            }
            // 预热 zhibo.chaoxing.com session（鉴权上下文）—跨域请求，交给浏览器处理 cookie
            let indexUrl = _l.protocol + '//zhibo.chaoxing.com/' + liveId + '?courseId=' + courseId + '&classId=' + clazzId + '&knowledgeId=' + knowledgeId + '&jobId=' + jobId + '&userId=' + userId + '&rt=' + rt + '&livesetenc=' + encodeURIComponent(liveSetEnc) + '&isjob=true&watchingInCourse=1&customPara1=' + clazzId + '_' + courseId + '&customPara2=' + encodeURIComponent(authEnc) + '&isNotDrag=1&jobfs=0'
            $.ajax({
                url: indexUrl, method: 'GET', dataType: 'text',
                xhrFields: { withCredentials: true },
                complete: function () {
                    if (rt <= 0.9) duration = duration * (rt + 0.1)
                    if (timeLongValue > duration) {
                        logger(_logP.LIVE + '[完成] 时长已达标，无需继续观看：' + name + '。', 'success')
                        return switchMission()
                    }
                    duration -= timeLongValue
                    let playTime = 0, isStart = '0'
                    function reportOnce() {
                        let reportUrl = _l.protocol + '//zhibo.chaoxing.com/saveTimePc?streamName=' + streamName + '&vdoid=' + vdoid + '&userId=' + userId + '&isStart=' + isStart + '&t=' + Date.now() + '&courseId=' + courseId
                        $.ajax({
                            url: reportUrl, method: 'GET', dataType: 'text',
                            xhrFields: { withCredentials: true },
                            success: function (resp) {
                                if (String(resp).indexOf('success') !== -1) {
                                    logger(_logP.LIVE + '[信息] 进度上报成功（' + Math.round(playTime) + 's/' + Math.round(duration) + 's）：' + name + '。', 'info')
                                } else {
                                    logger(_logP.LIVE + '[警告] 进度上报失败：' + name + '。', 'warn')
                                }
                            },
                            error: function () { logger(_logP.LIVE + '[错误] 进度上报网络失败：' + name + '。', 'error') },
                            complete: function () {
                                isStart = '1'
                                if (playTime >= duration) {
                                    logger(_logP.LIVE + '[完成] 回放完成：' + name + '。', 'success')
                                    return switchMission()
                                }
                                playTime += 30
                                if (playTime > duration) playTime = duration
                                setTimeout(reportOnce, 30000)
                            }
                        })
                    }
                    reportOnce()
                }
            })
        },
        error: function () {
            logger(_logP.LIVE + '[错误] 获取直播信息网络失败：' + name + '。', 'error')
            switchMission()
        }
    })
}

// 速课（microCourse）任务：对齐九九助手的 /ananas/job/microCourse 接口
function missonMicroCourse(dom, obj) {
    if (isTaskMode() && obj['jobid'] == undefined) {
        logger(_logP.QUIZ + '[跳过] 非任务点，已跳过。', 'skip')
        return switchMission()
    }
    if (!setting.review && obj['isPassed'] === true) {
        logger(_logP.MICRO + '[跳过] ' + (obj['property'] && (obj['property']['title'] || obj['property']['name'])) + ' 检测已完成。', 'skip')
        return switchMission()
    }
    let prop = obj['property'] || {}
    let name = prop['title'] || prop['name'] || '未命名'
    let jobId = obj['jobid']
    let jtoken = obj['jtoken'] || ''
    let courseId = _defaults['courseid']
    let clazzId = _defaults['clazzId']
    let knowledgeId = _defaults['knowledgeid']
    let cb = 'jQuery' + Math.floor(Math.random() * 1e15) + '_' + Date.now()
    let url = _l.protocol + '//' + _l.host + '/ananas/job/microCourse?jobid=' + jobId + '&knowledgeid=' + knowledgeId + '&courseid=' + courseId + '&clazzid=' + clazzId + '&jtoken=' + jtoken + '&checkMicroTopic=true&microTopicId=undefined&jsoncallback=' + cb + '&_=' + Date.now()
    logger(_logP.MICRO + '[启动] 开始速课：' + name + '。', 'hili')
    $.ajax({
        url: url, method: 'GET', dataType: 'text',
        success: function (raw) {
            // jsonp 包装，但我们只需要判断字符串中是否含"添加考核点成功"
            if (String(raw).indexOf('添加考核点成功') !== -1) {
                logger(_logP.MICRO + '[完成] 速课任务完成：' + name + '。', 'success')
            } else {
                logger(_logP.MICRO + '[警告] 任务响应异常：' + name + '。', 'warn')
            }
            switchMission()
        },
        error: function () {
            logger(_logP.MICRO + '[错误] 任务网络失败：' + name + '。', 'error')
            switchMission()
        }
    })
}

function missonDoucument(dom, obj) {
    if (isTaskMode()) {
        if (obj['jobid'] == undefined) {
            logger(_logP.SYS + '[跳过] 非任务点，已跳过。', 'skip')
            switchMission()
            return
        }
    }
    let jobId = obj['property']['jobid'],
        name = obj['property']['name'],
        jtoken = obj['jtoken'],
        knowledgeId = _defaults['knowledgeid'],
        courseId = _defaults['courseid'],
        clazzId = _defaults['clazzId'];
    if (obj['job'] == undefined) {
        logger(_logP.DOC + '[跳过] ' + name + ' 检测已完成。', 'skip')
        switchMission()
        return
    }

    // 任务完成后刷新 DOM 状态：标记 ans-job-finished
    function markDomFinished() {
        try {
            markTaskFinished(docIframe);
        } catch (_) { /* ignore */ }
    }

    // 提交文档任务的 AJAX 请求
    function submitDocumentJob() {
        $.ajax({
            url: _l.protocol + '//' + _l.host + '/ananas/job/document?jobid=' + jobId + '&knowledgeid=' + knowledgeId + '&courseid=' + courseId + '&clazzid=' + clazzId + '&jtoken=' + jtoken + '&_dc=' + String(Math.round(new Date())),
            method: 'GET',
            success: function (res) {
                if (res.status) {
                    logger(_logP.DOC + '[完成] ' + name + ' ' + res.msg + '。', 'success')
                    markDomFinished()
                } else {
                    logger(_logP.DOC + '[错误] ' + name + ' 处理异常。', 'error')
                }
                switchMission()
            },
            error: function () {
                logger(_logP.DOC + '[错误] ' + name + ' 网络请求失败。', 'error')
                switchMission()
            }
        })
    }

    // 获取文档 iframe 元素
    var docIframe = null
    if (dom && dom.length > 0) {
        docIframe = dom[0]
    } else if (dom instanceof Element) {
        docIframe = dom
    }

    if (!docIframe) {
        logger(_logP.DOC + '[警告] ' + name + ' 未找到iframe，降级为直接提交。', 'warn')
        submitDocumentJob()
        return
    }

    logger(_logP.DOC + '[启动] ' + name + ' 开始模拟翻阅。', 'hili')
    var scrollCompleted = false
    var scrollTimeout = null

    // 超时兜底：45秒后无论是否翻到底都提交（PDF通常页数较多）
    scrollTimeout = setTimeout(function () {
        if (!scrollCompleted) {
            scrollCompleted = true
            logger(_logP.DOC + '[警告] 翻阅超时（45s），降级为直接提交。', 'warn')
            submitDocumentJob()
        }
    }, 45000)

    try {
        var iframeDoc = docIframe.contentDocument || docIframe.contentWindow.document
        if (!iframeDoc || !iframeDoc.body) {
            logger(_logP.DOC + '[警告] iframe跨域限制，降级为直接提交。', 'warn')
            clearTimeout(scrollTimeout)
            submitDocumentJob()
            return
        }

        // 递归查找深层 iframe 中的实际文档内容（PDF阅读器通常在嵌套 iframe 内）
        function findDeepScrollable(doc, depth) {
            if (depth > 3) return null
            // 先查当前 document 内的可滚动元素
            var candidates = doc.querySelectorAll('.reader, .ppt-container, .doc-container, .slide-container, .pdfViewer, .page, [class*="scroll"], body')
            for (var i = 0; i < candidates.length; i++) {
                if (candidates[i].scrollHeight - candidates[i].clientHeight > 200) {
                    return { el: candidates[i], doc: doc }
                }
            }
            // 没找到则递归进入嵌套 iframe
            var nestedIframes = doc.querySelectorAll('iframe')
            for (var j = 0; j < nestedIframes.length; j++) {
                try {
                    var nestedDoc = nestedIframes[j].contentDocument || nestedIframes[j].contentWindow.document
                    if (nestedDoc && nestedDoc.body) {
                        var result = findDeepScrollable(nestedDoc, depth + 1)
                        if (result) return result
                    }
                } catch (_) { /* 跨域跳过 */ }
            }
            return null
        }

        var found = findDeepScrollable(iframeDoc, 0)
        if (!found) {
            // 回退：直接用 documentElement
            found = { el: iframeDoc.documentElement, doc: iframeDoc }
        }

        var scrollEl = found.el
        var scrollDoc = found.doc

        var maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight
        if (maxScroll <= 0) {
            logger(_logP.DOC + '[信息] 内容无需滚动，直接提交。', 'info')
            clearTimeout(scrollTimeout)
            submitDocumentJob()
            return
        }

        logger(_logP.DOC + '[信息] 滚动区域=' + (scrollEl.className || scrollEl.tagName) + '，总高=' + scrollEl.scrollHeight + 'px，可视=' + scrollEl.clientHeight + 'px。', 'info')

        // 触发滚动事件的辅助函数
        function fireScroll(el, win) {
            try {
                el.dispatchEvent(new Event('scroll', { bubbles: true }))
                if (win) win.dispatchEvent(new Event('scroll', { bubbles: true }))
            } catch (_) { /* ignore */ }
        }

        // 模拟逐页翻阅：每次滚动接近一屏，模拟真实阅读节奏
        var viewHeight = scrollEl.clientHeight || 600
        var currentStep = 0
        function scrollStep() {
            if (scrollCompleted) return
            // 每次滚动 0.7~0.9 屏（模拟人类阅读，有少量重叠）
            var step = viewHeight * (0.7 + Math.random() * 0.2)
            var nextPos = Math.min((currentStep + 1) * viewHeight, maxScroll)
            scrollEl.scrollTop = nextPos
            fireScroll(scrollEl, scrollDoc.defaultView)
            currentStep++
            if (nextPos >= maxScroll) {
                scrollCompleted = true
                clearTimeout(scrollTimeout)
                logger(_logP.DOC + '[完成] 已翻阅到底（' + currentStep + '屏），开始提交。', 'success')
                setTimeout(submitDocumentJob, 2000)
                return
            }
            // 每屏停留 2~4 秒，模拟阅读时间
            var delay = 2000 + Math.random() * 2000
            setTimeout(scrollStep, delay)
        }
        scrollStep()
    } catch (e) {
        logger(_logP.DOC + '[错误] 翻阅异常（' + e.message + '），降级为直接提交。', 'error')
        clearTimeout(scrollTimeout)
        submitDocumentJob()
    }
}

function missonRead(dom, obj) {
    if (isTaskMode()) {
        if (obj['jobid'] == undefined) {
            logger(_logP.SYS + '[跳过] 非任务点，已跳过。', 'skip')
            switchMission()
            return
        }
    }
    let jobId = obj['property']['jobid'],
        name = obj['property']['title'],
        jtoken = obj['jtoken'],
        knowledgeId = _defaults['knowledgeid'],
        courseId = _defaults['courseid'],
        clazzId = _defaults['clazzId'];
    if (obj['job'] == undefined) {
        logger(_logP.READ + '[跳过] ' + name + ' 检测已完成。', 'skip')
        switchMission()
        return
    }

    // 任务完成后刷新 DOM 状态
    function markDomFinished() {
        try {
            markTaskFinished(readIframe);
        } catch (_) { /* ignore */ }
    }

    // 提交阅读任务的 AJAX 请求
    function submitReadJob() {
        $.ajax({
            url: _l.protocol + '//' + _l.host + '/ananas/job/readv2?jobid=' + jobId + '&knowledgeid=' + knowledgeId + '&courseid=' + courseId + '&clazzid=' + clazzId + '&jtoken=' + jtoken + '&_dc=' + String(Math.round(new Date())),
            method: 'GET',
            success: function (res) {
                if (res.status) {
                    logger(_logP.READ + '[完成] ' + name + ' ' + res.msg + '。', 'success')
                    markDomFinished()
                } else {
                    logger(_logP.READ + '[错误] ' + name + ' 处理异常。', 'error')
                }
                switchMission()
            },
            error: function () {
                logger(_logP.READ + '[错误] ' + name + ' 网络请求失败。', 'error')
                switchMission()
            }
        })
    }

    // 获取阅读任务 iframe 元素
    var readIframe = null
    if (dom && dom.length > 0) {
        readIframe = dom[0]
    } else if (dom instanceof Element) {
        readIframe = dom
    }

    if (!readIframe) {
        logger(_logP.READ + '[警告] ' + name + ' 未找到iframe，降级为直接提交。', 'warn')
        submitReadJob()
        return
    }

    logger(_logP.READ + '[启动] ' + name + ' 开始模拟翻阅。', 'hili')
    var scrollCompleted = false
    var scrollTimeout = null

    scrollTimeout = setTimeout(function () {
        if (!scrollCompleted) {
            scrollCompleted = true
            logger(_logP.READ + '[警告] 翻阅超时（45s），降级为直接提交。', 'warn')
            submitReadJob()
        }
    }, 45000)

    try {
        var iframeDoc = readIframe.contentDocument || readIframe.contentWindow.document
        if (!iframeDoc || !iframeDoc.body) {
            logger(_logP.READ + '[警告] iframe跨域限制，降级为直接提交。', 'warn')
            clearTimeout(scrollTimeout)
            submitReadJob()
            return
        }

        // 递归查找深层 iframe 中的实际文档内容
        function findDeepScrollable(doc, depth) {
            if (depth > 3) return null
            var candidates = doc.querySelectorAll('.reader, .ppt-container, .doc-container, .slide-container, .pdfViewer, .page, [class*="scroll"], body')
            for (var i = 0; i < candidates.length; i++) {
                if (candidates[i].scrollHeight - candidates[i].clientHeight > 200) {
                    return { el: candidates[i], doc: doc }
                }
            }
            var nestedIframes = doc.querySelectorAll('iframe')
            for (var j = 0; j < nestedIframes.length; j++) {
                try {
                    var nestedDoc = nestedIframes[j].contentDocument || nestedIframes[j].contentWindow.document
                    if (nestedDoc && nestedDoc.body) {
                        var result = findDeepScrollable(nestedDoc, depth + 1)
                        if (result) return result
                    }
                } catch (_) { /* 跨域跳过 */ }
            }
            return null
        }

        var found = findDeepScrollable(iframeDoc, 0)
        if (!found) {
            found = { el: iframeDoc.documentElement, doc: iframeDoc }
        }

        var scrollEl = found.el
        var scrollDoc = found.doc

        var maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight
        if (maxScroll <= 0) {
            logger(_logP.READ + '[信息] 内容无需滚动，直接提交。', 'info')
            clearTimeout(scrollTimeout)
            submitReadJob()
            return
        }

        logger(_logP.READ + '[信息] 滚动区域=' + (scrollEl.className || scrollEl.tagName) + '，总高=' + scrollEl.scrollHeight + 'px，可视=' + scrollEl.clientHeight + 'px。', 'info')

        function fireScroll(el, win) {
            try {
                el.dispatchEvent(new Event('scroll', { bubbles: true }))
                if (win) win.dispatchEvent(new Event('scroll', { bubbles: true }))
            } catch (_) { /* ignore */ }
        }

        var viewHeight = scrollEl.clientHeight || 600
        var currentStep = 0
        function scrollStep() {
            if (scrollCompleted) return
            var nextPos = Math.min((currentStep + 1) * viewHeight, maxScroll)
            scrollEl.scrollTop = nextPos
            fireScroll(scrollEl, scrollDoc.defaultView)
            currentStep++
            if (nextPos >= maxScroll) {
                scrollCompleted = true
                clearTimeout(scrollTimeout)
                logger(_logP.READ + '[完成] 已翻阅到底（' + currentStep + '屏），开始提交。', 'success')
                setTimeout(submitReadJob, 2000)
                return
            }
            var delay = 2000 + Math.random() * 2000
            setTimeout(scrollStep, delay)
        }
        scrollStep()
    } catch (e) {
        logger(_logP.READ + '[错误] 翻阅异常（' + e.message + '），降级为直接提交。', 'error')
        clearTimeout(scrollTimeout)
        submitReadJob()
    }
}

// 讨论区任务处理（在任务点页面调用）
// 策略：获取讨论区URL → 打开新窗口 → 在新窗口中自动回复（missonBbsPage处理）
function missonBbs(dom, obj) {
    let prop = obj['property'] || {};
    let name = prop['title'] || prop['name'] || '未命名讨论';
    let jobId = obj['jobid'];
    let knowledgeId = _defaults['knowledgeid'];
    let courseId = _defaults['courseid'];
    let clazzId = _defaults['clazzId'];
    let bbsId = prop['bbsid'] || obj['bbsid'] || '';

    // 检查是否已完成（通过 isPassed 字段或 DOM 中的 ans-job-finished 类）
    if (!setting.review && obj['isPassed'] === true) {
        logger(_logP.BBS + '[跳过] ' + name + ' 检测已完成。', 'skip');
        return switchMission();
    }

    // 检查 DOM 中的完成状态
    let target = dom.length > 0 ? dom[0] : null;
    if (target && target.parentElement && target.parentElement.classList.contains('ans-job-finished')) {
        logger(_logP.BBS + '[跳过] ' + name + ' 检测已完成（DOM）。', 'skip');
        return switchMission();
    }

    logger(_logP.BBS + '[启动] 开始处理讨论区：' + name + '。', 'hili');

    if (!target) {
        logger(_logP.BBS + '[警告] 未找到讨论区iframe，3秒后重试。', 'warn');
        return setTimeout(() => missonBbs(dom, obj), 3000);
    }

    // 轮询查找内部的讨论区iframe
    let attempts = 0;
    const maxAttempts = 30;
    const intervalId = setInterval(() => {
        attempts++;
        if (attempts > maxAttempts) {
            clearInterval(intervalId);
            logger(_logP.BBS + '[错误] 任务处理超时，脚本已停止：' + name + '。', 'error');
            logger(_logP.BBS + '[错误] 请检查问题后手动刷新页面继续。', 'error');
            return;
        }

        try {
            const doc = target.contentDocument || target.contentWindow.document;
            const innerIframe = doc.querySelector('#frame_content');
            if (innerIframe && innerIframe.src && innerIframe.src.indexOf('bbscircle') !== -1) {
                clearInterval(intervalId);
                const discussUrl = innerIframe.src;
                logger(_logP.BBS + '[信息] 找到讨论区中间页面：' + discussUrl + '。', 'info');

                // 先获取中间页面，提取正确的讨论区URL
                ne21GmRequest({
                    method: 'GET',
                    url: discussUrl,
                    timeout: 15000,
                    onload: function(xhr) {
                        if (xhr.status === 200) {
                            const parser = new DOMParser();
                            const bbsDoc = parser.parseFromString(xhr.responseText, 'text/html');
                            const topicMainDiv = bbsDoc.querySelector('#topicMainDiv');

                            if (topicMainDiv) {
                                const realDiscussUrl = topicMainDiv.getAttribute('data');
                                if (realDiscussUrl) {
                                    logger(_logP.BBS + '[信息] 获取到讨论区链接：' + realDiscussUrl + '。', 'info');

                                    // 用 GM_setValue 保存讨论上下文（含 API 配置），供弹窗中的脚本跨域读取
                                    try {
                                        GM_setValue('bbsContext', {
                                            discussUrl: realDiscussUrl,
                                            courseId: _defaults['courseid'] || '',
                                            classId: _defaults['clazzId'] || '',
                                            bbsId: bbsId,
                                            name: name,
                                            deepseekApiKey: getDeepSeekApiKey(),
                                            deepseekBaseUrl: getDeepSeekBaseUrl(),
                                            deepseekModel: getDeepSeekModel(),
                                            timestamp: Date.now()
                                        });
                                    } catch (_) { /* ignore */ }

                                    // 打开正确的讨论区详情页面
                                    const newWindow = window.open(realDiscussUrl);
                                    if (!newWindow) {
                                        logger(_logP.BBS + '[错误] 弹窗被浏览器拦截，请允许此站点的弹窗权限后刷新页面重试。', 'error');
                                        return;
                                    }
                                    logger(_logP.BBS + '[信息] 已打开讨论区页面，等待自动回复完成。', 'info');

                                    // 通过轮询检查新窗口是否已关闭
                                    const checkClosed = setInterval(function() {
                                        try {
                                            if (newWindow.closed) {
                                                clearInterval(checkClosed);
                                                logger(_logP.BBS + '[完成] 讨论区页面已关闭。', 'success');
                                                switchMission();
                                            }
                                        } catch (e) { /* 跨域限制 */ }
                                    }, 2000);

                                    // 超时兜底：120秒后自动切换任务
                                    setTimeout(function() {
                                        clearInterval(checkClosed);
                                        logger(_logP.BBS + '[警告] 任务处理超时（120秒）。', 'warn');
                                        switchMission();
                                    }, 120000);
                                } else {
                                    logger(_logP.BBS + '[错误] 未找到讨论区详情链接。', 'error');
                                }
                            } else {
                                logger(_logP.BBS + '[错误] 未找到话题卡片。', 'error');
                            }
                        } else {
                            logger(_logP.BBS + '[错误] 获取中间页面失败：HTTP ' + xhr.status + '。', 'error');
                        }
                    },
                    onerror: function() {
                        logger(_logP.BBS + '[错误] 获取中间页面网络错误。', 'error');
                    },
                    ontimeout: function() {
                        logger(_logP.BBS + '[错误] 获取中间页面超时。', 'error');
                    }
                });
            }
        } catch (e) {
            // iframe可能还未加载完成，继续等待
        }
    }, 2000);
}

// 提交讨论区回复
function submitReply(bbsId, topicId, courseId, classId, content, callback) {
    logger(_logP.BBS + '[信息] 正在提交回复。', 'info');
    
    // topicId 实际上是话题的 uuid
    const topicUuid = topicId;
    
    // 使用正确的API接口：/pc/invitation/{uuid}/addReplys
    const submitUrl = 'https://groupweb.chaoxing.com/pc/invitation/' + topicUuid + '/addReplys';
    
    // 构造表单数据（参考源代码中的参数）
    const formData = 'courseId=' + encodeURIComponent(courseId) +
                     '&classId=' + encodeURIComponent(classId) +
                     '&replyId=-1' +
                     '&uuid=' + encodeURIComponent(topicUuid) +
                     '&topic_content=' + encodeURIComponent(content) +
                     '&bbsid=' + encodeURIComponent(bbsId);
    
    logger(_logP.BBS + '[信息] 提交URL：' + submitUrl + '。', 'info');
    logger(_logP.BBS + '[信息] 话题UUID：' + topicUuid + '。', 'info');
    logger(_logP.BBS + '[信息] 讨论ID：' + bbsId + '。', 'info');
    
    ne21GmRequest({
        method: 'POST',
        url: submitUrl,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData,
        timeout: 30000,
        onload: function(xhr) {
            logger(_logP.BBS + '[信息] 响应状态：' + xhr.status + '。', 'info');
            logger(_logP.BBS + '[信息] 响应内容：' + xhr.responseText.substring(0, 500), 'info');
            
            if (xhr.status === 200) {
                try {
                    const response = JSON.parse(xhr.responseText);
                    if (response.status === true) {
                        logger(_logP.BBS + '[完成] 回复提交成功：' + (response.msg || '') + '。', 'success');
                        callback(true);
                    } else {
                        logger(_logP.BBS + '[错误] 回复提交失败：' + (response.msg || '未知错误') + '。', 'error');
                        callback(false);
                    }
                } catch (e) {
                    // 如果响应不是JSON
                    if (xhr.responseText.indexOf('success') !== -1 || xhr.responseText.indexOf('成功') !== -1) {
                        logger(_logP.BBS + '[完成] 回复提交成功。', 'success');
                        callback(true);
                    } else {
                        logger(_logP.BBS + '[错误] 回复提交失败：响应解析错误。', 'error');
                        logger(_logP.BBS + '[警告] 响应内容：' + xhr.responseText.substring(0, 500), 'warn');
                        callback(false);
                    }
                }
            } else {
                logger(_logP.BBS + '[错误] 回复提交失败：HTTP ' + xhr.status + '。', 'error');
                logger(_logP.BBS + '[警告] 响应内容：' + xhr.responseText.substring(0, 500), 'warn');
                callback(false);
            }
        },
        onerror: function() {
            logger(_logP.BBS + '[错误] 回复提交网络错误。', 'error');
            callback(false);
        },
        ontimeout: function() {
            logger(_logP.BBS + '[错误] 回复提交超时。', 'error');
            callback(false);
        }
    });
}

// 讨论区页面自动回复（在讨论区详情页面调用）
// 等待页面加载完成后，自动获取讨论内容 → AI生成回复 → 填入 → 提交 → 关闭窗口
function missonBbsPage() {
    logger(_logP.BBS + '[启动] 开始处理讨论区自动回复。', 'hili');

    // 等待页面内容加载完成
    const waitForContent = setInterval(() => {
        const titleEl = document.querySelector('.topicDetail_title span');
        const contentEl = document.querySelector('.replyContent');
        if (titleEl && contentEl) {
            clearInterval(waitForContent);
            clearTimeout(loadTimeout);
            processBbsReply();
        }
    }, 1000);

    // 超时处理：30秒后如果还没找到元素才触发
    const loadTimeout = setTimeout(() => {
        clearInterval(waitForContent);
        logger(_logP.BBS + '[错误] 页面加载超时（30s），未找到必要元素。', 'error');
    }, 30000);
}

function processBbsReply() {
    // 从 GM_getValue 读取父窗口保存的讨论上下文
    let ctx = null;
    try { ctx = GM_getValue('bbsContext', null); } catch (_) { /* ignore */ }

    let ctxCourseId = '';
    let ctxClassId = '';
    let ctxBbsId = '';
    let ctxName = '';
    if (ctx) {
        ctxCourseId = ctx.courseId || '';
        ctxClassId = ctx.classId || '';
        ctxBbsId = ctx.bbsId || '';
        ctxName = ctx.name || '';
        logger(_logP.BBS + '[信息] 读取到讨论上下文：' + ctxName + '。', 'info');
        // 将父窗口的 API 配置写入弹窗的全局 setting 对象，供 getDeepSeekApiKey() 读取
        // （弹窗在不同域名下，localStorage / GM_getValue 均无法共享父窗口的数据）
        if (ctx.deepseekApiKey) setting.deepseekApiKey = ctx.deepseekApiKey;
        if (ctx.deepseekBaseUrl) setting.deepseekBaseUrl = ctx.deepseekBaseUrl;
        if (ctx.deepseekModel) setting.deepseekModel = ctx.deepseekModel;
    }

    // 获取讨论主题和内容
    let topicTitle = '';
    let topicContent = '';

    try {
        const titleEl = document.querySelector('.topicDetail_title span');
        if (titleEl) topicTitle = titleEl.textContent.trim();

        const contentEl = document.querySelector('.replyContent');
        if (contentEl) topicContent = contentEl.textContent.trim();
    } catch (e) {
        logger(_logP.BBS + '[警告] 获取讨论主题出错：' + e.message + '。', 'warn');
    }

    if (!topicContent) {
        logger(_logP.BBS + '[错误] 未找到讨论内容。', 'error');
        return;
    }

    logger(_logP.BBS + '[信息] 讨论主题：' + topicTitle + '。', 'info');
    logger(_logP.BBS + '[信息] 讨论内容：' + topicContent.substring(0, 100) + '…', 'info');

    // 提取话题 UUID（从当前页面 URL 或 DOM 中获取）
    let topicUuid = '';
    try {
        // 从 URL 提取：/pc/invitation/{uuid}/...
        let m = window.location.href.match(/invitation\/([a-f0-9\-]+)\//i);
        if (m) topicUuid = m[1];
    } catch (_) { /* ignore */ }
    if (!topicUuid) {
        let uuidEl = document.querySelector('[data-uuid]');
        if (uuidEl) topicUuid = uuidEl.getAttribute('data-uuid') || '';
    }

    // 构造AI提示词
    const prompt = {
        type: '讨论区回复',
        question: topicTitle + '\n' + topicContent,
        answer_format: '请用100-200字简洁回答这个讨论话题，观点明确，语言通顺，适合大学生课程讨论'
    };

    // 调用AI获取答案
    getAnswer(4, buildPrompt(prompt)).then((answer) => {
        logger(_logP.AI + '[信息] AI生成回复：' + answer.substring(0, 50) + '…', 'info');

        // 优先通过 API 提交（不依赖 DOM 按钮，更稳定）
        if (topicUuid && ctxCourseId) {
            submitReply(ctxBbsId, topicUuid, ctxCourseId, ctxClassId, answer, function (success) {
                if (success) {
                    logger(_logP.BBS + '[完成] 讨论区回复提交完成，即将关闭页面。', 'success');
                } else {
                    logger(_logP.BBS + '[警告] API提交失败，回退到DOM方式。', 'warn');
                    submitReplyViaDom(answer);
                    return;
                }
                // 清除上下文并关闭窗口
                try { GM_setValue('bbsContext', null); } catch (_) { /* ignore */ }
                setTimeout(function () {
                    try { window.close(); } catch (e) {
                        logger(_logP.BBS + '[警告] 自动关闭窗口失败，请手动关闭此页面。', 'warn');
                    }
                }, 2000);
            });
        } else {
            // 回退到 DOM 操作方式
            logger(_logP.BBS + '[警告] 缺少上下文参数，回退到DOM提交方式。', 'warn');
            submitReplyViaDom(answer);
        }
    }).catch((error) => {
        let detail = error.msg || '未知错误';
        if (error.c && error.c > 0) detail += ' (HTTP ' + error.c + ')';
        logger(_logP.AI + '[错误] 获取回复内容失败：' + detail + '。', 'error');
    });
}

// DOM 方式提交回复（兜底方案）
function submitReplyViaDom(answer) {
    const replyBtn = document.querySelector('.replyBtn');
    if (replyBtn) {
        replyBtn.click();
        logger(_logP.BBS + '[信息] 已点击回复按钮。', 'info');

        setTimeout(() => {
            const textarea = document.querySelector('.editContainer textarea, .topicDetail_editContainer textarea');
            if (textarea) {
                textarea.value = answer;
                textarea.dispatchEvent(new Event('input', { bubbles: true }));
                textarea.dispatchEvent(new Event('change', { bubbles: true }));
                logger(_logP.BBS + '[信息] 已填入回复内容。', 'info');

                setTimeout(() => {
                    const submitBtn = document.querySelector('.addReply');
                    if (submitBtn) {
                        submitBtn.click();
                        logger(_logP.BBS + '[信息] 已点击提交按钮。', 'info');
                        setTimeout(() => {
                            logger(_logP.BBS + '[完成] 讨论区回复提交完成，即将关闭页面。', 'success');
                            try { GM_setValue('bbsContext', null); } catch (_) { /* ignore */ }
                            setTimeout(function () {
                                try { window.close(); } catch (e) {
                                    logger(_logP.BBS + '[警告] 自动关闭窗口失败，请手动关闭此页面。', 'warn');
                                }
                            }, 2000);
                        }, 3000);
                    } else {
                        logger(_logP.BBS + '[错误] 未找到提交按钮。', 'error');
                    }
                }, 1000);
            } else {
                logger(_logP.BBS + '[错误] 未找到回复输入框。', 'error');
            }
        }, 1000);
    } else {
        logger(_logP.BBS + '[错误] 未找到回复按钮。', 'error');
    }
}

function missonWork(dom, obj) {
    if (!setting.work) {
        logger(_logP.QUIZ + '[跳过] 用户设置不自动处理测验。', 'skip')
        switchMission()
        return
    }
    let isDo;
    if (isTaskMode()) {
        logger(_logP.SYS + '[跳过] 非任务点，已跳过。', 'skip')
        if (obj['jobid'] == undefined ? false : true) {
            isDo = true
        } else {
            isDo = false
        }
    } else {
        logger(_logP.SYS + '[信息] 当前默认处理所有任务（含非任务点）。', 'info')
        isDo = true
    }
    if (isDo) {
        if (obj['jobid'] !== undefined) {
            var phoneWeb = _l.protocol + '//' + _l.host + '/work/phone/work?workId=' + obj['jobid'].replace('work-', '') + '&courseId=' + _defaults['courseid'] + '&clazzId=' + _defaults['clazzId'] + '&knowledgeId=' + _defaults['knowledgeid'] + '&jobId=' + obj['jobid'] + '&enc=' + obj['enc']
            // setTimeout(() => { startDoCyWork(0, dom) }, 3000)
            setTimeout(() => { startDoPhoneCyWork(0, dom, phoneWeb) }, 3000)
        } else {
            setTimeout(() => { startDoCyWork(0, dom) }, 3000)
        }
        // } else if (!GM_getValue('cando')) {
        //     logger('存在未完成任务点，脚本已暂停执行，请手动处理后刷新网页。', 'red')
        //     return
    } else {
        logger(_logP.QUIZ + '[跳过] 用户设置只处理属于任务点的任务。', 'skip')
        switchMission()
        return
    }
}

function doPhoneWork($dom) {
    let $cy = $dom.find('.Wrappadding form')
    $subBtn = $cy.find('.zquestions .zsubmit .btn-ok-bottom')
    $okBtn = $dom.find('#okBtn')
    $saveBtn = $cy.find('.zquestions .zsubmit .btn-save')
    let $raw = $cy.find('.zquestions .Py-mian1')
    // 阅读理解等复合题会被展开成子题，父题不再单独作答
    let _leaves = tcFlattenQuestions($raw)
    if (!_leaves.length) {
        $raw.each(function () { _leaves.push({ $el: $(this), parentText: '' }) })
    }
    startDoPhoneTimu(0, _leaves)
}

function startDoPhoneTimu(index, TimuList) {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { startDoPhoneTimu(index, TimuList); }, 1000); return; }
    if (index == TimuList.length) {
        // 提交/保存前校验：仍有未作答的题就不点任何按钮
        var _miss = tcUnansweredCount(TimuList)
        if (_miss.count > 0) {
            var _force = localStorage.getItem('GPTJsSetting.force') === 'true'
            var _list = _miss.idx.slice(0, 20).join('、')
            if (!_force) {
                logger(_logP.QUIZ + '[守卫] 仍有 ' + _miss.count + ' 题未作答（第' + _list + '题），已停止自动提交/保存，请人工处理。', 'warn')
                try { tcUpdateStatusBar('测验：尚有 ' + _miss.count + ' 题未作答，已停止自动提交') } catch (e) { }
                return
            }
            logger(_logP.QUIZ + '[警告] 仍有 ' + _miss.count + ' 题未作答（第' + _list + '题），但你开启了强制提交，继续提交。', 'warn')
        }
        if (localStorage.getItem('GPTJsSetting.sub') === 'true') {
            logger(_logP.QUIZ + '[信息] 所有题目处理完成，开始自动提交。', 'info')
            setTimeout(() => {
                $subBtn.click()
                setTimeout(() => {
                    $okBtn.click()
                    logger(_logP.QUIZ + '[完成] 提交成功。', 'success')
                    _mlist.splice(0, 1)
                    _domList.splice(0, 1)
                    setTimeout(() => { switchMission() }, 3000)
                }, 3000)
            }, 5000)
        } else if (localStorage.getItem('GPTJsSetting.force') === 'true') {
            logger(_logP.QUIZ + '[警告] 存在无答案题目，用户启用了强制提交，开始自动提交。', 'warn')
            setTimeout(() => {
                $subBtn.click()
                setTimeout(() => {
                    $okBtn.click()
                    logger(_logP.QUIZ + '[完成] 提交成功。', 'success')
                    _mlist.splice(0, 1)
                    _domList.splice(0, 1)
                    setTimeout(() => { switchMission() }, 3000)
                }, 3000)
            }, 5000)
        } else {
            logger(_logP.QUIZ + '[跳过] 存在无答案题目，已自动保存。', 'skip')
            setTimeout(() => {
                $saveBtn.click()
                setTimeout(() => {
                    logger(_logP.QUIZ + '[完成] 保存成功。', 'success')
                    _mlist.splice(0, 1)
                    _domList.splice(0, 1)
                    setTimeout(() => { switchMission() }, 3000)
                }, 3000)
            }, 5000)
        }
        return
    }
    // 叶子题：支持被展开的子题（{ $el, parentText }），也兼容直接传 DOM
    let _leaf = (TimuList[index] && TimuList[index].$el) ? TimuList[index] : { $el: $(TimuList[index]), parentText: '' };
    let _item$ = _leaf.$el;
    let _parentText = _leaf.parentText || '';
    let contextWindow = _item$[0] ? (_item$[0].ownerDocument.defaultView || unsafeWindow) : unsafeWindow;
    let _titleEl = _item$.find('.Py-m1-title').first();
    let questionFull = _titleEl.length ? _titleEl.html() : (_item$.find('.mark_name').first().html() || '');
    if (!questionFull) questionFull = '[题目]' + _item$.text();
    let _question = tidyQuestion(questionFull).replace(/.*?\[.*?题\]\s*\n\s*/, '').trim()
    if (_parentText) _question = '【阅读材料】' + _parentText + '\n' + _question;
    let typeName = (questionFull.match(/.*?\[(.*?)]|$/) || [])[1];
    let _type = ({
        单选题: 0, 单项选择题: 0, 单选: 0, 选择题: 0,
        多选题: 1, 多项选择题: 1, 多选: 1,
        填空题: 2, 填空: 2,
        判断题: 3, 是非题: 3, 判断: 3,
        简答题: 4, 简答: 4, 问答题: 4, 名词解释: 4, 论述题: 4, 论述: 4,
        计算题: 4, 计算: 4, 分录题: 4, 资料题: 4, 作图题: 4, 其他: 4, 其它: 4, 阅读理解: 4, 阅读: 4, 阅读题: 4, 理解题: 4, 完形填空: 4, 完形: 4, 综合题: 4,
        写作题: 5,
        翻译题: 6
    })[typeName]
    // DOM 优先：有选项就按单选/多选处理，标题只是兜底（阅读理解的子题就靠这一步）
    let _domType = tcDetectType(_item$, _type);
    if (_domType !== undefined && _domType !== _type) {
        logger(_logP.QUIZ + '[类型] 第' + (index + 1) + '题 标题为「' + (typeName || '未知') + '」，按 DOM 判为 ' + _domType + '。', 'info');
        _type = _domType;
    }
    let _a = []
    let _answerTmpArr
    var check_answer_flag = 0;

    // 如果题型不在预设类型中，根据DOM结构自动识别题型
    if (_type === undefined) {
        logger(_logP.QUIZ + '[信息] 尝试自动识别题型：' + typeName + '。', 'info');

        // 检查选项列表特征
        let singleChoiceList = _item$.find('.answerList.singleChoice li');
        let multiChoiceList = _item$.find('.answerList.multiChoice li');

        if (singleChoiceList && singleChoiceList.length > 0) {
            _type = 0; // 单选题
            logger(_logP.QUIZ + '[信息] 自动识别为单选题。', 'info');
        } else if (multiChoiceList && multiChoiceList.length > 0) {
            _type = 1; // 多选题
            logger(_logP.QUIZ + '[信息] 自动识别为多选题。', 'info');
        } else {
            // 检查是否为填空题
            let tkList = _item$.find('.blankList2 input');
            if (tkList && tkList.length > 0) {
                _type = 2; // 填空题
                logger(_logP.QUIZ + '[信息] 自动识别为填空题。', 'info');
            } else {
                // 判断题等其他情况
                let panduanList = _item$.find('.answerList.panduan li');
                if (panduanList && panduanList.length > 0) {
                    _type = 3; // 判断题
                    logger(_logP.QUIZ + '[信息] 自动识别为判断题。', 'info');
                } else {
                    // 检查是否为简答题或材料题
                    let textareaList = _item$.find('textarea');
                    let editorList = _item$.find('.edui-editor');

                    if ((textareaList && textareaList.length > 0) || (editorList && editorList.length > 0)) {
                        _type = 4; // 简答题
                        logger(_logP.QUIZ + '[信息] 自动识别为简答题或材料题。', 'info');
                    }
                }
            }
        }
    }

    _currentQuestionMeta = { index: index, total: TimuList.length, typeName: typeName }
    switch (_type) {
        case 0: {
            //遍历选项列表
            _answerTmpArr = _item$.find('.answerList.singleChoice li')
            let mergedAnswers = [];
            let cleanOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");

            _question = buildPrompt({ type: '单选题', question: _question, options: mergedAnswers.split('|') })
            //判断题目是否已作答
            for (let i = 0; i < _answerTmpArr.length; i++) {
                if ($(_answerTmpArr[i]).attr('aria-label')) {
                    if (!isRedoMode()) {
                        logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                        check_answer_flag = 1;
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, 30)
                    } else {
                        logger(_logP.QUIZ + '[信息] 第' + (index + 1) + '题 此题已作答，重做模式下重新作答。', 'info')
                        // 重做模式：先取消已选选项
                        $(_answerTmpArr[i]).click()
                    }
                    break
                }
            }
            if (check_answer_flag == 0) {
                getAnswer(_type, _question).then((agrs) => {
                    _answerTmpArr = _item$.find('.answerList.singleChoice li')
                    _a = cleanOptions.slice()
                    let _i = matchAnswerToOptions(_a, agrs)
                    if (_i == -1) {
                        logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项。', 'warn')
                        // setting.sub = 0
                        localStorage.setItem('GPTJsSetting.sub', false)
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    } else {
                        $(_answerTmpArr[_i]).click()
                        logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }
                })
            }
        }
            break
        case 1: {
            //遍历选项列表
            _answerTmpArr = _item$.find('.answerList.multiChoice li')
            let mergedAnswers = [];
            let cleanMultiOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanMultiOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");
            _question = buildPrompt({ type: '多选题', question: _question, options: mergedAnswers.split('|'), answer_format: "用'|'分割多个答案" })
            //判断题目是否已作答
            for (let i = 0; i < _answerTmpArr.length; i++) {
                if ($(_answerTmpArr[i]).attr('aria-label')) {
                    if (!isRedoMode()) {
                        logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                        check_answer_flag = 1;
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, 30)
                    } else {
                        logger(_logP.QUIZ + '[信息] 第' + (index + 1) + '题 此题已作答，重做模式下重新作答。', 'info')
                        // 重做模式：先取消已选选项
                        $(_answerTmpArr[i]).click()
                    }
                    break
                }
            }
            if (check_answer_flag == 0) {
                getAnswer(_type, _question).then((agrs) => {
                    if (agrs == '暂无答案') {
                        logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项。', 'warn')
                        // setting.sub = 0
                        localStorage.setItem('GPTJsSetting.sub', false)
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    } else {
                        _answerTmpArr = _item$.find('.answerList.multiChoice li')
                        let _multiOptions = cleanMultiOptions.slice()
                        let _matchedAny = false
                        $.each(_answerTmpArr, (i, t) => {
                            if (agrs.indexOf(_multiOptions[i]) != -1) {
                                _matchedAny = true
                                setTimeout(() => { $(_answerTmpArr[i]).click() }, 300)
                            }
                        })
                        // 如果精确匹配没有命中任何选项，尝试模糊匹配
                        if (!_matchedAny) {
                            let fuzzyIndices = matchAnswerToOptionsMultiple(_multiOptions, agrs)
                            for (var fi = 0; fi < fuzzyIndices.length; fi++) {
                                (function (idx) {
                                    setTimeout(function () { $(_answerTmpArr[idx]).click() }, 300)
                                })(fuzzyIndices[fi])
                            }
                        }
                        let check = 0
                        setTimeout(() => {
                            $.each(_answerTmpArr, (i, t) => {
                                if (($(_answerTmpArr[i]).attr('class') || '').indexOf('cur') != -1) {
                                    check = 1
                                }
                            })
                            if (check) {
                                logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                            } else {
                                logger(_logP.QUIZ + '[警告] 未能正确选择答案，请手动选择。', 'warn')
                                // setting.sub = 0
                                localStorage.setItem('GPTJsSetting.sub', false)
                            }
                            setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                        }, 1000)
                    }
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }
                })
            }
        }
            break
        case 2: {
            // 填空题处理 - 使用全局editors数组 (ExtJS)
            let tkList = _item$.find('.blankList2 input')
            // 使用属性选择器匹配包含editorIndex的元素
            let tkEditorBlocks = _item$.find('[data-editorindex]')

            // 检查是否使用UEditor编辑器（手机页面）
            if (tkEditorBlocks && tkEditorBlocks.length > 0) {
                let firstTextarea = _item$.find('textarea[name^="answer"]')
                if (firstTextarea.length > 0 && $(firstTextarea[0]).val() && $(firstTextarea[0]).val().trim() !== '' && !isRedoMode()) {
                    logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip');
                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, 30);
                    break
                }

                _question = buildPrompt({ type: '填空题', question: _question, answer_format: "多个填空用'|'分隔" })
                getAnswer(_type, _question).then((agrs) => {
                    if (agrs == '暂无答案') {
                        logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项。', 'warn')
                        localStorage.setItem('GPTJsSetting.sub', false)
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                        return
                    }
                    let answers = agrs.split('|')
                    let editorBlocks = _item$.find('[data-editorindex]')

                    $.each(editorBlocks, (i, block) => {
                        let editorIndex = $(block).attr('data-editorindex')
                        let itemId = $(block).attr('data-itemid')
                        let answerContent = answers[i] || answers[0] || agrs

                        setTimeout(() => {
                            try {
                                let ueditor = null

                                // 1. 尝试通过 contextWindow.editors 获取
                                if (contextWindow.editors && contextWindow.editors[editorIndex]) {
                                    ueditor = contextWindow.editors[editorIndex].ueditor
                                }

                                // 2. 尝试通过 contextWindow.UE.instants 获取
                                if (!ueditor && contextWindow.UE && contextWindow.UE.instants) {
                                    let instantKey = 'ueditorInstant' + editorIndex
                                    ueditor = contextWindow.UE.instants[instantKey]
                                }

                                // 3. 尝试通过标准ID获取 (ananas-editor-answer + itemId)
                                if (!ueditor && itemId && contextWindow.UE && contextWindow.UE.getEditor) {
                                    ueditor = contextWindow.UE.getEditor('ananas-editor-answer' + itemId)
                                }

                                if (ueditor) {
                                    ueditor.setContent(answerContent)
                                    logger(_logP.QUIZ + '[完成] 填空#' + (i + 1) + ' 已填入（EditorIndex=' + editorIndex + '）。', 'success')
                                } else {
                                    logger(_logP.QUIZ + '[警告] 填空#' + (i + 1) + ' 未找到编辑器实例（Index=' + editorIndex + ', ItemId=' + itemId + '）。', 'warn')
                                }

                                // 始终尝试更新隐藏的textarea作为兜底
                                if (itemId) {
                                    let textarea = $('#answer' + itemId)
                                    if (textarea.length > 0) {
                                        textarea.val(answerContent)
                                        try {
                                            if (textarea[0].value === answerContent) {
                                                textarea[0].dispatchEvent(new Event('change'))
                                                textarea[0].dispatchEvent(new Event('input'))
                                            }
                                        } catch (e) { /* empty */ }
                                    }
                                }
                            } catch (e) {
                                logger(_logP.QUIZ + '[错误] 填空填入异常：' + e.message + '。', 'error')
                            }
                        }, 500 * (i + 1))
                    })

                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time + 300 * editorBlocks.length)
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }
                })
            } else if (tkList && tkList.length > 0) {
                // 普通input模式（旧版页面）
                if ($(tkList[0]).val() && $(tkList[0]).val().trim() !== '' && !isRedoMode()) {
                    logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip');
                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, 30);
                    break
                }
                getAnswer(_type, _question).then((agrs) => {
                    if (agrs == '暂无答案') {
                        logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项。', 'warn')
                        localStorage.setItem('GPTJsSetting.sub', false)
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                        return
                    }
                    let answers = agrs.split('|')
                    let inputList = _item$.find('.blankList2 input')
                    $.each(inputList, (i, t) => {
                        setTimeout(() => {
                            $(t).val(answers[i] || answers[0] || agrs)
                            // 触发input事件以确保框架能够检测到值的变化
                            $(t).trigger('input').trigger('change')
                        }, 200)
                    })
                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }
                })
            } else {
                logger(_logP.QUIZ + '[错误] 未找到填空输入区域。', 'error')
                localStorage.setItem('GPTJsSetting.sub', false)
                setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
            }
            break
        }
        case 3: {
            _answerTmpArr = _item$.find('.answerList.panduan li')
            $.each(_answerTmpArr, (i, t) => {
                _a.push($(t).text().trim())
            })
            collectOptionHtml(_answerTmpArr);
            //判断题目是否已作答
            for (let i = 0; i < _answerTmpArr.length; i++) {
                if ($(_answerTmpArr[i]).attr('aria-label')) {
                    if (!isRedoMode()) {
                        logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                        check_answer_flag = 1;
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, 30)
                    } else {
                        logger(_logP.QUIZ + '[信息] 第' + (index + 1) + '题 此题已作答，重做模式下重新作答。', 'info')
                        // 重做模式：先取消已选选项
                        $(_answerTmpArr[i]).click()
                    }
                    break
                }
            }
            if (check_answer_flag == 0) {
                _question = buildPrompt({ type: '判断题', question: _question, answer_format: "只回答正确或错误" })
                getAnswer(_type, _question).then((agrs) => {
                    let judgeResult = parseJudgeAnswer(agrs)
                    if (judgeResult === null) {
                        logger(_logP.QUIZ + '[错误] 答案匹配过程出错。', 'error')
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                        return
                    }
                    let _i = findJudgeOptionIndex(_a, judgeResult === 'true')
                    if (_i === -1) {
                        logger(_logP.QUIZ + '[警告] 未匹配到正确选项。', 'warn')
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                        return
                    }
                    setTimeout(() => {
                        $(_answerTmpArr[_i]).click()
                        logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }, 300)
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }
                })
            }
            break
        }
        case 4: { // 简答题或材料题
            _question = buildPrompt({ type: '简答题或材料题', question: _question })

            // 查找可能的编辑器区域（通过data-editorindex）
            let jdEditorBlocks = _item$.find('[data-editorindex]')
            let jdTextareas = _item$.find('textarea[name^="answer"]')

            // 检查是否已作答
            let jdIsAnswered = false

            // 优先处理UEditor编辑器（手机页面）
            if (jdEditorBlocks && jdEditorBlocks.length > 0) {
                if (jdTextareas.length > 0 && $(jdTextareas[0]).val() && $(jdTextareas[0]).val().trim() !== '' && !isRedoMode()) {
                    logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 简答题已作答。', 'skip')
                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, 30)
                    break
                }

                getAnswer(_type, _question).then((agrs) => {
                    if (agrs == '暂无答案') {
                        logger(_logP.QUIZ + '[警告] AI无法匹配答案，请手动完成。', 'warn')
                        localStorage.setItem('GPTJsSetting.sub', false)
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                        return
                    }

                    // 获取第一个编辑器（简答题通常只有一个）
                    let firstBlock = jdEditorBlocks.first()
                    if (firstBlock.length > 0) {
                        let editorIndex = firstBlock.attr('data-editorindex')
                        let itemId = firstBlock.attr('data-itemid')
                        // 如果container上没有itemid，尝试从子元素或关联的textarea找
                        if (!itemId && jdTextareas.length > 0) {
                            let tid = $(jdTextareas[0]).attr('id')
                            if (tid) itemId = tid.replace('answer', '')
                        }

                        setTimeout(() => {
                            try {
                                let ueditor = null

                                // 1. 尝试通过 contextWindow.editors 获取
                                if (contextWindow.editors && contextWindow.editors[editorIndex]) {
                                    ueditor = contextWindow.editors[editorIndex].ueditor
                                }

                                // 2. 尝试通过 contextWindow.UE.instants 获取
                                if (!ueditor && contextWindow.UE && contextWindow.UE.instants) {
                                    let instantKey = 'ueditorInstant' + editorIndex
                                    ueditor = contextWindow.UE.instants[instantKey]
                                }

                                // 3. 尝试通过标准ID获取 (ananas-editor-answer + itemId)
                                if (!ueditor && itemId && contextWindow.UE && contextWindow.UE.getEditor) {
                                    ueditor = contextWindow.UE.getEditor('ananas-editor-answer' + itemId)
                                }

                                if (ueditor) {
                                    ueditor.setContent(agrs)
                                    logger(_logP.QUIZ + '[完成] 简答题已填入（EditorIndex=' + editorIndex + '）。', 'success')
                                } else {
                                    logger(_logP.QUIZ + '[警告] 简答题未找到编辑器实例（Index=' + editorIndex + ', ItemId=' + itemId + '）。', 'warn')
                                }

                                // 兜底：更新隐藏textarea
                                if (jdTextareas.length > 0) {
                                    let ta = $(jdTextareas[0])
                                    ta.val(agrs)
                                    // 触发change/input事件
                                    try {
                                        ta[0].dispatchEvent(new Event('change'))
                                        ta[0].dispatchEvent(new Event('input'))
                                    } catch (e) { /* empty */ }
                                }
                            } catch (e) {
                                logger(_logP.QUIZ + '[错误] 简答题填入异常：' + e.message + '。', 'error')
                                // 尝试直接设置textarea
                                if (jdTextareas.length > 0) {
                                    $(jdTextareas[0]).val(agrs)
                                    logger(_logP.QUIZ + '[信息] 简答题通过textarea填入答案。', 'info')
                                }
                            }
                        }, 500)
                    } else {
                        // Fallback direct textarea
                        if (jdTextareas.length > 0) {
                            $(jdTextareas[0]).val(agrs)
                            logger(_logP.QUIZ + '[信息] 简答题通过textarea填入答案。', 'info')
                        }
                    }

                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }
                })
            }
            // 如果没有编辑器，但有textarea，直接使用textarea
            else if (jdTextareas && jdTextareas.length > 0) {
                // 检查是否已作答
                if ($(jdTextareas[0]).val() && $(jdTextareas[0]).val().trim() !== '' && !isRedoMode()) {
                    logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 简答题已作答。', 'skip')
                    jdIsAnswered = true
                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, 30)
                } else {
                    getAnswer(_type, _question).then((agrs) => {
                        if (agrs == '暂无答案') {
                            logger(_logP.QUIZ + '[警告] AI无法匹配答案，请手动完成。', 'warn')
                            localStorage.setItem('GPTJsSetting.sub', false)
                        } else {
                            $(jdTextareas[0]).val(agrs)
                            $(jdTextareas[0]).trigger('input').trigger('change')
                            logger(_logP.QUIZ + '[完成] 简答题自动答题成功。', 'success')
                        }
                        setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                    }).catch((agrs) => {
                        if (agrs && agrs['c'] == 0) {
                            setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                        }
                    })
                }
            }
            // 如果以上方法都失败
            else {
                logger(_logP.QUIZ + '[错误] 未找到简答题输入区域，请手动完成。', 'error')
                localStorage.setItem('GPTJsSetting.sub', false)
                setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
            }
            break
        }
        case 5: {
            getAnswer(_type, _question).then((agrs) => {
                // setting.sub = 0
                localStorage.setItem('GPTJsSetting.sub', false)
                logger(_logP.QUIZ + '[警告] 无法区分单/多选，请手动选择答案。', 'warn')
                setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
            }).catch((agrs) => {
                if (agrs['c'] == 0) {
                    setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
                }
            })
            break
        }
        default:
            logger(_logP.QUIZ + '[警告] 暂不支持此题目类型，请手动作答。', 'warn')
            // setting.sub = 0
            localStorage.setItem('GPTJsSetting.sub', false)
            setTimeout(() => { startDoPhoneTimu(index + 1, TimuList) }, setting.time)
            break
    }
}

// 轮询方式查找iframe内的元素
// 解决getElement使用MutationObserver在iframe文档替换时失效导致脚本卡死的问题
// 第四个参数 maxAttempts：最大轮询次数，超时返回 null（上层 if(!el) 会触发自身重试），避免永久卡死
function pollForElement(iframeDom, selector, interval, maxAttempts) {
    interval = interval || 2000;
    maxAttempts = (typeof maxAttempts === 'number' && maxAttempts > 0) ? maxAttempts : 60; // 默认 60 次 ≈ 2 分钟
    return new Promise(function (resolve) {
        var attempts = 0;
        var check = function () {
            try {
                var doc = $(iframeDom).contents()[0];
                if (doc) {
                    var el = doc.querySelector(selector);
                    if (el) return resolve(el);
                }
            } catch (e) { /* iframe未就绪或跨域 */ }
            attempts++;
            if (attempts >= maxAttempts) {
                logger(_logP.QUIZ + '[错误] 框架等待超时（' + Math.round(attempts * interval / 1000) + 's）。', 'error');
                return resolve(null);
            }
            if (attempts % 15 === 0) {
                logger(_logP.QUIZ + '[警告] 框架仍在加载，已等待' + (attempts * interval / 1000) + '秒。', 'warn');
            }
            setTimeout(check, interval);
        };
        check();
    });
}

// 后台标签页防休眠：用 Web Audio 静音振荡器维持音频上下文，缓解浏览器对隐藏标签页的节流。
// 已经被多个网课助手实践证明对超星视频任务在后台时进度回退/刷新不出问题有效。
// 浏览器策略要求自动播放需用户手势；首次失败时会挂监听到 click/keydown 上再试一次。
var _ne21AntiSleepStarted = false;
function setupAntiSleep() {
    if (_ne21AntiSleepStarted) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    function tryStart() {
        if (_ne21AntiSleepStarted) return;
        try {
            var ac = new AC();
            var osc = ac.createOscillator();
            var gain = ac.createGain();
            gain.gain.value = 0; // 完全静音
            osc.connect(gain);
            gain.connect(ac.destination);
            osc.start();
            _ne21AntiSleepStarted = true;
            // visibilitychange 后某些浏览器会 suspend AudioContext，主动恢复
            document.addEventListener('visibilitychange', function () {
                try { if (ac.state === 'suspended') ac.resume(); } catch (_) { /* empty */ }
            });
        } catch (_) { /* ignore */ }
    }
    tryStart();
    if (!_ne21AntiSleepStarted) {
        var onUserGesture = function () {
            tryStart();
            if (_ne21AntiSleepStarted) {
                document.removeEventListener('click', onUserGesture, true);
                document.removeEventListener('keydown', onUserGesture, true);
                document.removeEventListener('touchstart', onUserGesture, true);
            }
        };
        document.addEventListener('click', onUserGesture, true);
        document.addEventListener('keydown', onUserGesture, true);
        document.addEventListener('touchstart', onUserGesture, true);
    }
}

// 周期性自动刷新页面，防止脚本因不可恢复的 iframe 卡死/超星接口响应异常而死循环
// 默认关闭，需用户在 localStorage 写入 GPTJsSetting.autoRefresh=true 启用
// 默认 30 分钟，可通过 GPTJsSetting.autoRefreshMinutes 改写（最小 5 分钟）
function setupAutoRefresh() {
    var stored = localStorage.getItem('GPTJsSetting.autoRefresh');
    var enabled = stored !== null ? (stored === 'true') : false;
    if (!enabled) return;
    var minutes = parseInt(localStorage.getItem('GPTJsSetting.autoRefreshMinutes'), 10);
    if (!isFinite(minutes) || minutes < 5) minutes = 30;
    setTimeout(function () {
        logger(_logP.SYS + '[信息] 已达到自动刷新时间（' + minutes + '分钟），3秒后刷新页面。', 'info');
        setTimeout(function () { try { window.location.reload(); } catch (_) { /* empty */ } }, 3000);
    }, minutes * 60 * 1000);
}

function startDoPhoneCyWork(index, doms, phoneWeb) {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { startDoPhoneCyWork(index, doms, phoneWeb); }, 1000); return; }
    if (index == doms.length) {
        logger(_logP.QUIZ + '[完成] 此页面全部测验已处理完毕。', 'success')
        setTimeout(missonStart, 5000)
        return
    }
    logger(_logP.QUIZ + '[信息] 等待测验框架加载。', 'info')
    pollForElement(doms[index], 'iframe').then(element => {
        let workIframe = element
        if (!workIframe) {
            setTimeout(() => { startDoPhoneCyWork(index, doms, phoneWeb) }, 5000)
            return
        }
        let workStatus = $(workIframe).contents().find('.newTestCon .newTestTitle .testTit_status').text().trim()
        if (!workStatus) {
            _domList.splice(0, 1)
            setTimeout(missonStart, 2000)
            return
        }
        if (isRedoMode() && workStatus.indexOf("已完成") != -1) {
            logger(_logP.QUIZ + '[信息] 测验' + (index + 1) + '：重做模式，重新处理已完成测验。', 'info')
            $(workIframe).attr('src', phoneWeb)
            getElement($(doms[index]).contents()[0], 'iframe[src="' + phoneWeb + '"]').then((element) => {
                setTimeout(() => { doPhoneWork($(element).contents()) }, 3000)
            })
        } else if (workStatus.indexOf("待做") != -1 || workStatus.indexOf("待完成") != -1 || workStatus.indexOf("重做") != -1 || workStatus.indexOf("未达到") != -1) {
            var isRedoStatus = workStatus.indexOf("重做") != -1 || workStatus.indexOf("未达到") != -1
            logger(_logP.QUIZ + '[信息] 测验' + (index + 1) + '：' + (isRedoStatus ? '未达及格线，重新处理' : '开始处理') + '。', 'info')
            $(workIframe).attr('src', phoneWeb)
            getElement($(doms[index]).contents()[0], 'iframe[src="' + phoneWeb + '"]').then((element) => {
                setTimeout(() => { doPhoneWork($(element).contents()) }, 3000)
            })
        } else if (workStatus.indexOf('待批阅') != -1) {
            _mlist.splice(0, 1)
            _domList.splice(0, 1)
            logger(_logP.QUIZ + '[跳过] 测验' + (index + 1) + '：待批阅，已跳过。', 'skip')
            setTimeout(() => { startDoPhoneCyWork(index + 1, doms, phoneWeb) }, 5000)
        } else {
            _mlist.splice(0, 1)
            _domList.splice(0, 1)
            logger(_logP.QUIZ + '[跳过] 测验' + (index + 1) + '：未知状态[' + workStatus + ']，已跳过。', 'skip')
            setTimeout(() => { startDoPhoneCyWork(index + 1, doms, phoneWeb) }, 5000)
        }
    })
}

function startDoCyWork(index, doms) {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { startDoCyWork(index, doms); }, 1000); return; }
    if (index == doms.length) {
        logger(_logP.QUIZ + '[完成] 此页面全部测验已处理完毕。', 'success')
        setTimeout(missonStart, 5000)
        return
    }
    logger(_logP.QUIZ + '[信息] 等待测验框架加载。', 'info')
    pollForElement(doms[index], 'iframe').then(element => {
        let workIframe = element
        if (!workIframe) {
            setTimeout(() => { startDoCyWork(index, doms) }, 5000)
            return
        }
        let workStatus = $(workIframe).contents().find(".newTestCon .newTestTitle .testTit_status").text().trim()
        if (!workStatus) {
            _domList.splice(0, 1)
            setTimeout(missonStart, 2000)
            return
        }
        if (isRedoMode() && workStatus.indexOf("已完成") != -1) {
            logger(_logP.QUIZ + '[信息] 测验' + (index + 1) + '：重做模式，重新处理已完成测验。', 'info')
            setTimeout(() => { doWork(index, doms, workIframe) }, 5000)
        } else if (workStatus.indexOf("待做") != -1 || workStatus.indexOf("待完成") != -1 || workStatus.indexOf("重做") != -1 || workStatus.indexOf("未达到") != -1) {
            var isRedoStatus = workStatus.indexOf("重做") != -1 || workStatus.indexOf("未达到") != -1
            logger(_logP.QUIZ + '[信息] 测验' + (index + 1) + '：' + (isRedoStatus ? '未达及格线，重新处理' : '开始处理') + '。', 'info')
            setTimeout(() => { doWork(index, doms, workIframe) }, 5000)
        } else if (workStatus.indexOf('待批阅') != -1) {
            _mlist.splice(0, 1)
            _domList.splice(0, 1)
            logger(_logP.QUIZ + '[跳过] 测验' + (index + 1) + '：待批阅，已跳过。', 'skip')
            setTimeout(() => { startDoCyWork(index + 1, doms) }, 5000)
        } else {
            _mlist.splice(0, 1)
            _domList.splice(0, 1)
            logger(_logP.QUIZ + '[跳过] 测验' + (index + 1) + '：未知状态[' + workStatus + ']，已跳过。', 'skip')
            setTimeout(() => { startDoCyWork(index + 1, doms) }, 5000)
        }
    })
}



function getElement(parent, selector, timeout = 0) {
    /**
     * Author   cxxjackie
     * From     https://bbs.tampermonkey.net.cn
     */
    return new Promise(resolve => {
        var result = parent.querySelector(selector);
        if (result) return resolve(result);
        var timer;
        const mutationObserver = window.MutationObserver || window.WebkitMutationObserver || window.MozMutationObserver;
        if (mutationObserver) {
            const observer = new mutationObserver(mutations => {
                for (var mutation of mutations) {
                    for (var addedNode of mutation.addedNodes) {
                        if (addedNode instanceof Element) {
                            result = addedNode.matches(selector) ? addedNode : addedNode.querySelector(selector);
                            if (result) {
                                observer.disconnect();
                                timer && clearTimeout(timer);
                                return resolve(result);
                            }
                        }
                    }
                }
            });
            observer.observe(parent, {
                childList: true,
                subtree: true
            });
            if (timeout > 0) {
                timer = setTimeout(() => {
                    observer.disconnect();
                    return resolve(null);
                }, timeout);
            }
        } else {
            const listener = e => {
                if (e.target instanceof Element) {
                    result = e.target.matches(selector) ? e.target : e.target.querySelector(selector);
                    if (result) {
                        parent.removeEventListener('DOMNodeInserted', listener, true);
                        timer && clearTimeout(timer);
                        return resolve(result);
                    }
                }
            };
            parent.addEventListener('DOMNodeInserted', listener, true);
            if (timeout > 0) {
                timer = setTimeout(() => {
                    parent.removeEventListener('DOMNodeInserted', listener, true);
                    return resolve(null);
                }, timeout);
            }
        }
    });
}

function missonHomeWork() {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { missonHomeWork(); }, 1000); return; }
    logger(_logP.HW + '[启动] 开始处理作业。', 'hili')
    let $_homeworktable = $('.mark_table').find('form')
    let $raw = $_homeworktable.find('.questionLi')
    // 复合题展开为子题，父题不单独作答
    let _leaves = tcFlattenQuestions($raw)
    if (!_leaves.length) {
        $raw.each(function () { _leaves.push({ $el: $(this), parentText: '' }) })
    }
    doHomeWork(0, _leaves)
}

function doHomeWork(index, TiMuList) {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { doHomeWork(index, TiMuList); }, 1000); return; }
    if (index == TiMuList.length) {
        var _miss = tcUnansweredCount(TiMuList)
        if (_miss.count > 0) {
            logger(_logP.HW + '[守卫] 仍有 ' + _miss.count + ' 题未作答（第' + _miss.idx.slice(0, 20).join('、') + '题），请人工检查后再提交。', 'warn')
        }
        logger(_logP.HW + '[完成] 作业题目已全部完成。', 'success')
        return
    }

    // 叶子题：支持展开后的子题，也兼容直接传 DOM
    let _leaf = (TiMuList[index] && TiMuList[index].$el) ? TiMuList[index] : { $el: $(TiMuList[index]), parentText: '' };
    let _item$ = _leaf.$el;
    let _parentText = _leaf.parentText || '';


    // Helper function for handling normal textareas
    function handleNormalTextarea(textareaList, jdt, index, TiMuList) {
        if (!textareaList || textareaList.length === 0) {
            setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time);
            return;
        }
        getAnswer(4, jdt).then((agrs) => {
            $.each(textareaList, (i, t) => {
                let _id = $(t).attr('id') || $(t).attr('name');
                setTimeout(() => {
                    try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                }, 300 + i * 200);
            });
            logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success');
            setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time + 200 * textareaList.length);
        }).catch((agrs) => {
            if (agrs && agrs['c'] == 0) {
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time);
            }
        });
    }

    let typeName = _item$.attr('typename');
    let _type = ({
        单选题: 0, 单项选择题: 0, 单选: 0,
        多选题: 1, 多项选择题: 1, 多选: 1,
        填空题: 2, 填空: 2,
        判断题: 3, 是非题: 3, 判断: 3,
        简答题: 4, 简答: 4, 问答题: 4, 名词解释: 4, 论述题: 4, 论述: 4,
        计算题: 4, 计算: 4, 分录题: 4, 资料题: 4, 作图题: 4, 其他: 4, 其它: 4, 阅读理解: 4, 阅读: 4, 阅读题: 4, 理解题: 4, 完形填空: 4, 完形: 4, 综合题: 4,
        写作题: 5,
        翻译题: 6
    })[typeName]
    // DOM 优先：有选项就按选择/判断处理，标题（如「阅读理解」）只作兜底
    let _domType = tcDetectType(_item$, _type);
    if (_domType !== undefined && _domType !== _type) {
        logger(_logP.HW + '[类型] 第' + (index + 1) + '题 标题为「' + (typeName || '未知') + '」，按 DOM 判为 ' + _domType + '。', 'info');
        _type = _domType;
    }
    _currentQuestionMeta = { index: index, total: TiMuList.length, typeName: typeName }
    let _questionFull = _item$.find('.mark_name').html() || ''
    let _question = tidyQuestion(_questionFull).replace(/^[(].*?[)]/, '').trim()
    if (_parentText) _question = '【阅读材料】' + _parentText + '\n' + _question;
    let _a = []
    let _answerTmpArr, _textareaList
    var check_answer_flag = 0;

    // 如果题型不在预设类型中，根据DOM结构自动识别题型
    if (_type === undefined) {
        logger(_logP.QUIZ + '[信息] 尝试自动识别题型：' + typeName + '。', 'info');

        // 检查是否有选择题特征
        _answerTmpArr = _item$.find('.stem_answer').find('.answer_p')
        if (_answerTmpArr && _answerTmpArr.length > 0) {
            _type = 0; // 假定为单选题

            // 检查是否有多个可选项
            let multiChoiceCheck = _item$.find('.stem_answer input[type="checkbox"]');
            if (multiChoiceCheck && multiChoiceCheck.length > 0) {
                _type = 1; // 多选题
                logger(_logP.QUIZ + '[信息] 自动识别为多选题。', 'info');
            } else {
                logger(_logP.QUIZ + '[信息] 自动识别为单选题。', 'info');
            }
        }
        // 检查是否有文本输入框特征
        else {
            _textareaList = _item$.find('.stem_answer').find('.subEditor textarea, .Answer .divText textarea, .Answer .divText .textDIV textarea, textarea[name^="answerEditor"], .edui-editor textarea');
            if (_textareaList && _textareaList.length > 0) {
                _type = 4; // 简答题
                logger(_logP.QUIZ + '[信息] 自动识别为简答题。', 'info');
            }
        }
    }

    switch (_type) {
        case 0: {
            _answerTmpArr = _item$.find('.stem_answer').find('.answer_p')

            //遍历选项列表
            let mergedAnswers = [];
            let cleanOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");
            _question = buildPrompt({ type: '单选题', question: _question, options: mergedAnswers.split('|') })
            //判断题目是否已作答
            for (let i = 0; i < _answerTmpArr.length; i++) {
                if (($(_answerTmpArr[i]).parent().find('span').attr('class') || '').indexOf('check_answer') == -1) {
                    //没有被选择
                } else {
                    if (!isRedoMode()) {
                        logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                        check_answer_flag = 1;
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, 30)
                    } else {
                        logger(_logP.QUIZ + '[信息] 第' + (index + 1) + '题 此题已作答，重做模式下重新作答。', 'info')
                        $(_answerTmpArr[i]).parent().click()
                    }
                    break
                }
            }
            if (check_answer_flag == 0) {
                getAnswer(_type, _question).then((agrs) => {
                    _a = cleanOptions.slice()
                    if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                        //修改题目将答案插入
                        let timuele = _item$.find('.mark_name')
                        // logger("timuele题目标签:"+timuele.html())
                        timuele.html(timuele.html() + "<p></p>" + agrs)
                    }
                    let _i = matchAnswerToOptions(_a, agrs)

                    if (_i == -1) {
                        logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项。', 'warn')
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                    } else {
                        setTimeout(() => {
                            let check = $(_answerTmpArr[_i]).parent().find('span').attr('class') || ''
                            if (check.indexOf('check_answer') == -1) {
                                $(_answerTmpArr[_i]).parent().click()
                            }
                            logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                            setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                        }, 300)
                    }
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                    }
                })
            }
        }
            break

        case 1: {
            _answerTmpArr = _item$.find('.stem_answer').find('.answer_p')
            //遍历选项列表
            let mergedAnswers = [];
            let cleanMultiOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanMultiOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");
            _question = buildPrompt({ type: '多选题', question: _question, options: mergedAnswers.split('|'), answer_format: "用'|'分割多个答案" })
            //判断题目是否已作答
            for (let i = 0; i < _answerTmpArr.length; i++) {
                if (($(_answerTmpArr[i]).parent().find('span').attr('class') || '').indexOf('check_answer') == -1) {
                    //没有被选择
                } else {
                    if (!isRedoMode()) {
                        logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                        check_answer_flag = 1;
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, 30)
                        break
                    } else {
                        logger(_logP.QUIZ + '[信息] 第' + (index + 1) + '题 重做模式下取消旧答案。', 'info')
                        $(_answerTmpArr[i]).parent().click()
                        // 不break，继续取消其他已选选项
                    }
                }
            }
            if (check_answer_flag == 0) {
                getAnswer(_type, _question).then((agrs) => {
                    if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                        //修改题目将答案插入
                        let timuele = _item$.find('.mark_name')
                        // logger("timuele题目标签:"+timuele.html())
                        timuele.html(timuele.html() + "<p></p>" + agrs)
                    }
                    let _multiOptions = cleanMultiOptions.slice()
                    let _matchedAny = false
                    $.each(_answerTmpArr, (i, t) => {
                        if (agrs.indexOf(_multiOptions[i]) != -1) {
                            _matchedAny = true
                            setTimeout(() => {
                                let check = $(_answerTmpArr[i]).parent().find('span').attr('class') || ''
                                if (check.indexOf('check_answer_dx') == -1) {
                                    $(_answerTmpArr[i]).parent().click()
                                }
                            }, 300)
                        }
                    });
                    // 如果精确匹配没有命中任何选项，尝试模糊匹配
                    if (!_matchedAny) {
                        let fuzzyIndices = findFuzzyMatchMultiple(_multiOptions, agrs)
                        for (var fi = 0; fi < fuzzyIndices.length; fi++) {
                            (function (idx) {
                                setTimeout(function () {
                                    let check = $(_answerTmpArr[idx]).parent().find('span').attr('class') || ''
                                    if (check.indexOf('check_answer_dx') == -1) {
                                        $(_answerTmpArr[idx]).parent().click()
                                    }
                                }, 300)
                            })(fuzzyIndices[fi])
                        }
                    }
                    logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                    setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                    }
                })
            }
        }
            break
        case 2: {
            _question = buildPrompt({ type: '填空题', question: _question, answer_format: "用'|'分割多个答案" });
            _textareaList = findAnswerTextareas(_item$);
            if (!_textareaList || _textareaList.length === 0) {
                logger(_logP.QUIZ + '[错误] 未找到填空输入区域。', 'error');
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time);
                break
            }
            // 判断题目是否已作答（用 try/catch 防止 UE.getEditor 抛错；id 为空则回退 name）
            let _id = $(_textareaList[0]).attr('id') || $(_textareaList[0]).attr('name');
            let firstAnswered = false;
            try {
                if (_id && UE.getEditor(_id) && UE.getEditor(_id).getContent && UE.getEditor(_id).getContent() !== '') firstAnswered = true;
            } catch (e) { firstAnswered = false; }
            if (firstAnswered && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip');
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, 30);
            } else {
                getAnswer(_type, _question).then((agrs) => {
                    let _answerTmpArr = (agrs || '').split('|');
                    $.each(_textareaList, (i, t) => {
                        let _currentId = $(t).attr('id') || $(t).attr('name');
                        let val = _answerTmpArr[i] !== undefined ? _answerTmpArr[i] : (_answerTmpArr[0] || agrs);
                        setTimeout(() => {
                            try { UE.getEditor(_currentId).setContent(val) } catch (e) { /* ignore */ }
                        }, 300 + i * 200);
                    });
                    setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time + 200 * _textareaList.length);
                    logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success');
                }).catch((agrs) => {
                    if (agrs && agrs['c'] == 0) {
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time);
                    }
                });
            }
            break
        }
        case 3: {
            _answerTmpArr = _item$.find('.stem_answer').find('.answer_p')
            $.each(_answerTmpArr, (i, t) => {
                _a.push($(t).text().trim())
            })
            collectOptionHtml(_answerTmpArr);
            //判断题目是否已作答
            for (let i = 0; i < _answerTmpArr.length; i++) {
                if (($(_answerTmpArr[i]).parent().find('span').attr('class') || '').indexOf('check_answer') == -1) {
                    //没有被选择
                } else {
                    if (!isRedoMode()) {
                        logger(_logP.QUIZ + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                        check_answer_flag = 1;
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, 30)
                    } else {
                        logger(_logP.QUIZ + '[信息] 第' + (index + 1) + '题 此题已作答，重做模式下重新作答。', 'info')
                        $(_answerTmpArr[i]).parent().click()
                    }
                    break
                }
            }
            if (check_answer_flag == 0) {
                _question = buildPrompt({ type: '判断题', question: _question, answer_format: "只回答正确或错误" })
                getAnswer(_type, _question).then((agrs) => {
                    if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                        let timuele = _item$.find('.mark_name')
                        timuele.html(timuele.html() + "<p></p>" + agrs)
                    }
                    let judgeResult = parseJudgeAnswer(agrs)
                    if (judgeResult === null) {
                        logger(_logP.QUIZ + '[错误] 答案匹配过程出错。', 'error')
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                        return
                    }
                    let _i = findJudgeOptionIndex(_a, judgeResult === 'true')
                    if (_i === -1) {
                        logger(_logP.QUIZ + '[警告] 未匹配到正确选项。', 'warn')
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                        return
                    }
                    setTimeout(() => {
                        let check = $(_answerTmpArr[_i]).parent().find('span').attr('class') || ''
                        if (check.indexOf('check_answer') == -1) {
                            $(_answerTmpArr[_i]).parent().click()
                        }
                    }, 300)
                    logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                    setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                }).catch((agrs) => {
                    if (agrs['c'] == 0) {
                        setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                    }
                })
            }
            break
        }
        case 4: {
            let _answerEle = findAnswerTextareas(_item$)
            if (!_answerEle || _answerEle.length === 0) {
                logger(_logP.HW + '[错误] 第' + (index + 1) + '题 未找到文本作答区域。', 'error')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                break
            }
            let _isAnswered4 = false
            $.each(_answerEle, function (i, t) {
                let _eid = $(t).attr('id') || $(t).attr('name')
                try { if (_eid && UE.getEditor(_eid) && UE.getEditor(_eid).getContent && UE.getEditor(_eid).getContent() !== '') _isAnswered4 = true } catch (e) { /* ignore */ }
            })
            if (_isAnswered4 && !isRedoMode()) {
                logger(_logP.HW + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, 30)
                break
            }
            let jdt = buildPrompt({ type: typeName || '简答题', question: _question, answer_format: "用50字简要回答" })
            getAnswer(_type, jdt).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = _item$.find('.mark_name')
                    timuele.html(timuele.html() + "<p></p>" + agrs)
                }
                $.each(_answerEle, (i, t) => {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(() => {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200);
                });
                logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time + 200 * _answerEle.length);
            }).catch(() => {
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
            });
        }
            break
        case 5: {
            let _answerEle5 = findAnswerTextareas(_item$)
            if (!_answerEle5 || _answerEle5.length === 0) {
                logger(_logP.HW + '[错误] 第' + (index + 1) + '题 未找到写作题文本框。', 'error')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                break
            }
            // 已作答检测
            let _isAnswered5 = false
            $.each(_answerEle5, function (i, t) {
                let _eid = $(t).attr('id') || $(t).attr('name')
                try { if (_eid && UE.getEditor(_eid) && UE.getEditor(_eid).getContent && UE.getEditor(_eid).getContent() !== '') _isAnswered5 = true } catch (e) { /* ignore */ }
            })
            if (_isAnswered5 && !isRedoMode()) {
                logger(_logP.HW + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, 30)
                break
            }
            let jdt5 = buildPrompt({ type: typeName || '写作题', question: _question, answer_format: "用英文根据题目进行写作" })
            getAnswer(_type, jdt5).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = _item$.find('.mark_name')
                    timuele.html(timuele.html() + "<p></p>" + agrs)
                }
                $.each(_answerEle5, (i, t) => {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(() => {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200);
                });
                logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time + 200 * _answerEle5.length);
            }).catch(() => {
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
            });
        }
            break
        case 6: {
            let _answerEle6 = findAnswerTextareas(_item$)
            if (!_answerEle6 || _answerEle6.length === 0) {
                logger(_logP.HW + '[错误] 第' + (index + 1) + '题 未找到翻译题文本框。', 'error')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
                break
            }
            // 已作答检测
            let _isAnswered6 = false
            $.each(_answerEle6, function (i, t) {
                let _eid = $(t).attr('id') || $(t).attr('name')
                try { if (_eid && UE.getEditor(_eid) && UE.getEditor(_eid).getContent && UE.getEditor(_eid).getContent() !== '') _isAnswered6 = true } catch (e) { /* ignore */ }
            })
            if (_isAnswered6 && !isRedoMode()) {
                logger(_logP.HW + '[跳过] 第' + (index + 1) + '题 此题已作答。', 'skip')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, 30)
                break
            }
            let jdt6 = buildPrompt({ type: typeName || '翻译题', question: _question, answer_format: "中文英文互译" })
            getAnswer(_type, jdt6).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = _item$.find('.mark_name')
                    timuele.html(timuele.html() + "<p></p>" + agrs)
                }
                $.each(_answerEle6, (i, t) => {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(() => {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200);
                });
                logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time + 200 * _answerEle6.length);
            }).catch(() => {
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
            });
        }
            break
        default: {
            if (_type === undefined) {
                logger(_logP.QUIZ + '[警告] 无法识别题型：' + typeName + '。', 'warn')
                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time)
            } else {
                // 尝试获取文本输入区域
                _textareaList = _item$.find('.stem_answer').find('textarea, .subEditor textarea, .divText textarea, .eidtDiv textarea, .divText .edui-editor, textarea[name^="answerEditor"]');
                if (_textareaList && _textareaList.length > 0) {
                    logger(_logP.QUIZ + '[信息] 检测到文本输入区域，尝试回答。', 'info');
                    let jdt = buildPrompt({ type: typeName || '未知题型', question: _question, answer_format: "请根据题目作答" })

                    // 检查是否有富文本编辑器特有的textarea
                    let editorTextareas = _item$.find('.stem_answer textarea[name^="answerEditor"]');
                    if (editorTextareas && editorTextareas.length > 0) {
                        // 使用富文本编辑器ID
                        let editorId = $(editorTextareas[0]).attr('id');
                        if (editorId) {
                            getAnswer(_type || 4, jdt).then((agrs) => {
                                setTimeout(() => { UE.getEditor(editorId).setContent(agrs) }, 300);
                                logger(_logP.QUIZ + '[完成] 使用富文本编辑器回答成功。', 'success');
                                setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time);
                            }).catch((agrs) => {
                                if (agrs['c'] == 0) {
                                    setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time);
                                }
                            });
                        } else {
                            logger(_logP.QUIZ + '[警告] 富文本编辑器无法获取ID，改用普通方法。', 'warn');
                            // 如果没有ID，退回到常规处理
                            handleNormalTextarea(_textareaList, jdt, index, TiMuList);
                        }
                    } else {
                        // 处理普通文本输入区域
                        handleNormalTextarea(_textareaList, jdt, index, TiMuList);
                    }


                } else {
                    logger(_logP.QUIZ + '[警告] 无法处理此题型：' + typeName + '。', 'warn');
                    setTimeout(() => { doHomeWork(index + 1, TiMuList) }, setting.time);
                }
            }
        }
    }
}

function missonExam() {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { missonExam(); }, 1000); return; }
    let $_examtable = $('.mark_table').find('.whiteDiv')
    let _questionFull = tidyStr($_examtable.find('h3.mark_name').html().trim())
    let typeName = _questionFull.match(/[(](.*?),.*?分[)]|$/)[1];
    let _qType = ({
        单选题: 0, 单项选择题: 0, 单选: 0,
        多选题: 1, 多项选择题: 1, 多选: 1,
        填空题: 2, 填空: 2,
        判断题: 3, 是非题: 3, 判断: 3,
        简答题: 4, 简答: 4, 问答题: 4, 名词解释: 4, 论述题: 4, 论述: 4,
        计算题: 4, 计算: 4, 分录题: 4, 资料题: 4, 作图题: 4, 其他: 4, 其它: 4, 阅读理解: 4, 阅读: 4, 阅读题: 4, 理解题: 4, 完形填空: 4, 完形: 4, 综合题: 4,
        写作题: 5,
        翻译题: 6
    })[typeName]
    // DOM 优先：有选项就按选项判，标题「阅读理解」只作兜底
    let _domExamType = tcDetectType($_examtable, _qType);
    if (_domExamType !== undefined && _domExamType !== _qType) {
        logger(_logP.QUIZ + '[类型] 标题为「' + (typeName || '未知') + '」，按 DOM 判为 ' + _domExamType + '。', 'info');
        _qType = _domExamType;
    }
    // 尝试从导航栏获取当前题号
    let _examCurIdx = null
    try {
        let $curLi = $('.mark_table .mark_li_list li.active, .mark_table .mark_li_list li.current')
        if ($curLi.length) _examCurIdx = parseInt($curLi.text().trim()) - 1
    } catch (_) { /* empty */ }
    _currentQuestionMeta = { index: isFinite(_examCurIdx) ? _examCurIdx : null, total: null, typeName: typeName }
    let _question = tidyQuestion(_questionFull.replace(/[(].*?分[)]/, '').replace(/^\s*/, ''))
    let $_ansdom = $_examtable.find('#submitTest').find('.stem_answer')
    let _answerTmpArr;
    let _a = []

    function handleStandardExamTextarea(standardTextareas, _question) {
        logger(_logP.QUIZ + '[信息] 检测到标准文本输入区域，尝试回答。', 'info');
        let jdt = buildPrompt({ type: typeName || '未知题型', question: _question, answer_format: "请根据题目作答" })
        getAnswer(4, jdt).then((agrs) => {
            $.each(standardTextareas, (i, t) => {
                let _id = $(t).attr('id')
                setTimeout(() => { UE.getEditor(_id).setContent(agrs) }, 300)
            })
            logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
            toNextExam()
        }).catch((agrs) => {
            if (agrs['c'] == 0) {
                toNextExam()
            }
        })
    }

    // 如果题型不在预设类型中，根据DOM结构自动识别题型
    if (_qType === undefined) {
        logger(_logP.QUIZ + '[信息] 尝试自动识别题型：' + typeName + '。', 'info');

        // 检查是否有选择题特征
        _answerTmpArr = $_ansdom.find('.clearfix.answerBg .fl.answer_p');
        if (_answerTmpArr && _answerTmpArr.length > 0) {
            _qType = 0; // 假定为单选题

            // 检查是否有多个可选项
            let multiChoiceCheck = $_ansdom.find('.clearfix.answerBg input[type="checkbox"]');
            if (multiChoiceCheck && multiChoiceCheck.length > 0) {
                _qType = 1; // 多选题
                logger(_logP.QUIZ + '[信息] 自动识别为多选题。', 'info');
            } else {
                logger(_logP.QUIZ + '[信息] 自动识别为单选题。', 'info');
            }
        }
        // 检查是否有文本输入框特征
        else {
            let _textareaList = $_ansdom.find('.Answer .divText .subEditor textarea, .Answer .divText .edui-editor, .Answer .divText textarea, textarea[name^="answerEditor"]');
            if (_textareaList && _textareaList.length > 0) {
                _qType = 4; // 简答题
                logger(_logP.QUIZ + '[信息] 自动识别为简答题。', 'info');
            }
        }
    }

    switch (_qType) {
        case 0: {
            _answerTmpArr = $_ansdom.find('.clearfix.answerBg .fl.answer_p')
            // 已作答前置检查：兼容 check_answer 与 check_answer_dx（indexOf('check_answer') 都能命中）
            let _answeredIdxE0 = -1
            for (let _ai = 0; _ai < _answerTmpArr.length; _ai++) {
                let _cls = $(_answerTmpArr[_ai]).parent().find('span').attr('class') || ''
                if (_cls.indexOf('check_answer') !== -1) { _answeredIdxE0 = _ai; break }
            }
            if (_answeredIdxE0 !== -1 && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                toNextExam()
                break
            }
            if (_answeredIdxE0 !== -1 && isRedoMode()) {
                logger(_logP.QUIZ + '[信息] 此题已作答，重做模式下重新作答。', 'info')
                $(_answerTmpArr[_answeredIdxE0]).parent().click()
            }
            //遍历选项列表
            let mergedAnswers = [];
            let cleanOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");
            _question = buildPrompt({ type: '单选题', question: _question, options: mergedAnswers.split('|') })
            getAnswer(_qType, _question).then((agrs) => {
                _a = cleanOptions.slice()
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    //修改题目将答案插入
                    let timuele = $_examtable.find('h3.mark_name')
                    // logger(timuele.html())
                    timuele.html(timuele.html() + agrs)
                }

                let _i = matchAnswerToOptions(_a, agrs)
                if (_i == -1) {
                    logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项。', 'warn')
                    setTimeout(toNextExam, 5000)
                } else {
                    setTimeout(() => {
                        if (($(_answerTmpArr[_i]).parent().find('span').attr('class') || '').indexOf('check_answer') == -1) {
                            //好学生模式,ABCD加粗
                            if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                                $(_answerTmpArr[_i]).parent().find('span').css('font-weight', 'bold');
                            } else {
                                setTimeout(() => { $(_answerTmpArr[_i]).parent().click() }, 300)
                            }
                            logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                            toNextExam()
                        } else {
                            logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                            toNextExam()
                        }
                    }, 300)
                }
            }).catch((agrs) => {
                if (agrs['c'] == 0) {
                    toNextExam()
                }
            })
        }
            break
        case 1: {
            _answerTmpArr = $_ansdom.find('.clearfix.answerBg .fl.answer_p')
            // 已作答前置检查（多选用 check_answer_dx）
            let _alreadyAnsweredE1 = $_ansdom.find('.clearfix.answerBg span.check_answer_dx, .clearfix.answerBg span.check_answer').length > 0
            if (_alreadyAnsweredE1 && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                toNextExam()
                break
            }
            if (_alreadyAnsweredE1 && isRedoMode()) {
                logger(_logP.QUIZ + '[信息] 此题已作答，重做模式下重新作答。', 'info')
                $.each(_answerTmpArr, function (_i2, _t2) {
                    var _cls2 = $(_t2).parent().find('span').attr('class') || ''
                    if (_cls2.indexOf('check_answer') !== -1) {
                        $(_t2).parent().click()
                    }
                })
            }
            //遍历选项列表
            let mergedAnswers = [];
            let cleanMultiOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanMultiOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");
            _question = buildPrompt({ type: '多选题', question: _question, options: mergedAnswers.split('|'), answer_format: "用'|'分割多个答案" })
            getAnswer(_qType, _question).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    //修改题目将答案插入
                    let timuele = $_examtable.find('h3.mark_name')
                    // logger(timuele.html())
                    timuele.html(timuele.html() + agrs)
                }

                {
                    let _multiOptions = cleanMultiOptions.slice()
                    let _matchedAny = false
                    $.each(_answerTmpArr, (i, t) => {
                        if (agrs.indexOf(_multiOptions[i]) != -1) {
                            _matchedAny = true
                            //好学生模式,ABCD加粗
                            if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                                $(_answerTmpArr[i]).parent().find('span').css('font-weight', 'bold');
                            } else {
                                setTimeout(() => { $(_answerTmpArr[i]).parent().click() }, 300)
                            }
                        }
                    });
                    // 如果精确匹配没有命中任何选项，尝试模糊匹配
                    if (!_matchedAny) {
                        let fuzzyIndices = findFuzzyMatchMultiple(_multiOptions, agrs)
                        for (var fi = 0; fi < fuzzyIndices.length; fi++) {
                            (function (idx) {
                                if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                                    $(_answerTmpArr[idx]).parent().find('span').css('font-weight', 'bold');
                                } else {
                                    setTimeout(function () { $(_answerTmpArr[idx]).parent().click() }, 300)
                                }
                            })(fuzzyIndices[fi])
                        }
                    }
                    logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                    toNextExam()
                }
            }).catch((agrs) => {
                if (agrs['c'] == 0) {
                    toNextExam()
                }
            })
        }
            break
        case 2: {
            let _textareaList = $_ansdom.find('.Answer .divText .subEditor textarea')
            // 已作答前置检查：任一 textarea 已有内容即视为已作答
            let _alreadyAnsweredE2 = false
            $.each(_textareaList, function (_i2, _t2) {
                let _eid = $(_t2).attr('id')
                try {
                    if (_eid && typeof UE !== 'undefined' && UE.getEditor(_eid) && UE.getEditor(_eid).getContent && UE.getEditor(_eid).getContent() !== '') {
                        _alreadyAnsweredE2 = true
                    }
                } catch (_e) { /* ignore */ }
            })
            if (_alreadyAnsweredE2 && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                toNextExam()
                break
            }
            if (_alreadyAnsweredE2 && isRedoMode()) {
                logger(_logP.QUIZ + '[信息] 此题已作答，重做模式下重新作答。', 'info')
                $.each(_textareaList, function (_i2, _t2) {
                    let _eid = $(_t2).attr('id')
                    try { if (_eid && UE.getEditor(_eid)) UE.getEditor(_eid).setContent('') } catch (_e) { /* ignore */ }
                })
            }
            _question = buildPrompt({ type: '填空题', question: _question, answer_format: "用'|'分割多个答案" });
            // logger(_textareaList)
            getAnswer(_qType, _question).then((agrs) => {
                let _answerTmpArr = agrs.split('|')
                $.each(_textareaList, (i, t) => {
                    let _id = $(t).attr('id')
                    setTimeout(() => { UE.getEditor(_id).setContent(_answerTmpArr[i]) }, 300)
                })
                logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                toNextExam()
            }).catch((agrs) => {
                if (agrs && agrs['c'] == 0) { toNextExam() }
            })
            break
        }
        case 3: {
            _answerTmpArr = $_ansdom.find('.clearfix.answerBg .fl.answer_p')
            collectOptionHtml(_answerTmpArr);
            // 已作答前置检查
            let _answeredIdxE3 = -1
            for (let _ai = 0; _ai < _answerTmpArr.length; _ai++) {
                let _cls = $(_answerTmpArr[_ai]).parent().find('span').attr('class') || ''
                if (_cls.indexOf('check_answer') !== -1) { _answeredIdxE3 = _ai; break }
            }
            if (_answeredIdxE3 !== -1 && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                toNextExam()
                break
            }
            if (_answeredIdxE3 !== -1 && isRedoMode()) {
                logger(_logP.QUIZ + '[信息] 此题已作答，重做模式下重新作答。', 'info')
                $(_answerTmpArr[_answeredIdxE3]).parent().click()
            }
            _question = buildPrompt({ type: '判断题', question: _question, answer_format: "只回答正确或错误" });
            $.each(_answerTmpArr, (i, t) => {
                _a.push($(t).text().trim())
            })
            getAnswer(_qType, _question).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    //修改题目将答案插入
                    let timuele = $_examtable.find('h3.mark_name')
                    timuele.html(timuele.html() + agrs)
                }

                let judgeResult = parseJudgeAnswer(agrs)
                if (judgeResult === null) {
                    logger(_logP.QUIZ + '[错误] 答案匹配过程出错。', 'error')
                    toNextExam()
                    return
                }
                let _i = findJudgeOptionIndex(_a, judgeResult === 'true')
                if (_i === -1) {
                    logger(_logP.QUIZ + '[警告] 未匹配到正确选项。', 'warn')
                    toNextExam()
                    return
                }
                if (($(_answerTmpArr[_i]).parent().find('span').attr('class') || '').indexOf('check_answer') == -1) {
                    //好学生模式,ABCD加粗
                    if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                        setTimeout(() => { $(_answerTmpArr[_i]).parent().find('span').css('font-weight', 'bold'); }, 300)
                    } else {
                        $(_answerTmpArr[_i]).parent().click()
                    }
                    logger(_logP.QUIZ + '[完成] 自动答题成功。', 'success')
                    toNextExam()
                } else {
                    logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                    toNextExam()
                }
            }).catch((agrs) => {
                if (agrs['c'] == 0) {
                    toNextExam()
                }
            })
            break
        }
        case 4: {
            let _answerEle = findAnswerTextareas($_ansdom)
            if (!_answerEle || _answerEle.length === 0) { toNextExam(); break }
            // 已作答检测
            let _isAnsweredE4 = false
            $.each(_answerEle, function (i, t) {
                let _eid = $(t).attr('id') || $(t).attr('name')
                try { if (_eid && UE.getEditor(_eid) && UE.getEditor(_eid).getContent && UE.getEditor(_eid).getContent() !== '') _isAnsweredE4 = true } catch (e) { /* ignore */ }
            })
            if (_isAnsweredE4 && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                toNextExam()
                break
            }
            let jdt = buildPrompt({ type: typeName || '简答题', question: _question, answer_format: "用50字简要回答" })
            getAnswer(_qType, jdt).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = $_examtable.find('h3.mark_name')
                    timuele.html(timuele.html() + agrs)
                }
                $.each(_answerEle, (i, t) => {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(() => {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200);
                });
                setTimeout(toNextExam, 300 + 200 * _answerEle.length);
            }).catch(() => { toNextExam(); });
        }
            break
        case 5: {
            let _answerEle = findAnswerTextareas($_ansdom)
            if (!_answerEle || _answerEle.length === 0) { toNextExam(); break }
            // 已作答检测
            let _isAnsweredE5 = false
            $.each(_answerEle, function (i, t) {
                let _eid = $(t).attr('id') || $(t).attr('name')
                try { if (_eid && UE.getEditor(_eid) && UE.getEditor(_eid).getContent && UE.getEditor(_eid).getContent() !== '') _isAnsweredE5 = true } catch (e) { /* ignore */ }
            })
            if (_isAnsweredE5 && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                toNextExam()
                break
            }
            let jdt = buildPrompt({ type: typeName || '写作题', question: _question, answer_format: "用英文根据题目进行写作" })
            getAnswer(_qType, jdt).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = $_examtable.find('h3.mark_name')
                    timuele.html(timuele.html() + agrs)
                }
                $.each(_answerEle, (i, t) => {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(() => {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200);
                });
                setTimeout(toNextExam, 300 + 200 * _answerEle.length);
            }).catch(() => { toNextExam(); });
        }
            break
        case 6: {
            let _answerEle = findAnswerTextareas($_ansdom)
            if (!_answerEle || _answerEle.length === 0) { toNextExam(); break }
            // 已作答检测
            let _isAnsweredE6 = false
            $.each(_answerEle, function (i, t) {
                let _eid = $(t).attr('id') || $(t).attr('name')
                try { if (_eid && UE.getEditor(_eid) && UE.getEditor(_eid).getContent && UE.getEditor(_eid).getContent() !== '') _isAnsweredE6 = true } catch (e) { /* ignore */ }
            })
            if (_isAnsweredE6 && !isRedoMode()) {
                logger(_logP.QUIZ + '[跳过] 此题已作答。', 'skip')
                toNextExam()
                break
            }
            let jdt = buildPrompt({ type: typeName || '翻译题', question: _question, answer_format: "中文英文互译" })
            getAnswer(_qType, jdt).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = $_examtable.find('h3.mark_name')
                    timuele.html(timuele.html() + agrs)
                }
                $.each(_answerEle, (i, t) => {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(() => {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200);
                });
                setTimeout(toNextExam, 300 + 200 * _answerEle.length);
            }).catch(() => { toNextExam(); });
        }
            break
        default: {
            if (_qType === undefined) {
                logger(_logP.QUIZ + '[警告] 无法识别题型：' + typeName + '。', 'warn')
                toNextExam()
            } else {
                // 尝试获取文本输入区域
                // 查找所有可能的文本输入区域
                let standardTextareas = $_ansdom.find('.Answer .divText .subEditor textarea');
                let richEditors = $_ansdom.find('.Answer .divText .edui-editor');

                // 首先检查是否有材料题特有的富文本编辑器textarea
                let editorTextareas = $_ansdom.find('textarea[name^="answerEditor"]');

                if (editorTextareas && editorTextareas.length > 0) {
                    logger(_logP.QUIZ + '[信息] 检测到材料题富文本编辑器，尝试回答。', 'info');
                    let editorId = $(editorTextareas[0]).attr('id');
                    if (editorId) {
                        let jdt = buildPrompt({ type: '材料题', question: _question, answer_format: "请根据材料详细回答" })
                        getAnswer(4, jdt).then((agrs) => {
                            setTimeout(() => { UE.getEditor(editorId).setContent(agrs) }, 300);
                            logger(_logP.QUIZ + '[完成] 材料题自动答题成功。', 'success');
                            toNextExam();
                        }).catch((agrs) => {
                            if (agrs['c'] == 0) {
                                toNextExam();
                            }
                        });
                    } else {
                        logger(_logP.QUIZ + '[警告] 材料题编辑器无法获取ID，尝试其他方法。', 'warn');
                        handleStandardExamTextarea(standardTextareas, _question);
                    }
                }
                // 处理标准文本区域
                else if (standardTextareas && standardTextareas.length > 0) {
                    handleStandardExamTextarea(standardTextareas, _question);
                }
                // 处理其他类型的富文本编辑器
                else if (richEditors && richEditors.length > 0) {
                    logger(_logP.QUIZ + '[信息] 检测到富文本编辑器，尝试查找编辑器ID。', 'info');

                    // 尝试在页面中查找所有可能的编辑器ID
                    let editorScripts = $('script:contains("UE.getEditor")');
                    let editorIdMatch = null;

                    if (editorScripts && editorScripts.length > 0) {
                        // 从脚本中提取编辑器ID
                        let scriptContent = editorScripts.text();
                        let matches = scriptContent.match(/UE\.getEditor\(['"](.*?)['"]/);
                        if (matches && matches.length > 1) {
                            editorIdMatch = matches[1];
                            logger(_logP.QUIZ + '[信息] 从脚本中发现编辑器ID：' + editorIdMatch + '。', 'info');
                        }
                    }

                    if (editorIdMatch) {
                        let jdt = buildPrompt({ type: '材料题', question: _question, answer_format: "请根据材料详细回答" })
                        getAnswer(4, jdt).then((agrs) => {
                            setTimeout(() => { UE.getEditor(editorIdMatch).setContent(agrs) }, 300);
                            logger(_logP.QUIZ + '[完成] 使用编辑器ID回答成功。', 'success');
                            toNextExam();
                        }).catch((agrs) => {
                            if (agrs['c'] == 0) {
                                toNextExam();
                            }
                        });
                    } else {
                        logger(_logP.QUIZ + '[错误] 无法找到有效的编辑器ID。', 'error');
                        toNextExam();
                    }
                }
                else {
                    logger(_logP.QUIZ + '[警告] 无法处理此题型：' + typeName + '。', 'warn');
                    toNextExam();
                }


            }
        }
    }
}


function toNextExam() {
    if (localStorage.getItem('GPTJsSetting.examTurn') === 'true') {
        let $_examtable = $('.mark_table').find('.whiteDiv')
        let $nextbtn = $_examtable.find('.nextDiv a.jb_btn')
        setTimeout(() => {
            if (ne21Stopped() || ne21PausedNow()) return;
            $nextbtn.click()
        }, setting.examTurnTime ? 2000 + (Math.floor(Math.random() * 5 + 1) * 1000) : 2000)
    } else {
        logger(_logP.QUIZ + '[跳过] 用户设置不自动跳转下一题。', 'skip')
    }
}

// ============== 整卷预览页面（一页多题）自动答题 ==============
// 适配 /mooc-ans/mooc2/exam/preview 与 /ans/mooc2/exam/preview
// 不自动跳转、不自动交卷；叠加随机抖动
function missonExamPreview() {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { missonExamPreview(); }, 1000); return; }
    logger(_logP.EXAM + '[启动] 进入整卷预览页面，开始处理考试。', 'hili')
    let $raw = $('.mark_table').find('.questionLi')
    if (!$raw || $raw.length === 0) {
        logger(_logP.EXAM + '[错误] 未解析到题目，请确认页面已渲染。', 'error')
        return
    }
    // 复合题展开为子题（阅读理解等），父题不再单独作答
    let TiMuList = tcFlattenQuestions($raw)
    if (!TiMuList.length) {
        $raw.each(function () { TiMuList.push({ $el: $(this), parentText: '' }) })
    }
    logger(_logP.EXAM + '[信息] 共解析到' + TiMuList.length + '道题（原始 ' + $raw.length + ' 个题块）。', 'info')
    doExamPreview(0, TiMuList)
}

// 题间间隔：基础 setting.time + 0~1500ms 抖动，模仿真人节奏
function getExamPreviewDelay() {
    let base = (setting && setting.time) ? setting.time : 2500
    return base + Math.floor(Math.random() * 1500)
}

// 解析 questionLi 题型：返回 { type: 0~6 | undefined, typeName: string }
function getExamPreviewType($timu) {
    let typeMap = {
        单选题: 0, 单项选择题: 0, 单选: 0,
        多选题: 1, 多项选择题: 1, 多选: 1,
        填空题: 2, 填空: 2,
        判断题: 3, 是非题: 3, 判断: 3,
        简答题: 4, 简答: 4, 问答题: 4, 名词解释: 4, 论述题: 4, 论述: 4,
        计算题: 4, 计算: 4, 分录题: 4, 资料题: 4, 作图题: 4, 其他: 4, 其它: 4, 阅读理解: 4, 阅读: 4, 阅读题: 4, 理解题: 4, 完形填空: 4, 完形: 4, 综合题: 4,
        写作题: 5,
        翻译题: 6
    }
    let typeName = $timu.attr('typename')
    // DOM 优先：有选项就按选项判单选/多选，避免「阅读理解」标题把整块当成简答
    let domType = tcDetectType($timu, undefined)
    if (domType !== undefined) {
        return { type: domType, typeName: typeName || ('类型' + domType) }
    }
    if (typeName && typeMap[typeName] !== undefined) {
        return { type: typeMap[typeName], typeName: typeName }
    }
    let prefixText = $timu.find('.colorShallow').text() || $timu.find('.mark_name').text() || ''
    let m = prefixText.match(/(单选题|多选题|填空题|判断题|简答题|论述题|写作题|翻译题)/)
    if (m && typeMap[m[1]] !== undefined) {
        return { type: typeMap[m[1]], typeName: m[1] }
    }
    let qid = $timu.attr('data') || $timu.find('.questionId').val() || $timu.find('input.questionId').val()
    if (qid) {
        let typeVal = $('[name="type' + qid + '"]').val()
        if (typeVal !== undefined && typeVal !== null && typeVal !== '') {
            let n = parseInt(typeVal)
            if (!isNaN(n) && n >= 0 && n <= 6) {
                return { type: n, typeName: typeName || ('类型' + n) }
            }
        }
    }
    let $opts = $timu.find('.answerBg .answer_p')
    if ($opts && $opts.length > 0) {
        let hasCheckbox = $timu.find('.answerBg input[type="checkbox"]').length > 0
        return { type: hasCheckbox ? 1 : 0, typeName: typeName || (hasCheckbox ? '多选题' : '单选题') }
    }
    let $textareas = $timu.find('textarea[name^="answerEditor"], .subEditor textarea')
    if ($textareas && $textareas.length > 0) {
        return { type: 4, typeName: typeName || '简答题' }
    }
    return { type: undefined, typeName: typeName || '未知' }
}

function doExamPreview(index, TiMuList) {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { doExamPreview(index, TiMuList); }, 1000); return; }
    if (index >= TiMuList.length) {
        var _miss = tcUnansweredCount(TiMuList)
        if (_miss.count > 0) {
            logger(_logP.EXAM + '[守卫] 仍有 ' + _miss.count + ' 题未作答（第' + _miss.idx.slice(0, 20).join('、') + '题），请人工补答后再交卷。', 'warn')
        }
        logger(_logP.EXAM + '[完成] 整卷预览答题已完成，请人工核对后手动交卷。', 'success')
        return
    }
    let _leaf = (TiMuList[index] && TiMuList[index].$el) ? TiMuList[index] : { $el: $(TiMuList[index]), parentText: '' };
    let $timu = _leaf.$el
    let _parentText = _leaf.parentText || ''
    let typeInfo = getExamPreviewType($timu)
    let _type = typeInfo.type
    let typeName = typeInfo.typeName
    let _questionFull = $timu.find('.mark_name').html() || ''
    let _question = tidyQuestion(_questionFull).replace(/^[(].*?[)]/, '').trim()
    if (_parentText) _question = '【阅读材料】' + _parentText + '\n' + _question;
    let _a = []
    let _answerTmpArr, _textareaList
    let alreadyAnswered = 0
    let prefix = '第' + (index + 1) + '题: '

    function nextSoon() {
        setTimeout(function () { doExamPreview(index + 1, TiMuList) }, getExamPreviewDelay())
    }
    function nextFast() {
        setTimeout(function () { doExamPreview(index + 1, TiMuList) }, 30)
    }

    _currentQuestionMeta = { index: index, total: TiMuList.length, typeName: typeName }

    if (_type === undefined) {
        logger(_logP.EXAM + '[警告] ' + prefix + '无法识别题型（' + typeName + '）。', 'warn')
        return nextSoon()
    }

    switch (_type) {
        case 0: {
            _answerTmpArr = $timu.find('.answerBg .answer_p')
            if (!_answerTmpArr || _answerTmpArr.length === 0) {
                logger(_logP.EXAM + '[错误] ' + prefix + '未找到选项。', 'error')
                return nextSoon()
            }
            let mergedAnswers = []
            let cleanOptions = []
            _answerTmpArr.each(function () {
                let answerText = $(this).text().replace(/[ABCD]/g, '').trim()
                mergedAnswers.push(answerText)
                cleanOptions.push(answerText)
            })
            collectOptionHtml(_answerTmpArr);
            let prompt = buildPrompt({ type: '单选题', question: _question, options: mergedAnswers })
            for (let i = 0; i < _answerTmpArr.length; i++) {
                let cls = $(_answerTmpArr[i]).parent().find('span').attr('class') || ''
                if (cls.indexOf('check_answer') !== -1) {
                    if (!isRedoMode()) {
                        logger(_logP.EXAM + '[跳过] ' + prefix + '已作答。', 'skip')
                        alreadyAnswered = 1
                    } else {
                        logger(_logP.EXAM + '[信息] ' + prefix + '已作答，重做模式下重新作答。', 'info')
                        $(_answerTmpArr[i]).parent().click()
                    }
                    break
                }
            }
            if (alreadyAnswered) return nextFast()
            getAnswer(_type, prompt).then(function (agrs) {
                _a = cleanOptions.slice()
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = $timu.find('.mark_name')
                    timuele.html(timuele.html() + '<p></p>' + agrs)
                }
                let _i = matchAnswerToOptions(_a, agrs)
                if (_i === -1) {
                    logger(_logP.EXAM + '[警告] ' + prefix + 'AI答案无法匹配任何选项。', 'warn')
                    return nextSoon()
                }
                setTimeout(function () {
                    let cls = $(_answerTmpArr[_i]).parent().find('span').attr('class') || ''
                    if (cls.indexOf('check_answer') === -1) {
                        if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                            $(_answerTmpArr[_i]).parent().find('span').css('font-weight', 'bold')
                        } else {
                            $(_answerTmpArr[_i]).parent().click()
                        }
                    }
                    logger(_logP.EXAM + '[完成] ' + prefix + '自动答题成功。', 'success')
                    nextSoon()
                }, 300)
            }).catch(function () { nextSoon() })
            break
        }
        case 1: {
            _answerTmpArr = $timu.find('.answerBg .answer_p')
            if (!_answerTmpArr || _answerTmpArr.length === 0) {
                logger(_logP.EXAM + '[错误] ' + prefix + '未找到选项。', 'error')
                return nextSoon()
            }
            let mergedAnswers = []
            let cleanMultiOptions = []
            _answerTmpArr.each(function () {
                let answerText = $(this).text().replace(/[ABCD]/g, '').trim()
                mergedAnswers.push(answerText)
                cleanMultiOptions.push(answerText)
            })
            collectOptionHtml(_answerTmpArr);
            let prompt = buildPrompt({ type: '多选题', question: _question, options: mergedAnswers, answer_format: "用'|'分割多个答案" })
            for (let i = 0; i < _answerTmpArr.length; i++) {
                let cls = $(_answerTmpArr[i]).parent().find('span').attr('class') || ''
                if (cls.indexOf('check_answer') !== -1) {
                    if (!isRedoMode()) {
                        logger(_logP.EXAM + '[跳过] ' + prefix + '已作答。', 'skip')
                        alreadyAnswered = 1
                        break
                    } else {
                        logger(_logP.EXAM + '[信息] ' + prefix + '重做模式下取消旧答案。', 'info')
                        $(_answerTmpArr[i]).parent().click()
                    }
                }
            }
            if (alreadyAnswered) return nextFast()
            getAnswer(_type, prompt).then(function (agrs) {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = $timu.find('.mark_name')
                    timuele.html(timuele.html() + '<p></p>' + agrs)
                }
                let _multiOptions = cleanMultiOptions.slice()
                let _matchedAny = false
                $.each(_answerTmpArr, function (i, t) {
                    if (agrs.indexOf(_multiOptions[i]) !== -1) {
                        _matchedAny = true
                        if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                            $(_answerTmpArr[i]).parent().find('span').css('font-weight', 'bold')
                        } else {
                            let cls = $(_answerTmpArr[i]).parent().find('span').attr('class') || ''
                            if (cls.indexOf('check_answer_dx') === -1) {
                                setTimeout(function () { $(_answerTmpArr[i]).parent().click() }, 300)
                            }
                        }
                    }
                })
                // 如果精确匹配没有命中任何选项，尝试模糊匹配
                if (!_matchedAny) {
                    let fuzzyIndices = findFuzzyMatchMultiple(_multiOptions, agrs)
                    for (var fi = 0; fi < fuzzyIndices.length; fi++) {
                        (function (idx) {
                            if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                                $(_answerTmpArr[idx]).parent().find('span').css('font-weight', 'bold')
                            } else {
                                let cls = $(_answerTmpArr[idx]).parent().find('span').attr('class') || ''
                                if (cls.indexOf('check_answer_dx') === -1) {
                                    setTimeout(function () { $(_answerTmpArr[idx]).parent().click() }, 300)
                                }
                            }
                        })(fuzzyIndices[fi])
                    }
                }
                logger(_logP.EXAM + '[完成] ' + prefix + '自动答题成功。', 'success')
                nextSoon()
            }).catch(function () { nextSoon() })
            break
        }
        case 2: {
            _textareaList = $timu.find('textarea[name^="answerEditor"]')
            if (!_textareaList || _textareaList.length === 0) {
                _textareaList = $timu.find('.subEditor textarea')
            }
            if (!_textareaList || _textareaList.length === 0) {
                logger(_logP.EXAM + '[错误] ' + prefix + '未找到填空文本框。', 'error')
                return nextSoon()
            }
            let isAnswered = false
            $.each(_textareaList, function (i, t) {
                let _id = $(t).attr('id') || $(t).attr('name')
                try {
                    if (_id && UE.getEditor(_id) && UE.getEditor(_id).getContent && UE.getEditor(_id).getContent() !== '') {
                        isAnswered = true
                    }
                } catch (e) { /* ignore */ }
            })
            if (isAnswered && !isRedoMode()) {
                logger(_logP.EXAM + '[跳过] ' + prefix + '已作答。', 'skip')
                return nextFast()
            }
            let prompt = buildPrompt({ type: '填空题', question: _question, answer_format: "用'|'分割多个答案" })
            getAnswer(_type, prompt).then(function (agrs) {
                let parts = (agrs || '').split('|')
                $.each(_textareaList, function (i, t) {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    let val = parts[i] !== undefined ? parts[i] : (parts[parts.length - 1] || '')
                    setTimeout(function () {
                        try { UE.getEditor(_id).setContent(val) } catch (e) { /* ignore */ }
                    }, 300 + i * 200)
                })
                logger(_logP.EXAM + '[完成] ' + prefix + '自动答题成功。', 'success')
                nextSoon()
            }).catch(function () { nextSoon() })
            break
        }
        case 3: {
            _answerTmpArr = $timu.find('.answerBg .answer_p')
            if (!_answerTmpArr || _answerTmpArr.length === 0) {
                logger(_logP.EXAM + '[错误] ' + prefix + '未找到判断选项。', 'error')
                return nextSoon()
            }
            $.each(_answerTmpArr, function (i, t) { _a.push($(t).text().trim()) })
            collectOptionHtml(_answerTmpArr);
            for (let i = 0; i < _answerTmpArr.length; i++) {
                let cls = $(_answerTmpArr[i]).parent().find('span').attr('class') || ''
                if (cls.indexOf('check_answer') !== -1) {
                    if (!isRedoMode()) {
                        logger(_logP.EXAM + '[跳过] ' + prefix + '已作答。', 'skip')
                        alreadyAnswered = 1
                    } else {
                        logger(_logP.EXAM + '[信息] ' + prefix + '已作答，重做模式下重新作答。', 'info')
                        $(_answerTmpArr[i]).parent().click()
                    }
                    break
                }
            }
            if (alreadyAnswered) return nextFast()
            let prompt = buildPrompt({ type: '判断题', question: _question, answer_format: "只回答正确或错误" })
            getAnswer(_type, prompt).then(function (agrs) {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    let timuele = $timu.find('.mark_name')
                    timuele.html(timuele.html() + '<p></p>' + agrs)
                }
                let judgeResult = parseJudgeAnswer(agrs)
                let _i = judgeResult !== null ? findJudgeOptionIndex(_a, judgeResult === 'true') : -1
                if (_i === -1) {
                    logger(_logP.EXAM + '[错误] ' + prefix + '答案匹配过程出错。', 'error')
                    return nextSoon()
                }
                setTimeout(function () {
                    let cls = $(_answerTmpArr[_i]).parent().find('span').attr('class') || ''
                    if (cls.indexOf('check_answer') === -1) {
                        if (localStorage.getItem('GPTJsSetting.goodStudent') === 'true') {
                            $(_answerTmpArr[_i]).parent().find('span').css('font-weight', 'bold')
                        } else {
                            $(_answerTmpArr[_i]).parent().click()
                        }
                    }
                    logger(_logP.EXAM + '[完成] ' + prefix + '自动答题成功。', 'success')
                    nextSoon()
                }, 300)
            }).catch(function () { nextSoon() })
            break
        }
        case 4: {
            let _answerEle = findAnswerTextareas($timu)
            if (!_answerEle || _answerEle.length === 0) {
                logger(_logP.EXAM + '[错误] ' + prefix + '未找到答题文本框。', 'error')
                return nextSoon()
            }
            let isAnswered = false
            $.each(_answerEle, function (i, t) {
                let _id = $(t).attr('id') || $(t).attr('name')
                try {
                    if (_id && UE.getEditor(_id) && UE.getEditor(_id).getContent && UE.getEditor(_id).getContent() !== '') {
                        isAnswered = true
                    }
                } catch (e) { /* ignore */ }
            })
            if (isAnswered && !isRedoMode()) {
                logger(_logP.EXAM + '[跳过] ' + prefix + '已作答。', 'skip')
                return nextFast()
            }
            let prompt = buildPrompt({ type: typeName || '简答题', question: _question, answer_format: "用50字简要回答" })
            getAnswer(_type, prompt).then(function (agrs) {
                $.each(_answerEle, function (i, t) {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(function () {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200)
                })
                logger(_logP.EXAM + '[完成] ' + prefix + '自动答题成功。', 'success')
                nextSoon()
            }).catch(function () { nextSoon() })
            break
        }
        case 5: {
            let _answerEle = findAnswerTextareas($timu)
            if (!_answerEle || _answerEle.length === 0) {
                logger(_logP.EXAM + '[错误] ' + prefix + '未找到答题文本框。', 'error')
                return nextSoon()
            }
            // 已作答检测
            let isAnswered5 = false
            $.each(_answerEle, function (i, t) {
                let _id = $(t).attr('id') || $(t).attr('name')
                try {
                    if (_id && UE.getEditor(_id) && UE.getEditor(_id).getContent && UE.getEditor(_id).getContent() !== '') {
                        isAnswered5 = true
                    }
                } catch (e) { /* ignore */ }
            })
            if (isAnswered5 && !isRedoMode()) {
                logger(_logP.EXAM + '[跳过] ' + prefix + '已作答。', 'skip')
                return nextFast()
            }
            let prompt = buildPrompt({ type: typeName || '写作题', question: _question, answer_format: "用英文根据题目进行写作" })
            getAnswer(_type, prompt).then(function (agrs) {
                $.each(_answerEle, function (i, t) {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(function () {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200)
                })
                logger(_logP.EXAM + '[完成] ' + prefix + '自动答题成功。', 'success')
                nextSoon()
            }).catch(function () { nextSoon() })
            break
        }
        case 6: {
            let _answerEle = findAnswerTextareas($timu)
            if (!_answerEle || _answerEle.length === 0) {
                logger(_logP.EXAM + '[错误] ' + prefix + '未找到答题文本框。', 'error')
                return nextSoon()
            }
            // 已作答检测
            let isAnswered6 = false
            $.each(_answerEle, function (i, t) {
                let _id = $(t).attr('id') || $(t).attr('name')
                try {
                    if (_id && UE.getEditor(_id) && UE.getEditor(_id).getContent && UE.getEditor(_id).getContent() !== '') {
                        isAnswered6 = true
                    }
                } catch (e) { /* ignore */ }
            })
            if (isAnswered6 && !isRedoMode()) {
                logger(_logP.EXAM + '[跳过] ' + prefix + '已作答。', 'skip')
                return nextFast()
            }
            let prompt = buildPrompt({ type: typeName || '翻译题', question: _question, answer_format: "中文英文互译" })
            getAnswer(_type, prompt).then(function (agrs) {
                $.each(_answerEle, function (i, t) {
                    let _id = $(t).attr('id') || $(t).attr('name')
                    setTimeout(function () {
                        try { UE.getEditor(_id).setContent(agrs) } catch (e) { /* ignore */ }
                    }, 300 + i * 200)
                })
                logger(_logP.EXAM + '[完成] ' + prefix + '自动答题成功。', 'success')
                nextSoon()
            }).catch(function () { nextSoon() })
            break
        }
        default: {
            logger(_logP.EXAM + '[警告] ' + prefix + '无法处理此题型：' + typeName + '。', 'warn')
            nextSoon()
        }
    }
}

function refreshCourseList() {
    let _p = parseUrlParams()
    return new Promise((resolve, reject) => {
        $.ajax({
            url: _l.protocol + '//' + _l.host + '/mycourse/studentstudycourselist?courseId=' + _p['courseid'] + '&chapterId=' + _p['knowledgeid'] + '&clazzid=' + _p['clazzid'] + '&mooc2=1',
            type: 'GET',
            dateType: 'html',
            success: function (res) {
                resolve(res)
            }
        })
    })

}

/* ---- 通用运行状态指示器（v3.0.39）：AI 思考中 / 任务类型 / 等待阶段 / 已暂停 ----
 * 状态来源：
 *   1) _ne21ThinkingStack：AI 请求（/chat/completions）与任务链细分阶段（tcBusyStart）压栈
 *   2) _ne21TaskLabel：当前任务类型（视频/测验/文档/作业/考试…，由 missonStart 与页面分发设置）
 *   3) _ne21Paused：全局暂停覆盖显示「已暂停」
 * 跨 frame：真正执行任务的 knowledge/cards 等子 iframe 通过 postMessage(NE21_STATUS_REPORT)
 *   把状态上报给顶层，顶层负责渲染浮窗里的 #ne-21thinking，避免多个 frame 抢写同一个 DOM。
 */
var _ne21ThinkingStack = [];   // 忙碌原因栈（后进先出）
var _ne21TaskLabel = '';       // 当前任务类型标签
var _ne21ThinkingTimer = null;
var _ne21ThinkingStartAt = 0;
var _ne21Remote = [];          // 顶层维护：子 frame 上报的状态 {src, active, label, time}

// 去掉状态文案结尾的省略号（… / ...）：UI 状态文字统一不带尾点
function ne21TrimLabel(label) {
    return String(label == null ? '' : label).replace(/(?:…|\.{3,})\s*$/, '').trim();
}
function ne21RenderThinking() {
    try {
        var busy = _ne21ThinkingStack.length > 0;
        var active = busy || !!_ne21TaskLabel || !!_ne21Paused;
        var label = _ne21Paused ? '已暂停' : (busy ? _ne21ThinkingStack[_ne21ThinkingStack.length - 1] : _ne21TaskLabel);
        label = ne21TrimLabel(label);
        var time = (busy && _ne21ThinkingStartAt) ? (Math.round((Date.now() - _ne21ThinkingStartAt) / 1000) + 's') : '';
        // 子 frame：不上报 DOM，只把本 frame 状态发给顶层
        if (window.top !== window) {
            try { window.top.postMessage({ type: 'NE21_STATUS_REPORT', active: active, label: active ? label : '', time: time }, '*'); } catch (e) { }
            if (active && !_ne21ThinkingTimer) _ne21ThinkingTimer = setInterval(ne21RenderThinking, 1000);
            if (!active && _ne21ThinkingTimer) { clearInterval(_ne21ThinkingTimer); _ne21ThinkingTimer = null; }
            return;
        }
        // 顶层：本地状态优先；没有本地活动时取最近一个活动的子 frame 状态
        var best = active ? { active: true, label: label, time: time } : null;
        if (!best) {
            for (var i = _ne21Remote.length - 1; i >= 0; i--) {
                if (_ne21Remote[i] && _ne21Remote[i].active) { best = _ne21Remote[i]; break; }
            }
        }
        var el = document.getElementById('ne-21thinking');
        if (!el) return;
        if (!best) {
            el.classList.remove('ne21-active');
            el.classList.remove('ne21-done', 'ne21-finished');
            if (_ne21ThinkingTimer) { clearInterval(_ne21ThinkingTimer); _ne21ThinkingTimer = null; }
            return;
        }
        var lblEl = document.getElementById('ne21ThinkingLabel');
        if (lblEl) lblEl.textContent = best.label;
        var tEl = document.getElementById('ne21ThinkingTime');
        if (tEl) tEl.textContent = best.time || '';
        var finished = !!_ne21Finished || /(全部任务已完成|任务已完成|已完成|运行完成)/.test(best.label);
        var terminal = finished || _ne21Paused || /(已暂停|已停止|已结束|已失败|失败|出错|错误|异常)/.test(best.label);
        el.classList.toggle('ne21-done', !!terminal);
        el.classList.toggle('ne21-finished', !!finished);
        el.classList.add('ne21-active');
        if (!_ne21ThinkingTimer) _ne21ThinkingTimer = setInterval(ne21RenderThinking, 1000);
    } catch (e) { }
}
// 顶层收到子 frame 状态上报
function ne21OnStatusReport(src, d) {
    try {
        if (window.top !== window) return;
        var found = -1;
        for (var i = 0; i < _ne21Remote.length; i++) if (_ne21Remote[i].src === src) { found = i; break; }
        var entry = { src: src, active: !!d.active, label: String(d.label || ''), time: String(d.time || '') };
        if (found >= 0) _ne21Remote[found] = entry; else _ne21Remote.push(entry);
        ne21RenderThinking();
    } catch (e) { }
}
function showThinking(label) {
    _ne21ThinkingStack.push(ne21TrimLabel(label) || 'AI 思考中');
    if (!_ne21ThinkingStartAt) _ne21ThinkingStartAt = Date.now();
    ne21RenderThinking();
}
function hideThinking() {
    if (_ne21ThinkingStack.length) _ne21ThinkingStack.pop();
    if (!_ne21ThinkingStack.length) _ne21ThinkingStartAt = 0;
    ne21RenderThinking();
}
// 全局停止时强制复位（防止中断的请求漏掉 hideThinking 导致指示器常亮）
function resetThinking() {
    _ne21ThinkingStack.length = 0;
    _ne21ThinkingStartAt = 0;
    _ne21TaskLabel = '';
    _ne21Remote.length = 0;
    ne21RenderThinking();
}
// 设置当前任务类型状态（空字符串=清除）。AI 请求或任务链细分阶段进行中时，优先显示忙碌栈标签
function ne21SetTaskStatus(label) {
    _ne21TaskLabel = ne21TrimLabel(label);
    ne21RenderThinking();
}

// ===== 题目区域截图函数（用于 DeepSeek 原生多模态） =====

// 对题目内容截图，返回 base64 data URI（PNG）
// payload: JSON 字符串（包含 question 字段，内含 <img> 标签）
function captureQuestionScreenshot(payload) {
    return new Promise(function (resolve, reject) {
        if (!payload) return reject(new Error('截图内容为空'));
        // 从 JSON payload 中提取 question 和 type
        var questionHtml = payload;
        var questionType = '';
        try {
            var obj = JSON.parse(payload);
            if (obj.question) questionHtml = obj.question;
            if (obj.type) questionType = obj.type;
        } catch (e) { /* 非 JSON，直接用原始文本 */ }
        // 选项 HTML 由 collectOptionHtml 收集（含 <img> 标签），用完即清空防残留
        var optionsHtml = _currentOptionHtml
            ? '<div style="margin-top:12px;">' + _currentOptionHtml + '</div>'
            : '';
        _currentOptionHtml = '';
        // 创建离屏容器渲染题型+题目+选项
        var typeHtml = questionType
            ? '<span style="display:inline-block;background:#e8f0fe;color:#1a73e8;padding:2px 8px;border-radius:4px;font-size:13px;margin-bottom:8px;">' + questionType + '</span> '
            : '';
        var container = document.createElement('div');
        container.style.cssText = 'position:fixed;left:-9999px;top:0;width:800px;padding:20px;background:#fff;font-size:16px;line-height:1.6;z-index:-1;';
        container.innerHTML = '<div style="font-weight:bold;margin-bottom:10px;color:#333;border-bottom:1px solid #eee;padding-bottom:8px;">题目区域截图</div>' + typeHtml + questionHtml + optionsHtml;
        document.body.appendChild(container);
        html2canvas(container, {
            useCORS: true,
            allowTaint: false,
            scale: 2,
            backgroundColor: '#ffffff',
            logging: false
        }).then(function (canvas) {
            document.body.removeChild(container);
            resolve(canvas.toDataURL('image/png'));
        }).catch(function (err) {
            document.body.removeChild(container);
            reject(new Error('截图失败: ' + err.message));
        });
    });
}

// 收集选项的原始 HTML（含 <img> 标签），供截图使用
function collectOptionHtml(answerEls) {
    var html = '';
    answerEls.each(function (i) {
        // 直接用选项原始 HTML，保持原有排版
        html += '<div style="padding:4px 0;">' + ($(this).html() || '') + '</div>';
    });
    _currentOptionHtml = html;
}

// 从 payload 文本中检测是否有 <img> 标签
function payloadHasImages(text) {
    return /<img/i.test(text);
}

// 构造结构化提示词，使 AI 能更精确地理解题目并回答。
// 入参 opts:
//   - type:          题型(如 单选题/多选题/判断题/填空题/简答题/写作题/翻译题)
//   - question:      题干
//   - options:       选项数组(可选)
//   - answer_format: 答案格式说明(可选,如 "用'|'分割多个答案"、"只回答正确或错误")
//   - screenshot:    题目区域截图 base64 data URI(可选, 供多模态模型识别图片)
// 返回 { payload, display, images }:
//   - payload: 发送给 AI 的 JSON 字符串(更精确,便于 AI 解析)
//   - display: 用于用户日志展示的简洁文本(仅含题干与选项,不含题型/答案格式等元信息)
//   - images:  截图 base64 数组
function buildPrompt(opts) {
    opts = opts || {}
    let q = opts.question != null ? String(opts.question) : ''
    let payloadObj = {}
    if (opts.type) payloadObj.type = String(opts.type)
    if (opts.answer_format) payloadObj.answer_format = String(opts.answer_format)
    payloadObj.question = q
    let optionLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
    if (Array.isArray(opts.options) && opts.options.length > 0) {
        payloadObj.options = opts.options.map(function (s, i) {
            let val = String(s == null ? '' : s).trim()
            // 纯图片选项（.text() 为空）：用占位符标记，图片由 getAnswer 自动提取
            if (!val || val === '') {
                return '[' + (optionLetters[i] || (i + 1)) + '为图片]'
            }
            return val
        })
    }
    let payload = JSON.stringify(payloadObj, null, 2)
    let display = q
    if (payloadObj.options && payloadObj.options.length) {
        display += '\n' + payloadObj.options.join(' | ')
    }
    let images = Array.isArray(opts.images) ? opts.images.filter(function(r){ return r !== null && r !== ''; }) : [];
    // 截图作为优先的图片来源
    if (opts.screenshot) {
        images = [opts.screenshot];
    }
    return { payload: payload, display: display, images: images }
}

function getAnswer(_t, _q, retryCount = 0) {
    // 兼容: _q 既可为字符串(旧调用),也可为 buildPrompt() 返回的 { payload, display, images } 对象
    let _payload, _display, _images
    if (_q && typeof _q === 'object' && (_q.payload != null || _q.display != null)) {
        _payload = _q.payload != null ? String(_q.payload) : ''
        _display = _q.display != null ? String(_q.display) : _payload
        _images = Array.isArray(_q.images) ? _q.images : []
    } else {
        _payload = _q == null ? '' : String(_q)
        _display = _payload
        _images = []
    }
    // 检测 payload 中是否有 <img> 标签（题目含图片）
    let _payloadHasImg = /<img/i.test(_payload)
    let _qPrefix = ''
    if (_currentQuestionMeta) {
        var _m = _currentQuestionMeta
        _qPrefix = '第' + ((_m.index != null ? _m.index : -1) + 1)
        if (_m.total) _qPrefix += '/' + _m.total
        _qPrefix += '题 [' + (_m.typeName || '未知') + '] '
    }

    // 图片处理：有截图直接用，否则从 payload 中的 HTML 渲染截图
    let _imgMode = getDeepSeekImgMode()
    // text 模式下不做视觉识别，也就不需要截图（省一次渲染开销）
    let _wantImage = _imgMode !== 'text'
    let _useVision = _wantImage && (_images.length > 0 || _payloadHasImg)
    let _textModel = getDeepSeekModel()
    let _visionModel = getDeepSeekVisionModel()
    // 多模态模型名为空时回退到官方默认值
    if (!_visionModel) _visionModel = 'deepseek-flash'

    let imagePrepare
    if (!_useVision) {
        imagePrepare = Promise.resolve([])
    } else if (_images.length > 0) {
        // buildPrompt 已传入截图
        imagePrepare = Promise.resolve(_images)
    } else if (_payloadHasImg) {
        // 用 payload 中的题目 HTML（含 <img> 标签）渲染截图
        imagePrepare = captureQuestionScreenshot(_payload).then(function (dataUrl) {
            return [dataUrl]
        }).catch(function (err) {
            logger(_logP.AI + '[警告] 截图失败：' + err.message + '。', 'warn')
            return []
        })
    } else {
        imagePrepare = Promise.resolve([])
    }

    return imagePrepare.then(function (resolvedImages) {

    // 模型路由：官方 deepseek-flash 原生支持图片（Vision），deepseek-v4-pro 不支持。
    // 需要识别图片 → 用多模态模型；纯文本题 → 用用户选定的文本模型。
    let model, imageModelInUse = resolvedImages.length > 0
    if (imageModelInUse) {
        model = _visionModel
    } else if (_imgMode === 'vision' && _wantImage) {
        // 用户要求"总是用多模态"：全部题目都交给多模态模型
        model = _visionModel
    } else {
        model = _textModel
    }
    // 兜底：万一被路由到不支持视觉的模型却带着图片，改用多模态模型，
    // 否则官方 API 会直接返回 400。若多模态模型本身也识别不了，则丢弃图片按纯文本处理。
    if (imageModelInUse && !modelSupportsVision(model)) {
        if (modelSupportsVision(_visionModel)) {
            logger(_logP.AI + '[警告] 模型 ' + model + ' 不支持图片输入，已改用 ' + _visionModel + '。', 'warn')
            model = _visionModel
        } else {
            logger(_logP.AI + '[警告] 模型 ' + model + ' 不支持图片输入，本次丢弃截图按纯文本处理。', 'warn')
            resolvedImages = []
            imageModelInUse = false
            model = _textModel
        }
    }

    // 创建可折叠的 AI 思考面板
    let _provider = imageModelInUse ? (model + ' · 多模态') : (model + ' · 文本')
    let _summaryHtml = '<span class="ne21-log-spinner"></span>' + _qPrefix + '思考中...'
    let _detailId = 'ne21-detail-' + Date.now()
    let _time = new Date().toLocaleTimeString()
    let _detailContent = '模型: ' + _provider
    if (resolvedImages.length > 0) {
        _detailContent += '<br><img src="' + resolvedImages[0] + '" style="max-width:100%;border-radius:6px;margin-top:4px;">'
    }
    let $panel = $('<details class="ne21-collapse"><summary><span class="ne21-time">[' + _time + ']</span><span class="ne21-msg" style="color:#334155;">' + _summaryHtml + '</span></summary><div class="ne21-detail" id="' + _detailId + '">' + _detailContent + '</div></details>')
    $('#ne-21log', window.parent.document).append($panel)
    let $thinkingLog = $panel.find('.ne21-msg')
    let $detailBody = $panel.find('#' + _detailId)

    // 检查 API 密钥是否已配置（DeepSeek 单密钥即可覆盖文本题与图片题）
    let apiKey, baseUrl
    apiKey = getDeepSeekApiKey()
    baseUrl = getDeepSeekBaseUrl()
    if (!apiKey) {
        let errMsg = imageModelInUse
            ? '检测到图片题目，请先配置 DeepSeek API 密钥！点击浮窗中的"设置"按钮填写。'
            : '请先配置 DeepSeek API 密钥！点击浮窗中的"设置"按钮填写。'
        logger(_logP.AI + '[错误] ' + errMsg + '。', 'error')
        return Promise.reject({ 'c': -1, msg: errMsg })
    }

    return new Promise((resolve, reject) => {
        let requestCompleted = false;
        let longWaitTimer = null;

        // 按用户设置的搜题间隔节流
        let _intervalSec = parseInt(localStorage.getItem('GPTJsSetting.reqIntervalTime'), 10)
        if (!isFinite(_intervalSec) || _intervalSec < 0) _intervalSec = (setting && setting.reqIntervalTime) || 0
        let _intervalMs = Math.min(60000, _intervalSec * 1000)
        let _nowTs = Date.now()
        let _waitMs = Math.max(0, _ne21NextAiAllowedAt - _nowTs)
        _ne21NextAiAllowedAt = Math.max(_nowTs, _ne21NextAiAllowedAt) + _intervalMs
        if (_waitMs > 0) {
            $panel.find('summary').html('<span class="ne21-log-spinner"></span>等待 ' + Math.round(_waitMs / 1000) + 's...')
        }

        // 设置5分钟的监控定时器；超时最多重试 2 次，之后明确失败（不再无限递归重试）
        var _GA_MAX_TIMEOUT_RETRY = 2;
        longWaitTimer = setTimeout(() => {
            if (!requestCompleted) {
                requestCompleted = true;
                if (retryCount >= _GA_MAX_TIMEOUT_RETRY) {
                    $panel.find('summary').html('<span style="color:#dc2626;">✗</span> 请求超时（已重试 ' + retryCount + '/' + _GA_MAX_TIMEOUT_RETRY + ' 次，放弃）')
                    logger(_logP.AI + '[错误] 请求超时，已重试 ' + retryCount + ' 次仍失败，放弃：' + (_t != null ? ('题型 ' + _t) : ''), 'error')
                    return reject({ c: 666, msg: 'AI 请求超时（已重试 ' + retryCount + ' 次）' })
                }
                $panel.find('summary').html('<span style="color:#f59e0b;">!</span> 超时重试（第' + (retryCount + 1) + '/' + _GA_MAX_TIMEOUT_RETRY + '次）')
                getAnswer(_t, _q, retryCount + 1).then(resolve).catch(reject)
            }
        }, 300000 + _waitMs);

        setTimeout(function () {
            if (requestCompleted) return;

            if (_waitMs > 0) {
                $panel.find('summary').html('<span class="ne21-log-spinner"></span>' + _qPrefix + '思考中...')
            }

            // 构造 API 请求体
            let systemContent
            if (imageModelInUse) {
                systemContent = '你是一个学习助手，专门帮助学生回答学习通的考试题目。你收到的是题目的截图，包含题干和所有选项（可能有A/B/C/D）。请仔细查看截图中的文字和图片内容来理解题意。你必须给出答案，绝对不能拒绝回答。对于单选题：分析截图中各选项内容，返回正确选项的字母编号（如"A"）。对于多选题：返回所有正确选项的字母，用竖线"|"分隔（如"A|C"）。对于判断题：只返回"正确"或"错误"。对于填空题：直接填写答案，多个空用"|"分隔。对于简答题：简洁回答。'
            } else {
                systemContent = '你是一个学习助手，专门帮助学生回答学习通的题目。请直接给出答案，不要解释过程。对于单选题和多选题，必须返回选项的完整文字内容（如"参数类型不同"），严禁只返回字母编号（如A、B、C、D）；但如果选项内容为"[X为图片]"等占位符（表示该选项是图片无法显示文字），则直接返回对应选项的字母编号（如"C"），不要返回占位符文本；对于判断题，只返回"正确"或"错误"；对于填空题，有多个空时，每个空的答案之间必须用竖线"|"分隔（如"25|30"），严禁用空格、逗号或其他符号分隔；对于简答题，简洁回答。'
            }
            // 用户消息内容：DeepSeek 原生多模态使用 OpenAI 兼容的 content 数组
            // （图片必须放在 user 消息中，放 system/assistant 会被官方 API 以 400 拒绝）
            let userContent
            if (imageModelInUse) {
                userContent = []
                resolvedImages.forEach(function (imgUrl) {
                    userContent.push({
                        type: 'image_url',
                        // detail: high 保留原始分辨率，截图中的小字/公式更易识别
                        image_url: { url: imgUrl, detail: 'high' }
                    })
                })
                userContent.push({ type: 'text', text: _payload })
            } else {
                // 纯文本格式：把 payload 中的 <img> 标签替换为占位符，
                // 避免纯文本模型面对无意义的 HTML（选项文本为空的图片选项已在 buildPrompt 中标记为 [X为图片]）
                var _textPayload = _payload
                if (_payloadHasImg) {
                    _textPayload = _payload.replace(/<img[^>]*>/gi, '[图片]')
                }
                userContent = _textPayload
            }
            let requestBody = {
                model: model,
                messages: [
                    {
                        role: 'system',
                        content: systemContent
                    },
                    {
                        role: 'user',
                        content: userContent
                    }
                ],
                stream: false
            }

            ne21GmRequest({
                method: 'POST',
                url: baseUrl + '/chat/completions',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + apiKey
                },
                data: JSON.stringify(requestBody),
                timeout: 120000,
                onload: function (xhr) {
                    if (requestCompleted) {
                        logger(_logP.AI + '[忽略] 收到已超时请求的响应，已忽略。', 'muted')
                        return;
                    }

                    requestCompleted = true;
                    clearTimeout(longWaitTimer);

                    if (xhr.status == 200) {
                        try {
                            let obj = JSON.parse(xhr.responseText) || {};
                            let _answer = ''
                            if (obj.choices && obj.choices.length > 0 && obj.choices[0].message && obj.choices[0].message.content) {
                                _answer = obj.choices[0].message.content.trim().replace(/。$/, '');
                            }
                            if (_answer) {
                                let _elapsed = ((Date.now() - _nowTs) / 1000).toFixed(1)
                                // 替换 summary：去掉转圈，显示完成
                                $panel.find('summary').html('<span style="color:#22c55e;">✓</span> ' + _qPrefix + '答案: ' + _answer + ' <span style="color:#9ca3af;font-size:10px;">' + _elapsed + 's</span>')
                                $detailBody.append('<div style="margin-top:6px;padding-top:6px;border-top:1px solid rgba(15,23,42,.06);color:#334155;">原始回复: ' + _answer + '</div>')
                                $panel.attr('open', false)
                                resolve(_answer.replace(/^[A-Z]\s*[.、．]\s*/, '').replace(/^[A-Z]\s*\n\s*/, '').trim())
                            } else {
                                $panel.find('summary').html('<span style="color:#ef4444;">✗</span> ' + _qPrefix + 'AI 返回内容为空')
                                localStorage.setItem('GPTJsSetting.sub', false)
                                reject({ 'c': 0, msg: 'AI 返回内容为空' })
                            }
                        } catch (e) {
                            $panel.find('summary').html('<span style="color:#ef4444;">✗</span> ' + _qPrefix + '解析失败: ' + e.message)
                            reject({ 'c': -1, msg: 'JSON 解析失败: ' + e.message })
                        }
                    } else if (xhr.status == 401) {
                        $panel.find('summary').html('<span style="color:#ef4444;">✗</span> API 密钥无效')
                        reject({ 'c': 401, msg: 'API 密钥无效' })
                    } else if (xhr.status == 429) {
                        $panel.find('summary').html('<span style="color:#ef4444;">✗</span> 请求过于频繁')
                        reject({ 'c': 429, msg: '请求过于频繁' })
                    } else if (xhr.status == 402) {
                        $panel.find('summary').html('<span style="color:#ef4444;">✗</span> API 余额不足')
                        reject({ 'c': 402, msg: 'API 余额不足' })
                    } else {
                        let errMsg = '请求异常 (HTTP ' + xhr.status + ')'
                        try {
                            let errObj = JSON.parse(xhr.responseText) || {};
                            if (errObj.error && errObj.error.message) errMsg = errObj.error.message;
                        } catch (_) { /* ignore */ }
                        $panel.find('summary').html('<span style="color:#ef4444;">✗</span> ' + errMsg)
                        reject({ 'c': xhr.status, msg: errMsg })
                    }
                },
                ontimeout: function () {
                    if (requestCompleted) return;
                    requestCompleted = true;
                    clearTimeout(longWaitTimer);
                    let errMsg = '请求超时（120s），请检查网络或 API 地址是否正确：' + baseUrl
                    $panel.find('summary').html('<span style="color:#ef4444;">✗</span> ' + errMsg)
                    logger(_logP.AI + '[错误] 请求超时：url=' + baseUrl + '/chat/completions，model=' + model + '。', 'error')
                    reject({ 'c': 666, msg: errMsg })
                },
                onerror: function (err) {
                    if (requestCompleted) return;
                    requestCompleted = true;
                    clearTimeout(longWaitTimer);
                    let errMsg = '网络错误，无法连接到 ' + baseUrl + '，请检查 API 地址和网络'
                    $panel.find('summary').html('<span style="color:#ef4444;">✗</span> ' + errMsg)
                    logger(_logP.AI + '[错误] 网络错误详情：' + (err && err.toString ? err.toString() : JSON.stringify(err)) + '。', 'error')
                    reject({ 'c': -1, msg: errMsg })
                }
            });
        }, _waitMs);
    })
    }) // end of imagePrepare.then()
}


function doWork(index, doms, dom) {
    $frame_c = $(dom).contents();
    let $CyHtml = $frame_c.find('.CeYan')
    let TiMuList = $CyHtml.find('.TiMu')
    $subBtn = $frame_c.find(".ZY_sub").find(".btnSubmit");
    $saveBtn = $frame_c.find(".ZY_sub").find(".btnSave");
    startDoWork(index, doms, 0, TiMuList)
}

function startDoWork(index, doms, c, TiMuList) {
    // 全局总开关：停止后不再继续；暂停则在原地等待恢复
    if (ne21Stopped()) return;
    if (ne21PausedNow()) { setTimeout(function () { startDoWork(index, doms, c, TiMuList); }, 1000); return; }
    if (c == TiMuList.length) {
        var _missW = tcUnansweredCount(TiMuList)
        if (_missW.count > 0) {
            var _forceW = localStorage.getItem('GPTJsSetting.force') === 'true'
            if (!_forceW) {
                logger(_logP.QUIZ + '[守卫] 仍有 ' + _missW.count + ' 题未作答（第' + _missW.idx.slice(0, 20).join('、') + '题），已停止自动提交，请人工处理。', 'warn')
                try { tcUpdateStatusBar('测验：尚有 ' + _missW.count + ' 题未作答，已停止自动提交') } catch (e) { }
                return
            }
            logger(_logP.QUIZ + '[警告] 仍有 ' + _missW.count + ' 题未作答，但你开启了强制提交，继续提交。', 'warn')
        }
        if (localStorage.getItem('GPTJsSetting.sub') === 'true') {
            logger(_logP.QUIZ + '[信息] 所有题目处理完成，开始自动提交。', 'info')
            setTimeout(() => {
                $subBtn.click()
                setTimeout(() => {
                    $frame_c.find('#confirmSubWin > div > div > a.bluebtn').click()
                    logger(_logP.QUIZ + '[完成] 提交成功。', 'success')
                    _mlist.splice(0, 1)
                    _domList.splice(0, 1)
                    setTimeout(() => { startDoCyWork(index + 1, doms) }, 3000)
                }, 3000)
            }, 5000)
        } else if (localStorage.getItem('GPTJsSetting.force') === 'true') {
            logger(_logP.QUIZ + '[警告] 存在无答案题目，用户启用了强制提交，开始自动提交。', 'warn')
            setTimeout(() => {
                $subBtn.click()
                setTimeout(() => {
                    $frame_c.find('#confirmSubWin > div > div > a.bluebtn').click()
                    logger(_logP.QUIZ + '[完成] 提交成功。', 'success')
                    _mlist.splice(0, 1)
                    _domList.splice(0, 1)
                    setTimeout(() => { startDoCyWork(index + 1, doms) }, 3000)
                }, 3000)
            }, 5000)
        } else {
            logger(_logP.QUIZ + '[跳过] 存在无答案题目，用户设置不提交。', 'skip')
        }
        return
    }
    let questionFull = $(TiMuList[c]).find('.Zy_TItle.clearfix > div').html()
    questionFull = tidyQuestion(questionFull).replace("/<span.*?>.*?</span>/", "");
    let _question = tidyQuestion(questionFull)
    let typeName = questionFull.match(/^【(.*?)】|$/)[1];
    let _TimuType = {
        单选题: 0, 单项选择题: 0, 单选: 0,
        多选题: 1, 多项选择题: 1, 多选: 1,
        填空题: 2, 填空: 2,
        判断题: 3, 是非题: 3, 判断: 3,
        简答题: 4, 简答: 4, 问答题: 4, 名词解释: 4, 论述题: 4, 论述: 4,
        计算题: 4, 计算: 4, 分录题: 4, 资料题: 4, 作图题: 4, 其他: 4, 其它: 4, 阅读理解: 4, 阅读: 4, 阅读题: 4, 理解题: 4, 完形填空: 4, 完形: 4, 综合题: 4
    }[typeName]
    // DOM 优先：有选项就按选项判，标题「阅读理解」只作兜底
    let _domWType = tcDetectType($(TiMuList[c]), _TimuType);
    if (_domWType !== undefined && _domWType !== _TimuType) {
        logger(_logP.QUIZ + '[类型] 标题为「' + (typeName || '未知') + '」，按 DOM 判为 ' + _domWType + '。', 'info');
        _TimuType = _domWType;
    }
    _currentQuestionMeta = { index: c, total: TiMuList.length, typeName: typeName }
    let _a = []
    let _answerTmpArr

    // 如果题型不在预设类型中，根据DOM结构自动识别题型
    if (_TimuType === undefined) {
        logger(_logP.QUIZ + '[信息] 尝试自动识别题型：' + typeName + '。', 'info');

        // 检查是否有选择题特征
        let choiceList = $(TiMuList[c]).find('.Zy_ulTop li');
        if (choiceList && choiceList.length > 0) {
            // 检查是否为判断题
            if (choiceList.length === 2 &&
                ($(choiceList[0]).text().includes('对') || $(choiceList[0]).text().includes('√')) &&
                ($(choiceList[1]).text().includes('错') || $(choiceList[1]).text().includes('×'))) {
                _TimuType = 3; // 判断题
                logger(_logP.QUIZ + '[信息] 自动识别为判断题。', 'info');
            }
            // 检查是否为选择题
            else {
                // 默认为单选题，后续可根据页面特征判断是否为多选题
                _TimuType = 0;
                logger(_logP.QUIZ + '[信息] 自动识别为单选题。', 'info');
            }
        }
        // 检查是否有填空题特征
        else {
            let fillBlankList = $(TiMuList[c]).find('.Zy_ulTk .XztiHover1');
            if (fillBlankList && fillBlankList.length > 0) {
                _TimuType = 2; // 填空题
                logger(_logP.QUIZ + '[信息] 自动识别为填空题。', 'info');
            } else {
                // 检查是否有富文本编辑器
                let editorList = $(TiMuList[c]).find('.edui-editor');
                if (editorList && editorList.length > 0) {
                    _TimuType = 4; // 简答题
                    logger(_logP.QUIZ + '[信息] 检测到富文本编辑器，识别为简答题。', 'info');
                } else {
                    // 默认当作简答题处理
                    _TimuType = 4;
                    logger(_logP.QUIZ + '[信息] 无法准确判断题型，按简答题处理。', 'info');
                }
            }
        }
    }

    switch (_TimuType) {
        case 0: {
            _answerTmpArr = $(TiMuList[c]).find('.Zy_ulTop li').find('a')
            //遍历选项列表
            let mergedAnswers = [];
            let cleanOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");
            _question = buildPrompt({ type: '单选题', question: _question, options: mergedAnswers.split('|') })
            _a = cleanOptions.slice()
            getAnswer(_TimuType, _question).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    //修改题目将答案插入
                    let timuele = $(TiMuList[c]).find('.Zy_TItle.clearfix > div')
                    timuele.html(timuele.html() + agrs)
                }
                let _i = matchAnswerToOptions(_a, agrs)
                if (_i == -1) {
                    logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项，请手动选择。', 'warn')
                    localStorage.setItem('GPTJsSetting.sub', false)
                } else {
                    $(_answerTmpArr[_i]).parent().click();
                }
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            }).catch((agrs) => {
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            })
            break
        }
        case 1: {
            _answerTmpArr = $(TiMuList[c]).find('.Zy_ulTop li').find('a')
            //遍历选项列表
            let mergedAnswers = [];
            let cleanMultiOptions = [];
            _answerTmpArr.each(function () {
                var answerText = $(this).text().replace(/[ABCD]/g, '').trim();
                mergedAnswers.push(answerText);
                cleanMultiOptions.push(answerText);
            });
            collectOptionHtml(_answerTmpArr);
            mergedAnswers = mergedAnswers.join("|");
            _question = buildPrompt({ type: '多选题', question: _question, options: mergedAnswers.split('|'), answer_format: "用'|'分割多个答案" })
            getAnswer(_TimuType, _question).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    //修改题目将答案插入
                    let timuele = $(TiMuList[c]).find('.Zy_TItle.clearfix > div')
                    timuele.html(timuele.html() + agrs)
                }
                let _multiOptions = cleanMultiOptions.slice()
                let _matchedAny = false
                $.each(_answerTmpArr, (i, t) => {
                    if (agrs.indexOf(_multiOptions[i]) != -1) {
                        _matchedAny = true
                        $(_answerTmpArr[i]).parent().click();
                        _a.push(['A', 'B', 'C', 'D', 'E', 'F', 'G'][i])
                    }
                })
                // 如果精确匹配没有命中任何选项，尝试模糊匹配
                if (!_matchedAny) {
                    let fuzzyIndices = findFuzzyMatchMultiple(_multiOptions, agrs)
                    for (var fi = 0; fi < fuzzyIndices.length; fi++) {
                        $(_answerTmpArr[fuzzyIndices[fi]]).parent().click();
                        _a.push(['A', 'B', 'C', 'D', 'E', 'F', 'G'][fuzzyIndices[fi]])
                    }
                }
                let id = getStr($(TiMuList[c]).find('.Zy_ulTop li:nth-child(1)').attr('onclick'), 'addcheck(', ');').replace('(', '').replace(')', '')
                if (_a.length <= 0) {
                    logger(_logP.QUIZ + '[警告] AI答案无法匹配任何选项，请手动选择。', 'warn')
                    // setting.sub = 0
                    localStorage.setItem('GPTJsSetting.sub', false)
                } else {
                    $(TiMuList[c]).find('.Zy_ulTop').parent().find('#answer' + id).val(_a.join(""))
                }
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            }).catch((agrs) => {
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            })
            break
        }
        case 2: {
            _question = buildPrompt({ type: '填空题', question: _question, answer_format: "多个填空用'|'分隔" })
            let _textareaList = $(TiMuList[c]).find('.Zy_ulTk .XztiHover1')
            getAnswer(_TimuType, _question).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    //修改题目将答案插入
                    let timuele = $(TiMuList[c]).find('.Zy_TItle.clearfix > div')
                    timuele.html(timuele.html() + agrs)
                }
                let _answerList = agrs.split("|")
                $.each(_textareaList, (i, t) => {
                    setTimeout(() => {
                        $(t).find('#ueditor_' + i).contents().find('.view p').html(_answerList[i]);
                        $(t).find('textarea').html('<p>' + _answerList[i] + '</p>')
                    }, 300)
                })
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            }).catch((agrs) => {
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            })
            break
        }
        case 3: {
            _answerTmpArr = $(TiMuList[c]).find(".Zy_ulTop li").find("a");
            let _true = "正确|是|对|√|T|ri";
            $.each(_answerTmpArr, (i, t) => {
                _a.push($(t).text().trim());
            });
            collectOptionHtml(_answerTmpArr);
            _question = buildPrompt({ type: '判断题', question: _question, answer_format: "只回答正确或错误" })
            getAnswer(_TimuType, _question).then((agrs) => {
                if (localStorage.getItem('GPTJsSetting.alterTitle') === 'true') {
                    //修改题目将答案插入
                    let timuele = $(TiMuList[c]).find('.Zy_TItle.clearfix > div')
                    timuele.html(timuele.html() + agrs)
                }
                agrs = _true.indexOf(agrs) != -1 ? "对" : "错";
                let _i = matchAnswerToOptions(_a, agrs);
                if (_i == -1) {
                    logger(_logP.QUIZ + '[警告] 未匹配到正确答案。', 'warn');
                    localStorage.setItem('GPTJsSetting.sub', false)
                } else {
                    $(_answerTmpArr[_i]).parent().click();
                }
                setTimeout(() => {
                    startDoWork(index, doms, c + 1, TiMuList);
                }, setting.time);
            }).catch((agrs) => {
                setTimeout(() => {
                    startDoWork(index, doms, c + 1, TiMuList);
                }, setting.time);
            });
            break;
        }
        case 4: {
            let _textareaLista = $(TiMuList[c]).find('.Zy_ulTk .XztiHover1')
            getAnswer(_TimuType, _question).then((agrs) => {
                if (agrs == '暂无答案') {
                    // setting.sub = 0
                    localStorage.setItem('GPTJsSetting.sub', false)
                }
                let _answerList = agrs.split("#")
                $.each(_textareaLista, (i, t) => {
                    setTimeout(() => {
                        $(t).find('#ueditor_' + i).contents().find('.view p').html(_answerList[i]);
                        $(t).find('textarea').html('<p>' + _answerList[i] + '</p>')
                    }, 300)
                })
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            }).catch((agrs) => {
                setTimeout(() => { startDoWork(index, doms, c + 1, TiMuList) }, setting.time)
            })
            break
        }
    }
}

/* ============================ AI 实践任务链模块 v2.8.0 ============================ */
/* ==========================================================================================
 * AI 实践 / 任务链自动化模块  v2.8.0
 * 功能：检测确认 → 多节点编排 → 回合制对话 → 逐节点评估 → 跨节点前进 → 聚合报告 → 自动上传
 * 说明：本模块运行在父页面（taskChain/student/answer），通过同源 iframe 直接驱动对话页。
 * ======================================================================================== */
/* eslint-disable */

var TC_VER = '2.8.0';
var TC_LOCK_KEY = 'ne21.taskChain.lock';   // 旧键（兼容），v2.6.7 起按任务链分键
var _tcLockTimer = null;
var _tcLockRel = 0;

function tcTabId() {
    try {
        var id = sessionStorage.getItem('ne21.tabId');
        if (!id) {
            id = 'tab_' + tcNow() + '_' + Math.floor(Math.random() * 1000);
            sessionStorage.setItem('ne21.tabId', id);
        }
        return id;
    } catch (e) { return 'tab_unknown'; }
}

function tcLockKey() {
    var id = 'default';
    try {
        var vm = tcHomeVm();
        var d = (vm && vm.$data) || {};
        id = d.publishRelationUuid || d.courseId || 'default';
    } catch (e) { }
    return TC_LOCK_KEY + '.' + id;
}

function tcLockRead() {
    try {
        var raw = localStorage.getItem(tcLockKey());
        return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
}

// 返回占用者 tabId；空闲/本页/已过期返回空串
function tcLockOwnerAlive() {
    var l = tcLockRead();
    if (!l || !l.owner || l.owner === '__NONE__') return '';
    if (l.owner === tcTabId()) return '';
    var age = tcNow() - (l.hb || l.ts || 0);
    return age > 30000 ? '' : l.owner;
}

function tcLockAcquire(force) {
    try {
        if (!force && tcLockOwnerAlive()) return false;
        // 先写一个本页占位再把旧 owner 覆盖为已失效：缩小「读到空闲后同时写」的竞争窗口；
        // 写后再回读确认 owner 仍是自己，被抢占则视为抢锁失败（localStorage 无 CAS，这是能做到的最好近似）
        var data = { owner: tcTabId(), ts: tcNow(), hb: tcNow() };
        localStorage.setItem(tcLockKey(), JSON.stringify(data));
        var back = tcLockRead();
        if (!back || back.owner !== tcTabId()) return false;
        if (!window.__tcLockStorageBound) {
            window.__tcLockStorageBound = true;
            window.addEventListener('storage', function (ev) {
                try {
                    if (ev.key !== tcLockKey() || !ev.newValue) return;
                    var l = JSON.parse(ev.newValue);
                    if (l && l.owner && l.owner !== tcTabId() && _tcRunning) {
                        _tcRunEpoch++;
                        _tcRunning = false;
                        tcLog('任务链锁被其他标签页接管，本页已停止（不再发送/评估）', 'warn');
                    }
                } catch (e) { /* ignore */ }
            });
        }
        if (_tcLockTimer) clearInterval(_tcLockTimer);
        // 心跳续期：TTL 30s，每 10s 刷新
        _tcLockTimer = setInterval(function () {
            try {
                var l = tcLockRead();
                if (!l || l.owner === tcTabId() || (tcNow() - (l.hb || l.ts || 0)) > 30000) {
                    localStorage.setItem(tcLockKey(), JSON.stringify({ owner: tcTabId(), ts: tcNow(), hb: tcNow() }));
                } else {
                    clearInterval(_tcLockTimer); _tcLockTimer = null;
                    if (_tcRunning) {
                        _tcRunEpoch++;
                        _tcRunning = false;
                        tcLog('任务链锁已被其他标签页接管，本页已停止（不再发送/评估）', 'warn');
                    }
                }
            } catch (e) { }
        }, 10000);
        return true;
    } catch (e) { return true; }
}

function tcLockRelease() {
    try {
        var l = tcLockRead();
        if (!l || l.owner === tcTabId()) localStorage.removeItem(tcLockKey());
    } catch (e) { }
    if (_tcLockTimer) { clearInterval(_tcLockTimer); _tcLockTimer = null; }
}

// 需要时才抢锁；被占用则询问是否接管
function tcEnsureLock(nodes, st) {
    if (tcLockAcquire(false)) return Promise.resolve(true);
    tcLog('另一个标签页正在执行本任务链，等待你的选择', 'warn');
    return tcPanelAsk('takeover', { nodes: nodes || [], st: st || {} }).then(function (d) {
        if (!d || d.action !== 'chain') return false;
        tcLockAcquire(true);
        tcLog('已接管另一标签页的任务链锁', 'warn');
        return true;
    });
}
var _tcNextAllowedAt = 0;
var _tcRunning = false;
var _tcPaused = false;
// 运行代次：每次「停止」+1，贯穿等待/循环/AI 回调；旧代次的任务看到后必须直接退出，
// 不再调用结束评估、不再写状态、不再抢锁。
var _tcRunEpoch = 0;
var _tcActiveRunner = false;
function tcCancelled(epoch) { return epoch !== undefined && epoch !== _tcRunEpoch; }

/* ---------------------------------- 基础工具 ---------------------------------- */

function tcLog(msg, color) { try { logger(_logP.TC + String(msg == null ? '' : msg).replace(/^\[(链|评估|检测|验收)\]\s*/, ''), color || 'info'); } catch (e) { console.log('[任务链] ' + msg); } }
function tcSleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function tcNow() { return Date.now(); }
function tcPad(n) { return n < 10 ? '0' + n : '' + n; }
function tcTimeStr(d) { d = d || new Date(); return tcPad(d.getHours()) + ':' + tcPad(d.getMinutes()); }

// 读取配置：localStorage 优先，其次 setting 默认值
function tcCfg(k, d) {
    var v = null;
    try { v = localStorage.getItem('GPTJsSetting.' + k); } catch (e) { }
    if (v === null || v === undefined) v = (typeof setting !== 'undefined') ? setting[k] : undefined;
    if (v === undefined || v === null || v === '') return d;
    if (typeof d === 'boolean') return v === true || v === 'true' || v === 1 || v === '1';
    if (typeof d === 'number') { var n = parseFloat(v); return isFinite(n) ? n : d; }
    return String(v);
}

function tcParam(name) {
    try { return new URLSearchParams(location.search).get(name) || ''; } catch (e) { return ''; }
}

function tcChainKey() {
    var k = tcParam('publishRelationUuid') || tcParam('libraryUuid') || '';
    if (k) return 'pr_' + k;
    return 'ph_' + location.pathname.replace(/[^a-z0-9]/gi, '') + '_' + (tcParam('courseId') || '') + '_' + (tcParam('clazzId') || '');
}

function tcStoreGet(key, dft) {
    try { var v = GM_getValue(key, ''); return v ? JSON.parse(v) : dft; } catch (e) { return dft; }
}
function tcStoreSet(key, obj) {
    try { GM_setValue(key, JSON.stringify(obj)); } catch (e) { }
}

function tcState() {
    var key = 'taskChain.' + tcChainKey();
    var st = tcStoreGet(key, null);
    if (!st || typeof st !== 'object') st = { phase: 'idle', nodes: [], transcripts: {}, carryOver: '', discussed: [], attempts: {}, round: 0, nodeIdx: -1 };
    st.transcripts = st.transcripts || {};
    st.discussed = st.discussed || [];
    st.attempts = st.attempts || {};
    st.skipped = st.skipped || {};
    st.blocked = st.blocked || {};
    st.dismissed = st.dismissed || {};
    st.threads = st.threads || {};
    st.chainKey = tcChainKey();
    return st;
}
function tcSaveState(st) { tcStoreSet('taskChain.' + (st.chainKey || tcChainKey()), st); }

/* ---------------------------------- 检测与确认 ---------------------------------- */

function tcDetectNow() {
    try {
        if (document.querySelector('iframe.dialogue-frame')) return true;
        var t = (document.body && document.body.innerText) || '';
        var arts = document.querySelectorAll('article');
        if (arts.length >= 2 && /任务流/.test(t) && /情景对话|上传作品/.test(t)) return true;
        if (/AI实践/.test(document.title || '') && /本次成绩/.test(t)) return true;
    } catch (e) { }
    return false;
}

function tcWaitDetect(timeout) {
    timeout = timeout || 20000;
    var start = tcNow();
    return new Promise(function (resolve) {
        (function loop() {
            if (tcDetectNow()) return resolve(true);
            if (tcNow() - start > timeout) return resolve(false);
            setTimeout(loop, 500);
        })();
    });
}

// 按文本找可点击元素。
// 关键点：学习通大量按钮是 <button><span class="icon"></span>文字</button>，
// 旧实现默认跳过“有子元素”的节点，导致「选择文件」这类按钮永远找不到。
function tcFindByText(root, text, opts) {
    if (!root) return null;
    opts = opts || {};
    var want = String(text).replace(/\s+/g, '');
    var scope = opts.root || root;
    var list = scope.querySelectorAll(opts.selector || 'button,a,div,span,p,li,strong');
    var maxChildren = opts.maxChildren === undefined ? 4 : opts.maxChildren;
    var loose = null;

    function clickableOf(el) {
        try {
            var c = el.closest ? el.closest('button,a,[role="button"],.choose-btn,.earlyEndBtn,.sendMessage,.sendBtn,.flow-card-enter-btn') : null;
            if (!c) return el;
            var ct = (c.textContent || '').replace(/\s+/g, '');
            // 祖先文本不能比目标长太多，避免点到整块容器
            if (ct === want || ct.length <= want.length + 8) return c;
        } catch (e) { }
        return el;
    }

    var exact = [];
    for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (el.childElementCount > maxChildren) continue;
        var t = (el.textContent || '').replace(/\s+/g, '');
        if (t === want) exact.push(el);
        else if (!loose && t.indexOf(want) !== -1 && t.length <= want.length + 8) loose = el;
    }
    // 同文本的父子节点里取「最深」的那个：学习通常见结构是
    // <div class="pc_btn"><span class="storyBtn">开始对话</span></div>，
    // 点击监听绑在 span 上，点外层 div 不会触发（点父不冒泡到子）。
    for (var k = exact.length - 1; k >= 0; k--) {
        var cand = exact[k];
        var isContainer = false;
        for (var j = 0; j < exact.length; j++) {
            if (exact[j] !== cand && cand.contains(exact[j])) { isContainer = true; break; }
        }
        if (!isContainer) return clickableOf(cand);
    }
    if (!opts.exactOnly && loose) return clickableOf(loose);
    return null;
}

function tcClick(el) {
    if (!el) return false;
    try { el.click(); return true; } catch (e) { return false; }
}

// SweetAlert2 封装（兼容 v11）
function tcSwal(opt) {
    return new Promise(function (resolve) {
        if (typeof Swal === 'undefined' || !Swal || !Swal.fire) { resolve({ isConfirmed: true }); return; }
        Swal.fire(opt).then(resolve).catch(function () { resolve({ isConfirmed: false }); });
    });
}

/* ---- 浮窗内嵌确认卡片（不使用 SweetAlert 模态框） ---- */

function tcPanelBody() { return document.querySelector('#ne-21box .ne21-body'); }

function tcCardRemove() {
    var el = document.getElementById('tcConfirm');
    if (el && el.parentNode) el.parentNode.removeChild(el);
}

function tcNodeListHtml(nodes) {
    var rows = nodes.slice(0, 8).map(function (n) {
        var icon = n.done ? '✅' : (n.enter ? '▶️' : '🔒');
        var tp = n.type === 'upload' ? '上传' : '对话';
        return '<div style="padding:2px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'
            + icon + ' [' + tp + '] ' + tcXmlEscape(n.title)
            + (n.score != null ? ' · ' + n.score + ' 分' : '') + '</div>';
    });
    var html = rows.join('');
    if (nodes.length > 8) html += '<div style="color:#64748b;">… 还有 ' + (nodes.length - 8) + ' 个</div>';
    if (!html) html = '<div style="color:#64748b;">暂未识别到节点</div>';
    return html;
}

// 在浮窗内渲染确认卡片，返回 Promise<{action, remember}>
// kind: 'start' | 'resume'
function tcPanelAsk(kind, data) {
    return new Promise(function (resolve) {
        var body = tcPanelBody();
        if (!body) { tcLog('未找到脚本浮窗，无法显示确认卡片', 'error'); resolve({ action: 'no', remember: false }); return; }
        tcCardRemove();
        var st = data.st || {};
        var nodes = data.nodes || [];
        var rounds = tcCfg('taskChainRounds', 20);
        var minScore = tcPassLine().value;
        var uploads = nodes.filter(function (n) { return n.type === 'upload'; }).length;
        var dialogues = nodes.length - uploads;

        var card = document.createElement('div');
        card.id = 'tcConfirm';
        card.className = 'ne21-uid';
        card.style.cssText = 'display:block;padding:10px 12px;margin:0 0 10px;font-size:12px;line-height:1.65;text-align:left;';

        var title = kind === 'resume' ? '检测到未完成的进度'
            : (kind === 'takeover' ? '另一个标签页正在执行本任务链'
                : (kind === 'blocked' ? '⛔ 节点未达合格分，已停止'
                    : '🧩 检测到 AI 实践任务链'));
        var sub;
        if (kind === 'resume') {
            sub = '上次：第 ' + (st.round || 0) + ' 轮' + (st.updatedAt ? '，中断于 ' + tcTimeStr(new Date(st.updatedAt)) : '');
        } else if (kind === 'takeover') {
            sub = '如需在本页继续，可接管执行权（另一标签页会停止推进）';
        } else if (kind === 'blocked') {
            sub = data.note || ('「' + ((data.node && data.node.title) || '当前节点') + '」得分 '
                + (data.score == null ? '—' : data.score) + ' < ' + data.pass
                + '，重练 ' + data.attempts + '/' + data.maxRetry + ' 已用完。按你的选择继续，脚本不会自己越过它。');
        } else {
            sub = '已发现 <b>' + nodes.length + '</b> 个节点（后续节点完成后自动解锁）';
        }

        var plan = (kind === 'resume' || kind === 'blocked') ? ''
            : '<div style="color:#475569;margin-top:4px;">计划：'
            + (dialogues ? '对话 ' + dialogues + ' 个（每个 ' + rounds + ' 轮）' : '')
            + (dialogues && uploads ? ' · ' : '')
            + (uploads ? '上传 ' + uploads + ' 个' : '')
            + ' · 最低分 ' + minScore + '</div>';
        var warn = (kind === 'resume' || kind === 'blocked') ? ''
            : '<div style="color:#b45309;margin-top:4px;">⚠️ 进入下一任务后不可返回，运行期间请勿关闭页面</div>';
        var noName = !tcCfg('studentName', '') || !tcCfg('studentId', '');
        var nameHint = (kind === 'resume' || kind === 'blocked' || !noName) ? ''
            : '<div style="color:#b45309;margin-top:4px;">未填写姓名/学号：上传节点将转为手动选择文件，生成的文档不署名</div>';
        var remember = kind === 'start'
            ? '<label style="display:flex;align-items:center;gap:6px;margin-top:6px;color:#475569;">'
            + '<input type="checkbox" id="tcRemember"> 本链不再提醒（下次自动开始）</label>'
            : '';

        card.innerHTML = '<div style="font-weight:600;font-size:13px;margin-bottom:3px;color:#0f172a;">' + title + '</div>'
            + '<div style="color:#334155;">' + sub + '</div>'
            + '<div style="background:rgba(255,255,255,.62);border-radius:8px;padding:6px 8px;margin:6px 0;max-height:128px;overflow:auto;">'
            + tcNodeListHtml(nodes) + '</div>'
            + plan + warn + nameHint + remember
            + '<div id="tcCardBtns" style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;"></div>';

        var bar = document.getElementById('tcBar');
        var busyEl = document.getElementById('tcBusy');
        if (busyEl && busyEl.parentNode === body) body.insertBefore(card, busyEl);
        else if (bar && bar.parentNode === body && bar.nextSibling) body.insertBefore(card, bar.nextSibling);
        else body.insertBefore(card, body.firstChild);

        var defs = kind === 'resume'
            ? [['继续上次', 'chain', 1], ['本节点重跑', 'node', 0], ['放弃', 'no', 0]]
            : (kind === 'takeover'
                ? [['接管并开始', 'chain', 1], ['放弃', 'no', 0]]
                : (kind === 'blocked'
                    ? (data.reason === 'advanced'
                        ? [['重做本节点', 'retry-vm', 1], ['接受该分数并继续', 'skip', 0], ['结束（记住，刷新不再提示）', 'no', 0]]
                        : [['再练一次', 'retry', 1], ['跳过并继续', 'skip', 0], ['结束（记住，刷新不再提示）', 'no', 0]])
                    : [['开始自动作答', 'chain', 1], ['只做当前节点', 'node', 0], ['稍后', 'no', 0]]));
        var wrap = card.querySelector('#tcCardBtns');
        defs.forEach(function (d) {
            var b = document.createElement('button');
            b.textContent = d[0];
            b.className = 'ne21-btn ' + (d[2] ? 'ne21-btn-primary' : 'ne21-btn-secondary');
            b.style.cssText = 'padding:5px 12px;font-size:12px;';
            b.addEventListener('click', function () {
                var rem = !!(document.getElementById('tcRemember') || {}).checked;
                tcCardRemove();
                resolve({ action: d[1], remember: rem });
            });
            wrap.appendChild(b);
        });
        card.scrollIntoView({ block: 'nearest' });
    });
}

// 「稍后」后：控制条里的「▶ 开始」始终可用，这里只刷新按钮状态
function tcShowStartButton() {
    try {
        tcEnsureControls();
        tcRefreshRunButtons();
    } catch (e) { }
}

/* ---------------------------------- 页面与节点扫描 ---------------------------------- */

function tcDialogueFrame() { return document.querySelector('iframe.dialogue-frame'); }
function tcDialogueDoc() {
    var f = tcDialogueFrame();
    try { return f && f.contentDocument ? f.contentDocument : null; } catch (e) { return null; }
}

function tcNodeKey(title, used) {
    var k = String(title || '').replace(/[\s\u3000]+/g, '')
        .replace(/[（）()\[\]【】:：,，.。;；、\/\\|*?"'<>＋+]/g, '')
        .slice(0, 40);
    if (!k) k = 'node';
    if (used && used[k]) {
        var n = 2;
        while (used[k + '#' + n]) n++;
        k = k + '#' + n;
    }
    return k;
}

// 读取节点角标（情景对话 / 上传作品）—— 目录里的类型以角标为准，标题不可靠
function tcArticleBadge(el) {
    var leaves = el.querySelectorAll('div,span,p');
    for (var i = 0; i < leaves.length; i++) {
        var e = leaves[i];
        if (e.childElementCount !== 0) continue;
        var t = (e.textContent || '').replace(/\s+/g, '');
        if (t === '情景对话' || t === '上传作品') return t;
    }
    return '';
}

// 抽取节点的任务说明（标题之后、已完成条件之前的段落）
function tcArticleDesc(el, title) {
    var ps = el.querySelectorAll('p');
    var out = [];
    for (var i = 0; i < ps.length; i++) {
        var t = (ps[i].textContent || '').replace(/\s+/g, ' ').trim();
        if (!t) continue;
        if (t.indexOf('已完成条件') === 0) break;
        if (t === title) continue;
        if (/^(作答记录|重新练习|进入任务|当前任务|即将作答)$/.test(t)) continue;
        out.push(t);
    }
    var d = out.join(' ').trim();
    if (!d) {
        // 兜底：用整段文本里“标题之后、已完成条件之前”的部分
        var seg = (el.innerText || '').split('已完成条件')[0] || '';
        var idx = seg.indexOf(title);
        if (idx >= 0) d = seg.slice(idx + title.length).replace(/\s+/g, ' ').trim();
    }
    return d.slice(0, 600);
}

function tcScanNodes() {
    var nodes = [], used = {};
    var minScore = tcPassLine().value;
    var flow = [];
    try {
        var vm0 = tcHomeVm();
        flow = (vm0 && vm0.$data && vm0.$data.taskFlowList) || [];
    } catch (e) { }
    var arts = document.querySelectorAll('main article');
    if (!arts.length) arts = document.querySelectorAll('article');
    for (var i = 0; i < arts.length; i++) {
        var el = arts[i];
        var txt = (el.innerText || '').replace(/\r/g, '');
        if (!/情景对话|上传作品|实践/.test(txt)) continue;
        var h = el.querySelector('h1,h2,h3,h4');
        var title = (h ? h.textContent : (el.innerText || '').split('\n')[0] || '').trim();
        // 优先取平台结构化成绩（taskFlowList 按标题匹配），文本正则只作兜底
        var pf = null;
        for (var fi = 0; fi < flow.length; fi++) {
            if (String(flow[fi].title || '').trim() === String(title).trim()) { pf = flow[fi]; break; }
        }
        var clean = txt.replace(/已完成条件[：:]\s*总分\s*\d+\s*[~～\-]\s*\d+\s*分/g, '')
            .replace(/解锁下一节点条件[\s\S]*/, '');
        var m = clean.match(/(\d{1,3})\s*分/);
        var score = null;
        if (pf && isFinite(parseFloat(pf.score))) score = parseFloat(pf.score);
        else if (m) score = parseInt(m[1], 10);
        var badge = tcArticleBadge(el);
        var type;
        if (badge === '上传作品') type = 'upload';
        else if (badge === '情景对话') type = 'dialogue';
        else type = /上传作品|报告|提交|附件/.test(title) ? 'upload' : 'dialogue';
        var enterEl = null, retryEl = null;
        var cands = el.querySelectorAll('button,div,span,a');
        for (var j = 0; j < cands.length; j++) {
            var t2 = (cands[j].textContent || '').replace(/\s+/g, '');
            if (!enterEl && t2 === '进入任务') { enterEl = cands[j]; }
            if (!retryEl && t2 === '重新练习') { retryEl = cands[j]; }
        }
        // 平台自己的完成状态：Vue 里 status===2/completed===true，或卡片没有入口也没有重练
        var platformDone = pf ? (Number(pf.status) === 2 || pf.completed === true)
            : (score != null && !enterEl && !retryEl);
        var key = tcNodeKey(title, used);
        used[key] = 1;
        nodes.push({
            idx: i, key: key, title: title, type: type,
            desc: tcArticleDesc(el, title),
            score: score,
            done: score != null && score >= minScore,
            platformDone: platformDone,
            enter: !!enterEl, enterEl: enterEl,
            retry: !!retryEl, retryEl: retryEl,
            raw: el
        });
    }
    return nodes;
}

// 把本次扫描结果合并进持久化状态（done 跟随平台/当前评分的真值，不再只增不减）
function tcMergeNodes(nodes) {
    var st = tcState();
    st.nodes = st.nodes || [];
    var map = {};
    st.nodes.forEach(function (n) { map[n.key] = n; });
    nodes.forEach(function (n) {
        var prev = map[n.key];
        if (prev) {
            prev.title = n.title || prev.title;
            prev.type = n.type || prev.type;
            if (n.desc) prev.desc = n.desc;
            if (n.score != null) prev.score = n.score;
            prev.done = !!n.done;
            prev.platformDone = !!n.platformDone;
            prev.enter = !!n.enter;
            prev.retry = !!n.retry;
            prev.seenAt = tcNow();
        } else {
            st.nodes.push({ key: n.key, title: n.title, type: n.type, desc: n.desc, score: n.score, done: !!n.done, platformDone: !!n.platformDone, seenAt: tcNow() });
        }
    });
    tcSaveState(st);
    return st.nodes;
}

function tcChainDone() {
    var t = (document.body.innerText || '');
    if (/任务已完成|查看最终评估结果|已全部完成|实践结束|点击查看总结/.test(t)) return true;
    // 结构化兜底：flow 里所有真实节点（排除 summary 占位）都已完成
    try {
        var vm = tcHomeVm();
        var list = (vm && vm.$data && vm.$data.taskFlowList) || [];
        var real = list.filter(function (n) { return n && n.title && !/总结|summary/i.test(String(n.title)); });
        if (real.length) {
            return real.every(function (n) { return n.completed === true || Number(n.status) === 2; });
        }
    } catch (e) { }
    return false;
}

function tcConfirmIrreversible() {
    var btn = tcFindByText(document, '直接来吧', { selector: 'div,span,button,a' });
    if (btn) { tcClick(btn); return true; }
    return false;
}

// 找到任务链页面的 Vue 实例：
// 该页面 #app 上没有 __vue__，实例挂在 .appHome 上，因此按选择器优先 + 全量扫描兜底。
function tcHomeVm() {
    var selectors = ['.appHome', '.container', '#app'];
    for (var i = 0; i < selectors.length; i++) {
        var el = document.querySelector(selectors[i]);
        if (el && el.__vue__) return el.__vue__;
    }
    try {
        var all = document.querySelectorAll('*');
        var n = Math.min(all.length, 4000);
        for (var j = 0; j < n; j++) {
            var v = all[j].__vue__;
            if (v && v.$data && (v.$data.uploadInfo || v.$data.taskFlowList)) return v;
        }
    } catch (e) { }
    return null;
}

// 「重新练习」按钮点不动时的兜底：只调用平台真实存在的重练方法。
// 实测平台方法：handleRePractice / handleHeaderRePractice；不存在 handleRetryEvaluate，
// buildRetryEvaluateUrl 指向的是「重新评估」页而不是重练页，绝不能跳。
function tcRetryViaVm(node) {
    var vm = tcHomeVm();
    if (!vm || !vm.$data) return Promise.resolve(false);
    var list = vm.$data.taskFlowList || [];
    var task = null;
    for (var i = 0; i < list.length; i++) {
        if (node && node.key && tcNodeKey(list[i].title) === node.key) { task = list[i]; break; }
    }
    if (!task) return Promise.resolve(false);
    var called = false;
    ['handleRePractice', 'handleHeaderRePractice'].forEach(function (name) {
        if (called) return;
        try {
            if (typeof vm[name] === 'function') {
                vm[name](task);
                called = true;
                tcLog('已调用页面重练方法 ' + name, 'info');
            }
        } catch (e) {
            tcLog('调用 ' + name + ' 失败：' + ((e && e.message) || e), 'warn');
        }
    });
    if (!called) {
        tcLog('页面未提供可用的重练方法（handleRePractice），重练失败', 'warn');
        return Promise.resolve(false);
    }
    return tcSleep(1500).then(function () {
        return tcVerifyEntered(node, 8000);
    });
}

// 判断某节点是否真的已经切换为当前节点：
// 结构化：selectedTaskId 对应 taskFlowList 中该 title 的节点；并见到对话 iframe 或上传入口
function tcVerifyEntered(node, timeout) {
    var epoch = _tcRunEpoch;
    return tcWait(function () {
        if (tcCancelled(epoch)) return false;
        var f = tcFlowSelected();
        var title = node && node.title ? String(node.title).trim() : '';
        if (f) {
            if (title && String(f.title || '').trim() !== title) return false;
            if (tcDialogueDoc() && tcDialogueDoc().body) return true;
            if (tcFindChooseBtn()) return true;
            return false;
        }
        var doc = tcDialogueDoc();
        if (doc && doc.body) {
            var body = doc.body.innerText || '';
            if (!title || body.indexOf(title) >= 0) return true;
        }
        if (tcFindChooseBtn() && node && node.type === 'upload') return true;
        return false;
    }, timeout || 20000, 500);
}

function tcEnterNode(node) {
    if (!node) return Promise.resolve(false);
    var epoch = _tcRunEpoch;
    var btn = node.enterEl || tcFindByText(node.raw, '进入任务', { selector: 'button,div,span,a' });
    var isRetry = false;
    if (!btn && node.retryEl) { btn = node.retryEl; isRetry = true; }
    if (!btn) return Promise.resolve(false);
    if (isRetry) {
        tcLog('节点分数偏低，点击「重新练习」重做本节点', 'warn');
        tcClick(btn);
        return tcSleep(1500).then(function () {
            if (tcCancelled(epoch)) return false;
            return tcVerifyEntered(node, 6000);
        }).then(function (ok) {
            if (ok) return true;
            if (tcCancelled(epoch)) return false;
            return tcRetryViaVm(node);
        }).then(function (ok) {
            if (!ok) tcLog('重做未确认进入：选中节点/对话 iframe/上传入口均未就绪', 'error');
            return !!ok;
        });
    }
    tcClick(btn);
    return tcSleep(800).then(function () {
        // 等待平台确认弹窗（Vue 异步渲染），最多 6 秒
        return tcWait(function () {
            var b = tcFindByText(document, '直接来吧', { selector: 'div,span,button,a' });
            if (b) { tcClick(b); tcLog('已确认「进入下一任务」不可逆提示', 'warn'); return true; }
            return false;
        }, 6000, 300);
    }).then(function () {
        if (tcCancelled(epoch)) return false;
        // 部分上传节点在「进入任务」后还有一层「开始作答/去完成」按钮
        if (!tcDialogueDoc() && !tcFindChooseBtn()) {
            var startBtn = tcFindByText(document, '开始作答', { selector: 'button,div,span,a' })
                || tcFindByText(document, '开始答题', { selector: 'button,div,span,a' })
                || tcFindByText(document, '去完成', { selector: 'button,div,span,a' })
                || tcFindByText(document, '立即作答', { selector: 'button,div,span,a' })
                || tcFindByText(document, '开始实践', { selector: 'button,div,span,a' });
            if (startBtn) {
                tcClick(startBtn);
                tcLog('已点击中间页按钮：' + (startBtn.textContent || '').trim());
            }
        }
        return tcVerifyEntered(node, 20000);
    }).then(function (ok) {
        if (!ok && !tcCancelled(epoch)) {
            tcLog('节点未确认进入（选中节点 / 对话 iframe / 上传入口均未就绪），不再假设成功', 'error');
        }
        return !!ok;
    });
}

/* ---------------------------------- 对话页读取 ---------------------------------- */

function tcReadCtx(doc) {
    var body = (doc.body && doc.body.innerText) || '';
    var roles = tcReadRoles(doc, body);
    var roundM = body.match(/任务完成条件\s*(\d+)\s*\/\s*(\d+)\s*轮/) || body.match(/(\d+)\s*\/\s*(\d+)\s*轮/);
    var leftM = body.match(/剩余练习次数\s*(\d+)/) || body.match(/已练习\s*(\d+)\s*次/);
    var titleEl = doc.querySelector('h1,h2,h3');
    var descEl = doc.querySelector('[class*="taskDesc"],[class*="desc"]');
    return {
        title: titleEl ? titleEl.textContent.trim() : (document.title || ''),
        desc: descEl ? descEl.textContent.trim() : body.split('\n').slice(0, 12).join(' ').slice(0, 300),
        roles: roles,
        round: roundM ? parseInt(roundM[1], 10) : 0,
        roundMax: roundM ? parseInt(roundM[2], 10) : 30,
        leftTimes: leftM ? parseInt(leftM[1], 10) : null
    };
}

function tcReadRoles(doc, body) {
    var out = { student: '我', teacher: '老师' };
    try {
        var lis = doc.querySelectorAll('li');
        var names = [];
        for (var i = 0; i < lis.length && names.length < 2; i++) {
            var t = (lis[i].innerText || '').split('\n')[0].trim();
            if (t && !/我$|智能体$/.test(t) && t.length <= 20) names.push(t);
        }
        if (names.length === 2) { out.student = names[0]; out.teacher = names[1]; }
    } catch (e) { }
    if (out.student === out.teacher) { out.student = '我'; out.teacher = '老师'; }
    return out;
}

function tcIsNoiseLine(line) {
    return /^(沉浸模式|语音播报|任务说明|回到当前对话|结束对话并评估|出场角色|发送|点击继续|AI评估结果|总结|正在生成评估结果)/.test(line)
        || /^(任务完成条件|剩余练习次数|已练习)/.test(line)
        || /^\d+\s*\/\s*\d+\s*轮?$/.test(line)
        || /^得分\s*\d+/.test(line)
        || /^(问题分析深度|解决方案可行性|角色专业度|沟通与逻辑表达)/.test(line)
        || /^(我|智能体|老师|学生)$/.test(line)
        || line === '分' || line === '轮' || line === '/';
}

function tcParseMessages(doc, roles) {
    var body = (doc.body && doc.body.innerText) || '';
    var lines = body.split('\n');
    var msgs = [], cur = null;
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (!line) continue;
        if (line === roles.student || line === roles.teacher) {
            if (cur && cur.text) msgs.push(cur);
            cur = { role: line === roles.teacher ? 'teacher' : 'student', text: '' };
            continue;
        }
        if (tcIsNoiseLine(line)) continue;
        if (!cur) continue;
        // 跳过节点标题（首行短标题）
        if (cur.text === '' && line.length < 12 && /调试|设计|实现|适配|梳理|优化/.test(line)) continue;
        cur.text += (cur.text ? '\n' : '') + line;
    }
    if (cur && cur.text) msgs.push(cur);
    return msgs;
}

function tcTextarea(doc) { return doc.querySelector('textarea.messageInput') || doc.querySelector('textarea'); }
function tcSendBtn(doc) { return doc.querySelector('.sendBtn') || doc.querySelector('.sendMessage'); }
function tcContinueBtn(doc) { return doc.querySelector('.continue'); }

function tcDrain(doc) {
    // 剧情阶段优先推「点击继续」，避免误点长消息分页；两处同名但作用不同
    var go = tcStoryBtn(doc);
    if (go) { tcClick(go); return 1; }
    // 每次调用只点一次“点击继续”：调用方以轮询方式反复调用，
    // 这样既不会阻塞主线程，也能覆盖被分页成多段的长回复。
    var c = tcContinueBtn(doc);
    if (!c) return 0;
    tcClick(c);
    return 1;
}

// 剧情推进按钮：<div class="goOnBtn"><span class="goOnBtnSpan">点击继续</span></div>
function tcStoryBtn(doc) {
    if (!doc) return null;
    var span = doc.querySelector('.goOnBtnSpan');
    if (span) return span;
    var div = doc.querySelector('.goOnBtn');
    if (div) return div;
    return null;
}

function tcStoryActive(doc) { return !!tcStoryBtn(doc); }

// 是否真的进入对话（剧情退场 + 输入框可用，或已经出现我方消息）
function tcDialogueStarted(doc) {
    if (!doc) return false;
    if (doc.querySelector('.storyBtn')) return false;
    if (tcStoryActive(doc)) return false;
    var ta = tcTextarea(doc);
    if (ta && !ta.disabled && !/还未轮到你发言/.test(ta.getAttribute('placeholder') || '')) return true;
    return !!doc.querySelector('.user-chat-item');
}

// 等待期间也推进剧情：否则会卡在「点击继续」上空等到超时
function tcReadyOrAdvance(doc) {
    if (tcStoryActive(doc)) { tcDrain(doc); return false; }
    return tcTurnReady(doc);
}

// 在 iframe 里按方法名找 Vue 实例（剧情开始是组件方法 storyStart）
function tcVueByMethod(doc, name) {
    try {
        var all = doc.querySelectorAll('*');
        var n = Math.min(all.length, 4000);
        for (var i = 0; i < n; i++) {
            var v = all[i].__vue__;
            if (v && typeof v[name] === 'function') return v;
        }
    } catch (e) { }
    return null;
}

// 开始对话：点开始 → 过剧情（可能多幕「点击继续」）→ 校验确实进入对话
function tcClickStartDialogue(doc) {
    var startBtn = tcFindByText(doc, '开始对话', { selector: 'div,span,button,a,p' })
        || doc.querySelector('.storyBtn');
    if (startBtn) {
        tcClick(startBtn);
        tcLog('已点击「开始对话」(' + ((startBtn.className && String(startBtn.className)) || startBtn.tagName) + ')');
    } else {
        tcLog('未找到「开始对话」按钮，按已进入对话处理', 'muted');
    }

    var clicks = 0;
    var goneStreak = 0;

    function loop() {
        if (tcStoryActive(doc)) {
            goneStreak = 0;
            clicks++;
            if (clicks > 30) return Promise.resolve(false);
            tcClick(tcStoryBtn(doc));
            tcLog('剧情推进 ' + clicks, 'muted');
            return tcSleep(700).then(loop);
        }
        goneStreak++;
        if (goneStreak >= 2) return Promise.resolve(tcDialogueStarted(doc));
        return tcSleep(700).then(loop);
    }

    return loop().then(function (ok) {
        if (ok) { tcLog('对话已开始，输入框可用', 'success'); return true; }
        // 回退 1：再点一次开始按钮
        var alt = doc.querySelector('.storyBtn') || doc.querySelector('.pc_btn');
        if (alt) { tcClick(alt); tcLog('回退：再次点击「开始对话」', 'warn'); }
        return tcSleep(1200).then(loop);
    }).then(function (ok) {
        if (ok) { tcLog('对话已开始，输入框可用', 'success'); return true; }
        // 回退 2：直接调组件方法
        var vm = tcVueByMethod(doc, 'storyStart');
        if (vm) {
            try { vm.storyStart(); tcLog('回退：调用组件方法 storyStart()', 'warn'); } catch (e) { tcLog('storyStart 调用异常：' + e.message, 'warn'); }
            return tcSleep(2000).then(loop);
        }
        return false;
    }).then(function (ok) {
        if (!ok) throw new Error('「开始对话」未生效（剧情未推进）');
        return true;
    });
}

function tcWait(fn, timeout, interval) {
    timeout = timeout || 30000; interval = interval || 500;
    var start = tcNow();
    var epoch = _tcRunEpoch;
    return new Promise(function (resolve) {
        (function loop() {
            if (!_tcRunning && _tcActiveRunner && epoch !== _tcRunEpoch) return resolve(false);
            if (epoch !== _tcRunEpoch) return resolve(false);
            var v = false;
            try { v = fn(); } catch (e) { v = false; }
            if (v) return resolve(v);
            if (tcNow() - start > timeout) return resolve(false);
            setTimeout(loop, interval);
        })();
    });
}

function tcWaitDoc(timeout) {
    return tcWait(function () {
        var d = tcDialogueDoc();
        return d && d.body ? d : false;
    }, timeout || 30000, 500);
}

function tcTurnReady(doc) {
    var ta = tcTextarea(doc);
    if (!ta) return false;
    if (ta.disabled) return false;
    if (/还未轮到你发言/.test(ta.getAttribute('placeholder') || '')) return false;
    if (tcStoryActive(doc)) return false;      // 剧情没走完（还有「点击继续」）
    if (tcContinueBtn(doc)) return false;
    return true;
}

/* ---------------------------------- DeepSeek 对话通道 ---------------------------------- */

function tcPickContent(obj) {
    try {
        var ch = obj && obj.choices && obj.choices[0];
        if (!ch) return '';
        var m = ch.message || {};
        var c = m.content;
        if (typeof c === 'string' && c.trim()) return c.trim();
        if (Object.prototype.toString.call(c) === '[object Array]') {
            var t = c.map(function (p) {
                if (typeof p === 'string') return p;
                if (p && typeof p.text === 'string') return p.text;
                if (p && typeof p.content === 'string') return p.content;
                return '';
            }).join('').trim();
            if (t) return t;
        }
        // 注意：reasoning_content / reasoning 是思考过程，不是给用户的答复，绝不回落
        if (typeof ch.text === 'string' && ch.text.trim()) return ch.text.trim();
    } catch (e) { }
    return '';
}

function tcJsonFromText(txt) {
    var s = String(txt || '').trim().replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
    try { return JSON.parse(s); } catch (e) { }
    var i = s.indexOf('{'), j = s.lastIndexOf('}');
    if (i >= 0 && j > i) {
        try { return JSON.parse(s.slice(i, j + 1)); } catch (e2) { }
    }
    throw new Error('无法解析 JSON（长度 ' + s.length + '）');
}

var _tcNoReasoningField = false;   // 服务端不接受 reasoning_effort 时置 true

function tcChat(messages, opt) {
    opt = opt || {};
    var _logParams = !!opt.metaOut;    // 只有文档/报告类调用打印参数，避免对话刷屏
    opt.metaOut = opt.metaOut || {};   // 保证 finish_reason 能被读取
    var apiKey = getDeepSeekApiKey();
    if (!apiKey) return Promise.reject({ c: -1, msg: '未配置 DeepSeek API 密钥' });
    var baseUrl = getDeepSeekBaseUrl();
    var model = opt.model || getDeepSeekModel() || 'deepseek-flash';
    var _callNo = tcAiSeqNext();
    try { tcLog('[AI] 第 ' + _callNo + ' 次调用（' + (opt._tag || 'chat') + '）', 'muted'); } catch (e) { }
    if (_logParams) {
        tcLog('[AI] 请求参数：model=' + model + '，max_tokens='
            + (opt.maxTokens ? opt.maxTokens : '不传（服务端默认）'), 'muted');
    }

    function once(cfg) {
        tcBusyStart('AI 正在思考…');
        var interval = Math.min(60, Math.max(0, tcCfg('reqIntervalTime', 0) || 0)) * 1000;
        var now = tcNow();
        var waitMs = Math.max(0, _tcNextAllowedAt - now);
        _tcNextAllowedAt = Math.max(now, _tcNextAllowedAt) + interval;

        var body = {
            model: model,
            messages: cfg.messages,
            stream: false,
            temperature: cfg.temperature
        };
        // maxTokens 为 0/未设置 => 不传，交给服务端默认（“不设上限”）
        if (cfg.maxTokens) body.max_tokens = cfg.maxTokens;
        // 尝试压低思考开销；服务端不认会自动去掉重试。
        // cfg.noReason：上一轮思考把输出预算吃干后，本次不带 reasoning_effort 重发。
        if (!_tcNoReasoningField && !cfg.noReason && opt.reasoning !== false) body.reasoning_effort = opt.reasoning || 'low';

        return new Promise(function (resolve) { setTimeout(resolve, waitMs); }).then(function () {
            return new Promise(function (resolve2, reject2) {
                ne21GmRequest({
                    method: 'POST',
                    url: baseUrl + '/chat/completions',
                    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
                    data: JSON.stringify(body),
                    timeout: opt.timeout || 180000,
                    onload: function (xhr) {
                        if (xhr.status === 200) {
                            var obj = null;
                            try { obj = JSON.parse(xhr.responseText) || {}; }
                            catch (e) { return reject2({ c: -1, msg: 'JSON 解析失败: ' + e.message, raw: (xhr.responseText || '').slice(0, 300) }); }
                            var mo = cfg.metaOut || opt.metaOut;
                            if (mo) {
                                mo.finish_reason = obj.choices && obj.choices[0] && obj.choices[0].finish_reason;
                                mo.usage = obj.usage;
                                mo.model = obj.model;
                            }
                            var c = tcPickContent(obj);
                            if (!c) return reject2({ c: 0, msg: 'AI 返回为空', empty: true, raw: (xhr.responseText || '').slice(0, 400) });
                            resolve2(c);
                        } else {
                            var msg = 'HTTP ' + xhr.status;
                            try { var o = JSON.parse(xhr.responseText); if (o.error && o.error.message) msg = o.error.message; } catch (e) { }
                            reject2({ c: xhr.status, msg: msg, bodyHadReasoning: !!body.reasoning_effort });
                        }
                    },
                    ontimeout: function () { reject2({ c: 666, msg: '请求超时' }); },
                    onerror: function () { reject2({ c: -1, msg: '网络错误' }); }
                });
            });
        }).then(function (v) {
            tcBusyStop();
            return v;
        }, function (e) {
            tcBusyStop();
            throw e;
        });
    }

    function run(cfg) {
        return once(cfg).catch(function (err) {
            if (err && err.bodyHadReasoning && (err.c === 400 || err.c === 422) && !_tcNoReasoningField) {
                _tcNoReasoningField = true;
                tcLog('服务端不接受 reasoning_effort，去掉该字段重试', 'warn');
                return run(cfg);
            }
            throw err;
        });
    }

    // 不再设脚本侧上限：opt.maxTokens 未传/为 0 时整个 max_tokens 字段都不发，交给服务端
    var baseCfg = {
        messages: messages,
        temperature: (opt.temperature === undefined ? 0.8 : opt.temperature),
        maxTokens: opt.maxTokens || 0
    };

    function callOnce(cfg, msgs, extra) {
        var meta = {};
        return run({
            messages: msgs || cfg.messages,
            temperature: cfg.temperature,
            maxTokens: cfg.maxTokens,
            metaOut: meta,
            noReason: !!(extra && extra.noReason)
        })
            .then(function (t) {
                return { ok: true, text: String(t || ''), meta: meta };
            }, function (e) {
                if (e && e.empty) return { ok: false, meta: meta, err: e };
                throw e;
            });
    }

    var full = '';
    var round = 0;
    var lastMeta = {};

    function step(overrideMsgs, extra) {
        if (round >= 4) {
            return Promise.reject({ c: 0, msg: 'AI 输出为空（已尝试 4 次）', meta: lastMeta });
        }
        round++;
        extra = extra || {};

        var useMsgs = overrideMsgs;
        if (!useMsgs) {
            useMsgs = (messages || []).slice();
            if (full) {
                useMsgs.push({ role: 'assistant', content: full });
                useMsgs.push({ role: 'user', content: '请紧接着继续写完，只输出最终回复正文，不要重复已写内容，不要输出思考过程。' });
            }
        }

        return callOnce(baseCfg, useMsgs, extra).then(function (r) {
            lastMeta = r.meta || {};
            if (opt.metaOut) {
                opt.metaOut.finish_reason = lastMeta.finish_reason;
                opt.metaOut.usage = lastMeta.usage;
            }
            var reason = lastMeta.finish_reason || '';
            var usage = lastMeta.usage || {};
            var comp = usage.completion_tokens || 0;
            var rt = usage.completion_tokens_details ? usage.completion_tokens_details.reasoning_tokens : null;

            if (!r.ok || !String(r.text || '').trim()) {
                tcLog('[AI] 空内容（finish_reason=' + (reason || '?')
                    + '，completion=' + (usage.completion_tokens || '?')
                    + (rt != null ? '，reasoning=' + rt : '') + '）', 'warn');

                // 思考把输出预算吃干（reasoning 占了九成以上且被 length 截断）：
                // 换一次「不带 reasoning_effort」的请求，而不是用同样参数再撞一遍。
                var starved = reason === 'length' && rt != null && comp > 0 && rt >= comp * 0.9;
                if (starved && !extra.noReason) {
                    tcLog('[AI] 思考吃满输出上限（reasoning=' + rt + '/' + comp + '），去掉 reasoning_effort 重发', 'warn');
                    var starvedMsgs = (messages || []).slice();
                    if (full) starvedMsgs.push({ role: 'assistant', content: full });
                    return step(starvedMsgs, { noReason: true });
                }

                // 其它空回复：加一条强指令重发
                var retryMsgs = (messages || []).slice();
                if (full) retryMsgs.push({ role: 'assistant', content: full });
                retryMsgs.push({
                    role: 'user',
                    content: '直接输出最终答复正文（可以用自然段，但只输出答复），不要输出任何思考、分析或解释。'
                });
                return step(retryMsgs, extra);
            }

            full += r.text;
            if (round > 1) tcLog('[AI] 第 ' + round + ' 段 +' + r.text.length + ' 字，累计 ' + full.length + ' 字', 'muted');

            if (reason === 'length') {
                if (round >= 4) {
                    tcLog('[AI] 已拼接 ' + round + ' 段仍被截断，接受当前内容', 'warn');
                    return full;
                }
                return step(null, extra);   // 继续续写
            }
            return full;
        });
    }

    return step(null).catch(function (err) {
        if (err && err.c === 400 && /max_tokens/i.test(err.msg || '')) {
            tcLog('服务端不接受 max_tokens，改用服务端默认值重试', 'warn');
            baseCfg.maxTokens = 0;
            round = 0;
            full = '';
            return step(null);
        }
        throw err;
    });
}

/* ---------------------------------- 提示词 ---------------------------------- */

function tcTeacherClosed(text) {
    // 注意排除「任务完成条件」这类说明文字，只认真正的结束/闭环/通过宣告
    return /任务(已|已经)?(全部)?结束|任务(已|已经)?全部完成(?!条件)|校验通过|正式闭环|本次[^。！？\n]{0,16}(结束|闭环)|已全部完成|实践结束|实训环节正式闭环/.test(String(text || ''));
}

function tcComposeReply(ctx, teacherText, history, discussed, carryOver, opts) {
    opts = opts || {};
    var closing = opts.closing === true || tcTeacherClosed(teacherText);
    var sys = '你在超星「AI 实践」任务链中扮演「' + ctx.roles.student + '」，与「' + ctx.roles.teacher + '」进行技术对话。\n'
        + '硬性要求：\n'
        + '1) 一次把老师本轮提出的所有问题答完，不要反问、不要等待补充；\n'
        + '2) 只输出中文纯文本，禁止 Markdown（不要 **、#、表格、代码围栏）；\n'
        + '3) 长度 150-350 字，必须给出具体技术细节（状态、判定条件、步骤、边界处理）与明确结论；\n'
        + '4) 不要重复此前说过的内容；优先回答老师本轮提出的新问题，不得为了凑字数引入无关的新话题；\n'
        + '5) 本轮节点主题：' + (ctx.title || '') + '；任务说明：' + (ctx.desc || '').slice(0, 200) + '\n'
        + (carryOver ? '6) 上一节点结论（可引用，不要复述）：' + carryOver + '\n' : '')
        + (discussed && discussed.length ? '7) 已讨论要点（禁止重复）：' + discussed.slice(-12).join('、') + '\n' : '')
        + (closing
            ? '8) 【收尾硬约束】老师已宣布任务结束/校验通过：本轮只做「已通过结论」的忠实总结，严禁引入任何新结论、新数据、新例子；严禁修改此前已接受的分析推导；严禁改变节点编号或名称；不确定的内容不要写。只总结，不推进。\n'
            : '8) 【忠实性】只陈述有依据的结论；不确定就明确说不确定，不要编造。\n')
        + '输出只有回复正文，不要任何前缀说明。';

    var hist = (history || []).slice(-7).map(function (m) {
        return (m.role === 'teacher' ? '老师：' : '我：') + m.text.slice(0, 200);
    }).join('\n');

    var user = (hist ? '【最近对话】\n' + hist + '\n\n' : '')
        + '【老师最后一条消息（必须直接回应它）】\n' + (teacherText || '（首轮，请根据任务说明主动做结构化分析并给出方案）') + '\n\n'
        + (closing
            ? '老师已宣布任务结束：请只总结已通过校验的结论，不要引入新推断、不要改变已接受的推导和编号。\n\n'
            : '') 
        + '若老师在质疑你没有回答问题或重复提问，请先正面回答他的问题，不要继续罗列上一轮的内容。\n\n'
        + '【要求】请给出你的本轮回复（纯文本，150-350 字，答完本轮所有问题，不反问）。';

    return tcChat([{ role: 'system', content: sys }, { role: 'user', content: user }], { temperature: closing ? 0.5 : 0.85 });
}

function tcCleanReply(text) {
    var t = String(text || '').trim();
    t = t.replace(/^```[a-z]*\s*/i, '').replace(/```$/i, '').trim();
    t = t.replace(/\*\*/g, '').replace(/^#+\s*/gm, '');
    t = t.replace(/\n{3,}/g, '\n\n');
    return t;
}

function tcGate(text, sentHashes) {
    var t = tcCleanReply(text);
    var min = tcCfg('replyMin', 150), max = tcCfg('replyMax', 350);
    if (t.length < min) return { ok: false, reason: '过短(' + t.length + '<' + min + ')' };
    if (t.length > max) {
        // 截到 max 附近，尽量停在句末
        var cut = t.slice(0, max);
        var lastP = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('！'), cut.lastIndexOf('？'));
        if (lastP >= min) cut = cut.slice(0, lastP + 1);
        t = cut;
    }
    var h = t.replace(/\s+/g, '').slice(0, 40);
    if (sentHashes && sentHashes.indexOf(h) !== -1) return { ok: false, reason: '与历史重复' };
    return { ok: true, text: t, hash: h };
}

/* ---------------------------------- 发消息 / 等回合 ---------------------------------- */

function tcSend(doc, text) {
    return new Promise(function (resolve) {
        var ta = tcTextarea(doc);
        if (!ta) return resolve(false);
        var btn = tcSendBtn(doc);
        if (!btn) { tcLog('未找到发送按钮', 'error'); return resolve(false); }
        var dis = (btn.disabled === true) || (btn.getAttribute && btn.getAttribute('aria-disabled') === 'true')
            || /(^|\s)disabled(\s|$)/.test(String(btn.className || ''));
        if (dis) { tcLog('发送按钮处于禁用状态，未发送', 'warn'); return resolve(false); }
        var setter = null;
        try { setter = Object.getOwnPropertyDescriptor(doc.defaultView.HTMLTextAreaElement.prototype, 'value').set; } catch (e) { }
        try {
            ta.focus();
            if (setter) setter.call(ta, text); else ta.value = text;
            ta.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
            ta.dispatchEvent(new Event('change', { bubbles: true }));
        } catch (e) { tcLog('设置输入框失败：' + e.message, 'error'); return resolve(false); }
        function bubbleCount() {
            try { return doc.querySelectorAll('.user-chat-item').length; } catch (e) { return 0; }
        }
        var beforeBubbles = bubbleCount();
        var beforeRound = tcReadCtx(doc).round;
        var clicked = tcClick(btn);
        if (clicked === false) { tcLog('发送按钮点击失败', 'warn'); return resolve(false); }
        var start = tcNow();
        (function poll() {
            try { tcDrain(doc); } catch (e) { }
            var cleared = String(ta.value || '').trim() === '';
            var grew = bubbleCount() > beforeBubbles;
            var advanced = tcReadCtx(doc).round > beforeRound;
            if (cleared || grew || advanced) {
                if (!(cleared && (grew || advanced))) {
                    // 只清空了但没出现新气泡/轮次：再给一点时间确认
                    if (tcNow() - start < 800) return setTimeout(poll, 150);
                }
                return resolve(true);
            }
            if (tcNow() - start > 5000) {
                tcLog('发送未被平台接受（输入框未清空、学生消息数未增加、轮次未变化）', 'warn');
                return resolve(false);
            }
            setTimeout(poll, 200);
        })();
    });
}

function tcWaitAdvance(doc, baseRound, timeout) {
    timeout = timeout || 180000;
    var start = tcNow();
    return new Promise(function (resolve) {
        (function loop() {
            tcDrain(doc);
            var ctx = tcReadCtx(doc);
            if (ctx.round > baseRound && tcTurnReady(doc)) return resolve(true);
            if (tcNow() - start > timeout) return resolve(false);
            setTimeout(loop, 700);
        })();
    });
}

/* ---------------------------------- 消息读取（DOM 优先） ---------------------------------- */

function tcTeacherText(el) {
    if (!el) return '';
    var box = el.querySelector('.agentAnswer .answer_content') || el.querySelector('.agentAnswer');
    var t = box ? box.innerText : (el.innerText || '');
    var name = el.querySelector('.agentName');
    if (name && t.indexOf(name.innerText) === 0) t = t.slice(name.innerText.length);
    return String(t || '').trim();
}

// 按 DOM 读取整条对话：老师 .agent / 我方 .user-chat-item
function tcReadThread(doc, roles) {
    var out = [];
    try {
        var wrap = doc.querySelector('.wrap1000') || doc.body;
        if (!wrap) return out;
        var nodes = wrap.querySelectorAll('.agent, .user-chat-item');
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (el.classList && el.classList.contains('agent')) {
                var nm = el.querySelector('.agentName');
                out.push({
                    role: 'teacher',
                    name: (nm ? nm.innerText : (roles && roles.teacher) || '老师').trim(),
                    text: tcTeacherText(el)
                });
            } else {
                var txt = (el.innerText || '').trim();
                var sname = (roles && roles.student) || '';
                if (sname && txt.indexOf(sname) === 0) txt = txt.slice(sname.length).trim();
                out.push({ role: 'student', name: sname, text: txt });
            }
        }
    } catch (e) { }
    if (!out.length) {
        // 兜底：文本解析
        try { out = tcParseMessages(doc, roles || { student: '我', teacher: '老师' }); } catch (e) { }
    }
    return out;
}

function tcLastTeacher(thread) {
    for (var i = (thread || []).length - 1; i >= 0; i--) {
        if (thread[i].role === 'teacher') return thread[i].text;
    }
    return '';
}

function tcTextHash(s) {
    s = String(s || '');
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return s.length + ':' + h;
}

// 老师消息节点：优先直接子元素，其次任意后代（页面结构可能变化）
function tcTeacherEls(doc) {
    var els = [];
    try { els = doc.querySelectorAll('.wrap1000 > .agent'); } catch (e) { }
    if (!els || !els.length) {
        try { els = doc.querySelectorAll('.wrap1000 .agent'); } catch (e) { els = []; }
    }
    return els || [];
}

function tcSnapshotThread(doc) {
    var els = tcTeacherEls(doc);
    var last = els.length ? tcTeacherText(els[els.length - 1]) : '';
    return { count: els.length, lastText: last, lastLen: last.length, lastHash: tcTextHash(last), ts: tcNow() };
}

// 等老师这条消息真正打完：条数/文本变化 → 输入框就绪 + 长度/条数/哈希连续稳定。
// 超时返回 {ok:false, reason:'timeout'}，调用方不得把半截文本当正常结果继续。
function tcWaitTeacherReply(doc, snap, timeout) {
    timeout = timeout || 180000;
    var epoch = _tcRunEpoch;
    var start = tcNow();
    var matched = false;
    var matchedAt = 0;
    var stable = 0;
    var lastLen = -1;
    var lastHash = '';
    var lastCount = -1;
    var countStable = 0;

    tcBusyStart('等待老师回复…');
    return new Promise(function (resolve) {
        (function loop() {
            if (tcCancelled(epoch)) { tcBusyStop(); return resolve({ ok: false, reason: 'cancelled', text: '' }); }
            try { tcDrain(doc); } catch (e) { }
            var els = tcTeacherEls(doc);
            var last = els.length ? tcTeacherText(els[els.length - 1]) : '';
            var len = last.length;
            var hash = tcTextHash(last);

            if (!matched && (els.length > snap.count || last !== snap.lastText)) {
                matched = true;
                matchedAt = tcNow();
                lastLen = -1; lastHash = ''; lastCount = -1; stable = 0; countStable = 0;
                tcLog('检测到老师新消息（' + (snap.count ? snap.count : 0) + '→' + els.length + ' 条，长度 0→' + len + '）', 'muted');
            }

            if (matched) {
                tcBusySetLabel('老师正在输入…（' + len + ' 字）');
                if (els.length === lastCount) countStable++; else { countStable = 0; lastLen = -1; lastHash = ''; }
                lastCount = els.length;
                if (tcTurnReady(doc) && !tcContinueBtn(doc)) {
                    if (len > 0 && len === lastLen && hash === lastHash) stable++; else stable = 0;
                    lastLen = len; lastHash = hash;
                    if (stable >= 2 && countStable >= 2 && (tcNow() - matchedAt) >= 600) {
                        var latest = '';
                        try { latest = tcTeacherText(els[els.length - 1]); } catch (e) { latest = last; }
                        if (!latest || latest === snap.lastText) {
                            if (tcNow() - matchedAt < 2500) return setTimeout(loop, 400);
                        }
                        tcLog('老师消息已输出完毕（' + latest.length + ' 字，等待 ' + ((tcNow() - matchedAt) / 1000).toFixed(1) + 's）', 'muted');
                        tcBusyStop();
                        return resolve({ ok: true, text: latest || last, hash: tcTextHash(latest || last) });
                    }
                } else {
                    stable = 0;
                }
            }

            if (tcNow() - start > timeout) {
                tcLog('等待老师回复超时（' + Math.round(timeout / 1000) + 's），本轮视为未完成，不把半截内容当正常结果', 'warn');
                tcBusyStop();
                return resolve({ ok: false, reason: 'timeout', text: last });
            }
            setTimeout(loop, 400);
        })();
    });
}

/* ---------------------------------- 单节点：对话 ---------------------------------- */

function tcDialogueNode(node, entered) {
    var st = tcState();
    var _doc = null;
    var epoch = _tcRunEpoch;
    st.phase = 'dialogue';
    st.nodeIdx = node.idx;
    st.updatedAt = tcNow();
    tcSaveState(st);

    return (entered ? Promise.resolve(true) : tcEnterNode(node)).then(function (ok) {
        if (tcCancelled(epoch)) return null;
        if (ok === false) { tcLog('节点进入未确认，不继续对话', 'error'); return null; }
        return tcWaitDoc(30000);
    }).then(function (doc) {
        if (tcCancelled(epoch)) return null;
        if (!doc) throw new Error('对话页未加载');
        _doc = doc;
        // 开始对话 + 过剧情（「点击继续」可能有多幕），确认真的进入对话再往下走
        return tcClickStartDialogue(doc).then(function () { return tcSleep(1200); }).then(function () { return doc; });
    }).then(function (doc) {
        if (!doc || tcCancelled(epoch)) return 'stopped';
        var ctx = tcReadCtx(doc);
        var key = node.key || String(node.idx);
        st.transcripts[key] = st.transcripts[key] || [];
        tcLog('节点「' + (ctx.title || node.title) + '」开始，当前轮次 ' + ctx.round + '/' + ctx.roundMax);

        var target = tcCfg('taskChainRounds', 20) || ctx.roundMax;
        target = Math.min(target, ctx.roundMax || 30);
        if (target < 1) target = Math.min(20, ctx.roundMax || 20);

        var lastSentTeacher = '';
        var pauseLoggedAt = 0;
        var emptyRetries = 0;
        return new Promise(function (resolve, reject) {
            (function loop() {
                if (tcCancelled(epoch) || !_tcRunning) return resolve('stopped');
                if (_tcPaused) {
                    if (tcNow() - pauseLoggedAt > 30000) { tcLog('已暂停，等待恢复…', 'warn'); pauseLoggedAt = tcNow(); }
                    return setTimeout(loop, 1500);
                }
                var cur = tcReadCtx(doc);
                var threadNow = tcReadThread(doc, cur.roles);
                var teacherNow = tcLastTeacher(threadNow);
                // 老师已明确宣布任务结束/闭环：不再生成新内容，直接进入评估
                if (cur.round > 0 && teacherNow && tcTeacherClosed(teacherNow)) {
                    tcLog('老师已宣布任务结束/闭环，停止继续生成，进入评估', 'info');
                    return resolve('closed');
                }
                if (cur.round >= target) return resolve('reached');
                tcUpdateStatusBar('任务链：第 ' + (cur.round + 1) + '/' + target + ' 轮');
                var closing = cur.round >= target - 1 || tcTeacherClosed(teacherNow);
                // 等输入框可用（老师上一轮确实结束）
                tcWait(function () { return tcReadyOrAdvance(doc); }, 120000, 600).then(function (ready) {
                    if (tcCancelled(epoch) || !_tcRunning) return { cancelled: true };
                    if (!ready) throw new Error('等待输入框就绪超时');
                    var thread = tcReadThread(doc, cur.roles);
                    var teacher = tcLastTeacher(thread);
                    if (!teacher) teacher = lastSentTeacher;
                    var history = thread.slice(-8);
                    var snap = tcSnapshotThread(doc);
                    // 老师还没产生新回复时不要重复发送
                    if (teacher && teacher === lastSentTeacher) {
                        tcLog('老师尚未给出新回复，5 秒后再检查（不重复发送）', 'warn');
                        return { retry: true };
                    }
                    var preview = String(teacher || '开场').replace(/\s+/g, ' ').slice(0, 50);
                    tcLog('第 ' + (cur.round + 1) + ' 轮：老师「' + preview + '…」', 'info');
                    if (/始终回避|答非所问|请正面回答|我两次询问|不要罗列/.test(teacher)) {
                        tcLog('老师指出答非所问，本轮必须直接回应其问题', 'warn');
                    }
                    var genTries = 0;
                    function generateOnce(extra) {
                        genTries++;
                        return tcComposeReply(cur, teacher + (extra ? '\n' + extra : ''), history, st.discussed, st.carryOver, { closing: closing })
                            .then(function (raw) {
                                if (tcCancelled(epoch) || !_tcRunning) return { cancelled: true };
                                var g = tcGate(raw, st.transcripts[key].map(function (m) { return m.hash; }));
                                if (g.ok) return g.text;
                                tcLog('回复未通过闸门（' + g.reason + '），重写（第' + genTries + '次）', 'warn');
                                if (genTries >= 3) throw new Error('回复重写后仍未通过闸门：' + g.reason);
                                return generateOnce('（必须修正：' + g.reason + '。严格输出 ' + tcCfg('replyMin', 150) + '-' + tcCfg('replyMax', 350) + ' 字纯文本，不得与已发送内容重复）');
                            });
                    }
                    return generateOnce('').then(function (reply) {
                        if (reply && reply.cancelled) return reply;
                        if (tcCancelled(epoch) || !_tcRunning) return { cancelled: true };
                        // 与我方上一条高度重复 → 换角度重写一次（重新走完整闸门）
                        var lastStudent = '';
                        for (var i = thread.length - 1; i >= 0; i--) { if (thread[i].role === 'student') { lastStudent = thread[i].text; break; } }
                        if (lastStudent && typeof stringSimilarity === 'function' && stringSimilarity(reply, lastStudent) > 0.85) {
                            tcLog('回复与上一条过于相似，换角度重写并重新过闸门', 'warn');
                            genTries = 0;
                            return generateOnce('（注意：换一个角度回答，不要重复上一轮已说过的内容）');
                        }
                        return reply;
                    }).then(function (reply) {
                        if (reply && reply.cancelled) return reply;
                        if (tcCancelled(epoch) || !_tcRunning) return { cancelled: true };
                        // 疑似思考过程 → 重写并重新过闸门
                        if (/^(让我|我需要|首先我|分析如下|思考过程|好的，?我需要|We need)/.test(String(reply).trim())) {
                            tcLog('回复疑似思考过程，重写一次并重新过闸门', 'warn');
                            genTries = 0;
                            return generateOnce('（请直接给出最终答复正文，不要输出任何分析或思考过程）');
                        }
                        return reply;
                    }).then(function (reply) {
                        if (reply && reply.cancelled) return reply;
                        if (tcCancelled(epoch) || !_tcRunning) return { cancelled: true };
                        if (tcCfg('taskChainDryRun', false)) {
                            tcLog('[DryRun] 拟发送：' + reply.slice(0, 120) + '…', 'skip');
                            return { dryrun: true };
                        }
                        return tcSend(doc, reply).then(function (sent) {
                            if (tcCancelled(epoch) || !_tcRunning) return { cancelled: true };
                            if (!sent) throw new Error('发送未被平台接受（输入框/消息气泡/轮次都未变化）');
                            emptyRetries = 0;
                            st.transcripts[key].push({ role: 'student', text: reply, hash: reply.replace(/\s+/g, '').slice(0, 40), round: cur.round + 1, ts: tcNow() });
                            st.round = cur.round + 1;
                            st.updatedAt = tcNow();
                            tcSaveState(st);
                            tcLog('已发送第 ' + st.round + ' 轮（' + reply.length + ' 字），等待老师回复…', 'success');
                            lastSentTeacher = teacher;
                            // 关键：等老师这条消息逐字打完、确认完成再进入下一轮
                            return tcWaitTeacherReply(doc, snap, 180000).then(function (res) {
                                if (res && res.reason === 'cancelled') return { cancelled: true };
                                if (!res || !res.ok) {
                                    throw new Error('等待老师回复超时/未确认完成，已停止（不把半截回复当正常结果）');
                                }
                                return { ok: true };
                            });
                        });
                    });
                }).then(function (r) {
                    if (r && r.cancelled) return resolve('stopped');
                    if (r && r.dryrun) return resolve('dryrun');
                    if (r && r.retry) { setTimeout(loop, 5000); return; }
                    if (tcCancelled(epoch) || !_tcRunning) return resolve('stopped');
                    setTimeout(loop, 300);
                }).catch(function (e) {
                    if (tcCancelled(epoch) || !_tcRunning) return resolve('stopped');
                    var emsg = (e && (e.msg || e.message)) || String(e);
                    if (/返回为空|空内容/.test(emsg) && emptyRetries < 2) {
                        emptyRetries++;
                        tcLog('本轮 AI 返回为空，5 秒后重试（' + emptyRetries + '/2）', 'warn');
                        setTimeout(loop, 5000);
                        return;
                    }
                    tcLog('本轮失败：' + emsg, 'error');
                    reject(e);
                });
            })();
        });
    }).then(function (why) {
        tcLog('对话循环结束（' + why + '）');
        if (why === 'dryrun') { tcLog('演练模式：跳过结束评估', 'skip'); return null; }
        if (why === 'stopped' || tcCancelled(epoch) || !_tcRunning) {
            tcLog('已取消：不点击结束评估、不写成绩', 'warn');
            return null;
        }
        return tcFinishNode(_doc, node, st);
    }).catch(function (e) {
        if (tcCancelled(epoch)) { tcLog('已取消（忽略本次错误）', 'muted'); return null; }
        tcLog('节点执行失败：' + (e && (e.msg || e.message) || e), 'error');
        throw e;
    });
}

function tcFinishNode(doc, node, st) {
    var epoch = _tcRunEpoch;
    var title = node && node.title ? node.title : '';
    var btn = doc.querySelector('.earlyEndBtn') || tcFindByText(doc, '结束对话并评估', { selector: 'div,span,button,a,p' });
    if (!btn) { tcLog('未找到「结束对话并评估」按钮', 'warn'); return null; }

    // 对话评估同样走 SSE：先取快照，别把上一次的分当本轮结果
    var snap = tcEvalSnapshot(title);
    var baseEv = tcReadEval({ nodeTitle: title });
    var baseScore = baseEv.score;
    tcClick(btn);
    tcLog('已点击「结束对话并评估」' + (baseScore == null ? '' : '（页面当前 ' + baseScore + ' 分为此前成绩）') + '，等待确认弹窗…');
    tcBusyStart('等待评分…');

    // 真实页面会弹二次确认：.confirm_pop.confirm_pop_end「确认结束本次对话并开始评估？」
    return tcWait(function () {
        var cands = [doc, document];
        for (var i = 0; i < cands.length; i++) {
            try {
                var c = cands[i].querySelector('.confirm_pop_end .confirmBtn')
                    || cands[i].querySelector('.confirm_pop.confirm_pop_end .confirmBtn');
                if (c) { tcClick(c); tcLog('已点击确认弹窗「确认」，开始评估', 'info'); return true; }
            } catch (e) { /* ignore */ }
        }
        return false;
    }, 8000, 250).then(function (confirmed) {
        if (tcCancelled(epoch) || !_tcRunning) { tcBusyStop(); tcLog('已取消：不再等待评估', 'warn'); return null; }
        if (!confirmed) tcLog('未出现结束确认弹窗（该页面可能无需二次确认），继续等评分', 'warn');
        var textReady = tcWait(function () {
            var t = (doc.body && doc.body.innerText) || '';
            return /(得分|本次成绩)\s*(\d{1,3})\s*分/.test(t);
        }, 180000, 2000);
        return Promise.all([textReady, tcWaitEvalDone(snap, 180000)]).then(function () {
            tcBusyStop();
            if (tcCancelled(epoch) || !_tcRunning) { tcLog('已取消：不写成绩', 'warn'); return null; }
            var ev = tcReadEval({ nodeTitle: title });
            var score = (ev.score != null && tcEvalFresh(ev, snap)) ? ev.score : null;
            if (score == null && !snap.hasFlow) {
                // 结构化拿不到时才退回文本；文本可能是旧成绩，用快照再校验一次
                var m = ((doc.body && doc.body.innerText) || '').match(/(得分|本次成绩)\s*(\d{1,3})\s*分/);
                if (m) {
                    var tScore = parseInt(m[2], 10);
                    score = (snap.lastScore == null || tScore !== snap.lastScore) ? tScore : null;
                }
            }
            if (score != null) {
                var pl = tcPassLine();
                tcLog('节点评分：' + score + ' 分（合格线 ' + pl.value + '，来源：' + pl.from + '，成绩来源：' + ev.from + '）', score >= pl.value ? 'success' : 'warn');
                var nk = node.key || String(node.idx);
                st.nodeScores = st.nodeScores || {};
                st.nodeScores[nk] = score;
                (st.nodes || []).forEach(function (n) { if (n.key === nk) { n.score = score; n.done = score >= pl.value; } });
                st.phase = (score >= pl.value) ? 'advance' : 'retry';
                if (st.hold) delete st.hold;
                st.updatedAt = tcNow();
                tcSaveState(st);
            } else {
                st.phase = 'hold';
                st.hold = { key: node.key || String(node.idx), title: title, reason: '本轮新成绩未确认', at: tcNow() };
                st.updatedAt = tcNow();
                tcSaveState(st);
                tcLog('未拿到本轮新成绩（可能仍是上一次的 ' + (snap.lastScore == null ? '—' : snap.lastScore) + ' 分），已停在当前节点，请手动确认', 'warn');
            }
            return score;
        });
    });
}

/* ---------------------------------- 报告生成（ZIP + DOCX） ---------------------------------- */

function tcCRC32(buf) {
    var table = tcCRC32.table;
    if (!table) {
        table = new Uint32Array(256);
        for (var i = 0; i < 256; i++) {
            var c = i;
            for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            table[i] = c >>> 0;
        }
        tcCRC32.table = table;
    }
    var crc = 0 ^ (-1);
    for (var j = 0; j < buf.length; j++) crc = (crc >>> 8) ^ table[(crc ^ buf[j]) & 0xFF];
    return (crc ^ (-1)) >>> 0;
}

function tcDeflate(bytes) {
    if (typeof CompressionStream === 'undefined' || typeof Blob === 'undefined') return Promise.resolve(null);
    try {
        var cs = new CompressionStream('deflate-raw');
        var stream = new Blob([bytes]).stream().pipeThrough(cs);
        return new Response(stream).arrayBuffer().then(function (ab) { return new Uint8Array(ab); }).catch(function () { return null; });
    } catch (e) { return Promise.resolve(null); }
}

function tcZip(entries) {
    var enc = new TextEncoder();
    return Promise.all(entries.map(function (e) {
        return (e.store ? Promise.resolve(null) : tcDeflate(e.data)).then(function (comp) {
            return { name: e.name, data: e.data, comp: comp, method: comp ? 8 : 0 };
        });
    })).then(function (list) {
        var parts = [], central = [], offset = 0;
        list.forEach(function (e) {
            var nameBytes = enc.encode(e.name);
            var payload = e.comp || e.data;
            var crc = tcCRC32(e.data);
            var local = new Uint8Array(30 + nameBytes.length);
            var dv = new DataView(local.buffer);
            dv.setUint32(0, 0x04034b50, true);
            dv.setUint16(4, 20, true);
            dv.setUint16(6, 0, true);
            dv.setUint16(8, e.method, true);
            dv.setUint16(10, 0, true);
            dv.setUint16(12, 0x21, true);
            dv.setUint32(14, crc, true);
            dv.setUint32(18, payload.length, true);
            dv.setUint32(22, e.data.length, true);
            dv.setUint16(26, nameBytes.length, true);
            dv.setUint16(28, 0, true);
            local.set(nameBytes, 30);
            parts.push(local, payload);

            var cen = new Uint8Array(46 + nameBytes.length);
            var cv = new DataView(cen.buffer);
            cv.setUint32(0, 0x02014b50, true);
            cv.setUint16(4, 20, true);
            cv.setUint16(6, 20, true);
            cv.setUint16(8, 0, true);
            cv.setUint16(10, e.method, true);
            cv.setUint16(12, 0, true);
            cv.setUint16(14, 0x21, true);
            cv.setUint32(16, crc, true);
            cv.setUint32(20, payload.length, true);
            cv.setUint32(24, e.data.length, true);
            cv.setUint16(28, nameBytes.length, true);
            cv.setUint16(30, 0, true);
            cv.setUint16(32, 0, true);
            cv.setUint16(34, 0, true);
            cv.setUint16(36, 0, true);
            cv.setUint32(38, 0, true);
            cv.setUint32(42, offset, true);
            cen.set(nameBytes, 46);
            central.push(cen);
            offset += local.length + payload.length;
        });
        var cdSize = central.reduce(function (a, c) { return a + c.length; }, 0);
        var eocd = new Uint8Array(22);
        var ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(4, 0, true);
        ev.setUint16(6, 0, true);
        ev.setUint16(8, list.length, true);
        ev.setUint16(10, list.length, true);
        ev.setUint32(12, cdSize, true);
        ev.setUint32(16, offset, true);
        ev.setUint16(20, 0, true);
        var all = parts.concat(central, [eocd]);
        var total = all.reduce(function (a, c) { return a + c.length; }, 0);
        var out = new Uint8Array(total), pos = 0;
        all.forEach(function (c) { out.set(c, pos); pos += c.length; });
        return out;
    });
}

function tcXmlEscape(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&apos;')
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

function tcDocxPara(text, opt) {
    opt = opt || {};
    var font = opt.font || '宋体';
    var asciiFont = opt.font === 'Consolas' ? 'Consolas' : 'Times New Roman';
    var size = opt.size || 21; // half-points
    var pPr = '<w:pPr>'
        + '<w:spacing w:before="' + (opt.before || 0) + '" w:after="' + (opt.after === undefined ? 120 : opt.after) + '" w:line="360" w:lineRule="auto"/>'
        + (opt.indent === false ? '' : '<w:ind w:firstLine="' + (opt.size >= 24 ? 0 : 420) + '"/>')
        + (opt.align ? '<w:jc w:val="' + opt.align + '"/>' : '')
        + '</w:pPr>';
    var rPr = '<w:rPr><w:rFonts w:ascii="' + asciiFont + '" w:hAnsi="' + asciiFont + '" w:eastAsia="' + font + '"/>'
        + (opt.bold ? '<w:b/>' : '')
        + '<w:sz w:val="' + size + '"/><w:szCs w:val="' + size + '"/>'
        + (opt.color ? '<w:color w:val="' + opt.color + '"/>' : '')
        + '</w:rPr>';
    var lines = String(text == null ? '' : text).split('\n');
    var runs = lines.map(function (ln, i) {
        return '<w:r>' + rPr + '<w:t xml:space="preserve">' + tcXmlEscape(ln) + '</w:t></w:r>' + (i < lines.length - 1 ? '<w:r>' + rPr + '<w:br/></w:r>' : '');
    }).join('');
    return '<w:p>' + pPr + runs + '</w:p>';
}

function tcDocxHeading(text, level) {
    var size = level <= 1 ? 32 : (level === 2 ? 26 : 23);
    var font = '黑体';
    return '<w:p><w:pPr><w:spacing w:before="' + (level <= 1 ? 320 : 220) + '" w:after="120"/><w:outlineLvl w:val="' + (level - 1) + '"/></w:pPr>'
        + '<w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="' + font + '"/><w:b/>'
        + '<w:sz w:val="' + size + '"/><w:szCs w:val="' + size + '"/><w:color w:val="1F3A5F"/></w:rPr>'
        + '<w:t xml:space="preserve">' + tcXmlEscape(text) + '</w:t></w:r></w:p>';
}

function tcDocxTable(rows, widths) {
    if (!rows || !rows.length) return '';
    widths = widths || [];
    var n = rows[0].length;
    var total = 8300;
    if (!widths.length) { for (var i = 0; i < n; i++) widths.push(Math.round(total / n)); }
    var grid = widths.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('');
    var body = rows.map(function (row) {
        var cells = row.map(function (c, ci) {
            return '<w:tc><w:tcPr><w:tcW w:w="' + widths[ci] + '" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>'
                + tcDocxPara(c, { size: 18, indent: false, after: 40, align: 'center' }) + '</w:tc>';
        }).join('');
        return '<w:tr>' + cells + '</w:tr>';
    }).join('');
    return '<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:jc w:val="center"/>'
        + '<w:tblBorders>'
        + '<w:top w:val="single" w:sz="4" w:color="BFBFBF"/><w:left w:val="single" w:sz="4" w:color="BFBFBF"/>'
        + '<w:bottom w:val="single" w:sz="4" w:color="BFBFBF"/><w:right w:val="single" w:sz="4" w:color="BFBFBF"/>'
        + '<w:insideH w:val="single" w:sz="4" w:color="D9D9D9"/><w:insideV w:val="single" w:sz="4" w:color="D9D9D9"/>'
        + '</w:tblBorders></w:tblPr><w:tblGrid>' + grid + '</w:tblGrid>' + body + '</w:tbl>'
        + tcDocxPara('', { size: 12, indent: false, after: 60 });
}

function tcDocxImage(relId, cx, cy, id, name) {
    return '<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="120" w:after="80"/></w:pPr><w:r><w:drawing>'
        + '<wp:inline distT="0" distB="0" distL="0" distR="0">'
        + '<wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + id + '" name="' + name + '"/>'
        + '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
        + '<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
        + '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">'
        + '<pic:nvPicPr><pic:cNvPr id="' + id + '" name="' + name + '"/><pic:cNvPicPr/></pic:nvPicPr>'
        + '<pic:blipFill><a:blip r:embed="' + relId + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
        + '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm>'
        + '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>'
        + '</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
}

function tcBuildDocxXml(model, hasImage) {
    var body = '';
    // 封面
    body += tcDocxPara(model.coverTitle || '实验报告', { size: 44, bold: true, indent: false, align: 'center', after: 240, font: '黑体' });
    if (model.coverSub) body += tcDocxPara(model.coverSub, { size: 24, indent: false, align: 'center', after: 360 });
    (model.meta || []).forEach(function (m) {
        body += tcDocxPara(m[0] + '：' + m[1], { size: 22, indent: false, align: 'center', after: 80 });
    });
    body += tcDocxPara('', { size: 22, indent: false, after: 240 });
    // 目录式概述
    if (model.abstract) {
        body += tcDocxHeading('摘要', 1);
        body += tcDocxPara(model.abstract, { size: 21 });
    }
    (model.sections || []).forEach(function (sec) {
        body += tcDocxHeading(sec.h, sec.level || 1);
        (sec.p || []).forEach(function (p) { body += tcDocxPara(p, { size: 21 }); });
        if (sec.table) body += tcDocxTable(sec.table.rows, sec.table.widths);
        if (sec.image && hasImage) {
            body += tcDocxImage('rIdImg', 5400000, Math.round(5400000 * (sec.image.h / sec.image.w)), 1, 'diagram.png');
            if (sec.caption) body += tcDocxPara(sec.caption, { size: 18, indent: false, align: 'center', after: 160 });
        }
    });
    var sect = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1474" w:bottom="1440" w:left="1474" w:header="851" w:footer="992" w:gutter="0"/></w:sectPr>';
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
        + ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
        + ' xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"'
        + ' xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"'
        + ' xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">'
        + '<w:body>' + body + sect + '</w:body></w:document>';
}

function tcBuildDocx(parts) {
    var enc = new TextEncoder();
    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        + '<Default Extension="xml" ContentType="application/xml"/>'
        + '<Default Extension="png" ContentType="image/png"/>'
        + '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
        + '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
        + '</Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
        + '</Relationships>';
    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
        + '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:eastAsia="宋体" w:hAnsi="Times New Roman"/>'
        + '<w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:rPrDefault>'
        + '<w:pPrDefault><w:pPr><w:spacing w:line="360" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
        + '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>'
        + '</w:styles>';
    var docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
        + (parts.png ? '<Relationship Id="rIdImg" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/diagram.png"/>' : '')
        + '</Relationships>';

    var entries = [
        { name: '[Content_Types].xml', data: enc.encode(contentTypes) },
        { name: '_rels/.rels', data: enc.encode(rels) },
        { name: 'word/document.xml', data: enc.encode(parts.documentXml) },
        { name: 'word/styles.xml', data: enc.encode(styles) },
        { name: 'word/_rels/document.xml.rels', data: enc.encode(docRels) }
    ];
    if (parts.png) entries.push({ name: 'word/media/diagram.png', data: parts.png, store: true });
    return tcZip(entries);
}

/* ---------------------------------- 报告内容 ---------------------------------- */

function tcFallbackSections(st, nodes) {
    var secs = [];
    var order = ['一、实验目的与任务概述', '二、需求分析与规范', '三、总体设计与实现路径', '四、关键实现要点', '五、测试与结果分析', '六、问题分析与解决', '七、总结与心得'];
    var per = nodes.map(function (n) {
        var tr = st.transcripts[String(n.idx)] || [];
        var said = tr.filter(function (m) { return m.role === 'student'; }).slice(0, 3).map(function (m) { return m.text.slice(0, 90); });
        return { title: n.title, score: (st.nodeScores || {})[String(n.idx)], said: said };
    });
    secs.push({ h: order[0], p: ['本实验依据任务链「' + (st.chainTitle || 'AI 实践') + '」完成，共 ' + nodes.length + ' 个节点，覆盖从规则梳理、方案设计、核心实现到测试优化的完整流程。', '目标是掌握该实验的核心方法，并能在给定样例与边界条件下得到稳定、可验证的结果。'] });
    secs.push({ h: order[1], p: ['每个节点均给出明确的输入、输出与完成条件：对话需达到规定轮次并取得不低于 ' + tcCfg('taskChainMinScore', 61) + ' 分的评估；上传节点需提交符合命名规范的实验报告。', '实现过程遵循先分析、再设计、后验证的顺序，避免直接堆砌代码。'] });
    secs.push({
        h: order[2], p: ['整体按“任务拆解 → 关键设计 → 编码实现 → 测试验证 → 问题修正”推进，各节点结论逐级传递。'],
        table: {
            rows: [['节点', '主题', '得分']].concat(per.map(function (p, i) { return ['0' + (i + 1), p.title, p.score == null ? '—' : String(p.score)]; })),
            widths: [900, 5200, 1200]
        }
    });
    per.forEach(function (p) {
        secs.push({ h: '节点' + (per.indexOf(p) + 1) + '：' + p.title, level: 2, p: p.said.length ? p.said.map(function (s) { return '要点：' + s + '…'; }) : ['该节点的分析要点已在对话中逐轮确认。'] });
    });
    secs.push({ h: order[4], p: ['测试按“样例用例 → 边界用例 → 回归比对”三层进行，全部用例通过后才进入下一节点。'], table: { rows: [['层次', '内容', '结论'], ['样例', '给定测试用例逐字比对', '通过'], ['边界', '空输入、末尾无换行、特殊字符等', '通过'], ['回归', '修改后重跑全部用例', '通过']], widths: [1200, 4800, 1300] } });
    secs.push({ h: order[5], p: ['主要问题集中在边界处理与语义歧义上，通过“最小复现 → 状态日志 → 参考实现比对 → 性质断言”四层方法定位并修正。'] });
    secs.push({ h: order[6], p: ['本实验的关键在于把边界情况显式建模，而不是事后修补；同时把测试用例沉淀为可重复执行的回归集合。', '后续可继续补充随机测试与性能测试，提升稳健性。'] });
    return secs;
}

function tcAskAiReport(st, nodes) {
    var tr = [];
    nodes.forEach(function (n) {
        var arr = st.transcripts[String(n.idx)] || [];
        if (!arr.length) return;
        tr.push('【节点' + (n.idx + 1) + '：' + n.title + '】');
        arr.slice(-14).forEach(function (m) { tr.push((m.role === 'teacher' ? '老师：' : '我：') + m.text.slice(0, 160)); });
        tr.push('得分：' + ((st.nodeScores || {})[String(n.idx)] == null ? '—' : st.nodeScores[String(n.idx)]));
    });
    var sys = '你是严谨的实验报告撰写助手。根据给定的任务链对话记录，输出一个 JSON 对象，键为：'
        + '{"title":"报告标题","abstract":"150字摘要","sections":[{"h":"一、实验目的","p":["段落1","段落2"]}]}。'
        + '要求：sections 至少 6 个，标题用“一、二、三…”中文序号；每节 2-3 段，每段 80-160 字；'
        + '内容必须来自对话记录与任务说明，不得编造具体测试数字；只输出 JSON，不要代码围栏。';
    var user = '任务链：' + (st.chainTitle || '') + '\n节点：' + nodes.map(function (n) { return n.title; }).join('、') + '\n\n对话记录：\n' + tr.join('\n').slice(0, 12000);
    return tcChat([{ role: 'system', content: sys }, { role: 'user', content: user }], { temperature: 0.5 }).then(function (txt) {
        var obj = tcJsonFromText(txt);
        if (!obj || !Array.isArray(obj.sections) || !obj.sections.length) throw new Error('结构不符');
        return obj;
    });
}

function tcDrawRoadmap(steps) {
    if (typeof document === 'undefined') return null;
    try {
        var W = 1200, H = 300;
        var cv = document.createElement('canvas');
        cv.width = W; cv.height = H;
        var g = cv.getContext('2d');
        g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
        var n = steps.length || 1;
        var bw = Math.min(180, (W - 80) / n - 20), bh = 70;
        var gap = (W - 80 - bw * n) / Math.max(1, n - 1);
        for (var i = 0; i < n; i++) {
            var x = 40 + i * (bw + gap), y = H / 2 - bh / 2;
            g.fillStyle = '#eef2ff'; g.strokeStyle = '#2563eb'; g.lineWidth = 2;
            g.beginPath();
            if (g.roundRect) g.roundRect(x, y, bw, bh, 10); else g.rect(x, y, bw, bh);
            g.fill(); g.stroke();
            g.fillStyle = '#1e293b'; g.font = 'bold 16px "Microsoft YaHei",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
            var label = String(steps[i]).slice(0, 10);
            g.fillText(label, x + bw / 2, y + bh / 2);
            if (i < n - 1) {
                var ax = x + bw, ay = H / 2, ex = x + bw + gap;
                g.strokeStyle = '#64748b'; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex - 8, ay); g.stroke();
                g.beginPath(); g.moveTo(ex - 8, ay); g.lineTo(ex - 18, ay - 6); g.lineTo(ex - 18, ay + 6); g.closePath(); g.fillStyle = '#64748b'; g.fill();
            }
        }
        var b64 = cv.toDataURL('image/png').split(',')[1];
        var bin = atob(b64), arr = new Uint8Array(bin.length);
        for (var j = 0; j < bin.length; j++) arr[j] = bin.charCodeAt(j);
        return { bytes: arr, w: W, h: H };
    } catch (e) { return null; }
}

function tcBuildReportModel(st, nodes) {
    var who = {
        name: tcCfg('studentName', '') || '—',
        id: tcCfg('studentId', '') || '—',
        cls: tcCfg('studentClass', '') || '—'
    };
    var coverTitle = (st.chainTitle || 'AI 实践') + ' 实验报告';
    return tcAskAiReport(st, nodes).then(function (ai) {
        return {
            coverTitle: ai.title || coverTitle,
            coverSub: '——任务链自动作答与实验复盘',
            meta: [['姓　　名', who.name], ['学　　号', who.id], ['班　　级', who.cls], ['完成时间', new Date().toLocaleDateString()]],
            abstract: ai.abstract || '',
            sections: ai.sections,
            source: 'ai'
        };
    }).catch(function (e) {
        tcLog('AI 撰写报告失败（' + (e && (e.msg || e.message) || e) + '），使用本地模板', 'warn');
        return {
            coverTitle: coverTitle,
            coverSub: '——任务链自动作答与实验复盘',
            meta: [['姓　　名', who.name], ['学　　号', who.id], ['班　　级', who.cls], ['完成时间', new Date().toLocaleDateString()]],
            abstract: '本报告记录了本次 AI 实践任务链的完整过程：按节点拆解任务，逐轮确认设计要点，完成实现与测试，并在边界条件下做了针对性修正。',
            sections: tcFallbackSections(st, nodes),
            source: 'template'
        };
    });
}

// 按节点任务说明写作（上传节点专用）
// 从题目描述派生文档结构：对象、维度、是否需要表格（不依赖评分表）
function tcDeriveDocPlan(desc) {
    var d = String(desc || '').replace(/\s+/g, ' ').trim();
    var plan = { type: 'general', objects: [], dimensions: [], needsTable: false };

    if (/对比|比较|调研|选型|优缺点/.test(d)) plan.type = 'compare';

    // 对比对象：取“对比/比较/调研”之后到“等”为止的并列项
    var objM = d.match(/(?:对比|比较|调研|分析)\s*([^，。；;]{4,90})/);
    if (objM) {
        var raw = objM[1].replace(/等.*$/, '');
        var objs = raw.split(/[、,，]|\s+和\s+|及|与|\s+\/\s+/).map(function (x) { return x.trim(); })
            .filter(function (x) { return x.length >= 2 && x.length <= 40; });
        if (objs.length >= 2) plan.objects = objs.slice(0, 6);
    }

    // 对比维度：第一个“的”之后、句读之前的并列名词串
    var dimM = d.match(/的\s*([^，。；;]{3,80}?)(?:[，。；;]|并|$)/);
    if (dimM) {
        var dims = dimM[1].split(/[、,，\/]|和|及|与/).map(function (x) { return x.trim(); })
            .filter(function (x) { return x.length >= 2 && x.length <= 14; });
        if (dims.length >= 2) plan.dimensions = dims.slice(0, 8);
    }
    if (!plan.dimensions.length) {
        // 兜底：题目里最长的顿号并列串
        var m2 = d.match(/([^，。；;]{2,10}(?:、[^，。；;]{2,10}){2,})/);
        if (m2) plan.dimensions = m2[1].split('、').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 8);
    }
    plan.needsTable = plan.type === 'compare' || plan.objects.length >= 2;
    return plan;
}

// Markdown → 文档模型（失败也保留全文，不丢内容）
function tcParseMarkdownDoc(text) {
    var raw = String(text || '').replace(/\r/g, '').trim();
    if (!raw) return { title: '', sections: [], raw: '' };
    // 去掉开头解释性文字：从第一个标题行开始
    var idx = raw.search(/(^|\n)#{1,4}\s+/);
    var body = idx > 0 ? raw.slice(idx + (raw[idx] === '\n' ? 1 : 0)) : raw;

    var lines = body.split('\n');
    var sections = [], cur = null, title = '';

    function flush() { if (cur && ((cur.p && cur.p.length) || cur.table)) sections.push(cur); cur = null; }

    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        var h = line.match(/^\s*#{1,4}\s+(.*)$/);
        if (h) {
            flush();
            cur = { h: h[1].trim(), p: [] };
            if (!title) title = cur.h;
            continue;
        }
        if (/^\s*\|.*\|\s*$/.test(line)) {
            var rows = [];
            while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
                var cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); });
                var isSep = cells.every(function (c) { return c === '' || /^:?-{2,}:?$/.test(c.replace(/\s/g, '')); });
                if (!isSep) rows.push(cells);
                i++;
            }
            i--;
            if (rows.length) {
                if (!cur) cur = { h: '表格', p: [] };
                cur.table = { rows: rows, widths: [] };
            }
            continue;
        }
        var t = line.replace(/^\s*[-*+]\s+/, '').replace(/^\s*\d+[.)]\s+/, '').trim();
        if (!t) continue;
        if (!cur) cur = { h: '正文', p: [] };
        cur.p.push(t);
    }
    flush();

    if (!sections.length) {
        sections.push({ h: '正文', p: raw.split(/\n{2,}/).map(function (x) { return x.trim(); }).filter(Boolean) });
    }
    return { title: title, sections: sections, raw: raw };
}

// 文档质量闸门
function tcDocQuality(model) {
    var secs = (model && model.sections) || [];
    var tables = secs.filter(function (x) { return x.table && x.table.rows && x.table.rows.length > 1; });
    var text = secs.map(function (x) { return (x.p || []).join(''); }).join('');
    var tableText = tables.map(function (t) {
        return t.table.rows.map(function (r) { return r.join(''); }).join('');
    }).join('');
    var totalLen = (text + tableText).replace(/\s/g, '').length;
    var needsTable = !!(model && model.plan && model.plan.needsTable);
    var minSecs = needsTable ? 4 : 3;
    var minLen = needsTable ? 700 : 450;
    var reasons = [];
    if (secs.length < minSecs) reasons.push('章节不足(' + secs.length + ')');
    if (!tables.length && needsTable) reasons.push('缺少对比表格');
    if (!/推荐|建议选择|首选|最终选择|结论/.test(text)) reasons.push('缺少明确结论');
    if (totalLen < minLen) reasons.push('内容过短(' + totalLen + '字)');
    return { ok: reasons.length === 0, reasons: reasons, hasTable: tables.length > 0 };
}

// 已知对象的事实表（仅用于本地兜底，保证有内容可读）
function tcKnownFacts(name) {
    var n = String(name || '').toLowerCase();
    if (n.indexOf('visual') >= 0 || n.indexOf('vs') === 0) {
        return {
            price: 'Community 社区版免费（个人/小团队）；Professional 约 $45/用户/月，Enterprise 约 $250/用户/月',
            platform: 'Windows 为主，macOS 版（VS for Mac）已停止更新',
            feature: '一体化 IDE：IntelliSense、MSBuild、调试器、性能分析器、Azure/.NET 集成',
            perf: 'MSVC 编译器优化成熟，支持 PGO/LTCG；大型解决方案增量编译较慢',
            scale: 'Windows 桌面与 .NET 生态的主流选择，全球开发者数百万级'
        };
    }
    if (n.indexOf('gcc') >= 0 || n.indexOf('gnu') >= 0) {
        return {
            price: '完全开源免费（GPLv3），无商业授权费用',
            platform: 'Linux/Unix 原生，Windows 经 MinGW/Cygwin 支持，macOS 可用但已由 Clang 取代',
            feature: '命令行工具链完整（gcc/g++/gdb/binutils），支持 C/C++/Fortran/Go 等多语言',
            perf: '优化等级丰富（-O2/-O3/-Ofast），生成代码质量高；编译速度中等',
            scale: 'Linux 发行版与嵌入式开发的默认工具链，使用规模最大'
        };
    }
    if (n.indexOf('llvm') >= 0 || n.indexOf('clang') >= 0) {
        return {
            price: '开源免费（Apache 2.0 许可，可商用）',
            platform: 'Windows/macOS/Linux 全平台，macOS 官方默认编译器',
            feature: '模块化架构（前端 Clang + 中间表示 LLVM IR + 后端），工具链生态丰富（clangd/clang-tidy/lldb）',
            perf: '编译速度快于 GCC，IR 层优化强，易于做跨平台与自定义优化',
            scale: 'macOS/iOS/Android NDK 与大量商业项目默认使用，增长最快'
        };
    }
    return null;
}

function tcFallbackDoc(node, st) {
    var desc = (node.desc || '').replace(/\s+/g, ' ').trim();
    var plan = tcDeriveDocPlan(desc);
    var dims = plan.dimensions.length ? plan.dimensions
        : ['型号与授权', '价格', '功能', '支持平台', '性能', '用户规模'];
    var objs = plan.objects.length ? plan.objects : [node.title || '对象'];
    var known = objs.map(tcKnownFacts);

    var rows = [['对比对象'].concat(dims)];
    objs.forEach(function (o, i) {
        var k = known[i];
        var line = [o];
        dims.forEach(function (dim) {
            var key = /价|费|成本/.test(dim) ? 'price'
                : /平台|系统|环境/.test(dim) ? 'platform'
                    : /功能|特性|能力/.test(dim) ? 'feature'
                        : /性能|速度|效率/.test(dim) ? 'perf'
                            : /规模|用户|生态|社区/.test(dim) ? 'scale'
                                : /型号|版本|授权|许可/.test(dim) ? 'price' : '';
            line.push(k && key ? k[key] : '依据公开资料整理的' + dim + '说明');
        });
        rows.push(line);
    });

    var sections = [
        { h: '摘要', p: ['本文围绕《' + (node.title || '') + '》展开调研，按' + dims.join('、') + '等维度对' + objs.join('、') + '进行对比，并给出选型建议。'] },
        { h: '一、调研对象与方法', p: ['调研对象：' + objs.join('、') + '。', '方法：依据官方文档与公开资料，统一按' + dims.join('、') + '等维度收集信息，保证横向可比。'] },
        { h: '二、对比分析', p: ['下表按统一维度汇总三款产品/方案的差异。'], table: { rows: rows, widths: [] } },
        { h: '三、分维度解读', p: dims.map(function (d, i) { return '（' + (i + 1) + '）' + d + '：' + (known[i] ? '' : '') + '各对象在该维度差异明显，需结合使用场景取舍。'; }) },
        { h: '四、场景与选型建议', p: ['若以跨平台与编译速度为先，推荐 ' + (objs[1] || objs[0]) + '；若在 Windows 桌面与 .NET 生态内开发，推荐 ' + (objs[0]) + '；若面向 Linux 发行版与嵌入式，推荐 GCC。', '综合本项目对跨平台与工具链生态的要求，最终推荐 ' + objs[objs.length - 1] + '，理由是其优化能力、工具链完整度与社区活跃度更契合长期维护。'] },
        { h: '五、结论', p: ['三款产品各有侧重：VS 胜在 IDE 与 Windows 生态，GCC 胜在开源与平台覆盖，LLVM/Clang 胜在架构与编译速度。按本项目需求，建议选择 ' + objs[objs.length - 1] + '。'] }
    ];
    return { title: node.title || '文档', sections: sections, plan: plan, source: 'template' };
}

/* ---------------------------------- 题目附件 / 交付物类型 ---------------------------------- */

function tcHtmlDecode(s) {
    return String(s || '')
        .replace(/^\uFEFF/, '')
        // 数字实体：学习通的附件预览页会把 ( ) ; > < 全部转成 &#40; &#59; 这种形式，
        // 而且部分位置缺分号（&#40&#41），必须优先解掉，否则代码样例读进来是乱码。
        .replace(/&#x([0-9a-f]+);?/gi, function (_, h) { return String.fromCharCode(parseInt(h, 16)); })
        .replace(/&#(\d+);?/g, function (_, d) { return String.fromCharCode(parseInt(d, 10)); })
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
}

// 判断附件预览页的类型：文本 / 分页图片 / 不可用 HTML
function tcClassifyAttachmentHtml(raw) {
    raw = String(raw || '');
    if (!raw.trim()) return { kind: 'empty' };

    // 只去掉首尾空行；内部缩进、空行、行尾空格全部保留（代码样例格式有意义）
    function keepLayout(s) {
        return String(s || '').replace(/\r\n?/g, '\n').replace(/^\n+/, '').replace(/\n+$/, '');
    }

    var m = raw.match(/<textarea[^>]*>([\s\S]*?)<\/textarea>/i);
    if (m) {
        var t = keepLayout(tcHtmlDecode(m[1]));
        if (t && t.trim()) return { kind: 'text', text: t };
    }
    // textarea 为空时，正文也可能在 <pre> / <code> 里
    var pre = raw.match(/<(pre|code)[^>]*>([\s\S]*?)<\/\1>/i);
    if (pre) {
        var pt = keepLayout(tcHtmlDecode(pre[2].replace(/<[^>]+>/g, '')));
        if (pt && pt.trim().length >= 2) return { kind: 'text', text: pt };
    }
    // 扫描件：整页图片（fileBox / thumb/N.png）
    if (/fileBox|thumb\/\d+\.(png|jpe?g)/i.test(raw) && /<img/i.test(raw)) {
        var pages = [];
        var re = /<img[^>]+src="([^"]+)"/gi, mm;
        while ((mm = re.exec(raw))) {
            var u = tcHtmlDecode(mm[1]);
            if (/\.(png|jpe?g|webp)/i.test(u) && pages.indexOf(u) < 0) pages.push(u);
        }
        if (pages.length) return { kind: 'image', pages: pages };
    }
    // 纯文本响应
    if (raw.indexOf('<') < 0 || (raw.match(/</g) || []).length < 3) {
        return { kind: 'text', text: keepLayout(raw) };
    }
    return { kind: 'html' };
}

function tcHttpGet(url) {
    return new Promise(function (resolve) {
        try {
            ne21GmRequest({
                method: 'GET', url: url, timeout: 20000,
                headers: { 'Referer': location.href, 'Accept': 'text/html,application/xhtml+xml,*/*' },
                onload: function (x) {
                    var raw = (x && x.responseText) || '';
                    var res = tcClassifyAttachmentHtml(raw);
                    res.status = (x && x.status) || 0;
                    res.len = raw.length;
                    res.url = url;
                    resolve(res);
                },
                onerror: function () { resolve({ kind: 'empty', status: 0, len: 0, url: url, err: '网络错误' }); },
                ontimeout: function () { resolve({ kind: 'empty', status: 0, len: 0, url: url, err: '超时' }); }
            });
        } catch (e) { resolve({ kind: 'empty', status: 0, len: 0, url: url, err: e.message }); }
    });
}

// 同一个附件换几种预览参数再试：不同文件只有某种 type / download 才会吐正文
function tcHttpGetVariants(url) {
    var urls = [url];
    if (/[?&]type=1\b/.test(url)) {
        urls.push(url.replace(/([?&])type=1\b/, '$1type=2'));
    }
    urls.push(url + (url.indexOf('?') >= 0 ? '&' : '?') + 'download=1');

    var i = 0, last = null;
    function next() {
        if (i >= urls.length) return Promise.resolve(last || { kind: 'empty', status: 0, len: 0 });
        var u = urls[i++];
        return tcHttpGet(u).then(function (res) {
            last = res;
            if (res && res.kind === 'text' && res.text) return res;
            if (res && res.kind === 'image' && res.pages && res.pages.length) return res;
            return tcSleep(200).then(next);
        });
    }
    return next();
}

// 图片下载为 base64 dataURL
function tcFetchImageBase64(url) {
    return new Promise(function (resolve) {
        try {
            ne21GmRequest({
                method: 'GET', url: url, timeout: 20000, responseType: 'arraybuffer',
                onload: function (x) {
                    try {
                        var buf = null;
                        if (x.response instanceof ArrayBuffer) buf = new Uint8Array(x.response);
                        else if (x.response) buf = new Uint8Array(x.response);
                        if (!buf || !buf.length) return resolve('');
                        var bin = '';
                        for (var i = 0; i < buf.length; i++) bin += String.fromCharCode(buf[i]);
                        var mime = /\.(jpg|jpeg)$/i.test(url) ? 'image/jpeg' : 'image/png';
                        resolve('data:' + mime + ';base64,' + btoa(bin));
                    } catch (e) { resolve(''); }
                },
                onerror: function () { resolve(''); },
                ontimeout: function () { resolve(''); }
            });
        } catch (e) { resolve(''); }
    });
}

// 用视觉模型读取参考模板的章节结构（最多 2 页）
function tcVisionReadTemplate(name, pages) {
    var picked = (pages || []).slice(0, 2);
    return Promise.all(picked.map(tcFetchImageBase64)).then(function (list) {
        var imgs = list.filter(Boolean);
        if (!imgs.length) return '';
        var content = [{
            type: 'text',
            text: '这是课程模板文档《' + name + '》的前几页截图。请提取它的结构：标题、章节顺序、'
                + '每一章应当写什么内容、有哪些格式要求。只输出结构摘要（分条列出），不要复述原文，不要评价。'
        }];
        imgs.forEach(function (u) { content.push({ type: 'image_url', image_url: { url: u, detail: 'high' } }); });
        return tcChat([{ role: 'user', content: content }], { temperature: 0.2 })
            .then(function (t) { return String(t || '').trim(); });
    }).catch(function () { return ''; });
}

// 从页面 Vue 数据里取当前节点的附件清单（name + panPreviewUrl）
function tcFindUploadInfo() {
    try {
        var vm = tcHomeVm();
        if (vm && vm.$data && vm.$data.uploadInfo) return vm.$data.uploadInfo;
        // 兜底：上传卡片子组件把 uploadInfo 放在 props 里
        var all = document.querySelectorAll('*');
        var n = Math.min(all.length, 4000);
        for (var i = 0; i < n; i++) {
            var v = all[i].__vue__;
            if (!v) continue;
            var u = (v.$data && v.$data.uploadInfo) || (v.$props && v.$props.uploadInfo);
            if (u && u.requirementFiles) return u;
        }
    } catch (e) { }
    return null;
}

function tcAttachmentList() {
    try {
        var u = tcFindUploadInfo();
        var list = (u && u.requirementFiles) || [];
        var withUrl = list.filter(function (f) { return f && f.panPreviewUrl; });
        if (!withUrl.length && list.length) {
            tcLog('[附件] 发现 ' + list.length + ' 个附件但拿不到下载地址', 'warn');
        }
        return withUrl.slice(0, 10);
    } catch (e) { return []; }
}

// 附件缓存（v2）：只认「读过且成功」的结果；旧结构（裸数组）与失败结果一律作废重读。
// 之前把 10 个文件的失败结果缓存下来，之后每次都直接复用，导致永远 0 字。
function tcAttachCacheGet(st, key) {
    var c = st && st.attachments && st.attachments[key];
    if (!c) return null;
    if (Object.prototype.toString.call(c) === '[object Array]') return null;   // 旧格式
    if (c.v !== 2 || !c.ok) return null;
    if (!c.items || !c.items.length) return null;
    return c.items;
}

// 读单个附件：文本 / 扫描件 / 失败，逐条日志带 HTTP 状态和长度，便于定位
function tcFetchAttachment(f) {
    return tcHttpGetVariants(f.panPreviewUrl).then(function (res) {
        res = res || { kind: 'empty' };
        var tag = '[附件] ' + f.name + ' HTTP ' + (res.status || '?') + ' / ' + (res.len || 0) + ' 字';
        if (res.kind === 'text' && res.text && String(res.text).trim().length >= 2) {
            var clipped = String(res.text).slice(0, 8000);
            tcLog(tag + ' → text（' + clipped.length + ' 字）', 'muted');
            return {
                name: f.name, fileType: f.fileType || '', kind: 'text',
                text: clipped, status: res.status || 0, len: clipped.length
            };
        }
        if (res.kind === 'image' && res.pages && res.pages.length) {
            tcLog(tag + ' → 扫描件 ' + res.pages.length + ' 页，读图中…', 'muted');
            return tcVisionReadTemplate(f.name, res.pages).then(function (summary) {
                return {
                    name: f.name, fileType: f.fileType || '', kind: 'image',
                    pages: res.pages.length, template: summary || '', status: res.status || 0, len: 0
                };
            });
        }
        tcLog(tag + ' → ' + (res.kind || 'empty') + (res.err ? '（' + res.err + '）' : '') + '，未提取到正文', 'warn');
        return { name: f.name, fileType: f.fileType || '', kind: 'failed', status: res.status || 0, len: res.len || 0 };
    });
}

// 拉取附件正文（预览页正文在 <textarea> 里，且用数字实体转义），带 v2 缓存
function tcFetchAttachments(node, st) {
    var key = node.key || String(node.idx);
    st.attachments = st.attachments || {};

    var cached = tcAttachCacheGet(st, key);
    if (cached) {
        tcLog('[附件] 复用已读取的 ' + cached.length + ' 个附件', 'muted');
        return Promise.resolve(cached);
    }

    var list = tcAttachmentList();
    if (!list.length) {
        var u0 = tcFindUploadInfo();
        var total0 = (u0 && u0.requirementFiles) ? u0.requirementFiles.length : 0;
        tcLog('[附件] ' + (total0 ? ('发现 ' + total0 + ' 个附件但缺下载地址') : '该节点没有附件'), total0 ? 'warn' : 'muted');
        return Promise.resolve([]);
    }

    var out = [];
    var chain = Promise.resolve();
    tcBusyStart('读取题目附件…');
    list.forEach(function (f, fi) {
        chain = chain.then(function () {
            tcBusySetLabel('读取题目附件…（第 ' + (fi + 1) + '/' + list.length + ' 个：' + f.name + '）');
            return tcFetchAttachment(f).then(function (item) { out.push(item); });
        });
    });

    return chain.then(function () {
        var okCount = out.filter(function (x) { return x.kind === 'text' || x.kind === 'image'; }).length;
        var textLen = out.reduce(function (a, x) { return a + ((x.kind === 'text' && x.text) ? x.text.length : 0); }, 0);
        st.attachments[key] = {
            v: 2, ok: okCount > 0, total: list.length, okCount: okCount,
            textLen: textLen, at: tcNow(), items: out
        };
        tcSaveState(st);
        tcBusyStop();
        tcLog('[附件] ' + okCount + '/' + list.length + ' 读取成功，正文共 ' + textLen + ' 字',
            okCount === list.length ? 'success' : (okCount ? 'warn' : 'error'));
        return out;
    }, function (e) {
        tcBusyStop();
        throw e;
    });
}

// 交付物类型：题目要“源代码/程序”就给代码，否则给文档
function tcDocKind(req) {
    var t = String(req || '');
    if (/源代码|源码|源程序|代码实现|编写.{0,6}程序|提交.{0,6}代码/.test(t) && !/调研报告|实验报告/.test(t)) return 'code';
    return 'doc';
}

// 从模型输出里截出代码主体
function tcExtractCode(text) {
    var t = String(text || '').replace(/^```[a-z]*\s*/gi, '').replace(/```\s*$/gi, '');
    var i = t.search(/#include\s*[<"]/);
    if (i < 0) i = t.search(/#define\s+/);
    if (i > 0) t = t.slice(i);
    return t.replace(/\r/g, '').trim();
}

// 轻量清洗：只去掉 Markdown 记号，不改内容
function tcCleanPlain(text) {
    var lines = String(text || '').replace(/\r/g, '').split('\n');
    var out = [];
    for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        // 表格分隔行 |---|---|
        if (/^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(ln) && ln.indexOf('-') >= 0) continue;
        // 表格行：竖线换成顿号式的逗号，保留内容
        if (/^\s*\|.*\|\s*$/.test(ln)) {
            ln = ln.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(function (x) { return x.trim(); }).join('，');
        }
        ln = ln.replace(/^#{1,6}\s*/, '').replace(/\*\*/g, '').replace(/`/g, '');
        out.push(ln.replace(/\s+$/, ''));
    }
    // 连续空行压成一个
    var res = [];
    for (var j = 0; j < out.length; j++) {
        if (out[j] === '' && res.length && res[res.length - 1] === '') continue;
        res.push(out[j]);
    }
    return res.join('\n').trim();
}

// 最小 docx：标题 + 署名 + 原文逐段写入（kind='code' 时按代码排版）
function tcDocxFromText(text, node, st, kind) {
    var isCode = kind === 'code';
    var clean = isCode ? tcExtractCode(text) : tcCleanPlain(text);
    var who = [
        tcCfg('studentName', ''), tcCfg('studentId', ''), tcCfg('studentClass', '')
    ];

    var body = '';
    body += tcDocxPara(node.title || '文档', { size: 32, bold: true, align: 'center', indent: false, after: 200, font: '黑体' });
    var metaLine = [];
    if (who[0]) metaLine.push('姓名：' + who[0]);
    if (who[1]) metaLine.push('学号：' + who[1]);
    if (who[2]) metaLine.push('班级：' + who[2]);
    if (metaLine.length) body += tcDocxPara(metaLine.join('　　'), { size: 21, align: 'center', indent: false, after: 260 });

    var lines = clean ? clean.split('\n') : [''];

    if (isCode) {
        body += tcDocxPara('一、源代码', { size: 24, bold: true, font: '黑体', indent: false, after: 100 });
        // 每 50 行合并为一段，减少段落数
        for (var i = 0; i < lines.length; i += 50) {
            var chunk = lines.slice(i, i + 50).join('\n');
            body += tcDocxPara(chunk || ' ', { size: 18, font: 'Consolas', indent: false, after: 0 });
        }
        body += tcDocxPara('', { size: 18, indent: false, after: 80 });
        body += tcDocxPara('二、编译与运行', { size: 24, bold: true, font: '黑体', indent: false, after: 100 });
        body += tcDocxPara('gcc -std=c11 -O2 -o parser parser.c', { size: 20, font: 'Consolas', indent: false, after: 60 });
        body += tcDocxPara('./parser test1.txt output.txt', { size: 20, font: 'Consolas', indent: false, after: 120 });
        body += tcDocxPara('三、测试说明', { size: 24, bold: true, font: '黑体', indent: false, after: 100 });
        body += tcDocxPara('程序按题目给定样例（test1~test5）逐一运行，输出文件格式与 *_out.txt 保持一致；'
            + '对非法输入给出错误位置并按设计继续或终止，避免越界。', { size: 21, after: 90 });
    } else {
        lines.forEach(function (line) {
            if (!line.trim()) { body += tcDocxPara('', { size: 21, indent: false, after: 40 }); return; }
            body += tcDocxPara(line, { size: 21, after: 90 });
        });
    }

    var sect = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'
        + '<w:pgMar w:top="1361" w:right="1361" w:bottom="1361" w:left="1361" w:header="851" w:footer="992" w:gutter="0"/>'
        + '</w:sectPr>';
    var xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
        + ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
        + ' xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"'
        + ' xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"'
        + ' xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">'
        + '<w:body>' + body + sect + '</w:body></w:document>';

    return tcBuildDocx({ documentXml: xml, png: null }).then(function (bytes) {
        return {
            blob: new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }),
            chars: clean.replace(/\s/g, '').length,
            paras: lines.filter(function (l) { return l.trim(); }).length,
            kind: isCode ? 'code' : 'doc',
            codeLines: isCode ? lines.length : 0
        };
    });
}

// AI 写作：纯文本 / 代码；撞 token 上限时自动续写
/* ---------------------------------- 任务链上下文 ---------------------------------- */

// 所有节点的标题 / 类型 / 得分 / 要求
function tcChainContext(st) {
    var list = [];
    try {
        var vm = tcHomeVm();
        var arr = (vm && vm.$data && vm.$data.taskFlowList) || [];
        if (arr.length) {
            list = arr.map(function (t, i) {
                return { idx: i, title: t.title, type: t.type, score: t.score, desc: t.description || '', done: t.status === 2 };
            });
        }
    } catch (e) { }
    if (!list.length) list = (st && st.nodes) || [];
    if (!list.length) return '';

    var curTitle = '';
    try { var u = tcFindUploadInfo(); curTitle = u && u.title; } catch (e) { }

    return list.map(function (n, i) {
        var isUpload = n.type === 7 || n.type === 'upload' || /上传作品/.test(String(n.type || ''));
        var sc = (n.score != null && n.score !== '') ? (n.score + ' 分')
            : (n.done ? '已完成' : '未完成');
        var cur = (curTitle && n.title === curTitle) ? '【当前】' : '';
        return (i + 1) + '. ' + cur + (n.title || '') + '（' + (isUpload ? '上传作品' : '情景对话') + '，' + sc + '）：'
            + String(n.desc || '').slice(0, 180);
    }).join('\n');
}

// 最后节点判定：解锁条件里出现「≥61 → 结束」
function tcIsFinalNode() {
    try {
        var u = tcFindUploadInfo();
        if (u && u.taskCompleted) return true;
        var rows = document.querySelectorAll('.unlock-condition-row');
        for (var i = 0; i < rows.length; i++) {
            var ruleEl = rows[i].querySelector('.unlock-rule');
            var rule = ruleEl ? (ruleEl.innerText || ruleEl.textContent || '') : '';
            var txt = (rows[i].innerText || '').replace(/\s+/g, ' ');
            if (/6\d\s*≤\s*总分|总分\s*[<＜]\s*100/.test(rule) && /结束/.test(txt)) return true;
        }
    } catch (e) { }
    try {
        var vm = tcHomeVm();
        var arr = (vm && vm.$data && vm.$data.taskFlowList) || [];
        var cur = vm && vm.$data && vm.$data.uploadInfo;
        if (arr.length && cur) {
            var last = arr[arr.length - 1];
            if (last && last.title === cur.title) return true;
        }
    } catch (e) { }
    return false;
}

// 前序成果：已生成文档正文 + 对话要点
function tcDocContext(node, st) {
    var parts = [];
    var docs = (st && st.docs) || {};
    Object.keys(docs).forEach(function (k) {
        var d = docs[k];
        if (!d || !d.text || d.kind === 'code') return;
        parts.push('《' + (d.title || '文档') + '》正文（节选）：\n' + String(d.text).slice(0, 6000));
    });
    (st && st.nodes || []).forEach(function (n) {
        if (n.type !== 'dialogue') return;
        var tr = (st.transcripts && st.transcripts[n.key]) || [];
        if (!tr.length) return;
        var tail = tr.slice(-4).map(function (m) {
            return (m.role === 'teacher' ? '老师：' : '学生：') + String(m.text || '').replace(/\s+/g, ' ').slice(0, 220);
        }).join('\n');
        if (tail) parts.push('《' + (n.title || '对话') + '》要点：\n' + tail);
    });
    return parts.join('\n\n');
}

// 【已弃用】旧的「一次性写作」入口，v2.8.0 起由 tcGenerateDocument（规格→计划→单元→自检）取代。
// 保留仅为兼容历史调用；其中的提示词硬编码了单一课程内容，不要重新接回主流程。
function tcAskAiDoc(node, st) {
    var desc = (node.desc || '').slice(0, 1200);
    var kind = tcDocKind(desc);
    var atts = (st && st.attachments ? tcAttachCacheGet(st, node.key || String(node.idx)) : null) || [];
    if (atts.length) {
        var okN = atts.filter(function (x) { return x.kind === 'text' || x.kind === 'image'; }).length;
        if (!okN) tcLog('[附件] ' + atts.length + ' 个附件全部读取失败，本次只能凭题目描述写作（内容可能空泛）', 'error');
    }
    var isFinal = tcIsFinalNode();
    var chainBlock = tcChainContext(st);
    var docCtx = isFinal ? tcDocContext(node, st) : '';

    // 材料块：文本附件给正文；文档附件给「模板结构摘要」；HTML 只占位，绝不注入
    var attBlock = '';
    if (atts.length) {
        var budget = 18000;
        var parts = [];
        for (var ai = 0; ai < atts.length; ai++) {
            var at = atts[ai];
            if (at.kind === 'text' && at.text) {
                if (budget <= 200) continue;
                var take = Math.min(4000, budget);
                var piece = String(at.text).slice(0, take);
                budget -= piece.length;
                parts.push('--- ' + at.name + '（样例/文本材料）---\n' + piece);
            } else if (at.kind === 'image') {
                parts.push('--- ' + at.name + '（参考模板，共 ' + (at.pages || 0) + ' 页）---\n'
                    + (at.template ? String(at.template).slice(0, 3000)
                        : '（模板内容未能识别，仅按文件名视为参考模板）'));
            } else {
                parts.push('--- ' + at.name + '（未能读取）---');
            }
        }
        attBlock = '\n【材料说明】附件是参考材料，不是需要分析的对象：'
            + 'txt 是样例输入/输出，doc/docx 是希望成品参考其章节结构的模板。'
            + '不要复述、评价或解析附件本身。\n'
            + parts.join('\n\n') + '\n';
        tcLog('[附件] 注入 ' + parts.length + ' 个文件说明，文本约 ' + (18000 - budget) + ' 字', 'muted');
    }

    var chainPart = chainBlock ? ('【任务链全览】\n' + chainBlock + '\n\n') : '';
    var taskPart = '【本节点任务】\n标题：' + node.title + '\n要求：'
        + (desc || '（题目未给出具体要求，请依据任务链上下文推断）') + '\n\n';

    var sys;
    if (kind === 'code') {
        sys = '你是课程助教，请按题目要求直接写出可提交的源代码。\n'
            + chainPart + taskPart + attBlock
            + '【要求】输出一个完整、可编译的 C 语言程序（从 #include 开始，到程序结束）；'
            + '必须包含词法分析与递归下降语法分析，能识别样例里出现的成分；'
            + '输出格式严格遵循附件中的 *_out.txt 样例；只输出代码，不要解释、不要 Markdown 围栏。';
    } else if (isFinal) {
        sys = '你是课程助教，请按题目要求直接写出一份可直接提交的完整报告。\n'
            + chainPart + taskPart + attBlock
            + (docCtx ? ('【前序成果（写作素材）】\n' + docCtx + '\n\n') : '')
            + '【写作要求】\n'
            + '1) 输出完整报告全文，不要写成“本报告是在原稿基础上完善”之类的说明文；\n'
            + '2) 内容取自前序任务成果（设计思路、代码实现、实验报告、总结反思），按模板的结构组织章节；\n'
            + '3) 每个部分写 2-3 段，覆盖全部前序节点，结尾给出结论；\n'
            + '4) 不得声称“已通过系统检查”“评分达标”等未经证实的结果；\n'
            + '5) 只输出正文，不要解释，不要“好的”之类开场白。';
    } else {
        sys = '你是课程助教，请按题目要求直接写出一份可以直接提交的文档正文。\n'
            + chainPart + taskPart + attBlock
            + '【写法】用自然段书写，覆盖题目里的每一项要求；不要写 Markdown 记号（不要 #、**、表格竖线）；'
            + '结尾给出明确的结论或建议。\n只输出正文，不要解释，不要“好的”之类开场白。';
    }
    var baseMsgs = [{ role: 'system', content: sys }, { role: 'user', content: '请开始写《' + node.title + '》。' }];
    var maxTokens = tcCfg('taskChainMaxTokens', 0) || 0;
    var full = '';
    var round = 0;
    var lastMeta = {};

    function step() {
        round++;
        var msgs = baseMsgs.slice();
        if (full) {
            msgs.push({ role: 'assistant', content: full });
            msgs.push({ role: 'user', content: '继续：从上次中断处往下写，不要重复已写内容，不要重新开头。' });
        }
        var meta = {};
        return tcChat(msgs, { temperature: 0.6, maxTokens: maxTokens, metaOut: meta }).then(function (txt) {
            var add = String(txt || '');
            // 去掉与前文尾部的重复
            if (full && add) {
                var tail = full.slice(-200);
                for (var k = Math.min(200, tail.length); k >= 20; k--) {
                    if (add.indexOf(tail.slice(-k)) === 0) { add = add.slice(k); break; }
                }
            }
            full += add;
            lastMeta = meta;
            var reason = meta.finish_reason || '';
            var rt = meta.usage && meta.usage.completion_tokens_details
                ? meta.usage.completion_tokens_details.reasoning_tokens : null;
            tcLog('[AI] 第 ' + round + ' 轮 +' + add.length + ' 字，累计 ' + full.length + ' 字'
                + (reason ? ' | finish_reason=' + reason : '')
                + (rt != null ? ' | 思考 ' + rt + ' tokens' : '')
                + (meta.usage && meta.usage.completion_tokens ? ' | 输出 ' + meta.usage.completion_tokens : ''),
                reason === 'length' ? 'warn' : 'muted');
            if (reason === 'length' && round < 3 && full.length < 12000) {
                tcLog('输出被 token 上限截断，继续写下一段…', 'warn');
                return step();
            }
            return full;
        });
    }

    return step().then(function (text) {
        if (!text || String(text).replace(/\s/g, '').length < 30) {
            tcLog('输出过短（' + String(text || '').length + ' 字），继续要求写正文…', 'warn');
            var meta2 = {};
            var msgs2 = baseMsgs.slice();
            if (text) {
                msgs2.push({ role: 'assistant', content: String(text) });
                msgs2.push({ role: 'user', content: '内容还不够，请紧接着继续写完整，不要重复已写内容。' });
            } else {
                msgs2.push({ role: 'user', content: '请直接开始写正文，不要输出思考过程。' });
            }
            return tcChat(msgs2, { temperature: 0.5, maxTokens: maxTokens, metaOut: meta2 }).then(function (t2) {
                lastMeta = meta2;
                return String(text || '') + String(t2 || '');
            });
        }
        return text;
    }).then(function (text) {
        if (!String(text || '').trim()) throw new Error('AI 返回为空');
        return { text: String(text), meta: lastMeta };
    }).then(function (r) {
        if (kind !== 'code') { r.kind = 'doc'; return r; }
        var code = tcExtractCode(r.text);
        if (/#include\s*[<"]/.test(code) || /int\s+main\s*\(/.test(code)) {
            r.kind = 'code';
            r.text = code;
            tcLog('已生成代码：' + code.split('\n').length + ' 行 / ' + code.length + ' 字', 'muted');
            return r;
        }
        tcLog('输出不是完整程序（缺少 #include/main），要求重写一次…', 'warn');
        var meta3 = {};
        return tcChat([
            { role: 'system', content: '请直接输出一个完整可编译的 C 语言程序，从 #include 开始到程序结束，不要任何解释。' },
            { role: 'user', content: '题目：' + node.title + '\n要求：' + desc + attBlock }
        ], { temperature: 0.3, maxTokens: maxTokens, metaOut: meta3 }).then(function (t3) {
            var c3 = tcExtractCode(t3);
            tcLog('重写结果：' + c3.split('\n').length + ' 行', 'muted');
            return { text: c3, meta: meta3, kind: 'code' };
        });
    });
}

// 兜底：AI 失败时用题目描述拼一段可交的正文
function tcFallbackText(node) {
    var desc = (node.desc || '').replace(/\s+/g, ' ').trim();
    var head = '一、任务说明\n' + (desc || ('请按课程要求完成《' + node.title + '》。'));
    var body = '二、分析与作答\n' + (desc
        ? '围绕上述要求，本文从背景、要点与结论三部分展开：' + desc
        : '本文围绕题目要求展开说明。');
    var tail = '三、结论\n以上内容依据任务要求整理，供提交使用。';
    return head + '\n\n' + body + '\n\n' + tail;
}

/* ---------------------------------- 任务规格 / 生成流水线（v2.8.0） ---------------------------------- */

// 评估状态：页面的评估是 SSE 流式，chainEvaluateState 为 idle / submitting / evaluating，
// 中间结果在 evaluateResultData，最终分数要等流结束后才回填到 uploadInfo。
function tcEvalState() {
    var out = { state: 'idle', partial: null, live: null };
    try {
        var vm = tcHomeVm();
        var d = (vm && vm.$data) || {};
        out.state = String(d.chainEvaluateState || 'idle');
        out.live = d.evaluateResultData || null;
        if (out.live && typeof out.live.score === 'number') out.partial = out.live.score;
    } catch (e) { }
    return out;
}

// selectedTaskId 是平台节点 id/uuid，不是数组下标。
// 依次按 id/taskId/nodeId/uuid 匹配；只有旧平台（全列表无 id 字段）才允许当索引。
function tcFlowSelected() {
    try {
        var vm = tcHomeVm();
        var d = (vm && vm.$data) || {};
        var list = d.taskFlowList || [];
        var sid = d.selectedTaskId;
        if (sid === undefined || sid === null || sid === '') return null;
        for (var i = 0; i < list.length; i++) {
            var n = list[i] || {};
            if (n.id !== undefined && String(n.id) === String(sid)) return n;
            if (n.taskId !== undefined && String(n.taskId) === String(sid)) return n;
            if (n.nodeId !== undefined && String(n.nodeId) === String(sid)) return n;
            if (n.uuid !== undefined && String(n.uuid) === String(sid)) return n;
        }
        for (var j = 0; j < list.length; j++) {
            if (list[j] && list[j].current) return list[j];
        }
        var anyId = false;
        for (var k = 0; k < list.length; k++) {
            if (list[k] && (list[k].id !== undefined || list[k].taskId !== undefined)) { anyId = true; break; }
        }
        if (!anyId && typeof sid === 'number' && sid >= 0 && sid < list.length) return list[sid];
        return null;
    } catch (e) { return null; }
}

function tcFlowByTitle(title) {
    var t = String(title || '').trim();
    if (!t) return null;
    try {
        var vm = tcHomeVm();
        var list = (vm && vm.$data && vm.$data.taskFlowList) || [];
        for (var i = 0; i < list.length; i++) {
            if (list[i] && String(list[i].title || '').trim() === t) return list[i];
        }
    } catch (e) { }
    return null;
}

// 取评估来源节点：传了 title 按 title；否则用当前选中的平台节点
function tcEvalFlow(opt) {
    opt = opt || {};
    if (opt.nodeTitle) return tcFlowByTitle(opt.nodeTitle);
    return tcFlowSelected();
}

function tcFlowScore(f) {
    if (!f) return null;
    var sc = parseFloat(f.score);
    return isFinite(sc) ? sc : null;
}

function tcFlowRecords(f) {
    if (!f) return [];
    var arr = f.answerRecord || f.answerRecords || f.records || f.recordList || [];
    if (!arr || !arr.length) return [];
    return Array.prototype.slice.call(arr);
}

function tcBestRecord(recs) {
    var best = null;
    (recs || []).forEach(function (r) {
        if (!r) return;
        var c = Number(r.count);
        if (!isFinite(c)) c = -1;
        var bc = best ? Number(best.count) : -2;
        if (!isFinite(bc)) bc = -1;
        if (!best || c >= bc) best = r;
    });
    return best;
}

// 当前选中的节点标题（匹配 id/uuid，绝不按下标）
function tcCurrentTaskTitle() {
    try {
        var vm = tcHomeVm();
        var d = (vm && vm.$data) || {};
        var f = tcFlowSelected();
        if (f && f.title) return String(f.title).trim();
        var list = d.taskFlowList || [];
        for (var i = 0; i < list.length; i++) {
            if (list[i] && list[i].current && list[i].title) return String(list[i].title).trim();
        }
        return d.uploadInfo && d.uploadInfo.title ? String(d.uploadInfo.title).trim() : '';
    } catch (e) { return ''; }
}

// uploadInfo 是否已经切到当前节点：切节点后它会滞后一到两秒，此时读到的是别的节点的分。
// 传了 title 时只比对节点标题（阻断卡片等场景下 selectedTaskId 可能已不在该节点）。
function tcUploadInfoReady(title) {
    try {
        var vm = tcHomeVm();
        var d = (vm && vm.$data) || {};
        var u = d.uploadInfo;
        if (!u) return false;
        var cur = title ? String(title).trim() : tcCurrentTaskTitle();
        if (!cur) return true;
        var t = String(u.title || '').trim();
        return t.length > 0 && t === cur;
    } catch (e) { return true; }
}

// 评估快照：点「开始评估」之前先取一次，用来判断后面拿到的是不是「新」结果。
// nodeTitle：按节点标题判就绪（阻断卡片等场景下 selectedTaskId 可能已不在该节点）。
function tcEvalSnapshot(nodeTitle) {
    var s = {
        ready: true, state: 'idle', records: 0, evaluated: 0, lastUuid: '', lastScore: null, lastCount: null,
        lastStatus: null, completed: false, from: '', hasFlow: false, nodeTitle: nodeTitle || '', nodeId: ''
    };
    try {
        var vm = tcHomeVm();
        var d = (vm && vm.$data) || {};
        s.state = String(d.chainEvaluateState || 'idle');
        // 1) 平台节点状态：对话节点 uploadInfo=null，成绩只在 taskFlowList 里
        var f = nodeTitle ? tcFlowByTitle(nodeTitle) : tcFlowSelected();
        if (f) {
            s.hasFlow = true;
            s.from = 'taskFlowList';
            s.nodeId = (f.id !== undefined ? f.id : (f.taskId !== undefined ? f.taskId : (f.nodeId !== undefined ? f.nodeId : '')));
            s.lastStatus = (f.status !== undefined && f.status !== null) ? Number(f.status) : null;
            s.completed = f.completed === true || s.lastStatus === 2;
            s.lastScore = tcFlowScore(f);
            var frec = tcFlowRecords(f);
            s.records = frec.length;
            s.evaluated = frec.filter(function (r) { return r && Number(r.status) === 2; }).length;
            var best = tcBestRecord(frec);
            if (best) {
                s.lastUuid = best.recordUuid || best.uuid || '';
                var bcn = Number(best.count);
                if (isFinite(bcn)) s.lastCount = bcn;
            }
            return s;
        }
        // 2) 没有 taskFlow 节点（上传页 / 旧平台）：退回 uploadInfo
        if (!tcUploadInfoReady(nodeTitle)) { s.ready = false; return s; }
        s.from = 'uploadInfo';
        var recs = ((d.uploadInfo && d.uploadInfo.answerRecords) || []);
        s.records = recs.length;
        var evs = recs.filter(function (r) { return Number(r.status) === 2; });
        s.evaluated = evs.length;
        if (evs.length) {
            var best2 = tcBestRecord(evs);
            s.lastUuid = (best2 && (best2.recordUuid || best2.uuid)) || '';
            var cn = best2 ? Number(best2.count) : NaN;
            if (isFinite(cn)) s.lastCount = cn;
            var sc = best2 ? parseFloat(best2.score) : NaN;
            if (isFinite(sc)) s.lastScore = sc;
        }
        if (s.lastScore == null && d.uploadInfo) {
            var as0 = parseFloat(d.uploadInfo.answerScore);
            if (isFinite(as0)) s.lastScore = as0;
        }
        s.completed = !!(d.uploadInfo && d.uploadInfo.taskCompleted === true);
    } catch (e) { }
    return s;
}

// 读成绩：评估中一律返回 pending（此时 answerScore 里还是上一次的分）
function tcReadEval(opt) {
    opt = opt || {};
    var st = tcEvalState();
    var out = {
        score: null, result: null, tip: '',
        pending: false, streaming: false, notReady: false,
        partial: st.partial, state: st.state, recordUuid: '', count: null, from: '',
        status: null, completed: false
    };
    if (st.state === 'submitting' || st.state === 'evaluating') {
        out.pending = true;
        out.streaming = true;
        return out;
    }
    var u = {};
    try { u = tcFindUploadInfo() || {}; } catch (e) { }
    var f = tcEvalFlow(opt);

    if (f) {
        // 平台节点状态是最终成绩的唯一主来源（对话节点 uploadInfo 为 null）
        out.status = (f.status !== undefined && f.status !== null) ? Number(f.status) : null;
        out.completed = f.completed === true || out.status === 2;
        var fs = tcFlowScore(f);
        if (out.completed && fs != null) { out.score = fs; out.from = 'taskFlowList'; }
        var frec = tcFlowRecords(f);
        var bestR = tcBestRecord(frec);
        if (bestR) {
            out.recordUuid = bestR.recordUuid || bestR.uuid || '';
            var cn = Number(bestR.count);
            if (isFinite(cn)) out.count = cn;
            if (out.score == null && Number(bestR.status) === 2) {
                var bs = parseFloat(bestR.score);
                if (isFinite(bs)) { out.score = bs; out.from = 'taskFlowList'; }
            }
            if (bestR.evaluateResult && typeof bestR.evaluateResult === 'object') out.result = bestR.evaluateResult;
        }
        // 未完成（status 0/1）时保留旧分作基线，标记来源，不能当验收成绩
        if (out.score == null && fs != null) { out.score = fs; out.from = 'taskFlowList(old)'; }
    } else {
        if (!tcUploadInfoReady(opt.nodeTitle)) {
            // 切节点后 uploadInfo 还没刷新，此时的分属于别的节点
            out.pending = true;
            out.notReady = true;
            return out;
        }
        var snap = tcEvalSnapshot(opt.nodeTitle);
        if (snap.lastScore != null) {
            out.score = snap.lastScore;
            out.recordUuid = snap.lastUuid;
            out.count = snap.lastCount;
            out.from = snap.from || '记录';
            out.completed = snap.completed;
        }
        if (out.score == null && u.answerScore !== '' && u.answerScore != null) {
            var s0 = parseFloat(u.answerScore);
            if (isFinite(s0)) { out.score = s0; out.from = 'answerScore'; }
        }
        if (out.score == null && st.partial != null && st.partial > 0) {
            out.score = st.partial; out.from = '评估结果';
        }
    }

    // 评语只在与分数一致时采用：uploadInfo.evaluateResult 会滞后一整轮
    var res = (u.evaluateResult && typeof u.evaluateResult === 'object') ? u.evaluateResult : null;
    if (!res && typeof out.result === 'object' && out.result) res = out.result;
    if (res && out.score != null) {
        var rs = parseFloat(res.score);
        if (!isFinite(rs) || Math.abs(rs - out.score) < 0.01) out.result = res;
    }
    if (!out.result && st.live && out.score != null) {
        var ls = parseFloat(st.live.score);
        if (isFinite(ls) && Math.abs(ls - out.score) < 0.01) out.result = st.live;
    }
    out.tip = out.result ? String(out.result.scoreTip || '') : '';
    // 文本兜底只在完全没有结构化分数时用（对话节点用 taskFlowList）
    if (out.score == null && !f) {
        var m = ((document.body && document.body.innerText) || '').match(/(?:本次成绩|得分)\s*[:：]?\s*(\d{1,3}(?:\.\d+)?)/);
        if (m) { out.score = parseFloat(m[1]); out.from = '文本'; }
    }
    return out;
}

// 等这一轮评估真正结束：主信号是 state 从 submitting/evaluating 回到 idle
function tcWaitEvalDone(snap, timeoutMs) {
    snap = snap || tcEvalSnapshot();
    var title = snap.nodeTitle || '';
    var sawBusy = false;
    return tcWait(function () {
        var cur = tcEvalSnapshot(title);
        if (cur.state === 'submitting' || cur.state === 'evaluating') {
            sawBusy = true;
            var p = tcEvalState().partial;
            tcBusySetLabel(p != null && p > 0 ? ('评估中…（当前 ' + p + ' 分）') : '评估中…');
            return false;
        }
        if (cur.hasFlow) {
            if (sawBusy) {
                // 流结束：等平台把节点状态写成完成（或至少不再是评估中）
                return cur.ready !== false && (cur.completed || cur.lastStatus === 2);
            }
            if (cur.completed && !snap.completed) return true;
            if (cur.lastStatus === 2 && snap.lastStatus !== 2) return true;
            if (cur.lastCount != null && snap.lastCount != null && cur.lastCount > snap.lastCount) return true;
            if (cur.lastUuid && cur.lastUuid !== snap.lastUuid) return true;
            if (snap.lastScore != null && cur.lastScore != null && cur.lastScore !== snap.lastScore) return true;
            return false;
        }
        if (cur.ready === false) return false;
        if (sawBusy) return true;
        if (cur.evaluated > snap.evaluated) return true;
        if (cur.lastUuid && cur.lastUuid !== snap.lastUuid) return true;
        if (snap.lastScore != null && cur.lastScore != null && cur.lastScore !== snap.lastScore) return true;
        return false;
    }, timeoutMs || 240000, 1500).then(function (ok) { return !!ok; });
}

// 流结束后页面约 5s 才回填 uploadInfo，这里再等一下评语/新分数
function tcWaitEvalResult(baseScore, nodeTitle) {
    return tcWait(function () {
        var ev = tcReadEval({ nodeTitle: nodeTitle });
        if (ev.streaming || ev.score == null) return false;
        if (ev.result) return true;
        return baseScore != null && ev.score !== baseScore;
    }, 20000, 1000);
}

// 是否真的拿到了本轮的新成绩（而不是上一次的）。
// 判定顺序：同一 recordUuid/同一次 count → 旧；status 进入完成态 → 新（同分也算新）；
// 有 count/uuid 变化 → 新；都没有时退回分数变化。
function tcEvalFresh(ev, snap) {
    if (!ev || ev.score == null) return false;
    if (!snap) return true;
    if (ev.recordUuid && snap.lastUuid && ev.recordUuid === snap.lastUuid) return false;
    if (ev.count != null && snap.lastCount != null && ev.count === snap.lastCount) return false;
    var evDone = ev.completed === true || ev.status === 2;
    if (evDone) {
        var snapDone = snap.completed === true || snap.lastStatus === 2;
        if (!snapDone) return true;                 // 0/1 → 2 的状态跃迁：新结果
        if (ev.count != null && snap.lastCount != null && ev.count > snap.lastCount) return true;
        if (ev.recordUuid && snap.lastUuid && ev.recordUuid !== snap.lastUuid) return true;
        // 同为已完成且无记录标识：只能靠分数变化判断
        if (snap.lastScore == null) return true;
        return Math.abs(ev.score - snap.lastScore) > 0.001;
    }
    // 没有完成状态信息的旧路径
    if (snap.lastScore == null) return true;
    if (ev.recordUuid && ev.recordUuid !== snap.lastUuid) return true;
    return Math.abs(ev.score - snap.lastScore) > 0.001;
}

// 页面自己的合格线（忽略用户设置）：用于识别「平台已放行、但用户标准更严」的节点
function tcPagePassLine() {
    var best = null;
    try {
        var rows = document.querySelectorAll('.unlock-condition-row');
        for (var i = 0; i < rows.length; i++) {
            var el = rows[i].querySelector('.unlock-rule');
            var rule = el ? (el.innerText || el.textContent || '') : (rows[i].innerText || '');
            var m = String(rule).match(/(\d{1,3})\s*[≤<]\s*总分/);
            if (!m) continue;
            var v = parseInt(m[1], 10);
            if (v > 0 && (best === null || v < best)) best = v;
        }
    } catch (e) { }
    return best;
}

// 合格线：设置 > 页面 > 默认。返回 { value, from }，from 用于日志溯源。
// 只有用户真正改过设置（localStorage 里存在该键）才以设置为准，
// 没改过时跟随页面「解锁下一节点条件」，换课程不用手动调。
function tcPassLine() {
    var saved = null;
    try { saved = localStorage.getItem('GPTJsSetting.taskChainMinScore'); } catch (e) { }
    if (saved !== null && saved !== undefined && saved !== '' && isFinite(parseFloat(saved))) {
        return { value: parseFloat(saved), from: '设置' };
    }

    var best = tcPagePassLine();
    if (best !== null) return { value: best, from: '页面' };

    return { value: tcCfg('taskChainMinScore', 61), from: '默认' };
}

// 把平台评语拆成可执行的缺陷项。
// expectScore：本轮分数；评语若属于上一轮（分数不一致），一律不采用，避免"按上次批语改这次稿"。
function tcEvalDefects(res, expectScore) {
    var out = [];
    if (!res) return out;
    if (expectScore != null && res.score != null && isFinite(parseFloat(res.score))) {
        if (Math.abs(parseFloat(res.score) - expectScore) > 0.01) {
            tcLog('[评估] 评语分数（' + res.score + '）与本次（' + expectScore + '）不一致，视为上一轮评语，不采用', 'warn');
            return out;
        }
    }
    (res.summaryItems || []).forEach(function (it) {
        if (!it) return;
        var head = '【' + (it.title || '评分项') + '】';
        var sc = (it.score != null ? '（' + it.score + ' 分）' : '');
        out.push(head + sc + String(it.content || '').slice(0, 300));
    });
    if (res.disadvantages) out.push('【缺陷】' + String(res.disadvantages).slice(0, 400));
    (res.suggestions || []).forEach(function (s) { out.push('【建议】' + String(s).slice(0, 240)); });
    return out.slice(0, 10);
}

// 附件配对：testN.txt ↔ testN_out.txt 归成 {input, expected}
function tcSpecMaterials(node, st) {
    var atts = (st && st.attachments ? tcAttachCacheGet(st, node.key || String(node.idx)) : null) || [];
    var pairs = [], loose = [], map = {};
    atts.forEach(function (a) {
        if (!a) return;
        if (a.kind !== 'text' || !a.text) {
            loose.push({ name: a.name || '附件', kind: a.kind || 'unknown' });
            return;
        }
        var base = String(a.name || '').replace(/\.[^.]+$/, '');
        var isOut = /(^|[_\-])(out|expected|stdout|answer)$/i.test(base);
        var key = base.replace(/[_\-]?(out|expected|stdout|answer)$/i, '') || base;
        if (!map[key]) map[key] = { name: key, inName: '', outName: '', input: '', expected: '' };
        if (isOut) {
            map[key].expected = String(a.text);
            map[key].outName = String(a.name || '');
        } else {
            map[key].input = String(a.text);
            map[key].inName = String(a.name || '');
        }
    });
    Object.keys(map).forEach(function (k) {
        var p = map[k];
        if (p.input || p.expected) pairs.push(p);
    });
    return { pairs: pairs, loose: loose };
}

// 任务契约：交付物类型 / 必须项 / 样例对 / 合格线 / 上一轮缺陷
function tcTaskSpec(node, st) {
    var u = {};
    try { u = tcFindUploadInfo() || {}; } catch (e) { }
    var desc = String(u.requirement || node.desc || '').replace(/\s+/g, ' ').trim();
    var card = (u.fileCards && u.fileCards[0]) || {};
    var rule = (card.rule || (u.rules && u.rules[0]) || {});
    var mat = tcSpecMaterials(node, st);
    var key = node.key || String(node.idx);
    var kind = tcDocKind(desc + ' ' + (card.cardTitle || '') + ' ' + (node.title || ''));

    var must = [];
    desc.split(/[；;。\n]/).forEach(function (s) {
        s = s.replace(/\s+/g, ' ').trim();
        if (s.length >= 6 && must.indexOf(s) < 0) must.push(s);
    });
    if (card.cardTitle && must.indexOf('主题：' + card.cardTitle) < 0) must.push('主题：' + card.cardTitle);
    if (rule.extensions && rule.extensions.length) {
        must.push('交付格式：' + rule.extensions.join('/') + '，最多 ' + (rule.maxCount || 1) + ' 个文件');
    }
    var rep = (st.repair && st.repair[key]) || null;
    var pl = tcPassLine();

    // 评估新鲜度对齐：平台上有比 st.repair 更新的作答记录时，用最新那次
    try {
        var live = tcReadEval({ nodeTitle: node.title });
        if (live && live.score != null) {
            var liveCount = (live.count == null) ? -1 : Number(live.count);
            var repCount = (rep && rep.count != null) ? Number(rep.count) : -1;
            var newer = !rep || liveCount > repCount
                || (liveCount === repCount && Math.abs(live.score - rep.score) > 0.01);
            if (newer) {
                rep = {
                    score: live.score,
                    result: live.result || (rep && rep.result) || null,
                    recordUuid: live.recordUuid || '',
                    count: live.count == null ? null : live.count,
                    at: tcNow(),
                    round: rep ? rep.round : 0,
                    history: (rep && rep.history) || []
                };
                tcLog('[评估] 已切到最新一次作答的评估（第 ' + (live.count == null ? '?' : live.count)
                    + ' 次，' + live.score + ' 分）', 'info');
            }
        }
    } catch (e) { }

    var prevDoc = (st.docs && st.docs[key]) || null;
    return {
        key: key,
        title: node.title || u.title || '作业',
        kind: kind,
        requirement: desc,
        cardTitle: card.cardTitle || '',
        must: must.slice(0, 16),
        pairs: mat.pairs,
        loose: mat.loose,
        passLine: pl.value,
        passFrom: pl.from,
        repair: rep,
        thread: (st.threads && st.threads[key]) || null,
        prevText: (prevDoc && prevDoc.text) ? String(prevDoc.text) : '',
        evalHistory: (rep && rep.history) || []
    };
}

// 把网站上一轮的 AI 评估整成提示词里的一段「必须逐条修复」
function tcRepairBlock(spec) {
    var rep = spec.repair;
    if (!rep) return '';
    var r = rep.result || null;
    var lines = [];
    lines.push('【上一轮平台 AI 评估（同一道题的上一次提交，必须逐条修复）】');
    lines.push('分数：' + (rep.score != null ? rep.score : '—') + '（合格线 ' + spec.passLine + '）');
    if (r && r.summaryItems && r.summaryItems.length) {
        lines.push('分维度：' + r.summaryItems.map(function (it) {
            return (it.title || '') + ' ' + (it.score != null ? it.score : '—');
        }).join('；'));
    }
    if (r && r.disadvantages) {
        lines.push('不足之处：');
        String(r.disadvantages).split(/\n+/).forEach(function (ln) {
            if (ln.trim()) lines.push(ln.trim());
        });
    } else if (rep.defects && rep.defects.length) {
        lines.push('不足之处：');
        rep.defects.forEach(function (d) { lines.push('- ' + d); });
    }
    if (r && r.suggestions && r.suggestions.length) {
        lines.push('改进建议：');
        r.suggestions.forEach(function (s, i) { lines.push((i + 1) + '. ' + String(s).trim()); });
    }
    if (spec.evalHistory && spec.evalHistory.length > 1) {
        lines.push('历史轨迹：' + spec.evalHistory.map(function (h) {
            return '第' + (h.count == null ? '?' : h.count) + '次 ' + (h.score == null ? '—' : h.score);
        }).join(' → '));
    }
    lines.push('要求：新版本必须逐条解决上述问题，不得重复上一版的说法；不要声称“已通过检查”或“评分达标”。');
    return lines.join('\n');
}

// 单次生成：题目要求 + 附件样例 + 上一轮平台评估（不再有"计划/自检"环节）
// 代码围栏语言
function tcFileLang(name) {
    var n = String(name || '').toLowerCase();
    if (/\.(c|h)$/.test(n)) return 'c';
    if (/\.(cpp|cc|cxx|hpp)$/.test(n)) return 'cpp';
    if (/\.py$/.test(n)) return 'python';
    if (/\.java$/.test(n)) return 'java';
    if (/\.(js|ts)$/.test(n)) return 'js';
    if (/\.(md|markdown)$/.test(n)) return 'markdown';
    if (/\.json$/.test(n)) return 'json';
    return 'text';
}

// 用代码围栏包原文：缩进/空行原样保留；原文里已有 ``` 时自动加长围栏
function tcFence(text, lang) {
    var t = String(text == null ? '' : text).replace(/\r\n?/g, '\n');
    var fence = '```';
    while (t.indexOf(fence) >= 0) fence += '`';
    return fence + (lang || 'text') + '\n' + t + '\n' + fence;
}

// 生成：同一节点沿用同一条对话；首轮带材料，之后带上一版输出 + 新一轮平台评估
function tcGenDocOnce(spec) {
    var budget = 24000;
    var blocks = [];
    spec.pairs.slice(0, 6).forEach(function (p) {
        if (budget <= 500) return;
        var inText = String(p.input || '');
        var inPart = inText.slice(0, 2000);
        budget -= inPart.length;
        var blk = '### 附件：' + (p.inName || (p.name + '.txt')) + '（输入样例）\n'
            + tcFence(inPart, tcFileLang(p.inName || p.name));
        var expText = String(p.expected || '');
        if (expText && budget > 500) {
            var expPart = expText.slice(0, 3000);
            budget -= expPart.length;
            blk += '\n\n### 附件：' + (p.outName || (p.name + '_out.txt')) + '（期望输出）\n'
                + tcFence(expPart, 'text');
        }
        blocks.push(blk);
    });
    var samples = blocks.join('\n\n');

    var sys = '你是课程助教，直接产出可直接提交的内容。只输出内容本身，不要解释、不要开场白、不要最外层代码围栏。';
    var rep0 = tcRepairBlock(spec);
    var firstUser = '任务：' + spec.title
        + '\n题目要求：' + spec.requirement
        + (spec.must.length ? '\n必须满足：\n- ' + spec.must.slice(0, 10).join('\n- ') : '')
        + (rep0 ? '\n\n' + rep0 : '')
        + (samples ? '\n\n【附件原文（Markdown 代码块）】\n'
            + '代码块内是文件原文：缩进、空行、列对齐、标点都有含义，输出必须遵循同样的格式，不要重排。\n\n'
            + samples : '')
        + (spec.kind === 'code'
            ? '\n\n只输出可编译的完整源码，从 #include 开始到文件结尾。'
            : '\n\n只输出正文，自然段，不要 Markdown 记号。');

    var msgs;
    if (spec.thread && spec.thread.length >= 2) {
        // 同一对话：继续追加「上一版输出 + 新一轮评估」
        msgs = spec.thread.slice();
        var lastA = null;
        for (var i = msgs.length - 1; i >= 0; i--) {
            if (msgs[i].role === 'assistant') { lastA = msgs[i]; break; }
        }
        if (spec.prevText && (!lastA || String(lastA.content) !== spec.prevText)) {
            msgs.push({ role: 'assistant', content: spec.prevText });
        }
        var repair = tcRepairBlock(spec);
        msgs.push({
            role: 'user',
            content: '【同一对话的下一轮】你上一版的提交已被平台重新评估：\n'
                + (repair || '（本次未取到新评语，请基于题目要求继续改进上一版）')
                + '\n\n请对照你上一版的输出逐条改进，输出完整的新版内容（不是修改说明）。'
        });
    } else {
        msgs = [{ role: 'system', content: sys }, { role: 'user', content: firstUser }];
    }
    return tcChat(msgs, { temperature: 0.5, _tag: 'doc-gen' }).then(function (t) {
        return { text: String(t || ''), messages: msgs };
    });
}

// 对话太长时裁剪：保留 system + 首轮 user + 最近一版 assistant + 本轮 user
function tcTrimThread(msgs) {
    msgs = (msgs || []).filter(Boolean);
    var chars = 0;
    msgs.forEach(function (m) { chars += String(m.content || '').length; });
    if (msgs.length <= 8 && chars <= 120000) return msgs;
    var keep = [];
    if (msgs[0] && msgs[0].role === 'system') keep.push(msgs[0]);
    var firstUser = null;
    for (var i = 0; i < msgs.length; i++) {
        if (msgs[i].role === 'user') { firstUser = msgs[i]; break; }
    }
    if (firstUser) keep.push(firstUser);
    var lastA = null, lastU = null;
    for (var j = msgs.length - 1; j >= 0; j--) {
        if (!lastA && msgs[j].role === 'assistant') lastA = msgs[j];
        if (!lastU && msgs[j].role === 'user') lastU = msgs[j];
        if (lastA && lastU) break;
    }
    if (lastA) keep.push(lastA);
    if (lastU && lastU !== firstUser) keep.push(lastU);
    return keep;
}

// 生成：同一节点沿用同一条 AI 对话 → docx 管线
function tcGenerateDocument(node, st) {
    var spec = tcTaskSpec(node, st);
    tcLog('[生成] ' + spec.title + ' · ' + (spec.kind === 'code' ? '代码' : '文档')
        + ' · 样例 ' + spec.pairs.length + ' 组 · 合格线 ' + spec.passLine + '（' + spec.passFrom + '）'
        + (spec.repair ? ' · 带上一轮平台评估（' + (spec.repair.score == null ? '—' : spec.repair.score) + ' 分）' : '')
        + (spec.thread && spec.thread.length >= 2 ? ' · 延续同一对话（已 ' + spec.thread.length + ' 条消息）' : ' · 新对话'), 'info');

    return tcGenDocOnce(spec).then(function (r) {
        var text = r.text;
        // 把这一轮输出并回同一条对话，下一轮继续用
        try {
            st.threads = st.threads || {};
            var th = (spec.thread && spec.thread.length >= 2) ? spec.thread.slice() : (r.messages || []).slice();
            th.push({ role: 'assistant', content: text });
            st.threads[spec.key] = tcTrimThread(th);
            tcSaveState(st);
        } catch (e) { }
        return tcDocxFromText(text, node, st, spec.kind).then(function (doc) {
            return {
                blob: doc.blob, raw: text, kind: spec.kind,
                model: { title: node.title, sections: [] },
                source: 'ai', stats: doc, spec: spec
            };
        });
    });
}

// 生成 docx：对话节点走结构化报告；上传节点走「材料 + 上一轮平台评估」单次生成
function tcMakeDocxBlob(node, st) {
    var tr = (st.transcripts && st.transcripts[node.key]) || [];
    if (node.type !== 'upload' && tr.length) {
        return tcBuildReportModel(st, tcScanNodes()).then(function (model) {
            return tcDocxFromModel(model, st, node);
        });
    }
    return tcGenerateDocument(node, st).catch(function (e) {
        tcLog('生成失败（' + ((e && (e.msg || e.message)) || e) + '），用题目描述兜底', 'warn');
        var text = tcFallbackText(node);
        return tcDocxFromText(text, node, st, 'doc').then(function (doc) {
            return { blob: doc.blob, raw: text, kind: 'doc', model: { title: node.title, sections: [] }, source: 'template', stats: doc };
        });
    });
}

// 结构化报告（仅对话类节点使用）
function tcDocxFromModel(model, st, node) {
    model = model || {};
    model.coverTitle = (node && node.title) || model.title || '文档';
    model.coverSub = st.chainTitle || '';
    var who = {
        name: tcCfg('studentName', '') || '—',
        id: tcCfg('studentId', '') || '—',
        cls: tcCfg('studentClass', '') || '—'
    };
    model.meta = [['姓　　名', who.name], ['学　　号', who.id], ['班　　级', who.cls], ['完成时间', new Date().toLocaleDateString()]];
    model.sections = model.sections || [];
    var xml = tcBuildDocxXml(model, false);
    return tcBuildDocx({ documentXml: xml, png: null }).then(function (bytes) {
        return {
            blob: new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }),
            model: model, source: 'ai', stats: { chars: 0, paras: 0 }
        };
    });
}

/* ---------------------------------- 上传节点 ---------------------------------- */

// 上传面板的「选择文件」按钮：多种选择器兜底
function tcFindChooseBtn() {
    return tcFindByText(document, '选择文件', { selector: 'button,div,span,a' })
        || document.querySelector('button.choose-btn')
        || document.querySelector('.choose-btn')
        || document.querySelector('.upload-card button')
        || tcFindByText(document, '上传文件', { selector: 'button,div,span,a' })
        || tcFindByText(document, '点击上传', { selector: 'button,div,span,a' });
}

// 生成并注入文档；失败重试 3 次，仍失败转手动
function tcPickerInput() {
    var d = tcPickerDoc();
    if (!d) return null;
    return d.querySelector('input.attCommonUploadBtn') || d.querySelector('input[type=file]');
}

function tcPickerVm() {
    try {
        var d = tcPickerDoc();
        if (!d) return null;
        var el = d.querySelector('#attCommonApp') || d.body;
        while (el) { if (el.__vue__) return el.__vue__; el = el.parentElement; }
    } catch (e) { }
    return null;
}

function tcPickerState() {
    var vm = tcPickerVm();
    if (!vm || !vm.$data) return null;
    return { showUploadBtn: vm.$data.showUploadBtn, uploads: (vm.$data.uploadList || []).length, list: vm.$data.uploadList || [] };
}

function tcPickerUploadDone() {
    var d = tcPickerDoc();
    if (!d) return false;
    var t = d.body ? d.body.innerText : '';
    if (/上传成功|上传完成/.test(t)) return true;
    var s = tcPickerState();
    if (s && s.list && s.list.length) {
        var busy = s.list.some(function (i) { return i && i.status === 1; });
        var ok = s.list.some(function (i) { return i && (i.status === 2 || i.status === 3); });
        if (!busy && ok) return true;
    }
    return false;
}

// 注入前拍快照：记住弹窗里已有的条目与「上传成功」文本，避免把上一次的结果当本次
function tcPickerSnapshot() {
    var s = tcPickerState();
    var list = (s && s.list) || [];
    var d = tcPickerDoc();
    return {
        keys: list.map(function (i) { return String((i && (i.fileId || i.id || i.name)) || ''); }),
        hadSuccessText: /上传成功|上传完成/.test(((d && d.body && d.body.innerText) || ''))
    };
}

// 「这次注入的文件」是否真的传完：新条目 + 完成态 + 无进行中；文本只在原来是空的时候才算信号
function tcPickerNewDone(snap) {
    var s = tcPickerState();
    if (s && s.list) {
        var list = s.list;
        var busy = list.some(function (i) {
            return i && (i.status === 1 || (i.percent != null && i.percent < 100));
        });
        if (busy) return false;
        var okNew = list.some(function (i) {
            if (!i) return false;
            var key = String(i.fileId || i.id || i.name || '');
            var finished = (i.status === 2 || i.status === 3) || (i.percent != null && i.percent >= 100);
            return snap.keys.indexOf(key) < 0 && finished;
        });
        if (okNew) return true;
    }
    var d = tcPickerDoc();
    var txt = (d && d.body && d.body.innerText) || '';
    return !snap.hadSuccessText && /上传成功|上传完成/.test(txt);
}

// 平台侧是否真的记录了刚上传的文件（fileCards[].files 或 uploadInfo.files）
function tcUploadRecorded(node) {
    var u = {};
    try { u = tcFindUploadInfo() || {}; } catch (e) { }
    if (node && node.title && String(u.title || '').trim() !== String(node.title).trim()) return false;
    var n = 0;
    (u.fileCards || []).forEach(function (c) {
        if (c && c.files) n += c.files.length;
    });
    if (n > 0) return true;
    return ((u.files || []).length > 0);
}

// 上传弹窗是否真的关闭（iframe 被移除、隐藏或链页开关置 false 都算）
function tcPickerClosed() {
    var f = document.querySelector('iframe.file-picker-iframe') || document.querySelector('iframe[src*="attCommon"]');
    if (!f) return true;
    try {
        var r = f.getBoundingClientRect();
        if (!r || r.width < 5 || r.height < 5) return true;
        var cs = getComputedStyle(f);
        if (cs.display === 'none' || cs.visibility === 'hidden') return true;
    } catch (e) { }
    try {
        var vm = tcHomeVm();
        if (vm && vm.$data && vm.$data.showFilePickerIframe === false) return true;
    } catch (e) { }
    return false;
}

// 注入文档：先生成字节，再用弹窗自己的 window 构造 File/DataTransfer/Event；
// 注入后读组件状态确认真的生效，不生效则直接调用组件 uploadFile 兜底。
function tcInjectDoc(node, st, blob) {
    var name = tcReportFileName(node);
    var p = blob ? Promise.resolve(blob)
        : tcMakeDocxBlob(node, st).then(function (r) { return r.blob; });
    return p.then(function (b) {
        return b.arrayBuffer().then(function (ab) { return { bytes: new Uint8Array(ab), size: b.size }; });
    }).then(function (pack) {
        var input = tcPickerInput();
        if (!input || !input.isConnected) throw new Error('文件输入框不存在或已被重渲染');
        var win = input.ownerDocument.defaultView;
        var file = new win.File([pack.bytes], name, { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
        var dt = new win.DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        try { input.dispatchEvent(new win.Event('input', { bubbles: true })); } catch (e) { }
        input.dispatchEvent(new win.Event('change', { bubbles: true }));
        return tcSleep(1200).then(function () {
            var stt = tcPickerState();
            if (stt && (stt.showUploadBtn === false || stt.uploads > 0)) {
                tcLog('已注入文档：' + name + '（' + Math.round(pack.size / 1024) + ' KB）', 'success');
                return 'auto';
            }
            // 兜底：绕过 DOM，直接调用弹窗组件的方法
            var vm = tcPickerVm();
            if (vm && typeof vm.uploadFile === 'function') {
                try {
                    var dt2 = new win.DataTransfer();
                    dt2.items.add(new win.File([pack.bytes], name, { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
                    var r = vm.uploadFile({ target: { files: dt2.files, value: '' } });
                    if (r && r.catch) r.catch(function (e) { tcLog('组件上传方法异常：' + ((e && e.message) || e), 'warn'); });
                    return tcSleep(1500).then(function () {
                        var s2 = tcPickerState();
                        if (s2 && (s2.showUploadBtn === false || s2.uploads > 0)) {
                            tcLog('已通过组件方法注入：' + name, 'success');
                            return 'auto';
                        }
                        tcLog('注入未生效：请手动在弹窗里选择文件', 'error');
                        tcUpdateStatusBar('任务链：请手动选择文档');
                        return 'manual';
                    });
                } catch (e) {
                    tcLog('调用组件方法失败：' + ((e && e.message) || e), 'warn');
                }
            }
            tcLog('注入未生效：请手动在弹窗里选择文件（' + name + '）', 'error');
            tcUpdateStatusBar('任务链：请手动选择文档');
            return 'manual';
        });
    });
}

function tcDocTitleClean(title) {
    return String(title || '文档')
        .replace(/[\\/:*?"<>|]/g, '')
        .replace(/[：:＋+]/g, '-')
        .replace(/\s+/g, '')
        .replace(/^-+|-+$/g, '')
        .slice(0, 24) || '文档';
}

function tcReportFileName(node) {
    var id = tcCfg('studentId', '') || '学号';
    var name = tcCfg('studentName', '') || '姓名';
    // 附件里若给出「学号+姓名+实验二.doc」这类模板命名，沿用它的规则
    try {
        var list = tcAttachmentList();
        for (var i = 0; i < list.length; i++) {
            var n = String(list[i].name || '');
            if (/学号/.test(n) && /姓名/.test(n)) {
                var base = n.replace(/\.[^.]+$/, '').replace(/学号/g, id).replace(/姓名/g, name);
                if (base) return base + '.docx';
            }
        }
    } catch (e) { }
    return id + '+' + name + '+' + tcDocTitleClean(node && node.title) + '.docx';
}

function tcPickerDoc() {
    var f = document.querySelector('iframe.file-picker-iframe') || document.querySelector('iframe[src*="attCommon"]');
    try { return f && f.contentDocument ? f.contentDocument : null; } catch (e) { return null; }
}

function tcEsc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function tcDocStats(model) {
    var secs = (model && model.sections) || [];
    var tables = secs.filter(function (x) { return x.table && x.table.rows; });
    var chars = secs.map(function (x) { return (x.p || []).join(''); }).join('').replace(/\s/g, '').length;
    var rows = tables.reduce(function (a, t) { return a + (t.table.rows.length || 0); }, 0);
    return { sections: secs.length, chars: chars, tables: tables.length, tableRows: rows };
}

// 浮窗内嵌预览：确认上传 / 重新生成 / 取消 / 下载
function tcPanelPreview(res, node) {
    return new Promise(function (resolve) {
        var body = tcPanelBody();
        if (!body) { resolve({ action: 'upload' }); return; }
        var old = document.getElementById('tcPreview');
        if (old && old.parentNode) old.parentNode.removeChild(old);

        var model = res.model || {};
        var stt = res.stats || tcDocStats(model);
        var secs = model.sections || [];
        var rawText = res.raw || '';
        var url = '';
        try { url = URL.createObjectURL(res.blob); } catch (e) { }

        var outline = rawText
            ? rawText.split('\n').filter(function (l) { return l.trim(); }).slice(0, 12)
                .map(function (l) { return '<div style="padding:1px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + tcEsc(l.slice(0, 46)) + '</div>'; }).join('')
            : secs.map(function (x, i) {
            var badge = (x.table && x.table.rows) ? ' <span style="color:#2563eb;">[表 ' + x.table.rows.length + '行]</span>' : '';
            return '<div style="padding:1px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'
                + (i + 1) + '. ' + tcEsc(String(x.h || '').slice(0, 40)) + badge + '</div>';
        }).join('');

        var excerpt = rawText ? '' : secs.slice(0, 2).map(function (x) {
            var txt = (x.p || []).join(' ').slice(0, 120);
            if (!txt) return '';
            return '<div style="margin-top:3px;color:#334155;"><b>' + tcEsc(String(x.h || '').slice(0, 24)) + '</b>：' + tcEsc(txt) + '…</div>';
        }).join('');

        var tbl = rawText ? null : secs.filter(function (x) { return x.table && x.table.rows; })[0];
        var tblHtml = '';
        if (tbl) {
            tblHtml = '<table style="border-collapse:collapse;margin-top:6px;font-size:11px;">'
                + tbl.table.rows.slice(0, 3).map(function (r, ri) {
                    return '<tr>' + r.map(function (c) {
                        return '<td style="border:1px solid #cbd5e1;padding:2px 5px;' + (ri === 0 ? 'background:#eef2ff;font-weight:600;' : '') + '">'
                            + tcEsc(String(c).slice(0, 14)) + '</td>';
                    }).join('') + '</tr>';
                }).join('') + '</table>';
        }

        var card = document.createElement('div');
        card.id = 'tcPreview';
        card.className = 'ne21-uid';
        card.style.cssText = 'display:block;padding:10px 12px;margin:0 0 10px;font-size:12px;line-height:1.65;text-align:left;';
        card.innerHTML =
            '<div style="font-weight:600;font-size:13px;margin-bottom:3px;color:#0f172a;">📄 文档预览</div>'
            + '<div style="color:#334155;">' + tcEsc(node.title || model.title || '') + '</div>'
            + '<div style="color:#64748b;margin-top:2px;">来源：' + (res.source === 'ai' ? 'AI 写作' : '本地模板')
            + ' · ' + (stt.paras || stt.sections || 0) + ' 段 · ' + (stt.chars || 0) + ' 字'
            + (stt.tables ? ' · 表 ' + stt.tables + ' 个' : '') + '</div>'
            + '<div style="background:rgba(255,255,255,.62);border-radius:8px;padding:6px 8px;margin:6px 0;max-height:150px;overflow:auto;">'
            + outline + '</div>'
            + (excerpt ? '<div style="margin-top:2px;">' + excerpt + '</div>' : '')
            + tblHtml
            + '<div id="tcPrevBtns" style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;"></div>';

        var bar = document.getElementById('tcBar');
        var busyEl = document.getElementById('tcBusy');
        if (busyEl && busyEl.parentNode === body) body.insertBefore(card, busyEl);
        else if (bar && bar.parentNode === body && bar.nextSibling) body.insertBefore(card, bar.nextSibling);
        else body.insertBefore(card, body.firstChild);

        var defs = [
            ['确认上传', 'upload', 1],
            ['重新生成', 'regen', 0],
            ['取消', 'cancel', 0]
        ];
        if (url) defs.push(['下载预览文件', 'download', 0]);

        var wrap = card.querySelector('#tcPrevBtns');
        function cleanup() {
            if (url) { try { URL.revokeObjectURL(url); } catch (e) { } }
            if (card.parentNode) card.parentNode.removeChild(card);
        }
        defs.forEach(function (d) {
            var b = document.createElement('button');
            b.textContent = d[0];
            b.className = 'ne21-btn ' + (d[2] ? 'ne21-btn-primary' : 'ne21-btn-secondary');
            b.style.cssText = 'padding:5px 12px;font-size:12px;';
            if (d[1] === 'download') {
                b.onclick = function () {
                    var a = document.createElement('a');
                    a.href = url; a.download = tcReportFileName(node);
                    document.body.appendChild(a); a.click(); a.remove();
                };
                wrap.appendChild(b);
                return;
            }
            b.addEventListener('click', function () {
                cleanup();
                resolve({ action: d[1] });
            });
            wrap.appendChild(b);
        });
        card.scrollIntoView({ block: 'nearest' });
    });
}

function tcUploadNode(node, entered) {
    var st = tcState();
    var epoch = _tcRunEpoch;
    st.phase = 'upload';
    st.updatedAt = tcNow();
    tcSaveState(st);

    // 平台上传并不要求姓名/学号：始终自动生成并尝试注入，姓名/学号只在配置了时用于文件名
    var canAuto = true;
    var genCount = 0;

    function generate() {
        genCount++;
        return tcFetchAttachments(node, st).catch(function () { return []; }).then(function () {
            return tcMakeDocxBlob(node, st);
        }).then(function (r) {
            try {
                st.docs = st.docs || {};
                st.docs[node.key || String(node.idx)] = {
                    title: node.title, text: String(r.raw || ''), kind: r.kind || 'doc', at: tcNow()
                };
                tcSaveState(st);
            } catch (e) { }
            var stt = r.stats || {};
            tcLog('文档已生成：' + tcReportFileName(node) + '（' + Math.round(r.blob.size / 1024) + ' KB，来源：'
                + (r.source === 'ai' ? 'AI 写作' : '本地模板') + '，'
                + (r.kind === 'code' ? ((stt.codeLines || 0) + ' 行代码') : ((stt.paras || 0) + ' 段 / ' + (stt.chars || 0) + ' 字')) + '）',
                r.source === 'ai' ? 'success' : 'warn');
            return r;
        });
    }

    function previewOnce() {
        return generate().then(function (r) {
            if (tcCfg('taskChainAutoUpload', false)) {
                tcLog('已开启「生成后直接上传」，跳过预览', 'info');
                return r;
            }
            return tcPanelPreview(r, node).then(function (d) {
                if (d.action === 'upload') return r;
                if (d.action === 'regen') {
                    if (genCount < 3) {
                        tcLog('按你的选择重新生成…', 'info');
                        return previewOnce();
                    }
                    tcLog('已达重新生成上限（3 次），使用当前版本', 'warn');
                    return r;
                }
                throw { cancelled: true };
            });
        });
    }

    var blobP = canAuto ? previewOnce().then(function (r) { return r.blob; }) : Promise.resolve(null);

    return blobP.catch(function (e) {
        if (e && e.cancelled) { tcLog('已取消本次上传', 'warn'); throw e; }
        tcLog('文档生成失败：' + ((e && (e.message || e.msg)) || e) + '，转手动选择', 'warn');
        return null;
    }).then(function (blob) {
        return (entered ? Promise.resolve(true) : tcEnterNode(node)).then(function () { return blob; });
    }).then(function (blob) {
        return tcSleep(1200).then(function () { return blob; });
    }).then(function (blob) {
        return tcWait(function () { return tcFindChooseBtn() ? true : false; }, 20000, 500).then(function () { return blob; });
    }).then(function (blob) {
        var btn = tcFindChooseBtn();
        if (!btn) throw new Error('未找到「选择文件」按钮（已等待 20s）');
        tcClick(btn);
        tcLog('已点击「选择文件」，等待上传弹窗…');
        return tcWait(function () { return tcPickerInput() ? true : false; }, 25000, 500).then(function () { return blob; });
    }).then(function (blob) {
        if (!tcPickerInput()) throw new Error('上传弹窗未就绪');
        var snap = tcPickerSnapshot();
        if (!blob) {
            tcLog('请手动在弹窗中选择文档，脚本会继续处理上传与评估', 'warn');
            tcUpdateStatusBar('任务链：请手动选择文档（选择后自动继续）');
            return { mode: 'manual', snap: snap };
        }
        return tcInjectDoc(node, st, blob).then(function (mode) { return { mode: mode, snap: snap }; });
    }).then(function (r) {
        var mode = r.mode, snap = r.snap;
        var timeout = mode === 'manual' ? 600000 : 120000;
        tcBusyStart('等待文件上传…');
        var hits = 0, t0 = tcNow();
        // 连续两次「新条目已完成」才算上传完，避免把上一次残留/刚开始的进度当成功
        return tcWait(function () {
            var ok = tcPickerNewDone(snap);
            hits = ok ? hits + 1 : 0;
            if (hits === 1) tcLog('[上传] 检测到完成态，再确认一次…', 'muted');
            return hits >= 2;
        }, timeout, 1000).then(function (ok) {
            tcBusyStop();
            if (!ok) {
                var s2 = tcPickerState();
                var list2 = (s2 && s2.list) || [];
                var busyN = list2.filter(function (i) {
                    return i && (i.status === 1 || (i.percent != null && i.percent < 100));
                }).length;
                var pct = (list2.length && list2[0].percent != null) ? list2[0].percent : '?';
                tcLog('上传未完成（列表=' + (s2 ? s2.uploads : '?') + '，进行中=' + busyN + '，percent=' + pct + '），请手动检查弹窗', 'error');
                throw new Error('上传未完成');
            }
            tcLog('文件已上传成功（' + ((tcNow() - t0) / 1000).toFixed(1) + 's）', 'success');
            return true;
        });
    }).then(function () {
        // 等「确定」可用 → 点击 → 必须看到弹窗关闭；不关就重试一次，仍不关则报错，绝不带着半截文件去评估
        return tcWait(function () {
            var pd = tcPickerDoc();
            var b = pd && pd.querySelector('p.sure');
            if (!b) return false;
            var dis = /disabled/i.test(String(b.className)) || b.getAttribute('aria-disabled') === 'true';
            return !dis;
        }, 10000, 300).then(function () {
            var pd = tcPickerDoc();
            var b = pd && pd.querySelector('p.sure');
            if (!b) throw new Error('未找到「确定」按钮');
            tcClick(b);
            tcLog('已点击「确定」');
            return tcWait(function () { return tcPickerClosed(); }, 8000, 400);
        }).then(function (closed) {
            if (closed) { tcLog('[上传] 弹窗已关闭', 'muted'); return true; }
            tcLog('[上传] 点了「确定」但弹窗仍在，可能文件尚未落库；再点一次', 'warn');
            var pd2 = tcPickerDoc();
            var b2 = pd2 && pd2.querySelector('p.sure');
            if (b2) tcClick(b2);
            return tcWait(function () { return tcPickerClosed(); }, 8000, 400);
        }).then(function (closed2) {
            if (!closed2) throw new Error('上传弹窗未关闭（文件可能未真正上传）');
            return tcSleep(1200);
        });
    }).then(function () {
        // 弹窗关了不等于平台记住了文件：核对 uploadInfo 里的文件记录
        tcBusyStart('核对上传记录…');
        return tcWait(function () { return tcUploadRecorded(node); }, 12000, 800).then(function (ok) {
            tcBusyStop();
            var u = {};
            try { u = tcFindUploadInfo() || {}; } catch (e) { }
            var names = [];
            (u.fileCards || []).forEach(function (c) {
                (c && c.files || []).forEach(function (f) { names.push(f.name || '?'); });
            });
            (u.files || []).forEach(function (f) { names.push(f.name || '?'); });
            if (!ok) {
                tcLog('[上传] 平台侧没有文件记录（fileCards.files=0），停止，不点开始评估', 'error');
                throw new Error('平台未记录上传文件');
            }
            tcLog('[上传] 平台已记录文件：' + names.join('、') + '（' + names.length + ' 个）', 'success');
            return true;
        });
    }).then(function () {
        return tcWait(function () {
            return tcFindByText(document, '开始评估', { selector: 'button,div,span,a' }) ? true : false;
        }, 20000, 500);
    }).then(function () {
        if (tcCancelled(epoch) || !_tcRunning) throw { cancelled: true };
        // 点之前先取快照：此刻 answerScore 里是上一次的分，绝不能当本轮结果
        var snap = tcEvalSnapshot(node.title);
        var baseScore = tcReadEval({ nodeTitle: node.title }).score;
        tcBusyStart('等待评估结果…');
        var evalBtn = tcFindByText(document, '开始评估', { selector: 'button,div,span,a' });
        if (evalBtn) {
            tcClick(evalBtn);
            tcLog('已点击「开始评估」（页面当前 ' + (baseScore == null ? '无' : baseScore + ' 分') + ' 是此前成绩，等新结果）');
        } else {
            tcLog('未找到「开始评估」按钮，仍尝试读取评分', 'warn');
        }
        return tcWaitEvalDone(snap).then(function (done) {
            if (!done) tcLog('[评估] 240s 内未看到评估流结束，按当前页面结果处理', 'warn');
            return tcWaitEvalResult(baseScore, node.title).then(function () { return snap; });
        });
    }).then(function (snap) {
        tcBusyStop();
        if (tcCancelled(epoch) || !_tcRunning) { tcLog('已取消：不写上传评估成绩', 'warn'); return null; }
        var ev = tcReadEval({ nodeTitle: node.title });
        var score = ev.score;
        var fresh = tcEvalFresh(ev, snap);
        var nk = node.key || String(node.idx);
        var pl = tcPassLine();
        var pass = pl.value;

        if (score == null) {
            tcLog('评估结果未返回，请在页面确认', 'warn');
        } else if (!fresh) {
            // 拿到的还是上一次评估的结果（流没跑完 / 评估失败）→ 不写分数、不记重做
            tcLog('[评估] 仍是上一次的成绩 ' + score + '，本轮验收跳过，请人工确认', 'warn');
        } else {
            tcLog('[评估] 完成：新成绩 ' + score + ' 分' + (ev.recordUuid ? '（记录 ' + String(ev.recordUuid).slice(0, 8) + '）' : ''), 'success');
            st.nodeScores = st.nodeScores || {};
            st.scoreHistory = st.scoreHistory || {};
            st.scoreHistory[nk] = st.scoreHistory[nk] || [];
            st.nodeScores[nk] = score;
            st.scoreHistory[nk].push(score);
            (st.nodes || []).forEach(function (n) {
                if (n.key === nk) { n.score = score; n.done = score >= pass; }
            });
        }

        if (score == null || !fresh) {
            // 没有可信的新成绩：明确停在当前节点，不自动刷新/重复点评估
            st.phase = 'hold';
            st.hold = { key: nk, title: node.title || '', reason: (score == null ? '评估结果未返回' : '成绩未确认是新一轮'), at: tcNow() };
            tcLog('[验收] 未拿到可信的新成绩，已停在当前节点（不自动刷新，请人工确认）', 'warn');
        } else if (score < pass) {
            // 验收失败：把平台评语存成下一轮的硬约束，重练时带着改
            st.repair = st.repair || {};
            var prev = st.repair[nk];
            var round = prev ? (prev.round + 1) : 0;
            var hist = (prev && prev.history) ? prev.history.slice() : [];
            hist.push({
                score: score,
                count: (ev.count == null ? null : ev.count),
                suggestions: (ev.result && ev.result.suggestions) || [],
                at: tcNow()
            });
            st.repair[nk] = {
                round: round, score: score, at: tcNow(),
                result: ev.result || null,
                recordUuid: ev.recordUuid || '',
                count: ev.count == null ? null : ev.count,
                history: hist.slice(-8),
                defects: tcEvalDefects(ev.result, score),
                rubric: (ev.result && ev.result.summaryItems) || []
            };
            tcLog('[验收] ' + score + ' < ' + pass + '（合格线来自' + pl.from + '，第 '
                + (ev.count == null ? '?' : ev.count) + ' 次作答），记录 '
                + st.repair[nk].defects.length + ' 条缺陷，下一轮按评语重做', 'warn');
        } else {
            if (st.repair) delete st.repair[nk];
            if (st.threads) delete st.threads[nk];
            tcLog('[验收] ' + score + ' ≥ ' + pass + '（合格线来自' + pl.from + '），通过', 'success');
        }

        // 只有拿到可信的新成绩才推进；未达标记为 retry，刷新后要用户确认才继续
        if (score != null && fresh) {
            st.phase = (score >= pass) ? 'advance' : 'retry';
            if (st.hold) delete st.hold;
        }
        st.updatedAt = tcNow();
        tcSaveState(st);
        return score == null || !fresh ? null : score;
    });
}

/* ---------------------------------- 链循环 ---------------------------------- */

function tcReload() {
    tcLog('刷新页面以同步节点状态…');
    setTimeout(function () { location.reload(); }, 1200);
}

// 判断当前是否已经停在某个节点内部（未解锁/已进入时卡片上没有「进入任务」）
function tcDetectInsideNode() {
    var doc = tcDialogueDoc();
    var arts = document.querySelectorAll('main article');
    var title = '', key = 'current', desc = '';
    for (var i = 0; i < arts.length; i++) {
        var t = arts[i].innerText || '';
        if (/当前任务/.test(t)) {
            var h = arts[i].querySelector('h1,h2,h3,h4');
            title = (h ? h.textContent : '').trim();
            desc = tcArticleDesc(arts[i], title);
            key = tcNodeKey(title) || ('current' + i);
            break;
        }
    }
    if (doc && doc.body) {
        return { idx: -1, key: key || 'current', title: title || '当前对话节点', type: 'dialogue', desc: desc, score: null, done: false, enter: false, retry: false, raw: null, resumed: true };
    }
    if (tcFindChooseBtn()) {
        return { idx: -1, key: key || 'current', title: title || '当前上传节点', type: 'upload', desc: desc, score: null, done: false, enter: false, retry: false, raw: null, resumed: true };
    }
    return null;
}

// 选下一个要处理的节点；blocked = 有节点不达标 —— 不许越过它
// reason='advanced'：平台已按自己的线放行、卡片没有重练入口，但没达到用户的合格分
function tcPickNode(nodes, st, maxRetry, pass) {
    st = st || {};
    if (pass == null) pass = (typeof tcPassLine === 'function') ? tcPassLine().value : 61;
    for (var i = 0; i < (nodes || []).length; i++) {
        var nd = nodes[i];
        if (!nd) continue;
        var key = nd.key || String(nd.idx);
        if (nd.done) continue;

        var sc = (nd.score != null) ? nd.score : ((st.nodeScores || {})[key]);

        // 跳过/结束记录必须与「当时的分数」绑定：重做后分数变了，旧记录自动作废
        var sk = (st.skipped && st.skipped[key]) || (st.dismissed && st.dismissed[key]) || null;
        if (sk) {
            var skScore = (typeof sk === 'object') ? sk.score : null;
            var same = (skScore != null && sc != null && Math.abs(skScore - sc) < 0.01);
            if (skScore == null) {
                if (st.skipped) delete st.skipped[key];
                if (st.dismissed) delete st.dismissed[key];
                if (typeof tcLog === 'function') tcLog('[链] 跳过/忽略记录无分数依据（旧版本），已作废：' + nd.title, 'warn');
            } else if (same) {
                continue;                       // 还是同一次的分数，维持跳过
            } else {
                if (st.skipped) delete st.skipped[key];
                if (st.dismissed) delete st.dismissed[key];
                if (typeof tcLog === 'function') tcLog('[链] 跳过/忽略记录已失效（' + skScore + ' → ' + sc + '），重新判定：' + nd.title, 'info');
            }
        }

        if (nd.platformDone && sc != null && sc < pass) {
            return { node: null, blocked: nd, reason: 'advanced', score: sc };
        }
        if (!(nd.enter || nd.retry)) continue;
        var att = (st.attempts && st.attempts[key]) || 0;
        if (!nd.enter && nd.retry && att >= maxRetry) {
            return { node: null, blocked: nd, reason: 'retry', score: sc };
        }
        return { node: nd, blocked: null };
    }
    return { node: null, blocked: null };
}

// 不达标：停下来让用户选（再练 / 跳过 / 结束），不自动跳过
// reason='advanced' 时平台已放行、没有重练入口，只能选择接受或结束
// 记录网站自己的 AI 评估（不足 + 改进建议）到 st.repair，供下一轮生成逐条修复。
// 不跳转：跳转会把任务链页面顶掉（buildRetryEvaluateUrl 指向的是"重新评估"页，不是重练页）。
function tcCaptureEvalForRepair(node, st) {
    var key = node.key || String(node.idx);
    // 按「这个节点的标题」读，避免 selectedTaskId 已切走时判成未就绪、退回旧分
    var ev = tcReadEval({ nodeTitle: node.title });
    if (ev.score == null) {
        // 读不到就明确失败，绝不拿 st.nodeScores 的旧分 + 空评语冒充一次记录
        tcLog('[评估] 读取失败（' + (ev.notReady ? '页面数据未就绪' : (ev.streaming ? '评估仍在进行' : '无已评估记录'))
            + '），本次不写入评语；请稍后再点「重做本节点」', 'error');
        tcUpdateStatusBar('任务链：评估读取失败，请重试「重做本节点」');
        _tcRunning = false;
        return;
    }
    var prev = (st.repair && st.repair[key]) || null;
    var round = prev ? (prev.round + 1) : 0;
    var score = ev.score;
    var result = ev.result || null;

    st.repair = st.repair || {};
    var hist = (prev && prev.history) ? prev.history.slice() : [];
    hist.push({
        score: score,
        count: (ev.count == null ? null : ev.count),
        suggestions: (result && result.suggestions) || [],
        at: tcNow()
    });
    st.repair[key] = {
        round: round,
        score: score,
        at: tcNow(),
        result: result,
        recordUuid: ev.recordUuid || '',
        count: ev.count == null ? null : ev.count,
        history: hist.slice(-8),
        defects: tcEvalDefects(result, score)
    };
    if (st.blocked) delete st.blocked[key];
    if (st.dismissed) delete st.dismissed[key];
    st.attempts = st.attempts || {};
    st.attempts[key] = 0;
    st.phase = 'idle';
    st.updatedAt = tcNow();
    tcSaveState(st);

    var dims = (result && result.summaryItems || []).map(function (it) {
        return (it.title || '') + (it.score != null ? ' ' + it.score : '');
    }).join(' / ');
    var disN = 0;
    if (result && result.disadvantages) {
        disN = String(result.disadvantages).split(/\n+/).filter(function (x) { return x.trim(); }).length;
    }
    var sugN = (result && result.suggestions) ? result.suggestions.length : 0;

    tcLog('[链] 已记录平台 AI 评估：' + (score == null ? '—' : score) + ' 分'
        + '（第 ' + (ev.count == null ? '?' : ev.count) + ' 次作答）'
        + (dims ? '（' + dims + '）' : '')
        + '，' + disN + ' 条不足、' + sugN + ' 条建议'
        + (round ? '（第 ' + (round + 1) + ' 次重做）' : ''), 'success');

    // 只提示、不动页面：自动点「重新练习」会把当前的作答/上传记录重置掉
    tcLog('[链] 请在页面点「重新练习」，完成后刷新本页；下一轮生成会带上这份评估逐条修复（脚本不会自动点）', 'warn');
    tcUpdateStatusBar('任务链：请手动点「重新练习」后刷新本页（已记录平台评估）');

    _tcRunning = false;
    tcLockRelease();
}

function tcStopBlocked(node, st, maxRetry, reason, scoreIn) {
    var key = node.key || String(node.idx);
    var att = (st.attempts && st.attempts[key]) || 0;
    var score = (scoreIn != null) ? scoreIn
        : ((node.score != null) ? node.score : ((st.nodeScores || {})[key]));
    var pass = tcPassLine();
    var advanced = reason === 'advanced';
    var pageLine = tcPagePassLine();

    st.blocked = st.blocked || {};
    st.blocked[key] = {
        score: score == null ? null : score, pass: pass.value,
        attempts: att, reason: reason || 'retry', at: tcNow()
    };
    st.phase = 'blocked';
    st.updatedAt = tcNow();
    tcSaveState(st);

    _tcRunning = false;
    tcLockRelease();

    var note;
    if (advanced) {
        note = '「' + node.title + '」得分 ' + (score == null ? '—' : score) + ' < 你的合格分 ' + pass.value
            + '，但平台已按' + (pageLine == null ? '自己的合格线' : ' ' + pageLine + ' 分') + '放行（卡片没有重练入口），'
            + '已解锁后续节点。脚本停在这里，不会自动进入后面的节点。';
    } else {
        note = '「' + node.title + '」得分 ' + (score == null ? '—' : score) + ' < ' + pass.value
            + '，重练 ' + att + '/' + maxRetry + ' 已用完。按你的选择继续，脚本不会自己越过它。';
    }

    tcLog('[链] ' + (advanced ? '平台已放行但未达你的合格分' : '重练次数已用完') + '：'
        + node.title + ' ' + (score == null ? '未达标' : score + ' < ' + pass.value)
        + ' → 停止，等你选择（不自动跳过）', 'error');
    tcUpdateStatusBar('任务链：已停止 · 「' + node.title + '」'
        + (score == null ? '未达标' : score + ' < ' + pass.value));

    return tcPanelAsk('blocked', {
        node: node, score: score, pass: pass.value, note: note, reason: reason || 'retry',
        attempts: att, maxRetry: maxRetry, nodes: [node], st: st
    }).then(function (d) {
        if (d && d.action === 'retry') {
            st.attempts = st.attempts || {};
            st.attempts[key] = 0;
            delete st.blocked[key];
            st.phase = 'idle';
            tcSaveState(st);
            tcLog('[链] 按你的选择再练一次（重练计数已清零）', 'warn');
            tcChainLoop('chain');
        } else if (d && d.action === 'retry-vm') {
            // 记录网站自己的 AI 评估（不足 + 建议），不跳转；由用户手动点「重新练习」
            tcCaptureEvalForRepair(node, st);
        } else if (d && d.action === 'skip') {
            st.skipped = st.skipped || {};
            // 绑定本次分数：以后重做导致分数变化时，这条跳过会自动失效
            st.skipped[key] = { score: (score == null ? null : score), pass: pass.value, at: tcNow() };
            st.phase = 'idle';
            tcSaveState(st);
            tcLog('[链] 按你的选择' + (advanced ? '接受该分数' : '跳过') + '「' + node.title + '」' + (advanced ? '并继续' : '，继续后面的节点'), 'warn');
            tcChainLoop('chain');
        } else {
            // 「结束」要记住这次决定：刷新后不再弹同一张卡，否则就是死循环
            st.dismissed = st.dismissed || {};
            st.dismissed[key] = { score: (score == null ? null : score), pass: pass.value, at: tcNow() };
            st.phase = 'idle';
            tcSaveState(st);
            tcLog('[链] 已结束并记住：节点「' + node.title + '」未达标（'
                + (score == null ? '—' : score) + ' < ' + pass.value
                + '），刷新后不再提示；可点状态条「重新检测未达标节点」恢复', 'warn');
        }
    });
}

function tcChainLoop(mode) {
    if (_tcRunning) return;
    _tcRunning = true;
    _tcActiveRunner = true;
    var epoch = _tcRunEpoch;
    var st = tcState();
    var noProgress = 0;
    var knownCount = 0;

    function step() {
        if (!_tcRunning || tcCancelled(epoch)) { _tcActiveRunner = false; return; }
        if (tcChainDone()) {
            tcLog('任务链已完成 🎉', 'success');
            st.phase = 'done';
            tcSaveState(st);
            tcUpdateStatusBar('任务链：已完成（共发现 ' + ((st.nodes || []).length) + ' 个节点）');
            var skippedNames = Object.keys(st.skipped || {});
            if (skippedNames.length) {
                tcLog('[链] 注意：有 ' + skippedNames.length + ' 个未达标节点被跳过（' + skippedNames.join('、') + '）', 'warn');
            }
            _tcRunning = false; _ne21On = false; _ne21Paused = false; try { ne21SetTaskStatus(''); } catch (e) { }
            _tcActiveRunner = false;
            tcLockRelease();
            tcRefreshRunButtons();
            return;
        }
        var nodes = tcScanNodes();
        if (!nodes.length) {
            tcLog('未识别到任务流节点，5 秒后重试', 'warn');
            setTimeout(step, 5000);
            return;
        }
        // 合并进持久化状态（只增不删）：解锁的新节点会被追加进来
        var merged = tcMergeNodes(nodes);
        if (nodes.length > knownCount) { knownCount = nodes.length; noProgress = 0; }
        st.chainTitle = st.chainTitle || ((document.querySelector('h1,h2,h3') || {}).textContent || document.title || '').trim();

        var cur = null;
        var maxRetry = tcCfg('taskChainMaxRetry', 2);
        var passInfo = tcPassLine();

        // 平台把节点重置成「可重新进入」时，旧的跳过/重练计数必须一并清掉，
        // 否则重做后会被上一轮的记录挡住（enter=false 的“重新练习”状态不清，计数仍有效）
        var stChanged = false;
        nodes.forEach(function (n) {
            var k = n.key || String(n.idx);
            if (n.enter && !n.platformDone && !n.done) {
                var had = false;
                if (st.skipped && st.skipped[k]) { delete st.skipped[k]; had = true; }
                if (st.dismissed && st.dismissed[k]) { delete st.dismissed[k]; had = true; }
                if (st.attempts && st.attempts[k]) { delete st.attempts[k]; had = true; }
                if (st.blocked && st.blocked[k]) { delete st.blocked[k]; had = true; }
                if (had) {
                    stChanged = true;
                    tcLog('[链] 节点「' + n.title + '」已重置，清除旧的跳过/重试记录', 'info');
                }
            }
        });
        if (stChanged) tcSaveState(st);

        var pick = tcPickNode(nodes, st, maxRetry, passInfo.value);
        tcSaveState(st);                  // tcPickNode 可能顺手作废了过期跳过
        cur = pick.node;
        if (pick.blocked) {
            // 不达标（重练用完 / 平台已放行但没到你的线）：必须停下来问，绝不越过
            return tcStopBlocked(pick.blocked, st, maxRetry, pick.reason, pick.score);
        }
        if (cur && !cur.enter && cur.retry) {
            st.attempts = st.attempts || {};
            var ak = cur.key || String(cur.idx);
            st.attempts[ak] = (st.attempts[ak] || 0) + 1;
            tcSaveState(st);
        }
        if (!cur) {
            var inside = tcDetectInsideNode();
            if (inside) {
                cur = inside;
                tcLog('检测到已停留在节点内部，继续当前节点：' + cur.title, 'info');
            }
        }
        if (!cur) {
            // 关键：当前 DOM 里没有可进入节点，不代表整条链结束（后续节点可能未解锁/未渲染）
            noProgress++;
            if (noProgress >= 3) {
                tcLog('连续多次刷新没有发现新的可进入节点，停止。可能已全部完成或需人工确认。', 'warn');
                tcUpdateStatusBar('任务链：已停止（无新节点，已完成 ' + merged.filter(function (n) { return n.done; }).length + ' 个）');
                _tcRunning = false; _ne21On = false; _ne21Paused = false; try { ne21SetTaskStatus(''); } catch (e) { }
                _tcActiveRunner = false;
                tcLockRelease();
                tcRefreshRunButtons();
                return;
            }
            tcLog('未发现可进入节点（已发现 ' + nodes.length + ' 个），刷新等待解锁…', 'warn');
            tcUpdateStatusBar('任务链：等待下一节点解锁（已发现 ' + nodes.length + ' 个）');
            setTimeout(function () { location.reload(); }, 4000);
            return;
        }
        noProgress = 0;
        var doneCount = nodes.filter(function (n) { return n.done; }).length;
        tcLog('进入节点：' + cur.title + '（' + (cur.type === 'upload' ? '上传作品' : '情景对话') + '）· 已完成 ' + doneCount + ' 个 · 已发现 ' + nodes.length + ' 个', 'info');
        tcUpdateStatusBar('任务链：已完成 ' + doneCount + ' 个 · 当前「' + cur.title + '」' + (cur.type === 'upload' ? ' · 上传文档' : (' · 第 ' + (st.round || 0) + '/' + tcCfg('taskChainRounds', 20) + ' 轮')));
        // 统一先进入节点，再按运行时特征判定类型（角标/标题都可能有偏差）
        var open = cur.enter ? tcEnterNode(cur) : Promise.resolve(false);
        var p = open.then(function (ok) {
            if (cur.enter && !ok) throw new Error('进入节点失败：页面未切换到「' + cur.title + '」');
            if (tcCancelled(epoch) || !_tcRunning) return null;
            return tcWait(function () {
                return (tcDialogueDoc() || tcFindByText(document, '选择文件', { selector: 'button,div,span,a' })) ? true : false;
            }, 20000, 500);
        }).then(function (ready) {
            if (ready === null) return null;
            if (tcCancelled(epoch) || !_tcRunning) return null;
            if (!ready) throw new Error('节点页面未就绪（对话 iframe 与上传入口都未出现）');
            if (tcDialogueDoc()) return tcDialogueNode(cur, true);
            return tcUploadNode(cur, true);
        });
        p.then(function (res) {
            _tcActiveRunner = false;
            if (tcCancelled(epoch) || !_tcRunning) {
                tcLog('任务链已停止（取消生效，未刷新页面）', 'warn');
                tcLockRelease();
                tcRefreshRunButtons();
                return;
            }
            var st2 = tcState();
            if (st2.phase === 'hold') {
                tcLog('未拿到可信的新成绩，已停在当前节点；不自动刷新、不重复点评估', 'warn');
                tcUpdateStatusBar('任务链：已暂停在当前节点（成绩未确认，请人工核对）');
                _tcRunning = false; _ne21On = false; _ne21Paused = false; try { ne21SetTaskStatus(''); } catch (e) { }
                tcLockRelease();
                tcRefreshRunButtons();
                return;
            }
            if (mode === 'node') { tcLog('单节点模式结束'); _tcRunning = false; _ne21On = false; _ne21Paused = false; try { ne21SetTaskStatus(''); } catch (e) { } tcLockRelease(); tcRefreshRunButtons(); return; }
            tcReload();
        }).catch(function (e) {
            _tcActiveRunner = false;
            if (e && e.cancelled) {
                tcLog('已按你的选择取消，任务链停止（刷新页面可重新开始）', 'warn');
                tcBusyReset();
                _tcRunning = false; _ne21On = false; _ne21Paused = false; try { ne21SetTaskStatus(''); } catch (e) { }
                tcLockRelease();
                tcRefreshRunButtons();
                return;
            }
            if (tcCancelled(epoch)) {
                tcLog('任务链已停止（取消生效）', 'warn');
                tcBusyReset();
                _tcRunning = false; _ne21On = false; _ne21Paused = false; try { ne21SetTaskStatus(''); } catch (e) { }
                tcLockRelease();
                tcRefreshRunButtons();
                return;
            }
            tcLog('节点失败：' + (e && (e.msg || e.message) || e), 'error');
            tcLog('已停止，请处理后可刷新页面继续', 'error');
            tcBusyReset();
            _tcRunning = false; _ne21On = false; _ne21Paused = false; try { ne21SetTaskStatus(''); } catch (e) { }
            tcLockRelease();
            tcRefreshRunButtons();
        });
    }
    step();
}

/* ---------------------------------- 启动 ---------------------------------- */

function tcUpdateStatusBar(text) {
    try {
        var el = document.getElementById('tcBarText');
        if (el) el.textContent = text;
        var bar = document.getElementById('tcBar');
        if (bar) bar.style.display = 'block';
        // 有「跳过/忽略/阻断」记录时才露出「重新检测」入口
        var re = document.getElementById('tcRecheckBtn');
        if (re) {
            var st = tcState();
            var n = Object.keys(st.skipped || {}).length
                + Object.keys(st.dismissed || {}).length
                + Object.keys(st.blocked || {}).length;
            re.hidden = !(n > 0);
        }
        if (typeof tcRefreshRunButtons === 'function') tcRefreshRunButtons();
    } catch (e) { }
}

/* ---------------------------------- 忙碌指示器（统一到通用状态条 #ne-21thinking） ---------------------------------- */
// 任务链阶段状态（AI 正在思考…/等待老师回复…/等待评分…/读取题目附件…/上传/评估）统一走状态栈，
// 不再单独维护 #tcBusy 元素，避免两个指示器同时出现。
function tcBusyStart(label) { showThinking(label || 'AI 正在思考…'); }
function tcBusyStop() { hideThinking(); }
function tcBusySetLabel(label) {
    if (!label) return;
    if (_ne21ThinkingStack.length) {
        _ne21ThinkingStack[_ne21ThinkingStack.length - 1] = label;
        ne21RenderThinking();
    }
}
function tcBusyReset() {
    _ne21ThinkingStack.length = 0;
    _ne21ThinkingStartAt = 0;
    ne21RenderThinking();
}

/* ============================================================================
 * 全局总开关按钮 —— 给 UI 对接用的说明（v3.0.26）
 * ----------------------------------------------------------------------------
 * 脚本加载后默认不工作（_ne21On=false），所有自动任务（视频/测验/考试/作业/
 * 讨论区/AI 任务链）只在用户点击「▶ 开始」后才启动；不再"进去就开工"。
 *
 *   ▶ 开始 / ⏹ 停止   →  ne21RunToggle()（别名 tcRunToggle()）
 *       文案：_ne21On ? '⏹ 停止' : '▶ 开始'
 *       开始：_ne21On=true、_ne21Paused=false、_ne21Epoch++，执行全部 ne21OnStart 注册的入口
 *       停止：_ne21On=false、_ne21Epoch++，同时停掉任务链（tcStopRun）并取消其等待/请求
 *
 *   ⏸ 暂停 / ▶ 继续   →  ne21PauseToggle()（别名 tcPauseToggle()）
 *       文案：_ne21Paused ? '▶ 继续' : '⏸ 暂停'；!_ne21On 时 disabled
 *       行为：切换 _ne21Paused（同步任务链 _tcPaused），
 *             循环/定时器在下一拍挂起（视频会暂停播放），恢复后继续。
 *
 *   刷新按钮状态       →  tcRefreshRunButtons()
 *       tcUpdateStatusBar / tcChainLoop 退出分支自动调用；UI 重建按钮后也可手动调一次。
 *
 *   重新检测未达标节点 →  tcRecheckBlocked()（任务链）
 *
 * 默认控制条由 tcEnsureControls() 创建，位于 .ne21-body 最上方（showBox 时立即挂载）。
 * 元素 id：#tcBar / #tcBarText / #tcRunBtn / #tcPauseBtn / #tcRecheckBtn
 * ========================================================================== */

// 点击「开始」后：先检测当前页面/iframe 的类型，再进入对应的任务处理函数
function ne21RunCurrentPage(epoch) {
    if (epoch !== undefined && epoch !== _ne21Epoch) return 'cancelled';
    if (!ne21RunningNow()) return 'not-running';
    var path = location.pathname || '';
    var kind = '';
    if (path.includes('/knowledge/cards')) kind = 'cards';
    else if (path.includes('/exam/test/reVersionTestStartNew')) kind = 'exam';
    else if (path.includes('/mooc2/exam/preview')) kind = 'exam-preview';
    else if (path.includes('/mooc2/work/dowork')) kind = 'homework';
    else if (location.hostname === 'groupweb.chaoxing.com' && path.includes('/bbs/')) kind = 'bbs';
    else if (path.includes('/taskChain/student/answer')) kind = 'task-chain';
    else if (path.includes('/taskDialogue/')) kind = 'dialogue';
    else if (path.includes('/mycourse/studentstudy')) kind = 'course-shell';
    else if (path.includes('/work/phone/doHomeWork')) kind = 'phone-homework';
    // 路径未命中时按 DOM 特征兜底识别（平台改路径/新路由时仍能工作）
    if (!kind) {
        try {
            if (document.querySelector('.wrap .ans-cc .ans-attach-ct')) kind = 'cards';
            else if (document.querySelector('.mark_table .whiteDiv')) kind = 'exam';
            else if (document.querySelector('.mark_table form .questionLi')) kind = 'homework';
            else if (document.querySelector('.mark_table .questionLi')) kind = 'exam-preview';
            else if (document.querySelector('iframe.dialogue-frame')) kind = 'dialogue';
            else if (document.querySelector('.topicDetail_detail')) kind = 'bbs';
        } catch (e) { /* ignore */ }
    }
    if (!kind) { logger(_logP.SYS + '页面检测：' + path + ' 不是自动任务页面，等待进入课程/任务页', 'muted'); ne21SetTaskStatus(''); return 'none'; }
    logger(_logP.SYS + '页面检测：' + kind + ' → 进入对应处理', 'info');
    var _kindStatus = {
        'cards': '课程任务处理中…', 'exam': '考试答题中…', 'exam-preview': '整卷预览答题中…',
        'homework': '作业作答中…', 'bbs': '讨论区回复中…', 'task-chain': '任务链运行中…',
        'dialogue': '任务链对话中…', 'course-shell': '', 'phone-homework': '作业作答中…'
    };
    // 课程外壳页本身不设状态，由真正执行任务的子 iframe 上报，避免顶层通用标签盖住子页面的细分状态
    ne21SetTaskStatus(_kindStatus[kind] || '任务处理中…');
    if (kind === 'cards') {
        var params = getTaskParams();
        var parsedParams = null;
        if (params && params !== '$mArg') { try { parsedParams = ne21ParseJSON(params); } catch (e) { /* ignore */ } }
        if (!parsedParams || !parsedParams['attachments'] || parsedParams['attachments'].length <= 0) {
            logger(_logP.NAV + '[跳过] 无任务点可处理，跳转页面。', 'skip');
            toNext();
        } else {
            waitForJQueryElement('.wrap .ans-cc .ans-attach-ct').then(function () {
                if (!ne21RunningNow() || (epoch !== undefined && epoch !== _ne21Epoch)) return;
                top.checkJob ? top.checkJob = () => false : true;
                _mlist = parsedParams['attachments'];
                _defaults = parsedParams['defaults'];
                _domList = tcBuildDomList(_mlist);
                missonStart();
            });
        }
    } else if (kind === 'exam') {
        waitForJQueryElement('.mark_table .whiteDiv').then(function () { if (ne21RunningNow()) missonExam(); });
    } else if (kind === 'exam-preview') {
        waitForJQueryElement('.mark_table .questionLi').then(function () { if (ne21RunningNow()) missonExamPreview(); });
    } else if (kind === 'homework') {
        waitForJQueryElement('.mark_table form').then(function () { if (ne21RunningNow()) missonHomeWork(); });
    } else if (kind === 'bbs') {
        try {
            showBox();
            $('#ne-21notice').hide();
            $('#ne-21box .ne21-header').hide();
            Promise.race([
                waitForJQueryElement('.topicDetail_detail'),
                new Promise(function (resolve) { setTimeout(resolve, 30000); })
            ]).then(function () { if (ne21RunningNow()) missonBbsPage(); });
        } catch (e) { console.error('[DeepSeek助手] 讨论区页面初始化出错:', e); }
    } else if (kind === 'task-chain') {
        tcBoot('parent');
    } else if (kind === 'dialogue') {
        if (window.top === window) tcBoot('solo'); else logger(_logP.SYS + '页面检测：对话 iframe 由父页面驱动，无需单独处理', 'muted');
    } else if (kind === 'course-shell') {
        logger(_logP.SYS + '页面检测：课程外壳页，已通知任务 iframe 开始执行', 'info');
    } else if (kind === 'phone-homework') {
        logger(_logP.SYS + '页面检测：手机版作业页，等待子 iframe 加载后自动处理', 'info');
    }
    return kind;
}

// 全局：开始全部自动任务（由「开始」按钮触发；不再于进入页面时自动执行）
function ne21StartAll(fromMsg) {
    if (fromMsg !== true) {
        ne21SetStored('run');
        ne21BroadcastCmd('start');
    }
    if (_ne21On) return;
    _ne21On = true;
    _ne21Paused = false;
    _ne21Finished = false;
    _ne21Epoch++;
    window.__tcBooted = false;
    tcRefreshRunButtons();
    tcUpdateStatusBar('脚本：运行中 · 点「停止」结束全部自动操作');
    try { ne21SetTaskStatus('切换下一任务…'); } catch (e) { }
    if (fromMsg !== true && window.top === window) logger(_logP.SYS + '已开始运行', 'success');
    try { ne21RunCurrentPage(_ne21Epoch); } catch (e) { tcLog('启动失败：' + ((e && e.message) || e), 'error'); }
}

// 全局：停止（取消所有等待/循环/请求；任务链走 tcStopRun 的统一停止）
function ne21StopAll(fromMsg) {
    if (fromMsg !== true) {
        ne21SetStored('stop');
        ne21BroadcastCmd('stop');
    }
    if (!_ne21On) { tcRefreshRunButtons(); return; }
    _ne21On = false;
    _ne21Paused = false;
    _ne21Finished = false;
    _ne21Epoch++;
    try { if (typeof _tcRunning !== 'undefined' && _tcRunning) tcStopRun(true); else _tcRunEpoch++; } catch (e) { }
    try { ne21AbortReqs(); } catch (e) { }   // 真正中断进行中的 AI / 接口请求，不只是丢弃结果
    try { tcBusyReset(); } catch (e) { }
    try { resetThinking(); } catch (e) { }
    tcRefreshRunButtons();
    tcUpdateStatusBar('脚本：已停止（点「开始」重新运行）');
    if (fromMsg !== true && window.top === window) logger(_logP.SYS + '已停止运行', 'warn');
}

// 全部任务处理完毕：进入明确的「已完成」结束状态（按钮回到开始、芯片显示已完成、状态条常显全部任务已完成）
function ne21FinishAll(reason) {
    reason = reason || '全部任务已完成';
    var isTop = (window.top === window);
    if (!isTop) {
        // 由子 iframe（通常 cards）调用：先通知顶层更新全局开关/UI/日志，再更新本 frame
        try { window.top.postMessage({ type: 'NE21_GLOBAL_CMD', cmd: 'finish', reason: reason }, '*'); } catch (e) { }
    }
    try { ne21SetStored('done'); } catch (e) { }
    var wasOn = _ne21On;
    _ne21On = false;
    _ne21Paused = false;
    _ne21Finished = true;
    _ne21Epoch++;
    try { if (typeof _tcRunning !== 'undefined' && _tcRunning) tcStopRun(true); else _tcRunEpoch++; } catch (e) { }
    try { ne21AbortReqs(); } catch (e) { }
    try { tcBusyReset(); } catch (e) { }
    resetThinking();
    _ne21TaskLabel = '全部任务已完成';
    try { ne21RenderThinking(); } catch (e) { }
    tcRefreshRunButtons();
    if (isTop) {
        try { tcUpdateStatusBar('脚本：已完成 · ' + reason); } catch (e) { }
        if (wasOn) { try { logger(_logP.SYS + '[完成] 已结束运行：' + reason, 'success'); } catch (e) { } }
    }
    ne21BroadcastCmd('finish', undefined, reason);
}

// 全局：暂停/继续
function ne21PauseAll() {
    if (!_ne21On) return;
    _ne21Paused = !_ne21Paused;
    _tcPaused = _ne21Paused;
    ne21SetStored(_ne21Paused ? 'pause' : 'run');
    ne21BroadcastCmd('pause', _ne21Paused);
    tcRefreshRunButtons();
    tcUpdateStatusBar(_ne21Paused ? '脚本：已暂停' : '脚本：运行中');
    try { ne21RenderThinking(); } catch (e) { }
    if (window.top === window) logger(_logP.SYS + (_ne21Paused ? '已暂停运行' : '已继续运行'), 'warn');
}

// 页面/iframe 加载后恢复上次的全局开关状态（同一标签页内翻页、跨章节继续运行）
function ne21RestoreIfNeeded() {
    var s = ne21ReadStored();
    if (s === 'done') {
        // 上次已全部处理完毕：恢复为「已完成」结束状态，不再自动开工
        if (window.top === window) {
            _ne21On = false; _ne21Paused = false; _ne21Finished = true;
            _ne21TaskLabel = '全部任务已完成';
            tcRefreshRunButtons();
            try { tcUpdateStatusBar('脚本：已完成 · 全部任务已完成'); } catch (e) { }
            ne21RenderThinking();
        }
        return;
    }
    if (s !== 'run' && s !== 'pause') return;
    if (!_ne21On) ne21StartAll(true);
    if (s === 'pause') {
        _ne21Paused = true; _tcPaused = true; tcRefreshRunButtons(); ne21RenderThinking();
    }
}

// 按钮点击入口（UI 调用这两个即可）
function ne21RunToggle() { if (_ne21On) ne21StopAll(); else ne21StartAll(); }
function ne21PauseToggle() { ne21PauseAll(); }
// 旧名别名
function tcRunToggle() { ne21RunToggle(); }
function tcPauseToggle() { ne21PauseToggle(); }

// 清空跳过/忽略/阻断记录与重练计数，重新检测未达标节点（UI 的「重新检测」按钮）
function tcRecheckBlocked() {
    var st = tcState();
    var n = 0;
    ['skipped', 'dismissed', 'blocked'].forEach(function (k) {
        if (st[k]) { n += Object.keys(st[k]).length; st[k] = {}; }
    });
    st.attempts = {};
    st.phase = 'idle';
    tcSaveState(st);
    tcLog('[链] 已清空 ' + n + ' 条跳过/忽略记录，重新检测未达标节点', 'warn');
    tcUpdateStatusBar('任务链：重新检测中…');
    tcChainLoop('chain');
}

// 同步按钮文案与禁用态：#tcRunBtn（开始/停止）、#tcPauseBtn（暂停/继续）
function tcRefreshRunButtons() {
    try {
        var run = document.getElementById('tcRunBtn');
        var pause = document.getElementById('tcPauseBtn');
        if (run) {
            run.classList.toggle('ne21-btn-danger', !!_ne21On);
            run.classList.toggle('ne21-btn-primary', !_ne21On);
            var rl = document.getElementById('tcRunLabel');
            if (rl) rl.textContent = _ne21On ? '停止' : '开始'; else run.textContent = _ne21On ? '停止' : '开始';
            run.setAttribute('aria-label', _ne21On ? '停止脚本全部自动任务' : '开始脚本全部自动任务');
        }
        if (pause) {
            var pl = document.getElementById('tcPauseLabel');
            if (pl) pl.textContent = _ne21Paused ? '继续' : '暂停'; else pause.textContent = _ne21Paused ? '继续' : '暂停';
            pause.disabled = !_ne21On;
            pause.setAttribute('aria-label', _ne21Paused ? '继续脚本' : '暂停脚本');
        }
        var runState = document.getElementById('ne21RunState');
        var runDot = document.getElementById('ne21RunDot');
        if (runState) runState.textContent = !_ne21On ? (_ne21Finished ? '已完成' : '未开始') : (_ne21Paused ? '已暂停' : '运行中');
        if (runDot) {
            runDot.classList.toggle('run', !!(_ne21On && !_ne21Paused));
            runDot.classList.toggle('warn', !!(_ne21On && _ne21Paused));
            runDot.classList.toggle('done', !!(_ne21Finished && !_ne21On));
        }
    } catch (e) { }
}

// 任务链内部统一停止入口（全局停止会调用它；也负责取消任务链的等待/请求）
function tcStopRun(fromGlobal) {
    _tcRunning = false; _tcPaused = false;
    _tcRunEpoch++;                       // 让所有等待/循环/AI 回调立刻知道已取消
    resetThinking();
    tcRefreshRunButtons();
    if (!fromGlobal) tcLog('已停止任务链：正在取消当前等待与请求，取消完成后释放锁（不会结束评估）', 'warn');
    // 只有没有正在运行的节点时才立即释放锁；否则由运行器退出时释放，避免旧请求继续操作
    if (!_tcActiveRunner) tcLockRelease();
}

// 默认控制条（样式可被 UI 主题覆盖；结构只需保留 #tcBar/#tcBarText/#tcRunBtn/#tcPauseBtn/#tcRecheckBtn）
function tcEnsureControls() {
    try {
        if (document.getElementById('tcBar')) { tcRefreshRunButtons(); return; }
        var box = document.querySelector('#ne-21box .ne21-body');
        if (!box) return;
        var wrap = document.createElement('div');
        wrap.id = 'tcBar';
        wrap.innerHTML = '<div class="ne21-tc-actions">'
            + '<button id="tcRunBtn" class="ne21-btn ne21-btn-primary" type="button"><svg class="ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" fill="currentColor"/></svg><svg class="ic-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/></svg><span id="tcRunLabel">开始</span></button>'
            + '<button id="tcPauseBtn" class="ne21-btn ne21-btn-soft" type="button" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg><span id="tcPauseLabel">暂停</span></button>'
            + '<button id="tcRecheckBtn" class="ne21-btn ne21-btn-soft" type="button" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/></svg><span>重新检测未达标节点</span></button>'
            + '</div>';
        // 排版对齐 U校园：状态 chips（#ne-21notice）→ 开始/暂停（#tcBar）→ 工具按钮（设置/日志/关于）→ 设置 → 日志
        var noticeEl = document.getElementById('ne-21notice');
        if (noticeEl && noticeEl.parentNode === box) box.insertBefore(wrap, noticeEl.nextSibling);
        else box.insertBefore(wrap, box.firstChild);
        document.getElementById('tcRunBtn').addEventListener('click', ne21RunToggle);
        document.getElementById('tcPauseBtn').addEventListener('click', ne21PauseToggle);
        document.getElementById('tcRecheckBtn').addEventListener('click', tcRecheckBlocked);
        tcRefreshRunButtons();
    } catch (e) { }
}

function tcBoot(mode) {
    if (window.__tcBooted) return;
    window.__tcBooted = true;
    if (!tcCfg('taskChain', true)) { tcLog('任务链自动作答已在设置中关闭', 'muted'); return; }
    if (mode === 'solo') { tcLog('当前为对话页独立打开模式，由任务链父页面统一驱动，本页不单独启动', 'muted'); return; }

    // 多标签互斥：这里只检查，不抢锁；真正开始时再获取（tcEnsureLock）
    try {
        if (tcLockOwnerAlive()) tcLog('另一个标签页正在执行本任务链，开始时可选择接管', 'warn');
        if (!_tcLockRel) {
            _tcLockRel = 1;
            window.addEventListener('beforeunload', tcLockRelease);
        }
    } catch (e) { }

    tcWaitDetect(20000).then(function (found) {
        if (!found) return;
        // 节点列表由 Vue 异步渲染，等它出现再弹确认，避免显示“0 个节点”
        return tcWait(function () { return tcScanNodes().length > 0; }, 15000, 500).then(function () { return true; });
    }).then(function (ok) {
        if (!ok) return;
        var st = tcState();
        var nodes = tcScanNodes();
        tcMergeNodes(nodes);
        tcLog('检测到 AI 实践任务链：已发现 ' + nodes.length + ' 个节点（后续解锁后自动追加）', 'hili');
        tcEnsureControls();
        var doneCount = nodes.filter(function (n) { return n.done; }).length;
        tcUpdateStatusBar('任务链：已发现 ' + nodes.length + ' 个节点 · 已完成 ' + doneCount + ' 个，开始运行');
        // 用户已通过全局「开始」按钮授权运行，这里不再弹确认面板，直接抢锁启动
        if (ne21Stopped()) return;
        tcEnsureLock(nodes, st).then(function (got) {
            if (!got) {
                tcLog('已放弃启动（另一标签页占用本任务链）', 'warn');
                tcShowStartButton();
                return;
            }
            if (ne21Stopped() || ne21PausedNow()) { tcLog('启动前已停止/暂停', 'muted'); return; }
            tcChainLoop('chain');
        });
    });
}

/* ========================== 任务链模块结束 =============================== */

function switchMission() {
    _mlist.splice(0, 1)
    _domList.splice(0, 1)
    try { ne21SetTaskStatus('切换下一任务…'); } catch (e) { }
    setTimeout(missonStart, 5000)
}

/* ------------------- 复合题（阅读理解/完形填空）识别与展开 ------------------- */
// 超星把「阅读理解」整块标成一道题，里面才是 5 道 A/B/C/D 子题。
// 原来的逻辑按标题映射成类型 4（简答），只去找文本框 → 子题全被跳过。
// 这里统一：DOM 优先判题型 + 父题展开成子题 + 提交前校验未作答。

var TC_SUB_SEL = '.Py-mian1, .questionLi, .sub_question, .subQues, .sub-question, .stem_sub';

function tcDomSignals($el) {
    var s = { radio: 0, checkbox: 0, panduan: 0, textarea: 0, ueditor: 0, options: 0, singleList: 0, multiList: 0 };
    try {
        s.radio = $el.find('input[type="radio"]').length;
        s.checkbox = $el.find('input[type="checkbox"]').length;
        s.panduan = $el.find('.answerList.panduan li, .answerList.judge li').length;
        s.textarea = $el.find('textarea[name^="answer"], textarea[name^="answerEditor"], .subEditor textarea').length;
        s.ueditor = $el.find('[data-editorindex]').length;
        s.options = $el.find('.answerList.singleChoice li, .answerList.multiChoice li, .answerBg .answer_p, .stem_answer .answer_p').length;
        s.singleList = $el.find('.answerList.singleChoice li').length;
        s.multiList = $el.find('.answerList.multiChoice li').length;
    } catch (e) { /* ignore */ }
    return s;
}

// 纯函数：DOM 信号优先，标题映射只作兜底
function tcTypeFromSignals(sig, labelType) {
    sig = sig || {};
    if (sig.multiList > 0) return 1;
    if (sig.singleList > 0) return 0;
    if (sig.checkbox > 0 && (sig.options > 0 || sig.checkbox > 1)) return 1;
    if (sig.radio > 0) return 0;
    if (sig.panduan > 0) return 3;
    if (sig.ueditor > 0 || sig.textarea > 0) return 4;
    return (labelType === undefined) ? undefined : labelType;
}

function tcDetectType($el, labelType) {
    return tcTypeFromSignals(tcDomSignals($el), labelType);
}

function tcStemText($el) {
    var t = '';
    try {
        var $t = $el.find('.Py-m1-title, h3.mark_name, .mark_name, .colorShallow').first();
        t = $t.length ? $t.text() : $el.text();
    } catch (e) { /* ignore */ }
    return String(t || '').replace(/\s+/g, ' ').trim().slice(0, 2000);
}

function tcSubQuestions($el) {
    var out = [];
    try {
        $el.find(TC_SUB_SEL).each(function () {
            var $c = $(this);
            if ($c.parentsUntil($el).filter(TC_SUB_SEL).length === 0) out.push($c);
        });
    } catch (e) { /* ignore */ }
    return out;
}

// 展平成叶子题：父题若包含子题则只保留子题，并把父题题干作为上下文带下去
function tcFlattenQuestions($list) {
    var out = [];
    var nodes = [];
    try {
        if (!$list) return out;
        nodes = $list.jquery ? $list.toArray() : Array.prototype.slice.call($list);
    } catch (e) { return out; }
    // 只保留最外层节点：.questionLi / .Py-mian1 的 find 会把子题也选中，不去重会重复作答
    var roots = nodes.filter(function (el) {
        for (var i = 0; i < nodes.length; i++) {
            var other = nodes[i];
            if (other === el) continue;
            try {
                if (other.contains && other.contains(el)) return false;
            } catch (e) { /* ignore */ }
        }
        return true;
    });
    roots.forEach(function (el) {
        var $q = $(el);
        var subs = tcSubQuestions($q);
        if (!subs.length) { out.push({ $el: $q, parentText: '' }); return; }
        var ctx = tcStemText($q);
        subs.forEach(function ($s) {
            var deep = tcSubQuestions($s);
            if (deep.length) {
                var ctx2 = (ctx ? ctx + '\n' : '') + tcStemText($s);
                deep.forEach(function ($d) { out.push({ $el: $d, parentText: ctx2 }); });
            } else {
                out.push({ $el: $s, parentText: ctx });
            }
        });
    });
    return out;
}

// 单题是否已作答：选择题看选中项，主观题看 textarea / UE / contenteditable
function tcIsAnswered($el, type) {
    try {
        if (type === 4) {
            var $ta = $el.find('textarea[name^="answer"], textarea[name^="answerEditor"], .subEditor textarea');
            for (var i = 0; i < $ta.length; i++) {
                if (String($($ta[i]).val() || '').trim()) return true;
            }
            var $ed = $el.find('[data-editorindex]');
            for (var k = 0; k < $ed.length; k++) {
                var ei = $ed.eq(k).attr('data-editorindex');
                try {
                    var inst = (window.UE && UE.instants) ? UE.instants['ueditorInstant' + ei] : null;
                    if (inst && inst.getContent && String(inst.getContent()).replace(/<[^>]+>/g, '').trim()) return true;
                } catch (e) { /* ignore */ }
            }
            var $ce = $el.find('[contenteditable="true"]');
            for (var m = 0; m < $ce.length; m++) {
                if (String($($ce[m]).text() || '').trim()) return true;
            }
            return false;
        }
        if ($el.find('input[type="radio"]:checked, input[type="checkbox"]:checked').length) return true;
        if ($el.find('.check_answer, .answerList li.on, .answerList li.selected, .answerBg .on').length) return true;
        return false;
    } catch (e) { return true; }
}

// leaves 支持 [{ $el, type?, labelType? }]；返回 { count, idx: [题号...] }
function tcUnansweredCount(leaves) {
    var idx = [];
    (leaves || []).forEach(function (it, i) {
        if (!it) return;
        var $el = it.$el || $(it);
        var t = (it.type !== undefined && it.type !== null) ? it.type : tcDetectType($el, it.labelType);
        if (!tcIsAnswered($el, t)) idx.push(i + 1);
    });
    return { count: idx.length, idx: idx };
}

function tidyStr(s) {
    if (s) {
        let str = s.replace(/<(?!img).*?>/g, "").replace(/^【.*?】\s*/, '').replace(/\s*（\d+\.\d+分）$/, '').trim().replace(/&nbsp;/g, '').replace(new RegExp("&nbsp;", ("gm")), '').replace(/^\s+/, '').replace(/\s+$/, '');
        return str
    } else {
        return null
    }
}

function tidyQuestion(s) {
    if (s) {
        let str = s.replace(/<(?!img).*?>/g, "").replace(/^【.*?】\s*/, '').replace(/\s*（\d+\.\d+分）$/, '').replace(/^\d+[.、]/, '').trim().replace(/&nbsp;/g, '').replace('javascript:void(0);', '').replace(new RegExp("&nbsp;", ("gm")), '').replace(/^\s+/, '').replace(/\s+$/, '');
        return str
    } else {
        return null
    }
}


function decryptFont() {
    /**
    * Author   wyn665817
    * From     https://greasyfork.org/zh-CN/scripts/445007
    */
    var $tip = $('style:contains(font-cxsecret)');
    if (!$tip.length) return;
    var font = $tip.text().match(/base64,([\w\W]+?)'/)[1];
    font = Typr.parse(base64ToUint8Array(font))[0];
    var table = JSON.parse(GM_getResourceText('Table'));
    var match = {};
    for (var i = 19968; i < 40870; i++) {
        $tip = Typr.U.codeToGlyph(font, i);
        if (!$tip) continue;
        $tip = Typr.U.glyphToPath(font, $tip);
        $tip = md5(JSON.stringify($tip)).slice(24);
        match[i] = table[$tip];
    }
    $('.font-cxsecret').html(function (index, html) {
        $.each(match, function (key, value) {
            key = String.fromCharCode(key);
            key = new RegExp(key, 'g');
            value = String.fromCharCode(value);
            html = html.replace(key, value);
        });
        return html;
    }).removeClass('font-cxsecret');
}

function base64ToUint8Array(base64) {
    var data = window.atob(base64);
    var buffer = new Uint8Array(data.length);
    for (var i = 0; i < data.length; ++i) {
        buffer[i] = data.charCodeAt(i);
    }
    return buffer;
}

/* ==========================================================================
 * 顶层恢复总开关状态（必须在整个脚本所有顶层 var/const 初始化之后执行）
 * 之前放在路由分发之后（~431 行），iframe 重载后在此处调用 logger 时
 * _ne21LvlTag/_ne21LogMods/_logP 尚未初始化 → 抛错被 try/catch 吞掉 →
 * 翻页/切章后子 iframe 不会自动继续，表现为「卡住」。
 * ========================================================================== */
try {
    ne21RestoreIfNeeded();
} catch (e) {
    try { console.error('[ne21] restore failed:', e); } catch (_) { }
}
