// An isolated test copy of the app:  node tools/robots/test-server.mjs
// Own progress folder, own free ports, a fake tutor and a fake picture service. Stops with Ctrl+C and leaves nothing behind.
// Node's permission flags let the server write only into its temporary folder, so the real progress can't be changed even by mistake.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = realpathSync(join(import.meta.dirname, "../.."));
export const PASSWORD = "robot-geslo-123";
export const REAL_STATE = join(homedir(), ".local/state/faks");
export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const LIVE_PORTS = [4717, 4727];

const listen = (server, port) => new Promise((done, fail) => server.once("error", fail).listen(port, "127.0.0.1", () => done(server.address().port)));
async function freePort() {
  const probe = createServer(), port = await listen(probe, 0);
  await new Promise((done) => probe.close(done));
  return port;
}
async function portFrom(name) {
  const port = process.env[name] ? Number(process.env[name]) : await freePort();
  if (!(port > 0) || LIVE_PORTS.includes(port)) throw new Error(`${name}=${process.env[name]} is not allowed for a test copy`);
  return port;
}

/* node flags that allow reading everything and writing only to one folder */
export function sandbox(folder) {
  const flags = ["--no-warnings", "--permission", "--allow-fs-read=*", `--allow-fs-write=${folder}`, "--allow-child-process"];
  return process.allowedNodeEnvironmentFlags.has("--allow-net") ? [...flags, "--allow-net"] : flags; // newer versions of node guard the network too
}
export function canWrite(flags, path) {
  const answer = execFileSync(process.execPath, [...flags, "-p", `process.permission.has("fs.write", ${JSON.stringify(path)})`], { encoding: "utf8" });
  return answer.trim() === "true";
}

/* stands in for the picture service: any prompt gives the app's own icon */
async function fakePictures() {
  const { readFile } = await import("node:fs/promises");
  const data = (await readFile(join(ROOT, "html/assets/icon-180.png"))).toString("base64");
  const server = createServer(async (req, res) => {
    for await (const _ of req); // read to the end
    if (req.url.includes("/models")) return res.end("{}");
    res.end(JSON.stringify({ steps: [{ type: "model_output", content: [{ type: "image", data }] }] }));
  });
  return { port: await listen(server, 0), stop: () => server.close() };
}

export async function startServer() {
  const port = await portFrom("PORT"), publicPort = await portFrom("PUBLIC_PORT");
  const folder = mkdtempSync(join(realpathSync(tmpdir()), "faks-robot-state-"));
  const flags = sandbox(folder);
  if (canWrite(flags, join(REAL_STATE, "progress.json")) || !canWrite(flags, join(folder, "progress.json"))) throw new Error("the test copy is not isolated");
  const pictures = await fakePictures();
  const child = spawn(process.execPath, [...flags, join(ROOT, "server/server.mjs")], {
    env: {
      PATH: process.env.PATH, HOME: folder, PORT: port, PUBLIC_PORT: publicPort, PUBLIC_URL: "https://faks.test",
      FAKS_STATE: join(folder, "progress.json"), FAKS_GOOGLE: `http://127.0.0.1:${pictures.port}`,
      FAKS_TUTOR: JSON.stringify([process.execPath, join(import.meta.dirname, "fake-tutor.mjs")]),
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let log = "";
  child.stderr.setEncoding("utf8").on("data", (text) => { log += text; });
  const stop = () => { child.kill(); pictures.stop(); rmSync(folder, { recursive: true, force: true }); };
  process.on("exit", stop);
  const url = `http://127.0.0.1:${port}`;
  for (let i = 0; ; i++) {
    if (child.exitCode !== null || i > 300) throw new Error(`the server did not start\n${log}`);
    if (await fetch(`${url}/api/state`).then((r) => r.ok, () => false)) break;
    await sleep(50);
  }
  const post = (path, fields) => fetch(`${url}/${path}`, { method: "POST", body: new URLSearchParams(fields) });
  await post("geslo", { geslo: PASSWORD });
  await post("nastavitve", { kljuc: "robot-key-robot-key-robot", meja: "60" });
  return {
    url, folder, publicUrl: `http://127.0.0.1:${publicPort}`, stop, log: () => log,
    progress: async () => (await fetch(`${url}/api/state`)).json(),
    setProgress: (data) => fetch(`${url}/api/state`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(data) }),
  };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit());
  const server = await startServer();
  console.log(`app            ${server.url}\nwith password  ${server.publicUrl}  (${PASSWORD})\nprogress       ${server.folder}`);
}
