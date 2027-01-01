# Osnove elektrotehnike II od začetka, 1. del: osnove in magnetika

Za vse, ki so OE I pozabili ali ga nikoli niso zares razumeli. Del A je sedem kratkih lekcij v januarju, vsaka po 45 minut. Del B je prva polovica izpitnih tem. Druga polovica (prehodni pojavi, izmenični tok, resonanca, transformator, trifazni sistem) je v [lekcijah 2](LESSONS-2.md).

| Lekcija | Kdaj | Tema | Zakaj jo potrebuješ |
|---|---|---|---|
| [F1](#f1-2-jan-units-current-voltage-power) | sob 2. jan | Enote, predpone, naboj, tok, napetost, moč, Ohmov zakon | prav vsako vprašanje |
| [F2](#f2-3-jan-series-parallel-kirchhoff) | ned 3. jan | Zaporedna in vzporedna vezava, Kirchhoff, delilnik | vprašanja s stikalom, izmenični tok |
| [F3](#f3-5-jan-capacitor-coil-and-the-switch) | tor 5. jan | Kondenzator in tuljava ob preklopu stikala | prehodni pojavi, 7 od zadnjih 8 izpitov |
| [F4](#f4-7-jan-the-magnetic-field-of-a-wire) | čet 7. jan | Polje vodnika, pravilo desne roke, B in H | ves del B |
| [F5](#f5-9-jan-magnetic-flux) | sob 9. jan | Magnetni pretok | vprašanja o polju, delo, indukcija |
| [F6](#f6-10-jan-force-and-torque) | ned 10. jan | Sila na vodnik, navor na zanko | vprašanja o sili |
| [F7](#f7-12-jan-complex-numbers-for-ac) | tor 12. jan | Kompleksna števila, kalkulator | izmenični tok, resonanca, trifazni sistem: 8 od zadnjih 8 izpitov |
| [B1](#b1-field-and-flux-of-conductors) | sob 23. jan, dopoldne | Polje in pretok vodnikov | 6 od 8 izpitov |
| [B2](#b2-force-torque-work-magnetisation) | sob 23. jan, popoldne | Sila, navor, delo, magnetizacija | 4 od 8 izpitov |
| [B3](#b3-magnetic-circuits) | pet 22. jan, popoldne | Železna jedra z zračno režo | 7 od 8 izpitov |
| [B4](#b4-induction-inductance-energy) | ned 24. jan, dopoldne | Indukcija, induktivnost, energija | trije izpiti iz poletja 2025 |

»8 izpitov« pomeni osem izpitov od januarja 2025 do septembra 2026.

**Kako narediš eno lekcijo (45 min):** enkrat preberi »Ideja« (10 min). Pokrij rešene primere in jih vrstico za vrstico zapiši še na svoj papir (15 min). Reši »Zdaj ti« brez gledanja v rešitve (15 min). Svoje napake zapiši v dnevnik napak, en zvezek za vse predmete (5 min). Če imaš manj časa, izpusti branje, ne nalog.

**Kaj imaš na izpitu:** uradni list s formulami in kalkulator. Večina formul je na listu, zato se učiš predvsem, *katero* formulo vzameš, *kaj pomeni vsaka črka* in *kako vstaviš številke*. Teh pomembnih formul na listu ni, zato se jih nauči na pamet: $`r=mw/(QB)`$ (F1), krivulja po preklopu stikala s $`\tau=RC`$ ali $`L/R`$ (F3), $`B=\mu_0K/2`$ za tokovno oblogo (B1), $`M=m/V`$ (B2), $`R_m=l/(\mu_0\mu_rA)`$ (B3), $`L=N^2/R_m`$ in $`U_\mathrm{ef}=U_m/\sqrt2`$ (B4). Vsaka je razložena v svoji lekciji. List odpri zdaj in ga imej ves čas ob sebi: [Formule OE II](<../originals/Osnove elektrotehnike II/4 Literatura/Formule in grafi/Formule OE II.pdf>).

**Kratka imena, ki jih uporabljam spodaj**

| Ime | Kaj je to |
|---|---|
| STŠ str. 121 | Stran 121 v datoteki PDF [Elektrotehnika 1 za STŠ](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf>). Srednješolski učbenik istega profesorja. To je najlažje besedilo, kar jih imaš, z rešenimi primeri. |
| Zapiski str. 11 | Stran 11 v datoteki PDF [Zapiski OE II](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf>), na roko napisani zapiski predavanj. |
| Zapiski OE I str. 35 | Stran 35 v datoteki PDF [Zapiski OE I, del 1b](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE I (ponovitev) - 1b (str. 52-102).pdf>). |
| Vaja 02 str. 8 | prosojnica 8 z avditornih vaj Andraža Sivca. Prosojnice nimajo rešitev, na mnogih manjka slika. Zato te pošiljam samo na tiste, ki so popolne, in ti dam rezultate. |
| 2025_01_23 no. 5 | vprašanje 5 z izpita 23. januarja 2025, uradna rešitev je v isti datoteki PDF. |

Tukaj pišem decimalno piko (1.5). Na izpitu piši vejico (1,5). Povedi z izpitov so prepisane dobesedno.

---

# Del A: osnove

## F1 (2. januar): enote, tok, napetost, moč

**V enem stavku:** elektrika je naboj, ki se premika, opišejo pa jo tri števila: koliko ga teče (tok), kako močno ga nekaj potiska (napetost) in koliko se pot upira (upornost).

### Izrazi

| Izraz | Angleško | Črka, enota | Pomen |
|---|---|---|---|
| **naboj, elektrina** | charge | $`Q`$, coulomb C (= A s, na izpitih »As«) | količina elektrike |
| **tok** | current | $`I`$ ali $`i`$, amper A | koliko naboja preteče vsako sekundo |
| **napetost** | voltage | $`U`$ ali $`u`$, volt V | energija, ki jo dobi vsak coulomb, potisk |
| **upornost** | resistance | $`R`$, ohm Ω | koliko neka stvar zavira tok |
| **upor** | resistor | | element, ki ima upornost |
| **moč** | power | $`P`$, vat W | energija na sekundo |
| **energija, toplota** | energy, heat | $`W`$ (toplota tudi $`Q`$), joule J | moč krat čas |
| **vir** | source | | baterija ali generator |
| **breme** | load | | tisto, kar porablja energijo |

Velika črka ($`I`$, $`U`$) pomeni, da je količina stalna. Mala črka ($`i`$, $`u`$) pomeni, da se lahko s časom spreminja. Pazi: $`Q`$ je v enem vprašanju naboj, v drugem toplota. Kaj od tega je, ti pove besedilo.

### Ideja

Predstavljaj si vodo v cevi. Tok so litri na sekundo. Napetost je razlika tlakov. Upornost pove, kako ozka je cev.

```math
I=\frac{Q}{t}\qquad U=R\,I\qquad P=U\,I\qquad W=P\,t
```

Druga formula je **Ohmov zakon**. Potrebuješ vse tri njegove oblike:

```math
U=RI\qquad I=\frac{U}{R}\qquad R=\frac{U}{I}
```

Če Ohmov zakon vstaviš v $`P=UI`$, dobiš še dve zelo uporabni formuli: $`P=RI^2`$ (ko poznaš tok) in $`P=U^2/R`$ (ko poznaš napetost).

**Predpone.** Predpona je kratek zapis za potenco števila deset.

| Predpona | Ime | Pomeni | Primer |
|---|---|---|---|
| G | giga | $`10^{9}`$ | |
| M | mega | $`10^{6}`$ | 2 MV/m = 2 000 000 V/m |
| k | kilo | $`10^{3}`$ | 5 kΩ = 5000 Ω |
| m | mili | $`10^{-3}`$ | 4 ms = 0.004 s |
| µ | mikro | $`10^{-6}`$ | 150 µF = 0.000150 F |
| n | nano | $`10^{-9}`$ | 100 nF = 0.0000001 F |

Dve pravili za potence števila deset: pri množenju eksponente sešteješ, $`10^{3}\cdot 10^{-6}=10^{-3}`$. Pri deljenju jih odšteješ, $`10^{3}/10^{-6}=10^{9}`$.

**Past so ploščine.** $`1\ \mathrm{cm}=10^{-2}\ \mathrm{m}`$, zato je $`1\ \mathrm{cm^2}=10^{-4}\ \mathrm{m^2}`$ in $`1\ \mathrm{cm^3}=10^{-6}\ \mathrm{m^3}`$. Prav tako je $`1\ \mathrm{mm^2}=10^{-6}\ \mathrm{m^2}`$.

**Zlato pravilo:** vsako številko pretvori v osnovne enote (m, s, A, V, kg, T), *preden* jo vstaviš v formulo. Potem je tudi rezultat v osnovnih enotah.

### Reši z mano

**Lahko.** Upor 4 Ω je priključen na 12 V. Izračunaj tok, moč in toploto v eni minuti.

1. Poznam $`U`$ in $`R`$, iščem $`I`$. Zato uporabim $`I=U/R=12/4=3\ \mathrm{A}`$.
2. Moč je napetost krat tok: $`P=UI=12\cdot 3=36\ \mathrm{W}`$.
3. Ena minuta je 60 s, ker je vat joule na *sekundo*: $`W=Pt=36\cdot 60=2160\ \mathrm{J}=2.16\ \mathrm{kJ}`$.
4. Preveri z drugo formulo: $`U^2/R=144/4=36\ \mathrm{W}`$. Enako.

**Izpitna raven: celo izpitno vprašanje že danes.** [2026_06_29 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>)

![Izpit 2026_06_29, vprašanje 1](../app/img/oe/2026_06_29/1q.webp)

Besedilo pove: v homogenem magnetnem polju $`B=200\ \mathrm{mT}`$ delec z maso $`m=2\cdot10^{-19}\ \mathrm{kg}`$ in nabojem $`Q=4\cdot10^{-15}\ \mathrm{As}`$ kroži s hitrostjo $`w_0=16\ \mathrm{m/s}`$. Izračunaj polmer. (Mala 0 v $`w_0`$ je samo oznaka, spodaj pišem $`w`$.)

Magnetnega polja še ne poznaš in ga tudi ne potrebuješ. Magnetna sila na gibajoči se naboj je $`F=QwB`$ in vedno potiska v stran, zato delec kroži. Da masa ostane na krožnici s polmerom $`r`$, potrebuje silo $`mw^2/r`$.

1. To je ena in ista sila, zato oba izraza izenačim:

```math
Q\,w\,B=\frac{m\,w^2}{r}
```

2. Iščem $`r`$. Obe strani pomnoži z $`r`$: $`\;QwBr=mw^2`$.
3. Obe strani deli s $`QwB`$. En $`w`$ se pokrajša:

```math
r=\frac{m\,w}{Q\,B}
```

4. Osnovne enote: $`B=200\ \mathrm{mT}=0.2\ \mathrm{T}`$. Ostalo je že v osnovnih enotah (As je isto kot C).
5. Vstavi številke:

```math
r=\frac{2\cdot10^{-19}\cdot 16}{4\cdot10^{-15}\cdot 0.2}=\frac{32\cdot10^{-19}}{0.8\cdot10^{-15}}=40\cdot10^{-4}\ \mathrm{m}=4\cdot10^{-3}\ \mathrm{m}=4\ \mathrm{mm}
```

   Najprej številke: $`32/0.8=40`$. Nato eksponenti: $`-19-(-15)=-4`$.

Uradni rezultat je 4 mm. To je bilo eno od petih vprašanj na pravem izpitu.

### Zdaj ti

1. Zapiši v osnovnih enotah: 2.3 mm, 3 cm², 150 nF, 180 mA, 1000 µF.
2. Grelnik ima 1 kW pri 230 V. Izračunaj tok, upornost in energijo v 2 urah v kWh.
3. Kot na izpitu, iz [1. kolokvij 21. 4. 2026, no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2026_04_21.pdf>): delec z maso $`m=10^{-20}\ \mathrm{kg}`$ prileti v polje 55 mT s hitrostjo 80 km/s in opiše polkrog s *premerom* 20 cm. Kolikšen je njegov naboj?

<details>
<summary>Rešitve</summary>

1. 0.0023 m; $`3\cdot10^{-4}\ \mathrm{m^2}`$; $`1.5\cdot10^{-7}\ \mathrm{F}`$; 0.18 A; $`10^{-3}\ \mathrm{F}`$.
2. $`I=P/U=1000/230=4.35\ \mathrm{A}`$. $`R=U^2/P=52900/1000=52.9\ \Omega`$. Energija: 1 kW · 2 h = 2 kWh.
3. Polmer je polovica premera: $`r=0.1\ \mathrm{m}`$. Iz $`r=mw/(QB)`$ dobiš $`Q=mw/(rB)=10^{-20}\cdot 80000/(0.1\cdot 0.055)=1.45\cdot10^{-13}\ \mathrm{C}`$.

</details>

### Se zatika?

- **Centimetri v formuli.** Če je rezultat 100-krat ali 10 000-krat napačen, manjka pretvorba cm → m ali cm² → m².
- **Oklepaji na kalkulatorju.** $`\frac{a}{b\cdot c}`$ vtipkaj kot `a/(b*c)`. Brez oklepajev kalkulator s $`c`$ množi.
- **Premer in polmer.** **Premer** je razdalja čez cel krog. **Polmer** (ali **radij**) je polovica premera.
- **Tipka EXP.** $`4\cdot10^{-15}`$ je `4 EXP -15` (ali `EE` ali `×10ˣ`). Ne `4 × 10 EXP -15`, to je desetkrat preveč.

**Končano, ko:** na praznem papirju v 5 minutah ponovno rešiš nalogo z delcem in dobiš 4 mm.

**Naprej:** preberi [STŠ str. 5](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=5>) do str. 8 (enote in dva rešena primera) ter [STŠ str. 121](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=121>) do str. 122 (moč). Video, če želiš: [Kroženje naboja v homogenem magnetnem polju](https://www.youtube.com/watch?v=h88EcnTEBQc).

---

## F2 (3. januar): zaporedno, vzporedno, Kirchhoff

**V enem stavku:** ko je povezanih več elementov, zadoščata dve pravili o tokovih in napetostih, da izračunaš vse.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **zaporedna vezava** | series connection | eden za drugim, skozi vse teče isti tok |
| **vzporedna vezava** | parallel connection | drug ob drugem med istima točkama, na vseh je ista napetost |
| **nadomestna upornost** | equivalent resistance | en upor, ki bi lahko nadomestil celo skupino |
| **spojišče** | node | točka, kjer se stikajo žice |
| **zanka** | loop | sklenjena pot po vezju |
| **I. in II. Kirchhoffov zakon** (I. K. z., II. K. z.) | Kirchhoff's laws | pravilo za tokove in pravilo za napetosti |
| **napetostni delilnik** | voltage divider | zaporedno vezani upori, ki si delijo napetost |
| **stikalo** | switch | zaprto (**sklenjeno**) = žica, odprto (**razklenjeno**) = prekinitev |
| **odprte sponke** | open terminals | nič ni priključeno, zato je tok 0 |
| **kratek stik** | short circuit | povezano z navadno žico, zato je napetost 0 |

### Ideja

**I. Kirchhoffov zakon, tokovi.** Naboj se v spojišču ne more kopičiti. Kar priteče, tudi odteče.

**II. Kirchhoffov zakon, napetosti.** Pojdi po poljubni zanki in se vrni na začetek. Kar vir da, drugi elementi porabijo.

```text
   zaporedno                       vzporedno

 +---[R1]---[R2]---+             +------+------+
 |                 |             |      |      |
(U)     isti I     |            (U)   [R1]   [R2]    ista U
 |                 |             |      |      |
 +-----------------+             +------+------+
```

| | Zaporedno | Vzporedno (dva upora) |
|---|---|---|
| Kaj je enako | tok | napetost |
| Kaj se sešteva | napetosti | tokovi |
| Nadomestna upornost | $`R=R_1+R_2`$ | $`R=\dfrac{R_1R_2}{R_1+R_2}`$ |
| Rezultat je | večji od vsakega | manjši od najmanjšega |

Za vzporedna upora včasih napišem kar $`R_1\parallel R_2`$.

**Napetostni delilnik.** Pri zaporedni vezavi dobi večji upor večji del napetosti:

```math
U_2=U\,\frac{R_2}{R_1+R_2}
```

Od kod to pride: tok je $`I=U/(R_1+R_2)`$, napetost na $`R_2`$ pa je $`R_2I`$. To je vse.

### Reši z mano

**Lahko.** 10 V, zaporedno 2 Ω in 3 Ω. Izračunaj tok in obe napetosti.

1. Vezava je zaporedna, zato upornosti sešteješ: $`R=2+3=5\ \Omega`$.
2. Po celi zanki teče en tok: $`I=U/R=10/5=2\ \mathrm{A}`$.
3. Ohmov zakon na vsakem uporu: $`U_1=2\cdot2=4\ \mathrm{V}`$, $`U_2=3\cdot2=6\ \mathrm{V}`$.
4. Preveri z II. Kirchhoffovim zakonom: $`4+6=10\ \mathrm{V}`$. Drži.

**Izpitna raven: prva polovica vprašanja** [2025_01_23 no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>). Druga polovica je naslednja lekcija F3.

![Izpit 2025_01_23, vprašanje 5](../app/img/oe/2025_01_23/5q.webp)

»Ob času 0 odklopimo stikalo« = v trenutku 0 stikalo razklenemo. Najprej potrebujemo stanje *pred tem*: kolikšna sta bila tok in napetost na kondenzatorju $`C`$? ($`U_g=12\ \mathrm V`$ je napetost vira, $`u_C`$ napetost na kondenzatorju.)

Za danes si zapomni eno dejstvo: ko se dolgo nič ne spreminja, skozi kondenzator ne teče tok. Zato ga lahko kar pokrijem s prstom.

1. Brez veje s kondenzatorjem sta $`R_1`$ in $`R_2`$ vezana zaporedno: $`R_1+R_2=2+4=6\ \Omega`$.
2. Tok iz vira: $`i=U_g/(R_1+R_2)=12/6=2\ \mathrm{A}`$. Ves teče skozi $`R_2`$, zato je $`i_2=2\ \mathrm{A}`$.
3. Kondenzator je vezan vzporedno z $`R_2`$, zato ima isto napetost: $`u_C=R_2\,i_2=4\cdot2=8\ \mathrm{V}`$.
4. Preveri z delilnikom: $`12\cdot\frac{4}{2+4}=8\ \mathrm{V}`$. Enako.
5. Preveri moči: vir daje $`12\cdot2=24\ \mathrm{W}`$, upora porabljata $`2\cdot2^2+4\cdot2^2=8+16=24\ \mathrm{W}`$. Drži.

### Zdaj ti

1. 24 V, zaporedno 1 kΩ in 3 kΩ. Kolikšna je napetost na uporu 3 kΩ?
2. Vir 16 V, nato 4 Ω zaporedno z vzporednim parom 12 Ω in 6 Ω. Izračunaj skupni tok in tok skozi vsakega od obeh vzporednih uporov.
3. Iz [2026_02_09 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>): vir 1 kV z zaporednim uporom 300 Ω napaja upor 100 Ω, vzporedno s 100 Ω je vezan kondenzator. Do katere napetosti bi se kondenzator nabil po zelo dolgem času?

<details>
<summary>Rešitve</summary>

1. $`24\cdot\frac{3}{1+3}=18\ \mathrm{V}`$. (kΩ se pokrajša, lahko ga pustiš.)
2. Par: $`\frac{12\cdot6}{12+6}=4\ \Omega`$. Skupaj $`4+4=8\ \Omega`$, zato je $`I=16/8=2\ \mathrm{A}`$. Na paru je $`2\cdot4=8\ \mathrm{V}`$. Tokova sta $`8/12=0.667\ \mathrm{A}`$ in $`8/6=1.333\ \mathrm{A}`$, skupaj 2 A.
3. Dolgo časa pomeni, da skozi kondenzator ni toka. Delilnik: $`1000\cdot\frac{100}{300+100}=250\ \mathrm{V}`$. Uradna rešitev uporabi prav teh 250 V.

</details>

### Se zatika?

- **»Narisana sta drug ob drugem, torej sta vzporedna.«** Ne. Vzporedno pomeni, da sta povezana *oba konca*. Na vsak konec položi prst in sledi žicam.
- **Vzporedni rezultat je večji od enega od uporov.** Potem manjka obrat ulomka: $`1/R=1/R_1+1/R_2`$, nato pa je $`R`$ ena deljeno s tem.
- **Cela napetost vira na enem uporu.** To velja samo, če je upor priključen neposredno na vir.

**Končano, ko:** pogledaš zgornje vezje in brez pisanja na glas poveš, kateri elementi so vezani zaporedno in kateri vzporedno, pred razklenitvijo stikala in po njej.

**Naprej:** [Zapiski OE I str. 35](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE I (ponovitev) - 1b (str. 52-102).pdf#page=35>) do str. 37 (Kirchhoff, zaporedno, delilnik, vzporedno), [STŠ str. 135](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=135>) (primer 24-3) in [STŠ str. 137](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=137>) (primer 24-6). Poigraj se z vezjem v [simulatorju Falstad](https://www.falstad.com/circuit/).

---

## F3 (5. januar): kondenzator, tuljava in stikalo

**V enem stavku:** kondenzator in tuljava shranjujeta energijo, energija pa ne more izginiti v trenutku, zato se po preklopu stikala spreminjata počasi, po krivulji, ki jo zapišeš v eni vrstici.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **kondenzator** | capacitor | dve plošči, ki shranjujeta naboj |
| **kapacitivnost** $`C`$, farad F | capacitance | koliko naboja shrani na en volt |
| **tuljava** | coil, inductor | navita žica, ki shranjuje magnetno energijo |
| **induktivnost** $`L`$, henry H | inductance | kako močno se tuljava upira spremembi toka |
| **prehodni pojav** | transient | kar se dogaja med starim in novim mirnim stanjem |
| **časovna konstanta** $`\tau`$ (tau), s | time constant | kako hitro se to dogaja |
| **vklopiti / izklopiti, odklopiti** | to switch on / off | |
| **skleniti / razkleniti stikalo** | to close / open a switch | |
| **začetna vrednost** | initial value | vrednost takoj po preklopu stikala |

### Ideja

Kondenzator je kot rezervoar za vodo. Njegova napetost je gladina vode. Gladina ne more skočiti, za polnjenje in praznjenje potrebuje čas.

Tuljava je kot težko kolo. Njen tok je hitrost vrtenja. Tudi hitrost ne more skočiti.

| | Kondenzator | Tuljava |
|---|---|---|
| Formula | $`i=C\,u'`$ | $`u=L\,i'`$ |
| Kaj ne more skočiti | napetost $`u_C`$ | tok $`i_L`$ |
| Po dolgem času pri stalni napetosti | ni toka: kot **prekinitev** | ni napetosti: kot **navadna žica** |
| Shranjena energija | $`W=\tfrac12Cu^2`$ | $`W=\tfrac12Li^2`$ |
| Časovna konstanta | $`\tau=R\,C`$ | $`\tau=\dfrac{L}{R}`$ |

Črtica v $`u'`$ pomeni odvod: kako hitro se $`u`$ spreminja, v voltih na sekundo. Ko se nič ne spreminja, je $`u'=0`$, zato je $`i=0`$. Zato je kondenzator, na katerem se je vse že umirilo, prekinitev.

Po preklopu stikala vse sledi eni krivulji:

```math
x(t)=x_\infty+(x_0-x_\infty)\,e^{-t/\tau}
```

- $`x`$ je količina, ki ne more skočiti ($`u_C`$ ali $`i_L`$),
- $`x_0`$ je njena vrednost na začetku, enaka tik pred preklopom in tik po njem,
- $`x_\infty`$ je vrednost, pri kateri se ustavi po zelo dolgem času,
- $`e^{-t/\tau}`$ je število, ki začne pri 1 in gre proti 0. Na kalkulatorju je to tipka `eˣ`.

| $`t`$ | 0 | $`\tau`$ | $`2\tau`$ | $`3\tau`$ | $`5\tau`$ |
|---|---|---|---|---|---|
| $`e^{-t/\tau}`$ | 1 | 0.368 | 0.135 | 0.050 | 0.007 |

Po $`5\tau`$ je pojava praktično konec.

**Recept, vedno štiri vprašanja:**

```mermaid
flowchart LR
    A["1. Prej<br/>Kolikšen je bil u_C ali i_L?<br/>To je x0"] --> B["2. Dolgo potem<br/>C = prekinitev, L = žica<br/>To je x_inf"]
    B --> C["3. tau<br/>RC ali L/R, z uporom R,<br/>ki ga C ali L vidi zdaj"]
    C --> D["4. Vstavi v krivuljo<br/>in vstavi čas"]
```

### Reši z mano

**Lahko.** Kondenzator 100 µF je nabit na 10 V. V trenutku $`t=0`$ ga priključimo na upor 1 kΩ. Kolikšna je napetost po 0.1 s?

1. Prej: $`u_0=10\ \mathrm{V}`$. Ne more skočiti.
2. Dolgo potem: prazen, $`u_\infty=0`$.
3. $`\tau=RC=1000\cdot100\cdot10^{-6}=0.1\ \mathrm{s}`$.
4. $`u(0.1)=0+(10-0)\,e^{-0.1/0.1}=10\,e^{-1}=10\cdot0.368=3.68\ \mathrm{V}`$.

**Izpitna raven: dokončaj** [2025_01_23 no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>). V F2 je za stanje pred razklenitvijo stikala prišlo $`u_C=8\ \mathrm{V}`$. Zdaj pa: kolikšen je tok $`i_2`$ skozi $`R_2=4\ \Omega`$ v trenutku $`t_1=4\ \mathrm{ms}`$? ($`C=2\ \mathrm{mF}`$)

1. Prej: $`u_0=8\ \mathrm{V}`$.
2. Ko se stikalo razklene, sta vir in $`R_1`$ odklopljena. Ostaneta samo $`C`$ in $`R_2`$ v eni majhni zanki. Kondenzatorja nič ne polni, zato je $`u_\infty=0`$.
3. Kondenzator vidi samo $`R_2`$: $`\tau=R_2C=4\cdot2\cdot10^{-3}=8\cdot10^{-3}\ \mathrm{s}=8\ \mathrm{ms}`$.
4. Napetost: $`u_C(t_1)=8\,e^{-4/8}=8\cdot0.607=4.85\ \mathrm{V}`$. (Oba časa sta v ms, zato se enoti pokrajšata.)
5. Vprašanje sprašuje po toku. Na $`R_2`$ je napetost kondenzatorja: $`i_2=u_C/R_2=4.85/4=1.21\ \mathrm{A}`$.

Uradni rezultat: 1.21 A.

### Zdaj ti

1. 50 µF, nabit na 20 V, se prazni skozi 2 kΩ. Izračunaj $`\tau`$, napetost po enem $`\tau`$ in po $`5\tau`$.
2. Tuljava 30 mH je priključena na 12 V prek 6 Ω, tok je bil 0. Izračunaj končni tok, $`\tau`$, tok po enem $`\tau`$ in končno energijo.
3. Izpit: [2026_06_29 no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>). Prej je sklenjeno stikalo žica prek $`R_2`$. V trenutku $`t=0`$ se razklene. Izračunaj $`i_L`$ pri 0.3 ms.

   ![Izpit 2026_06_29, vprašanje 5](../app/img/oe/2026_06_29/5q.webp)

<details>
<summary>Rešitve</summary>

1. $`\tau=2000\cdot50\cdot10^{-6}=0.1\ \mathrm{s}`$. Po $`\tau`$: $`20\cdot0.368=7.36\ \mathrm{V}`$. Po $`5\tau`$: $`0.13\ \mathrm{V}`$.
2. Na koncu je tuljava žica: $`i_\infty=12/6=2\ \mathrm{A}`$. $`\tau=L/R=0.03/6=5\ \mathrm{ms}`$. $`i(\tau)=2+(0-2)e^{-1}=1.26\ \mathrm{A}`$. $`W=\tfrac12\cdot0.03\cdot2^2=0.06\ \mathrm{J}`$.
3. Prej: stikalo kratko sklene $`R_2`$, zato je $`i_0=15/1000=15\ \mathrm{mA}`$. Dolgo potem: oba upora zaporedno, $`i_\infty=15/6000=2.5\ \mathrm{mA}`$. $`\tau=L/(R_1+R_2)=0.78/6000=0.13\ \mathrm{ms}`$. Torej $`i_L=2.5+(15-2.5)e^{-0.3/0.13}=2.5+12.5\cdot0.0995=3.74\ \mathrm{mA}`$.

</details>

### Se zatika?

- **Zamenjana količina, ki ne skoči.** Kondenzator: napetost ne more skočiti, tok lahko. Tuljava: tok ne more skočiti, napetost lahko.
- **Napačen R v $`\tau`$.** Uporabi vezje *po* preklopu stikala. Napetostni vir zamenjaj z žico in se vprašaj: katero upornost vidi kondenzator ali tuljava?
- **$`\tau=RL`$.** Ne, prav je $`L/R`$. Večja upornost pospeši vezje s tuljavo in upočasni vezje s kondenzatorjem.
- **Čas v ms, tau v s.** Za oba uporabi isto enoto.

**Končano, ko:** na pamet poveš štiri vprašanja iz recepta in jih uporabiš na novi sliki.

**Naprej:** videa [Prehodni pojavi v električnih vezjih](https://www.youtube.com/watch?v=K_9vlGIf2Dw) in [Vklop-izklop RC vezja](https://www.youtube.com/watch?v=R6U0sLVDgVY), nato [Zapiski str. 78](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=78>) do str. 82. Pazi, na str. 81 in str. 82 teh zapiskov sta L in R v časovni konstanti tuljave zamenjana: prav je $`\tau=L/R`$, ne $`R/L`$. Vsa izpitna vprašanja o prehodnih pojavih pridejo še enkrat na vrsto v lekcijah 2.

---

## F4 (7. januar): magnetno polje vodnika

**V enem stavku:** vsak tok ustvari okrog sebe magnetno polje v krogih, to polje pa je z razdaljo vse šibkejše.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **magnetno polje** | magnetic field | tisto »nekaj« okrog magneta ali toka, kar potiska druge tokove |
| **gostota magnetnega pretoka** $`\mathbf B`$, tesla T | magnetic flux density | kako močno je polje v neki točki in kam kaže |
| **magnetna poljska jakost** $`\mathbf H`$, A/m | magnetic field strength | del polja, ki ga ustvarja tok v vodnikih |
| **permeabilnost** $`\mu`$ | permeability | kako zlahka snov prepušča polje |
| **tokovna premica, dolg raven vodnik** | long straight wire | |
| **krožna zanka, ovoj** | circle-shaped loop | |
| **absolutna vrednost** | absolute value | samo velikost, brez smeri |
| **Amperov zakon, vrtinčnost** | Ampere's law | vsota polja po sklenjeni poti je enaka toku, ki ga pot objame |

Odebeljeni $`\mathbf B`$ je **vektor**: ima velikost in smer. Neodebeljeni $`B`$ je samo velikost.

### Ideja

```text
   tok teče iz lista                tok teče v list

          <---                             --->
       /        \                       /        \
      |   (.)    ^                     |   (x)    v
       \        /                       \        /
          --->                             <---

   B kroži v nasprotni smeri ure     B kroži v smeri ure
```

$`\odot`$ je konica puščice, ki leti proti tebi: tok teče iz lista. $`\otimes`$ so peresa puščice, ki leti stran: tok teče v list.

**Pravilo desne roke.** Desni palec postavi v smer toka. Pokrčeni prsti kažejo, v katero smer kroži $`\mathbf B`$.

Velikost na razdalji $`\rho`$ (grška črka »ro«) od dolgega ravnega vodnika:

```math
B=\frac{\mu_0\,I}{2\pi\,\rho}
```

$`\mu_0=4\pi\cdot10^{-7}\ \mathrm{Vs/(Am)}`$ je naravna konstanta. Ker je $`4\pi/2\pi=2`$, obstaja bližnjica, ki ti bo prišla prav neštetokrat:

```math
\frac{\mu_0}{2\pi}=2\cdot10^{-7}\qquad\Rightarrow\qquad B=2\cdot10^{-7}\,\frac{I}{\rho}
```

Dvakrat dlje, pol manjše polje.

**Več vodnikov:** izračunaj polje vsakega posebej, skupaj s smerjo, nato jih seštej kot puščice. Temu se reče **superpozicija**.

**B in H.** V zraku in bakru je $`B=\mu_0H`$. V železu je $`B=\mu_0\mu_rH`$, kjer je $`\mu_r`$ (**relativna permeabilnost**) navadno število, na primer 600. Predstavljaj si, da je $`H`$ tisto, kar tok *zahteva*, $`B`$ pa tisto, kar v resnici *dobiš*. Za raven vodnik je $`H=I/(2\pi\rho)`$, v formuli ni nobene snovi.

**Amperov zakon.** Pojdi enkrat po sklenjeni poti in sproti seštevaj polje. Dobiš tok, ki teče skozi to pot, ne glede na njeno obliko:

```math
\oint \mathbf H\cdot d\mathbf l=I_\text{znotraj}\qquad\text{v zraku tudi}\qquad \frac{1}{\mu_0}\oint\mathbf B\cdot d\mathbf l=I_\text{znotraj}
```

Tu je $`d\mathbf l`$ en droben korak po poti. Pika pomeni: vzemi samo tisti del polja, ki kaže v smeri koraka, in pomnoži. Krogec na integralu pomeni samo »ves krog, nazaj do začetka«. Tokovi zunaj poti ne štejejo.

### Reši z mano

**Lahko.** Po dolgem vodniku teče 10 A. Izračunaj $`B`$ in $`H`$ na razdalji 5 cm.

1. Osnovne enote: $`\rho=0.05\ \mathrm{m}`$.
2. $`B=2\cdot10^{-7}\cdot\frac{10}{0.05}=2\cdot10^{-7}\cdot200=4\cdot10^{-5}\ \mathrm{T}=40\ \mu\mathrm T`$.
3. $`H=\frac{I}{2\pi\rho}=\frac{10}{2\pi\cdot0.05}=31.8\ \mathrm{A/m}`$.
4. Preveri: $`\mu_0H=4\pi\cdot10^{-7}\cdot31.8=4\cdot10^{-5}\ \mathrm T`$. Enako.

Za primerjavo: zemeljsko polje je približno 50 µT ([STŠ str. 6](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=6>)).

**Izpitna raven:** [2026_06_12 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>)

![Izpit 2026_06_12, vprašanje 1](../app/img/oe/2026_06_12/1q.webp)

Tokovi: $`I_1=9\ \mathrm A`$, $`I_2=-6\ \mathrm A`$, $`I_3=0`$, $`I_4=4\ \mathrm A`$. Izračunaj $`\frac1{\mu_0}\oint\mathbf B\cdot d\mathbf l`$ po krivulji s puščicami. Integrirati ni treba ničesar. Samo šteješ.

1. Pri vsakem vodniku se vprašaj: kolikokrat ga krivulja obkroži in v katero smer?
2. Predznak spet določi pravilo desne roke: krivulja, ki gre **v smeri urnega kazalca**, šteje tok **v list** $`\otimes`$ kot plus. V nasprotni smeri šteje kot plus $`\odot`$.
3. $`I_1`$ je $`\otimes`$. Krivulja ga obkroži v smeri urnega kazalca, dvakrat (mala in velika zanka): $`+2I_1`$.
4. $`I_2`$ je $`\otimes`$. Krivulja ga obkroži enkrat, v nasprotni smeri urnega kazalca: $`-I_2`$.
5. $`I_3`$ je $`\odot`$. Enkrat, v smeri urnega kazalca: $`-I_3`$.
6. $`I_4`$ je $`\otimes`$. Dvakrat, v smeri urnega kazalca: $`+2I_4`$.
7. Vstavi številke in ohrani minus pri $`I_2`$:

```math
2\cdot9-(-6)-0+2\cdot4=18+6+8=32\ \mathrm A
```

Uradni rezultat: 32 A.

### Zdaj ti

1. Vodnik s tokom 30 A. Kolikšen je $`B`$ na razdalji 6 cm?
2. Dva vzporedna vodnika, 8 cm narazen, v vsakem 40 A, v **nasprotnih** smereh. Kolikšen je $`B`$ točno na sredini?
3. Ista vodnika, a oba tokova v **isti** smeri. Kolikšen je $`B`$ na sredini? Razloži z desno roko.

<details>
<summary>Rešitve</summary>

1. $`2\cdot10^{-7}\cdot30/0.06=10^{-4}\ \mathrm T=100\ \mu\mathrm T`$.
2. Vsak vodnik je oddaljen 4 cm: $`2\cdot10^{-7}\cdot40/0.04=200\ \mu\mathrm T`$. Nasprotna tokova med vodnikoma ustvarita polji v *isti* smeri, zato se seštejeta: $`400\ \mu\mathrm T`$.
3. Nič. Med vodnikoma eno polje kaže gor, drugo dol, obe sta enako veliki.

</details>

### Se zatika?

- **Leva roka.** Mnogi desničarji držijo pisalo v desni roki in za pravilo uporabijo levo. Pisalo odloži.
- **Razdalja od površine namesto od osi.** $`\rho`$ se meri od *sredine* vodnika.
- **Seštevanje velikosti, ko smeri niso enake.** Najprej nariši puščice, šele nato seštej ali odštej.

**Končano, ko:** brez razmišljanja narišeš $`\odot`$ in $`\otimes`$ s puščicami polja okrog njiju, pri nalogah 2 in 3 pa dobiš 400 µT in 0.

**Naprej:** videa [Magnetno polje tokovne premice](https://www.youtube.com/watch?v=fgb7Ww92Ijc) in [polje v okolici dveh vzporednih žic](https://www.youtube.com/watch?v=_Syb9kIrX7o). Preberi [STŠ str. 162](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=162>) do str. 163 (primer 28-1 ima štiri točke za preverjanje: 150, 120, 100 in 60 µT). Poglej si polje v [3D-prikazovalniku Falstad](https://www.falstad.com/vector3dm/).

---

## F5 (9. januar): magnetni pretok

**V enem stavku:** pretok pove, koliko magnetnega polja gre skozi neko ploskev, tako kot bi merili, koliko dežja pade skozi okno.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **magnetni pretok, fluks** $`\Phi`$ ali $`\phi`$, weber Wb (= T m²) | magnetic flux | polje krat ploščina |
| **ploskev, presek, prerez** | surface, cross-section | površina, skozi katero gre polje |
| **pravokotno** | perpendicular | pod kotom 90° |
| **normala** | normal | premica, ki štrli naravnost iz ploskve |
| **homogeno polje** | uniform field | povsod enako |
| **trak** | strip | zelo tanek kos ploskve |
| **na dolžinski meter** | per metre of length | deljeno z dolžino |
| **dvovod** | two-wire line | dva vzporedna vodnika, isti tok tja in nazaj |

### Ideja

**1. možnost: polje je povsod enako.**

```math
\Phi=B\,A\,\cos\alpha
```

$`A`$ je ploščina v m², $`\alpha`$ je kot med $`\mathbf B`$ in **normalo**. Polje gre naravnost skozi: $`\alpha=0`$, $`\cos0=1`$, šteje vse. Polje drsi ob ploskvi: $`\alpha=90^\circ`$, pretok je 0.

**2. možnost: ob vodniku.** Polje je blizu vodnika močno, daleč stran šibko, zato ne moreš pomnožiti kar enkrat. Pravokotnik razreži na tanke trakove, vzporedne z vodnikom. Znotraj enega traku je polje povsod enako.

```text
   vodnik                     r = razdalja od vodnika
    |      +--+--+--+--+
    |      |  |  |  |  |      en trak: širina dr, dolžina l
  I ^      |  |  |  |  |  l   njegovo polje: B = mu0 I / (2 pi r)
    |      |  |  |  |  |      njegov pretok: B * l * dr
    |      +--+--+--+--+
    |<-a-->
    |<-------b--------->
```

Seštevanje vseh trakov od $`r=a`$ do $`r=b`$ je integral:

```math
\Phi=\int_a^b\frac{\mu_0I}{2\pi r}\,l\,dr=\frac{\mu_0Il}{2\pi}\int_a^b\frac{dr}{r}=\frac{\mu_0Il}{2\pi}\ln\frac ba
```

Integral funkcije $`1/r`$ je $`\ln r`$, **naravni logaritem**. In $`\ln b-\ln a=\ln\frac ba`$. Na kalkulatorju uporabi tipko `ln`, ne `log`.

Zapomni si z besedami: **$`2\cdot10^{-7}`$ krat tok krat dolžina krat ln (daljni rob deljeno z bližnjim robom)**. Na listu s formulami je to »Pretok skozi pravokotnik«.

**Več vodnikov:** izračunaj pretok vsakega in jih seštej. Predznak je plus, če gredo skozi ploskev v isto smer, sicer minus.

### Reši z mano

**Lahko 1** ([Vaja 02 str. 8](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 02 - OE 2- AS.pdf#page=8>)). Homogeno polje 5 mT pod kotom 60° na normalo pravokotne zanke 5 cm × 4 cm.

1. Ploščina: $`A=0.05\cdot0.04=0.002\ \mathrm{m^2}`$.
2. $`\Phi=BA\cos\alpha=0.005\cdot0.002\cdot\cos60^\circ=10^{-5}\cdot0.5=5\cdot10^{-6}\ \mathrm{Wb}=5\ \mu\mathrm{Wb}`$.

**Lahko 2.** Vodnik s tokom 10 A. Pravokotnik v isti ravnini: bližnji rob pri 2 cm, daljni rob pri 6 cm, dolžina 50 cm.

1. $`\ln\frac{b}{a}=\ln\frac{6}{2}=\ln3=1.0986`$. (Tu se cm pokrajšajo, ker gre za razmerje.)
2. $`\Phi=2\cdot10^{-7}\cdot10\cdot0.5\cdot1.0986=1.10\cdot10^{-6}\ \mathrm{Wb}=1.10\ \mu\mathrm{Wb}`$.

**Izpitna raven:** [2025_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>)

![Izpit 2025_09_03, vprašanje 1](../app/img/oe/2025_09_03/1q.webp)

Dva bakrena vodnika s polmerom $`a=5\ \mathrm{mm}`$, osi sta $`d=20\ \mathrm{mm}`$ narazen, tok 100 A teče tja in nazaj. »Kolikšen je magnetni pretok na dolžinski meter dvovoda med točkama $`T_1`$ in $`T_2`$?« $`T_1`$ je zunanji rob levega vodnika, $`T_2`$ zunanji rob desnega vodnika.

1. Vzemi samo levi vodnik in meri od njegove osi. $`T_1`$ je na levi na razdalji $`a`$, $`T_2`$ je na desni na razdalji $`d+a`$.
2. Od $`-a`$ do $`+a`$ smo znotraj vodnika. Na njegovi levi polovici gre polje v eno smer, na desni v drugo, obakrat enako močno. Skupaj: nič.
3. Ostane del od $`a`$ do $`d+a`$, ki je zunaj vodnika, zato formula velja:

```math
\frac{\Phi_1}{l}=\frac{\mu_0I}{2\pi}\ln\frac{d+a}{a}=2\cdot10^{-7}\cdot100\cdot\ln\frac{25}{5}=2\cdot10^{-5}\cdot1.609=3.22\cdot10^{-5}\ \mathrm{Wb/m}
```

4. Desni vodnik ima nasproten tok in je zrcalna slika levega, zato med vodnikoma njegovo polje kaže v *isto* smer. Pretok je spet enak.
5. Skupaj: $`2\cdot3.22\cdot10^{-5}=6.44\cdot10^{-5}\ \mathrm{Wb/m}=64.4\ \mu\mathrm{Wb/m}`$.

Uradni rezultat: 64.4 µWb/m.

### Zdaj ti

1. Polje 0.2 T, ploščina 30 cm². Izračunaj pretok, ko gre polje naravnost skozi, pod kotom 60° na normalo in vzdolž ploskve.
2. Vodnik s tokom 50 A, pravokotnik dolžine 1 m z robovoma pri 1 cm in 10 cm.
3. Iz [2026_06_29 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>): vodnik s tokom 70 A, zanka dolžine 60 cm, bližnji rob 22 cm od vodnika, širina 16 cm. Izračunaj pretok skozi zanko. (V B2 iz tega nastane celoten odgovor.)

<details>
<summary>Rešitve</summary>

1. $`0.2\cdot30\cdot10^{-4}=0.6\ \mathrm{mWb}`$; $`0.3\ \mathrm{mWb}`$; 0.
2. $`2\cdot10^{-7}\cdot50\cdot1\cdot\ln10=23.0\ \mu\mathrm{Wb}`$.
3. Daljni rob je pri $`22+16=38\ \mathrm{cm}`$. $`2\cdot10^{-7}\cdot70\cdot0.6\cdot\ln\frac{38}{22}=4.59\ \mu\mathrm{Wb}`$.

</details>

### Se zatika?

- **Širina v logaritmu.** V ln sta dve *razdalji od vodnika*, ne širina. Daljni rob = bližnja razdalja + širina.
- **`log` namesto `ln`.** Če je rezultat 2.3-krat premajhen, je razlog to.
- **Kot na ploskev namesto na normalo.** »Pod kotom 30° na ravnino zanke« pomeni $`\alpha=60^\circ`$ na normalo.

**Končano, ko:** brez gledanja zapišeš integral s trakovi, od $`B=\mu_0I/(2\pi r)`$ do ln.

**Naprej:** videa [Magnetni pretok](https://www.youtube.com/watch?v=83My-v9A3ec) in [Magnetni pretok skozi pravokotnik ob ravnem tokovodniku](https://www.youtube.com/watch?v=-XO0P1EeVQU), nato [Zapiski str. 11](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=11>).

---

## F6 (10. januar): sila in navor

**V enem stavku:** magnetno polje potiska vodnik s tokom v stran, če je vodnik zanka, pa jo te sile zavrtijo. To je elektromotor.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **sila** $`F`$, newton N | force | potisk |
| **magnetna sila** | magnetic force | potisk magnetnega polja na tok |
| **privlačna / odbojna sila** | attract / repel | vleče skupaj / potiska narazen |
| **navor** $`M`$, newton meter N m | torque | kako močno nekaj sučemo |
| **zanka, tuljava** | loop, coil | |
| **število ovojev** $`N`$ | number of turns | |
| **os tuljave** | axis of the coil | premica skozi sredino tuljave, ista smer kot normala |
| **sila na dolžinski meter** | force per metre | |

### Ideja

**Sila na raven vodnik** dolžine $`l`$ v homogenem polju:

```math
F=B\,I\,l\,\sin\alpha
```

$`\alpha`$ je kot med **vodnikom** in poljem. Vodnik prečno na polje: polna sila. Vodnik vzdolž polja: sile ni.

**Smer** (to je vektorski produkt $`\mathbf F=I\,\mathbf l\times\mathbf B`$): desno dlan iztegni, prste v smer toka, nato prste pokrči proti $`\mathbf B`$. Palec pokaže silo. Sila je vedno pod kotom 90° na oboje.

**Dva vzporedna vodnika.** Vodnik 1 ustvari polje pri vodniku 2, polje potisne vodnik 2. Vstavi $`B=\mu_0I_1/(2\pi d)`$ v $`F=BI_2l`$:

```math
\frac Fl=\frac{\mu_0I_1I_2}{2\pi d}
```

Tokova v isti smeri: vodnika se privlačita. V nasprotni smeri: odbijata se.

**Navor na zanko ali tuljavo.** Eno stranico potiska gor, nasprotno dol. Zanka se vrti, dokler polje ne gre naravnost skoznjo.

```text
   zanka s strani, polje B kaže v desno ---->

        F ^
          |
         (.)------ o ------(x)          M = N I A B sin(alpha)
                  os        |
                            v F
```

```math
M=N\,I\,A\,B\,\sin\alpha
```

Tu je $`\alpha`$ kot med **normalo** (osjo tuljave) in $`\mathbf B`$. $`A`$ je ploščina enega ovoja. Produkt $`m=NIA`$ se imenuje **magnetni dipolski moment** (enota A m²), zato velja tudi $`M=mB\sin\alpha`$.

| | Pretok $`\Phi`$ | Navor $`M`$ |
|---|---|---|
| Normala kaže v smer polja, $`\alpha=0`$ | največji | 0, tu miruje (**stabilna lega**) |
| Zanka leži vzdolž polja, $`\alpha=90^\circ`$ | 0 | največji |
| Normala kaže proti polju, $`\alpha=180^\circ`$ | največji, a z minusom | 0, a že najmanjši sunek jo obrne (**labilna lega**) |

### Reši z mano

**Lahko.** Vodnik dolžine 20 cm s tokom 10 A leži prečno na polje 0.5 T. Kolikšna je sila? In če je vodnik pod kotom 30° na polje?

1. Prečno pomeni $`\alpha=90^\circ`$, $`\sin90^\circ=1`$: $`F=0.5\cdot10\cdot0.2\cdot1=1\ \mathrm N`$.
2. Pri 30°: $`\sin30^\circ=0.5`$, zato je $`F=0.5\ \mathrm N`$.

**Izpitna raven:** [2026_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>)

> V prostor s homogenim magnetnim poljem gostote B = 45 mT je umeščena tuljava [...] s površino A = 15 cm² in navitje z 200 ovoji ter tokom I = 3 A. Os tuljave oklepa s smerjo magnetnega polja kot α = 78°. Izračunajte absolutno vrednost navora na tuljavo.

1. Iščemo **navor**, zato $`M=NIAB\sin\alpha`$.
2. Kateri kot? »**Os tuljave** oklepa s smerjo polja kot 78°«: kot 78° je med osjo tuljave in poljem. Os je normala. Zato je $`\alpha=78^\circ`$, uporabiš ga neposredno.
3. Osnovne enote: $`A=15\cdot10^{-4}\ \mathrm{m^2}`$, $`B=0.045\ \mathrm T`$.
4. Najprej dipolski moment: $`m=NIA=200\cdot3\cdot15\cdot10^{-4}=0.9\ \mathrm{A\,m^2}`$.
5. Navor: $`M=0.9\cdot0.045\cdot\sin78^\circ=0.0405\cdot0.978=0.0396\ \mathrm{N\,m}=39.6\ \mathrm{mN\,m}`$.

Uradni rezultat: 39.6 mNm.

### Zdaj ti

1. Vodnik dolžine 30 cm s tokom 5 A leži prečno na polje 0.2 T. Kolikšna je sila?
2. Po dveh vzporednih vodnikih, ki sta 40 cm narazen, teče po 500 A v isti smeri. Kolikšna je sila na meter in ali se privlačita ali odbijata? ([STŠ str. 158](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=158>), primer 27-1)
3. [Vaja 04 str. 6](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 04 - OE 2- AS - UNI.pdf#page=6>): kvadratna tuljava s 5 ovoji, stranica 0.15 m, 2.5 A, v polju 0.145 T, kot med normalo in poljem je 30°. Kolikšen je navor?

<details>
<summary>Rešitve</summary>

1. $`0.2\cdot5\cdot0.3=0.3\ \mathrm N`$.
2. $`2\cdot10^{-7}\cdot500^2/0.4=0.125\ \mathrm{N/m}`$, privlačita se.
3. $`m=5\cdot2.5\cdot0.15^2=0.281\ \mathrm{A\,m^2}`$. $`M=0.281\cdot0.145\cdot\sin30^\circ=0.0204\ \mathrm{N\,m}=20.4\ \mathrm{mN\,m}`$.

</details>

### Se zatika?

- **cos namesto sin.** Pri pretoku je cos, pri navoru sin, obakrat s kotom na *normalo*. Če vprašanje poda kot na *ravnino* zanke, ga najprej odštej od 90°.
- **Kalkulator v radianih.** $`\sin78`$ mora dati 0.978. Če dobiš 0.514, preklopi na stopinje (DEG).
- **Manjka $`N`$.** »Navitje z 200 ovoji« pomeni, da množiš z 200.

**Končano, ko:** poveš, kam se zanka želi zavrteti in v kateri legi je navor nič.

**Naprej:** videa [Amperova magnetna sila](https://www.youtube.com/watch?v=3ojnDT4H1NI) in [Navor na tokovno zanko 1](https://www.youtube.com/watch?v=jw2WgyEWYXw), nato [STŠ str. 177](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=177>) do str. 178 (primer 31-1: 1.2 mN m).

---

## F7 (12. januar): kompleksna števila za izmenični tok

**V enem stavku:** izmenične napetosti in tokovi imajo velikost in časovni zamik, kompleksno število pa je eno število, ki nosi oboje, zato pri izmeničnem toku spet velja Ohmov zakon.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **kompleksno število** | complex number | $`z=x+\mathrm jy`$, točka v ravnini |
| **realni / imaginarni del** | real / imaginary part | $`x`$ in $`y`$ |
| **absolutna vrednost** $`\lvert z\rvert`$ | absolute value, size | oddaljenost od ničle |
| **kot, argument, fazni kot** | angle | smer, gledano iz ničle |
| **konjugirana vrednost** $`z^*`$ | conjugate | isto število, le da ima $`\mathrm j`$ nasproten predznak |
| **amplituda** $`U_m`$ | amplitude | najvišja vrednost nihanja |
| **kazalec, kompleksor** | phasor | kompleksno število, ki predstavlja sinusni signal |
| **impedanca** $`Z`$, Ω | impedance | »kompleksna upornost« |
| **admitanca** $`Y=1/Z`$, siemens S | admittance | kako zlahka teče tok |
| **krožna (kotna) frekvenca** $`\omega=2\pi f`$, rad/s | angular frequency | kako hitro se vrti kazalec |

### Ideja

$`\mathrm j`$ je število, za katero velja $`\mathrm j^2=-1`$. (Matematiki pišejo $`i`$, tu pa je $`i`$ tok.) $`x+\mathrm jy`$ nariši kot puščico: $`x`$ v desno, $`y`$ gor.

```text
   Im
    ^
  4 |- - - - * 3 + j4
    |      / |
    |   5 /  |            velikost = sqrt(3^2 + 4^2) = 5
    |    /   |            kot      = arctan(4/3) = 53.13 stopinj
    |   /    |
    |  / 53  |
    +--------+-----> Re
             3
```

Isto puščico lahko zapišeš na dva načina:

```math
z=x+\mathrm jy=\lvert z\rvert\,e^{\mathrm j\alpha}\qquad \lvert z\rvert=\sqrt{x^2+y^2}\qquad \alpha=\arctan\frac yx\ \ (x>0)
```

in nazaj: $`x=\lvert z\rvert\cos\alpha`$, $`y=\lvert z\rvert\sin\alpha`$. Torej je $`e^{\mathrm j\alpha}`$ kratek zapis za $`\cos\alpha+\mathrm j\sin\alpha`$: puščica dolžine 1 pod kotom $`\alpha`$. Nekatere knjige in kalkulatorji pišejo $`\lvert z\rvert\angle\alpha`$, na primer $`5\angle53.13^\circ`$. Pomeni isto.

| Kaj želiš | Uporabi | Kako |
|---|---|---|
| seštevati, odštevati | $`x+\mathrm jy`$ | realni z realnim, imaginarni z imaginarnim |
| množiti | velikost in kot | velikosti pomnoži, kota **seštej** |
| deliti | velikost in kot | velikosti deli, kota **odštej** |
| odpraviti j v imenovalcu | konjugirana vrednost | $`\dfrac{1}{x+\mathrm jy}=\dfrac{x-\mathrm jy}{x^2+y^2}`$ |

**Od signala do puščice.** $`u(t)=U_m\cos(\omega t+\varphi)`$ postane $`U=U_m\,e^{\mathrm j\varphi}`$. Samo velikost in zamik, $`\omega t`$ počaka zunaj. List s formulami uporablja **cos**. Če je na izpitu sin, ga najprej pretvori: $`\sin x=\cos(x-90^\circ)`$.

**Trije elementi:**

| Element | $`Z`$ | $`Y=1/Z`$ |
|---|---|---|
| upor | $`R`$ | $`1/R`$ |
| tuljava | $`\mathrm j\omega L`$ | $`\dfrac{1}{\mathrm j\omega L}=-\dfrac{\mathrm j}{\omega L}`$ |
| kondenzator | $`\dfrac{1}{\mathrm j\omega C}=-\dfrac{\mathrm j}{\omega C}`$ | $`\mathrm j\omega C`$ |

Zaporedno: seštej $`Z`$. Vzporedno: seštej $`Y`$. In Ohmov zakon: $`U=ZI`$, $`I=YU`$.

**Na tvojem kalkulatorju.** To ugotovi že danes zvečer, ne šele 26. januarja. Večina znanstvenih kalkulatorjev ima `Pol(x,y)`, ki da velikost in kot, in `Rec(size,angle)`, ki gre nazaj. Nekateri imajo kompleksni način (pogosto `CMPLX`), kjer lahko vtipkaš kar `3+4i`. Tvojega modela ne poznam, zato te besede poišči v navodilih zanj. Preizkusi s $`3+4\mathrm j`$: dobiti moraš 5 in 53.13°.

### Reši z mano

**Lahko.** $`z_1=3+4\mathrm j`$, $`z_2=1-2\mathrm j`$. Izračunaj velikost in kot števila $`z_1`$, nato $`z_1+z_2`$, $`z_1z_2`$ in $`z_1/z_2`$.

1. Velikost $`\sqrt{9+16}=5`$, kot $`\arctan(4/3)=53.13^\circ`$.
2. Vsota: $`(3+1)+\mathrm j(4-2)=4+2\mathrm j`$.
3. Produkt, vsak člen z vsakim: $`3\cdot1+3\cdot(-2\mathrm j)+4\mathrm j\cdot1+4\mathrm j\cdot(-2\mathrm j)=3-6\mathrm j+4\mathrm j-8\mathrm j^2`$. Ker je $`\mathrm j^2=-1`$, je zadnji člen $`+8`$. Rezultat: $`11-2\mathrm j`$.
4. Količnik: števec in imenovalec pomnoži s konjugirano vrednostjo $`1+2\mathrm j`$:

```math
\frac{3+4\mathrm j}{1-2\mathrm j}=\frac{(3+4\mathrm j)(1+2\mathrm j)}{1^2+2^2}=\frac{3+6\mathrm j+4\mathrm j-8}{5}=\frac{-5+10\mathrm j}{5}=-1+2\mathrm j
```

**Izpitna raven:** [2026_06_29 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>)

![Izpit 2026_06_29, vprašanje 4](../app/img/oe/2026_06_29/4q.webp)

$`R=25\ \mathrm{k\Omega}`$ in $`C=100\ \mathrm{nF}`$ sta vezana vzporedno, tok vira je $`i_g=5\sin(\omega t+\pi/4)\ \mathrm{mA}`$, $`\omega=300\ \mathrm{rad/s}`$. Koliko energije je v kondenzatorju v trenutku $`t_0=2\ \mathrm{ms}`$?

Za energijo potrebuješ napetost v tistem trenutku: $`W=\tfrac12Cu^2`$. Načrt je torej: kazalec toka → kazalec napetosti → napetost pri 2 ms → energija.

1. Kot $`\pi/4`$ je v radianih. $`\pi`$ radianov je 180°, zato je $`\pi/4=45^\circ`$. Iz sin v cos: $`\sin(\omega t+45^\circ)=\cos(\omega t+45^\circ-90^\circ)=\cos(\omega t-45^\circ)`$. Torej $`I_g=5\,e^{-\mathrm j45^\circ}\ \mathrm{mA}`$.
2. Vezava je vzporedna, zato seštejem admitanci: $`\frac1R=\frac1{25000}=40\ \mu\mathrm S`$ in $`\omega C=300\cdot10^{-7}=30\ \mu\mathrm S`$. Skupaj $`Y=(40+30\mathrm j)\ \mu\mathrm S`$.
3. Velikost in kot $`Y`$: $`\sqrt{40^2+30^2}=50\ \mu\mathrm S`$, $`\arctan(30/40)=36.87^\circ`$.
4. Ohm: $`U=I_g/Y`$. Velikosti deli: $`\frac{5\cdot10^{-3}}{50\cdot10^{-6}}=100\ \mathrm V`$. Kota odštej: $`-45^\circ-36.87^\circ=-81.87^\circ`$.
5. Nazaj v časovni zapis: $`u(t)=100\cos(300t-81.87^\circ)\ \mathrm V`$.
6. Pri 2 ms: $`300\cdot0.002=0.6`$. **To je v radianih.** V stopinjah: $`0.6\cdot\frac{180}{\pi}=34.38^\circ`$.
7. $`u(t_0)=100\cos(34.38^\circ-81.87^\circ)=100\cos(-47.49^\circ)=67.6\ \mathrm V`$.
8. $`W=\tfrac12\cdot100\cdot10^{-9}\cdot67.6^2=2.28\cdot10^{-4}\ \mathrm J=228\ \mu\mathrm J`$.

Uradni rezultat: približno 228 µJ.

### Zdaj ti

1. Velikost in kot števila $`-3+4\mathrm j`$. Pri kotu pazi.
2. Zapiši $`\frac1{3+4\mathrm j}`$ kot $`x+\mathrm jy`$ in $`10\,e^{\mathrm j30^\circ}`$ kot $`x+\mathrm jy`$.
3. Izpit: [2026_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>). Vsako od treh bremen $`Z_1=100\ \Omega`$, $`Z_2=30+20\mathrm j\ \Omega`$, $`Z_3=-500\mathrm j\ \Omega`$ dobi 230 V (efektivna vrednost, razložena je v B4. Tu jo samo vstaviš v formulo). Kompleksna moč vsakega je $`S=U^2/Z^*`$. **Delovna moč** $`P`$ je realni del. Izračunaj skupni $`P`$.

<details>
<summary>Rešitve</summary>

1. Velikost 5. Puščica kaže gor in levo, zato je kot $`126.87^\circ`$. Kalkulator pokaže $`\arctan(4/(-3))=-53.13^\circ`$. Kadar je realni del negativen, prištej 180°.
2. $`\frac{3-4\mathrm j}{25}=0.12-0.16\mathrm j`$. $`\;10\cos30^\circ+\mathrm j10\sin30^\circ=8.66+5\mathrm j`$.
3. $`S_1=230^2/100=529`$. $`S_2=\frac{52900}{30-20\mathrm j}=\frac{52900(30+20\mathrm j)}{1300}=1221+814\mathrm j`$. $`S_3`$ nima realnega dela, kondenzator ne porablja delovne moči. $`P=529+1221=1750\ \mathrm W`$.

</details>

### Se zatika?

- **Pomešane stopinje in radiani.** $`\omega t`$ pride v radianih. Pred seštevanjem vse pretvori v eno od obeh enot.
- **Kot pri negativnem realnem delu.** Prištej 180°. Vedno naredi majhno skico: v katerem kvadrantu je puščica?
- **$`\frac1{\mathrm j}`$.** To je $`-\mathrm j`$, ker je $`\frac1{\mathrm j}\cdot\frac{\mathrm j}{\mathrm j}=\frac{\mathrm j}{-1}`$.
- **Seštevanje velikosti.** $`\lvert3\rvert+\lvert4\mathrm j\rvert=7`$, toda $`\lvert3+4\mathrm j\rvert=5`$. Seštevaj puščice, ne dolžin.

**Končano, ko:** ti kalkulator za $`3+4\mathrm j`$ da $`5\angle53.13^\circ`$ in gre tudi nazaj, 228 µJ pa dobiš brez pomoči.

**Naprej:** videa [Kompleksor / kazalec razlaga](https://www.youtube.com/watch?v=mZkxMe4wvpM) in [Harmonična funkcija in njen kazalec](https://www.youtube.com/watch?v=pNafBVWWUsU), nato [Zapiski str. 87](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=87>) do str. 92.

---

# Del B: izpitne teme, magnetika

Zdaj je 21. januar. Vsaka lekcija dela B spada k 3-urnemu bloku: približno ena ura za lekcijo, ostalo za izpitna vprašanja, ki so našteta na koncu. Piši na papir, z listom s formulami, kot na izpitu.

**Kakšna so vprašanja iz magnetike:**

| Vidiš | Lekcija | Kaj zapišeš najprej |
|---|---|---|
| vodnike, točke, razdalje | B1 | polje vsakega kosa, skupaj s smerjo |
| zanko ob vodniku, »delo«, »navor«, »sila« | B2 | pretok prej in potem ali $`M=NIAB\sin\alpha`$ |
| »magnetizacija« | B2 | $`B=\mu_0(H+M)`$ |
| železno jedro z navitjem | B3 | $`NI=\sum Hl`$ |
| nekaj se vrti, premika ali spreminja s časom | B4 | $`u=-N\,d\Phi/dt`$ |
| »induktivnost«, »energija« | B4 | $`L=N\Phi/I`$, $`W=\tfrac12LI^2`$ |

## B1: polje in pretok vodnikov

**V enem stavku:** vsak nenavaden vodnik na izpitu je sestavljen iz nekaj kosov, katerih polje je na listu s formulami, ti pa te kose sešteješ.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **tokovna daljica** | straight piece of wire | ima začetek in konec |
| **poltrak** | half-infinite wire | začne se v točki in gre v neskončnost |
| **lok** | arc | del kroga |
| **snop vodnikov** | bundle of wires | |
| **tračni vodnik** | strip conductor | ploščat in širok |
| **tokovna obloga** $`K=I/\text{širina}`$, A/m | surface current density | tok na meter širine |
| **vodnik krožnega preseka** | solid round wire | |
| **cevast vodnik** | tube | |
| **medosna razdalja** | distance between axes | |

### Ideja

Gradniki ($`\rho`$ ali $`r`$ = razdalja od vodnika, $`a`$ = polmer):

| Kos | Polje |
|---|---|
| dolg raven vodnik | $`B=\dfrac{\mu_0I}{2\pi\rho}`$ |
| poltrak, točka v višini njegovega začetka | polovica tega: $`\dfrac{\mu_0I}{4\pi\rho}`$ |
| tokovna daljica | $`\dfrac{\mu_0I}{4\pi\rho}(\cos\alpha_1-\cos\alpha_2)`$ |
| raven vodnik, točka na njegovi premici | 0 |
| cel krog, v središču | $`\dfrac{\mu_0I}{2a}`$ |
| polkrog / četrtina kroga, v središču | polovica / četrtina tega |
| cel krog, na osi na višini $`z`$ | $`\dfrac{\mu_0Ia^2}{2(a^2+z^2)^{3/2}}`$ |
| znotraj vodnika krožnega preseka s polmerom $`a`$ | $`\dfrac{\mu_0I\rho}{2\pi a^2}`$, od 0 v sredini narašča |
| neskončna ravna tokovna obloga $`K`$ | $`\dfrac{\mu_0K}{2}`$ na vsaki strani, v nasprotnih smereh |

In za pretok na dolžini $`l`$:

| Pretok | Formula |
|---|---|
| zunaj vodnika, od razdalje $`r_1`$ do $`r_2`$ | $`\dfrac{\mu_0Il}{2\pi}\ln\dfrac{r_2}{r_1}`$ |
| znotraj polnega vodnika, od osi do površine | $`\dfrac{\mu_0Il}{4\pi}`$, ne glede na polmer |

**Kota pri tokovni daljici.** Sledi toku. $`\alpha_1`$ je na začetku daljice, $`\alpha_2`$ na koncu. Vsak je kot med smerjo toka in zveznico od tam do tvoje točke (narisan je na listu s formulami pri »Tokovna daljica«). Neskončen vodnik: $`\alpha_1=0`$, $`\alpha_2=180^\circ`$, oklepaj je $`1-(-1)=2`$. Poltrak, ki se začne v višini točke: $`\alpha_1=90^\circ`$, $`\alpha_2=180^\circ`$, oklepaj je $`0-(-1)=1`$, torej polovica.

**Formula za pretok potrebuje samo razdalje.** $`r_1`$ in $`r_2`$ sta razdalji od vodnika do obeh robov. Vodniku ni treba ležati v ravnini pravokotnika.

**Recept:** razreži vodnik na kose → polje ali pretok vsakega → smer vsakega z desno roko → seštej s predznaki.

### Reši z mano

**Lahko:** [2025_01_23 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>). Krožni ovoj s polmerom $`r=50\ \mathrm{cm}`$ in tokom $`i=12\ \mathrm A`$. Izračunaj $`B`$ v točki na osi, ki je »od **oboda** ovoja oddaljena $`d=130\ \mathrm{cm}`$«.

1. **Obod** je rob kroga. Zato $`d`$ ni višina nad središčem. Je poševna razdalja od vodnika do točke.
2. Poglej formulo: $`(a^2+z^2)^{3/2}`$. Po Pitagori je $`a^2+z^2=d^2`$ in $`(d^2)^{3/2}=d^3`$. Formula postane preprostejša:

```math
B=\frac{\mu_0\,i\,r^2}{2d^3}=\frac{4\pi\cdot10^{-7}\cdot12\cdot0.5^2}{2\cdot1.3^3}=\frac{3.77\cdot10^{-6}}{4.394}=8.58\cdot10^{-7}\ \mathrm T=0.86\ \mu\mathrm T
```

**Izpitna raven 1:** [2026_02_09 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>)

![Izpit 2026_02_09, vprašanje 2](../app/img/oe/2026_02_09/2q.webp)

Polje v točki T je $`4.14\ \mu\mathrm T`$ in kaže iz lista, $`r=20\ \mathrm{cm}`$. Izračunaj $`I`$.

1. Trije kosi: vodoravni poltrak, polkrog, navpični poltrak.
2. Vodoravni poltrak: T leži na njegovi premici, zato prispeva 0.
3. Polkrog, T v središču: polovica od $`\frac{\mu_0I}{2r}`$, torej $`\frac{\mu_0I}{4r}`$.
4. Navpični poltrak: začne se v višini točke T, na razdalji $`r`$: polovica od $`\frac{\mu_0I}{2\pi r}`$, torej $`\frac{\mu_0I}{4\pi r}`$.
5. Smeri: tok teče okrog T v nasprotni smeri urnega kazalca, oba kosa dasta polje, ki kaže iz lista. Prispevka se seštejeta:

```math
B=\frac{\mu_0I}{4r}+\frac{\mu_0I}{4\pi r}=\frac{\mu_0I}{4r}\Big(1+\frac1\pi\Big)
```

6. Iščem $`I`$. Oklepaj daj na skupni imenovalec, $`1+\frac1\pi=\frac{\pi+1}{\pi}`$, in obrni enačbo:

```math
I=\frac{4\pi r\,B}{\mu_0(\pi+1)}=\frac{4\pi\cdot0.2\cdot4.14\cdot10^{-6}}{4\pi\cdot10^{-7}\cdot4.142}=\frac{0.2\cdot4.14\cdot10^{-6}}{4.142\cdot10^{-7}}=2.0\ \mathrm A
```

**Izpitna raven 2:** [2025_06_27 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>)

![Izpit 2025_06_27, vprašanje 1](../app/img/oe/2025_06_27/1q.webp)

Pretok skozi pravokotnik dolžine $`l=70\ \mathrm m`$ »med **osema** vodnikov«, torej od ene *osi* do druge. Polmer vodnikov je $`r=2\ \mathrm{cm}`$, medosna razdalja $`d=8\ \mathrm{cm}`$, $`I=200\ \mathrm A`$.

1. Vzemi levi vodnik. Od njegove osi do površine smo **znotraj**: $`\Phi_\text{not}=\frac{\mu_0Il}{4\pi}=10^{-7}\cdot200\cdot70=1.4\ \mathrm{mWb}`$.

   Od kod to pride: spet trakovi, $`\int_0^r\frac{\mu_0I\rho}{2\pi r^2}\,l\,d\rho=\frac{\mu_0Il}{2\pi r^2}\cdot\frac{r^2}{2}`$.
2. Od njegove površine (2 cm) do druge osi (8 cm) smo **zunaj** njega: $`\Phi_\text{zun}=2\cdot10^{-7}\cdot200\cdot70\cdot\ln\frac82=2.8\cdot10^{-3}\cdot1.386=3.88\ \mathrm{mWb}`$.
3. En vodnik: $`1.4+3.88=5.28\ \mathrm{mWb}`$.
4. Drugi vodnik ima nasproten tok in da enak pretok v isti smeri: $`2\cdot5.28=10.6\ \mathrm{mWb}`$.

Uradni rezultat: 10.6 mWb. Razlika glede na F5: tam sta bila robova zunanji točki, tu sta to osi, zato šteje tudi notranjost.

### Zdaj ti

1. [2026_06_12 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>): neskončna tokovna obloga pri $`z=0`$ s $`K_y=200\ \mathrm{A/m}`$, na obeh straneh je zrak. Izračunaj $`\mathbf B`$ v točki $`T(-3,-3,-5)\ \mathrm{cm}`$.
2. [2025_06_16 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>): trapez pod vodnikom, $`a=4\ \mathrm{dm}`$, $`b=5\ \mathrm{dm}`$, $`c=9\ \mathrm{dm}`$, $`i=12\ \mathrm A`$. Namig: trak na razdalji $`r`$ ima dolžino $`\frac{c\,r}{a+b}`$.

   ![Izpit 2025_06_16, vprašanje 1](../app/img/oe/2025_06_16/1q.webp)

3. [2025_01_23 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>): sedem vodnikov, ki se dotikajo, v vsakem 10 A, $`l=300\ \mathrm m`$. Izračunaj pretok od osi B do osi B'. Namig: poišči pare vodnikov, ki so zrcalne slike glede na sredino daljice B-B'.

   ![Izpit 2025_01_23, vprašanje 2](../app/img/oe/2025_01_23/2q.webp)

<details>
<summary>Rešitve</summary>

1. Velikost: $`\mu_0K/2=4\pi\cdot10^{-7}\cdot200/2=126\ \mu\mathrm T`$, številke $`-3,-3,-5`$ pa povejo samo, da je točka pod oblogo ($`z`$ je negativen). Smer: tok teče v smeri $`+y`$. Palec postavi v smer $`+y`$: pod oblogo prsti kažejo v smer $`-x`$. Torej $`\mathbf B=(-126,0,0)\ \mu\mathrm T`$.
2. Polje na traku krat ploščina traku: $`\frac{\mu_0i}{2\pi r}\cdot\frac{c\,r}{a+b}\,dr`$. $`r`$ se pokrajša! Zato integriraš konstanto od $`a`$ do $`a+b`$: $`\Phi=\frac{\mu_0i\,c\,b}{2\pi(a+b)}=2\cdot10^{-7}\cdot12\cdot\frac{0.9\cdot0.5}{0.9}=1.2\ \mu\mathrm{Wb}`$.
3. Polmer enega vodnika označi z $`r`$. Vodnika, katerih osi sta B in B', se med seboj izničita. Desni zgornji in desni spodnji vodnik sta od B in B' enako oddaljena, zato $`\ln1=0`$. Ostanejo trije. Skrajni levi vodnik je od B in B' oddaljen $`2r`$ in $`4r`$: $`\ln2`$. Levi zgornji in levi spodnji sta oddaljena $`2r`$ in $`2\sqrt3\,r`$: vsak $`\ln\sqrt3`$, skupaj $`\ln3`$. Vsota je $`\ln3+\ln2=\ln6`$. $`\Phi=2\cdot10^{-7}\cdot10\cdot300\cdot\ln6=1.075\ \mathrm{mWb}`$.

</details>

### Se zatika?

- **Obod, os, središče.** Obod je rob kroga, os je premica skozi sredino, središče je točka v sredini. Razdaljo iz besedila najprej nariši na svojo skico, šele nato jo uporabi.
- **Pozabljena polovica.** Poltrak = polovica premice. Polkrog = polovica kroga.
- **Formula za pretok, uporabljena znotraj vodnika.** $`\ln(r_2/r_1)`$ velja samo zunaj. Pri $`r_1=0`$ bi dala celo neskončno.
- **Predznaki.** Dva nasprotna tokova: polji se *med* vodnikoma seštejeta, zunaj pa odštejeta.

**Končano, ko:** brez gledanja rešiš ukrivljeni vodnik in pretok dvovoda, vsakega v 10 minutah.

### Naprej

Videi: [Magnetno polje tokovne daljice](https://www.youtube.com/watch?v=hGO54zBQMkY), [krožne tokovne zanke](https://www.youtube.com/watch?v=msL4Ri7uGaU), [ploščatega (tračnega) vodnika](https://www.youtube.com/watch?v=Loq2AuhPYJg), [v/ob tokovodniku krožnega preseka](https://www.youtube.com/watch?v=zbrOATrmWXc), [Magnetni pretoki pri dvovodu](https://www.youtube.com/watch?v=TlCItaUUV6E). Zapiski: [Zapiski str. 6](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=6>) do str. 9, str. 11 do str. 12, str. 15 do str. 20. Pazi, na str. 7 v uokvirjeni formuli za dolg raven vodnik manjka 2: prav je $`\mu_0I/(2\pi r)`$.

**Ogrevanje z avditornih vaj** (vsaka naloga je popolna tudi brez slike). Dve zahtevata **vektorski produkt** s številkami: $`\mathbf a\times\mathbf b=(a_yb_z-a_zb_y,\ a_zb_x-a_xb_z,\ a_xb_y-a_yb_x)`$.

| Naloga | Rezultat |
|---|---|
| [Vaja 01 str. 2](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=2>), sila na gibajoči se naboj, $`\mathbf F=Q(\mathbf E+\mathbf w\times\mathbf B)`$. Enota za E bi na prosojnici morala biti V/m | $`7\ \mu\mathrm N`$ v smeri $`+z`$ |
| [Vaja 01 str. 11](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=11>), polje zelo kratkega kosa vodnika (na listu »Biot-Savartov zakon«, $`\mathbf R`$ = puščica od vodnika do T) | $`3.2\ \mathrm{nT}`$ v smeri $`-z`$ |
| [Vaja 01 str. 12](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=12>), tuljava, točka na njenem levem robu (na listu »Dolga tuljava«, $`\alpha_1=90^\circ`$, $`\cos\alpha_2=-4/\sqrt{17}`$) | 30.5 mT |
| [Vaja 03 str. 3](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=3>), pretok znotraj polnega vodnika, 1 km | 1 mWb |
| [Vaja 03 str. 4](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=4>), poln vodnik | $`I=2.51\ \mathrm A`$, $`\oint\mathbf B\cdot d\mathbf l=3.16\ \mu\mathrm{T\,m}`$ |
| [Vaja 03 str. 5](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=5>), cevast vodnik, 3 cm od *površine* | $`I=300\ \mathrm A`$, $`J=3.18\cdot10^5\ \mathrm{A/m^2}`$ |

**Vsa izpitna vprašanja iz te teme, 2025 do 2026:**

| Vprašanje | Ključ do rešitve | Rezultat |
|---|---|---|
| [2025_01_23 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | $`d`$ se meri od oboda | 0.86 µT |
| [2025_01_23 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | zrcalni pari se izničijo | 1.075 mWb |
| [2025_06_16 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | dolžina traku je odvisna od $`r`$ | 1.2 µWb |
| [2025_06_27 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | notranji del plus zunanji del | 10.6 mWb |
| [2025_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | notranjost se izniči | 64.4 µWb/m |
| [2025_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | tračni vodnik, na listu s formulami »Tračni vodnik«, koti v radianih | $`(33.2,\ 24.1)\ \mu\mathrm T`$ |
| [2026_02_09 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) | trije kosi | 2 A |
| [2026_06_12 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | samo šteješ (F4) | 32 A |
| [2026_06_12 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | tokovna obloga, razdalja ni pomembna | $`-126\ \mu\mathrm T`$ |

**Kako rešiš tračni vodnik, 2025_09_03 no. 2.** Trak ima širino $`a=20\ \mathrm{cm}`$, tok 30 A teče iz lista, T je 10 cm naravnost pod njegovim desnim robom.

1. $`K=I/a=30/0.2=150\ \mathrm{A/m}`$, zato je $`\frac{\mu_0K}{2\pi}=2\cdot10^{-7}\cdot150=30\ \mu\mathrm T`$.
2. Kota od traku do T, pri levem in pri desnem robu. T je spodaj, zato sta oba negativna: $`\alpha_1=-\arctan\frac{10}{20}=-0.464`$ in $`\alpha_2=-\frac\pi2=-1.571`$, v radianih. Razlika je $`\alpha_1-\alpha_2=1.107`$.
3. Razdalji od robov do T: $`r_1=\sqrt{20^2+10^2}=22.4\ \mathrm{cm}`$, $`r_2=10\ \mathrm{cm}`$, $`\ln\frac{22.4}{10}=0.805`$.
4. $`B_x=30\cdot1.107=33.2\ \mu\mathrm T`$, $`B_y=30\cdot0.805=24.1\ \mu\mathrm T`$.

---

## B2: sila, navor, delo, magnetizacija

**V enem stavku:** delo magnetne sile na zanko je njen tok krat sprememba pretoka, magnetizacija pa pove, kako močan magnet je postala snov.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **delo** $`A`$, joule J | work | pazi: tu je $`A`$ delo, ne ploščina |
| **delo magnetne sile** $`A_m`$ | work of the magnetic force | |
| **delo zunanje sile** $`A_z`$ | work of the outside force | tvoja roka, $`A_z=-A_m`$ |
| **začetna / končna lega** | start / end position | |
| **zasukati, zasuk** | to turn, to rotate | |
| **stabilna (ravnovesna) lega** | stable position | tam, kjer je pretok največji |
| **magnetizacija, magnetenje** $`\mathbf M`$, A/m | magnetisation | koliko majhnih magnetov na m³ se poravna |
| **magnetni dipolski moment** $`m`$, A m² | magnetic dipole moment | $`NIA`$ zanke ali moč magneta |
| **susceptibilnost** $`\chi_m=\mu_r-1`$ | susceptibility | |

Dve črki imata po dva pomena: $`M`$ je navor ali magnetizacija, $`A`$ je delo ali ploščina. Poglej enoto: N m ali A/m, J ali m².

### Ideja

**Delo.** Sile in poti ne potrebuješ. Potrebuješ samo pretok na začetku in na koncu:

```math
A_m=I\,(\Phi_\text{konec}-\Phi_\text{začetek})
```

$`I`$ je tok **v zanki**, $`\Phi`$ je pretok **drugega** polja skozi njo.

**Predznak pretoka.** Desno roko položi na zanko: prsti v smeri toka zanke, palec pokaže pozitivno smer. Če gre drugo polje skozi zanko v smeri palca, je $`\Phi`$ pozitiven. Če gre v nasprotni smeri, je negativen.

- $`A_m>0`$: polje samo opravi delo.
- $`A_m<0`$: potiskati moraš ti. Tvoje delo je $`A_z=-A_m`$.

**Tri lege, ki jih srečuješ ves čas:** daleč od vodnika, $`\Phi=0`$. Zasuk za 90°, $`\Phi=0`$. Stabilna lega, $`\Phi`$ je največji in pozitiven.

**Magnetizacija.** Železo je polno drobnih magnetov. $`M`$ je dipolski moment na prostornino:

```math
M=\frac{m}{V}\qquad \mathbf B=\mu_0(\mathbf H+\mathbf M)\qquad \mathbf M=\chi_m\mathbf H=(\mu_r-1)\mathbf H
```

V zraku in bakru je $`\mu_r=1`$, zato je $`M=0`$.

### Reši z mano

**Lahko** ([Vaja 03 str. 14](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=14>)). Zanka s tokom 2 A. Pretok skoznjo je na začetku 10 µWb, po zasuku pa 60 µWb. Izračunaj delo.

1. $`A_m=I(\Phi_\text{konec}-\Phi_\text{začetek})=2\cdot(60-10)\cdot10^{-6}=100\ \mu\mathrm J`$.
2. Plus: pretok se je povečal, polje je pomagalo. Roka je opravila $`-100\ \mu\mathrm J`$, ker je zanko zadrževala.

**Izpitna raven:** [2026_06_29 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>)

![Izpit 2026_06_29, vprašanje 2](../app/img/oe/2026_06_29/2q.webp)

Tok zanke je 7 A, tok vodnika 70 A, med seboj se odbijata. »Koliko dela bi opravila magnetna sila, ki bi zanko odrinila daleč stran?« $`a=22\ \mathrm{cm}`$, $`b=60\ \mathrm{cm}`$, $`c=16\ \mathrm{cm}`$.

1. Konec: daleč stran, $`\Phi_\text{konec}=0`$.
2. Začetek, velikost pretoka: bližnji rob 22 cm, daljni rob $`22+16=38\ \mathrm{cm}`$, dolžina 60 cm:

```math
\lvert\Phi_\text{začetek}\rvert=2\cdot10^{-7}\cdot70\cdot0.6\cdot\ln\frac{38}{22}=8.4\cdot10^{-6}\cdot0.5465=4.59\ \mu\mathrm{Wb}
```

3. Predznak. V zgornji stranici teče tok zanke v desno, torej kroži v smeri urnega kazalca: palec kaže v list, to je plus. Tok vodnika teče v desno: nad vodnikom gre njegovo polje iz lista. To je nasproti palcu, zato je $`\Phi_\text{začetek}=-4.59\ \mu\mathrm{Wb}`$.
4. Delo:

```math
A_m=7\cdot\big(0-(-4.59\cdot10^{-6})\big)=32.1\cdot10^{-6}\ \mathrm J=32.1\ \mu\mathrm J
```

5. Je to smiselno? Odbijata se, torej magnetna sila sama odriva zanko: plus. Da.

Uradni rezultat: 32.1 µJ.

### Zdaj ti

1. [2026_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>): paličasti magnet z dipolskim momentom $`50\ \mathrm{mA\,m^2}`$, $`a=5\ \mathrm{cm}`$, $`b=c=0.5\ \mathrm{cm}`$. Izračunaj magnetizacijo.
2. [2026_02_09 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>): koaksialni kabel. Žila (polmer 3 mm) in plašč (od 7 mm naprej) imata $`\mu_r=70`$, med njima je zrak, tok je 6 A. Izračunaj $`M`$ na razdalji 5 mm od osi. Nato za vajo še na razdalji 2 mm.
3. [2025_06_27 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>): vodnik s tokom 1.5 A, zanka širine 50 mm in dolžine 2.2 m, 10 mm od vodnika, tok zanke 30 A. Koliko dela opravi zunanja sila, da zanko zasuče za 90° iz stabilne lege?

<details>
<summary>Rešitve</summary>

1. $`V=0.05\cdot0.005\cdot0.005=1.25\cdot10^{-6}\ \mathrm{m^3}`$. $`M=0.05/(1.25\cdot10^{-6})=40\,000\ \mathrm{A/m}=40\ \mathrm{kA/m}`$.
2. Na razdalji 5 mm je točka v zraku med žilo in plaščem, zato je $`M=0`$. To je bilo celo vprašanje, vse druge številke so tam samo zato, da te zmedejo. Na razdalji 2 mm je točka znotraj žile: $`H=\frac{I\rho}{2\pi a^2}=\frac{6\cdot0.002}{2\pi\cdot0.003^2}=212\ \mathrm{A/m}`$ in $`M=(70-1)\cdot212=14.6\ \mathrm{kA/m}`$.
3. Stabilna lega pomeni plus: $`\Phi_\text{začetek}=2\cdot10^{-7}\cdot1.5\cdot2.2\cdot\ln\frac{60}{10}=1.18\ \mu\mathrm{Wb}`$. Po zasuku za 90° je 0. $`A_m=30\cdot(0-1.18)=-35.5\ \mu\mathrm J`$, zato zunanja sila opravi $`A_z=+35.5\ \mu\mathrm J`$.

</details>

### Se zatika?

- **Napačen tok.** V formuli za delo je tok zanke pred oklepajem, tok vodnika pa je skrit v pretoku.
- **Čigavo delo?** »Magnetna sila« → $`A_m`$. »Zunanja sila« → $`A_z=-A_m`$. V vprašanju to podčrtaj.
- **Računanje pred gledanjem.** Najprej se vprašaj, v kateri snovi je točka. V zraku je $`M=0`$.

**Končano, ko:** poveš predznak dela, še preden začneš računati: ali polje ta premik želi ali ne?

### Naprej

Videi: [Delo magnetnih sil za premik toge tokovne zanke](https://www.youtube.com/watch?v=AQlCNBtio5c), [Pravokotna tokovna zanka ob ravnem tokovodniku](https://www.youtube.com/watch?v=v6Smo2AK71U), [Vektor magnetizacije](https://www.youtube.com/watch?v=rvb0t6VS_Rg), [Vektor magnetne poljske jakosti](https://www.youtube.com/watch?v=KAnCqCdENao), [Magnetni dipolski moment](https://www.youtube.com/watch?v=dAKodBhOTRA). Zapiski: [Zapiski str. 24](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=24>) do str. 30.

**Ogrevanje z avditornih vaj:**

| Naloga | Rezultat |
|---|---|
| [Vaja 01 str. 3](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 01 - OE 2- AS.pdf#page=3>), proton v polju 2 T, vstopi pod kotom 90° na rob (naboj $`e`$ je na listu s formulami) | $`r=1\ \mathrm{mm}`$, polkrog, zato izstopi $`2r=2\ \mathrm{mm}`$ od mesta vstopa |
| [Vaja 02 str. 2](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 02 - OE 2- AS.pdf#page=2>), sila med dvema vodnikoma, 1 A, 1 m | $`0.2\ \mu\mathrm N`$ na vsak meter, odbijata se |
| [Vaja 03 str. 15](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 03 - OE 2- AS.pdf#page=15>), zanka ob vodniku, premik in zasuk (stranica $`a`$ vzdolž vodnika) | velikosti 7.13 nJ in 18.3 nJ. Predznak je odvisen od smeri tokov, teh pa prosojnica ne pove. |
| [Vaja 04 str. 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 04 - OE 2- AS - UNI.pdf#page=10>), paličasti magnet | $`m=0.0208\ \mathrm{A\,m^2}`$, $`I=265\ \mathrm A`$ |
| [Vaja 04 str. 12](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 04 - OE 2- AS - UNI.pdf#page=12>), obročasto jedro | $`H=1500\ \mathrm{A/m}`$, $`M=969\ \mathrm{kA/m}`$, $`\mu_r=647`$, $`\chi_m=646`$ |

**Vsa izpitna vprašanja iz te teme, 2025 do 2026:**

| Vprašanje | Ključ do rešitve | Rezultat |
|---|---|---|
| [2025_06_27 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | zunanja sila, predznak minus | 35.5 µJ |
| [2026_02_09 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_02_09.pdf>) | točka je v zraku | 0 |
| [2026_06_29 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | $`r=mw/(QB)`$ (F1) | 4 mm |
| [2026_06_29 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | predznak pretoka | 32.1 µJ |
| [2026_09_03 no. 1](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | $`M=m/V`$ | 40 kA/m |
| [2026_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | kot glede na os (F6) | 39.6 mN m |

**Če imaš čas: meja med dvema snovema** (**mejna pogoja**). Bila je na [1. kolokviju leta 2025](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2025_04_22.pdf>) in [leta 2026](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2026_04_21.pdf>) (obakrat no. 4), na osmih izpitih pa ne kot samostojno vprašanje. Pravili sta dve: del $`\mathbf B`$, ki gre *skozi* mejo, ostane enak, in del $`\mathbf H`$ *vzdolž* meje ostane enak (če na meji ni tokovne obloge). Obe kolokvijski vprašanji oblogo imata, takrat $`\mathbf H`$ vzdolž meje skoči za $`K`$: uporabi »Mejni pogoji« na listu s formulami. Brez obloge poskusi [Vaja 05 str. 2](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=2>): $`\mathbf B=(189,\ 754,\ 189)\ \mu\mathrm T`$, in [Vaja 05 str. 3](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=3>): $`\mathbf B_2=(500,\ 400,\ 300)\ \mathrm{mT}`$.

---

## B3: magnetna vezja

**V enem stavku:** železno jedro vodi magnetni pretok tako, kot žica vodi tok, zato ga rešiš kot električno vezje, tanka zračna reža pa je v njem veliki upor.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **jedro** | core | železni del |
| **navitje** | winding | žica okrog jedra, $`N`$ ovojev |
| **steber, krak** | leg | ena veja jedra |
| **zračna reža** $`\delta`$ | air gap | tanek prerez v železu |
| **srednja dolžina** $`l_s`$ | mean length | dolžina poti po sredini železa |
| **presek** $`S`$ ali $`A`$ | cross-section | ploščina, skozi katero gre pretok |
| **magnetna napetost** $`\Theta`$ (theta), amper A | magnetic voltage | $`H\cdot l`$ na enem delu, $`NI`$ za navitje |
| **magnetna upornost** $`R_m`$, A/Wb | magnetic resistance | koliko neki del zavira pretok |
| **linearno jedro** | linear core | $`\mu_r`$ je eno samo stalno število |
| **magnetilna krivulja** | magnetisation curve | graf $`B`$ v odvisnosti od $`H`$, za resnično železo |
| **stresanje polja zanemarimo** | ignore the leakage | polje v reži je enako kot v železu tik ob njej |

### Ideja

| Električno vezje | Magnetno vezje |
|---|---|
| napetost vira $`U`$ | $`\Theta=NI`$ |
| tok $`I`$ | pretok $`\Phi=BA`$ |
| upornost $`\dfrac{l}{\gamma A}`$ | $`R_m=\dfrac{l}{\mu_0\mu_rA}`$, za režo $`\dfrac{\delta}{\mu_0A}`$ |
| $`U=RI`$ | $`\Theta=R_m\Phi`$ |
| I. Kirchhoffov zakon v spojišču | kjer se stebri stikajo: pretok noter = pretok ven |
| II. Kirchhoffov zakon v zanki | $`NI=H_1l_1+H_2l_2+\dots`$ |

($`\gamma`$, gama, pove, kako dobro snov prevaja tok. $`\mu_0\mu_r`$ ima isto vlogo za pretok.)

Zadnja vrstica je Amperov zakon iz F4. To je edina formula, ki jo zares potrebuješ. Znak $`\sum`$ pomeni »seštej vse dele«:

```math
N\,I=\sum H\,l\qquad H_\text{železo}=\frac{B}{\mu_0\mu_r}\qquad H_\text{reža}=\frac{B}{\mu_0}
```

**Zakaj je reža 1 mm pomembna?** V zraku je $`H`$ kar $`\mu_r`$-krat večji kot v železu. Pri $`\mu_r=900`$ šteje 1 mm zraka toliko kot 900 mm železa.

**Recept:**

1. Nariši srednjo črto jedra. Označi vsak del: dolžina, presek, železo ali zrak.
2. Začni tam, kjer je $`B`$ znan, ali pa ga označi z $`B`$. Če ni razvejitve, je $`\Phi`$ povsod enak. V tanjšem delu je $`B`$ večji, ker je $`B=\Phi/A`$.
3. V vsakem delu: $`H=B/(\mu_0\mu_r)`$ ali pa $`H`$ odčitaj s krivulje.
4. Seštej $`Hl`$ po eni zanki. Vsota je enaka $`NI`$, če gre zanka skozi navitje, in 0, če ne gre.

### Reši z mano

**Lahko.** Obroč brez reže: $`l=40\ \mathrm{cm}`$, $`N=200`$, $`I=0.5\ \mathrm A`$, $`\mu_r=1000`$.

1. $`NI=200\cdot0.5=100\ \mathrm A`$.
2. Samo en del: $`H=NI/l=100/0.4=250\ \mathrm{A/m}`$.
3. $`B=\mu_0\mu_rH=4\pi\cdot10^{-7}\cdot1000\cdot250=0.314\ \mathrm T`$.

**Izpitna raven 1:** [2026_06_12 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>)

![Izpit 2026_06_12, vprašanje 3](../app/img/oe/2026_06_12/3q.webp)

$`l_s=30\ \mathrm{cm}`$, $`\mu_r=900`$, $`N=300`$, $`I=180\ \mathrm{mA}`$, $`\delta=1\ \mathrm{mm}`$. Izračunaj $`B`$.

1. Dva dela, železo in reža, z istim $`B`$ (stresanje zanemarimo): $`NI=\frac{B}{\mu_0\mu_r}l_s+\frac{B}{\mu_0}\delta`$.
2. Iz obeh členov izpostavi $`\frac{B}{\mu_0\mu_r}`$. Drugi člen zato dobi $`\mu_r`$:

```math
NI=\frac{B}{\mu_0\mu_r}\,(l_s+\mu_r\delta)
```

3. Obrni enačbo in vstavi številke:

```math
B=\frac{\mu_0\mu_rNI}{l_s+\mu_r\delta}=\frac{4\pi\cdot10^{-7}\cdot900\cdot300\cdot0.18}{0.3+900\cdot0.001}=\frac{0.06107}{1.2}=0.0509\ \mathrm T=50.9\ \mathrm{mT}
```

4. Poglej imenovalec: železo 0.3, reža 0.9. Reža 1 mm vzame tri četrtine magnetne napetosti, 40.5 A od 54 A.

Uradni rezultat: 50.9 mT. Preseka 2 cm² ne potrebuješ.

**Izpitna raven 2:** [2026_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>), s tremi stebri.

![Izpit 2026_09_03, vprašanje 3](../app/img/oe/2026_09_03/3q.webp)

$`\mu_r=443`$, $`N=600`$ na levem stebru, reža $`\delta=1\ \mathrm{mm}`$ v desnem stebru, presek je povsod enak, $`l_D=l_L=4l_S=48\ \mathrm{cm}`$, zato je $`l_S=12\ \mathrm{cm}`$. V reži je $`B=130\ \mathrm{mT}`$. Izračunaj $`I`$. (L = levi, S = srednji, D = desni.)

Začni tam, kjer poznaš $`B`$: na desni.

1. Reža in desni steber imata isti $`B_D=0.13\ \mathrm T`$. Za krajši zapis uvedi $`\mu=\mu_0\mu_r=4\pi\cdot10^{-7}\cdot443=5.567\cdot10^{-4}`$.
2. Magnetna napetost desne strani:
   - reža: $`\frac{0.13}{4\pi\cdot10^{-7}}\cdot0.001=103.5\ \mathrm A`$,
   - železo: $`\frac{0.13}{5.567\cdot10^{-4}}\cdot(0.48-0.001)=111.9\ \mathrm A`$,
   - skupaj $`215.3\ \mathrm A`$.
3. Srednji steber je vzporeden z desnim (v tej zanki ni navitja), zato ima isto magnetno napetost: $`H_Sl_S=215.3`$, $`H_S=215.3/0.12=1794\ \mathrm{A/m}`$, $`B_S=\mu H_S=0.999\ \mathrm T`$.
4. Spojišče: levi steber nosi oba pretoka. Presek je povsod enak, zato lahko sešteješ kar $`B`$: $`B_L=0.999+0.13=1.129\ \mathrm T`$.
5. Levi steber: $`H_Ll_L=\frac{1.129}{5.567\cdot10^{-4}}\cdot0.48=973.3\ \mathrm A`$.
6. Leva zanka, v kateri je navitje: $`NI=973.3+215.3=1188.6\ \mathrm A`$.
7. $`I=1188.6/600=1.98\ \mathrm A`$.

Uradni rezultat: 1.98 A.

### Zdaj ti

1. [2025_01_23 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>): $`\mu_r=600`$, $`l_s=40\ \mathrm{cm}`$, $`\delta=1\ \mathrm{mm}`$, $`I=2.5\ \mathrm A`$, $`N=1000`$. Kolikšna je magnetna napetost na reži?
2. [2026_06_29 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>): $`\mu_r=250`$, $`N=800`$, široki del ima dvakrat večji presek kot ozki, $`l_1=40\ \mathrm{cm}`$ (to je del z navitjem), $`l_2=4\ \mathrm{cm}`$, v tem delu je reža 1 mm, v reži je $`B=1.3\ \mathrm T`$. Izračunaj $`I`$. Najprej poglej sliko: kateri del je tanek?

   ![Izpit 2026_06_29, vprašanje 3](../app/img/oe/2026_06_29/3q.webp)

3. [2025_06_16 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>): trije stebri, resnično železo s krivuljo, $`N=400`$ na srednjem stebru, tam je $`B_1=1.75\ \mathrm T`$, $`l_1=10\ \mathrm{cm}`$, $`l_2=30\ \mathrm{cm}`$. Izračunaj $`I`$.

   ![Izpit 2025_06_16, vprašanje 2](../app/img/oe/2025_06_16/2q.webp)

<details>
<summary>Rešitve</summary>

1. Delež reže: $`\frac{\mu_r\delta}{l_s+\mu_r\delta}=\frac{0.6}{0.4+0.6}=0.6`$. $`\Theta=0.6\cdot1000\cdot2.5=1500\ \mathrm A`$.
2. Uradna rešitev vzame $`B_1=2B=2.6\ \mathrm T`$ v delu $`l_1`$ ter $`1.3\ \mathrm T`$ v delu $`l_2`$ in v reži. Potem je $`H_1l_1=\frac{2.6}{\mu_0\cdot250}\cdot0.4=3310\ \mathrm A`$, $`H_2(l_2-\delta)=\frac{1.3}{\mu_0\cdot250}\cdot0.039=161\ \mathrm A`$, reža $`\frac{1.3}{\mu_0}\cdot0.001=1035\ \mathrm A`$. Vsota je 4506 A, $`I=4506/800=5.63\ \mathrm A`$. Zakaj: železo ob reži je široki del, dolgi okvir je ozki del. Polovičen presek, zato dvakrat večji $`B`$.
3. Pretok se razdeli na dva enaka stebra: $`B_2=0.875\ \mathrm T`$. S krivulje: $`H_1\approx6\ \mathrm{kA/m}`$, $`H_2\approx2.5\ \mathrm{kA/m}`$. Samo ena zanka: $`NI=6000\cdot0.1+2500\cdot0.3=1350\ \mathrm A`$. $`I\approx3.4\ \mathrm A`$.

</details>

### Se zatika?

- **Manjka $`\mu_r`$ ali pa je uporabljen v reži.** Železo: $`\mu_0\mu_r`$. Zrak: samo $`\mu_0`$.
- **Uporabljen $`\mu_r`$, čeprav je podana krivulja.** Pri magnetilni krivulji stalnega $`\mu_r`$ ni. $`H`$ odčitaj z grafa in poglej enote na osi (kA/m).
- **Oba stranska stebra v eni vsoti.** Ena zanka = ena pot naokrog. V nalogi 3 sešteješ srednji steber in *eno* stran.
- **$`H`$ je povsod enak.** Ne. Vzdolž ene poti je enak $`B`$ (ali $`\Phi`$), $`H`$ pa v reži skoči.

**Končano, ko:** začneš z $`NI=\sum Hl`$ in na praznem papirju dobiš 50.9 mT in 1.98 A.

### Naprej

Videi: [Magnetna vezja](https://www.youtube.com/watch?v=wp1crU60bFE), [Analiza linearnih magnetnih vezij](https://www.youtube.com/watch?v=t4lkZjNg6WU), [Analiza nelinearnih magnetnih vezij](https://www.youtube.com/watch?v=RID3SQZUKoY), [Magnetno vezje z režo (4.45)](https://www.youtube.com/watch?v=u_nu51Y98mk). Zapiski: [Zapiski str. 40](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=40>) do str. 44. Knjiga: [STŠ str. 197](<../originals/Osnove elektrotehnike II/4 Literatura/Elektrotehnika 1 za STŠ.pdf#page=197>) do str. 199.

**Ogrevanje z avditornih vaj:**

| Naloga | Rezultat |
|---|---|
| [Vaja 05 str. 8](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=8>), obroč, magnetna napetost navitja | 180 A |
| [Vaja 05 str. 9](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=9>), krivulja je podana kot $`B=k\sqrt H`$ (»premera« na prosojnici pomeni presek) | $`B=1\ \mathrm T`$, $`H=400\ \mathrm{A/m}`$, $`I=0.1\ \mathrm A`$ |
| [Vaja 05 str. 14](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 05 - OE 2- AS - UNI.pdf#page=14>), dve vrsti železa zaporedno | $`80\ \mathrm A+80\ \mathrm A`$, $`I=0.5\ \mathrm A`$ |

**Vsa izpitna vprašanja iz te teme, 2025 do 2026** (dve o induktivnosti in energiji sta v B4):

| Vprašanje | Ključ do rešitve | Rezultat |
|---|---|---|
| [2025_01_23 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_01_23.pdf>) | samo delež reže | 1500 A |
| [2025_06_16 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | odčitaj krivuljo, pretok se razpolovi | 3.4 A |
| [2026_06_12 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_12.pdf>) | osnovno jedro z režo | 50.9 mT |
| [2026_06_29 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_06_29.pdf>) | dva preseka, $`B`$ se podvoji | 5.63 A |
| [2026_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | začni pri reži, nato srednji, nato levi steber | 1.98 A |

Še dve z magnetizacijo: [1. kolokvij 2025, no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2025_04_22.pdf>) (magnetizacija jedra, 468 kA/m) in [1. kolokvij 2026, no. 5](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Kolokvij 1/Kolokvij_1_OE2_UNI_2026_04_21.pdf>) (susceptibilnost, $`\chi_m=\mu_r-1=105-1=104`$).

---

## B4: indukcija, induktivnost, energija

**V enem stavku:** ko se pretok skozi zanko spreminja, se v njej pojavi napetost, tako pa delujejo generatorji, transformatorji in tuljave.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **inducirana napetost** $`u_i`$ | induced voltage | napetost, ki jo ustvari spreminjanje pretoka |
| **magnetni sklep** $`\psi=N\Phi`$ (psi), Wb | flux linkage | pretok, štet enkrat za vsak ovoj |
| **lastna induktivnost** $`L`$, henry H | self-inductance | magnetni sklep na amper |
| **medsebojna induktivnost** $`M`$, H | mutual inductance | koliko pretoka ene tuljave gre skozi drugo |
| **vrteti se** | to rotate | |
| **frekvenca** $`f`$, Hz | frequency | število vrtljajev ali nihajev na sekundo |
| **efektivna vrednost** $`U_\mathrm{ef}`$ | effective value | stalna napetost, ki bi enako grela |
| **sproščena toplota** | heat released | $`Pt`$ |
| **samoindukcija je zanemarljiva** | self-induction is negligible | lastnega $`L`$ tuljave ne upoštevaš |
| **magnetna energija** $`W_m`$ | magnetic energy | |

### Ideja

**Faradayev zakon:**

```math
u_i=-N\,\frac{d\Phi}{dt}
```

$`\frac{d\Phi}{dt}`$ pove, kako hitro se pretok spreminja, v Wb/s, kar je isto kot volt. Minus (**Lenzovo pravilo**) pove, da se zanka upira spremembi. Ko vprašanje sprašuje po velikosti, toploti ali energiji, lahko na minus pozabiš.

Pretok $`\Phi=BA\cos\alpha`$ se lahko spreminja na tri načine: spreminja se $`B`$, spreminja se ploščina ali pa se zanka vrti.

| Kaj se dogaja | Napetost |
|---|---|
| palica dolžine $`l`$ se giblje s hitrostjo $`w`$ prečno na polje | $`u=B\,l\,w`$ |
| tuljava se vrti z $`\omega`$ v stalnem polju | amplituda $`U_m=N\,\omega\,B\,A`$ |
| zanka miruje, polje niha kot $`\cos\omega t`$ | amplituda $`U_m=N\,\omega\,B_m\,A`$ |

Od kod pride $`\omega`$: odvod funkcije $`\cos(\omega t)`$ je $`-\omega\sin(\omega t)`$. In $`\omega=2\pi f`$.

**Efektivna vrednost.** Za sinusni signal velja $`U_\mathrm{ef}=U_m/\sqrt2`$. Zato je povprečna moč na uporu $`P=\frac{U_\mathrm{ef}^2}{R}=\frac{U_m^2}{2R}`$.

**Induktivnost** je magnetni sklep na amper. Za jedro jo dobiš iz B3:

```math
L=\frac{N\Phi}{I}=\frac{N^2}{R_m}
```

**Energija.** V celi tuljavi ali na kubični meter polja:

```math
W_m=\tfrac12LI^2\qquad w_m=\frac{B^2}{2\mu_0\mu_r}\ \ \text{(J/m}^3\text{), krat prostornina}
```

### Reši z mano

**Lahko 1** ([Vaja 06 str. 6](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=6>)). Palica dolžine 10 cm se giblje s hitrostjo 10 m/s prečno na polje 200 mT: $`u=Blw=0.2\cdot0.1\cdot10=0.2\ \mathrm V`$.

**Lahko 2.** Tuljava s 50 ovoji. Pretok v 10 ms enakomerno naraste od 0 do 3 mWb: $`\lvert u\rvert=N\frac{\Delta\Phi}{\Delta t}=50\cdot\frac{0.003}{0.01}=15\ \mathrm V`$.

**Izpitna raven 1, generator:** [2025_06_16 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>)

![Izpit 2025_06_16, vprašanje 3](../app/img/oe/2025_06_16/3q.webp)

Tuljava $`A=3\cdot10^{-4}\ \mathrm{m^2}`$ z $`N=400`$ ovoji se vrti v polju $`B=400\ \mathrm{mT}`$ s frekvenco $`f=50\ \mathrm{Hz}`$. Koliko toplote se v 1 s sprosti na $`R=10\ \Omega`$?

1. Pretok skozi en ovoj: $`\Phi=BA\cos(\omega t)`$, pri čemer je $`\omega=2\pi f=2\pi\cdot50=314.2\ \mathrm{rad/s}`$.
2. Napetost: $`u=-N\frac{d\Phi}{dt}=N\omega BA\sin(\omega t)`$. Amplituda je tisto, kar stoji pred sinusom:

```math
U_m=N\omega BA=400\cdot314.2\cdot0.4\cdot3\cdot10^{-4}=15.1\ \mathrm V
```

3. Povprečna moč: $`P=\frac{U_m^2}{2R}=\frac{15.08^2}{20}=11.4\ \mathrm W`$. (Za kvadrat ohranim več decimalk, 15.08.)
4. Toplota v 1 s: $`Q=Pt=11.4\cdot1=11.4\ \mathrm J`$.

Uradni rezultat: 11.4 J. Povprečje smeš uporabiti, ker je v 1 s 50 celih vrtljajev.

**Izpitna raven 2, induktivnost:** [2025_06_27 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>)

![Izpit 2025_06_27, vprašanje 2](../app/img/oe/2025_06_27/2q.webp)

Dva kosa železa z **zanemarljivo magnetno upornostjo** (tako majhno, da je ne upoštevaš), $`S=3\cdot10^{-4}\ \mathrm{m^2}`$, **dve** reži $`\delta=2.3\ \mathrm{mm}`$, $`N=250`$, $`I=4\ \mathrm A`$. Izračunaj $`L`$ in energijo.

1. Železo ne šteje, zato ostaneta samo reži. Pretok gre najprej skozi eno, nato skozi drugo: vezani sta zaporedno.

```math
R_m=\frac{2\delta}{\mu_0S}=\frac{2\cdot0.0023}{4\pi\cdot10^{-7}\cdot3\cdot10^{-4}}=1.220\cdot10^{7}\ \mathrm{A/Wb}
```

2. $`L=\frac{N^2}{R_m}=\frac{62\,500}{1.220\cdot10^{7}}=5.12\cdot10^{-3}\ \mathrm H=5.12\ \mathrm{mH}`$.
3. $`W_m=\tfrac12LI^2=\tfrac12\cdot5.12\cdot10^{-3}\cdot4^2=0.0410\ \mathrm J=41.0\ \mathrm{mJ}`$.

Uradna rešitev ima isto formulo in isti $`L`$, a zapiše 40.10 mJ. Ponovni izračun da 40.98 mJ, zato je zapisana številka videti kot napaka.

### Zdaj ti

1. [Vaja 06 str. 10](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=10>): 3 ovoji na jedru, vsak ima 0.1 Ω, pretok $`\Phi=(0.8t+0.1)\ \mathrm{Wb}`$, breme $`R=1.2\ \Omega`$. Koliko energije dobi breme v 3 s?
2. [2025_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>): zanka 20 cm × 30 cm je priključena na kondenzator 25 µF. Polje skoznjo niha harmonično z amplitudo 25 mT in frekvenco 1.5 kHz. Izračunaj **povprečno** energijo v kondenzatorju.
3. [2025_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>): jedro z $`l_s=60\ \mathrm{cm}`$, $`\mu_r=900`$, $`S=15\ \mathrm{cm^2}`$, $`\delta=2\ \mathrm{mm}`$, $`I=4\ \mathrm A`$, $`N=600`$. Izračunaj energijo v železu in v reži.

<details>
<summary>Rešitve</summary>

1. $`\lvert u\rvert=3\cdot0.8=2.4\ \mathrm V`$, stalna. Lastna upornost navitja $`0.3\ \Omega`$ je vezana zaporedno: $`I=2.4/1.5=1.6\ \mathrm A`$. $`W=RI^2t=1.2\cdot1.6^2\cdot3=9.22\ \mathrm J`$.
2. $`U_m=\omega B_mS=2\pi\cdot1500\cdot0.025\cdot0.06=14.1\ \mathrm V`$. Energija je $`\tfrac12Cu^2`$, povprečje funkcije $`\sin^2`$ pa je $`\tfrac12`$: $`W=\tfrac14CU_m^2=\tfrac14\cdot25\cdot10^{-6}\cdot14.14^2=1.25\ \mathrm{mJ}`$.
3. Kot v B3, le da sta števec in imenovalec deljena z $`\mu_r`$: $`B=\frac{\mu_0NI}{l_s/\mu_r+\delta}=1.13\ \mathrm T`$. Reža: $`\frac{B^2}{2\mu_0}S\delta=1.53\ \mathrm J`$. Železo: $`\frac{B^2}{2\mu_0\mu_r}Sl_s=0.509\ \mathrm J`$. Drobna reža hrani trikrat več energije kot vse železo.

</details>

### Se zatika?

- **Manjka $`2\pi`$.** $`\omega=2\pi f`$. Če vstaviš samo $`f`$, dobiš 6.28-krat premajhno napetost.
- **Amplituda ali efektivna vrednost.** Toplota: $`U_m^2/(2R)`$ ali $`U_\mathrm{ef}^2/R`$. Pri sinusnem signalu nikoli $`U_m^2/R`$.
- **Ena reža v računu, na sliki pa sta dve.** S prstom sledi pretoku naokrog in preštej reže.
- **Pretok skozi en ovoj in magnetni sklep.** $`\Phi`$ gre skozi en ovoj, $`\psi=N\Phi`$ skozi vse. Zato je v $`L`$ člen $`N^2`$.

**Končano, ko:** iz pretoka izpelješ $`U_m=N\omega BA`$ ter brez pomoči dobiš 11.4 J in 5.12 mH.

### Naprej

Videi: [Faradayeva indukcija](https://www.youtube.com/watch?v=9DR4Ovqf55Y), [Magnetni sklep](https://www.youtube.com/watch?v=nuSfOPpITdk), [Indukcijski koeficienti lastne in medsebojne induktivnosti](https://www.youtube.com/watch?v=jMojZfwMFwM), [Magnetna energija](https://www.youtube.com/watch?v=fVPhAOw68Os), [Energija na bremenu, ki je priključeno na navitje](https://www.youtube.com/watch?v=BaxfFqC2LkQ) (videti je kot naloga 1, preverjen je samo naslov). Zapiski: [Zapiski str. 46](<../originals/Osnove elektrotehnike II/1 Predavanja/Zapiski OE II.pdf#page=46>) do str. 48, str. 53, str. 55 do str. 58, str. 63, str. 69. Če želiš videti, kako se to giblje: [PhET, Faradayev zakon](https://phet.colorado.edu/en/simulations/faradays-law).

**Ogrevanje z avditornih vaj:**

| Naloga | Rezultat |
|---|---|
| [Vaja 06 str. 7](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=7>), palica, ki se giblje v poljubni smeri, $`\mathbf E=\mathbf w\times\mathbf B`$ | $`(-0.4,\ 0.3,\ -0.1)\ \mathrm{V/m}`$, napetost 0.05 V |
| [Vaja 06 str. 12](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=12>), dvovod, 100 m | pretok med površinama 35.9 mWb. $`L=250\ \mu\mathrm H`$ po listu s formulami, ki upošteva tudi notranjost vodnikov. |
| [Vaja 06 str. 13](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 06 - OE 2- AS - UNI.pdf#page=13>), dolga tuljava, $`L\approx\mu_0N^2\pi r^2/l`$ | 79 µH |
| [Vaja 07 str. 5](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 07 - OE 2- AS - UNI.pdf#page=5>), toroidna tuljava s pravokotnim presekom | $`L=575\ \mu\mathrm H`$, amplituda napetosti 57.5 mV |
| [Vaja 07 str. 9](<../originals/Osnove elektrotehnike II/2 Vaje/Avditorne - Andraž Sivec/Vaja 07 - OE 2- AS - UNI.pdf#page=9>), največja shranjena energija | 4 mJ |

**Vsa izpitna vprašanja iz te teme, 2025 do 2026:**

| Vprašanje | Ključ do rešitve | Rezultat |
|---|---|---|
| [2025_06_16 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_16.pdf>) | $`U_m=N\omega BA`$, nato $`U_m^2/(2R)`$ | 11.4 J |
| [2025_06_27 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | dve reži, železo ne šteje | 5.12 mH, 41.0 mJ |
| [2025_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | povprečje $`\sin^2`$ je ena polovica | 1.25 mJ |
| [2025_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | najprej jedro, nato gostota energije krat prostornina | 0.509 J in 1.53 J |

Medsebojna induktivnost $`M`$ se vrne pri transformatorju in sklopljenih tuljavah v [lekcijah 2](LESSONS-2.md).

---

## Pred poskusnimi izpiti: preveri to polovico

Eno vprašanje iz vsake lekcije, brez zapiskov, samo list s formulami in kalkulator. Snov znaš, ko v eni uri pravilno rešiš vsaj 3 od 4.

| Lekcija | Vprašanje | Rezultat |
|---|---|---|
| B1 | [2025_09_03 no. 2](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | $`(33.2,\ 24.1)\ \mu\mathrm T`$ |
| B2 | [2025_06_27 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_06_27.pdf>) | 35.5 µJ |
| B3 | [2026_09_03 no. 3](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2026_09_03.pdf>) | 1.98 A |
| B4 | [2025_09_03 no. 4](<../originals/Osnove elektrotehnike II/3 Naloge in izpiti/Izpiti/Izpit_OE2_UNI_2025_09_03.pdf>) | 0.509 J in 1.53 J |

Manj kot 3: to lekcijo jutri zjutraj ponovi, preden začneš karkoli novega. Izpiti 2024_06_17, 2024_06_28 in 2024_09_03 so prihranjeni za cele poskusne izpite, zato jih še ne odpiraj.
