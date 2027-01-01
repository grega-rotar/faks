// Maths, diagrams, what is done, and the day on the start page. Progress stays in this browser.
const KEY = "faks-pages";
let done = {};
try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch {} };
const $ = (s) => document.querySelector(s), all = (s) => document.querySelectorAll(s);

for (const el of all(".tex")) {
  katex.render(el.textContent, el, { displayMode: el.tagName === "DIV", throwOnError: false, strict: false });
}
// a formula wider than the text scrolls by itself
function fit() {
  const inline = [...all("span.tex")].filter((el) => !el.closest("table"));
  for (const el of inline) el.classList.remove("long");
  const long = inline.filter((el) => {
    const box = el.closest("p, li, summary, h1, h2, h3, h4, blockquote, main");
    return el.getBoundingClientRect().right > box.getBoundingClientRect().right + 1;
  });
  for (const el of long) el.classList.add("long");
}
fit();
document.fonts.ready.then(fit);
addEventListener("resize", fit);
document.addEventListener("toggle", fit, true);
if (window.mermaid) {
  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "neutral", fontFamily: "Schibsted Grotesk, sans-serif" });
  document.fonts.ready.then(() => mermaid.run());
}

function marks() {
  for (const a of all("a[data-page]")) a.classList.toggle("done", !!done[a.dataset.page]);
  for (const c of all(".card")) {
    const links = [...c.querySelectorAll("a[data-page]")];
    c.querySelector(".left").textContent = `${links.filter((a) => done[a.dataset.page]).length} od ${links.length} lekcij`;
  }
}
marks();

const main = $("main[data-page]"), button = $("#done");
if (button) {
  const show = () => { const on = !!done[main.dataset.page]; button.classList.toggle("on", on); button.textContent = on ? "Končano ✓" : "Označi kot končano"; };
  button.onclick = () => { done[main.dataset.page] = !done[main.dataset.page]; save(); show(); marks(); };
  show();
}
if (main) all(".tick input").forEach((box, i) => {
  const id = `${main.dataset.page}#${i}`;
  box.checked = !!done[id];
  box.onchange = () => { done[id] = box.checked; save(); };
});
const menu = $(".menu");
if (menu && matchMedia("(max-width: 60rem)").matches) menu.open = false;
$(".menu a[aria-current]")?.scrollIntoView({ block: "nearest" });

if ($("#free")) {
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = new Date(); today.setHours(12, 0, 0, 0);
  let day = new Date(today);
  const show = () => {
    let found = false;
    for (const el of all(".day[data-day]")) { const on = el.dataset.day === iso(day); el.classList.toggle("on", on); found ||= on; }
    $("#free").classList.toggle("on", !found);
    $("#date").textContent = (iso(day) === iso(today) ? "Danes, " : "") + day.toLocaleDateString("sl-SI", { weekday: "long", day: "numeric", month: "long" });
  };
  const move = (n) => { day.setDate(day.getDate() + n); show(); };
  $("#prev").onclick = () => move(-1);
  $("#later").onclick = () => move(1);
  $("#now").onclick = () => { day = new Date(today); show(); };
  show();
  const next = [...all(".card")].find((c) => c.dataset.exam >= iso(today));
  if (next) {
    const n = Math.round((new Date(next.dataset.exam + "T12:00") - today) / 864e5);
    const days = n % 100 === 1 ? "dan" : n % 100 === 2 ? "dneva" : n % 100 === 3 || n % 100 === 4 ? "dnevi" : "dni";
    $("#next").textContent = n ? `${next.querySelector("b").textContent}: še ${n} ${days}` : `${next.querySelector("b").textContent}: danes`;
    next.open = true;
  }
}
