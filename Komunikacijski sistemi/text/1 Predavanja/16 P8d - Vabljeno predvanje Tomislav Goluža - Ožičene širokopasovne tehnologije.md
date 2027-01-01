## p1
Ožičene širokopasovne
tehnologije
Tomislav Goluža, Telekom Slovenije
Ljubljana, Fakulteta za elektrotehniko, 01.12.2026
 1 | Ožičene širokopasovne tehnologije
## p2
Kaj je po tvojem ožičeni širokopasovni dostop?
chatGPT, GPT-6, 27.11.2026:
Ožičeni širokopasovni dostop je način dostopa do interneta, pri katerem se
podatki prenašajo po fizičnem kablu oziroma žični povezavi med uporabnikom
in ponudnikom internetnih storitev.
To pomeni, da je naprava oziroma uporabnik povezan v internet prek fizičnega
prenosnega medija, ne pa prek brezžičnega signala.
 2 | Ožičene širokopasovne tehnologije
## p3
Kaj je po tvojem ožičeni širokopasovni dostop?
Copilot, GPT-5, 27.11.2026:
Po mojem razumevanju je ožičeni
širokopasovni dostop vsak dostop do
interneta, kjer se podatki prenašajo po
fizičnem mediju (kablu) in omogočajo
širokopasovne hitrosti prenosa.
Med ožičene širokopasovne tehnologije
sodijo:
• Optično omrežje (FTTH, FTTB) –
 danes najhitrejša in najbolj
 zmogljiva oblika dostopa.
• xDSL (ADSL, VDSL) – prenos po
 bakreni telefonski parici.
• Kabelski dostop (DOCSIS preko
 koaksialnega kabla) – omrežja
 kabelskih operaterjev.
• Ethernet dostop – neposredna
 podatkovna povezava preko UTP ali
 optičnega kabla.
• Namenske poslovne povezave (VPN,
 leased line, Metro Ethernet ipd.).
 3 | Ožičene širokopasovne tehnologije
## p4
Pregled standardov
 Uvod in kratek zgodovinski pregled
Tehnologija Standard Medij Topologija
ADSL2+ ITU-T G.992.5 (l. 2003) Bakrena parica Namenska bakrena parica (točka–točka)
VDSL2 ITU-T G.993.2, (l. 2006) Bakrena parica Namenska bakrena parica (točka–točka)
 Točka–točka na kratki parici; dinamični TDD
G.Fast ITU-T G.9701 (l. 2014) Bakrena parica (nastavljivo razmerje up/down)
Kabelski internet (DOCSIS CableLabs DOCSIS (3.0: 2006, Optika do vozlišča + koaksialni Deljeni koaksialni segment (več uporabnikov na istem
3.0 / 3.1 / 4.0) 3.1: 2013, 4.0: 2017/2019) kabel (HFC) vozlišču)
 Enorodovno optično vlakno
FTTH točka-točka IEEE 802.3 Ethernet (SMF) Namenska optična povezava točka-točka
 Enorodovno optično vlakno
GPON ITU-T G.984.x (2003 / 2008) (SMF) Deljeni pasivni optični medij; točka-več točk
 Enorodovno optično vlakno Deljeni pasivni optični medij; točka-več točk.
XGS-PON ITU-T G.9807.1 (2016) (SMF) Soobstoj z GPON.
 Enorodovno optično vlakno Deljeni pasivni optični medij; točka-več točk.
50G-PON4 | Ožičene širokopasIoTvUn-eTt eIThUno-TloGgij.e9804.x (2021-)(SMF) Soobstoj z GPON, XGS-PON.
## p5
Po čem se razlikujejo tehnologije dostopa
• Vidik operaterja
 • Zmogljivost in doseg
 • Medij
 • Stabilnost
 • Cena izvedbe in vzdrževanja
 • Združevanje povezav v centralah
• Vidik uporabnika
 • Hitrost/zmogljivost
 • Zakasnitev
 • Stabilnost
 • Naprava pri uporabniku; postavitev, poraba energije, varnost
 • Lokalno domače omrežje; Wi-Fi
 5 | Ožičene širokopasovne tehnologije
## p6
ADSL2+ in VDSL2
• Bakrena parica; hitrost upada z razdaljo
• Presluh od sosedov (več povezav v istem kablu); vpliva na
 hitrost in število napak → stabilnost povezave
