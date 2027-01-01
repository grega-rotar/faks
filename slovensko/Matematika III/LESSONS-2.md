# Matematika III od začetka, 2. del: polja in trije izreki (koraki 6 do 11)

V [načrtu](PLAN.md) so formule, vrstni red in seznami nalog. Tukaj je razloženo, kaj formule pomenijo in kako jih uporabiš. Imej odprto oboje.

**Lekcije:** [Lekcije 1](LESSONS-1.md) koraki 0–5 · Lekcije 2 koraki 6–11 (tukaj si zdaj) · [Lekcije 3](LESSONS-3.md) koraki 12–16

- [Preden začneš: kaj je vektorsko polje](#before-you-start-what-a-vector-field-is)
- [Korak 6: Gradient, divergenca, rotor, potencial](#step-6-gradient-divergence-rotor-potential)
- [Korak 7: Krivuljni integrali](#step-7-line-integrals)
- [Kateri izrek: Green, Gauss ali Stokes?](#which-theorem-green-gauss-or-stokes)
- [Korak 8: Green](#step-8-green)
- [Korak 9: Ploskovni integrali](#step-9-surface-integrals)
- [Korak 10: Gauss](#step-10-gauss)
- [Korak 11: Stokes](#step-11-stokes)

**Kako brati:** ob sebi imej papir. Vsak rešen primer pokrij, naslednjo vrstico poskusi napisati brez pomoči, nato jo odkrij. Računaj brez kalkulatorja, ker ga tudi na izpitu ne bo.

**Kaj potrebuješ iz 1. dela:** parcialne odvode (lekcija 0.3), integrale (0.4), sinus in kosinus (0.5), skalarni in vektorski produkt (0.6), polarne koordinate (0.8), parametrizacijo [krivulje](LESSONS-1.md#step-1-curves) in [ploskve](LESSONS-1.md#step-2-surfaces), za izreke pa še [dvojni](LESSONS-1.md#step-4-double-integral) in [trojni](LESSONS-1.md#step-5-triple-integral) integral.

**Imena izpitov:** `2025_2 no. 4` je 4. naloga v datoteki `izp_mat3_2025_2.pdf`, `K2 2024 no. 1` je 1. naloga na drugem kolokviju `kol_mat3_2024_2.pdf`. V [besedilnih kopijah](<text/3 Naloge in izpiti>) je pod vsako nalogo tudi rešitev, zato jo pokrij.

---

## Preden začneš: kaj je vektorsko polje

Predstavljaj si dve vremenski karti.

- **Karta temperature.** V vsaki točki je eno **število**. To je **skalarno polje**, zapišemo ga $`u(x,y,z)`$.
- **Karta vetra.** V vsaki točki je **puščica**: kam piha veter in kako močno. To je **vektorsko polje**, zapišemo ga $`\vec V(x,y,z)`$.

Puščico v prostoru opišejo tri števila, zato je vektorsko polje sestavljeno iz treh funkcij:

```math
\vec V=(P,\,Q,\,R)
```

P pove, koliko puščica kaže v smeri x, Q v smeri y, R v smeri z. Vsaka od njih je lahko odvisna od x, y in z. Na predavanjih se imenujejo $`v_1, v_2, v_3`$.

**Kako polje narišeš:** izberi točko, vstavi njene koordinate v formulo in nariši puščico, ki jo dobiš. Spodaj sta dve polji v ravnini, točka (0, 0) je na sredini:

```text
   A = (x, y)  »izvir«             B = (-y, x)  »vrtinec«

      ↖    ↑    ↗                     ↙    ←    ↖

      ←    ·    →                     ↓    ·    ↑

      ↙    ↓    ↘                     ↘    →    ↗
```

Preveri tri puščice:

| Točka | A = (x, y) | B = (−y, x) |
|---|---|---|
| (1, 0), desno od središča | (1, 0), v desno | (0, 1), navzgor |
| (0, 1), nad središčem | (0, 1), navzgor | (−1, 0), v levo |
| (−1, 0), levo od središča | (−1, 0), v levo | (0, −1), navzdol |

Zapomni si ti sliki. A teče **ven** iz središča. B kroži **okoli** središča. Skoraj vse v korakih 6 do 11 je eno od teh vprašanj o polju:

| Vprašanje | Ime | Korak |
|---|---|---|
| Ali iz točke kaj izteka? | divergenca | 6 |
| Ali se v točki vrtinči? | rotor | 6 |
| Koliko me polje potiska vzdolž poti? | krivuljni integral 2. vrste | 7 |
| Koliko teče skozi ploskev? | ploskovni integral 2. vrste (pretok) | 9 |
| Kako sta povezana notranjost in rob? | Green, Gauss, Stokes | 8, 10, 11 |

---

## Korak 6: Gradient, divergenca, rotor, potencial

### V enem stavku

Trije kratki recepti iz parcialnih odvodov povedo, kam skalarno polje najhitreje narašča (grad), kje vektorsko polje izvira (div) in kje se vrtinči (rot). Brez njih ne moreš uporabiti nobenega od treh izrekov.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **parcialni odvod** $`u_x`$ | partial derivative | odvod po x, pri katerem sta y in z navadni števili |
| **gradient**, $`\operatorname{grad}u`$ ali $`\nabla u`$ | gradient | puščica v smeri, v kateri u najhitreje narašča |
| **smerni odvod** | directional derivative | kako hitro se spreminja u, če greš v dani smeri |
| **divergenca**, $`\operatorname{div}\vec V`$ | divergence | število: koliko izteka iz točke |
| **rotor**, $`\operatorname{rot}\vec V`$ | curl | puščica: os in moč vrtinčenja |
| **potencial** | potential | skalarno polje u, za katero velja $`\operatorname{grad}u=\vec V`$ |
| **potencialno polje** | potential field | polje, ki ima potencial |
| **nivojska ploskev** | level surface | vse točke, v katerih ima u isto vrednost |

Znak ∇ se imenuje »nabla«. Pomeni samo »izračunaj parcialne odvode«.

### Ideja

**Gradient: stojiš na hribu.** Višina je u. Gradient je puščica na zemljevidu (ne v zrak). Kaže, kam moraš iti, da bo vzpon najbolj strm, njena dolžina pa pove, kako strmo je tam. Če hodiš prečno po pobočju, se višina ne spreminja. Zato je gradient pravokoten na črte z enako višino. V prostoru je pravokoten na nivojsko ploskev.

Če greš v neki drugi smeri $`\vec e`$, občutiš samo del strmine:

```math
\frac{\partial u}{\partial\vec e}=\operatorname{grad}u\cdot\frac{\vec e}{|\vec e|}
```

Pika pomeni skalarni produkt: zmnoži istoležne komponente in jih seštej. Z dolžino $`|\vec e|`$ delimo zato, ker šteje samo smer, ne pa, kako dolga je narisana puščica.

**Divergenca: pipa ali odtok.** Okoli točke si zamisli majhno škatlico. Če več izteka kot priteka, je div > 0 in v njej je pipa (**izvir**). Če več priteka, je div < 0 in v njej je odtok (**ponor**). Zgornje polje A ima povsod div = 1 + 1 = 2.

**Rotor: majhno vodno kolesce.** Daj ga v vodo. Če se vrti, rot ni nič. Os kolesca je smer rotorja po pravilu desne roke: prsti se vrtijo z vodo, palec kaže rot. Polje B leži v ravnini, kroži v nasprotni smeri urinega kazalca in ima rot = (0, 0, 2), torej naravnost navzgor proti tebi.

**Recepti** za $`\vec V=(P,Q,R)`$:

```math
\operatorname{grad}u=(u_x,\,u_y,\,u_z)\qquad \operatorname{div}\vec V=P_x+Q_y+R_z
```

```math
\operatorname{rot}\vec V=(R_y-Q_z,\;\;P_z-R_x,\;\;Q_x-P_y)
```

Kako si zapomniš rot: v komponenti 1 nastopata samo črki 2 in 3, v komponenti 2 črki 3 in 1, v komponenti 3 črki 1 in 2. Vedno v krogu x → y → z → x in P → Q → R → P.

**Kaj vstaviš in kaj dobiš.** Nekatera izpitna vprašanja sprašujejo samo to.

| Operacija | Vstaviš | Dobiš |
|---|---|---|
| grad | skalarno polje (števila) | vektorsko polje |
| div | vektorsko polje | skalarno polje (števila) |
| rot | vektorsko polje | vektorsko polje |

Izraz rot(grad u) je torej smiseln in je vedno (0, 0, 0). Izraz rot(div V) pa ne obstaja, ker je div V število, rot pa potrebuje vektor.

**Potencial.** Včasih je vektorsko polje gradient neke funkcije u. Takrat se celo polje skriva v eni sami funkciji in korak 7 postane zelo kratek. To preveriš s pogojem rot V = (0, 0, 0). Na vajah in pisnem izpitu ta pogoj zadošča (tako piše v Sklopu 06, str. 6). Na izpitu iz teorije moraš dodati še pogoj za območje. Dovolj je eden od teh dveh. Prvi: vsako sklenjeno zanko lahko skrčiš v točko, ne da bi zapustila območje (**enostavno povezano območje**, P16, str. 8). Drugi: v območju je točka, iz katere v ravni črti vidiš vse druge (**zvezdasto območje**, P13 2026, str. 14–15).

### Reši z mano

**Lahek primer.** Za $`\vec V=(2xy,\;x^2+z,\;y)`$ poišči div, rot in potencial, če obstaja.

1. Poimenuj komponente: P = 2xy, Q = x² + z, R = y.
2. div: $`P_x=2y`$ (y je tukaj navadno število), $`Q_y=0`$ (v Q ni y), $`R_z=0`$. Torej je div V = 2y.
3. rot, po komponentah:
   - $`R_y-Q_z=1-1=0`$
   - $`P_z-R_x=0-0=0`$
   - $`Q_x-P_y=2x-2x=0`$
4. rot V = (0, 0, 0), zato obstaja potencial u, za katerega velja $`u_x=P`$, $`u_y=Q`$, $`u_z=R`$. Vsak odvod razveljavi z integralom:
   - $`\int 2xy\,dx=x^2y`$, ker je y tukaj samo število in je ∫2x dx = x²
   - $`\int (x^2+z)\,dy=x^2y+zy`$
   - $`\int y\,dz=yz`$
5. Vsak različen člen vzemi **enkrat**: x²y in yz. Torej je $`u=x^2y+yz+C`$.
6. Preveri z odvajanjem: $`u_x=2xy`$, $`u_y=x^2+z`$, $`u_z=y`$. To je V.

**Izpitna naloga:** [K2 2024 no. 1](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2024_2.pdf>), 15 točk.

*Dani so $`\vec e_1=(3,4,0)`$, $`\vec e_2=(-2,2,1)`$, točka T(2, 0, 1) in $`u=xyz^2-xz`$. Ali se u v točki T hitreje spreminja v smeri e₁ ali e₂? Poišči vektor, v smeri katerega se u spreminja še hitreje.*

1. Gradient: $`u_x=yz^2-z`$, $`u_y=xz^2`$ (v xz ni y, zato da 0), $`u_z=2xyz-x`$. Pri zadnjem je odvod z² enak 2z, odvod z pa 1.
2. Vstavi x = 2, y = 0, z = 1:
   - $`u_x=0\cdot1-1=-1`$
   - $`u_y=2\cdot1=2`$
   - $`u_z=2\cdot2\cdot0\cdot1-2=-2`$

   Torej je grad u(T) = (−1, 2, −2).
3. Dolžini: $`|\vec e_1|=\sqrt{9+16+0}=\sqrt{25}=5`$ in $`|\vec e_2|=\sqrt{4+4+1}=\sqrt9=3`$.
4. Smerna odvoda:

```math
\frac{(-1)\cdot3+2\cdot4+(-2)\cdot0}{5}=\frac{5}{5}=1\qquad\qquad \frac{(-1)(-2)+2\cdot2+(-2)\cdot1}{3}=\frac{4}{3}
```

5. 4/3 > 1, zato se u hitreje spreminja v smeri e₂.
6. Najhitreje se spreminja v smeri samega gradienta, zato vzemi $`\vec e=(-1,2,-2)`$. Odvod v tej smeri je dolžina gradienta: $`\sqrt{1+4+4}=3`$ in 3 > 4/3.

### Zdaj ti

1. u = x²y + z³. Poišči grad u v točki T(1, 2, 1) in odvod v smeri $`\vec e=(2,-1,2)`$.
2. $`\vec V=(xz,\;-y^2,\;2yz)`$. Poišči div V in rot V. Ali ima V potencial?
3. $`\vec V=(2x+yz,\;xz+1,\;xy+2z)`$. Pokaži, da ima potencial, in ga poišči.

<details>
<summary><b>Rešitve</b></summary>

1. grad u = (2xy, x², 3z²), v točki T je to (4, 1, 3). $`|\vec e|=\sqrt{4+1+4}=3`$. Odvod = (4·2 − 1·1 + 3·2)/3 = **13/3**.
2. div V = z − 2y + 2y = **z**. rot V = (2z − 0, x − 0, 0 − 0) = **(2z, x, 0)**. Ni enak nič, zato **potenciala ni**.
3. rot V = (x − x, y − y, z − z) = (0, 0, 0). Trije integrali so x² + xyz, nato xyz + y, nato xyz + z². Vsak člen vzemi enkrat: **u = x² + xyz + y + z² + C**.

</details>

### Se ti je zataknilo?

- **Manjka deljenje z $`|\vec e|`$.** Potem je rezultat odvisen od dolžine puščice, kar nima smisla.
- **Srednja komponenta rotorja ima napačen predznak.** Pravilno je $`P_z-R_x`$, ne $`R_x-P_z`$.
- **Trije integrali za potencial so sešteti.** Ne seštevaj jih. xyz se pojavi trikrat, v u pa gre enkrat.
- **Črka, ki miruje, da odvod 0, ne same sebe.** Odvod z po x je 0. Odvod xz po x je z.

### Korak znaš, ko

se znaš preveriti brez rešitev: izmisli si poljuben u, izračunaj grad u in nato rot tega polja. Dobiti moraš (0, 0, 0). Reši pet takih zapored brez napake.

### Naprej

- Preberi [P11](<../originals/Matematika III/1 Predavanja/P11 - Uporaba trojnega integrala, skalarno in vektorsko polje, gradient (2022).pdf>) str. 11–20 (gradient), [P12](<../originals/Matematika III/1 Predavanja/P12 - Gradient, Laplaceov operator, divergenca (2025).pdf>) str. 6–10 (divergenca), [P13 2026](<../originals/Matematika III/1 Predavanja/P13 - Rotor, Laplaceova enačba (2026, P16).pdf>) str. 3–18 (rotor in potencial).
- Rešeni primeri: [Sklop 06](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 06 - Teorija polja - 2026.pdf>) str. 3–5 (gradient, smerni odvod), str. 7–8 (potencial). Več nalog z rezultati je na str. 10.
- Glavne naloge: `K2 2024 no. 1` še enkrat na prazen list, `2019_2 no. 1`, `K2 2021 no. 1`. Ostale naloge s [seznama za korak 6](PLAN.md#step-6-gradient-divergence-rotor-potential) reši, če ostane čas.
- V `K2 2021 no. 1` pomeni ∇g isto kot grad g, f∇g pa je število krat vektor: $`(fg_x,fg_y,fg_z)`$. Potrebuješ pravilo za odvod produkta, na primer $`(fg_z)_y=f_yg_z+fg_{zy}`$.
- V `2019_2 no. 1` uradna rešitev vzame E = grad u. V fiziki in pri OE II velja E = −grad u. Na tem izpitu se drži uradnega načina in zapiši, katerega uporabljaš. Pri tem predmetu **log** pomeni naravni logaritem ln.

---

## Korak 7: Krivuljni integrali

### V enem stavku

Hodiš po krivulji in na vsakem majhnem koraku nekaj prišteješ: ali to, koliko tehta krivulja (1. vrsta), ali to, koliko te potiska polje (2. vrsta).

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **krivuljni integral 1. vrste** | line integral of the 1st kind | seštevanje vzdolž krivulje, smer ni pomembna |
| **krivuljni integral 2. vrste** | line integral of the 2nd kind | seštevanje potiska vzdolž krivulje, smer je pomembna |
| **dolžinska gostota** ρ (»ro«) | line density | koliko mase ali naboja je na meter, v kg/m ali C/m (As/m) |
| **naboj, količina naboja** Q | charge | v C = As |
| **delo** | work | sila vzdolž poti, v J |
| **daljica** | segment | raven odsek od A do B |
| **sklenjena / zaključena krivulja** | closed curve | konča se tam, kjer se začne |
| **neodvisen od poti** | independent of the path | pomembna sta samo začetek in konec |

### Ideja

**1. vrsta: niz biserov.** Krivuljo razreži na drobne koščke. Vsak košček ima dolžino ds (v m). Njegov naboj je gostota · dolžina = ρ ds. Seštej vse.

Majhen korak te premakne za dx, dy in dz. Njegovo dolžino da Pitagorov izrek:

```text
            /|
       ds  / |  dy          ds = √(dx² + dy² + dz²)
          /  |
         /___|
          dx
```

Pri parametrizaciji $`\vec r(t)=(x(t),y(t),z(t))`$ pika pomeni »odvod po t«, zato je $`dx=\dot x\,dt`$ in

```math
Q=\int_C\rho\,ds=\int_{t_1}^{t_2}\rho\,\sqrt{\dot x^2+\dot y^2+\dot z^2}\;dt\qquad (t_1<t_2)
```

Kos vrvice nima negativne dolžine. Zato gre t tukaj vedno od manjšega števila k večjemu.

**2. vrsta: hoja v vetru.** Veter je $`\vec V`$, tvoj majhen korak je $`d\vec r=(dx,dy,dz)`$. Veter v hrbet pomaga (+), veter v prsi ovira (−), veter od strani ne naredi nič. Natanko to meri skalarni produkt:

```math
\int_C\vec V\cdot d\vec r=\int_C P\,dx+Q\,dy+R\,dz=\int_{t_{start}}^{t_{end}}(P\dot x+Q\dot y+R\dot z)\,dt
```

Oznaka start pomeni začetek poti, end pa konec. Če se obrneš, vsak + postane −. Zato gre t tukaj od **začetka** do **konca**, tudi če to pomeni od 1 navzdol do −1.

**Bližnjica s potencialom.** Če je V = grad u, je integral samo razlika višin: $`u(\text{konec})-u(\text{začetek})`$. Tako kot v hribih: koliko višje si na koncu, ni odvisno od poti. Če je pot sklenjena, končaš tam, kjer začneš, in rezultat je 0.

### Reši z mano

**Lahek primer, obe vrsti na isti poti.** C je daljica od A(0, 0, 0) do B(3, 4, 0).

1. Daljica od A do B: začetek + t · (konec − začetek), t od 0 do 1. Torej je x = 3t, y = 4t, z = 0.
2. Odvodi: $`\dot x=3`$, $`\dot y=4`$, $`\dot z=0`$.
3. **1. vrsta,** gostota ρ = x. Faktor dolžine: √(9 + 16 + 0) = 5. Gostota na krivulji: ρ = 3t.

```math
\int_0^1 3t\cdot5\,dt=15\cdot\frac{t^2}{2}\Big|_0^1=\frac{15}{2}
```

4. **2. vrsta,** polje $`\vec V=(y,x,0)`$. Na krivulji je V = (4t, 3t, 0).

```math
\int_0^1(4t\cdot3+3t\cdot4+0)\,dt=\int_0^1 24t\,dt=12t^2\Big|_0^1=12
```

5. Preveri s potencialom: u = xy da grad u = (y, x, 0) = V. Rezultat mora biti torej u(B) − u(A) = 3·4 − 0 = 12. Enako.
6. Od B nazaj do A: integral 1. vrste ostane 15/2, integral 2. vrste postane −12.

**Izpitna naloga, 1. vrsta:** [K2 2024 no. 2](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2024_2.pdf>), 15 točk.

*Poišči naboj Q na krivulji $`\vec r(t)=(-t^3,2t^3,3t^3)`$ od A(−8, 16, 24) do B(−1, 2, 3), če je dolžinska gostota naboja ρ = |y|.*

1. »Naboj« in »gostota« pomenita 1. vrsto.
2. Poišči t za A: −t³ = −8, torej je t³ = 8 in t = 2. Preveri še drugi dve koordinati: 2·8 = 16 in 3·8 = 24, ujema se. Za B: −t³ = −1, torej je t = 1. Preveri: 2 in 3, ujema se.
3. Odvodi: $`\dot{\vec r}=(-3t^2,6t^2,9t^2)`$.
4. Faktor dolžine:

```math
\sqrt{9t^4+36t^4+81t^4}=\sqrt{126\,t^4}=\sqrt{9\cdot14}\;t^2=3\sqrt{14}\,t^2
```

5. Gostota: |y| = |2t³| = 2t³, ker je t med 1 in 2 in zato pozitiven.
6. Integriraj od manjšega t k večjemu, od 1 do 2:

```math
Q=\int_1^2 2t^3\cdot3\sqrt{14}\,t^2\,dt=6\sqrt{14}\int_1^2t^5\,dt=6\sqrt{14}\cdot\frac{t^6}{6}\Big|_1^2=\sqrt{14}\,(64-1)=63\sqrt{14}
```

Če greš od 2 do 1, »ker je A prvi«, dobiš negativen naboj. To je past te naloge.

**Izpitna naloga, 2. vrsta:** [K2 2021 no. 3](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2021_2.pdf>), 10 točk.

*Izračunaj $`\int_C(z+4x^2,\;x+y,\;z-xy)\cdot d\vec r`$ vzdolž $`\vec r(t)=(t,t^2,t^3)`$ od A(1, 1, 1) do B(−1, 1, −1).*

1. Ali obstaja potencial? Dovolj je ena komponenta: $`Q_x-P_y=1-0=1`$, kar ni 0. Potenciala ni, zato parametriziramo.
2. x = t, zato je v A t = 1, v B pa t = −1. Tukaj ohranimo vrstni red: **od 1 do −1**.
3. $`\dot{\vec r}=(1,2t,3t^2)`$.
4. Polje na krivulji: P = t³ + 4t², Q = t + t², R = t³ − t·t² = 0.
5. Skalarni produkt: (t³ + 4t²)·1 + (t + t²)·2t + 0 = t³ + 4t² + 2t² + 2t³ = 3t³ + 6t².
6. Integriraj:

```math
\int_1^{-1}(3t^3+6t^2)\,dt=\Big(\frac{3t^4}{4}+2t^3\Big)\Big|_1^{-1}=\Big(\frac34-2\Big)-\Big(\frac34+2\Big)=-4
```

### Zdaj ti

1. Masa zgornje polovice enotske krožnice, r(t) = (cos t, sin t), 0 ≤ t ≤ π, z gostoto ρ = y.
2. $`\int_C -y\,dx+x\,dy`$ enkrat okoli enotske krožnice, v nasprotni smeri urinega kazalca.
3. $`\int_C 2xy\,dx+(x^2+z)\,dy+y\,dz`$ od A(1, 0, 2) do B(2, 3, 1).

<details>
<summary><b>Rešitve</b></summary>

1. Faktor dolžine je √(sin²t + cos²t) = 1. $`\int_0^\pi\sin t\,dt=-\cos t\,\big|_0^\pi=1+1=`$ **2**.
2. dx = −sin t dt, dy = cos t dt. Pod integralom dobiš (−sin t)(−sin t) + cos t · cos t = 1, od 0 do 2π: **2π**. To je vrtinčno polje B, ki te potiska ves krog.
3. To je polje iz koraka 6 s potencialom u = x²y + yz. u(B) = 4·3 + 3·1 = 15, u(A) = 0. Rezultat je **15**. Krivulje sploh ne potrebuješ.

</details>

### Se ti je zataknilo?

- **Meji sta zamenjani.** 1. vrsta: od manjšega t k večjemu. 2. vrsta: od začetka do konca.
- **$`\sqrt{t^2}`$ je |t|, ne t.** Če je t kje negativen, integral razdeli ali tam spremeni predznak.
- **Členi so v nenavadnem vrstnem redu.** V »… dz + … dx + … dy« je funkcija pred dx enaka P, pred dy je Q, pred dz pa R.
- **V integralu so ostali x, y ali z.** Ko vstaviš krivuljo, sme v njem ostati samo t.

### Korak znaš, ko

prebereš `K2 2022 no. 3` in še pred pisanjem veš, da krivulja sploh ni potrebna. Nato dobiš 2.

### Naprej

- Preberi [P13 2025](<../originals/Matematika III/1 Predavanja/P13 - Rotor, Laplaceova enačba, krivuljni integral 1. vrste (2025).pdf>) str. 19–25, [P14](<../originals/Matematika III/1 Predavanja/P14 - Krivuljni integral 1. in 2. vrste (2022).pdf>) str. 4–10, [P16](<../originals/Matematika III/1 Predavanja/P16 - Neodvisnost krivuljnega integrala od poti (2020).pdf>) str. 3–9 (neodvisnost od poti).
- Rešeni primeri: [Sklop 07](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 07 - Krivuljni integrali - 2026.pdf>) str. 1–3 (1. vrsta) in str. 5–7 (2. vrsta).
- Glavne naloge, 1. vrsta: `2023_4 no. 2`, `K2 2024 no. 2` na prazen list, `2022_4 no. 2`.
- Glavne naloge, 2. vrsta: `K2 2021 no. 3` na prazen list, `2023_2 no. 1`, `K2 2022 no. 3`.
- Ostale naloge s [seznamov za korak 7](PLAN.md#step-7-line-integrals) reši, če ostane čas.

---

## Kateri izrek: Green, Gauss ali Stokes?

V izpitnih nalogah pogosto piše samo »**s pomočjo ustreznega integralskega izreka**«. Izbira izreka je torej del naloge. Vsi trije povedo isto:

> Kar se dogaja vzdolž **roba** = seštevek vsega, kar se dogaja v **notranjosti**.

| Izrek | Rob | Notranjost | Kaj v notranjosti seštevaš |
|---|---|---|---|
| **Green** | sklenjena krivulja v ravnini xy | ravno območje v njej | $`Q_x-P_y`$ (vrtinčenje) |
| **Stokes** | sklenjena krivulja v prostoru | ploskev, napeta čeznjo | rot V (vrtinčenje) skozi to ploskev |
| **Gauss** | sklenjena ploskev, lupina | telo v njej | div V (pipe) |

### Kako izbereš

Glej konec integrala, ne polja.

```mermaid
flowchart TD
    A{"Je integral po krivulji<br/>ali skozi ploskev?"}
    A -->|"krivulja: dr ali dx dy dz"| B{"Je rot V = 0?"}
    A -->|"ploskev: dS, pretok"| G{"Je ploskev sklenjena,<br/>torej lupina telesa?"}
    B -->|da| B1["Potencial:<br/>u na koncu minus u na začetku<br/>(sklenjena krivulja: 0)"]
    B -->|ne| C{"Je krivulja sklenjena?"}
    C -->|ne| C1["Parametriziraj, korak 7,<br/>ali v ravnini: skleni jo, nato Green"]
    C -->|"da, v ravnini xy"| D["GREEN, korak 8"]
    C -->|"da, v prostoru"| E["STOKES, korak 11"]
    G -->|da| H["GAUSS, korak 10"]
    G -->|"ne, polje pa je lahko"| I["Parametriziraj, korak 9"]
    G -->|"ne, polje pa je grdo<br/>ali naloga zahteva izrek"| J["Dodaj pokrov,<br/>nato GAUSS"]
```

| Besede v nalogi | Pomisli na |
|---|---|
| samo dx in dy, sklenjena pot, trikotnik, krožnica, »pozitivno orientirana« | Green |
| »presek med ploskvama« in ∫ V · dr | Stokes |
| »pretok« in »rob telesa«, »površina telesa«, »zunanja stran« | Gauss |
| »pretok skozi tisti del ploskve, kjer je z ≤ …« | Gauss s pokrovom |

Še en namig: grozno polje, polno e^(sin x) in arctan, običajno pomeni izrek. Grdi deli so sestavljeni tako, da pri odvajanju izginejo. Obstaja izjema: na daljici lahko grdi del izgine tudi zato, ker je tam dx, dy ali dz enak 0, kot v `2023_2 no. 1`. Takrat samo parametriziraš.

### Kako določiš pravo smer

| Izrek | Prava smer | Kako jo vidiš |
|---|---|---|
| Green | območje je na tvoji **levi** | hodi po puščicah na skici in iztegni levo roko |
| Gauss | **ven** iz telesa | kot bodice pri ježu. Na dnu »ven« pomeni navzdol |
| Stokes | **desna roka** | prsti se ovijejo v smeri krivulje, palec je normala |

Pri Stokesu naloga pove, od kod gledaš krivuljo. Potrebuješ eno samo pravilo:

> Krivulja gre zate v **nasprotni smeri urinega kazalca** → normala kaže **proti tvojemu očesu**.
>
> Krivulja gre zate v **smeri urinega kazalca** → normala kaže **stran od tebe**.

»V smeri urinega kazalca, gledano iz izhodišča« torej pomeni: stojiš v izhodišču, normala kaže stran od tebe, torej stran od izhodišča.

**Kateri vektor kaže stran od izhodišča?** Ravnino zapiši kot ax + by + cz = d z **d > 0**. Potem (a, b, c) kaže stran od izhodišča. Pri x + y + z = 2 je to (1, 1, 1).

**Napačna smer ni katastrofa.** Velikost rezultata je enaka, obrne se samo predznak. Zato najprej izračunaj, nato preveri smer in popravi predznak. Na izpitu o tem napiši en stavek, na primer »krivulja je negativno orientirana, zato −«. Pazi pri Gaussu s pokrovom: tam je pokrov samo en del vsote, zato napačna smer pokrova spremeni celo število, ne samo predznaka.

---

## Korak 8: Green

### V enem stavku

Namesto da hodiš okoli ravnega območja in seštevaš potisk, sešteješ vrtinčenje v notranjosti. Dvojni integral je običajno veliko lažji.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **Greenova formula** | Green's formula | integral po robu = dvojni integral po notranjosti |
| **sklenjena / zaključena krivulja** | closed curve | konča se tam, kjer se začne |
| **pozitivno orientirana** | positively oriented | območje je na tvoji levi, nasprotna smer urinega kazalca |
| **negativno orientirana** | negatively oriented | smer urinega kazalca, dodaj minus |
| **rob območja** | edge of the region | krivulja C okoli območja D |

Znak ∮ je navaden krivuljni integral. Krogec te samo spomni, da je krivulja sklenjena.

### Ideja

Območje razreži na majhne kvadrate. V vsakem kvadratu se vrti majhen vrtinec v nasprotni smeri urinega kazalca. Na skupni stranici dveh kvadratov soseda potiskata v nasprotnih smereh, zato se potiska izničita. Ostane samo zunanji rob.

```text
      ←   ←                  ←  ←
    ↓  ↑↓  ↑               ↓      ↑
      →   →        =       ↓      ↑
      ←   ←                  →  →
    ↓  ↑↓  ↑
      →   →              notranjost izgine
```

Kako močan je en majhen vrtinec, pove tretja komponenta rotorja, $`Q_x-P_y`$. Zato velja

```math
\oint_C P\,dx+Q\,dy=\iint_D\,(Q_x-P_y)\,dx\,dy
```

P stoji pred dx, Q pred dy. Q odvajaš po x, P pa po y, torej **navzkriž**.

### Reši z mano

**Lahek primer.** $`\oint_C -y\,dx+x\,dy`$ okoli pravokotnika 0 ≤ x ≤ 2, 0 ≤ y ≤ 1, v nasprotni smeri urinega kazalca.

1. P = −y, Q = x. Torej je $`Q_x=1`$, $`P_y=-1`$ in $`Q_x-P_y=1-(-1)=2`$.
2. Nasprotna smer urinega kazalca, zato ni dodatnega minusa.
3. $`\iint_D2\,dx\,dy`$ = 2 · ploščina = 2 · (2·1) = **4**.

Preverimo, ali izrek drži, in obhodimo vse štiri stranice:

| Stranica | Na tej stranici | Prispevek |
|---|---|---|
| spodnja, (0,0) → (2,0) | y = 0, dy = 0 | 0 |
| desna, (2,0) → (2,1) | x = 2, dx = 0, $`\int_0^1 2\,dy`$ | 2 |
| zgornja, (2,1) → (0,1) | y = 1, dy = 0, $`\int_2^0(-1)\,dx`$ | 2 |
| leva, (0,1) → (0,0) | x = 0, dx = 0 | 0 |

Skupaj 4, enako kot prej.

**Izpitna naloga:** [2025_2 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2025_2.pdf>), 25 točk.

*S pomočjo ustreznega integralskega izreka izračunaj $`\int_C(y^2+e^x)\,dx+(xy+x^2-\sin(3y))\,dy`$, kjer gre C po daljicah T₁(2, 1) → T₂(3, 1) → T₃(3, 5) → T₄(2, 4) → T₁.*

1. Nariši skico s puščicami.

```text
   y
   5                T3
                 /   |
   4     T4   ←      ↑
         |           |
         ↓           |
   1     T1 ---→--- T2
         2           3    x
```

2. Krivulja je sklenjena in v ravnini: Green. Desno, gor, nazaj, dol je nasprotna smer urinega kazalca, območje je na levi. Ni minusa.
3. P = y² + eˣ, zato je $`P_y=2y`$. V grdem eˣ ni y, zato izgine.
4. Q = xy + x² − sin 3y, zato je $`Q_x=y+2x`$. V grdem sin 3y ni x, zato izgine.
5. $`Q_x-P_y=y+2x-2y=2x-y`$.
6. Meje s skice. x gre od 2 do 3. y se začne pri 1 in konča na premici T₄T₃. Naklon je (5 − 4)/(3 − 2) = 1, pri x = 2 pa je y = 4, zato je premica y = x + 2.
7. Notranji integral po y (x je tukaj navadno število):

```math
\int_1^{x+2}(2x-y)\,dy=\Big(2xy-\frac{y^2}{2}\Big)\Big|_1^{x+2}=2x(x+2)-\frac{(x+2)^2}{2}-2x+\frac12
```

8. Zmnoži: 2x² + 4x − (x² + 4x + 4)/2 − 2x + 1/2 = 2x² + 4x − x²/2 − 2x − 2 − 2x + 1/2. Členi z x se pokrajšajo (4 − 2 − 2 = 0) in ostane $`\frac32x^2-\frac32`$.
9. Zunanji integral:

```math
\int_2^3\Big(\frac32x^2-\frac32\Big)dx=\Big(\frac{x^3}{2}-\frac{3x}{2}\Big)\Big|_2^3=\Big(\frac{27}{2}-\frac92\Big)-\Big(\frac82-\frac62\Big)=9-1=8
```

### Zdaj ti

1. $`\oint_C3y\,dx+5x\,dy`$ okoli krožnice x² + y² = 4, najprej v nasprotni smeri urinega kazalca, nato v smeri urinega kazalca.
2. $`\oint_C(x-y^3)\,dx+(x^3+e^{y^2})\,dy`$ okoli x² + y² = 1, v nasprotni smeri urinega kazalca.
3. C je **samo** zgornja polkrožnica x² + y² = 1 od (1, 0) do (−1, 0). Izračunaj $`\int_C(x^2-y)\,dx+\sin(y^2)\,dy`$. Namig: skleni jo.

<details>
<summary><b>Rešitve</b></summary>

1. $`Q_x-P_y=5-3=2`$, ploščina je 4π. V nasprotni smeri urinega kazalca **8π**, v smeri urinega kazalca **−8π**.
2. $`Q_x-P_y=3x^2-(-3y^2)=3(x^2+y^2)=3r^2`$. V polarnih koordinatah je $`\int_0^{2\pi}d\varphi\int_0^13r^2\cdot r\,dr=2\pi\cdot\frac34=`$ **3π/2**. Faktor r pride iz dx dy = r dr dφ.
3. Skleni jo z daljico od (−1, 0) do (1, 0). Potem je območje na levi. $`Q_x-P_y=0-(-1)=1`$, zato cela sklenjena pot da ploščino π/2. Na daljici je y = 0 in dy = 0: $`\int_{-1}^1x^2dx=\frac23`$. Polkrožnica = celota − daljica = **π/2 − 2/3**.

</details>

### Se ti je zataknilo?

- **Smer ni preverjena.** Pred računanjem na krivuljo nariši puščice.
- **Uporabljena sta $`P_x`$ in $`Q_y`$.** To je divergenca. Green gre navzkriž.
- **Nekaj grdega je še vedno tam** po računu $`Q_x-P_y`$. Skoraj vedno je kriv napačen odvod.
- **Green je uporabljen na nesklenjeni krivulji.** Najprej jo skleni, nato odštej kos, ki ga dodaš.

### Korak znaš, ko

rešiš `2025_2 no. 4` na prazen list in pri vsaki sklenjeni krivulji poveš »na levi« ali »na desni, torej minus«, še preden napišeš formulo.

### Naprej

- Preberi [P15](<../originals/Matematika III/1 Predavanja/P15 - Greenova formula (2022).pdf>) str. 3–4 in str. 6–7 (ploščina z Greenovo formulo).
- Rešen primer s krivuljo v smeri urinega kazalca: [Sklop 07](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 07 - Krivuljni integrali - 2026.pdf>) str. 8–9.
- Glavne naloge: domača naloga a) in domača naloga b) v Sklopu 07 na str. 9 (rezultata πR⁴/2 in 3a²/2, b je v smeri urinega kazalca), nato `2025_2 no. 4`.
- Če ostane čas, najprej reši `K2 2017 no. 2`, ker gre v smeri urinega kazalca. Nato reši še ostale naloge s [seznama za korak 8](PLAN.md#step-8-green).

---

## Korak 9: Ploskovni integrali

### V enem stavku

Enako kot korak 7, le da imaš namesto vrvice ukrivljen list: koliko list tehta (1. vrsta) ali koliko teče skozenj (2. vrsta, pretok).

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **ploskovni integral** | surface integral | seštevanje po ploskvi |
| **površina**, pov(S) | area | ploskovni integral funkcije 1 |
| **površinska gostota** ρ | surface density | na kvadratni meter, na primer C/m² |
| **pretok** | flux | koliko teče skozi ploskev, pri vodi v m³/s |
| **normala** | normal | vektor, pravokoten na ploskev |
| **plašč valja** | lateral surface of a cylinder | stena brez dna in pokrova |
| **zunanja stran** | outer side | normala kaže ven |
| **(v smeri) stran od koordinatnega izhodišča** | away from the origin | v kateri smeri štejemo pretok |

### Ideja

Ploskev je podana z dvema parametroma, $`\vec r(u,v)`$, kot v koraku 2. Če se u malo poveča, se premakneš za $`\vec r_u\,du`$. Če se malo poveča v, se premakneš za $`\vec r_v\,dv`$. Ti dve puščici določata drobno ploščico. Njena ploščina je dolžina vektorskega produkta:

```text
            ________________
   r_v dv  /               /        ploščina ploščice  dS = |r_u × r_v| du dv
          /      dS       /
         /_______________/          r_u × r_v stoji pravokotno
               r_u du               na ploščico: to je normala n
```

Vektorski produkt po komponentah:

```math
\vec a\times\vec b=(a_2b_3-a_3b_2,\;\;a_3b_1-a_1b_3,\;\;a_1b_2-a_2b_1)
```

**1. vrsta** (masa, naboj, površina, povprečna temperatura): gostota · ploščina ploščice.

```math
\iint_S\rho\,dS=\iint_D\rho\,|\vec r_u\times\vec r_v|\,du\,dv=\iint_D\rho\,\sqrt{EG-F^2}\,du\,dv
```

kjer je $`E=\vec r_u\cdot\vec r_u`$, $`F=\vec r_u\cdot\vec r_v`$, $`G=\vec r_v\cdot\vec r_v`$. Koren je isto število kot dolžina vektorskega produkta. Uporabi, kar je krajše.

**2. vrsta** (pretok): mreža v reki. Voda, ki teče naravnost skozi mrežo, šteje v celoti, voda, ki teče vzdolž mreže, pa ne šteje. To izračuna skalarni produkt z normalo:

```math
\iint_S\vec V\cdot d\vec S=\iint_D\vec V\cdot(\vec r_u\times\vec r_v)\,du\,dv
```

To je oklepaj $`(\vec V,\vec r_u,\vec r_v)`$ iz načrta. Izračunaš ga lahko kot determinanto 3×3 ali tako, da narediš najprej vektorski, nato skalarni produkt. Tukaj **ni korena**, ker je ploščina ploščice že skrita v dolžini n.

Če $`\vec r_u\times\vec r_v`$ kaže na napačno stran, vektorja zamenjaj ali spredaj dodaj minus. Kam kaže, vidiš tako, da vstaviš eno lahko točko ploskve in pogledaš predznake.

### Reši z mano

**Lahek primer.** S je del ravnine z = 2x + 2y za 0 ≤ x ≤ 1, 0 ≤ y ≤ 1. Poišči njegovo maso pri gostoti ρ = x, nato pretok polja $`\vec V=(0,0,z)`$ navzgor.

1. Če je z izražen z x in y, ju vzemi za parametra: $`\vec r=(x,\,y,\,2x+2y)`$.
2. $`\vec r_x=(1,0,2)`$, $`\vec r_y=(0,1,2)`$.
3. Normala po zgornjem receptu: $`\vec r_x\times\vec r_y=(0\cdot2-2\cdot1,\;2\cdot0-1\cdot2,\;1\cdot1-0\cdot0)=(-2,-2,1)`$. Zadnje število je pozitivno, zato kaže navzgor. Prav.
4. Njena dolžina je √(4 + 4 + 1) = 3, zato je dS = 3 dx dy. Preveri z drugo formulo: E = 5, F = 4, G = 5 in √(25 − 16) = 3.
5. Masa: $`\int_0^1\int_0^1x\cdot3\,dx\,dy=3\cdot\frac12\cdot1=\frac32`$.
6. Pretok: (0, 0, z) · (−2, −2, 1) = z. Na ploskvi je z = 2x + 2y, zato je

```math
\int_0^1\!\int_0^1(2x+2y)\,dx\,dy=\int_0^1(1+2y)\,dy=1+1=2
```

Navzdol bi bil −2. Masa je z obeh strani enaka, 3/2.

**Izpitna naloga, 1. vrsta:** [2026_1 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2026_1.pdf>), 25 točk.

*Povprečna temperatura na S je $`\overline T=\frac{1}{\text{pov}(S)}\iint_ST\,dS`$. Poišči jo na polsferi x² + y² + z² = 1, z ≥ 0, če je T = 30y² (v °C).*

1. Površina cele sfere je 4πR². Polovica pri R = 1: pov(S) = 2π.
2. Parametriziraj. ϑ merimo od osi z, φ gre naokoli:
   $`\vec r=(\cos\varphi\sin\vartheta,\;\sin\varphi\sin\vartheta,\;\cos\vartheta)`$, 0 ≤ φ ≤ 2π, 0 ≤ ϑ ≤ π/2 (samo zgornja polovica).
3. Odvoda:
   - $`\vec r_\varphi=(-\sin\varphi\sin\vartheta,\;\cos\varphi\sin\vartheta,\;0)`$
   - $`\vec r_\vartheta=(\cos\varphi\cos\vartheta,\;\sin\varphi\cos\vartheta,\;-\sin\vartheta)`$
4. Večkrat uporabi sin² + cos² = 1:
   - $`E=\sin^2\vartheta\,(\sin^2\varphi+\cos^2\varphi)=\sin^2\vartheta`$
   - $`F=-\sin\varphi\cos\varphi\sin\vartheta\cos\vartheta+\sin\varphi\cos\varphi\sin\vartheta\cos\vartheta+0=0`$
   - $`G=\cos^2\vartheta\,(\cos^2\varphi+\sin^2\varphi)+\sin^2\vartheta=1`$
5. Torej je dS = √(sin²ϑ) dφ dϑ = sin ϑ dφ dϑ, ker je tukaj sin ϑ ≥ 0.
6. Funkcija na ploskvi: 30y² = 30 sin²φ sin²ϑ. Skupaj z dS dobimo sin³ϑ. Spremenljivki sta ločeni, zato zmnoži dva enojna integrala:

```math
\iint_ST\,dS=30\int_0^{2\pi}\sin^2\varphi\,d\varphi\;\cdot\int_0^{\pi/2}\sin^3\vartheta\,d\vartheta
```

7. Prvi: sin²φ = (1 − cos 2φ)/2, kosinus pa da po celem krogu 0. Rezultat: 2π/2 = π.
8. Drugi: sin³ϑ = (1 − cos²ϑ) sin ϑ. Vpelji t = cos ϑ, dt = −sin ϑ dϑ. Ko gre ϑ od 0 do π/2, gre t od 1 do 0. Minus iz dt obrne meji, zato je spet od 0 do 1:

```math
\int_0^{\pi/2}(1-\cos^2\vartheta)\sin\vartheta\,d\vartheta=\int_0^1(1-t^2)\,dt=1-\frac13=\frac23
```

9. Skupaj 30 · π · 2/3 = 20π. Povprečje: 20π/(2π) = **10 °C**.

**Izpitna naloga, pretok:** [2023_4 no. 5](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2023_4.pdf>), 25 točk.

*Poišči pretok vode skozi S: y = x², 0 ≤ x ≤ 2, 0 ≤ z ≤ 3, če je hitrost $`\vec V=(y,2,xz)`$.*

1. Tukaj je y odvisen od x, z pa je prost. Zato sta parametra x = u in z = v: $`\vec r=(u,\,u^2,\,v)`$, 0 ≤ u ≤ 2, 0 ≤ v ≤ 3.
2. $`\vec r_u=(1,2u,0)`$, $`\vec r_v=(0,0,1)`$.
3. $`\vec r_u\times\vec r_v=(2u\cdot1-0\cdot0,\;0\cdot0-1\cdot1,\;1\cdot0-2u\cdot0)=(2u,-1,0)`$.
4. Polje na ploskvi: (u², 2, uv).
5. Skalarni produkt: u²·2u + 2·(−1) + 0 = 2u³ − 2.
6. Najprej integriraj po v. Ker v funkciji ni v, dobiš samo faktor 3:

```math
\int_0^2 3\,(2u^3-2)\,du=\Big(\frac{6u^4}{4}-6u\Big)\Big|_0^2=24-12=12
```

Naloga ne pove, katera smer šteje. Uradna rešitev uporabi $`\vec r_u\times\vec r_v`$ in dobi 12. Z drugo normalo je rezultat −12. V takem primeru zapiši, katero normalo izbereš.

### Zdaj ti

Kratki obliki dS za nalogi 1 in 2 sta iz tabele v [načrtu, korak 9](PLAN.md#step-9-surface-integrals).

1. Površina plašča valja x² + y² = 9, 0 ≤ z ≤ 2. Uporabi dS = R dφ dz.
2. Masa stožca z = √(x² + y²), 0 ≤ z ≤ 1, pri gostoti ρ = z. Uporabi dS = √2 · r dr dφ.
3. Pretok polja $`\vec V=(x,y,0)`$ navzven skozi plašč x² + y² = 4, 0 ≤ z ≤ 3.

<details>
<summary><b>Rešitve</b></summary>

1. R = 3: $`\int_0^{2\pi}\int_0^23\,dz\,d\varphi=3\cdot2\pi\cdot2=`$ **12π**.
2. Na stožcu je z = r: $`\sqrt2\int_0^{2\pi}d\varphi\int_0^1r\cdot r\,dr=\sqrt2\cdot2\pi\cdot\frac13=`$ **2√2π/3**.
3. $`\vec r=(2\cos\varphi,2\sin\varphi,z)`$, $`\vec r_\varphi\times\vec r_z=(2\cos\varphi,2\sin\varphi,0)`$, kar kaže navzven. V je isti vektor, zato je skalarni produkt 4cos²φ + 4sin²φ = 4. Nato 4 · 2π · 3 = **24π**.

</details>

### Se ti je zataknilo?

- **En r je odveč ali manjka.** Če sta parametra x in y in šele pozneje preideš na polarne koordinate, dodaj faktor r. Če sta parametra že od začetka r in φ, ga vektorski produkt že vsebuje. Ne dodajaj še enega (Sklop 09, str. 2, pokaže oba načina).
- **Koren pri pretoku ali manjkajoč koren pri masi.** Masa: dolžina n, torej koren. Pretok: sam vektor n, brez korena.
- **V integralu so ostali x, y ali z.** Vse zamenjaj s parametroma.
- **Na sferi ali valju je R število.** Po njem ne integriraš.
- **Pretok iz sfere z napačnim vrstnim redom.** $`\vec r_\varphi\times\vec r_\vartheta`$ kaže **noter**, $`\vec r_\vartheta\times\vec r_\varphi`$ kaže **ven** (Sklop 08, str. 7). To potrebuješ v `2025_3 no. 4`.
- V »… dy dz + … dz dx + … dx dy« prvi člen pripada P, drugi Q, tretji R.

### Korak znaš, ko

za sfero s polmerom R brez zapiskov izpelješ dS = R² sin ϑ dφ dϑ, tako kot v točkah 2 do 5 zgoraj, le da je pred vsako komponento R.

### Naprej

- Preberi [P17](<../originals/Matematika III/1 Predavanja/P17 - Ploskovni integral 1. in 2. vrste (2020).pdf>) str. 7–9 (1. vrsta) in str. 11–15 (2. vrsta). Na str. 14 je kratka formula za z = z(x, y).
- Rešeni primeri: [Sklop 08](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 08 - Ploskovni integrali - 2026.pdf>) str. 1–2 in str. 4–5 (1. vrsta), str. 7–8 (pretok skozi sfero).
- Majhno tabelo za dS v [načrtu, korak 9](PLAN.md#step-9-surface-integrals) se nauči na pamet.
- Glavne naloge, 1. vrsta: `2021_3 no. 3`, `K2 2023 no. 2`, `2026_1 no. 4` na prazen list.
- Glavne naloge, 2. vrsta: `2017_2 no. 3`, `2023_4 no. 5` na prazen list, `2025_3 no. 4`.
- Ostale naloge s seznamov reši, če ostane čas.

---

## Korak 10: Gauss

### V enem stavku

Kar izteče skozi celo lupino telesa, je enako temu, kar dajo vse pipe v njem. Zato težek pretok postane trojni integral div V.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **Gaussov izrek** | Gauss (divergence) theorem | pretok navzven = trojni integral divergence |
| **zaključena / sklenjena ploskev** | closed surface | lupina brez lukenj |
| **rob telesa, površina telesa** | edge (surface) of a body | cela lupina, tudi dno in pokrov |
| **navzven orientirana, zunanja stran** | oriented outwards | normala kaže iz telesa |
| **sfera, krogla** | sphere, ball | sfera je samo lupina, krogla je polno telo |

### Ideja

Predstavljaj si zaprto sobo s pipami. Vode ne moreš stisniti. Če iz pip priteče 6 litrov na sekundo, mora skozi stene odteči 6 litrov na sekundo. Kje točno odteče, ni pomembno.

```math
\iint_S\vec V\cdot d\vec S=\iiint_W\operatorname{div}\vec V\,dx\,dy\,dz
```

W je telo, S je njegova cela lupina z normalo navzven.

**Če ploskev ni sklenjena, ji dodaj pokrov.** Skleda je zgoraj odprta, zato voda tam uhaja. Zapri jo z ravnim pokrovom. Potem Gauss velja za skledo in pokrov skupaj, pokrov pa na koncu odšteješ:

```text
        pokrov S2, normala navzgor (iz telesa)
              ↑     ↑
        ___________________
        \                 /
         \    telo W     /          skleda  =  trojni integral  −  pokrov
      ↙   \             /   ↘
           \___________/
                 ↓                  skleda S1, normala navzven
```

Pokrov je raven, zato je pretok skozenj kratka naloga iz koraka 9.

### Reši z mano

**Lahek primer.** Pretok polja $`\vec V=(x,2y,3z)`$ iz kocke 0 ≤ x, y, z ≤ 1.

1. Sklenjena lupina: Gauss.
2. div V = 1 + 2 + 3 = 6, povsod enako.
3. 6 · prostornina = 6 · 1 = **6**.

Preveri s šestimi stenami. Na steni x = 1 je normala (1, 0, 0), V · n = x = 1, ploščina 1, pretok 1. Na x = 0 dobimo V · n = −x = 0. Podobno da y = 1 pretok 2, z = 1 pretok 3, y = 0 in z = 0 pa data 0. Skupaj 1 + 2 + 3 = 6. Šest integralov ali ena vrstica z Gaussom.

**Izpitna naloga, sklenjeno telo:** [2017_3 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2017_3.pdf>).

*Pretok polja $`\vec V=(x^2+2xz+z^2,\;10xy+2yz-x^2z^2,\;12xz-2z^2)`$ skozi sklenjeno površino telesa x ≥ 0, y ≥ 0, z ≥ 0, x + y + z ≤ 1.*

1. div V: $`P_x=2x+2z`$, $`Q_y=10x+2z`$, $`R_z=12x-4z`$. Vsota je 24x + 4z − 4z = 24x. Kratko in lepo, kar je dober znak.
2. Telo je vogal pod ravnino z = 1 − x − y. Dno je z = 0, streha je z = 1 − x − y. Na dnu (z = 0) je rob x + y = 1, zato gre y od 0 do 1 − x, x pa od 0 do 1.
3. Po z: v 24x ni z, zato ga samo pomnožiš z višino: 24x(1 − x − y).
4. Po y. Piši c = 1 − x, kar je tukaj navadno število:

```math
24x\int_0^{c}(c-y)\,dy=24x\Big(c^2-\frac{c^2}{2}\Big)=12x\,(1-x)^2
```

5. Po x: 12x(1 − 2x + x²) = 12x − 24x² + 12x³, zato je

```math
\int_0^1(12x-24x^2+12x^3)\,dx=6-8+3=1
```

Pretok je **1**. Po definiciji so potrebni štirje ločeni ploskovni integrali.

**Izpitna naloga, s pokrovom:** [K2 2024 no. 5](<../originals/Matematika III/3 Naloge in izpiti/Kolokvij 2/kol_mat3_2024_2.pdf>), 25 točk.

*S pomočjo ustreznega integralskega izreka izračunaj pretok polja $`\vec V=(\cos^2(y^2),\;x^2+3y,\;-3\sin^2(y^2))`$ skozi tisti del ploskve z = x² + 3x + y² − 2y − 3, kjer je z ≤ 3x − 2y, v smeri stran od izhodišča.*

*A) Načrt*

1. Pretok, odprta ploskev, grdo polje: Gauss s pokrovom. S₁ je dana skleda (x² + y² s plusom se odpira navzgor). Pokrov S₂ je del ravnine z = 3x − 2y.
2. Smer. Pokrov ima pri x = y = 0 višino z = 0, zato izhodišče leži na pokrovu. Skleda ima tam z = −3, torej je pod njim. »Stran od izhodišča« zato pomeni ven iz sklede. To je zunanja stran telesa, kot zahteva Gauss.

*B) Trojni integral*

3. div V = 0 + 3 + 0 = 3. V cos²(y²) ni x in v sin²(y²) ni z, zato oba izgineta.
4. Kje se skleda in pokrov srečata? x² + 3x + y² − 2y − 3 = 3x − 2y, torej je x² + y² = 3. Območje D je krog s polmerom √3.
5. Višina telesa = pokrov − skleda = (3x − 2y) − (x² + 3x + y² − 2y − 3) = 3 − x² − y² = 3 − r².
6. Cilindrične koordinate, ne pozabi faktorja r:

```math
\iiint_W3\,dV=3\int_0^{2\pi}d\varphi\int_0^{\sqrt3}(3-r^2)\,r\,dr=3\cdot2\pi\cdot\Big(\frac{3r^2}{2}-\frac{r^4}{4}\Big)\Big|_0^{\sqrt3}=6\pi\Big(\frac92-\frac94\Big)=\frac{27\pi}{2}
```

Ko zmnožiš, dobiš (3 − r²) r = 3r − r³, od tod 3r²/2 in r⁴/4. Na zgornji meji je r² = 3 in r⁴ = 9.

*C) Pokrov*

7. $`\vec r=(x,y,3x-2y)`$, $`\vec r_x=(1,0,3)`$, $`\vec r_y=(0,1,-2)`$.
8. $`\vec r_x\times\vec r_y=(0\cdot(-2)-3\cdot1,\;3\cdot0-1\cdot(-2),\;1)=(-3,2,1)`$. Kaže navzgor. Pokrov je na vrhu telesa, zato navzgor pomeni ven. Prav.
9. V skalarnem produktu se grda dela srečata: −3cos² − 3sin² = −3(cos² + sin²) = −3.

```math
-3\cos^2(y^2)+2(x^2+3y)-3\sin^2(y^2)=2x^2+6y-3
```

10. Integriraj po krogu x² + y² ≤ 3, člen za členom:
    - −3 · ploščina = −3 · 3π = −9π
    - 6y da 0, ker se pozitivna in negativna polovica kroga izničita
    - $`2x^2=2r^2\cos^2\varphi`$: $`\;2\int_0^{\sqrt3}r^2\cdot r\,dr\int_0^{2\pi}\cos^2\varphi\,d\varphi=2\cdot\frac94\cdot\pi=\frac{9\pi}{2}`$. Po celem krogu da cos² vrednost π, enako kot sin² v koraku 9.

    Pokrov = −9π + 9π/2 = −9π/2.

*D) Odštej pokrov*

```math
\text{skleda}=\frac{27\pi}{2}-\Big(-\frac{9\pi}{2}\Big)=\frac{36\pi}{2}=18\pi
```

### Zdaj ti

1. Pretok polja $`\vec V=(x+y^2,\;3y+e^z,\;z)`$ iz sfere x² + y² + z² = 4. Prostornina krogle je 4πR³/3.
2. Pretok polja $`\vec V=(x^3,y^3,0)`$ navzven skozi celo površino valja x² + y² ≤ 1, 0 ≤ z ≤ 2.
3. Kupola z = 1 − x² − y², z ≥ 0, pretok polja $`\vec V=(x,\,y,\,z+1)`$ **navzgor**. Samo kupola, brez dna.

<details>
<summary><b>Rešitve</b></summary>

1. div V = 1 + 3 + 1 = 5, prostornina je 4π·8/3 = 32π/3. Pretok je **160π/3**.
2. div V = 3x² + 3y² = 3r². $`\int_0^{2\pi}d\varphi\int_0^1dr\int_0^23r^2\cdot r\,dz=2\pi\cdot\frac34\cdot2=`$ **3π**.
3. div V = 3. $`3\cdot2\pi\int_0^1(1-r^2)\,r\,dr=6\pi\cdot\frac14=\frac{3\pi}{2}`$. Tukaj je »pokrov« dno z = 0 in **ven pomeni navzdol**: n = (0, 0, −1). Na njem je V · n = −(0 + 1) = −1, krat ploščina π da −π. Kupola = 3π/2 − (−π) = **5π/2**.

</details>

### Se ti je zataknilo?

- **Normala pokrova kaže v telo.** Vsakič se vprašaj: je pokrov na vrhu (potem navzgor) ali na dnu (potem navzdol)?
- **Pokrov ni odštet** ali pa se je izgubil minus. Najprej napiši »S₁ = trojni integral − S₂«, nato vstavi števila v oklepajih.
- **Gauss je uporabljen na odprti ploskvi brez pokrova.** Preveri, ali naloga poda celo telo ali samo »tisti del ploskve«.
- **Manjka faktor r** v cilindričnih koordinatah ali r² sin ϑ v sferičnih.
- **Izpit iz teorije:** če polje nekje v telesu ni definirano (na primer 1/r² v izhodišču), Gaussovega izreka tam ne smeš uporabiti.

### Korak znaš, ko

brez pomoči rešiš `K2 2025 no. 5`. Tam je pokrov **pod** telesom, zato njegova normala kaže navzdol. Rezultat je 16π.

### Naprej

- Preberi [P18](<../originals/Matematika III/1 Predavanja/P18 - Gaussov in Stokesov izrek (2020).pdf>) str. 3–6.
- Rešen primer: [Sklop 09](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 09 - Integralski izreki - 2026 - NI ŠE CELOTA.pdf>) str. 5–6. Pri domači nalogi b) na str. 6 je v natisnjenem rezultatu verjetno napaka. Moj izračun da R²H(2R/3 + πH/8), torej H tam, kjer je na listu π.
- Glavne naloge, sklenjene ploskve: `2018_2 no. 2`, `2017_3 no. 4` na prazen list, `2026_4 no. 5`.
- Glavne naloge, s pokrovom: `K2 2025 no. 5`, `K2 2024 no. 5` na prazen list. Tretja, `2018_4 no. 5`, je najtežja na seznamu, zato jo reši zadnjo.
- Ostale naloge s [seznama za korak 10](PLAN.md#step-10-gauss) reši, če ostane čas.

---

## Korak 11: Stokes

### V enem stavku

To je Green za krivuljo, ki ne leži ravno na tleh: potisk vzdolž sklenjene krivulje v prostoru je enak pretoku rot V skozi katero koli ploskev, napeto čez to krivuljo.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **Stokesov izrek, Stokesova formula** | Stokes' theorem | krivuljni integral naokoli = pretok rotorja skozi ploskev |
| **presek med ploskvama** | intersection of two surfaces | krivulja, v kateri se ploskvi sekata |
| **v smeri urinega kazalca** | clockwise | tako, kot se vrtijo kazalci na uri |
| **v nasprotni smeri urinega kazalca** | counterclockwise | obratno |
| **gledano iz izhodišča** | seen from the origin | tvoje oko je v (0, 0, 0) |
| **projekcija na xy ravnino** | projection on the xy plane | senca na tleh |

### Ideja

Žico upogni v sklenjeno zanko in jo pomoči v milnico. Žica je C, milna opna je S. Vsi majhni vrtinci v opni se v notranjosti izničijo, tako kot pri Greenu, in ostane samo žica.

```math
\oint_C\vec V\cdot d\vec r=\iint_S\operatorname{rot}\vec V\cdot d\vec S
```

V opno lahko pihneš, da se izboči. Rezultat ostane enak, ker je žica ista. Zato izberi **najlažjo** opno. Na izpitih C običajno leži v neki ravnini in takrat je najboljša izbira raven kos te ravnine.

Desna stran je pretok, tega pa že znaš izračunati iz koraka 9. Le polje je zdaj rot V.

### Reši z mano

**Lahek primer.** $`\vec V=(-y,\,x,\,z)`$, C je krožnica x² + y² = 1 na višini z = 2, od zgoraj gledano v nasprotni smeri urinega kazalca.

1. rot V = (0 − 0, 0 − 0, 1 − (−1)) = (0, 0, 2).
2. Opna: raven krog na višini z = 2. Gledaš od zgoraj in vidiš nasprotno smer urinega kazalca, zato normala kaže proti tebi, navzgor: (0, 0, 1).
3. rot V · n = 2. Pretok = 2 · ploščina = 2 · π = **2π**.

Preveri s hojo po krivulji: $`\vec r=(\cos t,\sin t,2)`$, $`\dot{\vec r}=(-\sin t,\cos t,0)`$. V · ṙ = sin²t + cos²t + 0 = 1, od 0 do 2π je to 2π. Enako.

**Izpitna naloga:** [2017_4 no. 4](<../originals/Matematika III/3 Naloge in izpiti/Izpiti/izp_mat3_2017_4.pdf>).

*S pomočjo Stokesove formule izračunaj $`\int_C\vec V\cdot d\vec r`$ za*

```math
\vec V=(y^2-z^2-3y+2z,\;\;z^2-x^2-3z+2x,\;\;x^2-y^2-3x+2y)
```

*C je presek med x + y + z = 2 in x² + y² = 4, orientiran v smeri urinega kazalca, gledano iz izhodišča.*

1. rot V, počasi. Minus pred oklepajem spremeni vse predznake v njem, zato je −(2z − 3) = −2z + 3:
   - $`R_y-Q_z=(-2y+2)-(2z-3)=5-2y-2z`$
   - $`P_z-R_x=(-2z+2)-(2x-3)=5-2x-2z`$
   - $`Q_x-P_y=(-2x+2)-(2y-3)=5-2x-2y`$
2. Opna S: del **ravnine** znotraj valja. Iz x + y + z = 2 dobimo z = 2 − x − y, zato je $`\vec r=(x,\,y,\,2-x-y)`$.
3. $`\vec r_x=(1,0,-1)`$, $`\vec r_y=(0,1,-1)`$.
4. $`\vec r_x\times\vec r_y=(0\cdot(-1)-(-1)\cdot1,\;(-1)\cdot0-1\cdot(-1),\;1)=(1,1,1)`$.
5. Smer. V smeri urinega kazalca, gledano iz izhodišča: normala kaže stran od izhodišča. Ravnina je x + y + z = 2 in 2 > 0, zato (1, 1, 1) kaže stran od izhodišča. Imamo pravo normalo, ni minusa.
6. Skalarni produkt: seštej vse tri komponente.

```math
\operatorname{rot}\vec V\cdot(1,1,1)=15-4x-4y-4z=15-4(x+y+z)=15-4\cdot2=7
```

Na ravnini je x + y + z enako 2. Zato je naloga sestavljena tako.

7. D je senca opne na tleh: krog x² + y² ≤ 4 s ploščino π·2² = 4π.
8. Rezultat: 7 · 4π = **28π**.

Poglej, kako malo je bilo integriranja. Skoraj vse delo so rotor, normala in smer.

### Zdaj ti

1. $`\vec V=(z,x,y)`$, C je krožnica x² + y² = 4 v ravnini z = 0, od zgoraj gledano v nasprotni smeri urinega kazalca.
2. $`\vec V=(2y,\,0,\,x)`$, C je presek med z = 2x + 3 in x² + y² = 1, od zgoraj gledano v nasprotni smeri urinega kazalca.
3. $`\vec V=(z,x,y)`$, C je trikotnik (2, 0, 0) → (0, 2, 0) → (0, 0, 2) → (2, 0, 0).

<details>
<summary><b>Rešitve</b></summary>

1. rot V = (1 − 0, 1 − 0, 1 − 0) = (1, 1, 1). Normala je (0, 0, 1), skalarni produkt 1, ploščina 4π. Rezultat je **4π**.
2. rot V = (0 − 0, 0 − 1, 0 − 2) = (0, −1, −2). $`\vec r_x\times\vec r_y=(1,0,2)\times(0,1,0)=(-2,0,1)`$, navzgor, pravilno. Skalarni produkt je −2, senca ima ploščino π. Rezultat je **−2π**.
3. Ravnina je x + y + z = 2, normala pa (1, 1, 1) ali (−1, −1, −1). Senca gre (2, 0) → (0, 2) → (0, 0), kar je od zgoraj nasprotna smer urinega kazalca, zato navzgor: (1, 1, 1). rot V = (1, 1, 1), skalarni produkt je 3. Senca je trikotnik s ploščino 2·2/2 = 2. Rezultat je **6**.

</details>

### Se ti je zataknilo?

- **Opna je ravnina, ne valj.** Valj pove samo, kako velika je senca.
- **V integralu je še vedno z.** Zamenjaj ga z enačbo ravnine, z = 2 − x − y.
- **Ploščina sence, ne nagnjene elipse.** Nagib je že v $`\vec r_x\times\vec r_y`$.
- **Ravnina gre skozi izhodišče.** Takrat »gledano iz izhodišča« ne pove jasno, katera stran je prava. To se zgodi v `2021_1 no. 3` in `2024_2 no. 5`, glej opombo v [načrtu, korak 11](PLAN.md#step-11-stokes).

### Korak znaš, ko

brez pomoči rešiš `2022_4 no. 5`. Naloga je skoraj enaka rešenemu primeru. Rezultat je 20π. Težji preizkus je `2022_1 no. 5`, kjer na dva načina dobiš −16π.

### Naprej

- Preberi [P18](<../originals/Matematika III/1 Predavanja/P18 - Gaussov in Stokesov izrek (2020).pdf>) str. 8–9 in [P19](<../originals/Matematika III/1 Predavanja/P19 - Stokesov izrek, kompleksna funkcija (2020).pdf>) str. 6–7.
- Glavne naloge: [Sklop 09](<../originals/Matematika III/2 Vaje/Avditorne (as. Cafuta)/Sklop 09 - Integralski izreki - 2026 - NI ŠE CELOTA.pdf>) a) na str. 1–2 (tam je rešena, pokrij jo), d) na str. 4 (domača naloga, rezultat −1), nato `2017_4 no. 4` na prazen list.
- Ostale naloge s [seznama za korak 11](PLAN.md#step-11-stokes) reši, če ostane čas. Najprej vzemi `2022_4 no. 5`.
- Po tem koraku na svoj [list A4](PLAN.md#a4-sheet) zapiši Greena, Gaussa in Stokesa s pravili za smer. Po urniku so koraki 12 do 16 pred temi, zato pojdi na [Lekcije 3](LESSONS-3.md), če jih še nimaš narejenih.
