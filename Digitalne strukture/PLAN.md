# Digitalne strukture: start from zero, pass on 2 February

Written exam: **Tue 2 Feb 2027**. Second date: **Tue 9 Feb**. The hour and the room are not in the files here, look in STUDIS.

You study this subject in ten blocks of three hours, from 28 January to 1 February. Each block has one lesson in [LESSONS.md](LESSONS.md) and a list of problems on this page. The timetable for all subjects is in [STUDY.md](../STUDY.md#day-by-day).

[What the exam is](#what-the-exam-is) · [Before 28 January](#before-28-january) · [What to pass with](#what-to-pass-with) · [What depends on what](#what-depends-on-what) · [Your first hour](#your-first-hour) · [The ten blocks](#the-ten-blocks) · [Problem lists](#problem-lists) · [If you are behind](#if-you-are-behind) · [Mock exams](#mock-exams) · [Exam day](#exam-day)

**Short names**

| Short | File |
|---|---|
| `Zbirka p29` | page 29 of the PDF [Zbirka rešenih nalog 2022](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>). The number printed on the paper is 8 smaller (PDF p29 = printed 21). |
| `1.16`, `D1.9` | problem numbers in the Zbirka. `D` means **dodatna naloga**: only the final answer is given, no steps. |
| `AV2 p11` | page 11 of an exercise lesson in [Avditorne 2026-27](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27>) |
| `P7 p12` | page 12 of lecture 7 in [1 Predavanja](<../originals/Digitalne strukture/1 Predavanja>) |
| `PV p42` | page 42 of the [VHDL and FPGA lecture](<../originals/Digitalne strukture/1 Predavanja/Načrtovanje in realizacija digitalnih vezij z VHDL-om in FPGA-ji.pdf>) |

Open the PDFs, not the text copies, when you read formulas. The text copies lose the line above a letter, and that line means NOT.

## What the exam is

**Known, from the materials:**

- You need a positive lab grade before you may write the exam: "Pozitivna ocena laboratorijskih vaj je pogoj za opravljanje pisnega dela izpita." ([Delovni zvezek](<../originals/Digitalne strukture/2 Vaje/Laboratorijske/DS-Delovni-zvezek-2026.pdf>) p5). Positive means 50 of 100 points, and you must have been at 5 labs or more.
- The lab grade is **1/3 of the final grade** (AV0 p7).
- There is an exam preparation lesson, **Priprava na izpit, on 15 January in P1** ([Plan vaj](<../originals/Digitalne strukture/0 Info/Plan vaj 2026-27.pdf>)).

**Not known. Nothing here says it:**

- how many questions there are, how long it takes, how points are shared
- how many points you need to pass
- if you may bring notes, a formula sheet or a calculator
- if there is an oral or theory part
- if VHDL is asked, and if you must write code or only read it

There are no past exams in this repo. So this plan uses the next best thing: what the Zbirka and the exercise lessons spend their pages and tasks on.

| Topic | Zbirka | Numbered tasks in AV | Blocks |
|---|---|---|---|
| Boolean algebra, gates, K-maps | chapter 1, 32 pages | 1 to 5 | 1, 2, 3 |
| MUX, decoder, adder, comparator, programmable logic | chapter 2, 38 pages | 6, 7, 11 to 13 | 4, 5 |
| Hazards | chapter 3, 18 pages | 14, 15 | 5 |
| Flip-flops, counters, state machines | chapter 4, **54 pages** | 19 to 24 | 6, 7, 8, 10 |
| VHDL | chapter 5, 21 pages | 16 to 18 | 9 |

Chapter 4 is the biggest and builds on chapter 1. That is why K-maps come early and state machines get the most time.

## Before 28 January

Small things, about one hour in total. They don't touch the maths and KS days.

- [ ] Check your lab points and your number of labs. If one is missing, ask about the extra lab date now. The Delovni zvezek p5 promises one at the end of the semester.
- [ ] The exercise lesson in the week of 4 January is about Moore, Mealy and fewer states (Plan vaj). There are no slides of it here, so go and take notes. You need them for block 8.
- [ ] Sign up for 2 February in STUDIS and write down the hour and the room.
- [ ] **Go to the exam preparation on 15 January** and ask the five questions in "Not known" above. Write down every problem that is solved there.
- [ ] Put those notes in block 10. If they differ from this plan, **the notes win**.

## What to pass with

If you learn only this, learn it well. This is my choice from the page counts above, not an official list.

1. **Truth table ↔ function ↔ circuit**, in every direction (L2).
2. **K-map with 3 and 4 variables**: MDNO from the ones, MKNO from the zeros, then only NAND or only NOR (L3).
3. **A function with a multiplexer** 8/1 and 4/1 (L4).
4. **Static hazard**: find it in the K-map, add the missing group (L5).
5. **The flip-flop tables** of D, T and JK, both ways (L6).
6. **The state machine recipe**: diagram, state table, coding, excitation table, K-maps, equations (L7).
7. **Moore or Mealy**, a sequence detector, and merging states (L8).

Points 2, 5 and 6 carry almost everything else. A sequential question is a K-map question with a longer start.

## What depends on what

An arrow means "learn this first".

```mermaid
flowchart TD
    L1[L1 Numbers and Boolean algebra] --> L2[L2 Gates and truth tables]
    L2 --> L3[L3 K-maps, NAND and NOR]
    L2 --> L4[L4 MUX, decoder, adder]
    L3 --> L4
    L4 --> L5a[L5a PROM, PAL, PLA]
    L3 --> L5b[L5b Hazards]
    L2 --> L6[L6 Flip-flops]
    L3 --> L7[L7 Counters, circuit from a diagram]
    L6 --> L7
    L7 --> L8[L8 Moore, Mealy, fewer states]
    L6 --> L9[L9 VHDL]
    L4 --> L9
    L7 --> L10[L10 Circuit back to diagram]
    L8 --> L10
```

Stuck? Go back along the arrow, not forward.

| You are stuck on | The real problem is usually |
|---|---|
| a state machine | the excitation table of the flip-flop (L6) |
| the equations of a state machine | K-maps with X (L3) |
| a multiplexer | reading a truth table in groups of two rows (L2) |
| a hazard | seeing which groups touch in a K-map (L3) |
| PLA | the minimal form (L3) |
| reading a circuit | De Morgan (L1) |

## Your first hour

You need paper, a pencil and a timer. Nothing to install. Do it any evening before 28 January, or use it as the first hour of block 1.

| Minute | Do this |
|---|---|
| 0 to 5 | Write 0 to 15 in binary, four digits each: 0000, 0001, 0010, up to 1111. Every truth table and K-map uses this list. |
| 5 to 15 | Read "In one sentence", "Words" and "The idea" of [L1](LESSONS.md#l1--number-systems-and-boolean-algebra). |
| 15 to 25 | AV0 p15: what is binary 100.11 in decimal? AV0 p16 a): what is 0.625 in binary? Try first, then check below. |
| 25 to 30 | Draw three small truth tables from memory: AND (1 only if both are 1), OR (1 if at least one is 1), NOT (turns 0 and 1 around). |
| 30 to 45 | Read the sentence on AV1 p1: "The device should start when switches A and B are both on, or when switch C is off." Write it as a function, then fill in the 8 rows. Check with the table on AV1 p5. |
| 45 to 55 | Zbirka p11, problem 1.1. Cover the answers. Do a) and b), uncover, compare. |
| 55 to 60 | Write two lines: what was new, and what was unclear. That is the start of your error log. |

