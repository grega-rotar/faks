## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 1. 9. 2022
 1. V koordinatnem izhodišču se nahaja tokov
 element 𝐼𝛿𝒍 = (0, 1, 0) Am. Izračunajte vektor
 gostote magnetnega pretoka v točki 𝑇(4,3,0) m,
 ki ga tokov element povzroča.
 2. Ravnina, podana z enačbo 𝑦 = 0, je meja dveh
 materialov relativnih permeabilnosti 𝜇r1 = 6 za
 𝑦 < 0 ter 𝜇r2 = 3 za 𝑦 > 0. V območju 𝑦 < 0 je
 𝑯 = (50, 100, 50) A/m. Na meji ni tokove
 obloge. Izračunajte vektor gostote magnetnega
 pretoka v prostoru 𝑦 > 0.
 3. Dva prevodna diska polmerov 𝜌1 = 𝑎 = 1 m in
 𝑎
 𝜌2 = 2 sta položena drug ob drugega v isto
 ravnino tako, da se brez drsenja dotikata. Vsak
 okoli svoje osi se vrtita v homogenem magnetnem
 polju jakosti 𝐵 = 0,5 T, ki vpada pravokotno na
 ravnino diskov. Večji disk se vrti s hitrostjo 𝑛1 =
 50 vrtljajev na minuto. Izračunajte inducirano
 napetost med osema diskov.
 4. Tristebrno linearno jedro ovijemo s tokovno
 pentljo (s števili ovojev 2:3:1). Določite razmerja
 𝜙1: 𝜙2: 𝜙3, če je magnetna upornost zunanjih
 stebrov petkrat večja od magnetne upornosti
 srednje magnetne poti.
 5. V vezju sta napetosti neodvisnih virov 𝑈1 = 12 V
 π
 in 𝑢2(𝑡) = 10 cos(𝜔𝑡 +
 2) V, krožna frekvenca
 𝜔 = 300 Hz. Določite delovno moč, ki se sprošča
 v vezju.
Rezultati bodo objavljeni v sistemu Studis
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 1. 9. 2022, rešitve
 1. Uporabimo Biot-Savartov zakon, za katerega potrebujemo krajevni vektor od tokovega elementa do
 točke:
 𝑹= (4,3,0) m
 𝛿𝑩 = 𝜇0 = −3,2𝒆𝑧 nT
 4𝜋 ⋅𝐼𝛿𝒍𝑅×3 𝑹
 2. Ohranja se normalna komponenta 𝑩:
 𝑯𝑦1μ0𝜇r1
 𝑩𝑛: 𝑩𝑦1 = 𝑩𝑦2 = 𝑯𝑦1μ0𝜇r1 = 𝑯𝑦2μ0𝜇r2 → 𝑯𝑦2 = = 200𝒆𝑦 A/m
 μ0𝜇r2
 Ohranja se tangencialna komponenta 𝑯:
 𝑯𝑡: 𝑯𝑥1 = 𝑯𝑥2, 𝑯𝑧1 = 𝑯𝑧2 → 𝑯𝑥2 = 50𝒆𝑥 A/m, 𝑯𝑦2 = 50𝒆𝑦 A/m
 𝑯2 = (50,200,50) A/m, 𝑩2 = 𝑯2μo𝜇r2 = (188,754,188) μT
 50 100
 3. Če se večji disk vrti s frekvenco 𝑓1 = 60 vrtljajev na sekundo se desni vrti s frekvenco 𝑓2 = 2𝑓1 = 60
 vrtljajev na sekundo v obratni smeri od levega.
 V disku 1 se med osjo in obodom diska inducira napetost (glej Faradayev generator) 𝑈1 = π𝑓1𝐵𝑎2, v
 2
 𝑎 1
 disku 2 se med osjo in obodom inducira napetost 𝑈2 = −π𝑓2𝐵( = −
 2) 2 π𝑓1𝐵𝑎2.
 3
 Napetost med osema 𝑈 = 𝑈1 −𝑈2 =
 2 π𝑓1𝐵𝑎2 = 1,96 V.
 4. Narišemo magnetno vezje z magnetnimi vzbujanji v posameznih stebrih/vejah in upoštevamo 𝑅2 = 𝑅
 in 𝑅1 = 𝑅3 = 5𝑅.
 S Θ označimo razliko med magnetnima potencialoma v zgornjem in spodnjem spojišču in privzamemo
 𝑉𝐵= 0, torej Θ = 𝑉𝐴 −𝑉𝐵 = 𝑉𝐴.
 Nadalje zapišimo posamezne magnetne pretoke kot 𝜙𝑖 = Θ𝑖/𝑅𝑖
 −Θ − 2𝐼g
 𝜙1 =
 5𝑅
 −Θ + 3𝐼g
 𝜙2 =
 𝑅
 −Θ − 𝐼g
 𝜙3 =
 5𝑅
 Izraze za posamezne magnetne pretoke vstavimo v Kirchhoffovo enačbo
 −Θ−2𝐼g −Θ+3𝐼g −Θ−𝐼g 12
 𝜙1 + ϕ2 + ϕ3 = + + = 0 in izrazimo Θ =
 5𝑅 𝑅 5𝑅 7 𝐼g.
 Pridobljeni izraz za magnetno napetost med spojiščema vstavimo v enačbe za magnetne pretoke in
 dobimo sledeče vrednosti:
Rezultati bodo objavljeni v sistemu Studis
## p3
26
 7 𝐼g
 𝜙1 = −
 5𝑅
 45
 7 𝐼g
 𝜙2 =
 5𝑅
 19
 7 𝐼g
 𝜙3 = −
 5𝑅
 Posledično velja razmerje 𝜙1: 𝜙2: 𝜙3 = −26: 45: −19.
 5. Maksimalni tok skozi upor izračunamo z metodo superpozicije. Ločeno obravnavamo enosmerni vir
 𝑈1in izmenični vir 𝑢2(𝑡).
 Pri obravnavi enosmernega vira plošči kondenzatorja predstavljata odprti sponki, medtem ko tuljavi
 predstavljata kratek stik. Zato je delovna moč zaradi enosmernega vira enaka
 𝑈12
 𝑃−=
 𝑅= 16 W
 Pri obravnavi izmeničnega vira je potrebno izračunati impedanco vezja
 𝑍= 𝑍𝑅 + 𝑍𝐿 ⋅𝑍𝐶 = 9 Ω + j14 Ω ⋅ (−j14 Ω) = 9 Ω − j∞ Ω
 𝑍𝐿 + 𝑍𝐶 j14 Ω − j14 Ω
 2
 𝑆= 𝑈2
 𝑍 = 0. → 𝑃~ = 0 W
 Ker je impedanca neskončna je tok zaradi izmeničnega vira enak 0, posledično se ne troši dodatna moč.
 Moč ki se troši na vezju je torej enaka moči zaradi enosmernega vira 𝑈1.
 𝑃= 𝑃− + 𝑃~ = 16 W + 0 W = 16 W
Rezultati bodo objavljeni v sistemu Studis
