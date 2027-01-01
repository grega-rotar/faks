<!-- transcribed from the scan -->
## p1
# Integralski izreki (Stokesov in Gaussov izrek)

## Stokesov izrek

> $$\int_C \vec V\cdot d\vec r=\iint_S \operatorname{rot}\vec V\cdot d\vec S$$
> $C$ zaključena krivulja, ki je rob ploskve $S$.
> $C$ in $S$ sta orientirani usklajeno.

[Figure: flat surface S with boundary curve C and normal n pointing up; a small person stands on the edge and walks along C with the surface on the left side.]

**Naloga.** Izračunajte integrale s pomočjo Stokesovega izreka:

**a)** $\int_C (x-y)\,dz+(y-z)\,dx+(z-x)\,dy$

$C$: elipsa $x^2+y^2=a^2,\ x+z=a$, orientirana v nasprotni smeri urinega kazalca, gledano iz pozitivne smeri osi $x$.

[Figure: cylinder x²+y²=a² around the z axis (a marked on the x and y axes) cut by the plane x+z=a; the red ellipse C is the intersection, the surface S inside it is hatched, its normal n points up and towards positive x; an observer stands at positive x.]

DN: rešite to po def. kriv. int. 2. vrste

Stokes:
$$\oint_C \vec V\,d\vec r=\iint_S \operatorname{rot}\vec V\cdot d\vec S=\iint_D(\operatorname{rot}\vec V,\vec r_u,\vec r_v)\,du\,dv$$

$\vec V=(\underbrace{y-z}_{P},\underbrace{z-x}_{Q},\underbrace{x-y}_{R})$ — $P$ je pred $dx$, $Q$ pred $dy$, $R$ pred $dz$. PAZI!!!

$$\operatorname{rot}\vec V=(R_y-Q_z,\,P_z-R_x,\,Q_x-P_y)=(-1-1,-1-1,-1-1)=(-2,-2,-2)$$

Parametrizacija $S$: elipsa na $x+z=a \Rightarrow z=a-x$. Ker leži na ravnini:

$$\vec r(x,y)=(x,y,a-x)$$
$$\vec r_x(x,y)=(1,0,-1)$$
$$\vec r_y(x,y)=(0,1,0)$$

V katerem vrstnem redu imamo mešani produkt? $\vec n=\vec r_x\times\vec r_y$

[Figure: ellipse with r_x (towards the viewer), r_y (to the right) and the normal n up, showing n = r_x × r_y.]

$$(\operatorname{rot}\vec V,\vec r_x,\vec r_y)=\begin{vmatrix}-2&-2&-2\\1&0&-1\\0&1&0\end{vmatrix}=-1\begin{vmatrix}-2&-2\\1&-1\end{vmatrix}=-(2+2)=-4$$

## p2
$$\Rightarrow \oint_C\vec V\cdot d\vec r=\iint_D(\operatorname{rot}\vec V,\vec r_x,\vec r_y)\,dx\,dy=\iint_D(-4)\,dx\,dy\overset{*}{=}$$

$D$ je projekcija naše elipse na $xy$ ravnino, to je $x^2+y^2\le a^2$.

[Figure: disc D with centre at the origin and radius a in the xy plane.]

$$=\int_0^{2\pi}d\varphi\int_0^a(-4)\cdot r\,dr=\int_0^{2\pi}-4\cdot\frac{r^2}{2}\Big|_0^a\,d\varphi=\int_0^{2\pi}-2a^2\,d\varphi=-2a^2\varphi\Big|_0^{2\pi}=\boxed{-4\pi a^2}$$

(faktor $r$ je Jacobijeva determinanta $J$)

ali: $-4\iint_D dx\,dy=-4\cdot pl_D=-4\pi a^2$

**Opomba:** (in enako recimo pri primeru c uporabe Gaussovega izreka) če $S$ parametriziramo s pol. koordinatam

$$\vec s=(r\cos\varphi,\ r\sin\varphi,\ a-r\cos\varphi),\qquad 0\le\varphi\le2\pi,\quad 0\le r\le a\qquad(z=a-x)$$

[Figure: ellipse with s_r pointing outwards, s_φ along the ellipse and the normal n.]

