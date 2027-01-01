## p1
Preklopne funkcije in logična vrata
## p2
Preklopne funkcije in logična vrata
Načini zapisa Booleove (preklopne) funkcije
• zapis v eksplicitni (analitični) obliki:
 - za preproste funkcije (ena, dve, tri spremenljivke): f(A,B), f(x,y,z)
 - za funkcije n spremenljivk: f(x1,x2,x3,...,xn)
• zapis s pravilnostno tabelo
• zapis z Vennovim diagramom
• zapis s Karnaughovim diagramom (K-diagramom)
 f(x,y)= xy x y f(x,y)
 0 0 0
 x y
 0 1 0
 1 0 1
 1 1 0
## p3
Preklopne funkcije in logična vrata
K-diagram za funkcije dveh in treh spremenljivk
• kroge Vennovega diagrama spremenimo v pravokotnike
 in jih sistematično razporedimo x1
 x2 0 1
 x1
 0 x1x2 x1x2
 x1 x2
 x2 1
 x1x2 x1x2
 x1x2
 x3 00 01 11 10
 x2 x1
 0
 x1x2x3 x1x2x3 x1x2x3 x1x2x3
 x1 x2
 x3
 1
 x3 x1x2x3 x1x2x3 x1x2x3 x1x2x3
## p4
Preklopne funkcije in logična vrata
K-diagram za funkcije štirih spremenljivk
 x1x2
 x3x4 00 01 11 10
 x2 x1
 00
 x4 01
 x3 11
 10
## p5
Preklopne funkcije in logična vrata
K-diagram za funkcije petih spremenljivk
 x1 = 0 x1 = 1
 x2x3 x2x3
x4x5 00 01 11 10 x4x5 00 01 11 10
 00 00
 01 01
 11 11
 10 10
## p6
Preklopne funkcije in logična vrata
K-diagram za funkcije petih spremenljivk
## p7
Preklopne funkcije in logična vrata
K-diagram za funkcije šestih spremenljivk
## p8
Preklopne funkcije in logična vrata
Minterm in maksterm
minterm funkcije f(x1,x2,x3,...,xn): konjunkcija (Booleov produkt)
 vseh spremenljivk funkcije, v kateri vsaka spremenljivka nastopa
 enkrat, bodisi v osnovni (nenegirani) ali v negirani obliki
mintermi f(x1,x2): m0=x1x2 , m1=x1x2 , m2=x1x2 in m3=x1x2
maksterm funkcije f(x1,x2,x3,...,xn): disjunkcija (Booleova vsota)
 vseh spremenljivk funkcije, v kateri vsaka spremenljivka nastopa
 enkrat, bodisi v osnovni (nenegirani) ali v negirani obliki
makstermi f(x1,x2): M0=x1+x2 , M1=x1+x2 , M2=x1+x2 in M3=x1+x2
## p9
Preklopne funkcije in logična vrata
Minterm in maksterm v K-diagramu
 x1x2
x3 00 01 11 10
 • vsak minterm predstavlja eno
 0 polje K-diagrama (odtod tudi
 x1x2x3 x1x2x3 x1x2x3 x1x2x3
 ime – člen, ki ustreza minimalni
 površini)
 1
 x1x2x3 x1x2x3 x1x2x3 x1x2x3
 x1x2
x3 00 01 11 10
 0 m0 m2 m6 m4
 1
 m1 m3 m7 m5
## p10
Preklopne funkcije in logična vrata
Minterm in maksterm v K-diagramu
 x1x2
x3 00 01 11 10
 • vsak minterm predstavlja eno
 0 polje K-diagrama (odtod tudi
 x1x2x3 x1x2x3 x1x2x3 x1x2x3
 ime – člen, ki ustreza minimalni
 površini)
 1
 x1x2x3 x1x2x3 x1x2x3 x1x2x3
 • vsak maksterm predstavlja vsa
 polja K-diagrama razen enega
 x1x2 (člen, ki ustreza maksimalni
x3 00 01 11 10
 površini)
 • negacija vsakega minterma je
 0 m0 m2 m6 m4
 eden od makstermov, negacija
 M2=x1+x2+x3
 vsakega maksterma pa eden od
 1 mintermov:
 m1 m3 m7 m5
 mi = M2n-1-i , Mi = m2n-1-i
