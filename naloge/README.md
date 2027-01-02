# Vodene naloge: how a topic is written

One file is one topic: `naloge/<subject>/<n>.yaml`. The app shows it as one page (`#/r/mat-1`): a real exam problem, the student writes the steps into the solution, every step is checked at once, a figure on the right grows with the solution, and a tutor answers questions. `naloge/mat/1.yaml` is the model. Check with `uv run tools/check_tasks.py mat/2` (one topic) or without a name (all).

**The reader** studies engineering and has never seen this topic.

- Knows: fractions, powers, roots, equations, sin and cos (also in radians), Pythagoras, derivatives and integrals of powers, sin and cos. Never teach these for their own sake.
- Does not know: vectors, points in space as formulas, the chain rule (remind once), dot notation, any word from the lectures. Also nothing from another topic, unless the text says it again in half a sentence.

**No word, symbol or move may appear before it was explained.** Read the topic from the top as this reader: at every line ask "where did this come from?". If the answer is not above it, explain it there or in `start`. A concrete number first, then the letter. First do it, then name it.

**`say` alone must be enough to do the step.** What only stands in `more` does not count as explained. So `say` has:
- the reason before the calculation ("we want the length, length is speed times time, so first the speed"). `why` comes too late for a reason. Where the problem turns to a new part, first say what the last one gave and what this one is for,
- the reason for a choice ("take z: there is no sine in it"), so that the reader can choose alone in the exam,
- what every number of a point or an arrow means, and where a number that is not in the step before comes from,
- every new symbol in `line`, its small index too ("the small T means tangent"). A name that is not needed can be a word: `\\text{Ravnina: }@`,
- where terms come from that are not on the screen yet ("square it with `(a+b)^2=…`, then the middle terms cancel"),
- the target before a transformation ("a circle has the equation …, bring yours to this form"),
- one example that can be pictured before a new kind of equation (the floor at height 2 is `z=2`), and one with numbers before a new letter. An unknown letter is named as such ("d is still unknown, like the 2 of the floor"),
- a reason or a check with numbers for every rule the rest stands on ("why is the length of the arrow the speed?"), and for a move that looks like magic ("half of the number in front of x"), so that it works with other numbers too,
- a word when a letter changes its meaning ("here t is an angle").

Most steps need one or two short sentences, a hard one about four. An empty line makes a second paragraph: what to know, then what to do.

Explain only what this problem needs, at the step where it is needed, as a good tutor speaks. Never a definition list. Slovenian, "ti", no gendered forms about the reader (not "si naredil", not "sam"), Slovenian exam terms in bold at first use.

```yaml
id: mat-1                 # file name
title: Krivulje
goal: one sentence, what you can do afterwards
page: mat/1-2             # the written lesson behind it
keys: [sin, cos, sqrt, pi]  # buttons above the keyboard: sin cos tan ln sqrt ^ pi e i phi abs arctan
start: {…}                # the gentle way in, see below
tasks:                    # 3, from easiest to real exam level, all from real papers
- paper: "K1_2026 no. 1"  # exactly as in Matematika III/text/QUESTIONS.md, the student sees the source
  pts: 15                 # look in QUESTIONS.md and in the typed out exam, left out only if neither has them
  name: Presek dveh ploskev          # 2 to 5 words
  ask: the problem in Slovenian, complete ("Odgovor utemelji." too), $…$ for maths, $$…$$ on its own line
  plain: what they want and what is given, in everyday words. One to three sentences, every exam word of `ask` is named here next to its meaning. Shown under the problem as "Kaj sploh hočejo?". How to read the formulas, with a number, belongs into step 1. If the original has a part that the steps leave out, say so here and solve it at the end of `written`
  idea: one or two sentences, the trick of this kind of problem. Never repeats `plain`: step 1 should be near.
  figure: {…}             # see below, optional where a picture does not help
  final: {answer: "(1+cos t, sin t, 2+2cos t)", also: ["(1+sin t, cos t, 2+2sin t)"], line: "\\vec r(t)=@"}   # optional: one typed result for who can do it alone. `also` is the same list as in the last step. Leave `final` out when too many correct forms exist
  steps:                  # 4 to 9
  - say: what to do now and why, short
    line: "x^2+y^2=@"     # TeX. @ is the place for what the student types, shown live
    answer: "2x"          # typed maths, any equal form is accepted
    also: ["…"]           # optional: other correct answers that are not equal: another valid parametrisation, another usual letter (phi, lambda, s), always the form of the official solution
    scale: true           # optional: a vector is right up to a factor (direction, normal)
    set: true             # optional: several solutions in any order: "3, -3"
    hint: a push, not the answer
    wrong: {"x^2": "why this is wrong, what to look at"}   # 1 to 3 mistakes people really make, slips in typing too: sqrt(3pi) for sqrt(3) pi, cos(3t)/13 for cos(3t/13). The text must be true for every way that leads to this value. If `also` lets two versions in, the mixed one gets its text where the parts meet
    why: one sentence after a right answer, only if it adds something. Never repeats the line above it
    more: |-              # the slow explanation, opened with "Razloži počasi". See below
      …
    check: "sympy"        # the answer worked out again from the problem, Python. See below
  - say: a question with a choice
    pick:
    - {a: "text or $…$", ok: true}
    - {a: "…", why: "why not"}
    why: "…"
  - say: a step that only shows something, used rarely (at most 2 in a task)
    line: "…"             # no @, no answer
  written: |-             # the whole solution as it stands on the exam paper. See below
    …
```

