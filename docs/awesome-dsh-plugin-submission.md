# awesome-dsh-plugin 收录提交草稿

目标仓库：https://github.com/awesome-dsh-plugin/awesome-dsh-plugin
提交方式：PR（编辑 `plugins.json` + `README.md` 两处）

## 1. plugins.json —— 新增条目（建议插入 "Development & Runtime" 分类附近）

```json
{
  "name": "dsh-hot-plugin-host",
  "owner": "<你的 GitHub 用户名>",
  "url": "https://github.com/<你的 GitHub 用户名>/dsh-hot-plugin-host",
  "category": "dev",
  "description": {
    "en": "Hot-plugin host: install/update static client plugins at runtime — drop a bundle into the hot dir, every open page loads it live, no restart. Ships a subagent dashboard example.",
    "zh": "热插件宿主：运行中加载/更新静态客户端插件——把 bundle 丢进热目录，所有打开页面即时上线，免重启。附子智能体看板示例。"
  }
}
```

## 2. README.md —— 列表条目（放在 "Development & Runtime" 分类下）

```markdown
- [<用户名>/dsh-hot-plugin-host](https://github.com/<用户名>/dsh-hot-plugin-host) - Runtime plugin loading: a watched hot directory installs/updates client-plugin bundles live on every open page, no restart. Includes a right-column subagent dashboard example.
```

## 3. PR 标题与说明

```
title: Add dsh-hot-plugin-host (Development & Runtime)

body:
Adds [dsh-hot-plugin-host](https://github.com/<用户名>/dsh-hot-plugin-host):
runtime installation/update of static client plugins via a watched hot
directory (~/.dsh/hot-plugins) + SSE broadcast + loader.create mounting —
the same mechanism the official cordis client runner uses, giving hot
plugins the full fiber lifecycle. No restarts for future plugin work.

Verified on dsh rc.6: host routes (/hot-plugins/list|events|client.js),
hot-install of a demo widget and the subagent dashboard example.
```

## 4. 发布前置检查（PR 合并前完成）

- [ ] GitHub 仓库公开（`dsh-hot-plugin-host`），README 双语 + MIT LICENSE
- [ ] `package.json` 的 repository.url 改为真实地址
- [ ] npm 发布 `dsh-hot-plugin-host`（dsh-market 优先走 npm tarball，注册表校验）
- [ ] （可选）npm 发布 `dsh-client-ui-subagent-dashboard`
