## p1
Temeljni pojmi merilne tehnike
 nadaljevanje
© Vse pravice pridržane D Hudoklin
## p2
Merilni postopek
 Ločimo dve vrsti merilnega postopka:
 • analogni, ko se fizikalne veličine zvezno spreminjajo – pri majhni spremembi
 časa se tudi veličina malo spremeni
 • digitalni, ko prave vrednosti ne pripadajo realnim številom temveč naravnim
 (npr. štetje) in to v diskretnih časovnih trenutkih
© Vse pravice pridržane D Hudoklin
## p3
Merilni signal
 • Merilni signal je nosilec informacije
 • Ločimo štiri osnovne vrste merilnih signalov
© Vse pravice pridržane D Hudoklin
## p4
Merilna naprava
 motnja
 vplivne
 veličine
 informacija
 prilagojena za
 odčitek ali prenos
 z(t)
 x(t) u(t) s1(t) prilag. s2(t) izhodna y(t)
 senzor
 člen stopnja
 u, i, R, C, B,…
 frekvenca
 ojačanje amplituda
 slabljenje fazni kot
 preoblikovanje
 srednja vrednost,…
© Vse pravice pridržane D Hudoklin
## p5
Merilni sistem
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
 rekonstrukcija
 ojačanje
 pretvorba v lažje
 mat. obdelava
 slabljenje
 obvl. obliko (u,i) 𝜕
 preoblikovanje avg., ∫,
 𝜕𝑡 , …
© Vse pravice pridržane D Hudoklin
## p6
Digitalni merilni postopek
 Digitalizacija pomeni določanje vrednosti signala v
 u(t)
 diskretnih časovnih točkah s končno ločljivostjo.
 0
 T1 t
  −produkt
 s(t)
 1. del digitalizacije:
  
 časovno vzorčenje analognega signala
 0 t
 TS 2TS
 
 u(t)s(t)
  
 0 TS 2TS
 T1 t
© Vse pravice pridržane D Hudoklin
## p7
Digitalni merilni postopek
 Digitalizacija pomeni določanje vrednosti signala v
 diskretnih časovnih točkah s končno ločljivostjo.
 2. del digitalizacije:
 kvantizacija analogne vrednosti
 npr. za 3 – bitni ADP
© Vse pravice pridržane D Hudoklin
## p8
Digitalni merilni postopek
 Digitalizacija pomeni določanje vrednosti signala v
 diskretnih časovnih točkah s končno ločljivostjo.
 (u(t)s(t))q
 rezultat 1. & 2. dela
 digitalizacije
  
 0 TS 2TS T1 t
© Vse pravice pridržane D Hudoklin
## p9
Digitalni merilni postopek
 Digitalizacija pomeni določanje vrednosti signala v
 diskretnih časovnih točkah s končno ločljivostjo.
 3. del digitalizacije:
 kodiranje
© Vse pravice pridržane D Hudoklin
## p10
Pogreški pri digitalizaciji
 Pri digitalizaciji se pojavi več pogreškov, in sicer zaradi:
 • prenizke frekvence vrorčenja, ko nastane pogrešek zaradi prekrivanja
 • nekoherentnega vzorčenja, ko čas merjenja ni enak mnogokratniku
 periode opazovanega signala
 • ločljivosti v odvisnosti od časa merjenja
 • kvantizacijske ločljivosti
 • …
© Vse pravice pridržane D Hudoklin
## p11
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 y
 𝑦 = 𝐴 sin( 2𝜋𝑓𝑡 + 𝜑)
 Ts
 tri točke - tri neznanke
 t
 T
 Za verno reprodukcijo mora veljati:
 𝑓𝑠 ≥ 2 ⋅𝑓max
 Nyquist-ov (Kotelnikov, Shannon-ov) teorem vzorčenja:
 Za pravilno rekonstrukcijo signala mora biti frekvenca vzorčenja
 dvakrat večja od najvišje frekvence merjenega signala.