## p11
Preklopne funkcije in logična vrata
Popolni normalni (kanonični) obliki zapisa preklopne funkcije
popolna disjunktivna normalna oblika (PDNO): vsota mintermov
popolna konjunktivna norm. oblika (PKNO): produkt makstermov
## p12
Preklopne funkcije in logična vrata
Pretvorba iz PDNO v PKNO in obratno
 m 0 1 2 3 4 5 6 7
f(x1,x2,x3) = m1 + m4 + m7 = M7M5M4M2M1
 M 7 6 5 4 3 2 1 0
f(x1,x2,x3,x4) = M1M4M7M11M12M14M15
 = m15 + m13 + m12 + m10 + m9 + m7 + m6 + m5 + m2
 M 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
 m 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 0
## p13
Preklopne funkcije in logična vrata
Zapis PDNO in PKNO iz pravilnostne tabele
 • PDNO: poiščemo vse vrstice, v katerih
x y z f(x,y,z)
 funkcija zavzame vrednost 1; zapišemo
0 0 0 0
 vsoto njim ustreznih mintermov
0 0 1 1
 (0 - sprem. negiramo, 1 - ne negiramo)
0 1 0 1
 f(x,y,z) = xyz + xyz + xyz + xyz + xyz
0 1 1 1
 = m1 + m2 + m3 + m6 + m7
1 0 0 0
1 0 1 0
1 1 0 1
1 1 1 1
## p14
Preklopne funkcije in logična vrata
Zapis PDNO in PKNO iz pravilnostne tabele
 • PDNO: poiščemo vse vrstice, v katerih
x y z f(x,y,z)
 funkcija zavzame vrednost 1; zapišemo
0 0 0 0
 vsoto njim ustreznih mintermov
0 0 1 1
 (0 - sprem. negiramo, 1 - ne negiramo)
0 1 0 1
 f(x,y,z) = xyz + xyz + xyz + xyz + xyz
0 1 1 1
 = m1 + m2 + m3 + m6 + m7
1 0 0 0
1 0 1 0 • PKNO: poiščemo vse vrstice, v katerih
1 1 0 1 funkcija zavzame vrednost 0; zapišemo
 produkt njim ustreznih makstermov
1 1 1 1
 (1 - sprem. negiramo, 0 - ne negiramo)
 f(x,y,z) = (x+y+z)(x+y+z)(x+y+z)
 = M7M3M2
## p15
Preklopne funkcije in logična vrata
 Zapis PDNO in PKNO iz K-diagrama
 x1x2
 • PDNO: poiščemo vsa polja, v katerih je
x3 00 01 11 10
 zapisana vrednost 1; zapišemo vsoto
 mintermov, ki jih predstavljajo ta polja
 0 0 1 1 0
 f(x1,x2,x3) = x1x2x3+x1x2x3+x1x2x3+x1x2x3
 = m2 + m6 + m3 + m5
 1 0 1 0 1
 • PKNO: poiščemo vsa polja, v katerih je
 zapisana vrednost 0; zapišemo produkt
 makstermov, ki jih predstavljajo
 komplementi teh polj
 f(x1,x2,x3) =
 =(x1+x2+x3)(x1+x2+x3)(x1+x2+x3)(x1+x2+x3)
 = M7M3M6M0
## p16
Preklopne funkcije in logična vrata
Veitchev diagram
 x1
 x1 x1
 x2 0 1
x2 m3 m1 0 m0 m2 m0 m2
 =
 m2 m0 1 m1 m3 x2 m1 m3
 Veitchev diagram K-diagram ekvivalentni
 za f(x1,x2) za f(x1,x2) Veitchev diagram
## p17
Preklopne funkcije in logična vrata
Veitchev diagram
 x1
 x1
 x2
x2 m6 m7 m3 m2
 x4
 m4 m5 m1 m0
 x3
 Veitchev diagram
 za f(x1,x2,x3)
 x3
 Veitchev diagram
 za f(x1,x2,x3,x4)
## p18
Preklopne funkcije in logična vrata
Zapis preklopnih funkcij z logičnimi vrati
 disjunkcija konjunkcija negacija
 (ALI, OR) (IN, AND) (NE, NOT)
 mednarodni
 ≥1 &
 standard 1
 IEC
 60617-12
 ameriški
 standard
 ANSI/IEEE
 91,91a
