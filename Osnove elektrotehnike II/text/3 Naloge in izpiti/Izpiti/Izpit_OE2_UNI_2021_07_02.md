## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit, 7. 2. 2021
 1. Izračunajte vektor gostote magnetnega pretoka 𝐁 v
 središču kvadratne zanke z dolžino stranic 𝑎 = 1 m. V
 zanki je tok 𝐼 = 1 A.
 2. Določite delo, ki ga opravi magnetna sila ob premiku
 toge pravokotne zanke s tokom 𝐼2 = 2 A iz položaja (1)
 v položaj (2).
 V dolgem, premem vodniku je tok 𝐼1 = 10 A.
 𝑎 = 1 m, 𝑏 = 2 m, 𝑐 = 0,5 m.
 3. Feromagnetno jedro srednje dolžine 𝑙s = 30 cm,
 preseka 𝐴 = 10 cm2 z zračno režo dolžine 𝛿 = 1 mm
 magnetimo do gostote 𝐵0 = 1 T. Kolikšen je energijski
 vložek v magnetenje, če je magnetilna krivulja podana z
 izrazom 𝐻 = 𝑘𝐵2, 𝑘 = 900 A/mT2.
 4. Ob času 𝑡 = 0 izključimo stikalo. V kolikšnem času
 napetost na kondenzatorju pade na 50 V?
 𝑈g = 10 kV, R = 1 MΩ, 𝐶 = 15 μF
 5. Določite kapacitivnost 𝐶 tako, da bo vezje na sponkah
 generatorja imelo povsem realen značaj.
 𝐿 = 1 mH, 𝑅 = 10 Ω, 𝑓 = 50 Hz, 𝑈𝑔 = 230 V
Rezultati bodo objavljeni v sistemu Studis
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
Izpit, 2. 7. 2021, rešitve
 1. Polje v središču zanke je vsota prispevkov posameznih stranic kvadrata (tokovnih daljic), ki
 vsi kažejo v smeri −𝐞𝑧:
 𝜇0𝐼
 𝑩(0) = −𝐞𝑧 (cos π
 4 − cos 34π) ⋅4 = −𝐞𝑧1,13 μT
 4π 𝑎
 2
 2. Izračunamo magnetni pretok v začetni in končni legi zanke, ter delo magnetne sile:
 𝜇0𝐼1 𝑏 𝑐+𝑎 𝜇0𝐼1 𝑎 𝑐+𝑏
 𝜙1 = − 𝑐 = −4,39 μWb, 𝜙2 = − 𝑐 = −3,22 μWb
 2π ln 2π ln
 𝐴m = 𝐼2(𝜙2 − 𝜙1) = 2,35 μJ
 3. Reža:
 𝐵0 𝐵0 2 2
 𝐵
 𝑤m𝛿 = ∫ 𝐻d𝐵 = ∫ d𝐵 = 𝐵0 , 𝑊m𝛿 = 𝑤m𝛿 ⋅𝑉𝛿= 𝐵0 ⋅𝐴 ⋅𝛿= 0,398 J
 0 0 𝜇0 2𝜇0 2𝜇0
 Jedro:
 𝐵0 𝐵0 3 3
 𝐻d𝐵 = ∫ 𝑘𝐵2d𝐵 = 𝑘𝐵0
 𝑤mj = ∫ , 𝑊mj = 𝑤mj ⋅ 𝑉j = 𝑘 𝐵0
 0 0 3 3 ⋅𝐴 ⋅𝑙s = 0,09 J
 Skupaj:
 𝑊m = 𝑊m𝛿 + 𝑊mj = 0,49 J.
 4. Tok 𝑖 izrazimo z napetostjo na kondenzatorju:
 𝑖(𝑡) = 𝑖𝑅 + 𝑖𝐶 = 𝑢
 𝑅+ 𝐶𝑢′
 𝑖(0) = 0, 𝑢′ + 1
 𝑅𝐶 𝑢= 0, 𝑢(𝑡) = 𝐴e𝜆𝑡 → 𝜆= − 𝑅1𝐶
 Uporabimo začetni pogoj:
 𝑢(0) = 10 kV → 𝐴= 10 kV
 Potek napetosti na kondenzatorju je:
 𝑢(𝑡) = 10 ⋅ e−𝑅1𝐶𝑡 kV
 Napetost 50 V dosežemo:
 𝑢(𝑡1) = 50 V = 10 ⋅ e−𝑅1𝐶𝑡1 kV → 𝑡1 = ln 10 kV
 50 V ⋅ 𝑅⋅𝐶 = 79,5 s
 1 𝑅−j𝜔𝐿
 5. Admitanca vezja na sponkah generatorja: 𝑌 = j𝜔𝐶 +
 j𝜔𝐿+𝑅 = j𝜔𝐶 +𝑅2+𝜔2𝐿2
 j𝜔𝐿 𝐿
 Vezje bo imelo realen značaj ko velja: j𝜔𝐶 −
 𝑅2+𝜔2𝐿2 = 0 → 𝐶= 𝑅2+𝜔2𝐿2 = 10 μF
Rezultati bodo objavljeni v sistemu Studis
