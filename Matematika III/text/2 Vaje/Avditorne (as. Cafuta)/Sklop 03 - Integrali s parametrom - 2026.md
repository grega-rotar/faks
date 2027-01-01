<!-- transcribed from the scan -->

## p1

Sklop 03: Integrali s parametrom

# INTEGRALI S PARAMETROM

$$F(x)=\int_{u(x)}^{v(x)} f(x,y)\,dy \qquad x\text{ - parameter}$$

**Primer:**

$$\int_x^{2x}(xy+1)\,dy=\left(\frac{xy^2}{2}+y\right)\Big|_x^{2x}=2x^3+2x-\frac{x^3}{2}-x=\frac32x^3+x=F(x)$$

**Naloga:** Poiščite definicijsko območje funkcije

$$f(x)=\int_0^1\frac{dy}{\sqrt{x^2+y^2}}$$

**Reš:** (Bron., D.N.: $\int\frac{dx}{\sqrt X}$, $X=x^2+a^2$) [red arrows: $y^2$ in the integral plays the role of $x^2$ in the table, $x^2$ the role of $a^2$]

$$f(x)=\log\left(y+\sqrt{x^2+y^2}\right)\Big|_0^1$$
$$=\log\left(1+\sqrt{x^2+1}\right)-\log\sqrt{x^2}$$
$$=\log\frac{1+\sqrt{x^2+1}}{|x|}$$

$D_f$: $|x|\neq0\Rightarrow x\neq0$; $\quad\frac{1+\sqrt{x^2+1}}{|x|}>0$ ✓

$$\underline{D_f=(-\infty,0)\cup(0,\infty)}$$

**Odvajanje int. s parametrom:**

$$F(x)=\int_{u(x)}^{v(x)}f(x,y)\,dy$$
$$F'(x)=\int_{u(x)}^{v(x)}\frac{\partial f(x,y)}{\partial x}\,dy+f(x,v(x))\cdot v'(x)-f(x,u(x))\cdot u'(x)$$

## p2

**Naloga:** Izračunajte odvode funkcij:

**a)** $f(y)=\int_{y^2}^{y^3}\frac{\sin(xy^2)}{x}\,dx$

$$f'(y)=\int_{y^2}^{y^3}\frac{\cos(xy^2)\cdot2xy}{x}\,dx+\frac{\sin(y^3\cdot y^2)}{y^3}\cdot3y^2-\frac{\sin(y^2\cdot y^2)}{y^2}\cdot2y$$

(pod integralom: $\frac{\partial f}{\partial y}$! saj je $y$ parameter; $3y^2=(y^3)'$, $2y=(y^2)'$)

$$=2y\int_{y^2}^{y^3}\cos(xy^2)\,dx+\frac3y\sin(y^5)-\frac2y\sin(y^4)$$
$$=2y\,\frac{\sin(xy^2)}{y^2}\Big|_{y^2}^{y^3}+\frac3y\sin(y^5)-\frac2y\sin(y^4)$$
$$=\frac2y\cdot\sin(y^3\cdot y^2)-\frac2y\sin(y^2\cdot y^2)+\frac3y\sin(y^5)-\frac2y\sin(y^4)$$
$$=\underline{\frac5y\sin(y^5)-\frac4y\sin(y^4)}$$

[In the 3rd and 4th line the scan uses ditto marks for the last two terms.]

**b)** $f(x)=\int_x^\infty\frac{e^{-xy}}{y}\,dy$ ; $\quad x>0$

Imamo mejo $\infty$!

Na predavanjih: Ob predpostavki enakomerne konvergence (E.K.) integrala s parametrom po odvajanju se v formuli za odvajanje $\infty$ obnaša kot konstanta.

$$f'(x)=\int_x^\infty\frac{e^{-xy}\cdot(-y)}{y}\,dy-\frac{e^{-x\cdot x}}{x}\cdot1=$$

(E.K. tega: naslednji integral)

