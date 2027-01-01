<!-- transcribed from the scan -->

## p1

Repetitorij 3 - nadaljevanje dvojnih integralov, trojni integrali

### Kolokvij 2004

**2.** Izračunajte ploščino lika, ki ga dobite kot presek območij

$$x^2+y^2\le1\ \text{in}\ \sqrt{x^2+y^2}\le1+\frac{x}{\sqrt{x^2+y^2}}.$$

Rešitev:

$$pl_D=\iint_D1\cdot dx\,dy$$

1. Kaj je naše območje D?

- $x^2+y^2\le1$: **krog, S(0,0), R=1** ($r^2=1$, $r=1$)
- $\sqrt{x^2+y^2}\le1+\frac{x}{\sqrt{x^2+y^2}}$

poglejmo to v polarnih koordinatah: $x=r\cos\varphi,\ y=r\sin\varphi$

$$r\le1+\frac{r\cos\varphi}{r}$$

$$\boxed{r\le1+\cos\varphi}$$

$r=1+\cos\varphi$: $r(0)=1+1=2$, $r(\frac\pi2)=1+0=1$, $r(\pi)=1-1=0$

[Figure: small graph of cos φ with marks π/2, π, 3π/2, 2π.]

[Figure: unit circle (green, centre (0,0), crosses the x axis at 1) and the cardioid r = 1 + cos φ (blue, reaches x = 2 on the x axis, y = 1 on the y axis, cusp at 0). Their intersection is hatched: right half of the disc plus the two cardioid lobes for x < 0.]

tudi ploščino izračunajmo v polarnih koordinatah:

$$\iint_Df\,dr\,d\varphi:\quad\int_{\varphi_1}^{\varphi_2}d\varphi\int_{\varphi_1(r)}^{\varphi_2(r)}f\,dr$$

- $\varphi_2(r)$ krivulja, ki je dlje
- $\varphi_1(r)$ bližja krivulja

[Figure: region between the rays φ1 and φ2 from the origin; near boundary labelled r = φ1(r) (orange), far boundary r = φ2(r) (blue). Labels as written; the argument should be φ.]

## p2

$$pl_D=\iint_D1\,dx\,dy=\int_\square^\square d\varphi\int_\square^\square r\,dr\quad(r\text{ je }J)$$

zaradi simetrije lahko le [sketch: upper half of the region hatched] in nato $\cdot2$

moramo pa razdeliti na [sketch: upper half split by the y axis into a left and a right part]

$$pl_D=2\cdot\left[\int_0^{\frac\pi2}d\varphi\int_0^1r\,dr+\int_{\frac\pi2}^\pi d\varphi\int_0^{1+\cos\varphi}r\,dr\right]$$

(zgornja meja 1: krožnica $r=1$; zgornja meja $1+\cos\varphi$: srčnica $r=1+\cos\varphi$)

$$=2\left[\int_0^{\frac\pi2}\frac{r^2}{2}\Big|_0^1d\varphi+\int_{\frac\pi2}^\pi\frac{r^2}{2}\Big|_0^{1+\cos\varphi}d\varphi\right]$$

$$=2\left[\int_0^{\frac\pi2}\frac12\,d\varphi+\frac12\int_{\frac\pi2}^\pi(1+2\cos\varphi+\cos^2\varphi)\,d\varphi\right]$$

$$=2\left[\frac12\varphi\Big|_0^{\frac\pi2}+\frac12(\varphi+2\sin\varphi)\Big|_{\frac\pi2}^\pi+\frac12\int_{\frac\pi2}^\pi\frac{1+\cos2\varphi}{2}\,d\varphi\right]$$

$$=2\left[\frac12\cdot\frac\pi2+\frac12\left(\pi-\frac\pi2\right)+\underbrace{\sin\pi}_{0}-\underbrace{\sin\frac\pi2}_{1}+\left(\frac14\varphi+\frac18\sin2\varphi\right)\Big|_{\frac\pi2}^\pi\right]$$

$$=\dots=\underline{\frac{5\pi}{4}-2}$$

## p3

### Kolokvij 2009

**3.** Izračunajte prostornino telesa, določenega z

$$y\ge0,\ z\ge0,\ -\frac\pi2\le x\le\frac\pi2,\ y\le1+\sin x,\ z\le3y^2\cos x+1.$$

Rešitev:

[Figure: axes x, y, z with a surface z = f(x,y) above its projection D in the xy-plane.]

$$V=\iint_Df(x,y)\,dx\,dy$$

Ali s trojnim: $V=\iiint_W1\cdot dx\,dy\,dz$

mejne ploskve:

- $y=0$: ravnina (navpična)
- $z=0$: ravnina (xy)
- $x=-\frac\pi2$: ravnina (navpična)
- $x=\frac\pi2$: ravnina (navpična)
- $y=1+\sin x$: ploskev (navpična)
- (navpične so tiste, kjer z ne nastopa: puščice od "z ne nastopa")
- $z=3y^2\cos x+1$: ploskev (zgornja)

robovi projekcije na xy ravnino so ravno krivulje, ki določajo te gornje navpične ploskve.

D: [Figure: region D in the xy-plane between y = 0 and the curve y = 1 + sin x, for x from -π/2 to π/2; the curve starts at 0 at x = -π/2 and crosses the y axis at 1.]

$$\iint_D(3y^2\cos x+1)\,dx\,dy=\int_{-\frac\pi2}^{\frac\pi2}dx\int_0^{1+\sin x}(3y^2\cos x+1)\,dy=$$

## p4

$$=\int_{-\frac\pi2}^{\frac\pi2}(y^3\cos x+y)\Big|_0^{1+\sin x}dx=$$

$$=\int_{-\frac\pi2}^{\frac\pi2}\left((1+\sin x)^3\cos x+(1+\sin x)\right)dx$$

$$=\int_{-\frac\pi2}^{\frac\pi2}(1+\sin x)^3\cos x\,dx+\int_{-\frac\pi2}^{\frac\pi2}(1+\sin x)\,dx$$

(prvi integral: $t=1+\sin x\Rightarrow dt=\cos x\,dx$)

$$=\dots=\boxed{4+\pi}$$

S trojnim:

$$\int_{-\frac\pi2}^{\frac\pi2}dx\int_0^{1+\sin x}dy\int_0^{3y^2\cos x+1}1\,dz$$

## p5

### Kolokvij 2005

**2.** Izračunaj površino telesa, ki ga določata

$$x^2+y^2+z^2\le2\ \text{in}\ z\ge\sqrt{x^2+y^2}.$$

Rešitev:

Površina: $$\boxed{\iint_D\sqrt{1+z_x^2+z_y^2}\,dx\,dy}$$

[Figure: axes x, y, z with a surface z = f(x,y) above its projection D in the xy-plane.]

- $x^2+y^2+z^2\le2$: krogla (znotraj sfere), $S(0,0,0)$, $R=\sqrt2$
- $z\ge\sqrt{x^2+y^2}$: nad stožcem

[Figure: sphere with an upward cone from its centre; the cap of the sphere inside the cone is orange, the cone side green, their common projection D on the xy-plane red.]

Naše telo ima dve ploskvi

- stožec je "kornet"
- sfera je "kepica"

Mi moramo poračunati vsoto obeh površin!

- obe ploskvi imata enak D za projekcijo; rob D je ravno projekcija presečišča, zato enačimo z-je:

$$+\sqrt{2-x^2-y^2}=\sqrt{x^2+y^2}\quad/^2$$

(+ : zg. polovica sfera)

$$2-x^2-y^2=x^2+y^2$$

$$2=2x^2+2y^2$$

## p6

$x^2+y^2=1$: D je torej krog, $S(0,0)$, $R=1$

[Figure: hatched unit disc D, 1 marked on the x axis.]

Sedaj poračunajmo $1+z_x^2+z_y^2$ za vsako od ploskev:

- sfera $z=\sqrt{2-x^2-y^2}$

$$z_x=\frac{1\cdot(-2x)}{2\sqrt{2-x^2-y^2}}=\frac{-x}{\sqrt{2-x^2-y^2}}$$

$$z_y=\dots=\frac{-y}{\sqrt{2-x^2-y^2}}$$

$$1+z_x^2+z_y^2=1+\frac{x^2}{2-x^2-y^2}+\frac{y^2}{2-x^2-y^2}=\frac{2-x^2-y^2+x^2+y^2}{2-x^2-y^2}=\frac{2}{2-x^2-y^2}$$

$$P_1=P_{sfera}=\iint_D\sqrt{\frac{2}{2-x^2-y^2}}\,dx\,dy$$

D enotski krog

uvedimo polarne koordinate:

$$=\int_0^{2\pi}d\varphi\int_0^1\sqrt{\frac{2}{2-r^2}}\cdot r\,dr\quad(r\text{ je }J)$$

$t=2-r^2,\quad dt=-2r\,dr\Rightarrow r\,dr=-\frac{dt}{2}$

## p7

$$=\int_0^{2\pi}d\varphi\int_2^1\frac{\sqrt2}{\sqrt t}\cdot\left(-\frac{dt}{2}\right)=$$