## p19
Preklopne funkcije in logična vrata
Zapis preklopnih funkcij z logičnimi vrati (simbolna shema)
 f(x,y,z) = xz + xyz
 pravimo, da smo funkcijo
 realizirali v dveh nivojih
 ("dvonivojska logika")
 1
 &
 x
 y
 ≥1
 f(x,y,z)
 z
 &
 1
 2. nivo
 1. nivo
 0. nivo
## p20
Preklopne funkcije in logična vrata
Zapis preklopnih funkcij z logičnimi vrati (simbolna shema)
 f(x,y,z) = xz + xyz pri risanju simbolne sheme
 negatorje pogosto izpustimo,
 tako spremenljivke kot njihove
 negirane vrednosti pa
 x & prikažemo kot vhodne signale
 y
 z
 ≥1
 f(x,y,z)
 x &
 z
 2. nivo
 1. nivo
## p21
Preklopne funkcije in logična vrata
Preklopne funkcije dveh spremenljivk (operatorji)
x1 x2 f0 f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 f13 f14 f15
 0 ← → → ← + 1
 x1 x2 • x2 x1
0 0 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1
0 1 0 0 1 1 0 0 1 1 0 0 1 1 0 0 1 1
1 0 0 0 0 0 1 1 1 1 0 0 0 0 1 1 1 1
1 1 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1
 trivialne funkcije: dejansko konstante ali funkcije ene spremenljivke
 osnovne funkcije: + (OR), • (AND), (NOR), (NAND)
 izpeljane funkcije: (XOR), (NXOR), dve implikaciji in dve
 negirani implikaciji
## p22
Preklopne funkcije in logična vrata
Funkcijsko polni sistemi
• funkcijsko poln sistem: nabor preklopnih funkcij dveh
 spremenljivk, ki omogoča zapis poljubne preklopne funkcije
• ker ima vsaka preklopna funkcija svojo pravilnostno tabelo, iz
 vsake pravilnostne tabele pa lahko zapišemo funkcijo v PDNO, je
 sistem {+, • , ¯ } funkcijsko poln – to je elementarni FPS
• tudi sistem {+, ¯ } je funkcijsko poln, saj lahko vsako
 konjunkcijo nadomestimo s kombinacijo disjunkcije in negacije:
 xy = x + y in odtod xy = x + y
• prav tako je {• , ¯ } funkcijsko poln sistem, saj lahko disjunkcijo
 nadomestimo s kombinacijo konjunkcije in negacije:
 x + y = x y in odtod x + y = x y
## p23
Preklopne funkcije in logična vrata
Funkcijsko polni sistemi
• Ali obstajajo funkcijsko polni sistemi z eno samo funkcijo?
• sistem { } je funkcijsko poln:
 – negacija: x x = x x = x + x = x
 – disjunkcija: (x x) (y y) = x y = x y = x + y = x + y
 – konjunkcija: (x y) (x y) = (x y) = x y = x y
• tudi sistem { } je funkcijsko poln:
 – negacija: x x = x + x = x x = x
 – konjunkcija: (x x) (y y) = x y = x + y = x y
 – disjunkcija: (x y) (x y) = (x y) = x + y
## p24
Preklopne funkcije in logična vrata
Funkcijsko polni sistemi
• poljubno preklopno funkcijo je torej mogoče realizirati izključno
 z vrati NAND, pa tudi izključno z vrati NOR
• poleg sistemov { }, { }, {• , ¯ } in {+, ¯ }, za katere smo že
 pokazali, da so FPS, sta takšna tudi sistema { ,+,0} in { , • ,1}
• podobne dualne povezave, kot sta de Morganova teorema
 pri paru (•,+), imamo tudi pri paru ( , ) in pri paru ( , ), pri
 slednjem paru pa sta funkciji hkrati še negaciji druga druge:
 (•,+) ( , ) ( , )
 x + y = x•y x y = x y x y = x y = x y
 x•y = x + y x y = x y x y = x y = x y
## p25
Preklopne funkcije in logična vrata
Zapis preklopnih funkcij z logičnimi vrati (nadaljevanje)
 XOR NXOR
 NOR NAND
 (EXOR) (XNOR, EQU)
 ≥1 & =1 =1
 IEC
