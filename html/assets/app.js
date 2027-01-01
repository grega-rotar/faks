"use strict";
/* The study app. Pages come from html/data/ (made by tools/pages.py), past questions from app/data.js.
   Works from a file. On the server, progress is also kept there, so every device shows the same. */
const { questions: Q, papers: PAPERS, topics: TOPICS, older: OLDER } = window.DATA;
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const store = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch { return false; } };

/* ---------- language ---------- */
let lang = read("faks-lang") === "en" ? "en" : "sl";
const L = (sl, en) => (lang === "sl" ? sl : en);
/* Slovenian has four forms: 1 naloga, 2 nalogi, 3 naloge, 5 nalog */
const many = (n, sl, en) => `${n} ${lang === "en" ? en[n === 1 ? 0 : 1] : sl[[0, 1, 2, 2][[1, 2, 3, 4].indexOf(n % 100)] ?? 3]}`;
const problems = (n) => many(n, ["naloga", "nalogi", "naloge", "nalog"], ["problem", "problems"]);
const daysN = (n) => many(n, ["dan", "dneva", "dni", "dni"], ["day", "days"]);
const inDays = (n) => (n === 0 ? L("danes", "today") : n === 1 ? L("jutri", "tomorrow") : L(`čez ${daysN(n)}`, `in ${daysN(n)}`));

/* ---------- dates, always local "YYYY-MM-DD" ---------- */
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const plus = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const between = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const nice = (s, o = { weekday: "short", day: "numeric", month: "short" }) => parse(s).toLocaleDateString(L("sl-SI", "en-GB"), o);
const long = (s) => { const x = nice(s, { weekday: "long", day: "numeric", month: "long" }); return x[0].toUpperCase() + x.slice(1); };

/* ---------- data ---------- */
let META = null, BY = {}, SUB = {};
const PAGES = { sl: {}, en: {} }, INDEX = {};
window.FAKS = {
  tasks(all) { TOPICS_ = all; },
  meta(m) {
    META = m;
    for (const s of m.subjects) { SUB[s.id] = s; s.steps = s.lessons.filter((l) => !l.intro); for (const l of s.lessons) { l.subject = s; BY[l.id] = l; } }
    begin();
  },
  pages(l, pages) { Object.assign(PAGES[l], pages); },
  search(l, rows) { INDEX[l] = rows; },
};
const loading = {};
const script = (src) => (loading[src] ??= new Promise((ok, no) => {
  const s = document.createElement("script");
  s.src = src; s.onload = ok; s.onerror = () => { delete loading[src]; no(new Error(src)); };
  document.head.append(s);
}));
const fileOf = (id) => `html/data/${lang}-${id.replace(/-\d+$/, "").replace(/[^a-z0-9]/g, "")}.js`;
async function content(id) { if (!PAGES[lang][id]) await script(fileOf(id)); return PAGES[lang][id]; }

/* "Korak 3: Integral s parametrom" -> code 3, name "Integral s parametrom" */
function split(l) {
  const title = l[lang].replace(/ \(\d+\.? [a-zčšž]{3,9}\.?\)/i, "");
  const m = title.match(/^([^:·<]{1,26}?)\s*[:·]\s+(.+)$/);
  const name = m ? m[2] : title, label = m ? m[1].trim() : "";
  const code = label.match(/^[LFB]\d+/)?.[0] ?? label.match(/^(?:Korak|Step|Stopnja|Stage) (\d+)$/)?.[1] ?? "";
  return { label, code, name: name[0] === "<" ? name : name[0].toUpperCase() + name.slice(1) };
}
const SHORT = { mat: "Mat III", ks: "KS", oe: "OE II", ds: "DS", meritve: "Meritve" };
const step = (id) => { const l = BY[id], s = split(l); return { ...s, full: s.label ? `${s.label}: ${s.name}` : s.name }; };
const OE = ["Prehodni pojavi", "Izmenična vezja", "Resonanca in sklopljene tuljave", "Magnetna vezja", "Polje in pretok", "Sila, delo, magnetenje", "Indukcija, induktivnost, energija", "Trifazni sistemi", "Polje in pretok, težji del"];
function topicName(t) {
  if (t.subject === "mat") { const l = SUB.mat.steps.find((l) => l.en.startsWith(`Step ${t.step}:`)); if (l) return split(l).name; }
  return lang === "sl" && t.subject === "oe" && OE[t.step - 1] ? OE[t.step - 1] : t.title;
}

/* ---------- progress ----------
   faks-v1: past questions { log, mocks, session, running }   faks-pages: { done: { id: [1|0, time] }, at: { lesson: heading } } */
const MARKS = ["ok", "part", "no"], markName = (m) => ({ ok: L("Znam", "Solved it"), part: L("Delno", "Partly"), no: L("Še ne", "Not yet") })[m];
const paperOf = (id) => PAPERS.find((p) => p.id === id), topicOf = (id) => TOPICS.find((t) => t.id === id), topicFor = (q) => TOPICS.find((t) => t.qs.includes(q));
function clean(raw) {
  const out = { log: {}, mocks: [], session: null, running: null, t: 0 };
  if (!raw || typeof raw !== "object") return out;
  const day = (v) => (typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v) ? v : null);
  for (const [id, e] of Object.entries(raw.log || {})) {
    if (!Object.hasOwn(Q, id) || !e || !MARKS.includes(e.mark)) continue;
    out.log[id] = { mark: e.mark, last: day(e.last) || today(), due: day(e.due), stage: Math.min(3, Math.max(0, e.stage | 0)), note: String(e.note || "").slice(0, 4000), t: +e.t || 0 };
  }
  for (const m of Array.isArray(raw.mocks) ? raw.mocks : []) if (m && paperOf(m.paper) && day(m.date)) out.mocks.push({ paper: m.paper, date: m.date, minutes: +m.minutes || 0, score: +m.score || 0, max: +m.max || 100 });
  const s = raw.session, r = raw.running;
  if (s && Array.isArray(s.ids)) {
    const ids = s.ids.filter((id) => Object.hasOwn(Q, id));
    if (ids.length) out.session = { title: String(s.title || ""), back: /^#\/[\w:/-]*$/.test(s.back) ? s.back : "#/teme", ids, i: Math.min(ids.length, Math.max(0, s.i | 0)), review: !!s.review };
  }
  if (r && paperOf(r.paper) && +r.start > 0) out.running = { paper: r.paper, start: +r.start, end: +r.end || 0, points: r.points && typeof r.points === "object" ? r.points : {} };
  out.t = +raw.t || 0;
  return out;
}
function cleanPages(raw) {
  const out = { done: {}, at: {} };
  for (const [k, v] of Object.entries(raw?.done || {})) if (Array.isArray(v)) out.done[k.slice(0, 60)] = [v[0] ? 1 : 0, +v[1] || 0];
  for (const [k, v] of Object.entries(raw?.at || {})) if (typeof v === "string" && v.length < 6000) out.at[k.slice(0, 60)] = v;
  return out;
}
const json = (k) => { try { return JSON.parse(read(k)); } catch { return null; } };
let S = clean(json("faks-v1")), P = cleanPages(json("faks-pages"));

