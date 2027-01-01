"use strict";
/* The tutor on every page: tap anything to have it explained right there, or ask in the panel. It can draw live figures and offer made pictures. */
const AI = { on: false, images: -1, settings: "", ready: null }, TALK = { id: "", list: [], photo: null, busy: null };
const T = document.createElement("section"); T.className = "tutor"; T.hidden = true;
const ASK = document.createElement("button"); ASK.className = "ask-btn"; ASK.hidden = true; ASK.dataset.act = "chat";
const POP = document.createElement("div"); POP.className = "pop"; POP.hidden = true;
document.body.append(T, ASK, POP);
AI.ready = (async () => { if (!SERVER) return; try { const r = await fetch("api/tutor", { cache: "no-store" }); if (r.ok) Object.assign(AI, await r.json()); } catch {} })();

/* text of a page with its formulas as $…$ */
function plainOf(node) {
  const d = document.createElement("div"); d.append(node.cloneNode(true));
  for (const x of $$(".ex, .pop, .more-steps", d)) x.remove();
  for (const x of $$(".katex", d)) { const a = $("annotation", x); x.replaceWith(a ? `$${a.textContent.replace(/\\htmlClass\{[^}]*\}|^\\displaystyle /g, "")}$` : x.textContent); }
  for (const x of $$("p, li, tr, h1, h2, h3, h4, div", d)) x.append("\n");
  return d.textContent.replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
}
function place_now() { // what the student is looking at: { id, context, pages }
  const p = here.page;
  if (p === "r" && W.t) return { id: key(W.id, W.n), context: taskContext() };
  if ((p === "vaja" || p === "naloga") && S.session) {
    const q = Q[S.session.ids[S.session.i]];
    if (q) return { id: `q/${q.id}`, context: `Stara izpitna naloga: ${plain(label(q.id))}. Besedilo in uradna rešitev sta na slikah.`, pages: [q.q?.src, q.s?.src].filter(Boolean) };
  }
  const box = $(".text") || view, title = $("h1", view)?.textContent || "";
  const all = $(".text") ? [...box.children] : [];
  let at = all.findIndex((x) => x.getBoundingClientRect().bottom > 120); if (at < 0) at = 0;
  let from = at; while (from > 0 && !/^H[123]$/.test(all[from].tagName)) from--;
  let out = ""; for (let i = from; i < all.length && out.length < 8000; i++) { if (i > at && /^H[123]$/.test(all[i].tagName) && out.length > 2500) break; out += `${plainOf(all[i])}\n`; }
  return { id: `t/${p || "danes"}`, context: `Stran: ${title}\nDel, ki ga študent zdaj gleda:\n${(out || plainOf(view)).slice(0, 9000)}` };
}

