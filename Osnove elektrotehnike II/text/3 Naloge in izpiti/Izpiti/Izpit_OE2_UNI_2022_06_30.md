## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 30. 6. 2022
 1. Določite vektor gostote magnetnega pretoka v
 točki 𝑇.
 𝐼 = 1 A, 𝑎 = 1 cm
 2. Okrogel vodnik polmera 𝑟 = 2 mm je sestavljen
 iz okroglega jedra iz zlata polmera 𝑟Au = 1 mm s
 specifično prevodnostjo 𝛾Au = 41 ⋅ 106 S/m in
 bakrenega plašča s specifično prevodnostjo 𝛾Cu =
 57 ⋅ 106 S/m. V vodniku je tok 𝐼 = 1 A.
 Izračunajte absolutno vrednost gostote
 magnetnega pretoka na meji med zlatom in
 bakrom. Privzemite, da je tokova gostota znotraj
 posameznega materiala homogena.
 3. Feromagnetno jedro srednje dolžine 𝑙s = 40 cm,
 preseka 𝑆 = 20 cm2 z zračno režo dolžine
 𝛿 = 1 mm magnetimo do gostote 𝐵0 = 1 T.
 Magnetilna krivulja je podana z izrazom
 A
 𝐻 = 𝑘𝐵2, 𝑘 = 500
 mT2.
 Kolikšen je energijski vložek v magnetenje?
 4. Ob času 𝑡 = 0 izključimo stikalo. Koliko energije
 se sprosti na uporu v 10 sekundah po izklopu
 stikala?
 𝑈g = 100 V, R = 1000 Ω, 𝐶 = 10 mF
 5. Izračunajte delovno moč generatorja v vezju.
 𝑈 = j10 V, 𝑅 = 1 Ω, 𝐿 = 10 mH,
 𝐶 = 10 mF, 𝜔 = 100 s−1
Rezultati bodo objavljeni v sistemu Studis
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 30. 6. 2022, rešitve
 1. Polje izračunamo tako, da ločeno obravnavamo zgornji in spodnji tokov poltrak, ter tokovo taljico, ki
 ju povezuje.
 Zgornji poltrak:
 𝑩1 = μ0(−𝐼) (cos 0 − cos 3π
 4π𝜌 4 ) 𝒆𝝋 = 4μπ0𝐼𝑎 (1 + √22) 𝒆𝑧
 Daljica:
 𝑩2 = μ0(−𝐼)(cos π
 4π𝜌 4 − cos 34π) 𝒆𝝋 = 4μπ0𝐼𝑎 √2𝒆𝑧
 Spodnji poltrak:
 𝑩3 = μ0𝐼
 4π𝜌 (cos 2π − cos 54π) 𝒆𝝋 = 4μπ0𝐼𝑎 (1 + √22) 𝒆𝑧
 𝑩 = 𝑩1 + 𝑩2 + 𝑩3 = μ0𝐼
 2π𝑎(1 + √2)𝒆𝑧 = 48,3𝒆𝑧 μT
 𝛾𝐴
 2. Vodnik obravnavamo kot vzporedno vezana upora prevodnosti 𝐺 =
 𝑙. V takšnem vodniku se tok med
 𝐺Au GCu
 zlato in baker razdeli 𝐼 = 𝐼 + 𝐼 . K polju na meji bo prispeval le tok v zlatu:
 𝐺Au+𝐺Cu 𝐺Au+𝐺Cu
 𝐺Au 𝛾Au𝐴Au
 𝐼Au = 𝐼 = 𝐼 = 193,4 mA
 𝐺Au + 𝐺Cu 𝛾Au𝐴Au + 𝛾Cu𝐴Cu
 Polje na meji je v absolutni vrednosti enako:
 𝐵 = 𝜇0𝐼Au = 38,7 μT.
 2π𝜌Au
 3. Reža:
 𝐵0 𝐵0 2 2
 𝐵
 𝑤mδ = ∫ 𝐻𝑑𝐵 = ∫ 𝑑𝐵 = 𝐵0 , 𝑊mδ = 𝑤mδ ⋅ 𝑉δ = 𝐵0 ⋅𝑆 ⋅𝛿 = 796 mJ
 0 0 μ0 2μ0 2μ0
 Jedro:
 𝐵0 𝐵0 3 3
 𝐻𝑑𝐵 = ∫ 𝑘𝐵2𝑑𝐵 = 𝑘𝐵0
 𝑤mj = ∫ , 𝑊mj = 𝑤mj ⋅ 𝑉j = 𝑘 𝐵0
 0 0 3 3 ⋅ 𝑆⋅ 𝑙s = 133 mJ
 Skupaj:
 𝑊m = 𝑊mδ + 𝑊mj = 929 mJ.
 4. Tok 𝑖 izrazimo z napetostjo na kondenzatorju:
 𝑖(𝑡) = 𝑖𝑅 + 𝑖𝐶 = 𝑢
 𝑅 + 𝐶𝑢′
 𝑖(0) = 0, 𝑢′ + 1
 𝑅𝐶 𝑢 = 0, 𝑢(𝑡) = 𝐴e𝜆𝑡 → 𝜆 = − 𝑅1𝐶
 Uporabimo začetni pogoj:
 𝑢(0) = 100 V → 𝐴 = 100 V
 Potek napetosti na kondenzatorju je:
 𝑢(𝑡) = 100 ⋅ e−𝑅1𝐶𝑡 V
 Na uporu se bo sprostila vsa energija, ki jo bo oddal kondenzator. Ob trenutku izklopa stikala je bila v
 1
 kondenzatorju energija 𝑊e0 =
 2 𝐶𝑢2(0) = 50 J.
Rezultati bodo objavljeni v sistemu Studis
## p3
Po 10 sekundah bo na kondenzatorju napetost 𝑢(10 s) = 36,79 V. Ob tem času bo v kondenzatorju
 1
 energija 𝑊e10 =
 2 𝐶𝑢2(10 s) = 6,77 J.
 V 10 sekundah se torej na uporu sprosti energija 𝑊R = 𝑊e0 − 𝑊e10 = 43,23 J
 5. Impedanca upora in tuljave:
 𝑍RL = 𝑅 + j𝜔𝐿 = 1 + j1 Ω
 Admitanca kondenzatorja, upora in tuljave:
 𝑌CRL = j𝜔𝐶 + 1 = 0,5 + j0,5 S
 𝑍RL
 𝑃 = 𝑅𝑒{𝑆} = 𝑅𝑒{1
 2 𝑌∗|𝑈|2} = 25 W.
Rezultati bodo objavljeni v sistemu Studis
