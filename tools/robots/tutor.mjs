// The tutor with fixed answers: tap a sentence, live figures, bad figures, made pictures, chats, long texts, past questions.
//   node tools/robots/tutor.mjs [--width 390]
import { options, report, startBrowser } from "./browser.mjs";
import { meta } from "./content.mjs";
import { startServer } from "./test-server.mjs";

const o = options({ width: 1400, height: 900 }), test = report(`tutor at ${o.width} px`);
const server = await startServer(), page = await (await startBrowser()).newPage(o), { run, until } = page;
const wide = () => run(() => ROBOT.sideways()), ask = (text) => run((t) => ROBOT.tutor.ask(t), text), messages = () => run(() => ROBOT.tutor.messages());
const answered = () => until(() => !!ROBOT.tutor.explained());

await page.openApp(server.url, "#/r/mat-1/1");
test.ok("tutor is on", await run(() => ROBOT.tutor.on()));

// a problem: an explanation opens in place
await run(() => ROBOT.tutor.tapText(ROBOT.tutor.formula));
test.ok("choices open inside the screen", await run(() => { const r = ROBOT.tutor.choices()?.getBoundingClientRect(); return !!r && r.left >= 0 && r.right <= ROBOT.screenWidth() && r.top >= 0 && r.bottom <= innerHeight; }));
await run(() => ROBOT.tutor.choose("explain"));
test.ok("explanation is below the sentence", await run(() => document.querySelector(ROBOT.tutor.statement).nextElementSibling === ROBOT.tutor.explanation()));
await answered();
test.ok("answer has text and a formula, and no foreign HTML", await run(() => { const e = ROBOT.tutor.explanation(); return /notranji odvod/.test(e.textContent) && !!e.querySelector(".katex") && !e.querySelector("img"); }));
await run(() => ROBOT.tutor.then("draw")); await answered();
test.ok("live figure is drawn", await run(() => !!ROBOT.tutor.explanation().querySelector(ROBOT.tutor.drawn) || !!ROBOT.tutor.explanation().querySelector("canvas")));
test.ok("its slider moves the figure", await run(async () => {
  const box = ROBOT.tutor.explanation(), slider = ROBOT.sliders().find((x) => box.contains(x)), before = box.querySelector(ROBOT.tutor.drawn).innerHTML;
  ROBOT.slide(slider, slider.min); await ROBOT.painted(); return box.querySelector(ROBOT.tutor.drawn).innerHTML !== before;
}));
test.ok("nothing sticks out sideways", !(await wide()));
await run(() => ROBOT.tutor.then("talk"));
test.ok("goes on in the panel", await until(() => ROBOT.tutor.messages() >= 4), await messages());
await run(() => ROBOT.tutor.closeExplanation());
test.ok("explanation closes", await run(() => !ROBOT.tutor.explanation()));
await run(() => { ROBOT.tutor.tapText(ROBOT.tutor.formula); ROBOT.tutor.choose("explain"); });
test.ok("the same explanation is there at once", await until(() => /notranji/.test(ROBOT.tutor.explanation().textContent), 120));
await run(() => ROBOT.tutor.closeExplanation());

// the chat of a problem
await ask("Pokvarjen graf");
test.ok("a broken figure is refused kindly", await until(() => /ni bilo mogoče/.test(ROBOT.tutor.panel().textContent)));
await ask("Kako dela motor?");
test.ok("a made picture tells its price first", await until(() => /3 cente/.test(document.querySelector(ROBOT.tutor.offer)?.textContent)));
await run(() => document.querySelector(ROBOT.tutor.offer).querySelector("button").click());
test.ok("picture is made", await until(() => document.querySelector(ROBOT.tutor.offer)?.querySelector("img")?.naturalWidth > 0));
const before = await messages();
await page.goTo("#/r/mat-1/2"); test.ok("every problem has its own chat", await until(() => ROBOT.tutor.messages() === 0), await messages());
await page.goTo("#/r/mat-1/1"); test.ok("chat is back, with the picture", (await until((n) => ROBOT.tutor.messages() === n, 3000, before)) && (await run(() => !!document.querySelector(ROBOT.tutor.offer)?.querySelector("img"))), [before, await messages()]);
if (await run(() => ROBOT.tutor.panelOpen())) await run(() => ROBOT.tutor.toggle());

// long texts: words, worked examples, widths
const lessons = meta.subjects.flatMap((s) => s.lessons.filter((l) => !l.intro).map((l) => l.id)), sum = { terms: 0, examples: 0 }, faults = [];
for (const id of lessons) {
  await page.goTo(`#/${id}`);
  const r = await run(() => {
    const examples = ROBOT.lesson.stepButtons(), terms = ROBOT.lesson.terms().length;
    for (const e of examples) for (let i = 0; e.isConnected && i < 80; i++) e.querySelector("button").click();
    return { terms, examples: examples.length, left: ROBOT.lesson.hiddenSteps(), wide: ROBOT.sideways() };
  });
  sum.terms += r.terms; sum.examples += r.examples; if (r.left || r.wide) faults.push([id, r.left, r.wide]);
}
test.ok(`${lessons.length} lessons, ${sum.terms} words and ${sum.examples} worked examples open to the end`, !faults.length && sum.terms > 50 && sum.examples > 0, faults);
await page.goTo(`#/${meta.subjects[0].lessons.find((l) => !l.intro).id}`);
test.ok("a word tells its meaning and closes", await run(() => { const [word] = ROBOT.lesson.terms(); word.click(); const open = ROBOT.lesson.told().textContent.length > 5 && !ROBOT.lesson.told().hidden; word.click(); return open && ROBOT.lesson.told().hidden; }));
await run(() => { ROBOT.tutor.tapText(ROBOT.tutor.paragraph); ROBOT.tutor.choose("example"); }); await answered();
test.ok("an example opens in a text", await run(() => /notranji/.test(ROBOT.tutor.explanation().textContent)));
await page.tap(await run(() => ROBOT.SELECTORS.askButton));
test.ok("panel opens", await until(() => ROBOT.tutor.panelOpen())); await page.sleep(500);
const [left, , right, bottom] = await run(() => ROBOT.tutor.box());
test.ok("panel is on the screen", left >= -1 && right <= page.width + 1 && bottom <= page.height + 1, [left, right, bottom]);
await ask("Nariši mi to"); test.ok("figure is drawn in the panel", await until(() => !!ROBOT.tutor.panel().querySelector(ROBOT.tutor.drawn)));

// a past question: the tutor gets its pages
await page.goTo("#/");
await page.goTo(`#/naloga/${await run(() => ROBOT.questionWithSolution())}`);
test.ok("tutor sees the question and its solution", (await run(() => ROBOT.tutor.context().pages?.length)) === 2);
await ask("Kako začnem?"); test.ok("and answers", await until(() => ROBOT.tutor.messages() === 2), await messages());
test.ok("no script errors", !page.errors.length, page.errors);
test.end();
