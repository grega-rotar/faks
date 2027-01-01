<!-- transcribed from the scan -->

## p1

# Trojni integrali

$$\iiint_V f(x,y,z)\,dx\,dy\,dz$$

Kako prevedemo na trikratnega?

[Figure: body V above the xy-plane in axes x, y, z; its upper surface is z = v(x,y), its lower surface is z = u(x,y); D is its projection onto the xy-plane.]

$$\iint_D\left(\int_{u(x,y)}^{v(x,y)} f\,dz\right)dx\,dy$$

- $\iint_D$: prevedemo na dvakratnega
- 6 možnih vrstnih redov integriranja
- $\int\int\int$: zunanji dve meji [?] (prva dva integrala) opišeta projekcijo $D$
- $D$: projekcija $V$ na $xy$ (več možnosti za vrstne rede!)
- $v(x,y)$: zgornja ploskev nad projekcijo $D$
- $u(x,y)$: spodnja ploskev nad projekcijo $D$

**Nekaj uporab trojnega integrala:**

- prostornina $V$: $\iiint_V dx\,dy\,dz$
- "masa": $m=\iiint_V \rho(x,y,z)\,dx\,dy\,dz$ ($\rho$: gostota neke količine, $m$: "tista" količina)
- težišča telesa (v imenovalcu je masa):

$$x_T=\frac{\iiint_V x\,\rho\,dx\,dy\,dz}{\iiint_V \rho\,dx\,dy\,dz},\quad y_T=\frac{\iiint_V y\,\rho\,dx\,dy\,dz}{\iiint_V \rho\,dx\,dy\,dz},\quad z_T=\frac{\iiint_V z\,\rho\,dx\,dy\,dz}{\iiint_V \rho\,dx\,dy\,dz}$$

- povprečna vrednost $f(x,y,z)$: $\displaystyle \bar f=\frac{\iiint_V f(x,y,z)\,dx\,dy\,dz}{\iiint_V dx\,dy\,dz}$
- vztrajnostni moment: $J_z=\iiint_V (x^2+y^2)\cdot\rho\,dx\,dy\,dz$ (vrtenje okrog $z$-osi, ostali primeri analogno)

## p2

**Naloga:** Izračunajte trojni integral

$$\iiint_V xy\,dx\,dy\,dz,\qquad V:\ 0\le z\le xy,\ x+y\le 1,\ x\ge 0,\ y\ge 0$$

($0\le z$, $x\ge 0$, $y\ge 0$: 1. oktant)

Zraven pa še $z\le xy$ in $x+y\le 1$. Mejne ploskve:

- $x+y=1$: ravnina; ker $z$ ne nastopa, je to navpična ravnina
- $z=xy$: $x=0$ ali $y=0 \Rightarrow z=0$; v 1. oktantu sta $x$ in $y\ge 0 \Rightarrow z=x\cdot y\ge 0$

[Figure: 3D sketch in the first octant; the surface z = xy rises from the x- and y-axes and is cut by the vertical plane x+y=1 through x=1 and y=1.]

Projekcija na $xy$:

[Figure: D is the triangle with vertices (0,0), (1,0), (0,1), bounded by x+y=1, i.e. y=1-x.]

$$\int_0^1 dx\int_0^{1-x}dy\int_0^{xy}xy\,dz=\int_0^1dx\int_0^{1-x}(xyz)\Big|_0^{xy}\,dy$$

(zgornja meja $xy$: zg. ploskev, spodnja meja $0$: sp. ploskev)

$$=\int_0^1dx\int_0^{1-x}x^2y^2\,dy=\int_0^1\left(\frac{x^2y^3}{3}\Big|_0^{1-x}\right)dx$$

$$=\frac13\int_0^1x^2(1-x)^3\,dx=\frac13\int_0^1x^2(1-3x+3x^2-x^3)\,dx$$

$$=\dots\text{(D.N.)}\dots=\boxed{\frac{1}{180}}$$

## p3

**Domača naloga:** Izračunajte trojne integrale $\iiint_V f\,dx\,dy\,dz$

a) $f=\dfrac{1}{(x+y+z+1)^3}$, $V:\ x\ge 0,\ y\ge 0,\ z\ge 0,\ x+y+z\le 1$

b) $f=y\cdot\cos(z+x)$, $V:\ 0\le y\le\sqrt x,\ 0\le z\le\frac{\pi}{2}-x$

