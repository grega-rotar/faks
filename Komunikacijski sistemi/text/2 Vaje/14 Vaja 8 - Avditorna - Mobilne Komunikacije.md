## p1
Mobilne komunikacije
 Uvod v laboratorijske vaje
 Predmet: Komunikacijski sistemi
 viš. pred. dr. Andrej Štern
© www.ltfe.org 1
## p2
Namen vaje „Mobilne komunikacije“
 • Spoznavanje
 − uporabniških podatkovnih hitrosti in zakasnitev vseh dosegljivih tehnologij 2G-5G
 − enot za prenosno hitrost in velikost datotek (k/M/Gbit/s, k/M/GB)
 − lastnosti sprejetih signalov mobilnih omrežij (vpliv oddaljenosti, zasedenosti, slabljenja, ovir)
 − signalnih enot in razmerij (W, dBm, mnogokratniki, dB)
© www.ltfe.org 2
## p3
Več informacij o pridobivanju vrednosti sprejemnih
 signalov za vaš telefon si pred začetkom vaj
 poiščite na spletu, saj bo sam termin vaj
 namenjen meritvam in rezultatom meritev, ne pa
 Meritev podatkovnih hitrosti
 nastavitvam telefonov.
 LTE
 UMTS
 GSM
 Približna poraba podatkov:
 2G: <1 MB, 3G: ~13 MB, 4G: > 50 MB
 • Nastavitve 2G/3G/4G/5G in WLAN prenosa
 − izbira načina 2G/3G/4G/5G (lasten terminal)
 −omogočanje podatkovnega prenosa
 − WLAN ima prednost pred mobilnimi prenosi
 • Uporaba namenskega programa
 − AKOS Test Net ali Speedtest (OOKLA) - prenos UL/DL+ ping
© www.ltfe.org 3
## p4
Zapisi podatkovnih hitrosti in velikosti datotek
 • Biti in okteti (bajti, angl. bytes)
 −b je oznaka za BIT, B je oznaka za BYTE
 − združevanje oktetov s predponami (potenca 2n, n=10, 20, 30, 40)
 • 1 kB(yte) = 1024 B(bytes) = 8192 b(its)
 • 1 MB = 1024 kB = 1.048.576 B = 8.388.608 b
 • 1 GB = 1024 MB = 1.048.576 kB = 1.073.741.824 B = 8.589.934.592 b
 • 1 TB = 1024 GB = 1.048.576 MB = 1.073.741.824 kB = 1.099.511.627.776 B = 8.796.093.022.208 b
 • Podatkovne hitrosti navajamo v bit/s (bps je tuj izraz, najden v literaturi)
 • kilo: predstavlja 1000 osnovnih enot (103) => 1 kbit/s = 1000 bit/s
 • mega: predstavlja 1000*1000 osnovnih enot (106) => 1 Mbit/s = 1000 kbit/s = 1.000.000 bit/s
 • giga: predstavlja 1000*1000*1000 osnovnih enot (109) => 1.000.000 kbit/s = 1.000.000.000 bit/s
© www.ltfe.org 4
## p5
Primeri časa prenosa
 • Primer 1: Datoteko velikosti 10 kB prenašamo s hitrostjo 1200 bit/s. Koliko sekund bo
 trajal prenos (brez dodatnih izgub in režije)?
 − Rešitev: 68,2 s
 • Primer 2: Kakšno povprečno hitrost povezave potrebujemo, da datoteko velikosti 1 GB
 prenesemo v zgolj 10 sekundah (brez dodatnih izgub in režije)?
 − Rešitev: 858,993 Mbit/s
© www.ltfe.org 5
## p6
Opazovanje lastnosti sprejema mobilnih omrežij
 • Meritev mobilnih omrežij v domači okolici
 − telefone je potrebno „zakleniti“ na določeno omrežje (2G/3G/4G/5G)
 • Android: Nastavitve - Brezžično & omrežje - Mobilna omrežja - Omrežni način ali podobno -> Samo 2G/GSM
 • iPhone: Settings - Mobile Data - Mobile Data Options - Enable (izberite tip omrežja)
 Ne omogoča
 − meritev omrežij GSM v dobrih, srednjih in slabih radijskih okoljih
 zaklepa zgolj
 • Android 1: Nastavitve - Vizitka telefona/O telefonu - Status - Moč signal na 4G
 • Android 2: Nastavitve - O telefonu - Stanje - Stanje kartice SIM
 • iPhone: potrebno vklopiti t.i. »Field Test« z vnosom kode *3001#12345#*
 − opazovanje spreminjanja signala med premikanjem
 Moč [dBm] Signal [ASU] Št. črtic Moči v mW, uW, nW, pW
 (izračun brez kalkulatorja!)
 Različna oblika zapisa sprejemne moči
 Lok. A
 Lok. B
 Lok. C
