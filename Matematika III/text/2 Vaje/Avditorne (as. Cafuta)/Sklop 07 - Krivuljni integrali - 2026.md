<!-- transcribed from the scan -->

## p1

Krivuljni integrali (1. in 2. vrste)

# KRIVULJNI INTEGRALI

### Krivuljni integrali 1. vrste

$$\int_C f(x,y,z)\,ds \overset{\star}{=}$$

($f(x,y,z)$: skalarno polje!)

1. Parametriziramo $C$: $\vec r(t) = (x(t), y(t), z(t))$, $t_A \le t \le t_B$ ($\leftarrow$ $t_A \le t_B$!)
2. $ds = \underbrace{\sqrt{\dot x^2 + \dot y^2 + \dot z^2}}_{|\dot{\vec r}(t)|}\,dt$

$$\overset{\star}{=} \int_{t_A}^{t_B} f(x(t), y(t), z(t))\sqrt{\dot x(t)^2 + \dot y(t)^2 + \dot z(t)^2}\,dt$$

**Interpretacija:**

- Če $\rho$ dolžinska gostota "neke" količine na $C$, je $\int_C \rho\,ds$ celotna količina "tega"; $m = \int_C \rho\,ds$
- Če $\rho = 1$: $\int_C ds = $ dolžina $C$

**Naloga:** Izračunajte krivuljni integral:

**a)** $\int_C y^2\,ds$, $C: y = \sqrt{a^2 - x^2},\ z = 0$

Kvadriramo ($|^2$): $y^2 = a^2 - x^2 \rightsquigarrow x^2 + y^2 = a^2,\ y \ge 0$, zg. polovica krožnice

[Figure: upper half of a circle centred at the origin, radius $a$ marked on the x axis.]

$$x = a\cos t,\quad y = a\sin t,\quad z = 0,\quad 0 \le t \le \pi$$
$$\dot x = -a\sin t,\quad \dot y = a\cos t,\quad \dot z = 0$$
$$\dot x^2 + \dot y^2 + \dot z^2 = a^2\sin^2 t + a^2\cos^2 t + 0 = a^2$$
$$\int_C f\,ds = \int_0^\pi \underbrace{a^2\sin^2 t}_{f = y^2}\ \underbrace{\sqrt{a^2}\,dt}_{ds} = a^3\int_0^\pi \sin^2 t\,dt$$

## p2

$$= a^3\int_0^\pi \frac{1-\cos 2t}{2}\,dt = a^3\left(\frac12 t - \frac12\frac{\sin 2t}{2}\right)\Big|_0^\pi = \boxed{a^3\cdot\frac{\pi}{2}}$$

Pomožni račun (v okvirju):

- $\sin^2 t + \cos^2 t = 1$
- $\cos^2 t - \sin^2 t = \cos 2t$
- $+$: $\cos^2 t = \frac{1+\cos 2t}{2}$
- $-$: $\sin^2 t = \frac{1-\cos 2t}{2}$

**b) Domača naloga**

$$\int_C \left(\sqrt[3]{x^4} + \sqrt[3]{y^4}\right)ds,\quad C: \text{astroida } \sqrt[3]{x^2} + \sqrt[3]{y^2} = \sqrt[3]{a^2} \text{ v } xy \text{ ravnini}$$

Pomoč: $x = a\cos^3 t$, $y = a\sin^3 t$, $z = 0$, $0 \le t \le 2\pi$

$$ds = 3a\,|\cos t\sin t|\,dt \qquad (\sqrt{\cos^2 t\sin^2 t})$$

[Figure: graphs of $\cos t$ and $\sin t$ on $[0, 2\pi]$ with marks $\frac{\pi}{2}, \pi, \frac{3\pi}{2}, 2\pi$; the sign of $\cos t\sin t$ on the four intervals is $+, -, +, -$.]

Razdeliti bo treba na 4 dele!

Opomba: lahko bi tudi opazili simetričnost krivulje IN $f$.

Reš: $4a^{\frac73}$

## p3

