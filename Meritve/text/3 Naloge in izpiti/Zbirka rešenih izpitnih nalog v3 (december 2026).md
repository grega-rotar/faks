## p1
MERITVE
 Zbirka rešenih izpitnih nalog (v3)
 december 2026
 Gregor Geršak, Domen Hudoklin, Gaber Begeš, Dušan Agrež
Kazalo
Sistem enot . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2
Tip B vrednotenja merilne negotovosti . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7
Standardna merilna negotovost in merilni rezultat . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 16
Preskušanje in umerjanje instrumentov . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 31
Vključitev merilnih instrumentov in sistematični pogrešek . . . . . . . . . . . . . . . . . . . . . . . . 43
Obratovalne lastnosti merilnih naprav . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 60
Statične merilne lastnosti naprav . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 67
Dinamične merilne lastnosti . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 81
Parametri časovno spremenljivih veličin . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 92
Statistična obdelava izmerjenih vrednosti . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 103
Merilne metode . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 115
Analogni merilni pretvorniki in prireditev signalov . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 134
Analogni merilni pretvorniki – merilni mostiči . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 138
Zbirka je v postopku stalnega preverjanja, vendar so v njej možne napake. Če jih najdete, nam prosim sporočite na
gregor.gersak@fe.uni-lj.si, saj bomo tako lahko zbirko izboljševali.
## p2
Sistem enot 2
1.) Naštejte osnovne veličine in osnovne enote SI sistema. Zapišite moč 𝑷 = 𝟏𝟎𝟎𝐖 le z osnovnimi
enotami SI sistema (npr. preko izpeljane veličine sile)?
Mednarodni sistem veličin ISQ temelji na sedmih osnovnih veličinah: čas, dolžina, masa, električni tok, termodi-
namična temperatura, množina snovi in svetilnost.
Mednarodni sistem enot SI vsebuje sedem osnovnih enot: sekunda, meter, kilogram, amper, kelvin, mol in kandela.
Da dobimo enote le osnovnih veličin, moramo moč predstaviti z enačbo, v kateri nastopajo le osnovne veličine
z osnovnimi enotami. Zato lahko uporabimo različne zakone, ki jih poznamo iz fzike. Ker moč 𝑃 ni osnovna
veličina, jo lahko razstavimo npr. preko sile 𝐹 in hitrosti 𝑣. Silo nadalje preko pospeška 𝑎, preko hitrosti 𝑣 do
dolžine in časa.
 𝑚𝑙2
 𝑃 = 𝐹𝑣 = 𝐹𝑙 = 𝑚𝑣𝑙
 𝑡= 𝑚𝑡𝑎𝑙 𝑡⋅ 𝑡= 𝑡⋅𝑡 ⋅𝑡 = 𝑚𝑡3𝑙2
Z osnovnimi enotami lahko zapišemo moč 𝑃 = 100 W kot:
 𝑃= 100 kg m2
 s3
## p3
Sistem enot 3
2.) Naštejte osnovne veličine in osnovne enote SI sistema. Koliko je specifčna upornost izražena
le z osnovnimi enotami SI sistema (upornost izrazimo preko izpeljanih veličin moči, sile itd.: 𝑹 =
𝑷/𝑰𝟐 = 𝑭𝒗/𝑰𝟐…), če je v ameriški literaturi navedeno, da znaša specifčna upornost 𝟏𝟔,𝟓𝟒𝛀𝐂𝐌/𝐟𝐭?
CM (circular mil) – 1 CM je ploščina kroga, ki ima premer 1 mil; 𝟏𝐦𝐢𝐥 = 𝟎,𝟎𝟎𝟏𝐢𝐧; 𝟏𝐢𝐧 = 𝟐𝟓,𝟒𝐦𝐦;
𝟏𝐟𝐭 = 𝟏𝟐𝐢𝐧.
Mednarodni sistem veličin ISQ temelji na sedmih osnovnih veličinah: čas, dolžina, masa, električni tok, termodi-
namična temperatura, množina snovi in svetilnost. Leta 2008 je Mednarodni urad za mere in uteži (BIPM) izdal 3.
izdajo mednarodnega slovarja iz metrologije (VIM), v katerem je za razliko od 2. izdaje, kjer je defniran le med-
narodni sistem enot SI (fr. Système International), dodana še defnicija mednarodnega sistema veličin ISQ (ang.
International System of Quantities), na katerem SI temelji.
Površina kroga 1 CM izražena v SI enoti je:
 2
 𝐷
 = 𝜋 (1 mil)2 = 𝜋 (0,001 ⋅ 25,4 ⋅10−3 m)2 = 5,067 ⋅ 10−10 m2
 CM = 𝜋(2 ) 4 4
Dolžina 1 ft izražena v SI enoti je 1 ft = 12 ⋅ 25,4 ⋅10−3 m = 0,3048 m.
Od tod dobimo za specifčno upornost izraženo v SI enotah:
 𝜌= 16,54 Ω CM = 27,496 ⋅ 10−9 Ω m = 27,496 nΩ m
 ft
Mednarodni sistem enot SI vsebuje sedem osnovnih enot: sekunda, meter, kilogram, amper, kelvin, mol in kan-
dela. Da dobimo enote le osnovnih veličin, moramo upornost predstaviti z enačbo, v kateri nastopajo le osnovne
veličine z osnovnimi enotami. Zato lahko uporabimo različne zakone, ki jih poznamo iz fzike. Upornost 𝑅, ki jo
potrebujemo v našem primeru, lahko zapišemo z enačbo:
 𝑃
 𝑅= 𝑈
 𝐼 = 𝐼⋅𝐼 = 𝐹𝐼2𝑣 = 𝑡𝐹𝐼𝑙2 = 𝑚𝑡𝐼𝑎2𝑙 = 𝑡𝑚2𝐼𝑣2𝑙 = 𝑡𝑚3𝐼𝑙22
Ker moč ni osnovna veličina, jo lahko razstavimo npr. preko sile 𝐹 in hitrosti 𝑣. Silo pa razstavimo nadalje preko
pospeška 𝑎 in hitrosti 𝑣 do dolžine in časa. Izrazimo ohm z osnovnimi enotami:
 Ω = [𝑅] = [𝑚][𝑙]2
 [𝑡]3[𝐼]2 = ksg3 Am22
in zapišemo specifčno upornost z osnovnimi enotami SI:
 𝜌 = 16,54 Ω CM = 27,496 ⋅ 10−9 Ω m = 27,496 ⋅ 10−9 kg m3
 ft s3 A2
## p4
Sistem enot 4
3.) V čem se razlikujejo sekundarni etaloni od primarnih? Koliko je višina ene stopnice pri Joseph-
sonovem členu, če je Josephsonova konstanta 𝑲𝑱 = 𝟒𝟖𝟑𝟓𝟗𝟕,𝟗𝐆𝐇𝐳/𝐕 in spoj obsevamo z mikrovalovi
frekvence 𝒇 = 𝟕𝟎𝐆𝐇𝐳?
Ker je realizacija osnovnih enot tehnološko zahtevna, se za prenos in ohranjanje enot uporabljajo zelo stabilna
merilna sredstva – sekundarni etaloni. Umerimo jih s pomočjo primarnih etalonov. Njihova negotovost je večja,
imajo pa zelo dobro stabilnost.
Primer skundarnih etalonov napetosti: Westonov normalni člen (nasičena raztopina kadmijevega sulfata, 𝑈 =
1,01865 V pri 20 ◦C, časovna stalnost 10−7 na leto); polprevodniške diode (temperaturni koefcient 10−6/K, relativno
velika izhodna napetost 10 V in velika dopustna obremenitev 10 mA, časovna stabilnost 10−6 na leto). Primarni
etalon napetosti je Josephsonov člen.
Josephsonov člen je sestavljen je iz dveh šibko sklopljenih
superprevodnikov. Če njun spoj obsevamo z mikrovalovi,
dobimo stopničasto 𝑈𝐼 karakteristiko.
Višina stopnic je enaka in odvisna od Planckove konstante ℎ, osnovnega naboja 𝑒 in frekvence elektromagnetnega
sevanja 𝑓. Višina ene stopnice 𝑈𝐼 karakteristike pri frekvenci 70 GHz je:
 70 GHz
 Δ𝑈= ℎ =
 2𝑒𝑓 = 𝐾𝑓𝐽 483 597,9 GHz/V = 1,447484 ⋅ 10−4 V ≈ 145 𝜇V
## p5
Sistem enot 5
4.) Opišite sekundarne etalone in njihove lastnosti. Koliko bi bila vrednost toka, ki bi bil realizi-
ran posredno s pomočjo Josephsonovega člena in kvantiziranega Hallovega upora. Za napetost bi
uporabili eno napetostno stopnico pri obsevanju mesta dotika Josephsonovega člena z mikrovalovi
frekvence 𝒇 = 𝟕𝟎𝐆𝐇𝐳 (Josephsonova konstanta: 𝑲𝑱 = 𝟒𝟖𝟑𝟓𝟗𝟕,𝟗𝐆𝐇𝐳/𝐕) in najvišjo stopnico karak-
teristike kvantiziranega Hallovega upora (𝒊 = 𝟏; von Klitzingova konstanta: 𝑹𝑲 = 𝟐𝟓𝟖𝟏𝟐,𝟖𝟎𝟕𝛀).
Ker je realizacija osnovnih enot zahtevna, se za prenos in ohranjanje enot uporabljajo zelo stabilna merilna sredstva
– sekundarni etaloni. Umerimo jih s pomočjo primarnih etalonov. Njihova negotovost je večja, imajo pa zelo dobro
stabilnost.
Primarni kvantni etalon napetosti je Josephsonov člen. Se-
stavljen je iz dveh šibko sklopljenih superprevodnikov. Če
stik obsevamo z mikrovalovi, dobimo stopničasto 𝑈𝐼 karak-
teristiko.
Višina stopnic je enaka in odvisna od Planckove konstante ℎ, osnovnega naboja 𝑒 in frekvence 𝑓 elektromagne-
tnega sevanja. Višina ene stopnice 𝑈𝐼 karakteristike pri frekvenci 70 GHz je:
 70 GHz
 Δ𝑈= ℎ =
 2𝑒𝑓 = 𝐾𝑓𝐽 483 597,9 GHz/V = 1,447484 ⋅ 10−4 V ≈ 145 𝜇V
Primarni kvantni etalon upornosti je kvantni Hallov upor
(von Klitzingov efekt). Karakteristika postane stopničasta, če
dosežemo, da se nosilci elektrine gibljejo le v ravnini, 𝐵 > 2 T
in termodinamična temperatura pa je nižja od 1 K.
Vrednost upornosti je celoštevilčni mnogokratnik von Klitzingove konstante 𝑅𝐾 = ℎ/𝑒2:
 ℎ
 𝑅𝐻,𝑖= 1 𝑖= 1, 2, … 𝑅𝐻,1 = 𝑅𝐾 = 25 812,807 Ω
 𝑖𝑒2 = 𝑅𝑖𝐾 ;
V našem primeru bi bila vrednost toka realizirane s kvantnimi vrednostmi napetosti in upornosti enaka:
 Δ𝐼 = Δ𝑈𝐽,70 GHz = 1,447484 ⋅ 10−4 V = 5,6076195 nA
 𝑅𝐾 25 812,807 Ω
## p6
Sistem enot 6
5.) Opišite sekundarne etalone in njihove lastnosti. Koliko bi bila vrednost električne moči
𝑷 = 𝑼𝑰 = 𝑼𝟐/𝑹, ki bi bila realizirana posredno s pomočjo Josephsonovega člena in kvantizira-
nega Hallovega upora. Za napetost bi uporabili eno napetostno stopnico pri obsevanju mesta
dotika Josephsonovega člena z mikrovalovi frekvence 𝒇 = 𝟕𝟎𝐆𝐇𝐳 (Josephsonova konstanta:
𝑲𝑱 = 𝟒𝟖𝟑𝟓𝟗𝟕,𝟗𝐆𝐇𝐳/𝐕) in najvišjo stopnico karakteristike kvantiziranega Hallovega upora (𝒊 = 𝟏;
von Klitzingova konstanta: 𝑹𝑲 = 𝟐𝟓𝟖𝟏𝟐,𝟖𝟎𝟕𝛀).
Ker je realizacija osnovnih enot tehnološko zahtevna, se za prenos in ohranjanje enot uporabljajo zelo stabilna
merilna sredstva – sekundarni etaloni. Umerimo jih s pomočjo primarnih etalonov. Njihova negotovost je večja,
imajo pa zelo dobro stabilnost.
Prevladujoč za vzdrževanje etalona napetosti je Josephso-
nov člen. Sestavljen je iz dveh šibko sklopljenih superpre-
vodnikov. Če njun stik obsevamo z mikrovalovi, dobimo
stopničasto 𝑈𝐼 karakteristiko.
Višina stopnic je enaka in odvisna od Plankove konstante ℎ, osnovnega naboja 𝑒 in frekvence 𝑓elektromagnetnega
sevanja. Višina ene stopnice 𝑈𝐼 karakteristike pri frekvenci 70 GHz je:
 70 GHz
 Δ𝑈= ℎ =
 2𝑒𝑓 = 𝐾𝑓𝐽 483 597,9 GHz/V = 1,447484 ⋅ 10−4 V ≈ 145 𝜇V
Za vzdrževanje enote upornosti se da izkoristiti kvantiziran
Hallov upor (von Klitzingov efekt). Karakteristika postane
stopničasta, če dosežemo, da se nosilci elektrine gibljejo le v
ravnini, 𝐵> 2 T in je temperatura pod 1 K.
Vrednost upornosti je celoštevilčni mnogokratnik von Klitzingove konstante 𝑅𝐾 = ℎ/𝑒2:
 ℎ
 𝑅𝐻,𝑖= 1 𝑖= 1, 2, … 𝑅𝐻,1 = 𝑅𝐾 = 25 812,807 Ω
 𝑖𝑒2 = 𝑅𝑖𝐾 ;
V našem primeru bi bila vrednost električne moči realizirane s kvantnimi vrednostmi napetosti in upornosti enaka:
 Δ𝑃 = Δ𝑈2 = (1,447484 ⋅10−4 V)2 = 0,8116934 pW
 𝑅𝐾 25 812,807 Ω
## p7
Tip B vrednotenja merilne negotovosti 7
6.) Izberite dve metodi za merjenje enosmernega električnega toka
 R
 I
𝑰, podajte popolni merilni rezultat in določite, katera metoda je toč- A
nejša. Na voljo imate digitalni multimeter (DMM) in referenčni upor
𝑹s spodnjimi značilnostmi. DMM, priključen kot ampermeter, kaže
 V
𝑰𝒊= 𝟗𝟎,𝟏𝟐𝐦𝐀, kot voltmeter pa 𝑼𝒊 = 𝟗𝟏,𝟑𝟑𝐦𝐕. Pogreške priključitve
instrumenta zanemarimo, tako da izračunamo 𝑹 = 𝑼𝒊/𝑰𝒊.
DMM specifkacije: ampermeter: 𝑰𝒅 = 𝟏𝟎𝟎𝐦𝐀 in 𝑴𝑰 = 𝟎,𝟏% 𝑰𝒊 + 𝟎,𝟓 % 𝑰𝒅; voltmeter: 𝑴𝑼 = 𝟎,𝟎𝟓% 𝑼𝒊 +
𝟓𝐝𝐢𝐠; upor: 𝒘(𝑹) = 𝟏%.
Po prvi metodi lahko tok izmerimo neposredno s pomočjo ampermetra. Negotovost izmerjenega toka 𝐼𝑖 izraču-
namo iz DMM specifkacij za ampermeter.
 𝑀𝐼 = 0,1 % 𝐼𝑖 + 0,5 % 𝐼𝑑 = 0,1 % ⋅ 90,12 mA + 0,5 % ⋅ 100 mA = 0,5901 mA
 𝑢(𝐼) = 𝑀𝐼 = 0,34 mA
 √3 = 0,59√013mA
Popolni merilni rezultat je:
 𝐼𝑖= 90,12 mA, 𝑢(𝐼) = 0,34 mA, 𝑛 = 1.
Po drugi metodi lahko tok določimo posredno, preko merjenja napetosti preko upora. Negotovost izmerjenega
toka 𝐼𝑖izračunamo iz DMM specifkacij za voltmeter in specifkacij upora. Velja:
 𝑅= 𝑈𝑖 = 91,33 mV
 𝐼𝑖 90,12 mA = 1,013 426 Ω
Negotovost toka izračunamo iz veličinske enačbe 𝐼𝑖 = 𝑈𝑖/𝑅:
 √ √
 𝑤(𝐼𝑖) = 𝑤2(𝑈𝑖) + 𝑤2(𝑅) = (𝑢(𝑈𝑖)/𝑈𝑖)2 + 𝑤2(𝑅)
 √
 2
 𝑀𝑈
 = + 𝑤2(𝑅)
 (√3𝑈𝑖)
 √
 2
 0,05 % ⋅ 91,33 mV + 5 ⋅ 0,01 mV
 = + (10−2)2 = 0,10009
 ( √3 ⋅ 91,33 mV )
 𝑤(𝐼𝑖) = 0,10009, 𝑢(𝐼𝑖) = 𝑤(𝐼𝑖)𝐼𝑖 = 0,10009 ⋅ 90,12 mA = 9,020 mA
Popolni merilni rezultat posredne metode je torej:
 𝐼𝑖= 90,1 mA, 𝑢(𝐼𝑖) = 9,1 mA, 𝑛= 1.
Prva meritev je točnejša.
## p8
Tip B vrednotenja merilne negotovosti 8
7.) Ugotovite časovno konstanto 𝝉 merilne naprave (člen 1. reda), če je znan odziv na stopnico
𝑼𝟎 = 𝟓𝐕 v dveh točkah: 𝒖𝟏(𝒕𝟏 = 𝟏𝐦𝐬) = 𝟑,𝟎𝟎𝐕 in 𝒖𝟐(𝒕𝟐 = 𝟐𝐦𝐬) = 𝟒,𝟎𝟎𝐕. Koliko je standardna
negotovost časovne konstante, če je mejni pogrešek določitve napetosti v obeh točka 𝑴𝒖 = 𝟎,𝟎𝟐𝐕
in časa 𝑴𝒕 = 𝟏𝟎µ𝐬? Negotovost napetostne stopnice 𝑼𝟎 zanemarite in upoštevajte 𝒓𝒊𝒋 = 𝟎.
Če merilno napravo aproksimiramo s členom 1. reda, lahko za izmerjeni točki pri odzivu na stopnico začeto v
trenutku 𝑡0 zapišemo:
 𝑢1 = 𝑈0(1 − 𝑒−(𝑡1−𝑡0)/𝜏); 𝑢2 = 𝑈0(1 − 𝑒−(𝑡2−𝑡0)/𝜏)
Od tod dobimo izraz in vrednost za časovno konstanto:
 𝑒−(𝑡1−𝑡0)/𝜏 = 1 − 𝑢1; 𝑒−(𝑡2−𝑡0)/𝜏= 1 − 𝑢2 ⇒ 𝑒(𝑡2−𝑡1)/𝜏= 𝑈0 − 𝑢1
 𝑈0 𝑈0 𝑈0 −𝑢2
 𝑡2 −𝑡1
 𝜏= = 1 ms
 𝑈0−𝑢1 0,6931 = 1,4427 ms
 ln (𝑈0−𝑢2 )
Izraz skupne standardne negotovosti določajo posamezni prispevki negotovosti vhodnih veličin (𝑟 = 0):
 √
 𝑢𝑐(𝜏) = (𝑐1𝑢(𝑡1))2 + (𝑐2𝑢(𝑡2))2 + (𝑐3𝑢(𝑢1))2 + (𝑐4𝑢(𝑢2))2
kjer so faktorji občutljivosti enaki:
 −1 1
 𝑐1 = 𝜕𝜏 = = −1,4427; 𝑐2 = 𝜕𝜏 = = 1,4427
 𝜕𝑡1 𝑈0−𝑢1 𝜕𝑡2 𝑈0−𝑢1
 ln (𝑈0−𝑢2 ) ln (𝑈0−𝑢2 )
 Δ𝑡 1
 𝑐3 = 𝜕𝜏 = = 1,0407 ms V−1
 𝜕𝑢1 𝑈0−𝑢1 𝑈0 −𝑢1
 ln2
 (𝑈0−𝑢2 )
 −Δ𝑡 1
 𝑐4 = 𝜕𝜏 = = −2,0814 ms V−1
 𝜕𝑢2 𝑈0−𝑢1 𝑈0 −𝑢2
 ln2
 (𝑈0−𝑢2 )
in standardne negotovosti merjenih veličin ob predpostavki pravokotne enakomerne porazdelitve gostote verje-
tnosti pogreška enake:
 √ √
 𝑢(𝑡1) = 𝑢(𝑡2) = 𝑀𝑡/ 3 = 5,7735 µs; 𝑢(𝑢1) = 𝑢(𝑢2) = 𝑀𝑢/ 3 = 11,55 mV
Ker smo negotovost napetostne stopnice 𝑈0 = 5 V zanemarili in upoštevali korelacijski faktor 𝑟 = 0, zapišemo
skupno standardno negotovost:
 √
 𝑢𝑐(𝜏) = 8,3292 + 8,3292 + 12,022 + 24,042 ⋅ 1 × 10−6 s = 29,35 × 10−6 s
in še zaokroženo: 𝑢𝑐(𝜏) = 30 × 10−6 s.
## p9
Tip B vrednotenja merilne negotovosti 9
8.) Koliko je standardna negotovost pri posrednem merjenju dvižnega časa 𝑻𝒓 digitalni spominski
osciloskop (člen 1. reda), če smo pri vzbujanju s sinusnim signalom frekvence 𝒇 = 𝟑𝟕𝐌𝐇𝐳 in te-
menske vrednosti 𝒖 = 𝟓𝐕 ocenili temensko vrednost na zaslonu osciloskopa na 𝒚 = 𝟏,𝟕𝟓𝐝 z mejnim
pogreškom odčitavanja ±𝟎,𝟎𝟐𝐝; 𝒌𝒚 = 𝟐𝐕/𝐝? Standardne negotovosti preostalih veličin zanemarite.
Amplitudni del frekvenčne karakteristike člena 1. reda, s katerim aproksimiramo dinamično obnašanje osciloskopa
(DSO), zapišemo v obliki:
 𝑢2 1 1
 = √ → 𝑓𝑚 = 𝑓√
 𝑢1 1 + (𝑓/𝑓𝑚)2 (𝑢1/𝑢2)2 − 1
Dvižni čas osciloskopa je posredno določen z: 𝑇𝑟 = 0,35/𝑓𝑚 in od tod:
 √
 𝑇𝑟= 0,35 = 0,35 (𝑢1/𝑢2)2 − 1
 𝑓𝑚 𝑓
Dvižni čas in mejna frekvenca osciloskopa sta:
 √
 𝑇𝑟= 0,35 = 0,35 (𝑢1/𝑢2)2 − 1 = 9,65 ns; 𝑓𝑚 = 36,27 MHz
 𝑓𝑚 𝑓
kjer sta obe temenski vrednosti signala na vhodu in signala na zaslonu osciloskopa enaki:
 𝑢1 = 5 V, 𝑢2 = 𝑢𝐷𝑆𝑂 = 𝑦 ⋅𝑘𝑦 = 1,75 d ⋅2 V/d = 3,5 V
Ker lahko zanemarimo vse prispevke k skupni standardni negotovosti dvižnega časa 𝑢𝑐(𝑇𝑟) razen prispevka pri
določanju amplitude 𝑢2, zapišemo:
 𝑢𝑐(𝑇𝑟) = 𝑐 ⋅𝑢(𝑢2)
Faktor občutljivosti 𝑐 določimo z delnim odvajanjem:
 1
 𝑐= 𝜕𝑇𝑟 = 0,35 √ (−2𝑢2
 1𝑢−2 3) = −5,407 × 10−9 s V−1
 𝜕𝑢2 𝑓 2
 (𝑢1/𝑢2)2 −1
Standardno negotovost amplitude 𝑢2 določa pogrešek odčitka, za katerega predpostavimo pravokotno porazdeli-
tev:
 𝑢(𝑢2) = 𝑀 = 0,0231 V
 √3 = 0,02 d√⋅32 V/d
Standardna negotovost, ki je vedno nenegativna, je pri posrednem merjenju dvižnega časa 𝑇𝑟 :
 𝑢𝑐(𝑇𝑟) = 𝑐 ⋅𝑢(𝑢2) = 0,1248 ns → 0,13 ns ali 𝑤𝑐(𝑇𝑟) = 𝑢𝑐(𝑇𝑟) = 1,29 ⋅10−2 → 1,3 ⋅10−2
 𝑇𝑟
## p10
Tip B vrednotenja merilne negotovosti 10
9.) Pred časom ste merili napetost. Odčitali ste izmerjeno vrednost 𝟏𝟓,𝟏𝟐𝟑𝐕. Takrat si niste zapisali
podatkov o uporabljenem instrumentu. Katerega od naslednjih prikazovalnikov je imel inštru-
ment (𝟏𝟐𝟏, 𝟐𝟑𝟒 ali 𝟒𝟏𝟐mestni prikaz) in kakšen je popolni merilni rezultat?
 𝟏𝟏
 𝟐: 𝑴𝑼 = ±(𝟑 % 𝑼𝑫 + 𝟏 % 𝑼𝒊)
 𝟐𝟑
 𝟒: 𝒖(𝑼) = 𝟎,𝟏𝟐𝐕
 𝟒𝟏
 𝟐: 𝑴𝑼 = ±(𝟒% 𝑼𝒊 + 𝟐 % 𝑼𝑫 + 𝟏 𝐝𝐢𝐠)
Izmerjena vrednost je 𝑈𝑖 = 15,123 V. Za tako izmerjeno vrednost potrebujemo instrument, ki ima na voljo 5
mest prikaza, to je s 41
 2 mestnim prikazovalnikom. Instrument ima pri tej izmerjeni vrednosti merilni doseg 20 V
(največja vrednost prikaza je 19,999).
Mejni pogrešek je:
 4 2
 𝑀𝑈 = (100) ⋅ 15,123 V + (100) ⋅ 20 V + 0,001 V = 1,005 92 V
in standardna negotovost: 𝑢(𝑈) = 𝑀𝑈/√3 = 0,5807 V.
Popolni merilni rezultat je:
 𝑈 = 15,12 V, 𝑢(𝑈) = 0,58 V, 𝑛= 1.
## p11
Tip B vrednotenja merilne negotovosti 11
10.) Merilni člen 1. reda vzbujamo s pravokotnim signalom. Pri tem z osciloskopom in uporabo
kurzorjev zmerimo odzivni čas merilnega člena 𝑻𝒂 = 𝟐𝟎,𝟗𝟕µ𝐬 s kriterijem 𝟓%. Koliko je merilni re-
zultat merjenja odzivnega časa, če izmerimo napetostni skok po prehodnem pojavu 𝚫𝑼𝟏𝟎𝟎% = 𝟐,𝟗𝟕𝐕
in upoštevamo samo negotovost osciloskopa pri določanju napetostnih razlik? Osciloskop omo-
goča merjenje napetostnih razlik z mejnim pogreškom 𝒎𝚫𝑼 = 𝟏%. Negotovost časovne konstatnte
in korelacijske koefciente zanemarite.
 𝑼𝒊𝒛 = 𝒂𝑼𝒗𝒉(𝟏−𝒆−𝒕/𝝉)
Odziv merilnega člena 1. reda na stopnico (pravokotni signal) lahko zapišemo z naslednjo enačbo:
 𝑈𝑖𝑧= 𝑎𝑈𝑣ℎ(1 − 𝑒−𝑡/𝜏) → Δ𝑈𝑖𝑧 = 𝑎Δ𝑈𝑣ℎ(1 − 𝑒−𝑡/𝜏)
Za napetostni skok po prehodnem pojavu, kjer v enačbi upoštevamo 𝑡 → ∞, zapišemo:
 Δ𝑈𝑖𝑧,100% = 𝑎Δ𝑈𝑣ℎ → Δ𝑈𝑖𝑧,95% = Δ𝑈𝑖𝑧,100%(1 − 𝑒−𝑇𝑎/𝜏)
pri čemer Δ𝑈𝑖𝑧,100% = 2,97 V pomeni končno ustaljeno stanje, napetostna razlika Δ𝑈𝑖𝑧,95%, ki jo ravno tako pome-
rimo na osciloskopu, pa je Δ𝑈𝑖𝑧,95% = 0,95Δ𝑈𝑖𝑧,100% = 2,82 V. Iz teh dveh nivojev določimo odzivni čas:
 𝑇𝑎 = −𝜏 ln(1 −Δ𝑈𝑖𝑧,95%/Δ𝑈𝑖𝑧,100%)
Časovna konstanta je približno 3-krat manjša od odzivnega časa pri kriteriju določanja z mejnim odstopanjem 5 %:
 𝜏= −𝑇𝑎/ ln(1 − Δ𝑈𝑖𝑧,95%/Δ𝑈𝑖𝑧,100%) = −𝑇𝑎/ ln(1 − 0,95) = 7,00 µs
Ker smo določali odzivni čas s pomočjo sciloskopa, sta obe vrednosti Δ𝑈𝑖𝑧,95% in Δ𝑈𝑖𝑧,100% določeni z mejnima
pogreškoma 𝑚Δ𝑈,95% = 𝑚Δ𝑈,100% = 𝑚Δ𝑈 = 1 % in posledično z relativnima negotovostima 𝑤Δ𝑈 = 𝑚Δ𝑈/√3 =
0,01/√3 = 5,77 ⋅ 10−3.
Za določitev negotovosti odzivnega časa potrebujemo še faktorje občutljivosti:
 𝜕𝑇𝑎 1/Δ𝑈𝑖𝑧,100% 𝜏
 𝑐1 = = 𝜏 = = 47,14 s µV−1
 𝜕Δ𝑈𝑖𝑧,95% 1 −Δ𝑈𝑖𝑧,95%/Δ𝑈𝑖𝑧,100% 0,05 ⋅Δ𝑈𝑖𝑧,100%
 𝜕𝑇𝑎 𝑖𝑧,100% 0,95𝜏
 𝑐2 = = 𝜏 −Δ𝑈𝑖𝑧,95%/Δ𝑈2 = − = −44,78 s µV−1
 𝜕Δ𝑈𝑖𝑧,100% 1 −Δ𝑈𝑖𝑧,95%/Δ𝑈𝑖𝑧,100% 0,05 ⋅Δ𝑈𝑖𝑧,100%
Standardno merilno negotovost za odzivni čas 𝑇𝑎 sedaj zapišemo:
 √
 𝑢(𝑇𝑎) = (𝑐1𝑤Δ𝑈Δ𝑈𝑖𝑧,95%)2 + (𝑐2𝑤Δ𝑈Δ𝑈𝑖𝑧,100%)2 = 1,086 × 10−6 s → 1,1 µs
Merilni rezultat merjenja odzivnega časa, če upoštevamo samo negotovost osciloskopa pri določanju napetostnih
razlik, zapišemo:
 𝑇𝑎 = 21,0 µs, 𝑢(𝑇𝑎) = 1,1 µs, 𝑛= 1.
## p12
Tip B vrednotenja merilne negotovosti 12
11.) Katere dele UI karakteristike ne moremo zmeriti
tako, da bi bila standardna merilna negotovost merjenja ! "!
toka manjša od 𝟏%. #AA!
 !
Ampermeter: 𝑰𝑫 = (𝟐𝟎𝟎,𝟎; 𝟐𝟎,𝟎𝟎; 𝟐,𝟎𝟎𝟎) 𝐦𝐀,
 𝑴𝑰 = ±(𝟎,𝟑% 𝑰 + 𝟎,𝟏% 𝑰𝑫 + 𝟑𝐝𝐢𝐠)
 #A!" %&
Pri podatku o mejni vrednosti pogreška ampermetra upoštevamo pravokotno obliko porazdelitve pogreška s stan-
dardno relativno negotovostjo 𝑤𝐼 = 𝑚𝐼/√3 in postavimo pogoj:
 1 𝐼𝐷
 𝑤𝐼= 𝑚𝐼
 √3 = √𝑀3𝐼𝐼 = √13 (3 ⋅10−3 + 1 ⋅ 10−3 𝐼𝐼𝐷+ 32000 𝐼) ≤ 10−2
pri tem smo upoštevali, da predstavlja en digit 1/2000 vsakokratnega merilnega območja.
Od tod izračunamo potrebno razmerje toka proti dosegu, da je standardna merilna negotovost merjenja toka
manjša od 1 %:
 √ 2,5 ⋅10−3
 (1 ⋅10−3 + 1,5 ⋅10−3)𝐼𝐷 3 ⋅10−2 −3 ⋅10−3 →
 𝐼≤ 1,432 ⋅10−2 𝐼𝐷≈ 0,1746𝐼𝐷≤ 𝐼
Tokovna območja, ki jih z danim ampermetrom ne moremo meriti s standardno merilno negotovostjo pod 1 %, so:
 𝐼𝐷= 200 mA ∶ 0,1746 ⋅200 mA = 34,9 mA > 𝐼 > 20,0 mA
 𝐼𝐷= 20 mA ∶ 0,1746 ⋅20 mA = 3,49 mA > 𝐼 > 2,00 mA
 𝐼𝐷= 2 mA ∶ 0,1746 ⋅2 mA = 0,349 mA > 𝐼
## p13
Tip B vrednotenja merilne negotovosti 13
12.) Podajte popolni merilni rezultat s standardno negotovostjo za tok kratkega stika tokovnega
vira, ki ima notranjo upornost vira 𝑹𝟎 = 𝟒,𝟎𝛀. Ampermeter s podatki: 𝑰𝑫 = 𝟐,𝟎𝟎𝟎𝟎𝐀, 𝑹𝑨 = 𝟎,𝟒𝛀,
𝑴𝑰 = ±(𝟎,𝟎𝟑 % 𝑰𝒊 + 𝟎,𝟎𝟒 % 𝑰𝑫 + 𝟏 𝐝𝐢𝐠) je pokazal vrednost 𝑰𝑨 = 𝟏,𝟖𝟕𝟑𝟓 𝐀. Vrednost notranje upornosti
vira je ocenjena, da odstopa največ 𝒎𝑹𝟎 = ±𝟏%, upornost ampermetra pa je podana z zanemarljivo
negotovostjo.
Kadar vključimo ampermeter v vezje, nam kaže manjši tok, kot je tok kratkega
 ! "A
stika med točkama A in B. Vzrok je v končni upornosti ampermetra 𝑅𝐴 ≠ 0.
Opraviti imamo s tokovnim delilnikom: #
 "#
 "A !A ! # !#
 "
 𝑅0
 𝐼𝐴 = 𝐼0 → 𝐼0 = 𝑅0 + 𝑅𝐴𝐼𝐴 = 1,1𝐼𝐴 = 2,0609 A
 𝑅0 + 𝑅𝐴 𝑅0
V našem primeru določata negotovost kratkega stika tokovnega vira prispevek merjenja toka z ampermetrom in
prispevek notranje upornosti vira.
Za vrednotenje negotovosti toka kratkega stika, kot posredno merjene veličine, potrebujemo standardni negoto-
vosti vhodnih veličin (𝑢𝐼𝐴 in 𝑢𝑅0) in faktorja občutljivosti:
 = 𝑅0 + 𝑅𝐴 = 1,1
 𝑐𝐼𝐴 = 𝜕𝐼0
 𝜕𝐼𝐴 𝑅0
 𝑅0 −𝑅𝐴−𝑅0 −𝑅𝐴
 |𝑐𝑅0| = 𝜕𝐼0 = 𝐼𝐴 = 𝐼𝐴 = 1,8735 A ⋅ 0,025 Ω−1 = 0,046 84 A Ω−1
 𝜕𝑅0 𝑅2 | 𝑅2 |
 0 0
Ampermeter ima lastni pogrešek, ki se spreminja v mejah:
 𝑀𝐼𝐴 = ±(3 ⋅ 10−4𝐼𝐴 + 4 ⋅ 10−4𝐼𝐷 + 1 dig)
 = ±(3 ⋅ 10−4 ⋅ 1,8735 A + 4 ⋅ 10−4 ⋅ 2,0000 A + 0,1 mA) = ±0,001 46 A
Z upoštevanjem pravokotne porazdelitve pogreškov (𝑢 = 𝑀/√3) zapišemo:
 √
 2 2
 𝑀𝐼𝐴 𝑚𝑅0𝑅0
 = 0,001 426 A
 𝑢𝐼0 =
 (𝑐𝐼𝐴 √3 ) + (𝑐𝑅0 √3 )
Popolni merilni rezultat s standardno negotovostjo za tok kratkega stika je:
 𝐼0 = 2,0609 A, 𝑛 = 1.
 𝑢𝐼0 = 0,0015 A,
## p14
Tip B vrednotenja merilne negotovosti 14
13.) Tiskar tiska trdno vezano knjigo. Da bo debelina hrbta platnic primerna, meri debelino 𝑫
snopa natisnjenih listov, ki bodo prilepljeni v platnice. Knjiga bo imela točno 𝑵 = 𝟐𝟒𝟖 strani. S
kljunastim merilom (𝒎 = 𝟏,𝟐%) je izmeril debelino enega lista 𝒅 = 𝟎,𝟎𝟖𝟑𝟑𝐦𝐦. Zapišite popolni me-
rilni rezultat za debelino notranjih strani knjige. Upoštevajte samo negotovost merila in ločljivost
odčitavanja (𝑸𝒅 = 𝟎,𝟎𝟎𝟖𝟎𝐦𝐦).
Debelina snopa natisnjenih listov 𝐷 je enaka produktu števila listov, ki je polovica števila strani, in debeline lista.
 𝐷 = 𝑁 ⋅0,0833 mm = 10,3292 mm
 2 𝑑= 2428
K negotovosti debeline prispeva samo merjenje debeline lista s kljunastim merilom, ker je število listov 𝑁/2 = 124
točno znano. Zapišemo:
 √ √
 2 2 2 2
 𝜕𝐷 𝜕𝐷 𝜕𝐷 𝑁
 𝑢(𝐷) = = = 124𝑢(𝑑)
 (𝜕𝑁 𝑢(𝑁)) + (𝜕𝑑 𝑢(𝑑)) (𝜕𝑁 0) + ( 2 𝑢(𝑑))
Negotovost merjenje debeline lista 𝑑 s kljunastim merilom se izračuna iz njegove meje pogreška, pri čemer pred-
postavimo pravokotno porazdelitev verjetnosti:
 𝑢𝑚(𝑑) = 𝑚𝑑 = 5,7712 × 10−4 mm
 √3 = 0,012 ⋅ 0√,03833 mm
k temu moramo dodati še negotovost zaradi ločljivosti:
 𝑢𝑞(𝑑) = 𝑄𝑑 = 2,309 × 10−3 mm
 2√3 = 0,0028√03mm
Skupna negotovost merjenja debeline lista 𝑑 s kljunastim merilom je enaka:
 √
 𝑢(𝑑) = 𝑢2𝑚(𝑑) + 𝑢2𝑞(𝑑) = 2,38 × 10−3 mm
Negotovost merjenja debelina snopa natisnjenih listov 𝐷 sedaj izrazimo:
 𝑢(𝐷) = 124𝑢(𝑑) = 124 ⋅ 2,38 × 10−3 mm = 0,295 mm → 0,30 mm
Popolni merilni rezultat za debelino snopa natisnjenih listov 𝐷 je:
 𝐷 = 10,33 mm, 𝑢(𝐷) = 0,30 mm, 𝑛 = 1.
## p15
Tip B vrednotenja merilne negotovosti 15
14.) Izračunajte popolni merilni rezultat s standardno negotovostjo za tok kratkega stika tokov-
nega vira, ki ima notranjo upornost vira 𝑹𝟎 = 𝟒,𝟎𝛀. Tok merimo z ampermetrom (𝑰𝑫 = 𝟐,𝟎𝟎𝟎𝟎𝐀,
𝑹𝑨 = 𝟎,𝟒𝛀, 𝑴𝑰 = ±(𝟎,𝟎𝟑%𝑰𝒊 + 𝟎,𝟎𝟒%𝑰𝑫 + 𝟏𝐝𝐢𝐠)), ki je pokazal vrednost 𝑰𝑨 = 𝟏,𝟖𝟕𝟑𝟓𝐀. Vrednost notra-
nje upornosti vira je ocenjena, da odstopa največ 𝒎𝑹𝟎 = ±𝟏%, upornost ampermetra pa je podana
z zanemarljivo negotovostjo.
Ko vključimo ampermeter v vezje, kaže manjši tok, kot je tok kratkega stika med točkama A in B. Vzrok je v
notranji upornosti realnega ampermetra 𝑅𝐴, ki ni 0 Ω.
 ! "A
 #
 "#
 "A !A ! # !#
 "
Opraviti imamo s tokovnim delilnikom:
 𝑅0
 𝐼𝐴 = 𝐼0 → 𝐼0 = 𝑅0 + 𝑅𝐴𝐼𝐴 = 1,1𝐼𝐴 = 2,0609 A
 𝑅0 + 𝑅𝐴 𝑅0
Negotovost toka kratkega stika sestavljata prispevek merjenja toka z ampermetrom 𝐼𝐴 in prispevek notranje upor-
nosti vira 𝑅0. Potrebujemo standardni negotovosti vhodnih veličin in njuna faktorja občutljivosti:
 = 𝑅0 + 𝑅𝐴 = 1,1
 𝑐𝐼𝐴 = 𝜕𝐼0
 𝜕𝐼𝐴 𝑅0
 𝜕𝐼0 𝑅𝐴
 |𝑐𝑅0| = = −𝐼𝐴 = 0,04684 A/Ω
 |𝜕𝑅0| | 𝑅2 |
 0
Ampermeter ima mejni pogrešek:
 𝑀𝐼 = ±(0,03 %𝐼𝑖 + 0,04 %𝐼𝐷 + 1 dig)
 𝑀𝐼 = ±(0,03 % ⋅ 1,8735 A + 0,04 % ⋅ 2,0000 A + 0,0001 A) = ±1,46 mA
Ob upoštevanju pravokotne porazdelitve pogreškov (𝑢 = |𝑀|/√3) zapišemo:
 √
 2 2
 𝑀𝐼𝐴 𝑚𝑅0𝑅0
 = 0,001426 A
 𝑢𝐼0 =
 (𝑐𝐼𝐴 √3 ) + (𝑐𝑅0 √3 )
Merilni rezultat s standardno negotovostjo za tok kratkega stika je:
 𝐼0 = 2,0609 A, 𝑛 = 1
 𝑢𝐼0 = 0,0015 A,
## p16
Standardna merilna negotovost in merilni rezultat 16
15.) Podajte popolni merilni rezultat s standardno merilno negotovostjo 𝒖 in razširjeno merilno
negotovostjo 𝑼𝟗𝟓, če je 𝒔𝒑 = 𝟎,𝟑𝟑𝟑𝐕 in meja pogreška merilnega instrumenta 𝑴 = ± (𝟎,𝟐%𝑼𝒊 + 𝟐𝐝𝐢𝐠).
Ročno merjeni rezultati so v tabeli 1.
Tabela 1
 𝒋 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
 𝑼(𝑽) 12,3 11,9 12,0 12,4 12,1 12,4 12,1 12,3 12,2 12,1 11,8 11,9 12,3 12,2 12,0
Tabela 2
 𝒑/% 50 68,3 95 95,5 99 99,73 99,99
 𝒌 0,675 1 1,96 2,0 2,58 3 3,90
Povprečna vrednost izmerjenih vrednosti je enaka:
 𝑛
 𝑈 = 1 ∑𝑈𝑗 = 1
 𝑛 15(12,3 V + 11,9 V + ... + 12,0 V) = 12,1333 V
 𝑗=1
Negotovost tipa A se izračuna iz standardnega odklona popupacije 𝑠𝑝:
 𝑢𝐴(𝑈) = 𝑠𝑝 = 0,08598 V
 √𝑛 = 0,√33135V
Pri negotovosti tipa B se upošteva meja pogreška merilnega instrumenta, kjer uporabimo za 𝑈𝑖 = 𝑈 in ločljivost
1 dig = 0,1 V :
 𝑢𝐵(𝑈) = 𝑀 = 0,12948 V
 √3 = ± (0,2 %√𝑈3𝑖 + 2dig)
Skupna merilna negotovost tako znaša:
 √
 𝑢(𝑈) = 𝑢2
 𝐴(𝑈) + 𝑢2𝐵(𝑈) = 0,1554 V
Popolni merilni rezultat s standardno negotovostjo je:
 𝑈 = 12,13 V, 𝑢(𝑈) = 0,16 V, 𝑘 = 1, 𝑝 = 68,3 %, 𝑛 = 15
Popolni merilni rezultat z razširjeno merilno negotovostjo (U 95) pa je:
 𝑈 = 12,13V, 𝑈95(𝑈) = 0,31 V, 𝑘 = 1,96, 𝑝 = 95 %, 𝑛 = 15
Ker pa ima voltmeter ločljivost 0,1 V, velja:
 𝑈 = 12,1V, 𝑈95(𝑈) = 0,4 V, 𝑘 = 1,96, 𝑝 = 95 %, 𝑛 = 15
## p17
Standardna merilna negotovost in merilni rezultat 17
16.) S 𝟓𝟐𝟏-mestnim ohmmetrom 𝑴𝑹 = ± (𝟎,𝟎𝟏%𝑹 + 𝟎,𝟎𝟏%𝑹𝑫) smo merili stalno upornost pod ena-
kimi pogoji (𝒏 = 𝟏𝟎). Koliko je standardna negotovost merilnega rezultata? Ocenite, kako se spre-
meni, če pri istih vrednostih uporabimo le 𝟒𝟏𝟐-mestni prikaz in upoštevamo dodatno negotovost
zaradi zaokrožitve?
 𝑹/𝛀 ∶ 𝟗𝟗,𝟏𝟐𝟑; 𝟗𝟗,𝟏𝟑𝟓; 𝟗𝟗,𝟏𝟒𝟔; 𝟗𝟗,𝟎𝟕𝟗; 𝟗𝟗,𝟏𝟎𝟒; 𝟗𝟗,𝟏𝟏𝟓; 𝟗𝟗,𝟎𝟗𝟖; 𝟗𝟗,𝟎𝟖𝟕; 𝟗𝟗,𝟏𝟏𝟐; 𝟗𝟗,𝟎𝟔𝟏
Standardna negotovost merilnega rezultata sestavljata dva prispevka: negotovost tipa A zaradi ponavljanja meritev
in negotovost tipa B kot prispevek merilne metode in instrumentacije. V primeru negotovosti tipa B je prevladujoč
lastni pogrešek ohmmetra.
Negotovost tipa A dobimo z določitvijo srednje vrednosti, standardnega odklona meritev in standardne negoto-
vosti:
 𝑅 = 99,106 Ω
 √
 2
 ∑𝑖 (𝑅𝑖− 𝑅)
 𝑠(𝑅) = = 0,025884 Ω
 𝑛−1
 𝑢𝐴= 𝑠(𝑅)
 √𝑛 = 0,008185 Ω
Negotovost tipa B dobimo iz mejne vrednosti pogreška, kjer predpostavljamo pravokotno porazdelitev pogreška:
 𝑢𝐵= 1
 √3𝑀𝑅 = √13 (10−4 ⋅ 99,106 Ω + 10−4 ⋅ 200 Ω) = 0,01727 Ω
51
2-mestni prikaz nam da 𝑅𝐷 = 200 Ω (maksimalni prikaz: 199,999).
Skupna standardna negotovost je:
 √
 𝑢𝑐 = 𝑢2
 𝐴+ 𝑢2𝐵 = 0,01911 Ω → 𝑢𝐶 = 0,020 Ω
41
2-mestni prikaz nam doda negotovost zaradi zaokrožitve na mestu0,01 Ω:
 𝑢𝑧 = 0,01 Ω
 2√3 = 0,002887 Ω
Skupna negotovost se nekoliko poveča, vendar se zaradi zaokrožitve na dve mesti to ne pozna :
 √
 𝑢2
 𝑢𝑐𝑍 = 𝐴+ 𝑢2𝐵 + 𝑢2𝑧= 0,01933 Ω → 𝑢𝐶 = 0,020 Ω
## p18
Standardna merilna negotovost in merilni rezultat 18
17.) Dvema kondenzatorjema z enako nazivno vrednostjo, smo izmerili kapacitivnost z istim in-
strumentom. Standardna negotovost je bila 𝟎,𝟒𝟎%. Kondenzatorja vežemo zaporedno. Koliko je
lahko največja in najmanjša celotna standardna negotovost kapacitivnosti te vezave?
 √
 𝑵 𝑵−𝟏 𝑵
 𝒖𝒄(𝒚) = ∑[𝒄𝒊𝒖(𝒙𝒊)]𝟐 + 𝟐 ∑ ∑
 𝒄𝒊𝒄𝒋𝒓 (𝒙𝒊, 𝒙𝒋) 𝒖 (𝒙𝒊) 𝒖 (𝒙𝒋)
 𝒊=𝟏 𝒊=𝟏 𝒋=𝒊+𝟏
Impedanco zaporedne vezave dveh enakih kondenzatorjev (𝐶1 = 𝐶2 = 𝐶) zapišemo v obliki:
 1 1 𝐶1 + 𝐶2 1
 𝑍= + = 1 =
 𝜔𝐶1 𝜔𝐶2 𝜔 𝐶1𝐶2 𝜔 ⋅𝐶𝑠
 𝐶1𝐶2
Pri čemer je skupna kapacitivnost enaka: 𝐶𝑠 = 2
 𝐶1+𝐶2 = 𝐶
Pri določanju standardne negotovosti zaporedne vezave kondenzatorjev moramo upoštevati standardni negotovo-
sti merjenja kapacitivnosti 𝑢(𝐶), koefcienta občutljivosti 𝑐 in korelacijski faktor 𝑟 kot zahteva podana enačba.
Ker smo posamezno kapacitivnost merili z istim instrumentom, sta njuni standardni negotovosti enaki: 𝑢(𝐶1) =
𝑢(𝐶1) = 𝑢
Koefcienta občutljivosti dobimo z delnim odvajanjem skupne enačbe:
 2
 𝐶2 1
 2
 𝑐1 = 𝜕𝐶𝑠 = 𝐶2 (𝐶1 + 𝐶2) − 𝐶1𝐶2 =
 𝜕𝐶1 (𝐶1 + 𝐶2)2 (𝐶1 + 𝐶2)2 = (2)
 2 2
 𝐶1 1
 𝑐2 = 𝜕𝐶𝑠
 𝜕𝐶2 = (𝐶1 + 𝐶2 ) = (2)
Celotna standardna negotovost kapacitivnosti zaporedne vezave kondenzatorjev ob upoštevanju koefcienta ko-
relacije je:
 √
 𝑢𝑐 (𝐶𝑠) = (𝑐1𝑢 (𝐶1))2 + (𝑐2𝑢 (𝐶2))2 + 2 ⋅ 𝑟⋅𝑐1𝑐2 ⋅ 𝑢 (𝐶1) 𝑢 (𝐶2)
 √ √
 𝑢 2 𝑢 2 1 1
 𝑢𝑐(𝐶𝑠) = + 2 ⋅𝑟 ⋅1
 ( + (
 4 ) 4 ) 4 4 ⋅𝑢2 = 𝑢2 2 + 𝑟 ⋅12
Ker lahko koefcient korelacije r zavzame vrednosti med –1 in +1, se standardna negotovost spreminja:
 √
 1
 𝑟 = −1 ∶ 𝑢𝑐(𝐶𝑠) = 𝑢
 2 2 − 21 = 0
 √
 1
 𝑟=+1 ∶ 𝑢𝑐(𝐶𝑠) = 𝑢
 2 2 + 21 = 𝑢2
in v relativni obliki:
 0 ≤ 𝑤𝑐 (𝐶𝑠) ≤ 𝑢𝑐 (𝐶𝑠) /𝐶𝑠 = 𝑢
 2 ⋅ 𝐶2 = 𝑤(𝐶) = 4,0 ⋅ 10−3
## p19
Standardna merilna negotovost in merilni rezultat 19
18.) S 𝟓𝟏𝟐-mestnim voltmetrom 𝑴𝑼 = ± (𝟎,𝟎𝟏%𝑼 + 𝟎,𝟎𝟏%𝑼𝑫) smo merili stalno napetost pod ena-
kimi pogoji (𝒏 = 𝟏𝟎). Koliko je standardna negotovost merilnega rezultata? Ocenite, kako se spre-
meni, če pri istih vrednostih uporabimo 𝟒𝟏𝟐-mestni oziroma le 𝟑𝟏𝟐-mestni prikaz in upoštevamo
dodatno negotovost zaradi zaokrožitve?
 𝑼/𝑽 ∶ 𝟗𝟗,𝟎𝟕𝟗; 𝟗𝟗,𝟎𝟖𝟕; 𝟗𝟗,𝟏𝟏𝟐; 𝟗𝟗,𝟎𝟔𝟏; 𝟗𝟗,𝟏𝟐𝟑; 𝟗𝟗,𝟎𝟗𝟖; 𝟗𝟗,𝟏𝟑𝟓; 𝟗𝟗,𝟏𝟎𝟒; 𝟗𝟗,𝟏𝟏𝟓; 𝟗𝟗,𝟏𝟒𝟔
Standardno negotovost merilnega rezultata sestavljata dva prispevka: negotovost vrednotenja tipa A zaradi po-
navljanja meritev in negotovost vrednotenja tipa B kot prispevek merilne metode in instrumentacije. V primeru
vrednotenja negotovosti tipa B je prevladujoč lastni pogrešek voltmetra.
Negotovost vrednotenja tipa A dobimo z določitvijo srednje vrednosti, standardnega odklona meritev in standar-
dne negotovosti:
 𝑈 = 99,106 V
 √
 2
 ∑𝑖(𝑈𝑖 − 𝑈)
 𝑠(𝑈) = = 0,025884 V
 𝑛−1
 𝑢𝐴= 𝑠(𝑈)
 √𝑛 = 0,008185 V
Negotovost vrednotenja tipa B dobimo iz mejne vrednosti pogreška, kjer predpostavljamo pravokotno porazdelitev
pogreška:
 𝑢𝐵= 1
 √3𝑀𝑈 = √13 (10−4 ⋅99,106 V + 10−4 ⋅ 200 V) = 0,01727 V
51
2-mestni prikaz nam da 𝑈𝐷 = 200 V (maksimalni prikaz: 199,999).
Skupna standardna negotovost je:
 √
 𝑢𝑐= 𝑢2
 𝐴+ 𝑢2𝐵= 0,01911 V → 𝑢𝐶= 0,020 V
41
2-mestni prikaz nam doda negotovost zaradi zaokrožitve na mestu0,01 V. Skupna negotovost se nekoliko poveča,
vendar se zaradi zaokrožitve na dve mesti to ne pozna:
 𝑢𝑧 = 0,01 V
 2√3 = 0,002887 V
 √
 𝑢2
 𝑢𝑐𝑍 = 𝐴+ 𝑢2𝐵+ 𝑢2𝑧 = 0,01933 V → 𝑢𝐶 = 0,020 V
31
2-mestni prikaz nam doda negotovost zaradi zaokrožitve na mestu0,1 V. Ta negotovost pa je večja in se zelo
pozna v skupni negotovosti:
 𝑢𝑧= 0,1 V
 2√3 = 0,02887 V
 √
 𝑢𝑐𝑍 = 𝑢2
 𝐴+ 𝑢2𝐵+ 𝑢2𝑧 = 0,03462 V → 𝑢𝐶 = 0,035 V
## p20
Standardna merilna negotovost in merilni rezultat 20
19.) S pomočjo robota in tokovnih klešč merimo tok v vodniku. Meritev izvajamo tako, da robot
dela meritve z vodnikom v različnih točkah znotraj klešč in se nato vsakič vrne v centralno točko.
Centralna točka je tista, v kateri je vodnik v središču klešč. Izračunajte merilni pogrešek klešč!
Določite negotovost zaradi ponovljivosti meritev klešč in negotovost zaradi obnovljivosti meritve.
Obe negotovosti zapišite v absolutni in relativni obliki.
 ( )
Izmerjene vrednosti na koncu meritve so bile:
Referenčni tok: 𝑰𝐫𝐞𝐟 = 𝟐,𝟓𝟎𝟏𝟐𝟐𝐀, standardni odklon meritev
𝒔(𝑰𝐫𝐞𝐟) = 𝟎,𝟎𝟐𝟗𝟐𝐦𝐀.
Statistika meritev v centralni točki: povprečje 𝑰𝟏 = 𝟐,𝟒𝟗𝟒𝟔𝟒𝐀,
razlika med največjo in najmanjšo izmerjeno vrednostjo 𝚫𝟏 =
𝟏𝟔𝟓𝝁𝐀.
Statistika meritev v izbrani točki: povprečje 𝑰𝟐 = 𝟐,𝟒𝟗𝟒𝟔𝟎𝐀,
razlika med največjo in najmanjšo izmerjeno vrednostjo 𝚫𝟐 =
𝟐,𝟑𝟏𝐦𝐀.
Merilni pogrešek klešč E je razlika med s kleščami izmerjeno vrednostjo toka (povprečjem vseh izmerjenih vre-
dnosti) in pravo, referenčno vrednostjo toka Iref.
 𝐸= 𝐼2 − 𝐼ref = 2,49460 A −2,50122 A = −0,00662 A = −6,62 mA
Negotovost zaradi ponovljivosti meritev klešč lahko izračunamo iz statistike meritev v izbrani točki, in sicer s
pomočjo ocene spreminjanja izmerjenih vrednosti (to je razlike med največjo in najmanjšo izmerjeno vrednostjo):
 𝑢(𝐸𝑝) = Δ2 = 0,6668 mA = 0,67 mA oziroma
 2√3 = 2,321√m3A
 𝑤(𝐸𝑝) = 𝑢(𝐸𝑝) = 0,6668 mA
 𝐼2 2,49460 A = 0,027 %
Negotovost zaradi obnovljivosti meritve izračunamo iz statistike meritev v centralni točki. Tok klešče tam izmerijo
v zaporednih serijah meritev, pri čemer se vsakič odmaknejo in nato znova obkrožijo vodnik.
 𝑢(𝐸ob) = Δ1 = 47,631 𝜇A = 48 𝜇A oziroma
 2√3 = 1625√𝜇3A
 𝑤(𝐸ob) = 𝑢(𝐸ob) = 47,631 𝜇A
 𝐼1 2,49464 A = 1,9 ⋅10−5
## p21
Standardna merilna negotovost in merilni rezultat 21
20.) Podajte merilni rezultat s standardno merilno negotovostjo 𝒖, če ste devetkrat pomerili nape-
tost z multimetrom. Ocenjena standardna negotovost populacije je 𝒔𝒑 = 𝟒𝟖𝝁𝐕.
 𝒋 1 2 3 4 5 6 7 8 9
 𝑼(𝑽) 6,00019 6,00011 6,00024 6,00003 6,00027 6,00015 6,00009 6,00012 6,00007
Spodaj so podane multimetrove specifkacije - za izračun negotovosti meritve upoštevajte samo
točnost multimetra, ki ste ga uporabljali štiri mesece po nakupu.
 DC Voltage Accuracy (ppm of Reading + ppm of Range)
 Range 24 Hour 90 Day 1 Year 2 Year
 100 mV 2,5 + 3 3,0 + 3 4 + 3 10 + 3
 1 V 1,5 + 0,3 2,6 + 0,3 3 + 0,3 10 + 0,3
 10 V 0,5 + 0,05 2,1 + 0,05 3 + 0,05 10 + 0,05
 100 V 2,5 + 0,3 4,0 + 0,3 5 + 0,3 10 + 0,3
 1000 V 2,5 + 0,1 4,0 + 0,1 5 + 0,1 10 + 0,1
Povprečna vrednost izmerjenih vrednosti je enaka:
 𝑛
 𝑈= 1 ∑𝑈𝑗 = 1
 𝑛 9(6,00019 V + 6,00011 V + ... + 6,00024 V) = 6,000141 V
 𝑗=1
Negotovost tipa A se izračuna iz standardnega odklona popupacije 𝑠𝑝:
 𝑢𝐴(𝑈) = 𝑠𝑝 = 0,000016 V
 √𝑛 = 48√𝜇9V
Pri negotovosti tipa B se upošteva meja pogreška merilnega instrumenta. Iz specifkacij multimetra lahko raz-
beremo, da je njegova meja pogreška za merjenje napetosti na območju 10 V enaka vsoti 3,0 ppmod izmerjene
vrednosti in 0,05 ppm dosega, ki je v našem primeru 10 V. Po štirih mesecih moramo upoštevati mejo pogreška za
eno leto. Oznaka ppm (parts per million) pomeni 10−6.
 𝑀𝑈 = (3,0 ⋅10−6 ⋅ 6,000141 V + 0,05 ⋅10−6 ⋅ 10 V) = 0,0000185 V
in od tod negotovost tipa B:
 𝑢𝐵(𝑈) = 𝑀𝑈 = 0,0000107 V
 √3 = 0,000√03185 V
Skupna merilna negotovost tako znaša:
 √
 𝑢(𝑈) = 𝑢2
 𝐴(𝑈) + 𝑢2𝐵(𝑈) = 0,0000192 V → 20 𝜇V
Merilni rezultat s standardno negotovostjo je:
 𝑈 = 6,000141 V, 𝑢(𝑈) = 20 𝜇V, 𝑛 = 9, 𝑘= 1, 𝑝 = 68,3 %
## p22
Standardna merilna negotovost in merilni rezultat 22
21.) S pomočjo tehtnice z merilnim območjem do 𝟏𝟎𝟎𝟎𝐠 in mejo pogreška 𝟏𝟎𝐠 merimo maso ne-
znane uteži. Najprej na tehtnico postavimo utež in jo desetkrat zaporedoma izmerimo (tabela 1.
meritev). Nato opravimo še deset meritev. Pri vsaki od teh desetih meritev utež najprej položimo
na tehtnico, izmerimo rezultat in nato utež odstranimo s tehtnice (tabela 2. meritev). Izračunajte
kombinirano standardno negotovost merjenja mase neznane uteži, pri čemer upoštevajte vsaj tri
prispevke negotovosti. Poimenujte vse prispevke negotovosti, pri čemer predpostavimo pravoko-
tno porazdelitev verjetnosti.
Statistika meritev je sledeča (vse vrednosti so v gramih).
 1. meritev 2. meritev
 povp1 601 povp2 602,8
 min1 599 min2 601
 maks1 602 maks2 606
Kombinirana standardna negotovost merjenja mase 𝑢𝑐(𝑚) je sestavljena najmanj iz prispevka ponovljivosti mer-
jenja 𝑢𝑝(iz 1. meritve), iz obnovljivosti merjenja 𝑢ob(2. meritev) in merilne negotovosti tehtnice 𝑢𝑡, teoretično pa
lahko še iz ločljivosti tehtnice, okoljskih pogojev, postavitve tehtnice, negotovosti zaradi merilca itd.
 √
 𝑢𝑐(𝑚) = 𝑢2𝑝+ 𝑢2ob + 𝑢2𝑡
Prispevek ponovljivosti merjenja 𝑢𝑝 dobimo s predpostavljanjem pravokotne porazdelitve verjetnosti z enačbo
𝑢𝑝= maks1−min1 = 0,866 g.
 2√3
Prispevek obnovljivosti merjenja uob dobimo s predpostavljanjem pravokotne porazdelitve verjetnosti z enačbo
𝑢ob = maks2−min2 = 1,443 g. Opomba - striktno gledano je negotovost zaradi ponovljivosti že vključena tudi v
 2√3
drugo meritev, ko ocenjujem negotovost zaradi obnovljivosti.
Negotovost tehtnice dobimo iz mejnega pogreška:
 𝑢𝑡= 𝑀
 √3 = 1√0 3g = 5,774 g
Skupna negotovost je torej:
 √
 𝑢𝑐(𝑚) = (0,866 g)2 + (1,443 g)2 + (5,774 g)2
 𝑢𝑐(𝑚) = 6,014 g ≡ 6,1 g
## p23
Standardna merilna negotovost in merilni rezultat 23
22.) S kljunastim merilom želimo določiti maso etalona v obliki valja iz znane zlitine. Vemo, da
je gostota zlitine 𝟐𝟏,𝟓𝐠/𝐜𝐦𝟑 (razširjena negotovost gostote 𝟐𝐠/𝒎𝟑, 𝒑 = 𝟗𝟓%, 𝒌 = 𝟐), izmerili pa
smo višino etalona 𝒗 = 𝟑𝟗,𝟏𝟕𝐦𝐦 in premer 𝒅 = 𝟑𝟗,𝟏𝟕𝐦𝐦. Uporabili bomo kljunasto merilo z mejo
pogreška 𝟎,𝟎𝟏𝐦𝐦. Upoštevajte tudi prispevek standardne negotovosti zaradi nihanja temperature,
ki znaša 𝟎,𝟎𝟎𝟏𝐠. Določite popolni merilni rezultat za maso etalona mase!
Maso etalona izračunamo po enačbi 𝑚 = 𝜌 ⋅𝑉,
pri čemer je 𝑉 = 𝜋 (𝑑 2 𝑣
 2 )
Sledi, da je enačba za izračun mase etalona s pomočjo obeh meritev enaka:
 2 2
 𝑑 39,17 mm
 𝑣= 21,5 𝑔 39,17 mm = 1014,8201 g
 𝑚 = 𝜌 ⋅𝜋 (2 ) cm3 ⋅ 𝜋( 2 )
Iz te enačbe lahko izpeljemo merilno negotovost naše meritve 𝑢(𝑚). Med prispevke vključimo tudi negotovost
zaradi nihanja temperature 𝑢(𝑇).
 √
 2 2 2
 𝜕𝑚 𝜕𝑚 𝜕𝑚
 𝑢(𝑚) = + 𝑢2(𝑇)
 (𝜕𝜌 𝑢(𝜌)) + (𝜕𝑑 𝑢(𝑑)) + ( 𝜕𝑣 𝑢(𝑣))
kjer so standardne negotovosti vhodnih veličin:
 𝑢(𝜌) = 𝑈(𝜌) = 2 g
 𝑘 2𝑚3 = 1 𝑚𝑔3 , 𝑢(𝑇) = 0,001 g
 𝑢(𝑣) = 𝑢(𝑑) = 𝑀 = 0,0005774 cm
 √3 = 0,0√1 m3 m
in faktorji občutljivosti enaki:
 2 2
 𝜕𝑚 𝑑 39,17 mm
 39,17 mm = 47,201 cm3
 𝜕𝜌 = 𝜋 (2 ) 𝑣= 𝜋 ( 2 )
 𝜕𝑚 𝑑 39,17 mm
 𝜕𝑑 = 𝜌 ⋅𝜋 (2 ) 𝑣 = 21,5 cm𝑔3 ⋅ 𝜋( 2 ) 39,17 mm = 518,16 c𝑔m
 2 2
 𝜕𝑚 𝑑 39,17 mm
 = 21,5 𝑔 = 259,08 𝑔
 𝜕𝑣 = 𝜌 ⋅𝜋( 2 ) cm3 ⋅ 𝜋( 2 ) cm
 𝑢(𝑚) =
 √
 𝑔 2 2 2
 + (0,001 g)2
 (47,201 cm3 ⋅ 106cm3 ) + (518,16 c𝑔m ⋅ 0,0005774 cm) + (259,08 c𝑔m ⋅ 0,0005774 cm)
 𝑢(𝑚) = 0,3345 g ≡ 0,34 g
Popolni merilni rezultat je:
 𝑚 = 1014,82 g, 𝑢(𝑚) = 0,34 g, 𝑛 = 1
## p24
Standardna merilna negotovost in merilni rezultat 24
23.) Zapišite popolni merilni rezultat za upornost 𝑹𝒙, ki jo izmerimo po napetostno primerjalni
metodi, če efektivno število amplitudnih stopenj uporabljenega voltmetra znaša 𝟏,𝟒 ⋅𝟏𝟎𝟑. Pri tem
upoštevajte, da znaša vrednost referenčnega upora 𝑹𝑵 = 𝟗,𝟗𝟗𝟕(𝟏 ± 𝟏𝟎−𝟒) 𝛀, da voltmeter s 5½-
mestnim prikazom kaže napetosti na 𝑹𝒙 in 𝑹𝑵 𝟏,𝟓𝟐𝟒𝟑𝟏𝐕 oz. 𝟏,𝟓𝟎𝟒𝟐𝟐𝐕.
 𝒎𝑼 = 𝑼𝑫/𝒔(𝑼)
Za merjeno upornost zapišemo:
 𝑈𝑥
 𝑅𝑥 = 𝑅𝑁 = 9,997 Ω1,52431 V
 𝑈𝑁 1,50422 V = 10,1305 Ω ≡ 10,131 Ω
(glej spodaj za zaokroževanje)
Ker sta vrednosti napetosti zelo skupaj (okoli 1%), lahko za standardno negotovost zapišemo:
 √
 2
 𝑚2
 𝑢(𝑅𝑥) 𝑅𝑁 𝑢(𝑈)𝑞
 =
 𝑅𝑥 3 + 2 ⋅( 𝑈𝑁 )
Nominalna ločljivost voltmetra znaša 10 𝜇V. To bi pomenilo negotovost zaradi ločljivosti:
 𝑢(𝑈)𝑞 = 10 𝜇V
 2√3 = 2,89 𝜇V
Voltmeter ima 5½-mestni prikaz, zato je glede na izmerjeni vrednosti njegov doseg 𝑈𝐷 = 1,99999 V ≈ 2 V. Posle-
dično znaša efektivna ločljivost 𝑠(𝑈) zaradi efektivnega števila amplitudnih stopenj 𝑚𝑈:
 2 V
 𝑠(𝑈) = 𝑈𝐷 =
 𝑚𝑈 1,4 ⋅103 = 1,429 mV
Ker je negotovost zaradi nominalne ločljivosti precej majša kot negotovost zaradi efektivne ločljivosti (2,89 𝜇V/
1,429 mV ≈ 0,002), jo zanemarimo, in v izračunu standardne negotovosti upoštevamo poleg prispevka upora 𝑅𝑁
le negotovost zaradi efektivne ločljivosti:
 √ √
 2 2
 𝑚2 𝑠(𝑈) 10−8 1,429 ⋅10−3 V
 𝑢(𝑅𝑥) 𝑅𝑁
 = = = 1,345 ⋅10−3
 𝑅𝑥 3 + 2 ⋅( 𝑈𝑁 ) 3 + 2 ⋅( 1,5042 V )
oz. zaokroženo absolutno standardno negotovost:
 𝑢(𝑅𝑥) = 𝑅𝑥 ⋅1,345 ⋅10−3 = 13,44 mΩ ≡ 14 mΩ
Popolni merilni rezultat zapišemo v obliki:
 𝑅𝑥 = 10,131 Ω, 𝑢 (𝑅𝑥) = 14 mΩ, 𝑛 = 1
## p25
Standardna merilna negotovost in merilni rezultat 25
24.) S pomočjo 𝟔𝟐𝟏-mestnega voltmetra smo merili napetost pod enakimi pogoji (𝒏 = 𝟔). Kako se
razlikujeta standardni merilni negotovosti merjenja napetosti, če smo uporabljali voltmeter takoj
po kalibraciji (manj kot 24 ur) ter po letu in pol po kalibraciji? Merilne vrednosti so bile v obeh
primerih hipotetično enake:
 𝑼/𝑽 ∶ 𝟖𝟗,𝟏𝟐𝟔𝟏; 𝟖𝟗,𝟏𝟐𝟓𝟒; 𝟖𝟗,𝟏𝟐𝟑𝟑; 𝟖𝟗,𝟏𝟐𝟖𝟓; 𝟖𝟗,𝟏𝟐𝟗𝟑; 𝟖𝟗,𝟏𝟐𝟓𝟖
 DC Voltage Accuracy (ppm of Reading + ppm of Range)
 Range 24 Hour 90 Day 1 Year 2 Year
 100 mV 2,5 + 3 3,0 + 3 4 + 3 10 + 3
 1 V 1,5 + 0,3 2,6 + 0,3 3 + 0,3 10 + 0,3
 10 V 0,5 + 0,05 2,1 + 0,05 3 + 0,05 10 + 0,05
 100 V 2,5 + 0,3 4,0 + 0,3 5 + 0,3 10 + 0,3
 1000 V 2,5 + 0,1 4,0 + 0,1 5 + 0,1 10 + 0,1
Standardna negotovost merilnega rezultata sestavljata dva prispevka: negotovost tipa A zaradi ponavljanja meritev
in negotovost tipa B kot prispevek merilne metode in instrumentacije. V primeru negotovosti tipa B je prevladujoč
lastni pogrešek voltmetra.
Negotovost tipa A dobimo z določitvijo srednje vrednosti, standardnega odklona meritev 𝑠(𝑈) in standardne ne-
gotovosti vrednotenja tipa A (𝑢𝐴):
 𝑈 = 89,12640 V
 √
 2
 ∑𝑖 (𝑈𝑖 − 𝑈)
 𝑠(𝑈) = = 0,002185 V
 𝑛−1
 𝑢𝐴= 𝑠(𝑈)
 √𝑛 = 0,000892 V
Negotovost tipa B dobimo iz mejne vrednosti pogreška, kjer predpostavljamo pravokotno porazdelitev pogreška.
Doseg multimetra je v našem primeru 612-mestnega prikaza lahko samo 100 V. Oznaka ppm (parts per million)
pomeni 10−6.
Negotovost zaradi lastnega pogreška voltmetra takoj po kalibraciji 𝑀𝑈 = (2,5 ⋅ 10−6 ⋅ 𝑈 + 0,3 ⋅ 10−6 ⋅ 𝑈𝐷) je:
 𝑢𝐵= 1
 √3𝑀𝑈 = √13 (2,5 ⋅ 10−6 ⋅ 89,1264 V + 0,3 ⋅ 10−6 ⋅ 100 V) = 0,000146 V
Ta negotovost je zanemarljiva proti standardni negotovost tipa A (𝑢𝐵 < 𝑢𝐴/5) in zapišemo poenostavljeno skupno
standardno merilno negotovost:
 √
 𝑢𝑐 = 𝑢2
 𝐴 + 𝑢2𝐵 ≈ 𝑢𝐴 = 0,000892 V → 𝑢𝐶 = 0,00090 V
Negotovost zaradi lastnega pogreška voltmetra po letu in pol po kalibraciji 𝑀𝑈 = (10 ⋅ 10−6 ⋅ 𝑈 + 0,3 ⋅ 10−6 ⋅ 𝑈𝐷)
je:
 𝑢𝐵= 1
 √3𝑀𝑈 = √13 (10 ⋅ 10−6 ⋅ 89,1264 V + 0,3 ⋅ 10−6 ⋅ 100 V) = 0,000532 V
Skupno standardno merilno negotovost zapišemo:
 √
 𝑢𝑐 = 𝑢2
 𝐴 + 𝑢2𝐵 = 0,001039 V → 𝑢𝐶 = 0,0011 V
## p26
Standardna merilna negotovost in merilni rezultat 26
25.) Frekvenco merimo posredno preko merjenja razmerja vhodne in izhodne napetosti na RC
členu prvega reda. Kolikšna je merjena frekvenca in njena standardna negotovost, če je razmerje
napetosti 𝒓 = 𝑼𝟐/𝑼𝟏 = 𝟎,𝟓𝟑𝟐 ± 𝟎,𝟎𝟎𝟐 in časovna konstanta 𝝉 = 𝟓,𝟎𝟎𝐦𝐬 ± 𝟎,𝟎𝟏𝐦𝐬? Medsebojne kore-
lacije zanemarite (𝒓𝐢𝐣 = 𝟎).
 𝑼𝟐 𝟏
 =√
 𝑼𝟏 𝟏 + 𝝎𝟐𝝉𝟐
Iz podane enačbe lahko izpostavimo frekvenco:
 √
 2 √
 𝑈1 √
 −1 2 −1
 (𝑈2 ) (1𝑟 ) 𝑟−2 − 1
 𝑓 = 1 = 1 = = 50,663 Hz
 2𝜋 𝜏 2𝜋 𝜏 2𝜋𝜏
in enačbo nato parcialno odvajamo, da dobimo koefciente občutljivosti:
 𝜕𝑓 1 1 −2𝑟−3 1 𝑟−3
 |𝑐1| = = √ = √ = 132,823 Hz
 𝜕𝑟 2𝜋𝜏 (2 𝑟−2 −1) 2𝜋𝜏 𝑟−2 −1
 | | | |
 √ √
 𝜕𝑓 𝑟−2 −1 𝑟−2 −1
 |𝑐2| = = ⋅(−𝜏−2) = = 10132,6 (Hz)2
 |𝜕𝜏| 2𝜋 2𝜋𝜏2
 | |
Standardno negotovost posredno merjene veličine 𝑓 določajo s 𝑐𝑖 utežene negotovosti neposredno merjenih veličin
𝑢𝑖 = 𝑀𝑖/√3:
 √
 √
 𝑢(𝑓) = 𝑐2 𝑐2
 1 ⋅ 𝑢21 + 𝑐2 ⋅ 𝑢2 = 1 ⋅ 𝑀𝑟2 2 ⋅ 𝑀𝜏2
 3 + 𝑐2 3
 √
 𝑢(𝑓 ) = 𝑐2 + 𝑐2 = 0,16415 Hz
 1 ⋅ (0,002)2 2 ⋅ (0,00001 s)2
 3 3
Zaokrožen merilni rezultat za frekvenco je enak:
 𝑓 = 50,66 Hz, 𝑢(𝑓 ) = 0,17 Hz, 𝑛 = 1
## p27
Standardna merilna negotovost in merilni rezultat 27
26.) Pri merjenju 𝑹𝒙 po UI metodi uporabite vezavo z manjšim sistematičnim pogreškom in dolo-
čite merilni rezultat s standardno negotovostjo.
ampermeter: 𝑰𝑫 = 𝟐𝟎,𝟎𝟎𝐦𝐀, 𝑰 = 𝟏𝟖,𝟒𝟐 𝐦𝐀, 𝑴𝑰 = ± (𝟎,𝟐 %𝑰 + 𝟓 𝐝𝐢𝐠), 𝑼𝑨𝟎 = 𝟐𝟎𝟎𝐦𝐕
voltmeter: 𝑼𝑫 = 𝟐𝟎𝟎,𝟎𝐕, 𝑼 = 𝟏𝟏𝟓,𝟔 𝐕, 𝑴𝑼 = ± (𝟎,𝟐 %𝑼 + 𝟎,𝟑%𝑼𝑫 + 𝟐 𝐝𝐢𝐠), 𝑹𝑽 = 𝟏𝟎𝐌𝛀
 115,6 V
Upornost ocenimo s pomočjo podanih odčitkov: 𝑅𝑥 = 𝑈𝐼 = 18,42 mA = 6275,79 Ω
Kadar priključimo voltmeter neposredno na upor, je izmerjena napetost
tudi napetost na uporu in je tok ampermetra prevelik za tok skozi upor-
nost voltmetra. Sistematični pogrešek je sorazmeren razmerju 𝑅𝑥/𝑅𝑉:
 𝑅𝑥
 𝑒1 = − ≈ −𝑅𝑥 = −6,28 ⋅ 10−4
 𝑅𝑥 + 𝑅𝑉 𝑅𝑉
Če priključimo ampermeter neposredno pred upor, je tok ampermetra
enak toku skozi upor in je napetost voltmetra prevelika za padec na
upornosti ampermetra 𝑅𝐴 = 𝑈𝐴0/𝐼𝐷 = 10 Ω. Sistematični pogrešek je
sorazmeren kvocientu:
 𝑒2 = −𝑅𝐴 = −1,6 ⋅ 10−3
 𝑅𝑥
Sistematični pogrešek je zanemarljiv, če je manjši kot desetina standardne negotovosti merilnega rezultat 𝑒 <
𝑤𝑐 (𝑅𝑥) /10. To merilno negotovost sestavljata v našem primeru dva prispevka (voltmetra in ampermetra):
 0,2 V
 𝑤(𝑈) = 𝑚𝑈 = 1
 √3 = 𝑀√𝑈/3𝑈 √3 (2 ⋅ 10−3 + 3 ⋅ 10−3 210105,06 V +115,6 V) = 5,15 ⋅ 10−3
 𝑤(𝐼) = 𝑚𝐼 = 1
 √3 = 𝑀√𝐼/3𝐼 √3 (2 ⋅ 10−3 + 108,0,452mmAA) = 2,722 ⋅ 10−3
Ker imamo v izrazu za 𝑅𝑥 kvocient dveh neposredno merjenih veličin, zapišemo skupno standardno negotovost v
relativni obliki:
 √
 𝑤𝑐 (𝑅𝑥) = 𝑤2(𝑈) + 𝑤2(𝐼) = 5,83 ⋅ 10−3
in še v absolutni obliki: 𝑢𝑐 (𝑅𝑥) = 𝑤𝑐 (𝑅𝑥) ⋅𝑅𝑥 = 36,6 Ω
Sistematični pogrešek ni zanemarljiv pri nobeni varianti:
 |𝑒1| = 6,28 ⋅ 10−4oz. |𝑒2| = 1,6 ⋅ 10−3 > 𝑤𝑐 (𝑅𝑥) /10 = 5,83 ⋅ 10−4
Uporabimo prvo varianto, kjer moramo upoštevati še korekcijo sistematičnega pogreška (𝐾 = −𝑒1): 𝑅𝑥 =
6275,79(1 + 𝐾)Ω = 6275,79 (1 + 6,28 ⋅ 10−4) Ω = 6279,73 Ω
Merilni rezultat s standardno merilno negotovostjo podamo zaokroženo v obliki:
 𝑅𝑥 = 6280 Ω; 𝑢𝑐 (𝑅𝑥) = 37 Ω; 𝑛 = 1
## p28
Standardna merilna negotovost in merilni rezultat 28
27.) Trem uporom z enako nazivno vrednostjo, smo izmerili upornost z istim instrumentom. Stan-
dardna negotovost je bila 𝒖(𝑹) = 𝟎,𝟔𝟑𝐦𝛀. Upore vežemo vzporedno. Koliko je standardna negoto-
vost upornosti te vezave? 𝒓(𝒙𝒊, 𝒙𝒋) = 𝟏
 √
 𝑵 𝑵−𝟏 𝑵
 𝒖𝒄(𝒚) = ∑[𝒄𝒊𝒖(𝒙𝒊)]𝟐 + 𝟐 ∑ ∑
 𝒄𝒊𝒄𝒋𝒓 (𝒙𝒊, 𝒙𝒋) 𝒖 (𝒙𝒊) 𝒖 (𝒙𝒋)
 𝒊=𝟏 𝒊=𝟏 𝒋=𝒊+𝟏
Upornost vzporedne vezave treh enakih uporov (𝑅1 = 𝑅2 = 𝑅3 = 𝑅) zapišemo v obliki:
 1
 = 1 + 1 + 1 = 𝑅2𝑅3 + 𝑅1𝑅3 + 𝑅1𝑅2
 𝑅𝑠 𝑅1 𝑅2 𝑅3 𝑅1𝑅2𝑅3
Pri čemer je skupna upornost enaka:
 𝑅1𝑅2𝑅3
 𝑅𝑠 = = 𝑅3
 𝑅2𝑅3 + 𝑅1𝑅3 + 𝑅1𝑅2 3𝑅2 = 𝑅3
Pri določanju standardne negotovosti vzporedne vezave uporov moramo upoštevati standardne negotovosti mer-
jenja upornosti 𝑢(𝑅), koefciente občutljivosti 𝑐 in korelacijske faktorje 𝑟 kot zahteva podana enačba:
 √
 𝑢𝑐(𝑅𝑠) = [𝑐1𝑢(𝑅1)]2 + [𝑐2𝑢 (𝑅2)]2 + [𝑐3𝑢 (𝑅3)]2 + 2 [𝑐1𝑐2𝑟 (𝑅1, 𝑅2) 𝑢(𝑅1) 𝑢 (𝑅2)] + ...
Koefciente občutljivosti dobimo z delnim odvajanjem skupne enačbe. Faktorji občutljivosti so zaradi enakosti
uporov enaki in sicer:
 𝑐1 = 𝜕𝑅𝑠 = 𝑅2𝑅3(𝑅2𝑅3 + 𝑅1𝑅3 + 𝑅1𝑅2) − (𝑅3 + 𝑅2)𝑅1𝑅2𝑅3 = 𝑅2 ⋅3𝑅2 − 2𝑅 ⋅𝑅3 = 𝑅4
 𝜕𝑅1 (𝑅2𝑅3 + 𝑅1𝑅3 + 𝑅1𝑅2)2 (3𝑅2)2 9𝑅4 = 19
 𝑐2 = 𝜕𝑅𝑠 = 1 = 1
 𝜕𝑅2 9, 𝑐3 = 𝜕𝑅3𝑠 9
Ker smo posamezne upornosti merili z istim instrumentom, so njihove standardne negotovosti enake: 𝑢(𝑅1) =
𝑢(𝑅2) = 𝑢(𝑅3) = 𝑢(𝑅)
Standardna negotovost upornosti vzporedne vezave je:
 √
 √
 𝑢𝑐(𝑅𝑠) = 3 ⋅[𝑐𝑢(𝑅)]2 + 3 ⋅ 2 [𝑐2 ⋅𝑢2(𝑅)] = 9𝑢2(𝑅) = 𝑢(𝑅) = 0,21 mΩ
 92 √9 = 𝑢(3𝑅)
Upoštevali smo korelacije (statistične povezave) med kombinacijami uporov: 𝑅1 ↔ 𝑅2, 𝑅2 ↔ 𝑅3, 𝑅1 ↔ 𝑅3
## p29
Standardna merilna negotovost in merilni rezultat 29
28.) Merimo moč, ki se troši na televiziji. V prvi meritvi smo uporabili precizijski vatmeter, ki je
pokazal moč 𝟑𝟔𝟐,𝟒𝐖, in za katerega je proizvajalec podal, da ima največji pogrešek 𝟏,𝟖𝐖. Nato
smo naredili 10 meritev z drugim umerjenim vatmetrom s standardno negotovostjo 𝒖𝑷𝟐 = 𝟐,𝟏𝐖.
Raztros meritev je znašal 𝒔𝑷 = 𝟗,𝟐𝐖 in povprečna vrednost meritev 𝑷 = 𝟑𝟔𝟑,𝟏𝐖. Z izračunom
pokažite, kateri meritvi lahko bolj verjamemo.
Prva meritev – največji možni pogrešek (ali meja pogreška) je MP = 1,8W, kar pomeni 𝑢1(𝑃) = 𝑀𝑃/√3 = 1,039 W
standardne negotovosti, če predpostavimo enakomerno porazdelitev verjetnosti. Popolni merilni rezultat prve
meritve je torej:
 𝑃 = 362,4 W, 𝑢1(𝑃) = 1,1 W, 𝑛 = 1
Druga meritev ima negotovost, ki je sestavljena iz raztrosa izmerjenih moči in števila meritev (negotovost vredno-
tenja tipa A) ter negotovosti merilnika (negotovost vrednotenja tipa B).
 √ √
 2 2
 𝑠𝑃 9,2 W
 𝑢2(𝑃) = 2 = + (2,1 W)2 = 3,588 W
 + (𝑢𝑃2)
 (√𝑛) (√10 )
Popolni merilni rezultat druge meritve je:
 𝑃= 363,1 W, 𝑢2(𝑃) = 3,6 W, 𝑛 = 10
Bolj zaupamo rezultatu prve meritve, ker ima manjšo merilno negotovost.
## p30
Standardna merilna negotovost in merilni rezultat 30
29.) S pomočjo 𝟔𝟏𝟐-mestnega voltmetra smo merili napetost pod enakimi pogoji (𝒏 = 𝟓). Kako bi
se razlikovali standardni merilni negotovosti merjenja napetosti, če bi uporabljali voltmeter takoj
po kalibraciji (manj kot 24 ur) oziroma po dveh letih po kalibraciji?
 𝑼/𝑽 ∶ 𝟗𝟖,𝟏𝟐𝟑𝟑; 𝟗𝟖,𝟏𝟐𝟓𝟖; 𝟗𝟖,𝟏𝟐𝟓𝟒; 𝟗𝟖,𝟏𝟐𝟗𝟑; 𝟗𝟖,𝟏𝟐𝟖𝟓
 DC Voltage Accuracy (ppm of Reading + ppm of Range)
 Range 24 Hour 90 Day 1 Year 2 Year
 100 mV 2,5 + 3 3,0 + 3 4 + 3 10 + 3
 1 V 1,5 + 0,3 2,6 + 0,3 3 + 0,3 10 + 0,3
 10 V 0,5 + 0,05 2,1 + 0,05 3 + 0,05 10 + 0,05
 100 V 2,5 + 0,3 4,0 + 0,3 5 + 0,3 10 + 0,3
 1000 V 2,5 + 0,1 4,0 + 0,1 5 + 0,1 10 + 0,1
Standardna negotovost merilnega rezultata sestavljata dva prispevka: negotovost tipa A zaradi ponavljanja meritev
in negotovost tipa B kot prispevek merilne metode in instrumentacije. V primeru negotovosti tipa B je prevladujoč
lastni pogrešek voltmetra.
Negotovost tipa A dobimo z določitvijo srednje vrednosti, standardnega odklona meritev 𝑠(𝑈) in standardne ne-
gotovosti vrednotenja tipa A (𝑢𝐴):
 𝑈 = 98,12646 V
 √
 2
 ∑𝑖 (𝑈𝑖 − 𝑈)
 𝑠(𝑈) = = 0,002438 V
 𝑛−1
 𝑢𝐴 = 𝑠(𝑈) → 𝑢𝐴 = 0,0011 V
 √𝑛 = 0,00109 V
Negotovost tipa B dobimo iz mejne vrednosti pogreška, kjer predpostavljamo pravokotno porazdelitev pogreška.
Doseg multimetra je v našem primeru 612-mestnega prikaza lahko samo 100 V. Oznaka ppm (parts per million)
pomeni 10−6.
Negotovost zaradi lastnega pogreška voltmetra takoj po kalibraciji 𝑀𝑈 = (2,5 ⋅ 10−6 ⋅ 𝑈 + 0,3 ⋅ 10−6 ⋅ 𝑈𝐷) je:
 𝑢𝐵= 1
 √3𝑀𝑈 = √13 (2,5 ⋅ 10−6 ⋅ 98,12646 V + 0,3 ⋅ 10−6 ⋅ 100 V) = 0,000159 V
Ta negotovost je zanemarljiva proti standardni negotovost tipa A (𝑢𝐵 < 𝑢𝐴/5) in zapišemo poenostavljeno skupno
standardno merilno negotovost:
 √
 𝑢𝑐 = 𝑢2
 𝐴 + 𝑢2𝐵 = 0,001102 V ≈ 𝑢𝐴 → 𝑢𝐶 = 0,0011 V
Negotovost zaradi lastnega pogreška voltmetra po dveh letih po kalibraciji 𝑀𝑈 = (10 ⋅ 10−6 ⋅ 𝑈 + 0,3 ⋅ 10−6 ⋅ 𝑈𝐷)
je:
 𝑢𝐵= 1
 √3𝑀𝑈 = √13 (10 ⋅ 10−6 ⋅ 98,12646 V + 0,3 ⋅ 10−6 ⋅ 100 V) = 0,000584 V
V tem primeru se lastni pogrešek voltmetra pozna v skupni standardni merilni negotovosti::
 √
 𝑢𝑐 = 𝑢2
 𝐴 + 𝑢2𝐵 = 0,00124 V → 𝑢𝐶 = 0,0013 V
## p31
Preskušanje in umerjanje instrumentov 31
30.) Najmanj koliko impulzev (imp) mora prižgati števec delovne energije med preskusom, da bo
relativna meja pogreška zaradi merjenja časa znašala največ 𝒎𝒕 ≤ 𝟎,𝟏𝟐%? Čas merimo z mejnim
pogreškom 𝑴𝒕 = 𝟎,𝟏𝐬. Obremenitev števca je 𝟏𝐤𝐖, števec pa ima konstanto 𝟕𝟓𝟎𝐢𝐦𝐩/𝐤𝐖𝐡.
Relativno mejo pogreška merjenja časa določimo iz absolutnega mejnega pogreška 𝑀𝑡 = 0,1 s z enačbo:
 𝑚𝑡 = 𝑀𝑡
 𝑡
Če bi šlo za pogrešek štoparice, bi morali upoštevati dvojno vrednost, zaradi pogreška pri začetku in koncu merjenja
časa.
Iz enačbe za izmerjeno energijo števca 𝑊 lahko povežemo potrebno število impulzov števca 𝑁 s časom merjenja
𝑡preko konstante števca 𝐾 ter priključene moči 𝑃:
 𝑊 = 𝑃 ⋅𝑡= 𝑁
 𝐾
Po združitvi obeh enačb dobimo potrebno število vrtljajev, ki mora biti za pravilno meritev celo število:
 0,1 s
 𝑁 = 𝑃𝑀𝑡 𝐾 = 1000 W ⋅
 𝑚𝑡 1,2 ⋅10−3 ⋅750 imp/kWh = 17,4 imp → 18 imp
## p32
Preskušanje in umerjanje instrumentov 32
31.) Želimo preskusiti delovanje števca električne energije
(na sliki). Pri tem želimo uporabiti referenčni sistem za
merjenje električne energije, za katerega vemo, da je nje-
gov mejni pogrešek 𝑴𝒓𝒆𝒇 = ±(𝟎,𝟑% 𝑾𝒓𝒆𝒇 + 𝟎,𝟎𝟕% 𝑾𝑫 + 𝟔 𝐝𝐢𝐠),
kjer je 𝑾𝑵 izmerjena vrednost energije, 𝑾𝑫 pa merilni do-
seg sistema. Izračunajte, ali je referenčni sistem, ki je pri po-
skusu kazal vrednost 𝑾𝒓𝒆𝒇 = 𝟎𝟔𝟐,𝟏𝟐𝟎𝐖𝐡, primeren za pre-
skus števca. Referenčni sistem ima na voljo tri merilna ob-
močja (1 Wh, 1000 Wh in 10000 Wh). Za faktor razširitve
običajno upoštevamo razširitveni faktor 𝒌 = 𝟐.
Velja, da je referenčni sistem zadosti točen in posledično primeren za preskus samo takrat, če je njegova razširjena
merilna negotovost enaka ali manjša od tretjine meje pogreška preskušanega števca.
 𝑊95 ≤ 1 (1)
 3𝑚
Meja pogreška (=največja merilna napaka) preskušanega števca je 𝑚 = 2 %, kar razberemo s slike njegove prednje
plošče, kjer je označen razred inštrumenta »CLASS = 2.0«.
Relativna standardna negotovost referenčnega sistema je:
 𝑀𝑟𝑒𝑓 = ±(0,3 % 𝑊𝑁 + 0,07 % 𝑊𝐷 + 6 dig)
 𝑀𝑟𝑒𝑓 = (0,3 % ⋅62,120 Wh + 0,07 % ⋅ 1000 Wh + 6 dig) = 0,892 Wh
kjer ločljivost dobimo iz prikazovalnika referenčnega sistema: 1 dig = 0,001 Wh.
Razširjena merilna negotovost referenčnega sistema znaša:
 2 ⋅0,892 Wh
 𝑊95 = 2𝑤𝑟𝑒𝑓 = 2𝑚𝑟𝑒𝑓 =
 √3 = 2 √𝑀3𝑟𝑊𝑒𝑓𝑁 √3 ⋅62,120 Wh = 1,658 %
kar je več od tretjine meje pogreška preskušanega števca, ki znaša 0,66 %. Torej neenačba (1) ne velja in referenčni
sistem ni primeren.
## p33
Preskušanje in umerjanje instrumentov 33
32.) Rezultat kalibracije voltmetra v štirih točkah je prikazan v tabeli. Prva kolona predstavlja re-
ferenčno vrednost, druga kolona kaže izmerjeno vrednost. Preračunana merilna negotovost volt-
metra je 𝟎,𝟐𝐕. Koliko znaša pogrešek kalibriranega inštrumenta (kolona tri) in koliko je korekcija
kalibriranega inštrumenta (kolona štiri)? Pri uporabljanju voltmetra ste izmerili 𝟏𝟎𝐕. Zapišite
enačbo za pravo vrednost in popolni merilni rezultat!
 𝑼𝐫𝐞𝐟/𝐕 𝑼𝒊/𝐕 𝑬/𝐕 𝑲/𝐕
 5,0 5,2
 10,0 9,9
 15,0 14,8
 20,0 20,1
Pogrešek kalibriranega inštrumenta je razlika izmerjene vrednosti in referenčne vrednosti. Korekcija pa ima obra-
tni predznak pogreška in se prišteva k rezultatu.
 𝑈ref/V 𝑈𝑖/V 𝐸/V 𝐾/V
 5,0 5,2 +0,2 -0,2
 10,0 9,9 -0,1 +0,1
 15,0 14,8 -0,2 +0,2
 20,0 20,1 +0,1 -0,1
Če pri uporabi inštrumenta izmerimo z voltmetrom 10 V, kar je zelo blizu vrednosti umerjene točke 𝑈𝑖 = 9,9 V in
kot zelo dober približek uporabimo kar njeno korekcijo, znaša prava vrednost:
 𝑈= 𝑈𝑖 + 𝐾= 10 V + (+0,1 V) = 10,1 V
Popolni merilni rezultat, zaokrožen na mestu, ki ga zmore prikazati voltmeter, pa je enak:
 𝑈 = 10,1 V, 𝑢(𝑈) = 0,2 V, 𝑛= 1
## p34
Preskušanje in umerjanje instrumentov 34
33.) Z lastno GPS napravo, ki jo želimo umeriti, smo devet krat za-
poredoma izmerili koordinate lokacije (skupina križcev na sliki)
in dobili srednjo vrednost N46,044970 / E14,489609 ter standardni
odklon 3,57 m. Na isti lokaciji smo z drugo referenčno napravo,
ki je povezana z GIS omrežjem stacionarnih postaj, izmerili nasle-
dnji koordinati (trikotnik na sredini slike) N46,044834 / E14,48946
s standardnim odklonom 30 cm. Razdalja med obema paroma ko-
ordinat znaša 𝑬 = 𝟏𝟖,𝟓𝟗𝐦. Podajte popolni merilni rezultat za od-
stopanje 𝑬 umerjane naprave s standardno negotovostjo, pri če-
mer zanemarite časovno lezenje in vpliv okoljskih pogojev.
Rezultat umerjanja je izmerjeno odstopanje kazanja instrumenta s pripadajočo negotovostjo. Odstopanje 𝐸 je v
tem primeru že podano in je enako razdalji med obema izmerjenima koordinatama, to je 18,59 cm.
 𝐸 = 18,59 m ≃ 18,6 cm
Ker je 𝐸izračunan na podlagi razlike med dvema lokacijama, je njegova negotovost 𝑢(𝐸) odvisna tako od raztrosa
izmerjene lokacije 𝑠um,GPS in števila meritev kot tudi negotovosti določanja referenčne lokacije 𝑢GIS,ref (to je sicer
mogoče določiti še bolj točno, glej http://www.gu-signal.si). Zato velja:
 √
 2 √
 𝑠um,GPS
 𝑢(𝐸) = + 𝑢2 1192 cm2 + 302 cm2 = 122,73 cm
 GIS,ref =
 ( √𝑛 )
Ostale negotovosti tipa B (lezenje, ločljivosti, vremenski pogoji, ...) so tu namenoma izpuščeni.
Primerno zaokrožen popolni merilni rezultat umerjanja s standardno negotovostjo je:
 𝐸= 18,6 m, 𝑢(𝐸) = 1,3 m, 𝑛= 9
## p35
Preskušanje in umerjanje instrumentov 35
34.) Umerjali ste digitalni voltmeter s 6½ mestnim prikazovalnikom. Koliko je standardna merilna
negotovost tega voltmetra pri nastavljeni vrednosti in kateri prispevek je prevladujoč v skupni
negotovosti umerjanja?
Razširjena merilna negotovost (𝒌 = 𝟐) referenčnega inštrumenta 𝑼𝒓𝒆𝒇 = 𝟐,𝟎⋅𝟏𝟎−𝟔 𝐕; časovna nesta-
bilnost merjene napetosti je razvidna iz 𝑼𝒓𝒆𝒇,𝐦𝐢𝐧 = 𝟏,𝟐𝟑𝟒𝟓𝟔𝟕𝐕 in 𝑼𝒓𝒆𝒇,𝐦𝐚𝐱 = 𝟏,𝟐𝟒𝟔𝟔𝟖𝟖𝐕; negotovost
zaradi lezenja znaša 𝒖𝐥𝐞𝐳 = 𝟑,𝟐 ⋅𝟏𝟎−𝟔 𝐕; upoštevajte tudi negotovost zaradi ločljivosti umerjanega
voltmetra.
Standardna negotovost referenčnega inštrumenta je za faktor razširitve manjša kot razširjena negotovost.
 𝑢(𝐸𝑟𝑒𝑓 = 𝑈(𝐸𝑟𝑒𝑓) = 2,0 ⋅10−6 V = 1,0 ⋅10−6 V,
 𝑘 2
Negotovost zaradi nestabilnosti merjene napetosti aproksimiramo s pomočjo maksimalne in minimalne vrednosti
izmerjenih vrednosti in za vrednotenje negotovosti najbolj neugodno porazdelitev pogreška – pravokotno obliko:
 𝑢(𝐸𝑡) = |𝐸𝑟𝑒𝑓,max − 𝐸𝑟𝑒𝑓,min| = |1,246688 V − 1,234567 V| = 3,499 ⋅10−3 V,
 2√3 2√3
Negotovost zaradi lezenja znaša 𝑢lez = 3,2 ⋅ 10−6 V.
Negotovost zaradi ločljivosti umerjanega voltmetra pa se izračuna iz podatka o 6½ prikazu. Ločljivost 𝑄 namreč
znaša
 61 ⇒ 1,000000 V ⇒ 𝑄 = 1 ⋅10−6 V
 2
iz nje pa dobimo negotovost zaradi ločljivosti ob upoštevanju pravokotne porazdelitve pogreška:
 𝑄
 𝑢(𝐸𝑞) = = 2,887 ⋅10−7 V
 2√3 = 1 ⋅21√0−36 V
Skupna negotovost 𝑢𝑐 tako znaša:
 √
 𝑢𝑐(𝑈𝑖) = 𝑢2(𝐸𝑟𝑒𝑓) + 𝑢2(𝐸𝑡) + 𝑢2(𝐸lez) + 𝑢2(𝐸𝑞)
 √
 = (1,0 ⋅10−6 V)2 + (3,499 ⋅ 10−3 V)2 + (3,2 ⋅ 10−6 V)2 + (2,887 ⋅ 10−7 V)2
 = 3,499 ⋅10−3 V
Po zaokrožitvi dobimo standardno negotovost: 𝑢𝑐(𝑈𝑖) = 3,5 ⋅ 10−3 V.
Kot je razvidno iz rezultata, je v skupni negotovosti umerjanja prevladujoč prispevek zaradi časovne nestabilnosti
merjene napetosti 𝑢(𝐸𝑡) = 3,499 ⋅ 10−3 V!
## p36
Preskušanje in umerjanje instrumentov 36
35.) Merilnik toka ima kalibracijski certifkat z rezultati kalibracije navedenimi v tabeli. S tem
instrumentom ste izmerili tok 𝟏,𝟕𝟓𝟎𝐀. Podajte merilni rezultat izmerjene vrednosti, če je imel
referenčni instrument 4½ mestni prikazovalnik in mejo pogreška 𝑴𝐫𝐞𝐟 = 𝟎,𝟐 % 𝑰𝒊+ 𝟎,𝟏 % 𝑰𝑫 + 𝟐𝐝𝐢𝐠.
Ostale prispevke k merilni negotovosti uporabljenega instrumenta zanemarimo. Podajte popolni
merilni rezultat!
 𝑰𝒊/𝐀 𝑰𝐫𝐞𝐟/𝐀 𝑬/𝐀
 0,500 0,5250
 1,000 1,0160
 1,500 1,5090
 2,000 1,9950
Rezultat izmerjene vrednosti je potrebno korigirati glede na vrednosti v certifkatu. Korekcija se prišteje in ima
obraten predznak od pogreška v obravnavani točki 𝐾 = −𝐸. Pogrešek je razlika med izmerjeno in pravo referenčno
vrednostjo.
 𝐼𝑖/A 𝐼ref/A 𝐸/A
 0,500 0,5250 -0,0250
 1,000 1,0160 -0,0160
 1,500 1,5090 -0,0090
 2,000 1,9950 +0,0050
Ker v certifkatu ni podatka za pogrešek pri kazanju instrumenta 1,750 A, se ga pridobi z linearno interpolacijo
med sosednjima podanima točkama. Tako je
 𝐸1,75 = 𝐸1,50 + 𝐸2,00 = −0,0090 A + 0,0050 A = −0,0020 A
 2 2
Referenčni instrument bi pri merjeni vrednosti kazal:
 𝐼= 𝐼𝑖 + 𝐾 = 1,7500 A + 0,0020 A = 1,7520 A
Iz prikazovalnika in podatka proizvajalca o meji pogreška referenčnega instrumenta določimo njegovo merilno
negotovost.
 41 ⇒ prikaz 19999 ⇒ 𝐼𝐷 = 2,0000 A
 2 mestni prikazovalnik
 𝑀 = 0,2 % 𝐼𝑖+ 0,1 % 𝐼𝐷 + 2 dig
 = 0,2 % ⋅1,7520 A + 0,1 % ⋅ 2,0000 A + 2 ⋅0,0001 A = 0,0057 A
 𝑢(𝐼) = 𝑀𝐼
 √3 = 0,003293 A
Popolni merilni rezultat je tako:
 𝐼= 1,7520 A, 𝑢(𝐼) = 0,0033 A, 𝑛= 1
## p37
Preskušanje in umerjanje instrumentov 37
36.) Umerjali ste digitalni voltmeter s 5½ mestnim prikazovalnikom. Koliko je standardna merilna
negotovost tega voltmetra pri nastavljeni vrednosti?
Razširjena merilna negotovost za raven zaupanja 𝒑 = 𝟗𝟗 % (𝒌 = 𝟐, 𝟓𝟖) referenčnega inštrumenta
𝑼𝒓𝒆𝒇 = 𝟐,𝟓 ⋅𝟏𝟎−𝟔 𝐕; časovna nestabilnost merjene napetosti je razvidna iz 𝑼𝒓𝒆𝒇,𝐦𝐢𝐧 = 𝟏,𝟐𝟑𝟐𝟒𝟓𝐕 in
𝑼𝒓𝒆𝒇,𝐦𝐚𝐱 = 𝟏,𝟐𝟑𝟑𝟎𝟕𝐕; negotovost zaradi histereze znaša 𝒖𝐡𝐢𝐬𝐭 = 𝟐,𝟎⋅𝟏𝟎−𝟒 𝐕; negotovost zaradi lezenja
znaša 𝒖𝐥𝐞𝐳 = 𝟐,𝟐 ⋅𝟏𝟎−𝟔 𝐕; upoštevajte tudi negotovost zaradi ločljivosti umerjanega voltmetra.
Standardna negotovost referenčnega inštrumenta je za faktor razširitve manjša kot razširjena negotovost. Pri ravni
zaupanja 𝑝 = 99 % (𝑘 = 2, 58) in predpostavljeni Gaussovi porazdelitvi je faktor razširitve 𝑘 = 2,58.
 𝑢(𝐸𝑟𝑒𝑓) = 𝑈(𝐸𝑟𝑒𝑓) = 2,5 ⋅10−6 V = 0,969 ⋅10−6 V,
 𝑘 2,58
Negotovost zaradi nestabilnosti merjene napetosti aproksimiramo s pomočjo maksimalne in minimalne vrednosti
izmerjenih vrednosti in za vrednotenje negotovosti najbolj neugodno porazdelitev pogreška – pravokotno obliko:
 𝑢(𝐸𝑡) = |𝐸𝑟𝑒𝑓,max − 𝐸𝑟𝑒𝑓,min| = |1,23307 V − 1,23245 V| = 1,790 ⋅10−4 V,
 2√3 2√3
Negotovost zaradi histereze znaša 𝑢hist = 2,0 ⋅ 10−4 V in zaradi lezenja 𝑢lez = 2,2 ⋅ 10−6 V.
Negotovost zaradi ločljivosti umerjanega voltmetra pa se izračuna iz podatka o 5½ prikazu. Ločljivost 𝑄 namreč
znaša
 51 ⇒ 1,00000 V ⇒ 𝑄 = 1 ⋅10−5 V
 2
iz nje pa dobimo negotovost zaradi ločljivosti ob upoštevanju pravokotne porazdelitve pogreška:
 𝑄
 𝑢(𝐸𝑞) = = 2,887 ⋅10−6 V
 2√3 = 1 ⋅21√0−35 V
Skupna negotovost 𝑢𝑐 tako znaša:
 √
 𝑢𝑐(𝑈𝑖) = 𝑢2(𝐸𝑟𝑒𝑓) + 𝑢2(𝐸𝑡) + 𝑢2(𝐸hist) + 𝑢2(𝐸lez) + 𝑢2(𝐸𝑞)
 √
 = (0,969 ⋅10−6 V)2 + (1,790 ⋅ 10−4 V)2 + (2,0 ⋅ 10−4 V)2 + (2,2 ⋅ 10−6 V)2 + (2,887 ⋅ 10−6 V)2
 = 2,684 ⋅ 10−4 V
Po zaokrožitvi dobimo standardno negotovost: 𝑢𝑐(𝑈𝑖) = 2,7 ⋅ 10−4 V.
## p38
Preskušanje in umerjanje instrumentov 38
37.) Pri preskušanju enofaznega elektronskega števca delovne energije je bila na referenčnem vat-
metru povprečna moč 𝑷𝑾 = 𝟏𝟓𝟎𝟎𝐖 in čas merjenja 4 minute. Izhod preskušanega elektronskega
števca delovne energije je v tem času oddal 59 impulzov. Izračunajte lastni pogrešek preskušanega
števca, če je konstanta števca 𝑲 = 𝟔𝟎𝟎𝐢𝐦𝐩𝐮𝐥𝐳𝐨𝐯/𝐤𝐖𝐡! Ali preskušanec prestane preskus, če je de-
klariran razred točnosti enak 2? Skicirajte vezje! Ali referenčni merilni sistem zadostuje kriterijem
preskušanja, če lahko referenčno pomeri energijo s skupno razširjeno negotovostjo 𝑾𝟗𝟓 = 𝟎,𝟓%?
Vezalna shema preskušanja razreda točnosti števca električne
 !
energije.
Za izračun lastnega pogreška pri merjenju energije potrebujemo energijo preskušanega števca 𝑊𝑠 in referenčno
energijo 𝑊:
 𝑒= 𝑊𝑠−𝑊
 𝑊
Energija preskušanega števca se izračuna iz števila impulzov in konstante števca:
 59 imp
 𝑊𝑠 = 𝑁
 𝐾 = 600 imp/kWh = 0,0983 kWh = 354000 Ws
Referenčna energija pa je energija, ki jo dobimo s produktom povprečne moči na referenčnem vatmetru in časa
merjenja:
 𝑊 = 𝑃𝑊 𝑡= 1500 W ⋅ 4 min = 360000 Ws
Lastni pogrešek je tako:
 𝑒= 𝑊𝑠 − 𝑊 = 354000 Ws − 360000 Ws = −0,0166 → 𝑒= −1,66 %
 𝑊 360000 Ws
Števec je prestal preskus, saj je lastni pogrešek 𝑒manjši kot je dopustna maksimalna vrednost lastnega pogreška
𝑚, ki je določena z razredom 𝑟 podanim na izmerjeno vrednost kot referenčno vrednostjo:
 𝑟
 |𝑒| = 0,0166 < 𝑚 =
 100 = 0,02
Za preskus je potrebno uporabiti merilni sistem, katerega skupna razširjena negotovost 𝑊95 je manjša ali enaka
1/3 meje pogreška preskušanca 𝑚.
 𝑊95 = 0,005 < 𝑚/3 = 0,006 …
## p39
Preskušanje in umerjanje instrumentov 39
38.) Opišite postopek preskušanja točnosti merilnega instrumenta. Izpeljite izraz za izračun pogre-
ška 𝒆pri preskušanju števca delovne električne energije, v katerem nastopata dejanski čas 𝒕 = 𝟕𝟏𝟔𝐬
za določeno število impulzov 𝑵 = 𝟐𝟎𝟎 in čas 𝒕𝟎, ki bi ga imel števec 𝑲 = 𝟓𝟎𝟎𝐢𝐦𝐩/𝐤𝐖𝐡, če ne bi imel
pogreška pri teh impulzih! Kako je določen čas 𝒕𝟎 in koliko znaša pri moči bremena 𝑷 = 𝟐𝟎𝟎𝟎𝐖?
Koliko je pogrešek?
Preskušanje – je izvajanje tehnične operacije, s katero se po specifciranem postopku določi ena ali več značilnosti
danega proizvoda, procesa ali storitve. Pri preskušanju merilnega instrumenta se preverja skladnost s specifkaci-
jami podanimi v standardu za posamezen merilni instrument.
Pogrešek 𝑒pri preskušanju števca delovne električne energije je določen z:
 𝑒= 𝑊𝑠−𝑊 = 𝑊𝑠
 𝑊 𝑊 −1
pri čemer so:
 𝑁
 𝑊𝑠 = 𝑁 𝑊 = 𝑃𝑡, ⇒ 𝑒=
 𝐾, 𝐾𝑃𝑡 −1
Idealni števec brez pogreška (e=0) bi izmeril 𝑁 = 200 impulzov v času 𝑡0:
 𝑁
 0 = −1 ⇒ 𝑡0 = 𝑁
 𝐾𝑃𝑡0 𝐾𝑃
 200 imp
 𝑡0 = 𝑁 = 720 s
 𝐾𝑃 =500 imp/kWh ⋅ 2000 W = 2 ⋅ 10−4 1000 WW⋅3600 s
Pogrešek števca energije 𝑒 izražen z dejanskim časom in časom, ko ni pogreška, je tako:
 𝑁
 𝑒= −1 = 𝑡0 = 0,0056 → 0,56 %
 𝐾𝑃𝑡 −1 = 𝑁/𝑡𝐾𝑃 𝑡 −1 = 𝑡0 𝑡−𝑡
## p40
Preskušanje in umerjanje instrumentov 40
39.) Opišite postopek preskušanja točnosti merilnega instrumenta. Želimo preskusiti točnost go-
spodinjskega števca električne energije razreda 2. Pri tem želimo uporabiti referenčni sistem za
merjenje električne energije, za katerega vemo, da je njegov mejni pogrešek 𝑴𝑵 = ±(𝟎,𝟏% 𝑾𝑵 +
𝟎,𝟎𝟓% 𝑾𝑫+𝟒 𝐝𝐢𝐠), kjer je 𝑾𝑵 izmerjena vrednost energije, 𝑾𝑫 pa merilni doseg sistema. Referenčni
sistem ima na voljo tri merilna območja (1 Wh, 1000 Wh in 10000 Wh). Izračunajte, ali je referenčni
sistem, ki je pri poskusu kazal vrednost 𝑾𝑵 = 𝟏𝟏𝟓,𝟑𝟏𝐖𝐡, primeren za preskus števca. Za faktor
razširitve običajno upoštevamo razširitveni faktor 𝒌 = 𝟐.
Preskušanje – je izvajanje tehnične operacije, s katero se po specifciranem postopku določi ena ali več značilnosti
danega proizvoda, procesa ali storitve. Pri preskušanju merilnega instrumenta se preverja skladnost s specifkaci-
jami podanimi v standardu za posamezen merilni instrument.
Za preskušanje električnih števcev velja, da je referenčni sistem zadosti točen in posledično primeren za preskus
takrat, ko je njegova razširjena merilna negotovost enaka ali manjša od tretjine meje pogreška preskušanega števca
𝑊95 ≤ 𝑚/3.
Meja pogreška za izmerjeno vrednost preskušanega števca je 𝑚 = 2 %.
Relativna standardna negotovost referenčnega sistema je:
 𝑀𝑁 = ±(0,1 % 𝑊𝑁 + 0,05 % 𝑊𝐷 + 4 dig)
 𝑀𝑁 = (0,1 % ⋅115,31 Wh + 0,05 % ⋅ 1000 Wh + 4 ⋅0,01 Wh) = 0,655 Wh
kjer ločljivost dobimo iz prikazovalnika referenčnega sistema: 1 dig = 0,01 Wh.
Razširjena merilna negotovost referenčnega sistema znaša:
 2 ⋅0,655 Wh
 𝑊95 = 2𝑤𝑁 = 2𝑚𝑁 =
 √3 = 2 √𝑀3𝑊𝑁𝑁 √3 ⋅115,31 Wh = 0,656 %
kar je manj od tretjine meje pogreška preskušanega števca, ki znaša 0,66 %. Referenčni sistem je primeren za
preskušanje števca pri merjeni vrednosti.
## p41
Preskušanje in umerjanje instrumentov 41
40.) Opišite postopek umerjanja oz. kalibracije instrumenta. Voltmeter ima kalibracijski certif-
kat z rezultati kalibracije navedenimi v tabeli. Koliko znaša pogrešek kalibriranega instrumenta
(stolpec 3)? S tem instrumentom ste izmerili napetost 𝟏,𝟓𝟎𝟑𝟐𝐕. Podajte popolni merilni rezultat
izmerjene vrednosti, če je imel referenčni instrument 5½ mestni prikazovalnik in mejo pogreška
𝑴𝐫𝐞𝐟 = 𝟎,𝟏% 𝑼𝒊+𝟎,𝟏 % 𝑼𝑫 +𝟑 𝐝𝐢𝐠. Ostale prispevke k merilni negotovosti uporabljenega instrumenta
zanemarimo. Podajte popoln merilni rezultat!
 𝑼𝒊/𝐕 𝑼𝐫𝐞𝐟/𝐕 𝑬/𝐕
 0,5000 0,52213
 1,0000 1,01567
 1,5000 1,50462
 2,0000 1,99478
Umerjanje oz. kalibracija pomeni niz operacij, s katerimi ugotavljamo povezave med vrednostmi, ki jih kaže
kalibrirani instrument (v našem primeru voltmeter), ter pripadajočimi vrednostmi, ki so realizirane z etaloni pod
določenimi pogoji.
Pogrešek kalibriranega instrumenta je razlika izmerjene vrednosti in referenčne vrednosti 𝐸 = 𝑈𝑖−𝑈ref. Rezultat
izmerjene vrednosti je potrebno korigirati glede na vrednosti v certifkatu. Korekcija se prišteje in ima obraten
predznak od pogreška v obravnavani točki 𝐾 = −𝐸.
 𝑈𝑖/V 𝑈ref/V 𝐸/V 𝐾/V
 0,5000 0,52213 -0,02213 +0,02213
 1,0000 1,01567 -0,01567 +0,01567
 1,5000 1,50462 -0,00462 +0,00462
 2,0000 1,99478 +0,00522 -0,00522
Če pri uporabi instrumenta izmerimo z voltmetrom 1,5032 V, kar je zelo blizu vrednosti umerjene točke 𝑈𝑖 =
1,5000 V in kot zelo dober približek uporabimo kar njeno korekcijo, znaša prava vrednost:
 𝑈 = 𝑈𝑖+ 𝐾 = 1,5032 V − (−0,00462 V) = 1,50782 V
Iz prikazovalnika in podatka proizvajalca o meji pogreška referenčnega instrumenta določimo njegovo merilno
negotovost.
 51 ⇒ prikaz 199999 ⇔ 𝑈𝐷 = 2,00000 V
 2 mestni prikazovalnik
 𝑀𝑈 = 0,1 % 𝑈𝑖 + 0,1 % 𝑈𝐷 + 3 dig
 = 0,1 % ⋅1,5032 V + 0,1 % ⋅ 2,00000 V + 3 ⋅0,00001 V = 0,0035332 V
 𝑢(𝑈) = 𝑀𝑈
 √3 = 2,040 mV ≃ 2,1 mV
Popolni merilni rezultat je tako:
 𝑈 = 1,5078 V, 𝑢(𝑈) = 2,1 mV, 𝑛= 1
## p42
Preskušanje in umerjanje instrumentov 42
41.) Voltmeter ima kalibracijski certifkat z rezultati kalibracije navedenimi v desni tabeli. Koliko
znaša pogrešek kalibriranega instrumenta (stolpec 3)? S tem instrumentom ste izmerili napetost
𝟎,𝟕𝟓𝟎𝟐𝟑𝐕. Podajte popolni merilni rezultat izmerjene vrednosti, če smo pri umerjanju uporabili
referenčni voltmeter (6½ mestni prikaz) in smo ga uporabljali en mesec po njegovi kalibraciji (spe-
cifkacije v levi tabeli).
 DC Voltage Accuracy (ppm of Reading + ppm of Range)
 𝑼𝒊/𝐕 𝑼𝐫𝐞𝐟/𝐕 𝑬/𝐕
 Range 24 Hour 90 Day 1 Year 2 Year
 100 mV 2.5 + 3 3.0 + 3 4 + 3 10 + 3 0,25000 0,251213
 1 V 1.5 + 0.32.6 + 0.3 3 + 0.3 10 + 0.3
 0,50000 0,501567
 10 V 0.5 + 0.05 2.1 + 0.05 3 + 0.05 10 + 0.05
 100 V 2.5 + 0.34.0 + 0.3 5 + 0.3 10 + 0.3 0,75000 0,754062
 1000 V 2.5 + 0.14.0 + 0.1 5 + 0.1 10 + 0.1
 1,00000 0,994078
Umerjanje oz. kalibracija pomeni niz operacij, s katerimi ugotavljamo povezave med vrednostmi, ki jih kaže
kalibrirani instrument (v našem primeru voltmeter), ter pripadajočimi vrednostmi, ki so realizirane z etaloni pod
določenimi pogoji.
Pogrešek kalibriranega instrumenta je razlika izmerjene vrednosti in referenčne vrednosti 𝐸 = 𝑈𝑖−𝑈ref. Rezultat
izmerjene vrednosti je potrebno korigirati glede na vrednosti v certifkatu. Korekcija se prišteje in ima obraten
predznak od pogreška v obravnavani točki 𝐾 = −𝐸.
 𝑈𝑖/V 𝑈ref/V 𝐸/V 𝐾/V
 0,25000 0,251213 -0,001213 +0,001213
 0,50000 0,501567 -0,001567 +0,001567
 0,75000 0,754062 -0,004062 +0,004062
 1,00000 0,994078 +0,005922 -0,005922
Če pri uporabi instrumenta izmerimo z voltmetrom 0,75023 V, kar je zelo blizu vrednosti umerjene točke 𝑈𝑖 =
0,75000 V in kot zelo dober približek uporabimo kar njeno korekcijo, znaša prava vrednost:
 𝑈 = 𝑈𝑖+ 𝐾 = 0,75023 V + (+0,004062 V) = 0,754292 V
Iz prikazovalnika (6½ mestni prikaz → 𝑈𝐷 = 1 V) in podatka proizvajalca o meji pogreška referenčnega instru-
menta en mesec po kalibraciji (glej obdobje 90 dni po kalibraciji, 1 ppm = 10−6), določimo njegovo merilno nego-
tovost. Meja lastnega pogreška referenčnega voltmetra en mesec po kalibraciji je:
 𝑀𝑈 = 2,6 ⋅10−6𝑈𝑖 + 0,3 ⋅10−6𝑈𝐷
 = 2,6 ⋅10−6 ⋅0,75023 V + 0,3 ⋅ 10−6 ⋅1,000000 V = 0,00000225 V
 𝑢(𝑈) = 𝑀𝑈
 √3 = 1,299 𝜇V ≃ 1,3 𝜇V
Popolni merilni rezultat je tako:
 𝑈 = 0,754292 V, 𝑢(𝑈) = 1,3 𝜇V 𝑛= 1
Popolni merilni rezultat zapišemo na mestu, ki ga določa ločljivost voltmetra:
 𝑈 = 0,754292 V, 𝑢(𝑈) = 2 𝜇V, 𝑛= 1
## p43
Vključitev merilnih instrumentov in sistematični pogrešek 43
42.) Enosmerno napetost med točkama A in B ste merili z dvema vzporedno vezanima voltme-
 ′ ′
troma, ki sta kazala 𝑼𝐕𝟏 = 𝟑,𝟏𝟗𝟔𝟕𝐕 in 𝑼𝐕𝟐 = 𝟑,𝟏𝟗𝟔𝟖𝐕. Če ste odklopili drugi voltmeter, je kazal
prvi 𝑼𝐕𝟏 = 𝟑,𝟐𝟓𝟎𝟎𝐕, in če ste odklopili prvi voltmeter, je kazal drugi 𝑼𝐕𝟐 = 𝟑,𝟖𝟐𝟑𝟓𝐕. V katerem pri-
meru ste bili najbližje napetosti pred priključitvijo instrumentov med točki A in B, če sta upornosti
voltmetrov 𝑹𝐕𝟏 = 𝟏𝐌𝛀 in 𝑹𝐕𝟐 = 𝟏𝟎𝐌𝛀? Koliko je bil tedaj sistematični pogrešek?
Skupna upornost paralelne vezave dveh uporov je vedno manjša kot posamezni upor,
 𝑅V1𝑅V2
 𝑅𝑉∥ = 𝑅V1 ∥ 𝑅V2 = = 0,9091 MΩ
 𝑅V1 + 𝑅V2
zato najmanj bremenimo vir, kadar merimo napetost samostojno samo z enim voltmetrom.
Ker ima drugi voltmeter večjo notranjo upornost kot prvi, imamo najmanjše odstopanje od napetosti pred priklju-
čitvijo instrumentov, ki jo želimo določiti, kadar uporabljamo samostojno drugi voltmeter z 𝑅V2 = 10 MΩ.
 𝑅V2
 𝑈V2 = 𝑈AB
 𝑅0 + 𝑅V2
Če želimo ugotoviti napetost praznega teka 𝑈AB, uporabimo še odčitek drugega voltmetra pri paralelni vezavi
obeh:
 ′ 𝑅𝑉∥
 𝑈
 V2 = 𝑈AB
 𝑅0 + 𝑅𝑉∥
Napetost praznega teka 𝑈0 je tako:
 ′ 𝑅𝑉∥ −𝑅V2
 𝑈AB = 𝑈V2𝑈V2 ′ = 3,9000 V,
 𝑅𝑉∥𝑈V2 − 𝑅V2 ⋅ 𝑈V2
sistematični pogrešek pa:
 𝑒 = 𝑈V2 − 𝑈0 = −1,96 %.
 𝑈0
## p44
Vključitev merilnih instrumentov in sistematični pogrešek 44
43.) Koliko je upornost napetostne tuljavice vatmetra 𝑹𝐖,𝐧 pri merjenju moči na bremenu 𝑹𝒃 =
𝟑𝟖𝟗,𝟒𝟓𝛀, da je pogrešek zaradi priključitve 𝒆𝑷 = 𝟎,𝟑𝟕𝟕𝟒%, če ste izmerili 𝑼𝑾 = 𝟓,𝟎𝟕𝟎𝐕, 𝑰𝑾 =
𝟏𝟐,𝟓𝟔𝐦𝐀, napajalna napetost je 𝑼𝟎 = 𝟏𝟎,𝟎𝟎𝐕, 𝑹𝟎 = 𝟑𝟖𝟖,𝟓𝟗𝛀 in pogrešek zaradi vključitve vatme-
tra v vezje 𝒆𝑷,𝟎 = −𝟎,𝟕𝟐𝟐𝟕%? Narišite vezje!
Izračunamo moč bremena, kadar vatmeter ni vključen v vezje, ker poznamo napajalno napetost vezja 𝑈0 in obe
upornosti 𝑅𝑏 in 𝑅0:
 𝑅𝑏 389,45 Ω
 𝑈b,0 = 𝑈0 ⋅ = 10,00 V
 𝑅0 + 𝑅𝑏 388,59 Ω + 389,45 Ω = 5,006 V,
 𝑈0 10,00 V
 𝐼b,0 = =
 𝑅0 + 𝑅𝑏 388,59 Ω + 389,45 Ω = 12,85 mA,
 𝑃b,0 = 𝑈b,0 ⋅𝐼b,0 = 64,335 mW
Ker poznamo tudi pogrešek vključitve vatmetra, lahko izračunamo kaj kaže:
 𝑒𝑃,0 = 𝑃𝑊 − 𝑃b,0 ⇒ 𝑃𝑊 = 𝑃𝑏,0 ⋅(1 + 𝑒𝑃,0) = 63,87 mW
 𝑃b,0
Ker imamo podatek, da predstavlja sistematični pogešek priključitve upornost napetostne tuljavice watmetra 𝑅W,n,
dobimo spodnjo nadomestno shemo vezave, kjer je napetost 𝑈𝑊 pravilno zmerjena in je tok 𝐼𝑊 prevelik za vre-
dnost toka skozi napetostno tuljavico:
 ! !("#%& )!
 "" #
 !# !!
 "#%$ "#%&
 # "! # !! "
 !
Iz enačbe za moč na bremenu in enačbe za pogrešek zaradi priključitve vatmetra izračunamo iskano notranjo
upornost napetostne veje watmetra.
 𝑃𝑊
 𝑒𝑃 = 𝑃𝑊−𝑃𝑏 →𝑃𝑏=
 𝑃𝑏 1 + 𝑒𝑃
 𝑃𝑏= 𝑈𝑏 ⋅𝐼𝑏= 𝑈𝑊 ⋅(𝐼𝑊 − 𝑈𝑊 )
 𝑅W,n
 𝑈2
 𝑊
 𝑅W,n = = 0, 522 MΩ
 𝑈𝑊 ⋅𝐼𝑊 − 𝑃𝑊
 1+𝑒𝑃
## p45
Vključitev merilnih instrumentov in sistematični pogrešek 45
44.) Koliko je največja vrednost, ki jo lahko pričakujemo na prikazovalniku voltmetra z 𝑼𝑫 =
𝟏𝟎𝟎,𝟎𝐕; 𝑹𝑽𝟎 = 𝟐𝟎𝟎𝛀/𝑽 ; 𝑴𝒖 = ± (𝟎,𝟏%𝑼 + 𝟎,𝟏%𝑼𝑫), ko merimo napetost sinusnega vira? Netočnosti
impedanc in frekvence zanemarite. Skicirajte vezje in fazorski diagram!
Vir: - napetost praznega teka: 𝑼𝟎 = 𝟏𝟎𝟎,𝟎𝐕
- notranja impedanca: 𝑹 = 𝟒𝟎𝟎𝛀 𝑳 = 𝟎,𝟓𝐇;
- frekvenca: 𝒇 = 𝟐𝟎𝟎𝐇𝐳
Vezje in fazorski diagram:
 j g
 " ⋅!!
 ! " $
 !
 "⋅#ω$
 #"
 ! !
 # !! ""
 " ⋅! "
Upornost voltmetra izračunamo iz katrakteristične upornosti 𝑅𝑉0 in uporabljenega dosega voltmetra:
 𝑅𝑉 = 𝑅𝑉0 ⋅ 𝑈𝐷 = 200 Ω/𝑉 ⋅100 V = 20 kΩ
 √
Notranja impedanca vira je kompleksna z efektivno vrednostjo: 𝑍0 = 𝑅2 + (𝜔𝐿)2
Po priključitvi nam voltmeter kaže manj, kot je napetost praznega teka 𝑈0. Imamo napetostni delilnik:
 𝑅𝑉 𝑅𝑉
 𝑈𝑉 = 𝑈0 = 𝑈0
 𝑅𝑉 + 𝑍0 𝑅𝑉 + 𝑅 + 𝑗𝜔𝐿
ki ga v efektivni obliki izrazimo z:
 𝑅𝑉 20 kΩ
 𝑈𝑉 = 𝑈0√ √
 (𝑅𝑉 + 𝑅)2 + (𝜔𝐿)2 = 100 V (20 kΩ + 400 Ω)2 + (2𝜋200 Hz ⋅ 0,5 H)2 = 97,9927 V
Ker je mejna vrednost lastnega pogreška voltmetra:
 𝑀𝑢 = ± (0,1 %𝑈 + 0,1%𝑈𝐷) = ± (98 mV + 100 mV) = 0,198 V
lahko na prikazovalniku pričakujemo za to vrednost povečano vrednost:
 𝑈V,max = 𝑈𝑉 + 𝑀𝑈 = 97,993 V + 0,198 V = 98,191 V → 𝑈V,max = 98,2 V
## p46
Vključitev merilnih instrumentov in sistematični pogrešek 46
45.) Koliko je še lahko notranja upornost 𝑹𝟎 tokovnega vira (𝑰𝟎 = 𝟕𝐦𝐀), da bi z ampermetrom
merili tok kratkega stika brez korekcije zaradi vključitve instrumenta?
𝑴𝑰 = ± (𝟎,𝟓 %𝑰 + 𝟎,𝟓 %𝑰𝑫), 𝑰𝑫 = 𝟏𝟎𝐦𝐀, 𝑹𝑨 = 𝟏𝟎𝟎𝐦𝛀
Sistematični pogrešek zaradi vključitve instrumenta 𝐸je zanemarljiv, kadar je desetkrat manjši od negotovosti
izmerjene vrednosti |𝐸| ≤ 110𝑢(𝐼).
 ′
V našem primeru je 𝐸 enak razliki med tokom, ki ga kaže vključeni ampermeter 𝐼0, in tokom kratkega stika:
 ′ 𝑅0
 −𝑅𝐴
 𝐸= 𝐼 𝐼0 −𝐼0 = 𝑅0 −𝑅0 −𝑅𝐴𝐼0 = 𝐼0
 0 −𝐼0 =
 𝑅0 + 𝑅𝐴 𝑅0 + 𝑅𝐴 𝑅0 + 𝑅𝐴
Iz absolutne vrednosti sistematičnega pogreška, ki je sicer negativen, izračunamo iskano vrednost notranje upor-
nosti:
 𝑅𝐴
 |𝐸| = 𝐼0 → 𝑅0 = 𝑅𝐴 (𝐼0 − 𝐸)
 𝑅0 + 𝑅𝐴 𝐸
Merilna negotovost izmerjenega toka je enaka:
 0,5
 𝑢(𝐼) = 𝑀𝐼
 √3 = √13 (1007 mA + 100,5010 mA) = 49,07 𝜇A
Zanemarljivi sistematični pogrešek |𝐸| ≤ 1
 10𝑢(𝐼). mora biti manjši kot 𝐸 ≤4,907 𝜇A, iz česar izračunamo vrednost
za notranjo upornost:
 |𝐸| ≤4,907 𝜇A →
 (𝑅0 = 𝑅𝐴 (𝐼𝐸0 −𝐸)) ≥ 142,5 Ω
## p47
Vključitev merilnih instrumentov in sistematični pogrešek 47
46.) Koliko mora biti upornost ampermetra 𝑹𝑨, da bo sistema- ! !!"
 ! "
tični pogrešek vključitve ampermetra pri merjenju toka 𝑰 skozi
 ##
upor 𝑹𝟐 zanemarljiv?
 "" !!! !! !!#
vezje: 𝑼𝟎 = 𝟐𝟎𝟎𝐕, 𝑹𝟎 = 𝟏𝟎𝟎𝛀, 𝑹𝟏 = 𝟐𝟎𝟎𝛀, 𝑹𝟐 = 𝟐𝟎𝟎𝛀; " ! #
ampermeter: 𝑰𝑫 = 𝟔𝟎𝟎,𝟎𝐦𝐀, 𝑴𝑰 = ± (𝟎,𝟐 %𝑰 + 𝟎,𝟐 %𝑰𝑫)
Tok 𝐼, ki teče pred vključitvijo ampermetra v veji upora 𝑅2, izračunamo iz enačbe za tokovni delilnik, pri čemer
predhodno določimo še tok vira:
 𝑅1𝑅2
 𝐼0 = 𝑈0/ (𝑅0 +
 𝑅1 + 𝑅2 ) = 200 V/ (100 Ω + 100 Ω) = 1 A
 𝑈0 𝑅1 𝑈0𝑅1 𝑈0𝑅1
 𝐼= = = = 500,0 mA
 𝑅0 + 𝑅1𝑅2 𝑅1 + 𝑅2 𝑅0 (𝑅1 + 𝑅2) + 𝑅1𝑅2 𝑅2 (𝑅0 + 𝑅1) + 𝑅0𝑅1
 𝑅1+𝑅2
Po vključitvi ampermetra z upornostjo 𝑅𝐴, teče v tej veji manjši tok:
 𝑈0𝑅1
 𝐼∗ = < 𝐼
 (𝑅2 + 𝑅𝐴) (𝑅0 + 𝑅1) + 𝑅0𝑅1
in sistematični pogrešek vključitve ampermetra je negativen:
 200 V ⋅ 200 Ω
 𝐸𝑠 = 𝐼∗−𝐼 =
 (200 Ω + 𝑅𝐴) (300 Ω) + 20000 Ω2 − 𝐼
Sistematični pogrešek meritve je zanemarljiv, kadar je manjši od desetine standardne negotovosti.
 𝑀𝐼
 |𝐸𝑠| ≤ 𝑢(𝐼)
 10 = 110√3
Za podane vrednosti, privzeti pravokotni porazdelitvi pogreška (𝑢(𝐼) = 𝑀𝐼/√3) in upoštevanju, da se tokova 𝐼∗
in 𝐼zanemarljivo malo razlikujeta, dobimo:
 1
 𝐸𝑠 ≤
 10√3 (2 ⋅ 10−3 ⋅ 500,0 mA + 2 ⋅ 10−3 ⋅ 600,0 mA) = 0,127 mA
Od tod izračunamo iskano upornost 𝑅𝐴:
 200 V ⋅ 200 Ω
 𝐼∗−𝐼 = −𝐸𝑠 ⇒
 (200 Ω + 𝑅𝐴) (300 Ω) + 20000 Ω2 − 500,0 mA = −0,127 mA
 𝑅𝐴 = 0,068 Ω
Upornost ampermetra mora biti manjša od vrednosti 𝑅𝐴 ≤ 0,068 Ω, da je sistematični pogrešek pri merjenju toka
𝐼skozi upor 𝑅2 zanemarljiv.
## p48
Vključitev merilnih instrumentov in sistematični pogrešek 48
47.) Dva brezhibna ampermetra sta priključena vzporedno v vejo s to- A" #"!
 !
 "!
kom 𝑰𝟎 = 𝟖𝐀 na dva različna načina, tako kot kažeta skici. Ampermeter
𝑨𝟏 (𝑰𝑫 = 𝟔𝐀,𝑼𝑨𝟎 = 𝟒𝟖𝐦𝐕) kaže v prvem primeru 𝟔𝐀, v drugem pa 𝟓𝐀.
 "%
Koliko je skupna upornost veznih žic, ki povzročata to razliko?
 &" !
 "!
 A"
 "%
Razliko v toku skozi ampermeter 𝐴1 povzročata upornosti vezi med ampermetroma A"! #"
 "!
𝑅vez,1 in 𝑅vez,2.
 !()*'! !()*'%
 "%
 &"
 "!
 !()*'! !()*'%
 A"
 "%
Vezavi nam dasta dva različna tokovna delilnika:
 𝐼A,1 𝑅A,2 + 𝑅vez
 = = 6
 𝐼0 𝑅A,1 + 𝑅A,2 + 𝑅vez 8
 𝐼A,1 𝑅A,2
 in = = 5
 𝐼0 𝑅A,1 + 𝑅A,2 + 𝑅vez 8
Pri tem smo upoštevali z 𝑅vez = 𝑅vez,1 + 𝑅vez,2 skupno upornost veznih žic.
Upornost ampermetra 𝐴1 določimo iz podatkov:
 𝑅A,1 = 𝑈𝐴0 = 48 mV = 8 mΩ
 𝐼𝐷 6 A
Upornost 𝑅vez pa določimo iz razmerja enačb tokovnega delilnika:
 𝑅A,2 + 𝑅vez
 = 6 → 5𝑅vez = 𝑅A,2
 𝑅A,2 5
in od tod:
 𝐼A,1 5𝑅vez
 = = 5 → 𝑅vez = 𝑅A,1 = 4 mΩ
 𝐼0 𝑅A,1 + 6𝑅vez 8 2
## p49
Vključitev merilnih instrumentov in sistematični pogrešek 49
48.) Koliko je sistematični pogrešek zaradi vključitve ampermetra z dosegom 𝑰𝑫 = 𝟓𝟎𝐦𝐀 in ka-
rakterističnim padcem 𝑼𝐀𝐨 = 𝟏𝟎𝟎𝐦𝐕 pri merjenju toka skozi upor 𝑹?
 #AΩ %AΩ %AΩ!
 #AΩ !
 " #AA'& "# =%AA'&
 % =
 #AΩ "
 &
 +
Kadar vključimo ampermeter v vezje, nam kaže manjši tok, kot je bil tok pred vključitvijo. Vzrok je v končni
upornosti ampermetra, ki jo izračunamo iz karakterističnega padca napetosti 𝑈Ao na izbranem merilnem območju:
 𝑅𝐴 = 𝑈Ao = 100 mV
 𝐼𝐷 50 mA = 2 Ω
Tok skozi upor 𝑅 brez ampermetra določimo po principu superpozicije. Upoštevati moramo, da ima tokovni ge-
nerator neskončno veliko upornost in uporabiti enačbo za tokovni delilnik:
 20 Ω 10 Ω + 20 Ω
 𝐼𝑅 = 𝐼1
 20 Ω + 10 Ω + 20 Ω − 𝐼220 Ω + 10 Ω + 20 Ω = 0,4𝐼1 − 0,6𝐼2 = 20 mA
Ko vključimo ampermeter, se razmere spremenijo in tok se zmanjaša:
 20 Ω 10 Ω + 20 Ω
 𝐼𝐴 = 𝐼1
 20 Ω + 10 Ω + 20 Ω + 2 Ω − 𝐼220 Ω + 10 Ω + 20 Ω + 2 Ω = 76,92 mA − 57,69 mA = 19,23 mA
Sistematični pogrešek zaradi vključitve ampermetra je :
 𝑒 = 𝐼𝐴 − 1 = −0,0385 → 𝑒 = −3,85 %
 𝐼𝑅
## p50
Vključitev merilnih instrumentov in sistematični pogrešek 50
49.) Koliko je še lahko notranja upornost 𝑹𝟎 napetostnega vira (𝑼𝟎 = 𝟕𝐕), da bi z voltmetrom merili
napetost praznega teka brez korekcije zaradi vključitve instrumenta?
𝑴𝑼 = ± (𝟎,𝟐 %𝑼 + 𝟎,𝟐 %𝑼𝑫), 𝑼𝑫 = 𝟏𝟎𝐕, 𝑹𝑽 = 𝟏𝐌𝛀
Sistematični pogrešek zaradi vključitve instrumenta je zanemarljiv, kadar je desetkrat manjši od negotovosti iz-
merjene vrednosti |𝐸| ≤ 110𝑢(𝑈).
 ′
V našem primeru je enak razliki med napetostjo, ki jo kaže vključeni voltmeter 𝑈0, in napetostjo praznega teka:
 ′ −𝑅0
 𝑅𝑉
 𝐸 = 𝑈 𝑈0 −𝑈0 = 𝑅𝑉 −𝑅0 −𝑅𝑉 𝑈0 = 𝑈0
 0 −𝑈0 =
 𝑅0 + 𝑅𝑉 𝑅0 + 𝑅𝑉 𝑅0 + 𝑅𝑉
Iz absolutne vrednosti sistematičnega pogreška, ki je sicer negativen, izračunamo iskano vrednost notranje upor-
nosti:
 𝑅0 𝐸𝑅𝑉
 |𝐸| = 𝑈0 → 𝑅0 =
 𝑅0 + 𝑅𝑉 (𝑈0 − 𝐸)
Merilna negotovost izmerjene napetosti je enaka:
 0,2
 𝑢(𝑈) = 𝑀𝑈
 √3 = √13 (1007 V + 100,2010 V) = 19,63 mV
Zanemarljivi sistematični pogrešek mora biti manjši kot 𝐸 ≤1,963 mV, kar nam da vrednost za notranjo upornost:
 𝐸𝑅𝑉
 |𝐸| ≤1,963 mV →
 (𝑅0 =
 (𝑈0 − 𝐸)) ≤ 280,5 Ω
## p51
Vključitev merilnih instrumentov in sistematični pogrešek 51
50.) Po prikazani vezalni shemi ste merili moč 𝑷𝒘 na bremenu 𝑹𝒃 . Izračunajte sistematični pogre-
šek zaradi vključitve vatmetra v vezje in sistematični pogrešek zaradi vezave prikazane na sliki.
Zaradi katerega pogreška kaže inštrument manj kot bi moral? Opišite in pokažite v enačbah.
 ! !("#%& )!
 " #
 "
 !# !!
 "#%$ "#%&
 # "! # !! "
 !
Specifkacije instrumenta: napetostni območji 𝟑𝐕 (𝟏𝟏𝐌𝛀), 𝟑𝟎𝐕 (𝟏𝟎𝐌𝛀); tokovni območji 𝟑𝐦𝐀
(𝟏𝟔𝟎𝐦𝐕), 𝟑𝟎𝐦𝐀 (𝟏𝟕𝟎𝐦𝐕).
Podatki: 𝑷𝑾 = 𝟎,𝟎𝟔𝟑𝟐𝐖, 𝑰𝑾 = 𝟏𝟐,𝟕𝟐𝐦𝐀, 𝑼𝑾 = 𝟒,𝟗𝟔𝐕, 𝑼𝟎 = 𝟏𝟎,𝟎𝐕, 𝑹𝟎 = 𝟑𝟗𝟎𝛀, 𝑹𝒃 = 𝟑𝟗𝟎𝛀.
Prava moč bremena pred vključitvijo vatmetra se izračuna kot:
 𝑃b,0 = 𝑈b,0 ⋅𝐼b,0 = 5,0 V ⋅12,82 mA = 64,1 mW
 𝑈0 10,0 V
 𝐼b,0 = =
 𝑅0 + 𝑅𝑏 390 Ω + 390 Ω = 12,82 mA
 𝑅𝑏 390 Ω
 𝑈b,0 = 𝑈0 ⋅ = 10,0 V ⋅
 𝑅0 + 𝑅𝑏 390 Ω + 390 Ω = 5,0 V
Prava vrednost moči bremena glede na gornjo vezavo se izračuna kot:
 𝑃𝑏= 𝑈𝑏 ⋅𝐼𝑏= 𝑈𝑊 ⋅(𝐼𝑊 −𝑈𝑊 /𝑅W,n) = 63,09 mW
Sistematični pogrešek zaradi vključitve vatmetra (𝑒𝑣𝑘) v vezje znaša:
 𝑒vk = 𝑃𝑊 −𝑃b,0 = 63,2 mW − 64,1 mW = −0,014 = −1,4 %
 𝑃b,0 64,1 mW
Sistematični pogrešek zaradi načina vezave vatmetra (𝑒𝑣𝑒𝑧) je:
 𝑒𝑣ez = 𝑃𝑊 −𝑃𝑏 = 63,2 mW − 63,09 mW = 0,00174 = 0,17 %
 𝑃𝑏 63,09 mW
Inštrument kaže manj kot bi moral zaradi pogreška vključitve vatmetra v vezje (𝑒𝑣𝑘).
## p52
Vključitev merilnih instrumentov in sistematični pogrešek 52
51.) V katerem intervalu se lahko nahajajo vrednosti, ki jih kaže ampermeter (𝑰𝑫 = 𝟐,𝟎𝟎𝟎𝟎𝐀, 𝑴𝑰 =
± (𝟎,𝟎𝟒 %𝑰𝒊 + 𝟎,𝟎𝟑 %𝑰𝑫 + 𝟏 𝐝𝐢𝐠), 𝑹𝑨 = 𝟏𝛀), ko merimo tok vira, ki ima kratkostični tok 𝑰𝟎 = 𝟏,𝟖𝟓𝟑𝟕𝐀 ±
𝟎,𝟎𝟎𝟔𝟏𝐀 in notranjo upornost 𝑹𝟎 = 𝟗𝛀? Negotovosti 𝑹𝑨 in 𝑹𝟎 zanemarite.
Kadar vključimo ampermeter v vezje, nam kaže manjši tok, kot je tok kratkega
 ! "A
stika med točkama A in B. Vzrok je v končni upornosti ampermetra 𝑅𝐴 ≠ 0.
 #
 "#
Opraviti imamo s tokovnim delilnikom:
 "A !A ! # !#
 "
 𝑅0
 𝐼𝐴 = 𝐼0 = 𝐼0 ⋅ 0,9
 𝑅0 + 𝑅𝐴
Ker se lahko vrednost toka kratkega stika spreminja, se ustrezno tudi vrednost toka na ampermetru. To znaša v
našem primeru:
 𝐼𝐴= 0,9𝐼0 = 1,66833 A ± 0,00549 A
Ampermeter ima tudi lastni pogrešek, ki se spreminja v mejah:
 𝑀𝐼 = ± (4 ⋅ 10−4𝐼𝑖 + 3 ⋅ 10−4𝐼𝐷 + 1 dig) = ± (4 ⋅ 10−4 ⋅ 1,66833 A + 3 ⋅ 10−42,0000 A + 0,1 mA) = ±0,00137 A
Od pričakovane vrednosti 𝐼𝐴 = 1,6683 A lahko odčitek odstopa za mejno vrednost toka, ki je na ampermetru
𝑀𝐼𝐴 = ±0,00549 A, in mejno vrednost lastnega pogreška ampermetra 𝑀𝐼:
 𝑀 = 𝑀𝐼𝐴 + 𝑀𝐼 = ± (0,00549 A + 0,00137 A) = ±0,00686 A
Vrednosti, ki jih lahko kaže ampermeter, se nahajajo v intervalu:
 1,6615 A ≤ 𝐼prikaz ≤ 1,6752 A
## p53
Vključitev merilnih instrumentov in sistematični pogrešek 53
52.) Koliko je karakteristični padec napetosti brezhibnega ampermetra A" #" !
 !
 "
𝑼𝐀𝟎 =? (𝑰𝑫 = 𝟔𝐀), ki je priključen vzporedno na soupor 𝑹𝒔 = 𝟒𝟎𝐦𝛀 na
dva različna načina, tako kot kažeta skici? Kaj povzroči razliko tokov na !&
ampermetru?
 %"!
 "
 !&
 A"
Razliko v toku skozi ampermeter 𝐴 povzročata upornosti vezi med ampermetrom in &" %"
 !
 "
souporom 𝑅vez,1 in 𝑅vez,2. Pri tem smo upoštevali z 𝑅vez = 𝑅vez,1 + 𝑅vez,2 skupno
 !*+,)( !*+,)#
 !-
upornost veznih žic. #"
 '"
 "
 !*+,)( !*+,)#
 !-
 &"! A"
Vezavi nam dasta dva različna tokovna delilnika:
 𝐼1 𝑅𝑠 + 𝑅vez
 = = 5
 𝐼0 𝑅𝐴 + 𝑅𝑠 + 𝑅vez 7
 𝐼2 𝑅𝑠
 in = = 4
 𝐼0 𝑅𝐴 + 𝑅𝑠 + 𝑅vez 7
pri tem smo upoštevali, da je skupni tok v obeh primerih 𝐼0 = 7 A.
Iz razmerja 𝐼1/𝐼2, določimo najprej 𝑅vez:
 𝑅𝑠 + 𝑅vez
 = 5 → 𝑅vez = 𝑅𝑠
 𝑅𝑠 4 4 = 10 mΩ
Iz druge enačbe pa še 𝑅𝐴:
 𝐼2 4𝑅vez
 = = 4 → 𝑅𝐴 = 2𝑅vez = 20 mΩ
 𝐼0 𝑅𝐴 + 5𝑅vez 7
Iz upornosti ampermetra in dosega določimo še karakteristični padec napetosti ampermetra
 𝑈A0 = 𝑅𝐴𝐼𝐷 = 20 mΩ ⋅ 6 A = 120 mV
## p54
Vključitev merilnih instrumentov in sistematični pogrešek 54
53.) Enosmerno napetost 𝑼𝟎 med točkama A in B ste merili z dvema voltmetroma z dvema zapore-
dnima meritvama. Najprej ste priklopili prvi voltmeter, ki je kazal 𝑼𝐕𝟏 = 𝟑,𝟖𝟐𝟏𝟒𝐕, nato pa drugi, ki
je kazal 𝑼𝐕𝟐 = 𝟑,𝟖𝟐𝟑𝟓𝐕. Ali lahko zanemarimo sitematični pogrešek merjenja napetosti praznega
teka vira 𝑼𝟎, če imata oba voltmetra enako mejo pogreška 𝑴𝑼 = ± (𝟎,𝟏 %𝑼 + 𝟓 𝐝𝐢𝐠)? Upornosti volt-
metrov sta 𝑹𝐕𝟏 = 𝟏𝟎𝐌𝛀 in 𝑹𝐕𝟐 = 𝟏𝟎𝟎𝐌𝛀.
𝑈0 ima svojo notranjo upornost 𝑅0. Nanjo priključimo voltmeter. Ko smo priklopili prvi voltmeter z upornostjo
𝑅V1 = 10 MΩ, je bil odklon voltmetra preko enačbe za napetostni delilnik enak:
 𝑅V1
 𝑈V1 = 𝑈0 ,
 𝑅0 + 𝑅V1
Ko smo priklopili drugi voltmeter z upornostjo 𝑅V2 = 100 MΩ, je bil odklon voltmetra večji in enak:
 𝑅V2
 𝑈V2 = 𝑈0 .
 𝑅0 + 𝑅V2
Iz obeh enačb izračunamo neznano napetost vira:
 𝑅V2 −𝑅V1
 𝑈0 = 𝑈V1𝑈V2 = 3,8237 V
 𝑅V2𝑈V1 −𝑅V1𝑈V2
Ker ima drugi voltmeter večjo notranjo upornost kot prvi, imamo manjše odstopanje od napetosti pred priključi-
tvijo instrumenta in je zato sistematični pogrešek manjši pri drugi meritvi:
 𝑈V2 −𝑈0
 |𝑒2| = = |−5,23 ⋅ 10−5|
 | 𝑈0 |
 𝑈V1 −𝑈0
 |𝑒1| = = |−6,02 ⋅ 10−4|
 | 𝑈0 |
Sistematični pogrešek je zanemarljiv, kadar je manjši od desetine merilne negotovosti, kjer upoštevamo pravoko-
tno porazdelitev 𝑤 = 𝑚𝑈/√3:
 𝑚𝑈 𝑀𝑈 1
 𝑒< 1
 10 √3 = 110 𝑈√3 = 10√3 (0,1 % + 0,0005 V/3,8235 V) = 6,53 ⋅ 10−5
Pri meritvi z drugim voltmetrom (𝑅V2 = 100 MΩ) je sistematični pogrešek zanemarljiv |𝑒2| < 𝑒, v primeru meritve
s prvim voltmetrom (𝑅V1 = 10 MΩ) pa ne |𝑒1| > 𝑒.
## p55
Vključitev merilnih instrumentov in sistematični pogrešek 55
54.) Po prikazani vezalni shemi ste izmerili moč 𝑷𝑾 = 𝟎,𝟎𝟖𝟔𝟗𝐖 na bremenu 𝑹𝒃 = 𝟒𝟏𝟎𝛀, ki je
bil napajan z enosmernim virom (𝑼𝟎 = 𝟏𝟐,𝟎𝐕, 𝑹𝟎 = 𝟒𝟏𝟎𝛀). Z instrumentom ste izmerili tudi na-
petost in tok (𝑼𝑾 = 𝟔,𝟎𝟑𝟐𝐕, 𝑰𝑾 = 𝟏𝟒,𝟓𝟏𝐦𝐀). Zaradi katerega pogreška - sistematični pogrešek
zaradi vključitve vatmetra v vezje ali sistematični pogrešek zaradi vezave prikazane na sliki - kaže
instrument manj, kot bi moral? Opišite in pokažite v enačbah.
 ! "# $
 ! "!
 " "
 $&% $&'
 # #! # # "! "
 $ "
Specifkacije instrumenta: napetostni območji 𝟑𝐕 (𝟏𝟏𝐌𝛀), 𝟑𝟎𝐕 (𝟏𝟎𝐌𝛀); tokovni območji 𝟑𝐦𝐀
(𝟏𝟔𝟎𝐦𝐕), 𝟑𝟎𝐦𝐀 (𝟏𝟕𝟎𝐦𝐕).
Prava moč bremena pred vključitvijo vatmetra se izračuna kot:
 𝑃b,0 = 𝑈b,0 ⋅ 𝐼b,0 = 6,0 V ⋅ 14,63 mA = 87,78 mW
 𝑅𝑏 410 Ω
 𝑈b,0 = 𝑈0 ⋅ = 12,0 V ⋅
 𝑅0 + 𝑅𝑏 410 Ω + 410 Ω = 6,0 V
 𝑈0 12,0 V
 𝐼b,0 = =
 𝑅0 + 𝑅𝑏 410 Ω + 410 Ω = 14,63 mA
Prava vrednost moči bremena glede na gornjo vezavo, kjer pravilno merimo tok in je napetost prevelika za padec
napetosti na upornosti tokovne veje vatmetra 𝑅W,t, se izračuna kot:
 𝑃𝑏 = 𝑈𝑏 ⋅𝐼𝑏 = (𝑈𝑊 − 𝐼𝑊 ⋅𝑅W,t) ⋅ 𝐼𝑊 = 86,33 mW
Upornost tokovne veje vatmetra določimo preko karakterističnega padca napetosti za možno območje 𝐼𝑊 =
14,51 mA → 𝐼𝐷 = 30 mA: 𝑅W,t = 𝑈𝐴0/𝐼𝐷 = 170 mV/30 mA = 5,67 Ω
Sistematični pogrešek zaradi vključitve vatmetra (𝑒𝑣𝑘) v vezje znaša:
 𝑒vk = 𝑃𝑊 − 𝑃b,0 = 86,9 mW − 87,78 mW = −0,0100 = −1,0 %
 𝑃b,0 87,78 mW
Sistematični pogrešek zaradi načina vezave vatmetra (𝑒𝑣𝑒𝑧) je:
 𝑒𝑣ez = 𝑃𝑊 − 𝑃𝑏 = 86,9 mW − 86,33 mW = 0,00660 = 0,66 %
 𝑃𝑏 86,33 mW
Instrument kaže manj, kot bi moral, zaradi pogreška vključitve vatmetra v vezje (𝑒𝑣𝑘).
## p56
Vključitev merilnih instrumentov in sistematični pogrešek 56
55.) Z ampermetrom merimo tok, ki ga napetostni vir (𝑼𝟎 = 𝟏𝐕, 𝑹𝟎 = 𝟏𝟎𝟎𝛀) poganja preko upora
𝑹 = 𝟏𝐤𝛀. Kolikšna mora biti notranja upornost ampermetra 𝑹𝑨 =?, če želimo, da bo pogrešek
zaradi vključitve ampermetra v vezje zanemarljiv proti standardni merilni negotovosti, ki jo določa
ampermeter (𝑰𝑫 = 𝟐,𝟎𝟎𝟎𝐦𝐀, 𝑴𝑰 = ± (𝟏 %𝑰 + 𝟏𝐝𝐢𝐠))?
 !
 #"
 !#
 "
 !"
 " #! !
Tok v vezju brez ampermetra:
 𝑈0 1 V
 𝐼1 = =
 𝑅+ 𝑅0 1,1 kΩ = 0,909 mA
Tok v vezju z vključenim ampermetrom:
 𝑈0
 𝐼2 =
 𝑅 + 𝑅0 + 𝑅𝐴
Relativni pogrešek vključitve ampermetra v vezje je:
 𝑅+ 𝑅0 −𝑅𝐴
 𝑒= 𝐼2 − 𝐼1= 𝐼2 − 1 = −1 = 𝑅 + 𝑅0 − (𝑅 + 𝑅0 + 𝑅𝐴) =
 𝐼1 𝐼1 𝑅+ 𝑅0 + 𝑅𝐴 𝑅+ 𝑅0 + 𝑅𝐴 𝑅+ 𝑅0 + 𝑅𝐴
Vpliv vključitve ampermetra je sistematičnega značaja in je zanemarljiv, kadar je manjši od desetine relativne
merilne negotovosti 𝑒 ≤ 𝑤(𝐼)/10. Za merilno vrednost upoštevamo kar tok 𝐼1, saj je dejanski merjeni tok skoraj
enak 𝐼2 ≈ 𝐼1 (zanemarljiv sistematični pogrešek!):
 𝑅𝐴
 |𝑒| = ≤ 𝑤(𝐼) = 𝑢(𝐼1) = 𝑀𝐼(𝐼1) = 10−2 ⋅ 0,909 mA + 0,001 mA = 6,409 ⋅ 10−4
 𝑅 + 𝑅0 + 𝑅𝐴 10 10𝐼1 10√3𝐼1 10√3 ⋅ 0,909 mA
Od tod izračunamo notranja upornost ampermetra:
 1
 𝑅𝐴 (6,409 ⋅ 10−4 − 1) ≤ 𝑅+ 𝑅0 → 𝑅𝐴 ≤ 0,705 Ω
Ampermeter mora imeti manj kot 0,7 Ω notranje upornosti.
## p57
Vključitev merilnih instrumentov in sistematični pogrešek 57
56.) Z voltmetrom merimo napetost na bremenu 𝑹𝒃 = 𝟏𝟎𝐤𝛀, ki ga napaja napetostni vir (𝑼𝟎 = 𝟏𝐕,
𝑹𝟎 = 𝟏𝐤𝛀). Ali lahko zanemarimo sistematični pogrešek zaradi vključitve voltmetra v vezje proti
standardni merilni negotovosti, ki jo določa samo voltmeter (𝑼𝑫 = 𝟏,𝟎𝟎𝟎𝟎𝐕, 𝑴𝑼 = ± (𝟎,𝟐 %𝑼 + 𝟏𝐝𝐢𝐠),
𝑹𝑽 = 𝟏𝐌𝛀)?
 ! !#
 " #! " "! !$ " !"
Napetost na bremenu brez voltmetra:
 𝑅𝑏
 𝑈1 = 𝑈0 ⋅ = 1 V10 kΩ
 𝑅0 + 𝑅𝑏 11 kΩ = 0,9091 V
Napetost na bremenu z vključenim voltmetrom:
 𝑅𝑏𝑅𝑉
 𝑅𝑏 ∥𝑅𝑉 𝑅𝑏+𝑅𝑉 9901 Ω
 𝑈2 = 𝑈0 ⋅ = 𝑈0 = 1 V
 𝑅0 + 𝑅𝑏 ∥𝑅𝑉 1000 Ω + 9901 Ω = 0,9083 V
 𝑅0 + 𝑅𝑏𝑅𝑉
 𝑅𝑏+𝑅𝑉
Relativni pogrešek vključitve voltmetra v vezje je:
 𝑒= 𝑈2 − 𝑈1 = 𝑈2 − 1 = −8,8 ⋅ 10−4
 𝑈1 𝑈1
Ker je vpliv vključitve voltmetra sistematičnega značaja, je zanemarljiv, kadar je manjši od desetine relativne
merilne negotovosti 𝑒 ≤ 𝑤(𝑈)/10.
 𝑤(𝑈) = 𝑢(𝑈2) = 𝑀 (𝑈2) = 0,2 %𝑈2 + 1dig = 2 ⋅10−3 ⋅ 0,9083 V + 0,0001 V = 𝑤(𝑈) = 1,218 ⋅ 10−3
 𝑈2 √3 ⋅𝑈2 √3 ⋅ 𝑈2 √3 ⋅ 0,9083 V
Sistematični pogrešek zaradi vključitve voltmetra v vezje ni zanemarljiv in ga v merilnem rezultatu moramo upo-
števati.
 |𝑒| = 8,8 ⋅10−4 > 𝑤(𝑈) = 1,22 ⋅ 10−4
 10
## p58
Vključitev merilnih instrumentov in sistematični pogrešek 58
57.) Koliko mora biti upornost ampermetra 𝑹𝑨, da bo sistema- ! !"
tični pogrešek vključitve ampermetra pri merjenju toka 𝑰 skozi
 #
upor 𝑹𝟐 zanemarljiv?
vezje: 𝑼𝟎 = 𝟐𝟎𝟎𝐕, 𝑹𝟎 = 𝟓𝟎𝛀, 𝑹𝟏 = 𝟐𝟎𝟎𝛀, 𝑹𝟐 = 𝟔𝟎𝟎𝛀; "" !! ! !#
ampermeter: 𝑰𝑫 = 𝟔𝟎𝟎,𝟎𝐦𝐀, 𝑴𝑰 = ± (𝟎,𝟐 %𝑰 + 𝟎,𝟐 %𝑰𝑫)
Tok 𝐼, ki teče pred vključitvijo ampermetra v veji upora 𝑅2, izračunamo iz enačbe za tokovni delilnik, pri čemer
predhodno določimo še tok vira:
 𝑅1𝑅2
 𝐼0 = 𝑈0/ (𝑅0 +
 𝑅1 + 𝑅2 ) = 200 V/ (50 Ω + 150 Ω) = 1 A
 𝑈0 𝑅1 𝑈0𝑅1 𝑈0𝑅1
 𝐼= = = = 250,0 mA
 𝑅0 + 𝑅1𝑅2 𝑅1 + 𝑅2 𝑅0 (𝑅1 + 𝑅2) + 𝑅1𝑅2 𝑅2 (𝑅0 + 𝑅1) + 𝑅0𝑅1
 𝑅1+𝑅2
Po vključitvi ampermetra z upornostjo 𝑅𝐴, teče v tej veji manjši tok:
 𝑈0𝑅1
 𝐼∗ = < 𝐼
 (𝑅2 + 𝑅𝐴) (𝑅0 + 𝑅1) + 𝑅0𝑅1
in sistematični pogrešek vključitve ampermetra je negativen:
 200 V ⋅ 200 Ω
 𝐸𝑠 = 𝐼∗−𝐼 =
 (600 Ω + 𝑅𝐴) (250 Ω) + 10000 Ω2 − 𝐼
Sistematični pogrešek meritve je zanemarljiv, kadar je manjši od desetine standardne negotovosti.
 𝑀𝐼
 |𝐸𝑠| ≤ 𝑢(𝐼)
 10 = 110√3
Za podane vrednosti, privzeti pravokotni porazdelitvi pogreška (𝑢(𝐼) = 𝑀𝐼/√3) in upoštevanju, da se tokova 𝐼∗
in 𝐼zanemarljivo malo razlikujeta, dobimo:
 1
 |𝐸𝑠| ≤
 10√3 (2 ⋅ 10−3 ⋅ 250,0 mA + 2 ⋅ 10−3 ⋅ 600,0 mA) = 98,15 𝜇A
Od tod izračunamo iskano upornost 𝑅𝐴:
 200 V ⋅ 200 Ω
 𝐼∗−𝐼 = −𝐸𝑠 ⇒
 (600 Ω + 𝑅𝐴) (250 Ω) + 10000 Ω2 − 250,0 mA = −98,15 𝜇A
 𝑅𝐴 = 0,251 Ω
Upornost ampermetra mora biti manjša od vrednosti 𝑅𝐴 ≤ 0,251 Ω, da je sistematični pogrešek pri merjenju toka
𝐼skozi upor 𝑅2 zanemarljiv.
## p59
Vključitev merilnih instrumentov in sistematični pogrešek 59
58.) Merimo delovno moč na bremenu, in sicer z vezavo, ki pravilno meri tok, nepravilno pa nape-
tost bremena. Vatmeter je pokazal tok 𝑰𝑾 = 𝟑𝟎𝐦𝐀 in napetost 𝑼𝑾 = 𝟖𝐕. Koliko je lahko notranja
upornost tokovne veje 𝑹𝑾,𝒕, da bo sistematični pogrešek zaradi vključitve takega realnega vatme-
tra zanemarljiv? Zapišite popolni merilni rezultat notranje upornosti tokovne veje 𝑹𝑾,𝒕. Vatmeter
je označen z obkroženo oznako razreda točnosti 𝒓 = 𝟐,𝟓, standardni merilni negotovosti njegovega
voltmetra in ampermetra pa sta 𝒖(𝑰𝑾) = 𝟏𝐦𝐀 in 𝒖(𝑼𝑾) = 𝟏𝟓𝟎𝐦𝐕. Razred točnosti obravnavamo
kot konstanto.
Vezava, ki pravilno meri tok bremena, vendar preceni napetost:
 RW,t, R W,n
 R N
 W
 U 0 R b
Za to vezavo velja, da je prava vrednost moči na bremenu 𝑃𝑏:
 𝑃𝑏 = 𝑈𝑊𝐼𝑊 − 𝐼𝑊2 𝑅𝑊,𝑡
pri čemer je 𝑅𝑊,𝑡 notranja upornost tokovne veje vatmetra. Sistematični pogrešek zaradi vključitve vatmetra je
zanemarljiv, ko je vsaj desetkrat manjši od relativne merilne negotovosti instrumenta 𝑤:
 𝐼2
 𝑊𝑅𝑊,𝑡
 𝑒< 𝑤 𝑒= 𝑃𝑊−𝑃𝑏 =
 10, 𝑃𝑏 𝑈𝑊𝐼𝑊 − 𝐼2
 𝑊𝑅𝑊,𝑡
Če je razred točnosti obkrožen, velja relativna meja pogreška glede na izmerjeno vrednost. Ob pravokotni poraz-
delitvi:
 𝑀 𝑟
 𝑤= 𝑢(𝑃𝑊) = =
 𝑃𝑊 √3𝑃𝑊 100√3
 𝐼2 𝑟
 𝑊𝑅𝑊,𝑡
 <
 𝑈𝑊𝐼𝑊 −𝐼2 1000√3
 𝑊𝑅𝑊,𝑡
 𝑟𝑈𝑊 2,5 ⋅ 8 V
 𝑅𝑊,𝑡 <
 𝐼𝑊 (1000√3 + 𝑟) = 0,03 A(1000√3 + 2,5) = 0,384 Ω
Za zapis popolnega merilnega rezultata izračunamo negotovost, pri čemer je 𝑢(𝑟) = 0:
 √
 2 2 2
 𝜕𝑅𝑊,𝑡 𝜕𝑅𝑊,𝑡 𝜕𝑅𝑊,𝑡
 𝑢(𝑅𝑊,𝑡) =
 ( 𝜕𝑟 𝑢(𝑟)) + ( 𝜕𝐼𝑊 𝑢(𝐼𝑊)) + ( 𝜕𝑈𝑊 𝑢(𝑈𝑊))
 √
 2 2
 −𝑟𝑈𝑊 𝑟
 𝑢(𝑅𝑊,𝑡) =
 (𝐼2 + (
 𝑊(1000√3 + 𝑟)𝑢(𝐼𝑊)) 𝐼𝑊(1000√3 + 𝑟)𝑢(𝑈𝑊))
 𝑢(𝑅𝑊,𝑡) = 0,014699 Ω ≡ 0,015 Ω
Popolni merilni rezultat je
 𝑅𝑊,𝑡 = 0,384 Ω, 𝑢(𝑅𝑊,𝑡) = 0,015 Ω, 𝑛 = 1
## p60
Obratovalne lastnosti merilnih naprav 60
59.) Podajte popolni merilni rezultat za izmerjeno napetost 𝑼𝒊 = 𝟏𝟏𝟎,𝟑𝟓𝐕, 𝒇 = 𝟒𝟎𝟎𝐇𝐳 z voltmetrom
𝑼𝑫 = 𝟏𝟐𝟎𝐕, 𝒓 = 𝟎,𝟐:
a. pri podanem nazivnem območju uporabe: 𝒇 = (𝟐𝟎 … 𝟒𝟎… 𝟏𝟎𝟎 … 𝟓𝟎𝟎) 𝐇𝐳;
b. pri podanem nazivnem območju uporabe in korekcijski tabeli:
 𝒇/𝐇𝐳 40 60 80 100
 𝒌/% 0,12 0,08 -0,03 -0,15
Če bi uporabili instrument pri referenčnih pogojih (𝑓 = (40 … 100) Hz), bi bila meja lastnega pogreška:
 𝑀𝑈 = ±𝑟𝑈𝐷
 100 = ±0,24 V
Ker smo instrument uporabili izven referenčnega območja v nazivnem območju uporabe za vplivno veličino fre-
kvenco (𝑓= (20 … 500) Hz), se meja pogreška poveča za mejo spremembe kazanja 𝑀𝑈,𝑠 = 𝑀𝑈 + 𝑀𝑈0.
V našem primeru smo izstopili iz referenčnega območja na zgornji meji 𝑓zg,ref = 100 Hz. V primeru a. ni znana
korekcijska tabela zaradi vplivne veličine frekvence in je lahko na izstopu iz referenčenga območja maksimalna
vrednost pogreška 𝑀𝑈 = ±0,24 V, od katere je dopustna še maksimalna sprememba kazanja 𝑀𝑈0 = ±0,24 V v
nazivnem območju uporabe, in zapišemo:
 𝑀𝑈,𝑠 = 𝑀𝑈 + 𝑀𝑈0 = ±0,48 V
in sedaj še popolni merilni rezultat s standardno negotovostjo:
 √
 𝑈𝑖= 110,35 V, 𝑢(𝑈𝑖) = 𝑀𝑈,𝑠/ 3 = 0,277 V = 0,28 V, 𝑛= 1
V primeru b. je korekcijska tabela zaradi vplivne veličine frekvence znana in je na izstopu iz referenčenga območja
korekcija 𝑘= −0,15 %, s katero najprej korigiramo izmerjeni rezultat:
 𝑈𝑖(1 + 𝑘) = 110,35(1 − 0,0015) V = 110,18 V
Upoštevati moramo maksimalno spremembo kazanja 𝑀𝑈0 = ±0,24 V v nazivnem območju uporabe, zato zapišemo:
 √
 𝑈𝑖= 110,18 V, 𝑢(𝑈𝑖) = 𝑀0 3 = 0,139 V = 0,14 V, 𝑛= 1
 𝑈/
## p61
Obratovalne lastnosti merilnih naprav 61
60.) Podajte merilni rezultat za izmerjeno napetost 𝑼𝒊 = 𝟏𝟎𝟕,𝟒𝟓𝐕, 𝒇 = 𝟑𝟎𝐇𝐳 z voltmetrom:
a) 𝑼𝑫 = 𝟏𝟏𝟎𝐕, 𝑴𝑼 = ±(𝟎,𝟏%𝑼𝒊 + 𝟎,𝟏%𝑼𝑫):
b) pri podanem nazivnem območju uporabe: 𝒇 = (𝟐𝟎… 𝟒𝟎 … 𝟏𝟎𝟎 … 𝟓𝟎𝟎) 𝐇𝐳;
c) pri podanem nazivnem območju uporabe in korekcijski tabeli:
 𝒇/𝐇𝐳 40 60 80 100
 𝒌/% -0,12 -0,08 0,03 0,15
Če bi uporabili instrument pri referenčnih pogojih (𝑓 = (40 … 100) Hz), bi bila meja lastnega pogreška:
 𝑀𝑈 = ±(0,1 %𝑈𝑖+ 0,1 %𝑈𝐷) = ±0,217 V ≃ ±0,22 V
Ker smo instrument uporabili izven referenčnega območja v nazivnem območju uporabe za vplivno veličino fre-
kvenco (𝑓= (20 … 500) Hz), se meja pogreška poveča za mejo spremembe kazanja 𝑀𝑈,𝑠 = 𝑀𝑈 + 𝑀𝑈0.
V našem primeru smo izstopili iz referenčnega območja na spodnji meji 𝑓sp,ref = 40 Hz. V primeru a. ni znana
korekcijska tabela zaradi vplivne veličine frekvence in je lahko na izstopu iz referenčenga območja maksimalna
vrednost pogreška 𝑀𝑈 = ±0,22 V, od katere je dopustna še maksimalna sprememba kazanja 𝑀𝑈0 = ±0,22 V v
nazivnem območju uporabe, in zapišemo:
 𝑀𝑈,𝑠 = 𝑀𝑈 + 𝑀𝑈0 = ±0,44 V
in sedaj še merilni rezulta s standardno negotovostjo:
 √
 𝑈𝑖= 107,45 V, 𝑢(𝑈𝑖) = 𝑀𝑈,𝑠/ 3 = 0,254 V = 0,26 V, 𝑛= 1
V primeru c) je korekcijska tabela zaradi vplivne veličine frekvence znana in je na izstopu iz referenčenga območja
korekcija 𝑘= −0,12 %, s katero najprej korigiramo izmerjeni rezultat:
 𝑈𝑖= 107,45(1 − 0,0012) V = 107,32 V
V nazivnem območju uporabe moramo upoštevati maksimalno spremembo kazanja 𝑀𝑈0 = ±0,22 V in zapišemo:
 √
 𝑈𝑖= 107,32 V, 𝑢(𝑈𝑖) = 𝑀0 3 = 0,127 V = 0,13 V, 𝑛= 1
 𝑈/
## p62
Obratovalne lastnosti merilnih naprav 62
61.) Določite referenčno območje za vplivno veličino frekvenco pri uporabi soupora (člen 1. reda),
s časovno konstanto 𝝉 = 𝟐𝟎𝐧𝐬, da ne bo fazni zamik med merjenim tokom in napetostjo večji od
𝟏◦. Koliko je nazivno območje uporabe, če se dopustna meja za kot lahko poveča za dvakrat?
 𝟏
 𝑮(𝒋𝝎) =
 𝟏+ 𝒋𝝎𝝉
Frekvenčna karakteristika člena 1. reda je:
 1
 𝐺(𝑗𝜔) = 𝑈2 = 𝑈2(𝑗𝜔)
 𝑈1 𝑈1(𝑗𝜔) = 1 + 𝑗𝜔𝜏 = 11 +−𝜔𝑗𝜔2𝜏𝜏2
Od tod dobimo iz razmerja imaginarnega in realnega dela karakteristike tg 𝜑 = ℑ(𝐺)
 ℜ(𝐺) fazno karakteristiko 𝜑 =
−atg(𝜔𝜏).
Iskana frekvenca za fazni zamik 1◦ je:
 𝑡𝑔|𝜑| = 𝜔𝜏 → 𝑓= 𝑡𝑔𝜑
 2𝜋𝜏 = 138,9 kHz
Referenčno območje uporabe soupora je 0 Hz … 138,9 kHz
in nazivno območje uporabe pri dvakrat povečanem dopustnem kotu:
 𝑓= tg 2◦
 2𝜋𝜏 = 277,9 kHz
 𝑓= 0 Hz … 138,9 kHz … 277,9 kHz
Spodnja meja referenčnega in nazivnega območja uporabe je 0 Hz. Tu je kotni pogrešek nič.
## p63
Obratovalne lastnosti merilnih naprav 63
62.) Digitalni ampermeter kaže 𝑰 = 𝟏𝟒,𝟏𝟒𝐦𝐀. Izračunajte popolni merilni rezultat, če smo instru-
ment uporabili pri temperaturi 𝑻 = 𝟒𝟎◦𝐂!
Meja pogreška: 𝑴𝑰 = ±(𝟎,𝟐𝟓%𝑰 + 𝟐𝐝𝐢𝐠).
Referenčno območje: 𝟐𝟑◦𝐂 ± 𝟓◦𝐂.
Nazivno območje: 𝟎◦𝐂 ÷ 𝟓𝟓◦𝐂.
Temperaturni koefcient ampermetra: ±(𝟎,𝟎𝟐𝟓%𝑰 + 𝟐𝐝𝐢𝐠)/◦𝐂.
Če bi uporabili instrument pri referenčnih pogojih, bi bila meja lastnega pogreška:
 0,25
 𝑀𝐼 = ± ( 100 14,14 mA + 0,02 mA) = ±55,35 𝜇A
Ker smo instrument uporabili izven referenčnega območja v nazivnem območju uporabe za vplivno veličino tem-
peraturo, se meja pogreška poveča za mejo spremembe kazanja 𝑀𝐼,𝑠 = 𝑀𝐼 + 𝑀𝐼0. V našem primeru smo izstopili
iz referenčnega območja na zgornji meji pri 23 ◦C + 5 ◦C = 28 ◦C, zato moramo upoštevati razliko temperature od
te vrednosti:
 0,025
 𝑀0
 𝐼= ± (( 100 14,14 mA + 0,02 mA) /◦C) (40 ◦C − 28 ◦C)
 = ±282,42 𝜇A
Skupna meja pogreška (lastnega in spremembe kazanja) je:
 𝑀𝐼,𝑠= 𝑀𝐼 + 𝑀𝐼0 = ±0,3378 mA
in standardna negotovost pri privzeti pravokotni porazdelitvi gostote verjetnosti pogreška:
 𝑢(𝐼) = 𝑀𝐼,𝑠
 √3 = 0,195 mA = 0,20 mA
Merilni rezultat podamo v obliki:
 𝐼= 14,14 mA, 𝑢(𝐼) = 0,20 mA, 𝑛= 1
## p64
Obratovalne lastnosti merilnih naprav 64
63.) Določite referenčno območje in nazivno območje uporabe voltmetra, ki meri temensko vre-
dnost 𝑴𝑼 = ±(𝟎,𝟐%𝑼 + 𝟎,𝟐%𝑼𝑫), 𝑼𝑫 = 𝟏𝐕, za vplivno veličino frekvenco, če upoštevamo samo
dinamično obnašanje voltmetra. Voltmeter se odzove na napetostno stopnico kot člen 1. reda in
doseže 𝟗𝟗% končnega odklona v času 𝑻𝒂 = 𝟏𝟎𝝁𝐬. Skicirajte potek spremembe kazanja!
V našem primeru določa referenčno območje za vplivno
 !
 "( !)
veličino frekvenco dinamično obnašanje voltmetra in % δ )*!
 "$##
njegov mejni pogrešek. Ta bo najmanjši in s tem tudi
 "$#& !
najmanjše referenčno območje, če upoštevamo mono-
 % '
tono povečanje spremembe kazanja (glej skico 𝛿sk =
Δ𝑈sk/𝑈vh), kadar je merjena veličina blizu merilnega do-
sega.
 " ! !
 !% ! '! !(
 𝑚𝑈,min = 𝑀𝑈
 = ± (2 ⋅ 10−3 + 2 ⋅ 10−3 𝑈𝐷
 𝑈𝐷 𝑈𝐷) = 4 ⋅ 10−3
Ker je dinamično obnašanje voltmetra opisano s členom 1. reda, zapišemo za mejno frekvenco:
 𝑇𝑎 1
 0,99𝑈0 = 𝑈0(1 − 𝑒−𝑇𝑎/𝜏) → 𝜏 = 𝑓𝑚 = = 73,294 kHz
 ln 100; 2𝜋𝜏 = l2n𝜋1𝑇0𝑎0
in od tod razmerje izhodne izmerjene napetosti proti vhodni merjeni napetosti:
 𝑈iz 1
 =√
 𝑈vh 1 + (𝑓/𝑓𝑚)2
Kljub ohranjanju vrednosti vhodne merjene napetosti, dobimo z večanjem frekvence spremembo kazanja Δ𝑈sk =
𝑈iz − 𝑈vh. Referenčno območje za vplivno veličino frekvenco je v našem primeru od frekvence 0 Hz do frekvence,
ko se sprememba kazanja izenači z mejnim pogreškom in upade amplituda na izhodu za 𝑚𝑈,min.
 √
 2
 1 1
 √ → 𝑓1 = 𝑓𝑚 − 1 = 0,08971 ⋅ 𝑓𝑚 = 6,575 kHz
 (0,996)
 1 + (𝑓 /𝑓𝑚)2 = 1 − 𝑚𝑈,min = 0,996
Referenčno območje je tako od 0 Hz do 6,58 kHz.
V nazivnem območju uporabe je dopustno odstopanje spremembe kazanja povečano še za vrednost mejnega po-
greška Δ𝑈sk,max ≤ 2𝑀𝑈:
 √
 2
 1 1
 √ → 𝑓2 = 𝑓𝑚 − 1 = 0,127 ⋅ 𝑓𝑚 = 9,327 kHz
 (0,992)
 1 + (𝑓2/𝑓𝑚)2 = 1 − 2𝑚𝑈,min = 0,992
Nazivno območje uporabe je tako od 6,58 kHz do 9,33 kHz.
## p65
Obratovalne lastnosti merilnih naprav 65
64.) Digitalni voltmeter kaže 𝑼𝒊 = 𝟏𝟒𝟑,𝟐𝐦𝐕. Izrazite popolni merilni rezultat s standardno nego-
tovostjo, če smo instrument uporabili pri temperaturi 𝑻 = 𝟑◦𝐂!
Meja lastnega pogreška: ±(𝟎,𝟏𝟓%𝑼𝒊 + 𝟒𝐝𝐢𝐠).
Referenčno območje: 𝟐𝟑◦𝐂 ± 𝟓◦𝐂.
Nazivno območje uporabe: 𝟎◦𝐂 ÷ 𝟓𝟓◦𝐂.
Temperaturni koefcient: ±(𝟎,𝟎𝟏𝟑%𝑼𝒊 + 𝟐𝐝𝐢𝐠)/◦𝐂.
Instrument smo uporabili znotraj nazivnega območja uporabe vendar izven referenčnega območja. Pri merilni
negotovosti izmerjene vrednosti je tako potrebno upoštevati vpliv instrumenta in vpliv spremembe temperature
na kazanje instrumenta.
Pogrešek instrumenta:
 0,15
 𝑀𝑈 = ±(0,15 %𝑈𝑖+ 4 dig) = ( 100 143,2 mV + 4 ⋅0,1 mV) = 0,6148 mV
Pogrešek zaradi spremembe temperature (temperaturni koefcient):
 𝑀𝑡= ±(0,013 %𝑈𝑖 + 2 dig)
 0,013 (23 ◦C −5 ◦C) − 3 ◦C
 = 3,27924 mV
 = ( 100 143,2 mV + 2 ⋅0,1 mV) ◦C
Skupna merilna negotovost določa skupna meja pogreška 𝑀 = 𝑀𝑈 + 𝑀𝑡 = 3,894 mV:
 𝑢𝑐(𝑈) = 𝑀
 √3 = 2,248 mV
Merilni rezultat izražen s standardno negotovostjo je:
 𝑈𝑖= 143,2 mV, 𝑢𝑐(𝑈) = 2,3 mV, 𝑛= 1
## p66
Obratovalne lastnosti merilnih naprav 66
65.) Kaj bi moralo pisati na certifkatu soupora za vplivno veličino frekvenco, če ima soupor ča-
sovno konstanto 𝝉 = 𝟏𝟎𝟎𝐧𝐬 (člen 1. reda)? Referenčno območje je določeno tako, da je fazni zamik
med merjenim tokom in napetostjo manjši od 𝟎,𝟎𝟏𝐫𝐚𝐝, in nazivno območje uporabe tako, da se
dopustna meja za kot lahko poveča še za 𝟎,𝟎𝟏𝐫𝐚𝐝?
 𝟏
 𝑮(𝒋𝝎) =
 𝟏+ 𝒋𝝎𝝉
Frekvenčna karakteristika člena 1. reda je:
 1
 𝐺(𝑗𝜔) = 𝑈2 = 𝑈2(𝑗𝜔)
 𝑈1 𝑈1(𝑗𝜔) = 1 + 𝑗𝜔𝜏 = 11 +−𝜔𝑗𝜔2𝜏𝜏2
Od tod dobimo iz razmerja imaginarnega in realnega dela karakteristike tg 𝜑 = ℑ(𝐺)
 ℜ(𝐺) fazno karakteristiko 𝜑 =
−atg(𝜔𝜏).
Iskana frekvenca za fazni zamik 0,01 rad je:
 𝑡𝑔|𝜑| = 𝜔𝜏 → 𝑓= 𝑡𝑔𝜑
 2𝜋𝜏 = 15,916 kHz
Referenčno območje uporabe soupora je 0 Hz … 15,916 kHz
in nazivno območje uporabe pri povečanem dopustnem kotu za dodatni kot 0,01 rad:
 𝑓= tg(0,02 rad) = 31,835 kHz
 2𝜋𝜏
Spodnja meja referenčnega in nazivnega območja uporabe je 0 Hz. Tu je kotni pogrešek nič.
Na certifkatu soupora za vplivno veličino frekvenco bi bilo označeno:
 𝑓= 0 Hz … 15,92 kHz … 31,84 kHz
## p67
Statične merilne lastnosti naprav 67
66.) Koliko znaša nelinearnost skale voltmetra, ki je primerjalno umerjen z referenčnim voltme-
trom v celotnem območju 𝟓𝐕. Rezultati umerjanja so podani v tabeli, pri čemer 𝑼𝒊 predstavlja
odčitek umerjanega voltmetra, 𝑼𝒓𝒆𝒇,𝒊 odčitek referenčnega voltmetra ter 𝑬𝒓𝒆𝒇 pogrešek referenč-
nega voltmetra iz njegovega certifkata.
 𝑼𝒊/𝐕 𝑼𝒓𝒆𝒇,𝒊/𝐕 𝑬𝒓𝒆𝒇/𝐕
 0 0,01 0,01
 1 1,03 0,01
 2 2,02 0,01
 3 3,01 0,02
 4 4,00 0,02
 5 4,99 -0,01
Za določitev nelinearnosti skale umerjanega voltmetra najprej določimo, koliko skala odstopa od prave vrednosti.
Zato moramo izračunati pogrešek voltmetra 𝐸, ki v kalibracijskih točkah znaša:
 𝐸 = 𝑈𝑖 − 𝑈𝑟𝑒𝑓,𝑖+ 𝐸𝑟𝑒𝑓
in dobimo:
 𝑈𝑖/V 𝑈𝑟𝑒𝑓,𝑖/V 𝐸𝑟𝑒𝑓 /V 𝐸/V
 0 0,01 0,01 0
 1 1,03 0,01 -0,02
 2 2,02 0,01 -0,01
 3 3,01 0,02 0,01
 4 4,00 0,02 0,02
 5 4,99 -0,01 0
Pogrešek voltmetra 𝐸 hkrati predstavlja tudi absolutni pogrešek linearnosti 𝐸𝑙, saj je njegova vrednost na začetku
skale ter na koncu enaka 0 V. Če temu ne bi bilo tako, bi bilo potrebno med tema skrajnima točkama potegniti
premico, absolutni pogrešek linearnosti pa bi izračunali kot odstopanja od te premice v posameznih točkah.
Nelinearnost 𝑛 predstavlja razmerje med absolutno vrednostjo največjega pogreška linearnosti |𝐸𝑙,maks| ter meril-
nim območjem, ki ga v tem primeru ni bilo potrebno korigirati in je enak dosegu 𝑈𝐷 = 5 V.
 𝑛= |𝐸𝑙,maks| = 0,02 V = 0,004 = 0,4 %
 𝑈𝐷 5 V
## p68
Statične merilne lastnosti naprav 68
67.) V tabeli so zapisane diagonalne napetosti 𝑼𝟓,𝐢𝐳𝐦, izmerjene z
 𝚫𝑹/𝑹 𝑼𝟓,𝐢𝐳𝐦/𝐦𝐕
voltmetrom v četrtinskem Wheatstonovem mostiču, ki je napajan
 -0,1 -112
z 𝑼𝟎 = 𝟒𝐕. Pogrešek zaradi linearnosti 𝑬 je defniran kot razlika
 -0,08 -85
med vrednostmi voltmetra in linearizirano karakteristiko mostiča.
 -0,06 -68
Narišite graf 𝑬(𝚫𝑹/𝑹) in določite nelinearnost v območju 𝚫𝑹/𝑹 =
 -0,04 -45
±𝟎,𝟏!
 -0,02 -18
 0 -1
 0,02 20
 0,04 50
 0,06 75
 0,08 88
 0,1 110
 Δ𝑅
Linearizirana karakteristika četrtinskega mostiča je enaka: 𝑈5,lin = 𝑈40 𝑅 in izračunamo pogrešek 𝐸 = 𝑈5,izm −
𝑈5,lin:
 Δ𝑅/𝑅 𝑈5,izm/mV 𝑈5,lin/mV 𝐸/mV
 -0,1 -112 -100 -12
 -0,08 -85 -80 -5
 -0,06 -68 -60 -8
 -0,04 -45 -40 -5
 -0,02 -18 -20 2
 0 -1 0 -1
 0,02 20 20 0
 0,04 50 40 10
 0,06 75 60 15
 0,08 88 80 8
 0,1 110 100 10
Graf:
 %$
 "#
 "$
 #
 $
 !#
 !"$
 !"#
 !$&" !$&$' !$&$( !$&$) !$&$% $ $&$% $&$) $&$( $&$' $&"
 !"#"
Nelinearnost je določena z največjim odstopanjem od nazivne karakteristike 𝑈5,lin v danem območju:
 |𝑈5,izm − 𝑈5,lin|maks
 𝑛=
 𝑈5,lin(Δ𝑅/𝑅 = +0,1) − 𝑈5,lin(Δ𝑅/𝑅 = −0,1) = 21050mmVV = 0,075
$#%&
## p69
Statične merilne lastnosti naprav 69
68.) Uporovnemu temperaturnemu senzorju ste izmerili karakteristiko. Podatki so v tabeli. Ko-
liko je občutljivost senzorja in koliko je nelinearnost senzorja, če gre nazivna karakteristika skozi
začetno in končno točko dejanske karakteristike? Narišite graf relativnega pogreška linearnosti v
odvisnosti od temperature!
 𝒕/◦𝐂 𝑹𝒕/𝛀
 -60 1500
 -40 1817
 -20 2196
 0 2670
 20 3112
 40 3610
 60 4520
 80 5601
 100 6786
 120 8212
Občutljivost predstavlja strmino nazivne karakteristike senzorja in znaša:
 𝑆= 𝑅𝑡,maks − 𝑅𝑡,min= 37,29 Ω
 ◦C
 𝑡maks − 𝑡min
 𝑅𝑡−𝑅𝑛
Preračun podatkov in prikaz relativnega pogreška linearnosti 𝑒𝑙 =
 𝑅𝑡,maks−𝑅𝑡,min v odvisnosti od temperature.
Nazivna karakteristika se računa z enačbo 𝑅𝑛 = 𝑅𝑡,min + 𝑆(𝑡 −𝑡min).
 𝑡/◦C 𝑅𝑡/Ω 𝑅𝑛/Ω 𝐸𝑙/Ω 𝑒𝑙/%
 -60 1500 1500 0 0,000
 -40 1817 2246 -429 -0,064
 -20 2196 2992 -796 -0,119
 0 2670 3737 -1067 -0,159
 20 3112 4483 -1371 -0,204
 40 3610 5229 -1619 -0,241
 60 4520 5975 -1455 -0,217
 80 5601 6720 -1119 -0,167
 100 6786 7466 -680 -0,101
 120 8212 8212 0 0,000
Nelinearnost pa je največji pogrešek linearnosti in znaša:
 𝑛= |𝑒𝑙|maks = 0,241
## p70
Statične merilne lastnosti naprav 70
69.) S pomočjo četrtinskega Wheatstonovega mostiča želimo meriti temperaturo z ločljivostjo
𝟎,𝟏◦𝐂. Kakšno ločljivost mora imeti voltmeter, ki meri diagonalno napetost mostiča? Za tempe-
raturno spremenljivi upor velja linearna odvisnost od temperature 𝑻 = 𝒌 ⋅𝑹, kjer je 𝑹 upornost
upora in 𝒌 = 𝟏◦𝐂/𝛀. Vsi štirje upori imajo začetno vrednost 𝟑𝟎𝛀, napajalna napetost mostiča pa
je 𝑼𝟎 = 𝟑,𝟑𝐕.
Ločljivost se zaradi linearnosti pokorava istim funkcijskim odvisnostim kot odvisnost temperature od upornosti,
torej 𝑇= 𝑘𝑅. Tako mora biti za doseganje ločljivosti 𝑄(𝑇) = 0,1 ◦C ločljivost merjenja upornosti 𝑄(𝑅) enaka:
 𝑄(𝑇) = 𝑘 ⋅𝑄(𝑅)
 𝑄(𝑅) = 𝑄(𝑇) = 0,1 ◦C
 𝑘 1 ◦C/Ω = 0,1 Ω
Za diagonalno napetost četrtinskega Wheatstonovega mostiča velja enačba:
 𝑈5 = 𝑈0Δ𝑅
 4𝑅 ,
iz katere lahko izračunamo potrebno ločljivost voltmetra.
 Δ𝑈5 = 𝑈0𝑄(𝑅) = 3,3 V ⋅ 0,1 Ω= 0,00275 V = 2,75 mV → 1 mV
 4𝑅 4 ⋅30 Ω
## p71
Statične merilne lastnosti naprav 71
70.) Uporovnemu senzorju temperature, za katerega velja 𝑹𝒕 = 𝑹𝟎𝒆𝒃𝒕, 𝑹𝟎 = 𝑹𝟎◦𝐂 = 𝟏𝟎𝟎𝟎𝛀, 𝑹𝟏𝟎𝟎◦𝐂 =
𝟏𝟔𝟎𝟎𝛀, vežemo vzporedno upor 𝑹𝑽 = 𝟏𝟑𝟎𝟎𝛀. Kolikokrat je občutljivost skupne (linearizirane)
karakteristike manjša od občutljivosti samega senzorja? Upoštevajte, da gre nazivna karakteristika
skozi začetno in končno točko dejanske karakteristike.
Nazivna občutljivost samega senzorja je:
 𝑆1 = 𝑅100 ◦C − 𝑅0 ◦C = 6 Ω/◦C
 100 ◦C − 0 ◦C = 1600 1Ω00−◦1C000 Ω
Nazivna občutljivost skupne karakteristike senzorja z vzporedno vezanim uporom je:
 𝑆2 = 𝑅100 ◦C ∥ 𝑅𝑉 −𝑅0 ◦C ∥ 𝑅𝑉 = 1600 Ω ∥ 1300 Ω − 1000 Ω ∥ 1300 Ω = 1,52 Ω/◦C
 100 ◦C − 0 ◦C 100 ◦C
Občutljivost skupne karakteristike senzorja z vzporedno vezanim uporom se zmanjša:
 𝑆2
 = 1,52 Ω/◦C ≈ 1
 𝑆1 6 Ω/◦C 4
## p72
Statične merilne lastnosti naprav 72
71.) S pomočjo analognega ampermetra merimo tok. S spodnje slike odčitajte izmerjeno vrednost
za tok 𝑰𝑨. Podajte popolni merilni rezultat za tok 𝑰𝑨. Sistematične pogreške zaradi vključitve in-
štrumenta zanemarimo. Predpostavite, da ste sposobni analogni inštrument odčitati na eno petino
razdelka natančno.
 A
 1
 0,5 1,5
 2
 0
 5
Ampermeter kaže 𝐼𝐴 = 1,25 A.
 𝑟
Ker je doseg ampermetra 𝐼𝐷 = 2 A in razred ampermetra 𝑟 = 5, pri mejni vrednosti lastnega pogreška 𝑀𝐼 = 100𝐼𝐷
predpostavljamo pravokotno porazdelitev in izrazimo standardno negotovost z 𝑢(𝐼𝐴) = 𝑀𝐼/√3. Zapišemo merilno
negotovost ampermetra zaradi lastnega pogreška kot:
 𝑟 1 5
 𝑢(𝐼𝐴) = 𝑀𝐼
 √3 = 100𝐼𝐷 √3 = 1002 A √13 = 0,058 A
Ampermeter smo odčitali z ločljivostjo ene četrtine razdelka 𝑄𝐼 = 0,1 A/5 = 0,025 A, zato je negotovost zaradi
odčitavanja instrumenta enaka:
 𝑢(𝐼𝐴)𝑞 = 𝑄𝐼 = 0,007 21 A
 2√3 = 0,20√253A
Upoštevajoč obe negotovosti zapišemo
 √ √
 𝑢𝑐(𝐼𝐴) = 𝑢2(𝐼𝐴) + 𝑢2(𝐼𝐴)𝑞 = (0,058 A)2 + (0,007 21 A)2 = 0,058 44 A
Zaokroženi popolni merilni rezultat je:
 𝐼𝐴 = 1,25 A, 𝑢𝑐(𝐼𝐴) = 0,06 A, 𝑛 = 1,
pri čemer je negotovost zaokrožena samo na eno števko, in sicer na mestu odčitavanja ampermetra.
## p73
Statične merilne lastnosti naprav 73
72.) Kakšno ločljivost 𝑸𝑰 =? bi morali imeti pri odčitavanju ampermetra, da bi dosegli enako me-
rilno negotovost zaradi ločljivosti, kot jo dosežemo pri odčitku na voltmetru? Ali je dosegljiva s
tipično efektivno ločljivostjo očesa?
 A
 V 1
 12,3
 0,5 1,5
 2
 0
 2.5
Voltmeter kaže 𝑈𝑉 = 12,3 V, ampermeter pa 𝐼𝐴 = 1,25 A.
Ločljivost prikazovalnika voltmetra je 1 dig = 0,1 V, zato je relativna ločljivost enaka:
 𝛿𝑈 = 𝑄𝑈 = 0,1 V
 𝑈𝑉 12,3 V = 8,13 ⋅ 10−3.
Da bi dosegli enako relativno ločljivost in posledično enako merilno negotovost zaradi ločljivosti na ampermetru:
 𝑤(𝑈)𝑞 = 𝑤(𝐼)𝑞 = 𝛿𝑈
 2√3 = 2𝛿√𝐼3,
mora biti ločljivost ampermetra:
 𝛿𝑈 = 𝛿𝐼= 𝑄𝐼 → 𝑄𝐼 = 𝛿𝐼𝐼𝐴 = 8,13 ⋅10−3 ⋅ 1,25 A = 10,1 mA
 𝐼𝐴
To ločljivost se da doseči s tipično efektivno ločljivostjo očesa ene desetine razdelka (ločljivost očesa je namreč 1
kotna minuta, kar pri razdalji 25 cm ustreza približno 0,1 mm):
 𝑄0
 𝐼= 0,1 A/10 = 0,01 A ≈ 𝑄𝐼
## p74
Statične merilne lastnosti naprav 74
73.) Z analognim merilnim instrumentom (prikazan na slikah) merimo električno veličino. Do-
ločite za katero veličino gre, merilno območje, območje kazanja, razred instrumenta, absolutno in
relativno mejo pogreška. Kaj pomeni na instrumentu oznaka »𝟏𝟎𝐕 … 𝟏𝟎𝟎𝟎𝐕 ∼∶ 𝟓𝐤𝛀/𝐕«?
Preklopnik in stikala na instrumentu so nastavljena tako, da merimo enosmerni tok (pritisnjen gumb spodaj levo
na sliki instrumenta).
Merilno območje je 0,3 A (glej preklopnik).
Območje kazanja je: −15 mA … + 330 mA.
Razred instrumenta: 1,0 (oznaka 1,0 na manjši sliki).
Absolutna meja pogreška: referenčna vrednost merjene veličine je merilni doseg, ker je razred instrumenta podan
brez dodatnih oznak 1,0:
 𝑀𝐼 = ± 𝑟
 100𝐼𝐷 = ± 110,00 ⋅300 mA = ±3,0 mA
Relativna meja pogreška: izmerimo 270 mA (269 mA) in zapišemo:
 𝑚𝐼= 𝑀𝐼 = ±3,0 mA
 𝐼𝑖 270 mA = ±1,11 ⋅ 10−2
Oznaka »10 V … 1000 V ∼∶ 5 kΩ/V« pomeni, da ima merilni instrument, kadar ga uporabljamo kot izmenični
voltmeter (AC-V), na območjih od 10 V do 1000 V karakteristično upornost 𝑅𝑉0 = 5 kΩ/V. Npr. na območju 10 V
je notranja upornost voltmetra 𝑅𝑉 = 𝑅𝑉0𝑈𝐷 = 5 kΩ/V ⋅ 10 V = 50 kΩ.
## p75
Statične merilne lastnosti naprav 75
74.) Za merjenje napetosti uporabljamo star analogni voltme-
ter, ki je prikazan na sliki. Z njim odčitavamo vrednosti nape-
tosti z ločljivostjo petine najmanjšega razdelka skale. Koliko
znaša negotovost zaradi ločljivosti? Stari voltmeter želimo na-
domestiti z novejšim instrumentom z digitalnim prikazovalni-
kom. Izračunajte, kolikšna naj bo ločljivost 𝑸 novega instru-
menta, da bo imel vsaj dvakrat nižjo negotovost zaradi odčita-
vanja kot stari?
Za stari voltmeter lahko izračunamo negotovost zaradi odčitavanja in ločljivosti instrumenta. Napetosti so na
skali označene z ločljivostjo 0,5 V. Napetosti odčitavamo z efektivno ločljivostjo ene petine razdelka, kar pomeni
𝑄0 = 0,5 V/5 = 0,10 V.
Negotovost zaradi odčitavanja starega voltmetra torej znaša
 𝑢0(𝑈) = 𝑄0
 2√3 = 02,1√03V = 0,02887 V
Za novi, digitalni voltmeter velja, da je negotovost zaradi odčitavanja dvakrat boljša od negotovosti starega 𝑢0(𝑈).
 𝑢1(𝑈) = 𝑢0(𝑈),
 2
pri čemer je 𝑢1(𝑈) = 𝑄1
 2√3.
Sledi, da je potrebna ločljivost za novi voltmeter 𝑄1 enaka:
 𝑄1 𝑄0
 𝑢1(𝑈) = 𝑢0(𝑈) →
 2 2√3 = 122√3
 𝑄1 = 1 = 0,05 V
 2𝑄0 = 0,120 V
Potrebna ločljivost za novi voltmeter mora biti boljša od 0,05 V.
## p76
Statične merilne lastnosti naprav 76
75.) Koliko znaša nelinearnost skale ampermetra, ki je primerjalno umerjen z referenčnim am-
permetrom v celotnem območju 𝟓𝐀. Rezultati umerjanja pa so podani v tabeli, pri čemer 𝑰𝒊 pred-
stavlja odčitek umerjanega ampermetra, 𝑰𝑵,𝒊 odčitek referenčnega ampermetra ter 𝑬𝑵 pogrešek
referenčnega ampermetra iz njegovega certifkata. Dopolnite tabelo s pogreškom umerjanega am-
permetera!
 𝑰𝒊/𝐀 𝑰𝑵,𝒊/𝐀 𝑬𝑵/𝐀
 0 0,01 0,01
 1 0,99 0,02
 2 2,01 0,02
 3 3,02 0,01
 4 4,03 0,01
 5 4,99 -0,01
Za določitev nelinearnosti skale umerjanega ampermetra najprej določimo, koliko skala odstopa od prave vredno-
sti. Zato moramo izračunati pogrešek ampermetra 𝐸. Pri tem upoštevamo razliko med kazanjem ampermetra in
referenčnega ampermetra 𝐼𝑖−𝐼𝑁,𝑖 ter tudi korekcijo pogreška referenčnega ampermetra (𝐼𝑁,𝑖+Δ𝐼kor) = (𝐼𝑁,𝑖−𝐸𝑁).
Pogrešek ampermetra v kalibracijskih točkah tako znaša:
 𝐸= 𝐼𝑖 − (𝐼𝑁,𝑖+ Δ𝐼kor) = 𝐼𝑖 − (𝐼𝑁,𝑖− 𝐸𝑁) = 𝐼𝑖 − 𝐼𝑁,𝑖+ 𝐸𝑁
in dobimo:
 𝐼𝑖/A 𝐼𝑁,𝑖/A 𝐸𝑁/A 𝐸/A
 0 0,01 0,01 0
 1 0,99 0,02 0,03
 2 2,01 0,02 0,01
 3 3,02 0,01 -0,01
 4 4,03 0,01 -0,02
 5 4,99 -0,01 0
Pogrešek ampermetra 𝐸 hkrati predstavlja tudi absolutni pogrešek linearnosti 𝐸𝑙, saj je njegova vrednost na začetku
skale ter na koncu enaka 0 A. Če temu ne bi bilo tako, bi bilo potrebno med tema skrajnima točkama potegniti
premico, absolutni pogrešek linearnosti pa bi izračunali kot odstopanja od te premice v posameznih točkah.
Nelinearnost 𝑛 predstavlja razmerje med absolutno vrednostjo največjega pogreška linearnosti |𝐸𝑙,maks| ter meril-
nim območjem, ki ga v tem primeru ni bilo potrebno korigirati in je enak dosegu 𝐼𝐷 = 5 A.
 𝑛 = |𝐸𝑙,maks| = 0,03 A = 0,6 %
 𝐼𝐷 5 A
## p77
Statične merilne lastnosti naprav 77
76.) Uporovnemu senzorju temperature, za katerega velja 𝑹𝒕 = 𝑹𝟎(𝟏 + 𝜶(𝒕 − 𝟎◦𝐂) + 𝜷(𝒕 − 𝟎◦𝐂)𝟐),
𝑹𝟎 = 𝑹𝟎◦𝐂 = 𝟏𝟎𝟎𝟎𝛀, 𝜶 = 𝟕,𝟔𝟒 ⋅𝟏𝟎−𝟑/𝐊, 𝜷 = 𝟏,𝟔𝟔 ⋅𝟏𝟎−𝟓/𝐊𝟐, vežemo vzporedno upor, tako da je
skupna upornost pri temperaturi 𝒕 = 𝟓𝟎◦𝐂 enaka 𝑹𝒔 = 𝑹𝒕(𝟓𝟎◦𝐂)/𝟐. Kolikokrat je občutljivost
skupne (linearizirane) karakteristike manjša od občutljivosti samega senzorja? Nazivna (idealna)
karakteristika gre skozi začetno in končno točko dejanske karakteristike med točkama 𝒕𝒛 = 𝟎◦𝐂
in 𝒕𝒌 = 𝟏𝟎𝟎◦𝐂.
Iz karakteristike uporovnega senzorja, pri čemer je 𝑅0 = 𝑅0 ◦C = 1000 Ω upornost senzorja pri začetni temperaturi
𝑡𝑧= 0 ◦C, izračunamo vrednost upornosti senzorja pri končni temperaturi 𝑡𝑘 = 100 ◦C ([Δ𝑡] = ◦C = K = [Δ𝑇]):
 𝑅100 ◦C = 𝑅0 ◦C(1 + 7,64 ⋅ 10−3/K (100 ◦C) + 1,66 ⋅ 10−5/K2 (100 ◦C)2)
 = 𝑅0 ◦C(1 + 0,764 + 0,166) = 1930 Ω
Nazivna (idealna) karakteristika gre skozi začetno in končno točko dejanske karakteristike senzorja. Občutljivost
je tako:
 𝑆 = 𝑅maks − 𝑅min = 𝑅100 ◦C − 𝑅0 ◦C
 𝑡maks − 𝑡min 100 ◦C − 0 ◦C = 9,3 Ω/◦C
Če vzporedno k senzorju z upornostjo 𝑅𝑡 vežemo upor z upornostjo 𝑅𝑉, kateremu se upornost s temperaturo ne
spreminja, se skupna karakteristika spremeni, občutljivost in nelinearnost pa se zmanjšata. Tako linearizirana
karakteristika ima upornost 𝑅𝑠.
 𝑅𝑡𝑅𝑉
 𝑅𝑠 =
 𝑅𝑡 + 𝑅𝑉
Ker je skupna upornost pri temperaturi 𝑡 = 50 ◦C enaka 𝑅𝑠 = 𝑅𝑡(50 ◦C)/2, mora biti upornost vzporedno vezanega
upora 𝑅𝑉 enaka:
 𝑅50 ◦C = 𝑅0 ◦C(1 + 7,64 ⋅ 10−3/K (50 ◦C) + 1,66 ⋅ 10−5/K2 (50 ◦C)2) = 1423,5 Ω
 ⇒ 𝑅𝑠 = 𝑅𝑡(50 ◦C)/2
Občutljivost skupne (linearizirane) karakteristike določa vzporedno vezan upor 𝑅𝑉 = 𝑅50 ◦C:
 𝑅100 ◦C𝑅𝑉
 𝑅100 ◦C+𝑅𝑉 − 𝑅𝑅00◦ ◦CC+𝑅𝑅𝑉𝑉
 𝑆𝑠 = = 2,3187 Ω/◦C
 100 ◦C − 0 ◦C
 𝑅100 ◦C𝑅𝑉 𝑅0 ◦C𝑅𝑉
 𝑅𝑠,maks = = 819,25 Ω 𝑅𝑠,min = = 587,37 Ω
 𝑅100 ◦C + 𝑅𝑉 𝑅0 ◦C + 𝑅𝑉
Občutljivost skupne (linearizirane) karakteristike je manjša od občutljivosti samega senzorja:
 𝑆
 = 4,011
 𝑆𝑠
## p78
Statične merilne lastnosti naprav 78
77.) Napetostno frekvenčnemu pretvorniku ste izmerili karakteristiko. Podatki so v tabeli. Koliko
je občutljivost pretvornika in koliko je nelinearnost pretvornika, če gre nazivna karakteristika
skozi točki 𝑼𝟏 = 𝟏,𝟎𝐕 in 𝑼𝟐 = 𝟖,𝟎𝐕 dejanske karakteristike? Nelinearnost določite za celotno
območje.
 𝑼/𝐕 𝒇/𝐤𝐇𝐳
 0 1,500
 1 1,817
 2 2,196
 3 2,670
 4 3,112
 5 3,610
 6 4,520
 7 5,601
 8 6,786
 9 8,212
Občutljivost predstavlja strmino nazivne karakteristike pretvornika in znaša:
 𝑆 = 𝑓2 − 𝑓1 = 4,969 kHz = 0,7099 kHz
 𝑈2 − 𝑈1 7 V V
 𝑓𝑖−𝑓𝑛
Iz podatkov preračunamo absolutni 𝐸𝑙 = 𝑓𝑖 − 𝑓𝑛in relativni pogrešek linearnosti 𝑒𝑙 =
 𝑓maks−𝑓min v odvisnosti od
napetosti.
Nazivna karakteristika se računa z enačbo 𝑓𝑛 = 𝑓1 + 𝑆 ⋅(𝑈 − 𝑈1).
 𝑈/V 𝑓/kHz 𝑓𝑛/kHz 𝐸𝑙/kHz 𝑒𝑙
 0 1,500 1,107 0,393 0,059
 1 1,817 1,817 0 0,000
 2 2,196 2,527 -0,331 -0,049
 3 2,670 3,237 -0,567 -0,084
 4 3,112 3,947 -0,834 -0,124
 5 3,610 4,656 -1,046 -0,156
 6 4,520 5,366 -0,846 -0,126
 7 5,601 6,076 -0,475 -0,071
 8 6,786 6,786 0 0,000
 9 8,212 7,496 0,716 0,107
Nelinearnost pa je največji pogrešek linearnosti na celotnem območju in znaša:
 1,046 kHz
 𝑛= |𝑒𝑙|maks = |𝑓𝑖 − 𝑓𝑛|maks =
 𝑓maks − 𝑓min (8,212 − 1,500) kHz = 61,701426 kHz = 0,156
## p79
Statične merilne lastnosti naprav 79
78.) Koliko znaša nelinearnost uporovnega temperaturnega senzorja s spodaj podano karakteri-
stiko 𝑹𝒕 na območju 𝟐𝟓◦𝐂 ≤ 𝒕 ≤ 𝟓𝟎◦𝐂? Nazivna linearna karakteristika je enaka karakteristiki
senzorja 𝑹𝒕 v začetni in končni točki temperaturnega območja.
 𝑹𝒕 = 𝑹𝟎𝒆−𝒕𝜷, 𝑹𝟎 = 𝟐𝟓𝐤𝛀, 𝜷 = 𝟎,𝟎𝟒◦𝐂−𝟏
Nelinearnost senzorja 𝑛 izračunamo kot največje odstopanje dejanske karakteristike 𝑅𝑡 = 𝑅0𝑒−𝑡𝛽 od nazivne
linearne karakteristike 𝑅𝑛 glede na celotno območje:
 |𝑅𝑡 − 𝑅𝑛|maks
 𝑛=
 𝑅𝑡,maks − 𝑅𝑡,min
Ker je nazivna linearna karakteristika enaka karakteristiki senzorja v začetni točki in končni točki, lahko zapišemo
enačbo:
 𝑅𝑡,min = 25 kΩ ⋅ 𝑒−0,04 ◦C−1⋅25 ◦C = 9,19699 kΩ
 𝑅𝑡,maks = 25 kΩ ⋅ 𝑒−0,04 ◦C−1⋅50 ◦C = 3,33834 kΩ
 𝑅𝑛 = 𝑅𝑡,min + 𝑆 ⋅(𝑡 − 𝑡min),
pri čemer je
 𝑆 = 𝑅𝑡,maks − 𝑅𝑡,min = −5,8136 kΩ = −232,544 Ω/◦C
 𝑡maks − 𝑡min 25 ◦C
Temperaturo 𝑡𝑚, pri kateri je največji pogrešek linearnosti 𝐸𝑙,maks = |𝑅𝑡 − 𝑅𝑛|maks, dobimo z iskanjem ekstrema
funkcije – z odvodom:
 𝜕𝐸𝑙
 = 0 → 𝜕𝑅𝑡
 𝜕𝑡 = 𝜕(𝑅𝑡𝜕−𝑡 𝑅𝑛) 𝜕𝑡 − 𝜕𝜕𝑅𝑡𝑛 = −𝛽𝑅0𝑒−𝛽𝑡𝑚 −𝑆 = 0
Od tu sledi:
 1
 𝑡𝑚 = −1
 𝛽 ln (−𝛽𝑆𝑅0 ) = −0,04 ◦C−1 ln (−0−,0243◦2C,5−414⋅Ω25/ ◦kCΩ) = 36,47 ◦C
Vrednost upornosti senzorja pri tej temperaturi je:
 𝑅𝑡𝑚 = 𝑅0𝑒−𝛽𝑡𝑚 = 5,81360 kΩ
Nelinearnost tako znaša:
 𝐸𝑙,maks |𝑅𝑡𝑚 − 𝑅𝑛|
 𝑛 = = = |𝑅0𝑒−𝛽𝑡𝑚 − [𝑅𝑡,min + 𝑆(𝑡𝑚 − 𝑡min)]|
 𝑅𝑡,maks − 𝑅𝑡,min 𝑅𝑡,maks − 𝑅𝑡,min |𝑅𝑡,maks − 𝑅𝑡,min|
 5,81360 kΩ − [9,19699 kΩ − 232,544 Ω/◦C (36,47 ◦C − 25 ◦C)]
 = = 0,123 → 12,3 %
 | −5,8136 kΩ |
## p80
Statične merilne lastnosti naprav 80
79.) Ugotovite nelinearnost uporovnega senzorja temperature na območju med 𝟎◦𝐂 in 𝟏𝟎𝟎◦𝐂, če gre
nazivna karakteristika skozi začetno točko karakteristike in točko pri temperaturi 𝟖𝟎◦𝐂! Skicirajte
krivuljo upornosti in linearizirane karakteristike senzorja.
 𝑹𝒕 = 𝑹𝟎𝒆𝒃𝒕, 𝑹𝟎 = 𝑹𝟎◦𝐂 = 𝟏𝟎𝟎𝟎𝛀, 𝑹𝟏𝟎𝟎◦𝐂 = 𝟏𝟔𝟎𝟎𝛀
 𝑅𝑡
 𝑅𝑡,𝑚𝑎𝑥
 Δ𝐸𝑚𝑎𝑥 ,
 𝑅𝑛
 Δ𝐸𝑚𝑎𝑥 ,
 𝑅𝑛 𝑅𝑡
 𝑅𝑡
 𝑅𝑡,𝑚𝑖𝑛
 𝑡𝑚𝑖𝑛 𝑡1 𝑡80∘𝐶 𝑡𝑚𝑎𝑥 𝑡
Manjkajoči koefcient 𝑏 realne karakteristike določimo iz podatkov:
 1
 𝑏 = = 4,7 ⋅ 10−3
 100 ◦C ln 𝑅1𝑅000 ◦C ◦C
Odstopanja nelinearnosti Δ𝑅 = 𝑅𝑡 −𝑅𝑛 določamo glede na nazivno karakteristiko 𝑅𝑛:
 𝑅𝑛 = 𝑅0 + 𝑅80 ◦C − 𝑅0 𝑡 = 𝑅0 + 𝑆𝑡 = 1000 Ω + 5,71 Ω
 80 ◦C ◦C𝑡
Največje odstopanje iščemo na dveh odsekih (0 … 80) ◦C in (80 … 100) ◦C. Na prvem odseku odvajamo razliko
karakteristik:
 Δ𝐸 = 𝑅𝑡 −𝑅𝑛 = 𝑅0𝑒𝑏𝑡 −𝑅0+𝑆𝑡
 𝜕Δ𝐸 𝑆
 = 𝑏𝑅0𝑒𝑏𝑡+𝑆 = 0 → 𝑡1 = 1
 𝜕𝑡 𝑏 ln 𝑏𝑅0
 𝑡1 = 41,25 ◦C, Δ𝐸max,1 = −21,41 Ω
Na drugem odseku je največje odstopanje pri končni točki:
 Δ𝐸max,2 = 𝑅100 ◦C − 𝑅𝑛,100 ◦C = 1600 Ω − 1570,6 Ω = 29,43 Ω
Za dano nazivno karakteristiko na območju 𝑅𝐷 = 600 Ω je nelinearnost enaka največjemu odstopanju:
 𝑛 = Δ𝐸max,2 = 29,43 Ω
 𝑅𝐷 600 Ω = 4,9 %
## p81
Dinamične merilne lastnosti 81
80.) Do katere frekvence smemo uporabljati uporovni etalon (člen 1. reda), s časovno konstanto
𝝉= 𝟐𝟓𝐧𝐬, da ne bo njegova vrednost 𝒁 odstopala od 𝑹𝑵 za več kot 𝚫𝒁 = 𝟏𝟎−𝟒 in da fazni zamik ne
bo večji od 𝟏◦?
 𝟏
 𝑮(𝒋𝝎) = 𝑼𝟐 = 𝑼𝟐(𝒋𝝎)
 𝑼𝟏 𝑼𝟏(𝒋𝝎) = 𝟏+ 𝒋𝝎𝝉 = 𝟏𝟏+−𝝎𝒋𝝎𝟐𝝉𝝉𝟐
Frekvenčna karakteristika člena 1. reda je:
 1
 𝐺(𝑗𝜔) = 𝑈2 = 𝑈2(𝑗𝜔)
 𝑈1 𝑈1(𝑗𝜔) = 1 + 𝑗𝜔𝜏 = 11 +−𝜔𝑗𝜔2𝜏𝜏2
Odstopanje impedance 𝑍 od vrednosti pri enosmernem vzbujanju 𝑅𝑁 določa amplitudna karakteristika člena 1.
reda in mora bit večja kot 1 − 10−4 = 0,9999:
 𝑍 1
 =√
 𝑅𝑁 1 + 𝜔2𝜏2 = 0,9999
Od tod dobimo za iskano frekvenco:
 √
 1 1
 𝑓=
 2𝜋𝜏 (0,9999)2 − 1 = 90,04 kHz
Iz razmerja imaginarnega in realnega dela karakteristike dobimo tg 𝜑 = ℑ(𝐺)/ℜ(𝐺) fazno karakteristiko 𝜑 =
−arctg(𝜔𝜏) in iskano frekvenco za fazni zamik 1◦:
 𝑡𝑔|𝜑| = 𝜔𝜏 ⇒ 𝑓= 𝑡𝑔𝜑
 2𝜋𝜏 = 111,12 kHz
Oba pogoja sta izpolnjena pri nižji frekvenci, do katere smemo uporabljati dani uporovni etalon:
 𝑓 = 90,04 kHz
## p82
Dinamične merilne lastnosti 82
81.) Z osciloskopom določamo mejno frekvenco neznanega četveropola. Na osciloskopu je pri-
kazana spodnja slika, ki je nastala s pomočjo linearnega frekvenčnega preleta (sweepa) s podatki
(𝒇𝐦𝐢𝐧 = 𝟐𝟎𝐇𝐳, 𝒇𝐦𝐚𝐱 = 𝟑𝟎𝐤𝐇𝐳 v času preleta 𝟏𝟎𝐬). Določite mejno frekvenco četveropola! Na koliko
lahko zmanjšamo konstanto osciloskopa v x-osi 𝒌𝒕, da bo mejna frekvenca še vedna na zaslonu?
 "#$%&'! "((!)*$%&'!
 "+#)&,-! "+#)-! "+#)
Ker gre za linearni prelet, lahko s podobnimi trikotniki s pomočjo slike določimo razmerje: Velja (𝑓𝑚−𝑓min)/(𝑓max−
𝑓min) = 𝑡(𝑓𝑚)/𝑡(𝑓max) oziroma:
 𝑓𝑚= 𝑡(𝑓𝑚)
 𝑡(𝑓max)(𝑓max − 𝑓min) + 𝑓min
Iz slike odčitamo točko mejne frekvence 𝑡(𝑓𝑚) = 4,6 s in končno točko preleta pri 𝑡(𝑓max) = 10 s. Iz obeh vrednosti
določimo mejno frekvenco četveropola:
 𝑓𝑚 = 4,6 s
 10 s (30 kHz − 20 Hz) + 20 Hz = 13811 Hz
Ker je čas preleta od začetne frekvence do mejne frekvence 𝑡(𝑓𝑚) = 4,6 s nekoliko krajši od časa polovice zaslona
𝑡(𝑓1) = 5 s, bi lahko zmanjšali časovno konstanto na polovico in bi še videli upad amplitude signala za 1/√2:
 𝑘𝑡 = 5 s
 10 d = 0,5 s/d
## p83
Dinamične merilne lastnosti 83
82.) Koliko časa po priklopu merjene napetosti 𝑼 = 𝟏𝟖𝐕 na vhod digitalnega voltmetra ( 𝑴𝑼 =
±(𝟎,𝟐%𝑼 + 𝟎,𝟏%𝑼𝑫 + 𝟑𝐝𝐢𝐠); 𝑼𝑫 = 𝟐𝟎,𝟎𝟎𝐕; 1 dig=10 mV; moramo počakati, da bo dinamični pogre-
šek zanemarljiv? Dinamično obnašanje voltmetra aproksimiramo s členom prvega reda z mejno
frekvenco 𝒇𝒎 = 𝟏𝟎𝟎𝐇𝐳. Pred vklopom je na vhodu napetost 𝑼𝟎 = 𝟎𝐕.
Karakteristika odziva člena 1. reda na stopničasto obliko signala je:
 𝑈𝑖𝑧
 = 1 − 𝑒−𝑡/𝜏
 𝑈𝑣ℎ
Dinamični pogrešek predstavlja razliko med izmerjeno (izhodno) vrednostjo in pravo (vhodno) vrednostjo signala..
V relativni obliki ga zapišemo:
 𝑒𝑑𝑖𝑛= 𝑈𝑖𝑧 −𝑈𝑣ℎ = 𝑈𝑖𝑧 −1 = −𝑒−𝑡/𝜏
 𝑈𝑣ℎ 𝑈𝑣ℎ
Ima negativni predznak in eksponentno upada v odvisnosti od časovne konstante:
 1
 𝜏= = 1,592 ms
 2𝜋𝑓𝑚
Dinamični pogrešek je zanemarljiv, kadar je dovolj majhen proti standardni negotovosti merilnega rezultata:
 |𝑒𝑑𝑖𝑛| ≤1
 10𝑤(𝑈)
Privzamemo enakomerno pravokotno porazdelitev pogreška in zapišemo standardno negotovost v relativni obliki:
 𝑀𝑈
 𝑤(𝑈) = 1 = 1
 √3 𝑈 √3 (2 ⋅ 10−3 + 1 ⋅10−3 𝑈𝑈𝐷 + 0,0𝑈3 V)
 = 4,777 ⋅10−3 = 2,758 ⋅10−3
 √3
Dinamični pogrešek mora biti manjši od:
 |𝑒𝑑𝑖𝑛| ≤ 1 ⇒ 𝑒−𝑡/𝜏 ≤2,758 ⋅ 10−4
 10𝑤(𝑈)
in odzivni čas daljši od:
 𝑡≥ −𝜏 ln(2,758 ⋅10−4) ⇒ 𝑡≥ 13,04 ms
## p84
Dinamične merilne lastnosti 84
83.) Koliko znaša skupna pasovna širina dveh zaporedno vezanih merilnih členov 1. reda, če je od-
zivni čas prvega znotraj enega odstotka končne vrednosti 𝑻𝒂,𝟏% = 𝟏𝟎𝟎𝝁𝐬, pri drugem pa se zmanjša
amplituda izhodne veličine za odstotek pri frekvenci 𝒇𝒎,𝟏% = 𝟏𝐤𝐇𝐳? Skicirajte razmere!
Frekvenčno mejo prvega člena določimo iz odzivnega časa. Od-
 !
 %& #$$
zivni čas 𝑇𝑎 je po dogovoru čas, v katerem ostane izhodna veličina
 "'#!( !
 !
trajno v intervalu znotraj predpisanih mej končne vrednosti. V
 $#"" !
primeru, da so te meje ±1 % končne vrednosti, velja med odzivnim
časom in časovno konstanto 𝜏 povezava:
 ! ! & % ) )#* !!τ
 𝑢2
 = 0,99 = 1 − 𝑒−𝑇𝑎/𝜏 ⇒ 𝑇𝑎,1% = −𝜏 ln(0,01) = 4,605 ⋅ 𝜏
 𝑈0
Časovna konstanta prvega člena je tako: 𝜏 = 𝑇𝑎,1%/4,605 = 21,71 𝜇s in od tod dobimo njegovo mejno frekvenco:
 1
 𝜔𝑚𝜏 = 1 ⇒ 𝑓𝑚1 =
 2𝜋𝜏 = 7,329 kHz
Amplitudni del frekvenčne karakteristike člena 1. reda oziroma
 !
 "( ! )!
razmerje amplitud vhodnega in izhodnega signala pri sinusnem !
 B$##!
vzbujanju lahko zapišemo:
 ! &
 𝑈2 1
 =√
 |𝑈1| 1 + (𝑓 /𝑓𝑚,3dB)2
 !!" !*$'() ! ! !
Če določimo mejno frekvenco kot frekvenco, kjer upade amplituda za 1 % proti izhodiščni vrednosti |𝑈2/𝑈1| = 1,
lahko zapišemo:
 1 𝑓𝑚,1%
 √ ⇒ 𝑓𝑚2 = 𝑓𝑚,3dB = √ = 7,018 kHz
 1 + (𝑓𝑚,1%/𝑓𝑚,3dB)2 = 0,99 1/0,992 − 1
Skupna pasovna širina je enaka skupni mejni frekvenci, ker je spodnja mejna frekvenca za člen 1. reda enaka nič
𝐵 = 𝑓𝑚,𝑧𝑔 − 𝑓𝑚,𝑠𝑝 = 𝑓𝑚,𝑧𝑔:
 1 1 1
 = + ⇒ 𝐵𝑠 = 𝑓𝑚𝑠 = 5,069 kHz
 𝑓𝑚2𝑠 𝑓2 𝑓2
 𝑚1 𝑚2
## p85
Dinamične merilne lastnosti 85
84.) Ali z digitalnim voltmetrom (𝑴𝑼 = ±(𝟎,𝟏%𝑼 + 𝟎,𝟏%𝑼𝑫); 𝑼𝑫 = 𝟏,𝟏𝟎𝟎𝐕), katerega dinamično
obnašanje aproksimiramo s členom prvega reda 𝒇𝒎 = 𝟐𝟓𝟎𝐇𝐳, lahko pomerimo oba nivoja signala,
tako da je dinamični pogrešek zanemarljiv. Skicirajte približni potek dinamičnega pogreška 𝑬(𝒕)
za dani vhodni signal.
Karakteristika odziva člena 1. reda na stopničasto obliko signala je: 𝑈𝑖𝑧/𝑈𝑣ℎ = 1 − 𝑒−𝑡/𝜏.
Dinamični pogrešek predstavlja razliko med izmerjeno (izhodno) vrednostjo in pravo (vhodno) vrednostjo signala.
V absolutni obliki ga zapišemo:
 𝐸𝑑𝑖𝑛 = 𝑈𝑖𝑧 − 𝑈𝑣ℎ = 𝑈𝑣ℎ(1 − 𝑒−𝑡/𝜏) − 𝑈𝑣ℎ = −𝑈𝑣ℎ𝑒−𝑡/𝜏
Ima negativni predznak in eksponentno upada v odvisnosti od časovne konstante: 𝜏 = 1/(2𝜋𝑓𝑚) = 636,6 𝜇s.
Ker je dinamični pogrešek sistematičen, je zanemarljiv, kadar je dovolj majhen proti standardni negotovosti me-
rilnega rezultata: |𝐸𝑑𝑖𝑛| ≤ 𝑢(𝑈)/10.
Kadar je podana mejna vrednost lastnega pogreška, privzamemo enakomerno pravokotno porazdelitev pogreška.
V našem primeru imamo dve vrednosti signala (𝑈1 = 1,0 V; 𝑈2 = 0,0 V) in ustrezni standardni negotovosti v
absolutni obliki:
 𝑢(𝑈1) = 𝑀𝑈
 √3 = √13(1 ⋅ 10−3 ⋅ 1,0 V + 10−3 ⋅ 1,1 V) = 1,212 ⋅ 10−3 V
 𝑢(𝑈2) = 𝑀𝑈
 √3 = √13(1 ⋅ 10−3 ⋅ 0,0 V + 10−3 ⋅ 1,1 V) = 0,635 ⋅ 10−3 V
Pri dani obliki signala in pri nivoju 𝑈1 = 1,0 V mora biti dinamični pogrešek manjši od |𝐸𝑑𝑖𝑛| = 𝑈1𝑒−𝑡/𝜏 ≤ 𝑢(𝑈1)/10
in odzivni čas daljši od:
 𝑢(𝑈1)
 𝑡1 ≥ −𝜏 ln (10 ⋅ 𝑈1 ) = −𝜏 ln(1,212 ⋅ 10−4) = 5,74 ms
kar je več od časa, ki je na razpolago 3 ms.
Pri nivoju 𝑈2 = 0,0 V in dani obliki signala je stopnica signala Δ𝑈2 = | − 𝑈1| = 1,0 V. Dinamični pogrešek mora
biti manjši od |𝐸𝑑𝑖𝑛| = 𝑈1𝑒−𝑡/𝜏 ≤ 𝑢(𝑈2)/10 in odzivni čas daljši od:
 𝑢(𝑈2)
 𝑡2 ≥ −𝜏 ln (10 ⋅ 𝑈1 ) = −𝜏 ln(0,635 ⋅ 10−4) = 6,15 ms
Tudi v tem primeru je čas predolg.
 1 1
Za skiciranje uprabimo oceno odzivnega časa: 𝑇𝑎 ≈
 2⋅𝑓𝑚 = 2⋅250 Hz = 2 ms.
 ! !$
 ! !%
 !
 "
 →
 # ! " "%&
 $ " # "()
 −!
## p86
Dinamične merilne lastnosti 86
85.) Merilni člen 1. reda s časovno konstanto 𝝉 = 𝟕𝝁𝐬 vzbujamo s pravokotnim signalom. Pri tem
na osciloskopu z uporabo kurzorjev merimo odzivni čas 𝑻𝒂 merilnega člena s kriterijem 𝒎 = 𝟓%.
Kolikšno merilno napako naredimo pri merjenju odzivnega časa, če namesto izmerjene ustaljene
𝟏𝟎𝟎% vrednosti izhodnega signala 𝑼𝟏𝟎𝟎%,𝒎 = 𝟒,𝟗𝟓𝐕 privzamemo pričakovano nastavljeno vrednost
𝑼𝟏𝟎𝟎%,𝒏 = 𝟓,𝟎𝟎𝐕?
Potek odziva merilnega člena na stopnico (pravokotni signal) lahko zapišemo z naslednjo enačbo:
 𝑢(𝑡) = 𝑈100%(1 − 𝑒−𝑡/𝜏) = 𝑈100%,𝑚(1 − 𝑒−𝑡/𝜏),
pri čemer 𝑈100% pomeni končno ustaljeno stanje, ki ga je potrebno izmeriti, s čimer dobimo 𝑈100%,𝑚. Odzivni čas
𝑇𝑎izmerimo pri vrednosti, ko signal doseže 95 % končne ustaljene vrednosti 𝑈100%,𝑚, ki bi se teoretično zgodila ob
𝑡= ∞. Zato velja:
 0,95 ⋅𝑢(𝑡 = ∞) = 0,95 ⋅ 𝑈100%,𝑚 = 𝑈100%,𝑚(1 − 𝑒−𝑇𝑎/𝜏)
Od tu dobimo 𝑇𝑎, ki znaša:
 𝑇𝑎 = −𝜏 ln(1 − 0,95) = 20,97 𝜇s
Če namesto merjene vrednosti 𝑈100%,𝑚 privzamemo nastavljeno vrednost 𝑈100%,𝑛, bomo s kurzorji nastavili neko-
liko višjo vrednost (0,95 ⋅ 𝑈100%,𝑛) na poteku odziva, ki ima še vedno obliko, ki je zapisana s prvo enačbo. Zaradi
tega napačno dobimo nekoliko daljši odzivni čas 𝑇𝑎′:
 𝑇′
 𝑎 = −𝜏 ln (1 − 0,95 𝑈110000%,,𝑚𝑛) = 22,46 𝜇s
Merilna napaka tako znaša:
 𝐸 = 𝑇′
 𝑎− 𝑇𝑎 = 22,46 𝜇s − 20,97 𝜇s = 1,49 𝜇s
oz. v relativni obliki:
 𝑒 = 𝑇𝑎′ − 𝑇𝑎 = 0,071
 𝑇𝑎
## p87
Dinamične merilne lastnosti 87
86.) Koliko časa po preklopu vhoda digitalnega voltmetra ( 𝑴𝑼 = ±(𝟎,𝟐%𝑼 + 𝟎,𝟏%𝑼𝑫 + 𝟑𝐝𝐢𝐠);
𝑼𝑫 = 𝟐𝟎,𝟎𝟎𝐕; 1 dig = 10 mV) z enega merilnega kanala z napetostjo 𝑼𝟏 = 𝟔𝐕 na drugi kanal z
napetostjo 𝑼𝟐 = 𝟏𝟖𝐕 moramo počakati, da bo dinamični pogrešek zanemarljiv? Dinamično obna-
šanje voltmetra aproksimiramo s členom prvega reda 𝒇𝒎 = 𝟐𝟎𝟎𝐇𝐳.
Karakteristika odziva člena 1. reda na stopničasto obliko signala je:
 𝑈𝑖𝑧
 = 1 − 𝑒−𝑡/𝜏
 𝑈𝑣ℎ
Dinamični pogrešek predstavlja razliko med izmerjeno (izhodno) vrednostjo in pravo (vhodno) vrednostjo signala..
V relativni obliki ga zapišemo:
 𝑒𝑑𝑖𝑛= 𝑈𝑖𝑧 −𝑈𝑣ℎ = 𝑈𝑖𝑧 −1 = −𝑒−𝑡/𝜏
 𝑈𝑣ℎ 𝑈𝑣ℎ
Ima negativni predznak in eksponentno upada v odvisnosti od časovne konstante:
 1
 𝜏= = 796 𝜇s
 2𝜋𝑓𝑚
Ker ima sistematični značaj pogreška, je zanemarljiv, kadar je dovolj majhen proti standardni negotovosti meril-
nega rezultata:
 |𝑒𝑑𝑖𝑛| ≤1
 10𝑤(𝑈)
Kadar je podana mejna vrednost lastnega pogreška, privzamemo enakomerno pravokotno porazdelitev pogreška
in zapišemo standardno negotovost v relativni obliki:
 𝑀𝑈
 𝑤(𝑈) = 1 = 1 + 0,03 V
 √3 𝑈2 √3 (2 ⋅ 10−3 + 1 ⋅10−3 𝑈𝐷2 𝑈2 )
 = 4,777 ⋅10−3 = 2,758 ⋅10−3
 √3
Dinamični pogrešek mora biti manjši od:
 |𝑒𝑑𝑖𝑛| ≤ 1 ⇒ 𝑒−𝑡/𝜏 ≤2,758 ⋅ 10−4
 10𝑤(𝑈)
in odzivni čas daljši od:
 𝑡≥ −𝜏ln(2,758 ⋅ 10−4) ⇒ 𝑡≥ 6,52 ms
## p88
Dinamične merilne lastnosti 88
87.) Za koliko se relativno zmanjša amplituda sinusnega signala frekvence 𝒇 = 𝟏𝐌𝐇𝐳 na zaslonu
osciloskopa proti amplitudi vhodnega signala, če je mejna frekvenca samega osciloskopa podana
za upad signala 𝟏%, 𝒇𝒎,𝟏% = 𝟏𝐌𝐇𝐳 in če ima uporabljena napetostna sonda odzivni čas znotraj enega
odstotka končne vrednosti 𝑻𝒂,𝟏% = 𝟏𝝁𝐬? Dinamično obnašanje sonde in osciloskopa aproksimirajte
s členom 1. reda. Skicirajte razmere!
 √
 𝒖𝒊𝒛/𝒖𝒗𝒉 = 𝟏/ 𝟏 + (𝒇/𝒇𝒎,𝟑𝐝𝐁)𝟐
Za izračun upada amplitude potrebujemo skupno mejno frekvenco napetostne sonde in osciloskopa (𝑓𝑚,3dB) ⇒
1/𝑓𝑚2𝑠 = 1/𝑓𝑚2,𝑠 + 1/𝑓𝑚2,𝑜𝑠𝑐.
Frekvenčno mejo napetostne sonde določimo iz odzivnega časa. Odzivni
 !
 %& #$$
čas 𝑇𝑎 je po dogovoru čas, v katerem ostane izhodna veličina trajno v inter- "'#!( !
 !
valu znotraj predpisanih mej končne vrednosti. V primeru, da so te meje $#"" !
±1 % končne vrednosti, velja med odzivnim časom in časovno konstanto 𝜏
povezava:
 ! ! & % ) )#* !!τ
 𝑢2
 = 0,99 = 1 − 𝑒−𝑇𝑎/𝜏 ⇒ 𝑇𝑎,1% = −𝜏 ln(0,01) = 4,605𝜏
 𝑈0
Časovna konstanta sonde je tako: 𝜏 = 𝑇𝑎,1%/4,605 = 217,1 ns in od tod dobimo njeno mejno frekvenco:
 1
 𝜔𝑚𝜏 = 1 ⇒ 𝑓𝑚,𝑠 =
 2𝜋𝜏 = 732,9 kHz
Amplitudni del frekvenčne karakteristike člena 1. reda oziroma razmerje !
 "( ! )!
 !
amplitud vhodnega in izhodnega signala pri sinusnem vzbujanju zapi- B$##!
šemo:
 ! &
 𝑢𝑜𝑠𝑐 1
 =√
 𝑢𝑣ℎ𝑜𝑑 1 + (𝑓 /𝑓𝑚,3dB)2
 !!" !*$'()! ! !
Če določimo mejno frekvenco kot frekvenco, kjer upade amplituda za 1 % proti izhodiščni vrednosti 𝑢𝑜𝑠𝑐/𝑢𝑣ℎ𝑜𝑑 =
1, lahko zapišemo:
 1 𝑓𝑚,1%
 √ ⇒ √ = 7,018 MHz
 𝑓𝑚,𝑜𝑠𝑐 = 𝑓𝑚,3dB =
 1 + (𝑓𝑚,1%/𝑓𝑚,3dB)2 = 0,99 1/0,992 − 1
Skupna pasovna širina je enaka:
 1 1 1
 = + ⇒ 𝑓𝑚𝑠 = 729,0 kHz
 𝑓𝑚2𝑠 𝑓𝑚2,𝑠 𝑓𝑚2,𝑜𝑠𝑐
Od tod izračunamo še relativni upad amplitude pri frekvenci 𝑓 = 1 MHz:
 𝑢𝑜𝑠𝑐 1
 = √ ⇒ 𝑒𝑎𝑚𝑝𝑙 = 𝑢𝑜𝑠𝑐 − 1 = −0,41 (−41 %)
 𝑢𝑣ℎ𝑜𝑑 1 + (𝑓/𝑓𝑚𝑠)2 = 0,589 𝑢𝑣ℎ𝑜𝑑
## p89
Dinamične merilne lastnosti 89
88.) Ali z digitalnim voltmetrom (𝑴𝑼 = ±(𝟎,𝟐%𝑼 + 𝟎,𝟏%𝑼𝑫);
 ! $!
𝑼𝑫 = 𝟏,𝟐𝟎𝟎𝐕), katerega dinamično obnašanje aproksimiramo s
 "
členom prvega reda 𝒇𝒎 = 𝟑𝟎𝟎𝐇𝐳, lahko pomerimo oba nivoja si-
gnala, tako da je dinamični pogrešek zanemarljiv. Skicirajte pri-
bližni potek dinamičnega pogreška 𝑬(𝒕) za dani vhodni signal?
 # % ! "# " &'!
Karakteristika odziva člena 1. reda na stopničasto obliko signala je: 𝑈𝑖𝑧/𝑈𝑣ℎ = 1 − 𝑒−𝑡/𝜏.
Dinamični pogrešek predstavlja razliko med izmerjeno (izhodno) vrednostjo in pravo (vhodno) vrednostjo signala.
V absolutni obliki ga zapišemo:
 𝐸𝑑𝑖𝑛 = 𝑈𝑖𝑧 − 𝑈𝑣ℎ = 𝑈𝑣ℎ(1 − 𝑒−𝑡/𝜏) − 𝑈𝑣ℎ = −𝑈𝑣ℎ𝑒−𝑡/𝜏
Ima negativni predznak in eksponentno upada v odvisnosti od časovne konstante: 𝜏 = 1/(2𝜋𝑓𝑚) = 530,5 𝜇s.
Ker je dinamični pogrešek sistematičen, je zanemarljiv, kadar je dovolj majhen proti standardni negotovosti me-
rilnega rezultata: |𝐸𝑑𝑖𝑛| ≤ 𝑢(𝑈)/10.
Kadar je podana mejna vrednost lastnega pogreška, privzamemo enakomerno pravokotno porazdelitev pogreška.
V našem primeru imamo dve vrednosti signala (𝑈1 = 1,0 V; 𝑈2 = 0,0 V) in ustrezni standardni negotovosti v
absolutni obliki:
 𝑢(𝑈1) = 𝑀𝑈
 √3 = √13(2 ⋅ 10−3 ⋅ 1,0 V + 10−3 ⋅ 1,2 V) = 1,848 ⋅ 10−3 V
 𝑢(𝑈2) = 𝑀𝑈
 √3 = √13(2 ⋅ 10−3 ⋅ 0,0 V + 10−3 ⋅ 1,2 V) = 0,693 ⋅ 10−3 V
Pri dani obliki signala in pri nivoju 𝑈1 = 1,0 V mora biti dinamični pogrešek manjši od |𝐸𝑑𝑖𝑛| = 𝑈1𝑒−𝑡/𝜏 ≤ 𝑢(𝑈1)/10
in odzivni čas daljši od:
 𝑢(𝑈1)
 𝑡1 ≥ −𝜏 ln (10 ⋅ 𝑈1 ) = −𝜏 ln(1,848 ⋅ 10−4) = 4,56 ms
kar je manj od časa, ki je na razpolago 6 ms.
Pri nivoju 𝑈2 = 0,0 V in dani obliki signala je stopnica signala Δ𝑈2 = | − 𝑈1| = 1,0 V. Dinamični pogrešek mora
biti manjši od |𝐸𝑑𝑖𝑛| = 𝑈1𝑒−𝑡/𝜏 ≤ 𝑢(𝑈2)/10 in odzivni čas daljši od:
 𝑢(𝑈2)
 𝑡2 ≥ −𝜏 ln (10 ⋅ 𝑈1 ) = −𝜏 ln(0,693 ⋅ 10−4) = 5,08 ms
kar je več od časa, ki je na razpolago 4 ms.
 1 1
Za skiciranje uprabimo oceno odzivnega časa: 𝑇𝑎 ≈
 2⋅𝑓𝑚 = 2⋅300 Hz = 1,7 ms.
 ! !$
 !% &!$ "
 "
 →
 # % "# "&'
 # ' "# "()
 −"
## p90
Dinamične merilne lastnosti 90
89.) Določite skupno pasovno širino vezave dveh zaporedno vezanih merilnih členov 1. reda
 √
(𝒉(𝒕) = 𝟏 − 𝒆−𝒕/𝝉, |𝑮(𝒇)| = 𝟏/ 𝟏 + (𝒇/𝒇𝒎,𝟑𝐝𝐁)𝟐). Pri prvem členu se zmanjša amplituda izhodne
veličine za 𝟏𝟎% pri frekvenci 𝒇𝒎,𝟏𝟎% = 𝟏𝐤𝐇𝐳, odzivni čas drugega člena znotraj 𝟐% končne vrednosti
pa znaša 𝑻𝒂,𝟐% = 𝟏𝟎𝟎𝝁𝐬. Skicirajte!
Amplitudni del frekvenčne karakteristike člena 1. reda oziroma
 !
razmerje amplitud vhodnega in izhodnega signala pri sinusnem "( !)
 "
vzbujanju lahko zapišemo:
 #&B#
 " '
 𝑈2 1
 =√
 |𝑈1| 1 + (𝑓 /𝑓𝑚,3dB)2
 !"#$ !+&()* ! ! !
Če določimo mejno frekvenco kot frekvenco, kjer upade amplituda za 10 % proti izhodiščni vrednosti |𝑈2/𝑈1| = 1,
lahko zapišemo:
 1 𝑓𝑚,10%
 √ ⇒ √ = 2,065 kHz
 𝑓𝑚1 = 𝑓𝑚,3dB =
 1 + (𝑓𝑚,10%/𝑓𝑚,3dB)2 = 0,90 1/0,902 − 1
Frekvenčno mejo drugega člena določimo iz odzivnega časa. Od-
 !
 % &
 ( #$
zivni čas 𝑇𝑎 je po dogovoru čas, v katerem ostane izhodna veličina " !
 )%"*
 "
trajno v intervalu znotraj predpisanih mej končne vrednosti. V
 &%#$ !
primeru, da so te meje ±2 % končne vrednosti, velja med odzivnim
časom in časovno konstanto 𝜏 povezava:
 ! " ( ' + +%, !τ
 𝑢2
 = 0,98 = 1 − 𝑒−𝑇𝑎/𝜏 ⇒ 𝑇𝑎,2% = −𝜏 ln(0,02) = 3,912 ⋅ 𝜏
 𝑈0
Časovna konstanta drugega člena je tako: 𝜏 = 𝑇𝑎,2%/3,912 = 25,57 𝜇s in od tod dobimo njegovo mejno frekvenco:
 1
 𝜔𝑚𝜏 = 1 ⇒ 𝑓𝑚2 =
 2𝜋𝜏 = 6,226 kHz
Skupna pasovna širina je enaka skupni mejni frekvenci, ker je spodnja mejna frekvenca za člen 1. reda enaka nič
𝐵 = 𝑓𝑚,𝑧𝑔 − 𝑓𝑚,𝑠𝑝 = 𝑓𝑚,𝑧𝑔:
 1 1 1
 = + ⇒ 𝐵𝑠 = 𝑓𝑚𝑠 = 1,960 kHz
 𝑓𝑚2𝑠 𝑓2 𝑓2
 𝑚1 𝑚2
Skupno pasovno širino vezave pomembno določa prvi člen:
 𝑓𝑚𝑠 = 1,960 kHz ↔ 𝑓𝑚1 = 2,065 kHz
## p91
Dinamične merilne lastnosti 91
90.) Dvižni čas signala na vhodu napetostne merilne sonde, ki !!,-*+ !,-.
ima pasovno širino 𝑩 = 𝒇𝒎,𝟑𝐝𝐁 = 𝟏𝟎𝟎𝐌𝐇𝐳, je 𝑻𝒓,𝒗𝒉 = 𝟓,𝟎𝟏𝐧𝐬.
 "#$%&'(&"#!
 '(/01'(2'$!
Na zaslonu osciloskopa z uporabljeno sondo odčitamo dvižni čas ('")#!
opazovanega signala 𝑻𝒓,𝒎 = 𝟕,𝟎𝟒𝐧𝐬. Koliko bi bil relativni pogre-
šek merjenja amplitude, če bi s tem osciloskopom in sondo opa-
zovali sinusni signal frekvence 𝒇𝐬𝐢𝐧 = 𝟏𝟎𝟎𝐌𝐇𝐳. Dinamično ob-
našanje sonde in osciloskopa aproksimiramo s členom 1. reda.
Skicirajte!
 √
 𝑮(𝒇) = 𝟏/ 𝟏 + (𝒇/𝒇𝒎)𝟐
Merilni člen zaradi svoje dinamike podaljša dvižni čas. Dvižni časi
 !!,-*+ !,-.
se geometrično seštevajo. V našem primeru imamo zaporedno (ka-
skadno) vezana napetostno sondo in osciloskop. "#$%&'(&"#!
 '(/01'(2'$!
 ('")#!
Doprinosa napetostne sonde 𝑇𝑟,𝑠𝑜𝑛𝑑𝑎 = 0,35/𝑓𝑚,𝑠𝑜𝑛𝑑𝑎 = 3,5 ns in zaporedno vezanega osciloskopa geometrično
seštejemo 𝑇2
 𝑟,𝑠𝑘𝑢𝑝𝑛𝑖 = 𝑇𝑟2,𝑠𝑜𝑛𝑑𝑎 + 𝑇𝑟2,𝑜𝑠𝑐 in dobimo skupni podaljšani čas, ki ga odčitamo na osciloskopu:
 𝑇2
 𝑟,𝑚 = 𝑇𝑟2,𝑣ℎ + 𝑇𝑟2,𝑠𝑜𝑛𝑑𝑎 + 𝑇𝑟2,𝑜𝑠𝑐
Od tod izračunamo dvižni čas in mejno frekvenco samega sociloskopa:
 √
 𝑇𝑟,𝑜𝑠𝑐 = ⇒ 𝑓𝑚,𝑜𝑠𝑐 = 0,35/𝑇𝑟,𝑜𝑠𝑐 ≈ 100 MHz
 𝑇𝑟2,𝑚 − 𝑇𝑟2,𝑣ℎ − 𝑇𝑟2,𝑠𝑜𝑛𝑑𝑎 ≈ 3,50 ns
Če bi s tem osciloskopm in sondo opazovali sinusni signal frekvence 𝑓sin = 100 MHz, bi se amplituda zmanjšala za
 𝑢𝑖𝑧 1
 =√ = 1
 𝑢𝑣ℎ √3 = 0,577
 1 + (𝑓sin/𝑓𝑚,𝑠𝑘𝑢𝑝𝑛𝑎)2
pri čemer moramo upoštevati v našem primeru skupno mejno frekvenco sonde in osciloskopa:
 1 1 1
 = + ⇒ 𝑓𝑚,𝑠𝑘𝑢𝑝𝑛𝑎 = 100 MHz = 70,71 MHz
 𝑓 2 𝑓 2 𝑓𝑚2,𝑜𝑠𝑐 √2
 𝑚,𝑠𝑘𝑢𝑝𝑛𝑎 𝑚,𝑠𝑜𝑛𝑑𝑎
Dinamični pogrešek merjenja amplitude bi bil negativen:
 𝑒 = 𝑢𝑖𝑧 − 1 = −0,423
 𝑢𝑣ℎ
Skica razmer:
 ! "(ω)
 %
 % &
 ,)*+!
 !()"' !"#$ ! !
## p92
Parametri časovno spremenljivih veličin 92
91.) Koliko kažeta voltmeter, ki se odziva na pravilno efektivno vrednost napetosti, in voltmeter,
ki se odziva na usmerjeno vrednost napetosti, če ju priključimo na napetost 𝒖/𝐕 = 𝟏𝟎𝟎 + 𝟏𝟎𝐬𝐢𝐧𝝎𝒕?
Koliko se sistematično moti drugi voltmeter? Predpostavimo, da oba inštrumenta zajemata tudi
enosmerno napetost.
Pravilno efektivno vrednost napetosti, ki jo kaže prvi voltmeter, dobimo z geometričnim seštevanjem efektivnih
vrednosti obeh komponent:
 √
 √ 2
 10 V
 𝑈 = 𝑈2 = 100,25 V
 0 + 𝑈12 =
 (100 V)2 + ( √2 )
Usmerjena vrednost napetosti je enaka:
 𝑇
 𝑈𝑟 = |𝑢| = 1 |𝑢(𝑡)| d𝑡
 𝑇 ∫0
Ker v našem primeru signal 𝑢/V = 100 + 10 sin 𝜔𝑡 nima negativne vrednosti, lahko zapišemo: 𝑈𝑟 = 𝑢 =
1
 𝑢(𝑡) d𝑡. Srednja vrednost sinusne komponente v periodi je enaka nič in za naš primer zapišemo:
𝑇∫0𝑇
 𝑢= 100 V
Instrumenti, ki se odzivajo na usmerjeno vrednost napetosti, imajo pomnoženo skalo z oblikovni faktorjem za
sinusno obliko:
 𝜋
 𝐹0 = 𝑋 = 𝑥/√2
 𝑋𝑟 2𝑥/𝜋 = 2√2 ≈ 1,111
Voltmeter, ki se odziva na usmerjeno vrednost napetosti, nam zato kaže:
 𝑈𝐹0 = 𝐹0 ⋅ 𝑢 = 1,111 ⋅100 V = 111,1 V
Sistematični pogrešek drugega voltmetra je enak:
 𝑒= 𝑈𝐹0 − 𝑈 = 111,11 V − 100,25 V = 1,1 ⋅10−1
 𝑈 100,25 V
## p93
Parametri časovno spremenljivih veličin 93
92.) Z osciloskopom smo posneli frekvenčni spekter signala, !B&'(
ki je prikazan na sliki. Koliko je efektivna napetost signala?
 $#
Skicirajte časovni potek napetosti! Fazni zamik med obema
komponentama signala je enak nič.
 "#
 #
 !"#
 )## *### "BH,
 𝑈𝑘/dBV = 20 log 𝑈𝑘/V
 1 V
Efektivni napetosti komponent se izračuna s pomočjo podane enačbe in iz vrednosti podanih v spektru:
 20 dBV/dBV
 20 = 10 V
 𝑈1 = 1 V ⋅ 10
 10 dBV/dBV
 20 = 3,16 V
 𝑈2 = 1 V ⋅ 10
Skupna efektivna vrednost signala je:
 √
 𝑈 = 𝑈2
 1 + 𝑈22 = 10,49 V
in časovni potek:
## p94
Parametri časovno spremenljivih veličin 94
93.) Voltmetra sta priključena na napetost 𝒖. Voltmeter, ki " "!
se odziva na efektivno vrednost, kaže 𝑼𝟏 = 𝟐𝐕, voltmeter,
ki se odziva na srednjo vrednost usmerjene napetosti pa po-
lovico manj. Kolikšni so temenska vrednost napetosti 𝒖,
delovni cikel 𝑫 = 𝑻𝟏/𝑻 (duty cycle) in oblikovni faktor 𝑭? !! ! #
Efektivna vrednost napetosti, ki jo kaže prvi voltmeter, je enaka:
 √ √
 𝑇 √
 1
 𝑈1 = 𝑈 = 𝑢2(𝑡) d𝑡= 𝑢2 𝑇1 = 𝑢 𝐷
 𝑇 ∫0 𝑇 + 0𝑇 −𝑇𝑇1
Tudi srednja vrednost usmerjene napetosti je odvisna od delovnega cikla 𝐷:
 𝑇
 |𝑢| = 1 |𝑢(𝑡)| d𝑡= 1
 𝑇 ∫0 𝑇(𝑢𝑇1) = 𝑢𝐷
Drugi voltmeter je umerjen za sinusno obliko signala in kaže:
 𝑈2 = 𝐹0 ⋅ |𝑢| = 𝐹0 ⋅ 𝑢𝐷
 𝑈
pri čemer je oblikovni faktor za sinusno obliko: 𝐹0 =
 |𝑢| = 1,111. Razmerje odčitkov napetosti je odvisno od
delovnega cikla 𝐷:
 √
 𝑈2
 = 𝐹0 ⋅ 𝑢 ⋅𝐷 = 𝐹0 𝐷
 𝑈1 𝑢√𝐷
Od tod sledi
 2
 1𝑈2
 = 0,2025
 𝐷 = (𝐹0 𝑈1 )
Temenska vrednost napetosti je enaka:
 𝑢= 𝑈1
 √𝐷 = 4,444 V
in oblikovni faktor:
 𝑈1
 𝐹= 𝑈 = 2,222
 |𝑢| = 𝐹0𝑈2
## p95
Parametri časovno spremenljivih veličin 95
94.) Pravokotno pulzno napetost 𝒖 frekvence 𝒇 = 𝟏𝟎𝐤𝐇𝐳 in širine pulza
 ! !!
 !!=?
𝑻𝐢𝐦𝐩 = 𝟒𝟎µ𝐬 merimo z voltmetrom, ki meri pravilno efektivno vre-
dnost. Koliko je temenska vrednost 𝒖 vhodne napetosti, če voltmeter
kaže 𝑼 = 𝟏𝟓𝟎𝐦𝐕 in je enosmerna komponenta napetosti blokirana?
 ! !
Na podlagi podatkov ima signal pravokotno pulzno obliko, kjer "
 "!
je perioda ponavljanja pulzov enaka 𝑇 = 1/𝑓 = 100 µs.
 $−
 !!"# ! #
Enosmerna komponenta signala, ki je blokirana, je enaka srednji vrednosti. Ker imamo v dveh intervalih periode
konstantni vrednosti 𝑢 in nič, lahko zapišemo:
 𝑇
 𝑈− = 𝑢= 1 𝑢d𝑡 = 1
 𝑇 ∫0 𝑇 (𝑢140𝑇 + 0 160𝑇) = 52𝑢
Po blokirani enosmerni komponenti imamo tudi sedaj v dveh intervalih periode konstantni vrednosti (𝑢−𝑈−) in
 √
 1
(−𝑈−). Voltmeter se odziva na efektivno vrednost signala 𝑈 = 𝑇 ∫ 𝑇 𝑢2 d𝑡, kar nam pri dani obliki signala da:
 0
 𝑈2 = 1
 𝑇 [(𝑢 − 𝑈−)2 140𝑇 + (−𝑈−)2 160𝑇]
 2 4 2 6
 = 1
 𝑇 [(𝑢− 52𝑢) 10𝑇 + (−52𝑢) 10𝑇]
 3 2 2 2 2 3
 = (5𝑢) 5 + (5𝑢) 5 = 295⋅⋅25𝑢2 + 245⋅⋅35𝑢2 = 13205𝑢2
Od tod dobimo za temensko vrednost vhodne napetosti
 √
 125
 𝑢=
 30 𝑈 = 306,19 mV
in zaokrožimo na ločljivost voltmetra: 𝑢 = 306 mV.
## p96
Parametri časovno spremenljivih veličin 96
95.) Koliko je vrednost 𝒖𝐩𝐩 (od vrha do vrha) vhodne napetosti, če !
voltmeter, ki meri pravilno efektivno vrednost, kaže 𝑼 = 𝟏𝟑𝟓𝐦𝐕 in
 ?
ima vklopljen negativni predznak? Uporabili smo izmenični vhod "
(AC – enosmerna komponenta napetosti je blokirana). Na vhodu je
pravokotna pulzna napetost 𝒖 frekvence 𝒇 = 𝟏𝐤𝐇𝐳 in širine pulza
𝑻𝐢𝐦𝐩 = 𝟎,𝟒𝐦𝐬. ! #
 $$ =
Na podlagi podatkov ima signal pravokotno pulzno obliko, kjer
 " ! !
 "#A
je perioda ponavljanja pulzov enaka 𝑇 = 1/𝑓 = 1 ms.
 ! #
 %C!'!()*+!
 $−
 "AA
Enosmerna komponenta signala, ki je blokirana, je enaka srednji vrednosti. Ker imamo v dveh intervalih periode
konstantni vrednosti negativno 𝑢min in nič, lahko zapišemo:
 𝑇
 2
 𝑈− = 𝑢 = 1 𝑢d𝑡 = 1
 𝑇 ∫0 𝑇 (𝑢min5𝑇 + 035𝑇) = 25𝑢min
Po blokirani enosmerni komponenti imamo tudi sedaj v dveh int√ervalih periode konstantni vrednosti (𝑢min −𝑈−)
 1
in (𝑈−). Voltmeter se odziva na efektivno vrednost signala 𝑈 = 𝑢2 d𝑡, kar nam pri dani obliki signala da:
 𝑇 ∫0𝑇
 𝑈2 = 1
 𝑇 [(𝑢min − 𝑈−)2 52𝑇 + (+𝑈−)2 35𝑇]
 2 2 2 3
 = 1
 𝑇 [(𝑢min − 25𝑢min) 5𝑇 + (+25𝑢min) 5𝑇]
 3 2 2 2 2 3
 min + 4 ⋅ 3 min = 30 min
 = (5𝑢min) 5 + (5𝑢min) 5 = 295⋅⋅25𝑢2 25 ⋅5𝑢2 125𝑢2
Od tod dobimo za minimalno vrednost vhodne napetosti:
 √
 125
 𝑢min = − → 𝑢min = −276 mV
 30 𝑈 = −275,57 mV
Ker je maksimalna vrednost signala nič voltov, je vrednost napetosti od vrha do vrha enaka:
 𝑢pp = 𝑢max − 𝑢min = 276 mV
## p97
Parametri časovno spremenljivih veličin 97
96.) Koliko kaže voltmeter, ki se odziva na pravilno efektivno vre-
 ! !!
 !!
dnost, če nanj priključimo pravokotno pulzno napetost 𝒖 frekvence
𝒇 = 𝟏𝟎𝟎𝐤𝐇𝐳 s širino pulza 𝑻𝐢𝐦𝐩 = 𝟔µ𝐬 in 𝒖𝐩𝐩 = 𝟐𝟎𝟎𝐦𝐕 (napetost od vrha
do vrha)? Koliko kaže, če uporabimo izmenični vhod (AC – enosmerna
 " !
komponenta napetosti je blokirana)?
Na podlagi podatkov ima signal pravokotno pulzno obliko, kjer
 " "!
je perioda ponavljanja pulzov enaka 𝑇 = 1/𝑓 = 10 µs.
 !
 $−
 !"#$ ! #
Ker imamo v dveh intervalih periode konstantni vrednosti 𝑢 in nič, lahko enačimo temensko vrednost 𝑢 = 𝑢pp =
 √
 1
200 mV. Voltmeter se odziva na efektivno vrednost signala 𝑈 = 𝑢2 d𝑡. Če imamo celoten signal na vhodu
 𝑇 ∫0𝑇
voltmetra (brez blokirane enosmerne komponente), zapišemo efektivno vrednost signala:
 𝑈2 = 1 → 𝑈 = 𝑢pp√0,6 = 154,9 mV → 155 mV
 𝑇 [(𝑢)2 160𝑇 + (0)2 140𝑇] = 0,6𝑢2
Po blokirani enosmerni komponenti imamo tudi sedaj v dveh intervalih periode konstantni vrednosti (𝑢−𝑈−) in
(−𝑈−). Blokirana enosmerna komponenta signala je enaka srednji vrednosti:
 𝑇
 𝑈− = 𝑢= 1 𝑢d𝑡 = 1
 𝑇 ∫0 𝑇 (𝑢160𝑇 + 0 140𝑇) = 53𝑢 = 120 mV
Pri dani obliki signala je efektivna vrednost izmeničnega dela signala enaka:
 𝑈2
 izm = 1
 𝑇 [(𝑢 − 𝑈−)2 160𝑇 + (−𝑈−)2 140𝑇]
 2 6 2 4
 = 1
 𝑇 [(𝑢− 35𝑢) 10𝑇 + (−53𝑢) 10𝑇]
 2 2 3 3 2 2
 = (5𝑢) 5 + (5𝑢) 5 = 245⋅⋅35𝑢2 + 295⋅⋅25𝑢2 = 13205𝑢2
 𝑈izm = 𝑢pp√0,24 = 97,98 mV → 98 mV
## p98
Parametri časovno spremenljivih veličin 98
97.) Pravokotno pulzno napetost 𝒖 frekvence 𝒇 = 𝟐𝐤𝐇𝐳 in širine pulza 𝑻𝐢𝐦𝐩 = 𝟒𝟎𝟎µ𝐬 merimo z
voltmetrom, ki meri pravilno efektivno vrednost in kaže 𝑼 = 𝟏𝟖𝟎𝐦𝐕. Koliko je temenska vre-
dnost 𝒖 vhodne napetosti? Koliko bi bila temenska vrednost napetosti 𝒖 pri istem odčitku 𝑼, če bi
voltmeter imel blokirano enosmerno komponento – vhod AC?
Na podlagi podatkov ima signal pravokotno pulzno obliko, kjer " $
 "! −
je perioda ponavljanja pulzov enaka 𝑇 = 1/𝑓 = 500 µs.
 !"#$! #
 √
 1
Voltmeter se odziva na efektivno vrednost signala 𝑈 = 𝑇∫ 𝑇𝑢2 d𝑡, kar nam pri dani obliki signala da:
 0
 𝑈2 = 1
 𝑇[(𝑢)2 45𝑇 + (0)2 15𝑇] = 45𝑢2
in od tod temensko vrednost vhodne napetosti:
 √
 5
 𝑢=
 4𝑈 = 201 mV
Pri blokirani enosmerni komponenti signala, se razmere na voltmetru spremenijo. Enosmerna komponenta je
enaka srednji vrednosti. Ker imamo v dveh intervalih periode konstantni vrednosti 𝑢 in nič, lahko zapišemo:
 𝑇
 𝑈− = 𝑢= 1 𝑢d𝑡 = 1
 𝑇 ∫0 𝑇(𝑢45𝑇 + 015𝑇) = 45𝑢
Po blokirani enosmerni komponenti imamo sedaj v dveh intervalih periode konstantni vrednosti (𝑢−𝑈−) in (−𝑈−).
Efektivna vrednost signala se pri spremenjeni obliki napetosti na vhodu spremeni:
 𝑈2 = 1
 𝑇[(𝑢 −𝑈−)2 54𝑇 + (−𝑈−)2 15𝑇]
 2 4 2 1
 = 1
 𝑇[(𝑢− 54𝑢) 5𝑇 + (−54𝑢) 5𝑇]
 1 2 4 4 2 1
 = (5𝑢) 5 + (5𝑢) 5 = 215⋅⋅45𝑢2 + 1265 ⋅15𝑢2 = 12205𝑢2
Od tod dobimo za temensko vrednost vhodne napetosti:
 √
 125
 𝑢=
 20 𝑈 = 450 mV.
## p99
Parametri časovno spremenljivih veličin 99
98.) Pravokotno pulzno napetost 𝒖 frekvence 𝒇 = 𝟐𝐤𝐇𝐳 in širine pulza 𝑻𝐢𝐦𝐩 = 𝟑𝟎𝟎µ𝐬 merimo z
voltmetrom, ki meri pravilno efektivno vrednost in kaže 𝑼 = 𝟐𝟏𝟎𝐦𝐕. Koliko je temenska vrednost
𝒖vhodne napetosti, če ima voltmeter blokirano enosmerno komponento – vhod AC?
Na podlagi podatkov ima signal pravokotno pulzno obliko, kjer
 " "!
je perioda ponavljanja pulzov enaka 𝑇 = 1/𝑓 = 500 µs.
 $−
 !"#$ ! #
 √
 1
Voltmeter se odziva na efektivno vrednost signala 𝑈 = 𝑇 ∫𝑇 𝑢2 d𝑡. Pri blokirani enosmerni komponenti signala,
 0
se signal na vhodu zamakne za enosmerno komponento, ki je enaka srednji vrednosti. Ker imamo v dveh intervalih
periode konstantni vrednosti 𝑢 in nič, lahko zapišemo:
 𝑇
 𝑈− = 𝑢= 1 𝑢d𝑡 = 1
 𝑇 ∫0 𝑇(𝑢35𝑇 + 025𝑇) = 35𝑢
Po blokirani enosmerni komponenti imamo sedaj v dveh intervalih periode konstantni vrednosti (𝑢−𝑈−) in (−𝑈−).
Efektivna vrednost signala se pri spremenjeni obliki napetosti na vhodu spremeni:
 𝑈2 = 1
 𝑇[(𝑢 −𝑈−)2 53𝑇 + (−𝑈−)2 25𝑇]
 2 3 2 2
 = 1
 𝑇[(𝑢− 53𝑢) 5𝑇 + (−53𝑢) 5𝑇]
 2 2 3 3 2 2
 = (5𝑢) 5 + (5𝑢) 5 = 245⋅⋅35𝑢2 + 295⋅⋅25𝑢2 = 13205𝑢2
Od tod dobimo za temensko vrednost vhodne napetosti:
 √
 125
 𝑢=
 30 𝑈 = 428,7 mV ≈ 429 mV.
## p100
Parametri časovno spremenljivih veličin 100
99.) Ali lahko oba nivoja prikazanega periodičnega signala (𝒖𝐳𝐠 = !$!!
𝟏𝐕, 𝒖𝐬𝐩 = 𝟎,𝟐𝟓𝐕) pomerimo z voltmetrom, tako da je dinamični "
pogrešek zanemarljiv. Dinamično obnašanje digitalnega voltme-
tra (𝑴𝑼 = ±(𝟎,𝟐%𝑼 + 𝟎,𝟏%𝑼𝐃); 𝑼𝐃 = 𝟏,𝟏𝟎𝟎𝐕) aproksimiramo s
členom prvega reda (𝑼𝐢𝐳/𝑼𝐯𝐡 = 𝟏−𝒆−𝒕/𝝉, 𝒇𝒎 = 𝟑𝟎𝟎𝐇𝐳).
 # % ! "# "&'!
Karakteristika odziva člena 1. reda na stopničasto obliko signala je:
 Δ𝑈iz
 = 1 −𝑒−𝑡/𝜏
 Δ𝑈vh
Dinamični pogrešek predstavlja razliko med izmerjeno (izhodno) vrednostjo in pravo (vhodno) vrednostjo signala.
V absolutni obliki ga zapišemo:
 𝐸din = Δ𝑈iz − Δ𝑈vh = Δ𝑈vh(1 − 𝑒−𝑡/𝜏) − Δ𝑈vh = −Δ𝑈vh𝑒−𝑡/𝜏
Ima negativni predznak in eksponentno upada v odvisnosti od časovne konstante: 𝜏 = 1/(2𝜋𝑓𝑚) = 530,5 µs. Ker
je dinamični pogrešek sistematičen, je zanemarljiv, kadar je dovolj majhen proti standardni negotovosti merilnega
rezultata: |𝐸din| ≤𝑢(𝑈)/10. Kadar je podana mejna vrednost lastnega pogreška, privzamemo enakomerno pravo-
kotno porazdelitev pogreška. V našem primeru imamo dve vrednosti signala (𝑢zg = 1 V, 𝑢sp = 0,25 V) in ustrezni
standardni negotovosti v absolutni obliki:
 𝑢(𝑢zg) = 𝑀𝑈
 √3 = √13(2 ⋅ 10−3 ⋅1,0 V + 10−3 ⋅ 1,1 V) = 1,790 × 10−3 V
 𝑢(𝑢sp) = 𝑀𝑈
 √3 = √13(2 ⋅ 10−3 ⋅0,25 V + 10−3 ⋅1,1 V) = 0,924 × 10−3 V
Pri dani obliki signala s skočno spremembo |Δ𝑈vh| = |𝑢zg−𝑢sp| = 0,75 V in pri nivoju 𝑢zg = 1 V mora biti dinamični
pogrešek manjši od |𝐸din| = |Δ𝑈vh|𝑒−𝑡/𝜏 ≤ 𝑢(𝑢zg)/10 in odzivni čas daljši od:
 𝑢(𝑢zg)
 𝑡1 ≥−𝜏 ln (
 10|Δ𝑈vh|) = −𝜏 ln(2,386 ⋅10−4) = 4,42 ms,
kar je manj od časa, ki je na razpolago 6 ms. Pri nivoju 𝑢sp = 0,25 V in dani obliki signala s stopnico signala
|Δ𝑈vh| = |𝑢zg − 𝑢sp| = 0,75 V mora biti dinamični pogrešek manjši od |𝐸din| = |Δ𝑈vh|𝑒−𝑡/𝜏 ≤𝑢(𝑢sp)/10 in odzivni
čas daljši od:
 𝑢(𝑢sp)
 𝑡2 ≥−𝜏 ln (
 10|Δ𝑈vh|) = −𝜏 ln(1,232 ⋅10−4) = 4,78 ms,
kar je več od časa, ki je na razpolago 4 ms. Dinamični pogrešek je zanemarljiv samo pri določanju zgornjega nivoja.
## p101
Parametri časovno spremenljivih veličin 101
100.) Na vhodu voltmetra, ki meri pravilno efektivno vrednost, imamo pravokotno pulzno nape-
tost 𝒖frekvence 𝒇 = 𝟒𝐤𝐇𝐳, širine pulza 𝑻𝐢𝐦𝐩 = 𝟏𝟓𝟎µ𝐬 in amplitude 𝒖 = 𝟐𝟐𝟎,𝟎𝐦𝐕. Koliko kaže, če je
uporabljen enosmerni vhod (vhod DC), in koliko, če ima blokirano enosmerno komponento (vhod
AC)? Skicirajte!
Na podlagi podatkov ima signal pravokotno pulzno obliko, kjer "
 ! "!
je perioda ponavljanja pulzov enaka 𝑇 = 1/𝑓 = 250 µs. $
 −
 D()*%C
 !"#A ! D()*!+C #
 √
 1
Voltmeter se odziva na efektivno vrednost signala 𝑈 = 𝑇∫0𝑇 𝑢2 d𝑡, kar nam pri dani obliki signala da:
 𝑈2 = 1
 𝑇[(𝑢)2 35𝑇 + (0)2 25𝑇] = 35𝑢2
in od tod določimo efektivno vrednost:
 √
 3
 𝑈=
 5𝑢 = 170,4 mV
Pri uporabi enosmernega vhoda (vhod DC) izmeri voltmeter pravilno vrednost celotnega signala (enosmerni in
izmenični del), ki je enaka izračunani:
 𝑈vhod DC = 170,4 mV
Pri blokirani enosmerni komponenti signala, se razmere na voltmetru spremenijo. Enosmerna komponenta, ki je
enaka srednji vrednosti signala, se odšteje od signala in ostane samo izmenični del. Ker imamo v dveh intervalih
periode konstantni vrednosti 𝑢 in nič, lahko zapišemo:
 𝑇
 𝑈− = 𝑢= 1 𝑢d𝑡 = 1
 𝑇 ∫0 𝑇(𝑢35𝑇 + 025𝑇) = 35𝑢
Po blokirani enosmerni komponenti imamo sedaj v dveh intervalih periode konstantni vrednosti (𝑢−𝑈−) in (−𝑈−).
Efektivna vrednost signala se pri spremenjeni obliki napetosti na vhodu spremeni:
 𝑈2 = 1
 𝑇[(𝑢 −𝑈−)2 53𝑇 + (−𝑈−)2 25𝑇]
 2 3 2 2
 = 1
 𝑇[(𝑢− 53𝑢) 5𝑇 + (−53𝑢) 5𝑇]
 2 2 3 3 2 2
 = (5𝑢) 5 + (5𝑢) 5 = 245⋅⋅35𝑢2 + 295⋅⋅25𝑢2 = 13205𝑢2
Pri blokirani enosmerni komponenti (vhod AC) kaže voltmeter manj:
 √
 30
 𝑈vhod AC =
 125𝑢 = 107,8 mV
## p102
Parametri časovno spremenljivih veličin 102
101.) Na vhodu ampermetra, ki meri pravilno efektivno vrednost, imamo pravokotno pulzno
obliko toka 𝒊 frekvence 𝒇 = 𝟐𝟎𝟎𝐇𝐳, širine pulza 𝑻𝐢𝐦𝐩 = 𝟏,𝟎𝟎𝐦𝐬 in amplitude 𝒊 = 𝟐𝟐𝟐,𝟐𝐦𝐀. Koliko
kaže, če je uporabljen izmenični vhod (vhod AC), ki ima blokirano enosmerno komponento, in
koliko, če je uporabljen enosmerni vhod (vhod DC)? Skicirajte!
Na podlagi podatkov ima signal pravokotno pulzno obliko, kjer " !
 ! "%
je perioda ponavljanja pulzov enaka 𝑇 = 1/𝑓 = 5,00 ms.
 $−
 ()*+CD
 !"#A ! ()*+!,D #
 √
 1
Ampermeter se odziva na efektivno vrednost signala 𝐼 = 𝑇 ∫0𝑇 𝑖2 d𝑡, kar nam pri dani obliki signala da:
 𝐼2 = 1
 𝑇 [(𝑖)2 15𝑇 + (0)2 45𝑇] = 15𝑖2
in od tod določimo efektivno vrednost:
 √
 1
 𝐼 =
 5𝑖 = 99,37 mA
Pri blokirani enosmerni komponenti signala, se razmere na ampermetru spremenijo. Enosmerna komponenta, ki
je enaka srednji vrednosti signala, se odšteje od signala in ostane samo izmenični del. Ker imamo v dveh intervalih
periode konstantni vrednosti 𝑖 in nič, lahko zapišemo:
 𝑇
 𝐼− = 𝑖 = 1 𝑖d𝑡 = 1
 𝑇 ∫0 𝑇 (𝑖15𝑇 + 045𝑇) = 51𝑖
Po blokirani enosmerni komponenti imamo sedaj v dveh intervalih periode konstantni vrednosti (𝑖−𝐼−) in (−𝐼−).
Efektivna vrednost signala se pri spremenjeni obliki toka na vhodu spremeni:
 𝐼2 = 1
 𝑇 [(𝑖− 𝐼−)2 51𝑇 + (−𝐼−)2 45𝑇]
 2 1 2 4
 = 1
 𝑇 [(𝑖− 15𝑖) 5𝑇 + (−51𝑖) 5𝑇]
 4 2 1 1 2 4
 = (5𝑖) 5 + (5𝑖) 5 = 1265 ⋅ 15𝑖2 + 215⋅⋅45𝑖2 = 12205𝑖2
Pri blokirani enosmerni komponenti (vhod AC) kaže ampermeter:
 √
 20
 𝐼vhod AC =
 125𝑖 = 88,9 mA
Pri uporabi enosmernega vhoda (vhod DC) izmeri ampermeter pravilno vrednost celotnega signala (enosmerni in
izmenični del), ki je enaka izračunani:
 𝐼vhod DC = 99,4 mA
## p103
Statistična obdelava izmerjenih vrednosti 103
102.) Želimo uporabiti digitalni voltmeter (𝑼𝑫 = 𝟏𝐕) in pred mer-
 𝒊 𝑼𝒊
jenjem kratko sklenemo vhodni sponki ter izmerimo deset odčit-
 1 𝟎,𝟎𝟎𝟎𝟒𝟖𝟖𝐕
kov napetosti, ki so podani v tabeli. Koliko znaša korekcija odčit- 𝟎,𝟎𝟎𝟎𝟒𝟕𝟗𝐕
 2
kov zaradi ničelnega odklona in kolikšno je efektivno število mest 3 𝟎,𝟎𝟎𝟎𝟒𝟓𝟎𝐕
prikaza (ENOD) digitalnega voltmetra? 4 𝟎,𝟎𝟎𝟎𝟒𝟗𝟗𝐕
 5 𝟎,𝟎𝟎𝟎𝟓𝟏𝟐𝐕
 6 𝟎,𝟎𝟎𝟎𝟓𝟎𝟎𝐕
 7 𝟎,𝟎𝟎𝟎𝟒𝟓𝟏𝐕
 8 𝟎,𝟎𝟎𝟎𝟒𝟖𝟓𝐕
 9 𝟎,𝟎𝟎𝟎𝟒𝟔𝟔𝐕
 10 𝟎,𝟎𝟎𝟎𝟒𝟖𝟐𝐕
Najprej se izračuna srednja vrednost izmerjenih vrednosti:
 𝑖=1 𝑈𝑖
 𝑈 = ∑10 = 0,000 481 2 V
 10
in od tod korekcija odčitkov zaradi ničelne točke, ki ima nasprotni predznak:
 𝑈kor = −𝑈 = −0,4812 mV
Nato se izračuna eksperimentalni standardni odklon po enačbi:
 √ √
 ∑10 ∑10
 𝑖=1(𝑈𝑖 − 𝑈)2 𝑖=1(𝑈𝑖 − 0,000 481 2 V)2
 𝑠= = = 20,55 𝜇𝑉
 𝑛 − 1 10 − 1
Efektivno število mest prikaza digitalnega voltmetra ENOD je enako:
 𝑈𝐷
 ENOD = log10 ( 𝑠 ) = 4,69
## p104
Statistična obdelava izmerjenih vrednosti 104
103.) Koliko je merilni rezultat s standardno negotovostjo za sedemkrat merjeno napetost 𝑼𝒙!
Standardna negotovost celotne populacije je bila ocenjena z 𝒔𝒑 = 𝟔𝟓,𝟒𝟎𝟎𝟓µ𝐕. Upoštevajte korekcijo
−𝟏𝟓µ𝐕.
 𝑼𝒙/𝐦𝐕 186,553 186,550 186,548 186,544 186,549 186,549 186,551
Srednja vrednost, kot najboljša ocena napetosti 𝑈𝑥, je:
 𝑖=1 𝑈𝑥𝑖
 𝑈𝑥 = ∑𝑛 = 186,549 14 mV
 𝑛
To vrednost moramo še korigirati s korekcijo:
 𝑈𝑥 = 𝑈𝑥 + 𝐾 = 186,549 14 mV − 15 µV = 186,534 14 mV
Standardno negotovost zaupanja aritmetični sredini sedmih vrednosti ocenimo s pomočjo standardne negotovosti
celotne populacije:
 𝑢(𝑈𝑥) = 𝑠𝑝 = 24,719 µV
 √𝑛 = 65,4√0075 µV
Merilni rezultat še zaokrožimo:
 𝑈𝑥 = 186,534 mV, 𝑢(𝑈𝑥) = 25 µV, 𝑘= 1, 𝑝= 68,3 %, 𝑛= 7
## p105
Statistična obdelava izmerjenih vrednosti 105
104.) Koliko znaša efektivno število amplitudnih stopenj in ENOD voltmetra, če na merilnem do-
segu 𝑼𝑫 = 𝟏𝐕 merimo enosmerno napetost 𝑼𝒊 = 𝟎,𝟒𝟔𝐕? Standardni odklon merjene napetosti je
𝒔(𝑼𝒊) = 𝟏𝟖µ𝐕? Kolikšna sta efektivno število amplitudnih stopenj in ENOD, če voltmetru podalj-
šamo čas meritve, tako da je rezultat povprečje 10 zaporednih meritev?
Število efektivnih amplitudnih stopenj 𝑚 je eden od načinov izražanja ločljivosti instrumenta. Odvisno je od
merilnega dosega in ne od izmerjene vrednosti in ga zapišemo:
 1 V
 𝑚= 𝑈𝐷
 𝑠(𝑈𝑖) = 18 µV = 55556
Od tod dobimo efektivno število mest prikaza ENOD:
 𝑈𝐷 1 V
 ENOD = log10(𝑚) = log10 (𝑠(𝑈𝑖)) = log10 18 µV ≐ 4,7
Če napetost povprečimo, se standardni odklon povprečnih vrednosti zmanjša za faktor √𝑛, pri čemer n predstavlja
število zaporednih meritev v vzorcu 𝑛 = 10. Posledično se poveča efektivno število amplitudnih stopenj, ki zdaj
znaša:
 √𝑛
 𝑚′ = 𝑈𝐷 = 175682
 𝑠(𝑈𝑖) = 1 V18⋅ µ√V10
Zmanjšanje za √𝑛 velja za nekorelirane meritve z enako varianco in stabilno srednjo vrednostjo; sistematični
pogreški se s povprečenjem ne zmanjšajo. Izračunamo ENOD:
 ENOD′ = log10(𝑚′) = log10(175682) ≐ 5,2
## p106
Statistična obdelava izmerjenih vrednosti 106
105.) Za koliko se poveča efektivno število mest prikaza voltmetra ENOD, če napetostni signal
povprečimo s 100 zaporednimi meritvami?
Efektivno število mest prikaza, ENOD, je defnirano z enačbo:
 𝑈𝐷
 ENOD = log10 (𝑠(𝑢))
Šum predstavlja standardni odklon napetosti, 𝑠(𝑢).
Če signal povprečimo s 100 zaporednimi meritvami, se standardni odklon napetosti-šuma zmanjša za √100 = 10.
ENOD se tako poveča za:
 √
 𝑈𝐷 𝑈𝐷
 100 = 1
 Δ(ENOD) = log10
 𝑠(𝑢)/√100 −log10 𝑠(𝑢) = log10
Zmanjšanje za √𝑛 velja za nekorelirane meritve z enako varianco in stabilno srednjo vrednostjo; sistematični
pogreški se s povprečenjem ne zmanjšajo.
## p107
Statistična obdelava izmerjenih vrednosti 107
106.) Koliko meritev mora narediti voltmeter, da bi se z njihovim povprečenjem povečalo efek-
tivno število mest prikaza voltmetra z 𝐄𝐍𝐎𝐃𝟏 = 𝟒,𝟓 na 𝐄𝐍𝐎𝐃𝟐 = 𝟔,𝟎?
Efektivno število mest prikaza, ENOD, je defnirano z enačbo:
 𝑈𝐷
 ENOD = log10 (𝑠(𝑢))
Šum predstavlja standardni odklon napetosti, 𝑠(𝑢).
Če signal povprečimo z 𝑛 zaporednimi meritvami, se standardni odklon napetosti-šuma zmanjša za √𝑛. V našem
primeru se poveča efektivno število mest prikaza voltmetra Δ(ENOD) za 1,5:
 𝑈𝐷 𝑈𝐷
 Δ(ENOD) = ENOD2 −ENOD1 = log10
 𝑠(𝑢)/√𝑛 − log10𝑠(𝑢) = 1,5
Zmanjšanje za √𝑛 velja za nekorelirane meritve z enako varianco in stabilno srednjo vrednostjo; sistematični
pogreški se s povprečenjem ne zmanjšajo. Za to povečanje je potrebno 1000 meritev:
 𝑈𝐷 𝑈𝐷
 √𝑛 = 1,5 → 𝑛= 103
 log10
 𝑠(𝑢)/√𝑛 −log10 𝑠(𝑢) = log10
## p108
Statistična obdelava izmerjenih vrednosti 108
107.) Koliko meritev mora narediti voltmeter, da bi se z njihovim povprečenjem povečalo efek-
tivno število mest prikaza voltmetra ENOD za eno mesto, če na merilnem dosegu 𝑼𝑫 = 𝟏𝐕 merimo
enosmerno napetost 𝑼𝒊 = 𝟎,𝟔𝟒𝐕? Standardni odklon merjene napetosti je 𝒔(𝑼𝒊) = 𝟏𝟖µ𝐕? Koliko sta
efektivno število amplitudnih stopenj in ENOD pri eni meritvi?
Število efektivnih amplitudnih stopenj 𝑚 je eden od načinov izražanja ločljivosti instrumenta. Odvisno je od
merilnega dosega in ne od izmerjene vrednosti in ga zapišemo:
 1 V
 𝑚= 𝑈𝐷
 𝑠(𝑈𝑖) = 18 µV = 55556
Od tod dobimo efektivno število mest prikaza ENOD:
 𝑈𝐷 1 V
 ENOD = log10(𝑚) = log10 (𝑠(𝑈𝑖)) = log10 18 µV ≐ 4,7
Če želimo povečati število mest prikaza za eno 4,7 → 5,7 (Δ(ENOD) = ENOD2−ENOD1 = 1) moramo pod enakimi
pogoji opraviti 𝑛 meritev, ker se standardni odklon povprečnih vrednosti zmanjša za faktor √𝑛:
 𝑈𝐷 𝑈𝐷
 Δ(ENOD) = ENOD2 −ENOD1 = log10
 𝑠(𝑢)/√𝑛 −log10 𝑠(𝑢) = 1
Za to povečanje je potrebno 100 meritev:
 𝑈𝐷 𝑈𝐷
 √𝑛 = 1 → 𝑛= 102
 log10
 𝑠(𝑢)/√𝑛 −log10 𝑠(𝑢) = log10
Zmanjšanje za √𝑛 velja za nekorelirane meritve z enako varianco in stabilno srednjo vrednostjo; sistematični
pogreški se s povprečenjem ne zmanjšajo.
## p109
Statistična obdelava izmerjenih vrednosti 109
108.) Koliko je ocenjeno efektivno število amplitudnih stopenj pri
 𝒊 𝑼𝒊
merjenju napetosti z digitalnim voltmetrom (𝑼𝑫 = 𝟏𝐕), če smo
 1 𝟎,𝟗𝟎𝟎𝟒𝟖𝟖𝐕
osemkrat pomerili priključeno napetost (podano v tabeli)? Volt- 𝟎,𝟗𝟎𝟎𝟒𝟕𝟗𝐕
 2
meter ima efektivno število mest prikaza 𝐄𝐍𝐎𝐃 = 𝟓,𝟓. Korekcija 3 𝟎,𝟗𝟎𝟎𝟒𝟓𝟎𝐕
 4 𝟎,𝟗𝟎𝟎𝟒𝟗𝟗𝐕
njegove ničelne točke je 𝑼𝐤𝐨𝐫. = −𝟎,𝟒𝟖𝟏𝐦𝐕.
 5 𝟎,𝟗𝟎𝟎𝟓𝟏𝟐𝐕
 𝑼𝑫 6 𝟎,𝟗𝟎𝟎𝟓𝟎𝟎𝐕
 𝐄𝐍𝐎𝐃 = 𝐥𝐨𝐠𝟏𝟎 ( 𝒔 ) 7 𝟎,𝟗𝟎𝟎𝟒𝟓𝟏𝐕
 8 𝟎,𝟗𝟎𝟎𝟒𝟖𝟓𝐕
Najprej izračunamo srednjo vrednost izmerjenih vrednosti:
 𝑖=1 𝑈𝑖
 𝑈 = ∑8 = 0,900 483 V
 8
in nato še eksperimentalni standardni odklon po enačbi:
 √ √
 ∑8𝑖=1(𝑈𝑖 − 𝑈)2 ∑8𝑖=1(𝑈𝑖 − 0,900 483 V)2
 𝑠0 = = = 22,5 µV
 𝑛−1 7
Dobljeni rezultat moramo še korigirati za lastni prispevek ničelne točke voltmetra:
 𝑈V,kor = 𝑈 + 𝑢kor = 0,900 483 V − 0,000 481 V = 0,900 002 V
Prispevek naključnega dela ničelne točke izračunamo iz efektivnega števila mest prikaza voltmetra:
 𝑈𝐷
 → 𝑠kor = 𝑈𝐷
 ENOD = log10 ( 𝑠 ) 105,5 = 3,16 µV
Skupno porazdelitev naključnega pogreška korigiranega rezultata nam da konvolucija porazdelitev obeh meritev
in je skupni standardni odklon enak:
 √
 𝑠sk ≐ 𝑠2
 0 + 𝑠k2or = 22,72 µV
Sedaj izračunamo še efektivno število amplitudnih stopenj:
 𝑚1 = 𝑈V,kor = 39,61 ⋅ 103
 𝑠sk
## p110
Statistična obdelava izmerjenih vrednosti 110
109.) Ocenite standardni odklon populacije, če razpolagamo s tremi vzorci merilnih rezultatov
zmerjenimi z enako merilno opremo! Kasneje opravimo s to opremo meritve pod enakimi po-
goji. Koliko meritev moramo opraviti, da bo razširjena negotovost (𝒌 = 𝟐) dvakrat manjša kot
standardni odklonu populacije? Upoštevamo samo prispevke negotovosti tipa A.
 𝒔𝟏= 𝟎,𝟖𝟗𝟕𝐦𝐕, 𝒏𝟏 = 𝟏𝟖𝟎; 𝒔𝟐= 𝟏,𝟎𝟐𝟑𝐦𝐕, 𝒏𝟐 = 𝟐𝟓𝟎; 𝒔𝟑 = 𝟎,𝟗𝟖𝟕𝐦𝐕, 𝒏𝟑 = 𝟐𝟏𝟎;
Ocenjeni standardni odklon populacije ovrednotimo s posameznimi eksperimentalnimi standardnimi odkloni in
prostostnimi stopnjami 𝜈𝑖 = 𝑛𝑖− 1 (r = 3):
 √
 (𝑛1 − 1)𝑠12 + (𝑛2 −1)𝑠2 + (𝑛3 − 1)𝑠32
 𝑠𝑝=
 𝑛1 + 𝑛2 + 𝑛3 − 𝑟
 √
 𝜈1𝑠12 + 𝜈2𝑠2 + 𝜈3𝑠32
 =
 𝜈1 + 𝜈2 + 𝜈3
 √
 179(0,897 mV)2 + 249(1,023 mV)2 + 209(0,987 mV)2
 = = 0,977 mV
 179 + 249 + 209
Kadar ponavljamo meritve pod enakimi pogoji merjenja, ocenimo standardno negotovost vrednotenja negotovosti
tipa A s pomočjo standardnega odklona populacije in korena iz števila meritev:
 𝑢𝐴= 𝑠𝑝
 √𝑛
Če izenačimo razširjeno negotovost 𝑈 = 𝑘𝑢𝐴 s polovico standardnega odklona populacije
 𝑈= 𝑘𝑢𝐴 = 𝑘 𝑠𝑝
 √𝑛 = 𝑠2𝑝 ,
lahko določimo potrebno število meritev:
 √𝑛= 2𝑘 ⇒ 𝑛 = 42 = 16
## p111
Statistična obdelava izmerjenih vrednosti 111
110.) Želimo uporabiti digitalni voltmeter na merilnem dosegu
 𝒊 𝑼𝒊
𝑼𝑫 = 𝟏𝐕. Koliko znaša efektivno število amplitudnih stopenj in
 1 𝟎,𝟔𝟒𝟎𝟒𝟖𝟖𝐕
ENOD voltmetra, če merimo enosmerno napetost 𝑼𝒊 = 𝟎,𝟔𝟒𝐕 in iz- 𝟎,𝟔𝟒𝟎𝟒𝟕𝟗𝐕
 2
merimo deset odčitkov napetosti (𝒏𝟏 = 𝟏𝟎), ki so podani v tabeli? Za 3 𝟎,𝟔𝟒𝟎𝟒𝟓𝟎𝐕
koliko se poveča efektivno število amplitudnih stopenj in ENOD, če 4 𝟎,𝟔𝟒𝟎𝟒𝟗𝟗𝐕
 5 𝟎,𝟔𝟒𝟎𝟓𝟏𝟐𝐕
bi bil rezultat povprečje 𝒏𝟐 = 𝟗𝟎 zaporednih meritev?
 6 𝟎,𝟔𝟒𝟎𝟓𝟎𝟎𝐕
 7 𝟎,𝟔𝟒𝟎𝟒𝟓𝟏𝐕
 8 𝟎,𝟔𝟒𝟎𝟒𝟖𝟓𝐕
 9 𝟎,𝟔𝟒𝟎𝟒𝟔𝟔𝐕
 10 𝟎,𝟔𝟒𝟎𝟒𝟖𝟐𝐕
Število efektivnih amplitudnih stopenj 𝑚 je eden od načinov izražanja ločljivosti instrumenta. Odvisno je od
merilnega dosega in ne od izmerjene vrednosti 𝑚 = 𝑈𝐷/𝑠(𝑈𝑖) = 1 V/𝑠(𝑈𝑖).
Če upoštevamo stresanje rezultatov merjenja dane napetosti kot šumni prispevek, izračunamo najprej srednjo
vrednost:
 𝑖=1 𝑈𝑖
 𝑈 = ∑10 = 0,640 481 2 V
 10
in nato še eksperimentalni standardni odklon za 𝑛1 = 10 meritev po enačbi:
 √ √
 ∑10 ∑10
 𝑖=1(𝑈𝑖 − 𝑈)2 𝑖=1(𝑈𝑖 − 0,640 481 2 V)2
 = = 20,55 µV
 𝑠𝑛1(𝑈𝑖) =
 𝑛1 −1 9
Sedaj izračunamo število efektivnih amplitudnih stopenj voltmetra 𝑚1 pri 𝑛1 = 10 meritvah:
 𝑈𝐷 1 V
 𝑚1 =
 𝑠𝑛1(𝑈𝑖) = 𝑠𝑛1(𝑈𝑖) = 48662
in efektivno število mest prikaza ENOD:
 𝑈𝐷
 ENOD1 = log10(𝑚1) = log10 (
 𝑠𝑛1(𝑈𝑖)) ≐ 4,68
Če bi uporabili več zaporednih meritev 𝑛2, bi se standardni odklon povprečnih vrednosti zmanjšal za faktor:
 √
 𝑠𝑛2(𝑈𝑖) √𝑛1 10
 𝑠𝑛1(𝑈𝑖) = 𝑠𝑝 , 𝑠𝑛2(𝑈𝑖) = 𝑠𝑝 , =
 √𝑛1 √𝑛2 𝑠𝑛1(𝑈𝑖) = √𝑛2 90 = 13
Posledično se za toliko poveča efektivno število amplitudnih stopenj, ki znaša:
 √𝑛2
 𝑚2 = 𝑚1 = 3𝑚1 = 145986
 𝑛1
in ENOD:
 ENOD2 = log10(𝑚2) = log10(145986) ≐ 5,16
## p112
Statistična obdelava izmerjenih vrednosti 112
111.) Koliko je standardna merilna negotovost vrednotenja tipa A
 𝒊 𝑼𝒊
pri merjenju napetosti z digitalnim voltmetrom (𝑼𝑫 = 𝟏𝐕), če smo
 1 𝟎,𝟕𝟖𝟎𝟓𝟎𝟎𝐕
osemkrat pomerili priključeno napetost (podano v tabeli)? Volt- 𝟎,𝟕𝟖𝟎𝟒𝟓𝟏𝐕
 2
meter ima efektivno število mest prikaza 𝐄𝐍𝐎𝐃 = 𝟓,𝟕 in korekcija 3 𝟎,𝟕𝟖𝟎𝟒𝟖𝟓𝐕
 4 𝟎,𝟕𝟖𝟎𝟒𝟖𝟖𝐕
ničelne točke je 𝑼𝐤𝐨𝐫. = −𝟎,𝟒𝟏𝟖𝐦𝐕.
 5 𝟎,𝟕𝟖𝟎𝟒𝟕𝟗𝐕
 𝑼𝑫 6 𝟎,𝟕𝟖𝟎𝟒𝟓𝟎𝐕
 𝐄𝐍𝐎𝐃 = 𝐥𝐨𝐠𝟏𝟎 ( 𝒔 ) 7 𝟎,𝟕𝟖𝟎𝟒𝟗𝟗𝐕
 8 𝟎,𝟕𝟖𝟎𝟓𝟏𝟐𝐕
Najprej izračunamo srednjo vrednost izmerjenih vrednosti:
 𝑖=1 𝑈𝑖
 𝑈 = ∑8 = 0,780 483 V
 8
in nato še eksperimentalni standardni odklon po enačbi:
 √ √
 ∑8𝑖=1(𝑈𝑖 − 𝑈)2 ∑8𝑖=1(𝑈𝑖 − 0,780 483 V)2
 𝑠0 = = = 22,5 µV
 𝑛−1 7
Dobljeni rezultat moramo še korigirati za lastni prispevek ničelne točke voltmetra:
 𝑈V,kor = 𝑈 + 𝑢kor = 0,780 483 V − 0,000 418 V = 0,780 065 V
Prispevek naključnega dela ničelne točke izračunamo iz efektivnega števila mest prikaza voltmetra:
 𝑈𝐷
 → 𝑠kor = 𝑈𝐷
 ENOD = log10 ( 𝑠 ) 105,7 = 2,00 µV
Skupno porazdelitev naključnega pogreška korigiranega rezultata nam da konvolucija porazdelitev obeh meritev
 √
 𝑠sk ≐ 𝑠2
 0 + 𝑠k2or = 22,59 µV
Ker prevladuje standardna negotovost zaradi povprečenja osmih meritev, ta določa standardno merilno negotovost
vrednotenja tipa A za merjenje napetosti, ki jo še zaokrožimo:
 𝑢𝐴(𝑈) = 𝑠sk ≐ 7,986 µV → 8,0 µV
 √𝑛 = 22,√598µV
## p113
Statistična obdelava izmerjenih vrednosti 113
112.) Koliko je ocenjeno efektivno število amplitudnih stopenj pri
 𝒊 𝑼𝒊
merjenju napetosti z digitalnim voltmetrom, če smo osemkrat po-
 1 𝟎,𝟓𝟔𝟎𝟒𝟖𝟖𝐕
merili priključeno napetost (podano v tabeli)? Voltmeter ima efek- 𝟎,𝟓𝟔𝟎𝟒𝟕𝟗𝐕
 2
tivno število mest prikaza 𝐄𝐍𝐎𝐃 = 𝟓,𝟓 (𝑼𝑫 = 𝟏𝐕) in korekcija ni- 3 𝟎,𝟓𝟔𝟎𝟒𝟓𝟎𝐕
 4 𝟎,𝟓𝟔𝟎𝟒𝟗𝟗𝐕
čelne točke je 𝑼𝐤𝐨𝐫. = −𝟎,𝟕𝟏𝟔𝐦𝐕.
 5 𝟎,𝟓𝟔𝟎𝟓𝟏𝟐𝐕
 𝑼𝑫 6 𝟎,𝟓𝟔𝟎𝟓𝟎𝟎𝐕
 𝐄𝐍𝐎𝐃 = 𝐥𝐨𝐠𝟏𝟎 ( 𝒔 ) 7 𝟎,𝟓𝟔𝟎𝟒𝟓𝟏𝐕
 8 𝟎,𝟓𝟔𝟎𝟒𝟖𝟓𝐕
Najprej izračunamo srednjo vrednost izmerjenih vrednosti:
 𝑖=1 𝑈𝑖
 𝑈 = ∑8 = 0,560 483 V
 8
in nato še eksperimentalni standardni odklon po enačbi:
 √ √
 ∑8𝑖=1(𝑈𝑖 − 𝑈)2 ∑8𝑖=1(𝑈𝑖 − 0,560 483 V)2
 𝑠0 = = = 22,5 µV
 𝑛−1 7
Dobljeni rezultat moramo še korigirati za lastni prispevek ničelne točke voltmetra:
 𝑈V,kor = 𝑈 + 𝑢kor = 0,560 483 V − 0,000 716 V = 0,559 767 V
Prispevek naključnega dela ničelne točke izračunamo iz efektivnega števila mest prikaza voltmetra:
 𝑈𝐷
 → 𝑠kor = 𝑈𝐷
 ENOD = log10 ( 𝑠 ) 105,5 = 3,16 µV
Skupno porazdelitev naključnega pogreška korigiranega rezultata nam da konvolucija porazdelitev obeh meritev
in je skupni standardni odklon enak:
 √
 𝑠sk ≐ 𝑠2
 0 + 𝑠k2or = 22,72 µV
Sedaj izračunamo še efektivno število amplitudnih stopenj:
 𝑚1 = 𝑈V,kor = 24,637 ⋅ 103
 𝑠sk
## p114
Statistična obdelava izmerjenih vrednosti 114
113.) Za določeno merilno opremo razpolagamo s štirimi vzorci merilnih rezultatov:
 𝒔𝟏 = 𝟏,𝟎𝟒𝟓𝐦𝐕, 𝒏𝟏 = 𝟐𝟏𝟎; 𝒔𝟑= 𝟏,𝟎𝟐𝟑𝐦𝐕, 𝒏𝟑 = 𝟐𝟒𝟎;
 𝒔𝟐 = 𝟎,𝟗𝟖𝟕𝐦𝐕, 𝒏𝟐 = 𝟐𝟕𝟎; 𝒔𝟒= 𝟎,𝟖𝟗𝟕𝐦𝐕, 𝒏𝟒 = 𝟑𝟎𝟎;
Ocenite standardni odklon populacije! Kasneje opravimo s to opremo meritve pod enakimi po-
goji. Koliko meritev naj bo, da bo razširjena negotovost (𝒌 = 𝟐) enaka standardnemu odklonu
populacije?
Ocenjeni standardni odklon populacije ovrednotimo s posameznimi eksperimentalnimi standardnimi odkloni in
prostostnimi stopnjami 𝜈𝑖 = 𝑛𝑖− 1 (r=4):
 √
 (𝑛1 − 1)𝑠12 + (𝑛2 −1)𝑠2 + (𝑛3 − 1)𝑠32 + (𝑛4 −1)𝑠42
 𝑠𝑝=
 𝑛1 + 𝑛2 + 𝑛3 + 𝑛4 − 𝑟
 √
 𝜈1𝑠12 + 𝜈2𝑠2 + 𝜈3𝑠32 + 𝜈4𝑠42
 =
 𝜈1 + 𝜈2 + 𝜈3 + 𝜈4
 √
 209(1,045 mV)2 + 269(0,987 mV)2 + 239(1,023 mV)2 + 299(0,897 mV)2
 = = 0,983 mV
 209 + 269 + 239 + 299
Kadar ponavljamo meritve pod enakimi pogoji merjenja, ocenimo standardno negotovost vrednotenja negotovosti
tipa A s pomočjo standardnega odklona populacije in korena iz števila meritev:
 𝑢𝐴= 𝑠𝑝
 √𝑛
Če izenačimo razširjeno negotovost 𝑈 = 𝑘𝑢𝐴 s standardnim odklonu populacije
 𝑈 = 𝑘𝑢𝐴 = 𝑘𝑠𝑝
 √𝑛 = 𝑠𝑝,
lahko določimo potrebno število meritev:
 √𝑛 = 𝑘 ⇒ 𝑛= 𝑘2 = 4
## p115
Merilne metode 115
114.) Z voltmetrom merimo šibko enosmerno napetost (napetost termočlena) in po 10 ponovljenih
meritvah dobimo povprečno napetost 𝟓𝟏,𝟑𝟒𝐦𝐕 s standardnim odklonom 𝟎,𝟏𝟐𝐦𝐕. Isto napetost
pomerimo s kompenzacijskim vezjem in po 10 meritvah dobimo 𝟓𝟏,𝟓𝟗𝐦𝐕 s standardnim odklonom
meritev 𝟎,𝟐𝟖𝐦𝐕. Vsako od obeh meritev ustrezno označite z eno od naslednjih oznak: bolj natančna
ali bolj pravilna od obeh. Oznako utemeljite ter skicirajte merilno vezje za oba primera! Kdaj bi
bila meritev točna?
Prva meritev – merjenje z voltmetrom (odklonska metoda):
 "#$%&'(#)! !"#$!
 !!
 ""#$ ! ""
 !
Meritev je bolj natančna, ker ima manjši standardni odklon in se zato izmerjene vrednosti pridobljene s pono-
vljenimi meritvami bolj medsebojno ujemajo.
Meritev ni bolj pravilna, saj je nižje izmerjena napetost kot pri drugi meritvi posledica padca napetosti na notranji
upornosti (termočlena), do katerega pride zaradi priključitve voltmetra z relativno nizko notranjo upornostjo.
Druga meritev – kompenzacijska metoda – napetost izmerimo posredno preko merjenja toka in etalonskega upora:
 !#
 "#$%&'(#)! "%&' "#
 ! "
 #%&' # % ! " !
 A ##
Meritev ni bolj natančna, saj ima večji raztros vrednosti oz. standardni odklon; večji raztros je verjetno povezan
s povezovanjem žic, ki v tem primeru ne morejo biti prepletene in je tako večji šum.
Meritev je bolj pravilna, saj pri kompenzacijski metodi vir precej manj obremenimo in zato pride do manjšega
padca napetosti na notranji upornosti in s tem pomerimo tudi višjo, bolj pravilno napetost.
Meritev je točna, kadar je natančna in pravilna. To bi bilo v primeru, če bi npr. pri drugi meritvi uspeli zmanjšati
raztros (pazljivost pri uporabi vodnikov ipd.).
## p116
Merilne metode 116
115.) Kakšno ločljivost 𝑸𝑼 bi moral imeti voltmeter (𝑼𝑫 = 𝟏 𝐕, 𝑴𝑼 = ± (𝟎,𝟎𝟐 %𝑼𝒊 + 𝟎,𝟎𝟏 %𝑼𝑫)), s
katerim želimo meriti razmerje dveh uporov 𝒓𝒙 = 𝑹𝟏/𝑹𝟐 ≈ 𝟏,𝟎𝟏 z napetostno primerjalno metodo,
da bi bila skupna negotovost manjša od 𝒘𝒄(𝒓𝒙) ≤ 𝟏𝟎−𝟒. Razmerje določamo s primerjavo padcev
napetosti na obeh uporih, pri čemer zagotovimo, da sta napetosti večji od polovice 𝑼𝑫. Vpliva
stabilnosti tokovnega vira in notranje upornosti voltmetra sta zanemarljiva. Skicirajte merilno
vezje.
Pri napetostno primerjalni metodi merimo napetost najprej na uporu 𝑅1 in !
nato na drugem 𝑅2. Ker v obeh primerih teče skozi njiju enak tok (stabi- "#
len tokovni vir) in ker je notranja upornost voltmetra zanemarljivo velika,
 !! "
lahko zapišemo:
 "$ !
 𝑅1
 𝐼𝑝 = 𝑈1 = 𝑈2 → = 𝑈1 = 𝑟𝑥
 𝑅1 𝑅2 𝑅2 𝑈2
Uporovno razmerje 𝑟𝑥 torej znaša: 𝑟𝑥 = 𝑈1
 𝑈2 ≈ 1,01
Uporovno razmerje torej izračunamo iz dveh napetosti, zato izračunamo standardno negotovost 𝑤 (𝑟𝑥) iz naslednje
enačbe:
 √
 2 2
 𝑢(𝑈1) 𝑢(𝑈2)
 𝑤𝑐(𝑟𝑥) = 𝑢(𝑟𝑥) =
 [ ] + [ ]
 𝑟𝑥 𝑈1 𝑈2
Ker se napetosti razlikujeta za 1 % in se voltmeter dvakrat enako moti, lahko lastni pogrešek voltmetra v kvocientu
zanemarimo in nam ostaneta le dva pogreška odčitavanja. Tako dobimo:
 √
 2 2
 𝑢(𝑈1)𝑞 𝑢(𝑈2)𝑞 √ √
 𝑤𝑐(𝑟𝑥) = ≈ 2𝑢(𝑈)𝑞 = 2Δ(𝑈)𝑞
 [ 𝑈1 ] + [ 𝑈2 ] 𝑈 𝑈2√3 ≤ 10−4
pri čemer 𝑢(𝑈1)𝑞 in 𝑢(𝑈2)𝑞 pomenita negotovosti zaradi ločljivost voltmetra 𝑄𝑈, ki je v obeh primerih enaka (isti
voltmeter). Za vrednotenje standardne negotovosti ločljivosti predpostavimo pravokotno porazdelitev:
 𝑢(𝑈)𝑞 = Δ(𝑈)𝑞 = 𝑄𝑈
 2√3 2√3
Iz obeh zgornjih enačb dobimo
 𝑄𝑈√2
 2√3𝑈 = 10−4
Ker je vrednost napetosti najmanj polovico merilnega dosega 𝑈 ≥ 0,5 V, določimo ločljivost in jo zaokrožimo
navzdol na prvo desetiško vrednost:
 𝑄𝑈 ≤ 10−4√6 ⋅ 0,5 V = 0,122 mV → 𝑄𝑈 = 0,1 mV
## p117
Merilne metode 117
116.) Skicirajte vezje za diferenčno metodo. Dokažite, da je relativni doprinos negotovosti voltme-
tra, ki meri le majhno razliko med neznano in referenčno napetostjo, k negotovosti napetosti 𝑼𝒙
zanemarljiv. Določite utež prispevka negotovosti voltmetra!
Diferenčno metodo uporabljamo, kadar nas zanima le spremeba fzikalne ! ∆!
 #
veličine.
 + !
 !" !"
Razlike med neznano vrednostjo in referenčno vrednostjo ni potrebno meriti zelo točno, kadar je razlika majhna!
Če je napetostna razlika Δ𝑈 = 𝑈𝑉 majhna, lahko izenačimo 𝑈𝑥 in 𝑈𝑟:
 𝑈𝑥 = 𝑈𝑟 + 𝑈𝑉 ≈ 𝑈𝑟
Standardna negotovost napetosti 𝑈𝑥 je enaka:
 √
 2 2 √
 𝜕𝑈𝑥 𝜕𝑈𝑥
 𝑢(𝑈𝑥) = = (𝑢(𝑈𝑟))2 + (𝑢(𝑈𝑉))2
 (𝜕𝑈𝑟 𝑢(𝑈𝑟)) + (𝜕𝑈𝑉 𝑢(𝑈𝑉))
in v relativni obliki:
 √ √
 2 2 2
 𝑢(𝑈𝑟) 𝑈𝑉 𝑢(𝑈𝑉) 𝑈𝑉
 𝑤(𝑈𝑥) = 𝑢(𝑈𝑥) ≈ = 𝑤2 (𝑈𝑉)
 ( ) + ( ) 𝑤2 (𝑈𝑟) + (
 𝑈𝑥 𝑈𝑟 𝑈𝑟 𝑈𝑉 𝑈𝑟 )
 √
 2
 𝑈𝑉
 𝑤(𝑈𝑥) ≈ 𝑤2 (𝑈𝑉) ⇒ 𝑤(𝑈𝑥) → 𝑤(𝑈𝑟)
 𝑤2 (𝑈𝑟) + (𝑈𝑥 ) 𝑈𝑉/𝑈𝑥→0
Utež prispevka negotovosti voltmetra je enaka 𝑈𝑉/𝑈𝑥.
## p118
Merilne metode 118
117.) Kako se spremeni standardna merilna negotovost pri mer-
jenju dveh uporov 𝑹𝟏 ≈ 𝟗𝟗𝟓𝟎𝛀 oziroma 𝑹𝟐 ≈ 𝟏𝟎𝟓𝟎𝟎𝛀 po tokovni
primerjalni metodi? V vezju, ki ga napajamo z idealnim napeto-
stnim virom, uporabimo ampermeter 𝑴𝑰 = ± (𝟎,𝟏 %𝑰 + 𝟎,𝟏 %𝑰𝑫),
𝑰≈ 𝑰𝑫 = 𝟐𝐦𝐀, z ločljivostjo 𝚫𝑰𝒒 = 𝟏𝝁𝐀 in uporovni etalon
𝑹𝑵 = 𝟏𝟎,𝟎𝟎𝟎(𝟏 ± 𝟏𝟎−𝟒) 𝐤𝛀. Za vrednotenje uporabimo poeno-
stavljen izraz 𝑹𝒙 = 𝑹𝑵𝑰𝑵/𝑰𝒙.
Primerjanje je tem bolj točno, čim bliže relativno sta si merjeni 𝑅𝑥 in referenčni upor 𝑅𝑁.
 𝑅1 ≈ 9950 Ω ∶ 𝛿1 = 𝑅1 − 𝑅𝑁 = −0,5 %
 𝑅𝑁
 𝑅2 ≈ 10500 Ω ∶ 𝛿2 = 𝑅2 − 𝑅𝑁 = 5 %
 𝑅𝑁
V prvem primeru je skupna standardna negotovost poenostavljenega izraza 𝑅𝑥 = 𝑅𝑁 ⋅𝐼𝑁/𝐼𝑥, kadar sta si upora
dovolj blizu (|𝛿| < 1 %) in se odčitka 𝐼𝑁in 𝐼𝑥in tudi pogrešeka ampermetra 𝐸 (𝐼𝑁) ≈ 𝐸(𝐼𝑥) malo razlikujeta, enaka:
 √ √
 2 2 2
 𝑢(𝐼𝑥)𝑞 𝑚𝑅𝑁 Δ𝐼𝑞 1
 =
 𝑤𝑅1 = = 2,12 ⋅10−4 → 𝑤𝑅1 = 2,2 ⋅10−4
 𝑤2 (𝑅𝑁) + 2 ( 𝐼𝑥 ) ( √3 ) + 2 (2√3 𝐼𝐷)
kjer nastopa poleg negotovosti referenčnega upora 𝑤(𝑅𝑁) = 𝑚𝑅𝑁/√3 še dvakrat pogrešek negotovosti odčitka,
ki še preostane 𝑢 (𝐼𝑥)𝑞= Δ𝐼𝑞/ (2√3), ker smo tok dvakrat odčitali.
V drugem primeru sta si upora 𝑅2 in 𝑅𝑁 bolj narazen in s tem dobimo tudi različna pogreška 𝐸(𝐼𝑁) ≠ 𝐸(𝐼𝑥), ki ju
v kvocientu ne moremo izločiti. Upoštevati moramo točnost instrumenta 𝑀𝐼 = ± (0,1 %𝐼 + 0,1 %𝐼𝐷) in to pri obeh
odčitkih:
 √
 √ 2 2
 10−4 0,001 + 0,001 ⋅𝐼𝐷/2 mA
 𝑤2
 𝑤𝑅2 = 𝑅𝑁+ 𝑤𝐼2𝑁 + 𝑤𝐼2𝑥≈ = 1,64 ⋅10−3 → 𝑤𝑅2 = 1,7 ⋅ 10−3
 ( √3 ) + 2 ( √3 )
V drugem primeru je negotovost večja. Pri primerjalnih metodah zmanjšamo negotovost le, če sta primerjana
upora blizu skupaj |𝛿| < 1 %.
## p119
Merilne metode 119
118.) Z voltmetrom merimo napetost baterije in po 100 ponovljenih meritvah dobimo povprečno
napetost 𝟏,𝟏𝟑𝟒𝟔𝐕 s standardnim odklonom 𝟏,𝟐𝐦𝐕. Isto napetost pomerimo s kompenzacijskim
vezjem in zopet po 100 meritvah dobimo 𝟏,𝟐𝟗𝟑𝟕𝐕 s standardnim odklonom meritev 𝟏,𝟗𝐦𝐕. Vsako
od obeh meritev ustrezno označite z eno od naslednjih oznak: bolj pravilna ali bolj natančna od
obeh. Oznako utemeljite ter skicirajte merilno vezje za oba primera! Kdaj bi bila meritev točna?
Prva meritev – merjenje z voltmetrom (odklonska metoda):
 "#$%&'(#! !"#$!
 !!
 ""#$ ! "" !
Meritev ni bolj pravilna, saj je nižje izmerjena napetost kot pri drugi meritvi posledica padca napetosti na notranji
upornosti (baterije), do katerega pride zaradi priključitve voltmetra z relativno nizko notranjo upornostjo.
Meritev je bolj natančna, ker ima manjši standardni odklon in se zato izmerjene vrednosti pridobljene s pono-
vljenimi meritvami bolj medsebojno ujemajo.
Druga meritev – kompenzacijska metoda – napetost izmerimo posredno preko merjenja toka in etalonskega upora:
 !#
 "#$%&'(#! "%&' "
 #
 ! "
 #%&' # % ! " ! #
 A #
Meritev je bolj pravilna, saj pri kompenzacijski metodi vir precej manj obremenimo in zato pride do manjšega
padca napetosti na notranji upornosti in s tem pomerimo tudi višjo, bolj pravilno napetost.
Meritev ni bolj natančna, saj ima večji raztros vrednosti oz. standardni odklon; večji raztros je verjetno povezan
s povezovanjem žic, ki v tem primeru ne morejo biti prepletene in je tako večji šum.
Meritev je točna, kadar je natančna in pravilna. To bi bilo v primeru, če bi npr. pri drugi meritvi uspeli zmanjšati
raztros (pazljivost pri uporabi vodnikov ipd.)
## p120
Merilne metode 120
119.) Podajte merilni rezultat za upornost 𝑹𝒙 ≈ 𝟐𝐤𝛀, ki smo jo !
 % !
merili z napetostno primerjalno metodo. Izmerjene vrednosti
 "A
so naslednje:
 ! "! & !
𝑼𝑵 = 𝟗,𝟏𝟐𝟒𝐕, 𝑼𝒙 = 𝟗,𝟐𝟏𝟒𝐕
 " #!
𝑹𝑵 = 𝟐𝐤𝛀, 𝒎𝑹𝑵 = 𝟏𝟎−𝟒
𝑴𝑽 = (𝟏𝟎−𝟒𝑼 + 𝟑 ⋅𝟏𝟎−𝟒𝑼𝑫 + 𝟑𝐝𝐢𝐠), 𝑼𝑫 = 𝟏𝟎𝐕, 𝑹𝑽 = 𝟏𝐌𝛀
SIstematični pogrešek metode je:
 𝑹𝑵−𝑹𝒙
 𝑹𝒙 + 𝑹𝑽
Iz poenostavljenega izraza za napetostno primerjalno metodo izračunamo vrednost:
 𝑈𝑥
 𝑅𝑥 = 𝑅𝑁 = 2019,728 Ω
 𝑈𝑁
Pri tem smo zaradi končne upornosti voltmetra 𝑅𝑉 = 1 MΩ naredili sistematični pogrešek:
 𝑒 = 𝑅𝑁 − 𝑅𝑥 = −1,97 ⋅ 10−5
 𝑅𝑥 + 𝑅𝑉
Ker sta primerjani upornosti in ustrezno napetosti blizu skupaj 𝑈𝑥/𝑈𝑁 = 1,0098, se vpliv lastnega pogreška volt-
metra v kvocientu zanemari. Pri določanju standardne negotovosti merilnega rezultata sodeluje dvakrat negoto-
vost zaradi ločljivosti voltmetra 𝑢 (𝑈𝑥)𝑞 = Δ𝑈min/ (2√3) = 1 mV/ (2√3), ker dvakrat odčitamo, in negotovost
referenčnega upora:
 √ √
 2 2 2 2
 𝑢𝑐 (𝑅𝑥) 𝑢(𝑅𝑁) 𝑢(𝑈𝑥)𝑞 𝑚(𝑅𝑁) Δ𝑈min
 = = = 7,278 ⋅ 10−5
 𝑅𝑥 ( 𝑅𝑁 ) + 2 ( 𝑈𝑥 ) ( √3 ) + 2 (2√3𝑈𝑥 )
Pri tem smo upoštevali, da je tokovni vir zelo stabilen, sicer bi morali upoštevati še negotovost odčitavanja am-
permetra (𝑢(𝐼𝐴)𝑞 /𝐼𝐴).
Sistematični pogrešek je zanemarljiv, če velja |𝑒| ≤ 𝑤𝑐/10, in ga upoštevamo v končnem rezultatu:
 𝑅𝑥 = 2019,728 ⋅ (1 − 𝑒) Ω = 2019,768 Ω
Ker je popravek relativno zelo majhen, lahko za standardno negotovost uporabimo kar vrednost pri poenostavlje-
nem izrazu 𝑤𝑐 (𝑅𝑥) = 7,278 ⋅ 10−5. Absolutna vrednost negotovosti je
 𝑢𝑐 (𝑅𝑥) = 𝑤𝑐 (𝑅𝑥) ⋅ 𝑅𝑥 = 0,1470 Ω → 𝑢𝑐 (𝑅𝑥) = 0,15 Ω
Zaokrožen merilni rezultat se zapiše v obliki:
 𝑅𝑥 = 2019,77 Ω ; 𝑢𝑐 (𝑅𝑥) = 0,15 Ω ; 𝑛 = 1
## p121
Merilne metode 121
120.) Izrazite polni merilni rezultat rezultat za napetost baterije 𝑼𝒙,𝟎 z notranjo upornostjo 𝑹𝒙,𝟎 =
𝟏𝟎𝟎𝐦𝛀, ki jo merimo po Lindeck-Rothejevem principu kompenzacije (glej vezje, 𝑼𝒙,𝟎 = 𝑼𝑽 +𝑰𝑨⋅𝑹𝑵).
Merilni podatki so naslednji:
izmerjeni tok je znašal 𝟐,𝟏𝟒𝟎𝐦𝐀; relativna standardna negotovost umerjenega A-metra: 𝒘𝑰 = 𝟎,𝟑%;
vrednost etalonskega upora je znašala 𝟐𝟎𝟎𝟏,𝟎𝛀; 𝒘𝑹 = 𝟎,𝟎𝟓%;
voltmeter je imel odklon 𝟎𝐕 in standardni odklon te izmerjene napetosti 𝒔(𝒖) = 𝟏𝟓𝟐𝝁𝐕.
 Rx,0
 V A
 + Rp +
 Ux,0 RN Up
Pri kompenzacijski metodi notranja upornost baterije (100 mΩ) nima vpliva na meritev, saj s to metodo merimo
napetost odprtih sponk oz. napetost neobremenjene baterije. V ravnovesju, ko je vezje kompenzirano, namreč
voltmeter kaže v povprečju nič (zanemarljiv ničelni odklon).
Napetost baterije 𝑈𝑥,0 izmerimo tako, da z delom vezja, ki je desno od voltmetra, kompenziramo 𝑈𝑥,0. Z 𝑈𝑝 in 𝑅𝑝
nastavimo padec napetosti na etalonskem uporu 𝑅𝑁 enak 𝑈𝑥,0, kar ugotovimo z voltmetrom, ki kaže razliko 0 V.
Napetost baterije 𝑈𝑥,0 določimo iz izmerjenega toka 𝐼𝐴, vrednosti etalona 𝑅𝑁 in napetosti na voltmetru:
 𝑈𝑥,0 = 𝑈𝑉 + 𝐼𝐴 ⋅𝑅𝑁 = 0 V + 2,140 mA ⋅ 2001,0 Ω = 4,2821 V
Negotovost 𝑈𝑥,0 dobimo iz posameznih prispevkov negotovosti po naslednji enačbi:
 √
 2 2 2
 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0
 𝑢(𝑈𝑥,0) =
 [ ⋅ 𝑢(𝑈𝑉)] + [ ⋅𝑢(𝐼𝐴)] + [ ⋅𝑢(𝑅𝑁)]
 | 𝜕𝑈𝑉 | | 𝜕𝐼𝐴 | |𝜕𝑅𝑁 |
 √
 2 2 2
 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0
 =
 [| 𝜕𝑈𝑉 |⋅ 𝑠(𝑢)] + [| 𝜕𝐼𝐴 |⋅ 𝑤(𝐼𝐴) ⋅ 𝐼𝐴] + [| 𝜕𝑅𝑁 |⋅ 𝑤(𝑅𝑁) ⋅ 𝑅𝑁]
 √
 = [𝑠(𝑢)]2 + [𝑅𝑁 ⋅𝑤(𝐼𝐴) ⋅ 𝐼𝐴]2 + [𝐼𝐴 ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]2
 √
 = [152 𝜇V⋅]2 + [4,2821 V ⋅ 3 ⋅ 10−3]2 + [4,2821 V ⋅ 5 ⋅ 10−4]2 = 13,02 mV
in zaokrožen merilni rezultat:
 𝑈𝑥,0 = 4,282 V , 𝑢 (𝑈𝑥,0) = 13 mV , 𝑛 = 1
## p122
Merilne metode 122
121.) Kakšno ločljivost 𝚫(𝑼)𝒒 s bi moral imeti voltmeter (𝑼𝑫 = 𝟏 𝐕, 𝑴𝑼 = ± (𝟎,𝟎𝟐 %𝑼𝒊 + 𝟎,𝟎𝟏 %𝑼𝑫)),
s katerim želimo meriti upornost z napetostno primerjalno metodo 𝑹𝑵 = 𝟏𝟎𝟎𝟎,𝟎𝟒𝛀 ± 𝟎,𝟏𝟐𝛀, da bi
bila skupna negotovost manjša od 𝒘𝒄(𝑹𝒙) ≤ 𝟏𝟎−𝟒. Odčitka napetosti se razlikujeta za manj kot 𝟏%
in sta približno 𝑼𝒙 ≈ 𝑼𝑵 ≈ 𝟎,𝟗𝐕. Vpliva stabilnosti tokovnega vira in notranje upornosti voltmetra
sta zanemarljiva. Skicirajte merilno vezje.
Pri napetostno primerjalni metodi teče skozi upora enak tok (stabilen to-
 !
kovni vir). Ker je notranja upornost voltmetra zanemarljivo velika, lahko "$ !
zapišemo:
 !" #
 "%
 𝑈𝑥
 𝐼𝑝= 𝑈𝑥 = 𝑈𝑁 → 𝑅𝑥 = 𝑅𝑁
 𝑅𝑥 𝑅𝑁 𝑈𝑁
Neznano upornost izračunamo iz dveh napetosti in referenčne upornosti, zato izračunamo standardno negotovost
𝑤𝑐 (𝑅𝑥) iz naslednje enačbe:
 √
 2 2 2
 𝑢(𝑅𝑁) 𝑢(𝑈𝑥) 𝑢(𝑈𝑁)
 𝑤𝑐(𝑅𝑥) = 𝑢𝑐(𝑅𝑥) =
 𝑅𝑥 [ 𝑅𝑁 ] + [ 𝑈𝑥 ] + [ 𝑈𝑁 ]
Ker se napetosti razlikujeta za manj kot 1 % in se voltmeter dvakrat enako moti, lahko lastni pogrešek voltmetra v
kvocientu zanemarimo in nam ostaneta le pogreška odčitavanja. Tako dobimo:
 √ √
 2 2 2 2 2
 𝑀(𝑅𝑁) 𝑢(𝑈𝑥)𝑞 𝑢(𝑈𝑁)𝑞 0,12 Ω 𝑢(𝑈)𝑞
 𝑤𝑐(𝑅𝑥) = ≈
 [ + [ 𝑈𝑥 ] + [ ] [√3 ⋅ 1000,04 Ω] + 2 [ 𝑈 ]
 √3𝑅𝑁 ] 𝑈𝑁
 √
 2
 Δ(𝑈)𝑞
 𝑤𝑐 (𝑅𝑥) ≈ [6,928 ⋅ 10−5] ≤ 10−4
 2 + 2 [ 𝑈2√3 ]
pri čemer 𝑢(𝑈𝑥)𝑞 in 𝑢(𝑈𝑁)𝑞 pomenita negotovosti zaradi ločljivost voltmetra Δ(𝑈)𝑞, ki je v obeh primerih
enaka (isti voltmeter). Za vrednotenje standardne negotovosti ločljivosti predpostavimo pravokotno porazdeli-
tev 𝑢(𝑈)𝑞 = Δ(𝑈)𝑞/2√3.
Ker je vrednost napetosti približno 𝑈𝑥 ≈ 𝑈𝑁 ≈ 0,9 V, določimo ločljivost in jo zaokrožimo navzdol na prvo
desetiško vrednost:
 √
 Δ(𝑈)𝑞 ≤ 𝑈 ⋅ 6 ⋅(10−8 − 4,80 ⋅10−9) = 0,9 V ⋅ 1,766 ⋅ 10−4 = 0,159 mV
 → Δ(𝑈)𝑞 = 0,1 mV
## p123
Merilne metode 123
122.) Z danim vezjem merimo upornost 𝑹𝒙 (𝑹𝒏 = 𝟏𝐤𝛀;𝑼𝟏 = "$ ! "% !
𝟏𝐕;𝑼𝟐 = 𝟐𝐕 - v ravnovesju). Na katerem dekadnem mestu volt-
 + !
 # "! # &!
metra kot ničelnega indikatorja (𝑼𝑫 = 𝟏,𝟏𝟎𝟎𝟎𝟎𝐕;𝑹𝑽 = 𝟏𝟎𝐌𝛀) se
 !" # !&
pozna sprememba napetosti generatorja 𝚫𝑼𝟏 = 𝟐𝟎𝝁𝐕 pri nasta- +
vljanju ravnovesja. Pokažite v enačbah!
Za obe napetostni zanki vezja velja:
 𝑈1 = 𝐼1𝑅𝑛 + 𝑈𝑉 in 𝑈2 = 𝐼2𝑅𝑥 − 𝑈𝑉
V ravnovesju 𝑈𝑉 = 0 V velja: 𝑈1
 𝑅𝑛 = 𝑅𝑈𝑥2→ 𝑅𝑥 = 𝑈21 𝑅𝑛 = 2 kΩ
Če mostiček ni v ravnovesju, imamo 𝑈𝑉 ≠ 0 V. Ker je upornost voltmetra precej večja od obeh upornosti
𝑅𝑉»𝑅𝑛, 𝑅𝑥, sta toka praktično enaka 𝐼1 ≈ 𝐼2 in zapišemo:
 𝑈1 −𝑈𝑉
 = 𝑈2 + 𝑈𝑉
 𝑅𝑛 𝑅𝑥
in od tod izrazimo napetost voltmetra kot ničelnega indikatorja:
 𝑈𝑉 = 𝑅𝑥𝑈1 −𝑅𝑛𝑈2
 𝑅𝑛 + 𝑅𝑥
Občutljivost dobimo z delnim odvajanjem:
 𝜕𝑈𝑉 𝑅𝑥 𝑅𝑥
 = → Δ𝑈𝑉 = Δ𝑈1
 𝜕𝑈1 𝑅𝑛 + 𝑅𝑥 𝑅𝑛 + 𝑅𝑥
Sprememba napetosti generatorja Δ𝑈1 = 20 𝜇V se na voltmetru pozna z vrednostjo:
 𝑅𝑥
 Δ𝑈𝑉 = Δ𝑈1 = 20 𝜇V ⋅ 0,66 … ≈ 13 𝜇V → 0,000013 V
 𝑅𝑛 + 𝑅𝑥
Sprememba se zanesljivo pozna na zadnjem mestu prikaza voltmetra (10 𝜇V).
## p124
Merilne metode 124
123.) Koliko je standardna merilna negotovost razmerja dveh uporov 𝒓𝒙 = 𝑹𝟏/𝑹𝟐 ≈ 𝟏,𝟎𝟏,
ki ga določamo z napetostno primerjalno metodo in uporabljamo voltmeter z 𝑼𝑫 = 𝟏𝟎𝐕,
𝑴𝑼 = ± (𝟎,𝟎𝟐 %𝑼𝒊 + 𝟎,𝟎𝟏 %𝑼𝑫), 𝟏 𝐝𝐢𝐠 = 𝟏 𝐦𝐕? Razmerje določamo s primerjavo padcev napeto-
sti na obeh uporih, pri čemer zagotovimo, da sta napetosti blizu 𝑼𝑫. Vpliva stabilnosti tokovnega
vira in notranje upornosti voltmetra sta zanemarljiva. Skicirajte merilno vezje.
Pri napetostno primerjalni metodi merimo napetost najprej na uporu 𝑅1 in !
nato na drugem 𝑅2. Ker v obeh primerih teče skozi njiju enak tok (stabi- "#
len tokovni vir) in ker je notranja upornost voltmetra zanemarljivo velika,
 !! "
lahko zapišemo:
 "$ !
 𝑅1
 𝐼0 = 𝑈1 = 𝑈2 → = 𝑈1 = 𝑟𝑥
 𝑅1 𝑅2 𝑅2 𝑈2
Uporovno razmerje 𝑟𝑥 torej znaša: 𝑟𝑥 = 𝑈1
 𝑈2 ≈ 1,01
Uporovno razmerje izračunamo iz dveh napetosti, zato izračunamo standardno negotovost 𝑤(𝑟𝑥) iz naslednje
enačbe:
 √
 2 2
 𝑢(𝑈1) 𝑢(𝑈2)
 𝑤𝑐(𝑟𝑥) = 𝑢(𝑟𝑥) =
 𝑟𝑥 [ 𝑈1 ] + [ 𝑈2 ]
Ker se napetosti razlikujeta za 1 % in se voltmeter dvakrat enako moti, lahko lastni pogrešek voltmetra v kvocientu
zanemarimo in nam ostaneta le pogreška odčitavanja:
 √
 2 2
 𝑢(𝑈1)𝑞 𝑢(𝑈2)𝑞 √
 𝑤𝑐(𝑟𝑥) = ≈ 2𝑢(𝑈)𝑞
 [ 𝑈1 ] + [ 𝑈2 ] 𝑈
𝑢(𝑈1)𝑞 in 𝑢 (𝑈2)𝑞 pomenita negotovosti zaradi ločljivost voltmetra 𝑄𝑈 = 1 dig = 1 mV, ki je v obeh primerih
enaka (isti voltmeter).
Za vrednotenje standardne negotovosti ločljivosti predpostavimo pravokotno porazdelitev:
 𝑢(𝑈)𝑞 = 𝑄𝑈
 2√3
Za standardno merilno negotovost razmerja dveh uporov sedaj zapišemo:
 √ √
 𝑄𝑈
 𝑤𝑐(𝑟𝑥) = 2𝑢(𝑈)𝑞 ≈ 2
 𝑈 𝑈𝐷2√3 = 4,08 ⋅ 10−5 = 4,1 ⋅ 10−5
## p125
Merilne metode 125
 ! ∆!
124.) Kako velika je lahko še razlika napetosti 𝑼𝑽 ≤?, ki jo kaže
 #
voltmeter v vezju diferenčnega merjenja napetosti 𝑼𝒙 ≈ 𝟏𝟎𝟎𝐕,
da bo prispevek negotovosti napetosti voltmetra 𝒘(𝑼𝑽) = 𝟏𝟎−𝟑
 + !
zanemarljiv? Kot referenčna napetost je uporabljen vir z eno-
 !" !"
smerno napetostjo 𝑼𝒓 = 𝟏𝟎𝟎,𝟎𝟎(𝟏 ± 𝟏𝟎−𝟒) 𝐕.
Diferenčno metodo uporabljamo, kadar nas zanima le sprememba fzikalne veličine. Razlike med neznano vredno-
stjo in referenčno vrednostjo ni potrebno meriti zelo točno, kadar je razlika majhna:
Če je napetostna razlika Δ𝑈 = 𝑈𝑉 majhna, lahko izenačimo 𝑈𝑥 in 𝑈𝑟:
 𝑈𝑥 = 𝑈𝑟 + 𝑈𝑉 ≈ 𝑈𝑟
Standardna negotovost napetosti 𝑈𝑥 je enaka:
 √
 2 2 √
 𝜕𝑈𝑥 𝜕𝑈𝑥
 𝑢(𝑈𝑥) = = (𝑢(𝑈𝑟))2 + (𝑢(𝑈𝑉))2
 (𝜕𝑈𝑟 𝑢(𝑈𝑟)) + (𝜕𝑈𝑉 𝑢(𝑈𝑉))
in v relativni obliki, kjer izenačimo 𝑈𝑥 ≈ 𝑈𝑟:
 √ √
 2 2 2
 𝑢(𝑈𝑟) 𝑈𝑉 𝑢(𝑈𝑉) 𝑈𝑉
 𝑤(𝑈𝑥) = 𝑢(𝑈𝑥) ≈ = 𝑤2 (𝑈𝑉)
 𝑈𝑥 ( 𝑈𝑟 ) + ( 𝑈𝑟 ) 𝑤2 (𝑈𝑟) + ( 𝑈𝑟 )
 𝑈𝑉
Teža prispevka negotovosti voltmetra je enaka 𝑈𝑉/𝑈𝑟: 𝑤(𝑈𝑥) → 𝑤(𝑈𝑟)
 𝑈𝑉/𝑈𝑟→0
Prispevek relativne negotovosti voltmetra je zanemarljiv, kadar je manjši od petine relativne negotovosti refe-
renčne napetosti:
 𝑈𝑉 𝑚(𝑈𝑟)
 𝑤(𝑈𝑉) ≤ 1
 𝑈𝑟 5𝑤(𝑈𝑟) = 15 √3
 𝑤(𝑈𝑉)𝑈𝑉 ≤ 1
 5𝑤(𝑈𝑟)𝑈𝑟
Od koder izračunamo iskano največjo vrednost napetosti voltmetra:
 𝑚(𝑈𝑟) 𝑈𝑟
 𝑈𝑉≤1
 5 √3 𝑤 (𝑈𝑉 ) = 1,16 V
## p126
Merilne metode 126
125.) Upornost 𝑹𝒙 smo izmerili po napetostno primerjalni metodi in dobili z voltmetrom, ki ima
4½-mestni prikaz, za napetosti na uporih 𝑼 (𝑹𝒙) = 𝟏,𝟔𝟕𝟖𝟑𝐕in 𝑼 (𝑹𝑵) = 𝟏,𝟔𝟖𝟕𝟐𝐕. Vrednost refe-
renčnega upora je bila 𝑹𝑵 = 𝟏,𝟎𝟏𝟐𝟒(𝟏 ± 𝟏𝟎−𝟒) 𝐤𝛀. Opišite prednost primerjalne metode in določite
merilni rezultat, če je imel uporabljeni voltmeter zaradi dodanega šuma efektivno število ampli-
tudnih stopenj enako 𝟏,𝟔 ⋅𝟏𝟎𝟑? 𝒎𝑼 = 𝑼𝑫/𝒔(𝑼)
Za merjeno upornost zapišemo:
 𝑈𝑥
 𝑅𝑥 = 𝑅𝑁 = 1,0124 kΩ1,6783 V
 𝑈𝑁 1,6872 V = 1,0071 kΩ
Ker sta vrednosti napetosti zelo skupaj (manj kot 1%), se lastni pogrešek voltmetra v kvocientu izloči in je stan-
dardna negotovost odvisna samo od negotovosti uporovne normale in ločljivosti voltmetra. Zapišemo:
 √
 2
 𝑚2
 𝑢(𝑅𝑥) 𝑅𝑁 𝑢(𝑈)𝑞
 =
 𝑅𝑥 3 + 2 ⋅( 𝑈𝑁 )
Pri voltmetru ločimo nominalno ločljivost in efektivno ločljivost. Nominalna ločljivost voltmetra znaša 100 𝜇V. To
bi pomenilo negotovost zaradi osnovne ločljivosti:
 𝑢(𝑈)𝑞 = 100 𝜇V = 28,9 𝜇V
 2√3
Efektivno ločljivost, ki jo izenačimo s standardno negotovostjo šumnega dela signala, določimo s pomočjo efek-
tivnega števila amplitudnih stopenj 𝑚𝑈 in merilnega dosega 𝑠(𝑈) = 𝑈𝐷/𝑚𝑈. Voltmeter ima 4½ - mestni prikaz,
zato je glede na izmerjeni vrednosti njegov doseg 𝑈𝐷 = 1,9999 V ≈ 2 V. Posledično znaša efektivna ločljivost 𝑠(𝑈)
zaradi efektivnega števila amplitudnih stopenj 𝑚𝑈:
 2 V
 𝑠(𝑈) = 𝑈𝐷 =
 𝑚𝑈 1,6 ⋅103 = 1,25 mV
Ker je negotovost zaradi nominalne ločljivosti precej majša kot negotovost zaradi efektivne ločljivosti
(28,9 𝜇V/1,25 mV ≈ 0,02), jo zanemarimo, in v izračunu standardne negotovosti upoštevamo poleg prispevka
upora 𝑅𝑁 le negotovost zaradi efektivne ločljivosti:
 √ √
 2 2
 𝑚2 𝑠(𝑈) 10−8 1,25 ⋅10−3 V
 𝑢(𝑅𝑥) 𝑅𝑁
 = = = 1,049 ⋅10−3
 𝑅𝑥 3 + 2 ⋅( 3 + 2 ⋅( 1,6872 V )
 𝑈𝑁 )
oz. zaokroženo absolutno standardno negotovost:
 𝑢(𝑅𝑥) = 𝑅𝑥 ⋅1,049 ⋅10−3 = 1,057 Ω ≡ 1,1 Ω
Merilni rezultat zapišemo v obliki:
 𝑅𝑥 = 1,0071 kΩ , 𝑢(𝑅𝑥) = 1,1 Ω , 𝑛= 1
## p127
Merilne metode 127
126.) Z danim kompenzacijskim vezjem po Lindeck-Rothejevem principu kompenzacije merimo
napetost termočlena (𝑼𝒙,𝟎 = 𝑼𝑽 + 𝑰𝒑 ⋅𝑹𝑵). Izrazite polni merilni rezultat rezultat za napetost
termočlena 𝑼𝒙,𝟎 z notranjo upornostjo 𝑹𝒙,𝟎 = 𝟏𝟎𝟎𝐦𝛀, če so merilni podatki naslednji: izmerjeni tok
je znašal 𝟎,𝟓𝟏𝟓𝟗𝐦𝐀; relativna standardna negotovost umerjenega A-metra: 𝒘𝑰 = 𝟎,𝟐𝟔%; vrednost
etalonskega upora je znašala 𝟏𝟎𝟎,𝟎𝟓𝛀; 𝒘𝑹 = 𝟎,𝟎𝟓𝟎%; voltmeter je imel odklon 𝟎𝐕 in standardni
odklon te izmerjene napetosti 𝒔(𝒖) = 𝟏𝟓𝟐𝝁𝐕.
 !#
 "#$%&'(#)! "%&' "
 #
 ! "
 #%&' # % ! " ! #
 A #
Pri kompenzacijski metodi notranja upornost termočlena (100 mΩ) nima vpliva na meritev, saj s to metodo merimo
napetost odprtih sponk oz. napetost neobremenjenega termočlena. Napetost termočlena 𝑈𝑥,0 izmerimo tako, da z
delom vezja, ki je desno od voltmetra, kompenziramo 𝑈𝑥,0. Z 𝑈𝑝 in 𝑅𝑝 nastavimo padec napetosti na etalonskem
uporu 𝑅𝑁 enak 𝑈𝑥,0, kar ugotovimo z voltmetrom, ki kaže razliko 0 V.
Napetost termočlena 𝑈𝑥,0 določimo iz izmerjenega toka 𝐼𝑝 = 𝐼𝐴, vrednosti etalona 𝑅𝑁 in napetosti na voltmetru:
 𝑈𝑥,0 = 𝑈𝑉 + 𝐼𝐴 ⋅𝑅𝑁 = 0 V + 0,5159 mA ⋅ 100,05 Ω = 51,6158 mV
Negotovost 𝑈𝑥,0 dobimo s pomočjo zgornje enačbe iz posameznih prispevkov negotovosti po naslednji enačbi:
 √
 2 2 2
 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0
 𝑢(𝑈𝑥,0) =
 [ ⋅𝑢(𝑈𝑉)] + [ ⋅𝑢(𝐼𝐴)] + [ ⋅𝑢(𝑅𝑁)]
 |𝜕𝑈𝑉 | | 𝜕𝐼𝐴 | | 𝜕𝑅𝑁 |
 √
 2 2 2
 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0
 =
 [ ⋅𝑠(𝑢)] + [ ⋅ 𝑤(𝐼𝐴) ⋅ 𝐼𝐴] + [ ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]
 |𝜕𝑈𝑉 | | 𝜕𝐼𝐴 | | 𝜕𝑅𝑁 |
 √
 = [𝑠(𝑢)]2 + [𝑅𝑁 ⋅𝑤(𝐼𝐴) ⋅ 𝐼𝐴]2 + [𝐼𝐴 ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]2
 √
 = (152 𝜇V)2 + [51,6158 mV ⋅ 2,6 ⋅ 10−3]2 + [51,6158 mV ⋅ 5 ⋅ 10−4]2 = 0,2044 mV
in zaokrožen merilni rezultat:
 𝑈𝑥,0 = 51,62 mV , 𝑢 (𝑈𝑥,0) = 0,21 mV , 𝑛 = 1
## p128
Merilne metode 128
127.) Z danim kompenzacijskim vezjem po Lindeck-Rothejevem principu kompenzacije merimo
napetost termočlena (𝑼𝒙,𝟎 = 𝑼𝑽 + 𝑰𝒑 ⋅ 𝑹𝑵). Koliko največ bi lahko bil šum merilnega vezja prika-
zan na voltmetru, da bi bil njegov vpliv zanemarljiv v skupni negotovosti za napetost termočlena
𝑼𝒙,𝟎 z notranjo upornostjo 𝑹𝒙,𝟎 = 𝟏𝟎𝟎𝐦𝛀, če so merilni podatki naslednji: izmerjeni tok je znašal
𝟎,𝟓𝟓𝟏𝟗𝐦𝐀; relativna standardna negotovost umerjenega A-metra: 𝒘𝑰 = 𝟎,𝟔𝟐%; vrednost etalon-
skega upora je znašala 𝟏𝟎𝟎,𝟓𝛀; 𝒘𝑹 = 𝟎,𝟎𝟓𝟎%; voltmeter je imel odklon 𝟎𝐕. Koliko največ je lahko
standardni odklon te izmerjene napetosti 𝒔(𝒖) =?
 !#
 "#$%&'(#)! "%&' "
 #
 ! "
 #%&' # % ! " ! #
 A #
Pri kompenzacijski metodi notranja upornost termočlena (100 mΩ) nima vpliva na meritev, saj s to metodo merimo
napetost odprtih sponk oz. napetost neobremenjenega termočlena. Napetost termočlena 𝑈𝑥,0 izmerimo tako, da z
delom vezja, ki je desno od voltmetra, kompenziramo 𝑈𝑥,0. Z 𝑈𝑝 in 𝑅𝑝 nastavimo padec napetosti na etalonskem
uporu 𝑅𝑁 enak 𝑈𝑥,0, kar ugotovimo z voltmetrom, ki kaže razliko 0 V. Napetost termočlena 𝑈𝑥,0 določimo iz
izmerjenega toka 𝐼𝑝 = 𝐼𝐴, vrednosti etalona 𝑅𝑁 in napetosti na voltmetru:
 𝑈𝑥,0 = 𝑈𝑉 + 𝐼𝐴 ⋅𝑅𝑁 = 0 V + 0,5519 mA ⋅ 100,5 Ω = 55,466 mV
Negotovost 𝑈𝑥,0 dobimo iz posameznih prispevkov negotovosti po naslednji enačbi:
 √
 2 2 2
 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0 𝜕𝑈𝑥,0
 𝑢(𝑈𝑥,0) =
 [ ⋅𝑠(𝑢)] + [ ⋅𝑤(𝐼𝐴) ⋅ 𝐼𝐴] + [ ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]
 | 𝜕𝑈𝑉 | | 𝜕𝐼𝐴 | |𝜕𝑅𝑁 |
 √
 = [𝑠(𝑢)]2 + [𝑅𝑁 ⋅𝑤(𝐼𝐴) ⋅ 𝐼𝐴]2 + [𝐼𝐴 ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]2
Prispevek šuma ničelnega indikatorja – voltmetra - je zanemarljiv, kadra je največ petina negotovosti osnovnih
prispevkov:
 √
 𝑠(𝑢) < 1 [𝑅𝑁 ⋅𝑤(𝐼𝐴) ⋅ 𝐼𝐴]2 + [𝐼𝐴 ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]2
 5
 √
 𝑠(𝑢) < 1 [55,466 mV ⋅ 6,2 ⋅ 10−3]2 + [55,466 mV ⋅ 5 ⋅ 10−4]2 = 69,0 𝜇V
 5
in zaokrožen merilni rezultat:
 𝑈𝑥,0 = 55,47 mV , 𝑢 (𝑈𝑥,0) = 0,35 mV , 𝑛 = 1
## p129
Merilne metode 129
128.) Ali ločljivost voltmetra 𝑸𝑼 = 𝟏𝐝𝐢𝐠 = 𝟎,𝟏𝐦𝐕 (𝑴𝑼 = ± (𝟎,𝟎𝟐%𝑼𝒊 + 𝟎,𝟎𝟏%𝑼𝑫), 𝑼𝑫 = 𝟏𝐕), s ka-
terim želimo meriti razmerje dveh uporov 𝒓𝒙 = 𝑹𝟏/𝑹𝟐 ≈ 𝟏,𝟎𝟏 z napetostno primerjalno metodo,
zadostuje, da bi bila skupna negotovost manjša od 𝒘𝒄(𝒓𝒙) ≤ 𝟏𝟎−𝟓. Razmerje določamo s primer-
javo padcev napetosti na obeh uporih pri čemer zagotovimo, da sta napetosti v zadnji petini me-
rilnega območja (> 𝟒𝑼𝑫/𝟓). Vpliva stabilnosti tokovnega vira in notranje upornosti voltmetra sta
zanemarljiva. Skicirajte merilno vezje.
Pri napetostno primerjalni metodi merimo napetost najprej na uporu 𝑅1 in !
nato na drugem 𝑅2. Ker v obeh primerih teče skozi njiju enak tok (stabilen "#
tokovni vir) in ker je notranja upornost voltmetra zelo velika (zanemarljiv
 !! "
sistematični pogrešek priključitve), lahko zapišemo:
 "$ !
 𝑅1
 𝐼0 = 𝑈1 = 𝑈2 → = 𝑈1 = 𝑟𝑥 ≈ 1,01
 𝑅1 𝑅2 𝑅2 𝑈2
Uporovno razmerje izračunamo iz dveh napetosti, zato izračunamo standardno negotovost 𝑤(𝑟𝑥) iz naslednje
enačbe:
 √
 2 2
 𝑢(𝑈1) 𝑢(𝑈2)
 𝑤𝑐(𝑟𝑥) = 𝑢(𝑟𝑥) =
 𝑟𝑥 [ 𝑈1 ] + [ 𝑈2 ]
Ker se napetosti razlikujeta za 1 % in se voltmeter dvakrat enako moti, lahko lastni pogrešek voltmetra v kvocientu
zanemarimo in nam ostaneta le pogreška odčitavanja. Tako dobimo:
 √
 2 2
 𝑢(𝑈1)𝑞 𝑢(𝑈2)𝑞 √ √
 𝑤𝑐(𝑟𝑥) = ≈ 2𝑢(𝑈)𝑞 = 2Δ(𝑈)𝑞
 [ 𝑈1 ] + [ 𝑈2 ] 𝑈 𝑈2√3 ≤ 10−5
pri čemer 𝑢(𝑈1)𝑞 in 𝑢(𝑈2)𝑞 pomenita standardni negotovosti zaradi ločljivost voltmetra 𝑄𝑈, ki je v obeh primerih
enaka (isti voltmeter). Za vrednotenje predpostavimo pravokotno porazdelitev:
 𝑢(𝑈)𝑞 = Δ(𝑈)𝑞 = 𝑄𝑈
 2√3 2√3
Ker je vrednost napetosti najmanj štiri petine merilnega dosega 𝑈 ≥ 0,8 V. Iz predzadnje enačbe izračunamo
potrebno ločljivost 𝑄𝑈 ≤10−5√6⋅0,8 V = 19,6 𝜇V. Ločljivost 𝑄𝑈 = 100 𝜇V torej ni zadostna za željeno negotovost
določanja razmerja dveh uporov 𝑤𝑐 (𝑟𝑥) ≤ 10−5.
## p130
Merilne metode 130
129.) Po tokovno primerjalni metodi merimo dva upora 𝑹𝟏 ≈
𝟕𝟓𝟎𝟎𝛀 in 𝑹𝟐 ≈ 𝟔𝟗𝟓𝟎𝛀. V katerem primeru dosežemo manjšo
standardno merilno negotovost in zakaj? V vezju, ki ga napa-
jamo z idealnim napetostnim virom, uporabimo ampermeter
𝑴𝑰 = ± (𝟎,𝟐 %𝑰 + 𝟎,𝟏%𝑰𝑫), 𝑰 ≈ 𝑰𝑫= 𝟐 𝐦𝐀, z ločljivostjo 𝚫𝑰𝒒 = 𝟏𝝁𝐀
in referenčni upor 𝑹𝑵 = 𝟕,𝟎𝟎𝟎(𝟏 ± 𝟏𝟎−𝟒) 𝐤𝛀. Za vrednotenje
uporabimo poenostavljen izraz 𝑹𝒙 = 𝑹𝑵𝑰𝑵/𝑰𝒙.
Primerjanje je tem bolj točno, čim bliže sta si relativno merjeni in referenčni upor (𝑅𝑥 ↔ 𝑅𝑁)!
 𝑅1 ≈ 7500 Ω ∶ 𝛿1 = 𝑅1 − 𝑅𝑁 ≈ 7 %
 𝑅𝑁
 𝑅2 ≈ 6950 Ω ∶ 𝛿2 = 𝑅2 − 𝑅𝑁 ≈−0,7 %
 𝑅𝑁
V prvem primeru sta si upora 𝑅2 in 𝑅𝑁 bolj narazen (7 %) in s tem dobimo tudi različna pogreška 𝐸 (𝐼𝑁) ≠ 𝐸(𝐼𝑥), ki
ju v kvocientu ne moremo izločiti 𝑚𝑅𝑁 = 10−4. Upoštevati moramo točnost instrumenta 𝑀𝐼 = ± (0,1 %𝐼+ 0,1 %𝐼𝐷)
in to pri obeh odčitkih:
 √
 √ 2 2
 10−4 0,002 + 0,001 ⋅𝐼𝐷/2 mA
 𝑤2
 𝑤𝑅2 = 𝑅𝑁+ 𝑤𝐼2𝑁 + 𝑤𝐼2𝑥≈
 ( √3 ) + 2 ( √3 )
 𝑤𝑅2 = 2,45 ⋅ 10−3 → 𝑤𝑅2 = 2,5 ⋅10−3
V drugem primeru je skupna standardna negotovost poenostavljenega izraza 𝑅𝑥 = 𝑅𝑁 ⋅𝐼𝑁/𝐼𝑥, kadar sta si upora
dovolj blizu (|𝛿| < 1 %) in se odčitka 𝐼𝑁in 𝐼𝑥 in tudi pogreška ampermetra 𝐸 (𝐼𝑁) ≈𝐸 (𝐼𝑥) malo razlikujeta, enaka:
 √ √
 2 2 2
 𝑢(𝐼𝑥)𝑞 Δ𝐼𝑞 1
 𝑚𝑅𝑁
 =
 𝑤𝑅1 = = 2,12 ⋅10−4 → 𝑤𝑅1 = 2,2 ⋅10−4
 𝑤2 (𝑅𝑁) + 2 ( 𝐼𝑥 ) ( √3 ) + 2 (2√3 𝐼𝐷)
kjer nastopa poleg negotovosti referenčnega upora 𝑤(𝑅𝑁) = 𝑚𝑅𝑁/√3 še dvakrat pogrešek negotovosti odčitka,
ki še preostane 𝑢 (𝐼𝑥)𝑞= Δ𝐼𝑞/ (2√3), ker smo tok dvakrat odčitali.
V drugem primeru se negotovost zmanjša 𝑤𝑅2 < 𝑤𝑅1. Pri primerjalnih metodah zmanjšamo negotovost le, če sta
primerjana upora blizu skupaj |𝛿| < 1 %.
## p131
Merilne metode 131
130.) Skicirajte vezje za merjenje upornosti po UI metodi (varianta z manjšim sistematičnim po-
greškom) in podajte popolni merilni rezultat s standardno in razširjeno negotovostjo (𝒌 = 𝟐)!
voltmeter: 𝑼𝑫 = 𝟐𝟎𝐕, 𝑼 = 𝟕,𝟔𝟎 𝐕, 𝑴𝑼 = ± (𝟎,𝟏𝟎 %𝑼 + 𝟎,𝟏𝟎%𝑼𝑫 + 𝟏𝟎 𝐦𝐕), 𝑹𝑽 = 𝟏𝟎𝐌𝛀
ampermeter: 𝑰𝑫 = 𝟐𝟎𝟎𝐦𝐀, 𝑰 = 𝟏𝟔𝟕,𝟑 𝐦𝐀, 𝑴𝑰 = ± (𝟎,𝟏𝟎 %𝑰 + 𝟎,𝟏𝟎%𝑰𝑫 + 𝟏𝐝𝐢𝐠), 𝑼𝑨𝟎 = 𝟐𝟎𝟎𝐦𝐕
 7,60 V
Oceno upornosti dobimo iz kvocienta: 𝑅𝑥 = 𝑈𝐼= 167,3 mA = 45,427 Ω
Kadar priključimo voltmeter neposredno na upor, je izmerjena napetost
enaka napetosti na uporu in je tok ampermetra prevelik za tok skozi končno
upornost voltmetra. Sistematični pogrešek je sorazmeren razmerju 𝑅𝑥/𝑅𝑉:
 𝑅𝑥
 𝑒1 = − ≈ −𝑅𝑥 = −4,54 ⋅10−6
 𝑅𝑥+ 𝑅𝑉 𝑅𝑉
Če priključimo ampermeter neposredno pred upor, je tok ampermetra enak
toku skozi upor in je napetost voltmetra prevelika za padec na upornosti
ampermetra 𝑅𝐴 = 𝑈𝐴0/𝐼𝐷 = 1 Ω. Sistematični pogrešek je sorazmeren
kvocientu:
 𝑒2 = 𝑅𝐴 = 2,2 ⋅10−2
 𝑅𝑥
Izberemo prvo varianto z manjšim sistematičnim pogreškom |𝑒1| < |𝑒2|
Standardna negotovost upornosti je sestavljena iz dveh prispevkov (voltmetra in ampermetra):
 𝑤(𝑈) = 𝑚𝑈 = 1
 √3 = 𝑀√𝑈/3𝑈 √3 (10−3 + 10−3 72,600VV + 170,6m0 V ) = 2,856 ⋅10−3
 0,1 mA
 𝑤(𝐼) = 𝑚𝐼 = 1
 √3 = 𝑀√𝐼/3𝐼 √3 (10−3 + 10−3 126070,3mmAA + 167,3 mA) = 1,613 ⋅ 10−3
Skupno standardno negotovost v relativni in absolutni obliki zapišemo:
 √
 𝑤𝑐(𝑅𝑥) = 𝑤2(𝑈) + 𝑤2(𝐼) = 3,28 ⋅ 10−3 → 𝑤𝑐(𝑅𝑥) = 3,3 ⋅ 10−3
 𝑢𝑐(𝑅𝑥) = 𝑤𝑐 (𝑅𝑥) ⋅𝑅𝑥 = 0,149 Ω → 𝑢𝑐(𝑅𝑥) = 0,15 Ω
Tudi razširjeno negotovost s faktorjem razširitve 𝑘 = 2 zaokrožimo na dve mesti:
 𝑈𝑐(𝑅𝑥) = 𝑘 ⋅𝑢𝑐(𝑅𝑥) = 2 ⋅ 𝑢𝑐(𝑅𝑥) = 0,298 Ω → 𝑢𝑐(𝑅𝑥) = 0,30 Ω
Sistematični pogrešek je zanemarljiv, saj velja |𝑒| < 𝑤𝑐/10. Zato lahko rezultat za 𝑅𝑥 zapišemo kar v obliki 𝑅𝑥 =
𝑈/𝐼 = 45,43 Ω.
Popolni merilni rezultat s standardno negotovostjo podamo v obliki:
 𝑅𝑥 = 45,43 Ω ; 𝑢𝑐(𝑅𝑥) = 0,15 Ω ; 𝑛= 1
in popolni merilni rezultat z razširjeno negotovostjo v obliki:
 𝑅𝑥 = 45,43 Ω ; 𝑈𝑐(𝑅𝑥) = 0,30 Ω ; 𝑘= 2; 𝑛 = 1
## p132
Merilne metode 132
131.) Zapišite popolni merilni rezultat za napetost litij-polimerne baterije 𝑼𝐋𝐢𝐏𝐨 z notranjo upor-
nostjo 𝟔𝟎𝐦𝛀, ki jo izmerite s kompenzacijsko metodo (glej vezje). Merilni podatki so naslednji:
izmerjeni tok je znašal 𝟒,𝟏𝟐𝟎𝐦𝐀; relativna standardna negotovost umerjenega A-metra: 𝒘𝑰 = 𝟎,𝟐%;
vrednost etalonskega upora je znašala 𝟏𝟎𝟎𝟐,𝟎𝛀; 𝒘𝑹 = 𝟎,𝟎𝟑%;
standardni odklon izmerjene napetosti je znašal 𝒔(𝒖) = 𝟏𝟏𝟖𝝁𝐕;
voltmeter ima zanemarljiv ničelni odklon.
 V A
 + Rp +
 ULiPo RN Up
Tip baterije (litij-polimerna) nima vpliva na rezultat merjenja. Prav tako pri kompenzacijski metodi nima vpliva
notranja upornost baterije (60 mΩ), saj s to metodo merimo napetost odprtih sponk oz. napetost neobremenjene
baterije. V ravnovesju, ko je vezje kompenzirano, namreč voltmeter kaže v povprečju nič (zanemarljiv ničelni
odklon).
Napetost litij-polimerne 𝑈LiPo baterije izmerimo tako, da z delom vezja, ki je desno od voltmetra kompenziramo
𝑈LiPo tako, da z 𝑈𝑝 in 𝑅𝑝 nastavimo padec napetosti na etalonskem uporu 𝑅𝑁 na 𝑈LiPo, kar ugotovimo z voltme-
trom, ki kaže razliko 0 V.
Napetost baterije 𝑈LiPo tako določimo iz izmerjenega toka 𝐼𝐴 = 𝐼𝑝, vrednosti etalona ter napetosti na voltmetru:
 𝑈LiPo = 𝑈𝑉 + 𝐼𝑝 ⋅𝑅𝑁 = 0 V + 4,120 mA ⋅ 1002,0 Ω = 4,1283 V
Negotovost 𝑈LiPo dobimo iz posameznih prispevkov negotovosti po naslednji enačbi:
 √
 2
 2 2
 𝜕𝑈LiPo 𝜕𝑈LiPo 𝜕𝑈LiPo
 𝑢(𝑈LiPo) =
 [| 𝜕𝑈𝑉 | ⋅𝑢(𝑈𝑉)] + [ 𝜕𝐼𝑝 ⋅𝑢(𝐼𝑝)] + [| 𝜕𝑅𝑁 |⋅ 𝑢(𝑅𝑁)]
 | |
 √
 2
 2 2
 𝜕𝑈LiPo 𝜕𝑈LiPo 𝜕𝑈LiPo
 =
 [ 𝜕𝑈𝑉 ⋅𝑠(𝑢)] + [ 𝜕𝐼𝑝 ⋅ 𝑤(𝐼𝑝) ⋅ 𝐼𝑝] + [ 𝜕𝑅𝑁 ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]
 | | | |
 | |
 √
 2
 = [𝑠(𝑢)]2 + [𝑅𝑁 ⋅𝑤(𝐼𝑝) ⋅ 𝐼𝑝]2 + [𝐼𝑝 ⋅𝑤(𝑅𝑁) ⋅ 𝑅𝑁]
 √
 = (118 𝜇V)2 + [4,1283 V ⋅ 2 ⋅ 10−3]2 + [4,1283 V ⋅ 3 ⋅ 10−4]2 = 8,35 mV
Popolni merilni rezultat:
 𝑈LiPo = 4,1283 V , 𝑢 (𝑈LiPo) = 8,4 mV , 𝑛 = 1
## p133
Merilne metode 133
132.) Po odklonski metodi smo z voltmetrom z notranjo upornostjo 𝑹𝑽 = 𝟏𝐌𝛀 izmerili neznano
napetost vira 𝑼𝑽 = 𝟗,𝟖𝟖𝟕𝐕. Koliko znaša notranja upornost 𝑹𝟎 tega vira, če smo isto napetost me-
rili z Lindeck-Rothejevo kompenzacijsko metodo in skozi referenčni upor 𝟏𝟎𝟎𝟎𝛀 z ampermetrom
pomerili pomožni tok 𝟗,𝟖𝟗𝟓𝐦𝐀? Pogreška referenčnega upora in ampermetra sta zanemarljiva.
Skicirajte vezje za kompenzacijsko metodo.
Pri odklonski metodi ob priključitvi voltmetra na vir zaradi njegove notranje upornosti steče majhen tok. Zato je
napetost na voltmetru 𝑈𝑉 za padec napetosti na notranji upornosti vira manjša od napetosti vira 𝑈𝑥, ki jo želimo
izmeriti:
 𝑅𝑉
 𝑈𝑉 = 𝑈𝑥
 𝑅0 + 𝑅𝑉
Z Lindeck-Rothejevo kompenzacijsko metodo po uravnovešanju dosežemo, da je vir zanemarljivo obremenjen,
zato lahko padec napetosti na notranji upornosti zanemarimo. Prava napetost vira 𝑈𝑥 je enaka padcu napetosti
na uporu 𝑅𝑁:
 𝑈𝑥 = 𝐼𝑝𝑅𝑁 = 9,895 mA ⋅ 1000 Ω = 9,895 V
 Rx,0
 V A
 + Rp +
 Ux,0 RN Up
Iz prve enačbe izračunamo notranjo upornost vira:
 𝑅0 = 𝑈𝑥𝑅𝑉 − 𝑅𝑉 = 9,895 V ⋅ 1 MΩ − 1 MΩ = 809 Ω
 𝑈𝑉 9,887 V
## p134
Analogni merilni pretvorniki in prireditev signalov 134
133.) Kolikšen je karakteristični padec napetosti ampermetra
 !
z 𝑰𝑫= 𝟏𝐦𝐀, katerega odklon se dvakrat poveča, če povečamo
upornost 𝑹 od 𝟐𝟎𝟎𝛀 na 𝟏𝟐𝟎𝟎𝛀?
 " !
 "#
Za dano nalogo moramo ugotoviti upornost ampermetra 𝑅𝐴. Ker imamo opraviti s tokovnim delilnikom, zapišemo
𝐼𝐴= 𝐼0𝑅/(𝑅 + 𝑅𝐴). Dana imamo odklona ampermetra pri dveh vrednostih upornosti 𝑅:
 𝑅1 𝑅2
 𝑅1 = 200 Ω → 𝐼𝐴,1 = 𝐼0 ; 𝑅2 = 1200 Ω → 𝐼𝐴,2 = 𝐼0 .
 𝑅1 + 𝑅𝐴 𝑅2 + 𝑅𝐴
Iz razmerja tokov določimo upornost ampermetra:
 𝐼𝐴,2 𝑅1 + 𝑅𝐴
 = 2 = 𝑅2 = 6𝑅1 + 𝑅𝐴 → 𝑅𝐴 = 300 Ω
 𝐼𝐴,1 𝑅1𝑅2 + 𝑅𝐴 𝑅2 + 𝑅𝐴
Karakteristični padec napetosti je enak napetosti na ampermetru pri polnem odklonu:
 𝑈𝐴0 = 𝐼𝐷𝑅𝐴 = 1 mA ⋅ 300 Ω = 0,3 V
## p135
Analogni merilni pretvorniki in prireditev signalov 135
134.) Koliko kaže voltmeter v narisanem vezju pri pulzirajoči napetosti podane oblike. Opišite in
izpeljite enačbe. Voltmeter se odziva na srednjo vrednost signala.
 ! % !
 "
 $ " # " &'!
Z danim vezjem lahko merimo temensko vrednost izmenične komponente 𝑢𝑎 pulzirajoče napetosti 𝑢 = 𝑈0 + 𝑢𝑎,
če priključimo instrument vzporedno k diodi in zaporedno kondenzatorju.
Napetost na kondenzatorju 𝑢𝐶 v ustaljenem stanju je enaka temenski vrednosti:
 𝑢𝐶 = 𝑈0 + 𝑢𝑎
Napetost na diodi je neodvisna od enosmerne komponente.
 𝑢𝐷 = 𝑢 − 𝑢𝐶 = (𝑈0 + 𝑢𝑎) − (𝑈0 + 𝑢𝑎) = 𝑢𝑎 − 𝑢𝑎
Voltmeter priključimo tako, da je odklon enak invertirani vrednosti napetosti na diodi in dobimo pozitivno vre-
dnost temenske vrednosti izmenične komponente:
 𝑢𝑉 = −𝑢𝐷 = 𝑢𝑎−𝑢𝑎
Ker se voltmeter odziva na srednjo vrednost (npr. integracijski voltmeter), je srednja vrednost napetosti 𝑢𝑉 enaka
maksimalni vrednosti izmenične komponente, ker je srednja vrednost izmenične komponente napetosti 𝑢𝑎 enaka
nič.
 𝑇 𝑇 𝑇
 𝑈𝑉 = 1 𝑢𝑉 d𝑡 = 1 (𝑢𝑎 − 𝑢𝑎) d𝑡 = 𝑢𝑎 − 1 𝑢𝑎 d𝑡 = 𝑢𝑎
 𝑇 ∫0 𝑇 ∫0 𝑇 ∫0
 ⏟⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏟⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏞⏟
 =0
Enosmerna komponenta merjenega signala 𝑈0 je v našem primeru enaka:
 " % !
 4 ms
 #
 𝑈0 = 𝑢= 1 𝑢d𝑡
 𝑇 ∫0 !
 "
 1
 =
 4 ms(1 V ⋅ 1 ms + 0 V ⋅ 3 ms)
 " # $ # &'!
 = 1
 4 V
in temenska vrednost izmenične komponente:
 𝑢𝑎 = 𝑢−𝑈0 = 3
 4 V
Voltmeter kaže 𝑈𝑉 = 𝑢𝑎 = 0,75 V.
## p136
Analogni merilni pretvorniki in prireditev signalov 136
135.) Določite merilni rezultat s standardno merilno negotovostjo za delilno razmerje 𝜶 = 𝑹𝟐/(𝑹𝟏+
𝑹𝟐) vhodne stopnje napetostne veje vatmetra. Upornosti napetostnega delilnika 𝑹𝟏 = 𝟗𝟖,𝟗𝟔𝟕𝐤𝛀 in
𝑹𝟐 = 𝟗𝟗𝟗,𝟑𝟒𝛀 smo izmerili z digitalnim multimetrom, ki ima mejo pogreška 𝑴𝑹 = ±(𝟑⋅𝟏𝟎−𝟒𝑹+𝟑𝐝𝐢𝐠).
Vrednost delilnega razmerja vhodne stopnje napetostne veje vatmetra je:
 𝑅2
 𝑅1 = 98,967 kΩ, 𝑅2 = 999,34 Ω → 𝛼 = = 0,999676 ⋅ 10−2
 𝑅1 + 𝑅2
Standardna negotovost je:
 √
 𝑢𝑐(𝛼) = (𝑐1𝑢(𝑅1))2 + (𝑐2𝑢(𝑅2))2
Kjer sta faktorja občutljivosti:
 𝜕𝛼 −𝑅2
 𝑐1 = = = 1,0000 ⋅ 10−7 1
 |𝜕𝑅1| |(𝑅1 + 𝑅2)2| Ω
 𝜕𝛼 𝑅1
 𝑐2 = = = 9,9034 ⋅ 10−6 1
 |𝜕𝑅2| |(𝑅1 + 𝑅2)2| Ω
in standardni negotovosti uporov:
 𝑢(𝑅1) = 𝑀𝑅
 √3 = √13(3 ⋅ 10−4 ⋅ 98967 Ω + 3 Ω) = 18,87 Ω
 𝑢(𝑅2) = 𝑀𝑅
 √3 = √13(3 ⋅ 10−4 ⋅ 999,34 Ω + 0,03 Ω) = 0,1904 Ω
Od tod izračunamo skupno standardno negotovost:
 √
 𝑢𝑐(𝛼) = (𝑐1𝑢(𝑅1))2 + (𝑐2𝑢(𝑅2))2 = 2,668 ⋅ 10−6 → 2,7 ⋅ 10−6
Zaokrožen merilni rezultat s standardno negotovostjo je:
 𝛼 = 0,99968 ⋅ 10−2, 𝑢(𝛼) = 0,00027 ⋅ 10−2, 𝑛 = 1
## p137
Analogni merilni pretvorniki in prireditev signalov 137
136.) Kolikšno merilno impedanco 𝒁𝒐𝒔 = |𝒁𝒐𝒔| =? predstavlja osciloskop s frekvenčno kompenzi-
rano sondo pri frekvenci 𝟓𝟎𝟎𝐤𝐇𝐳? Kapacitivnost in upornost konice sonde znašata 𝑪𝐤𝐨𝐧 = 𝟏𝟎𝐩𝐅 oz.
𝑹𝐤𝐨𝐧 = 𝟗𝐌𝛀. Osciloskop ima notranjo upornost 𝑹𝑽 = 𝟏𝐌𝛀 ter kapacitivnost 𝑪𝑽 = 𝟏𝟔𝐩𝐅. Kolikšno
je delilno razmerje sonde? Narišite nadomestno vezje sonde z osciloskopom.
Nadomestno vezje sonde z osciloskopom je naslednje:
Če ne upoštevamo kapacitivnosti kabla ter nastavljene kapacitivnosti priključka, sonda ni kompenzirana, saj
𝐶kon𝑅kon ≠ 𝐶𝑉𝑅𝑉. Ker te vrednosti niso podane, lahko impedanco izrazimo kot razmerje med napetostjo in
tokom na vhodu:
 𝑍kon
 𝑍𝑜𝑠 = 𝑈1 = 𝑈1𝑍kon =
 𝐼𝑜𝑠 𝑈1 − 𝑈2 1 − 𝑈2/𝑈1
Pri tem je 𝑍kon impedanca konice sonde, sestavljena iz vzporedno vezane kapacitivnosti in upornosti konice. Ker
je sonda kompenzirana, razmerje 𝑈2/𝑈1 določa le uporovni delilnik:
 𝑍kon
 𝑍𝑜𝑠 =
 1 − 𝑅𝑉/(𝑅kon + 𝑅𝑉) = 𝑍kon(𝑅𝑅kkoonn + 𝑅𝑉)
 𝑅kon + 𝑅𝑉
 𝑍𝑜𝑠 =
 1 + 𝑗𝜔𝑅kon𝐶kon
Obremenitev pri 10 MHz tako znaša:
 𝑅kon + 𝑅𝑉
 √
 |𝑍𝑜𝑠| =
 1 + (𝜔𝑅kon𝐶kon)2
 10 MΩ
 =√
 1 + (2𝜋 ⋅500 kHz ⋅ 9 MΩ ⋅ 10 pF)2 = 35368 Ω
Delilno razmerje kompenzirane sonde znaša:
 𝑈1
 = 𝑅kon + 𝑅𝑉 = 9 MΩ + 1 MΩ = 10 oz. 10 ∶ 1
 𝑈2 𝑅𝑉 1 MΩ
## p138
Analogni merilni pretvorniki – merilni mostiči 138
137.) Izračunajte, kolikšno napajalno napetost mostiča potrebujemo, da bomo lahko v četrtinskem
Wheatstonovem mostiču kot ničelni indikator uporabljali voltmeter z ločljivostjo 𝟏𝐦𝐕 tako, da bo
spreminjanje upornosti opazno na voltmetrovem prikazovalniku. Upornost bomo spreminjali v
korakih po 𝟐𝟎𝛀 do največ 𝟏𝟎𝟎𝛀, uravnovešen mostič pa vsebuje 𝟏𝐤𝛀 upore.
Poenostavljena karakteristična enačba za četrtinski Wheatstonov mostič je:
 Δ𝑅
 𝑈5 ≈ 1
 4𝑈0 𝑅
Voltmetrovo ločljivost 1 mV bomo izkoristili takrat, ko bo sprememba upornosti Δ𝑅 = 20 Ω povzročila 1 mV spre-
membe na voltmetru.
 𝑅
 𝑈0 ≈4𝑈5
 Δ𝑅 = 4 ⋅1 mV12 0kΩ = 0,2 V
𝑈0 mora biti najmanj 200 mV. Iz točne karakteristike je za zadnji korak 80 Ω → 100 Ω sicer potrebnih najmanj
218,4 mV (idealni voltmeter).
## p139
Analogni merilni pretvorniki – merilni mostiči 139
138.) S pomočjo treh 𝟏𝐤𝛀 uporov in uporovnega termometra, ki so del četrtinskega Wheatstono-
vega mostička, merimo temperaturo v žarilni peči. Uporabljeni uporovni termometer ima karak-
teristiko 𝑹 = 𝟏𝟎𝟎𝟎𝛀+(𝟏𝛀/𝟏𝟎𝟓𝟎◦𝐂)⋅𝑻. Za koliko se spremeni prikaz voltmetra v diagonali mostička,
če damo senzor v žarilno peč s temperaturo 𝟏𝟎𝟓𝟎◦𝐂? Temperatura okolice je 𝟐𝟑◦𝐂, mostiček pa je
napajan s 𝟒𝐕.
Izračunamo vrednosti upornosti uporovnega termometra pri pogojih okolice in v žarilni peči.
 1 Ω
 𝑅(23 ◦C) = 1000 Ω +
 1050 ◦C 23 ◦C = 1000,02 Ω
 1 Ω
 𝑅(1050 ◦C) = 1000 Ω +
 1050 ◦C 1050 ◦C = 1001,00 Ω
Iz enačbe četrtinskega mostička, ki je napajan z 𝑈0 = 4 V, izpeljemo odklon voltmetra 𝑈5.
 Δ𝑅 0,02 Ω
 𝑇 = 23 ◦C ∶ 𝑈5 = 𝑈0
 4 𝑅 = 44V 1000 Ω = 0,02 mV
 Δ𝑅 1 Ω
 𝑇 = 1050 ◦C ∶ 𝑈5 = 𝑈0
 4 𝑅 = 44V1000 Ω = 1,00 mV
 Δ𝑅 = 1001,00 Ω − 1000,02 Ω = 0,98 Ω
 Δ𝑈5 = 1,00 mV − 0,02 mV = 0,98 mV
Iz zgornjih izračunov lahko ugotovimo, da se je termometru upornost povečala za Δ𝑅 = 0,98 Ω in napetost diago-
nale mostička pa za Δ𝑈5 = 0,98 mV.
## p140
Analogni merilni pretvorniki – merilni mostiči 140
139.) Zapišite popolni merilni rezultat za upornost 𝑹𝒙, ki jo " ! "
 $ %
merimo z aktivnim mostičem z dvema napetostnima viroma,
 + !
ob upoštevanju spodaj navedenih podatkov vključno z ločlji-
 !" # !&
vostjo ničelnega indikatorja.
 +
 𝜹𝒒 = (𝚫𝑼𝐕)𝒒(𝑼𝟏−𝟏 + 𝑼𝟐−𝟏)
𝑼𝟏 = 𝟓,𝟕𝟐𝟐𝐕; razširjena relativna merilna negotovost (𝒌 = 𝟐): 𝑾(𝑼𝟏) = 𝟎,𝟐%
𝑼𝟐 = 𝟏,𝟐𝟔𝟏𝐕; 𝒎𝑼 = ±𝟎,𝟏𝟓%
Mejni pogrešek ničelnega indikatorja – voltmetra: 𝑴𝐍 = ±(𝟎,𝟐% ⋅ 𝑼 + 𝟎,𝟐% ⋅ 𝑼𝐃 + 𝟑𝐝𝐢𝐠), 𝟏𝐝𝐢𝐠 = 𝟏𝐦𝐕
Referenčni upor je 𝑹𝐍 = 𝟏𝟎𝟎,𝟎𝟎(𝟏 ± 𝟓⋅ 𝟏𝟎−𝟒) 𝛀
Upornost izmerimo tako, da uravnovesimo mostič s spreminjanjem napetosti dveh virov 𝑈1 in 𝑈2, dokler ničelni
indikator – voltmeter – ne kaže 0 V.
V ravnovesju velja enačba:
 𝑈1
 𝑅𝑥 = 𝑅N = 100,00 Ω ⋅ 5,722 V
 𝑈2 1,261 V = 453,767 Ω
Ker 𝑅𝑥 posredno določimo iz 𝑅N, 𝑈1 in 𝑈2, bo njena skupna negotovost sestavljena iz prispevkov teh neposredno
merjenih veličin. Dodati je potrebno še prispevek negotovosti zaradi ločljivosti mostiča, ki znaša:
 𝑤(𝑅𝑥) = 𝛿𝑞
 2√3,
pri čemer (Δ𝑈V)𝑞 pomeni ločljivost ničelnega indikatorja, ki znaša 1 dig = 1 mV.
Relativna standardna negotovost za 𝑅𝑥 tako znaša:
 √
 2 2 2 2
 𝑢(𝑅𝑥) 𝑢(𝑅N) 𝑢(𝑈1) 𝑢(𝑈2) 𝛿𝑞
 =
 𝑅𝑥 [ ] + [ 𝑈1 ] + [ 𝑈2 ] + [2√3]
 𝑅N
 √
 2 2 2 2
 𝑊(𝑈1) 𝑚𝑈 (Δ𝑈V)𝑞(𝑈−1 + 𝑈−1
 𝑚𝑅N ⋅𝑅N 1 2 )
 =
 [ √3 ] + [ 𝑘 ] + [√3 ] + [ 2√3 ]
 𝑅N
 √
 2 2 2 2
 5 ⋅10−4 2 ⋅10−3 15 ⋅10−4 1 mV ⋅(1/5,722 V + 1/1,261 V)
 =
 [ √3 ] + [ 2 ] + [ √3 ] + [ 2√3 ]
 = 1,383 ⋅10−3
Zapišimo še absolutno negotovost 𝑅𝑥:
 𝑢(𝑅𝑥) = 𝑅𝑥 ⋅1,383 ⋅10−3 = 0,627 Ω
ter zaokrožen popolni merilni rezultat:
 𝑅𝑥= 453,77 Ω, 𝑢(𝑅𝑥) = 0,63 Ω, 𝑛= 1
## p141
Analogni merilni pretvorniki – merilni mostiči 141
140.) Določite meje relativne spremembe upornosti pri četrtinskem, dvočetrtinskem, polovičnem
in polnem mostiču, da ostanejo nelinearnosti karakteristik pod dvema odstotkoma! (𝑹𝟏 = 𝑹𝟐 =
𝑹𝟑 = 𝑹𝟒 = 𝑹, 𝑹𝐕 ≫ 𝑹). Pokažite z enačbami. Vezje napajamo z idealnim tokovnim virom.
 𝑹𝟏𝑹𝟒−𝑹𝟐𝑹𝟑
 𝑼𝟓 = 𝑰𝟎
 𝑹𝟏 + 𝑹𝟐 + 𝑹𝟑 + 𝑹𝟒
Pri četrtinskem mostiču se spreminja samo en upor (npr. 𝑅1):
 𝑅⋅Δ𝑅
 𝑈5 = 𝐼0
 4𝑅 + Δ𝑅
Idealna linearna karakteristika četrtinskega mostiča, oziroma poenostavljena enačba četrtinskega mostiča je:
 Δ𝑅
 𝑈5′ = 𝐼0
 4
Nelinearnost je pogrešek med realno in idealno karakteristiko mostiča in znaša 2
 4𝑅 4
 𝑒= 𝑈5 −1 =
 𝑈′ 4𝑅 + Δ𝑅 − 1 = 4 + Δ𝑅/𝑅 − 1
 5
 |𝑒| < 0,02
Od koder sledi mejna vrednost relativne spremembe upornosti:
 Δ𝑅
 𝑅 ≐ 0,081
Pri polovičnem mostiču se spreminjata upora v sosednjih vejah (npr. 𝑅1 in 𝑅3) v nasprotno smer:
 (𝑅+ Δ𝑅)𝑅 −𝑅(𝑅 − Δ𝑅) 2Δ𝑅 ⋅𝑅 Δ𝑅
 𝑈5 = 𝐼0 = 𝐼0 = 𝐼0 → linearna karakteristika
 4𝑅 4𝑅 2
Pri dvočetrtinskem mostiču se spreminjata upora v diametralno ležečih vejah (npr. 𝑅1 in 𝑅4) v isto smer:
 (𝑅+ Δ𝑅)(𝑅 + Δ𝑅) − 𝑅2 Δ𝑅(2𝑅 + Δ𝑅) Δ𝑅
 𝑈5 = 𝐼0 = 𝐼0 → linearna karakteristika
 4𝑅+ 2Δ𝑅 2(2𝑅 + Δ𝑅) = 𝐼0 2
Pri polnem mostiču se spreminjata prva dva diametralno ležeča upora (npr. 𝑅1 in 𝑅4) v eno smer in druga dva
diametralno ležeča upora (npr. 𝑅2 in 𝑅3) v drugo smer:
 (𝑅+ Δ𝑅)2 − (𝑅− Δ𝑅)2 4𝑅Δ𝑅
 𝑈5 = 𝐼0 = 𝐼0 = 𝐼0Δ𝑅 → linearna karakteristika
 4𝑅 4𝑅