/* two devices: for every question and lesson the newer mark wins */
function merge(a, b) {
  const s = clean(a.s), o = clean(b.s), p = cleanPages(a.p), r = cleanPages(b.p);
  for (const [id, e] of Object.entries(o.log)) if (!s.log[id] || e.t > s.log[id].t) s.log[id] = e;
  const key = (m) => [m.paper, m.date, m.minutes, m.score].join();
  for (const m of o.mocks) if (!s.mocks.some((x) => key(x) === key(m))) s.mocks.push(m);
  s.mocks.sort((x, y) => x.date.localeCompare(y.date));
  if (o.t > s.t) { s.session = o.session; s.running = o.running; s.t = o.t; }
  for (const [id, v] of Object.entries(r.done)) if (!p.done[id] || v[1] > p.done[id][1]) p.done[id] = v;
  const when = (v) => { try { return JSON.parse(v).t || 0; } catch { return 0; } };
  for (const [id, v] of Object.entries(r.at)) if (!(id in p.at) || (id.startsWith("n/") && when(v) > when(p.at[id]))) p.at[id] = v; // steps of a problem: the newer ones
  return { s, p };
}
const SERVER = location.protocol.startsWith("http");
let sending = null, offline = false;
async function sync() {
  if (!SERVER) return;
  clearTimeout(sending); sending = null;
  try {
    const got = await fetch("api/state", { cache: "no-store" });
    if (!got.ok) throw 0;
    const theirs = await got.json(), before = JSON.stringify([S, P]), both = merge({ s: S, p: P }, theirs);
    if (JSON.stringify(both) !== JSON.stringify(theirs)) {
      const put = await fetch("api/state", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(both) });
      if (!put.ok) throw 0;
    }
    const now = merge({ s: S, p: P }, both); // a mark made while this was on its way stays
    S = now.s; P = now.p; keep();
    if (offline) { offline = false; side(); }
    if (JSON.stringify([S, P]) !== before) { side(); if (!typing()) render(true); else W.refresh(); }
  } catch { if (!offline) { offline = true; side(); } }
}
const typing = () => /^(TEXTAREA|INPUT)$/.test(document.activeElement?.tagName) || here.page === "naloga" || here.page === "vaja" || here.page === "poskus" || here.page === "r" || !!document.querySelector(".ex") || document.body.classList.contains("chat") || !!document.querySelector(".figfull");
function keep() { if (!(store("faks-v1", JSON.stringify(S)) && store("faks-pages", JSON.stringify(P)))) toast(L("Brskalnik ne shranjuje napredka.", "This browser does not save progress.")); }
function save() { keep(); if (SERVER) { clearTimeout(sending); sending = setTimeout(sync, 800); } }
const saveS = () => { S.t = Date.now(); save(); };

const isDone = (id) => !!P.done[id]?.[0];
function setDone(id, on) { P.done[id] = [on ? 1 : 0, Date.now()]; save(); side(); }
const doneIn = (s) => s.steps.filter((l) => isDone(l.id)).length;
const nextIn = (s) => s.steps.find((l) => !isDone(l.id));
const nextExam = () => META.subjects.find((s) => s.exam >= today());
const blockId = (day, i) => `dan/${day}/${i}`;
const blockDone = (day, i, b) => P.done[blockId(day, i)] ? isDone(blockId(day, i)) : b.topics.length && b.topics.length === b.lessons.length && b.topics.every(topicDone) ? true : b.lessons.length > 0 && !b.papers.length && b.lessons.every(([id]) => isDone(id));

/* past questions: solved first time is done; missed ones come back after 1, 3 and 7 days, never later than the day before the exam */
const REPEAT = [1, 3, 7], markOf = (id) => S.log[id]?.mark || "", solved = (ids) => ids.filter((id) => markOf(id) === "ok").length;
function setMark(id, mark, { review = false, before = S.log[id] } = {}) {
  const now = today(), limit = plus(SUB[Q[id].subject].exam, -1);
  let stage = 0, due = null;
  if (mark !== "ok") due = plus(now, REPEAT[0]);
  else if (before?.due) { stage = before.stage + (review || before.due <= now ? 1 : 0); if (stage < REPEAT.length) due = plus(now, REPEAT[stage]); }
  if (due && due > limit) due = limit > now ? limit : null;
  S.log[id] = { mark, last: now, due, stage, note: S.log[id]?.note || "", t: Date.now() };
  saveS(); side();
}
const dueNow = () => Object.keys(S.log).filter((id) => S.log[id].due && S.log[id].due <= today() && SUB[Q[id].subject].exam >= today()).sort((a, b) => S.log[a].due.localeCompare(S.log[b].due));

/* ---------- pieces ---------- */
const ICON = {
  day: '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', book: '<path d="M12 6.5C10 5 7 4.5 3.5 4.8v13.7c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500v13.700"/>',
  list: '<path d="M9 6h11.500M9 12h11.500M9 18h11.500M4 6h.01M4 12h.01M4 18h.01"/>', paper: '<path d="M6 3.500h8l4.500 4.500v12.500H6zM14 3.500V8h4.500M9 13h6M9 16.500h6"/>',
  again: '<path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>', find: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
  photo: '<path d="M4 8.500h3.500L9 6h6l1.500 2.500H20v10.500H4z"/><circle cx="12" cy="13.500" r="3.200"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', spark: '<path d="M12 4l1.800 5.200L19 11l-5.200 1.800L12 18l-1.800-5.200L5 11l5.200-1.800z"/>', eye: '<path d="M3 12s3.300-6 9-6 9 6 9 6-3.300 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.500"/>',
  plus: '<path d="M12 5.500v13M5.500 12h13"/>', minus: '<path d="M5.500 12h13"/>', full: '<path d="M4.500 9V4.500H9M15 4.500h4.500V9M19.500 15v4.500H15M9 19.500H4.500V15"/>', reset: '<path d="M5 12a7 7 0 1 0 2.300-5.200L5 9M5 4.500V9h4.500"/>', play: '<path d="M8 5.500v13l10.500-6.500z"/>', pause: '<path d="M8.500 6v12M15.500 6v12"/>',
  pic: '<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><circle cx="9" cy="10" r="1.600"/><path d="m5 17 4.500-4 3 2.500L16 12l4 4"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>', hintmark: '<path d="M9.500 18.500h5M10.500 21h3M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.100 1 1.800h5c0-.7.4-1.300 1-1.800A6 6 0 0 0 12 3z"/>',
  check: '<path d="m5.500 12.500 4.500 4.500 8.500-10"/>', right: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', light: '<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/>',
};
const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const ring = (part) => `<svg class="ring" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/>${part ? `<circle class="p" cx="10" cy="10" r="8" stroke-dasharray="50.3" stroke-dashoffset="${50.3 * (1 - part)}"/>` : ""}</svg>`;
const ringOf = (s) => ring(doneIn(s) / s.steps.length);
const badge = (m) => `<span class="badge ${m}">${markName(m) || L("Še ni poskusa", "Not tried")}</span>`;
const label = (id) => { const p = paperOf(Q[id].paper); return `${p.kind === "izpit" ? L("Izpit", "Exam") : `${L("Kolokvij", "Midterm")} ${p.kind.at(-1)}`} ${p.title}, ${L("naloga", "no.")} ${Q[id].n}`; };
const squares = (ids, base) => `<div class="squares">${ids.map((id, i) => `<a class="sq ${markOf(id)}" href="#/${base}/${i}" title="${esc(label(id))}" aria-label="${esc(label(id))}, ${markName(markOf(id)) || L("še ni poskusa", "not tried")}">${i + 1}</a>`).join("")}</div>`;
const scan = (part, alt) => `<img class="scan" src="app/${part.src}" width="${part.w}" height="${part.h}" style="--w:${Math.round(part.w / 1.45)}px" alt="${esc(alt)}">`;
const clock = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), two = (n) => String(n).padStart(2, "0"); return `${h ? `${h}:${two(Math.floor(s / 60) % 60)}` : Math.floor(s / 60)}:${two(s % 60)}`; };
const head = (title, text = "", side = "") => `<div class="head"><div><h1>${title}</h1>${text ? `<p>${text}</p>` : ""}</div>${side}</div>`;
let toastOff;
function toast(text) { const t = $("#toast"); t.textContent = text; t.classList.add("on"); clearTimeout(toastOff); toastOff = setTimeout(() => t.classList.remove("on"), 2600); }

