## p1
Temeljni pojmi merilne tehnike
 nadaljevanje
© Vse pravice pridržane D Hudoklin
## p2
Osnovni parametri časovno
 spremenljivih veličin
 Veličine, ki jih merimo, se v splošnem spreminjajo – dinamičneveličine
 • Če se veličine s časom zelo počasi spreminjajo, jih imenujemo kvazistatične.
 Delimo jih še na to, ali lahko matematično opišemo trenutne vrednosti veličin ali ne:
 • deterministične
 • nedeterministične – naključne (stohastične)
© Vse pravice pridržane D Hudoklin
## p3
Osnovni parametri časovno
 spremenljivih veličin
 deterministični nedeterministični
 Kadar se pomembni parametri dinamičnih veličin
 opisujemo jih v časovnem in opisujemo jih v frekvenčnem
 (srednja vrednost, efektivna vrednost itn.) s časom
 frekvenčnem prostoru prostoru
 spreminjajo, ločimo signale na:
 periodični
 • stacionarne
 • nestacionarne
 npr. termični šum v uporih
 neperiodični
 dušeno nihanje npr. govor, glasba
© Vse pravice pridržane D Hudoklin
## p4
Osnovni parametri časovno
 spremenljivih veličin
 Periodične veličine
 Pulzirajoča veličina je sestavljena
 iz enosmerne in izmenične
 komponente:
 = +
© Vse pravice pridržane D Hudoklin
## p5
Osnovni parametri časovno
 spremenljivih veličin
 Maksimalno vrednost označujemo z 𝒙ෝ ali xm,
 Minimalno vrednost označujemo z 𝒙෕ ali xmin,
 Enosmerno komponento označujemoz X0 ali XDC
 Izmenično komp. pa z xa ali xAC
 Aritmetična srednja vrednost – povprečna vrednost – je enaka enosmerni komponenti:
 𝑇
 𝑥 = 1
 𝑥 𝑡 d𝑡 = 𝑋0
 𝑇න
 0
© Vse pravice pridržane D Hudoklin
## p6
Osnovni parametri časovno
 spremenljivih veličin
 𝑇
 1
 𝑋= 𝑥2 𝑡 d𝑡
 Efektivna vrednost pulzirajoče veličine:
 𝑇න
 0
 Če upoštevamo 𝑥 𝑡 = 𝑋0 + 𝑥a 𝑡 , dobimo:
 𝑇 𝑇 𝑇
 1
 𝑋 = 2d𝑡+ 1 2 𝑡 d𝑡
 𝑋0 2𝑋0𝑥a 𝑡 d𝑡+ 1 𝑥a
 𝑇න 𝑇න 𝑇න
 0 0 0
 → lab. vaja 3
 0
 2
 𝑋=
 𝑋02 + 𝑋a
© Vse pravice pridržane D Hudoklin
## p7
Osnovni parametri časovno
 spremenljivih veličin
 Zgled
 Na voltmeter, ki meri pravilno efektivno vrednost (true RMS), je priključena pulzirajoča napetost 𝑢, ki je prikazana
 na grafu.
 10
 Koliko kaže voltmeter, če je meri le enosmerno komponento (nastavitev DC oz. …)?
 𝑇
 1
 𝑢𝑑𝑡=
 𝑈V,DC = 𝑢ത = 1
 𝑇 න 4 ms 10 V ∙ 1 ms = 2,5 V
 0
© Vse pravice pridržane D Hudoklin
## p8
Osnovni parametri časovno
 spremenljivih veličin
 Zgled
 Na voltmeter, ki meri pravilno efektivno vrednost (true RMS), je priključena pulzirajoča napetost 𝑢, ki je prikazana
 na grafu.
 10
 Koliko kaže, če ima blokirano enosmerno komponento (nastavitev AC oz. ~)?
 𝑇 1 ms 4 ms
 1 1
 𝑢 − 𝑢ത 2 𝑑𝑡 = 10 V − 2,5 V 2 𝑑𝑡 + න 0 V − 2,5 V 2 𝑑𝑡 =
 𝑈V,AC =
 4 ms න
 𝑇 න 0 1 ms
 0
 1
 =
 4 ms 7,52V2 ∙ 1 ms + 2,52V2 ∙ 3 ms = 4,33 V