**Naloga:** Izračunajte maso kardioide $r = 2(1+\cos\varphi)$, ki leži v $xy$ ravnini, če je gostota na enoto dolžine enaka $\rho = \frac14\sqrt r$.

$$m = \int_C \rho\,ds$$

V okvirju: Kako parametriziramo polarno podane krivulje? $r = r(\varphi)$

$$x = r\cos\varphi = r(\varphi)\cos\varphi,\qquad y = r\sin\varphi = r(\varphi)\sin\varphi$$

Rešitev:

$$x = 2(1+\cos\varphi)\cos\varphi = 2(\cos\varphi + \cos^2\varphi)$$
$$y = 2(1+\cos\varphi)\sin\varphi = 2(\sin\varphi + \sin\varphi\cos\varphi)$$
$$z = 0$$

$\dot x =$, $\dot y =$, $\dot z =$ : D.N.

$$\dot x^2 + \dot y^2 + \dot z^2 = \text{D.N.} = 4\left[1 + 1 + 2(\sin\varphi\sin 2\varphi + \cos\varphi\cos 2\varphi)\right] = 8(1+\cos\varphi)$$

(uporabimo $\cos(\alpha-\beta)$: $\cos(2\varphi - \varphi) = \cos\varphi$)

[Figure: small faint sketch of a closed curve around the origin of a coordinate cross, no labels.]

$$m = \int_0^{2\pi} \underbrace{\tfrac14\sqrt{2(1+\cos\varphi)}}_{\rho = \frac14\sqrt r}\cdot\underbrace{\sqrt{8(1+\cos\varphi)}\,d\varphi}_{ds}$$
$$= \int_0^{2\pi}\sqrt{(1+\cos\varphi)^2}\,d\varphi = \int_0^{2\pi}|1+\cos\varphi|\,d\varphi$$

($\sqrt{(1+\cos\varphi)^2} = |1+\cos\varphi|$; ker $\cos\varphi \ge -1$, je $1+\cos\varphi \ge 0$)

$$= \int_0^{2\pi}(1+\cos\varphi)\,d\varphi = (\varphi + \sin\varphi)\Big|_0^{2\pi} = \boxed{2\pi}$$

## p4

**Domače naloge:** Izračunajte krivuljne integrale 1. vrste.

- $\int_C y\,ds$, $C$: lok parabole $y^2 = 2x$, $z = 3$ med $A(0,0,3)$ in $B(4,\sqrt8,3)$

  R: $\frac{26}{3}$

- $\int_C (2z - \sqrt{x^2+y^2})\,ds$, $C: x = t\cos t,\ y = t\sin t,\ z = t$, $0 \le t \le 2\pi$

  R: $\frac13\left(\sqrt{(2+4\pi^2)^3} - \sqrt8\right)$

## p5

### Krivuljni integrali 2. vrste

$$\int_C \vec V\cdot d\vec r = \int_C P\,dx + Q\,dy + R\,dz \overset{\star}{=}$$

($\leftarrow$ oboje zapisa kriv. int. 2. vrste; $\vec V$ je vektorsko polje; $\vec V = (P,Q,R)$, $d\vec r = (dx, dy, dz)$)

1. Parametriziramo $C$: $\vec r(t) = (x(t), y(t), z(t))$, $t: t_A \dots t_B$ ($\leftarrow$ pazi na usmerjenost $C$!)
2. $d\vec r = \dot{\vec r}\,dt = (\dot x\,dt, \dot y\,dt, \dot z\,dt)$

$$\overset{\star}{=} \int_{t_A}^{t_B}(P\cdot\dot x + Q\,\dot y + R\cdot\dot z)\,dt \qquad \left(\int_{t_A}^{t_B}\vec V\cdot\dot{\vec r}\,dt\right)$$

(seveda v $P, Q, R$ vstavimo $\vec r(t)$)

**Interpretacija:** $A = \int_C \vec F\cdot d\vec r$

**Naloga:** Izračunajte krivuljni integral:

**a)** $\int_{\mathcal C}(y^2 - z^2)\,dx + (z^2 - x^2)\,dy + (x^2 - y^2)\,dz$

