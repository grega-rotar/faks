## p1
Elementi komunikacijskih
 sistemov
 1/2 Signali izvorov in komunikacijski kanali
© www.ltfe.org 1
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 4
## p3
Kaj je (tradicionalno bil) komunikacijski sistem?
C. E. Shannon, “A Mathematical Theory of Communication,” Bell Syst. Tech. J.,
vol. 27, no. 3, pp. 379–423, Jul. 1948, doi: 10.1002/j.1538-7305.1948.tb01338.x.
 5
## p4
Kaj je (danes) komunikacijski sistem?
 • Vse od “tradicionalnega”
 −Raznoliki in zmogljivi komunikacijski kanali
 + vidik omrežja
 −Ožičena, brezžična in mobilna
 −Arhitekture omrežij
 −Omrežne storitve
 −Varnost
 + I(K)T
 −Informacijski in komunikacijski vidik sta
 pogosto neločljivo povezana
## p5
Elementi komunikacijskih sistemov
• Signali izvorov • Komunikacijsko omrežje
 −Analogni in digitalni −Elementi, topologije in arhitekture omrežij
 −Analogno digitalna pretvorba
 • Modeli komunikacijskih sistemov
 −Časovna in frekvenčna ponazoritev
 • Omrežne storitve
 signalov
 −Posredovanje podatkov
• Komunikacijski kanal
 • Paketno posredovanje
 −Prenosne poti/linije in gradniki kanala
 • (Tokokrogovno posredovanje)
 −Analogni in digitalni
 −Druge omrežne storitve
 −Signali/simboli/biti
 −Povezavnost
 −Kapaciteta komunikacijskega kanala
 7
## p6
Signali izvorov in
 komunikacijski kanali
© www.ltfe.org 8
## p7
Primer: Analogni izvor + analogni kanal
 • Ali to je komunikacijski sistem?
 • Kaj je izvorni signal?
 • Kaj je prenosna pot?
 • Kaj je signal na prenosni poti?
 • Ali sta izvori in signal na prenosni poti
 enaka?
 9
## p8
Primer: Analogni izvor + analogni kanal
 Izvor Ponor
 oizvorni(t) sizvorni(t)
 Izvorni pretvornik Izvorni pretvornik
 opretvorjeni(t) spretvorjeni(t)
 Analogni
 komunikacijski
 kanal
 Oddajno vezje Sprejemno vezje
 oddani(t) sprejeti(t)
 Prenosna pot
## p9
Signali izvorov
 12
## p10
Signali na izvoru
Analogni Diskretni
• Zvezna funkcija: oizvorni 𝑡 • Niz znakov:
 oizvorni 𝑖
 − Časovno oizvorni = {𝑥1, 𝑥2, 𝑥3, 𝑥4, … }
 − Amplitudno
 • Binarni signal:oizvorni = {0,1}
 𝑜𝑚𝑖𝑛≤ oizvorni ≥𝑜𝑚𝑎𝑥
 • Izvor je že sam posebi diskreten oz.
• Analogni signal ene fizikalne veličine lahko
 binaren
 pretvorimo v analogni signal druge veličine
 • Primer:
• Primer:
 − Datoteka, ki jo streže strežnik
 − Človeški govor: mikrofon pretvori glas
 (nihanje zračnega tlaka) v nihanje električne
 napetosti
• Za prenos po digitalnem kanalu je potrebna
 analogno/digitalna pretvorba
 13
## p11
Opisi in delitev signalov
 Analogni in digitalni signali
Časovni in frekvenčni opis
signalov
• Isti signal lahko predstavimo z njegovim: • Možnosti digitalne obdelave signalov
 − Časovnim potekom (kot funkcija časa)
 • Prednosti digitalnega zapisa pri:
 • Je bližji človekovemu dojemanju.
 − Komunikaciji
 − Frekvenčnimi potekom (kot funkcija
 −Shranjevanju podatkov
 frekvenčnih komponent)
 • Z njim bistveno lažje razložimo mnoge • Pretvorba iz ene v drugo obliko: AD/DA
 vidike, vpliva in posledice signalov pri
 konverzija
 komunikacijah.
 • AD pretvorba signala deloma spremeni.
• Pretvorba iz ene v drugo obliko:
 Pri ponovni DA pretvorbi ne dobimo
 (Inverzna) Fourierova transformacija
 popolnoma identičnega signala.
• Pretvorba ne spremeni signala; ne glede
 na obliko opisa gre za isti signal.
 15
## p12
Časovna in frekvenčna
 ponazoritev analognih
 signalov
© www.ltfe.org 16
## p13
Fourierova transformacija
https://dibsmethodsmeetings.github.io/fourier-transforms/ 17
## p14
Fourierova transformacija: delovanje
https://dibsmethodsmeetings.github.io/fourier-transforms/ 18
## p15
Orodja za opazovanje signalov
Osciloskop Frekvenčni analizator
 22
