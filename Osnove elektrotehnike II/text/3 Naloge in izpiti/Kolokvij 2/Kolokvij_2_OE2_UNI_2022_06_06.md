## p1
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 6. 6. 2022
 1. Izračunajte faktor sklopa med navitjema na
 tristebrnem linearnem feromagnetnem jedru. Lastni
 induktivnosti sta 𝐿1 =1,2 H in 𝐿2 = 1,5 H, srednje
 dolžine stebrov so 𝑙1 = 𝑙3 = 3𝑙2 = 1,2 m in
 magnetna upornost srednjega stebra znaša
 𝑅m,2 = 4 kA/Vs. Navitje na levem stebru ima 𝑁1 =
 200 ovojev, medtem ko ima navitje na srednjem
 stebru 𝑁2 = 100 ovojev.
 2. Določite maksimalno moč porabnika 𝑅= 10 Ω v
 zanki z virom enosmerne napetosti 𝑈0 = 24 V.
 Magnetni pretok pravokotno na zanko ima časovni
 potek 𝜙(𝑡) = 2sin(2π𝑡) Wb.
 3. Koliko naboja se pretoči skozi upor R v 50 ms po
 odklopu stikala? 𝑅 = 20 Ω, 𝐶 = 10 mF, 𝑈0 = 10 V.
 4. Določite vrednost 𝑋𝐶 tako, da bo vhodna impedanca
 vezja na sponkah realna.
 𝑅= 10 Ω, 𝑋1 = 𝑋2 = 5 Ω, 𝑋𝑀 = 1 Ω,
 𝜔= 100π s−1.
 5. Z idealnim transformatorjem z napetostjo na
 primarnem navitju 𝑈prim = 230 V napajamo na
 sekundarni del navitja priključeno povsem ohmsko
 breme z napetostjo 𝑈sek = 10 V in tokom 𝐼sek = 5 A.
 Določite minimalni premer žice primarnega navitja,
 da v njem nikoli ne bo presežena tokova gostota 𝐽 =
 14 A/mm2. V nalogi so podane efektivne vrednosti
 harmoničnih količin.
Rezultati bodo objavljeni v sistemu Studis
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 6. 6. 2022, rešitve
1. Narišemo magnetno vezje in označimo magnetne pretoke skozi veje.
 (2) (1)
 𝑁1𝜙1 𝑁2𝜙2
 Iščemo medsebojno induktivnost 𝑀 = =
 𝐼2 𝐼1
 Velja 𝜙3 = 𝜙1 + 𝜙2
 Zapišemo zančni enačbi I: 𝑁1𝐼1 − 𝑁2𝐼2 = 𝑅1𝜙1 − 𝑅2𝜙2 in II: 𝑁1𝐼1 = 𝑅1𝜙1 + 𝑅3𝜙3
 M izračunamo pri izključenem toku 𝐼1, zančni enačbi se nato glasita:
 −𝑁2𝐼2 = 𝑅1𝜙1 −𝑅2𝜙2 = 𝑅1𝜙1 −𝑅2(𝜙3 −𝜙1)
 𝜙1𝑅1
 0 = 𝑅1𝜙1 + 𝑅3𝜙3 ⇒ 𝜙3 = − = −𝜙1
 𝑅3
 𝑁2𝐼2 𝑁1𝑁2
 ⇒ 𝑀 = −
 Z upoštevanjem zadnje enačbe v predzadnjo dobimo: 𝜙1 = −
 𝑅1+2𝑅2 𝑅1+2𝑅2
 |𝑀| 1
 Faktor sklopa nadalje lahko izračunamo kot 𝑘 = =
 √𝐿1𝐿2 √1,2⋅1,5 ≐ 0,75.
 𝑢2
2. Moč na porabniku je 𝑝 = 𝑢𝑖 =
 𝑅
 dϕ
 Napetost v zanki znaša 𝑢(𝑡) = 𝑈0 + 𝑢𝑖(𝑡) = 𝑈0 −
 dt = 24 V − 4π cos(2π𝑡)
 2
 𝑢m (𝑈0+4π)2
 Maksimalna moč se troši pri maksimalni napetosti 𝑝m = ≐ 133,2 W.
 𝑅 = 𝑅
 𝑢(𝑡)
3. Pred preklopom velja 𝑖(𝑡) = 𝑖1(𝑡) + 𝑖2(𝑡) =
 𝑅 + 𝐶𝑢′(𝑡)
 1
 Po preklopu velja 𝑖(𝑡) = 0 ⇒ 𝑢′ +
 𝑅𝐶𝑢 = 0
 1 1
 Uporabimo nastavek 𝑢(𝑡) = 𝐴e𝜆𝑡 in dobimo karakteristično enačbo 𝜆+
 𝑅𝐶 = 0 ⇒ 𝜆 = −𝑅𝐶 in
 1
 𝜏 = 𝑅𝐶 = 0,2 s ⇒ 𝑢(𝑡) = 𝐴e𝑅𝐶𝑡
 Upoštevamo začetni pogoj 𝑢(0) = 𝐴e0 = 𝐴 = 𝑈0 = 10 V in dobimo končni izraz za napetost.
 𝑢(𝑡) 𝑈0
 Tok skozi upor dobimo kot 𝑖1(𝑡) = 𝑅𝐶𝑡 = 0,5e−𝑅1𝐶𝑡
 𝑅 = 𝑅 e−1
 Naboj, ki se pretoči v t1 = 50 ms po preklopu stikala izrazimo kot
 𝑡1 1 𝑡1
 𝑄 = ∫ 𝑖1(𝑡)dt = 𝑢(𝑡)dt = 𝑈0𝐶 [1 − e−𝑅𝑡1𝐶] = 10 ⋅ 10−2 [1 − e−520⋅10−32] ≐ 22 mAs.
 0 𝑅∫0
Rezultati bodo objavljeni v sistemu Studis
## p3
4. Impedanca upora in sklopljenih tuljav ob upoštevanju nasprotovanja fluksov in toka je
 𝑍 = 𝑅 + j𝑋1 − j𝑋𝑀 + j𝑋2 − j𝑋𝑀 = 10 + j8 Ω
 Vzporedno povežemo še kondenzator:
 1 1
 𝑌 = + 1 +
 −j𝑋𝐶 𝑍 = 𝑋j𝐶 10 + j8 Ω
 Da bo breme povsem realno mora biti kompleksni del admitance enak 0:
 j j8
 =
 𝑋𝐶 164 Ω → 𝑋𝐶 = 20,5 Ω
 5. Za idelani transformator velja:
 𝑈prim
 = 𝑁1 = 𝐼sek , 𝐼prim = 𝑈sek 𝐼sek = 0,217 A
 𝑈sek 𝑁2 𝐼prim 𝑈prim
 Maksimalna vrednost toka v primarnem navitju je torej 𝐼prim,max = 𝐼p√2 = 0,307 A.
 Maksimalna tokova gostota v okroglem vodniku je:
 𝐼prim,max
 𝐽= → 𝑑 = 2√𝐼prim,max = 0,17 mm
 𝐽π
 π(𝑑
 2)2
Rezultati bodo objavljeni v sistemu Studis