/* ---------- an answer: text, formulas, live figures, offered pictures ---------- */
const textOf = (s) => {
  const kept = [], keepIt = (_, block, line) => { kept.push(block ? `<div class="tex">${block}</div>` : `<span class="tex">${line}</span>`); return `\u0001${kept.length - 1}\u0001`; };
  return esc(s.replace(/\u0001/g, "")).replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, keepIt).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/^[-•] (.*)$/gm, "<span class=\"dash\">$1</span>").trim().split(/\n{2,}/).map((x) => `<p>${x.replace(/\n/g, "<br>")}</p>`).join("").replace(/\u0001(\d+)\u0001/g, (_, i) => kept[i]).replace(/(<br>)*(<div class="tex">[\s\S]*?<\/div>)(<br>)*/g, "</p>$2<p>").replace(/<p>\s*<\/p>/g, "");
};
const LOOKS = ["main", "soft", "dark", "dash"];
/* a figure from the tutor is checked before it is drawn */
function checked(raw) {
  const f = JSON.parse(raw), str = (x) => { const s = String(x); if (s.length > 200) throw 0; MATHS.parse(s); return s; }, num = (x) => { const v = MATHS.at(str(x))({})[0]; if (!Number.isFinite(v)) throw 0; return v; };
  const box = f.box.map(num); if (![4, 6].includes(box.length) || box.some((v, i) => i % 2 && v <= box[i - 1])) throw 0;
  const out = { box, items: [] }, pair = (x) => { if (x?.length !== 2) throw 0; return x.map(str); };
  if (Array.isArray(f.axes)) out.axes = f.axes.slice(0, box.length / 2).map((x) => String(x).slice(0, 12)); if (out.axes && out.axes.length !== box.length / 2) delete out.axes;
  if (f.note) out.note = esc(nameOf(String(f.note).slice(0, 200)));
  if (f.slide && /^[a-z]$/i.test(f.slide.name)) out.slide = { name: f.slide.name, from: str(f.slide.from), to: str(f.slide.to), start: str(f.slide.start ?? f.slide.from), label: esc(nameOf(String(f.slide.label || f.slide.name).slice(0, 40))) };
  let bad = 0;
  for (const x of f.items.slice(0, 24)) { try { // one bad item is left out, the rest is still drawn
    const kind = ["surface", "area", "curve", "arrow", "point"].find((k) => k in x); if (!kind) continue;
    const y = { [kind]: str(x[kind]) }; if (x.label) y.label = String(x.label).slice(0, 24); if (LOOKS.includes(x.look)) y.look = x.look;
    if (kind === "surface") { y.u = pair(x.u); y.v = pair(x.v); } else if (kind === "curve" || kind === "area") y.t = pair(x.t); else if (kind === "arrow") y.at = str(x.at);
    const got = MATHS.at(y[kind])(Object.fromEntries(["t", "u", "v", ...(out.slide ? [out.slide.name] : [])].map((v) => [v, 0.5]))); if (got.length !== box.length / 2) throw 0;
    out.items.push(y);
  } catch { bad++; } }
  if (!out.items.length || bad > out.items.length) throw 0;
  return out;
}
function answerInto(el, text, live, auto) {
  const jobs = [];
  el.innerHTML = text.split(/(```\w*[^\S\n]*\n[\s\S]*?(?:```|$))/).map((x) => {
    const m = x.match(/^```(\w*)[^\S\n]*\n([\s\S]*?)(```|$)/); if (!m) return textOf(live ? x.replace(/`{1,3}\w*$/, "").replace(/\$[^$\n]*$/, (r) => ((x.match(/\$/g) || []).length % 2 ? "" : r)) : x);
    if (m[1] === "graf") { if (live) return `<div class="making">${L("Rišem graf …", "Drawing a figure …")}</div>`; jobs.push(["graf", m[2]]); return '<div class="figbox made"></div>'; }
    if (m[1] === "slika") { if (live) return ""; jobs.push(["slika", m[2].trim()]); return '<div class="offer"></div>'; }
    return `<p>${esc(m[2])}</p>`;
  }).join("");
  draw(el); shrinkTo(el);
  const spots = $$(".made, .offer", el);
  jobs.forEach(([kind, data], i) => {
    if (kind === "graf") { try { figure(checked(data), spots[i]); } catch { spots[i].className = "making"; spots[i].textContent = L("Tega grafa ni bilo mogoče narisati. Prosi za drugačnega.", "This figure could not be drawn. Ask for another one."); } } else offer(spots[i], data, auto);
  });
}
const PICS_ = json("faks-pics") || {};
function offer(el, prompt, auto) {
  const k = prompt.slice(0, 300), have = PICS_[k];
  const show = (id) => { el.className = "offer has"; el.innerHTML = `<a href="api/image/${id}" target="_blank" rel="noopener"><img src="api/image/${id}" alt="${L("Ustvarjena slika", "Made picture")}" loading="lazy"></a><small>${L("Sliko je ustvaril AI. Podrobnosti in napisi so lahko napačni.", "Made by AI. Details and labels may be wrong.")}</small>`; };
  if (have && /^[a-f0-9]{24}$/.test(have)) return show(have);
  if (AI.images < 0) { el.innerHTML = `<p>${L("Tu bi pomagala ustvarjena slika, a ustvarjanje še ni vklopljeno.", "A made picture would help here, but it isn't switched on yet.")}</p>${AI.settings ? `<a class="btn" href="${AI.settings}">${L("Vklopi slike", "Switch on pictures")}</a>` : `<small>${L("Vklopiš ga v nastavitvah na svojem omrežju.", "You can switch it on in the settings on your own network.")}</small>`}`; return; }
  const run = async () => {
    el.innerHTML = `<div class="making">${L("Ustvarjam sliko, traja do pol minute …", "Making the picture, up to half a minute …")}</div>`;
    try { const r = await fetch("api/image", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt }) }); if (!r.ok) throw new Error(await r.text()); const x = await r.json(); AI.images = x.left; PICS_[k] = x.id; store("faks-pics", JSON.stringify(PICS_)); show(x.id); }
    catch (e) { button(e.message && !/fetch/i.test(e.message) ? e.message : L("Ni šlo. Poskusi znova.", "That failed. Try again.")); }
  };
  const button = (error) => { el.innerHTML = `${error ? `<p class="soft">${esc(error)}</p>` : ""}<button class="btn" type="button">${icon("pic")}${L("Ustvari sliko", "Make a picture")}</button><small>${L(`Približno 3 cente. Ta mesec jih imaš še ${AI.images}.`, `About 3 cents. ${AI.images} left this month.`)}</small>`; $("button", el).onclick = run; };
  auto ? run() : button();
}
/* send, and give the text back as it grows */
async function stream(messages, seen, stop, photo) {
  const now = place_now(), r = await fetch("api/tutor", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ context: now.context, pages: now.pages, messages, image: photo }), signal: stop.signal });
  if (!r.ok) throw new Error(r.status === 429 ? await r.text() : r.status === 401 ? L("Prijavi se znova.", "Sign in again.") : "");
  const from = r.body.pipeThrough(new TextDecoderStream()).getReader(); let got = "", due = 0;
  for (;;) { const { done, value } = await from.read(); if (done) break; got += value; cancelAnimationFrame(due); due = requestAnimationFrame(() => seen(got)); }
  cancelAnimationFrame(due); if (!got.trim()) throw new Error(""); return got;
}
const DOTS = '<div class="wait"><i></i><i></i><i></i></div>';
const sorry = (e) => (e.message && !/fetch|abort|network/i.test(e.message) ? e.message : L("Inštruktor zdaj ne odgovarja.", "The tutor is not answering."));

/* ---------- explained in place ---------- */
const NOTES = json("faks-notes") || {};
function explain(after, what, how) {
  const near = after.nextElementSibling; if (near?.classList.contains("ex")) near.remove();
  const ex = document.createElement("div"); ex.className = "ex"; const turns = [], stop = new AbortController(); ex.stop = stop;
  ex.innerHTML = `<button class="x" type="button" aria-label="${L("Zapri razlago", "Close")}">${icon("close")}</button><div class="said" aria-live="polite"></div><div class="then" hidden></div>`;
  after.insertAdjacentElement("afterend", ex); after.classList.add("asked");
  $(".x", ex).onclick = () => { stop.abort(); ex.remove(); after.classList.remove("asked"); };
  const first = { explain: L(`Ne razumem tega dela: «${what}». Razloži ga.`, `I don't understand this part: «${what}». Explain it.`), example: L(`Pokaži mi to na čisto preprostem primeru s številkami: «${what}».`, `Show this with a very simple example: «${what}».`), draw: L(`Nariši živi graf, na katerem se vidi, kaj pomeni: «${what}».`, `Draw a live figure that shows what this means: «${what}».`) };
  const go = async (text) => {
    turns.push({ me: 1, text }); const out = document.createElement("div"); out.className = "answer"; out.innerHTML = DOTS; if (turns.length > 1) $(".said", ex).append(Object.assign(document.createElement("hr"), {})); $(".said", ex).append(out); $(".then", ex).hidden = true;
    const k = `${how}|${what}`.slice(0, 400), kept = turns.length === 1 ? NOTES[k] : null;
    try { const got = kept || (await stream(turns, (x) => answerInto(out, x, true), stop)); turns.push({ text: got }); answerInto(out, got); if (turns.length === 2) { NOTES[k] = got; const ks = Object.keys(NOTES); if (ks.length > 120) delete NOTES[ks[0]]; store("faks-notes", JSON.stringify(NOTES)); } }
    catch (e) { if (stop.signal.aborted) return; turns.pop(); out.innerHTML = `<p>${esc(sorry(e))}</p><button class="btn" type="button">${L("Poskusi znova", "Try again")}</button>`; $("button", out).onclick = () => { out.remove(); go(text); }; return; }
    const next = $(".then", ex); next.hidden = false;
    next.innerHTML = [["simple", L("Še preprosteje", "Simpler")], ["example", L("Na primeru", "Example")], ["draw", L("Nariši", "Draw it")], ["talk", L("Vprašaj naprej", "Ask more")]].map(([a, b]) => `<button type="button" data-n="${a}">${b}</button>`).join("");
    next.onclick = (e) => { const n = e.target.closest("[data-n]")?.dataset.n; if (n === "simple") go(L("Še vedno ne razumem. Povej še preprosteje, z vsakdanjo primero.", "I still don't get it. Say it more simply, with an everyday comparison.")); else if (n === "example") go(L("Pokaži na čisto preprostem primeru s številkami.", "Show it with very simple numbers.")); else if (n === "draw") go(L("Nariši živi graf, ki to pokaže.", "Draw a live figure that shows this.")); else if (n === "talk") { thread(); TALK.list.push(...turns); keepTalk(); talk(); ACT.chat(true); } };
  };
  go(first[how]); requestAnimationFrame(() => { const r = ex.getBoundingClientRect(); if (r.bottom > innerHeight - 140) scrollBy({ top: Math.min(r.bottom - innerHeight + 220, r.top - 100), behavior: calmly() ? "auto" : "smooth" }); });
}
const closePop = () => { POP.hidden = true; $(".picked")?.classList.remove("picked"); };
function popAt(x, y, after, what, mark) {
  closePop(); mark?.classList.add("picked");
  POP.innerHTML = [["explain", L("Razloži", "Explain")], ["example", L("Na primeru", "Example")], ["draw", L("Nariši", "Draw it")]].map(([a, b], i) => `<button type="button" data-p="${a}">${i ? "" : icon("spark")}${b}</button>`).join("");
  POP.hidden = false; const w = POP.offsetWidth, h = POP.offsetHeight, top = y + h + 20 > innerHeight ? y - h - 34 : y + 14;
  POP.style.left = `${Math.max(10, Math.min(innerWidth - w - 10, x - w / 2)) + scrollX}px`; POP.style.top = `${top + scrollY}px`;
  POP.onclick = (e) => { const how = e.target.closest("[data-p]")?.dataset.p; if (!how) return; getSelection().removeAllRanges(); closePop(); store("faks-tapped", "1"); $(".tip-tap")?.remove(); explain(after, what, how); };
}
/* where the explanation opens: below the whole sentence, never inside a table or a list number */
const blockOf = (n) => { const el = n.nodeType === 1 ? n : n.parentElement, b = el?.closest(".ask, .idea, .lines p, .lines div.tex, .written p, .written div.tex, .told-term, .text p, .text li, .text .wide, .text blockquote, .text h2, .text h3, .text h4"); return b && view.contains(b) && !b.closest(".ex, .dock, .end, .to-task, .tip-tap") ? b : null; };
document.addEventListener("click", (e) => {
  if (e.target.closest(".pop")) return;
  const was = !POP.hidden; closePop();
  if (!AI.on || was || !view.contains(e.target) || !getSelection().isCollapsed || e.target.closest("a, button, input, textarea, label, summary, svg, img, pre, .ex, .dock, .tick, .figbox")) return;
  const b = blockOf(e.target); if (!b) return;
  const small = e.target.closest(".katex, strong, b, td"), spot = small && b.contains(small) ? small : b;
  const what = plainOf(spot).replace(/\n/g, " ").slice(0, 600); if (what.length < 2) return;
  popAt(e.clientX, Math.max(e.clientY, 60), b, spot === b ? what : `${what}» v stavku «${plainOf(b).replace(/\n/g, " ").slice(0, 300)}`, spot);
});
const picked = () => {
  const s = getSelection(); if (!AI.on || s.isCollapsed || !s.rangeCount) return; const r = s.getRangeAt(0), b = blockOf(r.endContainer); if (!b || !view.contains(r.commonAncestorContainer)) return;
  const what = plainOf(r.cloneContents()).replace(/\n/g, " ").slice(0, 600); if (what.length < 2) return; const q = r.getBoundingClientRect(); popAt(q.left + q.width / 2, q.bottom, b, what);
};
document.addEventListener("pointerup", (e) => { if (!e.target.closest?.(".pop")) setTimeout(picked, 10); });
document.addEventListener("keyup", (e) => { if (e.shiftKey || e.key === "Shift") picked(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !POP.hidden) { e.stopPropagation(); closePop(); } }, true);

/* ---------- the panel ---------- */
const allTalks = () => json("faks-chat") || {};
function thread() { const id = place_now().id; if (id === TALK.id) return; TALK.id = id; TALK.photo = null; const t = allTalks()[id]; TALK.list = Array.isArray(t) ? t : []; }
function keepTalk() { const all = allTalks(); delete all[TALK.id]; if (TALK.list.length) all[TALK.id] = TALK.list.slice(-16); const names = Object.keys(all); if (names.length > 40) delete all[names[0]]; store("faks-chat", JSON.stringify(all)); }
function build_() {
  T.setAttribute("aria-label", L("Inštruktor", "Tutor"));
  T.innerHTML = `<header><b>${icon("spark")}${L("Inštruktor", "Tutor")}</b><button class="new" type="button">${L("Nov pogovor", "New chat")}</button><button class="x" data-act="chat" aria-label="${L("Zapri", "Close")}">${icon("close")}</button></header><div class="talk" aria-live="polite"></div>
    <form class="say"><label class="photo" title="${L("Dodaj sliko svojega postopka", "Add a photo of your work")}">${icon("photo")}<input type="file" accept="image/*" aria-label="${L("Dodaj sliko svojega postopka", "Add a photo of your work")}"></label><textarea rows="1" maxlength="3000" placeholder="${L("Vprašaj karkoli", "Ask anything")}" aria-label="${L("Vprašanje", "Question")}"></textarea><button class="send" aria-label="${L("Pošlji", "Send")}">${icon("up")}</button></form>`;
  ASK.innerHTML = `${icon("spark")}${L("Vprašaj", "Ask")}`;
  const form = $("form", T), area = $("textarea", T), file = $("input", T);
  $(".new", T).onclick = () => { TALK.busy?.abort(); TALK.list = []; TALK.photo = null; keepTalk(); talk(); area.focus({ preventScroll: true }); };
  form.onsubmit = (e) => { e.preventDefault(); const q = area.value.trim(); if (!q && !TALK.photo) return; area.value = ""; area.style.height = ""; ask(q || L("Poglej moj postopek. Kje je prva napaka?", "Look at my work. Where is the first mistake?")); };
  area.oninput = () => { area.style.height = "auto"; area.style.height = `${Math.min(140, area.scrollHeight)}px`; };
  area.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey && matchMedia("(pointer: fine)").matches) { e.preventDefault(); form.requestSubmit(); } else if (e.key === "Escape") { area.blur(); document.body.classList.remove("chat"); } };
  file.onchange = async () => { const f = file.files[0]; file.value = ""; if (!f) return; try { TALK.photo = await shrink(f); talk(); area.focus(); } catch { toast(L("Te slike ni mogoče odpreti.", "This picture can't be opened.")); } };
}
async function shrink(file) {
  const im = await createImageBitmap(file, { imageOrientation: "from-image" }), k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas");
  c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.85);
}
function talk() {
  const box = $(".talk", T); if (!box) return;
  const quick = here.page === "r" ? [L("Razloži ta korak drugače", "Explain this step differently"), L("Nariši mi, kaj se dogaja", "Draw what is going on"), L("Zakaj to sploh delam?", "Why am I doing this?")] : TALK.id.startsWith("q/") ? [L("Kako naj začnem?", "How do I start?"), L("Katera tema je to?", "Which topic is this?"), L("Nariši mi, kaj je dano", "Draw what is given")] : TALK.id === "t/danes" ? [L("Kaj naj se učim najprej?", "What should I learn first?"), L("Nimam veliko časa, kaj je nujno?", "I have little time, what is essential?")] : [L("Povej bistvo v treh povedih", "The main idea in three sentences"), L("Nariši mi to", "Draw this"), L("Vprašaj me nekaj o tem", "Ask me something about this")];
  box.innerHTML = TALK.list.length ? "" : `<p class="hello">${L("Vidim, kaj imaš odprto. Vprašaj, dodaj sliko svojega postopka ali prosi, da kaj narišem.", "I can see what you have open. Ask, add a photo of your work, or ask for a drawing.")}</p><div class="quick">${quick.map((q) => `<button type="button">${q}</button>`).join("")}</div>`;
  for (const m of TALK.list) { const d = document.createElement("div"); d.className = `msg ${m.me ? "me" : ""}`; box.append(d); if (m.me) { d.innerHTML = `${m.photo ? `<small>${icon("photo")}${L("Slika postopka", "Photo of the work")}</small>` : ""}${textOf(m.text)}`; draw(d); } else answerInto(d, m.text); }
  if (TALK.photo) { box.insertAdjacentHTML("beforeend", `<div class="msg me pic"><img src="${TALK.photo}" alt="${L("Tvoja slika", "Your photo")}"><button type="button" class="x" aria-label="${L("Odstrani sliko", "Remove the photo")}">${icon("close")}</button></div>`); $(".pic .x", box).onclick = () => { TALK.photo = null; talk(); }; }
  $(".new", T).hidden = !TALK.list.length; box.scrollTop = box.scrollHeight;
  for (const b of $$(".quick button", box)) b.onclick = () => ask(b.textContent);
}
async function ask(text) {
  if (TALK.busy) return toast(L("Počakaj, da odgovorim.", "Wait for the answer."));
  thread(); const where = TALK.id, list = TALK.list, photo = TALK.photo; TALK.photo = null; list.push({ me: 1, text, ...(photo ? { photo: 1 } : {}) }); talk();
  const box = $(".talk", T), out = document.createElement("div"); out.className = "msg"; out.innerHTML = DOTS; box.append(out); box.scrollTop = box.scrollHeight; const stop = (TALK.busy = new AbortController());
  const wants = /\b(ustvari|generiraj|naredi)\b.*\b(slik|ilustracij|fotografij)/i.test(text);
  try {
    const got = await stream(list, (x) => { const low = box.scrollHeight - box.scrollTop - box.clientHeight < 160; answerInto(out, x, true); if (low) box.scrollTop = box.scrollHeight; }, stop, photo);
    list.push({ text: got }); if (TALK.id === where) { keepTalk(); answerInto(out, got, false, wants); $(".new", T).hidden = false; box.scrollTop = box.scrollHeight; } else { const all = allTalks(); all[where] = list.slice(-16); store("faks-chat", JSON.stringify(all)); }
  } catch (e) { list.pop(); if (TALK.id === where && !stop.signal.aborted) { const a = $("textarea", T); if (!a.value) a.value = text; TALK.photo = photo; talk(); toast(`${sorry(e)} ${L("Vprašanje je ostalo v polju.", "Your question is still in the field.")}`); } }
  if (TALK.busy === stop) TALK.busy = null;
}
ACT.chat = (on) => { const open = on === true || (!T.classList.contains("in-desk") && !document.body.classList.contains("chat")); if (T.classList.contains("in-desk")) { $("textarea", T).focus({ preventScroll: true }); return; } thread(); if (open) talk(); document.body.classList.toggle("chat", open); if (open && matchMedia("(pointer: fine)").matches) $("textarea", T).focus({ preventScroll: true }); else if (!open && !ASK.hidden) ASK.focus({ preventScroll: true }); };
/* the panel stands below the figure in a problem, else it slides in */
AI.home = () => { AI.placed = false; closePop(); document.body.append(T); T.classList.remove("in-desk"); };
AI.place = () => AI.ready.then(() => {
  const exam = here.page === "poskus"; T.hidden = !AI.on || exam; ASK.hidden = !AI.on || exam || here.page === "r"; if (!AI.on || exam) { document.body.classList.remove("chat"); return; }
  if (T.lang !== lang) { T.lang = lang; build_(); TALK.id = ""; } for (const b of $$(".dock .ai")) b.hidden = false;
  const desk = $(".desk"), wide = matchMedia("(min-width: 1021px)").matches; if (desk && wide) { document.body.classList.remove("chat"); desk.append(T); } else if (T.parentElement !== document.body) document.body.append(T); T.classList.toggle("in-desk", !!desk && wide);
  const spot = $(".work .ask") || $(".text .lead") || $(".text > h1"); if (spot && !json("faks-tapped") && !$(".tip-tap")) spot.insertAdjacentHTML("afterend", `<p class="tip-tap">${icon("spark")}${L("Ni jasno? Tapni stavek, besedo ali formulo.", "Not clear? Tap a sentence, a word or a formula.")}</p>`);
  const was = TALK.id; thread(); if (was !== TALK.id || !$(".talk", T).children.length) talk();
}).then(() => { AI.placed = true; W.look?.(); });
matchMedia("(min-width: 1021px)").addEventListener("change", () => AI.place());
document.addEventListener("click", (e) => { if (e.target.classList?.contains("veil")) ACT.chat(); });
const veil = document.createElement("div"); veil.className = "veil"; document.body.append(veil);

