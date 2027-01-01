// A headless Chrome driven over its debugging protocol, without any package. One Chrome per robot, as many pages as it needs.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { sleep } from "./test-server.mjs";

const APP_MAP = readFileSync(join(import.meta.dirname, "app-map.js"), "utf8");
/* makes the page believe it is another day. The clock still runs, and is the same for all pages of one robot */
const STARTED = Date.now();
const clockAt = (date) => `{ const Real = Date, shift = ${new Date(date).getTime() - STARTED};
  globalThis.Date = class extends Real { constructor(...a) { a.length ? super(...a) : super(Real.now() + shift); } static now() { return Real.now() + shift; } }; }`;

export async function startBrowser() {
  const profile = mkdtempSync(join(tmpdir(), "faks-robot-chrome-"));
  const chrome = spawn(process.env.CHROME || "google-chrome", [
    "--headless=new", "--no-sandbox", "--hide-scrollbars", "--no-first-run", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
    `--remote-debugging-port=${process.env.CHROME_PORT || 0}`, `--user-data-dir=${profile}`, "about:blank",
  ], { stdio: "ignore", detached: true });
  const stop = () => {
    try { process.kill(-chrome.pid, "SIGKILL"); } catch {} // the whole group, Chrome has helpers
    for (let i = 0; i < 20; i++) try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 }); break; } catch {}
  };
  process.on("exit", stop);
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(130));
  chrome.on("error", (e) => { console.error(`Chrome did not start: ${e.message}. Set CHROME to its command.`); process.exit(1); });

  const where = join(profile, "DevToolsActivePort");
  for (let i = 0; !existsSync(where) || readFileSync(where, "utf8").split("\n").length < 2; i++) {
    if (i > 600) throw new Error("Chrome did not open its debugging port");
    await sleep(50);
  }
  const [port, path] = readFileSync(where, "utf8").split("\n");
  const socket = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });

  let last = 0;
  const waiting = new Map(), sessions = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data), call = waiting.get(message.id);
    if (!call) return sessions.get(message.sessionId)?.(message);
    waiting.delete(message.id);
    message.error ? call.fail(new Error(`${call.method}: ${message.error.message}`)) : call.done(message.result);
  };
  const send = (method, params = {}, sessionId) => new Promise((done, fail) => { waiting.set(++last, { done, fail, method }); socket.send(JSON.stringify({ id: last, method, params, sessionId })); });

  /* every page is its own device: own storage, size and theme */
  async function newPage({ width = 1400, height = 900, dark = false, calm = true, date = "2027-01-05T17:00:00", lang = "sl" } = {}) {
    const phone = width < 800;
    const { browserContextId } = await send("Target.createBrowserContext");
    const { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    const cmd = (method, params) => send(method, params, sessionId), errors = [], listeners = {};
    sessions.set(sessionId, ({ method, params }) => {
      listeners[method]?.(params);
      if (method === "Runtime.exceptionThrown") errors.push((params.exceptionDetails.exception?.description || params.exceptionDetails.text).slice(0, 300));
      if (method === "Page.javascriptDialogOpening") cmd("Page.handleJavaScriptDialog", { accept: true });
    });
    await cmd("Runtime.enable"); await cmd("Page.enable"); await cmd("Network.enable");
    await cmd("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: phone ? 2 : 1, mobile: phone });
    if (phone) await cmd("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await cmd("Emulation.setFocusEmulationEnabled", { enabled: true });
    await cmd("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }, { name: "prefers-reduced-motion", value: calm ? "reduce" : "no-preference" }] });
    await cmd("Page.addScriptToEvaluateOnNewDocument", { source: `${date ? clockAt(date) : ""}\ntry { localStorage.setItem("faks-lang", ${JSON.stringify(lang)}); } catch {}\n${APP_MAP}` });

    const page = {
      width, height, phone, errors, cmd, sleep,
      on: (method, listener) => { listeners[method] = listener; },
      /* runs a function inside the page, with plain values as arguments */
      async run(task, ...args) {
        const r = await cmd("Runtime.evaluate", { expression: `(${task})(...${JSON.stringify(args)})`, awaitPromise: true, returnByValue: true });
        if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text).slice(0, 500));
        return r.result.value;
      },
      async load(url) {
        const loaded = new Promise((done) => page.on("Page.loadEventFired", done));
        const { errorText } = await cmd("Page.navigate", { url });
        if (errorText) throw new Error(`${url}: ${errorText}`);
        await loaded;
      },
      async openApp(url, hash = "#/") { await page.load(`${url}/`); await page.run(() => ROBOT.ready()); if (hash !== "#/") await page.goTo(hash); },
      goTo: (hash) => page.run((h) => ROBOT.goTo(h), hash),
      async until(test, ms = 8000, ...args) {
        for (const end = Date.now() + ms; ;) { const got = await page.run(test, ...args); if (got || Date.now() > end) return got; await sleep(60); }
      },
      async shot(file, { full = false } = {}) {
        const { cssContentSize: size } = await cmd("Page.getLayoutMetrics");
        const clip = full ? { clip: { x: 0, y: 0, width, height: Math.min(size.height, 8000), scale: 1 }, captureBeyondViewport: true } : {};
        const { data } = await cmd("Page.captureScreenshot", { format: "png", ...clip });
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, Buffer.from(data, "base64"));
      },
      touch: (type, points) => cmd("Input.dispatchTouchEvent", { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) }),
      mouse: (type, x, y, more = {}) => cmd("Input.dispatchMouseEvent", { type, x, y, button: "left", ...more }),
      wheel: (x, y, deltaY, ctrl = false) => cmd("Input.dispatchMouseEvent", { type: "mouseWheel", x, y, deltaX: 0, deltaY, modifiers: ctrl ? 2 : 0 }),
      async key(key, code = 0) { for (const type of ["keyDown", "keyUp"]) await cmd("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode: code, ...(key === "Enter" && type === "keyDown" ? { text: "\r" } : {}) }); },
      typeText: (text) => cmd("Input.insertText", { text }),
      /* a real finger or mouse on the middle of an element, which must really be the thing under the finger */
      async tap(selector) {
        const at = await page.run((s) => ROBOT.middleOf(s), selector);
        if (!at) throw new Error(`nothing to tap: ${selector}`);
        if (phone) { await page.touch("touchStart", [at]); await page.touch("touchEnd", []); } else for (const type of ["mousePressed", "mouseReleased"]) await page.mouse(type, ...at, { clickCount: 1 });
        return at;
      },
      close: () => send("Target.disposeBrowserContext", { browserContextId }),
    };
    return page;
  }
  return { newPage, stop };
}

/* prints one line per check; the robot fails if any check does */
export function report(title) {
  let good = 0, bad = 0;
  console.log(title);
  return {
    ok(name, passed, detail) { passed ? good++ : bad++; console.log(`  ${passed ? "ok  " : "FAIL"} ${name}${passed || detail === undefined ? "" : `: ${JSON.stringify(detail)}`}`); return !!passed; },
    end() { console.log(`${bad ? "FAIL" : "PASS"} ${title}: ${good} ok, ${bad} failed`); process.exit(bad ? 1 : 0); },
  };
}
/* --name value and --name on the command line, the rest in order */
export function options(defaults) {
  const given = { ...defaults, rest: [] }, args = process.argv.slice(2);
  while (args.length) {
    const arg = args.shift(), name = arg.slice(2);
    if (!arg.startsWith("--")) given.rest.push(arg);
    else if (!(name in defaults)) { console.error(`unknown option ${arg}, there are: ${Object.keys(defaults).map((x) => `--${x}`).join(" ")}`); process.exit(2); }
    else if (typeof defaults[name] === "boolean") given[name] = true;
    else given[name] = typeof defaults[name] === "number" ? Number(args.shift()) : args.shift();
  }
  return given;
}
/* "2/3" keeps the second third of a list */
export const partOf = (list, part) => { const [i, n] = part.split("/").map(Number); return list.filter((_, at) => at % n === i - 1); };