$$=\int_x^\infty-e^{-xy}\,dy-\frac1x\cdot e^{-x^2}=\frac{-e^{-xy}}{-x}\Big|_x^\infty-\frac1xe^{-x^2}$$
$$=\underbrace{\lim_{y\to\infty}\frac{e^{-xy}}{x}}_{=0,\text{ saj }x>0}-\frac{e^{-x\cdot x}}{x}-\frac1xe^{-x^2}$$

## p3

$$=0-\frac1xe^{-x^2}-\frac1xe^{-x^2}=\underline{-\frac2x\cdot e^{-x^2}}$$

**c)** (D.N.) $f(x)=\int_0^x\frac{\log(1+xy)}{y}\,dy$

R: $\frac2x\log(1+x^2)$

**Naloga:** Poiščite stacionarne točke funkcije

$$F(y)=\int_y^{y^2}\frac{dx}{\log^2x}\ ;\quad y>1$$

**Reš:** $F'(y)=0$ stac. točke

$$F'(y)=\underbrace{\int_y^{y^2}0\cdot dx}_{=0}+\frac1{\log^2y^2}\cdot2y-\frac1{\log^2y}\cdot1$$

($0$ pod integralom je $\frac{\partial f}{\partial y}$)

$$=0+\frac{2y}{\log^2y^2}-\frac1{\log^2y}$$

$\log y^2=2\log y$

$\log^2y^2=(\log y^2)^2=(2\log y)^2=4\log^2y$

$$=\frac{2y}{4\log^2y}-\frac1{\log^2y}=\frac{y-2}{2\log^2y}$$

$F'(y)=0:\quad y-2=0\Rightarrow\underline{y=2}$

**Domača naloga:** Pokažite, da je to lokalni minimum! $F''(2)>0$

## p4

**Domača naloga:** Določite parametra $a$ in $b$ tako, da bo imel integral $\int_1^3(x^2-ax-b)^2\,dx$ minimalno vrednost.

R: $a=4,\ b=-\frac{11}3$

(integral $=F(a,b)$; $\quad F_a(a,b)=0$ & $F_b(a,b)$)

**Naloga:** Pokažite, da je funkcija

$$\int_0^{\frac{\pi}{2y}}\frac{\sin(xy)}{x}\,dx$$

konstantna funkcija.

**Reš:** Integral označimo $F(y)$. [in the scan an arrow from $F(y)$ to the integral]

$F(y)$ bo konst., ko bo $F'(y)=0$

$$F'(y)=\int_0^{\frac{\pi}{2y}}\underbrace{\frac{\cos(xy)\cdot x}{x}}_{\partial f/\partial y}\,dx+\frac{\sin\left(\frac{\pi}{2y}\cdot y\right)}{\frac{\pi}{2y}}\cdot\underbrace{\left(-\frac{\pi}{2y^2}\right)}_{\left(\frac{\pi}{2y}\right)'}-0$$
$$=\int_0^{\frac{\pi}{2y}}\cos(xy)\,dx-\frac1y\sin\frac\pi2$$
$$=\frac{\sin(xy)}{y}\Big|_0^{\frac{\pi}{2y}}-\frac1y=\frac{\sin\left(\frac{\pi}{2y}\cdot y\right)}{y}-0-\frac1y$$
$$=\frac1y-\frac1y=\underline{0}\quad\Rightarrow\ F(y)\text{ je konst.}$$

**Domača naloga:** Pokažite, da je funkcija

$$F(y)=\int_{1/y}^\infty\frac{\log(1+x^2y^2)}{x^2}\,dx$$

linearna funkcija. (EK ni treba dokazovati)

Namig: $F'(y)=$ konstanta

## p5

**Domača naloga:** (izpit, 27.1 2023) Naj za $x>0$ velja:

$$y(x)=\int_1^{\frac{\pi}{6x}}\frac{\sin(xz)}{z}\,dz.$$

a) Pokažite, da funkcija $y(x)$ ustreza diferencialni enačbi

$$xy''+y'=-\cos x.$$

b) Poiščite vse lokalne minimume in maksimume funkcije $y(x)$

**Domača naloga:** (zbirka) Pokažite, da funkcija

$$y(x)=\int_{-1}^1(z^2-1)^{n-1}e^{xz}\,dz$$

