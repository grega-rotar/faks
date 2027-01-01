<!-- transcribed from the scan -->
## p1
# Repetitorij 1 - Analitična geometrija

četrtek, 05. november 2026

**(zbirka) f)** presečišče sfere $x^2+y^2+z^2=R^2$ z valjem $x^2+y^2=Rx$ v zgornjem polprostoru $z\ge0$

$x^2+y^2+z^2=R^2$ sfere $S(0,0,0)$, radij $R$

$x^2+y^2=Rx$ plašč prestavljenega valja

$$x^2-Rx+y^2=0$$
$$\left(x-\tfrac R2\right)^2-\tfrac{R^2}4+y^2=0$$
$$\left(x-\tfrac R2\right)^2+y^2=\tfrac{R^2}4\qquad S\left(\tfrac R2,0\right),\ \text{radij}=\tfrac R2$$

[Figure: 3D sketch of the sphere and the shifted cylinder; the intersection curve is red, its projection to the xy plane blue.]

Pogled od zgoraj (tj. projekcija na $xy$-ravnino)

[Figure: circle of radius R around the origin (sfera) and inside it a smaller circle with centre (R/2, 0) that passes through (0,0) and (R,0).]

Projekcija naše krivulje, ki je presečišče, na $xy$ ravnino je $x^2+y^2=Rx$ oz. $\left(x-\frac R2\right)^2+y^2=\frac{R^2}4$.

**Varianta 1:** primer za splošne premaknjene krožnice: uporabimo premaknjene polarne koordinate

$$x=\tfrac R2\cos\varphi+\tfrac R2$$
$$y=\tfrac R2\sin\varphi+0$$

(faktor $\frac R2$ je radij, prišteto $\left(\frac R2,0\right)$ je središče)

Kaj pa $z$ koordinata? To pa določa sfera:
$$x^2+y^2+z^2=R^2$$
$$z=\pm\sqrt{R^2-x^2-y^2}$$

## p2
ali $+$ ali $-$? $+$, ker je tako v tekstu naloge

$$z=\sqrt{R^2-\left(\tfrac R2\cos\varphi+\tfrac R2\right)^2-\left(\tfrac R2\sin\varphi\right)^2}=\dots$$
$$\varphi\in[0,2\pi)$$

[Figure: the shifted circle with rays from its own centre; φ is measured at the centre of the circle.]

**Varianta 2:** ko je krožnica premaknjena tako, da se ravno dotika izhodišča. V takem primeru lahko uporabimo tudi "nepremaknjene" polarne koordinate.

$$x=r\cos\varphi,\quad y=r\sin\varphi,\qquad \varphi\in\left[-\tfrac\pi2,\tfrac\pi2\right)$$

[Figure: the same circle with rays from the origin, which lies on the circle; φ is measured at the origin.]

$$x^2+y^2=Rx$$
$$r^2=R\cdot r\cos\varphi\quad/:r$$
$$r=R\cos\varphi$$

$$x=R\cos\varphi\cos\varphi,\qquad y=R\cos\varphi\sin\varphi$$
$$z=+\sqrt{R^2-x^2-y^2}=\sqrt{R^2-R\cdot R\cos^2\varphi}\qquad(-(x^2+y^2)=-Rx)$$
$$=\sqrt{R^2(1-\cos^2\varphi)}=\sqrt{R^2\sin^2\varphi}=R|\sin\varphi|$$

## p3
$$\boxed{\vec s(\varphi)=(R\cos^2\varphi,\ R\cos\varphi\sin\varphi,\ R|\sin\varphi|),\quad\varphi\in\left[-\tfrac\pi2,\tfrac\pi2\right)}$$

## p4
**kol. 2014**

**1.** Dve mravljici tekmujeta, katera bo prva prehodila pot od točke $A(0,2,1)$ do točke $B(1,1,1)$, pri čemer gre prva po krivulji
$$\vec r(u)=(2\sin u\cos u,\ 2\cos^2u,\ 1)$$
s hitrostjo $v_1=15\,\frac{mm}{s}$, druga pa po premici od $A$ do $B$ s hitrostjo $v_2=10\sqrt2\,\frac{mm}{s}$, kjer je enota v koordinatnem sistemu dolga $1m$.

(a) Utemeljite, katera je zmagovalka.

(b) Izračunajte, s kakšno (enakomerno) hitrostjo bi se morala gibati trenutna poraženka, da bi na cilj prispeli istočasno?

**a)** zmaga tista, ki porabi manj časa.
$$t=\frac sv$$
potrebuje obe dolžini poti.
$$\boxed{s=\int_{t_A}^{t_B}\sqrt{\dot x^2+\dot y^2+\dot z^2}\,dt}$$

