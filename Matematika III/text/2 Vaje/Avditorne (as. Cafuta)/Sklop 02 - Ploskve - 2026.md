<!-- transcribed from the scan -->

## p1

# Sklop 02: Analitična geometrija - Ploskve

# PLOSKVE

- $F(x,y,z)=0$
- $z=f(x,y)$ ali $x=f(y,z)$ ali $y=f(x,z)$
- $\vec r(u,v)=(x(u,v),\,y(u,v),\,z(u,v))$ (dva parametra)

**Koordinatne krivulje:** $\vec r(C,v)$ (pri $u=C$) ali $\vec r(u,D)$ (pri $v=D$); $C,D$ konst.

[Figure: grid of two families of curves on a surface, $u=C$ green and $v=D$ orange.]

neka mreža krivulj na ploskvi - občutek o obliki ploskve!

### Kratek pregled (nekaterih večkrat uporabljenih) ploskev

**(Plašč) VALJA:** $x^2+y^2=a^2$

$x=a\cos\varphi,\ y=a\sin\varphi,\ z=z$
$$\vec r(\varphi,z)=(a\cos\varphi,\,a\sin\varphi,\,z)$$
[Figure: cylinder; curves $\varphi=C$ are vertical lines, $z=D$ are horizontal circles.]

**PARABOLOID:** $z=x^2+y^2$

$x=r\cos\varphi,\ y=r\sin\varphi,\ z=r^2$
$$\vec s(r,\varphi)=(r\cos\varphi,\,r\sin\varphi,\,r^2)$$
[Figure: paraboloid opening upwards; for every $\varphi$ the profile in the $r,z$ plane is a parabola. Curves $r=C$ are horizontal circles, $\varphi=D$ are parabola arcs from the vertex.]

**STOŽEC:** $z=\sqrt{x^2+y^2}$

$x=r\cos\varphi,\ y=r\sin\varphi,\ z=r$
$$\vec s(r,\varphi)=(r\cos\varphi,\,r\sin\varphi,\,r)$$
[Figure: cone opening upwards; for every $\varphi$ the profile in the $r,z$ plane is the line $z=r$. Curves $r=C$ are horizontal circles, $\varphi=D$ are straight lines from the apex.]

## p2

**DVA STOŽCA:** $z^2=x^2+y^2\Rightarrow z=\sqrt{x^2+y^2}$ ALI $z=-\sqrt{x^2+y^2}$

[Figure: double cone with a common apex.]

**Sfera:** $x^2+y^2+z^2=R^2$
$$\vec r(\varphi,\vartheta)=(R\cos\varphi\sin\vartheta,\,R\sin\varphi\sin\vartheta,\,R\cos\vartheta)$$
[Figure: sphere; curves $\varphi=C$ are meridians, $\vartheta=D$ are parallels.]

**RAVNINA:** $ax+by+cz=d$
$$\vec r(x,y)=\left(x,\,y,\,\tfrac1c(d-ax-by)\right)$$
[Figure: plane with a grid of straight lines $x=C$ and $y=D$.]

**Naloga:** Dano ploskev zapišite v parametrični obliki:

**a)** $y=x^2$ (paraboličen valj)

[Figure: parabolic cylinder along the z-axis, over the parabola $y=x^2$ in the xy-plane.]

$$\underline{\underline{\vec r(x,z)=(x,\,x^2,\,z)}}$$

**b)** $x^2+y^2=R^2+2x-1,\quad 0\le z\le H,\quad R>0$

$x^2-2x+y^2=R^2-1$
$(x-1)^2-1+y^2=R^2-1$
$(x-1)^2+y^2=R^2$

[Figure: circle in the xy-plane with centre S at $x=1$, $y=0$ and radius R; vertical cylinder over it, up to height H.]

$x=R\cos\varphi+1$
$y=R\sin\varphi$
$z=z$

$$\underline{\underline{\vec r(\varphi,z)=(R\cos\varphi+1,\,R\sin\varphi,\,z),\quad 0\le\varphi<2\pi,\ 0\le z\le H}}$$

## p3