© Vse pravice pridržane D Hudoklin
## p9
Osnovni parametri časovno
 spremenljivih veličin
 Zgled
 Na voltmeter, ki meri pravilno efektivno vrednost (true RMS), je priključena pulzirajoča napetost 𝑢, ki je prikazana
 na grafu.
 10
 Koliko kaže, če meri celotno 𝑢, skupaj z enosmerno in izmenično komponento
 (nastavitev DCAC oz. ~ഥ)?
 𝑇 1 ms 4 ms
 1 1 1
 𝑢2 𝑑𝑡 = 𝑢ො2 𝑑𝑡 + න 02 𝑑𝑡 =
 𝑈V,DCAC = 𝑈 =
 4 ms න 4 ms 10 V 2 ∙ 1 ms = 5,00 V
 𝑇 න 0 1 ms
 0
 2 2
 lahko tudi: = 4,33 V 2 + 2,5 V 2 = 5,00 V
 𝑈V,DCAC = 𝑈V,AC + 𝑈V,DC
© Vse pravice pridržane D Hudoklin
## p10
Osnovni parametri časovno
 spremenljivih veličin
 Zgled
 Na voltmeter, ki meri pravilno efektivno vrednost (true RMS), je priključena pulzirajoča napetost 𝑢, ki je prikazana
 na grafu.
 10
 𝑈DC = 𝑢ത = 2,5 V
 𝑈AC = 4,33 V
 𝑈DCAC = 𝑈 = 5,00 V
© Vse pravice pridržane D Hudoklin
## p11
Osnovni parametri časovno
 spremenljivih veličin
 Če pulzirajoča veličina ne spreminja predznaka, jo imenujemo valovitaveličina.
 Kadar je enosmerna komponenta primarnega pomena, podamo valovitost na tri načine:
 𝑝 = 𝑋a
 pulzacijski faktor
 𝑋
 𝑥ො
 temenska valovitost 𝑞 =
 𝑋0
 efektivna valovitost 𝑟 = 𝑋a
 𝑋0
 najbolj pogosto
 uporabljen faktor
© Vse pravice pridržane D Hudoklin
## p12
Osnovni parametri časovno
 spremenljivih veličin
 Izmenične veličine
 Sestavljena je iz osnovne komponente 𝑥1
 in harmonskih komponent (npr.: 𝑥3, 𝑥5,…
 Fourierova vrsta).
© Vse pravice pridržane D Hudoklin
## p13
Osnovni parametri časovno
 spremenljivih veličin
 Izmenične veličine
 Delež osnovne komponente: – kolikšna je efektivna vrednost osnovne
 f = X1 / X
 komponente v primerjavi s celotno efektivno vrednostjo.
 Harmonsko popačenje (harmonski faktor, faktor distorzije, faktor popačenja, klirr
 faktor, THD – Total harmonic distortion):
 2 + ⋯ 2
 𝑋22 + 𝑋3
 𝑋2 −𝑋1 → lab. vaja MI 5
 = =
 𝑇𝐻𝐷IEC = 𝑋h
 𝑋1 𝑋1 𝑋1
 2
 𝑋2 −𝑋1
 – glede na celotno efektivno vred.
 𝑇𝐻𝐷DIN = 𝑋h
 𝑋= 𝑋
© Vse pravice pridržane D Hudoklin
## p14
Osnovni parametri časovno
 spremenljivih veličin
 Izmenične veličine
 𝑥ො
 Temenski faktor
 𝐶= 𝑥ො = 2
 𝑥ොΤ 2 =
 𝑋
 za sinusno obliko
 → pomemben parameter za instrumente z usmerniki, ki se odzivajo
 na temenske vrednosti (ang. crest factor)
