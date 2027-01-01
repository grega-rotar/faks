# Osnove elektrotehnike II from zero, part 2: AC circuits and switches

Lessons B5 to B8. You need [LESSONS-1](LESSONS-1.md) F1 to F7 first: Ohm, Kirchhoff, capacitor and coil, complex numbers. The few other words are explained where they come up.

**Start here if you want the safest points.** An exam has five questions. In the 8 exams from January 2025 to September 2026, one question was always an AC circuit, and 7 of 8 had a transient (a switch). That is two of five questions. They repeat a few types:

| Exam | AC question | Taught in | Transient question | Taught in |
|---|---|---|---|---|
| [2025_01_23](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | 4: coupled coils | B6 | 5: capacitor discharges | B8 part 1 |
| [2025_06_16](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | 5: resonance | B6 | 4: heat from a capacitor | B8 part 1 |
| [2025_06_27](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | 5: find L so that φ = 0 | B6 | 4: cable discharges | B8 part 1 |
| [2025_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | 5: complex power | B5 part 2 | none | |
| [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) | 5: impedance from power; also 1: mean and RMS value | B5 part 2, B5 part 1 | 4: capacitor charges | B8 part 1 |
| [2026_06_12](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | 4: coupled coils, Thévenin | B6 | 5: coil, energy | B8 part 2 |
| [2026_06_29](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | 4: phasors, energy | B5 part 1 | 5: coil | B8 part 2 |
| [2026_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | 4: three-phase power | B7 | 5: coil | B8 part 2 |

**The lessons**

1. [B5 part 1: phasors and impedance](#b5-part-1-phasors-and-impedance)
2. [B5 part 2: power in AC circuits](#b5-part-2-power-in-ac-circuits)
3. [B6: resonance, coupled coils, transformer](#b6-resonance-coupled-coils-transformer)
4. [B7: three-phase](#b7-three-phase)
5. [B8 part 1: switch and capacitor](#b8-part-1-switch-and-capacitor)
6. [B8 part 2: switch and coil](#b8-part-2-switch-and-coil)

B8 doesn't use complex numbers. If those still scare you, do B8 first, then B5, B6, B7.

**How to read.** Copy each worked example with a pen, then cover it and do it again. Numbers here use a decimal point (0.5). The exam is in Slovenian and uses a comma (0,5).

**Sources.** "Notes" means [Zapiski OE II](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf>), pages are PDF pages. "Book" means [Humar, Bulić, Sinigoj: Osnove elektrotehnike II (2018)](<../originals/Osnove elektrotehnike II/4 Literatura/Humar, Bulić, Sinigoj - Osnove elektrotehnike II (2018).pdf>), also PDF pages. "K2" means the second midterm (**kolokvij**). The circuit drawings are missing from most slides of Sivec's Vaja 8 to 10, so I only send you to the slides that work without one.

---

## B5 part 1: phasors and impedance

### In one sentence

The socket gives a voltage that swings up and down 50 times a second, and phasors let you solve such a circuit with Ohm's law instead of differential equations.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| alternating, AC | **izmenični** | changes direction again and again |
| harmonic | **harmonični** | shaped like a sine or cosine |
| amplitude | **amplituda**, $`U_m`$ | the highest value of the wave |
| RMS value | **efektivna vrednost**, $`U_{ef}`$ | amplitude divided by $`\sqrt2`$ (for a harmonic wave only) |
| mean value | **srednja vrednost**, $`U_{sr}`$ | the average over one period |
| period | **perioda**, $`T`$ | the time of one full swing, $`T=1/f`$ |
| frequency | **frekvenca**, $`f`$ | swings per second, in hertz (Hz) |
| angular frequency | **krožna frekvenca**, $`\omega`$ | $`\omega = 2\pi f`$, in rad/s (also written s⁻¹) |
| phase | **faza**, **fazni kot** | where in the swing the wave is at $`t=0`$ |
| phasor | **kazalec**, **kompleksor** | one complex number that stores amplitude and phase |
| impedance | **impedanca**, $`\underline Z`$ | complex resistance, in ohms (Ω) |
| admittance | **admitanca**, $`\underline Y`$ | $`1/\underline Z`$, in siemens (S) |
| in series / in parallel | **zaporedno** / **vzporedno** | one after the other / side by side |

### The idea

**The wave.** A harmonic voltage looks like this:

```math
u(t) = U_m\cos(\omega t + \alpha)
```

Three numbers describe it: the amplitude $`U_m`$, the speed $`\omega`$ and the starting angle $`\alpha`$ (alpha). In one circuit with one source, **$`\omega`$ is the same everywhere**. So for each voltage and current only two numbers are unknown: amplitude and angle.

**The phasor.** Two numbers fit in one complex number. Picture an arrow: its length is the amplitude, its direction is the angle.

```math
u(t) = U_m\cos(\omega t+\alpha)\quad\longleftrightarrow\quad \underline U = U_m\,e^{j\alpha}
```

The line under the letter means "complex number". $`e^{j\alpha}`$ means "an arrow of length 1 at angle $`\alpha`$", and $`e^{j\alpha}=\cos\alpha + j\sin\alpha`$. Engineers write $`j`$ for the imaginary unit, $`j^2=-1`$, because $`i`$ is already the current.

Examples:

| In time | Phasor |
|---|---|
| $`10\cos(\omega t)`$ V | $`10`$ V |
| $`10\cos(\omega t + 30^\circ)`$ V | $`10\,e^{j30^\circ}`$ V |
| $`10\sin(\omega t)`$ V | $`10\,e^{-j90^\circ}`$ V, because $`\sin x=\cos(x-90^\circ)`$ |

**What R, L and C do to an arrow.** From the F lessons: $`u = Ri`$ for a resistor, $`u = L\,di/dt`$ for a coil, $`i = C\,du/dt`$ for a capacitor. The derivative of $`\cos(\omega t)`$ is $`-\omega\sin(\omega t)`$, and that is the same as $`\omega\cos(\omega t+90^\circ)`$. So a derivative does two things: it multiplies by $`\omega`$ and it turns the arrow by 90° to the left. Multiplying by $`j`$ also turns an arrow by 90° to the left. That gives the whole trick:

> **derivative in time = multiply the phasor by** $`j\omega`$

So all three elements get an Ohm's law, $`\underline U=\underline Z\,\underline I`$:

| Element | Impedance $`\underline Z`$ | Admittance $`\underline Y = 1/\underline Z`$ | Current compared with voltage |
|---|---|---|---|
| resistor **upor** | $`R`$ | $`1/R`$ | together |
| coil **tuljava** | $`j\omega L`$ | $`\dfrac{1}{j\omega L}=-\dfrac{j}{\omega L}`$ | current is 90° late |
| capacitor **kondenzator** | $`\dfrac{1}{j\omega C}=-\dfrac{j}{\omega C}`$ | $`j\omega C`$ | current is 90° early |

Why does $`1/j`$ become $`-j`$? Multiply top and bottom by $`j`$: $`\dfrac1j=\dfrac{j}{j\cdot j}=\dfrac{j}{-1}=-j`$.

The size $`\omega L`$ is often called $`X_L`$ and $`1/(\omega C)`$ is $`X_C`$ (**reaktanca**), both in ohms. Some problems put the minus inside and write $`X_C=-2\ \Omega`$.

**Combining.** The same rules as for resistors:

- in series, impedances add: $`\underline Z=\underline Z_1+\underline Z_2`$
- in parallel, admittances add: $`\underline Y=\underline Y_1+\underline Y_2`$
- Kirchhoff's two laws hold for phasors

**The four complex number moves you need**

| Move | How | Example |
|---|---|---|
| add | real with real, imaginary with imaginary | $`(3+j4)+(1-j1)=4+j3`$ |
| length | $`\lvert a+jb\rvert=\sqrt{a^2+b^2}`$ | $`\lvert3+j4\rvert=5`$ |
| angle | $`\arctan(b/a)`$ if $`a>0`$; if $`a<0`$ add or subtract 180°; if $`a=0`$ the angle is +90° ($`b>0`$) or −90° ($`b<0`$) | $`3+j4`$ has 53.13° |
| multiply or divide in arrow form | lengths multiply or divide, **angles add or subtract** | $`\dfrac{10e^{j50^\circ}}{2e^{j20^\circ}}=5e^{j30^\circ}`$ |

**The recipe for every AC question**

```mermaid
flowchart LR
    A[Source in time] --> B[Write as cosine, then phasor]
    B --> C[Replace R, L, C by Z or Y]
    C --> D[Ohm and Kirchhoff]
    D --> E[Phasor of the answer]
    E --> F[Back to time, if asked]
```

### Do it with me, easy

**A resistor R = 30 Ω and a coil L = 0.1 H are in series on $`u(t)=100\cos(400t)`$ V. Find the current.**

1. *Read the source.* The number in front of $`t`$ is $`\omega=400`$ rad/s. Amplitude 100 V, angle 0. So $`\underline U=100`$ V.
2. *Coil.* $`j\omega L = j\cdot400\cdot0.1=j40\ \Omega`$.
3. *Series, so add.* $`\underline Z = 30+j40\ \Omega`$.
4. *Length.* $`\sqrt{30^2+40^2}=\sqrt{900+1600}=\sqrt{2500}=50\ \Omega`$.
5. *Angle.* $`\arctan(40/30)=53.13^\circ`$. So $`\underline Z=50\,e^{j53.13^\circ}\ \Omega`$.
6. *Ohm.* Divide the lengths, subtract the angles:

```math
\underline I=\frac{\underline U}{\underline Z}=\frac{100\,e^{j0^\circ}}{50\,e^{j53.13^\circ}}=2\,e^{-j53.13^\circ}\ \text{A}
```

7. *Back to time.* $`i(t)=2\cos(400t-53.13^\circ)`$ A. The minus means the current is late. That is right for a coil.

*Check.* The resistor has 30 · 2 = 60 V and the coil has 40 · 2 = 80 V. The sum is not 140 V. The two arrows stand at a right angle, so the total is $`\sqrt{60^2+80^2}=100`$ V. Correct.

### Do it with me, exam level

**Exam [2026_06_29](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>), question 4.**

![Exam 2026_06_29, question 4](../app/img/oe/2026_06_29/4q.webp)

In English: a resistor and a capacitor in parallel are fed by a harmonic **current** source. R = 25 kΩ, C = 100 nF, $`i_g(t)=5\sin(\omega t+\pi/4)`$ mA, $`\omega=300`$ rad/s. How much energy is in the capacitor at $`t_0=2`$ ms?

*Plan.* Energy in a capacitor is $`W=\tfrac12Cu^2`$, so I need $`u`$ at 2 ms. For $`u`$ I need the phasor $`\underline U`$.

1. *Sine to cosine.* Subtract 90°, which is $`\pi/2`$: $`\sin(\omega t+\pi/4)=\cos(\omega t+\pi/4-\pi/2)=\cos(\omega t-\pi/4)`$.
2. *Phasor of the source.* $`\underline I_g=5\,e^{-j45^\circ}`$ mA.
3. *Parallel, so use admittances.*
   - resistor: $`1/R=1/25000=4\cdot10^{-5}`$ S = 40 µS
   - capacitor: $`j\omega C=j\cdot300\cdot100\cdot10^{-9}=j\,3\cdot10^{-5}`$ S = j30 µS
   - together: $`\underline Y=(40+j30)`$ µS
4. *Arrow form.* Length $`\sqrt{40^2+30^2}=50`$ µS, angle $`\arctan(30/40)=36.87^\circ`$.
5. *Voltage.* $`\underline U=\underline I/\underline Y`$, because $`\underline Y`$ is one over $`\underline Z`$:

```math
\underline U=\frac{5\cdot10^{-3}\,e^{-j45^\circ}}{50\cdot10^{-6}\,e^{j36.87^\circ}}=100\,e^{-j81.87^\circ}\ \text{V}
```

6. *Value at 2 ms.* First $`\omega t_0=300\cdot0.002=0.6`$. **This is in radians.** In degrees: $`0.6\cdot180/\pi=34.38^\circ`$.

```math
u(t_0)=100\cos(34.38^\circ-81.87^\circ)=100\cos(-47.49^\circ)=67.6\ \text{V}
```

7. *Energy.* $`W=\tfrac12\cdot100\cdot10^{-9}\cdot67.6^2=2.28\cdot10^{-4}`$ J = **228 µJ**. This is the official answer too.

### Do it with me, exam level: mean and RMS value

**Exam [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>), question 1.**

![Exam 2026_02_09, question 1](../app/img/oe/2026_02_09/1q.webp)

In English: a voltage goes in a straight line from 0 up to 30 V in 0.5 ms, in a straight line back to 0 in the next 0.5 ms, and so on. Find the mean (**srednja**) and the RMS (**efektivna**) value. This is not a cosine, so you can't divide by $`\sqrt2`$. Use the definitions:

- *mean* = area under one period, divided by $`T`$
- *RMS* = square the voltage, take the mean, take the root

1. *Period.* One triangle takes $`T=1`$ ms.
2. *Mean.* The area of a triangle is half of base times height: $`\tfrac12\cdot1\cdot30=15`$ V·ms. Divide by 1 ms: $`U_{sr}=15`$ V.
3. *RMS.* The way down is the mirror picture of the way up, so the half period $`T_1=0.5`$ ms is enough. There $`u=30\,t/T_1`$. The integral of $`t^2`$ is $`t^3/3`$:

```math
U_{ef}^2=\frac1{T_1}\int_0^{T_1}\left(\frac{30\,t}{T_1}\right)^2dt=\frac{900}{T_1^3}\cdot\frac{T_1^3}{3}=300\ \text{V}^2\quad\Rightarrow\quad U_{ef}=\sqrt{300}=17.3\ \text{V}
```

Official answers: 15 V and 17.32 V. Remember: for a straight line from 0 to the top, the RMS value is the top divided by $`\sqrt3`$.

### Your turn

1. A capacitor C = 10 µF is on $`u(t)=20\cos(500t+30^\circ)`$ V. Find $`i(t)`$.
2. R = 60 Ω is in series with a capacitor that has $`1/(\omega C)=80\ \Omega`$. The source is $`\underline U=50`$ V. Find $`\underline I`$ as length and angle. Is the current early or late?
3. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>), question 2. $`R_2=100\ \Omega`$ is in series with a parallel pair: $`R_1=50\ \Omega`$ and C = 1 µF. The source is $`200\cos(\omega t)`$ V, $`\omega=10^4`$ s⁻¹. Find $`i(t)`$ through the source.

<details>
<summary>Answers</summary>

1. $`\omega C=500\cdot10^{-5}=0.005`$ S. $`\underline I=j\omega C\,\underline U`$: length 0.005 · 20 = 0.1 A, angle 30° + 90° = 120°. So $`i(t)=0.1\cos(500t+120^\circ)`$ A.
2. $`\underline Z=60-j80\ \Omega`$, length 100 Ω, angle −53.13°. $`\underline I=0.5\,e^{+j53.13^\circ}`$ A. The angle is positive, so the current is early, as it must be with a capacitor.
3. The pair: $`\underline Y=1/50+j10^4\cdot10^{-6}=0.02+j0.01`$ S. Turn it over. To get $`j`$ out of the bottom, multiply top and bottom by the conjugate (the same number with the sign of $`j`$ changed, lesson F7), here $`0.02-j0.01`$. The bottom becomes $`0.02^2+0.01^2`$: $`\dfrac{1}{0.02+j0.01}=\dfrac{0.02-j0.01}{0.0004+0.0001}=40-j20\ \Omega`$. Total: $`140-j20\ \Omega`$, length 141.4 Ω, angle −8.13°. $`\underline I=200/(140-j20)=1.41\,e^{j8.1^\circ}`$ A, so $`i(t)=1.41\cos(\omega t+8.1^\circ)`$ A.

</details>

### Stuck?

- **Radians and degrees mixed.** $`\omega t`$ comes out in radians, your angles are often in degrees. Change one of them before you add. Check the DEG/RAD setting on your calculator.
- **Sine used as if it were cosine.** Subtract 90° first. (If everything in the problem is a sine and you only need sizes or phase differences, it doesn't matter.)
- **Lengths added.** $`\lvert\underline Z\rvert`$ of R = 30 and X = 40 is 50, not 70.
- **Impedances added in parallel.** In parallel add $`\underline Y`$, then turn the result over.

### Done when

You can do the 2026_06_29 question alone, on empty paper, and land on 228 µJ.

### Next

- Notes p87 to p93: the same things as handwritten lecture notes. p92 has the impedance table, p96 the table "time and complex".
- [Vaja 09](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 09 - OE 2- AS.pdf>) p2: capacitor 8 µF, amplitude 1 V, which frequency gives 2.5 mA? (Answer: $`\omega=312.5`$ s⁻¹, f = 49.7 Hz.)
- Exam [2024_01_25](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2024_01_25.pdf>) question 4 and [K2 2023_06_07](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2023_06_07.pdf>) question 4. Both are the same RC circuit with a current source, with solutions. The first asks for the RMS charge ($`\underline Q=C\,\underline U`$, then divide by $`\sqrt2`$), the second for the heat power at one moment ($`p=Ri_R^2`$).
- Videos: [Harmonična funkcija in njen kazalec](https://www.youtube.com/watch?v=pNafBVWWUsU), [Kazalci tokov in napetosti na elementih](https://www.youtube.com/watch?v=gI7eLrwtUvU).

---

## B5 part 2: power in AC circuits

### In one sentence

Power in AC has two parts: a part that is really used (heat, motion) and a part that only swings between the source and the coils or capacitors, and one complex number holds both.

### Words

| English | Slovenian exam term | Symbol and unit |
|---|---|---|
| active (real) power | **delovna moč** | $`P`$, watt (W): really used |
| reactive power | **jalova moč** | $`Q`$, var: goes back and forth |
| apparent power | **navidezna moč** | $`S`$, volt-ampere (VA): the length of both together |
| complex power | **kompleksna moč**, **kompleksor moči** | $`\underline S=P+jQ`$, VA |
| power factor | **faktor delavnosti** | $`\cos\varphi=P/S`$, no unit |
| compensation | **kompenzacija jalove moči** | adding an element so that $`Q=0`$ |
| load | **breme** | the thing that uses the power |
| Thévenin source | **Theveninov nadomestni vir** | one voltage source and one impedance in series that behave, seen from two terminals, like the whole circuit |
| complex conjugate | **konjugirano** | flip the sign of the imaginary part: $`(a+jb)^*=a-jb`$ |

### The idea

Picture a glass of beer. The beer is $`P`$, what you wanted. The foam is $`Q`$, it also takes space in the glass. The glass must be big enough for both, that is $`S`$. The wires must carry the current for both too.

```text
            S (length)  /|
                      /  |
                    /    |  Q
                  /  φ   |
                 +-------+
                     P
```

$`S=\sqrt{P^2+Q^2}`$ and $`\cos\varphi=P/S`$. The angle $`\varphi`$ (phi) is the voltage angle minus the current angle, and it is the same as the angle of $`\underline Z`$.

**The formulas.** With phasors that carry the **amplitude**:

```math
\underline S=\tfrac12\,\underline U\,\underline I^{*}=\tfrac12\,\underline Z\,\lvert\underline I\rvert^2=\tfrac12\,\underline Y^{*}\,\lvert\underline U\rvert^2
```

The star flips the sign of the current angle. That is needed because we want the *difference* of the angles, not the sum. The last two forms follow from the first with Ohm's law. Because $`\underline Y^*=1/\underline Z^*`$, you can also write the last one as $`\tfrac12\lvert\underline U\rvert^2/\underline Z^*`$. Use the one that fits what you know: current known, use $`\underline Z`$. Voltage known, use $`\underline Y^*`$.

**When is there a ½?** This is the most expensive small mistake in the topic.

| The problem says | It is | Power |
|---|---|---|
| $`u(t)=230\cos(\omega t)`$ V, "amplituda" | amplitude | $`\tfrac12\underline U\underline I^*`$ |
| $`U_{ef}=230`$ V, "efektivna", "omrežje 230 V", 230/400 V | RMS | $`\underline U\underline I^*`$, no ½ |

Why: $`U_{ef}=U_m/\sqrt2`$ and $`I_{ef}=I_m/\sqrt2`$. The two roots multiply to 2, and that is the ½.

**Signs.** Coil: $`Q>0`$ (**induktivni značaj**). Capacitor: $`Q<0`$ (**kapacitivni značaj**). Resistor: $`Q=0`$. Only resistors use active power.

**Compensation.** A motor is a coil with a resistor, so $`Q>0`$. A capacitor in parallel has $`Q<0`$. Choose C so that they cancel. Then the wires carry only the useful current. With RMS voltage the capacitor has $`\lvert Q_C\rvert=\omega C U_{ef}^2`$, so

```math
C=\frac{Q}{\omega U_{ef}^2}
```

**The most power into a load** (**prilagoditev**, a favourite of the midterms). Replace everything except the load by a Thévenin source $`\underline U_{Th}`$ with an inner impedance $`\underline Z_{Th}=R_{Th}+jX_{Th}`$. The load gets the most active power when it is the conjugate of the inner impedance:

```math
\underline Z_b=\underline Z_{Th}^{*},\qquad P_{max}=\frac{\lvert\underline U_{Th}\rvert^2}{8R_{Th}}\ \text{(amplitude)}\quad\text{or}\quad\frac{U_{Th,ef}^2}{4R_{Th}}\ \text{(RMS)}
```

To find $`\underline Z_{Th}`$, switch the sources off (voltage source becomes a wire, current source becomes a gap) and look into the two open terminals. $`\underline U_{Th}`$ is the voltage on the open terminals with the sources on. If the question asks only for the best $`\underline Z_b`$, you don't need it.

### Do it with me, easy

**The circuit from part 1: 30 Ω and j40 Ω in series, amplitude 100 V, $`\underline I=2e^{-j53.13^\circ}`$ A. Find P, Q, S and cos φ.**

1. *Current squared.* $`\lvert\underline I\rvert^2=2^2=4`$ A².
2. *The current is known, so use* $`\underline Z`$. It is an amplitude, so there is a ½:

```math
\underline S=\tfrac12\,(30+j40)\cdot4=60+j80\ \text{VA}
```

3. *Read it.* P = 60 W, Q = 80 var, positive, so inductive. Correct for a coil.
4. *Length.* $`S=\sqrt{60^2+80^2}=100`$ VA.
5. *Power factor.* $`\cos\varphi=60/100=0.6`$.

*Check with the first form.* $`\tfrac12\cdot100\cdot2\,e^{+j53.13^\circ}=100\,e^{j53.13^\circ}`$ VA. The same arrow.

### Do it with me, exam level

**Exam [2025_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>), question 5.**

![Exam 2025_09_03, question 5](../app/img/oe/2025_09_03/5q.webp)

In English: R, L and C in parallel. Find the complex power that the source gives. R = 45 Ω, L = 0.25 H, C = 150 µF, $`u_g(t)=230\cos(200\,\text{s}^{-1}t)`$ V.

1. *Read the source.* $`\omega=200`$ rad/s. 230 stands in front of the cosine, so it is the **amplitude**. I will need the ½.
2. *Parallel, so admittances.*
   - resistor: $`1/45=0.02222`$ S
   - capacitor: $`\omega C=200\cdot150\cdot10^{-6}=0.03`$ S, so $`+j0.03`$ S
   - coil: $`1/(\omega L)=1/(200\cdot0.25)=1/50=0.02`$ S, so $`-j0.02`$ S
3. *Add.* $`\underline Y=0.02222+j(0.03-0.02)=0.02222+j0.01`$ S.
4. *Conjugate.* $`\underline Y^*=0.02222-j0.01`$ S.
5. *Voltage known, so use the* $`\underline Y^*`$ *form.* $`\tfrac12\cdot230^2=\tfrac12\cdot52900=26450`$.

```math
\underline S=26450\,(0.02222-j0.01)=(587.8-j264.5)\ \text{VA}
```

*Check.* The capacitor has the bigger admittance (0.03 against 0.02), so the circuit is capacitive and Q must be negative. It is. Official answer: the same.

### Your turn

1. [Vaja 09](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 09 - OE 2- AS.pdf>) p8. A motor is on $`u=400\sin(\omega t)`$ V. The measured RMS current is 3.68 A and it is 25° late. Find the active, reactive and apparent power.
2. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) question 3. A motor is on $`U_{ef}=230`$ V, 50 Hz, with P = 4.6 kW and cos φ = 0.8. By how many amperes does the RMS current drop if the reactive power is fully compensated? Extra: which C does it?
3. Exam [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) question 5. In series with the source there is $`\underline Z_B`$, and then C and L in parallel. Find $`\underline Z_B`$ so that the source power is $`\underline S=(230+j0)`$ VA. L = 800 µH, C = 150 µF, $`\omega=100\pi`$ s⁻¹, $`\lvert\underline U_g\rvert=23`$ V (amplitude).

<details>
<summary>Answers</summary>

1. 400 V is the amplitude, so $`U_{ef}=400/\sqrt2=282.8`$ V. S = 282.8 · 3.68 = 1041 VA. P = S cos 25° = 943 W. Q = S sin 25° = 440 var.
2. Before: S = P / cos φ = 4600 / 0.8 = 5750 VA, I = 5750 / 230 = 25 A. After: S = P = 4600 VA, I = 20 A. The current drops by **5 A**. Extra: $`Q=\sqrt{5750^2-4600^2}=3450`$ var, $`C=3450/(100\pi\cdot230^2)=208`$ µF.
3. From $`\underline S=\tfrac12\lvert\underline U_g\rvert^2/\underline Z^*`$ the whole impedance is $`\underline Z^*=23^2/(2\cdot230)=1.15\ \Omega`$, real, so $`\underline Z=1.15\ \Omega`$. The parallel part: $`\omega C=0.0471`$ S, $`1/(\omega L)=1/0.2513=3.979`$ S, $`\underline Y=j(0.0471-3.979)=-j3.932`$ S, so $`\underline Z_{LC}=1/\underline Y=+j0.254\ \Omega`$. Then $`\underline Z_B=1.15-j0.254\ \Omega`$.

   **The official solution prints −j2.54.** With the printed data that is ten times too big. Check it: put $`\underline Z_B=1.15-j0.254`$ back and $`\underline S`$ is 230 VA, put −j2.54 back and it is not. The method in the official solution is the same as here, so trust the method.

</details>

### Stuck?

- **The ½.** Ask every time: amplitude or RMS? A cosine with a number in front: amplitude.
- **Forgot the star.** Then Q gets the wrong sign. Check: coil plus, capacitor minus.
- **Adding S values as plain numbers.** Two loads with 5 VA and 5 VA don't make 10 VA unless they have the same angle. Add P with P and Q with Q.

### Done when

You can say, before you calculate, whether Q will be positive or negative, and your result agrees.

### Next

- Notes p94 (complex power) and p95 to p96 (compensation, with an example). Book p163: compensation. In the example on p95 the 220 V are RMS, so p96 writes $`Q=\omega CU^2`$ without the ½. The line above it still has the ½ for amplitudes. Don't mix the two.
- [K2 2025_06_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2025_06_09.pdf>) question 4: maximum power, answer Im = 191.5 Ω. Hint: with the current source off, the load sees R and C in parallel, $`\underline Z_{Th}=1/(1/R+j\omega C)=69.1-j191.5\ \Omega`$. Flip the sign of the imaginary part. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) question 4 is the next one, a bit harder.
- Videos: [Moč v kompleksnem](https://www.youtube.com/watch?v=j4vLXtw8NB8), [Kompenzacija jalove moči](https://www.youtube.com/watch?v=te_1A3lC4F8).

---

## B6: resonance, coupled coils, transformer

### In one sentence

Resonance is the frequency where a coil and a capacitor cancel each other, and coupled coils are two coils that feel each other's magnetic field, which is how a phone charger turns 230 V into a small voltage.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| resonance | **resonanca** | coil and capacitor cancel, the circuit looks like a resistor |
| purely resistive | **povsem ohmski značaj**, **realni značaj** | imaginary part is zero, $`\varphi=0`$ |
| magnetic flux | **magnetni pretok** | how much magnetic field goes through a coil (lesson F5) |
| winding, turn | **navitje**, **ovoj** | the whole wound wire, one loop of it; $`N`$ is the number of turns |
| coupled coils | **sklopljeni tuljavi** | part of the field of one goes through the other |
| mutual inductance | **medsebojna induktivnost**, $`M`$ | how strongly they feel each other, in henry (H) |
| coupling factor | **faktor sklopa**, $`k`$ | from 0 (nothing) to 1 (perfect) |
| dot | **pika** | a mark that shows how the coil is wound |
| support / oppose | **podpirata** / **nasprotujeta** | the two fluxes add / subtract |
| transformer | **transformator** | two windings on one iron core |
| primary / secondary | **primar** / **sekundar** | side with the source / side with the load |
| turns ratio | **prestava**, $`n=N_1/N_2`$ | how many times more turns the primary has |
| Thévenin impedance | **Theveninova nadomestna impedanca** | what you see between two terminals when the sources are off |

### The idea

**Resonance.** Think of a swing. Push it in its own rhythm and a small push gives a big movement. In a circuit the energy swings between coil and capacitor. The coil has $`+j`$, the capacitor has $`-j`$. At one frequency they are the same size and cancel.

- in series: $`\underline Z=R+j\left(\omega L-\dfrac{1}{\omega C}\right)`$
- in parallel: $`\underline Y=\dfrac1R+j\left(\omega C-\dfrac{1}{\omega L}\right)`$

In both the bracket is zero when $`\omega L=1/(\omega C)`$, so $`\omega^2=1/(LC)`$ and

```math
\omega_0=\frac{1}{\sqrt{LC}},\qquad f_0=\frac{\omega_0}{2\pi}
```

**This formula is only for the plain series or plain parallel circuit.** For any other circuit use the definition:

> resonance, $`\varphi=0`$, "ohmski značaj" and "Q = 0" all mean the same: **the imaginary part is zero**, of $`\underline Z`$ or of $`\underline Y`$, whichever is easier.

**Coupled coils.** A coil gets a voltage from its own changing current and also from the other coil's changing current:

```math
\underline U_1=j\omega L_1\underline I_1\pm j\omega M\underline I_2,\qquad \underline U_2=\pm j\omega M\underline I_1+j\omega L_2\underline I_2
```

with $`M=k\sqrt{L_1L_2}`$. Here each current enters its coil at the end where you put the plus of its voltage.

**The dot rule** for the sign:

- both currents go **into** the dotted end, or both **out of** it: **plus**
- one goes in and the other comes out: **minus**

Two coils in series: $`L=L_1+L_2\pm2M`$, plus when they support each other.

**Ideal transformer.** All flux goes through both windings. Each turn gets the same voltage, so more turns means more voltage. Power in equals power out, so more voltage means less current:

```math
\frac{U_1}{U_2}=n,\qquad \frac{I_2}{I_1}=n,\qquad \underline Z_{in}=n^2\,\underline Z_b
```

(Sizes only. Signs depend on the dots and arrows.)

### Do it with me, easy: resonance

**Exam [2025_06_16](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>), question 5.** This easy one was a whole exam question.

![Exam 2025_06_16, question 5](../app/img/oe/2025_06_16/5q.webp)

In English: R, L and C in parallel. At which frequency is the circuit in resonance? R = 20 Ω, L = 0.1 H, C = 50 µF.

1. *Parallel, so write* $`\underline Y`$ *and set the imaginary part to zero:* $`\omega C-\dfrac{1}{\omega L}=0`$.
2. *Multiply by* $`\omega L`$ and you get $`\omega^2LC=1`$.
3. *Numbers.* $`LC=0.1\cdot50\cdot10^{-6}=5\cdot10^{-6}`$.
4. $`\omega=1/\sqrt{5\cdot10^{-6}}=447.2`$ rad/s.
5. *The question asks for frequency, in Hz.* $`f=447.2/(2\pi)=71.2`$ Hz.

R and the 230 V are not needed. Exams give extra data on purpose.

### Do it with me, easy: transformer

**[Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) p5.** An ideal transformer is on 240 V RMS. On the secondary, at 12 V RMS, there is a 150 W bulb. Find the voltage ratio, the current ratio, the secondary current and the wire cross-section of the primary if the allowed current density is J = 2.55 A/mm².

1. *Voltage ratio.* $`n=240/12=20`$.
2. *Secondary current.* A bulb is a resistor, so $`I_2=P/U_2=150/12=12.5`$ A. (RMS values, no ½.)
3. *Primary current.* 20 times smaller: $`I_1=12.5/20=0.625`$ A. Check with power: 240 · 0.625 = 150 W.
4. *Current ratio.* $`I_1/I_2=1/20`$.
5. *Cross-section.* Density is current per area, so area $`=I_1/J=0.625/2.55=0.245`$ mm².

### Do it with me, exam level: make φ zero

**Exam [2025_06_27](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>), question 5.**

![Exam 2025_06_27, question 5](../app/img/oe/2025_06_27/5q.webp)

In English: f = 50 Hz. Find L so that the angle between $`u_g`$ and $`i`$ is zero. R₁ = 2 Ω, C = 200 µF, R₂ = 5 Ω.

1. *Read the picture.* R₁ and C are in parallel. That pair is in series with L and R₂.
2. *What does φ = 0 mean?* The imaginary part of the whole $`\underline Z`$ is zero.
3. *Angular frequency.* $`\omega=2\pi\cdot50=314.16`$ rad/s.
4. *The parallel pair.* $`\underline Y_1=\dfrac1{R_1}+j\omega C`$. One over this, with top and bottom multiplied by R₁:

```math
\underline Z_1=\frac{R_1}{1+j\omega CR_1}
```

5. *Number.* $`\omega CR_1=314.16\cdot200\cdot10^{-6}\cdot2=0.12566`$.
6. *Get j out of the bottom.* Multiply top and bottom by the conjugate $`1-j0.12566`$. The bottom becomes $`1+0.12566^2=1.01579`$:

```math
\underline Z_1=\frac{2(1-j0.12566)}{1.01579}=1.969-j0.2474\ \Omega
```

7. *Whole circuit.* $`\underline Z=(1.969+5)+j(\omega L-0.2474)\ \Omega`$.
8. *Imaginary part zero.* $`\omega L=0.2474\ \Omega`$.
9. $`L=0.2474/314.16=7.876\cdot10^{-4}`$ H = **788 µH** (official: 787.6 µH).

R₂ has no effect. With the formula $`1/\sqrt{LC}`$ you would get 50.7 mH, which is wrong, because this is not a plain series circuit.

### Do it with me, exam level: coupled coils

**Exam [2025_01_23](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>), question 4.**

![Exam 2025_01_23, question 4](../app/img/oe/2025_01_23/4q.webp)

In English: $`u_1=200\cos(\omega t)`$ V is on coil L₁ = 20 mH. Find $`u_2`$ at $`t_1=13`$ ms. L₂ = 17 mH, M = 9 mH, R₂ = 15 Ω, $`\omega=1000`$ rad/s.

1. *Look at the right side.* The terminals are open. Nothing is connected, so $`\underline I_2=0`$. Then R₂ has no voltage, and L₂'s own term is zero too.
2. *Left side.* $`\underline U_1=j\omega L_1\underline I_1`$, so $`\underline I_1=\dfrac{\underline U_1}{j\omega L_1}`$.
3. *Right side, size.* $`\lvert\underline U_2\rvert=\omega M\lvert\underline I_1\rvert`$. Put in $`\underline I_1`$, and $`j\omega`$ cancels:

```math
\lvert\underline U_2\rvert=\frac{M}{L_1}\lvert\underline U_1\rvert=\frac{9}{20}\cdot200=90\ \text{V}
```

4. *Time.* $`M/L_1`$ is a plain real number, so the angle stays 0 and $`u_2(t)=90\cos(\omega t)`$ V. $`\omega t_1=1000\cdot0.013=13`$ **radians**. $`\cos(13)=0.9074`$ with the calculator in RAD. So $`90\cdot0.9074=81.7`$ V.

Official answer: **81.7 V**. In degree mode you would get 87.7 V. That is the trap here.

*About the sign.* The official solution writes both equations with $`+M`$. In the drawing the dots are at opposite ends: top on L₁, bottom on L₂. In open circuit the dotted ends have the same polarity. The top of L₁ is plus, so the bottom of L₂ is plus, and the arrow $`u_2`$ goes from top to bottom. By the dot rule I get −81.7 V. I can't explain the official plus from the drawing, so **ask the assistant about it**. In the exam, write one sentence on how you used the dots.

### Do it with me, the hard one

**Exam [2026_06_12](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>), question 4.** Leave it for the second round if B6 is already a lot.

![Exam 2026_06_12, question 4](../app/img/oe/2026_06_12/4q.webp)

In English: find the Thévenin impedance between A and B. 50 Hz, R = 12 Ω, L₁ = 50 mH, L₂ = 70 mH, k = 0.8.

1. *Numbers first.* $`M=0.8\sqrt{50\cdot70}=47.33`$ mH, $`\omega=314.16`$ rad/s. So $`\omega L_1=15.71`$, $`\omega L_2=21.99`$, $`\omega M=14.87`$, all in Ω.
2. *Switch the source off.* The voltage source becomes a wire. The two coils are coupled, so you can't add them in series and parallel. Instead put your own voltage $`\underline U_2`$ on A-B, and the answer is $`\underline U_2/\underline I_2`$.
3. *Choose currents.* $`\underline I_1`$ goes through L₁ to the right and down through R. $`\underline I_2`$ comes in at A, goes through L₂ to the left and down through R. So R carries $`\underline I_1+\underline I_2`$.
4. *Dots.* Both dots are on the right ends. $`\underline I_1`$ leaves L₁ at its dot. $`\underline I_2`$ enters L₂ at its dot. One in, one out: **minus** M.
5. *Left loop (Kirchhoff).* L₁ voltage plus R voltage is zero:

```math
j\omega L_1\underline I_1-j\omega M\underline I_2+R(\underline I_1+\underline I_2)=0\ \Rightarrow\ \underline I_1(R+j\omega L_1)+\underline I_2(R-j\omega M)=0
```

6. *Right loop.* The same way:

```math
\underline I_1(R-j\omega M)+\underline I_2(R+j\omega L_2)=\underline U_2
```

7. *From the left loop:* $`\underline I_1=-\dfrac{R-j\omega M}{R+j\omega L_1}\,\underline I_2`$. Put it in the right loop and divide by $`\underline I_2`$:

```math
\underline Z_{Th}=(R+j\omega L_2)-\frac{(R-j\omega M)^2}{R+j\omega L_1}
```

8. *Top of the fraction.* $`(12-j14.87)^2=144-221.08-j356.85=-77.08-j356.85`$.
9. *Divide by* $`12+j15.71`$. Multiply top and bottom by the conjugate $`12-j15.71`$. The bottom becomes $`12^2+15.71^2=390.7`$:

```math
\frac{(-77.08-j356.85)(12-j15.71)}{390.7}=\frac{-6530-j3071}{390.7}=-16.71-j7.86
```

10. *Subtract it* (minus times minus is plus): $`\underline Z_{Th}=12+j21.99+16.71+j7.86=`$ **(28.7 + j29.9) Ω**. Official answer: the same.

### Your turn

1. R = 10 Ω, L = 50 mH and C = 20 µF are in series on a source with amplitude 20 V. At which frequency is the resonance, and what is the current amplitude there?
2. [Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) p2. A coil with $`X_{L1}=10\ \Omega`$ has current $`\underline I_1=10`$ A. It is coupled, k = 0.8, with a coil $`X_{L2}=90\ \Omega`$ that has current $`\underline I_2=(2+j5)`$ A. The fluxes support each other. Find both coil voltages.
3. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) question 1. On a core with A = 2 cm², length 0.1 m, $`\mu_r=1000`$ are two windings, N₁ = 100 and N₂ = 300. The first carries a harmonic current, amplitude 2 A, 50 Hz. The second feeds R = 1 Ω. Find the average power on R. You need $`L_2=\mu_r\mu_0AN_2^2/l`$ and $`M=\mu_r\mu_0AN_1N_2/l`$. Here A is the cross-section of the iron, $`l`$ the length of the path in it, $`\mu_r`$ says how many times better than air the iron leads the field, and $`\mu_0=4\pi\cdot10^{-7}`$ H/m.

<details>
<summary>Answers</summary>

1. $`\omega_0=1/\sqrt{0.05\cdot20\cdot10^{-6}}=1000`$ rad/s, f = 159.2 Hz. L and C cancel, so only R is left: I = 20/10 = 2 A.
2. $`\omega M=k\sqrt{X_{L1}X_{L2}}=0.8\sqrt{900}=24\ \Omega`$. Support means plus. $`\underline U_1=j10\cdot10+j24(2+j5)=j100+j48-120=(-120+j148)`$ V. $`\underline U_2=j24\cdot10+j90(2+j5)=j240+j180-450=(-450+j420)`$ V. (Remember $`j\cdot j=-1`$.)
3. M = 75.4 mH and L₂ = 226 mH, so $`\omega M=23.7\ \Omega`$ and $`\omega L_2=71.1\ \Omega`$. Right loop: $`j\omega M\underline I_1+(R+j\omega L_2)\underline I_2=0`$. Size: $`\lvert\underline I_2\rvert=\dfrac{23.7\cdot2}{\sqrt{1^2+71.1^2}}=0.667`$ A. $`P=\tfrac12\cdot1\cdot0.667^2=`$ **0.22 W**. Here the sign of M doesn't matter, because only the size of the current counts.

</details>

### Stuck?

- **Using** $`1/\sqrt{LC}`$ **everywhere.** Only for plain series or plain parallel. Otherwise Im = 0.
- **Answering with ω when they ask for f.** Divide by 2π.
- **Coupled coils combined like normal impedances.** Never. Write loop equations.
- **Dots ignored.** Draw both current arrows first, then ask: in or out of the dot?

### Done when

You solve 2025_06_27 question 5 without looking, and you can say for any picture with two dots if M has plus or minus.

### Next

- Resonance: book p174 (series) and p175 (parallel, from the middle of the page). The handwritten notes stop before resonance.
- Coupled coils: notes p61 (dots) and p62 (k), then p91 to p92, a full example with numbers. Mind one slip: the drawing on p91 labels the capacitor $`j\omega C`$, the calculation on p92 correctly uses $`1/(j\omega C)`$.
- Transformer: book p167, the numbered list.
- [K2 2024_06_06](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2024_06_06.pdf>) question 3: coupled coils and maximum power together. Hard, solution on p3.
- Videos: [Impedanca vezja s sklopljenima tuljavama](https://www.youtube.com/watch?v=L-iqjEhOrH8), [Idealni transformator](https://www.youtube.com/watch?v=7mJmHd7zzsY).

---

## B7: three-phase

### In one sentence

The grid sends three equal voltages that are shifted by a third of a turn, and most exam questions about it are three small one-phase problems added together.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| three-phase system | **trifazni sistem** | three sources, same size, 120° apart |
| symmetrical | **simetrični** | the three voltages are equal in size and evenly shifted |
| phase (line to neutral) voltage | **fazna napetost**, $`U_f`$ | from one phase wire to the neutral: 230 V |
| line-to-line voltage | **medfazna napetost**, $`U_{mf}`$ | between two phase wires: 400 V |
| phase wire | **fazni vodnik** | wires 1, 2, 3 or A, B, C |
| neutral wire | **povratni vodnik**, **ničelni vodnik** | the common return wire, 0 or N |
| star | **vezava zvezda** (Y) | each load from a phase wire to one common point |
| star point | **zvezdišče** | that common point |
| delta | **vezava trikot** (Δ) | each load between two phase wires |
| positive sequence | **pozitivno fazno zaporedje** | the peaks come in the order 1, 2, 3 |

### The idea

Three sources, like three people pedalling one bike with the pedals at 120°. Together they push evenly.

```text
        U1  (90°)                  star                  delta
         |                     1 ---[Z1]---+          1 --+---[Z12]---+-- 2
         |                     2 ---[Z2]---+ star        |           |
        / \                    3 ---[Z3]---+ point      [Z31]      [Z23]
      /     \                  0 ----------+             |           |
  U3 (-150°) U2 (-30°)           (neutral)               +---- 3 ----+
```

With the first arrow pointing up, as in the book and the exam solutions:

```math
\underline U_1=U_f\,e^{j90^\circ},\quad \underline U_2=U_f\,e^{-j30^\circ},\quad \underline U_3=U_f\,e^{-j150^\circ}
```

The three arrows add up to zero.

**230 and 400.** The voltage between two phase wires is the difference of two arrows. It comes out $`\sqrt3`$ times longer: $`U_{mf}=\sqrt3\,U_f`$, and $`\sqrt3\cdot230\approx400`$. "230/400 V" gives you both. "3 × 400 V" gives the line-to-line voltage, so the phase voltage is $`400/\sqrt3\approx230`$ V.

**These are RMS values, so there is no ½:** $`\underline S=\underline U\,\underline I^*`$.

**Which voltage is on my load?**

| Connection | Voltage on each load | What to do |
|---|---|---|
| star **with** neutral | 230 V | three separate problems, add the powers |
| star **without** neutral, three **equal** loads | 230 V | the same, the star point stays at 0 |
| star **without** neutral, **different** loads | none of the two! | first find the star point voltage $`\underline V_0`$ |
| delta | 400 V | three separate problems, add the powers |

For one load with voltage U (RMS) and impedance $`\underline Z`$:

```math
\underline S=\frac{U^2}{\underline Z^{*}},\qquad P=U^2\,\frac{R}{\lvert\underline Z\rvert^2}
```

where R is the real part of $`\underline Z`$. (Multiply top and bottom of $`\underline S`$ by $`\underline Z`$: the bottom becomes $`\lvert\underline Z\rvert^2`$, the top $`U^2\underline Z`$, and its real part is $`U^2R`$.) A pure coil or capacitor has R = 0, so P = 0.

**Star without neutral.** The star point floats. Kirchhoff's current law in the star point says the three currents add to zero: $`\underline Y_1(\underline U_1-\underline V_0)+\underline Y_2(\underline U_2-\underline V_0)+\underline Y_3(\underline U_3-\underline V_0)=0`$. Solve for $`\underline V_0`$:

```math
\underline V_0=\frac{\underline Y_1\underline U_1+\underline Y_2\underline U_2+\underline Y_3\underline U_3}{\underline Y_1+\underline Y_2+\underline Y_3}
```

and the voltage on load 1 is $`\underline U_1-\underline V_0`$, and so on.

### Do it with me, easy

**Three heaters of 46 Ω are in star on 230/400 V. Find the current and the total power.**

1. *Star, equal loads.* Each heater has 230 V.
2. $`I=230/46=5`$ A.
3. *One heater.* $`P=230\cdot5=1150`$ W. RMS values, no ½.
4. *Three.* $`3\cdot1150=3450`$ W.
5. *Neutral wire.* Three equal currents, 120° apart, add up to zero. The neutral carries nothing, so it could be missing.

### Do it with me, exam level

**Exam [2026_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>), question 4.**

![Exam 2026_09_03, question 4](../app/img/oe/2026_09_03/4q.webp)

In English: loads $`\underline Z_1=100\ \Omega`$, $`\underline Z_2=(30+j20)\ \Omega`$, $`\underline Z_3=-j500\ \Omega`$ are in star **with** neutral on a symmetrical 230/400 V system. Find the active power.

1. *Star with neutral.* Each load has 230 V, whatever the others do. $`230^2=52900`$.
2. *Load 1.* Pure resistor: $`P_1=52900/100=529`$ W.
3. *Load 2.* $`\lvert\underline Z_2\rvert^2=30^2+20^2=1300`$. So $`P_2=52900\cdot30/1300=1221`$ W.
4. *Load 3.* No real part, it is a capacitor. $`P_3=0`$.
5. *Sum.* $`529+1221+0=`$ **1750 W**. Official answer: the same.

The angles of the three voltages were not needed. For power in star with neutral or in delta you never need them.

### Do it with me, one step harder: no neutral

**[K2 2025_06_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2025_06_09.pdf>), question 5.** R, L and C, each 23 Ω in size, are in star on phases 1, 2 and 3, 230/400 V, positive sequence. An ideal voltmeter is between the star point and the neutral 0. What does it show?

1. *An ideal voltmeter carries no current.* So this is a star without neutral, and the voltmeter shows $`\lvert\underline V_0\rvert`$.
2. *Admittances.* $`\underline Y_1=\dfrac1{23}`$, $`\underline Y_2=\dfrac1{j23}=-\dfrac{j}{23}`$, $`\underline Y_3=\dfrac{1}{-j23}=+\dfrac{j}{23}`$.
3. *Bottom of the formula.* $`-j`$ and $`+j`$ cancel, so the sum is $`1/23`$.
4. *So the 23 cancels everywhere:*

```math
\underline V_0=\underline U_1-j\,\underline U_2+j\,\underline U_3=\underline U_1-j(\underline U_2-\underline U_3)
```

5. *Voltages.* $`\underline U_1=j230`$. $`\underline U_2=230(\cos30^\circ-j\sin30^\circ)=199.2-j115`$. $`\underline U_3=-199.2-j115`$.
6. $`\underline U_2-\underline U_3=398.4`$ V. (A line-to-line voltage, as it should be.)
7. $`\underline V_0=j230-j398.4=-j168.4`$ V. The voltmeter shows **168.4 V**. Official answer: the same.

### Your turn

1. Three heaters of 80 Ω are in **delta** on 230/400 V. Find the current in one heater and the total power.
2. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) question 5. Star with neutral (N), 230/400 V. In phases A and B there is a coil $`X_L=50\ \Omega`$ in series with R = 50 Ω. In phase C there is only the coil. Find the active power.
3. [K2 2024_06_06](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2024_06_06.pdf>) question 4. Phase A goes through a capacitor −j23 Ω and phase B through a resistor 23 Ω to a common point. An ideal voltmeter is between phase C and that point. The neutral is not connected. What does it show? Use $`\underline U_A=230e^{j90^\circ}`$, $`\underline U_B=230e^{-j30^\circ}`$, $`\underline U_C=230e^{-j150^\circ}`$ V.

<details>
<summary>Answers</summary>

1. Delta: 400 V on each. I = 400/80 = 5 A, P = 3 · 400 · 5 = 6000 W.
2. Phases A and B: $`\lvert\underline Z\rvert^2=50^2+50^2=5000`$, P = 52900 · 50/5000 = 529 W each. Phase C: only a coil, 0 W. Total **1058 W**.
3. The voltmeter carries no current, so C and R are in series between A and B. $`\underline I=\dfrac{\underline U_A-\underline U_B}{23-j23}`$ with $`\underline U_A-\underline U_B=-199.2+j345`$, so (top and bottom times $`23+j23`$, bottom $`23^2+23^2=1058`$) $`\underline I=(-11.83+j3.17)`$ A. Common point: $`\underline V=\underline U_B+23\,\underline I=(-72.9-j42.1)`$ V. Minus $`\underline U_C=(-199.2-j115)`$: $`(126.3+j72.9)`$ V, length **145.8 V**.

</details>

### Stuck?

- **400 V used in star, or 230 V in delta.** Draw the load and follow the two ends: to which wires do they go?
- **½ in the power.** Not here, 230 and 400 are RMS.
- **"Brez povratnega vodnika" not seen.** With different loads these three words change everything.
- $`P=U^2/\lvert\underline Z\rvert`$. That is S. For P multiply by $`R/\lvert\underline Z\rvert`$.

### Done when

You can do the exam question 2026_09_03 no. 4 in under 5 minutes, and you can say what would change without the neutral wire.

### Next

- Book p181 to p185 (§20): RMS phasors, the arrows, star, delta. The handwritten notes have no three-phase chapter.
- [Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) p6 and p7: the same impedances in star with neutral (1058 W) and in delta (3200 W). p10: a capacitor and two resistors without neutral (about 3.2 kW). These answers are mine, the slides have none.
- Exam [2024_01_25](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2024_01_25.pdf>) question 5 and [K2 2023_06_07](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2023_06_07.pdf>) question 5: delta, with currents and angles. Three things you need there. (1) $`\underline U_1`$ has angle 0°, so in the positive sequence $`\underline U_2`$ is at −120° and $`\underline U_3`$ at +120°. (2) The 2024 exam has the **negative** sequence (**negativno fazno zaporedje**): these two angles swap. (3) The load between wires 1 and 2 has $`\underline U_{12}=\underline U_1-\underline U_2`$, and the current in a phase wire is the difference of two load currents, for example $`\underline I_2=\underline I_{23}-\underline I_{12}`$.
- Videos: [Kazalci v trifaznih sistemih](https://www.youtube.com/watch?v=bFgFRkPFm8U), [Delovna moč v trifaznem sistemu (Y)](https://www.youtube.com/watch?v=1g0Rarn8p_c), [Neuravnoteženo breme v vezavi zvezda](https://www.youtube.com/watch?v=10VBUt9Cjio).

---

## B8 part 1: switch and capacitor

### In one sentence

When a switch opens or closes, a capacitor needs some time to get to its new voltage, and one formula describes the whole way there.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| transient | **prehodni pojav** | the time between the old calm state and the new calm state |
| switch | **stikalo** | the part that opens or closes the path |
| close, switch on | **skleniti**, **vklopiti** | current can flow |
| open, switch off | **razkleniti**, **izklopiti**, **odklopiti** | current can't flow |
| steady state | **stacionarno stanje** | nothing changes any more |
| initial condition | **začetni pogoj** | the value at the start |
| time constant | **časovna konstanta**, $`\tau`$ | how slow it is, in seconds |
| just before / just after | $`t=0^-`$ / $`t=0^+`$ | one moment before / after the switch moves |
| to charge / discharge | **napolniti** / **izprazniti** | fill the capacitor / empty it |
| breakdown | **preboj** | the insulator gives up, a spark goes through |

### The idea

A capacitor is a bucket of charge. Its voltage is the water level. You can't change the level in zero time, because that would need infinite current.

> **The capacitor voltage** $`u_C`$ **never jumps. Just after the switch it is the same as just before.**

Everything else may jump: the capacitor current, the resistor voltages, the source current.

Think of hot coffee. It cools fast at first, then slower and slower, towards room temperature. $`u_C`$ does the same. It starts at one value and creeps towards another. **The same formula works for every question:**

```math
\boxed{\;x(t)=x_{end}+(x_{start}-x_{end})\,e^{-t/\tau}\;}
```

- $`x`$ is the quantity (here $`u_C`$, in part 2 $`i_L`$)
- $`x_{start}`$ is its value just after the switch moves
- $`x_{end}`$ is its value a long time later
- $`\tau`$ (tau) is the time constant
- $`e\approx2.718`$, and $`e^{-t/\tau}`$ is the part of the distance that is *still left*

Lesson F3 writes $`x_0`$ and $`x_\infty`$ for $`x_{start}`$ and $`x_{end}`$, and the official solution of 2026_06_29 writes $`I_0`$ and $`I_\infty`$. It is the same.

Test it: at $`t=0`$, $`e^0=1`$ and you get $`x_{start}`$. For very large $`t`$, $`e^{-t/\tau}\to0`$ and you get $`x_{end}`$. Good.

| After | 1τ | 2τ | 3τ | 4τ | 5τ |
|---|---|---|---|---|---|
| still left | 36.8% | 13.5% | 5.0% | 1.8% | 0.7% |
| done | 63.2% | 86.5% | 95.0% | 98.2% | 99.3% |

So after 5τ we say it is finished. That is what "dalj časa" in the problem text means.

**Where does it come from?** One line of proof. For a source $`U`$, a resistor and a capacitor in series, Kirchhoff says $`RC\,u_C'+u_C=U`$ ($`u_C'`$ is the derivative). Put in $`u_C=U+Ae^{-t/RC}`$: the derivative is $`-\frac{A}{RC}e^{-t/RC}`$, times RC gives $`-Ae^{-t/RC}`$, plus $`u_C`$ leaves $`U`$. It fits for any A, and the start value fixes it: at $`t=0`$ we have $`x_{start}=U+A`$, so $`A=x_{start}-U=x_{start}-x_{end}`$. The official solutions do this with the differential equation. The formula above is the same thing, and the official solution of 2026_06_29 question 5 uses it directly.

**How to find τ.** For a capacitor:

```math
\tau=R\,C
```

R is **the resistance the capacitor sees**: put the switch in the new position, replace voltage sources by wires (current sources by gaps), stand at the two ends of the capacitor and look into the rest. Ohm times farad gives second.

**The recipe**

| Step | Do this | For a capacitor |
|---|---|---|
| 1. Before | old switch position, calm state | C is a **gap** (no current). Find $`u_C(0^-)`$ |
| 2. Just after | copy it | $`u_C(0^+)=u_C(0^-)=x_{start}`$ |
| 3. Long after | new switch position, calm state | C is a gap again. Find $`x_{end}`$ |
| 4. τ | new position, sources off | $`\tau=RC`$ |
| 5. Write | the formula | $`u_C(t)`$ |
| 6. Answer | get what they ask from $`u_C`$ | Ohm, Kirchhoff, $`\tfrac12Cu^2`$ |

Why is C a gap in the calm state? $`i=C\,u_C'`$, and if nothing changes, $`u_C'=0`$, so $`i=0`$.

**"After what time...?"** Then you know $`x(t)`$ and want $`t`$. Turn the formula around:

```math
t=\tau\,\ln\frac{x_{start}-x_{end}}{x(t)-x_{end}}
```

ln is the natural logarithm, the opposite of $`e^x`$. On the calculator it is the key **ln**, not log.

### Do it with me, easy

**An empty capacitor C = 50 µF is connected through R = 10 Ω to a 10 V source at t = 0. Find the voltage** $`u_C(t)`$ **and the current** $`i(t)`$. (The numbers are from [Vaja 08](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 08 - OE 2- AS.pdf>) p5. Its drawing is missing, so I took the plain series circuit.)

1. *Before.* Empty: $`u_C(0^-)=0`$.
2. *Just after.* It can't jump: $`x_{start}=0`$.
3. *Long after.* C is a gap, no current, so R has no voltage and the capacitor has all 10 V: $`x_{end}=10`$ V.
4. *Time constant.* Source becomes a wire, the capacitor sees 10 Ω. $`\tau=10\cdot50\cdot10^{-6}=5\cdot10^{-4}`$ s = 0.5 ms.
5. *Formula.* $`u_C(t)=10+(0-10)e^{-t/\tau}=10\,(1-e^{-t/0.5\,\text{ms}})`$ V.
6. *Current.* The resistor has what is left: $`i=\dfrac{10-u_C}{10}=1\cdot e^{-t/0.5\,\text{ms}}`$ A.

```text
 u_C                          i
10 V |        ______      1 A |\
     |     _--                | \
     |   /                    |  \_
     |  /                     |    --__
   0 |_/__________ t        0 |________-----_ t
      no jump                   jump: 0 to 1 A, then dies out
```

**Look at the jump.** Just before, $`i=0`$. Just after, $`i=1`$ A. The current of a capacitor may jump, its voltage may not. At the first moment an empty capacitor acts like a wire.

### Do it with me, exam level

**Exam [2025_01_23](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>), question 5.**

![Exam 2025_01_23, question 5](../app/img/oe/2025_01_23/5q.webp)

In English: the switch opens at t = 0. Find the current $`i_2`$ through R₂ at 4 ms. $`U_g=12`$ V, R₁ = 2 Ω, R₂ = 4 Ω, C = 2 mF.

1. *Before (switch closed, calm).* C is a gap. The current goes through R₁ and R₂ in series: $`i=12/(2+4)=2`$ A. C is in parallel with R₂, so $`u_C(0^-)=R_2i=4\cdot2=8`$ V.
2. *Just after.* No jump: $`x_{start}=8`$ V.
3. *Long after (switch open).* The source is cut off. Only C and R₂ are left in a loop. C empties through R₂: $`x_{end}=0`$.
4. *Time constant.* C sees only R₂. R₁ hangs in the air. $`\tau=4\cdot2\cdot10^{-3}=8`$ ms.
5. *Formula.* $`u_C(t)=0+(8-0)e^{-t/8\,\text{ms}}=8e^{-t/8\,\text{ms}}`$ V.
6. *The question.* R₂ has the capacitor's voltage: $`i_2=u_C/R_2=2e^{-t/8\,\text{ms}}`$ A.

```math
i_2(4\,\text{ms})=2\,e^{-4/8}=2\,e^{-0.5}=2\cdot0.6065=1.21\ \text{A}
```

Official answer: **1.21 A**.

*Who jumped here?*

| | just before | just after | jump? |
|---|---|---|---|
| $`u_C`$ | 8 V | 8 V | never |
| $`i_2=u_C/R_2`$ | 2 A | 2 A | no, it hangs on $`u_C`$ |
| $`i`$ through the source | 2 A | 0 | yes |
| $`i_C`$ | 0 | −2 A | yes, the minus means it now flows out of the capacitor |

### Do it with me, exam level: after what time?

**Exam [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>), question 4.** Question 5 of [K2 2024_06_06](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2024_06_06.pdf>) was the same one. They repeat.

![Exam 2026_02_09, question 4](../app/img/oe/2026_02_09/4q.webp)

In English: the plates of a 2 µF capacitor are 0.1 mm apart. The insulator breaks at 2 MV/m. The capacitor is empty and the switch closes at t = 0. When does it break through?

1. *At which voltage does it break?* Field times distance: $`2\cdot10^6\cdot0.1\cdot10^{-3}=200`$ V.
2. *Start.* Empty: $`x_{start}=0`$.
3. *Long after.* C is a gap. The source 1000 V drives a current through 300 Ω and 100 Ω in series, and C is in parallel with the 100 Ω. Voltage divider (lesson F2): $`x_{end}=1000\cdot\dfrac{100}{300+100}=250`$ V.
4. *Time constant.* Source becomes a wire. From the capacitor you now see 300 Ω and 100 Ω **in parallel**: $`\dfrac{300\cdot100}{400}=75\ \Omega`$. $`\tau=75\cdot2\cdot10^{-6}=150`$ µs.
5. *Formula.* $`u_C(t)=250\,(1-e^{-t/150\,\text{µs}})`$ V.
6. *When is it 200 V?*

```math
200=250(1-e^{-t/\tau})\Rightarrow e^{-t/\tau}=1-\tfrac{200}{250}=0.2\Rightarrow t=\tau\ln\tfrac{1}{0.2}=150\cdot\ln5=150\cdot1.609=241\ \text{µs}
```

Official answer: **0.241 ms**. The turned-around formula gives the same: $`150\ln\dfrac{0-250}{200-250}=150\ln5`$.

### Your turn

1. [Vaja 08](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 08 - OE 2- AS.pdf>) p6. A cable with C = 150 nF between core and shield is at 60 kV. At t = 0 it is disconnected. The insulation has a resistance of 10⁸ Ω. When does the voltage drop under the safe 50 V?
2. Exam [2025_06_16](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) question 4. A capacitor of 1000 µF was charged for a long time from $`U_g=12`$ V through R₁ = 12 Ω. Then the switch moves it to R₂ = 1 kΩ. How much heat does R₂ give off in the whole transient?
3. Exam [2025_06_27](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) question 4. A cable with C = 150 nF and insulation resistance R = 3.9 GΩ is disconnected at 20 kV. After what time is the voltage 1% of that?

<details>
<summary>Answers</summary>

1. It discharges through its own insulation. $`\tau=10^8\cdot150\cdot10^{-9}=15`$ s, $`x_{end}=0`$. $`t=15\ln(60000/50)=15\cdot7.09=106`$ s. Almost two minutes. This is why you don't touch a cable right after it is switched off.
2. All energy from the capacitor becomes heat in R₂: $`\tfrac12CU^2=\tfrac12\cdot10^{-3}\cdot12^2=0.072`$ J = **72 mJ**. No τ, no R₁, no R₂ needed.
3. $`\tau=3.9\cdot10^9\cdot150\cdot10^{-9}=585`$ s. $`t=585\ln100=585\cdot4.605=`$ **2694 s**, about 45 minutes. 20 kV is not needed.

</details>

### Stuck?

- **Wrong R in τ.** Always the *new* switch position, and always seen from the capacitor. In 2026_02_09 it is 75 Ω, not 300 Ω and not 400 Ω.
- **Formula used for the wrong quantity first.** Start with $`u_C`$, because it is the only one you know just after the switch. Then get the rest.
- **Units.** mF is 10⁻³, µF is 10⁻⁶, nF is 10⁻⁹. In $`t/\tau`$ both must have the same unit.
- **End value set to the source voltage by habit.** Look for a second resistor next to C. Then it is a divider.

### Done when

You can draw the before, just after and long after pictures for 2026_02_09 question 4 from memory and get 241 µs.

### Next

- Notes p78 to p80: the same circuit with the differential equation. Book p142 to p143: capacitor with two resistors, like the exam question above.
- Videos: [Vklop-izklop RC vezja](https://www.youtube.com/watch?v=R6U0sLVDgVY), [Prehodni pojav po odklopu koaksialnega kabla](https://www.youtube.com/watch?v=JCdPpECr38w) (your turn 1 and 3 are of this kind).
- Play with it: build the circuit in [Falstad](https://www.falstad.com/circuit/) and watch the curve.

---

## B8 part 2: switch and coil

### In one sentence

It is the same formula as for the capacitor, only now the coil's **current** can't jump, and $`\tau=L/R`$.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| coil | **tuljava** | a wound wire, it fights changes of current |
| inductance | **induktivnost**, $`L`$ | in henry (H) |
| current through the coil | **tok skozi tuljavo**, $`i_L`$ | the thing that can't jump |
| energy of the magnetic field | **energija magnetnega polja** | $`W_m=\tfrac12Li^2`$ |
| to switch off a source | **deaktivirati vir** | the voltage source becomes 0 V, a wire |
| short circuit | **kratek stik** | a plain wire with no resistance |

### The idea

A coil is like a heavy water wheel. The current is its speed. You can't stop a heavy wheel in zero time, that would need infinite force (infinite voltage).

> **The coil current** $`i_L`$ **never jumps. Just after the switch it is the same as just before.**

Everything about the coil is the mirror picture of the capacitor:

| | Capacitor | Coil |
|---|---|---|
| can't jump | voltage $`u_C`$ | current $`i_L`$ |
| may jump | current $`i_C`$ | voltage $`u_L`$ |
| in the calm state it is | a gap, $`i_C=0`$ | a wire, $`u_L=0`$ |
| empty, at the first moment it acts like | a wire | a gap |
| time constant | $`\tau=RC`$ | $`\tau=L/R`$ |
| energy | $`\tfrac12Cu_C^2`$ | $`\tfrac12Li_L^2`$ |

Why is a coil a wire in the calm state? $`u_L=L\,i_L'`$, and if nothing changes, $`u_L=0`$.

**R is found the same way:** new switch position, sources off, look from the two ends of the coil. But now a bigger R makes it *faster*, because you divide by it.

> **Careful with the handwritten notes.** On p81 and p82 the time constant of the coil is written upside down, as $`R/L`$. Check with units: henry over ohm gives seconds, ohm over henry doesn't. The exams use $`\tau=L/R`$.

### Do it with me, easy

**A coil L = 30 mH and a resistor R = 6 Ω in series are connected to 12 V at t = 0. Find the current** $`i(t)`$ **and the coil voltage** $`u_L(t)`$.

1. *Before.* No current: $`i(0^-)=0`$. *Just after:* $`x_{start}=0`$.
2. *Long after.* The coil is a wire: $`x_{end}=12/6=2`$ A.
3. *Time constant.* $`\tau=L/R=0.030/6=0.005`$ s = 5 ms.
4. *Formula.* $`i(t)=2+(0-2)e^{-t/5\,\text{ms}}=2\,(1-e^{-t/5\,\text{ms}})`$ A. After 5 ms: 2 · 0.632 = 1.26 A.
5. *Coil voltage.* What the resistor leaves: $`u_L=12-6i=12\,e^{-t/5\,\text{ms}}`$ V.

**Look at the jump.** The current starts softly from 0. The coil voltage jumps from 0 to 12 V and then dies out. Exactly the other way round than with the capacitor.

### Do it with me, exam level

**Exam [2026_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>), question 5.**

![Exam 2026_09_03, question 5](../app/img/oe/2026_09_03/5q.webp)

In English: $`U_g=30`$ V, R₁ = 100 Ω, R₂ = 50 Ω, L = 6 mH. The switch opens at t = 0. Find the source current $`i(t)`$ after that.

1. *Which current?* The source, R₁ and the coil are in one line, so the source current **is** the coil current. It can't jump.
2. *Before (switch closed).* The closed switch is a wire across R₂. All current takes the wire, R₂ gets nothing. The coil is a wire too. So $`i(0^-)=30/100=0.3`$ A.
3. *Just after.* $`x_{start}=0.3`$ A.
4. *Long after (switch open).* Now the current must go through R₂. $`x_{end}=30/(100+50)=0.2`$ A.
5. *Time constant.* Source becomes a wire. From the coil you see R₁ and R₂ in series, 150 Ω. $`\tau=6\cdot10^{-3}/150=4\cdot10^{-5}`$ s = 40 µs.
6. *Formula.*

```math
i(t)=0.2+(0.3-0.2)e^{-t/40\,\text{µs}}=\left(0.2+0.1\,e^{-t/40\,\text{µs}}\right)\ \text{A}
```

Official answer: **the same**.

*Who jumped here?* The current stays at 0.3 A. R₂ had 0 V and now suddenly carries 0.3 A, so it jumps to 50 · 0.3 = 15 V. Kirchhoff: $`u_L=30-100\cdot0.3-15=-15`$ V. So the coil voltage jumps from 0 to −15 V. The minus means the coil now *pushes* to keep the current going.

**What if there is no path left?** Opening a switch in a line with only a coil would force the current to zero at once. The coil answers with a huge voltage, and you see a spark at the switch.

### Do it with me, exam level: energy

**Exam [2026_06_12](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>), question 5.**

![Exam 2026_06_12, question 5](../app/img/oe/2026_06_12/5q.webp)

In English: a coil L = 6 mH with resistance R = 3 mΩ has been on U = 1 mV for a long time. At t = 0 the source goes to 0 V. After what time is the magnetic energy 25% of what it was?

1. *Start.* Coil is a wire: $`x_{start}=U/R=1\,\text{mV}/3\,\text{m}\Omega=0.333`$ A. *End:* no source, $`x_{end}=0`$.
2. *Time constant.* $`\tau=L/R=6\,\text{mH}/3\,\text{m}\Omega=2`$ s.
3. *Current.* $`i(t)=0.333\,e^{-t/2\,\text{s}}`$ A.
4. *From energy to current.* $`W=\tfrac12Li^2`$ has $`i`$ **squared**. Energy at 25% means $`i^2`$ at 0.25, so $`i`$ at $`\sqrt{0.25}=0.5`$ of the start.
5. *When is the current at half?* $`e^{-t/\tau}=0.5`$, so $`t=\tau\ln2=2\cdot0.693=`$ **1.39 s**. Official answer: the same.

Remember: energy falls with $`e^{-2t/\tau}`$, twice as fast as the current.

### Your turn

1. A coil L = 20 mH with R = 4 Ω in series has carried 3 A for a long time. At t = 0 the source becomes 0 V. Find $`i`$ after 10 ms.
2. Exam [2026_06_29](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) question 5. The same kind of circuit as the worked example: $`U_g=15`$ V, R₁ = 1 kΩ, R₂ = 5 kΩ with the switch across it, L = 780 mH. The switch opens at t = 0. Find $`i_L`$ at 0.3 ms.
3. [Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) p13 (this slide has its drawing). U = 10 V with R in series, a second R in parallel to that, and a branch with the switch, the coil L = 150 mH and a third R. Each R = 7 Ω. The switch closes at t = 0. (a) When does the coil current reach half of its end value? (b) How much charge flows through the coil up to $`t=\tau`$?

<details>
<summary>Answers</summary>

1. $`\tau=0.020/4=5`$ ms. 10 ms is 2τ. $`i=3e^{-2}=3\cdot0.135=0.41`$ A.
2. Before: R₂ is bridged, 15 V/1 kΩ = 15 mA. After: 15 V/6 kΩ = 2.5 mA. $`\tau=0.78/6000=130`$ µs. $`i_L=2.5+12.5\,e^{-300/130}=2.5+12.5\cdot0.0995=`$ **3.74 mA**, as in the official solution.
3. From the coil, source off: the first two R are in parallel, 3.5 Ω, plus the third, 10.5 Ω. $`\tau=0.15/10.5=14.3`$ ms. End value: without the coil branch the divider gives 5 V, so $`x_{end}=5/10.5=0.476`$ A. (a) Half: $`t=\tau\ln2=9.9`$ ms. (b) Charge is the area under the current. The integral of $`e^{-t/\tau}`$ from 0 to $`\tau`$ is $`\tau(1-e^{-1})`$:

```math
q=\int_0^{\tau}x_{end}(1-e^{-t/\tau})\,dt=x_{end}\,(\tau-\tau(1-e^{-1}))=x_{end}\,\tau\,e^{-1}=2.5\ \text{mC}
```

   These results are mine, the slides have no solutions.

</details>

### Stuck?

- **τ = R/L or L·R.** Check the unit: H/Ω = s.
- **The closed switch not seen as a wire.** A resistor with a closed switch across it is dead. Cross it out in the "before" picture.
- **Coil and capacitor swapped in the calm state.** Coil is a wire, capacitor is a gap.
- **Energy and current mixed.** A quarter of the energy is half of the current.

### Done when

On empty paper you solve 2026_09_03 question 5 and 2026_06_29 question 5, one after the other, and both match.

### Next

- Notes p81 to p83 (with the warning about $`\tau`$). p83 to p85 is the circuit with R, L **and** C. None of the 8 exams from 2025 and 2026 asked that, so leave it for the end.
- [K2 2025_06_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2025_06_09.pdf>) question 3: coil and energy up to 3τ, answer 25.14 mJ. Hint: before the switch opens the coil is a wire, so R₂ gets nothing and $`I=U_g/R_1=1.2`$ A. After that only R₂ is left, and it gets $`\tfrac12LI^2\,(1-e^{-6})`$, because energy falls with $`e^{-2t/\tau}`$ and $`t=3\tau`$.
- Then all seven transient questions from the table at the top in one sitting. Aim for 10 minutes each.
- Video: [Vklop-izklop RL vezja](https://www.youtube.com/watch?v=T2oml7QtKJY).

---

## One page to remember

| Topic | The line that solves it |
|---|---|
| AC | cosine → phasor, R, $`j\omega L`$, $`1/(j\omega C)`$, then Ohm |
| Series / parallel | add $`\underline Z`$ / add $`\underline Y`$ |
| Power | $`\underline S=\tfrac12\underline U\underline I^*`$ with amplitudes, $`\underline U\underline I^*`$ with RMS |
| Resonance, φ = 0 | imaginary part = 0 |
| Coupled coils | loop equations, sign of $`j\omega M`$ from the dots |
| Most power | $`\underline Z_b=\underline Z_{Th}^*`$ |
| Three-phase | star (with neutral, or equal loads) 230 V, delta 400 V, three small problems, no ½ |
| Transient | before, just after, long after, τ, formula |
| Can't jump | $`u_C`$ and $`i_L`$ |