$\mathcal C$: trikotnik $A(1,0,0) \to B(0,1,0) \to C(0,0,1)$ (in nazaj v $A$)

[Figure: triangle with vertices A on the x axis, B on the y axis, C on the z axis; directed sides $\mathcal C_1$: A to B, $\mathcal C_2$: B to C, $\mathcal C_3$: C to A.]

$\mathcal C_1$: daljica $\vec r(t) = \vec r_A + t(\vec r_B - \vec r_A)$, $0 \le t \le 1$ ($\vec r_A$ zač., $\vec r_B$ kon.)

- $x = 1 + t(0-1) = 1-t$ ... $\dot x = -1$
- $y = 0 + t(1-0) = t$ ... $\dot y = 1$
- $z = 0 + t(0-0) = 0$ ... $\dot z = 0$

## p6

$\mathcal C_2$: $\vec r(t) = \vec r_B + t(\vec r_C - \vec r_B)$, $t: 0\dots1$

- $x = 0 + t(0-0) = 0$ ... $\dot x = 0$
- $y = 1 + t(0-1) = 1-t$ ... $\dot y = -1$
- $z = 0 + t(1-0) = t$ ... $\dot z = 1$

$\mathcal C_3$: $\vec r(t) = \vec r_C + t(\vec r_A - \vec r_C)$, $t: 0\dots1$

- $x = 0 + t(1-0) = t$ ... $\dot x = 1$
- $y = 0$ ... $\dot y = 0$
- $z = 1 + t(0-1) = 1-t$ ... $\dot z = -1$

$$\int_{\mathcal C}\vec V\cdot d\vec r = \int_{\mathcal C_1}\vec V\cdot d\vec r + \int_{\mathcal C_2}\vec V\cdot d\vec r + \int_{\mathcal C_3}\vec V\cdot d\vec r$$
$$= \int_0^1\left((t^2-0)(-1) + (0-(1-t)^2)\cdot1 + ((1-t)^2 - t^2)\cdot0\right)dt$$
$$+ \int_0^1\left((\ -\ )\cdot0 + (t^2-0)(-1) + (0-(1-t)^2)\cdot1\right)dt$$
$$+ \int_0^1\left((0-(1-t)^2)\cdot1 + (\ -\ )\cdot0 + (t^2-0)\cdot(-1)\right)dt$$
$$= 3\int_0^1\left(-t^2 - (1-2t+t^2)\right)dt = 3\int_0^1(-2t^2 + 2t - 1)\,dt$$
$$= 3\left(-\frac{2t^3}{3} + 2\frac{t^2}{2} - t\right)\Big|_0^1 = -2 + 3 - 3 = \boxed{-2}$$

**b)** $\int_C r^2\,\vec r\cdot d\vec r$, $C: \vec r(t) = (\cos t, \sin t, \frac t\pi)$, $0 \le t \le 2\pi$

$$\dot{\vec r}(t) = \left(-\sin t, \cos t, \tfrac1\pi\right)$$
$$\int_C\vec V\cdot d\vec r = \int\vec V\cdot\dot{\vec r}\,dt$$
$$\vec V = r^2\,\vec r = \left(\cos^2 t + \sin^2 t + \frac{t^2}{\pi^2}\right)\cdot\left(\cos t, \sin t, \frac t\pi\right)$$

## p7

$$\int_0^{2\pi}\left(1 + \frac{t^2}{\pi^2}\right)\left(\cos t, \sin t, \frac t\pi\right)\cdot\left(-\sin t, \cos t, \frac1\pi\right)dt$$
$$= \int_0^{2\pi}\left(1 + \frac{t^2}{\pi^2}\right)\left(-\sin t\cos t + \sin t\cos t + \frac{t}{\pi^2}\right)dt$$
$$= \int_0^{2\pi}\left(\frac{t}{\pi^2} + \frac{t^3}{\pi^4}\right)dt = \left(\frac{t^2}{2\pi^2} + \frac{t^4}{4\pi^4}\right)\Big|_0^{2\pi} = 2 + 4 = \boxed{6}$$

