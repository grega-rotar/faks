# Osnove elektrotehnike II od začetka, 2. del: izmenična vezja in stikala

Lekcije B5 do B8. Prej potrebuješ F1 do F7 iz [lekcij 1](LESSONS-1.md): Ohm, Kirchhoff, kondenzator in tuljava, kompleksna števila. Nekaj drugih izrazov je razloženih sproti.

**Začni tukaj, če hočeš najbolj zanesljive točke.** Izpit ima pet nalog. Na 8 izpitih od januarja 2025 do septembra 2026 je bila ena naloga vedno izmenično vezje, na 7 od 8 pa je bil prehodni pojav (stikalo). To sta dve od petih nalog. Ponavlja se le nekaj vrst:

| Izpit | Izmenično vezje | Razloženo v | Prehodni pojav | Razloženo v |
|---|---|---|---|---|
| [2025_01_23](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | 4: sklopljeni tuljavi | B6 | 5: kondenzator se prazni | B8, 1. del |
| [2025_06_16](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | 5: resonanca | B6 | 4: toplota iz kondenzatorja | B8, 1. del |
| [2025_06_27](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | 5: poišči L, da bo φ = 0 | B6 | 4: kabel se prazni | B8, 1. del |
| [2025_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | 5: kompleksna moč | B5, 2. del | ni | |
| [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) | 5: impedanca iz moči; tudi 1: srednja in efektivna vrednost | B5, 2. del, in B5, 1. del | 4: kondenzator se polni | B8, 1. del |
| [2026_06_12](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | 4: sklopljeni tuljavi, Thevenin | B6 | 5: tuljava, energija | B8, 2. del |
| [2026_06_29](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | 4: kazalci, energija | B5, 1. del | 5: tuljava | B8, 2. del |
| [2026_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | 4: moč v trifaznem sistemu | B7 | 5: tuljava | B8, 2. del |

**Lekcije**

1. [B5, 1. del: kazalci in impedanca](#b5-part-1-phasors-and-impedance)
2. [B5, 2. del: moč v izmeničnih vezjih](#b5-part-2-power-in-ac-circuits)
3. [B6: resonanca, sklopljeni tuljavi, transformator](#b6-resonance-coupled-coils-transformer)
4. [B7: trifazni sistem](#b7-three-phase)
5. [B8, 1. del: stikalo in kondenzator](#b8-part-1-switch-and-capacitor)
6. [B8, 2. del: stikalo in tuljava](#b8-part-2-switch-and-coil)

B8 ne uporablja kompleksnih števil. Če se jih še bojiš, naredi najprej B8, nato B5, B6, B7.

**Kako brati.** Vsak rešen primer prepiši s pisalom, nato ga pokrij in naredi še enkrat. V lekcijah je v številih decimalna pika (0.5). Na izpitu je decimalna vejica (0,5).

**Viri.** »Zapiski« so [Zapiski OE II](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf>), strani so strani v PDF-ju. »Knjiga« je [Humar, Bulić, Sinigoj: Osnove elektrotehnike II (2018)](<../originals/Osnove elektrotehnike II/4 Literatura/Humar, Bulić, Sinigoj - Osnove elektrotehnike II (2018).pdf>), prav tako s stranmi v PDF-ju. »K2« je drugi **kolokvij**. Na večini Sivčevih prosojnic Vaja 8 do 10 manjkajo slike vezij, zato so tukaj omenjene samo tiste, ki so razumljive tudi brez slike.

---

## B5, 1. del: kazalci in impedanca

### V enem stavku

Napetost v vtičnici zaniha gor in dol 50-krat na sekundo, s kazalci pa takšno vezje rešiš z Ohmovim zakonom namesto z diferencialnimi enačbami.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **izmenični** | alternating, AC | vedno znova spreminja smer |
| **harmonični** | harmonic | ima obliko sinusa ali kosinusa |
| **amplituda**, $`U_m`$ | amplitude | največja vrednost vala |
| **efektivna vrednost**, $`U_{ef}`$ | RMS value | amplituda, deljena s $`\sqrt2`$ (samo za harmonični val) |
| **srednja vrednost**, $`U_{sr}`$ | mean value | povprečje ene periode |
| **perioda**, $`T`$ | period | čas enega celega nihaja, $`T=1/f`$ |
| **frekvenca**, $`f`$ | frequency | število nihajev na sekundo, v hertzih (Hz) |
| **krožna frekvenca**, $`\omega`$ | angular frequency | $`\omega = 2\pi f`$, v rad/s (piše se tudi s⁻¹) |
| **faza**, **fazni kot** | phase | kje v nihaju je val ob $`t=0`$ |
| **kazalec**, **kompleksor** | phasor | eno kompleksno število, ki shrani amplitudo in fazo |
| **impedanca**, $`\underline Z`$ | impedance | kompleksna upornost, v ohmih (Ω) |
| **admitanca**, $`\underline Y`$ | admittance | $`1/\underline Z`$, v siemensih (S) |
| **zaporedno** / **vzporedno** | in series / in parallel | drug za drugim / drug ob drugem |

### Ideja

**Val.** Harmonična napetost je videti tako:

```math
u(t) = U_m\cos(\omega t + \alpha)
```

Opišejo jo tri števila: amplituda $`U_m`$, hitrost nihanja $`\omega`$ in začetni kot $`\alpha`$ (alfa). V vezju z enim virom je **$`\omega`$ povsod ista**. Zato sta pri vsaki napetosti in vsakem toku neznani samo dve števili: amplituda in kot.

**Kazalec.** Dve števili lahko spraviš v eno kompleksno število. Predstavljaj si puščico: njena dolžina je amplituda, njena smer je kot.

```math
u(t) = U_m\cos(\omega t+\alpha)\quad\longleftrightarrow\quad \underline U = U_m\,e^{j\alpha}
```

Črta pod črko pomeni »kompleksno število«. $`e^{j\alpha}`$ pomeni »puščica dolžine 1 pod kotom $`\alpha`$« in $`e^{j\alpha}=\cos\alpha + j\sin\alpha`$. Elektrotehniki za imaginarno enoto pišemo $`j`$, $`j^2=-1`$, ker je $`i`$ že tok.

Primeri:

| V času | Kazalec |
|---|---|
| $`10\cos(\omega t)`$ V | $`10`$ V |
| $`10\cos(\omega t + 30^\circ)`$ V | $`10\,e^{j30^\circ}`$ V |
| $`10\sin(\omega t)`$ V | $`10\,e^{-j90^\circ}`$ V, ker je $`\sin x=\cos(x-90^\circ)`$ |

**Kaj R, L in C naredijo s puščico.** Iz lekcij F veš: $`u = Ri`$ za upor, $`u = L\,di/dt`$ za tuljavo, $`i = C\,du/dt`$ za kondenzator. Odvod $`\cos(\omega t)`$ je $`-\omega\sin(\omega t)`$, to pa je isto kot $`\omega\cos(\omega t+90^\circ)`$. Odvod torej naredi dvoje: pomnoži z $`\omega`$ in puščico zasuka za 90° v levo. Tudi množenje z $`j`$ puščico zasuka za 90° v levo. V tem je ves trik:

> **odvod po času = kazalec pomnoži z** $`j\omega`$

Tako za vse tri elemente velja Ohmov zakon, $`\underline U=\underline Z\,\underline I`$:

| Element | Impedanca $`\underline Z`$ | Admitanca $`\underline Y = 1/\underline Z`$ | Tok glede na napetost |
|---|---|---|---|
| **upor** | $`R`$ | $`1/R`$ | sta v fazi |
| **tuljava** | $`j\omega L`$ | $`\dfrac{1}{j\omega L}=-\dfrac{j}{\omega L}`$ | tok zaostaja za 90° |
| **kondenzator** | $`\dfrac{1}{j\omega C}=-\dfrac{j}{\omega C}`$ | $`j\omega C`$ | tok prehiteva za 90° |

Zakaj je $`1/j`$ enako $`-j`$? Števec in imenovalec pomnoži z $`j`$: $`\dfrac1j=\dfrac{j}{j\cdot j}=\dfrac{j}{-1}=-j`$.

Velikost $`\omega L`$ pogosto označimo z $`X_L`$, velikost $`1/(\omega C)`$ pa z $`X_C`$ (**reaktanca**), obe v ohmih. V nekaterih nalogah je minus že v reaktanci in piše $`X_C=-2\ \Omega`$.

**Združevanje.** Pravila so ista kot za upore:

- zaporedno se seštevajo impedance: $`\underline Z=\underline Z_1+\underline Z_2`$
- vzporedno se seštevajo admitance: $`\underline Y=\underline Y_1+\underline Y_2`$
- oba Kirchhoffova zakona veljata tudi za kazalce

**Štiri operacije s kompleksnimi števili, ki jih potrebuješ**

| Operacija | Kako | Primer |
|---|---|---|
| seštevanje | realni del k realnemu, imaginarni k imaginarnemu | $`(3+j4)+(1-j1)=4+j3`$ |
| dolžina | $`\lvert a+jb\rvert=\sqrt{a^2+b^2}`$ | $`\lvert3+j4\rvert=5`$ |
| kot | $`\arctan(b/a)`$, če je $`a>0`$; če je $`a<0`$, prištej ali odštej 180°; če je $`a=0`$, je kot +90° ($`b>0`$) ali −90° ($`b<0`$) | $`3+j4`$ ima kot 53.13° |
| množenje ali deljenje v obliki puščice | dolžini se množita ali delita, **kota se seštejeta ali odštejeta** | $`\dfrac{10e^{j50^\circ}}{2e^{j20^\circ}}=5e^{j30^\circ}`$ |

**Recept za vsako nalogo z izmeničnim vezjem**

```mermaid
flowchart LR
    A[Vir v času] --> B[Zapiši kot kosinus, nato kot kazalec]
    B --> C[R, L, C zamenjaj z Z ali Y]
    C --> D[Ohm in Kirchhoff]
    D --> E[Kazalec rezultata]
    E --> F[Nazaj v čas, če to sprašujejo]
```

### Reši z mano, lahek primer

**Upor R = 30 Ω in tuljava L = 0.1 H sta vezana zaporedno na $`u(t)=100\cos(400t)`$ V. Poišči tok.**

1. *Preberi vir.* Število pred $`t`$ je $`\omega=400`$ rad/s. Amplituda je 100 V, kot 0. Torej je $`\underline U=100`$ V.
2. *Tuljava.* $`j\omega L = j\cdot400\cdot0.1=j40\ \Omega`$.
3. *Zaporedno, torej seštej.* $`\underline Z = 30+j40\ \Omega`$.
4. *Dolžina.* $`\sqrt{30^2+40^2}=\sqrt{900+1600}=\sqrt{2500}=50\ \Omega`$.
5. *Kot.* $`\arctan(40/30)=53.13^\circ`$. Torej je $`\underline Z=50\,e^{j53.13^\circ}\ \Omega`$.
6. *Ohm.* Dolžini deli, kota odštej:

```math
\underline I=\frac{\underline U}{\underline Z}=\frac{100\,e^{j0^\circ}}{50\,e^{j53.13^\circ}}=2\,e^{-j53.13^\circ}\ \text{A}
```

7. *Nazaj v čas.* $`i(t)=2\cos(400t-53.13^\circ)`$ A. Minus pomeni, da tok zaostaja. Pri tuljavi je to prav.

*Preveri.* Na uporu je 30 · 2 = 60 V, na tuljavi 40 · 2 = 80 V. Vsota ni 140 V. Puščici sta pravokotni, zato je skupaj $`\sqrt{60^2+80^2}=100`$ V. Pravilno.

### Reši z mano, izpitna naloga

**Izpit [2026_06_29](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>), naloga 4.**

![Izpit 2026_06_29, naloga 4](../app/img/oe/2026_06_29/4q.webp)

Na kratko: vzporedno vezana upor in kondenzator napaja harmonični **tokovni** vir. R = 25 kΩ, C = 100 nF, $`i_g(t)=5\sin(\omega t+\pi/4)`$ mA, $`\omega=300`$ rad/s. Koliko energije je v kondenzatorju ob $`t_0=2`$ ms?

*Načrt.* Energija v kondenzatorju je $`W=\tfrac12Cu^2`$, zato potrebuješ $`u`$ ob 2 ms. Za $`u`$ potrebuješ kazalec $`\underline U`$.

1. *Sinus v kosinus.* Odštej 90°, kar je $`\pi/2`$: $`\sin(\omega t+\pi/4)=\cos(\omega t+\pi/4-\pi/2)=\cos(\omega t-\pi/4)`$.
2. *Kazalec vira.* $`\underline I_g=5\,e^{-j45^\circ}`$ mA.
3. *Vzporedno, torej uporabi admitance.*
   - upor: $`1/R=1/25000=4\cdot10^{-5}`$ S = 40 µS
   - kondenzator: $`j\omega C=j\cdot300\cdot100\cdot10^{-9}=j\,3\cdot10^{-5}`$ S = j30 µS
   - skupaj: $`\underline Y=(40+j30)`$ µS
4. *Oblika puščice.* Dolžina $`\sqrt{40^2+30^2}=50`$ µS, kot $`\arctan(30/40)=36.87^\circ`$.
5. *Napetost.* $`\underline U=\underline I/\underline Y`$, ker je $`\underline Y`$ obratna vrednost $`\underline Z`$:

```math
\underline U=\frac{5\cdot10^{-3}\,e^{-j45^\circ}}{50\cdot10^{-6}\,e^{j36.87^\circ}}=100\,e^{-j81.87^\circ}\ \text{V}
```

6. *Vrednost ob 2 ms.* Najprej $`\omega t_0=300\cdot0.002=0.6`$. **To je v radianih.** V stopinjah: $`0.6\cdot180/\pi=34.38^\circ`$.

```math
u(t_0)=100\cos(34.38^\circ-81.87^\circ)=100\cos(-47.49^\circ)=67.6\ \text{V}
```

7. *Energija.* $`W=\tfrac12\cdot100\cdot10^{-9}\cdot67.6^2=2.28\cdot10^{-4}`$ J = **228 µJ**. Tak je tudi uradni rezultat.

### Reši z mano, izpitna naloga: srednja in efektivna vrednost

**Izpit [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>), naloga 1.**

![Izpit 2026_02_09, naloga 1](../app/img/oe/2026_02_09/1q.webp)

Na kratko: napetost v 0.5 ms po ravni črti naraste od 0 do 30 V, v naslednjih 0.5 ms po ravni črti pade nazaj na 0 in tako naprej. Poišči **srednjo** in **efektivno** vrednost. To ni kosinus, zato ne smeš deliti s $`\sqrt2`$. Uporabi definiciji:

- *srednja vrednost* = ploščina pod eno periodo, deljena s $`T`$
- *efektivna vrednost* = napetost kvadriraj, izračunaj srednjo vrednost, koreni

1. *Perioda.* En trikotnik traja $`T=1`$ ms.
2. *Srednja vrednost.* Ploščina trikotnika je polovica osnovnice krat višina: $`\tfrac12\cdot1\cdot30=15`$ V·ms. Deli z 1 ms: $`U_{sr}=15`$ V.
3. *Efektivna vrednost.* Pot navzdol je zrcalna slika poti navzgor, zato zadošča polovica periode $`T_1=0.5`$ ms. Tam je $`u=30\,t/T_1`$. Integral $`t^2`$ je $`t^3/3`$:

```math
U_{ef}^2=\frac1{T_1}\int_0^{T_1}\left(\frac{30\,t}{T_1}\right)^2dt=\frac{900}{T_1^3}\cdot\frac{T_1^3}{3}=300\ \text{V}^2\quad\Rightarrow\quad U_{ef}=\sqrt{300}=17.3\ \text{V}
```

Uradna rezultata: 15 V in 17.32 V. Zapomni si: če napetost po ravni črti raste od 0 do vrha, je efektivna vrednost enaka vrhu, deljenemu s $`\sqrt3`$.

### Zdaj ti

1. Kondenzator C = 10 µF je priključen na $`u(t)=20\cos(500t+30^\circ)`$ V. Poišči $`i(t)`$.
2. R = 60 Ω je vezan zaporedno s kondenzatorjem, ki ima $`1/(\omega C)=80\ \Omega`$. Vir je $`\underline U=50`$ V. Poišči $`\underline I`$ kot dolžino in kot. Ali tok prehiteva ali zaostaja?
3. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>), naloga 2. $`R_2=100\ \Omega`$ je vezan zaporedno z vzporednim parom: $`R_1=50\ \Omega`$ in C = 1 µF. Vir je $`200\cos(\omega t)`$ V, $`\omega=10^4`$ s⁻¹. Poišči tok $`i(t)`$ skozi vir.

<details>
<summary>Rešitve</summary>

1. $`\omega C=500\cdot10^{-5}=0.005`$ S. $`\underline I=j\omega C\,\underline U`$: dolžina 0.005 · 20 = 0.1 A, kot 30° + 90° = 120°. Torej je $`i(t)=0.1\cos(500t+120^\circ)`$ A.
2. $`\underline Z=60-j80\ \Omega`$, dolžina 100 Ω, kot −53.13°. $`\underline I=0.5\,e^{+j53.13^\circ}`$ A. Kot je pozitiven, zato tok prehiteva, kot mora pri kondenzatorju.
3. Vzporedni par: $`\underline Y=1/50+j10^4\cdot10^{-6}=0.02+j0.01`$ S. Izračunaj obratno vrednost. Da $`j`$ izgine iz imenovalca, števec in imenovalec pomnoži s konjugirano vrednostjo (isto število z obrnjenim predznakom pri $`j`$, lekcija F7), tukaj $`0.02-j0.01`$. Imenovalec postane $`0.02^2+0.01^2`$: $`\dfrac{1}{0.02+j0.01}=\dfrac{0.02-j0.01}{0.0004+0.0001}=40-j20\ \Omega`$. Skupaj: $`140-j20\ \Omega`$, dolžina 141.4 Ω, kot −8.13°. $`\underline I=200/(140-j20)=1.41\,e^{j8.1^\circ}`$ A, torej $`i(t)=1.41\cos(\omega t+8.1^\circ)`$ A.

</details>

### Se ti je zataknilo?

- **Pomešani radiani in stopinje.** $`\omega t`$ dobiš v radianih, koti so pogosto v stopinjah. Preden sešteješ, eno od obojega pretvori. Preveri nastavitev DEG/RAD na kalkulatorju.
- **Sinus, uporabljen kot kosinus.** Najprej odštej 90°. (Če je v nalogi vse v sinusih in potrebuješ samo velikosti ali fazne razlike, to ni pomembno.)
- **Seštete dolžine.** $`\lvert\underline Z\rvert`$ za R = 30 in X = 40 je 50, ne 70.
- **Vzporedno seštete impedance.** Pri vzporedni vezavi seštej $`\underline Y`$, nato izračunaj obratno vrednost.

### Lekcijo znaš, ko

Nalogo z izpita 2026_06_29 rešiš brez pomoči na prazen papir in dobiš 228 µJ.

### Naprej

- Zapiski str. 87 do str. 93: ista snov v ročno pisanih zapiskih predavanj. Na str. 92 je tabela impedanc, na str. 96 tabela »čas in kompleksno«.
- [Vaja 09](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 09 - OE 2- AS.pdf>) str. 2: kondenzator 8 µF, amplituda 1 V, pri kateri frekvenci je tok 2.5 mA? (Rezultat: $`\omega=312.5`$ s⁻¹, f = 49.7 Hz.)
- Izpit [2024_01_25](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2024_01_25.pdf>) naloga 4 in [K2 2023_06_07](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2023_06_07.pdf>) naloga 4. V obeh je isto vezje RC s tokovnim virom, z rešitvama. Prva sprašuje po efektivni vrednosti naboja ($`\underline Q=C\,\underline U`$, nato deli s $`\sqrt2`$), druga po toplotni moči v danem trenutku ($`p=Ri_R^2`$).
- Posnetka: [Harmonična funkcija in njen kazalec](https://www.youtube.com/watch?v=pNafBVWWUsU), [Kazalci tokov in napetosti na elementih](https://www.youtube.com/watch?v=gI7eLrwtUvU).

---

## B5, 2. del: moč v izmeničnih vezjih

### V enem stavku

Moč v izmeničnem vezju ima dva dela: eden se res porabi (toplota, gibanje), drugi samo niha med virom in tuljavami ali kondenzatorji, oba pa shraniš v eno kompleksno število.

### Izrazi

| Izraz | Angleško | Oznaka, enota in pomen |
|---|---|---|
| **delovna moč** | active (real) power | $`P`$, vat (W): se res porabi |
| **jalova moč** | reactive power | $`Q`$, var: niha sem in tja |
| **navidezna moč** | apparent power | $`S`$, voltamper (VA): dolžina obeh skupaj |
| **kompleksna moč**, **kompleksor moči** | complex power | $`\underline S=P+jQ`$, VA |
| **faktor delavnosti** | power factor | $`\cos\varphi=P/S`$, brez enote |
| **kompenzacija jalove moči** | compensation | dodaš element, da je $`Q=0`$ |
| **breme** | load | tisto, kar porablja moč |
| **Theveninov nadomestni vir** | Thévenin source | en napetostni vir in ena impedanca zaporedno, ki se med dvema sponkama obnašata enako kot celo vezje |
| **konjugirano** | complex conjugate | imaginarnemu delu obrneš predznak: $`(a+jb)^*=a-jb`$ |

### Ideja

Predstavljaj si kozarec piva. Pivo je $`P`$, torej to, kar hočeš. Pena je $`Q`$ in v kozarcu prav tako zasede prostor. Kozarec mora biti dovolj velik za oboje, to je $`S`$. Tudi žice morajo prenesti tok za oboje.

```text
            S (dolžina) /|
                      /  |
                    /    |  Q
                  /  φ   |
                 +-------+
                     P
```

$`S=\sqrt{P^2+Q^2}`$ in $`\cos\varphi=P/S`$. Kot $`\varphi`$ (fi) je kot napetosti minus kot toka in je enak kotu impedance $`\underline Z`$.

**Formule.** Za kazalce, katerih dolžina je **amplituda**:

```math
\underline S=\tfrac12\,\underline U\,\underline I^{*}=\tfrac12\,\underline Z\,\lvert\underline I\rvert^2=\tfrac12\,\underline Y^{*}\,\lvert\underline U\rvert^2
```

Zvezdica obrne predznak kota toka. To je potrebno zato, ker iščemo *razliko* kotov, ne vsote. Zadnji dve obliki sledita iz prve z Ohmovim zakonom. Ker je $`\underline Y^*=1/\underline Z^*`$, lahko zadnjo zapišeš tudi kot $`\tfrac12\lvert\underline U\rvert^2/\underline Z^*`$. Izberi obliko glede na to, kaj poznaš: če poznaš tok, uporabi $`\underline Z`$, če poznaš napetost, uporabi $`\underline Y^*`$.

**Kdaj je v formuli ½?** To je najdražja majhna napaka pri tej temi.

| V nalogi piše | To je | Moč |
|---|---|---|
| $`u(t)=230\cos(\omega t)`$ V, »amplituda« | amplituda | $`\tfrac12\underline U\underline I^*`$ |
| $`U_{ef}=230`$ V, »efektivna«, »omrežje 230 V«, 230/400 V | efektivna vrednost | $`\underline U\underline I^*`$, brez ½ |

Zakaj: $`U_{ef}=U_m/\sqrt2`$ in $`I_{ef}=I_m/\sqrt2`$. Produkt obeh korenov je 2 in od tod pride ½.

**Predznaki.** Tuljava: $`Q>0`$ (**induktivni značaj**). Kondenzator: $`Q<0`$ (**kapacitivni značaj**). Upor: $`Q=0`$. Delovno moč porabljajo samo upori.

**Kompenzacija.** Motor je tuljava z uporom, zato ima $`Q>0`$. Vzporedno vezan kondenzator ima $`Q<0`$. C izberi tako, da se izničita. Potem po žicah teče samo koristni tok. Pri efektivni napetosti ima kondenzator $`\lvert Q_C\rvert=\omega C U_{ef}^2`$, torej

```math
C=\frac{Q}{\omega U_{ef}^2}
```

**Največja moč na bremenu** (**prilagoditev**, pogosta na kolokvijih). Vse razen bremena nadomesti s Theveninovim virom $`\underline U_{Th}`$ z notranjo impedanco $`\underline Z_{Th}=R_{Th}+jX_{Th}`$. Breme dobi največ delovne moči, ko je njegova impedanca konjugirana vrednost notranje impedance:

```math
\underline Z_b=\underline Z_{Th}^{*},\qquad P_{max}=\frac{\lvert\underline U_{Th}\rvert^2}{8R_{Th}}\ \text{(amplituda)}\quad\text{ali}\quad\frac{U_{Th,ef}^2}{4R_{Th}}\ \text{(efektivna)}
```

$`\underline Z_{Th}`$ poiščeš tako, da izklopiš vire (napetostni vir postane žica, tokovni vir prekinitev) in pogledaš v vezje skozi odprti sponki. $`\underline U_{Th}`$ je napetost na odprtih sponkah, ko viri delujejo. Če naloga sprašuje samo po najboljši $`\underline Z_b`$, je ne potrebuješ.

### Reši z mano, lahek primer

**Vezje iz 1. dela: 30 Ω in j40 Ω zaporedno, amplituda 100 V, $`\underline I=2e^{-j53.13^\circ}`$ A. Poišči P, Q, S in cos φ.**

1. *Kvadrat toka.* $`\lvert\underline I\rvert^2=2^2=4`$ A².
2. *Tok poznaš, zato uporabi* $`\underline Z`$. Podana je amplituda, zato je zraven ½:

```math
\underline S=\tfrac12\,(30+j40)\cdot4=60+j80\ \text{VA}
```

3. *Preberi.* P = 60 W, Q = 80 var, pozitivna, torej induktivna. Pri tuljavi je to prav.
4. *Dolžina.* $`S=\sqrt{60^2+80^2}=100`$ VA.
5. *Faktor delavnosti.* $`\cos\varphi=60/100=0.6`$.

*Preveri s prvo obliko.* $`\tfrac12\cdot100\cdot2\,e^{+j53.13^\circ}=100\,e^{j53.13^\circ}`$ VA. Ista puščica.

### Reši z mano, izpitna naloga

**Izpit [2025_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>), naloga 5.**

![Izpit 2025_09_03, naloga 5](../app/img/oe/2025_09_03/5q.webp)

Na kratko: R, L in C so vezani vzporedno. Poišči kompleksno moč, ki jo oddaja vir. R = 45 Ω, L = 0.25 H, C = 150 µF, $`u_g(t)=230\cos(200\,\text{s}^{-1}t)`$ V.

1. *Preberi vir.* $`\omega=200`$ rad/s. 230 stoji pred kosinusom, zato je to **amplituda**. Pri moči bo torej zraven ½.
2. *Vzporedno, torej admitance.*
   - upor: $`1/45=0.02222`$ S
   - kondenzator: $`\omega C=200\cdot150\cdot10^{-6}=0.03`$ S, torej $`+j0.03`$ S
   - tuljava: $`1/(\omega L)=1/(200\cdot0.25)=1/50=0.02`$ S, torej $`-j0.02`$ S
3. *Seštej.* $`\underline Y=0.02222+j(0.03-0.02)=0.02222+j0.01`$ S.
4. *Konjugiraj.* $`\underline Y^*=0.02222-j0.01`$ S.
5. *Napetost poznaš, zato uporabi obliko z* $`\underline Y^*`$. $`\tfrac12\cdot230^2=\tfrac12\cdot52900=26450`$.

```math
\underline S=26450\,(0.02222-j0.01)=(587.8-j264.5)\ \text{VA}
```

*Preveri.* Kondenzator ima večjo admitanco (0.03 proti 0.02), zato je vezje kapacitivno in mora biti Q negativna. In res je. Uradni rezultat je enak.

### Zdaj ti

1. [Vaja 09](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 09 - OE 2- AS.pdf>) str. 8. Motor je priključen na $`u=400\sin(\omega t)`$ V. Izmerjeni efektivni tok je 3.68 A in zaostaja za 25°. Poišči delovno, jalovo in navidezno moč.
2. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) naloga 3. Motor je priključen na $`U_{ef}=230`$ V, 50 Hz, ima P = 4.6 kW in cos φ = 0.8. Za koliko amperov se zmanjša efektivni tok, če jalovo moč v celoti kompenziraš? Dodatno: kateri C to naredi?
3. Izpit [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) naloga 5. Zaporedno z virom je $`\underline Z_B`$, nato C in L vzporedno. Poišči $`\underline Z_B`$, da bo moč vira $`\underline S=(230+j0)`$ VA. L = 800 µH, C = 150 µF, $`\omega=100\pi`$ s⁻¹, $`\lvert\underline U_g\rvert=23`$ V (amplituda).

<details>
<summary>Rešitve</summary>

1. 400 V je amplituda, zato je $`U_{ef}=400/\sqrt2=282.8`$ V. S = 282.8 · 3.68 = 1041 VA. P = S cos 25° = 943 W. Q = S sin 25° = 440 var.
2. Prej: S = P / cos φ = 4600 / 0.8 = 5750 VA, I = 5750 / 230 = 25 A. Potem: S = P = 4600 VA, I = 20 A. Tok se zmanjša za **5 A**. Dodatno: $`Q=\sqrt{5750^2-4600^2}=3450`$ var, $`C=3450/(100\pi\cdot230^2)=208`$ µF.
3. Iz $`\underline S=\tfrac12\lvert\underline U_g\rvert^2/\underline Z^*`$ je impedanca celega vezja $`\underline Z^*=23^2/(2\cdot230)=1.15\ \Omega`$. Je realna, zato je $`\underline Z=1.15\ \Omega`$. Vzporedni del: $`\omega C=0.0471`$ S, $`1/(\omega L)=1/0.2513=3.979`$ S, $`\underline Y=j(0.0471-3.979)=-j3.932`$ S, zato je $`\underline Z_{LC}=1/\underline Y=+j0.254\ \Omega`$. Torej je $`\underline Z_B=1.15-j0.254\ \Omega`$.

   **V uradni rešitvi piše −j2.54.** Pri danih podatkih je to desetkrat preveč. Preveri: vstavi $`\underline Z_B=1.15-j0.254`$ in $`\underline S`$ je 230 VA, vstavi −j2.54 in ni. Postopek v uradni rešitvi je enak kot tukaj, zato zaupaj postopku.

</details>

### Se ti je zataknilo?

- **½.** Vsakič se vprašaj: amplituda ali efektivna vrednost? Število pred kosinusom je amplituda.
- **Pozabljena zvezdica.** Potem ima Q napačen predznak. Preveri: tuljava plus, kondenzator minus.
- **Seštevanje S kot navadnih števil.** Dve bremeni s 5 VA in 5 VA nista skupaj 10 VA, razen če imata isti kot. Seštej P s P in Q s Q.

### Lekcijo znaš, ko

Še pred računom poveš, ali bo Q pozitivna ali negativna, in se rezultat s tem ujema.

### Naprej

- Zapiski str. 94 (kompleksna moč) in str. 95 do str. 96 (kompenzacija s primerom). Knjiga str. 163: kompenzacija. V primeru na str. 95 je 220 V efektivna vrednost, zato je na str. 96 $`Q=\omega CU^2`$ brez ½. V vrstici nad tem je še ½ za amplitude. Ne mešaj ju.
- [K2 2025_06_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2025_06_09.pdf>) naloga 4: največja moč, rezultat Im = 191.5 Ω. Namig: ko je tokovni vir izklopljen, breme vidi R in C vzporedno, $`\underline Z_{Th}=1/(1/R+j\omega C)=69.1-j191.5\ \Omega`$. Obrni predznak imaginarnega dela. Naslednja je [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) naloga 4, ki je malo težja.
- Posnetka: [Moč v kompleksnem](https://www.youtube.com/watch?v=j4vLXtw8NB8), [Kompenzacija jalove moči](https://www.youtube.com/watch?v=te_1A3lC4F8).

---

## B6: resonanca, sklopljeni tuljavi, transformator

### V enem stavku

Resonanca je frekvenca, pri kateri se tuljava in kondenzator izničita, sklopljeni tuljavi pa sta tuljavi, ki čutita magnetno polje druga druge, in tako polnilnik za telefon 230 V spremeni v majhno napetost.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **resonanca** | resonance | tuljava in kondenzator se izničita, vezje je videti kot upor |
| **povsem ohmski značaj**, **realni značaj** | purely resistive | imaginarni del je nič, $`\varphi=0`$ |
| **magnetni pretok** | magnetic flux | koliko magnetnega polja gre skozi tuljavo (lekcija F5) |
| **navitje**, **ovoj** | winding, turn | vsa navita žica, ena njena zanka; $`N`$ je število ovojev |
| **sklopljeni tuljavi** | coupled coils | del polja ene gre skozi drugo |
| **medsebojna induktivnost**, $`M`$ | mutual inductance | kako močno čutita druga drugo, v henryjih (H) |
| **faktor sklopa**, $`k`$ | coupling factor | od 0 (nič) do 1 (popolno) |
| **pika** | dot | oznaka, ki pove, kako je tuljava navita |
| **podpirata** / **nasprotujeta** | support / oppose | pretoka se seštejeta / odštejeta |
| **transformator** | transformer | dve navitji na enem železnem jedru |
| **primar** / **sekundar** | primary / secondary | stran z virom / stran z bremenom |
| **prestava**, $`n=N_1/N_2`$ | turns ratio | kolikokrat več ovojev ima primar |
| **Theveninova nadomestna impedanca** | Thévenin impedance | kar vidiš med dvema sponkama, ko so viri izklopljeni |

### Ideja

**Resonanca.** Pomisli na gugalnico. Če jo potiskaš v njenem ritmu, že majhen potisk povzroči veliko nihanje. V vezju energija niha med tuljavo in kondenzatorjem. Tuljava ima $`+j`$, kondenzator $`-j`$. Pri eni frekvenci sta enako velika in se izničita.

- zaporedno: $`\underline Z=R+j\left(\omega L-\dfrac{1}{\omega C}\right)`$
- vzporedno: $`\underline Y=\dfrac1R+j\left(\omega C-\dfrac{1}{\omega L}\right)`$

V obeh primerih je oklepaj nič, ko je $`\omega L=1/(\omega C)`$, torej $`\omega^2=1/(LC)`$ in

```math
\omega_0=\frac{1}{\sqrt{LC}},\qquad f_0=\frac{\omega_0}{2\pi}
```

**Ta formula velja samo za čisto zaporedno ali čisto vzporedno vezje.** Za vsa druga vezja uporabi definicijo:

> resonanca, $`\varphi=0`$, »ohmski značaj« in »Q = 0« pomenijo isto: **imaginarni del je nič**, in sicer pri $`\underline Z`$ ali pri $`\underline Y`$, kar je lažje.

**Sklopljeni tuljavi.** Napetost na tuljavi nastane zaradi spreminjanja njenega lastnega toka in tudi zaradi spreminjanja toka druge tuljave:

```math
\underline U_1=j\omega L_1\underline I_1\pm j\omega M\underline I_2,\qquad \underline U_2=\pm j\omega M\underline I_1+j\omega L_2\underline I_2
```

kjer je $`M=k\sqrt{L_1L_2}`$. Pri tem vsak tok vstopa v svojo tuljavo na tistem koncu, kjer je plus njene napetosti.

**Pravilo pik** za predznak:

- oba toka pri piki **vstopata** ali oba pri piki **izstopata**: **plus**
- eden vstopa, drugi izstopa: **minus**

Dve zaporedno vezani tuljavi: $`L=L_1+L_2\pm2M`$, plus, če se podpirata.

**Idealni transformator.** Ves pretok gre skozi obe navitji. Na vsakem ovoju je enaka napetost, zato več ovojev pomeni večjo napetost. Moč na vhodu je enaka moči na izhodu, zato večja napetost pomeni manjši tok:

```math
\frac{U_1}{U_2}=n,\qquad \frac{I_2}{I_1}=n,\qquad \underline Z_{in}=n^2\,\underline Z_b
```

(Samo velikosti. Predznaki so odvisni od pik in puščic. Oznaka *in* pomeni vhod.)

### Reši z mano, lahek primer: resonanca

**Izpit [2025_06_16](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>), naloga 5.** Ta lahki primer je bil cela izpitna naloga.

![Izpit 2025_06_16, naloga 5](../app/img/oe/2025_06_16/5q.webp)

Na kratko: R, L in C so vezani vzporedno. Pri kateri frekvenci je vezje v resonanci? R = 20 Ω, L = 0.1 H, C = 50 µF.

1. *Vzporedno, zato zapiši* $`\underline Y`$ *in imaginarni del izenači z nič:* $`\omega C-\dfrac{1}{\omega L}=0`$.
2. *Pomnoži z* $`\omega L`$ in dobiš $`\omega^2LC=1`$.
3. *Številke.* $`LC=0.1\cdot50\cdot10^{-6}=5\cdot10^{-6}`$.
4. $`\omega=1/\sqrt{5\cdot10^{-6}}=447.2`$ rad/s.
5. *Naloga sprašuje po frekvenci v Hz.* $`f=447.2/(2\pi)=71.2`$ Hz.

R in 230 V ne potrebuješ. Na izpitih so odvečni podatki dani namenoma.

### Reši z mano, lahek primer: transformator

**[Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) str. 5.** Idealni transformator je priključen na 240 V (efektivno). Na sekundarju je pri 12 V (efektivno) žarnica 150 W. Poišči napetostno razmerje, tokovno razmerje, tok sekundarja in presek žice primarja, če je dovoljena gostota toka J = 2.55 A/mm².

1. *Napetostno razmerje.* $`n=240/12=20`$.
2. *Tok sekundarja.* Žarnica je upor, zato je $`I_2=P/U_2=150/12=12.5`$ A. (Efektivne vrednosti, brez ½.)
3. *Tok primarja.* 20-krat manjši: $`I_1=12.5/20=0.625`$ A. Preveri z močjo: 240 · 0.625 = 150 W.
4. *Tokovno razmerje.* $`I_1/I_2=1/20`$.
5. *Presek.* Gostota toka je tok na ploščino, zato je ploščina $`=I_1/J=0.625/2.55=0.245`$ mm².

### Reši z mano, izpitna naloga: φ naj bo nič

**Izpit [2025_06_27](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>), naloga 5.**

![Izpit 2025_06_27, naloga 5](../app/img/oe/2025_06_27/5q.webp)

Na kratko: f = 50 Hz. Poišči L, da bo kot med $`u_g`$ in $`i`$ enak nič. R₁ = 2 Ω, C = 200 µF, R₂ = 5 Ω.

1. *Preberi sliko.* R₁ in C sta vezana vzporedno. Ta par je vezan zaporedno z L in R₂.
2. *Kaj pomeni φ = 0?* Imaginarni del celotne $`\underline Z`$ je nič.
3. *Krožna frekvenca.* $`\omega=2\pi\cdot50=314.16`$ rad/s.
4. *Vzporedni par.* $`\underline Y_1=\dfrac1{R_1}+j\omega C`$. Obratna vrednost, ko števec in imenovalec pomnožiš z R₁:

```math
\underline Z_1=\frac{R_1}{1+j\omega CR_1}
```

5. *Število.* $`\omega CR_1=314.16\cdot200\cdot10^{-6}\cdot2=0.12566`$.
6. *Odpravi j iz imenovalca.* Števec in imenovalec pomnoži s konjugirano vrednostjo $`1-j0.12566`$. Imenovalec postane $`1+0.12566^2=1.01579`$:

```math
\underline Z_1=\frac{2(1-j0.12566)}{1.01579}=1.969-j0.2474\ \Omega
```

7. *Celo vezje.* $`\underline Z=(1.969+5)+j(\omega L-0.2474)\ \Omega`$.
8. *Imaginarni del je nič.* $`\omega L=0.2474\ \Omega`$.
9. $`L=0.2474/314.16=7.876\cdot10^{-4}`$ H = **788 µH** (uradno: 787.6 µH).

R₂ nima vpliva. S formulo $`1/\sqrt{LC}`$ bi prišlo 50.7 mH, kar je narobe, ker to ni čisto zaporedno vezje.

### Reši z mano, izpitna naloga: sklopljeni tuljavi

**Izpit [2025_01_23](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>), naloga 4.**

![Izpit 2025_01_23, naloga 4](../app/img/oe/2025_01_23/4q.webp)

Na kratko: $`u_1=200\cos(\omega t)`$ V je priključena na tuljavo L₁ = 20 mH. Poišči $`u_2`$ ob $`t_1=13`$ ms. L₂ = 17 mH, M = 9 mH, R₂ = 15 Ω, $`\omega=1000`$ rad/s.

1. *Poglej desno stran.* Sponki sta odprti. Nanju ni nič priključeno, zato je $`\underline I_2=0`$. Potem na R₂ ni napetosti in tudi lastni člen tuljave L₂ je nič.
2. *Leva stran.* $`\underline U_1=j\omega L_1\underline I_1`$, torej $`\underline I_1=\dfrac{\underline U_1}{j\omega L_1}`$.
3. *Desna stran, velikost.* $`\lvert\underline U_2\rvert=\omega M\lvert\underline I_1\rvert`$. Vstavi $`\underline I_1`$ in $`j\omega`$ se okrajša:

```math
\lvert\underline U_2\rvert=\frac{M}{L_1}\lvert\underline U_1\rvert=\frac{9}{20}\cdot200=90\ \text{V}
```

4. *Čas.* $`M/L_1`$ je navadno realno število, zato kot ostane 0 in $`u_2(t)=90\cos(\omega t)`$ V. $`\omega t_1=1000\cdot0.013=13`$ **radianov**. $`\cos(13)=0.9074`$, ko je kalkulator v načinu RAD. Torej $`90\cdot0.9074=81.7`$ V.

Uradni rezultat: **81.7 V**. V načinu za stopinje bi prišlo 87.7 V. To je tukaj past.

*O predznaku.* Uradna rešitev obe enačbi zapiše s $`+M`$. Na sliki sta piki na nasprotnih koncih: pri L₁ zgoraj, pri L₂ spodaj. Pri odprtih sponkah imata konca s piko enako polariteto. Zgornji konec L₁ je plus, zato je plus tudi spodnji konec L₂, puščica $`u_2`$ pa kaže od zgoraj navzdol. Po pravilu pik dobim −81.7 V. Uradnega plusa s slike ne znam pojasniti, zato **o tem vprašaj asistenta**. Na izpitu v enem stavku napiši, kako upoštevaš piki.

### Reši z mano, težka naloga

**Izpit [2026_06_12](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>), naloga 4.** Če je B6 zate že tako veliko, jo pusti za drugi krog.

![Izpit 2026_06_12, naloga 4](../app/img/oe/2026_06_12/4q.webp)

Na kratko: poišči Theveninovo impedanco med A in B. 50 Hz, R = 12 Ω, L₁ = 50 mH, L₂ = 70 mH, k = 0.8.

1. *Najprej številke.* $`M=0.8\sqrt{50\cdot70}=47.33`$ mH, $`\omega=314.16`$ rad/s. Torej $`\omega L_1=15.71`$, $`\omega L_2=21.99`$, $`\omega M=14.87`$, vse v Ω.
2. *Izklopi vir.* Napetostni vir postane žica. Tuljavi sta sklopljeni, zato ju ne smeš združevati kot navadno zaporedno in vzporedno vezavo. Namesto tega na A-B priključi svojo napetost $`\underline U_2`$ in rezultat je $`\underline U_2/\underline I_2`$.
3. *Izberi tokova.* $`\underline I_1`$ teče skozi L₁ v desno in navzdol skozi R. $`\underline I_2`$ vstopi pri A, teče skozi L₂ v levo in navzdol skozi R. Skozi R torej teče $`\underline I_1+\underline I_2`$.
4. *Piki.* Obe piki sta na desnih koncih. $`\underline I_1`$ iz L₁ pri piki izstopi. $`\underline I_2`$ v L₂ pri piki vstopi. Eden noter, drugi ven: pri M je **minus**.
5. *Leva zanka (Kirchhoff).* Napetost na L₁ in napetost na R sta skupaj nič:

```math
j\omega L_1\underline I_1-j\omega M\underline I_2+R(\underline I_1+\underline I_2)=0\ \Rightarrow\ \underline I_1(R+j\omega L_1)+\underline I_2(R-j\omega M)=0
```

6. *Desna zanka.* Na isti način:

```math
\underline I_1(R-j\omega M)+\underline I_2(R+j\omega L_2)=\underline U_2
```

7. *Iz leve zanke:* $`\underline I_1=-\dfrac{R-j\omega M}{R+j\omega L_1}\,\underline I_2`$. Vstavi v desno zanko in deli z $`\underline I_2`$:

```math
\underline Z_{Th}=(R+j\omega L_2)-\frac{(R-j\omega M)^2}{R+j\omega L_1}
```

8. *Števec ulomka.* $`(12-j14.87)^2=144-221.08-j356.85=-77.08-j356.85`$.
9. *Deli z* $`12+j15.71`$. Števec in imenovalec pomnoži s konjugirano vrednostjo $`12-j15.71`$. Imenovalec postane $`12^2+15.71^2=390.7`$:

```math
\frac{(-77.08-j356.85)(12-j15.71)}{390.7}=\frac{-6530-j3071}{390.7}=-16.71-j7.86
```

10. *Odštej* (minus krat minus je plus): $`\underline Z_{Th}=12+j21.99+16.71+j7.86=`$ **(28.7 + j29.9) Ω**. Uradni rezultat je enak.

### Zdaj ti

1. R = 10 Ω, L = 50 mH in C = 20 µF so vezani zaporedno na vir z amplitudo 20 V. Pri kateri frekvenci je resonanca in kolikšna je takrat amplituda toka?
2. [Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) str. 2. Skozi tuljavo z $`X_{L1}=10\ \Omega`$ teče tok $`\underline I_1=10`$ A. S faktorjem sklopa k = 0.8 je sklopljena s tuljavo $`X_{L2}=90\ \Omega`$, skozi katero teče tok $`\underline I_2=(2+j5)`$ A. Pretoka se podpirata. Poišči napetosti na obeh tuljavah.
3. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) naloga 1. Na jedru z A = 2 cm², dolžino 0.1 m in $`\mu_r=1000`$ sta dve navitji, N₁ = 100 in N₂ = 300. Skozi prvo teče harmonični tok z amplitudo 2 A, 50 Hz. Drugo napaja R = 1 Ω. Poišči povprečno moč na R. Potrebuješ $`L_2=\mu_r\mu_0AN_2^2/l`$ in $`M=\mu_r\mu_0AN_1N_2/l`$. Pri tem je A presek železa, $`l`$ dolžina poti v njem, $`\mu_r`$ pove, kolikokrat bolje od zraka železo prevaja polje, in $`\mu_0=4\pi\cdot10^{-7}`$ H/m.

<details>
<summary>Rešitve</summary>

1. $`\omega_0=1/\sqrt{0.05\cdot20\cdot10^{-6}}=1000`$ rad/s, f = 159.2 Hz. L in C se izničita, zato ostane samo R: I = 20/10 = 2 A.
2. $`\omega M=k\sqrt{X_{L1}X_{L2}}=0.8\sqrt{900}=24\ \Omega`$. Podpirata se, torej plus. $`\underline U_1=j10\cdot10+j24(2+j5)=j100+j48-120=(-120+j148)`$ V. $`\underline U_2=j24\cdot10+j90(2+j5)=j240+j180-450=(-450+j420)`$ V. (Ne pozabi: $`j\cdot j=-1`$.)
3. M = 75.4 mH in L₂ = 226 mH, zato je $`\omega M=23.7\ \Omega`$ in $`\omega L_2=71.1\ \Omega`$. Desna zanka: $`j\omega M\underline I_1+(R+j\omega L_2)\underline I_2=0`$. Velikost: $`\lvert\underline I_2\rvert=\dfrac{23.7\cdot2}{\sqrt{1^2+71.1^2}}=0.667`$ A. $`P=\tfrac12\cdot1\cdot0.667^2=`$ **0.22 W**. Predznak M tukaj ni pomemben, ker šteje samo velikost toka.

</details>

### Se ti je zataknilo?

- **Povsod uporabljena formula** $`1/\sqrt{LC}`$. Velja samo za čisto zaporedno ali čisto vzporedno vezje. Sicer Im = 0.
- **Rezultat ω, čeprav sprašujejo po f.** Deli z 2π.
- **Sklopljeni tuljavi, združeni kot navadni impedanci.** Nikoli. Zapiši zančni enačbi.
- **Prezrte pike.** Najprej nariši puščici obeh tokov, nato se vprašaj: pri piki noter ali ven?

### Lekcijo znaš, ko

Nalogo 5 z izpita 2025_06_27 rešiš brez gledanja in za vsako sliko z dvema pikama poveš, ali je pri M plus ali minus.

### Naprej

- Resonanca: knjiga str. 174 (zaporedna) in str. 175 (vzporedna, od sredine strani). Ročno pisani zapiski se končajo pred resonanco.
- Sklopljeni tuljavi: zapiski str. 61 (pike) in str. 62 (k), nato str. 91 do str. 92, cel primer s številkami. Pazi na spodrsljaj: na sliki na str. 91 je ob kondenzatorju $`j\omega C`$, račun na str. 92 pa pravilno uporabi $`1/(j\omega C)`$.
- Transformator: knjiga str. 167, oštevilčeni seznam.
- [K2 2024_06_06](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2024_06_06.pdf>) naloga 3: sklopljeni tuljavi in največja moč skupaj. Težka, rešitev je na str. 3.
- Posnetka: [Impedanca vezja s sklopljenima tuljavama](https://www.youtube.com/watch?v=L-iqjEhOrH8), [Idealni transformator](https://www.youtube.com/watch?v=7mJmHd7zzsY).

---

## B7: trifazni sistem

### V enem stavku

Omrežje pošilja tri enako velike napetosti, zamaknjene za tretjino kroga, in večina izpitnih nalog o tem so tri majhne enofazne naloge, ki jih na koncu sešteješ.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **trifazni sistem** | three-phase system | trije viri enake velikosti, zamaknjeni za 120° |
| **simetrični** | symmetrical | vse tri napetosti so enako velike in enakomerno zamaknjene |
| **fazna napetost**, $`U_f`$ | phase (line to neutral) voltage | od faznega vodnika do povratnega: 230 V |
| **medfazna napetost**, $`U_{mf}`$ | line-to-line voltage | med dvema faznima vodnikoma: 400 V |
| **fazni vodnik** | phase wire | vodniki 1, 2, 3 ali A, B, C |
| **povratni vodnik**, **ničelni vodnik** | neutral wire | skupni vodnik za vračanje toka, 0 ali N |
| **vezava zvezda** (Y) | star | vsako breme od faznega vodnika do ene skupne točke |
| **zvezdišče** | star point | ta skupna točka |
| **vezava trikot** (Δ) | delta | vsako breme med dvema faznima vodnikoma |
| **pozitivno fazno zaporedje** | positive sequence | vrhovi pridejo v vrstnem redu 1, 2, 3 |

### Ideja

Trije viri so kot trije ljudje, ki skupaj poganjajo eno kolo s pedali, zamaknjenimi za 120°. Skupaj potiskajo enakomerno.

```text
        U1  (90°)                  zvezda                trikot
         |                     1 ---[Z1]---+          1 --+---[Z12]---+-- 2
         |                     2 ---[Z2]---+ zvez-       |           |
        / \                    3 ---[Z3]---+ dišče      [Z31]      [Z23]
      /     \                  0 ----------+             |           |
  U3 (-150°) U2 (-30°)     (povratni vodnik)             +---- 3 ----+
```

Če prva puščica kaže navzgor, kot v knjigi in v rešitvah izpitov:

```math
\underline U_1=U_f\,e^{j90^\circ},\quad \underline U_2=U_f\,e^{-j30^\circ},\quad \underline U_3=U_f\,e^{-j150^\circ}
```

Vsota vseh treh puščic je nič.

**230 in 400.** Napetost med dvema faznima vodnikoma je razlika dveh puščic. Ta je $`\sqrt3`$-krat daljša: $`U_{mf}=\sqrt3\,U_f`$ in $`\sqrt3\cdot230\approx400`$. Zapis »230/400 V« ti da obe. Zapis »3 × 400 V« ti da medfazno napetost, zato je fazna napetost $`400/\sqrt3\approx230`$ V.

**To so efektivne vrednosti, zato ni ½:** $`\underline S=\underline U\,\underline I^*`$.

**Katera napetost je na bremenu?**

| Vezava | Napetost na vsakem bremenu | Kaj narediš |
|---|---|---|
| zvezda **s** povratnim vodnikom | 230 V | tri ločene naloge, moči seštej |
| zvezda **brez** povratnega vodnika, tri **enaka** bremena | 230 V | isto, zvezdišče ostane na 0 |
| zvezda **brez** povratnega vodnika, **različna** bremena | nobena od obeh! | najprej poišči napetost zvezdišča $`\underline V_0`$ |
| trikot | 400 V | tri ločene naloge, moči seštej |

Za eno breme z napetostjo U (efektivno) in impedanco $`\underline Z`$:

```math
\underline S=\frac{U^2}{\underline Z^{*}},\qquad P=U^2\,\frac{R}{\lvert\underline Z\rvert^2}
```

kjer je R realni del $`\underline Z`$. (Števec in imenovalec v $`\underline S`$ pomnoži z $`\underline Z`$: imenovalec postane $`\lvert\underline Z\rvert^2`$, števec $`U^2\underline Z`$, njegov realni del pa je $`U^2R`$.) Čista tuljava ali kondenzator ima R = 0, zato je P = 0.

**Zvezda brez povratnega vodnika.** Potencial zvezdišča ni vnaprej določen. Prvi Kirchhoffov zakon pravi, da je vsota treh tokov v zvezdišču nič: $`\underline Y_1(\underline U_1-\underline V_0)+\underline Y_2(\underline U_2-\underline V_0)+\underline Y_3(\underline U_3-\underline V_0)=0`$. Izrazi $`\underline V_0`$:

```math
\underline V_0=\frac{\underline Y_1\underline U_1+\underline Y_2\underline U_2+\underline Y_3\underline U_3}{\underline Y_1+\underline Y_2+\underline Y_3}
```

Napetost na bremenu 1 je potem $`\underline U_1-\underline V_0`$ in tako naprej.

### Reši z mano, lahek primer

**Tri grela po 46 Ω so vezana v zvezdo na 230/400 V. Poišči tok in skupno moč.**

1. *Zvezda, enaka bremena.* Na vsakem grelu je 230 V.
2. $`I=230/46=5`$ A.
3. *Eno grelo.* $`P=230\cdot5=1150`$ W. Efektivne vrednosti, brez ½.
4. *Tri.* $`3\cdot1150=3450`$ W.
5. *Povratni vodnik.* Vsota treh enakih tokov, zamaknjenih za 120°, je nič. Po povratnem vodniku ne teče tok, zato bi lahko tudi manjkal.

### Reši z mano, izpitna naloga

**Izpit [2026_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>), naloga 4.**

![Izpit 2026_09_03, naloga 4](../app/img/oe/2026_09_03/4q.webp)

Na kratko: bremena $`\underline Z_1=100\ \Omega`$, $`\underline Z_2=(30+j20)\ \Omega`$, $`\underline Z_3=-j500\ \Omega`$ so vezana v zvezdo **s** povratnim vodnikom na simetrični sistem 230/400 V. Poišči delovno moč.

1. *Zvezda s povratnim vodnikom.* Na vsakem bremenu je 230 V, ne glede na drugi dve. $`230^2=52900`$.
2. *Breme 1.* Čisti upor: $`P_1=52900/100=529`$ W.
3. *Breme 2.* $`\lvert\underline Z_2\rvert^2=30^2+20^2=1300`$. Torej $`P_2=52900\cdot30/1300=1221`$ W.
4. *Breme 3.* Nima realnega dela, je kondenzator. $`P_3=0`$.
5. *Vsota.* $`529+1221+0=`$ **1750 W**. Uradni rezultat je enak.

Kotov treh napetosti ne potrebuješ. Za moč v zvezdi s povratnim vodnikom ali v trikotu jih ne potrebuješ nikoli.

### Reši z mano, korak težje: brez povratnega vodnika

**[K2 2025_06_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2025_06_09.pdf>), naloga 5.** R, L in C, vsak po velikosti 23 Ω, so vezani v zvezdo na faze 1, 2 in 3, 230/400 V, pozitivno zaporedje. Med zvezdiščem in povratnim vodnikom 0 je idealni voltmeter. Koliko kaže?

1. *Skozi idealni voltmeter ne teče tok.* Zato je to zvezda brez povratnega vodnika in voltmeter kaže $`\lvert\underline V_0\rvert`$.
2. *Admitance.* $`\underline Y_1=\dfrac1{23}`$, $`\underline Y_2=\dfrac1{j23}=-\dfrac{j}{23}`$, $`\underline Y_3=\dfrac{1}{-j23}=+\dfrac{j}{23}`$.
3. *Imenovalec formule.* $`-j`$ in $`+j`$ se izničita, zato je vsota $`1/23`$.
4. *Zato se 23 povsod okrajša:*

```math
\underline V_0=\underline U_1-j\,\underline U_2+j\,\underline U_3=\underline U_1-j(\underline U_2-\underline U_3)
```

5. *Napetosti.* $`\underline U_1=j230`$. $`\underline U_2=230(\cos30^\circ-j\sin30^\circ)=199.2-j115`$. $`\underline U_3=-199.2-j115`$.
6. $`\underline U_2-\underline U_3=398.4`$ V. (To je medfazna napetost, kot mora biti.)
7. $`\underline V_0=j230-j398.4=-j168.4`$ V. Voltmeter kaže **168.4 V**. Uradni rezultat je enak.

### Zdaj ti

1. Tri grela po 80 Ω so vezana v **trikot** na 230/400 V. Poišči tok v enem grelu in skupno moč.
2. [K2 2026_06_04](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2026_06_04.pdf>) naloga 5. Zvezda s povratnim vodnikom (N), 230/400 V. V fazah A in B je tuljava $`X_L=50\ \Omega`$ zaporedno z R = 50 Ω. V fazi C je samo tuljava. Poišči delovno moč.
3. [K2 2024_06_06](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2024_06_06.pdf>) naloga 4. Faza A gre skozi kondenzator −j23 Ω in faza B skozi upor 23 Ω do skupne točke. Med fazo C in to točko je idealni voltmeter. Povratni vodnik ni priključen. Koliko kaže voltmeter? Uporabi $`\underline U_A=230e^{j90^\circ}`$, $`\underline U_B=230e^{-j30^\circ}`$, $`\underline U_C=230e^{-j150^\circ}`$ V.

<details>
<summary>Rešitve</summary>

1. Trikot: na vsakem je 400 V. I = 400/80 = 5 A, P = 3 · 400 · 5 = 6000 W.
2. Fazi A in B: $`\lvert\underline Z\rvert^2=50^2+50^2=5000`$, P = 52900 · 50/5000 = 529 W v vsaki. Faza C: samo tuljava, 0 W. Skupaj **1058 W**.
3. Skozi voltmeter ne teče tok, zato sta C in R vezana zaporedno med A in B. $`\underline I=\dfrac{\underline U_A-\underline U_B}{23-j23}`$, kjer je $`\underline U_A-\underline U_B=-199.2+j345`$, zato je (števec in imenovalec krat $`23+j23`$, imenovalec $`23^2+23^2=1058`$) $`\underline I=(-11.83+j3.17)`$ A. Skupna točka: $`\underline V=\underline U_B+23\,\underline I=(-72.9-j42.1)`$ V. Minus $`\underline U_C=(-199.2-j115)`$: $`(126.3+j72.9)`$ V, dolžina **145.8 V**.

</details>

### Se ti je zataknilo?

- **400 V v zvezdi ali 230 V v trikotu.** Nariši breme in sledi obema koncema: na katera vodnika gresta?
- **½ pri moči.** Tukaj je ni, 230 in 400 sta efektivni vrednosti.
- **Spregledano »brez povratnega vodnika«.** Pri različnih bremenih te tri besede spremenijo vse.
- $`P=U^2/\lvert\underline Z\rvert`$. To je S. Za P pomnoži z $`R/\lvert\underline Z\rvert`$.

### Lekcijo znaš, ko

Izpitno nalogo 2026_09_03 no. 4 rešiš v manj kot 5 minutah in poveš, kaj bi se spremenilo brez povratnega vodnika.

### Naprej

- Knjiga str. 181 do str. 185 (§20): efektivni kazalci, puščice, zvezda, trikot. V ročno pisanih zapiskih poglavja o trifaznem sistemu ni.
- [Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) str. 6 in str. 7: iste impedance v zvezdi s povratnim vodnikom (1058 W) in v trikotu (3200 W). Str. 10: kondenzator in dva upora brez povratnega vodnika (približno 3.2 kW). Ti rezultati so moji, na prosojnicah jih ni.
- Izpit [2024_01_25](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2024_01_25.pdf>) naloga 5 in [K2 2023_06_07](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2023_06_07.pdf>) naloga 5: trikot, s tokovi in koti. Tam potrebuješ tri stvari. (1) $`\underline U_1`$ ima kot 0°, zato je v pozitivnem zaporedju $`\underline U_2`$ pri −120° in $`\underline U_3`$ pri +120°. (2) Na izpitu iz leta 2024 je **negativno fazno zaporedje**: ta dva kota se zamenjata. (3) Na bremenu med vodnikoma 1 in 2 je $`\underline U_{12}=\underline U_1-\underline U_2`$, tok v faznem vodniku pa je razlika tokov dveh bremen, na primer $`\underline I_2=\underline I_{23}-\underline I_{12}`$.
- Posnetki: [Kazalci v trifaznih sistemih](https://www.youtube.com/watch?v=bFgFRkPFm8U), [Delovna moč v trifaznem sistemu (Y)](https://www.youtube.com/watch?v=1g0Rarn8p_c), [Neuravnoteženo breme v vezavi zvezda](https://www.youtube.com/watch?v=10VBUt9Cjio).

---

## B8, 1. del: stikalo in kondenzator

### V enem stavku

Ko se stikalo razklene ali sklene, kondenzator potrebuje nekaj časa, da pride do nove napetosti, in celo pot do nje opiše ena sama formula.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **prehodni pojav** | transient | čas med starim in novim mirnim stanjem |
| **stikalo** | switch | del, ki pot odpre ali zapre |
| **skleniti**, **vklopiti** | close, switch on | tok lahko teče |
| **razkleniti**, **izklopiti**, **odklopiti** | open, switch off | tok ne more teči |
| **stacionarno stanje** | steady state | nič se več ne spreminja |
| **začetni pogoj** | initial condition | vrednost na začetku |
| **časovna konstanta**, $`\tau`$ | time constant | kako počasen je pojav, v sekundah |
| $`t=0^-`$ / $`t=0^+`$ | just before / just after | trenutek pred preklopom stikala / trenutek po njem |
| **napolniti** / **izprazniti** | to charge / discharge | kondenzatorju naboj dovedeš / odvzameš |
| **preboj** | breakdown | izolator popusti, preskoči iskra |

### Ideja

Kondenzator je vedro za naboj. Njegova napetost je gladina vode. Gladine ne moreš spremeniti v hipu, ker bi bil za to potreben neskončen tok.

> **Napetost na kondenzatorju** $`u_C`$ **nikoli ne skoči. Tik po preklopu je enaka kot tik pred njim.**

Vse drugo lahko skoči: tok kondenzatorja, napetosti na uporih, tok vira.

Pomisli na vročo kavo. Najprej se hladi hitro, nato vse počasneje, proti sobni temperaturi. $`u_C`$ dela enako. Začne pri eni vrednosti in se počasi približuje drugi. **Ista formula velja za vsako nalogo:**

```math
\boxed{\;x(t)=x_{end}+(x_{start}-x_{end})\,e^{-t/\tau}\;}
```

- $`x`$ je količina (tukaj $`u_C`$, v 2. delu $`i_L`$)
- $`x_{start}`$ je njena začetna vrednost, tik po preklopu stikala
- $`x_{end}`$ je njena končna vrednost, dolgo pozneje
- $`\tau`$ (tau) je časovna konstanta
- $`e\approx2.718`$, $`e^{-t/\tau}`$ pa je delež poti, ki *še ostane*

V lekciji F3 sta namesto $`x_{start}`$ in $`x_{end}`$ oznaki $`x_0`$ in $`x_\infty`$, v uradni rešitvi izpita 2026_06_29 pa $`I_0`$ in $`I_\infty`$. Pomenijo isto.

Preizkusi jo: ob $`t=0`$ je $`e^0=1`$ in dobiš $`x_{start}`$. Pri zelo velikem $`t`$ gre $`e^{-t/\tau}\to0`$ in dobiš $`x_{end}`$. Dobro.

| Po času | 1τ | 2τ | 3τ | 4τ | 5τ |
|---|---|---|---|---|---|
| še ostane | 36.8 % | 13.5 % | 5.0 % | 1.8 % | 0.7 % |
| opravljeno | 63.2 % | 86.5 % | 95.0 % | 98.2 % | 99.3 % |

Zato po 5τ rečemo, da je pojav končan. To v besedilu naloge pomeni »dalj časa«.

**Od kod pride?** Dokaz v eni vrstici. Za vir $`U`$, upor in kondenzator, vezane zaporedno, Kirchhoff pravi $`RC\,u_C'+u_C=U`$ ($`u_C'`$ je odvod). Vstavi $`u_C=U+Ae^{-t/RC}`$: odvod je $`-\frac{A}{RC}e^{-t/RC}`$, krat RC da $`-Ae^{-t/RC}`$, ko prišteješ $`u_C`$, ostane $`U`$. To velja za vsak A, določi pa ga začetna vrednost: ob $`t=0`$ je $`x_{start}=U+A`$, zato je $`A=x_{start}-U=x_{start}-x_{end}`$. Uradne rešitve to naredijo z diferencialno enačbo. Zgornja formula je isto, uradna rešitev naloge 5 z izpita 2026_06_29 pa jo uporabi kar neposredno.

**Kako poiščeš τ.** Za kondenzator:

```math
\tau=R\,C
```

R je **upornost, ki jo vidi kondenzator**: stikalo postavi v novi položaj, napetostne vire nadomesti z žicami (tokovne vire s prekinitvami), postavi se na priključka kondenzatorja in poglej v ostalo vezje. Ohm krat farad je sekunda.

**Recept**

| Korak | Naredi to | Pri kondenzatorju |
|---|---|---|
| 1. Prej | stari položaj stikala, mirno stanje | C je **prekinitev** (ni toka). Poišči $`u_C(0^-)`$ |
| 2. Tik po preklopu | prepiši | $`u_C(0^+)=u_C(0^-)=x_{start}`$ |
| 3. Dolgo potem | novi položaj stikala, mirno stanje | C je spet prekinitev. Poišči $`x_{end}`$ |
| 4. τ | novi položaj, viri izklopljeni | $`\tau=RC`$ |
| 5. Zapiši | formulo | $`u_C(t)`$ |
| 6. Odgovori | iz $`u_C`$ izračunaj, kar sprašujejo | Ohm, Kirchhoff, $`\tfrac12Cu^2`$ |

Zakaj je C v mirnem stanju prekinitev? $`i=C\,u_C'`$, in če se nič ne spreminja, je $`u_C'=0`$, torej $`i=0`$.

**»Po kolikšnem času ...?«** Takrat poznaš $`x(t)`$ in iščeš $`t`$. Formulo obrni:

```math
t=\tau\,\ln\frac{x_{start}-x_{end}}{x(t)-x_{end}}
```

ln je naravni logaritem, obratna funkcija od $`e^x`$. Na kalkulatorju je to tipka **ln**, ne log.

### Reši z mano, lahek primer

**Prazen kondenzator C = 50 µF ob t = 0 prek R = 10 Ω priključimo na vir 10 V. Poišči napetost** $`u_C(t)`$ **in tok** $`i(t)`$. (Številke so iz [Vaje 08](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 08 - OE 2- AS.pdf>) str. 5. Slika tam manjka, zato je tukaj vzeto navadno zaporedno vezje.)

1. *Prej.* Prazen: $`u_C(0^-)=0`$.
2. *Tik po preklopu.* Ne more skočiti: $`x_{start}=0`$.
3. *Dolgo potem.* C je prekinitev, toka ni, zato na R ni napetosti in je na kondenzatorju vseh 10 V: $`x_{end}=10`$ V.
4. *Časovna konstanta.* Vir postane žica, kondenzator vidi 10 Ω. $`\tau=10\cdot50\cdot10^{-6}=5\cdot10^{-4}`$ s = 0.5 ms.
5. *Formula.* $`u_C(t)=10+(0-10)e^{-t/\tau}=10\,(1-e^{-t/0.5\,\text{ms}})`$ V.
6. *Tok.* Na uporu je preostala napetost: $`i=\dfrac{10-u_C}{10}=1\cdot e^{-t/0.5\,\text{ms}}`$ A.

```text
 u_C                          i
10 V |        ______      1 A |\
     |     _--                | \
     |   /                    |  \_
     |  /                     |    --__
   0 |_/__________ t        0 |________-----_ t
      brez skoka                skok: 0 na 1 A, nato izzveni
```

**Poglej skok.** Tik pred preklopom je $`i=0`$. Tik po njem je $`i=1`$ A. Tok kondenzatorja lahko skoči, njegova napetost ne. V prvem trenutku se prazen kondenzator obnaša kot žica.

### Reši z mano, izpitna naloga

**Izpit [2025_01_23](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>), naloga 5.**

![Izpit 2025_01_23, naloga 5](../app/img/oe/2025_01_23/5q.webp)

Na kratko: stikalo se razklene ob t = 0. Poišči tok $`i_2`$ skozi R₂ ob 4 ms. $`U_g=12`$ V, R₁ = 2 Ω, R₂ = 4 Ω, C = 2 mF.

1. *Prej (stikalo sklenjeno, mirno stanje).* C je prekinitev. Tok teče zaporedno skozi R₁ in R₂: $`i=12/(2+4)=2`$ A. C je vezan vzporedno z R₂, zato je $`u_C(0^-)=R_2i=4\cdot2=8`$ V.
2. *Tik po preklopu.* Ni skoka: $`x_{start}=8`$ V.
3. *Dolgo potem (stikalo razklenjeno).* Vir je odklopljen. V zanki ostaneta samo C in R₂. C se izprazni skozi R₂: $`x_{end}=0`$.
4. *Časovna konstanta.* C vidi samo R₂. R₁ visi v zraku. $`\tau=4\cdot2\cdot10^{-3}=8`$ ms.
5. *Formula.* $`u_C(t)=0+(8-0)e^{-t/8\,\text{ms}}=8e^{-t/8\,\text{ms}}`$ V.
6. *Vprašanje.* Na R₂ je napetost kondenzatorja: $`i_2=u_C/R_2=2e^{-t/8\,\text{ms}}`$ A.

```math
i_2(4\,\text{ms})=2\,e^{-4/8}=2\,e^{-0.5}=2\cdot0.6065=1.21\ \text{A}
```

Uradni rezultat: **1.21 A**.

*Kaj je tukaj skočilo?*

| | tik pred preklopom | tik po preklopu | skok? |
|---|---|---|---|
| $`u_C`$ | 8 V | 8 V | nikoli |
| $`i_2=u_C/R_2`$ | 2 A | 2 A | ne, vezan je na $`u_C`$ |
| $`i`$ skozi vir | 2 A | 0 | da |
| $`i_C`$ | 0 | −2 A | da, minus pomeni, da zdaj teče iz kondenzatorja |

### Reši z mano, izpitna naloga: po kolikšnem času?

**Izpit [2026_02_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>), naloga 4.** Ista je bila naloga 5 na [K2 2024_06_06](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2024_06_06.pdf>). Naloge se ponavljajo.

![Izpit 2026_02_09, naloga 4](../app/img/oe/2026_02_09/4q.webp)

Na kratko: plošči kondenzatorja 2 µF sta 0.1 mm narazen. Izolator prebije pri 2 MV/m. Kondenzator je prazen in stikalo se sklene ob t = 0. Kdaj pride do preboja?

1. *Pri kateri napetosti pride do preboja?* Poljska jakost krat razdalja: $`2\cdot10^6\cdot0.1\cdot10^{-3}=200`$ V.
2. *Začetek.* Prazen: $`x_{start}=0`$.
3. *Dolgo potem.* C je prekinitev. Vir 1000 V poganja tok skozi zaporedno vezana 300 Ω in 100 Ω, C pa je vezan vzporedno s 100 Ω. Napetostni delilnik (lekcija F2): $`x_{end}=1000\cdot\dfrac{100}{300+100}=250`$ V.
4. *Časovna konstanta.* Vir postane žica. Iz kondenzatorja zdaj vidiš 300 Ω in 100 Ω **vzporedno**: $`\dfrac{300\cdot100}{400}=75\ \Omega`$. $`\tau=75\cdot2\cdot10^{-6}=150`$ µs.
5. *Formula.* $`u_C(t)=250\,(1-e^{-t/150\,\text{µs}})`$ V.
6. *Kdaj je 200 V?*

```math
200=250(1-e^{-t/\tau})\Rightarrow e^{-t/\tau}=1-\tfrac{200}{250}=0.2\Rightarrow t=\tau\ln\tfrac{1}{0.2}=150\cdot\ln5=150\cdot1.609=241\ \text{µs}
```

Uradni rezultat: **0.241 ms**. Obrnjena formula da isto: $`150\ln\dfrac{0-250}{200-250}=150\ln5`$.

### Zdaj ti

1. [Vaja 08](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 08 - OE 2- AS.pdf>) str. 6. Kabel s C = 150 nF med žilo in oklopom je na napetosti 60 kV. Ob t = 0 ga odklopimo. Izolacija ima upornost 10⁸ Ω. Kdaj napetost pade pod varnih 50 V?
2. Izpit [2025_06_16](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) naloga 4. Kondenzator 1000 µF se je dalj časa polnil z $`U_g=12`$ V prek R₁ = 12 Ω. Nato ga stikalo preklopi na R₂ = 1 kΩ. Koliko toplote se sprosti na R₂ v celem prehodnem pojavu?
3. Izpit [2025_06_27](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) naloga 4. Kabel s C = 150 nF in upornostjo izolacije R = 3.9 GΩ odklopimo pri 20 kV. Po kolikšnem času je napetost 1 % te vrednosti?

<details>
<summary>Rešitve</summary>

1. Prazni se skozi lastno izolacijo. $`\tau=10^8\cdot150\cdot10^{-9}=15`$ s, $`x_{end}=0`$. $`t=15\ln(60000/50)=15\cdot7.09=106`$ s. To sta skoraj dve minuti. Zato se kabla takoj po odklopu ne dotikaj.
2. Vsa energija iz kondenzatorja se na R₂ spremeni v toploto: $`\tfrac12CU^2=\tfrac12\cdot10^{-3}\cdot12^2=0.072`$ J = **72 mJ**. Ne potrebuješ ne τ ne R₁ ne R₂.
3. $`\tau=3.9\cdot10^9\cdot150\cdot10^{-9}=585`$ s. $`t=585\ln100=585\cdot4.605=`$ **2694 s**, približno 45 minut. Podatka 20 kV ne potrebuješ.

</details>

### Se ti je zataknilo?

- **Napačen R v τ.** Vedno velja *novi* položaj stikala in vedno pogled iz kondenzatorja. Pri 2026_02_09 je to 75 Ω, ne 300 Ω in ne 400 Ω.
- **Formula najprej za napačno količino.** Začni z $`u_C`$, ker je to edina količina, ki jo tik po preklopu poznaš. Nato izračunaj drugo.
- **Enote.** mF je 10⁻³, µF je 10⁻⁶, nF je 10⁻⁹. V $`t/\tau`$ morata imeti oba isto enoto.
- **Končna vrednost iz navade enaka napetosti vira.** Poglej, ali je ob C še drugi upor. Potem je to delilnik.

### Lekcijo znaš, ko

Za nalogo 4 z izpita 2026_02_09 na pamet narišeš slike prej, tik po preklopu in dolgo potem ter dobiš 241 µs.

### Naprej

- Zapiski str. 78 do str. 80: isto vezje z diferencialno enačbo. Knjiga str. 142 do str. 143: kondenzator z dvema uporoma, kot v zgornji izpitni nalogi.
- Posnetka: [Vklop-izklop RC vezja](https://www.youtube.com/watch?v=R6U0sLVDgVY), [Prehodni pojav po odklopu koaksialnega kabla](https://www.youtube.com/watch?v=JCdPpECr38w) (takšni sta nalogi 1 in 3 v »Zdaj ti«).
- Poigraj se: vezje sestavi v [Falstadu](https://www.falstad.com/circuit/) in opazuj krivuljo.

---

## B8, 2. del: stikalo in tuljava

### V enem stavku

Formula je ista kot pri kondenzatorju, le da zdaj ne more skočiti **tok** tuljave in je $`\tau=L/R`$.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **tuljava** | coil | navita žica, ki se upira spremembam toka |
| **induktivnost**, $`L`$ | inductance | v henryjih (H) |
| **tok skozi tuljavo**, $`i_L`$ | current through the coil | količina, ki ne more skočiti |
| **energija magnetnega polja** | energy of the magnetic field | $`W_m=\tfrac12Li^2`$ |
| **deaktivirati vir** | to switch off a source | napetostni vir dobi 0 V, postane žica |
| **kratek stik** | short circuit | navadna žica brez upornosti |

### Ideja

Tuljava je kot težko vodno kolo. Tok je njegova hitrost. Težkega kolesa ne moreš ustaviti v hipu, ker bi bila za to potrebna neskončna sila (neskončna napetost).

> **Tok tuljave** $`i_L`$ **nikoli ne skoči. Tik po preklopu je enak kot tik pred njim.**

Pri tuljavi je vse zrcalna slika kondenzatorja:

| | Kondenzator | Tuljava |
|---|---|---|
| ne more skočiti | napetost $`u_C`$ | tok $`i_L`$ |
| lahko skoči | tok $`i_C`$ | napetost $`u_L`$ |
| v mirnem stanju je | prekinitev, $`i_C=0`$ | žica, $`u_L=0`$ |
| prazen element se v prvem trenutku obnaša kot | žica | prekinitev |
| časovna konstanta | $`\tau=RC`$ | $`\tau=L/R`$ |
| energija | $`\tfrac12Cu_C^2`$ | $`\tfrac12Li_L^2`$ |

Zakaj je tuljava v mirnem stanju žica? $`u_L=L\,i_L'`$, in če se nič ne spreminja, je $`u_L=0`$.

**R poiščeš na isti način:** novi položaj stikala, viri izklopljeni, pogled s priključkov tuljave. Le da zdaj večji R pojav *pospeši*, ker z njim deliš.

> **Pazi pri ročno pisanih zapiskih.** Na str. 81 in str. 82 je časovna konstanta tuljave zapisana obrnjeno, kot $`R/L`$. Preveri z enotami: henry, deljen z ohmom, da sekunde, ohm, deljen s henryjem, pa ne. Na izpitih je $`\tau=L/R`$.

### Reši z mano, lahek primer

**Tuljavo L = 30 mH in upor R = 6 Ω, vezana zaporedno, ob t = 0 priključimo na 12 V. Poišči tok** $`i(t)`$ **in napetost na tuljavi** $`u_L(t)`$.

1. *Prej.* Toka ni: $`i(0^-)=0`$. *Tik po preklopu:* $`x_{start}=0`$.
2. *Dolgo potem.* Tuljava je žica: $`x_{end}=12/6=2`$ A.
3. *Časovna konstanta.* $`\tau=L/R=0.030/6=0.005`$ s = 5 ms.
4. *Formula.* $`i(t)=2+(0-2)e^{-t/5\,\text{ms}}=2\,(1-e^{-t/5\,\text{ms}})`$ A. Po 5 ms: 2 · 0.632 = 1.26 A.
5. *Napetost na tuljavi.* Kar ostane poleg napetosti na uporu: $`u_L=12-6i=12\,e^{-t/5\,\text{ms}}`$ V.

**Poglej skok.** Tok začne mehko od 0. Napetost na tuljavi skoči z 0 na 12 V in nato izzveni. Ravno obratno kot pri kondenzatorju.

### Reši z mano, izpitna naloga

**Izpit [2026_09_03](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>), naloga 5.**

![Izpit 2026_09_03, naloga 5](../app/img/oe/2026_09_03/5q.webp)

Na kratko: $`U_g=30`$ V, R₁ = 100 Ω, R₂ = 50 Ω, L = 6 mH. Stikalo se razklene ob t = 0. Poišči tok vira $`i(t)`$ po tem trenutku.

1. *Kateri tok?* Vir, R₁ in tuljava so vezani zaporedno, zato tok vira **je** tok tuljave. Ne more skočiti.
2. *Prej (stikalo sklenjeno).* Sklenjeno stikalo je žica vzporedno z R₂. Ves tok teče po žici, skozi R₂ nič. Tudi tuljava je žica. Torej je $`i(0^-)=30/100=0.3`$ A.
3. *Tik po preklopu.* $`x_{start}=0.3`$ A.
4. *Dolgo potem (stikalo razklenjeno).* Zdaj mora tok teči skozi R₂. $`x_{end}=30/(100+50)=0.2`$ A.
5. *Časovna konstanta.* Vir postane žica. Iz tuljave vidiš R₁ in R₂ zaporedno, 150 Ω. $`\tau=6\cdot10^{-3}/150=4\cdot10^{-5}`$ s = 40 µs.
6. *Formula.*

```math
i(t)=0.2+(0.3-0.2)e^{-t/40\,\text{µs}}=\left(0.2+0.1\,e^{-t/40\,\text{µs}}\right)\ \text{A}
```

Uradni rezultat: **enak**.

*Kaj je tukaj skočilo?* Tok ostane 0.3 A. Na R₂ je bilo 0 V, zdaj pa skozenj nenadoma teče 0.3 A, zato njegova napetost skoči na 50 · 0.3 = 15 V. Kirchhoff: $`u_L=30-100\cdot0.3-15=-15`$ V. Napetost na tuljavi torej skoči z 0 na −15 V. Minus pomeni, da tuljava zdaj *potiska*, da bi tok tekel naprej.

**Kaj, če za tok ni več poti?** Če razkleneš stikalo v veji, v kateri je samo tuljava, bi moral tok takoj pasti na nič. Tuljava odgovori z ogromno napetostjo in na stikalu vidiš iskro.

### Reši z mano, izpitna naloga: energija

**Izpit [2026_06_12](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>), naloga 5.**

![Izpit 2026_06_12, naloga 5](../app/img/oe/2026_06_12/5q.webp)

Na kratko: tuljava L = 6 mH z upornostjo R = 3 mΩ je dalj časa priključena na U = 1 mV. Ob t = 0 gre vir na 0 V. Po kolikšnem času je magnetna energija 25 % prvotne?

1. *Začetek.* Tuljava je žica: $`x_{start}=U/R=1\,\text{mV}/3\,\text{m}\Omega=0.333`$ A. *Konec:* ni vira, $`x_{end}=0`$.
2. *Časovna konstanta.* $`\tau=L/R=6\,\text{mH}/3\,\text{m}\Omega=2`$ s.
3. *Tok.* $`i(t)=0.333\,e^{-t/2\,\text{s}}`$ A.
4. *Od energije do toka.* V $`W=\tfrac12Li^2`$ je $`i`$ **na kvadrat**. Energija pri 25 % pomeni $`i^2`$ pri 0.25, torej $`i`$ pri $`\sqrt{0.25}=0.5`$ začetne vrednosti.
5. *Kdaj je tok na polovici?* $`e^{-t/\tau}=0.5`$, torej $`t=\tau\ln2=2\cdot0.693=`$ **1.39 s**. Uradni rezultat je enak.

Zapomni si: energija pada z $`e^{-2t/\tau}`$, dvakrat hitreje kot tok.

### Zdaj ti

1. Skozi tuljavo L = 20 mH, vezano zaporedno z R = 4 Ω, že dalj časa teče 3 A. Ob t = 0 gre vir na 0 V. Poišči $`i`$ po 10 ms.
2. Izpit [2026_06_29](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) naloga 5. Enaka vrsta vezja kot v rešenem primeru: $`U_g=15`$ V, R₁ = 1 kΩ, R₂ = 5 kΩ s stikalom vzporedno, L = 780 mH. Stikalo se razklene ob t = 0. Poišči $`i_L`$ ob 0.3 ms.
3. [Vaja 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 10 - OE 2- AS.pdf>) str. 13 (ta prosojnica ima sliko). U = 10 V z zaporednim R, vzporedno s tem drugi R in še veja s stikalom, tuljavo L = 150 mH in tretjim R. Vsak R = 7 Ω. Stikalo se sklene ob t = 0. (a) Kdaj tok tuljave doseže polovico končne vrednosti? (b) Koliko naboja steče skozi tuljavo do $`t=\tau`$?

<details>
<summary>Rešitve</summary>

1. $`\tau=0.020/4=5`$ ms. 10 ms je 2τ. $`i=3e^{-2}=3\cdot0.135=0.41`$ A.
2. Prej: R₂ je kratko sklenjen, 15 V/1 kΩ = 15 mA. Potem: 15 V/6 kΩ = 2.5 mA. $`\tau=0.78/6000=130`$ µs. $`i_L=2.5+12.5\,e^{-300/130}=2.5+12.5\cdot0.0995=`$ **3.74 mA**, kot v uradni rešitvi.
3. Pogled iz tuljave, vir izklopljen: prva dva R sta vezana vzporedno, 3.5 Ω, in še tretji, skupaj 10.5 Ω. $`\tau=0.15/10.5=14.3`$ ms. Končna vrednost: brez veje s tuljavo da delilnik 5 V, zato je $`x_{end}=5/10.5=0.476`$ A. (a) Polovica: $`t=\tau\ln2=9.9`$ ms. (b) Naboj je ploščina pod krivuljo toka. Integral $`e^{-t/\tau}`$ od 0 do $`\tau`$ je $`\tau(1-e^{-1})`$:

```math
q=\int_0^{\tau}x_{end}(1-e^{-t/\tau})\,dt=x_{end}\,(\tau-\tau(1-e^{-1}))=x_{end}\,\tau\,e^{-1}=2.5\ \text{mC}
```

   Ti rezultati so moji, na prosojnicah ni rešitev.

</details>

### Se ti je zataknilo?

- **τ = R/L ali L·R.** Preveri enoto: H/Ω = s.
- **Spregledano, da je sklenjeno stikalo žica.** Skozi upor, ki ima vzporedno sklenjeno stikalo, ne teče tok. Na sliki »prej« ga prečrtaj.
- **Zamenjana tuljava in kondenzator v mirnem stanju.** Tuljava je žica, kondenzator je prekinitev.
- **Pomešana energija in tok.** Četrtina energije je polovica toka.

### Lekcijo znaš, ko

Na prazen papir zapored rešiš nalogo 5 z izpita 2026_09_03 in nalogo 5 z izpita 2026_06_29 in se oba rezultata ujemata.

### Naprej

- Zapiski str. 81 do str. 83 (z opozorilom o $`\tau`$). Na str. 83 do str. 85 je vezje z R, L **in** C. Tega ni bilo na nobenem od 8 izpitov iz let 2025 in 2026, zato ga pusti za konec.
- [K2 2025_06_09](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 2/Kolokvij_2_OE2_UNI_2025_06_09.pdf>) naloga 3: tuljava in energija do 3τ, rezultat 25.14 mJ. Namig: preden se stikalo razklene, je tuljava žica, zato skozi R₂ ne teče nič in je $`I=U_g/R_1=1.2`$ A. Potem ostane samo R₂, na katerem se sprosti $`\tfrac12LI^2\,(1-e^{-6})`$, ker energija pada z $`e^{-2t/\tau}`$ in je $`t=3\tau`$.
- Nato naenkrat reši vseh sedem nalog o prehodnih pojavih iz tabele na vrhu. Ciljaj na 10 minut za vsako.
- Posnetek: [Vklop-izklop RL vezja](https://www.youtube.com/watch?v=T2oml7QtKJY).

---

## Ena stran, ki si jo zapomni

| Tema | Vrstica, ki jo reši |
|---|---|
| Izmenično vezje | kosinus → kazalec, R, $`j\omega L`$, $`1/(j\omega C)`$, nato Ohm |
| Zaporedno / vzporedno | seštej $`\underline Z`$ / seštej $`\underline Y`$ |
| Moč | $`\underline S=\tfrac12\underline U\underline I^*`$ pri amplitudah, $`\underline U\underline I^*`$ pri efektivnih vrednostih |
| Resonanca, φ = 0 | imaginarni del = 0 |
| Sklopljeni tuljavi | zančni enačbi, predznak $`j\omega M`$ po pikah |
| Največja moč | $`\underline Z_b=\underline Z_{Th}^*`$ |
| Trifazni sistem | zvezda (s povratnim vodnikom ali z enakimi bremeni) 230 V, trikot 400 V, tri majhne naloge, brez ½ |
| Prehodni pojav | prej, tik po preklopu, dolgo potem, τ, formula |
| Ne more skočiti | $`u_C`$ in $`i_L`$ |
