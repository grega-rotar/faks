## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
prvi kolokvij, 4. maja 2000
1. Dana je poligonalna zanka v obliki enakostranicnega trikotnika s
 stranico a = 25 cm, ki vodi enosmerni tok I =50 A. Dolocite
 magnetno silo na enoto dolžine, fm =dFm /dl v tocki T, ki leži na
 razpolovišcu spodnje stranice!
 T
 Φ φ= ?
2. Izracunajte magnetni pretok skozi polkrožno napeto
 ploskev dolžine l =10 m vzdolž dvovoda, ki vodi tok
 I= 200 A!
 I I
 20 40 cm 20
3. Tankožicna krožna tokovna zanka polmera 10 cm ima v svojem težišcu gostoto magnetnega
 pretoka 8 mT. Za kolikšno razdaljo se je potrebno pomakniti iz težišca vzdolž osi ovoja, da
 bo gostota upadla na vrednost 1 mT?
4. Simetricno jedro preseka 1 cm · 1 cm in relativne
 permeabilnosti µ 10 000 ima kotirane srednje dolžine
 r =
 magnetnih poti. S kolikšnim tokom I skozi dvodelno navitje
 (2·150 ovojev zaporedno) moramo magnetiti jedro, da bo
 gostota magnetnega pretoka v srednjem stebru 0,8 T?
 2 cm 2 cm
5. Razmagneteno jedro iz litega jekla ima srednjo dolžino magnetne poti 10 cm in zracno režo
 0,2 mm. Jedro magnetimo s tuljavnikom, v katerem pocasi povecujemo magnetno napetost od
 nic do 140 A. Kolikšno gostoto magnetnega pretoka dosežemo v zracni reži in kolikšna je
 takrat magnetizacija v jedru? Magnetilna krivulja litega jekla je na priloženem listu!!
## p2
REŠITVE: OSNOVE ELEKTROTEHNIKE II (UNI), prvi kolokvij, 4. maja 2000
1. Silo na vodoravni tokovni element ležece stranice v tocki T dolocata le magnetni polji obeh
 poševnih tokovnih daljic; ti polji sta enaki (simetrija) in orientirani (desno pravilo) ven iz
 lista. Pišemo: B(T) = e•B•(T)
 µ0I 0 0 µ0I µ0I
 B•(T) = 2 (cos30 − cos120 ) = ( 3/2− (− 1/2))= ( 3 +1).
 0
 4π(a/2)sin60 πa 3/2 πa 3
 Sila dFm na tokovni element Idl je dFm = Idl×B(T). Po desnem pravilu bo smer sile
 2
 µ0I
 navzdol: dFm =e↓dFm↓, dFm↓ = IB•(T)dl, fm↓ = IB•(T) = ( 3+ 1)≅6,31mN/m
 πa 3
2. Za izracun magnetnega pretoka polja ravnega tokovodnika skozi vzporeden trak poljubne
 precne forme sta merodajni le razdalji robov traku do tokovodnika. Pri tu aktualnem,
 polkrožno oblikovanem, traku sta za oba tokovodnika ti razdalji 60 in 20 cm. Iskan pretok φ
 µ0I 40+ 20
 združujeta dva enaka prispevka, zato je φ=2l ln ≅879µV.s.
 2π 20
3. Izhajamo iz izraza za gostoto magnetnega pretoka v osi krožne tokovne zanke:
 2
 µ0I a
 B(z) = 2 2 3/2 , kjer je a polmer zanke, I je tok in z je oddaljenost osne tocke od
 2 (a + z )
 težišca ovoja. Za iskano razdaljo z0, kjer je polje osemkrat manjše kot pri z =0, bi pisali:
 2 2 3/2
 B(0) (a + z0 ) 2 3/2 2/3
 = 3 =(1+ (z0 /a) ) =8 ⇒ z0 = a 8 − 1 =a 3 = ±17,3 cm.
 B(z0) a
4. Zaradi simetrije vzbujanja bodo fluksi v jedrih ostali nespremenjeni, ce obe magnetni
 napetosti na krajnih stebrih nadomestimo z eno magnetno napetostjo 150I na srednjem stebru.
 1 3 cm+ 0,5(2+ 3+ 2) cm
 Z vidika tega vira bo magnetna upornost jedra Rm = 2 . Fluks v
 µrµ0 1 cm
 2
 srednjem stebru bo: φ=150I /Rm, gostota magnetnega polja pa B =φ/1 cm oziroma:
 B =150Iµrµ0 /6.5 cm. B = 0,8 T :
 Od tu dobimo potreben I za
 I = 0,8 T.6,5 cm/150µrµ0 ≅27,6 mA.
5. Napetostno Kirchhoffovo enacbo za tak magnetni tokokrog bi pisali:
 Breže
 Θ ≅H jekla.10 cm + .0,2 mm ≅140 A.Pri zanemarljivem stresanju ob reži je Bjekla ≅Breže,
 µ0
 jekla Bjekla
 kar da: Hjekla.10 cm + B .0,2 mm ≅140 A oziroma Hjekla ≅1400 A/m − . Tej enacbi
 µ0 500µ0
 ustreza v diagramu magnetilne krivulje premica, ki seka abciso pri 1400 A/m, ordinato pa pri
 700 000µ0.A/moz. 0,88 T. Ce to premico vrišemo v priložen diagram z magnetilno krivuljo
 za lito jeklo, najdemo presecišce v tocki: Hjekla ≅400 A/m, Bjekla ≅0,65 T. Magnetizacija v
 jedru je tako: M jekla= (Bjekla /µ0) − H jekla≅517 kA/m.
