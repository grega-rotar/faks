<!-- transcribed from the scan -->

## p1

# Sklop 01: Analitična geometrija - Krivulje v prostoru

Kristijan Cafuta (kristijan.cafuta@fe.uni-lj.si, AS105)

# KRIVULJE

**Krivulje v ravnini:**

- $y=f(x)$
- $F(x,y)=0$
- $\vec r(t)=(x(t),y(t))$
- $r=r(\varphi)$

**Krivulje v prostoru:**

- $\vec r(t)=(x(t),y(t),z(t))$
- ~~$F(x,y,z)=0$, $z=f(x,y)$~~ (prečrtano) TO SO PLOSKVE!!!
- Kvečjemu $z=f_1(x,y)$ & $z=f_2(x,y)$

**Naloga:** Zapišite enačbo krivulje v parametrični obliki:

**a)** daljica od točke $A(1,5,3)$ do točke $B(0,2,-1)$.

[Figure: line through A and B, the segment AB drawn solid, its extension dashed.]

$$\vec r(t)=\vec r_A+t\cdot\overrightarrow{AB}=\vec r_A+t(\vec r_B-\vec r_A),\quad 0\le t\le 1$$

$$\vec r(t)=(1,5,3)+t(0-1,\,2-5,\,-1-3),\quad t\in[0,1]$$

$$\boxed{\vec r(t)=(1-t,\,5-3t,\,3-4t),\quad t\in[0,1]}$$

**b)** $x^2+y^2=1$ & $x+y+z=1$

[Figure: vertical cylinder cut by a slanted plane; the intersection is an ellipse (red).]

$x=1\cdot\cos\varphi$
$y=1\cdot\sin\varphi$
$z=1-x-y=1-\cos\varphi-\sin\varphi$

$$\boxed{\vec r(\varphi)=(\cos\varphi,\,\sin\varphi,\,1-\cos\varphi-\sin\varphi),\quad 0\le\varphi<2\pi}$$

**c)** $z=x^2+y^2$ & $z=2y+1$

[Figure: paraboloid cut by a slanted plane; the intersection curve (red) and its projection to the xy-plane (green circle).]

$$x^2+y^2=2y+1$$

**POMNI:** ko enačimo z-je, dobimo projekcijo naše krivulje na $xy$-ravnino!

## p2

(nadaljevanje c)

$x^2+y^2-2y=1$
$x^2+(y-1)^2-1=1$
$x^2+(y-1)^2=2$

$S(0,1),\ R=\sqrt2$

[Figure: circle in the xy-plane with centre $S(x_0,y_0)$ and radius $R$.] Krožnica: $x=R\cos\varphi+x_0,\ y=R\sin\varphi+y_0,\ 0\le\varphi<2\pi$

$x=\sqrt2\cos\varphi$
$y=\sqrt2\sin\varphi+1$

$x=\sqrt2\cos\varphi,\ y=\sqrt2\sin\varphi+1,\ z=2y+1=2\sqrt2\sin\varphi+2+1$

$$\boxed{\vec r(\varphi)=(\sqrt2\cos\varphi,\,\sqrt2\sin\varphi+1,\,2\sqrt2\sin\varphi+3),\quad 0\le\varphi<2\pi}$$

### Dolžina loka krivulje

[Figure: curve with the arc from A to B highlighted; position vectors $\vec r(t_A)$ and $\vec r(t_B)$ from the origin 0.]

$\vec r(t)=(x(t),y(t),z(t))$, $\dot{\vec r}(t)=(\dot x,\dot y,\dot z)$

$$\boxed{s=\int_{t_A}^{t_B}\underbrace{\sqrt{\dot x^2+\dot y^2+\dot z^2}}_{=|\dot{\vec r}|}\,dt,\quad\text{kjer } t_A\le t_B}$$

**Naloga:** Izračunajte dolžino loka naslednjih krivulj:

**a)** $\vec r(t)=\left(2\cos t,\,2\sin t,\,\frac{3t}{\pi}\right),\ 0\le t\le\pi$ (komponente so $x$, $y$, $z$)

$$\dot{\vec r}(t)=\left(2(-\sin t),\,2\cos t,\,\tfrac3\pi\right)$$

$$\dot x^2+\dot y^2+\dot z^2=4\sin^2t+4\cos^2t+\frac{9}{\pi^2}=4+\frac9{\pi^2}$$

$$s=\int_0^\pi\sqrt{4+\tfrac9{\pi^2}}\,dt=\sqrt{4+\tfrac9{\pi^2}}\;t\,\Big|_0^\pi=\sqrt{4+\tfrac9{\pi^2}}\cdot(\pi-0)=\boxed{\sqrt{4\pi^2+9}}$$

**b)** $\vec r(t)=(a\cos t,\,a\sin t,\,a\log(\cos t)),\ a>0$, od $A(a,0,0)$ do $B\left(\frac a{\sqrt2},\frac a{\sqrt2},-\frac{a\log2}{2}\right)$

