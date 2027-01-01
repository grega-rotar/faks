# Meritve: how to learn all of it

Exam: **Thu 11 February 2027**. Main study block: **3–10 February**.

**[Start here if you know nothing](#start-here-if-you-know-nothing)** · [Lessons from zero](LESSONS.md) · [Zbirka](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>) · [Map](#the-map) · [Daily plan](#daily-plan) · [The rules](#the-7-rules-behind-almost-everything) · [Stages](#the-stages) · [Mock exams](#mock-exams) · [Theory](#theory-questions) · [Mistakes in the materials](#mistakes-in-the-materials)

## Start here if you know nothing

**What the subject is.** Every measurement is a little wrong, because the instrument is not perfect, it disturbs the circuit, and repeated readings are never exactly the same. In Meritve you learn to calculate *how* wrong, correct what you can, and write the result as a value with an uncertainty. The maths is mostly percent, square roots and small resistor circuits, and the same few steps come back in almost every problem.

Each stage below has a lesson in [LESSONS.md](LESSONS.md) that explains it from zero. Order for every stage: **lesson → the *Learn* problems here → the *Test* problem without notes.**

### Your first 3 hours

Do this once in January if you find a free slot, so the last lectures (6 and 13 January) make more sense. If you don't, it is the morning of Wed 3 February.

| Time | Do this |
|---|---|
| 0:00–0:10 | Take paper, a pen and your calculator. Open [LESSONS.md](LESSONS.md) and the [Zbirka](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>). Write "Error log" on one sheet and "Formulas" on another. |
| 0:10–0:50 | [Lesson 0](LESSONS.md#stage-0-maths-and-circuits), parts A–D and J: percent, ppm, prefixes, roots, calculator. Type every example yourself. |
| 0:50–1:00 | Break. |
| 1:00–1:35 | Lesson 0, parts F–H: Ohm's law, series and parallel, dividers. Skip E and I for now. |
| 1:35–1:55 | Both examples of lesson 0 on paper, then *Your turn* 1 and 2. |
| 1:55–2:05 | Break. |
| 2:05–2:30 | [Lesson 1](LESSONS.md#stage-1-one-instrument-type-b): words, the idea, the first example. Write $u=M/\sqrt3$ and $u=Q/(2\sqrt3)$ on the formula sheet. |
| 2:30–2:45 | Problem 9 (Zbirka p10) with the solution covered. Uncover one line at a time. |
| 2:45–2:55 | *Your turn* in lesson 1. |
| 2:55–3:00 | Write down what went wrong in the error log. Next time: the rest of stage 1, then stage 2. |

After these 3 hours you have solved one real exam problem.

### What is enough to pass

You need 50% on the written exam. 11 February is the second of the two winter dates in the course rules (the first is 26 January), so there is no other try this winter. I don't know how many problems there are or which topics come, so this order is a judgement from how many of the 140 problems each stage covers and how much depends on it.

| Priority | Stages | Why |
|---|---|---|
| **Minimum, do these first** | 0, 1, 2, 3, 4, 7, plus types 6a–6b (stage 7 needs them) | Stages 1–4 and 7 cover 63 of the 140 problems, and the rest builds on them |
| **Next, for a safe pass** | 10, 5, 12 | 41 more problems, and the steps repeat a lot |
| **If there is time** | 11, 8, rest of 6, 13 | 11 is short: 5 problems |
| **Drop first** | 9, and types 4e, 6d, 10f, 12d | Few problems, or a lot of new work for one type |

Don't drop the 20 minutes of theory in the evening. Below 80% on the written exam you also have an oral.

## What the analysis shows

1. **140 problems are really about 58 types.** Many are the same problem with new numbers (12 and 14 are even identical). Learn the type once, test yourself on a second one, and keep the copies for mock exams.
2. **Don't go through the Zbirka from page 1.** Its chapters aren't in learning order. Problems 7, 8 and 10 are in chapter 2 but need dynamics from chapter 8. Problem 23 is in chapter 3 but needs the methods from chapter 11.
3. **Uncertainty is the base.** Connecting instruments, calibration, methods, bridges and dynamics all end with "find u" or "is the error small compared with u?".
4. **Some calculations are only in the lectures**, for example aliasing, transformer phase error, current clamps and reliability. They are listed in [stage 13](#stage-13-si-theory-and-lecture-only-calculations).

**Finding a problem:** problem number + 1 = PDF page. Problem 49 is on page 50.

**Grade:** written 60, oral 20, labs 20. You need 50% on the written exam, and all labs done. With 80% or more you can skip the oral.

## The map

An arrow means "learn this first".

```mermaid
flowchart TD
    S0[0 Maths and circuits] --> S1[1 One instrument, type B]
    S1 --> S2[2 Repeated readings, type A + B]
    S2 --> S3[3 Indirect measurement]
    S3 --> S4[4 Connecting instruments]
    S2 --> S5[5 Calibration and testing]
    S2 --> S6[6 Noise, averaging, ENOD]
    S4 --> S7[7 Measurement methods]
    S6 --> S7
    S1 --> S8[8 Static properties]
    S7 --> S9[9 Bridges]
    S8 --> S9
    S0 --> S10[10 Dynamics, 1st order]
    S4 --> S10
    S10 --> S11[11 Operating conditions]
    S0 --> S12[12 AC signals]
    S13[13 SI and theory, a bit every evening]
```

If time runs out, protect stages **1 → 2 → 3 → 4 → 7**. The rest depends on them.

## Before February

- [ ] **At the lecture on 6 or 13 January** (lectures end on the 13th), ask: how many problems and how much time, what you may bring, whether the written exam includes theory from lecture 5, and the open questions marked **ASK** in [Mistakes in the materials](#mistakes-in-the-materials).
- [ ] Finish all labs. Each lab is also exam practice:

| Lab | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Topic | connecting | response time | Fourier, scope | voltage methods | resistance methods | Wheatstone | calibration | statistics | energy meter | nonlinearity, clamps |
| Stage | 4 | 10 | 12 | 7 | 4, 7 | 9 | 5 | 2, 6 | 5 | 8 |

The rules say there are **11** labs, L01 p4 lists only these 10 ("10+1"). Ask which one is the 11th if you don't know. The slides marked "VAJA 11" are about repeatability and reproducibility (L04 p44–45) and current clamps (L10 p24).

- Stage 0 comes almost free: you practise partial derivatives in Matematika III and RC circuits in OE II during January.

## Daily plan

| Day | 09:00–12:00 | 14:00–17:00 | Evening, 20 min of theory |
|---|---|---|---|
| **Wed 3 Feb** | Stage 0 test, stage 1 | Stage 2 | Block 1 |
| **Thu 4 Feb** | Stage 3 | Stage 4, types a–d | Block 2 |
| **Fri 5 Feb** | Stage 4, types e–h | Stage 5 | Block 3 |
| **Sat 6 Feb** | Stage 6 | Stage 7, types a–d | Block 4 |
| **Sun 7 Feb** | Stage 7, types e–g, then **mock 1** | Stage 8 | Block 5 |
| **Mon 8 Feb** | Stage 9 | Stage 10, types a–d | Block 6 |
| **Tue 9 Feb** | Stage 10, types e–g, stage 11 | Stage 12 | Block 7 |
| **Wed 10 Feb** | Stage 13, redo everything from the error log | **Mock 2**, formulas. Stop at 17:00. | Sleep |

**If you fall behind:** skip the *Spare* problems first, then types 4e, 6d, 9c, 10f and 12d. Never skip a mock exam.

### How to do each type

1. **Learn:** cover the solution. Write one step, uncover, compare. Say why that step is there.
2. **Test:** the second problem with no notes. Stuck for 10 minutes? Read one line and go on.
3. **Got it right?** Go to the next type. **Got it wrong?** Write the mistake in the error log and do a *Spare* that isn't marked ¹ or ². Those are saved for mock exams 1 and 2.
4. **Next morning:** redo yesterday's wrong ones first, before anything new.

## The 7 rules behind almost everything

**1. Turn every piece of information into a standard uncertainty u.**

| You are given | u |
|---|---|
| limit of error M (specs, class, "± value") | $M/\sqrt3$ |
| resolution Q (1 digit, part of a scale division) | $Q/(2\sqrt3)$ |
| largest and smallest value | $(max-min)/(2\sqrt3)$ |
| n readings with standard deviation s | $s/\sqrt n$ |
| expanded uncertainty U with factor k | $U/k$ |

**2. Combine them as squares:** $u_c=\sqrt{u_1^2+u_2^2+\dots}$

**3. Choose the quick way for a formula:**

| Formula has | Do this |
|---|---|
| only × and ÷ | add **relative** w as squares |
| only + and − | add **absolute** u as squares |
| anything else | partial derivatives: $u_c=\sqrt{(c_1u_1)^2+(c_2u_2)^2+\dots}$, $c_i=\partial y/\partial x_i$ |

**4. Correct first, then uncertainty.** Error $E=X-REF$, correction $K=-E$, true value = reading + K.

**5. Two different "negligible" limits.**
- Systematic error (connecting, dynamic): negligible if $\lvert E\rvert\le u/10$.
- One uncertainty next to a bigger one: negligible if it is below $1/5$ of it.

**6. Comparing two nearly equal values (within about 1%):** the meter's own error cancels. Only the resolution (or noise) is left, and it counts twice, because you read twice.

**7. Write the full result:** value, u, n. Round u to two digits, normally upwards. Round the value to the same decimal place. Example: $I=90{,}12$ mA, $u(I)=0{,}34$ mA, $n=1$.

## The stages

"L04 p25–41" means lecture 04, PDF pages 25–41.

### Stage 0: maths and circuits

**New to this?** [Lesson 0, from zero](LESSONS.md#stage-0-maths-and-circuits)

Do this test without notes. Fix only what you get wrong.

| # | Question | If you can't |
|---|---|---|
| 1 | Differentiate $R_2/(R_1+R_2)$ with respect to $R_2$ | Matematika III, gradient (P11–P12) |
| 2 | Solve $1-e^{-t/\tau}=0{,}99$ for t | logarithms |
| 3 | 10 V source with 1 kΩ inside, 9 kΩ load. Load voltage? | OE I notes, voltage divider |
| 4 | 3 A splits into 2 Ω and 1 Ω in parallel. Current in the 1 Ω? | OE I notes, current divider |
| 5 | Size and phase of $1/(1+j\omega\tau)$ at $\omega\tau=1$ | OE II notes, phasors |
| 6 | Pulse 10 V for 1 ms, 0 V for 3 ms. Mean and RMS? | L09 p5–10 |
| 7 | Standard deviation (n − 1) of 1, 2, 3, 4 on your calculator | calculator manual, L03 p14 |

<details>
<summary>Answers</summary>

1. $R_1/(R_1+R_2)^2$
2. $t=4{,}605\,\tau$
3. 9 V
4. 2 A
5. 0,707 and −45°
6. 2,5 V and 5 V
7. 1,291

</details>

### Stage 1: one instrument, type B

**New to this?** [Lesson 1, from zero](LESSONS.md#stage-1-one-instrument-type-b)

**Needs:** stage 0. **Read:** L04 p25–41, L08 p3–18.

**The idea:** the maker promises the error is never larger than M. You don't know where inside ±M it is, so you assume every value is equally likely (rectangular), and that gives $M/\sqrt3$.

**Recipe**
1. Find the range. A 4½-digit display shows up to 19999, so 15,123 V is on the 20 V range.
2. Find 1 digit: the last decimal place. Here 0,001 V.
3. Put the **reading** in "% of U", the **range** in "% of U_D", and add the digits.
4. $u=M/\sqrt3$. For an analog meter $M=r/100\cdot$ range, and you also add the reading resolution.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 1a Digital display and specs | 9 | 11 | – |
| 1b Analog class, symbols, resolution | 71, 73 | 72 | 74 |

**Traps:** a class without a circle refers to the range, a circled class to the reading. "3 dig" means 3 × last decimal place, not 3 V.

**Pass if** you can get u from any spec line in under 3 minutes.

### Stage 2: repeated readings, type A + B

**New to this?** [Lesson 2, from zero](LESSONS.md#stage-2-repeated-readings-type-a--b)

**Needs:** stage 1. **Read:** L03 p5–16, L04 p7–21, p44–45. Skip L04 p54–55 for now: it is problem 29, which is saved for mock 2.

**The idea:** averaging makes random scatter smaller by $\sqrt n$. It does nothing to the instrument's own error, so you need both parts.

**Recipe:** mean → s → $u_A=s/\sqrt n$ → $u_B=M/\sqrt3$ → combine → full result. If the population value $s_p$ is given, use it instead of s.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 2a Mean, correction, type A | 103 | – | – |
| 2b Type A + type B | 16 | 15 | 18¹ |
| 2c Specs in ppm, time since calibration | 24 | 20 | 29² |
| 2d Repeatability, reproducibility, comparing results | 21 | 28 | 19 |

**Traps:** in the spec table, 4 months after calibration means the **1 year** column. 1 ppm = 10⁻⁶.

**Pass if** you can explain why 1000 readings don't make a bad voltmeter good.

### Stage 3: indirect measurement

**New to this?** [Lesson 3, from zero](LESSONS.md#stage-3-indirect-measurement)

**Needs:** stage 2, partial derivatives. **Read:** L04 p14–18, p56–73, and [the 2-page summary](<../originals/Meritve/4 Literatura/Najbolj enostaven način izračunavanja negotovosti (2025).pdf>).

**The idea:** the sensitivity c says how much the result moves when one input moves a little.

**Recipe**
1. Write the formula for the result.
2. Find u for every input (rule 1).
3. Only × and ÷? Use relative w. Otherwise differentiate.
4. Combine, and look at which part is the largest. That tells you what to improve.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 3a Only × and ÷ | 6 | – | – |
| 3b Partial derivatives | 22, 25 | 135 | – |
| 3c Correct the circuit, then u (13 is simpler: a fixed number × one measurement) | 12 | 13 | 14 |
| 3d Correlated inputs (same instrument) | 17 | 27 | – |

**Extra:** L04 p52–53 is problem 25 with four inputs. In problem 6, use w(R) = 0,01% as in L04 p48 (see [mistakes](#mistakes-in-the-materials)).

**Traps:** a power counts: for $P=I^2R$, $w(P)=\sqrt{(2w(I))^2+w(R)^2}$. With r = 1 the parts add directly, not as squares.

**Pass if** you can do 135 without looking anything up.

### Stage 4: connecting instruments

**New to this?** [Lesson 4, from zero](LESSONS.md#stage-4-connecting-instruments)

**Needs:** stage 3, dividers. **Read:** L06 p10–17, p24–27, L10 p8–10.

**The idea:** the instrument becomes part of the circuit. A voltmeter takes a little current, so it shows less. An ammeter adds resistance, so it also shows less.

**Recipe**
1. Draw the circuit **without** the instrument. Calculate the true value.
2. Draw it **with** R_V in parallel or R_A in series. Calculate the reading.
3. $E=$ reading − true value.
4. Compare with $u/10$ (rule 5). Negligible: ignore it. Not negligible: correct it.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 4a True voltage from two readings | 42 | 53 | – |
| 4b Voltmeter: is the error negligible? | 49 | 56 | – |
| 4c Ammeter: is the error negligible? | 45, 46 | 55 | 57¹ |
| 4d R_A from the voltage drop U_A0 | 133 | 48 | – |
| 4e Lead resistance, shunt | 47 | 52 | – |
| 4f Largest reading, interval of readings | 51 | 44 | – |
| 4g Wattmeter | 50, 43 | 54, 58 | – |
| 4h R by the UI method | 130 | 26 | – |

**Remember**
- $R_A=U_{A0}/I_D$
- UI method: voltmeter right at the resistor is good for **small** R, $e=-R_x/(R_x+R_V)$. Ammeter right at the resistor is good for **large** R, $e=+R_A/R_x$.
- Wattmeter measuring U correctly: $P_W=P+U_W^2/R_{W,n}$. Measuring I correctly: $P_W=P+I_W^2R_{W,t}$.

**Traps:** wattmeter problems have two different errors. *Vključitev* compares with the power before you connected it. *Vezava* compares with the power on the load now. In 4f the limits add directly, because you want the worst case.

**Pass if** you can derive both UI errors from a drawing.

### Stage 5: calibration and testing

**New to this?** [Lesson 5, from zero](LESSONS.md#stage-5-calibration-and-testing)

**Needs:** stage 2. **Read:** L03 p34–47, L02 p40, L05 p121–124.

**The idea:** calibration finds E and its uncertainty. Testing decides pass or fail.

**Recipe, certificate:** $E=U_i-U_{ref}$ → $K=-E$ → correct the reading → u from the **reference** instrument → full result. Between two points, interpolate.

**Recipe, energy meter:** $W_s=N/K$, $W=Pt$, $e=(W_s-W)/W$. It passes if $\lvert e\rvert<$ class. The reference is good enough if $W_{95}\le m/3$.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 5a Certificate: error and correction | 40 | 35 | 32, 41¹ |
| 5b Uncertainty budget of a calibration | 34 | 36 | 33² |
| 5c Energy meter error | 37 | 38 | – |
| 5d Is the reference good enough? | 39 | 31 | – |
| 5e How many pulses | 30 | – | – |

**Traps:** 1 kWh = 3,6·10⁶ Ws. Choose the smallest range that fits the reading. Number of pulses rounds **up**.

**Pass if** you can describe calibration and testing in two sentences each. Problems 38–40 ask for that in words.

### Stage 6: noise, averaging, ENOD

**New to this?** [Lesson 6, from zero](LESSONS.md#stage-6-noise-averaging-enod)

**Needs:** stage 2. **Read:** L08 p9–13, L03 p14–16.

**The idea:** noise decides how many digits are really useful, no matter how many the display shows.

**Remember**
- Effective steps $m=U_D/s$, $ENOD=\log_{10}m$
- Averaging n readings: m grows by $\sqrt n$, ENOD by $\log_{10}\sqrt n$. 100 readings give exactly 1 more digit.
- Pooled: $s_p=\sqrt{\sum(n_i-1)s_i^2/\sum(n_i-1)}$

| Type | Learn | Test | Spare |
|---|---|---|---|
| 6a Zero offset and ENOD | 102 | – | – |
| 6b Averaging and ENOD | 104 | 107 | 105, 106, 110 |
| 6c Correct the offset and add its noise | 111 | 108 | 112¹ |
| 6d Pooled standard deviation | 109 | 113 | – |

**Pass if** you can say how many readings give 1,5 more digits (1000) and why.

### Stage 7: measurement methods

**New to this?** [Lesson 7, from zero](LESSONS.md#stage-7-measurement-methods)

**Needs:** stages 4 and 6. **Read:** L06 p2–9, p18–19, L10 p65–68.

**The idea:** stages 1–4 showed what limits a direct measurement: the meter's own error and the load on the source. Each method removes one of them.

| Method | What it removes | What is left |
|---|---|---|
| Comparison (*primerjalna*) | the meter's own error | reference resistor + resolution twice |
| Differential (*diferenčna*) | most of the meter's error | reference, meter weighted by $U_V/U_x$ |
| Compensation (*kompenzacijska*) | load on the source | ammeter, R_N, noise of the null meter |

**Remember**
- Voltage comparison: $R_x=R_NU_x/U_N$. Current comparison: $R_x=R_NI_N/I_x$, the other way round.
- $w(R_x)=\sqrt{w(R_N)^2+2\left(\frac{Q}{2\sqrt3\,U}\right)^2}$, only if the two values are within about 1%. Otherwise use the full meter spec for both readings.
- Lindeck-Rothe: $U_x=U_V+I_pR_N$

| Type | Learn | Test | Spare |
|---|---|---|---|
| 7a More precise or more correct? | 114 | 118 | – |
| 7b Resolution needed for a resistance ratio | 123 | 115 | 121, 128¹ |
| 7c Comparison with R_N and noise | 119, 125 | 23 | – |
| 7d Current comparison: close or far apart | 117 | 129 | – |
| 7e Differential method | 116 | 124 | – |
| 7f Compensation method | 120 | 126 | 131² |
| 7g Largest noise, source resistance | 127 | 132 | – |

**Traps:** *natančna* = small scatter. *Pravilna* = close to the true value. *Točna* = both.

**Pass if** you can draw all three circuits from memory and say what each one removes.

### Stage 8: static properties

**New to this?** [Lesson 8, from zero](LESSONS.md#stage-8-static-properties)

**Needs:** stage 1, derivatives. **Read:** L08 p29–40.

**Recipe**
1. Draw the ideal line through the points the problem names. They are not always the end points.
2. Sensitivity S = slope of that line.
3. $E_l=$ real value − line value, at every point.
4. Nonlinearity $n=\lvert E_l\rvert_{max}/$ **whole** output range.
5. If you have a formula instead of a table, set the derivative of $E_l$ to 0. Check the ends too.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 8a Nonlinearity from a table | 68 | 77 | – |
| 8b Calibrated scale, reference has an error | 66 | 75 | – |
| 8c Nonlinearity from a formula | 78 | 79 | – |
| 8d Sensitivity with a parallel resistor | 70 | 76 | – |

**Traps:** with a reference error, $E=U_i-U_{ref}+E_{ref}$. In 79 the largest error is at the end, not where the derivative is 0.

### Stage 9: bridges

**New to this?** [Lesson 9, from zero](LESSONS.md#stage-9-bridges)

**Needs:** stages 7 and 8. **Read:** L10 p34, p45–56, p63, p69–70.

**The idea:** at balance the bridge shows 0, so you can see very small changes of R.

**Remember**
- Balance: $R_1R_4=R_2R_3$
- Output with voltage supply, for small ΔR: quarter $\frac{U_0}{4}\frac{\Delta R}{R}$, half and two-quarter $\frac{U_0}{2}\frac{\Delta R}{R}$, full $U_0\frac{\Delta R}{R}$
- Problem 140 has a **current** supply: $U_5=I_0\dfrac{R_1R_4-R_2R_3}{R_1+R_2+R_3+R_4}$

| Type | Learn | Test | Spare |
|---|---|---|---|
| 9a Quarter bridge: supply, resolution | 137 | 138, 69 | – |
| 9b Nonlinearity of a bridge | 67 | 140 | – |
| 9c Bridge with two sources | 122 | 139 | – |

**Pass if** you can derive $U_5$ as the difference of two voltage dividers.

### Stage 10: dynamics, 1st order

**New to this?** [Lesson 10, from zero](LESSONS.md#stage-10-dynamics-1st-order)

**Needs:** stages 0 and 4. **Read:** L08 p42–66.

**The idea:** one number, τ, describes everything. Every other value is τ in another form.

| From τ you get | Formula |
|---|---|
| cutoff frequency | $f_m=1/(2\pi\tau)$ |
| response to a step | $1-e^{-t/\tau}$ |
| response time to 5%, 2%, 1% | $T_a=3{,}00\tau,\ 3{,}91\tau,\ 4{,}61\tau$ |
| rise time 10–90% | $T_r=2{,}2\tau=0{,}35/f_m$ |
| amplitude at f | $1/\sqrt{1+(f/f_m)^2}$ |
| phase at f | $-\arctan(f/f_m)$ |

Several in a row: $1/f_{ms}^2=\sum1/f_{mi}^2$ and $T_{rs}^2=\sum T_{ri}^2$.

**Recipe, "how long must I wait?":** dynamic error = **size of the jump** · $e^{-t/\tau}$ → set it ≤ u/10 → solve for t.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 10a Highest frequency from amplitude and phase | 80 | 61 | 65 |
| 10b Waiting time after connecting | 82 | 86 | – |
| 10c Can I measure both levels? | 99 | 88 | 84² |
| 10d Two elements in a row | 83 | 89 | 87² |
| 10e Rise time, scope and probe | 90 | – | – |
| 10f Cursors, frequency sweep | 85, 81 | – | – |
| 10g Dynamics + uncertainty | 7 | 8, 10 | – |

**Traps:** a cutoff given "for a 1% drop" is not the 3 dB one. Convert it first (83, 87, 89).

**Pass if** you can fill in the table above from τ alone.

### Stage 11: operating conditions

**New to this?** [Lesson 11, from zero](LESSONS.md#stage-11-operating-conditions)

**Needs:** stage 1, and stage 10 for type c. **Read:** L08 p21–27.

**The idea:** outside the reference range the instrument may be worse. M gets bigger by $M_0$, and you add the two **directly**: $u=(M+M_0)/\sqrt3$.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 11a Frequency outside the reference range | 59 | 60 | – |
| 11b Temperature coefficient | 62 | 64 | – |
| 11c Find the range from the dynamics | 63 | – | – |

**Traps:** count degrees from the **edge** of the reference range. For 23 ± 5 °C used at 40 °C, that is 12 °C. If a correction table is given, correct the reading and use only $M_0$.

### Stage 12: AC signals

**New to this?** [Lesson 12, from zero](LESSONS.md#stage-12-ac-signals)

**Needs:** integrals. **Read:** L09 p4–18, p22–23, p30–33, p37–39.

**Remember**, for a pulse from 0 to û with duty cycle D:

| Meter | Shows |
|---|---|
| mean value | $\hat uD$ |
| true RMS, DC input (whole signal) | $\hat u\sqrt D$ |
| true RMS, AC input (DC blocked) | $\hat u\sqrt{D(1-D)}$ |
| rectifier type, scaled for a sine | $1{,}11\cdot\hat uD$ |

Different components add as squares: $U=\sqrt{U_0^2+U_1^2+\dots}$. From dBV: $U=10^{x/20}$ V.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 12a True RMS against rectifier type | 91 | 93 | – |
| 12b Pulse with DC and AC input | 96 | 97 | 94, 95, 98, 100², 101 |
| 12c RMS from a spectrum | 92 | – | – |
| 12d Peak detector with a diode | 134 | – | – |
| 12e Scope probe 10:1 | 136 | – | – |

**Traps:** "DC" means two things. In the Zbirka (100, 101) the DC input shows the RMS of the whole signal. In L09 p7–10 the DC setting shows only the mean, and the whole signal is called DCAC. Derive the AC formula once by integration. The solutions show that working, so be ready to write it.

### Stage 13: SI, theory and lecture-only calculations

**New to this?** [Lesson 13, from zero](LESSONS.md#stage-13-si-theory-and-lecture-only-calculations)

**Read:** L02 p24–36, p40, p49–64.

| Type | Learn | Test | Spare |
|---|---|---|---|
| 13a Write a unit with base units | 2 | 1 | – |
| 13b Josephson and quantum Hall | 4 | 5 | 3² |

**Calculations that are only in the lectures**

- [ ] **Aliasing**, L07 p18–22: $f'=\lvert f-kf_s\rvert\le f_s/2$. Cover the answers on p20–22.
- [ ] **Measuring time not equal to whole periods**, L07 p30
- [ ] **Power with transformers, phase error**, L10 p19–21
- [ ] **Current clamps with a Hall probe**, L10 p27–28: $I_x=N_2U/R$
- [ ] **Definition of the ampere**, L02 p61–62
- [ ] **Reliability of a serial system**, L05 p102–103: $\lambda_S=\sum\lambda_i$, $T=1/\lambda_S$, $R=e^{-\lambda t}$
- [ ] **Ideal line by least squares**, L08 p34–36: know the idea and R²

## Mock exams

Only problems you haven't used as *Learn* or *Test*. No notes, no solutions. Give yourself 20 minutes per problem. This format is my guess, so change it once you know the real one.

| Mock | When | Problems |
|---|---|---|
| **1**, stages 1–7 | Sun 7 Feb | 18, 57, 41, 112, 128 |
| **2**, everything | Wed 10 Feb | 29, 33, 131, 84, 87, 100, 3 |

**For problem 84 you need this signal** (the drawing is missing from the question): 1 V from 0 to 3 ms, 0 V from 3 to 5 ms, period 5 ms.

These are the ones marked ¹ and ² in the tables, so leave them alone until then. Afterwards, sort every mistake into one of four: wrong method, wrong formula, wrong unit, calculator. Then fix the largest group.

## Theory questions

Answer out loud in 2–3 sentences, then check. Blocks 1–6 come mostly from the lecturer's own list in L05 p119–120, which also has more questions.

| Block | Questions |
|---|---|
| **1 Metrology** | What is traceability? What do national institutes do? Legal and industrial metrology? What is ISO/IEC 17025? |
| **2 Uncertainty** | Direct and indirect measurement? How do you combine uncertainty? Do it for P = U·I·cos φ. Error and uncertainty? |
| **3 Laboratories** | What is accreditation? Why compare laboratories? What does uncertainty change in a pass/fail decision? |
| **4 Law and CE** | Law, technical regulation, standard? What does CE mean? LVD voltage range? What is in the technical file? |
| **5 Safety** | ESD by contact and through air? What is IP protection? How is appliance safety tested? |
| **6 Quality** | Quality and reliability? Reliability of a serial system? |
| **7 SI** | Seven base quantities and units? Primary and secondary standard? Josephson and quantum Hall effect? Calibration and adjustment? |

## Mistakes in the materials

I recalculated the suspicious solutions. If your answer differs here, yours may be right.

| Where | What is wrong |
|---|---|
| **Problem 6** | The printed 0,10009 doesn't follow from w(R) = 1%. That gives w = 0,0100 and u = 0,90 mA. L04 p48 has the same problem with **0,01%**: u = 0,056 mA, and then the **second** method is better. |
| **Problem 10** | The sensitivities have the unit µs/V, not "s µV⁻¹". The result is right. |
| **Problem 23** | u(R_x) is 13,6 mΩ, not 13,44 mΩ. The rounded 14 mΩ is the same. |
| **Problem 26** | $e_2$ should be positive, +1,6·10⁻³ (as in 130). The result is the same. |
| **Problem 33** | The solution writes cm in two places (18,59 cm and 18,6 cm). It is **m**. The final result is right. |
| **Problem 41** | The text gives 0,750023 V, the solution uses 0,75023 V. With the number from the text the result is 0,754085 V, not 0,754292 V. Its final u is 1,3 µV, later rounded up to 2 µV. |
| **Problems 43, 50, 54** | The printed wiring error also contains the wattmeter's own error. In 50 the wiring alone gives +0,004%, not 0,17%. |
| **Problem 53** | $e_2$ is −6,1·10⁻⁵ without rounding $U_0$, not −5,23·10⁻⁵. Still below the limit 6,53·10⁻⁵, so the answer is the same. |
| **Problem 56** | e is −9,1·10⁻⁴ without early rounding, not −8,8·10⁻⁴. Same answer. |
| **Problem 60** | The labels don't match: "case a" in the solution is question b. |
| **Problem 68** | The column "e_l/%" holds plain fractions: 0,241 means 24,1%. |
| **Problem 71** | 0,1 A/5 is 0,02 A, not 0,025 A (the solution took a quarter of a division, the text says a fifth). The rounded result is the same. |
| **Problem 78** | R(50 °C) is 3,38338 kΩ, not 3,33834 kΩ. The rest uses the right value. |
| **Problem 79** | The error is $R_t-R_0-St$, printed with +St. The results are right. |
| **Problem 84** | The drawing is missing from the question. The signal is given under [Mock exams](#mock-exams). |
| **Problem 86** **ASK** | Uses a jump of 18 V, but the input goes from 6 V to 18 V. With the real jump of 12 V (the way 99 does it) you get 6,20 ms, not 6,52 ms. |
| **Problems 108, 112** **ASK** | Divide the measured value by s. By the definition in 104 you divide the **range** U_D, which gives 44,0·10³ in both. |
| **Problem 110** **ASK** | Uses √(90/10) = 3. By the logic of 104 it is √90, which gives ENOD 5,66, not 5,16. |
| **Problem 124** | The calculation gives 1,155 V. It is an upper limit, so 1,15 V is safe, not 1,16 V. |
| **Problem 129** | The text says 0,1% and swaps the two resistors. The calculation correctly uses 0,2%. |
| **Problem 136** | The text says 10 MHz. The calculation is for 500 kHz. |
| **Problem 140** | 0,081 is the limit for a positive ΔR/R. For a negative one it is 0,078. |
| **L04 p66** | 2,0447 W rounds to 2,04 W, not 2,05 W. |
| **L06 p12** | The numerator should be only $R_{CD}$: $I_A=I_{CD}R_{CD}/(R_A+R_{CD})$ |
| **L06 p15** | The error is negative: $e=-R_x/(R_x+R_V)$ |
| **L07 p30** | 5/√2 is 3,536 V, not 5,536 V. The relative error is 4,1%, not 2,6%. |