© Vse pravice pridržane D Hudoklin
## p15
Osnovni parametri časovno
 spremenljivih veličin
 Izmenične veličine
 𝑇
 Večina enosmernih instrumentov s polprevodniškim usmernikom
 𝑥 = 1 𝑥 𝑡 d𝑡
 𝑋𝑟=
 se odziva na usmerjeno vrednost:
 𝑇න
 0
 Za sinusno veličino zapišemo:
 •
 𝑇Τ2
 , ker sta obe polperiodi enaki
 𝑥 = 2 𝑥 𝑡 d𝑡
 𝑋𝑟=
 𝑇න
 0
 𝑇Τ2
 𝑇Τ2
 = 2 𝑥ො sin 𝜔𝑡 d𝑡 = 2𝑥ො cos 𝜔𝑡ቚ = 2
 𝑇න 𝜔𝑇 0
 𝜋𝑥ො
 0
 Oblikovni faktor (npr. za instrumente z usmerniki)
 𝑥ොΤ 2 𝜋
 = ≈ 1,11
 𝐹= 𝑋
 2𝑥ොΤ𝜋=
 2 2
 𝑋𝑟
 za sinusno obliko
© Vse pravice pridržane D Hudoklin
## p16
Osnovni parametri časovno
 spremenljivih veličin
 Neperiodične veličine
 • se ne obnavljajo identično v enakih časovnih intervalih
 • za opis prehodnih pojavov.
 dušeno nihanje kot odziv na impulz.
© Vse pravice pridržane D Hudoklin
## p17
Osnovni parametri časovno
 spremenljivih veličin
 Parametri pulzov
 izhodiščna parametra:
 •
 osnovni ali spodnji nivo (ubase, 0%)
 •
 zgornji nivo (utop, 100%)
© Vse pravice pridržane D Hudoklin
## p18
Osnovni parametri časovno
 spremenljivih veličin
 Parametri pulzov
 Z obema izhodiščnima nivojema 0% in 100% sta določena tudi nivoja 10% in 90% za
 določitev dvižnega časa Tr in upadnega časa Tf .
 Nivo 50% določa širino pulza Tw - za merjenje in določanje periode, frekvence in relativne širine pulza
© Vse pravice pridržane D Hudoklin
## p19
© Vse pravice pridržane D Hudoklin
## p20
Zajem in priprava signalov
 • Zmanjšanje napetostnih signalov
 • Napetostni delilniki
 • Prireditev signalov za instrumente z odzivom na povprečno vrednost
 • Zajem napetostnih signalov
 • Zmanjšanje in prireditev tokovnih signalov
 • Tokovni delilnik s souporom
 • Tokovni merilni transformator (tokovnik)
 • Posredno merjenje toka z uporabo magnetnega kroga
 • Merilni mostiči R1 R3
 • Enosmerni mostič
 N
 U0
 • Izmenični mostič
 R2 R4
 • Kompenzatorji
© Vse pravice pridržane D Hudoklin
## p21
Zajem in priprava signalov
 rekonstruirani
 vhodna veličina
 vmesna veličina vmesna veličina grobi podatki
 podatki
 resnična
 vrednost
 zaznavalo priprava primerjava, obdelava
 (senzor) signalov A/D signalov
 merilni pretvornik merjenje
 izhodna veličina
 primerjava z enoto
 izmerjena vrednost
 'prikaz'
© Vse pravice pridržane D Hudoklin
## p22
Zmanjšanje (atenuacija) signalov
 Uporovni delilnik
 𝑅2
 𝑘 = 𝑢izh =
 𝑢vh 𝑅1 + 𝑅2
 𝑅1
 𝑢vh
 𝑢izh
 V
 𝑅2
© Vse pravice pridržane D Hudoklin
## p23
Zmanjšanje signalov
 Uporovni delilnik - razširitev območja
 Merilni doseg se razširi za 100:1
 𝑈= 𝑈v
 𝑅1 + 𝑅2 + 𝑅v
 90 MΩ
 𝑅1
 𝑅v
 𝑈v
 𝑈=
 𝟏𝟎𝟎∙𝑈v
 1 MΩ 90 MΩ + 9 MΩ + 1 MΩ =
 9 MΩ
 𝑈 𝑅2
 1 MΩ
 V V istem razmerju se poveča notranja upornost.
 𝑅v 𝑈v
