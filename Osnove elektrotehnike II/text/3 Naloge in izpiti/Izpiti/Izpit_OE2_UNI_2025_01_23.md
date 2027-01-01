## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 23. 1. 2025
 1. V krožnem ovoju polmera 𝑟 = 50 cm je tok 𝑖 = 12 A. Izračunajte absolutno vrednost
 gostote magnetnega pretoka v točki v osi ovoja, ki je od oboda ovoja oddaljena 𝑑 =
 130 cm.
 2. Vsaka žica v snopu vodi sedmino enosmernega toka 𝑖 = 70 A. Izrazite pretok skozi
 prerez B-B' na dolžini 𝑙 = 300 m vzdolž snopa.
 3. Linearno magnetno jedro relativne
 permeabilnosti 𝜇r = 600, srednje dolžine 𝑙s =
 40 cm ter ploščine preseka 𝑆 = 2 cm2 ima zračno
 režo širine 𝛿 = 1 mm. Jedro vzbujamo s tokom
 𝐼= 2,5 A skozi navitje z 𝑁 = 1000 ovoji.
 Kolikšna je magnetna napetost na zračni reži?
 Stresanje polja ob reži zanemarite.
 4. Tuljava z induktivnostjo 𝐿1 = 20 mH
 je priključena na harmoničen vir
 napetosti 𝑢1(𝑡) = 200 cos(𝜔𝑡) V.
 Določite napetost 𝑢2(𝑡) v trenutku
 𝑡1 = 13 ms, če so vrednosti preostalih
 elementov v vezju 𝐿2 = 17 mH, 𝑀 =
 9 mH, 𝑅2 = 15 Ω in 𝜔 = 1000 rad s−1.
 5. Ob času 0 odklopimo stikalo. Določi tok 𝑖2
 skozi upor 𝑅2 ob 𝑡1 = 4 ms po odklopu
 stikala.
 𝑈g = 12 V, R1 = 2 Ω, 𝑅2 = 4 Ω, C = 2 mF
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 23. 1. 2025, rešitve
 1. Smiselno uporabimo formulo za magnetno polje v osi ovoja in dobimo:
 |𝐁| = 𝜇0𝑖𝑟2
 2𝑑3 = 0,86 μT.
 2. Pretok 𝜙2 skozi prerez B-B' je zaradi tokov v desnih štirih vodnikih zaradi simetrije
 deležev do prereza B-B' enak nič, zaradi tokov od levih treh pa je
 ⁄ )
 𝜙2 = 0 + 𝜇0𝑙(𝑖 7 (2 ln 2𝑟√3 + ln 4𝑟
 2π 2𝑟 2𝑟) = 1𝜇40𝑙π𝑖 (ln 3 + ln 2) = 1𝜇04𝑙π𝑖 ln 6 = 1,075 mWb.
 3. Magnetna upornost jedra in zračne reže je
 𝑙s
 𝑅m = 𝑅j + 𝑅z =
 𝜇0𝜇r𝑆 + 𝜇𝛿0𝑆 = 𝑙s𝜇+0𝜇𝜇r𝑆r𝛿.
 Magnetni pretok v jedru je 𝜙 = 𝛩g/𝑅m = 𝑁𝐼/𝑅m, magnetna napetost na zračni reži je
 𝜇r𝛿
 𝛩z = 𝜙𝑅z = 𝑁𝐼
 𝑙s + 𝜇r𝛿 = 1500 A.
 4. Za harmoničen vir na vhodu določimo kompleksno napetosti 𝑈1 = 200 V.
 Zančni enačbi vezja sta:
 𝑈1 = j𝜔𝐿1𝐼1 + j𝜔𝑀𝐼2
 𝑈2 = j𝜔𝑀𝐼1 + j𝜔𝐿2𝐼2
 Ker je 𝐼2 = 0, je kompleksna napetost na izhodu:
 = 𝑀
 𝑈2 = j𝜔𝑀 𝑈1 𝑈1 = 90 V,
 j𝜔𝐿1 𝐿1
 iz časovnega zapisa pa določimo:
 𝑢2(𝑡1) = 90 cos(𝜔𝑡1) V = 81,7 V.
 5. Pred odklopom prek kondenzatorja ne teče tok, celoten tok i teče preko obeh uporov:
 𝑈g
 𝑖(0−) = 𝑖2(0−) = = 2 A.
 𝑅1 + 𝑅2
 Kondenzator je torej nabit z napetostjo 𝑢𝐶(0−) = 𝑖𝑅2 = 8 V.
 Po odklopu velja 𝑖𝐶(𝑡) + 𝑖2(𝑡) = 0, kar nas pripelje do homogene diferencialne enačbe:
 𝐶𝑢𝐶′ + 𝑢𝐶 = 0.
 𝑅2
 −1 𝑡
 𝐶𝑅2 .
 Rešitev iščemo z nastavkom 𝑢𝐶 = 𝐴e𝜆𝑡 in dobimo 𝑢𝐶(𝑡) = 𝐴e
 Upoštevajoč začetni pogoj 𝑢𝐶(0+) = 𝑢𝐶(0−) = 8 V in dobimo:
 − 1 𝑡 − 1 𝑡
 𝐶𝑅2 = 8 e 𝐶𝑅2 V.
 𝑢𝐶(𝑡) = 𝑢𝐶(0−) e
 − 1𝑡
 𝐶𝑅2, oziroma:
 Za tok i2 velja: 𝑖2(𝑡) = −𝑖𝐶(𝑡) = −𝐶𝑢C′ (𝑡) = (𝑢𝐶(𝑡)/𝑅2)e
 − 1 𝑡1
 𝐶𝑅2 A = 2 e−12 = 1,21 A.
 𝑖2(𝑡1 = 4 ms) = 2 e