• Občutljivost na EM motnje
DSL uporablja:
• Prepletanje (interleaving),
• korekcijo napak,
• frekvenčno modulacijo / večkratni prenos nosilcev (DMT).
Posledice:
• večja zakasnitev,
• večja občutljivost na motnje,
• nihanje hitrosti.
 6 | Ožičene širokopasovne tehnologije
## p7
Optimizacija VDSL2 - Vectoring tehnologija
• VDSL2 vektoriranje na strani aktivnega vozlišča (DSLAM / ulična
 omarica / MSAN) usklajuje signale vseh aktivnih linij v snopu, izmeri
 presluh med njimi in pošlje proti-fazni popravljalni signal, ki presluh
 močno zmanjša ali izniči.
• G.Fast
• Standard, ki je poskušal podaljšati življenjsko dobo bakrene parice.
• Zelo omejen doseg: do 250 metrov
• Hitrosti do okoli 1 Gbps na krajših odsekih.
• Topologija: FTTdp (distribution point) – namestitev na drogu ali v jašku
 7 | Ožičene širokopasovne tehnologije
## p8
DSL – zmogljivost zveze glede na razdaljo
 8 | Ožičene širokopasovne tehnologije
## p9
Optični dostop
Prehod s prenosa podatkov po električnih signalih v bakrenih žicah na prenos
podatkov s svetlobn imi signa li po optičnih vlaknih.
Prednosti:
• Večje hitrosti prenosa podatkov
• Večji doseg
• Manjše zakasnitve
• Večja stabilnost in zanesljivost
• Večja zmogljivost omrežja
• Dolgoročna naložba
• Manjša poraba energije na preneseno količino podatkov
 9 | Ožičene širokopasovne tehnologije
## p10
Topologija optičnega dostopa
 Točka-točka (P2P – Point-to-Point)
 Pri tej arhitekturi je vsaka povezava namenjena
 povezovanju dveh končnih točk. Vsak uporabnik
 ima svojo ločeno povezavo do omrežnega
 vozlišča.
 Značilnosti:
 • Visoka zmogljivost in hitrost povezave.
 • Manjša možnost motenj med uporabniki.
 • Višji stroški, saj je treba zagotoviti ločeno
 povezavo za vsakega uporabnika.
 Točka-več-točk (P2MP – Point-to-Multipoint)
 Pri tej arhitekturi ena osrednja točka povezuje več
Central Office (CO) ONT 1
 uporabnikov. Uporabniki si delijo del omrežne
 ONT 2 infrastrukture in njeno zmogljivost.
 Pasive Splitter
 Značilnosti:
 OLT
 • Visoka zmogljivost in hitrost povezave.
 ONT 3
 • Nižji stroški gradnje in vzdrževanja omrežja.
 • Učinkovitejša uporaba infrastrukture.
 ONT n • Enostavnejša širitev omrežja na več
 uporabnikov.
 10 | Ožičene širokopasovne tehnologije
## p11
Kako združimo povezave več uporabnikov
 DSLAM (Digital Subscriber Line Access Multiplexer)
 Združevanje prometa (multipleksiranje): Povezuje večje število bakrenih naročniških
 vodov (tehnologije ADSL, ADSL2+, VDSL2, G.fast) in promet združi v eno hitro optično
 povezavo (uplink), ki vodi naprej v hrbtenično omrežje ponudnika.
 MSAN (Multi-Service Access Node)
 Podpora več tehnologijam hkrati: V istem ohišju združuje linije za klasično telefonijo
 (POTS/ISDN), širokopasovne bakrene vmesnike (ADSL2+, VDSL2, G.fast) in optične
 vmesnike (GPON, XGS-PON ali GE/10GE optične module).
 Namenski optični dostopovni sistem (OLT / Fiber Access Node)
 • Nižja poraba energije in hlajenja
 • Večja gostota priključkov na enoto prostora
 • Enostavnejše vzdrževanje in nižji OPEX
 11 | Ožičene širokopasovne tehnologije
## p12
Naprava pri uporabniku
 • Modem; terminologija bolj vezana na xDSL tehnologijo
 • Home Gateway (domači oddaljeni prehod); napredna naprava, ki uporabniku ponuja
 napredne funkcionalnosti
 • Demarkacijska točka; zaključevanje povezave operaterja. Na njo stranka (ali drug
 operater) poveže svojo napravo na kateri zaključi seje.
 • Tipično v lasti operaterja; ker mora zagotavljati delovanje.
 12 | Ožičene širokopasovne tehnologije
