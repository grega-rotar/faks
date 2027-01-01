<!-- transcribed from the scan -->

## p1

Ploskovni integrali (1. in 2. vrste)

# PLOSKOVNI INTEGRALI

### Ploskovni integrali 1. vrste

$$\iint_S f(x,y,z)\,dS \overset{\star}{=}$$

($f(x,y,z)$: skalarno polje)

1. Parametriziramo $S$: $\vec r(u,v) = (x(u,v), y(u,v), z(u,v))$
2. $dS = \sqrt{EG - F^2}\,du\,dv$, kjer: $E = \vec r_u\cdot\vec r_u$, $F = \vec r_u\cdot\vec r_v$, $G = \vec r_v\cdot\vec r_v$

$$\overset{\star}{=} \iint_D f(x(u,v), y(u,v), z(u,v))\sqrt{EG - F^2}\,du\,dv$$

**Interpretacija:**

- $\iint_S dS = $ površina $S$
- Če je $\rho$ površinska gostota "neke" količine, je $\iint_S\rho\,dS$ celotna količina "tega" na $S$: $m = \iint_S\rho\,dS$
- Vztrajnostni moment okrog osi $z$: $J = \iint_S\rho\,(x^2+y^2)\,dS$ ($\rho$: površinska gostota)

**Naloga:** Izračunajte ploskovni integral:

**a)** $\iint_S xy\,dS$, $S: z = xy$, $0 \le x \le 1$, $0 \le y \le 1$

$$x = u,\quad y = v,\quad z = xy = u\cdot v,\quad 0 \le u \le 1,\ 0 \le v \le 1$$
$$\vec r = (x,y,z) = (u, v, uv)$$
$$\vec r_u = (1, 0, v),\quad \vec r_v = (0, 1, u)$$

## p2

$$E = \vec r_u\cdot\vec r_u = 1 + 0 + v^2 = 1 + v^2$$
$$F = \vec r_u\cdot\vec r_v = 0 + 0 + uv = uv$$
$$G = \vec r_v\cdot\vec r_v = 0 + 1 + u^2 = 1 + u^2$$
$$EG - F^2 = (1+v^2)(1+u^2) - (uv)^2 = 1 + u^2 + v^2 + u^2v^2 - u^2v^2 = 1 + u^2 + v^2$$

[Figure: integration region $D$ in the $uv$ plane, the unit square $0 \le u \le 1$, $0 \le v \le 1$.]

$$\iint_D\underbrace{uv}_{f = xy}\ \underbrace{\sqrt{1+u^2+v^2}\,du\,dv}_{dS} = \int_0^1du\int_0^1uv\sqrt{1+u^2+v^2}\,dv$$

Nova spremenljivka: $1 + u^2 + v^2 = w$, $2v\,dv = dw$, $v\,dv = \frac{dw}{2}$

$$= \int_0^1du\int_{1+u^2}^{2+u^2}u\sqrt w\,\frac{dw}{2} = \int_0^1\frac u2\,\frac{w^{3/2}}{\frac32}\Big|_{1+u^2}^{2+u^2}du$$
$$= \int_0^1\left[\frac u3(2+u^2)^{3/2} - \frac u3(1+u^2)^{3/2}\right]du$$

($2 + u^2 = t$, $2u\,du = dt$; $\quad 1 + u^2 = k$, $2u\,du = dk$)

$$= \int_2^3\frac13t^{3/2}\,\frac{dt}{2} - \int_1^2\frac13k^{3/2}\,\frac{dk}{2}$$
$$= \frac{1}{2\cdot3}\cdot\frac{t^{5/2}}{\frac52}\Big|_2^3 - \frac{1}{2\cdot3}\cdot\frac{k^{5/2}}{\frac52}\Big|_1^2$$
$$= \frac1{15}\left(3^{5/2} - 2^{5/2}\right) - \frac1{15}\left(2^{5/2} - 1^{5/2}\right)$$
$$= \frac1{15}\left(3^{5/2} - 2\cdot2^{5/2} + 1\right)$$
$$= \boxed{\frac1{15}\left(9\sqrt3 - 8\sqrt2 + 1\right)}$$

## p3

**b) Domača naloga** $\iint_S\frac{1}{(1+z)^2}\,dS$, $S: x^2 + y^2 + z^2 = 1$, $z \ge 0$ (zg. polovica sfere)

$S$ parametriziramo s sferičnimi koord.

