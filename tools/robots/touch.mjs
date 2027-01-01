// Real touches, mouse, wheel and keys on a figure and on the answer field.
//   node tools/robots/touch.mjs [--width 390 --height 844] [--shots folder]
import { join } from "node:path";
import { options, report, startBrowser } from "./browser.mjs";
import { topics } from "./content.mjs";
import { startServer } from "./test-server.mjs";

const o = options({ width: 390, height: 844, shots: "" }), test = report(`touch at ${o.width}x${o.height}`);
const server = await startServer(), page = await (await startBrowser()).newPage({ ...o, calm: false }), { phone, run, until } = page;
const names = async (name) => run((n) => ROBOT.SELECTORS[n] || ROBOT.SELECTORS.views[n], name);
const press = async (name) => { await page.tap(await names(name)).catch((e) => test.ok(`button ${name}`, false, e.message)); await still(); };
const figure = () => run(() => ROBOT.figure());
const still = async () => { let last; for (let i = 0, same = 0; i < 60 && same < 3; i++) { await page.sleep(60); const { picture } = await figure(); same = picture === last ? same + 1 : 0; last = picture; } }; // until all motion ends
const show = async () => { await run(() => ROBOT.showFigure()); await still(); return figure(); };
const picture = async (name) => o.shots && page.shot(join(o.shots, `${name}-${o.width}.png`));
const drag = async (from, step, n) => {
  const at = (i) => [from[0] + step[0] * i, from[1] + step[1] * i];
  if (phone) { await page.touch("touchStart", [from]); for (let i = 1; i <= n; i++) { await page.touch("touchMove", [at(i)]); await page.sleep(16); } await page.touch("touchEnd", []); }
  else { await page.mouse("mousePressed", ...from); for (let i = 1; i <= n; i++) { await page.mouse("mouseMoved", ...at(i), { buttons: 1 }); await page.sleep(16); } await page.mouse("mouseReleased", ...at(n)); }
  await still();
};
const pinch = async (f, by) => {
  const fingers = (d, up) => [[f.x - d, f.y - up], [f.x + d, f.y - up]];
  await page.touch("touchStart", fingers(50, 0).slice(0, 1)); await page.touch("touchStart", fingers(50, 0));
  for (let i = 1; i <= 8; i++) { await page.touch("touchMove", fingers(50 * (1 + ((by - 1) * i) / 8), i * 2)); await page.sleep(16); }
  await page.touch("touchEnd", []); await still();
};

// the figure on the page
await page.openApp(server.url, "#/r/mat-1/1");
let a = await show(), b;
if (phone) {
  const view = () => run(() => [visualViewport.scale, Math.round(scrollY)]), was = await view();
  await pinch(a, 2.2); b = await figure();
  test.ok("pinch zooms the figure", b.size > a.size * 1.7, [a.size, b.size]);
  test.ok("and not the page", JSON.stringify(await view()) === JSON.stringify(was), [was, await view()]); await picture("pinched");
  await pinch(b, 0.4); a = await figure(); test.ok("pinch back", a.size < b.size * 0.6, [b.size, a.size]);
  await press("zoomReset"); a = await figure();
  await drag([a.x - 60, a.y], [12, 0], 8); b = await figure(); test.ok("one finger turns it", a.picture !== b.picture);
  const y = await run(() => scrollY); await drag([b.x, b.y + 40], [0, -14], 10);
  test.ok("an upward swipe still scrolls the page", (await until((from) => scrollY > from + 40, 2000, y)), [y, await run(() => scrollY)]);
} else {
  await page.mouse("mouseMoved", a.x, a.y, { button: "none" });
  await page.wheel(a.x, a.y, -120); await page.sleep(300); await still(); b = await show();
  test.ok("plain wheel leaves the figure alone", Math.abs(b.size - a.size) < 1, [a.size, b.size]);
  await page.wheel(b.x, b.y, -60, true); await page.sleep(200); await still(); b = await figure();
  test.ok("Ctrl and wheel zooms", b.size > a.size * 1.3, [a.size, b.size]);
  await press("zoomReset"); b = await figure(); test.ok("first view is back", Math.abs(b.size - a.size) < 2, [a.size, b.size]);
  await drag([b.x - 60, b.y], [12, 0], 8); test.ok("dragging turns it", (await figure()).picture !== b.picture); await press("zoomReset");
}
a = await show(); await press("zoomIn"); await until((size) => ROBOT.figure().size > size * 1.4, 3000, a.size); b = await figure(); test.ok("plus", b.size > a.size * 1.4, [a.size, b.size]);
await press("zoomOut"); await press("zoomOut"); b = await figure(); test.ok("minus goes below the start", b.size < a.size * 0.8, [a.size, b.size]); await press("zoomReset");

