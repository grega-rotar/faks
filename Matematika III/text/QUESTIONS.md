# Matematika III: all past questions by topic

Made by `python3 tools/questions.py`, don't edit. The steps of the solution are in the copy of the paper, in `3 Naloge in izpiti`.

## step 1 Curves (29)

**K1_2026 no. 1** (15 points)
Dana sta paraboloid $\Sigma$ in ravnina $\Pi$:
$$\Sigma:\ z=x^2+y^2,\qquad\Pi:\ z=2x.$$
Poiščite parametrizacijo presečišča paraboloida $\Sigma$ in ravnine $\Pi$.
→ $\vec r(t)=(\cos t+1,\ \sin t,\ 2\cos t+2)$, $0\le t<2\pi$

**K1_2026 no. 4** (30 points) [step 1 Curves, step 2 Surfaces]
Vzemimo ploskev $\Sigma$ in krivuljo $\tau$:
$$\Sigma:\ \vec r(u,v)=(u^2,\ 2u\sin v,\ 4\sin^2v),\qquad u>0,\quad0<v<\frac\pi2,$$
$$\tau:\ \vec r(t)=(1,\ 2t,\ 2-2t),\qquad t\in\mathbb R.$$
(a) Poiščite presečišče $T$ ploskve $\Sigma$ in krivulje $\tau$.
(b) Izračunajte tangentno ravnino na ploskev $\Sigma$ v točki $S(1,1,1)$.
(c) Izračunajte kot, pod katerim krivulja $\tau$ seka ploskev $\Sigma$ v točki $T$.
→ (a) $T(1,1,1)$; (b) $x-2y+z=0$; (c) $\alpha=\frac\pi3$

**K1_2025 no. 4** (25 points) [step 1 Curves, step 2 Surfaces]
V točki $T(-2,2,8)$ poiščite tangentno premico na krivuljo, ki je podana s presekom
$$x^2+y^2=8,\quad z=x^2+y^2.$$
Nato izračunajte vse točke na ploskvi
$$2x^2+2y^2-13z^2=36,$$
v katerih je tangentna ravnina pravokotna na izračunano tangentno premico.
→ line $\vec r_T(t)=(-2,2,8)+t(1,1,0)$; points $T_1(3,3,0)$ and $T_2(-3,-3,0)$

**K1_2024 no. 1** (15 points)
Zapišite presek ploskev
$$z=x^2+y^2+1\quad\text{in}\quad z=3-2x$$
v parametrični obliki.
→ $\vec r(\varphi)=\left(\sqrt3\cos\varphi-1,\ \sqrt3\sin\varphi,\ 5-2\sqrt3\cos\varphi\right)$, $\varphi\in[0,2\pi)$

**K1_2024 no. 2** (15 points) [step 1 Curves, step 2 Surfaces]
Izračunajte kot, pod katerim se sekata koordinatni krivulji $u=1$ in $v=-1$ na parametrično podani ploskvi
$$\vec r(u,v)=\left(v^2,-2uv,u^2\right).$$
→ $\frac\pi3$

**K1_2023 no. 5** (30 points)
Podana je krivulja
$$\vec r(t)=(\cos t-\sin t,-\cos t-\sin t,-t).$$
(a) Izračunajte dolžino loka krivulje $\vec r(t)$ med točkama $T_1(1,-1,0)$ in $T_2(-1,1,\pi)$.
(b) Določite enačbo tangentne premice in normalne ravnine na krivuljo $\vec r(t)$ v točki $T_3\left(-1,-1,-\frac\pi2\right)$.
(c) Poiščite naravno parametrizacijo krivulje $\vec r(t)$.
→ (a) $\sqrt3\,\pi$; (b) line $\vec r_T(t)=\left(-1,-1,-\frac\pi2\right)+t(-1,1,-1)$, plane $-x+y-z=\frac\pi2$; (c) $\vec r(s)=\left(\cos\frac s{\sqrt3}-\sin\frac s{\sqrt3},-\cos\frac s{\sqrt3}-\sin\frac s{\sqrt3},-\frac s{\sqrt3}\right)$

**K1_2022 no. 1** (15 points)
V točki $T(-1,-1,-1)$ poiščite tangentno premico na krivuljo, ki je podana s presekom
$$x^2+y^2=2,\quad z=-1.$$
→ $\vec r_T(t)=(-1,-1,-1)+t(1,-1,0)$

**K1_2021 no. 4** (25 points)
Naj bo dana krivulja
$$\vec r(t)=\left(t-\frac{16}t,t+\frac{16}t,8\log t\right).$$

(a) Izračunajte dolžino loka dane krivulje $\vec r(t)$ od točke $A(-15,17,0)$ do točke $B(0,8,8\log4)$.

(b) Poiščite tisto tangentno premico na dano krivuljo $\vec r(t)$, ki je pravokotna na ravnino
$$x+z=0.$$
→ (a) $s=15\sqrt2$; (b) $\vec r_T(t)=(0,8,8\log4)+t(1,0,1)$

**K2_2019 no. 4** (25 points) [step 1 Curves, step 7 Line integrals]
V podjetju imate polizdelek, ki ga lahko ob postavitvi v koordinatni sistem modelirate s ploskvijo $x^2+y^2=3$. Nato ga zgoraj odrežete po ploskvi $x+y+z=5$.

(a) Izračunajte parametrično obliko krivulje, ki opiše rob, kjer ste rezali (tj. presek zgoraj omenjenih ploskev).

(b) Proces nadaljnje proizvodnje zahteva nanos tankega sloja lepila na tisti del omenjenega roba, kjer velja $x\le y\le-x$. Lepilo nanašate s spreminjajočo se gostoto mase na dolžinsko enoto po funkciji $\rho=|y^2-x^2|$. Kolikšna je masa nanesega lepila?
→ (a) $\vec r(\varphi)=\big(\sqrt3\cos\varphi,\sqrt3\sin\varphi,5-\sqrt3\cos\varphi-\sqrt3\sin\varphi\big)$; (b) $m=9-\sqrt3$

**K1_2019 no. 1** (15 points)
Izračunajte dolžino loka krivulje
$$\vec r(u)=\left(\frac{u^3}{3}+2,2u+1,u^2-1\right)$$
med točkama $A(2,1,-1)$ in $B(11,7,8)$.
→ $15$

**K1_2018 no. 3** (15 points) [step 1 Curves, step 2 Surfaces]
Krivulja $\mathcal C$ je podana kot presek ploskev
$$z^2=x^2+y^2\quad\text{in}\quad\tan(\pi z)=\frac yx.$$
Zapišite enačbo tangentne premice na krivuljo $\mathcal C$ v točki $T(2,0,2)$.
→ $\vec r(t)=(2,0,2)+t(1,2\pi,1)=(2+t,2\pi t,2+t)$

**K1_2018 no. 5** (30 points) [step 1 Curves, step 2 Surfaces]
Dana je ploskev s parametrizacijo
$$\vec r(u,v)=\left(u\cos v,\frac12u^2v+\frac14\sin2v,-\frac14\cos2v\right).$$

(a) Za katere vrednosti $c\in\mathbb R$ je $v$ naravni parameter koordinatne krivulje $u=c$?

(b) Iz točke $A(1,0,-\frac14)$ se po ploskvi odpravimo do točke $B(0,0,\frac14)$. Prvi del poti prepotujemo po koordinatni krivulji $u=$ konst, drugi del pa po koordinatni krivulji $v=$ konst. Koliko je dolžina poti, ki jo tako opravimo?
→ (a) $c=\pm1$; (b) $\frac\pi2+\frac\pi4=\frac{3\pi}{4}$

**K1_2017 no. 4** (35 points) [step 1 Curves, step 2 Surfaces]
Vzemimo ploskev
$$\Sigma:\vec r(u,v)=(4\sin^2u,2v\sin u,v^2),\quad v>0,\ \frac\pi4<u<\frac\pi2$$
in krivuljo $\rho$, ki je presek ravnin
$$x-y+z=3\ \text{in}\ x-y-z=-3.$$

(a) [10T] Poiščite parametrično obliko krivulje $\rho$.

(b) [10T] Poiščite presečišče $T$ med ploskvijo $\Sigma$ in krivuljo $\rho$.

(c) [15T] Izračunajte tangentno ravnino na ploskev $\Sigma$ v točki $T$.
→ (a) $\vec r(t)=(t,t,3)$; (b) $T(3,3,3)$; (c) $x-2y+z=0$

**K1_2016 no. 1**
Dve muhi sedita v kuhinji na mizi v točki $A(0,0,0)$. Nato se odpravita na potep. Prva muha odleti po krivulji
$$\vec r_1(t)=(3t,3t^2,2t^3)$$
na potico v točki $B(6,12,16)$, druga muha pa po krivulji
$$\vec r_2(t)=(\sin 2t,1-\cos 2t,2t)$$
na piškote v točki $C(0,2,3\pi)$. Hitrosti prve in druge muhe sta v razmerju $4:3$.

a) Katera muha prej prileti do cilja? Odgovor utemeljite!

b) Prva muha med letom vseskozi gleda v smeri vektorja $\vec u=(1,0,1)$. Preverite, da je kot med smerjo gledanja in smerjo letenja vseskozi konstanten in ga izračunajte.
→ a) the second fly ($s_1=22$, $s_2=3\pi\sqrt2$); b) $\varphi=\frac{\pi}{4}$

**K1_2015 no. 1**
(a) Pokažite, da je
$$\vec r_1(s)=\Big(8\sin\frac{s}{10},\;\sin\frac s5-\frac{4s}{5},\;\cos\frac s5+2\Big)$$
naravna parametrizacija.
(b) Poiščite parametrizacijo $\vec r_2(t)$ krivulje, ki je presečišče med ploskvama
$$xy=2z-6\quad\text{in}\quad3x^2=4y.$$
(c) Izračunajte, kje porabite več ograje: ali za ograditev ene strani poti $\vec r_1(s)$ od točke $A(0,0,3)$ do točke $B(0,-8\pi,3)$ ali za ograditev ene strani poti $\vec r_2(t)$ od točke $A(0,0,3)$ do točke $C(4,12,27)$.
→ (a) $|\dot{\vec r}_1|=1$; (b) $\vec r_2(t)=\big(t,\frac34t^2,\frac38t^3+3\big)$; (c) $10\pi>28$, več ograje potrebujemo v prvem primeru.

**2026_3 no. 1** (15 points)
V nekem trenutku dron leti po prostorski krivulji
$$\vec r(t)=(t^2,\;4t,\;t^3).$$
Vektor njegove hitrosti $\vec v(t)$ je v tem trenutku vzporeden ravnini
$$-6x+3y+z=0.$$
V kateri točki prostora se dron nahaja v omenjenem trenutku?
→ $\vec r(2)=(4,8,8)$

**2026_1 no. 1** (15 points)
Definirajmo krivuljo
$$\vec r(t)=\Big(\sin\frac{t}{\sqrt3}+\cos\frac{t}{\sqrt3},\;\sin\frac{t}{\sqrt3}-\cos\frac{t}{\sqrt3},\;\frac{t}{\sqrt3}\Big).$$
(a) Izračunajte dolžino dane krivulje $\vec r(t)$ od točke $A(1,-1,0)$ do točke $B\big(\sqrt2,0,\frac\pi4\big)$.
(b) Ali je dana parametrizacija $\vec r(t)$ naravna parametrizacija? Odgovor utemeljite.
→ (a) $\ell=\dfrac{\sqrt3\,\pi}{4}$; (b) da, je naravna.

**2025_4 no. 4** (25 points)
Definirajmo krivuljo
$$\vec r_1(s)=\Big(3\sin\frac s5,\;4\sin\frac s5+3,\;5\cos\frac s5-5\Big),\quad 0\le s<10\pi,$$
ter ploskvi
$$S_1:\;3x^3=8y-24\quad\text{in}\quad S_2:\;2y=xz+6.$$
(a) Pokažite, da je parametrizacija $\vec r_1(s)$ naravna parametrizacija.
(b) Poiščite parametrizacijo $\vec r_2(t)$ krivulje, ki je presečišče ploskev $S_1$ in $S_2$.
(c) Izračunajte, kje prehodite krajšo razdaljo: ali na sprehodu po poti $\vec r_1(s)$ od točke $A(0,3,0)$ do točke $B(3,7,-5)$ ali na sprehodu po poti $\vec r_2(t)$ od točke $A(0,3,0)$ do točke $C(2,6,3)$.
→ (a) $|\dot{\vec r}_1|=1$; (b) $\vec r_2(t)=\big(t,\frac38t^3+3,\frac34t^2\big)$; (c) $\ell_1=\frac{5\pi}{2}>\ell_2=5$, krajša je druga pot.

**2025_2 no. 1** (15 points)
Vzemimo
$$\vec r(t) = \left(4\sin\frac{3t}{13},\ 4\cos\frac{3t}{13},\ \frac{5t}{13}+1\right).$$

(a) Izračunajte dolžino dane krivulje $\vec r(t)$ od točke $A(0,4,1)$ do točke $B\left(2\sqrt3, 2, 1+\frac{5\pi}{9}\right)$.

(b) Ali je dana parametrizacija $\vec r(t)$ naravna parametrizacija? Odgovor utemeljite.
→ (a) $\ell = \frac{13\pi}9$; (b) yes

**2023_3 no. 4** (30 points)
Definirajmo krivuljo $\vec r_1(s)=\left(\sin\frac{s}{\sqrt3}-\cos\frac{s}{\sqrt3},\;\sin\frac{s}{\sqrt3}+\cos\frac{s}{\sqrt3},\;\frac{s}{\sqrt3}\right)$ in ploskvi $S_1:\ x^2=3y\quad\text{in}\quad S_2:\ 2xy=9z.$
(a) Pokažite, da je parametrizacija $\vec r_1(s)$ naravna parametrizacija.
(b) Poiščite parametrizacijo $\vec r_2(t)$ krivulje, ki je presečišče ploskev $S_1$ in $S_2$.
(c) Izračunajte, kje porabite več ograje: ali za ograditev ene strani poti $\vec r_1(s)$ od točke $A(-1,1,0)$ do točke $B\left(0,\sqrt2,\frac{\pi}{4}\right)$ ali za ograditev ene strani poti $\vec r_2(t)$ od točke $C(0,0,0)$ do točke $D\left(1,\frac13,\frac{2}{27}\right)$.
→ (a) shown; (b) $\vec r_2(t)=\left(t,\frac{t^2}{3},\frac{2}{27}t^3\right)$; (c) more fence for the first path, $\ell_1=\frac{\sqrt3\pi}{4}>\ell_2=\frac{29}{27}$

**2023_1 no. 1** (15 points)
Dve mravljici istočasno štartata iz izhodišča in se premikata z enako hitrostjo. Prva mravljica se nameni proti točki $T_1(16,24,24)$ po poti $\vec r_1(t)=(8t,6t^2,3t^3),$ druga mravljica pa proti točki $T_2(0,-8\pi,0)$ po poti $\vec r_2(t)=\left(8\sin\frac{t}{10},\;\sin\frac t5-\frac{4t}{5},\;\cos\frac t5-1\right).$
Izračunajte, katera mravljica pride prva na svoj cilj, če veste, da je parametrizacija $\vec r_2(t)$ naravna.
→ the second ant arrives first ($\ell_1=40>\ell_2=10\pi$)

**2022_2 no. 4** (30 points)
Označimo s $\mathcal C$ del krivulje
$$\vec r(t)=(\sin t+4\cos t,\ \cos t-4\sin t,\ 8t)$$
med točkama $A(-4,-1,8\pi)$ in $B(4,1,0)$.

(a) Izračunajte dolžino loka krivulje $\mathcal C$.

(b) Poiščite enačbo tiste normalne ravnine na krivuljo $\mathcal C$, ki je vzporedna ravnini $4x+y-8z=0$.

(c) Poiščite kakšno naravno parametrizacijo krivulje $\mathcal C$.
→ (a) $9\pi$; (b) $4x+y-8z=-32\pi$; (c) $\vec r(s)=\left(\sin\frac s9+4\cos\frac s9,\ \cos\frac s9-4\sin\frac s9,\ \frac{8s}9\right)$, $0\le s\le9\pi$

**2022_1 no. 4** (25 points)
(a) Pokažite, da je
$$\vec r_1(s)=\left(8\sin\frac s{10},\ \cos\frac s5+2,\ \sin\frac s5-\frac{4s}5\right)$$
naravna parametrizacija.

(b) Poiščite parametrizacijo krivulje $\vec r_2(t)$, ki je presečišče med ploskvama
$$z=\frac34x^2\quad\text{in}\quad xz=2y-6.$$

(c) Izračunajte, kje porabite več ograje: ali za ograditev ene strani poti $\vec r_1(s)$ od točke $A(0,3,0)$ do točke $B(0,3,-8\pi)$ ali za ograditev ene strani poti $\vec r_2(t)$ od točke $A(0,3,0)$ do točke $C(4,27,12)$.
→ (b) $\vec r_2(t)=\left(t,\frac38t^3+3,\frac34t^2\right)$; (c) $\ell_1=10\pi$, $\ell_2=28$, more fence for the first path

**2021_3 no. 1** (10 points)
V nekem trenutku, ko muha leti po krivulji
$$\vec r(t)=\left(8t,\ t^2,\ \log t\right),$$
je vektor njene hitrosti $\vec v(t)$ vzporeden ravnini $x-2y-4z=0$.

V kateri točki prostora se muha nahaja v omenjenem trenutku?
→ $\vec r(1)=(8,1,0)$

**2021_2 no. 3** (35 points)
Definirajmo krivuljo
$$\vec r_1(t)=\left(\cos\frac{2t}3-\sin\frac{2t}3,\ \cos\frac{2t}3+\sin\frac{2t}3,\ \frac t3\right)$$
in ploskvi $S_1\colon 2z=3x^2$ in $S_2\colon y=xz-2$.

(a) Pokažite, da je parametrizacija $\vec r_1(t)$ naravna parametrizacija.

(b) Poiščite parametrizacijo $\vec r_2(t)$ krivulje, ki je presečišče ploskev $S_1$ in $S_2$.

(c) Izračunajte, kje porabite več ograje: ali za ograditev ene strani poti $\vec r_1(t)$ od točke $A(1,1,0)$ do točke $B\left(-1,1,\frac{5\pi}4\right)$ ali za ograditev ene strani poti $\vec r_2(t)$ od točke $C(0,-2,0)$ do točke $D(2,10,6)$.
→ (b) $\vec r_2(t)=\left(t,\frac32t^3-2,\frac32t^2\right)$; (c) $\ell_1=\frac{15\pi}4$, $\ell_2=14$, more fence for the second path

