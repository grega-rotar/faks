<!-- transcribed from the scan -->

## p1

# TEORIJA POLJA

### 1. Skalarna polja

$u:\mathbb{R}^3\to\mathbb{R}$, $\quad u=f(x,y,z)$

- nivojske ploskve: $u(x,y,z)=C$
- gradient: $$\boxed{\operatorname{grad}u=(u_x,u_y,u_z)}$$

  **Opomba:** Prva vsebinska interpretacija gradienta v točki $T$ je: normala na nivojsko ploskev, ki vsebuje $T$.

  Spomnimo se še $\nabla=\left(\frac{\partial}{\partial x},\frac{\partial}{\partial y},\frac{\partial}{\partial z}\right)$; $\operatorname{grad}u=\nabla u$

  **Opomba:** če $u=u(r)$ – skalarno polje, ki je odvisno le od razdalje $r$ do izhodišča (centralno polje), velja:
  $$\boxed{\operatorname{grad}u(r)=u'(r)\cdot\frac{\vec r}{r}}$$
  V celem poglavju: $\vec r=(x,y,z)$, $\; r=|\vec r|=\sqrt{x^2+y^2+z^2}$

- smerni odvod: kako hitro se $u$ spreminja v smeri $\vec l$:
  $$\boxed{\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\frac{\vec l}{|\vec l|}}$$

  V kateri smeri $\vec l$ je $\frac{\partial u}{\partial\vec l}$ največji?
  $$\operatorname{grad}u\cdot\frac{\vec l}{|\vec l|}=|\operatorname{grad}u|\cdot\underbrace{\left|\frac{\vec l}{|\vec l|}\right|}_{=1}\cdot\cos\varphi$$
  ($\varphi$ je kot med $\vec l$ in $\operatorname{grad}u$.) To je največje pri $\varphi=0$!

## p2

**Opomba:** Druga vsebinska interpretacija $\operatorname{grad}u(T)$ je, da je to smer najhitrejšega spreminjanja polja $u$ v točki $T$.

**Naloga (D.N.):** Poiščite nivojske ploskve skalarnega polja $u=(\vec i\times\vec r)\cdot(\vec j\times\vec r)$.

$u=C\;\dots\;(\vec i\times\vec r)\cdot(\vec j\times\vec r)=C$

$$\vec i\times\vec r=\begin{vmatrix}\vec i&\vec j&\vec k\\1&0&0\\x&y&z\end{vmatrix}=(0,-z,y)$$
$$\vec j\times\vec r=\begin{vmatrix}\vec i&\vec j&\vec k\\0&1&0\\x&y&z\end{vmatrix}=(z,0,-x)$$

niv. ploskev $u=C$: $\;(0,-z,y)\cdot(z,0,-x)=C$
$$\boxed{-xy=C}$$

Opazimo, da $z$ NE nastopa! Pomeni, da so te ploskve navpične!

- $C=0$: $-xy=0\Rightarrow x=0$ ali $y=0$
- $C=1$: $-xy=1\Rightarrow y=-\frac1x$
- $C=2$: $-xy=2\Rightarrow y=-\frac2x$
- $C=-1$: $-xy=-1\Rightarrow y=\frac1x$

[Figure left: level curves in the xy plane. C=0 is the two coordinate axes; C=1 and C=2 are hyperbolas in quadrants II and IV (C=2 farther from the origin); C=-1 is a dashed hyperbola in quadrants I and III.]

[Figure right: 3D sketch with axes x, y, z of one level surface: a vertical hyperbolic cylinder with two separate sheets, parallel to the z axis.]

## p3

**Domača naloga:** Prepričajte se, da se nivojske ploskve polj $u=x^2+y^2-z^2$ in $v=xz+yz$ sekajo pod pravim kotom.

**Naloga:** Poiščite kot $\varphi$ med gradientoma polja $u=\dfrac{x}{x^2+y^2+z^2}$ v točkah $A(1,2,2)$ in $B(-3,1,0)$.

$$\operatorname{grad}u=(u_x,u_y,u_z)=\left(\frac{1\cdot(x^2+y^2+z^2)-x\cdot2x}{(x^2+y^2+z^2)^2},\;-\frac{x\cdot2y}{(x^2+y^2+z^2)^2},\;\frac{-x\cdot2z}{(x^2+y^2+z^2)^2}\right)$$
$$\operatorname{grad}u(A)=\left(\frac{9-2}{81},\frac{-4}{81},\frac{-4}{81}\right)=\frac1{81}(7,-4,-4)$$
$$\operatorname{grad}u(B)=\left(\frac{10-18}{100},\frac{-(-6)}{100},0\right)=\frac1{100}(-8,6,0)=\frac1{50}(-4,3,0)$$

Za kot lahko $\frac1{81}$ in $\frac1{50}$ izpustimo!

$$\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}=\frac{-28-12+0}{\sqrt{49+16+16}\cdot\sqrt{16+9}}=\frac{-40}{9\cdot5}=-\frac89$$
$$\boxed{\varphi=\arccos\left(-\tfrac89\right)}$$