## p16
23
## p17
Analogno in digitalno
 24
## p18
Prednosti digitalnega zapisa informacij
• Možnost digitalne obdelave • Učinkovitejše shranjevanje
 − Kompresija − Potrebnega manj prostora za shranjevanje
 • izgubna, neizgubna − Robustnost ob morebitnih napakah v
 shranjenih zapisih
 − Zaščita pred napakami
 • detekcija in korekcija napak − Varnost – šifriranje vsebine
 −Varnost −….
 • Učinkovitejši prenos
• Shranjevanje in prenos informacij v − Zadostujejo komunikacijski kanali z nižjo
 kapaciteto kot pri analognem prenosu,
 digitalni obliki je (danes)(zato) izrazito
 zato …
 prevladujoč
 − … omogočajo večjo kapaciteto celotnega
 sistema
 − Večja odpornost na napake, delovanje v
 slabših razmerah na prenosni poti kot pri
 analogni komunikaciji
 − Komunikacijska varnost, tajnost, …
 25
## p19
Analogno-digitalna
 pretvorba
 + tudi digitalno-analogna
© www.ltfe.org 28
## p20
Digitalizacija: analogno <-> digitalno
A/D D/A
• Dva koraka:
 1. Amplitude vzorcev nizamo v enakih
 1. (Časovno) vzorčenje analognega časovnih intervalih, kot smo jih vzorčili
 signala
 (časovno diskreten signal)
 • Signal frekvenčno omejimo – filter
 2. Ta signal filtriramo čez filter
 • Nyquist-Shannonov (3.) teorem: o
 vzorčenju
 2. Kvantizacija časovnih vzorcev
 • Amplitudi posameznega vzorca določimo
 ustrezen velikostni kvant; število kvantov
 je končno, tipično 2n
 • Kvantizacijski šum
• Primer:
 − AD pretorba govornega signala [0-4kHz] v
 64 kb/s podatkovni tok
 29
## p21
1. Vzorčenje
 • Vzročenje je zajem vzorcev signala ob • Primer
 diskretnih časih − Če je:
 • fmax=4000 Hz
 • Najvišjo frekvenco v signalu fmax omejimo
 − Potem je najnižja vzorčevalna frekvenca:
 s filtrom
 • fvz=8000 Hz
 • Vzorčevalna frekvenca fvz je pogojena z
 Oz:
 lastnostmi signala:
 • Tvz=1/fvz= 125 µs
 𝑓𝑣𝑧 >= 2 ∙𝑓𝑚𝑎𝑥
 Oz:
 𝑇𝑣𝑧 = 1/𝑓𝑣𝑧
 30
© www.ltfe.org
## p22
Aliasing - prekrivanje
Postopek vzorčenja Različne frekvence vzorčenja
https://www.goseeko.com/blog/what-is-the-aliasing-effect/
 31
## p23
Analogni govorni signal
 0 1 ms 2 ms
 32
## p24
Digitalizacija govornega signala: vzorčenje
 125
 µs
 fvz=8000 Hz
 Vzorčenje 0 1 ms 2 ms
 Tvz=1/fvz= 125µs
 33
© www.ltfe.org
## p25
2. Kvantizacija
 • Zvezno vrednost velikosti posameznega (časovnega) vzorca kvantiziramo
 • Izberemo končno število možnih amplitud signala in velikost vzorca „zaokrožimo“ na
 najbližjo od teh vrednosti
 • Zaradi zaokroževanja, kvantizirane amplitude niso popolnoma enake zveznim amplitudam
 − To povzroči degradacijo signala
 − Imenujemo jo tudi kvantizacijski šum
 34
© www.ltfe.org
## p26
Digitalizacija govornega signala: kvantizacija
 011
 010
 001
Vsem zveznim
vrednostim v istem
 000
kvantu priredimo isto
kvantizirano (binarno)
 100
vrednost)
 101
 110
 101
 111
 0 1 ms 2 ms
 35
© www.ltfe.org
## p27
Digitalizacija govornega signala: kvantizacija
 011
 010
 001
 000
 100
 101
 110
 111
 23 = 8 možnih amplitud 0 1 ms 2 ms
 Kvantizacija
 36
© www.ltfe.org
## p28
38
## p29
Digitalizacija govornega signala: kvantizacija
 011
 010
 001
 000
 100
 101
 110
 111
 3 bit/vzorec; 8000 kHz
 0 1 ms 2 ms
 000 101 101 100 000 001 000 000 000
 39
