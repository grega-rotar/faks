# Matematika III lessons, part 3: complex analysis from zero (steps 12 to 16)

This file starts from nothing. You don't need steps 1 to 11 for it. Everything you need first is in [Before step 12](#before-step-12-the-tools).

1. [Before step 12: the tools](#before-step-12-the-tools)
2. [Step 12: Complex functions and equations](#step-12-complex-functions-and-equations)
3. [Step 13: Complex integrals](#step-13-complex-integrals)
4. [Step 14: Laurent series and residues](#step-14-laurent-series-and-residues)
5. [Step 15: Real integrals with residues](#step-15-real-integrals-with-residues)
6. [Step 16: Mappings](#step-16-mappings)

**Other files:** [PLAN.md](PLAN.md) has the formulas, all problem lists and the [timetable](PLAN.md#timetable). [LESSONS-1.md](LESSONS-1.md) has steps 0 to 5, [LESSONS-2.md](LESSONS-2.md) has steps 6 to 11.

**Why this part pays off:** since 2024 complex analysis was in every exam, for 30 of 100 points on average. Few question types, and they repeat.

**How to work:** paper and pen, write every line with me. Cover the next line and guess it first. At the exam you have no calculator, so don't use one here. If you get ugly numbers, look for a mistake first.

**Names:** `2026_4 no. 2` is question 2 in the exam `izp_mat3_2026_4.pdf`, `K2 2025 no. 2` is question 2 in the second kolokvij, `kol_mat3_2025_2.pdf` (written in January 2026). `P21 (2026) p6` is page 6 in the PDF of lecture 21, the 2026 version (its file name ends in "(2026, P24)"). Lecture PDFs are in [1 Predavanja](<../originals/Matematika III/1 Predavanja>). The [practice app](../app/index.html) has the same exam questions.

---

## Before step 12: the tools

Do parts A to D before step 12. Parts E and F can wait until step 14, but not longer.

### A. The number i

**In one sentence:** no ordinary number gives −1 when you square it, so we add one new number that does, and then every quadratic equation has solutions.

| English | Slovenian exam term | What it means |
|---|---|---|
| complex number | **kompleksno število** | $`z = x + iy`$ with two ordinary numbers x and y (**realna števila**, real numbers) |
| real part, imaginary part | **realni del, imaginarni del** | $`\text{Re}\,z = x`$ and $`\text{Im}\,z = y`$ (without the i) |
| conjugate | **konjugirano število** | $`\bar z = x - iy`$, the same number with the sign of the i part flipped |
| absolute value, size | **absolutna vrednost** | $`\lvert z\rvert = \sqrt{x^2+y^2}`$, distance from 0 |
| angle, argument | **argument, polarni kot** | $`\arg z`$, the angle from the positive x axis, anticlockwise |

The only new rule is

```math
i^2 = -1
```

Everything else is normal algebra: treat i like a letter, and replace i² by −1 when you see it.

**Adding:** x with x, i part with i part. $`(2+3i)+(4-i) = 6+2i`$.

**Multiplying:** every term with every term.

```math
(2+3i)(4-i) = 8 - 2i + 12i - 3i^2 = 8 + 10i + 3 = 11 + 10i
```

The step to watch is $`-3i^2 = -3\cdot(-1) = +3`$.

**A number times its conjugate is real:** $`z\bar z = (x+iy)(x-iy) = x^2 - i^2y^2 = x^2+y^2 = |z|^2`$.

**Dividing:** multiply top and bottom by the conjugate of the bottom. Then the bottom is an ordinary number.

```math
\frac{2+3i}{1-2i} = \frac{(2+3i)(1+2i)}{(1-2i)(1+2i)} = \frac{2+4i+3i+6i^2}{1+4} = \frac{-4+7i}{5} = -\frac45+\frac75 i
```

**One you need all the time:** $`\dfrac1i = -i`$. Check: $`i\cdot(-i) = -i^2 = 1`$.

### B. Drawing them: size and angle

Draw x to the right (the real axis, **realna os**) and iy upwards (the imaginary axis, **imaginarna os**). This is the complex plane (**kompleksna ravnina**). The number $`x+iy`$ is the point (x, y).

```
 Im
  |
i +        * 1+i        size  = sqrt(1+1) = sqrt(2)
  |     /               angle = 45 degrees = pi/4
  |  /  angle
--0--------+----- Re
  |        1
  |
-i+        * 1-i  = the conjugate, mirror image over the x axis
```

- $`|z|`$ is the length of the arrow from 0 to z.
- $`|z-z_0|`$ is the **distance** between z and $`z_0`$.
- So $`|z-z_0|=r`$ is the **circle** with centre $`z_0`$ and radius r, and $`|z-z_0|<r`$ is its inside.

Careful with the sign: $`|z+4|=2`$ is $`|z-(-4)|=2`$, so the centre is **−4**. And $`|z-i|=1`$ has the centre i.

Angles are in radians: $`180°=\pi`$, $`90°=\pi/2`$, $`45°=\pi/4`$. You need these by heart:

| Number | Size | Angle |
|---|---|---|
| 3 | 3 | 0 |
| −3 | 3 | π |
| 2i | 2 | π/2 |
| −2i | 2 | −π/2 |
| 1 + i | √2 | π/4 |
| −1 + i | √2 | 3π/4 |

**An angle is never unique.** Going once more around the circle adds 2π and you are at the same point. So the full answer is always $`\arg z + 2k\pi`$, where k is any whole number (k ∈ ℤ). Also $`3\pi/2`$ and $`-\pi/2`$ are the same direction.

### C. What $`e^{i\varphi}`$ means

```math
e^{i\varphi} = \cos\varphi + i\sin\varphi
```

Read it as a picture: **$`e^{i\varphi}`$ is the point on the circle with radius 1, at the angle φ.** That's **Eulerjeva formula** (P21 (2026) p9).

| φ | 0 | π/2 | π | 3π/2 | 2π |
|---|---|---|---|---|---|
| $`e^{i\varphi}`$ | 1 | i | −1 | −i | 1 |

Every number except 0 can be written as **size times direction** (**polarni zapis**):

```math
z = |z|\,e^{i\varphi}\qquad\text{for example}\qquad 1+i = \sqrt2\,e^{i\pi/4}
```

Powers work as with normal e: $`e^a e^b = e^{a+b}`$. So when you multiply two numbers, **sizes multiply and angles add**. Multiplying by i turns the picture by 90° anticlockwise.

With a real part in the exponent: $`e^{x+iy} = e^x\cdot e^{iy}`$. The size is $`e^x`$, the angle is y.

### D. Quadratics, derivatives, integrals, curves

**Quadratic equation** $`az^2+bz+c=0`$:

```math
z_{1,2} = \frac{-b\pm\sqrt{b^2-4ac}}{2a}
```

A negative number under the root is no problem now: $`\sqrt{-16}=4i`$. Example $`z^2+2z+5=0`$:

```math
z = \frac{-2\pm\sqrt{4-20}}{2} = \frac{-2\pm4i}{2} = -1\pm2i
```

The solutions are also called roots. If the roots are $`z_1,z_2`$, then $`az^2+bz+c = a(z-z_1)(z-z_2)`$. Don't forget the a in front.

Squares that save time without a calculator: 13² = 169, 15² = 225, 17² = 289, 24² = 576, 25² = 625, 34² = 1156.

**Derivatives and integrals in this file.** They work the same for z as for x.

| Function | Derivative | Integral |
|---|---|---|
| $`t^n`$ | $`n\,t^{n-1}`$ | $`\frac{t^{n+1}}{n+1}`$ (n ≠ −1) |
| $`e^{at}`$ | $`a\,e^{at}`$ | $`\frac1a e^{at}`$ |
| $`\sin t`$ | $`\cos t`$ | $`-\cos t`$ |
| $`\cos t`$ | $`-\sin t`$ | $`\sin t`$ |
| $`(t+a)^n`$ | $`n\,(t+a)^{n-1}`$ | $`\frac{(t+a)^{n+1}}{n+1}`$ (n ≠ −1) |

The ′ means derivative. i is just a constant: $`(3it^2)' = 6it`$. A fraction with 1 on top is a negative power: $`\frac1{t+a}=(t+a)^{-1}`$, so its derivative is $`-\frac1{(t+a)^2}`$. For any fraction: $`\left(\frac gh\right)' = \frac{g'h-gh'}{h^2}`$.

**Integral with limits:** find the function F from the last column (the antiderivative), then take end minus start: $`\int_a^b f(t)\,dt=\left[F(t)\right]_a^b=F(b)-F(a)`$.

**Partial derivative:** $`u_x`$ means take the derivative by x and treat y as a fixed number. For $`u=x^2y+3y`$: $`u_x=2xy`$ and $`u_y=x^2+3`$. And $`u_{xx}`$ means do the x derivative twice.

**Describing a curve with a parameter t** (**parametrizacija**). t is like time, z(t) is where you are at that time.

| Curve | z(t) | dz |
|---|---|---|
| line from A to B | $`A+(B-A)t`$, t from 0 to 1 | $`(B-A)\,dt`$ |
| parabola y = f(x) | $`t+i\,f(t)`$, t from start x to end x | $`(1+i f'(t))\,dt`$ |
| circle, centre $`z_0`$, radius r, anticlockwise | $`z_0+re^{it}`$, t from 0 to 2π | $`ire^{it}\,dt`$ |

dz is the small step along the curve: derivative of z(t), times dt.

### Your turn, A to D

1. Multiply $`(3+2i)(1-4i)`$.
2. Divide $`\dfrac{3+i}{1-i}`$.
3. Solve $`z^2+iz+2=0`$.

<details><summary>Answers</summary>

1. $`3-12i+2i-8i^2 = 3-10i+8 = 11-10i`$.
2. $`\dfrac{(3+i)(1+i)}{1+1} = \dfrac{3+3i+i-1}{2} = \dfrac{2+4i}{2} = 1+2i`$.
3. Under the root: $`i^2-8=-9`$, so $`z=\dfrac{-i\pm3i}{2}`$, which gives $`z_1=i`$ and $`z_2=-2i`$. Check $`z_1`$: $`-1-1+2=0`$.

</details>

### E. Partial fractions

**In one sentence:** we split one difficult fraction into a sum of easy ones (**parcialni ulomki**), because we only know the series for the easy ones.

Example:

```math
\frac{z+7}{z^2+2z-3}
```

1. **Factor the bottom.** Roots of $`z^2+2z-3`$: $`\frac{-2\pm\sqrt{4+12}}{2}=\frac{-2\pm4}{2}`$, so 1 and −3. Bottom = $`(z-1)(z+3)`$.
2. **Write what you want:** $`\dfrac{z+7}{(z-1)(z+3)} = \dfrac{A}{z-1}+\dfrac{B}{z+3}`$.
3. **Multiply by the whole bottom:** $`z+7 = A(z+3)+B(z-1)`$.
4. **Put in the roots, one at a time.** Each one kills one letter.
   - z = 1: 8 = 4A, so A = 2.
   - z = −3: 4 = −4B, so B = −1.

```math
\frac{z+7}{z^2+2z-3} = \frac{2}{z-1}-\frac{1}{z+3}
```

Quick check with z = 0: left −7/3, right −2 − 1/3 = −7/3.

The degree is the highest power: here 1 on top and 2 in the bottom. This short way works when the degree of the top is lower than that of the bottom and all roots are different.

### F. The geometric series

**In one sentence:** an endless sum where every term is q times the one before has a simple closed form (**geometrijska vrsta**), and we use it backwards, to turn a fraction into a sum.

```math
\frac{1}{1-q} = 1+q+q^2+q^3+\dots = \sum_{n=0}^{\infty}q^n \qquad\text{only if } |q|<1
```

Feel it with q = 1/2: 1 + 1/2 + 1/4 + 1/8 + … gets closer and closer to 2, and $`\frac{1}{1-1/2}=2`$. With q = 2 the sum 1 + 2 + 4 + … grows forever, so the formula is not allowed.

The sign Σ means "add up". n starts at 0 and counts 0, 1, 2, …

**The trick:** make the bottom look like "1 minus something". The something is q.

```math
\frac{1}{1+3z} = \frac{1}{1-(-3z)} = \sum_{n=0}^{\infty}(-3z)^n = 1-3z+9z^2-\dots
```

Here q = −3z, so it works for $`|3z|<1`$, which is $`|z|<1/3`$.

### Your turn, E and F

1. Split $`\dfrac{5}{(z-1)(z+4)}`$.
2. Write $`\dfrac{1}{1+2z}`$ as a series. For which z does it work?
3. Write $`\dfrac{1}{2-z}`$ as a series. Take out the 2 first.

<details><summary>Answers</summary>

1. $`5=A(z+4)+B(z-1)`$. z = 1 gives A = 1, z = −4 gives B = −1. Result $`\dfrac{1}{z-1}-\dfrac{1}{z+4}`$.
2. q = −2z. $`\sum(-2)^nz^n = 1-2z+4z^2-\dots`$, for $`|z|<1/2`$.
3. $`\dfrac{1}{2(1-z/2)} = \dfrac12\sum\left(\dfrac z2\right)^n = \sum\dfrac{z^n}{2^{n+1}}`$, for $`|z|<2`$.

</details>

**Done when:** you can divide two complex numbers, find the centre of $`|z+2i|=3`$ (it is −2i), and write down the geometric series with its condition, all without looking.

---

## Step 12: Complex functions and equations

In [PLAN.md](PLAN.md#step-12-complex-functions-and-equations) this step has two problem lists, so there are two lessons here: 12a analytic functions and 12b equations.

### 12a. Analytic functions

**In one sentence:** some functions of z have a proper derivative and some don't, and a test with four partial derivatives tells you which. Everything in steps 13 to 16 needs the good ones.

**Words**

| English | Slovenian exam term | What it means |
|---|---|---|
| differentiable | **odvedljiva** | has a derivative at that point |
| analytic | **analitična** | differentiable at the point **and everywhere close around it** |
| continuous | **zvezna** | no jumps |
| harmonic | **harmonična** | $`u_{xx}+u_{yy}=0`$ |
| justify | **utemeljite** | write the reason, the answer alone isn't enough |

**The idea.** A complex function takes one number z = x + iy and gives one number back. Split the result into its two parts:

```math
f(z) = u(x,y) + i\,v(x,y)
```

u is the real part, v is what stands next to i. Example: $`z^2=(x+iy)^2 = x^2+2ixy-y^2`$, so $`u=x^2-y^2`$ and $`v=2xy`$.

On a line you can come to a point from two sides, and the derivative must be the same from both. In the plane you can come from **every direction**. That's a much harder demand. If you compare coming along x with coming along y, you get two conditions, the **Cauchy-Riemannovi enačbi**:

```math
u_x = v_y \qquad\text{and}\qquad u_y = -v_x
```

With u and v that are smooth (like polynomials), f is differentiable exactly at the points where **both** hold.

```
both hold everywhere            -> analytic everywhere
both hold only at a point/line  -> differentiable there, analytic NOWHERE
                                   (no space around the points)
never both at the same point     -> differentiable nowhere
```

**Do it with me 1: very easy.** Are $`f=z^2`$ and $`g=\bar z`$ analytic?

| | u | v | $`u_x = v_y`$? | $`u_y = -v_x`$? | Result |
|---|---|---|---|---|---|
| $`z^2`$ | x² − y² | 2xy | 2x = 2x, yes | −2y = −2y, yes | analytic everywhere |
| $`\bar z`$ | x | −y | 1 = −1, never | 0 = 0, yes | differentiable nowhere |

**Do it with me 2: exam level.** This is `2024_2 no. 2`, page 1, 15 points: what can you say about continuity, differentiability and being analytic for

```math
f(z) = 9x^2+11x+y^2 - i(11y+4xy)
```

1. **Read off u and v.** $`u=9x^2+11x+y^2`$. v is everything next to i, **with the minus**: $`v=-11y-4xy`$.
2. **Continuity.** u and v are polynomials (only powers of x and y, multiplied and added), those are continuous everywhere. So f is continuous everywhere.
3. **Four derivatives.**
   - $`u_x = 18x+11`$ (y is frozen)
   - $`u_y = 2y`$ (x is frozen)
   - $`v_x = -4y`$
   - $`v_y = -11-4x`$
4. **First equation** $`u_x=v_y`$: $`18x+11=-11-4x`$, so $`22x=-22`$ and $`x=-1`$.
5. **Second equation** $`u_y=-v_x`$: $`2y=4y`$, so $`y=0`$.
6. **Conclusion in words.** Both hold only at the one point z = −1. So f is **differentiable only at z = −1**. There is no small disc around −1 where it holds, so f is **analytic nowhere**.

Write step 6 as a sentence. That's the "utemeljite" part.

**One more tool: find f when you know u.** Here $`u=x^2-y^2+2x`$.

1. **Is u harmonic?** $`u_{xx}=2`$, $`u_{yy}=-2`$, the sum is 0. Good, so f exists. If the sum isn't 0, stop: u can't be the real part of an analytic function.
2. **Use** $`v_y=u_x=2x+2`$. Integrate by y, x is frozen: $`v=2xy+2y+C(x)`$. The "constant" may still contain x.
3. **Use** $`v_x=-u_y=2y`$. From step 2, $`v_x=2y+C'(x)`$. So $`C'(x)=0`$ and C is a real number. Take C = 0.
4. **Write it with z:** put y = 0 and x = z in $`u+iv`$. Then u becomes $`z^2+2z`$ and v becomes 0, so $`f=z^2+2z`$. The general answer is $`f=z^2+2z+iC`$.

**Your turn**

1. Is $`f = 2xy + i(y^2-x^2)`$ analytic?
2. Can $`u=x^2+y^2`$ be the real part of an analytic function?
3. $`u=x^3-3xy^2`$. Find v and then f(z).

<details><summary>Answers</summary>

1. $`u_x=2y=v_y`$. $`u_y=2x`$ and $`-v_x=-(-2x)=2x`$. Both always hold, so it's analytic everywhere. (Put y = 0, x = z: it is $`-iz^2`$.)
2. $`u_{xx}+u_{yy}=2+2=4\ne0`$. No.
3. $`v_y=u_x=3x^2-3y^2`$, so $`v=3x^2y-y^3+C(x)`$. $`v_x=6xy+C'`$ must be $`-u_y=6xy`$, so $`C'=0`$. $`f=z^3`$ (plus an imaginary constant iC).

</details>

**Stuck?**

- You lost the minus in v. In $`-i(11y+4xy)`$ the minus belongs to both terms.
- You wrote $`u_y=v_x`$. The second equation has a minus.
- You said "analytic at z = −1". One point is never enough for analytic.

### 12b. Equations with sin z and cos z

**In one sentence:** with complex numbers $`\sin z`$ can be 8i or 100, and you find z by turning the equation into a quadratic one.

**Words**

| English | Slovenian exam term | What it means |
|---|---|---|
| solve the equation | **rešite enačbo** | find **all** z |
| substitution | **substitucija, nova spremenljivka** | a short letter for a long piece |
| logarithm | **logaritem** | the power of e that gives the number. In these exams `log` means the one with base e, the same as ln |

**The idea.** Both functions are built from $`e^{iz}`$ (P21 (2026) p22):

```math
\sin z = \frac{e^{iz}-e^{-iz}}{2i},\qquad \cos z = \frac{e^{iz}+e^{-iz}}{2}
```

Call $`w=e^{iz}`$. Then $`e^{-iz}=\frac1w`$, and the equation has only w in it.

At the end you have $`e^{iz}=w`$ with a known w. Write w as size times direction, $`w=|w|e^{i\arg w}`$. The size is also a power of e, $`|w|=e^{\log|w|}`$, and exponents add. So the exponent must be

```math
iz = \log|w| + i(\arg w+2k\pi),\quad k\in\mathbb Z
```

The $`2k\pi`$ is there because the angle isn't unique. Divide by i (remember $`\frac1i=-i`$):

```math
z = \arg w + 2k\pi - i\log|w|
```

**Do it with me 1: very easy.** Solve $`e^{iz}=-3`$.

1. w = −3. Size 3, angle π (it points left).
2. $`iz=\log3+i(\pi+2k\pi)`$.
3. Divide by i: $`z=\pi+2k\pi-i\log3`$, k ∈ ℤ.

**Do it with me 2: exam level.** This is `K2 2025 no. 2`, page 1, 15 points: solve $`4\sin z+3i=0`$.

1. **Put in the formula:** $`4\cdot\dfrac{w-\frac1w}{2i}+3i=0`$.
2. **Clean the constant:** $`\dfrac4{2i}=\dfrac2i`$. So $`\dfrac2i\left(w-\dfrac1w\right)=-3i`$.
3. **Multiply by i:** the right side is $`-3i\cdot i=+3`$. So $`2\left(w-\dfrac1w\right)=3`$.
4. **Multiply by w:** $`2w^2-2=3w`$, so $`2w^2-3w-2=0`$.
5. **Solve:** $`w=\dfrac{3\pm\sqrt{9+16}}{4}=\dfrac{3\pm5}{4}`$, so $`w_1=-\dfrac12`$ and $`w_2=2`$.
6. **First w.** $`w_1=-\frac12`$: size ½, angle π. And $`\log\frac12=-\log2`$, because $`e^{-\log2}=\frac1{e^{\log2}}=\frac12`$. So

```math
z_1 = \pi+2k\pi-i\log\tfrac12 = \pi+2k\pi+i\log2
```

7. **Second w.** $`w_2=2`$: size 2, angle 0. So

```math
z_2 = 2k\pi-i\log2
```

8. **Write both answers, both with k ∈ ℤ.**

**Check one** (30 seconds): at $`z=-i\log2`$ we have $`e^{iz}=e^{\log2}=2`$ and $`e^{-iz}=\frac12`$. So $`\sin z=\dfrac{2-\frac12}{2i}=\dfrac{3}{4i}=-\dfrac34i`$, and $`4\sin z+3i=-3i+3i=0`$.

**Your turn**

1. Solve $`e^{iz}=5`$.
2. Solve $`e^{iz}=-2i`$.
3. Solve $`\cos z=-\dfrac53`$.

<details><summary>Answers</summary>

1. Size 5, angle 0: $`z=2k\pi-i\log5`$.
2. Size 2, angle −π/2: $`z=-\dfrac\pi2+2k\pi-i\log2`$.
3. $`w+\dfrac1w=-\dfrac{10}3`$, so $`3w^2+10w+3=0`$. Under the root 100 − 36 = 64. $`w=\dfrac{-10\pm8}{6}`$, so −1/3 and −3. Both have the angle π. $`z=\pi+2k\pi+i\log3`$ and $`z=\pi+2k\pi-i\log3`$.

</details>

**Stuck?**

- $`\log`$ of a negative number: use its size in the log, and put the minus into the angle as π.
- $`\log\frac ab=-\log\frac ba`$. With it your answer may look different from the solution and still be the same.
- $`-3i\cdot i`$ is +3, not −3.
- You forgot $`2k\pi`$, or wrote it only for one of the two solutions.

**Done when:** you solve $`\sin z=\frac{8i}{15}`$ in under 10 minutes, with both solutions and $`2k\pi`$.

**Next**

1. Look through P20 p7–9 and p12–14 (analytic, Cauchy-Riemann), P21 (2020) p3 (harmonic), P21 (2026) p4–12 and p22–30 (e^z, sin, cos, log).
2. Core, analytic: [`2018_2 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_2.pdf>) (p1, 10 points), [`2024_2 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2024_2.pdf>) (p1, 15 points) (again, without looking), [`K2 2019 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2019_2.pdf>) (p1, 15 points).
3. Core, equations: [`K2 2025 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2025_2.pdf>) (p1, 15 points) (again, without looking), [`2026_1 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) (p3, 30 points) only part a), [`2017_2 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2017_2.pdf>) (p4).
4. The rest of [both lists](PLAN.md#step-12-complex-functions-and-equations) is for spare time.

---

## Step 13: Complex integrals

**In one sentence:** you walk along a curve in the plane and add up f(z) times each small step dz. The exam asks this almost every year, often with a parabola.

**Words**

| English | Slovenian exam term | What it means |
|---|---|---|
| integral along a curve C | **integral po krivulji C** | add up $`f(z)\,dz`$ along C |
| closed curve | **sklenjena (zaključena) krivulja** | it ends where it starts. Sign ∮ |
| positive direction | **pozitivna smer** | anticlockwise, the inside is on your left |
| singular point, singularity | **singularna točka, singularnost** | here: where the bottom of the fraction is 0 |
| antiderivative | **nedoločeni integral, primitivna funkcija** | a function F with $`F'=f`$, for example $`\frac{z^2}2`$ for z |
| Cauchy formula | **Cauchyjeva (integralska) formula** | the shortcut for one singularity inside |

**The idea.** First look at two things: is $`\bar z`$ in the function, and is the curve closed?

```mermaid
flowchart TD
    A{"Is z-bar, |z| or Re z inside?"} -->|yes| B["Parametrise: put in z(t) and dz"]
    A -->|no| C{"Is the curve closed?"}
    C -->|no, and f has no singularity near it| D["Antiderivative: end minus start"]
    C -->|yes| E{"Singularity inside?"}
    E -->|none| F["Result is 0"]
    E -->|one or more| G["Cauchy formula, or residues in step 14"]
```

**Parametrising always works.** It turns the thing into a normal integral by t:

```math
\int_C f(z)\,dz = \int_{t_{start}}^{t_{end}} f(z(t))\,z'(t)\,dt
```

**Why analytic functions are easier.** For them only the start and the end matter, not the road, as long as there is no singularity between the roads. So if you end where you started, the result is 0. That's **Cauchyjev izrek** (P22 p7), and it needs f to be analytic on the curve and everywhere inside.

**Why one bad point gives 2πi.** Go around $`z_0`$ on a circle: $`z=z_0+re^{it}`$, $`dz=ire^{it}dt`$. Then

```math
\oint\frac{dz}{z-z_0} = \int_0^{2\pi}\frac{ire^{it}}{re^{it}}\,dt = \int_0^{2\pi}i\,dt = 2\pi i
```

The radius cancels, so any size gives the same. If a nice function g stands on top, only its value at the bad point counts:

```math
\oint_C\frac{g(z)}{z-z_0}\,dz = 2\pi i\,g(z_0)\qquad z_0\text{ inside C, positive direction, g analytic on C and inside}
```

**Do it with me 1: very easy.** Integrate $`\bar z`$ and then z along the straight line from 0 to 1 + i.

1. Line: $`z=(1+i)t`$, t from 0 to 1. So $`dz=(1+i)\,dt`$ and $`\bar z=(1-i)t`$.
2. $`\int\bar z\,dz=\int_0^1(1-i)t\,(1+i)\,dt`$.
3. $`(1-i)(1+i)=1-i^2=2`$, so it's $`\int_0^12t\,dt=\left[t^2\right]_0^1=1`$.
4. For z there is no bar, so use the antiderivative: $`\left[\dfrac{z^2}{2}\right]_0^{1+i}=\dfrac{(1+i)^2}{2}=\dfrac{1+2i-1}{2}=i`$.

**Do it with me 2: exam level.** This is `2026_4 no. 2`, page 1, 15 points: calculate $`\int_C(z+2\bar z)\,dz`$, where C is the part of the parabola $`y=3x^2`$ from $`z_1=1+3i`$ to $`z_2=-1+3i`$.

1. **Choose the method.** $`\bar z`$ is inside, so parametrise.
2. **Parametrise.** x = t, y = 3t²:
   - $`z=t+3it^2`$
   - $`\bar z=t-3it^2`$
   - $`dz=(1+6it)\,dt`$
3. **Limits.** Start at x = 1, end at x = −1. So t goes from **1 to −1**. Don't turn them around.
4. **The function.** $`z+2\bar z=t+3it^2+2t-6it^2=3t-3it^2`$.
5. **Multiply out.**

```math
(3t-3it^2)(1+6it) = 3t+18it^2-3it^2-18i^2t^3 = 3t+15it^2+18t^3
```

6. **Integrate each power.** i is a constant.

```math
\int_1^{-1}(18t^3+15it^2+3t)\,dt = \left[\tfrac92t^4+5it^3+\tfrac32t^2\right]_1^{-1}
```

7. **End minus start.**
   - at t = −1: $`\frac92-5i+\frac32=6-5i`$
   - at t = 1: $`\frac92+5i+\frac32=6+5i`$
   - difference: $`(6-5i)-(6+5i)=-10i`$

**Result: −10i.**

**Do it with me 3: Cauchy formula.** Calculate $`\displaystyle\oint_{|z-2|=2}\frac{z}{z^2-1}\,dz`$, positive direction.

1. **Singularities:** $`z^2-1=(z-1)(z+1)=0`$ at 1 and −1.
2. **Which are inside?** Centre 2, radius 2. Distance of 1 from 2 is 1, less than 2, **inside**. Distance of −1 from 2 is 3, **outside**.
3. **Put everything that is fine inside into g:** $`\dfrac{z}{(z-1)(z+1)}=\dfrac{g(z)}{z-1}`$ with $`g(z)=\dfrac{z}{z+1}`$.
4. $`g(1)=\frac12`$. Result $`2\pi i\cdot\frac12=\pi i`$.

**Your turn**

1. $`\int_C\bar z\,dz`$ along the line from 0 to 2 + i.
2. $`\int_C\bar z\,dz`$ along the parabola y = x² from 0 to 2 + 4i.
3. $`\displaystyle\oint_{|z|=1}\frac{e^z}{z-5}\,dz`$ and $`\displaystyle\oint_{|z|=1}\frac{z+3}{z(z-2)}\,dz`$, positive direction.

<details><summary>Answers</summary>

1. $`z=(2+i)t`$, $`\bar z=(2-i)t`$, $`dz=(2+i)dt`$. $`(2-i)(2+i)=5`$, so $`\int_0^15t\,dt=\dfrac52`$.
2. $`(t-it^2)(1+2it)=t+2t^3+it^2`$, t from 0 to 2: $`\left[\dfrac{t^2}2+\dfrac{t^4}2+\dfrac{it^3}3\right]_0^2=2+8+\dfrac83i=10+\dfrac83i`$.
3. First: 5 is outside, so the result is 0. Second: only 0 is inside, $`g=\dfrac{z+3}{z-2}`$, $`g(0)=-\dfrac32`$, result $`-3\pi i`$.

</details>

**Stuck?**

- You put in z(t) but forgot $`z'(t)`$. dz is never just dt, except on the real axis.
- You turned the limits so that the smaller number is below. The direction of the curve decides.
- You used "closed, so 0" with $`\bar z`$ inside. $`\bar z`$ isn't analytic, so that rule doesn't count. For example $`\oint_{|z|=2}\bar z\,dz=8\pi i`$ (that's 2i times the area 4π).
- You used the Cauchy formula with a second singularity still inside the curve.

**Done when:** a parabola question takes you 10 minutes and the limits and signs are right.

**Next**

1. Look through P22 p3 and p6–9, and P23 p4–5.
2. Core: [`K2 2025 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2025_2.pdf>) (p2, 15 points), [`2026_4 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_4.pdf>) (p1, 15 points) (again, without looking), [`2025_4 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_4.pdf>) (p1, 15 points).
3. The rest of [the list](PLAN.md#step-13-complex-integrals) is for spare time.

---

## Step 14: Laurent series and residues

Two lessons again: 14a writes a function as a series, 14b uses one number from that series to calculate integrals. You need partial fractions and the geometric series from [Before step 12, E and F](#e-partial-fractions).

### 14a. Laurent series

**In one sentence:** you write a fraction as an endless sum of powers of z, and powers below zero like 1/z are allowed too.

**Words**

| English | Slovenian exam term | What it means |
|---|---|---|
| expand into a Laurent series | **razvijte v Laurentovo vrsto** | write f as a sum of terms $`a_nz^n`$, n may be negative |
| ring | **kolobar** | the area between two circles, for example 1 < \|z\| < 2 |
| converges on | **konvergira na** | for these z the endless sum gives one finite number |
| partial fractions | **parcialni ulomki** | splitting one fraction into easy ones |

**The idea.** The geometric series needs |q| < 1. So for $`\dfrac{1}{z+a}`$ there are two ways, and the area tells you which:

| Where you are | Take out | You get | q |
|---|---|---|---|
| \|z\| smaller than \|a\| | the number a | $`\dfrac1a\cdot\dfrac{1}{1+z/a}`$ | −z/a |
| \|z\| bigger than \|a\| | z | $`\dfrac1z\cdot\dfrac{1}{1+a/z}`$ | −a/z |

Rule in words: **take out the bigger one.** Then what is left is small, and small is what q must be.

**Do it with me 1: very easy.** Write $`\dfrac{1}{z+2}`$ as a series, once for |z| < 2 and once for |z| > 2.

For |z| < 2 the 2 is bigger, so take out 2:

```math
\frac{1}{z+2} = \frac12\cdot\frac{1}{1-\left(-\frac z2\right)} = \frac12\sum_{n=0}^\infty\left(-\frac z2\right)^n = \frac12-\frac z4+\frac{z^2}{8}-\dots
```

For |z| > 2 the z is bigger, so take out z:

```math
\frac{1}{z+2} = \frac1z\cdot\frac{1}{1-\left(-\frac2z\right)} = \frac1z\sum_{n=0}^\infty\left(-\frac2z\right)^n = \frac1z-\frac{2}{z^2}+\frac{4}{z^3}-\dots
```

Same function, two different sums, each for its own area. That's normal.

**Do it with me 2: exam level.** This is `2025_1 no. 2`, page 1, 15 points: expand

```math
f(z)=\frac{5z-1}{z^2-z-2}
```

into a Laurent series on the ring 1 < |z| < 2. Also justify what the residue of f at $`z_0=0`$ is. (The residue is the topic of 14b. For now: the number in front of $`\frac1z`$ in the series that is valid right next to 0.)

1. **Factor:** roots of $`z^2-z-2`$ are $`\frac{1\pm\sqrt{1+8}}2=\frac{1\pm3}2`$, so 2 and −1. Bottom = $`(z-2)(z+1)`$.
2. **Partial fractions:** $`5z-1=A(z+1)+B(z-2)`$. z = 2: 9 = 3A, A = 3. z = −1: −6 = −3B, B = 2.

```math
f(z)=\frac{3}{z-2}+\frac{2}{z+1}
```

3. **Draw the ring** and compare each fraction with it:

```
0 ----1====ring====2----    |z|
      ^            ^
   z+1: |z| > 1    z-2: |z| < 2
   take out z      take out the number -2
```

4. **First fraction** (|z| < 2, the number wins):

```math
\frac{3}{z-2}=\frac{3}{-2\left(1-\frac z2\right)}=-\frac32\sum_{n=0}^\infty\left(\frac z2\right)^n=-\sum_{n=0}^\infty\frac{3z^n}{2^{n+1}}
```

5. **Second fraction** (|z| > 1, z wins):

```math
\frac{2}{z+1}=\frac{2}{z\left(1-\left(-\frac1z\right)\right)}=\frac2z\sum_{n=0}^\infty\left(-\frac1z\right)^n=\sum_{n=0}^\infty\frac{2(-1)^n}{z^{n+1}}
```

6. **Add them:**

```math
f(z)=\sum_{n=0}^\infty\frac{2(-1)^n}{z^{n+1}}-\sum_{n=0}^\infty\frac{3z^n}{2^{n+1}}
```

7. **The trap question.** The residue at 0 is **0**, because 0 is not a singularity of f: you can put z = 0 in and get 1/2. The 2/z in our series doesn't count, because this series is valid on the ring and not right next to 0.

### 14b. Residues

**In one sentence:** the residue is the one number a singularity leaves behind when you walk around it, and the integral around a closed curve is 2πi times the sum of those numbers.

**Words**

| English | Slovenian exam term | What it means |
|---|---|---|
| residue | **residuum** | the coefficient of $`\frac{1}{z-z_0}`$ in the series **next to** $`z_0`$ |
| removable singularity | **odpravljiva singularnost** | no negative powers at all, residue 0 |
| pole of order n | **pol n-te stopnje (n-tega reda)** | the lowest power is $`\frac{1}{(z-z_0)^n}`$. Order 1 is called a simple pole (**pol prve stopnje**) |
| essential singularity | **bistvena singularnost** | endless many negative powers |
| residue theorem | **izrek o residuih** | the formula below |

**The idea.** Integrate a series around 0 term by term. Every power $`z^n`$ has an antiderivative and gives 0 on a closed curve, except $`\frac1z`$, which gives 2πi (you saw it in step 13). So only the coefficient of 1/z survives. For a closed curve C in the positive direction you add up the residues of the singularities **inside** C, and only those:

```math
\oint_C f(z)\,dz = 2\pi i\sum \text{res}
```

**How to get a residue.** First say what kind of point it is, then pick:

| Kind | Do this |
|---|---|
| simple pole (order 1), a fraction you can factor | cover (cancel) the factor $`z-z_0`$ and put $`z_0`$ into the rest |
| simple pole of $`\frac{g}{h}`$ (g top, h bottom), bottom can't be factored | $`\dfrac{g(z_0)}{h'(z_0)}`$ |
| pole of order n | multiply by $`(z-z_0)^n`$, differentiate n − 1 times, put in $`z_0`$, divide by (n − 1)! |
| you have the series next to $`z_0`$ | read the coefficient of $`\frac1{z-z_0}`$ |

The sign ! means multiply down: 3! = 3·2·1 = 6.

**Do it with me 1: very easy.** Calculate $`\displaystyle\oint_{|z|=1}\frac{dz}{z(z+2)}`$.

1. Singularities: 0 and −2, both simple. Inside |z| = 1 is only 0.
2. Cover the factor z and put in 0: $`\text{res}_{z=0}=\dfrac{1}{0+2}=\dfrac12`$.
3. Result $`2\pi i\cdot\frac12=\pi i`$.

With the bigger circle |z| = 3 both points are inside. At −2: cover (z + 2), put −2 in: $`-\frac12`$. The sum is 0, so that integral is 0.

**Do it with me 2: exam level.** This is `2025_3 no. 5`, page 3, 30 points.

```math
f(z)=\frac{3}{z^4(z+3)}
```

**(a) Where is f analytic?** Everywhere except where the bottom is 0: everywhere except z = 0 and z = −3.

**(b) Series on 0 < |z| < 3, then on |z| > 3, and the type of the point 0.** Leave $`\frac1{z^4}`$ alone, it's already a power of z. Only work on $`\frac{3}{z+3}`$.

Area 0 < |z| < 3 (the disc around 0 without the point 0 itself), take out the 3:

```math
f=\frac1{z^4}\cdot\frac{3}{3\left(1+\frac z3\right)}=\frac1{z^4}\sum_{n=0}^\infty\left(-\frac z3\right)^n=\sum_{n=0}^\infty\frac{(-1)^n}{3^n}z^{n-4}
```

Area |z| > 3, take out z:

```math
f=\frac1{z^4}\cdot\frac{3}{z\left(1+\frac3z\right)}=\frac{3}{z^5}\sum_{n=0}^\infty\left(-\frac3z\right)^n=\sum_{n=0}^\infty\frac{(-1)^n3^{n+1}}{z^{n+5}}
```

The type is read from the **first** series, because that one is valid next to 0. Its lowest power is $`z^{-4}`$, so 0 is a **pole of order 4**.

**(c) Residue at 0.** In the first series we need $`z^{n-4}=z^{-1}`$, so n = 3:

```math
\text{res}_{z=0}f=\frac{(-1)^3}{3^3}=-\frac1{27}
```

The second series has no 1/z at all. It would tell you 0, and that is **wrong**, because it isn't valid next to 0.

The same with the formula for order 4. Three derivatives of $`3(z+3)^{-1}`$ are $`-3(z+3)^{-2}`$, $`6(z+3)^{-3}`$, $`-18(z+3)^{-4}`$. So: $`\dfrac1{3!}\left(\dfrac{3}{z+3}\right)'''=\dfrac16\cdot\dfrac{-18}{(z+3)^4}`$, and at z = 0 this is $`-\dfrac{3}{81}=-\dfrac1{27}`$. Same number.

**(d) Integral of f around |z + 4| = 2, positive direction.**

1. Centre −4, radius 2.
2. Distance from −4 to −3 is 1, **inside**. Distance from −4 to 0 is 4, **outside**.

```
   -6    -5    -4    -3    -2    -1     0
----(-----+-----c-----x-----)-----+-----x----
           centre    inside          outside
```

3. −3 is a simple pole. Cover (z + 3): $`\text{res}=\dfrac{3}{(-3)^4}=\dfrac{3}{81}=\dfrac1{27}`$.
4. Result $`2\pi i\cdot\dfrac1{27}=\dfrac{2\pi i}{27}`$.

**Do it with me 3: sin z in the bottom.** In 12b you solved $`4\sin z+3i=0`$. Now calculate

```math
\oint_{|z+i|=1}\frac{dz}{4\sin z+3i}
```

1. **Singularities** = the solutions: $`\pi+2k\pi+i\log2`$ and $`2k\pi-i\log2`$.
2. **Inside?** Centre −i, radius 1. log 2 is between 0 and 1 (because $`e^0=1`$ and $`e^1\approx2{,}7`$). So $`-i\log2`$ lies between 0 and −i, **inside**. All others have a real part at least π away from 0, so their distance from −i is more than 1: **outside**.
3. **Residue with $`g/h'`$:** g = 1, $`h'=4\cos z`$. At $`z=-i\log2`$ we had $`e^{iz}=2`$ and $`e^{-iz}=\frac12`$, so $`\cos z=\dfrac{2+\frac12}2=\dfrac54`$ and $`h'=5`$. Residue $`\frac15`$.
4. Result $`\dfrac{2\pi i}5`$.

This is how `2026_1 no. 5` (30 points) and `K2 2022 no. 6` are built: part a) an equation, part b) this kind of integral.

**Your turn**

1. Expand $`\dfrac{1}{z-3}`$ for |z| < 3 and for |z| > 3.
2. $`f=\dfrac{3z}{(z-1)(z+2)}`$: expand on 1 < |z| < 2, then calculate $`\oint_{|z|=3}f\,dz`$.
3. $`f=\dfrac{1}{z^2(z-1)}`$: both residues, then $`\oint f\,dz`$ around |z| = 2 and around |z| = ½.

All curves go in the positive direction.

<details><summary>Answers</summary>

1. |z| < 3: $`-\dfrac13\sum\left(\dfrac z3\right)^n=-\sum\dfrac{z^n}{3^{n+1}}`$. |z| > 3: $`\dfrac1z\sum\left(\dfrac3z\right)^n=\sum\dfrac{3^n}{z^{n+1}}`$.
2. $`f=\dfrac{1}{z-1}+\dfrac{2}{z+2}`$. Series: $`\sum\dfrac{1}{z^{n+1}}+\sum\dfrac{(-1)^nz^n}{2^n}`$. Both points are inside |z| = 3, the residues are 1 and 2, result $`6\pi i`$.
3. At 1: $`\dfrac1{1^2}=1`$. At 0, order 2: $`\left(\dfrac1{z-1}\right)'=-\dfrac1{(z-1)^2}`$, at 0 that is −1. Around |z| = 2 the sum is 0, so the integral is 0. Around |z| = ½ only 0 is inside: $`-2\pi i`$.

</details>

**Stuck?**

- $`z-2`$ with the number taken out is $`-2(1-\frac z2)`$. The minus in front gets lost a lot.
- You read the residue from the series for big |z|. Use the one that starts at 0 <.
- You took all singularities. Draw the circle first, always.
- For order n you differentiate n − 1 times, not n times.

**Done when:** you can say out loud why the two series in `2025_3 no. 5` are different and which one gives the residue.

**Next**

1. Look through P24 p6–10 (known series, Laurent, residue) and P25 p2–8 (types, formulas, theorem).
2. Core, series: [`2025_1 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_1.pdf>) (p1, 15 points) (again, without looking), [`2018_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_1.pdf>) (p2, 10 points), [`2023_4 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2023_4.pdf>) (p2, 20 points).
3. Core, integrals: [`2025_3 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_3.pdf>) (p3, 30 points) (again, without looking), [`2026_1 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) (p3, 30 points) now part b), [`K2 2022 no. 6`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2022_2.pdf>) (p3).
4. The rest of [both lists](PLAN.md#step-14-laurent-series-and-residues) is for spare time.

---

## Step 15: Real integrals with residues

**In one sentence:** some normal integrals with x are hard by hand, but if you see them as a walk around a closed curve in the complex plane, one residue gives the answer.

These are new: in the past papers we have they appear from 2025 on. So there are only three to practise on, and it's worth knowing the method well.

**Words**

| English | Slovenian exam term | What it means |
|---|---|---|
| real integral | **realni integral** | a normal integral with x |
| unit circle | **enotska krožnica** | \|z\| = 1 |
| upper half plane | **zgornja polravnina** | all z with imaginary part above 0 |
| even function | **soda funkcija** | f(−x) = f(x), mirror image over the y axis |

There are two types. Look at the limits: **0 to 2π** is type 1, **infinity** is type 2.

### Type 1: cos or sin, from 0 to 2π

**The idea.** When x goes from 0 to 2π, the point $`z=e^{ix}`$ goes once around the unit circle. And $`e^{-ix}=\frac1z`$, so the formulas for cos and sin from 12b let you replace x by z everywhere:

```math
\cos x=\frac{z+\frac1z}{2},\qquad \sin x=\frac{z-\frac1z}{2i},\qquad dx=\frac{dz}{iz}
```

The last one: $`dz=ie^{ix}dx=iz\,dx`$, so $`dx=\dfrac{dz}{iz}`$. The z from it is helpful, it removes the $`\frac1z`$.

**Do it with me 1: easy numbers.** $`\displaystyle\int_0^{2\pi}\frac{dx}{17+8\cos x}`$

1. **Replace:** $`8\cos x=4z+\dfrac4z`$.
2. **Multiply by the z from dx:** $`z\left(17+4z+\dfrac4z\right)=4z^2+17z+4`$. So the integral is

```math
\frac1i\oint_{|z|=1}\frac{dz}{4z^2+17z+4}
```

3. **Roots:** $`z=\dfrac{-17\pm\sqrt{289-64}}8=\dfrac{-17\pm15}8`$, so $`-\frac14`$ and −4.
4. **Factor, with the 4 in front:** $`4\left(z+\frac14\right)(z+4)`$.
5. **Inside |z| = 1** is only $`-\frac14`$. Its residue: $`\dfrac{1}{4\left(-\frac14+4\right)}=\dfrac1{-1+16}=\dfrac1{15}`$.
6. **Result:** $`\dfrac1i\cdot2\pi i\cdot\dfrac1{15}=\dfrac{2\pi}{15}`$. No i left, positive, good.

**Do it with me 2: exam level.** This is `2025_4 no. 3`, page 2, 15 points: with the residue theorem calculate $`\displaystyle\int_0^{2\pi}\frac{dx}{2+\cos x}`$.

1. **Replace:** $`\displaystyle\oint_{|z|=1}\frac{1}{2+\frac{z+1/z}{2}}\cdot\frac{dz}{iz}`$.
2. **Multiply the bottom by z:** $`z\left(2+\dfrac z2+\dfrac1{2z}\right)=2z+\dfrac{z^2}2+\dfrac12=\dfrac{z^2+4z+1}{2}`$. The 2 goes to the top:

```math
\frac2i\oint_{|z|=1}\frac{dz}{z^2+4z+1}
```

3. **Roots:** $`z=\dfrac{-4\pm\sqrt{16-4}}2=\dfrac{-4\pm2\sqrt3}2=-2\pm\sqrt3`$.
4. **Inside?** √3 is between 1 and 2. So $`-2+\sqrt3`$ is between −1 and 0, **inside**. And $`-2-\sqrt3`$ is below −3, **outside**.
5. **Residue at** $`z_1=-2+\sqrt3`$: the other factor is $`z-z_2`$, so

```math
\text{res}=\frac{1}{z_1-z_2}=\frac{1}{(-2+\sqrt3)-(-2-\sqrt3)}=\frac{1}{2\sqrt3}
```

6. **Result:**

```math
\frac2i\cdot2\pi i\cdot\frac1{2\sqrt3}=\frac{2\pi}{\sqrt3}=\frac{2\pi\sqrt3}{3}
```

   The last step is times $`\frac{\sqrt3}{\sqrt3}`$, to get the root out of the bottom.

7. **Check** with the formula from PLAN.md, $`\dfrac{2\pi}{\sqrt{a^2-b^2}}`$ with a = 2, b = 1: $`\dfrac{2\pi}{\sqrt3}`$. Same.

### Type 2: a fraction, over the whole x axis

**The idea.** Walk along the x axis from −R to R and go back on a big half circle above it. That's a closed curve.

```
          _______
        /    * i  \        * = singularity inside
      /             \
     |               |
 ----+-------0-------+---->  x
    -R               R
```

When R gets huge, the half circle adds nothing, **if** the degree of the bottom is at least 2 more than the degree of the top (P26 p6). The bottom also must not be 0 anywhere on the x axis. The curve goes in the positive direction, so

```math
\int_{-\infty}^\infty f(x)\,dx = 2\pi i\sum\text{res}\qquad\text{only singularities with a positive imaginary part}
```

**Do it with me 3: very easy.** $`\displaystyle\int_{-\infty}^{\infty}\frac{dx}{x^2+1}`$

1. Degrees: top 0, bottom 2. Allowed.
2. $`z^2+1=(z-i)(z+i)`$. Upper half: only i.
3. Cover (z − i): $`\text{res}=\dfrac1{i+i}=\dfrac1{2i}`$.
4. Result: $`2\pi i\cdot\dfrac1{2i}=\pi`$. That's what arctan gives too.

**Do it with me 4: exam level** (my own numbers, same type as `2025_2 no. 3`, so that one stays new for you). $`\displaystyle\int_0^\infty\frac{4x^2}{(x^2+1)^2}\,dx`$

1. **From 0 to ∞:** the function is even, so the integral is half of the one from −∞ to ∞. Write this down.
2. **Degrees:** top 2, bottom 4. Allowed.
3. **Singularities:** $`(z^2+1)^2=(z-i)^2(z+i)^2`$. In the upper half: i, a pole of **order 2**.
4. **Order 2 means one derivative.** Multiply by $`(z-i)^2`$ and differentiate the rest:

```math
\left(\frac{4z^2}{(z+i)^2}\right)'=\frac{8z(z+i)^2-4z^2\cdot2(z+i)}{(z+i)^4}=\frac{8z(z+i)-8z^2}{(z+i)^3}=\frac{8iz}{(z+i)^3}
```

5. **Put in i:** top $`8i\cdot i=-8`$. Bottom $`(2i)^3=8i^3=-8i`$. So $`\text{res}=\dfrac{-8}{-8i}=\dfrac1i=-i`$.
6. **Result:** $`\dfrac12\cdot2\pi i\cdot(-i)=\pi`$.

**Your turn**

1. $`\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+4}`$
2. $`\displaystyle\int_0^{2\pi}\frac{dx}{13+5\cos x}`$
3. $`\displaystyle\int_0^{2\pi}\frac{dx}{5+4\sin x}`$

<details><summary>Answers</summary>

1. Singularity 2i, $`\text{res}=\dfrac1{4i}`$, result $`\dfrac\pi2`$.
2. $`\dfrac2i\displaystyle\oint\dfrac{dz}{5z^2+26z+5}`$, and $`5z^2+26z+5=5\left(z+\tfrac15\right)(z+5)`$. $`\text{res}_{-1/5}=\dfrac1{-1+25}=\dfrac1{24}`$. Result $`\dfrac{4\pi}{24}=\dfrac\pi6`$.
3. $`4\sin x=\dfrac2i\left(z-\dfrac1z\right)`$. Times iz the bottom becomes $`2z^2+5iz-2`$. Roots $`\dfrac{-5i\pm3i}4`$: $`-\dfrac i2`$ (inside) and −2i. $`\text{res}=\dfrac1{2\left(-\frac i2+2i\right)}=\dfrac1{3i}`$. Result $`\dfrac{2\pi}3`$.

</details>

**Stuck?**

- An i is left in the result: you lost the 1/i from $`dx=\frac{dz}{iz}`$.
- The result is wrong by a factor: you forgot the number in front of the factored quadratic, or the 2 that went to the top.
- You used both roots in type 1, or the lower singularities in type 2.
- You forgot the half when the integral starts at 0.

**Done when:** `2026_4 no. 3` takes you 12 minutes.

**Next**

1. Look through P26 p3–9.
2. Core, all three that exist: [`2025_4 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_4.pdf>) (p2, 15 points) (again, without looking), [`2026_4 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_4.pdf>) (p2, 15 points), [`2025_2 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_2.pdf>) (p2, 15 points).
3. Spare time: the four extra integrals with answers in [PLAN.md](PLAN.md#step-15-real-integrals-with-residues).

---

## Step 16: Mappings

**In one sentence:** a function takes every point of a region to a new place, and you have to draw where the region ends up. Three points and one test point are enough.

**Words**

| English | Slovenian exam term | What it means |
|---|---|---|
| mapping | **preslikava** | a function seen as moving points, z goes to w = f(z) |
| Möbius mapping | **lomljena linearna preslikava** | $`w=\dfrac{az+b}{cz+d}`$ |
| image | **slika** | where the points land |
| border | **rob** | the edge of the region |
| find and sketch the region | **poiščite in skicirajte območje** | the drawing is part of the answer |
| conformal | **konformna** | it keeps angles and the direction of turning |

**The idea.** One fact does all the work (P27 p7): a Möbius mapping turns **circles and lines into circles and lines**. A circle may become a line and the other way round. And a circle or line is fixed by three points. So:

1. Draw the region and its border.
2. Pick three points on each piece of the border and map them.
3. Is ∞ one of the results? Then the image is a **line**. If not, it's a circle, or a line if the three results lie on one line. A piece of the border gives only a piece of it: the piece through your three results.
4. Map one point from inside the region. The image region is on that side.
5. Sketch it and write the points on it.

**What to do with ∞.** Think of it as one point very far away, in every direction. Every line goes through it.

- The point where the bottom is 0 goes to ∞.
- ∞ goes to $`\frac ac`$, the numbers in front of the z. For $`\frac{z}{z-2}`$ that's 1: with a huge z the −2 doesn't matter.

**The mapping w = az + b** is easier: turn by the angle of a, stretch by |a|, then shift by b. Shapes stay the same.

**Do it with me 1: very easy.** Where does $`w=\dfrac1z`$ take the region $`x\ge1`$ (everything to the right of the vertical line through 1)?

1. Border: the line x = 1. Three points: 1, 1 + i, and ∞.
2. Map them:
   - 1 goes to 1
   - 1 + i goes to $`\dfrac1{1+i}=\dfrac{1-i}{2}`$
   - ∞ goes to 0
3. No ∞ in the results, and the three points aren't on one line, so the image is a **circle**.
4. Which circle? Also 1 − i goes to $`\dfrac{1+i}2`$. The four points 0, 1, ½ + ½i, ½ − ½i all have the distance ½ from ½. So: centre ½, radius ½.
5. Test point 2 (inside the region) goes to ½, which is **inside** the circle.

**Answer:** the disc $`\left|w-\frac12\right|\le\frac12`$, without the point 0 (only ∞ goes there).

**When you can't see the centre:** it has the same distance to all three points. Example 0, 2, 1 + i. Same distance from 0 and 2 means the centre is 1 + qi. Same distance from 0 and 1 + i means $`1+q^2=(1-q)^2=1-2q+q^2`$, so q = 0. Centre 1, radius 1.

**Do it with me 2: exam level.** This is `2025_1 no. 3`, page 2, 10 points: find and sketch the region to which

```math
f(z)=\frac{z}{z-2}
```

takes the half disc in the picture: centre 1, radius 1, the upper half.

```
 Im
  1 |      _ 1+i _
    |    /         \
    |   |           |
  --0---+-----1-----2---- Re
```

1. **The border has two pieces:** the segment from 0 to 2 on the real axis, and the half circle through 0, 1 + i, 2.
2. **Map the points.** 0 and 2 are on both pieces.
   - $`f(0)=0`$
   - $`f(1)=\dfrac1{-1}=-1`$
   - $`f(2)=\infty`$, because the bottom is 0
   - $`f(1+i)=\dfrac{1+i}{-1+i}`$. Multiply by the conjugate −1 − i: top $`(1+i)(-1-i)=-(1+i)^2=-2i`$, bottom 1 + 1 = 2. So $`f(1+i)=-i`$.
3. **The segment** goes through 0, −1, ∞. That's a line: the real axis, and from it the part that starts at 0, goes through −1 and on to infinity. So the **negative real axis**.
4. **The half circle** goes through 0, −i, ∞. Also a line: the **negative imaginary axis**.
5. **Which side?** These two half lines cut the plane into the third quadrant (**tretji kvadrant**, the quarter at the bottom left) and all the rest. Take a point inside the half disc, $`z=1+\frac i2`$:

```math
f=\frac{1+\frac i2}{-1+\frac i2}=\frac{2+i}{-2+i}=\frac{(2+i)(-2-i)}{4+1}=\frac{-(2+i)^2}{5}=\frac{-3-4i}{5}
```

   Both parts are negative, so it's in the third quadrant.

6. **Answer: the third quadrant**, Re w ≤ 0 and Im w ≤ 0.

```
            Im
             |
   -1        |
 ---o--------0------ Re
 ############|
 ############o -i
 ############|
```

**Your turn**

1. Where does $`w=2iz+1`$ take the disc |z| ≤ 1?
2. Where does $`w=\dfrac{z-1}{z+1}`$ take the right half plane x ≥ 0? Use 0, i, ∞ on the border and 1 as the test point.
3. Where does $`w=\dfrac{z}{z-1}`$ take the disc |z| ≤ 1? Use −1, i, 1 on the border and 0 as the test point.

<details><summary>Answers</summary>

1. Turn by 90°, stretch by 2, shift by 1: the disc with centre 1 and radius 2.
2. 0 → −1, i → i, ∞ → 1: the circle |w| = 1. 1 → 0, which is inside. So the disc |w| ≤ 1 (the point 1 itself is only the image of ∞).
3. −1 → ½, i → $`\dfrac{1-i}2`$, 1 → ∞: the line Re w = ½. 0 → 0, which is left of it. So the half plane Re w ≤ ½.

</details>

**Stuck?**

- You guessed the side. Always map a test point, it takes a minute.
- If the point where the bottom is 0 lies **inside** the region, the image contains ∞. Then the image of a circle border is the **outside** of a circle, not the inside.
- You took only a piece of the border. A half disc has two pieces, a wedge too.
- ∞ doesn't go to ∞ unless there is no z in the bottom.

**Done when:** you get the right side every time, and the sketch has the mapped points written on it.

**Next**

1. Look through P26 p10–12 (conformal) and P27 p4–7.
2. Core: [`2025_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_1.pdf>) (p2, 10 points) (again, without looking), [`2026_3 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_3.pdf>) (p2, 15 points), [`2024_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2024_1.pdf>) (p2, 15 points).
3. The rest of [the list](PLAN.md#step-16-mappings) is for spare time.

---

**After step 16:** do the [checkpoint in PLAN.md](PLAN.md#two-checkpoints), then go back to [LESSONS-1.md](LESSONS-1.md) for steps 4 and 5, and on to [LESSONS-2.md](LESSONS-2.md).
