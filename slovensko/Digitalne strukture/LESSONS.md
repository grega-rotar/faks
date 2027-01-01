# Digitalne strukture: deset lekcij iz nič

Ena lekcija za vsak triurni blok v [načrtu](PLAN.md#the-ten-blocks). Najprej preberi lekcijo (25 do 45 minut), nato reši naloge pod **Naprej**. Predznanja ne potrebuješ, vse je razloženo od začetka.

1. [L1 · Številski sistemi in Booleova algebra](#l1--number-systems-and-boolean-algebra)
2. [L2 · Logična vrata, pravilnostne tabele in popolne oblike](#l2--gates-truth-tables-and-full-forms)
3. [L3 · Karnaughovi diagrami in minimalne oblike](#l3--karnaugh-maps-and-minimal-forms)
4. [L4 · Multipleksor, dekodirnik, seštevalnik, primerjalnik](#l4--multiplexer-decoder-adder-comparator)
5. [L5 · Programirljiva vezja in hazardi](#l5--programmable-logic-and-hazards)
6. [L6 · Zapahi in flip-flopi](#l6--latches-and-flip-flops)
7. [L7 · Števci in načrtovanje vezja iz diagrama stanj](#l7--counters-and-building-a-circuit-from-a-state-diagram)
8. [L8 · Avtomati: Moore, Mealy in manj stanj](#l8--state-machines-moore-mealy-and-fewer-states)
9. [L9 · VHDL: vezje, zapisano kot besedilo](#l9--vhdl-a-circuit-written-as-text)
10. [L10 · Kako brati vezje v obratni smeri in izbrati postopek](#l10--reading-a-circuit-backwards-and-choosing-the-method)

**Kako brati to stran**

- `Zbirka p29` je stran 29 v datoteki PDF [Zbirka rešenih nalog 2022](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>). Številka, natisnjena na papirju, je za 8 manjša.
- `AV2 p11` je avditorna vaja v mapi [Avditorne 2026-27](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27>), `P7 p12` pa je stran 12 v predavanju 7 v mapi [1 Predavanja](<../originals/Digitalne strukture/1 Predavanja>).
- Črta nad črko pomeni NE: $`\overline{A}`$ je »ne A«. V tabelah je lahko zapisana tudi kot A'.
- Časi so samo ocena. Če za nalogo porabiš dvakrat toliko, je to prvič povsem običajno.
- Odgovori so preračunani s skripto. Koda VHDL v L9 je prevedena in simulirana s programom GHDL.
- Nekaj nalog iz Zbirke je prihranjenih za [poskusne izpite](PLAN.md#mock-exams). Če jih vidiš ob kakšni drugi nalogi, jih pokrij: 1.20, D1.14, 2.6, D2.11, 3.7, D3.5, 4.10, 4.12, 5.3, 5.4.

## L1 · Številski sistemi in Booleova algebra

*čet 28. jan, 09:00-12:00*

### V enem stavku

Digitalno vezje pozna samo 0 in 1, zato najprej potrebuješ dvoje: kako zapisati števila samo z 0 in 1 ter kako računati z »drži« in »ne drži«.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **bit** | bit | ena števka, ki je 0 ali 1 |
| **bajt** | byte | 8 bitov |
| **dvojiški (binarni) sistem** | binary system | števila, zapisana z 0 in 1 |
| **desetiški sistem** | decimal system | običajna števila, števke od 0 do 9 |
| **šestnajstiški (heksadecimalni) sistem** | hexadecimal system | števke od 0 do 9, nato A do F za 10 do 15 |
| **koda** | code | dogovorjen način, kako nekaj zapišemo z biti |
| **dvojiški komplement** | two's complement | način zapisa negativnih števil z biti |
| **Booleova spremenljivka** | Boolean variable | črka, ki je lahko samo 0 (ne drži) ali 1 (drži) |
| **negacija** (NE) | NOT | spremeni 0 v 1 in 1 v 0 |
| **konjunkcija** (IN) | AND | 1 samo, če je vse 1 |
| **disjunkcija** (ALI) | OR | 1, če je vsaj ena stvar 1 |
| **teorem** | theorem | pravilo, s katerim smeš preoblikovati izraz |
| **poenostaviti** | to simplify | isto stvar zapisati krajše |

### Ideja

#### 1. Vsako mesto v številu ima svojo utež

V številu 325 števke pomenijo 3 stotice, 2 desetici in 5 enic. Vsako mesto je vredno 10-krat več kot mesto desno od njega. V dvojiškem sistemu je vsako mesto vredno **2-krat** več. Za piko se uteži še naprej razpolavljajo.

| Utež | 16 | 8 | 4 | 2 | 1 | . | 1/2 | 1/4 | 1/8 |
|---|---|---|---|---|---|---|---|---|---|
| Kot potenca | $`2^4`$ | $`2^3`$ | $`2^2`$ | $`2^1`$ | $`2^0`$ | . | $`2^{-1}`$ | $`2^{-2}`$ | $`2^{-3}`$ |
| Desetiško | 16 | 8 | 4 | 2 | 1 | . | 0.5 | 0.25 | 0.125 |

Majhna številka desno spodaj pove, kateri sistem je to: $`101_2`$ je dvojiško pet, $`101_{10}`$ je sto ena.

- **Iz dvojiškega v desetiško:** seštej uteži na mestih, kjer je 1.
- **Iz desetiškega v dvojiško, celi del:** odštej največjo utež, ki gre v število, nato naslednjo. Kjer gre, napiši 1, kjer ne gre, napiši 0.
- **Iz desetiškega v dvojiško, del za piko:** vedno znova množi z 2. Celi del, ki se pojavi (0 ali 1), je naslednja števka.
- **Iz dvojiškega v šestnajstiško:** razreži na skupine po 4 bite, začni **pri piki**. Vsaka skupina je ena šestnajstiška števka. Od 0 do 7 sta šestnajstiški in desetiški zapis enaka: 0000, 0001, 0010, 0011, 0100, 0101, 0110, 0111.

| Šestnajstiško | 8 | 9 | A | B | C | D | E | F |
|---|---|---|---|---|---|---|---|---|
| Desetiško | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| Dvojiško | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

#### 2. Dve kodi, ki ju še srečaš

- **BCD** (**naravna BCD koda**): vsaka desetiška števka dobi svoje 4 bite. 28 je 0010 1000. To ni dvojiško število 28, ki je 11100.
- **Gray** (**Grayeva koda**): sosednji števili se razlikujeta v **natanko enem bitu**. Za 2 bita je vrstni red 00, 01, 11, 10. Nauči se ga že zdaj, jutri ga uporablja vsak Karnaughov diagram.

| Število | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Dvojiško | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
| Gray | 000 | 001 | 011 | 010 | 110 | 111 | 101 | 100 |

**Negativna števila** (predavanje 4, p35-36): zapiši pozitivno število, obrni vse bite, prištej 1. Za -6 s 4 biti: 0110, obrnjeno 1001, plus 1 da 1010 (to je običajno seštevanje: 1+1 je dvojiško 10, zato napiši 0 in prenesi 1 v levo). Prvi bit je 1, torej je število negativno.

#### 3. Računanje z »drži« in »ne drži«

Operacije so samo tri. Predstavljaj si stikala in žarnico.

| A | B | A·B (IN) | A+B (ALI) |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Negacijo (NE) pišemo s črto: $`\overline{A}`$. Če je $`A=0`$, je $`\overline{A}=1`$.

Plus tukaj **ni** običajno seštevanje. $`1+1=1`$, ker »drži ali drži« še vedno drži.

Vrstni red: najprej črta nad posamezno črko, nato IN, nato ALI. Oklepaji imajo prednost. Dolga črta deluje kot oklepaj: $`\overline{A+B}`$ pomeni »izračunaj $`A+B`$, nato obrni«.

#### 4. Pravila

Številke so iste kot v Zbirki p10. Levo in desno pravilo sta par: zamenjaj + z · in 0 z 1, pa iz enega dobiš drugo (**dualnost**).

| Št. | Oblika z ALI | Oblika z IN | Z besedami |
|---|---|---|---|
| T1 | $`X+0=X`$ | $`X\cdot 1=X`$ | nič se ne spremeni |
| T2 | $`X+1=1`$ | $`X\cdot 0=0`$ | konstanta zmaga |
| T3 | $`X+X=X`$ | $`X\cdot X=X`$ | dvakrat je isto kot enkrat |
| T4 | $`X+\overline{X}=1`$ | $`X\cdot\overline{X}=0`$ | eden vedno drži, oba hkrati nikoli |
| T5 | $`\overline{\overline{X}}=X`$ | | dve črti se izničita |
| T6 | $`X+Y=Y+X`$ | $`XY=YX`$ | vrstni red ni pomemben |
| T7 | $`(X+Y)+Z=X+(Y+Z)`$ | $`(XY)Z=X(YZ)`$ | združevanje ni pomembno |
| T8 | $`X(Y+Z)=XY+XZ`$ | $`X+YZ=(X+Y)(X+Z)`$ | zmnoži, v obeh smereh |
| T9 | $`X+XY=X`$ | $`X(X+Y)=X`$ | krajši člen pogoltne daljšega |
| T10 | $`XY+X\overline{Y}=X`$ | $`(X+Y)(X+\overline{Y})=X`$ | črka, v kateri se člena razlikujeta, izgine |
| T11 | $`XY+\overline{X}Z+YZ=XY+\overline{X}Z`$ | $`(X+Y)(\overline{X}+Z)(Y+Z)=(X+Y)(\overline{X}+Z)`$ | tretji člen ni potreben |
| T12 | $`\overline{XY}=\overline{X}+\overline{Y}`$ | $`\overline{X+Y}=\overline{X}\cdot\overline{Y}`$ | **De Morgan** |

Pravila v stolpcu IN imajo v imenu črtico: T1', T2' in tako naprej. T8' je videti napačno, ker pri običajnih številih ne velja. V Booleovi algebri velja in da zelo uporabno bližnjico: $`X+\overline{X}Y=(X+\overline{X})(X+Y)=1\cdot(X+Y)=X+Y`$.

**De Morgan v eni vrstici:** prelomi črto in pod prelomom zamenjaj znak. IN postane ALI, ALI postane IN.

**Pozor pri imenih:** predavanje 2 p15 teoreme oštevilči drugače (tam je De Morgan T12 in T13). V odgovor zapiši samo pravilo, ne le njegove številke.

### Rešimo skupaj

#### Lahko A: $`100.11_2`$ v desetiško (AV0, naloga 1, p15)

1. Nad števke napiši uteži: 4, 2, 1, nato 1/2, 1/4.
2. Seštej uteži, pod katerimi je 1: $`4+\frac12+\frac14`$.
3. $`4+0.5+0.25=4.75`$.

```math
100.11_2=4.75_{10}
```

#### Lahko B: poenostavi $`f=AB+A\overline{B}+AC`$

| Korak | Zakaj |
|---|---|
| $`f=A\,(B+\overline{B}+C)`$ | $`A`$ je v vsakem členu, izpostavi ga (T8) |
| $`f=A\,(1+C)`$ | $`B+\overline{B}=1`$ (T4) |
| $`f=A\cdot 1`$ | $`1+C=1`$ (T2) |
| $`f=A`$ | T1' |

$`B`$ in $`C`$ torej sploh nista pomembna. Iz treh vrat AND je nastala ena žica.

#### Izpitna raven A: $`45.625_{10}`$ v dvojiško in šestnajstiško

**Celi del 45.** Uteži: 32, 16, 8, 4, 2, 1.

| Utež | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|
| Ostanek prej | 45 | 13 | 13 | 5 | 1 | 1 |
| Ali gre? | da | ne | da | da | ne | da |
| Števka | 1 | 0 | 1 | 1 | 0 | 1 |
| Ostanek potem | 13 | 13 | 5 | 1 | 1 | 0 |

Torej $`45=101101_2`$.

**Del za piko, 0.625.**

| Množi z 2 | Rezultat | Števka | Nadaljuj z |
|---|---|---|---|
| $`0.625\cdot 2`$ | 1.25 | 1 | 0.25 |
| $`0.25\cdot 2`$ | 0.5 | 0 | 0.5 |
| $`0.5\cdot 2`$ | 1.0 | 1 | 0, konec |

Števke beri **od zgoraj navzdol**: $`0.625=0.101_2`$. To je tudi AV0, naloga 2a.

**Skupaj:** $`45.625=101101.101_2`$.

**Šestnajstiško:** skupine po 4 od pike navzven, na zunanjih koncih dopolni z ničlami: `0010 1101 . 1010`. To je 2, D, A, torej $`45.625=2\text{D.A}_{16}`$.

Preverimo: $`2\cdot16+13+\frac{10}{16}=45.625`$. Pravilno.

#### Izpitna raven B: poenostavi z De Morganom (po zgledu Zbirka 1.4, p12)

```math
f(A,B,C)=\overline{\overline{A\overline{B}}\cdot(B+\overline{C})}
```

Začni pri **najdaljši** črti. Pod njo sta dva dela, povezana z IN: $`\overline{A\overline{B}}`$ in $`(B+\overline{C})`$.

| Korak | Zakaj |
|---|---|
| $`f=\overline{\overline{A\overline{B}}}+\overline{B+\overline{C}}`$ | De Morgan: prelomi dolgo črto, IN postane ALI |
| $`f=A\overline{B}+\overline{B+\overline{C}}`$ | dve črti se izničita (T5) |
| $`f=A\overline{B}+\overline{B}\cdot\overline{\overline{C}}`$ | še enkrat De Morgan: ALI postane IN |
| $`f=A\overline{B}+\overline{B}C`$ | dve črti se izničita (T5) |
| $`f=\overline{B}\,(A+C)`$ | izpostavi $`\overline{B}`$ (T8) |

Preverimo eno vrstico: $`A=1,\ B=0,\ C=0`$. Prvotni izraz: $`A\overline{B}=1`$, s črto je to 0, 0 krat karkoli je 0, dolga črta naredi 1. Rezultat: $`1\cdot(1+0)=1`$. Enako.

### Zdaj ti

1. Zapiši 58 dvojiško in šestnajstiško. Nato zapiši $`\frac{11}{16}`$ dvojiško.
2. Poenostavi $`f=ABC+AB\overline{C}+\overline{A}B`$.
3. Poenostavi $`f=\overline{\overline{x+y}+y\overline{z}}`$ v vsoto s samo dvema členoma.

<details>
<summary>Odgovori</summary>

1. $`58=32+16+8+2=111010_2`$. Skupine po 4: `0011 1010`, torej $`3\text{A}_{16}`$. In $`\frac{11}{16}=\frac{8}{16}+\frac{2}{16}+\frac{1}{16}=\frac12+\frac18+\frac1{16}=0.1011_2`$.

2. $`AB(C+\overline{C})+\overline{A}B=AB+\overline{A}B=B(A+\overline{A})=B`$. Ključni korak: T10, uporabljen dvakrat.

3. Prelomi dolgo črto: $`f=(x+y)\cdot\overline{y\overline{z}}`$. Prelomi še drugo: $`f=(x+y)(\overline{y}+z)`$. Zmnoži: $`x\overline{y}+xz+y\overline{y}+yz=x\overline{y}+xz+yz`$. Zdaj T11, pri čemer je $`y`$ črka, ki nastopa v obeh oblikah: $`xz`$ ni potreben. Rezultat: $`f=x\overline{y}+yz`$.

</details>

### Se ti je zataknilo?

- **Prelomljena črta brez zamenjave znaka.** $`\overline{AB}`$ ni $`\overline{A}\,\overline{B}`$. Poskusi $`A=0,\ B=1`$: leva stran je 1, desna je 0.
- **Izgubljeni oklepaji po De Morganu.** $`\overline{\overline{A}B+C}=(A+\overline{B})\,\overline{C}`$. Brez oklepajev je to druga funkcija. Natanko to je napaka v D1.1.
- **»Krajšanje« kot v običajni algebri.** Tukaj ni odštevanja in ni deljenja. Iz $`A+B=A+C`$ ne smeš sklepati, da je $`B=C`$.
- **Šestnajstiške skupine z napačne strani.** Začni pri piki in pojdi navzven v obe smeri.

### Gotovo, ko

Na prazen list znaš zapisati vseh 12 parov pravil in rešiti naloge 1.1 do 1.4 iz Zbirke s pokritimi rešitvami, pri vsakem koraku pa poveš, katero pravilo uporabljaš.

### Naprej

1. **Preleti (20 min).** Predavanje [1 Številski sistemi in kode](<../originals/Digitalne strukture/1 Predavanja/1 Številski sistemi in kode.pdf>) p14-15 (pretvorbe), p17-19 (BCD) in p24 (Gray). Preskoči p2-13. Nato predavanje [2 Booleova algebra](<../originals/Digitalne strukture/1 Predavanja/2 Booleova algebra.pdf>) p5-10 in p15.
2. **Uči se.** [AV0](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV0 - Uvod.pdf>) nalogi 1 in 2 (p15-16). Pri 2b je namig vsota: $`\frac13=\frac14+\frac1{16}+\frac1{64}+\dots`$, zato je odgovor $`0.010101\dots_2`$ in se nikoli ne konča. Nato [Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>): tabela teoremov na p10, nalogi 1.1 in 1.2 (p11), 1.3 (p11-12), 1.4 (p12). Nato [AV1](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV1 - Booleova algebra in preklopne funkcije.pdf>) naloga 3 a in b (p8, odgovora JE = drži in NI = ne drži sta natisnjena zraven, zato pokrij desno stran).
3. **Test, brez zapiskov.** Zbirka D1.2 (p34), 1.9 a (p17), D1.5 b in c (p35).
4. **Po L2.** Te naloge uporabljajo znake ⊕, ≡, ↑ in ↓, ki se jih naučiš danes popoldne: 1.9 b in c (p17), D1.5 a (p35), AV1 naloga 3 c (p8).
5. **Rezerva.** D1.1 (p34) in D1.6 (p35, prav tako po L2).

---

## L2 · Logična vrata, pravilnostne tabele in popolne oblike

*čet 28. jan, 14:00-17:00*

### V enem stavku

Logična vrata so majhen elektronski element, ki izračuna en IN, ALI ali NE, pravilnostna tabela pa je popoln seznam vsega, kar vezje naredi. Danes se naučiš prosto prehajati med stavkom, enačbo, tabelo in risbo.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **logična vrata** | logic gate | element, ki izračuna eno operacijo |
| **preklopna (Booleova) funkcija** | switching function | izhod, ki je odvisen samo od vhodov 0 in 1 |
| **pravilnostna tabela** | truth table | vse kombinacije vhodov in izhod pri vsaki od njih |
| **vezje** | circuit | vrata, povezana z žicami |
| **realizirati** | to build with gates | iz enačbe narediti vezje |
| **minterm** $`m_i`$ | minterm | IN **vseh** spremenljivk, 1 je samo v eni vrstici |
| **maksterm** $`M_i`$ | maxterm | ALI **vseh** spremenljivk, 0 je samo v eni vrstici |
| **PDNO**, popolna disjunktivna normalna oblika | full sum form | mintermi, povezani z ALI |
| **PKNO**, popolna konjunktivna normalna oblika | full product form | makstermi, povezani z IN |
| **nivo** | level | skozi koliko vrat zapored gre signal, vrata NOT se ne štejejo (Zbirka p21) |

### Ideja

#### 1. Logična vrata

Zbirka in avditorne vaje uporabljajo pravokotne simbole (standard IEC). Znak v simbolu pove, kaj vrata delajo. Majhen krogec na izhodu pomeni »in nato obrni«.

| Vrata | Znak v simbolu | Krogec? | Zapis | Izhod je 1, ko |
|---|---|---|---|---|
| NOT (NE) | 1 | da | $`\overline{A}`$ | je vhod 0 |
| AND (IN) | & | ne | $`AB`$ | so vsi vhodi 1 |
| OR (ALI) | ≥1 | ne | $`A+B`$ | je vsaj en vhod 1 |
| NAND (NE-IN) | & | da | $`A\uparrow B=\overline{AB}`$ | je vsaj en vhod 0 |
| NOR (NE-ALI) | ≥1 | da | $`A\downarrow B=\overline{A+B}`$ | so vsi vhodi 0 |
| XOR | =1 | ne | $`A\oplus B=A\overline{B}+\overline{A}B`$ | sta vhoda **različna** |
| NXOR | =1 (ali samo =) | da pri =1, ne pri = | $`A\equiv B=AB+\overline{A}\,\overline{B}`$ | sta vhoda **enaka** |

Znaki so smiselni: »≥1« pomeni »na vhod pride vsaj ena 1«, »=1« pomeni »na vhod pride natanko ena 1« (pri dveh vhodih).

```text
        ____                ____
  A ---| &  |         A ---| &  |
       |    |--- f         |    |o--- f        o = obrne rezultat
  B ---|____|         B ---|____|
     f = AB               f = NOT(AB), to je NAND
```

Vsa dvovhodna vrata v eni tabeli:

| A | B | AND | OR | NAND | NOR | XOR | NXOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

#### 2. Pravilnostna tabela in številke vrstic

Pri $`n`$ spremenljivkah je $`2^n`$ vrstic: 2 spremenljivki dasta 4 vrstice, 3 dajo 8, 4 dajo 16. Vrstice vedno piši v vrstnem redu štetja: 000, 001, 010, 011 in tako naprej. Potem je **številka vrstice** kar dvojiško število, ki ga preberemo z vhodov. Vrstica $`101`$ je vrstica 5. $`x_1`$ je skrajno levi bit z največjo utežjo.

#### 3. Od tabele do enačbe: PDNO

Poglej vrstice, kjer je $`f=1`$. Za vsako napiši IN vseh spremenljivk. Spremenljivka, ki je 0, dobi črto. Nato jih poveži z ALI.

Vrstica 5 ($`101`$) da $`m_5=x_1\overline{x_2}x_3`$. Ta produkt je 1 v vrstici 5 in 0 povsod drugje. Kratek zapis vsote mintermov je $`f=\Sigma\,1,2,3,5`$.

#### 4. Od tabele do enačbe: PKNO

Poglej vrstice, kjer je $`f=0`$. Za vsako napiši ALI vseh spremenljivk. Zdaj velja **nasprotno** pravilo: črto dobi spremenljivka, ki je **1**. Nato jih poveži z IN.

Vrstica 4 ($`100`$) da $`(\overline{x_1}+x_2+x_3)`$. Ta vsota je 0 v vrstici 4 in 1 povsod drugje.

#### 5. Past: številke makstermov tečejo nazaj

Pri tem predmetu indeks maksterma **ni** številka vrstice. Poglej Zbirko p22, kjer je $`M_4=x_1+\overline{x_2}+\overline{x_3}`$, »ker je 4 dvojiško 100«. Pravilo je isto kot pri mintermih: bit 1 pomeni brez črte, bit 0 pomeni s črto. Isto pravilo je v Zbirki p27-28 ter v predavanju 3 p8, p10, p12 in p14.

Zato je $`M_i`$ tisti, ki je 0 v vrstici $`2^n-1-i`$:

```math
M_i=\overline{m_{\,2^n-1-i}}
```

Pri 3 spremenljivkah je $`2^3-1=7`$, zato je vsota obeh številk vedno 7:

| Vrstica, kjer je $`f=0`$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Vhodi | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
| Oklepaj, ki ga napišeš | $`x_1+x_2+x_3`$ | $`x_1+x_2+\overline{x_3}`$ | $`x_1+\overline{x_2}+x_3`$ | $`x_1+\overline{x_2}+\overline{x_3}`$ | $`\overline{x_1}+x_2+x_3`$ | $`\overline{x_1}+x_2+\overline{x_3}`$ | $`\overline{x_1}+\overline{x_2}+x_3`$ | $`\overline{x_1}+\overline{x_2}+\overline{x_3}`$ |
| **Njegovo ime tukaj (FE)** | $`M_7`$ | $`M_6`$ | $`M_5`$ | $`M_4`$ | $`M_3`$ | $`M_2`$ | $`M_1`$ | $`M_0`$ |
| Njegovo ime v mnogih drugih knjigah | $`M_0`$ | $`M_1`$ | $`M_2`$ | $`M_3`$ | $`M_4`$ | $`M_5`$ | $`M_6`$ | $`M_7`$ |

Oklepaj je povsod enak, drugačno je samo ime. Pri 4 spremenljivkah je vsota obeh številk 15.

To je najpomembneje takrat, ko je funkcija na izpitu **podana** s Π (velika grška črka P, »produkt«). $`f=\Pi\,0,2,3,7`$ pri 3 spremenljivkah pomeni, da je $`f=0`$ v vrsticah 7, 5, 4 in 0. Večina spletnih strani, kalkulatorjev in orodij UI to prebere ravno obratno.

### Rešimo skupaj

#### Lahko: od enačbe do tabele in vezja, $`f=AB+\overline{C}`$ (Zbirka p12-13)

»Stroj se zažene, ko sta stikali A **in** B vklopljeni **ali** ko je C izklopljen.«

Za vsak del naredi pomožni stolpec, nato jih združi.

| Vrstica | A | B | C | AB | $`\overline{C}`$ | f |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| 2 | 0 | 1 | 0 | 0 | 1 | 1 |
| 3 | 0 | 1 | 1 | 0 | 0 | 0 |
| 4 | 1 | 0 | 0 | 0 | 1 | 1 |
| 5 | 1 | 0 | 1 | 0 | 0 | 0 |
| 6 | 1 | 1 | 0 | 1 | 1 | 1 |
| 7 | 1 | 1 | 1 | 1 | 0 | 1 |

Vezje: kar izračunaš nazadnje, so vrata najbliže izhodu. Tukaj je to OR.

```text
  A ---[ & ]
  B ---[   ]-----[ ≥1 ]
                 [    ]--- f
  C ---[ 1 ]o----[    ]
```

Vezje bereš v drugo smer: začni pri vhodih in na vsako žico napiši izraz, dokler ne prideš do $`f`$.

#### Izpitna raven: stavek, tabela, PDNO, PKNO (po zgledu Zbirka 1.6, p15 in 1.12, p20-22)

»Črpalka dela, ko je senzor $`x_1`$ vklopljen in $`x_2`$ izklopljen, ali ko je $`x_1`$ izklopljen in $`x_3`$ vklopljen. Zapiši funkcijo, pravilnostno tabelo in obe popolni obliki.«

**Korak 1, od stavka do enačbe.** »In« je IN, »ali« je ALI, »izklopljen« je črta.

```math
f=x_1\overline{x_2}+\overline{x_1}x_3
```

**Korak 2, tabela.**

| Vrstica | $`x_1`$ | $`x_2`$ | $`x_3`$ | $`x_1\overline{x_2}`$ | $`\overline{x_1}x_3`$ | f |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 2 | 0 | 1 | 0 | 0 | 0 | 0 |
| 3 | 0 | 1 | 1 | 0 | 1 | 1 |
| 4 | 1 | 0 | 0 | 1 | 0 | 1 |
| 5 | 1 | 0 | 1 | 1 | 0 | 1 |
| 6 | 1 | 1 | 0 | 0 | 0 | 0 |
| 7 | 1 | 1 | 1 | 0 | 0 | 0 |

**Korak 3, PDNO.** Enice so v vrsticah 1, 3, 4, 5. Črta je tam, kjer je vhod 0.

```math
f=\overline{x_1}\,\overline{x_2}x_3+\overline{x_1}x_2x_3+x_1\overline{x_2}\,\overline{x_3}+x_1\overline{x_2}x_3=\Sigma\,1,3,4,5
```

**Korak 4, PKNO.** Ničle so v vrsticah 0, 2, 6, 7. Črta je tam, kjer je vhod 1.

```math
f=(x_1+x_2+x_3)(x_1+\overline{x_2}+x_3)(\overline{x_1}+\overline{x_2}+x_3)(\overline{x_1}+\overline{x_2}+\overline{x_3})
```

**Korak 5, številke makstermov.** Številko vsake vrstice z ničlo odštej od 7: $`7-0=7`$, $`7-2=5`$, $`7-6=1`$, $`7-7=0`$.

```math
f=M_7M_5M_1M_0=\Pi\,0,1,5,7
```

**Korak 6, preverjanje.** Število vrstic z enico (4) in število vrstic z ničlo (4) morata skupaj dati 8. Preveri še en oklepaj: v vrstici 6 ($`110`$) je tretji oklepaj $`0+0+0=0`$, zato je $`f=0`$. Pravilno.

**Bližnjica od Σ do Π brez tabele:** manjkajoče vrstice so 0, 2, 6, 7. Vsako odštej od 7. To je vse.

### Zdaj ti

1. »Ventilator dela, ko je glavno stikalo A vklopljeno in je temperaturni senzor B vklopljen ali okenski kontakt C izklopljen.« Zapiši $`f`$ in naštej vrstice, kjer je $`f=1`$.
2. Za $`f=(A\oplus B)+AC`$ zapiši $`\Sigma`$ in $`\Pi`$ v številčenju FE ter PKNO s črkami.
3. Vezje ima vrata AND z vhodoma A in B ter vrata XOR z vhodoma B in C. Oba izhoda gresta v vrata NOR, njihov izhod je $`f`$. Zapiši enačbo, PDNO s črkami in $`\Pi`$.

<details>
<summary>Odgovori</summary>

1. $`f=A(B+\overline{C})`$. Oklepaj je nujen: A mora biti vklopljen v vsakem primeru. $`f=1`$ v vrsticah 4, 6, 7.

2. XOR je 1 v vrsticah 2, 3, 4, 5. $`AC`$ je 1 v vrsticah 5, 7. Skupaj $`f=\Sigma\,2,3,4,5,7`$. Ničle so v vrsticah 0, 1, 6, zato so indeksi 7, 6, 1: $`f=\Pi\,1,6,7`$. S črkami: $`f=(A+B+C)(A+B+\overline{C})(\overline{A}+\overline{B}+C)`$.

3. $`f=\overline{AB+(B\oplus C)}`$. Funkcija je 1 samo, ko je $`AB=0`$ in $`B=C`$: vrstice 0 (000), 3 (011), 4 (100). $`f=\overline{A}\,\overline{B}\,\overline{C}+\overline{A}BC+A\overline{B}\,\overline{C}`$. Vrstice z ničlo so 1, 2, 5, 6, 7, zato je $`f=\Pi\,0,1,2,5,6`$.

</details>

### Se ti je zataknilo?

- **Zamenjane črte v PKNO.** Za enice (PDNO): črta tam, kjer je vhod 0. Za ničle (PKNO): črta tam, kjer je vhod 1. Oklepaj preizkusi z njegovo vrstico, dati mora 0.
- **Π, prebran kot številke vrstic.** Pri tem predmetu najprej odštej od $`2^n-1`$. Če oklepaje zapišeš še s črkami, te bralec ne more narobe razumeti.
- **Zamenjava XOR in OR.** Razlikujeta se samo v zadnji vrstici: $`1+1=1`$, toda $`1\oplus1=0`$.
- **Trivhodna vrata NAND niso dvoje vrat NAND zapored.** $`\overline{ABC}`$ ni $`(A\uparrow B)\uparrow C`$ (predavanje 3 p27).

### Gotovo, ko

Nekdo ti da poljubnih 8 ničel in enic, ti pa v 5 minutah zapišeš tabelo, PDNO, PKNO, Σ in Π, številke v Σ in Π pa so pravilne že v prvem poskusu.

### Naprej

1. **Preleti (20 min).** Predavanje [3 Preklopne funkcije in logična vrata](<../originals/Digitalne strukture/1 Predavanja/3 Preklopne funkcije in logična vrata.pdf>): p18-21 in p25-27 (vrata), nato p8-14 (mintermi, makstermi, PDNO, PKNO). Na p12 poglej majhni tabeli indeksov, ki kažeta obrnjeno številčenje. Strani p3-7 in p15-17 (Karnaughovi diagrami) pusti za L3.
2. **Uči se.** [Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) 1.5 (p14), 1.6 (p15), 1.7 (p15-16), 1.8 (p16-17), 1.10 (p18).
3. **Uči se, najpomembnejša naloga.** 1.12 (p20-23). Danes naredi popolni obliki: PDNO spodaj na p20 in PKNO na p22. Minimalni obliki samo preberi, v L3 ju s Karnaughovim diagramom dobiš hitreje.
4. **Test, brez zapiskov.** D1.3 (p34-35), D1.7 (p36), D1.8 (p36).
5. **Ostanek iz L1,** če je čas. 1.9 b in c (p17), D1.5 a (p35), [AV1](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV1 - Booleova algebra in preklopne funkcije.pdf>) naloga 3 c (p8).
6. **Rezerva.** 1.11 (p18-20): najmanj čipov. Na seznamu štirih čipov na p19 piše »trivhodnim NOR«. To je tiskarska napaka: enačba, risba, stavek nad seznamom in Slika 1.3 na p20 imajo vsi trivhodna vrata **OR** (74HC4075). D1.13 (p38): naredi tabelo, nato zapiši PDNO. D1.4 (p35): samo imena čipov, 5 minut.

---

## L3 · Karnaughovi diagrami in minimalne oblike

*pet 29. jan, 09:00-12:00*

### V enem stavku

Karnaughov diagram je pravilnostna tabela, zložena v majhno mrežo, v kateri na oko vidiš, katere vrstice se združijo v en krajši člen. Čim krajša je formula, tem manj vrat moraš kupiti in prispajkati.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **Karnaughov diagram** | Karnaugh map, K-map | pravilnostna tabela, narisana kot mreža, eno polje za vsako vrstico tabele |
| **Veitchev diagram** | Veitch diagram | ista mreža, le da na robovih črta označuje, kje je spremenljivka 1 |
| **minterm** $`m_i`$ | minterm | produkt vseh spremenljivk, ki je 1 v natanko eni vrstici, to je v vrstici številka i |
| **maksterm** $`M_i`$ | maxterm | vsota vseh spremenljivk, ki je 0 v natanko eni vrstici (pozor pri njegovi številki, glej spodaj) |
| **sosednja polja** | neighbours | polji, ki se razlikujeta v natanko eni spremenljivki |
| **obkrožiti** | to circle a group | narisati zanko okoli 1, 2, 4, 8 ali 16 sosednjih polj |
| **MDNO**, minimalna disjunktivna normalna oblika | minimal sum of products | najkrajši »produkti, povezani s +«, prebereš jo iz enic |
| **MKNO**, minimalna konjunktivna normalna oblika | minimal product of sums | najkrajše »vsote, zmnožene med seboj«, prebereš jo iz ničel |
| **poljubna vrednost**, X | don't care | vhod, ki se nikoli ne pojavi, zato lahko izbereš 0 ali 1 |
| **realizacijski par** {A, B} | realisation pair | A = število vseh vhodov v vrata, B = število vrat |

Popolni obliki z vsemi mintermi oziroma makstermi sta **PDNO** in **PKNO** (P = **popolna**). Poznaš ju iz L2.

### Ideja

**Zakaj se sosedi združijo.** Poglej produkta, ki se razlikujeta samo v eni spremenljivki:

```math
x_1 x_2 x_3 + x_1 \overline{x_2} x_3 = x_1 x_3 (x_2 + \overline{x_2}) = x_1 x_3 \cdot 1 = x_1 x_3
```

$`x_2`$ je v enem 1 in v drugem 0, torej na rezultat ne vpliva in odpade. Diagram ti samo pomaga, da take pare hitro najdeš.

**Mreža.** Stolpci so $`x_1 x_2`$, vrstice so $`x_3`$ ali $`x_3 x_4`$. Število v posameznem polju je številka vrstice v pravilnostni tabeli.

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 2 | 6 | 4 |
| **1** | 1 | 3 | 7 | 5 |

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 0 | 4 | 12 | 8 |
| **01** | 1 | 5 | 13 | 9 |
| **11** | 3 | 7 | 15 | 11 |
| **10** | 2 | 6 | 14 | 10 |

Vrstni red je 00, 01, **11, 10**, ne 00, 01, 10, 11. To je Grayev vrstni red: pri vsakem koraku se spremeni samo en bit. Zato so polja, ki ležijo drugo ob drugem, res sosednja. Tudi stolpca 10 in 00 se razlikujeta v enem bitu, zato se **levi rob stika z desnim, zgornji pa s spodnjim**. Tudi štirje vogali se stikajo.

**Pravila za obkroževanje**

1. Skupina ima 1, 2, 4, 8 ali 16 polj in je pravokotnik (lahko gre čez rob). Nikoli 3, nikoli 6.
2. Vsaka skupina naj bo čim večja. Dvakrat večja skupina pomeni eno spremenljivko manj.
3. Skupin naj bo čim manj. Skupine se lahko prekrivajo.
4. Vsaka skupina mora pokriti vsaj eno polje, ki ga ne pokrije nobena druga. Sicer ni potrebna.

Začni s poljem, za katero obstaja samo ena možna največja skupina. Ta skupina je zanesljivo v rešitvi. Nato poglej, kaj še ostane.

**Kako prebereš skupino.** Poglej vsako spremenljivko posebej:

- v vsej skupini je enaka: obdrži jo,
- znotraj skupine se spreminja: izpusti jo.

| Obkrožiš | Oblika | Obdržana spremenljivka je 0 | Obdržana spremenljivka je 1 | Zapiši |
|---|---|---|---|---|
| enice | MDNO | s črto, $`\overline{x}`$ | brez črte, $`x`$ | za vsako skupino produkt, poveži s + |
| ničle | MKNO | brez črte, $`x`$ | s črto, $`\overline{x}`$ | za vsako skupino vsoto, zmnoži |

Pri ničlah je vse obratno. Razlog: če obkrožiš ničle, dobiš $`\overline{f}`$, De Morgan pa spremeni $`\overline{\overline{x_1} x_3}`$ v $`(x_1 + \overline{x_3})`$.

**Poljubne vrednosti.** V polje vpiši X. Ko obkrožaš enice, lahko X dodaš skupini, če jo s tem povečaš. Če ne pomaga, ga pusti zunaj. X ti nikoli ni treba pokriti. Ko obkrožaš ničle, lahko X na enak način dodaš ničlam. Primer: vezje, ki da 1, ko je števka BCD (0 do 9 s štirimi biti) enaka 5 ali več. Kode od 10 do 15 se nikoli ne pojavijo.

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 0 | 0 | X | 1 |
| **01** | 0 | 1 | X | 1 |
| **11** | 0 | 1 | X | X |
| **10** | 0 | 1 | X | X |

Z X postaneta stolpca 11 in 10 ena skupina osmih polj: $`x_1`$. Ostanek da dve skupini po štiri:

```math
f = x_1 + x_2 x_4 + x_2 x_3
```

Brez X so potrebni trije produkti s po tremi spremenljivkami: $`x_1 \overline{x_2}\,\overline{x_3} + \overline{x_1} x_2 x_4 + \overline{x_1} x_2 x_3`$.

**Samo NAND ali samo NOR.** Formulo dvakrat negiraj (s tem se nič ne spremeni), nato na notranji črti uporabi De Morgana.

```math
f = ab + cd = \overline{\overline{ab + cd}} = \overline{\overline{ab} \cdot \overline{cd}}
```

Troje vrat NAND. Torej gre **MDNO v NAND**: risba je ista kot pri AND-OR, le da vsaka vrata postanejo NAND.

```math
f = (a+b)(c+d) = \overline{\overline{(a+b)(c+d)}} = \overline{\overline{(a+b)} + \overline{(c+d)}}
```

Troje vrat NOR. Torej gre **MKNO v NOR**.

Ena past: člen z eno samo črko gre naravnost v zadnja vrata, in sicer **negiran**. Na primer, $`x_1 + x_2\overline{x_3}`$ postane $`\overline{\overline{x_1} \cdot \overline{x_2 \overline{x_3}}}`$.

**Realizacijski par {A, B}.** Definicija je v Zbirki p23: A je število vseh vhodov, B je število vseh logičnih vrat v vezju. Šteješ takole:

- A: pri vsakih vratih v vezju preštej vhodne žice, tudi tiste, ki gredo v **zadnja** vrata. Seštej jih.
- B: preštej vrata, tudi zadnja.
- Negatorjev za $`\overline{x}`$ ne šteješ, če naloga pove, da sta na voljo obe obliki (**»spremenljivke v negirani in nenegirani obliki«**).

Za $`x_1 + x_2\overline{x_3}`$ z NAND: prva vrata imajo 2 vhoda, zadnja imajo 2 vhoda ($`\overline{x_1}`$ in izhod prvih vrat). Par {4, 2}. Za $`(x_1+x_2)(x_1+\overline{x_3})`$ z NOR: 2 + 2 + 2 vhodov, 3 vrata. Par {6, 3}. Funkcija je ista (to je funkcija iz naloge 1.17), zato zmaga NAND.

Manjše je boljše. Ko v nalogi piše **»v smislu realizacijskega para omogočajo optimalno realizacijo«**, hoče tole: obe minimalni obliki, oba para, izberi manjšega in ga nariši.

### Rešimo skupaj

**Lahko.** Minimiziraj $`f(x_1,x_2,x_3) = \sum 0, 2, 4, 6, 7`$.

Znak $`\sum`$ našteje vrstice, kjer je f = 1. V polja 0, 2, 4, 6, 7 vpiši enice, drugam ničle.

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 1 | 1 | 1 |
| **1** | 0 | 0 | 1 | 0 |

Korak 1, največja skupina. Cela vrstica $`x_3 = 0`$ so štiri enice. $`x_1`$ se spreminja, $`x_2`$ se spreminja, ostane samo $`x_3 = 0`$. Člen: $`\overline{x_3}`$.

Korak 2, kaj še ostane. Samo polje 7 (stolpec 11, vrstica 1). Samo zase bi dalo $`x_1 x_2 x_3`$. Tudi sosed nad njim je 1, zato vzemi oba: stolpec 11. $`x_3`$ se spreminja in odpade. Člen: $`x_1 x_2`$.

```math
f_{MDNO} = \overline{x_3} + x_1 x_2
```

Korak 3, isto z ničlami. Ničle so v poljih 1, 3, 5.

- Polji 1 in 3: ostaneta $`x_1 = 0`$ in $`x_3 = 1`$. Pri ničlah obrnemo: $`(x_1 + \overline{x_3})`$.
- Polji 1 in 5: čez rob, stolpca 00 in 10. Ostaneta $`x_2 = 0`$ in $`x_3 = 1`$: $`(x_2 + \overline{x_3})`$.

```math
f_{MKNO} = (x_1 + \overline{x_3})(x_2 + \overline{x_3})
```

Preverimo: zmnoži s pravilom $`(a+c)(b+c) = ab + c`$. Dobiš $`x_1 x_2 + \overline{x_3}`$, isto funkcijo.

**Izpitna raven** (funkcija je moja, naloga pa iste vrste kot AV2 p13 in 1.17). Zapiši $`f(x_1,x_2,x_3,x_4) = \sum 0, 1, 2, 5, 8, 9, 10`$ v MDNO in MKNO ter jo realiziraj z NAND ali NOR, kar da boljši realizacijski par. Na voljo sta $`x`$ in $`\overline{x}`$.

Korak 1, diagram.

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 0 | 0 | 1 |
| **01** | 1 | 1 | 0 | 1 |
| **11** | 0 | 0 | 0 | 0 |
| **10** | 1 | 0 | 0 | 1 |

Korak 2, enice.

- Polje 2 (stolpec 00, vrstica 10): njegova največja skupina so **štirje vogali** 0, 2, 8, 10. $`x_1`$ se spreminja, $`x_3`$ se spreminja. Ostaneta $`x_2 = 0`$, $`x_4 = 0`$: $`\overline{x_2}\,\overline{x_4}`$.
- Polje 9 (stolpec 10, vrstica 01): skupina 0, 1, 8, 9, zgornji dve vrstici čez levi in desni rob. Ostaneta $`x_2 = 0`$, $`x_3 = 0`$: $`\overline{x_2}\,\overline{x_3}`$.
- Polje 5 (stolpec 01, vrstica 01): samo en sosed je 1, polje 1. Skupina 1, 5: ostanejo $`x_1 = 0`$, $`x_3 = 0`$, $`x_4 = 1`$: $`\overline{x_1}\,\overline{x_3} x_4`$.

Vseh sedem enic je pokritih:

```math
f_{MDNO} = \overline{x_2}\,\overline{x_4} + \overline{x_2}\,\overline{x_3} + \overline{x_1}\,\overline{x_3} x_4
```

Korak 3, ničle. Te so v 3, 4, 6, 7, 11, 12, 13, 14, 15.

- Vrstica 11, polja 3, 7, 15, 11: ostaneta $`x_3 = 1`$, $`x_4 = 1`$. Obrni: $`(\overline{x_3} + \overline{x_4})`$.
- Stolpec 11, polja 12, 13, 15, 14: ostaneta $`x_1 = 1`$, $`x_2 = 1`$. Obrni: $`(\overline{x_1} + \overline{x_2})`$.
- Polja 4, 12, 6, 14, stolpca 01 in 11, zgornja in spodnja vrstica: ostaneta $`x_2 = 1`$, $`x_4 = 0`$. Obrni: $`(\overline{x_2} + x_4)`$.

```math
f_{MKNO} = (\overline{x_3} + \overline{x_4})(\overline{x_1} + \overline{x_2})(\overline{x_2} + x_4)
```

Korak 4, realizacijska para.

| Oblika | Vrata na prvem nivoju | Zadnja vrata | {A, B} |
|---|---|---|---|
| MDNO, NAND | 2 + 2 + 3 = 7 vhodov, 3 vrata | 3 vhodi, 1 vrata | {10, 4} |
| MKNO, NOR | 2 + 2 + 2 = 6 vhodov, 3 vrata | 3 vhodi, 1 vrata | **{9, 4}** |

Število vrat je enako, z NOR je en vhod manj. NOR zmaga.

Korak 5, dvakrat negiraj in nariši.

```math
f = \overline{\overline{(\overline{x_3} + \overline{x_4})} + \overline{(\overline{x_1} + \overline{x_2})} + \overline{(\overline{x_2} + x_4)}}
```

| Vrata | Vrsta | Vhodi | Izhod |
|---|---|---|---|
| G1 | NOR | $`\overline{x_3}`$, $`\overline{x_4}`$ | a |
| G2 | NOR | $`\overline{x_1}`$, $`\overline{x_2}`$ | b |
| G3 | NOR | $`\overline{x_2}`$, $`x_4`$ | c |
| G4 | NOR | a, b, c | f |

Korak 6, preizkusi eno vrstico. Vrstica 5 je $`x_1x_2x_3x_4 = 0101`$. a = NOR(1, 0) = 0, b = NOR(1, 0) = 0, c = NOR(0, 1) = 0, zato je f = NOR(0, 0, 0) = 1. V diagramu je 1. Dobro.

### Zdaj ti

1. Poišči MDNO in MKNO funkcije $`f(x_1,x_2,x_3) = \sum 1, 3, 5, 6, 7`$.
2. $`f(x_1,x_2,x_3,x_4) = \sum 0, 2, 8, 10, 11, 12, 13, 14, 15`$. Poišči MDNO, MKNO in oba para {A, B} ter povej, katera vrata izbereš.
3. $`f(x_1,x_2,x_3) = \prod 0, 1, 2, 6`$, makstermi so oštevilčeni kot v Zbirki. Poišči MDNO in MKNO.

<details>
<summary>Odgovori</summary>

1. Vrstica $`x_3 = 1`$ so štiri enice: $`x_3`$. Polje 6 se združi s 7: $`x_1 x_2`$.

   MDNO $`= x_3 + x_1 x_2`$. Ničle so 0, 2, 4: MKNO $`= (x_1 + x_3)(x_2 + x_3)`$.

2. Štirje vogali: $`\overline{x_2}\,\overline{x_4}`$. Stolpec 11: $`x_1 x_2`$. Polja 10, 11, 14, 15: $`x_1 x_3`$.

   MDNO $`= \overline{x_2}\,\overline{x_4} + x_1 x_2 + x_1 x_3`$, par {2+2+2+3, 4} = **{9, 4}**.

   Ničle: polja 1, 3, 5, 7, nato 4, 5, 6, 7, nato 1 in 9 čez rob. MKNO $`= (x_1 + \overline{x_4})(x_1 + \overline{x_2})(x_2 + x_3 + \overline{x_4})`$, par {2+2+3+3, 4} = {10, 4}. Izberi NAND.

3. Ključni korak: $`M_i`$ postavi ničlo v vrstico 7 - i. Zato so ničle v vrsticah 7, 6, 5, 1, enice pa v 0, 2, 3, 4.

   MDNO $`= \overline{x_2}\,\overline{x_3} + \overline{x_1} x_2`$, MKNO $`= (x_2 + \overline{x_3})(\overline{x_1} + \overline{x_2})`$.

   Če je tvoj rezultat $`x_2 x_3 + x_1 \overline{x_2}`$, so ničle pristale v vrsticah 0, 1, 2, 6. To je številčenje drugih knjig, ne te.

</details>

### Se ti je zataknilo?

- **Številke za $`\prod`$ tečejo v Zbirki in v predavanju 3 nazaj.** $`M_i`$ postavi 0 v vrstico $`2^n - 1 - i`$ (n = število spremenljivk): pri 3 spremenljivkah v vrstico 7 - i, pri 4 spremenljivkah v vrstico 15 - i. Dokaz: Zbirka p22 in p28, predavanje 3 p14. Mnoge knjige in spletne strani uporabljajo vrstico i, zato ti bo orodje s spleta dalo drugo funkcijo.
- **Vrstni red 00, 01, 10, 11 na robu diagrama.** Pred vsem drugim najprej napiši 00, 01, 11, 10. Zaradi napačnega vrstnega reda so napačne vse skupine.
- **Pozabljeni robovi.** Preden sprejmeš skupino z 1 ali 2 poljema, preveri levi in desni rob, zgornji in spodnji rob ter vogale.
- **Črte v MKNO.** Pri ničlah: spremenljivka je 1, zato dobi črto. Če si ne zaupaš, iz ničel zapiši $`\overline{f}`$ kot običajno MDNO, nato jo negiraj z De Morganom. Tako dela Zbirka p26.

Pravilni sta lahko dve rešitvi. Nalogi 1.14 a) in D1.10 imata vsaka dve različni, enako dolgi MDNO.

### Gotovo, ko

Vzameš funkcijo s 4 spremenljivkami in v 15 minutah brez zapiskov zapišeš MDNO, MKNO in oba para {A, B}, izbereš NAND ali NOR, narišeš vezje in preveriš dve vrstici tabele.

### Naprej

**Najprej preleti (10 min):** [predavanje 3](<../originals/Digitalne strukture/1 Predavanja/3 Preklopne funkcije in logična vrata.pdf>) p3-4 (diagram), p13-17 (od tabele do diagrama, Veitch), p30-36 (sosedi, minimizacija, pretvorba v NAND). [AV2](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV2 - Minimizacija funkcij.pdf>) p1-2, p6, p8.

**Uči se** ([Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>), rešitev pokrij in jo odkrivaj vrstico za vrstico):

| Naloga | Zbirka | Minute | Kaj te nauči |
|---|---|---|---|
| 1.12 | p20-23 | 10 | minimalni del: MDNO in MKNO iste tabele ter definicija realizacijskega para |
| 1.13 | p24-25 | 8 | prva obkroževanja, eno čez rob |
| 1.14 | p25-27 | 15 | MDNO in MKNO, dva pravilna odgovora, kakšna je nepotrebna skupina |
| 1.15 | p27-29 | 12 | $`\prod`$ in njegovo številčenje |
| 1.16 | p29 | 8 | Veitchev diagram |
| 1.17 | p29-31 | 15 | celotna pot: popolni obliki, minimalni obliki, vezji z NAND in NOR |
| 1.18 | p31-32 | 5 | NOT, AND, OR samo iz NAND |

**Test** (brez zapiskov): D1.9 in D1.10 (Zbirka p37, 15 min), D1.12 (p38, 7 min), AV2 naloga 5 (p13, 12 min).

AV2 nima natisnjenih rešitev, zato so tukaj moje:

<details>
<summary>Odgovori za AV2, naloge 4a, 4b in 5</summary>

**4a.** Enice v vrsticah 0, 1, 4, 6. PDNO $`= \overline{A}\,\overline{B}\,\overline{C} + \overline{A}\,\overline{B}C + A\overline{B}\,\overline{C} + AB\overline{C}`$. MDNO $`= \overline{A}\,\overline{B} + A\overline{C}`$. NAND: $`\overline{\overline{\overline{A}\,\overline{B}} \cdot \overline{A\overline{C}}}`$, par {6, 3}.

**4b.** Ničle v vrsticah 2, 3, 5, 7. PKNO $`= (A+\overline{B}+C)(A+\overline{B}+\overline{C})(\overline{A}+B+\overline{C})(\overline{A}+\overline{B}+\overline{C})`$. MKNO $`= (A+\overline{B})(\overline{A}+\overline{C})`$. NOR: $`\overline{\overline{(A+\overline{B})} + \overline{(\overline{A}+\overline{C})}}`$, par {6, 3}.

**5.** Na prosojnici ne piše, katero številčenje uporablja. Zbirka in predavanje 3 štejeta nazaj, zato to pričakujem tudi tukaj:

- Obrnjeno številčenje: enice v 0, 1, 3, 4, 5, 9, 11. MDNO $`= \overline{x_1}\,\overline{x_3} + \overline{x_2} x_4`$, par {6, 3}. MKNO $`= (\overline{x_1}+\overline{x_2})(\overline{x_2}+\overline{x_3})(\overline{x_1}+x_4)(\overline{x_3}+x_4)`$, par {12, 5}. Izberi NAND. To je natanko funkcija iz D1.9 d), kar je dober znak.
- Če učitelj uporablja vrstica = i: enice v 4, 6, 10, 11, 12, 14, 15. MDNO $`= x_1 x_3 + x_2 \overline{x_4}`$, par {6, 3}. MKNO $`= (x_1+x_2)(x_2+x_3)(x_1+\overline{x_4})(x_3+\overline{x_4})`$, par {12, 5}. Prav tako NAND.

V zapiskih s priprave na izpit 15. januarja preveri, katero številčenje velja na izpitu. Če zapiskov nimaš, uporabi obrnjeno in k odgovoru pripiši: »$`M_i = \overline{m_{2^n-1-i}}`$«.

</details>

**Rezerva:** AV2 nalogi 4a in 4b (p11, p12, po 8 min, naredi ju najprej), 1.19 (p32, samo operatorji AND, XOR in 1), D1.11 (p38), D1.15 (p40, pragovni element) in [AV4](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV4 - Naloge 11-13 (kombinacijska vezja).pdf>) naloga 13 (p3). Naloga 13 je ista funkcija kot D1.12: $`x_1\overline{x_2}\,\overline{x_3}`$, ena 3-vhodna vrata NOR z $`\overline{x_1}, x_2, x_3`$, par {3, 1}.

---

## L4 · Multipleksor, dekodirnik, seštevalnik, primerjalnik

*pet 29. jan, 14:00-17:00*

### V enem stavku

To so že pripravljeni bloki, ki preklapljajo, izbirajo, seštevajo in primerjajo bite, zato lahko vezje sestaviš iz nekaj čipov namesto iz več deset posameznih vrat.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **kombinacijsko vezje** | combinational circuit | izhod je odvisen samo od trenutnih vhodov, pomnjenja ni |
| **kodirnik** | encoder | vhodov je veliko, na izhodu je številka aktivnega |
| **kodirnik s prioriteto** | priority encoder | če je aktivnih več vhodov, šteje najvišji |
| **dekodirnik** | decoder | na vhodu je število, natanko en izhod postane 1 |
| **multipleksor** | multiplexer, MUX | stikalo: izbere enega od mnogih podatkovnih vhodov |
| **demultipleksor** | demultiplexer | obratno stikalo: en vhod pošlje na enega od mnogih izhodov |
| **naslovni** ali **izbirni vhod** | address (select) input | stikalu pove, kateri vhod ali izhod naj izbere, $`A_i`$ ali $`S_i`$ |
| **podatkovni vhod** | data input | vrednost, ki gre skozi, $`D_i`$ |
| **vhod E (enable)** | enable | vklopi ali izklopi celoten blok |
| **polovični, polni seštevalnik** | half adder, full adder | sešteje dva bita oziroma dva bita in prenos |
| **prenos** | carry | bit, ki gre na naslednje mesto, $`C_i`$ |
| **odštevalnik, sposojeni bit** | subtractor, borrow | odšteva in si sposodi z naslednjega mesta, $`B_i`$ |
| **primerjalnik** | comparator | pove, ali sta števili enaki oziroma katero je večje |

Ime »4/1« pomeni 4 podatkovne vhode in 1 izhod. »2/4« pomeni 2 vhoda in 4 izhode.

### Ideja

**Kodirnik in dekodirnik.** Predstavljaj si 4 hišne zvonce. Kodirnik spremeni »zvoni zvonec 2« v število 10 (dvojiško 2). Dekodirnik naredi obratno: dobi 10 in prižge lučko 2.

Dekodirnik 2/4, kjer je $`A_1`$ naslovni bit z večjo utežjo:

| $`A_1`$ | $`A_0`$ | $`y_3`$ | $`y_2`$ | $`y_1`$ | $`y_0`$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 |

Vsak izhod je 1 samo v eni vrstici. Zato je **vsak izhod dekodirnika minterm**: $`y_0 = \overline{A_1}\,\overline{A_0}`$, $`y_1 = \overline{A_1}A_0`$, $`y_2 = A_1\overline{A_0}`$, $`y_3 = A_1A_0`$.

**Dekodirnik + OR = poljubna funkcija.** Zapiši f kot vsoto mintermov, vzemi ustrezne izhode in jih poveži z enimi vrati OR. Za $`f(x_1,x_2,x_3) = \sum 1, 2, 4`$ uporabi dekodirnik 3/8 in $`f = y_1 + y_2 + y_4`$. Minimizirati ni treba ničesar.

Pravi čipi imajo pogosto **negirane izhode** (majhen krogec, aktivni izhod = 0). Takrat uporabi NAND na enicah ali AND na ničlah. Krogec pri E pomeni, da čip vklopi 0 (AV3 p6).

**MUX = pravilnostna tabela v strojni obliki.** MUX 4/1 dela takole:

| $`A_1`$ | $`A_0`$ | f |
|---|---|---|
| 0 | 0 | $`D_0`$ |
| 0 | 1 | $`D_1`$ |
| 1 | 0 | $`D_2`$ |
| 1 | 1 | $`D_3`$ |

```math
f = \overline{A_1}\,\overline{A_0}D_0 + \overline{A_1}A_0D_1 + A_1\overline{A_0}D_2 + A_1A_0D_3
```

Spremenljivke priključi na naslov, na podatkovne vhode pa prepiši stolpec f iz pravilnostne tabele. MUX potem sam prebere pravo vrstico. Na risbah v Zbirki ima večjo utež **levi** naslovni vhod, zgornji podatkovni vhod pa je $`D_0`$.

- Število naslovnih vhodov = število spremenljivk: na podatkovnih vhodih sta samo 0 in 1.
- En naslovni vhod manj: zadnja spremenljivka ostane, na vsakem podatkovnem vhodu je nekaj od **0, 1, x, $`\overline{x}`$**.

**Demultipleksor.** En podatkovni vhod E in $`y_i = m_i \cdot E`$. Pri tem je $`m_i`$ minterm naslova. Postavi E = 1 in imaš dekodirnik. Če na E priključiš spremenljivko, ta pomnoži vsak izhod, in tako prihraniš en naslovni vhod.

**Seštevalnik.** Seštevanje bitov na roke: 0+0 = 0, 0+1 = 1, 1+1 = 10, torej napiši 0 in prenesi 1. **Polovični seštevalnik** sešteje dva bita:

```math
S = A \oplus B \qquad C = A \cdot B
```

**Polni seštevalnik** upošteva še prenos z mesta na desni, $`C_{i-1}`$:

| $`A_i`$ | $`B_i`$ | $`C_{i-1}`$ | $`C_i`$ | $`S_i`$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

Tabele se ne uči na pamet. Preštej enice na vhodih in število zapiši dvojiško: 0 = 00, 1 = 01, 2 = 10, 3 = 11. To je $`C_i S_i`$.

```math
S_i = A_i \oplus B_i \oplus C_{i-1} \qquad C_i = A_iB_i + A_iC_{i-1} + B_iC_{i-1}
```

Za daljša števila postavi polne seštevalnike v vrsto. Vsak prenos gre v naslednjega. Prvi prenos je 0. To je **serijski seštevalnik** (ripple adder).

```
 A2 B2        A1 B1        A0 B0
  |  |         |  |         |  |
 [ FA ] <-C1- [ FA ] <-C0- [ FA ] <- 0
C2  |            |            |
    S2           S1           S0
```

**Odštevalnik na kratko.** Pri X - Y s sposojenim bitom $`B_{i-1}`$ z desne ima razlika isto formulo kot vsota, $`D_i = X_i \oplus Y_i \oplus B_{i-1}`$ (tukaj D pomeni razliko, ne podatkovnega vhoda). Drugačen je sposojeni bit:

```math
B_i = \overline{X_i}Y_i + \overline{X_i}B_{i-1} + Y_iB_{i-1}
```

Sposodiš si, ko je X premajhen. V praksi lahko uporabiš tudi seštevalnik in prišteješ **dvojiški komplement** števila Y, predavanje 4 p35-36.

**Primerjalnik.** NXOR da 1, ko sta bita enaka. Števili sta enaki, ko so enaki vsi njuni biti, torej: en NXOR za vsak bit, nato en AND. Za »večje« začni pri levem bitu. Odloči prvo mesto, kjer se bita razlikujeta. Za dvobitni števili:

```math
[A > B] = A_1\overline{B_1} + (\overline{A_1 \oplus B_1})\,A_0\overline{B_0}
```

Z besedami: zmaga levi bit, ali pa sta leva bita enaka in zmaga desni.

### Rešimo skupaj

**Lahko.** Realiziraj $`f(x_1,x_2,x_3) = \sum 1, 4, 6, 7`$ a) z MUX 8/1, b) z MUX 4/1.

Zapiši tabelo in po vsaki drugi vrstici nariši črto, tako da je $`x_1x_2`$ znotraj vsakega para enak.

| $`x_1`$ | $`x_2`$ | $`x_3`$ | f | par, primerjaj f z $`x_3`$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | |
| 0 | 0 | 1 | 1 | enako kot $`x_3`$, torej $`D_0 = x_3`$ |
| 0 | 1 | 0 | 0 | |
| 0 | 1 | 1 | 0 | vedno 0, torej $`D_1 = 0`$ |
| 1 | 0 | 0 | 1 | |
| 1 | 0 | 1 | 0 | nasprotno od $`x_3`$, torej $`D_2 = \overline{x_3}`$ |
| 1 | 1 | 0 | 1 | |
| 1 | 1 | 1 | 1 | vedno 1, torej $`D_3 = 1`$ |

a) MUX 8/1, naslov $`x_1x_2x_3`$: prepiši stolpec f. $`D_0 \ldots D_7`$ = 0, 1, 0, 0, 1, 0, 1, 1.

b) MUX 4/1, naslov $`x_1x_2`$: $`D_0 = x_3`$, $`D_1 = 0`$, $`D_2 = \overline{x_3}`$, $`D_3 = 1`$.

Preveri vrstico 4 = 100: naslov je 10, torej $`D_2 = \overline{x_3} = \overline{0} = 1`$. Pravilno.

**Izpitna raven** (primerjalnik iz laboratorijskih vaj, AV3 p5). Dve 2-bitni števili $`A = A_1A_0`$ in $`B = B_1B_0`$. Izhod f mora biti 1, ko je A > B. Uporabi en MUX 8/1 z naslovom $`A_1, A_0, B_1`$.

Korak 1. Štiri spremenljivke, trije naslovni vhodi. Ostane torej $`B_0`$, na vsakem podatkovnem vhodu pa bo 0, 1, $`B_0`$ ali $`\overline{B_0}`$.

Korak 2. Pojdi skozi vseh osem naslovov. Pri vsakem se dvakrat vprašaj, ali je A > B: pri $`B_0 = 0`$ in pri $`B_0 = 1`$.

| Naslov $`A_1A_0B_1`$ | A | B, če je $`B_0=0`$ | B, če je $`B_0=1`$ | f pri $`B_0=0`$ | f pri $`B_0=1`$ | Podatkovni vhod |
|---|---|---|---|---|---|---|
| 000 | 0 | 0 | 1 | 0 | 0 | $`D_0 = 0`$ |
| 001 | 0 | 2 | 3 | 0 | 0 | $`D_1 = 0`$ |
| 010 | 1 | 0 | 1 | 1 | 0 | $`D_2 = \overline{B_0}`$ |
| 011 | 1 | 2 | 3 | 0 | 0 | $`D_3 = 0`$ |
| 100 | 2 | 0 | 1 | 1 | 1 | $`D_4 = 1`$ |
| 101 | 2 | 2 | 3 | 0 | 0 | $`D_5 = 0`$ |
| 110 | 3 | 0 | 1 | 1 | 1 | $`D_6 = 1`$ |
| 111 | 3 | 2 | 3 | 1 | 0 | $`D_7 = \overline{B_0}`$ |

Korak 3. Nariši: naslov $`A_1`$ (levo), $`A_0`$, $`B_1`$. Podatki od zgoraj navzdol: 0, 0, $`\overline{B_0}`$, 0, 1, 0, 1, $`\overline{B_0}`$. Isto vezje je narisano na AV5 p8.

Korak 4. Primerjaj z vezjem iz vrat. Karnaughov diagram iste funkcije s skupinami 8, 9, 12, 13, nato 12, 14, nato 4, 12:

| B1B0 \ A1A0 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 0 | 1 | 1 | 1 |
| **01** | 0 | 0 | 1 | 1 |
| **11** | 0 | 0 | 0 | 0 |
| **10** | 0 | 0 | 1 | 0 |

```math
f_{MDNO} = A_1\overline{B_1} + A_1A_0\overline{B_0} + A_0\overline{B_1}\,\overline{B_0}
```

Z NAND so to 4 vrata in 11 vhodov, par {11, 4}. Z MUX zadostujeta en čip in en negator.

Korak 5. Preveri en primer: A = 3, B = 2, torej $`A_1A_0B_1B_0 = 1110`$. Naslov je 111, $`D_7 = \overline{0} = 1`$. In 3 > 2 res drži.

### Zdaj ti

1. MUX 4/1 ima naslov $`x_1`$ (levo), $`x_2`$ in podatke $`D_0 = 0`$, $`D_1 = x_3`$, $`D_2 = 1`$, $`D_3 = \overline{x_3}`$. Zapiši f kot vsoto mintermov in kot MDNO.
2. Realiziraj $`f(x_1,x_2,x_3) = \sum 0, 3, 6`$ z dekodirnikom 3/8 a) z običajnimi izhodi, b) z negiranimi izhodi.
3. Sestavi polni seštevalnik iz dveh MUX 4/1 z naslovom $`A_i, B_i`$.

<details>
<summary>Odgovori</summary>

1. Naslov 01 da $`x_3`$: vrstica 3. Naslov 10 da 1: vrstici 4 in 5. Naslov 11 da $`\overline{x_3}`$: vrstica 6. Torej $`f = \sum 3, 4, 5, 6`$.

   MDNO $`= \overline{x_1}x_2x_3 + x_1\overline{x_2} + x_1\overline{x_3}`$.

2. a) Ena 3-vhodna vrata OR: $`f = y_0 + y_3 + y_6`$.

   b) Ena 3-vhodna vrata NAND na istih treh izhodih, ker je $`\overline{\overline{y_0} \cdot \overline{y_3} \cdot \overline{y_6}} = y_0 + y_3 + y_6`$. Ali pa 5-vhodna vrata AND na negiranih izhodih za ničle 1, 2, 4, 5, 7.

3. Tabelo polnega seštevalnika beri po parih in primerjaj s $`C_{i-1}`$.

   Vsota: $`D_0 = C_{i-1}`$, $`D_1 = \overline{C_{i-1}}`$, $`D_2 = \overline{C_{i-1}}`$, $`D_3 = C_{i-1}`$.

   Prenos: $`D_0 = 0`$, $`D_1 = C_{i-1}`$, $`D_2 = C_{i-1}`$, $`D_3 = 1`$.

</details>

### Se ti je zataknilo?

- **Zamenjana naslovna bita.** Ob risbo napiši, kateri naslovni vhod ima večjo utež. Če ju zamenjaš, se zamenjata tudi $`D_1`$ in $`D_2`$. Na risbi pravega čipa 74HC151 (AV3 p5) je vrstni red obrnjen: $`S_0`$, ki ima najmanjšo utež, je na levi.
- **MUX ali demultipleksor?** Veliko vhodov in en izhod je MUX. En vhod in veliko izhodov je demultipleksor. Demultipleksor ti da samo produkte, zato potrebuješ še OR.
- **Funkcija, podana s $`\prod`$.** Zbirka šteje maksterme nazaj: $`M_i`$ postavi 0 v vrstico $`2^n - 1 - i`$. V nalogi 2.7 to spremeni $`\prod 1, 3, 4, 5, 7`$ v $`\sum 1, 5, 7`$.
- **Minimizacija, kadar ni potrebna.** Če gredo vse spremenljivke na naslov MUX ali dekodirnika, zadostuje pravilnostna tabela. Minimiziraj samo za vrata ali kadar moraš varčevati z bloki.

### Gotovo, ko

Vzameš pravilnostno tabelo s tremi spremenljivkami in jo v 10 minutah realiziraš na tri načine (MUX 8/1, MUX 4/1, dekodirnik z OR), tabelo polnega seštevalnika pa zapišeš brez gledanja.

### Naprej

**Najprej preleti (10 min):** [predavanje 4](<../originals/Digitalne strukture/1 Predavanja/4 Kombinacijska vezja.pdf>) p5-12 (kodirnik, dekodirnik), p14-18 (MUX in kako z njim realiziraš funkcijo, najpomembnejša je p18), p24-26 (demultipleksor), p28-31 (primerjalniki, seštevalniki), p35-36 (odštevanje). [AV3](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV3 - Multipleksor, dekodirnik.pdf>) p2-3.

**Uči se** ([Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) in AV3):

| Naloga | Stran | Minute | Kaj te nauči |
|---|---|---|---|
| 2.1 | Zbirka p43-44 | 8 | kodirnik s prioriteto, tabela z »0 ali 1« |
| 2.2 | Zbirka p44-45 | 5 | dekodirnik 2/4 |
| 2.4 | Zbirka p48-50 | 6 | MUX 2/1 in demultipleksor 1/2 iz vrat |
| 2.5 | Zbirka p50 | 6 | kako prebereš izhod MUX |
| AV3 naloga 6 | AV3 p10-11 | 8 | ista funkcija z MUX 8/1 in 4/1 |
| AV3 naloga 7 | AV3 p12 | 8 | dva MUX zapored |
| 2.7 | Zbirka p51-52 | 8 | demultipleksor in OR |
| 2.10 | Zbirka p57-58 | 12 | polni seštevalnik z NAND, trije zapored |
| 2.13 | Zbirka p61 | 4 | enaki števili z NXOR |
| 2.14 | Zbirka p62-63 | 15 | ista naloga z NAND in z MUX 8/1 |

Pozor pri 2.7: v besedilu na p52 piše, da gre $`x_3`$ na »naslovni vhod«. Pravilna je risba pod besedilom: $`x_3`$ je na **podatkovnem** vhodu, naslov sta $`x_1`$ in $`x_2`$.

**Test** (brez zapiskov): D2.2 (Zbirka p72, 4 min), D2.6 (p73, 5 min), 2.11 (p58-59, 12 min), [AV4](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV4 - Naloge 11-13 (kombinacijska vezja).pdf>) naloga 12 (p2, 8 min).

AV3 in AV4 nimata natisnjenih rešitev, zato so tukaj moje:

<details>
<summary>Odgovori za AV3, nalogi 6 in 7, ter AV4, nalogi 11 in 12</summary>

**AV3 naloga 6.** $`\sum 1,2,3,4`$. a) Naslov $`x_1x_2x_3`$, podatki 0, 1, 1, 1, 1, 0, 0, 0. b) Naslov $`x_1x_2`$: $`D_0 = x_3`$, $`D_1 = 1`$, $`D_2 = \overline{x_3}`$, $`D_3 = 0`$.