<details>
<summary>Answers for minutes 15 to 45</summary>

- Binary 100.11 = 4 + 0 + 0 + 1/2 + 1/4 = **4.75**.
- 0.625 = 1/2 + 1/8 = binary **0.101**.
- $`Y = A \cdot B + \overline{C}`$. It is 1 in rows 000, 010, 100, 110 and 111, and 0 in rows 001, 011 and 101.

</details>

If you got through this hour, you can start. Every later topic is made of these pieces.

## The ten blocks

Each block: 10 minutes redo, 25 to 45 minutes lesson, a 10 minute break, then the list. All times are my guess. The blocks are full, so leave the spare problems for last.

| Date | Time | Block | Lesson | First 10 minutes: redo without notes |
|---|---|---|---|---|
| **Thu 28 Jan** | 09:00–12:00 | 1 | L1 Number systems and Boolean algebra | binary 0 to 15 |
| | 14:00–17:00 | 2 | L2 Gates, truth tables and full forms | De Morgan, one line each way |
| **Fri 29 Jan** | 09:00–12:00 | 3 | L3 Karnaugh maps and minimal forms | 1.10 |
| | 14:00–17:00 | 4 | L4 Multiplexer, decoder, adder, comparator | one K-map from 1.14 |
| **Sat 30 Jan** | 09:00–12:00 | 5 | L5 Programmable logic and hazards | 2.14 b) |
| | 14:00–17:00 | 6 | L6 Latches and flip-flops | 3.6 |
| **Sun 31 Jan** | 09:00–12:00 | 7 | L7 Counters, circuit from a state diagram | tables of D, T and JK |
| | 14:00–17:00 | 8 | L8 Moore, Mealy and fewer states | excitation table of 4.6 |
| **Mon 1 Feb** | 09:00–12:00 | 9 | L9 VHDL, then mock exam 1 | state diagram of 4.11, then VHDL 85 min, mock 75 min |
| | 14:00–17:00 | 10 | L10 Circuit back to diagram, then mock exam 2. **Stop at 17:00.** | what you got wrong in mock 1 |