© www.ltfe.org
## p30
Digitalno analogna pretvorba
 • Poznamo:
 1. Število bitov za kvant (=3)
 2. Vzorčevalno frekvenco (=8000 Hz)
 3. Digitalizirane vrednosti: 000 101 101 100 000 001 000 000 000 …
 • Tvorimo časovno diskretne pulze glede na digitalizirane vrednosti
 • Ta signal filtriramo z nizkoprepustnim sitom z mejo 4000 Hz
 40
© www.ltfe.org
## p31
Izvor Ponor
 oizvorni(t) sizvorni(t)
Izvorni pretvornik Izvorni pretvornik
 opretvorjeni[h] spretvorjeni[i]
Izvorni kodirnik Izvorni dekodirnik
 oinformacijski[i] sinformacijski[i]
 Vprašanja:
 • Kakšen je izvor (A ali D)?
 • Kdo vrši AD in kdo DA
 pretvorbo?
 https://forms.office.com/e/wpRMkfgBfs
 Digitalni komunikacijski kanal
 41
## p32
Komunikacijski kanal
Fizični prenos signalov in informacij
 42
## p33
Komunikacijski kanal
 Komunikacijski kanal
 43
## p34
Prenosna pot: fizično poveže izvor in ponor
 44
## p35
Oddajnik – Prenosna pot - Sprejemnik
• Prenosne poti
 − Kovinski vodniki, optična vlakna, zrak, voda, …
 − Ožičeno/brezžično
 − Različne fizikalne lastnosti, različne dolžine, …
• Signali na prenosni poti
 − So fizikalne veličine, se spreminjajo s časom
 − Podlegajo vsem zakonom fizike!
• Oddajnik in sprejemnik
 − Morata biti usklajena za uspešen prenos informacij
 45
## p36
Digitalni komunikacijski
kanal in podatkovna
povezava
Komplementrana vidika povezaovanja
 46
## p37
Fizični in podatkovni vidik komunikacije
L1: Fizični prenos L2: Podatkovna povezava
• (Digitalni) komunikacijski kanal
 • V prenašanih bitih „organizira“ podatke,
 − Prenos bitov prek fizičnega medija za (funkcije so opcijske):
 −Dvosmernost ter sočasna uporaba
• Specifike uporabljenega fizičnega medija
 komunikacijskega kanala za več naprav
• Specifike signalov
 − Naslavljanje izvorov in ponorov
• Kapaciteta kanala
 − Sinhronizacija oddaje in sprejema
 − Kontrola posredovanja podatkov
 − Detekcija in korekcija napak v podatkih
• Obvezen sestavni del, brez fizičnega • Tipičen sestavni del, lahko zelo
 prenosa ne gre!
 minimalističen.
 47
## p38
Digitalni komunikacijski
kanal
 48
## p39
Prenos signalov po digitalnem kanalu
V izvoru (pred kanalom) V kanalu
 • Kanalski kodirnik
• Pretvorba izvornega signala
 − Opcijsko
 − Npr. iz nihanja tlaka v napetost
 − Zanesljivost prenosa, zaznava in doprava napak
 − Analogno-digitalna pretvorba
 − Potrebujemo redundanco
 − Z dobrim kanalskim kodiranjem (načrtovanje in
• Izvorni kodirnik
 izdelava) se skušamo približati (teoretični)
 zmogljivosti komunikacijskega kanala
 − Izločanje nerelevance v informacijskem
 nizu
 • Signalni generator
 − Za oblikovanje frekvenčnega spektra signala
 − Za enostavnejšo sinhronizacijo oddajnika in
 sprejemnika
 • Modulator oz. mešalnik
 − Opcijsko
 • Oddajno vezje
 49
## p40
Izvor Ponor
 oizvorni(t) sizvorni(t)
Izvorni pretvornik Izvorni pretvornik
 opretvorjeni[h] spretvorjeni[i]
Izvorni kodirnik Izvorni dekodirnik
 oinformacijski[i] sinformacijski[i]
Kanalski kodirnik Kanalski dekodirnik
 okodirani[j] skodirani[j]
 Signalni generator Odločitveno vezje
 Digitalni
 osimboli(t) ssimboli(t)
 Modulator oz. komunikacijski Demodulator oz.
 mešalnik mešalnik
 kanal
 omodulirani(t) smodulirani(t)
 Oddajno vezje Sprejemno vezje
 oddani(t) sprejeti(t)
 Prenosna pot
 50
## p41
Generiranje diskretnih
signalov
• Signalni generator: pretvori bitni niz v (diskretni signal)
• Diskretni signal je (še) vedno analogna fizikalna veličina
 51
