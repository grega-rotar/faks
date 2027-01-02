"use strict";
/* A topic as a workspace: a real problem, steps you write yourself, a live figure and a tutor. Content: naloge/, built by tools/pages.py. */
let TOPICS_ = {};
const key = (id, n) => `n/${id}/${n}`;
const taskDone = (id, n) => isDone(key(id, n));
const topicDone = (id) => TOPICS_[id].tasks.every((_, n) => taskDone(id, n));
const topicOn = (page) => Object.values(TOPICS_).find((t) => t.page === page);
/* the gentle start of a topic (n/<topic>/start) is optional: it never counts for topicDone, and nobody who is already in the problems is sent back to it */
const begun = (id) => TOPICS_[id].tasks.some((_, n) => taskDone(id, n) || saved(id, n).v.length);
const startWaits = (id) => !!TOPICS_[id].start && !taskDone(id, "start") && !begun(id);
const taskItems = (id) => [...(TOPICS_[id].start ? [{ href: `#/r/${id}/start`, title: L("Za začetek", "First steps"), done: taskDone(id, "start"), going: saved(id, "start").v.length > 0, start: true, optional: begun(id) }] : []),
  ...TOPICS_[id].tasks.map((t, n) => ({ href: `#/r/${id}/${n + 1}`, title: t.name, done: taskDone(id, n), going: saved(id, n).v.length > 0 }))];
const upNext = (items) => items.find((x) => !x.done && !x.optional);
function saved(id, n) { try { const x = JSON.parse(P.at[key(id, n)]); if (Array.isArray(x.v)) return { v: x.v.slice(0, 40), t: +x.t || 0 }; } catch {} return { v: [], t: 0 }; }
const tex = (s, block) => `<${block ? "div" : "span"} class="tex">${esc(s)}</${block ? "div" : "span"}>`;
const draw = (el) => { for (const x of $$(".tex", el)) if (!$(".katex", x)) { const block = x.tagName === "DIV"; katex.render((x.closest(".opt") ? "\\displaystyle " : "") + x.textContent, x, { displayMode: block, throwOnError: false, strict: false, trust: (c) => c.command === "\\htmlClass" }); } };
/* a line of maths too long for the screen gets smaller, then it can be dragged, with your part in view */
const shrinkTo = (el) => { for (const x of $$("div.tex", el)) { x.style.fontSize = ""; const full = parseFloat(getComputedStyle(x).fontSize); let size = full; for (let i = 0; i < 3 && x.clientWidth && x.scrollWidth > x.clientWidth && size > full * 0.68; i++) { size = Math.max(full * 0.68, size * (x.clientWidth / x.scrollWidth) * 0.98); x.style.fontSize = `${size}px`; } if (size < full) { const slot = $(".slot", x); if (slot && x.scrollWidth > x.clientWidth) { const a = slot.getBoundingClientRect(), b = x.getBoundingClientRect(); x.scrollLeft += Math.max(0, a.right - b.right + 16); } } } };
document.fonts.addEventListener?.("loadingdone", () => { if (here.page === "r") shrinkTo(view); }); // formula fonts arrive when first used, and change the widths
const calmly = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* lessons as circles on a line: [{ href, title, done }] */
function trail(items, link, at = -1) {
  const now = upNext(items), from = items[0]?.start ? 0 : 1;
  return `<ol class="trail" style="--n:${items.length}">${items.map((x, i) => `<li class="${x.done ? "done" : (at < 0 ? x === now : i === at) ? "now" : ""}">${link ? `<a href="${x.href}"${i === at ? ' aria-current="page"' : ""}>` : "<span>"}<i>${x.done ? icon("check") : x.start ? icon("play") : i + from}</i><b>${x.title}</b>${link ? "</a>" : "</span>"}</li>`).join("")}</ol>`;
}