Reš:

a) $\frac12\left(\log 2-\frac58\right)$

b) $\frac{\pi^2}{16}-\frac12$

## p4

# Trojni integrali: Cilindrične in sferične koordinate

**Cilindrične koordinate:**

[Figure: axes x, y, z; point with height z, distance r from the z-axis and angle φ measured from the x-axis in the xy-plane.]

$$x=r\cos\varphi,\quad y=r\sin\varphi,\quad z=z,\quad J=r,\qquad 0\le\varphi<2\pi$$

$$x^2+y^2=r^2,\quad x^2-y^2=r^2\cos 2\varphi,\quad xy=\frac{r^2}{2}\sin 2\varphi,\ \dots$$

**Sferične koordinate:**

[Figure: axes x, y, z; point at distance r from the origin, angle ϑ measured from the positive z-axis, angle φ from the x-axis in the xy-plane.]

$$x=r\cos\varphi\sin\vartheta,\quad y=r\sin\varphi\sin\vartheta,\quad z=r\cos\vartheta,\quad J=r^2\sin\vartheta$$

$$0\le\varphi<2\pi,\qquad 0\le\vartheta\le\pi,\qquad x^2+y^2+z^2=r^2$$

**Naloga:** Izračunajte trojni integral:

a) $$\int_0^2dx\int_0^{\sqrt{2x-x^2}}dy\int_0^a z\sqrt{x^2+y^2}\,dz$$

- zg. ploskev $z=a$, sp. ploskev $z=0$
- prva dva integrala: projekcija našega $V$ na $xy$ ravnino ($D$)
- v $\int_0^2dx\int_0^{\sqrt{2x-x^2}}dy$ je $\sqrt{2x-x^2}$ zg. funkcija, $0$ sp. funkcija, $[0,2]$ pa projekcija $D$ na $x$ os

Kaj je $y=\sqrt{2x-x^2}$? (kvadriramo)

$$y^2=2x-x^2$$
$$x^2-2x+y^2=0$$
$$(x-1)^2+y^2=1\quad\Rightarrow\quad S(1,0),\ R=1$$

[Figure: D is the upper half-disc above the x-axis from x=0 to x=2, centre (1,0), radius 1.]

[Figure: 3D sketch of V, a half-cylinder over D, x from 0 to 2, top face at z=a.]

Naš $V$ je torej premaknjena polovica valja.

Kakšne koordinate bi uvedli za $\iint_D$?

## p5

Polarne (premaknjene ali nepremaknjene?). Zaradi funkcije, ki jo integriramo, $z\sqrt{x^2+y^2}$, vzamemo nepremaknjene!

Cil. koord.: $x=r\cos\varphi,\ y=r\sin\varphi,\ z=z$, $J$

[Figure: half-disc D in the xy-plane with rays from the origin to the circle; φ=0 along the x-axis, φ=π/2 along the y-axis.]

$$\int_0^{\pi/2}d\varphi\int_0^{2\cos\varphi}dr\int_0^a \underbrace{z\cdot r}_{f}\cdot\underbrace{r}_{J}\,dz$$

(meji za $r$: od $0$ = izhodišča do $2\cos\varphi$ = krožnice)

$$x^2+y^2=2x\Rightarrow r^2=2r\cos\varphi\ /:r\Rightarrow r=2\cos\varphi$$

$$=\dots\text{(D.N.)}\dots=\frac89a^2$$

Pomoč: $\int\cos^3\varphi\,d\varphi=\int(1-\sin^2\varphi)\cos\varphi\,d\varphi$, subst. $\sin\varphi=t$

b) $\iiint_V z\,dx\,dy\,dz$, $V:\ x^2+y^2+z^2\le 4,\ x^2+y^2\le 3z$ (D.N.)

- $x^2+y^2+z^2=4$: sfera $S(0,0,0)$, $R=\sqrt4=2$; $\le$: znotraj sfere
- $x^2+y^2=3z$: $z=\frac13(x^2+y^2)$, paraboloid; $x^2+y^2\le 3z$, torej $z\ge\frac13(x^2+y^2)$: nad paraboloidom

> $z\ge f(x,y)$ ... nad ploskvijo $z=f(x,y)$
>
> $z\le f(x,y)$ ... pod ploskvijo $z=f(x,y)$