## p13
Prevladujoča tehnologija - GPON
• Odlično razmerje med ceno in zmogljivostjo:
 Ponuja 2,488 Gbit/s v smeri downstream (1490 nm) in 1,244 Gbit/s v smeri upstream (1310 nm), kar zadošča za
 običajne naročniške pakete (do 1 Gbit/s) ob precej nižji ceni optičnih SFP/OLT in ONT.
• Pasivna optična arhitektura (point-to-multipoint):
 Eno optično vlakno iz OLT porta se prek pasivnih optičnih delilnikov (najpogosteje 1:32 ali 1:64) razdeli na več
 uporabnikov brez aktivne elektronike ali napajanja na terenu.
 To zmanjša število potrebnih optičnih vlaken v hrbteničnem/distribucijskem delu, poenostavi gradnjo in zniža stroške
 vzdrževanja.
• Standardizacija (ITU-T G.984):
 Zgodnji in široko uveljavljen mednarodni standard je doprinesel k razvoju ekosistema, nižjim stroškom čipov zaradi
 množične proizvodnje.
 Pomembdna skladnost delovanja (interoperabilnost) med različnimi proizvajalci (OMCI – ONT Management and
 Control Interface)
• Doseg:
 Tehnologija teoretično omogoča doseg do 60 km; v praksi ob ustreznem delilnem razmerju in slabljenju dosegamo
 30-40 km, kar ustreza večini primestnih in podeželskih topologij.
 13 | Ožičene širokopasovne tehnologije
## p14
GPON osnove delovanja
• Eno vlakno poteka od OLT vmesnika do pasivnega delilnika optičnega
 signala - splitterja
• Optični delilnik deli optično moč v N različnih optičnih poti do uporabnikov v
 razmerju med 2 in 64 (v teoriji lahko do 128).
• Od optičnega delilnika poteka enorodovno vlakno do vsakega končnega
 uporabnika
• Uporabljata se dve shemi multipeksiranja prometa:
 • Downstream (dotok) smer:
 • Podatkovni paketi se oddajajo v „broadcast“ načinu in so kriptirani za
 preprečevanje prisluškovanja
 • Upstream (odtok) smer:
 • Podatkovni paketi se prenašajo v TDMA načinu s časovnim sodostopom
14 | Ožičene širokopasovne tehnologije
## p15
Osnovni PON gradniki
• ODN drevesna topologija z uporabo pasivnih elementov
 SNI Service Node Interface
 xDSL
 NT HN
 CO OLT Optical Line Terminal
 ONU
 RN NT ODN Optical Distribution Network
 HN
 OLT
 ONU Optical Network Unit
 SNI ONT HN
 ONT Optical Network Terminal
 UNI NT Network Termination
 ODN
 UNI User Network Interface
 HN Home Network
• Uporaba enakih ali različnih delilnikov (splitterjev) 1:N
 ONU/T
 Splitted fiber
 Common
OLT fiber ONU/T Second ONU/T
 second split split
 OLT ONU/T
 First Third
 first split
 split split
 ONU/T
15 | Ožičene širokopasovne tehnologije
## p16
Povezovanje optičnih vlaken
• Z optičnimi konektorji
 • Boljša fleksibilnost sistema
• Z varjenjem (zvari - splice)
 • Nižje slabljenje
 • Fiksna zvarjena mreža, ni sprememb
• Čistoča konektorjev je pomembna!!!
• Izvajanje meritev z uporabo OTDR
16 | Ožičene širokopasovne tehnologije
## p17
GPON omejitve dosega
• Maksimalna razdalja med OLT in najbolj oddaljenim ONT
 je lahko 60km.
17 | Ožičene širokopasovne tehnologije
## p18
GPON omejitve
• Maksimalna razdalja med ONT, ki je najbližje OLT in ONT, ki je
 najdlje od OLT je 20 km.
18 | Ožičene širokopasovne tehnologije
## p19
GPON doseg
• Logični doseg: Logični doseg predstavlja maksimalno razdaljo med
 ONU/ONT in OLT brez omejitev fizičnega sloja.
 V GPON je maksimalni logični doseg določen na 60km