Do not add, remove or reorder the steps of a problem that is already in use: saved progress is a list of answers by step.

**start** leads from school maths to the first problem in 4 to 9 tiny steps. It has `about` (one or two sentences: what kind of exam question this is), `steps` and its own `figure` if one helps, both in the same format as in a task, `check` included. Each step is one small thing to do, on one concrete example that stays the same throughout, best from an easy old exam. Together they bring every word, symbol and move of the first problem. No move of the first problem may stand only in `more` or in an error text here (the minus of the cosine). What only the second or third problem needs is explained there. The student can skip it, and it never counts for finishing the topic.

**more** is for a reader who is lost at this step. Every step has one, unless `say`, `hint` and `why` already say everything. Short lines, an empty line between thoughts, each formula on its own line in `$$…$$`:
1. what each symbol in the line means,
2. why this move, and how to come to it yourself,
3. every line of the calculation with nothing skipped, the result included, and how to check it.

**written** is what gets all the points: the lines of the calculation and the few words a grader looks for (what is being calculated, a reason for every "utemelji", the final answer in a sentence or on its own line). Nothing that is only for learning (a part that the steps leave out may begin with one sentence on why it works), and the same forms as in the steps, so that the student recognises their own work. In the first person without gender: "Dopolnim do popolnega kvadrata". It is shown only after the problem is solved. Long lines are split, so that they can be read at 390 px. A topic with `start` needs `written` in every task.

**Typed maths** (`answer`, `wrong`, `also`, figure): `2sin(t)cos(t)`, `e^(-2x)/2`, `sqrt(3)`, `(1, 2t, 0)` for a vector, `x-2y+z=0` for an equation (any multiple is accepted), `pi`, `phi`, `i`, `abs(x)`. Letters are single, `xy` is x times y. ln and log are both the natural logarithm. Where one number is asked for, a decimal comma works anywhere (`8*0,607`), and a calculation with rounded decimals is right when its rounding explains the difference (up to 1 %), so no messages about commas or points. In a vector the comma separates, decimals need a point. Infinity, intervals, words and unevaluated integrals can't be typed: use `pick` for them, or ask for the integrand. Keep what is typed short, under about 25 characters. Split long work into steps, or say what need not be multiplied out. A step that only puts earlier answers together says what it is good for in the exam. No `+C`.

**check** is Python with sympy names (`diff, integrate, sqrt, pi, I, E, Matrix, solve, simplify, residue, limit, Abs, oo`), letters are positive real symbols (z and w are complex). `^` is not allowed, use `**`. Work it out from the problem, never repeat the answer: `"integrate(sqrt(3),(t,0,pi))"`. A vector is a tuple: `"(diff(cos(t),t), diff(sin(t),t))"`. For an equation give `lhs-rhs`. May have several lines, the last one is the value. Every step with `answer` needs one.

**Figure** (drawn flat, can be turned if the points have three coordinates):

```yaml
figure:
  box: [-2, 3, -2, 2, 0, 5]        # xmin,xmax,ymin,ymax and for space zmin,zmax. Equal units: keep the shape sensible
  turn: -1.8                       # optional, for space: the first view from another side, in radians. Without it -0.95. Pick one where the curve is large and nothing overlaps
  axes: [x, y, z]                  # names, optional. [Re, Im] for the complex plane, ["", ""] for a drawing without axes
  slide: {name: s, from: 0, to: 2pi, start: 1, label: "čas t"}   # optional, one number to drag, usable in every item
  note: short caption, optional
  items:
  - {surface: "(u, v, u^2+v^2)", u: [-1.5, 1.5], v: [-1.5, 1.5]}        # drawn as a light net. With two surfaces give one `look: main`, a blue net
  - {curve: "(1+cos t, sin t, 2+2cos t)", t: [0, 2pi], look: main, after: 4}   # look: main (blue), soft (grey), dark, dash. t is the variable
  - {point: "(1+cos(s), sin(s), 2+2cos(s))", label: "r(t)", after: 4}        # side: left puts the label on the left, when it would cover a line or another label
  - {arrow: "(-sin(s), cos(s), 0)", at: "(cos(s), sin(s), 0)"}           # a label only if the text uses the same word or letter
  - {area: "(cos t, sin t)", t: [0, 2pi]}                               # a filled closed outline
```

`after: 4` shows the item once step 4 is done, so the picture grows with the solution and never gives an answer away. A curve ends where the problem ends, the axes stay inside the frame. What a step talks about is on the picture at that step, drawn where the step is: what `plain` describes is there from the start (the curve we look for with `look: soft`, the blue one after its step), the velocity in a point gets its own arrow there, a new plane a small piece of net (`after` is then one less than the number of the step). Give the step that adds something a `why` that says what is new: on the phone the next step has a button to the figure, "Novo na sliki". The slider appears with the first item that uses it, so give the letter something that moves from the step that introduces it, and name it as the text does ("kot t"). An arrow drawn shorter or longer than it is needs a word about it in `why` or `say` of the step where it appears, else the picture contradicts the numbers. Look at the picture at the start and after every step that adds to it. Ends may use the slider: `t: [0, s]`.

**Other subjects:** `steps` may use `pick` and typed numbers or formulas in the same way. Units go into `line`: `"U=@\\ \\mathrm{V}"`. Without a suitable paper use the closest problem from the exercises and say so in `paper`.
