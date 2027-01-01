"use strict";
/* Guided lessons: one small idea on a screen, answered right there. Content: kartice/, built by tools/pages.py. */
let CARDS = {};
const cardDone = (id) => isDone(`k/${id}`);
const LEARN = { id: null, queue: [], at: 0, right: 0, asked: 0, missed: new Set(), ready: null };
const shuffled = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tex = (s, block) => `<${block ? "div" : "span"} class="tex">${esc(s)}</${block ? "div" : "span"}>`;
const draw = (el) => { for (const x of $$(".tex", el)) if (!$(".katex", x)) katex.render((x.closest(".opt, .tile, h1") ? "\\displaystyle " : "") + x.textContent, x, { displayMode: x.tagName === "DIV", throwOnError: false, strict: false }); };
const number = (s) => { const t = String(s).replace(/\s/g, "").replace(/,/g, ".").replace(/[−–]/g, "-"); const m = t.match(/^(-?\d+(?:\.\d+)?)(?:[/:](-?\d+(?:\.\d+)?))?$/); return m ? +m[1] / (m[2] === undefined ? 1 : +m[2]) : NaN; };

function pageLearn(id) {
  const l = CARDS[id];
  if (!l) return lost();
  document.title = `${l.title.replace(/<[^>]+>/g, "")} · Faks`;
  const saved = +P.at[`k/${id}`] || 0, start = !cardDone(id) && saved < l.cards.length ? saved : 0;
  Object.assign(LEARN, { id, queue: l.cards.map((_, i) => i), at: start, right: 0, asked: 0, missed: new Set() });
  view.innerHTML = `<div class="learn"><header><button class="x" data-act="leave" aria-label="${L("Zapri lekcijo", "Close the lesson")}">${icon("close")}</button><div class="bar" role="progressbar" aria-label="${L("Napredek", "Progress")}"><i></i></div></header>
    <div class="stage"></div><footer class=""><div class="told" aria-live="polite"></div><div class="acts"></div></footer></div>`;
  $(".stage").onkeydown = (e) => { if (e.target.tagName !== "INPUT") return; if (e.key === "Enter") { e.preventDefault(); LEARN.ready?.(); } else if (e.key === "Escape") ACT.leave(); };
  keys = learnKeys;
  card();
}
const leaveTo = () => { const l = CARDS[LEARN.id]; return META.days[today()]?.some((b) => b.cards.includes(LEARN.id)) ? "#/" : `#/${l.page.split("/")[0]}`; };

function card() {
  const l = CARDS[LEARN.id], n = LEARN.queue[LEARN.at], c = l.cards[n], stage = $(".stage"), foot = $(".learn footer"), again = LEARN.at >= l.cards.length;
  const part = LEARN.at / LEARN.queue.length;
  $(".bar i").style.transform = `scaleX(${part})`; $(".bar").setAttribute("aria-valuenow", Math.round(part * 100));
  if (LEARN.at < l.cards.length && !cardDone(LEARN.id)) { P.at[`k/${LEARN.id}`] = String(LEARN.at); keep(); }
  foot.className = ""; $(".told").innerHTML = ""; LEARN.number = null;
  if (!c) return finished();
  const box = document.createElement("section"); box.className = "card"; box.tabIndex = -1;
  const title = c.say || c.ask || c.steps || c.match || c.build;
  box.innerHTML = `${again ? `<p class="again">${icon("again")}${L("Še enkrat, zdaj gre", "Once more")}</p>` : ""}<h1>${title}</h1>${c.text ? `<p class="t">${c.text}</p>` : ""}<div class="body"></div>`;
  stage.replaceChildren(box); draw(box); stage.scrollTop = 0; scrollTo(0, 0); box.focus({ preventScroll: true });
  const body = $(".body", box);
  if (c.say) say(c, body); else if (c.steps) steps(c, body); else if (c.pick) pick(c, body); else if (c.match) match(c, body); else if (c.build) build(c, body); else if (c.type !== undefined) type(c, body);
}
/* the one button at the bottom */
function act(text, run, on = true, second) {
  $(".acts").innerHTML = `${second ? `<button class="btn second">${second[0]}</button>` : ""}<button class="btn main go-on" ${on ? "" : "disabled"}>${text}</button>`;
  $(".go-on").onclick = run; if (second) $(".second").onclick = second[1];
  LEARN.ready = () => { const b = $(".go-on"); if (b && !b.disabled) b.click(); };
}
const on = () => { LEARN.at++; card(); };
function tell(kind, title, text) {
  const f = $(".learn footer"); f.className = kind;
  $(".told").innerHTML = `<b>${icon(kind === "good" ? "check" : "hintmark")}${title}</b>${text ? `<p>${text}</p>` : ""}`; draw($(".told"));
}
const PRAISE = ["Prav!", "Tako je!", "Točno!", "Odlično!"];
function good(c) {
  const n = LEARN.queue[LEARN.at]; LEARN.asked++; if (!LEARN.missed.has(n)) LEARN.right++;
  tell("good", L(PRAISE[LEARN.asked % PRAISE.length], "Right!"), c.why); act(L("Naprej", "Continue"), on);
}
function miss(c, why, retry) {
  const n = LEARN.queue[LEARN.at];
  if (!LEARN.missed.has(n)) { LEARN.missed.add(n); LEARN.queue.push(n); } // comes back once more at the end
  tell("bad", L("Še ne", "Not yet"), why || c.hint || ""); act(L("Poskusi znova", "Try again"), retry);
}
const calm = () => { $(".learn footer").className = ""; $(".told").innerHTML = ""; };
const help = (c) => (c.hint ? [L("Namig", "Hint"), () => tell("tip", L("Namig", "Hint"), c.hint)] : null);

