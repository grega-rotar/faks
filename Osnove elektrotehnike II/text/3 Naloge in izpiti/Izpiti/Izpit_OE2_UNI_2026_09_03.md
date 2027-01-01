## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 3. 9. 2026
1. Magnetni dipolski moment enakomerno namagnetenega
 paličastega magneta znaša 50 mAm2. Izračunajte absolutno
 vrednost vektorja magnetizacije v palici z izmerami: 𝑎 =
 5 cm in 𝑏 = 𝑐 = 0,5 cm.
2. V prostor s homogenim magnetnim poljem gostote 𝐵 = 45 mT je umeščena tuljava, ki jo
 oblikujeta tuljavnik pravokotnega preseka s površino 𝐴 = 15 cm2 in navitje z 200 ovoji ter
 tokom 𝐼 = 3 A. Os tuljave oklepa s smerjo magnetnega polja kot 𝛼 = 78°. Izračunajte
 absolutno vrednost navora na tuljavo.
3. Na levem stebru trikrakega jedra iz
 linearnega magnetika z 𝜇r = 443 je navitje
 z 𝑁 = 600 ovoji. Desni steber ima režo
 dolžine 𝛿 = 1 mm. Vsi deli jedra imajo
 presek 𝐴 = 16 cm2; srednje dolžine
 magnetnih poti določa relacija 𝑙D = 𝑙L =
 4𝑙S = 48 cm. V reži smo izmerili gostoto
 𝐵 = 130 mT. Stresanje polja ob reži
 zanemarimo. Izračunajte tok v navitju.
4.
 Bremena z impedancami 𝑍1 = 100 Ω, 𝑍2 = (30 + j20) Ω in 𝑍3 = −j500 Ω priključimo na
 simetričen trifazni sistem 230 V/400 V v vezavi zvezda s povratnim vodnikom. Določite
 delovno moč trifaznega bremena.
5. Elemente električnega vezja določajo vrednosti
 𝑈g = 30 V, 𝑅1 = 100 Ω, 𝑅2 = 50 Ω in 𝐿 = 6 mH.
 Stikalo v trenutku 𝑡 = 0 s razklenemo. Določite tok
 𝑖(𝑡) skozi vir po razklenitvi stikala.
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 3. 9. 2026, rešitve
1. Ker je trajni magnet homogeno namagneten, je:
 𝑘
 ∑ 𝛿𝛿
 𝑀 = 𝛿l𝛿im→0 = 𝑚
 𝛿𝛿 𝑉 = 𝑎𝑚𝑎𝑎 = 40 kA/m.
2. Izhajamo iz enačb za magnetni dipol:
 𝐦 = 𝑁𝑁𝐀, 𝐌 = 𝐦 × 𝐁 ⟹ 𝑀 = |𝐌| = |𝐦 × 𝐁| = 𝑚𝑚 sin𝛼 = 𝑁𝑁𝑁𝑁 sin𝛼 = 39,6 mNm.
3. Izhajamo iz napetostne enačbe desne zanke in upoštevamo, da je gostota magnetnega
 pretoka v reži enaka tisti v desnem stebru, 𝐵Δ = 𝐵D:
 𝐻S𝑙S − 𝐻D(𝑙D − 𝛿)−𝐻Δ𝛿 = 𝐵S𝑙S − 𝐵D(𝑙D − 𝛿) − 𝐵D𝛿 = 0 ⟹ 𝐵S = 𝑙D − 𝛿 + 𝜇r𝛿𝐵D = 1 T.
 μ0𝜇r μ0𝜇r μ0 𝑙S
 Pretok skozi levi krak je enak vsoti skozi ostala dva, 𝜙L = 𝜙S + 𝜙D. Pri enovitem preseku
 jedra je zato 𝐵L = 𝐵S + 𝐵D = 1,13 T. Iz napetostne enačbe leve zanke dobimo še iskani tok:
 𝑁𝑁 − 𝐻L𝑙L − 𝐻S𝑙S = 𝑁𝑁 − 𝐵L𝑙L − 𝐵S𝑙S = 0 ⟹ 𝐼 = 𝐵L𝑙L + 𝐵S𝑙S = 1,98 A.
 μ0𝜇r μ0𝜇r μ0𝜇r𝑁
4. Kompleksne moči na bremenih so:
 2 2 2
 𝑆1 = 𝑈1𝐼1∗ = 𝑈e∗f = 529 VA, 𝑆2 = 𝑈e∗f = 1221 + j814 VA, 𝑆3 = 𝑈e∗f = −j106 VA
 𝑍1 𝑍2 𝑍3
 Delovna moč 𝑃 trifaznega bremena je Re 𝑆൧= Re 𝑆1 + 𝑆2 + 𝑆3൧ = 1750 W.
5. Po razklenitvi stikala je tok skozi vir in tuljavo tolikšen, kot je bil pred tem tok skozi tuljavo,
 ⁄ . Po razklenitvi stikala je napetostna enačba zanke
 torej 𝑖(+0) = 𝑖(−0) = 𝑈g 𝑅1
 −𝑈g + (𝑅1 + 𝑅2)𝑖 + 𝐿𝑖′ = 0 ⟹ 𝐿𝑖′ + (𝑅1 + 𝑅2)𝑖 = 𝑈g.
 Nastavek za homogeni del ima eksponentno obliko, 𝐴eλt, rešitev za partikularni del pa
 ⁄ :
 ustreza toku v zanki, ko prehodni pojav izzveni, 𝑈g (𝑅1 + 𝑅2)
 𝑈g
 𝑖 = + 𝐴eλ𝑡.
 𝑅1 + 𝑅2
 Ko to vstavimo v diferencialno enačbo, sledijo karakteristični polinom, 𝐿𝐿 + (𝑅1 + 𝑅2) = 0,
 ⁄ in časovna konstanta 𝜏 = −1 ⁄𝜆 ⁄ = 40 μs. Iz
 konstanta 𝜆 = −(𝑅1 + 𝑅2) 𝐿 = 𝐿 (𝑅1 + 𝑅2)
 začetne vrednosti toka sledi tudi konstanta 𝐴:
 𝑈g 𝑈g 𝑈g 𝑈g
 𝑖(+0) = = + 𝐴e+0λ ⟹ 𝐴 = − .
 𝑅1 𝑅1 + 𝑅2 𝑅1 𝑅1 + 𝑅2
 Od tu sledi rešitev:
 ⁄
 𝑈g 𝑈g 𝑈g
 𝑖(𝑡) = + ൬ − ൰eλ𝑡 = ൫0,2 + 0,1 ∙ e−𝑡 40 μs ൯A.
 𝑅1
 𝑅1 + 𝑅2 𝑅1 + 𝑅2
