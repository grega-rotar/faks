<div align="center">

# faks

**Lectures, exercises, labs and past exams for five subjects at FE, University of Ljubljana (UN, 2026/27).**

[Subjects](#subjects) · [Download](#download) · [Matematika III by topic](#matematika-iii-by-topic) · [Exam plan](#exam-plan-winter-2027) · [Study plan](#study-plan) · [**How to learn it all**](STUDY.md)

</div>

---

## Start here

| I want to… | Go to |
|---|---|
| **use it as web pages** (today's plan, all lessons) | [download everything](#download), then open `index.html` in a browser |
| start from zero | [Where do I start?](STUDY.md#i-know-nothing-where-do-i-start) |
| see past questions sorted by topic, with results | [Matematika III](<Matematika III/text/QUESTIONS.md>) · [Osnove elektrotehnike II](<Osnove elektrotehnike II/text/QUESTIONS.md>) |
| practise in the app, with the solutions covered | [Practice app](#practice-app) |
| practise with past exams | [Matematika III](<originals/Matematika III/3 Naloge in izpiti/Izpiti>) · [Osnove elektrotehnike II](<originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti>) |
| find the materials for one subject | [Subjects](#subjects) |
| know what the exams usually ask | [What the exams ask](STUDY.md#what-the-exams-ask) |
| follow a plan day by day | [Day by day](STUDY.md#day-by-day) |
| check an exam date | [All winter exam dates](#all-winter-exam-dates) |
| save it all to my computer | [Download](#download) |

## Subjects

| Subject | Plan and lessons | Where to practise | More |
|---|---|---|---|
| [**Matematika III**](<originals/Matematika III>) | [Plan](<Matematika III/PLAN.md>), lessons [1](<Matematika III/LESSONS-1.md>) [2](<Matematika III/LESSONS-2.md>) [3](<Matematika III/LESSONS-3.md>) | [Izpiti](<originals/Matematika III/3 Naloge in izpiti/Izpiti>), [Kolokvij 1](<originals/Matematika III/3 Naloge in izpiti/Kolokvij 1>), [Kolokvij 2](<originals/Matematika III/3 Naloge in izpiti/Kolokvij 2>) | [plan as a web page, in Slovenian](<Matematika III/PLAN.html>) (download the repo and open it in a browser), [rules](<originals/Matematika III/0 Info/Pravila in obveznosti.html>), [by topic](#matematika-iii-by-topic) |
| [**Komunikacijski sistemi**](<originals/Komunikacijski sistemi>) | [Plan](<Komunikacijski sistemi/PLAN.md>), [lessons](<Komunikacijski sistemi/LESSONS.md>) | [IP and dB/dBm problems](<originals/Komunikacijski sistemi/3 Naloge in izpiti>) | [Lectures](<originals/Komunikacijski sistemi/1 Predavanja>) |
| [**Osnove elektrotehnike II**](<originals/Osnove elektrotehnike II>) | [Plan](<Osnove elektrotehnike II/PLAN.md>), lessons [1](<Osnove elektrotehnike II/LESSONS-1.md>) [2](<Osnove elektrotehnike II/LESSONS-2.md>) | [Izpiti](<originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti>), [Kolokvij 1](<originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1>), [Kolokvij 2](<originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2>), [homework, solved problems, oral questions](<originals/Osnove elektrotehnike II/3 Naloge in izpiti>) | [Formulas](<originals/Osnove elektrotehnike II/4 Literatura/Formule in grafi>), [video lectures](<originals/Osnove elektrotehnike II/1 Predavanja/Video predavanja in povezave.html>) |
| [**Digitalne strukture**](<originals/Digitalne strukture>) | [Plan](<Digitalne strukture/PLAN.md>), [lessons](<Digitalne strukture/LESSONS.md>) | [Zbirka rešenih nalog](<originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) | [Lab and exercise plan](<originals/Digitalne strukture/0 Info/Plan vaj 2026-27.pdf>) |
| [**Meritve**](<originals/Meritve>) | [Plan](Meritve/STUDY.md), [lessons](Meritve/LESSONS.md) | [Zbirka rešenih izpitnih nalog](<originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>) | [grading rules](<originals/Meritve/0 Info/Pravila in kriteriji ocenjevanja.pdf>) |

<details>
<summary><b>How the folders are organised</b></summary>

Each subject folder has the plan, the lessons and `text`, a searchable text copy of every file. The untouched files are in `originals/<subject>`, always in the same folders (a folder is left out when there is nothing for it):

| Folder | What is in it |
|---|---|
| `0 Info` | rules, schedules, results |
| `1 Predavanja` | lectures and notes |
| `2 Vaje` | exercises: avditorne, laboratorijske, repetitorij |
| `3 Naloge in izpiti` | problems to practise, past exams |
| `4 Literatura` | textbooks, formulas |

</details>

## Download

**One file:** open it and click the download button at the top right.

**Everything (about 790 MB):** click the green **Code** button, then **Download ZIP**. No account needed.

<details>
<summary><b>Only one subject, with git</b></summary>

```bash
git clone --filter=blob:none --sparse https://github.com/grega-rotar/faks.git
cd faks
git sparse-checkout set "Meritve" "originals/Meritve"
```

Replace `Meritve` (both times) with the folder name of the subject you want. To get the newest files later, run `git pull`.

</details>

## Practice app

The past exams as a small web page, in [`app`](app): one question at a time, with the solution covered until you drag the cover down.

- **74 papers, 369 questions:** all Matematika III exams and kolokviji that have solutions, and the OE II exams from June 2024 on
- **By topic**, in the order of the study plan, or as a **mock exam** with a clock and points
- Problems you miss come back after 1, 3 and 7 days, with your own notes

**To use it,** [download everything](#download) and open `app/index.html` in a browser. Progress is saved in that browser only, and you can move it to another device with a file.

<details>
<summary><b>Add new exams or change the plan</b></summary>

Put a new PDF in the `Izpiti` folder in `originals`, then run:

```bash
uv run app/build.py      # cut the exams into images
uv run tools/text.py     # make the text copies
```

If you only changed `Matematika III/PLAN.md` or `STUDY.md`, `uv run app/build.py --plan` is enough and takes a second.

</details>

## Matematika III by topic

For each topic: read the lecture, work through the exercises, then do past papers.

| Topic | Predavanja | Avditorne | Repetitorij | Laboratorijske |
|---|---|---|---|---|
| 1. Diferencialna geometrija | P01–P03 | Sklop 01, 02 | R1 | Sklop 01 |
| 2. Mnogoterni integrali | P04–P11 | Sklop 03, 04, 05 | R2, R3 | Sklop 02 |
| 3. Vektorska analiza | P11–P13 | Sklop 06 | | Sklop 03 |
| 4. Krivuljni in ploskovni integral | P13–P19 | Sklop 07, 08, 09 | | Sklop 03 |
| 5. Kompleksna analiza | P19–P27 | | | Sklop 04 |

- Lectures are numbered by the older (2020–2025) slides. The 2026 slides were numbered differently, so they sit next to the older lecture on the same topic, with their own number in brackets.
- Past papers: [Kolokvij 1](<originals/Matematika III/3 Naloge in izpiti/Kolokvij 1>), [Kolokvij 2](<originals/Matematika III/3 Naloge in izpiti/Kolokvij 2>), [Izpiti](<originals/Matematika III/3 Naloge in izpiti/Izpiti>). They include solutions, except `izp_mat3_2016_1.pdf`.
- Avditorne Sklop 09 is marked "NI ŠE CELOTA" (not complete yet).
- Laboratorijske vaje are `.nb` files and open in Mathematica.

## Exam plan, winter 2027

One way to fit all five exams into the winter exam period. Every other date is in [All winter exam dates](#all-winter-exam-dates).

| Date | Exam | Time and room | Backup |
|---|---|---|---|
| **Mon 18 Jan** | [Matematika III](<Matematika III>), written | 8:00, P1 P2 P4 | 28 Jan, 9:00 |
| **Wed 20 Jan** | [Komunikacijski sistemi](<Komunikacijski sistemi>) | see STUDIS | 29 Jan |
| **Wed 27 Jan** | [Osnove elektrotehnike II](<Osnove elektrotehnike II>) | 10:00, P6 P11 | none until 14 June |
| **Tue 2 Feb** | [Digitalne strukture](<Digitalne strukture>) | see STUDIS | 9 Feb |
| **Thu 11 Feb** | [Meritve](<Meritve>) | see STUDIS | none until 11 June |

> [!IMPORTANT]
> Osnove elektrotehnike II has only one winter date, so the plan is built around it. Meritve is also offered on 26 January, but that is the day before.

## Study plan

Each block starts with a lesson from zero and continues with past papers or solved problems.

| Days | Main focus | Also |
|---|---|---|
| 1–3 Jan | **Matematika III:** basics, curves, surfaces, integral with a parameter | KS and OE II, 45 min each on free days |
| 3–8 Jan | **Matematika III:** complex numbers, complex integrals, residues, mappings | KS or OE II, 45 min a day |
| 9–12 Jan | **Matematika III:** double and triple integrals, line integrals, Green, surface integrals | KS or OE II, 45 min a day |
| 13–15 Jan | **Matematika III:** lab test practice, A4 formula sheet, Gauss, Stokes | KS, DS exam prep on 15 Jan |
| 16–17 Jan | **Matematika III:** two full past exams | KS |
| 18–19 Jan | **Komunikacijski sistemi** (from the afternoon of the 18th) | |
| 21–26 Jan | **Osnove elektrotehnike II:** by topic, then full past exams | |
| 28 Jan–1 Feb | **Digitalne strukture:** Zbirka | |
| 3–10 Feb | **Meritve:** Zbirka, in the order of the [guide](Meritve/STUDY.md) | |

> [!TIP]
> **[STUDY.md](STUDY.md)** has the details: what each exam asks, how to study, how to picture every topic, and the exact exercises for each day. Every subject also has its own plan, see [Subjects](#subjects).

## Checklist

**Sign up in STUDIS**

- [ ] Check the sign-up and cancellation deadlines
- [ ] Matematika III, written exam, 18 Jan
- [ ] Matematika III, theory exam (separate sign-up, on the date assigned to the written exam)
- [ ] Komunikacijski sistemi, 20 Jan
- [ ] Osnove elektrotehnike II, 27 Jan
- [ ] Digitalne strukture, 2 Feb
- [ ] Meritve, 11 Feb

**Needed before the exams**

- [ ] Matematika III: lab test passed (usually in the last week of the semester)
- [ ] Matematika III: 9 attendances at exercises and repetitorij
- [ ] Komunikacijski sistemi: at least 80% of the labs done
- [ ] Digitalne strukture: positive lab grade (50 of 100 points) and at least 5 labs, or you may not write the exam
- [ ] Meritve: all labs done

**What to bring**

| Exam | Allowed |
|---|---|
| Matematika III | pen, photo ID, one A4 formula sheet, maths handbook; **no calculator** |
| Osnove elektrotehnike II | pen, photo ID, calculator, unmodified formula sheet from eFE |

## All winter exam dates

<details>
<summary><b>Show every date</b></summary>

From [IzpitniRokiStudenta.ics](IzpitniRokiStudenta.ics), downloaded 1 January 2027. It also has the summer and autumn dates. Check STUDIS for changes.

| Date | Subject | Time and room |
|---|---|---|
| Mon 11 Jan | **Matematika III, kolokvij** | 18:00, P1 P2 P3 P4 P15 |
| Mon 18 Jan | Matematika III | 8:00, P1 P2 P4 |
| Wed 20 Jan | Komunikacijski sistemi | |
| Tue 26 Jan | Meritve | |
| Wed 27 Jan | Osnove elektrotehnike II | 10:00, P6 P11 |
| Thu 28 Jan | Matematika III | 9:00, P1 P3 P4 |
| Fri 29 Jan | Komunikacijski sistemi | |
| Tue 2 Feb | Digitalne strukture | |
| Tue 9 Feb | Digitalne strukture | |
| Thu 11 Feb | Meritve | |

</details>

## Missing something?

If you have past exams, solutions or better notes, or you find a mistake, [open an issue](https://github.com/grega-rotar/faks/issues) and attach the file. Past exams for Komunikacijski sistemi, Digitalne strukture and Meritve would help the most, because there are none here yet.

The lectures, textbooks and exams belong to their authors and are here only for studying. If something of yours should not be here, open an issue and it will be removed.