function side() {
  const at = here.page, due = dueNow().length;
  const a = (href, ic, text, extra = "", on = false) => `<a href="#/${href}"${on ? ' aria-current="page"' : ""}>${ic}<span>${text}</span>${extra}</a>`;
  $("#side").innerHTML = `<a class="logo" href="#/"><img src="html/assets/icon.svg" alt="">Faks</a>
    <button class="findbtn" data-act="find">${icon("find")}<span>${L("Išči", "Search")}</span><kbd>Ctrl K</kbd></button>
    <nav aria-label="${L("Glavni meni", "Main menu")}">
      ${a("", icon("day"), L("Danes", "Today"), "", at === "")}${a("koledar", icon("cal"), L("Koledar", "Calendar"), "", at === "koledar")}
      <h2>${L("Predmeti", "Subjects")}</h2>
      ${META.subjects.map((s) => { const n = between(today(), s.exam); return a(s.id, ringOf(s), s.name, `<small>${n >= 0 ? daysN(n) : ""}</small>`, here.subject === s.id); }).join("")}
      <h2>${L("Vaja z izpiti", "Past exams")}</h2>
      ${a("teme", icon("list"), L("Naloge po temah", "Problems by topic"), "", at === "teme" || at === "tema")}${a("izpiti", icon("paper"), L("Izpiti", "Exams"), "", ["izpiti", "izpit", "poskus"].includes(at))}${a("napake", icon("again"), L("Napake", "Mistakes"), due ? `<b class="count" title="${L("za ponovitev danes", "to repeat today")}">${due}</b>` : "", at === "napake")}
    </nav>
    ${offline ? `<p class="soft small" style="padding:16px 10px 0">${L("Ni povezave s strežnikom. Napredek je shranjen tukaj.", "No connection to the server. Progress is saved here.")}</p>` : ""}
    <div class="foot"><button data-act="lang" lang="${L("en", "sl")}">${L("English", "Slovenščina")}</button><button data-act="theme">${icon("light")}${L("Tema", "Theme")}</button></div>`;
}
const top_ = (crumbs) => { $("#top").innerHTML = `<button class="burger" data-act="menu" aria-label="${L("Meni", "Menu")}">${icon("menu")}</button><div class="crumbs">${crumbs.map(([t, h], i) => (i === crumbs.length - 1 ? `<b>${t}</b>` : `<a href="#/${h}">${t}</a><span>/</span>`)).join("")}</div><i class="read"></i>`; document.title = `${$("#top b").textContent} · Faks`; };

/* ---------- today and the calendar ---------- */
const subjectNames = (b) => b.subjects.map((id) => SUB[id].name).join(", ");
/* what to open in a block, in order: a topic's problems if it has any, else the written lesson, then mock exams */
function groupsOf(b) {
  return [...b.lessons.map(([id, part]) => { const x = part ? null : topicOn(id); return x ? { title: x.title, goal: x.goal, done: topicDone(x.id), items: taskItems(x.id) } : { title: part && b.lessons.length === 1 ? b[lang][0] : step(id).name, done: isDone(id), href: `#/${id}${part ? `/${part}` : ""}` }; }),
    ...b.papers.map((p) => ({ title: `${L("Poskusni izpit", "Mock exam")} ${esc(paperOf(p)?.title || "")}`, done: false, href: `#/izpit/${p}` }))];
}
function pageToday() {
  const day = today(), blocks = META.days[day] || [], exam = META.subjects.find((s) => s.exam === day), next = nextExam(), due = dueNow();
  const at = blocks.findIndex((b, i) => !blockDone(day, i, b)), b = blocks[at], later = Object.keys(META.days).find((d) => d > day);
  top_([[L("Danes", "Today"), ""]]);
  const all = b ? groupsOf(b) : [], now = all.find((x) => !x.done), task = now?.items && (upNext(now.items) || now.items.find((x) => !x.done)), rest = all.filter((x) => x !== now && !x.done);
  const big = now ? `<p class="over">${subjectNames(b)}</p><h1>${now.title}</h1><p class="goal">${now.goal || (now.title === b[lang][0] ? "" : b[lang][0])}</p><a class="btn main start" href="${task?.href || now.href}">${task && (task.going || now.items.some((x) => x.done)) ? L("Nadaljuj", "Continue") : L("Začni", "Start")}${icon("right")}</a>${now.items ? trail(now.items, true) : ""}${rest.length ? `<p class="soft then">${L("Potem", "Then")}: ${rest.map((x) => x.title).join(", ")}</p>` : ""}`
    : b ? `<p class="over">${subjectNames(b)}</p><h1>${b[lang][0]}</h1><p class="goal">${b[lang][1] || ""}</p><button class="btn main start" data-act="block" data-day="${day}" data-i="${at}">${L("Opravljeno", "Done")}</button>`
    : `<p class="over">${long(day)}</p><h1>${exam ? `${L("Danes je izpit", "Exam day")}: ${exam.name}` : blocks.length ? L("Za danes je to vse", "That's all for today") : L("Danes je prosto", "Nothing planned today")}</h1>${later ? `<p class="goal">${between(day, later) === 1 ? L("Jutri", "Tomorrow") : long(later)}, ${META.days[later][0].time.split("–")[0]}: ${META.days[later][0][lang][0]}.</p>` : ""}`;
  view.innerHTML = `<div class="glow"></div><div class="today">
    ${S.running ? `<div class="note-box"><b>${L("Poskusni izpit teče", "A mock exam is running")}: ${esc(paperOf(S.running.paper).title)}</b><a class="btn" href="#/poskus/${S.running.paper}">${L("Nadaljuj izpit", "Continue the exam")}</a></div>` : ""}
    <section class="hero">${big}</section>
    ${due.length ? `<div class="note-box"><div><b>${L("Za ponovitev", "To repeat")}: ${problems(due.length)}</b><p class="soft small">${L("Zadnjič ni šlo. Reši jih še enkrat brez zapiskov.", "You missed these before. Solve them again without notes.")}</p></div><button class="btn" data-act="review">${L("Ponovi", "Repeat")}</button></div>` : ""}
    ${blocks.length > 1 || (blocks.length && !b) ? `<section class="sec"><h2>${L("Danes po vrsti", "Today in order")}</h2><ol class="plan">${blocks.map((x, i) => { const ok = blockDone(day, i, x); return `<li class="${ok ? "done" : i === at ? "now" : ""}"><button class="node" data-act="block" data-day="${day}" data-i="${i}" aria-pressed="${ok}" aria-label="${L("Opravljeno", "Done")}: ${esc(x[lang][0].replace(/<[^>]+>/g, ""))}">${icon("check")}</button><div><small class="num">${x.time}, ${subjectNames(x)}</small><b>${x[lang][0]}</b></div></li>`; }).join("")}</ol></section>` : ""}
    ${next ? `<p class="soft until"><a href="#/koledar">${next.name}: ${L("izpit", "exam")} ${inDays(between(day, next.exam))}</a></p>` : ""}</div>`;
}
/* from today to the last exam, with the days between them */
function route_() {
  const left = META.subjects.filter((s) => s.exam >= today()); let from = today();
  return left.length ? `<ol class="exams" style="--n:${left.length}">${left.map((s) => { const n = between(from, s.exam); from = s.exam; return `<li><span class="gap">${n ? daysN(n) : ""}</span><a href="#/${s.id}"><i></i><b><span>${s.name}</span><span>${SHORT[s.id]}</span></b><small>${nice(s.exam, { day: "numeric", month: "numeric" })}</small></a></li>`; }).join("")}</ol>` : "";
}
function pageCalendar() {
  const now = today(), exams = Object.fromEntries(META.subjects.map((s) => [s.exam, s]));
  top_([[L("Koledar", "Calendar"), "koledar"]]);
  const all = [...new Set([...Object.keys(META.days), ...Object.keys(exams)])].sort();
  view.innerHTML = head(L("Koledar", "Calendar"), `${L("Vsi dnevi do zadnjega izpita.", "Every day until the last exam.")} <a href="#/vodic">${L("Kako se učiti", "How to study")}</a>`) + route_() + `<div class="days">${all.map((d) => `<section class="dayrow ${d === now ? "today" : d < now ? "old" : ""}" id="d${d}"><h2>${nice(d)}</h2><ul>
    ${exams[d] ? `<li><span class="num soft">${d === "2027-01-18" ? "8:00" : ""}</span><span class="examline">${L("Izpit", "Exam")}: ${exams[d].name}</span></li>` : ""}
    ${(META.days[d] || []).map((b, i) => `<li><span class="num soft">${b.time}</span><span><span class="soft">${subjectNames(b)}</span><br>${b.lessons[0] ? `<a href="#/${b.lessons[0][0]}${b.lessons[0][1] ? `/${b.lessons[0][1]}` : ""}">${b[lang][0]}</a>` : b.papers[0] ? `<a href="#/izpit/${b.papers[0]}">${b[lang][0]}</a>` : b[lang][0]}${blockDone(d, i, b) ? " ✓" : ""}</span></li>`).join("")}</ul></section>`).join("")}</div>`;
  const t = $(`#d${now}`); if (t && !back) requestAnimationFrame(() => t.scrollIntoView());
}