**AV3 naloga 7.** Levi naslovni vhod prvega MUX je stalno 1, zato lahko prideta skozi samo $`D_2 = x_4`$ in $`D_3 = x_1`$: $`A = \overline{x_3}x_4 + x_3x_1`$. Drugi MUX da $`f = \overline{x_2}A + x_2x_4`$. To je $`\sum 1, 5, 7, 9, 10, 11, 13, 15`$, iz diagrama pa dobiš MDNO $`= x_2x_4 + \overline{x_3}x_4 + x_1\overline{x_2}x_3`$.

**AV4 naloga 12.** Praštevilske števke so 2, 3, 5, 7. Kode od 10 do 15 so X. MDNO $`= \overline{x_2}x_3 + x_2x_4`$, troje vrat NAND, par {6, 3}. Tudi MKNO $`= (x_2+x_3)(\overline{x_2}+x_4)`$ ima {6, 3}, zato je NOR enako dober.

**AV4 naloga 11.** $`A = x_1x_3`$, $`C = \overline{x_4} + \overline{x_1}`$, $`B = x_3C`$, $`f = \overline{x_2}A + x_2B`$. To je $`\sum 6, 7, 10, 11, 14`$. Z naslovom $`x_1x_2x_3`$ so podatkovni vhodi 0, 0, 0, 1, 0, 1, 0, $`\overline{x_4}`$.