**2018_3 no. 1** (10 points)
Izračunajte enačbo tangentne premice na krivuljo
$$\vec r(t)=\left(2^t\sin t,\ e^t,\ \frac t{t+1}\right)$$
v točki $T(0,1,0)$.
→ $\vec r_T(t)=(0,1,0)+t(1,1,1)$

**2018_1 no. 1** (10 points)
Pokažite, da je
$$\vec r(t)=\left(\frac{\sqrt2}{2}t,\ \frac{\sqrt{(t+1)^3}}{3},\ -\frac{\sqrt{(1-t)^3}}{3}\right)$$
naravna parametrizacija.
Kolikšna je dolžina te krivulje od točke $T_1\left(-\frac{\sqrt2}{2},0,\frac{2\sqrt2}{3}\right)$ do točke $T_2\left(\frac{\sqrt2}{2},\frac{2\sqrt2}{3},0\right)$?
→ $|\dot{\vec r}|=1$, length $2$

**2017_4 no. 1** [step 1 Curves, step 2 Surfaces]
Vzemimo ploskev $\Sigma: x^2+y^2=8$ in krivuljo $\vec r(t)=\left(2t,\ t^2-3,\ \frac{t^3}{3}\right)$.

(a) Poiščite skupni točki ploskve $\Sigma$ in krivulje $\vec r(t)$.
(b) Izračunajte dolžino loka krivulje $\vec r(t)$ med skupnima točkama ploskve $\Sigma$ in krivulje $\vec r(t)$.
(c) Izračunajte kot med ploskvijo $\Sigma$ in krivuljo $\vec r(t)$ v točki $T_1\left(2,-2,\frac13\right)$.
→ (a) $T_1\left(2,-2,\frac13\right)$, $T_2\left(-2,-2,-\frac13\right)$; (b) $s=\frac{14}{3}$; (c) angle $0$

**2017_1 no. 1** (20 points)
Krivulja $\mathcal C$ je presek plašča valja $x^2+y^2=4$ in ravnine $x+y-z=1$. Zapišite enačbo tangentne premice na krivuljo $\mathcal C$ v točki $T(2,0,1)$.
→ $\vec r(t)=(2,0,1)+t(0,2,2)=(2,\ 2t,\ 1+2t)$

## step 2 Surfaces (25)

**K1_2023 no. 1** (15 points)
Poiščite enačbo tangentne ravnine ploskve
$$\vec r(u,v)=\left(uv,\frac uv,\frac1{u^2}\right)$$
v točki $T\left(2,1,\frac12\right)$.
→ $x+2y+4z=6$

**K1_2022 no. 4** (25 points)
Poiščite enačbo tiste tangentne ravnine na ploskev
$$\vec r(u,v)=(u-v,u^2+v^2,u^2-v^2),$$
ki je vzporedna ravnini
$$6x-y-2z=0.$$
→ $6x-y-2z=-6$

**K1_2021 no. 1** (15 points)
Poiščite enačbo tangentne ravnine na ploskev
$$\vec r(u,v)=(ue^v,u^2,2uv)$$
v točki $T(2,4,0)$.
→ $4x-y-2z=4$

**K1_2019 no. 4** (30 points)
Podana je ploskev
$$\vec r(u,v)=\left(u-v,\sqrt{2v(u-v)},u^2-v^2\right).$$

(a) Zapišite enačbo tangentne ravnine na ploskev pri $u=\frac32$ in $v=\frac12$.

(b) Izračunajte presečišče med koordinatno krivuljo $v=3$ in ravnino $x+z=8$.

(c) Določite implicitno enačbo ploskve in ugotovite, katera ploskev je to.
→ (a) $-2x-2y+z=-2$; (b) $(1,\sqrt6,7)$; (c) $z=x^2+y^2$, a paraboloid (half of it, since $y\ge0$)

**K1_2017 no. 1** (10 points)
Naj bo
$$\vec r(u,v)=(u\sin v,u^2\cos v,u).$$
Kateri krivulji predstavljata koordinatni krivulji na ploskvi $\vec r(u,v)$, ki gresta skozi točko $T(0,1,1)$? Določite in opišite obliko in lego!
→ $\vec r_1(v)=(\sin v,\cos v,1)$ is the unit circle at height $z=1$; $\vec r_2(u)=(0,u^2,u)$ is the parabola $y=z^2$ in the $yz$-plane

**2026_4 no. 1** (20 points)
Površina elipsoidnega rezervoarja je opisana z enačbo $4x^2+y^2+4z^2=12$. Določite vse točke na površini rezervoarja, v katerih je tangentna ravnina vzporedna ravnini $2x+y+2z=0$, in zapišite enačbi teh tangentnih ravnin.
→ $T_1(1,2,1)$, $T_2(-1,-2,-1)$; ravnini $2x+y+2z=\pm6$

**2026_2 no. 1** (15 points)
Določite tangentno ravnino in normalno premico na ploskev s parametrizacijo
$$\vec r(u,v)=(u+v,\,u-v,\,uv)$$
v točki $T(3,1,2)$.
→ ravnina $3x-y-2z=4$; premica $\dfrac{x-3}{3}=\dfrac{y-1}{-1}=\dfrac{z-2}{-2}$

**2026_1 no. 2** (15 points)
Poiščite enačbo tangentne ravnine na ploskev
$$\vec r(u,v)=\big(ue^v,\,u^2,\,2uv\big)$$
v točki $T(2,4,0)$.
→ $4x-y-2z=4$

**2024_2 no. 1** (15 points)
Izračunajte kot, pod katerim se v točki $T(6,6,-1)$ sekata koordinatni krivulji na ploskvi
$$\vec r(u,v) = \big(2u\sin v,\ u^2\cos v,\ \cos(3v)\big),$$
kjer $u \ge 0$ in $0 \le v \le \pi$.
→ $\alpha = \frac\pi4$

**2023_4 no. 4** (30 points)
Poiščite enačbo tiste tangentne ravnine na ploskev $\vec r(u,v)=(u-v,\;u^2+v^2,\;u^2-v^2),$ ki je vzporedna ravnini $16x-3y-5z=0.$
→ $16x-3y-5z=-24$

**2023_2 no. 4** (25 points) [step 2 Surfaces, step 6 Gradient, divergence, rotor, potential]
Vzemimo krivuljo $\vec r(t)=(5-t,1-t,t^2)$ in skalarno polje $u=x^2+y^2+z$.
(a) Kaj so nivojske ploskve danega skalarnega polja $u$?
(b) Izračunajte tisto nivojsko ploskev $\mathcal S$ danega skalarnega polja $u$, ki gre skozi točko $A(3,2,1)$. Dobljeno ploskev zapišite v implicitni, eksplicitni in parametrični obliki. Kaj so koordinatne krivulje vaše izbrane parametrizacije?
(c) Izračunajte skupno točko $T$ omenjene nivojske ploskve $\mathcal S$ in dane krivulje $\vec r(t)$.
(d) Izračunajte kot med omenjeno nivojsko ploskvijo $\mathcal S$ in dano krivuljo $\vec r(t)$ v skupni točki $T$.
→ (a) paraboloids $z=C-(x^2+y^2)$; (b) $x^2+y^2+z-14=0$, $z=14-x^2-y^2$, $\vec s(r,\varphi)=(r\cos\varphi,r\sin\varphi,14-r^2)$; (c) $T(3,-1,4)$; (d) $0$ (the curve touches the surface)

**2022_4 no. 1** (15 points)
Dana je ploskev $\vec r(u,v)=(u+v,\,2u-v,\,2uv).$ Izračunajte, v kateri točki in pod kakšnim kotom se sekata koordinatni krivulji $\vec r(u,1)$ in $\vec r(-2,v)$.
→ $T(-1,-5,-4)$, angle $\frac{\pi}{4}$

**2022_3 no. 4** (25 points) [step 2 Surfaces, step 1 Curves]
Dana je parametrično podana ploskev $\vec r(u,v)=(v^2,-2uv,u^2).$
(a) Izračunajte, pod kakšnim kotom se sekata koordinatni krivulji $u=1$ in $v=-1$.
(b) Izračunajte dolžino poti $u=v$ na tej dani ploskvi $\vec r(u,v)$ od $v=0$ do $v=1$.
→ (a) $\frac{\pi}{3}$; (b) $\ell=\sqrt6$

**2021_4 no. 1** (10 points)
Dana je ploskev s parametrizacijo
$$r(u,v)=(2u+v,\ u-v,\ 2uv).$$
Pod kakšnim kotom se sekata koordinatni krivulji $r(2,v)$ ter $r(u,1)$?
→ $\varphi=\dfrac\pi4$

**2021_1 no. 2** (25 points)
Poiščite enačbo tangentne ravnine na ploskev
$$\vec r(u,v)=\left(\frac uv,\ 1+\frac{32}{u^2},\ 1+\frac{uv}{4}\right),$$
ki je vzporedna ravnini $x-y+z=0$.
→ $x-y+z=-6$

**2020_2 no. 1** (12 points)
Poiščite enačbo tangentne ravnine na ploskev $\vec r=(u,uv,v)$, da bo vzporedna ravnini $x+y+z=0$.
→ $x+y+z=-1$

**2020_1 no. 1** (12 points)
Izračunajte kot, pod katerim se v točki $T(0,-4,2)$ sekata koordinatni krivulji na ploskvi $\vec r(u,v)=(u\sin v,\ u^2\cos v,\ u)$.
→ $\varphi=\dfrac\pi2$

**2019_4 no. 1** (10 points)
Izračunajte, pod kakšnim kotom se sekata koordinatni krivulji na ploskvi $\vec r(u,v)=(u,uv,v)$, ki potekata skozi točko $Q(\sqrt2,\sqrt6,\sqrt3)$.
→ $\varphi=\dfrac\pi4$

**2018_4 no. 1** (10 points)
Poiščite točko na ploskvi $x^2+2y-z^2=3$, v kateri je tangentna ravnina pravokotna na premico s parametrizacijo $\vec r(t)=(t,t,-t)$.
→ $T\left(1,\frac32,1\right)$

**2018_3 no. 2** (10 points)
Vzemimo ploskev
$$\vec r(u,v)=\left(u\cos v,\ u\sin v,\ \sqrt{4-u^2}\right).$$
Zapišite enačbo dane ploskve v kartezičnih koordinatah in določi obliko ploskve.
→ $x^2+y^2+z^2=4$, $z\ge0$: the upper half of the sphere with centre in the origin and radius $2$

**2018_2 no. 6** (30 points) [step 2 Surfaces, step 7 Line integrals]
Dana je parametrično podana ploskev $\vec r(u,v)=(u^2,4v^2,-4uv)$.

(a) Izračunajte pod kakšnim kotom se sekata koordinatni krivulji $u=1$ in $v=\frac12$.
(b) Na ploskvi deluje sila $\vec F(u,v)=\left(u,\frac18v,-1\right)$. Izračunajte delo te sile vzdolž poti $u=v-1$ na tej ploskvi od $v=0$ do $v=2$.
→ (a) $\varphi=\frac\pi3$; (b) $A=12$

**2017_2 no. 1**
Poiščite tangentni ravnini na ploskev $x^2+2x+2y^2+2z^2+4z=1$, ki sta pravokotni na premico $x=1,\ \frac{y+2}{-1}=z-1$.
→ $z-y=1$ in $z-y=-3$

**2016_4 no. 1** (20 points)
Določite enačbo tangentne ravnine na ploskev $\vec r(u,v)=(u+2v,\ uv,\ u-v)$ v točki $T(5,2,-1)$.
→ $x-y+z=2$

**2016_3 no. 1**
Poiščite tangentni ravnini na ploskev $x^2-y^4+z^2=18$, ki sta pravokotni na premico $x-1=\frac{z+2}{-1},\ y=1$.
→ $x-z=6$ in $x-z=-6$

**2016_2 no. 1**
Zapišite enačbo tangentne ravnine na enodelni hiperboloid $\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$ v točki $T_0(x_0,y_0,z_0)$.
→ $\frac{2x_0x}{a^2}+\frac{2y_0y}{b^2}-\frac{2z_0z}{c^2}=2$, kar je enako $\frac{x_0x}{a^2}+\frac{y_0y}{b^2}-\frac{z_0z}{c^2}=1$

## step 3 Integral with a parameter (33)

**K1_2026 no. 2** (15 points)
Dana je funkcija, podana z integralom s parametrom:
$$F(t)=\int_t^{2t}(x-t-1)\,dx,\qquad t\in\mathbb R.$$
Poiščite stacionarne točke funkcije $F$, izračunajte vrednost integrala v vsaki od njih in jih klasificirajte.
→ only $t=1$, a local minimum with $F(1)=-\frac12$

**K1_2025 no. 1** (20 points)
Naj bo
$$y(x)=\int_1^{\frac\pi{4x}}\frac{\sin(xz)}z\,dz.$$
(a) Poiščite vse stacionarne točke funkcije $y$.
(b) Pokažite, da funkcija $y$ ustreza diferencialni enačbi
$$x^2y''+xy'=-x\cos x.$$
→ (a) $x=k\pi$, $k\in\mathbb Z\setminus\{0\}$; (b) the equation holds

**K1_2024 no. 3** (20 points)
Za $x>0$ poiščite stacionarne točke funkcije
$$F(x)=\int_{\frac\pi{4x^2}}^{\frac1x}\frac{\cos\left(x^2y\right)}y\,dy.$$
→ $x=\frac\pi2+k\pi$, $k\in\mathbb N\cup\{0\}$

**K1_2023 no. 3** (20 points)
Pokažite, da je integral s parametrom
$$F(b)=\int_0^{\pi/2}\frac{\log\left(b^2\cos^2x+\sin^2x\right)}{\cos^2x}\,dx,\quad\text{kjer } b>0,$$
linearna funkcija. To linearno funkcijo nato tudi poiščite.
→ $F(b)=\pi b-\pi$

**K1_2022 no. 2** (15 points)
Poiščite stacionarne točke funkcije
$$F(y)=\int_{\sqrt{\frac\pi{4y}}}^1\frac{\cos(x^2y)}x\,dx.$$
→ $y_k=\frac\pi2+k\pi$, $k\in\mathbb Z$

**K1_2021 no. 3** (20 points)
Elektrotehnični zanesenjaki Kristijan, Matej in Selena so sestavili napravo, s katero so lahko uravnavali izhodno napetost po enačbi
$$U(x)=\int_{\frac\pi{2x}}^{\frac\pi x}\frac{\cos^2(xy)}{y}\,dy,\quad x>0.$$
Kljub pravilni izdelavi naprave so zgroženo ugotovili, da se izhodna napetost ob spreminjanju vrednosti $x$ ne spreminja.

Zakaj? Odgovor utemeljite!
→ $U'(x)=0$, so $U$ is a constant function

**K2_2020 no. 2** (25 points)
S pomočjo odvajanja ali integriranja integrala s parametrom
$$F(a)=\int_{\frac a2}^{\frac{a\sqrt3}2}\frac{dx}{\sqrt{a^2-x^2}}$$
izračunajte integral s parametrom
$$G(a)=\int_{\frac a2}^{\frac{a\sqrt3}2}\frac{dx}{\sqrt{(a^2-x^2)^3}},$$
kjer je $a\ne0$.
→ $G(a)=\dfrac{2\sqrt3}{3a|a|}$

**K1_2019 no. 2** (15 points)
Pokažite, da funkcija
$$y(x)=\int_{\frac1x}^\infty\frac{e^{1-xz}}{1-z}\,dz,\qquad0<x<1,$$
zadošča diferencialni enačbi $y'+y=\frac1{x-1}$. Enakomerne konvergence integralov ni potrebno preverjati.
→ $y'+y=\frac1{x-1}$ holds

**K1_2018 no. 1** (15 points)
Pokažite, da je funkcija $f(x)=\int_0^{\frac1{x^2}}\frac{\sin(\pi+x^2y)}{y}\,dy$ konstantna.
→ $f'(x)=0$, so $f$ is constant

**K1_2017 no. 3** (10 points)
Izračunajte odvod funkcije
$$F(x)=\int_0^{\frac{\pi}{2x}}\frac{\sin(xy)}{y}\,dy.$$
→ $F'(x)=0$

**K1_2015 no. 2**
Pokažite, da funkcija
$$y(x)=\int_0^1\frac{\sin(xz)}{z^2+1}\,dz$$
ustreza diferencialni enačbi
$$xy''-xy=\cos x-1.$$
→ enačba velja, dokazano.

**2026_1 no. 3** (15 points)
Pokažite, da je integral s parametrom
$$f(y)=\int_{\frac{\pi}{2y}}^{\frac{\pi}{4y}}\frac{\cos(2xy)}{x}\,dx$$
konstantna funkcija.
→ $f'(y)=0$, zato je $f$ konstantna.

**2025_4 no. 1** (15 points)
Izračunajte $F'(1)$ za funkcijo
$$F(y)=\int_{2y}^{\infty}\frac{e^{-xy}}{x}\,dx,\quad y>0.$$
*Opomba:* Enakomerno konvergenco lahko kar privzamete in je ni treba preverjati.
→ $F'(1)=-\dfrac{2}{e^2}$

**2025_3 no. 1** (15 points)
Izračunajte vsaj 2 različni stacionarni točki integrala s parametrom
$$F(x) = \int_x^{2x}t^{2025}\sin(t)\,dt.$$
→ for example $x = k\pi$, $k\in\mathbb Z$ (any two of them)

**2025_1 no. 1** (15 points)
Izračunajte $F'(1)$ za funkcijo
$$F(y) = \int_0^y\frac{\log(1+xy)}{x}\,dx.$$
→ $F'(1) = 2\log2 = \log4$

**2024_3 no. 1** (15 points)
Poiščite stacionarne točke funkcije
$$F(x) = \int_{\sqrt{\frac{\pi}{4x}}}^1 \frac{\cos(xy^2)}{y}\,dy.$$
→ $x_k = \frac\pi2+k\pi$, $k\in\mathbb Z$

