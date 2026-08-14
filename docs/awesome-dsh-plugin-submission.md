# awesome-dsh-plugin 收录提交草稿（按官方 contributing.md 更新）

目标仓库：https://github.com/awesome-dsh-plugin/awesome-dsh-plugin
提交方式：PR（只改两个文件，各加一行；plugins.json 由 CI 自动生成，**不要手改**）

## 1. README.md —— "Development & Runtime" 分类下加一行

```markdown
- [tianyaZTY/dsh-hot-plugin-host](https://github.com/tianyaZTY/dsh-hot-plugin-host) - Runtime plugin loading for the Web UI: a watched hot directory installs/updates client-plugin bundles live on every open page, no restart. Includes a right-column subagent dashboard example.
```

## 2. README.zh.md —— 对应中文分类下加一行

```markdown
- [tianyaZTY/dsh-hot-plugin-host](https://github.com/tianyaZTY/dsh-hot-plugin-host) — Web UI 运行时插件加载：监视热目录，运行中安装/更新客户端插件 bundle，所有页面即时生效，免重启。附子智能体看板示例。
```

## 3. PR 标题与说明

```
title: Add dsh-hot-plugin-host (Development & Runtime)

body:
Adds tianyaZTY/dsh-hot-plugin-host: runtime install/update of static
client plugins via a watched hot directory (~/.dsh/hot-plugins) + SSE
broadcast + loader.create mounting — the same mechanism the official
cordis client runner uses, giving hot plugins the full fiber lifecycle.
No restarts for future plugin work.

Verified on dsh rc.6: host routes (/hot-plugins/list|events|client.js),
hot-install of a demo widget and the subagent dashboard example.
```

## 4. 前置检查清单（PR 合并前完成）

- [x] 仓库公开，README 双语 + MIT LICENSE
- [x] package.json 声明 `dsh.bundle` manifest（根包与子包均有）
- [x] 代码真实可用（本机运行验证）
- [x] package.json 的 repository.url 指向真实地址
- [ ] **添加 `dsh-plugin` topic**（token 权限不足，需在仓库 Settings → Topics 手动加，或放宽 token 后由 API 加）
- [ ] （推荐）npm 发布 `dsh-hot-plugin-host`——`npm login` 后执行
- [ ] （可选）npm 发布 `dsh-client-ui-subagent-dashboard`

## 5. 备选：手动提交（不放开 token 时）

1. 打开 https://github.com/awesome-dsh-plugin/awesome-dsh-plugin → Fork
2. 在你的 fork 里用 GitHub 网页编辑器改上面两个文件（各加一行）
3. 点 "Contribute" → Open pull request，粘贴第 3 节标题与正文
