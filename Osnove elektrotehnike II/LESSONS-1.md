# Osnove elektrotehnike II from zero, part 1: foundations and magnetics

For someone who forgot OE I, or never understood it. Part A is seven short lessons in January, 45 minutes each. Part B is the first half of the exam topics. The second half (transients, AC, resonance, transformer, three-phase) is in [LESSONS-2](LESSONS-2.md).

| Lesson | When | Topic | Why you need it |
|---|---|---|---|
| [F1](#f1-2-jan-units-current-voltage-power) | Sat 2 Jan | Units, prefixes, charge, current, voltage, power, Ohm | every single question |
| [F2](#f2-3-jan-series-parallel-kirchhoff) | Sun 3 Jan | Series, parallel, Kirchhoff, divider | switch questions, AC |
| [F3](#f3-5-jan-capacitor-coil-and-the-switch) | Tue 5 Jan | Capacitor and coil when a switch moves | transients, 7 of the last 8 exams |
| [F4](#f4-7-jan-the-magnetic-field-of-a-wire) | Thu 7 Jan | Field of a wire, right-hand rule, B and H | everything in part B |
| [F5](#f5-9-jan-magnetic-flux) | Sat 9 Jan | Flux | field questions, work, induction |
| [F6](#f6-10-jan-force-and-torque) | Sun 10 Jan | Force on a wire, torque on a loop | force questions |
| [F7](#f7-12-jan-complex-numbers-for-ac) | Tue 12 Jan | Complex numbers, calculator | AC, resonance, three-phase: 8 of the last 8 exams |
| [B1](#b1-field-and-flux-of-conductors) | Sat 23 Jan, morning | Field and flux of conductors | 6 of 8 exams |
| [B2](#b2-force-torque-work-magnetisation) | Sat 23 Jan, afternoon | Force, torque, work, magnetisation | 4 of 8 exams |
| [B3](#b3-magnetic-circuits) | Fri 22 Jan, afternoon | Iron cores with an air gap | 7 of 8 exams |
| [B4](#b4-induction-inductance-energy) | Sun 24 Jan, morning | Induction, inductance, energy | the three exams of summer 2025 |

"8 exams" means the eight from January 2025 to September 2026.

**How to do a lesson (45 min):** read "The idea" once (10 min). Cover the worked examples and copy them line by line (15 min). Do "Your turn" without looking (15 min). Write your mistakes in the error log, one notebook for all subjects (5 min). If you have less time, skip the reading, not the exercises.

**What you have at the exam:** the official formula sheet and a calculator. Most formulas are on the sheet, so you mainly learn *which* formula, *what each letter means*, and *how to put numbers in*. These important ones are not on it, learn them by heart: $`r=mw/(QB)`$ (F1), the curve after a switch with $`\tau=RC`$ or $`L/R`$ (F3), $`B=\mu_0K/2`$ for a current sheet (B1), $`M=m/V`$ (B2), $`R_m=l/(\mu_0\mu_rA)`$ (B3), $`L=N^2/R_m`$ and $`U_\mathrm{ef}=U_m/\sqrt2`$ (B4). Each one is explained in its lesson. Open the sheet now and keep it next to you: [Formule OE II](<../originals/Osnove elektrotehnike II/4 Literatura/Formule in grafi/Formule OE II.pdf>).

**Short names used below**

| Name | What it is |
|---|---|
| STŠ p121 | PDF page 121 of [Elektrotehnika 1 za STŠ](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf>). A secondary-school book by the same professor. The easiest text you have, with solved examples. |
| Zapiski p11 | PDF page 11 of [Zapiski OE II](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf>), handwritten lecture notes. |
| OE I notes p35 | PDF page 35 of [Zapiski OE I, part 1b](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE I (ponovitev) - 1b (str. 52-102).pdf>). |
| Vaja 02 p8 | slide 8 of the tutorial slides by Andraž Sivec. The slides have no solutions and many have lost their picture, so I only send you to the complete ones, and I give you the results. |
| 2025_01_23 no. 5 | question 5 of the exam on 23 January 2025, official solution in the same PDF. |

I write a decimal point (1.5). On the exam write a comma (1,5). Exam sentences in Slovenian are quoted as they are.

---

# Part A: foundations

## F1 (2 Jan): units, current, voltage, power

**In one sentence:** electricity is charge that moves, and three numbers describe it: how much flows (current), how hard it is pushed (voltage) and how much the path resists (resistance).

### Words

| English | Slovenian exam term | Letter, unit | What it means |
|---|---|---|---|
| charge | **naboj, elektrina** | $`Q`$, coulomb C (= A s, "As" in exams) | the amount of electricity |
| current | **tok** | $`I`$ or $`i`$, ampere A | how much charge passes each second |
| voltage | **napetost** | $`U`$ or $`u`$, volt V | energy given to each coulomb, the push |
| resistance | **upornost** | $`R`$, ohm Ω | how much a thing holds the current back |
| resistor | **upor** | | the part that has resistance |
| power | **moč** | $`P`$, watt W | energy per second |
| energy, heat | **energija, toplota** | $`W`$ (heat also $`Q`$), joule J | power times time |
| source | **vir** | | the battery or generator |
| load | **breme** | | what uses the energy |

Big letter ($`I`$, $`U`$) means constant. Small letter ($`i`$, $`u`$) means it may change with time. Watch out: $`Q`$ is charge in one question and heat in another. The sentence tells you which.

### The idea

Think of water in a pipe. Current is litres per second. Voltage is the pressure difference. Resistance is how narrow the pipe is.

```math
I=\frac{Q}{t}\qquad U=R\,I\qquad P=U\,I\qquad W=P\,t
```

The second one is **Ohm's law** (Ohmov zakon). You need all three versions of it:

```math
U=RI\qquad I=\frac{U}{R}\qquad R=\frac{U}{I}
```

If you put Ohm's law into $`P=UI`$, you get two more that are very useful: $`P=RI^2`$ (when you know the current) and $`P=U^2/R`$ (when you know the voltage).

**Prefixes.** A prefix is a short way to write a power of ten.

| Prefix | Name | Means | Example |
|---|---|---|---|
| G | giga | $`10^{9}`$ | |
| M | mega | $`10^{6}`$ | 2 MV/m = 2 000 000 V/m |
| k | kilo | $`10^{3}`$ | 5 kΩ = 5000 Ω |
| m | mili | $`10^{-3}`$ | 4 ms = 0.004 s |
| µ | mikro | $`10^{-6}`$ | 150 µF = 0.000150 F |
| n | nano | $`10^{-9}`$ | 100 nF = 0.0000001 F |

Two rules for powers of ten: when you multiply, add the exponents, $`10^{3}\cdot 10^{-6}=10^{-3}`$. When you divide, subtract, $`10^{3}/10^{-6}=10^{9}`$.

**Areas are the trap.** $`1\ \mathrm{cm}=10^{-2}\ \mathrm{m}`$, so $`1\ \mathrm{cm^2}=10^{-4}\ \mathrm{m^2}`$ and $`1\ \mathrm{cm^3}=10^{-6}\ \mathrm{m^3}`$. Also $`1\ \mathrm{mm^2}=10^{-6}\ \mathrm{m^2}`$.

**The golden rule:** turn every number into plain units (m, s, A, V, kg, T) *before* you put it in the formula. Then the answer also comes out in plain units.

### Do it with me

**Easy.** A resistor of 4 Ω is connected to 12 V. Find the current, the power, and the heat in one minute.

1. I know $`U`$ and $`R`$, I want $`I`$. So I use $`I=U/R=12/4=3\ \mathrm{A}`$.
2. Power is voltage times current: $`P=UI=12\cdot 3=36\ \mathrm{W}`$.
3. One minute is 60 s, because a watt is a joule per *second*: $`W=Pt=36\cdot 60=2160\ \mathrm{J}=2.16\ \mathrm{kJ}`$.
4. Check with the other formula: $`U^2/R=144/4=36\ \mathrm{W}`$. Same.

**Exam level: a whole exam question today.** [2026_06_29 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>)

![Exam 2026_06_29, question 1](../app/img/oe/2026_06_29/1q.webp)

It says: in a uniform magnetic field $`B=200\ \mathrm{mT}`$ a particle with mass $`m=2\cdot10^{-19}\ \mathrm{kg}`$ and charge $`Q=4\cdot10^{-15}\ \mathrm{As}`$ goes in a circle with speed $`w_0=16\ \mathrm{m/s}`$. Find the radius. (The small 0 in $`w_0`$ is only a label, below I write $`w`$.)

You don't know magnetic fields yet, and you don't need to. The magnetic force on a moving charge is $`F=QwB`$ and it always pushes sideways, so the particle goes around in a circle. To stay on a circle of radius $`r`$ a mass needs the force $`mw^2/r`$.

1. The two forces are the same force, so I write them equal:

```math
Q\,w\,B=\frac{m\,w^2}{r}
```

2. I want $`r`$. Multiply both sides by $`r`$: $`\;QwBr=mw^2`$.
3. Divide both sides by $`QwB`$. One $`w`$ cancels:

```math
r=\frac{m\,w}{Q\,B}
```

4. Plain units: $`B=200\ \mathrm{mT}=0.2\ \mathrm{T}`$. The rest is already plain (As is the same as C).
5. Put the numbers in:

```math
r=\frac{2\cdot10^{-19}\cdot 16}{4\cdot10^{-15}\cdot 0.2}=\frac{32\cdot10^{-19}}{0.8\cdot10^{-15}}=40\cdot10^{-4}\ \mathrm{m}=4\cdot10^{-3}\ \mathrm{m}=4\ \mathrm{mm}
```

   Numbers first: $`32/0.8=40`$. Then exponents: $`-19-(-15)=-4`$.

The official answer is 4 mm. That was one of five questions on a real exam.

### Your turn

1. Write in plain units: 2.3 mm, 3 cm², 150 nF, 180 mA, 1000 µF.
2. A heater has 1 kW at 230 V. Find the current, the resistance, and the energy in 2 hours in kWh.
3. Exam style, from [1. kolokvij 21. 4. 2026, no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2026_04_21.pdf>): a particle with $`m=10^{-20}\ \mathrm{kg}`$ enters a field of 55 mT with 80 km/s and makes a half circle with *diameter* 20 cm. How big is its charge?

<details>
<summary>Answers</summary>

1. 0.0023 m; $`3\cdot10^{-4}\ \mathrm{m^2}`$; $`1.5\cdot10^{-7}\ \mathrm{F}`$; 0.18 A; $`10^{-3}\ \mathrm{F}`$.
2. $`I=P/U=1000/230=4.35\ \mathrm{A}`$. $`R=U^2/P=52900/1000=52.9\ \Omega`$. Energy: 1 kW · 2 h = 2 kWh.
3. Radius is half the diameter: $`r=0.1\ \mathrm{m}`$. From $`r=mw/(QB)`$ you get $`Q=mw/(rB)=10^{-20}\cdot 80000/(0.1\cdot 0.055)=1.45\cdot10^{-13}\ \mathrm{C}`$.

</details>

### Stuck?

- **Centimetres in the formula.** If your answer is 100 or 10 000 times wrong, you forgot cm → m or cm² → m².
- **Brackets on the calculator.** Type $`\frac{a}{b\cdot c}`$ as `a/(b*c)`. Without the brackets the calculator multiplies by $`c`$.
- **Diameter and radius.** **Premer** is the diameter, **polmer** (or **radij**) is the radius.
- **The EXP key.** $`4\cdot10^{-15}`$ is `4 EXP -15` (or `EE`, or `×10ˣ`). Not `4 × 10 EXP -15`, that is ten times too big.

**Done when:** you can redo the particle question on empty paper in 5 minutes and get 4 mm.

**Next:** read [STŠ p5](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=5>) to p8 (units and two solved examples) and [STŠ p121](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=121>) to p122 (power). Optional video: [Kroženje naboja v homogenem magnetnem polju](https://www.youtube.com/watch?v=h88EcnTEBQc).

---

## F2 (3 Jan): series, parallel, Kirchhoff

**In one sentence:** when several parts are connected together, two rules about currents and voltages are enough to find everything.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| series connection | **zaporedna vezava** | one after the other, the same current goes through all |
| parallel connection | **vzporedna vezava** | side by side between the same two points, the same voltage on all |
| equivalent resistance | **nadomestna upornost** | one resistor that could replace the whole group |
| node | **spojišče** | a point where wires meet |
| loop | **zanka** | a closed walk around the circuit |
| Kirchhoff's laws | **I. in II. Kirchhoffov zakon** (I. K. z., II. K. z.) | the current rule and the voltage rule |
| voltage divider | **napetostni delilnik** | resistors in series that share the voltage |
| switch | **stikalo** | closed (**sklenjeno**) = a wire, open (**razklenjeno**) = a cut |
| open terminals | **odprte sponke** | nothing connected, so current is 0 |
| short circuit | **kratek stik** | connected with a plain wire, so voltage is 0 |

### The idea

**Kirchhoff 1, currents.** Charge can't pile up in a node. What flows in, flows out.

**Kirchhoff 2, voltages.** Walk around any loop and come back to the start. What the source gives, the other parts take.

```text
   series                          parallel

 +---[R1]---[R2]---+             +------+------+
 |                 |             |      |      |
(U)     same I     |            (U)   [R1]   [R2]    same U
 |                 |             |      |      |
 +-----------------+             +------+------+
```

| | Series | Parallel (two resistors) |
|---|---|---|
| What is the same | current | voltage |
| What adds up | voltages | currents |
| Equivalent resistance | $`R=R_1+R_2`$ | $`R=\dfrac{R_1R_2}{R_1+R_2}`$ |
| Result is | bigger than each | smaller than the smallest |

For parallel resistors I will sometimes write $`R_1\parallel R_2`$.

**Voltage divider.** In series, the bigger resistor gets the bigger part of the voltage:

```math
U_2=U\,\frac{R_2}{R_1+R_2}
```

Where it comes from: the current is $`I=U/(R_1+R_2)`$, and the voltage on $`R_2`$ is $`R_2I`$. That is all.

### Do it with me

**Easy.** 10 V, with 2 Ω and 3 Ω in series. Find the current and both voltages.

1. Series, so the resistances add: $`R=2+3=5\ \Omega`$.
2. One current for the whole loop: $`I=U/R=10/5=2\ \mathrm{A}`$.
3. Ohm's law on each resistor: $`U_1=2\cdot2=4\ \mathrm{V}`$, $`U_2=3\cdot2=6\ \mathrm{V}`$.
4. Check with Kirchhoff 2: $`4+6=10\ \mathrm{V}`$. Good.

**Exam level: the first half of** [2025_01_23 no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>). The second half is tomorrow's lesson F3.

![Exam 2025_01_23, question 5](../app/img/oe/2025_01_23/5q.webp)

"Ob času 0 odklopimo stikalo" = at time 0 we open the switch. First we need to know what happened *before*: how big were the current and the voltage on the capacitor $`C`$? ($`U_g=12\ \mathrm V`$ is the voltage of the source, $`u_C`$ the voltage on the capacitor.)

One fact for today: when nothing has changed for a long time, no current flows through a capacitor. So I can cover it with my finger.

1. Without the capacitor branch, $`R_1`$ and $`R_2`$ are in series: $`R_1+R_2=2+4=6\ \Omega`$.
2. Current from the source: $`i=U_g/(R_1+R_2)=12/6=2\ \mathrm{A}`$. All of it goes through $`R_2`$, so $`i_2=2\ \mathrm{A}`$.
3. The capacitor is side by side with $`R_2`$, so it has the same voltage: $`u_C=R_2\,i_2=4\cdot2=8\ \mathrm{V}`$.
4. Check with the divider: $`12\cdot\frac{4}{2+4}=8\ \mathrm{V}`$. Same.
5. Check the powers: the source gives $`12\cdot2=24\ \mathrm{W}`$, the resistors take $`2\cdot2^2+4\cdot2^2=8+16=24\ \mathrm{W}`$. Good.

### Your turn

1. 24 V, with 1 kΩ and 3 kΩ in series. What is the voltage on the 3 kΩ?
2. A 16 V source, then 4 Ω in series with a parallel pair of 12 Ω and 6 Ω. Find the total current and the current through each of the two.
3. From [2026_02_09 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>): a 1 kV source with 300 Ω in series feeds a 100 Ω resistor, with a capacitor side by side with the 100 Ω. To what voltage would the capacitor charge after a very long time?

<details>
<summary>Answers</summary>

1. $`24\cdot\frac{3}{1+3}=18\ \mathrm{V}`$. (kΩ cancels, you can leave it.)
2. Pair: $`\frac{12\cdot6}{12+6}=4\ \Omega`$. Total $`4+4=8\ \Omega`$, so $`I=16/8=2\ \mathrm{A}`$. The pair has $`2\cdot4=8\ \mathrm{V}`$. Currents $`8/12=0.667\ \mathrm{A}`$ and $`8/6=1.333\ \mathrm{A}`$, together 2 A.
3. Long time means no current through the capacitor. Divider: $`1000\cdot\frac{100}{300+100}=250\ \mathrm{V}`$. The official solution uses exactly this 250 V.

</details>

### Stuck?

- **"They are drawn next to each other, so they are parallel."** No. Parallel means *both ends* are connected together. Put a finger on each end and follow the wires.
- **Parallel result bigger than one of the resistors.** Then you forgot to flip: $`1/R=1/R_1+1/R_2`$, and then $`R`$ is one over that.
- **The full source voltage on one resistor.** That is only true if the resistor is directly across the source.

**Done when:** you can look at the circuit above and say out loud, without writing, which parts are in series and which are in parallel before and after the switch opens.

**Next:** [OE I notes p35](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE I (ponovitev) - 1b (str. 52-102).pdf#page=35>) to p37 (Kirchhoff, series, divider, parallel), [STŠ p135](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=135>) (example 24-3) and [STŠ p137](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=137>) (example 24-6). Play with it in the [Falstad simulator](https://www.falstad.com/circuit/).

---

## F3 (5 Jan): capacitor, coil and the switch

**In one sentence:** a capacitor and a coil store energy, energy can't disappear in an instant, so after a switch moves they change slowly along a curve you can write down in one line.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| capacitor | **kondenzator** | two plates that store charge |
| capacitance | **kapacitivnost** $`C`$, farad F | how much charge it stores per volt |
| coil, inductor | **tuljava** | a wound wire that stores magnetic energy |
| inductance | **induktivnost** $`L`$, henry H | how strongly the coil resists a change of current |
| transient | **prehodni pojav** | what happens between the old and the new calm state |
| time constant | **časovna konstanta** $`\tau`$ (tau), s | how fast it happens |
| to switch on / off | **vklopiti / izklopiti, odklopiti** | |
| to close / open a switch | **skleniti / razkleniti stikalo** | |
| initial value | **začetna vrednost** | the value just after the switch moves |

### The idea

A capacitor is like a water tank. Its voltage is the water level. The level can't jump, it needs time to fill or empty.

A coil is like a heavy wheel. Its current is the speed. The speed can't jump either.

| | Capacitor | Coil |
|---|---|---|
| Formula | $`i=C\,u'`$ | $`u=L\,i'`$ |
| What can't jump | the voltage $`u_C`$ | the current $`i_L`$ |
| After a long time at constant voltage | no current: like a **cut** | no voltage: like a **plain wire** |
| Stored energy | $`W=\tfrac12Cu^2`$ | $`W=\tfrac12Li^2`$ |
| Time constant | $`\tau=R\,C`$ | $`\tau=\dfrac{L}{R}`$ |

The little dash, $`u'`$, is the derivative: how fast $`u`$ changes, in volts per second. When nothing changes, $`u'=0`$, so $`i=0`$. That is why an old, calm capacitor is a cut.

Everything after the switch follows one curve:

```math
x(t)=x_\infty+(x_0-x_\infty)\,e^{-t/\tau}
```

- $`x`$ is the thing that can't jump ($`u_C`$ or $`i_L`$),
- $`x_0`$ is its value at the start, the same just before and just after the switch,
- $`x_\infty`$ is where it ends after a very long time,
- $`e^{-t/\tau}`$ is a number that starts at 1 and goes to 0. On the calculator it's the `eˣ` key.

| $`t`$ | 0 | $`\tau`$ | $`2\tau`$ | $`3\tau`$ | $`5\tau`$ |
|---|---|---|---|---|---|
| $`e^{-t/\tau}`$ | 1 | 0.368 | 0.135 | 0.050 | 0.007 |

After $`5\tau`$ it is practically over.

**The recipe, always four questions:**

```mermaid
flowchart LR
    A["1. Before<br/>What was u_C or i_L?<br/>That is x0"] --> B["2. Long after<br/>C = cut, L = wire<br/>That is x_inf"]
    B --> C["3. tau<br/>RC or L/R, with the R<br/>that C or L sees now"]
    C --> D["4. Put it in the curve<br/>and in the time"]
```

### Do it with me

**Easy.** A capacitor of 100 µF is charged to 10 V. At $`t=0`$ we connect it to a 1 kΩ resistor. What is the voltage after 0.1 s?

1. Before: $`u_0=10\ \mathrm{V}`$. It can't jump.
2. Long after: empty, $`u_\infty=0`$.
3. $`\tau=RC=1000\cdot100\cdot10^{-6}=0.1\ \mathrm{s}`$.
4. $`u(0.1)=0+(10-0)\,e^{-0.1/0.1}=10\,e^{-1}=10\cdot0.368=3.68\ \mathrm{V}`$.

**Exam level: finish** [2025_01_23 no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>). In F2 we found that before the switch opens $`u_C=8\ \mathrm{V}`$. Now: what is the current $`i_2`$ through $`R_2=4\ \Omega`$ at $`t_1=4\ \mathrm{ms}`$? ($`C=2\ \mathrm{mF}`$)

1. Before: $`u_0=8\ \mathrm{V}`$.
2. After the switch opens, the source and $`R_1`$ are cut off. Only $`C`$ and $`R_2`$ are left, in one small loop. Nobody fills the capacitor, so $`u_\infty=0`$.
3. The capacitor sees only $`R_2`$: $`\tau=R_2C=4\cdot2\cdot10^{-3}=8\cdot10^{-3}\ \mathrm{s}=8\ \mathrm{ms}`$.
4. Voltage: $`u_C(t_1)=8\,e^{-4/8}=8\cdot0.607=4.85\ \mathrm{V}`$. (Both times in ms, so the units cancel.)
5. The question wants the current. $`R_2`$ has the capacitor voltage on it: $`i_2=u_C/R_2=4.85/4=1.21\ \mathrm{A}`$.

Official answer: 1.21 A.

### Your turn

1. 50 µF, charged to 20 V, emptied through 2 kΩ. Find $`\tau`$, the voltage after one $`\tau`$ and after $`5\tau`$.
2. A coil of 30 mH is connected to 12 V through 6 Ω, the current was 0. Find the final current, $`\tau`$, the current after one $`\tau`$, and the final energy.
3. Exam: [2026_06_29 no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>). Before, the closed switch is a wire across $`R_2`$. At $`t=0`$ it opens. Find $`i_L`$ at 0.3 ms.

   ![Exam 2026_06_29, question 5](../app/img/oe/2026_06_29/5q.webp)

<details>
<summary>Answers</summary>

1. $`\tau=2000\cdot50\cdot10^{-6}=0.1\ \mathrm{s}`$. After $`\tau`$: $`20\cdot0.368=7.36\ \mathrm{V}`$. After $`5\tau`$: $`0.13\ \mathrm{V}`$.
2. At the end the coil is a wire: $`i_\infty=12/6=2\ \mathrm{A}`$. $`\tau=L/R=0.03/6=5\ \mathrm{ms}`$. $`i(\tau)=2+(0-2)e^{-1}=1.26\ \mathrm{A}`$. $`W=\tfrac12\cdot0.03\cdot2^2=0.06\ \mathrm{J}`$.
3. Before: the switch shorts $`R_2`$, so $`i_0=15/1000=15\ \mathrm{mA}`$. Long after: both resistors in series, $`i_\infty=15/6000=2.5\ \mathrm{mA}`$. $`\tau=L/(R_1+R_2)=0.78/6000=0.13\ \mathrm{ms}`$. So $`i_L=2.5+(15-2.5)e^{-0.3/0.13}=2.5+12.5\cdot0.0995=3.74\ \mathrm{mA}`$.

</details>

### Stuck?

- **Wrong thing held constant.** Capacitor: voltage can't jump, current can. Coil: current can't jump, voltage can.
- **Wrong R in $`\tau`$.** Use the circuit *after* the switch moved. Replace a voltage source with a wire and ask: which resistance does the capacitor or coil see?
- **$`\tau=RL`$.** No, it's $`L/R`$. A bigger resistance makes a coil circuit faster and a capacitor circuit slower.
- **Time in ms, tau in s.** Use the same unit for both.

**Done when:** you can say the four questions of the recipe from memory and use them on a new picture.

**Next:** videos [Prehodni pojavi v električnih vezjih](https://www.youtube.com/watch?v=K_9vlGIf2Dw) and [Vklop-izklop RC vezja](https://www.youtube.com/watch?v=R6U0sLVDgVY), then [Zapiski p78](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=78>) to p82. Careful, p81 and p82 of these notes have L and R swapped in the time constant of a coil: $`\tau=L/R`$ is right, not $`R/L`$. All transient exam questions come back in LESSONS-2.

---

## F4 (7 Jan): the magnetic field of a wire

**In one sentence:** every current makes a magnetic field around itself in circles, and the field gets weaker the further away you go.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| magnetic field | **magnetno polje** | the "something" around a magnet or current that pushes other currents |
| magnetic flux density | **gostota magnetnega pretoka** $`\mathbf B`$, tesla T | how strong the field is at a point, and where it points |
| magnetic field strength | **magnetna poljska jakost** $`\mathbf H`$, A/m | the part of the field that comes from the current in the wires |
| permeability | **permeabilnost** $`\mu`$ | how easily a material lets the field through |
| long straight wire | **tokovna premica, dolg raven vodnik** | |
| circle-shaped loop | **krožna zanka, ovoj** | |
| absolute value | **absolutna vrednost** | the size only, without direction |
| Ampere's law | **Amperov zakon, vrtinčnost** | the sum of the field around a closed path equals the current inside |

$`\mathbf B`$ in bold is a **vector**: it has a size and a direction. $`B`$ not bold is only the size.

### The idea

```text
   current out of the page          current into the page

          <---                             --->
       /        \                       /        \
      |   (.)    ^                     |   (x)    v
       \        /                       \        /
          --->                             <---

   B goes anticlockwise              B goes clockwise
```

$`\odot`$ is the tip of an arrow coming at you: current out of the page. $`\otimes`$ is the tail feathers of an arrow flying away: current into the page.

**Right-hand rule (pravilo desne roke).** Right thumb along the current. Your bent fingers show which way $`\mathbf B`$ goes around.

The size at distance $`\rho`$ (Greek "rho") from a long straight wire:

```math
B=\frac{\mu_0\,I}{2\pi\,\rho}
```

$`\mu_0=4\pi\cdot10^{-7}\ \mathrm{Vs/(Am)}`$ is a constant of nature. Since $`4\pi/2\pi=2`$, there is a shortcut you will use a hundred times:

```math
\frac{\mu_0}{2\pi}=2\cdot10^{-7}\qquad\Rightarrow\qquad B=2\cdot10^{-7}\,\frac{I}{\rho}
```

Twice as far, half the field.

**Several wires:** find the field of each one alone, with its direction, then add them as arrows. This is called **superpozicija**.

**B and H.** In air and in copper $`B=\mu_0H`$. In iron $`B=\mu_0\mu_rH`$, where $`\mu_r`$ (**relativna permeabilnost**) is a plain number like 600. Think of $`H`$ as what the current *asks for* and $`B`$ as what you really *get*. For a straight wire $`H=I/(2\pi\rho)`$, with no material in it.

**Ampere's law.** Walk once around a closed path and add up the field along the way. You get the current that goes through the path, whatever its shape:

```math
\oint \mathbf H\cdot d\mathbf l=I_\mathrm{inside}\qquad\text{in air also}\qquad \frac{1}{\mu_0}\oint\mathbf B\cdot d\mathbf l=I_\mathrm{inside}
```

Here $`d\mathbf l`$ is one tiny step along the path. The dot means: take only the part of the field that points along the step, and multiply. The circle on the integral sign only means "all the way around, back to the start". Currents outside the path don't count.

### Do it with me

**Easy.** A long wire carries 10 A. Find $`B`$ and $`H`$ at 5 cm.

1. Plain units: $`\rho=0.05\ \mathrm{m}`$.
2. $`B=2\cdot10^{-7}\cdot\frac{10}{0.05}=2\cdot10^{-7}\cdot200=4\cdot10^{-5}\ \mathrm{T}=40\ \mu\mathrm T`$.
3. $`H=\frac{I}{2\pi\rho}=\frac{10}{2\pi\cdot0.05}=31.8\ \mathrm{A/m}`$.
4. Check: $`\mu_0H=4\pi\cdot10^{-7}\cdot31.8=4\cdot10^{-5}\ \mathrm T`$. Same.

For comparison, the Earth's field is about 50 µT ([STŠ p6](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=6>)).

**Exam level:** [2026_06_12 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>)

![Exam 2026_06_12, question 1](../app/img/oe/2026_06_12/1q.webp)

Currents: $`I_1=9\ \mathrm A`$, $`I_2=-6\ \mathrm A`$, $`I_3=0`$, $`I_4=4\ \mathrm A`$. Find $`\frac1{\mu_0}\oint\mathbf B\cdot d\mathbf l`$ along the curve with arrows. There is nothing to integrate. You only count.

1. For each wire ask: how many times does the curve go around it, and which way?
2. The sign rule is the right-hand rule again: a curve that goes **clockwise** counts current **into** the page $`\otimes`$ as plus. Anticlockwise counts $`\odot`$ as plus.
3. $`I_1`$ is $`\otimes`$. The curve goes around it clockwise, twice (the small loop and the big one): $`+2I_1`$.
4. $`I_2`$ is $`\otimes`$. The curve goes around it once, anticlockwise: $`-I_2`$.
5. $`I_3`$ is $`\odot`$. Once, clockwise: $`-I_3`$.
6. $`I_4`$ is $`\otimes`$. Twice, clockwise: $`+2I_4`$.
7. Put the numbers in, and keep the minus of $`I_2`$:

```math
2\cdot9-(-6)-0+2\cdot4=18+6+8=32\ \mathrm A
```

Official answer: 32 A.

### Your turn

1. A wire with 30 A. How big is $`B`$ at 6 cm?
2. Two parallel wires, 8 cm apart, each 40 A, in **opposite** directions. How big is $`B`$ exactly in the middle?
3. Same wires, but both currents in the **same** direction. How big is $`B`$ in the middle? Explain with the right hand.

<details>
<summary>Answers</summary>

1. $`2\cdot10^{-7}\cdot30/0.06=10^{-4}\ \mathrm T=100\ \mu\mathrm T`$.
2. Each wire is 4 cm away: $`2\cdot10^{-7}\cdot40/0.04=200\ \mu\mathrm T`$. Opposite currents push the field the *same* way between the wires, so they add: $`400\ \mu\mathrm T`$.
3. Zero. Between the wires one field points up and the other down, with equal size.

</details>

### Stuck?

- **Left hand.** Many right-handed people hold the pen in the right hand and use the left one for the rule. Put the pen down.
- **Distance from the surface instead of the axis.** $`\rho`$ is measured from the *middle* of the wire.
- **Adding sizes when directions are different.** First draw the arrows, then add or subtract.

**Done when:** you can draw $`\odot`$ and $`\otimes`$ with field arrows around them, without thinking, and get 400 µT and 0 in exercises 2 and 3.

**Next:** videos [Magnetno polje tokovne premice](https://www.youtube.com/watch?v=fgb7Ww92Ijc) and [polje v okolici dveh vzporednih žic](https://www.youtube.com/watch?v=_Syb9kIrX7o). Read [STŠ p162](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=162>) to p163 (example 28-1 has four points to check yourself: 150, 120, 100 and 60 µT). Look at the field in the [Falstad 3D viewer](https://www.falstad.com/vector3dm/).

---

## F5 (9 Jan): magnetic flux

**In one sentence:** flux tells you how much magnetic field goes through an area, like how much rain goes through a window.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| magnetic flux | **magnetni pretok, fluks** $`\Phi`$ or $`\phi`$, weber Wb (= T m²) | field times area |
| surface, cross-section | **ploskev, presek, prerez** | the area the field goes through |
| perpendicular | **pravokotno** | at 90° |
| normal | **normala** | the line sticking straight out of the area |
| uniform field | **homogeno polje** | the same everywhere |
| strip | **trak** | a very thin piece of the area |
| per metre of length | **na dolžinski meter** | divided by the length |
| two-wire line | **dvovod** | two parallel wires, the same current there and back |

### The idea

**Case 1: the field is the same everywhere.**

```math
\Phi=B\,A\,\cos\alpha
```

$`A`$ is the area in m², $`\alpha`$ is the angle between $`\mathbf B`$ and the **normal**. Field straight through: $`\alpha=0`$, $`\cos0=1`$, all of it counts. Field sliding along the surface: $`\alpha=90^\circ`$, flux is 0.

**Case 2: next to a wire.** The field is strong near the wire and weak far away, so you can't multiply once. Cut the rectangle into thin strips, parallel to the wire. Inside one strip the field is the same.

```text
   wire                       r = distance from the wire
    |      +--+--+--+--+
    |      |  |  |  |  |      one strip: width dr, length l
  I ^      |  |  |  |  |  l   its field: B = mu0 I / (2 pi r)
    |      |  |  |  |  |      its flux:  B * l * dr
    |      +--+--+--+--+
    |<-a-->
    |<-------b--------->
```

Adding all strips from $`r=a`$ to $`r=b`$ is an integral:

```math
\Phi=\int_a^b\frac{\mu_0I}{2\pi r}\,l\,dr=\frac{\mu_0Il}{2\pi}\int_a^b\frac{dr}{r}=\frac{\mu_0Il}{2\pi}\ln\frac ba
```

The integral of $`1/r`$ is $`\ln r`$, the **natural logarithm**. And $`\ln b-\ln a=\ln\frac ba`$. On the calculator use the key `ln`, not `log`.

Remember it in words: **$`2\cdot10^{-7}`$ times current times length times ln (far edge over near edge)**. It's on the formula sheet as "Pretok skozi pravokotnik".

**Several wires:** find the flux of each and add them, with plus if they go through the area the same way and minus if not.

### Do it with me

**Easy 1** ([Vaja 02 p8](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 02 - OE 2- AS.pdf#page=8>)). Uniform field 5 mT at 60° to the normal of a rectangular loop of 5 cm × 4 cm.

1. Area: $`A=0.05\cdot0.04=0.002\ \mathrm{m^2}`$.
2. $`\Phi=BA\cos\alpha=0.005\cdot0.002\cdot\cos60^\circ=10^{-5}\cdot0.5=5\cdot10^{-6}\ \mathrm{Wb}=5\ \mu\mathrm{Wb}`$.

**Easy 2.** A wire with 10 A. A rectangle in the same plane: near edge at 2 cm, far edge at 6 cm, length 50 cm.

1. $`\ln\frac{b}{a}=\ln\frac{6}{2}=\ln3=1.0986`$. (cm cancel here, because it is a ratio.)
2. $`\Phi=2\cdot10^{-7}\cdot10\cdot0.5\cdot1.0986=1.10\cdot10^{-6}\ \mathrm{Wb}=1.10\ \mu\mathrm{Wb}`$.

**Exam level:** [2025_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>)

![Exam 2025_09_03, question 1](../app/img/oe/2025_09_03/1q.webp)

Two copper wires with radius $`a=5\ \mathrm{mm}`$, axes $`d=20\ \mathrm{mm}`$ apart, current 100 A there and back. "Kolikšen je magnetni pretok na dolžinski meter dvovoda med točkama $`T_1`$ in $`T_2`$?" $`T_1`$ is the outer edge of the left wire, $`T_2`$ the outer edge of the right wire.

1. Take only the left wire, and measure from its axis. $`T_1`$ is at distance $`a`$ on the left, $`T_2`$ is at distance $`d+a`$ on the right.
2. From $`-a`$ to $`+a`$ we are inside the wire. On its left half the field goes one way, on its right half the other way, equally strong. Together: zero.
3. What is left goes from $`a`$ to $`d+a`$, outside the wire, so the formula works:

```math
\frac{\Phi_1}{l}=\frac{\mu_0I}{2\pi}\ln\frac{d+a}{a}=2\cdot10^{-7}\cdot100\cdot\ln\frac{25}{5}=2\cdot10^{-5}\cdot1.609=3.22\cdot10^{-5}\ \mathrm{Wb/m}
```

4. The right wire has the opposite current and is a mirror picture, so between the wires its field points the *same* way. Same flux again.
5. Together: $`2\cdot3.22\cdot10^{-5}=6.44\cdot10^{-5}\ \mathrm{Wb/m}=64.4\ \mu\mathrm{Wb/m}`$.

Official answer: 64.4 µWb/m.

### Your turn

1. Field 0.2 T, area 30 cm². Find the flux when the field goes straight through, at 60° to the normal, and along the surface.
2. A wire with 50 A, a rectangle 1 m long with edges at 1 cm and 10 cm.
3. From [2026_06_29 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>): a wire with 70 A, a loop 60 cm long, near edge 22 cm from the wire, 16 cm wide. Find the flux through the loop. (In B2 you will turn this into the full answer.)

<details>
<summary>Answers</summary>

1. $`0.2\cdot30\cdot10^{-4}=0.6\ \mathrm{mWb}`$; $`0.3\ \mathrm{mWb}`$; 0.
2. $`2\cdot10^{-7}\cdot50\cdot1\cdot\ln10=23.0\ \mu\mathrm{Wb}`$.
3. Far edge at $`22+16=38\ \mathrm{cm}`$. $`2\cdot10^{-7}\cdot70\cdot0.6\cdot\ln\frac{38}{22}=4.59\ \mu\mathrm{Wb}`$.

</details>

### Stuck?

- **Width in the logarithm.** The ln has two *distances from the wire*, not the width. Far edge = near distance + width.
- **`log` instead of `ln`.** If your result is 2.3 times too small, this is why.
- **Angle to the surface instead of the normal.** "Pod kotom 30° na ravnino zanke" means $`\alpha=60^\circ`$ to the normal.

**Done when:** you can write the strip integral yourself, from $`B=\mu_0I/(2\pi r)`$ to the ln, without looking.

**Next:** videos [Magnetni pretok](https://www.youtube.com/watch?v=83My-v9A3ec) and [Magnetni pretok skozi pravokotnik ob ravnem tokovodniku](https://www.youtube.com/watch?v=-XO0P1EeVQU), then [Zapiski p11](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=11>).

---

## F6 (10 Jan): force and torque

**In one sentence:** a magnetic field pushes a wire with current sideways, and if the wire is a loop, the pushes turn it. That is an electric motor.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| force | **sila** $`F`$, newton N | a push |
| magnetic force | **magnetna sila** | the push from a magnetic field on a current |
| attract / repel | **privlačna / odbojna sila** | pull together / push apart |
| torque | **navor** $`M`$, newton metre N m | how strongly something is turned |
| loop, coil | **zanka, tuljava** | |
| number of turns | **število ovojev** $`N`$ | |
| axis of the coil | **os tuljave** | the line through the middle of the coil, same direction as the normal |
| force per metre | **sila na dolžinski meter** | |

### The idea

**Force on a straight wire** of length $`l`$ in a uniform field:

```math
F=B\,I\,l\,\sin\alpha
```

$`\alpha`$ is the angle between the **wire** and the field. Wire across the field: full force. Wire along the field: no force.

**Direction** (this is the cross product $`\mathbf F=I\,\mathbf l\times\mathbf B`$): hold the right hand flat, fingers along the current, then bend the fingers towards $`\mathbf B`$. The thumb shows the force. The force is always at 90° to both.

**Two parallel wires.** Wire 1 makes a field at wire 2, the field pushes wire 2. Put $`B=\mu_0I_1/(2\pi d)`$ into $`F=BI_2l`$:

```math
\frac Fl=\frac{\mu_0I_1I_2}{2\pi d}
```

Same direction of current: they attract. Opposite direction: they repel.

**Torque on a loop or coil.** One side is pushed up, the opposite side down. The loop turns until it faces the field.

```text
   side view of the loop, field B goes to the right ---->

        F ^
          |
         (.)------ o ------(x)          M = N I A B sin(alpha)
                  axis      |
                            v F
```

```math
M=N\,I\,A\,B\,\sin\alpha
```

Here $`\alpha`$ is the angle between the **normal** (the axis of the coil) and $`\mathbf B`$. $`A`$ is the area of one turn. The product $`m=NIA`$ is called the **magnetni dipolski moment** (unit A m²), so also $`M=mB\sin\alpha`$.

| | Flux $`\Phi`$ | Torque $`M`$ |
|---|---|---|
| Loop faces the field, $`\alpha=0`$ | biggest | 0, it rests there (**stabilna lega**) |
| Loop edge-on to the field, $`\alpha=90^\circ`$ | 0 | biggest |
| Loop faces against the field, $`\alpha=180^\circ`$ | biggest, but minus | 0, but the smallest push turns it over (**labilna lega**) |

### Do it with me

**Easy.** A wire of 20 cm with 10 A lies across a field of 0.5 T. How big is the force? And if the wire is at 30° to the field?

1. Across means $`\alpha=90^\circ`$, $`\sin90^\circ=1`$: $`F=0.5\cdot10\cdot0.2\cdot1=1\ \mathrm N`$.
2. At 30°: $`\sin30^\circ=0.5`$, so $`F=0.5\ \mathrm N`$.

**Exam level:** [2026_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>)

> V prostor s homogenim magnetnim poljem gostote B = 45 mT je umeščena tuljava [...] s površino A = 15 cm² in navitje z 200 ovoji ter tokom I = 3 A. Os tuljave oklepa s smerjo magnetnega polja kot α = 78°. Izračunajte absolutno vrednost navora na tuljavo.

1. **Navor** = torque, so $`M=NIAB\sin\alpha`$.
2. Which angle? "**Os tuljave** oklepa s smerjo polja kot 78°": the axis of the coil and the field make 78°. The axis is the normal. So $`\alpha=78^\circ`$, used directly.
3. Plain units: $`A=15\cdot10^{-4}\ \mathrm{m^2}`$, $`B=0.045\ \mathrm T`$.
4. Dipole moment first: $`m=NIA=200\cdot3\cdot15\cdot10^{-4}=0.9\ \mathrm{A\,m^2}`$.
5. Torque: $`M=0.9\cdot0.045\cdot\sin78^\circ=0.0405\cdot0.978=0.0396\ \mathrm{N\,m}=39.6\ \mathrm{mN\,m}`$.

Official answer: 39.6 mNm.

### Your turn

1. A wire of 30 cm with 5 A lies across a field of 0.2 T. Force?
2. Two parallel wires 40 cm apart carry 500 A each in the same direction. Force per metre, and attract or repel? ([STŠ p158](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=158>), example 27-1)
3. [Vaja 04 p6](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 04 - OE 2- AS - UNI.pdf#page=6>): a square coil with 5 turns, side 0.15 m, 2.5 A, in 0.145 T, 30° between the normal and the field. How big is the torque?

<details>
<summary>Answers</summary>

1. $`0.2\cdot5\cdot0.3=0.3\ \mathrm N`$.
2. $`2\cdot10^{-7}\cdot500^2/0.4=0.125\ \mathrm{N/m}`$, they attract.
3. $`m=5\cdot2.5\cdot0.15^2=0.281\ \mathrm{A\,m^2}`$. $`M=0.281\cdot0.145\cdot\sin30^\circ=0.0204\ \mathrm{N\,m}=20.4\ \mathrm{mN\,m}`$.

</details>

### Stuck?

- **cos instead of sin.** Flux uses cos, torque uses sin, both with the angle to the *normal*. If a question gives the angle to the *plane* of the loop, take 90° minus it first.
- **Calculator in radians.** $`\sin78`$ must give 0.978. If you get 0.514, switch to degrees (DEG).
- **Forgot $`N`$.** "Navitje z 200 ovoji" means multiply by 200.

**Done when:** you can say where a loop wants to turn and in which position the torque is zero.

**Next:** videos [Amperova magnetna sila](https://www.youtube.com/watch?v=3ojnDT4H1NI) and [Navor na tokovno zanko 1](https://www.youtube.com/watch?v=jw2WgyEWYXw), then [STŠ p177](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=177>) to p178 (example 31-1: 1.2 mN m).

---

## F7 (12 Jan): complex numbers for AC

**In one sentence:** alternating voltages and currents have a size and a shift in time, and a complex number is one number that carries both, so AC circuits become Ohm's law again.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| complex number | **kompleksno število** | $`z=x+\mathrm jy`$, a point in a plane |
| real / imaginary part | **realni / imaginarni del** | $`x`$ and $`y`$ |
| absolute value, size | **absolutna vrednost** $`\lvert z\rvert`$ | distance from zero |
| angle | **kot, argument, fazni kot** | direction from zero |
| conjugate | **konjugirana vrednost** $`z^*`$ | the same number with the sign of $`\mathrm j`$ changed |
| amplitude | **amplituda** $`U_m`$ | the highest value of the wave |
| phasor | **kazalec, kompleksor** | the complex number that stands for a wave |
| impedance | **impedanca** $`Z`$, Ω | the "complex resistance" |
| admittance | **admitanca** $`Y=1/Z`$, siemens S | how easily current flows |
| angular frequency | **krožna (kotna) frekvenca** $`\omega=2\pi f`$, rad/s | how fast the wave turns |

### The idea

$`\mathrm j`$ is a number with $`\mathrm j^2=-1`$. (Mathematicians write $`i`$, but here $`i`$ is current.) Draw $`x+\mathrm jy`$ as an arrow: $`x`$ to the right, $`y`$ up.

```text
   Im
    ^
  4 |- - - - * 3 + j4
    |      / |
    |   5 /  |            size  = sqrt(3^2 + 4^2) = 5
    |    /   |            angle = arctan(4/3) = 53.13 deg
    |   /    |
    |  / 53  |
    +--------+-----> Re
             3
```

Two ways to write the same arrow:

```math
z=x+\mathrm jy=\lvert z\rvert\,e^{\mathrm j\alpha}\qquad \lvert z\rvert=\sqrt{x^2+y^2}\qquad \alpha=\arctan\frac yx\ \ (x>0)
```

and back: $`x=\lvert z\rvert\cos\alpha`$, $`y=\lvert z\rvert\sin\alpha`$. So $`e^{\mathrm j\alpha}`$ is short for $`\cos\alpha+\mathrm j\sin\alpha`$: an arrow of length 1 at the angle $`\alpha`$. Some books and calculators write $`\lvert z\rvert\angle\alpha`$, for example $`5\angle53.13^\circ`$. It means the same.

| I want to | Use | How |
|---|---|---|
| add, subtract | $`x+\mathrm jy`$ | real with real, imaginary with imaginary |
| multiply | size and angle | multiply sizes, **add** angles |
| divide | size and angle | divide sizes, **subtract** angles |
| get rid of j below the line | conjugate | $`\dfrac{1}{x+\mathrm jy}=\dfrac{x-\mathrm jy}{x^2+y^2}`$ |

**From a wave to an arrow.** $`u(t)=U_m\cos(\omega t+\varphi)`$ becomes $`U=U_m\,e^{\mathrm j\varphi}`$. Only the size and the shift, the $`\omega t`$ waits outside. The formula sheet uses **cos**. If the exam gives sin, change it first: $`\sin x=\cos(x-90^\circ)`$.

**The three parts:**

| Part | $`Z`$ | $`Y=1/Z`$ |
|---|---|---|
| resistor | $`R`$ | $`1/R`$ |
| coil | $`\mathrm j\omega L`$ | $`\dfrac{1}{\mathrm j\omega L}=-\dfrac{\mathrm j}{\omega L}`$ |
| capacitor | $`\dfrac{1}{\mathrm j\omega C}=-\dfrac{\mathrm j}{\omega C}`$ | $`\mathrm j\omega C`$ |

Series: add $`Z`$. Parallel: add $`Y`$. And Ohm's law: $`U=ZI`$, $`I=YU`$.

**On your calculator.** Find out tonight, not on 26 January. Most scientific calculators have `Pol(x,y)`, which gives size and angle, and `Rec(size,angle)`, which goes back. Some have a complex mode (often `CMPLX`) where you can type `3+4i` directly. I don't know your model, so look for these words in its manual. Test it with $`3+4\mathrm j`$: you must get 5 and 53.13°.

### Do it with me

**Easy.** $`z_1=3+4\mathrm j`$, $`z_2=1-2\mathrm j`$. Find the size and angle of $`z_1`$, then $`z_1+z_2`$, $`z_1z_2`$ and $`z_1/z_2`$.

1. Size $`\sqrt{9+16}=5`$, angle $`\arctan(4/3)=53.13^\circ`$.
2. Sum: $`(3+1)+\mathrm j(4-2)=4+2\mathrm j`$.
3. Product, every term with every term: $`3\cdot1+3\cdot(-2\mathrm j)+4\mathrm j\cdot1+4\mathrm j\cdot(-2\mathrm j)=3-6\mathrm j+4\mathrm j-8\mathrm j^2`$. Since $`\mathrm j^2=-1`$, the last part is $`+8`$. Result: $`11-2\mathrm j`$.
4. Quotient: multiply top and bottom by the conjugate $`1+2\mathrm j`$:

```math
\frac{3+4\mathrm j}{1-2\mathrm j}=\frac{(3+4\mathrm j)(1+2\mathrm j)}{1^2+2^2}=\frac{3+6\mathrm j+4\mathrm j-8}{5}=\frac{-5+10\mathrm j}{5}=-1+2\mathrm j
```

**Exam level:** [2026_06_29 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>)

![Exam 2026_06_29, question 4](../app/img/oe/2026_06_29/4q.webp)

$`R=25\ \mathrm{k\Omega}`$ and $`C=100\ \mathrm{nF}`$ in parallel, source current $`i_g=5\sin(\omega t+\pi/4)\ \mathrm{mA}`$, $`\omega=300\ \mathrm{rad/s}`$. How much energy is in the capacitor at $`t_0=2\ \mathrm{ms}`$?

Energy needs the voltage at that moment: $`W=\tfrac12Cu^2`$. So the plan is: current arrow → voltage arrow → voltage at 2 ms → energy.

1. The angle $`\pi/4`$ is in radians. $`\pi`$ radians are 180°, so $`\pi/4=45^\circ`$. Sin to cos: $`\sin(\omega t+45^\circ)=\cos(\omega t+45^\circ-90^\circ)=\cos(\omega t-45^\circ)`$. So $`I_g=5\,e^{-\mathrm j45^\circ}\ \mathrm{mA}`$.
2. Parallel, so I add admittances: $`\frac1R=\frac1{25000}=40\ \mu\mathrm S`$ and $`\omega C=300\cdot10^{-7}=30\ \mu\mathrm S`$. Together $`Y=(40+30\mathrm j)\ \mu\mathrm S`$.
3. Size and angle of $`Y`$: $`\sqrt{40^2+30^2}=50\ \mu\mathrm S`$, $`\arctan(30/40)=36.87^\circ`$.
4. Ohm: $`U=I_g/Y`$. Divide sizes: $`\frac{5\cdot10^{-3}}{50\cdot10^{-6}}=100\ \mathrm V`$. Subtract angles: $`-45^\circ-36.87^\circ=-81.87^\circ`$.
5. Back to a wave: $`u(t)=100\cos(300t-81.87^\circ)\ \mathrm V`$.
6. At 2 ms: $`300\cdot0.002=0.6`$. **This is in radians.** In degrees: $`0.6\cdot\frac{180}{\pi}=34.38^\circ`$.
7. $`u(t_0)=100\cos(34.38^\circ-81.87^\circ)=100\cos(-47.49^\circ)=67.6\ \mathrm V`$.
8. $`W=\tfrac12\cdot100\cdot10^{-9}\cdot67.6^2=2.28\cdot10^{-4}\ \mathrm J=228\ \mu\mathrm J`$.

Official answer: about 228 µJ.

### Your turn

1. Size and angle of $`-3+4\mathrm j`$. Careful with the angle.
2. Write $`\frac1{3+4\mathrm j}`$ as $`x+\mathrm jy`$, and $`10\,e^{\mathrm j30^\circ}`$ as $`x+\mathrm jy`$.
3. Exam: [2026_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>). Each of the three loads $`Z_1=100\ \Omega`$, $`Z_2=30+20\mathrm j\ \Omega`$, $`Z_3=-500\mathrm j\ \Omega`$ gets 230 V (effective value, explained in B4. Here you only put it in the formula). The complex power of each one is $`S=U^2/Z^*`$. The **delovna moč** $`P`$ is the real part. Find the total $`P`$.

<details>
<summary>Answers</summary>

1. Size 5. The arrow points up and left, so the angle is $`126.87^\circ`$. The calculator says $`\arctan(4/(-3))=-53.13^\circ`$. When the real part is negative, add 180°.
2. $`\frac{3-4\mathrm j}{25}=0.12-0.16\mathrm j`$. $`\;10\cos30^\circ+\mathrm j10\sin30^\circ=8.66+5\mathrm j`$.
3. $`S_1=230^2/100=529`$. $`S_2=\frac{52900}{30-20\mathrm j}=\frac{52900(30+20\mathrm j)}{1300}=1221+814\mathrm j`$. $`S_3`$ has no real part, a capacitor uses no power. $`P=529+1221=1750\ \mathrm W`$.

</details>

### Stuck?

- **Degrees and radians mixed.** $`\omega t`$ comes out in radians. Turn everything into one of the two before you add.
- **Angle for a negative real part.** Add 180°. Always make a small sketch: which quarter is the arrow in?
- **$`\frac1{\mathrm j}`$.** It is $`-\mathrm j`$, because $`\frac1{\mathrm j}\cdot\frac{\mathrm j}{\mathrm j}=\frac{\mathrm j}{-1}`$.
- **Adding sizes.** $`\lvert3\rvert+\lvert4\mathrm j\rvert=7`$, but $`\lvert3+4\mathrm j\rvert=5`$. Add the arrows, not the lengths.

**Done when:** your calculator gives $`5\angle53.13^\circ`$ for $`3+4\mathrm j`$ and back, and you get 228 µJ alone.

**Next:** videos [Kompleksor / kazalec razlaga](https://www.youtube.com/watch?v=mZkxMe4wvpM) and [Harmonična funkcija in njen kazalec](https://www.youtube.com/watch?v=pNafBVWWUsU), then [Zapiski p87](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=87>) to p92.

---

# Part B: exam topics, magnetics

Now it's 21 January. Each part B lesson goes with a 3-hour block: about one hour for the lesson, the rest for the exam questions listed at the end. Write on paper, with the formula sheet, as on the exam.

**What every magnetics question looks like:**

| You see | Lesson | First thing you write |
|---|---|---|
| wires, points, distances | B1 | the field of each piece, with its direction |
| a loop near a wire, "delo", "navor", "sila" | B2 | flux before and after, or $`M=NIAB\sin\alpha`$ |
| "magnetizacija" | B2 | $`B=\mu_0(H+M)`$ |
| an iron core with a winding | B3 | $`NI=\sum Hl`$ |
| something rotates, moves or changes with time | B4 | $`u=-N\,d\Phi/dt`$ |
| "induktivnost", "energija" | B4 | $`L=N\Phi/I`$, $`W=\tfrac12LI^2`$ |

## B1: field and flux of conductors

**In one sentence:** every strange wire on the exam is built from a few pieces whose field is on the formula sheet, and you add the pieces.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| straight piece of wire | **tokovna daljica** | has a beginning and an end |
| half-infinite wire | **poltrak** | starts at a point, goes to infinity |
| arc | **lok** | a part of a circle |
| bundle of wires | **snop vodnikov** | |
| strip conductor | **tračni vodnik** | flat and wide |
| surface current density | **tokovna obloga** $`K=I/\text{width}`$, A/m | current per metre of width |
| solid round wire | **vodnik krožnega preseka** | |
| tube | **cevast vodnik** | |
| distance between axes | **medosna razdalja** | |

### The idea

The building blocks ($`\rho`$ or $`r`$ = distance from the wire, $`a`$ = radius):

| Piece | Field |
|---|---|
| long straight wire | $`B=\dfrac{\mu_0I}{2\pi\rho}`$ |
| half-line, at the height of its end | half of that: $`\dfrac{\mu_0I}{4\pi\rho}`$ |
| straight piece | $`\dfrac{\mu_0I}{4\pi\rho}(\cos\alpha_1-\cos\alpha_2)`$ |
| straight wire, point on its own line | 0 |
| full circle, in its centre | $`\dfrac{\mu_0I}{2a}`$ |
| half / quarter circle, in its centre | half / quarter of that |
| full circle, on its axis at height $`z`$ | $`\dfrac{\mu_0Ia^2}{2(a^2+z^2)^{3/2}}`$ |
| inside a solid round wire of radius $`a`$ | $`\dfrac{\mu_0I\rho}{2\pi a^2}`$, grows from 0 in the middle |
| infinite flat sheet with $`K`$ | $`\dfrac{\mu_0K}{2}`$ on each side, in opposite directions |

And for the flux over length $`l`$:

| Flux | Formula |
|---|---|
| outside the wire, from distance $`r_1`$ to $`r_2`$ | $`\dfrac{\mu_0Il}{2\pi}\ln\dfrac{r_2}{r_1}`$ |
| inside a solid wire, from the axis to the surface | $`\dfrac{\mu_0Il}{4\pi}`$, whatever the radius |

**The angles of a straight piece.** Follow the current. $`\alpha_1`$ is at the start of the piece, $`\alpha_2`$ at its end. Each is the angle between the direction of the current and the line from there to your point (drawn on the formula sheet under "Tokovna daljica"). Infinite wire: $`\alpha_1=0`$, $`\alpha_2=180^\circ`$, the bracket is $`1-(-1)=2`$. Half-line that starts at the height of the point: $`\alpha_1=90^\circ`$, $`\alpha_2=180^\circ`$, the bracket is $`0-(-1)=1`$, so half.

**The flux formula only needs distances.** $`r_1`$ and $`r_2`$ are the distances from the wire to the two edges. The wire doesn't have to lie in the plane of the rectangle.

**Recipe:** cut the wire into pieces → field or flux of each → direction of each with the right hand → add with signs.

### Do it with me

**Easy:** [2025_01_23 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>). A circle of radius $`r=50\ \mathrm{cm}`$ with $`i=12\ \mathrm A`$. Find $`B`$ at a point on the axis that is "od **oboda** ovoja oddaljena $`d=130\ \mathrm{cm}`$".

1. **Obod** is the rim. So $`d`$ is not the height above the centre. It's the slanted distance from the wire to the point.
2. Look at the formula: $`(a^2+z^2)^{3/2}`$. By Pythagoras $`a^2+z^2=d^2`$, and $`(d^2)^{3/2}=d^3`$. The formula gets easier:

```math
B=\frac{\mu_0\,i\,r^2}{2d^3}=\frac{4\pi\cdot10^{-7}\cdot12\cdot0.5^2}{2\cdot1.3^3}=\frac{3.77\cdot10^{-6}}{4.394}=8.58\cdot10^{-7}\ \mathrm T=0.86\ \mu\mathrm T
```

**Exam level 1:** [2026_02_09 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>)

![Exam 2026_02_09, question 2](../app/img/oe/2026_02_09/2q.webp)

The field at T is $`4.14\ \mu\mathrm T`$ out of the page, $`r=20\ \mathrm{cm}`$. Find $`I`$.

1. Three pieces: a horizontal half-line, a half circle, a vertical half-line.
2. Horizontal half-line: T lies on its own line, so it gives 0.
3. Half circle, T in the centre: half of $`\frac{\mu_0I}{2r}`$, so $`\frac{\mu_0I}{4r}`$.
4. Vertical half-line: it starts at the height of T, at distance $`r`$: half of $`\frac{\mu_0I}{2\pi r}`$, so $`\frac{\mu_0I}{4\pi r}`$.
5. Directions: the current goes around T anticlockwise, and both pieces give a field out of the page. They add:

```math
B=\frac{\mu_0I}{4r}+\frac{\mu_0I}{4\pi r}=\frac{\mu_0I}{4r}\Big(1+\frac1\pi\Big)
```

6. I want $`I`$. Put the bracket on one fraction, $`1+\frac1\pi=\frac{\pi+1}{\pi}`$, and turn the equation around:

```math
I=\frac{4\pi r\,B}{\mu_0(\pi+1)}=\frac{4\pi\cdot0.2\cdot4.14\cdot10^{-6}}{4\pi\cdot10^{-7}\cdot4.142}=\frac{0.2\cdot4.14\cdot10^{-6}}{4.142\cdot10^{-7}}=2.0\ \mathrm A
```

**Exam level 2:** [2025_06_27 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>)

![Exam 2025_06_27, question 1](../app/img/oe/2025_06_27/1q.webp)

Flux through a rectangle of length $`l=70\ \mathrm m`$ "med **osema** vodnikov", between the *axes*. Radius of the wires $`r=2\ \mathrm{cm}`$, distance between axes $`d=8\ \mathrm{cm}`$, $`I=200\ \mathrm A`$.

1. Take the left wire. From its axis to its surface we are **inside**: $`\Phi_\mathrm{in}=\frac{\mu_0Il}{4\pi}=10^{-7}\cdot200\cdot70=1.4\ \mathrm{mWb}`$.

   Where this comes from: strips again, $`\int_0^r\frac{\mu_0I\rho}{2\pi r^2}\,l\,d\rho=\frac{\mu_0Il}{2\pi r^2}\cdot\frac{r^2}{2}`$.
2. From its surface (2 cm) to the other axis (8 cm) we are **outside** it: $`\Phi_\mathrm{out}=2\cdot10^{-7}\cdot200\cdot70\cdot\ln\frac82=2.8\cdot10^{-3}\cdot1.386=3.88\ \mathrm{mWb}`$.
3. One wire: $`1.4+3.88=5.28\ \mathrm{mWb}`$.
4. The other wire has the opposite current and gives the same flux in the same direction: $`2\cdot5.28=10.6\ \mathrm{mWb}`$.

Official answer: 10.6 mWb. The difference from F5: there the edges were the outer points, here they are the axes, so the inside counts.

### Your turn

1. [2026_06_12 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>): an infinite sheet at $`z=0`$ with $`K_y=200\ \mathrm{A/m}`$, air on both sides. Find $`\mathbf B`$ at $`T(-3,-3,-5)\ \mathrm{cm}`$.
2. [2025_06_16 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>): the trapezoid below a wire, $`a=4\ \mathrm{dm}`$, $`b=5\ \mathrm{dm}`$, $`c=9\ \mathrm{dm}`$, $`i=12\ \mathrm A`$. Hint: the strip at distance $`r`$ has length $`\frac{c\,r}{a+b}`$.

   ![Exam 2025_06_16, question 1](../app/img/oe/2025_06_16/1q.webp)

3. [2025_01_23 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>): seven wires touching each other, 10 A each, $`l=300\ \mathrm m`$. Find the flux from the axis B to the axis B'. Hint: look for pairs of wires that are mirror images around the middle of B-B'.

   ![Exam 2025_01_23, question 2](../app/img/oe/2025_01_23/2q.webp)

<details>
<summary>Answers</summary>

1. Size: $`\mu_0K/2=4\pi\cdot10^{-7}\cdot200/2=126\ \mu\mathrm T`$, and the numbers $`-3,-3,-5`$ only tell you that you are below the sheet ($`z`$ is negative). Direction: current along $`+y`$. Put the thumb along $`+y`$: below the sheet the fingers point to $`-x`$. So $`\mathbf B=(-126,0,0)\ \mu\mathrm T`$.
2. Field of the strip times its area: $`\frac{\mu_0i}{2\pi r}\cdot\frac{c\,r}{a+b}\,dr`$. The $`r`$ cancels! So you integrate a constant from $`a`$ to $`a+b`$: $`\Phi=\frac{\mu_0i\,c\,b}{2\pi(a+b)}=2\cdot10^{-7}\cdot12\cdot\frac{0.9\cdot0.5}{0.9}=1.2\ \mu\mathrm{Wb}`$.
3. Call the radius of one wire $`r`$. The two wires whose axes are B and B' cancel each other. The upper right and lower right wires are equally far from B and B', so $`\ln1=0`$. Three are left. The far left wire is at distances $`2r`$ and $`4r`$ from B and B': $`\ln2`$. The upper left and lower left wires are at $`2r`$ and $`2\sqrt3\,r`$: $`\ln\sqrt3`$ each, together $`\ln3`$. Sum $`\ln3+\ln2=\ln6`$. $`\Phi=2\cdot10^{-7}\cdot10\cdot300\cdot\ln6=1.075\ \mathrm{mWb}`$.

</details>

### Stuck?

- **Obod, os, središče.** Rim, axis, centre. Draw the distance from the text into your picture before you use it.
- **Forgot the half.** Half-line = half of a line. Half circle = half of a circle.
- **Flux formula used inside the wire.** $`\ln(r_2/r_1)`$ only works outside. It would even give infinity for $`r_1=0`$.
- **Signs.** Two opposite currents: the fields add *between* the wires and subtract outside.

**Done when:** you solve the curved wire and the two-wire flux without looking, in 10 minutes each.

### Next

Videos: [Magnetno polje tokovne daljice](https://www.youtube.com/watch?v=hGO54zBQMkY), [krožne tokovne zanke](https://www.youtube.com/watch?v=msL4Ri7uGaU), [ploščatega (tračnega) vodnika](https://www.youtube.com/watch?v=Loq2AuhPYJg), [v/ob tokovodniku krožnega preseka](https://www.youtube.com/watch?v=zbrOATrmWXc), [Magnetni pretoki pri dvovodu](https://www.youtube.com/watch?v=TlCItaUUV6E). Notes: [Zapiski p6](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=6>) to p9, p11 to p12, p15 to p20. Careful, on p7 the boxed formula for the long straight wire has lost a 2: $`\mu_0I/(2\pi r)`$ is right.

**Warm-up from the tutorials** (each one is complete without a picture). Two of them need the **cross product** (**vektorski produkt**) in numbers: $`\mathbf a\times\mathbf b=(a_yb_z-a_zb_y,\ a_zb_x-a_xb_z,\ a_xb_y-a_yb_x)`$.

| Problem | Result |
|---|---|
| [Vaja 01 p2](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=2>), force on a moving charge, $`\mathbf F=Q(\mathbf E+\mathbf w\times\mathbf B)`$. The unit of E on the slide should be V/m | $`7\ \mu\mathrm N`$ in direction $`+z`$ |
| [Vaja 01 p11](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=11>), field of a very short piece of wire ("Biot-Savartov zakon" on the sheet, $`\mathbf R`$ = the arrow from the wire to T) | $`3.2\ \mathrm{nT}`$ in direction $`-z`$ |
| [Vaja 01 p12](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=12>), coil, point at its left edge ("Dolga tuljava" on the sheet, $`\alpha_1=90^\circ`$, $`\cos\alpha_2=-4/\sqrt{17}`$) | 30.5 mT |
| [Vaja 03 p3](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=3>), flux inside a solid wire, 1 km | 1 mWb |
| [Vaja 03 p4](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=4>), solid wire | $`I=2.51\ \mathrm A`$, $`\oint\mathbf B\cdot d\mathbf l=3.16\ \mu\mathrm{T\,m}`$ |
| [Vaja 03 p5](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=5>), tube, 3 cm from the *surface* | $`I=300\ \mathrm A`$, $`J=3.18\cdot10^5\ \mathrm{A/m^2}`$ |

**All exam questions of this topic, 2025 to 2026:**

| Question | The trick | Result |
|---|---|---|
| [2025_01_23 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | $`d`$ is measured from the rim | 0.86 µT |
| [2025_01_23 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | cancel the mirror pairs | 1.075 mWb |
| [2025_06_16 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | strip length depends on $`r`$ | 1.2 µWb |
| [2025_06_27 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | inside part plus outside part | 10.6 mWb |
| [2025_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | the inside cancels | 64.4 µWb/m |
| [2025_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | strip, formula sheet "Tračni vodnik", angles in radians | $`(33.2,\ 24.1)\ \mu\mathrm T`$ |
| [2026_02_09 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) | three pieces | 2 A |
| [2026_06_12 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | only count (F4) | 32 A |
| [2026_06_12 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | sheet, distance doesn't matter | $`-126\ \mu\mathrm T`$ |

**How to do the strip, 2025_09_03 no. 2.** The strip has width $`a=20\ \mathrm{cm}`$ and 30 A out of the page, T is 10 cm straight below its right edge.

1. $`K=I/a=30/0.2=150\ \mathrm{A/m}`$, so $`\frac{\mu_0K}{2\pi}=2\cdot10^{-7}\cdot150=30\ \mu\mathrm T`$.
2. Angles from the strip to T, at the left and at the right edge. T is below, so both are minus: $`\alpha_1=-\arctan\frac{10}{20}=-0.464`$ and $`\alpha_2=-\frac\pi2=-1.571`$, in radians. Difference $`\alpha_1-\alpha_2=1.107`$.
3. Distances from the edges to T: $`r_1=\sqrt{20^2+10^2}=22.4\ \mathrm{cm}`$, $`r_2=10\ \mathrm{cm}`$, $`\ln\frac{22.4}{10}=0.805`$.
4. $`B_x=30\cdot1.107=33.2\ \mu\mathrm T`$, $`B_y=30\cdot0.805=24.1\ \mu\mathrm T`$.

---

## B2: force, torque, work, magnetisation

**In one sentence:** the work of the magnetic force on a loop is its current times the change of flux, and magnetisation tells you how strongly a material has become a magnet.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| work | **delo** $`A`$, joule J | careful: here $`A`$ is work, not area |
| work of the magnetic force | **delo magnetne sile** $`A_m`$ | |
| work of the outside force | **delo zunanje sile** $`A_z`$ | your hand, $`A_z=-A_m`$ |
| start / end position | **začetna / končna lega** | |
| to turn, to rotate | **zasukati, zasuk** | |
| stable position | **stabilna (ravnovesna) lega** | where the flux is biggest |
| magnetisation | **magnetizacija, magnetenje** $`\mathbf M`$, A/m | how many small magnets per m³ line up |
| magnetic dipole moment | **magnetni dipolski moment** $`m`$, A m² | $`NIA`$ of a loop, or the strength of a magnet |
| susceptibility | **susceptibilnost** $`\chi_m=\mu_r-1`$ | |

Two letters mean two things: $`M`$ is torque or magnetisation, $`A`$ is work or area. Look at the unit: N m or A/m, J or m².

### The idea

**Work.** You don't need the force and the path. Only the flux at the start and at the end:

```math
A_m=I\,(\Phi_\mathrm{end}-\Phi_\mathrm{start})
```

$`I`$ is the current **in the loop**, $`\Phi`$ is the flux of the **other** field through it.

**The sign of the flux.** Put your right hand on the loop: fingers along the loop current, the thumb shows the plus direction. If the other field goes through the loop along the thumb, $`\Phi`$ is plus. If against, minus.

- $`A_m>0`$: the field does the work itself.
- $`A_m<0`$: you must push. Your work is $`A_z=-A_m`$.

**Three positions you meet all the time:** far away from the wire, $`\Phi=0`$. Turned by 90°, $`\Phi=0`$. Stable position, $`\Phi`$ is biggest and plus.

**Magnetisation.** Iron is full of tiny magnets. $`M`$ is the dipole moment per volume:

```math
M=\frac{m}{V}\qquad \mathbf B=\mu_0(\mathbf H+\mathbf M)\qquad \mathbf M=\chi_m\mathbf H=(\mu_r-1)\mathbf H
```

In air and copper $`\mu_r=1`$, so $`M=0`$.

### Do it with me

**Easy** ([Vaja 03 p14](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=14>)). A loop with 2 A. The flux through it is 10 µWb at the start and 60 µWb after we turn it. Find the work.

1. $`A_m=I(\Phi_\mathrm{end}-\Phi_\mathrm{start})=2\cdot(60-10)\cdot10^{-6}=100\ \mu\mathrm J`$.
2. Plus: the flux grew, the field helped. The hand did $`-100\ \mu\mathrm J`$, it was holding back.

**Exam level:** [2026_06_29 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>)

![Exam 2026_06_29, question 2](../app/img/oe/2026_06_29/2q.webp)

Loop current 7 A, wire current 70 A, they repel. "Koliko dela bi opravila magnetna sila, ki bi zanko odrinila daleč stran?" $`a=22\ \mathrm{cm}`$, $`b=60\ \mathrm{cm}`$, $`c=16\ \mathrm{cm}`$.

1. End: far away, $`\Phi_\mathrm{end}=0`$.
2. Start, size of the flux: near edge 22 cm, far edge $`22+16=38\ \mathrm{cm}`$, length 60 cm:

```math
\lvert\Phi_\mathrm{start}\rvert=2\cdot10^{-7}\cdot70\cdot0.6\cdot\ln\frac{38}{22}=8.4\cdot10^{-6}\cdot0.5465=4.59\ \mu\mathrm{Wb}
```

3. Sign. In the top side the loop current goes right, so the loop current runs clockwise: thumb into the page, that is plus. The wire current goes right: above the wire its field comes out of the page. That is against the thumb, so $`\Phi_\mathrm{start}=-4.59\ \mu\mathrm{Wb}`$.
4. Work:

```math
A_m=7\cdot\big(0-(-4.59\cdot10^{-6})\big)=32.1\cdot10^{-6}\ \mathrm J=32.1\ \mu\mathrm J
```

5. Does it make sense? They repel, so the magnetic force itself pushes the loop away: plus. Yes.

Official answer: 32.1 µJ.

### Your turn

1. [2026_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>): a bar magnet with dipole moment $`50\ \mathrm{mA\,m^2}`$, $`a=5\ \mathrm{cm}`$, $`b=c=0.5\ \mathrm{cm}`$. Find the magnetisation.
2. [2026_02_09 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>): a coaxial cable. The core (radius 3 mm) and the shield (from 7 mm) have $`\mu_r=70`$, there is air between them, the current is 6 A. Find $`M`$ at 5 mm from the axis. Then, for practice, at 2 mm.
3. [2025_06_27 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>): a wire with 1.5 A, a loop 50 mm wide and 2.2 m long, 10 mm from the wire, loop current 30 A. How much work does the outside force do to turn it by 90° from the stable position?

<details>
<summary>Answers</summary>

1. $`V=0.05\cdot0.005\cdot0.005=1.25\cdot10^{-6}\ \mathrm{m^3}`$. $`M=0.05/(1.25\cdot10^{-6})=40\,000\ \mathrm{A/m}=40\ \mathrm{kA/m}`$.
2. At 5 mm you are in the air between the core and the shield, so $`M=0`$. That was the whole question, all other numbers are there to confuse you. At 2 mm you are inside the core: $`H=\frac{I\rho}{2\pi a^2}=\frac{6\cdot0.002}{2\pi\cdot0.003^2}=212\ \mathrm{A/m}`$ and $`M=(70-1)\cdot212=14.6\ \mathrm{kA/m}`$.
3. Stable position means plus: $`\Phi_\mathrm{start}=2\cdot10^{-7}\cdot1.5\cdot2.2\cdot\ln\frac{60}{10}=1.18\ \mu\mathrm{Wb}`$. After 90° it is 0. $`A_m=30\cdot(0-1.18)=-35.5\ \mu\mathrm J`$, so the outside force does $`A_z=+35.5\ \mu\mathrm J`$.

</details>

### Stuck?

- **Wrong current.** In the work formula the loop current is outside the bracket, the wire current is inside the flux.
- **Whose work?** "Magnetna sila" → $`A_m`$. "Zunanja sila" → $`A_z=-A_m`$. Underline it in the question.
- **Calculating before looking.** First ask in which material the point is. In air $`M=0`$.

**Done when:** you can say the sign of the work before you calculate: does the field want this movement or not?

### Next

Videos: [Delo magnetnih sil za premik toge tokovne zanke](https://www.youtube.com/watch?v=AQlCNBtio5c), [Pravokotna tokovna zanka ob ravnem tokovodniku](https://www.youtube.com/watch?v=v6Smo2AK71U), [Vektor magnetizacije](https://www.youtube.com/watch?v=rvb0t6VS_Rg), [Vektor magnetne poljske jakosti](https://www.youtube.com/watch?v=KAnCqCdENao), [Magnetni dipolski moment](https://www.youtube.com/watch?v=dAKodBhOTRA). Notes: [Zapiski p24](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=24>) to p30.

**Warm-up from the tutorials:**

| Problem | Result |
|---|---|
| [Vaja 01 p3](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=3>), proton in a field of 2 T, enters at 90° to the edge (charge $`e`$ from the formula sheet) | $`r=1\ \mathrm{mm}`$, half a circle, so it leaves $`2r=2\ \mathrm{mm}`$ from where it came in |
| [Vaja 02 p2](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 02 - OE 2- AS.pdf#page=2>), force between two wires, 1 A, 1 m | $`0.2\ \mu\mathrm N`$ on each metre, they repel |
| [Vaja 03 p15](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=15>), loop near a wire, move and turn (side $`a`$ along the wire) | sizes 7.13 nJ and 18.3 nJ. The sign depends on the current directions, and the slide doesn't give them. |
| [Vaja 04 p10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 04 - OE 2- AS - UNI.pdf#page=10>), bar magnet | $`m=0.0208\ \mathrm{A\,m^2}`$, $`I=265\ \mathrm A`$ |
| [Vaja 04 p12](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 04 - OE 2- AS - UNI.pdf#page=12>), ring core | $`H=1500\ \mathrm{A/m}`$, $`M=969\ \mathrm{kA/m}`$, $`\mu_r=647`$, $`\chi_m=646`$ |

**All exam questions of this topic, 2025 to 2026:**

| Question | The trick | Result |
|---|---|---|
| [2025_06_27 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | the outside force, minus sign | 35.5 µJ |
| [2026_02_09 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) | the point is in air | 0 |
| [2026_06_29 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | $`r=mw/(QB)`$ (F1) | 4 mm |
| [2026_06_29 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | sign of the flux | 32.1 µJ |
| [2026_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | $`M=m/V`$ | 40 kA/m |
| [2026_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | angle to the axis (F6) | 39.6 mN m |

**If you have time: the border between two materials** (**mejna pogoja**). It was on the [1. kolokvij in 2025](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2025_04_22.pdf>) and [in 2026](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2026_04_21.pdf>) (no. 4 both times), but not as its own question on the eight exams. Two rules: the part of $`\mathbf B`$ that goes *through* the border stays the same, and the part of $`\mathbf H`$ *along* the border stays the same (if there is no current sheet). Both kolokvij questions do have a sheet, then $`\mathbf H`$ along the border jumps by $`K`$: use "Mejni pogoji" on the formula sheet. Without a sheet, try [Vaja 05 p2](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=2>): $`\mathbf B=(189,\ 754,\ 189)\ \mu\mathrm T`$, and [Vaja 05 p3](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=3>): $`\mathbf B_2=(500,\ 400,\ 300)\ \mathrm{mT}`$.

---

## B3: magnetic circuits

**In one sentence:** an iron core leads magnetic flux the way a wire leads current, so you solve it like a circuit, and the thin air gap is the big resistor.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| core | **jedro** | the iron part |
| winding | **navitje** | the wire around it, $`N`$ turns |
| leg | **steber, krak** | one arm of the core |
| air gap | **zračna reža** $`\delta`$ | a thin cut in the iron |
| mean length | **srednja dolžina** $`l_s`$ | length of the path in the middle of the iron |
| cross-section | **presek** $`S`$ or $`A`$ | area the flux goes through |
| magnetic voltage | **magnetna napetost** $`\Theta`$ (theta), ampere A | $`H\cdot l`$ on one part, $`NI`$ for the winding |
| magnetic resistance | **magnetna upornost** $`R_m`$, A/Wb | how much a part holds the flux back |
| linear core | **linearno jedro** | $`\mu_r`$ is one fixed number |
| magnetisation curve | **magnetilna krivulja** | a graph of $`B`$ against $`H`$, for real iron |
| ignore the leakage | **stresanje polja zanemarimo** | the field in the gap is the same as in the iron next to it |

### The idea

| Electric circuit | Magnetic circuit |
|---|---|
| source voltage $`U`$ | $`\Theta=NI`$ |
| current $`I`$ | flux $`\Phi=BA`$ |
| resistance $`\dfrac{l}{\gamma A}`$ | $`R_m=\dfrac{l}{\mu_0\mu_rA}`$, for the gap $`\dfrac{\delta}{\mu_0A}`$ |
| $`U=RI`$ | $`\Theta=R_m\Phi`$ |
| Kirchhoff 1 in a node | flux in = flux out where legs meet |
| Kirchhoff 2 in a loop | $`NI=H_1l_1+H_2l_2+\dots`$ |

($`\gamma`$, gamma, is how well a material conducts current. $`\mu_0\mu_r`$ does the same job for flux.)

The last line is Ampere's law from F4. It's the only formula you really need. The sign $`\sum`$ means "add up all the parts":

```math
N\,I=\sum H\,l\qquad H_\mathrm{iron}=\frac{B}{\mu_0\mu_r}\qquad H_\mathrm{gap}=\frac{B}{\mu_0}
```

**Why does a 1 mm gap matter?** In air $`H`$ is $`\mu_r`$ times bigger than in the iron. With $`\mu_r=900`$, 1 mm of air counts as much as 900 mm of iron.

**Recipe:**

1. Draw the middle line of the core. Mark every part: length, area, iron or air.
2. Start where $`B`$ is known, or call it $`B`$. Without a branch, $`\Phi`$ is the same everywhere. Thinner part: $`B`$ is bigger, because $`B=\Phi/A`$.
3. In every part: $`H=B/(\mu_0\mu_r)`$, or read $`H`$ from the curve.
4. Add up $`Hl`$ around one loop. It equals $`NI`$ if the loop goes through the winding, and 0 if not.

### Do it with me

**Easy.** A ring without a gap: $`l=40\ \mathrm{cm}`$, $`N=200`$, $`I=0.5\ \mathrm A`$, $`\mu_r=1000`$.

1. $`NI=200\cdot0.5=100\ \mathrm A`$.
2. One part only: $`H=NI/l=100/0.4=250\ \mathrm{A/m}`$.
3. $`B=\mu_0\mu_rH=4\pi\cdot10^{-7}\cdot1000\cdot250=0.314\ \mathrm T`$.

**Exam level 1:** [2026_06_12 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>)

![Exam 2026_06_12, question 3](../app/img/oe/2026_06_12/3q.webp)

$`l_s=30\ \mathrm{cm}`$, $`\mu_r=900`$, $`N=300`$, $`I=180\ \mathrm{mA}`$, $`\delta=1\ \mathrm{mm}`$. Find $`B`$.

1. Two parts, iron and gap, with the same $`B`$ (stresanje zanemarimo): $`NI=\frac{B}{\mu_0\mu_r}l_s+\frac{B}{\mu_0}\delta`$.
2. Take $`\frac{B}{\mu_0\mu_r}`$ out of both. The second part then needs a $`\mu_r`$:

```math
NI=\frac{B}{\mu_0\mu_r}\,(l_s+\mu_r\delta)
```

3. Turn it around and put the numbers in:

```math
B=\frac{\mu_0\mu_rNI}{l_s+\mu_r\delta}=\frac{4\pi\cdot10^{-7}\cdot900\cdot300\cdot0.18}{0.3+900\cdot0.001}=\frac{0.06107}{1.2}=0.0509\ \mathrm T=50.9\ \mathrm{mT}
```

4. Look at the bottom: iron 0.3, gap 0.9. The 1 mm gap takes three quarters of the magnetic voltage, 40.5 A of 54 A.

Official answer: 50.9 mT. The area 2 cm² was not needed.

**Exam level 2:** [2026_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>), with three legs.

![Exam 2026_09_03, question 3](../app/img/oe/2026_09_03/3q.webp)

$`\mu_r=443`$, $`N=600`$ on the left leg, gap $`\delta=1\ \mathrm{mm}`$ in the right leg, the same area everywhere, $`l_D=l_L=4l_S=48\ \mathrm{cm}`$, so $`l_S=12\ \mathrm{cm}`$. In the gap $`B=130\ \mathrm{mT}`$. Find $`I`$. (L = levi, S = srednji, D = desni.)

Start where you know $`B`$: on the right.

1. Gap and right leg have the same $`B_D=0.13\ \mathrm T`$. To save writing, $`\mu=\mu_0\mu_r=4\pi\cdot10^{-7}\cdot443=5.567\cdot10^{-4}`$.
2. Magnetic voltage of the right side:
   - gap: $`\frac{0.13}{4\pi\cdot10^{-7}}\cdot0.001=103.5\ \mathrm A`$,
   - iron: $`\frac{0.13}{5.567\cdot10^{-4}}\cdot(0.48-0.001)=111.9\ \mathrm A`$,
   - together $`215.3\ \mathrm A`$.
3. The middle leg is in parallel with the right one (there is no winding in that loop), so it has the same magnetic voltage: $`H_Sl_S=215.3`$, $`H_S=215.3/0.12=1794\ \mathrm{A/m}`$, $`B_S=\mu H_S=0.999\ \mathrm T`$.
4. Node: the left leg carries both fluxes. Same area everywhere, so you can add $`B`$: $`B_L=0.999+0.13=1.129\ \mathrm T`$.
5. Left leg: $`H_Ll_L=\frac{1.129}{5.567\cdot10^{-4}}\cdot0.48=973.3\ \mathrm A`$.
6. Left loop, with the winding: $`NI=973.3+215.3=1188.6\ \mathrm A`$.
7. $`I=1188.6/600=1.98\ \mathrm A`$.

Official answer: 1.98 A.

### Your turn

1. [2025_01_23 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>): $`\mu_r=600`$, $`l_s=40\ \mathrm{cm}`$, $`\delta=1\ \mathrm{mm}`$, $`I=2.5\ \mathrm A`$, $`N=1000`$. How big is the magnetic voltage on the gap?
2. [2026_06_29 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>): $`\mu_r=250`$, $`N=800`$, the wide part has twice the area of the narrow part, $`l_1=40\ \mathrm{cm}`$ (this is the part with the winding), $`l_2=4\ \mathrm{cm}`$ with the gap of 1 mm in it, $`B=1.3\ \mathrm T`$ in the gap. Find $`I`$. Look at the picture first: which part is thin?

   ![Exam 2026_06_29, question 3](../app/img/oe/2026_06_29/3q.webp)

3. [2025_06_16 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>): three legs, real iron with a curve, $`N=400`$ on the middle leg, $`B_1=1.75\ \mathrm T`$ there, $`l_1=10\ \mathrm{cm}`$, $`l_2=30\ \mathrm{cm}`$. Find $`I`$.

   ![Exam 2025_06_16, question 2](../app/img/oe/2025_06_16/2q.webp)

<details>
<summary>Answers</summary>

1. Share of the gap: $`\frac{\mu_r\delta}{l_s+\mu_r\delta}=\frac{0.6}{0.4+0.6}=0.6`$. $`\Theta=0.6\cdot1000\cdot2.5=1500\ \mathrm A`$.
2. The official solution takes $`B_1=2B=2.6\ \mathrm T`$ in the part $`l_1`$ and $`1.3\ \mathrm T`$ in the part $`l_2`$ and in the gap. Then $`H_1l_1=\frac{2.6}{\mu_0\cdot250}\cdot0.4=3310\ \mathrm A`$, $`H_2(l_2-\delta)=\frac{1.3}{\mu_0\cdot250}\cdot0.039=161\ \mathrm A`$, gap $`\frac{1.3}{\mu_0}\cdot0.001=1035\ \mathrm A`$. Sum 4506 A, $`I=4506/800=5.63\ \mathrm A`$. Why: the iron next to the gap is the wide part, the long frame is the narrow part. Half the area, so twice the $`B`$.
3. The flux splits into two equal legs: $`B_2=0.875\ \mathrm T`$. From the curve: $`H_1\approx6\ \mathrm{kA/m}`$, $`H_2\approx2.5\ \mathrm{kA/m}`$. One loop only: $`NI=6000\cdot0.1+2500\cdot0.3=1350\ \mathrm A`$. $`I\approx3.4\ \mathrm A`$.

</details>

### Stuck?

- **Forgot $`\mu_r`$ or used it in the gap.** Iron: $`\mu_0\mu_r`$. Air: only $`\mu_0`$.
- **Used $`\mu_r`$ when there is a curve.** With a magnetilna krivulja there is no fixed $`\mu_r`$. Read $`H`$ from the graph, and look at the units on the axis (kA/m).
- **Added both side legs in one sum.** One loop = one way around. In exercise 3 you add the middle leg and *one* side.
- **$`H`$ is the same everywhere.** No. $`B`$ (or $`\Phi`$) is the same along one path, $`H`$ jumps in the gap.

**Done when:** you can start from $`NI=\sum Hl`$ and get 50.9 mT and 1.98 A on empty paper.

### Next

Videos: [Magnetna vezja](https://www.youtube.com/watch?v=wp1crU60bFE), [Analiza linearnih magnetnih vezij](https://www.youtube.com/watch?v=t4lkZjNg6WU), [Analiza nelinearnih magnetnih vezij](https://www.youtube.com/watch?v=RID3SQZUKoY), [Magnetno vezje z režo (4.45)](https://www.youtube.com/watch?v=u_nu51Y98mk). Notes: [Zapiski p40](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=40>) to p44. Book: [STŠ p197](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=197>) to p199.

**Warm-up from the tutorials:**

| Problem | Result |
|---|---|
| [Vaja 05 p8](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=8>), ring, magnetic voltage of the winding | 180 A |
| [Vaja 05 p9](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=9>), curve given as $`B=k\sqrt H`$ ("premera" on the slide means the cross-section) | $`B=1\ \mathrm T`$, $`H=400\ \mathrm{A/m}`$, $`I=0.1\ \mathrm A`$ |
| [Vaja 05 p14](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=14>), two kinds of iron in series | $`80\ \mathrm A+80\ \mathrm A`$, $`I=0.5\ \mathrm A`$ |

**All exam questions of this topic, 2025 to 2026** (the two about inductance and energy are in B4):

| Question | The trick | Result |
|---|---|---|
| [2025_01_23 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | only the share of the gap | 1500 A |
| [2025_06_16 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | read the curve, flux splits in half | 3.4 A |
| [2026_06_12 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | basic core with a gap | 50.9 mT |
| [2026_06_29 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | two areas, $`B`$ doubles | 5.63 A |
| [2026_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | start at the gap, then middle, then left | 1.98 A |

Two more with magnetisation: [1. kolokvij 2025, no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2025_04_22.pdf>) (magnetisation of the core, 468 kA/m) and [1. kolokvij 2026, no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2026_04_21.pdf>) (susceptibility, $`\chi_m=\mu_r-1=105-1=104`$).

---

## B4: induction, inductance, energy

**In one sentence:** when the flux through a loop changes, a voltage appears in it, and that is how generators, transformers and coils work.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| induced voltage | **inducirana napetost** $`u_i`$ | the voltage made by changing flux |
| flux linkage | **magnetni sklep** $`\psi=N\Phi`$ (psi), Wb | flux counted once for every turn |
| self-inductance | **lastna induktivnost** $`L`$, henry H | flux linkage per ampere |
| mutual inductance | **medsebojna induktivnost** $`M`$, H | how much of one coil's flux goes through the other |
| to rotate | **vrteti se** | |
| frequency | **frekvenca** $`f`$, Hz | turns or waves per second |
| effective value | **efektivna vrednost** $`U_\mathrm{ef}`$ | the constant voltage that would heat the same |
| heat released | **sproščena toplota** | $`Pt`$ |
| self-induction is negligible | **samoindukcija je zanemarljiva** | forget the coil's own $`L`$ |
| magnetic energy | **magnetna energija** $`W_m`$ | |

### The idea

**Faraday's law:**

```math
u_i=-N\,\frac{d\Phi}{dt}
```

$`\frac{d\Phi}{dt}`$ is how fast the flux changes, in Wb/s, which is the same as volts. The minus (**Lenzovo pravilo**) says that the loop fights the change. When the question asks for a size, heat or energy, you can forget the minus.

The flux $`\Phi=BA\cos\alpha`$ can change in three ways: $`B`$ changes, the area changes, or the loop turns.

| What happens | Voltage |
|---|---|
| a bar of length $`l`$ moves with speed $`w`$ across the field | $`u=B\,l\,w`$ |
| a coil turns with $`\omega`$ in a constant field | amplitude $`U_m=N\,\omega\,B\,A`$ |
| a still loop, the field goes like $`\cos\omega t`$ | amplitude $`U_m=N\,\omega\,B_m\,A`$ |

Where the $`\omega`$ comes from: the derivative of $`\cos(\omega t)`$ is $`-\omega\sin(\omega t)`$. And $`\omega=2\pi f`$.

**Effective value.** For a sine wave $`U_\mathrm{ef}=U_m/\sqrt2`$. So the average power on a resistor is $`P=\frac{U_\mathrm{ef}^2}{R}=\frac{U_m^2}{2R}`$.

**Inductance** is flux linkage per ampere. For a core you get it from B3:

```math
L=\frac{N\Phi}{I}=\frac{N^2}{R_m}
```

**Energy.** In the whole coil, or per cubic metre of the field:

```math
W_m=\tfrac12LI^2\qquad w_m=\frac{B^2}{2\mu_0\mu_r}\ \ \text{(J/m}^3\text{), times the volume}
```

### Do it with me

**Easy 1** ([Vaja 06 p6](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=6>)). A bar of 10 cm moves at 10 m/s across a field of 200 mT: $`u=Blw=0.2\cdot0.1\cdot10=0.2\ \mathrm V`$.

**Easy 2.** A coil with 50 turns. The flux grows evenly from 0 to 3 mWb in 10 ms: $`\lvert u\rvert=N\frac{\Delta\Phi}{\Delta t}=50\cdot\frac{0.003}{0.01}=15\ \mathrm V`$.

**Exam level 1, a generator:** [2025_06_16 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>)

![Exam 2025_06_16, question 3](../app/img/oe/2025_06_16/3q.webp)

A coil $`A=3\cdot10^{-4}\ \mathrm{m^2}`$ with $`N=400`$ turns rotates in $`B=400\ \mathrm{mT}`$ with $`f=50\ \mathrm{Hz}`$. How much heat is released in 1 s on $`R=10\ \Omega`$?

1. The flux through one turn: $`\Phi=BA\cos(\omega t)`$, with $`\omega=2\pi f=2\pi\cdot50=314.2\ \mathrm{rad/s}`$.
2. Voltage: $`u=-N\frac{d\Phi}{dt}=N\omega BA\sin(\omega t)`$. The amplitude is what stands in front of the sine:

```math
U_m=N\omega BA=400\cdot314.2\cdot0.4\cdot3\cdot10^{-4}=15.1\ \mathrm V
```

3. Average power: $`P=\frac{U_m^2}{2R}=\frac{15.08^2}{20}=11.4\ \mathrm W`$. (I keep more digits, 15.08, for the square.)
4. Heat in 1 s: $`Q=Pt=11.4\cdot1=11.4\ \mathrm J`$.

Official answer: 11.4 J. Averaging is allowed because 1 s holds 50 whole turns.

**Exam level 2, inductance:** [2025_06_27 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>)

![Exam 2025_06_27, question 2](../app/img/oe/2025_06_27/2q.webp)

Two pieces of iron with **zanemarljiva magnetna upornost** (negligible magnetic resistance), $`S=3\cdot10^{-4}\ \mathrm{m^2}`$, **two** gaps of $`\delta=2.3\ \mathrm{mm}`$, $`N=250`$, $`I=4\ \mathrm A`$. Find $`L`$ and the energy.

1. The iron doesn't count, so only the gaps are left. The flux crosses one, then the other: in series.

```math
R_m=\frac{2\delta}{\mu_0S}=\frac{2\cdot0.0023}{4\pi\cdot10^{-7}\cdot3\cdot10^{-4}}=1.220\cdot10^{7}\ \mathrm{A/Wb}
```

2. $`L=\frac{N^2}{R_m}=\frac{62\,500}{1.220\cdot10^{7}}=5.12\cdot10^{-3}\ \mathrm H=5.12\ \mathrm{mH}`$.
3. $`W_m=\tfrac12LI^2=\tfrac12\cdot5.12\cdot10^{-3}\cdot4^2=0.0410\ \mathrm J=41.0\ \mathrm{mJ}`$.

The official solution has the same formula and the same $`L`$, but prints 40.10 mJ. I recalculated it and get 40.98 mJ, so the printed number looks like a mistake.

### Your turn

1. [Vaja 06 p10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=10>): 3 turns on a core, each with 0.1 Ω, flux $`\Phi=(0.8t+0.1)\ \mathrm{Wb}`$, load $`R=1.2\ \Omega`$. How much energy does the load get in 3 s?
2. [2025_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>): a loop of 20 cm × 30 cm is connected to a 25 µF capacitor. The field through it is a harmonic wave with amplitude 25 mT and 1.5 kHz. Find the **povprečna** (average) energy in the capacitor.
3. [2025_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>): a core with $`l_s=60\ \mathrm{cm}`$, $`\mu_r=900`$, $`S=15\ \mathrm{cm^2}`$, $`\delta=2\ \mathrm{mm}`$, $`I=4\ \mathrm A`$, $`N=600`$. Find the energy in the iron and in the gap.

<details>
<summary>Answers</summary>

1. $`\lvert u\rvert=3\cdot0.8=2.4\ \mathrm V`$, constant. The winding's own resistance $`0.3\ \Omega`$ is in series: $`I=2.4/1.5=1.6\ \mathrm A`$. $`W=RI^2t=1.2\cdot1.6^2\cdot3=9.22\ \mathrm J`$.
2. $`U_m=\omega B_mS=2\pi\cdot1500\cdot0.025\cdot0.06=14.1\ \mathrm V`$. The energy is $`\tfrac12Cu^2`$, and the average of $`\sin^2`$ is $`\tfrac12`$: $`W=\tfrac14CU_m^2=\tfrac14\cdot25\cdot10^{-6}\cdot14.14^2=1.25\ \mathrm{mJ}`$.
3. As in B3, with top and bottom divided by $`\mu_r`$: $`B=\frac{\mu_0NI}{l_s/\mu_r+\delta}=1.13\ \mathrm T`$. Gap: $`\frac{B^2}{2\mu_0}S\delta=1.53\ \mathrm J`$. Iron: $`\frac{B^2}{2\mu_0\mu_r}Sl_s=0.509\ \mathrm J`$. The tiny gap holds three times more energy than all the iron.

</details>

### Stuck?

- **Forgot the $`2\pi`$.** $`\omega=2\pi f`$. With $`f`$ alone you get a voltage 6.28 times too small.
- **Amplitude or effective value.** Heat: $`U_m^2/(2R)`$ or $`U_\mathrm{ef}^2/R`$. Never $`U_m^2/R`$ for a wave.
- **Counted one gap when there are two.** Follow the flux around with your finger and count the cuts.
- **Flux per turn and flux linkage.** $`\Phi`$ goes through one turn, $`\psi=N\Phi`$ through all. That is why $`L`$ has $`N^2`$.

**Done when:** you can write $`U_m=N\omega BA`$ from the flux yourself, and you get 11.4 J and 5.12 mH alone.

### Next

Videos: [Faradayeva indukcija](https://www.youtube.com/watch?v=9DR4Ovqf55Y), [Magnetni sklep](https://www.youtube.com/watch?v=nuSfOPpITdk), [Indukcijski koeficienti lastne in medsebojne induktivnosti](https://www.youtube.com/watch?v=jMojZfwMFwM), [Magnetna energija](https://www.youtube.com/watch?v=fVPhAOw68Os), [Energija na bremenu, ki je priključeno na navitje](https://www.youtube.com/watch?v=BaxfFqC2LkQ) (it looks like exercise 1, I checked only the title). Notes: [Zapiski p46](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=46>) to p48, p53, p55 to p58, p63, p69. To see it move: [PhET Faraday's law](https://phet.colorado.edu/en/simulations/faradays-law).

**Warm-up from the tutorials:**

| Problem | Result |
|---|---|
| [Vaja 06 p7](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=7>), bar moving in any direction, $`\mathbf E=\mathbf w\times\mathbf B`$ | $`(-0.4,\ 0.3,\ -0.1)\ \mathrm{V/m}`$, voltage 0.05 V |
| [Vaja 06 p12](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=12>), two-wire line, 100 m | flux between the surfaces 35.9 mWb. $`L=250\ \mu\mathrm H`$ with the formula sheet, which also counts the inside of the wires. |
| [Vaja 06 p13](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=13>), long coil, $`L\approx\mu_0N^2\pi r^2/l`$ | 79 µH |
| [Vaja 07 p5](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 07 - OE 2- AS - UNI.pdf#page=5>), ring coil with a rectangular cross-section | $`L=575\ \mu\mathrm H`$, voltage amplitude 57.5 mV |
| [Vaja 07 p9](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 07 - OE 2- AS - UNI.pdf#page=9>), biggest stored energy | 4 mJ |

**All exam questions of this topic, 2025 to 2026:**

| Question | The trick | Result |
|---|---|---|
| [2025_06_16 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | $`U_m=N\omega BA`$, then $`U_m^2/(2R)`$ | 11.4 J |
| [2025_06_27 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | two gaps, iron doesn't count | 5.12 mH, 41.0 mJ |
| [2025_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | average of $`\sin^2`$ is one half | 1.25 mJ |
| [2025_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | core first, then energy density times volume | 0.509 J and 1.53 J |

Mutual inductance $`M`$ comes back with the transformer and coupled coils in [LESSONS-2](LESSONS-2.md).

---

## Before the mock exams: a check of this half

One question from each lesson, no notes, only the formula sheet and calculator. You are ready when you get at least 3 of 4 in one hour.

| Lesson | Question | Result |
|---|---|---|
| B1 | [2025_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | $`(33.2,\ 24.1)\ \mu\mathrm T`$ |
| B2 | [2025_06_27 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | 35.5 µJ |
| B3 | [2026_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | 1.98 A |
| B4 | [2025_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | 0.509 J and 1.53 J |

Less than 3: do that lesson again tomorrow morning, before anything new. The exams 2024_06_17, 2024_06_28 and 2024_09_03 are kept for full mock exams, so don't open them yet.
