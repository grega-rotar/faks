// Solves every problem step by step, first with wrong answers, then with the right ones.
//   node tools/robots/solve.mjs [--width 390] [--part 1/3] [--file] [topic ...]
// --file opens index.html straight from the disk, as it must also work without a server.
import { pathToFileURL } from "node:url";
import { options, partOf, report, startBrowser } from "./browser.mjs";
import { problems, topicIds } from "./content.mjs";
import { ROOT, startServer } from "./test-server.mjs";

const o = options({ width: 1400, height: 900, part: "1/1", file: false });
const ids = partOf(o.rest.length ? o.rest : topicIds, o.part);
const test = report(`solve at ${o.width} px${o.file ? " without a server" : ""}: ${ids.join(" ")}`);
const url = o.file ? pathToFileURL(ROOT).href + "/index.html#" : (await startServer()).url;
const page = await (await startBrowser()).newPage(o);
await page.openApp(url);

/* runs inside the page */
async function play(id, n) {
  const R = ROBOT, faults = new Set(), task = R.problem(id, n), count = { typed: 0, wrong: 0 };
  const look = (where) => { for (const f of R.faults()) faults.add(`${where}: ${f}`); };
  const figure = (where) => { if (!task.figure) return; const f = R.figureFault(); if (f) faults.add(`${where}: ${f}`); };
  const refuse = async (where, answer) => {
    count.wrong++; const before = R.stepsDone();
    await R.answer(answer);
    if (!(await R.until(R.saidWrong, 1500))) faults.add(`${where}: nothing said about wrong answer ${answer}`);
    if (R.stepsDone() !== before) { faults.add(`${where}: wrong answer accepted ${answer}`); return false; }
    look(`${where} wrong`); return true;
  };
  await R.openProblem(id, n);
  if (R.stepsDone()) return { faults: ["not fresh"], count };
  look("start"); figure("start");
  if (task.figure) for (const slider of R.sliders()) for (const end of [slider.min, slider.max]) { R.slide(slider, end); await R.painted(); figure(`slider at ${end}`); }
  if (task.final) { // the whole result at once, then from the beginning
    R.help("final");
    for (const answer of [...Object.keys(task.final.wrong || {}), "98765.4321"]) if (!(await refuse("final", answer))) break;
    await R.answer(task.final.answer);
    if (!(await R.until(() => R.isSolved(id, n), 1500))) faults.add("final: right answer refused");
    else { R.help("again"); await R.until(() => R.stepsDone() === 0 && !R.isSolved(id, n), 1500); }
  }
  for (const [i, step] of task.steps.entries()) {
    const where = `step ${i + 1}`;
    if (R.stepsDone() !== i) { faults.add(`${where}: app is at ${R.stepsDone()}`); break; }
    if (step.pick) {
      for (const [k, option] of step.pick.entries()) if (!option.ok) { count.wrong++; R.options()[k].click(); if (!(await R.until(R.saidWrong, 1500))) faults.add(`${where}: nothing said about wrong option ${k}`); }
      look(where); R.options()[step.pick.findIndex((x) => x.ok)].click();
    } else if (step.answer === undefined) R.goOn();
    else {
      for (const answer of [...Object.keys(step.wrong || {}), "98765.4321"]) if (!(await refuse(where, answer))) break;
      count.typed++; await R.answer(step.answer);
    }
    if (!(await R.until(() => R.stepsDone() === i + 1, 1500))) { faults.add(`${where}: right answer refused, ${R.noteText()}`); break; }
    await R.painted(); look(`${where} solved`); figure(`${where} solved`);
  }
  if (!(await R.until(() => R.isSolved(id, n), 1500))) faults.add("not marked as solved");
  return { faults: [...faults], count };
}

const sum = { typed: 0, wrong: 0 };
for (const { id, n, page: at } of problems.filter((p) => ids.includes(p.id))) {
  const { faults, count } = await page.run(play, id, n).catch((e) => ({ faults: [e.message], count: { typed: 0, wrong: 0 } }));
  sum.typed += count.typed; sum.wrong += count.wrong;
  test.ok(`${id}/${at}: ${count.typed} typed, ${count.wrong} wrong tried`, !faults.length, faults.slice(0, 8));
}
for (const id of ids) test.ok(`${id} is marked as done`, await page.run((x) => ROBOT.topicIsDone(x), id));
test.ok("no script errors", !page.errors.length, page.errors);
console.log(`  typed ${sum.typed} right answers, tried ${sum.wrong} wrong ones`);
test.end();
