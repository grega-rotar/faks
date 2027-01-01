## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 18. septembra 2002
 1. S kolikšno magnetno silo se odbijata 30 metrov dolga
 bakrena vodnika dvovoda, ki vodita tok 80 A? Zgornji
 10 cm
 vodnik je krožnega prereza, spodnji pa je tanek trak.
 10 cm 10 cm
 2. S kolikšnim tokom I tuljave, ki ima 1000 ovojev,
 l2
 moramo magnetiti tristebrno jedro (l 0.9 m,
 1 =
 N = 1000 I = ?
 l 1.2 m in l 0.3 m) iz transformatorske l1 l3
 2 = 3 =
 pločevine, da bo magnetna gostota v levem stebru
 0.5 T? (Magnetilna krivulja je na hrbtni strani lista.)
 3. Zanka dveh uporov upornosti R1 =100 Ω in R2 = 300 Ω objame
 feromagnetni steber, v katerem se magnetni fluks spreminja po časovni (t)
 V1 V2
 −1
 funkciji φ(t) / Wb = 0.1cos(1000s t). Kolikšna sta odčitka obeh
 R1 R2
 idealnih voltmetrov, ki merita efektivno vrednost? Pojav samoindukcije
 je zanemarljiv!
 4. Dva enofazna motorja s podatki: P1 =1.5 kW, cosϕ 1 = 0.6 in P2 = 2 kW, cosϕ 2 = 0.8,
 priključimo (vzporedno) na omrežno napetost 220 Vef 50 Hz. Določite vrednost
 kompenzacijskega kondenzatorja, ki v celoti kompenzira jalovo moč obeh porabnikov skupaj!
 XL 100
 1
 5. Določite največjo delovno moč P, ki jo more spremenljiv upornik
 prejemati iz pozitivnega simetričnega trifaznega sistema napetosti XL
 2
 0
 3 ×230/ 400 Ve f !
 3
 R ?
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
3 400 V x
x
ef
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 18. septembra 2002
Rešitve
1. Najprej izberimo koordinatni sistem (glej sliko). Če zgornji
 Y
 vodnik zamenjamo s tokovno premico, ki leži v osi tega vodnika
 in ki vodi enak tok kot sam vodnik, se magnetno polje v točkah
 I
 spodnjega vodnika ne bo spremenilo. Zato se ne bo spremenila
 ρ1 ρ2
 niti odbojna magnetna sila med vodnikoma. Ta sila je vzajemna
 a/2
 in zato je vseeno ali izračunamo silo na zgornji vodnik (tokovno ϕ2
 ϕ1 I
 premico) ali spodnji. Bolj enostavno je določiti silo na tokovno
 X
 premico (ker ni treba integrirati diferencialne prispevke k sili),
 a/2 a/2
 ampak moramo poznati izraz za vektor gostote magnetnega
 pretoka v okolici tokovnega traku:
 µ0Kz µ0Kz ρ1
 Bx = (ϕ1 −ϕ2) , By = ln , kjer je Kz = I a ploskovni tok traku.
 2π 2π ρ2
 K K µI K µI
 0 0
 Vektor BK v osi tokovne premice je potemtakem B =ex (π4−3π4)= −ex ,
 2πa 4a
 velikost sile na tokovno premico pa je:
 2
 µ0I l −7 2
 F = BIl = = (π⋅10 V ⋅s A ⋅m) ⋅(80 A) ⋅30 m 20 cm  0.302 N
 4a
2.
 B1 =0.5 T ⇒ H1 ≅50 A m , H3l3 = H1l1 ⇒ H3 ≅150 A m ⇒ B3 ≅0.95 T
 B2 = B1 +B3 ≅1.45 T ⇒ H2 ≅2000 A m , NI = H2l2 +H1l1 ≅2445 A ⇒ I ≅2.45 A
3.
 dφ i
 ui (t) = − = (R1 + R2) ⋅i (t) ⇒
 dt
 (t)
 1 -1 -1 V1 V2
 i (t)= (0.1 Vs) ⋅(1000 s ) ⋅sin(1000 s t)
 uV1 uV2
 R +R R1 R2
 1 2
 -1
 i (t) = 0.25 sin(1000 s t) A , uV1 = R1i , uV2 = −R2i
 Imax Imax
 UV1 = R1 ≅17.7 Vef , UV2 = R2 ≅ 53 Vef
 2 2
4. Jalova moč QC na kondenzatorju mora biti ravno nasprotna jalovi moči obeh motorjev skupaj:
 QC = −(Q1+Q2).
 2 * 2 QC
 QC =Im Uef.( jωC) = −ωCUef. ⇒ C = −
 { } 2
 ωUef.
 Z1 Z2
 Q = S sinϕ ; S = P cosϕ ; Q = P tgϕ , Q = P tgϕ C
 1 1 1 1 1 1 1 1 1 2 2 2
 QC = −(P1 tgϕ1 + P2 tgϕ2) = −3.5 kVAr ; C  230 µF
Uef.=220 V
## p3
5. Zapišimo medfazne napetosti pozitivnega trifaznega omrežja:
 D D
 j120 j0
 U12 =U1−U2 =400 ⋅e V , U23 =U2 −U3 =400 ⋅e V
 Določimo Theveninov nadomestni vir za breme vezano med sponki 0 in 3:
 1 D
 j30
 U03T =U23 + U12 = 200 3 ⋅e V , Z03T = jXL jXL = j50 Ω
 2
 V stavek največje moči vstavimo temensko vrednost napetosti in izračunano absolutno vrednost
 impedance Theveninovega nadomestnega vira:
 2 2 2
 Ug U (200 3 2 V)
 03T
 Z03T = Z03T =50 Ω , Pmax = = = =1200 W
 4 R +Z 4 (0+Z03T) 4 (50 Ω)
 ( g g)