</details>

**Rezerva, najprej lažje:** D2.3 (p72), D2.12 (p76), D2.1 (p71), 2.3 (p45-47, poljubne vrednosti in 7-segmentni prikazovalnik), D2.7 (p73-74), D2.5 (p73), D2.9 (p74), 2.9 (p54-55), 2.12 (p59-60), AV4 naloga 11 (p1), D2.10 (p75), 2.8 (p52-53), D2.8 (p74, težka), D2.4 (p72, iskanje čipov).

---

## L5 · Programirljiva vezja in hazardi

*sob 30. jan, 09:00-12:00*

Načrt za ta blok: programirljiva vezja 60 minut, hazardi 120 minut.

### V enem stavku

**Programirljivo vezje** je en sam čip, poln vrat AND in OR, v katerem povezave določiš ti, zato ti ni treba ožičiti desetih majhnih čipov. **Hazard** je kratek napačen impulz na izhodu, ki nastane, ker prava vrata za odziv potrebujejo čas.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **programirljivo vezje** | programmable logic | čip, ki mu notranje povezave določiš ti |
| **matrika (polje) AND, dekodirnik** | AND array | del, ki naredi produkte |
| **matrika (polje) OR, kodirnik** | OR array | del, ki produkte sešteje v izhode |
| **programirljivi bralni pomnilnik** | PROM | AND je stalen, OR je programirljiv |
| **programirljivo logično polje** | PAL | AND je programirljiv, OR je stalen |
| **programirljiva logična mreža** | PLA | programirljiva sta oba |
| **konjunkcija** | product term | spremenljivke, povezane z IN, na primer $`x_1\overline{x_2}`$ |
| **naslov** | address | vhodni biti, ki izberejo eno vrstico v PROM |
| **zakasnitev** ($`\Delta t`$) | gate delay | čas od spremembe na vhodu do spremembe na izhodu, v nanosekundah (ns) |
| **časovni diagram** | timing diagram | risba signalov v času |
| **statični hazard** | static hazard | izhod bi moral ostati enak, pa utripne |
| **dinamični hazard** | dynamic hazard | izhod bi se moral spremeniti enkrat, pa se spremeni trikrat ali večkrat |