**2024_1 no. 1** (15 points)
Izdelali ste napravo, s katero lahko za $x \in \left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$ spreminjate napetost po formuli
$$U(x) = \int_1^{\frac{\pi}{3x}} \frac{\cos(xz)}{z}\,dz.$$
Izračunajte, na kakšni vrednosti parametra $x$ morate nastaviti vašo napravo, da bo napetost najmanjša oziroma največja.
→ minimum at $x_1 = \frac{\pi}{2}$, maximum at $x_2 = \frac{3\pi}{2}$.

**2023_3 no. 1** (15 points)
Izračunajte vsaj 2 različni stacionarni točki integrala s parametrom $F(x)=\int_x^{2x}t^{2023}\sin(t)\,dt.$
→ for example $x=k\pi$, $k\in\mathbb Z$ (any two of them)

**2023_2 no. 2** (15 points)
Imamo potenciometer, s katerim lahko spreminjamo gostoto naboja na dani ploskvi po funkciji $\rho(x)=\int_{x^2}^{x^2+1}e^{-t^2}\,dt.$
Na kakšno vrednost $x$ naj nastavimo ta potenciometer, da se bo nabralo največ naboja? Dejstva, da je dobljena stacionarna točka res maksimum, ni treba preverjati.
→ $x=0$

**2023_1 no. 4** (25 points)
Naj za $x>0$ velja $y(x)=\int_1^{\frac{\pi}{6x}}\frac{\sin(xz)}{z}\,dz.$
(a) Pokažite, da funkcija $y(x)$ ustreza diferencialni enačbi $xy''+y'=-\cos x.$
(b) Poiščite vse lokalne minimume in maksimume funkcije $y(x)$.
→ (a) shown; (b) $x=k\pi$, $k\in\mathbb N$: local maximum for even $k$, local minimum for odd $k$

**2022_3 no. 1** (15 points)
Določite stacionarne točke funkcije $F(x)=\frac{e^{-x}}{2}+\int_{x}^{x^2}\frac{e^{-\frac{y}{x}}}{y}\,dy,\quad x>1.$
→ $x=2$

**2022_2 no. 1** (15 points)
Pokažite, da funkcija
$$y(x)=\int_0^1\frac{\cos(xz)}{z^2+4}\,dz$$
ustreza diferencialni enačbi
$$xy''(x)-4xy(x)=-\sin(x).$$
→ the equation holds

**2022_1 no. 1** (15 points)
Pokažite, da je funkcija
$$f(x)=\int_{\frac\pi{2x}}^{\frac\pi{4x}}\frac{\cos(2xy)}y\,dy$$
konstantna funkcija.
→ $f'(x)=0$, so $f$ is constant

**2021_1 no. 1** (10 points)
Poiščite stacionarne točke integrala s parametrom
$$f(x)=\int_x^{x^3}\frac{5}{\log^3 t}\,dt,$$
kjer je $x>1$.
→ $x=3$

**2020_3 no. 2** (15 points)
Poiščite stacionarne točke funkcije podane kot integral s parametrom
$$F(y)=\int_{y^2}^{y^2+2}\left(2-e^{2-x^2}\right)dx.$$
→ $y=0$ is the only stationary point.

**2020_1 no. 2** (12 points)
Pokažite, da je integral s parametrom
$$f(x)=\int_{\frac\pi{2x}}^{\frac\pi{4x}}\frac{\cos2xy}y\,dy$$
konstantna funkcija.
→ $f'(x)=0$, so $f$ is constant.

**2019_2 no. 4** (12 points)
Poiščite funkcijo $g(x) = y''(x) - y(x)$, kjer je
$$y(x) = \int_0^{\pi/x} \frac{\sin(xz)}{z^2+1}\,dz.$$
→ $g(x) = -\dfrac{\pi^2+2x^2}{x(\pi^2+x^2)}$

**2019_1 no. 5** (30 points)
Naj za $x>0$ velja
$$y(x)=\int_1^{\frac\pi{3x}}\frac{\cos(xz)}z\,dz.$$

(a) Pokažite, da funkcija $y(x)$ ustreza diferencialni enačbi
$$xy''+y'=\sin x.$$
(b) Poiščite vse lokalne minimume in maksimume funkcije $y(x)$.
→ (a) the equation holds; (b) $x=\frac\pi2+k\pi$, $k\in\mathbb N_0$: local minimum for even $k$, local maximum for odd $k$

**2018_4 no. 2** (10 points)
Pokažite, da funkcija
$$y(x)=\int_0^xe^{x^2-t^2}\,dt$$
zadošča diferencialni enačbi $y'-2xy=1$.
→ $y'-2xy=1$ holds

**2018_2 no. 3** (10 points)
Določite stacionarno točko funkcije
$$F(x)=e^{-x}+\int_{\frac1x}^1\frac{e^{-tx}}t\,dt.$$
→ $x=1$

**2017_3 no. 2**
Pat in Mat sta sestavila napravo, s katero sta lahko uravnavala izhodno napetost po enačbi $U(x)=\int_{\frac\pi x}^{\frac\pi{2x}}\frac{\cos(xy)}{y}\,dy$. Kljub pravilni izdelavi naprave sta ugotovila, da se izhodna napetost ob spreminjanju vrednosti $x$ ne spreminja. Zakaj? Odgovor utemeljite!
→ $U'(x)=0$, zato je $U(x)$ konstantna funkcija

**2017_1 no. 2** (20 points)
S pomočjo odvajanja dokažite, da je funkcija $f(a)=\int_{\frac1a}^{\infty}\frac{e^{1-ax}}{x}\,dx$ na območju $a>0$ konstantna.
→ $f'(a)=0$ za vse $a>0$, zato je $f$ konstantna

**2016_3 no. 2**
Poiščite stacionarne točke funkcije $F(x)=\int_{\sqrt{\frac{\pi}{4x}}}^{1}\frac{\cos(xy^2)}{y}\,dy$.
→ $x_k=\frac\pi2+k\pi,\ k\in\mathbb Z$

## step 4 Double integral (23)

**K1_2024 no. 4** (20 points)
Najprej določite in skicirajte območje integriranja dvakratnega integrala
$$\int_0^{\pi^2}dx\int_{\sqrt x}^\pi\cos\left(\frac xy\right)dy.$$
Nato izračunajte tudi vrednost integrala.
→ $\pi$

**K1_2023 no. 2** (15 points)
Najprej določite in skicirajte območje integriranja dvakratnega integrala
$$\int_0^1 dy\int_{2\arcsin y}^{\pi y}2\,dx$$
in nato vrednost integrala tudi izračunajte.
Kaj geometrijsko predstavljata dan dvakratni integral in dobljeni rezultat?
→ $4-\pi$, twice the area of $D$

**K1_2021 no. 2** (15 points)
Dvojni integral
$$\int_0^1dx\int_x^1e^{\frac xy}\,dy$$
rešite tako, da zamenjate vrstni red integriranja.
→ $\frac{e-1}{2}$

**K1_2021 no. 5** (25 points) [step 4 Double integral, step 5 Triple integral]
Izračunajte prostornino telesa, ki je določeno z neenačbami
$$x^2+y^2-2y\le0,\quad x^2+y^2+z\le4,\quad z\ge0.$$
→ $V=\frac{5\pi}2$

**K1_2019 no. 3** (15 points)
Z vpeljavo polarnih koordinat izračunajte dvojni integral
$$\iint_D\frac xy\,dxdy,$$
kjer je $D$ območje podano z neenačbama $x^2+y^2\le2y$ in $y\le x$.
→ $\frac12$

**K2_2018 no. 6**
Izračunajte dvojni integral
$$\iint_{\mathcal D}e^y\,dxdy,$$
kjer je območje $\mathcal D$ določeno z neenačbama $0\le x\le1$ in $0\le x+y\le1$.
→ $e+\dfrac1e-2$

**K1_2018 no. 2** (15 points)
Izračunajte integral
$$\iint_D y\,dxdy,$$
kjer je $D$ območje prikazano na sliki, omejeno s polkrožnico in dvema daljicama.

[Figure: on the left the half circle $x^2+y^2=1$, $x\le0$, from $(0,1)$ through $(-1,0)$ to $(0,-1)$; then the segment from $(0,-1)$ to $(4,-1)$ and the segment from $(4,-1)$ through $(2,0)$ to $(0,1)$. $D$ is the inside.]
→ $-\frac43$

**K1_2017 no. 2** (15 points)
Izračunajte povprečno vrednost funkcije
$$f(x,y)=x^2y$$
nad trikotnikom, ki ga določajo točke $A(0,0)$, $B(5,0)$ in $C(5,5)$.
→ $25$

**K1_2016 no. 2**
Izračunajte ploščino lika, ki je omejen s krivuljama
$$x^2+y^2-4x=0\quad\text{in}\quad x^2+y^2-4y=0.$$
Določite še njegovo težišče (ustrezne formule poiščite v priročniku, Bronštajn), če je ploščinska gostota lika enaka $\rho(x,y)=1$. Odgovor utemeljite računsko!
→ $S=2(\pi-2)$, $T(1,1)$

**2026_2 no. 2** (15 points)
Izračunajte dvojni integral
$$\iint_D\sqrt{x^2+y^2}\,dx\,dy,$$
kjer je območje $D$ omejeno s krivuljo $x^2+y^2=2ax$, $a>0$ in je $y\ge0$.
→ $\dfrac{16a^3}{9}$

**2023_4 no. 1** (15 points)
Integracijski območji integralov v vsoti $\int_0^1dy\int_{1-\sqrt y}^{1+\sqrt y}f(x,y)\,dx+\int_1^edy\int_{\log y}^{2}f(x,y)\,dx$ čim bolj natančno skicirajte in nato zamenjajte vrstni red integriranja (pri čemer dobljenih integralov ni potrebno izračunati).
→ $\int_0^1dx\int_{x^2-2x+1}^{e^x}f(x,y)\,dy+\int_1^2dx\int_{x^2-2x+1}^{e}f(x,y)\,dy$

**2022_4 no. 4** (25 points)
Narediti želimo kondenzator iz dveh enakih ravnih vzporednih plošč nenavadne oblike, ki je opisana z neenačbama $\sqrt x<y<\sqrt{2x},\quad x<y<2x.$ Kakšna bo kapacitivnost takšnega kondenzatorja, če je razmik med ploščama $d$?
Uporabite dejstvo, da se kapacitativnost kondenzatorja iz dveh vzporednih plošč izračuna po formuli $C=\frac{\varepsilon_0A}{d}$, kjer je $A$ ploščina ene plošče in $d$ razdalja med ploščama.
→ $C=\frac{7\varepsilon_0}{16d}$

**2022_3 no. 2** (15 points)
Integracijska območja integralov v vsoti $\int_{-2}^{0}dx\int_{-x-2}^{\sqrt{2x+4}}dy+\int_{0}^{2}dx\int_{\frac{-1-\sqrt{9-4x}}{2}}^{-x+2}dy+\int_{2}^{\frac94}dx\int_{\frac{-1-\sqrt{9-4x}}{2}}^{\frac{-1+\sqrt{9-4x}}{2}}dy,$ čim bolj natančno skicirajte in nato zamenjajte vrstni red integriranja, pri čemer dobljenega integrala NI potrebno izračunati!
→ $\int_{-2}^{0}dy\int_{-y-2}^{-y^2-y+2}dx+\int_{0}^{2}dy\int_{\frac{y^2}{2}-2}^{-y+2}dx$

**2022_1 no. 2** (15 points)
Izračunajte ploščino območja v prvem kvadrantu, ki je določeno z
$$\sin^2\varphi<r<\frac{\sqrt2}2\sin\varphi.$$
→ $\dfrac{4-\pi}{64}$

**2020_3 no. 1** (15 points)
Zamenjajte vrstni red integriranja, pri čemer integralov ni potrebno izračunati:
$$\int_0^1dx\int_{x^2-2x+1}^{e^x}f(x,y)\,dy+\int_1^2dx\int_{x^2-2x+1}^ef(x,y)\,dy$$
→ $\displaystyle\int_0^1dy\int_{1-\sqrt y}^{1+\sqrt y}f(x,y)\,dx+\int_1^edy\int_{\log y}^2f(x,y)\,dx$

**2020_2 no. 6** (26 points) [step 4 Double integral + step 10 Gauss]
Podana je krivulja v polarnih koordinatah: $r=1+\cos\varphi$.

(a) Narišite krivuljo in izračunajte ploščino območja, ki ga omejuje krivulja.
(b) Izračunajte pretok vektorskega polja $\vec V=(x,y,z^2)=(r\cos\varphi,r\sin\varphi,z^2)$ skozi ploskev, ki je podana z
$$r\le1+\cos\varphi,\quad r\sin\varphi\ge0,\quad 0\le z\le1,$$
v smeri zunanje normale.
→ (a) $\dfrac{3\pi}2$, (b) $\dfrac{9\pi}4$

**2019_4 no. 2** (10 points)
Zamenjajte vrstni red integriranja
$$\int_0^1dx\int_{\ln x}^{x^2}f(x,y)\,dy.$$
→ $\displaystyle\int_{-\infty}^0dy\int_0^{e^y}f(x,y)\,dx+\int_0^1dy\int_{\sqrt y}^1f(x,y)\,dx$

**2019_3 no. 1** (12 points)
Izračunajte ploščino območja v prvem kvadrantu, ki je določeno z $\cos^2\varphi < r < \frac{\sqrt2}{2}\cos\varphi$.
→ $\dfrac{4-\pi}{64}$

**2019_1 no. 1** (10 points)
Zamenjajte vrstni red integriranja in nato dobljeni integral izračunajte:
$$\int_0^{\pi^2}dx\int_{-\sqrt x}^{-\frac{\sqrt x}2}\sin\left(\frac xy\right)dy+\int_{\pi^2}^{4\pi^2}dx\int_{-\pi}^{-\frac{\sqrt x}2}\sin\left(\frac xy\right)dy$$
→ $2$

**2018_4 no. 3** (10 points)
Izračunajte posplošeni integral
$$\iint_D\frac{x+1}{y^7}\,dx\,dy,$$
kjer je $D$ neskončno območje prikazano na sliki, omejeno s premico $x=0$ in krivuljo $y=\sqrt{x+1}$.

[Figure: the curve $y=\sqrt{x+1}$ starts at $(-1,0)$ and crosses the $y$ axis at $(0,1)$. The hatched region $D$ lies to the right of the line $x=0$ and above the curve: $x\ge0$, $y\ge\sqrt{x+1}$, unbounded upwards and to the right.]
→ $\dfrac16$

**2018_3 no. 3** (10 points)
Zamenjajte vrstni red integriranja
$$\int_{\frac1e}^1dy\int_{-\log y}^1f(x,y)\,dx+\int_1^edy\int_{\log y}^1f(x,y)\,dx.$$
→ $\displaystyle\int_0^1dx\int_{e^{-x}}^{e^x}f(x,y)\,dy$

**2017_4 no. 2**
Integracijska območja integralov v vsoti
$$\int_{-2}^{0}dx\int_{-x-2}^{\sqrt{2x+4}}dy+\int_0^2dx\int_{\frac{-1-\sqrt{9-4x}}{2}}^{-x+2}dy+\int_2^{\frac94}dx\int_{\frac{-1-\sqrt{9-4x}}{2}}^{\frac{-1+\sqrt{9-4x}}{2}}dy,$$
čim bolj natančno skicirajte in nato zamenjajte vrstni red integriranja, pri čemer dobljenega integrala NI potrebno izračunati!
→ $\displaystyle\int_{-2}^0dy\int_{-y-2}^{-y^2-y+2}dx+\int_0^2dy\int_{\frac{y^2}{2}-2}^{-y+2}dx$

**2016_2 no. 2**
Izračunajte dvojni integral $\iint_D\frac{y}{x}\,dx\,dy$, kjer je $D$ območje podano z neenačbo $x^2+y^2\le x$.
→ $0$

## step 5 Triple integral (15)

**K1_2026 no. 3** (15 points)
Izračunajte prostornino telesa, omejenega s paraboloidom $z=x^2+y^2$, eliptičnim paraboloidom $z=2x^2+y^2$ in valjem $x^2+y^2=1$.
→ $V=\frac\pi4$

**K1_2025 no. 2** (15 points)
Izračunajte maso telesa, ki je določeno z neenačbami
$$z\le0,\quad y\ge x\quad\text{in}\quad1\le x^2+y^2+z^2\le2,$$
če je gostota enaka
$$\rho=5\left(x^2+y^2+z^2\right).$$
→ $m=\left(4\sqrt2-1\right)\pi$

**K1_2024 no. 5** (30 points)
V podjetju izdelujete izdelek, ki ga lahko (po postavitvi v koordinatni sistem) opišete z neenačbama
$$x^2+y^2+z^2\le1\quad\text{in}\quad x\le0.$$
Gostota (tako postavljenega izdelka) je podana z enačbo
$$\rho=\sqrt{x^2+y^2+(z-1)^2}.$$
Izdelati želite 35 kosov izdelka, ki jih boste nato zapakirali v zaščitno embalažo. Računsko utemeljite, ali smete skladiščiti vse zapakirane izdelke na polici z nosilnostjo 100 kg. Pri tem upoštevajte, da zaščitna embalaža prispeva 12 % mase zapakiranega izdelka.
Pri računanju lahko za $\pi$ uporabite približek $\frac{22}7$.
→ one piece $m=\frac{4\pi}5$; all packed pieces weigh 100 kg, so yes, the shelf holds them (exactly at the limit)

**K1_2023 no. 4** (20 points)
Izračunajte maso telesa, ki je omejeno s ploskvama
$$z=\sqrt[4]{x^2+y^2}\quad\text{in}\quad z=\sqrt2$$
in ima gostoto enako $\rho(x,y,z)=z$.
Napišite še trikratni integral, s katerim bi izračunali $z$-koordinato težišča danega telesa (in nato tega integrala ni potrebno izračunati).
→ $m=\frac{4\pi}3$, $\ z_T=\frac3{4\pi}\int_0^{2\pi}d\varphi\int_0^2dr\int_{\sqrt r}^{\sqrt2}z^2r\,dz$

**K1_2022 no. 3** (15 points)
Izračunajte maso telesa, določenega z neenačbami
$$x\ge0,\quad y\ge0,\quad x+y+z-1\le0,\quad z\ge0,$$
če je gostota telesa enaka $\rho=12x$.
→ $m=\frac12$

**K2_2020 no. 1** (10 points)
Izračunajte trojni integral
$$\iiint_V z\;dxdydz,$$
kjer je območje $V$ določeno z neenačbo
$$\sqrt{x^2+y^2}\le z\le4.$$
→ $64\pi$

