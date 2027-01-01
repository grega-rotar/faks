## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 2. september 2010
 1. Bakrena vodnika polmera r = 2 mm imata Y
 medosno razdaljo d = 8 mm in vodita tok I.
 A B
 Točki A in B ležita na isti gostotnici
 X
 magnetnega polja. Koordinata xA = 5 mm. I I
 r
 Izračunajte koordinato xB. d
 2. Na okviru s stranicama a = 2 cm in b = 4 cm je b
 tanka tuljavica z N2 = 250 ovoji in tokom I2 =
 N2 I2
 100 mA. Ob njem je na oddaljenosti c = 2 cm
 a
 raven vodnik s tokom I1 = 300 A. Magnetna
 sila vleče tuljavico k vodniku. Koliko dela bi
 c
 neka zunanja sila opravila pri tem, ko bi
 tuljavico odvlekla daleč stran od vodnika? I1
 3. Elektromagnet sestavljajo jedro in kotva preseka S = 30 cm2,
 distančnika iz kartona, navitje s N = 250 ovoji ter harmonični
 napetostni vir frekvence f = 60 Hz in efektivne vrednosti Uef. =
 kartona
 110 V. Izračunajte poprečno vrednost magnetne sile, ki stiska +−u
 enega od kartonov.
 4. RLC vezje vzbuja harmonični vir u(t) = Um cos(ωt), Um
 = 30 V, ω= 2 kHz. Ostali podatki so: L = 500 µH, C =
 L
 50 µF in R = 10 Ω. Izračunajte poprečno vrednost
 magnetne energije v tuljavi. u
 R
 C
 Z breme
 5. Fazne napetosti simetričnega trifaznega sistema določajo efektivni
 kazalci UA = 230 ej60º V, UB = 230 e−j60º V in UC = 230 e−j180º V. A
 −j 23 Ω
 Izračunajte efektivno vrednost napetosti, ki jo meri voltmeter.
 B
 23 Ω
 C
 V
 0
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 2. september 2010, rešitve
1. Če ležita točki A in B na isti gostotnici, potem je magnetni pretok med njima enak nič:
 μIl⎛ x −d x ⎞ x −d x x −8 mm x
 0 B B B B B B
φAB = ln −ln =0 ⇒ = ⇒ = ⇒ xB = 20 mm.
 ⎜ ⎟
 2π d−xA xA d−xA xA 8−5 5
 ⎝ ⎠
2. Delo zunanje je ravno nasprotno delu magnetne sile: Az = −Am = N 2I2 (φzač. −φkon.) . Daleč stran
 μ0 I1b a+c
od vodnika je pretok skozi zanko v referenčni smeri φkon. = 0 , v začetni legi pa je φzač. = ln .
 2π c
 μ0N I I b a+c
Od tod je Az = 2 1 2 ln ≅ 41,6 μJ.
 2π c
 1 2Uef.
3. Magnetni pretok φ v jedru in kotvi je φ( t)= u (t )dt = sin(ωt+α).Ta določa
 u
 ∫
 N ωN
 2 2
 φ (t) Uef. 2
magnetno silo, ki stiska karton: F ( t)= = sin (ωt+α). Njeno poprečje je
 m 2 2 u
 2μ0S μ 0ωN S
 2
 Uef.
F = ≅181 N.
 m 2 2
 2μ 0ωN S
 1
 R
 jωC R 10Ω
4. Impedanca bremena je Z = jωL + = jωL + = jΩ + = (5− j4) Ω.
 1 1+ jωRC 1+ j
 R+
 jωC
Amplituda toka skozi tuljavo je I = U /Z =30/ 5− j4 A ≅ 4,69 A. Poprečna magnetna energija
 1 ⎛1 2⎞
je enaka polovici maksimalne, kar znese: Wm = L I ≅ 2,74 mJ.
 ⎜ ⎟
 2 ⎝2 ⎠
5. Kazalec toka skozi kondenzator in upor, kazalec napetosti voltmetra in odčitek z instrumenta so:
 j60° −j60°
 UA −UB 230 V(e −e )
IAB = = = j 3 ⋅10 A=5 3(−1+ j) A,
 ZC +ZR (23− j23) Ω 1− j
 −j60°
UV = Z RIAB +UB −UC = 115 3(−1+ j)+ 230 e + 230 V ≅ (146+ j0) V ⇒ UV ≅146 V.
 ( )