60617-12
ANSI/IEEE
91,91a
## p26
Preklopne funkcije in logična vrata
Dvovhodna logična vrata
 ≥1 ≥1
x x
 +(x,y) = x+y (x,y) = x+y = x y
y y
 & &
x x
 •(x,y) = x•y (x,y) = x•y = x y
y y
 =1 =1
x x
 (x,y) = x y (x,y) = x y = x y
y y
 =
 x
 enakovredna zapisa za
 y
 dvovhodni NXOR (EQU)
## p27
Preklopne funkcije in logična vrata
Tri- in večvhodna logična vrata
 ≥1 ≥1
x x
y +(x,y,z) = x+y+z y (x,y,z) = x+y+z
 ≠(x y) z
z z
 = x+y z
 = x+y+z
 & &
x x
y y
 •(x,y,z) = x•y•z (x,y,z) = x•y•z
 ≠ (x y) z
z z
 =1 =1
x x
y (x,y,z) = x y z y (x,y,z)= x y z
 ≠(x y) z
z z
## p28
Preklopne funkcije in logična vrata
Pretvorba binarnega zapisa števila v Grayevo kodo
 gi = bi bi+1
 b2 b1 b0 gn gn-1 ... g2 g1 g0
 bn bn-1 ...
 binarna Grayeva b3 g3=b3 b4=b3 0=b3
 0 0 0 0 0 0 0 0
 =1
 0 0 0 1 0 0 0 1
 g2
 b2
 0 0 1 0 0 0 1 1
 0 0 1 1 0 0 1 0
 =1
 0 1 0 0 0 1 1 0 g1
 b1
 ... ...
 1 1 1 0 1 0 0 1 =1
 g0
 1 1 1 1 1 0 0 0
 b0
## p29
Preklopne funkcije in logična vrata
Poenostavljanje preklopnih funkcij
• PDNO in PKNO je preprosto zapisati in pretvarjati iz druge v drugo,
 a za realizacijo z logičnimi vrati potrebujemo veliko število le-teh,
 in to kar treh različnih vrst (AND, OR, NOT)
• v praksi želimo preklopno funkcijo realizirati čim bolj preprosto:
 (i) s čim manjšim skupnim številom vrat in/ali
 (ii) s čim manj različnimi vrstami vrat
• za (i) minimiziramo funkcijo; pri PDNO uporabimo teorem
 xy + xy = x(y + y ) = x
 v pomoč pa nam je tudi K-diagram
• za (ii) prevedemo operatorje; FPS {+, • , ¯ } nadomestimo z bolj
 primernim za realizacijo obravnavane funkcije: { • , ¯ }, {+, ¯ }, { }
 ali { }, včasih tudi { , • ,1} (npr. pretvorba binarno-Gray) ali { ,+,0}
## p30
Preklopne funkcije in logična vrata
Minimizacija
• sosednja minterma: minterma (konjunktivna izraza), ki se
 razlikujeta po negaciji natanko ene spremenljivke
• sosednja minterma lahko skrajšamo v konjunktivni izraz, ki
 vsebuje eno spremenljivko manj:
 x1x2x3 + x1x2x3 = x1x3(x2 + x2) = x1x3
 x1x2x3x4 + x1x2x3x4 = x1x2x4(x3 + x3) = x1x2x4
• če krajši izraz še vedno vsebuje člena, ki se razlikujeta po eni
 sami negaciji, lahko postopek ponovimo:
 x1x2x3 + x1x2x3 + x1x2x3 + x1x2x3
 = x1x3(x2 + x2) + x1x3(x2 + x2) = x1x3 + x1x3
 = x1(x3 + x3) = x1
## p31
Preklopne funkcije in logična vrata
 x1x2
 Sosednost v K-diagramu
 x3x4 00 01 11 10
 • sosednost preko
 • sosednji polji, ki obe 00
 1 1 1 1
 robov je jasno
 vsebujeta enici, sta
 razvidna, če dia-
 sosednja minterma:
 01
 1 1
 gramu dodamo
 • tudi preko robov:
 še dve njegovi
 11
 kopiji:
 x1x2
x3x4 00 01 11 10
 x1x2
 10
 1 1
 x3x4 00 01 11 10
 00 1 1 1 1
 00 1 1 1 1 1 1 1 1
 01 1 1
 01 1 1 1 1
 11
 11
 10 1 1
 10 1 1 1 1
