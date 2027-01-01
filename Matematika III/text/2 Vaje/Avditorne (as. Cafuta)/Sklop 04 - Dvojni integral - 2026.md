<!-- transcribed from the scan -->

## p1

# Sklop 04 - Dvojni integral

**DVOJNI INTEGRALI**

$$\iint_D f(x,y)\,dx\,dy$$

[Figure: xyz axes; surface $f(x,y)$ above its projection, the region $D$ in the xy-plane.]

Kako dvojni integral $\iint_D f(x,y)\,dx\,dy$ prevedemo na dvakratnega?

[Figure: region $D$ for $a \le x \le b$, cut by vertical lines; upper boundary $y=h(x)$, lower boundary $y=g(x)$.]

$$\int_a^b dx \int_{g(x)}^{h(x)} f(x,y)\,dy$$

- $h(x)$ zgornja krivulja
- $g(x)$ spodnja krivulja

[Figure: region $D$ for $c \le y \le d$, cut by horizontal lines; left boundary $x=u(y)$, right boundary $x=v(y)$.]

$$\int_c^d dy \int_{u(y)}^{v(y)} f(x,y)\,dx$$

- $v(y)$ desna krivulja
- $u(y)$ leva krivulja

**Naloga:** Dvojni integral $\iint_D f(x,y)\,dx\,dy$ prevedite na dvakratnega.

**a)** $D: y \ge x^2$ & $y \le 4-x^2$

PRVI KORAK: SKICA (OBVEZNA!)

$y=x^2$, $y=4-x^2$ mejni krivulji

[Figure: parabolas $x^2$ and $4-x^2$ (top at $y=4$); the region between them is hatched with vertical lines.]

$\int_?^? dx \int_?^? f\,dy$ :

Presečišča: (enačimo $y$)

$$x^2 = 4-x^2$$
$$x^2 = 2$$
$$x = \pm\sqrt2$$

## p2

$$\boxed{\int_{-\sqrt2}^{\sqrt2} dx \int_{x^2}^{4-x^2} f(x,y)\,dy}$$

[Figure: the same region cut by horizontal lines, split by a dashed line at the height of the intersections; (1) left and (2) right half of the upper parabola, top at $y=4$; left and right branch of $y=x^2$ below.]

Razdelimo ravno v presečišču, tam pa je $y=(\sqrt2)^2=2$.

$y=x^2$

$x=\pm\sqrt y$

- $x=-\sqrt y$ leva veja funkcije
- $x=+\sqrt y$ desna veja funkcije

$y=4-x^2 \Rightarrow x^2=4-y$

$x=\pm\sqrt{4-y}$

- $x=-\sqrt{4-y}$ levi del (1)
- $x=+\sqrt{4-y}$ desni del (2)

$$\boxed{\int_0^2 dy \int_{-\sqrt y}^{\sqrt y} f(x,y)\,dx + \int_2^4 dy \int_{-\sqrt{4-y}}^{\sqrt{4-y}} f(x,y)\,dx}$$

OPOMBA: ZA SPLOŠEN $f$ **NE** SMEMO GLEDATI (ZGOLJ) SIMETRIJE $D$!

**b) Domača naloga**

$D$: trikotnik, omejen z $y=x$, $y=2x$, $x+y=6$

R:
$$\int_0^2 dx \int_x^{2x} f\,dy + \int_2^3 dx \int_x^{6-x} f\,dy$$
$$\int_0^3 dy \int_{y/2}^{y} f\,dx + \int_3^4 dy \int_{y/2}^{6-y} f\,dx$$

## p3

**c) Domača naloga**

$D: x^2+y^2 \le 2,\quad y \ge x,\quad y \ge -x$

[Figure: circle of radius $\sqrt2$ centred at the origin, dashed lines $y=x$ and $y=-x$; the upper sector between them is hatched.]

R:
$$\int_{-1}^0 dx \int_{-x}^{\sqrt{2-x^2}} f\,dy + \int_0^1 dx \int_x^{\sqrt{2-x^2}} f\,dy$$
$$\int_0^1 dy \int_{-y}^{y} f\,dx + \int_1^{\sqrt2} dy \int_{-\sqrt{2-y^2}}^{\sqrt{2-y^2}} f\,dx$$

**d) Domača naloga:**

$D$: vsebuje izhodišče in je omejeno z $y^2-x^2=1$, $x^2+y^2=9$.