## Problem lists

**Learn** = cover the solution, do one line, uncover, compare. **Test** = alone, no notes. **Spare** = only if you have time left. Do them in the order written.

In brackets: PDF page in the Zbirka, then minutes. Pages of other files are written with their name.

### Block 1: Thu 28 Jan, 09:00–12:00, L1 Number systems and Boolean algebra

- **Read first:** Lecture 1 p14-15, p17-19, p24. Lecture 2 p5-10, p15 (20 min)
- **Learn:** AV0 tasks 1, 2 (AV0 p15-16, 10) · 1.1 (p11, 10) · 1.2 (p11, 5) · 1.3 (p11-12, 15) · 1.4 (p12, 15) · AV1 task 3 a, b (AV1 p8, 7)
- **Test:** D1.2 (p34, 5) · 1.9 a (p17, 8) · D1.5 b, c (p35, 7)
- **Spare:** D1.1 (p34, 5)

### Block 2: Thu 28 Jan, 14:00–17:00, L2 Gates, truth tables and full forms

- **Read first:** Lecture 3 p18-21, p25-27, then p8-14 (20 min)
- **Learn:** 1.5 (p14, 10) · 1.6 (p15, 10) · 1.7 (p15-16, 5) · 1.8 (p16-17, 5) · 1.10 (p18, 15) · 1.12, full forms only (p20-22, 25)
- **Test:** D1.3 (p34-35, 5) · D1.7 (p36, 10) · D1.8 (p36, 10)
- **Spare:** 1.9 b, c (p17) · D1.5 a (p35) · AV1 task 3 c (AV1 p8) · 1.11 (p18-20, 15) · D1.6 (p35, 10) · D1.13 (p38, 15) · D1.4 (p35, 5)

### Block 3: Fri 29 Jan, 09:00–12:00, L3 Karnaugh maps and minimal forms

- **Read first:** Lecture 3 p13-17, p30-36. AV2 p1-2, p6, p8 (10 min)
- **Learn:** 1.12, minimal forms (p20-23, 10) · 1.13 (p24-25, 8) · 1.14 (p25-27, 15) · 1.15 (p27-29, 12) · 1.16 (p29, 8) · 1.17 (p29-31, 15) · 1.18 (p31-32, 5)
- **Test:** D1.9 and D1.10 (p37, 15) · D1.12 (p38, 7) · AV2 task 5 (AV2 p13, 12)
- **Spare:** AV2 tasks 4a, 4b (AV2 p11-12, 16) · 1.19 (p32) · D1.11 (p38) · D1.15 (p40). Skip AV4 task 13, it is the same function as D1.12.

### Block 4: Fri 29 Jan, 14:00–17:00, L4 Multiplexer, decoder, adder, comparator

- **Read first:** Lecture 4 p5-11, p14-18, p24-26, p28-31, p35-36 (10 min)
- **Learn:** 2.1 (p43-44, 8) · 2.2 (p44-45, 5) · 2.4 (p48-50, 6) · 2.5 (p50, 6) · AV3 task 6 (AV3 p10-11, 8) · AV3 task 7 (AV3 p12, 8) · 2.7 (p51-52, 8) · 2.10 (p57-58, 12) · 2.13 (p61, 4) · 2.14 (p62-63, 15)
- **Test:** D2.2 (p72, 4) · D2.6 (p73, 5) · 2.11 (p58-59, 12) · AV4 task 12 (AV4 p2, 8)
- **Spare:** D2.3 (p72) · D2.12 (p76) · D2.1 (p71) · 2.3 (p45-47) · D2.7 (p73-74) · D2.5 (p73) · D2.9 (p74) · 2.9 (p54-55) · 2.12 (p59-60) · AV4 task 11 (AV4 p1) · D2.10 (p75) · 2.8 (p52-53) · D2.8 (p74, hard) · D2.4 (p72, looking up chips)

### Block 5: Sat 30 Jan, 09:00–12:00, L5 Programmable logic and hazards