## p32
Preklopne funkcije in logična vrata
Minimizacija s K-diagramom
• glavni vsebovalnik (GV): 2k sosednjih mintermov, ki v K-diagramu
 pokrivajo pravokotno obliko; tudi minterm brez sosedov je GV (k=0)
• ključni minterm (KM): minterm, vsebovan le v enem GV
• potrebni GV (PGV): GV, ki vsebuje
 x1x2
 vsaj en KM x3x4 00 01 11 10
• postopek minimizacije:
 00 1 1 1 1
 1. funkcijo zapišemo s K-diagramom,
 01 1 1
 11
 10 1 1
## p33
Preklopne funkcije in logična vrata
Minimizacija s K-diagramom
• glavni vsebovalnik (GV): 2k sosednjih mintermov, ki v K-diagramu
 pokrivajo pravokotno obliko; tudi minterm brez sosedov je GV (k=0)
• ključni minterm (KM): minterm, vsebovan le v enem GV
• potrebni GV (PGV): GV, ki vsebuje
 x1x2
 vsaj en KM x3x4 00 01 11 10
• postopek minimizacije:
 00 1 1 1 1
 1. funkcijo zapišemo s K-diagramom,
 01 1 1
 2. označimo vse GV,
 11
 10 1 1
## p34
Preklopne funkcije in logična vrata
Minimizacija s K-diagramom
• glavni vsebovalnik (GV): 2k sosednjih mintermov, ki v K-diagramu
 pokrivajo pravokotno obliko; tudi minterm brez sosedov je GV (k=0)
• ključni minterm (KM): minterm, vsebovan le v enem GV
• potrebni GV (PGV): GV, ki vsebuje
 x1x2
 vsaj en KM x3x4 00 01 11 10
• postopek minimizacije:
 00 1 1 1 1
 1. funkcijo zapišemo s K-diagramom,
 01 1 1
 2. označimo vse GV,
 3. označimo vse KM,
 11
 10 1 1
## p35
Preklopne funkcije in logična vrata
Minimizacija s K-diagramom
• glavni vsebovalnik (GV): 2k sosednjih mintermov, ki v K-diagramu
 pokrivajo pravokotno obliko; tudi minterm brez sosedov je GV (k=0)
• ključni minterm (KM): minterm, vsebovan le v enem GV
• potrebni GV (PGV): GV, ki vsebuje
 x1x2
 vsaj en KM x3x4 00 01 11 10
• postopek minimizacije:
 00 1 1 1 1
 1. funkcijo zapišemo s K-diagramom,
 01 1 1
 2. označimo vse GV,
 3. označimo vse KM,
 11
 4. označimo vse PGV in zapišemo
 vsoto členov, ki jih pokrivajo;
 10 1 1
 to je minimalna disjunktivna
 normalna oblika (MDNO)
 f(x1,x2,x3,x4) = x1x2x3 + x1x2x4
 preklopne funkcije
 + x1x2x3 + x1x2x4
## p36
Preklopne funkcije in logična vrata
Prevedba operatorjev iz {+, • , ¯ } v { }
• za prevedbo iz DNO uporabimo naslednji formuli (teorema):
 x1x2x3...xk + y1y2y3...ym + ... + z1z2z3...zn
 = x1x2x3...xk + y1y2y3...ym + ... + z1z2z3...zn
 = x1x2x3...xk • y1y2y3...ym • ... • z1z2z3...zn
 =
 (x1x2x3...xk, y1y2y3...ym, ..., z1z2z3...zn)
 = ( (x1,x2,x3,...,xk), (y1,y2,y3,...,ym), ..., (z1,z2,z3,...,zn))
 in x = x x
• primer: f(x1,...,x4) = x1x2x3 + x1x3x4 + x1x2x3 + x1x3x4
 = ( (x1,x2,x3), (x1,x3,x4), (x1,x2,x3), (x1,x3,x4))
 = ( (x1,x2, (x3,x3)), (x1,x3, (x4,x4)),
 ( (x1,x1),x2,x3),( (x1,x1), (x3,x3), (x4,x4)))
