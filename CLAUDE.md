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
- `index.html`, `html/`: **the study app, what the user reads.** One page, hand-written in `html/assets/app.js` and `app.css`. `html/data/` is generated from the guides, never edit it.
- `naloge/<subject>/<n>.yaml`: **topics as real exam problems, how the user actually learns.** They write the steps, each is checked at once, a figure grows with the solution. A topic opens with a gentle start (`start`, saved as `n/<topic>/start`), every step has a slow explanation (`more`), every problem ends with the solution as written in the exam (`written`). Every figure turns, zooms, plays its slider and opens in full screen (`figure` in `learn.js`). Format and level: `naloge/README.md`, model: `naloge/mat/1.yaml`. Shown by `html/assets/learn.js` at `#/r/mat-1`, typed maths is read by `html/assets/math.js`. `html/assets/tutor.js` is the tutor on every page: tap a sentence or formula to have it explained in place, a chat panel, live figures (same format as `figure` in `naloge/`), word chips and examples that open step by step.
- `slovensko/`: the Slovenian version of every guide, same path. The app shows it by default, the English one behind a switch.
- `server/server.mjs`: serves the app and keeps the progress of all devices in `~/.local/state/faks/progress.json`. Port 4717 is the private network, port 4727 goes to the internet and needs the password (set at `/geslo` on 4717). It also runs the tutor, command in `FAKS_TUTOR`. Made pictures go through the Gemini API: key and monthly limit are set at `/nastavitve` on 4717 and kept in `~/.local/state/faks/pictures.json`, never in the repo. User services `faks` and `cloudflared-faks`. After a change: `systemctl --user restart faks`.
- `app/`: past questions as images. `app/data.js` and `app/img/` are generated, `app/index.html` only leads to the app.
- `Matematika III/PLAN.html`: an older hand-made page, not part of the app.
- `tools/`: scripts.

**Look of the app:** like ProcessSpace. White canvas, faint sidebar, one blue (`#0aafff`), Mona Sans, things drawn as steps on a line, one main button per page, light and dark. The home page shows one thing to do, without codes like "Korak 0, Sklop 01". No 3D, no cards in cards, no second control for the same thing.

## After a change

| You changed | Run |
|---|---|
| any guide (`STUDY.md`, `PLAN.md`, `LESSONS*.md`) | make the same change in `slovensko/`, then `uv run tools/pages.py` (4 s). Headings must match one to one, or the page falls back to English |
| a topic in `naloge/` | `uv run tools/check_tasks.py mat/2` (works every answer out again), then `uv run tools/pages.py` |
| added a file to `originals/` | `uv run tools/text.py` (only new files are converted) |
| typed out an exam or scan | `python3 tools/questions.py` |
| `STUDY.md` or a math step in `PLAN.md` | `uv run app/build.py --plan` (only reads the plans again, a second) |
| added an exam PDF | `uv run app/build.py` (cuts all exams into images, slow) |
| any link or heading | `python3 tools/check_links.py` |

A text copy that starts with `<!-- transcribed` was typed from a scan. The tools never overwrite it, so fix mistakes in it directly.

`STUDY.md` tables and the "### Step N", "**Problems", "**Ready when:**" lines in the math plan are read by `app/build.py`. Keep their format.

## Rules

- Commit and push finished work to `main`, short message, no attribution lines.
- The reader knows school maths (fractions, powers, simple derivatives) and nothing of the university topics. Start from an exam problem and explain only what it needs. Short sentences, plain English, Slovenian exam terms in bold, every step shown. Recalculate every number with a script.
- Everything the user reads is a page of the app, never a link to a `.md` file. Slovenian, works offline from `index.html` too. No claude.ai artifacts.
- Slovenian text says "ti" and has no gendered forms about the reader.
- Some files in `originals/*/0 Info` list other students' numbers and scores. Never copy them into text or guides.
- When the user asks for practice, give one question, wait for the answer, then find the first wrong step.
