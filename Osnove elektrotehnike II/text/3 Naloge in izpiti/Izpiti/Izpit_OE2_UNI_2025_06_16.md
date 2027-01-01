## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 16. 6. 2025
1. Izračunajte magnetni pretok skozi trapezno ploskev,
 ki jo določajo izmere 𝑎 = 4 dm, 𝑏 = 5 dm in 𝑐 = 9 dm,
 in katere vrh se dotika dolge žice s tokom 𝑖 = 12 A.
2. Tristebrno jedro iz
 transformatorske pločevine z
 dano magnetilno krivuljo ima
 navitje s 400 ovoji na
 srednjem stebru. V njem je
 gostota magnetnega pretoka
 1,75 T. Dolžine: 𝑙2 = 3𝑙1 =
 30 cm. Kolikšen je tok v
 navitju?
3. Tuljava pravokotnega preseka 𝐴 = 3 · 10−4 m2 z 𝑁 = 400 ovoji
 se enakomerno vrti v homogenem magnetnem polju gostote
 𝐵= 400 mT s frekvenco 𝑓 = 50 Hz. Koliko toplote se sprosti v
 času 𝑡 = 1 s na uporu upornosti 𝑅 = 10 Ω priključenem na
 tuljavo, če sta upornost tuljave in samoindukcija zanemarljivi?
4. Stikalo v vezju je bilo dalj časa (Δ𝑡 ≫ 5𝑅1𝐶) v položaju
 »1«. Ob času 𝑡0 začetka opazovanja ga prestavimo v
 položaj »2«. Koliko toplote se sprosti na uporu 𝑅2 med
 prehodnim pojavom? Podatki: 𝑈g = 12 V, 𝑅1 =
 12 Ω, 𝑅2 = 1 kΩ, 𝐶 = 1000 μF.
5. Upor, tuljavo in kondenzator vežemo vzporedno,
 določite frekvenco napetostnega vira, pri kateri bo
 vezje v resonanci. 𝑅 = 20 Ω, 𝐿 = 0,1 H, 𝐶 = 50 μF,
 𝑢g(𝑡) = 230 cos(𝜔𝑡) V.
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 16. 6. 2025, rešitve
1. Trapez predstavimo kot niz trakov diferencialne širine d𝑟, ki ležijo vzdolž žice. Dolžine
 trakov so različne in sledijo razmerju (𝑎 + 𝑏): 𝑐= 𝑟: 𝑙(𝑟) oziroma formuli 𝑙(𝑟) = 𝑐𝑟⁄(𝑎 + 𝑏).
 Pretoka skozi splošen trak ploščine 𝑙(𝑟)d𝑟 in trapez sta:
 𝜇0𝑖𝑐
 d𝜙= 𝜇0𝑖
 2π𝑟𝑙(𝑟)d𝑟 = 2π(𝑎 + 𝑏) d𝑟,
 𝑎+𝑏 𝑎+𝑏
 𝜇0𝑖𝑐 𝜇0𝑖𝑐 𝜇0𝑖𝑏𝑐
 𝜙 = ∫ = d𝑟 =
 𝑎 2π(𝑎 + 𝑏) d𝑟 2π(𝑎 + 𝑏) ∫𝑎 2π(𝑎 + 𝑏) = 1,2 μWb.