### Ideja

#### 1. del: PROM, PAL, PLA

Vsako funkcijo lahko zapišeš kot vsoto produktov (lekcija L3). Zato lahko čip s poljem vrat AND, ki mu sledi polje vrat OR, naredi poljubno funkcijo, če je le dovolj velik.

```mermaid
flowchart LR
    I["vhodi in njihove negacije"] --> A["matrika AND: naredi produkte"] --> O["matrika OR: sešteje produkte"] --> F["izhodi f1, f2, f3"]
```

Tri vrste se razlikujejo samo po tem, **katero matriko smeš programirati**:

| Čip | Matrika AND | Matrika OR | Kaj narediš najprej |
|---|---|---|---|
| PROM | stalna: naredi **vse** minterme | programirljiva | zapiši pravilnostno tabelo, ne minimiziraj |
| PAL | programirljiva | stalna: vsak produkt pripada enemu izhodu | minimiziraj vsako funkcijo posebej |
| PLA | programirljiva | programirljiva | minimiziraj in poišči **skupne** produkte |

Na risbah PAL in PLA v Zbirki (p68) je **×** programirana povezava, **•** pa stalna. Predavanje 5 riše drugače: poln krogec je povezava, prazen krogec je mesto, ki ga lahko programiraš, a ni povezano.

Kako bereš velikosti:

- **PROM 8×4**: 8 vrstic (besed), 4 izhodni biti. 8 vrstic pomeni 3 naslovne vhode, ker je $`2^3 = 8`$.
- **PAL 4×6×3** in **PLA 4×3×3**: vhodi × vrata AND × izhodi.

#### 2. del: zakaj pride do hazarda

Vzemi $`f = x + \overline{x}`$. Na papirju je to vedno 1. V pravem vezju pride $`\overline{x}`$ iz negatorja, zato zamuja za eno zakasnitev vrat $`\Delta t`$. Ko x pade z 1 na 0, je trenutek, ko je x že 0, $`\overline{x}`$ pa še ni 1. Vrata OR vidijo 0 in 0, zato njihov izhod za trenutek pade na 0.

Isto se zgodi v večjih vezjih. Dvoje vrat AND izmenično drži izhod na 1. Če prva izpustijo, preden druga primejo, izhod za trenutek pade.

**V Karnaughovem diagramu:** vsaka skupina so ena vrata AND. Če sta dve polji z 1 sosednji, a **nobena skupina ne vsebuje obeh**, pri prehodu med njima ena vrata predajo delo drugim. To je hazard. Popraviš ga z dodatno skupino, ki pokrije obe polji. Ta vrata med celotno spremembo ostanejo na 1.

| | AND-OR (tudi NAND-NAND) | OR-AND (tudi NOR-NOR) |
|---|---|---|
| oblika | vsota produktov | produkt vsot |
| poglej | sosednje **1** | sosednje **0** |
| izhod bi moral biti | 1, utripne na 0 | 0, utripne na 1 |
| nevarna sprememba (enake zakasnitve, x neposredno in skozi en negator) | x gre **1 → 0** | x gre **0 → 1** |
| popravek | dodaj produkt (vrata AND) | dodaj vsoto (vrata OR) |

**Dinamični hazard na kratko.** Izhod bi se moral spremeniti enkrat, na primer 1 → 0, pa gre 1 → 0 → 1 → 0. Za to je potreben vhod, ki pride do izhoda po vsaj treh različno dolgih poteh, zato nastane v vezjih z veliko nivoji. Popravek: funkcijo zmnoži in jo naredi v dveh nivojih. Nato to dvonivojsko vezje preveri še za statične hazarde.

### Rešimo skupaj

#### Primer 1, zelo lahek: preberi PLA

Križci v PLA z dvema vhodoma:

| Vrata AND | x1 | ne x1 | x2 | ne x2 | f1 | f2 |
|---|---|---|---|---|---|---|
| A | × | | | × | × | |
| B | | × | × | | × | |
| C | × | | × | | | × |

1. Na levi preberi vsako vrstico. Križci v eni vrstici so povezani z IN: $`A = x_1\overline{x_2}`$, $`B = \overline{x_1}x_2`$, $`C = x_1x_2`$.
2. Preberi vsak izhodni stolpec. Križci v enem stolpcu so povezani z ALI: $`f_1 = A + B = x_1\overline{x_2} + \overline{x_1}x_2`$ in $`f_2 = C = x_1x_2`$.
3. Poimenuj: $`f_1`$ je XOR in $`f_2`$ je AND, torej je to polovični seštevalnik (lekcija L4).

Velikost: 2 vhoda, 3 vrata AND, 2 izhoda, torej PLA 2×3×2.

#### Primer 2, izpitna raven: tri funkcije v PROM, PAL in PLA

Po zgledu Naloge 2.16 (Zbirka p66-68), funkcije so moje:

$`f_1 = \sum(1,3,6,7)`$, $`f_2 = \sum(0,1,3)`$, $`f_3 = \sum(0,1,6,7)`$

**Korak 1: Karnaughovi diagrami.** V vsako našteto polje vpiši 1. Številka polja je dvojiško število x1x2x3.

f1:

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 1 | 0 |
| **1** | 1 | 1 | 1 | 0 |

f2:

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 0 | 0 | 0 |
| **1** | 1 | 1 | 0 | 0 |

f3:

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 0 | 1 | 0 |
| **1** | 1 | 0 | 1 | 0 |

**Korak 2: skupine.**

```math
f_1 = \overline{x_1}x_3 + x_1x_2 \qquad f_2 = \overline{x_1}\,\overline{x_2} + \overline{x_1}x_3 \qquad f_3 = \overline{x_1}\,\overline{x_2} + x_1x_2
```

**Korak 3: preštej produkte.** Skupaj jih je 2 + 2 + 2 = 6, različni pa so samo 3: $`\overline{x_1}\,\overline{x_2}`$, $`\overline{x_1}x_3`$ in $`x_1x_2`$.

- **PAL:** matrika OR je stalna, zato ena vrata AND ne morejo služiti dvema izhodoma. Potrebuješ vseh 6: **PAL 3×6×3**.
- **PLA:** vsak produkt narediš enkrat in ga uporabiš večkrat: **PLA 3×3×3**.

**Korak 4: tabela PLA.**

| Vrata AND | x1 | ne x1 | x2 | ne x2 | x3 | ne x3 | f1 | f2 | f3 |
|---|---|---|---|---|---|---|---|---|---|
| $`\overline{x_1}\,\overline{x_2}`$ | | × | | × | | | | × | × |
| $`\overline{x_1}x_3`$ | | × | | | × | | × | × | |
| $`x_1x_2`$ | × | | × | | | | × | | × |

**Korak 5: PROM.** Brez minimizacije. Naslov je x1x2x3, vsaka vrstica hrani f1f2f3. Trije vhodi dajo 8 vrstic, trije izhodi dajo 3 bite: **PROM 8×3**.

| Naslov x1x2x3 | f1 | f2 | f3 |
|---|---|---|---|
| 000 | 0 | 1 | 1 |
| 001 | 1 | 1 | 1 |
| 010 | 0 | 0 | 0 |
| 011 | 1 | 1 | 0 |
| 100 | 0 | 0 | 0 |
| 101 | 0 | 0 | 0 |
| 110 | 1 | 0 | 1 |
| 111 | 1 | 0 | 1 |

Vsaka 1 v tej tabeli je ena povezava v matriki OR.

#### Primer 3, izpitna raven: poišči, pokaži in odpravi statični hazard

Funkcija je iz AV5 p9-11: $`f(x_1,x_2,x_3) = \sum(0,2,3,7)`$. AV5 sprašuje, pri kateri spremembi vhodov nastane hazard. Tukaj je celoten odgovor.

**Korak 1: Karnaughov diagram in minimalna oblika.**

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 1 | 0 | 0 |
| **1** | 0 | 1 | 1 | 0 |

Zgornji par (000 in 010) da $`A = \overline{x_1}\,\overline{x_3}`$. Spodnji par (011 in 111) da $`B = x_2x_3`$. Torej $`f = \overline{x_1}\,\overline{x_3} + x_2x_3`$.

**Korak 2: poišči sosednji 1 brez skupne skupine.** Polji 010 in 011 ležita eno nad drugim. 010 je samo v A, 011 je samo v B. Med njima je torej hazard. Tam $`x_1 = 0`$ in $`x_2 = 1`$ ostaneta, spremeni se samo $`x_3`$. V vezju AND-OR je nevarna smer $`x_3`$: 1 → 0, zato gredo vhodi iz **011 v 010**.

**Korak 3: časovni diagram.** Vsa vrata imajo enako zakasnitev $`\Delta t`$. Pravilo za vsak stolpec: izhod vrat zdaj = njihova funkcija vhodov **en stolpec prej**. Vhod $`x_3`$ pade v času 0.

| Signal | prej | 0 | 1Δt | 2Δt | 3Δt | 4Δt |
|---|---|---|---|---|---|---|
| $`x_3`$ | 1 | 0 | 0 | 0 | 0 | 0 |
| $`\overline{x_3}`$ (negator) | 0 | 0 | 1 | 1 | 1 | 1 |
| $`B = x_2x_3`$ | 1 | 1 | 0 | 0 | 0 | 0 |
| $`A = \overline{x_1}\,\overline{x_3}`$ | 0 | 0 | 0 | 1 | 1 | 1 |
| $`f = A + B`$ | 1 | 1 | 1 | **0** | 1 | 1 |

B izpusti pri 1Δt, A pa prime šele pri 2Δt, ker je moral njegov signal najprej skozi negator. Vmes sta oba 0. Vrata OR to pokažejo eno zakasnitev pozneje, zato je f enak 0 od 2Δt do 3Δt.

```text
x3      ‾‾‾‾|____________________
NOT x3  ________|‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾
B       ‾‾‾‾‾‾‾‾|________________
A       ____________|‾‾‾‾‾‾‾‾‾‾‾‾
f       ‾‾‾‾‾‾‾‾‾‾‾‾|____|‾‾‾‾‾‾‾     <- hazard
            0   1Δt 2Δt  3Δt
```

**Korak 4: popravi.** Dodaj skupino, ki vsebuje obe polji, 010 in 011. To je $`\overline{x_1}x_2`$:

```math
f = \overline{x_1}\,\overline{x_3} + x_2x_3 + \overline{x_1}x_2
```

Med spremembo sta $`x_1 = 0`$ in $`x_2 = 1`$, zato nova vrata ves čas dajejo 1 in f ne more pasti. Funkcija ni več minimalna. To je cena in tako je prav.

#### Primer 4: ista funkcija kot OR-AND

Zdaj združi **ničle** istega Karnaughovega diagrama: 001, 101, 100, 110.

- Ničli 100 in 110 imata $`x_1 = 1, x_3 = 0`$. Vsota, ki je tam 0, je $`P = \overline{x_1} + x_3`$.
- Ničli 001 in 101 imata $`x_2 = 0, x_3 = 1`$. Vsota, ki je tam 0, je $`R = x_2 + \overline{x_3}`$.

Torej $`f = (\overline{x_1} + x_3)(x_2 + \overline{x_3})`$. Ničli 100 in 101 sta sosednji in nimata skupne skupine, zato je med njima hazard. Pri OR-AND je nevarna smer 0 → 1, zato gredo vhodi iz 100 v 101.

| Signal | prej | 0 | 1Δt | 2Δt | 3Δt |
|---|---|---|---|---|---|
| $`x_3`$ | 0 | 1 | 1 | 1 | 1 |
| $`\overline{x_3}`$ | 1 | 1 | 0 | 0 | 0 |
| $`P`$ | 0 | 0 | 1 | 1 | 1 |
| $`R`$ | 1 | 1 | 1 | 0 | 0 |
| $`f = PR`$ | 0 | 0 | 0 | **1** | 0 |

Popravek je vsota, ki je 0 v obeh poljih ($`x_1 = 1, x_2 = 0`$): dodaj faktor $`(\overline{x_1} + x_2)`$.

### Zdaj ti

1. V PLA iz primera 2 postavi x1x2x3 = 011. Katera vrata AND dajo 1 in koliko je f1f2f3?
2. Poišči hazard v $`f = (x_1 + x_2)(\overline{x_2} + x_3)`$ in ga odpravi. Pri kateri spremembi vhodov se pojavi?
3. Funkcija štirih spremenljivk ima ta Karnaughov diagram. Zapiši minimalno vsoto produktov, poišči hazard in ga odpravi.

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 1 | 0 | 0 |
| **01** | 1 | 1 | 0 | 0 |
| **11** | 0 | 1 | 1 | 0 |
| **10** | 0 | 0 | 0 | 0 |

<details>
<summary>Odgovori</summary>

1. Samo $`\overline{x_1}x_3`$ da 1. Križca ima pri f1 in f2, zato je f1f2f3 = **110**. Isto pove vrstica 011 v PROM.
2. To je OR-AND, zato poglej ničle: 000 in 001 iz prvega faktorja, 010 in 110 iz drugega. Ničli 000 in 010 sta sosednji in nimata skupne skupine. Tam je $`x_1 = 0`$ in $`x_3 = 0`$, zato dodaj $`(x_1 + x_3)`$. Izhod utripne na 1, ko gre $`x_2`$ 0 → 1, iz 000 v 010.
3. Kvadrat štirih polj da $`\overline{x_1}\,\overline{x_3}`$, par v vrstici 11 da $`x_2x_3x_4`$. Sosedi brez skupne skupine: 0101 in 0111. Tam je $`x_1 = 0, x_2 = 1, x_4 = 1`$, zato je $`f = \overline{x_1}\,\overline{x_3} + x_2x_3x_4 + \overline{x_1}x_2x_4`$. Vhodi gredo iz 0111 v 0101 ($`x_3`$ pade).

</details>

### Se ti je zataknilo?

- **PAL ali PLA?** Pri PA**L** je del OR zak**l**enjen. Pri PLA sta prosta oba dela.
- **Skupni produkti v PAL.** Če je produkt v dveh funkcijah, ga PAL naredi dvakrat. Produkt si lahko funkciji delita samo v PLA (in v PROM, z njegovimi mintermi).
- **Pozabljeni robovi Karnaughovega diagrama.** Levi in desni stolpec sta soseda, prav tako zgornja in spodnja vrstica. Tam se hazardi skrivajo.
- **V časovnem diagramu se vse premakne hkrati.** Izpolnjuj stolpec za stolpcem in glej samo stolpec pred njim.

### Gotovo, ko

Vzameš poljubno dvonivojsko funkcijo, v njenem Karnaughovem diagramu označiš vsa mesta s hazardom, zapišeš dodatne člene in brez zapiskov narišeš en utrip z zakasnitvami.

### Naprej

Najprej preberi (15 min): [Predavanje 5](<../originals/Digitalne strukture/1 Predavanja/5 Programirljiva kombinacijska vezja.pdf>) p8-11 (PROM), p18-20 (PLA), p22-24 (PAL). [Predavanje 3](<../originals/Digitalne strukture/1 Predavanja/3 Preklopne funkcije in logična vrata.pdf>) p40-45 (hazardi). Predavanje 5 p12-17, tehnologijo pomnilnikov, preskoči, razen če imaš čas.

**Uči se** (pokrij rešitev, naredi en korak, odkrij):

| Naloga | Kje | Minute | Kaj vadiš |
|---|---|---|---|
| 2.15 | Zbirka p65-66 | 12 | PROM iz tabele |
| 2.16 | Zbirka p66-68 | 18 | PAL v primerjavi s PLA |
| 3.1 | Zbirka p80-81 | 5 | najpreprostejši hazard |
| 3.3 | Zbirka p82-83 | 15 | časovni diagram |
| 3.6 | Zbirka p87-88 | 15 | postopek s Karnaughovim diagramom |
| 3.8 | Zbirka p90 | 12 | hazardi med ničlami |
| Naloga 14 | [AV5](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV5 - Statični hazard.pdf>) p12-13 | 15 | poišči, popravi, nariši, obe obliki |

