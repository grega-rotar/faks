// Photographs the app at a true width.
//   node tools/robots/tour.mjs --out folder [--width 390 --height 844] [--dark] [--part 1/4] [--full] [--sheet] [--english] [--date 2027-01-05T17:00:00] [name filter]
// --full takes the whole length of a page, --sheet also puts all pictures on contact sheets. --list only prints the names.
// "new" pictures are a student on the first evening, all the others have a made-up week of study behind them.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { options, partOf, report, startBrowser } from "./browser.mjs";
import { papers, questionTopics, routes, usedProgress } from "./content.mjs";
import { startServer } from "./test-server.mjs";

const o = options({ out: "", width: 1400, height: 900, dark: false, part: "1/1", full: false, sheet: false, english: false, date: "2027-01-05T17:00:00", list: false });
const nameOf = (route) => route.slice(2).replace(/[^\w-]+/g, "-") || "home", exam = papers.find((p) => p.subject === "mat").id, topic = questionTopics.find((t) => t.qs.length).id;
const shot = (name, route, then, more) => ({ name, route, then, ...more }), fresh = { fresh: true }, outside = { outside: true };
const click = (selector) => async (page) => { await page.tap(selector); await page.sleep(500); };
const named = (name) => async (page) => click(await page.run((n) => ROBOT.SELECTORS[n], name))(page);
const both = (...steps) => async (page) => { for (const step of steps) await step(page); };
const solved = (id, n, steps, then) => async (page) => { await page.run((...a) => ROBOT.start(...a), id, n, steps); await then?.(page); };
const answer = (text) => (page) => page.run((t) => ROBOT.answer(t), text);
const ask = (text) => async (page) => { await page.run((t) => { if (!ROBOT.tutor.panelOpen()) ROBOT.tutor.toggle(); return ROBOT.tutor.ask(t); }, text); await page.sleep(500); };
const explain = (how) => async (page) => { await page.run((h) => { ROBOT.tutor.tapText(ROBOT.tutor.statement); ROBOT.tutor.choose(h); }, how); await page.until(() => !!ROBOT.tutor.explained()); };
const search = (text) => async (page) => { await page.run(() => ACT.find()); await page.sleep(300); await page.typeText(text); await page.sleep(500); };
const wrongPassword = async (page) => { await page.tap("input[type=password]"); await page.typeText("narobe-narobe"); await page.key("Enter", 13); await page.until(() => !!document.querySelector("[role=alert]")); };

const list = [
  ...["#/", "#/koledar", "#/mat", "#/mat/naloge", "#/teme", "#/izpiti", "#/napake", "#/r/mat-1/1"].map((r) => shot(`new-${nameOf(r)}`, r, null, fresh)),
  ...routes.map((r) => shot(nameOf(r), r)),
  shot("state-problem-middle", "#/", solved("mat-2", 0, 2)), shot("state-problem-wrong", "#/", solved("mat-2", 0, 1, answer("98765"))),
  shot("state-problem-hint", "#/", solved("mat-2", 0, 1, (p) => p.run(() => ROBOT.help("hint")))), shot("state-problem-solved", "#/", solved("mat-2", 0, 99)), shot("state-problem-final", "#/", solved("mat-1", 0, 0, (p) => p.run(() => ROBOT.help("final")))),
  shot("state-figure-full-curve", "#/r/mat-1/1", named("fullScreen")), shot("state-figure-full-surface", "#/r/mat-2/1", named("fullScreen")), shot("state-figure-full-flat", "#/r/oe-1/1", named("fullScreen")),
  shot("state-tutor-open", "#/mat/1-1", named("askButton")), shot("state-tutor-figure", "#/r/mat-1/1", ask("Nariši mi, kaj se dogaja")), shot("state-tutor-answer", "#/", ask("Kaj naj se učim najprej?")),
  shot("state-tutor-picture", "#/r/mat-1/1", ask("Kako dela motor?")), shot("state-explain", "#/r/mat-1/1", explain("explain")), shot("state-explain-figure", "#/r/mat-1/1", explain("draw")),
  shot("state-question", `#/vaja/${topic}/0`), shot("state-question-open", `#/vaja/${topic}/2`, both(click("#all"), click('[data-mark="part"]'))), shot("state-question-end", `#/vaja/${topic}/99`),
  shot("state-search-empty", "#/", search("")), shot("state-search", "#/", search("stokes")), shot("state-search-nothing", "#/", search("qqqq")),
  ...(o.width < 860 ? [shot("state-menu", "#/", named("burger"))] : []),
  shot("state-mock-before", `#/poskus/${exam}`), shot("state-mock-running", `#/poskus/${exam}`, click('[data-act="startmock"]')), shot("state-mock-home", "#/"),
  shot("state-mock-check", `#/poskus/${exam}`, click('[data-act="endmock"]')),
  shot("state-mock-result", `#/poskus/${exam}`, async (p) => { await p.run(() => { for (const i of ROBOT.all("[data-points]")) { i.value = Math.round(i.max / 2); i.dispatchEvent(new Event("input")); } }); await click("#savemock")(p); }),
  shot("gate-sign-in", "public", null, outside), shot("gate-sign-in-wrong", "public", wrongPassword, outside),
  shot("gate-password", "geslo", null, outside), shot("gate-settings", "nastavitve", null, outside), shot("gate-folder", "originals/Matematika%20III", null, outside), shot("gate-missing", "nic.html", null, outside),
];
const wanted = partOf(list.filter((x) => new RegExp(o.rest[0] || ".").test(x.name) && !x.name.startsWith("state-mock")), o.part).concat(o.part.startsWith("1/") ? list.filter((x) => x.name.startsWith("state-mock") && new RegExp(o.rest[0] || ".").test(x.name)) : []); // a mock exam goes in order, so it stays together
if (o.list) { console.log(wanted.map((x) => x.name).join("\n")); process.exit(); }
if (!o.out) { console.error("--out folder is missing"); process.exit(2); }