## p37
Preklopne funkcije in logična vrata
Pragovne funkcije in pragovni elementi
pragovna funkcija:
 f(x1,x2,...,xn), za katero obstajata takšna množica celih števil
 {w1,w2,...,wn} in takšno celo število P, da velja
 številom w1,w2,...,wn pravimo uteži, številu P pa prag funkcije.
pragovni element:
 skupina logičnih vrat, katere izhod f je pragovna funkcija vhodov
 {x1,x2,...,xn}
## p38
Preklopne funkcije in logična vrata
Živčna celica (nevron) aksonski
 dendrit
 končič
• dve stanji: aktivno (oddaja
 soma
 signal) in pasivno (ne oddaja)
• povezave med nevroni so
 sinapse; na eni strani je končič
 akson
 aksona, na drugi dendrit
 jedro
• prevajanje vselej v smeri
 dendrit → soma → akson
• sinapse ekscitacijske (signal na
 aksonu - signal na dendritu) ali
 inhibicijske (signal "negirajo")
• soma glede na signale z
 dendritov in glede na svoj prag
 pošlje živčni signal naprej v
 trije nevroni v človeških možganih
 akson (aktivira nevron) ali ne
 © Photo Researchers, 2006
## p39
Preklopne funkcije in logična vrata
Formalni nevron – pragovni model nevrona
• formalni nevron je pragovni element,
 s katerim lahko približno opišemo ali
 simuliramo obnašanje dejanskega
 biološkega nevrona
• izberemo število sinaps (n), njihovo
 naravo (torej množico {w1,w2,...,wn},
 x1 x2 x3 y
 Σwixi
 kjer za ekscitacijske sinapse izberemo
 0 0 0 0 0
 wi > 0, za inhibicijske wi < 0) in prag
 0 0 1 3 0
 aktivacije nevrona (P)
 0 1 0 -1 0
• zapišemo pravilnostno tabelo, iz nje
 0 1 1 2 0
 DNO in odtod realizacijo z logičnimi
 1 0 0 2 0
 vrati – torej realizacijo pragovnega
 1 0 1 5 1
 elementa
 1 1 0 1 0
 1 1 1 4 1
## p40
Preklopne funkcije in logična vrata
Zakasnitve v sistemih logičnih vrat in hazard
• pri dosedanji obravnavi smo privzeli, da se logična vrata na
 spremembo vrednosti na (enem ali več) vhodih odzovejo brez
 zakasnitve – da se torej sočasno s spremembo x oziroma x1, x2,
 ..., xn spremeni tudi f(x) oziroma f(x1, x2, ..., xn)
• pri dejanskih logičnih vratih pa so ne glede na tehnološko
 izvedbo vselej prisotne zakasnitve
• prehodni pojav: časovni potek vrednosti izhodne in notranjih
 spremenljivk v strukturah, sestavljenih iz logičnih vrat, od
 trenutka, ko se spremeni vrednost na vhodu, do trenutka, ko se
 vrednost na izhodu ustali na pravilni vrednosti
• hazard: možnost, da ob spremembi na vhodu pride do začasne
 spremembe izhoda v vrednost, ki je glede na vrednosti na
 vhodih nepravilna
## p41
Preklopne funkcije in logična vrata
Statični in dinamični hazard
•statični hazard: možnost, da ob spremembi vhoda, ob kateri se
 pravilna vrednost izhoda ne spremeni, pride do začasne spremembe
 izhoda na nepravilno vrednost in nato do vrnitve na pravilno
 vrednost
•dinamični hazard: možnost, da ob spremembi vhoda, ob kateri se
 pravilna vrednost izhoda spremeni, ta sprememba sicer nastopi,
 nato pa pride do začasnega preskoka nazaj na nepravilno vrednost
 in do ponovne vrnitve na pravilno vrednost; preskokov pred
 ustalitvijo na pravilni vrednosti je lahko tudi več
## p42
Preklopne funkcije in logična vrata
Statični hazard
 • sprememba (x,y,z)
 iz (1,1,1) v (1,1,0):
 &
x
 c
 1
 a
 x(t) 0
 1
 ≥1
z f
 1
 y(t) 0
 & 1
 b
 z(t) 0
y
 1
 a(t) 0
 1
 f(x,y,z) = xz + yz
 b(t) 0
 f(1,1,1) = 1•0 + 1•1 = 1 1
 c(t) 0
 f(1,1,0) = 1•1 + 1•0 = 1
 1
 f(t) 0
