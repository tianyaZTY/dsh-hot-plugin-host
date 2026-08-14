window.__ModuleLoader__.load({
	id: "demo-widget",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		//#region styles
		const css = ".dw_chip{position:absolute;right:12px;bottom:12px;z-index:40;display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-specific-menu);color:var(--dsw-alias-label-secondary);font-size:12px;box-shadow:var(--dsw-shadow-lv3);pointer-events:auto}.dw_dot{width:8px;height:8px;border-radius:50%;background:#34d399;animation:dwPulse 1.6s infinite}@keyframes dwPulse{0%{box-shadow:0 0 0 0 rgba(52,211,153,.45)}70%{box-shadow:0 0 0 6px rgba(52,211,153,0)}100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}}";
		const tagId = "demo-widget/chip.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "demo-widget";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region locales
		const zh = { "text": "热插件在线 · 运行中 {count} 个子代理", "updated": "更新于 {time}前" };
		const en = { "text": "hot plugin live · {count} subagents running", "updated": "updated {time} ago" };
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
		function makeUseSessions(list) {
			return function useSessions(selector) {
				const [v, setV] = react.useState(() => selector(list.getSnapshot()));
				react.useEffect(() => list.subscribe(() => setV(selector(list.getSnapshot()))), []);
				return v;
			};
		}
		//#endregion
		//#region component
		function DemoWidget({ useSessions, t }) {
			const byId = useSessions((s) => s.byId);
			const [now, setNow] = react.useState(() => Date.now());
			react.useEffect(() => {
				const timer = setInterval(() => setNow(Date.now()), 1000);
				return () => clearInterval(timer);
			}, []);
			let running = 0, last = 0;
			for (const id of Object.keys(byId)) {
				const s = byId[id];
				if (s && s.origin === "subagent") {
					if (s.running) running++;
					last = Math.max(last, s.updatedAt);
				}
			}
			return react.createElement(
				"div", { className: "dw_chip", title: t("updated", { time: fmtDur(now - last) }) },
				react.createElement("span", { className: "dw_dot" }),
				t("text", { count: running })
			);
		}
		//#endregion
		//#region plugin body
		const inject = ["sessions", "slots", "locale"];
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register("demo-widget", { zh, en }), "demo-widget: dictionaries");
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: "demo-widget",
				order: 30,
				locale: "demo-widget",
				inject: () => ({
					useSessions: makeUseSessions(ctx.sessions.list)
				})
			}, DemoWidget));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