[Figure: circle of radius 3 and hyperbola $y^2-x^2=1$ (vertices $y=\pm1$); region between the branches and inside the circle is hatched, split by vertical lines at $x_1$ and $x_2$. Boundaries marked $y=\sqrt{\ldots}$ (top) and $y=-\sqrt{\ldots}$ (bottom).]

$$\int_{-3}^{x_1} dx \int_?^? f\,dy + \int_{x_1}^{x_2} dx \int f\,dy + \int_{x_2}^3 dx \int_?^? f\,dy$$

vsota 3 integralov

[Figure: the same region split by horizontal lines at $y=\pm1$ into 5 parts: lower left and lower right ($y_1\le y\le -1$), middle ($-1\le y\le 1$), upper left and upper right ($1\le y\le y_2$).]

vsota 5 integralov:

$$\int_{y_1}^{-1} dy \int_?^? f\,dx + \int_{y_1}^{-1} dy \int_?^? f\,dx + \int_{-1}^1 dy \int f\,dx + \int_1^{y_2} dy \int \ldots + \int_1^{y_2} dy \int \ldots$$

R:
$$\int_{-3}^{-2} dx \int_{-\sqrt{9-x^2}}^{\sqrt{9-x^2}} f\,dy + \int_{-2}^{2} dx \int_{-\sqrt{1+x^2}}^{\sqrt{1+x^2}} f\,dy + \int_2^3 dx \int_{-\sqrt{9-x^2}}^{\sqrt{9-x^2}} f\,dy$$

$$\int_{-\sqrt5}^{-1} dy \int_{-\sqrt{9-y^2}}^{-\sqrt{y^2-1}} f\,dx + \int_{-\sqrt5}^{-1} dy \int_{\sqrt{y^2-1}}^{\sqrt{9-y^2}} f\,dx + \int_{-1}^{1} dy \int_{-\sqrt{9-y^2}}^{\sqrt{9-y^2}} f\,dx + \int_1^{\sqrt5} dy \int_{-\sqrt{9-y^2}}^{-\sqrt{y^2-1}} f\,dx + \int_1^{\sqrt5} dy \int_{\sqrt{y^2-1}}^{\sqrt{9-y^2}} f\,dx$$

**POMNI:**

- $y=\pm\sqrt{\phantom{x}}$: $+\sqrt{\phantom{x}}$ zg. del, $-\sqrt{\phantom{x}}$ sp. del
- $x=\pm\sqrt{\phantom{x}}$: $+\sqrt{\phantom{x}}$ desni del, $-\sqrt{\phantom{x}}$ levi del

## p4

**Naloga:** Zamenjajte vrstni red integriranja

**a)** $\displaystyle\int_0^1 dx \int_{e^{-x}}^{e^x} f(x,y)\,dy$

Kaj je naš $D$?

$$\int_0^1 dx \int_{e^{-x}}^{e^x} f(x,y)\,dy$$

- $e^x$ zg. funkc., $e^{-x}$ sp. funkc.
- zunanja meja je projekcija $D$ na $x$ os

[Figure: curves $e^x$ and $e^{-x}$ meeting at $(0,1)$, vertical line $x=1$; $D$ lies between the curves for $0\le x\le1$; $y$-axis marks $e^{-1}$, $1$, $e^1$.]

$y=e^x \Rightarrow \log y = x$

$y=e^{-x} \Rightarrow \log y=-x,\quad x=-\log y$

Poskus: $\displaystyle\int_{e^{-1}}^{e^1} dy \int_?^1$ (spodnja meja: $\ln y$ ali $-\ln y$?)

RAZDELITI MORAMO NA DVA DELA!

$$\underline{\underline{\int_{e^{-1}}^1 dy \int_{-\log y}^1 f\,dx + \int_1^e dy \int_{\log y}^1 f\,dx}}$$

**Domači nalogi**

**b)** $\displaystyle\int_0^4 dx \int_{3x^2}^{12x} f(x,y)\,dy$

R: $\displaystyle\int_0^{48} dy \int_{\frac{y}{12}}^{\sqrt{\frac y3}} f\,dx$

**c)** $\displaystyle\int_0^1 dy \int_{-\sqrt{1-y^2}}^{1-y} f(x,y)\,dx$ (zgornja meja: desna kriv., spodnja meja: leva kriv.)

Pomoč:

[Figure: region above the $x$-axis from $-1$ to $1$, top at $y=1$; left boundary is the quarter circle, right boundary the line $y=1-x$.]

