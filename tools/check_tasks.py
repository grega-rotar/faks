# /// script
# requires-python = ">=3.11"
# dependencies = ["pyyaml", "sympy"]
# ///
"""Check the guided problems:  uv run tools/check_tasks.py [mat/2 ...]

Works every answer out again from `check` (sympy) and compares it with what the app itself accepts (html/assets/math.js).
The start of a topic is checked the same way, and every formula is drawn once with KaTeX.
"""
import ast
import json
import re
import subprocess
import sys
from pathlib import Path

import sympy as sp
import yaml

ROOT = Path(__file__).resolve().parent.parent
SEEDS = (0.37, 0.83, 1.19, 0.61)
bad, ask, old = [], [], []    # old: topics without a start
NAMES = {**{n: getattr(sp, n) for n in dir(sp) if not n.startswith("_")}, **{c: sp.Symbol(c, positive=True) for c in "abcdfghjklmnpqrstuvxyABCDFGHJKLMPRTUVWXYZ"},
         **{g: sp.Symbol(g, positive=True) for g in ("phi", "theta", "alpha", "beta", "omega", "rho", "eps", "mu")}, "lam": sp.Symbol("lambda", positive=True), "z": sp.Symbol("z"), "w": sp.Symbol("w"), "i": sp.I, "e": sp.E}


def run(code, real):
    """The value of a check. z is real where the topic has no complex numbers."""
    space = {**NAMES, **({"z": sp.Symbol("z", positive=True), "w": sp.Symbol("w", positive=True)} if real else {})}
    tree = ast.parse(code.strip())
    last = ast.Expression(tree.body.pop().value)
    exec(compile(tree, "check", "exec"), space)
    v = eval(compile(last, "check", "eval"), space)
    return list(v) if isinstance(v, (tuple, list, sp.MatrixBase, sp.Tuple, set, frozenset, sp.FiniteSet)) else [v]


def numbers(values):
    """The check at a few points, for the app to compare with its answer."""
    values = [sp.sympify(v) for v in values]
    letters = sorted(set().union(*(v.free_symbols for v in values)), key=str)
    out = []
    for s in SEEDS:
        at = {x: s * (1 + 0.31 * i) + 0.07 * (i % 4) for i, x in enumerate(letters)}
        out.append({"at": {str(k): v for k, v in at.items()}, "is": [[float(sp.re(n)), float(sp.im(n))] for n in (complex(sp.N(v.subs(at))) for v in values)]})
    return out


def tex(at, *texts):
    """Every formula of a text, to be drawn by the browser's own KaTeX."""
    for text in filter(None, map(str, texts)):
        found = re.findall(r"\$\$(.+?)\$\$|\$(.+?)\$", text, re.S)
        if "$" in re.sub(r"\$\$.+?\$\$|\$.+?\$", "", text, flags=re.S):
            bad.append(f"{at}: a $ without its pair: {text[:60]}")
        if text.count("**") % 2:
            bad.append(f"{at}: ** without its pair: {text[:60]}")
        ask.extend({"at": at, "tex": block or line} for block, line in found)


def check_steps(where, work, topic):
    for n, s in enumerate(work.get("steps") or [], 1):
        at = f"{where} step {n}"
        unknown = set(s) - {"say", "line", "answer", "also", "scale", "set", "hint", "wrong", "why", "more", "check", "pick"}
        if unknown or not s.get("say"):
            bad.append(f"{at}: {'unknown ' + str(unknown) if unknown else 'no say'}")
        tex(at, *(s.get(k) for k in ("say", "hint", "why", "more")), *(s.get("wrong") or {}).values(), *(o.get(k) for o in s.get("pick") or [] for k in ("a", "why")))
        if s.get("line"):
            tex(at, f"${s['line'].replace('@', 'x')}$")
        if "pick" in s:
            if sum(bool(o.get("ok")) for o in s["pick"]) != 1 or any(not o.get("ok") and not o.get("why") for o in s["pick"]):
                bad.append(f"{at}: one right choice, and a why for every wrong one")
        elif "answer" in s:
            if s.get("line", "").count("@") != 1:
                bad.append(f"{at}: line needs exactly one @")
            if not s.get("hint"):
                bad.append(f"{at}: no hint")
            if len(str(s["answer"])) > 60:
                bad.append(f"{at}: too long to type, split it")
            try:
                values = numbers(run(str(s["check"]), "i" not in topic.get("keys", [])))
            except KeyError:
                values = None
                bad.append(f"{at}: no check")
            except Exception as e:  # noqa: BLE001
                values = None
                bad.append(f"{at}: check fails: {type(e).__name__} {e}")
            ask.append({"at": at, "answer": str(s["answer"]), "values": values, "wrong": [str(k) for k in s.get("wrong") or {}], "also": [str(a) for a in s.get("also", [])], "scale": bool(s.get("scale")), "set": bool(s.get("set")), "line": s["line"]})
        elif "@" in s.get("line", ""):
            bad.append(f"{at}: line has @ but there is no answer")