## p43
Preklopne funkcije in logična vrata
Statični hazard
 • K-diagram vezja:
 &
x xy
 z
 00 01 11 10
 1
 ≥1
z f
 0 1 1
 &
 1 1 1
y
 • hazard odpravimo tako, da
 f(x,y,z) = xz + yz dodamo člen, ki pokrije
 problematični prehod:
 f(1,1,1) = 1•0 + 1•1 = 1
 f(x,y,z) = xz + yz + xy
 f(1,1,0) = 1•1 + 1•0 = 1
## p44
Preklopne funkcije in logična vrata
Statični hazard
 • K-diagram vezja:
 &
x xy
 z
 00 01 11 10
 1
 ≥1
z
 0 1 1
 f
 &
 1 1 1
y
 • hazard odpravimo tako, da
 dodamo člen, ki pokrije
 &
 problematični prehod:
 f(x,y,z) = xz + yz + xy
## p45
Preklopne funkcije in logična vrata
Dinamični hazard
## p46
Preklopne funkcije in logična vrata
Tehnološke izvedbe preklopnih funkcij
• preklopne funkcije izvedemo z električno krmiljenimi stikali
 - od začetka 1930-ih: releji
 - od sredine 1940-ih: elektronke (hitrejše, brez gibljivih delov)
 - od začetka 1950-ih: tranzistorji (še hitrejši, manjši in cenejši)
 - od začetka 1960-ih: integrirana vezja (vsi tranzistorji, ostali
 elementi logičnih vrat in povezave med njimi združeni v skupno
 strukturo iz trdnih polprevodnih snovi)
## p47
Preklopne funkcije in logična vrata
Tehnološke izvedbe preklopnih funkcij
• od sredine 1950-ih: RTL tehnologija (Resistor-Transistor
 Logic) – iz bipolarnih tranzistorjev in uporov;
• od konca 1950-ih: DTL (Diode-Transistor Logic) – iz bipolarnih
 tranzistorjev, diod in uporov;
• od začetka 1960-ih: TTL (Transistor-Transistor Logic) – iz
 bipolarnih tranzistorjev in uporov; v integriranih vezjih hitro
 izrinila starejši tehnologiji
• od sredine 1960-ih: NMOS / PMOS (n-channel /p-channel
 Metal-Oxide Semiconductor) – iz unipolarnih tranzistorjev
 (MOS FET – MOS Field-Effect Transistor)
• od konca 1970-ih: CMOS (Complementary MOS) – iz parov
 NMOS in PMOS tranzistorjev z zrcalno simetričnimi karakteristikami;
 danes že skoraj povsem izrinila TTL
## p48
Preklopne funkcije in logična vrata
Izvedba preklopnih funkcij v tehnologiji CMOS
n-kanalni MOSFET p-kanalni MOSFET komplementarna
tranzistor (NMOS) tranzistor (PMOS) vezava (CMOS)
UGS>0 UGS<0
 in IDS>0 in IDS<0
UDS>0 UDS<0
 x T1 T2 f(x)
 0 V skl raz 5V
sicer sicer
 IDS=0 IDS=0
 5V raz skl 0V
## p49
Preklopne funkcije in logična vrata
Izvedba preklopnih funkcij v tehnologiji CMOS
NOT (negator) NAND v
v izvedbi CMOS izvedbi CMOS
 AND v izvedbi CMOS
 x
x T1 T2 f(x) y T1 T2 T3 T4 f(x,y)
0 S R 1 0 0 S RR S 1
1 R S 0 0 1 S RS R 1
 1 0 R SR S 1
 1 1 R SS R 0
## p50
Preklopne funkcije in logična vrata
Starejše tehnološke izvedbe preklopnih funkcij
vrata NAND v vrata NAND v vrata NAND v
RTL tehnologiji DTL tehnologiji TTL tehnologiji
 vrata NAND
 (prototip) (prototip) (prototip)
 v TTL tehnologiji
 (primer dejanske
 izvedbe)
## p51
Preklopne funkcije in logična vrata
Integrirana vezja
 razporeditev logičnih vrat NOR v integriranem vezju SN74HC02N
 (štirikratni dvovhodni NOR proizvajalca Texas Instruments z izvedbo
 logičnih vrat v tehnologiji CMOS in z izvedbo ohišja v tehnologiji DIP)