**Naloga:** Vzemimo $u=\log\frac1r$. V katerih točkah prostora je $|\operatorname{grad}u|=1$?

$\operatorname{grad}u=?$

1. možnost (D.N.): $u=\log\dfrac{1}{\sqrt{x^2+y^2+z^2}}=-\dfrac12\log(x^2+y^2+z^2)$, $\quad u_x=-\dfrac12\cdot\dfrac{2x}{x^2+y^2+z^2}$, ⋮

2. možnost: $u$ je centralno polje! $\operatorname{grad}u(r)=u'(r)\cdot\dfrac{\vec r}{r}$

## p4

(nadaljevanje, 2. možnost)

$$u=\log\frac1r=-\log r$$
$$u'=-\frac1r$$
$$\operatorname{grad}u=-\frac1r\cdot\frac{\vec r}{r}=-\frac1{r^2}\cdot\vec r$$
$$|\operatorname{grad}u|=1:\quad\left|-\frac1{r^2}\cdot\vec r\right|=1$$
$$\left|-\frac1{r^2}\right|\cdot|\vec r|=1$$
$$\frac1{r^2}\cdot r=1\Rightarrow\frac1r=1$$
$$\Rightarrow\boxed{r=1\quad\text{sfera } S(0,0,0),\ R=1}$$

**Naloga:** Izračunajte odvod skalarnega polja $u$ v točki $T$ in smeri $\vec l$.

**a)** $u=\dfrac xz$, $\;T(1,-1,3)$, $\;\vec l=-\vec i-\vec k$

$$\boxed{\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\frac{\vec l}{|\vec l|},\qquad\frac{\partial u}{\partial\vec l}(T)=\operatorname{grad}u(T)\cdot\frac{\vec l}{|\vec l|}}$$
$$\operatorname{grad}u=(u_x,u_y,u_z)=\left(\frac1z,0,-\frac x{z^2}\right)$$
$$\operatorname{grad}u(T)=\left(\frac13,0,-\frac19\right)$$
$$\vec l=(-1,0,-1)$$
$$\frac{\partial u}{\partial\vec l}(T)=\left(\frac13,0,-\frac19\right)\cdot\frac{(-1,0,-1)}{\sqrt{1+0+1}}=\frac{-\frac13+0+\frac19}{\sqrt2}=\frac{-\frac29}{\sqrt2}=\boxed{-\frac{\sqrt2}9}$$

**b)** $u=\log(x+y)$, $\;T(1,2,0)$

- $\vec l_1$: smer najhitrejšega spreminjanja polja $u$
- $\vec l_2$: smer tangente na $y^2=4x$, $z=0$.

$$\operatorname{grad}u=\left(\frac1{x+y}\cdot1,\;\frac1{x+y}\cdot1,\;0\right)$$

## p5

$$\operatorname{grad}u(T)=\left(\frac13,\frac13,0\right)$$

**$\vec l_1$:** $\vec l_1=\operatorname{grad}u(T)$

$$\frac{\partial u}{\partial\vec l_1}=\operatorname{grad}u(T)\cdot\frac{\operatorname{grad}u(T)}{|\operatorname{grad}u(T)|}=\frac{|\operatorname{grad}u(T)|^2}{|\operatorname{grad}u(T)|}=|\operatorname{grad}u(T)|$$
$$=\sqrt{\left(\tfrac13\right)^2+\left(\tfrac13\right)^2+0}=\sqrt{\frac29}=\underline{\underline{\frac{\sqrt2}3}}$$

**$\vec l_2$:** $y^2=4x$, $z=0$

1. možnost (D.N.): $x=t$: $\;y=\pm\sqrt{4x}$, $z=0$. (+ ali −? Pogledali bi, da $T$ leži na krivulji (da $T$ zadošča enačbam), torej +.) $\;t_T=1$

2. možnost: $y=t$: $\;x=\dfrac{t^2}4$, $z=0$

$$\vec r(t)=\left(\frac{t^2}4,t,0\right)$$
$$\dot{\vec r}(t)=\left(\frac t2,1,0\right)$$
$$T(1,2,0)\;\dots\;t_T=2$$
$$\vec l_2=(1,1,0)$$
$$\frac{\partial u}{\partial\vec l_2}=\left(\frac13,\frac13,0\right)\cdot\frac{(1,1,0)}{\sqrt2}=\frac{\frac13+\frac13+0}{\sqrt2}=\frac{\frac23}{\sqrt2}=\underline{\underline{\frac{\sqrt2}3}}$$

