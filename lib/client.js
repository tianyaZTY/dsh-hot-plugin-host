window.__ModuleLoader__.load({
	id: "dsh-hot-plugin-host",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region helpers
		/** 执行 bundle 文本（classic script，内部会调用 window.__ModuleLoader__.load 注册 factory）。 */
		function runBundle(code) {
			const script = document.createElement("script");
			script.textContent = code;
			document.head.appendChild(script);
			script.remove();
		}
		/** 使模块表中已物化的旧实现失效（若 API 存在）。 */
		function invalidateModule(id) {
			const sink = window.__ModuleLoader__;
			if (sink && typeof sink.invalidate === "function") {
				try { sink.invalidate(id); } catch (e) { console.warn("[hot-plugin] invalidate 失败", id, e); }
			}
		}
		//#endregion
		//#region plugin body
		const inject = ["loader"];
		function apply(ctx) {
			const loaded = new Map(); // id -> { rev, entryId }

			function ensureLoaded(id, rev) {
				const cur = loaded.get(id);
				if (cur && cur.rev === rev) return;
				const isUpdate = Boolean(cur);
				fetch("/hot-plugins/" + encodeURIComponent(id) + "/client.js?rev=" + encodeURIComponent(rev))
					.then((r) => {
						if (!r.ok) throw new Error("hot plugin 拉取失败: HTTP " + r.status);
						return r.text();
					})
					.then(async (code) => {
						if (isUpdate) invalidateModule(id);
						runBundle(code);
						if (isUpdate && cur) {
							// 已有条目：尝试就地刷新（HMR 语义），失败则提示刷新页面
							try {
								const entry = ctx.loader.resolve(cur.entryId);
								if (entry && typeof entry.refresh === "function") {
									await entry.refresh();
								} else {
									console.warn("[hot-plugin] 该条目不支持就地刷新，请刷新页面: " + id);
								}
							} catch (e) {
								console.warn("[hot-plugin] 就地刷新失败，请刷新页面: " + id, e);
							}
						} else {
							const entryId = await ctx.loader.create({ name: id });
							loaded.set(id, { rev, entryId });
							console.log("[hot-plugin] 已加载", id, rev);
						}
					})
					.catch((err) => console.error("[hot-plugin] 加载失败", id, err));
			}

			function reconcile(items) {
				for (const item of items || []) ensureLoaded(item.id, item.rev);
			}

			// 1) 启动即对账（防错过事件）
			fetch("/hot-plugins/list")
				.then((r) => r.json())
				.then(reconcile)
				.catch(() => { /* 宿主未就绪时静默，SSE 会兜底 */ });

			// 2) SSE 订阅
			const es = new EventSource("/hot-plugins/events");
			es.onmessage = (ev) => {
				try {
					const d = JSON.parse(ev.data);
					if (d.type === "snapshot") reconcile(d.items);
					else if (d.type === "change") ensureLoaded(d.id, d.rev);
				} catch (e) {
					console.error("[hot-plugin] 事件解析失败", e);
				}
			};

			// 3) 卸载时关闭连接
			ctx.effect(() => () => es.close(), "hot-plugin-host: sse");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