ustreza diferencialni enačbi $xy''+2ny'-xy=0$

**Domača naloga:** Ali ima funkcija

$$F(y)=\int_0^{\frac{2\pi}{y}}\frac{1-\cos(xy)}{x}\,dx$$

kakšen ekstrem? Odgovor utemeljite!

ODG: Edini kandidat je $y=0$, toda $y=0$ ni v $D_F$!

**Domača naloga:** (zbirka) Poiščite $n$-ti odvod funkcije

$$f(x)=\int_0^xf(t)(x-t)^{n-1}\,dt$$

R: $f^{(n)}(x)=(n-1)!\,f(x)$

[The scan uses the same letter $f$ for the defined function and for the integrand.]

## p6

**Naloga:** S pomočjo odvajanja na parameter izračunajte:

**a)** $\int_0^\infty\frac{\operatorname{arctg}(ax)}{x(1+x^2)}\,dx,\quad a\geq0$

**Reš:** Integral je $F(a)$. [in the scan an arrow from $F(a)$ to the integral]

[Boxed scheme: $F(a)\to F'(a)=\dots$, and back with $\int da$, $+C$, $C=?$]

Če $a\neq0$:

$$F'(a)=\int_0^\infty\frac{1\cdot x}{(1+(ax)^2)\,x\,(1+x^2)}\,dx-0$$

($x$ v števcu je $\frac{\partial(ax)}{\partial a}$ in se krajša; E.K. tega: naslednji integral)

$$=\int_0^\infty\frac{dx}{(1+a^2x^2)(1+x^2)}$$

- pogledamo Bron.?
- parcialni ulomki: $\frac1{(1+a^2x^2)(1+x^2)}=\frac{Ax+B}{1+a^2x^2}+\frac{Cx+D}{1+x^2}$
  - Bron.?
  - $(Ax+B)(1+x^2)+(Cx+D)(1+a^2x^2)=1$; koeficienti pri $x^3,x^2,x^1,x^0$: sistem enačb
  - metoda ostrega pogleda:

$$\frac{a^2}{1+a^2x^2}-\frac1{1+x^2}=\frac{a^2+a^2x^2-(1+a^2x^2)}{(1+a^2x^2)(1+x^2)}=\frac{a^2-1}{(1+a^2x^2)(1+x^2)}\quad/:a^2-1$$

[In the scan the sign before the first, crossed-out $a^2x^2$ looks like a minus; it must be a plus for the terms to cancel.]

$$\frac1{a^2-1}\left(\frac{a^2}{1+a^2x^2}-\frac1{1+x^2}\right)=\frac1{(1+a^2x^2)(1+x^2)}$$

$$F'(a)=\int_0^\infty\frac{dx}{(1+a^2x^2)(1+x^2)}=\frac1{a^2-1}\int_0^\infty\left(\frac{a^2}{1+a^2x^2}-\frac1{1+x^2}\right)dx$$

(prvi člen: $\int\frac{a\cdot a}{1+(ax)^2}\,dx$)

## p7

$$=\frac1{a^2-1}\left(a\cdot\operatorname{arctg}(ax)-\operatorname{arctg}x\right)\Big|_0^\infty$$
$$=\frac1{a^2-1}\left(a\cdot\lim_{x\to\infty}\operatorname{arctg}(ax)-0-\lim_{x\to\infty}\operatorname{arctg}x-0\right)$$
$$=\frac1{a^2-1}\left(a\cdot\frac\pi2-\frac\pi2\right)=\frac1{a^2-1}\cdot\frac\pi2(a-1)\qquad(a^2-1=(a-1)(a+1))$$
$$=\frac{\pi}{2(a+1)}=F'(a)\quad\Big/\int da$$

$$F(a)=\int\frac\pi2\cdot\frac1{a+1}\,da=\frac\pi2\log(a+1)+C$$

Zaradi zveznosti rezultat velja ne samo za $a>0$, temveč tudi $a=0$.

Kako določimo $C$? Poiščemo nek $a$, da znamo izračunati $F(a)$ na oba načina: $F(a)=\int_0^\infty\dots$ in $F(a)=\frac\pi2\cdot\dots$

Vzamemo recimo $a=0$:

$$F(0)=\int_0^\infty\frac{\operatorname{arctg}0}{x(1+x^2)}\,dx=0\qquad(\operatorname{arctg}0=0)$$

zato $0=\frac\pi2\log1+C$ ($\log1=0$) $\Rightarrow0=0+C$, $\underline{C=0}$

$$\boxed{F(a)=\frac\pi2\log(a+1)}$$

**Domača naloga:**

**b)** $\int_0^\infty\frac{1-e^{-ax}}{x\cdot e^x}\,dx\ ;\quad a>-1$

