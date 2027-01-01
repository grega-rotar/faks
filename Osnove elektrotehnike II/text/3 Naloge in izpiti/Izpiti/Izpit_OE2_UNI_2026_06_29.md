## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 29. 6. 2026
1. V homogenem magnetnem polju gostote 𝐵 = 200 mT kroži s hitrostjo
 𝑤0 = 16 m/s delec z maso 𝑚 = 2 ∙ 10−19 kg in nabojem 𝑄 = 4 ∙ 10−15 As.
 Izračunajte njegov radij kroženja.
2.
 Pravokotna zanka s tokom 𝐼z = 7 A in vzporeden
 raven vodnik s tokom 𝐼v = 70 A ležita na isti
 ravnini. Magnetni sili na zanko in vodnik delujeta
 odbojno. Koliko dela bi opravila magnetna sila, ki
 bi zanko odrinila daleč stran od vodnika? (𝑎 =
 22 cm, 𝑏 = 60 cm in 𝑐 = 16 cm)
3. Na jedru iz linearnega magnetika z 𝜇𝑟 = 250 je navitje z
 800 ovoji. Preseka širšega in ožjega dela jedra sta v
 razmerju 2 ∶ 1, srednje dolžine magnetnih poti po jedru
 in reži pa so: 𝑙1 = 40 cm, 𝑙2 = 4 cm in 𝛿 = 1 mm. V reži
 smo izmerili gostoto magnetnega pretoka 𝐵 = 1,3 T.
 Kolikšen je bil takrat tok 𝐼 v navitju?
4. Vzporedni RC dvopol zbuja harmonični tokovni vir (𝑅 = 25 kΩ,
 𝐶 = 100 nF, 𝑖g(𝑡) = 5 · sin(𝜔𝑡 + π/4) mA, 𝜔 = 300 rad/s).
 Izračunajte energijo, ki je v trenutku 𝑡0 = 2 ms akumulirana v
 kondenzatorju.
5. Ob času 𝑡 = 0 s razklenemo stikalo. Kolikšen je tok
 𝑖𝐿skozi tuljavo ob času 𝑡1 = 0,3 ms)? (𝑈𝑔 =
 15 V, 𝑅1 = 1 kΩ, 𝑅2 = 5 kΩ in 𝐿 = 780 mH)
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 29. 6. 2026, rešitve
1. Radij kroženja določa enačba:
 𝑟= 𝑚𝑤0
 |𝑄|𝐵 = 4 mm.
2. Izhajamo iz enačbe za delo magnetne sile pri premiku zanke od začetne do končne lege:
 𝐴m = 𝐼Z(𝜙K − 𝜙Z). V našem primeru sta 𝜙K in 𝜙Z magnetna pretoka toka ravnega vodnika
 skozi zanko v smeri, ki podpira lastno magnetno polje toka v zanki – torej v list papirja.
 Začetna in končna vrednost pretoka toka ravnega vodnika v list papirja skozi zanko sta
 𝜙Z = − 𝜇0𝐼V𝑏 ln (𝑎 + 𝑐) in 𝜙K = 0,
 2π 𝑎
 iskano delo pa je:
 𝜇0𝐼V𝑏
 𝐴m = 𝐼Z(𝜙K − 𝜙Z) = −𝐼Z𝜙Z = 𝐼Z ln (𝑎 + 𝑐) = 32,1 µJ.
 2π 𝑎
3. Iz razmerij prerezov sklepamo na razmerje gostot magnetnih pretokov,
 𝐴𝐵1 = 2𝐴𝐵2 = 2𝐴𝐵Δ ⇒ 𝐵1 = 2𝐵Δ = 2𝐵2,
 kar uporabimo v napetostni enačbi nadomestnega magnetnega vezja,
 𝑁𝐼 = 𝐻1𝑙1 + 𝐻2(𝑙2 −𝛿) + 𝐻Δ𝛿
 𝑁𝐼 = 2𝐵Δ 𝑙1 + 𝐵Δ (𝑙2 − 𝛿) + 𝐵Δ𝛿 = 𝐵Δ (2𝑙1 + 𝑙2 − 𝛿+ 𝜇r𝛿)
 𝜇0𝜇r 𝜇0𝜇r 𝜇0 𝜇0𝜇r
 𝐵Δ
 𝐼=
 𝜇0𝜇r𝑁(2𝑙1 + 𝑙2 − 𝛿 + 𝜇r𝛿) = 5,63 A.
4. Analizo opravimo najprej v kompleksnem prostoru. Kazalec toka vira in admitanca dvopola
 sta:
 𝑖g(𝑡) = 5 · sin(𝜔𝑡 + π/4) mA = 5 · cos(𝜔𝑡 − π/4) mA → 𝐼g = 5 · e−jπ/4 mA,
 𝑌= 1 ⁄𝑅 + j𝜔𝐶 = (40 + j30) μS.
 Kazalec napetosti dvopola je
 𝑈 = 𝐼g ⁄𝑌 ≅ 100 · e−j1,43 V.
 V trenutku 𝑡0 ima napetost dvopola vrednost 𝑢(𝑡0) ≐ 100 · cos(𝜔𝑡0 − 1,43) V ≅ 67,6 V,
 energija v kondenzatorju pa vrednost
 𝑊e(𝑡0) = 𝐶𝑢2(𝑡0)⁄2 ≅ 228 μJ.
5. Tok 𝑖𝐿(𝑡) določajo začetna in končna vrednost ter časovna konstanta prehodnega pojava:
 𝑈g 𝑈g 𝐿
 𝐼0 = 𝑖𝐿(0+) = 𝑖𝐿(0−) = = 15 mA in 𝐼∞ = = 2,5 mA ter 𝜏 = = 130 μs.
 𝑅1 𝑅1 + 𝑅2 𝑅1 + 𝑅2
 Od tu sledi:
 𝑖𝐿(𝑡) = 𝐼∞ + (𝐼0 − 𝐼∞)𝑒−𝑡⁄𝜏 → 𝑖𝐿(0,3 ms) = 3,74 mA.