/* ---------- long explanations become something to do ---------- */
function alive(text) {
  // words: tap one to see what it means
  for (const table of $$("table", text)) {
    const heads = $$("th", table).map((h) => h.textContent.trim()); if (!/^(Izraz|Term)$/.test(heads[0])) continue;
    const rows = $$("tbody tr", table).map((r) => $$("td", r)), box = document.createElement("div"); box.className = "terms";
    const chips = rows.map(([a]) => { const b = document.createElement("button"); b.type = "button"; b.className = "term"; b.setAttribute("aria-expanded", "false"); b.append(...[...a.childNodes].map((n) => n.cloneNode(true))); return b; });
    const told = document.createElement("div"); told.className = "told-term"; told.hidden = true; box.append(...chips, told);
    chips.forEach((b, i) => (b.onclick = () => { const on = b.getAttribute("aria-expanded") !== "true"; chips.forEach((c) => c.setAttribute("aria-expanded", c === b && on)); b.classList.add("seen"); told.hidden = !on; if (!on) return; const [, en, ...rest] = rows[i]; told.replaceChildren(); for (const c of rest) { const p = document.createElement("p"); p.append(...[...c.childNodes].map((n) => n.cloneNode(true))); told.append(p); } if (en && lang === "sl") told.insertAdjacentHTML("beforeend", `<small>${L("angleško", "")}: ${en.innerHTML}</small>`); chips.at(-1).after(told); let at = b; while (at.nextElementSibling?.classList.contains("term") && at.nextElementSibling.offsetTop === b.offsetTop) at = at.nextElementSibling; at.after(told); }));
    (table.closest(".wide") || table).replaceWith(box);
  }
  // worked examples: one step at a time
  for (const p of $$(":scope > p", text)) {
    if (!/^(Reši z mano|Do it with me)/.test($("strong", p)?.textContent || "")) continue;
    const parts = []; let seen = false;
    for (let n = p.nextElementSibling; n && !/^H[1-4]$|^HR$|^DETAILS$|^FOOTER$/.test(n.tagName) && !(n.tagName === "P" && n.firstElementChild?.tagName === "STRONG" && n.textContent.trim().startsWith(n.firstElementChild.textContent) && !seen === false && !/^\d/.test(n.textContent)); n = n.nextElementSibling) { if (n.tagName === "OL") { seen = true; parts.push(...n.children); } else if (seen) parts.push(n); }
    if (parts.length < 3) continue;
    const more = document.createElement("div"); more.className = "more-steps"; let at = 1; parts.slice(1).forEach((x) => x.classList.add("later"));
    more.innerHTML = `<button class="btn" type="button"></button><button class="btn plain" type="button">${L("Pokaži vse", "Show all")}</button>`; const last = parts.at(-1), host = last.tagName === "LI" ? last.parentElement : last; host.after(more);
    const [one, all] = $$("button", more), say = () => { one.innerHTML = `${L("Naslednji korak", "Next step")} <small>${at}/${parts.length}</small>`; if (at >= parts.length) more.remove(); };
    one.onclick = () => { do { parts[at].classList.remove("later"); parts[at].classList.add("come"); at++; } while (at < parts.length && parts[at].tagName !== "LI" && parts[at - 1].tagName === "LI"); say(); const r = more.getBoundingClientRect(); if (r.bottom > innerHeight - 90) scrollBy({ top: r.bottom - innerHeight + 130, behavior: calmly() ? "auto" : "smooth" }); };
    all.onclick = () => { parts.forEach((x) => x.classList.remove("later")); more.remove(); }; say();
  }
}
