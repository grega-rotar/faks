## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 22. september 2009
 T
 1. Nemagnetna vodnika polmera r = 1 cm in medosne razdalje r
 r
 d = 4 cm vodita tok I = 200 A. Izračunajte absolutno
 vrednost vektorja magnetne poljske jakosti H v točki T. I I
 d
 2. Feromagnetno jedro iz litega jekla ima presek S = 2 cm2, srednjo I l
 dolžino magnetne poti l = 12 cm in zračno režo dolžine δ= 1 mm.
 Na jedru je navitje z N = 240 ovoji. V reži je gostota magnetnega δ
 N
 pretoka B = 1,5 T. Stresanje magnetnega polja ob reži je
 zanemarljivo. Določite tok I skozi navitje.
 S
 f(t)
 3. Feromagnetni steber s pretokom
 φ(t) objema zanka z uporom 4 mVs
 R
 upornosti R = 200 Ω. Koliko
 5 7
 toplote se sprosti v uporu v eni
 f(t) t
 1 3 9 ms
 uri? Pojav samoindukcije je
 zanemarljiv. -4 mVs
 4. Vir vzbuja sestavljeno breme s tokom ig = 1,3 cos(103 t / s) A; L
 R = 30 Ω, L = 40 mH in C = 11 μF. Izračunajte poprečno ig
 vrednost magnetne energije v tuljavi. C
 R
 L R
 I1
 5. Trifazno breme je priključeno na simetričen trifazni
 sistem efektivne vrednosti fazne napetosti Uf = 230 V
 M
 in frekvence 50 Hz. Upornosti so R = 50 Ω, lastne L R
 I2
 induktivnosti so L = 30 mH in absolutne vrednosti
 medsebojnih induktivnosti so M = 15 mH. Pri tako M
 M
 označenih tokih so vse medsebojne induktivnosti L R
 I3
 negativne. Izračunajte jalovo moč tega trifaznega
 bremena.
Rešitve bodo objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 22. september 2009, rešitve
1. Če os X usmerimo v desno in os Y navzgor, sta komponenti vektorja gostote H v točki T sledeči:
 I Ir Id
H x(T)= − in Hy(T) = − .
 2 2 2 2
 2πr 2π d +r 2π d +r
 ( ) ( )
Od tu sledi absolutna vrednost:
 2 2 I d
H = Hx +Hy = ≅3,09 kA/m.
 2 2
 2πr
 d +r
2. Iz magnetilne krivulje (neprekinjena II) na desnem diagramu odčitamo pri gostoti
B =1,5 Tmagnetno poljsko jakost H =3 kA/m. V duhu magnetnega Kirchhoffovega zakona je
 Hl+Bδ /μ0
Θ= NI =Hl+Bδ /μ0. Od tu je I = ≅6,47 A.
 N
3. V zanki se napetost inducira le v intervalih spreminjanja magnetnega pretoka. Vrednost te napetosti
je ± 8 mV⋅s / 2 ms = ± 4 V; moč na uporu je takrat (4 V)2 / (200 Ω) = 80 mW. Ker je trajanje impulzov
v eni periodi enako polovici periode, je poprečna moč 40 mW, sproščena toplota v eni uri pa144 J.
4. Iz podatkov sledi: Ig = 1,3 A, ω= 1 kHz, ωL = 40 Ω, ωC = 11 mS. Amplitudo toka skozi tuljavo
določa tokovno delilno razmerje:
 1
 R+ jωL Ig 1,3 A
IL = Ig = = =2 A.
 2
 1 1−ωLC+ jωCR 1−0,44+ j0,33
 jωC+
 R+ jωL
 1 1 2
Poprečna magnetna energija je enaka polovici maksimalne, kar znese: We = L IL = 40 mJ.
 2(2 )
5. Ker je trifazno breme simetrično in je simetričen tudi sistem napetosti, je vozlišče vej na potencialu
nič voltov. Za prvo vejo zapišemo napetostno enačbo, −U1 + RI1 + jωLI1 −jωM I2 − jωM I3 =0, in v
njej upoštevamo še vozliščno, I1 +I2 +I3 =0, pa dobimo: −U1 +(R+ jω(L+M )I1 =0. Jalova moč
 * 2
 * ⎛ U U ⎞ 3ω(L+M )U
 1 1 f
trifaznega bremena je Q =3Im U 1I1 =3Im⎜ ⎟= ≅831 var.
 ( ) ⎜ ⎟ 2 2
 R− jω(L+M) R + ω(L+M)
 ⎝ ⎠ ( )