$$=\int_0^{2\pi}\left[-\frac{\sqrt2}{2}\int_2^1t^{-\frac12}\,dt\right]d\varphi=-\frac{\sqrt2}{2}\int_0^{2\pi}\frac{t^{\frac12}}{\frac12}\Big|_2^1d\varphi$$

$$=\dots=\boxed{(2-\sqrt2)\cdot2\pi}$$

- stožec: $z=\sqrt{x^2+y^2}$

$$z_x=\frac{2x}{2\sqrt{x^2+y^2}}\ (2\text{ se krajša}),\qquad z_y=\frac{y}{\sqrt{x^2+y^2}}$$

$$1+z_x^2+z_y^2=1+\underbrace{\frac{x^2}{x^2+y^2}+\frac{y^2}{x^2+y^2}}=1+1=2$$

$$P_2=P_{stožec}=\iint_D\sqrt2\,dx\,dy=\sqrt2\underbrace{\iint_Ddx\,dy}_{pl_D}\quad(D\text{ enotski krog})$$

$$=\sqrt2\cdot\underbrace{\pi\cdot1^2}_{\text{ploščina kroga z }R=1}=\boxed{\sqrt2\,\pi}$$

če se to ne spomnimo:

$$\sqrt2\int_0^{2\pi}d\varphi\int_0^1r\,dr=\dots=\sqrt2\cdot2\pi\cdot\frac12=\underline{\sqrt2\,\pi}\quad(r\text{ je }J)$$

## p8

Skupno površina:

$$P=P_1+P_2=(2-\sqrt2)2\pi+\sqrt2\,\pi=4\pi-2\sqrt2\,\pi+\sqrt2\,\pi=4\pi-\sqrt2\,\pi$$

$$\boxed{P=(4-\sqrt2)\,\pi}$$

## p9

### Kolokvij 2014

**3.** Kolikšna je masa telesa

$$x^2+y^2+z^2+2z\le0,\quad y\ge x$$

če je gostota enaka

$$\rho=-35z\sqrt{x^2+y^2+z^2}.$$

Rešitev:

$$\boxed{m=\iiint_V\rho\,dx\,dy\,dz}$$

$$x^2+y^2+z^2+2z\le0$$

$$x^2+y^2+(z+1)^2\le1$$

premaknjena krogla $S(0,0,-1)$, $R=1$

[Figure: axes x, y, z with the ball just below the xy-plane, touching it at the origin; centre at z = -1.]

še ena omejitev: $y\ge x$

$y=x$ je navpična ravnina

[Figure, "pogled od zgoraj" (view from above): line y = x in the xy-plane, the half-plane above it (y ≥ x) hatched, the ball's outline dashed around the origin.]

uvedemo sferične koordinate:

$$x=r\cos\varphi\sin\vartheta$$
$$y=r\sin\varphi\sin\vartheta$$
$$z=r\cos\vartheta$$
$$J=r^2\sin\vartheta$$

$\varphi:0\dots2\pi$, $\quad\vartheta:0\dots\pi$

## p10

$\vartheta:\ \frac\pi2\dots\pi$ (naše telo leži le pod xy ravnino)

[Figure: z axis against the "xy" axis, circle below the origin; ϑ = 0 along +z, ϑ = π/2 along the xy axis, ϑ = π along -z.]

$\varphi:\ y\ge x$ [Figure: circle around the origin with the line y = x, upper-left part hatched.] $\varphi:\ \frac\pi4\dots\frac{5\pi}{4}$

$r:\ 0\dots$ sfera

kakšen je r na sferi?

$$\underbrace{x^2+y^2+z^2}_{r^2}+2z=0$$

$$r^2=-2z$$

$$r^2=-2r\cos\vartheta\quad/:r$$

$$r=-2\cos\vartheta\quad\text{(naša sfera)}$$

$$m=\iiint_V\rho\,dx\,dy\,dz=\int_{\frac\pi4}^{\frac{5\pi}4}d\varphi\int_{\frac\pi2}^\pi d\vartheta\int_0^{-2\cos\vartheta}\rho\cdot\underbrace{r^2\sin\vartheta}_{J}\,dr$$

$$\rho=-35\cdot\underbrace{r\cos\vartheta}_{z}\cdot\underbrace{r}_{\sqrt{\dots}}$$

$$=\int_{\frac\pi4}^{\frac{5\pi}4}d\varphi\int_{\frac\pi2}^\pi d\vartheta\int_0^{-2\cos\vartheta}-35\,r^4\cos\vartheta\sin\vartheta\,dr$$

## p11

$$=-35\int_{\frac\pi4}^{\frac{5\pi}4}d\varphi\int_{\frac\pi2}^\pi\frac{r^5}{5}\cos\vartheta\sin\vartheta\Big|_0^{-2\cos\vartheta}d\vartheta$$

$$=-7\int_{\frac\pi4}^{\frac{5\pi}4}d\varphi\int_{\frac\pi2}^\pi-32\cos^6\vartheta\sin\vartheta\,d\vartheta$$

(priročnik ali $t=\cos\vartheta\Rightarrow dt=-\sin\vartheta\,d\vartheta$)

$$=7\cdot32\int_{\frac\pi4}^{\frac{5\pi}4}d\varphi\int_0^{-1}-t^6\,dt$$

$$=-224\int_{\frac\pi4}^{\frac{5\pi}4}\frac{t^7}{7}\Big|_0^{-1}d\varphi=$$

$$=-224\cdot\left(-\frac17\right)\cdot\varphi\Big|_{\frac\pi4}^{\frac{5\pi}4}$$

$$=32\cdot\left(\frac{5\pi}4-\frac\pi4\right)=\underline{\underline{32\pi}}$$

## p12

### Dodatna naloga (zbirka)

**13.** Izračunaj prostornine teles, ki so omejena z danimi ploskvami:

g) $2z=x^2+y^2,\ x^2+y^2-z^2=1,\ z\ge0$