Pozor pri 2.15: vrstice na risbi na p66 sledijo vrstnemu redu tabele na p65 (števila 0 do 7), ne vrstnemu redu naslovov. Tretja vrstica na risbi pripada naslovu 011, ne 010.

**Test** (brez zapiskov):

| Naloga | Kje | Minute |
|---|---|---|
| D2.13 | Zbirka p76 | 5 |
| D2.14 | Zbirka p77 | 10 |
| D3.4 | Zbirka p92-93 | 10 |

V D2.14 znak ≥ med spremenljivkama pomeni, da ju primerjaš kot števili: $`x_2 \geq (x_1 \equiv x_3)`$ ne drži samo, ko je $`x_2 = 0`$ in je $`x_1 \equiv x_3`$ enako 1.

**Rezerva:** najprej naloga 15 (AV5 p14, 10 min) in D3.2 (Zbirka p92, 8 min), nato 3.4 (Zbirka p83-84), 3.5 (p85-86), D3.1 (p91), D3.3 (p92), D3.6 (p94-95), 2.17 (p69-70, težka), 3.2 (p81, iskanje zakasnitev) ter nalogi 12 in 13 v [predavanju o VHDL](<../originals/Digitalne strukture/1 Predavanja/Načrtovanje in realizacija digitalnih vezij z VHDL-om in FPGA-ji.pdf>) (p19-22).

AV5 za nalogi 14 in 15 nima zapisanih rešitev, samo majhen časovni diagram za 14b. Svoje preveri tukaj:

<details>
<summary>Odgovori za AV5, nalogi 14 in 15</summary>

- **14a:** $`f = x_1x_2 + \overline{x_1}x_3`$. Hazard pri prehodu iz 111 v 011. Dodaj $`x_2x_3`$.
- **14b:** $`f = (x_1 + x_3)(\overline{x_1} + x_2)`$. Hazard pri prehodu iz 000 v 100. Dodaj faktor $`(x_2 + x_3)`$.
- **15:** $`f = x_1x_3 + \overline{x_1}x_4 + \overline{x_2}\,\overline{x_3}\,\overline{x_4}`$. Dodaj tri člene: $`x_3x_4`$, $`\overline{x_1}\,\overline{x_2}\,\overline{x_3}`$ in $`x_1\overline{x_2}\,\overline{x_4}`$.

</details>

---

## L6 · Zapahi in flip-flopi

*sob 30. jan, 14:00-17:00*

### V enem stavku

**Spominska celica** (zapah ali flip-flop) je majhno vezje, ki si zapomni en bit. Brez nje vezje ne more šteti, čakati na kodo ali vedeti, kaj se je zgodilo prej.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **sekvenčno vezje** | sequential circuit | izhod je odvisen od vhodov in od preteklosti |
| **spominska celica** | memory cell | hrani en bit, imenovan Q |
| **povratna vezava** | feedback | izhod gre nazaj na vhod |
| **zapah** | latch | posluša ves čas, ko je ura 1 |
| **flip-flop** | flip-flop | posluša samo ob fronti ure |
| **ura** (CLK ali C) | clock | signal, ki skače 0, 1, 0, 1 in daje ritem |
| **pozitivna (naraščajoča) fronta** | rising edge | trenutek, ko gre ura 0 → 1 |
| **proženje** | triggering | kaj povzroči, da celica sprejme nov podatek: nivo (statično) ali fronta (dinamično) |
| **stanje** | state | kar pomnilnik hrani zdaj |
| **karakteristična tabela, enačba** | characteristic table, equation | vhodi in Q zdaj → naslednji Q |
| **vzbujalna tabela** | excitation table | želena sprememba Q → kateri vhodi so potrebni |
| **register** | register | več celic D z isto uro, hrani besedo |

Dva simbola za celo lekcijo:

- $`Q(n)`$ = kar celica hrani **zdaj**.
- $`Q(n+1)`$ = kar hrani **po naslednji fronti ure**.

### Ideja

#### Pomnjenje je zanka

Postavi dva negatorja v krog. Če je Q enak 1, da prvi 0, drugi spet 1, ta 1 pa se vrne na začetek. Vrednost se ohranja sama. Vendar vanjo ne moreš ničesar vpisati. Zato negatorja zamenjaj z vrati NOR, ker ima vsaka še en prost vhod:

| Vrata | Vhoda | Izhod |
|---|---|---|
| NOR 1 | R, $`\overline{Q}`$ | Q |
| NOR 2 | S, Q | $`\overline{Q}`$ |

To je **zapah SR**. S pomeni set (vpiši 1), R pomeni reset (vpiši 0). Vrata NOR dajo 1 samo, ko sta oba vhoda 0. Pri S = 1, R = 0 torej velja: NOR 2 da $`\overline{Q}=0`$, NOR 1 zdaj vidi 0 in 0 ter da Q = 1. Naj se S vrne na 0: nič se ne spremeni, ker Q = 1 še vedno drži NOR 2 na 0. To je pomnjenje.

| S | R | Naslednji Q | Kaj naredi |
|---|---|---|---|
| 0 | 0 | Q | ohrani |
| 0 | 1 | 0 | zbriše (reset) |
| 1 | 0 | 1 | postavi (set) |
| 1 | 1 | prepovedano | izhoda postaneta enaka, in če S in R padeta hkrati, Q ne moreš napovedati |

Isti zapah lahko sestaviš iz vrat NAND. V zadnji vrstici da različica NOR 0 in 0, različica NAND 1 in 1 (Zbirka p99-100). Oboje je prepovedano: vedno mora veljati $`S \cdot R = 0`$.

V praksi gresta S in R najprej skozi še dvoje vrat s tretjim vhodom C (ura). Tako prideta do zapaha samo, dokler je C = 1. Ko je C = 0, zapah ohrani svojo vrednost.

#### Nivo ali fronta

- **Zapah:** vrata so odprta ves čas, ko je C = 1. Vsaka sprememba na vhodu gre skozi.
- **Flip-flop:** ob naraščajoči fronti naredi fotografijo. Prej in potem je slep.

Na simbolu navaden **C** pomeni zapah, **majhen trikotnik** pri C pa flip-flop. Pri vsakem izpitnem vprašanju najprej poišči trikotnik.

Števci in avtomati potrebujejo flip-flope. Tam gre Q skozi vrata nazaj na vhod. Pri odprtem zapahu bi novi Q v enem samem urinem impulzu večkrat obkrožil zanko. S flip-flopom dobiš natanko en korak na urin impulz.

#### Štiri celice

| Celica | Z besedami | Karakteristična enačba |
|---|---|---|
| **D** | naslednji Q je D | $`Q(n+1) = D`$ |
| **T** | T = 1 obrne, T = 0 ohrani | $`Q(n+1) = T \oplus Q(n)`$ |
| **JK** | J postavi, K zbriše, oba skupaj obrneta | $`Q(n+1) = J\,\overline{Q(n)} + \overline{K}\,Q(n)`$ |
| **SR** | S postavi, R zbriše, oba skupaj sta prepovedana | $`Q(n+1) = S + \overline{R}\,Q(n)`$ |

$`\oplus`$ je XOR: 1, ko sta vrednosti različni. Pri tem predmetu sta T in JK samo flip-flopa, D je lahko oboje, SR pa samo zapah (AV7 p6-7).

#### Dve tabeli, dve smeri

To je točka, ki jo največ ljudi zameša.

| Imaš | Želiš | Uporabi |
|---|---|---|
| končano vezje (**analiza**) | kaj vezje dela | **karakteristično** enačbo: vhodi → Q(n+1) |
| želeno delovanje (**sinteza**) | vezje | **vzbujalno** tabelo: Q(n) → Q(n+1) da vhode |

Vzbujalna tabela vseh štirih celic. **X** pomeni poljubno vrednost, 0 ali 1. To tabelo se nauči na pamet:

| Q(n) → Q(n+1) | D | T | J K | S R |
|---|---|---|---|---|
| 0 → 0 | 0 | 0 | 0 X | 0 X |
| 0 → 1 | 1 | 1 | 1 X | 1 0 |
| 1 → 0 | 0 | 1 | X 1 | 0 1 |
| 1 → 1 | 1 | 0 | X 0 | X 0 |

Ni se je treba učiti na slepo:

- D prepiše Q(n+1).
- T je 1, ko se bit spremeni.
- JK pri 0 → 1: bit lahko postaviš (J K = 1 0) ali obrneš (1 1). J mora biti 1, K ni pomemben, torej **1 X**.
- JK pri 1 → 0: bit lahko zbrišeš (0 1) ali obrneš (1 1). K mora biti 1, J ni pomemben, torej **X 1**.

#### Registri na kratko

Vzemi več flip-flopov D in jim daj isto uro. Vsak hrani en bit, zato štirje hranijo 4-bitno število. To je **register**. Če gre izhod vsake celice na D naslednje, se biti ob vsaki uri premaknejo za eno mesto: to je **pomikalni register** (shift register).

### Rešimo skupaj

#### Primer 1, zelo lahek: zapah D in flip-flop D

Čas je razrezan na 16 enakih kosov. Obe celici dobita isti CLK in isti D ter začneta s Q = 0.

| Kos | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CLK | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| D | 0 | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |
| Q zapah | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| Q flip-flop | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |

**Zapah:** najprej označi kose, kjer je CLK = 1: 3-5, 8-10, 13-15. Tam prepiši D. Povsod drugje nadaljuj z zadnjo vrednostjo.

**Flip-flop:** najprej označi naraščajoče fronte: začetek kosov 3, 8 in 13. D preberi samo tam: 1, 0, 1. Vsako vrednost drži do naslednje fronte.

Poglej kos 9: D skoči na 1, medtem ko je CLK enak 1. Na zapahu se to vidi, na flip-flopu ne.

#### Primer 2, izpitna raven: analiza vezja z enim flip-flopom T

AV7 p17-23, naloga 22. Vhoda X1 in X2, izhod f. Z risbe preberi vezje:

| Element | Vhodi | Izhod |
|---|---|---|
| AND | X2, $`\overline{Q}`$ | P |
| OR | X1, P | T |
| flip-flop T | T, CLK (s trikotnikom) | Q, $`\overline{Q}`$ |
| žica | Q | f |

**Korak 1: koliko je stanj?** Ena celica, torej $`2^1 = 2`$ stanji. Poimenuj ju S0 (Q = 0) in S1 (Q = 1).

**Korak 2: vhodna enačba celice**, prebrana z vrat:

```math
T = X_1 + X_2\,\overline{Q}
```

**Korak 3: karakteristična enačba celice:** $`Q(n+1) = T \oplus Q(n)`$. Ko je T = 1, se Q obrne.

**Korak 4: tabela.** Zapiši vse kombinacije X1, X2 in Q(n). Najprej izračunaj T, nato Q(n+1).

| X1 | X2 | Q(n) | T | Q(n+1) | Kako |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | ohrani |
| 0 | 0 | 1 | 0 | 1 | ohrani |
| 0 | 1 | 0 | 1 | 1 | X2 = 1 in ne Q = 1, obrne |
| 0 | 1 | 1 | 0 | 1 | ne Q = 0, ohrani |
| 1 | 0 | 0 | 1 | 1 | X1 = 1, obrne |
| 1 | 0 | 1 | 1 | 0 | X1 = 1, obrne |
| 1 | 1 | 0 | 1 | 1 | obrne |
| 1 | 1 | 1 | 1 | 0 | obrne |

**Korak 5: tabela prehajanja stanj.** Isti podatki, ena vrstica za vsako stanje:

| Stanje zdaj | X1X2 = 00 | 01 | 10 | 11 | f |
|---|---|---|---|---|---|
| **S0** | S0 | S1 | S1 | S1 | 0 |
| **S1** | S1 | S1 | S0 | S0 | 1 |

**Korak 6: diagram stanj.** Vsak vnos v tabeli je ena puščica. Oznaka na njej je X1X2.

```mermaid
stateDiagram-v2
    S0: S0, f = 0
    S1: S1, f = 1
    S0 --> S0: 00
    S0 --> S1: 01, 10, 11
    S1 --> S1: 00, 01
    S1 --> S0: 10, 11
```

Izhod f je kar Q, zato je odvisen samo od stanja. Takemu vezju rečemo **Moorov** avtomat. Več o tem v lekciji L8.

**Preverimo:** na puščicah, ki gredo iz enega stanja, mora biti vsaka od štirih kombinacij natanko enkrat. S0: 00 in 01, 10, 11. S1: 00, 01 in 10, 11. Pravilno.

Teh šest korakov deluje pri vsakem vezju s flip-flopi. Pri dveh celicah je samo tabela daljša (D4.5).

### Zdaj ti

1. Flip-flop JK začne s Q = 0. Ob šestih frontah ure je JK: 10, 00, 11, 11, 01, 11. Koliko je Q po vsaki fronti?
2. Q naj gre 0, 1, 1, 0, 0, 1. Za vsakega od petih korakov zapiši D, T in JK.
3. En flip-flop D ima vhod $`D = X_1\overline{Q} + \overline{X_2}\,Q`$. Naredi tabelo za vse X1, X2, Q(n). Katera znana celica se obnaša tako?

<details>
<summary>Odgovori</summary>

1. Q = **1, 1, 0, 1, 0, 1**. (postavi, ohrani, obrne, obrne, zbriše, obrne)
2. Primerjaj Q pred vsakim korakom in po njem:

| Korak | D | T | J K |
|---|---|---|---|
| 0 → 1 | 1 | 1 | 1 X |
| 1 → 1 | 1 | 0 | X 0 |
| 1 → 0 | 0 | 1 | X 1 |
| 0 → 0 | 0 | 0 | 0 X |
| 0 → 1 | 1 | 1 | 1 X |

3. Pri celici D je Q(n+1) = D:

| X1 | X2 | Q(n) | Q(n+1) |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |

Ohrani, zbriše, postavi, obrne: to je flip-flop **JK** z J = X1 in K = X2. Enačba je ista kot karakteristična enačba JK.

</details>

### Se ti je zataknilo?

- **Spregledan trikotnik.** Če pri C ni trikotnika, je to zapah in Q sledi D ves čas impulza. To preveri, preden začneš risati.
- **Novi Q v isti vrstici.** T in JK uporabljata **stari** Q(n). Vse celice v vezju preberejo svoje vhode v istem trenutku, nato se vse hkrati spremenijo.
- **Vzbujalna tabela pri analizi.** Če imaš vezje, potrebuješ karakteristično enačbo. X se v tabeli pri analizi nikoli ne pojavi.
- **Q ali $`\overline{Q}`$?** Poglej, kje se povratna žica začne. V nalogi 22 je to $`\overline{Q}`$. En spregledan krogec spremeni celo tabelo.

### Gotovo, ko

Vzbujalno tabelo za D, T in JK zapišeš na pamet v 2 minutah, vezje z enim flip-flopom pa brez zapiskov pretvoriš v diagram stanj.

### Naprej

Najprej preberi (25 min): Zbirka p98-104 (vse celice, ena na stran), AV7 p4-9 (najboljši povzetek). Predavanje 7 p5-8 (spominska zanka), p25-27 (zapah in flip-flop), p31-33 (T in JK), p40 (registri). Predavanje 7 p35-39, odskakovanje stikal, preskoči.

**Uči se:**

| Naloga | Kje | Minute | Kaj vadiš |
|---|---|---|---|
| Naloga 19 | AV7 p10-11 | 5 | prepoznati celico z njenega diagrama |
| Naloga 20 | AV7 p12-13 | 5 | karakteristična enačba |
| Naloga 21 | AV7 p14-15 | 10 | zapah in flip-flop |
| 4.1 | Zbirka p106-107 | 20 | isto z zapahom D, flip-flopom D in zapahom SR |
| Naloga 22 | AV7 p17-23 | 25 | celotna analiza, zdaj brez te lekcije |

Po nalogi 22 poglej AV7 p24-25: isto vezje s celico D potrebuje več vrat.

**Test** (brez zapiskov):

| Naloga | Kje | Minute |
|---|---|---|
| D4.5 | Zbirka p144-145 | 25 |

**Rezerva:** 4.2 (Zbirka p107-108, iskanje čipov), D4.10 (p148-150, pomikalni register z napakami, 30 min). V D4.10 je vhod S druge celice vezan na maso, zato je Q2 vedno 1. Prva tabela v rešitvi uporablja Q2 = 1 v vsaki vrstici, tudi tam, kjer v stolpcu Q2(n) piše 0.

---

## L7 · Števci in načrtovanje vezja iz diagrama stanj

*ned 31. jan, 09:00-12:00*

### V enem stavku

Števec je vezje, ki gre po stalnem seznamu števil, en korak na urin impulz, načrtuješ pa ga po istem receptu v sedmih korakih kot vsako vezje s pomnjenjem.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **sekvenčno vezje** | sequential circuit | vezje s pomnjenjem: izhod je odvisen tudi od preteklosti |
| **stanje** | state | kar si vezje zapomni v tem trenutku |
| **sedanje / naslednje stanje** | present / next state | pred fronto ure in po njej, zapišemo $`Q(n)`$ in $`Q(n+1)`$ |
| **spremenljivka stanja** | state variable | en zapomnjen bit, izhod $`Q`$ ene spominske celice |
| **spominska celica** | memory cell | flip-flop: D, T ali JK (lekcija L6) |
| **diagram stanj** | state diagram | krogi (stanja) in puščice (koraki) |
| **tabela stanj** | state table | isti podatki kot v diagramu, zapisani v tabeli |
| **kodirna tabela** | coding table | kateri biti pomenijo katero stanje |
| **vzbujalna tabela** | excitation table | kaj moraš dati na vhode celic, da dobiš želeni korak |
| **števec po modulu N** | counter modulo N | šteje 0, 1, ..., N-1 in začne znova, torej ima N stanj |
| **šteje navzgor / navzdol** | count up / down | 0, 1, 2, ... ali ..., 2, 1, 0 |
| **sinhronski števec** | synchronous counter | vse celice dobijo isto uro |
| **serijski (ripple) števec** | ripple counter | ura vsake celice je izhod prejšnje celice |
| **register** | register | vrsta celic, ki hrani nekaj bitov |

### Ideja

**Kaj je stanje?** Predstavljaj si številko nadstropja v dvigalu. Ko pritisneš »gor«, je to, kje pristaneš, odvisno od gumba in od nadstropja, v katerem si zdaj. Nadstropje je stanje. Vezje ga hrani v flip-flopih.

**Koliko flip-flopov?** En flip-flop si zapomni en bit, zato si jih $`N`$ lahko zapomni $`2^N`$ različnih stanj. Vzemi najmanjši $`N`$, za katerega velja

```math
2^N \ge \text{število stanj}
```

Tri ali štiri stanja potrebujejo 2 celici, ker je $`2^2 = 4`$. Pet do osem stanj potrebuje 3 celice, ker je $`2^3 = 8`$.

**Kaj v resnici načrtuješ.** Flip-flopi so že narejeni. Načrtuješ samo vrata pred njimi, ta vrata pa so običajno kombinacijsko vezje (Karnaughovi diagrami iz L3).

```mermaid
flowchart LR
    X[vhod x] --> G["vrata: TO načrtuješ ti"]
    G -->|"D, T ali J K"| F["flip-flopi"]
    F -->|"stanje Q"| G
    F --> Y["izhod y"]
    C[CLK] --> F
```

**Recept.** Vrstni red je vedno isti. Teh sedem imen si napiši na list.

| Korak | Ime koraka | Kaj narediš |
|---|---|---|
| 1 | diagram stanj | za vsako stanje nariši krog, med krogi pa puščice |
| 2 | kodirna tabela | vsakemu stanju daj njegove bite, običajno $`S_0=00`$, $`S_1=01`$, $`S_2=10`$, ... |
| 3 | tabela stanj | za vsako stanje in vsak vhod: naslednje stanje in izhod |
| 4 | vzbujalna tabela | vse zapiši z biti in izpolni D, T ali J in K |
| 5 | Karnaughovi diagrami | en diagram za vsak vhod celice in za vsak izhod |
| 6 | enačbe | preberi najkrajše enačbe |
| 7 | vezje | nariši vrata in celice, vse z istim CLK |

**Kako izpolniš korak 4.** Poglej en bit: koliko je zdaj, $`Q(n)`$, in koliko mora postati, $`Q(n+1)`$? Nato preberi to tabelo. Nauči se je na pamet.

| $`Q(n)`$ | $`Q(n+1)`$ | D | T | J | K | Z besedami |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | X | ostane 0 |
| 0 | 1 | 1 | 1 | 1 | X | gre na 1 |
| 1 | 0 | 0 | 1 | X | 1 | gre na 0 |
| 1 | 1 | 1 | 0 | X | 0 | ostane 1 |

- **D** je naslednja vrednost. Prepiši stolpec $`Q(n+1)`$.
- **T** je 1, ko se bit spremeni.
- **J** je pomemben samo, ko je bit 0, **K** samo, ko je bit 1. Drugi je X.

X pomeni »ni pomembno, 0 ali 1«. V Karnaughovem diagramu smeš X vzeti kot 1, če s tem skupino povečaš.

**Neuporabljena stanja.** S 3 celicami imaš 8 kod. Če potrebuješ samo 6 stanj, dve kodi nista nikoli uporabljeni. Njuno naslednje stanje je X. Na koncu neuporabljeni kodi vstavi v svoje enačbe in poglej, kam gre vezje. Vezje mora samo najti pot nazaj v zanko.

### Rešimo skupaj

#### Lahko: štetje navzdol po modulu 4 s celicami D

Naloga: 3, 2, 1, 0, 3, 2, ... en korak na urin impulz.

**1. Diagram.** Štiri stanja, brez vhoda, zato gre iz vsakega kroga ena puščica.

```mermaid
stateDiagram-v2
    direction LR
    S3 --> S2
    S2 --> S1
    S1 --> S0
    S0 --> S3
```

**2. Kodiranje.** Štiri stanja, $`2^2=4`$, torej 2 celici. $`S_0=00`$, $`S_1=01`$, $`S_2=10`$, $`S_3=11`$. $`Q_1`$ je levi bit (vreden 2), $`Q_2`$ je desni bit (vreden 1).

**3. in 4. Tabela stanj in vzbujalna tabela v eni.** Vrstica 00 je število 0. Za 0 pride 3, to je 11. D je prepisano naslednje stanje.

| $`Q_1(n)`$ | $`Q_2(n)`$ | $`Q_1(n+1)`$ | $`Q_2(n+1)`$ | $`D_1`$ | $`D_2`$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 0 |

**5. in 6. Enačbe.** Pri dveh spremenljivkah jih lahko prebereš kar iz tabele.

