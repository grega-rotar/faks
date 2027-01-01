# Matematika III from zero, part 2: fields and the three theorems (steps 6 to 11)

[PLAN.md](PLAN.md) has the formulas, the order and the problem lists. This file explains what the formulas mean and how to use them. Keep both open.

**Lessons:** [LESSONS-1](LESSONS-1.md) steps 0–5 · LESSONS-2 steps 6–11 (you are here) · [LESSONS-3](LESSONS-3.md) steps 12–16

- [Before you start: what a vector field is](#before-you-start-what-a-vector-field-is)
- [Step 6: Gradient, divergence, rotor, potential](#step-6-gradient-divergence-rotor-potential)
- [Step 7: Line integrals](#step-7-line-integrals)
- [Which theorem: Green, Gauss or Stokes?](#which-theorem-green-gauss-or-stokes)
- [Step 8: Green](#step-8-green)
- [Step 9: Surface integrals](#step-9-surface-integrals)
- [Step 10: Gauss](#step-10-gauss)
- [Step 11: Stokes](#step-11-stokes)

**How to read it:** have paper next to you. Cover each worked example, try the next line yourself, then uncover it. No calculator, because you won't have one in the exam.

**What you need from part 1:** partial derivatives (lesson 0.3), integrals (0.4), sine and cosine (0.5), dot and cross product (0.6), polar coordinates (0.8), parametrising a [curve](LESSONS-1.md#step-1-curves) and a [surface](LESSONS-1.md#step-2-surfaces), and for the theorems the [double](LESSONS-1.md#step-4-double-integral) and [triple](LESSONS-1.md#step-5-triple-integral) integral.

**Names of exams:** `2025_2 no. 4` is question 4 in the file `izp_mat3_2025_2.pdf`, `K2 2024 no. 1` is question 1 in the second kolokvij `kol_mat3_2024_2.pdf`. The [text copies](<text/3 Naloge in izpiti>) have the question and the solution under it, so cover the solution.

---

## Before you start: what a vector field is

Think of two weather maps.

- **Temperature map.** At every place there is one **number**. This is a **scalar field** = **skalarno polje**, written $`u(x,y,z)`$.
- **Wind map.** At every place there is an **arrow**: where the wind blows and how strongly. This is a **vector field** = **vektorsko polje**, written $`\vec V(x,y,z)`$.

An arrow in space needs three numbers, so a vector field is three functions packed together:

```math
\vec V=(P,\,Q,\,R)
```

P says how much the arrow points along x, Q along y, R along z. Each of them can depend on x, y and z. In the lectures they are called $`v_1, v_2, v_3`$.

**How to draw one:** pick a point, put its numbers into the formula, draw the arrow that comes out. Two fields in the plane, with the point (0, 0) in the middle:

```text
   A = (x, y)  "source"            B = (-y, x)  "whirl"

      ↖    ↑    ↗                     ↙    ←    ↖

      ←    ·    →                     ↓    ·    ↑

      ↙    ↓    ↘                     ↘    →    ↗
```

Check three arrows yourself:

| Point | A = (x, y) | B = (−y, x) |
|---|---|---|
| (1, 0), right of the centre | (1, 0), to the right | (0, 1), up |
| (0, 1), above the centre | (0, 1), up | (−1, 0), to the left |
| (−1, 0), left of the centre | (−1, 0), to the left | (0, −1), down |

Keep these two pictures in your head. A flows **out** of the middle. B goes **around** the middle. Most of steps 6 to 11 is one of these questions about a field:

| Question | Name | Step |
|---|---|---|
| Does it flow out of a point? | divergence | 6 |
| Does it spin at a point? | rotor | 6 |
| How much does it push me along a path? | line integral, 2nd kind | 7 |
| How much flows through a surface? | surface integral, 2nd kind (flux) | 9 |
| How are inside and edge connected? | Green, Gauss, Stokes | 8, 10, 11 |

---

## Step 6: Gradient, divergence, rotor, potential

### In one sentence

Three small recipes made of partial derivatives tell you where a number field grows fastest (grad), where a vector field flows out (div) and where it spins (rot). The three theorems can't be used without them.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| partial derivative $`u_x`$ | parcialni odvod | derivative with respect to x, where y and z are treated as plain numbers |
| gradient, $`\operatorname{grad}u`$ or $`\nabla u`$ | gradient | arrow in the direction where u grows fastest |
| directional derivative | smerni odvod | how fast u changes if you go in a given direction |
| divergence, $`\operatorname{div}\vec V`$ | divergenca | number: how much flows out of a point |
| curl, $`\operatorname{rot}\vec V`$ | rotor | arrow: the axis and strength of the spin |
| potential | potencial | a scalar field u with $`\operatorname{grad}u=\vec V`$ |
| potential field | potencialno polje | a field that has a potential |
| level surface | nivojska ploskev | all points where u has the same value |

The sign ∇ is called "nabla". It only means "take the partial derivatives".

### The idea

**Gradient: you stand on a hill.** The height is u. The gradient is an arrow on the map (not up into the air). It shows which way to walk for the steepest climb, and its length says how steep it is there. Walk across the slope and the height doesn't change, so the gradient is perpendicular to the lines of equal height. In space it is perpendicular to the level surface.

If you walk in another direction $`\vec e`$, you feel only a part of the steepness:

```math
\frac{\partial u}{\partial\vec e}=\operatorname{grad}u\cdot\frac{\vec e}{|\vec e|}
```

The dot is the dot product: multiply matching components and add. We divide by the length $`|\vec e|`$ because only the direction matters, not how long somebody drew the arrow.

**Divergence: a tap or a drain.** Put a tiny box around a point. More flows out than in: div > 0, there is a tap inside (**izvir**). More flows in: div < 0, a drain (**ponor**). Field A above has div = 1 + 1 = 2 everywhere.

**Rotor: a tiny paddle wheel.** Put it in the water. If it turns, rot is not zero. The axis of the wheel is the direction of rot, by the right-hand rule: fingers turn with the water, the thumb is rot. Field B lies in the plane, spins counterclockwise, and has rot = (0, 0, 2), straight up at you.

**The recipes** for $`\vec V=(P,Q,R)`$:

```math
\operatorname{grad}u=(u_x,\,u_y,\,u_z)\qquad \operatorname{div}\vec V=P_x+Q_y+R_z
```

```math
\operatorname{rot}\vec V=(R_y-Q_z,\;\;P_z-R_x,\;\;Q_x-P_y)
```

How to remember rot: component number 1 uses only letters 2 and 3, component 2 uses 3 and 1, component 3 uses 1 and 2. Always in the circle x → y → z → x and P → Q → R → P.

**What goes in, what comes out.** Some exam questions ask only this.

| Operation | You put in | You get |
|---|---|---|
| grad | a scalar field (numbers) | a vector field |
| div | a vector field | a scalar field (numbers) |
| rot | a vector field | a vector field |

So rot(grad u) makes sense and is always (0, 0, 0). But rot(div V) does not exist, because div V is a number and rot needs a vector.

**Potential.** Sometimes a vector field is the gradient of some u. Then the whole field hides in one function, and step 7 becomes very short. The test is rot V = (0, 0, 0). In this course's exercises the test is enough (Sklop 06 p6 says so). In the theory exam you must add a condition on the region. Either every loop in it can be shrunk to a point without leaving it (**enostavno povezano območje**, P16 p8), or it has one point from which you see all the others in a straight line (**zvezdasto območje**, star-shaped, P13 2026 p14–15).

### Do it with me

**Easy.** For $`\vec V=(2xy,\;x^2+z,\;y)`$ find div, rot and the potential if there is one.

1. Name the parts: P = 2xy, Q = x² + z, R = y.
2. div: $`P_x=2y`$ (y is a plain number here), $`Q_y=0`$ (there is no y in Q), $`R_z=0`$. So div V = 2y.
3. rot, one component at a time:
   - $`R_y-Q_z=1-1=0`$
   - $`P_z-R_x=0-0=0`$
   - $`Q_x-P_y=2x-2x=0`$
4. rot V = (0, 0, 0), so there is a potential u with $`u_x=P`$, $`u_y=Q`$, $`u_z=R`$. Undo each derivative by integrating:
   - $`\int 2xy\,dx=x^2y`$, because y is only a number here and ∫2x dx = x²
   - $`\int (x^2+z)\,dy=x^2y+zy`$
   - $`\int y\,dz=yz`$
5. Collect every different term **once**: x²y and yz. So $`u=x^2y+yz+C`$.
6. Check by differentiating: $`u_x=2xy`$, $`u_y=x^2+z`$, $`u_z=y`$. That is V.

**Exam level:** [K2 2024 no. 1](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2024_2.pdf>), 15 points.

*Given are $`\vec e_1=(3,4,0)`$, $`\vec e_2=(-2,2,1)`$, the point T(2, 0, 1) and $`u=xyz^2-xz`$. Does u change faster in T in the direction e₁ or e₂? Find a vector in whose direction u changes even faster.*

1. Gradient: $`u_x=yz^2-z`$, $`u_y=xz^2`$ (there is no y in xz, so it gives 0), $`u_z=2xyz-x`$. In the last one the derivative of z² is 2z and the derivative of z is 1.
2. Put in x = 2, y = 0, z = 1:
   - $`u_x=0\cdot1-1=-1`$
   - $`u_y=2\cdot1=2`$
   - $`u_z=2\cdot2\cdot0\cdot1-2=-2`$

   So grad u(T) = (−1, 2, −2).
3. Lengths: $`|\vec e_1|=\sqrt{9+16+0}=\sqrt{25}=5`$ and $`|\vec e_2|=\sqrt{4+4+1}=\sqrt9=3`$.
4. Directional derivatives:

```math
\frac{(-1)\cdot3+2\cdot4+(-2)\cdot0}{5}=\frac{5}{5}=1\qquad\qquad \frac{(-1)(-2)+2\cdot2+(-2)\cdot1}{3}=\frac{4}{3}
```

5. 4/3 > 1, so u changes faster in the direction of e₂.
6. Fastest of all is the gradient itself, so take $`\vec e=(-1,2,-2)`$. The derivative in that direction is its length: $`\sqrt{1+4+4}=3`$, and 3 > 4/3.

### Your turn

1. u = x²y + z³. Find grad u in T(1, 2, 1) and the derivative in the direction $`\vec e=(2,-1,2)`$.
2. $`\vec V=(xz,\;-y^2,\;2yz)`$. Find div V and rot V. Does V have a potential?
3. $`\vec V=(2x+yz,\;xz+1,\;xy+2z)`$. Show that it has a potential and find it.

<details>
<summary><b>Answers</b></summary>

1. grad u = (2xy, x², 3z²), in T that is (4, 1, 3). $`|\vec e|=\sqrt{4+1+4}=3`$. Derivative = (4·2 − 1·1 + 3·2)/3 = **13/3**.
2. div V = z − 2y + 2y = **z**. rot V = (2z − 0, x − 0, 0 − 0) = **(2z, x, 0)**. It is not zero, so there is **no potential**.
3. rot V = (x − x, y − y, z − z) = (0, 0, 0). The three integrals are x² + xyz, then xyz + y, then xyz + z². Each term once: **u = x² + xyz + y + z² + C**.

</details>

### Stuck?

- **You forgot to divide by $`|\vec e|`$.** Then the answer depends on how long the arrow is, which makes no sense.
- **The middle component of rot has the wrong sign.** It is $`P_z-R_x`$, not $`R_x-P_z`$.
- **You added the three integrals of the potential.** Don't add. xyz appears three times but goes into u once.
- **A letter that is frozen gives 0, not itself.** The derivative of z with respect to x is 0. The derivative of xz with respect to x is z.

### Done when

You can check yourself without a solution: invent any u, compute grad u, then take the rot of that. You must get (0, 0, 0). Do five in a row without an error.

### Next

- Read [P11](<../originals/Matematika III/1 Predavanja/P11 - Uporaba trojnega integrala, skalarno in vektorsko polje, gradient (2022).pdf>) p11–20 (gradient), [P12](<../originals/Matematika III/1 Predavanja/P12 - Gradient, Laplaceov operator, divergenca (2025).pdf>) p6–10 (divergence), [P13 2026](<../originals/Matematika III/1 Predavanja/P13 - Rotor, Laplaceova enačba (2026, P16).pdf>) p3–18 (rotor and potential).
- Solved examples: [Sklop 06](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 06 - Teorija polja - 2026.pdf>) p3–5 (gradient, directional derivative), p7–8 (potential). More with answers on p10.
- Core problems: `K2 2024 no. 1` again on a blank page, `2019_2 no. 1`, `K2 2021 no. 1`. The rest of the [step 6 list](PLAN.md#step-6-gradient-divergence-rotor-potential) is for spare time.
- In `K2 2021 no. 1` the sign ∇g is grad g, and f∇g is a number times a vector: $`(fg_x,fg_y,fg_z)`$. You need the product rule, for example $`(fg_z)_y=f_yg_z+fg_{zy}`$.
- In `2019_2 no. 1` the official solution takes E = grad u. In physics, and in OE II, it is E = −grad u. In this exam follow the official way, and write down which one you use. Also, **log** in this course means the natural logarithm ln.

---

## Step 7: Line integrals

### In one sentence

You walk along a curve and add something up at every small step: either how heavy the curve is (1st kind) or how much the field pushes you (2nd kind).

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| line integral of the 1st kind | krivuljni integral 1. vrste | adding up along a curve, direction doesn't matter |
| line integral of the 2nd kind | krivuljni integral 2. vrste | adding up the push along a curve, direction matters |
| line density ρ ("ro") | dolžinska gostota | how much mass or charge per metre, in kg/m or C/m (As/m) |
| charge Q | naboj, količina naboja | in C = As |
| work | delo | force along a path, in J |
| segment | daljica | straight piece from A to B |
| closed curve | sklenjena / zaključena krivulja | it ends where it began |
| independent of the path | neodvisen od poti | only start and end matter |

### The idea

**1st kind: a string of beads.** Cut the curve into tiny pieces. Each piece has the length ds (in m). Its charge is density · length = ρ ds. Add them all.

A tiny step moves you by dx, dy and dz. Its length comes from Pythagoras:

```text
            /|
       ds  / |  dy          ds = √(dx² + dy² + dz²)
          /  |
         /___|
          dx
```

With a parametrisation $`\vec r(t)=(x(t),y(t),z(t))`$ a dot means "derivative by t", so $`dx=\dot x\,dt`$ and

```math
Q=\int_C\rho\,ds=\int_{t_1}^{t_2}\rho\,\sqrt{\dot x^2+\dot y^2+\dot z^2}\;dt\qquad (t_1<t_2)
```

A piece of string has no negative length. That's why t always goes from the smaller to the larger number here.

**2nd kind: walking in the wind.** The wind is $`\vec V`$, your tiny step is $`d\vec r=(dx,dy,dz)`$. Wind from behind helps (+), wind from the front works against you (−), wind from the side does nothing. This is exactly what the dot product measures:

```math
\int_C\vec V\cdot d\vec r=\int_C P\,dx+Q\,dy+R\,dz=\int_{t_{start}}^{t_{end}}(P\dot x+Q\dot y+R\dot z)\,dt
```

Turn around and every + becomes −. So here t goes from the **start** to the **end**, even if that is from 1 down to −1.

**Shortcut with the potential.** If V = grad u, the integral is only the difference of heights: $`u(\text{end})-u(\text{start})`$. Like hiking: how much higher you got doesn't depend on the trail. If the path is closed, you end where you began and the result is 0.

### Do it with me

**Easy, both kinds on the same road.** C is the segment from A(0, 0, 0) to B(3, 4, 0).

1. Segment from A to B: start + t · (end − start), t from 0 to 1. So x = 3t, y = 4t, z = 0.
2. Derivatives: $`\dot x=3`$, $`\dot y=4`$, $`\dot z=0`$.
3. **1st kind,** density ρ = x. Length factor: √(9 + 16 + 0) = 5. Density on the curve: ρ = 3t.

```math
\int_0^1 3t\cdot5\,dt=15\cdot\frac{t^2}{2}\Big|_0^1=\frac{15}{2}
```

4. **2nd kind,** field $`\vec V=(y,x,0)`$. On the curve V = (4t, 3t, 0).

```math
\int_0^1(4t\cdot3+3t\cdot4+0)\,dt=\int_0^1 24t\,dt=12t^2\Big|_0^1=12
```

5. Check with a potential: u = xy gives grad u = (y, x, 0) = V. So the result must be u(B) − u(A) = 3·4 − 0 = 12. Same.
6. From B back to A: the 1st kind stays 15/2, the 2nd kind becomes −12.

**Exam level, 1st kind:** [K2 2024 no. 2](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2024_2.pdf>), 15 points.

*Find the charge Q on the curve $`\vec r(t)=(-t^3,2t^3,3t^3)`$ from A(−8, 16, 24) to B(−1, 2, 3), if the line density is ρ = |y|.*

1. "Charge" and "density" mean 1st kind.
2. Find t for A: −t³ = −8, so t³ = 8 and t = 2. Check the other two: 2·8 = 16 and 3·8 = 24, good. For B: −t³ = −1, so t = 1. Check: 2 and 3, good.
3. Derivatives: $`\dot{\vec r}=(-3t^2,6t^2,9t^2)`$.
4. Length factor:

```math
\sqrt{9t^4+36t^4+81t^4}=\sqrt{126\,t^4}=\sqrt{9\cdot14}\;t^2=3\sqrt{14}\,t^2
```

5. Density: |y| = |2t³| = 2t³, because t is between 1 and 2 and so positive.
6. Integrate from the smaller t to the larger one, 1 to 2:

```math
Q=\int_1^2 2t^3\cdot3\sqrt{14}\,t^2\,dt=6\sqrt{14}\int_1^2t^5\,dt=6\sqrt{14}\cdot\frac{t^6}{6}\Big|_1^2=\sqrt{14}\,(64-1)=63\sqrt{14}
```

If you go from 2 to 1 because "A comes first", you get a negative charge. That is the trap of this question.

**Exam level, 2nd kind:** [K2 2021 no. 3](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2021_2.pdf>), 10 points.

*Compute $`\int_C(z+4x^2,\;x+y,\;z-xy)\cdot d\vec r`$ along $`\vec r(t)=(t,t^2,t^3)`$ from A(1, 1, 1) to B(−1, 1, −1).*

1. Is there a potential? One component is enough to see it: $`Q_x-P_y=1-0=1`$, not 0. No potential, so we parametrise.
2. x = t, so A is t = 1 and B is t = −1. Here we keep the order: **from 1 to −1**.
3. $`\dot{\vec r}=(1,2t,3t^2)`$.
4. The field on the curve: P = t³ + 4t², Q = t + t², R = t³ − t·t² = 0.
5. Dot product: (t³ + 4t²)·1 + (t + t²)·2t + 0 = t³ + 4t² + 2t² + 2t³ = 3t³ + 6t².
6. Integrate:

```math
\int_1^{-1}(3t^3+6t^2)\,dt=\Big(\frac{3t^4}{4}+2t^3\Big)\Big|_1^{-1}=\Big(\frac34-2\Big)-\Big(\frac34+2\Big)=-4
```

### Your turn

1. Mass of the upper half of the unit circle, r(t) = (cos t, sin t), 0 ≤ t ≤ π, with density ρ = y.
2. $`\int_C -y\,dx+x\,dy`$ once around the unit circle, counterclockwise.
3. $`\int_C 2xy\,dx+(x^2+z)\,dy+y\,dz`$ from A(1, 0, 2) to B(2, 3, 1).

<details>
<summary><b>Answers</b></summary>

1. Length factor √(sin²t + cos²t) = 1. $`\int_0^\pi\sin t\,dt=-\cos t\,\big|_0^\pi=1+1=`$ **2**.
2. dx = −sin t dt, dy = cos t dt. Under the integral you get (−sin t)(−sin t) + cos t · cos t = 1, from 0 to 2π: **2π**. This is the whirl field B, it pushes you all the way round.
3. This is the field from step 6 with u = x²y + yz. u(B) = 4·3 + 3·1 = 15, u(A) = 0. Result **15**. No curve needed.

</details>

### Stuck?

- **You mixed up the limits.** 1st kind: small t to large t. 2nd kind: start to end.
- **$`\sqrt{t^2}`$ is |t|, not t.** If t is negative somewhere, split the integral or change the sign there.
- **The terms are in a strange order.** In "… dz + … dx + … dy" the function before dx is P, before dy is Q, before dz is R.
- **You left x, y or z in the integral.** Once you have put the curve in, there may be only t.

### Done when

You read `K2 2022 no. 3` and know before you write anything that you will not need the curve. Then you get 2.

### Next

- Read [P13 2025](<../originals/Matematika III/1 Predavanja/P13 - Rotor, Laplaceova enačba, krivuljni integral 1. vrste (2025).pdf>) p19–25, [P14](<../originals/Matematika III/1 Predavanja/P14 - Krivuljni integral 1. in 2. vrste (2022).pdf>) p4–10, [P16](<../originals/Matematika III/1 Predavanja/P16 - Neodvisnost krivuljnega integrala od poti (2020).pdf>) p3–9 (path independence).
- Solved examples: [Sklop 07](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 07 - Krivuljni integrali - 2026.pdf>) p1–3 (1st kind) and p5–7 (2nd kind).
- Core problems, 1st kind: `2023_4 no. 2`, `K2 2024 no. 2` on a blank page, `2022_4 no. 2`.
- Core problems, 2nd kind: `K2 2021 no. 3` on a blank page, `2023_2 no. 1`, `K2 2022 no. 3`.
- The rest of the [step 7 lists](PLAN.md#step-7-line-integrals) is for spare time.

---

## Which theorem: Green, Gauss or Stokes?

Exam questions often say only "**s pomočjo ustreznega integralskega izreka**", "with the right integral theorem". So choosing it is part of the task. All three say the same thing:

> What happens along the **edge** = everything that happens **inside**, added up.

| Theorem | The edge | The inside | What you add up inside |
|---|---|---|---|
| **Green** | closed curve in the xy plane | the flat region in it | $`Q_x-P_y`$ (the spin) |
| **Stokes** | closed curve in space | a surface stretched over it | rot V (the spin) through that surface |
| **Gauss** | closed surface, a skin | the body in it | div V (the taps) |

### How to choose

Look at the end of the integral, not at the field.

```mermaid
flowchart TD
    A{"Is it along a curve<br/>or through a surface?"}
    A -->|"curve: dr, or dx dy dz"| B{"Is rot V = 0?"}
    A -->|"surface: dS, flux, pretok"| G{"Is the surface closed,<br/>the skin of a body?"}
    B -->|yes| B1["Potential:<br/>u at end minus u at start<br/>(closed curve: 0)"]
    B -->|no| C{"Is the curve closed?"}
    C -->|no| C1["Parametrise, step 7<br/>or in the plane: close it, then Green"]
    C -->|"yes, in the xy plane"| D["GREEN, step 8"]
    C -->|"yes, in space"| E["STOKES, step 11"]
    G -->|yes| H["GAUSS, step 10"]
    G -->|"no, and the field is easy"| I["Parametrise, step 9"]
    G -->|"no, and the field is ugly<br/>or the question wants a theorem"| J["Put a lid on it,<br/>then GAUSS"]
```

| Words in the question | Think of |
|---|---|
| dx and dy only, closed path, triangle, circle, "pozitivno orientirana" | Green |
| "presek med ploskvama" (intersection of two surfaces) and ∫ V · dr | Stokes |
| "pretok" and "rob telesa", "površina telesa", "zunanja stran" | Gauss |
| "pretok skozi tisti del ploskve, kjer je z ≤ …" | Gauss with a lid |

A second clue: an awful field, full of e^(sin x) and arctan, usually means a theorem. The awful parts are built so that they vanish when you differentiate. One exception: on a segment an awful part can also vanish because dx, dy or dz is 0 there, as in `2023_2 no. 1`. Then you only parametrise.

### How to get the direction right

| Theorem | Right direction | How to see it |
|---|---|---|
| Green | the region is on your **left** | walk along the arrows on your drawing and hold out your left hand |
| Gauss | **out** of the body | like the spikes of a hedgehog. On the bottom, "out" is down |
| Stokes | **right hand** | fingers curl along the curve, the thumb is the normal |

For Stokes the question says from where you look at the curve. You need one rule only:

> You see the curve go **counterclockwise** → the normal points **at your eye**.
>
> You see it go **clockwise** → the normal points **away from you**.

So "v smeri urinega kazalca, gledano iz izhodišča" (clockwise, seen from the origin) means: you stand in the origin, the normal points away from you, away from the origin.

**Which vector points away from the origin?** Write the plane as ax + by + cz = d with **d > 0**. Then (a, b, c) points away from the origin. For x + y + z = 2 it is (1, 1, 1).

**Wrong direction is not a disaster.** The size of the result is the same, only the sign flips. So calculate first, then check the direction, then fix the sign. Write one sentence about it in the exam, for example "krivulja je negativno orientirana, zato −". Careful with Gauss and a lid: there the lid is only one part of a sum, so a wrong direction of the lid changes the whole number, not only the sign.

---

## Step 8: Green

### In one sentence

Instead of walking around a flat region and adding up the push, you add up the spin inside it, and the double integral is usually much easier.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| Green's formula | Greenova formula | edge integral = double integral inside |
| closed curve | sklenjena / zaključena krivulja | it ends where it began |
| positively oriented | pozitivno orientirana | region on your left, counterclockwise |
| negatively oriented | negativno orientirana | clockwise, put a minus |
| edge of the region | rob območja | the curve C around the region D |

The sign ∮ is an ordinary line integral. The little circle only reminds you that the curve is closed.

### The idea

Cut the region into small squares. In each square a small whirl turns counterclockwise. On a side between two squares the neighbours push in opposite directions, so the two cancel. Only the outside edge is left.

```text
      ←   ←                  ←  ←
    ↓  ↑↓  ↑               ↓      ↑
      →   →        =       ↓      ↑
      ←   ←                  →  →
    ↓  ↑↓  ↑
      →   →              the inside is gone
```

How strong one small whirl is: that is the third component of rot, $`Q_x-P_y`$. So

```math
\oint_C P\,dx+Q\,dy=\iint_D\,(Q_x-P_y)\,dx\,dy
```

P stands before dx, Q before dy. Q is differentiated by x and P by y, so **crosswise**.

### Do it with me

**Easy.** $`\oint_C -y\,dx+x\,dy`$ around the rectangle 0 ≤ x ≤ 2, 0 ≤ y ≤ 1, counterclockwise.

1. P = −y, Q = x. So $`Q_x=1`$, $`P_y=-1`$ and $`Q_x-P_y=1-(-1)=2`$.
2. Counterclockwise, so no extra minus.
3. $`\iint_D2\,dx\,dy`$ = 2 · area = 2 · (2·1) = **4**.

Let's see that the theorem tells the truth and walk around all four sides:

| Side | On this side | Gives |
|---|---|---|
| bottom, (0,0) → (2,0) | y = 0, dy = 0 | 0 |
| right, (2,0) → (2,1) | x = 2, dx = 0, $`\int_0^1 2\,dy`$ | 2 |
| top, (2,1) → (0,1) | y = 1, dy = 0, $`\int_2^0(-1)\,dx`$ | 2 |
| left, (0,1) → (0,0) | x = 0, dx = 0 | 0 |

Together 4, the same.

**Exam level:** [2025_2 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_2.pdf>), 25 points.

*With the right integral theorem compute $`\int_C(y^2+e^x)\,dx+(xy+x^2-\sin(3y))\,dy`$, where C goes along segments T₁(2, 1) → T₂(3, 1) → T₃(3, 5) → T₄(2, 4) → T₁.*

1. Draw it with arrows.

```text
   y
   5                T3
                 /   |
   4     T4   ←      ↑
         |           |
         ↓           |
   1     T1 ---→--- T2
         2           3    x
```

2. Closed, in the plane: Green. Right, up, back, down is counterclockwise, the region is on the left. No minus.
3. P = y² + eˣ, so $`P_y=2y`$. The ugly eˣ has no y and is gone.
4. Q = xy + x² − sin 3y, so $`Q_x=y+2x`$. The ugly sin 3y has no x and is gone.
5. $`Q_x-P_y=y+2x-2y=2x-y`$.
6. Limits from the drawing. x goes from 2 to 3. y starts at 1 and ends on the line T₄T₃. The slope is (5 − 4)/(3 − 2) = 1, and at x = 2 we have y = 4, so the line is y = x + 2.
7. Inner integral over y (x is a plain number here):

```math
\int_1^{x+2}(2x-y)\,dy=\Big(2xy-\frac{y^2}{2}\Big)\Big|_1^{x+2}=2x(x+2)-\frac{(x+2)^2}{2}-2x+\frac12
```

8. Multiply out: 2x² + 4x − (x² + 4x + 4)/2 − 2x + 1/2 = 2x² + 4x − x²/2 − 2x − 2 − 2x + 1/2. The x terms cancel (4 − 2 − 2 = 0) and $`\frac32x^2-\frac32`$ is left.
9. Outer integral:

```math
\int_2^3\Big(\frac32x^2-\frac32\Big)dx=\Big(\frac{x^3}{2}-\frac{3x}{2}\Big)\Big|_2^3=\Big(\frac{27}{2}-\frac92\Big)-\Big(\frac82-\frac62\Big)=9-1=8
```

### Your turn

1. $`\oint_C3y\,dx+5x\,dy`$ around the circle x² + y² = 4, first counterclockwise, then clockwise.
2. $`\oint_C(x-y^3)\,dx+(x^3+e^{y^2})\,dy`$ around x² + y² = 1, counterclockwise.
3. C is **only** the upper half circle x² + y² = 1 from (1, 0) to (−1, 0). Compute $`\int_C(x^2-y)\,dx+\sin(y^2)\,dy`$. Hint: close it.

<details>
<summary><b>Answers</b></summary>

1. $`Q_x-P_y=5-3=2`$, the area is 4π. Counterclockwise **8π**, clockwise **−8π**.
2. $`Q_x-P_y=3x^2-(-3y^2)=3(x^2+y^2)=3r^2`$. In polar coordinates $`\int_0^{2\pi}d\varphi\int_0^13r^2\cdot r\,dr=2\pi\cdot\frac34=`$ **3π/2**. The factor r comes from dx dy = r dr dφ.
3. Close it with the segment from (−1, 0) to (1, 0). Then the region is on the left. $`Q_x-P_y=0-(-1)=1`$, so the whole closed path gives the area π/2. On the segment y = 0 and dy = 0: $`\int_{-1}^1x^2dx=\frac23`$. Half circle = whole − segment = **π/2 − 2/3**.

</details>

### Stuck?

- **You didn't check the direction.** Draw arrows on the curve before you calculate.
- **You took $`P_x`$ and $`Q_y`$.** That is the divergence. Green goes crosswise.
- **Something ugly is still there** after $`Q_x-P_y`$. Nearly always a wrong derivative.
- **You used Green on an open curve.** Close it first, and subtract the piece you added.

### Done when

You can do `2025_2 no. 4` on a blank page, and for any closed curve you say "left" or "right, so minus" before you write the formula.

### Next

- Read [P15](<../originals/Matematika III/1 Predavanja/P15 - Greenova formula (2022).pdf>) p3–4 and p6–7 (area with Green).
- Solved example with a clockwise curve: [Sklop 07](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 07 - Krivuljni integrali - 2026.pdf>) p8–9.
- Core problems: homework a) and homework b) on Sklop 07 p9 (answers πR⁴/2 and 3a²/2, and b is clockwise), then `2025_2 no. 4`.
- First one for spare time: `K2 2017 no. 2`, because it is clockwise. Then the rest of the [step 8 list](PLAN.md#step-8-green).

---

## Step 9: Surface integrals

### In one sentence

The same as step 7, but on a bent sheet instead of a string: how heavy is the sheet (1st kind), or how much flows through it (2nd kind, flux).

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| surface integral | ploskovni integral | adding up over a surface |
| area | površina, pov(S) | surface integral of 1 |
| surface density ρ | površinska gostota | per square metre, for example C/m² |
| flux | pretok | how much flows through, for water in m³/s |
| normal | normala | vector perpendicular to the surface |
| lateral surface of a cylinder | plašč valja | the wall without floor and roof |
| outer side | zunanja stran | the normal points out |
| away from the origin | (v smeri) stran od koordinatnega izhodišča | which way the flux is counted |

### The idea

A surface is given by two parameters, $`\vec r(u,v)`$, as in step 2. If u grows a little, you move by $`\vec r_u\,du`$. If v grows a little, by $`\vec r_v\,dv`$. These two arrows make a tiny tile. The area of the tile is the length of the cross product:

```text
            ________________
   r_v dv  /               /        tile area  dS = |r_u × r_v| du dv
          /      dS       /
         /_______________/          r_u × r_v stands perpendicular
               r_u du               on the tile: that is the normal n
```

The cross product, written out:

```math
\vec a\times\vec b=(a_2b_3-a_3b_2,\;\;a_3b_1-a_1b_3,\;\;a_1b_2-a_2b_1)
```

**1st kind** (mass, charge, area, average temperature): density · tile area.

```math
\iint_S\rho\,dS=\iint_D\rho\,|\vec r_u\times\vec r_v|\,du\,dv=\iint_D\rho\,\sqrt{EG-F^2}\,du\,dv
```

with $`E=\vec r_u\cdot\vec r_u`$, $`F=\vec r_u\cdot\vec r_v`$, $`G=\vec r_v\cdot\vec r_v`$. The root is the same number as the length of the cross product. Use whichever is shorter.

**2nd kind** (flux): a net in a river. Water straight through the net counts fully, water along the net doesn't count. The dot product with the normal does that:

```math
\iint_S\vec V\cdot d\vec S=\iint_D\vec V\cdot(\vec r_u\times\vec r_v)\,du\,dv
```

This is the bracket $`(\vec V,\vec r_u,\vec r_v)`$ from PLAN. You may compute it as a 3×3 determinant or as "cross product first, then dot". There is **no root** here, because the length of n is already the tile area.

If $`\vec r_u\times\vec r_v`$ points to the wrong side, swap the two vectors or put a minus in front. To see where it points, put in one easy point of the surface and look at the signs.

### Do it with me

**Easy.** S is the piece of the plane z = 2x + 2y with 0 ≤ x ≤ 1, 0 ≤ y ≤ 1. Find its mass with ρ = x, then the flux of $`\vec V=(0,0,z)`$ upwards.

1. If z is given with x and y, use them as parameters: $`\vec r=(x,\,y,\,2x+2y)`$.
2. $`\vec r_x=(1,0,2)`$, $`\vec r_y=(0,1,2)`$.
3. Normal, with the recipe above: $`\vec r_x\times\vec r_y=(0\cdot2-2\cdot1,\;2\cdot0-1\cdot2,\;1\cdot1-0\cdot0)=(-2,-2,1)`$. The last number is positive, so it points up. Good.
4. Its length is √(4 + 4 + 1) = 3, so dS = 3 dx dy. Check with the other formula: E = 5, F = 4, G = 5 and √(25 − 16) = 3.
5. Mass: $`\int_0^1\int_0^1x\cdot3\,dx\,dy=3\cdot\frac12\cdot1=\frac32`$.
6. Flux: (0, 0, z) · (−2, −2, 1) = z. On the surface z = 2x + 2y, so

```math
\int_0^1\!\int_0^1(2x+2y)\,dx\,dy=\int_0^1(1+2y)\,dy=1+1=2
```

Downwards it would be −2. The mass stays 3/2 from both sides.

**Exam level, 1st kind:** [2026_1 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>), 25 points.

*The average temperature on S is $`\overline T=\frac{1}{\text{pov}(S)}\iint_ST\,dS`$. Find it on the half sphere x² + y² + z² = 1, z ≥ 0, if T = 30y² (in °C).*

1. Area of a whole sphere is 4πR². Half of it with R = 1: pov(S) = 2π.
2. Parametrise. ϑ is measured from the z axis, φ goes around:
   $`\vec r=(\cos\varphi\sin\vartheta,\;\sin\varphi\sin\vartheta,\;\cos\vartheta)`$, 0 ≤ φ ≤ 2π, 0 ≤ ϑ ≤ π/2 (only the upper half).
3. Derivatives:
   - $`\vec r_\varphi=(-\sin\varphi\sin\vartheta,\;\cos\varphi\sin\vartheta,\;0)`$
   - $`\vec r_\vartheta=(\cos\varphi\cos\vartheta,\;\sin\varphi\cos\vartheta,\;-\sin\vartheta)`$
4. With sin² + cos² = 1 again and again:
   - $`E=\sin^2\vartheta\,(\sin^2\varphi+\cos^2\varphi)=\sin^2\vartheta`$
   - $`F=-\sin\varphi\cos\varphi\sin\vartheta\cos\vartheta+\sin\varphi\cos\varphi\sin\vartheta\cos\vartheta+0=0`$
   - $`G=\cos^2\vartheta\,(\cos^2\varphi+\sin^2\varphi)+\sin^2\vartheta=1`$
5. So dS = √(sin²ϑ) dφ dϑ = sin ϑ dφ dϑ, because sin ϑ ≥ 0 here.
6. The function on the surface: 30y² = 30 sin²φ sin²ϑ. Together with dS there is sin³ϑ. The variables are separated, so multiply two single integrals:

```math
\iint_ST\,dS=30\int_0^{2\pi}\sin^2\varphi\,d\varphi\;\cdot\int_0^{\pi/2}\sin^3\vartheta\,d\vartheta
```

7. First one: sin²φ = (1 − cos 2φ)/2, and over a full circle the cosine gives 0. Result: 2π/2 = π.
8. Second one: sin³ϑ = (1 − cos²ϑ) sin ϑ. Put t = cos ϑ, dt = −sin ϑ dϑ. ϑ from 0 to π/2 means t from 1 to 0. The minus from dt turns the limits around, so it is 0 to 1 again:

```math
\int_0^{\pi/2}(1-\cos^2\vartheta)\sin\vartheta\,d\vartheta=\int_0^1(1-t^2)\,dt=1-\frac13=\frac23
```

9. Together 30 · π · 2/3 = 20π. Average: 20π/(2π) = **10 °C**.

**Exam level, flux:** [2023_4 no. 5](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2023_4.pdf>), 25 points.

*Find the flux of water through S: y = x², 0 ≤ x ≤ 2, 0 ≤ z ≤ 3, if the velocity is $`\vec V=(y,2,xz)`$.*

1. Here y depends on x, and z is free. So the parameters are x = u and z = v: $`\vec r=(u,\,u^2,\,v)`$, 0 ≤ u ≤ 2, 0 ≤ v ≤ 3.
2. $`\vec r_u=(1,2u,0)`$, $`\vec r_v=(0,0,1)`$.
3. $`\vec r_u\times\vec r_v=(2u\cdot1-0\cdot0,\;0\cdot0-1\cdot1,\;1\cdot0-2u\cdot0)=(2u,-1,0)`$.
4. Field on the surface: (u², 2, uv).
5. Dot product: u²·2u + 2·(−1) + 0 = 2u³ − 2.
6. Integrate over v first. There is no v, so it gives a factor of 3:

```math
\int_0^2 3\,(2u^3-2)\,du=\Big(\frac{6u^4}{4}-6u\Big)\Big|_0^2=24-12=12
```

The question doesn't say which direction counts. The official solution uses $`\vec r_u\times\vec r_v`$ and gets 12. With the other normal it is −12. In such a case write which normal you chose.

### Your turn

The short forms of dS in 1 and 2 are from the table in [PLAN step 9](PLAN.md#step-9-surface-integrals).

1. Area of the cylinder wall x² + y² = 9, 0 ≤ z ≤ 2. Use dS = R dφ dz.
2. Mass of the cone z = √(x² + y²), 0 ≤ z ≤ 1, with ρ = z. Use dS = √2 · r dr dφ.
3. Flux of $`\vec V=(x,y,0)`$ out through the wall x² + y² = 4, 0 ≤ z ≤ 3.

<details>
<summary><b>Answers</b></summary>

1. R = 3: $`\int_0^{2\pi}\int_0^23\,dz\,d\varphi=3\cdot2\pi\cdot2=`$ **12π**.
2. On the cone z = r: $`\sqrt2\int_0^{2\pi}d\varphi\int_0^1r\cdot r\,dr=\sqrt2\cdot2\pi\cdot\frac13=`$ **2√2π/3**.
3. $`\vec r=(2\cos\varphi,2\sin\varphi,z)`$, $`\vec r_\varphi\times\vec r_z=(2\cos\varphi,2\sin\varphi,0)`$, which points out. V is the same vector, so the dot product is 4cos²φ + 4sin²φ = 4. Then 4 · 2π · 3 = **24π**.

</details>

### Stuck?

- **One r too many, or one missing.** If your parameters are x and y and you change to polar later, add the factor r. If your parameters are r and φ from the beginning, the cross product already contains it. Don't add another (Sklop 09 p2 shows both ways).
- **Square root in the flux, or no square root in the mass.** Mass: length of n, so a root. Flux: the vector n itself, no root.
- **x, y or z left in the integral.** Replace all of them with the parameters.
- **On a sphere or cylinder R is a number.** You don't integrate over it.
- **Flux out of a sphere with the wrong order.** $`\vec r_\varphi\times\vec r_\vartheta`$ points **in**, $`\vec r_\vartheta\times\vec r_\varphi`$ points **out** (Sklop 08 p7). You need this in `2025_3 no. 4`.
- In "… dy dz + … dz dx + … dx dy" the first belongs to P, the second to Q, the third to R.

### Done when

You can derive dS = R² sin ϑ dφ dϑ for a sphere of radius R without notes, as in steps 2 to 5 above, only with R in front of every component.

### Next

- Read [P17](<../originals/Matematika III/1 Predavanja/P17 - Ploskovni integral 1. in 2. vrste (2020).pdf>) p7–9 (1st kind) and p11–15 (2nd kind). p14 has the short formula for z = z(x, y).
- Solved examples: [Sklop 08](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 08 - Ploskovni integrali - 2026.pdf>) p1–2 and p4–5 (1st kind), p7–8 (flux through a sphere).
- Learn the small dS table in [PLAN step 9](PLAN.md#step-9-surface-integrals) by heart.
- Core problems, 1st kind: `2021_3 no. 3`, `K2 2023 no. 2`, `2026_1 no. 4` on a blank page.
- Core problems, 2nd kind: `2017_2 no. 3`, `2023_4 no. 5` on a blank page, `2025_3 no. 4`.
- The rest of the lists is for spare time.

---

## Step 10: Gauss

### In one sentence

What flows out through the whole skin of a body equals what all the taps inside produce, so a hard flux becomes a triple integral of div V.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| Gauss (divergence) theorem | Gaussov izrek | flux out = triple integral of div |
| closed surface | zaključena / sklenjena ploskev | a skin without holes |
| edge (surface) of a body | rob telesa, površina telesa | the whole skin, also floor and roof |
| oriented outwards | navzven orientirana, zunanja stran | the normal points out of the body |
| sphere, ball | sfera, krogla | only the skin, or the full body |

### The idea

A closed room with taps in it. Water can't be squeezed. If the taps give 6 litres per second, then 6 litres per second must leave through the walls. Where exactly they leave doesn't matter.

```math
\iint_S\vec V\cdot d\vec S=\iiint_W\operatorname{div}\vec V\,dx\,dy\,dz
```

W is the body, S is its whole skin with the normal pointing out.

**If the surface is not closed, put a lid on it.** A bowl has no roof, so water escapes there. Close it with a flat lid. Then Gauss works for bowl + lid, and you take the lid away again:

```text
        lid S2, normal up (out of the body)
              ↑     ↑
        ___________________
        \                 /
         \    body W     /          bowl  =  triple integral  −  lid
      ↙   \             /   ↘
           \___________/
                 ↓                  bowl S1, normal out
```

The lid is a flat piece, so its flux is a short step 9 problem.

### Do it with me

**Easy.** Flux of $`\vec V=(x,2y,3z)`$ out of the cube 0 ≤ x, y, z ≤ 1.

1. Closed skin: Gauss.
2. div V = 1 + 2 + 3 = 6, the same everywhere.
3. 6 · volume = 6 · 1 = **6**.

Check with the six walls. On the wall x = 1 the normal is (1, 0, 0), V · n = x = 1, area 1, flux 1. On x = 0 we get V · n = −x = 0. In the same way y = 1 gives 2, z = 1 gives 3, and y = 0 and z = 0 give 0. Together 1 + 2 + 3 = 6. Six integrals, or one line with Gauss.

**Exam level, closed body:** [2017_3 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2017_3.pdf>).

*Flux of $`\vec V=(x^2+2xz+z^2,\;10xy+2yz-x^2z^2,\;12xz-2z^2)`$ through the closed surface of the body x ≥ 0, y ≥ 0, z ≥ 0, x + y + z ≤ 1.*

1. div V: $`P_x=2x+2z`$, $`Q_y=10x+2z`$, $`R_z=12x-4z`$. The sum is 24x + 4z − 4z = 24x. Nice and short, a good sign.
2. The body is the corner under the plane z = 1 − x − y. Floor z = 0, roof z = 1 − x − y. On the floor (z = 0) the edge is x + y = 1, so y goes from 0 to 1 − x, and x from 0 to 1.
3. Over z: 24x doesn't contain z, so it is multiplied by the height: 24x(1 − x − y).
4. Over y. Write c = 1 − x, which is a plain number here:

```math
24x\int_0^{c}(c-y)\,dy=24x\Big(c^2-\frac{c^2}{2}\Big)=12x\,(1-x)^2
```

5. Over x: 12x(1 − 2x + x²) = 12x − 24x² + 12x³, so

```math
\int_0^1(12x-24x^2+12x^3)\,dx=6-8+3=1
```

The flux is **1**. By definition you would need four separate surface integrals.

**Exam level, with a lid:** [K2 2024 no. 5](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2024_2.pdf>), 25 points.

*With the right integral theorem compute the flux of $`\vec V=(\cos^2(y^2),\;x^2+3y,\;-3\sin^2(y^2))`$ through the part of z = x² + 3x + y² − 2y − 3 where z ≤ 3x − 2y, in the direction away from the origin.*

*A) Plan*

1. Flux, open surface, ugly field: Gauss with a lid. S₁ is the given bowl (x² + y² with a plus opens up). The lid S₂ is the piece of the plane z = 3x − 2y.
2. Direction. The origin: the lid at x = y = 0 has z = 0, so the origin lies on the lid. The bowl there has z = −3, below it. So "away from the origin" means out of the bowl. That's the outside of the body, as Gauss wants.

*B) Triple integral*

3. div V = 0 + 3 + 0 = 3. cos²(y²) has no x in it and sin²(y²) has no z in it, so both are gone.
4. Where do bowl and lid meet? x² + 3x + y² − 2y − 3 = 3x − 2y, so x² + y² = 3. The region D is the disc with radius √3.
5. Height of the body = lid − bowl = (3x − 2y) − (x² + 3x + y² − 2y − 3) = 3 − x² − y² = 3 − r².
6. Cylindrical coordinates, don't forget the factor r:

```math
\iiint_W3\,dV=3\int_0^{2\pi}d\varphi\int_0^{\sqrt3}(3-r^2)\,r\,dr=3\cdot2\pi\cdot\Big(\frac{3r^2}{2}-\frac{r^4}{4}\Big)\Big|_0^{\sqrt3}=6\pi\Big(\frac92-\frac94\Big)=\frac{27\pi}{2}
```

Multiplied out it is (3 − r²) r = 3r − r³, that is where 3r²/2 and r⁴/4 come from. At the top limit r² = 3 and r⁴ = 9.

*C) The lid*

7. $`\vec r=(x,y,3x-2y)`$, $`\vec r_x=(1,0,3)`$, $`\vec r_y=(0,1,-2)`$.
8. $`\vec r_x\times\vec r_y=(0\cdot(-2)-3\cdot1,\;3\cdot0-1\cdot(-2),\;1)=(-3,2,1)`$. It points up. The lid is on top of the body, so up is out. Good.
9. Dot product, and the ugly parts meet: −3cos² − 3sin² = −3(cos² + sin²) = −3.

```math
-3\cos^2(y^2)+2(x^2+3y)-3\sin^2(y^2)=2x^2+6y-3
```

10. Integrate over the disc x² + y² ≤ 3, term by term:
    - −3 · area = −3 · 3π = −9π
    - 6y gives 0, because the plus half and the minus half of the disc cancel
    - $`2x^2=2r^2\cos^2\varphi`$: $`\;2\int_0^{\sqrt3}r^2\cdot r\,dr\int_0^{2\pi}\cos^2\varphi\,d\varphi=2\cdot\frac94\cdot\pi=\frac{9\pi}{2}`$. Over a full circle cos² gives π, the same as sin² in step 9.

    Lid = −9π + 9π/2 = −9π/2.

*D) Take the lid away*

```math
\text{bowl}=\frac{27\pi}{2}-\Big(-\frac{9\pi}{2}\Big)=\frac{36\pi}{2}=18\pi
```

### Your turn

1. Flux of $`\vec V=(x+y^2,\;3y+e^z,\;z)`$ out of the sphere x² + y² + z² = 4. The volume of a ball is 4πR³/3.
2. Flux of $`\vec V=(x^3,y^3,0)`$ out of the whole surface of the cylinder x² + y² ≤ 1, 0 ≤ z ≤ 2.
3. Dome z = 1 − x² − y², z ≥ 0, flux of $`\vec V=(x,\,y,\,z+1)`$ **upwards**. Only the dome, without the floor.

<details>
<summary><b>Answers</b></summary>

1. div V = 1 + 3 + 1 = 5, the volume is 4π·8/3 = 32π/3. Flux **160π/3**.
2. div V = 3x² + 3y² = 3r². $`\int_0^{2\pi}d\varphi\int_0^1dr\int_0^23r^2\cdot r\,dz=2\pi\cdot\frac34\cdot2=`$ **3π**.
3. div V = 3. $`3\cdot2\pi\int_0^1(1-r^2)\,r\,dr=6\pi\cdot\frac14=\frac{3\pi}{2}`$. Here the "lid" is the floor z = 0, and **out means down**: n = (0, 0, −1). On it V · n = −(0 + 1) = −1, times the area π gives −π. Dome = 3π/2 − (−π) = **5π/2**.

</details>

### Stuck?

- **The lid normal points into the body.** Ask each time: is the lid on top (then up) or at the bottom (then down)?
- **You forgot to subtract the lid,** or lost a minus. Write "S₁ = trojni integral − S₂" first and put the numbers in brackets.
- **You used Gauss for an open surface without a lid.** Check whether the question gives a whole body or only "tisti del ploskve".
- **The factor r is missing** in cylindrical coordinates, or r² sin ϑ in spherical ones.
- **Theory exam:** if the field is not defined somewhere inside the body (for example 1/r² in the origin), you may not use Gauss there.

### Done when

You solve `K2 2025 no. 5` alone. There the lid is **below** the body, so its normal points down. The answer is 16π.

### Next

- Read [P18](<../originals/Matematika III/1 Predavanja/P18 - Gaussov in Stokesov izrek (2020).pdf>) p3–6.
- Solved example: [Sklop 09](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 09 - Integralski izreki - 2026 - NI ŠE CELOTA.pdf>) p5–6. In homework b) on p6 the printed answer seems to have a slip. My calculation gives R²H(2R/3 + πH/8), with H where the sheet has π.
- Core problems, closed: `2018_2 no. 2`, `2017_3 no. 4` on a blank page, `2026_4 no. 5`.
- Core problems, with a lid: `K2 2025 no. 5`, `K2 2024 no. 5` on a blank page. The third one, `2018_4 no. 5`, is the hardest of the list, so do it last.
- The rest of the [step 10 list](PLAN.md#step-10-gauss) is for spare time.

---

## Step 11: Stokes

### In one sentence

Green for a curve that isn't flat on the floor: the push along a closed curve in space equals the flux of rot V through any surface stretched over that curve.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| Stokes' theorem | Stokesov izrek, Stokesova formula | line integral around = flux of rot through |
| intersection of two surfaces | presek med ploskvama | the curve where they cut each other |
| clockwise | v smeri urinega kazalca | as the hands of a clock |
| counterclockwise | v nasprotni smeri urinega kazalca | the other way |
| seen from the origin | gledano iz izhodišča | your eye is in (0, 0, 0) |
| projection on the xy plane | projekcija na xy ravnino | the shadow on the floor |

### The idea

Bend a wire into a closed loop and dip it in soap. The wire is C, the soap film is S. All the small whirls in the film cancel each other inside, just like with Green, and only the wire is left.

```math
\oint_C\vec V\cdot d\vec r=\iint_S\operatorname{rot}\vec V\cdot d\vec S
```

You may blow on the film and bend it. The result stays the same, because the wire is the same. So pick the **easiest** film. In exams C usually lies in a plane, and the flat piece of that plane is the best choice.

The right side is a flux, so you already know how to do it from step 9. Only the field is now rot V.

### Do it with me

**Easy.** $`\vec V=(-y,\,x,\,z)`$, C is the circle x² + y² = 1 in the height z = 2, counterclockwise seen from above.

1. rot V = (0 − 0, 0 − 0, 1 − (−1)) = (0, 0, 2).
2. Film: the flat disc in the height z = 2. You look from above and see counterclockwise, so the normal points at you, up: (0, 0, 1).
3. rot V · n = 2. Flux = 2 · area = 2 · π = **2π**.

Check by walking: $`\vec r=(\cos t,\sin t,2)`$, $`\dot{\vec r}=(-\sin t,\cos t,0)`$. V · ṙ = sin²t + cos²t + 0 = 1, from 0 to 2π that is 2π. Same.

**Exam level:** [2017_4 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2017_4.pdf>).

*With Stokes' formula compute $`\int_C\vec V\cdot d\vec r`$ for*

```math
\vec V=(y^2-z^2-3y+2z,\;\;z^2-x^2-3z+2x,\;\;x^2-y^2-3x+2y)
```

*C is the intersection of x + y + z = 2 and x² + y² = 4, clockwise seen from the origin.*

1. rot V, slowly. A minus in front of a bracket changes every sign in it, so −(2z − 3) = −2z + 3:
   - $`R_y-Q_z=(-2y+2)-(2z-3)=5-2y-2z`$
   - $`P_z-R_x=(-2z+2)-(2x-3)=5-2x-2z`$
   - $`Q_x-P_y=(-2x+2)-(2y-3)=5-2x-2y`$
2. Film S: the piece of the **plane** inside the cylinder. From x + y + z = 2 we get z = 2 − x − y, so $`\vec r=(x,\,y,\,2-x-y)`$.
3. $`\vec r_x=(1,0,-1)`$, $`\vec r_y=(0,1,-1)`$.
4. $`\vec r_x\times\vec r_y=(0\cdot(-1)-(-1)\cdot1,\;(-1)\cdot0-1\cdot(-1),\;1)=(1,1,1)`$.
5. Direction. Clockwise seen from the origin: the normal points away from the origin. The plane is x + y + z = 2 with 2 > 0, so (1, 1, 1) points away from the origin. We have the right one, no minus.
6. Dot product: add the three components.

```math
\operatorname{rot}\vec V\cdot(1,1,1)=15-4x-4y-4z=15-4(x+y+z)=15-4\cdot2=7
```

On the plane x + y + z is 2. That's why the task is built this way.

7. D is the shadow of the film on the floor: the disc x² + y² ≤ 4 with area π·2² = 4π.
8. Result: 7 · 4π = **28π**.

Look at how little integrating there was. Nearly all the work is rot, the normal and the direction.

### Your turn

1. $`\vec V=(z,x,y)`$, C is the circle x² + y² = 4 in the plane z = 0, counterclockwise seen from above.
2. $`\vec V=(2y,\,0,\,x)`$, C is the intersection of z = 2x + 3 and x² + y² = 1, counterclockwise seen from above.
3. $`\vec V=(z,x,y)`$, C is the triangle (2, 0, 0) → (0, 2, 0) → (0, 0, 2) → (2, 0, 0).

<details>
<summary><b>Answers</b></summary>

1. rot V = (1 − 0, 1 − 0, 1 − 0) = (1, 1, 1). Normal (0, 0, 1), dot product 1, area 4π. Result **4π**.
2. rot V = (0 − 0, 0 − 1, 0 − 2) = (0, −1, −2). $`\vec r_x\times\vec r_y=(1,0,2)\times(0,1,0)=(-2,0,1)`$, up, correct. Dot product −2, the shadow has area π. Result **−2π**.
3. The plane is x + y + z = 2 and the normal is (1, 1, 1) or (−1, −1, −1). The shadow goes (2, 0) → (0, 2) → (0, 0), which is counterclockwise from above, so up: (1, 1, 1). rot V = (1, 1, 1), dot product 3. The shadow is a triangle with area 2·2/2 = 2. Result **6**.

</details>

### Stuck?

- **The film is the plane, not the cylinder.** The cylinder only tells you how big the shadow is.
- **z is still in the integral.** Replace it with the plane, z = 2 − x − y.
- **Area of the shadow, not of the tilted ellipse.** The tilt is already in $`\vec r_x\times\vec r_y`$.
- **The plane goes through the origin.** Then "seen from the origin" doesn't clearly say which side. This happens in `2021_1 no. 3` and `2024_2 no. 5`, see the note in [PLAN step 11](PLAN.md#step-11-stokes).

### Done when

You do `2022_4 no. 5` without help. It is nearly the same question as the worked one. The answer is 20π. A harder check is `2022_1 no. 5`, where you get −16π in two ways.

### Next

- Read [P18](<../originals/Matematika III/1 Predavanja/P18 - Gaussov in Stokesov izrek (2020).pdf>) p8–9 and [P19](<../originals/Matematika III/1 Predavanja/P19 - Stokesov izrek, kompleksna funkcija (2020).pdf>) p6–7.
- Core problems: [Sklop 09](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 09 - Integralski izreki - 2026 - NI ŠE CELOTA.pdf>) a) on p1–2 (solved there, cover it), d) on p4 (homework, answer −1), then `2017_4 no. 4` on a blank page.
- The rest of the [step 11 list](PLAN.md#step-11-stokes) is for spare time. Take `2022_4 no. 5` first.
- After this step put Green, Gauss and Stokes with their direction rules on your [A4 sheet](PLAN.md#a4-sheet). In the timetable, steps 12 to 16 come before these, so if you haven't done them yet, go to [LESSONS-3](LESSONS-3.md).
