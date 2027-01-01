"use strict";
/* A topic as a workspace: a real problem, steps you write yourself, a live figure and a tutor. Content: naloge/, built by tools/pages.py. */
let TOPICS_ = {};
const key = (id, n) => `n/${id}/${n}`;
const taskDone = (id, n) => isDone(key(id, n));
const topicDone = (id) => TOPICS_[id].tasks.every((_, n) => taskDone(id, n));
const topicOn = (page) => Object.values(TOPICS_).find((t) => t.page === page);
const taskItems = (id) => TOPICS_[id].tasks.map((t, n) => ({ href: `#/r/${id}/${n + 1}`, title: t.name, done: taskDone(id, n), going: saved(id, n).v.length > 0 }));
function saved(id, n) { try { const x = JSON.parse(P.at[key(id, n)]); if (Array.isArray(x.v)) return { v: x.v.slice(0, 40), t: +x.t || 0 }; } catch {} return { v: [], t: 0 }; }
const tex = (s, block) => `<${block ? "div" : "span"} class="tex">${esc(s)}</${block ? "div" : "span"}>`;
const draw = (el) => { for (const x of $$(".tex", el)) if (!$(".katex", x)) { const block = x.tagName === "DIV"; katex.render((x.closest(".opt") ? "\\displaystyle " : "") + x.textContent, x, { displayMode: block, throwOnError: false, strict: false, trust: (c) => c.command === "\\htmlClass" }); } };
/* a line of maths too long for the screen gets smaller, then it can be dragged, with your part in view */
const shrinkTo = (el) => { for (const x of $$("div.tex", el)) { x.style.fontSize = ""; const part = x.clientWidth / x.scrollWidth; if (part < 1 && x.clientWidth) { x.style.fontSize = `${parseFloat(getComputedStyle(x).fontSize) * Math.max(0.68, part * 0.98)}px`; const slot = $(".slot", x); if (slot && x.scrollWidth > x.clientWidth) { const a = slot.getBoundingClientRect(), b = x.getBoundingClientRect(); x.scrollLeft += Math.max(0, a.right - b.right + 16); } } } };
const calmly = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* lessons as circles on a line: [{ href, title, done }] */
function trail(items, link, at = -1) {
  const now = items.find((x) => !x.done);
  return `<ol class="trail" style="--n:${items.length}">${items.map((x, i) => `<li class="${x.done ? "done" : (at < 0 ? x === now : i === at) ? "now" : ""}">${link ? `<a href="${x.href}"${i === at ? ' aria-current="page"' : ""}>` : "<span>"}<i>${x.done ? icon("check") : i + 1}</i><b>${x.title}</b>${link ? "</a>" : "</span>"}</li>`).join("")}</ol>`;
}

