## p1
Kombinacijska vezja
## p2
Kombinacijska vezja
Gradniki nizke, srednje in visoke stopnje integracije
•kombinacijsko vezje (angl. combinational logic circuit):
 vezje, katerega izhodi so Booleove funkcije Booleovih vhodnih
 spremenljivk
•kombinacijska vezja so zgrajena iz logičnih vrat (AND, OR,
 XOR, NAND, NOR, NXOR, ...), ki smo jih spoznali v prejšnjem
 poglavju
•integrirana vezja, ki vsebujejo do nekaj deset tranzistorjev,
 uvrščamo med gradnike nizke stopnje integracije (angl.
 Small Scale Integration (SSI) circuits)
## p3
Kombinacijska vezja
Gradniki nizke, srednje in visoke stopnje integracije
•v tem poglavju bomo spoznali tipične gradnike srednje stopnje
 integracije (angl. Medium Scale Integration (MSI)), ki
 vsebujejo do nekaj sto tranzistorjev:
 - kodirnike in dekodirnike,
 - multipleksorje in demultipleksorje,
 - primerjalnike, seštevalnike in množilnike,
 - aritmetično-logične enote (ALU)
•v naslednjem poglavju pa bomo govorili o tipičnih gradnikih visoke
 stopnje integracije (angl. Large Scale Integration (LSI)), ki
 vsebujejo do nekaj desettisoč tranzistorjev; danes so tipični
 predstavniki preprosta programirljiva vezja (PROM, EPROM,
 EEPROM, PAL, PLA, ...)
## p4
Kombinacijska vezja
Gradniki nizke, srednje in visoke stopnje integracije
• vezja SSI so bila vrhunec tehnologije od konca 1950-ih do sredine
 1960-ih, vezja MSI od konca 1960-ih do začetka 1970-ih, vezja LSI,
 med katerimi so bili že prvi mikroprocesorji in bralno-pisalni
 pomnilniki, pa od sredine do konca 1970-ih