- $`D_1`$ je 1 v vrsticah 00 in 11, torej ko sta bita enaka: $`D_1=\overline{Q_1}\,\overline{Q_2}+Q_1Q_2 = Q_1\equiv Q_2`$. Znak $`\equiv`$ da 1, ko sta strani enaki. To so ena vrata NXOR.
- $`D_2`$ je 1 v vrsticah 00 in 10, torej ko je $`Q_2=0`$: $`D_2=\overline{Q_2}`$. Brez vrat, celica ta izhod že ima.

**7. Vezje.** Ena vrata NXOR na $`D_1`$, žica $`\overline{Q_2}`$ nazaj na $`D_2`$, CLK na obe celici.

**Preverimo.** Začni v 11: $`D_1=1`$, $`D_2=0`$, zato je naslednje 10. To je 3, nato 2. Pravilno.

#### Izpitna raven: štetje navzgor po modulu 6, z D, nato s T, nato z JK

Naloga je moja, po zgledu [AV8](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV8 - Števci.pdf>) naloga 23 (modul 3). Štej 0, 1, 2, 3, 4, 5, 0, ... kot desetice sekund na uri.

**1. Diagram.** Šest krogov v obroču: $`S_0 \to S_1 \to S_2 \to S_3 \to S_4 \to S_5 \to S_0`$.

**2. Kodiranje.** $`2^2=4`$ je premalo, $`2^3=8`$ je dovolj, torej 3 celice. Naravno dvojiško: od $`S_0=000`$ do $`S_5=101`$. Kodi 110 in 111 nista uporabljeni.

**3. in 4. Vzbujalna tabela.** D je naslednje stanje. T je 1 tam, kjer se bit spremeni.

| $`Q_1Q_2Q_3`$ zdaj | naslednje | $`D_1`$ | $`D_2`$ | $`D_3`$ | $`T_1`$ | $`T_2`$ | $`T_3`$ |
|---|---|---|---|---|---|---|---|
| 000 | 001 | 0 | 0 | 1 | 0 | 0 | 1 |
| 001 | 010 | 0 | 1 | 0 | 0 | 1 | 1 |
| 010 | 011 | 0 | 1 | 1 | 0 | 0 | 1 |
| 011 | 100 | 1 | 0 | 0 | 1 | 1 | 1 |
| 100 | 101 | 1 | 0 | 1 | 0 | 0 | 1 |
| 101 | 000 | 0 | 0 | 0 | 1 | 0 | 1 |
| 110 | XXX | X | X | X | X | X | X |
| 111 | XXX | X | X | X | X | X | X |

**5. Karnaughovi diagrami za D.** Stolpci so $`Q_1Q_2`$, vrstici sta $`Q_3`$.

$`D_1`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | X | 1 |
| **1** | 0 | 1 | X | 0 |

- 1 v vrstici 0, stolpcu 10 se združi s sosednjim X. Oba imata $`Q_1=1`$ in $`Q_3=0`$: $`Q_1\overline{Q_3}`$.
- 1 v vrstici 1, stolpcu 01 se združi s sosednjim X. Oba imata $`Q_2=1`$ in $`Q_3=1`$: $`Q_2Q_3`$.

$`D_2`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 1 | X | 0 |
| **1** | 1 | 0 | X | 0 |

- Vrstica 0: 1 se združi z X: $`Q_2\overline{Q_3}`$.
- Vrstica 1, stolpec 00: vsi sosedi so 0, zato ta enica ostane sama: $`\overline{Q_1}\,\overline{Q_2}Q_3`$.

$`D_3`$ je 1 v celi vrstici $`Q_3=0`$ (X vzamemo kot 1): $`\overline{Q_3}`$.

**6. Enačbe za D.**

```math
D_1=Q_2Q_3+Q_1\overline{Q_3}\qquad D_2=\overline{Q_1}\,\overline{Q_2}Q_3+Q_2\overline{Q_3}\qquad D_3=\overline{Q_3}
```

**Zdaj T.** Ista tabela, drugi stolpci.

$`T_1`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | X | 0 |
| **1** | 0 | 1 | X | 1 |

$`T_2`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | X | 0 |
| **1** | 1 | 1 | X | 0 |

X v vrstici 1 je pri $`T_1`$ uporabljen dvakrat, z vsakim sosedom enkrat. $`T_3`$ je povsod 1.

```math
T_1=Q_2Q_3+Q_1Q_3=Q_3(Q_1+Q_2)\qquad T_2=\overline{Q_1}Q_3\qquad T_3=1
```

Vrat je manj kot pri D. Zato so celice T pri števcih priljubljene: bit mora vedeti samo, kdaj naj se obrne.

**Zdaj JK.** Naslednja stanja so ista. Pri vsakem bitu se vprašaj: je zdaj 0 ali 1? Pri 0 izpolni J in v K vpiši X, pri 1 izpolni K in v J vpiši X.

| $`Q_1Q_2Q_3`$ zdaj | naslednje | $`J_1\,K_1`$ | $`J_2\,K_2`$ | $`J_3\,K_3`$ |
|---|---|---|---|---|
| 000 | 001 | 0 X | 0 X | 1 X |
| 001 | 010 | 0 X | 1 X | X 1 |
| 010 | 011 | 0 X | X 0 | 1 X |
| 011 | 100 | 1 X | X 1 | X 1 |
| 100 | 101 | X 0 | 0 X | 1 X |
| 101 | 000 | X 1 | 0 X | X 1 |
| 110 | XXX | X X | X X | X X |
| 111 | XXX | X X | X X | X X |

Za vsakega od šestih stolpcev nariši en Karnaughov diagram. V stolpcih $`J_3`$ in $`K_3`$ sta samo 1 in X, zato sta oba enaka 1. $`K_1`$ je 0 pri 100 in 1 pri 101, vse ostalo je X, zato je $`K_1=Q_3`$. Na enak način dobiš

```math
J_1=Q_2Q_3,\quad K_1=Q_3,\quad J_2=\overline{Q_1}Q_3,\quad K_2=Q_3,\quad J_3=K_3=1
```

**Preveri neuporabljeni stanji.** Vstavi ju v enačbe za D.

- 110: $`D_1=0+1=1`$, $`D_2=0+1=1`$, $`D_3=1`$, naslednje je 111.
- 111: $`D_1=1+0=1`$, $`D_2=0+0=0`$, $`D_3=0`$, naslednje je 100, ki je v zanki.

Po motnji se torej števec sam popravi v največ dveh impulzih. Z enačbami za T gre 111 v 010, z JK v 000. Rezultati so različni, a vsi v redu: tvoj X je vsakič postal drugo število.

#### Še dve stvari o števcih

**Serijski ali sinhronski?** Poglej urine žice. Če ima vsaka celica isti CLK, je števec **sinhronski**. Če gre $`Q_0`$ na urin vhod naslednje celice, je **serijski**. Ta ne potrebuje vrat, vendar vsaka celica čaka na prejšnjo, zato je počasnejši. Smeri štetja ne ugibaj. Zapiši začetno stanje, izvedi eno fronto ure, vprašaj se »ali je $`Q_0`$ naredil fronto, na katero se odzove naslednja celica?« in zapiši novo stanje. Trikotnik na urinem vhodu pomeni naraščajočo fronto, 0 v 1. Trikotnik z majhnim krogcem pomeni padajočo fronto, 1 v 0.

**Čip s števcem in resetom.** Kupiš lahko 4-bitni števec, ki šteje od 0 do 15. Za modul N ga pobriši predčasno. Pomembno je, kakšen reset ima čip:

| Reset | Kdaj pobriše | Za modul N zaznaj to število |
|---|---|---|
| **asinhronski** (asynchronous) | takoj, ne čaka na uro | N |
| **sinhronski** (synchronous) | ob naslednji fronti ure | N-1 |

Primer, modul 6 z asinhronskim resetom MR, ki briše pri 1: število 6 je 0110. To je prvo število, pri katerem je $`Q_2=1`$ in hkrati $`Q_1=1`$ (tukaj je $`Q_0`$ najnižji bit, tako kot na čipu). Torej $`MR=Q_2Q_1`$. Števec pokaže 0, 1, 2, 3, 4, 5, nato za nekaj nanosekund 6, nato 0.

> **Napaka v Zbirki, naloga 4.4 (p111).** Čip je 74HC193, njegov reset MR pa je asinhronski ([podatkovni list Texas Instruments](https://www.ti.com/lit/ds/symlink/sn74hc193.pdf) navaja »Asynchronous Clear«, »independent of the count and LOAD inputs«, torej neodvisno od vhodov za štetje in LOAD). Zbirka resetira pri 1000, to je 8. Stanje 8 zato takoj izgine in števec kaže 0 do 7, kar je **modul 8, ne 9**. Za modul 9 moraš zaznati 9, to je 1001: $`MR=Q_3Q_0=\overline{\overline{Q_3}+\overline{Q_0}}`$. To so troje vrat NOR, dvoje od njih uporabljenih kot negatorja. Na izpitu v enem stavku napiši, zakaj zaznaš 9, ker uradna rešitev zazna 8.

### Zdaj ti

**1.** Koliko flip-flopov potrebuješ za števec po modulu 5, modulu 8, modulu 9 in modulu 60?

**2.** S celicami D sestavi sinhronsko vezje, ki gre 0, 2, 1, 0, 2, 1, ... Uporabi kode 00, 10, 01. Kam gre 11?

**3.** S celicami T sestavi števec po modulu 3 z vhodom $`x`$. Pri $`x=1`$ šteje navzgor, pri $`x=0`$ miruje. Kode 00, 01, 10. Neuporabljeno stanje preveri za obe vrednosti $`x`$.

<details>
<summary>Odgovori</summary>

**1.** 3, 3, 4 in 6. Potence števila dve: 4, 8, 16, 32, 64. Modul 8 gre natanko v 3 celice. 60 je več kot 32, zato 6 celic.

**2.** Vrstice: 00 gre v 10, 10 gre v 01, 01 gre v 00, 11 gre v XX.

| $`Q_1Q_2`$ | naslednje | $`D_1`$ | $`D_2`$ |
|---|---|---|---|
| 00 | 10 | 1 | 0 |
| 01 | 00 | 0 | 0 |
| 10 | 01 | 0 | 1 |
| 11 | XX | X | X |

$`D_1=\overline{Q_1}\,\overline{Q_2}`$ in $`D_2=Q_1`$ (pomaga X). Iz 11 dobimo $`D_1=0`$, $`D_2=1`$, torej 01. Vrne se v zanko.

**3.** Vhod podvoji število vrstic: najprej vsa stanja za $`x=0`$, nato vsa za $`x=1`$.

| $`x`$ | $`Q_1Q_2`$ | naslednje | $`T_1`$ | $`T_2`$ |
|---|---|---|---|---|
| 0 | 00 | 00 | 0 | 0 |
| 0 | 01 | 01 | 0 | 0 |
| 0 | 10 | 10 | 0 | 0 |
| 0 | 11 | XX | X | X |
| 1 | 00 | 01 | 0 | 1 |
| 1 | 01 | 10 | 1 | 1 |
| 1 | 10 | 00 | 1 | 0 |
| 1 | 11 | XX | X | X |

$`T_1=xQ_1+xQ_2`$ in $`T_2=x\overline{Q_1}`$. Neuporabljeno stanje 11: pri $`x=1`$ gre v 01, nazaj v zanko. Pri $`x=0`$ se nič ne obrne, zato ostane v 11, dokler $`x`$ ne postane 1.

</details>

### Se ti je zataknilo?

- **Zamešani biti.** Nad tabelo napiši »$`Q_1`$ = levi bit, najvišji«. V Zbirki je v nalogah 4.3, 4.5 in 4.6 $`Q_1`$ najvišji bit. Na čipih je $`Q_0`$ najnižji.
- **Stolpci Karnaughovega diagrama v vrstnem redu 00, 01, 10, 11.** Pravi vrstni red je 00, 01, **11, 10**. Vzbujalna tabela je v vrstnem redu štetja, zato se pri prepisovanju zadnja stolpca zamenjata.
- **Narobe izpolnjena J in K.** Vprašaj se samo »je bit zdaj 0 ali 1?«. Pri 0 izpolni J in v K vpiši X. Pri 1 izpolni K in v J vpiši X.
- **X na napačnem mestu.** V stolpcih naslednjega stanja imajo X samo neuporabljene kode. Uporabljeno stanje ima vedno točno določeno naslednje stanje.

### Gotovo, ko

Na prazen list v 20 minutah sestaviš števec po modulu 5 s celicami D, tvoje preverjanje (vsako stanje vstaviš v enačbe) pa da 000, 001, 010, 011, 100, 000.

### Naprej

Najprej preleti (20 min):

- [Predavanje 7](<../originals/Digitalne strukture/1 Predavanja/7 Sekvenčna vezja.pdf>) p42-48 (števci, serijski in sinhronski), p56-58 (tabele celic), p77-82 (recept na celem primeru).
- [AV8](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV8 - Števci.pdf>) p3-5 (isti števec z D, T in JK).

Nato naloge iz [Zbirke](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) in AV8:

| | Naloga | Kje | Minute | Na kaj paziš |
|---|---|---|---|---|
| Uči se | 4.3 | p108-110 | 15 | recept, vsak korak je razložen |
| Uči se | AV8 naloga 23 | AV8 p8-10 | 10 | modul 3, eno neuporabljeno stanje |
| Uči se | 4.5, samo vezje 1 | p112-114 | 15 | vhod $`x`$, ki izbere smer |
| Uči se | 4.6 | p116-119 | 25 | celice JK in izhod |
| Uči se | AV8 naloga 24 | AV8 p13-17 | 20 | isto s tremi stanji |
| Test | D4.1 | p142 | 10 | serijski ali sinhronski, v katero smer |
| Rezerva | D4.2 | p142 | 20 | celice T, namesto vrat multipleksorji |
| Rezerva | 4.5, vezje 2 | p114-116 | 15 | register, ki shranjuje ali pomika, 32 vrstic |
| Rezerva | 4.4 | p110-112 | 15 | najprej preberi opombo o napaki zgoraj |

Dve opombi:

- V 4.5 ima tabela na p115 v 4. in 8. vrstici X za $`y_1y_2`$. To je spodrsljaj: register uporablja vsa štiri stanja, zato je tam izhod 11. Enačbe so pravilne.
- V D4.2 lahko najprej poiščeš običajne enačbe in jih primerjaš s temi: $`T_1=\overline{x}Q_1+xQ_2`$, $`T_2=x\overline{Q_1}+Q_2`$, $`y=Q_1`$ (kode $`S_P=00`$, $`S_Q=01`$, $`S_R=10`$).

---

## L8 · Avtomati: Moore, Mealy in manj stanj

*ned 31. jan, 14:00-17:00*

### V enem stavku

Stavek, kot je »daj 1 vsakič, ko je bil vhod 1, 0, 1«, spremeniš v diagram stanj, odstraniš stanja, ki jih ne potrebuješ, in nato vezje zgradiš po receptu iz L7.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **Mooreovo vezje, Mooreova izvedba** | Moore circuit | izhod je odvisen samo od stanja |
| **Mealyjevo vezje, Mealyjeva izvedba** | Mealy circuit | izhod je odvisen od stanja in od trenutnega vhoda |
| **prehod** | transition | puščica iz enega stanja v drugo |
| **detektor zaporedja** | sequence detector | da 1, ko pride določen vzorec bitov |
| **združljiva stanja** | compatible states | stanja, ki se obnašajo enako, zato jih lahko združiš v eno |
| **kandidati za združljiva stanja** | candidates | pari z enakim izhodom, ki jih je treba še preveriti |
| **minimizacija stanj** | state minimisation | iskanje in združevanje združljivih stanj |

### Ideja

**Moore ali Mealy?** Oba imata stanja in puščice. Razlika je v tem, kje je zapisan izhod.

| | Moore | Mealy |
|---|---|---|
| Izhod je odvisen od | stanja | stanja in vhoda |
| V diagramu | $`y=1`$ ob krogu | na puščici, kot $`x/y`$, na primer 1/0 |
| V tabeli stanj | dodaten stolpec $`y`$ | v celici, kot $`S_2/1`$ |
| V enačbi | samo $`Q`$: $`y=Q_1Q_2`$ | tudi $`x`$: $`y=xQ_1`$ |
| Število stanj | enako ali večje | enako ali manjše |
| Kdaj se izhod spremeni | po fronti ure | takoj, ko se spremeni vhod |

Oznaka **1/0** na puščici pomeni »vhod 1, izhod 0«. To ni ulomek.

**Iz Mealyja v Moora** (**pretvorba**). Mooreovo stanje ima lahko samo en izhod. Zato poglej puščice, ki pridejo **v** vsako stanje:

1. Vse vhodne puščice imajo enak izhod: stanje ostane in dobi ta izhod.
2. Izhodi so različni: stanje razdeli, za vsak izhod naredi eno kopijo. Obe kopiji dobita enake izhodne puščice, kot jih je imelo staro stanje.
3. Vsaka puščica gre zdaj v kopijo s svojim izhodom.

**Iz Moora v Mealyja.** Na vsako puščico napiši izhod stanja, v katerem se puščica **konča**. Nato preveri, ali lahko katera stanja združiš.

**Katera stanja lahko združiš?** Dve stanji sta združljivi, če ju od zunaj nihče ne more ločiti. Pravili sta dve:

1. Izhoda sta enaka. Pri Mealyju: enaka pri vsakem vhodu.
2. Pri vsakem vhodu je naslednje stanje isto ali pa naslednji stanji tvorita par, ki je tudi sam združljiv.

Pravilo 2 te pošlje k drugemu paru, zato delaš v krogih in **prečrtaš**, kar zagotovo odpade. Ko v nekem krogu ne prečrtaš nič novega, je vse, kar ostane, združljivo.

**Od stavka do diagrama.** Pri vsakem stanju se vprašaj: »Kateri uporabni del vzorca je pravkar prišel?« Po tem poimenuj stanja. Vsako stanje potem potrebuje natanko eno puščico za $`x=0`$ in eno za $`x=1`$.

### Rešimo skupaj

#### Lahko: isti detektor kot Mealy in kot Moore

Naloga: izhod je 1 vsakič, ko gre vhod 0, 1.

**Kaj si moramo zapomniti?** Samo to, ali je bil zadnji bit 0. Dve stanji:

- A: še nič uporabnega, zadnji bit ni bil 0
- B: zadnji bit je bil 0

**Mealyjev diagram.** Iz B je z vhodom 1 vzorec zaključen, zato dobi ta puščica izhod 1.

```mermaid
stateDiagram-v2
    direction LR
    A --> A: 1/0
    A --> B: 0/0
    B --> B: 0/0
    B --> A: 1/1
```

| Stanje | $`x=0`$ | $`x=1`$ |
|---|---|---|
| A | B/0 | A/0 |
| B | B/0 | A/1 |

**Zdaj ga pretvori v Moora.** Poglej vhodne puščice.

- V B: iz A z 0/0 in iz B z 0/0. Izhod je vedno 0, zato B ostane z $`y=0`$.
- V A: iz A z 1/0 in iz B z 1/1. Izhoda sta različna, zato stanje razdeli: $`A_0`$ z $`y=0`$ in $`A_1`$ z $`y=1`$.

Obe kopiji imata enaka prehoda kot A: z 0 v B in z 1 v A. Stara puščica »A z 1« je imela izhod 0, zato se konča v $`A_0`$. Puščica »B z 1« je imela izhod 1, zato se konča v $`A_1`$.

| Stanje | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| $`A_0`$ | B | $`A_0`$ | 0 |
| $`A_1`$ | B | $`A_0`$ | 1 |
| B | B | $`A_1`$ | 0 |

Tri stanja namesto dveh. Primerjaj ju na nekem vhodu, z začetkom v A (ali $`A_0`$):

| Vhod $`x`$ | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|
| Izhod $`y`$ | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |

Oba dasta isto vrstico. V Mealyjevem vezju se 1 pojavi, ko je vhod še prisoten, v Mooreovem pa šele po fronti ure.

**In nazaj.** Na vsako puščico napiši izhod končnega stanja: $`A_0`$ postane B/0, $`A_0`$/0, in $`A_1`$ postane B/0, $`A_0`$/0. Vrstici sta enaki, zato se spet združita v A.

#### Združevanje stanj s tabelo parov

Moj primer. Poišči najmanjše število stanj.

| Stanje | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| A | B | D | 0 |
| B | B | C | 0 |
| C | A | E | 1 |
| D | B | A | 0 |
| E | A | D | 0 |

**Korak 1, kandidati.** Enak izhod. Izhod $`y=1`$ ima samo C, zato C ostane sam. Izhod $`y=0`$ imajo A, B, D, E, iz njih dobiš 6 parov.

**Korak 2, naslednji pari.** Za par (A, B) pri $`x=0`$: A gre v B in B gre v B, isto stanje, v redu. Pri $`x=1`$: A gre v D in B gre v C, torej par (C, D). Tako naredi za vse pare.

| Par | $`x=0`$ | $`x=1`$ | Krog 1 | Krog 2 |
|---|---|---|---|---|
| (A, B) | isto | (C, D) | prečrtan: C in D imata različna izhoda | |
| (A, D) | isto | (A, D) | ostane | ostane |
| (A, E) | (A, B) | isto | ostane | prečrtan, ker je prečrtan (A, B) |
| (B, D) | isto | (A, C) | prečrtan | |
| (B, E) | (A, B) | (C, D) | prečrtan | |
| (D, E) | (A, B) | (A, D) | ostane | prečrtan, ker je prečrtan (A, B) |

Tretji krog ne prečrta nič novega. Par (A, D) kaže samo sam nase in to je v redu: A in D se nikoli ne razlikujeta v izhodu.

**Korak 3, nova tabela.** $`S_A=A=D`$, $`S_B=B`$, $`S_C=C`$, $`S_D=E`$. Vsak D zamenjaj s $`S_A`$.

| Stanje | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| $`S_A`$ | $`S_B`$ | $`S_A`$ | 0 |
| $`S_B`$ | $`S_B`$ | $`S_C`$ | 0 |
| $`S_C`$ | $`S_A`$ | $`S_D`$ | 1 |
| $`S_D`$ | $`S_A`$ | $`S_A`$ | 0 |

Pet stanj je potrebovalo 3 flip-flope, štiri potrebujejo samo 2. Zato se vse to delo splača.

#### Izpitna raven: detektor za 101, od stavka do vezja

Moja naloga po zgledu naloge 4.11 iz Zbirke (p129-131), ki zahteva 1011.

*Zgradi Mealyjevo vezje, ki da $`y=1`$ vsakič, ko se na vhodu $`x`$ pojavi zaporedje 101. Uporabi celice D.*

**1. Stanja.** Eno stanje za vsak uporaben začetek vzorca:

- $`S_1`$: še nič uporabnega
- $`S_2`$: prišla je »1«
- $`S_3`$: prišlo je »10«

**2. Najprej puščice vzorca.** $`S_1`$ gre z 1 v $`S_2`$. $`S_2`$ gre z 0 v $`S_3`$. V $`S_3`$ vhod 1 zaključi 101, zato je izhod 1. Kje pa se ta puščica konča?

**Prekrivanje (overlapping).** Zadnja 1 v 101 je lahko prva 1 naslednjega zaporedja 101. V 10101 se vzorec pojavi dvakrat. Po uspehu torej nismo na začetku, ker »1« že imamo: puščica gre v $`S_2`$.

**3. Nato manjkajoče puščice.** Pri vsaki vzemi bite, ki so že prišli, dodaj novi bit in poišči najdaljši konec, ki je hkrati začetek zaporedja 101.

| Stanje | Novi bit | Prišlo je | Najdaljši uporabni konec | Pojdi v |
|---|---|---|---|---|
| $`S_1`$ | 0 | 0 | ni ga | $`S_1`$ |
| $`S_2`$ | 1 | 11 | 1 | $`S_2`$ |
| $`S_3`$ | 0 | 100 | ni ga | $`S_1`$ |

```mermaid
stateDiagram-v2
    direction LR
    S1 --> S1: 0/0
    S1 --> S2: 1/0
    S2 --> S2: 1/0
    S2 --> S3: 0/0
    S3 --> S1: 0/0
    S3 --> S2: 1/1
```

**4. Tabela stanj in kodiranje.** Tri stanja, torej 2 celici: $`S_1=00`$, $`S_2=01`$, $`S_3=10`$, koda 11 pa ostane neuporabljena.

| Stanje | $`x=0`$ | $`x=1`$ |
|---|---|---|
| $`S_1`$ | $`S_1`$/0 | $`S_2`$/0 |
| $`S_2`$ | $`S_3`$/0 | $`S_2`$/0 |
| $`S_3`$ | $`S_1`$/0 | $`S_2`$/1 |

Nobeni dve vrstici nimata hkrati enakih izhodov in združljivih naslednjih stanj, zato ne moreš združiti ničesar: $`S_3`$ ima drugačen izhod, $`S_1`$ in $`S_2`$ pa pri $`x=0`$ vodita v $`S_1`$ in $`S_3`$, ki nista združljivi.

**5. Vzbujalna tabela.** Pri celicah D je D kar naslednje stanje.

| $`x`$ | $`Q_1(n)`$ | $`Q_2(n)`$ | $`D_1=Q_1(n+1)`$ | $`D_2=Q_2(n+1)`$ | $`y`$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | X | X | X |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | X | X | X |

**6. Karnaughovi diagrami.** Stolpci so $`xQ_1`$, vrstici $`Q_2`$.

$`D_1`$:

| $`Q_2`$ \ $`xQ_1`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 0 | 0 |
| **1** | 1 | X | X | 0 |

$`D_2`$:

| $`Q_2`$ \ $`xQ_1`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 1 | 1 |
| **1** | 0 | X | X | 1 |

$`y`$:

| $`Q_2`$ \ $`xQ_1`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 1 | 0 |
| **1** | 0 | X | X | 0 |

```math
D_1=\overline{x}\,Q_2\qquad D_2=x\qquad y=xQ_1
```

V $`D_1`$ združi 1 z X na njeni desni: v obeh poljih je $`x=0`$ in $`Q_2=1`$. $`D_2`$ je cela desna polovica, kjer je $`x=1`$. V $`y`$ združi 1 z X pod njo.

**7. Vezje.** Negator in vrata AND na vhod $`D_1`$, žica $`x`$ naravnost na $`D_2`$, vrata AND z $`x`$ in $`Q_1`$ za $`y`$. CLK na obe celici. Ker je $`x`$ v enačbi za $`y`$, je to Mealyjevo vezje.

**Preveri z nekim vhodom.** Začni v $`S_1`$.

| $`x`$ | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| stanje prej | S1 | S2 | S2 | S3 | S2 | S3 | S2 | S3 | S1 | S2 | S3 | S2 |
| $`y`$ | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |

Trije zadetki, prva dva si delita eno 1. Neuporabljeno stanje 11 gre pri $`x=0`$ v 10 in pri $`x=1`$ v 01, zato se vezje brez pomoči vrne v pravo delovanje.

**Če naloga zahteva Moora.** V $`S_2`$ pridejo puščice z izhodom 0 in ena z izhodom 1, zato se $`S_2`$ razdeli na $`S_{20}`$ in $`S_{21}`$. Štiri stanja:

| Stanje | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| $`S_1`$ | $`S_1`$ | $`S_{20}`$ | 0 |
| $`S_{20}`$ | $`S_3`$ | $`S_{20}`$ | 0 |
| $`S_{21}`$ | $`S_3`$ | $`S_{20}`$ | 1 |
| $`S_3`$ | $`S_1`$ | $`S_{21}`$ | 0 |

### Zdaj ti

**1.** Moore ali Mealy? a) $`y=Q_1\overline{Q_2}`$, b) $`y=\overline{x}Q_1+Q_2`$, c) tabela stanj z enim ločenim stolpcem $`y`$.