$$\vec r(\varphi,\vartheta) = (\cos\varphi\sin\vartheta, \sin\varphi\sin\vartheta, \cos\vartheta),\quad 0 \le \varphi < 2\pi,\ 0 \le \vartheta \le \frac\pi2$$

R: $\pi$

**c) Domača naloga** $\iint_S(x^2+y^2+z^2)\,dS$, $S: x^2 + y^2 = R^2$, $R > 0$, $0 \le z \le H$

$S$ je plašč valja

$$\vec r(\varphi,z) = (R\cos\varphi, R\sin\varphi, z),\quad 0 \le \varphi < 2\pi,\ 0 \le z \le H$$

R: $\frac{2\pi}{3}RH(3R^2 + H^2)$

**Domača naloga:** Izračunajte ploskovni integral

$$\iint_S(x^2+y^2)\,dS,$$

kjer je $S$ površina telesa $\sqrt{x^2+y^2} \le z \le 1$

Pozor: $S$ površina celotnega telesa, torej $S_1 + S_2$

[Figure: closed cone with the tip down = top disk $S_1$ + lateral cone surface $S_2$ (the lateral surface is labelled $S_1$ in the sketch, but $S_2$ in the integral below).]

$$\iint_{S_1}f\,dS = \frac\pi2,\qquad \iint_{S_2}f\,dS = \frac{\sqrt2}{2}\pi$$

ODG: $\frac\pi2(1+\sqrt2)$

## p4

**Naloga:** Polsfera $x^2 + y^2 + z^2 = a^2$, $z \ge 0$ je homogena (tj. površinska gostota je konstantna). Izračunajte njen vztrajnostni moment okrog osi $z$

Korak 1: parametriziramo $S$:

$$\vec r(\varphi,\vartheta) = (a\cos\varphi\sin\vartheta, a\sin\varphi\sin\vartheta, a\cos\vartheta),\quad 0 \le \varphi \le 2\pi,\ 0 \le \vartheta \le \frac\pi2$$

[Figure: axes x, y, z; $\vartheta$ measured from the z axis, $\varphi$ measured from the x axis in the xy plane.]

Korak 2: $dS = \sqrt{EG - F^2}\,d\varphi\,d\vartheta$

$$\vec r_\varphi = (-a\sin\varphi\sin\vartheta, a\cos\varphi\sin\vartheta, 0)$$
$$\vec r_\vartheta = (a\cos\varphi\cos\vartheta, a\sin\varphi\cos\vartheta, -a\sin\vartheta)$$
$$E = \vec r_\varphi\cdot\vec r_\varphi = a^2\sin^2\varphi\sin^2\vartheta + a^2\cos^2\varphi\sin^2\vartheta + 0 = a^2\sin^2\vartheta(\sin^2\varphi + \cos^2\varphi) = a^2\sin^2\vartheta$$
$$F = \vec r_\varphi\cdot\vec r_\vartheta = -a^2\sin\varphi\cos\varphi\sin\vartheta\cos\vartheta + a^2\sin\varphi\cos\varphi\sin\vartheta\cos\vartheta + 0 = 0$$
$$G = \vec r_\vartheta\cdot\vec r_\vartheta = a^2\cos^2\varphi\cos^2\vartheta + a^2\sin^2\varphi\cos^2\vartheta + a^2\sin^2\vartheta = a^2\cos^2\vartheta\cdot1 + a^2\sin^2\vartheta = a^2\cdot1$$
$$EG - F^2 = a^4\sin^2\vartheta$$

Vztr. moment:

$$\iint_S\rho(x^2+y^2)\,dS = \rho\cdot\int_0^{2\pi}d\varphi\int_0^{\frac\pi2}(a^2\cos^2\varphi\sin^2\vartheta + a^2\sin^2\varphi\sin^2\vartheta)\sqrt{a^4\sin^2\vartheta}\,d\vartheta$$

($\rho$: v tekstu naloge je to konst.)

$$= \rho\int_0^{2\pi}d\varphi\int_0^{\frac\pi2}a^2\sin^2\vartheta\cdot1\cdot a^2|\sin\vartheta|\,d\vartheta$$

(za $\vartheta\in[0,\frac\pi2]$ je $\sin\vartheta \ge 0$)

## p5

$$= \rho\int_0^{2\pi}d\varphi\int_0^{\frac\pi2}a^4\sin^3\vartheta\,d\vartheta = \text{D.N. (priročnik)}\dots = \boxed{\frac{4\pi a^4\cdot\rho}{3}}$$

