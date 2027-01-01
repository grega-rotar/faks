## p1
Ethernet
Predmet: Komunikacijski sistemi
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Ethernet – na kratko
• Kakšno omrežje je to?
 − Lokalno (glede na fizični obseg) - LAN
 − Paketno
 − PDU se imenuje okvir/frame
 − Plug-and-play
• Kje in zakaj ga uporabljamo?
 − Lokalna in dostopovna omrežja, posamezni linki med usmerjevalniki v omrežjih IP
 − Tipično za (lokalni) prenos IP datagramov
• Kako je urejeno naslavljanje naprav v omrežju?
 − MAC naslovi
• Arhitektura (zgradba) in elementi omrežja
 − Tipična topologija je zvezdasta ali hibridna
 − Tipični omrežni element je Ethernet stikalo/switch
• Kako poteka posredovanje podatkov?
 − Posredovanje okvirov med vhodom in izhodom Ethernet stikala
 − Širok obseg dejansko razpoložljivih prenosnih hitrosti [10 Mbit/s – 800Gbit/s]
 − Fizično omejeni "kratki" Ethernet omrežja
 4
## p4
Klasifikacija omrežij glede na doseg
• Glede na doseg pokrivanja
 − telesno omrežje
 WAN MAN LAN PAN BAN
 • BAN – Body Area Network
 −osebno omrežje
 • PAN – Personal Area Network
 − lokalno omrežje
 • LAN – Local Area Network
 −mestno omrežje
 • MAN – Metropolitan Area Network
 −prostrano omrežje
 • WAN – Wide Area Network
• Omrežji PAN in LAN – domača omrežja
• Omrežja LAN in MAN – omrežja v poslovnih okoljih
• Omrežji MAN in WAN – operaterska omrežja
 Vir: http://en.wikipedia.org/wiki/Internet
 5
## p5
Tehnologija Ethernet
## p6
Nekateri mejniki v razvoju Etherneta
•1970 Aloha – University of Hawaii
•1973 Xerox – 3 Mbit/s Ethernet
•1980 standard DIX (Digital, Intel in Xerox) v1.0 – Ethernet
•1982 standard DIX v2.0 – Ethernet II
•1983 IEEE 802.3 – 10Base5 (thick)
•1990 IEEE 802.3i – 10Base-T
•1995 IEEE 802.3u – 100base-T
 − 100base-TX, 100base-T4, 100base-FX (optika)
•1998 IEEE 802.3z – 1000base-X (Gigabit Ethernet)
•1998 IEEE 802.3ac – VLAN
•2003 IEEE 802.3ae – 10GbE (optika)
•2006 IEEE 802.3an – 10G (UTP)
•2010 IEEE 802.3ba – 40GbE, 100GbE (različni mediji, različne razdalje)
•2017 IEEE 802.3bs – 400GbE
•2024 IEEE 802.3df - 800GbE
•2026 1.6 Tbit/s (pričakovani standard IEEE 802.3dj)
 9
## p7
Ethernet in referenčni model OSI
 Referenčni model OSI Referenčni model Ethernet (IEEE 802.3)
 Aplikacijska plast
 Predstavitvena plast
 Plast seje Višje ležeči protokoli
 Transportna plast
 Omrežna plast
 MAC client (LLC oz. Bridge) 802.1 oz. 802.2
 Povezavna plast
 Media Access Control (MAC)
 802.3
 Ethernet
 Fizična plast Fizična plast
 10
## p8
Osnovne značilnosti tehnologije Ethernet
• Tehnologija v osnovi razvita za okolja LAN
 − Deluje po princip ˝Plug and Play˝
 − Nič ni potrebno nastaviti, vse se zgodi avtomatsko
• Tehnologija Ethernet
 − Fizični vmesniki Ethernet
 • Prenosne hitrosti 10Mbit/s - 800Gbit/s
 • Prenos prek optičnih vodnikov in bakrenih vodnikov
 • Brezžični Ethernet – WiFi/WLAN
 −Omrežna oprema Ethernet
 • Stikalo (angl. switch), v preteklosti pa tudi hub, bridge
 11
## p9
Napredne možnosti tehnologije Ethernet
• Uporaba tehnologije Ethernet v korporacijskih in operaterskih okoljih je zahtevala določene
 nadgradnje osnovnega delovanja LAN
 − Nadgradnje so opcijske
 − Potrebujemo naprednejšo Ethernet opremo, ki jih podpira
• Napredni podporni mehanizmi Ethernet
 − VLAN (angl. Virtual LAN) – mehanizem za virtualizacijo omrežja
 • Na isti fizični LAN infrastrukturi zagotovimo ločena (virtualna) LAN (L2) omrežja. Promet med njimi je v
 popolnoma ločen – za varnost, kvaliteto storitve, ločevanje prometov.
 − STP (angl. Spanning Tree Protocol) – mehanizem za preprečevanje zank
 • Omogoča uporabo (sicer prepovedanih) zank (in s tem redundantnih povezav) v drevesasti topologiji
 Ethernet
 • Zagotavljanje velike razpoložljivosti in redundantnih povezav
 − PoE (angl. Power over Ethernet)
 • Napajanje končnih naprav prek Ethernet
 − Link aggregation
 • Združevanje več fizičnih vmesnikov oz. povezav me dvema stikaloma za večanje hitrosti (brez menjave
 vmesnikov)
 12