## p52
Preklopne funkcije in logična vrata
Poimenovanje integriranih vezij
 1. predpona (neobvezna), 1- do 3-mestna črkovna: proizvajalec
 2. predpona, 2-mestna številska: pogoji za pravilno delovanje
 1. del korena, 1- do 4-mesten črkovni:
 tehnološka izvedba logičnih vrat
 2. del korena, 2- ali 3-mesten številski: funkcija vezja
 pripona (neobvezna), 1- do 3-mestna črkovna:
 tehnološka izvedba ohišja
SN74HC02N
## p53
Preklopne funkcije in logična vrata
Poimenovanje integriranih vezij
 1. predpona (neobvezna), 1- do 3-mestna črkovna: proizvajalec
 2. predpona, 2-mestna številska: pogoji za pravilno delovanje
 AD Analog Devices 54 zunanja temperatura
 od –55°C do +125°C
 DM,DP National Semiconductor
 ("vojaška izvedba")
 F,FC Fairchild
 74 zunanja temperatura
 MC Motorola
 od –40°C do +85°C
 PA Intel ("civilna izvedba");
 nekaj nižji maksimalni
 SA Signetics
 dovoljeni tokovi kot
 SC,SE Philips
 pri "54"
 SN Texas Instruments
SN74HC02N
 ... ...
## p54
Preklopne funkcije in logična vrata
Poimenovanje integriranih vezij
 1. del korena, 1- do 4-mesten črkovni: tehnološka izvedba logičnih vrat
 koda LS AS ALS F HC HCT AHC AHCT ALVC AUC
 tehnologija TTL TTL TTL TTL CMOS CMOS CMOS CMOS CMOS CMOS
 napetost (V) 5 5 5 5 5 5 5 5 3.3 1.8
 vrata f(x,y) = x y:
 • zakasnitev (ns) 9 1.7 4 3 9 10 3.7 5 2.5 2.0
 • izh.tok pri f = 0(mA) 8 20 8 20 0.02 0.02 0.05 0.05 0.02 0.01
 • izh.tok pri f = 1(mA) 0.4 2 0.4 1 0.02 0.02 0.05 0.05 0.02 0.01
 • poraba moči (mW) 2 8 1.2 4 0.01a) 0.01a) 0.03 a) 0.03a) 0.01a) 0.01a)
 0.55/ 0.38/ 0.06/ 0.07/ 0.54/ 0.05/
 MHzb) MHzb) MHzb) MHzb) MHzb) MHzb)
SN74HC02N a) v stacionarnem stanju
 b) pri periodičnem preklapljanju
## p55
Preklopne funkcije in logična vrata
Poimenovanje integriranih vezij
 2. del korena, 2- ali 3-mesten številski: funkcija vezja
 00 4x 2-vhodni NAND 148 binarni kodirnik 8/3 s prioriteto
 02 4x 2-vhodni NOR 147 BCD kodirnik 10/4 s prioriteto
 04 6x NOT 154 binarni dekodirnik 4/16
 08 4x 2-vhodni AND 150 16-vhodni multipleksor
 10 3x 3-vhodni NAND 155 2x 4-izhodni demultipleksor
 11 3x 3-vhodni AND 85 4-bitni primerjalnik velikosti
 20 2x 4-vhodni NAND 283 4-bitni paralelni seštevalnik
 21 2x 4-vhodni AND 382 4-bitna 8-operacijska ALU
 25 2x 4-vhodni NOR 73 2x spominska celica JK
 30 1x 8-vhodni NAND 79 2x spominska celica D
 32 4x 2-vhodni OR 163 4-bitni sinhronski števec
 86 4x 2-vhodni XOR 91 8-bitni pomikalni register
SN74HC02N
 ... ... ... ...
## p56
Preklopne funkcije in logična vrata
Poimenovanje integriranih vezij
 pripona (neobvezna), 1- do 3-mestna črkovna:
 tehnološka izvedba ohišja
 J,N Y F,FK D,DB,W,PW ...
 DIP SIP PGA SMD
 (dual in-line (single in-line (pin grid array) (surface-mount
 package) package) device)
 ...
SN74HC02N