function say(c, body) {
  if (c.math) { body.innerHTML = `<div class="formula">${tex(c.math, true)}</div>`; draw(body); }
  if (!c.lab) return act(L("Razumem", "Got it"), on);
  act(L("Naprej", "Continue"), on, false, [L("Preskoči", "Skip"), on]);
  LAB[c.lab.kind](c.lab, body, () => { if ($(".learn footer").className === "good") return; tell("good", L("Vidiš?", "See?"), c.lab.done); act(L("Naprej", "Continue"), on); });
}
function steps(c, body) {
  body.innerHTML = `${c.start ? `<div class="formula">${tex(c.start, true)}</div>` : ""}<ol class="walk"></ol>`; draw(body);
  let i = 0;
  const more = () => {
    const s = c.list[i++], li = document.createElement("li"); li.innerHTML = `<p>${s.do}</p>${s.math ? tex(s.math, true) : ""}`; $(".walk", body).append(li); draw(li);
    if (i > 1) li.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    act(i < c.list.length ? L("Naslednji korak", "Next step") : L("Razumem", "Got it"), i < c.list.length ? more : on);
  };
  act(L("Pokaži prvi korak", "Show the first step"), more);
}
function pick(c, body) {
  const all = LEARN.at >= CARDS[LEARN.id].cards.length ? shuffled(c.pick) : c.pick; let chosen = null;
  const words = all.every((o) => !/class="tex"/.test(o.a));
  body.innerHTML = `<div class="options ${words ? "words" : ""}" role="group">${all.map((o, i) => `<button class="opt" aria-pressed="false"><kbd>${i + 1}</kbd><span>${o.a}</span></button>`).join("")}</div>`; draw(body);
  const bs = $$(".opt", body);
  const check = () => {
    bs.forEach((b) => (b.disabled = true));
    if (all[chosen].ok) { bs[chosen].classList.add("right"); good(c); }
    else { bs[chosen].classList.add("wrong"); miss(c, all[chosen].why, () => { const w = bs[chosen]; w.classList.remove("wrong"); w.classList.add("out"); bs.forEach((b) => { b.disabled = b.classList.contains("out"); b.setAttribute("aria-pressed", "false"); }); chosen = null; calm(); ask(); }); }
  };
  const ask = () => act(L("Preveri", "Check"), check, chosen !== null, help(c));
  bs.forEach((b, i) => (b.onclick = () => { chosen = i; bs.forEach((x) => x.setAttribute("aria-pressed", x === b)); ask(); }));
  LEARN.number = (n) => bs[n - 1] && !bs[n - 1].disabled && bs[n - 1].click();
  ask();
}
function type(c, body) {
  body.innerHTML = `<label class="entry"><input inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${L("Tvoj odgovor", "Your answer")}" placeholder="?"><small>${/\//.test(c.type) ? L("Ulomek napiši s poševnico, na primer 3/4.", "Write a fraction with a slash, for example 3/4.") : L("Napiši število.", "Write a number.")}</small></label>`;
  const input = $("input", body), want = number(c.type);
  const ask = () => act(L("Preveri", "Check"), check, !!input.value.trim(), help(c));
  const check = () => {
    const got = number(input.value);
    if (Number.isNaN(got)) { tell("tip", L("Tega ne znam prebrati", "I can't read this"), /\//.test(c.type) ? L("Napiši samo število ali ulomek, na primer 7/3.", "Write only a number or a fraction, for example 7/3.") : L("Napiši samo število.", "Write only a number.")); return; }
    if (Math.abs(got - want) < (/\./.test(input.value.replace(",", ".")) ? 0.006 : 1e-9)) { input.disabled = true; body.firstChild.classList.add("right"); good(c); return; }
    const near = Object.entries(c.wrong || {}).find(([k]) => Math.abs(number(k) - got) < 1e-9);
    input.disabled = true; body.firstChild.classList.add("wrong");
    miss(c, near?.[1], () => { body.firstChild.classList.remove("wrong"); input.disabled = false; input.select(); input.focus(); calm(); ask(); });
  };
  input.oninput = () => { if ($(".learn footer").className) calm(); ask(); };
  ask(); input.focus({ preventScroll: true });
}
function match(c, body) {
  const left = shuffled(c.pairs.map((_, i) => i)), right = shuffled(left); let a = null, b = null, slips = 0, found = 0;
  const col = (ids, k) => `<div>${ids.map((i) => `<button class="opt" data-k="${k}" data-i="${i}" aria-pressed="false"><span>${c.pairs[i][k]}</span></button>`).join("")}</div>`;
  body.innerHTML = `<div class="pairs">${col(left, 0)}${col(right, 1)}</div>`; draw(body);
  act(L("Naprej", "Continue"), on, false);
  const tried = () => {
    const [x, y] = [a, b]; a = b = null;
    const ok = c.pairs[x.dataset.i][1] === c.pairs[y.dataset.i][1];
    for (const z of [x, y]) { z.setAttribute("aria-pressed", "false"); z.classList.add(ok ? "right" : "wrong"); if (ok) z.disabled = true; else setTimeout(() => z.classList.remove("wrong"), 500); }
    if (!ok) { slips++; return; }
    if (++found === c.pairs.length) { if (slips > 1) { const n = LEARN.queue[LEARN.at]; if (!LEARN.missed.has(n)) { LEARN.missed.add(n); LEARN.queue.push(n); } } good({ why: slips > 1 ? L("Pare še enkrat ponoviš na koncu.", "You'll see these pairs once more at the end.") : "" }); }
  };
  body.onclick = (e) => { const t = e.target.closest(".opt"); if (!t || t.disabled) return; const old = t.dataset.k === "0" ? a : b; old?.setAttribute("aria-pressed", "false"); if (old === t) { if (t.dataset.k === "0") a = null; else b = null; return; } t.setAttribute("aria-pressed", "true"); if (t.dataset.k === "0") a = t; else b = t; if (a && b) tried(); };
}
function build(c, body) {
  const tiles = shuffled([...c.answer, ...(c.extra || [])].map((t, i) => [t, i])); let line = [];
  body.innerHTML = `<div class="line-up" aria-label="${L("Tvoj izraz", "Your expression")}"></div><div class="tiles">${tiles.map(([t, i]) => `<button class="tile" data-i="${i}">${t}</button>`).join("")}</div>`; draw(body);
  const text = (i) => tiles.find((t) => t[1] === i)[0], up = $(".line-up", body);
  const show = () => { up.innerHTML = line.map((i) => `<button class="tile" data-i="${i}">${text(i)}</button>`).join("") || `<span>${L("Tapni ploščice v pravem vrstnem redu.", "Tap the tiles in the right order.")}</span>`; draw(up); $$(".tiles .tile", body).forEach((b) => (b.disabled = line.includes(+b.dataset.i))); ask(); };
  const ask = () => act(L("Preveri", "Check"), check, line.length > 0, help(c));
  const check = () => {
    const mine = line.map(text).join("|"); up.classList.toggle("wrong", false);
    if ([c.answer, ...(c.also || [])].some((a) => a.join("|") === mine)) { up.classList.add("right"); body.onclick = null; good(c); return; }
    up.classList.add("wrong"); miss(c, c.hint || (line.length < c.answer.length ? L("Nekaj še manjka.", "Something is missing.") : line.length > c.answer.length ? L("Kakšna ploščica je odveč.", "There is a tile too many.") : L("Število ploščic je pravo, ena pa je napačna ali na napačnem mestu.", "The number of tiles is right, but one is wrong or in the wrong place.")), () => { up.classList.remove("wrong"); calm(); ask(); });
  };
  body.onclick = (e) => { const t = e.target.closest(".tile"); if (!t || t.disabled || $(".learn footer").className === "bad") return; if ($(".learn footer").className) calm(); const i = +t.dataset.i; line = t.parentElement === up ? line.filter((x) => x !== i) : [...line, i]; show(); };
  show();
}
function finished() {
  const l = CARDS[LEARN.id], id = LEARN.id, ids = Object.keys(CARDS).filter((x) => x.split("-")[0] === id.split("-")[0]);
  setDone(`k/${id}`, true); delete P.at[`k/${id}`]; keep();
  const todayIds = (META.days[today()] || []).flatMap((b) => b.cards), list = todayIds.includes(id) ? todayIds : ids, next = list.find((x) => !cardDone(x));
  $(".bar i").style.transform = "scaleX(1)";
  const box = document.createElement("section"); box.className = "card end-card";
  box.innerHTML = `${trail(list.map(guided))}<h1>${next ? L("Lekcija je za tabo", "Lesson done") : todayIds.includes(id) ? L("Za danes je to vse", "That's all for today") : L("Lekcija je za tabo", "Lesson done")}</h1>
    <p class="t">${l.goal}</p><p class="t"><b>${L(`${LEARN.right} od ${LEARN.asked - LEARN.missed.size} v prvem poskusu.`, `${LEARN.right} of ${LEARN.asked - LEARN.missed.size} on the first try.`)}</b>${LEARN.missed.size ? ` ${L("Druge imaš zdaj tudi za sabo.", "You got the others too.")}` : ""}</p>`;
  $(".stage").replaceChildren(box); draw(box);
  if (next) act(`${L("Naslednja", "Next")}: ${CARDS[next].title}`, () => { clicked = true; location.hash = `#/u/${next}`; }, true, [L("Dovolj za zdaj", "Enough for now"), () => { clicked = true; location.hash = "#/"; }]);
  else act(L("Zapri", "Close"), () => { clicked = true; location.hash = leaveTo(); });
}
/* lessons as circles on a line: [{ href, title, done }] */
const guided = (x) => ({ href: `#/u/${x}`, title: CARDS[x].title, done: cardDone(x) });
function trail(items, link) {
  const now = items.find((x) => !x.done);
  return `<ol class="trail" style="--n:${items.length}">${items.map((x, i) => `<li class="${x.done ? "done" : x === now ? "now" : ""}">${link ? `<a href="${x.href}">` : "<span>"}<i>${x.done ? icon("check") : i + 1}</i><b>${x.title}</b>${link ? "</a>" : "</span>"}</li>`).join("")}</ol>`;
}
ACT.leave = () => { clicked = true; location.hash = leaveTo(); };
const learnKeys = (e) => {
  if (e.key === "Escape") ACT.leave();
  else if (e.key === "Enter" && !(e.target.closest("button, a") && !e.target.closest(".opt[aria-pressed=true]"))) { e.preventDefault(); LEARN.ready?.(); }
  else if (/^[1-9]$/.test(e.key) && !/INPUT/.test(e.target.tagName)) LEARN.number?.(+e.key);
};

/* ---------- things to drag ---------- */
const svg = (w, h, inner) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`;
const slider = (min, max, step, value, name) => `<input class="slide" type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${name}">`;
const frac = (a, b) => `\\frac{${a}}{${b}}`;
const dec = (x, n = 1) => { const r = +x.toFixed(n); return String(r === 0 ? 0 : r).replace(".", ",").replace("-", "−"); };
const pieces = (x, y, w, h, n, full, cls = "") => Array.from({ length: n }, (_, i) => `<rect class="${i < full ? `full ${cls}` : "none"}" x="${x + (i * w) / n + 1.5}" y="${y}" width="${w / n - 3}" height="${h}" rx="${Math.min(8, w / n / 5)}"/>`).join("");
const LAB = {
  bar(c, el, won) {
    el.innerHTML = `<div class="lab"><div class="out"></div><div class="pic"></div>${slider(1, 6, 1, 1, L("Na koliko kosov", "How many pieces"))}<p class="task">${c.task}</p></div>`; draw(el);
    const s = $("input", el), go = () => { const k = +s.value; $(".pic", el).innerHTML = svg(560, 96, pieces(0, 4, 560, 88, c.d * k, c.n * k)); $(".out", el).innerHTML = tex(k === 1 ? frac(c.n, c.d) : `${frac(c.n, c.d)}=${frac(c.n * k, c.d * k)}`, true); draw(el); if (k === c.goal) won(); };
    s.oninput = go; go();
  },
  add(c, el, won) {
    const [a, b] = [c.a, c.b];
    el.innerHTML = `<div class="lab"><div class="pic"></div><div class="out"></div>${slider(2, 8, 1, 2, L("Število kosov", "Number of pieces"))}<p class="task">${c.task}</p></div>`; draw(el);
    const s = $("input", el), go = () => {
      const n = +s.value, x = (a[0] * n) / a[1], y = (b[0] * n) / b[1], ok = Number.isInteger(x) && Number.isInteger(y), w = 560;
      const row = (top, f, cls) => `<rect class="none" x="1.5" y="${top}" width="${w - 3}" height="58" rx="8"/><rect class="full ${cls}" x="1.5" y="${top}" width="${(w * f[0]) / f[1] - 3}" height="58" rx="8"/>${Array.from({ length: n - 1 }, (_, i) => `<line class="cut" x1="${((i + 1) * w) / n}" x2="${((i + 1) * w) / n}" y1="${top - 3}" y2="${top + 61}"/>`).join("")}`;
      $(".pic", el).innerHTML = svg(w, 138, row(5, a, "") + row(75, b, "two"));
      $(".out", el).innerHTML = ok ? tex(`${frac(x, n)}+${frac(y, n)}=${frac(x + y, n)}`, true) : `<p>${L(`${many(n, ["kos", "kosa", "kosi", "kosov"], ["", ""])}: rezi se ne ujamejo z obema.`, `${n} pieces: the cuts don't fit both.`)}</p>`; draw(el); if (ok) won();
    };
    s.oninput = go; go();
  },
  tangent(c, el, won) {
    const exp = c.f === "exp", f = exp ? Math.exp : (x) => x * x, d = exp ? Math.exp : (x) => 2 * x, X = exp ? [-2.2, 1.9] : [-2.6, 2.6], Y = exp ? [-0.8, 6.2] : [-1.2, 6.2], W = 560, H = 330;
    const px = (x) => ((x - X[0]) / (X[1] - X[0])) * W, py = (y) => H - ((y - Y[0]) / (Y[1] - Y[0])) * H; let moved = 0;
    const curve = Array.from({ length: 121 }, (_, i) => { const x = X[0] + (i * (X[1] - X[0])) / 120; return `${i ? "L" : "M"}${px(x).toFixed(1)} ${py(f(x)).toFixed(1)}`; }).join("");
    el.innerHTML = `<div class="lab"><div class="out read2"></div><div class="pic">${svg(W, H, `<line class="axis" x1="0" x2="${W}" y1="${py(0)}" y2="${py(0)}"/><line class="axis" x1="${px(0)}" x2="${px(0)}" y1="0" y2="${H}"/><path class="curve" d="${curve}"/><line class="touch-line"/><circle class="halo" r="20"/><circle class="dot" r="10"/>`)}</div>${slider(exp ? -1.8 : -2.4, exp ? 1.7 : 2.4, 0.1, exp ? -1 : -1, L("Lega točke", "Position of the point"))}<p class="task">${c.task}</p></div>`; draw(el);
    const s = $("input", el), fig = $(".fig", el), line = $(".touch-line", el);
    const go = () => {
      const x = +s.value, y = f(x), m = d(x), k = 1.5 / Math.sqrt(1 + (m * (H / W) * ((X[1] - X[0]) / (Y[1] - Y[0]))) ** 2);
      for (const o of $$(".dot, .halo", el)) { o.setAttribute("cx", px(x)); o.setAttribute("cy", py(y)); }
      line.setAttribute("x1", px(x - k)); line.setAttribute("y1", py(y - m * k)); line.setAttribute("x2", px(x + k)); line.setAttribute("y2", py(y + m * k));
      $(".out", el).innerHTML = `<div><small>x</small><b>${dec(x)}</b></div>${exp ? `<div><small>${L("višina", "height")}</small><b>${dec(y, 2)}</b></div>` : ""}<div class="hot"><small>${L("naklon", "slope")}</small><b>${dec(m, exp ? 2 : 1)}</b></div>`;
      if (exp ? moved > 8 : Math.abs(m - c.goal) < 0.01) won();
    };
    s.oninput = () => { moved++; go(); };
    const drag = (e) => { const r = fig.getBoundingClientRect(), v = X[0] + ((e.clientX - r.left) / r.width) * (X[1] - X[0]); s.value = v; s.dispatchEvent(new Event("input")); };
    fig.onpointerdown = (e) => { fig.setPointerCapture(e.pointerId); drag(e); }; fig.onpointermove = (e) => { if (fig.hasPointerCapture(e.pointerId)) drag(e); };
    go();
  },
  slice(c, el, won) {
    const W = 560, H = 290, px = (x) => ((x + 2.2) / 4.4) * W, py = (y) => H - 14 - (y / 13) * (H - 24);
    el.innerHTML = `<div class="lab"><div class="out"></div><div class="pic"></div>${slider(1, 5, 1, 1, "y")}<p class="task">${c.task}</p></div>`; draw(el);
    const s = $("input", el), line = (k) => Array.from({ length: 89 }, (_, i) => { const x = -2.2 + i * 0.05; return `${i ? "L" : "M"}${px(x).toFixed(1)} ${py(k * x * x).toFixed(1)}`; }).join("");
    const go = () => { const k = +s.value; $(".pic", el).innerHTML = svg(W, H, `<line class="axis" x1="0" x2="${W}" y1="${py(0)}" y2="${py(0)}"/><line class="axis" x1="${px(0)}" x2="${px(0)}" y1="0" y2="${H}"/>${[1, 2, 3, 4, 5].map((n) => `<path class="ghost" d="${line(n)}"/>`).join("")}<path class="curve hot" d="${line(k)}"/>`); $(".out", el).innerHTML = tex(`y=${k}\\qquad x^2y=${k === 1 ? "" : k}x^2`, true); draw(el); if (k === c.goal) won(); };
    s.oninput = go; go();
  },
  strips(c, el, won) {
    const W = 560, H = 300, f = (x) => 3 * x * x + 1, px = (x) => 20 + (x / 2.15) * (W - 30), py = (y) => H - 24 - (y / 14) * (H - 34);
    el.innerHTML = `<div class="lab"><div class="out read2"></div><div class="pic"></div>${slider(2, 60, 1, 4, L("Število pasov", "Number of strips"))}<p class="task">${c.task}</p></div>`; draw(el);
    const s = $("input", el), curve = Array.from({ length: 87 }, (_, i) => { const x = i * 0.025; return `${i ? "L" : "M"}${px(x).toFixed(1)} ${py(f(x)).toFixed(1)}`; }).join("");
    const go = () => {
      const n = +s.value, w = 2 / n; let sum = 0, bars = "";
      for (let i = 0; i < n; i++) { const x = i * w, y = f(x); sum += y * w; bars += `<rect class="strip" x="${px(x)}" y="${py(y)}" width="${px(x + w) - px(x)}" height="${py(0) - py(y)}"/>`; }
      $(".pic", el).innerHTML = svg(W, H, `${bars}<line class="axis" x1="0" x2="${W}" y1="${py(0)}" y2="${py(0)}"/><line class="axis" x1="${px(0)}" x2="${px(0)}" y1="0" y2="${H}"/><path class="curve" d="${curve}"/><text x="${px(0) + 6}" y="${H - 5}">0</text><text x="${px(2) - 4}" y="${H - 5}">2</text>`);
      $(".out", el).innerHTML = `<div><small>${L("pasov", "strips")}</small><b>${n}</b></div><div class="hot"><small>${L("vsota", "sum")}</small><b>${dec(sum, 2)}</b></div>`; if (n >= c.goal) won();
    };
    s.oninput = go; go();
  },
};
