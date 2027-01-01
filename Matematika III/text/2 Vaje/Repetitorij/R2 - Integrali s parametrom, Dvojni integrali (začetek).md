<!-- transcribed from the scan -->

## p1

Repetitorij 2 (Integrali s parametrom, Dvojni integrali - začetek)

### INTEGRALI S PARAMETROM

$$F(x)=\int_{u(x)}^{v(x)} f(x,y)\,dy,\quad x \text{ parameter}$$

$$F'(x)=\int_{u(x)}^{v(x)}\frac{\partial f(x,y)}{\partial x}\,dy+f(x,v(x))\cdot v'(x)-f(x,u(x))\cdot u'(x)$$

### KOLOKVIJ 2002

**1.** [35] S pomočjo odvajanja na parameter izračunaj integral

$$\int_0^\infty \frac{1-e^{-ax}}{x}\cos(ex)\,dx,\ a\ge 0$$

in nato uporabi ta rezultat za izračun integrala

$$\int_0^\infty \frac{1-e^{-ex}}{x}\cos(ex)\,dx.$$

Rešitev:

$$F(a)=\int_0^\infty \frac{1-e^{-ax}}{x}\cos(ex)\,dx$$

[Sketch of the method: F(a) -> F'(a) = ..., then back to F(a) with $\int da + C$.]

$$F'(a)\overset{\text{E.K.}}{=}\int_0^\infty\frac{\cos(ex)}{x}\left(0-e^{-ax}\cdot(-x)\right)dx-0=\int_0^\infty e^{-ax}\cdot\cos(ex)\,dx$$

$$\overset{\text{priročnik}}{=}\frac{e^{-ax}}{a^2+e^2}\left(-a\cos(ex)+e\sin(ex)\right)\Big|_0^\infty$$

$$=\lim_{x\to\infty}\frac{e^{-ax}}{a^2+e^2}\left(-a\cos(ex)+e\sin(ex)\right)-\frac{1}{a^2+e^2}(-a\cdot 1+e\cdot 0)\qquad (a>0)$$

$$=0+\frac{a}{a^2+e^2}=\frac{a}{a^2+e^2}$$

Zaenkrat $F'(a)=\frac{a}{a^2+e^2}\quad /\int da$

## p2

$$F(a)=\int\frac{a}{a^2+e^2}\,da=\int\frac{du}{2u}=\frac12\log|u|+C\ \text{(!!!)}$$

$u=a^2+e^2\Rightarrow du=2a\,da\Rightarrow a\,da=\frac{du}{2}$

$$F(a)=\frac12\log|a^2+e^2|+C$$

Kako izračunamo C? Poiščemo nek a, ko znamo izračunati F(a) na oba načina (začeten integral in dobljen F(a)).

Izberemo $a=0$:

Ker smo prej izračunali odvod le za $a>0$, formalno pogledamo limiti obeh izrazov:

$$\lim_{a\searrow0}\int_0^\infty\frac{1-e^{ax}}{x}\cos(ex)\,dx=\lim_{a\searrow0}\left(\frac12\log|a^2+e^2|+C\right)$$

[Transcriber's note: the exponent is written as $ax$ here; by the problem statement it should be $-ax$.]

$$0=\frac12\log e^2+C$$

$$0=\frac12\cdot2+C\Rightarrow \underline{C=-1}$$

ODG: $$\boxed{F(a)=\frac12\log(a^2+e^2)-1}$$

$$\int_0^\infty\frac{1-e^{-ex}}{x}\cos(ex)\,dx=F(e)=\frac12\log(e^2+e^2)-1=\frac12\log(2e^2)-1$$

$$=\frac12(\log2+\log e^2)-1=\frac12\log2+\frac12\cdot2-1=\boxed{\frac12\log2}$$

## p3

### Kolokvij 2006

**2.** Najprej izračunaj integral s parametrom

$$\int_0^{\frac a2}\frac{dx}{\sqrt{a^2-x^2}}$$

in nato s pomočjo njega reši integral s parametrom

$$\int_0^{\frac a2}\frac{dx}{\sqrt{(a^2-x^2)^3}}.$$

Rešitev:

$$F(a)=\int_0^{\frac a2}\frac{dx}{\sqrt{a^2-x^2}},\qquad G(a)=\int_0^{\frac a2}\frac{dx}{\sqrt{(a^2-x^2)^3}}$$

$$F(a)=\int_0^{\frac a2}\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa\Big|_0^{\frac a2}=\arcsin\frac12-\arcsin0=\frac\pi6-0=\frac\pi6$$

(v splošnem dobimo funkcija a-ja)

$$F'(a)=\int_0^{\frac a2}-\frac12(a^2-x^2)^{-\frac32}\cdot2a\,dx+\frac{1}{\sqrt{a^2-\left(\frac a2\right)^2}}\cdot\frac12$$

(v zadnjem členu $x\rightsquigarrow\frac a2$, faktor $\frac12$ je $\left(\frac a2\right)'$)

$$=\int_0^{\frac a2}\frac{-a}{\sqrt{(a^2-x^2)^3}}\,dx+\frac{1}{\sqrt{3a^2}}$$

(obkrožen integral: $G(a)$)

$$F'(a)=-a\,G(a)+\frac{1}{\sqrt3\,a}$$

Od prej vemo, da je $F(a)=\frac\pi6\Rightarrow F'(a)=0$

Torej $$0=-a\,G(a)+\frac{1}{\sqrt3\,a}$$ (leva stran je $F'(a)$)

izrazimo $G(a)$:

$$a\,G(a)=\frac{1}{\sqrt3\,a}\Rightarrow\boxed{G(a)=\frac{1}{\sqrt3\cdot a^2}=\frac{\sqrt3}{3a^2}}$$

## p4

### Kolokvij 2015

**2.** Pokažite, da funkcija

$$y(x)=\int_0^1\frac{\sin(xz)}{z^2+1}\,dz$$

ustreza diferencialni enačbi

$$xy''-xy=\cos x-1.$$

Rešitev:

$$y=\int_0^1\frac{\sin(xz)}{z^2+1}\,dz$$

$$y'=\int_0^1\frac{\cos(xz)\cdot z}{z^2+1}\,dz+0-0$$

$$y''=\int_0^1\frac{-\sin(xz)\cdot z^2}{z^2+1}\,dz+0-0$$

Sedaj to vstavimo v DE in pogledamo, ali leva stran res enaka desni.

leva stran:

$$xy''-xy=x\int_0^1\frac{-\sin(xz)\cdot z^2}{z^2+1}\,dz-x\cdot\int_0^1\frac{\sin(xz)}{z^2+1}\,dz$$

$$=x\int_0^1\frac{\sin(xz)(-z^2-1)}{z^2+1}\,dz=x\int_0^1-\sin(xz)\,dz$$

$$=x\cdot\left(-\left(\frac{-\cos(xz)}{x}\right)\Big|_0^1\right)\quad(x\text{ se krajša})$$

$$=\cos x-\cos0=\cos x-1\quad\text{(desna stran)}$$

$\Rightarrow$ to je bila res rešitev!

## p5

### Dvojni integrali

### Izpit, 6.6.2006

**2.** Zamenjajte vrstni red integriranja

$$\int_{-\frac94}^{-2}dx\int_{\frac{1-\sqrt{9+4x}}{2}}^{\frac{1+\sqrt{9+4x}}{2}}dy+\int_{-2}^0dx\int_{\frac{3}{x+3}-3}^{\frac{1+\sqrt{9+4x}}{2}}dy+\int_0^2dx\int_{-\sqrt{4-2x}}^{\frac{3}{x+1}-1}dy.$$

Nato integral tudi izračunajte.

Rešitev:

To predstavlja nek dvojni integral $\iint_D 1\,dx\,dy$. Kaj je D?

[Figure: region D in the xy-plane, x from -9/4 to 2, y from -2 to 2, with marks -9/4, -2 and 2 on the x axis and -2 on the y axis. Upper left boundary and the tip at x = -9/4: orange sideways parabola $x=y^2-y-2$; lower left, from (-2,0) to (0,-2): green hyperbola $x=\frac{3}{y+3}-3$; lower right, from (0,-2) to (2,0): blue parabola $x=2-\frac{y^2}{2}$; upper right, from (0,2) to (2,0): red hyperbola $x=\frac{3}{y+1}-1$. Hatched with horizontal lines.]

V tem vrstnem redu so

- zunanje meje projekcija D na x os
- notranje meje pa spodnja in zgornja mejna krivulja

1. del:

$$y=\frac{1-\sqrt{9+4x}}{2}\Rightarrow 2y-1=-\sqrt{9+4x}\quad/^2$$

$$4y^2-4y+1=9+4x\quad/:4$$

$$\boxed{x=y^2-y-2}\quad\text{(ležeča) parabola}$$

$$y=\frac{1+\sqrt{9+4x}}{2}\Rightarrow 2y-1=\sqrt{9+4x}\quad/^2$$

$$4y^2-4y+1=9+4x\quad/:4$$

$$\boxed{x=y^2-y-2}$$

2. del: zg. meja enako kot prej

sp. meja $y=\frac{3}{x+3}-3$

$$y+3=\frac{3}{x+3}\quad/\cdot(x+3)\ /:(y+3)$$

$$x+3=\frac{3}{y+3}$$

$$\boxed{x=\frac{3}{y+3}-3}$$

## p6

3. del:

$$y=-\sqrt{4-2x}\quad/^2$$

$$y^2=4-2x$$

$$2x=4-y^2$$

$$\boxed{x=2-\frac{y^2}{2}}$$

$$y=\frac{3}{x+1}-1$$

$$y+1=\frac{3}{x+1}\quad/\cdot(x+1)\ /:(y+1)$$

$$x+1=\frac{3}{y+1}$$

$$\boxed{x=\frac{3}{y+1}-1}$$

Torej:

$$\int_{-2}^0dy\int_{\frac{3}{y+3}-3}^{2-\frac{y^2}{2}}dx+\int_0^2dy\int_{y^2-y-2}^{\frac{3}{y+1}-1}dx$$

$$=\int_{-2}^0x\Big|_{\frac{3}{y+3}-3}^{2-\frac{y^2}{2}}dy+\int_0^2x\Big|_{y^2-y-2}^{\frac{3}{y+1}-1}dy$$

$$=\int_{-2}^0\left(2-\frac{y^2}{2}-\frac{3}{y+3}+3\right)dy+\int_0^2\left(\frac{3}{y+1}-1-y^2+y+2\right)dy$$

$$=\left(2y-\frac{y^3}{6}-3\log|y+3|+3y\right)\Big|_{-2}^0+\left(3\log|y+1|-y-\frac{y^3}{3}+\frac{y^2}{2}+2y\right)\Big|_0^2$$

$$=\dots=\underline{\underline{10}}$$

## p7

### Izpit, 17.6.2011

**2.** Z vpeljavo spremenljivk $x=u$, $\frac yx=v$ izračunajte dvojni integral

$$\iint_D\frac yx\sin\frac yx\,dx\,dy,$$

kjer je integracijsko območje trikotnik z oglišči $A(0,0)$, $B(1,-\frac\pi4)$, $C(1,\frac\pi4)$!

Rešitev:

$x=u,\quad \frac yx=v,\quad J=?$

$$J=\begin{vmatrix}x_u&x_v\\y_u&y_v\end{vmatrix}$$

$x=u,\quad y=xv=uv$

$$J=\begin{vmatrix}1&0\\v&u\end{vmatrix}=u-0=u$$

[Figure: hatched triangle with vertices A(0,0), B(1,-π/4), C(1,π/4); marks π/4 and -π/4 on the y axis, 1 on the x axis.]

Kako tečeta u in v?

$u=x$ ... torej teče tako kot x, torej od 0 do 1

Kako pa v? $v=\frac yx$ naklon premice (k premice)

k teh premic gre od $-\frac\pi4$ do $\frac\pi4$

- k premice skozi točki A in B je $\dfrac{-\frac\pi4-0}{1-0}=-\frac\pi4$
- k premice skozi A in C pa $\dfrac{\frac\pi4-0}{1-0}=\frac\pi4$

## p8

Torej

$$\int_0^1du\int_{-\frac\pi4}^{\frac\pi4}v\cdot\sin v\cdot|u|\,dv$$

- $|u|$ je $|J|$; abs lahko izpustimo, saj $u\in[0,1]$, torej pozitiven
- $\int_{-\frac\pi4}^{\frac\pi4}v\sin v\,dv$: per partes ali mat. priročnik

$$=\frac{u^2}{2}\Big|_0^1\cdot(-v\cos v+\sin v)\Big|_{-\frac\pi4}^{\frac\pi4}$$

$$=\frac12\cdot\left(-\frac\pi4\cdot\frac{\sqrt2}{2}+\frac{\sqrt2}{2}\right)-\frac12\left(\frac\pi4\frac{\sqrt2}{2}-\frac{\sqrt2}{2}\right)$$

$$=\dots=\boxed{\frac{\sqrt2}{2}\left(1-\frac\pi4\right)}$$