## p6

### 2. Vektorska polja

$\vec V:\mathbb{R}^3\to\mathbb{R}^3$

$\vec V=(P,Q,R)$; $\;P,Q,R$ skalarna polja

- divergenca: $\operatorname{div}\vec V=P_x+Q_y+R_z$, $\quad\operatorname{div}\vec V=\nabla\cdot\vec V$
- rotor: $$\operatorname{rot}\vec V=\begin{vmatrix}\vec i&\vec j&\vec k\\\frac{\partial}{\partial x}&\frac{\partial}{\partial y}&\frac{\partial}{\partial z}\\P&Q&R\end{vmatrix}=(R_y-Q_z,\;P_z-R_x,\;Q_x-P_y),\qquad\operatorname{rot}\vec V=\nabla\times\vec V$$
- če velja $\operatorname{div}\vec V=0$, je polje $\vec V$ **solenoidno** (brezizvorno).
- če velja $\operatorname{rot}\vec V=\vec0$, je polje $\vec V$ **irotacionalno** (brezvrtinčno).
- Potencialna polja: Vektorsko polje $\vec V$ je **potencialno**, če obstaja tako skalarno polje $u$, da velja $$\vec V=\operatorname{grad}u.$$
  V takem primeru $u$ imenujemo **potencial** vek. polja $\vec V$.

  Velja:
  - $\vec V$ potencialno $\Rightarrow\operatorname{rot}\vec V=\vec0$ ($\vec V$ irotacionalno)
  - če $\operatorname{rot}\vec V=\vec0$ na enostavno povezanem območju $\Rightarrow\vec V$ potencialno

  (Opomba k "enostavno povezanem območju": na vajah, kol., pisnem izpitu "vedno", na izpitu iz teorije pa treba vedeti recimo izrek za zvezdasto območje.)

**Naloga:** Izračunajte divergenco vektorskega polja $\vec V=(x^2yz,\;xy^2z,\;xyz^2)$. (komponente so $P$, $Q$, $R$)

$$\operatorname{div}\vec V=P_x+Q_y+R_z=2xyz+2xyz+2xyz=\boxed{6xyz}$$

## p7

**Naloga:** Izračunajte $\operatorname{rot}(\operatorname{grad}u)$!

$\operatorname{grad}u=(u_x,u_y,u_z)$

$$\operatorname{rot}(\operatorname{grad}u)=\begin{vmatrix}\vec i&\vec j&\vec k\\\frac{\partial}{\partial x}&\frac{\partial}{\partial y}&\frac{\partial}{\partial z}\\u_x&u_y&u_z\end{vmatrix}=\left(\frac{\partial}{\partial y}(u_z)-\frac{\partial}{\partial z}(u_y),\;\dots\right)=(0,0,0)$$

Mešani odvodi so v primeru zveznih funkcij enaki! $\quad\nabla\times\nabla u=\vec0$

**Opomba:** Ta naloga je v resnici dokaz, da je rotor potencialnih vektorskih polj enak 0. ($\operatorname{grad}u$ je potencialno polje.)

**Naloga:** Katera od naslednjih vektorskih polj so potencialna? Potencialnim poljem poiščite potencial.

**a)** $\vec V=(x^2-y^2,\;y^2-z^2,\;z^2-x^2)$ (komponente $P$, $Q$, $R$)

Ali je potencialno? Ali $\operatorname{rot}\vec V=\vec0$?

$$\operatorname{rot}\vec V=(R_y-Q_z,\;P_z-R_x,\;Q_x-P_y)=(0-(-2z),\;\dots),\qquad 0-(-2z)\neq0$$

$\Rightarrow\vec V$ **NI** potencialno!

**b)** $\vec V=\left(\dfrac{3x^2y^2}z-2x^3,\;\dfrac{2x^3y}z,\;3z^2-\dfrac{x^3y^2}{z^2}\right)$ (komponente $P$, $Q$, $R$)

$$\operatorname{rot}\vec V=\left(-\frac{2x^3y}{z^2}-\left(-\frac{2x^3y}{z^2}\right),\;-\frac{3x^2y^2}{z^2}-\left(-\frac{3x^2y^2}{z^2}\right),\;\frac{6x^2y}z-\frac{6x^2y}z\right)=(0,0,0)$$

$\Rightarrow\vec V$ je potencialno!

## p8

**Kako poiščemo potencial?** $\vec V=\operatorname{grad}u$

$(P,Q,R)=(u_x,u_y,u_z)$

$P=u_x,\quad Q=u_y,\quad R=u_z$

$u=\int P\,dx,\quad u=\int Q\,dy,\quad u=\int R\,dz$

Kaj je najbolj splošen zapis, ki zadošča vsem trem?

(nadaljevanje naloge b)

