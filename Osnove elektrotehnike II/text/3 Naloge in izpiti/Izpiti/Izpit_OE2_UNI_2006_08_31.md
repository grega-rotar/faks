## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 31. avgust 2006
 y
 1. Tokovodnik je oblikovan kot kaže slika. Določite vektor gostote
 T
 magnetnega pretoka v točki T. (I = 1 A, a = 2 cm.)
 x
 a
 I
 y
 x
 2. Elektron z maso m = 9,1⋅10−31 kg in nabojem Q = −1,6⋅10−19 C
 T0
 vstopi s hitrostjo v0 skozi točko T0 v polprostor y < 0, v katerem 3π/4
 v0 T1
 je homogeno magnetno polje B = (0, 0, Bz), in po času 25 ns
 doseže točko T1. Določite vrednost komponente Bz. B
 T2
 B
 3. Kovinsko palico dolžine l = 20 cm vrtimo s frekvenco f = 100 Hz
 okoli osi, ki je vzporedna z magnetnim poljem gostote B = 0,1 T. f
 Določite oddaljenost x točke T1 od osi, če je inducirana napetost
 T1
 med točko T1 in točko T2 enaka 0,5 V. x = ?
 −j20 Ω
 j20 Ω
 A
 4. Določite kazalec napetosti med sponkama A in B!
 10 0 V
 k = 0,9
 j20 Ω
 5 Ω
 B
 A
 −j 23 Ω
 5. Fazne napetosti simetričnega trifaznega sistema določajo
 B
 efektivni kazalci UA = 230 ej60º V, UB = 230 e−j60º V in
 23 Ω
 UC = 230 e−j180º V. Izračunajte efektivno vrednost napetosti,
 ki jo meri voltmeter.
 C
 V
 0
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 31. avgust 2006, rešitve
1. Gostoto magnetnega pretoka določajo tokovna poltraka in polkrožni zavoj. V točki T sta vektorja
gostote magnetna pretoka spodnjega tokovnega poltraka in tokovnega polkrožnega zavoja usmerjena
iz lista (v smeri osi z), vektor zgornjega tokovnega poltraka pa v list; torej:
 1 µ0I 1 µ0I 1 µ0I µ0I
Bz (T)= ⋅ + ⋅ − ⋅ = ≅15,7 µT.
 2 2πa 2 2a 2 2πa 4a
2. Da bo elektron zakrožil tako, kot je narisano, mora biti Bz > 0. Iz enačbe za polmer kroženja sledi:
 −31
 mv0 mv0 m v0 m m ϕ 9,1 ⋅10 3π/ 4
r= ⇒ Bz = = ⋅ = ⋅ω= ⋅ = ⋅ T≅ 0,54 mT.
 −19 −9
 Q Bz Q r Q r Q Q t 1,6 ⋅10 25.10
3. Inducirano napetost med koncema palice določa inducirana poljska jakost Eind. = v × B. Če ima
polje B smer Z osi, imajo radialni diferenciali palice obodno hitrost v ϕ smeri:
B = ezB, v = eϕ2πfr ⇒ Eind. =(eϕ×ez )2πfBr =er 2πfBr.
Diferencial inducirane napetosti vzdolž diferenciala palice je: duind. = Eind.⋅erdr = 2πfBr dr.
Inducirana napetost med T1 in T2 ter iskana oddaljenost x sta:
 T2 l −x
 2 2
uind.= duind.= πfB 2 r dr= πfB (l− x) − x =πfBl (l − 2 x)⇒
 ∫ ∫ ( )
 T1 −x
 l uind. 
x= 1− 2 ≅6,02 cm.
  
 2 πfBl
  
 −j20 Ω
 j20 Ω
4. Najprej določimo kazalec toka I v zanki: A
 10 V
I = =2 A.
 k = 0,9
 (5+j20−j20) Ω j20 Ω
 10 0 V
Kazalec iskane napetosti je enak vsoti kazalcev I
napetosti na obeh tuljavah:
 5 Ω
 B
UAB = j20 Ω⋅I+ j(0,9 ⋅20 Ω)⋅I =j76 V.
5. Nalogo lahko rešimo grafično ali analitično.
 UAB
a) Narišemo kazalce medfaznih napetosti (enakostranični
 Z C IAB
trikotnik), vrišemo kazalec toka skozi kondenzator in upor
 UCA
(napetost UAB prehiteva za π / 4) in narišemo kazalca napetosti na
uporu in kondenzatorju. Kazalec napetosti voltmetra sledi iz
 UV
 ZR IAB
enačbe: UV =UBC +Z RIAB, njegovo absolutno vrednost (meri jo
V-m) pa določa geometrija trikotnikov: IAB
  3 1  3 1
UV = UAB  − = − ⋅ 3 ⋅230 V≅145,8 V.
    
 2 2 2 2
     UBC
b) Kazalec toka skozi kondenzator in upor, kazalec napetosti voltmetra in odčitek z instrumenta so:
 j60° −j60°
 UA −UB 230 V(e −e )
IAB = = = j 3 ⋅10 A=5 3(−1+ j) A,
 ZC +ZR (23− j23) Ω 1− j
 −j60°
UV = Z RIAB +UB −UC = 115 3(−1+ j)+ 230 e +230 V ≅ (145,8+ j0) V ⇒ UV ≅145,8 V.
 ( )
