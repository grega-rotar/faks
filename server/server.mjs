// The study app on this computer:  node server/server.mjs
// Serves the app on localhost and keeps one file with the progress, so all devices share it.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { mkdir, readdir, readFile, rename, stat, writeFile, realpath } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = await realpath(join(dirname(fileURLToPath(import.meta.url)), ".."));
const STATE = process.env.FAKS_STATE || join(homedir(), ".local/state/faks/progress.json");
const PORT = +process.env.PORT || 4717;
const OPEN = /^(index\.html|IzpitniRokiStudenta\.ics|(html|app|originals|[^/.][^/]*\/text)(\/.+)?)$/; // nothing else in the repo is served
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".pdf": "application/pdf", ".webmanifest": "application/manifest+json", ".md": "text/plain; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".ics": "text/calendar; charset=utf-8" };
await mkdir(dirname(STATE), { recursive: true });

const answer = (res, code, body = "", type = "text/plain; charset=utf-8") => { res.writeHead(code, { "content-type": type, "cache-control": "no-store", "x-content-type-options": "nosniff" }); res.end(body); };
let queue = Promise.resolve();

async function state(req, res) {
  if (req.method === "GET") return answer(res, 200, await readFile(STATE, "utf8").catch((e) => { if (e.code === "ENOENT") return "{}"; throw e; }), "application/json");
  if (req.method !== "PUT") return answer(res, 405);
  // only the app's own page may write
  if (req.headers["content-type"] !== "application/json" || !["same-origin", undefined].includes(req.headers["sec-fetch-site"])) return answer(res, 403);
  let body = "";
  for await (const part of req) { body += part; if (body.length > 2e6) return answer(res, 413); }
  let data;
  try { data = JSON.parse(body); } catch { return answer(res, 400); }
  if (!data || typeof data.s !== "object" || typeof data.p !== "object") return answer(res, 400);
  queue = queue.catch(() => {}).then(async () => { await writeFile(`${STATE}.new`, JSON.stringify(data)); await rename(`${STATE}.new`, STATE); });
  await queue;
  answer(res, 204);
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
async function folder(file, path) {
  const list = (await readdir(file, { withFileTypes: true })).filter((f) => !f.name.startsWith(".")).sort((a, b) => b.isDirectory() - a.isDirectory() || a.name.localeCompare(b.name, "sl", { numeric: true }));
  const name = esc(path.split("/").at(-1));
  return `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name}</title><link rel="stylesheet" href="/html/assets/app.css"></head>
<body><main style="max-width:60rem;padding-top:40px"><div class="head"><div><p style="margin:0 0 8px">${esc(path.split("/").slice(0, -1).join(" / "))}</p><h1>${name}</h1></div><a class="btn" href="/">Nazaj v Faks</a></div>
<ul class="list">${list.map((f) => `<li class="line"><a href="/${esc([...path.split("/"), f.name].map(encodeURIComponent).join("/"))}">${esc(f.name)}${f.isDirectory() ? " /" : ""}</a></li>`).join("")}</ul></main></body></html>`;
}

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname).slice(1) || "index.html";
    if (path === "api/state") return await state(req, res);
    if (req.method !== "GET" && req.method !== "HEAD") return answer(res, 405);
    if (!OPEN.test(path)) return answer(res, 404, "Te strani ni.");
    const file = await realpath(join(ROOT, path)).catch(() => null);
    const info = file?.startsWith(ROOT + sep) ? await stat(file) : null;
    if (info?.isDirectory()) return answer(res, 200, await folder(file, path.replace(/\/$/, "")), TYPES[".html"]);
    if (!info?.isFile()) return answer(res, 404, "Te strani ni.");
    const tag = `"${info.size.toString(36)}-${Math.floor(info.mtimeMs).toString(36)}"`;
    const head = { "content-type": TYPES[extname(file).toLowerCase()] || "application/octet-stream", etag: tag, "cache-control": "no-cache", "x-content-type-options": "nosniff" };
    if (req.headers["if-none-match"] === tag) { res.writeHead(304, head); return res.end(); }
    res.writeHead(200, { ...head, "content-length": info.size });
    if (req.method === "HEAD") return res.end();
    createReadStream(file).on("error", () => res.destroy()).pipe(res);
  } catch (e) { console.error(e); if (!res.headersSent) answer(res, 500, "Napaka na strežniku."); else res.destroy(); }
}).listen(PORT, "127.0.0.1", () => console.log(`http://127.0.0.1:${PORT}`));