**K1_2019 no. 5** (25 points)
Nehomogeno telo z gostoto $\rho(x,y,z)=\frac1{\sqrt{x^2+y^2+z^2}}$ je podano z neenačbami
$$x\ge0,\quad y\ge0\quad\text{in}\quad1\le x^2+y^2+z^2\le4.$$

(a) Izračunajte maso telesa.

(b) Določite težišče telesa.
→ (a) $m=\frac{3\pi}{2}$; (b) $T\left(\frac79,\frac79,0\right)$

**K1_2018 no. 4** (25 points)
Izračunajte prostornino telesa podanega z neenačbami $x^2+y^2\le2y$ in $z^2\le x^2+y^2$.
→ $V=\frac{64}{9}$

**K1_2017 no. 5** (30 points)
Izračunajte maso telesa, določenega z
$$y\le-|x|,\quad2x^2+2y^2-4\le z\le x^2+y^2,$$
če je gostota enaka $\rho=3x^2$.
→ $m=4\pi-8$

**K1_2016 no. 3**
Izračunajte trojni integral funkcije
$$f(x,y,z)=x^2+y^2$$
na območju, ki je omejeno s ploskvami
$$x^2+y^2+z^2\le4,\quad y\ge0,\quad z\ge0.$$
→ $\frac{64\pi}{15}$

**2026_3 no. 5** (25 points)
V podjetju izdelujete zaščitni kovinski pokrov, ki ga lahko po postavitvi v koordinatni sistem opišete z neenačbama
$$x^2+y^2+z^2\le1\quad\text{in}\quad y\ge0.$$
Gostota tako postavljenega izdelka je (v ustreznih enotah) podana z enačbo
$$\rho=\sqrt{x^2+y^2+(z-2)^2}.$$
Izdelati želite 20 kosov izdelka. Računsko utemeljite, ali smete skladiščiti vse te izdelke na polici z nosilnostjo 80 kg.
→ $m_1=\dfrac{7\pi}{5}$, $m_{20}=28\pi>84>80$ kg, zato vseh izdelkov ne smemo skladiščiti na tej polici.

**2025_3 no. 2** (15 points)
Izračunajte maso telesa, določenega z
$$x\ge0,\quad y\ge0,\quad z\ge0\quad\text{in}\quad z\le1-x-y,$$
če je gostota telesa enaka $\rho = x$.
→ $m = \frac1{24}$

**2020_3 no. 3** (15 points)
Izračunajte, koliko kubičnih enot materiala je potrebno za izdelavo telesa, ki je določeno z neenačbami
$$x^2+y^2\le z\le4,\quad x^2+y^2\le2.$$
→ $V=6\pi$

**2020_1 no. 5** (26 points)
V podjetju izdelujejo izdelek, ki ga lahko opišete z neenačbami
$$z\ge x^2+y^2-6,\quad z\le-\sqrt{x^2+y^2},\quad x\ge0,\quad y\ge0.$$
Gostota izdelka (gledano v cilindričnih koordinatah), je $\rho=5r\sin(2\varphi)$.

(a) Izračunajte prostornino izdelka.
(b) Izračunajte maso izdelka.
(c) Izračunajte $x$-koordinato težišča izdelka.
→ (a) $V=\dfrac{8\pi}3$, (b) $m=28$, (c) $x_T=\dfrac{52}{63}$

**2017_1 no. 4** (20 points)
Z vpeljavo sferičnih koordinat izračunajte trojni integral $\iiint_D\frac{1}{x^2+y^2+z^2}\,dx\,dy\,dz$, kjer je območje $D$ podano z neenačbami $x^2+y^2+z^2\le4$, $1\le x^2+y^2$ in $z\ge0$.
→ $2\pi\left(\sqrt3-\frac\pi3\right)$

## step 6 Gradient, divergence, rotor, potential (21)

**K2_2025 no. 1** (15 points) [step 6 Gradient, divergence, rotor, potential]
Naj bosta $f$ in $g$ poljubni dvakrat odvedljivi skalarni funkciji. Za vsakega od naslednjih izrazov utemeljite, ali obstaja, in ga v primeru obstoja tudi izračunajte.

(a) $\operatorname{rot}\big(\nabla f\cdot\nabla g\big)$

(b) $\nabla f\cdot\nabla g+f\,\nabla^2g-\operatorname{div}\big(f\,\nabla g\big)$
→ (a) does not exist; (b) exists and equals $0$

**K1_2025 no. 3** (15 points) [step 6 Gradient, divergence, rotor, potential]
Naj bodo dani vektorja $\vec e_1=(1,2,-2)$, $\vec e_2=(0,4,-3)$, točka $T(\log_23,0,2)$ in skalarno polje
$$u(x,y,z)=\frac{2^x}{\log2}+\sin\left(yz^2\right).$$
Utemeljite, ali se polje $u$ v točki $T$ spreminja hitreje v smeri vektorja $\vec e_1$ ali v smeri vektorja $\vec e_2$.
Poiščite še kak vektor, da se v njegovi smeri polje $u$ spreminja hitreje kot v smeri vektorjev $\vec e_1$ in $\vec e_2$.
→ faster along $\vec e_1$ ($\frac{11}3>\frac{16}5$); even faster e.g. along $\vec e=(3,4,0)$ (derivative 5)

**K2_2024 no. 1** (15 points) [step 6 Gradient, divergence, rotor, potential]
Naj bodo dani vektorja $\vec e_1=(3,4,0)$, $\vec e_2=(-2,2,1)$, točka $T(2,0,1)$ in skalarno polje $u=xyz^2-xz$.

Utemeljite, ali se polje $u$ v točki $T$ spreminja hitreje v smeri vektorja $\vec e_1$ ali v smeri vektorja $\vec e_2$.

Poiščite še kak vektor, da se v njegovi smeri polje $u$ spreminja hitreje kot v smeri vektorjev $\vec e_1$ in $\vec e_2$.
→ faster along $\vec e_2$ ($\frac43>1$); for example $\vec e=(-1,2,-2)$ with derivative $3$

**K2_2022 no. 1** [step 6 Gradient, divergence, rotor, potential]
Naj bodo dani vektorja $\vec e_1=(-3,0,4)$, $\vec e_2=(4,-2,4)$, točka $T(1,-1,1)$ in skalarno polje $u=xy^2z^3+x$.

Utemeljite, ali se dano skalarno polje $u$ v točki $T$ spreminja hitreje v smeri vektorja $\vec e_1$ ali v smeri vektorja $\vec e_2$.

Poiščite še kak vektor, da se v njegovi smeri dano skalarno polje $u$ spreminja hitreje kot v smeri vektorjev $\vec e_1$ in $\vec e_2$.
→ faster along $\vec e_2$ ($\frac65<4$); faster than both for example along $\vec e=(2,-2,3)$, with derivative $\sqrt{17}$

**K2_2022 no. 3** [step 6 Gradient, divergence, rotor, potential, step 7 Line integrals]
Z upoštevanjem dejstva (ki ga ni treba preverjati), da je krivuljni integral
$$\int_{\mathcal C}\big(3x^2y^2z\big)dx+\big(2+2x^3yz\big)dy+\big(x^3y^2\big)dz$$
neodvisen od poti, ga izračunajte za primer, ko je $\mathcal C$ pot od $A(0,1,2)$ do $B(4,2,0)$.
→ $2$

**K2_2021 no. 1** (15 points) [step 6 Gradient, divergence, rotor, potential]
Naj bodo $f$, $g$ in $h$ poljubne dvakrat zvezno odvedljive skalarne funkcije treh spremenljivk. Za vsakega od naslednjih izrazov utemeljite, ali obstaja, in ga v primeru obstoja tudi izračunajte.

(a) $\operatorname{rot}(f\nabla g)-\nabla f\times\nabla g$

(b) $\operatorname{rot}\big(\operatorname{div}(f\nabla g)-\nabla f\cdot\nabla g\big)$
→ (a) exists and equals $(0,0,0)$; (b) does not exist

**K2_2019 no. 1** (15 points) [step 6 Gradient, divergence, rotor, potential]
Naj bodo dani vektorja $\vec e_1=(1,2,-2)$, $\vec e_2=(0,3,-4)$, točka $T(1,1,1)$ in skalarno polje $u=x^2y^2-xyz$.

Utemeljite, ali se polje $u$ v točki $T$ spreminja hitreje v smeri vektorja $\vec e_1$ ali v smeri vektorja $\vec e_2$.

Poiščite še kak vektor, da se v njegovi smeri polje $u$ spreminja hitreje kot v smeri vektorjev $\vec e_1$ in $\vec e_2$.
→ faster along $\vec e_1$ ($\frac53>\frac75$); faster than both for example along $\vec e=(1,1,-1)$, with derivative $\sqrt3$

**K2_2018 no. 1** [step 6 Gradient, divergence, rotor, potential]
Določite parameter $a$ tako, da bo vektorsko polje
$$\vec V=\left(\frac{e^{x/y}}{y},\ \frac{a\,x\,e^{x/y}}{y^2},\ z\right)$$
potencialno in izračunajte njegov potencial.
→ $a=-1$, $u=e^{x/y}+\dfrac{z^2}{2}+C$

**K2_2017 no. 1** (12 points) [step 6 Gradient, divergence, rotor, potential]
Naj bosta $f$ in $g$ poljubni dvakrat odvedljivi skalarni funkciji. Za vsakega od naslednjih izrazov utemeljite, ali obstaja, in ga v primeru obstoja tudi izračunajte.

(a) $\operatorname{div}(f\,\nabla g) - f\,\nabla^2 g - \nabla f\cdot\nabla g$

(b) $\operatorname{grad}\big((g\,\nabla f)\times(f\,\nabla g)\big)$
→ (a) exists and equals $0$; (b) does not exist

**K2_2015 no. 1** [step 6 Gradient, divergence, rotor, potential, step 9 Surface integrals]
Naj bo $u=x^2+y^2+z^2$ skalarno polje in $A(1,1,1)$ dana točka.
(a) Izračunajte smerni odvod danega skalarnega polja $u$ v točki $A$ in smeri najhitrejšega spreminjanja.
(b) Kaj so nivojske ploskve danega skalarnega polja $u$?
(c) Izračunajte
$$\iint_Su\,dS,$$
kjer je $S$ nivojska ploskev danega skalarnega polja $u$, ki vsebuje točko $A$.
→ (a) $2\sqrt3$; (b) spheres centred at the origin, radius $\sqrt C$; (c) $36\pi$

**2026_2 no. 3** (15 points) [step 6 Gradient, divergence, rotor, potential]
Ali je vektorsko polje
$$\vec V=\Big(yz-xy,\;xz-\frac{x^2}{2}+yz^2,\;xy+y^2z\Big)$$
potencialno? Odgovor utemeljite računsko. Če je polje potencialno, poiščite potencial danega vektorskega polja.
→ da, $u(x,y,z)=xyz-\dfrac{x^2y}{2}+\dfrac{y^2z^2}{2}+K$

**2025_3 no. 3** (15 points) [step 6 Gradient, divergence, rotor, potential]
Naj bosta $\vec a,\vec b$ dana vektorja in $\vec r = (x,y,z)$. Določite
$$\operatorname{rot}\left(\vec a(\vec b\cdot\vec r)\right).$$
→ $\vec b\times\vec a$

**2021_3 no. 2** (10 points) [step 6 Gradient, divergence, rotor, potential]
Naj bo električni potencial med dvema koncentričnima valjema enak
$$u=130+30\log(x^2+y^2).$$
Poiščite električno polje $\vec E$ v točki $T(3,3,z_0)$.
→ $\vec E(3,3,z_0)=(10,10,0)$

**2019_4 no. 3** (15 points) [step 6 Gradient, divergence, rotor, potential]
Poenostavite izraz $\operatorname{div}(r\vec r)$ in ga izrazite z $r$, pri čemer je $\vec r$ krajevni vektor splošne točke v prostoru, $r$ pa njegova dolžina.
→ $4r$

**2019_3 no. 3** (12 points) [step 6 Gradient, divergence, rotor, potential]
Poenostavite izraz $\operatorname{rot}\left(\vec a(\vec b\cdot\vec r)\right)$, kjer sta $\vec a$ in $\vec b$ dana konstantna vektorja ter $\vec r$ krajevni vektor do poljubne točke v prostoru.
→ $\vec b\times\vec a$

**2019_2 no. 1** (10 points) [step 6 Gradient, divergence, rotor, potential]
Naj bo električni potencial enak $u = 110 + 10\log(x^2+y^2)$. Poiščite električno polje $\vec E$ v točki $T(2,4,z_0)$.
→ $\vec E(2,4,z_0) = (2,4,0)$

**2019_1 no. 2** (10 points) [step 6 Gradient, divergence, rotor, potential]
Naj bosta $f$ in $g$ poljubni dvakrat odvedljivi skalarni funkciji. Za vsakega od naslednjih izrazov utemeljite, ali obstaja, in ga v primeru obstoja tudi izračunajte.

(a) $\operatorname{rot}\left((f\nabla g)\cdot(g\nabla f)\right)$
(b) $\operatorname{div}\left(\operatorname{grad}(fg)\right)-g\nabla^2f-2\nabla f\cdot\nabla g$
→ (a) does not exist; (b) $f(g_{xx}+g_{yy}+g_{zz})=f\,\nabla^2g$

**2018_2 no. 4** (10 points) [step 6 Gradient, divergence, rotor, potential]
Dano je potencialno vektorsko polje $\vec V$ s potencialom $u$, pri čemer je $u$ dvakrat zvezno parcialno odvedljiva funkcija. Pokažite, da je tudi polje $u\vec V$ potencialno.
→ $\operatorname{rot}(u\vec V)=\vec0$, so $u\vec V$ is a potential field

**2018_1 no. 2** (10 points) [step 6 Gradient, divergence, rotor, potential]
Naj bodo dani vektorja $\vec e_1=(3,0,-4)$, $\vec e_2=(2,1,-2)$, točka $T(0,1,1)$ in skalarno polje $u=xy-z^2$.
Utemeljite, ali se polje $u$ v točki $T$ spreminja hitreje v smeri vektorja $\vec e_1$ ali v smeri vektorja $\vec e_2$.
Poiščite še kak vektor, da se v njegovi smeri polje $u$ spreminja hitreje kot v smeri vektorjev $\vec e_1$ in $\vec e_2$.
→ faster along $\vec e_1$ ($\frac{11}5>2$); an even faster direction is $\vec e=(1,0,-2)$ with derivative $\sqrt5$

**2017_3 no. 3** [step 6 Gradient, divergence, rotor, potential, step 9 Surface integrals]
Naj bo $u=z-x^2-y^2$ skalarno polje in $T(1,1,2)$ dana točka.
(a) Izračunajte smerni odvod danega skalarnega polja $u$ v točki $T$ in smeri najhitrejšega spreminjanja.
(b) Kaj so nivojske ploskve danega skalarnega polja $u$?
(c) Izračunajte $\iint_S(5+20x^2+20y^2)\,dS$, kjer je $S$ tisti del nivojske ploskve danega skalarnega polja $u$ skozi točko $T$, kjer velja $z<2$.
→ (a) $3$; (b) paraboloidi $z=x^2+y^2+C$; (c) $121\pi$

**2016_2 no. 3** [step 6 Gradient, divergence, rotor, potential]
Določite konstante $a$, $b$ in $c$ tako, da bo vektorsko polje $V=(x+2y+az)\vec i+(bx-3y-z)\vec j+(4x+cy+2z)\vec k$ irotacionalno.
→ $a=4,\ b=2,\ c=-1$

## step 7 Line integrals (30)

**K2_2025 no. 4** (25 points)
Izračunajte, koliko naboja $Q$ je na polarno podani krivulji
$$r=5\varphi^2,$$
kjer je $-1\le\varphi\le0$, če je dolžinska gostota naboja enaka
$$\rho=\varphi^2+1.$$
→ $Q=8$

**K2_2024 no. 2** (15 points)
Izračunajte količino električnega naboja $Q$ na krivulji
$$\vec r(t)=\big(-t^3,\,2t^3,\,3t^3\big),$$
od točke $A(-8,16,24)$ do točke $B(-1,2,3)$, če je dolžinska gostota naboja enaka $\rho=|y|$.
→ $Q=63\sqrt{14}$

**K2_2023 no. 1** (15 points)
Z viličarjem nosilnosti 4000 kg želite dvigniti paleto s 1500 kosi žice, ki ima ob postavitvi v ravnino enačbo
$$r=\sin\varphi,\quad 0<\varphi<\pi$$
in dolžinsko gostoto $\rho=\frac1\pi+|\cos\varphi|\ \frac{\text{kg}}{\text{m}}$. Enota v koordinatnem sistemu je dolga 1 m. Računsko utemeljite, ali lahko to varno storite (zgolj z vidika nosilnosti).
→ No, it is not safe: $m=3$ kg per wire, $4500$ kg in total.

**K2_2022 no. 2**
Žico, ki jo po postavitvi v koordinatni sistem opišemo z
$$\vec r(t)=\left(2t,\ t^2,\ \frac{t^3}3\right),\quad\text{kjer } 0<x<4,$$
bi radi neenakomerno naelektrili z dolžinsko gostoto naboja $\rho=y$.

Utemeljite, ali lahko to storimo brez kršitve varnostnega pravila, ki pravi, da celotna količina naboja ne sme biti več kot 12.
→ $Q=\dfrac{176}{15}<\dfrac{180}{15}=12$, so the rule is not broken

**K2_2021 no. 2** (15 points)
Janezek ima posebno togo žico, katere obliko bi ob postavitvi v koordinatni sistem lahko opisali s funkcijo
$$\vec r(t)=\left(1+3\sin\frac{4t}{13},\ 3\cos\frac{4t}{13},\ 1-\frac{5t}{13}\right)$$
od točke $A\left(\frac52,\frac{3\sqrt3}2,1-\frac{5\pi}{24}\right)$ do točke $B(1,3,1)$.

Utemeljite, ali bo Janezek ob prenašanju te žice kršil zdravnikovo navodilo, da zaradi poškodbe kolena ne sme prenašati stvari z maso nad 5 kg, če veste, da je dolžinska gostota te žice enaka $\rho=|y|$ kilogramov na dolžinsko enoto.
→ $m=\dfrac{39}8$ kg $<5$ kg, so he does not break the instruction