prva mravljica:
$$\vec r(u)=(\sin(2u),\ 2\cos^2u,\ 1)$$
$$\dot{\vec r}(u)=(\cos(2u)\cdot2,\ 2\cdot2\cos u(-\sin u),\ 0)$$
$$\dot{\vec r}(u)=(2\cos(2u),\ -2\sin(2u),\ 0)$$
$$\dot x^2+\dot y^2+\dot z^2=4\cos^2(2u)+4\sin^2(2u)+0=4$$
$$s_1=\int_{u_A}^{u_B}\sqrt4\,du,\qquad u_A,u_B=?$$

Kakšen mora biti $u$ v $\vec r(u)$, da dobimo $A$ (oz. $B$): $\sin(2u_A)=0$ & $2\cos^2(u_A)=2$ & $1=1$ ✓ $\Rightarrow u_A=0$

$$u_A=0,\quad u_B=\tfrac\pi4$$

Torej
$$s_1=\int_0^{\pi/4}2\,du=2u\Big|_0^{\pi/4}=2\left(\tfrac\pi4-0\right)=\tfrac\pi2$$
$$\boxed{s_1=\tfrac\pi2\,m}$$

## p5
druga mravljica:
- lahko analogno prvi mravlji (parametriziramo daljico, ...)
- krajše:
$$s_2=|\overrightarrow{AB}|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}=\sqrt{1^2+1^2+0^2}=\sqrt2$$
$$\boxed{s_2=\sqrt2\,m}$$

Torej, kakšna sta časa?
$$t_1=\frac{s_1}{v_1}=\frac{\frac\pi2\,m}{15\,\frac{mm}s}=\frac{1000\pi}{2\cdot15}\,s=\frac{100\pi}3\,s$$
$$t_2=\frac{s_2}{v_2}=\frac{\sqrt2\,m}{10\sqrt2\,\frac{mm}s}=\frac{1000}{10}\,s=100\,s$$

Ker $\pi>3$, je $\frac{100\pi}3>100$, torej $t_1>t_2$ in je zato **zmagovalka druga mravljica**.

**b)** poraženka je prva mravljica. Da bosta istočasno na cilju, morata porabiti enak čas, torej $100\,s$. Dolžina poti prve mravljice je bila $\frac\pi2\,m$. Njena (enakomerna) hitrost bi torej morala biti
$$v=\frac st=\frac{\frac\pi2\,m}{100\,s}=\frac{\frac\pi2\cdot1000\,mm}{100\,s}$$
$$\boxed{v=5\pi\,\tfrac{mm}s}$$

## p6
**izpit 26.1.2018**

**1.** [10T] Pokažite, da je
$$\vec r(t)=\left(\frac{\sqrt2}2t,\ \frac{\sqrt{(t+1)^3}}3,\ -\frac{\sqrt{(1-t)^3}}3\right)$$
naravna parametrizacija.
Kolikšna je dolžina te krivulje od točke $T_1\left(-\frac{\sqrt2}2,0,\frac{2\sqrt2}3\right)$ do točke $T_2\left(\frac{\sqrt2}2,\frac{2\sqrt2}3,0\right)$?

[Transcriber's note: r(-1) has third coordinate -2√2/3, but the scan prints T_1 with +2√2/3; probably a sign slip in the problem.]

**a)** naravna parametrizacija: $|\dot{\vec r}(t)|=1$
$$\dot{\vec r}(t)=\left(\tfrac{\sqrt2}2,\ \tfrac13\cdot\tfrac32(t+1)^{\frac32-1}\cdot1,\ -\tfrac13\cdot\tfrac32(1-t)^{\frac32-1}\cdot(-1)\right)$$
$$|\dot{\vec r}(t)|=\sqrt{\dot x^2+\dot y^2+\dot z^2}\quad/^2$$
$$|\dot{\vec r}(t)|^2=\tfrac24+\tfrac14(t+1)^1+\tfrac14(1-t)^1=\tfrac12+\tfrac14t+\tfrac14+\tfrac14-\tfrac14t=1\quad\text{res je }1\ ✓$$

**b)** za naravno parametrizacijo velja: dolžina loka krivulje med $A$ in $B$ je kar $|s_B-s_A|$.
$$t_1=-1,\quad t_2=1$$
$$s=|1-(-1)|=\underline{\underline2}$$

## p7
**kol. 2006**

**1.** a) Izračunaj tangentno premico $t$ na krivuljo
$$y=x^2+1,\quad z=y+3$$
v točki $T(1,2,5)$.