- **Read first:** Lecture 5 p8-11, p18-20, p22-24. Lecture 3 p40-45 (15 min)
- **Learn:** 2.15 (p65-66, 12) · 2.16 (p66-68, 18) · 3.1 (p80-81, 5) · 3.3 (p82-83, 15) · 3.6 (p87-88, 15) · 3.8 (p90, 12) · AV5 task 14 (AV5 p12-13, 15)
- **Test:** D2.13 (p76, 5) · D2.14 (p77, 10) · D3.4 (p92-93, 10)
- **Spare:** AV5 task 15 (AV5 p14, 10) · D3.2 (p92, 8) · 3.4 (p83-84) · 3.5 (p85-86) · D3.1 (p91) · D3.3 (p92) · D3.6 (p94-95) · 2.17 (p69-70) · 3.2 (p81) · VHDL lecture tasks 12, 13 (PV p19-22)

### Block 6: Sat 30 Jan, 14:00–17:00, L6 Latches and flip-flops

- **Read first:** Zbirka p98-104. AV7 p4-9. Lecture 7 p5-8, p25-27, p31-33, p40 (25 min)
- **Learn:** AV7 task 19 (AV7 p10-11, 5) · task 20 (AV7 p12-13, 5) · task 21 (AV7 p14-15, 10) · 4.1 (p106-107, 20) · AV7 task 22 (AV7 p17-23, 25)
- **Test:** D4.5 (p144-145, 25)
- **Spare:** 4.2 (p107-108) · D4.10 (p148-150, 30)

### Block 7: Sun 31 Jan, 09:00–12:00, L7 Counters, circuit from a state diagram

- **Read first:** Lecture 7 p42-48, p56-58, p77-82. AV8 p3-5 (20 min)
- **Learn:** 4.3 (p108-110, 15) · AV8 task 23 (AV8 p8-10, 10) · 4.5, circuit 1 (p112-114, 15) · 4.6 (p116-119, 25) · AV8 task 24 (AV8 p13-17, 20)
- **Test:** D4.1 (p142, 10)
- **Spare:** D4.2 (p142, 20) · 4.5, circuit 2 (p114-116, 15) · 4.4 (p110-112, 15, read the error note in L7 first)

### Block 8: Sun 31 Jan, 14:00–17:00, L8 Moore, Mealy and fewer states

- **Read first:** Lecture 7 p59-61, p76, p77-82. Zbirka p105 (15 min)
- **Learn:** 4.7 (p119-121, 25) · 4.8 (p122-123, 10) · 4.9 (p124-126, 20) · 4.11 (p129-131, 30)
- **Test:** D4.4 (p144, 10) · D4.7 (p146, 10)
- **Spare:** D4.3 (p143, 30) · D4.8 (p146-147, 25). Skip D4.6, it is the same table as 4.9.

### Block 9: Mon 1 Feb, 09:00–12:00, L9 VHDL, then mock exam 1

- **Read first:** Zbirka sections 5.1 to 5.4: p151-156, p159-163, p165-169 (25 min). **Cover the grey boxes on p160 and p164**, they are in the mocks. Skip AV6 p56-57 and PV p43 and p56, same tasks.
- **Learn:** 5.1 (p157, 4) · 5.2 (p157-158, 6)
- **Test:** D5.1 (p171, 2) · VHDL lecture task 4b (PV p47, 8) · AV6 tasks 4c, 4d (AV6 p61, 10)
- **Spare:** AV8 p11-12 · AV7 p39 · Zbirka p166, p169-171 · AV6 p63-66

### Block 10: Mon 1 Feb, 14:00–17:00, L10 Circuit back to diagram, then mock exam 2

- **Read first:** Your notes from 15 January (10 min)
- **Learn:** 4.13 (p133-134, 12) · 4.15 (p137-139, 18)
- **Test:** 4.16 (p139-141, 20)
- **Spare:** 4.14 (p134-137) · D4.9 (p147-148) · Lecture 7 p54-77

## If you are behind

Cut in this order. Start at the top.

1. All **spare** problems. That already drops the long multiplexer problems (2.8, 2.9) and dynamic hazards (3.5, D3.6).
2. PROM, PAL and PLA: keep only 2.15 and the idea of which part is fixed. Drop 2.16, D2.13 and D2.14.
3. Small building blocks: drop 2.1, 2.5 and D2.2.
4. Number codes: drop the BCD part of lecture 1. Keep binary and the Gray order 00, 01, 11, 10.
5. VHDL: keep only reading code. Skip writing it. If the 15 January lesson says VHDL is on the exam, do not cut it.
6. Mock exam 2. Do its question 1 and question 4 only.

Never cut K-maps (block 3), the flip-flop tables (block 6) or the state machine recipe (block 7).