**Domača naloga:** Izračunajte maso ploskve $\vec r(u,v) = (u, v, u+v)$, kjer $0 < u < 1$, $0 < v < u$, če je površinska gostota enaka $\rho = z - y$.

$$m = \iint_S\rho\,dS$$

R: $\frac{\sqrt3}{3}$

**Domača naloga:** Izračunajte količino električnega naboja na ploskvi $z = \sqrt{x^2+y^2}$, kjer $0 \le z \le 2$, če je površinska gostota naboja enaka $\rho = (x+y)^2$.

$$Q = \iint_S\rho\,dS$$

R: $8\pi\sqrt2$

## p6

### Ploskovni integrali 2. vrste

$$\iint_S\vec V\cdot d\vec S = \iint_S P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy \qquad\leftarrow\text{pl. int. 2. vrste}$$

($\vec V = (P,Q,R)$, $d\vec S = (dy\,dz, dz\,dx, dx\,dy)$)

$$= \iint_S\vec V\cdot\vec\nu\,dS \qquad\leftarrow\text{lahko prevedemo na plosk. int. 1. vrste}$$

($\vec\nu$: normirana normala)

$$\vec\nu = \frac{\vec r_u\times\vec r_v}{|\vec r_u\times\vec r_v|}:\qquad = \iint_D\vec V\cdot\frac{\vec r_u\times\vec r_v}{|\vec r_u\times\vec r_v|}\sqrt{EG - F^2}\,du\,dv$$

($|\vec r_u\times\vec r_v|$ in $\sqrt{EG-F^2}$ se krajšata: to je oboje $|\vec n|$)

$$= \iint_D(\vec V, \vec r_u, \vec r_v)\,du\,dv$$

- mešani produkt $\vec V\cdot(\vec r_u\times\vec r_v)$
- !!! pazi vrstni red: $\vec r_u\times\vec r_v$ ali $\vec r_v\times\vec r_u$? Pišemo v takem vrstnem redu, da nam vektorski produkt kaže v smeri normale ploskve

[Figure 1: surface with normal $\vec n$ and tangent vectors $\vec r_u$, $\vec r_v$, where $\vec n = \vec r_u\times\vec r_v$, so use $\iint_D(\vec V,\vec r_u,\vec r_v)\,du\,dv$.]

[Figure 2: the same with $\vec r_u$ and $\vec r_v$ swapped, where $\vec n = \vec r_v\times\vec r_u$, so use $\iint_D(\vec V,\vec r_v,\vec r_u)\,du\,dv$.]

**Interpretacija:** $\iint_S\vec V\,d\vec S$ nam pove pretok vektorskega polja $\vec V$ skozi ploskev $S$ v smeri normale $\vec\nu$

## p7

**Naloga:** Izračunajte ploskovni integral.

$$\iint_S z\,dx\,dy + x\,dy\,dz + y\,dz\,dx$$

$S$: zunanja stran sfere $x^2 + y^2 + z^2 = a^2$

Korak 1: param. $S$: sferične koordinate

$$\vec r(\varphi,\vartheta) = (a\cos\varphi\sin\vartheta, a\sin\varphi\sin\vartheta, a\cos\vartheta),\quad 0 \le \varphi \le 2\pi,\ 0 \le \vartheta \le \pi$$
$$\vec r_\varphi = (-a\sin\varphi\sin\vartheta, a\cos\varphi\sin\vartheta, 0)$$
$$\vec r_\vartheta = (a\cos\varphi\cos\vartheta, a\sin\varphi\cos\vartheta, -a\sin\vartheta)$$
$$\vec V = (x, y, z) = \vec r$$

PAZI!!! ($x$ je zraven $dy\,dz$, $y$ zraven $dz\,dx$, $z$ zraven $dx\,dy$)

Kakšen bo vrstni red? $(\vec V,\vec r_\varphi,\vec r_\vartheta)$ ali $(\vec V,\vec r_\vartheta,\vec r_\varphi)$

[Figure: sphere with the outward normal $\vec n$ at a surface point; $\vec r_\varphi$ points along the parallel (to the right), $\vec r_\vartheta$ points down along the meridian.]

Pravilno je torej: $\vec r_\vartheta\times\vec r_\varphi$

$$\iint_D(\vec V,\vec r_\vartheta,\vec r_\varphi)\,d\varphi\,d\vartheta$$