$x=1-y \Rightarrow y=1-x$

$x=-\sqrt{1-y^2} \Rightarrow x^2+y^2=1 \Rightarrow y=\ldots$ (minus: levi del; pri $y$: + ali − ?)

R: $\displaystyle\int_{-1}^0 dx \int_0^{\sqrt{1-x^2}} f\,dy + \int_0^1 dx \int_0^{1-x} f\,dy$

## p5

**Naloga:** Izračunajte $\iint_D f(x,y)\,dx\,dy$ :

**a)** $\displaystyle\iint_D x^2\sin^2 y\,dx\,dy \qquad D: -\frac\pi2\le y\le\frac\pi2,\quad 0\le x\le 3\cos y$

[Figure: region between the $y$-axis and $x=3\cos y$, from $y=-\pi/2$ to $\pi/2$, reaching $x=3$, cut by horizontal lines; beside it the same region with the axes swapped.]

$$\int_{-\frac\pi2}^{\frac\pi2} dy \int_0^{3\cos y} x^2\sin^2 y\,dx = \int_{-\frac\pi2}^{\frac\pi2} \frac{x^3}{3}\sin^2 y\,\Big|_0^{3\cos y}\,dy$$

$$= 9\int_{-\frac\pi2}^{\frac\pi2} \cos^3 y\,\sin^2 y\,dy = 9\int_{-\frac\pi2}^{\frac\pi2} \cos y\,\underbrace{\cos^2 y}_{1-\sin^2 y}\,\sin^2 y\,dy$$

(že pri $\cos^3 y\sin^2 y$: lahko pogledamo v mat. priročnik)

$$= 9\int_{-\frac\pi2}^{\frac\pi2} \cos y\,(1-\sin^2 y)\sin^2 y\,dy = 9\int_{-1}^1 (1-t^2)\,t^2\,dt$$

substitucija: $\sin y=t$, $\cos y\,dy=dt$

$$= 9\left(\frac{t^3}{3}-\frac{t^5}{5}\right)\Big|_{-1}^1 = 9\left(\frac13-\frac15-\left(-\frac13\right)+\left(-\frac15\right)\right)$$

$$= 9\left(\frac23-\frac25\right) = 9\,\frac{10-6}{15} = 3\cdot\frac45 = \underline{\underline{\frac{12}{5}}}$$

**b)** $\displaystyle\iint_D e^{-\frac xy}\,dx\,dy \qquad D: x\ge0,\ y\le1,\ y^2\ge x,\ y\ge0$

$y^2\ge x$ / $\sqrt{\phantom{x}}$ $\Rightarrow |y|\ge\sqrt x$

[Figure: region bounded by $x=0$, $y=1$ and the parabola $x=y^2$, with corner at $(1,1)$; upper curve (zg. kriv.) $y=1$, lower curve (sp. kriv.) $y=\sqrt x$.]

$$\int_0^1 dx \int_{\sqrt x}^1 e^{-\frac xy}\,dy$$

Notranji integral: TEGA ŽAL **NE** ZNAMO!

## p6

$$\int_0^1 dy \int_0^{y^2} e^{-\frac xy}\,dx = \int_0^1 \frac{e^{-\frac xy}}{-\frac1y}\Big|_0^{y^2}\,dy$$

$$= \int_0^1 -y\left(e^{-y}-1\right)dy$$

$$= \int_0^1 y\,dy - \int_0^1 y\,e^{-y}\,dy$$

p. partes: $u=y \Rightarrow du=dy$; $e^{-y}dy=dv \Rightarrow v=-e^{-y}$

$$= \frac{y^2}{2}\Big|_0^1 - \left(-y\,e^{-y}\Big|_0^1 - \int_0^1 -e^{-y}\,dy\right)$$

$$= \frac12+e^{-1}+e^{-y}\Big|_0^1 = \frac12+e^{-1}+e^{-1}-1 = \underline{\underline{\frac2e-\frac12}}$$

**POMNI:**

- $y\ge f(x)$ ... nad $f(x)$
- $y\le f(x)$ ... pod $f(x)$
- $x\le g(y)$ ... levo od krivulje $x=g(y)$
- $x\ge g(y)$ ... desno od krivulje

**c)** $\displaystyle\iint_D |x|\,(y-x)\,dx\,dy,\qquad D: |x|+|y|\le1$ (D.N.)

[Figure: square (diamond) with corners $(\pm1,0)$, $(0,\pm1)$.]

Če gledamo le $D$:

- $\int_{-1}^0 dx\int + \int_0^1 dx\int$ : 2 int.
- $\int_{-1}^0 dy\int + \int_0^1 dy\int$ : 2 int.

Če gledamo le $f$: zaradi $|x|$ moramo razdeliti na $x>0$ in $x<0$.

Skupaj:

- $\int_{-1}^0 dx\int + \int_0^1 dx\int$ ... še vedno 2 int., ker delitvi sovpadata (raje to)
- $\int dy\int f\,dx$ dobimo vsoto 4 int. [Figure: the diamond split by both axes into 4 triangles, numbered 1 to 4.]

## p7

Dalje D.N.:

$$\int_{-1}^0 dx \int_{-x-1}^{x+1} -x\,(y-x)\,dy + \int_0^1 dx \int_{x-1}^{-x+1} x\,(y-x)\,dy =$$

- ker za $x<0$ velja $|x|=-x$
- za $x>0$ velja $|x|=x$

[Figure: the diamond with sides labelled $y=x+1$ (upper left), $y=-x+1$ (upper right), $y=-x-1$ (lower left), $y=x-1$ (lower right); corners at $\pm1$.]

$$= \int_{-1}^0 \left(-x\frac{y^2}{2}+x^2y\right)\Big|_{-x-1}^{x+1}dx + \int_0^1 \left(x\cdot\frac{y^2}{2}-x^2y\right)\Big|_{x-1}^{-x+1}dx$$

$$= \int_{-1}^0 \left(-\cancel{\frac x2(x+1)^2}+x^2(x+1)+\cancel{\frac x2(-x-1)^2}-x^2(-x-1)\right)dx$$
$$+ \int_0^1 \left(\cancel{\frac x2(-x+1)^2}-x^2(-x+1)-\cancel{\frac x2(x-1)^2}+x^2(x-1)\right)dx$$

$$= \int_{-1}^0 (2x^3+2x^2)\,dx + \int_0^1 (2x^3-2x^2)\,dx$$

$$= 2\left(\frac{x^4}{4}+\frac{x^3}{3}\right)\Big|_{-1}^0 + 2\left(\frac{x^4}{4}-\frac{x^3}{3}\right)\Big|_0^1$$

$$= 2\left[-\frac14-\left(-\frac13\right)+\frac14-\frac13\right] = 2\cdot0 = \underline{\underline{0}}$$

**NAUK:** Ko se odločamo za vrstni red integriranja, pogledamo tako $D$ kot tudi $f$ (torej gledamo oboje!!!)

## p8

**d) Domača naloga**

$$\iint_D (x^2+y^2)\,dx\,dy \qquad D: a\le y\le3a,\quad x\le y\le x+a$$

Namig: zaradi $D$ je bolje $\int dy\int f\,dx$

**e) Domača naloga**

$$\iint_D y^3\sqrt{1-x^2-y^4}\,dx\,dy \qquad D: x^2+y^4\le1,\quad x\ge0,\quad y\ge0$$

[Figure: region in the first quadrant under the curve from $(0,1)$ to $(1,0)$.]

Namig: zaradi $f$ je bolje $\int dx\int f\,dy$; $1-x^2-y^4=t$

R: $\dfrac{\pi}{32}$

## p9

# Dvojni integral - nadaljevanje

**Naloga:** V dvojni integral uvedite "polarne" koordinate.

**a)** $\displaystyle\iint_D (x+y)\,dx\,dy,\quad D: x^2+y^2\le x+y$

$$x^2+y^2\le x+y \Rightarrow x^2-x+y^2-y\le0$$
$$\left(x-\tfrac12\right)^2-\tfrac14+\left(y-\tfrac12\right)^2-\tfrac14\le0$$
$$\left(x-\tfrac12\right)^2+\left(y-\tfrac12\right)^2\le\tfrac12$$

Znotraj kroga; $S\left(\frac12,\frac12\right)$, $R^2=\frac12 \Rightarrow R=\sqrt{\frac12}=\frac{\sqrt2}{2}$

[Figure: disc $D$ centred at $(\frac12,\frac12)$ passing through the origin.]

**Možnost 1:** premaknjen krog, ki se dotika izhodišča

"normalne" pol. koord.: $x=r\cos\varphi,\ y=r\sin\varphi,\ J=r$

$$x^2+y^2\le x+y$$
$$r^2\le r\cos\varphi+r\sin\varphi \quad /:r$$
$$r\le\cos\varphi+\sin\varphi$$