R: $\log(a+1)$

## p8

**Naloga:** (DN.) Izračunajte $\int_0^\pi\frac{\log(1+\frac12\cos x)}{\cos x}\,dx.$ [the $\frac12$ is circled]

**Reš:** Ideja: Sami si pridelamo integral s parametrom.

$$F(a)=\int_0^\pi\frac{\log(1+a\cos x)}{\cos x}\,dx$$

Mi na koncu iščemo $F(\frac12)=?$

Pomagamo si z odvajanjem na parameter:

$$F'(a)=\int_0^\pi\frac{1\cdot\cos x}{(1+a\cos x)\cos x}\,dx+0-0=\int_0^\pi\frac{dx}{1+a\cos x}$$
$$\overset{\text{Br.}}{=}\frac2{\sqrt{1-a^2}}\operatorname{arctg}\frac{(1-a)\cdot\operatorname{tg}\frac x2}{\sqrt{1-a^2}}\Big|_0^\pi$$
$$=\frac2{\sqrt{1-a^2}}\left(\frac\pi2-0\right)=\underline{\frac{\pi}{\sqrt{1-a^2}}}\qquad(1-a^2>0,\ 1-a>0)$$

$$\Rightarrow F(a)=\int\frac{\pi}{\sqrt{1-a^2}}\,da=\pi\arcsin a+C$$

$a=0$: $\int_0^\pi\frac{\log1}{\dots}=0$ ($\log 1=0$), $F(0)=0$

torej $0=\pi\cdot\arcsin0+C$

$0=0+C\Rightarrow C=0$

$$\underline{F(a)=\pi\cdot\arcsin a}$$
$$F\left(\tfrac12\right)=\pi\cdot\arcsin\tfrac12=\pi\cdot\frac\pi6=\underline{\frac{\pi^2}6}$$

## p9

**Naloga:** Najprej izračunajte prvi integral na elementaren način. S pomočjo odvajanja ali integriranja na parameter izračunajte še drugi integral.

**a)** $\int_a^be^{-xy}\,dy$ , $\quad\int_0^\infty\frac{e^{-ax}-e^{-bx}}{x}\,dx\ ;\quad a,b>0$

**Reš:**

$$\int_a^be^{-xy}\,dy=\frac{e^{-xy}}{-x}\Big|_a^b=\frac{e^{-bx}}{-x}-\frac{e^{-ax}}{-x}=\frac{e^{-ax}-e^{-bx}}{x}$$

(opazimo: to je integrand drugega integrala)

Torej:

$$\int_0^\infty\frac{e^{-ax}-e^{-bx}}{x}\,dx=\int_0^\infty\left(\int_a^be^{-xy}\,dy\right)dx$$

(zamenjava vrstnega reda; zaradi $\infty$ potrebujemo EK notranjega integrala $\int_0^\infty e^{-xy}dx$)

$$=\int_a^b\left(\int_0^\infty e^{-xy}\,dx\right)dy$$
$$=\int_a^b\left(\frac{e^{-xy}}{-y}\Big|_0^\infty\right)dy$$
$$=\int_a^b\left(\lim_{x\to\infty}\frac{e^{-xy}}{-y}-\frac1{-y}\right)dy$$
$$=\int_a^b\left(0+\frac1y\right)dy=\log y\Big|_a^b$$

($y\in[a,b]$, $a,b>0\Rightarrow y>0\Rightarrow\lim_{x\to\infty}e^{-xy}=0$)

