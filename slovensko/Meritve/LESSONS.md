# Meritve: lekcije iz nič

Za vsako stopnjo [načrta](STUDY.md) je tu ena lekcija. Načrt ti pove, **katere naloge rešiš in kdaj**. Ta stran razloži, **kaj se v njih dogaja**, za nekoga, ki ne zna še ničesar.

**Kako jo uporabljaš:** lekcijo beri s pisalom in kalkulatorjem v roki. Oba rešena zgleda na papirju reši tudi ti, nato naredi *Zdaj pa ti*. Potem v načrtu odpri isto stopnjo in reši naloge *Učenje* in *Test*.

**Kje kaj najdeš:** »L04 str. 26« je predavanje 04, stran 26 v PDF, v mapi [`originals/Meritve/1 Predavanja`](<../originals/Meritve/1 Predavanja>). »Naloga 16« je v [Zbirki](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>), vedno na strani PDF = številka + 1.

| Lekcija | Kaj se naučiš |
|---|---|
| [0](#stage-0-maths-and-circuits) | računati z %, ppm, mV, koreni, odvodi in preprostimi vezji |
| [1](#stage-1-one-instrument-type-b) | povedati, koliko lahko zaupaš enemu odčitku |
| [2](#stage-2-repeated-readings-type-a--b) | povedati, koliko lahko zaupaš povprečju več odčitkov |
| [3](#stage-3-indirect-measurement) | isto narediti za rezultat, ki ga izračunaš po formuli |
| [4](#stage-4-connecting-instruments) | najti pogrešek, ki nastane, ker instrument priključiš v vezje |
| [5](#stage-5-calibration-and-testing) | uporabiti kalibracijski certifikat in preskusiti števec električne energije |
| [6](#stage-6-noise-averaging-enod) | ugotoviti, koliko mest na prikazu je res uporabnih |
| [7](#stage-7-measurement-methods) | meriti bolje, kot zmore tvoj merilnik |
| [8](#stage-8-static-properties) | najti občutljivost in nelinearnost |
| [9](#stage-9-bridges) | meriti zelo majhne spremembe upornosti |
| [10](#stage-10-dynamics-1st-order) | ugotoviti, kako dolgo moraš čakati in kako hitro je prehitro |
| [11](#stage-11-operating-conditions) | ravnati z instrumentom zunaj njegovih običajnih pogojev |
| [12](#stage-12-ac-signals) | povedati, kaj merilnik pokaže pri signalu, ki se spreminja |
| [13](#stage-13-si-theory-and-lecture-only-calculations) | obvladati enote, teorijo in račune, ki so samo na predavanjih |

Števila imajo decimalno vejico, tako kot na izpitu: 1,5 je ena in pol.

---

## Stopnja 0: matematika in vezja

[Test za to stopnjo](STUDY.md#stage-0-maths-and-circuits)

**V enem stavku.** Skoraj vsaka izpitna naloga je majhno vezje, nekaj odstotkov in kvadratni koren, zato ta orodja pridejo na vrsto prva.

Ta lekcija je daljša od drugih. Najprej naredi dele od A do D, od F do H in J (približno uro in pol). Del E (odvodi) rabiš šele od stopnje 3. Iz dela I rabiš vrstico o log₁₀ v stopnji 6, ostalo v stopnji 10.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **napetost** U | voltage | »pritisk«, ki poganja tok, v voltih (V) |
| **tok** I | current | koliko naboja steče v eni sekundi, v amperih (A) |
| **upornost** R | resistance | kako težko tok teče, v ohmih (Ω) |
| **moč** P | power | energija na sekundo, v vatih (W) |
| **upor** | resistor | element, ki ima upornost |
| **vir** | source | element, ki daje napetost |
| **breme** | load | element, ki porablja moč |
| **delilnik napetosti** | voltage divider | zaporedno vezani upori, ki si delijo napetost |
| **odvod** | derivative | kako hitro se spreminja rezultat, ko se spremeni en vhodni podatek |

**Ideja.**

**A. Ulomki, odstotki, ppm**

Ulomek je deljenje: $`\frac{3}{8}=3:8=0{,}375`$.

- Množenje: zgornje krat zgornje, spodnje krat spodnje. $`\frac23\cdot\frac45=\frac{8}{15}`$
- Deljenje: drugi ulomek obrni in množi. $`\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56`$
- Seštevanje: najprej poskrbi, da sta imenovalca enaka. $`\frac14+\frac16=\frac{3}{12}+\frac{2}{12}=\frac{5}{12}`$

Odstotek pomeni »od 100«, ppm pomeni »od milijona« (parts per million). Oba sta samo krajši zapis majhnega števila:

| Zapis | Število, ki ga vtipkaš |
|---|---|
| 1 % | 0,01 = 10⁻² |
| 0,2 % | 0,002 |
| 0,01 % | 0,0001 = 10⁻⁴ = 100 ppm |
| 1 ppm | 0,000001 = 10⁻⁶ |

- »2 % od 12,5 V«: $`0{,}02\cdot12{,}5=0{,}25`$ V.
- »5 ppm od 10 V«: $`5\cdot10^{-6}\cdot10=5\cdot10^{-5}`$ V = 50 µV.
- »Koliko % od 12,5 V je 0,25 V?«: deli, nato pomnoži s 100. $`0{,}25/12{,}5=0{,}02=2`$ %.

**B. Enote in predpone**

Črka pred enoto je število, s katerim množiš.

| Predpona | Ime | Krat | Primer |
|---|---|---|---|
| M | mega | 10⁶ | 10 MΩ = 10 000 000 Ω |
| k | kilo | 10³ | 2,2 kΩ = 2200 Ω |
| m | mili | 10⁻³ | 3 mA = 0,003 A |
| µ | mikro | 10⁻⁶ | 50 µV = 0,00005 V |
| n | nano | 10⁻⁹ | 20 nF = 0,00000002 F |
| p | piko | 10⁻¹² | 20 pF = 0,00000000002 F |

Najvarnejša navada: **pred** računanjem vse pretvori v V, A, Ω in s. Rezultat pretvori nazaj na koncu. Primer: 230 mV deljeno s 4,6 mA je $`0{,}23/0{,}0046=50`$ Ω.

Koristna bližnjica: volti deljeno s kΩ dajo mA, mA krat kΩ pa dajo volte.

**C. Potence in kvadratni koreni**

- $`10^a\cdot10^b=10^{a+b}`$, $`10^a/10^b=10^{a-b}`$, $`\frac{1}{10^{a}}=10^{-a}`$.
- $`\sqrt{x}`$ je število, ki pomnoženo samo s sabo da x: $`\sqrt{25}=5`$.
- **Seštevanje kvadratov** je najpogostejši račun pri tem predmetu: $`\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5`$. Rezultat je večji od vsakega dela posebej, a manjši od vsote (7).
- Korena vsote ne smeš razdeliti na dva korena: $`\sqrt{9+16}`$ je 5, ne $`3+4`$.
- Zapomni si dve števili: $`\sqrt3=1{,}732`$ in $`2\sqrt3=3{,}464`$.

**D. Kako izraziš črko**

Na obeh straneh enačbe delaj isto, dokler črka ne ostane sama. Iz $`U=R\cdot I`$ želiš I: obe strani deli z R, torej $`I=U/R`$.

**E. Odvod (rabiš ga od stopnje 3)**

Odvod $`\frac{dy}{dx}`$ odgovori na vprašanje: »Če x povečam za malenkost, kolikokrat večja je sprememba y?« Če je $`dy/dx=20`$ in x zraste za 0,01, y zraste za približno $`20\cdot0{,}01=0{,}2`$.

| y | odvod | Z besedami |
|---|---|---|
| število c | 0 | nikoli se ne spremeni |
| $`c\,x`$ | $`c`$ | premica, povsod enako strma |
| $`x^n`$ | $`n\,x^{n-1}`$ | eksponent pride naprej kot faktor, nato se zmanjša za 1 |
| $`x^2`$ | $`2x`$ | zgornje pravilo za n = 2 |
| $`1/x=x^{-1}`$ | $`-1/x^2`$ | zgornje pravilo za n = −1. Minus: večji x, manjši rezultat |
| vsota | vsota odvodov | vsak člen posebej |
| $`\dfrac{f}{g}`$ | $`\dfrac{f'g-fg'}{g^2}`$ | $`f'`$ pomeni »odvod funkcije f« |
| $`\sqrt g`$ | $`\dfrac{g'}{2\sqrt g}`$ | najprej koren, nato krat odvod tega, kar je pod njim (naloga 25) |

Primer: $`P=RI^2`$ z R = 5 Ω. R je tu navadno število: $`dP/dI=R\cdot2I`$. Pri I = 2 A je to $`5\cdot2\cdot2=20`$ W/A. Preizkus: pri 2,01 A je $`P=5\cdot2{,}01^2=20{,}2005`$ W, torej je 0,01 A več res dalo 0,2 W več.

**F. Ohmov zakon in moč**

```math
U=R\cdot I\qquad I=\frac UR\qquad R=\frac UI\qquad P=U\cdot I=I^2R=\frac{U^2}{R}
```

Predstavljaj si vodo: U je tlak, I je pretok, R pove, kako ozka je cev.

**G. Zaporedna in vzporedna vezava**

```text
 zaporedno                     vzporedno

 o--[R1]--[R2]--o               +--[R1]--+
                            o---+        +---o
 skozi oba teče isti tok        +--[R2]--+
                                na obeh je ista napetost
```

```math
\text{zaporedno: }R=R_1+R_2\qquad\qquad\text{vzporedno: }R=\frac{R_1R_2}{R_1+R_2}
```

Za 1 kΩ in 3 kΩ: zaporedno 4 kΩ, vzporedno $`\frac{1\cdot3}{1+3}=0{,}75`$ kΩ = 750 Ω. Vzporedna vezava ima vedno **manjšo upornost od najmanjšega** upora, ker ima tok na voljo še eno pot. Zelo velik vzporedni upor ne spremeni skoraj ničesar: 10 kΩ vzporedno z 10 MΩ je 9,990 kΩ.

**H. Delilnik napetosti in delilnik toka**

```text
      +----[R1]----+----o
      |            |
    (U0)          [R2]   U2
      |            |
      +------------+----o
```

- **Delilnik napetosti:** zaporedni upori si delijo napetost. Večji R dobi več: $`U_2=U_0\dfrac{R_2}{R_1+R_2}`$
- **Delilnik toka:** vzporedni upori si delijo tok. **Manjši** R dobi več, zato je v števcu *drugi* upor: $`I_1=I\dfrac{R_2}{R_1+R_2}`$

Resničen vir narišemo kot idealen vir $`U_0`$, ki ima v sebi upor ($`R_0`$, **notranja upornost**). Ko priključiš breme, nastane delilnik napetosti.

**Tokovni vir** narišemo kot idealen tok $`I_0`$, $`R_0`$ pa stoji **ob** njem, vzporedno. Ko priključiš ampermeter z upornostjo $`R_A`$, se tok razdeli, torej imaš delilnik toka: $`I_A=I_0\dfrac{R_0}{R_0+R_A}`$. To uporabljata nalogi 12 in 45. $`I_0`$ je tok, ki teče, če sponki povežeš z idealno žico. Imenuje se **tok kratkega stika**.

**I. e, ln in log (rabiš jih od stopenj 6 in 10)**

- $`e=2{,}718\ldots`$ je stalno število. $`e^{-x}`$ se začne pri 1 (x = 0) in pada proti 0: $`e^{-1}=0{,}368`$, $`e^{-5}=0{,}0067`$.
- **ln izniči e:** če je $`e^a=b`$, je $`a=\ln b`$. Uporabi ga, ko je iskana črka v eksponentu.
- **log₁₀ izniči potenco števila 10:** $`\log_{10}1000=3`$, ker je $`10^3=1000`$. Prešteje mesta in prav tako ga uporablja stopnja 6. V slovenskih besedilih ga pogosto pišejo *lg* ali *log*.

Primer: $`e^{-t/\tau}=0{,}01`$. Na obeh straneh uporabi ln: $`-t/\tau=\ln0{,}01=-4{,}605`$, torej $`t=4{,}605\,\tau`$.

**J. Tvoj kalkulator**

1. **Potenca števila deset:** uporabi tipko `×10ˣ`, `EXP` ali `EE`. Za $`5\cdot10^{-6}`$ vtipkaj 5 `EXP` −6. Za tem ne tipkaj še »10 ^«.
2. **Oklepaj okrog celega imenovalca:** $`\frac{6}{2\cdot3}`$ je 6 ÷ (2 × 3) = 1. Brez oklepaja kalkulator pokaže 9.
3. **Standardni odklon:** pojdi v način STAT, vtipkaj seznam in izberi **s** (piše tudi $`s_x`$ ali $`\sigma_{n-1}`$). Preizkusi s števili 1, 2, 3, 4. Dobiti moraš **1,291**. Če dobiš 1,118, je izbran napačen odklon ($`\sigma_n`$).
4. Do konca računaj z vsemi decimalkami. Zaokroži samo končni rezultat.

**Reši z mano 1: zelo preprosto vezje.** Vir 12 V napaja zaporedno vezana upora $`R_1=1`$ kΩ in $`R_2=3`$ kΩ. Kolikšna napetost je na $`R_2`$?

1. Vezava je zaporedna, zato seštej: $`R=1+3=4`$ kΩ. Skozi oba teče isti tok.
2. Tok po Ohmovem zakonu: $`I=U/R=12/4=3`$ mA (volti deljeno s kΩ dajo mA).
3. Napetost na $`R_2`$: $`U_2=R_2I=3\cdot3=9`$ V (kΩ krat mA da volte).
4. Preveri s formulo za delilnik: $`12\cdot\frac{3}{1+3}=12\cdot0{,}75=9`$ V. Enako.
5. Preveri vsoto: $`R_1`$ dobi $`1\cdot3=3`$ V in $`3+9=12`$ V. Drži.

**Reši z mano 2: iz tega so narejene naloge stopnje 4.** Števila so moja, ideja je ista kot v nalogi 56. Vir 10 V ima v sebi 1 kΩ. Breme je 9 kΩ. Nekdo na breme priključi star voltmeter z upornostjo 90 kΩ. Kolikšna je bila napetost prej, kaj pokaže voltmeter in kolikšen je pogrešek v %?

1. **Prej.** Delilnik: $`U=10\cdot\frac{9}{1+9}=9`$ V.
2. **Potem.** Voltmeter je vzporedno z bremenom: $`R=\frac{9\cdot90}{9+90}=\frac{810}{99}=8{,}1818`$ kΩ. Manj kot 9, kot mora biti.
3. Spet delilnik, zdaj z novim bremenom: $`U_V=10\cdot\frac{8{,}1818}{1+8{,}1818}=8{,}911`$ V.
4. **Pogrešek** = prikazano − pravo $`=8{,}911-9=-0{,}089`$ V.
5. **V odstotkih prave vrednosti:** $`-0{,}089/9=-0{,}0099\approx-1`$ %. Minus pove, da voltmeter kaže premalo.

To je že jedro stopnje 4.

**Zdaj pa ti.**

1. (a) 0,5 % od 20 V. (b) 12 ppm od 100 V, v mV. (c) $`\sqrt{0{,}3^2+0{,}4^2}`$
2. Vir 5 V z notranjo upornostjo 2 kΩ napaja breme 8 kΩ. Kolikšna je napetost na bremenu?
3. (Pozneje, po delih E in I.) (a) Odvajaj $`y=3/x`$ in vstavi x = 2. (b) Iz $`e^{-t/\tau}=0{,}02`$ izrazi t.

<details>
<summary>Rešitve</summary>

1. (a) $`0{,}005\cdot20=0{,}1`$ V. (b) $`12\cdot10^{-6}\cdot100=0{,}0012`$ V = 1,2 mV. (c) $`\sqrt{0{,}09+0{,}16}=\sqrt{0{,}25}=0{,}5`$
2. $`5\cdot\frac{8}{2+8}=4`$ V
3. (a) $`y'=-3/x^2=-3/4=-0{,}75`$. (b) $`-t/\tau=\ln0{,}02=-3{,}912`$, torej $`t=3{,}912\,\tau`$

</details>

**Se je zataknilo?**

- Rezultat je napačen za faktor 1000? Pomešane so enote mA in A ali kΩ in Ω. Najprej vse pretvori v osnovne enote.
- »0,2 %« je vtipkano kot 0,2. Pravilno je 0,002.
- Vzporedna upornost je večja od enega od uporov: to ni mogoče, računaj znova.
- Delilnik toka: v števec gre *drugi* upor.

**Stopnjo znaš, ko:** vprašanja 3, 4 in 7 iz [testa stopnje 0](STUDY.md#stage-0-maths-and-circuits) rešiš pravilno, brez gledanja v zapiske. Vprašanje 1 lahko počaka do stopnje 3, vprašanje 2 do stopnje 10. Vprašanji 5 in 6 razložita stopnji 10 in 12.

**Naprej:** pojdi naravnost na stopnjo 1. Na predavanjih tu ni treba prebrati ničesar.

---

## Stopnja 1: en instrument, tip B

[Recept, tabela nalog in pasti](STUDY.md#stage-1-one-instrument-type-b)

**V enem stavku.** Vsak instrument kaže malo narobe, tu pa iz podatkov proizvajalca izračunaš eno število, ki pove, koliko lahko zaupaš svojemu odčitku.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **odčitek, izmerjena vrednost** $`U_i`$, $`I_i`$ | reading | kar pokaže instrument |
| **doseg, merilno območje** $`U_D`$, $`I_D`$ | range | največja vrednost pri izbrani nastavitvi |
| **meja pogreška, mejni pogrešek** M | limit of error | pogrešek ni nikoli večji od tega (v V, A, ...) |
| **relativna meja pogreška** m | relative limit | M deljeno z odčitkom, brez enote |
| **ločljivost** Q | resolution | najmanjši korak, ki ga lahko odčitaš |
| **digit** (1 dig) | 1 digit | en korak na zadnjem decimalnem mestu |
| **razred točnosti** r | accuracy class | pri analognih merilnikih: M v odstotkih |
| **standardna negotovost** u | standard uncertainty | tipična velikost dvoma, v enoti rezultata |
| **relativna negotovost** w | relative uncertainty | u deljeno z vrednostjo, brez enote |
| **tip B** | type B | negotovost iz podatkov proizvajalca, ne iz ponavljanja |
| **popolni merilni rezultat** | full result | vrednost + negotovost + število odčitkov |

**Ideja.**

Odčitaš 5,00 V. Proizvajalec pravi: »Pogrešek je največ ±0,1 V.« Prava vrednost je torej nekje med 4,9 V in 5,1 V. Ne veš, kje, zato vzameš, da so vsa mesta enako verjetna. Na sliki je to pravokotnik:

```text
         +---------------------+
         | vse enako verjetno  |
   ------+----------+----------+------> U
        -M       odčitek      +M
              |-----|-----|
                 -u    +u         u = M/1,732 = 0,58 M
```

M je skrajni rob: znotraj je 100 % primerov. Mi želimo *tipično* razdaljo od sredine, ta pa je pri pravokotniku $`M/\sqrt3`$ (L04 str. 26). To je **pravokotna porazdelitev** in rešitve izpitov jo vsakič poimenujejo.

```math
u=\frac{M}{\sqrt3}\qquad\qquad w=\frac{u}{\text{vrednost}}
```

**Od kod pride M, digitalni merilnik.** Proizvajalec napiše vrstico, kot je ta:

```math
M_U=\pm(0{,}5\,\%\,U_i+0{,}1\,\%\,U_D+2\,\text{dig})
```

Trije deli: odstotek tega, kar **odčitaš** ($`U_i`$), odstotek **dosega** ($`U_D`$) in nekaj korakov na zadnjem mestu. Vsakega izračunaj v voltih in jih seštej.

**Kateri doseg?** To pove število mest. »**3½-mestni**« (angleško 3½-digit) pomeni tri polna mesta (od 0 do 9) in eno spredaj, ki je lahko samo 0 ali 1. Največje število je torej 1999. »4½-mestni« gre do 19999. Vejico postavi tja, kjer jo ima odčitek: 15,123 V na 4½-mestnem merilniku pomeni, da gre prikaz do 19,999, zato je doseg 20 V. En digit je zadnje mesto: 0,001 V.

**Od kod pride M, analogni merilnik (s kazalcem).** Na skali je majhna številka, razred r. Brez kroga: $`M=\frac{r}{100}\cdot`$ **doseg**. V krogu: $`M=\frac{r}{100}\cdot`$ **odčitek** (L04 str. 30).

**Samo odčitavanje.** Med dvema korakoma ne vidiš ničesar. Če je korak Q, je prava vrednost oddaljena največ Q/2. Dobimo majhen pravokotnik z $`M=Q/2`$:

```math
u=\frac{Q/2}{\sqrt3}=\frac{Q}{2\sqrt3}
```

Pri kazalcu je Q najmanjši delček, ki ga oko še loči, pogosto 1/5 razdelka. Naloga ti to pove. Če imaš dva vzroka za dvom, ju seštej s kvadrati: $`u_c=\sqrt{u_1^2+u_2^2}`$.

**Reši z mano 1: digitalni voltmeter.** 3½-mestni voltmeter pokaže 6,00 V. $`M_U=\pm(0{,}5\,\%\,U_i+0{,}1\,\%\,U_D+2\,\text{dig})`$. Poišči u.

1. Doseg: prikaz ima dve decimalki, največje število je 1999, torej gre do 19,99 V. Doseg je $`U_D=20`$ V.
2. En digit: zadnje mesto pri 6,00 je 0,01 V.
3. Del od odčitka: $`0{,}005\cdot6{,}00=0{,}030`$ V.
4. Del od dosega: $`0{,}001\cdot20=0{,}020`$ V.
5. Digiti: $`2\cdot0{,}01=0{,}020`$ V.
6. Seštej: $`M=0{,}030+0{,}020+0{,}020=0{,}070`$ V. Seštejemo neposredno, ker proizvajalec jamči za najslabši primer.
7. Negotovost: $`u=0{,}070/\sqrt3=0{,}0404`$ V.
8. Relativna: $`w=0{,}0404/6{,}00=0{,}0067=0{,}67`$ %.

**Reši z mano 2: izpitna raven, naloga 9 (Zbirka str. 10).** Najdeš star listek: 15,123 V. Na njem ne piše, s katerim instrumentom je izmerjeno. Bil je eden od teh:

- 1½-mestni, $`M_U=\pm(3\,\%\,U_D+1\,\%\,U_i)`$
- 2¾-mestni, $`u(U)=0{,}12`$ V
- 4½-mestni, $`M_U=\pm(4\,\%\,U_i+2\,\%\,U_D+1\,\text{dig})`$

Kateri je bil in kakšen je popolni merilni rezultat?

1. Preštej mesta v 15,123: pet jih je. 1½-mestni prikaz ima dve mesti, 2¾-mestni tri. Samo 4½-mestni prikaz ima pet mest. Torej je tretji.
2. Doseg: največji prikaz je 19,999, torej $`U_D=20`$ V. En digit je 0,001 V.
3. Del od odčitka: $`0{,}04\cdot15{,}123=0{,}60492`$ V.
4. Del od dosega: $`0{,}02\cdot20=0{,}4`$ V.
5. Del od digitov: $`1\cdot0{,}001=0{,}001`$ V.
6. Vsota: $`M_U=1{,}00592`$ V.
7. $`u(U)=1{,}00592/\sqrt3=0{,}5808`$ V. (V Zbirki piše 0,5807. Razlika ni pomembna.)
8. Zaokroži u na dve mesti: 0,58 V. To sta dve decimalki, zato tudi vrednost zaokroži na dve decimalki.
9. **Popolni merilni rezultat: U = 15,12 V, u(U) = 0,58 V, n = 1.** n = 1 pove, da imaš en sam odčitek.

Poglej, kaj se je zgodilo: prikaz ima tri decimalke, dvom pa je večji od pol volta. Veliko mest še ne pomeni dobrega instrumenta.

**Zdaj pa ti.**

1. Digitalni prikaz ima korak 1 mV. Kolikšna je u samo zaradi ločljivosti?
2. Analogni voltmeter, razred 1,5 (brez kroga), doseg 100 V, kazalec na 40 V. Poišči M, u in w. Ločljivost odčitavanja zanemari.
3. 3½-mestni voltmeter pokaže 0,750 V. $`M=\pm(1\,\%\,U_i+0{,}2\,\%\,U_D+3\,\text{dig})`$. Poišči doseg, M in u.

<details>
<summary>Rešitve</summary>

1. $`0{,}001/(2\sqrt3)=0{,}00029`$ V = 0,29 mV
2. $`M=0{,}015\cdot100=1{,}5`$ V, $`u=1{,}5/\sqrt3=0{,}87`$ V, $`w=0{,}866/40=2{,}2`$ %. Pri majhnem odčitku na velikem dosegu je relativna negotovost slaba. Zato izbereš najmanjši doseg, ki še zadošča.
3. Tri decimalke, torej je največji prikaz 1,999 V in doseg 2 V. $`M=0{,}0075+0{,}004+0{,}003=0{,}0145`$ V, $`u=0{,}0084`$ V

</details>

**Se je zataknilo?**

- »3 dig« je vzeto kot 3 V. To je 3-krat **zadnje decimalno mesto**.
- Odstotek je vzet od napačne stvari. Vsakič se vprašaj: od odčitka ali od dosega?
- Deljenje s $`\sqrt3`$ je narejeno dvakrat ali pa sploh ne. M da proizvajalec, u je tisto, s čimer računaš. Če naloga že poda u, ne deli.
- Manjka 2 v $`Q/(2\sqrt3)`$. Q je cel korak, pogrešek je največ polovica koraka.

**Stopnjo znaš, ko:** iz katerekoli vrstice s podatki proizvajalca, na primer iz tiste na L04 str. 33, v manj kot 3 minutah dobiš u. Za preizkus: tam je M = 0,446 V in u = 0,26 V.

**Naprej:** L04 str. 25–41 (hitro, večino že poznaš), L08 str. 3–18 za mesta in dosege. Nato naloga 9 s pokrito rešitvijo, potem 11, 71, 73, 72. Pri nalogi 11: prikaz ima 2000 korakov, torej je 1 digit $`I_D/2000`$. Zapiši $`w=\frac{M}{\sqrt3\,I}`$, izenači z 0,01 in izrazi I.

---

## Stopnja 2: ponovljene meritve, tip A + B

[Recept, tabela nalog in pasti](STUDY.md#stage-2-repeated-readings-type-a--b)

**V enem stavku.** Če isto stvar izmeriš desetkrat, dobiš deset malo različnih števil, tu pa se naučiš, kaj zapišeš kot rezultat in koliko mu lahko zaupaš.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **srednja vrednost, aritmetična sredina** $`\bar U`$ | mean | vse seštej in deli s številom odčitkov |
| **standardni odklon** s | standard deviation | tipična razdalja enega odčitka od srednje vrednosti |
| **standardni odklon populacije** $`s_p`$ | population value | raztros, znan iz zelo veliko prejšnjih odčitkov |
| **število meritev** n | number of readings | kolikokrat meriš |
| **tip A** | type A | negotovost, ki jo dobiš s ponavljanjem |
| **skupna (kombinirana) negotovost** $`u_c`$ | combined uncertainty | vsi prispevki skupaj |
| **razširjena negotovost** U | expanded uncertainty | k-krat u, širši interval, ki pogosteje drži |
| **faktor razširitve** k | coverage factor | kolikokrat širši je interval |
| **korekcija** K | correction | kar prišteješ, da odpraviš znan pogrešek |
| **ponovljivost** | repeatability | raztros pri enakih pogojih |
| **obnovljivost** | reproducibility | raztros, ko se pogoji spremenijo, na primer ko predmet vsakič znova namestiš |

Pozor: U je tudi oznaka za napetost. $`U_{95}`$ je razširjena negotovost, ki drži v 95 % primerov.

**Ideja.**

Narobe sta lahko dve različni stvari, tako kot pri pikadu:

```text
   raztreseno okrog sredine           blizu skupaj, vse na eni strani
          .  x                                 . .
        x  (+)  x                         (+)  xxx
          x   .                                 x
   naključno: povprečje pomaga        sistematično: povprečje NE pomaga
```

- **Naključni raztros.** Enkrat preveč, drugič premalo. V povprečju se to delno izniči. Pri n odčitkih se dvom zmanjša za faktor $`\sqrt n`$:

```math
u_A=\frac{s}{\sqrt n}
```

- **Lastni pogrešek instrumenta.** Če voltmeter kaže 0,02 V preveč, kaže toliko preveč vseh desetkrat, zato je preveliko tudi povprečje. Ta prispevek je še vedno $`u_B=M/\sqrt3`$ iz stopnje 1.

Združi ju s kvadrati. S kvadrati zato, ker ni verjetno, da sta oba hkrati največja in še obrnjena v isto smer:

```math
u_c=\sqrt{u_A^2+u_B^2}
```

**Kako dobiš s na roko:**

```math
s=\sqrt{\frac{(x_1-\bar x)^2+(x_2-\bar x)^2+\dots+(x_n-\bar x)^2}{n-1}}
```

Z besedami: vzemi razdaljo vsakega odčitka od srednje vrednosti, razdalje kvadriraj (da minusi izginejo), seštej, deli z $`n-1`$ in koreni. Na izpitu to naredi kalkulator. Če naloga poda $`s_p`$, ga uporabi namesto s, ker je izračunan iz veliko več odčitkov.

**Kaj u obljublja?** V približno 68 od 100 primerov je prava vrednost znotraj ±u od tvojega rezultata. Če želiš 95-odstotno gotovost, razširi interval: $`U_{95}=1{,}96\,u_c`$. Tu je k = 1,96.

**Najprej korekcija.** Če veš, da merilnik kaže 15 µV preveč, to odštej od srednje vrednosti (K = −15 µV). Šele nato računaj negotovost.

**Reši z mano 1: pet odčitkov.** 5,02 V, 5,04 V, 5,00 V, 5,06 V, 5,03 V, meja pogreška je M = 0,040 V.

1. Srednja vrednost: vsota je 25,15, deljeno s 5 je 5,03 V.
2. Razdalje od srednje vrednosti in njihovi kvadrati:

| Odčitek | minus srednja vrednost | na kvadrat |
|---|---|---|
| 5,02 | −0,01 | 0,0001 |
| 5,04 | +0,01 | 0,0001 |
| 5,00 | −0,03 | 0,0009 |
| 5,06 | +0,03 | 0,0009 |
| 5,03 | 0 | 0 |

3. Vsota kvadratov je 0,0020. Deli z $`n-1=4`$: 0,0005. Koren: $`s=0{,}0224`$ V. Zdaj isto število dobi še v načinu STAT.
4. $`u_A=0{,}0224/\sqrt5=0{,}0100`$ V. Povprečje je zanesljivejše od enega odčitka.
5. $`u_B=0{,}040/\sqrt3=0{,}0231`$ V.
6. $`u_c=\sqrt{0{,}0100^2+0{,}0231^2}=\sqrt{0{,}000100+0{,}000533}=0{,}0252`$ V.
7. Popolni merilni rezultat: U = 5,030 V, u(U) = 0,025 V, n = 5.

**Reši z mano 2: izpitna raven, naloga 16 (Zbirka str. 17).** 5½-mestni ohmmeter z $`M_R=\pm(0{,}01\,\%R+0{,}01\,\%R_D)`$ je desetkrat pod enakimi pogoji izmeril stalen upor, v Ω:

99,123; 99,135; 99,146; 99,079; 99,104; 99,115; 99,098; 99,087; 99,112; 99,061

Kolikšna je standardna negotovost? Kaj se spremeni, če uporabimo samo 4½-mestni prikaz in upoštevamo še zaokroževanje?

1. Srednja vrednost (kalkulator): $`\bar R=991{,}060/10=99{,}106`$ Ω.
2. Standardni odklon (kalkulator, n − 1): $`s=0{,}02588`$ Ω.
3. Tip A: $`u_A=0{,}02588/\sqrt{10}=0{,}00819`$ Ω.
4. Doseg: 5½ mesta pomeni do 199999. Odčitki imajo tri decimalke, torej je največji prikaz 199,999 in $`R_D=200`$ Ω.
5. Meja pogreška: 0,01 % je $`10^{-4}`$. $`M_R=10^{-4}\cdot99{,}106+10^{-4}\cdot200=0{,}00991+0{,}02=0{,}02991`$ Ω.
6. Tip B: $`u_B=0{,}02991/\sqrt3=0{,}01727`$ Ω.
7. Združi: $`u_c=\sqrt{0{,}00819^2+0{,}01727^2}=0{,}01911`$ Ω. Zbirka zaokroži navzgor na 0,020 Ω.
8. Pri 4½ mestih je zadnje mesto 0,01 Ω. Dodatni prispevek je $`u_z=0{,}01/(2\sqrt3)=0{,}00289`$ Ω.
9. Vsi trije: $`\sqrt{0{,}00819^2+0{,}01727^2+0{,}00289^2}=0{,}01933`$ Ω, spet 0,020 Ω.
10. **Odgovor:** u = 0,020 Ω. Krajši prikaz po zaokroževanju ne spremeni ničesar vidnega. Pri seštevanju kvadratov majhni prispevki izginejo.

Kaj pa, če meriš 1000-krat? Če s ostane enak, $`u_A`$ pade na 0,0008 Ω, $`u_B`$ pa ostane 0,0173 Ω, zato je $`u_c=0{,}0173`$ Ω. Slabega instrumenta s povprečenjem ne popraviš.

**Zdaj pa ti.**

1. En odčitek ima s = 0,4 V. Kolikšna je $`u_A`$ za povprečje 4 odčitkov in kolikšna za povprečje 16 odčitkov?
2. (a) $`u_A=0{,}03`$ V, $`u_B=0{,}04`$ V. Poišči $`u_c`$. (b) Isto z $`u_B=0{,}005`$ V. Kaj opaziš?
3. 6½-mestni voltmeter je bil umerjen pred 4 meseci. Devet odčitkov na dosegu 10 V ima srednjo vrednost 8,00000 V, $`s_p=30`$ µV. Podatek proizvajalca za 1 leto je 3 ppm odčitka + 0,05 ppm dosega. Poišči $`u_A`$, $`u_B`$ in $`u_c`$.

<details>
<summary>Rešitve</summary>

1. $`0{,}4/\sqrt4=0{,}2`$ V in $`0{,}4/\sqrt{16}=0{,}1`$ V. Štirikrat več odčitkov, samo dvakrat boljši rezultat.
2. (a) 0,05 V. (b) 0,0304 V, skoraj enako kot sama $`u_A`$. Prispevek, ki je manjši od 1/5 največjega, lahko zanemariš.
3. $`u_A=30/\sqrt9=10`$ µV. $`M=3\cdot10^{-6}\cdot8+0{,}05\cdot10^{-6}\cdot10=24{,}5`$ µV, $`u_B=14{,}1`$ µV. $`u_c=\sqrt{10^2+14{,}1^2}=17{,}3`$ µV, zaokroženo navzgor približno 18 µV.

</details>

**Se je zataknilo?**

- Dobiš malo premajhen s: na kalkulatorju je izbran $`\sigma_n`$. Izberi s (n − 1).
- $`u_B`$ deliš s $`\sqrt n`$. Tega ne naredi nikoli. S povprečenjem se zmanjša samo raztros.
- $`u_A+u_B`$ sešteješ neposredno. Pravilno: kvadriraj, seštej, koreni.
- Naloga poda najmanjšo in največjo vrednost, seznama pa ni: uporabi $`u=(max-min)/(2\sqrt3)`$, kot v nalogi 21.

**O zaokroževanju:** Zbirka u običajno zaokroži **navzgor** (0,01911 postane 0,020), a ne vedno (v nalogi 9 se 0,581 zaokroži na 0,58). Obdržimo dve mesti. Če dvomiš, zaokroži navzgor.

**Stopnjo znaš, ko:** na glas razložiš, zakaj 1000 odčitkov iz slabega voltmetra ne naredi dobrega, in nalogo 15 pravilno rešiš brez zapiskov.

**Naprej:** L03 str. 5–16, L04 str. 7–21 in str. 44–45. Nato naloge 103, 16, 15, 24, 20, 21, 28. L04 str. 54–55 in naloge 29 se še ne dotikaj: to je ista naloga in je prihranjena za poskusni izpit 2.

---

## Stopnja 3: posredna meritev

[Recept, tabela nalog in pasti](STUDY.md#stage-3-indirect-measurement)

**V enem stavku.** Pogosto želene količine ne moreš izmeriti, zato izmeriš druge in jo izračunaš, ta stopnja pa ti pove, kako negotov je izračunani rezultat.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **neposredna meritev** | direct measurement | instrument pokaže vrednost, ki jo želiš |
| **posredna meritev** | indirect measurement | vrednost izračunaš iz drugih izmerjenih vrednosti |
| **model meritve** | measurement model | formula, po kateri računaš, na primer $`P=UI`$ |
| **parcialni odvod** | partial derivative | kako hitro se spreminja rezultat, ko se spremeni samo en vhodni podatek |
| **občutljivostni koeficient**, **faktor občutljivosti** | sensitivity coefficient | vrednost tega odvoda, oznaka $`c`$ |
| **skupna (kombinirana) negotovost** | combined uncertainty | vsi prispevki skupaj, oznaka $`u_c`$ |
| **korelacija** | correlation | dva vhodna podatka sta napačna na enak način, na primer ker sta izmerjena z istim merilnikom |

**Ideja.** Predstavljaj si pravokotno njivo. Izmeriš stranici $`a`$ in $`b`$ in izračunaš ploščino $`A=ab`$. Če je $`a`$ napačna za 1 cm, kako napačna je ploščina? Odvisno od $`b`$. Pri dolgi njivi je napaka velika, pri kratki majhna. Negotovost vhodnega podatka torej ne gre v rezultat kar taka, kot je. Najprej jo pomnožiš z nekim številom. To število je občutljivostni koeficient $`c`$.

```text
 u(a) ---> krat c_a ---> prispevek a ---+
                                        +--> kvadriraj, seštej, koreni --> u_c
 u(b) ---> krat c_b ---> prispevek b ---+
```

*Parcialni odvod, iz nič.* To je navaden odvod z enim dodatnim pravilom: **vsaka druga črka velja za stalno število.** Znak je ∂ namesto d.

- $`P=UI`$. Odvajaj po U: I je samo število, kot 5 v $`5U`$. Zato je $`\partial P/\partial U=I`$. Po I: $`\partial P/\partial I=U`$.
- $`P=I^2R`$. Po I: R je število, $`I^2`$ da $`2I`$, torej $`\partial P/\partial I=2IR`$. Po R: $`\partial P/\partial R=I^2`$.

Splošno pravilo za rezultat $`y`$ z vhodnimi podatki $`x_1,x_2,\dots`$:

```math
u_c(y)=\sqrt{(c_1u_1)^2+(c_2u_2)^2+\dots},\qquad c_i=\frac{\partial y}{\partial x_i}
```

*Bližnjica.* Če ima formula **samo × in ÷**, odvodov ne rabiš. S kvadrati seštej relativne negotovosti $`w=u/\text{vrednost}`$. Potenca pomnoži svojo w: pri $`I^2R`$ vzemi $`2w(I)`$ in $`w(R)`$. Če ima formula **samo + in −**, je vsak c enak 1 ali −1, zato s kvadrati sešteješ kar navadne u.

*Vedno preveri enote.* $`c\cdot u`$ mora imeti enoto rezultata. Če je nima, je odvod napačen.

**Reši z mano 1: moč iz U in I**

Izmerjeno je $`U=12{,}0`$ V z $`u(U)=0{,}06`$ V in $`I=0{,}500`$ A z $`u(I)=0{,}004`$ A. Poišči moč in njeno negotovost.

1. Model: $`P=UI=12{,}0\cdot0{,}500=6{,}00`$ W.
2. Občutljivostna koeficienta: $`c_U=\partial P/\partial U=I=0{,}500`$ A in $`c_I=\partial P/\partial I=U=12{,}0`$ V.
3. Prispevek U: $`0{,}500\cdot0{,}06=0{,}030`$ W. Prispevek I: $`12{,}0\cdot0{,}004=0{,}048`$ W.
4. Združi: $`u_c=\sqrt{0{,}030^2+0{,}048^2}=\sqrt{0{,}003204}=0{,}0566`$ W.
5. Rezultat: $`P=6{,}000`$ W, $`u(P)=0{,}057`$ W, $`n=1`$.

Zdaj še bližnjica, ker je v P samo ×:

1. $`w(U)=0{,}06/12{,}0=0{,}005`$ in $`w(I)=0{,}004/0{,}500=0{,}008`$.
2. $`w(P)=\sqrt{0{,}005^2+0{,}008^2}=0{,}00943`$.
3. $`u(P)=w(P)\cdot P=0{,}00943\cdot6{,}00=0{,}0566`$ W. Rezultat je isti.

Tok prispeva več. Če želiš boljši rezultat, kupi boljši ampermeter, ne boljšega voltmetra.

**Reši z mano 2: izpitna raven, naloga 22 (Zbirka str. 23)**

*Kovinski valj je etalon mase. Njegova gostota je $`\rho=21{,}5`$ g/cm³ z razširjeno negotovostjo 2 g/m³ ($`k=2`$). Višina in premer sta oba 39,17 mm, izmerjena s kljunastim merilom z mejo pogreška 0,01 mm. Temperatura doda $`u(T)=0{,}001`$ g. Poišči popolni merilni rezultat za maso.*

**1. korak, model.** Masa = gostota × prostornina. Prostornina valja je ploščina kroga × višina $`v`$, polmer kroga pa je $`d/2`$:

```math
m=\rho\,\pi\left(\frac d2\right)^2v=\frac{\rho\,\pi\,d^2\,v}{4}
```

Vse v cm: $`d=v=3{,}917`$ cm. Zato je $`m=1014{,}820`$ g.

**2. korak, u za vsak vhodni podatek.**

- Gostota: $`u(\rho)=U/k=2/2=1`$ g/m³. En m³ je 10⁶ cm³, torej $`u(\rho)=10^{-6}`$ g/cm³.
- Obe dolžini: $`u=M/\sqrt3=0{,}01/\sqrt3=0{,}005774`$ mm $`=0{,}0005774`$ cm.

**3. korak, občutljivostni koeficienti.** Spreminja se ena črka, ostale so števila.

- $`\partial m/\partial\rho=\pi d^2v/4=47{,}20`$ cm³
- $`\partial m/\partial d=\rho\pi\cdot2d\cdot v/4=\rho\pi dv/2=518{,}16`$ g/cm, ker $`d^2`$ da $`2d`$
- $`\partial m/\partial v=\rho\pi d^2/4=259{,}08`$ g/cm

**4. korak, prispevki.**

| Vhodni podatek | $`c\cdot u`$ |
|---|---|
| ρ | 47,20 · 10⁻⁶ = 0,00005 g |
| d | 518,16 · 0,0005774 = 0,2992 g |
| v | 259,08 · 0,0005774 = 0,1496 g |
| T | 0,001 g, to je že v gramih, zato je $`c=1`$ |

Premer šteje dvakrat toliko kot višina, ker je v formuli na kvadrat.

**5. korak, združi.** $`u(m)=\sqrt{0{,}00005^2+0{,}2992^2+0{,}1496^2+0{,}001^2}=0{,}3345`$ g, zaokroženo navzgor 0,34 g.

**Rezultat:** $`m=1014{,}82`$ g, $`u(m)=0{,}34`$ g, $`n=1`$.

*Preizkus z bližnjico:* $`w(d)=w(v)=0{,}0005774/3{,}917=1{,}474\cdot10^{-4}`$. Potem je $`w(m)=\sqrt{(2\cdot1{,}474)^2+1{,}474^2}\cdot10^{-4}=3{,}296\cdot10^{-4}`$, krat 1014,82 g da 0,3345 g.

*Ko so vhodni podatki korelirani.* Če sta obe količini izmerjeni z istim merilnikom, sta lahko napačni v isto smer. Pri korelaciji $`r=1`$ in koeficientih z enakim predznakom prispevka sešteješ neposredno, brez kvadratov: $`u_c=c_1u_1+c_2u_2`$. Pri $`r=-1`$ delujeta drug proti drugemu, zato ju odšteješ: $`u_c=\lvert c_1u_1-c_2u_2\rvert`$. Naloga 27 rabi samo prvo formulo. Naloga 17 sprašuje po največji ($`r=1`$) in najmanjši ($`r=-1`$) negotovosti. Najmanjša je 0, ker sta prispevka enaka.

**Zdaj pa ti.**

1. $`R=U/I`$ z $`U=5{,}00`$ V, $`w(U)=0{,}4\,\%`$, $`I=25{,}0`$ mA, $`w(I)=0{,}3\,\%`$. Poišči R, w(R) in u(R).
2. $`P=I^2R`$ z $`I=0{,}200`$ A, $`u(I)=0{,}001`$ A, $`R=50{,}0`$ Ω, $`u(R)=0{,}2`$ Ω. Poišči P in u(P).
3. Razmerje delilnika $`\alpha=R_2/(R_1+R_2)`$ z $`R_1=3000`$ Ω, $`u(R_1)=6`$ Ω, $`R_2=1000`$ Ω, $`u(R_2)=2`$ Ω. Poišči α in u(α).

<details>
<summary>Rešitve</summary>

1. R = 5,00/0,0250 = 200 Ω. Samo ÷, zato $`w(R)=\sqrt{0{,}4^2+0{,}3^2}\,\%=0{,}5\,\%`$ in u(R) = 0,005 · 200 = 1,0 Ω.
2. P = 0,04 · 50 = 2,00 W. w(I) = 0,005 šteje dvakrat, w(R) = 0,004. $`w(P)=\sqrt{0{,}010^2+0{,}004^2}=0{,}01077`$, torej u(P) = 0,0215 W, zaokroženo navzgor 0,022 W.
3. α = 0,2500. R₂ je v formuli dvakrat in zraven je še +, zato uporabi odvode, in sicer pravilo za $`f/g`$: $`f=R_2`$, $`g=R_1+R_2`$. Po R₁: $`f'=0`$, $`g'=1`$, torej je števec $`0\cdot g-R_2\cdot1=-R_2`$. Po R₂: $`f'=1`$, $`g'=1`$, torej je števec $`(R_1+R_2)-R_2=R_1`$. Imenovalec je $`(R_1+R_2)^2=4000^2`$. Zato je $`c_1=-R_2/(R_1+R_2)^2=-6{,}25\cdot10^{-5}`$ 1/Ω in $`c_2=R_1/(R_1+R_2)^2=1{,}875\cdot10^{-4}`$ 1/Ω. Oba prispevka sta 0,000375. $`u(\alpha)=0{,}000375\cdot\sqrt2=0{,}00053`$.

</details>

**Se je zataknilo?**

- *Bližnjica je uporabljena tam, kjer ni dovoljena.* En + ali − v formuli ali ista črka dvakrat pomeni odvode. $`R_2/(R_1+R_2)`$ ima oboje.
- *Pozabljena je potenca.* $`d^2`$ da $`2w(d)`$, ne $`w(d)`$.
- *Pomešane so enote mm in cm ali Ω in kΩ.* Pred prvim računom vse pretvori v isto enoto.
- *Svojemu odvodu ne zaupaš.* Preveri ga s kalkulatorjem: v formulo namesto $`x`$ vstavi $`x+u`$. Rezultat se mora spremeniti za skoraj točno $`c\cdot u`$. V zgledu 1 je 12,06 · 0,5 = 6,03 W, sprememba je torej 0,03 W, kot v koraku 3.

**Stopnjo znaš, ko:** pri vsaki formuli v petih sekundah poveš »bližnjica« ali »odvodi« in brez gledanja v rešitev dobiš $`u(\alpha)`$ iz naloge 3 zgoraj.

**Naprej:** preberi L04 str. 14–18 in str. 56–73. Nato v [Zbirki](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>) reši 6 (str. 7), še enkrat na papir 22 (str. 23) in 25 (str. 26). Pri nalogi 6 vzemi $`w(R)=0{,}01\,\%`$, glej [seznam napak](STUDY.md#mistakes-in-the-materials). Nato 12 (str. 13) in 17 (str. 18). Preveri se z nalogami 135 (str. 136), 13 (str. 14) in 27 (str. 28).

---

## Stopnja 4: vključitev instrumentov v vezje

[Recept, tabela nalog in pasti](STUDY.md#stage-4-connecting-instruments)

**V enem stavku.** Ko merilnik priključiš, postane del vezja in spremeni to, kar želiš izmeriti, ta stopnja pa ti pove, za koliko in ali te to sploh mora skrbeti.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **sistematični pogrešek** | systematic error | pogrešek, ki je vsakič enak, zato ga lahko izračunaš in popraviš |
| **pogrešek zaradi vključitve** | error from connecting | s priključenim merilnikom minus brez merilnika |
| **pogrešek zaradi vezave** | error from the wiring | prikazana moč minus moč, ki je zdaj res na bremenu |
| **notranja upornost** | internal resistance | upornost, skrita v viru ($`R_0`$) ali v merilniku ($`R_V`$, $`R_A`$) |
| **napetost praznega teka** | open-circuit voltage | napetost vira, na katerega ni priključeno nič |
| **tok kratkega stika** | short-circuit current | tok vira, ki ima sponki neposredno povezani |
| **karakteristični padec napetosti** | characteristic voltage drop | napetost na ampermetru pri polnem dosegu, $`U_{A0}`$ |
| **breme** | load | upor, ki porablja moč, $`R_b`$ |
| **korekcija** | correction | kar prišteješ odčitku, $`K=-E`$ |

**Ideja.** Hladen termometer daš v majhno skodelico čaja. Čaj ogreje termometer in se pri tem malo ohladi. Odčitaš temperaturo čaja *s termometrom v njem*, to pa ni tisto, kar te zanima. Električni merilniki delajo enako.

```text
 VOLTMETER: vzporedno                AMPERMETER: zaporedno

   +--[R0]--+                        +--[R]---[RA]--+
   |        |                        |         A    |
  (U0)     (V) RV                   (U0)            |
   |        |                        |              |
   +--------+                        +--------------+

 vzame majhen tok                    doda majhno upornost
 idealen: RV neskončno velik         idealen: RA = 0
 kaže PREMALO                        kaže PREMALO
```

- Voltmeter: $`R_V`$ je pri digitalnem običajno 10 MΩ. Skupaj z $`R_0`$ sestavlja delilnik napetosti, zato je $`U_V=U_0\frac{R_V}{R_0+R_V}`$.
- Ampermeter: $`R_A`$ je majhna, od mΩ do nekaj Ω. Dobiš jo iz $`R_A=U_{A0}/I_D`$, kjer je $`I_D`$ doseg.

**Pogrešek** je $`E=`$ odčitek − prava vrednost, v voltih ali amperih. **Relativni pogrešek** je $`e=E/\text{prava vrednost}`$, brez enote.

*Ali me mora skrbeti?* Pri tem predmetu velja pravilo: sistematični pogrešek je zanemarljiv, če je $`\lvert E\rvert\le u/10`$, kjer je u standardna negotovost merilnika. Takrat ga zanemariš. Sicer rezultat popraviš.

**Reši z mano 1: en voltmeter, en ampermeter**

*Voltmeter.* Vir ima $`U_0=9{,}00`$ V in $`R_0=10`$ kΩ. Voltmeter ima $`R_V=1`$ MΩ. Kaj pokaže?

1. Brez merilnika tok ne teče, zato se na $`R_0`$ nič ne izgubi. Prava vrednost: 9,00 V.
2. Iste enote: $`R_0=10`$ kΩ, $`R_V=1000`$ kΩ.
3. Z merilnikom: $`U_V=9{,}00\cdot\frac{1000}{10+1000}=8{,}911`$ V.
4. $`E=8{,}911-9{,}00=-0{,}089`$ V in $`e=-0{,}089/9{,}00=-0{,}99\,\%`$.

Hitra formula: $`e=-\frac{R_0}{R_0+R_V}=-\frac{10}{1010}=-0{,}99\,\%`$. Minus pomeni, da merilnik kaže premalo.

*Ampermeter.* Vir 10 V poganja tok skozi upor 100 Ω. Ampermeter ima $`R_A=1`$ Ω.

1. Brez merilnika: $`I=10/100=100`$ mA.
2. Z njim se zaporedno doda 1 Ω: $`I_A=10/101=99{,}01`$ mA.
3. $`E=-0{,}99`$ mA, $`e=-\frac{R_A}{R+R_A}=-\frac1{101}=-0{,}99\,\%`$.

**Reši z mano 2: izpitna raven, naloga 49 (Zbirka str. 50)**

*Kolikšna sme biti notranja upornost $`R_0`$ vira ($`U_0=7`$ V), da lahko napetost praznega teka izmeriš brez korekcije? Voltmeter: $`M_U=\pm(0{,}2\,\%\,U+0{,}2\,\%\,U_D)`$, $`U_D=10`$ V, $`R_V=1`$ MΩ.*

»Brez korekcije« na izpitu pomeni $`\lvert E\rvert\le u/10`$.

1. Meja pogreška: $`M=0{,}002\cdot7+0{,}002\cdot10=0{,}014+0{,}020=0{,}034`$ V.
2. Standardna negotovost: $`u=0{,}034/\sqrt3=0{,}01963`$ V $`=19{,}63`$ mV.
3. Dovoljeni pogrešek: $`\lvert E\rvert=u/10=1{,}963`$ mV.
4. Pogrešek iz delilnika, kot zgoraj: $`\lvert E\rvert=U_0\frac{R_0}{R_0+R_V}`$.
5. Izrazi $`R_0`$. Pomnoži z imenovalcem: $`\lvert E\rvert R_0+\lvert E\rvert R_V=U_0R_0`$. Člena z $`R_0`$ daj na eno stran: $`\lvert E\rvert R_V=R_0(U_0-\lvert E\rvert)`$. Deli:

```math
R_0=\frac{\lvert E\rvert R_V}{U_0-\lvert E\rvert}=\frac{0{,}001963\cdot10^6}{7-0{,}001963}=280{,}5\ \Omega
```

**Odgovor:** $`R_0\le280{,}5`$ Ω. Ali je smiselno? $`R_0`$ mora biti veliko manjša od $`R_V`$, in res je.

Ista naloga za ampermeter je naloga 45. Koraki so enaki, odgovor pa je »$`R_0`$ najmanj«, ker mora imeti tokovni vir *veliko* notranjo upornost.

**Reši z mano 3: upornost iz U in I, naloga 130 (Zbirka str. 131)**

Iščeš $`R_x=U/I`$. Merilnika lahko priključiš na dva načina in vsak pokvari enega od odčitkov.

```text
 A: voltmeter tik ob Rx              B: ampermeter tik ob Rx

  o--(A)--+------+                    o--+--(A)--+
          |      |                       |       |
         (V)    [Rx]                    (V)     [Rx]
          |      |                       |       |
  o-------+------+                    o--+-------+

 U je prav, I je prevelik            I je prav, U je prevelika
 (napaja tudi voltmeter)             (vsebuje tudi padec na A)
 dobiš Rx vzporedno z RV: premalo    dobiš Rx + RA: preveč
 e = -Rx/(Rx+RV)  za MAJHEN Rx       e = +RA/Rx   za VELIK Rx
```

Od kod pride B: izračunaš $`R'=R_x+R_A`$, zato je $`e=(R_x+R_A-R_x)/R_x=R_A/R_x`$.

*Podatki: voltmeter $`U=7{,}60`$ V, $`U_D=20`$ V, $`M_U=\pm(0{,}10\,\%\,U+0{,}10\,\%\,U_D+10`$ mV), $`R_V=10`$ MΩ. Ampermeter $`I=167{,}3`$ mA, $`I_D=200`$ mA, $`M_I=\pm(0{,}10\,\%\,I+0{,}10\,\%\,I_D+1`$ dig), $`U_{A0}=200`$ mV.*

1. Prva ocena: $`R_x=7{,}60/0{,}1673=45{,}43`$ Ω.
2. $`R_A=U_{A0}/I_D=200/200=1`$ Ω.
3. Pogreška: $`e_A\approx-45{,}43/10^7=-4{,}54\cdot10^{-6}`$ in $`e_B=+1/45{,}43=+2{,}2\cdot10^{-2}`$. Vezava A je veliko boljša.
4. $`M_U=0{,}0076+0{,}020+0{,}010=0{,}0376`$ V, torej $`w(U)=\frac{0{,}0376}{\sqrt3\cdot7{,}60}=2{,}856\cdot10^{-3}`$.
5. 1 digit je 0,1 mA. $`M_I=0{,}1673+0{,}2+0{,}1=0{,}4673`$ mA, torej $`w(I)=\frac{0{,}4673}{\sqrt3\cdot167{,}3}=1{,}613\cdot10^{-3}`$.
6. Samo ÷, zato $`w(R_x)=\sqrt{2{,}856^2+1{,}613^2}\cdot10^{-3}=3{,}28\cdot10^{-3}`$.
7. Ali je $`e_A`$ zanemarljiv? $`w/10=3{,}28\cdot10^{-4}`$ je veliko več kot $`4{,}54\cdot10^{-6}`$. Da, korekcija ni potrebna.
8. $`u(R_x)=3{,}28\cdot10^{-3}\cdot45{,}43=0{,}149`$ Ω. S $`k=2`$: $`U=0{,}298`$ Ω.

**Rezultat:** $`R_x=45{,}43`$ Ω, $`u=0{,}15`$ Ω, $`n=1`$. Razširjena negotovost: $`U=0{,}30`$ Ω, $`k=2`$.

**Reši z mano 4: vatmeter, naloga 50 (Zbirka str. 51)**

**Vatmeter** (wattmeter) je ampermeter in voltmeter v eni škatli. Pokazati mora $`P_W=U_WI_W`$. Njegov tokovni del ima upornost $`R_{W,t}`$ (t = **tok**), napetostni del pa $`R_{W,n}`$ (n = **napetost**). Zato se vrneta obe vezavi A in B od zgoraj.

```text
  o--[R0]--[RW,t]--+------+        tu je U prav, I_W pa prevelik:
                   |      |        napaja tudi RW,n
 U0             [RW,n]   [Rb]
                   |      |
  o----------------+------+
```

*Podatki: $`U_0=10{,}0`$ V, $`R_0=R_b=390`$ Ω, $`P_W=63{,}2`$ mW, $`U_W=4{,}96`$ V, $`I_W=12{,}72`$ mA. Na dosegu 30 V je $`R_{W,n}=10`$ MΩ.*

1. Moč **pred** vključitvijo vatmetra: $`I=10/780=12{,}82`$ mA, $`U=5{,}0`$ V, $`P_{b,0}=64{,}1`$ mW.
2. Moč na bremenu **zdaj**: $`P_b=U_W\left(I_W-\frac{U_W}{R_{W,n}}\right)=4{,}96\cdot(12{,}72\text{ mA}-0{,}0005\text{ mA})=63{,}09`$ mW.
3. Pogrešek zaradi *vključitve*, primerjava s prej: $`e=63{,}2/64{,}1-1=-1{,}4\,\%`$.
4. Pogrešek zaradi *vezave*, primerjava z zdaj: $`e=63{,}2/63{,}09-1=+0{,}17\,\%`$.

**Odgovor:** vatmeter kaže premalo zaradi *vključitve* v vezje.

*Kaj se skriva v teh 0,17 %?* Večinoma ne vezava. Sama vezava doda le moč, ki jo porabi $`R_{W,n}`$: $`U_W^2/R_{W,n}=4{,}96^2/10^7=2{,}5`$ µW, to je samo +0,004 %. Ostalo nastane, ker prikaz kaže 63,2 mW, račun pa da $`U_WI_W=63{,}09`$ mW. Ta razlika je lastni pogrešek merilnika in zaokroževanje treh odčitkov. Zbirka tega ne loči, tudi v nalogah 43 in 54 ne. Računaj tako kot Zbirka. Odgovor ostane enak.

**Zdaj pa ti.**

1. $`U_0=12{,}0`$ V, $`R_0=2`$ kΩ, $`R_V=1`$ MΩ. Voltmeter ima $`u=0{,}03`$ V. Poišči E. Ali je zanemarljiv?
2. Ampermeter ima $`I_D=30`$ mA in $`U_{A0}=150`$ mV. Zaporedno je vezan z uporom 995 Ω in virom 6,00 V. Poišči $`R_A`$, odčitek in e.
3. $`R_x\approx47`$ kΩ, $`R_A=5`$ Ω, $`R_V=10`$ MΩ. Katera vezava UI je boljša?

<details>
<summary>Rešitve</summary>

1. $`U_V=12\cdot1000/1002=11{,}976`$ V, E = −0,024 V. Dovoljeno: u/10 = 0,003 V. Ni zanemarljiv, zato moraš rezultat popraviti.
2. $`R_A=150/30=5`$ Ω. Odčitek je 6/(995 + 5) = 6,000 mA. Brez merilnika je 6/995 = 6,030 mA. e = −5/1000 = −0,5 %.
3. Voltmeter ob uporu: e = −47/10047 = −0,47 %. Ampermeter ob uporu: e = +5/47000 = +0,011 %. Druga je boljša, kot pričakuješ pri velikem R.

</details>

**Se je zataknilo?**

- *Začneš s formulo.* Raje začni z dvema skicama: brez merilnika in z merilnikom. Potem je to samo še Ohmov zakon.
- *Izgubiš predznak.* Priključen voltmeter ali ampermeter vedno zmanjša to, kar meri, zato je E negativen. Korekcija je potem plus.
- *Primerjaš napačen par.* Primerjaj E z $`u/10`$ (oba v voltih) ali e z $`w/10`$ (oba brez enote). Nikoli ju ne mešaj.
- *Uporabiš napačen doseg.* $`R_A`$ in $`R_V`$ se lahko z dosegom spremenita. V nalogi 50 napetost 4,96 V ne gre na doseg 3 V, zato vzameš doseg 30 V.

**Stopnjo znaš, ko:** na prazen papir narišeš obe vezavi UI, pri vsaki poveš, kateri odčitek je napačen, in brez pomoči izpelješ $`e=+R_A/R_x`$.

**Naprej:** preberi L06 str. 10–17 in str. 24–27, nato L10 str. 8–10 (**soupor**, angleško shunt, je majhen upor vzporedno z ampermetrom, ki prevzame večino toka). Dve tiskarski napaki v L06 sta v [seznamu napak](STUDY.md#mistakes-in-the-materials). V Zbirki najprej na papir reši 49, 45 in 130 (str. 50, str. 46, str. 131), nato 42, 46, 133 in 47 (str. 43, str. 47, str. 134, str. 48). Naloge 51, 50 in 43 pusti za konec. Test: 53, 56, 55, 48 (str. 54, str. 57, str. 56, str. 49), nato ostanek tabele, samo nalogo 57 prihrani za poskusni izpit 1. V nalogi 44 ima vir tuljavo, zato rabiš kompleksna števila. Reši jo nazadnje.

---

## Stopnja 5: umerjanje in preskušanje

[Recept, tabela nalog in pasti](STUDY.md#stage-5-calibration-and-testing)

**V enem stavku.** Instrument primerjaš z boljšim, da izveš, za koliko kaže narobe (umerjanje), ali pa zato, da odločiš, ali je dovolj dober za uporabo ali prodajo (preskušanje).

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **umerjanje, kalibracija** | calibration | določanje pogreška instrumenta in njegove negotovosti |
| **uravnavanje, justiranje** | adjustment | z vijakom ali nastavitvijo dosežeš, da instrument kaže prav. To ni umerjanje. |
| **preskušanje** | testing | primerjava s predpisano mejo: ustreza ali ne ustreza |
| **referenčni instrument, etalon** | reference instrument, standard | boljši instrument, ki mu zaupaš |
| **pogrešek, napaka** | error | odčitek − referenca, $`E`$ |
| **korekcija** | correction | $`K=-E`$, prišteješ jo odčitku |
| **kalibracijski certifikat** | certificate | dokument z rezultati: pogreški in negotovost |
| **sledljivost** | traceability | neprekinjena veriga primerjav do nacionalnega etalona |
| **razred točnosti** | accuracy class | meja pogreška v %, na primer razred 2 pomeni ±2 % |
| **konstanta števca** | meter constant | število impulzov na kWh pri števcu električne energije, $`K`$ |

Pozor: črka K ima dva pomena. V certifikatu je to korekcija. Pri števcu električne energije je to število impulzov na kWh. Črka W je energija, $`W_{95}`$ pa je **relativna razširjena negotovost** reference, $`2w`$, v %.

**Ideja.** Tvoja ura prehiteva za 3 minute. To izveš, ko pogledaš na telefon. To je bilo umerjanje: telefon je referenca, pogrešek je $`E=+3`$ min. Ure se ne dotakneš. Od zdaj naprej jo odčitaš in odšteješ 3 minute. To je korekcija $`K=-3`$ min. Če uro naravnaš na pravi čas, je to uravnavanje. Če šolsko pravilo pravi »ura sme biti napačna največ za 5 minut« in svojo preveriš, je to preskušanje. Ura ustreza.

```text
 UMERJANJE                            PRESKUŠANJE
 ista veličina na obeh                ista energija skozi oba
        |                                    |
   +----+----+                          +----+----+
 merilnik  referenca                  števec    referenca
   U_i        U_ref                     W_s         W
   +----+----+                          +----+----+
        |                                    |
 E = U_i - U_ref,  K = -E             e = (W_s - W)/W
 rezultat: števila + negotovost       rezultat: ustreza, če |e| < meja
```

Po korekciji je instrument tako dober, kot je bila dobra primerjava. Zato negotovost v teh nalogah izračunaš iz podatkov **referenčnega** instrumenta.

**Reši z mano 1: termometer v ledeni vodi**

Ledena voda ima 0,0 °C. Tvoj termometer v njej pokaže 0,3 °C. Pozneje v sobi pokaže 20,3 °C. Vzemi, da je pogrešek tam enak. Kolikšna je temperatura?

1. Pogrešek: $`E=0{,}3-0{,}0=+0{,}3`$ °C. Kaže preveč.
2. Korekcija: $`K=-E=-0{,}3`$ °C.
3. Popravljena vrednost: $`20{,}3+(-0{,}3)=20{,}0`$ °C.

Preveri z razmislekom: kaže preveč, zato mora biti popravljena vrednost manjša. In je.

**Reši z mano 2: izpitna raven, naloga 40 (Zbirka str. 41)**

*Voltmeter ima spodnji certifikat. Z njim je izmerjena napetost 1,5032 V. Referenca je imela 5½-mestni prikaz in $`M_{ref}=0{,}1\,\%\,U_i+0{,}1\,\%\,U_D+3`$ dig. Dopolni pogreške in podaj popolni merilni rezultat. Druge negotovosti zanemari.*

| $`U_i`$ / V | $`U_{ref}`$ / V | E / V |
|---|---|---|
| 0,5000 | 0,52213 | ? |
| 1,0000 | 1,01567 | ? |
| 1,5000 | 1,50462 | ? |
| 2,0000 | 1,99478 | ? |

1. Pogrešek = tvoj merilnik − referenca, za vsako vrstico: −0,02213, −0,01567, −0,00462, +0,00522 V. Prva vrstica: 0,5000 − 0,52213 = −0,02213.
2. 1,5032 V je skoraj pri vrstici 1,5000 V, zato uporabi to vrstico. $`K=-E=+0{,}00462`$ V.
3. Popravljena vrednost: $`U=1{,}5032+0{,}00462=1{,}50782`$ V.
4. Doseg reference: 5½-mestni prikaz gre do 199999. Pri 1,5 V je to 1,99999, torej $`U_D=2`$ V in 1 digit = 0,00001 V.
5. Meja pogreška: $`M=0{,}001\cdot1{,}5032+0{,}001\cdot2+3\cdot0{,}00001=0{,}0015032+0{,}002+0{,}00003=0{,}0035332`$ V.
6. $`u=M/\sqrt3=0{,}00204`$ V = 2,04 mV, zaokroženo navzgor 2,1 mV.

**Rezultat:** $`U=1{,}5078`$ V, $`u(U)=2{,}1`$ mV, $`n=1`$.

*Če je odčitek med dvema vrsticama*, na enak način poišči vrednost med obema pogreškoma. V nalogi 35 je odčitek 1,750 A točno na sredini med 1,500 A ($`E=-0{,}0090`$ A) in 2,000 A ($`E=+0{,}0050`$ A), zato je $`E=(-0{,}0090+0{,}0050)/2=-0{,}0020`$ A. To je linearna interpolacija. Splošno:

```math
E=E_1+\frac{x-x_1}{x_2-x_1}\,(E_2-E_1)
```

Tu je $`x`$ tvoj odčitek, $`x_1,x_2`$ sta sosednji vrstici, $`E_1,E_2`$ pa njuna pogreška. Ulomek pove, kolikšen del poti od vrstice 1 do vrstice 2 je že za tabo.

**Reši z mano 3: števec električne energije, naloga 37 (Zbirka str. 38)**

*Domači števec električne energije utripa. Ta utripne $`K=600`$-krat na kWh. Referenčni vatmeter 4 minute kaže 1500 W. Števec je oddal 59 impulzov. Razred točnosti je 2. Ali prestane preskus? Ali je referenca dovolj dobra, če je njena razširjena negotovost $`W_{95}=0{,}5\,\%`$?*

Energija = moč × čas. Ena kWh je 1000 W v 3600 s, torej 1 kWh = 3,6·10⁶ Ws.

1. Energija, ki jo je naštel števec: $`W_s=N/K=59/600=0{,}09833`$ kWh $`=0{,}09833\cdot3{,}6\cdot10^6=354\,000`$ Ws.
2. Prava energija: $`W=Pt=1500\cdot240=360\,000`$ Ws. 4 min je 240 s.
3. Pogrešek: $`e=\frac{354\,000-360\,000}{360\,000}=-0{,}0167=-1{,}67\,\%`$. Zbirka ga odreže na −1,66 %.
4. Razred 2 pomeni, da je meja $`m=2\,\%`$. 1,67 % < 2 %, zato števec **prestane preskus**.
5. Referenca mora biti trikrat boljša: $`W_{95}\le m/3=2/3=0{,}67\,\%`$. Ima 0,5 %, zato je **dovolj dobra**.

Če so podani samo podatki proizvajalca za referenco, najprej izračunaj $`W_{95}`$ s $`k=2`$: $`W_{95}=2\cdot\frac{M}{\sqrt3\,W_N}`$, kjer je $`W_N`$ energija, ki jo referenca pokaže. To je naloga 39.

**Zdaj pa ti.**

1. V certifikatu je $`E=-0{,}006`$ V pri 2,000 V in $`E=+0{,}010`$ V pri 3,000 V. Odčitaš 2,250 V. Kolikšna je popravljena vrednost?
2. $`P=1000`$ W 6 minut, $`K=800`$ imp/kWh, 82 impulzov, razred 2. Poišči e. Ali števec prestane preskus?
3. Referenca kaže $`W_N=50{,}00`$ Wh na dosegu 100 Wh. $`M=0{,}1\,\%\,W_N+0{,}05\,\%\,W_D+2`$ dig, kjer je $`W_D`$ doseg. Ali smeš z njo preskušati števec razreda 1?

<details>
<summary>Rešitve</summary>

1. Ulomek je (2,250 − 2,000)/1,000 = 0,25. E = −0,006 + 0,25 · 0,016 = −0,002 V. K = +0,002 V, torej U = 2,252 V.
2. $`W_s=82/800=0{,}1025`$ kWh = 369 000 Ws. W = 1000 · 360 = 360 000 Ws. e = +2,5 %. To je več kot 2 %, zato preskusa ne prestane.
3. 1 dig = 0,01 Wh. M = 0,05 + 0,05 + 0,02 = 0,12 Wh. $`W_{95}=2\cdot0{,}12/(\sqrt3\cdot50)=0{,}277\,\%`$. Meja je 1/3 = 0,333 %. Da.

</details>

**Se je zataknilo?**

- *Predznak.* Povej z besedami: »Moj merilnik kaže premalo, zato prištejem.« V nalogi 40 je E negativen in rezultat se poveča.
- *u vzameš od svojega merilnika.* Te naloge podajo mejo pogreška **reference**. Uporabi to.
- *Enote.* Minute pretvori v sekunde, kWh v Ws. Če dobiš e = −99 %, je neka enota napačna.
- *Umerjanje ali preskušanje?* Umerjanje da število. Preskušanje da odgovor da ali ne. Izpit zahteva, da ju opišeš z besedami (naloge 38, 39 in 40).

**Stopnjo znaš, ko:** v slovenščini napišeš dva stavka o umerjanju in dva o preskušanju ter nalogo 37 rešiš v 5 minutah brez zapiskov.

**Naprej:** preberi L03 str. 34–47, L02 str. 40 in L05 str. 121–124 (to je spet naloga 37, na prosojnicah). V [Zbirki](<../originals/Meritve/3 Naloge in izpiti/Zbirka rešenih izpitnih nalog v3 (december 2026).pdf>) še enkrat na papir reši 40 in 37 (str. 41, str. 38), nato 34, 39 in 30 (str. 35, str. 40, str. 31). Preveri se z nalogami 35, 36, 38 in 31 (str. 36, str. 37, str. 39, str. 32). Nalogi 41 in 33 prihrani za poskusna izpita.

---

## Stopnja 6: šum, povprečenje, ENOD

[Recept, tabela nalog in pasti](STUDY.md#stage-6-noise-averaging-enod)

**V enem stavku.** Zadnja mesta na prikazu pogosto skačejo, zato se tu naučiš povedati, koliko mest je res uporabnih in kako jih s povprečenjem dobiš več.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **šum** | noise | majhno naključno skakanje odčitka |
| **standardni odklon**, s | standard deviation | kako veliko je to skakanje, v enoti odčitka |
| **merilni doseg**, $`U_D`$ | range | največja vrednost, ki jo merilnik pokaže pri tej nastavitvi |
| **efektivno število amplitudnih stopenj**, m | effective number of steps | koliko različnih ravni res lahko ločiš |
| **efektivno število mest prikaza**, ENOD | effective number of digits | isto, prešteto v mestih |
| **ničelni odklon** | zero offset | kar merilnik pokaže, ko je na vhodu nič |
| **korekcija**, $`K`$ ali $`U_{kor}`$ | correction | kar prišteješ odčitku, da popraviš znan pogrešek |
| **združeni standardni odklon**, v Zbirki **standardni odklon populacije**, $`s_p`$ | pooled standard deviation | en skupen s iz več serij |

**Ideja.** Predstavljaj si ravnilo, ki ga gledaš skozi tresočo se kamero. Oznake ima lahko na vsak milimeter, a če se slika trese za centimeter, so milimetrske oznake neuporabne. Tresenje je šum.

Vzemi torej cel doseg $`U_D`$ in se vprašaj, koliko »tresljajev« gre vanj:

```math
m=\frac{U_D}{s}\qquad\qquad \text{ENOD}=\log_{10}m
```

- $`U_D`$ je doseg v voltih, s je šum v voltih. Volti se krajšajo, zato je m navadno število.
- $`\log_{10}`$ spremeni število v »koliko mest«. $`\log_{10}1000=3`$, ker 1000 stopenj (od 0 do 999) rabi 3 mesta. Nič drugega se v ENOD ne skriva.
- Nazaj greš tako: $`m=10^{\text{ENOD}}`$, zato je $`s=U_D/10^{\text{ENOD}}`$.

Iz [lekcije 2](#stage-2-repeated-readings-type-a--b) veš, da povprečje n odčitkov skače $`\sqrt n`$-krat manj kot en odčitek. Zato se m poveča $`\sqrt n`$-krat:

| n povprečenih odčitkov | šum je manjši za faktor | ENOD zraste za $`\log_{10}\sqrt n`$ |
|---|---|---|
| 10 | 3,16 | 0,5 |
| 100 | 10 | 1 |
| 1000 | 31,6 | 1,5 |
| 10000 | 100 | 2 |

Poglej ceno: vsako dodatno mesto stane 100-krat več odčitkov. Povprečenje poleg tega odstrani samo šum. Če merilnik kaže 1 mV preveč, kaže tudi povprečje milijona odčitkov še vedno 1 mV preveč.

**Reši z mano 1: merilnik s kratko sklenjenim vhodom.** Vhodni sponki povežeš z žico, zato je prava napetost 0. Doseg je 2 V. Merilnik kaže 2,1; 2,3; 2,0; 2,2; 2,4 mV. Poišči korekcijo in ENOD.

1. Srednja vrednost: $`(2{,}1+2{,}3+2{,}0+2{,}2+2{,}4)/5=11{,}0/5=2{,}2`$ mV. Morala bi biti 0, zato je to ničelni odklon.
2. Korekcija = ista velikost, nasproten predznak: $`K=-2{,}2`$ mV. Prišteješ jo vsakemu poznejšemu odčitku.
3. Razlike od srednje vrednosti: −0,1; +0,1; −0,2; 0; +0,2 mV.
4. Kvadrati: 0,01 + 0,01 + 0,04 + 0 + 0,04 = 0,10 mV².
5. Deli z n − 1 = 4 in koreni: $`s=\sqrt{0{,}10/4}=\sqrt{0{,}025}=0{,}158`$ mV. To je šum.
6. Najprej iste enote: 2 V = 2000 mV. Potem je $`m=2000/0{,}1581=12\,650`$ stopenj.
7. $`\text{ENOD}=\log_{10}12\,650=4{,}10`$ mesta.
8. Kaj pa povprečje 25 odčitkov? $`\sqrt{25}=5`$, zato je $`m=5\cdot12\,650\approx63\,200`$ in $`\text{ENOD}=4{,}80`$. Preizkus: $`4{,}10+\log_{10}5=4{,}10+0{,}70=4{,}80`$.

**Reši z mano 2: izpitna raven, naloga 111 (Zbirka str. 112).** Voltmeter na dosegu $`U_D=1`$ V osemkrat odčita napetost: 0,780500; 0,780451; 0,780485; 0,780488; 0,780479; 0,780450; 0,780499; 0,780512 V. Merilnik ima ENOD = 5,7. Korekcija ničelnega odklona je $`U_{kor}=-0{,}418`$ mV. Kolikšna je standardna negotovost tipa A?

1. Vsi odčitki se začnejo z 0,780. Računaj samo z zadnjimi tremi mesti, v µV: 500, 451, 485, 488, 479, 450, 499, 512. Tako imaš veliko manj tipkanja.
2. Srednja vrednost: $`3864/8=483`$. Torej je $`\bar U=0{,}780483`$ V.
3. Razlike: 17, −32, 2, 5, −4, −33, 16, 29 µV. Njihova vsota je 0, kar je dober preizkus.
4. Kvadrati: 289 + 1024 + 4 + 25 + 16 + 1089 + 256 + 841 = 3544 µV².
5. $`s_0=\sqrt{3544/7}=\sqrt{506{,}3}=22{,}5`$ µV. To je raztros teh odčitkov.
6. Popravi vrednost: $`0{,}780483-0{,}000418=0{,}780065`$ V.
7. Korekcija ničelnega odklona je izmerjena z istim šumnim merilnikom, zato ima tudi ona šum. Dobiš ga iz ENOD: $`s_{kor}=U_D/10^{5{,}7}=1\ \text{V}/501\,187=2{,}00`$ µV.
8. Dva neodvisna naključna prispevka sešteješ s kvadrati: $`s_{sk}=\sqrt{22{,}5^2+2{,}00^2}=22{,}59`$ µV. Drugi prispevek skoraj izgine, ker je manjši od 1/5 prvega.
9. Uporabimo povprečje 8 odčitkov: $`u_A=s_{sk}/\sqrt8=22{,}59/2{,}828=7{,}99`$ µV.

Rezultat: popravljena napetost 0,780065 V, $`u_A=8{,}0`$ µV, n = 8.

**Še ena formula: več serij.** Če imaš r serij, izmerjenih z isto opremo, mora dolga serija šteti več kot kratka. Vsak $`s_i^2`$ pomnoži z utežjo $`n_i-1`$:

```math
s_p=\sqrt{\frac{(n_1-1)s_1^2+(n_2-1)s_2^2+\dots}{(n_1-1)+(n_2-1)+\dots}}
```

Povprečiš **kvadrate** in na koncu koreniš. Nalogi 109 in 113 nato sprašujeta, koliko odčitkov n rabiš. Pogoj zapiši kot enačbo in $`s_p`$ se krajša. Primer: »razširjena negotovost (k = 2) naj bo polovica $`s_p`$« pomeni $`2s_p/\sqrt n=s_p/2`$, zato je $`\sqrt n=4`$ in n = 16.

**Zdaj pa ti.**

1. Doseg 10 V, šum s = 0,5 mV. Poišči m in ENOD.
2. Merilnik ima ENOD 4,3. Koliko odčitkov moraš povprečiti, da dobiš 5,5?
3. Serija 1: $`s_1=0{,}30`$ mV, $`n_1=10`$. Serija 2: $`s_2=0{,}40`$ mV, $`n_2=20`$. Poišči $`s_p`$.

<details>
<summary>Rešitve</summary>

1. $`m=10/0{,}0005=20\,000`$, ENOD = 4,30.
2. Pridobiti moraš 1,2 mesta. $`\log_{10}\sqrt n=1{,}2`$, zato je $`\sqrt n=10^{1{,}2}`$ in $`n=10^{2{,}4}=251{,}2`$. Zaokroži navzgor: 252 odčitkov.
3. $`s_p=\sqrt{(9\cdot0{,}30^2+19\cdot0{,}40^2)/(9+19)}=\sqrt{3{,}85/28}=0{,}371`$ mV. Bližje je 0,40, ker je serija 2 daljša.

</details>

**Se je zataknilo?**

- Namesto dosega je uporabljena izmerjena vrednost. V nalogi 104 je napetost 0,46 V, m pa računaš z $`U_D=1`$ V. (Nalogi 108 in 112 naredita obratno. Glej [Napake v gradivu](STUDY.md#mistakes-in-the-materials).)
- Uporabljena je tipka `ln`. ENOD rabi `log`, z osnovo 10.
- Pomešani so V in µV. Pred deljenjem oboje pretvori v isto enoto.
- Kalkulator ima dva standardna odklona. Vzemi tistega z n − 1 (pogosto piše $`s_x`$ ali $`\sigma_{n-1}`$).

**Stopnjo znaš, ko:** nekomu razložiš, zakaj 1000 odčitkov da 1,5 mesta več in zakaj pri ničelnem odklonu ne pomaga nič.

**Naprej:** preberi [predavanje 08](<../originals/Meritve/1 Predavanja/08 - Lastnosti merilnih naprav.pdf>) str. 9–13 (slike kažejo signal z 8, 32 in 1024 stopnjami) in predavanje 03 str. 14–16. Nato nalogi 102 in 104 s pokrito rešitvijo, potem brez pomoči 107. Za tem 111, 108, 109, 113.

---

## Stopnja 7: merilne metode

[Recept, tabela nalog in pasti](STUDY.md#stage-7-measurement-methods)

**V enem stavku.** Namesto da kupiš boljši merilnik, vezje povežeš tako spretno, da se pogrešek merilnika izniči, da skoraj ni pomemben ali da merilnik ne jemlje toka.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **odklonska metoda** | deflection method | rezultat prebereš iz tega, kar merilnik pokaže |
| **ničelna metoda** | null method | vezje nastavljaš, dokler merilnik ne pokaže 0 |
| **primerjalna metoda** | comparison method | neznano primerjaš z znanim, z istim merilnikom |
| **diferenčna metoda** | differential method | izmeriš samo majhno razliko do znane napetosti |
| **kompenzacijska metoda** | compensation method | viru postaviš nasproti enako napetost, zato tok ne teče |
| **referenčni upor, uporovni etalon**, $`R_N`$ | reference resistor | upor, katerega vrednost zelo dobro poznaš |
| **notranja upornost** | internal resistance | upornost, skrita v viru ali merilniku |
| **natančna** | precise | odčitki so blizu skupaj |
| **pravilna** | correct (true) | srednja vrednost je blizu prave vrednosti |
| **točna** | accurate | oboje hkrati |

**Ideja.** Neposredna meritev ima dva sovražnika. Merilnik ima svoj pogrešek M ([lekcija 1](#stage-1-one-instrument-type-b)). Poleg tega jemlje tok iz vira, zato napetost pade ([lekcija 4](#stage-4-connecting-instruments)). Vsaka metoda napade enega sovražnika.

*Metoda 1: primerjalna.* Predstavljaj si kuhinjsko tehtnico, ki vedno kaže 2 % preveč. Na njej stehtaj dve vrečki. Obe števili sta napačni, njuno **razmerje** pa je pravo, ker je isti faktor 1,02 nad ulomkovo črto in pod njo:

```math
\frac{1{,}02\cdot U_x}{1{,}02\cdot U_N}=\frac{U_x}{U_N}
```

Vezje: tokovni vir $`I_0`$ pošilja isti tok skozi neznani $`R_x`$ in znani $`R_N`$. Preklopnik prestavi voltmeter z enega na drugega.

```text
  +-----------+--------o 1
  |           |              voltmeter V
  |         [ Rx ]           položaj 1: na Rx, kaže Ux
 (I0)         |              položaj 2: na RN, kaže UN
  |           +--------o
  |           |
  |         [ RN ]
  |           |
  +-----------+--------o 2
```

Dvakrat Ohmov zakon z istim $`I_0`$: $`U_x=I_0R_x`$ in $`U_N=I_0R_N`$. Prvo enačbo deli z drugo, $`I_0`$ se krajša in dobiš $`R_x=R_N\dfrac{U_x}{U_N}`$.

Krajšanje deluje samo, če sta odčitka skoraj enaka, torej če se razlikujeta za največ približno 1 %. Če sta daleč narazen, ima lahko merilnik pri vsakem drugačen pogrešek. Nikoli pa se ne krajša ločljivost Q, ker se vsak odčitek zaokroži posebej. Odčitaš dvakrat, zato šteje dvakrat:

```math
w(R_x)=\sqrt{w(R_N)^2+2\left(\frac{Q}{2\sqrt3\,U}\right)^2}
```

Tu je w relativna negotovost (u deljeno z vrednostjo), $`w(R_N)=m_{R_N}/\sqrt3`$, kjer je $`m_{R_N}`$ relativna meja pogreška upora, U pa je napetost, ki jo odčitaš.

Obstaja tudi **tokovna** različica. Napetostni vir enkrat priključiš na $`R_N`$ in enkrat na $`R_x`$, ampermeter je zaporedno. Zdaj je enaka napetost: $`I_NR_N=I_xR_x`$, zato je $`R_x=R_NI_N/I_x`$. Pazi, razmerje je obrnjeno, ker skozi večji upor teče **manjši** tok.

*Metoda 2: diferenčna.* Polica je malo višja od palice, ki je dolga točno 2 m. Izmeri samo majhen košček nad palico in prištej 2 m. Slabo ravnilo na kratkem koščku naredi majhen pogrešek.

```text
        +-----( V )-----+        V kaže samo razliko UV
        |               |
      + |               | +
      ( Ux )          ( Ur )     Ux = Ur + UV
        |               |
        +---------------+
```

$`U_r`$ je znana referenčna napetost. Relativna negotovost voltmetra vstopi z utežjo $`U_V/U_x`$, ta pa je zelo majhna.

*Metoda 3: kompenzacijska (Lindeck-Rothe).* Dva človeka z obeh strani enako močno potiskata vrata. Vrata se ne premaknejo. Tu si stojita nasproti dve enaki napetosti in skozi V ne teče tok.

```text
   +--[ Rx,0 ]--( V )--+--( A )--[ Rp ]--+
   |                   |                 |
 + |                 [ RN ]              | +
 ( Ux,0 )              |               ( Up )
   |                   |                 |
   +-------------------+-----------------+
```

Na levi je vir, ki ga meriš, $`U_{x,0}`$ z notranjo upornostjo $`R_{x,0}`$. Na desni pomožni vir $`U_p`$ poganja tok $`I_p`$ skozi $`R_N`$. $`R_p`$ vrtiš, dokler V ne pokaže 0. Takrat je napetost na $`R_N`$ enaka neznani napetosti: $`U_{x,0}=U_V+I_pR_N`$ z $`U_V=0`$. Iz vira ne teče tok, zato se na $`R_{x,0}`$ nič ne izgubi. Vrednosti $`R_{x,0}`$ sploh ni treba poznati.

**Reši z mano 1: primerjalna metoda s preprostimi števili.** $`R_N=100\ \Omega\,(1\pm10^{-4})`$. Voltmeter ima Q = 0,1 mV in kaže $`U_x=1{,}0050`$ V, $`U_N=1{,}0000`$ V.

1. Vrednost: $`R_x=100\cdot1{,}0050/1{,}0000=100{,}50\ \Omega`$.
2. Odčitka se razlikujeta za 0,5 %. To je manj kot 1 %, zato se lastni pogrešek merilnika krajša.
3. Upor: $`w(R_N)=10^{-4}/\sqrt3=5{,}77\cdot10^{-5}`$.
4. En odčitek: $`u_q=0{,}1\ \text{mV}/(2\sqrt3)=0{,}0289`$ mV. Glede na 1 V: $`2{,}89\cdot10^{-5}`$.
5. Združi, odčitek šteje dvakrat: $`w=\sqrt{(5{,}77\cdot10^{-5})^2+2(2{,}89\cdot10^{-5})^2}=7{,}07\cdot10^{-5}`$.
6. Nazaj v ohme: $`u=100{,}50\cdot7{,}07\cdot10^{-5}=0{,}0071\ \Omega`$.

Rezultat: $`R_x=100{,}5000\ \Omega`$, $`u=0{,}0071\ \Omega`$, n = 1.

**Reši z mano 2: izpitna raven, naloga 119 (Zbirka str. 120).** Napetostna primerjalna metoda. $`U_N=9{,}124`$ V, $`U_x=9{,}214`$ V, $`R_N=2\ \text{k}\Omega`$, $`m_{R_N}=10^{-4}`$. Voltmeter: $`M_V=10^{-4}U+3\cdot10^{-4}U_D+3`$ dig, $`U_D=10`$ V, $`R_V=1\ \text{M}\Omega`$. Podano: sistematični pogrešek metode je $`e=(R_N-R_x)/(R_x+R_V)`$.

1. Vrednost: $`R_x=2000\cdot9{,}214/9{,}124=2019{,}728\ \Omega`$.
2. Ali sta dovolj blizu? $`9{,}214/9{,}124=1{,}0099`$, približno 1 %. Da. Zato dolgo formulo za $`M_V`$ kar izpusti. Tam je zato, da preveri, ali to veš. Obdrži samo ločljivost. 1 dig je zadnje decimalno mesto pri 9,124 V, torej 1 mV.
3. Upor: $`10^{-4}/\sqrt3=5{,}774\cdot10^{-5}`$.
4. Odčitek: $`1\ \text{mV}/(2\sqrt3)=0{,}2887`$ mV. Deljeno z 9,214 V: $`3{,}133\cdot10^{-5}`$.
5. $`w=\sqrt{(5{,}774\cdot10^{-5})^2+2(3{,}133\cdot10^{-5})^2}=7{,}278\cdot10^{-5}`$.
6. Voltmeter upora tudi malo obremeni: $`e=(2000-2019{,}728)/(2019{,}728+10^6)=-1{,}97\cdot10^{-5}`$.
7. Ali je to zanemarljivo? Meja je $`w/10=0{,}73\cdot10^{-5}`$. Pogrešek je večji, zato ga popravi: $`R_x=2019{,}728\cdot(1+1{,}97\cdot10^{-5})=2019{,}768\ \Omega`$. Predznak je plus, ker je e negativen: izmerjena vrednost je premajhna.
8. $`u=7{,}278\cdot10^{-5}\cdot2019{,}77=0{,}147\ \Omega`$, zaokroženo navzgor 0,15 Ω.

Rezultat: $`R_x=2019{,}77\ \Omega`$, $`u=0{,}15\ \Omega`$, n = 1. S celotno mejo pogreška merilnika pri obeh odčitkih dobiš $`w\approx6{,}2\cdot10^{-4}`$, kar je približno 8-krat slabše. Toliko ti je prinesla metoda.

**Reši z mano 3: diferenčna metoda, lahko.** $`U_r=12{,}000`$ V z relativno mejo pogreška $`10^{-4}`$. Voltmeter kaže $`U_V=60`$ mV in je slab: $`w(U_V)=1\%`$.

1. $`U_x=12{,}000+0{,}060=12{,}060`$ V.
2. V formuli je samo plus, zato seštevaj **absolutne** u. Referenca: $`u(U_r)=12\cdot10^{-4}/\sqrt3=0{,}693`$ mV. Voltmeter: $`0{,}01\cdot60=0{,}6`$ mV.
3. $`u=\sqrt{0{,}693^2+0{,}6^2}=0{,}92`$ mV. Isti slabi merilnik, uporabljen neposredno na 12,06 V, da 120,6 mV.

**Reši z mano 4: kompenzacijska metoda, izpitna raven, naloga 120 (Zbirka str. 121).** Baterija z $`R_{x,0}=100\ \text{m}\Omega`$. $`I_A=2{,}140`$ mA z $`w_I=0{,}3\%`$. $`R_N=2001{,}0\ \Omega`$ z $`w_R=0{,}05\%`$. Voltmeter kaže 0 V s šumom $`s=152`$ µV (standardni odklon).

1. $`U_{x,0}=0+2{,}140\cdot10^{-3}\cdot2001{,}0=4{,}2821`$ V. Podatka 100 mΩ ne rabiš: ni toka, ni padca napetosti.
2. V formuli sta plus in produkt. S parcialnimi odvodi ([lekcija 3](#stage-3-indirect-measurement)) dobiš tri prispevke, vse v voltih:
   - ničelni voltmeter: odvod po $`U_V`$ je 1, zato je prispevek $`s=0{,}152`$ mV,
   - tok: $`R_N\cdot u(I)=R_N\cdot I\cdot w_I=4{,}2821\cdot0{,}003=12{,}85`$ mV,
   - upor: $`I\cdot u(R_N)=4{,}2821\cdot0{,}0005=2{,}14`$ mV.
3. $`u=\sqrt{0{,}152^2+12{,}85^2+2{,}14^2}=13{,}02`$ mV.

Rezultat: $`U_{x,0}=4{,}282`$ V, $`u=13`$ mV, n = 1. Skoraj vso negotovost prispeva ampermeter. Boljši ničelni voltmeter ne spremeni ničesar.

**Zdaj pa ti.**

1. Napetostna primerjalna metoda: $`R_N=1000\ \Omega\,(1\pm2\cdot10^{-4})`$, $`U_x=5{,}020`$ V, $`U_N=5{,}000`$ V, Q = 1 mV. Poišči $`R_x`$ in u.
2. Kompenzacijska metoda: $`I=3{,}000`$ mA, $`w_I=0{,}1\%`$, $`R_N=500{,}0\ \Omega`$, $`w_R=0{,}02\%`$, šum $`s=0{,}4`$ mV. Poišči U in u. Ali je šum zanemarljiv?
3. Diferenčna metoda: $`U_r=50`$ V z relativno mejo pogreška $`2\cdot10^{-4}`$, $`w(U_V)=5\cdot10^{-3}`$. Kolikšna sme biti $`U_V`$, da je prispevek voltmetra največ 1/5 prispevka reference?

<details>
<summary>Rešitve</summary>

1. $`R_x=1004{,}00\ \Omega`$. $`w=\sqrt{(1{,}155\cdot10^{-4})^2+2(5{,}77\cdot10^{-5})^2}=1{,}414\cdot10^{-4}`$, zato je $`u=0{,}142\ \Omega`$, zaokroženo navzgor 0,15 Ω.
2. $`U=1{,}5000`$ V. Prispevki: 1,5 mV, 0,3 mV, 0,4 mV. $`u=1{,}58`$ mV, zaokroženo 1,6 mV. Meja za šum je $`\frac15\sqrt{1{,}5^2+0{,}3^2}=0{,}31`$ mV, zato 0,4 mV **ni** zanemarljivo.
3. $`U_V\,w(U_V)\le\frac15\,U_r\,\frac{2\cdot10^{-4}}{\sqrt3}`$ da $`U_V\le0{,}23`$ V. To je zgornja meja, zato zaokroži navzdol.

</details>

**Se je zataknilo?**

- V primerjavi dveh skoraj enakih vrednosti je uporabljena celotna meja pogreška merilnika. Najprej preveri razliko. Pod 1 %: samo ločljivost. Nad tem: celotna meja pogreška, dvakrat (naloga 117 pokaže oba primera).
- Manjka 2 pred prispevkom ločljivosti. Dva odčitka, dva prispevka.
- Razmerje tokov je obrnjeno narobe. Preveri: če je $`I_x`$ manjši, mora biti $`R_x`$ večji.
- Pomešani sta *natančna* in *pravilna*. V nalogi 114 ima neposredna meritev z voltmetrom manjši raztros (natančna), a voltmeter obremeni vir in kaže premalo. Kompenzacijska je *pravilna*.

**Stopnjo znaš, ko:** na prazen papir narišeš vsa tri vezja in pod vsako napišeš, kaj odstrani in kaj ostane.

**Naprej:** preberi [predavanje 06](<../originals/Meritve/1 Predavanja/06 - Merilne metode.pdf>) str. 2–9 in str. 18–19 ter predavanje 10 str. 65–68. Nato s pokrito rešitvijo: 114, 123, 119. Potem 117, 116, 120, 127. Če imaš čas samo za tri, reši 119, 116 in 120. Nato se preveri z nalogami 118, 115, 126.

---

## Stopnja 8: statične lastnosti

[Recept, tabela nalog in pasti](STUDY.md#stage-8-static-properties)

**V enem stavku.** Med vhodom in izhodom senzorja mora biti premica, tu pa izračunaš, kako strma je in koliko se resnični senzor od nje odmakne.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **karakteristika** | characteristic | krivulja, ki kaže izhod v odvisnosti od vhoda |
| **nazivna karakteristika** | ideal (nominal) line | premica, za katero se delamo, da ji senzor sledi |
| **občutljivost**, S | sensitivity | za koliko se spremeni izhod na enoto vhoda |
| **pogrešek linearnosti**, $`E_l`$ | linearity error | resnična vrednost minus vrednost na premici |
| **nelinearnost**, n | nonlinearity | največji pogrešek linearnosti, deljen s celotnim izhodnim območjem |
| **senzor** | sensor | nekaj (temperaturo) pretvori v nekaj električnega (upornost) |
| **primerjalno umerjen** | calibrated by comparison | preverjen z boljšim merilnikom |

**Ideja.** »Statične« pomeni, da počakaš, dokler se vrednost ne neha spreminjati. Čas pride na vrsto šele v stopnji 10.

```text
 izhod R
   |                          * konec
   |                     /  *
   |                 /    *
   |             /     *   <- El = največja razdalja
   |         /      *         med krivuljo (*) in premico (/)
   |     /     *
   | začetek *
   +--------------------------------- vhod t
```

Premico določata dve točki. Njena strmina je sprememba izhoda, deljena s spremembo vhoda:

```math
S=\frac{R_2-R_1}{t_2-t_1}\qquad R_n(t)=R_1+S\,(t-t_1)
```

$`R_1`$ je izhod pri vhodu $`t_1`$, $`R_2`$ pa pri $`t_2`$. Pri temperaturnem senzorju ima S enoto Ω/°C. $`R_n`$ je vrednost na premici: začni pri $`R_1`$ in za vsako stopinjo prištej S. Potem je

```math
E_l=R_{real}-R_n\qquad n=\frac{\lvert E_l\rvert_{max}}{R_{max}-R_{min}}
```

Delimo s celotnim **izhodnim** območjem, zato je n navadno število, pogosto podano v odstotkih. Pozor: v tej stopnji je n nelinearnost, ne število odčitkov.

**Reši z mano 1: majhna tabela.** Senzor da 100, 108, 118, 130, 140 Ω pri 0, 25, 50, 75, 100 °C. Premica gre skozi prvo in zadnjo točko.

1. $`S=(140-100)/(100-0)=0{,}4`$ Ω/°C.
2. Premica: $`R_n=100+0{,}4\,t`$.

| t / °C | R / Ω | $`R_n`$ / Ω | $`E_l`$ / Ω |
|---|---|---|---|
| 0 | 100 | 100 | 0 |
| 25 | 108 | 110 | −2 |
| 50 | 118 | 120 | −2 |
| 75 | 130 | 130 | 0 |
| 100 | 140 | 140 | 0 |

3. Po velikosti je največji 2 Ω. Izhodno območje je 140 − 100 = 40 Ω.
4. $`n=2/40=0{,}05=5\%`$.

Naloga 68 je točno to, samo z desetimi vrsticami. Tam je $`S=37{,}29`$ Ω/°C, največji pogrešek je −1619 Ω pri 40 °C in $`n=1619/6712=0{,}241`$, to je 24,1 %. Naloga 77 ima en zaplet: premica gre skozi dve notranji točki (1 V in 8 V), zato imata pogrešek tudi konca (0 V in 9 V). Še vedno deliš s celotnim izhodnim območjem.

**Reši z mano 2: izpitna raven, naloga 78 (Zbirka str. 79).** Tabele ni, je samo formula: $`R_t=R_0e^{-\beta t}`$ z $`R_0=25`$ kΩ, $`\beta=0{,}04`$ 1/°C, za t od 25 °C do 50 °C. Premica gre skozi oba konca. Poišči n.

*Zakaj rabimo odvod.* $`E_l`$ se začne pri 0, se od 0 oddalji in se vrne na 0. V najbolj oddaljeni točki je krivulja vodoravna, zato je njena strmina 0. Odvod **je** strmina. Torej: odvod = 0.

1. Konca. $`R(25)=25e^{-1}=9{,}1970`$ kΩ. $`R(50)=25e^{-2}=3{,}3834`$ kΩ.
2. Izhodno območje: $`3{,}3834-9{,}1970=-5{,}8136`$ kΩ. Izhod pada, zato je S negativna: $`S=-5{,}8136/25=-0{,}232544`$ kΩ/°C.
3. Pogrešek: $`E_l(t)=R_0e^{-\beta t}-\left[R(25)+S(t-25)\right]`$.
4. Odvod. Odvod $`e^{-\beta t}`$ je $`-\beta e^{-\beta t}`$. Konstanta R(25) izgine. Iz $`S(t-25)`$ nastane S. Torej:

```math
-\beta R_0e^{-\beta t}-S=0\quad\Rightarrow\quad e^{-\beta t}=\frac{-S}{\beta R_0}=\frac{0{,}232544}{0{,}04\cdot25}=0{,}232544
```

5. Na obeh straneh uporabi ln, da dobiš t iz eksponenta: $`-0{,}04\,t=\ln0{,}232544=-1{,}45867`$, torej $`t=36{,}47`$ °C. To je med 25 in 50. Dobro.
6. Senzor v tej točki: $`25\cdot0{,}232544=5{,}8136`$ kΩ. (Iste števke kot pri območju v koraku 2, a samo zato, ker je tu 0,04 · 25 = 1. To ni pravilo.)
7. Premica v tej točki: $`9{,}1970-0{,}232544\cdot(36{,}467-25)=6{,}5304`$ kΩ.
8. $`E_l=5{,}8136-6{,}5304=-0{,}7168`$ kΩ.
9. $`n=0{,}7168/5{,}8136=0{,}1233=12{,}3\%`$.

V natisnjeni rešitvi za R(50) piše 3,33834 kΩ. Prava vrednost je 3,38338 kΩ in ostanek rešitve računa s pravo.

**Dva manjša tipa.**

*Tudi referenčni merilnik ima pogrešek (naloga 66, Zbirka str. 67).* Prava napetost ni to, kar kaže referenca, ampak $`U_{ref}-E_{ref}`$. Zato je $`E=U_i-(U_{ref}-E_{ref})=U_i-U_{ref}+E_{ref}`$. Vrstica 2 v tabeli: $`1-1{,}03+0{,}01=-0{,}02`$ V. Izkaže se, da je to po velikosti največji pogrešek, in $`n=0{,}02/5=0{,}4\%`$.

*Vzporedni upor (naloga 70, Zbirka str. 71).* Upornost senzorja gre na 100 °C od 1000 Ω do 1600 Ω, zato je $`S_1=6`$ Ω/°C. Vzporedno priključi 1300 Ω. Na obeh koncih izračunaj vzporedno vezavo: $`\frac{1000\cdot1300}{1000+1300}=565{,}22\ \Omega`$ in $`\frac{1600\cdot1300}{1600+1300}=717{,}24\ \Omega`$. Potem je $`S_2=(717{,}24-565{,}22)/100=1{,}52`$ Ω/°C, približno 4-krat manj. Občutljivost se zmanjša, krivulja pa postane bolj ravna.

**Zdaj pa ti.**

1. Senzor tlaka da 0, 11, 22, 31, 40 mV pri 0, 1, 2, 3, 4 bar. Premica gre skozi konca. Poišči S in n.
2. Voltmeter za 10 V kaže $`U_i`$ = 0, 5, 10 V. Referenca kaže 0,02; 5,06; 9,98 V in ima pogreške $`E_{ref}`$ = +0,02; +0,02; −0,02 V. Poišči E v vsaki vrstici in n.
3. Senzor sledi $`y=x^2`$ za x od 0 do 4. Premica gre skozi konca. Poišči n z odvodom.

<details>
<summary>Rešitve</summary>

1. S = 10 mV/bar. Pogreški 0, 1, 2, 1, 0 mV. $`n=2/40=5\%`$.
2. E = 0; −0,04; 0 V. $`n=0{,}04/10=0{,}4\%`$.
3. Premica $`y=4x`$. $`E_l=x^2-4x`$, odvod $`2x-4=0`$, x = 2, $`E_l=-4`$. $`n=4/16=25\%`$.

</details>

**Se je zataknilo?**

- Premica je narisana skozi prvo in zadnjo točko, besedilo pa zahteva drugače. Naloga 77 uporabi 1 V in 8 V, naloga 79 pa 0 °C in 80 °C.
- Deljeno je z vhodnim območjem (stopinjami). Nelinearnost uporablja **izhodno** območje.
- Zanašaš se samo na odvod. Ta najde največji pogrešek v notranjosti. Če premica ne gre skozi kakšen konec, preveri še ta konec. V nalogi 79 zmaga konec: 29,43 Ω proti 21,41 Ω.
- S je prezgodaj zaokrožena. $`E_l`$ je majhna razlika dveh velikih števil, zato do konca obdrži 5 ali 6 mest.

**Stopnjo znaš, ko:** v nalogi 78 s praznega lista prideš do 12,3 % in poveš, zakaj odvod izenačiš z 0.

**Naprej:** preberi [predavanje 08](<../originals/Meritve/1 Predavanja/08 - Lastnosti merilnih naprav.pdf>) str. 29–33 in str. 40. Strani 34–39 pokažejo boljšo premico (metoda najmanjših kvadratov): razumi idejo, formul se zdaj ne uči. Nato s pokrito rešitvijo 68, 66, 78, 70 in brez pomoči 77, 75, 79, 76.

---

## Stopnja 9: mostiči

[Recept, tabela nalog in pasti](STUDY.md#stage-9-bridges)

**V enem stavku.** Mostič so štirje upori, povezani tako, da merilnik kaže 0, kadar so usklajeni, zato se opazi tudi zelo majhna sprememba upornosti, na primer v tehtnici ali senzorju temperature.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **mostič** | bridge | dva napetostna delilnika drug ob drugem, med njima merilnik |
| **napajalna napetost**, $`U_0`$ | supply voltage | vir, ki napaja mostič |
| **diagonalna napetost**, $`U_5`$ | diagonal voltage | napetost med srednjima točkama |
| **uravnovešen, v ravnovesju** | balanced | $`U_5=0`$ |
| **ničelni indikator**, N | null indicator | občutljiv merilnik, ki mora pokazati samo, ali je napetost 0 |
| **četrtinski mostič** | quarter bridge | spreminja se eden od štirih uporov |
| **polovični mostič** | half bridge | spreminjata se dva sosednja upora, v nasprotni smeri |
| **dvočetrtinski mostič** | two-quarter bridge | spreminjata se dva diagonalna upora, v isto smer |
| **polni mostič** | full bridge | spreminjajo se vsi štirje |

**Ideja.** Upor se spremeni s 1000 Ω na 1001 Ω. Na ohmmetru je to majhna sprememba velikega števila. Lažje jo vidiš, če veliko število odšteješ. Mostič naredi prav to: odšteje dve skoraj enaki napetosti.

```text
        +-------------+-------------+
        |             |             |
        |           [ R1 ]        [ R3 ]
      + |             |             |
      ( U0 )        A o----( V )----o B      U5 = UB - UA
        |             |             |
        |           [ R2 ]        [ R4 ]
        |             |             |
        +-------------+-------------+
```

Leva in desna stran sta dva napetostna delilnika ([lekcija 0](#stage-0-maths-and-circuits)). Spodnji upor dobi svoj delež napetosti $`U_0`$:

```math
U_A=U_0\frac{R_2}{R_1+R_2}\qquad U_B=U_0\frac{R_4}{R_3+R_4}
```

Napetosti odštej. Oba ulomka daj na skupni imenovalec:

```math
U_5=U_0\,\frac{R_4(R_1+R_2)-R_2(R_3+R_4)}{(R_1+R_2)(R_3+R_4)}=U_0\,\frac{R_1R_4-R_2R_3}{(R_1+R_2)(R_3+R_4)}
```

Člena $`R_2R_4`$ se odštejeta. Iz te ene formule dobiš vse drugo:

- **Ravnovesje.** $`U_5=0`$, ko je števec enak 0: $`R_1R_4=R_2R_3`$. Zmnoži po diagonalah. $`U_0`$ v enačbi ne nastopa, zato ni treba, da je napajalna napetost natančna.
- **Četrtinski mostič.** Vsi upori so R, samo $`R_1`$ postane $`R+\Delta R`$ ($`\Delta R`$ je sprememba v Ω). Števec je $`(R+\Delta R)R-R^2=R\,\Delta R`$. Imenovalec je $`(2R+\Delta R)\,2R`$. Oba deli z R:

```math
U_5=U_0\frac{\Delta R}{2(2R+\Delta R)}\approx\frac{U_0}{4}\,\frac{\Delta R}{R}
```

Desna stran je poenostavljena formula. Dobra je, kadar je $`\Delta R`$ majhen v primerjavi z 2R, ker ga takrat v imenovalcu lahko izpustiš. Če se spreminjata dva upora, je izhodna napetost dvakrat večja, če se spreminjajo vsi štirje, pa štirikrat.

**Reši z mano 1: ravnovesje in majhna sprememba.**

*a) Ravnovesje.* $`R_2=120\ \Omega`$, $`R_3=470\ \Omega`$, $`R_4=100\ \Omega`$. Koliko je $`R_1`$? Iz $`R_1R_4=R_2R_3`$ sledi $`R_1=120\cdot470/100=564\ \Omega`$.

*b) Majhna sprememba.* $`U_0=5`$ V, trije upori so po 1000 Ω, $`R_1=1010\ \Omega`$.

1. $`U_A=5\cdot1000/2010=2{,}48756`$ V.
2. $`U_B=5\cdot1000/2000=2{,}50000`$ V.
3. $`U_5=2{,}50000-2{,}48756=0{,}01244`$ V = 12,44 mV.
4. Poenostavljena formula: $`\frac54\cdot\frac{10}{1000}=0{,}0125`$ V = 12,5 mV. Razlika je samo 0,5%, računanja pa je precej manj.

**Reši z mano 2: izpitna raven, naloga 137 (Zbirka str. 138).** Četrtinski mostič z upori 1 kΩ. Voltmeter ima ločljivost 1 mV. Upornost se spreminja v korakih po 20 Ω, največ do 100 Ω. Kolikšno napajalno napetost potrebuješ, da opaziš vsak korak?

1. Kaj pomeni »opaziš«? Korak 20 Ω mora prikaz premakniti vsaj za 1 digit, torej za 1 mV.
2. Poenostavljena formula z $`\Delta R=20\ \Omega`$: $`U_5=\dfrac{U_0}{4}\cdot\dfrac{20}{1000}`$.
3. Izrazi $`U_0`$: pomnoži s 4 in deli z 20/1000.

```math
U_0=4\cdot1\ \text{mV}\cdot\frac{1000}{20}=200\ \text{mV}=0{,}2\ \text{V}
```

4. Zdaj še boljši odgovor. Prava krivulja je pri velikem $`\Delta R`$ vse bolj položna, zato je najtežji zadnji korak, z 80 Ω na 100 Ω. Na obeh koncih uporabi točno formulo:
   - pri 100 Ω: $`U_5/U_0=100/(2\cdot2100)=0{,}0238095`$,
   - pri 80 Ω: $`U_5/U_0=80/(2\cdot2080)=0{,}0192308`$,
   - razlika je 0,0045788.
5. $`U_0=1\ \text{mV}/0{,}0045788=218{,}4`$ mV. To število je tudi v zadnji vrstici natisnjene rešitve.

**Dva manjša tipa nalog.**

*Nelinearnost mostiča (naloga 140, Zbirka str. 141).* Mostič napaja **tokovni** vir $`I_0`$, zato je v imenovalcu vsota vseh štirih uporov: $`U_5=I_0\dfrac{R_1R_4-R_2R_3}{R_1+R_2+R_3+R_4}`$. Pri četrtinskem mostiču je točna vrednost $`I_0\dfrac{R\,\Delta R}{4R+\Delta R}`$, idealna premica pa $`I_0\dfrac{\Delta R}{4}`$. Relativni pogrešek je točna vrednost, deljena z vrednostjo na premici, minus 1. $`I_0\,\Delta R`$ se okrajša, nato števec in imenovalec deli z R:

```math
e=\frac{4}{4+\Delta R/R}-1
```

Naloga dovoli 2%. Pri pozitivni spremembi je e negativen, zato vstavi $`e=-0{,}02`$: $`4+\Delta R/R=4/0{,}98=4{,}0816`$, torej gre $`\Delta R/R`$ lahko do približno 0,081. Pri negativni spremembi je meja malo manjša, 0,078. Natisnjena rešitev navede samo 0,081. Drugi trije mostiči so s tokovnim virom povsem linearni.

*Mostič z dvema viroma (naloga 122, Zbirka str. 123).* $`U_1`$ poganja tok skozi znani $`R_n`$, $`U_2`$ skozi neznani $`R_x`$, voltmeter pa je na sredini. V ravnovesju sta toka enaka: $`U_1/R_n=U_2/R_x`$, zato je $`R_x=R_nU_2/U_1=1\cdot2/1=2`$ kΩ. V nalogi 139 je risba obrnjena ($`R_x`$ je ob $`U_1`$), zato je tam $`R_x=R_NU_1/U_2`$. Toka vedno zapiši po risbi. Končne formule se ne uči na pamet.

**Zdaj pa ti.**

1. $`R_2=200\ \Omega`$, $`R_3=150\ \Omega`$, $`R_4=100\ \Omega`$. Pri katerem $`R_1`$ je mostič v ravnovesju?
2. Merilni listič (ob raztegu se mu spremeni upornost) ima R = 350 Ω in se spremeni za 0,7 Ω. Četrtinski mostič, $`U_0=10`$ V. Izračunaj $`U_5`$. Koliko bi dal polni mostič?
3. Četrtinski mostič, $`U_0=5`$ V, $`\Delta R/R=0{,}05`$. Izračunaj $`U_5`$ s poenostavljeno in s točno formulo. Za koliko odstotkov je točna vrednost manjša od poenostavljene?

<details>
<summary>Odgovori</summary>

1. $`R_1=200\cdot150/100=300\ \Omega`$.
2. $`\frac{10}{4}\cdot\frac{0{,}7}{350}=5`$ mV. Polni mostič: štirikrat več, 20 mV.
3. Poenostavljeno: 62,5 mV. Točno: $`5\cdot0{,}05/(2\cdot2{,}05)=60{,}98`$ mV. To je 2,4% manj.

</details>

**Se je zataknilo?**

- Množiš napačna para. $`R_1`$ in $`R_4`$ sta na eni diagonali, $`R_2`$ in $`R_3`$ na drugi. Poglej risbo v nalogi, ker so upori lahko oštevilčeni drugače.
- Namesto spremembe vstaviš celoten R. Izhodna napetost je odvisna od $`\Delta R/R`$.
- Predznak minus. $`U_5`$ zamenja predznak, če zamenjaš priključka merilnika. Za velikost in ločljivost to ni pomembno.
- Napetostni ali tokovni vir? Poglej napajanje, preden izbereš točno formulo.

**Stopnjo znaš, ko:** začneš pri risbi, zapišeš oba delilnika in brez gledanja prideš do $`U_5\approx\frac{U_0}{4}\frac{\Delta R}{R}`$.

**Naprej:** preberi [predavanje 10](<../originals/Meritve/1 Predavanja/10 - Zajem in priprava tokovnih signalov, mostič, kompenzator.pdf>) str. 34, str. 45–56 in str. 63. Predavanje 10 str. 69–70 je spet naloga 137. Nato reši 137, 67 in 122 s pokrito rešitvijo, potem pa 138, 69, 140 in 139 brez pomoči.

---

## Stopnja 10: dinamika, 1. red

[Recept, tabela nalog in pasti](STUDY.md#stage-10-dynamics-1st-order)

**V enem stavku.** Vsak instrument potrebuje čas, da se odzove, in tu izveš, kako dolgo moraš čakati in kako hitro se signal sme spreminjati, preden začne instrument kazati narobe.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **člen 1. reda** | first order element | naprava, ki se odziva kot en upor in en kondenzator |
| **časovna konstanta** τ (tau) | time constant | eno samo število, ki pove, kako počasna je naprava, v sekundah |
| **stopnica** | step | nenaden skok na vhodu |
| **odzivni čas** $`T_a`$ | response time | čas, po katerem izhod ostane dovolj blizu končne vrednosti |
| **dvižni čas** $`T_r`$ | rise time | čas, v katerem izhod pride z 10% na 90% skoka |
| **dinamični pogrešek** | dynamic error | izhod minus vhod, ker izhod zamuja |
| **mejna frekvenca** $`f_m`$ | cutoff frequency | frekvenca, pri kateri amplituda pade na 0,707, imenuje se tudi frekvenca 3 dB |
| **pasovna širina** B | bandwidth | območje frekvenc, ki gredo skozi. Tu od 0 do $`f_m`$, zato $`B=f_m`$ |
| **fazni zamik** φ | phase shift | koliko sinus zamuja, izraženo s kotom |
| **zaporedno, v kaskadi** | in series, in a chain | en člen za drugim |

**Ideja.**

*Kondenzator.* Kondenzator je kot majhno vedro za naboj. Njegova velikost je kapacitivnost C v faradih (F). Ko je prazen, je napetost na njem 0. Da napetost naraste, ga moraš napolniti, to pa traja. Upor R je ozka cev, skozi katero se polni.

```text
  vhod u1 o----[ R ]----+-----o izhod u2
                        |
                      -----
                      ----- C
                        |
          o-------------+-----o
```

*Polnjenje.* Ob času 0 priključi $`U_0=10`$ V. Na začetku je razlika med vhodom in izhodom velika, zato teče velik tok in $`u_2`$ hitro raste. Ko se $`u_2`$ približuje 10 V, je razlika manjša, tok je manjši in napetost raste počasneje. Rezultat je

```math
u_2=U_0\left(1-e^{-t/\tau}\right),\qquad \tau=RC
```

Tu je t čas od skoka, τ = R·C pa je v sekundah (ohm krat farad je sekunda). Del $`e^{-t/\tau}`$ je **razlika, ki še ostane**. Po vsakem τ je samo še 37% prejšnje.

| Čas | 1τ | 2τ | 3τ | 4τ | 5τ |
|---|---|---|---|---|---|
| Doseženo | 63% | 86% | 95% | 98% | 99,3% |
| Še manjka | 37% | 14% | 5% | 2% | 0,7% |

*Sinus na vhodu.* Počasnemu sinusu vedro lahko sledi. Hiter sinus se obrne, še preden je vedro polno, zato je izhod **manjši** in **kasnejši**. Da to izračunaš, potrebuješ eno orodje.

*Orodje j.* V elektrotehniki dve števili, ki stojita pravokotno druga na drugo, zapišemo kot eno: $`a+jb`$ pomeni »pojdi a v desno, nato b navzgor«. Črka j pove samo »ta del je zasukan za 90°«.

```text
             /|
  velikost  / |
           /  | b         velikost = sqrt(a^2 + b^2)     (Pitagora)
          /   |           kot      = arctan(b/a)
         /____|
           a
```

Za sinus s frekvenco f (v Hz) uporabljamo $`\omega=2\pi f`$ (omega, v rad/s). Kondenzator se takrat obnaša kot »upornost« $`\frac{1}{j\omega C}`$. Pri visoki frekvenci je ta majhna. Vezje je zdaj napetostni delilnik iz stopnje 0:

```math
\frac{U_2}{U_1}=\frac{\frac{1}{j\omega C}}{R+\frac{1}{j\omega C}}=\frac{1}{1+j\omega RC}=\frac{1}{1+j\omega\tau}
```

V drugem koraku smo števec in imenovalec pomnožili z $`j\omega C`$. Imenovalec je »1 v desno, ωτ navzgor«. Njegova velikost je $`\sqrt{1+(\omega\tau)^2}`$, kot pa $`\arctan(\omega\tau)`$. Z njim delimo, zato gre velikost v imenovalec, kot pa dobi minus:

```math
\text{velikost}=\frac{1}{\sqrt{1+(\omega\tau)^2}},\qquad \varphi=-\arctan(\omega\tau)
```

Posebna točka je $`\omega\tau=1`$. Tam je velikost $`1/\sqrt2=0{,}707`$, kot pa −45°. Ta frekvenca je mejna frekvenca: $`2\pi f_m\tau=1`$, zato $`f_m=\frac{1}{2\pi\tau}`$. Potem je ωτ isto kot $`f/f_m`$, s tem pa je lažje računati.

τ in $`f_m`$ torej povesta isto. Če poznaš enega, poznaš vse.

**Reši z mano 1: eno vezje RC, vsa števila.** R = 10 kΩ, C = 100 nF.

1. Časovna konstanta: $`\tau=RC=10\cdot10^3\cdot100\cdot10^{-9}=10^{-3}`$ s = 1 ms.
2. Mejna frekvenca: $`f_m=\frac{1}{2\pi\cdot0{,}001}=159`$ Hz.
3. Čas do 95% (manjka še 5%): $`e^{-t/\tau}=0{,}05`$. Logaritmiraj obe strani, ker ln izniči e: $`-t/\tau=\ln0{,}05=-3{,}00`$. Torej $`T_a=3{,}00\,\tau=3{,}00`$ ms.
4. Čas do 99% (manjka še 1%): $`\ln0{,}01=-4{,}61`$, torej 4,61 ms.
5. Dvižni čas: $`T_r=2{,}2\,\tau=2{,}2`$ ms. (To je τ·ln 9, ker razlika pade z 0,9 na 0,1, torej 9-krat.)
6. Velikost pri 318 Hz, kar je $`2f_m`$: $`\frac{1}{\sqrt{1+2^2}}=0{,}447`$. Faza: $`-\arctan2=-63{,}4°`$.

**Reši z mano 2: izpitna raven, naloga 99 (Zbirka str. 100).** Voltmeter s $`f_m=300`$ Hz in $`M_U=\pm(0{,}2\%\,U+0{,}1\%\,U_D)`$, $`U_D=1{,}100`$ V, meri ta signal. Ali lahko izmeri oba nivoja tako, da je dinamični pogrešek zanemarljiv?

```text
 u/V
 1    |________          ________
      |        |        |
 0,25 |        |________|
      +--------+--------+-------- t/ms
      0        6        10
```

1. Časovna konstanta: $`\tau=\frac{1}{2\pi\cdot300}=530{,}5`$ µs = 0,5305 ms.
2. Potrebuješ mejo u/10 (pravilo 5: sistematični pogrešek je zanemarljiv, če je manjši od desetine u). Iz stopnje 1: $`u=M/\sqrt3`$.
   - Zgornji nivo, U = 1 V: $`M=0{,}002\cdot1+0{,}001\cdot1{,}1=0{,}0031`$ V, zato $`u=1{,}790`$ mV in $`u/10=0{,}1790`$ mV.
   - Spodnji nivo, U = 0,25 V: $`M=0{,}002\cdot0{,}25+0{,}001\cdot1{,}1=0{,}0016`$ V, zato $`u=0{,}924`$ mV in $`u/10=0{,}0924`$ mV.
3. Skok: napetost skoči za $`1-0{,}25=0{,}75`$ V, navzgor in tudi navzdol. Razlika na začetku je enaka skoku, ne nivoju.
4. Pogoj: razlika, ki še ostane, mora biti ≤ u/10, torej $`0{,}75\cdot e^{-t/\tau}\le u/10`$.
5. Izrazi t. Deli z 0,75, logaritmiraj in pomnoži z −τ (minus obrne ≤ v ≥): $`t\ge-\tau\ln\frac{u/10}{0{,}75}`$.
   - Zgornji: $`\frac{0{,}1790\cdot10^{-3}}{0{,}75}=2{,}386\cdot10^{-4}`$, ln je −8,341, zato $`t\ge4{,}42`$ ms.
   - Spodnji: $`\frac{0{,}0924\cdot10^{-3}}{0{,}75}=1{,}232\cdot10^{-4}`$, ln je −9,002, zato $`t\ge4{,}78`$ ms.
6. Primerjaj z risbo. Zgornji nivo traja 6 ms in 4,42 < 6, torej da. Spodnji nivo traja 4 ms in 4,78 > 4, torej ne.

Odgovor: z zanemarljivim dinamičnim pogreškom lahko izmeriš samo zgornji nivo.

**Reši z mano 3: različica s frekvenco, naloga 80 (Zbirka str. 81).** Uporovni etalon ima τ = 25 ns. Do katere frekvence njegova vrednost odstopa za največ $`10^{-4}`$, faza pa za največ 1°?

1. Pogoj za velikost: $`\frac{1}{\sqrt{1+(\omega\tau)^2}}=1-10^{-4}=0{,}9999`$.
2. Na obeh straneh vzemi obratno vrednost in kvadriraj: $`1+(\omega\tau)^2=\frac{1}{0{,}9999^2}`$. Torej $`\omega\tau=\sqrt{\frac{1}{0{,}9999^2}-1}=0{,}014143`$.
3. $`f=\frac{0{,}014143}{2\pi\cdot25\cdot10^{-9}}=90{,}04`$ kHz.
4. Pogoj za fazo: $`\omega\tau=\tan1°`$, zato $`f=\frac{\tan1°}{2\pi\cdot25\cdot10^{-9}}=111{,}1`$ kHz.
5. Veljati morata oba pogoja, zato vzemi manjšo frekvenco: **90,04 kHz**.

Z istim korakom 2 pretvoriš mejo »za 1% upada« v običajno mejno frekvenco. Iz $`f/f_m=\sqrt{\frac{1}{0{,}99^2}-1}=0{,}1425`$ dobiš $`f_m=f_{1\%}/0{,}1425`$. Za $`f_{1\%}=1`$ kHz je to 7,02 kHz.

**Zdaj pa ti.**

1. R = 20 kΩ, C = 100 nF. Izračunaj τ, $`f_m`$ in odzivni čas do 5%.
2. Člen 1. reda ima $`f_m=1`$ kHz. (a) Izračunaj velikost in fazo pri 500 Hz. (b) Kolikšna je najvišja frekvenca, če sme velikost pasti za največ 2%, faza pa se zamakniti za največ 5°?
3. Voltmeter ima $`M_U=\pm(0{,}1\%\,U+0{,}1\%\,U_D+2\text{ dig})`$, $`U_D=10`$ V, 1 dig = 1 mV, $`f_m=50`$ Hz. Napetost na vhodu preklopiš z 2 V na 5 V. Kako dolgo moraš čakati?

<details>
<summary>Odgovori</summary>

1. τ = 2 ms, $`f_m=79{,}6`$ Hz, $`T_a=3{,}00\,\tau=5{,}99`$ ms.
2. (a) $`f/f_m=0{,}5`$: velikost 0,894, faza −26,6°. (b) Velikost: $`1000\cdot\sqrt{1/0{,}98^2-1}=203`$ Hz. Faza: $`1000\cdot\tan5°=87{,}5`$ Hz. Vzemi manjšo: 87,5 Hz.
3. M = 5 + 10 + 2 = 17 mV, u = 9,81 mV, u/10 = 0,981 mV. Skok = 3 V. $`\tau=3{,}183`$ ms. $`t\ge-\tau\ln(0{,}981\cdot10^{-3}/3)=25{,}5`$ ms.

</details>

**Se je zataknilo?**

- Namesto **skoka** vstaviš končno napetost. Z 2 V na 5 V je skok 3 V. (Naloga 86 v Zbirki računa drugače, glej [napake](STUDY.md#mistakes-in-the-materials).)
- Kalkulator je v napačnem načinu. Za »1°« uporabi DEG, za »0,01 rad« pa RAD.
- Manjka 2π: $`\omega=2\pi f`$. Če je rezultat napačen za približno 6-krat, je razlog ta.
- Dva člena zaporedno: seštevaš $`1/f^2`$, ne f: $`\frac{1}{f_{ms}^2}=\frac{1}{f_{m1}^2}+\frac{1}{f_{m2}^2}`$, kjer je $`f_{ms}`$ mejna frekvenca obeh skupaj. Rezultat je vedno **nižji** od obeh posameznih. Dvižni časi se seštevajo s kvadrati. Pravilo z $`1/f^2`$ je približek, a prav tega uporabljajo predavanja in rešitve.

**Stopnjo znaš, ko:** samo iz podatka $`f_m=1`$ kHz brez zapiskov zapišeš τ, odzivni čas do 1%, dvižni čas in velikost pri 2 kHz (0,159 ms, 0,733 ms, 0,35 ms, 0,447).

**Naprej:** preberi L08 str. 42 do 66. Nato reši nalogi 80 (Zbirka str. 81) in 82 (str. 83) s pokrito rešitvijo, potem pa še enkrat 99 (str. 100) brez pomoči. Za tem sledi tabeli v načrtu od 10a do 10g.

---

## Stopnja 11: obratovalni pogoji

[Recept, tabela nalog in pasti](STUDY.md#stage-11-operating-conditions)

**V enem stavku.** Proizvajalec jamči za točnost samo v običajnih pogojih, tu pa izveš, koliko slabši je instrument lahko, kadar je prevroče, premrzlo ali frekvenca ni prava.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **vplivna veličina** | influence quantity | nekaj, česar ne meriš, a vpliva na kazanje, na primer temperatura |
| **referenčno območje** | reference range | pogoji, v katerih velja običajna meja M |
| **nazivno območje uporabe** | nominal range of use | širši pogoji, v katerih instrument še smeš uporabljati, vendar je lahko slabši |
| **sprememba kazanja** | change of reading | za koliko se kazanje zunaj referenčnega območja lahko premakne, meja $`M_0`$ |
| **temperaturni koeficient** | temperature coefficient | dodatna meja pogreška za vsako °C zunaj referenčnega območja |
| **korekcijska tabela** | correction table | seznam korekcij k v % |

**Ideja.** Predstavljaj si tri območja na premici.

```text
    lahko je slabši   |  običajno   |    lahko je slabši
       M + M0         |   samo M    |        M + M0
 ---[20 Hz----------[40 Hz-------100 Hz]-------------500 Hz]---
   nazivno območje   referenčno območje    nazivno območje
```

To na kratko zapišemo kot f = (20 … **40 … 100** … 500) Hz. Srednji števili sta referenčno območje. Zunanji števili sta nazivno območje.

V sredini je meja pogreška M, tako kot v stopnji 1. Zunaj sredine dodaš še mejo $`M_0`$. Kolikšna je $`M_0`$?

| Kaj je podano | $`M_0`$ |
|---|---|
| samo območja | $`M_0=M`$, torej se meja podvoji |
| temperaturni koeficient | koeficient × število °C **od roba naprej** |
| območja in korekcijska tabela | najprej popravi odčitek s korekcijo na robu, nato uporabi samo $`M_0=M`$ |

Obe sta meji (najslabši primer) istega instrumenta, zato ju sešteješ neposredno in šele nato deliš:

```math
u=\frac{M+M_0}{\sqrt3}
```

**Reši z mano 1: previsoka frekvenca, brez tabele.** Analogni voltmeter razreda 0,5 ima doseg 100 V in f = (20 … 45 … 65 … 400) Hz. Pri 200 Hz kaže 80,0 V.

1. Je 200 Hz v sredini? Sredina je od 45 do 65 Hz. Ni. Frekvenca je med 65 in 400 Hz, torej v nazivnem območju.
2. Običajna meja: $`M=\frac{0{,}5}{100}\cdot100\text{ V}=0{,}5`$ V.
3. Podana so samo območja, zato $`M_0=M=0{,}5`$ V.
4. Skupna meja: 0,5 + 0,5 = 1,0 V.
5. $`u=1{,}0/\sqrt3=0{,}577`$ V. Popolni merilni rezultat: U = 80,0 V, u = 0,58 V, n = 1. (Ločljivost odčitavanja je tu izpuščena.)

**Reši z mano 2: izpitna raven, naloga 62 (Zbirka str. 63).** Digitalni ampermeter pri 40 °C kaže I = 14,14 mA. $`M_I=\pm(0{,}25\%\,I+2\text{ dig})`$. Referenčno območje 23 °C ± 5 °C, nazivno območje od 0 °C do 55 °C. Temperaturni koeficient $`\pm(0{,}025\%\,I+2\text{ dig})`$ na °C. Zapiši popolni merilni rezultat.

1. En digit je zadnje decimalno mesto v 14,14 mA: 0,01 mA. Torej je 2 dig = 0,02 mA.
2. Običajna meja: $`M=0{,}0025\cdot14{,}14+0{,}02=0{,}05535`$ mA.
3. Rob referenčnega območja: 23 + 5 = 28 °C. Instrument je pri 40 °C, torej 40 − 28 = **12 °C** zunaj.
4. Dodatna meja za 1 °C: $`0{,}00025\cdot14{,}14+0{,}02=0{,}023535`$ mA.
5. Za 12 °C: $`M_0=12\cdot0{,}023535=0{,}2824`$ mA. To je petkrat več kot M. Tu o vsem odloča temperatura.
6. Skupaj: $`M+M_0=0{,}3378`$ mA.
7. $`u=0{,}3378/\sqrt3=0{,}195`$ mA, zaokroženo navzgor 0,20 mA.

Rezultat: I = 14,14 mA, u(I) = 0,20 mA, n = 1.

**Različica s tabelo, naloga 59b (Zbirka str. 60).** Voltmeter razreda 0,2 z dosegom 120 V pri 400 Hz kaže 110,35 V. Referenčno območje je od 40 do 100 Hz. V tabeli piše k = −0,15% pri 100 Hz.

1. Referenčno območje zapustiš na zgornjem robu, pri 100 Hz. Vzemi korekcijo na tem robu: −0,15%.
2. Najprej popravi, pomnoži z 1 + k: $`110{,}35\cdot(1-0{,}0015)=110{,}18`$ V.
3. Pogrešek na robu je zdaj znan in odstranjen. Ostane samo dodatna meja $`M_0=\frac{0{,}2}{100}\cdot120=0{,}24`$ V.
4. $`u=0{,}24/\sqrt3=0{,}139`$ V, zaokroženo navzgor 0,14 V. Brez tabele bi bilo 0,28 V, dvakrat toliko.

**Zdaj pa ti.**

1. Voltmeter ima $`M_U=\pm(0{,}1\%\,U+0{,}1\%\,U_D)`$, $`U_D=300`$ V, f = (20 … 40 … 100 … 500) Hz. Pri 30 Hz kaže 230,0 V. (a) Izračunaj u. (b) Zdaj imaš še tabelo s k = +0,05% pri 40 Hz. Izračunaj vrednost in u.
2. Digitalni voltmeter pri 10 °C kaže 50,00 V. $`M_U=\pm(0{,}2\%\,U+2\text{ dig})`$, referenčno območje 23 °C ± 5 °C, koeficient $`\pm(0{,}02\%\,U+1\text{ dig})`$ na °C. Izračunaj u.
3. Voltmeter po stopnici doseže 95% v 20 µs (člen 1. reda). Njegova meja blizu polnega dosega je m = 0,5%. Do katere frekvence sega referenčno in do katere nazivno območje, če upoštevaš samo dinamiko?

<details>
<summary>Odgovori</summary>

1. (a) M = 0,53 V, podvojeno 1,06 V, u = 0,612 V, zaokroženo navzgor 0,62 V. (b) Vrednost $`230{,}0\cdot1{,}0005=230{,}12`$ V, $`u=0{,}53/\sqrt3=0{,}306`$ V, zaokroženo navzgor 0,31 V.
2. M = 0,10 + 0,02 = 0,12 V. Spodnji rob je 18 °C, torej 8 °C zunaj. $`M_0=8\cdot(0{,}01+0{,}01)=0{,}16`$ V. $`u=0{,}28/\sqrt3=0{,}162`$ V, zaokroženo navzgor 0,17 V.
3. Po 20 µs manjka še 5%: $`e^{-20/\tau}=0{,}05`$, zato $`\tau=20/\ln20=6{,}68`$ µs, $`f_m=23{,}84`$ kHz. Referenčno območje: velikost sme pasti na 0,995, zato $`f=f_m\sqrt{1/0{,}995^2-1}=2{,}39`$ kHz. Nazivno območje: dvakratna meja, 0,990, torej 3,40 kHz.

</details>

**Se je zataknilo?**

- Stopinje šteješ od 23 °C. Štej jih od **roba**, od 28 °C ali 18 °C.
- M in $`M_0`$ seštevaš s kvadrati. Seštejeta se neposredno.
- S stopinjami množiš samo del v %. Tudi digite v koeficientu je treba pomnožiti.
- Zaradi temperaturnega koeficienta popravljaš odčitek. Koeficient ni korekcija, samo poveča mejo (to piše tudi v L08 str. 27).

**Stopnjo znaš, ko:** vidiš »23 °C ± 5 °C, uporaba pri 3 °C« in brez razmišljanja rečeš »15 °C zunaj«.

**Naprej:** L08 str. 21 do 27. Primer s predavanja na str. 27 reši še enkrat brez pomoči (odgovor: skupna meja 2,32 V). Nato nalogi 59 in 62 (Zbirka str. 60, str. 63), potem 60 in 64. Za nalogo 63 (str. 64) potrebuješ stopnjo 10.

---

## Stopnja 12: izmenični signali

[Recept, tabela nalog in pasti](STUDY.md#stage-12-ac-signals)

**V enem stavku.** Kadar se napetost ves čas spreminja, je ne moreš opisati z enim samim številom, zato merilniki kažejo neke vrste povprečje, vsaka vrsta merilnika svoje.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **perioda** T | period | čas ene ponovitve, $`T=1/f`$ |
| **temenska vrednost** û | peak value | največja vrednost |
| **od vrha do vrha** $`u_{pp}`$ | peak to peak | največja minus najmanjša vrednost |
| **srednja vrednost, enosmerna komponenta** $`\bar u`$, $`U_0`$ | mean value | navadno povprečje čez eno periodo, enosmerni del |
| **efektivna vrednost** U | RMS value | enosmerna napetost, ki upor enako segreva |
| **prava (pravilna) efektivna vrednost** | true RMS | merilnik efektivno vrednost res izračuna |
| **srednja vrednost usmerjene napetosti** $`U_r`$ | rectified mean | povprečje, ko negativne dele obrneš navzgor |
| **oblikovni faktor** F | form factor | $`F=U/U_r`$, za sinus 1,111 |
| **delovni cikel** D | duty cycle | del periode, v katerem pulz traja |
| **blokirana enosmerna komponenta, vhod AC** | DC blocked, AC input | merilnik najprej odstrani srednjo vrednost |

**Ideja.**

*Kaj je integral.* Znak $`\int_0^T u\,dt`$ pomeni samo »ploščina pod krivuljo u od časa 0 do časa T«. Pri pravokotnikih ne potrebuješ nobenih pravil: ploščina = višina × širina. Deli pod ničlo se štejejo negativno.

*Srednja vrednost* je ploščina, deljena s T. Predstavljaj si, da je signal pesek v škatli. Stresi jo, da se pesek poravna. Višina peska je srednja vrednost:

```math
\bar u=\frac1T\int_0^T u\,dt
```

*Efektivna vrednost.* Toplota v uporu je odvisna od $`u^2`$, zato grejeta tako +5 V kot −5 V. Efektivno vrednost izračunaš v treh korakih, od znotraj navzven: signal **kvadriraj**, izračunaj **povprečje**, **koreni**.

```math
U=\sqrt{\frac1T\int_0^T u^2\,dt}
```

*Dve ploščini, ki nista pravokotnika.*

- Ploščina pod $`x^2`$ od 0 do a je $`a^3/3`$. Zato ima linearno naraščajoč signal od 0 do û povprečje kvadrata $`\hat u^2/3`$ in efektivno vrednost $`\hat u/\sqrt3`$. Od tod je tudi $`M/\sqrt3`$ v stopnji 1.
- Povprečje $`\sin^2`$ čez cele periode je ½. Razlog: vedno velja $`\sin^2+\cos^2=1`$, obe krivulji pa imata enako obliko, le da sta zamaknjeni. Zato si enico razdelita na pol. Od tod dobiš efektivno vrednost sinusa: $`\hat u/\sqrt2=0{,}707\,\hat u`$.

*Komponente se seštevajo s kvadrati.* Če je signal vsota enosmerne komponente in sinusov z različnimi frekvencami, velja $`U=\sqrt{U_0^2+U_1^2+U_2^2+\dots}`$, kjer je vsak člen efektivna vrednost.

*Poceni merilnik.* Merilnik z usmernikom izmeri srednjo vrednost usmerjene napetosti $`U_r`$ in jo pomnoži z 1,111. Pri sinusu je ta srednja vrednost $`2\hat u/\pi`$ (L09 str. 15), zato 1,111 da pravo efektivno vrednost: $`\frac{\hat u/\sqrt2}{2\hat u/\pi}=1{,}111`$. Pri vsaki drugi obliki kaže narobe.

**Reši z mano 1: en pulz, štirje merilniki (L09 str. 7 do 10).**

```text
 u/V
 10 |__                __
    |  |              |  |
  0 +--+--------------+--+----- t/ms
    0  1              4  5
```

T = 4 ms, pulz traja 1 ms, zato $`D=\frac14=0{,}25`$.

1. Srednja vrednost: ploščina = 10 V · 1 ms = 10 V·ms. Deli s 4 ms: **2,5 V**.
2. Prava efektivna vrednost celotnega signala. Kvadriraj: 100 V² za 1 ms, nato 0. Povprečje: 100·1/4 = 25 V². Koren: **5,00 V**.
3. Prava efektivna vrednost z blokirano enosmerno komponento. Najprej odštej srednjo vrednost 2,5 V. Signal je zdaj 10 − 2,5 = 7,5 V za 1 ms in 0 − 2,5 = −2,5 V za 3 ms. Kvadriraj: 56,25 in 6,25. Povprečje: $`\frac{56{,}25\cdot1+6{,}25\cdot3}{4}=18{,}75`$ V². Koren: **4,33 V**.
4. Preveri: $`\sqrt{2{,}5^2+4{,}33^2}=5{,}00`$ V. Enosmerna in izmenična komponenta se seštejeta s kvadrati.
5. Merilnik z usmernikom: signal nikjer ni negativen, zato je tudi srednja vrednost usmerjene napetosti 2,5 V. Merilnik kaže 1,111 · 2,5 = **2,78 V**. Prava vrednost je 5 V. To je velik pogrešek.

*Splošna formula, enkrat.* V korak 3 vstavi û in D. Srednja vrednost je ûD. Signal je del časa D enak û(1 − D), preostali del 1 − D pa −ûD.

```math
U_{AC}^2=\hat u^2(1-D)^2D+\hat u^2D^2(1-D)=\hat u^2D(1-D)\,[(1-D)+D]=\hat u^2D(1-D)
```

Oglati oklepaj je 1, zato $`U_{AC}=\hat u\sqrt{D(1-D)}`$. Rešitve v Zbirki pokažejo ta postopek, zato vadi, da ga znaš zapisati.

**Reši z mano 2: izpitna raven, naloga 96 (Zbirka str. 97).** Na voltmeter, ki meri pravo efektivno vrednost, priključiš pulze od 0 do $`u_{pp}=200`$ mV, f = 100 kHz, širina pulza 6 µs. Koliko kaže in koliko kaže na vhodu AC?

1. Perioda: $`T=1/f=1/(100\cdot10^3)=10`$ µs.
2. Delovni cikel: $`D=6/10=0{,}6`$.
3. Celoten signal. Povprečje kvadrata: $`\frac{200^2\cdot6+0\cdot4}{10}=24\,000`$ mV². Koren: **154,9 mV**, prikazano kot 155 mV.
4. Srednja vrednost: $`200\cdot0{,}6=120`$ mV. Vhod AC jo odstrani.
5. Kar ostane: 200 − 120 = 80 mV za 6 µs in −120 mV za 4 µs.
6. Povprečje kvadrata: $`\frac{80^2\cdot6+120^2\cdot4}{10}=\frac{38\,400+57\,600}{10}=9600`$ mV². Koren: **97,98 mV**, prikazano kot 98 mV.
7. Preveri s formulo: $`200\cdot\sqrt{0{,}6\cdot0{,}4}=97{,}98`$ mV.

**Še dva kratka primera, ki ju potrebuješ.**

- *Enosmerna napetost in sinus, naloga 91 (str. 92):* $`u=100+10\sin\omega t`$ V. Efektivna vrednost $`=\sqrt{100^2+(10/\sqrt2)^2}=100{,}25`$ V. Signal ni nikoli negativen, zato je srednja vrednost usmerjene napetosti 100 V, merilnik z usmernikom pa kaže 111,1 V. Pogrešek $`e=\frac{111{,}1-100{,}25}{100{,}25}=+11\%`$.
- *Spekter v dBV, naloga 92 (str. 93):* dBV je logaritemska skala, na kateri je 1 V ničla, $`U=10^{x/20}`$ V. 20 dBV je 10 V, 10 dBV je 3,16 V. Skupaj $`\sqrt{10^2+3{,}16^2}=10{,}49`$ V. Vrednosti v dBV ne smeš seštevati neposredno.

**Zdaj pa ti.**

1. Pulzi od 0 do 8 V, D = 0,25. Koliko kažejo: merilnik srednje vrednosti, merilnik prave efektivne vrednosti, isti merilnik na vhodu AC, merilnik z usmernikom?
2. $`u=3+4\sin\omega t`$ V. Izračunaj efektivno vrednost.
3. Merilnik prave efektivne vrednosti na vhodu AC kaže 120 mV. Signal so pulzi od 0 do û z D = 0,2. Izračunaj û. Koliko bi kazal za celoten signal?

<details>
<summary>Odgovori</summary>

1. 2 V, 4 V, $`8\sqrt{0{,}25\cdot0{,}75}=3{,}46`$ V, $`1{,}111\cdot2=2{,}22`$ V.
2. $`\sqrt{3^2+(4/\sqrt2)^2}=\sqrt{9+8}=4{,}12`$ V. 4 je temenska vrednost, zato jo najprej deli z √2.
3. $`\hat u=120/\sqrt{0{,}2\cdot0{,}8}=120/0{,}4=300`$ mV. Celoten signal: $`300\sqrt{0{,}2}=134`$ mV.

</details>

**Se je zataknilo?**

- Najprej povprečiš, nato kvadriraš. Pravi vrstni red je kvadrat, povprečje, koren.
- Temensko vrednost sinusa vzameš kot efektivno. Najprej jo deli z √2.
- »Vhod DC« v Zbirki (nalogi 100 in 101) pomeni **celoten** signal, v L09 str. 7 pa samo **srednjo vrednost**. Preberi vprašanje in v odgovoru napiši, kaj misliš.
- $`\hat u\sqrt D`$ uporabiš za signal, ki se ne vrne na 0. Takrat se vrni k trem korakom s pravokotniki.

**Stopnjo znaš, ko:** na praznem listu izpelješ $`\hat u\sqrt{D(1-D)}`$.

**Naprej:** L09 str. 4 do 18. Nato nalogi 91 in 96 (Zbirka str. 92, str. 97) s pokrito rešitvijo, potem 93 in 97. Nalogo 100 pusti za poskusni izpit 2. Nalogi 134 in 136 prideta na vrsto zadnji.

---

## Stopnja 13: SI, teorija in računi, ki so samo na predavanjih

[Recept, tabela nalog in pasti](STUDY.md#stage-13-si-theory-and-lecture-only-calculations)

**V enem stavku.** Ta stopnja je škatla z majhnimi ločenimi stvarmi: iz česa so sestavljene enote, kako volt in ohm dobimo iz narave, kratki računi, ki so samo na predavanjih, in kako odgovoriš na teoretično vprašanje.

**Izrazi.**

| Izraz | Angleško | Pomen |
|---|---|---|
| **osnovna veličina, osnovna enota** | base quantity, base unit | sedem jih je, vse druge so sestavljene iz njih |
| **izpeljana enota** | derived unit | sestavljena iz osnovnih enot, na primer vat |
| **etalon** | measurement standard | predmet ali naprava, ki da referenčno vrednost enote |
| **primarni, sekundarni etalon** | primary, secondary standard | primarni: vrednost je določena neposredno. Sekundarni: umerjen s primarnim |
| **sledljivost** | traceability | neprekinjena veriga primerjav do nacionalnih ali mednarodnih etalonov |
| **frekvenca vzorčenja** $`f_s`$ | sampling frequency | število vzorcev na sekundo |
| **navideznost** | aliasing | hiter signal je zaradi premalo vzorcev videti počasen |
| **kotni pogrešek** δ | phase error | kot, ki ga doda transformator |
| **zanesljivost** R | reliability | verjetnost, da naprava po času t še deluje |
| **stopnja odpovedi** λ | failure rate | število odpovedi na uro |

**Ideja.** Tu ni ene same ideje. Uči se po majhnih karticah, vsak večer eno. Ob vsaki kartici spodaj je droben primer.

*Kartica 1: sedem osnovnih enot.*

| Veličina | čas | dolžina | masa | električni tok | termodinamična temperatura | množina snovi | svetilnost |
|---|---|---|---|---|---|---|---|
| **Angleško** | time | length | mass | electric current | temperature | amount of substance | luminous intensity |
| Enota | sekunda s | meter m | kilogram kg | amper A | kelvin K | mol mol | kandela cd |

Volta, ohma, vata in newtona **ni** na tem seznamu. To so izpeljane enote.

**Reši z mano 1: zapiši vat z osnovnimi enotami (naloga 1, Zbirka str. 2).** Pojdi po korakih, dokler ne ostanejo samo kg, m, s in A.

1. Hitrost je dolžina na čas: m/s.
2. Pospešek je hitrost na čas: m/s².
3. Sila je masa krat pospešek: N = kg·m/s².
4. Energija je sila krat dolžina: J = N·m = kg·m²/s².
5. Moč je energija na čas: W = J/s = kg·m²/s³.

Torej 100 W = 100 kg·m²/s³. Z dvema dodatnima korakoma dobiš tudi električne enote. Napetost je moč na tok: V = W/A = kg·m²/(s³·A). Upornost je napetost na tok: Ω = V/A = kg·m²/(s³·A²).

**Reši z mano 2: izpitna raven, naloga 4 (Zbirka str. 5).** Kolikšen tok dobiš iz ene Josephsonove stopnice pri 70 GHz in največje kvantne Hallove upornosti?

Predstavljaj si takole: narava nam da dve popolni referenci.

- **Josephsonov člen (Josephson junction)**: dva superprevodnika s šibkim stikom. Nanj posvetiš z mikrovalovi s frekvenco f in napetost ima lahko samo stalne stopnice $`\Delta U=\frac{f}{K_J}`$, kjer je $`K_J=\frac{2e}{h}=483\,597{,}9`$ GHz/V. Tu je h Planckova konstanta, e pa naboj enega elektrona.
- **Kvantni Hallov pojav (quantum Hall effect)**: v zelo hladni, ploski plasti v močnem magnetnem polju je upornost lahko samo $`R_H=\frac{R_K}{i}`$, kjer je $`R_K=\frac{h}{e^2}=25\,812{,}807`$ Ω in i = 1, 2, 3 …

1. Napetostna stopnica: $`\Delta U=\frac{70\text{ GHz}}{483\,597{,}9\text{ GHz/V}}=1{,}4475\cdot10^{-4}`$ V, približno 145 µV. GHz se okrajša, zato ne pretvarjaj.
2. Največja upornost: i = 1, torej R = 25 812,807 Ω.
3. Ohmov zakon: $`I=\frac{1{,}4475\cdot10^{-4}}{25\,812{,}807}=5{,}608\cdot10^{-9}`$ A = **5,608 nA**.

Naloga 5 na enak način sprašuje po moči: $`P=U^2/R=0{,}8117`$ pW.

**Majhne kartice: računi, ki so samo na predavanjih.**

*Navideznost (L07 str. 16 do 22).* V filmu je hitro kolo videti počasno. Enako se zgodi z vzorci. Če je $`f>f_s/2`$, instrument pokaže napačno frekvenco $`f'=\lvert f-kf_s\rvert`$. Celo število k izberi tako, da bo $`f'\le f_s/2`$. Primer: $`f_s=10`$ MHz, f = 11 MHz. Pri k = 1 je f' = 1 MHz. Pomaga filter pred vzorčenjem, ki odstrani vse nad $`f_s/2`$.

*Čas merjenja, ki ni celo število period (L07 str. 24 do 30).* Merilnik, ki povpreči čez 1,67 periode, zajame en hrib preveč, zato je efektivna vrednost malo napačna. Največje možno kazanje je

```math
U_{max}=U\sqrt{1+\frac{\lvert\sin\omega T_M\rvert}{\omega T_M}}
```

$`T_M`$ je čas merjenja. (Na prosojnicah piše $`1-\sin\omega T_M/(\omega T_M)`$. To je isto, kadar je sinus negativen, kot tukaj. Kadar je pozitiven, da formula s prosojnic **najmanjše** kazanje.) Primer: $`u=5\sin(200\pi t)`$ V, $`T_M=1/60`$ s. Prava efektivna vrednost: $`5/\sqrt2=3{,}536`$ V. $`\omega T_M=200\pi/60=10{,}472`$ (kalkulator v **RAD**), sinus tega je −0,8660. Brez minusa in deljeno z 10,472 je to 0,0827. $`U_{max}=3{,}536\cdot\sqrt{1{,}0827}=3{,}679`$ V. Pogrešek je +0,143 V, to je +4,1%. (Na prosojnici piše 2,6%, glej [napake](STUDY.md#mistakes-in-the-materials).) Če je $`T_M`$ celo število period, je sinus 0 in pogrešek tudi.

*Moč s transformatorji (L10 str. 19 do 21).* Moč je $`P=UI\cos\varphi`$, kjer je φ fazni kot med napetostjo in tokom. Transformator ta kot malo zasuče, za δ. Pri majhnem δ (v radianih) se moč spremeni za faktor $`1-\delta\tan\varphi`$. Relativna negotovost je zato $`\tan\varphi`$ krat negotovost δ. Primer: φ = 45°, napetostni in tokovni transformator imata oba mejo 5′ (5 minut, 60′ = 1°).

1. V radianih: $`\frac{5}{60}\cdot\frac{\pi}{180}=1{,}454\cdot10^{-3}`$.
2. To je meja, zato deli s √3: $`8{,}397\cdot10^{-4}`$.
3. Transformatorja sta dva, seštej s kvadrati: $`\sqrt2\cdot8{,}397\cdot10^{-4}=1{,}188\cdot10^{-3}`$.
4. Krat tan 45° = 1: $`w(P)=1{,}2\cdot10^{-3}`$.

Ko je φ blizu 90°, je tangens ogromen, zato že majhni koti pokvarijo meritev moči.

*Tokovne klešče s Hallovo sondo (L10 str. 24 do 28).* Vodnik gre skozi železen obroč in v njem ustvari magnetno polje. Drugo navitje z $`N_2`$ ovoji ustvarja nasprotno polje, dokler **Hallova sonda** (senzor magnetnega polja v reži obroča) ne pokaže nič. Takrat velja $`I_x\cdot1=I_2N_2`$ in $`I_2=U/R`$, zato $`I_x=N_2U/R`$. Primer: $`N_2=1000`$, R = 1 Ω, na R je sinus s **temensko** vrednostjo 22,8 mV. Efektivna vrednost: $`22{,}8/\sqrt2=16{,}1`$ mV. $`I_x=1000\cdot16{,}1\text{ mV}/1\text{ Ω}=16{,}1`$ A. Klešče delujejo tudi za enosmerni tok, ker Hallova sonda zazna polje, ki se ne spreminja.

*Definicija ampera (L02 str. 61, str. 62).* V novem SI je amper določen z dvema konstantama: z nabojem elektrona $`e=1{,}602176634\cdot10^{-19}`$ C in s frekvenco cezija $`\Delta\nu_{Cs}`$, ki določa sekundo. 1 A pomeni $`1/(1{,}602\cdot10^{-19})=6{,}24\cdot10^{18}`$ nabojev elektrona vsako sekundo.

*Zanesljivost serijskega sistema (L05 str. 100 do 103).* »Serijski« pomeni, da mora delovati vse. Takrat se stopnje odpovedi seštejejo: $`\lambda_S=\lambda_1+\lambda_2+\dots`$. Povprečna življenjska doba je $`T=1/\lambda_S`$, zanesljivost pa $`R=e^{-\lambda_St}`$. Enota 1 fit je $`10^{-9}`$ na uro. Primer: ojačevalnik ima 4000 fit = $`4\cdot10^{-6}`$ na uro. Povprečna življenjska doba je 250 000 h = 28,5 leta. Naprava z desetimi takimi ojačevalniki ima $`\lambda=4\cdot10^{-5}`$ na uro in v povprečju deluje 25 000 h = 2,9 leta. Verjetnost, da zdrži dve leti (17 520 h): $`e^{-17520/25000}=0{,}496`$.

*Metoda najmanjših kvadratov (L08 str. 34 do 36).* Imaš točke, ki so skoraj na premici. Najboljša premica je tista, pri kateri je vsota **kvadratov** navpičnih razdalj najmanjša. Kvadriramo zato, da se + in − ne moreta izničiti. Primer: točke (0; 1), (1; 3), (2; 4), (3; 6). Najboljša premica je y = 1,6x + 1,1. Razdalje so −0,1, +0,3, −0,3, +0,1, vsota kvadratov je 0,20. $`R^2=1-\frac{0{,}20}{13}=0{,}985`$, kjer je 13 vsota kvadratov razdalj od povprečja y = 3,5. $`R^2=1`$ pomeni popolno premico, vrednost blizu 0 pa slabo.

**Kako odgovoriš na teoretično vprašanje.** Trije stavki: kaj to **je**, **zakaj** to potrebujemo, en **primer**. Uporabi strokovni izraz. Vzorčni odgovor na »Kaj je sledljivost?«:

> **Sledljivost** je lastnost merilnega rezultata, da je z neprekinjeno verigo primerjav povezan z nacionalnimi ali mednarodnimi etaloni, pri čemer ima vsaka primerjava navedeno negotovost. Potrebujemo jo zato, da lahko primerjamo rezultate iz različnih krajev. Primer: tovarniški voltmeter umerijo v akreditiranem laboratoriju, etalon tega laboratorija pa je bil umerjen na nacionalnem inštitutu.

Prvi stavek je blizu besedilu v L02 str. 40: »Sledljivost je lastnost merilnega rezultata, ki omogoča navezavo na nacionalne ali mednarodne etalone skozi neprekinjeno verigo primerjav, ki imajo vse opredeljene negotovosti.«

**Zdaj pa ti.**

1. Zapiši farad z osnovnimi enotami. Pomoč: C = Q/U, coulomb pa je A·s.
2. Ena Josephsonova stopnica pri 75 GHz in kvantna Hallova upornost z i = 2. Izračunaj U, R in I.
3. $`f_s=50`$ kHz. Kaj pokaže instrument pri 30 kHz in kaj pri 130 kHz?
4. Naprava ima $`\lambda=5\cdot10^{-6}`$ na uro. Izračunaj povprečno življenjsko dobo v letih in verjetnost, da zdrži eno leto (8760 h).

<details>
<summary>Odgovori</summary>

1. F = A·s / V = A·s · s³·A/(kg·m²) = s⁴·A²/(kg·m²). Z ulomkom deliš tako, da množiš z obrnjenim ulomkom.
2. U = 155,1 µV, R = 25 812,807/2 = 12 906,4 Ω, I = 12,02 nA.
3. 30 kHz: k = 1, |30 − 50| = 20 kHz. 130 kHz: k = 3, |130 − 150| = 20 kHz. Oba sta videti enaka. V tem je nevarnost.
4. 200 000 h = 22,8 leta. $`R=e^{-0{,}0438}=0{,}957`$.

</details>

**Se je zataknilo?**

- Volt ali ohm zapišeš kot osnovno enoto. Edina električna osnovna enota je amper.
- Pri $`\sin\omega T_M`$ je kalkulator v DEG. Biti mora v RAD.
- Kotne minute niso decimalke: 5′ = 5/60 stopinje.
- Povprečna življenjska doba ni jamstvo. Po eni povprečni življenjski dobi deluje samo še $`e^{-1}=37\%`$ naprav.

**Stopnjo znaš, ko:** našteješ sedem osnovnih enot, zapišeš Ω z osnovnimi enotami in na glas v treh stavkih odgovoriš na eno vprašanje iz vsakega bloka v [Teoretičnih vprašanjih](STUDY.md#theory-questions).

**Naprej:** naloga 2 (Zbirka str. 3), nato 1 (str. 2), nato 4 in 5 (str. 5, str. 6). Nalogo 3 pusti za poskusni izpit 2. Potem L02 str. 24 do 36 in kontrolni seznam v načrtu, vsak večer ena kartica. Predavateljev seznam vprašanj je v L05 str. 119 in 120.