A: $a\cos t=a$ & $a\sin t=0$ & $a\log(\cos t)=0$

Iz prvih dveh: $t=0$; v tretji enačbi preverimo še to! (drži)

$\underline{t_A=0}$

## p3

(nadaljevanje b)

B: $a\cos t=\frac a{\sqrt2}$ & $a\sin t=\frac a{\sqrt2}$ & $a\log(\cos t)=-\frac{a\log2}2$

Iz prvih dveh: $t=\frac\pi4$; tretjo preverimo!

$a\log(\cos\frac\pi4)\overset{?}{=}-\frac{a\log2}2$:
$a\log\left(\frac{\sqrt2}2\right)=a\log\left(2^{-\frac12}\right)=a\left(-\frac12\right)\log2$ (drži)

$\underline{t_B=\frac\pi4}$

$$\dot{\vec r}(t)=\left(a(-\sin t),\,a\cos t,\,a\cdot\frac1{\cos t}\cdot(-\sin t)\right)\qquad[-\sin t=(\cos t)']$$

$$\dot x^2+\dot y^2+\dot z^2=a^2\sin^2t+a^2\cos^2t+a^2\frac{\sin^2t}{\cos^2t}=a^2+a^2\operatorname{tg}^2t=a^2(1+\operatorname{tg}^2t)=\frac{a^2}{\cos^2t}$$

$$s=\int_0^{\pi/4}\sqrt{\frac{a^2}{\cos^2t}}\,dt=\int_0^{\pi/4}\left|\frac a{\cos t}\right|dt=\int_0^{\pi/4}\frac a{\cos t}\,dt$$

(ker $\sqrt{x^2}=|x|$; $\cos t$ je za $t\in[0,\frac\pi4]$ vedno pozitiven)

[Figure: small sketch of the cosine graph with $\frac\pi4$ marked, positive there.]

$$=a\left(\log\left(\operatorname{tg}\left(\tfrac t2+\tfrac\pi4\right)\right)\right)\Big|_0^{\pi/4}=\qquad\text{(priročnik! D.N.)}$$

$$=a\log\left(\operatorname{tg}\left(\tfrac\pi8+\tfrac\pi4\right)\right)+a\underbrace{\log(\underbrace{\operatorname{tg}(\tfrac\pi4)}_{=1})}_{=0}=$$

$$=\boxed{a\log\left(\operatorname{tg}\left(\tfrac{3\pi}8\right)\right)}$$

[Transcriber's note: the "+" before the second term is as in the scan; the lower limit should give "−". The term is 0, so the result is the same.]

**c)** $\vec r(t)=(3t,\,3t^2,\,2t^3)$ od $A(0,0,0)$ do $B(3,3,2)$. D.N. R: $5$

**d)** $y=\frac{x^2}2$ & $z=\frac{x^3}6$, $x=0$ do $x=6$. D.N. Namig: $x=t$. R: $42$

## p4

### Naravna parametrizacija

[Figure: curve with points A and B and position vectors $\vec r(t_A)$, $\vec r(t_B)$.]

dolžina $=|t_B-t_A|$, $|\dot{\vec r}(t)|=1$

**Algoritem:**

K1: Poiščemo poljubno parametrizacijo $\vec r(t)=(x(t),y(t),z(t))$

K2:
$$s=\int_{t_0}^{t}\sqrt{\dot x(\tau)^2+\dot y(\tau)^2+\dot z(\tau)^2}\,d\tau$$
($s$ = naravni parameter, $t$ = originalni parameter, $t_0$ = polj. konst.)

$s=f(t)$

K3: $t=g(s)$

$$\vec r_N(s)=(x(g(s)),\,y(g(s)),\,z(g(s)))$$

**Naloga:** Poiščite (kakšno) naravno parametrizacijo krivulje $\vec r(t)=(e^t\cos t,\,e^t\sin t,\,e^t)$

$$\dot{\vec r}(t)=(e^t\cos t+e^t(-\sin t),\;e^t\sin t+e^t\cos t,\;e^t)$$

$$\dot x^2+\dot y^2+\dot z^2=\underbrace{e^{2t}\cos^2t+2e^te^t\cos t(-\sin t)+e^{2t}\sin^2t}_{\dot x^2}+\underbrace{e^{2t}\sin^2t+2e^{2t}\sin t\cos t+e^{2t}\cos^2t}_{\dot y^2}+e^{2t}$$

(mešana člena se pokrajšata)

$$=e^{2t}+e^{2t}+e^{2t}=3e^{2t}$$

$$s=\int_{t_0}^t\sqrt{3e^{2\tau}}\,d\tau=\sqrt3\int_{t_0}^te^\tau\,d\tau=\sqrt3\cdot e^\tau\Big|_{t_0}^t=\sqrt3\,(e^t-e^{t_0})$$

recimo $t_0=0$: $\underline{s=\sqrt3(e^t-1)}$

