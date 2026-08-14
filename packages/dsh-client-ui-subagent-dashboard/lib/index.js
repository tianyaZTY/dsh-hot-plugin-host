/**
 * dsh-client-ui-subagent-dashboard —— 宿主半端（Node）
 *
 * 本包是纯客户端 UI 插件；宿主半端为空实现。
 * 浏览器半端见 lib/client.js（exports["./client"]，由 modules 节点半端
 * 扫描进 window.__DSH_BOOT__ 并提供 /plugins/<id>/client.js）。
 */
export const name = "dsh-client-ui-subagent-dashboard";
export const inject = [];

export function apply() {
  // 无宿主行为
}