Rešitev:

prostornina: $$\boxed{V=\iint_Df(x,y)\,dx\,dy}$$

[Figure: surface z = f(x,y) above its projection D in the xy-plane.]

- $2z=x^2+y^2$

$$z=\frac12(x^2+y^2)\quad\text{paraboloid}$$

v cilindričnem k.s. $z=\frac12r^2$

[Figures: paraboloid bowl; graph of z = ½r² in the plane with axes z and "r,y" (second letter unclear), rotated around the z axis.]

- $x^2+y^2-z^2=1$

$$z^2=x^2+y^2-1$$

$$z=\sqrt{x^2+y^2-1}$$

v cilindričnem k.s.: $z=\sqrt{r^2-1}$

spet ni odvisno od $\varphi$, torej spet rotacijsko simetrično

$z=\sqrt{r^2-1}$ za vsak $\varphi$

pogoj $r^2-1\ge0$, $r^2\ge1$, $r\ge1$

[Figure: curve z = √(r²-1) starting at r = 1 on the horizontal axis (labelled "r,φ"), rotated around the z axis.]

## p13

Kaj pa, ko damo ploskvi skupaj? Kje se sekata?

Če z-je enačimo, dobimo projekcijo presečišča na xy, torej

$$\frac12r^2=\sqrt{r^2-1}\quad/^2$$

(levo paraboloid, desno druga ploskev)

$$\frac14r^4=r^2-1\quad/\cdot4$$

$$r^4-4r^2+4=0$$

$$(r^2-2)^2=0\Rightarrow r^2-2=0$$

$r_1=-\sqrt2$ (prečrtano), $\quad r_2=+\sqrt2$ za vsak $\varphi$, torej je to krožnica.

[Figure: cross-section, axes z and x,y. Orange parabola z = ½r² and blue curves z = √(r²-1) starting at r = 1; they touch at r = √2. The body (hatched) is below the parabola, above z = 0 and above the blue curve, up to r = √2.]

[Figure: projection on the xy-plane: D1 is the disc of radius 1, D2 the ring between radii 1 and √2.]

## p14

$$V=\iint_{D_1}\text{paraboloid}+\iint_{D_2}(\text{paraboloid}-\text{ploskev2})\qquad\text{(zg. − sp.)}$$

uvedimo polarne koordinate:

$$V=\int_0^{2\pi}d\varphi\int_0^1\frac12r^2\cdot r\,dr+\int_0^{2\pi}d\varphi\int_1^{\sqrt2}\left(\frac12r^2-\sqrt{r^2-1}\right)\cdot r\,dr\quad(r\text{ je }J)$$

- $\int r^3\,dr$ (kljukica), $\int r^3\,dr$ (kljukica)
- $\int r\sqrt{r^2-1}\,dr$: $t=r^2-1,\ dt=2r\,dr,\ r\,dr=\frac{dt}{2}$ (kljukica)

$$=\dots=\text{D.N.}\ \underline{\underline{\frac\pi3}}$$

Opomba: prostornino lahko tudi s trojnim int.: $V=\iiint_W1\cdot dx\,dy\,dz$

cilindrične koordinate

$$V=\int_0^{2\pi}d\varphi\int_0^1dr\int_0^{\frac12r^2}r\,dz+\int_0^{2\pi}d\varphi\int_1^{\sqrt2}dr\int_{\sqrt{r^2-1}}^{\frac12r^2}r\,dz$$

($r$ je $J$; v prvem členu zgornja meja $\frac12r^2$: zg. ploskev, spodnja meja 0: sp. ploskev)