[Figure: the circle through the origin with rays from the origin; the tangent at the origin has directions $-\frac\pi4$ and $\frac{3\pi}4$.]

$$-\frac\pi4\le\varphi\le\frac{3\pi}4$$

$$\int_{-\frac\pi4}^{\frac{3\pi}4} d\varphi \int_0^{\cos\varphi+\sin\varphi} \underbrace{(r\cos\varphi+r\sin\varphi)}_{x+y}\cdot \underbrace{r}_{J}\,dr = \ldots\text{(D.N.)} = \underline{\underline{\frac\pi2}}$$

**Možnost 2:** splošen premaknjen krog

"premaknjene" polarne koord.: ($S(\frac12,\frac12)$)

$$x=r\cos\varphi+\tfrac12,\quad y=r\sin\varphi+\tfrac12$$
$$J=\begin{vmatrix}x_r&x_\varphi\\y_r&y_\varphi\end{vmatrix}=r$$

[Figure: the same circle with rays from its centre, angle $\varphi$ measured at the centre.]

$$\int_0^{2\pi} d\varphi \int_0^{\frac{\sqrt2}{2}} \left(r\cos\varphi+\tfrac12+r\sin\varphi+\tfrac12\right) r\,dr = \ldots\text{(D.N.)} = \underline{\underline{\frac\pi2}}$$

(zgornja meja $\frac{\sqrt2}{2}=R$, faktor $r=J$)

**POMNI:**

[Figure: region between rays $\varphi_1$ and $\varphi_2$; the boundary nearer the origin is $r=r_1(\varphi)$, the farther one $r=r_2(\varphi)$.]

$$\iint_D f\,dx\,dy = \int_{\varphi_1}^{\varphi_2} d\varphi \int_{r_1(\varphi)}^{r_2(\varphi)} f\cdot r\,dr$$

- $r_2(\varphi)$ dlje od izhod.
- $r_1(\varphi)$ bližja izhodišču
- $r$ je $J$

## p10

**b)** $\displaystyle\iint_D \sqrt{1-\frac{x^2}{a^2}-\frac{y^2}{b^2}}\,dx\,dy \qquad D: \frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$

**Domača naloga**

[Figure: ellipse centred at the origin with semi-axes $a$ (on $x$) and $b$ (on $y$), rays from the origin.]

Vzamemo
$$x=a\cdot r\cdot\cos\varphi,\quad y=b\cdot r\cdot\sin\varphi$$
$$J=\begin{vmatrix}x_r&x_\varphi\\y_r&y_\varphi\end{vmatrix}=abr$$

Vstavimo v $D$: $r^2\le1$; torej $0\le\varphi\le2\pi$, $0\le r\le1$

R: $\frac23\pi ab$

**Domača naloga:** Dvojni integral

$$\iint_D \sqrt{\sqrt x+\sqrt y}\,dx\,dy;\qquad D: \sqrt x+\sqrt y\le1,\ x\ge0,\ y\ge0$$

izračunajte z vpeljavo novih spremenljivk.

[Figure: region in the first quadrant under the concave-in curve from $(0,1)$ to $(1,0)$.]

Pomoč: Kaj bi bile nove spremenljivke?

$$x=r\cos^4\varphi,\quad y=r\sin^4\varphi,\quad J=\begin{vmatrix}x_r&x_\varphi\\y_r&y_\varphi\end{vmatrix}=\ldots$$

$$\int_0^{\frac\pi2} d\varphi \int_0^1 r^{\frac14}\,|J|\,dr = \ldots$$

$$\int\cos^3\varphi\sin^3\varphi\,d\varphi=?\qquad \int\cos\varphi(1-\sin^2\varphi)\sin^3\varphi\,d\varphi,\quad \text{subst. } u=\sin\varphi$$

R: $\underline{\underline{\frac{4}{27}}}$

**Domača naloga:** Izračunajte izlimitirani dvojni integral

$$\iint_D \log(x^2+y^2)\,dx\,dy,\qquad D: x^2+y^2\le1$$

Pomoč: polarne koordinate & substitucija $r^2=t$ & $\int\log t\,dt$ mat. priročnik & $\lim_{t\to0} t\log t=0$

R: $\underline{\underline{-\pi}}$

## p11

# Uporaba dvojnega integrala

**Uporaba dvojnega integrala** (nekaj njih)