**K2_2021 no. 3** (10 points)
Izračunajte
$$\int_{\mathcal C}\big(z+4x^2,\ x+y,\ z-xy\big)\cdot d\vec r,$$
kjer je krivulja $\mathcal C$ podana z
$$\vec r(t)=(t,t^2,t^3)$$
od točke $A(1,1,1)$ do točke $B(-1,1,-1)$.
→ $-4$

**K2_2018 no. 2**
Izračunajte krivuljni integral
$$\int_{\mathcal C}\sqrt z\,ds,$$
kjer je krivulja $\mathcal C$ daljica od točke $A(1,0,3)$ do točke $B(-2,3,0)$.
→ $6$

**K2_2018 no. 4** [step 7 Line integrals, step 11 Stokes]
Krivuljni integral
$$\int_{\mathcal C}x^2dy+x\,dz,$$
kjer je krivulja $\mathcal C$ presek med paraboloidom $z=x^2+y^2$ in ravnino $z=2y$, orientirana v nasprotni smeri urinega kazalca gledano iz pozitivne strani osi $z$, izračunajte na dva načina:

(a) po definiciji ustreznega krivuljnega integrala,

(b) s pomočjo ustreznega ploskovnega oziroma dvojnega integrala.
→ $2\pi$ both ways

**K2_2017 no. 4** (32 points)
Izračunajte, koliko naboja je na polarno podani krivulji
$$r=5\varphi^2,$$
kjer je $-1\le\varphi\le2$, če je dolžinska gostota naboja enaka
$$\rho=\varphi^2+1?$$
→ $16+48\sqrt2$

**K2_2015 no. 2** [step 7 Line integrals, step 11 Stokes]
(a) Po definiciji krivuljnega integrala izračunajte
$$\int_{\mathcal C}2y\,dx+x\,dz,$$
kjer je krivulja $\mathcal C$ presek ploskev $z=x^2+y^2$ in $z=2y+3$, orientirana v smeri urinega kazalca gledano iz $T(0,0,0)$.
(b) Izračunajte dan integral z uporabo Stokesove formule.
(c) Ali je $\int_{\mathcal C}2y\,dx+x\,dz$ neodvisen od poti $\mathcal C$?
→ (a) $0$; (b) $0$; (c) no, the integral depends on the path

**2025_1 no. 4** (30 points) [step 7 Line integrals, step 6 Gradient, divergence, rotor, potential]
Dan je krivuljni integral
$$\int_C2y\,dx+x\,dz.$$

(a) Računsko utemeljite, ali je dan krivuljni integral neodvisen od integracijske poti $C$.

(b) Izračunajte dan krivuljni integral za primer, ko je krivulja $C$ presek ploskev
$$z = x^2+y^2\quad\text{in}\quad z = 2y+3,$$
orientirana v smeri urinega kazalca gledano iz $T(0,0,0)$.
→ (a) it is not independent of the path; (b) $0$

**2024_3 no. 5** (30 points) [step 7 Line integrals, step 11 Stokes]
Krivuljni integral
$$\int_C x^2\,dy+x\,dz,$$
kjer je krivulja $C$ presek med paraboloidom $z = x^2+y^2$ in ravnino $z = 2y$, orientirana v nasprotni smeri urinega kazalca gledano iz pozitivne strani osi $z$, izračunajte na dva načina:

(a) po definiciji ustreznega krivuljnega integrala,

(b) s pomočjo ustreznega ploskovnega oziroma dvojnega integrala.
→ $2\pi$ both ways

**2024_2 no. 4** (25 points) [step 7 Line integrals, step 1 Curves]
V podjetju imate polizdelek, ki ga lahko ob postavitvi v koordinatni sistem modelirate s ploskvijo $z = (x-1)^2+y^2$. Nato ga zgoraj odrežete po ploskvi $z = 5-2x$.

(a) Izračunajte parametrično obliko krivulje, ki opiše rob, kjer ste rezali (tj. presek zgoraj omenjenih ploskev).

(b) Proces nadaljnje proizvodnje zahteva nanos tankega sloja lepila na tisti del omenjenega roba, kjer velja $x \ge 0$ in $y \ge 0$. Lepilo nanašate s spreminjajočo se gostoto mase na dolžinsko enoto po funkciji $\rho = 3xy$. Kolikšna je masa nanesega lepila?
→ (a) $\vec r(\varphi) = (2\cos\varphi, 2\sin\varphi, 5-4\cos\varphi)$, $0\le\varphi<2\pi$; (b) $m = 10\sqrt5-2$

**2023_4 no. 2** (10 points)
Izračunajte količino električnega naboja $Q$ na krivulji $\vec r(t)=(2t,5t,14t),\ \text{kjer }0\le t\le2,$ če je dolžinska gostota naboja enaka $\rho=|x|$.
→ $Q=60$

**2023_2 no. 1** (15 points)
Izračunajte krivuljni integral $\int_{\mathcal C}(yz+3x^2)\,dx+(xz-z+\arctan x)\,dy+(xy-y)\,dz,$ kjer je krivulja $\mathcal C$ daljica od točke $A(1,-1,-2)$ do točke $B(3,-1,1)$.
→ $24$

**2022_4 no. 2** (15 points)
Izračunajte količino električnega naboja $Q$ na krivulji $\vec r(t)=\left(1+2\sin\frac t5,\;2\cos\frac t5,\;1-\frac45t\right)$ od točke $A(1,2,1)$ do točke $B\left(2,\sqrt3,1-\frac{2\pi}{3}\right)$, če je dolžinska gostota naboja enaka $\rho=2|y|$.
→ $Q=4\sqrt5$

**2022_2 no. 5** (25 points)
Izračunajte, koliko naboja je na polarno podani krivulji
$$r=5\varphi^2,$$
kjer je $-3\le\varphi\le1$, če je dolžinska gostota naboja enaka
$$\rho=\varphi^2+1.$$
→ $16+104\sqrt{13}$

**2022_1 no. 5** (30 points) [step 7 Line integrals, step 11 Stokes]
Integral
$$\int_{\mathcal C}y^2\,dx+y\,dz,$$
kjer je krivulja $\mathcal C$ presek med paraboloidom $z=x^2+y^2$ in ravnino $z=4x$, orientirana v nasprotni smeri urinega kazalca gledano iz pozitivne smeri osi $z$, izračunajte na dva načina:

(a) po definiciji ustreznega krivuljnega integrala,

(b) z uporabo ustreznega integralskega izreka.
→ $-16\pi$ both ways

**2020_3 no. 4** (30 points)
Izračunajte, kolikšno delo opravi sila $\vec F=(y,x,3x+y)$ po krivulji $\mathcal C$
$$(x-1)^2+2y^2-z=0,\quad 3x+y=0$$
od točke $T_1(1,-3,18)$ do točke $T_2(0,0,1)$.
*Namig:* Velja $A=\int_{\mathcal C}\vec F\cdot d\vec r$.
→ $A=3$

**2019_3 no. 2** (12 points)
Izračunajte krivuljni integral vektorskega polja $\int_{\mathcal C}xy\,dy$ od točke $T_1(0,0,1)$ do točke $T_2(3,1,e^{\sin3})$ po krivulji $\mathcal C$, ki je dana s presekom ploskev v eksplicitni obliki: $y=\frac x3$, $z=e^{\sin x}$.
→ $1$

**2019_2 no. 3** (12 points)
Izračunajte maso krivulje
$$\vec r(t) = \left(1-\frac{3t}{5},\ 1+2\sin\frac{2t}{5},\ 2\cos\frac{2t}{5}\right)$$
od točke $A\left(1-\frac{\pi}{2},\,1+\sqrt3,\,1\right)$ do točke $B(1,1,2)$, če je dolžinska gostota enaka $\rho = 2|z|$.
→ $m = 5\sqrt3$

**2019_1 no. 3** (10 points)
Izračunajte
$$\int_{\mathcal C}(y^2-x-1)\,dx+\arctan\frac xy\,dy,$$
kjer je $\mathcal C$ krivulja $x=y^2$ od točke $A(0,0)$ do točke $B(1,1)$.
→ $\dfrac\pi4-1-\dfrac{\log2}2$

**2018_4 no. 4** (10 points) [step 7 Line integrals, step 6 Gradient, divergence, rotor, potential]
Izračunajte integral
$$\int_{\mathcal C}2xz\,dx+2yz\,dy+y^2\,dz,$$
kjer je $\mathcal C$ daljica od točke $A(1,1,0)$ do točke $B(0,1,1)$. Ali je dani integral odvisen od izbire poti med točkama $A$ in $B$? Odgovor utemeljite.
→ $\frac23$; the integral depends on the path

**2018_3 no. 4** (10 points)
Izračunajte količino električnega naboja $Q$ na krivulji
$$\vec r(t)=(3t,4t,12t),\quad0\le t\le1,$$
če je dolžinska gostota naboja enaka $\rho=y$.
→ $Q=26$

**2018_3 no. 5** (35 points) [step 7 Line integrals, step 11 Stokes]
Integral
$$\int_{\mathcal C}y^2\,dx+y\,dz,$$
kjer je $\mathcal C$ presek med ravnino $z=2x$ in paraboloidom $z=x^2+y^2$, orientirana v nasprotni smeri urinega kazalca gledano iz izhodišča, izračunajte na dva načina:

(a) po definiciji ustreznega krivuljnega integrala,
(b) z uporabo ustreznega integralskega izreka.
→ $-2\pi$

**2017_4 no. 3**
Izračunajte krivuljni integral
$$\int_{\mathcal C}(z^3-2x^2)\,dx+(y^2-2z)\,dy+(e^y\arctan x)\,dz,$$
kjer je krivulja $\mathcal C$ daljica od točke $A(-1,1,2)$ do točke $B(1,2,2)$.
→ $13$

**2017_3 no. 1**
Izračunajte maso krivulje $x^2+y^2=x,\ z=0$, če je dolžinska gostota enaka $\rho=\sqrt{x^2+y^2}$.
→ $2$

**2017_2 no. 2**
Izračunajte količino električnega naboja $Q$ na krivulji $\vec r(t)=\left(\log\frac{3+t}{3-t},\ t,\ 2\sqrt3\arcsin\frac t3\right)$, kjer $0\le t\le1$, če je dolžinska gostota naboja enaka $\rho=|y|$.
→ $\frac12-9\log2+6\log3$

**2016_4 no. 2** (20 points) [step 7 Line integrals, step 6 Gradient, divergence, rotor, potential]
Dokažite, da je integral $\int_{\mathcal C}2xz^3\,dx+e^z\,dy+(3x^2z^2+ye^z)\,dz$ neodvisen od poti in ga izračunajte, ko je $\mathcal C$ krivulja od točke $A(2,1,1)$ do točke $B(1,1,2)$.
→ $e^2-e+4$

**2016_4 no. 3** (20 points)
Izračunajte maso krivulje, ki je podana kot presek ploskev $x^2+y^2=4$ in $(x-2)^2+y^2=4z$ in ima dolžinsko gostoto enako $\rho=|xy|$.
→ $\frac{32}{3}(2\sqrt2-1)$

## step 8 Green (14)

**K2_2023 no. 3** (15 points)
S pomočjo Greenove formule izračunajte
$$\int_C\big(e^x+4xy-5x^2y\big)dx+\big(2x^2-3x^3-4xy^2\big)dy,$$
kjer je krivulja $C$ podana (v polarni obliki) z
$$r=\sqrt{2\cos(2\varphi)},\quad x\ge 0$$
in orientirana v smeri urinega kazalca.
→ $\pi$

**K2_2017 no. 2** (12 points)
S pomočjo ustreznega integralskega izreka izračunajte
$$\int_{\mathcal C}\big(\sin x^2 - yx\big)\,dx + \big(x^2+y^2\big)\,dy,$$
kjer je krivulja $\mathcal C$ sestavljena iz dela premice od točke $T_1(-3,0)$ do točke $T_2(1,4)$ in dela parabole $y=x^2+3x$ od $T_2$ do $T_1$.
→ $32$

**2026_3 no. 4** (25 points)
Z uporabo ustreznega integralskega izreka in prevedbo na dvojni integral izračunajte krivuljni integral druge vrste
$$\int_{\mathcal C}\Big(x^2y-2y^3+2xy+\sin x,\;\frac73x^3+x^2-81x+e^{\cos y}\Big)\cdot d\vec r,$$
kjer je $\mathcal C$ pozitivno orientirana zaključena krivulja, sestavljena iz tistega dela kardioide $r=2(1+\cos\varphi)$, kjer je $\frac\pi2\le\varphi\le\frac{3\pi}{2}$, in tistega dela krožnice $x^2+y^2=4$, kjer je $x<0$.
→ $-328$

**2025_2 no. 4** (25 points)
S pomočjo ustreznega integralskega izreka izračunajte
$$\int_C(y^2+e^x)\,dx+(xy+x^2-\sin(3y))\,dy,$$
kjer je krivulja $C$ sestavljena iz daljic v smeri
$$T_1(2,1)\to T_2(3,1)\to T_3(3,5)\to T_4(2,4)\to T_1(2,1).$$
→ $8$

**2023_1 no. 2** (15 points)
Vzemimo točke $T_1(\frac{\pi}{2},0)$, $T_2(\frac{3\pi}{2},0)$ in $T_3(\frac{\pi}{2},2)$ ter sklenjeno krivuljo $\mathcal C$, ki je sestavljena iz daljice od točke $T_1$ do točke $T_2$, krivulje $y=1+\sin x$ od točke $T_2$ do točke $T_3$ in daljice od točke $T_3$ do točke $T_1$.
Izračunajte krivuljni integral druge vrste $\int_{\mathcal C}(5y-3x^2y^5)\,dx+(3x-5x^3y^4)\,dy$ tako, da ga (s pomočjo ustreznega integralskega izreka) prevedete na dvojni integral.
→ $-2\pi$

**2022_2 no. 2** (20 points)
Vzemimo točke $T_1(\frac\pi2,0)$, $T_2(\frac\pi2,2)$ in $T_3(-\frac\pi2,0)$ ter sklenjeno krivuljo $\mathcal C$, ki je sestavljena iz daljice od točke $T_1$ do točke $T_2$, krivulje $y=1+\sin x$ od točke $T_2$ do točke $T_3$ in daljice od točke $T_3$ do točke $T_1$. Krivuljni integral druge vrste
$$\int_{\mathcal C}\left(9x^8y^{10}+5x^4y^6+y^2\right)dx+\left(10x^9y^9+6x^5y^5+xy\right)dy$$
izračunajte s pomočjo ustreznega integralskega izreka.
→ $-\dfrac{3\pi}4$

**2021_3 no. 4** (20 points)
S prevedbo na dvojni integral izračunajte krivuljni integral druge vrste
$$\int_{\mathcal C}\left(3x^2y-2y^3+2xy+\arccos\frac{x^2}4,\ 3x^3+x^2-40x+e^{\cos y}\right)\cdot d\vec r,$$
kjer je $\mathcal C$ pozitivno orientirana zaključena krivulja, sestavljena iz tistega dela kardioide $r=2(1+\cos\varphi)$, kjer je $\frac\pi2\le\varphi\le\frac{3\pi}2$ in tistega dela krožnice $x^2+y^2=4$, kjer je $x<0$.
→ $-41\pi$

**2021_2 no. 2** (25 points)
Naj bo
$$\vec V=\left(\cos(x^2)+2y^2+3xy,\ 4e^y+5x^2+6xy\right)$$
in $\mathcal C$ v smeri urinega kazalca orientirana ravninska krivulja $x^2+y^2+4x=0$.

Izračunajte krivuljni integral $\int_{\mathcal C}\vec V\cdot d\vec r$ tako, da ga z ustrezno integralsko formulo prevedete na dvojni integral.
→ $56\pi$

**2020_2 no. 4** (18 points)
(a) Izračunaj $\int_C\frac{x\,dy-y\,dx}{x^2+y^2}$, če je $C$ sklenjena krivulja v $\mathbb R^2$, ki ne obkroži izhodišča.

(b) Pokažite, da je za poljubno sklenjeno krivuljo $C$ in poljubno odvedljivo funkcijo $f$ naslednji integral enak 0:
$$\int_Cf(xy)(y\,dx+x\,dy)$$
→ (a) $0$, (b) $0$, as was to be shown

**2020_1 no. 4** (12 points)
Vzemimo točke $T_1(0,0)$, $T_2(\pi,0)$ in $T_3(0,2)$ ter sklenjeno krivuljo $\mathcal C$, ki je sestavljena iz daljice od $T_1$ do $T_2$, krivulje $y=1+\cos x$ od $T_2$ do $T_3$ in daljice od $T_3$ do $T_1$. Krivuljni integral
$$\int_{\mathcal C}\left(5x^4y^6+4y\right)dx+\left(6x^5y^5+6x\right)dy$$
izračunajte tako, da ga s pomočjo Greenove formule prevedete na dvojni integral.
→ $2\pi$

**2019_2 no. 6** (30 points)
S prevedbo na dvojni integral izračunajte
$$\int_{\mathcal C}\left(16xy-18x^2y-13y^3+e^{\sin x},\ 10x^3+9xy^2+8x^2+\arcsin y^2\right)\cdot d\vec r,$$
kjer je $\mathcal C$ pozitivno orientirana krivulja, sestavljena iz tistega dela krožnice $x^2+y^2=1$, kjer je $x<0$, in tistega dela kardioide $r=1+\cos\varphi$, kjer je $\frac\pi2\le\varphi\le\frac{3\pi}2$.
→ $\dfrac{320-81\pi}{2}$

**2018_1 no. 6** (25 points)
S pomočjo ustreznega integralskega izreka izračunajte
$$\int_{\mathcal C_1}(xy+x^2)\,dx+\left(x^2+e^{y^2}\right)dy,$$
kjer je krivulja $\mathcal C_1$ sestavljena iz daljice od točke $T_1(0,0)$ do točke $T_2(1,2)$, daljice od točke $T_2$ do točke $T_3(2,2)$ in daljice od točke $T_3$ do točke $T_4(3,0)$.
→ $3$

**2017_2 no. 4**
Z ustreznim integralskim izrekom izračunajte $\int_{\mathcal C}\left(e^{x^2}-\frac{2y^2}{x}\right)dx+(4y\log x+1)\,dy$, kjer je $\mathcal C$ pozitivno orientiran rob območja $x^2+y^2\le x,\ 0\le y\le x$.
→ $1$

