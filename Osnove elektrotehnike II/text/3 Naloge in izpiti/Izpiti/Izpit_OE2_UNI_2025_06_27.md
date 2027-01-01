## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 27. 6. 2025
1. Izračunajte magnetni pretok skozi pravokotnik dolžine
 𝑙= 70 m med osema vodnikov. V vodnikih teče homogeni
 tok 𝐼= 200 A.
2. Jedro sestavljata dva kosa feromagnetnega materiala preseka
 𝑆= 3 · 10−4 m2 ter zanemarljive magnetne upornosti. Širina
 zračnih rež je 𝛿 = 2,3 mm. Na jedru je tuljava z 𝑁 = 250 ovoji.
 Izračunajte lastno induktivnost tuljave in magnetno energijo v
 njej, če je tok skozi tuljavo 𝐼 = 4 A.
3. V ravnini vzporedno z vodnikom na oddaljenosti 𝑑 = 10 mm od
 vodnika leži pravokotna zanka širine 𝑎 = 50 mm in dolžine 𝑏 =
 2,2 m. V vodniku je tok 𝐼1 = 1,5 A. Koliko dela opravi zunanja sila
 ob zasuku zanke iz začetne stabilne ravnovesne lege za 90° okrog
 osi, ko je v zanki tok 𝐼2 = 30 A?
4. Med žilo in oklopom ekscentričnega kabla je priključen visokonapetostni izmenični vir, na
 drugem koncu kabla pa sta odprti sponki. Kapacitivnost med žilo in oklopom znaša 𝐶 =
 150 nF, izgubna upornost izolacije med njima pa je 𝑅 = 3,9 GΩ. V nekem trenutku
 visokonapetostni vir odklopimo, ravno takrat je napetost na njegovih sponkah znašala 𝑈0 =
 20 kV. V kolikšnem času po odklopu vira se napetost 𝑢(𝑡) med žilo in oklopom zmanjša na
 1% njene vrednosti ob odklopu?
5. Vezje vzbujamo s harmoničnim signalom 𝑢g frekvence
 𝑓= 50 Hz. Določite potrebno induktivnost tuljave 𝐿, da
 bo fazni kot med napetostjo 𝑢g in tokom 𝑖 enak 𝜑 = 0.
 Vrednosti preostalih elementov v vezju so 𝑅1 = 2 Ω, 𝐶 =
 200 µF in 𝑅2 = 5 Ω.
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 27. 6. 2025, rešitve
1. Izhajamo iz enačb za gostoto magnetnega pretoka zaradi vodnika okroglega preseka. Ker se
 enačba razlikuje glede na to, ali je točka znotraj ali zunaj vodnika, moramo tudi magnetni
 pretok računati ločeno znotraj in zunaj dvovoda. Najprej izračunamo magnetni pretok v
 okolici enega vodnika. Pretok znotraj vodnika je:
 𝑟0
 𝜇0𝑖𝑟
 𝑙 d𝜌 = 𝜇0𝑖𝑙
 𝐵N = 𝜇0𝑖𝜌
 2π𝑟2 => 𝜙N = ∫𝐵N d𝑎 = ∫0 2π𝑟2 4π
 Zunaj okroglega vodnika pa se gostota magnetnega pretoka obnaša enako, kot v okolici
 tokovne premice, zato za pretok zunaj uporabimo kar enačbo za pretok skozi pravokotnik:
 𝜙Z = 𝜇0𝑖𝑙
 2π ln 𝑑𝑟
 Magnetni pretok zaradi obeh vodnikov je enak, zato je skupni pretok:
 𝜙 = 2(𝜙N + 𝜙Z) = 2 𝜇0𝑖𝑙
 2π (12 + ln 𝑑𝑟) = 𝜇π0𝑖 𝑙(12 + ln 82 cm) = 10,6 mWb.
2. Induktivnost navitja je magnetni sklep skozi navitje zaradi toka v njem, ki ga normiramo s
 tokom, ki ta sklep ustvari.
 𝐿= 𝛹
 𝐼= 𝑁𝐼𝜙
 Magnetni pretok 𝜙 skozi tuljavo dobimo preko nadomestnega magnetnega vezja naše
 strukture, kjer upoštevamo, da je magnetna upornost jedra zanemarljiva:
 𝛿
 𝑁𝐼 = 𝜙2𝑅δ = 𝜙 2
 𝜇0𝑆 => 𝜙 = 𝑁𝐼2𝜇𝛿0𝑆
 𝐿 = 𝑁𝜙 = 𝑁2𝜇0𝑆 = 5,12 mH.
 𝐼 2𝛿
 Preko toka in induktivnosti pridemo do energije v tuljavi:
 𝑊m = 1 = 40,10 mJ.
 2 𝐿𝐼2 = 𝑁2𝜇40𝛿𝑆𝐼2
