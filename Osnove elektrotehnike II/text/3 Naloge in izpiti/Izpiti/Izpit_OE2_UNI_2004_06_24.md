## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 24. junij 2004
 Y I
 1. Dvovod dolžine l oblikujeta vodnik krožnega prereza in tanek tračni
 vodnik. Izračunajte vektor magnetne sile na tračni vodnik. (I = 300 A, a
 a = 5 cm, l = 100 m) I
 a X
 a
 2. Magnetno strukturo tvorita dve podkvi srednje dolžine l in preseka S.
 Ena je trajni magnet, ki ga v drugem kvadrantu diagrama B-H določa l l
 enačba B = B0 + kH, druga pa je linearen magnetik, ki ima relativno
 S
 permeabilnost µr. Določite magnetni pretok φskozi podkvi.
 (l = 20 cm, S = 5 cm2, B0 = 1,5 T, k = 10−4 T.m /A, µr = 102)
 i
 30 A
 3. Tok skozi tuljavo induktivnosti L = 2 H podaja periodična
 časovna funkcija. Izračunajte poprečno magnetno energijo
 v polju tuljave.
 t
 4. V harmonično vzbujanem vezju je i1(t) = I1 sin(ωt). Določite L i2
 i2(t). (I1 = 5,2 A, ω= 1000 rad / s, C = 200 µF, R = 5 Ω, L = 12 i1
 R
 mH) ~
 C
 5. Na simetričen trifazni generator je priljučeno nesimetrično
 1 L
 trifazno breme. Izrazite kazalec I toka skozi breme z impedanco
 Z
 2
 Z, če velja: ωL = 1/ωC in |Z| < ∞.
 I
 ~
 3 C
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 24. junij 2004, rešitve
1. Absolutna vrednost odbojne magnetne sile dFm na tokovni trak
 Y
širine dy in njeni komponenti so: a
 I
 2
 dFm
 I µ0I µ0I l dy a y
dFm = l dy⋅ = ⇒ dFmx = dFm , dFmy = dFm .
 dy dFmy
 2a 2πp 4πap p p
 p dFmx
 I
 y
Silo na celoten trak dobimo z integracijo sil dFm. Integral dFmy je enak
nič zaradi lihosti funkcije dFmy/dy in simetričnosti intervala. Preostane: a
 X
 a a 2 a 2 a
 µ0I l dy µ0I l y
Fmx = dFmx =2 dFmx = = arctan ⇒
 ∫ ∫ ∫ 2 2  
 −a 0 2π 0a + y 2πa  a0
 2
 µ0I l −a
Fmx = ≅28,3 N.
 8a
2. Za magnetno zanko velja enačba nevrtinčnosti magnetne poljske jakosti:
 ⋅dl = H 1l+ H 2l=0 ⇒ H1 = −H2,
v∫H
kjer sta H1 in H2 tangentni komponenti poljskih jakosti vzdolž srednje gostotnice v levi oziroma desni
podkvi. V zanki je isti pretok φ; zaradi enakega preseka podkev sta v njiju tangentni komponenti B1 in
B2 vektorja gostote magnetnega pretoka B enaki:
 B0 µ 0µr
B1 = B0 +kH1 = B0 −kH2 =µ 0µrH2 = B2 ⇒ H2 = ⇒ B2 =µ 0µrH2 = B0.
 µ 0µr + k µ 0µr +k
Magnetni pretok v zanki je:
 µ 0µr
φ= B2 S = B0 S ≅0,42 mWb.
 µ 0µr +k
3. Poprečno magnetno energijo v polju tuljave določa izraz:
 T T/ 2 2I0t/T
 1 1 1  L i I0 = 30 A
 2 2 2
Wm = Li = L i dt= id t,
 ∫ ∫
 2 2 T 0 T 0
  
kjer smo že upoštevali enakost vrednosti integrala od 0 do T / 2 in
od T / 2 do T. Naraščajoči del toka določa funkcija 2I0t / T, zato je: T/2 t
 T/ 2 T/ 2 2 2T / 2 2
 T
 L 2 L 2I 0t 4LI0 2 LI0
Wm = idt = dt= t dt= =300 J.
   3
 ∫ ∫ ∫
 T 0 T 0 T  T 0 6
4. Izračunamo impedanci vej, zapišemo zančno enačbo in določimo značilnici kazalca I2:
 1 Z1 I1
Z1 = = −j5 Ω, Z2 = R+ jωL =(5+ j12) Ω, Z 1I1 −Z 2I2 =0 ⇒ I2= I1= ⇒
 jωC Z2 −2,4+ j
 abs(I1)
abs(I2) = = 2 A, arg(I2)−arg(I1) = −arg( −2,4+ j)≅ −2,75 rad ≅−157,6 °.
 2
 (2,4) +1
Tok v drugi veji ima amplitudo 2 A, za tokom v prvi veji pa fazno zaostaja za kót 157,6 °:
i2≅2sin(ωt−2,75 rad) A.
5. Zapišemo spojiščno enačbo, v kateri izrazimo kazalca IL in IC z 1 L
 IL
ustreznima medfaznima napetostima ter kazalcem napetosti ZI in
 Z
 2
upoštevamo še zvezo ωL = 1/ωC:
 I
 U12 +Z I ~
I= −IL − IC = − − jωC (U32 + Z I) = jωC (U23 +U12) = jωCU13.
 3 IC
 jωL C
Tok I je neodvisen od impedance Z; to kaže na možnost interpretacije
ostalega vezja (generatorja, tuljave in kondenzatorja) kot neodvisnega tokovnega vira.