- **ploščine območij:** [Figure: region $D$ in the xy-plane.]
$$pl_D=\iint_D dx\,dy$$

- **prostornine in površine teles:** [Figure: body of volume $V$ between $D$ in the xy-plane and the surface $z=f(x,y)$ with area $P$.]
$$V=\iint_D f(x,y)\,dx\,dy$$
$$P=\iint_D \sqrt{1+f_x^2+f_y^2}\,dx\,dy$$

- **težišča likov:** [Figure: region $D$ with centroid $T$.]
$$x_T=\frac{\iint_D x\,dx\,dy}{\iint_D dx\,dy},\quad y_T=\frac{\iint_D y\,dx\,dy}{\iint_D dx\,dy}\quad(\text{imenovalec}=pl_D),\qquad T(x_T,y_T)$$

**Naloga:** Izračunajte ploščine likov, omejenih z danimi krivuljami

**a)** $(x^2+y^2)^2=2(x^2-y^2),\quad x^2+y^2=2x$

Kako bi videli, kaj so naše mejne krivulje? $\boxed{pl=\iint_D dx\,dy}$ Kaj je naš $D$?

$(x^2+y^2)^2=2(x^2-y^2)$: pomagamo si s polarnimi koordinatami:

$$x=r\cos\varphi,\quad y=r\sin\varphi$$
$$(r^2)^2=2(r^2\cos^2\varphi-r^2\sin^2\varphi)\quad /:r^2$$
$$r^2=2\cos(2\varphi)$$
$$\boxed{r=\sqrt{2\cos(2\varphi)}}\quad\text{polarno podana krivulja}$$

Kje je sploh $\sqrt{\phantom{x}}$ def.? $2\cos(2\varphi)\ge0$ /:2, $\cos(2\varphi)\ge0$

[Figure: graph of $\cos\varphi$, positive on $[-\frac\pi2,\frac\pi2]$ and $[\frac{3\pi}2,\frac{5\pi}2]$.]

$\cos(2\varphi)\ge0$:
$$-\frac\pi2\le2\varphi\le\frac\pi2,\qquad \frac{3\pi}2\le2\varphi\le\frac{5\pi}2$$
$$\Rightarrow\ -\frac\pi4\le\varphi\le\frac\pi4\ \text{ ali }\ \frac{3\pi}4\le\varphi\le\frac{5\pi}4$$

## p12

[Figure: lemniscate with two loops along the $x$-axis, reaching $\sqrt2$ on the right; dashed asymptote rays $\frac\pi4$, $\frac{3\pi}4$, $\frac{5\pi}4$, $-\frac\pi4$.]

[Figure: graph of $\cos2\varphi$ with marks $-\frac\pi4$, $\frac\pi4$, $\frac{3\pi}4$, $\frac{5\pi}4$.]

$r=\sqrt{2\cos(2\varphi)}$, $r(0)=\sqrt2$; gledamo obnašanje (narašč./padanje)

lemniskata

$x^2+y^2=2x$: prem. krožnica

$$x^2-2x+y^2=0$$
$$(x-1)^2-1^2+y^2=0 \Rightarrow (x-1)^2+y^2=1,\quad S(1,0),\ R=1$$

[Figure: circle through $(0,0)$ and $(2,0)$, centre $(1,0)$.]

Polarna oblika: $r^2=2r\cos\varphi$ /:r $\Rightarrow \boxed{r=2\cos\varphi}$ naša krožnica v pol. obl.

[Figure: circle and lemniscate together; $D$ is the part of the circle outside the right loop of the lemniscate. In the upper half the ray $\frac\pi4$ splits $D$: below it $r$ runs from lemniscate to circle, above it from the origin to the circle.]

$$pl_D=?\quad=\iint_D 1\,dx\,dy$$

razmislimo v polarnih koordinatah!

**plošč. v pol. koord.:**

[Figure: region $D$ between rays $\varphi_1$ and $\varphi_2$, near boundary $r_1(\varphi)$, far boundary $r_2(\varphi)$.]

$$pl_D=\int_{\varphi_1}^{\varphi_2} d\varphi \int_{r_1(\varphi)}^{r_2(\varphi)} \underbrace{r}_{J}\,dr$$

Opazka: gledamo zg. polovico, ker je spodnja simetrična in bomo zato integral množili z 2.

Ker se spodnja meja za $r$ pri $\frac\pi4$ spremeni, moramo razdeliti na dva dela:

$$pl_D=2\left[\int_0^{\frac\pi4} d\varphi \int_{\sqrt{2\cos(2\varphi)}}^{2\cos\varphi} r\,dr + \int_{\frac\pi4}^{\frac\pi2} d\varphi \int_0^{2\cos\varphi} r\,dr\right]$$

(meje: prvi integral od lemn. do krož., drugi od izh. do krož.)

$$=\ldots\text{(D.N.)}=\underline{\underline{\pi-1}}$$

## p13

$\displaystyle\int\cos^2\varphi\,d\varphi=\int\frac{1+\cos2\varphi}{2}\,d\varphi=\ldots$ ali mat. prir.

**Opomba:** Lahko bi tudi [figure: disc minus lemniscate loop]

$$\pi-2\int_0^{\frac\pi4} d\varphi \int_0^{\sqrt{2\cos(2\varphi)}} \underbrace{r}_{J}\,dr$$

**b) Domača naloga**

$$x^2+y^2=2x,\quad x^2+y^2=4x,\quad y=x,\quad y=0$$

[Figure: two circles tangent at the origin and the line $y=x$; the region between the circles, above the $x$-axis and below the line, is hatched.]

R: $\underline{\underline{\frac{3\pi}4+\frac32}}$

**Domača naloga:** Izračunajte ploščino območja, določenega z

$$6\sqrt{\sqrt2\sin(2\varphi)}\le r\le6\sqrt2\sin(2\varphi)$$

Območje najprej skicirajte

Rešitev:

[Figure: loops of both curves in the 1st and 3rd quadrant; the hatched area lies between the inner curve $6\sqrt{\sqrt2\sin2\varphi}$ and the outer curve $6\sqrt2\sin2\varphi$, in the 1st quadrant between rays $\frac\pi8$ and $\frac{3\pi}8$.]

$$pl=2\cdot\int_{\frac\pi8}^{\frac{3\pi}8} d\varphi \int_{6\sqrt{\sqrt2\sin2\varphi}}^{6\sqrt2\sin2\varphi} r\,dr = 9\pi-18$$

**Naloga:** Poiščite prostornino in površino telesa, omejenega z $x^2+y^2=a^2$ in $y^2+z^2=a^2$.

- $x^2+y^2=a^2$: valj, navpičnega os je $z$-os
- $y^2+z^2=a^2$: valj, ležeči, os je $x$-os

## p14

[Figure: first-octant part of the body, with intercepts $a$ on the $x$, $y$ and $z$ axes; orange top surface from the cylinder $y^2+z^2=a^2$, green side from $x^2+y^2=a^2$. Projection to xy: quarter disc $D$ of radius $a$.]

$$V=\iint_D f(x,y)\,dx\,dy$$

proj. na $xy$: $D$; "zgoraj": $z=+\sqrt{a^2-y^2}$

RAZMISLI, KAJ JE PAMETEN VRSTNI RED

$$V_1=\iint_D \sqrt{a^2-y^2}\,dx\,dy=\int_0^a dy \int_0^{\sqrt{a^2-y^2}} \sqrt{a^2-y^2}\,dx$$

(meja: $x^2+y^2=a^2$, $x=+\sqrt{a^2-y^2}$ desni del)

$$=\int_0^a \sqrt{a^2-y^2}\;x\Big|_0^{\sqrt{a^2-y^2}}\,dy$$
$$=\int_0^a (a^2-y^2)\,dy=\left(a^2y-\frac{y^3}{3}\right)\Big|_0^a=a^3-\frac{a^3}{3}$$
$$=\underline{\frac{2a^3}{3}}\quad\text{(prostornina v 1. oktantu)}$$

$$V=8\cdot V_1=8\cdot\frac{2a^3}{3}=\underline{\underline{\frac{16a^3}{3}}}$$

$$P=\iint_D \sqrt{1+z_x^2+z_y^2}\,dx\,dy$$

$$z=\sqrt{a^2-y^2}\Rightarrow z_x=0,\quad z_y=\frac12\,\frac{-2y}{\sqrt{a^2-y^2}}$$

$$1+z_x^2+z_y^2=1+\frac{y^2}{a^2-y^2}=\frac{a^2}{a^2-y^2}$$

$$P_1=\iint_D \frac{a}{\sqrt{a^2-y^2}}\,dx\,dy=\int_0^a dy \int_0^{\sqrt{a^2-y^2}} \frac{a}{\sqrt{a^2-y^2}}\,dx$$

PAZI VRSTNI RED!