const W = { id: "", n: 0, t: null, v: [], miss: 0, final: false, draft: "" };
function pageTask(id, n) {
  const topic = TOPICS_[id];
  if (!topic) return lost();
  const start = !!topic.start && (n === "start" || (!+n && startWaits(id)));
  n = start ? "start" : Math.min(topic.tasks.length, Math.max(1, +n || topic.tasks.findIndex((_, i) => !taskDone(id, i)) + 1 || 1)) - 1;
  const t = start ? topic.start : topic.tasks[n], drafts = json("faks-draft"), again = W.id === id && W.n === n && !!$(".work");
  Object.assign(W, { id, n, t, topic, v: saved(id, n).v, miss: 0, final: false, draft: drafts?.k === key(id, n) ? drafts.text : "", fig: null });
  document.title = `${topic.title} · Faks`;
  const s = id.split("-")[0];
  view.innerHTML = `<div class="work"><header class="strip"><button class="x" data-act="leave" aria-label="${L("Nazaj", "Back")}">${icon("left")}</button><div><small>${SUB[s]?.name || ""}</small><b>${topic.title}</b></div>
      <nav class="dots" aria-label="${L("Naloge", "Problems")}">${topic.start ? `<a href="#/r/${id}/start" class="${taskDone(id, "start") ? "done" : ""}" ${start ? 'aria-current="page"' : ""} title="${L("Za začetek", "First steps")}" aria-label="${L("Za začetek", "First steps")}">${icon(taskDone(id, "start") ? "check" : "play")}</a>` : ""}${topic.tasks.map((x, i) => `<a href="#/r/${id}/${i + 1}" class="${taskDone(id, i) ? "done" : ""}" ${i === n ? 'aria-current="page"' : ""} title="${esc(x.name)}" aria-label="${L("Naloga", "Problem")} ${i + 1}: ${esc(x.name)}">${taskDone(id, i) ? icon("check") : i + 1}</a>`).join("")}</nav></header>
    <div class="cols"><section class="book">
      ${start ? `<div class="task"><p class="src">${many(t.steps.length, ["kratek korak", "kratka koraka", "kratki koraki", "kratkih korakov"], ["short step", "short steps"])} ${L("do prve naloge", "to the first problem")}</p><h1>${L("Za začetek", "First steps")}</h1><div class="ask">${t.about}</div>${taskDone(id, "start") ? "" : `<p class="aside"><button type="button" data-act="skipstart">${L("To že znam, naprej na nalogo", "I know this, go to the problem")}</button></p>`}</div>` : `<div class="task"><p class="src">${t.source}${t.pts ? ` · ${many(t.pts, ["točka", "točki", "točke", "točk"], ["point", "points"])}` : ""}</p><h1>${t.name}</h1><div class="ask">${t.ask}${t.plain ? `<p class="plain"><b>${L("Kaj sploh hočejo?", "What do they want?")}</b> ${t.plain}</p>` : ""}</div><details class="idea-box" ${W.v.length ? "" : "open"}><summary>${icon("spark")}${L("Zamisel", "The idea")}</summary><p class="idea">${t.idea}</p></details>${topic.start && saved(id, "start").v.length < topic.start.steps.length && !over() ? `<p class="aside"><a href="#/r/${id}/start">${L("Prehitro? Začni s kratkim uvodom", "Too fast? Take the short introduction first")}</a></p>` : ""}</div>`}
      ${t.figure ? `<div class="figbox small-only"></div>` : ""}
      <ol class="lines"></ol><div class="dock"></div>${t.written ? `<section class="written" hidden></section>` : ""}${topic.page && BY[topic.page] ? `<p class="more"><a href="#/${topic.page}">${L("Daljša razlaga teme", "The longer explanation")}</a></p>` : ""}</section>
    <aside class="desk">${t.figure ? `<div class="figbox wide-only"></div>` : ""}</aside></div></div>`;
  draw(view); shrinkTo($(".ask")); for (const b of $$(".figbox")) figure(t.figure, b);
  keys = (e) => { if (e.key === "Escape") { if (document.body.classList.contains("chat")) ACT.chat(); else if (!$(".ex")) ACT.leave(); } };
  lines();
  if (W.v.length && !over() && !again) requestAnimationFrame(() => { const li = $(".lines > .now"); if (li) into(li, true); }); // you come back to the step where you stopped
}
const over = () => W.v.length >= W.t.steps.length;
function keepWork() {
  P.at[key(W.id, W.n)] = JSON.stringify({ t: Date.now(), v: W.v });
  if (over() && !taskDone(W.id, W.n)) { P.done[key(W.id, W.n)] = [1, Date.now()]; if (W.n !== "start" && topicDone(W.id) && W.topic.page) P.done[W.topic.page] = [1, Date.now()]; }
  store("faks-draft", null); W.draft = ""; save();
}
/* another device went further in the same problem */
W.refresh = () => { const s = saved(W.id, W.n); if (here.page === "r" && JSON.stringify(s.v) !== JSON.stringify(W.v) && !$(".dock input")?.value) { W.v = s.v; lines(); } };
/* it went further while something was being written here: its steps win, an answer here must not overwrite them */
function behind() {
  const s = saved(W.id, W.n); if (s.v.length <= W.v.length) return false;
  W.v = s.v; W.final = false; W.draft = ""; store("faks-draft", null); lines(); toast(L("Ta korak je že rešen na drugi napravi.", "This step is already solved on your other device.")); return true;
}

const filled = (s, mine, cls) => s.line.replace("@", () => `\\htmlClass{${cls}}{${mine}}`);
const pretty = (text) => { try { return MATHS.tex(text, true); } catch { return `\\text{${String(text).replace(/[\\{}$&#^_%~]/g, " ")}}`; } };
/* the slow explanation of a step, closed until you ask for it */
const slowly = (s) => (s.more ? `<details class="full"><summary>${icon("hintmark")}${L("Razloži počasi", "Explain it slowly")}</summary><div>${s.more}</div></details>` : "");
document.addEventListener("toggle", (e) => { const d = e.target; if (d.open && d.matches?.(".full")) { shrinkTo(d); into(d); } }, true); // formulas have no width while it is closed
/* on a narrow screen the figure is far above the steps: the step you are at has a button that opens it, and says when the last answer added something */
const adds = (at) => (W.t.figure?.items || []).some((x) => x.after === at);
const peek = (at) => (at && W.t.figure ? `<button class="peek" type="button" data-act="look">${icon("full")}${adds(at) ? L("Novo na sliki", "New in the figure") : L("Poglej sliko", "See the figure")}</button>` : "");
ACT.look = (b) => { $(".book .figbox [data-z=full]")?.click(); $(".figfull")?.addEventListener("close", () => b.focus({ preventScroll: true })); };
function solvedStep(s, mine, i) {
  const shown = mine === "?";
  const body = s.pick ? `<p class="chosen">${icon("check")}<span>${s.pick.find((o) => o.ok).a}</span></p>` : s.answer === undefined ? (s.line ? tex(s.line, true) : "") : tex(filled(s, pretty(shown || mine === "=" ? s.answer : mine), shown ? "given" : "mine"), true);
  return `<li class="done" data-i="${i}"><button class="mark" type="button" data-act="fold" aria-expanded="false" aria-label="${L("Pokaži razlago koraka", "Show what this step says")} ${i + 1}">${shown ? icon("eye") : icon("check")}</button><div><p class="told-say">${s.say}</p>${body}${s.why ? `<p class="why">${s.why}</p>` : ""}${i + 1 === W.t.steps.length && adds(i + 1) ? peek(i + 1) : ""}${slowly(s)}</div></li>`;
}
function lines(fresh) {
  const t = W.t, ol = $(".lines"), at = W.v.length, skipped = W.v[0] === "=";
  ol.innerHTML = t.steps.slice(0, at).map((s, i) => solvedStep(s, W.v[i], i)).join("");
  ol.classList.toggle("folded", skipped && !W.open);
  $$("li", ol).at(-1)?.classList.add("open", ...(fresh ? ["new"] : [])); // the last one stays open
  for (const f of $$(".figbox")) f.show?.(at);
  W.miss = 0; if ($(".written")) { $(".written").hidden = true; $(".written").innerHTML = ""; }
  if (over()) { draw(ol); shrinkTo(ol); return finish(fresh); }
  const s = t.steps[at], li = document.createElement("li"); li.className = `now${fresh ? " come" : ""}`;
  li.innerHTML = `<i class="mark">${at + 1}</i><div><p class="lead">${s.say}</p>${s.pick ? `<div class="options">${s.pick.map((o, i) => `<button class="opt" type="button" data-i="${i}">${o.a}</button>`).join("")}</div>` : `<div class="live"></div>`}${peek(at)}${slowly(s)}</div>`;
  ol.append(li); draw(ol); shrinkTo(ol);
  dock(s, li); W.look = W.ready = null; if (!at && !fresh) ahead(li);
  if (fresh) requestAnimationFrame(() => into(li));
}
/* until the first question and its slow explanation are on the screen there is no answer row, only a button that leads to it.
   Measured only after AI.place, which adds a line above them */
