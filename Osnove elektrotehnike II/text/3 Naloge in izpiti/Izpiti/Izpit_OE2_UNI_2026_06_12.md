## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 12. 6. 2026
1. Slika prikazuje presek vzporednih vodnikov, katerih toki
 so: 𝐼1 = 9 A, 𝐼2 = −6 A, 𝐼3 = 0 A, 𝐼4 = 4 A. Določite
 vrednost integrala (1/𝜇0) ∮𝐁 ∙d𝐥 vzdolž orientirane zanke,
 ki obkroža vodnike.
2. Na ravnini 𝑧 = 0 je tokovna obloga z gostoto 𝐾𝑦 = 200 A/m. Z obeh strani ravnine je prazen
 prostor. Določite vektor gostote magnetnega pretoka v točki 𝑇(−3, −3, −5) cm.
3. Na feromagnetnem jedru s presekom 𝐴 = 2 cm2, srednjo
 dolžino 𝑙s = 30 cm in relativno permeabilnostjo 𝜇r = 900
 je navitje s 𝑁 = 300 ovoji in tokom 𝐼 = 180 mA. Jedro ima
 zračno režo dolžine 𝛿 = 1 mm. Stresanje polja ob reži
 zanemarimo. Določite gostoto magnetnega pretoka v jedru.
4. Napetost harmoničnega vira ima
 amplitudo 𝑈g = 120 V in frekvenco 50 Hz.
 Podatki ostalih elementov so: 𝑅 = 12 Ω,
 𝐿1 = 50 mH, 𝐿2 = 70 mH in faktor sklopa
 tuljav je 𝑘= 0,8. Določite Theveninovo
 nadomestno impedanco vezja.
5. Tuljava induktivnosti 𝐿 = 6 mH in upornosti
 𝑅= 3 mΩ je daljši čas priključena na vir napetosti
 𝑈= 1 mV. V trenutku 𝑡 = 0 s deaktiviramo napetostni
 vir. Po kolikšnem času za tem se energija magnetnega
 polja tuljave zmanjša na 25 % prvotne vrednosti?
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 12. 6. 2026, rešitve
1. Orientirana zanka obkroži prvi tok dvakrat v desno, drugi tok enkrat v levo, tretji tok enkrat
 v levo in četrti tok dvakrat v desno, zato je:
 1
 ∮𝐁 ∙d𝐥 = 2𝐼1 − 𝐼2 − 𝐼3 + 2𝐼4 = 32 A.
 𝜇0
2. Magnetni polji z obeh strani ravnine 𝑧 = 0 z enakomerno tokovno oblogo 𝐾𝑦 sta nasprotnih
 smeri in tangentni na ravnino ter pravokotni na tokovno oblogo. Za magnetni poljski jakosti
 nad (𝑧 > 0) in pod (𝑧 < 0) ravnino velja 𝐻𝑥+ = −𝐻𝑥−. Njuni jakosti povezuje mejni pogoj:
 𝐻𝑥+−𝐻𝑥− = 𝐾𝑦. Iz obojega sledi 𝐻𝑥− = −𝐾𝑦/2, kar velja tudi za točko 𝑇(−3, −3, −5) cm.
 Pripadajoča komponenta polja 𝐵𝑥− in vektor gostote magnetnega pretoka v točki 𝑇 sta:
 𝐵𝑥− = 𝜇0𝐻𝑥− = − 𝜇0𝐾𝑦⁄2 = −126 μT → 𝐁 = (−126, 0, 0) μT.
3.
 Ko stresanje polja ob reži zanemarimo, velja 𝐵j = 𝐵𝛿 = 𝐵. Napetostna enačba pripadajočega
 magnetnega vezja je −𝑁𝐼 + 𝐻j𝑙s + 𝐻δ𝛿 = 0. Iz nje sledi iskana gostota:
 𝐵 𝐵
 𝑁𝐼 = 𝐻j𝑙s + 𝐻δ𝛿 = 𝑙s + 𝐵 𝛿 = (𝑙s + 𝛿𝜇r) → 𝐵 = 𝜇r𝜇0𝑁𝐼 = 50,9 mT.
 𝜇r𝜇0 𝜇0 𝜇r𝜇0 𝑙s + 𝛿𝜇r
4. Napetostni vir 'ugasnemo', da je 𝑈g = 0, med sponki A in B pa 'damo' vir z napetostjo 𝑈2.
 Medsebojna induktivnost in krožna frekvenca sta: 𝑀 = 𝑘√𝐿1𝐿2 = 47,33 mH in 𝜔 = 2π𝑓 =
 100π s−1. Zapišemo sistem enačb za zančna toka obeh 'oken' vezja, ki ju usmerimo navzdol
 skozi upor:
 𝐼1(𝑅 + j𝜔𝐿1) + 𝐼2(𝑅 − j𝜔𝑀) = 0 in 𝐼1(𝑅 − j𝜔𝑀) + 𝐼2(𝑅 + j𝜔𝐿2) − 𝑈2 = 0.
 Iz prve izrazimo prvi tok z drugim in takega nesemo v drugo enačbo:
 (𝑅−j𝜔𝑀)2
 𝐼1 = − 𝑅 − j𝜔𝑀 𝐼2 ⟶ 𝑈2 = (𝑅 + j𝜔𝐿2)𝐼2 − 𝐼2 = [(𝑅 + j𝜔𝐿2) − (𝑅 − j𝜔𝑀)2] 𝐼2
 𝑅 + j𝜔𝐿1 𝑅 + j𝜔𝐿1 𝑅 + j𝜔𝐿1
 Izraz v oglatem oklepaju ustreza ravno iskani impedanci:
 ⁄ = (𝑅 + j𝜔𝐿2) − (𝑅 − j𝜔𝑀)2 = 28,7 + 𝑗29.9 Ω
 𝑍Th = 𝑈2 𝐼2
 𝑅 + j𝜔𝐿1
5. Pred deaktivacijo vira je tok 𝐼 skozi tuljavo enak 𝑈/𝑅. Po njej se zančna
 enačba glasi: 𝐿 d𝑖(𝑡)/d𝑡 + 𝑅𝑖(𝑡) = 0. Iz začetnega pogoja 𝑖(0) = 𝐼 je sledi:
 𝑖(𝑡) = 𝐼e−𝑡/𝜏, kjer je 𝜏 = 𝐿/𝑅 (časovna konstanta). Časovni potek energije
 v tuljavi je 𝑊m(𝑡) = 𝐿𝑖2(𝑡)/2 = 𝐿𝐼2e−2𝑡/𝜏/2, njena začetna vrednost pa je
 𝑊m(0) = 𝐿𝐼2/2. Trenutek 𝑡0, ko se ta zmanjša na 25% začetne, sledi iz
 𝜏
 𝑊m(𝑡0) = 0,25 · 𝑊m(0) ⟹ 𝐿𝐼2e−2𝑡0 = 0,25 · 𝐿𝐼2
 2 2 ⟹ 𝑡0 = −2𝜏 ln 0,25 = 𝑅𝐿 ln 2 ≐ 1,39 s.
