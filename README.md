# dsh-github-search

侧栏底部一枚「github search」小按键：输入关键词，自动新开一个会话去搜 GitHub —— 省掉每次手写一遍搜索指令。

## 它做什么

1. 点一下按键（在侧栏底部「热启动」右边），上方弹出一个小框；
2. 输入要搜的内容（中文或英文都行），回车；
3. 它立刻：
   - 新开一个会话并切过去；
   - 把会话命名为 `github搜索-<短名>`（短名由关键词自动压缩到 ≤9 个中英文单位，只影响标题）；
   - 发出这条消息：`在github上搜索【<你输入的原文>】，并说明该项目`。

按键上会短暂显示「已开新会话」，失败时浮层里留一行红字说明原因。

## 为什么短名和原文分开

会话标题要能一眼扫完，所以标题自动压缩；真正发给模型的搜索语句用的是**输入框原文**，不做任何改写。两者分开，标题短、搜索准。

## 装法

本地目录安装（本机 DSH Desktop）：

```
plugin_manager install_bundle  D:\DSH 插件制作\dsh-github-search
```

装好后刷新窗口（F5），侧栏底部出现按键。改 `client.js` 后也只需 F5，不用重启宿主。

## 兼容性说明

- 依赖宿主客户端服务 `sessions`（`create` / `using` / `retain`）与 `uiWorkspace`（`openSession` / `startSession`）。这两个是宿主自带服务，不需要额外插件。
- 用了 `sidebar.footer.action` 槽位；「热启动」也在这一槽（order 3），本按键 order 4 排在它右边。
- 没有任何 Host 侧逻辑：`index.js` 的 `apply()` 是空的，不注册路由、不注册工具、不起定时器。
- 降级链：`sessions.create` 不可用或失败 → 退化为「新会话 + 预填提示词」（用户按回车发出），并在浮层里提示。

## 设计

视觉契约见 `DESIGN.md`（档位：工具；单主参考：Linear；16 个 token；default/hover/active/focus-visible/disabled/loading/empty/error 全状态）。

## License

MIT