$$=\log b-\log a=\underline{\log\frac ba}$$

## p10

**b)** $\int_0^y\frac{dx}{x^2+y^2}$ , $\quad\int_0^y\frac{dx}{(x^2+y^2)^2}$

$$F(y)=\int_0^y\frac{dx}{x^2+y^2},\qquad G(y)=\int_0^y\frac{dx}{(x^2+y^2)^2}$$
$$F(y)=\int_0^y\frac{dx}{x^2+y^2}=\frac1y\operatorname{arctg}\frac xy\Big|_0^y=\frac1y\cdot(\operatorname{arctg}1-\operatorname{arctg}0)$$
$$=\frac1y\left(\frac\pi4-0\right)=\underline{\frac{\pi}{4y}}$$
$$F'(y)=\int_0^y\frac{-2y}{(x^2+y^2)^2}\,dx+\frac1{y^2+y^2}\cdot1-0$$
$$F'(y)=-2y\underbrace{\int_0^y\frac{dx}{(x^2+y^2)^2}}_{G(y)}+\frac1{2y^2}$$

torej lahko $G(y)$ izrazimo ($F(y)=\frac{\pi}{4y}$):

$$G(y)=\frac{\frac1{2y^2}-F'(y)}{2y}=\frac{\frac1{2y^2}-\left(\frac{\pi}{4y}\right)'}{2y}$$
$$=\frac{\frac1{2y^2}-\left(\frac{-\pi}{4y^2}\right)}{2y}=\frac{\frac{2+\pi}{4y^2}}{2y}=\underline{\frac{\pi+2}{8y^3}}$$

**c)** (D.N.) $\int_a^bx^y\,dy$ , $\quad\int_0^1\frac{x^b-x^a}{\log x}\,dx\ ;\quad a,b>0$

R: $\log\frac{b+1}{a+1}$

**d)** (D.N.) $\int_0^\infty\frac{dx}{x^2+a}$ , $\quad\int_0^\infty\frac{dx}{(x^2+a)^3}\ ,\quad a>0$

R: $\frac{3\pi}{16\sqrt{a^5}}$

## p11

**Dodatek: enakomerna konvergenca**

**Definicija:** $\int_a^\infty f(x,y)\,dx$ je EK na $y\in[c,d]$, če za vsak $\varepsilon>0$ obstaja $M>0$, da je $\left|\int_m^\infty f(x,y)\,dx\right|<\varepsilon$ za vsak $m\geq M$ in vsak $y\in[c,d]$.

**Izrek:** Če $|f(x,y)|\leq\varphi(x)$ za vse $y\in[c,d]$ in $x\in[a,\infty)$ in $\int_a^\infty\varphi(x)\,dx<\infty$, je $\int_a^\infty f(x,y)\,dx$ EK.

**Naloga:** Pokažite, da so naslednji integrali EK.

**a)** $\int_0^\infty e^{-xy}\,dx$ za $y\in[a,b]$, kjer $a,b>0$

za $x>0$ in $y\in[a,b]$ velja $e^{-xy}=\frac1{e^{xy}}\leq\frac1{e^{xa}}=e^{-ax}$, saj $xy\geq x\cdot a$

ker $\int_0^\infty e^{-ax}\,dx=-\frac{e^{-ax}}a\Big|_0^\infty\overset{a>0}{=}0+\frac1a=\frac1a<\infty$

Po izreku sledi, da je $\int_0^\infty e^{-xy}\,dx$ EK

**b)** $\int_0^\infty\frac{dx}{(1+a^2x^2)(1+x^2)}$ za $a\geq0$

$$\frac1{(1+a^2x^2)(1+x^2)}\leq\frac1{1+x^2}\qquad\text{saj }1+a^2x^2\geq1$$
$$\int_0^\infty\frac1{1+x^2}\,dx=\operatorname{arctg}x\Big|_0^\infty=\frac\pi2-0=\frac\pi2<\infty$$

Po izreku sledi, da je $\int_0^\infty\frac{dx}{(1+a^2x^2)(1+x^2)}$ EK.