**c)** (D.N.) $\int_C (x+y)\,dx + (x-y)\,dy$

$C: \frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, v nasprotni smeri urinega kazalca.

To je elipsa. Kako jo parametriziramo? $x = a\cdot\cos t$, $y = b\cdot\sin t$; $t: 0\dots2\pi$

R: $0$.

**Domače naloge:**

- Izračunajte $\int_C y\,dx + z\,dy + x\,dz$, kjer je $C$ en navoj vijačnice $\vec r(t) = (a\cos t, a\sin t, bt)$ v smeri naraščajočega parametra.

  R: $-\pi a^2$

- Izračunajte $\int_C\vec V\cdot d\vec r$, kjer $\vec V = (y^2 - z^2, 2yz, -x^2)$ in $C: x = t,\ y = t^2,\ z = t^3$, $t: 0\dots1$

  R: $\frac{1}{35}$

## p8

### Greenova formula

$$\int_C P(x,y)\,dx + Q(x,y)\,dy = \iint_D\left(Q_x(x,y) - P_y(x,y)\right)dx\,dy$$

$C$ pozitivno orientirana zaključena krivulja v ravnini, ki je rob območja $D$.

**Naloga:** Naj bo

$$I_1 = \int_{C_1}(x+y)^2\,dx - (x-y)^2\,dy,\quad I_2 = \int_{C_2}(x+y)^2\,dx - (x-y)^2\,dy$$

kjer je $C_1$ daljica od $A(0,0)$ do $B(1,1)$ in $C_2$ del parabole $y = x^2$ od $A$ do $B$. Izračunajte $I_1 - I_2$ z uporabo Greenove formule. (D.N. pa po def. krivuljnega integrala.)

[Figure: $C_1$ is the straight segment from A(0,0) to B(1,1), $C_2$ the parabola arc below it, both directed from A to B.]

$$I_1 - I_2 = \int_{C_1}P\,dx + Q\,dy - \int_{C_2}P\,dx + Q\,dy = \int_{C_1}P\,dx + Q\,dy + \int_{C_2^-}P\,dx + Q\,dy$$

[Figure: closed loop, up along $C_1$ and back down along $C_2^-$ (clockwise).]

Dobili smo zaključeno krivuljo $\Rightarrow$ lahko uporabimo Greenovo formulo

$$I_1 - I_2 \overset{\text{Green}}{=} -\iint_D(Q_x - P_y)\,dx\,dy \overset{\star}{=}$$

PAZI! $C$ je negativno orientirana, zato vzamemo $-$

$P = (x+y)^2$ (pred $dx$), $Q = -(x-y)^2$ (pred $dy$)

$$Q_x - P_y = -2(x-y)\cdot1 - 2(x+y)\cdot1 = -4x$$

[Figure: region $D$ shaded between the line and the parabola, for x from 0 to 1, y from 0 to 1.]

## p9

$$\overset{\star}{=} -\iint_D -4x\,dx\,dy = 4\int_0^1 dx\int_{x^2}^{x}x\,dy$$
$$= 4\int_0^1 xy\Big|_{x^2}^{x}\,dx = 4\int_0^1(x^2 - x^3)\,dx$$
$$= 4\left(\frac{x^3}{3} - \frac{x^4}{4}\right)\Big|_0^1 = 4\left(\frac13 - \frac14\right) = 4\cdot\frac1{12} = \boxed{\frac13}$$

**Domača naloga:** S pomočjo Greenove formule izračunajte

**a)** $\int_C(1-x^2)y\,dx + x(1+y^2)\,dy$

$C: x^2 + y^2 = R^2$, orientirana v pozitivni smeri

R: $\frac{\pi R^4}{2}$

**b)** $\int_C(x+y)\,dx - 2x\,dy$

$C$: stranice trikotnika $x = 0,\ y = 0,\ x + y = a$ $(a > 0)$, orientirana v negativni smeri.

R: $\frac32a^2$

Opomba: Za vajo oba primera izračunajte tudi po definiciji krivuljnega integrala.