**Lost a whole block?** Put blocks 5 and 6 together: 40 minutes of hazards, no programmable logic, then flip-flops. Don't move block 7 or 8.

## Mock exams

**This format is my own guess.** I don't know how many questions the real exam has or how long it is. I took one problem from each big topic, and 75 minutes so that it fits in the block. If you learn the real format on 15 January, change it.

Rules: 75 minutes, paper only, no notes, phone away. Write down your choice of method before you start each question. These problems are not used anywhere else in this plan, so don't look at them early.

| | Mock exam 1 (Mon 1 Feb, morning) | Points | Mock exam 2 (Mon 1 Feb, afternoon) | Points |
|---|---|---|---|---|
| 1 | **D1.14** (Zbirka p39): minimal form, NAND or NOR | 20 | **1.20** (Zbirka p33): minimal form, NAND or NOR | 20 |
| 2 | **2.6** (p50): a function with 4/1 multiplexers | 20 | **D2.11** (p75): primes in Gray code with an 8/1 multiplexer | 20 |
| 3 | **3.7** (p89): find and remove hazards | 20 | **D3.5** (p93): hazards in both forms | 20 |
| 4 | **4.12** (p131): detector for 110 or 010, Moore, D cells | 30 | **4.10** (p127): Moore table to Mealy circuit, JK cells | 30 |
| 5 | **5.3** (p160): value of a VHDL vector | 10 | **5.4** (p164): value of a VHDL output | 10 |

Points are also my guess. Under 50, redo the lesson of your worst question before anything else. Over 70, fix the single mistakes and stop.

**Where the solutions are**, all checked with a script:

<details>
<summary>Mock exam 1</summary>

1. p39. Remember that the Zbirka numbers maxterms in reverse (see L2), so the zeros are in rows 0, 2, 3, 9, 10, 11 and 13. $`f = (x_2+\overline{x_3})(\overline{x_1}+x_3+\overline{x_4})(x_1+x_2+x_4)`$, so NOR.
2. p51. $`f = x_1x_2\overline{x_3} + \overline{x_1}x_2x_3 + \overline{x_1}x_3x_4`$. Two multiplexers.
3. p89. There are four dangerous transitions, and three extra groups cover them: $`x_3x_4`$, $`\overline{x_1}x_2\overline{x_3}`$ and $`x_1x_2\overline{x_4}`$.
4. p131 to p132. The printed solution stops at the state diagram with four states. The question also asks for the equations, so here they are, with the codes $`S_A=00`$, $`S_B=01`$, $`S_C=10`$, $`S_D=11`$ for $`Q_1Q_2`$:

```math
D_1 = xQ_2 + Q_1\overline{Q_2} \qquad D_2 = \overline{x} + \overline{Q_1}\,\overline{Q_2} \qquad y = Q_1Q_2
```

   With other codes you get other equations. Check yours by going through all 8 rows of the excitation table.

5. p160. C = "0010".

</details>

<details>
<summary>Mock exam 2</summary>

1. p33 to p34. The function is 1 in rows 3, 4 and 5. $`f = x_1\overline{x_2} + \overline{x_1}x_2x_3`$, NAND, pair {7, 3}.
2. p75. Ones in rows 2, 3, 4, 7, 11 and 14. With $`x_2x_3x_4`$ as the address, the inputs 0 to 7 are $`0, 0, \overline{x_1}, 1, \overline{x_1}, 0, x_1, \overline{x_1}`$. With another address the inputs are different and can still be right.
3. p93 to p94. The MKNO has one hazard, between rows 8 and 12. The extra sum is $`\overline{x_1}+x_4`$. The MDNO has none.
4. p127 to p128. Keep all four states, move the output from the state to the arrow that goes into it.
5. p164. A = "11", so F = "110".

</details>

After each mock: 20 minutes with the error log (for mock 1 at the start of the lunch break, the block itself is full). For each lost point write **what I did, what was right, and the rule**.

## Exam day

- Read all questions first. Start with the one where you know the recipe, not with number 1.
- Copy the function or the table carefully, then check it against the question. One wrong bit breaks everything after it.
- Write the rows of every truth table in binary order. Write K-map columns as **00, 01, 11, 10**.
- Show every step: table, map, groups, equation. Then a small mistake is easier to see, also for the person who marks it.
- For a state machine, always write the state table, even if you can't finish the circuit.
- Last 5 minutes: put two rows of the table into your final equation.

If 2 February goes badly, you have until 9 February, but Meritve is on 11 February. Keep those days for the topics you lost points on, not for a new round of all ten lessons.