$$\vec n=\vec s_r\times\vec s_\varphi$$
$$(\operatorname{rot}\vec V,\vec s_r,\vec s_\varphi)=\dots=-4r$$
$$\oint_C\vec V\,d\vec r=\iint_D(\operatorname{rot}\vec V,\vec s_r,\vec s_\varphi)\,dr\,d\varphi=\int_0^{2\pi}d\varphi\int_0^a(-4r)\,dr$$

tukaj ni dodatnih novih koord.!

**b)** $\int_C(y^2-z^2)\,dx+(z^2-x^2)\,dy+(x^2-y^2)\,dz$

$C$: presek površine kocke $0\le x,y,z\le a$ z ravnino $x+y+z=\frac32a$, orientirano v smeri urinega kazalca, ko gledamo iz izhodišča.

[Figure: cube with side a; the plane meets the axes at 3a/2 each; the intersection C is a red hexagon through the midpoints of six cube edges, its sides numbered 1 to 6 (1 in the bottom face z=0, 2 in y=a, 3 in x=0, 4 in the top face z=a, 5 in y=0, 6 in x=a), run in the order 1, 2, 3, 4, 5, 6. Normal n points away from the origin; r_x and r_y are drawn in the plane, n = r_x × r_y.]

$T(a,?,0)$: $x+y+z=\frac32a\Rightarrow\ ?=\frac a2$

[Figure: two sheets of paper with a circular arrow, "list obrnemo": a clockwise arrow becomes counter-clockwise when the sheet is turned over.]

Če bi to reševali po def. kriv. int. 2. vrste, bi ta $C$ razdelili na 6 daljic, torej bi dobili 6 kriv. int.

## p3
Zato raje Stokesov izrek ($C$ zaključena!). Za $S$ vzamemo kar del ravnine $x+y+z=\frac32a$.

$$\vec V=(\underbrace{y^2-z^2}_{P},\underbrace{z^2-x^2}_{Q},\underbrace{x^2-y^2}_{R})$$
$$\operatorname{rot}\vec V=(R_y-Q_z,\,P_z-R_x,\,Q_x-P_y)=(-2y-2z,\,-2z-2x,\,-2x-2y)=-2(y+z,\,z+x,\,x+y)$$

param. $S$:
$$\vec r(x,y)=(x,y,\tfrac32a-x-y)$$
$$\vec r_x=(1,0,-1)$$
$$\vec r_y=(0,1,-1)$$

$(\operatorname{rot}\vec V,\vec r_x,\vec r_y)$

$\operatorname{rot}\vec V$ na $S$:
$$-2(y+\tfrac32a-x-y,\ \tfrac32a-x-y+x,\ x+y)=-2(\tfrac32a-x,\ \tfrac32a-y,\ x+y)$$

na $S$ (vrstni red vidimo na skici!):
$$(\operatorname{rot}\vec V,\vec r_x,\vec r_y)=-2\begin{vmatrix}\frac32a-x&\frac32a-y&x+y\\1&0&-1\\0&1&-1\end{vmatrix}$$
$$=-2\left(0+0+(x+y)-0-(-(\tfrac32a-y))-(-(\tfrac32a-x))\right)$$
$$=-2(x+y+\tfrac32a-y+\tfrac32a-x)=-2\cdot3a=-6a$$

Torej
$$\oint_C\vec V\cdot d\vec r=\iint_D(-6a)\,dx\,dy\overset{*}{=}$$

$D$ je projekcija našega 6-kotnika na $xy$ ravnino.

[Figure: D in the xy plane: the square [0,a]×[0,a] without two corner triangles, at (0,0) and at (a,a), each with legs a/2. Vertices (a/2,0), (a,0), (a,a/2), (a/2,a), (0,a), (0,a/2). Sides numbered: 1 cut corner at (a,a), 2 top, 3 left, 4 cut corner at the origin, 5 bottom, 6 right.]

## p4
$$\overset{*}{=}-6a\iint_D dx\,dy=-6a\cdot pl_D=-6a\left(a^2-\left(\tfrac a2\right)^2\right)$$

[Figure: area of D = full square a² minus the two corner triangles, which together make (a/2)².]

$$=-6a\left(a^2-\frac{a^2}{4}\right)=-6a\,\frac{3a^2}{4}=\boxed{-\frac{9a^3}{2}}$$

**Domače naloge**