**2016_2 no. 4**
Izračunajte krivuljni integral $\int(x+y)\,dx-2x\,dy$ po stranicah trikotnika omejenega s premicami $x=0$, $y=0$ in $x+y=a$ v pozitivni smeri.
→ $-\frac{3a^2}{2}$

## step 9 Surface integrals (30)

**K1_2026 no. 5** (25 points) [step 9 Surface integrals, step 4 Double integral]
Za zmanjšanje elektromagnetnih motenj želimo z bakreno folijo prekriti ukrivljen del ohišja merilnega modula. Obravnavani del ohišja opisuje ploskev
$$z=\frac43x^{\frac32},$$
kjer so koordinate podane v centimetrih. Projekcija tega dela ploskve na ravnino $xy$ je trikotnik z oglišči $A(0,0)$, $B(6,0)$ in $C(2,1)$.
Na voljo imamo $11\,\mathrm{cm}^2$ bakrene folije, pri razrezu in nameščanju pa izgubimo $10\,\%$ materiala. Računsko utemeljite, ali je folije dovolj za prekritje obravnavanega dela ohišja.
→ $P=\frac{1199}{120}\approx9.99\,\mathrm{cm}^2$, only $9.9\,\mathrm{cm}^2$ of foil is usable, so there is not enough foil (without the loss there would be)

**K1_2025 no. 5** (25 points)
Kakšen delež površine telesa
$$x^2+y^2+z^2=36$$
izrežemo z
$$x^2+y^2\le6x?$$
Odgovor podajte v obliki količnika.
→ $\frac{P_2}{P_1}=\frac{72(\pi-2)}{144\pi}=\frac{\pi-2}{2\pi}$

**K2_2023 no. 2** (15 points)
Naj $S$ označuje tisti del ploskve $z=xy$, kjer velja $0<x<2$ in $0<y<2$. Izračunajte
$$\iint_S\sqrt{1+x^2+y^2}\;dS.$$
→ $\frac{44}{3}$

**K1_2022 no. 5** (30 points)
V podjetju izdelujejo končni izdelek iz rdeče pobarvanega polizdelka, ki ga opisuje neenačba
$$x^2+y^2+z^2\le16.$$
Del tega polizdelka izrežejo. Obdržijo tisti del polizdelka, za katerega velja
$$z^2\ge x^2+(y+4)^2.$$
Ploskve, ki pri tem nastanejo na novo, obarvajo z modro barvo.

Ob kontroli kakovosti so ugotovili, da je rdeče pobarvani del rahlo poškodovan in bo treba rdeči del ponovno pobarvati. Moder del je ostal nepoškodovan. Koliko decilitrov rdeče barve je za to potrebno, če vemo, da je poraba enaka $\frac1{8(\pi-2)}\,\frac{\text{dl}}{\text{dm}^2}$? Enota v koordinatnem sistemu je 1dm.
→ $4$ dl (red area $32(\pi-2)\,\text{dm}^2$)

**K2_2018 no. 5**
Vzemimo ploskev $S: x^2+y^2+z^2=4$ s površinsko gostoto naboja $\rho=z+2$.

(a) Koliko naboja je na celotni ploskvi $S$?

(b) Kakšen delež naboja (glede na celotno ploskev $S$) je na tistem delu ploskve $S$, kjer velja $z\le0$?
→ (a) $32\pi$; (b) $\dfrac14$

**K2_2016 no. 1**
Površinska gostota naboja na ploskvi $x^2+y^2+z^2=1$ je
$$\rho=\frac3{\sqrt{9x^2+9y^2+(3z-4)^2}}.$$
(a) Koliko naboja je na celotni ploskvi?
(b) Kakšen delež naboja je na zgornji polovici ploskve?
→ (a) $3\pi$; (b) $\frac{2\pi}{3\pi}=\frac23$

**K1_2015 no. 3** [step 9 Surface integrals, step 4 Double integral]
Izračunajte površino dela ploskve $z=xy$, kjer velja
$$x\ge0,\quad y\ge0,\quad y\le\frac{\sqrt3}{3}x,\quad x^2+y^2\le\frac{y^2}{x^2}.$$
Namig: uvedite polarne koordinate in zadnji integral preberite iz matematičnega priročnika.
→ $S=\dfrac19+\dfrac{1}{12}\log3-\dfrac{\pi}{18}\approx0.0281$

**2026_4 no. 4** (25 points)
Sferična kovinska lupina s polmerom 2 ima središče v izhodišču koordinatnega sistema. V bližini lupine je na osi $z$ nameščena elektroda, zaradi katere se na površini lupine vzpostavi neenakomerna porazdelitev električnega naboja. Površinska gostota naboja je opisana z modelom
$$\rho(x,y,z)=\frac{3}{\sqrt{9x^2+9y^2+(3z-8)^2}},$$
pri čemer točke na površini lupine zadoščajo enačbi $x^2+y^2+z^2=4$.
(a) Kolikšen je skupni naboj na celotni površini lupine?
(b) Kolikšen delež celotnega naboja se nahaja na zgornji polobli $z\ge0$, torej na polovici lupine, ki je obrnjena proti elektrodi?
→ (a) $Q=6\pi$; (b) $\dfrac{Q_+}{Q}=\dfrac23$

**2026_1 no. 4** (25 points)
Povprečno temperaturo na ploskvi $\mathcal S$ izračunamo po formuli
$$\overline T=\frac{1}{\operatorname{pov}(\mathcal S)}\iint_{\mathcal S}T(x,y,z)\,dS,$$
kjer je $T(x,y,z)$ funkcija temperature na ploskvi (v °C) in $\operatorname{pov}(\mathcal S)$ površina ploskve.
Izračunajte povprečno temperaturo na polsferi
$$x^2+y^2+z^2=1,\quad z\ge0,$$
če je njena temperatura podana s funkcijo $T(x,y,z)=30y^2$.
→ $\overline T=10\,^\circ\mathrm C$

**2025_3 no. 4** (25 points)
Izračunajte pretok vektorskega polja $\vec V = (0,0,z)$ skozi zunanjo stran površine elipsoida
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2} = 1.$$
→ $\frac{4\pi abc}3$

**2025_2 no. 5** (30 points)
Izračunajte površino tistega dela ploskve
$$x^2+y^2 = x,$$
kjer velja $0<z<\sqrt{x^2+y^2}$.
→ $2$

**2024_3 no. 4** (30 points)
V podjetju izdelujejo končni izdelek iz belo pobarvanega polizdelka, ki ga opisuje neenačba
$$x^2+y^2+z^2 \le 16.$$
Del tega polizdelka izrežejo. Obdržijo tisti del polizdelka, za katerega velja
$$z^2 \ge (x-4)^2+y^2.$$
Ploskve, ki pri tem nastanejo na novo, obarvajo z modro barvo.

Ob kontroli kakovosti so ugotovili, da je belo pobarvani del rahlo poškodovan in bo treba celotni beli del ponovno pobarvati. Moder del je ostal nepoškodovan. Koliko decilitrov bele barve je za to potrebno, če vemo, da je poraba enaka $\frac{1}{4(\pi-2)}\,\frac{\text{dl}}{\text{dm}^2}$? Enota v koordinatnem sistemu je 1 dm.
→ $8$ dl (area $32(\pi-2)\ \text{dm}^2$)

**2024_1 no. 4** (25 points) [step 9 Surface integrals, step 6 Gradient, divergence, rotor, potential]
Naj bo $u = z - x^2 - y^2$ skalarno polje in $T(1,1,2)$ dana točka.

(a) Kaj so nivojske ploskve danega skalarnega polja $u$?

(b) Izračunajte
$$\iint_S (5 + 20x^2 + 20y^2)\,dS,$$
kjer je $S$ tisti del nivojske ploskve danega skalarnega polja $u$ skozi točko $T$, kjer velja $z < 2$.
→ (a) paraboloids $z = x^2+y^2+C$; (b) $121\pi$

**2023_4 no. 5** (25 points)
Izračunajte pretok vode skozi parabolični cilinder $S:\ y=x^2,\ \text{kjer }0\le x\le2\text{ in }0\le z\le3,$ če je vektor hitrosti vode enak $\vec V(x,y,z)=(y,2,xz)$.
→ $12$

**2023_3 no. 5** (30 points)
Imamo naelektreno sfero s polmerom $R$ in konstantno površinsko gostoto naboja $\rho_0$. Izhodišče koordinatnega sistema postavimo v središče sfere.
Izračunajte, kakšen naboj je na delu sfere, ki je znotraj valja $x^2+y^2=Rx$.
→ $Q=2\rho_0R^2(\pi-2)$

**2023_1 no. 5** (30 points)
Izračunajte količino električnega naboja na ploskvi $z=\sqrt{x^2+y^2},\quad\text{kjer }0\le z\le2,$ če je površinska gostota naboja enaka $\rho=(x+y)^2$.
→ $Q=8\pi\sqrt2$

**2021_4 no. 5** (20 points)
Stekleno kroglo s središčem v $(1,2,3)$ ter radijem $2$ podrgnemo s krpo in tako naelektrimo plašč krogle. Površinska gostota naboja je enaka
$$\rho(x,y,z)=(x-1)^2+(y-2)^2.$$
Koliko naboja je na celotnem plašču krogle?
→ $\dfrac{512\pi}3$ (official, looks wrong, see the check)

**2021_3 no. 3** (10 points)
Izračunajte količino naboja na ploskvi
$$\vec r(u,v)=(u,\ v,\ u+v),\quad\text{kjer je } 0<u<1 \text{ in } 0<v<u,$$
če je površinska gostota naboja enaka $\rho=z-y$.

*Pomoč:* Velja enačba $Q=\iint_S\rho\,dS$.
→ $Q=\dfrac{\sqrt3}3$

**2020_2 no. 5** (20 points)
Naj bo podana naelektrena ploskev $S$: $x^2+y^2=2$, $0\le z\le1$. Površinska gostota naboja je enaka $\rho(x,y,z)=xy$.

(a) Koliko naboja je na celotni ploskvi $S$?
(b) Koliko naboja je na ploskvi, ki jo dobimo, če dano ploskev $S$ presekamo z območjem $x+y\ge0$?
→ (a) $0$, (b) $0$

**2020_1 no. 3** (12 points)
S pomočjo ploskovnega integrala prve vrste izračunajte površino tistega dela ploskve $\vec r(u,v)=(u,2uv,v)$, kjer velja $u^2+v^2\le12$.
→ $P=57\pi$

**2019_4 no. 6** (25 points)
Povprečno temperaturo na ploskvi $\mathcal S$ izračunamo po formuli
$$\overline T=\frac1{\operatorname{pov}(\mathcal S)}\iint_{\mathcal S}T(x,y,z)\,dS,$$
kjer je $T(x,y,z)$ funkcija temperature na ploskvi (v $^\circ C$) in $\operatorname{pov}(\mathcal S)$ površina ploskve. Izračunajte povprečno temperaturo na polsferi $x^2+y^2+z^2=1$, $z\ge0$, če je njena temperatura podana s funkcijo $T(x,y,z)=60x^2$.
→ $20\,^\circ C$

**2019_3 no. 6** (26 points)
Ploskev $z=xy$, kjer $0<x<2$ in $0<y<2$, naj bo naelektrena z gostoto naboja $\rho=15xy$. Računsko utemeljite, ali je kršena omejitev največje količine naboja, če je zgornja meja za dovoljen naboj 150 enot?
→ $Q=244-50\sqrt5\approx132.2$; the limit of 150 is not exceeded.

**2019_2 no. 5** (26 points)
Izračunajte površino tistega dela plašča valja $x^2+y^2 = 2x$, kjer velja $0\le z\le x^2+y^2$.
→ $P = 4\pi$

**2019_1 no. 6** (30 points) [step 9 Surface integrals, step 10 Gauss]
Izračunajte pretok vektorskega polja
$$\vec V=(x,-y,z^2)$$
skozi zunanjo stran plašča stožca $z=\sqrt{x^2+y^2}$, kjer je $z\le1$.
→ $-\dfrac\pi2$

**2018_2 no. 5** (30 points)
Izračunajte maso tistega dela ploskve $z=x^2+2y$, kjer je $0<x<1$ in $0<y<x$. Površinska gostota ploskve je enaka $\rho=3$.
→ $m=\frac14(27-5\sqrt5)$

**2018_1 no. 4** (25 points)
Imamo naelektreno sfero s polmerom $R$ in konstantno površinsko gostoto naboja $\rho_0$. Izhodišče koordinatnega sistema postavimo v središče sfere.
Izračunajte, kakšen naboj je na delu sfere, ki je znotraj valja $x^2+y^2=Rx$.
→ $Q=2\rho_0R^2(\pi-2)$

**2018_1 no. 5** (20 points)
Izračunajte pretok vektorskega polja
$$\vec V=\left(x+y,\ e^y,\ \frac{ye^y}{\sqrt{x^2+y^2}}\right)$$
skozi zunanjo stran tistega dela plašča stožca $x^2+y^2=z^2$, kjer velja $0<z<H$ in $x<0$.
→ $\dfrac{\pi H^3}6$

**2017_2 no. 3**
Izračunajte pretok vektorskega polja $\vec V=(x,0,3y)$ skozi tisti del ploskve $z=x^2+y^2$, kjer velja $x\ge0$, $y\ge0$, $z\le4$ in smeri stran od koordinatnega izhodišča.
→ $2\pi-8$

**2017_1 no. 3** (20 points)
Izračunajte pretok vektorskega polja $\vec V=\left(0,\ \frac1z,\ \sqrt{x^2+y^2}\right)$ v smeri stran od $z$-osi, skozi tisti del ploskve $z=x^2+y^2$, ki ga odreže ravnina $z=2x$.
→ $-\frac{32}{9}$

**2016_3 no. 3**
Izračunajte količino električnega naboja $Q$ na ploskvi $x^2+y^2+z^2=1$, če je površinska gostota naboja enaka $\rho=1+z$.
→ $4\pi$

## step 10 Gauss (19)

**K2_2025 no. 5** (30 points)
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V=\Big(x,\,e^{z^2},\,x^2+y^2\Big)$$
skozi tisti del ploskve
$$z=4-x^2-x-y^2,$$
kjer je $z\ge-x$. Pretok skozi dano ploskev gledamo v smeri stran od koordinatnega izhodišča.
→ $16\pi$

**K2_2024 no. 5** (25 points)
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V=\Big(\cos^2(y^2),\,x^2+3y,\,-3\sin^2(y^2)\Big)$$
skozi tisti del ploskve
$$z=x^2+3x+y^2-2y-3,$$
kjer je $z\le 3x-2y$. Pretok skozi dano ploskev gledamo v smeri stran od koordinatnega izhodišča.
→ $18\pi$

**K2_2021 no. 4** (30 points)
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V=\Big(y^2-\sin^2(y^2),\ 2y,\ 3y^2+2\cos^2(y^2)\Big)$$
skozi tisti del ploskve
$$z=x^2+2x+y^2+y-2,$$
kjer je $z\le2x+y$. Pretok skozi dano ploskev gledamo v smeri stran od koordinatnega izhodišča.
→ $-\pi$

**K2_2017 no. 5** (32 points)
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V=\Big(x,\,e^{z^2},\,x^2+y^2\Big)$$
skozi tisti del ploskve
$$z=4-x^2-x-y^2,$$
kjer je $z\ge-x$.
→ $16\pi$ (normal pointing up, out of the body)

**K2_2016 no. 2**
Izračunajte pretok vektorskega polja
$$\vec V=\left(\frac1y\arctan\frac xy,\ e^{x^2}-\frac2x\arctan\frac yx,\ \frac{5z}{x^2+y^2}-e^{\sin(xy)}\right)$$
skozi zunanjo stran površine telesa
$$x^2+y^2\le2x,\quad z\ge0,\quad z\le x+y.$$
→ $4+3\pi$

**2026_4 no. 5** (25 points)
Izračunajte pretok vektorskega polja
$$\vec V=\Big(\arctan x+xy,\;e^{x^2}-\frac{y}{1+x^2},\;(3-y)z-e^{\sin(xy)}\Big)$$
skozi navzven orientirano površino telesa
$$x^2+y^2\le4x,\qquad z\ge0,\qquad z\le y.$$
→ $16$

**2026_2 no. 4** (20 points)
Izračunajte pretok vektorskega polja
$$\vec V=(x^3-y^2,\;y^3-z^2,\;z^3-x^2)$$
skozi ploskev $S:x^2+y^2+z^2=a^2$, $a>0$, v smeri zunanje normale.
→ $\dfrac{12\pi a^5}{5}$

**2025_1 no. 5** (30 points) [step 10 Gauss, step 5 Triple integral]
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V = \left(\sin(e^{yz})+xz,\ e^{xy}-xy,\ z^2-xze^{xy}\right)$$
skozi ploskev, ki je rob območja, določenega z neenačbami
$$z\ge2\sqrt{x^2+y^2}-7,\quad z\le-3\sqrt{x^2+y^2}+8,\quad x^2+y^2\le4.$$
→ $-10\pi$

**2024_1 no. 5** (30 points) [step 10 Gauss, step 5 Triple integral]
Z uporabo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V = \big(xy^2+\cos(yz),\ 5yz^2-e^{z-x},\ zx^2-z^3\big)$$
skozi zunanjo stran površine telesa, ki je določeno z
$$x^2+y^2+z^2 \le 25 \quad\text{in}\quad -x \le y \le x.$$
→ $\frac{2500}{3}\pi$

**2023_2 no. 3** (15 points) [step 10 Gauss, step 5 Triple integral]
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja $\vec V=\left(\sin z^3+\sin y^2+\sin x,\;y-y\cos x,\;\frac95e^{xy}-\frac59z\right)$ skozi zaključeno ploskev, ki je rob telesa, določenega s preseki $x^2+y^2\le1,\quad z\ge x^2+y^2-2\quad\text{in}\quad z\le1-x^2.$
→ $\pi$

**2022_3 no. 5** (30 points) [step 10 Gauss, step 5 Triple integral]
Izračunajte pretok vektorskega polja $\vec V=(x,y,xz)$ skozi tisti del sfere $x^2+y^2+z^2=4,$ ki leži v prvem oktantu. Upoštevajte smer pretoka v smeri stran od koordinatnega izhodišča.
*Namig:* Lahko si pomagate z ustreznim integralskim izrekom.
→ $\frac{11\pi}{3}$

