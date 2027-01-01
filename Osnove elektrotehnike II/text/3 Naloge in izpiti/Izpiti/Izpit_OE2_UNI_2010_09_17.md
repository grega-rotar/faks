## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 17. september 2010
 Y I
 1. Dvovod dolžine l oblikujeta vodnik krožnega prereza in tanek
 tračni vodnik. Izračunajte vektor magnetne sile na tračni vodnik.
 a
 (I = 400 A, a = 5 cm, l = 100 m) I
 X
 a
 a
 2. Zračna toroidna tuljava s 300 ovoji ima notranji polmer 20 cm in kvadraten presek s
 stranico 10 cm. Izračunajte magnetni pretok v tuljavi pri toku 100 A in njeno
 induktivnost.
 3. Krožna zanka ima premer 50 cm in vodi tok 30 A. Zanka leži v homogenem
 magnetnem polju gostote 200 mT in je v stabilni legi. Kolikšno delo opravi zunanja
 sila, da normalo zanke odkloni od smeri polja za 60°?
 4. Generator vzbuja sestavljeno breme z ig = 2,6 cos(106 t / s) mA;
 L
 R = 30 Ω, L = 40 μH in C = 11 nF. Izračunajte delovno moč
 ig
 upora.
 C
 R
 5. Peč ima tri grela z upornostmi R = 50 Ω vezana v zvezdo brez povratnega vodnika in
 priključena na sistem medfaznih napetosti 3 × 400 Vef.. Za koliko vatov se zmanjša
 moč peči, če v enem od faznih vodnikov pregori varovalka?
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 17. september, rešitve
1. Absolutna vrednost odbojne sile dFm na trak širine dy in njeni
 Y
komponenti so: a
 I
 2
 dFm
 I μ0I μ0I l dy a y
dFm = l dy⋅ = ⇒ dFmx = dFm , dFmy = dFm .
 dy dFmy
 2a 2πp 4πap p p
 p dFmx
 I
Silo na celoten trak dobimo z integracijo sil dFm. Zaradi lihosti in y
simetrije je integral sil dFmy enak nič. Preostane: a
 X
 a a 2 a 2 a
 μ0I l dy μ0I l⎡ y⎤
Fmx = dFmx =2 dFmx = 2 2 = arctan ⇒
 ∫ ∫ ∫ ⎢ ⎥
 −a 0 2π 0a + y 2πa ⎣ a⎦0
 2
 μ0I l −a
Fmx = ≅50,3 N.
 8a
 μ0NI
2. Gostoto magnetnega pretoka v toroidni tuljavi določa izraz Bϕ( r)= , magnetni
 2πr
pretok pa njegov integral po prerezu širine p = 10 cm med radijema r1 = 20 cm in r2 = 30 cm
 r2 r2
 μ0INp dr μ0NIp r2
φ= Bϕp dr = = ln ≅243 μWb. Induktivnost je:
 ∫r1 ∫r1
 2π r 2π r1
L=ψ/I = Nφ/I ≅730 μΗ.
3. Pri zasuku zanke za 60° se magnetni pretok skozi njo spremeni za
 2 2
Δφ= (πd / 4) B(1− cos60°) = B πd /8, pri tem opravljeno delo zunanje sile pa je
A= I Δφ≅0,59 J.
4. Iz podatkov sledi: Ig = 2,6 mA, ω= 1 MHz, ωL = 40 Ω, ωC = 11 mS. Kazalec toka skozi
upor oziroma njegovo amplitudo določa razmerje admitanc desne veje in celotnega bremena:
 1
 R+ jωL Ig 2,6 mA
IR = Ig = = =4 mA.
 2
 1 1−ωLC+ jωCR 1−0,44+ j0,33
 jωC+
 R+ jωL
Delovna ali aktivna moč upora je R|IR|2/2 kar znese 240 μW.
 2
5. Prvotna moč peči je P1 =3(Um-f / 3) /R =3,2kW,po prekinitvi enega od faznih vodnikov
 2
pa je moč P2 =U R=1,6 kW. Zmanjšanje moči je polovično:P1 −P2 =1,6 kW.
 m-f / 2
