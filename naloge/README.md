# Vodene naloge: how a topic is written

One file is one topic: `naloge/<subject>/<n>.yaml`. The app shows it as one page (`#/r/mat-1`): a real exam problem, the student writes the steps into the solution, every step is checked at once, a figure on the right grows with the solution, and a tutor answers questions. `naloge/mat/1.yaml` is the model. Check with `uv run tools/check_tasks.py mat/2` (one topic) or without a name (all).

**The reader** studies engineering, knows fractions, powers, basic derivatives and integrals, and has never seen this topic. Explain only what this problem needs, at the step where it is needed. One or two short sentences per step, as a good tutor speaks. Never a definition list. Slovenian, "ti", no gendered forms about the reader (not "si naredil", not "sam"), Slovenian exam terms in bold at first use.

```yaml
id: mat-1                 # file name
title: Krivulje
goal: one sentence, what you can do afterwards
page: mat/1-2             # the written lesson behind it
keys: [sin, cos, sqrt, pi]  # buttons above the keyboard: sin cos tan ln sqrt ^ pi e i phi abs arctan
tasks:                    # 3, from easiest to real exam level, all from real papers
- paper: "K1_2026 no. 1"  # exactly as in Matematika III/text/QUESTIONS.md, the student sees the source
  pts: 15                 # left out if not known
  name: Presek dveh ploskev          # 2 to 5 words
  ask: the problem in Slovenian, complete, $…$ for maths, $$…$$ on its own line
  idea: one or two sentences, the trick of this kind of problem. Also why it is worth it.
  figure: {…}             # see below, optional where a picture does not help
  final: {answer: "(1+cos t, sin t, 2+2cos t)", line: "\\vec r(t)=@"}   # optional: one typed result for who can do it alone. Leave out when several correct forms exist that can't be compared
  steps:                  # 4 to 9
  - say: what to do now and why, short
    line: "x^2+y^2=@"     # TeX. @ is the place for what the student types, shown live
    answer: "2x"          # typed maths, any equal form is accepted
    also: ["…"]           # optional: other correct answers that are not equal (another valid parametrisation)
    scale: true           # optional: a vector is right up to a factor (direction, normal)
    set: true             # optional: several solutions in any order: "3, -3"
    hint: a push, not the answer
    wrong: {"x^2": "why this is wrong, what to look at"}   # 1 to 3 mistakes people really make
    why: one sentence after a right answer, only if it adds something
    check: "sympy"        # the answer worked out again from the problem, Python. See below
  - say: a question with a choice
    pick:
    - {a: "text or $…$", ok: true}
    - {a: "…", why: "why not"}
    why: "…"
  - say: a step that only shows something, used rarely (at most 2 in a task)
    line: "…"             # no @, no answer
```

**Typed maths** (`answer`, `wrong`, `also`, figure): `2sin(t)cos(t)`, `e^(-2x)/2`, `sqrt(3)`, `(1, 2t, 0)` for a vector, `x-2y+z=0` for an equation (any multiple is accepted), `pi`, `phi`, `i`, `abs(x)`. Letters are single, `xy` is x times y. ln and log are both the natural logarithm. Infinity, intervals, words and unevaluated integrals can't be typed: use `pick` for them, or ask for the integrand. Keep what is typed short, under about 25 characters. Split long work into steps. No `+C`.

**check** is Python with sympy names (`diff, integrate, sqrt, pi, I, E, Matrix, solve, simplify, residue, limit, Abs, oo`), letters are positive real symbols (z and w are complex). `^` is not allowed, use `**`. Work it out from the problem, never repeat the answer: `"integrate(sqrt(3),(t,0,pi))"`. A vector is a tuple: `"(diff(cos(t),t), diff(sin(t),t))"`. For an equation give `lhs-rhs`. May have several lines, the last one is the value. Every step with `answer` needs one.

**Figure** (drawn flat, can be turned if the points have three coordinates):

```yaml
figure:
  box: [-2, 3, -2, 2, 0, 5]        # xmin,xmax,ymin,ymax and for space zmin,zmax. Equal units: keep the shape sensible
  axes: [x, y, z]                  # names, optional. [Re, Im] for the complex plane
  slide: {name: s, from: 0, to: 2pi, start: 1, label: "čas t"}   # optional, one number to drag, usable in every item
  note: short caption, optional
  items:
  - {surface: "(u, v, u^2+v^2)", u: [-1.5, 1.5], v: [-1.5, 1.5]}        # drawn as a light net
  - {curve: "(1+cos t, sin t, 2+2cos t)", t: [0, 2pi], look: main, after: 4}   # look: main (blue), soft (grey), dark, dash. t is the variable
  - {point: "(1+cos(s), sin(s), 2+2cos(s))", label: "r(t)", after: 4}
  - {arrow: "(-sin(s), cos(s), 0)", at: "(cos(s), sin(s), 0)", label: "v"}
  - {area: "(cos t, sin t)", t: [0, 2pi]}                               # a filled closed outline
```

`after: 4` shows the item once step 4 is done, so the picture grows with the solution and never gives an answer away. Ends may use the slider: `t: [0, s]`.

**Other subjects:** `steps` may use `pick` and typed numbers or formulas in the same way. Units go into `line`: `"U=@\\ \\mathrm{V}"`. Without a suitable paper use the closest problem from the exercises and say so in `paper`.