**c)** $\int_C x\,dx+(x+y)\,dy+(x+y+z)\,dz$

$C$: $x=a\sin t,\ y=a\cos t,\ z=a(\sin t+\cos t)$; $t:0\dots2\pi$

pomoč: ugotovite "lego" te krivulje

R: $z=x+y$, $-\pi a^2$

**d)** $\int_C\vec V\cdot d\vec r$, $\vec V=(y^2,z^2,x^2)$

$C$: stranice trikotnika $T_1(1,0,0)\to T_2(0,1,0)\to T_3(0,0,1)\ (\to T_1)$

R: $-1$

## p5
# Gaussov izrek

> $$\iint_S\vec V\cdot d\vec S=\iiint_W\operatorname{div}\vec V\,dx\,dy\,dz$$
> $S$ zaključena ploskev, ki je rob območja $W$, usmerjena iz telesa ven.

Torej: Pretok vektorskega polja $\vec V$ skozi zaključeno ploskev $S$ lahko izračunamo s trojnim integralom divergence $\vec V$ po celotnem telesu, katerega rob je $S$.

**Naloga:** Integrale izračunajte s pomočjo Gaussovega izreka.

**a)** $\iint_S xz\,dy\,dz+x^2y\,dz\,dx+y^2z\,dx\,dy$

$S$: zunanja stran površine telesa
$$x^2+y^2\le1,\quad x\ge0,\ y\ge0,\quad 0\le z\le x^2+y^2$$

- $x^2+y^2\le1$: znotraj valja
- $x\ge0,\ y\ge0,\ 0\le z$: 1. oktant
- $z\le x^2+y^2$: pod paraboloidom $z=x^2+y^2$

[Figure: the solid in the first octant: quarter of the cylinder of radius 1 (1 marked on the x and y axes), closed below by z=0 and above by the paraboloid z=x²+y².]

op: če bi šli po def. pl. int. 2. vrste, bi morali ploskev $S$ razdeliti na 5 ploskev ($\Rightarrow$ 5 plosk. int. 2. vrste)

Ker je $S$ zaključena, uporabimo Gaussov izrek:
$$\iint_S\vec V\cdot d\vec S=\iiint_W\operatorname{div}\vec V\,dx\,dy\,dz$$
$$\vec V=(\underbrace{xz}_{P},\underbrace{x^2y}_{Q},\underbrace{y^2z}_{R})$$
$$\operatorname{div}\vec V=P_x+Q_y+R_z=z+x^2+y^2$$

Gauss: $$\iint_S\vec V\,d\vec S=\iiint_W(z+x^2+y^2)\,dx\,dy\,dz$$

## p6
Uvedemo cilindrične koordinate:

[Figure: proj. na xy: quarter disc of radius 1 in the first quadrant.]

$$\int_0^{\pi/2}d\varphi\int_0^1dr\int_0^{r^2}(z+r^2)\cdot r\,dz$$

- zgornja meja $r^2$: zg. ploskev $z=x^2+y^2$
- spodnja meja $0$: sp. ploskev
- $(z+r^2)$: $\operatorname{div}\vec V$; $r$: $J$

$$=\int_0^{\pi/2}d\varphi\int_0^1\left(r\cdot\frac{r^4}{2}+r^3\cdot r^2\right)dr=\int_0^{\pi/2}\left(\frac1{12}+\frac16\right)d\varphi=\frac3{12}\cdot\frac\pi2=\boxed{\frac\pi8}$$

**b) Domača naloga:** $\iint_S xz\,dy\,dz+xy\,dz\,dx+yz\,dx\,dy$

$S$: zunanja stran površine telesa $x^2+y^2\le R^2,\ x\ge0,\ y\ge0,\ 0\le z\le H$

Reš: $R^2\pi\left(\frac23R+\frac\pi8H\right)$

[Transcriber's note: the scan says R²π(...), but the calculation gives R²H(2R/3 + πH/8), so the π in front is probably a slip for H.]

**c) Domača naloga:** $\iint_S\vec V\cdot d\vec S$

$\vec V=(x^3,y^3,z^3)$, $S$: zunanja stran $x^2+y^2+z^2=a^2$ ($a>0$)

Reš: $\frac{12}5\pi a^5$

nadaljevanje naslednjič...