def check_figure(where, work):
    fig = work.get("figure")
    if not fig:
        return
    tex(f"{where} figure", fig.get("note"), (fig.get("slide") or {}).get("label"))
    flat = 3 if len(fig.get("box", [])) == 6 else 2
    if len(fig.get("box", [])) not in (4, 6):
        bad.append(f"{where}: figure box needs 4 or 6 numbers")
    for n, item in enumerate(fig.get("items", []), 1):
        kind = next((k for k in ("surface", "curve", "point", "arrow", "area") if k in item), None)
        if not kind:
            bad.append(f"{where} figure item {n}: unknown kind")
            continue
        if item.get("after", 0) > len(work.get("steps") or []):
            bad.append(f"{where} figure item {n}: after {item['after']}, but there are {len(work.get('steps') or [])} steps")
        vars_ = {"surface": ["u", "v"], "curve": ["t"], "area": ["t"]}.get(kind, [])
        for key in [kind] + (["at"] if kind == "arrow" else []):
            ask.append({"at": f"{where} figure item {n}", "figure": str(item.get(key, "")), "size": flat, "vars": vars_ + ([fig["slide"]["name"]] if fig.get("slide") else []), "ends": [str(x) for v in vars_ for x in item.get(v, ["?"])]})


wanted = sys.argv[1:]
for file in sorted(ROOT.glob("naloge/*/*.yaml")):
    name = f"{file.parent.name}/{file.stem}"
    if wanted and name not in wanted:
        continue
    text = file.read_text()
    topic = yaml.safe_load(text)
    if topic.get("id") != f"{file.parent.name}-{file.stem}":
        bad.append(f"{name}: id must be {file.parent.name}-{file.stem}")
    for k in ("title", "goal", "page", "tasks"):
        if not topic.get(k):
            bad.append(f"{name}: no {k}")
    for word in re.findall(r"(?<!\w)(?:si|nisi|boš) (?:\w+ )?\w+(?:al|il|el|šel)(?!\w)|(?<!\w)(?:[Pp]ozabil|sam|sama)(?!\w)", text):
        bad.append(f"{name}: wording with a gender: {word}")
    unknown = set(topic) - {"id", "title", "goal", "page", "keys", "start", "tasks"}
    if unknown:
        bad.append(f"{name}: unknown {unknown}")
    tex(name, *(topic.get(k) for k in ("title", "goal")))
    start = topic.get("start")
    if start:
        where = f"{name} start"
        if set(start) - {"about", "steps", "figure"} or not start.get("about"):
            bad.append(f"{where}: needs about and steps, a figure if it helps, nothing else")
        if not 4 <= len(start.get("steps") or []) <= 9:
            bad.append(f"{where}: 4 to 9 steps")
        tex(where, start.get("about"))
        check_steps(where, start, topic)
        check_figure(where, start)
    for tn, task in enumerate(topic.get("tasks", []), 1):
        where = f"{name} task {tn}"
        for k in ("paper", "name", "ask", "idea", "steps", *(["written"] if start else [])):
            if not task.get(k):
                bad.append(f"{where}: no {k}")
        unknown = set(task) - {"paper", "pts", "name", "ask", "plain", "idea", "figure", "final", "steps", "written"}
        if unknown:
            bad.append(f"{where}: unknown {unknown}")
        tex(where, *(task.get(k) for k in ("name", "ask", "plain", "idea", "written")))
        check_steps(where, task, topic)
        if task.get("final"):
            tex(f"{where} final", f"${task['final']['line'].replace('@', 'x')}$")
            ask.append({"at": f"{where} final", "answer": str(task["final"]["answer"]), "values": None, "wrong": [], "also": [str(a) for a in task["final"].get("also", [])], "scale": False, "set": False, "line": task["final"]["line"]})
        check_figure(where, task)
    if not start:
        old.append(name)