## p10
Okvir Ethernet in uporabniška vsebina
• Naloga okvirja Ethernet
 − prenos “bitov – uporabniške vsebine” prek fizičnega medija
 − naslavljanje Ethernet naprav, odkrivanje napak pri prenosu
• Vsebina in velikost okvirja Ethernet je za vse verzije Ethernet-a enaka
 − omogoča združljivost “novih različic” Ethernet-a za obstoječimi
 − dokler se uporabniška vsebina prenaša prek Ethernet omrežja, se okvir ne spreminja
• Značilnosti okvirja Ethernet
 − maksimalna velikost okvirja je 1518 oktetov
 − velikost “glava + rep” je 18 oktetov
 − maksimalna velikost koristne vsebine je 1500 oktetov (npr. paketa IPv4)
• Uporabniška vsebina se prenaša v okvirjih Ethernet
 − uporabniška vsebina – paketi IPv4, IPv6, ARP, MPLS
 Ethernet glava Uporabniška vsebina – paket IP rep
 13
## p11
Struktura okvirja Ethernet
• Preamble • L/T: Length/Type
 − niz potreben za sinhronizacijo (1010 ...) −vrednost manjša od 600 HEX: Length
 − združljivost za nazaj – 10 Mbit Ethernet −vrednost nad 600 HEX: Type
 (asinhron)
 • 0800HEX = IPv4, 806HEX=ARP
 − SFD (Start Frame Delimiter) – konec
 • PAD – polnilni biti
 sinhronizacije (niz 10101011)
 • FCS – polje za zapis izračunane vrednosti
• Destination/source
 CRC
 − ciljni/izvorni naslov MAC
 • Data – koristna oz. prenašana vsebina
 Okvir IEEE 802.3
 Preamble SFD Destination Source L/T Data Pad FCS
 7 1 6 6 2 46 do 1500 4
 14
## p12
Ethernet naslavljanje
• 48 bitni naslov MAC (po navadi pa zapisan v formatu HEX)
 − sestavljen iz dveh delov: Organizational Unique Identifier (OUI) + Vendor Assigned
 − primeri naslovov OUI
 • Cisco (00:60-2F:xx-xx:xx)
 • IANA multicast (01-00:5E-xx:xx-xx)
 • Huawei (3C:86:9A:xx:xx:xx)
• Tipi naslovov MAC
 − Unicast
 − Broadcast (FF:FF-FF:FF:FF:FF)
 Organizational Unique Identifier (OUI) Vendor assigned
 3 okteti 3 okteti
 0000 0001 0000 0000 0101 1110 0000 0000 0000 0000 0001 0110
 bit, ki določa tipa naslova: ˝0˝ - unicast, ˝1˝ - broadcast
 broadcast
 1111 1111 1111 1111 1111 1111 1111 1111 1111 1111 1111 1111
 15
## p13
Vmesniki Ethernet
## p14
Ethernet vmesniki
• Ethernet fizični vmesniki – trenutne hitrosti vmesnikov
 − 10 Mbit/s, 100 Mbit/s, 1 Gbit/s, 10 Gbit/s, 40 Gbit/s, 100 Gbit/s, 400 Gbit/s, 800 Gbit/s, (1.6
 Tbit/s)
• Mehanizem za avtomatsko prilagajanje hitrosti in način delovanja
 − half duplex, full duplex
 − npr. vmesnik 1000BASE-T lahko deluje z različnimi hitrostmi: 1000 Mbit/s, 100 Mbit/s, 10 Mbit/s
 • odvisno od hitrosti vmesnika na napravi (stikalo) na katero je priključen
• Prenos v osnovnem pasu (base band)
 − omogoča neposreden prenos prek različnih medijev
 • bakreni vodniki (npr. vodnik UTP, konektor RJ45)
 • optični vodniki (npr. večrodovno vlakno MM, konektor LC)
 Večrodovno optično vlakno
 Kabel UTP Konektor RJ45
 s konektorjem LC
 17
## p15
Ethernet – ožičenje UTP
• Kabel UTP – 8 žilni kabel (4 pari)
 − oranžna, oranžno-bela
 − zelena, zeleno-bela
 − modro, modro-bela
 − rjava, rjavo-bela
• Konektor RJ45
 − moški del
 − ženski del
• Klasičen kabel UTP “straight through
 −povezovanje sponk konektorjev
 18
## p16
10Base-T
• Terminali so centralno povezani na ˝hub˝ ali stikalo
 − fizično topologija zvezde
 − logično topologija vodila
• Prenosna načina
 − osnovna verzija half-duplex
 − kasneje dodan full-duplex
• Teoretična hitrost
 − 10 Mbit/s (half-duplex)
 − 20 Mbit/s (full-duplex)
• Prenosni medij
 − kabel UTP
 • Categorija 3 oz. boljši
 − maksimalna dolžina 100 m
 − konektorji RJ-45
 23