// full screen
await press("fullScreen"); b = await figure(); await picture("full");
test.ok("full screen fills the screen", b.w >= o.width - 1 && b.h > o.height * 0.6, [b.w, b.h]);
test.ok("all its buttons are on the screen", await run(() => ROBOT.fullScreenFits()));
if (phone) { await pinch(b, 2); a = await figure(); test.ok("pinch in full screen", a.size > b.size * 1.6, [b.size, a.size]); }
else { await page.wheel(b.x + 100, b.y, -200); await page.sleep(200); await still(); a = await figure(); test.ok("wheel in full screen", a.size > b.size * 1.1, [b.size, a.size]); }
for (const view of ["top", "front", "side"]) { const last = (await figure()).picture; await press(view); test.ok(`view ${view}`, (await figure()).picture !== last); }
await page.tap(await names("play")); await page.sleep(300); a = await figure(); await page.sleep(300); b = await figure(); test.ok("slider plays by itself", a.picture !== b.picture);
await page.tap(await names("play")); await page.sleep(300); a = await figure(); await page.sleep(300); b = await figure(); test.ok("and stops", a.picture === b.picture);
if (phone) await page.tap(await names("fullScreen"));
else {
  await page.key("ArrowLeft", 37); await still(); test.ok("arrow key turns it", (await figure()).picture !== b.picture);
  await page.key("Escape", 27);
}
test.ok("full screen closes, the problem stays", await until(() => !ROBOT.isFullScreen() && location.hash === "#/r/mat-1/1" && ROBOT.hasFigure(), 2000)); await still();
b = await show(); test.ok("figure fits the page again", b.w < o.width, b.w);

// a flat figure
await page.goTo("#/r/ks-1/1"); await show();
test.ok("a flat figure has no view buttons", await run(() => !ROBOT.figureHasViews()));
await press("fullScreen"); a = await figure(); await drag([a.x, a.y], [10, 5], 6); test.ok("a flat figure moves", (await figure()).picture !== a.picture);
await run(() => history.back()); test.ok("going back closes full screen", await until(() => !ROBOT.isFullScreen(), 2000));

// writing an answer: real taps, text and the key Enter
await page.goTo("#/r/mat-2/1"); const at = topics["mat-2"].tasks[0].steps.findIndex((s) => s.answer !== undefined), { answer } = topics["mat-2"].tasks[0].steps[at];
await run((n) => ROBOT.start("mat-2", 0, n), at);
if (await run(() => !!ROBOT.first(ROBOT.SELECTORS.begin))) await page.tap(await names("begin")); // a fresh problem on a small screen
await page.tap(await names("field")); test.ok("a tap puts the caret into the field", await run(() => document.activeElement === ROBOT.field()));
await page.typeText("x"); await page.tap(await names("mathKey"));
test.ok("a maths key writes and keeps the caret", await run(() => ROBOT.field().value === "x^" && document.activeElement === ROBOT.field()), await run(() => ROBOT.field().value));
for (let i = 0; i < 2; i++) await page.key("Backspace", 8);
await page.typeText("98765"); await page.key("Enter", 13);
test.ok("Enter checks, a wrong answer is refused", await until(() => ROBOT.saidWrong(), 2000)); await picture("wrong");
await run(() => ROBOT.field().select()); await page.typeText(answer); await page.tap(await names("check"));
test.ok("the button checks, a right answer is accepted", await until((n) => ROBOT.stepsDone() === n, 2000, at + 1), answer); await picture("right");
test.ok("no script errors", !page.errors.length, page.errors);
test.end();
