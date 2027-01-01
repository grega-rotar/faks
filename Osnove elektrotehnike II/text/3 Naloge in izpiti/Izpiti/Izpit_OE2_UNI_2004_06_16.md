## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 16. junij 2004
 1. Planarno tokovno zanko oblikujejo dva polkrožna in dva ravna
 odseka žice. Izračunajte vektor gostote magnetnega pretoka B v a
 izhodišču koordinatnega sistema.
 Y
 (I = 150 A, a = 10 cm, b = 5 cm) X
 I
 b
 B
 2. Na feromagnetnem jedru, ki ima presek S = 4 cm2 in srednjo
 B1
 dolžino magnetne poti l = 15 cm, je navitje z N = 40 ovoji in
 tokom i = 3 cos(100πt s−1) A. Določite povprečno moč
 histereznih izgub v jedru z dano histerezo.
 H1 H
 (H1 = 600 A/m, B1 = 1 T)
 3. Izrazite induktivnost dvodelnega navitja na tristebernem železnem
 jedru, če sta magnetni upornosti stranskih dveh magnetnih poti
 N N
 trikrat večji od magnetne upornosti Rm srednjega stebra.
 t = 0 s
 4. V trenutku t = 0 s odklopimo stikalo. Določite čas t1, ob
 katerem bo imela magnetna energija v polju tuljave le še R R
 polovico začetne vrednosti.
 (R = 1 Ω, L = 100 mH)
 Ug L
 R L
 5. Določite impedanco vezja.
 (R = 2 Ω, ωL = ωM = 1/ωC = 1 Ω)
 R
 C
 M
 L
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 16. junij 2004, rešitve
 1. Magnetni polji tokovnih daljic sta v izhodišču enaki nič, saj je to
 točka, ki leži v nosilnih premicah ene in druge daljice. Magnetno
 a
 polje toka skozi zgornji lok je v izhodišču enako polovici tistega
 magnetnega polja, ki bi ga povzročal tok krožnega ovoja polmera a Y
 X
 v svojem središču, usmerjeno pa je v list. Podobno velja tudi za
 magnetno polje toka skozi spodnji lok, zato je: I
 b
 1 µ0I 1 µ0I µ0I1 1
 Bz(0,0)= − ⋅ − ⋅ = − + ≅−1,41 mT.
  
 2 2a 2 2b 4 a b
 2. Preverimo najprej, če amplituda toka zadostuje pogoju, da
 B
 magnetna poljska jakost v jedru prekorači vrednost H1 (da ima
 B1
 histereza za magnetenje s takšnim tokom sploh smisel):
 NImax
 Hmax = =800A m > H1.
 l
 H1 H
 Površina histereze v B-H diagramu ustreza volumski gostoti
 energije, porabljeni za magnetenje jedra v času ene periode,
 wmag. = HdB =2B1H1.
 v∫
 Iz površine histereze, frekvence vzbujanja in prostornine jedra sledi moč histereznih izgub:
 1
 Ph = wmag.dv =2 fSlB1H1 =3,6 W.
 ∫
 T
 V
 3. Simetrični magnetni strukturi pripada
 φ 2φ φ
 simetrično magnetno vezje. V označeni 2φ
 zanki zapišemo napetostno enačbo; iz
 3Rm Rm 3Rm
 N N
 nje sledi magnetni pretok φ:
 φ φ
 3Rmφ− NI +2φRm =0 ⇒ φ= NI/5Rm.
 −+ +−
 Glede na označeno smer toka I skozi I I
 NI NI
 navitje objame levi del navitja magnetni
 pretok φv levem stebru N-krat v pozitivnem smislu in enako tudi desni del navitja fluks v
 desnem stebru. Magnetni sklep celotnega navitja je zato: ψ= 2Nφ. Induktivnost L celotnega
 2
 navitja je enaka kvocientu njegovega magnetnega sklepa in toka, zato je L=2N /5Rm.
 4. Po izklopu stikala velja napetostna enačba kjer je i tok skozi tuljavo. Splošno rešitev iščemo z
 −λt
 nastavkom i (t)= Ae +B in dobimo: λ=2R /L in B=U R Iz začetnega pogoja
 g 2 .
 i(0)=U0/R sledi še A=U R in rešitev za tok:
 g / 2
 Ug −2Rt /L 1 −2Rt /L
 i (t)= 1+e = i(0) 1+e .
 ( ) ( )
 2R 2
 Magnetna energija Wm = Li2 /2 v tuljavi bo v trenutku t1 upadla na polovico začetne vrednosti
 2
 Wm(0) =Li (0), če boi (t 1) =i(0)/ 2 :
 1 −2Rt1/L −2Rt1/L L
 i (t 1)=i(0)/ 2 = i(0) 1+e ⇒ 2 = 1+e ⇒t1 = − ln 2−1 ≅ 44 ms.
 ( ) ( ) ( )
 2 2R
## p3
5. Zapišimo zančni enačbi:
 RJ1 + jωLJ1 + jωM (J1+ J2)+R (J1+ J2)+ jωL (J1 + J2)+ jωM (J1)−Ug =0,
 −jJ2 /ωC +R (J2 + J1)+ jωL (J2 + J1)+ jωMJ1 =0. R L
 Iz druge enačbe sledi zveza J2 = −(1+ j)J1. Če jo
 vstavimo v prvo in tvorimo kvocient Z =Ug J R
 1 ,
 C
 dobimo iskano impedanco: Z =Ug J1 =4Ω.
 Ug ~ M
 J1 J2
 L