**2021_4 no. 4** (15 points)
Izračunajte integral
$$\iint_S xy\,dy\,dz+xz\,dz\,dx+dx\,dy,$$
kjer je $S$ zunanja stran površine telesa $x^2+y^2\le1$, $x+y\ge0$, $0\le z\le1$.
→ $\dfrac{\sqrt2}3$

**2019_4 no. 5** (25 points)
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V=\left(2z\sin x,\ 2z\cos y,\ z^2(1+\sin y-\cos x)\right)$$
skozi površino telesa omejenega s ploskvama $z=\sqrt{x^2+y^2}$ in $x^2+y^2+z^2=2x$ v smeri zunanje normale.
→ $\dfrac\pi{16}$

**2019_3 no. 5** (26 points)
Izračunajte pretok vektorskega polja
$$\vec V = \left(x\sin y^2+x,\ e^{y^2}+x\sin z^2,\ y^2-2yze^{y^2}-z\sin y^2\right)$$
skozi mejno ploskev telesa, ki vsebuje točko $T(0,0,1)$ in je omejeno z ravninami $z=0$, $3x-y-5=0$, $3x+y+5=0$ in $y-4=0$ ter paraboloidom $z=25-x^2-y^2$.
→ $486$

**2018_4 no. 5** (30 points)
S pomočjo ustreznega integralskega izreka izračunajte pretok vektorskega polja
$$\vec V=(3-z,\ y(3-z),\ z)$$
skozi plašč valja $x^2+y^2=2x$, $0<z<3$, v smeri navzven. Valj je brez pokrova in dna.
→ $\dfrac{9\pi}2$

**2018_2 no. 2** (10 points)
Za vektorsko polje $\vec V$ velja $\operatorname{div}\vec V=2$. Izračunajte pretok tega polja skozi sfero $x^2+y^2+z^2=1$ v smeri navzven.
→ $\phi=\dfrac{8\pi}3$

**2017_3 no. 4** [step 10 Gauss, step 5 Triple integral]
Izračunajte pretok vektorskega polja $\vec V=\left(x^2+2xz+z^2,\ 10xy+2yz-x^2z^2,\ 12xz-2z^2\right)$ skozi zaključeno ploskev, ki je rob telesa: $x\ge0,\ y\ge0,\ z\ge0,\ x+y+z\le1$. Namig: Gaussov izrek.
→ $1$

**2016_4 no. 4** (20 points) [step 10 Gauss, step 5 Triple integral]
Izračunajte pretok vektorskega polja $\vec V=(xz^2,\ yz^2,\ x^2+y^2)$ skozi rob območja, določenega z neenačbami $z^2\le x^2+y^2$, $x^2+y^2+z^2\le1$ in $y\ge0$.
→ $\frac{\sqrt2}{15}\pi$

**2016_3 no. 4** [step 10 Gauss, step 5 Triple integral]
Izračunajte pretok vektorskega polja $\vec V=\left(2e^{x^2}+x^3-\sin^2(y),\ yx^2-2yxe^{x^2},\ 1-2zxe^{x^2}-zx^2\right)$ skozi rob območja, določenega z $y\le-|x|$ in $2x^2+2y^2+2x+2y-4\le z\le x^2+y^2+2x+2y$.
→ $4\pi-8$

## step 11 Stokes (8)

**K2_2023 no. 4** (25 points)
S pomočjo ustreznega integralskega izreka izračunajte
$$\int_C\vec V\cdot d\vec r,$$
kjer velja $\vec V=(x^3-y^2,\,y^4-z^2,\,z^5-x^2)$ in krivulja $C$ predstavlja usmerjene stranice trikotnika z oglišči $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$ v smeri $A\to B\to C\to A$.
→ $1$

**K2_2022 no. 5**
Z uporabo ustreznega integralskega izreka izračunajte $\int_{\mathcal C}\vec V\cdot d\vec r$, kjer je
$$\vec V=\big(e^x+3z^2,\ \sin y+2z^2+5x^2,\ \cos z+4x^2\big)$$
in krivulja $\mathcal C$ presek med ploskvama
$$z=x^2+y^2-x-y\quad\text{in}\quad x+y+z=4,$$
orientirana v smeri urinega kazalca gledano iz izhodišča.
→ $32\pi$

**K2_2019 no. 5** (30 points)
S pomočjo ustreznega integralskega izreka izračunajte krivuljni integral
$$\int_C\vec V\cdot d\vec r,$$
kjer je
$$\vec V=\Big(6x^2z+e^{x^2},\ 6xy^2+\sin(y^2),\ 3x+3y+3z\Big)$$
in krivulja $C$ predstavlja stranice trikotnika z oglišči $T_1(1,0,0)$, $T_2(0,1,0)$, $T_3(0,0,1)$. Krivulja $C$ naj bo orientirana v nasprotni smeri urinega kazalca gledano iz izhodišča.
→ $-1$

**2025_4 no. 5** (30 points)
S pomočjo ustreznega integralskega izreka izračunajte krivuljni integral
$$\int_{\mathcal C}\vec V\cdot d\vec r,$$
kjer je
$$\vec V=\Big(e^{x^3}-2x^2z,\;\sin(y^4)-8xy,\;x+2y+3z\Big)$$
in krivulja $\mathcal C$ predstavlja stranice trikotnika z oglišči $T_1(1,0,0)$, $T_2(0,1,0)$, $T_3(0,0,1)$. Krivulja $\mathcal C$ naj bo orientirana v nasprotni smeri urinega kazalca, gledano iz izhodišča.
→ $1$

**2024_2 no. 5** (30 points)
S pomočjo ustreznega integralskega izreka izračunajte krivuljni integral
$$\int_C \vec V\cdot d\vec r,$$
kjer je
$$\vec V = \left(2xz,\ e^{z^2}-x^2,\ \sin(y^2)-32xy\right)$$
in $C$ presek med paraboloidom $x^2+y^2-2z = 0$ in ravnino $y+2z = 0$, orientirana v smeri urinega kazalca gledano iz izhodišča.
→ $2\pi$

**2022_4 no. 5** (30 points)
Z uporabo ustreznega integralskega izreka izračunajte $\int_{\mathcal C}(y^2-z^2-y+2z)\,dx+(z^2-x^2-3z+4x)\,dy+(x^2-y^2-5x+6y)\,dz,$ kjer je krivulja $\mathcal C$ presek med ploskvama $x+y+z=4$ in $x^2+y^2=4$. Krivulja naj bo orientirana v smeri urinega kazalca gledano iz izhodišča.
→ $20\pi$

**2021_1 no. 3** (35 points) [step 11 Stokes, step 6 Gradient, divergence, rotor, potential]
S pomočjo ustreznega integralskega izreka izračunajte krivuljni integral $\int_{\mathcal C}\vec V\cdot d\vec r$, kjer je
$$\vec V=\left(e^{x^2}-12xz,\ x^2-e^{z^2},\ \sin(y^2)-24xy\right)$$
in $\mathcal C$ presek med paraboloidom $x^2+y^2-3z=0$ in ravnino $y+3z=0$, orientirana v smeri urinega kazalca gledano iz izhodišča.

Utemeljite še, ali je dan krivuljni integral $\int_{\mathcal C}\vec V\cdot d\vec r$ neodvisen od poti.
→ $\pi$; the integral is not independent of the path

**2017_4 no. 4**
Z uporabo Stokesove formule izračunajte integral $\int_{\mathcal C}\vec V\cdot d\vec r$, kjer je
$$\vec V=(y^2-z^2-3y+2z,\ z^2-x^2-3z+2x,\ x^2-y^2-3x+2y)$$
in krivulja $\mathcal C$ dobljena kot presek med ploskvama $x+y+z=2$ in $x^2+y^2=4$, orientirana v smeri urinega kazalca gledano iz izhodišča.
→ $28\pi$

## step 12 Complex functions and equations (27)

**K2_2025 no. 2** (15 points)
Rešite kompleksno enačbo
$$4\sin z+3i=0.$$
→ $z=\pi+2k\pi+i\log2$ or $z=2k\pi-i\log2$, $k\in\mathbb Z$

**K2_2024 no. 4** (25 points) [step 12 Complex functions and equations, step 13 Complex integrals]
Naj bo $f(z)=z(\bar z-1)$, $g(z)=f(z)-z\bar z$ in $C$ pozitivno orientirana krivulja $|z-1|=3$.

(a) Utemeljite, za katere $z\in\mathbb C$ je dana funkcija $f$ zvezna.

(b) Računsko poiščite množico vseh točk $z\in\mathbb C$, kjer je dana funkcija $f$ analitična.

(c) Izračunajte $\int_Cf(z)\,dz$.

(d) Izračunajte $\int_Cg(z)\,dz$.
→ (a) all $z\in\mathbb C$; (b) $\emptyset$; (c) $18\pi i$; (d) $0$

**K2_2023 no. 5** (30 points) [step 12 Complex functions and equations, step 14 Laurent series and residues]
(a) Rešite kompleksno enačbo $\sin z=\dfrac{8i}{15}$.

(b) Izračunajte integral $\displaystyle\int_{|z-i|=1}\frac{17}{\sin z-\frac{8i}{15}}\,dz$, kjer je integracija v pozitivni smeri.
→ (a) $z=\pi+2k\pi-i\log\frac53$ or $z=2k\pi+i\log\frac53$, $k\in\mathbb Z$; (b) $30\pi i$

**K2_2022 no. 6** [step 12 Complex functions and equations, step 14 Laurent series and residues]
(a) Rešite kompleksno enačbo $\sin z=-\dfrac7{24}\,i$.

(b) Izračunajte integral $\displaystyle\int_{|z+i|=2}\frac{25}{\sin z+\frac7{24}i}\,dz$, kjer je integracija v pozitivni smeri.
→ (a) $z=2k\pi-i\log\frac43$ or $z=\pi+2k\pi+i\log\frac43$, $k\in\mathbb Z$; (b) $48\pi i$

**K2_2019 no. 2** (15 points)
Utemeljite, kateri sumand (en!) v
$$x^2+2x^2y^2-2xy-y^2$$
moramo izbrisati, da bo tako dobljen izraz lahko realni del neke analitične funkcije.
→ delete $2x^2y^2$, leaving $u=x^2-2xy-y^2$

**K2_2017 no. 3** (12 points)
Kaj lahko poveste o odvedljivosti in kaj o analitičnosti funkcije
$$f(z)=x^2-2y^2$$
kompleksne spremenljivke $z=x+iy$?
→ $f$ is differentiable only at the single point $z=0$ and therefore analytic nowhere

**K2_2016 no. 3** [step 12 Complex functions and equations, step 13 Complex integrals]
Naj bo $f(z)=|z|^2+z$, $g(z)=f(z)-z\bar z$ in $\mathcal C_1$ pozitivno orientirana krivulja $|z-i|=2$.
(a) Za katere $z\in\mathbb C$ je $f(z)$ zvezna?
(b) Ali je $f(z)$ analitična?
(c) Izračunajte
$$\int_{\mathcal C_1}f(z)\,dz.$$
(d) Določite realni in imaginarni del funkcije
$$\log\frac{g(z)}{z^2}.$$
→ (a) all $z\in\mathbb C$; (b) no; (c) $-8\pi$; (d) $u=-\frac12\log(x^2+y^2)$, $v=-\arg(x+iy)+2n\pi$, $n\in\mathbb Z$

**2026_2 no. 5** (15 points)
Dokažite enakost
$$|\sin z|^2=\sin^2x+\operatorname{sh}^2y,$$
kjer je $z=x+iy$.
→ $|\sin z|^2=\operatorname{sh}^2y+\sin^2x$, dokazano.

**2026_1 no. 5** (30 points) [step 12 Complex functions and equations, step 14 Laurent series and residues]
(a) Rešite kompleksno enačbo
$$\sin z=\frac{8i}{15}.$$
(b) Izračunajte integral
$$\int_{|z-i|=1}\frac{17}{\sin z-\frac{8i}{15}}\,dz,$$
kjer je integracija v pozitivni smeri.
→ (a) $z=\pi+2k\pi-i\log\frac53$ ali $z=2k\pi+i\log\frac53$, $k\in\mathbb Z$; (b) $30\pi i$

**2025_2 no. 2** (15 points)
V funkcijah
$$u = axy^3+bx^3y\quad\text{in}\quad v = x^4+cx^2y^2+y^4$$
določite realne konstante $a, b, c$ tako, da bo funkcija $f = u+iv$ analitična.

Nato funkcijo $f = f(z)$ kompleksne spremenljivke $z = x+iy$ tudi poiščite.
→ $a = 4$, $b = -4$, $c = -6$, $f(z) = iz^4$

**2024_3 no. 2** (15 points)
Rešite enačbo s kompleksno neznanko $z$:
$$\cos z = -3i.$$
→ $z_{1,k} = \left(\frac\pi2+2k\pi\right)-i\log(\sqrt{10}-3)$, $\quad z_{2,k} = \left(-\frac\pi2+2k\pi\right)-i\log(\sqrt{10}+3)$, $k\in\mathbb Z$

**2024_2 no. 2** (15 points)
Kaj lahko poveste o zveznosti, kaj o odvedljivosti in kaj o analitičnosti funkcije
$$f(z) = 9x^2 + 11x + y^2 - i(11y + 4xy)$$
kompleksne spremenljivke $z = x+iy$? Odgovor utemeljite!
→ continuous everywhere, differentiable only at $z = -1$, analytic nowhere.

**2023_1 no. 3** (15 points)
Utemeljite, katera dva sumanda v $x^2+2xy+y^2-\sin x\,\mathrm{sh}\,y$ moramo izpustiti, da bo tako dobljeni izraz lahko imaginarni del neke analitične funkcije.
→ leave out $x^2$ and $y^2$

**2022_4 no. 3** (15 points)
Poiščite tiste singularne točke funkcije $f(z)=\frac{1}{e^z-1-i},$ za katere velja $\left|z-\log\sqrt2-\frac{3\pi}{2}i\right|<\pi$.
→ $z_1=\log\sqrt2+\frac{9\pi}{4}i$

**2022_2 no. 3** (10 points)
Kaj lahko poveste o zveznosti, kaj o odvedljivosti in kaj o analitičnosti funkcije
$$f(z)=xy+y+i\left(2y^2+x-3y\right)$$
kompleksne spremenljivke $z=x+iy$? Odgovor utemeljite.
→ continuous everywhere, differentiable only at $z=-2+i$, analytic nowhere

**2022_1 no. 3** (15 points)
Utemeljite, kateri sumand (en!) v
$$\sin x\operatorname{ch}y+x^2+x^2y^2-y^2$$
moramo izbrisati, da bo tako dobljen izraz lahko realni del neke analitične funkcije.
→ delete $x^2y^2$

**2020_2 no. 2** (12 points)
Dokažite, da obstaja analitična funkcija $f=u(x,y)+iv(x,y)$, ki ima $u(x,y)=x^3-3xy^2$ in jo določite.
→ $v=3x^2y-y^3+C$, so $f=x^3-3xy^2+i(3x^2y-y^3+C)=z^3+iC$, $C\in\mathbb R$ (the paper stops at $v$)

**2020_1 no. 6** (26 points) [step 12 Complex functions and equations + step 13 Complex integrals]
Naj bo $f(z)=|z|^2-z$, $g(z)=f(z)-z\bar z$ in $\mathcal C$ pozitivno orientirana krivulja $|z-1|=2$.

(a) Računsko poiščite množico vseh točk $z$, kjer je $f(z)$ analitična.
(b) Izračunajte $\int_{\mathcal C}f(z)\,dz$.
(c) Izračunajte $\int_{\mathcal C}g(z)\,dz$.
→ (a) empty set, (b) $8\pi i$, (c) $0$

**2019_3 no. 4** (12 points)
Določite parameter $a$ tako, da bo
$$u = x^2+(2a-1)x^4-axy-y^2-(a^2+30)x^2y^2+(2a-1)y^4$$
realni del neke analitične funkcije.
→ $a=6$

**2019_1 no. 4** (10 points)
Kaj lahko poveste o zveznosti, kaj o odvedljivosti in kaj o analitičnosti funkcije $f(z)=2x^2+y+i(2xy+3x)$ kompleksne spremenljivke $z=x+iy$?
→ continuous everywhere, differentiable only at $z=-2i$, analytic nowhere

**2018_3 no. 6** (25 points)
Reši enačbo s kompleksno neznanko $z$:
$$6i\sin z+18\cos z+i=0.$$
→ $z_{1,k}=-\frac\pi2+2k\pi-i\log\frac34$, $z_{2,k}=\frac\pi2+2k\pi-i\log\frac23$, $k\in\mathbb Z$

**2018_2 no. 1** (10 points)
Ali obstaja kompleksno število $\alpha$, tako da je funkcija
$$f(z)=(x^2-y^2+xy)+\alpha xy$$
kompleksne spremenljivke $z=x+iy$ povsod analitična? Če obstaja, ga poiščite.
→ yes, $\alpha=-1+2i$

**2017_3 no. 5**
Rešite kompleksno enačbo $\sin z=-\frac7{24}\,i$.
→ $z_{1,k}=2k\pi-i\log\frac43$ in $z_{2,k}=\pi+2k\pi+i\log\frac43$, $k\in\mathbb Z$

**2017_2 no. 5**
Rešite kompleksno enačbo $8\cos z+4i\sin z=-i$.
→ $z_{1,k}=-\frac\pi2+2k\pi-i\log\frac23$ in $z_{2,k}=\frac\pi2+2k\pi+i\log2$, $k\in\mathbb Z$

**2017_1 no. 5** (20 points)
Dana je funkcija $u(x,y)=2x+e^{-y}\cos x$.
(a) Pokažite, da je funkcija $u(x,y)$ harmonična.
(b) Poiščite analitično funkcijo $f$, tako da bo $u$ realni del funkcije $f$, in jo izrazite s spremenljivko $z=x+iy$.
→ (a) $\Delta u=0$; (b) $f(z)=2z+e^{iz}$

**2016_4 no. 5** (20 points)
Rešite kompleksno enačbo $5i\sin z+11\cos z=2i$.
→ $z=\frac\pi2+2k\pi-i\ln\frac34$ in $z=-\frac\pi2+2k\pi-i\ln\frac12$, $k\in\mathbb Z$

**2016_2 no. 5**
Poiščite vsa kompleksna števila $z$, ki ustrezajo enačbi $1^{-iz}=e$.
→ $z=\frac{1}{2k\pi},\ k\in\mathbb Z$