2. Izhajamo iz nadomestnega magnetnega vezja in dobimo magnetno napetost na navitju 𝛩g =
 𝑁𝐼 in magnetno napetost na posameznih stebrih 𝛩1 = 𝐻1𝐼1, 𝛩2 = 𝐻2𝐼2. Lahko zapišemo
 enačbo za napetost v eni od zank:
 𝑁𝐼 = 𝐻1𝑙1 + 𝐻2𝑙2
 Magnetni pretok se po jedru zaključuje in zaradi simetrije stranskih stebrov (enake
 magnetne upornosti) vemo, da se pretok, ki ga tok v navitju ustvari v srednjem jedru,
 enakomerno razdeli oba med stranska jedra torej:
 𝜙1 = 𝜙2 + 𝜙2 = 2𝜙2 => 𝐵1𝐴 = 2𝐵2𝐴 => 𝐵2 = 𝐵1
 2 = 0,875 T
 Jedro ni narejeno iz linearnega feromagnetika, zato vrednosti magnetne poljske jakosti
 pridobimo iz magnetilne krivulje z znanim vrednostmi gostot magnetnega pretoka.
 Razberemo: 𝐵1 = 1,75 T => 𝐻1 ≐ 6 kA/m in 𝐵2 = 0,875 T => 𝐻2 ≐ 2,5 kA/m. Sedaj lahko
 izračunamo:
 𝐼= 𝐻1𝑙1 + 𝐻2𝑙2 ≐ 3,4 A.
 𝑁
3. Ker se zanka enakomerno vrti v homogenem magnetnem polju, se magnetni pretok v njej
 spreminja po funkciji:
 𝜙 = 𝐵𝐴 cos(𝜔𝑡) ; 𝜔 = 2π𝑓 = 100π
 Sprememba magnetnega pretoka nam v zanki inducira napetost:
 𝑢i = −d𝜓 = 𝑁𝜔𝐵𝐴sin(𝜔𝑡) = 𝑈m sin(𝜔𝑡)
 d𝑡= −𝑁dd𝑡𝜙
 Imamo vzporedno vezana idealni vir harmonične napetosti (zanko) in upor ter znamo
 izračunati energijo, ki se troši na uporu kot toplota. Ker je čas sproščanja toplote večkratnik
 (ali veliko večji) od časa periode lahko za izračun moči uporabimo kar efektivno vrednost
 napetosti.
 2
 𝑃= 𝑈ef𝐼ef = 𝑈ef
 𝑅 = 𝑈2𝑅m2= (𝑁𝜔2𝐵𝑅𝐴)2
 𝑡
 𝑄= ∫ 𝑃d𝑡 = 𝑃𝑡 = (𝑁𝜔𝐵𝐴)2 𝑡= 11,4 J.
 0 2𝑅
## p3
4. Med prehodnim pojavom se kondenzator sprazni preko upora. Kar pomeni, da se je
 energija, ki je bila spravljena v kondenzatorju, na uporu pretvorila v toploto in zapustila
 vezje. Torej lahko rečemo:
 𝑄= 𝑊𝐶 = 1 2(𝑡0)
 2 𝐶𝑢𝐶
 Ker je prehodni pojav ob preklopu stikala v položaj »1« že izzvenel, vzamemo za napetost
 kondenzatorja kar napetost vira:
 𝑢𝐶(𝑡0) = 𝑈g
 𝑄= 1 = 72 mJ.
 2 𝐶𝑈g2 = 1000 μF2⋅ (12 V)2
5. Vezje je v resonanci, ko navzven deluje kot povsem ohmsko breme. Popolnoma ohmsko
 breme pa ima imaginarno komponento admitance ali impedance enako nič. Ker imamo v
 vezju vzporedno vezavo elementov, bomo računali z admitancami.
 𝑌= 𝑌𝐶||𝑌𝐿||𝑌𝑅 = 𝑌𝐶 + 𝑌𝐿+ 𝑌𝑅 = j𝜔𝐶 + 1
 j𝜔𝐿 + 𝑅= 𝑅 + j (𝜔𝐶− 𝜔1𝐿)
 Im{𝑌} = 𝜔𝐶− 1
 𝜔𝐿= 0 => 𝜔2 = 𝐿1𝐶 => 𝜔 = √𝐿1𝐶 = 447,2
 √1
 𝐿𝐶
 𝜔 = 2π𝑓 => 𝑓 = 𝜔
 2π = 2π = 71,2 Hz.