**Naloga:** Naj bo $\vec r(u,v)=(u\cos v,\,u\sin v,\,\sqrt{a^2-u^2}),\ 0\le u\le a,\ 0\le v<2\pi$. Zapišite enačbo te ploskve v kartezičnih koordinatah. Ugotovite obliko ploskve. Kaj so koordinatne krivulje?

$x=u\cos v,\ y=u\sin v,\ z=\sqrt{a^2-u^2}$

$x^2+y^2=u^2$ (vstavimo v $z$)

$$\Rightarrow\underline{\underline{z=\sqrt{a^2-(x^2+y^2)}}}\quad/^2$$

$z^2=a^2-x^2-y^2$

$$\boxed{z\ge0,\ x^2+y^2+z^2=a^2}\quad\text{zg. polovica sfere!}$$

koord. krivulje:

$u=C$: $\vec r(C,v)=(\underbrace{C\cos v,\,C\sin v}_{\text{krožnica }R=C},\,\underbrace{\sqrt{a^2-C^2}}_{\text{konst.}})$, krožnice z $R=C$ na višini $z=\sqrt{a^2-C^2}$

$v=D$: $\vec r(u,D)=(u\cos D,\,u\sin D,\,\sqrt{a^2-u^2})$

[Figure: upper hemisphere; curves $u=C$ are horizontal circles, $v=D$ are arcs from the top to the rim.]

**Naloga:** Izračunajte kot, pod katerim se sekajo koordinatne krivulje na ploskvi $\vec r(u,v)=(u\sin v,\,u\cos v,\,v)$.

[Figure: surface with two crossing coordinate curves and their tangent vectors $\dot{\vec r}_1$, $\dot{\vec r}_2$ at the intersection.]

$\vec r_1(C,v)=(C\sin v,\,C\cos v,\,v)$
$\vec r_2(u,D)=(u\sin D,\,u\cos D,\,D)$
$\dot{\vec r}_1(C,v)=(C\cos v,\,-C\sin v,\,1)$
$\dot{\vec r}_2(u,D)=(\sin D,\,\cos D,\,0)$

presečišče:
- v splošnem $\vec r_1=\vec r_2$
- v primeru samih koord. krivulj: $u=C$ & $v=D$

## p4

(nadaljevanje)

$\vec e_1=\dot{\vec r}_1(C,D)=(C\cos D,\,-C\sin D,\,1)$
$\vec e_2=\dot{\vec r}_2(C,D)=(\sin D,\,\cos D,\,0)$

$$\boxed{\cos\varphi=\frac{\vec e_1\cdot\vec e_2}{|\vec e_1||\vec e_2|}}$$

$$\cos\varphi=\frac{C\sin D\cos D-C\sin D\cos D+0}{\dots}=0\;\Rightarrow\;\underline{\underline{\varphi=\frac\pi2}}$$

**Domača naloga:** Izračunajte kot med krivuljo $\vec r_1(t)=(\cos^2t,\,\sin t\cos t,\,\sin t)$ in koordinatno krivuljo $u=0$ ploskve $\vec r_2(u,v)=(\cos u\cos v,\,\sin u\cos v,\,\sin v)$.
Namig: pazite na periode kotnih funkcij! več presečišč?
R: $\frac\pi4$ in $\frac\pi2$

### Tangentna ravnina in normalna premica

normala ploskve:
- $F(x,y,z)=0$: $\vec n=(F_x,\,F_y,\,F_z)$
- $z=f(x,y)$: $\vec n=(z_x,\,z_y,\,-1)$
- $\vec r(u,v)$: $\vec n=\vec r_u\times\vec r_v$

tangentna ravnina: $\vec n_{\text{ravnine}}=\vec n_{\text{ploskve}}$

normalna premica: $\vec e=\vec n_{\text{ploskve}}$

**Naloga:** Zapišite enačbi tangentne ravnine in normalne premice na dano ploskev v dani točki.

**a)** $2^{\frac xz}+2^{\frac yz}=8,\quad T(2,2,1)$

$F=2^{\frac xz}+2^{\frac yz}-8\Rightarrow\vec n=(F_x,\,F_y,\,F_z)$

## p5

(nadaljevanje a)

Pravili: $f(g(x))'=f'(g(x))\cdot g'(x)$, $(a^x)'=a^x\cdot\log a$