• Fizični doseg: Fizični doseg predstavlja maksimalno fizično razdaljo med
 ONU/ONT in OLT.
 Definiran je na osnovi kalkulacije optične moči.
• Diferencialna optična razdalja: Diferencialna optična razdalja je razdalja med
 najbližjim in najbolj oddaljenim ONT
 Maksimalna diferencialna razdalja je 20 km.
• Maksimalna povprečna zakasnitev signala: Sprejemljiva zakasnitev lahko
 znaša do 1.5ms
• Razmerje deljenja: Do 1:64 je trenutno realno v uporabi. Pričakuje se 1:128 v
 prihodnosti za omrežja z nižjimi zahtevami po pasovni širini
19 | Ožičene širokopasovne tehnologije
## p20
Optični delilniki - splitterji
• Pomembne lastnosti:
 • Slabljenje
 • Frekvenčna odvisnost
 • Temperaturna odvisnost
 1 P/4
 P/4
 Pvh 1 : 4 2
 Delinik
 moči 3 P/4
 P(mW) P(dBm)
 4 P/4 0,01mW -20dBm
 0,1mW -10dBm
• Nivoji moči izračunani v dBm
 1mW 0dBm
 P(dBm) = 10 · log10( P(mW) / 1mW)
 10mW 10dBm
• Delilno razmerje
 100mW 20dBm
 P(dB) = -10 · log10( 1/N )
20 | Ožičene širokopasovne tehnologije
## p21
GPON izračun optične moči
 LASER
• Oddajna moč GPON laserjev je definirana z 100
 CLASS
 35dB
 izbiro razreda laserja (A, B, B+, C+,…)
• Izračun izgube moči mora upoštevati 80 A
 slabljenja vseh elementov optičnega 32dB
 B
 distribucijskega omrežja - ODN 60
 30dB
 B+
Slabljenja: 40
 • Vlakno (1490nm) = 0,3dB/km 28dB
 25dB C
 • Zvari = 0,1dB 20
 • Konektorji = 0,2dB 20dB C+
 • Spojniki = 0,4dB 0
 1 D
 100 1000
 500
 20km*0,3dB/km = 6 dB
 Delilno razmerje
 0,2dB 0,1dB 0,2dB
 9,9d0B,2dB
 Splitter
 Transmitter Receiver
 3 dBm -32 dBm (sensitivity)
21 | Ožičene širokopasovne tehnologije
## p22
Next generation-PON
Komercialno poznan pod imenoma XG-PON ali XGS-PON
• XG-PON omogoča asimetrične hitrosti 10Gbit/2,5Gbit
• XGS-PON omogoča simetrične hitrosti 10/10Gbit
22 | Ožičene širokopasovne tehnologije
## p23
50G-PON načrt valovnih dolžin
Opcija 3 omogoča sobivanje z GPON & XGS-PON
23 | Ožičene širokopasovne tehnologije
## p24
Primerjava Service Provider in Enterprise okolij
Dostopovni sloj (L1/L2)
Fizični mediji in doseg:
 Enterprise stikalo: Zasnovano za kratke razdalje znotraj stavbe ali kampusa (UTP do 100 m z RJ45, PoE
 napajanje za telefone/AP-je, optika SFP/SFP+).
 MSAN: Zasnovan za dolge razdalje (od stotine metrov do 20+ km) do nekaj tisoč zunanjih lokacij po naročniški
 infrastrukturi (xDSL, GPON/XGS-PON).
Izolacija prometa in varnost na L2:
 Enterprise stikalo: Končni uporabniki znotraj istega oddelka ali VLAN-a med seboj komunicirajo prosto (L2
 preklapljanje na podlagi MAC naslovov). Varnost temelji na port-security, 802.1X in ACL.
 MSAN: Naročniki na istem MSAN-u ne smejo videti drug drugega na L2 ravni. Uporablja se stroga izolacija
 uporabnikov (user isolation / split-horizon), QinQ (802.1ad – dvojno označevanje VLAN-ov, kjer zunanji S-VLAN
 predstavlja MSAN/ponudnika, notranji C-VLAN pa posameznega naročnika ali storitev) ter vstavljanje
 identifikacijskih podatkov o liniji (DHCP Option 82 in/ali PPPoE Intermediate Agent).
