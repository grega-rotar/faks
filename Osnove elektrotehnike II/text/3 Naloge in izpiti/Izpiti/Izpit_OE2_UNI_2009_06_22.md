## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 22. junij 2009
 Y
 1. Vodnik kotnega profila, ki vodi tok I = 200 A, oblikujeta dva trakova
 širine a = 4 cm. Izračunajte absolutno vrednost vektorja gostote
 P
 magnetnega pretoka v točki P, |B(P)| = ? I
 a X
 2. Raven vodnik s tokom I1 = 30 A in tuljavica z N = I1
 d
 50 ovoji na obroču premera d = 10 cm ter tokom I2
 r
 = 100 mA ležita na isti ravnini. Obroč je vrtljiv
 I2
 okrog vodoravne osi, ki je od vodnika oddaljena za
 r = 13 cm. Izračunajte delo, potrebno za zasuk
 N
 tuljavice za 180 °.
 3. Magnetni steber s periodičnim f(t)
 fluksom φ(t) objema zanka
 2 mVs
 uporov z upornostma R1 = 0,5 R1 R2
 5 7
 kΩ in R2 = 1,5 kΩ. Koliko
 f( t) 1 3 t
 9 µs
 toplote se sprosti v levem uporu
 v eni minuti, če je pojav -2 mVs
 samoindukcije zanemarljiv?
 4. Generator vzbuja sestavljeno breme z ig = 1,3 cos(106 t / s) mA; L
 R = 30 Ω, L = 40 µH in C = 11 nF. Izračunajte jalovo moč ig
 tuljave. C
 R
 R
 5. Tri grela z upornostmi R = 100 Ω, 2 R in R priključimo na simetrično
 trifazno omrežje z efektivno vrednostjo medfazne napetosti 400 V.
 Izračunajte delovno moč tega nesimetričnega trifaznega bremena. 2R
 R
Rešitve bodo objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 22. junij 2009, rešitve
1. Prispevka spodnjega in levega dela traku k gostoti B v točki P sta po absolutni vrednosti enaka,
µ0( I / 2)
 (π/2), po smeri pa med seboj pravokotna, zato je
 2πa
 µ0I
B( P) = 2 ≅1,11mT.
 8a
2. V narisani legi je tuljavica v stabilni legi; njen lasten pretok se v tuljavici podpira s pretokom polja
 (1) (1)
tokovodnika. Delo zunanje sile za premik (ali zasuk) je enako Az = −Am = NI 2(φzač. −φkon.). V oklepaju
sta fluksa tokovodnika skozi tuljavico v začetni (narisani) in končni legi (po zasuku za 180 °). Ker pa
 (1) 2 2
je slednji do predznaka enak prvemu, je Az = 2NI2φzač. = 2µ0NI1 I2 r − r − ( d / 2) ≅ 3,77 µJ.
 ( )
3. V zanki se pojavi od nič različna vrednost inducirane napetosti v intervalih naraščanja ali padanja
fluksa, periodično. Absolutna vrednost inducirane napetosti v teh intervalih je 4 mV⋅s / 2 µs = 2 kV,
absolutna vrednost induciranega toka 2 kV / (2 kΩ) = 1 A in moč na levem uporu 500 Ω ⋅ (1 A)2 = 500
W. Ker je trajanje impulzov v periodi enako polovici periode, je poprečna moč 250 W, sproščena
toplota v eni minuti pa 15 k J.
4. Iz podatkov sledi: Ig = 1,3 mA, ω= 1 MHz, ωL = 40 Ω, ωC = 11 mS. Kazalec toka skozi tuljavo
oziroma njegovo amplitudo določa razmerje admitanc desne veje in celotnega bremena:
 1
 R+ jωL Ig 1,3 mA
IL = Ig = 2 = =2 mA.
 1 1−ωLC+ jωCR 1−0,44+ j0,33
 jωC+
 R+ jωL
Jalova ali reaktivna moč tuljave je ωL|IL|2/2 kar znese 80 µvar.
5. Zapišimo zančni enačbi in izrazimo kazalce tokov skozi bremena: R
 J  U  J   U  1
 3 R, −2R 1 12 1 1 3, 2 12
 = ⇒ = ,
         
−2 R, 3RJ2 U23 J2 5R2, 3U23 J1
 2R
 
 j120
 2
pri U12 =400 ⋅e V in U23 =400 V so
 2 2 2
J =3U /5R+2U /5R ⇒ I = J =4,48 A J2
 1 12 23 1 1 R
 2 2 2 3
J =2U /5R+3U /5R ⇒ I = −J =4,48 A
 2 12 23 3 2
 2 2 2
J J U U R ⇒ I J J
 1 − 2 =( 12 − 23)/5 2 = 2 − 1 =1,92 A
Delovne moči bremen (od vrha navzdol) so 448 W, 384 W in 448 W, celotna pa je 1280 W.