3. Izhajamo iz enačbe za delo magnetne sile za premik zanke in formule za pretok skozi pravokotno
 zanko.
 𝐴m = 𝐼2(𝜙k − 𝜙z) = −𝐴z
 𝜙z = 𝜇0𝐼1𝑏 = 1,183 μWb
 2π ln 𝑎 +𝑑 𝑑
 Po zasuku je vsota magnetnega pretoka skozi zanko enaka 0 (𝜙k = 0). Torej je opravljeno delo za
 premik enako
 𝜇0𝐼1𝑏
 𝐴z = 𝐼2(𝜙z − 𝜙k) = 𝐼2 = 35,5 μJ.
 2π ln 𝑎 +𝑑 𝑑
## p3
4. Koaksialni kabel, s kapacitivnostjo in upornostjo med žilo in plaščem, si lahko
 predstavljamo kot vzporedno vezana upor in kondenzator, ki povezujeta žilo in plašč. Ta
 kabel (kondenzator in upor) je priključen na napetostni vir in ga odklopimo, ko je na njem
 napetost 20 kV, kar predstavlja napetost na kondenzatorju v tistem trenutku. Kondenzator
 se nato prazni preko vzporedno vezanega upora.
 𝑢𝐶(𝑡0) = 𝑈g
 Zaradi lepšega zapisa predpostavimo, da je 𝑡0 = 0 s. Po odklopu napajanja popišemo
 aktualni del vezja oz. pripadajočo zanko z II. K. Z.
 −𝑢𝐶 + 𝑅𝑖 = 0; 𝑖= −𝐶𝑢𝐶′
 𝑢𝐶+ 𝑅𝐶𝑢𝐶′ = 0
 Dobimo homogeno linearno diferencialno enačbo s konstantnimi koeficienti. Vpeljemo
 nastavek 𝑢𝐶 = 𝐴e−(𝑡−𝑡0)/𝜏 in pridobimo časovno konstanto:
 𝜏= 𝑅𝐶
 ter splošno rešitev enačbe:
 𝑢𝐶= 𝐴e−𝑡/𝑅𝐶
 Posebno rešitev določi konstanta, ki je določena z začetnim pogojem:
 𝑢𝐶(𝑡0) = 𝐴e−0/𝑅𝐶 = 𝐴 = 𝑈0 => 𝑢𝐶(𝑡) = 𝑈0e−𝑡/𝑅𝐶
 Iščemo čas, po katerem se bo napetost na kondenzatorju zmanjšala na 1% začetne
 vrednosti:
 𝑢𝐶(𝑡1) = 1%𝑈0 => 0,01 𝑈0 = 𝑈0e−𝑡1/𝑅𝐶
 𝑈0
 ≅ 2694 s ≅ 44,9 min.
 𝑡1 = 𝑅𝐶ln
 0,01𝑈0
5. Ko bo fazni kot napetosti in toka na viru enak 𝜑 = 0, se bo na bremenu porabljala samo
 delovna moč. Torej ima breme v želenem trenutku povsem ohmski značaj in je Im(𝑍) =
 Im(𝑌) = 0. Najprej poiščemo nadomestno impedanco bremena:
 −1 −1
 𝑍= ( 1 + j𝜔𝐶) ) + j𝜔𝐿 + 𝑅2
 + j𝜔𝐿+ 𝑅2 = (1 + j𝜔𝐶𝑅1
 𝑅1 𝑅1
 2
 𝑅1
 𝑍= + j𝜔𝐿 + 𝑅2 = 𝑅2 + 𝑅1 − j𝜔𝐶𝑅1
 1 + j𝜔𝐶𝑅1 1 + (𝜔𝐶𝑅1)2 + j𝜔𝐿
 2
 −𝜔𝐶𝑅1
 Im(𝑍) =
 1 + (𝜔𝐶𝑅1)2 + 𝜔𝐿 = 0
 2 2
 𝐶𝑅1 𝐶𝑅1
 𝐿=
 1 + (𝜔𝐶𝑅1)2 = 1 + (2π𝑓𝐶𝑅1)2 = 787,6 μH.