**2.** Pretvori to Mealyjevo tabelo v Mooreovo. Koliko stanj dobiš? Kaj dela vezje?

| Stanje | $`x=0`$ | $`x=1`$ |
|---|---|---|
| E | E/0 | O/1 |
| O | O/1 | E/0 |

**3.** Zgradi Mealyjev detektor za 100 s celicami D: diagram kot tabelo, nato enačbe. Kode so $`S_1=00`$, $`S_2=01`$, $`S_3=10`$.

<details>
<summary>Odgovori</summary>

**1.** a) Moore, v enačbi je samo $`Q`$. b) Mealy, v enačbi je $`x`$. c) Moore, en izhod na stanje.

**2.** V E: E z 0/0 in O z 1/0, izhod je vedno 0. V O: E z 1/1 in O z 0/1, izhod je vedno 1. Nobeno stanje se ne razdeli, zato imaš **2 stanji**: E z $`y=0`$ in O z $`y=1`$. Izhod je 1, kadar je dosedanje število enic liho. Primer: vhod 10110 da 11011.

**3.** $`S_1`$: nič, $`S_2`$: prišla je »1«, $`S_3`$: prišlo je »10«.

| Stanje | $`x=0`$ | $`x=1`$ |
|---|---|---|
| $`S_1`$ | $`S_1`$/0 | $`S_2`$/0 |
| $`S_2`$ | $`S_3`$/0 | $`S_2`$/0 |
| $`S_3`$ | $`S_1`$/1 | $`S_2`$/0 |

Po 100 noben konec ni uporaben, zato nazaj v $`S_1`$. V $`S_3`$ je pri vhodu 1 zadnji bit uporabna »1«, zato pojdi v $`S_2`$. Naslednja stanja so enaka kot pri 101, premakne se samo izhod: $`D_1=\overline{x}Q_2`$, $`D_2=x`$, $`y=\overline{x}Q_1`$. Preverjanje: vhod 1100100010 da 0001001000.

</details>

### Se ti je zataknilo?

- **»Po napačnem bitu greš vedno nazaj na začetek.«** To ni res. Napačni bit je lahko začetek novega poskusa. Pomagaj si z vprašanjem »kateri je najdaljši uporabni konec?«.
- **Stanju manjka puščica.** Preštej jih: pri enem vhodu $`x`$ gresta iz vsakega stanja natanko dve puščici, ena za 0 in ena za 1.
- **Pri pretvorbi iz Mealyja v Moora gledaš izhodne puščice.** Glej **vhodne**. Te odločijo, ali se stanje razdeli.
- **Stanja združiš samo zato, ker imajo enak izhod.** Zaradi enakega izhoda so šele kandidati. Združljivi morajo biti tudi naslednji pari.

### Gotovo, ko

Na praznem listu prideš v 25 minutah od »zaznaj 101« do $`D_1`$, $`D_2`$ in $`y`$, tvoja tabela stanj pa da za vhod 10101 prave izhode: 0, 0, 1, 0, 1.

### Naprej

Najprej poglej (15 min): [Predavanje 7](<../originals/Digitalne strukture/1 Predavanja/7 Sekvenčna vezja.pdf>) p59-61 (Mealy in Moore), p76 (oba diagrama drug ob drugem), p77-82 (detektor za 111, v celoti). V [Zbirki](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) preberi p105: isto vezje kot Moore in kot Mealy, s časovnim diagramom.

| | Naloga | Kje | Minute | Na kaj pazi |
|---|---|---|---|---|
| Uči se | 4.7 | p119-121 | 25 | Mealy v Moora, dve stanji se razdelita. Naredi diagram in tabelo, veliko tabelo s 16 vrsticami na p121 samo preberi |
| Uči se | 4.8 | p122-123 | 10 | združevanje, majhen primer |
| Uči se | 4.9 | p124-126 | 20 | združevanje z drugim krogom |
| Uči se | 4.11 | p129-131 | 30 | detektor s prekrivanjem |
| Test | D4.4 | p144 | 10 | Moore v Mealyja, nato združi |
| Test | D4.7 | p146 | 10 | diagram iz stavka |
| Rezerva | D4.3 | p143 | 30 | združevanje in enačbe, cel recept |
| Rezerva | D4.8 | p146-147 | 25 | dva vhoda, zato gredo iz vsakega stanja štiri puščice |

Opombe:

- **Preskoči D4.6 (p145-146).** To je ista tabela kot pri 4.9 z istim odgovorom.
- Zbirka nalogo 4.11 konča pri diagramu. Dokončaj jo in primerjaj:

<details>
<summary>Enačbe za 4.11 (moj izračun, preverjen s simulacijo)</summary>

Kode $`S_1=00`$, $`S_2=01`$, $`S_3=10`$, $`S_4=11`$:

```math
D_1=\overline{x}\,Q_2+xQ_1\overline{Q_2}\qquad D_2=x\qquad y=xQ_1Q_2
```

</details>

- V D4.3 črtica pri izhodu pomeni »ni pomembno«. Zadnja štiri stanja se združijo samo, če obe črtici prebereš kot 1.
- V D4.8 izhod v primeru že šteje enice, ki so prišle v istem stolpcu.

---

## L9 · VHDL: vezje, zapisano kot besedilo

*pon 1. feb, 09:00-12:00*

Lekcija in naloge: približno 85 minut. Po odmoru pišeš poskusni izpit 1, 75 minut.

### V enem stavku

VHDL je način, kako vezje opišeš z besedilom namesto z risbo, ker čipa z milijonom vrat nihče ne more narisati na roko.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **jezik za opis digitalnih vezij** | hardware description language | besedilo, ki opisuje vezje, in ne program, ki teče korak za korakom |
| **knjižnica** (library) | library | pripravljene definicije, ki jih naložiš na vrhu datoteke |
| **vmesnik** (entity) | entity | zunanjost škatle: njeno ime, vhodi in izhodi |
| **arhitektura**, **zgradba** (architecture) | architecture | notranjost škatle: kaj vezje dela |
| **notranji signal** | internal signal | žica znotraj škatle |
| **vektor**, **večbitni signal** | vector | več žic z enim imenom |
| **prireditveni operator** `<=` | assignment operator | desno stran poveže z žico na levi strani |
| **združevanje, razdruževanje signalov** | joining, splitting | iz ozkih signalov narediš enega širokega ali obratno |
| **pogojni stavek** `when-else` | conditional statement | vrednost izbereš s pogoji, kot pri multipleksorju |
| **izbirni stavek** `with-select-when` | selection statement | vrednost izbereš z enim signalom, kot pri dekodirniku |
| **sočasno, sekvenčno** | concurrent, sequential | vse hkrati; eno za drugim |
| **fronta ure** | clock edge | trenutek, ko se ura spremeni, iz 0 v 1 je pozitivna fronta |

### Ideja

**Datoteka ima tri dele.** Predstavljaj si čip na mizi.

```text
library       katera orodja uporabljam    "uporabljam paket IEEE"
entity        čip od zunaj                nožice: vhodi in izhodi
architecture  čip od znotraj              vrata in flip-flopi med nožicami
```

Cela datoteka za ena vrata AND (enaka kot v AV6 p63):

```vhdl
library IEEE;
use IEEE.std_logic_1164.all;

entity vrata_and is
  port (A, B : in  std_logic;
        F    : out std_logic);
end vrata_and;

architecture P1 of vrata_and is
begin
  F <= A and B;
end P1;
```

Preberi na glas: »Škatla z imenom `vrata_and` ima vhoda A in B ter izhod F, vsak je ena žica. Znotraj je F enak A AND B.«

**Dve vrsti žic.**

| Napišeš | Dobiš | Vrednost je videti tako |
|---|---|---|
| `std_logic` | eno žico | `'1'` z enojnimi narekovaji |
| `std_logic_vector(3 downto 0)` | štiri žice s številkami 3, 2, 1, 0 | `"1101"` z dvojnimi narekovaji |

Številka 3 je skrajno leva žica, najpomembnejši bit (MSB). Če je `A` enak `"1101"`, potem je `A(3)='1'`, `A(2)='1'`, `A(1)='0'`, `A(0)='1'`. Štiri žice so `3 downto 0` in ne `4 downto 0`: štej tudi ničlo.

Če želiš z vektorjem **šteti**, uporabi tip `unsigned` in dodaj vrstico `use IEEE.numeric_std.all;`. Ta tip je vektor, ki sme računati `+ 1`.

**Operatorji.** `and`, `or`, `not`, `nand`, `nor`, `xor`, `xnor` so vrata (AV6 p50 piše `nxor`, vendar VHDL pozna samo `xnor`). Za primerjanje: `=`, `/=` (ni enako), `<`, `>`, `<=`, `>=`. Znak `<=` ima dve vlogi: zunaj pogoja priredi vrednost, v pogoju pa pomeni »manjše ali enako«.

**Največja razlika od Pythona ali C-ja.** Vrstice v arhitekturi niso koraki. Vsaka vrstica je kos vezja in vsi kosi delujejo hkrati. Zato vrstni red vrstic ni pomemben. Zbirka zato najprej napiše vrstico za izhod in šele za njo vrstice za notranje žice (p158).

**Združevanje in rezanje.** `&` postavi žice eno ob drugo. To **ni** AND.

```vhdl
signal A, C : std_logic_vector(3 downto 0);
A <= "1101";
C <= A(2 downto 0) & A(3);
```

Korak za korakom: `A(2 downto 0)` so trije desni biti, `"101"`. `A(3)` je levi bit, `'1'`. Skupaj: C = `"1011"`. Vsi biti so se premaknili za eno mesto v levo, levi pa se je vrnil na desni strani. Za to ne potrebuješ nobenih vrat, samo žice.

**when-else** preverja pogoje od zgoraj navzdol in vzame prvega, ki drži:

```vhdl
Y <= "11" when I(3) = '1' else
     "10" when I(2) = '1' else
     "01" when I(1) = '1' else
     "00";
```

Če sta `I(3)` in `I(1)` oba 1, zmaga prva vrstica in Y = `"11"`. To besedilo je torej **kodirnik s prioriteto**, isto vezje kot naloga 2.1 v Zbirki. Zadnja vrednost nima pogoja: pokrije vse ostalo.

**with-select** pogleda en signal in izbere vrstico, kot pri branju pravilnostne tabele. Tu je G 2-bitno število v Grayevi kodi, B pa postane navadno dvojiško število:

```vhdl
with G select
  B <= "00" when "00",
       "01" when "01",
       "10" when "11",
       "11" when others;
```

Vrstice se končajo z vejico, zadnja pa je vedno `when others`. Tu »others« pomeni G = `"10"`, torej je B = `"11"`.

**Pomnjenje potrebuje proces s fronto ure.** Flip-flop prepiše D v Q samo ob fronti:

```vhdl
process (CLK)
begin
  if rising_edge(CLK) then
    Q <= D;
  end if;
end process;
```

Ime v oklepaju za `process` je signal, ki proces zbudi: tu se odzove samo na spremembo CLK. Stavka `else` ni. Kadar ni fronte, nihče ne pove, kakšen naj bo Q, zato Q obdrži staro vrednost. To je pomnjenje. V starejšem slogu se isti pogoj zapiše `if (CLK'event and CLK='1') then`. Zbirka uporablja tega.

| Pogoj | Kaj dobiš |
|---|---|
| `if C = '1' then Q <= D;` | **zapah D** (latch): odprt je ves čas, ko je C enak 1 |
| `if rising_edge(CLK) then Q <= D;` | **flip-flop D**: prepiše samo ob fronti |

### Rešimo skupaj

**Zelo lahko: od besedila do vrat.** Kaj naredi to vezje?

```vhdl
architecture opis of vezje is
  signal w : std_logic;
begin
  F <= w or C;
  w <= A and not B;
end opis;
```

1. Poišči notranjo žico: `signal w`. To ni nožica čipa, ampak je znotraj.
2. Preberi vrstico za `w`: $`w = A\,\overline{B}`$. To sta negator na B in ena vrata AND.
3. Preberi vrstico za `F`: $`F = w + C`$. To so ena vrata OR.
4. Vstavi w v F:

```math
F = A\,\overline{B} + C
```

5. Preveri s tabelo:

| A | B | C | w | F |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 |

Vrstica za F stoji pred vrstico za w. To je v redu, obe sta žici, ki obstajata hkrati.

**Težje: preberi števec.** Po zgledu števca iz Zbirke p168-169 in AV8 p12. Kaj dela to vezje?

```vhdl
library IEEE;
use IEEE.std_logic_1164.all;
use IEEE.numeric_std.all;

entity stevec is
  port (CLK, x : in  std_logic;
        Q      : out unsigned(1 downto 0);
        y      : out std_logic);
end stevec;

architecture opis of stevec is
  signal R : unsigned(1 downto 0) := "00";
  signal D : unsigned(1 downto 0);
begin
  process (CLK)
  begin
    if rising_edge(CLK) then
      R <= D;
    end if;
  end process;

  D <= R    when x = '0' else
       "10" when R = "00" else
       R - 1;

  Q <= R;
  y <= '1' when R = "00" else '0';
end opis;
```

**Korak 1. Poišči pomnilni del.** Poišči fronto ure. `R <= D` se zgodi ob fronti in R ima dva bita, torej sta tu **dva flip-flopa D**. R je sedanje stanje, D je naslednje stanje. `:= "00"` je začetna vrednost R. V knjigah je ni, vendar se v simulatorju R potem začne kot neznan (`U`) in števec nikoli ne začne šteti.

**Korak 2. Poimenuj tri dele.** Vse zunaj procesa so vrata.

```mermaid
flowchart LR
    X[x] --> N["vhodna vrata: vrstica za D"]
    N -->|D| M["pomnilni del: proces, 2 flip-flopa"]
    M -->|R| O["izhodna vrata: vrstici za Q in y"]
    M -->|R| N
    O --> Y["Q, y"]
```

Zakaj sploh potrebujemo R? Ker po pravilu iz Zbirke na izhod (`out`) lahko samo pišeš, brati pa ga ne moreš (Zbirka p156). Vezje mora prebrati svoje stanje, zato je stanje v notranjem signalu R in se od tam prepiše v Q.

**Korak 3. Določi naslednje stanje** iz vrstice `when-else`, od zgoraj navzdol.

- x = 0: prva vrstica, D = R. Stanje ostane.
- x = 1 in R = 00: druga vrstica, D = 10. Potrebuje svojo vrstico, ker bi 00 - 1 v dveh bitih dalo 11.
- x = 1 in R je kaj drugega: zadnja vrstica, D = R - 1.

| Stanje R | Naslednje, x = 0 | Naslednje, x = 1 | y |
|---|---|---|---|
| 00 | 00 | 10 | 1 |
| 01 | 01 | 00 | 0 |
| 10 | 10 | 01 | 0 |
| 11 (neuporabljeno) | 11 | 10 | 0 |

**Korak 4. Nariši in povej z besedami.**

```mermaid
stateDiagram-v2
    s0: 00, y=1
    s1: 01, y=0
    s2: 10, y=0
    s0 --> s2: x=1
    s2 --> s1: x=1
    s1 --> s0: x=1
    s0 --> s0: x=0
    s1 --> s1: x=0
    s2 --> s2: x=0
```

Šteje 0, 2, 1, 0, 2, ... To je torej števec s 3 stanji: **števec navzdol po modulu 3**. Šteje, ko je x = 1, in čaka, ko je x = 0. Izhod y pove »stanje je 0«. Izhod je odvisen samo od stanja, zato je to **Mooreovo** vezje.

**Ko pišeš svoj števec,** obdrži celo besedilo in spremeni samo vrstico `D <=`. Za števec navzgor po modulu 3:

```vhdl
D <= "00" when R = "10" else
     R + 1;
```

### Zdaj ti

**1.** `A` je `"1001"`, `B` je `"0111"`, oba sta `std_logic_vector(3 downto 0)`. Koliko je `C <= B(1 downto 0) & A(3 downto 2);`?

**2.** Napiši vmesnik `mux2` z enobitnimi vhodi `A`, `D0`, `D1` in izhodom `F`. Nato napiši eno vrstico `when-else`: F je D0, ko je A enak 0, sicer je D1.

**3.** Napiši deklaracijo signalov in vrstico `D <=` za števec navzgor po modulu 5. Koliko flip-flopov ima? Kaj se zgodi, če se zbudi v stanju 5, 6 ali 7?

<details>
<summary>Odgovori</summary>

**1.** `B(1 downto 0)` sta desna dva bita, `"11"`. `A(3 downto 2)` sta leva dva bita, `"10"`. C = `"1110"`.

**2.**

```vhdl
entity mux2 is
  port (A, D0, D1 : in  std_logic;
        F         : out std_logic);
end mux2;
```

```vhdl
F <= D0 when A = '0' else
     D1;
```

Ključni korak: zadnja vrednost nima pogoja. V celi datoteki stojita nad vmesnikom še vrstici za knjižnico, kot pri `vrata_and`.

**3.** Stanja so 0, 1, 2, 3, 4. Dva bita dasta samo 4 stanja, zato potrebuješ 3 bite, to pa so **3 flip-flopi**.

```vhdl
signal R : unsigned(2 downto 0) := "000";
signal D : unsigned(2 downto 0);
```

```vhdl
D <= "000" when R = "100" else
     R + 1;
```

Iz 5 gre v 6, iz 6 v 7 in iz 7 nazaj v 0, ker v tri bite ne moreš zapisati 8. Zato se sam vrne v krog štetja.

</details>

### Se ti je zataknilo?

- **`&` prebereš kot AND.** V VHDL znak `&` združuje žice. Vrata so beseda `and`. Na risbi pa je škatlica z `&` v resnici vrata AND. Zmedeno, ampak tako pač je.
- **Napačni narekovaji.** En bit: `'1'`. Več bitov: `"10"`. Če za eno žico napišeš `"1"`, je to napaka.
- **Vrstice bereš kot korake.** Zunaj procesa ni nič »prej« ali »pozneje«. Vsako vrstico nariši kot svoja vrata in poveži enaka imena.
- **Manjka `else` ali `when others`.** Pri `when-else` in `with-select` vedno napiši zadnjo vrstico. `else` izpusti samo takrat, ko želiš pomnjenje, v procesu z uro.

