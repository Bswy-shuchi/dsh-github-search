/**
 * github search —— 纯客户端插件，Host 半边只是让 bundle 有一个可激活的入口。
 *
 * 全部逻辑在 client.js：侧栏底部「github search」小按键 → 输入关键词 → 调宿主已有的
 * sessions / uiWorkspace 服务创建并打开新会话、改名、发送「在github上搜索【…】，并说明该项目」。
 * 这里不注册任何 Host 路由、工具或定时器，apply 故意留空。
 */
export function apply() {}
