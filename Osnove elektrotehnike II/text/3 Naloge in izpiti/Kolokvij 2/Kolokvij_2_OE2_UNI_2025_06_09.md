## p1
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 9. 6. 2025
 1. Na linearnem feromagnetnem jedru preseka 𝐴 = 8 cm2 in
 relativne permeabilnosti 𝜇r = 1100 sta dve navitji. Prvo ima
 𝑁1 = 200, drugo pa 𝑁2 = 300 ovojev. Kakšna je medsebojna
 induktivnost obeh navitji, če je srednja dolžina magnetne
 poti 𝑙s = 20 cm?
 2. Z elektromagnetom, navitjem na feromagnetnem jedru preseka
 𝐴 = 25 cm2, želimo dvigati kotev zanemarljive teže, na kateri
 visi utež. S kolikšnim tokom moramo napajati navitje, da lahko
 dvignemo breme, ki tehta 700 kg, teža kotve je zanemarljiva?
 Med jedrom in kotvo je karton debeline 𝛿 = 2 mm. 𝑁 = 2000,
 𝜇r = 1500, 𝑙s = 0,8 m, 𝑔 = 9,81 m/s2
 3. Ob času 𝑡 = 0 s odklopimo stikalo. Koliko energije
 se porabi na uporih od odklopa pa do časa 𝑡 = 3𝜏?
 𝑅1 = 100 Ω, 𝑅2 = 300 Ω, 𝑈g = 120 V in
 𝐿 = 35 mH.
 4. Vezje vzbuja harmoničen vir napetosti
 𝑖g = 4 cos(𝜔𝑡) A, kjer je krožna frekvenca
 𝜔 = 1100 s−1. Ostala podatka vezja sta:
 𝐶 = 4,2 μF in 𝑅 = 600 Ω. Kolikšen mora biti
 imaginarni del impedance kompleksnega
 bremena 𝑍B, ki ga priključimo, kot kaže slika, da
 se bo na njem sproščala maksimalna delovna
 moč?
 5. Elementi R, L in C so vezani v zvezdo ter priključeni na
 simetrični trifazni sistem 3 × 230/400 𝑉ef/50 Hz s
 pozitivnim faznim zaporedjem. Pri frekvenci 50 Hz so
 absolutne vrednosti impedanc elementov R, L in C enake
 23 Ω. Kolikšna je efektivna vrednost napetosti na
 idealnem voltmetru?
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 9. 6. 2025, rešitve
1. Medsebojna induktivnost navitji je enaka magnetnemu sklepu skozi drugo navitje, normirno
 s tokom, ki ta sklep ustvari.
 = 𝑁2𝜙21
 𝐿12 = 𝐿21 = 𝛹21
 𝑖1 𝑖1
 Magnetni pretok 𝜙21 skozi tuljavo dobimo preko nadomestnega magnetnega vezja naše
 strukture, ko je tok skozi drugo tuljavo enak 0 (𝑖2 = 0). Takrat je 𝜙 = 𝜙11 = 𝜙21
 1 𝑙
 =
 𝑁1𝑖1 = 𝜙21𝑅m = 𝜙21
 𝜇r𝜇0𝐴 => 𝜙21 = 𝑁1𝑖1𝜇𝑙sr𝜇0𝐴
 𝐿12 = 𝐿21 = 𝑁2𝜙21 = 𝑁2𝑁1𝜇r𝜇0𝐴 = 331,8 mH.
 𝑖1 𝑙s