$$=\int_0^a \frac{a}{\sqrt{a^2-y^2}}\cdot x\Big|_0^{\sqrt{a^2-y^2}}\,dy=\int_0^a a\,dy=ay\Big|_0^a=\underline{a^2}$$

$$P=8\cdot2\cdot P_1=16P_1=\underline{\underline{16a^2}}$$

- 8: 8 oktantov
- $P_1$: samo oranžni del
- 2: dodamo še zeleni del, da je skupaj vse v 1. oktantu

## p15

**Domača naloga:** Izračunajte prostornino telesa, omejenega z:

**a)** $z=x^2+y^2,\quad z=x+y$

[Figure: paraboloid cut by a slanted plane, with its projection $D$ on the xy-plane; $D$ is a disc through the origin.]

- Za projekcijo presečišča na $xy$ enačimo $z$-je! $D$: proj. na $xy$: $x^2+y^2=x+y$
- "zgoraj": $z=x+y$
- "spodaj": $x^2+y^2$ ← spodaj???
- polarne koord.

$$\iint_D (x+y)\,dx\,dy-\iint_D (x^2+y^2)\,dx\,dy=\iint_D \big((x+y)-(x^2+y^2)\big)\,dx\,dy\qquad(\text{zg.}-\text{sp.})$$

R: $\underline{\underline{\frac\pi8}}$

**b)** $y=\sqrt x,\quad y=2\sqrt x,\quad x+z=6,\quad z\ge0$

[Figure: $D$ in the xy-plane between $y=\sqrt x$ and $y=2\sqrt x$ for $0\le x\le6$; beside it a 3D sketch with the plane $x+z=6$.]

"zgoraj": $z=6-x$

R: $\underline{\underline{\frac{48\sqrt6}{5}}}$

**Domača naloga:** Izračunajte površino dela stožca $z=\sqrt{x^2+y^2}$, ki ga odreže ravnina $z=\sqrt2\left(\frac x2+1\right)$

[Figure: cone cut by a slanted plane, with the projection $D$ (an ellipse) on the xy-plane.]

- Za projekcijo presečišča enačimo $z$-je. $D$: proj. na $xy$: $\sqrt{x^2+y^2}=\sqrt2\left(\frac x2+1\right)\ /^2$ ... elipsa
- "zgoraj": $z=\sqrt{x^2+y^2}$
- spomnimo se $\iint_D dx\,dy=pl_D$ in $p_{elipse}=\pi ab$

R: $\underline{\underline{8\pi}}$

**Naloga:** Poiščite težišče homogene plošče med $y^2=2x$ in $y=x$. (D.N.)

[Figure: line $y=x$ and parabola $y^2=2x$ meeting at $(0,0)$ and $(2,2)$; the region between them is hatched.]

$$x_T=\frac{\iint_D x\,dx\,dy}{\iint_D dx\,dy},\quad y_T=\frac{\iint_D y\,dx\,dy}{\iint_D dx\,dy}$$

Presečišče: $2x=x^2\Rightarrow x(x-2)=0\Rightarrow x_1=0,\ x_2=2$; $y_1=0,\ y_2=2$

$$\iint_D dx\,dy=\int_0^2 dy \int_{\frac{y^2}2}^y dx=\int_0^2 x\Big|_{\frac{y^2}2}^y dy=\int_0^2\left(y-\frac{y^2}2\right)dy$$
$$=\left(\frac{y^2}2-\frac{y^3}6\right)\Big|_0^2=2-\frac43=\frac23$$

$$\iint_D x\,dx\,dy=\int_0^2 dy \int_{\frac{y^2}2}^y x\,dx=\ldots=\frac8{15}\ \Rightarrow\ x_T=\frac{\frac8{15}}{\frac23}=\frac45$$

## p16

$$\iint_D y\,dx\,dy=\int_0^2 dy \int_{\frac{y^2}2}^y y\,dx=\ldots=\frac23\ \Rightarrow\ y_T=\frac{\frac23}{\frac23}=1$$

$$\boxed{T\left(\tfrac45,1\right)}$$

**Domača naloga:** Izračunajte povprečno vrednost funkcije

$$f(x,y)=x^2y$$

nad trikotnikom, ki ga določajo točke $A(0,0)$, $B(5,0)$ in $C(5,5)$.

Reš:
$$\bar f=\frac{\iint_D f\,dx\,dy}{pl_D}=\ldots=\frac{\frac{625}2}{\frac{25}2}=25$$
