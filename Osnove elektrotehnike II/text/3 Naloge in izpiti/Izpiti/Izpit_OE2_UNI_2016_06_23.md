## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
kolokvij in izpit, 23. junij 2016
1. Simetriˇcen bakren dvovod medosne razdalje d = 20 mm in polmera d
vodnikov a = 5 mm vodi tok I = 60 A. Kolikˇsen je magnetni ﬂuks na a a
dolˇzinski meter dvovoda med toˇckama T1 in T2?
 T1 T2
 I I
2. Na jedru iz litega ˇzeleza, preseka S = 3 cm2 in srednje dolˇzine ma- l
gnetne poti l = 10 cm, z reˇzo ˇsirine δ = 1 mm, je navitje z N = 1000
 I
ovoji in tokom I = 1,6 A. Kolikˇsna je gostota magnetnega pretoka v
zraˇcni reˇzi? Stresanje polja ob reˇzi je zanemarljivo. Magnetilna krivu- N δ
lja za lito ˇzelezo je podana na hrbtni strani lista.
 S
3. Pravokotni okvir (a = 10 cm in b = 6 cm) enakomerno rotira s a
frekvenco f = 5 Hz okrog svoje osi v homogenem magnetnem polju
gostote B = 0,2 T, ki z osjo okvirja oklepa kot α = 60◦. Elektriˇcna B
upornost okvirja je R = 1 Ω. Samoindukcijo zanemarite. Kolikˇsna α
 b
je povpreˇcna moˇc Joulskih izgub v okvirju? f
4. Tokovna zanka s harmoniˇcnim tokom i(t) = I0 cos(ωt), I0 = 4 A in ω = 400 rad/s, ima induktivnost
L = 500 µH. Doloˇcite povpreˇcno energijo, akumulirano v magnetnem polju zanke.
5. Induktivno breme (npr. elektromotor) prikljuˇcimo na harmoniˇcni vir efektivne vrednosti napetosti
Uef. = 230 V ter frekvence f = 50 Hz. Delovna moˇc bremena je P = 4,6 kW, faktor delavnosti toka pa
cos ϕ = 0,8. Za koliko se zmanjˇsa efektivna vrednost toka iz vira, ˇce bremenu popolnoma kompenzi-
ramo jalovo moˇc?
Ocene bodo objavljene na Sˇtudijskem informacijskem sistemu: https://studij.fe.uni-lj.si/.
Reˇsitve nalog bodo objavljene na spletni uˇcilnici FE E-CHO: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
kolokvij in izpit, 23. junij 2016, reˇsitve
1. Ker ne ena ne druga toˇcka nista znotraj vodnikov, lahko pri prispevkih tokov obeh vodnikov
uporabimo formulo za pretok skozi pravokotnik ob tokovni premici:
 φ
 + µ0I = µ0I ∼= 32,5 µWb/m .
 l = µ20πI ln d +a a 2π ln d −a a 2π ln d2 a−2a2
 B/T
2. Gostota B v jedru in gostota B0 v reˇzi sta pri zane-
 2,0
marljivem stresanju polja enaki, slednja pa je zaradi li-
 II
 1,8
nearnosti zraka sorazmerna poljski jakosti v reˇzi: B =
B0 = µ0H0. To enaˇcbo upoˇstevajmo v Amp`erovem 1,6
zakonu pri srednji poti vzdolˇz jedra: Hl + H0δ =
 1,4 I
Hl + Bδ/µ0 = NI, kjer je H poljska jakost v jedru.
 1,2
Dobili smo linearno zvezo med jakostjo in gostoto v
 II
 1,0
jedru oz. eno enaˇcbo z dvema neznankama. Druga
 0,9
 0,8
potrebna enaˇcba je podana graﬁˇcno in sicer kot ma-
gnetilna krivulja za lito ˇzelezo. Zgoraj omenjeno li- 0,6
 I
nearno zvezo vriˇsemo kot premico v magnetilno kri-
 0,4
vuljo npr. tako, da doloˇcimo njeni preseˇciˇsˇci z ordi-
 0,2 lito elezo
natno in abscisno osjo: B|H=0 = µ0NI/δ ∼= 2 T in lito jeklo
H|B=0 = N I/l = 16 kA/m. Iz preseˇciˇsˇca te premice z 0 I 0,2 0,4 0,6 0,8 1,0 1,2 1,4 1,6 1,8 2,0 H/(kA/m)
 II 2 4 6 8 10 12 14 16 18 20
magnetilno krivuljo odˇcitamo iskano gostoto magne-
tnega pretoka: B ∼= 0,9 T .
3. Magnetni pretok skozi okvir je zaradi enakomernega vrtenja harmoniˇcen in k njemu prispeva le
komponenta gostote pretoka pravokotna na os okvirja: φ(t) = (B sin α)(ab) cos(ωt), kjer je ω = 2πf
kroˇzna frekvenca. Tudi inducirana napetost vzdolˇz okvirja je harmoniˇcna: uind.(t) = −dφ/dt =
abBω sin α sin(ωt). Moˇc Joulskih izgub v okvirju je sorazmerna kvadratu te harmoniˇcne napetosti,
p(t) = u2ind.(t)/R, pa je njeno popreˇcje enako polovici amplitude: P = (abBω sin α)2/(2R) ∼= 533 µW .
4. Trenutna energija akumulirana v magnetnem polju zanke je podana z enaˇcbo Wm(t) = Li2(t)/2.
Zaradi harmoniˇcnega toka se ta energija spreminja s kvadratom harmoniˇcne funkcije ˇcasa. Njeno
popreˇcje je zato enako polovici amplitude: Wm, sr. = LI02/4 = 2 mJ .
5. Iz faktorja delavnosti in delovne moˇci lahko doloˇcimo navidezno moˇc, S = P/ cos ϕ = 5,75 kVA,
iz te pa sledi tok iz vira pred kompenzacijo, Ief. = S/Uef. = 25 A. Pri popolni kompenzaciji jalove
moˇci se navidezna zmanjˇsa na vrednost delovne, S′ = P, tok iz vira pa se zmanjˇsa na vrednost
I′
 ef. = S′/Uef. = 20 A. Tok se torej zmanjˇsa za ∆Ief. = Ief. − Ie′f. = 5 A .