## step 13 Complex integrals (13)

**K2_2025 no. 3** (15 points)
Izračunajte kompleksen integral po krivulji $C$:
$$\int_C3\bar z\,dz,$$
kjer je $C$ parabola $y=x^2$ od $z_1=1+i$ do $z_2=0$.
→ $-3-i$

**K2_2022 no. 4**
Izračunajte kompleksni integral
$$\int_{\mathcal C}\bar z\,dz,$$
kjer je krivulja $\mathcal C$ parabola $y=x^2$ od $z_1=0$ do $z_2=3+9i$.
→ $45+9i$

**K2_2019 no. 3** (15 points)
S pomočjo ustrezne formule oziroma izreka izračunajte naslednji kompleksni integral, kjer je integracija v pozitivni smeri:
$$\int_{|z-i|=2}\frac{\cos(iz)}{z^2+4z-5}\,dz.$$
→ $\dfrac{i\pi\cosh(1)}{3}$

**2026_4 no. 2** (15 points)
Izračunajte kompleksni integral po krivulji $\mathcal C$:
$$\int_{\mathcal C}(z+2\bar z)\,dz,$$
kjer je $\mathcal C$ del parabole $y=3x^2$ od $z_1=1+3i$ do $z_2=-1+3i$.
→ $-10i$

**2026_2 no. 6** (20 points)
Izračunajte integral
$$\int_C(12\bar z-4iz)\,dz$$
po krivulji $C:y=2x^2-1$ med točkama $A(1,1)$ in $B(2,7)$.
→ $358+158i$

**2025_4 no. 2** (15 points)
Izračunajte kompleksni integral
$$\int_{\mathcal C}(\bar z+2i)\,dz,$$
kjer je krivulja $\mathcal C$ parabola $y=2-x^2$ od $z_1=-1+i$ do $z_2=1+i$.
→ $-\dfrac{2}{3}i$

**2024_1 no. 2** (15 points)
Izračunajte kompleksni integral
$$\int_C (\bar z + 3i)\,dz,$$
kjer je krivulja $C$ parabola $y = 3 - x^2$ od $z_1 = -1+2i$ do $z_2 = 2-i$.
→ $9 - 3i$

**2023_3 no. 2** (15 points)
Izračunajte kompleksni integral $\int_{\mathcal C}(\bar z+i)\,dz,$ kjer je krivulja $\mathcal C$ parabola $y=x^2+1$ od $z_1=0$ do $z_2=2+5i$.
→ $10+\frac83i$

**2022_3 no. 3** (15 points)
Izračunajte kompleksni integral $\int_{\mathcal C}(z+\bar z)\,dz,$ kjer je krivulja $\mathcal C$ daljica od točke $z_1=1-i$ do točke $z_2=-3+2i$.
→ $8-6i$

**2021_4 no. 2** (10 points)
Izračunajte kompleksni integral $\int_C\frac{e^z}{z^3+z^2-z-1}\,dz$, kjer je $C$ krivulja podana z enačbo $|z+1|=1$.
→ $-\dfrac{3e^{-1}\pi i}2$

**2021_2 no. 1** (10 points)
Izračunajte kompleksni integral
$$\int_{\mathcal C}\bar z\,dz,$$
kjer je krivulja $\mathcal C$ daljica od točke $z_1=1-i$ do točke $z_2=-2+2i$.
→ $3$

**2019_4 no. 4** (15 points)
Izračunajte kompleksni integral $\int_{\mathcal C}\bar z\,dz$, kjer je $\mathcal C$ del spirale $r=\varphi$, $0\le\varphi\le1$, orientiran v smeri naraščanja kota $\varphi$.
→ $\dfrac12+\dfrac i3$

**2019_2 no. 2** (10 points)
Izračunajte kompleksen integral po krivulji $\mathcal C$: $\int_{\mathcal C} 3\bar z\,dz$, kjer je $\mathcal C$ parabola $y=x^2$ od $z_1 = 1+i$ do $z_2 = 0$.
→ $-3-i$

## step 14 Laurent series and residues (17)

**K2_2024 no. 3** (20 points)
Razvijte funkcijo
$$f(z)=\frac{1}{z^2(z+4i)}$$
v Laurentovo vrsto okrog singularnosti $z_0=0$ tako, da konvergira na $4<|z|<\infty$.

Utemeljite še, koliko je residuum zgoraj podane funkcije $f$ v dani singularnosti $z_0=0$.
→ $f(z)=\sum_{n=0}^\infty\frac{(-1)^n4^ni^n}{z^{n+3}}$ for $|z|>4$; $\operatorname{res}_{z=0}f=\frac1{16}$

**K2_2021 no. 5** (30 points)
Naj bo
$$f(z)=\frac{\sin\frac1z}{z-1}.$$

(a) Izračunajte residuum dane funkcije $f(z)$ v točki $z_0=0$.

(b) Za dano funkcijo $f(z)$ izračunajte
$$\int_{\mathcal C}\frac{f(z)}{(z-i)^2}\,dz,$$
kjer je krivulja $\mathcal C$: $|z-1-i|=\frac65$ in je integracija v pozitivni smeri.
→ (a) $-\sin1$; (b) official: $\pi\big(\sin1-i\,\mathrm{sh}\,1+(1-i)\,\mathrm{ch}\,1\big)$

**K2_2020 no. 3** (35 points) [step 14 Laurent series and residues, step 13 Complex integrals]
Naj bo
$$f(z)=\frac1{z^2(z+3)}.$$

(a) Razvijte dano funkcijo $f(z)$ v Laurentovo vrsto najprej tako, da konvergira na $0<|z|<3$ in nato tako, da konvergira na $3<|z|<\infty$.

(b) Določite, koliko je residuum dane funkcije $f(z)$ v singularnosti $z_0=0$.

(c) Za dano funkcijo $f(z)$ izračunajte
$$\int_{\mathcal C}\big(z^2f(z)+zf(z)\big)dz,$$
kjer je $\mathcal C$ pozitivno orientirana krivulja $|z+i|=2$.
→ (a) $\sum_{n=0}^\infty\frac{(-1)^n}{3^{n+1}}z^{n-2}$ for $0<|z|<3$ and $\sum_{n=0}^\infty\frac{(-1)^n3^n}{z^{n+3}}$ for $|z|>3$; (b) $-\dfrac19$; (c) $\dfrac{2\pi i}3$

**K2_2018 no. 3**
Izračunajte residuum funkcije
$$f(z)=\frac{1}{i-\sin z}$$
v točki $z_0=i$. Odgovor utemeljite!
→ $0$

**K2_2015 no. 3**
(a) Zapišite Laurentovo vrsto funkcije $\cos\frac1z$ v okolici singularne točke.
(b) Izračunajte
$$\int_{|z+i|=2}\frac{\cos\frac1z}{z-1}\,dz,$$
kjer je integracija v pozitivni smeri.
→ (a) $\sum_{k=0}^\infty\frac{(-1)^k}{(2k)!\,z^{2k}}$; (b) $2\pi i$

**2026_3 no. 2** (20 points)
Naj bo
$$f(z)=\frac{2}{z^3(z+2)}.$$
(a) Razvijte dano funkcijo $f$ v Laurentovo vrsto tako, da konvergira na območju $2<|z|<\infty$.
(b) Določite residuum dane funkcije $f$ v singularnosti $z_0=0$.
→ (a) $f(z)=\displaystyle\sum_{n=0}^\infty\frac{(-1)^n2^{n+1}}{z^{n+4}}$; (b) $\dfrac14$

**2025_3 no. 5** (30 points) [step 14 Laurent series and residues, step 13 Complex integrals]
Naj bo
$$f(z) = \frac3{z^4(z+3)}.$$

(a) Kaj lahko poveste o tem, kje je dana funkcija $f(z)$ analitična?

(b) Razvijte dano funkcijo $f(z)$ v Laurentovo vrsto najprej tako, da konvergira na območju $0<|z|<3$ in nato tako, da konvergira na območju $3<|z|<\infty$. Določite še tip singularne točke $z_0 = 0$.

(c) Določite, koliko je residuum dane funkcije $f(z)$ v singularnosti $z_0 = 0$.

(d) Za dano funkcijo $f(z)$ izračunajte
$$\int_Cf(z)\,dz,$$
kjer je $C$ pozitivno orientirana zaključena krivulja $|z+4| = 2$.
→ (a) everywhere except $z = 0$ and $z = -3$; (b) the two series above, $z_0 = 0$ is a pole of order 4; (c) $-\frac1{27}$; (d) $\frac{2\pi i}{27}$

**2025_1 no. 2** (15 points)
Razvijte funkcijo
$$f(z) = \frac{5z-1}{z^2-z-2}$$
v Laurentovo vrsto na kolobarju $1<|z|<2$.

Utemeljite še, koliko je residuum dane funkcije $f$ v točki $z_0 = 0$.
→ $f(z) = \sum_{n=0}^\infty\frac{2(-1)^n}{z^{n+1}}-\sum_{n=0}^\infty\frac{3z^n}{2^{n+1}}$, $\quad\operatorname{res}_{z=0}f = 0$

**2023_4 no. 3** (20 points)
Razvijte funkcijo $f(z)=\frac{1}{z^2(z+3)}$ v Laurentovo vrsto okrog singularnosti $z_0=0$ tako, da konvergira na $3<|z|<\infty$.
Utemeljite še, koliko je residuum zgoraj podane funkcije $f(z)$ v dani singularnosti $z_0=0$.
→ $f(z)=\sum_{n=0}^\infty\frac{(-1)^n3^n}{z^{n+3}}$, $\operatorname{Res}_{z=0}f(z)=-\frac19$

**2023_2 no. 5** (30 points) [step 14 Laurent series and residues, step 13 Complex integrals]
Izračunajte kompleksni integral $\int_{|z+i|=\pi}\frac{e^z}{z^2(z^2+\pi^2)}\,dz,$ kjer je integracija v pozitivni smeri.
→ $\frac{-1+2\pi i}{\pi^2}$

**2021_4 no. 3** (15 points)
Razvijte funkcijo $\frac1{z^3-iz^2+z-i}$ v Laurentovo vrsto na kolobarju
$$0<|z-i|<2.$$
→ $f(z)=\displaystyle\frac1{2i}\sum_{n=-2}^\infty\left(-\frac1{2i}\right)^{n+2}(z-i)^n$

**2021_3 no. 5** (20 points) [step 14 Laurent series and residues, step 13 Complex integrals]
Naj bo
$$f(z)=\frac4{z^4(z+4)}.$$

(a) Kaj lahko poveste o tem, kje je dana funkcija $f(z)$ analitična?

(b) Razvijte dano funkcijo $f(z)$ v Laurentovo vrsto najprej tako, da konvergira na območju $0<|z|<4$ in nato tako, da konvergira na območju $4<|z|<\infty$. Določite še tip singularne točke $z_0=0$.

(c) Določite, koliko je residuum dane funkcije $f(z)$ v singularnosti $z_0=0$.

(d) Za dano funkcijo $f(z)$ izračunajte $\int_{\mathcal C}f(z)\,dz$, kjer je $\mathcal C$ pozitivno orientirana zaključena krivulja $|z+3|=2$.
→ (a) everywhere except $z=0,-4$; (b) the two series above, pole of order 4; (c) $-\frac1{64}$; (d) $\frac{\pi i}{32}$

**2020_3 no. 5** (25 points)
Razvijte funkcijo
$$f(z)=\frac1{z^2(z+2)}$$
v Laurentovo vrsto okrog singularnosti $z_0=0$ tako, da

(a) konvergira na $0<|z|<2$,
(b) konvergira na $2<|z|<\infty$.

Koliko je residuum dane funkcije $f(z)$ v omenjeni singularnosti $z_0$?
→ (a) $\displaystyle\sum_{n=0}^\infty\frac{(-1)^nz^{n-2}}{2^{n+1}}$, (b) $\displaystyle\sum_{n=0}^\infty\frac{(-1)^n2^n}{z^{n+3}}$, $\operatorname{Res}(f,0)=-\dfrac14$

**2020_2 no. 3** (12 points)
Izračunajte integral
$$\int_{|z-2i|=2}\frac{dz}{z^2+9}$$
→ $\dfrac\pi3$

**2018_4 no. 6** (30 points) [step 14 Laurent series and residues, step 13 Complex integrals]
Dana je funkcija $f(z)=\dfrac{\sin z}{z^4}$ kompleksne spremenljivke $z$.

(a) Razvijte funkcijo $f$ v Laurentovo vrsto okrog njene singularne točke, določite tip singularnosti in izračunajte residuum v singularni točki.
(b) Naj bo $\mathcal K$ krožnica s središčem v $z_0=\pi(1-i)$ in polmerom $r$. Za katere vrednosti $r>0$ lahko pri izračunu integrala
$$\int_{\mathcal K}\frac{f(z)}{z-z_0}\,dz$$
uporabimo Cauchyjevo formulo? Odgovor utemeljite.
(c) Za eno od vrednosti $r$, ki ste jih dobili pri točki (b), izračunajte vrednost danega integrala in pokažite, da je rezultat realno število.
→ (a) $f(z)=\frac1{z^3}-\frac1{6z}+\frac z{120}-\frac{z^3}{5040}+\dots$, pole of order 3, residue $-\frac16$; (b) $0<r<\pi\sqrt2$; (c) $\dfrac{e^\pi-e^{-\pi}}{4\pi^3}$

**2018_1 no. 3** (10 points)
Razvijte funkcijo
$$f(z)=\frac{6z}{z^2-z-2}$$
v Laurentovo vrsto na kolobarju $1<|z|<2$.
→ $\displaystyle f(z)=\sum_{n=0}^\infty\frac{2(-1)^n}{z^{n+1}}-\sum_{n=0}^\infty\frac{z^n}{2^{n-1}}$

**2017_4 no. 5**
Izračunajte integral
$$\int_{|z|=1}\frac{25}{\sin z+\frac{7}{24}i}\,dz,$$
kjer je integracija v pozitivni smeri.
Pomagate si lahko z dejstvom, da so rešitve enačbe $\sin z=-\frac{7}{24}i$ enake
$$z_{1,k}=2k\pi-i\log\frac43\quad\text{in}\quad z_{2,k}=\pi+2k\pi-i\log\frac34,\quad k\in\mathbb Z.$$
→ residue $24$ (the official solution stops here)

## step 15 Real integrals with residues (3)

**2026_4 no. 3** (15 points)
Kotna hitrost vrtečega se dela stroja je odvisna od njegovega kotnega položaja in je podana z $\omega(\varphi)=5+3\cos\varphi$. Čas, potreben za en celoten obrat, je tako
$$T_1=\int_0^{2\pi}\frac{1}{5+3\cos\varphi}\,d\varphi.$$
S pomočjo izreka o residuih izračunajte integral in določite čas $T_1$.
→ $T_1=\dfrac\pi2$

**2025_4 no. 3** (15 points)
S pomočjo izreka o residuih izračunajte
$$\int_0^{2\pi}\frac{1}{2+\cos x}\,dx.$$
→ $\dfrac{2\pi\sqrt3}{3}$

**2025_2 no. 3** (15 points)
S pomočjo integracije v kompleksnem izračunajte
$$\int_0^\infty\frac{12x^2}{(x^2+9)^2}\,dx.$$
→ $\pi$

## step 16 Mappings (7)

**2026_3 no. 3** (15 points)
Poiščite in skicirajte območje, v katerega kompleksna funkcija
$$f(z)=\frac{z}{z-2}$$
preslika območje $D=\{z=x+iy;\;y\le x\}$.
→ območje zunaj krožnice skozi točke $0$, $1-i$, $1$, skupaj z robom. (Added here, not in the paper: center $\frac12-\frac i2$, radius $\frac{\sqrt2}{2}$, so $\big|w-\frac{1-i}{2}\big|\ge\frac{\sqrt2}{2}$; test: the pole $z=2\in D$ goes to $\infty$.)

**2025_1 no. 3** (10 points)
Poiščite in skicirajte območje, v katerega lomljena linearna preslikava
$$f(z) = \frac{z}{z-2}$$
preslika polkrog iz spodnje slike.

[Figure: complex plane with axes Re and Im. Filled upper half disc with centre $1$ and radius $1$: the straight side is the segment from $0$ to $2$ on the real axis, the arc goes from $0$ through the top point $1+i$ to $2$.]
→ the third quadrant, $\operatorname{Re}w\le0$, $\operatorname{Im}w\le0$.

**2024_3 no. 3** (10 points)
Opišite, kaj natančno geometrijsko predstavlja preslikava
$$w = (1+i)z-2i$$
kompleksne spremenljivke $z$.
→ stretch by $\sqrt2$, then rotation by $\frac\pi4$, then translation by $-2i$ (2 units down).

**2024_2 no. 3** (15 points)
Poiščite in skicirajte območje, v katerega lomljena linearna preslikava
$$f(z) = \frac{z+i}{z-1}$$
preslika območje $-x \le y \le x$ za kompleksno spremenljivko $z = x+iy$.
→ everything outside both circles: $|w| \ge 1$ and $|w-(1-i)| \ge 1$.

**2024_1 no. 3** (15 points)
Poiščite in skicirajte območje, v katerega lomljena linearna preslikava
$$f(z) = \frac{10z}{z+2i}$$
preslika območje $|z-i| \le 1$.
→ the disc with centre $z = \frac52$ and radius $R = \frac52$, that is $\left|w-\frac52\right| \le \frac52$.

**2023_3 no. 3** (10 points)
Poiščite in skicirajte območje, v katerega lomljena linearna preslikava $f(z)=\frac{z+3i}{z-3i}$ preslika četrti kvadrant kompleksne ravnine $\mathbb C^2$.
→ the upper half of the disc with centre $0$ and radius $1$

**2016_3 no. 5**
Poiščite in skicirajte območje, v katerega kompleksna funkcija $f(z)=\frac{z}{z-2}$ preslika območje $D=\{z=x+iy;\ x\ge0,\ 0\le y\le x\}$.
→ Spodnja polravnina brez notranjosti kroga skozi $0$, $1-i$, $1$: $\operatorname{Im}w\le0$ in $\left|w-\left(\frac12-\frac i2\right)\right|\ge\frac{\sqrt2}{2}$ (v uradni rešitvi je območje podano samo s sliko; neenačbi sta zapisani iz nje). Točka $w=1$ je slika $z=\infty$.