const W = { id: "", n: 0, t: null, v: [], miss: 0, final: false, draft: "" };
function pageTask(id, n) {
  const topic = TOPICS_[id];
  if (!topic) return lost();
  n = Math.min(topic.tasks.length, Math.max(1, n || topic.tasks.findIndex((_, i) => !taskDone(id, i)) + 1 || 1)) - 1;
  const t = topic.tasks[n], drafts = json("faks-draft");
  Object.assign(W, { id, n, t, topic, v: saved(id, n).v, miss: 0, final: false, draft: drafts?.k === key(id, n) ? drafts.text : "", fig: null });
  document.title = `${topic.title} · Faks`;
  const s = id.split("-")[0];
  view.innerHTML = `<div class="work"><header class="strip"><button class="x" data-act="leave" aria-label="${L("Nazaj", "Back")}">${icon("left")}</button><div><small>${SUB[s]?.name || ""}</small><b>${topic.title}</b></div>
      <nav class="dots" aria-label="${L("Naloge", "Problems")}">${topic.tasks.map((x, i) => `<a href="#/r/${id}/${i + 1}" class="${taskDone(id, i) ? "done" : ""}" ${i === n ? 'aria-current="page"' : ""} title="${esc(x.name)}" aria-label="${L("Naloga", "Problem")} ${i + 1}: ${esc(x.name)}">${taskDone(id, i) ? icon("check") : i + 1}</a>`).join("")}</nav></header>
    <div class="cols"><section class="book">
      <div class="task"><p class="src">${t.source}${t.pts ? ` · ${many(t.pts, ["točka", "točki", "točke", "točk"], ["point", "points"])}` : ""}</p><h1>${t.name}</h1><div class="ask">${t.ask}</div><p class="idea">${t.idea}</p></div>
      ${t.figure ? `<div class="figbox small-only"></div>` : ""}
      <ol class="lines"></ol><div class="dock"></div>${topic.page && BY[topic.page] ? `<p class="more"><a href="#/${topic.page}">${L("Daljša razlaga teme", "The longer explanation")}</a></p>` : ""}</section>
    <aside class="desk">${t.figure ? `<div class="figbox wide-only"></div>` : ""}<section class="tutor" aria-label="${L("Inštruktor", "Tutor")}" hidden><header><b>${L("Inštruktor", "Tutor")}</b><button class="x" data-act="chat" aria-label="${L("Zapri", "Close")}">${icon("close")}</button></header><div class="talk" aria-live="polite"></div>
      <form class="say"><label class="photo" title="${L("Slikaj svoj postopek", "Photo of your work")}">${icon("photo")}<input type="file" accept="image/*" aria-label="${L("Slikaj svoj postopek", "Photo of your work")}"></label><textarea rows="1" maxlength="3000" placeholder="${L("Vprašaj karkoli", "Ask anything")}" aria-label="${L("Vprašanje", "Question")}"></textarea><button class="send" aria-label="${L("Pošlji", "Send")}">${icon("up")}</button></form></section></aside></div></div>`;
  draw(view); shrinkTo($(".ask")); for (const b of $$(".figbox")) figure(t.figure, b);
  keys = (e) => { if (e.key === "Escape") { if (document.body.classList.contains("chat")) ACT.chat(); else ACT.leave(); } };
  lines(); chatStart();
}
const over = () => W.v.length >= W.t.steps.length;
function keepWork() {
  P.at[key(W.id, W.n)] = JSON.stringify({ t: Date.now(), v: W.v });
  if (over() && !taskDone(W.id, W.n)) { P.done[key(W.id, W.n)] = [1, Date.now()]; if (topicDone(W.id) && W.topic.page) P.done[W.topic.page] = [1, Date.now()]; }
  store("faks-draft", null); W.draft = ""; save();
}
/* another device went further in the same problem */
W.refresh = () => { const s = saved(W.id, W.n); if (here.page === "r" && JSON.stringify(s.v) !== JSON.stringify(W.v) && !$(".dock input")?.value) { W.v = s.v; lines(); } };

const filled = (s, mine, cls) => s.line.replace("@", () => `\\htmlClass{${cls}}{${mine}}`);
const pretty = (text) => { try { return MATHS.tex(text, true); } catch { return `\\text{${String(text).replace(/[\\{}$&#^_%~]/g, " ")}}`; } };
function solvedStep(s, mine, i) {
  const shown = mine === "?";
  const body = s.pick ? `<p class="chosen">${icon("check")}<span>${s.pick.find((o) => o.ok).a}</span></p>` : s.answer === undefined ? (s.line ? tex(s.line, true) : "") : tex(filled(s, pretty(shown || mine === "=" ? s.answer : mine), shown ? "given" : "mine"), true);
  return `<li class="done" data-i="${i}"><i class="mark">${shown ? icon("eye") : icon("check")}</i><div><p>${s.say}</p>${body}${s.why ? `<p class="why">${s.why}</p>` : ""}</div></li>`;
}
function lines(fresh) {
  const t = W.t, ol = $(".lines"), at = W.v.length, skipped = W.v[0] === "=";
  ol.innerHTML = t.steps.slice(0, at).map((s, i) => solvedStep(s, W.v[i], i)).join("");
  ol.classList.toggle("folded", skipped && !W.open);
  if (fresh) $$("li", ol).at(-1)?.classList.add("new");
  for (const f of $$(".figbox")) f.show?.(at);
  W.miss = 0;
  if (over()) { draw(ol); shrinkTo(ol); return finish(fresh); }
  const s = t.steps[at], li = document.createElement("li"); li.className = `now${fresh ? " come" : ""}`;
  li.innerHTML = `<i class="mark">${at + 1}</i><div><p class="lead">${s.say}</p>${s.pick ? `<div class="options">${s.pick.map((o, i) => `<button class="opt" type="button" data-i="${i}">${o.a}</button>`).join("")}</div>` : `<div class="live"></div>`}</div>`;
  ol.append(li); draw(ol); shrinkTo(ol);
  dock(s, li);
  if (fresh) requestAnimationFrame(() => into(li));
}
const into = (el) => { const r = el.getBoundingClientRect(), d = $(".dock")?.getBoundingClientRect(), top = 76, bottom = (d ? d.top : innerHeight) - 16; if (r.bottom > bottom || r.top < top) scrollBy({ top: r.height > bottom - top ? r.top - top : r.bottom - bottom + Math.min(40, (bottom - top - r.height) / 2), behavior: calmly() ? "auto" : "smooth" }); };

