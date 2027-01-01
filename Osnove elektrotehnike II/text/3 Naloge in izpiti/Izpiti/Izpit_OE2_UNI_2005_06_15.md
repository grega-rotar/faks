## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 15. junij 2005
 1. Izračunajte magnetni pretok skozi polkrožno napet trak
 dolžine l = 10 m vzdolž dvovoda, ki vodi tok I = 200 A. φ =?
 I I
 20 40 cm 20
 2. Elektron z maso m = 9,1.10−31 kg in nabojem Q = −1,6.10−19 C y
 x
 vstopi s hitrostjo v0 skozi točko T0 v polprostor y < 0, v katerem
 T0
 je homogeno magnetno polje B = (0, 0, Bz), in po času 25 ns 3π/4
 doseže točko T1. Določite vrednost komponente Bz. v0 T1
 B
 T2
 B
 3. Kovinsko palico dolžine l = 20 cm vrtimo s frekvenco f = 100 Hz
 okoli osi, ki je vzporedna z magnetnim poljem gostote B = 0,1 T.
 f
 Določite oddaljenost x točke T1 od osi, če je inducirana napetost
 med točko T1 in točko T2 enaka 0,5 V. T1
 x = ?
 2j Ω
 4. Pri kateri vrednosti impedance Z bremena bo delovna moč
 na njem maksimalna?
 j Ω
 2j Ω Z
 2 Ω
 1. Fazne napetosti simetričnega trifaznega sistema določajo efektivni A
 −j 23 Ω
 kazalci UA = 230 ej60º V, UB = 230 e−j60º V in UC = 230 e−j180º V.
 Izračunajte efektivno vrednost napetosti, ki jo meri voltmeter. B
 23 Ω
 C
 V
 0
Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 15. junij 2005, rešitve
1. Magnetni pretok polja ravnega tokovodnika skozi njemu vzporeden trak določata razdalji njegovih
robov do tokovodnika; ti sta 60 cm in 20 cm. Magnetni pretok φje vsota dveh enakih prispevkov:
 µ0I 60
φ=2l ln ≅879 µVs.
 2π 20
2. Da bo elektron zakrožil tako, kot je narisano, mora biti Bz > 0. Iz enačbe za polmer kroženja sledi:
 −31
 mv0 mv0 m v0 m m ϕ 9,1 ⋅10 3π/ 4
r = ⇒ Bz = = ⋅ = ⋅ω= ⋅ = −19⋅ −9 T ≅0,54 mT.
 Q Bz Q r Q r Q Q t 1,6 ⋅10 25.10
3. Inducirano napetost med koncema palice določa inducirana poljska jakost Eind. = v × B. Če ima
polje B smer Z osi, imajo radialni diferenciali palice obodno hitrost v ϕ smeri:
B = ezB, v = eϕ2πfr ⇒ Eind. = (eϕ×ez )2πfBr = er2πfBr.
Diferencial inducirane napetosti vzdolž diferenciala palice je:
duind. = Eind.⋅erdr = 2πfBrd r.
Inducirana napetost med T1 in T2 ter iskana oddaljenost x sta:
 T2 l −x
 2 2
uind.= duind. =πfB 2 rdr =πfB (l− x) − x =πfBl (l − 2x) ⇒
 ( )
 ∫ ∫
 T1 −x
 l uind. 
x= 1− ≅6,02 cm.
  2
 2j Ω
 2 πfBl 
 +
4. Impedančno breme odstranimo in preostalemu vezju
 j Ω
določimo Theveninovo napetost UT, U 2j Ω
 UT
 U
UT = j(2−1) = (1+ j)U / 4, _
 2 Ω
 2+ j(2+2−1 −1) Ω
in Nortonov tok IN, ki ga dobimo iz enačb leve,
U =(2+ j2) Ω⋅I1 + j Ω⋅(IN −I1)− j2 Ω⋅(IN −I1)− j Ω⋅I1 =(2+ j2) Ω⋅I1− j Ω⋅IN,
in desne zanke,
 2j Ω
j2 Ω⋅(IN −I1)+ j Ω⋅I1 =0 ⇒ I1 =2IN,
iz česar sledi: I1
 U
U =(4+ j3) Ω⋅I ⇒ I = . j Ω
 N N U 2j Ω
 IN
 (4+ j3) Ω
Notranja impedanca vezja je:
 2 Ω
 IN − I1
Znot. =U IN = (0,25 + j1,75) Ω.
 T /
Delovna moč na bremenu bo maksimalna, ko bo:
 *
Z = Z not.= (0,25 − j1,75) Ω.
5. Nalogo moremo rešiti grafično ali analitično. 1) Narišemo kazalce
 UAB
medfaznih napetosti (enakostranični trikotnik), vrišemo kazalec toka
 Z C IAB
skozi kondenzator in upor (napetost UAB prehiteva za π / 4) in narišemo
 UCA
(pravokotna si) kazalca napetosti na uporu in kondenzatorju. Kazalec
napetosti voltmetra sledi iz enačbe: UV =UBC +Z RIAB, njegovo
 UV Z I
 R AB
absolutno vrednost (meri jo V-m) pa določa geometrija trikotnikov:
  3 1  3 1 IAB
UV = UAB  − = − ⋅ 3 ⋅230 V≅145,8 V.
    
 2 2 2 2
    
 UBC
## p3
2) Kazalec toka skozi kondenzator in upor, kazalec napetosti voltmetra in odčitek z instrumenta so:
 j60° −j60°
 UA −UB 230 V(e −e )
IAB = = = j 3 ⋅10 A=5 3(−1+ j) A,
 ZC +ZR (23− j23) Ω 1− j
 −j60°
UV = Z RIAB +UB −UC = 115 3(−1+ j)+ 230 e + 230 V ≅(145,8+ j0) V ⇒ UV ≅145,8 V.
 ( )