NODE = """
import "%s";
import { createRequire } from "node:module";
const katex = createRequire("%s")("./katex.min.js");
const ask = JSON.parse(await new Response(process.stdin).text()), out = [];
const list = (n) => (n.k === "list" ? n.a : n.k === "=" ? [{ k: "-", a: n.a, b: n.b }] : [n]).map(MATHS.bare);
const near = (x, y) => Math.hypot(x[0] - y[0], x[1] - y[1]) < 1e-6 * (1 + Math.hypot(...x) + Math.hypot(...y));
for (const q of ask) {
  try {
    if (q.tex !== undefined) { katex.renderToString(q.tex, { throwOnError: true, strict: false, trust: true }); continue; }
    if (q.figure !== undefined) {
      const f = MATHS.at(q.figure), at = Object.fromEntries(q.vars.map((v, i) => [v, 0.4 + i / 7]));
      const r = f(at); if (r.length !== q.size) out.push(`${q.at}: needs ${q.size} coordinates`); else if (r.some((x) => !Number.isFinite(x))) out.push(`${q.at}: no value (unknown letter?) ${q.figure}`);
      for (const e of q.ends) if (!Number.isFinite(MATHS.at(e)(at)[0])) out.push(`${q.at}: bad end ${e}`);
      continue;
    }
    const a = MATHS.bare(MATHS.parse(q.answer)); MATHS.tex(q.answer);
    const o = { scale: q.scale, set: q.set };
    if (!MATHS.same(q.answer, q.answer, o)) out.push(`${q.at}: the app does not accept its own answer ${q.answer}`);
    for (const w of q.wrong) if (MATHS.same(w, q.answer, o)) out.push(`${q.at}: ${w} is right, but listed as wrong`);
    for (const w of q.also) { MATHS.parse(w); if (q.wrong.some((x) => MATHS.same(x, w, o))) out.push(`${q.at}: ${w} is both also and wrong`); }
    let k = null;
    for (const { at, is } of q.values || []) {
      let x = list(a).map((n) => MATHS.value(n, at)), y = is;
      if (x.length !== y.length) { out.push(`${q.at}: answer has ${x.length} parts, check has ${y.length}`); break; }
      if (x.flat().some((v) => !Number.isFinite(v))) { out.push(`${q.at}: answer has a letter that check does not: ${q.answer}`); break; }
      if (q.set) { const key = (v) => Math.round(v[0] * 1e6) * 1e3 + Math.round(v[1] * 1e6); x = [...x].sort((m, n) => key(m) - key(n)); y = [...y].sort((m, n) => key(m) - key(n)); }
      if (q.scale || a.k === "=") { const i = y.reduce((b, v, j) => (Math.hypot(...v) > Math.hypot(...y[b]) ? j : b), 0), d = y[i][0] ** 2 + y[i][1] ** 2, c = [(x[i][0] * y[i][0] + x[i][1] * y[i][1]) / d, (x[i][1] * y[i][0] - x[i][0] * y[i][1]) / d]; if (Math.hypot(...c) < 1e-9 || (k && !near(c, k))) { out.push(`${q.at}: ${q.answer} does not match check`); break; } k = c; y = y.map(([r, s]) => [r * c[0] - s * c[1], r * c[1] + s * c[0]]); }
      if (!x.every((v, j) => near(v, y[j]))) { out.push(`${q.at}: ${q.answer} does not match check (${JSON.stringify(x)} and ${JSON.stringify(y)} at ${JSON.stringify(at)})`); break; }
    }
  } catch (e) { out.push(`${q.at}: ${e.message} (${q.answer ?? q.figure ?? q.tex})`); }
}
console.log(JSON.stringify(out));
""" % ((ROOT / "html/assets/math.js").as_uri(), (ROOT / "html/assets/katex/katex.min.js").as_uri())
got = subprocess.run(["node", "--input-type=module", "-e", NODE], input=json.dumps(ask), capture_output=True, text=True)
if got.returncode:
    sys.exit(got.stderr)
bad += json.loads(got.stdout)
print("\n".join(bad) or f"all right: {sum('answer' in q for q in ask)} answers worked out again, {sum('figure' in q for q in ask)} figure parts, {sum('tex' in q for q in ask)} formulas drawn")
if old:
    print(f"without start, more and written yet: {' '.join(old)}")
sys.exit(bool(bad))
