# dsh-github-search 设计契约 v1

档位：**工具**（只在用户需要时出现，稳定优先于表达）
主参考：**Linear**（`E:\DSH\workfiles\awesome-design-md-main\design-md\linear.app\DESIGN.md`），单一主参考、不混搭。

## 这个按键是什么

侧栏底部「热启动」右侧的一枚 chip：点开 → 上方弹出一个小框 → 输入关键词回车 → 立刻新开会话、改名 `github搜索-<短名>`、发出 `在github上搜索【关键词】，并说明该项目`。它是一条**动作快捷方式**，不是一个页面，所以重量级压到最低：不占整行、不抢注意、不进主导航。

## 放置与尺寸

| 项 | 值 | 理由 |
| --- | --- | --- |
| 槽位 | `sidebar.footer.action`，order `4` | 与「热启动」(order 3) 同一行、排在它右边；侧栏折叠时由宿主自动变窄 |
| 外层盒子 | `display:flex; flex:0 0 auto; width:fit-content; padding:6px 0 0` | **照抄「热启动」的根盒子**——宿主这一行是 `display:flex` 且不带 gap，根盒子必须自己带上 6px 上边距、且不许被拉宽，两个 chip 才会同高同基线（2026-12-11 用户反馈「位置要和边上的对齐」后改的） |
| chip 高度 | 26px + `box-sizing:border-box` | 与宿主同级 chip 齐平；`box-sizing` 防止 1px 边框叠加成 28px |
| 内边距 | 0 12px（窄态 0，宽 26px） | 折叠成 26×26 只留图标 |
| 圆角 | 6px | Linear 的控件圆角档；popover 用 10px 区分层级 |
| 图标 | 14×14，放大镜 + 镜内 `>` | 「搜索 + 代码仓库」的最小可读组合，16px 下不糊 |
| 文字 | 12px / 500 | 与「热启动」同档，不做视觉主角 |

## Token（16 个）

| token | 值 | 用途 |
| --- | --- | --- |
| `--dsw-alias-label-primary` | `#18181B` | chip 文字、输入文字 |
| `--dsw-alias-label-secondary` | `#52525B` | 说明文字、占位符、会话名预览 |
| `--dsw-alias-border-l1` | `#E4E4E7` | chip / 输入框的常态描边（hairline，不用阴影造边界） |
| `--dsw-alias-border-l2` | `#D4D4D8` | hover 描边 |
| `--dsw-alias-bg-layer-1` | `#FFFFFF` | popover 底 |
| `--dsw-alias-bg-layer-2` | `#F4F4F5` | chip hover / 展开态底 |
| `--dsw-alias-bg-layer-3` | `#EBEBED` | active 压深一格 |
| `--dsw-alias-brand-primary` | `#5E6AD2` | 主按钮底、焦点环、镜内 `>`、成功态文字 |
| `--dsw-alias-state-error` | `#B91C1C` | 行内错误文字 |
| brand-hover | `#6E79DB` | 主按钮 hover（Linear primary-hover 同源） |
| brand-active | `#4E5AC6` | 主按钮 active |
| ink-on-brand | `#FFFFFF` | 主按钮文字 |
| radius-chip / radius-panel | `6px` / `10px` | 控件 / 浮层 |
| shadow-panel | `0 10px 28px rgba(9,9,11,.14), 0 2px 6px rgba(9,9,11,.06)` | 浮层唯一阴影，轻 |
| focus-ring | `2px solid brand` + `offset 1px` | 键盘可见焦点 |
| font-stack | `inherit` | 不引外部字体，跟着宿主 |
| popover 宽 | `268px`，距视口边 `8px` 夹紧 | 一行放得下「会话名：github搜索-…」 |

对比度：`#18181B`/`#FFFFFF` ≈ 17.8:1，`#52525B`/`#FFFFFF` ≈ 7.6:1，`#FFFFFF`/`#5E6AD2` ≈ 4.9:1 —— 均 ≥ 4.5:1。
未在本机实测的变量（`label-secondary` / `bg-layer-3` / `state-error`）全部带 fallback 值，主题缺失也不掉色。

## 状态矩阵

| 状态 | chip | popover / 主按钮 |
| --- | --- | --- |
| default | hairline 描边、透明底 | 输入框空 → 主按钮 disabled（opacity .45） |
| hover | 底 layer-2、描边 l2 | 主按钮 `#6E79DB` |
| active | 底 layer-3 | 主按钮 `#4E5AC6` |
| focus-visible | 2px brand 外环 + 1px offset | 输入框换成 brand 描边 + 3px 18% 光晕 |
| disabled | ——（不出现） | 输入框与取消禁用、指针 progress，chip 变 spinner + 「开新会话…」 |
| loading | spinner 取代图标，文字「开新会话…」 | 主按钮 spinner + 「开新会话…」 |
| empty | 输入为空时 hint 是「回车开始 · Esc 关闭」 | 主按钮 disabled |
| error | 2.2s 后回到常态 | 行内红字 `role="alert"`，浮层不关，用户可改词重试 |
| done | 文字「已开新会话」+ brand 描边 2.2s | 浮层已关 |

## 交互与边缘情况

- **键盘**：点开自动聚焦输入框；`Enter` 提交；`Esc` 关闭（并 `stopPropagation`，不把 Esc 漏给对话输入框）；`Tab` 可退出。
- **关浮层**：document 捕获阶段的 mousedown 判 outside；`resize` / `scroll` 重新定位（`position: fixed` + 视口夹紧，浮层不被侧栏裁切）。
- **一次只做一件事**：`busy` 期间输入与按钮全禁用，避免连点开出多个会话。
- **降级**：会话创建失败 → 退化为 `uiWorkspace.startSession` 预填提示词（不发送），并在浮层里明确告诉用户「按回车发出」，不静默失败。
- **只开一个**：一次提交只新建一个会话；不追加到已有会话（用户要的是干净的新窗口）。
- **不动用户输入原话**：短名只用于标题，搜索指令里用的始终是输入框原文。

## 不做什么

- 不做 GitHub API 请求、不做搜索结果预览 —— 搜索由新会话里的模型完成，这里只负责「开门」。
- 不改宿主任何全局样式，不写 `!important`，全部样式收在 `.ghs-*` 前缀下。
- 不加设置项：只有一个交互，没有可调参数。