const KEYS = { sqrt: ["√", "sqrt()", -1], sin: ["sin", "sin()", -1], cos: ["cos", "cos()", -1], tan: ["tan", "tan()", -1], ln: ["ln", "ln()", -1], arctan: ["arctan", "arctan()", -1], abs: ["|x|", "abs()", -1], "^": ["xⁿ", "^", 0], pi: ["π", "π", 0], e: ["e", "e", 0], i: ["i", "i", 0], phi: ["φ", "φ", 0], theta: ["ϑ", "ϑ", 0], "/": ["a/b", "/", 0], "(": ["( )", "()", -1], ",": [",", ", ", 0], "=": ["=", "=", 0], "-": ["−", "-", 0], _: ["x₁", "_", 0], alpha: ["α", "α", 0], rho: ["ρ", "ρ", 0], omega: ["ω", "ω", 0], mu: ["μ", "μ", 0], exp: ["eˣ", "e^()", -1] };
function dock(s, li) {
  const box = $(".dock"), typed = s.answer !== undefined || W.final, goal = W.final ? W.t.final : s, vector = typed && /,/.test(goal.answer);
  const row = ["/", "^", "(", "-", ...(vector ? [","] : []), ...(/=/.test(goal.answer || "") ? ["="] : []), ...(W.topic.keys || []).filter((k) => !["^", "/"].includes(k))];
  box.className = "dock"; box.onsubmit = null;
  box.innerHTML = `<div class="note" role="status"></div>${typed ? `<form autocomplete="off"><div class="keys">${row.filter((k) => KEYS[k]).map((k) => `<button type="button" data-k="${k}">${KEYS[k][0]}</button>`).join("")}</div>
      <div class="in"><input inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${L("Tvoj odgovor", "Your answer")}" placeholder="${vector ? `(${["a", "b", "c", "d", "e"].slice(0, goal.answer.split(",").length).join(", ")})` : L("Napiši, kaj manjka", "Write what is missing")}"><button class="btn main">${L("Preveri", "Check")}</button></div></form>` : s.pick ? "" : `<button class="btn main wide" data-go>${L("Naprej", "Continue")}</button>`}
    <div class="helps">${W.final ? `<button type="button" data-h="steps">${L("Raje po korakih", "Step by step instead")}</button>` : `${s.hint || s.pick ? `<button type="button" data-h="hint">${L("Namig", "Hint")}</button>` : ""}${s.answer !== undefined || s.pick ? `<button type="button" data-h="show">${L("Pokaži korak", "Show the step")}</button>` : ""}${W.t.final && !W.v.length ? `<button type="button" data-h="final">${L("Vem rezultat", "I know the result")}</button>` : ""}`}<button type="button" data-h="ask" class="ai" ${TUTOR_ON ? "" : "hidden"}>${icon("spark")}${L("Vprašaj", "Ask")}</button></div>`;
  const note = (kind, text) => { const n = $(".note", box); n.className = `note ${kind}`; n.innerHTML = text; draw(n); requestAnimationFrame(() => into(li)); };
  const live = $(".live", li), input = $("input", box);
  const next = (mine) => { W.v.push(mine); keepWork(); lines(true); };
  const preview = () => {
    if (!live) return; const text = input?.value.trim(); let inner = "\\,\\phantom{xxx}\\,", cls = "slot";
    if (text) try { inner = MATHS.tex(text, !vector); } catch { inner = `\\text{${text.replace(/[\\{}$&#^_%~]/g, " ")}}`; cls = "slot rough"; }
    live.innerHTML = goal.line ? tex(goal.answer === undefined ? goal.line : filled(goal, inner, cls), true) : ""; draw(live); shrinkTo(live);
  };
  if (live) preview();
  if (input) {
    input.value = W.draft; if (W.draft) preview();
    input.oninput = () => { preview(); $(".note", box).className = "note"; store("faks-draft", input.value ? JSON.stringify({ k: key(W.id, W.n), text: input.value }) : null); };
    for (const b of $$(".keys button", box)) { b.onpointerdown = (e) => e.preventDefault(); b.onclick = () => { const [, text, back] = KEYS[b.dataset.k], a = input.selectionStart, z = input.selectionEnd, in_ = input.value.slice(a, z), put = back ? text.slice(0, back) + in_ + text.slice(back) : text; input.setRangeText(put, a, z, "end"); if (back && !in_) input.setSelectionRange(input.selectionStart + back, input.selectionStart + back); input.focus(); input.oninput(); }; }
    if (matchMedia("(pointer: fine)").matches) input.focus({ preventScroll: true });
    $("form", box).onsubmit = (e) => {
      e.preventDefault(); const text = input.value.trim(); if (!text) return input.focus();
      let ok; const o = { scale: goal.scale, set: goal.set };
      try { MATHS.parse(text, !vector); ok = [goal.answer, ...(goal.also || [])].some((a) => MATHS.same(text, a, o)); } catch (err) { return note("tip", `${esc(err.message)} ${L("Poglej, kako se izpiše zgoraj.", "See how it is drawn above.")}`); }
      if (ok) { if (W.final) { W.final = false; W.v = W.t.steps.map(() => "="); keepWork(); return lines(true); } return next(text); }
      W.miss++; W.last = text; box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
      const near = Object.entries(goal.wrong || {}).find(([k]) => { try { return MATHS.same(text, k, o); } catch { return false; } });
      const unlike = vector && !/,/.test(text) ? L("Tu rabiš več števil, ločenih z vejico: (a, b, c).", "You need several numbers here, separated by commas: (a, b, c).") : /=/.test(goal.answer) && !/=/.test(text) ? L("Zapiši celo enačbo, z znakom =.", "Write the whole equation, with =.") : "";
      note("bad", `<b>${L("Še ne.", "Not yet.")}</b> ${near ? near[1] : unlike || (W.miss > 1 && goal.hint ? goal.hint : L("Poglej še enkrat ali vzemi namig.", "Look again or take a hint."))}${TUTOR_ON ? ` <button type="button" class="why-not" data-h="why">${L("Zakaj ni prav?", "Why is it wrong?")}</button>` : ""}`);
      input.select();
    };
  }
  for (const b of $$(".opt", li)) b.onclick = () => { const o = s.pick[+b.dataset.i]; if (o.ok) { b.classList.add("right"); next(String(b.dataset.i)); } else { b.classList.add("wrong"); b.disabled = true; W.last = b.textContent; note("bad", `<b>${L("Ne še.", "Not yet.")}</b> ${o.why}`); } };
  $("[data-go]", box)?.addEventListener("click", () => next("-"));
  box.onclick = (e) => {
    const h = e.target.closest("[data-h]")?.dataset.h; if (!h) return;
    if (h === "hint") note("tip", s.hint || L("Izloči tisto, kar zagotovo ne drži.", "Rule out what can't be true.")); else if (h === "show") next(s.pick ? String(s.pick.findIndex((o) => o.ok)) : "?");
    else if (h === "final" || h === "steps") { W.final = h === "final"; if (W.final) { $(".lead", li).textContent = L("Reši na papir in vpiši samo rezultat.", "Solve it on paper and write only the result."); dock(s, li); } else lines(); }
    else if (h === "ask") ACT.chat(true); else if (h === "why") { ACT.chat(true); ask(L(`Zakaj ${W.last} ni prav?`, `Why is ${W.last} not right?`)); }
  };
}
function finish(fresh) {
  const items = taskItems(W.id), next = items.findIndex((x) => !x.done), box = $(".dock"), shown = W.v.filter((x) => x === "?").length, skipped = W.v[0] === "=";
  box.className = "dock end";
  box.innerHTML = `<div class="won">${icon("check")}<div><b>${next < 0 ? L("Tema je opravljena", "Topic done") : L("Naloga je rešena", "Problem solved")}</b><p>${skipped ? L("Rezultat je pravi, brez pomoči.", "Right result, no help.") : shown ? L(`Pokazanih korakov: ${shown}. Čez nekaj dni jo reši še enkrat.`, `Steps shown: ${shown}. Solve it again in a few days.`) : L("Vsi koraki so tvoji.", "Every step is yours.")}</p></div></div>
    <div class="row">${next >= 0 ? `<a class="btn main" href="${items[next].href}">${L("Naprej", "Next")}: ${items[next].title}${icon("right")}</a>` : `<button class="btn main" data-act="leave">${L("Končaj", "Finish")}</button>`}${skipped && !W.open ? `<button class="btn" data-h="open">${L("Poglej postopek", "See the steps")}</button>` : ""}<button class="btn" data-h="again">${L("Še enkrat", "Again")}</button>${TUTOR_ON ? `<button class="btn ai" data-h="ask">${icon("spark")}${L("Vprašaj", "Ask")}</button>` : ""}</div>`;
  box.onclick = (e) => { const h = e.target.closest("[data-h]")?.dataset.h; if (h === "again") { W.v = []; W.open = false; P.at[key(W.id, W.n)] = JSON.stringify({ t: Date.now(), v: [] }); save(); lines(); scrollTo({ top: 0, behavior: calmly() ? "auto" : "smooth" }); } else if (h === "open") { W.open = true; lines(); } else if (h === "ask") ACT.chat(true); };
  const dot = $(`.dots a:nth-child(${W.n + 1})`); if (dot) { dot.classList.add("done"); dot.innerHTML = icon("check"); }
  if (fresh) requestAnimationFrame(() => scrollTo({ top: document.body.scrollHeight, behavior: calmly() ? "auto" : "smooth" }));
}
ACT.leave = () => { clicked = true; document.body.classList.remove("chat"); location.hash = META.days[today()]?.some((b) => b.topics.includes(W.id)) ? "#/" : `#/${W.id.split("-")[0]}`; };

/* ---------- the tutor ---------- */
let TUTOR_ON = false, TALK = [], photo = null, answering = null;
const tutorReady = fetchTutor();
async function fetchTutor() { if (!SERVER) return; try { const r = await fetch("api/tutor", { cache: "no-store" }); TUTOR_ON = r.ok && (await r.json()).on; } catch {} }
const rich = (text) => {
  const kept = [], keepIt = (_, block, line) => { kept.push(block ? `<div class="tex">${block}</div>` : `<span class="tex">${line}</span>`); return `\u0001${kept.length - 1}\u0001`; };
  return esc(text).replace(/\u0001/g, "").replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, keepIt).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n{2,}/g, "<br><br>").replace(/\n/g, "<br>").replace(/\u0001(\d+)\u0001/g, (_, i) => kept[i]).replace(/(<br>)*(<div class="tex">[\s\S]*?<\/div>)(<br>)*/g, "$2");
};
const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html || ""; for (const x of $$(".tex", d)) x.textContent = `$${x.textContent}$`; return d.textContent; };
function chatStart() {
  const all = json("faks-chat") || {}; TALK = Array.isArray(all[key(W.id, W.n)]) ? all[key(W.id, W.n)] : []; photo = null;
  tutorReady.then(() => {
    const box = $(".tutor"); if (!box || !TUTOR_ON) return; box.hidden = false; for (const b of $$(".dock .ai")) b.hidden = false; talk();
    const form = $("form.say"), area = $("textarea", form), file = $("input", form);
    form.onsubmit = (e) => { e.preventDefault(); const q = area.value.trim(); if (!q && !photo) return; area.value = ""; area.style.height = ""; ask(q || L("Poglej moj postopek. Kje je prva napaka?", "Look at my work. Where is the first mistake?")); };
    area.oninput = () => { area.style.height = "auto"; area.style.height = `${Math.min(140, area.scrollHeight)}px`; };
    area.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey && matchMedia("(pointer: fine)").matches) { e.preventDefault(); form.requestSubmit(); } else if (e.key === "Escape") { area.blur(); document.body.classList.remove("chat"); } };
    file.onchange = async () => { const f = file.files[0]; file.value = ""; if (!f) return; try { photo = await shrink(f); talk(); area.focus(); } catch { toast(L("Te slike ni mogoče odpreti.", "This picture can't be opened.")); } };
  });
}
async function shrink(file) {
  const im = await createImageBitmap(file, { imageOrientation: "from-image" }), k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas");
  c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.85);
}
function talk() {
  const box = $(".talk"); if (!box) return;
  const quick = [L("Razloži ta korak drugače", "Explain this step differently"), L("Zakaj to sploh delam?", "Why am I doing this?"), L("Kje na izpitu to pride prav?", "Where does this help in the exam?")];
  box.innerHTML = (TALK.length ? TALK.map((m) => `<div class="msg ${m.me ? "me" : ""}">${m.photo ? `<small>${icon("photo")}${L("Slika postopka", "Photo of the work")}</small>` : ""}${rich(m.text)}</div>`).join("") : `<p class="hello">${L("Vidim, pri katerem koraku si. Vprašaj ali slikaj svoj postopek in povem ti, kje je prva napaka.", "I can see which step you are on. Ask, or take a photo of your work and I'll find the first mistake.")}</p><div class="quick">${quick.map((q) => `<button type="button">${q}</button>`).join("")}</div>`)
    + (photo ? `<div class="msg me pic"><img src="${photo}" alt="${L("Tvoja slika", "Your photo")}"><button type="button" class="x" aria-label="${L("Odstrani sliko", "Remove the photo")}">${icon("close")}</button></div>` : "");
  draw(box); box.scrollTop = box.scrollHeight;
  for (const b of $$(".quick button", box)) b.onclick = () => ask(b.textContent);
  const no = $(".pic .x", box); if (no) no.onclick = () => { photo = null; talk(); };
}
function context() {
  const t = W.t, at = W.v.length, s = t.steps[at], answerOf = (x) => x.pick ? plain(x.pick.find((o) => o.ok).a) : x.answer ?? "";
  return [`Tema: ${W.topic.title}. Naloga: ${plain(t.ask)}`, `Zamisel: ${plain(t.idea)}`,
    `Vsi koraki s pravimi odgovori (študent vidi samo opravljene):\n${t.steps.map((x, i) => `${i + 1}. ${plain(x.say)} ${x.line || ""} → ${answerOf(x)}`).join("\n")}`,
    at ? `Opravljeni koraki, kot jih je študent vpisal: ${W.v.map((v, i) => `${i + 1}: ${v === "?" ? "pokazan" : v === "=" ? "preskočen" : t.steps[i].pick ? "izbran prav" : v}`).join("; ")}` : "",
    s ? `Zdaj je pri koraku ${at + 1}: ${plain(s.say)}` : "Naloga je rešena.", $(".dock input")?.value ? `V polju ima zdaj: ${$(".dock input").value}` : ""].filter(Boolean).join("\n\n");
}
async function ask(text) {
  if (answering) return toast(L("Počakaj, da odgovorim.", "Wait for the answer."));
  const where = key(W.id, W.n), mine = TALK, image = photo; photo = null;
  mine.push({ me: 1, text, ...(image ? { photo: 1 } : {}) }); talk();
  const box = $(".talk"), out = document.createElement("div"); out.className = "msg wait"; out.innerHTML = "<i></i><i></i><i></i>"; box.append(out); box.scrollTop = box.scrollHeight;
  let got = ""; answering = new AbortController();
  try {
    const r = await fetch("api/tutor", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ context: context(), messages: mine, image }), signal: answering.signal });
    if (!r.ok) throw new Error(r.status === 429 ? await r.text() : "");
    const from = r.body.pipeThrough(new TextDecoderStream()).getReader(); let due = 0;
    for (;;) { const { done, value } = await from.read(); if (done) break; got += value; cancelAnimationFrame(due); due = requestAnimationFrame(() => { out.className = "msg"; out.innerHTML = rich(got); draw(out); if (box.scrollHeight - box.scrollTop - box.clientHeight < 160) box.scrollTop = box.scrollHeight; }); }
    if (!got.trim()) throw new Error("");
    mine.push({ text: got }); const all = json("faks-chat") || {}; all[where] = mine.slice(-16); const names = Object.keys(all); if (names.length > 40) delete all[names[0]]; store("faks-chat", JSON.stringify(all));
  } catch (e) { mine.pop(); if (key(W.id, W.n) === where) { const a = $("form.say textarea"); if (a && !a.value) a.value = text; photo = image; toast(e.message && !/fetch|abort/i.test(e.message) ? e.message : L("Inštruktor zdaj ne odgovarja. Poskusi znova.", "The tutor is not answering. Try again.")); } }
  answering = null; if (key(W.id, W.n) === where) talk();
}
ACT.chat = (on) => { const open = on === true || !document.body.classList.contains("chat"); document.body.classList.toggle("chat", open); if (open) $(".talk").scrollTop = 1e9; if (open && matchMedia("(pointer: fine)").matches) $("form.say textarea").focus({ preventScroll: true }); };

