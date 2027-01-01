## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 6. februar 2004
 B
 a
 1. Izrazite magnetni pretok na enoto dolžine vzporednih tokovodnikov
 A
 skozi zveznico med tockama A in B! a a
 I I
 2. V zraku nad površino feromagnetika relativne permeabilnosti 200 je homogeno magnetno
 polje gostote 25 mT, katerega gostotnice oklepajo z normalo površine kót 3 °. Izracunajte
 razmerje med gostoto magnetne energije v zraku in gostoto magnetne energije v
 feromagnetiku!
 3. Ob ravnem tokovodniku s tokom i(t) / A =
 1000 cos (400 s−1 t) se nahaja dolga
 50 cm
 prevodna zanka in kondenzator C
 kapacitivnosti C = 1 mF. Kolikšna je 20 m
 poprecna akumulacija elektricne energije v 50 cm
 kondenzatorju? (pojav samoindukcije je i
 zanemarljiv)
 4. Dolocite delovni moci P1 in P2 v uporih upornosti R1 in R 1=20 Ω
 R2 ter jalovo moc Q2 v tuljavi induktivnosti L2, ce je
 i i
 vezje vzbujano s harmonicnim tokom i(t) / A = 3 cos
 (4000 s−1 t)!
 R =
 2 16 Ω L 2 =3 mH
 5. Dolocite najvecjo delovno moc, ki jo more prejemati
 upor spremenljive upornosti!
 400 Veff. X =
 C 40 Ω
 R
 50 Hz Pmax.=?
 Rešitve bodo objavljene na:
 http://torina.fe.uni-lj.si/oe
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 6. februar 2004
Rešitve
 1. Magnetni pretok na enoto dolžine Φ / , ki ga povzroca levi vodnik skozi zveznico med
 L l
 tockama A in B v desno, je :
 ΦL µ0I a 2 µ0I B
 = ln = ln 2,
 l 2p a 2p a
 A
 enak je tudi prispevek desnega vodnika Φ / . a a
 D l I I
 Celoten magnetni pretok je enak vsoti obeh prispevkov:
 ΦL ΦD µ I
 Φ = + = 0 ln 2.
 l l l p
 2. Z enacbo zapišimo zakonitost preloma magnetnega polja in iz nje dolocimo kot odklona od
 normale za magnetno polje v železu:
 tanαFe µ rµ0
 o
 = = µr →αFe 84,6.
 B
 tanα0 µ0
 Mejni pogoj doloca, da se ohranja normalna komponenta gostote magnetnega polja, iz cesar
 moremo zapisati zvezo med gostoto magnetnega polja v zraku in gostoto magnetnega polja v
 železu:
 cosα0
 BFe =B0 263mT.
 B
 cosαFe
 Zapišimo razmerje med gostoto magnetne energije v zraku in gostoto magnetne energije v
 železu:
 2
 BFe
 2
 wFe 2µFe BFe
 = = 0,55.
 2 2 B
 w0 B0 µrB0
 2µ0
 3. V zanki se inducira napetost u i, ki je
 a=50 cm
 C
 enaka padcu napetosti na kondenzatorju:
 b=20 m
 a=50 cm
 dΦ d uv uv
 i
 ui = − = − B ⋅d A
 ∫
 dt dtA
 2a
 d µ0ib d µ0Ib  µ0Ibω −1
 ui = − dr = − ln2 ⋅cos ωt = ln2 ⋅ sin ωt 1,11 ⋅sin 400s t V.
  ( ) ( )B ( )
 ∫
 dt a2πr dt 2π  2π
 Ob upoštevanju dejstva, da je poprecna vrednost kvadrata sinusne funkcije enaka 1/2, lahko
 zapišemo poprecno akumulacijo elektricne energije v kondenzatorju kot:
## p3
1 2 −3 2 2 −1
 WC = Cui 1 ⋅10 F ⋅(1,11V) ⋅sin 400s t 308µJ.
 B ( )B
 2 2
4. Absolutne vrednosti kazalcev napetosti in tokov naj ustrezajo efektivnim vrednostim!
 Dolocimo kompleksor napetosti med prikljuckoma vezja ter kompleksorja tokov v zgornji in
 spodnji veji:
 3 30+ j10
 U = Ieff.(R1||(R2 +jωL))= A ⋅(20O||(16 + j12)O) = V,
 2 2
 U (1,5+ j0,5) U (1,5− j0,5) R =
 I1 1 20 Ω
 I1= = A, I2 = = A.
 R1 2 (R2 + jωL2) 2
 Delovni moci, ki se trošita na uporih,
 I2
 2 2
 staP1 = R1 I1= 25W, P2 = R2 I2=20W, jalova moc na
 R 2=16 Ω L 2 =3 mH
 2
 tuljavi pa je Q2 =ωL2 I2 =15VAr.
5. Delovna moc na realnem bremenu je najvecja, ko je R = Z kjer je Znot notranja impedanca
 not ,
 aktivnega dvopola, na katerega je breme prikljuceno. Sledi: R= −jXC =40O. Efektivna
 400V
 vrednost Ieff.toka, ki tece v zanki, je = 10 A. Maksimalna delovna moc je tako
 40O−j40O 2
 2
 10 
 Pmax. =40O A = 2kW.
  
  2 
