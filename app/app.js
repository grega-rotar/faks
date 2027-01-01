"use strict";
/* Exam practice. All data comes from data.js (made by build.py), all progress stays in localStorage. */

const { questions: Q, papers: PAPERS, topics: TOPICS, days: DAYS, older: OLDER } = window.DATA;
const KEY = "faks-v1";
const EXAMS = [
  { subject: "mat", name: "Matematika III", date: "2027-01-18" },
  { subject: "ks", name: "Komunikacijski sistemi", date: "2027-01-20" },
  { subject: "oe", name: "Osnove elektrotehnike II", date: "2027-01-27" },
  { subject: "ds", name: "Digitalne strukture", date: "2027-02-02" },
  { subject: "mer", name: "Meritve", date: "2027-02-11" },
];
const NAME = Object.fromEntries(EXAMS.map(e => [e.subject, e.name]));
const REPEAT = [1, 3, 7]; // days until a missed problem comes back
const MARK = { ok: "Solved it", part: "Partly", no: "Not yet" };

const view = document.getElementById("view");
const paperOf = id => PAPERS.find(p => p.id === id);
const topicOf = id => TOPICS.find(t => t.id === id);
const topicFor = qid => TOPICS.find(t => t.qs.includes(qid));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const pdfUrl = p => "../" + p.split("/").map(encodeURIComponent).join("/");