$$F_x=2^{\frac xz}\cdot\log2\cdot\frac1z\qquad\left[\tfrac1z=\tfrac{\partial(x/z)}{\partial x}\right]$$

$$F_y=2^{\frac yz}\cdot\log2\cdot\frac1z\qquad\left[\tfrac1z=\tfrac{\partial(y/z)}{\partial y}\right]$$

$$F_z=2^{\frac xz}\cdot\log2\cdot\left(-\frac x{z^2}\right)+2^{\frac yz}\log2\cdot\left(-\frac y{z^2}\right)\qquad\left[-\tfrac x{z^2}=\tfrac{\partial(x/z)}{\partial z},\ -\tfrac y{z^2}=\tfrac{\partial(y/z)}{\partial z}\right]$$

$$\vec n(2,2,1)=\left(2^{\frac21}\log2\cdot\tfrac11,\;2^{\frac21}\log2\cdot\tfrac11,\;2^{\frac21}\log2\cdot\left(-\tfrac21\right)+2^{\frac21}\log2\left(-\tfrac21\right)\right)$$

$$=(4\log2,\,4\log2,\,-16\log2)=4\log2\,(1,1,-4)$$

lahko kar $\vec n_R=(1,1,-4)$

tangentna ravnina: $\vec n=(1,1,-4)$, $1\cdot x+1\cdot y-4\cdot z=d$
vstavimo T: $2+2-4=d\Rightarrow\underline{d=0}$

$$\underline{\underline{x+y-4z=0}}$$

normalna premica: $\vec e=(1,1,-4)$

$$\vec r(t)=\underbrace{(2,2,1)}_{\text{točka}}+t\underbrace{(1,1,-4)}_{\text{sm. vektor}}$$

ALI:

$$\frac{x-2}1=\frac{y-2}1=\frac{z-1}{-4}$$

**b)** $z=\operatorname{arctg}\frac yx,\quad T\left(1,1,\frac\pi4\right)$

$\vec n=(z_x,\,z_y,\,-1)$:

$$z_x=\frac1{1+\left(\frac yx\right)^2}\cdot\left(-\frac y{x^2}\right)=\frac{-y}{x^2+y^2}\qquad\left[-\tfrac y{x^2}=\tfrac{\partial(y/x)}{\partial x}\right]$$

$$z_y=\frac1{1+\left(\frac yx\right)^2}\cdot\left(\frac1x\right)\overset{\cdot x}{\underset{\cdot x}{=}}\frac x{x^2+y^2}\qquad\left[\tfrac1x=\tfrac{\partial(y/x)}{\partial y}\right]$$

$$\vec n\left(1,1,\tfrac\pi4\right)=\left(-\tfrac12,\,\tfrac12,\,-1\right)=-\tfrac12\,\underline{(1,-1,2)}$$

## p6

(nadaljevanje b)

tang. ravnina: $\vec n=(1,-1,2)$: $x-y+2z=d$
T: $1-1+2\cdot\frac\pi4=d\Rightarrow\underline{d=\frac\pi2}$

$$\underline{\underline{x-y+2z=\tfrac\pi2}}$$

normalna premica: $\vec e=(1,-1,2)$:

$$\underline{\underline{\vec r(t)=\left(1,1,\tfrac\pi4\right)+t\cdot(1,-1,2)}}$$

**c)** $\vec r(u,v)=(u^2+v^2,\,u-v,\,4uv),\quad T(5,3,-8)$

$\vec n=\vec r_u\times\vec r_v$
$\vec r_u=(2u,\,1,\,4v),\quad\vec r_v=(2v,\,-1,\,4u)$

T: $u^2+v^2=5$ & $u-v=3$ & $4uv=-8$

$u=2,\ v=-1$ ALI $u=1,\ v=-2$ (drugo: D.N.)

$\vec r_u(2,-1)=(4,1,-4)$
$\vec r_v(2,-1)=(-2,-1,8)$

$$\vec n(T)=\vec r_u(2,-1)\times\vec r_v(2,-1)=\begin{vmatrix}\vec i&\vec j&\vec k\\4&1&-4\\-2&-1&8\end{vmatrix}$$

$$=(1\cdot8-(-4)(-1),\;-(4\cdot8-(-4)(-2)),\;4\cdot(-1)-1\cdot(-2))$$