[Figure: sphere with an upward-opening paraboloid inside; V is the part above the paraboloid and under the sphere; D is the projection of their intersection circle onto the xy-plane.]

Opazimo, da je rob $D$ ravno projekcija presečišča na $xy$ ravnino, torej enačimo $z$-je.

## p6

- $x^2+y^2+z^2=4\Rightarrow z=\pm\sqrt{4-x^2-y^2}$; $+$ ali $-$? $+$, ker potrebujemo zg. stran sfere
- $x^2+y^2=3z\Rightarrow z=\frac13(x^2+y^2)$

Torej:

$$\sqrt{4-x^2-y^2}=\frac13(x^2+y^2)$$

Poglejmo še presek v cilind. (polarnih) koordinatah:

$$\sqrt{4-r^2}=\frac13r^2\quad/^2$$
$$4-r^2=\frac19r^4\quad/\cdot 9$$
$$r^4+9r^2-36=0$$

Če si mislimo $r^2=u$, imamo kvadratno enačbo $u^2+9u-36=0$, $(u+12)(u-3)$.

$$(r^2+12)(r^2-3)=0$$

- $r^2+12=0$: ni rešitve (//)
- $r^2-3=0\Rightarrow r^2=3\Rightarrow r=\pm\sqrt3$; ker $r>0$, je rešitev le $\underline{r=\sqrt3}$

Dobili smo, da je projekcija pres. na $xy$ krožnica $r=\sqrt3$.

**Opomba:** lahko bi tudi takoj v enačbi uvedli cil. koordinate:

$$r^2+z^2=4,\qquad r^2=3z$$

- Če $z$ izrazimo in vstavimo v prvo, smo v primeru zgoraj (enačba za $r$).
- Če $r^2$ kar vstavimo v prvo:

$$z^2+3z-4=0\Rightarrow \boxed{z=1},\ z=-4\ \text{(prečrtano)}$$
$$r^2=3\Rightarrow \boxed{r=\sqrt3}$$

## p7

Torej:

$$\int_0^{2\pi}d\varphi\int_0^{\sqrt3}dr\int_{r^2/3}^{\sqrt{4-r^2}}z\cdot \underbrace{r}_{J}\,dz=\dots\text{(D.N.)}\dots=\frac{13\pi}{4}$$

- zgornja meja: sfera $z=\sqrt{4-x^2-y^2}=\sqrt{4-r^2}$
- spodnja meja: paraboloid $z=\frac13(x^2+y^2)=\frac{r^2}{3}$

c) $$\iiint_V\frac{1}{\sqrt{x^2+y^2+(z-2)^2}}\,dx\,dy\,dz,\qquad V:\ x^2+y^2+z^2\le 1$$

Kaj je naš $V$? Krogla, $S(0,0,0)$, $R=1$ $\Rightarrow$ sferične koordinate

$$x=r\cos\varphi\sin\vartheta,\ y=r\sin\varphi\sin\vartheta,\ z=r\cos\vartheta,\ J=r^2\sin\vartheta$$

[Figure: sketch of a ball.]

$$\int_0^{2\pi}d\varphi\int_0^{\pi}d\vartheta\int_0^1\frac{1}{\sqrt{r^2-4r\cos\vartheta+4}}\cdot\underbrace{r^2\sin\vartheta}_{J}\,dr$$

$$x^2+y^2+(z-2)^2=\underbrace{x^2+y^2+z^2}_{r^2}-4z+4$$

Kako to integriramo??? Zamenjajmo vrstni red! Raje najprej po $\vartheta$ in šele nato po $r$. Najprej pa mogoče celo po $\varphi$:

$$\int_0^1dr\int_0^{\pi}d\vartheta\int_0^{2\pi}\frac{r^2\sin\vartheta}{\sqrt{r^2-4r\cos\vartheta+4}}\cdot d\varphi$$

## p8

$$=2\pi\cdot\int_0^1dr\int_0^{\pi}\frac{r^2\sin\vartheta}{\sqrt{r^2-4r\cos\vartheta+4}}\,d\vartheta$$

Substitucija: $u=r^2-4r\cos\vartheta+4$, $du=4r\sin\vartheta\,d\vartheta$

Meje!

- $\vartheta=0$: $r^2-4r\cos0+4=r^2-4r+4=(r-2)^2$
- $\vartheta=\pi$: $r^2-4r\cos\pi+4=r^2+4r+4=(r+2)^2$