/* ---------- a subject and its lessons ---------- */
const tabs = (s, on) => `<nav class="tabs" aria-label="${s.name}">${[["", L("Lekcije", "Lessons")], ["/nacrt", L("Načrt", "Plan")], ...(TOPICS.some((t) => t.subject === s.id) ? [["/naloge", L("Naloge z izpitov", "Exam problems")]] : [])].map(([h, t]) => `<a href="#/${s.id}${h}"${on === h ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
const subjectHead = (s) => { const n = between(today(), s.exam); return head(s.name, `${L("Izpit", "Exam")} ${nice(s.exam, { weekday: "long", day: "numeric", month: "long" })}${n >= 0 ? `, ${inDays(n)}` : ""}. ${L(`Končanih lekcij: ${doneIn(s)} od ${s.steps.length}.`, `${doneIn(s)} of ${s.steps.length} lessons done.`)}`); };
function pageSubject(s) {
  const next = nextIn(s), intros = s.lessons.filter((l) => l.intro);
  top_([[s.name, s.id]]);
  view.innerHTML = subjectHead(s) + tabs(s, "") + `<ol class="flow steps">${s.steps.map((l) => { const x = split(l), ok = isDone(l.id); return `<li class="${ok ? "done" : l === next ? "now" : ""}"><button class="node" data-act="lesson" data-id="${l.id}" aria-pressed="${ok}" aria-label="${L("Končano", "Done")}: ${esc(step(l.id).full.replace(/<[^>]+>/g, ""))}">${ok || !x.code ? icon("check") : x.code}</button>
    <a class="go" href="#/${topicOn(l.id) ? `r/${topicOn(l.id).id}` : l.id}"><span><b>${x.name}</b>${topicOn(l.id) ? `<small>${topicOn(l.id).tasks.map((q) => q.name).join(", ")}</small>` : x.label && !x.code ? `<small>${x.label}</small>` : ""}${l === next ? `<small class="tagline">${doneIn(s) ? L("Naslednja lekcija", "Next lesson") : L("Začni tukaj", "Start here")}</small>` : ""}</span>${icon("right")}</a></li>`; }).join("")}</ol>
    <section class="sec"><h2>${L("O lekcijah", "About the lessons")}</h2><div class="row">${intros.map((l, i) => `<a class="btn" href="#/${l.id}">${intros.length > 1 ? `${L("Uvod", "Introduction")} ${i + 1}` : L("Uvod", "Introduction")}</a>`).join("")}</div></section>`;
}
async function pageText(id, anchor) {
  const l = BY[id], s = l?.subject || SUB[id.split("/")[0]], plan = !l && s, route = location.hash;
  top_(s ? [[s.name, s.id], [l ? (l.intro ? L("Uvod", "Introduction") : step(id).label || step(id).name) : L("Načrt", "Plan"), id]] : [[L("Kako se učiti", "How to study"), id]]);
  let body;
  try { body = await content(id); } catch { body = null; }
  if (location.hash !== route) return;
  if (!body) { view.innerHTML = head(L("Strani ni mogoče odpreti", "This page can't be opened"), L("Preveri povezavo in poskusi znova.", "Check the connection and try again.")); return; }
  const i = l ? s.steps.indexOf(l) : -1, next = i >= 0 ? s.steps[i + 1] : l?.intro ? s.lessons[s.lessons.indexOf(l) + 1] : null, saved = P.at[id];
  const own = l && topicOn(id);
  view.innerHTML = (plan ? subjectHead(s) + tabs(s, "/nacrt") : "") + `<div class="lesson"><article class="text ${l ? "" : "wide-text"}">${own ? `<p class="to-task"><a class="btn main" href="#/r/${own.id}">${L("Rešuj naloge", "Solve the problems")}${icon("right")}</a></p>` : ""}${body}
    ${l ? `<footer class="end row between">${i > 0 ? `<a class="btn" href="#/${s.steps[i - 1].id}">${icon("left")}${L("Nazaj", "Back")}</a>` : "<span></span>"}<span class="row">${l.intro ? "" : `<button class="btn ${isDone(id) ? "" : "main"}" data-act="finish" data-id="${id}">${isDone(id) ? `${icon("check")}${L("Končano, označi kot nedokončano", "Done, mark as not done")}` : L("Lekcija končana", "Finish the lesson")}</button>`}${next && (isDone(id) || l.intro) ? `<a class="btn main" href="#/${next.id}">${L("Naprej", "Next")}: ${step(next.id).label || step(next.id).name}${icon("right")}</a>` : ""}</span></footer>` : ""}</article>
    <nav class="toc" aria-label="${L("Na tej strani", "On this page")}"></nav></div>`;
  const text = $(".text");
  if (plan) $("h1", text)?.remove();
  else if (l && !l.intro) {
    const x = step(id), old = $("h2", text), h = document.createElement("h1");
    h.id = old.id; h.innerHTML = `${x.label ? `<small>${x.label}</small>` : ""}${x.name}`; old.replaceWith(h);
  }
  maths(text); alive(text);
  $$(".tick input", text).forEach((box, n) => { const k = `${id}#${n}`; box.checked = isDone(k); box.onchange = () => setDone(k, box.checked); });
  contents(text, id, l);
  if (anchor) jump(anchor);
  else if (saved && l && !isDone(id) && !back) {
    const h = document.getElementById(saved);
    if (h) text.insertAdjacentHTML("afterbegin", `<p class="row" style="margin-bottom:24px"><a class="btn" href="#/${id}/${esc(saved)}">${L("Nadaljuj pri", "Continue at")}: ${h.textContent.length < 60 ? esc(plainTitle(h)) : L("zadnjem delu", "the last part")}${icon("right")}</a></p>`);
  }
}
const plainTitle = (h) => { const c = h.cloneNode(true); $$(".katex-mathml", c).forEach((x) => x.remove()); return c.textContent; };
const jump = (id) => { const h = document.getElementById(id); if (h) { h.scrollIntoView(); let p = h.closest("details"); if (p) p.open = true; } };

function maths(el) {
  for (const x of $$(".tex", el)) katex.render(x.textContent, x, { displayMode: x.tagName === "DIV", throwOnError: false, strict: false });
  fit(); document.fonts.ready.then(fit);
  if ($("pre.mermaid", el)) script("html/assets/mermaid.min.js").then(() => {
    const c = (n) => { const d = document.createElement("i"); d.style.color = `var(--${n})`; document.body.append(d); const v = getComputedStyle(d).color; d.remove(); return v; };
    mermaid.initialize({ startOnLoad: false, theme: "base", fontFamily: '"Mona Sans", sans-serif', themeVariables: { fontSize: "15px", primaryColor: c("tint"), primaryBorderColor: c("line"), primaryTextColor: c("text"), lineColor: c("line"), secondaryColor: c("quiet"), tertiaryColor: c("quiet"), textColor: c("text"), edgeLabelBackground: c("ground"), noteBkgColor: c("part-bg"), noteTextColor: c("text"), clusterBkg: c("quiet"), clusterBorder: c("hair"), titleColor: c("text") } });
    return mermaid.run({ nodes: $$("pre.mermaid", el) });
  }).catch(() => {});
}
/* a formula wider than the text scrolls by itself */
function fit() {
  const all = $$(".text span.tex").filter((x) => !x.closest("table"));
  for (const x of all) x.classList.remove("long");
  const wide = all.filter((x) => x.getBoundingClientRect().right > x.closest("p, li, summary, h1, h2, h3, h4, blockquote, article").getBoundingClientRect().right + 1);
  for (const x of wide) x.classList.add("long");
}
addEventListener("resize", fit); document.addEventListener("toggle", fit, true);

let spy = null;
function contents(text, id, l) {
  let hs = $$("h2[id], h3[id]", text); if (!l && hs.filter((h) => h.tagName === "H2").length > 4) hs = hs.filter((h) => h.tagName === "H2");
  if (hs.length < 2) { spy = null; return; }
  $(".toc").innerHTML = `<h2>${L("Na tej strani", "On this page")}</h2><ul>${hs.map((h) => `<li><a href="#/${id}/${h.id}">${esc(plainTitle(h))}</a></li>`).join("")}</ul>`;
  const links = $$(".toc a"); let last = -1;
  spy = () => {
    let i = -1; for (const h of hs) { if (h.getBoundingClientRect().top > 140) break; i++; }
    if (i === last) return; last = i;
    links.forEach((a, n) => (n === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    links[i]?.scrollIntoView({ block: "nearest" });
    if (l && i >= 0) { P.at[id] = hs[i].id; keep(); }
  };
  spy();
}
addEventListener("scroll", () => {
  $("#top").classList.toggle("over", scrollY > 8);
  const r = $(".read"); if (r) r.style.transform = `scaleX(${here.text ? Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) : 0})`;
  spy?.();
}, { passive: true });

/* ---------- past questions ---------- */
const topicList = (subject) => `<ul class="list">${TOPICS.filter((t) => t.subject === subject && t.qs.length).map((t) => `<li class="stack"><div class="line"><h3><a href="#/tema/${t.id}">${subject === "mat" ? `${L("Korak", "Step")} ${t.step}: ` : ""}${topicName(t)}</a></h3><span class="soft small">${L(`${solved(t.qs)} od ${t.qs.length}`, `${solved(t.qs)} of ${t.qs.length}`)}</span></div>${squares(t.qs, `vaja/${t.id}`)}</li>`).join("")}</ul>`;
function pageTopics() {
  top_([[L("Naloge po temah", "Problems by topic"), "teme"]]);
  view.innerHTML = head(L("Naloge po temah", "Problems by topic"), L("Prave izpitne naloge, od lažjih do težjih. Vsak kvadratek je ena naloga.", "Real exam problems, from easy to hard. Each square is one problem.")) + `<div class="row" style="margin-bottom:24px">${MARKS.map(badge).join("")}</div>${["mat", "oe"].map((s) => `<section class="sec"><h2>${SUB[s].name}</h2>${topicList(s)}</section>`).join("")}`;
}
function pageProblems(s) { top_([[s.name, s.id], [L("Naloge z izpitov", "Exam problems"), ""]]); view.innerHTML = subjectHead(s) + tabs(s, "/naloge") + topicList(s.id); }
function pageTopic(id) {
  const t = topicOf(id); if (!t) return lost();
  const first = t.qs.findIndex((q) => markOf(q) !== "ok");
  top_([[L("Naloge po temah", "Problems by topic"), "teme"], [topicName(t), ""]]);
  view.innerHTML = head(topicName(t), `${SUB[t.subject].name}. ${L(`Rešeno ${solved(t.qs)} od ${t.qs.length}.`, `${solved(t.qs)} of ${t.qs.length} solved.`)}`, t.qs.length ? `<a class="btn main" href="#/vaja/${id}/${Math.max(0, first)}">${first < 0 ? L("Ponovi vse", "Go through them again") : solved(t.qs) ? L("Nadaljuj", "Continue") : L("Začni", "Start")}</a>` : "") +
    `<ul class="list">${t.qs.map((q, i) => `<li class="line"><a href="#/vaja/${id}/${i}">${esc(label(q))}</a>${Q[q].pts ? `<span class="soft small">${many(Q[q].pts, ["točka", "točki", "točke", "točk"], ["point", "points"])}</span>` : ""}${badge(markOf(q))}</li>`).join("")}</ul>`;
}
function pagePapers() {
  const planned = (id) => Object.keys(META.days).find((d) => META.days[d].some((b) => b.papers.includes(id)));
  const card = (p) => { const plan = planned(p.id), done = S.mocks.filter((m) => m.paper === p.id).at(-1); return `<a class="paper" href="#/izpit/${p.id}"><b class="num">${esc(p.title)}</b><span class="squares">${p.qs.map((q) => `<i class="sq ${markOf(q)}"></i>`).join("")}</span>${done ? `<em>${done.score} ${L("od", "of")} ${done.max} ${L("točk", "points")}</em>` : plan ? `<em>${L("Prihrani za", "Keep for")} ${nice(plan, { day: "numeric", month: "numeric" })}</em>` : ""}</a>`; };
  const group = (title, list) => `<section class="sec"><h2>${title}</h2><div class="papers">${list.map(card).join("")}</div></section>`, years = {};
  for (const o of OLDER) (years[`${o.title.slice(0, 3)}0`] ??= []).push(o);
  top_([[L("Izpiti", "Exams"), "izpiti"]]);
  view.innerHTML = head(L("Izpiti", "Exams"), L("Rešitve so skrite. Izpite z oznako »Prihrani« pusti za poskusni izpit.", "Solutions are hidden. Leave the ones marked \"Keep\" for a mock exam.")) +
    group("Matematika III", PAPERS.filter((p) => p.subject === "mat" && p.kind === "izpit")) + group("Osnove elektrotehnike II", PAPERS.filter((p) => p.subject === "oe")) +
    [1, 2].map((k) => group(`Matematika III, ${L("kolokvij", "midterm")} ${k}`, PAPERS.filter((p) => p.kind === `kolokvij ${k}`))).join("") +
    `<section class="sec text" style="max-width:none"><h2>${L("Starejši izpiti OE II", "Older OE II exams")}</h2><p class="soft">${L("Odprejo se kot PDF, rešitve niso skrite.", "These open as PDF, solutions are not hidden.")}</p>${Object.entries(years).map(([y, list]) => `<details><summary>${L(`Od ${y} naprej`, `${y}s`)} (${list.length})</summary><div class="links num">${list.map((o) => `<a href="${pdf(o.pdf)}" target="_blank" rel="noopener">${esc(o.title)}</a><br>`).join("")}</div></details>`).join("")}</section>`;
}
const pdf = (p) => p.split("/").map(encodeURIComponent).join("/");
function pagePaper(id) {
  const p = paperOf(id); if (!p) return lost();
  const tries = S.mocks.filter((m) => m.paper === id);
  top_([[L("Izpiti", "Exams"), "izpiti"], [esc(p.title), ""]]);
  view.innerHTML = head(`<span class="num">${esc(p.title)}</span>`, `${SUB[p.subject].name}, ${p.kind}. ${problems(p.qs.length)}, ${L("rešeno", "solved")} ${solved(p.qs)}.`) +
    `<div class="stack"><div class="row"><a class="btn main" href="#/poskus/${id}">${S.running?.paper === id ? L("Nadaljuj poskusni izpit", "Continue the mock exam") : L("Piši kot poskusni izpit", "Take it as a mock exam")}</a><a class="btn" href="#/vaja/${id}/0">${L("Rešuj po eno nalogo", "One problem at a time")}</a><a class="btn plain" href="${pdf(p.pdf)}" target="_blank" rel="noopener">${L("PDF z rešitvami", "PDF with solutions")}</a></div>${squares(p.qs, `vaja/${id}`)}</div>
    ${tries.length ? `<section class="sec"><h2>${L("Tvoji poskusi", "Your mock exams")}</h2><ul class="list">${tries.map((m) => `<li class="line"><span>${nice(m.date)}</span><b class="num">${m.score} ${L("od", "of")} ${m.max}</b><span class="soft">${m.minutes} min</span></li>`).join("")}</ul></section>` : ""}`;
}
function pageMistakes() {
  const ids = Object.keys(S.log).filter((id) => S.log[id].note || S.log[id].mark !== "ok" || S.log[id].due).sort((a, b) => S.log[b].last.localeCompare(S.log[a].last)), due = dueNow();
  top_([[L("Napake", "Mistakes"), "napake"]]);
  view.innerHTML = head(L("Napake", "Mistakes"), ids.length ? L("Zapiske preberi pred vsakim poskusnim izpitom.", "Read the notes before every mock exam.") : L("Naloge, ki jih označiš z »Delno« ali »Še ne«, se zberejo tukaj in se vrnejo čez 1, 3 in 7 dni.", "Problems you mark \"Partly\" or \"Not yet\" are collected here and come back after 1, 3 and 7 days."), due.length ? `<button class="btn main" data-act="review">${L("Ponovi", "Repeat")} ${problems(due.length)}</button>` : "") +
    (ids.length ? `<ul class="list">${ids.map((id) => { const e = S.log[id], t = topicFor(id); return `<li><div class="line"><div><h3><a href="#/naloga/${id}">${esc(label(id))}</a></h3><p class="soft small">${SUB[Q[id].subject].name}${t ? `, ${topicName(t)}` : ""}</p></div>${badge(e.mark)}${e.due ? `<span class="soft small">${L("Ponovi", "Repeat")} ${e.due <= today() ? L("danes", "today") : nice(e.due)}</span>` : ""}</div>${e.note ? `<p class="note">${esc(e.note)}</p>` : ""}</li>`; }).join("")}</ul>` : "");
}
function session(title, backTo, ids, i = 0, review = false) { S.session = { title, back: backTo, ids, i, review }; saveS(); }
function pageDo() {
  const s = S.session; if (!s) return lost();
  top_([[esc(s.title), s.back.slice(2)], [s.i < s.ids.length ? `${s.i + 1} ${L("od", "of")} ${s.ids.length}` : L("Konec", "Done"), ""]]);
  if (s.i >= s.ids.length) { view.innerHTML = head(L("To je vse", "That's all"), L(`Rešeno ${solved(s.ids)} od ${s.ids.length}. Ostale se vrnejo na strani Danes.`, `${solved(s.ids)} of ${s.ids.length} solved. The rest come back on the Today page.`)) + `<a class="btn main" href="${s.back}">${L("Nazaj na seznam", "Back to the list")}</a>`; return; }
  const id = s.ids[s.i], q = Q[id], t = topicFor(id), before = S.log[id] ? { ...S.log[id] } : null; let chosen = "";
  view.innerHTML = `<article class="do stack"><div class="row between"><h1 style="font-size:1.375rem;letter-spacing:-.015em">${esc(label(id))}</h1><span class="soft num">${q.pts ? `${many(q.pts, ["točka", "točki", "točke", "točk"], ["point", "points"])}, ` : ""}<span id="clock">0:00</span></span></div>
    <div class="sheet question"><div class="scroll">${scan(q.q, `${L("Naloga", "Problem")} ${q.n}`)}</div></div><h2 style="margin-top:10px">${L("Rešitev", "Solution")}</h2>
    <div class="sheet solution" id="solution"><div class="scroll">${scan(q.s, `${L("Rešitev", "Solution")} ${q.n}`)}</div><div class="cover" id="cover"><button class="edge" id="edge" aria-label="${L("Povleci navzdol ali pritisni puščico dol, da odkriješ rešitev", "Drag down, or press the down arrow, to uncover the solution")}">${L("Najprej reši, nato povleci dol", "Solve it first, then drag down")}</button></div></div>
    <div class="row"><button class="btn" id="line">${L("Pokaži še malo", "Show a bit more")}</button><button class="btn plain" id="all">${L("Pokaži vse", "Show all of it")}</button></div>
    <div class="marks" role="group" aria-label="${L("Kako je šlo?", "How did it go?")}">${MARKS.map((k) => `<button class="btn ${k}" data-mark="${k}" aria-pressed="false">${markName(k)}</button>`).join("")}</div>
    <div class="stack" id="after" hidden><p id="when"></p><label for="note">${L("Kaj je šlo narobe in kakšno je pravilo za naslednjič?", "What went wrong, and what is the rule for next time?")}</label><textarea id="note"></textarea></div>
    <div class="row between"><button class="btn" id="prev" ${s.i ? "" : "disabled"}>${L("Prejšnja", "Previous")}</button><button class="btn" id="next">${L("Preskoči", "Skip")}</button></div>
    <p class="soft small">${L("»Znam« velja samo, če rešiš brez pomoči.", "\"Solved it\" counts only if you did it alone.")}${t ? ` ${L("Tema", "Topic")}: ${topicName(t)}.` : ""}<span class="key-tips"> ${L("Tipke: ↓ odkrije vrstico, 1, 2, 3 oceni, → naprej.", "Keys: ↓ one line, 1, 2, 3 to mark, → next.")}</span><span class="touch"> ${L("Tapni list, da ga povečaš.", "Tap a page to enlarge it.")}</span></p></article>`;
  const el = (x) => document.getElementById(x), cover = el("cover"), edge = el("edge"), box = el("solution"); let open = 0;
  const uncover = (px, ease) => { const max = box.clientHeight; open = Math.max(0, Math.min(max, px)); cover.classList.toggle("ease", !!ease); cover.style.setProperty("--open", `${open}px`); const gone = open > max - 30; cover.classList.toggle("gone", gone); el("line").disabled = el("all").disabled = gone; if (open > 0) edge.textContent = L("Povleci dol", "Drag down"); };
  const sheets = $$(".scroll", view), more = () => uncover(open + 32 * 2.2 * $("img", box).clientWidth / q.s.w, true); // about two lines of print
  for (const x of sheets) x.onclick = () => { if (!matchMedia("(max-width: 560px)").matches) return; const h = box.clientHeight; for (const y of sheets) y.classList.toggle("big"); if (open) uncover(open * box.clientHeight / h); };
  let grab = null;
  edge.onpointerdown = (e) => { grab = e.clientY - open; edge.setPointerCapture(e.pointerId); }; edge.onpointermove = (e) => { if (grab !== null) uncover(e.clientY - grab); }; edge.onpointerup = edge.onpointercancel = () => { grab = null; };
  el("line").onclick = more; el("all").onclick = () => uncover(box.clientHeight);
  const t0 = Date.now(), c = el("clock"); timer = setInterval(() => { if (!chosen) c.textContent = clock(Date.now() - t0); }, 1000);
  const choose = (mark) => {
    chosen = mark; setMark(id, mark, { review: s.review, before }); for (const b of $$("[data-mark]", view)) b.setAttribute("aria-pressed", b.dataset.mark === mark);
    const e = S.log[id]; el("after").hidden = false; el("when").textContent = e.due ? L(`Ta naloga se vrne ${inDays(between(today(), e.due))}.`, `You'll see this again ${inDays(between(today(), e.due))}.`) : L("Urejeno, ta naloga se ne vrne.", "Done. It won't come back."); el("next").textContent = L("Naprej", "Next"); el("next").classList.add("main");
  };
  for (const b of $$("[data-mark]", view)) b.onclick = () => choose(b.dataset.mark);
  el("note").value = S.log[id]?.note || ""; if (el("note").value) { el("after").hidden = false; el("when").textContent = L("Tvoj zapisek od zadnjič:", "Your note from last time:"); }
  el("note").oninput = (e) => { if (S.log[id]) { S.log[id].note = e.target.value.slice(0, 4000); S.log[id].t = Date.now(); saveS(); } };
  const move = (d) => { S.session.i = Math.max(0, s.i + d); saveS(); render(); scrollTo(0, 0); };
  el("prev").onclick = () => move(-1); el("next").onclick = () => move(1);
  keys = (e) => { if (e.key === "ArrowDown" || e.key === " ") { if (e.key === " " && e.target.closest("button, a")) return; e.preventDefault(); more(); } else if ("123".includes(e.key)) choose(MARKS[e.key - 1]); else if (e.key === "ArrowRight") move(1); else if (e.key === "ArrowLeft" && s.i) move(-1); };
  const near = s.ids[s.i + 1]; if (near) new Image().src = `app/${Q[near].q.src}`;
}
function pageMock(id) {
  const p = paperOf(id); if (!p) return lost();
  const r = S.running, max = (q) => Q[q].pts || Math.round(100 / p.qs.length), total = p.qs.reduce((a, q) => a + max(q), 0);
  top_([[L("Izpiti", "Exams"), "izpiti"], [esc(p.title), `izpit/${id}`], [L("Poskusni izpit", "Mock exam"), ""]]);
  if (r && r.paper !== id) { view.innerHTML = head(L("Drug poskusni izpit še teče", "Another mock exam is running"), esc(paperOf(r.paper).title)) + `<div class="row"><a class="btn main" href="#/poskus/${r.paper}">${L("Odpri ga", "Go to it")}</a><button class="btn" data-act="dropmock">${L("Ustavi ga", "Stop it")}</button></div>`; return; }
  if (!r) { view.innerHTML = head(L("Poskusni izpit", "Mock exam"), `${SUB[p.subject].name}, ${esc(p.title)}`) + `<div class="stack" style="max-width:40rem"><p>${p.subject === "mat" ? L("Samo pisalo, tvoj list A4 in priročnik. Brez kalkulatorja.", "Only a pen, your A4 sheet and the handbook. No calculator.") : L("Samo pisalo, kalkulator in nespremenjen list s formulami z eFE.", "Only a pen, a calculator and the unmodified formula sheet from eFE.")} ${L("Telefon naj bo v drugi sobi.", "Put your phone away.")}</p><p>${L("Vidiš vse naloge, rešitve pa šele, ko končaš. Ura teče tudi, če stran zapreš.", "You see all questions, and no solutions until you finish. The clock keeps running if you close the page.")}</p>${p.qs.some((q) => !Q[q].pts) ? `<p class="soft">${L("Točke za ta izpit niso znane, zato vse naloge štejejo enako.", "The points for this paper aren't known, so all questions count the same.")}</p>` : ""}<div class="row"><button class="btn main" data-act="startmock" data-id="${id}">${L("Začni in zaženi uro", "Start the clock")}</button></div></div>`; return; }
  if (!r.end) {
    view.innerHTML = `<div class="do stack"><div class="sticky row between"><span class="clock" id="clock"></span><button class="btn main" data-act="endmock">${L("Končaj in preveri", "Finish and check")}</button></div>${p.qs.map((q) => `<div class="sheet question"><div class="scroll">${scan(Q[q].q, `${L("Naloga", "Question")} ${Q[q].n}`)}</div></div>`).join("")}</div>`;
    const tick = () => { $("#clock").textContent = clock(Date.now() - r.start); }; tick(); timer = setInterval(tick, 1000); return;
  }
  view.innerHTML = `<div class="do">${head(L("Oceni svoj izpit", "Check your answers"), L(`Čas: ${Math.round((r.end - r.start) / 6e4)} min. Točke si daj tako strogo kot na pravem izpitu.`, `It took ${Math.round((r.end - r.start) / 6e4)} minutes. Give yourself points as strictly as the examiner would.`))}<div class="stack">${p.qs.map((q) => `<section class="stack"><div class="sheet"><div class="scroll">${scan(Q[q].q, `${L("Naloga", "Question")} ${Q[q].n}`)}<hr style="border:0;border-top:1px solid #d3dee7;margin:20px 0">${scan(Q[q].s, `${L("Rešitev", "Solution")} ${Q[q].n}`)}</div></div><div class="row"><label for="p${Q[q].n}">${L("Točke za nalogo", "Points for no.")} ${Q[q].n}</label><input type="number" inputmode="numeric" id="p${Q[q].n}" data-points="${q}" min="0" max="${max(q)}" value="${esc(r.points[q] ?? "")}"><span class="soft">${L("od", "of")} ${max(q)}</span></div></section>`).join("")}<p id="missing" role="alert"></p><div class="row"><button class="btn main" id="savemock">${L("Shrani rezultat", "Save the result")}</button><button class="btn" data-act="dropmock">${L("Zavrzi", "Throw it away")}</button></div></div></div>`;
  for (const i of $$("[data-points]", view)) i.oninput = () => { r.points[i.dataset.points] = i.value; saveS(); };
  $("#savemock").onclick = () => {
    const bad = p.qs.filter((q) => { const v = r.points[q]; return v === undefined || v === "" || !(+v >= 0 && +v <= max(q)); });
    if (bad.length) { $("#missing").textContent = `${L("Vpiši točke za naloge", "Enter valid points for no.")} ${bad.map((q) => Q[q].n).join(", ")}.`; return; }
    let score = 0; for (const q of p.qs) { const v = +r.points[q]; score += v; setMark(q, v >= max(q) * .9 ? "ok" : v > 0 ? "part" : "no"); }
    S.mocks.push({ paper: id, date: today(), minutes: Math.round((r.end - r.start) / 6e4), score, max: total }); S.running = null; saveS();
    const pct = score / total * 100, advice = p.subject !== "mat" ? L("Naloge, kjer so šle točke, se vrnejo jutri.", "The questions you lost points on come back tomorrow.") : pct < 40 ? L("Izpusti naslednji poskusni izpit. Najprej ponovi koraka 13 in 14, nato najšibkejšega od korakov 1–3.", "Skip the next mock. Repeat steps 13 and 14 first, then your weakest of steps 1–3.") : pct <= 60 ? L("Ponovi vse naloge z izgubljenimi točkami, nato piši naslednji izpit.", "Redo every question you lost points on, then take the next mock.") : L("Dobro gre. Zdaj vadi hitrost.", "Keep going and work on speed.");
    view.innerHTML = `<p class="score num">${score} <span class="soft" style="font-size:.45em">${L("od", "of")} ${total}</span></p><p style="margin:16px 0 24px;max-width:40rem">${advice}</p><a class="btn main" href="#/napake">${L("Zapiši, kaj je šlo narobe", "Write down what went wrong")}</a>`; scrollTo(0, 0);
  };
}
function lost() { top_([[L("Ni strani", "Nothing here"), ""]]); view.innerHTML = head(L("Te strani ni", "There is nothing here"), L("Povezava je morda stara. Izberi stran v meniju.", "The link may be old. Pick a page in the menu.")); }

/* ---------- search ---------- */
const fold = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
async function find() {
  const d = $("#find"); if (d.open) return;
  document.body.classList.remove("open");
  d.innerHTML = `<label>${icon("find")}<input type="search" placeholder="${L("Išči po vseh lekcijah", "Search all lessons")}" aria-label="${L("Išči", "Search")}" autocomplete="off" spellcheck="false"></label><div id="hits"><p>${L("Na primer: Stokes, residuum, dBm, preklop.", "For example: Stokes, residue, dBm, switch.")}</p></div>`;
  d.showModal(); const input = $("input", d), box = $("#hits"); let at = 0;
  const name = (id) => (BY[id] ? `${BY[id].subject.name}, ${BY[id].intro ? L("uvod", "introduction") : step(id).label || step(id).name}` : id === "vodic" ? L("Kako se učiti", "How to study") : `${SUB[id.split("/")[0]].name}, ${L("načrt", "plan")}`);
  const pick = (n) => { const a = $$("a", box); if (!a.length) return; at = (n + a.length) % a.length; a.forEach((x, i) => x.setAttribute("aria-selected", i === at)); a[at].scrollIntoView({ block: "nearest" }); };
  const run = () => {
    const words = fold(input.value).split(/\s+/).filter((w) => w.length > 1); if (!words.length || !INDEX[lang]) return;
    const hits = [];
    for (const r of INDEX[lang]) { r.t ??= fold(r[2]); r.b ??= fold(r[3]); let score = 0; for (const w of words) { const a = r.t.indexOf(w), b = r.b.indexOf(w); if (a < 0 && b < 0) { score = -1; break; } score += a === 0 ? 12 : a > 0 ? 8 : 1; } if (score > 0) hits.push([score, r]); }
    hits.sort((a, b) => b[0] - a[0]);
    box.innerHTML = hits.length ? `<ul>${hits.slice(0, 30).map(([, r]) => { const i = Math.max(0, r.b.indexOf(words[0]) - 40), cut = r[3].slice(i, i + 130); const same = fold(r[3]).length === r[3].length; const k = same ? fold(cut).indexOf(words[0]) : -1; return `<li><a href="#/${r[0]}/${r[1]}"><b>${esc(r[2])}</b><small>${esc(name(r[0]).replace(/<[^>]+>/g, ""))}</small><small>${k < 0 ? esc(cut) : `${esc(cut.slice(0, k))}<mark>${esc(cut.slice(k, k + words[0].length))}</mark>${esc(cut.slice(k + words[0].length))}`}</small></a></li>`; }).join("")}</ul>` : `<p>${L("Ni zadetkov. Poskusi s krajšo besedo.", "No results. Try a shorter word.")}</p>`;
    pick(0); $("ul", box)?.scrollTo(0, 0);
  };
  input.oninput = run;
  d.onkeydown = (e) => { if (e.key === "ArrowDown") { e.preventDefault(); pick(at + 1); } else if (e.key === "ArrowUp") { e.preventDefault(); pick(at - 1); } else if (e.key === "Enter") { e.preventDefault(); $$("a", box)[at]?.click(); } };
  d.onclick = (e) => { if (e.target === d || e.target.closest("a")) d.close(); };
  try { await script(`html/data/${lang}-search.js`); run(); } catch { box.innerHTML = `<p>${L("Iskanje se ni naložilo.", "Search did not load.")}</p>`; }
}

/* ---------- buttons ---------- */
const view = $("#view");
const ACT = {
  find, menu() { document.body.classList.toggle("open"); },
  lang() { lang = lang === "sl" ? "en" : "sl"; store("faks-lang", lang); document.documentElement.lang = lang; render(true); },
  theme() { const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches, to = dark ? "light" : "dark"; document.documentElement.dataset.theme = to; store("faks-theme", to); if ($("pre.mermaid")) render(true); },
  block(b) { const { day, i } = b.dataset, on = b.getAttribute("aria-pressed") !== "true"; setDone(blockId(day, i), on); pageToday(); const n = $(`.node[data-i="${i}"]`); if (on) n?.classList.add("pop"); n?.focus({ preventScroll: true }); },
  lesson(b) { const id = b.dataset.id, on = !isDone(id); setDone(id, on); pageSubject(BY[id].subject); const n = $(`[data-id="${id}"]`); if (on) n.classList.add("pop"); n.focus({ preventScroll: true }); },
  finish(b) { const id = b.dataset.id, on = !isDone(id), y = scrollY; setDone(id, on); pageText(id).then(() => { scrollTo(0, y); $(".end .btn.main")?.focus({ preventScroll: true }); }); if (on) toast(L(`Končano. ${doneIn(BY[id].subject)} od ${BY[id].subject.steps.length} lekcij.`, `Done. ${doneIn(BY[id].subject)} of ${BY[id].subject.steps.length} lessons.`)); },
  review() { session(L("Ponavljanje", "Repeat"), "#/napake", dueNow(), 0, true); location.hash = "#/vaja"; },
  startmock(b) { S.running = { paper: b.dataset.id, start: Date.now(), end: 0, points: {} }; saveS(); render(); },
  endmock() { if (confirm(L("Končam izpit in pokažem rešitve?", "Finish the exam and show the solutions?"))) { S.running.end = Date.now(); saveS(); render(); scrollTo(0, 0); } },
  dropmock() { if (confirm(L("Ustavim ta poskusni izpit? Čas in točke se izgubijo.", "Stop this mock exam? Its time and points are lost."))) { S.running = null; saveS(); location.hash = "#/izpiti"; } },
};
document.addEventListener("click", (e) => { const b = e.target.closest("[data-act]"); if (b) ACT[b.dataset.act](b); if (e.target.closest("a")) { clicked = true; document.body.classList.remove("open"); if (e.target.closest("a").hash === location.hash && here.anchor) jump(here.anchor); } if (e.target.id === "shade") document.body.classList.remove("open"); });
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); find(); return; }
  if (e.key === "Escape") document.body.classList.remove("open");
  if (e.ctrlKey || e.metaKey || e.altKey || /^(TEXTAREA|INPUT)$/.test(e.target.tagName) || $("#find").open) return;
  if (e.key === "/") { e.preventDefault(); find(); return; }
  keys?.(e);
});

