# How to learn it all

The dates are in the [README](README.md#exam-plan-winter-2027). This page is the detail: what each exam asks, how to study, how to picture it, and what to do each day.

[What the exams ask](#what-the-exams-ask) · [The study loop](#the-study-loop) · [Picture it](#picture-it) · [Day by day](#day-by-day)

## What the exams ask

### Matematika III

Five questions. This is how often each topic came up in the 19 exams named 2022–2026:

| Topic | In how many exams | What it usually is |
|---|---|---|
| Line and surface integrals, Green, Gauss, Stokes | **19 of 19** | often the last question, worth 25–30 points |
| Complex analysis | **19 of 19** | usually two questions: complex integral, Laurent and residues, analytic function, mapping a region |
| Curves and surfaces | 14 of 19 | arc length, natural parametrisation, tangent plane |
| Integral with a parameter | 12 of 19 | differentiate it, find stationary points |
| Double or triple integral on its own | 7 of 19 | swap the order, area, mass |

Line and surface integrals plus complex analysis are more than half of a typical exam, so they get the most days. Double integrals still matter, because Green, Gauss and Stokes all end in one.

### Osnove elektrotehnike II

Five short questions. In the 8 exams from January 2025 to September 2026:

| Topic | In how many exams |
|---|---|
| AC circuits: phasors, power, resonance, coupled coils, three-phase | **8 of 8** |
| Magnetic core, usually with an air gap | 7 of 8 |
| Transient: a switch opens or closes, or a capacitor discharges | 7 of 8 |
| Field or flux of conductors | 6 of 8 |
| Force, torque or work of the magnetic force, induction | the rest |

### The other three

There are no past exams for these in the repo. If older students have some, add them.

- **Meritve:** the Zbirka has 140 solved exam problems. This is the best source you have.
- **Digitalne strukture:** the Zbirka, chapter by chapter, and the exam prep on 15 January.
- **Komunikacijski sistemi:** IP calculation, dB and dBm, and the lectures. Repeat what you missed in the sprotni testi.

## The study loop

For every topic, in this order:

1. **Look (20 min).** Skim the lecture. Write down only the formulas and when they apply.
2. **Picture (10 min).** Draw it by hand, then check it with a tool from [Picture it](#picture-it).
3. **Follow (30 min).** Cover the solution of a solved problem. Do one step, uncover, compare.
4. **Solve (most of the time).** Exam questions without notes. If you're stuck for 15 minutes, read one line of the solution and carry on.
5. **Log (5 min).** Write each mistake in the error log: what the question was, what you did wrong, what to do next time.
6. **Repeat.** Redo those problems the next day, after 3 days and after a week.

You know a topic when you can solve a new exam question without notes and explain why you chose that method.

**If you fall behind:** skip reading, never skip exam questions. In Matematika III, drop conformal maps before you drop Gauss, Stokes or residues.

**Ask Claude in this repo**, for example:
- "Give me one Stokes question like the ones in the exams. Don't show the solution until I answer."
- "Here is my solution. Find the first wrong step."
- "Ask me 10 questions from lecture P4, one at a time."

## Picture it

### Which integral, which theorem

```mermaid
flowchart TD
    A[What do I have to calculate?] --> B[Line integral of a vector field]
    A --> C[Flux through a surface]
    A --> D[Mass, charge, length or area]
    A --> E[Complex integral]
    B --> B1{Closed curve?}
    B1 -->|yes, in the plane| B2[Green]
    B1 -->|yes, in space| B3[Stokes]
    B1 -->|no| B4{Is rot V = 0?}
    B4 -->|yes| B5[Find the potential, end minus start]
    B4 -->|no| B6[Parametrise the curve]
    C --> C1{Closed surface?}
    C1 -->|yes| C2[Gauss]
    C1 -->|no| C3[Parametrise, or close it, use Gauss and subtract the lid]
    D --> D1[1st kind integral, parametrise]
    E --> E1{Closed curve, analytic except at points?}
    E1 -->|yes| E2[Residues inside the curve]
    E1 -->|no, for example z conjugate| E3[Parametrise z and dz]
```

Green, Gauss and Stokes only work if the field has no singularity inside. Check that first.

### Which method in OE II

```mermaid
flowchart TD
    A[What is in the picture?] --> B[Wires with current]
    A --> C[Iron core with a winding]
    A --> D[A switch]
    A --> E[Harmonic source]
    A --> F[Moving or rotating loop]
    B --> B1[Add up the fields, then integrate B over the area for flux]
    C --> C1[Draw the magnetic circuit: NI = sum of H times l]
    D --> D1[Before, just after, long after. Then the exponential with tau = RC or L/R]
    E --> E1[Phasors and impedances, then Ohm and Kirchhoff]
    F --> F1[Induced voltage from the change of flux. Work = I times change of flux]
```

### Tools for each topic

| Topic | Tool | What to do with it |
|---|---|---|
| Curves, surfaces, tangent planes | [GeoGebra 3D](https://www.geogebra.org/3d) | draw the surface and the plane from the exam question and turn it around |
| Regions of integration | [Desmos](https://www.desmos.com/calculator) | type the inequalities, see the region, then swap the order |
| Vector fields, divergence, rotor | [Falstad 3D vector fields](https://www.falstad.com/vector3d/) | watch where the field spreads and where it turns |
| Complex functions and mappings | [Complex Analysis, interactive book](https://complex-analysis.com/) | see what a mapping does to lines and circles |
| Magnetic field of wires and coils | [Falstad magnetostatic fields](https://www.falstad.com/vector3dm/) | compare with your sketch and the right-hand rule |
| Induction | [PhET Faraday's law](https://phet.colorado.edu/en/simulations/faradays-law) | move the magnet, explain the sign of the voltage |
| Transients, AC, resonance | [Falstad circuit simulator](https://www.falstad.com/circuit/) | build the exam circuit and compare the curve with your result |
| Logic, flip-flops, counters | [CircuitVerse](https://circuitverse.org/simulator) | build your solution and try every input |
| VHDL | [EDA Playground](https://www.edaplayground.com/) | simulate the examples from the Zbirka |
| Networks | [Wireshark](https://www.wireshark.org/) | open a web page, find DNS, TCP and HTTP |
| Uncertainty | paper | draw the distribution (rectangular or normal) before you divide by anything |
| Formulas and definitions | [Anki](https://apps.ankiweb.net/) | 10 minutes a day, one card for each entry in the error log |

### In Mathematica

You need Mathematica for the lab test anyway, so use it for the pictures too:

```mathematica
(* a curve in space *)
ParametricPlot3D[{Cos[t], Sin[t], t}, {t, 0, 4 Pi}]

(* paraboloid and plane: their intersection is the curve C in exam 2022_1, question 5 *)
Plot3D[{x^2 + y^2, 4 x}, {x, 0, 4}, {y, -2, 2}]

(* a region of integration *)
RegionPlot[x^2 + y^2 <= 4 x && y >= 0, {x, 0, 4}, {y, 0, 2}]

(* a vector field in the plane *)
VectorPlot[{-y, x}, {x, -2, 2}, {y, -2, 2}]

(* where w = z/(z - 2) sends the region y <= x, exam 2026_3, question 3 *)
ParametricPlot[ReIm[(x + I y)/(x + I y - 2)], {x, -5, 5}, {y, -5, 5},
  RegionFunction -> Function[{u, v, x, y}, y <= x], PlotRange -> 3]
```

### One page for each topic

After each topic, make one A4 page from memory: the name in the middle, then the formulas, a sketch, when to use it, and one typical exam question. Compare it with the lecture and add what's missing in another colour. For Matematika III, these pages become your one allowed A4 sheet.

## Day by day

`izp_mat3_` is left out of the Matematika III exam names and `Izpit_OE2_UNI_` out of the OE II ones, so 2026_4 no. 1 means question 1 in `izp_mat3_2026_4.pdf`.

On class days there is only an evening block. Move the blocks if they don't fit your timetable, but keep the order. Every evening, spend 15 minutes on the error log.

<details open>
<summary><b>1–17 January: Matematika III, with some KS and OE II</b></summary>

| Day | Time | Subject | Topic | What to do |
|---|---|---|---|---|
| **Fri 1 Jan** | 18:00–20:30 | Mat III | Curves | P01–P02, Avditorne Sklop 01. First try izp_mat3_2026_1 for 30 min without notes, just to see what an exam looks like. |
| **Sat 2 Jan** | 09:00–12:00 | Mat III | Surfaces, normal, tangent plane | P03, Sklop 02, repetitorij R1. Exam questions: 2026_4 no. 1, 2023_4 no. 4, 2022_4 no. 1. |
|  | 14:00–17:00 | Mat III | Integrals with a parameter | P04–P05, Sklop 03, R2. Exam questions: 2026_1 no. 3, 2025_3 no. 1, 2025_1 no. 1. |
|  | 18:00–19:30 | KS + OE II | KS: P1 basics. OE II: Vaja 01 | 45 min each. KS: lecture P1. OE II: Vaja 01 (force on a charge, field of a conductor). |
| **Sun 3 Jan** | 09:00–12:00 | Mat III | Double integral | P06–P07, Sklop 04, R2. Sketch the region every time, then swap the order. Exam question: 2023_4 no. 1. |
|  | 14:00–17:00 | Mat III | New variables, uses of the double integral | P08–P09, Sklop 04, R3. Exam questions: 2022_4 no. 4, 2022_1 no. 2. |
|  | 18:00–19:30 | KS + OE II | KS: P2 networks. OE II: Vaja 02 | 45 min each. KS: lecture P2. OE II: Vaja 02 (magnetic forces). |
| **Mon 4 Jan** | 18:30–21:00 | Mat III | Triple integral | P10–P11, Sklop 05, R3. Cylindrical and spherical coordinates. Exam questions: 2025_3 no. 2, 2026_3 no. 5. |
|  | 21:15–22:00 | KS | P3a buses | Lecture P3a, labs Vaja 3 and Vaja 4. |
| **Tue 5 Jan** | 18:30–21:00 | Mat III | Gradient, divergence, rotor | P11–P13, Sklop 06. Exam question: 2025_3 no. 3. |
|  | 21:15–22:00 | OE II | Vaja 03: magnetic flux | Avditorne Vaja 03. |
| **Wed 6 Jan** | 18:30–21:00 | Mat III | Line integrals, Green, path independence | P14–P16, Sklop 07. Exam questions: 2025_1 no. 4, 2025_2 no. 4, 2026_3 no. 4. |
|  | 21:15–22:00 | KS | P3b Ethernet | Lecture P3b. |
| **Thu 7 Jan** | 18:30–21:00 | Mat III | Surface integrals, 1st and 2nd kind | P17, Sklop 08. Exam questions: 2026_1 no. 4, 2023_1 no. 5, 2023_4 no. 5. |
|  | 21:15–22:00 | OE II | Vaja 04: flux and torque | Avditorne Vaja 04. |
| **Fri 8 Jan** | 18:30–21:00 | Mat III | Gauss and Stokes | P18–P19, Sklop 09. Exam questions: 2026_4 no. 5, 2025_4 no. 5. |
|  | 21:15–22:00 | KS | P4 IP networks | Lecture P4, Vaja 5 (IP settings and calculation). |
| **Sat 9 Jan** | 09:00–12:00 | Mat III | Integral theorems: exam questions only | 2025_1 no. 5, 2024_1 no. 5, 2024_2 no. 5, 2022_4 no. 5. Say which theorem and why before you calculate. |
|  | 14:00–17:00 | Mat III | Complex functions, analytic functions | P19–P21. Exam questions: 2025_2 no. 2, 2024_2 no. 2, 2023_1 no. 3. |
|  | 18:00–19:30 | KS + OE II | KS: IP subnet problems. OE II: Vaja 05 | 45 min each. KS: Vadnica – Naloge IP računanje. OE II: Vaja 05 (boundary conditions). |
| **Sun 10 Jan** | 09:00–12:00 | Mat III | Complex integral | P22–P23. Exam questions: 2026_4 no. 2, 2025_4 no. 2, 2024_1 no. 2. |
|  | 14:00–17:00 | Mat III | Laurent series and residues | P24–P25. Exam questions: 2026_3 no. 2, 2025_3 no. 5, 2025_1 no. 2, 2023_2 no. 5. |
|  | 18:00–19:30 | KS + OE II | KS: P5 transport. OE II: Vaja 06 | 45 min each. KS: lecture P5. OE II: Vaja 06 (magnetic circuits). |
| **Mon 11 Jan** | 18:30–21:00 | Mat III | Real integrals with residues, conformal maps | P26–P27. Exam questions: 2026_4 no. 3, 2025_4 no. 3, 2026_3 no. 3, 2025_1 no. 3. |
|  | 21:15–22:00 | KS | P6a wireless, dB and dBm | Lecture P6a, Vaja 8 – Primeri nalog dB in dBm. |
| **Tue 12 Jan** | 18:30–21:00 | Mat III | Mathematica labs 1 and 2 (lab test) | Laboratorijske Sklop 01 and Sklop 02. Redo them without looking. |
|  | 21:15–22:00 | OE II | Vaja 07: inductance | Avditorne Vaja 07. |
| **Wed 13 Jan** | 18:30–21:00 | Mat III | Mathematica labs 3 and 4, A4 formula sheet | Laboratorijske Sklop 03 and Sklop 04. Write the first version of your A4 sheet. |
|  | 21:15–22:00 | KS | P6b Wi-Fi | Lecture P6b, Vaja 7. |
| **Thu 14 Jan** | 18:30–21:00 | Mat III | Full exam 2023_3, then correct it | Only the A4 sheet and handbook, no calculator. Write every mistake in the error log. |
|  | 21:15–22:00 | KS | P7 mobile | Lecture P7, Vaja 8. |
| **Fri 15 Jan** | 18:30–21:00 | Mat III | Full exam 2022_3, then correct it | Only the A4 sheet and handbook, no calculator. DS exam prep is also today (P1, see the DS timetable for the hour). |
| **Sat 16 Jan** | 09:00–12:00 | Mat III | Full exam 2022_2, then correct it | Same rules as the real exam. |
|  | 14:00–17:00 | Mat III | Full exam 2024_3, then correct it | Then redo everything in the error log that is still wrong. |
|  | 18:00–19:30 | KS | P8a applications, P8b DNS | Lectures P8a and P8b, Vaja 9. |
| **Sun 17 Jan** | 09:00–12:00 | Mat III | Full exam 2026_2, then correct it | Last full exam. Finish the A4 sheet. |
|  | 14:00–17:00 | Mat III | Error log and theory | Redo old mistakes. Explain each theorem out loud: what it says, when it applies. Stop by 17:00 and sleep. |

</details>

> **18 January, 8:00: Matematika III exam**

<details>
<summary><b>18–19 January: Komunikacijski sistemi</b></summary>

| Day | Time | Subject | Topic | What to do |
|---|---|---|---|---|
| **Mon 18 Jan** | 14:00–17:00 | KS | P9a web, P9b IoT, P10a cloud, P8d wired access | Four lectures, plus Vaja 10 and 11. Rest first, the Mat III exam is this morning. |
| **Tue 19 Jan** | 09:00–12:00 | KS | IP and dB problems | Both problem sheets again from the start, without notes. |
|  | 14:00–17:00 | KS | Go through P1 to P10 | One page of notes per lecture, then explain it without looking. Repeat what you missed in the sprotni testi. |

</details>

> **20 January: Komunikacijski sistemi exam**

<details>
<summary><b>21–26 January: Osnove elektrotehnike II</b></summary>

| Day | Time | Subject | Topic | What to do |
|---|---|---|---|---|
| **Thu 21 Jan** | 09:00–12:00 | OE II | Field and flux of conductors | Vaja 01 and 03, videos on Biot-Savart and magnetni pretok. |
|  | 14:00–17:00 | OE II | Field and flux: exam questions | 2025_01_23 no. 1–2, 2025_06_16 no. 1, 2025_06_27 no. 1, 2025_09_03 no. 1–2, 2026_02_09 no. 2, 2026_06_12 no. 1–2. |
| **Fri 22 Jan** | 09:00–12:00 | OE II | Force, torque, work, magnetisation | Vaja 02, 04 and 05. |
|  | 14:00–17:00 | OE II | Force and work: exam questions | 2026_06_29 no. 1–2, 2026_09_03 no. 1–2, 2025_06_27 no. 3, 2026_02_09 no. 3. |
| **Sat 23 Jan** | 09:00–12:00 | OE II | Magnetic circuits with an air gap | Vaja 06. 2025_01_23 no. 3, 2025_06_16 no. 2, 2026_06_12 no. 3, 2026_06_29 no. 3, 2026_09_03 no. 3. |
|  | 14:00–17:00 | OE II | Induction, inductance, energy | Vaja 07. 2025_06_16 no. 3, 2025_06_27 no. 2, 2025_09_03 no. 3–4. |
| **Sun 24 Jan** | 09:00–12:00 | OE II | AC circuits: phasors, impedance, power | Vaja 09. Draw a phasor diagram every time. 2025_09_03 no. 5, 2025_06_27 no. 5, 2026_02_09 no. 1 and 5. |
|  | 14:00–17:00 | OE II | Resonance, coupled coils, transformer, three-phase | Vaja 10. 2025_06_16 no. 5, 2025_01_23 no. 4, 2026_06_12 no. 4, 2026_09_03 no. 4. |
| **Mon 25 Jan** | 09:00–12:00 | OE II | Transients (the switch question) | Vaja 08. 2025_01_23 no. 5, 2025_06_16 no. 4, 2025_06_27 no. 4, 2026_02_09 no. 4, 2026_06_12 no. 5, 2026_06_29 no. 5, 2026_09_03 no. 5. |
|  | 14:00–17:00 | OE II | Full exam 2024_06_17, then correct it | Only the eFE formula sheet and calculator. |
| **Tue 26 Jan** | 09:00–12:00 | OE II | Full exam 2024_06_28, then correct it | Only the eFE formula sheet and calculator. |
|  | 14:00–17:00 | OE II | Full exam 2024_09_03, error log | Print the unmodified formula sheet from eFE. Stop by 17:00 and sleep. |

</details>

> **27 January, 10:00: Osnove elektrotehnike II exam**

<details>
<summary><b>28 January–1 February: Digitalne strukture</b></summary>

| Day | Time | Subject | Topic | What to do |
|---|---|---|---|---|
| **Thu 28 Jan** | 09:00–12:00 | DS | Boolean algebra, logic gates | Zbirka 1.1–1.2, AV1. |
|  | 14:00–17:00 | DS | Minimisation | AV2, Zbirka 1.3. |
| **Fri 29 Jan** | 09:00–12:00 | DS | Encoders, MUX, adders, comparators | Zbirka 2.2–2.5, AV3–AV4. |
|  | 14:00–17:00 | DS | Programmable logic, extra problems | Zbirka 2.6–2.7. |
| **Sat 30 Jan** | 09:00–12:00 | DS | Hazards | Zbirka chapter 3, AV5. |
|  | 14:00–17:00 | DS | Flip-flops, counters | Zbirka 4.2 and the start of 4.3, AV7–AV8. |
| **Sun 31 Jan** | 09:00–12:00 | DS | Sequential synthesis, Moore and Mealy | Zbirka 4.3: state diagram, table, minimisation, circuit. |
|  | 14:00–17:00 | DS | Sequential circuits: extra problems | Zbirka 4.4. |
| **Mon 1 Feb** | 09:00–12:00 | DS | VHDL | Zbirka chapter 5, AV6. |
|  | 14:00–17:00 | DS | Mixed problems and your 15 Jan notes | One problem from each chapter without notes, then the exam prep notes. Stop by 17:00. |

</details>

> **2 February: Digitalne strukture exam**

<details>
<summary><b>3–10 February: Meritve</b></summary>

| Day | Time | Subject | Topic | What to do |
|---|---|---|---|---|
| **Wed 3 Feb** | 09:00–12:00 | Meritve | Lectures 01–04: units, errors, uncertainty | Read quickly, mark what you don't understand. |
|  | 14:00–17:00 | Meritve | Units, type B uncertainty | Zbirka pages 2–15. |
| **Thu 4 Feb** | 09:00–12:00 | Meritve | Standard uncertainty and the measurement result | Zbirka pages 16–30. |
|  | 14:00–17:00 | Meritve | Testing and calibration | Zbirka pages 31–42, lecture 05. |
| **Fri 5 Feb** | 09:00–12:00 | Meritve | Connecting instruments, systematic error | Zbirka pages 43–59, lecture 06. |
|  | 14:00–17:00 | Meritve | Operating properties | Zbirka pages 60–66, lecture 08. |
| **Sat 6 Feb** | 09:00–12:00 | Meritve | Static properties | Zbirka pages 67–80, lecture 08. |
|  | 14:00–17:00 | Meritve | Dynamic properties | Zbirka pages 81–91, lectures 07 and 08. |
| **Sun 7 Feb** | 09:00–12:00 | Meritve | Parameters of time-varying signals | Zbirka pages 92–102, lecture 09. |
|  | 14:00–17:00 | Meritve | Statistics of measured values | Zbirka pages 103–114, lecture 03. |
| **Mon 8 Feb** | 09:00–12:00 | Meritve | Measurement methods | Zbirka pages 115–133, lecture 06. |
|  | 14:00–17:00 | Meritve | Signal conditioning, bridges | Zbirka pages 134–141, lecture 10. |
| **Tue 9 Feb** | 09:00–12:00 | Meritve | Redo every problem you got wrong | Use the error log. |
|  | 14:00–17:00 | Meritve | Mixed set 1 | One problem from each of the 13 chapters, without notes. |
| **Wed 10 Feb** | 09:00–12:00 | Meritve | Mixed set 2 | A different problem from each chapter, without notes. |
|  | 14:00–17:00 | Meritve | Error log, oral exam basics | Definitions from lectures 02–08. Stop by 17:00 and sleep. |

</details>

> **11 February: Meritve exam**