2. Iz sile med jedrom in kotvo, ki je enaka s teži uteži, lahko dobimo gostoto magnetnega
 pretoka.
 𝐹g = 𝐹m => 𝑚𝑔 = 𝐵2 2𝐴 => 𝐵 = √𝑚𝑔𝜇0 = 1,86 T
 2𝜇0 𝐴
 Iz napetostne enačbe za nadomestno magnetno vezje izrazimo zvezo za tok v navitju:
 𝐵
 𝑁𝑖 = 𝐻s𝑙s + 2𝐻δ𝛿 = 𝑙s + 2 𝐵 𝛿 =>
 𝜇r𝜇0 𝜇0
 𝐵 1
 𝑖 = + 2𝛿) = + 2𝛿) √𝑚𝑔𝜇0 = 3,35 A.
 𝜇0𝑁(𝜇𝑙sr 𝜇0𝑁(𝜇𝑙sr 𝐴
3. Po odklopu stikala velja: 𝑢𝐿 + 𝑢𝑅2 = 0 => 𝐿𝑖′ + 𝑅2𝑖 = 0. Delimo z 𝐿 ter uporabimo
 nastavek 𝑖(𝑡) = 𝐴e𝜆𝑡in dobimo:
 𝜆𝐴e𝜆𝑡 + 𝑅2
 𝐿 𝐴e𝜆𝑡 = 0 => 𝐴e𝜆𝑡 (𝜆 + 𝑅𝐿2) = 0 => 𝜆 = −𝑅𝐿2 = −8571 s−1
 Vrednost za A dobimo iz začetnega stanja in mejnih pogojev
 𝑖𝐿(0−) = 𝑈g/𝑅1 = 𝑖𝐶(0+) = 𝐴e𝜆0 = 𝐴 = 1,2 A
 Zanima nas energija, ki se porabi na uporih, od odklopa do časa 𝑡 = 3𝜏. Porablja se le
 energija na uporu 𝑅2. Pri tem si pomagamo s spremenjeno obliko enačbe za tok 𝜆 = −1/𝜏 in
 𝑖(𝑡) = 𝐴e−𝜏𝑡:
 3𝜏 3𝜏 2 3𝜏
 𝑊 = ∫𝑝 d𝑡 = ∫ 𝑖2(𝑡)𝑅2d𝑡 = 𝑅2 ∫ (𝐴e−𝜏𝑡) d𝑡 = 𝑅2𝐴2 ∫ e−2𝜏𝑡d𝑡 =
 0 0 0
 𝜏 + e−2(0) ) (e−6 − 1) = 25,14 mJ.
 𝑊 = 𝑅2𝐴2 (− 𝜏 𝜏 ) = 𝑅2𝐴2 (− 𝐿
 2) (e−2(3𝜏) 2𝑅2
4. Na bremenu se sprošča maksimalna moč, ko je 𝑍 b = 𝑍T∗h. Torej naprej iščemo 𝑍Th.
 Odklopimo vire in poiščemo impedanco med sponkami, na katere bomo priključili breme:
 1
 𝑍𝐶=
 j𝜔𝐶 = −j216,5 Ω; 𝑍Th = 𝑍 𝑅||𝑍 𝐶 = 69,1 − j191,5 Ω;
 ∗
 𝑍B = 𝑍Th = 69,1 + j191,5 Ω => Im(𝑍B) = 191,5 Ω.
## p3
5. Do napetosti v stičišču pridemo preko metode spojiščnih potencialov, kjer vemo, da 𝑈V = 𝑉0
 in poznamo: 𝑈1 = 𝑉1 = 𝑈fej90°, 𝑈2 = 𝑉2 = 𝑈fe−j30° in 𝑈3 = 𝑉3 = 𝑈fe−j150°, ker imamo
 pozitivno fazno zaporedje. Poznamo tudi 𝑈f = √2 230 V.
 𝑉0 −𝑉1
 23 Ω + 𝑉j02−3 Ω𝑉2 + 𝑉−0j 2−3𝑉Ω3 = 0
 𝑉0 −𝑉1 − j(𝑉0 −𝑉2) + j(𝑉0 − 𝑉3) = 0
 𝑉0 = 𝑉1 −j𝑉2 + j𝑉3 = −j238,11 V; 𝑉0 = |𝑉0| = 238,11 V
 = 168,4 V.
 𝑈Vef = 𝑉0
 √2
