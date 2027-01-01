# Matematika III, lekcije, 3. del: kompleksna analiza od začetka (koraki 12 do 16)

Ta del se začne čisto pri nič. Korakov 1 do 11 zanj ne potrebuješ. Vse, kar moraš znati prej, je v poglavju [Pred korakom 12](#before-step-12-the-tools).

1. [Pred korakom 12: orodje](#before-step-12-the-tools)
2. [Korak 12: Kompleksne funkcije in enačbe](#step-12-complex-functions-and-equations)
3. [Korak 13: Kompleksni integrali](#step-13-complex-integrals)
4. [Korak 14: Laurentova vrsta in residui](#step-14-laurent-series-and-residues)
5. [Korak 15: Realni integrali z residui](#step-15-real-integrals-with-residues)
6. [Korak 16: Preslikave](#step-16-mappings)

**Drugo gradivo:** v [načrtu](PLAN.md) so formule, vsi seznami nalog in [urnik](PLAN.md#timetable). V [1. delu lekcij](LESSONS-1.md) so koraki 0 do 5, v [2. delu lekcij](LESSONS-2.md) koraki 6 do 11.

**Zakaj se ta del splača:** od leta 2024 je bila kompleksna analiza na vsakem izpitu, povprečno za 30 od 100 točk. Vrst nalog je malo in se ponavljajo.

**Kako delaš:** vzemi papir in pisalo ter vsako vrstico napiši skupaj z mano. Naslednjo vrstico pokrij in jo najprej poskusi uganiti. Na izpitu nimaš kalkulatorja, zato ga tudi tu ne uporabljaj. Če dobiš grda števila, najprej poišči napako.

**Oznake:** `2026_4 no. 2` je 2. naloga na izpitu `izp_mat3_2026_4.pdf`, `K2 2025 no. 2` pa 2. naloga na drugem kolokviju, `kol_mat3_2025_2.pdf` (pisali so ga januarja 2026). `P21 (2026) str. 6` je stran 6 v PDF-ju predavanja 21, različica 2026 (ime datoteke se konča z »(2026, P24)«). PDF-ji predavanj so v mapi [1 Predavanja](<../originals/Matematika III/1 Predavanja>). Iste izpitne naloge najdeš tudi v [aplikaciji za vajo](../app/index.html).

---

## Pred korakom 12: orodje

Dele A do D naredi pred korakom 12. Dela E in F lahko počakata do koraka 14, dlje pa ne.

### A. Število i

**V enem stavku:** nobeno običajno število na kvadrat ne da −1, zato dodamo eno novo število, ki to da, in potem ima vsaka kvadratna enačba rešitev.

| Izraz | Angleško | Pomen |
|---|---|---|
| **kompleksno število** | complex number | $`z = x + iy`$, kjer sta x in y običajni števili (**realni števili**) |
| **realni del, imaginarni del** | real part, imaginary part | $`\text{Re}\,z = x`$ in $`\text{Im}\,z = y`$ (brez i) |
| **konjugirano število** | conjugate | $`\bar z = x - iy`$, isto število, le da ima del z i nasprotni predznak |
| **absolutna vrednost** | absolute value, size | $`\lvert z\rvert = \sqrt{x^2+y^2}`$, razdalja od 0 |
| **argument, polarni kot** | angle, argument | $`\arg z`$, kot od pozitivne osi x v nasprotni smeri urinega kazalca |

Edino novo pravilo je

```math
i^2 = -1
```

Vse drugo je običajno računanje z izrazi: z i delaš kot s črko, in ko dobiš i², ga zamenjaš z −1.

**Seštevanje:** x k x, del z i k delu z i. $`(2+3i)+(4-i) = 6+2i`$.

**Množenje:** vsak člen z vsakim.

```math
(2+3i)(4-i) = 8 - 2i + 12i - 3i^2 = 8 + 10i + 3 = 11 + 10i
```

Tu pazi na $`-3i^2 = -3\cdot(-1) = +3`$.

**Število krat njegovo konjugirano število je realno:** $`z\bar z = (x+iy)(x-iy) = x^2 - i^2y^2 = x^2+y^2 = |z|^2`$.

**Deljenje:** števec in imenovalec pomnoži s konjugiranim imenovalcem. Potem je imenovalec običajno število.

```math
\frac{2+3i}{1-2i} = \frac{(2+3i)(1+2i)}{(1-2i)(1+2i)} = \frac{2+4i+3i+6i^2}{1+4} = \frac{-4+7i}{5} = -\frac45+\frac75 i
```

**To potrebuješ ves čas:** $`\dfrac1i = -i`$. Preizkus: $`i\cdot(-i) = -i^2 = 1`$.

### B. Risanje: velikost in kot

Nariši x v desno (**realna os**) in iy navzgor (**imaginarna os**). To je **kompleksna ravnina**. Število $`x+iy`$ je točka (x, y).

```
 Im
  |
i +        * 1+i        velikost = sqrt(1+1) = sqrt(2)
  |     /               kot = 45 stopinj = pi/4
  |  /  kot
--0--------+----- Re
  |        1
  |
-i+        * 1-i  = konjugirano število, zrcalna slika čez os x
```

- $`|z|`$ je dolžina puščice od 0 do z.
- $`|z-z_0|`$ je **razdalja** med z in $`z_0`$.
- Zato je $`|z-z_0|=r`$ **krožnica** s središčem $`z_0`$ in polmerom r, $`|z-z_0|<r`$ pa njena notranjost.

Pazi na predznak: $`|z+4|=2`$ je $`|z-(-4)|=2`$, zato je središče **−4**. Krožnica $`|z-i|=1`$ pa ima središče i.

Koti so v radianih: $`180°=\pi`$, $`90°=\pi/2`$, $`45°=\pi/4`$. Te moraš znati na pamet:

| Število | Velikost | Kot |
|---|---|---|
| 3 | 3 | 0 |
| −3 | 3 | π |
| 2i | 2 | π/2 |
| −2i | 2 | −π/2 |
| 1 + i | √2 | π/4 |
| −1 + i | √2 | 3π/4 |

**Kot nikoli ni en sam.** Če greš še enkrat okrog kroga, prišteješ 2π in prideš v isto točko. Zato je popoln odgovor vedno $`\arg z + 2k\pi`$, kjer je k poljubno celo število (k ∈ ℤ). Tudi $`3\pi/2`$ in $`-\pi/2`$ sta ista smer.

### C. Kaj pomeni $`e^{i\varphi}`$

```math
e^{i\varphi} = \cos\varphi + i\sin\varphi
```

Beri to kot sliko: **$`e^{i\varphi}`$ je točka na krožnici s polmerom 1 pri kotu φ.** To je **Eulerjeva formula** (P21 (2026), str. 9).

| φ | 0 | π/2 | π | 3π/2 | 2π |
|---|---|---|---|---|---|
| $`e^{i\varphi}`$ | 1 | i | −1 | −i | 1 |

Vsako število razen 0 lahko zapišeš kot **velikost krat smer** (**polarni zapis**):

```math
z = |z|\,e^{i\varphi}\qquad\text{na primer}\qquad 1+i = \sqrt2\,e^{i\pi/4}
```

Potence delujejo kot pri navadnem e: $`e^a e^b = e^{a+b}`$. Pri množenju dveh števil se torej **velikosti množijo, koti pa seštevajo**. Množenje z i zavrti sliko za 90° v nasprotni smeri urinega kazalca.

Če je v eksponentu tudi realni del: $`e^{x+iy} = e^x\cdot e^{iy}`$. Velikost je $`e^x`$, kot je y.

### D. Kvadratne enačbe, odvodi, integrali, krivulje

**Kvadratna enačba** $`az^2+bz+c=0`$:

```math
z_{1,2} = \frac{-b\pm\sqrt{b^2-4ac}}{2a}
```

Negativno število pod korenom zdaj ni več težava: $`\sqrt{-16}=4i`$. Primer $`z^2+2z+5=0`$:

```math
z = \frac{-2\pm\sqrt{4-20}}{2} = \frac{-2\pm4i}{2} = -1\pm2i
```

Rešitvam rečemo tudi ničle. Če sta ničli $`z_1,z_2`$, je $`az^2+bz+c = a(z-z_1)(z-z_2)`$. Ne pozabi na a spredaj.

Kvadrati, ki ti brez kalkulatorja prihranijo čas: 13² = 169, 15² = 225, 17² = 289, 24² = 576, 25² = 625, 34² = 1156.

**Odvodi in integrali v tem delu.** Za z veljajo enako kot za x.

| Funkcija | Odvod | Integral |
|---|---|---|
| $`t^n`$ | $`n\,t^{n-1}`$ | $`\frac{t^{n+1}}{n+1}`$ (n ≠ −1) |
| $`e^{at}`$ | $`a\,e^{at}`$ | $`\frac1a e^{at}`$ |
| $`\sin t`$ | $`\cos t`$ | $`-\cos t`$ |
| $`\cos t`$ | $`-\sin t`$ | $`\sin t`$ |
| $`(t+a)^n`$ | $`n\,(t+a)^{n-1}`$ | $`\frac{(t+a)^{n+1}}{n+1}`$ (n ≠ −1) |

Znak ′ pomeni odvod. i je navadna konstanta: $`(3it^2)' = 6it`$. Ulomek z 1 v števcu je negativna potenca: $`\frac1{t+a}=(t+a)^{-1}`$, zato je njegov odvod $`-\frac1{(t+a)^2}`$. Za poljuben ulomek velja $`\left(\frac gh\right)' = \frac{g'h-gh'}{h^2}`$.

**Integral z mejama:** v zadnjem stolpcu poišči funkcijo F (nedoločeni integral), nato izračunaj konec minus začetek: $`\int_a^b f(t)\,dt=\left[F(t)\right]_a^b=F(b)-F(a)`$.

**Parcialni odvod:** $`u_x`$ pomeni, da odvajaš po x, y pa je pri tem navadno število. Za $`u=x^2y+3y`$ je $`u_x=2xy`$ in $`u_y=x^2+3`$. $`u_{xx}`$ pa pomeni, da po x odvajaš dvakrat.

**Opis krivulje s parametrom t** (**parametrizacija**). t je kot čas, z(t) pove, kje si v tem času.

| Krivulja | z(t) | dz |
|---|---|---|
| daljica od A do B | $`A+(B-A)t`$, t od 0 do 1 | $`(B-A)\,dt`$ |
| parabola y = f(x) | $`t+i\,f(t)`$, t od začetnega x do končnega x | $`(1+i f'(t))\,dt`$ |
| krožnica, središče $`z_0`$, polmer r, v nasprotni smeri urinega kazalca | $`z_0+re^{it}`$, t od 0 do 2π | $`ire^{it}\,dt`$ |

dz je majhen korak po krivulji: odvod funkcije z(t) krat dt.

### Zdaj ti, A do D

1. Zmnoži $`(3+2i)(1-4i)`$.
2. Deli $`\dfrac{3+i}{1-i}`$.
3. Reši $`z^2+iz+2=0`$.

<details><summary>Rešitve</summary>

1. $`3-12i+2i-8i^2 = 3-10i+8 = 11-10i`$.
2. $`\dfrac{(3+i)(1+i)}{1+1} = \dfrac{3+3i+i-1}{2} = \dfrac{2+4i}{2} = 1+2i`$.
3. Pod korenom: $`i^2-8=-9`$, zato $`z=\dfrac{-i\pm3i}{2}`$, kar da $`z_1=i`$ in $`z_2=-2i`$. Preizkus za $`z_1`$: $`-1-1+2=0`$.

</details>

### E. Parcialni ulomki

**V enem stavku:** en težek ulomek razdelimo na vsoto lahkih (**parcialni ulomki**), ker poznamo vrsto samo za lahke.

Primer:

```math
\frac{z+7}{z^2+2z-3}
```

1. **Razstavi imenovalec.** Ničli $`z^2+2z-3`$: $`\frac{-2\pm\sqrt{4+12}}{2}=\frac{-2\pm4}{2}`$, torej 1 in −3. Imenovalec = $`(z-1)(z+3)`$.
2. **Zapiši, kaj iščeš:** $`\dfrac{z+7}{(z-1)(z+3)} = \dfrac{A}{z-1}+\dfrac{B}{z+3}`$.
3. **Pomnoži s celim imenovalcem:** $`z+7 = A(z+3)+B(z-1)`$.
4. **Vstavi ničli, eno za drugo.** Vsaka izniči eno črko.
   - z = 1: 8 = 4A, torej A = 2.
   - z = −3: 4 = −4B, torej B = −1.

```math
\frac{z+7}{z^2+2z-3} = \frac{2}{z-1}-\frac{1}{z+3}
```

Hiter preizkus pri z = 0: levo −7/3, desno −2 − 1/3 = −7/3.

Stopnja je najvišja potenca: tu 1 v števcu in 2 v imenovalcu. Ta kratka pot deluje, kadar je stopnja števca manjša od stopnje imenovalca in so vse ničle različne.

### F. Geometrijska vrsta

**V enem stavku:** neskončna vsota, v kateri je vsak člen q-krat prejšnji, ima preprosto formulo (**geometrijska vrsta**), mi pa jo uporabimo v obratni smeri, da iz ulomka naredimo vsoto.

```math
\frac{1}{1-q} = 1+q+q^2+q^3+\dots = \sum_{n=0}^{\infty}q^n \qquad\text{samo če je } |q|<1
```

Poglej, kaj se zgodi pri q = 1/2: vsota 1 + 1/2 + 1/4 + 1/8 + … se vedno bolj bliža 2, in res je $`\frac{1}{1-1/2}=2`$. Pri q = 2 pa vsota 1 + 2 + 4 + … raste v neskončnost, zato formule ne smeš uporabiti.

Znak Σ pomeni »seštej«. n se začne pri 0 in šteje 0, 1, 2, …

**Trik:** imenovalec preoblikuj v »1 minus nekaj«. Ta nekaj je q.

```math
\frac{1}{1+3z} = \frac{1}{1-(-3z)} = \sum_{n=0}^{\infty}(-3z)^n = 1-3z+9z^2-\dots
```

Tu je q = −3z, zato to velja za $`|3z|<1`$, torej za $`|z|<1/3`$.

### Zdaj ti, E in F

1. Razdeli na parcialne ulomke $`\dfrac{5}{(z-1)(z+4)}`$.
2. Zapiši $`\dfrac{1}{1+2z}`$ kot vrsto. Za katere z velja?
3. Zapiši $`\dfrac{1}{2-z}`$ kot vrsto. Najprej izpostavi 2.

<details><summary>Rešitve</summary>

1. $`5=A(z+4)+B(z-1)`$. z = 1 da A = 1, z = −4 da B = −1. Rezultat $`\dfrac{1}{z-1}-\dfrac{1}{z+4}`$.
2. q = −2z. $`\sum(-2)^nz^n = 1-2z+4z^2-\dots`$, za $`|z|<1/2`$.
3. $`\dfrac{1}{2(1-z/2)} = \dfrac12\sum\left(\dfrac z2\right)^n = \sum\dfrac{z^n}{2^{n+1}}`$, za $`|z|<2`$.

</details>

**To znaš, ko:** brez gledanja deliš dve kompleksni števili, najdeš središče krožnice $`|z+2i|=3`$ (to je −2i) in zapišeš geometrijsko vrsto skupaj s pogojem.

---

## Korak 12: Kompleksne funkcije in enačbe

V [načrtu](PLAN.md#step-12-complex-functions-and-equations) ima ta korak dva seznama nalog, zato sta tu dve lekciji: 12a analitične funkcije in 12b enačbe.

### 12a. Analitične funkcije

**V enem stavku:** nekatere funkcije spremenljivke z imajo pravi odvod, druge ne, in to ugotoviš s štirimi parcialnimi odvodi. Vse v korakih 13 do 16 potrebuje tiste, ki ga imajo.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **odvedljiva** | differentiable | v tej točki ima odvod |
| **analitična** | analytic | odvedljiva v tej točki **in povsod blizu nje** |
| **zvezna** | continuous | brez skokov |
| **harmonična** | harmonic | $`u_{xx}+u_{yy}=0`$ |
| **utemeljite** | justify | zapiši razlog, sam odgovor ni dovolj |

**Ideja.** Kompleksna funkcija vzame eno število z = x + iy in vrne eno število. Rezultat razdeli na njegova dva dela:

```math
f(z) = u(x,y) + i\,v(x,y)
```

u je realni del, v je tisto, kar stoji ob i. Primer: $`z^2=(x+iy)^2 = x^2+2ixy-y^2`$, zato je $`u=x^2-y^2`$ in $`v=2xy`$.

Na premici se točki lahko približaš z dveh strani in odvod mora biti z obeh enak. V ravnini se ji lahko približaš iz **vsake smeri**. To je veliko strožja zahteva. Če primerjaš približevanje vzdolž x in vzdolž y, dobiš dva pogoja, **Cauchy-Riemannovi enačbi**:

```math
u_x = v_y \qquad\text{in}\qquad u_y = -v_x
```

Če sta u in v gladki (na primer polinoma), je f odvedljiva natanko v točkah, kjer veljata **obe**.

```
obe veljata povsod                 -> analitična povsod
obe veljata le v točki/na premici  -> tam odvedljiva, analitična NIKJER
                                      (okrog točk ni prostora)
nikoli obe v isti točki            -> nikjer odvedljiva
```

**Reši z mano 1: zelo lahko.** Ali sta $`f=z^2`$ in $`g=\bar z`$ analitični?

| | u | v | $`u_x = v_y`$? | $`u_y = -v_x`$? | Rezultat |
|---|---|---|---|---|---|
| $`z^2`$ | x² − y² | 2xy | 2x = 2x, da | −2y = −2y, da | povsod analitična |
| $`\bar z`$ | x | −y | 1 = −1, nikoli | 0 = 0, da | nikjer odvedljiva |

**Reši z mano 2: izpitna raven.** To je `2024_2 no. 2`, stran 1, 15 točk: kaj lahko poveš o zveznosti, odvedljivosti in analitičnosti funkcije

```math
f(z) = 9x^2+11x+y^2 - i(11y+4xy)
```

1. **Preberi u in v.** $`u=9x^2+11x+y^2`$. v je vse, kar stoji ob i, **skupaj z minusom**: $`v=-11y-4xy`$.
2. **Zveznost.** u in v sta polinoma (samo potence x in y, ki jih množiš in seštevaš), ti pa so povsod zvezni. Zato je f povsod zvezna.
3. **Štirje odvodi.**
   - $`u_x = 18x+11`$ (y miruje)
   - $`u_y = 2y`$ (x miruje)
   - $`v_x = -4y`$
   - $`v_y = -11-4x`$
4. **Prva enačba** $`u_x=v_y`$: $`18x+11=-11-4x`$, torej $`22x=-22`$ in $`x=-1`$.
5. **Druga enačba** $`u_y=-v_x`$: $`2y=4y`$, torej $`y=0`$.
6. **Sklep z besedami.** Obe veljata samo v eni točki, z = −1. Zato je f **odvedljiva samo v z = −1**. Okrog −1 ni nobenega kroga, še tako majhnega, na katerem bi enačbi veljali, zato f **ni analitična nikjer**.

Točko 6 zapiši s celim stavkom. To je tisti del »utemeljite«.

**Še eno orodje: poišči f, če poznaš u.** Tu je $`u=x^2-y^2+2x`$.

1. **Je u harmonična?** $`u_{xx}=2`$, $`u_{yy}=-2`$, vsota je 0. V redu, f obstaja. Če vsota ni 0, se ustavi: u ne more biti realni del analitične funkcije.
2. **Uporabi** $`v_y=u_x=2x+2`$. Integriraj po y, x miruje: $`v=2xy+2y+C(x)`$. V »konstanti« je lahko še vedno x.
3. **Uporabi** $`v_x=-u_y=2y`$. Iz točke 2 dobiš $`v_x=2y+C'(x)`$. Zato je $`C'(x)=0`$ in C je realno število. Vzemi C = 0.
4. **Zapiši s spremenljivko z:** v $`u+iv`$ vstavi y = 0 in x = z. Iz u nastane $`z^2+2z`$, iz v nastane 0, zato je $`f=z^2+2z`$. Splošni odgovor je $`f=z^2+2z+iC`$.

**Zdaj ti**

1. Ali je $`f = 2xy + i(y^2-x^2)`$ analitična?
2. Ali je $`u=x^2+y^2`$ lahko realni del analitične funkcije?
3. $`u=x^3-3xy^2`$. Poišči v in nato f(z).

<details><summary>Rešitve</summary>

1. $`u_x=2y=v_y`$. $`u_y=2x`$ in $`-v_x=-(-2x)=2x`$. Obe veljata vedno, zato je povsod analitična. (Vstavi y = 0, x = z: to je $`-iz^2`$.)
2. $`u_{xx}+u_{yy}=2+2=4\ne0`$. Ne.
3. $`v_y=u_x=3x^2-3y^2`$, zato $`v=3x^2y-y^3+C(x)`$. $`v_x=6xy+C'`$ mora biti enako $`-u_y=6xy`$, zato $`C'=0`$. $`f=z^3`$ (plus imaginarna konstanta iC).

</details>

**Se zatakne?**

- V funkciji v manjka minus. V $`-i(11y+4xy)`$ minus velja za oba člena.
- Na listu piše $`u_y=v_x`$. Druga enačba ima minus.
- Na listu piše »analitična v z = −1«. Za analitičnost ena točka nikoli ni dovolj.

### 12b. Enačbe s sin z in cos z

**V enem stavku:** pri kompleksnih številih je $`\sin z`$ lahko tudi 8i ali 100, z pa najdeš tako, da enačbo prevedeš na kvadratno.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **rešite enačbo** | solve the equation | poišči **vse** z |
| **substitucija, nova spremenljivka** | substitution | kratka črka namesto dolgega izraza |
| **logaritem** | logarithm | potenca števila e, ki da dano število. Na teh izpitih `log` pomeni logaritem z osnovo e, torej isto kot ln |

**Ideja.** Obe funkciji sta sestavljeni iz $`e^{iz}`$ (P21 (2026), str. 22):

```math
\sin z = \frac{e^{iz}-e^{-iz}}{2i},\qquad \cos z = \frac{e^{iz}+e^{-iz}}{2}
```

Označi $`w=e^{iz}`$. Potem je $`e^{-iz}=\frac1w`$ in v enačbi ostane samo w.

Na koncu imaš $`e^{iz}=w`$, kjer w že poznaš. Zapiši w kot velikost krat smer, $`w=|w|e^{i\arg w}`$. Tudi velikost je potenca števila e, $`|w|=e^{\log|w|}`$, eksponenti pa se seštevajo. Zato mora biti eksponent

```math
iz = \log|w| + i(\arg w+2k\pi),\quad k\in\mathbb Z
```

$`2k\pi`$ je zraven zato, ker kot ni en sam. Deli z i (spomni se: $`\frac1i=-i`$):

```math
z = \arg w + 2k\pi - i\log|w|
```

**Reši z mano 1: zelo lahko.** Reši $`e^{iz}=-3`$.

1. w = −3. Velikost 3, kot π (kaže v levo).
2. $`iz=\log3+i(\pi+2k\pi)`$.
3. Deli z i: $`z=\pi+2k\pi-i\log3`$, k ∈ ℤ.

**Reši z mano 2: izpitna raven.** To je `K2 2025 no. 2`, stran 1, 15 točk: reši $`4\sin z+3i=0`$.

1. **Vstavi formulo:** $`4\cdot\dfrac{w-\frac1w}{2i}+3i=0`$.
2. **Uredi konstanto:** $`\dfrac4{2i}=\dfrac2i`$. Zato $`\dfrac2i\left(w-\dfrac1w\right)=-3i`$.
3. **Pomnoži z i:** desna stran je $`-3i\cdot i=+3`$. Zato $`2\left(w-\dfrac1w\right)=3`$.
4. **Pomnoži z w:** $`2w^2-2=3w`$, torej $`2w^2-3w-2=0`$.
5. **Reši:** $`w=\dfrac{3\pm\sqrt{9+16}}{4}=\dfrac{3\pm5}{4}`$, torej $`w_1=-\dfrac12`$ in $`w_2=2`$.
6. **Prvi w.** $`w_1=-\frac12`$: velikost ½, kot π. Velja $`\log\frac12=-\log2`$, ker je $`e^{-\log2}=\frac1{e^{\log2}}=\frac12`$. Zato

```math
z_1 = \pi+2k\pi-i\log\tfrac12 = \pi+2k\pi+i\log2
```

7. **Drugi w.** $`w_2=2`$: velikost 2, kot 0. Zato

```math
z_2 = 2k\pi-i\log2
```

8. **Zapiši obe rešitvi, pri obeh dodaj k ∈ ℤ.**

**Preveri eno** (30 sekund): pri $`z=-i\log2`$ je $`e^{iz}=e^{\log2}=2`$ in $`e^{-iz}=\frac12`$. Zato je $`\sin z=\dfrac{2-\frac12}{2i}=\dfrac{3}{4i}=-\dfrac34i`$ in $`4\sin z+3i=-3i+3i=0`$.

**Zdaj ti**

1. Reši $`e^{iz}=5`$.
2. Reši $`e^{iz}=-2i`$.
3. Reši $`\cos z=-\dfrac53`$.

<details><summary>Rešitve</summary>

1. Velikost 5, kot 0: $`z=2k\pi-i\log5`$.
2. Velikost 2, kot −π/2: $`z=-\dfrac\pi2+2k\pi-i\log2`$.
3. $`w+\dfrac1w=-\dfrac{10}3`$, zato $`3w^2+10w+3=0`$. Pod korenom je 100 − 36 = 64. $`w=\dfrac{-10\pm8}{6}`$, torej −1/3 in −3. Oba imata kot π. $`z=\pi+2k\pi+i\log3`$ in $`z=\pi+2k\pi-i\log3`$.

</details>

**Se zatakne?**

- $`\log`$ negativnega števila: v logaritem daj njegovo velikost, minus pa upoštevaj v kotu kot π.
- $`\log\frac ab=-\log\frac ba`$. Zato je tvoj odgovor lahko videti drugače kot v rešitvah, pa je vseeno enak.
- $`-3i\cdot i`$ je +3, ne −3.
- Manjka $`2k\pi`$ ali pa je zapisan samo pri eni od obeh rešitev.

**Korak znaš, ko:** enačbo $`\sin z=\frac{8i}{15}`$ rešiš v manj kot 10 minutah, z obema rešitvama in z $`2k\pi`$.

**Naprej**

1. Preglej P20, str. 7–9 in 12–14 (analitičnost, Cauchy-Riemann), P21 (2020), str. 3 (harmonične funkcije), P21 (2026), str. 4–12 in 22–30 (e^z, sin, cos, log).
2. Jedro, analitičnost: [`2018_2 no. 1`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_2.pdf>) (str. 1, 10 točk), [`2024_2 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2024_2.pdf>) (str. 1, 15 točk) (še enkrat, brez gledanja), [`K2 2019 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2019_2.pdf>) (str. 1, 15 točk).
3. Jedro, enačbe: [`K2 2025 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2025_2.pdf>) (str. 1, 15 točk) (še enkrat, brez gledanja), [`2026_1 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) (str. 3, 30 točk) samo del a), [`2017_2 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2017_2.pdf>) (str. 4).
4. Ostale naloge z [obeh seznamov](PLAN.md#step-12-complex-functions-and-equations) naredi, če ti ostane čas.

---

## Korak 13: Kompleksni integrali

**V enem stavku:** greš po krivulji v ravnini in seštevaš f(z) krat vsak majhen korak dz. To je na izpitu skoraj vsako leto, pogosto s parabolo.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **integral po krivulji C** | integral along a curve C | seštej $`f(z)\,dz`$ vzdolž C |
| **sklenjena (zaključena) krivulja** | closed curve | konča se tam, kjer se začne. Znak ∮ |
| **pozitivna smer** | positive direction | nasprotna smer urinega kazalca, notranjost je na tvoji levi |
| **singularna točka, singularnost** | singular point, singularity | tukaj: točka, v kateri je imenovalec ulomka 0 |
| **nedoločeni integral, primitivna funkcija** | antiderivative | funkcija F, za katero je $`F'=f`$, na primer $`\frac{z^2}2`$ za z |
| **Cauchyjeva (integralska) formula** | Cauchy formula | bližnjica, kadar je znotraj ena singularnost |

**Ideja.** Najprej poglej dvoje: ali je v funkciji $`\bar z`$ in ali je krivulja sklenjena?

```mermaid
flowchart TD
    A{"Je v funkciji z-konjugirano, |z| ali Re z?"} -->|da| B["Parametriziraj: vstavi z(t) in dz"]
    A -->|ne| C{"Je krivulja sklenjena?"}
    C -->|ne in blizu ni singularnosti| D["Nedoločeni integral: konec minus začetek"]
    C -->|da| E{"Je znotraj singularnost?"}
    E -->|nobene| F["Rezultat je 0"]
    E -->|ena ali več| G["Cauchyjeva formula ali residui iz koraka 14"]
```

**Parametrizacija vedno deluje.** Iz kompleksnega integrala naredi navaden integral po t (start je začetek krivulje, end njen konec):

```math
\int_C f(z)\,dz = \int_{t_{start}}^{t_{end}} f(z(t))\,z'(t)\,dt
```

**Zakaj so analitične funkcije lažje.** Pri njih štejeta samo začetek in konec, ne pa pot, če le med potema ni singularnosti. Če torej končaš tam, kjer se pot začne, je rezultat 0. To je **Cauchyjev izrek** (P22, str. 7). Zanj mora biti f analitična na krivulji in povsod znotraj nje.

**Zakaj ena slaba točka da 2πi.** Pojdi okrog $`z_0`$ po krožnici: $`z=z_0+re^{it}`$, $`dz=ire^{it}dt`$. Potem je

```math
\oint\frac{dz}{z-z_0} = \int_0^{2\pi}\frac{ire^{it}}{re^{it}}\,dt = \int_0^{2\pi}i\,dt = 2\pi i
```

Polmer se pokrajša, zato vsaka velikost krožnice da isto. Če je v števcu lepa funkcija g, šteje samo njena vrednost v slabi točki:

```math
\oint_C\frac{g(z)}{z-z_0}\,dz = 2\pi i\,g(z_0)\qquad z_0\text{ znotraj C, pozitivna smer, g analitična na C in znotraj}
```

**Reši z mano 1: zelo lahko.** Integriraj $`\bar z`$ in nato z po daljici od 0 do 1 + i.

1. Daljica: $`z=(1+i)t`$, t od 0 do 1. Zato $`dz=(1+i)\,dt`$ in $`\bar z=(1-i)t`$.
2. $`\int\bar z\,dz=\int_0^1(1-i)t\,(1+i)\,dt`$.
3. $`(1-i)(1+i)=1-i^2=2`$, zato dobiš $`\int_0^12t\,dt=\left[t^2\right]_0^1=1`$.
4. Pri z ni črtice, zato uporabi nedoločeni integral: $`\left[\dfrac{z^2}{2}\right]_0^{1+i}=\dfrac{(1+i)^2}{2}=\dfrac{1+2i-1}{2}=i`$.

**Reši z mano 2: izpitna raven.** To je `2026_4 no. 2`, stran 1, 15 točk: izračunaj $`\int_C(z+2\bar z)\,dz`$, kjer je C del parabole $`y=3x^2`$ od $`z_1=1+3i`$ do $`z_2=-1+3i`$.

1. **Izberi postopek.** V funkciji je $`\bar z`$, zato parametriziraj.
2. **Parametriziraj.** x = t, y = 3t²:
   - $`z=t+3it^2`$
   - $`\bar z=t-3it^2`$
   - $`dz=(1+6it)\,dt`$
3. **Meji.** Začetek je pri x = 1, konec pri x = −1. Zato gre t od **1 do −1**. Ne obračaj mej.
4. **Funkcija.** $`z+2\bar z=t+3it^2+2t-6it^2=3t-3it^2`$.
5. **Zmnoži.**

```math
(3t-3it^2)(1+6it) = 3t+18it^2-3it^2-18i^2t^3 = 3t+15it^2+18t^3
```

6. **Integriraj vsako potenco posebej.** i je konstanta.

```math
\int_1^{-1}(18t^3+15it^2+3t)\,dt = \left[\tfrac92t^4+5it^3+\tfrac32t^2\right]_1^{-1}
```

7. **Konec minus začetek.**
   - pri t = −1: $`\frac92-5i+\frac32=6-5i`$
   - pri t = 1: $`\frac92+5i+\frac32=6+5i`$
   - razlika: $`(6-5i)-(6+5i)=-10i`$

**Rezultat: −10i.**

**Reši z mano 3: Cauchyjeva formula.** Izračunaj $`\displaystyle\oint_{|z-2|=2}\frac{z}{z^2-1}\,dz`$ v pozitivni smeri.

1. **Singularnosti:** $`z^2-1=(z-1)(z+1)=0`$ pri 1 in −1.
2. **Kateri sta znotraj?** Središče 2, polmer 2. Točka 1 je od središča 2 oddaljena 1, to je manj kot 2: **znotraj**. Točka −1 je od središča 2 oddaljena 3: **zunaj**.
3. **V g daj vse, kar znotraj ne dela težav:** $`\dfrac{z}{(z-1)(z+1)}=\dfrac{g(z)}{z-1}`$, kjer je $`g(z)=\dfrac{z}{z+1}`$.
4. $`g(1)=\frac12`$. Rezultat $`2\pi i\cdot\frac12=\pi i`$.

**Zdaj ti**

1. $`\int_C\bar z\,dz`$ po daljici od 0 do 2 + i.
2. $`\int_C\bar z\,dz`$ po paraboli y = x² od 0 do 2 + 4i.
3. $`\displaystyle\oint_{|z|=1}\frac{e^z}{z-5}\,dz`$ in $`\displaystyle\oint_{|z|=1}\frac{z+3}{z(z-2)}\,dz`$, pozitivna smer.

<details><summary>Rešitve</summary>

1. $`z=(2+i)t`$, $`\bar z=(2-i)t`$, $`dz=(2+i)dt`$. $`(2-i)(2+i)=5`$, zato $`\int_0^15t\,dt=\dfrac52`$.
2. $`(t-it^2)(1+2it)=t+2t^3+it^2`$, t od 0 do 2: $`\left[\dfrac{t^2}2+\dfrac{t^4}2+\dfrac{it^3}3\right]_0^2=2+8+\dfrac83i=10+\dfrac83i`$.
3. Prvi: 5 je zunaj, zato je rezultat 0. Drugi: znotraj je samo 0, $`g=\dfrac{z+3}{z-2}`$, $`g(0)=-\dfrac32`$, rezultat $`-3\pi i`$.

</details>

**Se zatakne?**

- z(t) je vstavljen, $`z'(t)`$ pa manjka. dz nikoli ni samo dt, razen na realni osi.
- Meji sta obrnjeni tako, da je manjše število spodaj. O mejah odloča smer krivulje.
- Uporabljeno je pravilo »sklenjena, torej 0«, v funkciji pa je $`\bar z`$. $`\bar z`$ ni analitična, zato to pravilo zanjo ne velja. Na primer $`\oint_{|z|=2}\bar z\,dz=8\pi i`$ (to je 2i krat ploščina 4π).
- Uporabljena je Cauchyjeva formula, znotraj krivulje pa je ostala še druga singularnost.

**Korak znaš, ko:** nalogo s parabolo rešiš v 10 minutah ter so meji in predznaki pravilni.

**Naprej**

1. Preglej P22, str. 3 in 6–9, ter P23, str. 4–5.
2. Jedro: [`K2 2025 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2025_2.pdf>) (str. 2, 15 točk), [`2026_4 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_4.pdf>) (str. 1, 15 točk) (še enkrat, brez gledanja), [`2025_4 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_4.pdf>) (str. 1, 15 točk).
3. Ostale naloge s [seznama](PLAN.md#step-13-complex-integrals) naredi, če ti ostane čas.

---

## Korak 14: Laurentova vrsta in residui

Spet sta tu dve lekciji: v 14a funkcijo zapišeš kot vrsto, v 14b pa z enim številom iz te vrste računaš integrale. Potrebuješ parcialne ulomke in geometrijsko vrsto iz poglavja [Pred korakom 12, E in F](#e-partial-fractions).

### 14a. Laurentova vrsta

**V enem stavku:** ulomek zapišeš kot neskončno vsoto potenc števila z, pri čemer so dovoljene tudi negativne potence, na primer 1/z.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **razvijte v Laurentovo vrsto** | expand into a Laurent series | zapiši f kot vsoto členov $`a_nz^n`$, n je lahko negativen |
| **kolobar** | ring | območje med dvema krožnicama, na primer 1 < \|z\| < 2 |
| **konvergira na** | converges on | za te z da neskončna vsota eno končno število |
| **parcialni ulomki** | partial fractions | en ulomek razdeliš na več lahkih |

**Ideja.** Geometrijska vrsta potrebuje |q| < 1. Zato sta za $`\dfrac{1}{z+a}`$ dve poti, območje pa ti pove, katera je prava:

| Kje si | Izpostavi | Dobiš | q |
|---|---|---|---|
| \|z\| manjši od \|a\| | število a | $`\dfrac1a\cdot\dfrac{1}{1+z/a}`$ | −z/a |
| \|z\| večji od \|a\| | z | $`\dfrac1z\cdot\dfrac{1}{1+a/z}`$ | −a/z |

Pravilo z besedami: **izpostavi večjega.** Kar ostane, je potem majhno, in q mora biti majhen.

**Reši z mano 1: zelo lahko.** Zapiši $`\dfrac{1}{z+2}`$ kot vrsto, enkrat za |z| < 2 in enkrat za |z| > 2.

Za |z| < 2 je večje število 2, zato izpostavi 2:

```math
\frac{1}{z+2} = \frac12\cdot\frac{1}{1-\left(-\frac z2\right)} = \frac12\sum_{n=0}^\infty\left(-\frac z2\right)^n = \frac12-\frac z4+\frac{z^2}{8}-\dots
```

Za |z| > 2 je večji z, zato izpostavi z:

```math
\frac{1}{z+2} = \frac1z\cdot\frac{1}{1-\left(-\frac2z\right)} = \frac1z\sum_{n=0}^\infty\left(-\frac2z\right)^n = \frac1z-\frac{2}{z^2}+\frac{4}{z^3}-\dots
```

Ista funkcija, dve različni vsoti, vsaka za svoje območje. To je povsem običajno.

**Reši z mano 2: izpitna raven.** To je `2025_1 no. 2`, stran 1, 15 točk: razvij

```math
f(z)=\frac{5z-1}{z^2-z-2}
```

v Laurentovo vrsto na kolobarju 1 < |z| < 2. Utemelji še, koliko je residuum funkcije f v $`z_0=0`$. (Residuum je tema lekcije 14b. Za zdaj: to je število pred $`\frac1z`$ v vrsti, ki velja tik ob 0.)

1. **Razstavi:** ničli $`z^2-z-2`$ sta $`\frac{1\pm\sqrt{1+8}}2=\frac{1\pm3}2`$, torej 2 in −1. Imenovalec = $`(z-2)(z+1)`$.
2. **Parcialni ulomki:** $`5z-1=A(z+1)+B(z-2)`$. z = 2: 9 = 3A, A = 3. z = −1: −6 = −3B, B = 2.

```math
f(z)=\frac{3}{z-2}+\frac{2}{z+1}
```

3. **Nariši kolobar** in z njim primerjaj vsak ulomek:

```
0 ----1==kolobar===2----    |z|
      ^            ^
   z+1: |z| > 1    z-2: |z| < 2
   izpostavi z     izpostavi število -2
```

4. **Prvi ulomek** (|z| < 2, večje je število):

```math
\frac{3}{z-2}=\frac{3}{-2\left(1-\frac z2\right)}=-\frac32\sum_{n=0}^\infty\left(\frac z2\right)^n=-\sum_{n=0}^\infty\frac{3z^n}{2^{n+1}}
```

5. **Drugi ulomek** (|z| > 1, večji je z):

```math
\frac{2}{z+1}=\frac{2}{z\left(1-\left(-\frac1z\right)\right)}=\frac2z\sum_{n=0}^\infty\left(-\frac1z\right)^n=\sum_{n=0}^\infty\frac{2(-1)^n}{z^{n+1}}
```

6. **Seštej:**

```math
f(z)=\sum_{n=0}^\infty\frac{2(-1)^n}{z^{n+1}}-\sum_{n=0}^\infty\frac{3z^n}{2^{n+1}}
```

7. **Vprašanje, ki je past.** Residuum v 0 je **0**, ker 0 ni singularnost funkcije f: vanjo lahko vstaviš z = 0 in dobiš 1/2. Člen 2/z v naši vrsti ne šteje, ker ta vrsta velja na kolobarju, ne pa tik ob 0.

### 14b. Residui

**V enem stavku:** residuum je edino število, ki ostane od singularnosti, ko greš enkrat okrog nje, integral po sklenjeni krivulji pa je 2πi krat vsota teh števil.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **residuum** | residue | koeficient pri $`\frac{1}{z-z_0}`$ v vrsti **tik ob** $`z_0`$ |
| **odpravljiva singularnost** | removable singularity | negativnih potenc sploh ni, residuum je 0 |
| **pol n-te stopnje (n-tega reda)** | pole of order n | najnižja potenca je $`\frac{1}{(z-z_0)^n}`$. Pri stopnji 1 rečemo enostavni pol (**pol prve stopnje**) |
| **bistvena singularnost** | essential singularity | negativnih potenc je neskončno mnogo |
| **izrek o residuih** | residue theorem | formula spodaj |

**Ideja.** Vrsto okrog 0 integriraj člen za členom. Vsaka potenca $`z^n`$ ima nedoločeni integral in da po sklenjeni krivulji 0. Izjema je $`\frac1z`$, ki da 2πi (to poznaš iz koraka 13). Zato ostane samo koeficient pri 1/z. Za sklenjeno krivuljo C v pozitivni smeri sešteješ residue singularnosti **znotraj** C, in samo teh:

```math
\oint_C f(z)\,dz = 2\pi i\sum \text{res}
```

**Kako dobiš residuum.** Najprej povej, kakšnega tipa je točka, nato izberi:

| Tip točke | Naredi to |
|---|---|
| enostavni pol (stopnja 1), ulomek znaš razstaviti | pokrij (pokrajšaj) faktor $`z-z_0`$ in v ostanek vstavi $`z_0`$ |
| enostavni pol ulomka $`\frac{g}{h}`$ (g števec, h imenovalec), imenovalca ne znaš razstaviti | $`\dfrac{g(z_0)}{h'(z_0)}`$ |
| pol n-te stopnje | pomnoži z $`(z-z_0)^n`$, odvajaj (n − 1)-krat, vstavi $`z_0`$, deli z (n − 1)! |
| imaš vrsto tik ob $`z_0`$ | preberi koeficient pri $`\frac1{z-z_0}`$ |

Znak ! (fakulteta) pomeni, da množiš navzdol: 3! = 3·2·1 = 6.

**Reši z mano 1: zelo lahko.** Izračunaj $`\displaystyle\oint_{|z|=1}\frac{dz}{z(z+2)}`$.

1. Singularnosti: 0 in −2, obe sta enostavna pola. Znotraj |z| = 1 je samo 0.
2. Pokrij faktor z in vstavi 0: $`\text{res}_{z=0}=\dfrac{1}{0+2}=\dfrac12`$.
3. Rezultat $`2\pi i\cdot\frac12=\pi i`$.

Znotraj večje krožnice |z| = 3 sta obe točki. Pri −2: pokrij (z + 2), vstavi −2: $`-\frac12`$. Vsota je 0, zato je ta integral 0.

**Reši z mano 2: izpitna raven.** To je `2025_3 no. 5`, stran 3, 30 točk.

```math
f(z)=\frac{3}{z^4(z+3)}
```

**(a) Kje je f analitična?** Povsod razen tam, kjer je imenovalec 0: povsod razen v z = 0 in z = −3.

**(b) Vrsta na 0 < |z| < 3, nato na |z| > 3, in tip singularnosti v točki 0.** $`\frac1{z^4}`$ pusti pri miru, ker je že potenca števila z. Ukvarjaj se samo z $`\frac{3}{z+3}`$.

Območje 0 < |z| < 3 (krog okrog 0 brez same točke 0), izpostavi 3:

```math
f=\frac1{z^4}\cdot\frac{3}{3\left(1+\frac z3\right)}=\frac1{z^4}\sum_{n=0}^\infty\left(-\frac z3\right)^n=\sum_{n=0}^\infty\frac{(-1)^n}{3^n}z^{n-4}
```

Območje |z| > 3, izpostavi z:

```math
f=\frac1{z^4}\cdot\frac{3}{z\left(1+\frac3z\right)}=\frac{3}{z^5}\sum_{n=0}^\infty\left(-\frac3z\right)^n=\sum_{n=0}^\infty\frac{(-1)^n3^{n+1}}{z^{n+5}}
```

Tip singularnosti prebereš iz **prve** vrste, ker ta velja tik ob 0. Njena najnižja potenca je $`z^{-4}`$, zato je 0 **pol stopnje 4**.

**(c) Residuum v 0.** V prvi vrsti potrebujemo $`z^{n-4}=z^{-1}`$, torej n = 3:

```math
\text{res}_{z=0}f=\frac{(-1)^3}{3^3}=-\frac1{27}
```

V drugi vrsti člena 1/z sploh ni. Iz nje bi se zdelo, da je residuum 0, to pa je **narobe**, ker ta vrsta ne velja tik ob 0.

Še enkrat isto s formulo za stopnjo 4. Trije zaporedni odvodi funkcije $`3(z+3)^{-1}`$ so $`-3(z+3)^{-2}`$, $`6(z+3)^{-3}`$, $`-18(z+3)^{-4}`$. Zato: $`\dfrac1{3!}\left(\dfrac{3}{z+3}\right)'''=\dfrac16\cdot\dfrac{-18}{(z+3)^4}`$, in pri z = 0 je to $`-\dfrac{3}{81}=-\dfrac1{27}`$. Isto število.

**(d) Integral funkcije f po krožnici |z + 4| = 2 v pozitivni smeri.**

1. Središče −4, polmer 2.
2. Razdalja od −4 do −3 je 1: **znotraj**. Razdalja od −4 do 0 je 4: **zunaj**.

```
   -6    -5    -4    -3    -2    -1     0
----(-----+-----c-----x-----)-----+-----x----
           središče  znotraj          zunaj
```

3. −3 je enostavni pol. Pokrij (z + 3): $`\text{res}=\dfrac{3}{(-3)^4}=\dfrac{3}{81}=\dfrac1{27}`$.
4. Rezultat $`2\pi i\cdot\dfrac1{27}=\dfrac{2\pi i}{27}`$.

**Reši z mano 3: sin z v imenovalcu.** V 12b je rešena enačba $`4\sin z+3i=0`$. Zdaj izračunaj

```math
\oint_{|z+i|=1}\frac{dz}{4\sin z+3i}
```

1. **Singularnosti** = rešitve enačbe: $`\pi+2k\pi+i\log2`$ in $`2k\pi-i\log2`$.
2. **Kaj je znotraj?** Središče −i, polmer 1. log 2 je med 0 in 1 (ker je $`e^0=1`$ in $`e^1\approx2{,}7`$). Zato $`-i\log2`$ leži med 0 in −i, torej **znotraj**. Pri vseh drugih je realni del od 0 oddaljen vsaj za π, zato je njihova razdalja do −i večja od 1: **zunaj**.
3. **Residuum z $`g/h'`$:** g = 1, $`h'=4\cos z`$. Pri $`z=-i\log2`$ že veš, da je $`e^{iz}=2`$ in $`e^{-iz}=\frac12`$, zato je $`\cos z=\dfrac{2+\frac12}2=\dfrac54`$ in $`h'=5`$. Residuum je $`\frac15`$.
4. Rezultat $`\dfrac{2\pi i}5`$.

Tako sta sestavljeni nalogi `2026_1 no. 5` (30 točk) in `K2 2022 no. 6`: del a) je enačba, del b) takšen integral.

**Zdaj ti**

1. Razvij $`\dfrac{1}{z-3}`$ za |z| < 3 in za |z| > 3.
2. $`f=\dfrac{3z}{(z-1)(z+2)}`$: razvij na 1 < |z| < 2, nato izračunaj $`\oint_{|z|=3}f\,dz`$.
3. $`f=\dfrac{1}{z^2(z-1)}`$: oba residua, nato $`\oint f\,dz`$ po |z| = 2 in po |z| = ½.

Vse krivulje imajo pozitivno smer.

<details><summary>Rešitve</summary>

1. |z| < 3: $`-\dfrac13\sum\left(\dfrac z3\right)^n=-\sum\dfrac{z^n}{3^{n+1}}`$. |z| > 3: $`\dfrac1z\sum\left(\dfrac3z\right)^n=\sum\dfrac{3^n}{z^{n+1}}`$.
2. $`f=\dfrac{1}{z-1}+\dfrac{2}{z+2}`$. Vrsta: $`\sum\dfrac{1}{z^{n+1}}+\sum\dfrac{(-1)^nz^n}{2^n}`$. Obe točki sta znotraj |z| = 3, residua sta 1 in 2, rezultat $`6\pi i`$.
3. Pri 1: $`\dfrac1{1^2}=1`$. Pri 0, stopnja 2: $`\left(\dfrac1{z-1}\right)'=-\dfrac1{(z-1)^2}`$, pri 0 je to −1. Pri |z| = 2 je vsota residuov 0, zato je integral 0. Pri |z| = ½ je znotraj samo 0: $`-2\pi i`$.

</details>

**Se zatakne?**

- Če v $`z-2`$ izpostaviš število, dobiš $`-2(1-\frac z2)`$. Minus spredaj se pogosto izgubi.
- Residuum je prebran iz vrste za velik |z|. Vzemi tisto, pri kateri se območje začne z 0 <.
- Upoštevane so vse singularnosti. Vedno najprej nariši krožnico.
- Pri polu n-te stopnje odvajaš (n − 1)-krat, ne n-krat.

**Korak znaš, ko:** na glas razložiš, zakaj sta vrsti v `2025_3 no. 5` različni in katera da residuum.

**Naprej**

1. Preglej P24, str. 6–10 (znane vrste, Laurentova vrsta, residuum), in P25, str. 2–8 (tipi singularnosti, formule, izrek).
2. Jedro, vrste: [`2025_1 no. 2`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_1.pdf>) (str. 1, 15 točk) (še enkrat, brez gledanja), [`2018_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2018_1.pdf>) (str. 2, 10 točk), [`2023_4 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2023_4.pdf>) (str. 2, 20 točk).
3. Jedro, integrali: [`2025_3 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_3.pdf>) (str. 3, 30 točk) (še enkrat, brez gledanja), [`2026_1 no. 5`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>) (str. 3, 30 točk) zdaj del b), [`K2 2022 no. 6`](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2022_2.pdf>) (str. 3).
4. Ostale naloge z [obeh seznamov](PLAN.md#step-14-laurent-series-and-residues) naredi, če ti ostane čas.

---

## Korak 15: Realni integrali z residui

**V enem stavku:** nekatere navadne integrale z x je težko izračunati na roke, če pa jih vidiš kot pot po sklenjeni krivulji v kompleksni ravnini, ti odgovor da en sam residuum.

Te naloge so nove: v starih izpitih, ki jih imamo, se pojavljajo od leta 2025. Zato so za vajo samo tri in se splača postopek dobro znati.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **realni integral** | real integral | navaden integral z x |
| **enotska krožnica** | unit circle | \|z\| = 1 |
| **zgornja polravnina** | upper half plane | vsi z, ki imajo imaginarni del večji od 0 |
| **soda funkcija** | even function | f(−x) = f(x), graf je zrcalen glede na os y |

Tipa sta dva. Poglej meji: **0 do 2π** je tip 1, **neskončno** je tip 2.

### Tip 1: cos ali sin, od 0 do 2π

**Ideja.** Ko gre x od 0 do 2π, gre točka $`z=e^{ix}`$ enkrat po enotski krožnici. Ker je $`e^{-ix}=\frac1z`$, lahko s formulama za cos in sin iz 12b x povsod zamenjaš s spremenljivko z:

```math
\cos x=\frac{z+\frac1z}{2},\qquad \sin x=\frac{z-\frac1z}{2i},\qquad dx=\frac{dz}{iz}
```

Zadnja pride od tod: $`dz=ie^{ix}dx=iz\,dx`$, zato je $`dx=\dfrac{dz}{iz}`$. Ta z v imenovalcu ti pomaga, ker odpravi $`\frac1z`$.

**Reši z mano 1: lahka števila.** $`\displaystyle\int_0^{2\pi}\frac{dx}{17+8\cos x}`$

1. **Zamenjaj:** $`8\cos x=4z+\dfrac4z`$.
2. **Pomnoži s tistim z, ki pride iz dx:** $`z\left(17+4z+\dfrac4z\right)=4z^2+17z+4`$. Integral je zato

```math
\frac1i\oint_{|z|=1}\frac{dz}{4z^2+17z+4}
```

3. **Ničli:** $`z=\dfrac{-17\pm\sqrt{289-64}}8=\dfrac{-17\pm15}8`$, torej $`-\frac14`$ in −4.
4. **Razstavi, s 4 spredaj:** $`4\left(z+\frac14\right)(z+4)`$.
5. **Znotraj |z| = 1** je samo $`-\frac14`$. Residuum v tej točki: $`\dfrac{1}{4\left(-\frac14+4\right)}=\dfrac1{-1+16}=\dfrac1{15}`$.
6. **Rezultat:** $`\dfrac1i\cdot2\pi i\cdot\dfrac1{15}=\dfrac{2\pi}{15}`$. Števila i ni več, rezultat je pozitiven, torej je v redu.

**Reši z mano 2: izpitna raven.** To je `2025_4 no. 3`, stran 2, 15 točk: z izrekom o residuih izračunaj $`\displaystyle\int_0^{2\pi}\frac{dx}{2+\cos x}`$.

1. **Zamenjaj:** $`\displaystyle\oint_{|z|=1}\frac{1}{2+\frac{z+1/z}{2}}\cdot\frac{dz}{iz}`$.
2. **Imenovalec pomnoži z z:** $`z\left(2+\dfrac z2+\dfrac1{2z}\right)=2z+\dfrac{z^2}2+\dfrac12=\dfrac{z^2+4z+1}{2}`$. Število 2 gre v števec:

```math
\frac2i\oint_{|z|=1}\frac{dz}{z^2+4z+1}
```

3. **Ničli:** $`z=\dfrac{-4\pm\sqrt{16-4}}2=\dfrac{-4\pm2\sqrt3}2=-2\pm\sqrt3`$.
4. **Kaj je znotraj?** √3 je med 1 in 2. Zato je $`-2+\sqrt3`$ med −1 in 0, torej **znotraj**. $`-2-\sqrt3`$ pa je manj kot −3, torej **zunaj**.
5. **Residuum v** $`z_1=-2+\sqrt3`$: drugi faktor je $`z-z_2`$, zato

```math
\text{res}=\frac{1}{z_1-z_2}=\frac{1}{(-2+\sqrt3)-(-2-\sqrt3)}=\frac{1}{2\sqrt3}
```

6. **Rezultat:**

```math
\frac2i\cdot2\pi i\cdot\frac1{2\sqrt3}=\frac{2\pi}{\sqrt3}=\frac{2\pi\sqrt3}{3}
```

   V zadnjem koraku pomnožiš s $`\frac{\sqrt3}{\sqrt3}`$, da v imenovalcu ni več korena.

7. **Preveri** s formulo iz načrta, $`\dfrac{2\pi}{\sqrt{a^2-b^2}}`$ za a = 2, b = 1: $`\dfrac{2\pi}{\sqrt3}`$. Enako.

### Tip 2: ulomek po celi osi x

**Ideja.** Pojdi po osi x od −R do R in se vrni po velikem polkrogu nad njo. To je sklenjena krivulja.

```
          _______
        /    * i  \        * = singularnost znotraj
      /             \
     |               |
 ----+-------0-------+---->  x
    -R               R
```

Ko je R zelo velik, polkrog ne prispeva nič, **če** je stopnja imenovalca vsaj za 2 večja od stopnje števca (P26, str. 6). Imenovalec tudi ne sme biti 0 nikjer na osi x. Krivulja ima pozitivno smer, zato

```math
\int_{-\infty}^\infty f(x)\,dx = 2\pi i\sum\text{res}\qquad\text{samo singularnosti s pozitivnim imaginarnim delom}
```

**Reši z mano 3: zelo lahko.** $`\displaystyle\int_{-\infty}^{\infty}\frac{dx}{x^2+1}`$

1. Stopnji: števec 0, imenovalec 2. Postopek je dovoljen.
2. $`z^2+1=(z-i)(z+i)`$. V zgornji polravnini je samo i.
3. Pokrij (z − i): $`\text{res}=\dfrac1{i+i}=\dfrac1{2i}`$.
4. Rezultat: $`2\pi i\cdot\dfrac1{2i}=\pi`$. Isto dobiš tudi z arctan.

**Reši z mano 4: izpitna raven** (števila so izmišljena, tip je isti kot pri `2025_2 no. 3`, da ti tista naloga ostane nova). $`\displaystyle\int_0^\infty\frac{4x^2}{(x^2+1)^2}\,dx`$

1. **Od 0 do ∞:** funkcija je soda, zato je integral polovica integrala od −∞ do ∞. To zapiši.
2. **Stopnji:** števec 2, imenovalec 4. Postopek je dovoljen.
3. **Singularnosti:** $`(z^2+1)^2=(z-i)^2(z+i)^2`$. V zgornji polravnini je i, pol **stopnje 2**.
4. **Stopnja 2 pomeni en odvod.** Pomnoži z $`(z-i)^2`$ in odvajaj, kar ostane:

```math
\left(\frac{4z^2}{(z+i)^2}\right)'=\frac{8z(z+i)^2-4z^2\cdot2(z+i)}{(z+i)^4}=\frac{8z(z+i)-8z^2}{(z+i)^3}=\frac{8iz}{(z+i)^3}
```

5. **Vstavi i:** števec $`8i\cdot i=-8`$. Imenovalec $`(2i)^3=8i^3=-8i`$. Zato je $`\text{res}=\dfrac{-8}{-8i}=\dfrac1i=-i`$.
6. **Rezultat:** $`\dfrac12\cdot2\pi i\cdot(-i)=\pi`$.

**Zdaj ti**

1. $`\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+4}`$
2. $`\displaystyle\int_0^{2\pi}\frac{dx}{13+5\cos x}`$
3. $`\displaystyle\int_0^{2\pi}\frac{dx}{5+4\sin x}`$

<details><summary>Rešitve</summary>

1. Singularnost 2i, $`\text{res}=\dfrac1{4i}`$, rezultat $`\dfrac\pi2`$.
2. $`\dfrac2i\displaystyle\oint\dfrac{dz}{5z^2+26z+5}`$ in $`5z^2+26z+5=5\left(z+\tfrac15\right)(z+5)`$. $`\text{res}_{-1/5}=\dfrac1{-1+25}=\dfrac1{24}`$. Rezultat $`\dfrac{4\pi}{24}=\dfrac\pi6`$.
3. $`4\sin x=\dfrac2i\left(z-\dfrac1z\right)`$. Imenovalec krat iz je $`2z^2+5iz-2`$. Ničli $`\dfrac{-5i\pm3i}4`$: $`-\dfrac i2`$ (znotraj) in −2i. $`\text{res}=\dfrac1{2\left(-\frac i2+2i\right)}=\dfrac1{3i}`$. Rezultat $`\dfrac{2\pi}3`$.

</details>

**Se zatakne?**

- V rezultatu je ostal i: izgubil se je 1/i iz $`dx=\frac{dz}{iz}`$.
- Rezultat je napačen za neki faktor: manjka število pred razstavljeno kvadratno funkcijo ali pa 2, ki gre v števec.
- Upoštevani sta obe ničli pri tipu 1 ali pa spodnje singularnosti pri tipu 2.
- Manjka polovica, kadar se integral začne pri 0.

**Korak znaš, ko:** nalogo `2026_4 no. 3` rešiš v 12 minutah.

**Naprej**

1. Preglej P26, str. 3–9.
2. Jedro, vse tri naloge, kar jih je: [`2025_4 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_4.pdf>) (str. 2, 15 točk) (še enkrat, brez gledanja), [`2026_4 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_4.pdf>) (str. 2, 15 točk), [`2025_2 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_2.pdf>) (str. 2, 15 točk).
3. Če ti ostane čas: štirje dodatni integrali z rešitvami v [načrtu](PLAN.md#step-15-real-integrals-with-residues).

---

## Korak 16: Preslikave

**V enem stavku:** funkcija vsako točko območja prestavi na novo mesto, ti pa narišeš, kam pride celo območje. Dovolj so tri točke in ena testna točka.

**Izrazi**

| Izraz | Angleško | Pomen |
|---|---|---|
| **preslikava** | mapping | funkcija, ki premika točke: z gre v w = f(z) |
| **lomljena linearna preslikava** | Möbius mapping | $`w=\dfrac{az+b}{cz+d}`$ |
| **slika** | image | mesto, kamor pridejo točke |
| **rob** | border | meja območja |
| **poiščite in skicirajte območje** | find and sketch the region | skica je del odgovora |
| **konformna** | conformal | ohranja kote in smer vrtenja |

**Ideja.** Vse delo opravi eno dejstvo (P27, str. 7): lomljena linearna preslikava slika **krožnice in premice v krožnice in premice**. Krožnica lahko postane premica in obratno. Krožnico ali premico pa določajo že tri točke. Zato:

1. Nariši območje in njegov rob.
2. Na vsakem kosu roba izberi tri točke in jih preslikaj.
3. Je med rezultati ∞? Potem je slika **premica**. Če ga ni, je krožnica, oziroma premica, če vsi trije rezultati ležijo na eni premici. Kos roba da samo kos te krožnice ali premice: tistega, ki gre skozi tvoje tri rezultate.
4. Preslikaj eno točko iz notranjosti območja. Slika območja je na tisti strani.
5. Nariši skico in nanjo napiši točke.

**Kaj narediš z ∞.** Predstavljaj si jo kot eno točko, ki je zelo daleč, v vseh smereh. Vsaka premica gre skoznjo.

- Točka, v kateri je imenovalec 0, gre v ∞.
- ∞ gre v $`\frac ac`$, to sta števili pred z. Pri $`\frac{z}{z-2}`$ je to 1: pri ogromnem z je −2 nepomemben.

**Preslikava w = az + b** je lažja: zavrti za kot števila a, raztegni za |a|, nato premakni za b. Oblike ostanejo enake.

**Reši z mano 1: zelo lahko.** Kam $`w=\dfrac1z`$ preslika območje $`x\ge1`$ (vse desno od navpične premice skozi 1)?

1. Rob: premica x = 1. Tri točke: 1, 1 + i in ∞.
2. Preslikaj jih:
   - 1 gre v 1
   - 1 + i gre v $`\dfrac1{1+i}=\dfrac{1-i}{2}`$
   - ∞ gre v 0
3. Med rezultati ni ∞ in te tri točke ne ležijo na eni premici, zato je slika **krožnica**.
4. Katera krožnica? Tudi 1 − i gre v $`\dfrac{1+i}2`$. Vse štiri točke 0, 1, ½ + ½i, ½ − ½i so od ½ oddaljene ½. Torej: središče ½, polmer ½.
5. Testna točka 2 (v notranjosti območja) gre v ½, ki je **znotraj** krožnice.

**Odgovor:** krog $`\left|w-\frac12\right|\le\frac12`$ brez točke 0 (vanjo gre samo ∞).

**Če središča ne vidiš takoj:** do vseh treh točk ima enako razdaljo. Primer 0, 2, 1 + i. Enaka razdalja do 0 in 2 pomeni, da je središče 1 + qi. Enaka razdalja do 0 in 1 + i pomeni $`1+q^2=(1-q)^2=1-2q+q^2`$, zato q = 0. Središče 1, polmer 1.

**Reši z mano 2: izpitna raven.** To je `2025_1 no. 3`, stran 2, 10 točk: poišči in skiciraj območje, v katerega

```math
f(z)=\frac{z}{z-2}
```

preslika polkrog s slike: središče 1, polmer 1, zgornja polovica.

```
 Im
  1 |      _ 1+i _
    |    /         \
    |   |           |
  --0---+-----1-----2---- Re
```

1. **Rob ima dva kosa:** daljico od 0 do 2 na realni osi in polkrožnico skozi 0, 1 + i, 2.
2. **Preslikaj točke.** 0 in 2 sta na obeh kosih.
   - $`f(0)=0`$
   - $`f(1)=\dfrac1{-1}=-1`$
   - $`f(2)=\infty`$, ker je imenovalec 0
   - $`f(1+i)=\dfrac{1+i}{-1+i}`$. Pomnoži s konjugiranim številom −1 − i: števec $`(1+i)(-1-i)=-(1+i)^2=-2i`$, imenovalec 1 + 1 = 2. Zato $`f(1+i)=-i`$.
3. **Daljica** gre skozi 0, −1, ∞. To je premica, in sicer realna os, od nje pa tisti del, ki se začne v 0, gre skozi −1 in naprej v neskončnost. Torej **negativna realna os**.
4. **Polkrožnica** gre skozi 0, −i, ∞. Tudi to je premica: **negativna imaginarna os**.
5. **Katera stran?** Ta dva poltraka razdelita ravnino na **tretji kvadrant** (četrtino spodaj levo) in na ves ostanek. Vzemi točko v notranjosti polkroga, $`z=1+\frac i2`$:

```math
f=\frac{1+\frac i2}{-1+\frac i2}=\frac{2+i}{-2+i}=\frac{(2+i)(-2-i)}{4+1}=\frac{-(2+i)^2}{5}=\frac{-3-4i}{5}
```

   Oba dela sta negativna, zato je točka v tretjem kvadrantu.

6. **Odgovor: tretji kvadrant**, Re w ≤ 0 in Im w ≤ 0.

```
            Im
             |
   -1        |
 ---o--------0------ Re
 ############|
 ############o -i
 ############|
```

**Zdaj ti**

1. Kam $`w=2iz+1`$ preslika krog |z| ≤ 1?
2. Kam $`w=\dfrac{z-1}{z+1}`$ preslika desno polravnino x ≥ 0? Na robu vzemi 0, i, ∞, za testno točko pa 1.
3. Kam $`w=\dfrac{z}{z-1}`$ preslika krog |z| ≤ 1? Na robu vzemi −1, i, 1, za testno točko pa 0.

<details><summary>Rešitve</summary>

1. Zavrti za 90°, raztegni za 2, premakni za 1: krog s središčem 1 in polmerom 2.
2. 0 → −1, i → i, ∞ → 1: krožnica |w| = 1. 1 → 0, to je znotraj. Torej krog |w| ≤ 1 (sama točka 1 je le slika točke ∞).
3. −1 → ½, i → $`\dfrac{1-i}2`$, 1 → ∞: premica Re w = ½. 0 → 0, to je levo od nje. Torej polravnina Re w ≤ ½.

</details>

**Se zatakne?**

- Stran je samo uganjena. Vedno preslikaj testno točko, to traja eno minuto.
- Če točka, v kateri je imenovalec 0, leži **v notranjosti** območja, je v sliki tudi ∞. Če je slika roba krožnica, je slika območja potem **zunanjost** kroga, ne notranjost.
- Upoštevan je samo en kos roba. Polkrog ima dva kosa, klin tudi.
- ∞ ne gre v ∞, razen če v imenovalcu ni z.

**Korak znaš, ko:** vsakič izbereš pravo stran in so na skici napisane preslikane točke.

**Naprej**

1. Preglej P26, str. 10–12 (konformne preslikave), in P27, str. 4–7.
2. Jedro: [`2025_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_1.pdf>) (str. 2, 10 točk) (še enkrat, brez gledanja), [`2026_3 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_3.pdf>) (str. 2, 15 točk), [`2024_1 no. 3`](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2024_1.pdf>) (str. 2, 15 točk).
3. Ostale naloge s [seznama](PLAN.md#step-16-mappings) naredi, če ti ostane čas.

---

**Po koraku 16:** naredi [kontrolno točko iz načrta](PLAN.md#two-checkpoints), nato se vrni v [1. del lekcij](LESSONS-1.md) h korakoma 4 in 5 in nadaljuj z [2. delom lekcij](LESSONS-2.md).
