## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 3. maj 2004
 a
 T
 1. V enakostranični trikotni zanki s stranico a = 5 cm je tok I = 3 A.
 I
 Izračunajte absolutno vrednost gostote magnetnega pretoka v točki T,
 a a
 ki leži v ravnini ovoja. a
 a
 2. Elektron z maso m = 9,1.10−31 kg in nabojem Q = −1,6.10−19 C vstopi s y
 x
 hitrostjo v0 skozi točko T0 v polprostor y < 0, v katerem je homogeno T0
 3π/4
 magnetno polje B = (0, 0, Bz), in po času 25 ns doseže točko T1.
 v0 T1
 Določite vrednost komponente Bz.
 B
 r0
 3. Na toroidnem feromagnetnem jedru krožnega prereza (r0 = r1 = 10 mm) je navitje NI
 r1
 z N = 1000 ovoji in tokom I = 0,5 A. Magnetilna krivulja jedra je podana z
 analitičnim približkom: B = aH / (b + H); a = 2 T, b = 500 A/m. Kolikšno je
 razmerje med največjo in najmanjšo gostoto magnetnega pretoka v jedru?
 4. Magnetni pretok φv feromagnetnem jedru
 / mVs
 podaja žagasta časovna funkcija. Pri kateri
 10
 vrednosti napetosti U baterije bo imel tok i
 v zanki željeno impulzno obliko. Pojav i
 samoindukcije je zanemarljiv, navitje ima 6
 0 1 2 3 4 t / ms
 ovojev.
 U = ? i
 +_
 0 1 2 3 4 t/ ms
 5. Linearno feromagnetno jedro preseka S = 20 cm2 ima zračni reži S
 debeline δ= 2 mm in dve navitji z N1 = 100 in N2 = 200 ovoji.
 Določite medsebojno induktivnost navitij, če je magnetna
 upornost jedra zanemarljiva. N1
 N2
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 3. maj 2004, rešitve
1. Pravokotne oddaljenosti točke T do osi tokovnih daljic so enake:
 d = √3a / 2. Prispevek prve daljice k polju v točki T je:
 y
 d
 x
 π/3
 µ0I µ0I
 a
Bz1 = (cos(π/3)−cos(2π/3))= . T
 4πd 4πd
 I π/3
 2 d
 a
Prispevka druge in tretje tokovne daljice k polju v točki T sta enaka: a
 d
 π/6 1
 d
 µ0I µ0I
B = B = − cos(π/6)−cos(π/3) = − 3−1 . 3 a
 z2 z3 ( ) ( ) 2 π/3
 4πd 8πd
Rezultančno polje je:
 7
 µ0I µ0I µ0I 10− ⋅3
Bz = Bz1 +2Bz2 = − 3−1 = 2− 3 = ⋅ 2− 3 T ≅1,86 µT.
 ( ) ( ) ( )
 4πd 4πd 4πa 3 /2 0,05 3 /2
2. Da bo elektron zakrožil tako kot je narisano, mora biti Bz > 0. Iz enačbe za polmer kroženja sledi
iskana gostota:
 −31
 mv0 mv0 m v0 m m ϕ 9,1 ⋅10 3π/ 4
r = ⇒ Bz = = ⋅ = ⋅ω= ⋅ = −19 ⋅ −9 T ≅ 0,54 mT.
 Q Bz Q r Q r Q Q t 1,6 ⋅10 25.10
3. S pomočjo Amperovega zakona določimo največjo (H1) in najmanjšo (H2) vrednost poljske jakosti:
 IN IN
IN = 2πr1 H1 ⇒ H1 = ≅ 7960 A/m in IN = 2π(r1 + 2 r0 )H2 ⇒ H2 = ≅ 2650 A/m.
 2πr1 2π(r1+2 r0)
Od tu sledi razmerje:
B1 aH1 (b+H1) H 1(b+H2)
 = = ≅1,12.
B2 aH2 (b+H2) H2(b+H1)
 / mVs
 10
4. Inducirana napetost v zanki je:
 i
 dφ  10 mVs
 uind. 0 1 2 3 4 t / ms
uind. = −6⋅ = −6⋅ ∓ = ±60 V.
  
 dt  1 ms 
 uind. / V
 U = ?
 +_ 60
Tok v zanki določa vsota napetosti: U + uind..
Da bi tok i ne bil nikoli negativen, mora biti −60
napetost U = 60 V.
 U + uind.
 120 V
 0 1 2 3 4 t/ ms
## p3
5. Magnetni pretok φ21 skozi desni steber zaradi toka v prvem navitju je:
 1 I1N1 I1N1 I1N1µ0S
φ21= = = .
 2RδRδ Rδ δ
Medsebojna induktivnost M je:
 N2φ21 N1N2µ0S
M = = ≅25 mH.
 I1 δ