## p17
100 Mbit/s – Fast Ethernet
• Najbolj razširjena standarda
 −100Base-TX
 • prenosni medij UTP Cat 5
 • konektoriji RJ-45
 −100base-FX
 • prenosni medij večrodovno optično vlakno
 • konektorji ST ali SC
• Kodiranje
 −4B/5B
 − linijsko kodiranje: MLT-3 (UTP), NRZI (optika)
• Teoretična hitrost
 − 100 Mbit/s (half-duplex)
 − 200 Mbit/s (full-duplex)
 24
## p18
Omrežje Ethernet
 29
## p19
Naprave sistema Ethernet
Omrežna oprema Ethernet Končne naprave Ethernet
• Ethernet stikalo (angl. switch) – aktivno • osebni računalniki, delovne postaje,
 vozlišče strežniki, IP telefoni
 • usmerjevalniki, požarni zidovi
 30
## p20
PoE
 31
## p21
Omrežne naprave – umestitev v OSI
 Aplikacijska plast
 Podatki
 Transportna plast
 TCP Podatki
usmerjevalnik
 Omrežna plast
 Glava IP Podatki
 stikalo
 Podatkovna plast
 Ethernet Podatki rep
 obnavljalnik
 Fizična plast Fizični prenos
 010101010101000010101111111010101111
 32
## p22
Omrežne naprave z Ethernet funkcionalnostjo
• (Optični) obnavljalnik (angl. Regenerator, repeater)
 − Obnavlja signale za povečanje dosega, SM <> MM, enovlakensko <> dvovlakensko,
• Vozel (angl. hub)
• Premoščevalnik (angl. bridge)
• Stikalo (angl. switch)
• Usmerjevalnik (angl. router) – ne deluje samo na slojih L1 in L2, ampak tudi L3!!!
 − naprava, ki prenaša pakete IP iz enega omrežja v drugo omrežje glede na naslov omrežnega
 nivo (deluje tudi na sloju L3)
 33
## p23
Ethernet stikalo
• Vzdržuje tabelo (tabela MAC, CAM, Filtering Database) v kateri so vnosi, ki zagotavljajo
 preslikavo med naslovi MAC in posameznimi fizičnimi vmesniki stikala
 − Odločitev: Glede na ciljni MAC naslov v glavi, na katera izhodna vrata stikala pošljemo paket?
 − Statični vnosi v tabeli
 − Dinamični vnosi - posamezen vnos se odstrani po izteku časovnika (Ageing Time = 300 s)
• Posreduje okvire med vhodi in izhodi
 − Okvir (unicast) se posreduje samo na tista izhodna vrata, ki ustrezajo ciljnemu naslovu
 zapisanem v glavi okvirja (Pogled v MAC tablo).
 − Če v tabeli MAC ni vnosa za posamezen (unicast) ciljni naslov MAC, se okvir posreduje na vse
 aktivne izhodne vmesnike.
 − Okvirji, ki vsebujejo multicast in broadcast naslov, se posredujejo na vse aktivne izhodne
 vmesnike.
 34
## p24
Princip delovanja stikala Ethernet
 tabela MAC
 ciljni naslov MAC izhodni vmesnik
 • Ethernet stikalo:
 11:11:11:11:11:11 E1
 − Gradi/osvežuje tabelo MAC
 22:22:22:22:22:22 E2
 − Posreduje okvire med vhodi in izhodi
 33:33:33:33:33:33 E3
 glede na MAC naslove v glavah okvirov
 44:44:44:44:44:44 E4
MAC = 33:33:33:33:33:33 MAC = 22:22:22:22:22:22
 E3 E2
 E4 E1
MAC = 44:44:44:44:44:44 MAC = 11:11:11:11:11:11
 35
## p25
Broadcast domena
Broadcast promet Omejevanje broadcast prometa
• Z broadcast naslovom naslovimo vse • Broadcast promet v Etherenet omrežju
 naprave, priključne v isto omrežje Etherenet. omejimo tako, da omrežje ločimo (razdelimo
 na dva dela): dve broadcast domeni
• Velja tudi, če je omrežje sestavljeno iz več
 Ethernet stikal. • S stikali Etherent ločitve ne moremo narediti.
• Večje ko je omrežje, več je tudi broadcast • Usmerjevalnik (router) je tisti element, ki
 prometa. zagotovi ločitev broadcast domen.
• Broadcast promet lahko prekomerno in po
 nepotrebnem obremenjuje omrežne in končne
 naprave Ethernet.
 usmerjevalnik
 stikalo stikalo
 Broadcast domena Broadcast domena
 36
## p26
Omrežne naprave L1 in L2 in L3
• Naprave L1/L2 podaljšujejo/povečujejo kolizijske domene
• Kolizijske domene lahko omejimo z
 − premoščevalnikom (bridge)
 − stikalom (switch)
 − usmerjevalnikom (router)
• ˝Broadcast˝ domene lahko omejimo z
 − usmerjevalnikom
 −VLAN
 usmerjevalnik
 stikalo stikalo
 Broadcast domena Broadcast domena
 38