$$=(4,-24,-2)=2\,\underline{(2,-12,-1)}$$

tang. ravnina: $\vec n=(2,-12,-1)$, $2x-12y-z=d$
T: $2\cdot5-12\cdot3-(-8)=d$
$d=-18$

$$\underline{\underline{2x-12y-z=-18}}$$

normalna premica: $\vec e=(2,-12,-1)$

$$\underline{\underline{\vec r(t)=(5,3,-8)+t\cdot(2,-12,-1)}}$$

## p7

**Naloga:** Poiščite tiste tangentne ravnine ploskve $x^2+2y^2+z^2=1$, ki so vzporedne ravnini $x-y+2z=0$.

$\vec n_R=(1,-1,2)$
$\vec n_P=(2x,\,4y,\,2z)$

~~$x=\frac12,\ y=-\frac14,\ z=1$~~ (prečrtano; če bi normali kar izenačili) ??? NE LEŽI NA PLOSKVI?

$$\boxed{\Sigma_T\parallel\Sigma\iff\vec n_P\parallel\vec n_R\;=\;\vec n_P=k\cdot\vec n_R}\quad(k\ \text{!!!})$$

$(2x,4y,2z)=k(1,-1,2)$

$2x=k$ & $4y=-k$ & $2z=2k$ & $x^2+2y^2+z^2=1$ (ker iskana točka leži na ploskvi)

$x=\frac k2,\ y=-\frac k4,\ z=k$

$$\frac{k^2}4+2\cdot\left(\frac{k^2}{16}\right)+k^2=1\quad/\cdot8$$

$$2k^2+k^2+8k^2=8\Rightarrow k^2=\frac8{11}\Rightarrow k_{1,2}=\pm\sqrt{\frac8{11}}$$

[Figure: ellipse with two parallel dashed tangents at opposite points $T_1$ and $T_2$, both parallel to the given plane, drawn as a line at the side.]

$k_1=\sqrt{\frac8{11}},\quad k_2=-\sqrt{\frac8{11}}$

$k_1$: $x=\sqrt{\frac2{11}},\ y=-\frac1{\sqrt{22}},\ z=\sqrt{\frac8{11}}=\frac{2\sqrt2}{\sqrt{11}}$, dobimo $T_1$

$k_2$: $x=-\sqrt{\frac2{11}},\ y=\frac1{\sqrt{22}},\ z=-\frac{2\sqrt2}{\sqrt{11}}$, dobimo $T_2$

$\vec n=(1,-1,2)$
$x-y+2z=d$

## p8

(nadaljevanje)

$T_1$: $\sqrt{\frac2{11}}+\frac1{\sqrt{22}}+\frac{4\sqrt2}{\sqrt{11}}=d$

$$d=\frac{2+1+8}{\sqrt{22}}=\frac{11}{\sqrt{22}}=\sqrt{\frac{11}2}$$

$T_2$: $d=-\sqrt{\frac{11}2}$

$$\underline{\underline{x-y+2z=\sqrt{\tfrac{11}2}}},\qquad\underline{\underline{x-y+2z=-\sqrt{\tfrac{11}2}}}$$

**Domača naloga:** Poiščite enačbo tangentne ravnine na dano ploskev, ki je vzporedna dani ravnini.

**a)** ploskev: $x^2+2y^2+3z^2=21$
ravnina: $x+4y+6z=0$
R: $x+4y+6z=\pm21$

**b)** ploskev: $\vec r(u,v)=\left(uv,\,\frac uv,\,\frac1{u^2}\right)$
ravnina: $x+y+z=0$
R: $x+y+z=3$

**Domača naloga:** Vzemimo krivuljo

$$\vec r(t)=(-\sin t,\,t,\,-\cos t)$$

in tisti del ploskve

$$\vec r(u,v)=(u\sin v,\,-u-1,\,u\cos v),$$

kjer je $u<0$.

a) Izračunajte presečišče med $\vec r(t)$ in $\vec r(u,v)$.
b) Izračunajte kot, pod katerim $\vec r(t)$ seka $\vec r(u,v)$.

Rešitev: $T(0,0,-1),\quad\varphi=\frac\pi2-\frac\pi3=\frac\pi6$
