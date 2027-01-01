// Proves that a test copy can't touch the real progress, and that its public port is closed without the password.
//   node tools/robots/isolation.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { report } from "./browser.mjs";
import { usedProgress } from "./content.mjs";
import { canWrite, PASSWORD, REAL_STATE, ROOT, sandbox, startServer } from "./test-server.mjs";

const test = report("isolation"), server = await startServer(), flags = sandbox(server.folder);
await server.setProgress(usedProgress());
test.ok("progress goes to the temporary folder", existsSync(join(server.folder, "progress.json")) && Object.keys((await server.progress()).p.done).length > 5);
for (const path of [REAL_STATE, join(REAL_STATE, "progress.json"), join(REAL_STATE, "lock.json"), join(ROOT, "index.html")]) test.ok(`node refuses to write ${path.replace(process.env.HOME, "~")}`, !canWrite(flags, path));
const other = mkdtempSync(join(realpathSync(tmpdir()), "faks-robot-other-")); // the real server, told to keep progress outside its folder
const run = spawnSync(process.execPath, [...flags, join(ROOT, "server/server.mjs")], { env: { PATH: process.env.PATH, HOME: other, PORT: "1" }, encoding: "utf8", timeout: 10000 });
test.ok("the server itself stops when it would write anywhere else", run.status !== 0 && /ERR_ACCESS_DENIED/.test(run.stderr) && !existsSync(join(other, ".local")), run.stderr.slice(0, 300));
rmSync(other, { recursive: true });
for (const port of ["4717", "4727"]) { const r = spawnSync(process.execPath, [join(import.meta.dirname, "test-server.mjs")], { env: { ...process.env, PORT: port }, encoding: "utf8", timeout: 10000 }); test.ok(`port ${port} of the live app is refused`, r.status !== 0 && /not allowed/.test(r.stderr)); }

const ask = (path, more) => fetch(`${server.publicUrl}/${path}`, { redirect: "manual", ...more }), signIn = (geslo) => ask("", { method: "POST", body: new URLSearchParams({ geslo }) });
for (const path of ["api/state", "api/tutor", "index.html", "html/data/tasks.js", "nastavitve", "geslo"]) test.ok(`public port without password: ${path} is closed`, (await ask(path)).status === 401);
test.ok("wrong password is refused", (await signIn("narobe-narobe")).status === 401);
const signed = await signIn(PASSWORD), cookie = signed.headers.get("set-cookie")?.split(";")[0];
test.ok("right password signs in", signed.status === 303 && (await ask("api/state", { headers: { cookie } })).status === 200);
for (const path of ["nastavitve", "geslo"]) test.ok(`${path} stays closed on the public port when signed in`, (await ask(path, { headers: { cookie } })).status === 404);
let status = 0; for (let i = 0; i < 6; i++) ({ status } = await signIn("narobe-narobe")); test.ok("guessing is slowed down", status === 429, status);
test.end();