## p42
Demo: digitalni komunikacijski kanal
## p43
Signalni generator
 • Izhodišče je binarni niz, ki ga želimo prenesti prek digitalnega kanala. Z binarnim nizom je
 npr. zapisano naše sporočilo.
 − Binarni niz se more širiti po prenosni poti. Širijo se lahko samo fizikalni signali!
 • Signalni generator: pretvorba binarnega niza v signal (in nazaj)
 − Določimo knjižnico simbolov (nabor možnih sestavnih delov bodočega signala).
 − Glede na zaporedje v binarnem nizu iz knjižnice izbiramo (angl. keying) ustrezne simbole in jih
 nizamo enega za drugim.
 − Niz tako izbranih simbolov je signal.
 • Pri tem velja še:
 − En simbol lahko "nosi" en ali več bitov informacije.
 − Simbolna hitrost ni nujno enaka bitni hitrosti.
 53
© www.ltfe.org
## p44
Primer: Analogni izvor + enostaven digitalni kanal
 Izvor Ponor
 oizvorni(t) sizvorni(t)
 Izvorni pretvornik Izvorni pretvornik
 opretvorjeni[h] spretvorjeni[i]
 oinformacijski[i] sinformacijski[i]
 Signalni generator Odločitveno vezje
 Digitalni
 komunikacijski
 osimboli(t) ssimboli(t)
 kanal
 Oddajno vezje Sprejemno vezje
 oddani(t) sprejeti(t)
 Prenosna pot
 54
## p45
BFSK in FSK oddajnik
 55
© www.ltfe.org
## p46
Različne druge možnosti za "izdelavo" simbolov
 • ASK – simboli se razlikujejo po amplitudi
 • FSK – simboli se razlikujejo po frekvenci
 • PSK – simboli se razlikujejo po fazi
 • QAM – simboli se razlikujejo po amplitudi
 in fazi
 • Večnivojsko kodiranje, npr:
 − Po dva bita zakodiramo v en štirinivojski
 signal (knjižnica simbolov ima štiri
 element)
 56
© www.ltfe.org
## p47
Primer: BFSK
 • F: frekvenčno kodiranje - simboli se • Naloga:
 razlikujejo glede na frekvenco
 • Narišite prvih 5ms časovnega poteka
 • BF: binarno frekvenčno kodiranje – signala, ki ga dobimo s kodiranjem bitnega
 uporabljamo samo dva različna simbola niza 10011.
 − Obvezno enote na x- in y- osi!
 • Knjižnica simbolov:
 • Narišite frekvenčni spekter tega signala.
 − Simbol 1: fs1=100kHz, Ts1=1ms, As1=1V
 − Simbol 2: fs2=120kHz, Ts2=1ms, As2=1V
 • Premislite in odgovorite:
 • "Keying": dogovor o mapiranju (vhodnih) − Kakšne možnosti za povečevanje bitne
 binarnih vrednosti v simbole: hitrosti imamo, kaj so lahko omejitve
 posamezne od teh možnosti?
 − „1" <-> Simbol 1
 − „0" <-> Simbol 2
 • Poleg frekvence, je lahko spremenljiva
 veličina v simbolih tudi amplituda (ASK),
 faza (PSK) in njihove kombinacije (npr.
 QAM).
 57
© www.ltfe.org
## p48
Kanalsko kodiranje
 66
## p49
Irelevanca in reduncanca
 Napaka pri prenosu
 Izločanje irelevance Dodajanje redundance Prenos Korekcija napake
 Izvorno kodiranje Kanalsko kodiranje Kanalsko dekodiranje
 67
## p50
Kapaciteta
komunikacijskega kanala
 68
## p51
Maksimalna kapaciteta komunikacijskega kanala
• Odvisnost od pasovne širine ter razmerja signal-šum • Nivo koristnega sprejetega signala
 − C – maksimalna kapaciteta kanala (bitna lahko povečamo na tri načine:
 hitrost) [bit/s] − s povečanjem efektivne izsevane
 − B – pasovna širina frekvenčnega pasu, ki je na voljo moči
 − z nižanjem šumnih lastnosti
 − S – moč signala pri sprejemu
 sprejemnika
 − N – moč šuma pri sprejemu
 − z uporabo anten z večjim dobitkom
 B = konst.
 Shannon–Hartley
 - Kapaciteta kanala [bit/s]
 Moč signala, S
 Visoke bitne hitrosti dosežemo z:
 1. visokim razmerjem S/N (omejuje ga visok N)
 2. visokimi pasovnimi širinami (omejuje ga fn)
 69
## p52
C
 ≈ ≈
Omejitve: fizikalne, tehnične, finančne
 Presek:
 1. Omejitve, ki jih pogojuje narava (in Shannon)
 (maksimalna kapaciteta kanala)
 2. Omejitve, kaj znamo narediti inženirji
 3. Denar za nakup opreme
 C
 C
Komunikacijski kanal 1 Komunikacijski kanal 2 Komunikacijski kanal 3
 70
## p53
“Hitrost komunikacije”
 71
