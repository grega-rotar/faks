## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. avgust 2008
 1. Tanka žica vodi električni tok I = 1 A in je oblikovana tako, kot Y
 kaže slika: da se prek ravnega odseka in polkrožnega loka polmera
 a = 2 cm obrne v nasprotno smer. Določite vektor gostote
 T
 magnetnega pretoka v točki T.
 X
 a
 I
 Y X
 2. Proton z maso m = 1,67⋅10−27 kg in nabojem Q = e = 1,6⋅10−19 C
 vstopi s hitrostjo v0 skozi točko T0 v polprostor y < 0, v katerem je T0
 3π/4
 homogeno magnetno polje B = (0, 0, Bz), in po času 25 ns doseže
 v0 T1
 točko T1. Določite vrednost komponente Bz.
 B
 T2
 B
 3. Kovinska palica dolžine l = 40 cm se vrti s frekvenco f = 100 Hz
 okoli osi, ki je vzporedna z magnetnim poljem gostote B = 0,1 T. f
 Določite oddaljenost x točke T1 od osi, če je inducirana napetost
 T1
 med točko T1 in točko T2 enaka 2 V.
 x = ?
 −j20 Ω
 j20 Ω
 A
 4. Določite kazalec napetosti med sponkama A in B!
 10 0 V
 k = 0,8
 j20 Ω
 5 Ω
 B
 A
 −j 23 Ω
 5. Fazne napetosti simetričnega trifaznega sistema določajo
 efektivni kazalci UA = 230 ej60º V, UB = 230 e−j60º V in
 B
 UC = 230 e−j180º V. Izračunajte efektivno vrednost napetosti,
 23 Ω
 ki jo meri idealni voltmeter.
 C
 V
 0
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. avgust 2008, rešitve
1. Gostoto magnetnega pretoka določajo toki v poltrakih in polkrožnem zavoju. V točki T so vektorji
gostot magnetnih pretokov zaradi tokov v vseh treh delih usmerjeni iz lista (v smeri osi Z):
 1 μ0I 1 μ0I 1 μ0I μ0I⎛1 1⎞
Bz (T)= ⋅ + ⋅ + ⋅ = + ≅25,7 μT.
 ⎜ ⎟
 2 2πa 2 2a 2 2πa 2a⎝2 π⎠
2. Da bo proton (Q > 0) zakrožil tako, kot je narisano, mora biti Bz < 0. Iz enačbe za polmer kroženja
potemtakem sledi:
 −27
 mv0 m v0 m m ϕ 1,67 ⋅10 3π/ 4
r= − ⇒ Bz = − ⋅ = − ⋅ω= − ⋅ = − ⋅ T ≅ −0,98 T.
 −19 −9
 QBz Q r e e t 1,6 ⋅10 25 ⋅10
3. Inducirano napetost med koncema palice določa inducirana poljska jakost Eind. = v × B. Če ima
polje B smer osi Z, imajo radialni diferenciali palice obodno hitrost v smeri naraščanja kota ϕ:
B = ezB, v = eϕ2πfr ⇒ Eind. =(eϕ×ez )2πfBr =er 2πfBr.
Diferencial inducirane napetosti na diferencialu palice je: duind.= Eind.⋅erdr = 2πfBr dr.
Inducirana napetost med T1 in T2 ter iskana oddaljenost x sta:
 T2 l −x
 2 2
uind.= duind.= πfB 2 r dr= πfB (l− x) − x =πfBl (l − 2 x)⇒
 ( )
 ∫ ∫
 T1 −x
 l⎛ uind. ⎞
x= 1− ≅12,04 cm.
 ⎜ 2⎟
 2 πfBl
 ⎝ ⎠
 −j20 Ω j20 Ω
4. Najprej določimo kazalec toka I v zanki:
 A
 10 V
I = =2 A.
 (5+j20−j20) Ω
 k = 0,8
 10 0 V j20 Ω
Kazalec iskane napetosti je enak vsoti kazalcev
 I
napetosti na obeh tuljavah:
 5 Ω
UAB = j20 Ω⋅I+ j(0,8 ⋅20 Ω )⋅I =j72 V. B
5. Nalogo lahko rešimo grafično ali analitično.
a) Kazalec toka skozi kondenzator in upor, kazalec napetosti voltmetra in odčitek z instrumenta so:
 j60° −j60°
 UA −UB 230 V(e −e )
IAB = = = j 3 ⋅10 A=5 3(−1+ j) A,
 ZC +ZR (23− j23) Ω 1− j
 −j60°
UV = Z RIAB +UB −UC = 115 3(−1+ j)+ 230 e + 230 V ≅ (145,8+ j0) V ⇒ UV ≅145,8 V.
 ( )
b) Narišemo kazalce medfaznih napetosti (enakostranični
trikotnik), vrišemo kazalec toka skozi kondenzator in upor
 UAB
(napetost UAB prehiteva za π / 4) in narišemo kazalca napetosti na
uporu in kondenzatorju. Kazalec napetosti voltmetra sledi iz Z C IAB
 UCA
enačbe: UV =UBC +Z RIAB, njegovo absolutno vrednost (meri jo
V-m) pa določa geometrija trikotnikov:
 UV Z I
 R AB
 ⎛ 3 1⎞ ⎛ 3 1⎞
UV = UAB ⎜ − ⎟=⎜ − ⎟⋅ 3 ⋅230 V≅145,8 V.
 ⎜ ⎟ ⎜ ⎟ IAB
 2 2 2 2
 ⎝ ⎠ ⎝ ⎠
 UBC