$$\frac s{\sqrt3}+1=e^t\;\Rightarrow\;\underline{t=\log\left(\tfrac s{\sqrt3}+1\right)}$$

$$\boxed{\vec r(s)=\left(\left(\tfrac s{\sqrt3}+1\right)\cos\left(\log\left(\tfrac s{\sqrt3}+1\right)\right),\;\left(\tfrac s{\sqrt3}+1\right)\sin\left(\log\left(\tfrac s{\sqrt3}+1\right)\right),\;\tfrac s{\sqrt3}+1\right)}$$

**D.N.** Pokažite, da je to res naravna parametrizacija! $|\dot{\vec r}(s)|=1$

## p5

### Tangentna premica in normalna ravnina

[Figure: curve with position vector $\vec r(t_0)$ from 0, tangent vector $\dot{\vec r}(t_0)$ along the dashed tangent line, and the normal plane perpendicular to it.]

- tangentna premica: $\vec e=\dot{\vec r}(t_0)$
- normalna ravnina: $\vec n=\dot{\vec r}(t_0)$

**Naloga:** Poiščite enačbo tangentne premice in normalne ravnine za sledeče krivulje v danih točkah.

**a)** $\vec r(t)=\left(t-\sin t,\,1-\cos t,\,4\sin\frac t2\right),\quad A\left(\frac\pi2-1,\,1,\,2\sqrt2\right)$

$$\dot{\vec r}(t)=\left(1-\cos t,\,-(-\sin t),\,4\cdot\cos\tfrac t2\cdot\tfrac12\right)$$

A: $t-\sin t=\frac\pi2-1$ & $\underline{1-\cos t=1}$ & $4\sin\frac t2=2\sqrt2$

$t_A=\frac\pi2$

$$\dot{\vec r}\left(\tfrac\pi2\right)=\left(1-0,\,1,\,2\cdot\tfrac{\sqrt2}2\right)=(1,1,\sqrt2)$$

tang. premica: $\vec e=(1,1,\sqrt2)$

$$\vec r_T(t)=\underbrace{\vec r_A}_{\text{točka}}+t\cdot\underbrace{\vec e}_{\text{sm. vektor}}=\underline{\underline{\left(\tfrac\pi2-1,\,1,\,2\sqrt2\right)+t\cdot(1,1,\sqrt2)}}$$

normalna ravnina: $\vec n=(1,1,\sqrt2)$

$\vec n=(a,b,c):\ ax+by+cz=d$
$1\cdot x+1\cdot y+\sqrt2\cdot z=d$
$\frac\pi2-1+1+\sqrt2\cdot2\sqrt2=d$
$\frac\pi2+4=d$

$$\Rightarrow\underline{\underline{x+y+\sqrt2z=\tfrac\pi2+4}}$$

**b)** Domača naloga!

$x^2+y^2=z^2$ & $x=y$, $A(1,1,-\sqrt2)$

$x=t,\ y=t,\ z^2=t^2+t^2$
$z^2=2t^2\Rightarrow z=\pm\sqrt{2t^2}=-\sqrt2\cdot t$

($\pm$ ??? pogledamo A, kaj vzamemo!)

## p6

(nadaljevanje b)

$\vec r(t)=(t,\,t,\,-\sqrt2t)$
$\dot{\vec r}(t)=(1,\,1,\,-\sqrt2)$

tang. premica: $\vec e=(1,1,-\sqrt2)\Rightarrow$
$$\underline{\underline{\vec r_T(t)=\underbrace{(1,1,-\sqrt2)}_{A}+t\cdot\underbrace{(1,1,-\sqrt2)}_{\vec e}}}$$

normalna ravnina: $\vec n=(1,1,-\sqrt2)\Rightarrow x+y-\sqrt2z=d$
$1+1-\sqrt2(-\sqrt2)=d\Rightarrow d=4$
$$\underline{\underline{x+y-\sqrt2z=4}}$$

**Naloga:** Poiščite točko na krivulji $\vec r(t)=(\log t,\,2t,\,t^2)$, v kateri je tangentna premica vzporedna ravnini $8x-4y+z=0$.

[Figure: curve with tangent vector $\vec e$; plane with normal $\vec n$ perpendicular to $\vec e$, which lies in the plane.]

$\vec n\perp\vec e\iff\vec n\cdot\vec e=0$
$\vec n=(8,-4,1)$
$\dot{\vec r}(t)=\left(\frac1t,\,2,\,2t\right)$

$\Rightarrow 8\cdot\frac1t+(-4)\cdot2+1\cdot2t=0\quad/\cdot t$
$8-8t+2t^2=0\quad/:2$
$t^2-4t+4=0$
$(t-2)^2=0\Rightarrow t_{1,2}=2$

točka: $\vec r(2)=(\log2,\,4,\,4)$

$$\underline{\underline{T(\log2,\,4,\,4)}}$$
