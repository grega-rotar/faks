// Opens every page and every problem at several widths and looks for anything that sticks out of the screen.
//   node tools/robots/narrow.mjs [--widths 360,390,768] [--part 1/2] [address filter]
import { options, partOf, report, startBrowser } from "./browser.mjs";
import { problems, questions, routes, usedProgress } from "./content.mjs";
import { startServer } from "./test-server.mjs";

const o = options({ widths: "360,390,768,1024", part: "1/1" }), filter = new RegExp(o.rest[0] || ".");
const test = report(`narrow at ${o.widths} px, part ${o.part}`), server = await startServer(), browser = await startBrowser();
await server.setProgress(usedProgress());
const pages = partOf(routes.filter((r) => !r.startsWith("#/r/") && filter.test(r)), o.part), tasks = partOf(problems.filter((p) => filter.test(`#/r/${p.id}/${p.n + 1}`)), o.part);

for (const width of o.widths.split(",").map(Number)) {
  const page = await browser.newPage({ width, height: 800 }), found = {}; let views = 0;
  const look = async (where) => {
    views++; const [wide, outside] = await page.run(() => [ROBOT.sideways() && document.documentElement.scrollWidth, ROBOT.outside()]);
    for (const what of [...(wide ? [`whole page is ${wide} px wide`] : []), ...outside]) (found[what] ??= []).push(where);
  };
  await page.openApp(server.url);
  for (const route of pages) { await page.goTo(route); await look(route); }
  for (const { id, n, page: at, steps } of tasks) for (const solved of [0, steps - 1, steps]) { await page.run((...a) => ROBOT.start(...a), id, n, solved); await look(`#/r/${id}/${at} after ${solved} steps`); }
  for (const id of partOf(Object.keys(questions), o.part).slice(0, 6)) if (filter.test("#/naloga")) { await page.goTo(`#/naloga/${id}`); await look(`#/naloga/${id}`); }
  const list = Object.entries(found);
  test.ok(`${width} px: ${views} views, nothing sticks out`, !list.length);
  for (const [what, where] of list.slice(0, 12)) console.log(`       ${what}  (${where.length}x, first ${where[0]})`);
  test.ok(`${width} px: no script errors`, !page.errors.length, page.errors.slice(0, 5));
  await page.close();
}
test.end();
