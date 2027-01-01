## p1
OSNOVE ELEKTROTEHNIKE II (UN)
1. kolokvij, 22. 4. 2025
 1. Vodnik krožnega preseka in tračni vodnik širine 𝑠 = 5 cm
 tvorita dvovod s tokom 𝑖 = 30 A. Izračunajte absolutno
 vrednost magnetne sile na trak na dolžini 𝑙 = 20 m.
 2. Izračunajte velikost vektorja gostote magnetnega pretoka v točki
 T. Po vodniku na skici teče tok 𝐼 = 2 A, polmer 𝑎 = 3 cm.
 3. Koliko dela opravi zunanja sila, da premakne zanko iz
 začetne lege, podane na skici, v daljavo, kjer je magnetno
 polje zanemarljivo. (𝐼z = 2 A, 𝐼 = 5 A, 𝑎 = 3 cm, 𝑏 = 4 cm,
 𝑙 = 12 cm in 𝛼 = 45°)
 4. Ravnina x-z predstavlja mejo med dvema linearnima
 feromagnetnima snovema. Določite 𝐇𝟏, 𝐁𝟐, 𝜇r1in 𝜇r2, če je na meji
 med snovema tokovna obloga 𝐊 = (−8, 0, 10) A/m,
 𝐁𝟏 = (10, 3, 6) ⋅ 10−4 T, za magnetno poljsko jakost pa poznamo
 vrednosti komponent 𝐻1𝑧 = 12 A/m in 𝐻2𝑦 = 24 A/m.
 5. V zračni reži jedra iz linearnega feromagnetika smo
 izmerili 𝐵 = 0,6 T. Na jedru je navita tuljava s 2500
 ovoji in tokom 𝐼 = 2 A. Kakšna je absolutna vrednost
 vektorja magnetizacije v jedru? Stresanje zanemarimo.
 (𝑙s = 0,5 m, 𝛿 = 1 mm, 𝑆 = 9 cm2)
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
1. kolokvij, 22. 4. 2025, rešitve
1. Absolutna vrednost magnetne sile na trak diferencialne širine d𝑥, ki ga povzroča polje
 levega vodnika in iz tega izračunana skupna sila sta:
 2𝑠
 d𝑥
 d𝐹m = 𝜇0𝑖 ⁄ )d𝑥 in 𝐹m = 𝜇0𝑙𝑖2 = 𝜇0𝑙𝑖2
 2π𝑥 𝑙(𝑖𝑠 2π𝑠 ∫ 𝑥 2π𝑠 ln 2 = 49,9 mN.
 𝑠
2. Za izračun gostote magnetnega pretoka uporabimo superpozicijo in podano strukturo
 razdelimo na tri četrtine krožne zanke in dva poltraka. Tok skozi vsakega od odsekov
 povzroča magnetno polje v isto smer, zato njihove prispevke seštejemo.
 𝜇0𝐼 𝑎2 𝜇0𝐼
 𝐵k = 3
 4 2 (𝑎2 + 0)3/2 = 38 𝑎
 𝐵p = 𝜇0𝐼
 4π𝑎 (cos 0 −cos 90°) = 4𝜇π0𝑎𝐼
 𝜇0𝐼
 𝐵= 𝐵k + 2𝐵p = 3
 8 𝑎 + 2𝜇π0𝑎𝐼= 44,7 μT.
3. Za izračun magnetnega pretoka razdelimo zanko na kvadrat s stranico dolžine d in dva
 enakokraka pravokotna trikotnika.
 𝑑= 𝑙 −2𝑏 tan 𝛼 = 4 cm; tan 𝛼 = tan 45° = 1
 Magnetni pretok skozi kvadratno zanko je:
 𝜙zk = 𝜇0𝐼𝑑 = 33,89 nWb
 2π ln 𝑎 +𝑎 𝑏
 Magnetni pretok skozi trikotno zanko pa izpeljemo:
 𝑎+𝑏 𝑎+𝑏 𝑎+𝑏
 𝜇0𝐼 𝑎
 = ∫ (𝑥− 𝑎) tan 𝛼d𝑥 = 𝜇0𝐼 1 d𝑥− ∫ ) =
 𝜙zt = ∫𝐵d𝑎
 𝑎 2π𝑥 2π (∫𝑎 𝑎 𝑥d𝑥
 𝒜
 = 𝜇0𝐼 ) = 14,58 nWb
 𝑎 − 𝑎ln 𝑥 | 𝑎+𝑎𝑏) = 𝜇0𝐼
 2π (𝑥 | 𝑎+𝑏 2π (𝑏 − 𝑎ln 𝑎+𝑎 𝑏
 𝜙z = 𝜙zk + 2𝜙zt = 63,05 nWb
 Izračunane vrednosti vstavimo v enačbo za delo zunanje sile pri premiku zanke:
 𝐴z = −𝐴m = 𝐼z(𝜙z − 𝜙k) = 126,1 nJ.
4. Obe relativni permeabilnosti izračunamo iz zveze med gostoto magnetnega pretoka in
 magnetno poljsko jakostjo pri linearnih magnetikih. Za to zadošča že ena od komponent, pri
 določanju permeabilnosti drugega materiala pa se naslonimo na komponento vektorja B
 polja v smeri normale, ker vemo, da se ta pri prehodu meje ohranja.
 𝐵1𝑧
 𝜇r1 = ≐40
 𝜇0𝐻1𝑧
 𝐵2𝑦
 ≐10
 𝐵1n = 𝐵2n → 𝐵1𝑦= 𝐵2𝑦, 𝜇r2 =
 𝜇0𝐻2𝑦
## p3
𝐻1 = ( 𝐵1𝑥 , 𝐵1𝑦 , 𝐻1𝑧) ≐ (20, 6, 12) A/m
 𝜇r1𝜇0 𝜇r1𝜇0
Tangencialna komponenta vektorjev 𝐇 se razlikuje za tokovo oblogo:
 𝐻2𝑥 = 𝐻1𝑥 − 𝐾𝑧 = 10 A/m, 𝐻2𝑧 = 𝐻1𝑧 + 𝐾𝑥 = 4 A/m
 𝐵2 = (𝜇r2𝜇0𝐻2𝑥, 𝐵1𝑦, 𝜇r2𝜇0𝐻2𝑧) ≐ (125, 300, 50) μT.
5. Iz nadomestnega magnetnega vezja dane strukture izhaja, da gre za zaporedno vezavo
vira magnetne napetosti in dveh magnetnih uporov. Magnetni pretok v vseh elementih vezja
je enak. Pri zanemarljivem stresanju in nespremenljivem prerezu je tudi vektor B v zračni
reži enak kot v jedru.
 𝜙1 = 𝜙0 → 𝐵1𝐴 = 𝐵0𝐴 → 𝐵1 = 𝐵0 = 𝐵
Nato iz Amperovega zakona
 ∮𝐇 ⋅ d𝐥 = ∫𝐉 ⋅ da,
 ℒ 𝒜
ki ga ob upoštevanju približno homogenega polja v jedru in povezave med B in H,
poenostavimo na zapis, iz katerega izrazimo 𝐻1 v jedru. Z njim in z 𝐵1 izračunamo velikost
vektorja magnetizacije.
 𝑁𝐼− 𝐵𝛿
 𝜇0
 = 9045,1 A/m
 𝐻1𝑙s + 𝐻0𝛿 = 𝑁𝐼 → 𝐻1𝑙s + 𝐵 𝛿 = 𝑁𝐼 → 𝐻1 =
 𝜇0 𝑙s
 𝐻1 = 𝐵1 − 𝑀 => 𝑀 = 𝐵1 − 𝐻1 = 𝐵 − 𝐻1 = 468,4 kA/m.
 𝜇0 𝜇0 𝜇0
