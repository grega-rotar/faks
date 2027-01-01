## p1
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 4. 6. 2026
1. Na jedru s presekom 𝐴 = 2 cm2 in srednjo
 dolžino 𝑙sr = 0,1 m ter relativno permeabilnostjo
 𝜇r = 1000 sta navitji z 𝑁1 = 100 in 𝑁2 = 300
 ovoji. Prvo navitje vzbuja harmonični vir: tok 𝑖1
 ima amplitudo 𝐼m = 2 A in frekvence 𝑓 = 50 Hz.
 Izračunajte povprečno moč na uporu v desni
 zanki, ki ima upornost 𝑅 = 1 Ω.
2. Napetost vira je 𝑢g(𝑡) = 200 cos(𝜔𝜔) V. Ostali podatki
 vezja so: 𝑅1 = 50 Ω, 𝑅2 = 100 Ω, 𝐶 = 1 µF, 𝜔 = 104 s−1.
 Določite tok 𝑖(𝑡) skozi vir.
3. Na omrežje z efektivno vrednostjo napetosti 𝑈ef. = 230 V in frekvence 𝑓 = 50 Hz
 priključimo elektromotor. Delovna moč in faktor delavnosti motorja sta 𝑃 = 4,6 kW in
 cos 𝜑 = 0,8. Za koliko amperov se zmanjša efektivna vrednost omrežnega toka, če bremenu
 popolnoma kompenziramo jalovo moč?
4. Vezje napaja vir z napetostjo 𝑢g(𝑡) = 10 cos(314 𝑡 s−1) V.
 Vrednosti ostalih elementov so: 𝑅1 = 𝑅2 = 10 Ω, 𝐿 = 10 mH
 in 𝐶= 200 μF. Pri kateri vrednosti impedance 𝑍b bremena bo
 delovna moč na njem maksimalna?
5. Na simetrični trifazni sistem napetosti 3 × 400 V / 230 V
 priključimo trifazno breme, 𝑅 = 𝑋L = 50 Ω. Izračunajte
 delovno moč trifaznega bremena.
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 4. 6. 2026, rešitve
 1. Medsebojna in lastna induktivnost druge zanke sta:
 𝐿12 = 𝐿21 = 𝐺m𝑁1𝑁2 = 𝜇r𝜇0𝐴𝑁1𝑁2 = 75,4 mH in 𝐿2 = 𝐺m𝑁22 = 𝜇r𝜇0𝐴𝑁22 = 226 mH.
 𝑙s 𝑙s
 Iz napetostne enačbe desne zanke sledi kazalec drugega toka:
 j𝜔𝐿21𝐼1 + j𝜔𝐿2𝐼2 + 𝑅𝐼2 = 0 ⟹ 𝐼2 = −j𝜔𝐿21𝐼1
 j𝜔𝐿2 + 𝑅.
 Ker pa je 𝜔𝐿2 = 2π𝑓𝐿2 = 71,1 Ω ≫ 𝑅 = 1 Ω, je 𝐼2 ≅ (𝐿21 ⁄𝐿2)𝐼1 = 𝐼1 ⁄3. Povprečna moč
 𝑃 na uporu je
 2 2
 𝑃= 𝑅ห𝐼2ห ⁄2 ≅ 𝑅ห𝐼1ห ൗ18 = 𝑅𝐼m2 ⁄18 = 0,22 W.
 2. Impedanca sestavljenega bremena je:
 1
 𝑍 = 𝑅2 +
 1 ⁄𝑅1 + j𝜔𝜔 = (140 − j20) Ω.
 Kazalec toka skozi vir je:
 200 V
 𝐼= 𝑈
 𝑍 = (140 − j20) Ω = (1,4 + j0,2) A ≅ 1,41 ej 8,1° A,
 pripadajoča časovna funkcija toka pa je 𝑖(𝑡) ≅ 1,41 cos(𝜔𝜔 + 8,1°) A.
 3. Iz faktorja delavnosti in delovne moči sledi navidezna moč, 𝑆 = 𝑃/ cos 𝜑 = 5,75 kVA, iz
 te pa omrežni tok pred kompenzacijo, 𝐼ef. = 𝑆/𝑈ef. = 25 A. Pri popoln′i kompenzaciji je
 nova navidezna moč 𝑆′ = 𝑃, omrežni tok pa se zmanjša′ na vrednost 𝐼ef. = 𝑆′/𝑈ef. = 20 A.
 Omrežni tok se potemtakem zmanjša za Δ𝐼ef. = 𝐼ef. − 𝐼ef. = 5 A.
 ∗ . Theveninova impedanca je
 4. Na bremenu je delovna moč maksimalna, ko je 𝑍b = 𝑍Th
 𝑅1 ቀ 1 ∗
 j𝜔𝜔 + 𝑅2ቁ
 𝑍Th = j𝜔𝜔 + ≅ (6,94 + j0,70) Ω ⟹ 𝑍b = 𝑍Th = (6,94 − j0,70) Ω.
 𝑅1 + ቀ 1
 j𝜔𝜔 + 𝑅2ቁ
 5. Delovno moč ene izmed faz A ali B izračunamo kot realni del navidezne moči:
 2
 = 529 W.
 𝑃faze = Re ቈ (230 V)2
 (𝑅 + j𝑋𝐿)∗቉ = (2𝑅320+V𝑋)2𝐿𝑅
 V fazah A in B sta delovni moči enaki, v fazi C pa je delovna moč 0 W. Celotna delovna
 moč trifaznega bremena je zato
 𝑃bremena = 2𝑃faze = 1058 W.