Multicast in storitve
 MSAN: Ima močno strojno podporo za IGMP snooping / proxy in MVR (Multicast VLAN Registration), saj
 mora en sam TV kanal (IPTV) učinkovito podvojiti tisočem gospodinjstvom brez obremenjevanja uplink povezave.
QoS: prioritizacija IPTV, VoIP. Data (internet) je best effort.
 24 | Ožičene širokopasovne tehnologije
## p25
Primerjava Service Provider in Enterprise okolij (2)
Usmerjevalni in nadzorni sloj (Layer 3): BNG vs. Enterprise usmerjevalnik (Router)
Upravljanje naročniških sej (Subscriber Management):
 Enterprise router: Ne pozna koncepta »naročnika« ali »seje«. Pozna le IP naslove, podomrežja, usmerjevalne
 protokole (OSPF, BGP) in NAT.
 BNG: Vsakega končnega uporabnika (modem/ONT/router) obravnava kot individualno sejo (PPPoE ali IPoE).
 Sodeluje s strežniki AAA (RADIUS / Diameter) za avtentikacijo (preverjanje uporabniškega imena/gesla ali
 identifikatorja linije iz MSAN-a), avtorizacijo (kakšen paket ima naročnik) in obračunavanje (Accounting – beleženje
 porabe in trajanja seje).
Dinamično dodeljevanje IP in politik (QoS):
 Enterprise router: Nastavitve požarnega zidu in pasovne širine (QoS) so običajno statične glede na vmesnik ali
 VLAN.
 BNG: Ob vzpostavitvi seje dinamično dodeli javni IP naslov ter v realnem času na posameznega uporabnika
 namesti QoS politiko– natančno omeji hitrost prenosa (npr. 500/100 Mbit/s), loči prioriteto za VoIP in IPTV od
 navadnega interneta ter omogoča spremembo hitrosti brez prekinitve povezave (CoA – Change of Authorization).
Zmogljivost stanja (Stateful Scale):
 Enterprise router: Sledi nekaj tisoč NAT povezavam ali požarnim pravilom.
 BNG: Mora vzdrževati na desetine ali stotine tisoč hkrati aktivnih naročniških sej, ločenih usmerjevalnih tabel (VRF
 za različne storitve ali veleprodajne operaterje – bitstream) in visoko razpoložljivost (geo-redundanca brez izpada
 sej).
 25 | Ožičene širokopasovne tehnologije
## p26
Pregled tehnologij po zmogljivosti
Tehnologija Hitrosti Zakasnitev Doseg (last mile)
 reda nekaj 10 ms; odvisno od mehanizmov
ADSL2+ 24 Mbps / 1.2 Mbps zaščite na liniji 4-5 km
 reda nekaj 10 ms; odvisno od mehanizmov
VDSL2 Do ~100–300 Mbps / ~50–100 Mbps zaščite na liniji 1.5 km
G.Fast Do 1 Gbps skupno Reda nekaj ms 250 m
 3.0: do ~1 Gbps / 100–200 Mbps
Kabelski internet 3.1: do ~5–10 Gbps / ~1–2 Gbps
(DOCSIS 3.0 / 3.1 / 4.0)4.0: do ~10 Gbps / do ~6 Gbps Reda 10-20 ms Z ojačevalniki 1-3 km
FTTH točka-točka 100Mbps/1Gbps/10Gbps sim. Reda 1-2 ms Odvisno od optičnega modula
GPON 2,488 Gbps / 1,244 Gbps Reda nekaj ms Do 40 km
XGS-PON 9,953 Gbps/ 9,953 Gbps Reda nekaj ms; boljše kot GPON Do 40 km
 49,7664 Gbps/49,7664 Gbps
50G-PON 49,7664 Gbps/24,8832 Gbps Reda nekaj ms; boljše kot GPON Do 40 km
 26 | Ožičene širokopasovne tehnologije
## p27
Povzetek - pomembno z vidika operaterja
• Zmogljivost in doseg zveze
• Standardizacija; skladnost delovanja
• Sobivanje tehnologij
• Stabilnost delovanja opreme; veliko število združenih
 povezav
• Cena; gradnja omrežja; oprema v centrali in pri uporabniku
• Kakovost storitev
27 | Ožičene širokopasovne tehnologije
## p28
Hvala za pozornost!
 28 | Ožičene širokopasovne tehnologije