/* ---------- addresses: #/mat/1-3/heading ---------- */
let here = { page: "" }, timer = null, keys = null, clicked = false, back = false;
const places = {};
function route() {
  const [a = "", b = "", ...c] = decodeURIComponent(location.hash).replace(/^#\/?/, "").split("/"), s = SUB[a];
  if (s && /^\d+-\d+$/.test(b)) return { page: `${a}/${b}`, subject: a, text: true, anchor: c[0] || "" };
  if (s && b === "nacrt") return { page: `${a}/nacrt`, subject: a, text: true, anchor: c[0] || "" };
  if (a === "vodic") return { page: a, text: true, anchor: b };
  return { page: a, arg: b, more: c[0] || "", subject: s ? a : "" };
}
function render(same) {
  const r = route(), old = here;
  if (!same && r.text && old.page === r.page && $(".text") && r.anchor) { here = r; jump(r.anchor); return; }
  AI.home(); clearInterval(timer); timer = keys = spy = null; here = r; side(); document.body.classList.remove("chat"); document.body.classList.toggle("focus", r.page === "r" && !!TOPICS_[r.arg]);
  const y = scrollY, { page, arg } = r;
  let wait;
  if (r.text) wait = r.page === "vodic" || BY[r.page] || r.page.endsWith("nacrt") ? pageText(page, same ? "" : r.anchor) : lost();
  else if (page === "r") pageTask(arg, r.more); else if (page === "") pageToday(); else if (page === "koledar") pageCalendar();
  else if (r.subject) arg === "naloge" ? pageProblems(SUB[page]) : arg ? lost() : pageSubject(SUB[page]);
  else if (page === "teme") pageTopics(); else if (page === "tema") pageTopic(arg); else if (page === "izpiti") pagePapers(); else if (page === "izpit") pagePaper(arg);
  else if (page === "napake") pageMistakes(); else if (page === "poskus") pageMock(arg);
  else if (page === "naloga") { if (!Q[arg]) lost(); else { const t = topicFor(arg); session(t ? topicName(t) : L("Naloge", "Problems"), t ? `#/tema/${t.id}` : "#/teme", [arg]); pageDo(); } }
  else if (page === "vaja") { if (arg) { const t = topicOf(arg), p = paperOf(arg); if (!t && !p) return lost(); session(t ? topicName(t) : p.title, t ? `#/tema/${arg}` : `#/izpit/${arg}`, (t || p).qs, +r.more || 0); history.replaceState(null, "", "#/vaja"); } pageDo(); }
  else lost();
  Promise.resolve(wait).then(() => { if (same) scrollTo(0, y); else if (back) scrollTo(0, places[location.hash] || 0); else if (!r.anchor && page !== "koledar") scrollTo(0, 0); back = false; dispatchEvent(new Event("scroll")); AI.place(); });
}

addEventListener("scroll", () => { places[location.hash] = scrollY; }, { passive: true });
addEventListener("hashchange", () => { back = !clicked && location.hash in places; clicked = false; render(); if (!here.anchor && here.page !== "r") view.focus({ preventScroll: true }); });
history.scrollRestoration = "manual";
function begin() {
  document.documentElement.lang = lang; render(); sync();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") sync(); else if (sending) sync(); });
  let d = today(); setInterval(() => { if (today() !== d) { d = today(); if (here.page === "") render(true); } }, 60000);
}
