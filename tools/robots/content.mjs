// What the app contains, read from its own data files, and the made-up progress of a student in the middle of studying.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import { ROOT } from "./test-server.mjs";

const got = {}, sandbox = { FAKS: { tasks: (x) => { got.topics = x; }, meta: (x) => { got.meta = x; } } };
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const file of ["html/data/tasks.js", "html/data/meta.js", "app/data.js"]) vm.runInContext(readFileSync(join(ROOT, file), "utf8"), sandbox);
export const { topics, meta } = got;
export const { papers, questions, topics: questionTopics } = sandbox.DATA;
export const topicIds = Object.keys(topics);
const problem = (id, n, task) => ({ id, n, page: n === "start" ? n : n + 1, steps: task.steps.length, figure: task.figure });
export const problems = topicIds.flatMap((id) => [...(topics[id].start ? [problem(id, "start", topics[id].start)] : []), ...topics[id].tasks.map((task, n) => problem(id, n, task))]); // the gentle start of a topic is played like a problem

/* every address of the app */
export const routes = [
  "#/", "#/koledar", "#/teme", "#/izpiti", "#/napake", "#/vodic", "#/ni-te-strani",
  ...meta.subjects.flatMap((s) => [`#/${s.id}`, `#/${s.id}/naloge`, `#/${s.id}/nacrt`, ...s.lessons.map((l) => `#/${l.id}`)]),
  ...questionTopics.map((t) => `#/tema/${t.id}`),
  ...papers.map((p) => `#/izpit/${p.id}`),
  ...problems.map(({ id, page }) => `#/r/${id}/${page}`),
];

export function usedProgress(date = "2027-01-05T17:00:00") {
  const now = new Date(date).getTime(), hour = 36e5, day = (n) => { const d = new Date(now + n * 24 * hour); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const done = {}, at = {}, log = {};
  const solve = (id, n, steps) => {
    const list = topics[id].tasks[n].steps.slice(0, steps), t = now - 20 * hour;
    at[`n/${id}/${n}`] = JSON.stringify({ t, v: list.map((s, i) => (i === 2 ? "?" : s.pick ? String(s.pick.findIndex((o) => o.ok)) : s.answer ?? "-")) });
    if (steps === undefined) done[`n/${id}/${n}`] = [1, t];
  };
  for (const id of ["mat-1", "mat-2", "mat-3", "ks-1"]) { topics[id].tasks.forEach((_, n) => solve(id, n)); done[topics[id].page] = [1, now - 20 * hour]; }
  solve("mat-13", 0); solve("mat-13", 1, 3); solve("oe-1", 0, 2);
  const marks = ["ok", "ok", "part", "ok", "no"];
  ["mat-1", "mat-2", "mat-3", "oe-1"].flatMap((id) => questionTopics.find((t) => t.id === id).qs.slice(0, 6)).forEach((q, i) => {
    const mark = marks[i % marks.length], ok = mark === "ok";
    log[q] = { mark, last: day(-1 - (i % 3)), due: ok ? null : day((i % 3) - 1), stage: 0, note: ok ? "" : "Pozabljen notranji odvod. Najprej zapiši, kaj je funkcija v funkciji.", t: now - hour };
  });
  const [first, second] = papers.filter((p) => p.kind === "izpit").slice(-2);
  return { s: { log, mocks: [{ paper: first.id, date: day(-2), minutes: 104, score: 41, max: 100 }, { paper: second.id, date: day(-1), minutes: 96, score: 58, max: 100 }], session: null, running: null, t: now - hour }, p: { done, at } };
}
