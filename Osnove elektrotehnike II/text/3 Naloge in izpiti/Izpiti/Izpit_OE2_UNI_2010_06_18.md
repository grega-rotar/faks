## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 18. junij 2010
 Y I
 1. Dvovod dolžine l oblikujeta vodnik krožnega prereza in tanek
 tračni vodnik. Izračunajte vektor magnetne sile na tračni vodnik. a
 (I = 300 A, a = 5 cm, l = 100 m) I
 X
 a
 a
 2. Magnetno strukturo tvorita dve podkvi srednje dolžine l in preseka S.
 Ena je trajni magnet, ki ga v drugem kvadrantu diagrama B-H določa
 l l
 enačba B = B0 + kH, druga pa je linearen magnetik, ki ima relativno
 S
 permeabilnost μr. Določite magnetni pretok φskozi podkvi.
 (l = 20 cm, S = 5 cm2, B0 = 1,5 T, k = 10−4 T⋅m /A, μr = 102)
 3. Magnetni steber s periodičnim f(t)
 fluksom φ(t) objema zanka
 2 mVs
 R1 R2
 uporov z upornostma R1 = 0,5
 5 7
 kΩ in R2 = 1,5 kΩ. Koliko
 f( t) t
 1 3 9 μs
 toplote se sprosti v levem uporu
 v eni minuti, če je pojav -2 mVs
 samoindukcije zanemarljiv?
 4. Generator vzbuja sestavljeno breme z ig = 1,3 cos(106 t / s) mA; L
 R = 30 Ω, L = 40 μH in C = 11 nF. Izračunajte jalovo moč ig
 tuljave. C
 R
 R
 5. Tri grela z upornostmi R = 100 Ω, 2 R in R priključimo na simetrično
 trifazno omrežje z efektivno vrednostjo medfazne napetosti 400 V.
 Izračunajte delovno moč tega nesimetričnega trifaznega bremena. 2R
 R
Rešitve bodo objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 18. junij 2010, rešitve
1. Absolutna vrednost odbojne magnetne sile dFm na tokovni trak širine
 Y
dy in njeni komponenti so: a
 I
 2
 dFm
 I μ0I μ0I l dy a y
dFm = ldy⋅ = ⇒ dFmx = dFm , dFmy = dFm .
 dy dFmy
 2a 2πp 4πap p p
 p dFmx
 I
 y
Silo na celoten trak dobimo z integracijo sil dFm. Integral dFmy je enak
nič zaradi lihosti funkcije dFmy / dy in simetričnosti intervala. Preostane: a
 X
 a a 2 a 2 a
 μ0I l dy μ0I l⎡ y⎤
Fmx = dFmx =2 dFmx = = arctan ⇒
 ∫ ∫ ∫ 2 2 ⎢ ⎥
 −a 0 2π 0a + y 2πa ⎣ a⎦0
 2
 μ0I l −a
Fmx = ≅28,3 N.
 8a
2. Za magnetno zanko velja enačba nevrtinčnosti magnetne poljske jakosti:
 ⋅dl = H 1l + H 2l =0 ⇒ H1 = −H2, kjer sta H1 in H2 tangentni komponenti poljskih jakosti vzdolž
v∫H
srednje gostotnice v levi oziroma desni podkvi. V zanki je isti pretok φ; zaradi enakega preseka
podkev sta v njiju tangentni komponenti B1 in B2 vektorja gostote magnetnega pretoka B enaki:
 B0 μ 0μr
B1 = B0 + kH1 = B0 −kH2 =μ 0μrH2 = B2 ⇒ H2 = ⇒ B2 =μ 0μrH2 = B0.
 μ 0μr + k μ 0μr + k
Magnetni pretok v zanki je:
 μ 0μr
φ= B2 S = B0 S ≅0,42 mWb.
 μ 0μr + k
3. V zanki se pojavi od nič različna vrednost inducirane napetosti v intervalih naraščanja ali padanja
fluksa, periodično. Absolutna vrednost inducirane napetosti v teh intervalih je 4 mV⋅s / 2 μs = 2 kV,
absolutna vrednost induciranega toka 2 kV / (2 kΩ) = 1 A in moč na levem uporu 500 Ω ⋅ (1 A)2 =
500 W. Ker je trajanje impulzov v periodi enako polovici periode, je poprečna moč 250 W, sproščena
toplota v eni minuti pa 15 kJ.
4. Iz podatkov sledi: Ig = 1,3 mA, ω= 1 MHz, ωL = 40 Ω, ωC = 11 mS. Kazalec toka skozi tuljavo
oziroma njegovo amplitudo določa razmerje admitanc desne veje in celotnega bremena:
 1
 R+ jωL Ig 1,3 mA
IL = Ig = = =2 mA.
 2
 1 1−ωLC+ jωCR 1−0,44+ j0,33
 jωC+
 R+ jωL
Jalova ali reaktivna moč tuljave je ωL|IL|2/2 kar znese 80 μvar.
5. Zapišimo zančni enačbi in izrazimo kazalce tokov skozi bremena: R
 J U J U 1
⎡ 3 R, −2R⎤⎡ 1⎤ ⎡ 12⎤ ⎡ 1⎤ 1 ⎡3, 2⎤⎡ 12⎤
 = ⇒ = ,
⎢ ⎥⎢ ⎥ ⎢ ⎥ ⎢ ⎥ ⎢ ⎥⎢ ⎥
 −2 R, 3R J2 U23 J2 5R 2, 3 U23 J1
⎣ ⎦⎣ ⎦ ⎣ ⎦ ⎣ ⎦ ⎣ ⎦⎣ ⎦ 2R
 D
 j120
 2
pri U12 =400 ⋅e V in U23 =400 V so
 2 2 2
J1 =3U12 /5R+2U23/5R ⇒ I1 = J1 =4,48 A J2 R
 2 2 2 3
J2 =2U12/5R+3U23/5R ⇒ I3 = −J2 =4,48 A
 2 2 2
J1 −J2 =(U12 −U23)/5R ⇒ I2 = J2 −J1 =1,92 A
Delovne moči bremen (od vrha navzdol) so 448 W, 384 W in 448 W, celotna pa je 1280 W.