$$=2\pi\cdot\int_0^1dr\int_{(r-2)^2}^{(r+2)^2}\frac{r^2\,du}{4r\sqrt u}$$

$$=2\pi\int_0^1dr\int_{(r-2)^2}^{(r+2)^2}\frac14\cdot r\cdot u^{-\frac12}\,du=\frac{\pi}{2}\int_0^1r\,\frac{u^{1/2}}{1/2}\Big|_{(r-2)^2}^{(r+2)^2}\,dr$$

$$=\pi\int_0^1r\left(\sqrt{(r+2)^2}-\sqrt{(r-2)^2}\right)dr$$

$$=\pi\int_0^1r\left(|r+2|-|r-2|\right)dr$$

$$=\pi\int_0^1r\left(r+2-(-(r-2))\right)dr$$

- za $r\in[0,1]$ je $r+2>0$
- za $r\in[0,1]$ je $r-2<0$, zato dodamo $-$

Ob strani: $|x^2|=|x|$ [sic; meant is $\sqrt{x^2}=|x|$], $|x|=\begin{cases}x;&x>0\\-x;&x<0\end{cases}$

$$=\pi\int_0^12r^2\,dr=2\pi\cdot\frac{r^3}{3}\Big|_0^1=\boxed{\frac{2\pi}{3}}$$

## p9

**Domače naloge:**

d) $\iiint_V x^2\,dx\,dy\,dz$, $V:\ x^2+y^2\le 2z,\ z\le 2$

Cilindrične, R: $\dfrac{8\pi}{3}$

$\int\cos^2\varphi\,d\varphi=\int\frac{1+\cos2\varphi}{2}\,d\varphi=\dots$ ALI mat. priročnik

e) $\iiint_V\sqrt{x^2+y^2}\,dx\,dy\,dz$, $V:\ x^2+y^2+z^2<2,\ z>\sqrt{x^2+y^2}$

Naredite s cilindričnimi in s sferičnimi! (sferične: $0\le\vartheta\le\frac{\pi}{4}$)

R: $\dfrac{\pi^2}{4}-\dfrac{\pi}{2}$

f) $\iiint_V\sqrt{x^2+y^2+z^2}\,dx\,dy\,dz$, $V:\ x^2+y^2+z^2\le z$

Sferične: $x^2+y^2+\left(z-\frac12\right)^2\le\left(\frac12\right)^2$

[Figure: ball standing on the origin, centre on the z-axis (at z=1/2, radius 1/2).]

$0\le\varphi<2\pi$, $0\le\vartheta\le\frac{\pi}{2}$; $r^2\le r\cos\vartheta\ /:r\ \Rightarrow\ 0\le r\le\cos\vartheta$

R: $\dfrac{\pi}{10}$

## p10

# Prostornina, masa, težišče telesa

**Naloga:** V podjetju izdelujejo izdelek, ki ga lahko opišete z neenačbami

$$z\ge x^2+y^2-6,\quad z\le-\sqrt{x^2+y^2},\quad x\ge0,\quad y\ge0.$$

Gostota izdelka (gledano v cilindričnih koordinatah) je $\rho=5r\cdot\sin(2\varphi)$.

a) Izračunajte prostornino izdelka

b) Izračunajte maso izdelka

c) Izračunajte $x$-koordinato težišča izdelka.

**Rešitev:**

[Figure: downward-opening cone on top, upward-opening paraboloid below; the projection of their intersection circle is the disc drawn underneath.]

Rob projekcije telesa na $xy$-ravnino je ravno projekcija presečišča na $xy$-ravnino, torej enačimo $z$-je:

$$x^2+y^2-6=-\sqrt{x^2+y^2}$$

cil. koord.: $r^2-6=-r$

$$r^2+r-6=0\Rightarrow(r+3)(r-2)=0$$

$r_1=-3$ (prečrtano, saj $r>0$), $\boxed{r_2=2}$

Torej je rob projekcije krožnica $r=2$. Zaradi dodatnih omejitev $x\ge0,\ y\ge0$ velja $0\le\varphi\le\frac{\pi}{2}$.

[Figure: circle in the xy-plane with the first quadrant hatched, x, y ≥ 0.]

a) prostornina:

$$V=\iiint_W dx\,dy\,dz=\int_0^{\pi/2}d\varphi\int_0^2dr\int_{r^2-6}^{-r}r\,dz$$

$$=\int_0^{\pi/2}d\varphi\int_0^2(-r^3-r^2+6r)\,dr=\dots=\int_0^{\pi/2}\frac{16}{3}\,d\varphi=\dots=\boxed{\frac{8\pi}{3}}$$

## p11

b) masa:

$$m=\iiint_W\rho\,dx\,dy\,dz=\int_0^{\pi/2}d\varphi\int_0^2dr\int_{r^2-6}^{-r}5r\sin(2\varphi)\cdot r\cdot dz$$

$$=\int_0^{\pi/2}d\varphi\int_0^2\sin(2\varphi)\left(-5r^4-5r^3+30r^2\right)dr$$

$$=\dots=\int_0^{\pi/2}28\sin(2\varphi)\,d\varphi=\dots=\boxed{28}$$

c) težišče:

$$x_T=\frac{\iiint_W\rho\cdot x\cdot dx\,dy\,dz}{m}=\frac{1}{28}\cdot\int_0^{\pi/2}d\varphi\int_0^2dr\int_{r^2-6}^{-r}5r\sin(2\varphi)\cdot r\cos\varphi\cdot r\,dz$$

$$=\frac{5}{28}\int_0^{\pi/2}d\varphi\int_0^2(-r^5-r^4+6r^3)\underbrace{\sin(2\varphi)}_{2\sin\varphi\cos\varphi}\cdot\cos\varphi\,dr$$

$$=\dots=\frac{52}{21}\int_0^{\pi/2}\cos^2\varphi\cdot\sin\varphi\,d\varphi$$

($t=\cos\varphi,\ dt=-\sin\varphi\,d\varphi$)

$$=\dots=\boxed{\frac{52}{63}}$$

## p12

# Domače naloge

**Naloga (D.N.):** Izračunajte prostornino telesa, omejenega z

a) $z=6-x^2-y^2,\quad z=\sqrt{x^2+y^2}$

$$\text{prostornina}=\iiint_V1\cdot dx\,dy\,dz$$

- $z=6-x^2-y^2$: paraboloid, $z=6-r^2$
- $z=\sqrt{x^2+y^2}$: stožec, $z=r$

[Figure: body bounded above by the downward-opening paraboloid and below by the upward-opening cone with its tip at the origin; D is the disc in the xy-plane under their intersection circle.]

Rob $D$-ja je ravno projekcija presečišča. Dajmo že presečišče pogledati v cil. koord.:

$$6-r^2=r$$
$$r^2+r-6=0$$
$$(r+3)(r-2)=0$$

$r_1=-3$ (odpade, //), $r_2=2$ ✓

Projekcija presečišča je krožnica $r=2$ ($S(0,0),\ R=2$).

[Figure: D is the disc of radius 2 centred at the origin of the xy-plane.]

$$\Rightarrow\text{prost.}=\int_0^{2\pi}d\varphi\int_0^2dr\int_r^{6-r^2}1\cdot r\,dz=\dots=\boxed{\frac{32\pi}{3}}$$

(zg.: paraboloid $6-r^2$, sp.: stožec $r$; faktor $r$: Jacobi!)

## p13

b) **Domača naloga:** $z=x^2+y^2,\quad z=x+y$

[Figure: D is a disc in the xy-plane, shifted into the first quadrant, its circle passing through the origin.]

R: $\dfrac{\pi}{8}$

**Opomba:** Ta dva primera bi lahko tudi z dvojnim integralom, recimo a)

$$V=\int_0^{2\pi}d\varphi\int_0^2\left((6-r^2)-r\right)\cdot r\,dr$$

($6-r^2$: zg. ploskev, minus $r$: sp. ploskev, zadnji $r$: $J$)

**Domača naloga:** Izračunajte koordinate težišča telesa, določenega z

$$z\ge\sqrt{x^2+y^2},\quad x\ge0,\quad y\ge0,\quad z\le0$$

in gostoto $\rho=15(x+y)$.

[Transcriber's note: the scan clearly says z ≤ 0, which gives an empty body; the given results m = 40 and z_T = 8/5 match z ≤ 2.]

R: $m=40,\quad T\left(\dfrac{6+3\pi}{20},\ \dfrac{6+3\pi}{20},\ \dfrac85\right)$