$$u=\int P\,dx=\int\left(\frac{3x^2y^2}z-2x^3\right)dx=\frac{x^3y^2}z-\frac{x^4}2+C_1(y,z)\quad\leftarrow\text{nič več } x\text{-ov}$$
$$u=\int Q\,dy=\int\frac{2x^3y}z\,dy=\frac{x^3y^2}z+C_2(x,z)\quad\leftarrow\text{nič več } y\text{-ov}$$
$$u=\int R\,dz=\int\left(3z^2-\frac{x^3y^2}{z^2}\right)dz=z^3+\frac{x^3y^2}z+C_3(x,y)\quad\leftarrow\text{nič več } z\text{-jev}$$
$$\boxed{u=\frac{x^3y^2}z-\frac{x^4}2+z^3+C}$$

[Colour underlines link terms: $z^3$ (orange) belongs to $C_1(y,z)$ and $C_2(x,z)$; $-\frac{x^4}{2}$ (blue) belongs to $C_2(x,z)$ and $C_3(x,y)$.]

**Opomba:** če $\operatorname{rot}\vec V=\vec0$, imamo zagotovilo, da so gornji izrazi brez konfliktov! Zato $u$ dobimo tako, da vzamemo vse člene, ki se pojavijo vsaj v enem, $+\,C$.

**Domača naloga:** Za primer iz a) naloge poglejte, kaj se dobi, če vseeno uporabite $u=\int P\,dx,\;\dots$ A dobimo kakšen konflikt?

**Naloga:** Pokažite, da velja
$$\operatorname{div}(u\vec V)=u\operatorname{div}\vec V+\operatorname{grad}u\cdot\vec V$$

$\vec V=(P,Q,R)\Rightarrow u\vec V=(uP,uQ,uR)$

$$\operatorname{div}(u\vec V)=\frac{\partial(uP)}{\partial x}+\frac{\partial(uQ)}{\partial y}+\frac{\partial(uR)}{\partial z}$$

## p9

$$=u_xP+uP_x+u_yQ+uQ_y+u_zR+uR_z$$
$$=u\cdot(P_x+Q_y+R_z)+(u_x,u_y,u_z)\cdot(P,Q,R)$$
$$=\underline{\underline{u\cdot\operatorname{div}\vec V+\operatorname{grad}u\cdot\vec V}}$$

**Domača naloga:** Določite $f(r)$ tako, da bo polje $\dfrac{f(r)}r\cdot\vec r$ solenoidno.

(solenoidno:) $\operatorname{div}\left(\dfrac{f(r)}r\cdot\vec r\right)=0$

Namig 1: $u=\dfrac{f(r)}r$, $\vec V=\vec r$; $\;\operatorname{div}(u\vec V)=\dots$ prejšnja naloga

Namig 2: $\operatorname{grad}\left(\dfrac{f(r)}r\right)\dots$ gradient centralnega polja (naloga pri začetku)

Pomoč:
$$\boxed{\frac{\partial\left(\frac{f(r)}r\right)}{\partial x}=\frac{d\left(\frac{f(r)}r\right)}{dr}\cdot\frac{\partial r}{\partial x}}$$
$$\frac{\partial r}{\partial x}=\frac{\partial\left(\sqrt{x^2+y^2+z^2}\right)}{\partial x}=\dots=\frac xr$$

⋮

$$\frac{3f(r)}r+\frac{f'(r)\cdot r-f(r)}r=0$$
$$f'(r)+\frac{2f(r)}r=0$$

Diferencialna enačba! $\;y'=-\dfrac{2y}x$, ločljive spremenljivke!

$$\boxed{\text{ODG: } f(r)=\frac C{r^2}}$$

## p10

### Domače naloge

- Izračunajte divergenco polja $\vec V=\dfrac1{\sqrt{x^2+y^2}}(-x,y,z)$ v točki $T(3,4,5)$.

  R: $\operatorname{div}\vec V(T)=\dfrac{18}{125}$

- Izračunajte rotor polja $\vec V=\left(\dfrac y{\sqrt z},-\dfrac x{\sqrt z},\sqrt{xy}\right)$ v točki $T(1,1,1)$.

  R: $\operatorname{rot}\vec V(T)=(0,-1,-2)$

- Ali je polje $\vec V=(y^2+3x^2z,\;2xy-2y,\;x^3+3z^2)$ potencialno? Če je, poiščite potencial.

  R: $u=xy^2+x^3z-y^2+z^3+C$

- Dokažite enakost $\operatorname{rot}(\vec a\times\vec r)=2\vec a$

- Izračunajte $\operatorname{div}(f(r)\,\vec r)$

  R: $r f'(r)+3f(r)$

## p11

torek, 08. december 2026, 14:12

$$\operatorname{grad}u(T)=\left(\frac13,\frac13,0\right)$$