function ahead(li) {
  const box = $(".dock"), tall = box.offsetHeight, go = document.createElement("button");
  go.className = "btn main wide begin"; go.type = "button"; go.innerHTML = `${L("Začni", "Start")}${icon("right")}`; box.classList.add("ahead"); box.append(go);
  const ready = W.ready = () => { W.look = W.ready = null; go.remove(); box.classList.remove("ahead"); if (matchMedia("(pointer: fine)").matches) $("input", box)?.focus({ preventScroll: true }); };
  W.look = () => { if (AI.placed && ($(".full summary", li) || $(".live", li) || $(".lead", li)).getBoundingClientRect().bottom < innerHeight - tall) ready(); };
  go.onclick = () => { ready(); into(li); };
}
for (const kind of ["scroll", "resize"]) addEventListener(kind, () => W.look?.(), { passive: true });
const into = (el, now) => { const r = el.getBoundingClientRect(), d = $(".dock")?.getBoundingClientRect(), top = 76, bottom = (d ? d.top : innerHeight) - 16; if (r.bottom > bottom || r.top < top) scrollBy({ top: r.height > bottom - top ? r.top - top : r.bottom - bottom + Math.min(40, (bottom - top - r.height) / 2), behavior: now || calmly() ? "auto" : "smooth" }); };