• v 1980-ih so sledila vezja zelo visoke stopnje integracije (angl.
 Very Large Scale Integration (VLSI) z več kot stotisoč
 tranzistorji
• danes imajo nekatera vezja že več milijard tranzistorjev, okrajšave
 SSI, MSI, LSI oz. VLSI pa uporabljamo predvsem za opis skupine
 integriranih digitalnih vezij glede na njihovo funkcijo (SSI – logična
 vrata; MSI – kodirniki, dekodirniki, multipleksorji, demultipleksorji,
 preprosta aritmetična vezja, ...; LSI: (E(E))PROM, PLA, PAL, ...;
 VLSI: RAM, mikroprocesorji itd.)
## p5
Kombinacijska vezja
Vezja z več vhodi in izhodi
• logična vrata – kombinacijsko
 vezje z dvema ali več vhodi f f
 n
 in enim izhodom:
 dvovhodna vrata večvhodna vrata
• kodirniki in dekodirniki –
 tudi izhodov je več: 2n/n n/2n
 2n n n 2n
 kodirnik dekodirnik
• multipleksorji in
 demultipleksorji –
 M D
 2n 2n
 dve vrsti vhodov,
 podatkovni
 in izbirni (naslovni): n n
 multipleksor demultipleksor
## p6
Kombinacijska vezja
Kodirniki
• kodirnik (angl. encoder) na izhodih generira x0
 y1
 x1
 kodo (binarno, BCD, ...) naslova (številke) vhoda, 4/2
 x2
 y0
 na katerem je enica x3
 kodirnik 4/2
• najpreprostejši primer: binarni kodirnik 4/2
 to je nepopolna pravilnostna
 x0 x1 x2 x3 y1 y0
 tabela; vezje na njeni osnovi
 1 0 0 0 0 0
 bo delovalo pravilno le, če bo
 0 1 0 0 0 1
 enica vedno na natanko enem
 0 0 1 0 1 0 vhodu; v tem primeru velja
 x0 x1 x2 x3 y1 y0
 0
 0 0 0 1 1 1 y1=x2+x3 ; y0=x1+x3 1 0 0 0 0 0
 0
 1 1 0 0 0 1
• delovanje pri preostalih vhodnih kombinacijah
 0 0
 1 1 1 0 1 0
 običajno določimo tako, da vhodom pripišemo
 0 0 0
 prioriteto; tako dobimo kodirnik s prioriteto 1 1 1 1 1 1
 (angl. priority encoder)
 0 ali 1 (ni pomembno)
 najvišja prioriteta
## p7
Kombinacijska vezja
Kodirniki
x0 x1 x2 x3 y1 y0
0
1 0 0 0 0 0
 x0x1 x0x1
0
 x2x3 00 01 11 10 x2x3 00 01 11 10
1 1 0 0 0 1
0 0
1 1 1 0 1 0 00 00 1 1
0 0 0
1 1 1 1 1 1
 01 1 1 1 1 01 1 1 1 1
 11 1 1 1 1 11 1 1 1 1
 10 1 1 1 1 10
 y1(x0,x1,x2,x3)=x2+x3 y0(x0,x1,x2,x3)=x1x2+x3
## p8
Kombinacijska vezja
Kodirniki
y1(x0,x1,x2,x3)=x2+x3
y0(x0,x1,x2,x3)=x1x2+x3
 x0
 ≥1
 y1
 x0
 x1
 y1
 x1
 &
 4/2
 = x2
 y0
 x3
 ≥1
 kodirnik 4/2
 x2
 y0 s prioriteto
 1
 x3
## p9
Kombinacijska vezja
Kodirniki
Primera standardnih kodirnikov:
• binarni kodirnik 8/3 • BCD kodirnik 10/4
 (n = 3, izhod v binarni kodi) (n = 4, izhod v BCD kodi, zato
 le 10 namesto 16 vhodov)
 8/3
 10/4
 kodirnik 8/3
(simbolna shema)
 kodirnik 10/4
 (simbolna shema)
 binarni kodirnik 8/3
 SN74LS148NS
 (Texas Instruments) BCD kodirnik 10/4
 SN74LS147FK
 (Texas Instruments)
## p10
Kombinacijska vezja
Dekodirniki
• dekodirnik (angl. decoder) generira enico na y0
 x1
 y1
 tistem izhodu, katerega naslov (številka) ustreza 2/4
 y2
 x0
 vrednosti kode (binarne, BCD, ...) na vhodu y3
 dekodirnik 2/4
• najpreprostejši primer: binarni dekodirnik 2/4
 tokrat je pravilnostna tabela
 x1 x0 y0 y1 y2 y3
 popolna, določanje prioritete
 0 0 1 0 0 0
 zato ni potrebno, iz tabele
 0 1 0 1 0 0
 pa hitro razberemo:
 1 0 0 0 1 0
 y0= x1x0
 1 1 0 0 0 1
 y1= x1x0
 y2= x1x0
 y3= x1x0
## p11
Kombinacijska vezja
Dekodirniki
y0= x1x0
 &
y1= x1x0
 y0
y2= x1x0
y3= x1x0
 &
 y0
 y1 x1
 y1
 2/4
 = y2
 x0
 y3
 x1
 & dekodirnik 2/4
 1
 y2
 x0
 &
 1
 y3
## p12
negacija izhoda pove, da dekodirnik
 na aktivnem izhodu generira ničlo,
Kombinacijska vezja
 na neaktivnih pa enice
Dekodirniki
Primera standardnih dekodirnikov:
• dekodirnik 4/10 • dekodirnik 4/16
 (iz BCD kode) (iz binarne kode)
 4/10 4/16
dekodirnik 4/10 dekodirnik 4/16
(simbolna shema) (simbolna shema)
 BCD dekodirnik 4/10
 binarni dekodirnik 4/16
 74HC42
 DM74154N
 (Philips Semiconductors)
 (National Semiconductor)
## p13
Kombinacijska vezja
Pozitivna in negativna logika
• če v integriranem vezju logični enici ustreza višja, logični ničli pa
 nižja napetost (npr. 1 = +5V, 0 = 0V), pravimo, da gre za vezje
 s pozitivno logiko
• če v integriranem vezju logični enici ustreza nižja, logični ničli pa
 višja napetost (npr. 1 = 0V, 0 = +5V), pa gre za vezje z
 negativno logiko
• poglavitni vzrok za uporabo negativne logike je možnost gradnje
 vezja z manjšim številom vrat in/ali s hitrejšimi vrati
• prototipa kodirnika 4/2 in dekodirnika 2/4, ki smo ju obravnavali,
 smo zapisali v DNO in izvedli z vrati AND in OR; dejanske izvedbe
 pretežno uporabljajo vrata NAND in/ali NOR, ki tudi pogosto
 delujejo hitreje v negativni logiki kot v pozitivni
## p14
Kombinacijska vezja
Multipleksorji
• multipleksor (angl. multiplexer, MUX) ima 2n podatkovnih
 in n izbirnih vhodov ter en izhod
• na izhodu je vrednost tistega podatkovnega vhoda (Booleove
 spremenljivke), katerega naslov je zapisan na izbirnih vhodih
 d0 y
 s2 s1 s0 y = s2s1s0d0 + s2s1s0d1
 0 0 0 d0 + s2s1s0d2 + s2s1s0d3
 M M y
2n
 0 0 1 d1 + s2s1s0d4 + s2s1s0d5
 d7
 0 1 0 + s2s1s0d6 + s2s1s0d7
 d2
 n s2 s1s0
 0 1 1 = m0d0+m1d1+...+ m7d7
 d3
 2n-vhodni 8-vhodni
 1 0 0 d4
 multipleksor multipleksor vektor podat-
 y = m • d
 1 0 1 d5
 kovnih vhodov
 1 1 0 skalarni produkt
 d6
 (vsota produktov)
 1 1 1 d7
 izhod vektor mintermov
 (skalar) izbirnih vhodov
## p15
Kombinacijska vezja
Multipleksorji
• multipleksor (angl. multiplexer, MUX) ima 2n podatkovnih
 in n izbirnih vhodov ter en izhod
• na izhodu je vrednost tistega podatkovnega vhoda (Booleove
 spremenljivke), katerega naslov je zapisan na izbirnih vhodih
 d0 y
 s2 s1 s0 y = s2s1s0d0 + s2s1s0d1
 0 0 0 d0 + s2s1s0d2 + s2s1s0d3
 M M y
2n
 0 0 1 d1 + s2s1s0d4 + s2s1s0d5
 d7
 0 1 0 + s2s1s0d6 + s2s1s0d7
 d2
 n s2 s1s0
 0 1 1 = m0d0+m1d1+...+ m7d7
 d3
 2n-vhodni 8-vhodni
 1 0 0 d4
 multipleksor multipleksor
 y = m • d
 1 0 1 d5
 vektorska
 1 1 0 d6
 enačba
 1 1 1 d7
 multipleksorja
## p16
Kombinacijska vezja
Multipleksorji
 y
s1 s0 y = s1s0d0 + s1s0d1 + s1s0d2 + s1s0d3 (primerno za izvedbo AND-OR)
0 0 d0
 = s1s0d0 + s1s0d1 + s1s0d2 + s1s0d3
0 1 d1
 = s1s0d0 • s1s0d1 • s1s0d2 • s1s0d3
1 0 d2
 = ( (s1, s0, d0), (s1, s0, d1), (s1, s0, d2), (s1, s0, d3))
1 1 d3
 (primerno za izvedbo NAND-NAND)
• za vajo izrišite simbolne sheme 4-vhodnega multipleksorja:
 – v izvedbi z negatorji ter vrati AND in OR
 – v izvedbi z negatorji ter vrati NAND
## p17
Kombinacijska vezja
Uporaba multipleksorja za realizacijo preklopne funkcije
• z multipleksorjem lahko realiziramo poljubno preklopno funkcijo:
 – trivialna realizacija: za y=f(x1,x2,...,xn) uporabimo 2n-vhodni
 multipleksor; na izbirne vhode pripeljemo spremenljivke, na
 podatkovne pa konstante iz izhodnega stolpca pravilnostne tabele
 y
 x1 x2 x3
 0 0 0 1
 1
 0 0 1 0 0
 1
 0 1 0 1 0
 M y
 1
 0 1 1 0
 1
 0
 1 0 0 1
 1
 1 0 1 1
 x1x2x3
 1 1 0 0
 1 1 1 1
## p18
Kombinacijska vezja
Uporaba multipleksorja za realizacijo preklopne funkcije
• z multipleksorjem lahko realiziramo poljubno preklopno funkcijo:
 – netrivialna realizacija: uporabimo manjši multipleksor;
 na izbirne vhode pripeljemo nekaj spremenljivk, na podatkovne
 pa preostale spremenljivke, njihove funkcije in/ali konstante
 y
 x1 x2 x3 y = x1x2x3 + x1x2x3 + x1x2x3 + x1x2x3 + x1x2x3
 0 0 0 1
 = x1x2x3 + x1x2x3 + x1x2(x3+x3) + x1x2x3
 0 0 1 0 = x1x2(x3) + x1x2(x3) + x1x2(1) + x1x2(x3)
 0 1 0 1
 x3
 0 1 1 0
 x3
 1 0 0 1
 M y
 1
 1 0 1 1
 x3
 1 1 0 0
 x1 x2
 1 1 1 1
## p19
Kombinacijska vezja
Multipleksorji
Primera standardnih multipleksorjev:
• 16-vhodni multipleksor • dvojni 8-vhodni multipleksor
 (dva 8-vhodna, skupni izbirni vh.)
 M
 M
 16-vhodni
 multipleksor
 (simbolna
 shema) M
 dvojni 8-vhodni MUX
 16-vhodni MUX
 100363-CPK
 DM74150N dvojni 8-vhodni
 (National
 (National multipleksor
 Semiconductor)
 Semiconductor) (simbolna shema)
## p20
Kombinacijska vezja
Multipleksorji
• dvojni multipleksor je najpreprostejši primer splošnejšega
 vektorskega multipleksorja; navadnemu multipleksorju v
 takšni terminologiji pravimo skalarni multipleksor
d0 d0,0 d1,0 dk-1,0
d1 d0,1 d1,1 dk-1,1
 M y M y0 M y1 M yk-1
d2n-1 d0,2n-1 d1,2n-1 dk-1,2n-1
 sn-1 s0 sn-1 s0 sn-1 s0 sn-1 s0
 2n-vhodni
 skalarni k 2n-vhodnih skalarnih multipleksorjev
 multipleksor s skupnimi izbirnimi vhodi
## p21
Kombinacijska vezja
Multipleksorji
• dvojni multipleksor je najpreprostejši primer splošnejšega
 vektorskega multipleksorja; navadnemu multipleksorju v
 takšni terminologiji pravimo skalarni multipleksor
 k-bitni
 dk-1,0
 d0 sn sn-1 ... s0 y0 y1 ... yk-1
 vhodi
 dk-1,1
 d1
 0 0
 ... 0 d0,0 d1,0 ... dk-1,0
 M yk-1
 M y
 0 0
 d1,0 ... 1 d0,1 d1,1 ... dk-1,1
 dk-1,2n-1
 d2n-1 d1,1
 d0,0 0 0
 ... 0 d0,2 d1,2 ... dk-1,2
 M y1
 d0,1
 . . ... . . . ... .
 sn-1 s0 M
 y0 k-bitni
 d1,2n-1
 izhod d1, ... dk-1,
 1 1 ... 1 d0,
 2n-vhodni 2n-1 2n-1 2n-1
 d0,2n-1
 skalarni
 multipleksor
 sn-1 s0
 k×2n-vhodni
 vektorski multipleksor
## p22
Kombinacijska vezja
Multipleksorji
• dvojni multipleksor je najpreprostejši primer splošnejšega
 vektorskega multipleksorja; navadnemu multipleksorju v
 takšni terminologiji pravimo skalarni multipleksor
 sn sn-1 ... s0 y0 y1 ... yk-1 y0 = m0d0,0+m1d0,1+...+m2n-1d0,2n-1
 0 0 y1 = m0d1,0+m1d1,1+...+m2n-1d1,2n-1
 ... 0 d0,0 d1,0 ... dk-1,0
 0 0 y2 = m0d2,0+m1d2,1+...+m2n-1d2,2n-1
 ... 1 d0,1 d1,1 ... dk-1,1
 0 0
 ... 0 d0,2 d1,2 ... dk-1,2
 yk-1= m0dk-1,0+m1dk-1,1+...+m2n-1dk-1,2n-1
 . . ... . . . ... .
 d1, ... dk-1,
 1 1 ... 1 d0,
 2n-1 2n-1 2n-1
 y = m • D matrika podatkovnih vhodov
 skalarni produkt
 vektor vektor mintermov
 izhodov izbirnih vhodov
## p23
Kombinacijska vezja
Multipleksorji
• dvojni multipleksor je najpreprostejši primer splošnejšega
 vektorskega multipleksorja; navadnemu multipleksorju v
 takšni terminologiji pravimo skalarni multipleksor
 sn sn-1 ... s0 y0 y1 ... yk-1 y0 = m0d0,0+m1d0,1+...+m2n-1d0,2n-1
 0 0 y1 = m0d1,0+m1d1,1+...+m2n-1d1,2n-1
 ... 0 d0,0 d1,0 ... dk-1,0
 0 0 y2 = m0d2,0+m1d2,1+...+m2n-1d2,2n-1
 ... 1 d0,1 d1,1 ... dk-1,1
 0 0
 ... 0 d0,2 d1,2 ... dk-1,2
 yk-1= m0dk-1,0+m1dk-1,1+...+m2n-1dk-1,2n-1
 . . ... . . . ... .
 d1, ... dk-1,
 1 1 ... 1 d0,
 2n-1 2n-1 2n-1
 y = m • D
 matrična
 enačba
 vektorskega
 multipleksorja
## p24
Kombinacijska vezja
Demultipleksorji
• demultipleksor (angl. demultiplexer) ima en podatkovni in
 n izbirnih vhodov ter 2n izhodov
• vrednost podatkovnega vhoda se prenese na tisti izhod, katerega
 naslov je zapisan na izbirnih vhodih
 y0 s2 s1 s0 y0 y1 ... y7 y0 = s2s1s0d = m0d
 0 0 0 d 0 ... 0 y1 = s2s1s0d = m1d
 D d D
 2n
 0 0 1 0 d ... 0
 y7 y7 = s2s1s0d = m7d
 0 1 0 0 0 ... 0
 vektor podatkovni
 n s2 s1s0
 0 1 1 0 0 ... 0
 izhodov vhod (skalar)
 2n-izhodni 8-izhodni
 1 0 0 0 0 ... 0
demultipleksor demultipleksor
 y = mT • d
 1 0 1 0 0 ... 0
 1 1 0 0 0 ... 0 vsota produktov
 (skalarni produkt)
 1 1 1 0 0 ... d
 transponirani vektor min-
 termov izbirnih vhodov
## p25
Kombinacijska vezja
Demultipleksorji
• demultipleksor (angl. demultiplexer) ima en podatkovni in
 n izbirnih vhodov ter 2n izhodov
• vrednost podatkovnega vhoda se prenese na tisti izhod, katerega
 naslov je zapisan na izbirnih vhodih
 y0 s2 s1 s0 y0 y1 ... y7 y0 = s2s1s0d = m0d
 0 0 0 d 0 ... 0 y1 = s2s1s0d = m1d
 D d D
 2n
 0 0 1 0 d ... 0
 y7 y7 = s2s1s0d = m7d
 0 1 0 0 0 ... 0
 n s2 s1s0
 0 1 1 0 0 ... 0
 2n-izhodni 8-izhodni
 1 0 0 0 0 ... 0
demultipleksor demultipleksor
 y = mT • d
 1 0 1 0 0 ... 0
 vektorska enačba
 1 1 0 0 0 ... 0
 (skalarnega)
 1 1 1 0 0 ... d
 demultipleksorja
## p26
Kombinacijska vezja
Demultipleksorji
• če 2n-izhodnemu demultipleksorju na podatkovni vhod vežemo
 enico, dobimo dekodirnik n/2n
 y0
 y0
 y1
 x1 y1 d D
 y2 n/2n
 n 2n
 2/4
 y2
 x0 y3
 y3
 x1x0
 =
 x1 x0 y0 y1 y2 y3 x1 x0 y0 y1 y2 y3
 0 0 1 0 0 0 0 0 d 0 0 0
 0 1 0 1 0 0 0 1 0 d 0 0
 1 D
 2n
 1 0 0 0 1 0 1 0 0 0 d 0
 1 1 0 0 0 1 1 1 0 0 0 d
 n
 dekodirnik 2/4 s 4-izh. demultipleksor s
 pravilnostno tabelo pravilnostno tabelo
## p27
Kombinacijska vezja
Demultipleksorji
• več enakih demultipleksorjev s skupnimi izbirnimi vhodi lahko
 obravnavamo kot vektorski demultipleksor; navadni demulti-
 pleksor je v takšni terminologiji skalarni demultipleksor
 yk-1,0
 y0
 yk-1,1
 y1 k-bitni
 vhod dk-1 D
d D
 y1,0
 yk-1,2n-1
 y2n-1 y1,1
 y0,0
 d1 D
 y0,1 k-bitni
 Y = mT • d
 sn-1 s0 izhodi
 d0 D y1,2n-1
 matrična enačba
 2n-izhodni
 y0,2n-1
 vektorskega
 skalarni
 demultipleksorja
demultipleksor
 sn-1 s0
 k×2n-izhodni
 vektorski demultipleksor
## p28
Kombinacijska vezja
Primerjalniki (komparatorji)
 a0 =1
• n-bitni primerjalnik enakosti (angl.
 b0
 identitity comparator) ima dva n-bitna
 (= vektorska) vhoda in en izhod, ki pove,
 a1 =1
 ali sta števili na obeh vhodih enaki (t.j. ali
 &
 b1
 so vsi istoležni biti obeh vhodov enaki):
 a2 =1
 A
 b2
 A=B
 B
 a3 =1
 4-bitni b3
 primerjalnik
 enakosti 8-bitni primerjalnik izvedba 4-bitnega
 (simbolna enakosti MC74AC521 primerjalnika enakosti
 shema) (Motorola) z vrati NXOR in AND
## p29
Kombinacijska vezja
Primerjalniki (komparatorji)
• n-bitni primerjalnik velikosti (angl.
 magnitude comparator) ima dva n-bitna
 vhoda in tri izhode, ki odražajo razmerje
 velikosti števil na vhodih:
 [A<B] = a3b3
 A<B + (a3⊕b3)a2b2
 A
 A=B + (a3⊕b3)(a2⊕b2)a1b1
 B A>B
 + (a3⊕b3)(a2⊕b2)(a1⊕b1)a0b0
 4-bitni [A=B] =
 primerjalnik
 (a3⊕b3)(a2⊕b2)(a1⊕b1)(a0⊕b0)
 velikosti 4-bitni primerjalnik
 (simbolna velikosti DP74LS85
 shema) [A>B] = [A<B][A=B] (Natl. Semiconductor)
## p30
Kombinacijska vezja
Seštevalniki
• n-bitni seštevalnik (angl. adder) ima dva n-bitna vhoda, na katera
 privedemo binarna zapisa dveh n-bitnih števil, na izhodu pa dobimo
 binarni zapis njune vsote in podatek, ali je pri seštetju prišlo do
 prenosa z najvišjega bita
• z 1-bitnim polovičnim seštevalnikom (angl. half adder, HA)
 dobimo 1-bitno vsoto (s) in podatek o prenosu na višji bit (c)
 a a b c s c = ab
 s
 HA s = a⊕b
 0 0 0 0
 b
 0 1 0 1
 c 1 0 0 1
 polovični 1 1 1 0
 1-bitni
 seštevalnik
## p31
vhod za prenos pri prvem FA v kaskadi in
Kombinacijska vezja
 izhod za prenos pri zadnjem omogočata
 združevanje takšnih seštevalnikov v večje
Seštevalniki
• 1-bitni polni seštevalnik (angl. full adder, FA)
 upošteva še morebitni prenos z nižjega bita (cvh)
 cvh
• s kaskadno vezavo FA dobimo n-bitni serijski
 a0
 (zaporedni) seštevalnik (angl. ripple adder)
 FA s0
 b0
 c0
 cvh a b cvh cizh s cizh= ab + (a⊕b)cvh
 a1
 0 0 0 0 0 s = a⊕ b⊕ cvh
 FA s1
a
 0 0 1 0 1 b1
 FA s
 c1
 0 1 0 0 1
b
 0 1 1 1 0
 ci = aibi + (ai⊕ bi)ci-1 cn-2
 1 0 0 0 1
 cizh
 si = ai⊕bi ⊕ ci-1
 an-1
 1 0 1 1 0
 polni 1-bitni FA sn-1
 enačbe in zgradba
 seštevalnik 1 1 0 1 0 bn-1
 n-bitnega serijskega
 1 1 1 1 1 seštevalnika cizh
## p32
Kombinacijska vezja
Seštevalniki
•
 v serijskem seštevalniku za izračun s1 in c1
 potrebujemo c0, za izračun s2 in c2
 cvh
 potrebujemo c1, ...,
 a0
• ker ima odziv vsakega FA zakasnitev, se
 FA s0
 b0
 pravilne vrednosti s0, s1, ..., sn-1 ne pojavijo
 c0
 naenkrat, temveč druga za drugo
 a1
• celotni zakasnilni čas serijskega seštevalnika je
 FA s1
 b1
 tako odvisen od njegove velikosti (t.j. od n)
 c1
 ci = aibi + (ai⊕ bi)ci-1 cn-2
 si = ai⊕bi ⊕ ci-1
 an-1
 FA sn-1
 enačbe in zgradba
 bn-1
 n-bitnega serijskega
 seštevalnika cizh
## p33
Kombinacijska vezja
Seštevalniki
• paralelni (vzporedni) seštevalnik (angl. carry look-ahead
 adder) vse prenose izračuna samo iz vhodnih podatkov:
 označimo cvh = c-1, Gi = aibi in Pi = ai⊕ bi; tedaj je
 c0 = G0+ c-1P0 s0 = P0⊕ c-1
 c1 = G1+ c0P1 = G1+G0P1+ c-1P0P1 s1 = P1⊕ c0
 c2 = G2+ c1P2 = G2+G1P2+G0P1P2+ c-1P0P1P2 s2 = P2⊕ c1
 k−1 k k
  
 c =G + G P +c P
 k k  j i -1 i
 ∑ ∏ ∏ sk = Pk⊕ ck–1
 j=0 i= j+1 i=0
  
## p34
Kombinacijska vezja
Seštevalniki
 k−1 k k
• paralelni seštevalnik tako ⎛ ⎞
 c =G + P +c P
 k k ⎜ j i⎟ -1 i
 zgradimo iz treh delov: ∑ G ∏ ∏
 j=0 i=j+1 i=0
 ⎝ ⎠
 – modul PG določi vse Pi in Gi
 sk = Pk⊕ck–1
 – modul prenosov določi vse ci
 – modul vsote določi vse si
 c-1=cvh
 P0
 a0
 P1
 a1
 Pn-1 s0
 an-1 modul modul modul
 s1
 G0 c0
 PG pren. vsote
 b0
 G1 c1
 sn-1
 b1
 Gn-1 cn-2
 bn-1
 cn-1=cizh
 zgradba n-bitnega 4-bitni paralelni seštevalnik
 paralelnega seštevalnika DM74LS283 (Fairchild)
## p35
Kombinacijska vezja
Seštevalniki
• za odštevanje uporabimo binarni zapis števil s predznakom:
 najpomembnejši bit predstavlja predznak (1-negativno,
 0-pozitivno), število –a pa je dvojiški komplement števila a,
 ki ga dobimo tako, da v binarnem zapisu števila a zamenjamo
 vse enice z ničlami in obratno, nato pa rezultatu prištejemo 1
• na ta način z n biti lahko zapišemo števila od –2n-1+1 do 2n-1–1
 -3 -2 -1 0 1 2 3
 101 110 111 000 001 010 011
 3-bitni zapis števil s predznakom
 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7
 1001 1010 1011 1100 1101 1110 1111 0000 0001 0010 0011 0100 0101 0110 0111
 4-bitni zapis števil s predznakom
## p36
Kombinacijska vezja
Seštevalniki
•razliko (b–a) izračunamo tako, da številu b prištejemo dvojiški
 komplement a, morebitni prenos z najvišjega bita pa zanemarimo
•izračun razlik (7–3) ter (2–3) v 4-bitnem zapisu:
 0111 (= +7) 0010 (= +2)
 +1101 (= -3) +1101 (= -3)
 10100 01111
 ⇓ ⇓
 0100 (= +4) 1111 (= -1)
•če imata a in b enaka predznaka in sta znotraj območja izbranega
 n-bitnega zapisa, je opisani izračun razlike vselej pravilen
•v bolj splošnem primeru, ko imata a in b različna predznaka, pa
 lahko pride do preliva, t.j. dejanska vrednost (b–a) preseže
 območje n-bitnega zapisa, dobljeni rezultat pa je zato napačen
## p37
Kombinacijska vezja
Množilniki
• m×n-bitni množilnik (angl. multiplier) ima en m-bitni in en n-bitni
 vhod (najpogosteje je m=n), na katera privedemo binarna zapisa
 dveh števil, na izhodu pa dobimo binarni zapis njunega produkta
• 1×1-bitni množilnik so vrata AND, saj je poštevanka za 1-mestna
 binarna števila kar enaka pravilnostni tabeli za logično množenje;
 z vrati AND izvajamo množenje bitov tudi v večbitnih množilnikih
• za 2×2-bitni množilnik potrebujemo
 b0 a0
 a1
 štiri vrata AND in dva 1-bitna HA
 & &
 b1
 a1 a0
 a b a×b a·b a1a0×b1b0 = p3p2p1p0
 & &
 0 0 0 0
 a1·b0 a0·b0
 0 1 0 0
 +
 a1·b1 a0·b1
 1 0 0 0 HA HA
 p3 p2 p1 p0
 1 1 1 1
 p3 p2 p1 p0
## p38
Kombinacijska vezja
Množilniki
 a2 b0 a1 b0 a0 b0
• pri množenju 3- in večbitnih števil
 se prenosi že širijo skozi kaskado & & &
 množenj in seštevanj, zato v takih
 a2 b1 a1 b1 a0 b1
 množilnikih nastopajo tudi FA
 & & &
 a2a1a0×b2b1b0 = p5p4p3p2p1p0
 HA FA HA
 a2·b0 a1·b0 a0·b0
 + a2 b2 a1 b2 a0 b2
 a2·b1 a1·b1 a0·b1
 +
 a2·b2 a1·b2 a0·b2
 & & &
 p5 p4 p3 p2 p1 p0
 FA FA HA
 p5 p4 p3 p2 p1 p0
## p39
Kombinacijska vezja
Aritmetično-logična enota (ALU)
• aritmetično-logična enota (angl. arithmetic logic unit, ALU) je
 večnamensko vezje, ki izvaja logične in aritmetične operacije
• na podatkovne vhode dovedemo Booleove spremenljivke ali binarni
 zapis števil, z izbirnimi vhodi pa določimo operacijo, ki bo izvedena
 S2 S1 S0 izhod
 0 0 0 0
 0 0 1 B minus A
 0 1 0 A minus B
 0 1 1 A plus B
 1 0 0 A⊕B
 1 0 1 A + B
 1 1 0 A · B
 1 1 1 1
 4-bitna 8-operacijska
 ALU SN74LS382N seznam operacij 4-bitna 32-operacijska ALU
 (Texas Instruments) SN74LS382N SA74LS181 (Signetics)
