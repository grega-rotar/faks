# Meritve: lessons from zero

One lesson for every stage of the [study guide](STUDY.md). The guide tells you **which problems to do and when**. This file explains **what is going on**, for someone who knows nothing yet.

**How to use it:** read the lesson with a pen and a calculator, do the two worked examples on paper yourself, do *Your turn*, then open the same stage in the guide and do its *Learn* and *Test* problems.

**Where things are:** "L04 p26" is lecture 04, PDF page 26, in [`originals/Meritve/1 Predavanja`](<../originals/Meritve/1 Predavanja>). "Problem 16" is in the [Zbirka](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>), always on PDF page = number + 1.

| Lesson | You learn to |
|---|---|
| [0](#stage-0-maths-and-circuits) | calculate with %, ppm, mV, roots, derivatives and simple circuits |
| [1](#stage-1-one-instrument-type-b) | say how much you can trust one reading |
| [2](#stage-2-repeated-readings-type-a--b) | say how much you can trust the mean of many readings |
| [3](#stage-3-indirect-measurement) | do the same for a result you calculate from a formula |
| [4](#stage-4-connecting-instruments) | find the error you make by connecting the instrument |
| [5](#stage-5-calibration-and-testing) | use a calibration certificate, test an energy meter |
| [6](#stage-6-noise-averaging-enod) | find how many digits are really useful |
| [7](#stage-7-measurement-methods) | measure better than your meter can |
| [8](#stage-8-static-properties) | find sensitivity and nonlinearity |
| [9](#stage-9-bridges) | measure very small changes of resistance |
| [10](#stage-10-dynamics-1st-order) | find how long to wait and how fast is too fast |
| [11](#stage-11-operating-conditions) | deal with an instrument outside its normal conditions |
| [12](#stage-12-ac-signals) | say what a meter shows for a signal that changes |
| [13](#stage-13-si-theory-and-lecture-only-calculations) | handle units, theory and calculations that are only in the lectures |

Numbers use a decimal comma, like the exam: 1,5 is one and a half.

---

## Stage 0: maths and circuits

[Test for this stage](STUDY.md#stage-0-maths-and-circuits)

**In one sentence.** Almost every exam problem is a small circuit plus some percent and a square root, so these tools come first.

This lesson is longer than the others. Do parts A to D, F to H and J first (about an hour and a half). You need part E (derivatives) only from stage 3, and from part I the log₁₀ line in stage 6, the rest in stage 10.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| voltage U | **napetost** | the "push", in volts (V) |
| current I | **tok** | how much charge flows per second, in amperes (A) |
| resistance R | **upornost** | how hard it is for current to flow, in ohms (Ω) |
| power P | **moč** | energy per second, in watts (W) |
| resistor | **upor** | the part that has resistance |
| source | **vir** | the part that gives voltage |
| load | **breme** | the part that uses the power |
| voltage divider | **delilnik napetosti** | resistors in a row that share a voltage |
| derivative | **odvod** | how fast a result changes when one input changes |

**The idea.**

**A. Fractions, percent, ppm**

A fraction is a division: $`\frac{3}{8}=3:8=0{,}375`$.

- Multiply: top times top, bottom times bottom. $`\frac23\cdot\frac45=\frac{8}{15}`$
- Divide: turn the second one over and multiply. $`\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56`$
- Add: first make the bottoms equal. $`\frac14+\frac16=\frac{3}{12}+\frac{2}{12}=\frac{5}{12}`$

Percent means "out of 100", ppm means "out of a million" (parts per million). Both are only short ways to write a small number:

| Written | Number to type |
|---|---|
| 1 % | 0,01 = 10⁻² |
| 0,2 % | 0,002 |
| 0,01 % | 0,0001 = 10⁻⁴ = 100 ppm |
| 1 ppm | 0,000001 = 10⁻⁶ |

- "2 % of 12,5 V": $`0{,}02\cdot12{,}5=0{,}25`$ V.
- "5 ppm of 10 V": $`5\cdot10^{-6}\cdot10=5\cdot10^{-5}`$ V = 50 µV.
- "0,25 V is how many % of 12,5 V?": divide, then times 100. $`0{,}25/12{,}5=0{,}02=2`$ %.

**B. Units and prefixes**

A letter in front of the unit is a number you multiply by.

| Prefix | Name | Times | Example |
|---|---|---|---|
| M | mega | 10⁶ | 10 MΩ = 10 000 000 Ω |
| k | kilo | 10³ | 2,2 kΩ = 2200 Ω |
| m | milli | 10⁻³ | 3 mA = 0,003 A |
| µ | micro | 10⁻⁶ | 50 µV = 0,00005 V |
| n | nano | 10⁻⁹ | 20 nF = 0,00000002 F |
| p | pico | 10⁻¹² | 20 pF = 0,00000000002 F |

The safest habit: change everything to V, A, Ω, s **before** you calculate. Change the result back at the end. Example: 230 mV divided by 4,6 mA is $`0{,}23/0{,}0046=50`$ Ω.

Shortcut worth knowing: volts divided by kΩ gives mA, and mA times kΩ gives volts.

**C. Powers and square roots**

- $`10^a\cdot10^b=10^{a+b}`$, $`10^a/10^b=10^{a-b}`$, $`\frac{1}{10^{a}}=10^{-a}`$.
- $`\sqrt{x}`$ is the number that gives x when you multiply it by itself: $`\sqrt{25}=5`$.
- **Adding as squares** is the most used operation in this subject: $`\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5`$. The result is bigger than each part but smaller than the sum (7).
- You can't split a root over a plus: $`\sqrt{9+16}`$ is 5, not $`3+4`$.
- Two numbers to remember: $`\sqrt3=1{,}732`$ and $`2\sqrt3=3{,}464`$.

**D. Solving for a letter**

Do the same thing to both sides until the letter is alone. From $`U=R\cdot I`$ find I: divide both sides by R, so $`I=U/R`$.

**E. Derivative (needed from stage 3)**

The derivative $`\frac{dy}{dx}`$ answers: "if I make x a tiny bit bigger, how many times that bit does y change?" If $`dy/dx=20`$ and x grows by 0,01, y grows by about $`20\cdot0{,}01=0{,}2`$.

| y | derivative | In words |
|---|---|---|
| a number c | 0 | it never changes |
| $`c\,x`$ | $`c`$ | a straight line, the same slope everywhere |
| $`x^n`$ | $`n\,x^{n-1}`$ | the power comes down in front, then goes down by 1 |
| $`x^2`$ | $`2x`$ | rule above with n = 2 |
| $`1/x=x^{-1}`$ | $`-1/x^2`$ | rule above with n = −1. Minus: bigger x, smaller result |
| sum | sum of derivatives | one piece at a time |
| $`\dfrac{f}{g}`$ | $`\dfrac{f'g-fg'}{g^2}`$ | $`f'`$ means "derivative of f" |
| $`\sqrt g`$ | $`\dfrac{g'}{2\sqrt g}`$ | first the root, then times the derivative of what is inside (problem 25) |

Example: $`P=RI^2`$ with R = 5 Ω. Treat R as a number: $`dP/dI=R\cdot2I`$. At I = 2 A this is $`5\cdot2\cdot2=20`$ W/A. Check: at 2,01 A, $`P=5\cdot2{,}01^2=20{,}2005`$ W, so 0,01 A more really gave 0,2 W more.

**F. Ohm's law and power**

```math
U=R\cdot I\qquad I=\frac UR\qquad R=\frac UI\qquad P=U\cdot I=I^2R=\frac{U^2}{R}
```

Think of water: U is the pressure, I is the flow, R is how narrow the pipe is.

**G. Series and parallel**

```text
 series (zaporedno)            parallel (vzporedno)

 o--[R1]--[R2]--o               +--[R1]--+
                            o---+        +---o
 same current in both           +--[R2]--+
                                same voltage on both
```

```math
\text{series: }R=R_1+R_2\qquad\qquad\text{parallel: }R=\frac{R_1R_2}{R_1+R_2}
```

With 1 kΩ and 3 kΩ: series 4 kΩ, parallel $`\frac{1\cdot3}{1+3}=0{,}75`$ kΩ = 750 Ω. Parallel is always **smaller than the smallest** one, because you gave the current a second way. A very big resistor in parallel changes almost nothing: 10 kΩ with 10 MΩ is 9,990 kΩ.

**H. Voltage divider and current divider**

```text
      +----[R1]----+----o
      |            |
    (U0)          [R2]   U2
      |            |
      +------------+----o
```

- **Voltage divider:** resistors in series share the voltage. The bigger R gets more: $`U_2=U_0\dfrac{R_2}{R_1+R_2}`$
- **Current divider:** resistors in parallel share the current. The **smaller** R gets more, so the *other* resistor is on top: $`I_1=I\dfrac{R_2}{R_1+R_2}`$

A real source is drawn as a perfect source $`U_0`$ with a resistor inside it ($`R_0`$, **notranja upornost**, internal resistance). Connect a load and you have a voltage divider.

A current source (**tokovni vir**) is drawn as a perfect current $`I_0`$ with $`R_0`$ **beside** it, in parallel. Connect an ammeter with resistance $`R_A`$ and the current splits, so you have a current divider: $`I_A=I_0\dfrac{R_0}{R_0+R_A}`$. Problems 12 and 45 use this. $`I_0`$ is the current you would get with a perfect wire between the ends, the short-circuit current (**tok kratkega stika**).

**I. e, ln and log (needed from stages 6 and 10)**

- $`e=2{,}718\ldots`$ is a fixed number. $`e^{-x}`$ starts at 1 (x = 0) and falls towards 0: $`e^{-1}=0{,}368`$, $`e^{-5}=0{,}0067`$.
- **ln undoes e:** if $`e^a=b`$, then $`a=\ln b`$. Use it when the letter you want is up in the power.
- **log₁₀ undoes 10 to the power:** $`\log_{10}1000=3`$, because $`10^3=1000`$. It counts digits, and that is how stage 6 uses it. Many Slovenian texts write it *lg* or *log*.

Example: $`e^{-t/\tau}=0{,}01`$. Take ln on both sides: $`-t/\tau=\ln0{,}01=-4{,}605`$, so $`t=4{,}605\,\tau`$.

**J. Your calculator**

1. **Power of ten:** use the key `×10ˣ`, `EXP` or `EE`. Type 5 `EXP` −6 for $`5\cdot10^{-6}`$. Don't type "10 ^" after it.
2. **Brackets around the whole bottom:** $`\frac{6}{2\cdot3}`$ is 6 ÷ (2 × 3) = 1. Without brackets the calculator gives 9.
3. **Standard deviation:** go to STAT mode, type the list, choose **s** (also called $`s_x`$ or $`\sigma_{n-1}`$). Test with 1, 2, 3, 4. You must get **1,291**. If you get 1,118, you chose the wrong one ($`\sigma_n`$).
4. Keep all digits until the end. Round only the final result.

**Do it with me 1: a very easy circuit.** A 12 V source feeds $`R_1=1`$ kΩ and $`R_2=3`$ kΩ in series. How much voltage is on $`R_2`$?

1. Series, so add: $`R=1+3=4`$ kΩ. The same current goes through both.
2. Current, Ohm's law: $`I=U/R=12/4=3`$ mA (volts divided by kΩ gives mA).
3. Voltage on $`R_2`$: $`U_2=R_2I=3\cdot3=9`$ V (kΩ times mA gives volts).
4. Check with the divider formula: $`12\cdot\frac{3}{1+3}=12\cdot0{,}75=9`$ V. Same.
5. Check the sum: $`R_1`$ gets $`1\cdot3=3`$ V and $`3+9=12`$ V. Good.

**Do it with me 2: what stage 4 problems are made of.** My own numbers, the same idea as problem 56. A 10 V source has 1 kΩ inside. The load is 9 kΩ. Somebody connects an old voltmeter with a resistance of 90 kΩ across the load. What was the voltage before, what does the voltmeter show, and how big is the error in %?

1. **Before.** Divider: $`U=10\cdot\frac{9}{1+9}=9`$ V.
2. **After.** The voltmeter sits in parallel with the load: $`R=\frac{9\cdot90}{9+90}=\frac{810}{99}=8{,}1818`$ kΩ. Smaller than 9, as it must be.
3. Divider again with the new load: $`U_V=10\cdot\frac{8{,}1818}{1+8{,}1818}=8{,}911`$ V.
4. **Error** = shown − true $`=8{,}911-9=-0{,}089`$ V.
5. **In percent of the true value:** $`-0{,}089/9=-0{,}0099\approx-1`$ %. The minus says the voltmeter shows too little.

You have just done the core of stage 4.

**Your turn.**

1. (a) 0,5 % of 20 V. (b) 12 ppm of 100 V, in mV. (c) $`\sqrt{0{,}3^2+0{,}4^2}`$
2. A 5 V source with 2 kΩ inside feeds an 8 kΩ load. Load voltage?
3. (Later, after parts E and I.) (a) Differentiate $`y=3/x`$ and put in x = 2. (b) Solve $`e^{-t/\tau}=0{,}02`$ for t.

<details>
<summary>Answers</summary>

1. (a) $`0{,}005\cdot20=0{,}1`$ V. (b) $`12\cdot10^{-6}\cdot100=0{,}0012`$ V = 1,2 mV. (c) $`\sqrt{0{,}09+0{,}16}=\sqrt{0{,}25}=0{,}5`$
2. $`5\cdot\frac{8}{2+8}=4`$ V
3. (a) $`y'=-3/x^2=-3/4=-0{,}75`$. (b) $`-t/\tau=\ln0{,}02=-3{,}912`$, so $`t=3{,}912\,\tau`$

</details>

**Stuck?**

- Result wrong by 1000? You mixed mA with A or kΩ with Ω. Change everything to basic units first.
- "0,2 %" typed as 0,2. It is 0,002.
- Parallel result bigger than one of the resistors: impossible, calculate it again.
- Current divider: the *other* resistor goes on top.

**Done when:** you get questions 3, 4 and 7 of the [stage 0 test](STUDY.md#stage-0-maths-and-circuits) right without looking. Question 1 can wait until stage 3, question 2 until stage 10. Questions 5 and 6 are taught in stages 10 and 12.

**Next:** go straight to stage 1. Nothing to read in the lectures here.

---

## Stage 1: one instrument, type B

[Recipe, problem table and traps](STUDY.md#stage-1-one-instrument-type-b)

**In one sentence.** Every instrument is a little wrong, and here you turn what the maker says about it into one number that tells how much you can trust your reading.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| reading $`U_i`$, $`I_i`$ | **odčitek, izmerjena vrednost** | what the instrument shows |
| range $`U_D`$, $`I_D`$ | **doseg, merilno območje** | the largest value on the setting you chose |
| limit of error M | **meja pogreška, mejni pogrešek** | the error is never larger than this (in V, A, ...) |
| relative limit m | **relativna meja pogreška** | M divided by the reading, no unit |
| resolution Q | **ločljivost** | the smallest step you can read |
| 1 digit (1 dig) | **digit** | one step of the last decimal place |
| accuracy class r | **razred točnosti** | for analog meters: M in percent |
| standard uncertainty u | **standardna negotovost** | the typical size of the doubt, in the unit of the result |
| relative uncertainty w | **relativna negotovost** | u divided by the value, no unit |
| type B | **tip B** | uncertainty you get from data sheets, not from repeating |
| full result | **popolni merilni rezultat** | value + uncertainty + number of readings |

**The idea.**

You read 5,00 V. The maker says: "the error is at most ±0,1 V". So the true value is somewhere between 4,9 V and 5,1 V. You don't know where, so you treat every place as equally likely. Drawn as a picture this is a rectangle:

```text
         +---------------------+
         |  all equally likely |
   ------+----------+----------+------> U
        -M       reading      +M
              |-----|-----|
                 -u    +u         u = M/1,732 = 0,58 M
```

M is the far edge: 100 % of the cases are inside. We want a *typical* distance from the middle, and for a rectangle that is $`M/\sqrt3`$ (L04 p26). Such a distribution is called **pravokotna porazdelitev** (rectangular distribution), and the exam solutions name it every time.

```math
u=\frac{M}{\sqrt3}\qquad\qquad w=\frac{u}{\text{value}}
```

**Where M comes from, digital meter.** The maker writes a line like

```math
M_U=\pm(0{,}5\,\%\,U_i+0{,}1\,\%\,U_D+2\,\text{dig})
```

Three parts: a percent of what you **read** ($`U_i`$), a percent of the **range** ($`U_D`$), and a number of last-place steps. Calculate each in volts and add them.

**Which range?** The digit count tells you. "3½-digit" (**3½-mestni**) means three full digits (0 to 9) and one in front that can only be 0 or 1, so the largest number is 1999. "4½-digit" goes up to 19999. Put the comma where your reading has it: 15,123 V on a 4½-digit meter means the display can go to 19,999, so the range is 20 V. One digit is the last place: 0,001 V.

**Where M comes from, analog meter (a needle).** There is a small number on the scale, the class r. No circle: $`M=\frac{r}{100}\cdot`$ **range**. Inside a circle: $`M=\frac{r}{100}\cdot`$ **reading** (L04 p30).

**The reading itself.** You can't see between two steps. If the step is Q, the real value is at most Q/2 away, so we have a small rectangle with $`M=Q/2`$:

```math
u=\frac{Q/2}{\sqrt3}=\frac{Q}{2\sqrt3}
```

For a needle, Q is what your eye can separate, often 1/5 of a scale division. The problem tells you. If you have two causes of doubt, add them as squares: $`u_c=\sqrt{u_1^2+u_2^2}`$.

**Do it with me 1: a digital voltmeter.** A 3½-digit voltmeter shows 6,00 V. $`M_U=\pm(0{,}5\,\%\,U_i+0{,}1\,\%\,U_D+2\,\text{dig})`$. Find u.

1. Range: the display shows two decimals, and the largest number is 1999, so it goes to 19,99 V. Range $`U_D=20`$ V.
2. One digit: last place of 6,00 is 0,01 V.
3. Part of the reading: $`0{,}005\cdot6{,}00=0{,}030`$ V.
4. Part of the range: $`0{,}001\cdot20=0{,}020`$ V.
5. Digits: $`2\cdot0{,}01=0{,}020`$ V.
6. Add: $`M=0{,}030+0{,}020+0{,}020=0{,}070`$ V. We add directly because the maker promises the worst case.
7. Uncertainty: $`u=0{,}070/\sqrt3=0{,}0404`$ V.
8. Relative: $`w=0{,}0404/6{,}00=0{,}0067=0{,}67`$ %.

**Do it with me 2: exam level, problem 9 (Zbirka p10).** You find an old note: 15,123 V. You didn't write down which instrument you used. It was one of these:

- 1½-digit, $`M_U=\pm(3\,\%\,U_D+1\,\%\,U_i)`$
- 2¾-digit, $`u(U)=0{,}12`$ V
- 4½-digit, $`M_U=\pm(4\,\%\,U_i+2\,\%\,U_D+1\,\text{dig})`$

Which one was it, and what is the full result?

1. Count the digits of 15,123: five. A 1½-digit display has two places and a 2¾-digit has three. Only the 4½-digit display has five places. So it is the third one.
2. Range: largest display 19,999, so $`U_D=20`$ V. One digit is 0,001 V.
3. Reading part: $`0{,}04\cdot15{,}123=0{,}60492`$ V.
4. Range part: $`0{,}02\cdot20=0{,}4`$ V.
5. Digit part: $`1\cdot0{,}001=0{,}001`$ V.
6. Sum: $`M_U=1{,}00592`$ V.
7. $`u(U)=1{,}00592/\sqrt3=0{,}5808`$ V. (The Zbirka prints 0,5807. The difference doesn't matter.)
8. Round u to two digits: 0,58 V. That is two decimals, so round the value to two decimals too.
9. **Full result: U = 15,12 V, u(U) = 0,58 V, n = 1.** n = 1 says you read once.

See what happened: the display showed three decimals, but the doubt is more than half a volt. Many digits do not mean a good instrument.

**Your turn.**

1. A digital display has a step of 1 mV. What is u from the resolution alone?
2. Analog voltmeter, class 1,5 (no circle), range 100 V, needle at 40 V. Find M, u and w. Ignore the reading resolution.
3. A 3½-digit voltmeter shows 0,750 V. $`M=\pm(1\,\%\,U_i+0{,}2\,\%\,U_D+3\,\text{dig})`$. Find the range, M and u.

<details>
<summary>Answers</summary>

1. $`0{,}001/(2\sqrt3)=0{,}00029`$ V = 0,29 mV
2. $`M=0{,}015\cdot100=1{,}5`$ V, $`u=1{,}5/\sqrt3=0{,}87`$ V, $`w=0{,}866/40=2{,}2`$ %. At a small reading on a big range the relative uncertainty is bad. That is why you choose the smallest range that fits.
3. Three decimals, so the largest display is 1,999 V and the range is 2 V. $`M=0{,}0075+0{,}004+0{,}003=0{,}0145`$ V, $`u=0{,}0084`$ V

</details>

**Stuck?**

- "3 dig" used as 3 V. It is 3 times the **last decimal place**.
- Percent taken of the wrong thing. Ask each time: of the reading or of the range?
- Dividing by $`\sqrt3`$ twice, or not at all. M comes from the maker, u is what you work with. If the problem already gives u, don't divide.
- Forgot the 2 in $`Q/(2\sqrt3)`$. Q is the whole step, the error is at most half of it.

**Done when:** you can take any spec line, for example the one on L04 p33, and get u in under 3 minutes. Your check there: M = 0,446 V and u = 0,26 V.

**Next:** L04 p25–41 (fast, you know most of it now), L08 p3–18 for digits and ranges. Then problem 9 with the solution covered, 11, 71, 73, 72. For 11: the display has 2000 steps, so 1 digit is $`I_D/2000`$. Write $`w=\frac{M}{\sqrt3\,I}`$, set it equal to 0,01 and solve for I.

---

## Stage 2: repeated readings, type A + B

[Recipe, problem table and traps](STUDY.md#stage-2-repeated-readings-type-a--b)

**In one sentence.** If you measure the same thing ten times you get ten slightly different numbers, and here you learn what to report and how sure you are.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| mean $`\bar U`$ | **srednja vrednost, aritmetična sredina** | add all, divide by how many |
| standard deviation s | **standardni odklon** | the typical distance of one reading from the mean |
| population value $`s_p`$ | **standardni odklon populacije** | the scatter known from very many earlier readings |
| number of readings n | **število meritev** | how many times you measured |
| type A | **tip A** | uncertainty you get from repeating |
| combined uncertainty $`u_c`$ | **skupna (kombinirana) negotovost** | all parts together |
| expanded uncertainty U | **razširjena negotovost** | k times u, a wider interval that is right more often |
| coverage factor k | **faktor razširitve** | how many times wider |
| correction K | **korekcija** | what you add to remove a known error |
| repeatability | **ponovljivost** | scatter under the same conditions |
| reproducibility | **obnovljivost** | scatter when conditions change, for example you put the object back each time |

Careful: U is also the letter for voltage. $`U_{95}`$ is an expanded uncertainty that is right in 95 % of cases.

**The idea.**

Two different things can be wrong, like in darts:

```text
   scattered around the middle        close together, all to one side
          .  x                                 . .
        x  (+)  x                         (+)  xxx
          x   .                                 x
   random: the mean helps             systematic: the mean does NOT help
```

- **Random scatter.** Sometimes too high, sometimes too low. In a mean they partly cancel. With n readings the doubt shrinks by $`\sqrt n`$:

```math
u_A=\frac{s}{\sqrt n}
```

- **The instrument's own error.** If your voltmeter shows 0,02 V too much, it does so all ten times, and so does the mean. This part is still $`u_B=M/\sqrt3`$ from stage 1.

Put them together as squares. Squares, because it is unlikely that both are at their worst in the same direction at the same moment:

```math
u_c=\sqrt{u_A^2+u_B^2}
```

**How to get s by hand:**

```math
s=\sqrt{\frac{(x_1-\bar x)^2+(x_2-\bar x)^2+\dots+(x_n-\bar x)^2}{n-1}}
```

In words: distance of each reading from the mean, square them (so minus signs disappear), add, divide by $`n-1`$, take the root. In the exam your calculator does it. If the problem gives $`s_p`$, use that in place of s, because it comes from many more readings.

**What does u promise?** In about 68 of 100 cases the true value lies within ±u of your result. If you want to be 95 % sure, make the interval wider: $`U_{95}=1{,}96\,u_c`$. Here k = 1,96.

**Correction first.** If you know the meter shows 15 µV too much, subtract that from the mean (K = −15 µV). Then do the uncertainty.

**Do it with me 1: five readings.** 5,02 V, 5,04 V, 5,00 V, 5,06 V, 5,03 V, with the limit of error M = 0,040 V.

1. Mean: the sum is 25,15, divided by 5 is 5,03 V.
2. Distances from the mean and their squares:

| Reading | minus mean | squared |
|---|---|---|
| 5,02 | −0,01 | 0,0001 |
| 5,04 | +0,01 | 0,0001 |
| 5,00 | −0,03 | 0,0009 |
| 5,06 | +0,03 | 0,0009 |
| 5,03 | 0 | 0 |

3. Sum of squares 0,0020. Divide by $`n-1=4`$: 0,0005. Root: $`s=0{,}0224`$ V. Now get the same number with STAT mode.
4. $`u_A=0{,}0224/\sqrt5=0{,}0100`$ V. The mean is more certain than one reading.
5. $`u_B=0{,}040/\sqrt3=0{,}0231`$ V.
6. $`u_c=\sqrt{0{,}0100^2+0{,}0231^2}=\sqrt{0{,}000100+0{,}000533}=0{,}0252`$ V.
7. Full result: U = 5,030 V, u(U) = 0,025 V, n = 5.

**Do it with me 2: exam level, problem 16 (Zbirka p17).** A 5½-digit ohmmeter with $`M_R=\pm(0{,}01\,\%R+0{,}01\,\%R_D)`$ measured a constant resistor ten times under the same conditions, in Ω:

99,123; 99,135; 99,146; 99,079; 99,104; 99,115; 99,098; 99,087; 99,112; 99,061

What is the standard uncertainty? What changes if only a 4½-digit display is used and we add the rounding?

1. Mean (calculator): $`\bar R=991{,}060/10=99{,}106`$ Ω.
2. Standard deviation (calculator, n − 1): $`s=0{,}02588`$ Ω.
3. Type A: $`u_A=0{,}02588/\sqrt{10}=0{,}00819`$ Ω.
4. Range: 5½ digits means up to 199999. The readings have three decimals, so the largest display is 199,999 and $`R_D=200`$ Ω.
5. Limit of error: 0,01 % is $`10^{-4}`$. $`M_R=10^{-4}\cdot99{,}106+10^{-4}\cdot200=0{,}00991+0{,}02=0{,}02991`$ Ω.
6. Type B: $`u_B=0{,}02991/\sqrt3=0{,}01727`$ Ω.
7. Combine: $`u_c=\sqrt{0{,}00819^2+0{,}01727^2}=0{,}01911`$ Ω. The Zbirka rounds up to 0,020 Ω.
8. With 4½ digits the last place is 0,01 Ω. The extra part is $`u_z=0{,}01/(2\sqrt3)=0{,}00289`$ Ω.
9. All three: $`\sqrt{0{,}00819^2+0{,}01727^2+0{,}00289^2}=0{,}01933`$ Ω, again 0,020 Ω.
10. **Answer:** u = 0,020 Ω, and the shorter display changes nothing you can see after rounding. Small parts disappear when you add squares.

What if you measured 1000 times? If s stays the same, $`u_A`$ becomes 0,0008 Ω, but $`u_B`$ stays 0,0173 Ω, so $`u_c=0{,}0173`$ Ω. You can't average away a bad instrument.

**Your turn.**

1. One reading has s = 0,4 V. What is $`u_A`$ for the mean of 4 readings, and of 16?
2. (a) $`u_A=0{,}03`$ V, $`u_B=0{,}04`$ V. Find $`u_c`$. (b) The same with $`u_B=0{,}005`$ V. What do you notice?
3. A 6½-digit voltmeter was calibrated 4 months ago. Nine readings on the 10 V range have the mean 8,00000 V, and $`s_p=30`$ µV. The spec for 1 year is 3 ppm of the reading + 0,05 ppm of the range. Find $`u_A`$, $`u_B`$ and $`u_c`$.

<details>
<summary>Answers</summary>

1. $`0{,}4/\sqrt4=0{,}2`$ V and $`0{,}4/\sqrt{16}=0{,}1`$ V. Four times more readings, only two times better.
2. (a) 0,05 V. (b) 0,0304 V, almost the same as $`u_A`$ alone. A part below 1/5 of the biggest one can be ignored.
3. $`u_A=30/\sqrt9=10`$ µV. $`M=3\cdot10^{-6}\cdot8+0{,}05\cdot10^{-6}\cdot10=24{,}5`$ µV, $`u_B=14{,}1`$ µV. $`u_c=\sqrt{10^2+14{,}1^2}=17{,}3`$ µV, about 18 µV rounded up.

</details>

**Stuck?**

- You get a slightly too small s: the calculator is set to $`\sigma_n`$. Choose s (n − 1).
- You divided $`u_B`$ by $`\sqrt n`$. Never. Only the scatter gets smaller by averaging.
- You added $`u_A+u_B`$ directly. Square, add, root.
- The problem gives a smallest and a largest value but no list: use $`u=(max-min)/(2\sqrt3)`$, as in problem 21.

**About rounding:** the Zbirka usually rounds u **up** (0,01911 becomes 0,020), but not always (problem 9 rounds 0,581 to 0,58). Two digits are kept. Round up if you are not sure.

**Done when:** you can explain out loud why 1000 readings don't make a bad voltmeter good, and you get problem 15 right without notes.

**Next:** L03 p5–16, L04 p7–21 and p44–45. Then problems 103, 16, 15, 24, 20, 21, 28. Leave L04 p54–55 and problem 29 alone: it is the same problem, and it is saved for mock exam 2.

---

## Stage 3: indirect measurement

[Recipe, problem table and traps](STUDY.md#stage-3-indirect-measurement)

**In one sentence.** Often you can't measure the thing you want, so you measure other things and calculate it, and this stage tells you how uncertain the calculated result is.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| direct measurement | **neposredna meritev** | the instrument shows the value you want |
| indirect measurement | **posredna meritev** | you calculate the value from other measured values |
| measurement model | **model meritve** | the formula you calculate with, for example $`P=UI`$ |
| partial derivative | **parcialni odvod** | how fast the result changes when only one input changes |
| sensitivity coefficient | **občutljivostni koeficient**, **faktor občutljivosti** | the value of that derivative, symbol $`c`$ |
| combined uncertainty | **skupna (kombinirana) negotovost** | all the parts together, symbol $`u_c`$ |
| correlation | **korelacija** | two inputs are wrong in the same way, for example because you used the same meter |

**The idea.** Think of a rectangular field. You measure the sides $`a`$ and $`b`$ and calculate the area $`A=ab`$. If $`a`$ is 1 cm wrong, how wrong is the area? That depends on $`b`$. A long field gets a big error, a short one a small error. So an uncertainty of an input doesn't go into the result as it is. It is multiplied by a number first. That number is the sensitivity $`c`$.

```text
 u(a) ---> times c_a ---> part from a ---+
                                         +--> square, add, root --> u_c
 u(b) ---> times c_b ---> part from b ---+
```

*Partial derivative, from zero.* It is an ordinary derivative with one extra rule: **every other letter is treated like a fixed number.** The sign is ∂ instead of d.

- $`P=UI`$. Differentiate by U: I is just a number, like 5 in $`5U`$. So $`\partial P/\partial U=I`$. By I: $`\partial P/\partial I=U`$.
- $`P=I^2R`$. By I: R is a number, $`I^2`$ gives $`2I`$, so $`\partial P/\partial I=2IR`$. By R: $`\partial P/\partial R=I^2`$.

The general rule, for a result $`y`$ with inputs $`x_1,x_2,\dots`$:

```math
u_c(y)=\sqrt{(c_1u_1)^2+(c_2u_2)^2+\dots},\qquad c_i=\frac{\partial y}{\partial x_i}
```

*The shortcut.* If the formula has **only × and ÷**, you don't need derivatives. Add the relative uncertainties $`w=u/\text{value}`$ as squares. A power multiplies its own w: for $`I^2R`$ use $`2w(I)`$ and $`w(R)`$. If the formula has **only + and −**, every c is 1 or −1, so you add the plain u as squares.

*Always check the units.* $`c\cdot u`$ must have the unit of the result. If it doesn't, the derivative is wrong.

**Do it with me 1: power from U and I**

You measured $`U=12{,}0`$ V with $`u(U)=0{,}06`$ V, and $`I=0{,}500`$ A with $`u(I)=0{,}004`$ A. Find the power and its uncertainty.

1. Model: $`P=UI=12{,}0\cdot0{,}500=6{,}00`$ W.
2. Sensitivities: $`c_U=\partial P/\partial U=I=0{,}500`$ A and $`c_I=\partial P/\partial I=U=12{,}0`$ V.
3. Part from U: $`0{,}500\cdot0{,}06=0{,}030`$ W. Part from I: $`12{,}0\cdot0{,}004=0{,}048`$ W.
4. Combine: $`u_c=\sqrt{0{,}030^2+0{,}048^2}=\sqrt{0{,}003204}=0{,}0566`$ W.
5. Result: $`P=6{,}000`$ W, $`u(P)=0{,}057`$ W, $`n=1`$.

Now the shortcut, because P has only ×:

1. $`w(U)=0{,}06/12{,}0=0{,}005`$ and $`w(I)=0{,}004/0{,}500=0{,}008`$.
2. $`w(P)=\sqrt{0{,}005^2+0{,}008^2}=0{,}00943`$.
3. $`u(P)=w(P)\cdot P=0{,}00943\cdot6{,}00=0{,}0566`$ W. The same answer.

The current gives the larger part. If you want a better result, buy a better ammeter, not a better voltmeter.

**Do it with me 2: exam level, problem 22 (Zbirka p23)**

*A metal cylinder is a mass standard. Its density is $`\rho=21{,}5`$ g/cm³ with expanded uncertainty 2 g/m³ ($`k=2`$). Height and diameter are both 39,17 mm, measured with a calliper with limit of error 0,01 mm. Temperature adds $`u(T)=0{,}001`$ g. Find the full result for the mass.*

**Step 1, the model.** Mass = density × volume. The volume of a cylinder is circle area × height $`v`$, and the circle has radius $`d/2`$:

```math
m=\rho\,\pi\left(\frac d2\right)^2v=\frac{\rho\,\pi\,d^2\,v}{4}
```

Everything in cm: $`d=v=3{,}917`$ cm. So $`m=1014{,}820`$ g.

**Step 2, u for every input.**

- Density: $`u(\rho)=U/k=2/2=1`$ g/m³. One m³ is 10⁶ cm³, so $`u(\rho)=10^{-6}`$ g/cm³.
- Both lengths: $`u=M/\sqrt3=0{,}01/\sqrt3=0{,}005774`$ mm $`=0{,}0005774`$ cm.

**Step 3, sensitivities.** One letter moves, the rest are numbers.

- $`\partial m/\partial\rho=\pi d^2v/4=47{,}20`$ cm³
- $`\partial m/\partial d=\rho\pi\cdot2d\cdot v/4=\rho\pi dv/2=518{,}16`$ g/cm, because $`d^2`$ gives $`2d`$
- $`\partial m/\partial v=\rho\pi d^2/4=259{,}08`$ g/cm

**Step 4, the parts.**

| Input | $`c\cdot u`$ |
|---|---|
| ρ | 47,20 · 10⁻⁶ = 0,00005 g |
| d | 518,16 · 0,0005774 = 0,2992 g |
| v | 259,08 · 0,0005774 = 0,1496 g |
| T | 0,001 g, it is already in grams, so $`c=1`$ |

The diameter counts twice as much as the height, because it is squared.

**Step 5, combine.** $`u(m)=\sqrt{0{,}00005^2+0{,}2992^2+0{,}1496^2+0{,}001^2}=0{,}3345`$ g, rounded up to 0,34 g.

**Result:** $`m=1014{,}82`$ g, $`u(m)=0{,}34`$ g, $`n=1`$.

*Check with the shortcut:* $`w(d)=w(v)=0{,}0005774/3{,}917=1{,}474\cdot10^{-4}`$. Then $`w(m)=\sqrt{(2\cdot1{,}474)^2+1{,}474^2}\cdot10^{-4}=3{,}296\cdot10^{-4}`$, times 1014,82 g gives 0,3345 g.

*When the inputs are correlated.* If both parts were measured with the same meter, they can be wrong in the same direction. With correlation $`r=1`$ and sensitivities of the same sign, you add the parts directly, without squares: $`u_c=c_1u_1+c_2u_2`$. With $`r=-1`$ they work against each other, so you subtract: $`u_c=\lvert c_1u_1-c_2u_2\rvert`$. Problem 27 needs only the first. Problem 17 asks for the largest ($`r=1`$) and the smallest ($`r=-1`$) uncertainty, and the smallest is 0, because both parts are equal.

**Your turn.**

1. $`R=U/I`$ with $`U=5{,}00`$ V, $`w(U)=0{,}4\,\%`$, $`I=25{,}0`$ mA, $`w(I)=0{,}3\,\%`$. Find R, w(R) and u(R).
2. $`P=I^2R`$ with $`I=0{,}200`$ A, $`u(I)=0{,}001`$ A, $`R=50{,}0`$ Ω, $`u(R)=0{,}2`$ Ω. Find P and u(P).
3. Divider ratio $`\alpha=R_2/(R_1+R_2)`$ with $`R_1=3000`$ Ω, $`u(R_1)=6`$ Ω, $`R_2=1000`$ Ω, $`u(R_2)=2`$ Ω. Find α and u(α).

<details>
<summary>Answers</summary>

1. R = 5,00/0,0250 = 200 Ω. Only ÷, so $`w(R)=\sqrt{0{,}4^2+0{,}3^2}\,\%=0{,}5\,\%`$ and u(R) = 0,005 · 200 = 1,0 Ω.
2. P = 0,04 · 50 = 2,00 W. w(I) = 0,005 counts twice, w(R) = 0,004. $`w(P)=\sqrt{0{,}010^2+0{,}004^2}=0{,}01077`$, so u(P) = 0,0215 W, rounded up 0,022 W.
3. α = 0,2500. R₂ is in the formula twice and there is a +, so use derivatives, with the rule for $`f/g`$: $`f=R_2`$, $`g=R_1+R_2`$. By R₁: $`f'=0`$, $`g'=1`$, so the top is $`0\cdot g-R_2\cdot1=-R_2`$. By R₂: $`f'=1`$, $`g'=1`$, so the top is $`(R_1+R_2)-R_2=R_1`$. The bottom is $`(R_1+R_2)^2=4000^2`$. So $`c_1=-R_2/(R_1+R_2)^2=-6{,}25\cdot10^{-5}`$ 1/Ω and $`c_2=R_1/(R_1+R_2)^2=1{,}875\cdot10^{-4}`$ 1/Ω. Both parts are 0,000375. $`u(\alpha)=0{,}000375\cdot\sqrt2=0{,}00053`$.

</details>

**Stuck?**

- *You used the shortcut where it isn't allowed.* One + or − in the formula, or the same letter twice, means derivatives. $`R_2/(R_1+R_2)`$ has both.
- *You forgot the power.* $`d^2`$ gives $`2w(d)`$, not $`w(d)`$.
- *You mixed mm and cm, or Ω and kΩ.* Change everything to one unit before the first calculation.
- *You don't trust your derivative.* Test it with the calculator: put $`x+u`$ instead of $`x`$ into the formula. The change of the result should be almost $`c\cdot u`$. In example 1, 12,06 · 0,5 = 6,03 W, so the change is 0,03 W, as in step 3.

**Done when:** you can look at any formula and say "shortcut" or "derivatives" in five seconds, and you get $`u(\alpha)`$ in exercise 3 without looking.

**Next:** read L04 p14–18 and p56–73. Then in the [Zbirka](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>) do 6 (p7), 22 again on paper (p23) and 25 (p26). In 6 take $`w(R)=0{,}01\,\%`$, see [the list of mistakes](STUDY.md#mistakes-in-the-materials). Then 12 (p13) and 17 (p18). Test yourself on 135 (p136), 13 (p14) and 27 (p28).

---

## Stage 4: connecting instruments

[Recipe, problem table and traps](STUDY.md#stage-4-connecting-instruments)

**In one sentence.** When you connect a meter, it becomes part of the circuit and changes the thing you wanted to measure, and this stage tells you by how much and whether you have to care.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| systematic error | **sistematični pogrešek** | an error that is the same every time, so you can calculate and correct it |
| error from connecting | **pogrešek zaradi vključitve** | meter connected minus no meter |
| error from the wiring | **pogrešek zaradi vezave** | power shown minus power really on the load now |
| internal resistance | **notranja upornost** | resistance hidden inside a source ($`R_0`$) or a meter ($`R_V`$, $`R_A`$) |
| open-circuit voltage | **napetost praznega teka** | voltage of a source with nothing connected |
| short-circuit current | **tok kratkega stika** | current of a source with its ends joined |
| characteristic voltage drop | **karakteristični padec napetosti** | voltage on an ammeter at full range, $`U_{A0}`$ |
| load | **breme** | the resistor that uses the power, $`R_b`$ |
| correction | **korekcija** | what you add to the reading, $`K=-E`$ |

**The idea.** You put a cold thermometer into a small cup of tea. The tea warms the thermometer, and the tea gets a little colder. You read the temperature of the tea *with* the thermometer in it, which is not what you wanted. Electrical meters do the same.

```text
 VOLTMETER: in parallel              AMMETER: in series

   +--[R0]--+                        +--[R]---[RA]--+
   |        |                        |         A    |
  (U0)     (V) RV                   (U0)            |
   |        |                        |              |
   +--------+                        +--------------+

 takes a small current               adds a small resistance
 perfect: RV infinitely large        perfect: RA = 0
 reads too LOW                       reads too LOW
```

- Voltmeter: $`R_V`$ is typically 10 MΩ for a digital one. With $`R_0`$ it makes a voltage divider, so $`U_V=U_0\frac{R_V}{R_0+R_V}`$.
- Ammeter: $`R_A`$ is small, mΩ to a few Ω. You get it from $`R_A=U_{A0}/I_D`$, where $`I_D`$ is the range.

The **error** is $`E=`$ reading − true value, in volts or amperes. The **relative error** is $`e=E/\text{true value}`$, without a unit.

*Do I have to care?* In this course the rule is: the systematic error is negligible if $`\lvert E\rvert\le u/10`$, where u is the standard uncertainty of the meter. Then you ignore it. Otherwise you correct the result.

**Do it with me 1: one voltmeter, one ammeter**

*Voltmeter.* A source has $`U_0=9{,}00`$ V and $`R_0=10`$ kΩ. The voltmeter has $`R_V=1`$ MΩ. What does it show?

1. Without the meter no current flows, so nothing is lost on $`R_0`$. True value: 9,00 V.
2. Same units: $`R_0=10`$ kΩ, $`R_V=1000`$ kΩ.
3. With the meter: $`U_V=9{,}00\cdot\frac{1000}{10+1000}=8{,}911`$ V.
4. $`E=8{,}911-9{,}00=-0{,}089`$ V, and $`e=-0{,}089/9{,}00=-0{,}99\,\%`$.

The quick formula: $`e=-\frac{R_0}{R_0+R_V}=-\frac{10}{1010}=-0{,}99\,\%`$. Minus means the meter shows too little.

*Ammeter.* A 10 V source drives a 100 Ω resistor. The ammeter has $`R_A=1`$ Ω.

1. Without the meter: $`I=10/100=100`$ mA.
2. With it, 1 Ω is added in series: $`I_A=10/101=99{,}01`$ mA.
3. $`E=-0{,}99`$ mA, $`e=-\frac{R_A}{R+R_A}=-\frac1{101}=-0{,}99\,\%`$.

**Do it with me 2: exam level, problem 49 (Zbirka p50)**

*How large may the internal resistance $`R_0`$ of a source ($`U_0=7`$ V) be, so that you can measure its open-circuit voltage without a correction? Voltmeter: $`M_U=\pm(0{,}2\,\%\,U+0{,}2\,\%\,U_D)`$, $`U_D=10`$ V, $`R_V=1`$ MΩ.*

"Without a correction" is the exam's way to say $`\lvert E\rvert\le u/10`$.

1. Limit of error: $`M=0{,}002\cdot7+0{,}002\cdot10=0{,}014+0{,}020=0{,}034`$ V.
2. Standard uncertainty: $`u=0{,}034/\sqrt3=0{,}01963`$ V $`=19{,}63`$ mV.
3. Allowed error: $`\lvert E\rvert=u/10=1{,}963`$ mV.
4. Error from the divider, as above: $`\lvert E\rvert=U_0\frac{R_0}{R_0+R_V}`$.
5. Solve for $`R_0`$. Multiply by the bottom: $`\lvert E\rvert R_0+\lvert E\rvert R_V=U_0R_0`$. Put the $`R_0`$ terms on one side: $`\lvert E\rvert R_V=R_0(U_0-\lvert E\rvert)`$. Divide:

```math
R_0=\frac{\lvert E\rvert R_V}{U_0-\lvert E\rvert}=\frac{0{,}001963\cdot10^6}{7-0{,}001963}=280{,}5\ \Omega
```

**Answer:** $`R_0\le280{,}5`$ Ω. Sense check: $`R_0`$ must be much smaller than $`R_V`$, and it is.

The ammeter version is problem 45. The steps are the same, but the answer is "$`R_0`$ at least", because a current source must have a *large* internal resistance.

**Do it with me 3: resistance from U and I, problem 130 (Zbirka p131)**

You want $`R_x=U/I`$. There are two ways to connect the meters, and each one spoils one reading.

```text
 A: voltmeter right at Rx            B: ammeter right at Rx

  o--(A)--+------+                    o--+--(A)--+
          |      |                       |       |
         (V)    [Rx]                    (V)     [Rx]
          |      |                       |       |
  o-------+------+                    o--+-------+

 U is right, I is too big            I is right, U is too big
 (it also feeds the voltmeter)       (it includes the drop on A)
 you get Rx parallel RV: too small   you get Rx + RA: too big
 e = -Rx/(Rx+RV)   good for SMALL Rx e = +RA/Rx   good for LARGE Rx
```

Where B comes from: you calculate $`R'=R_x+R_A`$, so $`e=(R_x+R_A-R_x)/R_x=R_A/R_x`$.

*Data: voltmeter $`U=7{,}60`$ V, $`U_D=20`$ V, $`M_U=\pm(0{,}10\,\%\,U+0{,}10\,\%\,U_D+10`$ mV), $`R_V=10`$ MΩ. Ammeter $`I=167{,}3`$ mA, $`I_D=200`$ mA, $`M_I=\pm(0{,}10\,\%\,I+0{,}10\,\%\,I_D+1`$ dig), $`U_{A0}=200`$ mV.*

1. First estimate: $`R_x=7{,}60/0{,}1673=45{,}43`$ Ω.
2. $`R_A=U_{A0}/I_D=200/200=1`$ Ω.
3. Errors: $`e_A\approx-45{,}43/10^7=-4{,}54\cdot10^{-6}`$ and $`e_B=+1/45{,}43=+2{,}2\cdot10^{-2}`$. Connection A is far better.
4. $`M_U=0{,}0076+0{,}020+0{,}010=0{,}0376`$ V, so $`w(U)=\frac{0{,}0376}{\sqrt3\cdot7{,}60}=2{,}856\cdot10^{-3}`$.
5. 1 digit is 0,1 mA. $`M_I=0{,}1673+0{,}2+0{,}1=0{,}4673`$ mA, so $`w(I)=\frac{0{,}4673}{\sqrt3\cdot167{,}3}=1{,}613\cdot10^{-3}`$.
6. Only ÷, so $`w(R_x)=\sqrt{2{,}856^2+1{,}613^2}\cdot10^{-3}=3{,}28\cdot10^{-3}`$.
7. Is $`e_A`$ negligible? $`w/10=3{,}28\cdot10^{-4}`$ is much larger than $`4{,}54\cdot10^{-6}`$. Yes, no correction.
8. $`u(R_x)=3{,}28\cdot10^{-3}\cdot45{,}43=0{,}149`$ Ω. With $`k=2`$: $`U=0{,}298`$ Ω.

**Result:** $`R_x=45{,}43`$ Ω, $`u=0{,}15`$ Ω, $`n=1`$. Expanded: $`U=0{,}30`$ Ω, $`k=2`$.

**Do it with me 4: the wattmeter, problem 50 (Zbirka p51)**

A wattmeter (**vatmeter**) is an ammeter and a voltmeter in one box. It should show $`P_W=U_WI_W`$. Its current part has resistance $`R_{W,t}`$ (t = **tok**) and its voltage part $`R_{W,n}`$ (n = **napetost**). So the two connections A and B above are back again.

```text
  o--[R0]--[RW,t]--+------+        here U is right, I_W is too big:
                   |      |        it also feeds RW,n
 U0             [RW,n]   [Rb]
                   |      |
  o----------------+------+
```

*Data: $`U_0=10{,}0`$ V, $`R_0=R_b=390`$ Ω, $`P_W=63{,}2`$ mW, $`U_W=4{,}96`$ V, $`I_W=12{,}72`$ mA. On the 30 V range $`R_{W,n}=10`$ MΩ.*

1. Power **before** the wattmeter: $`I=10/780=12{,}82`$ mA, $`U=5{,}0`$ V, $`P_{b,0}=64{,}1`$ mW.
2. Power on the load **now**: $`P_b=U_W\left(I_W-\frac{U_W}{R_{W,n}}\right)=4{,}96\cdot(12{,}72\text{ mA}-0{,}0005\text{ mA})=63{,}09`$ mW.
3. Error from connecting (*vključitev*), against before: $`e=63{,}2/64{,}1-1=-1{,}4\,\%`$.
4. Error from the wiring (*vezava*), against now: $`e=63{,}2/63{,}09-1=+0{,}17\,\%`$.

**Answer:** the wattmeter shows too little because of connecting it (*vključitev*).

*What is inside the 0,17 %?* Mostly not the wiring. The wiring alone adds the power used by $`R_{W,n}`$: $`U_W^2/R_{W,n}=4{,}96^2/10^7=2{,}5`$ µW, only +0,004 %. The rest is there because the display shows 63,2 mW, but $`U_WI_W=63{,}09`$ mW. That gap is the meter's own error and the rounding of the three readings. The Zbirka doesn't separate them, also in 43 and 54. Calculate it the Zbirka's way. The answer stays the same.

**Your turn.**

1. $`U_0=12{,}0`$ V, $`R_0=2`$ kΩ, $`R_V=1`$ MΩ. The voltmeter has $`u=0{,}03`$ V. Find E. Is it negligible?
2. An ammeter has $`I_D=30`$ mA and $`U_{A0}=150`$ mV. It is in series with 995 Ω and a 6,00 V source. Find $`R_A`$, the reading and e.
3. $`R_x\approx47`$ kΩ, $`R_A=5`$ Ω, $`R_V=10`$ MΩ. Which UI connection is better?

<details>
<summary>Answers</summary>

1. $`U_V=12\cdot1000/1002=11{,}976`$ V, E = −0,024 V. Allowed: u/10 = 0,003 V. Not negligible, so you must correct it.
2. $`R_A=150/30=5`$ Ω. Reading 6/(995 + 5) = 6,000 mA. Without the meter 6/995 = 6,030 mA. e = −5/1000 = −0,5 %.
3. Voltmeter at the resistor: e = −47/10047 = −0,47 %. Ammeter at the resistor: e = +5/47000 = +0,011 %. The second is better, as expected for a large R.

</details>

**Stuck?**

- *You start with the formula.* Start with two drawings instead: without the meter, with the meter. Then it is only Ohm's law.
- *You lose the sign.* A voltmeter or ammeter you connect always lowers what it measures, so E is negative. Then the correction is plus.
- *You compare the wrong pair.* Compare E with $`u/10`$ (both in volts) or e with $`w/10`$ (both without units). Never mix them.
- *You use the wrong range.* $`R_A`$ and $`R_V`$ can change with the range. In problem 50, 4,96 V doesn't fit on the 3 V range, so you take the 30 V one.

**Done when:** you can draw both UI connections on empty paper, say which reading is wrong in each, and get $`e=+R_A/R_x`$ yourself.

**Next:** read L06 p10–17 and p24–27, then L10 p8–10 (a shunt, **soupor**, is a small resistor in parallel with an ammeter that takes most of the current). Two misprints in L06 are in [the list of mistakes](STUDY.md#mistakes-in-the-materials). In the Zbirka first do 49, 45 and 130 on paper (p50, p46, p131), then 42, 46, 133 and 47 (p43, p47, p134, p48). Leave 51, 50 and 43 for the end. Tests: 53, 56, 55, 48 (p54, p57, p56, p49), then the rest of the table, but keep 57 for mock exam 1. In problem 44 the source has a coil, so you need complex numbers. Do it last.

---

## Stage 5: calibration and testing

[Recipe, problem table and traps](STUDY.md#stage-5-calibration-and-testing)

**In one sentence.** You compare an instrument with a better one to learn how wrong it is (calibration), or to decide whether it is good enough to use or sell (testing).

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| calibration | **umerjanje, kalibracija** | finding the error of an instrument and its uncertainty |
| adjustment | **uravnavanje, justiranje** | turning a screw or changing a setting so it reads right. This is not calibration. |
| testing | **preskušanje** | checking against a written limit: pass or fail |
| reference instrument, standard | **referenčni instrument, etalon** | the better instrument you trust |
| error | **pogrešek, napaka** | reading − reference, $`E`$ |
| correction | **korekcija** | $`K=-E`$, you add it to the reading |
| certificate | **kalibracijski certifikat** | the paper with the results: errors and uncertainty |
| traceability | **sledljivost** | unbroken chain of comparisons up to the national standard |
| accuracy class | **razred točnosti** | the limit of error in %, for example class 2 means ±2 % |
| meter constant | **konstanta števca** | pulses per kWh of an energy meter, $`K`$ |

Careful: the letter K is used for two things. In a certificate it is the correction. For an energy meter it is the number of pulses per kWh. The letter W is energy, but $`W_{95}`$ is the **relative expanded uncertainty** of the reference, $`2w`$, in %.

**The idea.** Your watch is 3 minutes fast. You found that out by looking at a phone. That was calibration: the phone is the reference, the error is $`E=+3`$ min. You didn't touch the watch. From now on you read it and subtract 3 minutes. That is the correction $`K=-3`$ min. Setting the watch right would be adjustment. If a school rule says "watches may be at most 5 minutes wrong" and you check yours, that is testing. It passes.

```text
 CALIBRATION                          TESTING
 same quantity into both              same energy through both
        |                                    |
   +----+----+                          +----+----+
 your meter  reference                your meter  reference
   U_i        U_ref                     W_s         W
   +----+----+                          +----+----+
        |                                    |
 E = U_i - U_ref,  K = -E             e = (W_s - W)/W
 result: numbers + uncertainty        result: pass if |e| < limit
```

After a correction the instrument is as good as the comparison was. That is why, in these problems, the uncertainty comes from the **reference** instrument.

**Do it with me 1: a thermometer in ice water**

Ice water is 0,0 °C. Your thermometer shows 0,3 °C there. Later it shows 20,3 °C in a room. Say the error is the same there. What is the temperature?

1. Error: $`E=0{,}3-0{,}0=+0{,}3`$ °C. It shows too much.
2. Correction: $`K=-E=-0{,}3`$ °C.
3. Corrected value: $`20{,}3+(-0{,}3)=20{,}0`$ °C.

Check with your head: it shows too much, so the corrected value must be smaller. It is.

**Do it with me 2: exam level, problem 40 (Zbirka p41)**

*A voltmeter has the certificate below. With it you measured 1,5032 V. The reference had a 5½-digit display and $`M_{ref}=0{,}1\,\%\,U_i+0{,}1\,\%\,U_D+3`$ dig. Fill in the errors and give the full result. Ignore other uncertainties.*

| $`U_i`$ / V | $`U_{ref}`$ / V | E / V |
|---|---|---|
| 0,5000 | 0,52213 | ? |
| 1,0000 | 1,01567 | ? |
| 1,5000 | 1,50462 | ? |
| 2,0000 | 1,99478 | ? |

1. Error = your meter − reference, for each row: −0,02213, −0,01567, −0,00462, +0,00522 V. First row: 0,5000 − 0,52213 = −0,02213.
2. 1,5032 V is almost at the 1,5000 V row, so use that row. $`K=-E=+0{,}00462`$ V.
3. Corrected value: $`U=1{,}5032+0{,}00462=1{,}50782`$ V.
4. Range of the reference: a 5½-digit display shows up to 199999. For 1,5 V that is 1,99999, so $`U_D=2`$ V and 1 digit = 0,00001 V.
5. Limit: $`M=0{,}001\cdot1{,}5032+0{,}001\cdot2+3\cdot0{,}00001=0{,}0015032+0{,}002+0{,}00003=0{,}0035332`$ V.
6. $`u=M/\sqrt3=0{,}00204`$ V = 2,04 mV, rounded up to 2,1 mV.

**Result:** $`U=1{,}5078`$ V, $`u(U)=2{,}1`$ mV, $`n=1`$.

*If the reading is between two rows*, go between the errors in the same way. In problem 35 the reading 1,750 A is exactly in the middle of 1,500 A ($`E=-0{,}0090`$ A) and 2,000 A ($`E=+0{,}0050`$ A), so $`E=(-0{,}0090+0{,}0050)/2=-0{,}0020`$ A. This is linear interpolation. In general:

```math
E=E_1+\frac{x-x_1}{x_2-x_1}\,(E_2-E_1)
```

Here $`x`$ is your reading, $`x_1,x_2`$ are the two rows around it and $`E_1,E_2`$ their errors. The fraction says how far you are from row 1 to row 2.

**Do it with me 3: energy meter, problem 37 (Zbirka p38)**

*The energy meter at home blinks. This one blinks $`K=600`$ times per kWh. The reference wattmeter shows 1500 W for 4 minutes. The meter gave 59 pulses. Class 2. Does it pass? Is the reference good enough, if its expanded uncertainty is $`W_{95}=0{,}5\,\%`$?*

Energy = power × time. One kWh is 1000 W for 3600 s, so 1 kWh = 3,6·10⁶ Ws.

1. Energy the meter counted: $`W_s=N/K=59/600=0{,}09833`$ kWh $`=0{,}09833\cdot3{,}6\cdot10^6=354\,000`$ Ws.
2. True energy: $`W=Pt=1500\cdot240=360\,000`$ Ws. 4 min is 240 s.
3. Error: $`e=\frac{354\,000-360\,000}{360\,000}=-0{,}0167=-1{,}67\,\%`$. The Zbirka cuts it to −1,66 %.
4. Class 2 means the limit is $`m=2\,\%`$. 1,67 % < 2 %, so it **passes**.
5. The reference must be three times better: $`W_{95}\le m/3=2/3=0{,}67\,\%`$. It has 0,5 %, so it is **good enough**.

If you get only the specification of the reference, first calculate $`W_{95}`$ with $`k=2`$: $`W_{95}=2\cdot\frac{M}{\sqrt3\,W_N}`$, where $`W_N`$ is the energy it shows. This is problem 39.

**Your turn.**

1. A certificate has $`E=-0{,}006`$ V at 2,000 V and $`E=+0{,}010`$ V at 3,000 V. You read 2,250 V. What is the corrected value?
2. $`P=1000`$ W for 6 minutes, $`K=800`$ imp/kWh, 82 pulses, class 2. Find e. Pass or fail?
3. A reference shows $`W_N=50{,}00`$ Wh on the 100 Wh range. $`M=0{,}1\,\%\,W_N+0{,}05\,\%\,W_D+2`$ dig, where $`W_D`$ is the range. May you test a class 1 meter with it?

<details>
<summary>Answers</summary>

1. The fraction is (2,250 − 2,000)/1,000 = 0,25. E = −0,006 + 0,25 · 0,016 = −0,002 V. K = +0,002 V, so U = 2,252 V.
2. $`W_s=82/800=0{,}1025`$ kWh = 369 000 Ws. W = 1000 · 360 = 360 000 Ws. e = +2,5 %. That is more than 2 %, so it fails.
3. 1 dig = 0,01 Wh. M = 0,05 + 0,05 + 0,02 = 0,12 Wh. $`W_{95}=2\cdot0{,}12/(\sqrt3\cdot50)=0{,}277\,\%`$. The limit is 1/3 = 0,333 %. Yes.

</details>

**Stuck?**

- *The sign.* Say it in words: "my meter shows too little, so I add". In problem 40 E is negative and the result gets bigger.
- *You take u from your own meter.* These problems give the limit of error of the **reference**. Use that.
- *Units.* Minutes to seconds, kWh to Ws. If e comes out as −99 %, a unit is wrong.
- *Calibration or testing?* Calibration gives a number. Testing gives yes or no. The exam asks you to describe them in words (problems 38, 39 and 40).

**Done when:** you can write two sentences about calibration and two about testing in Slovenian, and do problem 37 in 5 minutes without notes.

**Next:** read L03 p34–47, L02 p40 and L05 p121–124 (that is problem 37 again, on slides). In the [Zbirka](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>) do 40 and 37 again on paper (p41, p38), then 34, 39 and 30 (p35, p40, p31). Test yourself on 35, 36, 38 and 31 (p36, p37, p39, p32). Keep 41 and 33 for the mock exams.

---

## Stage 6: noise, averaging, ENOD

[Recipe, problem table and traps](STUDY.md#stage-6-noise-averaging-enod)

**In one sentence.** The last digits on a display often jump around, so this stage teaches you to say how many digits are really useful, and how averaging gives you more of them.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| noise | **šum** | small random jumping of the reading |
| standard deviation | **standardni odklon**, s | how big that jumping is, in the unit of the reading |
| range | **merilni doseg**, $`U_D`$ | the largest value the meter can show on this setting |
| effective number of steps | **efektivno število amplitudnih stopenj**, m | how many different levels you can really tell apart |
| effective number of digits | **efektivno število mest prikaza**, ENOD | the same thing, counted in digits |
| zero offset | **ničelni odklon** | what the meter shows when the input is zero |
| correction | **korekcija**, $`K`$ or $`U_{kor}`$ | what you add to the reading to fix a known error |
| pooled standard deviation | **združeni standardni odklon**, in the Zbirka **standardni odklon populacije**, $`s_p`$ | one common s made from several series |

**The idea.** Think of a ruler seen through a shaking camera. It may have marks every millimetre, but if the picture shakes by a centimetre, the millimetre marks are useless. The shaking is the noise.

So take the whole range $`U_D`$ and ask how many "shakes" fit in it:

```math
m=\frac{U_D}{s}\qquad\qquad \text{ENOD}=\log_{10}m
```

- $`U_D`$ is the range in volts, s is the noise in volts. The volts cancel, so m is a plain number.
- $`\log_{10}`$ turns a number into "how many digits". $`\log_{10}1000=3`$, because 1000 steps (0 to 999) need 3 digits. Nothing more is hidden in ENOD.
- To go back: $`m=10^{\text{ENOD}}`$, and so $`s=U_D/10^{\text{ENOD}}`$.

From [lesson 2](#stage-2-repeated-readings-type-a--b) you know that the mean of n readings jumps $`\sqrt n`$ times less than one reading. So m becomes $`\sqrt n`$ times larger:

| n readings averaged | noise is smaller by | ENOD grows by $`\log_{10}\sqrt n`$ |
|---|---|---|
| 10 | 3,16 | 0,5 |
| 100 | 10 | 1 |
| 1000 | 31,6 | 1,5 |
| 10000 | 100 | 2 |

Look at the price: every extra digit costs 100 times more readings. And averaging removes only noise. If the meter shows 1 mV too much, the mean of a million readings is still 1 mV too much.

**Do it with me 1: a meter with its input shorted.** You join the two input terminals with a wire, so the true voltage is 0. The range is 2 V. The meter shows 2,1; 2,3; 2,0; 2,2; 2,4 mV. Find the correction and ENOD.

1. Mean: $`(2{,}1+2{,}3+2{,}0+2{,}2+2{,}4)/5=11{,}0/5=2{,}2`$ mV. It should be 0, so this is the zero offset.
2. Correction = the same size, opposite sign: $`K=-2{,}2`$ mV. You add it to every later reading.
3. Differences from the mean: −0,1; +0,1; −0,2; 0; +0,2 mV.
4. Squares: 0,01 + 0,01 + 0,04 + 0 + 0,04 = 0,10 mV².
5. Divide by n − 1 = 4 and take the root: $`s=\sqrt{0{,}10/4}=\sqrt{0{,}025}=0{,}158`$ mV. This is the noise.
6. Same units first: 2 V = 2000 mV. Then $`m=2000/0{,}1581=12\,650`$ steps.
7. $`\text{ENOD}=\log_{10}12\,650=4{,}10`$ digits.
8. What if you average 25 readings? $`\sqrt{25}=5`$, so $`m=5\cdot12\,650\approx63\,200`$ and $`\text{ENOD}=4{,}80`$. Check: $`4{,}10+\log_{10}5=4{,}10+0{,}70=4{,}80`$.

**Do it with me 2: exam level, problem 111 (Zbirka p112).** A voltmeter on the range $`U_D=1`$ V reads a voltage eight times: 0,780500; 0,780451; 0,780485; 0,780488; 0,780479; 0,780450; 0,780499; 0,780512 V. The meter has ENOD = 5,7. Its zero correction is $`U_{kor}=-0{,}418`$ mV. How large is the type A standard uncertainty?

1. All readings start with 0,780. Work only with the last three digits, in µV: 500, 451, 485, 488, 479, 450, 499, 512. This saves a lot of typing.
2. Mean: $`3864/8=483`$. So $`\bar U=0{,}780483`$ V.
3. Differences: 17, −32, 2, 5, −4, −33, 16, 29 µV. They add up to 0, which is a good check.
4. Squares: 289 + 1024 + 4 + 25 + 16 + 1089 + 256 + 841 = 3544 µV².
5. $`s_0=\sqrt{3544/7}=\sqrt{506{,}3}=22{,}5`$ µV. This is the scatter of these readings.
6. Correct the value: $`0{,}780483-0{,}000418=0{,}780065`$ V.
7. The zero correction was measured with the same noisy meter, so it has noise too. Get it back from ENOD: $`s_{kor}=U_D/10^{5{,}7}=1\ \text{V}/501\,187=2{,}00`$ µV.
8. Two independent random parts add as squares: $`s_{sk}=\sqrt{22{,}5^2+2{,}00^2}=22{,}59`$ µV. The second part almost disappears, because it is less than 1/5 of the first.
9. We use the mean of 8 readings: $`u_A=s_{sk}/\sqrt8=22{,}59/2{,}828=7{,}99`$ µV.

Result: corrected voltage 0,780065 V, $`u_A=8{,}0`$ µV, n = 8.

**One more formula: several series.** If you have r series made with the same equipment, a long series should count more than a short one. Weight every $`s_i^2`$ with $`n_i-1`$:

```math
s_p=\sqrt{\frac{(n_1-1)s_1^2+(n_2-1)s_2^2+\dots}{(n_1-1)+(n_2-1)+\dots}}
```

You average the **squares**, and take the root at the end. Problems 109 and 113 then ask how many readings n you need. Write the condition as an equation and $`s_p`$ cancels. Example: "the expanded uncertainty (k = 2) should be half of $`s_p`$" means $`2s_p/\sqrt n=s_p/2`$, so $`\sqrt n=4`$ and n = 16.

**Your turn.**

1. Range 10 V, noise s = 0,5 mV. Find m and ENOD.
2. A meter has ENOD 4,3. How many readings must you average to get 5,5?
3. Series 1: $`s_1=0{,}30`$ mV, $`n_1=10`$. Series 2: $`s_2=0{,}40`$ mV, $`n_2=20`$. Find $`s_p`$.

<details>
<summary>Answers</summary>

1. $`m=10/0{,}0005=20\,000`$, ENOD = 4,30.
2. The gain is 1,2 digits. $`\log_{10}\sqrt n=1{,}2`$, so $`\sqrt n=10^{1{,}2}`$ and $`n=10^{2{,}4}=251{,}2`$. Round up: 252 readings.
3. $`s_p=\sqrt{(9\cdot0{,}30^2+19\cdot0{,}40^2)/(9+19)}=\sqrt{3{,}85/28}=0{,}371`$ mV. It is closer to 0,40, because series 2 is longer.

</details>

**Stuck?**

- You used the measured value instead of the range. In problem 104 the voltage is 0,46 V, but m uses $`U_D=1`$ V. (Problems 108 and 112 do it the other way. See [Mistakes in the materials](STUDY.md#mistakes-in-the-materials).)
- You used the `ln` key. ENOD needs `log`, base 10.
- V and µV mixed. Turn both into the same unit before dividing.
- The calculator has two standard deviations. Take the one with n − 1 (often called $`s_x`$ or $`\sigma_{n-1}`$).

**Done when:** you can explain to someone why 1000 readings give 1,5 more digits, and why they do nothing for the zero offset.

**Next:** read [lecture 08](<../originals/Meritve/1 Predavanja/08 - Lastnosti merilnih naprav.pdf>) p9–13 (the pictures show a signal with 8, 32 and 1024 steps) and lecture 03 p14–16. Then problems 102 and 104 with the solution covered, then 107 alone. After that 111, 108, 109, 113.

---

## Stage 7: measurement methods

[Recipe, problem table and traps](STUDY.md#stage-7-measurement-methods)

**In one sentence.** Instead of buying a better meter, you connect the circuit in a clever way so that the meter's error cancels, hardly matters, or the meter takes no current.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| deflection method | **odklonska metoda** | you read the result from what the meter shows |
| null method | **ničelna metoda** | you adjust the circuit until the meter shows 0 |
| comparison method | **primerjalna metoda** | compare the unknown with a known thing, same meter |
| differential method | **diferenčna metoda** | measure only the small difference from a known voltage |
| compensation method | **kompenzacijska metoda** | hold the source with an equal voltage, so no current flows |
| reference resistor | **referenčni upor, uporovni etalon**, $`R_N`$ | a resistor whose value you know very well |
| internal resistance | **notranja upornost** | the resistance hidden inside a source or a meter |
| precise | **natančna** | readings are close to each other |
| correct (true) | **pravilna** | the mean is close to the true value |
| accurate | **točna** | both at once |

**The idea.** A direct measurement has two enemies. The meter has its own error M ([lesson 1](#stage-1-one-instrument-type-b)). And it takes current from the source, so the voltage drops ([lesson 4](#stage-4-connecting-instruments)). Each method attacks one enemy.

*Method 1: comparison.* Imagine a kitchen scale that always shows 2% too much. Weigh two bags on it. Both numbers are wrong, but the **ratio** of the two is right, because the same factor 1,02 is above and below the line:

```math
\frac{1{,}02\cdot U_x}{1{,}02\cdot U_N}=\frac{U_x}{U_N}
```

The circuit: a current source $`I_0`$ sends the same current through the unknown $`R_x`$ and the known $`R_N`$. A switch moves the voltmeter from one to the other.

```text
  +-----------+--------o 1
  |           |              voltmeter V
  |         [ Rx ]           position 1: across Rx, shows Ux
 (I0)         |              position 2: across RN, shows UN
  |           +--------o
  |           |
  |         [ RN ]
  |           |
  +-----------+--------o 2
```

Ohm's law twice, with the same $`I_0`$: $`U_x=I_0R_x`$ and $`U_N=I_0R_N`$. Divide the first by the second, $`I_0`$ cancels, and you get $`R_x=R_N\dfrac{U_x}{U_N}`$.

The cancelling works only if the two readings are nearly equal, within about 1%. Far apart, the meter can have two different errors. What never cancels is the resolution Q, because each reading is rounded on its own. You read twice, so it counts twice:

```math
w(R_x)=\sqrt{w(R_N)^2+2\left(\frac{Q}{2\sqrt3\,U}\right)^2}
```

Here w is relative uncertainty (u divided by the value), $`w(R_N)=m_{R_N}/\sqrt3`$, where $`m_{R_N}`$ is the relative limit of error of the resistor, and U is the voltage you read.

There is also a **current** version. A voltage source is connected once to $`R_N`$ and once to $`R_x`$, with an ammeter in series. Now the voltage is the same: $`I_NR_N=I_xR_x`$, so $`R_x=R_NI_N/I_x`$. Note the ratio is upside down, because a larger resistor gets a **smaller** current.

*Method 2: differential.* A shelf is a little higher than a pole that is exactly 2 m long. Measure only the small piece above the pole and add 2 m. A bad ruler on a short piece makes a small error.

```text
        +-----( V )-----+        V shows only the difference UV
        |               |
      + |               | +
      ( Ux )          ( Ur )     Ux = Ur + UV
        |               |
        +---------------+
```

$`U_r`$ is the known reference voltage. The voltmeter's relative uncertainty enters with the weight $`U_V/U_x`$, which is tiny.

*Method 3: compensation (Lindeck-Rothe).* Two people push a door from both sides equally hard. The door doesn't move. Here two equal voltages push against each other, and no current flows through V.

```text
   +--[ Rx,0 ]--( V )--+--( A )--[ Rp ]--+
   |                   |                 |
 + |                 [ RN ]              | +
 ( Ux,0 )              |               ( Up )
   |                   |                 |
   +-------------------+-----------------+
```

On the left is the source you want to measure, $`U_{x,0}`$ with its internal resistance $`R_{x,0}`$. On the right, a helper source $`U_p`$ sends the current $`I_p`$ through $`R_N`$. You turn $`R_p`$ until V shows 0. Then the voltage on $`R_N`$ equals the unknown voltage: $`U_{x,0}=U_V+I_pR_N`$ with $`U_V=0`$. No current flows from the source, so nothing is lost on $`R_{x,0}`$. You didn't need to know $`R_{x,0}`$ at all.

**Do it with me 1: comparison with easy numbers.** $`R_N=100\ \Omega\,(1\pm10^{-4})`$. The voltmeter has Q = 0,1 mV and shows $`U_x=1{,}0050`$ V, $`U_N=1{,}0000`$ V.

1. Value: $`R_x=100\cdot1{,}0050/1{,}0000=100{,}50\ \Omega`$.
2. The readings differ by 0,5%. That is below 1%, so the meter's own error cancels.
3. The resistor: $`w(R_N)=10^{-4}/\sqrt3=5{,}77\cdot10^{-5}`$.
4. One reading: $`u_q=0{,}1\ \text{mV}/(2\sqrt3)=0{,}0289`$ mV. Relative to 1 V: $`2{,}89\cdot10^{-5}`$.
5. Combine, with the reading twice: $`w=\sqrt{(5{,}77\cdot10^{-5})^2+2(2{,}89\cdot10^{-5})^2}=7{,}07\cdot10^{-5}`$.
6. Back to ohms: $`u=100{,}50\cdot7{,}07\cdot10^{-5}=0{,}0071\ \Omega`$.

Result: $`R_x=100{,}5000\ \Omega`$, $`u=0{,}0071\ \Omega`$, n = 1.

**Do it with me 2: exam level, problem 119 (Zbirka p120).** Voltage comparison. $`U_N=9{,}124`$ V, $`U_x=9{,}214`$ V, $`R_N=2\ \text{k}\Omega`$, $`m_{R_N}=10^{-4}`$. Voltmeter: $`M_V=10^{-4}U+3\cdot10^{-4}U_D+3`$ dig, $`U_D=10`$ V, $`R_V=1\ \text{M}\Omega`$. Given: the systematic error of the method is $`e=(R_N-R_x)/(R_x+R_V)`$.

1. Value: $`R_x=2000\cdot9{,}214/9{,}124=2019{,}728\ \Omega`$.
2. Close enough? $`9{,}214/9{,}124=1{,}0099`$, about 1%. Yes. So throw away the long formula for $`M_V`$. It is there to test if you know this. Keep only the resolution. 1 dig is the last decimal place of 9,124 V, so 1 mV.
3. Resistor: $`10^{-4}/\sqrt3=5{,}774\cdot10^{-5}`$.
4. Reading: $`1\ \text{mV}/(2\sqrt3)=0{,}2887`$ mV. Divided by 9,214 V: $`3{,}133\cdot10^{-5}`$.
5. $`w=\sqrt{(5{,}774\cdot10^{-5})^2+2(3{,}133\cdot10^{-5})^2}=7{,}278\cdot10^{-5}`$.
6. The voltmeter also loads the resistors a little: $`e=(2000-2019{,}728)/(2019{,}728+10^6)=-1{,}97\cdot10^{-5}`$.
7. Is that negligible? The limit is $`w/10=0{,}73\cdot10^{-5}`$. The error is larger, so correct it: $`R_x=2019{,}728\cdot(1+1{,}97\cdot10^{-5})=2019{,}768\ \Omega`$. The sign is plus because e is negative: we measured too little.
8. $`u=7{,}278\cdot10^{-5}\cdot2019{,}77=0{,}147\ \Omega`$, rounded up 0,15 Ω.

Result: $`R_x=2019{,}77\ \Omega`$, $`u=0{,}15\ \Omega`$, n = 1. With the full meter spec for both readings you would get $`w\approx6{,}2\cdot10^{-4}`$, about 8 times worse. That is what the method gave you.

**Do it with me 3: differential, easy.** $`U_r=12{,}000`$ V with relative limit $`10^{-4}`$. The voltmeter shows $`U_V=60`$ mV and is poor: $`w(U_V)=1\%`$.

1. $`U_x=12{,}000+0{,}060=12{,}060`$ V.
2. Only plus, so add **absolute** u. Reference: $`u(U_r)=12\cdot10^{-4}/\sqrt3=0{,}693`$ mV. Voltmeter: $`0{,}01\cdot60=0{,}6`$ mV.
3. $`u=\sqrt{0{,}693^2+0{,}6^2}=0{,}92`$ mV. The same poor meter used directly on 12,06 V would give 120,6 mV.

**Do it with me 4: compensation, exam level, problem 120 (Zbirka p121).** A battery with $`R_{x,0}=100\ \text{m}\Omega`$. $`I_A=2{,}140`$ mA with $`w_I=0{,}3\%`$. $`R_N=2001{,}0\ \Omega`$ with $`w_R=0{,}05\%`$. The voltmeter shows 0 V with noise $`s=152`$ µV (standard deviation).

1. $`U_{x,0}=0+2{,}140\cdot10^{-3}\cdot2001{,}0=4{,}2821`$ V. The 100 mΩ is not used: no current, no drop.
2. The formula has a plus and a product. In partial derivatives ([lesson 3](#stage-3-indirect-measurement)) this gives three parts, all in volts:
   - null voltmeter: the derivative with respect to $`U_V`$ is 1, so the part is $`s=0{,}152`$ mV,
   - current: $`R_N\cdot u(I)=R_N\cdot I\cdot w_I=4{,}2821\cdot0{,}003=12{,}85`$ mV,
   - resistor: $`I\cdot u(R_N)=4{,}2821\cdot0{,}0005=2{,}14`$ mV.
3. $`u=\sqrt{0{,}152^2+12{,}85^2+2{,}14^2}=13{,}02`$ mV.

Result: $`U_{x,0}=4{,}282`$ V, $`u=13`$ mV, n = 1. The ammeter makes almost all of it. A better null voltmeter would change nothing.

**Your turn.**

1. Voltage comparison: $`R_N=1000\ \Omega\,(1\pm2\cdot10^{-4})`$, $`U_x=5{,}020`$ V, $`U_N=5{,}000`$ V, Q = 1 mV. Find $`R_x`$ and u.
2. Compensation: $`I=3{,}000`$ mA, $`w_I=0{,}1\%`$, $`R_N=500{,}0\ \Omega`$, $`w_R=0{,}02\%`$, noise $`s=0{,}4`$ mV. Find U and u. Is the noise negligible?
3. Differential: $`U_r=50`$ V with relative limit $`2\cdot10^{-4}`$, $`w(U_V)=5\cdot10^{-3}`$. How large may $`U_V`$ be, so that the voltmeter's part is at most 1/5 of the reference's part?

<details>
<summary>Answers</summary>

1. $`R_x=1004{,}00\ \Omega`$. $`w=\sqrt{(1{,}155\cdot10^{-4})^2+2(5{,}77\cdot10^{-5})^2}=1{,}414\cdot10^{-4}`$, so $`u=0{,}142\ \Omega`$, rounded up 0,15 Ω.
2. $`U=1{,}5000`$ V. Parts: 1,5 mV, 0,3 mV, 0,4 mV. $`u=1{,}58`$ mV, rounded 1,6 mV. The limit for the noise is $`\frac15\sqrt{1{,}5^2+0{,}3^2}=0{,}31`$ mV, so 0,4 mV is **not** negligible.
3. $`U_V\,w(U_V)\le\frac15\,U_r\,\frac{2\cdot10^{-4}}{\sqrt3}`$ gives $`U_V\le0{,}23`$ V. It is an upper limit, so round down.

</details>

**Stuck?**

- You put the full meter spec into a comparison of two nearly equal values. Check the distance first. Below 1%: resolution only. Above: full spec, twice (problem 117 shows both cases).
- You forgot the 2 in front of the resolution part. Two readings, two parts.
- You turned the current ratio the wrong way. Check: if $`I_x`$ is smaller, $`R_x`$ must be larger.
- You mixed up *natančna* and *pravilna*. In problem 114 the direct voltmeter has the smaller scatter (natančna), but it loads the source and shows too little. Compensation is the *pravilna* one.

**Done when:** on empty paper you can draw all three circuits and write under each one what it removes and what is left.

**Next:** read [lecture 06](<../originals/Meritve/1 Predavanja/06 - Merilne metode.pdf>) p2–9 and p18–19, and lecture 10 p65–68. Then, solution covered: 114, 123, 119. Then 117, 116, 120, 127. If you have time for only three, do 119, 116 and 120. Then test yourself with 118, 115, 126.

---

## Stage 8: static properties

[Recipe, problem table and traps](STUDY.md#stage-8-static-properties)

**In one sentence.** A sensor should give a straight line between input and output, and here you calculate how steep the line is and how far the real sensor bends away from it.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| characteristic | **karakteristika** | the curve of output against input |
| ideal (nominal) line | **nazivna karakteristika** | the straight line we pretend the sensor follows |
| sensitivity | **občutljivost**, S | how much the output changes per unit of input |
| linearity error | **pogrešek linearnosti**, $`E_l`$ | real value minus line value |
| nonlinearity | **nelinearnost**, n | the largest linearity error divided by the whole output range |
| sensor | **senzor** | turns something (temperature) into something electrical (resistance) |
| calibrated by comparison | **primerjalno umerjen** | checked against a better meter |

**The idea.** "Static" means you wait until the value stops changing. Time comes only in stage 10.

```text
 output R
   |                          * end
   |                     /  *
   |                 /    *
   |             /     *   <- El = largest distance
   |         /      *         between curve (*) and line (/)
   |     /     *
   | start *
   +--------------------------------- input t
```

The line is fixed by two points. Its steepness is rise divided by run:

```math
S=\frac{R_2-R_1}{t_2-t_1}\qquad R_n(t)=R_1+S\,(t-t_1)
```

$`R_1`$ is the output at the input $`t_1`$, $`R_2`$ at $`t_2`$. For a temperature sensor S has the unit Ω/°C. $`R_n`$ is the value on the line: start at $`R_1`$ and add S for every degree you go. Then

```math
E_l=R_{real}-R_n\qquad n=\frac{\lvert E_l\rvert_{max}}{R_{max}-R_{min}}
```

We divide by the whole **output** range, so n is a plain number, often given in percent. Careful: in this stage n is nonlinearity, not the number of readings.

**Do it with me 1: a small table.** A sensor gives 100, 108, 118, 130, 140 Ω at 0, 25, 50, 75, 100 °C. The line goes through the first and last point.

1. $`S=(140-100)/(100-0)=0{,}4`$ Ω/°C.
2. Line: $`R_n=100+0{,}4\,t`$.

| t / °C | R / Ω | $`R_n`$ / Ω | $`E_l`$ / Ω |
|---|---|---|---|
| 0 | 100 | 100 | 0 |
| 25 | 108 | 110 | −2 |
| 50 | 118 | 120 | −2 |
| 75 | 130 | 130 | 0 |
| 100 | 140 | 140 | 0 |

3. The largest size is 2 Ω. The output range is 140 − 100 = 40 Ω.
4. $`n=2/40=0{,}05=5\%`$.

Problem 68 is exactly this with ten rows. There $`S=37{,}29`$ Ω/°C, the largest error is −1619 Ω at 40 °C, and $`n=1619/6712=0{,}241`$, which is 24,1%. Problem 77 has one twist: the line goes through two inner points (1 V and 8 V), so the ends (0 V and 9 V) also have errors. You still divide by the whole output range.

**Do it with me 2: exam level, problem 78 (Zbirka p79).** There is no table, only a formula: $`R_t=R_0e^{-\beta t}`$ with $`R_0=25`$ kΩ, $`\beta=0{,}04`$ 1/°C, for t from 25 °C to 50 °C. The line goes through both ends. Find n.

*Why we need a derivative.* $`E_l`$ starts at 0, goes away from 0 and comes back to 0. At its farthest point it is flat, so its slope is 0. The derivative **is** the slope. So: derivative = 0.

1. Ends. $`R(25)=25e^{-1}=9{,}1970`$ kΩ. $`R(50)=25e^{-2}=3{,}3834`$ kΩ.
2. Output range: $`3{,}3834-9{,}1970=-5{,}8136`$ kΩ. It falls, so S is negative: $`S=-5{,}8136/25=-0{,}232544`$ kΩ/°C.
3. Error: $`E_l(t)=R_0e^{-\beta t}-\left[R(25)+S(t-25)\right]`$.
4. Derivative. The derivative of $`e^{-\beta t}`$ is $`-\beta e^{-\beta t}`$. The constant R(25) disappears. $`S(t-25)`$ becomes S. So:

```math
-\beta R_0e^{-\beta t}-S=0\quad\Rightarrow\quad e^{-\beta t}=\frac{-S}{\beta R_0}=\frac{0{,}232544}{0{,}04\cdot25}=0{,}232544
```

5. Use ln on both sides to free t: $`-0{,}04\,t=\ln0{,}232544=-1{,}45867`$, so $`t=36{,}47`$ °C. It lies between 25 and 50. Good.
6. Sensor there: $`25\cdot0{,}232544=5{,}8136`$ kΩ. (The same digits as the range in step 2, only because here 0,04 · 25 = 1. It is not a rule.)
7. Line there: $`9{,}1970-0{,}232544\cdot(36{,}467-25)=6{,}5304`$ kΩ.
8. $`E_l=5{,}8136-6{,}5304=-0{,}7168`$ kΩ.
9. $`n=0{,}7168/5{,}8136=0{,}1233=12{,}3\%`$.

The printed solution writes 3,33834 kΩ for R(50). The right value is 3,38338 kΩ, and the rest of the solution uses the right one.

**Two smaller types.**

*The reference meter also has an error (problem 66, Zbirka p67).* The true voltage is not what the reference shows, but $`U_{ref}-E_{ref}`$. So $`E=U_i-(U_{ref}-E_{ref})=U_i-U_{ref}+E_{ref}`$. Row 2 of the table: $`1-1{,}03+0{,}01=-0{,}02`$ V. That turns out to be the largest size, and $`n=0{,}02/5=0{,}4\%`$.

*Resistor in parallel (problem 70, Zbirka p71).* A sensor goes from 1000 Ω to 1600 Ω over 100 °C, so $`S_1=6`$ Ω/°C. Put 1300 Ω in parallel. Calculate the parallel value at both ends: $`\frac{1000\cdot1300}{1000+1300}=565{,}22\ \Omega`$ and $`\frac{1600\cdot1300}{1600+1300}=717{,}24\ \Omega`$. Then $`S_2=(717{,}24-565{,}22)/100=1{,}52`$ Ω/°C, about 4 times less. You lose sensitivity, but the curve becomes straighter.

**Your turn.**

1. A pressure sensor gives 0, 11, 22, 31, 40 mV at 0, 1, 2, 3, 4 bar. Line through the ends. Find S and n.
2. A 10 V voltmeter shows $`U_i`$ = 0, 5, 10 V. The reference shows 0,02; 5,06; 9,98 V and has the errors $`E_{ref}`$ = +0,02; +0,02; −0,02 V. Find E in every row and n.
3. A sensor follows $`y=x^2`$ for x from 0 to 4. Line through the ends. Find n with the derivative.

<details>
<summary>Answers</summary>

1. S = 10 mV/bar. Errors 0, 1, 2, 1, 0 mV. $`n=2/40=5\%`$.
2. E = 0; −0,04; 0 V. $`n=0{,}04/10=0{,}4\%`$.
3. Line $`y=4x`$. $`E_l=x^2-4x`$, derivative $`2x-4=0`$, x = 2, $`E_l=-4`$. $`n=4/16=25\%`$.

</details>

**Stuck?**

- You drew the line through the first and last point without reading the text. Problem 77 uses 1 V and 8 V, problem 79 uses 0 °C and 80 °C.
- You divided by the input range (degrees). Nonlinearity uses the **output** range.
- You trusted only the derivative. It finds the largest error inside. If the line doesn't go through an end, check that end too. In 79 the winner is the end: 29,43 Ω against 21,41 Ω.
- You rounded S too early. $`E_l`$ is a small difference of two large numbers, so keep 5 or 6 digits until the end.

**Done when:** you get 12,3% in problem 78 from an empty page, and can say why you set the derivative to 0.

**Next:** read [lecture 08](<../originals/Meritve/1 Predavanja/08 - Lastnosti merilnih naprav.pdf>) p29–33 and p40. Pages 34–39 show a better line (least squares): know the idea, don't learn the formulas now. Then 68, 66, 78, 70 with the solution covered, and 77, 75, 79, 76 alone.

---

## Stage 9: bridges

[Recipe, problem table and traps](STUDY.md#stage-9-bridges)

**In one sentence.** A bridge is four resistors connected so that the meter shows 0 when they match, and that makes very small changes of resistance visible, for example in scales and temperature sensors.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| bridge | **mostič** | two voltage dividers side by side with a meter between them |
| supply voltage | **napajalna napetost**, $`U_0`$ | the source that feeds the bridge |
| diagonal voltage | **diagonalna napetost**, $`U_5`$ | the voltage between the two middle points |
| balanced | **uravnovešen, v ravnovesju** | $`U_5=0`$ |
| null indicator | **ničelni indikator**, N | a sensitive meter that only has to show if it is 0 |
| quarter bridge | **četrtinski mostič** | one of the four resistors changes |
| half bridge | **polovični mostič** | two neighbours change, in opposite directions |
| two-quarter bridge | **dvočetrtinski mostič** | two diagonal ones change, in the same direction |
| full bridge | **polni mostič** | all four change |

**The idea.** A resistor goes from 1000 Ω to 1001 Ω. On an ohmmeter that is a small change of a large number. It is easier to see if the large number is taken away. The bridge does that: it subtracts two voltages that are almost equal.

```text
        +-------------+-------------+
        |             |             |
        |           [ R1 ]        [ R3 ]
      + |             |             |
      ( U0 )        A o----( V )----o B      U5 = UB - UA
        |             |             |
        |           [ R2 ]        [ R4 ]
        |             |             |
        +-------------+-------------+
```

Left and right are two voltage dividers ([lesson 0](#stage-0-maths-and-circuits)). The lower resistor gets its share of $`U_0`$:

```math
U_A=U_0\frac{R_2}{R_1+R_2}\qquad U_B=U_0\frac{R_4}{R_3+R_4}
```

Subtract them. Put both fractions over one common denominator:

```math
U_5=U_0\,\frac{R_4(R_1+R_2)-R_2(R_3+R_4)}{(R_1+R_2)(R_3+R_4)}=U_0\,\frac{R_1R_4-R_2R_3}{(R_1+R_2)(R_3+R_4)}
```

The two $`R_2R_4`$ parts cancel. From this one formula you get everything:

- **Balance.** $`U_5=0`$ when the top is 0: $`R_1R_4=R_2R_3`$. Multiply across the diagonals. $`U_0`$ isn't in it, so the supply doesn't have to be exact.
- **Quarter bridge.** All are R, only $`R_1`$ becomes $`R+\Delta R`$ ($`\Delta R`$ is the change, in Ω). The top is $`(R+\Delta R)R-R^2=R\,\Delta R`$. The bottom is $`(2R+\Delta R)\,2R`$. Divide both by R:

```math
U_5=U_0\frac{\Delta R}{2(2R+\Delta R)}\approx\frac{U_0}{4}\,\frac{\Delta R}{R}
```

The right side is the simple version. It is good when $`\Delta R`$ is small next to 2R, because then you can forget it in the bottom. If two resistors help, the output doubles, and if all four help, it is four times larger.

**Do it with me 1: balance and a small change.**

*a) Balance.* $`R_2=120\ \Omega`$, $`R_3=470\ \Omega`$, $`R_4=100\ \Omega`$. What is $`R_1`$? From $`R_1R_4=R_2R_3`$: $`R_1=120\cdot470/100=564\ \Omega`$.

*b) Small change.* $`U_0=5`$ V, three resistors 1000 Ω, and $`R_1=1010\ \Omega`$.

1. $`U_A=5\cdot1000/2010=2{,}48756`$ V.
2. $`U_B=5\cdot1000/2000=2{,}50000`$ V.
3. $`U_5=2{,}50000-2{,}48756=0{,}01244`$ V = 12,44 mV.
4. Simple formula: $`\frac54\cdot\frac{10}{1000}=0{,}0125`$ V = 12,5 mV. Only 0,5% away, and much faster.

**Do it with me 2: exam level, problem 137 (Zbirka p138).** Quarter bridge with 1 kΩ resistors. The voltmeter has a resolution of 1 mV. The resistance changes in steps of 20 Ω, up to 100 Ω. What supply voltage do you need to see every step?

1. What does "see" mean? One step of 20 Ω must move the display by at least 1 digit, so by 1 mV.
2. Simple formula with $`\Delta R=20\ \Omega`$: $`U_5=\dfrac{U_0}{4}\cdot\dfrac{20}{1000}`$.
3. Turn it around for $`U_0`$: multiply by 4, divide by 20/1000.

```math
U_0=4\cdot1\ \text{mV}\cdot\frac{1000}{20}=200\ \text{mV}=0{,}2\ \text{V}
```

4. Now the better answer. The real curve gets flatter for large $`\Delta R`$, so the hardest step is the last one, 80 Ω to 100 Ω. Use the exact formula at both ends:
   - at 100 Ω: $`U_5/U_0=100/(2\cdot2100)=0{,}0238095`$,
   - at 80 Ω: $`U_5/U_0=80/(2\cdot2080)=0{,}0192308`$,
   - the difference is 0,0045788.
5. $`U_0=1\ \text{mV}/0{,}0045788=218{,}4`$ mV. The printed solution gives this number in its last line.

**Two smaller types.**

*Nonlinearity of a bridge (problem 140, Zbirka p141).* The bridge is fed from a **current** source $`I_0`$, so the bottom of the formula changes to the sum of all four: $`U_5=I_0\dfrac{R_1R_4-R_2R_3}{R_1+R_2+R_3+R_4}`$. For a quarter bridge the exact value is $`I_0\dfrac{R\,\Delta R}{4R+\Delta R}`$ and the ideal line is $`I_0\dfrac{\Delta R}{4}`$. The relative error is exact value divided by line value, minus 1. $`I_0\,\Delta R`$ cancels, then divide top and bottom by R:

```math
e=\frac{4}{4+\Delta R/R}-1
```

The problem allows 2%. For a positive change e is negative, so set $`e=-0{,}02`$: $`4+\Delta R/R=4/0{,}98=4{,}0816`$, so $`\Delta R/R`$ may go up to about 0,081. With a negative change the limit is a little smaller, 0,078. The printed solution gives only 0,081. The other three bridges are exactly linear with a current source.

*Bridge with two sources (problem 122, Zbirka p123).* $`U_1`$ drives a current through the known $`R_n`$, $`U_2`$ through the unknown $`R_x`$, and the voltmeter sits in the middle. At balance both currents are equal: $`U_1/R_n=U_2/R_x`$, so $`R_x=R_nU_2/U_1=1\cdot2/1=2`$ kΩ. In problem 139 the drawing is the other way round ($`R_x`$ is next to $`U_1`$), so there $`R_x=R_NU_1/U_2`$. Always write the two currents from the drawing. Don't learn the final formula by heart.

**Your turn.**

1. $`R_2=200\ \Omega`$, $`R_3=150\ \Omega`$, $`R_4=100\ \Omega`$. Which $`R_1`$ balances the bridge?
2. A strain gauge (it changes resistance when stretched) has R = 350 Ω and changes by 0,7 Ω. Quarter bridge, $`U_0=10`$ V. Find $`U_5`$. What would a full bridge give?
3. Quarter bridge, $`U_0=5`$ V, $`\Delta R/R=0{,}05`$. Calculate $`U_5`$ with the simple and the exact formula. How many percent is the exact value below the simple one?

<details>
<summary>Answers</summary>

1. $`R_1=200\cdot150/100=300\ \Omega`$.
2. $`\frac{10}{4}\cdot\frac{0{,}7}{350}=5`$ mV. Full bridge: four times more, 20 mV.
3. Simple: 62,5 mV. Exact: $`5\cdot0{,}05/(2\cdot2{,}05)=60{,}98`$ mV. That is 2,4% below.

</details>

**Stuck?**

- You multiplied the wrong pairs. $`R_1`$ and $`R_4`$ are on one diagonal, $`R_2`$ and $`R_3`$ on the other. Check the drawing in the problem, because the numbering can be different.
- You used the whole R instead of the change. The output depends on $`\Delta R/R`$.
- The minus sign. $`U_5`$ changes sign if you swap the meter's wires. For size and resolution it doesn't matter.
- Voltage source or current source? Look at the supply before choosing the exact formula.

**Done when:** you can start from the drawing, write the two dividers and reach $`U_5\approx\frac{U_0}{4}\frac{\Delta R}{R}`$ without looking.

**Next:** read [lecture 10](<../originals/Meritve/1 Predavanja/10 - Zajem in priprava tokovnih signalov, mostič, kompenzator.pdf>) p34, p45–56 and p63. Lecture 10 p69–70 is problem 137 again. Then 137, 67 and 122 with the solution covered, then 138, 69, 140 and 139 alone.

---

## Stage 10: dynamics, 1st order

[Recipe, problem table and traps](STUDY.md#stage-10-dynamics-1st-order)

**In one sentence.** Every instrument needs time to react, and this stage tells you how long you must wait and how fast a signal may change before the instrument starts to show the wrong value.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| first order element | **člen 1. reda** | a device that reacts like one resistor and one capacitor |
| time constant τ (tau) | **časovna konstanta** | the one number that says how slow it is, in seconds |
| step | **stopnica** | a sudden jump of the input |
| response time $`T_a`$ | **odzivni čas** | time until the output stays close enough to the final value |
| rise time $`T_r`$ | **dvižni čas** | time to go from 10% to 90% of the jump |
| dynamic error | **dinamični pogrešek** | output minus input because the output is late |
| cutoff frequency $`f_m`$ | **mejna frekvenca** | the frequency where the size falls to 0,707, also called the 3 dB frequency |
| bandwidth B | **pasovna širina** | the range of frequencies that pass. Here from 0 to $`f_m`$, so $`B=f_m`$ |
| phase shift φ | **fazni zamik** | how late a sine wave is, as an angle |
| in series, in a chain | **zaporedno, v kaskadi** | one element after another |

**The idea.**

*The capacitor.* A capacitor (**kondenzator**) is like a small bucket for charge. Its size is the capacitance C, in farads (F). When it is empty its voltage is 0. To raise its voltage you must fill it, and filling takes time. The resistor R is the narrow pipe that fills it.

```text
 input u1 o----[ R ]----+-----o output u2
                        |
                      -----
                      ----- C
                        |
          o-------------+-----o
```

*Filling.* Connect $`U_0=10`$ V at time 0. At first the gap between input and output is large, so a large current flows and $`u_2`$ rises fast. When $`u_2`$ gets closer to 10 V, the gap is smaller, the current is smaller, and the rise gets slower. The result is

```math
u_2=U_0\left(1-e^{-t/\tau}\right),\qquad \tau=RC
```

Here t is the time since the jump and τ = R·C in seconds (ohm times farad is a second). The part $`e^{-t/\tau}`$ is the **gap that is still left**. After each τ the gap is only 37% of what it was.

| Time | 1τ | 2τ | 3τ | 4τ | 5τ |
|---|---|---|---|---|---|
| Reached | 63% | 86% | 95% | 98% | 99,3% |
| Gap left | 37% | 14% | 5% | 2% | 0,7% |

*A sine at the input.* A slow sine gives the bucket time to follow. A fast sine turns around before the bucket is full, so the output is **smaller** and **later**. To calculate that, we need one tool.

*The tool j.* Engineers write two numbers that stand at a right angle as one: $`a+jb`$ means "go a to the right, then b up". The letter j only says "this part is turned by 90°".

```text
          /|
  size   / |
        /  | b            size  = sqrt(a^2 + b^2)     (Pythagoras)
       /   |              angle = arctan(b/a)
      /____|
        a
```

For a sine with frequency f (in Hz) we use $`\omega=2\pi f`$ (omega, in rad/s). A capacitor then acts like a "resistance" $`\frac{1}{j\omega C}`$. High frequency makes it small. Now the circuit is a voltage divider from stage 0:

```math
\frac{U_2}{U_1}=\frac{\frac{1}{j\omega C}}{R+\frac{1}{j\omega C}}=\frac{1}{1+j\omega RC}=\frac{1}{1+j\omega\tau}
```

In the second step we multiplied top and bottom by $`j\omega C`$. The bottom is "1 to the right, ωτ up". Its size is $`\sqrt{1+(\omega\tau)^2}`$ and its angle is $`\arctan(\omega\tau)`$. We divide by it, so the size goes to the bottom and the angle gets a minus:

```math
\text{size}=\frac{1}{\sqrt{1+(\omega\tau)^2}},\qquad \varphi=-\arctan(\omega\tau)
```

The special point is $`\omega\tau=1`$. There the size is $`1/\sqrt2=0{,}707`$ and the angle is −45°. This frequency is the cutoff frequency: $`2\pi f_m\tau=1`$, so $`f_m=\frac{1}{2\pi\tau}`$. Then ωτ is the same as $`f/f_m`$, which is easier to use.

So τ and $`f_m`$ are the same information. If you know one, you know everything.

**Do it with me 1: one RC circuit, every number.** R = 10 kΩ, C = 100 nF.

1. Time constant: $`\tau=RC=10\cdot10^3\cdot100\cdot10^{-9}=10^{-3}`$ s = 1 ms.
2. Cutoff frequency: $`f_m=\frac{1}{2\pi\cdot0{,}001}=159`$ Hz.
3. Time to reach 95% (5% gap): $`e^{-t/\tau}=0{,}05`$. Take ln of both sides, because ln undoes e: $`-t/\tau=\ln0{,}05=-3{,}00`$. So $`T_a=3{,}00\,\tau=3{,}00`$ ms.
4. Time to reach 99% (1% gap): $`\ln0{,}01=-4{,}61`$, so 4,61 ms.
5. Rise time: $`T_r=2{,}2\,\tau=2{,}2`$ ms. (It is τ·ln 9, because the gap falls from 0,9 to 0,1, which is 9 times.)
6. Size at 318 Hz, which is $`2f_m`$: $`\frac{1}{\sqrt{1+2^2}}=0{,}447`$. Phase: $`-\arctan2=-63{,}4°`$.

**Do it with me 2: exam level, problem 99 (Zbirka p100).** A voltmeter with $`f_m=300`$ Hz and $`M_U=\pm(0{,}2\%\,U+0{,}1\%\,U_D)`$, $`U_D=1{,}100`$ V, measures this signal. Can it measure both levels so that the dynamic error is negligible?

```text
 u/V
 1    |________          ________
      |        |        |
 0,25 |        |________|
      +--------+--------+-------- t/ms
      0        6        10
```

1. Time constant: $`\tau=\frac{1}{2\pi\cdot300}=530{,}5`$ µs = 0,5305 ms.
2. We need the limit u/10 (rule 5: a systematic error is negligible below one tenth of u). Stage 1: $`u=M/\sqrt3`$.
   - Upper level, U = 1 V: $`M=0{,}002\cdot1+0{,}001\cdot1{,}1=0{,}0031`$ V, so $`u=1{,}790`$ mV and $`u/10=0{,}1790`$ mV.
   - Lower level, U = 0,25 V: $`M=0{,}002\cdot0{,}25+0{,}001\cdot1{,}1=0{,}0016`$ V, so $`u=0{,}924`$ mV and $`u/10=0{,}0924`$ mV.
3. Jump: the voltage jumps by $`1-0{,}25=0{,}75`$ V, up and also down. The gap at the start is the jump, not the level.
4. Condition: gap left ≤ u/10, so $`0{,}75\cdot e^{-t/\tau}\le u/10`$.
5. Solve for t. Divide by 0,75, take ln, multiply by −τ (the minus turns ≤ into ≥): $`t\ge-\tau\ln\frac{u/10}{0{,}75}`$.
   - Upper: $`\frac{0{,}1790\cdot10^{-3}}{0{,}75}=2{,}386\cdot10^{-4}`$, ln is −8,341, so $`t\ge4{,}42`$ ms.
   - Lower: $`\frac{0{,}0924\cdot10^{-3}}{0{,}75}=1{,}232\cdot10^{-4}`$, ln is −9,002, so $`t\ge4{,}78`$ ms.
6. Compare with the drawing. The upper level lasts 6 ms, and 4,42 < 6, so yes. The lower level lasts 4 ms, and 4,78 > 4, so no.

Answer: only the upper level can be measured with a negligible dynamic error.

**Do it with me 3: the frequency version, problem 80 (Zbirka p81).** A resistor standard has τ = 25 ns. Up to which frequency is its value wrong by at most $`10^{-4}`$ and its phase by at most 1°?

1. Size condition: $`\frac{1}{\sqrt{1+(\omega\tau)^2}}=1-10^{-4}=0{,}9999`$.
2. Turn both sides over and square: $`1+(\omega\tau)^2=\frac{1}{0{,}9999^2}`$. So $`\omega\tau=\sqrt{\frac{1}{0{,}9999^2}-1}=0{,}014143`$.
3. $`f=\frac{0{,}014143}{2\pi\cdot25\cdot10^{-9}}=90{,}04`$ kHz.
4. Phase condition: $`\omega\tau=\tan1°`$, so $`f=\frac{\tan1°}{2\pi\cdot25\cdot10^{-9}}=111{,}1`$ kHz.
5. Both must be true, so take the smaller one: **90,04 kHz**.

The same step 2 converts a cutoff "for a 1% drop" into the normal one. With $`f/f_m=\sqrt{\frac{1}{0{,}99^2}-1}=0{,}1425`$ you get $`f_m=f_{1\%}/0{,}1425`$. For $`f_{1\%}=1`$ kHz that is 7,02 kHz.

**Your turn.**

1. R = 20 kΩ, C = 100 nF. Find τ, $`f_m`$ and the response time to 5%.
2. A first order element has $`f_m=1`$ kHz. (a) Find size and phase at 500 Hz. (b) What is the highest frequency if the size may fall by at most 2% and the phase by at most 5°?
3. A voltmeter has $`M_U=\pm(0{,}1\%\,U+0{,}1\%\,U_D+2\text{ dig})`$, $`U_D=10`$ V, 1 dig = 1 mV, $`f_m=50`$ Hz. You switch it from 2 V to 5 V. How long must you wait?

<details>
<summary>Answers</summary>

1. τ = 2 ms, $`f_m=79{,}6`$ Hz, $`T_a=3{,}00\,\tau=5{,}99`$ ms.
2. (a) $`f/f_m=0{,}5`$: size 0,894, phase −26,6°. (b) Size: $`1000\cdot\sqrt{1/0{,}98^2-1}=203`$ Hz. Phase: $`1000\cdot\tan5°=87{,}5`$ Hz. Take the smaller: 87,5 Hz.
3. M = 5 + 10 + 2 = 17 mV, u = 9,81 mV, u/10 = 0,981 mV. Jump = 3 V. $`\tau=3{,}183`$ ms. $`t\ge-\tau\ln(0{,}981\cdot10^{-3}/3)=25{,}5`$ ms.

</details>

**Stuck?**

- Using the final voltage instead of the **jump**. From 2 V to 5 V the jump is 3 V. (Problem 86 in the Zbirka does it the other way, see [mistakes](STUDY.md#mistakes-in-the-materials).)
- Calculator in the wrong mode. For "1°" use DEG, for "0,01 rad" use RAD.
- Forgetting 2π: $`\omega=2\pi f`$. If your answer is about 6 times wrong, this is why.
- Two elements in a row: you add $`1/f^2`$, not f: $`\frac{1}{f_{ms}^2}=\frac{1}{f_{m1}^2}+\frac{1}{f_{m2}^2}`$, where $`f_{ms}`$ is the cutoff of both together. The result is always **lower** than the lowest of the two. Rise times add as squares. The $`1/f^2`$ rule is an approximation, but it is the one the lectures and solutions use.

**Done when:** I give you only $`f_m=1`$ kHz and you can write τ, the 1% response time, the rise time and the size at 2 kHz without notes (0,159 ms, 0,733 ms, 0,35 ms, 0,447).

**Next:** read L08 p42 to 66. Then problem 80 (Zbirka p81) and 82 (p83) with the solution covered, then 99 (p100) again alone. After that follow the table in STUDY from 10a to 10g.

---

## Stage 11: operating conditions

[Recipe, problem table and traps](STUDY.md#stage-11-operating-conditions)

**In one sentence.** The maker promises the accuracy only for normal conditions, and this stage tells you how much worse the instrument may be when it is too hot, too cold or the frequency is wrong.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| influence quantity | **vplivna veličina** | something you don't measure but that changes the reading, for example temperature |
| reference range | **referenčno območje** | conditions where the normal limit M is valid |
| nominal range of use | **nazivno območje uporabe** | wider conditions where you may still use it, but it may be worse |
| change of reading | **sprememba kazanja** | how much the reading may move outside the reference range, limit $`M_0`$ |
| temperature coefficient | **temperaturni koeficient** | extra error limit for each °C outside the reference range |
| correction table | **korekcijska tabela** | list of corrections k, in % |

**The idea.** Think of three zones on a line.

```text
      may be worse    |   normal    |     may be worse
   M + M0             |   only M    |     M + M0
 ---[20 Hz----------[40 Hz-------100 Hz]-------------500 Hz]---
     nominal range     reference range      nominal range
```

This is written in short as f = (20 … **40 … 100** … 500) Hz. The two middle numbers are the reference range. The two outer numbers are the nominal range.

Inside the middle, the limit of error is M, as in stage 1. Outside it, you add an extra limit $`M_0`$. How big is $`M_0`$?

| What you are told | $`M_0`$ |
|---|---|
| only the ranges | $`M_0=M`$, so the limit doubles |
| a temperature coefficient | coefficient × number of °C **outside the edge** |
| ranges and a correction table | first correct the reading with the value at the edge, then use only $`M_0=M`$ |

Both are limits (worst cases) from the same instrument, so you add them directly, and only then divide:

```math
u=\frac{M+M_0}{\sqrt3}
```

**Do it with me 1: too high frequency, no table.** An analog voltmeter of class 0,5 has the range 100 V and f = (20 … 45 … 65 … 400) Hz. It shows 80,0 V at 200 Hz.

1. Is 200 Hz in the middle? The middle is 45 to 65 Hz. No. It is between 65 and 400 Hz, so we are in the nominal range.
2. Normal limit: $`M=\frac{0{,}5}{100}\cdot100\text{ V}=0{,}5`$ V.
3. Only the ranges are given, so $`M_0=M=0{,}5`$ V.
4. Total limit: 0,5 + 0,5 = 1,0 V.
5. $`u=1{,}0/\sqrt3=0{,}577`$ V. Full result: U = 80,0 V, u = 0,58 V, n = 1. (We left out the reading resolution here.)

**Do it with me 2: exam level, problem 62 (Zbirka p63).** A digital ammeter shows I = 14,14 mA at 40 °C. $`M_I=\pm(0{,}25\%\,I+2\text{ dig})`$. Reference range 23 °C ± 5 °C, nominal range 0 °C to 55 °C. Temperature coefficient $`\pm(0{,}025\%\,I+2\text{ dig})`$ per °C. Give the full result.

1. One digit is the last decimal place of 14,14 mA: 0,01 mA. So 2 dig = 0,02 mA.
2. Normal limit: $`M=0{,}0025\cdot14{,}14+0{,}02=0{,}05535`$ mA.
3. Edge of the reference range: 23 + 5 = 28 °C. We are at 40 °C, so 40 − 28 = **12 °C** outside.
4. Extra limit for 1 °C: $`0{,}00025\cdot14{,}14+0{,}02=0{,}023535`$ mA.
5. For 12 °C: $`M_0=12\cdot0{,}023535=0{,}2824`$ mA. This is five times bigger than M. Temperature decides everything here.
6. Together: $`M+M_0=0{,}3378`$ mA.
7. $`u=0{,}3378/\sqrt3=0{,}195`$ mA, rounded up to 0,20 mA.

Result: I = 14,14 mA, u(I) = 0,20 mA, n = 1.

**The version with a table, problem 59b (Zbirka p60).** A class 0,2 voltmeter with range 120 V shows 110,35 V at 400 Hz. The reference range is 40 to 100 Hz. The table says k = −0,15% at 100 Hz.

1. We left the reference range at its upper edge, 100 Hz. Take the correction there: −0,15%.
2. Correct first, multiply by 1 + k: $`110{,}35\cdot(1-0{,}0015)=110{,}18`$ V.
3. The error at the edge is now known and removed. Only the extra $`M_0=\frac{0{,}2}{100}\cdot120=0{,}24`$ V is left.
4. $`u=0{,}24/\sqrt3=0{,}139`$ V, rounded up to 0,14 V. Without the table it would be 0,28 V, twice as much.

**Your turn.**

1. A voltmeter has $`M_U=\pm(0{,}1\%\,U+0{,}1\%\,U_D)`$, $`U_D=300`$ V, f = (20 … 40 … 100 … 500) Hz. It shows 230,0 V at 30 Hz. (a) Find u. (b) Now you also have a table with k = +0,05% at 40 Hz. Find the value and u.
2. A digital voltmeter shows 50,00 V at 10 °C. $`M_U=\pm(0{,}2\%\,U+2\text{ dig})`$, reference 23 °C ± 5 °C, coefficient $`\pm(0{,}02\%\,U+1\text{ dig})`$ per °C. Find u.
3. A voltmeter reaches 95% after a step in 20 µs (first order). Its limit near full range is m = 0,5%. Up to which frequency is its reference range, and up to which its nominal range, if only the dynamics count?

<details>
<summary>Answers</summary>

1. (a) M = 0,53 V, doubled 1,06 V, u = 0,612 V, rounded up 0,62 V. (b) Value $`230{,}0\cdot1{,}0005=230{,}12`$ V, $`u=0{,}53/\sqrt3=0{,}306`$ V, rounded up 0,31 V.
2. M = 0,10 + 0,02 = 0,12 V. Lower edge is 18 °C, so 8 °C outside. $`M_0=8\cdot(0{,}01+0{,}01)=0{,}16`$ V. $`u=0{,}28/\sqrt3=0{,}162`$ V, rounded up 0,17 V.
3. 5% gap left after 20 µs: $`e^{-20/\tau}=0{,}05`$, so $`\tau=20/\ln20=6{,}68`$ µs, $`f_m=23{,}84`$ kHz. Reference: the size may fall to 0,995, so $`f=f_m\sqrt{1/0{,}995^2-1}=2{,}39`$ kHz. Nominal: twice the limit, 0,990, so 3,40 kHz.

</details>

**Stuck?**

- Counting degrees from 23 °C. Count from the **edge**, 28 °C or 18 °C.
- Adding M and $`M_0`$ as squares. They add directly.
- Multiplying only the % part by the degrees. The digits in the coefficient are multiplied too.
- Changing the reading because of the temperature coefficient. It is not a correction, it only makes the limit larger (L08 p27 says this too).

**Done when:** you see "23 °C ± 5 °C, used at 3 °C" and say "15 °C outside" without thinking.

**Next:** L08 p21 to 27. Redo the lecture example on p27 alone (answer: total limit 2,32 V). Then problems 59 and 62 (Zbirka p60, p63), then 60 and 64. Problem 63 (p64) needs stage 10.

---

## Stage 12: AC signals

[Recipe, problem table and traps](STUDY.md#stage-12-ac-signals)

**In one sentence.** When a voltage changes all the time, one number can't describe it, so meters show a kind of average, and different meters show different ones.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| period T | **perioda** | time of one repetition, $`T=1/f`$ |
| peak value û | **temenska vrednost** | the largest value |
| peak to peak $`u_{pp}`$ | **od vrha do vrha** | largest minus smallest value |
| mean value $`\bar u`$, $`U_0`$ | **srednja vrednost, enosmerna komponenta** | ordinary average over one period, the DC part |
| RMS value U | **efektivna vrednost** | the DC voltage that heats a resistor equally |
| true RMS | **prava efektivna vrednost** | the meter really calculates RMS |
| rectified mean $`U_r`$ | **srednja vrednost usmerjene napetosti** | average after the negative parts are turned up |
| form factor F | **oblikovni faktor** | $`F=U/U_r`$, for a sine 1,111 |
| duty cycle D | **delovni cikel** | part of the period when the pulse is on |
| DC blocked, AC input | **blokirana enosmerna komponenta, vhod AC** | the meter removes the mean first |

**The idea.**

*What an integral is.* The sign $`\int_0^T u\,dt`$ means only "the area under the curve u from time 0 to time T". For rectangles you don't need any rules: area = height × width. Parts below zero count as negative.

*Mean value* = area divided by T. Imagine the signal is sand in a box. Shake it flat. The height is the mean:

```math
\bar u=\frac1T\int_0^T u\,dt
```

*RMS.* The heat in a resistor depends on $`u^2`$, so both +5 V and −5 V heat. RMS means three steps, done from the inside out: **square** the signal, take the **mean**, take the **root**.

```math
U=\sqrt{\frac1T\int_0^T u^2\,dt}
```

*Two areas that are not rectangles.*

- The area under $`x^2`$ from 0 to a is $`a^3/3`$. So a ramp from 0 to û has mean square $`\hat u^2/3`$ and RMS $`\hat u/\sqrt3`$. This is also where $`M/\sqrt3`$ in stage 1 comes from.
- The mean of $`\sin^2`$ over whole periods is ½. Reason: $`\sin^2+\cos^2=1`$ always, and both have the same shape, only moved. So they share the 1 equally. That gives the RMS of a sine: $`\hat u/\sqrt2=0{,}707\,\hat u`$.

*Parts add as squares.* If a signal is a DC part plus sines with different frequencies, then $`U=\sqrt{U_0^2+U_1^2+U_2^2+\dots}`$, where each one is an RMS value.

*The cheap meter.* A rectifier meter measures the rectified mean $`U_r`$ and multiplies it by 1,111. For a sine the rectified mean is $`2\hat u/\pi`$ (L09 p15), so 1,111 gives the right RMS: $`\frac{\hat u/\sqrt2}{2\hat u/\pi}=1{,}111`$. For every other shape it is wrong.

**Do it with me 1: one pulse, four meters (L09 p7 to 10).**

```text
 u/V
 10 |__                __
    |  |              |  |
  0 +--+--------------+--+----- t/ms
    0  1              4  5
```

T = 4 ms, the pulse lasts 1 ms, so $`D=\frac14=0{,}25`$.

1. Mean: area = 10 V · 1 ms = 10 V·ms. Divide by 4 ms: **2,5 V**.
2. True RMS of everything. Square: 100 V² for 1 ms, then 0. Mean: 100·1/4 = 25 V². Root: **5,00 V**.
3. True RMS with the DC blocked. First subtract the mean 2,5 V. The signal is now 10 − 2,5 = 7,5 V for 1 ms and 0 − 2,5 = −2,5 V for 3 ms. Square: 56,25 and 6,25. Mean: $`\frac{56{,}25\cdot1+6{,}25\cdot3}{4}=18{,}75`$ V². Root: **4,33 V**.
4. Check: $`\sqrt{2{,}5^2+4{,}33^2}=5{,}00`$ V. DC part and AC part add as squares.
5. Rectifier meter: nothing is negative, so the rectified mean is also 2,5 V. It shows 1,111 · 2,5 = **2,78 V**. The real value is 5 V. That is a big error.

*The general formula, once.* Put û and D in step 3. The mean is ûD. The signal is û(1 − D) for a part D of the time, and −ûD for a part 1 − D.

```math
U_{AC}^2=\hat u^2(1-D)^2D+\hat u^2D^2(1-D)=\hat u^2D(1-D)\,[(1-D)+D]=\hat u^2D(1-D)
```

The bracket is 1, so $`U_{AC}=\hat u\sqrt{D(1-D)}`$. The solutions in the Zbirka show this working, so practise writing it.

**Do it with me 2: exam level, problem 96 (Zbirka p97).** A true RMS voltmeter gets pulses from 0 to $`u_{pp}=200`$ mV, f = 100 kHz, pulse width 6 µs. What does it show, and what does it show on the AC input?

1. Period: $`T=1/f=1/(100\cdot10^3)=10`$ µs.
2. Duty cycle: $`D=6/10=0{,}6`$.
3. Whole signal. Mean square: $`\frac{200^2\cdot6+0\cdot4}{10}=24\,000`$ mV². Root: **154,9 mV**, shown as 155 mV.
4. Mean value: $`200\cdot0{,}6=120`$ mV. The AC input removes it.
5. What is left: 200 − 120 = 80 mV for 6 µs, and −120 mV for 4 µs.
6. Mean square: $`\frac{80^2\cdot6+120^2\cdot4}{10}=\frac{38\,400+57\,600}{10}=9600`$ mV². Root: **97,98 mV**, shown as 98 mV.
7. Check with the formula: $`200\cdot\sqrt{0{,}6\cdot0{,}4}=97{,}98`$ mV.

**Two short ones you also need.**

- *DC plus sine, problem 91 (p92):* $`u=100+10\sin\omega t`$ V. RMS $`=\sqrt{100^2+(10/\sqrt2)^2}=100{,}25`$ V. It is never negative, so the rectified mean is 100 V and the rectifier meter shows 111,1 V. Error $`e=\frac{111{,}1-100{,}25}{100{,}25}=+11\%`$.
- *Spectrum in dBV, problem 92 (p93):* dBV is a log scale with 1 V as zero, $`U=10^{x/20}`$ V. 20 dBV is 10 V, 10 dBV is 3,16 V. Together $`\sqrt{10^2+3{,}16^2}=10{,}49`$ V. You can't add dBV numbers directly.

**Your turn.**

1. Pulses from 0 to 8 V, D = 0,25. What do these show: mean, true RMS, true RMS with AC input, rectifier meter?
2. $`u=3+4\sin\omega t`$ V. Find the RMS value.
3. A true RMS meter on the AC input shows 120 mV. The signal is pulses from 0 to û with D = 0,2. Find û. What would it show for the whole signal?

<details>
<summary>Answers</summary>

1. 2 V, 4 V, $`8\sqrt{0{,}25\cdot0{,}75}=3{,}46`$ V, $`1{,}111\cdot2=2{,}22`$ V.
2. $`\sqrt{3^2+(4/\sqrt2)^2}=\sqrt{9+8}=4{,}12`$ V. The 4 is a peak value, so divide it by √2 first.
3. $`\hat u=120/\sqrt{0{,}2\cdot0{,}8}=120/0{,}4=300`$ mV. Whole signal: $`300\sqrt{0{,}2}=134`$ mV.

</details>

**Stuck?**

- Taking the mean first and then squaring. The order is square, mean, root.
- Using the peak of a sine as its RMS. Divide by √2 first.
- "DC input" means the **whole** signal in the Zbirka (problems 100 and 101), but only the **mean** in L09 p7. Read the question, and write in your answer which one you mean.
- Using $`\hat u\sqrt D`$ for a signal that doesn't return to 0. Then go back to the three steps with rectangles.

**Done when:** you can derive $`\hat u\sqrt{D(1-D)}`$ on an empty page.

**Next:** L09 p4 to 18. Then problems 91 and 96 (Zbirka p92, p97) covered, then 93 and 97. Leave 100 for mock 2. Problems 134 and 136 come last.

---

## Stage 13: SI, theory and lecture-only calculations

[Recipe, problem table and traps](STUDY.md#stage-13-si-theory-and-lecture-only-calculations)

**In one sentence.** This stage is a box of small separate things: what units are made of, how the volt and ohm are made from nature, short calculations that are only in the lectures, and how to answer theory questions.

**Words.**

| English | Slovenian | Meaning |
|---|---|---|
| base quantity, base unit | **osnovna veličina, osnovna enota** | the seven that all others are built from |
| derived unit | **izpeljana enota** | built from base units, for example the watt |
| measurement standard | **etalon** | the thing that gives the reference value of a unit |
| primary, secondary standard | **primarni, sekundarni etalon** | primary: value set directly. Secondary: calibrated with a primary one |
| traceability | **sledljivost** | unbroken chain of comparisons up to national or international standards |
| sampling frequency $`f_s`$ | **frekvenca vzorčenja** | how many samples per second |
| aliasing | **navideznost** | a fast signal looks like a slow one because of too few samples |
| phase error δ | **kotni pogrešek** | angle that a transformer adds |
| reliability R | **zanesljivost** | probability that a device still works after time t |
| failure rate λ | **stopnja odpovedi** | failures per hour |

**The idea.** There is no single idea here. Learn it as small cards, one each evening. Every card below has one tiny example.

*Card 1: the seven base units.*

| Quantity | time | length | mass | electric current | temperature | amount of substance | luminous intensity |
|---|---|---|---|---|---|---|---|
| **Slovenian** | čas | dolžina | masa | električni tok | termodinamična temperatura | množina snovi | svetilnost |
| Unit | second s | metre m | kilogram kg | ampere A | kelvin K | mole mol | candela cd |

Volt, ohm, watt and newton are **not** in this list. They are derived.

**Do it with me 1: write the watt in base units (problem 1, Zbirka p2).** Go down step by step until only kg, m, s and A are left.

1. Speed is length per time: m/s.
2. Acceleration is speed per time: m/s².
3. Force is mass times acceleration: N = kg·m/s².
4. Energy is force times length: J = N·m = kg·m²/s².
5. Power is energy per time: W = J/s = kg·m²/s³.

So 100 W = 100 kg·m²/s³. Two more steps give all electrical units. Voltage is power per current: V = W/A = kg·m²/(s³·A). Resistance is voltage per current: Ω = V/A = kg·m²/(s³·A²).

**Do it with me 2: exam level, problem 4 (Zbirka p5).** What current do you get from one Josephson step at 70 GHz and the highest quantum Hall resistance?

The picture: nature gives us two perfect references.

- **Josephson junction (Josephsonov člen)**: two superconductors with a weak contact. Shine microwaves with frequency f on it, and the voltage can only have fixed steps of $`\Delta U=\frac{f}{K_J}`$, where $`K_J=\frac{2e}{h}=483\,597{,}9`$ GHz/V. Here h is the Planck constant and e the charge of one electron.
- **Quantum Hall effect (kvantni Hallov pojav)**: in a very cold, flat layer in a strong magnetic field the resistance can only be $`R_H=\frac{R_K}{i}`$, with $`R_K=\frac{h}{e^2}=25\,812{,}807`$ Ω and i = 1, 2, 3 …

1. Voltage step: $`\Delta U=\frac{70\text{ GHz}}{483\,597{,}9\text{ GHz/V}}=1{,}4475\cdot10^{-4}`$ V, about 145 µV. GHz cancels, so don't convert.
2. Highest resistance: i = 1, so R = 25 812,807 Ω.
3. Ohm: $`I=\frac{1{,}4475\cdot10^{-4}}{25\,812{,}807}=5{,}608\cdot10^{-9}`$ A = **5,608 nA**.

Problem 5 asks for the power in the same way: $`P=U^2/R=0{,}8117`$ pW.

**Small cards: the calculations that are only in the lectures.**

*Aliasing (L07 p16 to 22).* A film makes a fast wheel look slow. The same happens with samples. If $`f>f_s/2`$, the instrument shows a wrong frequency $`f'=\lvert f-kf_s\rvert`$. Choose the whole number k so that $`f'\le f_s/2`$. Example: $`f_s=10`$ MHz, f = 11 MHz. With k = 1: f' = 1 MHz. The cure is a filter before sampling that removes everything above $`f_s/2`$.

*Measuring time that is not whole periods (L07 p24 to 30).* A meter that averages over 1,67 periods catches one hill too many, so its RMS is a bit wrong. The largest possible reading is

```math
U_{max}=U\sqrt{1+\frac{\lvert\sin\omega T_M\rvert}{\omega T_M}}
```

$`T_M`$ is the measuring time. (The slides write $`1-\sin\omega T_M/(\omega T_M)`$. That is the same when the sine is negative, as here. When it is positive, the slide formula gives the **smallest** reading.) Example: $`u=5\sin(200\pi t)`$ V, $`T_M=1/60`$ s. True RMS: $`5/\sqrt2=3{,}536`$ V. $`\omega T_M=200\pi/60=10{,}472`$ (calculator in **RAD**), its sine is −0,8660. Without the minus, divided by 10,472, it is 0,0827. $`U_{max}=3{,}536\cdot\sqrt{1{,}0827}=3{,}679`$ V. Error +0,143 V, which is +4,1%. (The slide prints 2,6%, see [mistakes](STUDY.md#mistakes-in-the-materials).) With $`T_M`$ = whole periods the sine is 0 and so is the error.

*Power with transformers (L10 p19 to 21).* Power is $`P=UI\cos\varphi`$, where φ is the phase angle between voltage and current. A transformer turns this angle a little, by δ. For small δ (in radians) the power changes by the factor $`1-\delta\tan\varphi`$. So the relative uncertainty is $`\tan\varphi`$ times the uncertainty of δ. Example: φ = 45°, voltage and current transformer both with limit 5′ (5 minutes, 60′ = 1°).

1. In radians: $`\frac{5}{60}\cdot\frac{\pi}{180}=1{,}454\cdot10^{-3}`$.
2. It is a limit, so divide by √3: $`8{,}397\cdot10^{-4}`$.
3. Two transformers, add as squares: $`\sqrt2\cdot8{,}397\cdot10^{-4}=1{,}188\cdot10^{-3}`$.
4. Times tan 45° = 1: $`w(P)=1{,}2\cdot10^{-3}`$.

When φ is near 90° the tangent is huge, so small angles ruin the power measurement.

*Current clamp with a Hall probe (L10 p24 to 28).* The wire goes through an iron ring and makes a magnetic field in it. A second winding with $`N_2`$ turns makes an opposite field, until the Hall probe (**Hallova sonda**, a magnetic field sensor in a gap of the ring) shows zero. Then $`I_x\cdot1=I_2N_2`$, and $`I_2=U/R`$, so $`I_x=N_2U/R`$. Example: $`N_2=1000`$, R = 1 Ω, sine on R with **peak** 22,8 mV. RMS: $`22{,}8/\sqrt2=16{,}1`$ mV. $`I_x=1000\cdot16{,}1\text{ mV}/1\text{ Ω}=16{,}1`$ A. It also works for DC, because a Hall probe senses a field that doesn't change.

*Definition of the ampere (L02 p61, p62).* Since the new SI, the ampere comes from two constants: the charge of the electron $`e=1{,}602176634\cdot10^{-19}`$ C and the caesium frequency $`\Delta\nu_{Cs}`$, which defines the second. 1 A means $`1/(1{,}602\cdot10^{-19})=6{,}24\cdot10^{18}`$ electron charges each second.

*Reliability of a serial system (L05 p100 to 103).* "Serial" means that everything must work. Then the failure rates add: $`\lambda_S=\lambda_1+\lambda_2+\dots`$. Mean life $`T=1/\lambda_S`$, and $`R=e^{-\lambda_St}`$. The unit is 1 fit = $`10^{-9}`$ per hour. Example: an amplifier has 4000 fit = $`4\cdot10^{-6}`$ per hour. Mean life 250 000 h = 28,5 years. A device with ten of them has $`\lambda=4\cdot10^{-5}`$ per hour and lives 25 000 h = 2,9 years on average. Probability to survive two years (17 520 h): $`e^{-17520/25000}=0{,}496`$.

*Least squares (L08 p34 to 36).* You have points that are almost on a line. The best line is the one where the sum of the **squared** vertical distances is smallest. We square so that + and − can't cancel. Example: points (0; 1), (1; 3), (2; 4), (3; 6). The best line is y = 1,6x + 1,1. The distances are −0,1, +0,3, −0,3, +0,1, and the sum of squares is 0,20. $`R^2=1-\frac{0{,}20}{13}=0{,}985`$, where 13 is the sum of squared distances from the mean y = 3,5. $`R^2=1`$ is a perfect line, near 0 is a bad one.

**How to answer a theory question.** Three sentences: what it **is**, **why** we need it, one **example**. Write the Slovenian term. Model answer for "Kaj je sledljivost?":

> Traceability (**sledljivost**) is the property of a measurement result that it is connected to national or international standards through an unbroken chain of comparisons, and every comparison has a stated uncertainty. We need it so that results from different places can be compared. Example: a factory voltmeter is calibrated in an accredited laboratory, whose standard was calibrated at the national institute.

In Slovenian the first sentence is close to L02 p40: "Sledljivost je lastnost merilnega rezultata, ki omogoča navezavo na nacionalne ali mednarodne etalone skozi neprekinjeno verigo primerjav, ki imajo vse opredeljene negotovosti."

**Your turn.**

1. Write the farad in base units. Help: C = Q/U, and the coulomb is A·s.
2. One Josephson step at 75 GHz and a quantum Hall resistance with i = 2. Find U, R and I.
3. $`f_s=50`$ kHz. What does the instrument show for 30 kHz, and for 130 kHz?
4. A device has $`\lambda=5\cdot10^{-6}`$ per hour. Find the mean life in years and the probability that it survives one year (8760 h).

<details>
<summary>Answers</summary>

1. F = A·s / V = A·s · s³·A/(kg·m²) = s⁴·A²/(kg·m²). Dividing by a fraction means multiplying by it turned over.
2. U = 155,1 µV, R = 25 812,807/2 = 12 906,4 Ω, I = 12,02 nA.
3. 30 kHz: k = 1, |30 − 50| = 20 kHz. 130 kHz: k = 3, |130 − 150| = 20 kHz. Both look the same. That is the danger.
4. 200 000 h = 22,8 years. $`R=e^{-0{,}0438}=0{,}957`$.

</details>

**Stuck?**

- Writing volt or ohm as a base unit. The only electrical base unit is the ampere.
- Calculator in DEG for $`\sin\omega T_M`$. It must be RAD.
- Forgetting that angle minutes are not decimals: 5′ = 5/60 of a degree.
- Thinking that the mean life is a guarantee. After one mean life only $`e^{-1}=37\%`$ still work.

**Done when:** you can say the seven base units, write Ω in base units, and answer one question from every block in [Theory questions](STUDY.md#theory-questions) out loud in three sentences.

**Next:** problem 2 (Zbirka p3), then 1 (p2), then 4 and 5 (p5, p6). Leave 3 for mock 2. Then L02 p24 to 36 and the checklist in STUDY, one card each evening. The lecturer's own question list is on L05 p119 and 120.

