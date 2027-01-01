# Matematika III, lekcije iz nič: koraki 0 do 5

Te lekcije razložijo, kaj formule iz [načrta](PLAN.md) pomenijo in kako jih uporabiš. Za začetek ti ni treba znati ničesar.

**Vse lekcije:** lekcije 1 (koraki 0–5, ta stran) · [lekcije 2](LESSONS-2.md) (koraki 6–11) · [lekcije 3](LESSONS-3.md) (koraki 12–16) · [načrt](PLAN.md)

**Na tej strani**

- [Korak 0: Ogrevanje](#step-0-warm-up): [0.1 ulomki in koreni](#01-fractions-and-roots) · [0.2 odvodi](#02-derivatives) · [0.3 parcialni odvodi](#03-partial-derivatives) · [0.4 integrali](#04-integrals) · [0.5 sinus in kosinus](#05-sine-and-cosine) · [0.6 vektorji](#06-vectors) · [0.7 krožnice](#07-circles-and-completing-the-square) · [0.8 polarne koordinate](#08-polar-coordinates) · [0.9 sedem ploskev](#09-seven-surfaces-to-sketch) · [test](#test-yourself-the-warm-up-questions)
- [Korak 1: Krivulje](#step-1-curves)
- [Korak 2: Ploskve](#step-2-surfaces)
- [Korak 3: Integral s parametrom](#step-3-integral-with-a-parameter)
- [Korak 4: Dvojni integral](#step-4-double-integral)
- [Korak 5: Trojni integral](#step-5-triple-integral)

**Kako uporabljati lekcijo**

1. Beri s pisalom v roki. Vsak rešen primer prepiši vrstico za vrstico in pri vsaki povej, zakaj drži.
2. Naloge pod »Zdaj ti« reši na papir, šele nato odpri rešitve.
3. Reši tri jedrne naloge pod »Naprej«. Druge naloge iz načrta so za čas, ki ti ostane.
4. Vsako napako vpiši v dnevnik napak.

**Na izpitu** smeš imeti pisalo, **matematični priročnik** in en list A4 s formulami ([stran s pravili](<../originals/Matematika III/0 Info/Pravila in obveznosti.html>)). Računalo ni dovoljeno, zato v rezultatih pustiš ulomke, korene, π in e. Kratke oznake, na primer `2026_1 no. 2`, so razložene na vrhu [načrta](PLAN.md). V datotekah z izpiti je **Rešitev** takoj pod nalogo, zato jo pokrij. [Aplikacija za vajo](../README.md#practice-app) jo pokrije namesto tebe.

---

## Korak 0: Ogrevanje

To je snov iz srednje šole ter Matematike I in II v devetih kratkih lekcijah. Je najpomembnejši del te strani, ker se vsaka kasnejša naloga konča z nečim od tega.

Vrstni red sledi [urniku](PLAN.md#timetable): najprej 0.1–0.4, nato pred krivuljami še 0.5–0.7. Lekciji 0.8 in 0.9 lahko počakata do koraka 4, vendar si tabelo v 0.9 oglej že pred korakom 2.

**Česa tu ni:** kompleksnih števil, parcialnih ulomkov in vrst. Te najdeš v [lekcijah 3](LESSONS-3.md), ker jih rabi samo kompleksna analiza.

### 0.1 Ulomki in koreni

**V enem stavku:** ulomek je neizračunano deljenje, koren je število, ki ga moraš kvadrirati, in ker računala ni, oboje pustiš v tej obliki in samo poenostaviš.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **ulomek** | fraction | $`\frac{a}{b}`$ pomeni a deljeno z b |
| **števec**, **imenovalec** | numerator, denominator | zgornje število, spodnje število |
| **skupni imenovalec** | common denominator | isto število spodaj v obeh ulomkih |
| **potenca** | power | $`a^3=a\cdot a\cdot a`$ |
| **koren** | square root | $`\sqrt{9}=3`$, ker je $`3^2=9`$ |
| **absolutna vrednost** | absolute value | velikost brez predznaka, $`\vert -3\vert=3`$ |

**Ideja.** Števec in imenovalec smeš pomnožiti z istim številom. Če torto razrežeš na 12 kosov in jih vzameš 8, je to enako, kot če jo razrežeš na 3 kose in vzameš 2: $`\frac23=\frac{8}{12}`$. Vse drugo izhaja iz tega.

| Naloga | Pravilo | Primer |
|---|---|---|
| seštevanje, odštevanje | najprej skupni imenovalec, nato seštej števca | $`\frac12+\frac13=\frac36+\frac26=\frac56`$ |
| množenje | števec krat števec, imenovalec krat imenovalec | $`\frac23\cdot\frac45=\frac{8}{15}`$ |
| deljenje (znak : pomeni »deljeno z«) | drugi ulomek obrni in množi | $`\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56`$ |
| množenje potenc | eksponenta seštej | $`x^2\cdot x^3=x^5`$ |
| potenca nič | vedno 1 (če x ni 0) | $`x^0=1`$ |
| negativna potenca | ena deljeno s potenco | $`x^{-2}=\frac{1}{x^2}`$ |
| koren kot potenca | eksponent je ena polovica | $`\sqrt x=x^{1/2}`$ |
| koren produkta | razdeli ga na dva korena | $`\sqrt{12}=\sqrt4\cdot\sqrt3=2\sqrt3`$ |
| koren v imenovalcu | števec in imenovalec pomnoži z njim | $`\frac{1}{\sqrt2}=\frac{\sqrt2}{2}`$ |
| koren kvadrata | absolutna vrednost | $`\sqrt{x^2}=\vert x\vert`$ |

Pri tem predmetu je najpomembnejša zadnja vrstica. Za x = −3 je koren $`\sqrt{(-3)^2}=\sqrt9=3`$ in ne −3. S črkami: $`\vert x\vert=x`$, če je x pozitiven ali 0, in $`\vert x\vert=-x`$, če je x negativen, ker je −(−3) = 3.

**Reši z mano, lahek primer.** Izračunaj $`\left(\frac23-\frac14\right):\frac56`$.

1. Skupni imenovalec za 3 in 4 je 12: $`\frac23=\frac{8}{12}`$ in $`\frac14=\frac{3}{12}`$.
2. Odštej števca: $`\frac{8}{12}-\frac{3}{12}=\frac{5}{12}`$.
3. Deli s $`\frac56`$, torej množi s $`\frac65`$: $`\frac{5}{12}\cdot\frac65=\frac{30}{60}=\frac12`$.

**Reši z mano, izpitna raven.** Ta dvojni ulomek je iz rešitve naloge `K1 2017 no. 3`:

```math
\frac{\;\frac{\pi}{2x^2}\;}{\frac{\pi}{2x}}
```

1. Dolga črta pomeni »deljeno z«. Spodnji ulomek obrni in množi: $`\frac{\pi}{2x^2}\cdot\frac{2x}{\pi}`$.
2. π in 2 sta faktorja zgoraj in spodaj, zato se pokrajšata: $`\frac{x}{x^2}`$.
3. Pokrajša se še en x: $`\frac1x`$.

Takšno krajšanje pogosto rabiš v koraku 3.

**Zdaj ti**

1. $`\frac34+\frac56`$
2. $`\sqrt{50}-\sqrt8`$
3. $`\frac{\pi}{4y^2}:\frac{\pi}{4y}`$, nato še $`\sqrt{(x-3)^2}`$ za x = 1

<details>
<summary><b>Rešitve</b></summary>

1. Skupni imenovalec je 12: $`\frac{9}{12}+\frac{10}{12}=\frac{19}{12}`$
2. $`5\sqrt2-2\sqrt2=3\sqrt2`$, ker je 50 = 25 · 2 in 8 = 4 · 2
3. $`\frac{\pi}{4y^2}\cdot\frac{4y}{\pi}=\frac1y`$. Koren je $`\sqrt{(-2)^2}=2`$, torej |x − 3| in ne x − 3.

</details>

**Se zatakne?**

- $`\frac{a+b}{a}`$ ni b. Krajšaš lahko samo faktor **celega** števca: $`\frac{a+b}{a}=1+\frac ba`$.
- $`\sqrt{a^2+b^2}`$ ni a + b. Preizkusi s 3 in 4: koren iz 25 je 5 in ne 7.
- $`(a+b)^2=a^2+2ab+b^2`$. Srednji člen se hitro pozabi.
- Minus pred oklepajem spremeni vse predznake v njem: $`-(a-b)=-a+b`$.

**Lekcijo znaš, ko:** pravilno rešiš vse tri naloge brez pogleda v tabelo.

**Naprej:** lekcija 0.2.

### 0.2 Odvodi

**V enem stavku:** odvod pove, kako hitro se nekaj spreminja, tako kot merilnik hitrosti v avtu pove, kako hitro se spreminja tvoja lega.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **funkcija** | function | stroj: noter daš x, ven dobiš f(x) |
| **odvod** | derivative | hitrost spreminjanja, zapis f′(x) ali $`\dot x`$ (x s piko), kadar je spremenljivka čas t |
| **naklon** | slope | kako strm je graf |
| **verižno pravilo** | chain rule | pravilo za funkcijo v funkciji |
| **naravni logaritem** | natural logarithm | ln x, eksponent, na katerega potenciraš e, da dobiš x |

**Ideja.** Graf povečuj, dokler ni videti raven. Odvod je naklon tega ravnega koščka: za koliko se f dvigne, ko se x poveča za 1.

O dveh posebnih funkcijah:

- **e** je število, približno 2.718. Funkcija $`e^x`$ je sama svoj odvod.
- **ln x** je njena obratna funkcija: $`\ln(e^x)=x`$ in $`e^{\ln x}=x`$. Zato je ln 1 = 0 in ln e = 1. Velja tudi $`\ln(ab)=\ln a+\ln b`$ in $`\ln(a^n)=n\ln a`$.
- **Na tvojih izpitih `log x` pomeni ln x.** To ni logaritem z osnovo 10.

To tabelo se nauči na pamet (a in n sta stalni števili, a > 0). Kaj so sin, cos in arctan, razloži lekcija 0.5. Tukaj rabiš samo njihove odvode.

| Funkcija | Odvod | | Funkcija | Odvod |
|---|---|---|---|---|
| število | 0 | | $`e^x`$ | $`e^x`$ |
| $`x^n`$ | $`n\,x^{n-1}`$ | | $`\ln x`$ | $`\frac1x`$ |
| $`\sqrt x`$ | $`\frac{1}{2\sqrt x}`$ | | $`a^x`$ | $`a^x\ln a`$ |
| $`\frac1x`$ | $`-\frac{1}{x^2}`$ | | $`\sin x`$ | $`\cos x`$ |
| $`\arctan x`$ | $`\frac{1}{1+x^2}`$ | | $`\cos x`$ | $`-\sin x`$ |

S štirimi pravili sestaviš vse drugo (f in g sta funkciji, c je število):

| Pravilo | Formula | Z besedami |
|---|---|---|
| vsota, faktor | $`(f+g)'=f'+g'`$, $`(c f)'=c f'`$ | člen za členom, število spredaj ostane |
| produkt | $`(f g)'=f'g+f g'`$ | prva′ · druga + prva · druga′ |
| kvocient | $`\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}`$ | števec se začne z odvodom zgornje funkcije |
| verižno pravilo | $`f(g(x))'=f'(g(x))\cdot g'(x)`$ | odvod zunanje funkcije, notranja ostane ista, **krat** odvod notranje |

**Reši z mano, lahki primeri.** Po en za vsako pravilo. Kvocient pride na vrsto v izpitnem primeru.

- **Potenca in vsota:** $`3x^2+5x-7`$. Členi dajo 3 · 2x, 5 in 0. Rezultat: 6x + 5.
- **Verižno pravilo:** sin(3x). Zunanja funkcija je sin, zato dobiš cos, notranja pa ostane: cos(3x). Odvod notranje funkcije 3x je 3. Rezultat: 3cos(3x).
- **Produkt:** $`x^2e^x`$. Prva′ je 2x, druga′ je $`e^x`$. Rezultat: $`2x\,e^x+x^2e^x`$.

**Reši z mano, izpitna raven.** V nalogi `2018_3 no. 1` rabiš odvode treh funkcij pri t = 0: $`2^t\sin t`$, $`e^t`$ in $`\frac{t}{t+1}`$.

1. $`2^t\sin t`$ je produkt. Odvod $`2^t`$ je $`2^t\ln2`$ (tabela, a = 2), odvod sin t je cos t. Dobiš $`2^t\ln2\cdot\sin t+2^t\cos t`$.
   Pri t = 0 velja: $`2^0=1`$, sin 0 = 0, cos 0 = 1. Vrednost je 1 · ln 2 · 0 + 1 · 1 = **1**.
2. $`e^t`$ ostane $`e^t`$. Pri t = 0 je to $`e^0`$ = **1**.
3. $`\frac{t}{t+1}`$ je kvocient. Odvod števca je 1, odvod imenovalca je 1, zato dobiš $`\frac{1\cdot(t+1)-t\cdot1}{(t+1)^2}=\frac{1}{(t+1)^2}`$. Pri t = 0 je to **1**.

**Zdaj ti**

1. $`4x^3-\frac2x`$
2. $`e^{x^2}`$
3. ln(cos t) (to rabiš v [Sklopu 01](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 01 - Krivulje - 2026.pdf>), str. 3)

<details>
<summary><b>Rešitve</b></summary>

1. $`12x^2+\frac{2}{x^2}`$, ker je $`-2\cdot\left(-\frac{1}{x^2}\right)`$ pozitivno
2. $`e^{x^2}\cdot2x`$. Zunanja funkcija e ostane, notranja x² da 2x.
3. $`\frac{1}{\cos t}\cdot(-\sin t)=-\frac{\sin t}{\cos t}`$

</details>

**Se zatakne?**

- Manjka odvod notranje funkcije. Ob vsakem oklepaju se vprašaj: »Kaj je v njem in kakšen je odvod tega?«
- Minus spada k odvodu kosinusa: (cos x)′ = −sin x, medtem ko je (sin x)′ = +cos x.
- (fg)′ ni f′g′.
- ln 2 in $`e^2`$ sta števili. Če stojita sami, je njun odvod 0.

**Lekcijo znaš, ko:** tabelo napišeš na prazen list in v eni minuti odvajaš $`x^2\sin x`$. (Rezultat: 2x sin x + x² cos x.)

**Naprej:** lekcija 0.3.

### 0.3 Parcialni odvodi

**V enem stavku:** če ima funkcija več črk, odvajaš po eni, vse druge pa obravnavaš, kot da so števila.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **spremenljivka** | variable | črka, ki se lahko spreminja |
| **konstanta** | constant | nekaj, kar ostane enako |
| **parcialni odvod** | partial derivative | hitrost spreminjanja, ko se premika samo ena črka |
| **gradient** | gradient | vsi trije parcialni odvodi skupaj kot vektor |

**Ideja.** Stojiš na hribu. Višina f(x, y) je odvisna od tega, kako daleč na vzhodu (x) in kako daleč na severu (y) si. $`f_x`$ je naklon, ko hodiš proti vzhodu in se y ne spreminja. $`f_y`$ je naklon, ko hodiš proti severu in se x ne spreminja.

Isto stvar lahko zapišeš na dva načina: $`f_x=\frac{\partial f}{\partial x}`$. Okrogli ∂ pove samo, da druge črke mirujejo.

Gradient je $`\nabla f=(f_x,f_y,f_z)`$. Znak ∇ se prebere »nabla«. Rabiš ga v koraku 2.

**Reši z mano, lahek primer.** f(x, y) = x²y³.

1. $`f_x`$: y³ je zdaj navadno število, na primer 5. Odvod 5x² je 5 · 2x. Zato je $`f_x=2xy^3`$.
2. $`f_y`$: zdaj je število x². Odvod y³ je 3y². Zato je $`f_y=3x^2y^2`$.

Še primer s tremi črkami: f = xy² + cos(xz).

- $`f_x=y^2-\sin(xz)\cdot z`$. Odvod notranje funkcije xz po x je z.
- $`f_y=2xy`$. V cos(xz) ni y, zato ta člen da 0.
- $`f_z=-\sin(xz)\cdot x`$. V členu xy² ni z, zato da 0.

**Reši z mano, izpitna raven.** V nalogi `K1 2023 no. 1` je ploskev $`\vec r(u,v)=\left(uv,\frac uv,\frac{1}{u^2}\right)`$. Puščica pove samo, da tri števila spadajo skupaj, u in v pa sta črki, ki se lahko spreminjata. Vsako od treh koordinat moraš odvajati po u (zapis $`\vec r_u`$) in nato po v (zapis $`\vec r_v`$).

Po u (v je število):

- $`uv\to v`$
- $`\frac uv=\frac1v\cdot u\to\frac1v`$
- $`\frac{1}{u^2}=u^{-2}\to-2u^{-3}=-\frac{2}{u^3}`$

Po v (u je število):

- $`uv\to u`$
- $`\frac uv=u\cdot v^{-1}\to-u\,v^{-2}=-\frac{u}{v^2}`$
- v $`\frac{1}{u^2}`$ ni črke v, zato dobiš 0

Rezultat: $`\vec r_u=\left(v,\frac1v,-\frac{2}{u^3}\right)`$ in $`\vec r_v=\left(u,-\frac{u}{v^2},0\right)`$.

**Zdaj ti**

1. Oba parcialna odvoda funkcije 3x²y − y³
2. Odvod $`\frac{\ln(1+xy)}{x}`$ po y (iz naloge `2025_1 no. 1`)
3. Vsi trije parcialni odvodi funkcije $`e^{xy}+z^2x`$

<details>
<summary><b>Rešitve</b></summary>

1. Po x: 6xy. Po y: 3x² − 3y².
2. $`\frac1x`$ je število spredaj. Odvod notranje funkcije 1 + xy po y je x. Zato dobiš $`\frac1x\cdot\frac{1}{1+xy}\cdot x=\frac{1}{1+xy}`$. Črka x se pokrajša.
3. Po x: $`y\,e^{xy}+z^2`$. Po y: $`x\,e^{xy}`$. Po z: 2xz.

</details>

**Se zatakne?**

- Člen brez tvoje črke da 0. **Faktor** brez tvoje črke ostane.
- Nad vrstico napiši, po kateri črki odvajaš, in jo obkroži.
- Po verižnem pravilu množiš z odvodom notranje funkcije **po isti črki**.

**Lekcijo znaš, ko:** pravilno rešiš vprašanji 1 in 7 iz ogrevanja v [načrtu](PLAN.md#step-0-warm-up).

**Naprej:** lekcija 0.4.

### 0.4 Integrali

**V enem stavku:** integral sešteje neskončno veliko drobnih koščkov, izračunaš pa ga tako, da greš po tabeli odvodov nazaj.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **nedoločeni integral** | indefinite integral | funkcija, katere odvod je dana funkcija |
| **določeni integral** | definite integral | število, celotna vsota od a do b |
| **meje** | limits | števili a (spodnja meja) in b (zgornja meja) |
| **substitucija**, **uvedba nove spremenljivke** | substitution | nova črka namesto nerodnega dela |
| **per partes** | by parts | način za integriranje nekaterih produktov |

**Ideja.** $`\int_a^b f(x)\,dx`$ je ploščina pod grafom funkcije f med a in b. Razreži jo na tanke pasove. En pas ima višino f(x) in širino dx, torej ploščino f(x) dx. Raztegnjena črka S pomeni »vsota«. Kjer je graf pod osjo x, se pasovi štejejo z minusom.

```text
 f(x)
  |        ___
  |     __/|||\__
  |  __/|||||||||\        vsak pas: višina f(x), širina dx
  | /|||||||||||||
  +--+------------+--- x
     a            b
```

Za izračun poišči F, za katero velja F′ = f. Potem je

```math
\int_a^b f(x)\,dx=F(x)\Big|_a^b=F(b)-F(a)
```

Navpična črta s številoma pomeni: vstavi zgornjo mejo, nato odštej to, kar dobiš s spodnjo.

Tabela (a je stalno število, ki ni 0):

| f(x) | F(x) | | f(x) | F(x) |
|---|---|---|---|---|
| $`x^n`$, n ≠ −1 | $`\frac{x^{n+1}}{n+1}`$ | | $`\sin(ax)`$ | $`-\frac{\cos(ax)}{a}`$ |
| $`\frac1x`$ | $`\ln\vert x\vert`$ | | $`\cos(ax)`$ | $`\frac{\sin(ax)}{a}`$ |
| $`e^{ax}`$ | $`\frac{e^{ax}}{a}`$ | | $`\frac{1}{1+x^2}`$ | $`\arctan x`$ |

Vedno preveri tako, da svoj F odvajaš. To traja deset sekund in reši točke.

**Reši z mano, lahek primer.** $`\int_0^2(3x^2+1)\,dx`$.

1. Po tabeli nazaj: 3x² je odvod x³, 1 je odvod x. Zato je F(x) = x³ + x.
2. F(2) = 8 + 2 = 10 in F(0) = 0.
3. Rezultat je 10 − 0 = **10**.

**Substitucija.** Uporabi jo, kadar je en del odvod drugega dela. Razlikujeta se lahko za številski faktor. Primer: $`\int_0^2\frac{r}{1+r^2}\,dr`$.

1. Notranji del poimenuj: $`u=1+r^2`$.
2. Odvajaj: odvod $`1+r^2`$ je 2r, kar zapišeš kot $`du=2r\,dr`$ (du = odvod · dr). Zato je $`r\,dr=\frac{du}{2}`$.
3. Zamenjaj meji: r = 0 da u = 1, r = 2 da u = 5.
4. Zapiši na novo, tako da ne ostane noben r: $`\int_1^5\frac1u\cdot\frac{du}{2}=\frac12\ln u\,\Big|_1^5=\frac12\ln5-\frac12\ln1=\frac12\ln5`$.

Takšni integrali se stalno pojavljajo v polarnih koordinatah (lekcija 0.8).

**Per partes.** Uporabi ga pri produktu, na primer x · eˣ ali x · sin x:

```math
\int u\,dv=u\,v-\int v\,du
```

Za u vzemi faktor, ki je po odvajanju preprostejši (običajno x), in ga odvajaj, da dobiš du. Vse drugo je dv. To **integriraj**, da dobiš v.

**Reši z mano, izpitna raven.** Zadnji del dvojnega integrala iz [Sklopa 04](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 04 - Dvojni integral - 2026.pdf>), str. 6: $`\int_0^1 y\,e^{-y}\,dy`$.

1. u = y, zato je du = dy. Ostane $`dv=e^{-y}dy`$, zato je $`v=-e^{-y}`$ (tabela z a = −1).
2. Vstavi v formulo: $`-y\,e^{-y}\Big|_0^1-\int_0^1(-e^{-y})\,dy=-y\,e^{-y}\Big|_0^1+\int_0^1e^{-y}\,dy`$.
3. Prvi del: pri 1 je $`-e^{-1}`$, pri 0 je 0. Skupaj $`-\frac1e`$.
4. Drugi del: $`-e^{-y}\Big|_0^1=-\frac1e-(-1)=1-\frac1e`$, ker je $`e^0=1`$.
5. Vsota: $`-\frac1e+1-\frac1e=1-\frac2e`$.

**Zdaj ti**

1. $`\int_1^3\left(2x-\frac{1}{x^2}\right)dx`$
2. $`\int_0^{\pi/2}\sin^2t\,\cos t\,dt`$ (sin(π/2) = 1, sin 0 = 0)
3. $`\int_0^1x\,e^{2x}\,dx`$

<details>
<summary><b>Rešitve</b></summary>

1. $`F=x^2+\frac1x`$, zato je rezultat $`\left(9+\frac13\right)-(1+1)=\frac{22}{3}`$
2. u = sin t, du = cos t dt, meji sta 0 in 1: $`\int_0^1u^2\,du=\frac13`$
3. u = x in $`v=\frac{e^{2x}}{2}`$: $`\frac{e^2}{2}-\int_0^1\frac{e^{2x}}{2}dx=\frac{e^2}{2}-\frac{e^2-1}{4}=\frac{e^2+1}{4}`$

</details>

**Se zatakne?**

- F(0) ni vedno 0: $`e^0=1`$ in cos 0 = 1. Vedno vstavi tudi spodnjo mejo.
- Pri substituciji moraš zamenjati tudi meji.
- Integral produkta ni produkt integralov.
- Ko odštevaš F(a), ga daj v oklepaj, ker ima lahko svoj minus.

**Lekcijo znaš, ko:** pravilno rešiš vprašanje 2 iz ogrevanja in z odvajanjem pokažeš, zakaj je tvoj F pravi.

**Naprej:** lekcija 0.5. V priročniku poišči tabelo integralov in jo označi z zaznamkom.

### 0.5 Sinus in kosinus

**V enem stavku:** cos in sin sta koordinati x in y točke, ki hodi po krožnici s polmerom 1, rabiš pa ju pri vsaki krožnici v tem predmetu.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **kot** | angle | zapis φ (»fi«), tukaj vedno v radianih |
| **radian** | radian | dolžina poti po krožnici s polmerom 1, pol kroga je π |
| **kotne funkcije** | trigonometric functions | sin, cos in $`\tan\varphi=\frac{\sin\varphi}{\cos\varphi}`$ (na listih piše **tg**) |
| **arkus tangens** | arctangent | obratna funkcija tangensa: arctan 1 = π/4, ker je tan(π/4) = 1 (na listih piše **arctg**) |

**Ideja.** Začni v točki (1, 0) in hodi po krožnici s polmerom 1 v nasprotni smeri urinega kazalca. Pri kotu φ si v točki **(cos φ, sin φ)**. Negativen kot pomeni, da hodiš v smeri urinega kazalca. Cel krog je 2π (360°), zato je π = 180° in $`\frac\pi4`$ = 45°.

```text
            (0,1)  φ = π/2
              |
   cos -      |      cos +
   sin +      |      sin +
(-1,0) -------+------- (1,0)  φ = 0
φ = π         |
   cos -      |      cos +
   sin -      |      sin -
              |
            (0,-1) φ = 3π/2
```

Vrednosti, ki jih moraš znati na pamet:

| φ | 0 | π/6 | π/4 | π/3 | π/2 | π | 3π/2 |
|---|---|---|---|---|---|---|---|
| sin φ | 0 | 1/2 | √2/2 | √3/2 | 1 | 0 | −1 |
| cos φ | 1 | √3/2 | √2/2 | 1/2 | 0 | −1 | 0 |

Za druge kote nariši krožnico, v prvem kvadrantu poišči točko, ki je enako oddaljena od osi x, in predznak odčitaj s slike.

Formule za list A4:

```math
\sin^2\varphi+\cos^2\varphi=1,\qquad \sin2\varphi=2\sin\varphi\cos\varphi
```

```math
\sin^2\varphi=\frac{1-\cos2\varphi}{2},\qquad \cos^2\varphi=\frac{1+\cos2\varphi}{2}
```

Zadnji dve kvadrat spremenita v nekaj, kar je v tabeli integralov. Tako integriraš sin² in cos².

**Reši z mano, lahka primera.**

- sin(5π/6): do polovice kroga manjka še $`\frac\pi6`$, točka je levo in nad osjo x. Višina je enaka kot pri $`\frac\pi6`$, predznak je plus: **1/2**.
- $`\int_0^{\pi}\cos^2\varphi\,d\varphi=\int_0^\pi\frac{1+\cos2\varphi}{2}\,d\varphi=\left(\frac\varphi2+\frac{\sin2\varphi}{4}\right)\Big|_0^\pi`$. Pri π: $`\frac\pi2+0`$, ker je sin 2π = 0. Pri 0: 0. Rezultat je $`\frac\pi2`$.

Bližnjica za preverjanje: na intervalih od 0 do π/2, od 0 do π in od 0 do 2π je povprečje sin² in tudi cos² ena polovica. Integral je zato polovica dolžine intervala.

**Reši z mano, izpitna raven.** Konec naloge `K1 2021 no. 5`: $`8\int_0^\pi\sin^2\varphi\,d\varphi-4\int_0^\pi\sin^4\varphi\,d\varphi`$.

1. Prvi integral je polovica od π, zato dobiš $`8\cdot\frac\pi2=4\pi`$.
2. $`\sin^4\varphi=(\sin^2\varphi)^2=\left(\frac{1-\cos2\varphi}{2}\right)^2=\frac{1-2\cos2\varphi+\cos^22\varphi}{4}`$.
3. Za novi kvadrat še enkrat uporabi formulo: $`\cos^22\varphi=\frac{1+\cos4\varphi}{2}`$.
4. Vse tri člene integriraj od 0 do π. Člen 1 da π. Člen −2cos 2φ da $`-\sin2\varphi\Big|_0^\pi=0`$. Člen cos² 2φ da $`\frac\pi2`$, ker je tudi integral cos 4φ enak 0.
5. Zato je $`\int_0^\pi\sin^4\varphi\,d\varphi=\frac14\left(\pi+\frac\pi2\right)=\frac{3\pi}{8}`$.
6. Skupaj: $`4\pi-4\cdot\frac{3\pi}{8}=4\pi-\frac{3\pi}{2}=\frac{5\pi}{2}`$.

**Zdaj ti**

1. cos(2π/3), sin(−π/4), cos π
2. $`\int_0^{\pi/2}\sin^2\varphi\,d\varphi`$
3. $`\int_0^{\pi/2}\cos^3\varphi\,d\varphi`$. Namig: zapiši cos³φ = (1 − sin²φ) cos φ in vzemi t = sin φ.

<details>
<summary><b>Rešitve</b></summary>

1. −1/2, −√2/2, −1
2. $`\left(\frac\varphi2-\frac{\sin2\varphi}{4}\right)\Big|_0^{\pi/2}=\frac\pi4`$
3. dt = cos φ dφ, meji sta 0 in 1: $`\int_0^1(1-t^2)\,dt=1-\frac13=\frac23`$

</details>

**Se zatakne?**

- sin²φ pomeni (sin φ)². To ni sin(φ²).
- **Soda potenca:** formuli za polovični kot (zadnji dve zgoraj). **Liha potenca:** en faktor daj posebej in uvedi novo spremenljivko.
- $`\sqrt{\cos^2t}=\vert\cos t\vert`$. Preveri predznak na svojem intervalu, šele nato izpusti absolutno vrednost.
- Odvodi in integrali funkcij sin in cos veljajo samo v radianih. V integral nikoli ne piši 45.

**Lekcijo znaš, ko:** tabelo vrednosti izpolniš na pamet ter pravilno rešiš vprašanji 3 in 8 iz ogrevanja.

**Naprej:** lekcija 0.6.

### 0.6 Vektorji

**V enem stavku:** vektor je puščica, z dvema produktoma pa preveriš, ali sta puščici pravokotni, in poiščeš puščico, ki je pravokotna na dve drugi.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **vektor** | vector | puščica v prostoru, tri števila $`\vec a=(a_1,a_2,a_3)`$ |
| **dolžina** | length | zapis $`\vert\vec a\vert`$ |
| **skalarni produkt** | dot product | rezultat je število |
| **vektorski produkt** | cross product | rezultat je vektor |
| **pravokoten**, **vzporeden** | perpendicular, parallel | pod kotom 90°, v isti smeri (tudi v ravno nasprotni) |
| **ravnina**, **premica** | plane, line | neskončna ravna plošča, neskončna ravna črta |
| **normala** | normal | puščica, ki stoji na ravnini pod kotom 90° |

**Ideja.**

- **Puščica od A do B:** konec minus začetek, $`\vec{AB}=B-A`$.
- **Dolžina:** Pitagorov izrek v prostoru, $`\vert\vec a\vert=\sqrt{a_1^2+a_2^2+a_3^2}`$.
- **Skalarni produkt:** $`\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3`$. Enak je **0 natanko takrat, ko sta puščici pravokotni** (velja za neničelni puščici). Kot α med njima: $`\cos\alpha=\frac{\vec a\cdot\vec b}{\vert\vec a\vert\,\vert\vec b\vert}`$.
- **Vzporednost:** en vektor je število krat drugi, $`\vec a=k\,\vec b`$. Število k je lahko negativno.
- **Vektorski produkt:** $`\vec a\times\vec b`$ je pravokoten na oba vektorja. Njegova dolžina je ploščina paralelograma med njima.

**Stalni postopek za vektorski produkt.** Vsak vektor napiši dvakrat zapored. Prečrtaj prvi in zadnji stolpec. Nato od leve proti desni naredi tri majhne križe: produkt navzdol desno **minus** produkt navzdol levo.

```text
 a1 | a2  a3  a1  a2 | a3
 b1 | b2  b3  b1  b2 | b3
        X   X   X
        1.  2.  3. koordinata

 1. = a2*b3 - a3*b2
 2. = a3*b1 - a1*b3
 3. = a1*b2 - a2*b1
```

S tem zapisom ti nikoli ni treba misliti na minus v sredini. Na koncu **preveri**: skalarni produkt rezultata z $`\vec a`$ in z $`\vec b`$ mora biti 0.

- **Ravnina:** če je $`\vec n=(a,b,c)`$ normala, je enačba ravnine ax + by + cz = d. Število d dobiš tako, da vstaviš eno točko ravnine.
- **Premica:** točka + število · smer, $`\vec r=\vec r_0+t\,\vec e`$. Pri tem je $`\vec r_0`$ točka na premici, $`\vec e`$ njena smer, t pa poljubno število.

**Reši z mano, lahek primer.** $`\vec a=(1,2,2)`$, $`\vec b=(2,0,1)`$.

1. Dolžina vektorja a: $`\sqrt{1+4+4}=\sqrt9=3`$.
2. Skalarni produkt: 1 · 2 + 2 · 0 + 2 · 1 = 4. Ni 0, zato vektorja nista pravokotna.
3. Vektorski produkt. Vrstici brez zunanjih stolpcev sta 2 2 1 2 in 0 1 2 0.
   - koordinata 1: 2 · 1 − 2 · 0 = 2
   - koordinata 2: 2 · 2 − 1 · 1 = 3
   - koordinata 3: 1 · 0 − 2 · 2 = −4
4. Rezultat je (2, 3, −4). Preveri z a: 2 + 6 − 8 = 0. Preveri z b: 4 + 0 − 4 = 0. Drži.

**Reši z mano, izpitna raven.** Iz [Sklopa 02](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 02 - Ploskve - 2026.pdf>), str. 6: ravnina skozi T(5, 3, −8), ki vsebuje smeri (4, 1, −4) in (−2, −1, 8).

1. Normala mora biti pravokotna na obe smeri, zato izračunaj vektorski produkt. Srednji stolpci so 1 −4 4 1 in −1 8 −2 −1.
   - koordinata 1: 1 · 8 − (−4) · (−1) = 8 − 4 = 4
   - koordinata 2: (−4) · (−2) − 4 · 8 = 8 − 32 = −24
   - koordinata 3: 4 · (−1) − 1 · (−2) = −4 + 2 = −2
2. (4, −24, −2) = 2 · (2, −12, −1). Pomembna je samo smer, zato vzemi $`\vec n=(2,-12,-1)`$.
3. Ravnina: 2x − 12y − z = d.
4. Vstavi T: 2 · 5 − 12 · 3 − (−8) = 10 − 36 + 8 = −18.
5. Enačba ravnine je **2x − 12y − z = −18**.

**Zdaj ti**

1. Dolžina vektorja (2, −3, 6)
2. Ali sta (1, 2, −1) in (3, −1, 1) pravokotna?
3. (1, 1, 0) × (0, 2, 1) in ravnina s to normalo skozi T(1, 0, 2)

<details>
<summary><b>Rešitve</b></summary>

1. $`\sqrt{4+9+36}=\sqrt{49}=7`$
2. Da: 3 − 2 − 1 = 0
3. (1 · 1 − 0 · 2, 0 · 0 − 1 · 1, 1 · 2 − 1 · 0) = (1, −1, 2). Ravnina: x − y + 2z = d, s točko T dobiš d = 1 − 0 + 4 = 5.

</details>

**Se zatakne?**

- Skalarni produkt je eno število, vektorski produkt so tri števila.
- Vrstni red je pomemben: $`\vec b\times\vec a=-\vec a\times\vec b`$. Pri ravnini to ne spremeni ničesar, pri pretoku v koraku 9 pa.
- Negativna števila daj pred množenjem v oklepaje.
- Normalo smeš deliti s skupnim faktorjem. Točke ne smeš.

**Lekcijo znaš, ko:** pravilno rešiš vprašanji 5 in 6 iz ogrevanja, skupaj s preverjanjem.

**Naprej:** lekcija 0.7.

### 0.7 Krožnice in dopolnitev do popolnega kvadrata

**V enem stavku:** izpit krožnice skriva v enačbah, kot je x² + y² = 6x, ta lekcija pa pokaže, kako iz njih prebereš središče in polmer.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **krožnica** | circle (the line) | vse točke, ki so od središča oddaljene za R |
| **krog** | disc (filled) | krožnica in vse znotraj nje |
| **središče**, **polmer** | centre, radius | S(p, q), R |
| **dopolnitev do popolnega kvadrata** | completing the square | x² − 6x spremeniš v (x − 3)² − 9 |

**Ideja.** Razdalja od (x, y) do središča (p, q) je R. Po Pitagorovem izreku velja:

```math
(x-p)^2+(y-q)^2=R^2
```

Z znakom »=« je to krožnica, z »≤« krog, z »≥« pa vse zunaj.

**Dopolnitev do popolnega kvadrata:** vzemi **polovico** števila pri x, jo kvadriraj in kvadrat odštej.

```math
x^2-6x=(x-3)^2-9
```

Preveri: (x − 3)² = x² − 6x + 9. Število 9 je odveč, zato ga odšteješ.

**Točka, ki hodi po krožnici** (parametrizacija krožnice):

```math
x=p+R\cos t,\qquad y=q+R\sin t,\qquad 0\le t\le2\pi
```

To je krožnica s polmerom 1 iz lekcije 0.5, R-krat povečana in premaknjena v središče.

**Reši z mano, lahek primer.** x² + y² = 6x.

1. Vse z x daj na eno stran: x² − 6x + y² = 0.
2. Dopolni do popolnega kvadrata: (x − 3)² − 9 + y² = 0.
3. Število prestavi na drugo stran: (x − 3)² + y² = 9.
4. Središče je (3, 0), polmer je √9 = 3. Krožnica gre skozi izhodišče (0, 0).

**Reši z mano, izpitna raven.** Iz [Sklopa 04](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 04 - Dvojni integral - 2026.pdf>), str. 9: kaj je x² + y² ≤ x + y?

1. Uredi po črkah: x² − x + y² − y ≤ 0.
2. Polovica od 1 je ½, na kvadrat ¼: $`\left(x-\frac12\right)^2-\frac14+\left(y-\frac12\right)^2-\frac14\le0`$.
3. Števili prestavi na desno: $`\left(x-\frac12\right)^2+\left(y-\frac12\right)^2\le\frac12`$.
4. To je krog s središčem (½, ½) in polmerom $`\sqrt{\frac12}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}`$.

**Zdaj ti**

1. x² + y² − 2y ≤ 0 (iz naloge `K1 2021 no. 5`)
2. x² + y² + 4x − 6y + 4 = 0
3. x² + y² = 2y + 1, zapiši tudi parametrizacijo (Sklop 01, str. 1–2)

<details>
<summary><b>Rešitve</b></summary>

1. x² + (y − 1)² ≤ 1: krog, središče (0, 1), polmer 1
2. (x + 2)² − 4 + (y − 3)² − 9 + 4 = 0, torej (x + 2)² + (y − 3)² = 9: središče (−2, 3), polmer 3
3. x² + (y − 1)² = 2: središče (0, 1), polmer √2. x = √2 cos t, y = 1 + √2 sin t.

</details>

**Se zatakne?**

- Na desni je R² in ne R. Pri (x − 3)² + y² = 9 je polmer 3.
- Predznak se obrne: (x + 2)² pomeni, da je središče pri x = −2.
- Če je pred x² kakšno število, najprej deli z njim celo enačbo. Pred x² in y² mora biti isto število, sicer je to elipsa.

**Lekcijo znaš, ko:** v 20 sekundah poveš, kje je x² + y² = 8y. (Središče (0, 4), polmer 4.)

**Naprej:** korak 1, če slediš urniku. Sicer lekcija 0.8.

### 0.8 Polarne koordinate

**V enem stavku:** namesto »toliko desno in toliko gor« poveš »v to smer in tako daleč«, kot radar, in krogi so nenadoma preprosti.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **polarne koordinate** | polar coordinates | par (r, φ) |
| **izhodišče** | origin | točka (0, 0) |
| **Jacobijeva determinanta** | Jacobian | faktor, ki popravi velikost ploščic, tukaj je to r |

**Ideja.** r je razdalja od izhodišča (nikoli ni negativna). φ je kot od pozitivne osi x v nasprotni smeri urinega kazalca.

```text
  y |        * (x,y)
    |      / |
    |   r /  |
    |    /   | r sin φ
    |   / φ  |
    +--------+------ x
      r cos φ
```

```math
x=r\cos\varphi,\qquad y=r\sin\varphi,\qquad x^2+y^2=r^2
```

**Zakaj je dx dy enako r dr dφ.** Majhna ploščica med dvema polmeroma in dvema kotoma ima eno stranico dr. Druga stranica je košček krožnice s polmerom r, dolg r dφ. Ploščina je zato **r dr dφ**. Daleč od izhodišča so ploščice večje in za to poskrbi faktor r.

**Kako iz območja dobiš meje za r in φ:** x² + y² zamenjaj z r², x z r cos φ, y z r sin φ in deli z r. Meji za φ preberi s slike.

**Reši z mano, lahka primera.**

- **Točka (−1, 1).** $`r=\sqrt{1+1}=\sqrt2`$. Točka je levo zgoraj, natanko na sredini med osema: φ = 3π/4. Točko najprej nariši, ker bi samo arctan(y/x) dal −π/4, kar je narobe.
- **Krožnica x² + y² = 9.** r² = 9, zato je r = 3. Enačba je kratka, φ pa teče od 0 do 2π.

**Reši z mano, izpitna raven.** Območje iz naloge `2016_2 no. 2`: x² + y² ≤ x.

1. Zamenjaj: r² ≤ r cos φ.
2. Deli z r: **r ≤ cos φ**.
3. r ne more biti negativen, zato mora biti cos φ ≥ 0. To je desna stran: −π/2 ≤ φ ≤ π/2.
4. Preveri s sliko: $`\left(x-\frac12\right)^2+y^2\le\frac14`$. Krog je desno od osi y in se je dotika v izhodišču. Iz izhodišča ga zato vidiš v smereh od naravnost dol do naravnost gor. Ujema se.

Meje so $`-\frac\pi2\le\varphi\le\frac\pi2`$ in $`0\le r\le\cos\varphi`$.

**Zdaj ti**

1. Polarne koordinate točk (1, √3) in (−2, 0)
2. x² + y² = 6y v polarnih koordinatah, skupaj z mejama za φ
3. Meje za x² + y² ≤ 2, y ≥ x, y ≥ −x (Sklop 04, str. 3)

<details>
<summary><b>Rešitve</b></summary>

1. r = 2, φ = π/3. Druga točka: r = 2, φ = π.
2. r = 6 sin φ. Pogoj sin φ ≥ 0 velja za 0 ≤ φ ≤ π. Krog je nad osjo x.
3. Med premico y = x (φ = π/4) in levim delom premice y = −x (φ = 3π/4), nad obema: π/4 ≤ φ ≤ 3π/4, 0 ≤ r ≤ √2.

</details>

**Se zatakne?**

- Pozabljen faktor r v integralu je najpogostejša napaka v korakih 4, 5 in 8.
- Pri premaknjeni krožnici je zgornja meja za r odvisna od φ. To ni polmer.
- Pogoj, kot je y ≥ 0, zoži interval za φ in ne za r.

**Lekcijo znaš, ko:** pravilno rešiš vprašanje 4 iz ogrevanja, krožnico in meje.

**Naprej:** lekcija 0.9.

### 0.9 Sedem ploskev za skiciranje

**V enem stavku:** če znaš skicirati teh sedem oblik, meje mnogih izpitnih integralov prebereš kar s svoje skice.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **ploskev** | surface | kot tanka koža v prostoru, dana z eno enačbo |
| **sfera**, **krogla** | sphere, ball | samo površina, polno telo |
| **valj** (samo površina: **plašč valja**) | cylinder | cev |
| **paraboloid** | paraboloid | skleda |
| **stožec** | cone | kornet za sladoled |
| **projekcija** | projection | senca na ravnini xy, ko svetloba pada od zgoraj |

**Ideja.** Obliko najdeš s tremi vprašanji:

1. **Ali katera črka manjka?** Potem ploskev teče naravnost vzdolž te osi. x² + y² = 4 ne pove ničesar o z, zato se krožnica nadaljuje v neskončnost gor in dol: to je cev.
2. **Ali x in y nastopata samo kot x² + y²?** Potem je oblika okrogla okrog osi z. Namesto x² + y² napiši r², krivuljo nariši v ravninski sliki (r v desno, z navzgor) in jo zavrti okrog osi z.
3. **Ali so vse črke samo na prvo potenco?** Potem je to ravnina. Poišči tri točke na oseh.

| Enačba | Z r | Oblika | Kaj označiš na skici |
|---|---|---|---|
| x² + y² + z² = R² | r² + z² = R² | sfera | polmer R |
| x² + y² = R² | r = R | valj okrog osi z | polmer R, brez dna in pokrova |
| x² + y² = 2ax | r = 2a cos φ | valj, premaknjen za a po x | dotika se osi z, sega do x = 2a |
| z = x² + y² | z = r² | paraboloid, odprt navzgor | najnižja točka (0, 0, 0) |
| z = 4 − x² − y² | z = 4 − r² | paraboloid, odprt navzdol | vrh (0, 0, 4), tla z = 0 seka pri r = 2 |
| z = √(x² + y²) | z = r | stožec | vrh v izhodišču, stena pod kotom 45° |
| x + y + z = a | | ravnina | (a, 0, 0), (0, a, 0), (0, 0, a) |

```text
 z | z = r^2       z | z = 4 - r^2     z | z = r
   |      /        4 |--__               |     /
   |     /           |    \              |    /
   |   _/            |     \             |  /
   |__/              |      \            |/
   +------- r        +-------2-- r       +------- r
   skleda            hrib                stožec
```

**Reši z mano, lahek primer.** Skiciraj z = √(x² + y²).

1. x in y nastopata samo kot x² + y², zato zapiši z r: z = √(r²) = r (r nikoli ni negativen).
2. Na sliki (r, z) je to premica iz izhodišča pod kotom 45°.
3. Zavrti jo okrog osi z: dobiš stožec z vrhom v izhodišču, odprt navzgor. Presek na višini z = 3 je krožnica s polmerom 3.

**Reši z mano, izpitna raven.** `2018_3 no. 2`: ugotovi obliko ploskve $`\vec r(u,v)=\left(u\cos v,\;u\sin v,\;\sqrt{4-u^2}\right)`$.

Vsak par števil (u, v) da eno točko (x, y, z) na ploskvi.

1. Znebi se u in v. x² + y² = u²cos²v + u²sin²v = u², ker je cos² + sin² = 1.
2. To vstavi v z: $`z=\sqrt{4-x^2-y^2}`$.
3. Kvadriraj: z² = 4 − x² − y², zato je x² + y² + z² = 4. To je sfera s polmerom 2.
4. Koren nikoli ni negativen, zato je z ≥ 0. To je samo **zgornja polovica** sfere.

**Zdaj ti**

1. Kaj je x² + z² = 9?
2. Opiši telo √(x² + y²) ≤ z ≤ 4 (iz naloge `K2 2020 no. 1`)
3. Opiši telo x² + y² − 2y ≤ 0, x² + y² + z ≤ 4, z ≥ 0 (iz naloge `K1 2021 no. 5`)

<details>
<summary><b>Rešitve</b></summary>

1. Manjka y: valj s polmerom 3 okrog osi **y**.
2. »z ≥« pomeni nad ploskvijo. Telo je nad stožcem in pod ravnino z = 4: poln stožec z vrhom v izhodišču. Njegov ravni pokrov na višini 4 je krog s polmerom 4.
3. Znotraj cevi x² + (y − 1)² = 1, pod hribom z = 4 − x² − y², nad tlemi z = 0.

</details>

**Se zatakne?**

- z = x² + y² je skleda, z² = x² + y² je dvojni stožec. Poglej, ali je z na kvadrat.
- z ≥ f(x, y) pomeni nad ploskvijo, z ≤ f(x, y) pod njo.
- Lepe skice 3D ne rabiš. Dovolj sta slika (r, z) in projekcija na tla.

**Lekcijo znaš, ko:** pokriješ desno stran tabele in skiciraš vseh sedem.

**Naprej:** test iz ogrevanja, ki je takoj spodaj.

### Preveri znanje: vprašanja iz ogrevanja

Brez zapiskov reši [12 vprašanj iz ogrevanja v načrtu](PLAN.md#step-0-warm-up). Če ti katero ne gre, se vrni k tej lekciji:

| Vprašanje | Lekcija |
|---|---|
| 1, 7 | [0.3](#03-partial-derivatives) |
| 2 | [0.4](#04-integrals) |
| 3, 8 | [0.5](#05-sine-and-cosine) in zadnja vrstica tabele v [0.1](#01-fractions-and-roots) |
| 4 | [0.7](#07-circles-and-completing-the-square) in [0.8](#08-polar-coordinates) |
| 5, 6 | [0.6](#06-vectors) |
| **9, 10, 11, 12** | **Počakaj.** To so kompleksna števila, parcialni ulomki in vrste. Najprej se jih nauči v [lekcijah 3](LESSONS-3.md). |

Korak 1 lahko začneš, ko pravilno rešiš vprašanja 1, 2, 3, 5, 6, 7 in 8.

---

## Korak 1: Krivulje

[Korak 1 v načrtu](PLAN.md#step-1-curves)

**V enem stavku:** krivulja je pot premikajoče se točke, ti pa izračunaš, kako dolga je in v katero smer gre.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **krivulja** | curve | črta v prostoru, običajno ukrivljena |
| **parameter** | parameter | črka, ki premika točko, običajno t, predstavljaj si čas |
| **parametrizacija** | parametrisation | tri formule x(t), y(t), z(t) |
| **dolžina loka krivulje**, **ločna dolžina** | arc length | kako dolg je ta del krivulje |
| **naravna parametrizacija** | natural parametrisation | točka se premika s hitrostjo 1 |
| **tangentna premica** | tangent line | premica v smeri krivulje |
| **normalna ravnina** | normal plane | ravnina, ki krivuljo seka pod kotom 90° |
| **presek**, **presečišče** | intersection | točke, ki ležijo na obeh ploskvah |

**Ideja.** Muha nosi uro. Ob času t je v točki $`\vec r(t)=(x(t),y(t),z(t))`$.

- Odvajaj vsako koordinato in dobiš **vektor hitrosti** $`\dot{\vec r}(t)=(\dot x,\dot y,\dot z)`$. To je puščica v smeri poti.
- Dolžina te puščice je **velikost hitrosti** $`\vert\dot{\vec r}\vert=\sqrt{\dot x^2+\dot y^2+\dot z^2}`$.
- V zelo kratkem času dt muha preleti velikost hitrosti · dt. Ko vse to sešteješ, dobiš dolžino:

```math
\ell=\int_{t_A}^{t_B}\vert\dot{\vec r}(t)\vert\,dt
```

- Če je velikost hitrosti ves čas 1, je dolžina enaka času. To je naravna parametrizacija.
- Ob času t₀ muha zapusti pot in leti naravnost naprej: to je **tangentna premica**, $`\vec r(t_0)+s\,\dot{\vec r}(t_0)`$. Tu je s parameter na premici.
- Stena, ki stoji na pot pod kotom 90°, je **normalna ravnina**. Njena normala je $`\dot{\vec r}(t_0)`$.

| V nalogi piše | Narediš |
|---|---|
| dolžina loka od A do B | poišči $`t_A`$ in $`t_B`$, nato integriraj velikost hitrosti |
| daljica od A do B | $`\vec r(t)=A+t(B-A)`$, t = 0 je A in t = 1 je B |
| ali je naravna parametrizacija | izračunaj velikost hitrosti in preveri, ali je 1 |
| tangentna premica v točki T | poišči t₀, smer = vektor hitrosti v tej točki |
| normalna ravnina v točki T | poišči t₀, normala = vektor hitrosti v tej točki |
| zapišite presek v parametrični obliki | izenači oba z in poišči krožnico, glej drugi izpitni primer |

**Reši z mano, lahek primer.** $`\vec r(t)=(3\cos t,3\sin t,4t)`$ za 0 ≤ t ≤ π. To je pol zavoja polžastih stopnic.

1. Vektor hitrosti: $`\dot{\vec r}=(-3\sin t,3\cos t,4)`$.
2. Kvadriraj in seštej: 9sin²t + 9cos²t + 16 = 9 + 16 = 25, ker je sin² + cos² = 1.
3. Velikost hitrosti: √25 = 5.
4. Dolžina: $`\int_0^\pi5\,dt=5\pi`$.
5. Je parametrizacija naravna? Ne, ker je velikost hitrosti 5 in ne 1.
6. Tangentna premica pri t = 0: točka je (3, 0, 0), vektor hitrosti je (0, 3, 4). Premica je (3, 0, 0) + s(0, 3, 4).
7. Normalna ravnina pri t = 0: 0 · x + 3y + 4z = d. Vstavi (3, 0, 0): d = 0. Ravnina je 3y + 4z = 0.

**Reši z mano, izpitna raven.** `2025_2 no. 1`, 15 točk:

```math
\vec r(t)=\left(4\sin\frac{3t}{13},\;4\cos\frac{3t}{13},\;\frac{5t}{13}+1\right)
```

(a) Dolžina od A(0, 4, 1) do $`B\left(2\sqrt3,2,1+\frac{5\pi}{9}\right)`$. (b) Ali je parametrizacija naravna?

1. **Poišči čas za A.** Vzemi najlažjo koordinato, to je z: $`\frac{5t}{13}+1=1`$, zato je $`t_A=0`$. Preveri drugi dve: 4 sin 0 = 0 in 4 cos 0 = 4. Drži.
2. **Poišči čas za B.** Iz z: $`\frac{5t}{13}=\frac{5\pi}{9}`$. Množi s 13 in deli s 5: $`t_B=\frac{13\pi}{9}`$.
3. **Preveri B v drugih dveh koordinatah.** Kot je $`\frac{3}{13}\cdot\frac{13\pi}{9}=\frac{3\pi}{9}=\frac\pi3`$. Zato je $`x=4\cdot\frac{\sqrt3}{2}=2\sqrt3`$ in $`y=4\cdot\frac12=2`$. Drži.
4. **Vektor hitrosti.** Notranja funkcija $`\frac{3t}{13}`$ da faktor $`\frac{3}{13}`$, velja pa $`4\cdot\frac{3}{13}=\frac{12}{13}`$:

```math
\dot{\vec r}(t)=\left(\frac{12}{13}\cos\frac{3t}{13},\;-\frac{12}{13}\sin\frac{3t}{13},\;\frac{5}{13}\right)
```

5. **Kvadriraj in seštej.** $`\frac{144}{169}\left(\cos^2+\sin^2\right)+\frac{25}{169}=\frac{144+25}{169}=\frac{169}{169}=1`$.
6. **Dolžina.** Velikost hitrosti je √1 = 1, zato je $`\ell=\int_0^{13\pi/9}1\,dt=\frac{13\pi}{9}`$.
7. **(b)** Da, ker je velikost hitrosti 1 za vsak t. Ta stavek zapiši, ker »utemeljite« pomeni, da moraš navesti razlog.

**Reši z mano, presek dveh ploskev.** `K1 2026 no. 1`, 15 točk: parametriziraj presek paraboloida z = x² + y² (skleda, lekcija 0.9) in ravnine z = 2x.

1. **Na preseku sta oba z enaka:** x² + y² = 2x. To je projekcija krivulje na tla.
2. **Dopolni do popolnega kvadrata:** (x − 1)² + y² = 1. Krožnica, središče (1, 0), polmer 1.
3. **Obhodi jo:** x = 1 + cos t, y = sin t.
4. **Izračunaj z iz preprostejše ploskve,** torej iz ravnine: z = 2x = 2 + 2cos t.
5. **Rezultat:** $`\vec r(t)=(1+\cos t,\;\sin t,\;2+2\cos t)`$, 0 ≤ t < 2π.
6. **Preveri v drugi ploskvi:** x² + y² = 1 + 2cos t + cos²t + sin²t = 2 + 2cos t. To je z. Drži.

To spet rabiš pri krivuljnih integralih (korak 7) in Stokesu (korak 11).

**Zdaj ti**

1. Parametriziraj daljico od A(1, 0, 2) do B(3, 2, 3) in izračunaj njeno dolžino.
2. $`\vec r(t)=\left(t^2,\frac1t,3t\right)`$: tangentna premica in normalna ravnina v T(1, 1, 3).
3. Dolžina krivulje $`\vec r(t)=(3t,3t^2,2t^3)`$ od (0, 0, 0) do (3, 3, 2) (Sklop 01, str. 3)

<details>
<summary><b>Rešitve</b></summary>

1. A + t(B − A) = (1 + 2t, 2t, 2 + t), 0 ≤ t ≤ 1. Vektor hitrosti je (2, 2, 1), njegova dolžina je √9 = 3, zato je dolžina daljice 3.
2. t = 1 (iz 3t = 3, preveri še drugi koordinati). Vektor hitrosti $`\left(2t,-\frac{1}{t^2},3\right)`$ pri 1 je (2, −1, 3). Premica: (1, 1, 3) + s(2, −1, 3). Ravnina: 2x − y + 3z = 2 − 1 + 9 = 10.
3. t od 0 do 1. 9 + 36t² + 36t⁴ = (3 + 6t²)², zato je $`\int_0^1(3+6t^2)\,dt=3+2=5`$.

</details>

**Se zatakne?**

- **Korena se ne moreš znebiti.** Verjetno se v njem skriva popoln kvadrat, kot v vaji 3: išči (a + b)² = a² + 2ab + b². Lahko pa manjka faktor iz verižnega pravila.
- **Ustrezata dva različna t.** Koordinata x = 2√3 sama ustreza še enemu kotu, odloči pa y = 2. Vedno preveri vse tri koordinate.
- **Predznak.** √(cos²t) = |cos t|, zato poglej svoj interval.
- **Dolžina je negativna.** Spodnja meja je vedno manjši t, tudi če pripada točki B.
- **Za tangento rabiš število za t.** Najprej vstavi t₀, šele nato zapiši premico.

**Korak znaš, ko:** v dveh minutah parametriziraš presek z = x² + y² in z = 2y + 3. Primerjaj: (2cos t, 1 + 2sin t, 5 + 4sin t).

**Naprej**

- Preberi: P01 str. 9, P02 str. 7–9 in 13, P03 str. 5. Nato [Sklop 01](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 01 - Krivulje - 2026.pdf>), str. 1–3 in 5–6.
- Jedro: [`2018_3 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_3.pdf>), odvodi te naloge so v lekciji 0.2 → [`2026_1 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) → [`2025_2 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_2.pdf>) še enkrat, brez zapiskov.
- Če ostane čas: preostale naloge s [seznama v načrtu](PLAN.md#step-1-curves).

---

## Korak 2: Ploskve

[Korak 2 v načrtu](PLAN.md#step-2-surfaces)

**V enem stavku:** na ukrivljeno ploskev prisloniš ravno desko tako, da se je dotakne v eni točki, in zapišeš enačbo te deske.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **ploskev** | surface | kot tanka koža v prostoru |
| **tangentna ravnina** | tangent plane | deska, ki se ploskve dotakne v eni točki |
| **normala** | normal | puščica, ki stoji na ploskvi pod kotom 90° |
| **normalna premica** | normal line | premica v smeri normale |
| **koordinatne krivulje** | coordinate curves | črte mreže na ploskvi, en parameter miruje |
| **kot** | angle | med dvema smerema |
| **vzporeden** | parallel | ista smer, nikoli se ne sekata |

**Ideja.** Ravnino poznaš, ko imaš eno točko in eno normalo (lekcija 0.6). Točka je dana. Cela naloga je torej: **poišči normalo**. Kako, je odvisno od tega, kako je ploskev zapisana.

```mermaid
flowchart TD
    Q[Kako je ploskev dana?] --> A["z u in v: r(u,v)"]
    Q --> B["z eno enačbo za x, y, z"]
    A --> A1["poišči u in v za točko"]
    A1 --> A2["n = r_u x r_v, vektorski produkt"]
    B --> B1["vse prestavi na eno stran: F(x,y,z) = 0"]
    B1 --> B2["n = (F_x, F_y, F_z), gradient"]
    A2 --> C["ax + by + cz = d, vstavi točko in dobiš d"]
    B2 --> C
```

- **Parametra u in v** sta kot hišni številki na ploskvi. Če se spreminja samo u, hodiš po eni ulici in $`\vec r_u`$ je tvoja smer. Če se spreminja samo v, hodiš po drugi ulici v smeri $`\vec r_v`$. Obe smeri ležita v deski, zato njun vektorski produkt stoji pravokotno nanjo.
- **Ena enačba F = 0:** ko hodiš po ploskvi, se F ne spreminja. Gradient ∇F kaže v smer, v kateri F najhitreje narašča, in ta je pravokotna na ploskev.
- Za z = f(x, y) vzemi F = f(x, y) − z. Normala je $`(f_x,f_y,-1)`$.

**Reši z mano, lahek primer.** Tangentna ravnina na sfero x² + y² + z² = 9 v T(1, 2, 2).

1. T leži na ploskvi: 1 + 4 + 4 = 9. Drži.
2. Dana je ena enačba, zato uporabi gradient. F = x² + y² + z² − 9, ∇F = (2x, 2y, 2z).
3. V T: (2, 4, 4). Deli z 2: $`\vec n=(1,2,2)`$.
4. Ravnina: x + 2y + 2z = d. Vstavi T: 1 + 4 + 4 = 9.
5. Rezultat: **x + 2y + 2z = 9**. To je smiselno, ker gre normala na sfero v smeri polmera.

**Reši z mano, izpitna raven.** `2026_1 no. 2`, 15 točk: tangentna ravnina na $`\vec r(u,v)=\left(u\,e^v,\;u^2,\;2uv\right)`$ v T(2, 4, 0).

1. **Poišči u in v.** Imaš tri enačbe: $`u\,e^v=2`$, u² = 4, 2uv = 0.
   Iz druge dobiš u = 2 ali u = −2. Zato u ni 0 in tretja da v = 0.
   Zdaj še prva: $`u\,e^0=u\cdot1=2`$. Torej **u = 2, v = 0**, rešitev u = −2 pa odpade, ker bi dala x = −2.
2. **Odvod po u** (v je število): $`\vec r_u=(e^v,2u,2v)`$. V (2, 0): (1, 4, 0).
3. **Odvod po v** (u je število): $`\vec r_v=(u\,e^v,0,2u)`$. V (2, 0): (2, 0, 4).
4. **Vektorski produkt** (1, 4, 0) × (2, 0, 4):
   - koordinata 1: 4 · 4 − 0 · 0 = 16
   - koordinata 2: 0 · 2 − 1 · 4 = −4
   - koordinata 3: 1 · 0 − 4 · 2 = −8
5. **Preveri:** (16, −4, −8) · (1, 4, 0) = 16 − 16 = 0, z (2, 0, 4) pa 32 − 32 = 0. Drži.
6. **Krajšaj:** deli s 4, $`\vec n=(4,-1,-2)`$.
7. **Ravnina:** 4x − y − 2z = d. Vstavi T: 8 − 4 − 0 = 4. Rezultat: **4x − y − 2z = 4**.

**Če mora biti ravnina vzporedna dani ravnini.** Zdaj normalo poznaš in iščeš točko. Primer: kje na z = x² + y² je tangentna ravnina vzporedna ravnini 4x + 2y − z = 0?

1. Normala na ploskev: (2x, 2y, −1). Normala dane ravnine: (4, 2, −1).
2. Vzporedni sta, če je ena k-krat druga: 2x = 4k, 2y = 2k, −1 = −k. Zato je k = 1, x = 2, y = 1.
3. Točka leži na ploskvi: z = 4 + 1 = 5.
4. d = 4 · 2 + 2 · 1 − 5 = 5. Ravnina je 4x + 2y − z = 5.

**Koti.** Vzemi obe smeri in uporabi $`\cos\alpha=\frac{\vec a\cdot\vec b}{\vert\vec a\vert\vert\vec b\vert}`$. Pri dveh koordinatnih krivuljah sta smeri $`\vec r_u`$ in $`\vec r_v`$. Nato v tabeli vrednosti v lekciji 0.5 v obratni smeri poišči α. Pri krivulji in ploskvi sta smeri $`\dot{\vec r}`$ in $`\vec n`$. Tako dobiš kot α med krivuljo in **normalo**, zato je rezultat 90° − α. Če je skalarni produkt negativen, mu najprej odstrani minus, sicer je α večji od 90° in rezultat negativen (to se zgodi v nalogi `K1 2026 no. 4`).

**Zdaj ti**

1. Tangentna ravnina na z = x² + y² v T(1, 2, 5)
2. Tangentna ravnina na $`\vec r(u,v)=(u+v,\;uv,\;u-v)`$ v T(3, 2, 1)
3. Tangentni ravnini na x² + 2y² + 3z² = 21, vzporedni ravnini x + 4y + 6z = 0 (Sklop 02, str. 8)

<details>
<summary><b>Rešitve</b></summary>

1. Normala (2x, 2y, −1) = (2, 4, −1). d = 2 + 8 − 5 = 5. Ravnina: 2x + 4y − z = 5.
2. Iz u + v = 3 in u − v = 1 dobiš u = 2, v = 1, pa tudi uv = 2 se ujema. $`\vec r_u=(1,v,1)=(1,1,1)`$, $`\vec r_v=(1,u,-1)=(1,2,-1)`$. Vektorski produkt je (−3, 2, 1). Ravnina: −3x + 2y + z = −9 + 4 + 1 = −4 ali 3x − 2y − z = 4.
3. (2x, 4y, 6z) = k(1, 4, 6), zato je x = k/2, y = k, z = k. Vstavi v ploskev: k²/4 + 2k² + 3k² = 21, torej 21k²/4 = 21 in k = ±2. Točki sta (1, 2, 2) in (−1, −2, −2). Ravnini: x + 4y + 6z = 21 in x + 4y + 6z = −21.

</details>

**Se zatakne?**

- **Točka je vstavljena prezgodaj.** Najprej odvajaj s črkami, šele nato vstavi števila.
- **Namesto u in v so vstavljeni x, y, z.** T(2, 4, 0) ne pomeni »u = 2, v = 4«.
- **Vzporeden ne pomeni enak.** Ne pozabi na k. Brez njega točka običajno ne leži na ploskvi.
- **Kvadrat da dve rešitvi.** u² = 4 ima rešitvi ±2, pri nalogah s k pa sta pogosto dve ravnini.

**Korak znaš, ko:** pogledaš ploskve na seznamu v načrtu in pri vsaki v 10 sekundah poveš »vektorski produkt« ali »gradient«.

**Naprej**

- Preberi: P03 str. 6, 11, 14 in 15. Nato [Sklop 02](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 02 - Ploskve - 2026.pdf>), str. 4–8.
- Jedro: [`2026_1 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) še enkrat, brez zapiskov → [`K1 2023 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2023_1.pdf>), parcialni odvodi so v lekciji 0.3, ustrezata pa dva para (u, v), ki dasta isto ravnino → [`2026_4 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_4.pdf>), tip z vzporedno ravnino.
- Če ostane čas: preostale naloge s [seznama v načrtu](PLAN.md#step-2-surfaces).

---

## Korak 3: Integral s parametrom

[Korak 3 v načrtu](PLAN.md#step-3-integral-with-a-parameter)

**V enem stavku:** v integralu je še ena črka, ki jo vrtiš kot gumb, zanima pa te, kako hitro se rezultat spreminja, ko jo vrtiš.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **integral s parametrom** | integral with a parameter | integral, pri katerem v rezultatu še ostane črka |
| **integracijska spremenljivka** | integration variable | črka za d, na koncu je ni več |
| **parameter** | parameter | črka, ki ostane, torej gumb |
| **spodnja**, **zgornja meja** | lower, upper limit | tukaj je lahko tudi v njiju parameter |
| **stacionarna točka** | stationary point | točka, v kateri je odvod 0 |
| **konstantna funkcija** | constant function | nikoli se ne spremeni, odvod je povsod 0 |

**Ideja.** F(y) je ploščina pod krivuljo med levo steno a(y) in desno steno b(y). Malo zavrti gumb y. Ploščino spremenijo tri stvari:

```text
        ____
   ____/    \___         1. krivulja sama se dvigne ali spusti
  |             |        2. desna stena se premakne: ploščina se poveča
  |    F(y)     |        3. leva stena gre v desno: ploščina se zmanjša
  |             |
 a(y) ->      b(y) ->
```

```math
F'(y)=\underbrace{\int_{a(y)}^{b(y)}\frac{\partial f}{\partial y}\,dx}_{\text{krivulja}}+\underbrace{f(b(y),y)\cdot b'(y)}_{\text{desna stena: višina · hitrost}}-\underbrace{f(a(y),y)\cdot a'(y)}_{\text{leva stena}}
```

- $`\frac{\partial f}{\partial y}`$ je odvod funkcije pod integralom po **parametru** (lekcija 0.3).
- f(b(y), y) pomeni: namesto x vstavi zgornjo mejo.
- Če se stena ne premika (meja je navadno število), je njena hitrost 0 in ta člen je 0.

**Najprej ugotovi, katera črka je katera.** Na izpitu črki zamenjata vlogi. Poglej, kaj je za d: pri $`\int\ldots dx`$ po integriranju x izgine. Črka, ki ostane, je parameter in po njej odvajaš.

**Reši z mano, lahek primer.** $`F(y)=\int_y^{2y}x\,y\,dx`$. Izračunaj ga na dva načina, da vidiš, da formula deluje.

*Neposredno:* $`F(y)=y\cdot\frac{x^2}{2}\Big|_y^{2y}=y\cdot\frac{4y^2-y^2}{2}=\frac{3y^3}{2}`$, zato je $`F'(y)=\frac{9y^2}{2}`$.

*S formulo:*

1. Krivulja: odvod xy po y je x. $`\int_y^{2y}x\,dx=\frac{4y^2-y^2}{2}=\frac{3y^2}{2}`$.
2. Desna stena: x = 2y, višina 2y · y = 2y², hitrost (2y)′ = 2. Produkt: 4y².
3. Leva stena: x = y, višina y · y = y², hitrost 1. Produkt: y².
4. Vsota: $`\frac{3y^2}{2}+4y^2-y^2=\frac{9y^2}{2}`$. Enako.

Na izpitu neposredno običajno ne gre, ker za izraze, kot je $`\frac{\sin x}{x}`$, ni formule za integral. **Odvod po parametru** pa je lahek. To je ves trik.

**Reši z mano, izpitna raven.** `2025_1 no. 1`, 15 točk: izračunaj F′(1) za

```math
F(y)=\int_0^y\frac{\log(1+xy)}{x}\,dx
```

(log je ln.)

1. **Črki.** Piše dx, zato x izgine, y pa je parameter. Meji: a = 0, b = y.
2. **Krivulja.** Odvod po y: $`\frac1x\cdot\frac{1}{1+xy}\cdot x=\frac{1}{1+xy}`$. Nerodnega 1/x ni več.
3. **To integriraj.** x je spremenljivka, y je število. Substitucija u = 1 + xy, du = y dx, zato je $`dx=\frac{du}{y}`$, integral od $`\frac1u`$ pa je ln u: $`\int_0^y\frac{dx}{1+xy}=\frac{\ln(1+xy)}{y}\Big|_0^y`$.
   Preveri z odvodom po x: $`\frac1y\cdot\frac{1}{1+xy}\cdot y=\frac{1}{1+xy}`$. Drži.
   Meji: pri x = y dobiš $`\frac{\ln(1+y^2)}{y}`$, pri x = 0 dobiš $`\frac{\ln1}{y}=0`$.
4. **Desna stena.** V funkcijo pod integralom vstavi x = y: $`\frac{\ln(1+y^2)}{y}`$. Množi z b′ = 1.
5. **Leva stena.** a = 0 se ne premika, zato 0.
6. **Vsota:** $`F'(y)=\frac{2\ln(1+y^2)}{y}`$.
7. **Vstavi y = 1:** F′(1) = 2 ln 2 = ln 4, ker je 2 ln 2 = ln(2²).

**Kaj te vprašajo in kaj narediš s F′**

| V nalogi piše | Narediš |
|---|---|
| izračunajte F′(1) | število 1 vstavi šele na koncu |
| pokažite, da je konstantna funkcija | pokaži, da je F′ = 0 za vsak y |
| poiščite stacionarne točke | reši F′ = 0 |
| klasificirajte, minimum, maksimum | F′ še enkrat odvajaj, to je F″. V stacionarni točki F″ > 0 pomeni minimum, F″ < 0 maksimum |

Če je meja ∞ in v nalogi piše, da smeš predpostaviti **enakomerno konvergenco**, obravnavaj ∞ kot stalno število: člena za to steno ni (Sklop 03, str. 2).

**Zdaj ti**

1. $`F(x)=\int_1^2x^2y\,dy`$. Izračunaj F′(x).
2. Pokaži, da je $`F(y)=\int_{1/y}^{2/y}\frac{\ln(xy)}{x}\,dx`$ konstantna za y > 0.
3. Stacionarne točke funkcije $`F(y)=\int_y^{y^2}\frac{dx}{\ln^2x}`$, y > 1 (Sklop 03, str. 3). Namig: ln²x pomeni (ln x)², velja pa ln(y²) = 2 ln y.

<details>
<summary><b>Rešitve</b></summary>

1. Parameter je x. Obe steni mirujeta. $`\int_1^22xy\,dy=x\,y^2\Big|_1^2=4x-x=3x`$
2. Krivulja: odvod ln(xy) po y je $`\frac1y`$, zato je $`\int\frac{1}{xy}dx=\frac{\ln x}{y}\Big|_{1/y}^{2/y}=\frac{\ln2}{y}`$.
   Desna stena: višina $`\frac{\ln2}{2/y}`$, hitrost $`-\frac{2}{y^2}`$, produkt $`-\frac{\ln2}{y}`$.
   Leva stena: višina $`\frac{\ln1}{1/y}=0`$. Vsota je 0, zato je F konstantna.
3. V funkciji pod integralom ni y, zato je člen za krivuljo 0. $`F'(y)=\frac{2y}{(2\ln y)^2}-\frac{1}{\ln^2y}=\frac{y-2}{2\ln^2y}`$. To je 0 za y = 2.

</details>

**Se zatakne?**

- **Odvod je po napačni črki.** V prvo vrstico vedno zapiši »parameter = …«.
- **Manjka b′ ali a′.** Pri $`b=\frac{\pi}{2y}`$ je hitrost $`b'=-\frac{\pi}{2y^2}`$.
- **Dva minusa.** Leva stena ima minus že v formuli, negativen pa je lahko tudi a′. Uporabi oklepaje.
- **Ustavi te dvojni ulomek.** Vrni se k izpitnemu primeru v lekciji [0.1](#01-fractions-and-roots).

**Korak znaš, ko:** nalogo `2026_1 no. 3` rešiš v manj kot 12 minutah.

**Naprej**

- Preberi: P04 str. 5. Nato [Sklop 03](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 03 - Integrali s parametrom - 2026.pdf>), str. 1–4. P05 samo preleti.
- Jedro: [`K1 2017 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2017_1.pdf>), pazi, tu je parameter x → [`2025_1 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_1.pdf>) še enkrat, brez zapiskov → [`2026_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>), tu se premikata obe steni. Spodnja meja je večja od zgornje, a formula ostane enaka.
- Če ostane čas: preostale naloge s [seznama v načrtu](PLAN.md#step-3-integral-with-a-parameter).

**Če slediš načrtu, zdaj odpri [lekcije 3](LESSONS-3.md)**, k lekcijama 0.8 in 0.9 ter h koraku 4 pa se vrni 9. januarja.

---

## Korak 4: Dvojni integral

[Korak 4 v načrtu](PLAN.md#step-4-double-integral)

**V enem stavku:** sešteješ nekaj, kar je razporejeno po ravninskem območju, na primer višino strehe (prostornina) ali grame na vsaki ploščici (masa).

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **dvojni integral** | double integral | $`\iint_Df\,dx\,dy`$, vsota po območju |
| **območje** | region | ravninski lik D, po katerem seštevaš |
| **dvakratni integral** | iterated integral | dva navadna integrala, eden v drugem |
| **vrstni red integriranja** | order of integration | katera črka je prva na vrsti |
| **ploščina**, **prostornina** | area, volume | velikost ravninskega lika, velikost telesa |
| **gostota** | density | koliko česa je na enoto ploščine ali prostornine, zapis ρ (»ro«) |

**Ideja.** Območje D prekrij z drobnimi ploščicami. Ena ploščica ima ploščino dx dy.

- f = višina → f dx dy je tanek stolpec, vsota pa je **prostornina**.
- f = 1 → seštevaš kar ploščice, vsota je **ploščina** območja D.
- f = gostota → vsota je **masa**.

Vseh ploščic ne moreš sešteti naenkrat, zato greš pas za pasom. Notranji integral sešteje en pas, zunanji integral sešteje vse pasove.

**Kako meje prebereš s slike (navpični pasovi):**

1. Nariši D.
2. Skozi D pošlji puščico naravnost navzgor. Vstopi pri spodnji krivulji in izstopi pri zgornji. To sta meji za y in v njiju je lahko x.
3. Projekcija območja D na os x da meji za x. **Zunanji meji sta vedno števili.**

Pri vodoravnih pasovih je enako, le da gre puščica v desno: vstopi pri levi krivulji, izstopi pri desni, v mejah za x pa je lahko y.

Na slovenskih izpitih $`\int_0^2dx\int_0^xf\,dy`$ pomeni: najprej integral po y (zapisan je zadnji), nato integral po x.

**Reši z mano, lahek primer.** $`\iint_Dxy\,dx\,dy`$, kjer je D trikotnik pod premico y = x za x od 0 do 2.

```text
 y
 2|        /|
  |      / ||      navpična puščica: od y = 0 do y = x
  |    /||||      vodoravna puščica: od x = y do x = 2
  |  /||||||
  +----------- x
  0         2
```

1. Puščica navzgor gre od y = 0 do y = x. Projekcija je 0 ≤ x ≤ 2.
2. Notranji integral, x je število: $`\int_0^xxy\,dy=x\cdot\frac{y^2}{2}\Big|_0^x=\frac{x^3}{2}`$.
3. Zunanji integral: $`\int_0^2\frac{x^3}{2}\,dx=\frac{x^4}{8}\Big|_0^2=\frac{16}{8}=2`$.
4. Za preverjanje še v drugem vrstnem redu: $`\int_0^2dy\int_y^2xy\,dx=\int_0^2y\cdot\frac{4-y^2}{2}\,dy=\left(y^2-\frac{y^4}{8}\right)\Big|_0^2=4-2=2`$. Enako.

**Reši z mano, izpitna raven.** `K1 2021 no. 2`, 15 točk: izračunaj z zamenjavo vrstnega reda integriranja

```math
\int_0^1dx\int_x^1e^{x/y}\,dy
```

1. **Zakaj zamenjava?** Za notranji integral funkcije $`e^{x/y}`$ po y ni formule. Po x je lahko, ker je 1/y takrat navadno število.
2. **Preberi območje.** x gre od 0 do 1. Pri vsakem x gre y od premice y = x navzgor do y = 1.
3. **Nariši ga.** To je trikotnik z oglišči (0, 0), (0, 1) in (1, 1), torej del **nad** premico.

```text
 y
 1|----------/
  |||||||||/       vodoravna puščica: od x = 0 do x = y
  |||||||/
  |||||/
  |||/
  +----------- x
  0          1
```

4. **Preberi ga vodoravno.** Puščica v desno vstopi pri x = 0 in izstopi pri premici x = y. Projekcija na os y je 0 ≤ y ≤ 1. Zato dobiš

```math
\int_0^1dy\int_0^ye^{x/y}\,dx
```

5. **Notranji integral.** Tabela z $`a=\frac1y`$ da $`y\,e^{x/y}\Big|_0^y=y\,e^1-y\,e^0=y\,(e-1)`$, ker je deljenje z $`\frac1y`$ isto kot množenje z y.
6. **Zunanji integral.** $`(e-1)\int_0^1y\,dy=(e-1)\cdot\frac12=\frac{e-1}{2}`$.

**Reši z mano, polarne koordinate.** $`\iint_Dy\,dx\,dy`$ po območju x² + y² ≤ 4x, y ≥ 0. To je zgornja polovica kroga s središčem (2, 0) in polmerom 2.

1. V nalogi je x² + y², zato vzemi polarne koordinate (lekcija 0.8): r² ≤ 4r cos φ, torej r ≤ 4cos φ.
2. Zaradi y ≥ 0 in cos φ ≥ 0 ostane 0 ≤ φ ≤ π/2.
3. Zamenjaj y = r sin φ in dx dy = **r** dr dφ:

```math
\int_0^{\pi/2}d\varphi\int_0^{4\cos\varphi}r\sin\varphi\cdot r\,dr
```

4. Notranji: $`\sin\varphi\cdot\frac{r^3}{3}\Big|_0^{4\cos\varphi}=\frac{64}{3}\cos^3\varphi\,\sin\varphi`$, ker je 4³ = 64.
5. Zunanji: t = cos φ, dt = −sin φ dφ, meji od 1 do 0: $`\frac{64}{3}\int_0^1t^3\,dt=\frac{64}{3}\cdot\frac14=\frac{16}{3}`$. Minus je obrnil meji: $`-\int_1^0=\int_0^1`$.

**Zdaj ti**

1. $`\iint_D(x+2y)\,dx\,dy`$ po pravokotniku 0 ≤ x ≤ 2, 0 ≤ y ≤ 1
2. Zamenjaj vrstni red: $`\int_0^1dx\int_{x^2}^{x}f\,dy`$
3. $`\iint_D\frac{dx\,dy}{1+x^2+y^2}`$ po območju x² + y² ≤ 1 (primer v P08, različica 2026, str. 23)

<details>
<summary><b>Rešitve</b></summary>

1. Notranji po y: $`\left(xy+y^2\right)\Big|_0^1=x+1`$. Zunanji: $`\left(\frac{x^2}{2}+x\right)\Big|_0^2=4`$.
2. Območje je med parabolo y = x² in premico y = x. Puščica v desno vstopi pri premici x = y in izstopi pri paraboli x = √y. Zato dobiš $`\int_0^1dy\int_y^{\sqrt y}f\,dx`$. Preizkus z f = 1: oba vrstna reda dasta 1/6.
3. $`\int_0^{2\pi}d\varphi\int_0^1\frac{r}{1+r^2}\,dr=2\pi\cdot\frac12\ln2=\pi\ln2`$, substitucija u = 1 + r².

</details>

**Se zatakne?**

- **Zamenjana sta samo znaka za integral.** Meje moraš na novo prebrati s slike. Če je v zunanji meji črka, je narobe.
- **Manjka r.** Preden začneš, ob sliko napiši »dx dy = r dr dφ«.
- **Krivulje ne znaš izraziti obratno.** y = ln x ⇔ x = $`e^y`$. y = x² ⇔ x = √y na desni in x = −√y na levi.
- **Puščica izstopa skozi dve različni krivulji.** Takrat D razdeli na dva dela in zapiši vsoto dveh integralov.

**Korak znaš, ko:** brez razmišljanja zapišeš meje za x² + y² ≤ 4x, y ≥ 0. Najdeš jih v primeru s polarnimi koordinatami.

**Naprej**

- Preberi: P07 str. 2–5, P08 (različica 2026) str. 14, 20 in 23 (|J| na str. 20 je pri polarnih koordinatah r). Nato [Sklop 04](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 04 - Dvojni integral - 2026.pdf>), str. 1–2, 4–6 in 9.
- Jedro: [`K1 2021 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2021_1.pdf>) še enkrat, brez zapiskov → [`2019_4 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2019_4.pdf>), območje gre navzdol do −∞ → [`2018_3 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_3.pdf>), dva integrala združiš v enega. Za skici: ln x je 0 pri x = 1 in blizu x = 0 pade proti −∞, $`e^x`$ in $`e^{-x}`$ gresta oba skozi (0, 1). Tudi tu log pomeni ln.
- V teh treh nalogah ni polarnih koordinat. Primer s polarnimi koordinatami s te strani zato še enkrat reši na pamet, ker to rabijo Green, Gauss in korak 5.
- Če ostane čas: preostale naloge s [seznama v načrtu](PLAN.md#step-4-double-integral).

---

## Korak 5: Trojni integral

[Korak 5 v načrtu](PLAN.md#step-5-triple-integral)

**V enem stavku:** telo razrežeš na drobne kocke in sešteješ, kar je v njih: prostornino, maso ali naboj.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **trojni integral** | triple integral | $`\iiint_Vf\,dx\,dy\,dz`$, vsota po telesu |
| **telo** | body | polna oblika V |
| **prostornina**, **masa** | volume, mass | f = 1, f = gostota |
| **cilindrične koordinate** | cylindrical coordinates | r, φ in z: polarne koordinate z dodano višino |
| **sferične koordinate** | spherical coordinates | razdalja r in dva kota φ, ϑ (»teta«) |
| **projekcija** | projection | senca D telesa na ravnini xy |

**Ideja.** Ena kocka ima prostornino dx dy dz.

1. **Najprej en stolp.** Nad eno točko tal kocke stojijo druga na drugi, od spodnje ploskve z₁ (dno) do zgornje ploskve z₂ (streha). To je integral po z.
2. **Nato vsi stolpi.** Stojijo na projekciji D. To je dvojni integral, ki ga poznaš iz koraka 4.

```math
\iiint_Vf\,dx\,dy\,dz=\iint_D\left(\int_{z_1}^{z_2}f\,dz\right)dx\,dy
```

Katere koordinate vzameš?

```mermaid
flowchart TD
    Q[Poglej telo] --> A{Ali je kje x² + y²?}
    A -- ne, same ravnine --> B["x, y, z"]
    A -- da --> C{Ali ga omejujejo sfere s središčem v izhodišču?}
    C -- da --> D["sferične, faktor r² sin ϑ"]
    C -- ne, stožec, skleda, cev --> E["cilindrične, faktor r"]
```

**Od kod prideta faktorja.** V cilindričnih koordinatah ima majhen kvader stranice dr, r dφ in dz, zato je njegova prostornina **r dr dφ dz**. V sferičnih koordinatah so stranice dr, r dϑ in r sin ϑ dφ, zato je prostornina **r² sin ϑ dr dϑ dφ**.

V sferičnih koordinatah je r razdalja do **izhodišča**. ϑ je kot od pozitivne osi z: 0 naravnost gor, π/2 v ravnini xy, π naravnost dol. Zato je z = r cos ϑ, senca na tleh pa je dolga r sin ϑ. Od tod x = r sin ϑ cos φ in y = r sin ϑ sin φ. Skupaj velja x² + y² + z² = r².

**Reši z mano, lahek primer.** Prostornina pod z = x + y in nad z = 0, nad pravokotnikom 0 ≤ x ≤ 1, 0 ≤ y ≤ 2.

1. Iščeš prostornino, zato je f = 1. Stolp: od z = 0 do z = x + y.
2. $`\int_0^1dx\int_0^2dy\int_0^{x+y}dz=\int_0^1dx\int_0^2(x+y)\,dy`$.
3. Po y: $`\left(xy+\frac{y^2}{2}\right)\Big|_0^2=2x+2`$.
4. Po x: $`(x^2+2x)\Big|_0^1=3`$.

**Reši z mano, izpitna raven.** `K2 2020 no. 1`, 10 točk: izračunaj $`\iiint_Vz\,dx\,dy\,dz`$ za √(x² + y²) ≤ z ≤ 4.

1. **Skica.** z ≥ √(x² + y²) je nad stožcem, z ≤ 4 je pod ravnim pokrovom. To je poln stožec z vrhom v izhodišču.

```text
 z
 4|--------.          pokrov z = 4
  |||||||/
  |||||/              stolp na razdalji r: od z = r do z = 4
  |||/
  |/
  +--------- r
  0        4
```

2. **Koordinate.** V nalogi je x² + y², sfere pa ni: cilindrične. Stožec je z = r.
3. **Stolp:** r ≤ z ≤ 4.
4. **Projekcija:** dno in streha se srečata pri r = 4. Zato je D krog 0 ≤ r ≤ 4, 0 ≤ φ ≤ 2π.
5. **Zapiši integral s faktorjem r:**

```math
\int_0^{2\pi}d\varphi\int_0^4dr\int_r^4z\cdot r\,dz
```

6. **Po z** (r je število): $`r\cdot\frac{z^2}{2}\Big|_r^4=\frac r2(16-r^2)=8r-\frac{r^3}{2}`$.
7. **Po r:** $`\left(4r^2-\frac{r^4}{8}\right)\Big|_0^4=4\cdot16-\frac{256}{8}=64-32=32`$.
8. **Po φ:** nič ni odvisno od φ, zato množi z 2π: **64π**.

**Primer s sferičnimi koordinatami.** Masa zgornje polovice krogle s polmerom 2 in gostoto ρ = x² + y² + z².

1. Meje: 0 ≤ r ≤ 2, 0 ≤ φ ≤ 2π, za zgornjo polovico pa 0 ≤ ϑ ≤ π/2.
2. ρ = r². Pomnoži s faktorjem r² sin ϑ: $`r^4\sin\vartheta`$.
3. Meje so števila, funkcija pa je produkt, zato lahko izračunaš tri ločene integrale:
   - $`\int_0^{2\pi}d\varphi=2\pi`$
   - $`\int_0^{\pi/2}\sin\vartheta\,d\vartheta=-\cos\vartheta\Big|_0^{\pi/2}=-0+1=1`$
   - $`\int_0^2r^4\,dr=\frac{32}{5}`$
4. Produkt: $`\frac{64\pi}{5}`$.

**Zdaj ti**

1. Prostornina pod z = 4 − x² − y² in nad z = 0
2. Prostornina med stožcem z = √(x² + y²) in paraboloidom z = 6 − x² − y² (Sklop 05, str. 12)
3. Masa polkrogle x² + y² + z² ≤ 1, z ≥ 0 z gostoto ρ = √(x² + y² + z²)

<details>
<summary><b>Rešitve</b></summary>

1. Stolp od 0 do 4 − r², projekcija r ≤ 2: $`2\pi\int_0^2(4-r^2)\,r\,dr=2\pi\left(2r^2-\frac{r^4}{4}\right)\Big|_0^2=2\pi(8-4)=8\pi`$
2. Srečata se, kjer je r = 6 − r², torej r² + r − 6 = (r + 3)(r − 2) = 0 in r = 2 (r = −3 odpade, ker razdalja ni nikoli negativna). Pri r = 0 ima stožec z = 0, paraboloid pa z = 6, zato je stožec dno. $`2\pi\int_0^2(6-r^2-r)\,r\,dr=2\pi\left(12-4-\frac83\right)=\frac{32\pi}{3}`$
3. ρ = r, zato je masa $`2\pi\cdot1\cdot\int_0^1r^3\,dr=2\pi\cdot\frac14=\frac\pi2`$

</details>

**Se zatakne?**

- **Ne veš, katera ploskev je streha.** Vstavi eno točko iz projekcije, kot v vaji 2, in primerjaj oba z.
- **Manjka faktor** r ali r² sin ϑ.
- **r ima dva pomena.** Cilindrične koordinate: razdalja do osi z. Sferične koordinate: razdalja do izhodišča. V isti nalogi ju ne mešaj.
- **V mejah za z sta še x in y.** V cilindričnih koordinatah ju zapiši z r in φ.

**Korak znaš, ko:** zapišeš meje za telo iz naloge `2026_4 no. 5`: x² + y² ≤ 4x, z ≥ 0, z ≤ y. Najprej poskusi, šele nato odpri rešitev.

<details>
<summary><b>Meje</b></summary>

Stolp: 0 ≤ z ≤ y, torej 0 ≤ z ≤ r sin φ. Zato mora biti y ≥ 0. Projekcija: zgornja polovica kroga iz primera s polarnimi koordinatami v koraku 4, zato 0 ≤ φ ≤ π/2 in 0 ≤ r ≤ 4cos φ. Ne pozabi na faktor r.

</details>

**Naprej**

- Preberi: P10 (različica 2026) str. 9–11, 26–27, 29 in 31. Nato [Sklop 05](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 05 - Trojni integrali - 2026.pdf>), str. 1–2, 4–7 in 12.
- Jedro: [`2025_3 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_3.pdf>), same ravnine, projekcija je trikotnik → [`K2 2020 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2020.pdf>) še enkrat, brez zapiskov → [`K1 2021 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 1/kol_mat3_2021_1.pdf>), telo je opisano v lekciji 0.9, zadnji integral pa izračunan v lekciji 0.5.
- Če ostane čas: preostale naloge s [seznama v načrtu](PLAN.md#step-5-triple-integral).

**Po tej strani:** [lekcije 2](LESSONS-2.md), koraki 6 do 11.