/* ---------- dates, always local "YYYY-MM-DD" ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const plus = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const between = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const nice = s => parse(s).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const inDays = n => n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`;

/* ---------- saved progress ---------- */
function clean(raw) {
  const out = { log: {}, mocks: [], session: null, running: null };
  if (!raw || typeof raw !== "object") return out;
  const day = v => typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v) ? v : null;
  for (const [id, e] of Object.entries(raw.log || {})) {
    if (!Object.hasOwn(Q, id) || !e || !Object.hasOwn(MARK, e.mark)) continue;
    out.log[id] = { mark: e.mark, last: day(e.last) || today(), due: day(e.due), stage: Math.min(3, Math.max(0, e.stage | 0)), note: String(e.note || "").slice(0, 4000) };
  }
  for (const m of Array.isArray(raw.mocks) ? raw.mocks : []) {
    if (m && paperOf(m.paper) && day(m.date)) out.mocks.push({ paper: m.paper, date: m.date, minutes: +m.minutes || 0, score: +m.score || 0, max: +m.max || 100 });
  }
  const s = raw.session;
  if (s && Array.isArray(s.ids)) {
    const ids = s.ids.filter(id => Object.hasOwn(Q, id));
    if (ids.length) out.session = { title: String(s.title || ""), back: /^#[\w:/-]*$/.test(s.back) ? s.back : "#today", ids, i: Math.min(ids.length, Math.max(0, s.i | 0)), review: !!s.review };
  }
  const r = raw.running;
  if (r && paperOf(r.paper) && +r.start > 0) out.running = { paper: r.paper, start: +r.start, end: +r.end || 0, points: r.points && typeof r.points === "object" ? r.points : {} };
  return out;
}
let S;
function load() {
  try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { S = clean(null); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch { alert("Your browser did not save this. Check that it is not in private mode."); }
}
load();

const examDate = subject => EXAMS.find(e => e.subject === subject).date;
const markOf = id => S.log[id]?.mark || "";

/* Solved first time: done. Missed: back after 1, 3 and 7 days, and never later than the day before the exam. */
function setMark(id, mark, { review = false, before = S.log[id] } = {}) {
  const now = today(), limit = plus(examDate(Q[id].subject), -1);
  let stage = 0, due = null;
  if (mark !== "ok") due = plus(now, REPEAT[0]);
  else if (before && before.due) {
    stage = before.stage + (review || before.due <= now ? 1 : 0);
    if (stage < REPEAT.length) due = plus(now, REPEAT[stage]);
  }
  if (due && due > limit) due = limit > now ? limit : null;
  S.log[id] = { mark, last: now, due, stage, note: S.log[id]?.note || "" };
  save();
}
const dueNow = () => Object.keys(S.log)
  .filter(id => S.log[id].due && S.log[id].due <= today() && examDate(Q[id].subject) >= today())
  .sort((a, b) => S.log[a].due.localeCompare(S.log[b].due));

/* ---------- small pieces ---------- */
const label = id => `${paperOf(Q[id].paper).kind === "izpit" ? "Izpit" : "Kolokvij " + Q[id].paper[5]} ${paperOf(Q[id].paper).title}, no. ${Q[id].n}`;
const square = (id, i, ctx) => `<a class="sq ${markOf(id)}" href="#q/${ctx}/${i}" title="${esc(label(id))}${markOf(id) ? ": " + MARK[markOf(id)] : ""}" aria-label="${esc(label(id))}, ${MARK[markOf(id)] || "not tried"}">${i + 1}</a>`;
const squares = (ids, ctx) => `<div class="squares">${ids.map((id, i) => square(id, i, ctx)).join("")}</div>`;
const scan = (part, alt) => `<img class="scan" src="${part.src}" width="${part.w}" height="${part.h}" style="--w:${Math.round(part.w / 1.45)}px" alt="${esc(alt)}">`;
const solved = ids => ids.filter(id => markOf(id) === "ok").length;
const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600); return (h ? h + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") : Math.floor(s / 60)) + ":" + String(s % 60).padStart(2, "0"); };

function goLinks(go) {
  return go.map(g => {
    if (g.startsWith("paper:")) return `<a class="btn" href="#paper/${g.slice(6)}">Open the paper</a>`;
    const t = topicOf(g);
    return t && t.qs.length ? `<a class="btn" href="#topic/${g}">${t.subject === "mat" ? "Step " + t.step : "Problems"}</a>` : "";
  }).join("");
}

/* ---------- pages ---------- */
function pageToday() {
  const now = today(), next = EXAMS.find(e => e.date >= now), due = dueNow();
  let day = now, blocks = DAYS.filter(d => d.date === now);
  if (!blocks.length) { const n = DAYS.find(d => d.date > now); if (n) { day = n.date; blocks = DAYS.filter(d => d.date === day); } }
  const s = S.session && S.session.i < S.session.ids.length ? S.session : null;
  view.innerHTML = `
    <h1>${next ? `${next.name} ${between(now, next.date) ? "is " + inDays(between(now, next.date)) : "is today"}` : "All winter exams are done"}</h1>
    <ol class="exams">${EXAMS.map(e => { const n = between(now, e.date); return `<li class="${e === next ? "next" : n < 0 ? "past" : ""}"><b>${e.name}</b><span class="soft small">${nice(e.date)}${n >= 0 ? `, ${n} d` : ""}</span></li>`; }).join("")}</ol>
    ${S.running ? `<div class="due row between"><div><h2>Mock exam running</h2><p class="soft">${esc(paperOf(S.running.paper).title)}</p></div><a class="btn main" href="#mock/${S.running.paper}">Continue the mock</a></div>` : ""}
    <section class="due stack">
      <div class="row between"><div>
        <h2>${due.length ? `${plural(due.length, "problem")} to repeat` : "Nothing to repeat today"}</h2>
        <p class="soft">${due.length ? "You missed these before. Solve them again without notes." : "Problems you miss come back after 1, 3 and 7 days."}</p></div>
        <div class="row">${due.length ? `<button class="btn main" data-act="review">Repeat ${due.length === 1 ? "it" : "them"}</button>` : ""}
        ${s ? `<a class="btn" href="#do">Continue: ${esc(s.title)}</a>` : ""}</div></div>
    </section>
    <section class="stack">
      <h2>${day === now ? "Today" : "Next: " + nice(day)}</h2>
      ${blocks.length ? `<ul class="list">${blocks.map(b => `<li><div class="block"><span class="soft">${esc(b.time)}</span><div><h3>${esc(b.subject)}: ${esc(b.topic)}</h3><p class="soft">${esc(b.what)}</p></div><div class="row">${goLinks(b.go)}</div></div></li>`).join("")}</ul>` : `<p class="soft">The study plan has no more days.</p>`}
    </section>
    <section class="stack">
      <h2>Your progress</h2>
      <p class="soft">It is saved only in this browser. To use another device, save it to a file and load the file there.</p>
      <div class="row"><button class="btn" data-act="export">Save to a file</button><button class="btn" data-act="import">Load a file</button></div>
    </section>`;
}

const KEYLINE = `<div class="key soft small"><span><i class="sq ok"></i>Solved it</span><span><i class="sq part"></i>Partly</span><span><i class="sq no"></i>Not yet</span><span><i class="sq"></i>Not tried</span></div>`;

function pageTopics() {
  const part = subject => `<section class="stack"><h2>${NAME[subject]}</h2><ul class="list">${TOPICS.filter(t => t.subject === subject && t.qs.length).map(t => `
    <li><div class="line"><h3>${subject === "mat" ? `Step ${t.step}: ` : ""}${esc(t.title)}</h3>
      <span class="soft small num">${solved(t.qs)} of ${t.qs.length} solved</span><a class="btn" href="#topic/${t.id}">Open</a></div>
      ${squares(t.qs, t.id)}</li>`).join("")}</ul></section>`;
  view.innerHTML = `<div class="stack"><h1>Topics</h1><p class="soft">In the order of your plan, from easy to exam level. Each square is one problem.</p>${KEYLINE}</div>${part("mat")}${part("oe")}`;
}

function pageTopic(id) {
  const t = topicOf(id);
  if (!t) return lost();
  const first = t.qs.findIndex(q => markOf(q) !== "ok");
  view.innerHTML = `<div class="stack"><p class="soft">${NAME[t.subject]}${t.subject === "mat" ? `, step ${t.step}` : ""}</p><h1>${esc(t.title)}</h1>
    ${t.learn ? `<p><b>Learn first:</b> ${esc(t.learn)}</p>` : ""}${t.ready ? `<p><b>Ready when:</b> ${esc(t.ready)}</p>` : ""}</div>
    <div class="row">${first >= 0 ? `<a class="btn main" href="#q/${id}/${first}">${solved(t.qs) ? "Continue" : "Start"} with problem ${first + 1}</a>` : `<p><b>All solved.</b></p><a class="btn" href="#q/${id}/0">Go through them again</a>`}</div>
    <ul class="list">${t.qs.map((q, i) => `<li><div class="line"><a href="#q/${id}/${i}">${i + 1}. ${esc(label(q))}</a><span class="soft small">${Q[q].pts ? Q[q].pts + " points" : ""}</span><span class="small">${MARK[markOf(q)] || "Not tried"}</span></div></li>`).join("")}</ul>`;
}

function pagePapers() {
  const planned = id => DAYS.find(d => d.go.includes("paper:" + id));
  const card = p => {
    const plan = p.mock && planned(p.id), done = S.mocks.filter(m => m.paper === p.id).at(-1);
    return `<a class="paper" href="#paper/${p.id}"><b class="num">${esc(p.title)}</b><div class="squares" aria-label="${solved(p.qs)} of ${p.qs.length} solved">${p.qs.map(q => `<i class="sq ${markOf(q)}"></i>`).join("")}</div>${done ? `<span class="tag">Mock: ${done.score} of ${done.max}</span>` : plan ? `<span class="tag">Keep for ${nice(plan.date)}</span>` : ""}</a>`;
  };
  const group = (title, list) => `<section class="stack"><h2>${title}</h2><div class="papers">${list.map(card).join("")}</div></section>`;
  const years = {};
  for (const o of OLDER) (years[o.title.slice(0, 3) + "0s"] ??= []).push(o);
  view.innerHTML = `<div class="stack"><h1>Papers</h1><p class="soft">${PAPERS.length} papers with the solutions hidden. The ones marked "Keep" are for your mock exams, so don't open them early.</p></div>
    ${group("Matematika III, izpiti", PAPERS.filter(p => p.subject === "mat" && p.kind === "izpit"))}
    ${group("Osnove elektrotehnike II, izpiti", PAPERS.filter(p => p.subject === "oe"))}
    ${group("Matematika III, kolokvij 1", PAPERS.filter(p => p.kind === "kolokvij 1"))}
    ${group("Matematika III, kolokvij 2", PAPERS.filter(p => p.kind === "kolokvij 2"))}
    <section class="stack"><h2>Older OE II papers</h2><p class="soft">These open as the original PDF, so solutions are not hidden.</p>
    ${Object.entries(years).map(([y, list]) => `<details><summary>${y} (${list.length})</summary><ul class="links num">${list.map(o => `<li><a href="${pdfUrl(o.pdf)}" target="_blank" rel="noopener">${esc(o.title)}</a></li>`).join("")}</ul></details>`).join("")}</section>`;
}

function pagePaper(id) {
  const p = paperOf(id);
  if (!p) return lost();
  const tries = S.mocks.filter(m => m.paper === id);
  view.innerHTML = `<div class="stack"><p class="soft">${NAME[p.subject]}, ${p.kind}</p><h1 class="num">${esc(p.title)}</h1>
    <p>${plural(p.qs.length, "question")}. ${solved(p.qs)} solved.</p></div>
    <div class="row"><a class="btn main" href="#mock/${id}">${S.running?.paper === id ? "Continue the mock exam" : "Take it as a mock exam"}</a><a class="btn" href="#q/${id}/0">One question at a time</a>
    <a class="btn plain" href="${pdfUrl(p.pdf)}" target="_blank" rel="noopener">Original PDF, with solutions</a></div>
    ${squares(p.qs, id)}
    ${tries.length ? `<section class="stack"><h2>Your mock exams</h2><ul class="list">${tries.map(m => `<li><div class="line"><span>${nice(m.date)}</span><b class="num">${m.score} of ${m.max} points</b><span class="soft">${m.minutes} min</span></div></li>`).join("")}</ul></section>` : ""}`;
}

function pageMistakes() {
  const ids = Object.keys(S.log).filter(id => S.log[id].note || S.log[id].mark !== "ok" || S.log[id].due).sort((a, b) => S.log[b].last.localeCompare(S.log[a].last));
  view.innerHTML = `<div class="stack"><h1>Mistakes</h1><p class="soft">${ids.length ? "Your error log. Read the notes before every mock exam." : "When you mark a problem \"Partly\" or \"Not yet\", it shows up here with your note."}</p></div>
    ${ids.length ? `<ul class="list">${ids.map(id => { const e = S.log[id], t = topicFor(id); return `<li><div class="line"><div><h3>${esc(label(id))}</h3><p class="soft small">${NAME[Q[id].subject]}${t ? ", " + esc(t.title) : ""}. ${MARK[e.mark]}${e.due ? `, repeat ${e.due <= today() ? "now" : nice(e.due)}` : ""}</p></div><a class="btn" href="#one/${id}">Solve again</a></div>${e.note ? `<p class="note">${esc(e.note)}</p>` : ""}</li>`; }).join("")}</ul>` : `<div><a class="btn main" href="#topics">Pick a topic</a></div>`}`;
}

/* ---------- solving one problem ---------- */
function start(title, back, ids, i = 0, review = false) {
  S.session = { title, back, ids, i, review };
  save();
}

function pageDo() {
  const s = S.session;
  if (!s) return lost();
  if (s.i >= s.ids.length) {
    view.innerHTML = `<div class="do stack"><h1>Done with ${esc(s.title)}</h1><p>${solved(s.ids)} of ${s.ids.length} solved. The rest will come back on the Today page.</p><div class="row"><a class="btn main" href="#today">Back to Today</a><a class="btn" href="${s.back}">See the list</a></div></div>`;
    return;
  }
  const id = s.ids[s.i], q = Q[id], t = topicFor(id);
  const before = S.log[id] ? { ...S.log[id] } : null; // so a changed mark counts once
  let chosen = "";
  view.innerHTML = `<article class="do stack">
    <div class="row between"><a href="${s.back}">${esc(s.title)}</a><span class="soft num">${s.i + 1} of ${s.ids.length}</span></div>
    <div class="row between"><h1 style="font-size:1.35rem">${esc(label(id))}</h1><span class="soft">${q.pts ? q.pts + " points, " : ""}<span class="clock" id="clock">0:00</span></span></div>
    <div class="sheet question"><div class="scroll">${scan(q.q, "Question " + q.n)}</div></div>
    <h2>Solution</h2>
    <div class="sheet solution" id="solution"><div class="scroll">${scan(q.s, "Solution " + q.n)}</div>
      <div class="cover" id="cover"><button class="edge" id="edge" aria-label="Drag down, or press the down arrow, to uncover the solution">Solve it first, then drag down</button></div></div>
    <div class="row"><button class="btn" id="line">Show a bit more</button><button class="btn plain" id="all">Show all of it</button></div>
    <div class="marks" role="group" aria-label="How did it go?">${Object.entries(MARK).map(([k, v]) => `<button class="btn ${k}" data-mark="${k}" aria-pressed="false">${v}</button>`).join("")}</div>
    <div class="stack" id="after" hidden><p id="when"></p><label for="note">What went wrong, and what is the rule for next time?</label><textarea id="note"></textarea></div>
    <div class="row between"><button class="btn plain" id="prev" ${s.i ? "" : "disabled"}>Previous</button><button class="btn" id="next">Skip</button></div>
    <p class="soft small">Counts as solved only if you did it alone.${t ? ` Topic: ${esc(t.title)}.` : ""}<span class="keys"> Keys: ↓ one line, 1, 2, 3 to mark, → next.</span><span class="touch"> Tap a page to enlarge it.</span></p></article>`;

  const $ = x => document.getElementById(x);
  const cover = $("cover"), edge = $("edge"), box = $("solution");
  let open = 0;
  const uncover = (px, ease) => {
    const max = box.clientHeight;
    open = Math.max(0, Math.min(max, px));
    cover.classList.toggle("ease", !!ease);
    cover.style.setProperty("--open", open + "px");
    const gone = open > max - 30;
    cover.classList.toggle("gone", gone);
    $("line").disabled = $("all").disabled = gone;
    if (open > 0) edge.textContent = "Drag down";
  };
  const pages = [...view.querySelectorAll(".scroll")];
  const more = () => uncover(open + 32 * 2.2 * box.querySelector("img").clientWidth / q.s.w, true); // about two lines of print
  for (const s of pages) s.onclick = () => {
    if (!matchMedia("(max-width: 640px)").matches) return;
    const h = box.clientHeight;
    for (const x of pages) x.classList.toggle("big");
    if (open) uncover(open * box.clientHeight / h);
  };
  let grab = null;
  edge.onpointerdown = e => { grab = e.clientY - open; edge.setPointerCapture(e.pointerId); };
  edge.onpointermove = e => { if (grab !== null) uncover(e.clientY - grab); };
  edge.onpointerup = edge.onpointercancel = () => { grab = null; };
  $("line").onclick = more;
  $("all").onclick = () => uncover(box.clientHeight);

  const t0 = Date.now(), c = $("clock");
  timer = setInterval(() => { if (!chosen) c.textContent = clock(Date.now() - t0); }, 1000);

  const choose = mark => {
    chosen = mark;
    setMark(id, mark, { review: s.review, before });
    for (const b of view.querySelectorAll("[data-mark]")) b.setAttribute("aria-pressed", b.dataset.mark === mark);
    const e = S.log[id];
    $("after").hidden = false;
    $("when").textContent = e.due ? `You'll see this again ${inDays(between(today(), e.due))}.` : "Done. It won't come back.";
    $("next").textContent = "Next";
    $("next").classList.add("main");
  };
  for (const b of view.querySelectorAll("[data-mark]")) b.onclick = () => choose(b.dataset.mark);
  $("note").value = S.log[id]?.note || "";
  if ($("note").value) { $("after").hidden = false; $("when").textContent = "Your note from last time:"; }
  $("note").oninput = e => { if (S.log[id]) { S.log[id].note = e.target.value.slice(0, 4000); save(); } };
  const step = d => { S.session.i = Math.max(0, s.i + d); save(); render(); };
  $("prev").onclick = () => step(-1);
  $("next").onclick = () => step(1);
  keys = e => {
    if (e.key === "ArrowDown" || e.key === " ") { if (e.key === " " && e.target.closest("button")) return; e.preventDefault(); more(); }
    else if ("123".includes(e.key)) choose(["ok", "part", "no"][e.key - 1]);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft" && s.i) step(-1);
  };
  for (const near of [s.ids[s.i + 1]]) if (near) new Image().src = Q[near].q.src;
}

/* ---------- mock exam ---------- */
function pageMock(id) {
  const p = paperOf(id);
  if (!p) return lost();
  const r = S.running;
  if (r && r.paper !== id) {
    view.innerHTML = `<div class="do stack"><h1>Another mock exam is running</h1><p>${esc(paperOf(r.paper).title)} is not finished yet.</p><div class="row"><a class="btn main" href="#mock/${r.paper}">Go to it</a><button class="btn" data-act="dropmock">Stop it</button></div></div>`;
    return;
  }
  const max = q => Q[q].pts || Math.round(100 / p.qs.length);
  const total = p.qs.reduce((a, q) => a + max(q), 0);
  if (!r) {
    const rules = p.subject === "mat" ? "Only a pen, your A4 sheet and the handbook. No calculator." : "Only a pen, a calculator and the unmodified formula sheet from eFE.";
    view.innerHTML = `<div class="do stack"><p class="soft">${NAME[p.subject]}, mock exam</p><h1 class="num">${esc(p.title)}</h1><p>${rules} Put your phone away.</p><p>You see all ${p.qs.length} questions, and no solutions until you finish. The clock keeps running if you close the page.</p>${p.qs.some(q => !Q[q].pts) ? `<p class="soft">The points for each question aren't known for this paper, so all questions count the same.</p>` : ""}<div class="row"><button class="btn main" data-act="startmock" data-id="${id}">Start the clock</button><a class="btn plain" href="#paper/${id}">Not now</a></div></div>`;
    return;
  }
  if (!r.end) {
    view.innerHTML = `<div class="do stack"><div class="sticky row between"><span class="clock" id="clock"></span><button class="btn main" data-act="endmock">Finish and check</button></div>
      ${p.qs.map(q => `<div class="sheet question"><div class="scroll">${scan(Q[q].q, "Question " + Q[q].n)}</div></div>`).join("")}</div>`;
    const tick = () => { document.getElementById("clock").textContent = clock(Date.now() - r.start); };
    tick(); timer = setInterval(tick, 1000);
    return;
  }
  view.innerHTML = `<div class="do stack"><h1>Check your answers</h1><p>It took you ${Math.round((r.end - r.start) / 6e4)} minutes. Give yourself points for each question, as strictly as the examiner would.</p>
    ${p.qs.map(q => `<section class="stack"><div class="sheet question"><div class="scroll">${scan(Q[q].q, "Question " + Q[q].n)}<hr style="border:0;border-top:1px solid var(--rule);margin:1.25rem 0">${scan(Q[q].s, "Solution " + Q[q].n)}</div></div>
      <div class="row"><label for="p${Q[q].n}">Points for no. ${Q[q].n}</label><input type="number" inputmode="numeric" id="p${Q[q].n}" data-points="${q}" min="0" max="${max(q)}" value="${esc(r.points[q] ?? "")}"><span class="soft">of ${max(q)}</span></div></section>`).join("")}
    <div class="row"><button class="btn main" id="savemock">Save the result</button><button class="btn plain" data-act="dropmock">Throw it away</button></div><p id="missing" role="alert"></p></div>`;
  for (const i of view.querySelectorAll("[data-points]")) i.oninput = () => { r.points[i.dataset.points] = i.value; save(); };
  document.getElementById("savemock").onclick = () => {
    const bad = p.qs.filter(q => { const v = r.points[q]; return v === undefined || v === "" || !(+v >= 0 && +v <= max(q)); });
    if (bad.length) { document.getElementById("missing").textContent = `Enter valid points for no. ${bad.map(q => Q[q].n).join(", ")}.`; return; }
    let score = 0;
    for (const q of p.qs) {
      const v = +r.points[q]; score += v;
      setMark(q, v >= max(q) * .9 ? "ok" : v > 0 ? "part" : "no");
    }
    S.mocks.push({ paper: id, date: today(), minutes: Math.round((r.end - r.start) / 6e4), score, max: total });
    S.running = null; save();
    const pct = score / total * 100;
    const advice = p.subject !== "mat" ? "The questions you lost points on come back tomorrow."
      : pct < 40 ? "No new mock exams yet. Go back to steps 10, 13 and 14 first."
      : pct <= 60 ? "Redo every question you lost points on, then take the next mock."
      : "Keep going and work on speed.";
    view.innerHTML = `<div class="do stack"><p class="soft">${NAME[p.subject]}, ${esc(p.title)}</p><p class="score num">${score} <span class="soft" style="font-size:.45em">of ${total}</span></p><p>${advice}</p><div class="row"><a class="btn main" href="#mistakes">Write down what went wrong</a><a class="btn" href="#today">Back to Today</a></div></div>`;
    scrollTo(0, 0);
  };
}

function lost() {
  view.innerHTML = `<div class="stack"><h1>There is nothing here</h1><p>The link may be old.</p><div><a class="btn main" href="#today">Go to Today</a></div></div>`;
}

/* ---------- buttons that work on any page ---------- */
const ACT = {
  review() { start("Repeat", "#today", dueNow(), 0, true); location.hash = "#do"; },
  startmock(b) { S.running = { paper: b.dataset.id, start: Date.now(), end: 0, points: {} }; save(); render(); },
  endmock() { if (confirm("Finish the exam and show the solutions?")) { S.running.end = Date.now(); save(); render(); } },
  dropmock() { if (confirm("Stop this mock exam? Its time and points are lost.")) { S.running = null; save(); location.hash = "#papers"; render(); } },
  export() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" }));
    a.download = `faks-progress-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  import() {
    const f = document.createElement("input");
    f.type = "file"; f.accept = "application/json,.json";
    f.onchange = async () => {
      let raw;
      try { raw = JSON.parse(await f.files[0].text()); } catch { raw = null; }
      if (!raw || typeof raw.log !== "object") { alert("That file is not saved progress from this app."); return; }
      const got = clean(raw);
      if (!confirm(`The file has ${plural(Object.keys(got.log).length, "marked problem")}. It replaces the ${Object.keys(S.log).length} in this browser. Load it?`)) return;
      S = got; save(); render();
    };
    f.click();
  },
};
view.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b) ACT[b.dataset.act](b); });

/* ---------- routing ---------- */
let timer = null, keys = null;
document.addEventListener("keydown", e => {
  if (!keys || e.ctrlKey || e.metaKey || e.altKey || /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
  keys(e);
});
function render() {
  clearInterval(timer); keys = null;
  const [page, a, b] = decodeURIComponent(location.hash.slice(1) || "today").split("/");
  if (page === "q") { // open a list at one problem, then show it under #do so reload keeps the place
    const t = topicOf(a), p = paperOf(a);
    if (!t && !p) return lost();
    start(t ? t.title : `${p.kind === "izpit" ? "Izpit" : "Kolokvij"} ${p.title}`, t ? `#topic/${a}` : `#paper/${a}`, (t || p).qs, +b || 0);
    return location.replace("#do");
  }
  if (page === "one") {
    if (!Object.hasOwn(Q, a)) return lost();
    start("Mistakes", "#mistakes", [a], 0, !!S.log[a]?.due && S.log[a].due <= today());
    return location.replace("#do");
  }
  const pages = { today: pageToday, topics: pageTopics, topic: pageTopic, papers: pagePapers, paper: pagePaper, mistakes: pageMistakes, do: pageDo, mock: pageMock };
  (pages[page] || lost)(a);
  const tab = { topic: "topics", paper: "papers", mock: "papers", do: S.session?.back.slice(1).split("/")[0].replace(/^(topic|paper)$/, "$1s") }[page] || page;
  for (const l of document.querySelectorAll(".bar nav a")) l.hash === "#" + tab ? l.setAttribute("aria-current", "page") : l.removeAttribute("aria-current");
  scrollTo(0, 0);
}
addEventListener("hashchange", () => { render(); view.focus({ preventScroll: true }); });
addEventListener("storage", e => { if (e.key === KEY) load(); });
render();