b) Izračunaj presečišče (dotikališče) $S$ med tangentno premico $t$ in ploskvijo
$$\Sigma:\ x^2-12x-y^2+z^2-9=0.$$

c) Izračunaj tangentno ravnino na ploskev $\Sigma$ v omenjenem presečišču $S$ in kot med normalo te tangentne ravnine in tangentno premico $t$.

**a)**
$$x=t$$
$$y=x^2+1=t^2+1$$
$$z=y+3=t^2+1+3=t^2+4$$
$$\vec r(t)=(t,\ t^2+1,\ t^2+4)$$
$$\dot{\vec r}(t)=(1,2t,2t)$$
v točki $T(1,2,5)$ ... $t_T=1$
$$\vec e=\dot{\vec r}(1)=(1,2,2)$$
$$\boxed{\vec r_T(t)=(1,2,5)+t(1,2,2)}$$
($(1,2,5)$ točka, $(1,2,2)$ sm. vektor)

**b)**
$$x=1+t,\quad y=2+2t,\quad z=5+2t$$
krivulja - to vstavimo v ploskev!
$$(1+t)^2-12(1+t)-(2+2t)^2+(5+2t)^2-9=0$$
$$\vdots$$

## p8
$$t^2+2t+1=0$$
$$(t+1)^2=0\Rightarrow t_{1,2}=-1$$

naša točka: v krivuljo vstavimo dobljeni $t$
$$\vec r_T(-1)=(1,2,5)+(-1)(1,2,2)=(0,0,3)$$
$$\boxed{S(0,0,3)}$$

**c)** Možnosti za $\vec n$:
- $(F_x,F_y,F_z)$ ← v nalogi je ta primer
- $(z_x,z_y,-1)$
- $\vec r_u\times\vec r_v$

$$\vec n=(2x-12,\ -2y,\ 2z)$$
$$\vec n(S)=\vec n(0,0,3)=(-12,0,6)=-6(2,0,-1)$$
lahko vzamemo $(2,0,-1)$ za $\vec n$

$ax+by+cz=d$, kjer $\vec n=(a,b,c)$
$$2x+0y-z=d$$
vstavimo $S(0,0,3)$: $0+0-3=d$
$$\Rightarrow\boxed{2x-z=-3}$$

kot med $\vec n$ in tang. premico ($\to\vec e$)

## p9
$$\vec n=(2,0,-1),\qquad\vec e=(1,2,2)$$
$$\cos\varphi=\frac{\vec n\cdot\vec e}{|\vec n||\vec e|}=\frac{2+0-2}{\dots}=0$$
$$\boxed{\varphi=\tfrac\pi2}$$

## p10
**kol. 2002, 3b**

$$\vec r=\left(2\cos\phi,\ \sqrt2\sin\phi,\ 5-\cos(2\phi)\right)$$
Poišči točko na dani krivulji s pozitivno $x$ komponento, v kateri je tangenta na to krivuljo pravokotna na normalo ploskve $e^{\frac xz}+e^yx^2=1$ točki $T_1(0,2,1)$.

[Figure: left, a curve with its tangent vector e; right, a surface with normal n at T_1 and the vector e perpendicular to it.]

$$\boxed{\vec e\perp\vec n\Leftrightarrow\vec e\cdot\vec n=0}$$

$$\vec e=\dot{\vec r}(\varphi)=(-2\sin\varphi,\ \sqrt2\cos\varphi,\ -(-\sin(2\varphi))\cdot2)$$
$$\vec n=(F_x,F_y,F_z)=\left(e^{\frac xz}\cdot\tfrac1z+2x\cdot e^y,\ e^y\cdot x^2,\ e^{\frac xz}\cdot\left(-\tfrac x{z^2}\right)\right)$$
$$\vec n(T_1)=\vec n(0,2,1)=(1+0,\ 0,\ 1\cdot0)=(1,0,0)$$

želimo $\vec e\cdot\vec n=0$:
$$-2\sin\varphi+0+0=0$$
$$\sin\varphi=0$$
$$\Rightarrow\varphi_1=0,\quad\varphi_2=\pi$$

tekst pravi "s pozitivno $x$ komponento", torej $2\cos\varphi>0$
- $\varphi_1=0$: $2\cos0=2\cdot1=2>0$ ✓
- $\varphi_2=\pi$: $2\cos\pi=2\cdot(-1)=-2\not>0$

torej vzamemo $\varphi_1=0$.

točka: $\vec r(0)=(2,0,4)$
$$\boxed{T(2,0,4)}$$

## p11
**kol. 2007**

