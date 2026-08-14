/**
 * dsh-hot-plugin-host —— 宿主半端（Node）
 *
 * 能力：让「静态客户端插件」在运行中加载/更新，无需重启服务器。
 *
 * 机制：
 *   1. 监视热插件目录（默认 ~/.dsh/hot-plugins，可用环境变量 DSH_HOT_PLUGINS 覆盖）
 *      目录结构：<id>/client.js（bundle 内的 __ModuleLoader__.load id 必须等于目录名）
 *   2. 提供路由：
 *      - GET /hot-plugins/list            插件清单（id + rev）
 *      - GET /hot-plugins/events          SSE 事件流（新增/变更即推送）
 *      - GET /hot-plugins/<id>/client.js  插件 bundle（no-cache）
 *   3. 浏览器端（见 lib/client.js）订阅 SSE，新 bundle 出现即拉取并 loader.create 挂载。
 *
 * 信任模型：热插件目录 = 信任边界（等同启动 bundles）。仅限本机使用。
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const name = "dsh-hot-plugin-host";
export const inject = ["webServer"];

const HOT_DIR = process.env.DSH_HOT_PLUGINS || path.join(os.homedir(), ".dsh", "hot-plugins");
const POLL_MS = 1500;
const ID_RE = /^[A-Za-z0-9@._-]+$/;

function sseData(obj) {
  return "data: " + JSON.stringify(obj) + "\n\n";
}

export function apply(ctx) {
  fs.mkdirSync(HOT_DIR, { recursive: true });
  const known = new Map();       // id -> rev
  const connections = new Set(); // SSE 连接
  let seq = 0;

  function revOf(id) {
    try {
      const st = fs.statSync(path.join(HOT_DIR, id, "client.js"));
      return st.mtimeMs.toString(36) + "-" + st.size.toString(36);
    } catch {
      return null;
    }
  }

  function safeId(id) {
    if (typeof id !== "string" || !ID_RE.test(id) || id.includes("..")) return null;
    return id;
  }

  function inventory() {
    const out = [];
    let entries = [];
    try {
      entries = fs.readdirSync(HOT_DIR, { withFileTypes: true });
    } catch {
      return out;
    }
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      const rev = revOf(e.name);
      if (rev === null) continue;
      out.push({ id: e.name, rev });
    }
    return out;
  }

  function broadcast(payload) {
    const line = sseData(payload);
    for (const res of connections) {
      try {
        res.write(line);
      } catch {
        /* 连接已断开 */
      }
    }
  }

  function scan() {
    for (const item of inventory()) {
      const prev = known.get(item.id);
      if (prev !== item.rev) {
        known.set(item.id, item.rev);
        broadcast({ type: "change", id: item.id, rev: item.rev, seq: ++seq });
      }
    }
  }

  const timer = setInterval(scan, POLL_MS);
  scan();

  const disposeRoute = ctx.webServer.register({
    kind: "prefix",
    path: "/hot-plugins",
    handler: (req, res) => {
      let pathname = "";
      try {
        pathname = new URL(req.url, "http://dsh.local").pathname;
      } catch {
        res.writeHead(400);
        res.end();
        return;
      }
      if (pathname === "/hot-plugins/list") {
        const body = JSON.stringify(inventory());
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(body);
        return;
      }
      if (pathname === "/hot-plugins/events") {
        res.writeHead(200, {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        });
        res.write("retry: 2000\n\n");
        // 连接时补发全量清单，防止错过事件
        res.write(sseData({ type: "snapshot", items: inventory() }));
        connections.add(res);
        req.on("close", () => connections.delete(res));
        return;
      }
      const m = pathname.match(/^\/hot-plugins\/([^/]+)\/client\.js$/);
      if (m) {
        const id = safeId(decodeURIComponent(m[1]));
        if (!id) {
          res.writeHead(404);
          res.end();
          return;
        }
        const file = path.join(HOT_DIR, id, "client.js");
        fs.readFile(file, (err, buf) => {
          if (err) {
            res.writeHead(404);
            res.end();
            return;
          }
          res.writeHead(200, {
            "Content-Type": "text/javascript; charset=utf-8",
            "Cache-Control": "no-store",
          });
          res.end(buf);
        });
        return;
      }
      res.writeHead(404);
      res.end();
    },
  });

  return () => {
    clearInterval(timer);
    disposeRoute();
    for (const res of connections) res.destroy();
    connections.clear();
  };
}
