# Matematika III, lessons from zero: steps 0 to 5

These lessons explain what the formulas in [PLAN.md](PLAN.md) mean and how to use them. You don't need to know anything before you start.

**All lesson files:** LESSONS-1 (steps 0–5, this one) · [LESSONS-2](LESSONS-2.md) (steps 6–11) · [LESSONS-3](LESSONS-3.md) (steps 12–16) · [PLAN](PLAN.md)

**In this file**

- [Step 0: Warm-up](#step-0-warm-up): [0.1 fractions and roots](#01-fractions-and-roots) · [0.2 derivatives](#02-derivatives) · [0.3 partial derivatives](#03-partial-derivatives) · [0.4 integrals](#04-integrals) · [0.5 sine and cosine](#05-sine-and-cosine) · [0.6 vectors](#06-vectors) · [0.7 circles](#07-circles-and-completing-the-square) · [0.8 polar coordinates](#08-polar-coordinates) · [0.9 seven surfaces](#09-seven-surfaces-to-sketch) · [test](#test-yourself-the-warm-up-questions)
- [Step 1: Curves](#step-1-curves)
- [Step 2: Surfaces](#step-2-surfaces)
- [Step 3: Integral with a parameter](#step-3-integral-with-a-parameter)
- [Step 4: Double integral](#step-4-double-integral)
- [Step 5: Triple integral](#step-5-triple-integral)

**How to use a lesson**

1. Read it with a pen. Copy every worked example line by line, and say why each line is true.
2. Do "Your turn" on paper before you open the answers.
3. Do the three core problems under "Next". The other problems in PLAN are for spare time.
4. Write every mistake in your error log.

**In the exam** you may have a pen, the maths handbook (**matematični priročnik**) and one A4 sheet with formulas ([rules page](<../originals/Matematika III/0 Info/Pravila in obveznosti.html>)). A calculator is not allowed, so answers stay as fractions, roots, π and e. Short names such as `2026_1 no. 2` are explained at the top of [PLAN.md](PLAN.md). In the exam files the solution (**Rešitev**) is right below the question, so cover it. The [practice app](../README.md#practice-app) covers it for you.

---

## Step 0: Warm-up

This is school maths and Matematika I and II, in nine short lessons. It is the most important part of the file, because every later problem ends in one of these skills.

The order follows the [timetable](PLAN.md#timetable): 0.1–0.4 first, then 0.5–0.7 before the curves. 0.8 and 0.9 can wait until step 4, but look at the table in 0.9 before step 2.

**Not here:** complex numbers, partial fractions and series. They are in [LESSONS-3](LESSONS-3.md), because only complex analysis needs them.

### 0.1 Fractions and roots

**In one sentence:** a fraction is a division you haven't carried out, a root is the number you have to square, and without a calculator you leave both as they are and only tidy them.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| fraction | **ulomek** | $`\frac{a}{b}`$ means a divided by b |
| numerator, denominator | **števec**, **imenovalec** | top, bottom |
| common denominator | **skupni imenovalec** | the same bottom for both fractions |
| power | **potenca** | $`a^3=a\cdot a\cdot a`$ |
| square root | **koren** | $`\sqrt{9}=3`$, because $`3^2=9`$ |
| absolute value | **absolutna vrednost** | the size without the sign, $`\vert -3\vert=3`$ |

**The idea.** You may multiply the top and the bottom by the same number. Cutting a cake in 12 pieces and taking 8 is the same as cutting it in 3 and taking 2: $`\frac23=\frac{8}{12}`$. Everything else comes from this.

| Task | Rule | Example |
|---|---|---|
| add, subtract | same bottom first, then add the tops | $`\frac12+\frac13=\frac36+\frac26=\frac56`$ |
| multiply | top times top, bottom times bottom | $`\frac23\cdot\frac45=\frac{8}{15}`$ |
| divide (the sign : means "divided by") | flip the second one and multiply | $`\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56`$ |
| multiply powers | add the exponents | $`x^2\cdot x^3=x^5`$ |
| power zero | always 1 (x not 0) | $`x^0=1`$ |
| negative power | one over | $`x^{-2}=\frac{1}{x^2}`$ |
| root as a power | one half | $`\sqrt x=x^{1/2}`$ |
| root of a product | split it | $`\sqrt{12}=\sqrt4\cdot\sqrt3=2\sqrt3`$ |
| root in the bottom | multiply top and bottom by it | $`\frac{1}{\sqrt2}=\frac{\sqrt2}{2}`$ |
| root of a square | absolute value | $`\sqrt{x^2}=\vert x\vert`$ |

The last row matters most in this subject. For x = −3 the root is $`\sqrt{(-3)^2}=\sqrt9=3`$, not −3. With letters: $`\vert x\vert=x`$ when x is positive or 0, and $`\vert x\vert=-x`$ when x is negative, because −(−3) = 3.

**Do it with me, easy.** Calculate $`\left(\frac23-\frac14\right):\frac56`$.

1. The common bottom of 3 and 4 is 12: $`\frac23=\frac{8}{12}`$ and $`\frac14=\frac{3}{12}`$.
2. Subtract the tops: $`\frac{8}{12}-\frac{3}{12}=\frac{5}{12}`$.
3. Divide by $`\frac56`$, so multiply by $`\frac65`$: $`\frac{5}{12}\cdot\frac65=\frac{30}{60}=\frac12`$.

**Do it with me, exam level.** This double fraction is from the solution of `K1 2017 no. 3`:

```math
\frac{\;\frac{\pi}{2x^2}\;}{\frac{\pi}{2x}}
```

1. The long line means "divided by". Flip the bottom fraction and multiply: $`\frac{\pi}{2x^2}\cdot\frac{2x}{\pi}`$.
2. π and 2 are in the top and in the bottom as factors, so they cancel: $`\frac{x}{x^2}`$.
3. One x cancels: $`\frac1x`$.

You will need this step often in step 3.

**Your turn**

1. $`\frac34+\frac56`$
2. $`\sqrt{50}-\sqrt8`$
3. $`\frac{\pi}{4y^2}:\frac{\pi}{4y}`$, and then $`\sqrt{(x-3)^2}`$ for x = 1

<details>
<summary><b>Answers</b></summary>

1. Common bottom 12: $`\frac{9}{12}+\frac{10}{12}=\frac{19}{12}`$
2. $`5\sqrt2-2\sqrt2=3\sqrt2`$, because 50 = 25 · 2 and 8 = 4 · 2
3. $`\frac{\pi}{4y^2}\cdot\frac{4y}{\pi}=\frac1y`$. The root is $`\sqrt{(-2)^2}=2`$, so |x − 3| and not x − 3.

</details>

**Stuck?**

- $`\frac{a+b}{a}`$ is not b. You may cancel only a factor of the **whole** top: $`\frac{a+b}{a}=1+\frac ba`$.
- $`\sqrt{a^2+b^2}`$ is not a + b. Test it with 3 and 4: the root of 25 is 5, not 7.
- $`(a+b)^2=a^2+2ab+b^2`$. The middle part is easy to forget.
- A minus in front of a bracket changes every sign inside: $`-(a-b)=-a+b`$.

**Done when:** you get all three right without looking at the table.

**Next:** lesson 0.2.

### 0.2 Derivatives

**In one sentence:** the derivative says how fast something changes, like the speedometer says how fast your position changes.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| function | **funkcija** | a machine: put in x, get out f(x) |
| derivative | **odvod** | rate of change, written f′(x), or $`\dot x`$ (x with a dot) when the variable is time t |
| slope | **naklon** | how steep the graph is |
| chain rule | **verižno pravilo** | the rule for a function inside a function |
| natural logarithm | **naravni logaritem** | ln x, the power you put on e to get x |

**The idea.** Zoom in on a graph until it looks straight. The derivative is the slope of that straight piece: how much f goes up when x goes 1 to the right.

About the two special functions:

- **e** is a number, about 2.718. The function $`e^x`$ is its own derivative.
- **ln x** undoes it: $`\ln(e^x)=x`$ and $`e^{\ln x}=x`$. So ln 1 = 0 and ln e = 1. Also $`\ln(ab)=\ln a+\ln b`$ and $`\ln(a^n)=n\ln a`$.
- **In your exams `log x` means ln x.** It is not the logarithm with base 10.

Learn this table by heart (a and n are fixed numbers, a > 0). Lesson 0.5 explains what sin, cos and arctan are. Here you only need their derivatives.

| Function | Derivative | | Function | Derivative |
|---|---|---|---|---|
| a number | 0 | | $`e^x`$ | $`e^x`$ |
| $`x^n`$ | $`n\,x^{n-1}`$ | | $`\ln x`$ | $`\frac1x`$ |
| $`\sqrt x`$ | $`\frac{1}{2\sqrt x}`$ | | $`a^x`$ | $`a^x\ln a`$ |
| $`\frac1x`$ | $`-\frac{1}{x^2}`$ | | $`\sin x`$ | $`\cos x`$ |
| $`\arctan x`$ | $`\frac{1}{1+x^2}`$ | | $`\cos x`$ | $`-\sin x`$ |

Four rules to build everything else (f and g are functions, c is a number):

| Rule | Formula | In words |
|---|---|---|
| sum, factor | $`(f+g)'=f'+g'`$, $`(c f)'=c f'`$ | piece by piece, numbers in front stay |
| product | $`(f g)'=f'g+f g'`$ | first′ · second + first · second′ |
| quotient | $`\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}`$ | the top starts with the derivative of the top |
| chain | $`f(g(x))'=f'(g(x))\cdot g'(x)`$ | outside derivative, inside unchanged, **times** the derivative of the inside |

**Do it with me, easy.** One example per rule. The quotient comes in the exam example.

- **Power and sum:** $`3x^2+5x-7`$. The parts give 3 · 2x, 5 and 0. Answer: 6x + 5.
- **Chain:** sin(3x). Outside is sin, so cos, and the inside stays: cos(3x). The derivative of the inside 3x is 3. Answer: 3cos(3x).
- **Product:** $`x^2e^x`$. First′ is 2x, second′ is $`e^x`$. Answer: $`2x\,e^x+x^2e^x`$.

**Do it with me, exam level.** In `2018_3 no. 1` you need the derivative of three functions at t = 0: $`2^t\sin t`$, $`e^t`$ and $`\frac{t}{t+1}`$.

1. $`2^t\sin t`$ is a product. The derivative of $`2^t`$ is $`2^t\ln2`$ (table, a = 2), the derivative of sin t is cos t. So we get $`2^t\ln2\cdot\sin t+2^t\cos t`$.
   At t = 0: $`2^0=1`$, sin 0 = 0, cos 0 = 1. The value is 1 · ln 2 · 0 + 1 · 1 = **1**.
2. $`e^t`$ stays $`e^t`$. At t = 0 it is $`e^0`$ = **1**.
3. $`\frac{t}{t+1}`$ is a quotient. Top′ = 1, bottom′ = 1, so $`\frac{1\cdot(t+1)-t\cdot1}{(t+1)^2}=\frac{1}{(t+1)^2}`$. At t = 0 it is **1**.

**Your turn**

1. $`4x^3-\frac2x`$
2. $`e^{x^2}`$
3. ln(cos t) (you need it in [Sklop 01](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 01 - Krivulje - 2026.pdf>) p3)

<details>
<summary><b>Answers</b></summary>

1. $`12x^2+\frac{2}{x^2}`$, because $`-2\cdot\left(-\frac{1}{x^2}\right)`$ is plus
2. $`e^{x^2}\cdot2x`$. Outside e stays, inside x² gives 2x.
3. $`\frac{1}{\cos t}\cdot(-\sin t)=-\frac{\sin t}{\cos t}`$

</details>

**Stuck?**

- You forgot the derivative of the inside. Every time you see a bracket, ask "what is inside, and what is its derivative?"
- The minus belongs to cos: (cos x)′ = −sin x, and (sin x)′ = +cos x.
- (fg)′ is not f′g′.
- ln 2 and $`e^2`$ are numbers. On their own their derivative is 0.

**Done when:** you can write the table on an empty sheet and differentiate $`x^2\sin x`$ in one minute. (Answer: 2x sin x + x² cos x.)

**Next:** lesson 0.3.

### 0.3 Partial derivatives

**In one sentence:** when a function has more letters, you differentiate by one of them and treat all the others as if they were numbers.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| variable | **spremenljivka** | a letter that can change |
| constant | **konstanta** | something that stays fixed |
| partial derivative | **parcialni odvod** | rate of change when only one letter moves |
| gradient | **gradient** | the three partial derivatives together as a vector |

**The idea.** You stand on a hill. The height f(x, y) depends on how far east (x) and how far north (y) you are. $`f_x`$ is the slope when you walk east and don't change y. $`f_y`$ is the slope when you walk north and don't change x.

Two ways to write the same thing: $`f_x=\frac{\partial f}{\partial x}`$. The round ∂ only says "the other letters are frozen".

The gradient is $`\nabla f=(f_x,f_y,f_z)`$. The sign ∇ is read "nabla". You need it in step 2.

**Do it with me, easy.** f(x, y) = x²y³.

1. $`f_x`$: y³ is now a number like 5. The derivative of 5x² is 5 · 2x. So $`f_x=2xy^3`$.
2. $`f_y`$: x² is now the number. The derivative of y³ is 3y². So $`f_y=3x^2y^2`$.

One with three letters: f = xy² + cos(xz).

- $`f_x=y^2-\sin(xz)\cdot z`$. The inside xz differentiated by x gives z.
- $`f_y=2xy`$. There is no y in cos(xz), so that part gives 0.
- $`f_z=-\sin(xz)\cdot x`$. The part xy² has no z, so it gives 0.

**Do it with me, exam level.** `K1 2023 no. 1` has the surface $`\vec r(u,v)=\left(uv,\frac uv,\frac{1}{u^2}\right)`$. The arrow only says that three numbers belong together, and u and v are two letters that can change. You need the derivative of each of the three coordinates by u (written $`\vec r_u`$) and then by v (written $`\vec r_v`$).

By u (v is a number):

- $`uv\to v`$
- $`\frac uv=\frac1v\cdot u\to\frac1v`$
- $`\frac{1}{u^2}=u^{-2}\to-2u^{-3}=-\frac{2}{u^3}`$

By v (u is a number):

- $`uv\to u`$
- $`\frac uv=u\cdot v^{-1}\to-u\,v^{-2}=-\frac{u}{v^2}`$
- $`\frac{1}{u^2}`$ has no v, so 0

Result: $`\vec r_u=\left(v,\frac1v,-\frac{2}{u^3}\right)`$ and $`\vec r_v=\left(u,-\frac{u}{v^2},0\right)`$.

**Your turn**

1. Both partial derivatives of 3x²y − y³
2. The derivative of $`\frac{\ln(1+xy)}{x}`$ by y (from `2025_1 no. 1`)
3. All three of $`e^{xy}+z^2x`$

<details>
<summary><b>Answers</b></summary>

1. By x: 6xy. By y: 3x² − 3y².
2. $`\frac1x`$ is a number in front. The inside 1 + xy differentiated by y gives x. So $`\frac1x\cdot\frac{1}{1+xy}\cdot x=\frac{1}{1+xy}`$. The x cancels.
3. By x: $`y\,e^{xy}+z^2`$. By y: $`x\,e^{xy}`$. By z: 2xz.

</details>

**Stuck?**

- A term without your letter gives 0. A **factor** without your letter stays.
- Write above the line which letter is moving, and put a small box around it.
- By the chain rule you multiply by the derivative of the inside **by the same letter**.

**Done when:** you get warm-up questions 1 and 7 in [PLAN](PLAN.md#step-0-warm-up) right.

**Next:** lesson 0.4.

### 0.4 Integrals

**In one sentence:** an integral adds up infinitely many tiny pieces, and you calculate it by going backwards through the derivative table.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| indefinite integral | **nedoločeni integral** | a function whose derivative is the given one |
| definite integral | **določeni integral** | a number, the total from a to b |
| limits | **meje** | the numbers a (lower) and b (upper) |
| substitution | **substitucija**, **uvedba nove spremenljivke** | a new letter for the ugly part |
| by parts | **per partes** | the way to integrate some products |

**The idea.** $`\int_a^b f(x)\,dx`$ is the area under the graph of f between a and b. Cut it into thin strips. One strip has height f(x) and width dx, so its area is f(x) dx. The long S means "sum". Where the graph is under the x axis, the strips count as minus.

```text
 f(x)
  |        ___
  |     __/|||\__
  |  __/|||||||||\        each strip: height f(x), width dx
  | /|||||||||||||
  +--+------------+--- x
     a            b
```

To calculate it, find F with F′ = f. Then

```math
\int_a^b f(x)\,dx=F(x)\Big|_a^b=F(b)-F(a)
```

The tall line with the two numbers means "put in the upper one, then subtract the one with the lower".

Table (a is a fixed number, not 0):

| f(x) | F(x) | | f(x) | F(x) |
|---|---|---|---|---|
| $`x^n`$, n ≠ −1 | $`\frac{x^{n+1}}{n+1}`$ | | $`\sin(ax)`$ | $`-\frac{\cos(ax)}{a}`$ |
| $`\frac1x`$ | $`\ln\vert x\vert`$ | | $`\cos(ax)`$ | $`\frac{\sin(ax)}{a}`$ |
| $`e^{ax}`$ | $`\frac{e^{ax}}{a}`$ | | $`\frac{1}{1+x^2}`$ | $`\arctan x`$ |

Always check by differentiating your F. This costs ten seconds and saves points.

**Do it with me, easy.** $`\int_0^2(3x^2+1)\,dx`$.

1. Backwards: 3x² comes from x³, and 1 comes from x. So F(x) = x³ + x.
2. F(2) = 8 + 2 = 10 and F(0) = 0.
3. The answer is 10 − 0 = **10**.

**Substitution.** Use it when one part is the derivative of another part, maybe up to a number. Example: $`\int_0^2\frac{r}{1+r^2}\,dr`$.

1. Name the inside: $`u=1+r^2`$.
2. Differentiate: the derivative of $`1+r^2`$ is 2r, and you write this as $`du=2r\,dr`$ (du = derivative · dr). So $`r\,dr=\frac{du}{2}`$.
3. Change the limits: r = 0 gives u = 1, and r = 2 gives u = 5.
4. Rewrite, without any r left: $`\int_1^5\frac1u\cdot\frac{du}{2}=\frac12\ln u\,\Big|_1^5=\frac12\ln5-\frac12\ln1=\frac12\ln5`$.

You will meet this type again and again in polar integrals (lesson 0.8).

**By parts.** Use it for a product such as x · eˣ or x · sin x:

```math
\int u\,dv=u\,v-\int v\,du
```

Take as u the factor that gets simpler when you differentiate it (usually x), and differentiate it to get du. Everything else is dv, and you **integrate** it to get v.

**Do it with me, exam level.** From [Sklop 04](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 04 - Dvojni integral - 2026.pdf>) p6, the last step of a double integral: $`\int_0^1 y\,e^{-y}\,dy`$.

1. u = y, so du = dy. The rest is $`dv=e^{-y}dy`$, so $`v=-e^{-y}`$ (table with a = −1).
2. Put it in the formula: $`-y\,e^{-y}\Big|_0^1-\int_0^1(-e^{-y})\,dy=-y\,e^{-y}\Big|_0^1+\int_0^1e^{-y}\,dy`$.
3. First part: at 1 it is $`-e^{-1}`$, at 0 it is 0. Together $`-\frac1e`$.
4. Second part: $`-e^{-y}\Big|_0^1=-\frac1e-(-1)=1-\frac1e`$, because $`e^0=1`$.
5. Sum: $`-\frac1e+1-\frac1e=1-\frac2e`$.

**Your turn**

1. $`\int_1^3\left(2x-\frac{1}{x^2}\right)dx`$
2. $`\int_0^{\pi/2}\sin^2t\,\cos t\,dt`$ (sin(π/2) = 1, sin 0 = 0)
3. $`\int_0^1x\,e^{2x}\,dx`$

<details>
<summary><b>Answers</b></summary>

1. $`F=x^2+\frac1x`$, so $`\left(9+\frac13\right)-(1+1)=\frac{22}{3}`$
2. u = sin t, du = cos t dt, limits 0 to 1: $`\int_0^1u^2\,du=\frac13`$
3. u = x and $`v=\frac{e^{2x}}{2}`$: $`\frac{e^2}{2}-\int_0^1\frac{e^{2x}}{2}dx=\frac{e^2}{2}-\frac{e^2-1}{4}=\frac{e^2+1}{4}`$

</details>

**Stuck?**

- F(0) is not always 0: $`e^0=1`$ and cos 0 = 1. Write the lower limit every time.
- After a substitution the limits must be changed too.
- The integral of a product is not the product of the integrals.
- When you subtract F(a), put it in a bracket, because a may bring its own minus.

**Done when:** you get warm-up question 2 right, and you can explain by differentiating why your F is correct.

**Next:** lesson 0.5. Find the integral table in your handbook and put a bookmark there.

### 0.5 Sine and cosine

**In one sentence:** cos and sin are the x and y coordinate of a point that walks around a circle with radius 1, and you need them for every circle in this subject.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| angle | **kot** | written φ ("fi"), here always in radians |
| radian | **radian** | the length you walk on the circle with radius 1, half a turn is π |
| trigonometric functions | **kotne funkcije** | sin, cos and $`\tan\varphi=\frac{\sin\varphi}{\cos\varphi}`$ (the sheets write **tg**) |
| arctangent | **arkus tangens** | undoes tan: arctan 1 = π/4, because tan(π/4) = 1 (the sheets write **arctg**) |

**The idea.** Start at (1, 0) and walk anticlockwise around the circle with radius 1. After the angle φ you are at the point **(cos φ, sin φ)**. A negative angle means you walk clockwise. A full turn is 2π (360°), so π = 180° and $`\frac\pi4`$ = 45°.

```text
            (0,1)  φ = π/2
              |
   cos -      |      cos +
   sin +      |      sin +
(-1,0) -------+------- (1,0)  φ = 0
φ = π         |
   cos -      |      cos +
   sin -      |      sin -
              |
            (0,-1) φ = 3π/2
```

The values to know by heart:

| φ | 0 | π/6 | π/4 | π/3 | π/2 | π | 3π/2 |
|---|---|---|---|---|---|---|---|
| sin φ | 0 | 1/2 | √2/2 | √3/2 | 1 | 0 | −1 |
| cos φ | 1 | √3/2 | √2/2 | 1/2 | 0 | −1 | 0 |

For other angles, draw the circle, find the same distance to the x axis in the first quarter, and take the sign from the picture.

Formulas for the A4 sheet:

```math
\sin^2\varphi+\cos^2\varphi=1,\qquad \sin2\varphi=2\sin\varphi\cos\varphi
```

```math
\sin^2\varphi=\frac{1-\cos2\varphi}{2},\qquad \cos^2\varphi=\frac{1+\cos2\varphi}{2}
```

The last two turn a square into something from the integral table. That is how you integrate sin² and cos².

**Do it with me, easy.**

- sin(5π/6): the point is $`\frac\pi6`$ before half a turn, on the left and above the axis. Height as for $`\frac\pi6`$, sign plus: **1/2**.
- $`\int_0^{\pi}\cos^2\varphi\,d\varphi=\int_0^\pi\frac{1+\cos2\varphi}{2}\,d\varphi=\left(\frac\varphi2+\frac{\sin2\varphi}{4}\right)\Big|_0^\pi`$. At π: $`\frac\pi2+0`$, because sin 2π = 0. At 0: 0. The answer is $`\frac\pi2`$.

A shortcut to check yourself: on 0 to π/2, 0 to π or 0 to 2π the average of sin² and of cos² is one half. So the integral is half the length of the interval.

**Do it with me, exam level.** The end of `K1 2021 no. 5`: $`8\int_0^\pi\sin^2\varphi\,d\varphi-4\int_0^\pi\sin^4\varphi\,d\varphi`$.

1. First integral: half of π, so $`8\cdot\frac\pi2=4\pi`$.
2. $`\sin^4\varphi=(\sin^2\varphi)^2=\left(\frac{1-\cos2\varphi}{2}\right)^2=\frac{1-2\cos2\varphi+\cos^22\varphi}{4}`$.
3. Use the formula again for the new square: $`\cos^22\varphi=\frac{1+\cos4\varphi}{2}`$.
4. Integrate the three parts from 0 to π. The 1 gives π. The part −2cos 2φ gives $`-\sin2\varphi\Big|_0^\pi=0`$. The part cos² 2φ gives $`\frac\pi2`$, because the integral of cos 4φ is 0 too.
5. So $`\int_0^\pi\sin^4\varphi\,d\varphi=\frac14\left(\pi+\frac\pi2\right)=\frac{3\pi}{8}`$.
6. Together: $`4\pi-4\cdot\frac{3\pi}{8}=4\pi-\frac{3\pi}{2}=\frac{5\pi}{2}`$.

**Your turn**

1. cos(2π/3), sin(−π/4), cos π
2. $`\int_0^{\pi/2}\sin^2\varphi\,d\varphi`$
3. $`\int_0^{\pi/2}\cos^3\varphi\,d\varphi`$. Hint: write cos³φ = (1 − sin²φ) cos φ and take t = sin φ.

<details>
<summary><b>Answers</b></summary>

1. −1/2, −√2/2, −1
2. $`\left(\frac\varphi2-\frac{\sin2\varphi}{4}\right)\Big|_0^{\pi/2}=\frac\pi4`$
3. dt = cos φ dφ, limits 0 to 1: $`\int_0^1(1-t^2)\,dt=1-\frac13=\frac23`$

</details>

**Stuck?**

- sin²φ means (sin φ)². It is not sin(φ²).
- **Even power:** half-angle formulas. **Odd power:** split off one factor and substitute.
- $`\sqrt{\cos^2t}=\vert\cos t\vert`$. Check the sign on your interval before you drop the lines.
- Derivatives and integrals of sin and cos only work in radians. Never write 45 in an integral.

**Done when:** you can fill in the value table from memory, and warm-up questions 3 and 8 are right.

**Next:** lesson 0.6.

### 0.6 Vectors

**In one sentence:** a vector is an arrow, and with two products you can test if arrows are perpendicular and find an arrow that is perpendicular to two others.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| vector | **vektor** | an arrow in space, three numbers $`\vec a=(a_1,a_2,a_3)`$ |
| length | **dolžina** | written $`\vert\vec a\vert`$ |
| dot product | **skalarni produkt** | gives a number |
| cross product | **vektorski produkt** | gives a vector |
| perpendicular, parallel | **pravokoten**, **vzporeden** | at 90°, along the same direction (also exactly opposite) |
| plane, line | **ravnina**, **premica** | endless flat sheet, endless straight line |
| normal | **normala** | an arrow that stands at 90° on a plane |

**The idea.**

- **Arrow from A to B:** end minus start, $`\vec{AB}=B-A`$.
- **Length:** Pythagoras in space, $`\vert\vec a\vert=\sqrt{a_1^2+a_2^2+a_3^2}`$.
- **Dot product:** $`\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3`$. It is **0 exactly when the arrows are perpendicular** (for arrows that are not zero). The angle α between them: $`\cos\alpha=\frac{\vec a\cdot\vec b}{\vert\vec a\vert\,\vert\vec b\vert}`$.
- **Parallel:** one is a number times the other, $`\vec a=k\,\vec b`$. The number k may be negative.
- **Cross product:** $`\vec a\times\vec b`$ is perpendicular to both. Its length is the area of the parallelogram between them.

**The fixed recipe for the cross product.** Write each vector twice. Cross out the first and the last column. Then make three small crosses, from left to right: down-right product **minus** down-left product.

```text
 a1 | a2  a3  a1  a2 | a3
 b1 | b2  b3  b1  b2 | b3
        X   X   X
       1st 2nd 3rd coordinate

 1st = a2*b3 - a3*b2
 2nd = a3*b1 - a1*b3
 3rd = a1*b2 - a2*b1
```

With this layout you never have to think about the minus in the middle. Afterwards **check**: the dot product of the result with $`\vec a`$ and with $`\vec b`$ must be 0.

- **Plane:** if $`\vec n=(a,b,c)`$ is a normal, the plane is ax + by + cz = d. You get d by putting in one point of the plane.
- **Line:** point + number · direction, $`\vec r=\vec r_0+t\,\vec e`$. Here $`\vec r_0`$ is a point on the line, $`\vec e`$ is its direction and t is any number.

**Do it with me, easy.** $`\vec a=(1,2,2)`$, $`\vec b=(2,0,1)`$.

1. Length of a: $`\sqrt{1+4+4}=\sqrt9=3`$.
2. Dot product: 1 · 2 + 2 · 0 + 2 · 1 = 4. Not 0, so they are not perpendicular.
3. Cross product. The two rows without the outer columns are 2 2 1 2 and 0 1 2 0.
   - 1st: 2 · 1 − 2 · 0 = 2
   - 2nd: 2 · 2 − 1 · 1 = 3
   - 3rd: 1 · 0 − 2 · 2 = −4
4. Result (2, 3, −4). Check with a: 2 + 6 − 8 = 0. Check with b: 4 + 0 − 4 = 0. Good.

**Do it with me, exam level.** From [Sklop 02](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 02 - Ploskve - 2026.pdf>) p6: the plane through T(5, 3, −8) that contains the directions (4, 1, −4) and (−2, −1, 8).

1. The normal must be perpendicular to both directions, so take the cross product. The middle columns are 1 −4 4 1 and −1 8 −2 −1.
   - 1st: 1 · 8 − (−4) · (−1) = 8 − 4 = 4
   - 2nd: (−4) · (−2) − 4 · 8 = 8 − 32 = −24
   - 3rd: 4 · (−1) − 1 · (−2) = −4 + 2 = −2
2. (4, −24, −2) = 2 · (2, −12, −1). Only the direction matters, so use $`\vec n=(2,-12,-1)`$.
3. Plane: 2x − 12y − z = d.
4. Put in T: 2 · 5 − 12 · 3 − (−8) = 10 − 36 + 8 = −18.
5. The plane is **2x − 12y − z = −18**.

**Your turn**

1. The length of (2, −3, 6)
2. Are (1, 2, −1) and (3, −1, 1) perpendicular?
3. (1, 1, 0) × (0, 2, 1), and the plane with this normal through T(1, 0, 2)

<details>
<summary><b>Answers</b></summary>

1. $`\sqrt{4+9+36}=\sqrt{49}=7`$
2. Yes: 3 − 2 − 1 = 0
3. (1 · 1 − 0 · 2, 0 · 0 − 1 · 1, 1 · 2 − 1 · 0) = (1, −1, 2). Plane: x − y + 2z = d, and with T: d = 1 − 0 + 4 = 5.

</details>

**Stuck?**

- The dot product is one number, the cross product is three numbers.
- The order matters: $`\vec b\times\vec a=-\vec a\times\vec b`$. For a plane this changes nothing, for a flux in step 9 it does.
- Put negative numbers in brackets before you multiply.
- You may divide a normal by a common factor. You may not do that with a point.

**Done when:** you get warm-up questions 5 and 6 right, including the check.

**Next:** lesson 0.7.

### 0.7 Circles and completing the square

**In one sentence:** the exam hides circles in equations like x² + y² = 6x, and this lesson shows how to read the centre and the radius from them.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| circle (the line) | **krožnica** | all points at distance R from the centre |
| disc (filled) | **krog** | the line and everything inside |
| centre, radius | **središče**, **polmer** | S(p, q), R |
| completing the square | **dopolnitev do popolnega kvadrata** | turning x² − 6x into (x − 3)² − 9 |

**The idea.** The distance from (x, y) to the centre (p, q) is R. By Pythagoras:

```math
(x-p)^2+(y-q)^2=R^2
```

With "=" it is the circle line, with "≤" the disc, with "≥" everything outside.

**Completing the square:** take **half** of the number next to x, square it, subtract it.

```math
x^2-6x=(x-3)^2-9
```

Check: (x − 3)² = x² − 6x + 9. The 9 is too much, so it is subtracted.

**A point that walks around the circle** (the parametrisation of a circle):

```math
x=p+R\cos t,\qquad y=q+R\sin t,\qquad 0\le t\le2\pi
```

This is the circle with radius 1 from 0.5, made R times bigger and moved to the centre.

**Do it with me, easy.** x² + y² = 6x.

1. Everything with x to one side: x² − 6x + y² = 0.
2. Complete the square: (x − 3)² − 9 + y² = 0.
3. Move the number: (x − 3)² + y² = 9.
4. Centre (3, 0), radius √9 = 3. The circle goes through the origin (0, 0).

**Do it with me, exam level.** From [Sklop 04](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 04 - Dvojni integral - 2026.pdf>) p9: what is x² + y² ≤ x + y?

1. Sort by letter: x² − x + y² − y ≤ 0.
2. Half of 1 is ½, squared ¼: $`\left(x-\frac12\right)^2-\frac14+\left(y-\frac12\right)^2-\frac14\le0`$.
3. Numbers to the right: $`\left(x-\frac12\right)^2+\left(y-\frac12\right)^2\le\frac12`$.
4. Disc with centre (½, ½) and radius $`\sqrt{\frac12}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}`$.

**Your turn**

1. x² + y² − 2y ≤ 0 (from `K1 2021 no. 5`)
2. x² + y² + 4x − 6y + 4 = 0
3. x² + y² = 2y + 1, and write the parametrisation (Sklop 01 p1–p2)

<details>
<summary><b>Answers</b></summary>

1. x² + (y − 1)² ≤ 1: disc, centre (0, 1), radius 1
2. (x + 2)² − 4 + (y − 3)² − 9 + 4 = 0, so (x + 2)² + (y − 3)² = 9: centre (−2, 3), radius 3
3. x² + (y − 1)² = 2: centre (0, 1), radius √2. x = √2 cos t, y = 1 + √2 sin t.

</details>

**Stuck?**

- On the right is R², not R. For (x − 3)² + y² = 9 the radius is 3.
- The signs turn around: (x + 2)² means the centre is at x = −2.
- If x² has a number in front, divide the whole equation by it first. x² and y² need the same number, otherwise it is an ellipse.

**Done when:** you can tell in 20 seconds where x² + y² = 8y is. (Centre (0, 4), radius 4.)

**Next:** step 1 if you follow the timetable. Otherwise lesson 0.8.

### 0.8 Polar coordinates

**In one sentence:** instead of "so far right and so far up" you say "in this direction and so far", like a radar, and then circles become easy.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| polar coordinates | **polarne koordinate** | the pair (r, φ) |
| origin | **izhodišče** | the point (0, 0) |
| Jacobian | **Jacobijeva determinanta** | the factor that corrects the size of the tiles, here it is r |

**The idea.** r is the distance from the origin (never negative). φ is the angle from the positive x axis, anticlockwise.

```text
  y |        * (x,y)
    |      / |
    |   r /  |
    |    /   | r sin φ
    |   / φ  |
    +--------+------ x
      r cos φ
```

```math
x=r\cos\varphi,\qquad y=r\sin\varphi,\qquad x^2+y^2=r^2
```

**Why dx dy becomes r dr dφ.** A small tile between two radii and two angles has one side dr. The other side is a piece of a circle with radius r, and its length is r dφ. So the area is **r dr dφ**. Far from the origin the tiles are bigger, and the factor r takes care of that.

**To turn a region into limits for r and φ:** replace x² + y² by r², x by r cos φ, y by r sin φ, and divide by r. Get φ from the picture.

**Do it with me, easy.**

- **The point (−1, 1).** $`r=\sqrt{1+1}=\sqrt2`$. It is up on the left, exactly between the axes: φ = 3π/4. Draw the point first, because arctan(y/x) alone would give −π/4, which is wrong.
- **The circle x² + y² = 9.** r² = 9, so r = 3. One short equation, and φ goes from 0 to 2π.

**Do it with me, exam level.** The region of `2016_2 no. 2`: x² + y² ≤ x.

1. Replace: r² ≤ r cos φ.
2. Divide by r: **r ≤ cos φ**.
3. r can't be negative, so cos φ must be ≥ 0. That is the right side: −π/2 ≤ φ ≤ π/2.
4. Picture as a check: $`\left(x-\frac12\right)^2+y^2\le\frac14`$. The disc is right of the y axis and touches it at the origin, so you see it in directions from straight down to straight up. It fits.

The limits are $`-\frac\pi2\le\varphi\le\frac\pi2`$ and $`0\le r\le\cos\varphi`$.

**Your turn**

1. Polar coordinates of (1, √3) and of (−2, 0)
2. x² + y² = 6y in polar coordinates, with the range of φ
3. Limits for x² + y² ≤ 2, y ≥ x, y ≥ −x (Sklop 04 p3)

<details>
<summary><b>Answers</b></summary>

1. r = 2, φ = π/3. And r = 2, φ = π.
2. r = 6 sin φ. sin φ ≥ 0 holds for 0 ≤ φ ≤ π. The disc is above the x axis.
3. Between the line y = x (φ = π/4) and the line y = −x on the left (φ = 3π/4), above both: π/4 ≤ φ ≤ 3π/4, 0 ≤ r ≤ √2.

</details>

**Stuck?**

- Forgetting the factor r in the integral is the classic mistake in steps 4, 5 and 8.
- For a moved circle the upper limit of r depends on φ. It is not the radius.
- A condition such as y ≥ 0 cuts the range of φ, not of r.

**Done when:** warm-up question 4 is right, both the circle and the limits.

**Next:** lesson 0.9.

### 0.9 Seven surfaces to sketch

**In one sentence:** if you can sketch these seven shapes, you can read the limits of many exam integrals from your own drawing.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| surface | **ploskev** | a skin in space, given by one equation |
| sphere, ball | **sfera**, **krogla** | the skin, the filled body |
| cylinder | **valj** (the skin: **plašč valja**) | a pipe |
| paraboloid | **paraboloid** | a bowl |
| cone | **stožec** | an ice cream cone |
| projection | **projekcija** | the shadow on the xy plane when light comes from above |

**The idea.** Three questions find the shape:

1. **Is a letter missing?** Then the surface runs straight along that axis. x² + y² = 4 says nothing about z, so the circle goes up and down forever: a pipe.
2. **Do x and y appear only as x² + y²?** Then the shape is round around the z axis. Write r² for x² + y², draw the curve in a flat picture with r to the right and z up, and spin it around the z axis.
3. **Is everything only to the first power?** Then it is a plane. Find the three points on the axes.

| Equation | With r | Shape | What to mark in the sketch |
|---|---|---|---|
| x² + y² + z² = R² | r² + z² = R² | sphere | radius R |
| x² + y² = R² | r = R | cylinder around the z axis | radius R, no top and no bottom |
| x² + y² = 2ax | r = 2a cos φ | cylinder moved by a along x | touches the z axis, reaches x = 2a |
| z = x² + y² | z = r² | paraboloid, opens up | lowest point (0, 0, 0) |
| z = 4 − x² − y² | z = 4 − r² | paraboloid, opens down | top (0, 0, 4), hits the floor z = 0 at r = 2 |
| z = √(x² + y²) | z = r | cone | tip at the origin, 45° wall |
| x + y + z = a | | plane | (a, 0, 0), (0, a, 0), (0, 0, a) |

```text
 z | z = r^2       z | z = 4 - r^2     z | z = r
   |      /        4 |--__               |     /
   |     /           |    \              |    /
   |   _/            |     \             |  /
   |__/              |      \            |/
   +------- r        +-------2-- r       +------- r
   bowl              hill                cone
```

**Do it with me, easy.** Sketch z = √(x² + y²).

1. x and y appear only as x² + y², so write r: z = √(r²) = r (r is never negative).
2. In the (r, z) picture this is the line from the origin at 45°.
3. Spin it around the z axis: a cone, tip at the origin, open at the top. The cut at height z = 3 is a circle with radius 3.

**Do it with me, exam level.** `2018_3 no. 2`: find the shape of $`\vec r(u,v)=\left(u\cos v,\;u\sin v,\;\sqrt{4-u^2}\right)`$.

Every pair of numbers (u, v) gives one point (x, y, z) of the surface.

1. Get rid of u and v. x² + y² = u²cos²v + u²sin²v = u², because cos² + sin² = 1.
2. Put this into z: $`z=\sqrt{4-x^2-y^2}`$.
3. Square: z² = 4 − x² − y², so x² + y² + z² = 4. A sphere with radius 2.
4. The root is never negative, so z ≥ 0. It is only the **upper half** of the sphere.

**Your turn**

1. What is x² + z² = 9?
2. Describe the body √(x² + y²) ≤ z ≤ 4 (from `K2 2020 no. 1`)
3. Describe the body x² + y² − 2y ≤ 0, x² + y² + z ≤ 4, z ≥ 0 (from `K1 2021 no. 5`)

<details>
<summary><b>Answers</b></summary>

1. y is missing: a cylinder with radius 3 around the **y** axis.
2. "z ≥" means above. Above the cone and under the plane z = 4: a full cone with the tip at the origin. Its flat top at height 4 is a disc with radius 4.
3. Inside the pipe x² + (y − 1)² = 1, under the hill z = 4 − x² − y², above the floor z = 0.

</details>

**Stuck?**

- z = x² + y² is a bowl, z² = x² + y² is a double cone. Look for the square at z.
- z ≥ f(x, y) means above the surface, z ≤ f(x, y) under it.
- You don't need a nice 3D drawing. The (r, z) picture and the shadow on the floor are enough.

**Done when:** you cover the right side of the table and sketch all seven.

**Next:** the warm-up test below.

### Test yourself: the warm-up questions

Do the [12 warm-up questions in PLAN.md](PLAN.md#step-0-warm-up) without notes. If one goes wrong, go back to this lesson:

| Question | Lesson |
|---|---|
| 1, 7 | [0.3](#03-partial-derivatives) |
| 2 | [0.4](#04-integrals) |
| 3, 8 | [0.5](#05-sine-and-cosine), and the last row of the table in [0.1](#01-fractions-and-roots) |
| 4 | [0.7](#07-circles-and-completing-the-square) and [0.8](#08-polar-coordinates) |
| 5, 6 | [0.6](#06-vectors) |
| **9, 10, 11, 12** | **Wait.** They are complex numbers, partial fractions and series. [LESSONS-3](LESSONS-3.md) teaches them first. |

You can start step 1 when questions 1, 2, 3, 5, 6, 7 and 8 are right.

---

## Step 1: Curves

[Step 1 in PLAN](PLAN.md#step-1-curves)

**In one sentence:** a curve is the path of a moving point, and you calculate how long it is and in which direction it goes.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| curve | **krivulja** | a line in space, usually bent |
| parameter | **parameter** | the letter that moves the point, usually t, think of time |
| parametrisation | **parametrizacija** | the three formulas x(t), y(t), z(t) |
| arc length | **dolžina loka krivulje**, **ločna dolžina** | how long the piece of the curve is |
| natural parametrisation | **naravna parametrizacija** | the point moves with speed 1 |
| tangent line | **tangentna premica** | the straight line in the direction of the curve |
| normal plane | **normalna ravnina** | the plane that cuts the curve at 90° |
| intersection | **presek**, **presečišče** | points that lie on both surfaces |

**The idea.** A fly carries a clock. At time t it is at $`\vec r(t)=(x(t),y(t),z(t))`$.

- Differentiate each coordinate and you get the **velocity** $`\dot{\vec r}(t)=(\dot x,\dot y,\dot z)`$. It is an arrow along the path.
- The length of this arrow is the **speed** $`\vert\dot{\vec r}\vert=\sqrt{\dot x^2+\dot y^2+\dot z^2}`$.
- In a tiny time dt the fly travels speed · dt. Add it all up and you have the length:

```math
\ell=\int_{t_A}^{t_B}\vert\dot{\vec r}(t)\vert\,dt
```

- If the speed is always 1, then length = time. That is the natural parametrisation.
- At time t₀ the fly leaves the path and flies straight on: that is the **tangent line**, $`\vec r(t_0)+s\,\dot{\vec r}(t_0)`$. Here s is the parameter on the line.
- A wall at 90° to the path is the **normal plane**. Its normal is $`\dot{\vec r}(t_0)`$.

| The question says | You do |
|---|---|
| dolžina loka od A do B | find $`t_A`$, $`t_B`$, then integrate the speed |
| daljica od A do B (straight piece) | $`\vec r(t)=A+t(B-A)`$, t = 0 is A and t = 1 is B |
| ali je naravna parametrizacija | calculate the speed, is it 1? |
| tangentna premica v točki T | find t₀, direction = velocity there |
| normalna ravnina v točki T | find t₀, normal = velocity there |
| zapišite presek v parametrični obliki | set the z's equal, find the circle, see the second exam example |

**Do it with me, easy.** $`\vec r(t)=(3\cos t,3\sin t,4t)`$ for 0 ≤ t ≤ π. This is half a turn of a spiral staircase.

1. Velocity: $`\dot{\vec r}=(-3\sin t,3\cos t,4)`$.
2. Square and add: 9sin²t + 9cos²t + 16 = 9 + 16 = 25, because sin² + cos² = 1.
3. Speed: √25 = 5.
4. Length: $`\int_0^\pi5\,dt=5\pi`$.
5. Natural? No, because the speed is 5 and not 1.
6. Tangent at t = 0: the point is (3, 0, 0), the velocity is (0, 3, 4). So the line is (3, 0, 0) + s(0, 3, 4).
7. Normal plane at t = 0: 0 · x + 3y + 4z = d. Put in (3, 0, 0): d = 0. So 3y + 4z = 0.

**Do it with me, exam level.** `2025_2 no. 1`, 15 points:

```math
\vec r(t)=\left(4\sin\frac{3t}{13},\;4\cos\frac{3t}{13},\;\frac{5t}{13}+1\right)
```

(a) Length from A(0, 4, 1) to $`B\left(2\sqrt3,2,1+\frac{5\pi}{9}\right)`$. (b) Is the parametrisation natural?

1. **Find the time for A.** Use the easiest coordinate, z: $`\frac{5t}{13}+1=1`$, so $`t_A=0`$. Check the others: 4 sin 0 = 0 and 4 cos 0 = 4. Good.
2. **Find the time for B.** From z: $`\frac{5t}{13}=\frac{5\pi}{9}`$. Multiply by 13, divide by 5: $`t_B=\frac{13\pi}{9}`$.
3. **Check B in the other two.** The angle is $`\frac{3}{13}\cdot\frac{13\pi}{9}=\frac{3\pi}{9}=\frac\pi3`$. So $`x=4\cdot\frac{\sqrt3}{2}=2\sqrt3`$ and $`y=4\cdot\frac12=2`$. Good.
4. **Velocity.** The inside $`\frac{3t}{13}`$ gives the factor $`\frac{3}{13}`$, and $`4\cdot\frac{3}{13}=\frac{12}{13}`$:

```math
\dot{\vec r}(t)=\left(\frac{12}{13}\cos\frac{3t}{13},\;-\frac{12}{13}\sin\frac{3t}{13},\;\frac{5}{13}\right)
```

5. **Square and add.** $`\frac{144}{169}\left(\cos^2+\sin^2\right)+\frac{25}{169}=\frac{144+25}{169}=\frac{169}{169}=1`$.
6. **Length.** The speed is √1 = 1, so $`\ell=\int_0^{13\pi/9}1\,dt=\frac{13\pi}{9}`$.
7. **(b)** Yes, because the speed is 1 for every t. Write this sentence, "utemeljite" means "give the reason".

**Do it with me, the intersection of two surfaces.** `K1 2026 no. 1`, 15 points: parametrise the intersection of the paraboloid z = x² + y² (a bowl, lesson 0.9) and the plane z = 2x.

1. **On the intersection both z are the same:** x² + y² = 2x. This is the shadow of the curve on the floor.
2. **Complete the square:** (x − 1)² + y² = 1. Circle, centre (1, 0), radius 1.
3. **Walk around it:** x = 1 + cos t, y = sin t.
4. **Get z from the easier surface,** the plane: z = 2x = 2 + 2cos t.
5. **Answer:** $`\vec r(t)=(1+\cos t,\;\sin t,\;2+2\cos t)`$, 0 ≤ t < 2π.
6. **Check in the other surface:** x² + y² = 1 + 2cos t + cos²t + sin²t = 2 + 2cos t. That is z. Good.

You need this again for line integrals (step 7) and Stokes (step 11).

**Your turn**

1. Parametrise the straight piece from A(1, 0, 2) to B(3, 2, 3) and find its length.
2. $`\vec r(t)=\left(t^2,\frac1t,3t\right)`$: tangent line and normal plane in T(1, 1, 3).
3. The length of $`\vec r(t)=(3t,3t^2,2t^3)`$ from (0, 0, 0) to (3, 3, 2) (Sklop 01 p3)

<details>
<summary><b>Answers</b></summary>

1. A + t(B − A) = (1 + 2t, 2t, 2 + t), 0 ≤ t ≤ 1. The velocity is (2, 2, 1), its length is √9 = 3, so the length is 3.
2. t = 1 (from 3t = 3, check the rest). Velocity $`\left(2t,-\frac{1}{t^2},3\right)`$ at 1 is (2, −1, 3). Line: (1, 1, 3) + s(2, −1, 3). Plane: 2x − y + 3z = 2 − 1 + 9 = 10.
3. t from 0 to 1. 9 + 36t² + 36t⁴ = (3 + 6t²)², so $`\int_0^1(3+6t^2)\,dt=3+2=5`$.

</details>

**Stuck?**

- **The root won't go away.** You probably missed a perfect square, as in exercise 3: look for (a + b)² = a² + 2ab + b². Or you forgot the factor from the chain rule.
- **Two different t fit.** x = 2√3 alone also fits another angle, y = 2 decides. Always check all three coordinates.
- **Sign.** √(cos²t) = |cos t|, so look at your interval.
- **Your length is negative.** The smaller t is always the lower limit, also when it belongs to B.
- **For the tangent you need a number for t.** First put in t₀, then write the line.

**Done when:** you can parametrise z = x² + y² with z = 2y + 3 in two minutes. Compare: (2cos t, 1 + 2sin t, 5 + 4sin t).

**Next**

- Read: P01 p9, P02 p7–p9 and p13, P03 p5. Then [Sklop 01](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 01 - Krivulje - 2026.pdf>) p1–p3 and p5–p6.
- Core: [`2018_3 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_3.pdf>), you did its derivatives in 0.2 → [`2026_1 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) → [`2025_2 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_2.pdf>) again, without notes.
- Spare time: the rest of the [list in PLAN](PLAN.md#step-1-curves).

---

## Step 2: Surfaces

[Step 2 in PLAN](PLAN.md#step-2-surfaces)

**In one sentence:** you put a flat board against a curved surface so that it touches in one point, and you write the equation of the board.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| surface | **ploskev** | a skin in space |
| tangent plane | **tangentna ravnina** | the board that touches the surface in a point |
| normal | **normala** | the arrow that stands at 90° on the surface |
| normal line | **normalna premica** | the straight line along the normal |
| coordinate curves | **koordinatne krivulje** | the lines of the net on the surface, one parameter is fixed |
| angle | **kot** | between two directions |
| parallel | **vzporeden** | same direction, never meets |

**The idea.** A plane is known when you have one point and one normal (lesson 0.6). The point is given. So the whole problem is: **find the normal**. How depends on how the surface is written.

```mermaid
flowchart TD
    Q[How is the surface given?] --> A["with u and v: r(u,v)"]
    Q --> B["one equation in x, y, z"]
    A --> A1["find u and v for the point"]
    A1 --> A2["n = r_u x r_v, cross product"]
    B --> B1["move everything to one side: F(x,y,z) = 0"]
    B1 --> B2["n = (F_x, F_y, F_z), gradient"]
    A2 --> C["ax + by + cz = d, put the point in to get d"]
    B2 --> C
```

- **Two parameters u and v** are like street numbers on the surface. If only u changes, you walk along one street and $`\vec r_u`$ is your direction. If only v changes, you walk along the other street, direction $`\vec r_v`$. Both directions lie in the board, so their cross product stands on it.
- **One equation F = 0:** F doesn't change when you walk on the surface. The gradient ∇F points in the direction where F changes fastest, and that is straight away from the surface.
- For z = f(x, y) take F = f(x, y) − z. The normal is $`(f_x,f_y,-1)`$.

**Do it with me, easy.** Tangent plane to the sphere x² + y² + z² = 9 in T(1, 2, 2).

1. T is on the surface: 1 + 4 + 4 = 9. Good.
2. One equation, so use the gradient. F = x² + y² + z² − 9, ∇F = (2x, 2y, 2z).
3. In T: (2, 4, 4). Divide by 2: $`\vec n=(1,2,2)`$.
4. Plane: x + 2y + 2z = d. Put in T: 1 + 4 + 4 = 9.
5. Answer: **x + 2y + 2z = 9**. It makes sense: the normal of a sphere goes along the radius.

**Do it with me, exam level.** `2026_1 no. 2`, 15 points: the tangent plane to $`\vec r(u,v)=\left(u\,e^v,\;u^2,\;2uv\right)`$ in T(2, 4, 0).

1. **Find u and v.** Three equations: $`u\,e^v=2`$, u² = 4, 2uv = 0.
   From the second: u = 2 or u = −2. So u is not 0, and the third gives v = 0.
   Now the first: $`u\,e^0=u\cdot1=2`$. So **u = 2, v = 0**, and u = −2 falls out, because it would give x = −2.
2. **Derivative by u** (v is a number): $`\vec r_u=(e^v,2u,2v)`$. At (2, 0): (1, 4, 0).
3. **Derivative by v** (u is a number): $`\vec r_v=(u\,e^v,0,2u)`$. At (2, 0): (2, 0, 4).
4. **Cross product** (1, 4, 0) × (2, 0, 4):
   - 1st: 4 · 4 − 0 · 0 = 16
   - 2nd: 0 · 2 − 1 · 4 = −4
   - 3rd: 1 · 0 − 4 · 2 = −8
5. **Check:** (16, −4, −8) · (1, 4, 0) = 16 − 16 = 0, and with (2, 0, 4): 32 − 32 = 0. Good.
6. **Make it smaller:** divide by 4, $`\vec n=(4,-1,-2)`$.
7. **Plane:** 4x − y − 2z = d. Put in T: 8 − 4 − 0 = 4. Answer: **4x − y − 2z = 4**.

**If the plane must be parallel to a given plane.** Now you know the normal and look for the point. Example: where on z = x² + y² is the tangent plane parallel to 4x + 2y − z = 0?

1. Normal of the surface: (2x, 2y, −1). Normal of the given plane: (4, 2, −1).
2. Parallel means one is k times the other: 2x = 4k, 2y = 2k, −1 = −k. So k = 1, x = 2, y = 1.
3. The point is on the surface: z = 4 + 1 = 5.
4. d = 4 · 2 + 2 · 1 − 5 = 5. The plane is 4x + 2y − z = 5.

**Angles.** Take the two directions and use $`\cos\alpha=\frac{\vec a\cdot\vec b}{\vert\vec a\vert\vert\vec b\vert}`$. For two coordinate curves the directions are $`\vec r_u`$ and $`\vec r_v`$. Then read the value table in 0.5 backwards to get α. For a curve and a surface the directions are $`\dot{\vec r}`$ and $`\vec n`$. You get the angle α between the curve and the **normal**, so the answer is 90° − α. If the dot product is negative, drop its minus first, otherwise α is bigger than 90° and your answer is negative (this happens in `K1 2026 no. 4`).

**Your turn**

1. Tangent plane to z = x² + y² in T(1, 2, 5)
2. Tangent plane to $`\vec r(u,v)=(u+v,\;uv,\;u-v)`$ in T(3, 2, 1)
3. Tangent planes to x² + 2y² + 3z² = 21 parallel to x + 4y + 6z = 0 (Sklop 02 p8)

<details>
<summary><b>Answers</b></summary>

1. Normal (2x, 2y, −1) = (2, 4, −1). d = 2 + 8 − 5 = 5. Plane: 2x + 4y − z = 5.
2. u + v = 3 and u − v = 1 give u = 2, v = 1, and uv = 2 fits. $`\vec r_u=(1,v,1)=(1,1,1)`$, $`\vec r_v=(1,u,-1)=(1,2,-1)`$. The cross product is (−3, 2, 1). Plane: −3x + 2y + z = −9 + 4 + 1 = −4, or 3x − 2y − z = 4.
3. (2x, 4y, 6z) = k(1, 4, 6), so x = k/2, y = k, z = k. In the surface: k²/4 + 2k² + 3k² = 21, so 21k²/4 = 21 and k = ±2. Points (1, 2, 2) and (−1, −2, −2). Planes: x + 4y + 6z = 21 and x + 4y + 6z = −21.

</details>

**Stuck?**

- **You put in the point too early.** Differentiate first with letters, then put in numbers.
- **You used x, y, z instead of u, v.** T(2, 4, 0) is not "u = 2, v = 4".
- **Parallel does not mean equal.** Don't forget k. Without it your point usually doesn't lie on the surface.
- **A square gives two solutions.** u² = 4 has ±2, and with k there are often two planes.

**Done when:** you look at the surfaces in the PLAN list and say within 10 seconds "cross product" or "gradient".

**Next**

- Read: P03 p6, p11, p14 and p15. Then [Sklop 02](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 02 - Ploskve - 2026.pdf>) p4–p8.
- Core: [`2026_1 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) again, without notes → [`K1 2023 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2023_1.pdf>), its partial derivatives are in 0.3, and two pairs (u, v) fit but give the same plane → [`2026_4 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_4.pdf>), the parallel type.
- Spare time: the rest of the [list in PLAN](PLAN.md#step-2-surfaces).

---

## Step 3: Integral with a parameter

[Step 3 in PLAN](PLAN.md#step-3-integral-with-a-parameter)

**In one sentence:** the integral has a second letter that you can turn like a knob, and you want to know how fast the result changes when you turn it.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| integral with a parameter | **integral s parametrom** | an integral whose result still contains a letter |
| integration variable | **integracijska spremenljivka** | the letter after d, it is gone at the end |
| parameter | **parameter** | the letter that stays, the knob |
| lower, upper limit | **spodnja**, **zgornja meja** | here they may also contain the parameter |
| stationary point | **stacionarna točka** | a point where the derivative is 0 |
| constant function | **konstantna funkcija** | it never changes, the derivative is 0 everywhere |

**The idea.** F(y) is the area under a curve between a left wall a(y) and a right wall b(y). Turn the knob y a little. Three things change the area:

```text
        ____
   ____/    \___         1. the curve itself goes up or down
  |             |        2. the right wall moves: area is added
  |    F(y)     |        3. the left wall moves right: area is lost
  |             |
 a(y) ->      b(y) ->
```

```math
F'(y)=\underbrace{\int_{a(y)}^{b(y)}\frac{\partial f}{\partial y}\,dx}_{\text{curve}}+\underbrace{f(b(y),y)\cdot b'(y)}_{\text{right wall: height · speed}}-\underbrace{f(a(y),y)\cdot a'(y)}_{\text{left wall}}
```

- $`\frac{\partial f}{\partial y}`$ is the derivative of the inside by the **parameter** (lesson 0.3).
- f(b(y), y) means: put the upper limit in place of x.
- If a wall doesn't move (the limit is a plain number), its speed is 0 and the term is 0.

**First find out which letter is which.** In the exam the letters change places. Look at the d: in $`\int\ldots dx`$ the x is eaten. What is left is the parameter, and you differentiate by that one.

**Do it with me, easy.** $`F(y)=\int_y^{2y}x\,y\,dx`$. We do it twice, so you see that the formula works.

*Directly:* $`F(y)=y\cdot\frac{x^2}{2}\Big|_y^{2y}=y\cdot\frac{4y^2-y^2}{2}=\frac{3y^3}{2}`$, so $`F'(y)=\frac{9y^2}{2}`$.

*With the formula:*

1. Curve: the derivative of xy by y is x. $`\int_y^{2y}x\,dx=\frac{4y^2-y^2}{2}=\frac{3y^2}{2}`$.
2. Right wall: x = 2y, height 2y · y = 2y², speed (2y)′ = 2. Product: 4y².
3. Left wall: x = y, height y · y = y², speed 1. Product: y².
4. Sum: $`\frac{3y^2}{2}+4y^2-y^2=\frac{9y^2}{2}`$. The same.

In the exam you usually can't do it directly, because things like $`\frac{\sin x}{x}`$ have no formula for the integral. But the **derivative by the parameter** is easy. That is the whole trick.

**Do it with me, exam level.** `2025_1 no. 1`, 15 points: calculate F′(1) for

```math
F(y)=\int_0^y\frac{\log(1+xy)}{x}\,dx
```

(log is ln.)

1. **Letters.** dx, so x is eaten and y is the parameter. Limits: a = 0, b = y.
2. **Curve.** By y: $`\frac1x\cdot\frac{1}{1+xy}\cdot x=\frac{1}{1+xy}`$. The awkward 1/x is gone.
3. **Integrate it.** x is the variable, y is a number. Substitution u = 1 + xy, du = y dx, so $`dx=\frac{du}{y}`$ and the integral of $`\frac1u`$ is ln u: $`\int_0^y\frac{dx}{1+xy}=\frac{\ln(1+xy)}{y}\Big|_0^y`$.
   Check by differentiating by x: $`\frac1y\cdot\frac{1}{1+xy}\cdot y=\frac{1}{1+xy}`$. Good.
   Limits: at x = y it is $`\frac{\ln(1+y^2)}{y}`$, at x = 0 it is $`\frac{\ln1}{y}=0`$.
4. **Right wall.** Put x = y into the inside: $`\frac{\ln(1+y^2)}{y}`$. Times b′ = 1.
5. **Left wall.** a = 0 doesn't move, so 0.
6. **Sum:** $`F'(y)=\frac{2\ln(1+y^2)}{y}`$.
7. **Put in y = 1:** F′(1) = 2 ln 2 = ln 4, because 2 ln 2 = ln(2²).

**What they ask, and what you do with F′**

| The question says | You do |
|---|---|
| izračunajte F′(1) | put in 1 at the very end |
| pokažite, da je konstantna funkcija | show that F′ = 0 for every y |
| poiščite stacionarne točke | solve F′ = 0 |
| klasificirajte, minimum, maksimum | differentiate F′ once more, that is F″. In the stationary point F″ > 0 means minimum, F″ < 0 maximum |

If a limit is ∞ and the question says you may assume uniform convergence (**enakomerna konvergenca**), treat ∞ like a fixed number: no wall term (Sklop 03 p2).

**Your turn**

1. $`F(x)=\int_1^2x^2y\,dy`$. Find F′(x).
2. Show that $`F(y)=\int_{1/y}^{2/y}\frac{\ln(xy)}{x}\,dx`$ is constant for y > 0.
3. Stationary points of $`F(y)=\int_y^{y^2}\frac{dx}{\ln^2x}`$, y > 1 (Sklop 03 p3). Hint: ln²x means (ln x)², and ln(y²) = 2 ln y.

<details>
<summary><b>Answers</b></summary>

1. The parameter is x. Both walls stand still. $`\int_1^22xy\,dy=x\,y^2\Big|_1^2=4x-x=3x`$
2. Curve: the derivative of ln(xy) by y is $`\frac1y`$, so $`\int\frac{1}{xy}dx=\frac{\ln x}{y}\Big|_{1/y}^{2/y}=\frac{\ln2}{y}`$.
   Right wall: height $`\frac{\ln2}{2/y}`$, speed $`-\frac{2}{y^2}`$, product $`-\frac{\ln2}{y}`$.
   Left wall: height $`\frac{\ln1}{1/y}=0`$. The sum is 0, so F is constant.
3. There is no y in the inside, so the curve term is 0. $`F'(y)=\frac{2y}{(2\ln y)^2}-\frac{1}{\ln^2y}=\frac{y-2}{2\ln^2y}`$. It is 0 for y = 2.

</details>

**Stuck?**

- **You differentiated by the wrong letter.** Write "parameter = …" as the first line.
- **You forgot b′ or a′.** For $`b=\frac{\pi}{2y}`$ the speed is $`b'=-\frac{\pi}{2y^2}`$.
- **Two minus signs.** The left wall has a minus in the formula, and a′ may be negative too. Use brackets.
- **A double fraction stops you.** Go back to the exam example in [0.1](#01-fractions-and-roots).

**Done when:** you solve `2026_1 no. 3` in less than 12 minutes.

**Next**

- Read: P04 p5. Then [Sklop 03](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 03 - Integrali s parametrom - 2026.pdf>) p1–p4. Only skim P05.
- Core: [`K1 2017 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2017_1.pdf>), careful, here x is the parameter → [`2025_1 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_1.pdf>) again, without notes → [`2026_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>), here both walls move. The lower limit is bigger than the upper one, but the formula stays the same.
- Spare time: the rest of the [list in PLAN](PLAN.md#step-3-integral-with-a-parameter).

**If you follow the plan, now open [LESSONS-3](LESSONS-3.md)** and come back to lessons 0.8, 0.9 and step 4 on 9 January.

---

## Step 4: Double integral

[Step 4 in PLAN](PLAN.md#step-4-double-integral)

**In one sentence:** you add up something that is spread over a flat region, for example the height of a roof (volume), or the grams on each tile (mass).

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| double integral | **dvojni integral** | $`\iint_Df\,dx\,dy`$, the sum over a region |
| region | **območje** | the flat area D you add over |
| iterated integral | **dvakratni integral** | two normal integrals, one inside the other |
| order of integration | **vrstni red integriranja** | which letter goes first |
| area, volume | **ploščina**, **prostornina** | the size of a flat region, the size of a body |
| density | **gostota** | how much there is per unit of area or volume, written ρ ("ro") |

**The idea.** Cover the region D with tiny tiles. One tile has the area dx dy.

- f = height → f dx dy is a thin column, and the sum is a **volume**.
- f = 1 → you add the tiles themselves, and the sum is the **area** of D.
- f = density → the sum is the **mass**.

You can't add all tiles at once, so you go strip by strip. The inner integral adds one strip, the outer integral adds all strips.

**How to read the limits from the picture (vertical strips):**

1. Draw D.
2. Shoot an arrow straight up through D. It enters at the lower curve and leaves at the upper curve. These are the limits for y, and they may contain x.
3. The shadow of D on the x axis gives the limits for x. **The outer limits are always numbers.**

With horizontal strips it is the same with an arrow to the right: it enters at the left curve, leaves at the right curve, and the limits for x may contain y.

In Slovenian exams $`\int_0^2dx\int_0^xf\,dy`$ means: first the y integral (written last), then the x integral.

**Do it with me, easy.** $`\iint_Dxy\,dx\,dy`$ where D is the triangle under the line y = x, for x from 0 to 2.

```text
 y
 2|        /|
  |      / ||      vertical arrow: from y = 0 to y = x
  |    /||||      horizontal arrow: from x = y to x = 2
  |  /||||||
  +----------- x
  0         2
```

1. The arrow up goes from y = 0 to y = x. The shadow is 0 ≤ x ≤ 2.
2. Inner integral, x is a number: $`\int_0^xxy\,dy=x\cdot\frac{y^2}{2}\Big|_0^x=\frac{x^3}{2}`$.
3. Outer integral: $`\int_0^2\frac{x^3}{2}\,dx=\frac{x^4}{8}\Big|_0^2=\frac{16}{8}=2`$.
4. The other order, as a check: $`\int_0^2dy\int_y^2xy\,dx=\int_0^2y\cdot\frac{4-y^2}{2}\,dy=\left(y^2-\frac{y^4}{8}\right)\Big|_0^2=4-2=2`$. The same.

**Do it with me, exam level.** `K1 2021 no. 2`, 15 points: solve by changing the order of integration

```math
\int_0^1dx\int_x^1e^{x/y}\,dy
```

1. **Why change?** The inner integral of $`e^{x/y}`$ by y has no formula. By x it is easy, because then 1/y is a plain number.
2. **Read the region.** x goes from 0 to 1. For each x, y goes from the line y = x up to y = 1.
3. **Draw it.** A triangle with the corners (0, 0), (0, 1) and (1, 1), so the part **above** the line.

```text
 y
 1|----------/
  |||||||||/       horizontal arrow: from x = 0 to x = y
  |||||||/
  |||||/
  |||/
  +----------- x
  0          1
```

4. **Read it sideways.** An arrow to the right enters at x = 0 and leaves at the line x = y. The shadow on the y axis is 0 ≤ y ≤ 1. So

```math
\int_0^1dy\int_0^ye^{x/y}\,dx
```

5. **Inner integral.** The table with $`a=\frac1y`$ gives $`y\,e^{x/y}\Big|_0^y=y\,e^1-y\,e^0=y\,(e-1)`$, because dividing by $`\frac1y`$ is the same as multiplying by y.
6. **Outer integral.** $`(e-1)\int_0^1y\,dy=(e-1)\cdot\frac12=\frac{e-1}{2}`$.

**Do it with me, polar.** $`\iint_Dy\,dx\,dy`$ over x² + y² ≤ 4x, y ≥ 0. This is the upper half of the disc with centre (2, 0) and radius 2.

1. There is x² + y², so go polar (lesson 0.8): r² ≤ 4r cos φ, so r ≤ 4cos φ.
2. y ≥ 0 and cos φ ≥ 0 leave 0 ≤ φ ≤ π/2.
3. Replace y = r sin φ and dx dy = **r** dr dφ:

```math
\int_0^{\pi/2}d\varphi\int_0^{4\cos\varphi}r\sin\varphi\cdot r\,dr
```

4. Inner: $`\sin\varphi\cdot\frac{r^3}{3}\Big|_0^{4\cos\varphi}=\frac{64}{3}\cos^3\varphi\,\sin\varphi`$, because 4³ = 64.
5. Outer, with t = cos φ, dt = −sin φ dφ, limits 1 to 0: $`\frac{64}{3}\int_0^1t^3\,dt=\frac{64}{3}\cdot\frac14=\frac{16}{3}`$. The minus turned the limits around: $`-\int_1^0=\int_0^1`$.

**Your turn**

1. $`\iint_D(x+2y)\,dx\,dy`$ over the rectangle 0 ≤ x ≤ 2, 0 ≤ y ≤ 1
2. Change the order: $`\int_0^1dx\int_{x^2}^{x}f\,dy`$
3. $`\iint_D\frac{dx\,dy}{1+x^2+y^2}`$ over x² + y² ≤ 1 (example in P08, 2026 version, p23)

<details>
<summary><b>Answers</b></summary>

1. Inner by y: $`\left(xy+y^2\right)\Big|_0^1=x+1`$. Outer: $`\left(\frac{x^2}{2}+x\right)\Big|_0^2=4`$.
2. The region is between the parabola y = x² and the line y = x. An arrow to the right enters at the line x = y and leaves at the parabola x = √y. So $`\int_0^1dy\int_y^{\sqrt y}f\,dx`$. Test with f = 1: both orders give 1/6.
3. $`\int_0^{2\pi}d\varphi\int_0^1\frac{r}{1+r^2}\,dr=2\pi\cdot\frac12\ln2=\pi\ln2`$, substitution u = 1 + r².

</details>

**Stuck?**

- **You only swapped the two integral signs.** The limits must be read again from the picture. If the outer limit contains a letter, it is wrong.
- **You forgot the r.** Write "dx dy = r dr dφ" next to the drawing before you start.
- **You can't turn the curve around.** y = ln x ⇔ x = $`e^y`$. y = x² ⇔ x = √y on the right and x = −√y on the left.
- **The arrow leaves through two different curves.** Then split D into two parts and write a sum of two integrals.

**Done when:** you write the limits for x² + y² ≤ 4x, y ≥ 0 without thinking. They are in the polar example.

**Next**

- Read: P07 p2–p5, P08 (2026 version) p14, p20, p23 (the |J| on p20 is r for polar coordinates). Then [Sklop 04](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 04 - Dvojni integral - 2026.pdf>) p1–p2, p4–p6 and p9.
- Core: [`K1 2021 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2021_1.pdf>) again, without notes → [`2019_4 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2019_4.pdf>), the region goes down to −∞ → [`2018_3 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_3.pdf>), two integrals become one. For the drawings: ln x is 0 at x = 1 and falls to −∞ near x = 0, $`e^x`$ and $`e^{-x}`$ both go through (0, 1). Here log is ln.
- These three don't use polar coordinates. Do the polar example here once more from memory, because Green, Gauss and step 5 need it.
- Spare time: the rest of the [list in PLAN](PLAN.md#step-4-double-integral).

---

## Step 5: Triple integral

[Step 5 in PLAN](PLAN.md#step-5-triple-integral)

**In one sentence:** you cut a body into tiny sugar cubes and add up what is in each of them: its volume, its mass or its charge.

**Words**

| English | Slovenian | Meaning |
|---|---|---|
| triple integral | **trojni integral** | $`\iiint_Vf\,dx\,dy\,dz`$, the sum over a body |
| body | **telo** | the filled shape V |
| volume, mass | **prostornina**, **masa** | f = 1, f = density |
| cylindrical coordinates | **cilindrične koordinate** | r, φ and z: polar plus the height |
| spherical coordinates | **sferične koordinate** | distance r and two angles φ, ϑ ("teta") |
| projection | **projekcija** | the shadow D of the body on the xy plane |

**The idea.** One cube has the volume dx dy dz.

1. **First a tower.** Over one point of the floor the cubes stand on each other from the floor surface z₁ to the roof surface z₂. That is the z integral.
2. **Then all towers.** They stand on the shadow D. That is a double integral, and you know it from step 4.

```math
\iiint_Vf\,dx\,dy\,dz=\iint_D\left(\int_{z_1}^{z_2}f\,dz\right)dx\,dy
```

Which coordinates?

```mermaid
flowchart TD
    Q[Look at the body] --> A{x² + y² somewhere?}
    A -- no, planes --> B["x, y, z"]
    A -- yes --> C{made of spheres around the origin?}
    C -- yes --> D["spherical, factor r² sin ϑ"]
    C -- no, cone, bowl, pipe --> E["cylindrical, factor r"]
```

**Where the factors come from.** In cylindrical coordinates a small brick has the sides dr, r dφ and dz, so its volume is **r dr dφ dz**. In spherical coordinates the sides are dr, r dϑ and r sin ϑ dφ, so the volume is **r² sin ϑ dr dϑ dφ**.

In spherical coordinates r is the distance to the **origin**. ϑ is the angle from the positive z axis: 0 straight up, π/2 in the xy plane, π straight down. Then z = r cos ϑ, and the shadow on the floor has the length r sin ϑ, so x = r sin ϑ cos φ and y = r sin ϑ sin φ. Together x² + y² + z² = r².

**Do it with me, easy.** The volume under z = x + y, above z = 0, over the rectangle 0 ≤ x ≤ 1, 0 ≤ y ≤ 2.

1. Volume, so f = 1. Tower: from z = 0 to z = x + y.
2. $`\int_0^1dx\int_0^2dy\int_0^{x+y}dz=\int_0^1dx\int_0^2(x+y)\,dy`$.
3. By y: $`\left(xy+\frac{y^2}{2}\right)\Big|_0^2=2x+2`$.
4. By x: $`(x^2+2x)\Big|_0^1=3`$.

**Do it with me, exam level.** `K2 2020 no. 1`, 10 points: calculate $`\iiint_Vz\,dx\,dy\,dz`$ for √(x² + y²) ≤ z ≤ 4.

1. **Sketch.** z ≥ √(x² + y²) is above the cone, z ≤ 4 is under a flat lid. It is a full cone with the tip at the origin.

```text
 z
 4|--------.          lid z = 4
  |||||||/
  |||||/              tower at distance r: from z = r to z = 4
  |||/
  |/
  +--------- r
  0        4
```

2. **Coordinates.** x² + y², but no sphere: cylindrical. The cone is z = r.
3. **Tower:** r ≤ z ≤ 4.
4. **Shadow:** where floor and roof meet, r = 4. So D is the disc 0 ≤ r ≤ 4, 0 ≤ φ ≤ 2π.
5. **Write it, with the factor r:**

```math
\int_0^{2\pi}d\varphi\int_0^4dr\int_r^4z\cdot r\,dz
```

6. **By z** (r is a number): $`r\cdot\frac{z^2}{2}\Big|_r^4=\frac r2(16-r^2)=8r-\frac{r^3}{2}`$.
7. **By r:** $`\left(4r^2-\frac{r^4}{8}\right)\Big|_0^4=4\cdot16-\frac{256}{8}=64-32=32`$.
8. **By φ:** nothing depends on φ, so multiply by 2π: **64π**.

**Spherical example.** The mass of the upper half of a ball with radius 2, density ρ = x² + y² + z².

1. Limits: 0 ≤ r ≤ 2, 0 ≤ φ ≤ 2π, and the upper half is 0 ≤ ϑ ≤ π/2.
2. ρ = r². Times the factor r² sin ϑ: $`r^4\sin\vartheta`$.
3. The limits are numbers and the function is a product, so you can do three separate integrals:
   - $`\int_0^{2\pi}d\varphi=2\pi`$
   - $`\int_0^{\pi/2}\sin\vartheta\,d\vartheta=-\cos\vartheta\Big|_0^{\pi/2}=-0+1=1`$
   - $`\int_0^2r^4\,dr=\frac{32}{5}`$
4. Product: $`\frac{64\pi}{5}`$.

**Your turn**

1. The volume under z = 4 − x² − y² and above z = 0
2. The volume between the cone z = √(x² + y²) and the paraboloid z = 6 − x² − y² (Sklop 05 p12)
3. The mass of the half ball x² + y² + z² ≤ 1, z ≥ 0 with density ρ = √(x² + y² + z²)

<details>
<summary><b>Answers</b></summary>

1. Tower 0 to 4 − r², shadow r ≤ 2: $`2\pi\int_0^2(4-r^2)\,r\,dr=2\pi\left(2r^2-\frac{r^4}{4}\right)\Big|_0^2=2\pi(8-4)=8\pi`$
2. They meet where r = 6 − r², so r² + r − 6 = (r + 3)(r − 2) = 0 and r = 2 (r = −3 falls out, a distance is never negative). At r = 0 the cone has z = 0 and the paraboloid z = 6, so the cone is the floor. $`2\pi\int_0^2(6-r^2-r)\,r\,dr=2\pi\left(12-4-\frac83\right)=\frac{32\pi}{3}`$
3. ρ = r, so $`2\pi\cdot1\cdot\int_0^1r^3\,dr=2\pi\cdot\frac14=\frac\pi2`$

</details>

**Stuck?**

- **You don't know which surface is the roof.** Put in one point of the shadow, as in exercise 2, and compare the two z.
- **You forgot the factor** r or r² sin ϑ.
- **r has two meanings.** Cylindrical: distance to the z axis. Spherical: distance to the origin. Don't mix them in one problem.
- **The limits for z still contain x and y.** In cylindrical coordinates write them with r and φ.

**Done when:** you can write the limits for the body of `2026_4 no. 5`: x² + y² ≤ 4x, z ≥ 0, z ≤ y. Cover this and try first.

<details>
<summary><b>Limits</b></summary>

Tower: 0 ≤ z ≤ y, so 0 ≤ z ≤ r sin φ. This needs y ≥ 0. Shadow: the upper half disc from the polar example in step 4, so 0 ≤ φ ≤ π/2 and 0 ≤ r ≤ 4cos φ. Don't forget the factor r.

</details>

**Next**

- Read: P10 (2026 version) p9–p11, p26–p27, p29 and p31. Then [Sklop 05](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 05 - Trojni integrali - 2026.pdf>) p1–p2, p4–p7 and p12.
- Core: [`2025_3 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_3.pdf>), only planes, the shadow is a triangle → [`K2 2020 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2020.pdf>) again, without notes → [`K1 2021 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2021_1.pdf>), you described the body in 0.9 and calculated the last integral in 0.5.
- Spare time: the rest of the [list in PLAN](PLAN.md#step-5-triple-integral).

**After this file:** [LESSONS-2](LESSONS-2.md), steps 6 to 11.