© www.ltfe.org 6
## p7
Zapis sprejemne moči na telefonih
 • dBm in ASU (delovna enota za sprejemni signal)
 − relacija med dBm in ASU: P[dBm] = 2 x ASU - 113 (za GSM)
 • pri ASU = 0 znaša signal -113 dBm (absolutno najnižja izmerjena vrednost)
 • pri ASU = 31 znaša signal -51 dBm, kar je dober signal (npr. ob oknu blizu BS)
 • realne vrednosti P znašajo od -10 dBm zraven antene do -100 dBm
 +43 dBm (izhodna moč bazne postaje GSM)
 40
 − velja le za omrežje GSM
 30
 • UMTS, LTE in NR (5G) uporabljajo drugo skalo 20
 Velja le za GSM!
 10
 • nujen zaklep telefona na omrežje GSM
 0 +0 dBm (natanko 1 mW)
 Ogled signalov pod vizitko -10
 telefona na OS Android -20
 Tudi signal WiFi zraven usmerjevalnika!
 Odličen signal -30
 Najboljši izmerjeni signal na vajah
 -40 (tega nekateri Androidi ne znajo več prikazat)
 -50 -51 dBm (maksimum za ASU, ASU = 31)
 -60 Dinamično območje sprejemnika GSM
 Za LTE !!!
 Dober signal
 -70 (obseg cca 90 dB)
 -80
 Slab signal -90 Prikaz signalnih črtic na zaslonu
 -100
 Lestvica za LTE: dBm = ASU - 141, -110
 -113 dBm (minimum za ASU, ASU = 0)
 ASU se nahaja na intervalu 1-96
 -120
© www.ltfe.org 7
## p8
Zapis jakosti zvoka
 • Meritev in primerjava moči signalov mobilnih omrežij
 − W - Watt, enota za moč, poznana iz fizike
 − dB - tako zapišemo tudi „enoto“ jakosti zvoka oz. zvočni tlak (ni moč)
 • logaritemsko razmerje med merjeno vrednostjo in referenco
 • uporaba logaritma zaradi obsežnega dinamičnega območja
 • pri zvoku je referenca SPL postavljena na 20 µPa @ 1 kHz pri mladi osebi
 p = Izmerjena vrednost
 p0 = Referenčna vrednost
 Po deljenju se krajšajo enote
 Rezultat predstavi, kolikokrat
 več od reference je naš signal
 Pri 10-kratnem povečanju zvočnega tlaka
 se zvok poveča za 20 dB
 Vir: http://www.iucbeniki.si/nar7/2030/index1.html
© www.ltfe.org 8
## p9
Logaritemski zapisi in enote
 • dB, dBm, dBW pri radijskih (in žičnih) signalih
 − dB - mnogokratnik, dobljen z 10*log10(P1/P2), brez enote
 • uporaben za primerjavo, npr. koliko krat je signal BS1 večji od BS2 -> 10*log10(PBS1/PBS2)
 − dBm - moč, izražena kot 10*log10(P1/Pref), kjer je Pref = 1 mW (1 W pri dBW)
 • primerjamo izmerjen signal z znano referenco, ne splošen signal katerekoli vrednosti
 − posebnosti: [dBm]+[dB] , [dBm]-[dB] , [dBm]+[dBm] , [dBm]-[dBm]
 = [dBm] = [dBm] ~ W2 (moč na kvadrat) = [dB]
 Dodatne razlage na YT: https://www.youtube.com/watch?v=ePtFD3z8WwU
© www.ltfe.org 9
## p10
Posebnosti uporabe dBm
 • Računanje z računalnikom
 • Računanje brez pomočnikov (na vajah, na izpitu)
 − dopustni približki Vsak zapis dB ali dBm predstavite
 kot vsoto ali razliko ±n*10 ± m*3
 • če je moč 2x večja od 1 mW: P[dBm] = 3,01 dBm ~ 3 dBm
 • če je moč 2x manjša od 1mW: P[dBm] = -3,01 dBm ~ -3 dBm
 Primer 1: 27 dB = +3*10 dB - 1*3 dB
 • če je nek signal 3 dB večji, je večji za 1,995-krat ~ 2-krat Primer 2: -64 dBm = -7*10 dBm + 2*3 dB
 • če je nek signal 3 dB manjši, je manjši za 1,995-krat ~ 0,5-krat
 − vprašanja za razmislek Vsakih 10 dB vam prinese 10-kratno
 spremembo, vsakih 3 dB pa 2-kratno
 • ali v praksi sploh obstajajo negativne vrednosti dBm ?
 • koliko mW je 0 dBm ?
 Primer 1: 1,5 W zvišan za 20 dB je 150 W
 • koliko mW je 1 dBm ? Primer 2: 2 W znižan za 3 dB = 1 W