© Vse pravice pridržane D Hudoklin
## p24
Zmanjšanje signalov
 Kapacitivni napetostni delilnik
 Za visoke napetosti, nad 150 kV - velika vhodna impedanca
 problem, če je Rv premajhen
 𝐶1
 𝑈vh
 V
 𝐶2 𝑈v
© Vse pravice pridržane D Hudoklin
## p25
Zmanjšanje signalov
 Kapacitivni napetostni delilnik
 Za visoke napetosti, nad 150 kV - velika vhodna impedanca
 problem, če je Rv premajhen
 𝐶1
 Zmanjšamo vpliv Rv v razmerju transformatorja
 𝐼v1 𝐼v2
 𝑈vh
 2
 𝑍v1
 𝑈v, 𝑍v 𝑈𝐶2 𝐼v1 𝑁1
 V
 𝐶2
 = 𝑁1 , = 𝑁2
 → 𝑍v1=
 𝑈v 𝑁2 𝐼v2 𝑁1
 𝑍v 𝑁2
© Vse pravice pridržane D Hudoklin
## p26
Zmanjšanje signalov
 Induktivni napetostni delilnik
 Zelo natančno nastavljanje - zelo nizko lezenje
 Možnost kaskade
 𝑈2 = 0,68351 𝑈1
© Vse pravice pridržane D Hudoklin
## p27
Zmanjšanje signalov
 Napetostni merilni transformatorji
 → lab. vaja 9
 𝑈𝑝 = 𝐾𝑢𝑈𝑠 𝐾𝑢 = 𝑈𝑝𝑛
 𝑈𝑠𝑛
© Vse pravice pridržane D Hudoklin
## p28
Zmanjšanje signalov
 Napetostni merilni transformatorji
 pogreški prestave in kotni pogreški
 → lab. vaja 9
 𝑒 = 𝐾𝑛−𝐾
 𝐾
 IEC standard 186-1987
 razred točnosti 0,1 0,2 0,5 1 3
 meje napetostnega
 ±0,1% ±0,2% ±0,5% ±1,0% ±3,0%
 pogreška
 meje kotnega
 pogreška ±5′ ±10′ ±20′ ±40′ /
© Vse pravice pridržane D Hudoklin
## p29
Ojačanje signalov
 Ojačevalnik
 lahko diferencialni
 včasih samo
 ojačevalnik operacijski ojačevalnik
 ali instrumentacijski
 simbolično
 𝑈+
 +
 𝑢vh
 −
 𝑢izh
 𝑈−
 𝑘𝑈 zelo velik
 𝑘𝑈 = 𝐺 = 𝐴 = 𝑢izh
 𝑢vh
 vhodna up. zelo velika
 G>1 → ojačanje
 G<1 → slabljenje
© Vse pravice pridržane D Hudoklin
## p30
Prireditev signalov
 Polvalno usmerjanje
 𝑢
 𝑡
 0
 𝑇 𝑇
 2
 𝑢V
 𝑢
 V 𝑢v
 𝑢V
 𝑡
 0
 𝑇 𝑇
 2
 𝑇 𝑇Τ2 𝑇Τ2
 2
 𝑢vd𝑡 = 1 𝑢d𝑡 = 𝑢ො 𝑠𝑖𝑛𝜔𝑡d𝑡 = 𝑢ො
 𝑢V = 1
 𝑇න 𝑇න 𝑇න 𝜋=𝜋𝑈
 0 0 0
© Vse pravice pridržane D Hudoklin
## p31
Prireditev signalov
 Polnovalno usmerjanje
 𝑢
 𝑡
 0
 𝑇 𝑇
 2
 V 𝑢v
 𝑢V
 𝑢V
 𝑢
 𝑡
 0
 𝑇 𝑇
 2
 𝜋
 od prej: 𝑈 =
 𝑢V = 2 𝑢v = 𝐹0𝑈r ≈ 1,11 𝑈r
 𝜋𝑢ො 2 2