$$(\vec V,\vec r_\vartheta,\vec r_\varphi) = \begin{vmatrix} a\cos\varphi\sin\vartheta & a\sin\varphi\sin\vartheta & a\cos\vartheta \\ a\cos\varphi\cos\vartheta & a\sin\varphi\cos\vartheta & -a\sin\vartheta \\ -a\sin\varphi\sin\vartheta & a\cos\varphi\sin\vartheta & 0 \end{vmatrix}$$
$$= 0 + a^3\sin^2\varphi\sin^3\vartheta + a^3\cos^2\varphi\cos^2\vartheta\sin\vartheta - (-a^3\sin^2\varphi\sin\vartheta\cos^2\vartheta) - 0 - (-a^3\cos^2\varphi\sin^3\vartheta)$$
$$= a^3\sin^3\vartheta\cdot1 + a^3\cos^2\vartheta\sin\vartheta\cdot1$$
$$= a^3\sin\vartheta\cdot1 = \underline{a^3\sin\vartheta}$$

## p8

Torej:

$$\iint_S\vec V\cdot d\vec S = \iint_D(\vec V,\vec r_\vartheta,\vec r_\varphi)\,d\varphi\,d\vartheta = \int_0^{2\pi}d\varphi\int_0^\pi a^3\sin\vartheta\,d\vartheta$$
$$= \int_0^{2\pi}a^3\cdot(-\cos\vartheta)\Big|_0^\pi\,d\varphi = \int_0^{2\pi}a^3(1+1)\,d\varphi = 2a^3\varphi\Big|_0^{2\pi} = \boxed{4\pi a^3}$$

**Opomba:** V našem primeru sfera, torej $\vec\nu = \frac{\vec r}{|\vec r|}$. Opazili smo še $\vec V = \vec r$. Torej

$$\iint_S\vec V\cdot d\vec S = \iint_S\vec V\cdot\vec\nu\,dS = \iint_S\vec r\cdot\frac{\vec r}{|\vec r|}\,dS = \iint_S\frac{|\vec r|^2}{|\vec r|}\,dS = \iint_S|\vec r|\,dS$$

(na naši sferi $S$ je to konstanta $a$)

$$= a\underbrace{\iint_S dS}_{\text{površina }S} = a\cdot\underbrace{4\pi a^2}_{\text{površina sfere, }R = a} = \underline{\underline{4\pi a^3}}$$

**Domača naloga:** Izračunajte pretok vektorskega polja

$$\vec V = (z, x, xyz)$$

skozi ploskev $S$, ki je četrtina plašča valja

$$x^2 + y^2 = 4,\quad 0 < x,\ 0 < y,\ 0 < z < 2$$

v smeri stran od izhodišča

[Figure: quarter of a cylinder's lateral surface in the first octant; at a surface point $\vec r_z$ points up and $\vec r_\varphi$ points horizontally along the arc towards the y axis.]

$$\vec r(\varphi,z) = (2\cos\varphi, 2\sin\varphi, z)$$

$\vec r_\varphi\times\vec r_z$ kaže stran od izhodišča

$$(\vec V,\vec r_\varphi,\vec r_z)$$

(no result is given on the page)

## p9

**Domača naloga:**

**a)** $\iint_S(y-z)\,dy\,dz + (z-x)\,dz\,dx + (x-y)\,dx\,dy$

$S$: zunanja stran stožca $z = \sqrt{x^2+y^2}$, $0 \le z \le H$

$$\vec s(r,\varphi) = (r\cos\varphi, r\sin\varphi, r)$$

[Figure: cone with the tip down; at a surface point $\vec s_r$ points up along the side, $\vec s_\varphi$ horizontally around the cone, the normal $\vec n$ outwards and down.]

$\vec n = \vec s_\varphi\times\vec s_r$, torej $(\vec V,\vec s_\varphi,\vec s_r)$

R: $0$

**b)** $\iint_S 3x\,dy\,dz + 3y\,dz\,dx + z\,dx\,dy$

$S$: zunanja stran paraboloida $z = 9 - (x^2+y^2)$, $z \ge 0$

$$\vec s(r,\varphi) = (r\cos\varphi, r\sin\varphi, 9 - r^2)$$

[Figure: dome-shaped paraboloid; at a surface point $\vec s_r$ points down along the side, $\vec s_\varphi$ horizontally around, the normal $\vec n$ outwards.]

$\vec n = \vec s_r\times\vec s_\varphi$, torej $(\vec V,\vec s_r,\vec s_\varphi)$

R: $\frac{567\pi}{2}$
