## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 9. 2. 2026
1. Izračunajte srednjo in efektivno vrednost žagaste
 napetosti.
2. Dan je ukrivljen tokovodnik. V točki T je gostota
 magnetnega pretoka enaka 𝐁 = 𝐞𝑧 4,14 μT. Izračunajte
 jakost toka 𝐼 v vodniku. (𝑟 = 20 cm).
3. Žila koaksialnega kabla, polmera 𝑎 = 3 mm, in plašč, notranjega polmera 𝑏 = 7 mm, sta
 linearna magnetika relativne permeabilnosti 𝜇r = 70, izolator med njima pa je zrak. Vzdolž
 žile je tok jakosti 𝐼= 6 A, ki se po plašču vrača nazaj. Določite vektor magnetizacije na
 razdalji 5 mm od osi kabla.
4. Kondenzator kapacitivnosti 2 F ima med ploščama razmika
 0,1 mm dielektrik, katerega prebojna trdnost je 2 MV/m. Ob
 katerem času po vklopu stikala bo prišlo v kondenzatorju do
 preboja, če je pred tem kondenzator prazen?
5. Določite vrednost impedance 𝑍𝐵, pri kateri bo kompleksna
 moč vira 𝑆 = (230 + j0) VA. (𝐿 = 800 μH, 𝐶 = 150 μF, 𝜔 =
 100π s−1 in |𝑈g| = 23 V)
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 9. 2. 2026, rešitve
1. Trajanje ponavljajoče 'slike' je 𝑇 = 1 ms. Srednja in efektivna ali srednja vrednost sta:
 𝑇 𝑇⁄2
 𝑈sr. = 1 = 2 (30 V 𝑡) d𝑡 = 15 V,
 𝑇∫ 𝑢(𝑡)d𝑡 𝑇∫ 𝑇⁄2
 0 0
 𝑇 𝑇⁄2 2
 𝑈ef. = √1 = √2 (30 V 𝑡) d𝑡 = 17,32 V.
 𝑇∫ 𝑢2(𝑡)d𝑡 𝑇∫ 𝑇⁄2
 0 0
2. V točki 𝑇 je magnetno polje vsota prispevkov dveh tokovih poltrakov in polkrožnega
 tokovnega loka. Prispevek vodoravnega poltraka je 0, ker je točka 𝑇 v njegovi osi, druga dva
 odseka tokovodnika pa v točki 𝑇 povzročata polje v smeri osi 𝑧. Tok v polkrožnem loku
 povzroča v točki 𝑇 polje, ki ustreza polovici polja krožne tokovne zanke, tok v navpičnem
 poltraku pa polje, ki ustreza polovici polja tokovne premice,
 𝐵𝑧 loka = 1
 2 (𝜇20𝑟𝐼) = 𝜇40𝑟𝐼 in 𝐵𝑧 poltraka = 12 (2𝜇π0𝐼𝑟) = 4𝜇π0𝐼𝑟.
 Iz vsote polj in podatka, da je v točki 𝑇 komponenta 𝐵𝑧(𝑇) = 4,14 μT, sledi iskan tok:
 4π𝑟𝐵
 𝐵𝑧 loka + 𝐵𝑧 poltraka = 𝜇0𝐼
 4𝑟 (1 + π1) = 4,14 μT → 𝐼 = 𝜇0(π + 1) = 2 A.
3. Na razdalji 5 mm od osi kabla je medij zrak, ki se ne magnetizira (𝜇r = 1 → 𝜒mz = 0), zato je
 tam vektor magnetizacije 𝐌 = 𝜒mz𝑯 = 𝟎 A⁄m.
4. Iz prebojne trdnosti in razmika med ploščama kondenzatorja sledi, da bo preboj nastopil pri
 napetosti 200 V. Po času 𝑡 = 0 s je tok skozi stikalo enak vsoti polnilnega toka 𝐶𝑢𝐶′ in toka
 𝑢𝐶⁄𝑅𝐶 skozi vzporedni upor. Napetostna enačba v zanki je
 𝑅g𝑅𝐶𝐶 𝑅𝐶𝑢g
 ⁄ .
 −𝑢g + 𝑅g(𝑢𝐶 𝑅𝐶 + 𝐶𝑢𝐶′ ) + 𝑢𝐶 = 0 → 𝑢𝐶′ + 𝑢𝐶 =
 𝑅⏟g + 𝑅 𝐶 𝑅⏟g + 𝑅 𝐶
 𝜏=0,15 ms 𝑢=250 V
 Ta ustreza diferencialni enačbi za polnjenje kondenzatorja, katere rešitev poznamo,
 ⁄
 𝜏𝑢𝐶′ + 𝑢𝐶 = 𝑢 → 𝑢𝐶(𝑡) = 𝑢(1 − e−𝑡⁄𝜏) = 250 V ∙ (1 − e−𝑡 0,15 ms),
 𝜏 pomeni časovno konstanto, 𝑢 pa napetost, h kateri se napetost 𝑢𝐶 približuje. Iz mejne
 vrednosti 𝑢𝐶(𝑡) = 200 V sledi iskan čas 𝑡:
 250 V
 𝑡 = 0,15 ms ∙ ln
 250 V − 200 V = 0,241 ms.
 2
5. Kompleksno moč 𝑆 vira, ki napaja vezje z impedanco 𝑍, določa izraz |𝑈g| ⁄2𝑍∗. Iz znane
 amplitude |𝑈g| in zahtevane moči 𝑆 sledi potrebna impedanca:
 2
 2
 𝑆 = 1 ⁄𝑍∗ → 𝑍∗ = |𝑈g| = 1,15 Ω → 𝑍 = 1,15 Ω.
 2 |𝑈g| 2𝑆
 Z elementi vezja izrazimo impedanco vezja in izračunamo iskano impedanco 𝑍𝐵:
 1 1
 𝑍 = 𝑍𝐵 + → 𝑍𝐵 = 𝑍 − = (1,15 Ω − j2,54) Ω.
 j𝜔𝐶+ 1 j𝜔𝐶+ 1
 j𝜔𝐿 j𝜔𝐿