/* ---------- the figure: flat or in space, drag to turn ---------- */
const nameOf = (s) => String(s).replace(/\$|\\vec|\\dot|\\mathrm|\\,|[{}\\]/g, "").replace(/_(\d)/g, (_, d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
function figure(f, el) {
  const b = f.box, space = b.length === 6, mid = (i) => (b[2 * i] + b[2 * i + 1]) / 2, half = (i) => (b[2 * i + 1] - b[2 * i]) / 2, W_ = 480, one = MATHS.at, slide = f.slide;
  let yaw = -0.95, pitch = 0.42, done = 0, s = slide ? one(String(slide.start ?? slide.from))({})[0] : 0;
  const flat = (p) => space ? [-Math.sin(yaw) * (p[0] - mid(0)) + Math.cos(yaw) * (p[1] - mid(1)), (p[2] - mid(2)) * Math.cos(pitch) - Math.sin(pitch) * (Math.cos(yaw) * (p[0] - mid(0)) + Math.sin(yaw) * (p[1] - mid(1)))] : [p[0] - mid(0), p[1] - mid(1)];
  let k = 1, H = 300, off = [0, 0]; const zero = (i) => Math.min(b[2 * i + 1], Math.max(b[2 * i], 0)), at = (p) => { const [x, y] = flat(p); return [W_ / 2 + k * (x - off[0]), H / 2 - k * (y - off[1])]; };
  const line = (ps) => { let d = "", pen = false; for (const p of ps) { if (p.some((v) => !Number.isFinite(v) || Math.abs(v) > 1e4)) { pen = false; continue; } const [x, y] = at(p); d += `${pen ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; pen = true; } return d; };
  const run = (e, env, v, [from, to], n) => Array.from({ length: n + 1 }, (_, i) => e({ ...env, [v]: from + ((to - from) * i) / n }));
  const items = (f.items || []).map((x) => { const kind = ["surface", "area", "curve", "arrow", "point"].find((q) => q in x), ends = (q) => x[q]?.map((e) => one(String(e))); return { ...x, kind, f: one(String(x[kind])), from: x.at ? one(String(x.at)) : null, u: ends("u"), v: ends("v"), t: ends("t") }; });
  const rank = (x) => ({ surface: 0, area: 1, curve: { soft: 2, dash: 3, dark: 4 }[x.look] ?? 5, arrow: 6, point: 7 })[x.kind];
  items.sort((a, c) => rank(a) - rank(c));
  const seen = [], far = slide ? [slide.from, slide.to, slide.start ?? slide.from].map((e) => ({ [slide.name]: one(String(e))({})[0] })) : [{}];
  for (const x of items) for (const env of far) { const val = (es) => es.map((e) => e(env)[0]); if (x.kind === "surface") { const u = val(x.u), v = val(x.v); for (let i = 0; i <= 8; i++) seen.push(...run(x.f, { ...env, u: u[0] + ((u[1] - u[0]) * i) / 8 }, "v", v, 8)); } else if (x.t) seen.push(...run(x.f, env, "t", val(x.t), 40)); else { const p = x.f(env), o = x.from?.(env); seen.push(...(o ? [o, p.map((v, i) => v + o[i])] : [p])); } }
  const inside = seen.filter((p) => p.every(Number.isFinite)).map((p) => p.map((v, i) => Math.min(b[2 * i + 1], Math.max(b[2 * i], v)))); inside.push(space ? [0, 1, 2].map(zero) : [0, 1].map(zero));
  const spots = inside.map(flat), lo = [0, 1].map((i) => Math.min(...spots.map((q) => q[i]))), hi = [0, 1].map((i) => Math.max(...spots.map((q) => q[i])));
  k = Math.min((W_ - 84) / (hi[0] - lo[0] || 1), 300 / (hi[1] - lo[1] || 1)); H = Math.max(200, k * (hi[1] - lo[1]) + 76); off = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
  const names = f.axes || (space ? ["x", "y", "z"] : ["x", "y"]);
  function paint() {
    const env = slide ? { [slide.name]: s } : {}, val = (es) => es.map((e) => e(env)[0]); let out = "", words = "";
    for (let i = 0; i < (space ? 3 : 2); i++) { const a = names.map((_, j) => zero(j)).slice(0, space ? 3 : 2), z = [...a]; a[i] = b[2 * i]; z[i] = b[2 * i + 1]; const [x, y] = at(z); out += `<path class="axis" d="${line([a, z])}"/>`; words += `<text class="name" x="${Math.min(W_ - 14, Math.max(10, x + 6)).toFixed(1)}" y="${Math.min(H - 6, Math.max(14, y - 6)).toFixed(1)}">${esc(nameOf(names[i]))}</text>`; }
    for (const x of items) {
      if ((x.after || 0) > done) continue; const cls = `${x.look || ""} ${x.after === done && done ? "fresh" : ""}`;
      if (x.kind === "surface") { const u = val(x.u), v = val(x.v); let d = ""; for (let i = 0; i <= 12; i++) { d += line(run(x.f, { ...env, u: u[0] + ((u[1] - u[0]) * i) / 12 }, "v", v, 30)); d += line(run(x.f, { ...env, v: v[0] + ((v[1] - v[0]) * i) / 12 }, "u", u, 30)); } out += `<path class="net ${cls}" d="${d}"/>`; }
      else if (x.kind === "curve") out += `<path class="curve ${x.look ? cls : `main ${cls}`}" d="${line(run(x.f, env, "t", val(x.t), 160))}"/>`;
      else if (x.kind === "area") out += `<path class="area ${cls}" d="${line(run(x.f, env, "t", val(x.t), 160))}Z"/>`;
      else {
        const p = x.f(env), o = x.kind === "arrow" ? x.from(env) : p, tip = x.kind === "arrow" ? p.map((v, i) => v + o[i]) : p, [X, Y] = at(tip); if (![X, Y].every(Number.isFinite)) continue;
        if (x.kind === "arrow") { const [A, B] = at(o), n = Math.hypot(X - A, Y - B) || 1, ux = (X - A) / n, uy = (Y - B) / n; out += n < 3 ? "" : `<path class="arrow ${cls}" d="M${A.toFixed(1)} ${B.toFixed(1)}L${(X - 9 * ux).toFixed(1)} ${(Y - 9 * uy).toFixed(1)}"/><path class="tip ${cls}" d="M${X.toFixed(1)} ${Y.toFixed(1)}L${(X - 13 * ux - 5.5 * uy).toFixed(1)} ${(Y - 13 * uy + 5.5 * ux).toFixed(1)}L${(X - 13 * ux + 5.5 * uy).toFixed(1)} ${(Y - 13 * uy - 5.5 * ux).toFixed(1)}Z"/>`; }
        else out += `<circle class="dot ${cls}" cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="6"/>`;
        if (x.label) words += `<text x="${Math.min(W_ - 30, X + 10).toFixed(1)}" y="${Math.max(16, Y - 9).toFixed(1)}">${esc(nameOf(x.label))}</text>`;
      }
    }
    pic.innerHTML = out + words;
  }
  el.innerHTML = `<svg class="fig" viewBox="0 0 ${W_} ${H.toFixed(0)}" role="img" aria-label="${L("Slika k nalogi", "Figure for the problem")}"></svg>${slide ? `<label class="drag"><span>${slide.label || slide.name}</span><input class="slide" type="range" step="any"></label>` : ""}${f.note || space ? `<p class="cap">${f.note || ""}${space ? `${f.note ? " " : ""}${L("Povleci sliko, da jo obrneš.", "Drag the figure to turn it.")}` : ""}</p>` : ""}`; draw(el);
  const pic = $("svg", el), bar = $(".slide", el);
  if (bar) { bar.min = one(String(slide.from))({})[0]; bar.max = one(String(slide.to))({})[0]; bar.value = s; bar.oninput = () => { s = +bar.value; paint(); }; }
  if (space) { let from = null; pic.classList.add("turns"); pic.onpointerdown = (e) => { from = [e.clientX, e.clientY, yaw, pitch]; pic.setPointerCapture(e.pointerId); }; pic.onpointermove = (e) => { if (!from) return; yaw = from[2] - (e.clientX - from[0]) / 120; pitch = Math.min(1.5, Math.max(-0.2, from[3] + (e.clientY - from[1]) / 150)); paint(); }; pic.onpointerup = pic.onpointercancel = () => { from = null; }; }
  el.show = (n) => { done = n; paint(); }; paint();
}
/* keep the answer row above the phone's keyboard */
if (window.visualViewport) { const fit_ = () => document.documentElement.style.setProperty("--kb", `${Math.max(0, Math.round(innerHeight - visualViewport.height - visualViewport.offsetTop))}px`); visualViewport.addEventListener("resize", fit_); visualViewport.addEventListener("scroll", fit_); }