© Vse pravice pridržane D Hudoklin
## p12
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 y
 𝑦 = 𝐴 sin( 2𝜋𝑓𝑡 + 𝜑)
 Ts
 tri točke - tri neznanke
 t
 T
 Za verno reprodukcijo mora veljati:
 𝑓𝑠 ≥ 2 ⋅𝑓max
 Nyquist-ova frekvenca:
 𝑓𝑁𝑦𝑞 = 𝑓s
 2
© Vse pravice pridržane D Hudoklin
## p13
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 → lab. vaja MI 1
 y
 𝑦 = 𝐴 sin( 2𝜋𝑓𝑡 + 𝜑)
 Ts
 tri točke - tri neznanke
 t
 T
 Za verno reprodukcijo mora veljati
 𝑓𝑠 ≥ 2 ⋅𝑓max
 y
 rekonstruirani signal
 vzorčeni signal A in sta lahko poljubna
 sicer
 t
© Vse pravice pridržane D Hudoklin
## p14
© Vse pravice pridržane D Hudoklin
## p15
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 u(t) uk(kTs)
 u(t) u(t) u(t) uk(kTs)
 Ts 2Ts 3Ts 4Ts
 T 2T 3T t
 Ts
 T
 Ts - čas med vzorci
 • primer: T = 333 ns, f = 3 MHz
 T‘ = 3·T = 4·Ts
 navidezna
 frekvenca
 Ts = 250 ns, fs = 4 MHz f‘ = fs – f = 1MHz
© Vse pravice pridržane D Hudoklin
## p16
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 y
 +f
 Ts
 𝑓𝑠≥𝑓≥1
 2 𝑓𝑠
 T t
 𝑓′ = 𝑓−𝑓𝑠
 T ‘
 y
 Ts 3
 2 𝑓𝑠 ≥ 𝑓 ≥ 𝑓𝑠
 t
 T
 𝑓′ = 𝑓−𝑓𝑠
 T ‘
© Vse pravice pridržane D Hudoklin
## p17
© Vse pravice pridržane D Hudoklin
## p18
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 y
 Ts
 𝑓𝑠≥𝑓≥1
 2 𝑓𝑠
 T t
 𝑓′ = 𝑓𝑠 −𝑓
 T ‘
 V splošnem moramo najti taka k in n ∈ ℕ, da velja:
 𝑓′ = 𝑓−𝑘𝑓𝑠 ≤ 1
 2 𝑓𝑠
© Vse pravice pridržane D Hudoklin
## p19
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 fs = 10 MHz
 Zaslon spektr. analiz.
 0 1 2 3
 f - pravi signal
 f ‘ – rekonstruiran
 f ‘ = f
 fs – vzorčna frekv.
 3
 𝑓𝑠
 0 𝑓𝑠
 2 𝑓𝑠
 2
 𝑓 ≤ 𝑓𝑠 prava reprodukcija signala
 2
© Vse pravice pridržane D Hudoklin
## p20
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 fs = 10 MHz
 Zaslon spektr. analiz.
 0 1 2 3
 f ‘ = 4 MHz f = 6 MHz
 3
 𝑓𝑠
 0 𝑓𝑠
 2 𝑓𝑠
 2
 𝑓′ = 𝑓𝑠 − 𝑓 = 10MHz − 6MHz = 4MHz
© Vse pravice pridržane D Hudoklin
## p21
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 fs = 10 MHz
 Zaslon spektr. analiz.
 0 1 2 3
 f ‘ = 1 MHz f = 11 MHz
 3
 𝑓𝑠
 0 𝑓𝑠
 2 𝑓𝑠
 2
 11MHz −10MHz = 1MHz
 𝑓′ = 𝑓 − 𝑓𝑠 = ?
