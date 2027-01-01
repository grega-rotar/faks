# faks: read this first, then go straight to the file you need

Study material for five subjects at FE UL, 2nd year UN, winter 2026/27. The repo is **public**.

## Find things fast

Never open a PDF to read text. Every PDF, slide deck and notebook has a text copy.

| You need | Open |
|---|---|
| exam dates, daily plan for all subjects | `STUDY.md` |
| plan for one subject | `<Subject>/PLAN.md` (Meritve: `Meritve/STUDY.md`) |
| an explanation from zero | `<Subject>/LESSONS*.md` |
| which files exist | `<Subject>/text/INDEX.md` |
| all past questions by topic, with results | `Matematika III/text/QUESTIONS.md`, `Osnove elektrotehnike II/text/QUESTIONS.md` |
| one lecture, sheet or exam | `<Subject>/text/<same path as the original>.md`, `## p12` marks page 12 |
| a word, formula or task anywhere | `grep -rn "Stokes" */text --include=*.md` |
| figures | the original in `originals/<Subject>/`, or exam questions as images in `app/img/` |

**Text copies can lose maths.** In `Digitalne strukture/text` the line above a letter (NOT) is missing, and formulas in lectures are often scrambled. For a formula that matters, render that page of the original and look at it. Copies that start with `<!-- transcribed` are safe.

Read only the part you need: `grep -n '^## '` a guide first, then that range of lines. `OE II` is Osnove elektrotehnike II, `KS` Komunikacijski sistemi, `DS` Digitalne strukture.

## Folders

- `originals/<Subject>/`: the untouched files (`0 Info`, `1 Predavanja`, `2 Vaje`, `3 Naloge in izpiti`, `4 Literatura`). New files go here.
- `<Subject>/`: guides, and `text/` with the copies.
- `app/`: the practice app. `app/data.js` and `app/img/` are generated.
- `index.html`, `html/`: **what the user reads.** Generated from the guides, never edit them by hand (only `html/assets/` is hand-written). `Matematika III/PLAN.html` is hand-made.
- `tools/`: scripts.

## After a change

| You changed | Run |
|---|---|
| any guide (`STUDY.md`, `PLAN.md`, `LESSONS*.md`) | `uv run tools/pages.py` (makes `index.html` and `html/`, 4 s) |
| added a file to `originals/` | `uv run tools/text.py` (only new files are converted) |
| typed out an exam or scan | `python3 tools/questions.py` |
| `STUDY.md` or a math step in `PLAN.md` | `uv run app/build.py --plan` (only reads the plans again, a second) |
| added an exam PDF | `uv run app/build.py` (cuts all exams into images, slow) |
| any link or heading | `python3 tools/check_links.py` |

A text copy that starts with `<!-- transcribed` was typed from a scan. The tools never overwrite it, so fix mistakes in it directly.

`STUDY.md` tables and the "### Step N", "**Problems", "**Ready when:**" lines in the math plan are read by `app/build.py`. Keep their format.

## Rules

- Commit and push finished work to `main`, short message, no attribution lines.
- The reader starts from zero: short sentences, plain English, Slovenian exam terms in bold, every step shown. Recalculate every number with a script.
- HTML pages are in Slovenian, self-contained and work offline. No claude.ai artifacts.
- Some files in `originals/*/0 Info` list other students' numbers and scores. Never copy them into text or guides.
- When the user asks for practice, give one question, wait for the answer, then find the first wrong step.
