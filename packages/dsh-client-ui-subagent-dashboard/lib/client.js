window.__ModuleLoader__.load({
	id: "dsh-client-ui-subagent-dashboard",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		//#region styles
		const css = ".sdb_root{display:flex;flex-direction:column;height:100%;min-height:0}.sdb_header{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--dsw-alias-border-l2)}.sdb_title{flex:1;min-width:0;font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sdb_close{flex:none;height:24px;padding:0 8px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary);font-size:12px;cursor:pointer}.sdb_close:hover{background:var(--dsw-alias-fill-l2);color:var(--dsw-alias-label-primary)}.sdb_list{flex:1;overflow:auto;padding:6px;--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2)}.sdb_group{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);padding:8px 6px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sdb_row{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:8px;cursor:pointer}.sdb_row:hover{background:var(--dsw-alias-fill-l2)}.sdb_dot{width:8px;height:8px;border-radius:50%;flex:none}.sdb_dotRunning{background:#34d399;animation:sdbPulse 1.6s infinite}.sdb_dotIdle{background:var(--dsw-alias-label-tertiary)}.sdb_dotDone{background:rgba(52,211,153,.35)}@keyframes sdbPulse{0%{box-shadow:0 0 0 0 rgba(52,211,153,.45)}70%{box-shadow:0 0 0 6px rgba(52,211,153,0)}100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}}.sdb_main{min-width:0;flex:1}.sdb_label{font-size:12.5px;line-height:17px;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sdb_meta{font-size:11px;line-height:15px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}.sdb_status{flex:none;font-size:11px;line-height:15px;color:var(--dsw-alias-label-secondary);white-space:nowrap}.sdb_detail{border-top:1px solid var(--dsw-alias-border-l2);padding:8px 8px 10px 24px;font-size:12px;line-height:20px;color:var(--dsw-alias-label-secondary)}.sdb_detailLine{display:flex;gap:6px;align-items:baseline}.sdb_detailKey{flex:none;color:var(--dsw-alias-label-tertiary);font-size:11px}.sdb_detailVal{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sdb_job{display:flex;gap:6px;align-items:center;font-size:11px;line-height:18px;color:var(--dsw-alias-label-secondary)}.sdb_jobKind{flex:none;background:var(--dsw-alias-fill-l2);color:var(--dsw-alias-label-secondary);border-radius:5px;padding:0 6px;font-size:11px}.sdb_jobLabel{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--dsw-font-mono)}.sdb_jobStatus{flex:none;color:var(--dsw-alias-label-tertiary)}.sdb_open{flex:none;height:24px;padding:0 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer;margin-top:4px}.sdb_open:hover{background:var(--dsw-alias-fill-l2);color:var(--dsw-alias-label-primary)}.sdb_empty{padding:24px 12px;text-align:center;font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}.sdb_toggle{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 8px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer}.sdb_toggle:hover{background:var(--dsw-alias-fill-l2);color:var(--dsw-alias-label-primary)}.sdb_toggleDot{width:7px;height:7px;border-radius:50%;flex:none}";
		const tagId = "dsh-client-ui-subagent-dashboard/dashboard.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-client-ui-subagent-dashboard";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region locales
		const zh = {
			"title": "子智能体看板",
			"toggle.title": "子智能体看板（{count} 运行中）",
			"close": "收起",
			"empty": "暂无子智能体",
			"parent": "父会话",
			"mode": "模式",
			"mode.one-shot": "一次性",
			"mode.continuable": "可继续",
			"updated": "更新于 {time}前",
			"jobs": "后台任务 {count}",
			"job.none": "无后台任务",
			"open.session": "打开会话查看过程",
			"running": "运行中",
			"idle": "空闲",
			"done": "已完成",
			"group.orphan": "（无父会话）"
		};
		const en = {
			"title": "Subagent Dashboard",
			"toggle.title": "Subagents ({count} running)",
			"close": "Close",
			"empty": "No subagents",
			"parent": "parent",
			"mode": "mode",
			"mode.one-shot": "one-shot",
			"mode.continuable": "continuable",
			"updated": "updated {time} ago",
			"jobs": "{count} jobs",
			"job.none": "no jobs",
			"open.session": "Open session",
			"running": "running",
			"idle": "idle",
			"done": "done",
			"group.orphan": "(no parent)"
		};
		//#endregion
		//#region helpers
		function fmtDur(ms) {
			const s = Math.max(0, Math.floor(ms / 1000));
			if (s < 60) return s + "s";
			const m = Math.floor(s / 60);
			if (m < 60) return m + "m" + (s % 60) + "s";
			const h = Math.floor(m / 60);
			if (h < 24) return h + "h" + (m % 60) + "m";
			return Math.floor(h / 24) + "d" + (h % 24) + "h";
		}
		function statusKey(s) {
			return s.running ? "running" : s.completed ? "done" : "idle";
		}
		function dotCss(s) {
			return s.running ? "sdb_dot sdb_dotRunning" : s.completed ? "sdb_dot sdb_dotDone" : "sdb_dot sdb_dotIdle";
		}
		//#endregion
		//#region 头部开关
		function DashboardToggle({ useSessions, t, openDetails }) {
			const byId = useSessions((s) => s.byId);
			let running = 0;
			for (const id of Object.keys(byId)) {
				const s = byId[id];
				if (s && s.origin === "subagent" && s.running) running++;
			}
			return react.createElement(
				"button",
				{
					className: "sdb_toggle",
					title: t("toggle.title", { count: running }),
					onClick: openDetails
				},
				react.createElement("span", { className: "sdb_toggleDot sdb_dot" + (running > 0 ? " sdb_dotRunning" : " sdb_dotIdle") }),
				"🤖 " + (running > 0 ? running : "")
			);
		}
		//#endregion
		//#region 看板面板
		function SubagentDashboard({ useSessions, t, closeDetails, openChild }) {
			const byId = useSessions((s) => s.byId);
			const catalogs = useSessions((s) => s.subagentsByParent);
			const jobsBySession = useSessions((s) => s.jobsBySession);
			const [expanded, setExpanded] = react.useState(null);
			const [now, setNow] = react.useState(() => Date.now());
			react.useEffect(() => {
				const timer = setInterval(() => setNow(Date.now()), 1000);
				return () => clearInterval(timer);
			}, []);
			// 收集子代理并按父会话分组
			const groups = react.useMemo(() => {
				const map = new Map();
				for (const id of Object.keys(byId)) {
					const s = byId[id];
					if (!s || s.origin !== "subagent") continue;
					const pid = s.parentId || "";
					if (!map.has(pid)) map.set(pid, []);
					map.get(pid).push(s);
				}
				const out = [];
				for (const [pid, list] of map) {
					list.sort((a, b) => {
						const ka = statusKey(a), kb = statusKey(b);
						return (ka === "running" ? 0 : 1) - (kb === "running" ? 0 : 1) || b.updatedAt - a.updatedAt;
					});
					const parent = pid ? byId[pid] : null;
					out.push({
						pid,
						parentTitle: parent ? parent.displayTitle : t("group.orphan"),
						rows: list
					});
				}
				out.sort((a, b) => b.rows.length - a.rows.length);
				return out;
			}, [byId, t]);
			const total = groups.reduce((n, g) => n + g.rows.length, 0);
			const runningCount = groups.reduce((n, g) => n + g.rows.filter((r) => r.running).length, 0);
			const header = react.createElement(
				"div", { className: "sdb_header" },
				react.createElement("span", { className: "sdb_title" }, "🤖 " + t("title") + "（" + total + "）"),
				react.createElement(
					"button", { className: "sdb_close", title: t("close"), onClick: closeDetails },
					"✕"
				)
			);
			let body;
			if (total === 0) {
				body = react.createElement("div", { className: "sdb_empty" }, t("empty"));
			} else {
				body = groups.map((g) => {
					const groupHeader = react.createElement(
						"div", { className: "sdb_group" },
						g.parentTitle + " · " + g.rows.length
					);
					const items = g.rows.map((s) => {
						const isOpen = expanded === s.id;
						// 模式：从目录条目取
						let mode = null;
						const catalog = catalogs[s.parentId];
						if (catalog && catalog.entries) {
							const e = catalog.entries.find((x) => x.id === s.id);
							if (e && e.mode) mode = e.mode;
						}
						const jobs = jobsBySession[s.id] || [];
						const row = react.createElement(
							"div",
							{
								key: s.id,
								className: "sdb_row",
								title: s.id,
								onClick: () => setExpanded(isOpen ? null : s.id)
							},
							react.createElement("span", { className: dotCss(s) }),
							react.createElement(
								"span", { className: "sdb_main" },
								react.createElement("div", { className: "sdb_label" }, s.displayTitle || s.id),
								react.createElement("div", { className: "sdb_meta" }, t("updated", { time: fmtDur(now - s.updatedAt) }))
							),
							react.createElement("span", { className: "sdb_status" }, t(statusKey(s)))
						);
						if (!isOpen) return row;
						// 展开细节
						const detailLines = [
							[t("parent"), g.parentTitle],
							[t("mode"), mode ? t("mode." + mode) : "—"],
							[t("updated"), t("updated", { time: fmtDur(now - s.updatedAt) })],
							[t("jobs"), jobs.length > 0 ? t("jobs", { count: jobs.length }) : t("job.none")]
						].map(([k, v]) => react.createElement(
							"div", { key: k, className: "sdb_detailLine" },
							react.createElement("span", { className: "sdb_detailKey" }, k),
							react.createElement("span", { className: "sdb_detailVal" }, v)
						));
						const jobRows = jobs.slice(0, 5).map((j) => react.createElement(
							"div", { key: j.id, className: "sdb_job" },
							react.createElement("span", { className: "sdb_jobKind" }, j.kind),
							react.createElement("span", { className: "sdb_jobLabel", title: j.label }, j.label),
							react.createElement("span", { className: "sdb_jobStatus" }, j.status + (j.detail ? " · " + j.detail : ""))
						));
						const openBtn = (mode && s.parentId)
							? react.createElement(
								"button",
								{
									className: "sdb_open",
									onClick: (ev) => {
										ev.stopPropagation();
										openChild({ parentSessionId: s.parentId, childSessionId: s.id, mode });
									}
								},
								t("open.session")
							)
							: null;
						return react.createElement(
							"div", { key: s.id },
							row,
							react.createElement("div", { className: "sdb_detail" }, detailLines, jobRows, openBtn)
						);
					});
					return [groupHeader].concat(items);
				});
			}
			return react.createElement(
				"div", { className: "sdb_root" },
				header,
				react.createElement("div", { className: "sdb_list" }, body)
			);
		}
		//#endregion
		//#region plugin body
		const inject = ["sessions", "slots", "locale", "layout"];
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register("subagent-dashboard", { zh, en }), "subagent-dashboard: dictionaries");
			// 激活即打开右侧列（用户可收起，头部按钮再开）
			ctx.effect(() => { ctx.layout.openDetails(); }, "subagent-dashboard: open details");
			// 会话头部开关
			ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register({
				name: "conversation.session.header.actions",
				id: "subagent-dashboard-toggle",
				order: 12,
				locale: "subagent-dashboard",
				inject: () => ({ openDetails: () => ctx.layout.openDetails() })
			}, DashboardToggle));
			// 右侧列面板（priority -1 < DetailsPanel 的默认 0，single 槽胜出）
			ctx.slots.inject("details", () => ctx.slots.register({
				name: "details",
				id: "subagent-dashboard",
				priority: -1,
				locale: "subagent-dashboard",
				inject: () => ({
					closeDetails: () => ctx.layout.closeDetails(),
					openChild: (address) => ctx.sessions.openSubagent(address)
				})
			}, SubagentDashboard));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