© Vse pravice pridržane D Hudoklin
## p32
Prireditev signalov
 Polnovalno usmerjanje
 pogrešek, če 𝑢 𝑡 ni
 za pravokotno obliko
 sinusne oblike
 𝑒 = 𝑈𝑟 ⋅𝐹0 −𝑈𝑟 = 𝟏𝟏%
 𝑒 = 𝑈𝑟 ⋅𝐹0 −𝑈
 𝑈 𝑈𝑟
© Vse pravice pridržane D Hudoklin
## p33
Prireditev signalov
 Odziv na temensko vrednost
 𝑢V
 𝑖
 𝑡
 𝑖
 0
 𝑢 V 𝑢v
 𝐶
 𝑢
© Vse pravice pridržane D Hudoklin
## p34
© Vse pravice pridržane D Hudoklin
## p35
Zajem napetostnih signalov
 Npr. zajem (merjenje) signala G17
 AD pretvorba
 (osciloskop, MM,…)
 vir: keysight.com
© Vse pravice pridržane D Hudoklin
## p36
Zajem napetostnih signalov
 Kaj bi bilo idealno merjenje?
 Npr. zajem (merjenje) signala G17 • brez popačenja signala, e=0
 AD pretvorba
 (osciloskop, MM,…) • brez obremenitve vira signala
 • brez slabljenja signala
 • neskončna pasovna širina
 • nespremenjena faza
 • popolna imunost na šum
 • priročnost, enostavnost in varnost
 priključevanja
© Vse pravice pridržane D Hudoklin
## p37
Zajem napetostnih signalov
 Kaj bi bilo idealno merjenje?
 • brez popačenja signala, e=0
 Realnost
 AD pretvorba
 (osciloskop, MM,…) • brez obremenitve vira signala
 𝑅z j𝜔𝐿
 • brez slabljenja signala
 1
 𝑅v 1
 𝑅vh • neskončna pasovna širina
 𝑢x j𝜔𝐶
 𝑅th
 j𝜔𝐶vh
 • nespremenjena faza
 • popolna imunost na šum
 • priročnost, enostavnost in varnost
 priključevanja
© Vse pravice pridržane D Hudoklin
## p38
Zajem napetostnih signalov
 Popačenje signala
 Pasivna sonda
 𝐶v = 𝐶k + 𝐶o + 𝐶pr
 konica sonde
 1
 𝐶s
 ԡ
 𝑅v
 priključek 𝑈2 𝑍v
 𝑗𝜔𝐶v
 = = =
 sonde
 1 1
 𝑈1 𝑍v + 𝑍s
 ԡ + ԡ
 𝑅s 𝑅v
 𝑗𝜔𝐶s 𝑗𝜔𝐶v
 𝑅s
 𝑢1 𝑢2 𝑅v 𝑅v
 𝑅th
 𝐶k 𝐶pr 𝐶o
 𝑗𝜔𝐶v𝑅v + 1
 =
 𝑅s 𝑅v
 𝑗𝜔𝐶s𝑅s + 1 + 𝑗𝜔𝐶v𝑅v + 1
 osciloskop
 Če Cpr nastavimo tako, da velja
 ,
 𝑅s𝐶s = 𝑅v𝐶v
 𝑈2 𝑅v 1 1 𝐶s
 S tem kompenziramo sondo, da je
 dobimo = =
 = =
 𝑅s 𝐶v
 𝑈1 𝑅s + 𝑅v + 1 + 1 𝐶s + 𝐶v
 u2 neodvisna od f.
 𝑅v 𝐶s
© Vse pravice pridržane D Hudoklin
## p39
Zajem napetostnih signalov
 Kompenzacije napetostne sonde
 Pasivna sonda
 konica sonde
 𝐶s
 priključek
 sonde
 𝑅s
 𝑢1 𝑢2 𝑅v
 𝐶k 𝐶pr 𝐶o
 osciloskop
 vir: YT, Keysight Hands-on
 𝑅𝑠𝐶𝑠 < 𝑅𝑣𝐶𝑣 𝑅𝑠𝐶𝑠 > 𝑅𝑣𝐶𝑣 𝑅𝑠𝐶𝑠 = 𝑅𝑣𝐶𝑣
© Vse pravice pridržane D Hudoklin