**1.** (a) Poiščite tangentno ravnino ploskve
$$\vec r(u,v)=\left(uv,\ \frac uv,\ \frac1{u^2}\right)$$
v točki $T\left(2,1,\frac12\right)$.

(b) Poiščite točko na krivulji
$$\vec r(t)=\left(\frac14\sin t+\frac78,\ \frac92-\sqrt3\cos t,\ \frac72-\cos(2t)\right),$$
v kateri je tangentna premica pravokotna na ravnino
$$x+4y+8z=10.$$

**a)**
$$\vec n=\vec r_u\times\vec r_v$$
$$\vec r_u=\left(v,\ \tfrac1v,\ \tfrac{-2}{u^3}\right)$$
$$\vec r_v=\left(u,\ -\tfrac u{v^2},\ 0\right)$$

Kakšna $u$ in $v$ pripadata $T$?
$$uv=2\quad\&\quad\tfrac uv=1\quad\&\quad\tfrac1{u^2}=\tfrac12$$
$\frac uv=1\Rightarrow u=v$; $\ u^2=2\Rightarrow u=\pm\sqrt2$; preverimo še v $uv=2$:
- $u=v=\sqrt2$: $u\cdot v\overset?=2$ DA
- $u=v=-\sqrt2$: $u\cdot v\overset?=2$ DA

obe možnosti sta ok.

Opomba: $\vec r_u$ in $\vec r_v$ ne prideta enako pri teh dveh možnostih (v obeh primerih zgolj pomnoženo z $-1$), pride pa $\vec n$ enak.

BŠS: $u=v=\sqrt2$

## p12
$$\vec r_u(\sqrt2,\sqrt2)=\left(\sqrt2,\ \tfrac1{\sqrt2},\ \tfrac{-2}{(\sqrt2)^3}\right)=\left(\sqrt2,\ \tfrac{\sqrt2}2,\ -\tfrac{\sqrt2}2\right)$$
$$\vec r_v(\sqrt2,\sqrt2)=\left(\sqrt2,\ -\tfrac{\sqrt2}2,\ 0\right)$$
$$\vec n(\sqrt2,\sqrt2)=\vec r_u(\sqrt2,\sqrt2)\times\vec r_v(\sqrt2,\sqrt2)=\begin{vmatrix}\vec i&\vec j&\vec k\\\sqrt2&\frac{\sqrt2}2&-\frac{\sqrt2}2\\\sqrt2&-\frac{\sqrt2}2&0\end{vmatrix}=\left(-\tfrac24,\ -\tfrac22,\ -\tfrac22-\tfrac22\right)$$
$$=\left(-\tfrac12,-1,-2\right)=-\tfrac12(1,2,4)$$
lahko je $(1,2,4)$ to $\vec n$

$$1\cdot x+2y+4z=d$$
vstavimo točko $T\left(2,1,\frac12\right)$:
$$2+2+2=d\Rightarrow d=6$$
$$\boxed{x+2y+4z=6}$$

**b)**

[Figure: left, a curve with its tangent line p and direction vector e; right, a plane Σ with normal n.]

$$p\perp\Sigma\Leftrightarrow\vec e\perp\Sigma\Leftrightarrow\vec e\parallel\vec n\Leftrightarrow\vec e=k\cdot\vec n,\quad k\ne0\ (!!!)$$

## p13
$$\vec e=\dot{\vec r}(t_A):\quad\dot{\vec r}(t)=\left(\tfrac14\cos t,\ \sqrt3\sin t,\ 2\sin(2t)\right)$$
$$\vec n_\Sigma=(1,4,8)$$
$$\dot{\vec r}(t)=k\cdot(1,4,8)$$
$$\tfrac14\cos t=k\quad\&\quad\sqrt3\sin t=4k\quad\&\quad2\sin(2t)=8k\ /:2$$

Iz druge in tretje enačbe:
$$\sqrt3\sin t=\sin(2t)$$
$$\sqrt3\sin t=2\sin t\cos t$$
$$\sin t(\sqrt3-2\cos t)=0$$
- $\sin t=0$ // ker bi bila $y$ komp. $\vec e$ enaka $0$
- $\sqrt3-2\cos t=0\Rightarrow\cos t=\frac{\sqrt3}2$

$$t=\tfrac\pi6,\qquad k=\frac{\sqrt3\sin t}4=\frac{\sqrt3\cdot\frac12}4=\frac{\sqrt3}8$$

Ali zadošča temu ($\frac14\cos t=k$)? DA

iskana točka $\vec r\left(\frac\pi6\right)=\dots=(1,3,3)$
$$\boxed{A(1,3,3)}$$
