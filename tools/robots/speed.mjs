// Measures on a phone profile: first paint, work per frame while a surface turns, and jumps of the page when a step is solved.
//   node tools/robots/speed.mjs [--slower 4] [--runs 5] [--limit]
// --slower is how many times the processor is slowed down. --limit fails above 1 s, below 55 frames a second or on a jump.
import { options, report, startBrowser } from "./browser.mjs";
import { startServer } from "./test-server.mjs";

const o = options({ slower: 4, runs: 5, limit: false }), test = report(`speed, processor ${o.slower}x slower`), server = await startServer(), browser = await startBrowser();
const middle = (list) => [...list].sort((a, b) => a - b)[list.length >> 1], phone = { width: 390, height: 844, calm: false };
const judge = (name, good, detail) => (o.limit ? test.ok(name, good, detail) : good || console.log(`       over the limit: ${name}`));

// how busy this machine is: the same sum every time, compare it before comparing two measurements
{ const page = await browser.newPage(phone); await page.cmd("Emulation.setCPUThrottlingRate", { rate: 1 }); const times = []; for (let i = 0; i < 9; i++) times.push(await page.run(() => { const t = performance.now(); let x = 0; for (let k = 0; k < 2e7; k++) x += Math.sqrt(k); return performance.now() - t + x * 0; })); console.log(`  this machine: ${Math.round(middle(times))} ms for a fixed sum`); await page.close(); }

// first paint: nothing in the cache, fast mobile network
for (const hash of ["#/", "#/r/mat-2/1"]) {
  const paints = [], ready = [], bytes = [];
  for (let i = 0; i < o.runs; i++) {
    const page = await browser.newPage(phone); let size = 0;
    page.on("Network.loadingFinished", (e) => { size += e.encodedDataLength; });
    await page.cmd("Emulation.setCPUThrottlingRate", { rate: o.slower });
    await page.cmd("Network.emulateNetworkConditions", { offline: false, latency: 60, downloadThroughput: (9e6 / 8), uploadThroughput: (3e6 / 8) });
    await page.load(`${server.url}/${hash}`); await page.run(() => ROBOT.ready());
    const [paint, all] = await page.run(async () => [await ROBOT.until(() => performance.getEntriesByName("first-contentful-paint")[0]?.startTime, 10000), performance.now()]);
    paints.push(paint); ready.push(all); bytes.push(size); await page.close();
  }
  console.log(`  ${hash}  first paint ${Math.round(middle(paints))} ms (${paints.map(Math.round).join(", ")}), usable ${Math.round(middle(ready))} ms, ${Math.round(middle(bytes) / 1024)} kB, not compressed`);
  judge(`${hash} paints in 1 s`, middle(paints) < 1000, middle(paints));
}

// a turning surface. Frames depend on this machine, the work per frame says more about a real phone
for (const [what, hash] of [["surface", "#/r/mat-2/1"], ["curve in space", "#/r/mat-1/1"], ["surface in a flux problem", "#/r/mat-10/1"]]) for (const full of [false, true]) {
  const page = await browser.newPage(phone); await page.openApp(server.url, hash);
  if (!(await page.run(() => ROBOT.hasFigure()))) { console.log(`  ${what} ${hash}: no figure`); await page.close(); continue; }
  if (full) { await page.tap(await page.run(() => ROBOT.SELECTORS.fullScreen)); await page.sleep(800); } else await page.run(() => ROBOT.showFigure());
  await page.cmd("Emulation.setCPUThrottlingRate", { rate: o.slower }); await page.cmd("Performance.enable");
  const metrics = async () => Object.fromEntries((await page.cmd("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
  const before = await metrics(), frames = await page.run((n) => ROBOT.turnFrames(n), 180), after = await metrics();
  const rate = 1000 / (frames.reduce((a, b) => a + b) / frames.length), part = (name) => (((after[name] - before[name]) * 1000) / frames.length).toFixed(1);
  console.log(`  ${what}${full ? ", full screen" : ""} ${hash}  ${rate.toFixed(0)} frames/s, ${frames.filter((t) => t > 20).length} of ${frames.length} late, slowest ${Math.round(Math.max(...frames))} ms; main thread ${part("TaskDuration")} ms a frame (script ${part("ScriptDuration")}, style ${part("RecalcStyleDuration")}, layout ${part("LayoutDuration")})`);
  judge(`${what}${full ? ", full screen" : ""} turns smoothly`, rate > 55, rate); await page.close();
}

// solving a step must not move what is above it
for (const width of [390, 1400]) {
  await server.setProgress({ s: {}, p: {} });
  const page = await browser.newPage({ ...phone, width, height: width < 800 ? 844 : 900 }); await page.openApp(server.url, "#/r/mat-1/1");
  const moved = await page.run(async () => {
    const shifts = []; new PerformanceObserver((list) => { for (const e of list.getEntries()) shifts.push(e.value); }).observe({ type: "layout-shift" });
    const jumps = [], steps = ROBOT.problem("mat-1", 0).steps;
    for (const [i, s] of steps.entries()) {
      const old = ROBOT.figure(); if (s.pick) ROBOT.options()[s.pick.findIndex((x) => x.ok)].click(); else if (s.answer === undefined) ROBOT.goOn(); else await ROBOT.answer(s.answer);
      await ROBOT.until(() => ROBOT.stepsDone() === i + 1); await ROBOT.sleep(900); const now = ROBOT.figure(), onPage = now.top - old.top, onScreen = now.y - old.y;
      jumps.push(Math.round(Math.abs(onPage) < Math.abs(onScreen) ? onPage : onScreen)); // it may scroll with the page or stay on the screen
    }
    return { jumps, score: shifts.reduce((a, b) => a + b, 0) };
  });
  console.log(`  solving mat-1/1 at ${width} px: layout shift score ${moved.score.toFixed(3)}, figure jumped by ${moved.jumps.join(", ")} px`);
  judge(`no jump at ${width} px`, moved.score < 0.1 && moved.jumps.every((y) => Math.abs(y) < 2), moved); await page.close();
}
if (!o.limit) test.ok("measured, nothing judged", true);
test.end();