© www.ltfe.org 10
## p11
Primeri
 1. Koliko nW predstavlja izmerjen odčitek -50 dBm?
 2. Koliko krat je signal -43 dBm večji od -60 dBm?
 3. Koliko znaša signal, če osnovo -92 dBm povečamo za 64-krat?
 4. Za koliko krat se razlikujeta dva signala pri razliki 1 dB?
 5. Koliko W (pW, nW, uW, mW) znaša signal -35 dBm?
 VADNICA NALOŽENA NA eFE!
© www.ltfe.org 11
## p12
Koliko nW predstavlja izmerjen odčitek -50 dBm?
 GROBA OCENA
 dBm
 40
 Pri „okroglih“ številkah se nam ni potrebno ukvarjati s 3 dB (m=0)
 30 1 W
 20
 10
 0 1 mW
 -10
 -20
 -30 1 uW
 Rezultat se nahaja 50 dB pod 0 dBm oz. 1 mW
 -40
 -50
 -60 1 nW
 -70
 -80
 -90 1 pW
 -100
 -110
 Vsak zapis dB ali dBm predstavite
 -120 1 fW
 kot vsoto ali razliko ±n*10 ± m*3
© www.ltfe.org 12
## p13
Koliko krat je signal -43 dBm večji od -60 dBm?
 Moč Razmerje
 dBm dB
 Enostavna primerjava dveh moči (W/W) 40 150 1015x
 30 1 W 140
 - rezultat je razmerje, kjer se enote pokrajšajo, ostane dB
 20 130
 10 120 1012x
 0 1 mW 110
 -10 100
 -20 90 109x
 -30 1 uW 80
 -40 70
 -50 60 106x
 razlika = 17 dB
 -60 1 nW 50
 -70 40
 -80 30 1000x
 -90 1 pW 20
 -100 10
 -110 0 1x (isto)
 Vsak zapis dB ali dBm predstavite
 -120 1 fW -10 0.1x
 kot vsoto ali razliko ±n*10 ± m*3
© www.ltfe.org 13
## p14
Koliko znaša signal, če osnovo -92 dBm povečamo za 64-krat?
 Moč Razmerje
 dBm dB
 40 150 1015x
 • Lažje je računati v dB/dBm
 30 1 W 140
 −mnogokratnik pretvorimo v dB (korak 1)
 20 130
 −prvi signal povečamo za to razliko (korak 2)
 10 120 1012x
 − pretvorimo dobljen signal v W (-74 dBm -> ???W) 0 1 mW 110
 -10 100
 -20 90 109x
 -30 1 uW 80
 -40 70
 -50 60 106x
 -60 1 nW 50
 -70 40
 -74 dBm
 2
 -80 30 1000x
 1
 povečanje za 18 dB
 -90 1 pW 20 64x = 26-krat
 -92 dBm
 Ne pozabite preveriti rezultata na desnih premicah! => 6x3dB=18dB
 -100 10
 -110 0 1x (isto)
 Vsak zapis dB ali dBm predstavite
 -120 1 fW -10 0.1x
 kot vsoto ali razliko ±n*10 ± m*3
© www.ltfe.org 14
## p15
Za koliko krat se razlikujeta dva signala pri razliki 1 dB?
 Razmerje
 dB
 Dve možnosti: 150 1015x
 140
 -20 dBm + 7x3 dB = 1 dB
 130
 10 dBm – 3x3 dB = 1 dB <- lažje, manj napake 120
 1012x
 110
 100
 90 109x
 80
 70
 60 106x
 50
 40
 30 1000x
 20
 10
 0 1x (isto)
 Vsak zapis dB ali dBm predstavite
 -10 0.1x
 kot vsoto ali razliko ±n*10 ± m*3
© www.ltfe.org 15
## p16
Koliko W (pW, nW, uW, mW) znaša signal -35 dBm?
 Moč
 dBm
 V takih primerih raje prištevajte +3+3+3+3…. dB kot odštevajte! 40
 30 1 W
 20
 10
 0 1 mW
 -10
 -20
 -30 1 uW
 -40
 -50
 -60 1 nW
 -70
 -80
 -90 1 pW
 -100
 -110
 Vsak zapis dB ali dBm predstavite
 -120 1 fW
 kot vsoto ali razliko ±n*10 ± m*3
© www.ltfe.org 16