© Vse pravice pridržane D Hudoklin
## p22
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 → lab. vaja 3
 Pravokotni signal:
 f = 2.2 kHz, 𝑢ො=5 V
 Fourierova vrsta
 𝑢 𝑡 = 5 V 4
 𝜋 sin 𝜔𝑡 + 13 sin 3𝜔𝑡 + 15 sin 5𝜔𝑡 + ⋯
 U
 frekvenčni prostor
 f
 f1 3f1 5f1 7f1 9f1
 2,2 kHz 6,6 kHz 11 kHz 15,4 kHz 19,8 kHz
 fs = 20 kHz → fs/2 = 10 kHz
 fi = (2.2, 6.6, 11.0, 15.4, 19.8, 24.2, 28.6,…) kHz
 6.6, 9.0, 4.6, 0.2, 4.2, 8.6,…) kHz
 f‘i =(2.2,
© Vse pravice pridržane D Hudoklin
## p23
Pogreški pri digitalizaciji
 Navideznost zaradi prenizke frekvence vzorčenja:
 Kako se izogniti pogrešku zaradi prenizke fs?
 Z uporabo predvzorčevalnih filtrov (filtri proti navideznosti – anti-aliasing filters), ki omejijo
 največjo frekvenco v signalu na polovico vzorčne frekvence – Nyquistovo frekvenco.
© Vse pravice pridržane D Hudoklin
## p24
Pogreški pri digitalizaciji - nekoherenca
 Vpliv časa merjenja TM na efektivno vrednost sinusnega signala
 TM1=T 𝑡0+𝑇M1 𝑡0+𝑇M1 𝑡0+𝑇M1
 1 1 1
 𝑈 = න 𝑢2 𝑡 𝑑𝑡 = න 𝑢ො2 sin2 𝜔𝑡𝑑𝑡 = 𝑢ො න sin2 𝜔𝑡𝑑𝑡
 𝑇M1 𝑇M1 𝑇M1
 𝑡0 𝑡0 𝑡0
 𝑢/V
 𝑢2 𝑡
 1
 𝑈
 𝑢2 𝑡
 𝑡
 0
 𝑡0 𝑡0 + 𝑇
 𝑢 𝑡
© Vse pravice pridržane D Hudoklin
## p25
Pogreški pri digitalizaciji - nekoherenca
 Vpliv časa merjenja TM na efektivno vrednost sinusnega signala
 𝑡0+𝑇M1 𝑡0+𝑇M1 𝑡0+𝑇M1
 TM1=T
 1 1 1 − cos 2𝜔𝑡 1
 = 𝑢ො න sin2 𝜔𝑡𝑑𝑡 = 𝑢ො න 𝑑𝑡 = 𝑢ො 𝑡 − 1 อ
 2 2𝜔 sin 2𝜔𝑡
 𝑇M1 𝑇M1 2𝑇M1
 𝑡0 𝑡0 𝑡0
 1 1
 = 𝑢ො = 𝑢ො
 𝑇M1 − 1 𝑇M1 = 𝑢ො
 2𝜔 sin 2𝜔 𝑡0 + 𝑇M1 − sin 2𝜔 𝑡0
 2𝑇M1 2𝑇M1
 2
 = 0, če 𝑇M1 = 𝑇
 1
 0
© Vse pravice pridržane D Hudoklin
## p26
Pogreški pri digitalizaciji - nekoherenca
 Vpliv časa merjenja TM na efektivno vrednost sinusnega signala
 TM2≠T
 𝑡0+𝑇M2 𝑡0+𝑇M2
 1 1
 𝑈′ = 𝑢ො න sin2 𝜔𝑡𝑑𝑡 = 𝑢ො 𝑡 − 1 อ
 2𝜔 sin 2𝜔𝑡
 𝑇M2 2𝑇M2
 𝑡0 𝑡0
 𝑢/V
 𝑢2 𝑡
 1
 𝑈′
 𝑈
 𝑢2 𝑡
 𝑢2 𝑡
 𝑡
 0
 𝑡0 𝑡0 + 𝑇𝑡𝑀0 ,+2 𝑇
 𝑢 𝑡
© Vse pravice pridržane D Hudoklin
## p27
Pogreški pri digitalizaciji - nekoherenca
 Vpliv časa merjenja TM na efektivno vrednost sinusnega signala
 TM2≠T
 𝑡0+𝑇M2 𝑡0+𝑇M2
 1 1
 𝑈′ = 𝑢ො න sin2 𝜔𝑡𝑑𝑡 = 𝑢ො 𝑡 − 1 อ
 2𝜔 sin 2𝜔𝑡
 𝑇M2 2𝑇M1
 𝑡0 𝑡0
 1
 = 𝑢ො
 𝑇M2 − 1
 2𝜔 sin 2𝜔 𝑡0 + 𝑇M2 − sin 2𝜔 𝑡0
 2 𝑇M2
 ≠ 0, če 𝑇M2 = 𝑇
 1
 upoštevamo:
 = 𝑢ො 1 −
 cos 2𝜔𝑡0 + 𝜔𝑇𝑀2 sin 𝜔𝑇M2
 2 𝜔𝑇M2 sin 𝛼 − sin 𝛽 = 2 cos 𝛼 + 𝛽 sin 𝛼 − 𝛽
 2 2
© Vse pravice pridržane D Hudoklin
## p28
Pogreški pri digitalizaciji - nekoherenca
 Vpliv časa merjenja TM na efektivno vrednost sinusnega signala
 TM2≠T
 1
 … 𝑈′ = 𝑢ො 1 −
 cos 2𝜔𝑡0 + 𝜔𝑇M2 sin 𝜔𝑇M2
 2 𝜔𝑇M2
 Pogrešek pri merjenju je zato:
 1
 𝐸 = 𝑈′ − 𝑈 = 𝑢ො 1 −
 cos 2𝜔𝑡0 + 𝜔𝑇M2 sin 𝜔𝑇M2 − 1
 2 𝜔𝑇M2
 In največji pogrešek Emax, ko je cos(·)=1:
 1 − sin 𝜔𝑇M2 − 1
 𝐸max = 𝑢ො
 2 𝜔𝑇M2
© Vse pravice pridržane D Hudoklin
## p29
Pogreški pri digitalizaciji - nekoherenca
 Vpliv časa merjenja TM na efektivno vrednost sinusnega signala
 U
 Emax
 TM2≠T 1,0
  TM
 sinc 2π
 0,8
 T 
  
 0,6
 U
 0,4 Emax
 0,2
 0
 0,5 1,0 1,5 2,0 2,5 3,0
 −0,2 TM T
 −0,4
 −0,6
 U
 −0,8 Emax
 −1,0
 In največji pogrešek Emax, ko je cos(·)=1:
 1 − sin 𝜔𝑇M2 − 1 = 𝑢ො
 𝐸max = 𝑢ො 1 − sinc 𝜔𝑇M2 − 1
 2 𝜔𝑇M2 2
© Vse pravice pridržane D Hudoklin
## p30
Pogreški pri digitalizaciji - nekoherenca
 Koliko največ lahko kaže voltmeter, ki meri efektivno vrednost napetosti oblike 𝑢 𝑡 ΤV = 5 sin 200π 𝑡Τs .
 Zgled
 Koliko je tedaj relativni pogrešek zaradi nekoherentnega merjenja, če ima voltmeter merilni čas nastavljen na
 1Τ60 Hz?
 neevropske razmere 𝑇M =
 𝐸max = 𝑈 1 − sinc 𝜔𝑇M2 − 1
 𝑇
 1 5 V
 𝜔 = ?200π Τs 𝑓 = 100 Hz prava ef. napetost signala, 𝑈 = 𝑢2 𝑡 𝑑𝑡 = 𝑢ො = = 5,536 V
 𝑇න 2
 0 2
 𝐸max = 𝑈 1 − sin 𝜔𝑇M − 1 = 5,536 V ∙ 0,0405 = 0,143 V
 𝜔𝑇M
 Koliko največ lahko kaže voltmeter? Koliko je relativni pogrešek zaradi nekoherence?
 𝑇M 𝐸max
 1
 = = 0,143 V
 න 𝑒max = 𝑈max −𝑈
 𝑢2 𝑡 𝑑𝑡 = 5,536 V + 0,143 V = 3,679 V 𝑈 5,536 V = 2,6 %
 𝑈max = 𝑈
 𝑇M 0
© Vse pravice pridržane D Hudoklin