const KEYS = { sqrt: ["√", "sqrt()", -1], sin: ["sin", "sin()", -1], cos: ["cos", "cos()", -1], tan: ["tan", "tan()", -1], ln: ["ln", "ln()", -1], arctan: ["arctan", "arctan()", -1], abs: ["|x|", "abs()", -1], "^": ["xⁿ", "^", 0], pi: ["π", "π", 0], e: ["e", "e", 0], i: ["i", "i", 0], phi: ["φ", "φ", 0], theta: ["ϑ", "ϑ", 0], "/": ["a/b", "/", 0], "(": ["( )", "()", -1], ",": [",", ", ", 0], "=": ["=", "=", 0], "-": ["−", "-", 0], _: ["x₁", "_", 0], alpha: ["α", "α", 0], rho: ["ρ", "ρ", 0], omega: ["ω", "ω", 0], mu: ["μ", "μ", 0], exp: ["eˣ", "e^()", -1] };
function dock(s, li) {
  const box = $(".dock"), typed = s.answer !== undefined || W.final, goal = W.final ? W.t.final : s, vector = typed && /,/.test(goal.answer);
  const row = ["/", "^", "(", "-", ...(vector ? [","] : []), ...(/=/.test(goal.answer || "") ? ["="] : []), ...(W.topic.keys || []).filter((k) => !["^", "/"].includes(k))];
  box.className = "dock"; box.onsubmit = null;
  box.innerHTML = `<div class="note" role="status"></div>${typed ? `<form autocomplete="off"><div class="keys">${row.filter((k) => KEYS[k]).map((k) => `<button type="button" data-k="${k}">${KEYS[k][0]}</button>`).join("")}</div>
      <div class="in"><input inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${L("Tvoj odgovor", "Your answer")}" placeholder="${vector ? `(${["a", "b", "c", "d", "e"].slice(0, goal.answer.split(",").length).join(", ")})` : L("Napiši, kaj manjka", "Write what is missing")}"><button class="btn main">${L("Preveri", "Check")}</button></div></form>` : s.pick ? "" : `<button class="btn main wide" data-go>${L("Naprej", "Continue")}</button>`}
    <div class="helps">${W.final ? `<button type="button" data-h="steps">${L("Raje po korakih", "Step by step instead")}</button>` : `${s.hint || s.pick ? `<button type="button" data-h="hint">${L("Namig", "Hint")}</button>` : ""}${s.answer !== undefined || s.pick ? `<button type="button" data-h="show">${L("Pokaži korak", "Show the step")}</button>` : ""}${W.t.final && !W.v.length ? `<button type="button" data-h="final">${L("Vem rezultat", "I know the result")}</button>` : ""}`}<button type="button" data-h="ask" class="ai" ${AI.on ? "" : "hidden"}>${icon("spark")}${L("Vprašaj", "Ask")}</button></div>`;
  const note = (kind, text) => { W.ready?.(); const n = $(".note", box); n.className = `note ${kind}`; n.innerHTML = text; draw(n); requestAnimationFrame(() => into(li)); };
  const live = $(".live", li), input = $("input", box);
  const next = (mine) => { if (behind()) return; W.v.push(mine); keepWork(); lines(true); };
  const preview = () => {
    if (!live) return; const text = input?.value.trim(); let inner = "{\\,\\phantom{xxx}\\,}", cls = "slot"; // in braces, or the "=" before it loses its space
    if (text) try { inner = MATHS.tex(text, !vector); } catch { inner = `\\text{${text.replace(/[\\{}$&#^_%~]/g, " ")}}`; cls = "slot rough"; }
    live.innerHTML = goal.line ? tex(goal.answer === undefined ? goal.line : filled(goal, inner, cls), true) : ""; draw(live); shrinkTo(live);
  };
  if (live) preview();
  if (input) {
    input.value = W.draft; if (W.draft) preview();
    input.oninput = () => { preview(); $(".note", box).className = "note"; store("faks-draft", input.value ? JSON.stringify({ k: key(W.id, W.n), text: input.value }) : null); if (!input.value) W.refresh(); };
    for (const b of $$(".keys button", box)) { b.onpointerdown = (e) => e.preventDefault(); b.onclick = () => { const [, text, back] = KEYS[b.dataset.k], a = input.selectionStart, z = input.selectionEnd, in_ = input.value.slice(a, z), put = back ? text.slice(0, back) + in_ + text.slice(back) : text; input.setRangeText(put, a, z, "end"); if (back && !in_) input.setSelectionRange(input.selectionStart + back, input.selectionStart + back); input.focus(); input.oninput(); }; }
    if (matchMedia("(pointer: fine)").matches) input.focus({ preventScroll: true });
    $("form", box).onsubmit = (e) => {
      e.preventDefault(); const text = input.value.trim(); if (!text) return input.focus();
      let ok; const o = { scale: goal.scale, set: goal.set };
      try { MATHS.parse(text, !vector); ok = [goal.answer, ...(goal.also || [])].some((a) => MATHS.same(text, a, o)); } catch (err) { return note("tip", `${esc(err.message)} ${L("Poglej, kako se izpiše zgoraj.", "See how it is drawn above.")}`); }
      if (ok) { if (W.final) { if (behind()) return; W.final = false; W.v = W.t.steps.map(() => "="); keepWork(); return lines(true); } return next(text); }
      W.miss++; W.last = text; box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
      const near = Object.entries(goal.wrong || {}).find(([k]) => { try { return MATHS.same(text, k, o); } catch { return false; } });
      const unlike = vector && !/,/.test(text) ? L("Tu rabiš več števil, ločenih z vejico: (a, b, c).", "You need several numbers here, separated by commas: (a, b, c).") : /=/.test(goal.answer) && !/=/.test(text) ? L("Zapiši celo enačbo, z znakom =.", "Write the whole equation, with =.") : "";
      note("bad", `<b>${L("Še ne.", "Not yet.")}</b> ${near ? near[1] : unlike || (W.miss > 1 && goal.hint ? goal.hint : L("Poglej še enkrat ali vzemi namig.", "Look again or take a hint."))}${AI.on ? ` <button type="button" class="why-not" data-h="why">${L("Zakaj ni prav?", "Why is it wrong?")}</button>` : ""}`);
      input.select();
    };
  }
  for (const b of $$(".opt", li)) b.onclick = () => { const o = s.pick[+b.dataset.i]; if (o.ok) { b.classList.add("right"); next(String(b.dataset.i)); } else { b.classList.add("wrong"); b.disabled = true; W.last = b.textContent; note("bad", `<b>${L("Ne še.", "Not yet.")}</b> ${o.why}`); } };
  $("[data-go]", box)?.addEventListener("click", () => next("-"));
  box.onclick = (e) => {
    const h = e.target.closest("[data-h]")?.dataset.h; if (!h) return;
    if (h === "hint") note("tip", s.hint || L("Izloči tisto, kar zagotovo ne drži.", "Rule out what can't be true.")); else if (h === "show") next(s.pick ? String(s.pick.findIndex((o) => o.ok)) : "?");
    else if (h === "final" || h === "steps") { W.final = h === "final"; if (W.final) { $(".lead", li).textContent = L("Reši na papir in vpiši samo rezultat.", "Solve it on paper and write only the result."); $(".full", li)?.remove(); dock(s, li); } else lines(); }
    else if (h === "ask") ACT.chat(true); else if (h === "why") { ACT.chat(true); ask(L(`Zakaj ${W.last} ni prav?`, `Why is ${W.last} not right?`)); }
  };
}
function finish(fresh) {
  const start = W.n === "start", items = taskItems(W.id).filter((x) => !x.start), next = items.findIndex((x) => !x.done), box = $(".dock"), shown = W.v.filter((x) => x === "?").length, skipped = W.v[0] === "=";
  box.className = "dock end";
  box.innerHTML = `<div class="won">${icon("check")}<div><b>${start ? L("Začetek je za tabo", "You are ready") : next < 0 ? L("Tema je opravljena", "Topic done") : L("Naloga je rešena", "Problem solved")}</b><p>${start ? L("Zdaj poznaš vse, kar rabiš za prvo nalogo.", "You now know everything the first problem needs.") : skipped ? L("Rezultat je pravi, brez pomoči.", "Right result, no help.") : shown ? L(`Pokazanih korakov: ${shown}. Čez nekaj dni jo reši še enkrat.`, `Steps shown: ${shown}. Solve it again in a few days.`) : L("Vsi koraki so tvoji.", "Every step is yours.")}</p></div></div>
    <div class="row">${next >= 0 ? `<a class="btn main" href="${items[next].href}">${L("Naprej", "Next")}: ${items[next].title}${icon("right")}</a>` : `<button class="btn main" data-act="leave">${L("Končaj", "Finish")}</button>`}${skipped && !W.open ? `<button class="btn" data-h="open">${L("Poglej postopek", "See the steps")}</button>` : ""}<button class="btn" data-h="again">${L("Še enkrat", "Again")}</button>${AI.on ? `<button class="btn ai" data-h="ask">${icon("spark")}${L("Vprašaj", "Ask")}</button>` : ""}</div>`;
  box.onclick = (e) => { const h = e.target.closest("[data-h]")?.dataset.h; if (h === "again") { W.v = []; W.open = false; P.at[key(W.id, W.n)] = JSON.stringify({ t: Date.now(), v: [] }); save(); lines(); scrollTo(0, 0); } else if (h === "open") { W.open = true; lines(); } else if (h === "ask") ACT.chat(true); };
  $(".aside")?.remove(); const dot = $(".dots a[aria-current]"); if (dot) { dot.classList.add("done"); dot.innerHTML = icon("check"); }
  const paper = $(".written"); // only now, never before the last step
  if (paper) { paper.hidden = false; paper.innerHTML = `<h2>${L("Tako to zapišeš na izpitu", "How to write it in the exam")}</h2><div>${W.t.written}</div>`; draw(paper); shrinkTo(paper); }
  if (fresh && paper) requestAnimationFrame(() => scrollTo({ top: scrollY + box.getBoundingClientRect().top - 88, behavior: calmly() ? "auto" : "smooth" }));
  else if (fresh) requestAnimationFrame(() => scrollTo({ top: document.body.scrollHeight, behavior: calmly() ? "auto" : "smooth" }));
}
ACT.fold = (b) => { const li = b.closest("li"), on = li.classList.toggle("open"); b.setAttribute("aria-expanded", on); };
ACT.leave = () => { clicked = true; document.body.classList.remove("chat"); location.hash = META.days[today()]?.some((b) => b.topics.includes(W.id)) ? "#/" : `#/${W.id.split("-")[0]}`; };

ACT.skipstart = () => { P.done[key(W.id, "start")] = [1, Date.now()]; save(); clicked = true; location.hash = (taskItems(W.id).find((x) => !x.start && !x.done) || { href: `#/r/${W.id}/1` }).href; };

const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html || ""; for (const x of $$(".tex", d)) x.textContent = `$${x.textContent}$`; return d.textContent; };
/* what the tutor gets to know about the problem */
function taskContext() {
  const t = W.t, at = W.v.length, s = t.steps[at], answerOf = (x) => x.pick ? plain(x.pick.find((o) => o.ok).a) : x.answer ?? "";
  return [W.n === "start" ? `Tema: ${W.topic.title}. Uvod pred prvo nalogo: ${plain(t.about)}` : `Tema: ${W.topic.title}. Naloga: ${plain(t.ask)}`, t.idea ? `Zamisel: ${plain(t.idea)}` : "",
    `Vsi koraki s pravimi odgovori (študent vidi samo opravljene):\n${t.steps.map((x, i) => `${i + 1}. ${plain(x.say)} ${x.line || ""} → ${answerOf(x)}`).join("\n")}`,
    at ? `Opravljeni koraki, kot jih je študent vpisal: ${W.v.map((v, i) => `${i + 1}: ${v === "?" ? "pokazan" : v === "=" ? "preskočen" : t.steps[i].pick ? "izbran prav" : v}`).join("; ")}` : "",
    s ? `Zdaj je pri koraku ${at + 1}: ${plain(s.say)}` : "Naloga je rešena.", $(".dock input")?.value && !over() ? `V polju ima zdaj: ${$(".dock input").value}` : ""].filter(Boolean).join("\n\n");
}

/* ---------- the figure: flat or in space. Turn, zoom, move, let the slider run, open it over the whole screen ---------- */
const nameOf = (s) => String(s).replace(/\$|\\vec|\\dot|\\mathrm|\\,|[{}\\]/g, "").replace(/_(\d)/g, (_, d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
function figure(f, el) {
  const b = f.box, space = b.length === 6, mid = (i) => (b[2 * i] + b[2 * i + 1]) / 2, half = (i) => (b[2 * i + 1] - b[2 * i]) / 2, one = MATHS.at, slide = f.slide;
  const yaw0 = Number.isFinite(f.turn) ? f.turn : -0.95; let yaw = yaw0, pitch = 0.42, zoom = 1, move = [0, 0], big = null, due = 0, turning = 0, done = 0, s = slide ? one(String(slide.start ?? slide.from))({})[0] : 0;
  const flat = (p) => space ? [-Math.sin(yaw) * (p[0] - mid(0)) + Math.cos(yaw) * (p[1] - mid(1)), (p[2] - mid(2)) * Math.cos(pitch) - Math.sin(pitch) * (Math.cos(yaw) * (p[0] - mid(0)) + Math.sin(yaw) * (p[1] - mid(1)))] : [p[0] - mid(0), p[1] - mid(1)];
  let k = 1, W_ = 480, H = 300; const zero = (i) => Math.min(b[2 * i + 1], Math.max(b[2 * i], 0)), at = (p) => { const [x, y] = flat(p); return [W_ / 2 + move[0] + zoom * k * (x - off[0]), H / 2 + move[1] - zoom * k * (y - off[1])]; };
  const line = (ps) => { let d = "", pen = false; for (const p of ps) { if (p.some((v) => !Number.isFinite(v) || Math.abs(v) > 1e4)) { pen = false; continue; } const [x, y] = at(p); d += `${pen ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; pen = true; } return d; };
  const run = (e, env, v, [from, to], n) => Array.from({ length: n + 1 }, (_, i) => e({ ...env, [v]: from + ((to - from) * i) / n }));
  const items = (f.items || []).map((x) => { const kind = ["surface", "area", "curve", "arrow", "point"].find((q) => q in x), ends = (q) => x[q]?.map((e) => one(String(e))); return { ...x, kind, f: one(String(x[kind])), from: x.at ? one(String(x.at)) : null, u: ends("u"), v: ends("v"), t: ends("t") }; });
  const rank = (x) => ({ surface: 0, area: 1, curve: { soft: 2, dash: 3, dark: 4 }[x.look] ?? 5, arrow: 6, point: 7 })[x.kind];
  items.sort((a, c) => rank(a) - rank(c));
  const seen = [], far = slide ? [slide.from, slide.to, slide.start ?? slide.from].map((e) => ({ [slide.name]: one(String(e))({})[0] })) : [{}];
  for (const x of items) for (const env of far) { const val = (es) => es.map((e) => e(env)[0]); if (x.kind === "surface") { const u = val(x.u), v = val(x.v); for (let i = 0; i <= 8; i++) seen.push(...run(x.f, { ...env, u: u[0] + ((u[1] - u[0]) * i) / 8 }, "v", v, 8)); } else if (x.t) seen.push(...run(x.f, env, "t", val(x.t), 40)); else { const p = x.f(env), o = x.from?.(env); seen.push(...(o ? [o, p.map((v, i) => v + o[i])] : [p])); } }
  const inside = seen.filter((p) => p.every(Number.isFinite)).map((p) => p.map((v, i) => Math.min(b[2 * i + 1], Math.max(b[2 * i], v)))); inside.push(space ? [0, 1, 2].map(zero) : [0, 1].map(zero));
  const spots = inside.map(flat), lo = [0, 1].map((i) => Math.min(...spots.map((q) => q[i]))), hi = [0, 1].map((i) => Math.max(...spots.map((q) => q[i])));
  const off = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2], wide = hi[0] - lo[0] || 1, high = hi[1] - lo[1] || 1;
  /* on the page the height follows the figure, over the whole screen the figure follows the screen */
  function fitTo(w, h) { W_ = w; k = Math.min((w - 84) / wide, (h ? h - 84 : 300) / high); H = h || Math.max(200, k * high + 76); pic.setAttribute("viewBox", `0 0 ${W_.toFixed(0)} ${H.toFixed(0)}`); }
  const names = f.axes || (space ? ["x", "y", "z"] : ["x", "y"]);
  const paint = () => { cancelAnimationFrame(due); due = requestAnimationFrame(now); };
  function now() {
    const seenAt = (x, y, by) => zoom === 1 || (x > -by && x < W_ + by && y > -by && y < H + by); // a name goes away together with its point
    const fine = Math.min(4, Math.max(1, zoom));
    const env = slide ? { [slide.name]: s } : {}, val = (es) => es.map((e) => e(env)[0]); let out = "", words = "";
    if (names.some(Boolean)) for (let i = 0; i < (space ? 3 : 2); i++) { const a = names.map((_, j) => zero(j)).slice(0, space ? 3 : 2), z = [...a]; a[i] = b[2 * i]; z[i] = b[2 * i + 1]; const [x, y] = at(z); out += `<path class="axis" d="${line([a, z])}"/>`; if (seenAt(x, y, 40)) words += `<text class="name" x="${Math.min(W_ - 14, Math.max(10, x + 6)).toFixed(1)}" y="${Math.min(H - 6, Math.max(14, y - 6)).toFixed(1)}">${esc(nameOf(names[i]))}</text>`; }
    for (const x of items) {
      if ((x.after || 0) > done) continue; const cls = `${x.look || ""} ${x.after === done && done ? "fresh" : ""}`;
      if (x.kind === "surface") { const u = val(x.u), v = val(x.v); let d = ""; for (let i = 0; i <= 12; i++) { d += line(run(x.f, { ...env, u: u[0] + ((u[1] - u[0]) * i) / 12 }, "v", v, Math.round(30 * fine))); d += line(run(x.f, { ...env, v: v[0] + ((v[1] - v[0]) * i) / 12 }, "u", u, Math.round(30 * fine))); } out += `<path class="net ${cls}" d="${d}"/>`; }
      else if (x.kind === "curve") out += `<path class="curve ${x.look ? cls : `main ${cls}`}" d="${line(run(x.f, env, "t", val(x.t), Math.round(160 * fine)))}"/>`;
      else if (x.kind === "area") out += `<path class="area ${cls}" d="${line(run(x.f, env, "t", val(x.t), Math.round(160 * fine)))}Z"/>`;
      else {
        const p = x.f(env), o = x.kind === "arrow" ? x.from(env) : p, tip = x.kind === "arrow" ? p.map((v, i) => v + o[i]) : p, [X, Y] = at(tip); if (![X, Y].every(Number.isFinite)) continue;
        if (x.kind === "arrow") { const [A, B] = at(o), n = Math.hypot(X - A, Y - B) || 1, ux = (X - A) / n, uy = (Y - B) / n; out += n < 3 ? "" : `<path class="arrow ${cls}" d="M${A.toFixed(1)} ${B.toFixed(1)}L${(X - 9 * ux).toFixed(1)} ${(Y - 9 * uy).toFixed(1)}"/><path class="tip ${cls}" d="M${X.toFixed(1)} ${Y.toFixed(1)}L${(X - 13 * ux - 5.5 * uy).toFixed(1)} ${(Y - 13 * uy + 5.5 * ux).toFixed(1)}L${(X - 13 * ux + 5.5 * uy).toFixed(1)} ${(Y - 13 * uy - 5.5 * ux).toFixed(1)}Z"/>`; }
        else out += `<circle class="dot ${cls}" cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="6"/>`;
        if (x.label && seenAt(X, Y, 10)) words += `<text x="${(x.side === "left" ? Math.max(30, X - 10) : Math.min(W_ - 30, X + 10)).toFixed(1)}"${x.side === "left" ? ' text-anchor="end"' : ""} y="${Math.max(16, Y - 9).toFixed(1)}">${esc(nameOf(x.label))}</text>`;
      }
    }
    pic.innerHTML = out + words; const free = zoom !== 1 || move[0] || move[1]; pic.classList.toggle("free", !!(big || free)); back.hidden = !free && yaw === yaw0 && pitch === 0.42;
  }
  const button = (name, sign, text) => `<button type="button" data-z="${name}" aria-label="${text}" title="${text}">${icon(sign)}</button>`;
  el.innerHTML = `<svg class="fig" role="img" aria-label="${L("Slika k nalogi", "Figure for the problem")}"></svg>${slide ? `<div class="drag"><button type="button" class="play" aria-label="${L("Predvajaj", "Play")}">${icon("play")}</button><label><span>${slide.label || slide.name}</span><input class="slide" type="range" step="any"></label></div>` : ""}
    <div class="figbar"><p class="cap">${f.note || ""}${space ? `${f.note ? " " : ""}${L("Povleci sliko, da jo obrneš.", "Drag the figure to turn it.")}` : ""}</p>${space ? `<div class="views">${[["top", L("Od zgoraj", "From above")], ["front", L("Od spredaj", "From the front")], ["side", L("Od strani", "From the side")]].map(([a, b]) => `<button type="button" data-z="${a}">${b}</button>`).join("")}</div>` : ""}<div class="zoomer">${button("reset", "reset", L("Začetni pogled", "First view"))}${button("out", "minus", L("Pomanjšaj", "Zoom out"))}${button("in", "plus", L("Povečaj", "Zoom in"))}${button("full", "full", L("Čez cel zaslon", "Full screen"))}</div></div>`; draw(el);
  const pic = $("svg", el), bar = $(".slide", el), play = $(".play", el), back = $("[data-z=reset]", el), full = $("[data-z=full]", el), tools = $(".figbar", el);

  /* the slider, by hand or on its own */
  let running = 0;
  const halt = () => { if (!running) return; cancelAnimationFrame(running); running = 0; play.innerHTML = icon("play"); play.setAttribute("aria-label", L("Predvajaj", "Play")); };
  if (bar) {
    bar.min = one(String(slide.from))({})[0]; bar.max = one(String(slide.to))({})[0]; bar.value = s; bar.oninput = () => { halt(); s = +bar.value; paint(); };
    play.onclick = () => {
      if (running) return halt(); const a = +bar.min, c = +bar.max, half_ = 3500; let t0 = null, at0 = ((s - a) / (c - a || 1)) * half_;
      play.innerHTML = icon("pause"); play.setAttribute("aria-label", L("Ustavi", "Stop"));
      const tick = (time) => { if (!pic.isConnected) return halt(); t0 ??= time - at0; const q = ((time - t0) / half_) % 2; s = a + (c - a) * (q < 1 ? q : 2 - q); bar.value = s; now(); running = requestAnimationFrame(tick); }; running = requestAnimationFrame(tick);
    };
  }

  /* zoom keeps the spot under the finger or pointer where it is */
  const spot = (x, y) => { const r = pic.getBoundingClientRect(), q = Math.min(r.width / W_, r.height / H) || 1; return [(x - r.left - r.width / 2) / q, (y - r.top - r.height / 2) / q, q]; };
  const keepNear = () => { const m = Math.max(1, zoom); move = [Math.max(-W_ * m / 2, Math.min(W_ * m / 2, move[0])), Math.max(-H * m / 2, Math.min(H * m / 2, move[1]))]; };
  const zoomBy = (by, [x, y] = [0, 0]) => { const z = Math.min(25, Math.max(0.4, zoom * by)), r = z / zoom; zoom = Math.abs(z - 1) < 0.02 ? 1 : z; move = [x - (x - move[0]) * r, y - (y - move[1]) * r]; if (zoom === 1 && !big) move = [0, 0]; keepNear(); paint(); };
  const glide = (to, ms = 380) => { // from the present view to another one
    cancelAnimationFrame(turning); const from = [yaw, pitch, zoom, ...move], goal = to.map((v, i) => v ?? from[i]); goal[0] = from[0] + Math.atan2(Math.sin(goal[0] - from[0]), Math.cos(goal[0] - from[0])); let t0 = null;
    const step = (time) => { t0 ??= time; const q = calmly() ? 1 : Math.min(1, (time - t0) / ms), e = 1 - (1 - q) ** 3, v = from.map((a, i) => a + (goal[i] - a) * e); yaw = v[0]; pitch = v[1]; zoom = v[2]; move = [v[3], v[4]]; if (q === 1) { yaw = to[0] ?? yaw; zoom = goal[2]; } now(); if (q < 1) turning = requestAnimationFrame(step); }; turning = requestAnimationFrame(step);
  };
  const first = () => glide([yaw0, 0.42, 1, 0, 0]), turn = (x, y) => { yaw -= x; pitch = Math.min(Math.PI / 2, Math.max(-Math.PI / 2, pitch + y)); };
  const act = { in: () => glide([null, null, Math.min(25, zoom * 1.6), ...move.map((v) => v * Math.min(25 / zoom, 1.6))], 200), out: () => glide([null, null, Math.max(0.4, zoom / 1.6), ...move.map((v) => v * Math.max(0.4 / zoom, 1 / 1.6))], 200), reset: first, top: () => glide([-Math.PI / 2, Math.PI / 2, 1, 0, 0]), front: () => glide([-Math.PI / 2, 0, 1, 0, 0]), side: () => glide([0, 0, 1, 0, 0]), full: () => (big ? big.close() : open()) };
  tools.onclick = (e) => act[e.target.closest("[data-z]")?.dataset.z]?.();

  /* one finger turns (or moves a flat figure), two fingers zoom and move, a double tap zooms in and back */
  const hands = new Map(); let speed = [0, 0, 0], tapped = 0, far_ = 0;
  if (space) pic.classList.add("turns");
  const middle = () => { const [a, c] = [...hands.values()]; return { at: spot((a[0] + c[0]) / 2, (a[1] + c[1]) / 2), d: Math.hypot(a[0] - c[0], a[1] - c[1]) || 1 }; };
  pic.onpointerdown = (e) => { if (e.pointerType === "mouse" && e.button > 1) return; cancelAnimationFrame(turning); if (hands.size > 1) return; hands.set(e.pointerId, [e.clientX, e.clientY]); far_ = hands.size > 1 ? 99 : 0; speed = [0, 0, 0]; try { pic.setPointerCapture(e.pointerId); } catch {} };
  pic.onpointermove = (e) => {
    const was = hands.get(e.pointerId); if (!was) return; const dx = e.clientX - was[0], dy = e.clientY - was[1]; far_ += Math.abs(dx) + Math.abs(dy);
    if (hands.size === 2) { const a = middle(); hands.set(e.pointerId, [e.clientX, e.clientY]); const c = middle(); move = [move[0] + c.at[0] - a.at[0], move[1] + c.at[1] - a.at[1]]; return zoomBy(c.d / a.d, c.at); }
    hands.set(e.pointerId, [e.clientX, e.clientY]);
    if (space && !e.shiftKey) { turn(dx / 120, dy / 150); speed = [dx / 120, dy / 150, e.timeStamp]; } else if (big || zoom !== 1) { const q = spot(0, 0)[2]; move = [move[0] + dx / q, move[1] + dy / q]; keepNear(); } else return;
    paint();
  };
  pic.onpointerup = pic.onpointercancel = (e) => {
    if (!hands.delete(e.pointerId) || e.type === "pointercancel") return;
    if (far_ < 8) { if (e.timeStamp - tapped < 320) { tapped = 0; if (zoom > 1.05) glide([null, null, 1, 0, 0]); else { const [x, y] = spot(e.clientX, e.clientY); glide([null, null, zoom * 2.5, x - (x - move[0]) * 2.5, y - (y - move[1]) * 2.5], 260); } } else tapped = e.timeStamp; return; }
    if (space && !hands.size && e.timeStamp - speed[2] < 60 && !calmly()) { let [x, y] = speed.map((v) => Math.max(-0.12, Math.min(0.12, v))); const roll = () => { x *= 0.93; y *= 0.93; turn(x, y); now(); if (Math.abs(x) + Math.abs(y) > 0.0015 && pic.isConnected) turning = requestAnimationFrame(roll); }; turning = requestAnimationFrame(roll); }
  };
  for (const kind of ["touchstart", "touchmove"]) pic.addEventListener(kind, (e) => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); // two fingers belong to the figure, not to the page
  pic.addEventListener("wheel", (e) => { if (!big && !e.ctrlKey && !e.metaKey) return; e.preventDefault(); cancelAnimationFrame(turning); zoomBy(Math.exp(-Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * (e.ctrlKey ? 0.012 : 0.004)), spot(e.clientX, e.clientY)); }, { passive: false }); // on the page a plain wheel still scrolls

  /* the whole screen: the same figure moves into a dialog and back */
  function open() {
    const parts = [...el.childNodes]; el.style.minHeight = `${el.offsetHeight}px`; big = document.createElement("dialog"); big.className = "figfull"; big.setAttribute("aria-label", L("Slika čez cel zaslon", "Figure in full screen")); big.append(...parts); document.body.append(big);
    const size = () => { const r = pic.getBoundingClientRect(), q = r.width > 900 ? 1.25 : 1; if (r.width && big) { fitTo(r.width / q, r.height / q); keepNear(); paint(); } }, watch = new ResizeObserver(size), away = () => big?.close();
    const label = (name, text) => { full.innerHTML = icon(name); full.setAttribute("aria-label", text); full.title = text; };
    big.onkeydown = (e) => { e.stopPropagation(); if (e.target === bar || e.ctrlKey || e.metaKey || e.altKey) return; const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (way) { e.preventDefault(); if (space) turn(way[0] * 0.12, way[1] * 0.12); else { move = [move[0] - way[0] * 40, move[1] - way[1] * 40]; keepNear(); } paint(); } else if (e.key === "+" || e.key === "=") act.in(); else if (e.key === "-") act.out(); else if (e.key === "0") first(); };
    big.onclose = () => { const old = big; watch.disconnect(); removeEventListener("hashchange", away); hands.clear(); cancelAnimationFrame(turning); big = null; el.append(...parts); el.style.minHeight = ""; old.remove(); label("full", L("Čez cel zaslon", "Full screen")); zoom = 1; move = [0, 0]; fitTo(480); paint(); if (full.isConnected) full.focus({ preventScroll: true }); };
    addEventListener("hashchange", away); label("close", L("Zapri", "Close")); zoom = 1; move = [0, 0]; big.showModal(); watch.observe(pic); size();
  }
  fitTo(480); /* the slider is there only once something on the figure moves with it */
  const moves = slide && new RegExp(`(?<![a-z])${slide.name}(?![a-z])`), since = slide ? Math.min(...(f.items || []).filter((x) => moves.test([x.surface, x.area, x.curve, x.arrow, x.point, x.at, x.t, x.u, x.v].flat().join(" "))).map((x) => x.after || 0)) : 0;
  el.show = (n) => { done = n; if (bar) { bar.closest(".drag").hidden = n < since; if (n < since) halt(); } now(); }; now();
}
/* keep the answer row above the phone's keyboard */
if (window.visualViewport) { const fit_ = () => document.documentElement.style.setProperty("--kb", `${Math.max(0, Math.round(innerHeight - visualViewport.height - visualViewport.offsetTop))}px`); visualViewport.addEventListener("resize", fit_); visualViewport.addEventListener("scroll", fit_); }
