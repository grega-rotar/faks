# /// script
# requires-python = ">=3.11"
# dependencies = ["pyyaml", "sympy"]
# ///
"""Recalculate every answer in the guided lessons:  uv run tools/check_cards.py

check: the value worked out from the question. v: the value of one offered answer.
The right answer must equal check, and every wrong one must differ from it.
"""
import re
import sys
from pathlib import Path

import sympy as sp
import yaml

ROOT = Path(__file__).resolve().parent.parent
LETTERS = {c: sp.Symbol(c, positive=True) for c in "abcdhkmnprtuvwxyz"}   # E and I keep their meaning
bad, done = [], 0


def value(text):
    return sp.sympify(str(text), locals=LETTERS)


def same(a, b, primitive=False):
    d = a - b
    if primitive and d.free_symbols:
        d = sp.diff(d, *[s for s in d.free_symbols][:1])
    if sp.simplify(d) == 0:
        return True
    at = {s: sp.Rational(7 + 3 * i, 5) for i, s in enumerate(sorted(d.free_symbols, key=str))}
    return abs(sp.N(d.subs(at))) < 1e-9


for file in sorted((ROOT / "kartice").glob("*/*.yaml")):
    lesson = yaml.safe_load(file.read_text())
    for n, c in enumerate(lesson["cards"], 1):
        where = f"{file.stem} #{n}"
        kinds = [k for k in ("say", "ask", "steps", "match", "build") if k in c]
        if len(kinds) != 1:
            bad.append(f"{where}: needs exactly one of say, ask, steps, match, build")
        for o in c.get("pick", []):
            if not o.get("ok") and not o.get("why"):
                bad.append(f"{where}: the wrong answer {o['a']} has no explanation")
        if "pick" in c and sum(bool(o.get("ok")) for o in c["pick"]) != 1:
            bad.append(f"{where}: needs exactly one right answer")
        if "ask" in c and not c.get("why"):
            bad.append(f"{where}: no explanation for the right answer")
        if re.search(r"\b(si|nisi) (kar |pa |se |ga |jih )*\w+(al|il|el|dal)\b|[Pp]ozabil", str(c)):
            bad.append(f"{where}: gendered wording about the reader")
        if "check" not in c:
            continue
        want, primitive = value(c["check"]), c["check"].startswith("integrate") and "(" not in c["check"][10:-1].replace("exp(", "").replace("sin(", "")
        answers = [(o.get("v"), bool(o.get("ok")), o["a"]) for o in c.get("pick", [])] or [(c.get("v", c.get("type")), True, "the answer")]
        answers += [(k, False, k) for k in c.get("wrong", {})]
        for v, ok, name in answers:
            done += 1
            if v is None:
                bad.append(f"{where}: {name} has no v")
            elif same(value(v), want, primitive) != ok:
                bad.append(f"{where}: {name} is {'not right' if ok else 'right, but marked wrong'}")
print("\n".join(bad) or f"{done} answers recalculated, all as marked")
sys.exit(bool(bad))
