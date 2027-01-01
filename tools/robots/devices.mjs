// Two devices with the same progress: a phone and a computer take turns, also without a connection.
//   node tools/robots/devices.mjs
import { report, startBrowser } from "./browser.mjs";
import { questions, topics } from "./content.mjs";
import { startServer } from "./test-server.mjs";

const test = report("two devices"), server = await startServer(), browser = await startBrowser();
const date = "2027-01-02T10:00:00", phone = await browser.newPage({ width: 390, height: 844, date }), computer = await browser.newPage({ date });
const steps = topics["mat-1"].tasks[0].steps;
const done = (page) => page.run(() => ROBOT.stepsDone()), sync = (page) => page.run(() => ROBOT.syncNow());
const solveStep = async (page) => {
  const i = await done(page), step = steps[i];
  await page.run(async (s) => { if (s.pick) ROBOT.options()[s.pick.findIndex((x) => x.ok)].click(); else if (s.answer === undefined) ROBOT.goOn(); else await ROBOT.answer(s.answer); }, step);
  return page.until((n) => ROBOT.stepsDone() === n, 2000, i + 1);
};

await phone.openApp(server.url);
await phone.tap(await phone.run(() => ROBOT.SELECTORS.start));
test.ok("the button on the home page opens a problem", await phone.until(() => /^#\/r\/[a-z]+-\d+\/(\d+|start)$/.test(location.hash) && (ROBOT.begin(), !!document.querySelector(ROBOT.SELECTORS.field))), await phone.run(() => location.hash));
await phone.goTo("#/r/mat-1/1");
test.ok("phone solves two steps", (await solveStep(phone)) && (await solveStep(phone)));
await phone.tap(await phone.run(() => ROBOT.SELECTORS.field));
await phone.typeText("(1,2");
await phone.goTo("#/"); await phone.goTo("#/r/mat-1/1");
test.ok("half-written answer is kept", (await phone.run(() => ROBOT.field()?.value)) === "(1,2", await phone.run(() => ROBOT.field()?.value));
await sync(phone);
test.ok("steps are saved on the server", JSON.parse((await server.progress()).p.at["n/mat-1/0"]).v.length === 2);

await computer.openApp(server.url, "#/r/mat-1/1");
test.ok("computer has both steps", (await computer.until(() => ROBOT.stepsDone() === 2)), await done(computer));
test.ok("computer goes on", await solveStep(computer));
await sync(computer);

await sync(phone);
test.ok("phone keeps what is being written", (await done(phone)) === 2 && (await phone.run(() => ROBOT.field()?.value)) === "(1,2", await phone.run(() => ROBOT.field()?.value));
await phone.run(() => ROBOT.answer("")); await sync(phone);
test.ok("phone catches up when the field is empty", await phone.until(() => ROBOT.stepsDone() === 3, 2000), await done(phone));
await phone.openApp(server.url, "#/r/mat-1/1");
test.ok("phone has all steps after opening the app again", await phone.until(() => ROBOT.stepsDone() === 3), await done(phone));

await phone.cmd("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
test.ok("phone solves a step without a connection", await solveStep(phone)); await sync(phone);
const mark = Object.keys(questions)[0];
await computer.goTo(`#/naloga/${mark}`);
await computer.run(() => document.querySelector('[data-mark="part"]').click()); await sync(computer);
await phone.cmd("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
await sync(phone); await sync(computer);
const both = await server.progress();
test.ok("work of both is joined afterwards", JSON.parse(both.p.at["n/mat-1/0"]).v.length === 4 && both.s.log[mark]?.mark === "part", both);
await computer.goTo("#/r/mat-1/1");
test.ok("computer sees the step made without a connection", await computer.until(() => ROBOT.stepsDone() === 4), await done(computer));

await computer.run(() => ROBOT.help("hint"));
test.ok("hint opens", await computer.until(() => ROBOT.saidHint(), 2000));
await computer.run(() => ROBOT.help("show"));
test.ok("shown step is marked as shown", await computer.until(() => ROBOT.stepShown() && ROBOT.answers()[4] === "?", 2000), await computer.run(() => ROBOT.answers()));
/* the phone is in the middle of writing step 2 while the computer solves two more */
const second = topics["mat-1"].tasks[1].steps, give = (page, i) => page.run((a) => ROBOT.answer(a), second[i].answer);
await phone.goTo("#/r/mat-1/2"); await give(phone, 0); await phone.until(() => ROBOT.stepsDone() === 1, 2000); await sync(phone); await phone.tap(await phone.run(() => ROBOT.SELECTORS.field)); await phone.typeText("(1");
await sync(computer); await computer.goTo("#/r/mat-1/2"); for (const i of [1, 2, 3]) { await give(computer, i); await computer.until((n) => ROBOT.stepsDone() === n, 2000, i + 1); } await sync(computer);
await sync(phone); await give(phone, 1); await sync(phone);
test.ok("an answer on the phone does not overwrite longer work from the computer", (await done(phone)) === 4 && JSON.parse((await server.progress()).p.at["n/mat-1/1"]).v.length === 4, [await done(phone), (await server.progress()).p.at["n/mat-1/1"]]);
test.ok("no script errors", !phone.errors.length && !computer.errors.length, [...phone.errors, ...computer.errors]);
test.end();