const folder = resolve(o.out, `${o.width}-${o.dark ? "dark" : "light"}`); mkdirSync(folder, { recursive: true });
const test = report(`tour ${o.width}x${o.height} ${o.dark ? "dark" : "light"}, part ${o.part}`), server = await startServer(), browser = await startBrowser();
const look = { width: o.width, height: o.height, dark: o.dark, date: o.date, lang: o.english ? "en" : "sl" };
let page, used = false; const errors = [], failed = [];
for (const item of wanted.sort((a, b) => !!b.fresh - !!a.fresh)) {
  try {
    if (!item.fresh && !used) { await server.setProgress(usedProgress(o.date)); used = true; page?.close(); page = null; }
    if (item.outside) { page?.close(); page = await browser.newPage(look); await page.load(item.route === "public" ? server.publicUrl : `${server.url}/${item.route}`); }
    else { if (!page) { page = await browser.newPage(look); await page.openApp(server.url); } await page.goTo(item.route); }
    await item.then?.(page); await page.sleep(250);
    await page.shot(join(folder, `${item.name}.png`), { full: o.full });
  } catch (e) { failed.push(`${item.name}: ${e.message.slice(0, 200)}`); page?.close(); page = null; }
  if (page?.errors.length) errors.push(`${item.name}: ${page.errors.splice(0).join(" | ")}`);
  if (item.outside || /^state-(figure|tutor|search|menu|explain)/.test(item.name)) { page?.close(); page = null; } // leave nothing open for the next picture
}
test.ok(`${wanted.length - failed.length} of ${wanted.length} pictures in ${folder}`, !failed.length, failed);
test.ok("no script errors", !errors.length, errors);

if (o.sheet) { // contact sheets, made by the same browser
  const columns = o.width < 800 ? 10 : 5, size = o.width < 800 ? 200 : 400, perSheet = columns * (o.width < 800 ? 3 : 5), file = join(folder, "sheet.html");
  for (let i = 0; i * perSheet < wanted.length; i++) {
    const cells = wanted.slice(i * perSheet, (i + 1) * perSheet).map((x) => `<figure><img src="${x.name}.png"><figcaption>${x.name}</figcaption></figure>`).join("");
    writeFileSync(file, `<!DOCTYPE html><style>body{margin:8px;background:#888;display:grid;grid-template-columns:repeat(${columns},${size}px);gap:8px;font:12px sans-serif}figure{margin:0}img{width:100%;height:${Math.round((size * o.height) / o.width)}px;object-fit:cover;object-position:top;display:block}</style>${cells}`);
    const sheet = await browser.newPage({ width: columns * (size + 8) + 8, height: 900, date: "" }); await sheet.load(pathToFileURL(file).href);
    await sheet.shot(join(folder, `sheet-${o.part.replace("/", "of")}-${i + 1}.png`), { full: true }); await sheet.close();
  }
  rmSync(file);
}
test.end();