### Gotovo, ko

Stran pokriješ in na papir v 8 minutah napišeš celo datoteko za števec po modulu 3: knjižnico, vmesnik, dva notranja signala, proces s fronto ure, vrstico `D <=` in `Q <= R`. Nato primerjaj z AV8 p12.

### Naprej

**Pozor, dva siva okvirja sta prihranjena za poskusni izpit.** Na p160 in p164 v Zbirki je siv okvir z nalogo, pod njim pa odgovor. Oba pokrij in preberi samo besedilo okoli njiju. Isti nalogi sta v AV6 p56-57 in v predavanju o VHDL p43 in p56, zato preskoči tudi te štiri prosojnice.

**Uči se (približno 35 min)**

| Kaj | Strani | Čas | Kaj odnesi od tega |
|---|---|---|---|
| Zbirka, razdelek 5.1, zgradba datoteke | p151-156 | 10 min | vmesnik, tipi, notranji signali |
| Zbirka, nalogi **5.1** in **5.2** | p157, p157-158 | 10 min | 5.2 najprej napiši po risbi, nato primerjaj |
| Zbirka, razdelka 5.2 in 5.3, združevanje, when-else, with-select | p159-163 | 7 min | MUX 4/1 na p162, dekodirnik na p163 |
| Zbirka, razdelek 5.4, proces in fronta, flip-flop D, števec | p165-169 | 8 min | števec na p168-169 |

**Tri majhne napake v Zbirki, da te ne zmedejo:**

- Števec na p168 in delilniki na p169-171 deklarirajo `R` ali `Q` kot `std_logic_vector`, nato pa pišejo `R+1` ali `Q+1`. Na p153 pa piše, da `numeric_std` računa samo s tipoma `unsigned` in `signed`, in prevajalnik se tam res ustavi: ni operatorja »+«. AV8 p12 ima isti števec s tipom `unsigned`. Piši tako kot AV8.
- Na p170 manjka podpičje v vrstici `CLK <= Q(1)`, napis pod prvim časovnim diagramom pa pravi »šestkratnega«, čeprav diagram kaže delilnik s 3.
- Na p159 »Pri nalogi 5.1« pomeni nalogo 5.2.

**Test, brez zapiskov (približno 20 min)**

| Kaj | Strani | Čas |
|---|---|---|
| Zbirka **D5.1**, deklariraj dva signala | p171 | 2 min |
| Predavanje o VHDL, naloga **4b**: dvobitni primerjalnik A > B z vrati in notranjimi signali | p47 | 8 min |
| AV6, naloga **4c**: isti primerjalnik kot MUX 8/1 z `when-else` | p61 | 5 min |
| AV6, naloga **4d**: dekodirnik 2-4 z vhodom E (enable), z `with-select` | p61 | 5 min |

Na prosojnicah ni odgovorov za 4b, 4c in 4d, zato so tu moji.

<details>
<summary>Odgovori za 4b, 4c, 4d</summary>

**4b.** Karnaughov diagram da $`f = A_1\overline{B_1} + A_0\overline{B_1}\,\overline{B_0} + A_1A_0\overline{B_0}`$. Z notranjimi signali u, v, w:

```vhdl
f <= u or v or w;
u <= A(1) and not B(1);
v <= A(0) and not B(1) and not B(0);
w <= A(1) and A(0) and not B(0);
```

**4c.** Naslov je `S <= A(1) & A(0) & B(1);`, S pa je deklariran kot `std_logic_vector(2 downto 0)`. Podatkovni vhodi z risbe so 0, 0, $`\overline{B_0}`$, 0, 1, 0, 1, $`\overline{B_0}`$.

```vhdl
f <= '0'      when S = "000" else
     '0'      when S = "001" else
     not B(0) when S = "010" else
     '0'      when S = "011" else
     '1'      when S = "100" else
     '0'      when S = "101" else
     '1'      when S = "110" else
     not B(0);
```

**4d.** Na risbi imajo vhod E in izhodi krogce, zato so aktivni pri 0 (tabela je v AV3 p6). `S <= E & A;`, kjer je A širok dva bita, zato ima S tri bite.

```vhdl
with S select
  Y <= "1110" when "000",
       "1101" when "001",
       "1011" when "010",
       "0111" when "011",
       "1111" when others;
```

</details>

**Rezerva**

- AV8 p11-12: flip-flop D in števec po modulu 3, čista različica.
- AV7 p39: zapah in flip-flop drug ob drugem.
- Zbirka p166 (zapah SR) in p169-171 (delilniki frekvence).
- AV6 p63-66: štiri kratke cele datoteke. Pokrij kodo, poglej risbo in jo napiši.

**Nato** si vzemi 10 minut odmora in piši **poskusni izpit 1** iz [načrta](PLAN.md#mock-exams), 75 minut, brez zapiskov.

---

## L10 · Kako brati vezje v obratni smeri in izbrati postopek

*pon 1. feb, 14:00-17:00*

Lekcija in naloge: približno 75 minut. Nato poskusni izpit 2, 75 minut, nato tvoje napake. Končaj do 17:00.

### V enem stavku

Dobiš končano vezje s flip-flopi in ugotoviš, kaj dela. Na enak način poiščeš tudi napako v svojem vezju.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **analiza** | analysis | od vezja do tega, kar vezje dela |
| **sinteza** | synthesis | obratno: od opisa do vezja |
| **sedanje stanje, naslednje stanje** | present state, next state | Q zdaj, $`Q_{(n)}`$, in Q po fronti ure, $`Q_{(n+1)}`$ |
| **vhodne enačbe spominskih celic**, **vzbujalne enačbe** | input equations of the flip-flops | kaj pride na vsak D, T, J ali K |
| **vzbujalna tabela** | excitation table | vsi x in Q, vhodi flip-flopov in naslednji Q |
| **karakteristična tabela** | characteristic table | kaj naredi en flip-flop pri svojih vhodih |
| **tabela stanj, diagram stanj** | state table, state diagram | isto obnašanje z imeni stanj, kot tabela ali kot krogi |
| **odkriti in odpraviti napake** | find and remove the faults | primerjaš tabelo, ki jo imaš, s tabelo, ki jo želiš |

### Ideja

V L7 in L8 je šla pot od besed do vezja. Analiza gre po isti poti nazaj. Enkrat je bila že v L6, z enim flip-flopom. Zdaj sta dva.

```mermaid
flowchart LR
    A[besede] --> B[diagram stanj] --> C[tabela stanj] --> D[vzbujalna tabela] --> E[enačbe] --> F[vezje]
    F -. analiza .-> E -. analiza .-> D -. analiza .-> C -. analiza .-> B -. analiza .-> A
```

Analiza je lažja od sinteze. Ničesar si ni treba izmisliti in nobenega Karnaughovega diagrama ne rišeš. Samo prepišeš, izpolniš in prebereš.

**Recept**

1. **Enačbe.** Pojdi na vhod vsakega flip-flopa (D, T, J, K) in sledi žici nazaj skozi vrata. Zapiši, kar najdeš. Enako naredi za izhod y. Pazi na majhne krogce in na žice, ki pridejo iz $`\overline{Q}`$.
2. **Moore ali Mealy?** Poglej enačbo za y. V njej je samo Q: **Moore**. V njej je tudi x: **Mealy**.
3. **Tabela, leva stran.** Zapiši vse kombinacije x in Q-jev. En x in dva flip-flopa: 8 vrstic.
4. **Vhodi flip-flopov.** Izpolni D, T, J, K in y iz enačb, vrstico za vrstico.
5. **Naslednje stanje.** Za vsak flip-flop uporabi njegovo pravilo:

| Celica | Naslednje stanje | Z besedami |
|---|---|---|
| D | $`Q_{(n+1)} = D`$ | prepiši D |
| T | $`Q_{(n+1)} = T \oplus Q_{(n)}`$ | T = 0 ohrani, T = 1 obrni |
| JK | $`Q_{(n+1)} = J\,\overline{Q_{(n)}} + \overline{K}\,Q_{(n)}`$ | 00 ohrani, 01 vpiši 0, 10 vpiši 1, 11 obrni |

6. **Tabela in diagram stanj.** Stanjem daj imena: S0 = 00, S1 = 01, S2 = 10, S3 = 11. Vsaka vrstica velike tabele je ena puščica.
7. **En stavek z besedami.** Začni v S0, nekaj urinih pulzov drži x = 1, nato x = 0, in povej, kaj se zgodi.

Kateri bit je levi in kateri desni? Uporabi vrstni red iz naloge. V Zbirki je Q1 običajno levi, pomembnejši bit.

**Iskanje napake.** Naredi dve tabeli: kaj vezje dela in kaj bi moralo delati. Označi vrstice, ki se razlikujejo. Nato določi pravilne enačbe in jih primerjaj z napačnimi. Razlika je žica, ki jo moraš prestaviti.

Preveri tudi priključka **S** in **R** na vrhu in dnu flip-flopa. Če imata krogec, sta aktivna pri 0. Če je potem S vezan na GND (0 V), je Q ves čas 1, ne glede na uro. Za normalno delovanje morata biti oba na +5 V.

### Rešimo skupaj

**Zelo lahko: en flip-flop.** Ena celica T, en vhod x in ena vrata XOR. Vhoda vrat sta x in Q, njihov izhod gre na T. Izhod vezja je y = Q. Kaj dela vezje?

Korak 1, enačba: $`T = x \oplus Q`$. Korak 2: v y = Q ni x, zato je to Moore. Koraki 3 do 5, tabela:

| x | Q(n) | T = x ⊕ Q | Q(n+1) | zakaj |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | ohrani |
| 0 | 1 | 1 | 0 | obrni |
| 1 | 0 | 1 | 1 | obrni |
| 1 | 1 | 0 | 1 | ohrani |

Korak 7: primerjaj stolpca x in Q(n+1). Enaka sta. Vezje torej ob vsaki fronti ure prepiše x: to je **flip-flop D, narejen iz flip-flopa T**.

**Izpitna raven: dve celici različnih vrst.** Po zgledu naloge 4.13 iz Zbirke (p133-134), z drugimi povezavami. Vhod je x. Celica 1 je JK, celica 2 je D.

```text
x ----------------------> D2
x AND Q2 ---------------> J1
x skozi negator --------> K1
Q1 ---------------------> y
```

**Korak 1, enačbe.**

```math
J_1 = x\,Q_{2(n)} \qquad K_1 = \overline{x} \qquad D_2 = x \qquad y = Q_{1(n)}
```

**Korak 2.** V y ni x, zato je to **Mooreovo** vezje.

**Koraki 3 do 5, vzbujalna tabela.** Najprej izpolni J1, K1, D2 in y. Nato določi Q1(n+1) po pravilu za JK in Q2(n+1) = D2.

| x | Q1(n) | Q2(n) | J1 | K1 | D2 | Q1(n+1) | Q2(n+1) | y |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

Dve vrstici počasi:

- Vrstica 1 0 1 (x = 1, Q1 = 0, Q2 = 1): J1 = 1 AND 1 = 1, K1 = NOT 1 = 0. J = 1, K = 0 pomeni »vpiši 1«, zato Q1 postane 1. D2 = 1, zato Q2 postane 1.
- Vrstica 1 1 0: J1 = 1 AND 0 = 0, K1 = 0. J = K = 0 pomeni »ohrani«. Q1 je bil 1, zato ostane 1.

**Korak 6, tabela in diagram stanj.**

| Sedanje stanje | Naslednje, x = 0 | Naslednje, x = 1 | y |
|---|---|---|---|
| S0 = 00 | S0 | S1 | 0 |
| S1 = 01 | S0 | S3 | 0 |
| S2 = 10 | S0 | S3 | 1 |
| S3 = 11 | S0 | S3 | 1 |

```mermaid
stateDiagram-v2
    S0: S0, y=0
    S1: S1, y=0
    S2: S2, y=1
    S3: S3, y=1
    S0 --> S0: 0
    S0 --> S1: 1
    S1 --> S0: 0
    S1 --> S3: 1
    S3 --> S3: 1
    S3 --> S0: 0
    S2 --> S0: 0
    S2 --> S3: 1
```

V S2 ne pride nobena puščica, zato vezje po začetku nikoli ne pride tja. S2 in S3 imata tudi enak izhod in enaki naslednji stanji, zato ju lahko združiš (**združljivi stanji**). Dovolj so tri stanja.

**Korak 7, z besedami.** Ničla vezje vedno vrne v S0. Prva enica ga pelje v S1, druga zapored pa v S3, kjer je y = 1. Torej: **y je 1, če je bil x enak 1 ob obeh zadnjih frontah ure.** To je detektor dveh (ali več) enic zapored.

**Poišči napako.** Po zgledu naloge 4.16 iz Zbirke. Študent želi števec navzgor po modulu 4 (0, 1, 2, 3, 0, ...) z dvema celicama D. V vezju je $`D_1 = Q_1 + Q_2`$ (vrata OR) in $`D_2 = \overline{Q_2}`$.

| Q1 | Q2 | vezje gre v | moralo bi iti v | enako? |
|---|---|---|---|---|
| 0 | 0 | 01 | 01 | da |
| 0 | 1 | 10 | 10 | da |
| 1 | 0 | 11 | 11 | da |
| 1 | 1 | **10** | **00** | **ne** |

Vezje šteje 0, 1, 2, 3, 2, 3, 2, 3, ... in se nikoli ne vrne v 0. Napačna je samo ena vrstica, in to samo pri Q1: za Q1 = Q2 = 1 potrebujemo D1 = 0, OR pa da 1. Vrata, ki dajo 1 za 01 in 10 ter 0 za 00 in 11, so XOR:

```math
D_1 = Q_1 \oplus Q_2
```

Popravek: vrata OR zamenjaj z vrati XOR. Drugega ne spreminjaj.

#### Kateri postopek za katero vprašanje

Na levi poišči besede iz naloge, nato naredi, kar piše na desni. Besede so iz Zbirke.

| V nalogi piše | To pomeni | Naredi to | Primer |
|---|---|---|---|
| **S pravili Booleove algebre poenostavite**, **dokažite ali ovrzite** | algebra, brez Karnaughovega diagrama | distributivni zakon, nato $`X + \overline{X} = 1`$, nato De Morgan. Da trditev ovržeš, je dovolj en protiprimer | 1.3, 1.9 |
| **zapišite pravilnostno tabelo** | vse kombinacije | 2, 4, 8 ali 16 vrstic, za vsaka vrata en pomožni stolpec | 1.5 |
| **v popolni obliki** | popolni obliki (PDNO, PKNO) | vsaka vrstica s f = 1 je minterm, vsaka vrstica s f = 0 je maksterm | 1.12, 1.17 |
| **v minimalni disjunktivni / konjunktivni obliki** | MDNO / MKNO | Karnaughov diagram, obkroži enice / obkroži ničle | 1.14 |
| **v smislu realizacijskega para**, **vrata NAND ali NOR** | izberi cenejšo obliko | MDNO za NAND, MKNO za NOR, preštej vhode in vrata, vzemi manjši par | D1.12 |
| **z multipleksorjem** | MUX | izberi naslovne spremenljivke, zapiši f kot $`m_0D_0 + m_1D_1 + \dots`$, odčitaj vhode D | 2.14 b |
| **z dekodirnikom**, **z demultipleksorjem** + OR | vsota mintermov | en izhod dekodirnika za vsak minterm, združi jih z OR | 2.7, D2.6 |
| **seštevalnik, odštevalnik** | seštevanje, odštevanje bitov | pravilnostna tabela s prenosom ali sposojenim bitom, nato Karnaughova diagrama za dva izhoda | 2.10, 2.11 |
| **primerjalnik** | primerjanje dveh števil | bit za bitom z NXOR ali tabela s 16 vrsticami | 2.13 |
| **PROM** | brez minimizacije | v pomnilnik zapiši celo pravilnostno tabelo | 2.15 |
| **PAL, PLA** | matrika AND, nato OR | Karnaughovi diagrami. Pri PLA poišči produkte, ki so skupni več funkcijam | 2.16 |
| **ali lahko nastopi hazard**, **odpravite** | statični hazard | Karnaughov diagram: dve sosednji polji v različnih skupinah. Dodaj skupino, ki pokrije obe | 3.6, 3.8 |
| **s časovnim diagramom pokažite** | časovni potek | ena vrstica za vsaka vrata, vsaka kasni za eno zakasnitev glede na svoj vhod | 3.3, 3.5 |
| **narišite časovni potek izhoda Q** | zapah ali flip-flop | najprej poglej znak pri uri: nivo ali fronta | 4.1 |
| **števec po modulu** N | števec | stanja od 0 do N-1, vzbujalna tabela, Karnaughovi diagrami, neuporabljena stanja so X | 4.3 |
| **zaporedje** 1011 | detektor zaporedja | eno stanje za vsak bit, ki ga že imaš, nato določi, kam po napačnem bitu | 4.11 |
| **iz diagrama stanj zgradite vezje** | sinteza | tabela stanj, kodiranje, vzbujalna tabela, Karnaughovi diagrami, vezje | 4.6 |
| **pretvorite iz Mealyjeve v Mooreovo** | pretvorba | poglej puščice, ki pridejo v stanje. Različni izhodi: stanje razdeli | 4.7 |
| **poiščite minimalno število stanj** | minimizacija stanj | pari z enakimi izhodi, prečrtaj pare, pri katerih naslednjih stanj ne moreš združiti | 4.8, 4.9 |
| **podano s časovnim diagramom** | stanja iz časovnega diagrama | novo stanje ob vsaki fronti ure, tabela stanj z vrzelmi, nato minimiziraj | 4.14 |
| **analizirajte vezje** | analiza | 7 korakov te lekcije | 4.13 |
| **odkriti in odpraviti napake** | iskanje napak | tabela, ki jo imaš, tabela, ki jo želiš, primerjaj | 4.16 |
| **deklarirajte, opišite z jezikom VHDL** | VHDL | library, entity, architecture | 5.1, 5.2 |

Še dva izraza, ki spremenita odgovor:

- **Dostopne so spremenljivke v negirani in nenegirani obliki**: $`\overline{x}`$ dobiš zastonj, negatorjev ne riši.
- **Vezja ni potrebno risati**: ustavi se pri enačbah.

### Zdaj ti

**1.** Dve celici D, brez vhoda: $`D_1 = Q_2`$, $`D_2 = \overline{Q_1}`$. Začni pri Q1Q2 = 00. Katera stanja sledijo?

**2.** En vhod x, dve celici T: $`T_1 = x\,Q_2`$, $`T_2 = x`$, izhod $`y = x\,Q_1Q_2`$. Moore ali Mealy? Kaj dela vezje?

**3.** Študent želi števec navzgor po modulu 4 s celicami T. V vezju je $`T_1 = \overline{Q_2}`$ in $`T_2 = 1`$. Kaj dela vezje namesto tega in kateri je najmanjši popravek?

<details>
<summary>Odgovori</summary>

**1.**

| Q1 | Q2 | D1 = Q2 | D2 = NOT Q1 | naslednje |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 01 |
| 0 | 1 | 1 | 1 | 11 |
| 1 | 1 | 1 | 0 | 10 |
| 1 | 0 | 0 | 0 | 00 |

Zaporedje je 00, 01, 11, 10, 00. Štiri stanja in vsakič se spremeni samo en bit, torej šteje v Grayevi kodi.

**2.** V enačbi za y je x, zato je to **Mealy**. Pri x = 0 sta oba T enaka 0 in stanje ostane. Pri x = 1:

| Q1 | Q2 | T1 | T2 | naslednje | y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 01 | 0 |
| 0 | 1 | 1 | 1 | 10 | 0 |
| 1 | 0 | 0 | 1 | 11 | 0 |
| 1 | 1 | 1 | 1 | 00 | 1 |

Šteje enice na vhodu x po modulu 4. Izhod je 1 pri vsaki četrti enici.

**3.**

| Q1 | Q2 | T1 | T2 | gre v | moralo bi iti v |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 11 | 01 |
| 0 | 1 | 0 | 1 | 00 | 10 |
| 1 | 0 | 1 | 1 | 01 | 11 |
| 1 | 1 | 0 | 1 | 10 | 00 |

Gre 0, 3, 2, 1, 0: šteje **navzdol**. Q2 je pravilen v vsaki vrstici, Q1 je napačen v vsaki vrstici. Pravilno je $`T_1 = Q_2`$: žico prestavi z izhoda $`\overline{Q_2}`$ na izhod $`Q_2`$.

</details>

### Se ti je zataknilo?

- **V isti vrstici uporabiš novi Q.** Oba flip-flopa se spremenita ob isti fronti. Vsi vhodi v vrstici uporabljajo stare vrednosti Q(n), tudi pri drugi celici.
- **Spregledaš krogec.** Če žico iz $`\overline{Q}`$ prebereš kot Q, pokvariš celo tabelo. Položi prst na žico in pojdi nazaj do njenega začetka.
- **Uporabiš napačno tabelo celice.** Pri analizi poznaš J in K ter iščeš naslednji Q. Pri sintezi poznaš oba Q in iščeš J in K. Tabela z X je za sintezo.
- **Rečeš Mealy, ker je naslednje stanje odvisno od x.** Naslednje stanje je odvisno od x pri obeh vrstah. Glej samo enačbo za y.

### Gotovo, ko

Vzameš poljubno vezje z dvema flip-flopoma in v 15 minutah zapišeš enačbe, tabelo z 8 vrsticami, diagram stanj, besedo Moore ali Mealy z razlogom in en stavek o tem, kaj vezje dela.

### Naprej

**Uči se (približno 30 min)**

| Naloga | Strani | Čas | Zakaj ravno ta |
|---|---|---|---|
| Zbirka **4.13** | p133-134 | 12 min | cela analiza narisanega vezja z D in JK, Moore |
| Zbirka **4.15** | p137-139 | 18 min | analiza iz enačb, celice T, Mealy, nato pretvorba v Moora z najmanj stanji |

**Test, brez zapiskov (približno 20 min)**

| Naloga | Strani | Čas | Na kaj pazi |
|---|---|---|---|
| Zbirka **4.16** | p139-141 | 20 min | priključek S tretje celice je na GND |

Risba za 4.16 je na dnu p139. Pokrij vse pod njo in ne obrni strani.

**Rezerva**

- Zbirka **4.14**, p134-137: vezje je podano s časovnim diagramom.
- Zbirka **D4.9**, p147-148: enako, z dvema izhodoma.
- Predavanje 7, p54-77: isti recept na primeru s predavanj, narisan počasi. Koraki so našteti na p77.
- AV7 p17-23: ena celica T z dvema vhodoma, na p20 pa piše, katera tabela je za kaj.

**Nato** piši **poskusni izpit 2** iz [načrta](PLAN.md#mock-exams), 75 minut, brez zapiskov. Potem preglej svoje napake: pri vsaki zapiši nalogo, prvi napačni korak in pravilo za naslednjič. Še enkrat preberi tabelo s postopki zgoraj in končaj do 17:00.
