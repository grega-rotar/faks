## p1
Internet stvari - IoT
 Predmet: Komunikacijski sistemi
© www.ltfe.org 1
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 4
## p3
Kategorizacija naprav IoT glede na zmogljivosti
 Image Source: Perera et al (2017). Fog Computing for Sustainable Smart Cities: A Survey. ACM Computing Surveys. DOI: 10.1145/3057266
 5
© www.ltfe.org
## p4
Gonilo IoT tehnologij
 + + +
 Poceni in
 Poceni in zmogljive
Poceni in vse bolj Zmogljiva, prilagojena,
 zmogljive oblačne
 vgradne senzorske
natančni učinkovita komunikacija
 platforme
 platforme
senzorji/tipala
 8
## p5
Področja uporabe
© www.ltfe.org 10
## p6
Smart city
 • Heterogena področja
 − Raba energije in vode
 − Promet in parkiranje
 − Okolje in odpadki
 − Zdravje in varnost meščanov
 • Odprti podatki
 − https://podatki.gov.si/podrocja
 13
© www.ltfe.org
## p7
Smart industry (4.0)
 • Avtomatizacija in robotizacija
 =Industrija 3.0
 • + IoT cloud/big data analitika = Industrija
 4.0
 • Digital twin: za modeliranje industrijskih
 sistemov
 • VR/AR
 • Equipment-as-a-Service
 • Izrazito poudarjeni varnostni vidiki
 14
© www.ltfe.org
## p8
Smart grid
 • IKT v tradicionalnih elektroenergetskih
 sistemih
 • Generacija (in shranjevanje) energije:
 − Distribuirani energetski viri
 − Hranilniki energije
 • Prenos in distribucija:
 − Zanesljivost delovanja
 • Prosumers (producer/consumer):
 − Pametni števci (smart metering)
 − Upravljanje povpraševanja (demand-side
 management)
 − Decentralizirani viri energije (DER)
 − Električna vozila
 16
© www.ltfe.org
## p9
Equipment-as-a-Service
 • Motivi:
 − Učinkovito poslovanje
 − Boljši „uptime“
 − Prediktivno vzdrževanje
 −Pay-per-use
 −CAPEX -> OPEX
 • Primeri:
 −Car –aaS
 − Robot uptime -aaS
 −Heat treatment -aaS
 − Compressed air -aaS
 −…
 18
© www.ltfe.org
## p10
Osebni pomočnik Pametna ključavnica (August)
Pametni hladilnik (Samsung)
 (Amazon)
 Pametni avto
Pametna Pametni termostat Indoor kamera, termometer
 (Tesla)
žarnica (Lifx) (Nest) (Netatmo)
 22
## p11
Smart froc - Worlds first smart chair for kids
 23
## p12
Vir: https://www.broadcom.com/solutions/industry/industrial-automotive/automotive-solutions
 24
## p13
Wearables
• How interested you would be
 wearing a sensor device,
 assuming it would be from a
 brand you trust or offered a
 service that interests you
 https://www.conurets.com/top-15-wearable-iot-devices-in-2024/
 25
## p14
Arhitekture IoT
© www.ltfe.org 27
## p15
IoT reference model - ITU-T Y. 4000*
 * Former ITU-T Y.2060 renumbered as ITU-T Y.4000 on 2016-02-05 without further modification and without being republished.
 Source: https://www.itu.int/rec/T-REC-Y.2060-201206-I
 31
© www.ltfe.org
## p16
Senzorika in aktuatorji
© www.ltfe.org 34
## p17
Senzorske platforme
• Integracija senzor -> naprava -> stvar
 − povezava senzorjev in aktuatorjev v večji sistem - senzorsko platformo
 − poimenovanje tudi: vgrajeni sistem (angl. embedded)
• Kriteriji izbire senzorskih platform
 − poraba energije
 − razširljivost
 − povezljivost
 − zmogljivost
 − dimenzije
 − hitrost razvoja
 −cena
 Več na: http://www.gadgetronicx.com/10-best-iot-hardware-platforms/
 35
## p18
Vgradni (embedded) sistemi
 Funcionalni sklopi Kriteriji za izbiro
 • Mikroprocesor • Zmogljivosti
 • Komunikacijske zmogljivosti • Raba energije
 −WAN
 • Velikost
 −PAN
 • Cena
 • Priključevanje senzorjev in aktuatorjev
 • Razvojna okolja in ekosistem
 − Komunikacijska vodila
 36
© www.ltfe.org
## p19
Vrste tipal
• Raznovrstnost
 − meritve okolja
 • temperatura zraka, vlažnost, zračni tlak
 • hitrost in smer vetra, količina padavin
 • osvetljenost, sončno in UV-sevanje
 − meritev nevarnosti
 • koncentracije CO in CO2, metana, butana
 • koncentracije NO, VOC, radioaktivno
 sevanje
 − meritev gibalnih veličin
 • GNSS, pospeškomer, žiroskop, kompas,
 vibracije, senzor gibanja, RFID
 −večpredstavnostne zaznave
 • kamera, mikrofon, senzor bližine
 − biološki parametri
 • srčni utrip, krvni sladkor, pH
 38
## p20
Izhodi in aktuatorji
• Področja
 − vizualizacija
 • LED, numerični prikazovalniki
 • krmiljeni trakovi RGB in matrike LED
 • alfanumerični zasloni LCD in grafični TFT
 −zvok
 • zvočniki, piezzo piskači
 − preklopniki (releji)
 − motorji
 • enosmerni, servo in koračni
 • črpalke, elektro-ventili, magneti
 −drugo
 • POS-tiskalnik
 • multimedija
 • gosp. naprave
 39
## p21
Namenski komunikacijski
 protokoli za IoT
© www.ltfe.org 40
## p22
Zakaj (tudi) namenski protokoli za IoT?
• Ogromno število in gostota končnih naprav in naslavljanje
 − Zahteva veliko število naslovov, IPv4 -> IPv6
 − Mobilna omrežja
• Velikost prenašanih podatkov je pogosto majha
 − V primerjavi s klasičnimi internetnimi aplikacijami
 − Potrebna hitrost prenosa je nižja
• Ostre zahteve glede nizke porabe energije
• Omejitve v sistemskih virih (procesiranje, hramba)
 − Možna je omejena zmožnost poganjana nekaterih komunikacijskih protokolov, npr. TCP, TLS, …
• Drugačna narava aplikacijskega povezovanja
 − Ne (samo) odjemalec-strežnik, pogosto tudi objavljanje-naročanje
• Bolj dopustni kompromisi glede QoS
 41
## p23
Protokolni sklad IoT
 43
## p24
Omrežne tehnologije IoT
 Dolgi dosegi in/ali energijska učinkovitost …pa še kaj.
© www.ltfe.org 45
## p25
Povezljivost senzorjev in naprav v IoT
Glede na specifičnost Glede na domet
• Nenamenska: • Lokalna PAN/LAN
 − fiksna: lokalna omrežja, Ethernet, parice,
 • Globalna WAN
 optika
 − brezžična
 − mobilna/celična: 2G, 3G, 4G
• Namenska:
 − LP WAN (angl. Low-Power Wide-Area):
 LoRa, SIGFOX, LTE-M, NB-IoT
 − LP PAN - kratki doseg: Bluetooth, ZigBee,
 RF na pasovih ISM
 46
## p26
Lastnosti LP WAN omrežji in zahteve IoT
 47
© www.ltfe.org
## p27
Namenska komunikacijska omrežja IoT
• LPWA (angl. Low-Power Wide-Area) zahteve
 − nizka poraba energije, baterijsko delovanje več let, nizka cena naprav
 − nizka cena uporabe, polna pokritost, podpora za veliko število naprav
• Vrste komunikacije
 − novo razvite tehnologije: SIGFOX, LoRa, …
 − spremenjene celične tehnologije: NB LTE-M, LTE-M, EC-GSM, 5G
 Več na: http://networks.nokia.com/file/34496/lte-m-optimizing-lte-for-the-internet-of-things
 50
## p28
Omrežje NB-IoT
• Kakšno omrežje je to?
 − LTE Cat-NB1, 3GPP Rel. 13
 − Deluje v ne-LTE frekvečnih pasovih
 − Ožji frekvenčni kanali (200 kHz)
• Kje in zakaj ga uporabljamo?
 − Nadgradnja LTE omrežja za IoT naprave
• Arhitektura (zgradba) in elementi omrežja
 − Mobilno omrežje 4G + drugačen radijski
 vmesnik
• Kako poteka posredovanje podatkov?
 − Peak rate 250 kb/s in 100 povezanih naprav:
 razpoložljiva bitna hitrost za posamezno
 napravo = 2.5 kb/s (or 312 B/s).
 − Realne (peak!) hitrosti še nižje: UL do
 60kb/s, DL do 30kb/s; odvisne od števila
 povezanih naprav
 52
## p29
LoRa WAN
• Kakšno omrežje je to?
 − Globalni de facto standard; licencirana
 tehnologija (Semtech)
 −Domet 2 do 15 km; ISM 433/868/915 MHz
 − 1 % uporaba spektra (duty cycle)
• Kje in zakaj ga uporabljamo?
 −Namensko omrežja za IoT naprave
• Arhitektura (zgradba) in elementi omrežja
• Kako poteka posredovanje podatkov?
 − Za 100 povezanih naprav in 1% duty
 cycle: pomeni 70 s air-time na posamezno
 napravo na dan; oz. približno 800 kb/dan
 (oz. 100 kB/dan).
 54
## p30
LoRa WAN arhitektura
 55
## p31
LoRa WAN protokolni sklad
 56
## p32
Pokritost LoRaWAN: http://ttnmapper.org/
 58
## p33
Komunikacijska omrežja WPAN
 − ZigBee 802.15.4 (industrija)
 • uporaba XBee brezžičnega ščita
 • komunikacija preko UART z ukazi AT
 − Series 1 ali Series 2, 2B (ZB, večtočkovna komunikacija)
 − izbira tehnologij: https://www.sparkfun.com/pages/xbee_guide
 • integrirane ali zunanje antene
 − oddajne moči 1mW ali >60mW (PRO)
 − Bluetooth 2.x in 5.x BLE (iOS, Android)
 • neposredni priklop (tudi XBee in LCD-ščit)
 • komunikacija preko UART z ukazi AT
 − HC-06: nastavitev imena, kode PIN, hitrosti UART
 − HC-05: vloga gospodar ali odjemalec, več ukazov
 • novejši moduli BLE (konfiguracija vlog)
 − HM-10 (CC2540), nRF8001, …
 59
## p34
Namenski aplikacijski
 protokoli za IoT
© www.ltfe.org 60
## p35
CoAP (Constrained Application Protocol)
 • Aplikacijski protokola za komunikacije med napravami z omejenimi viri.
 • “HTTP za omejene naprave”: CoAP je pogosto primerjan z HTTP, vendar je bolj prilagojen za naprave z omejenimi viri, kot so
 senzorji, ki imajo omejeno pasovno širino in energijo.
 • Zahteva in Odgovor: Podobno kot HTTP, CoAP temelji na modelu zahteva-odgovor. Naprava pošlje zahtevo (GET, POST, PUT,
 DELETE) na določen vir (URI), in prejme odgovor.
 • Metode: CoAP podpira štiri glavne metode:
 − GET: Za pridobivanje podatkov z vira.
 − POST: Za pošiljanje podatkov na vir ali ustvarjanje novega vira.
 − PUT: Za posodabljanje obstoječega vira.
 − DELETE: Za brisanje vira.
 • URI (Uniform Resource Identifier): Viri v CoAP so določeni z URI-ji, ki omogočajo enostavno identifikacijo virov v omrežju.
 • Obstojnost (Observing): CoAP omogoča tudi obstojnost, kar pomeni, da se naprava lahko naroči na spremljanje določenega vira.
 Ko se ta vir spremeni, bo naprava prejela obvestilo.
 • Nizka pasovna širina in energijska učinkovitost: CoAP je zasnovan za minimalno porabo pasovne širine in energije, kar ga naredi
 primernega za naprave z omejenimi viri.
 • Uporaba protokola UDP: CoAP običajno deluje nad protokolom UDP (User Datagram Protocol), kar zagotavlja lahkotno
 komunikacijo in zmanjšuje overhead.
 • Varnost: CoAP omogoča tudi varno komunikacijo, na primer z uporabo standardov, kot je DTLS (Datagram Transport Layer
 Security).
 61
© www.ltfe.org
## p36
MQTT (Message Queuing Telemetry Transport)
 • Protokol aplikacijskega sloja
 • Objavljanje in Naročanje: MQTT temelji na modelu objavljanja in naročanja (publish-
 subscribe). V tem modelu so naprave razdeljene na dve glavni kategoriji: objavljajoče
 naprave in naročajoče naprave.
 − Objavljanje (Publish): Naprave, ki želijo poslati sporočilo, ga "objavijo" na določenem kanalu,
 imenovanem "tema" (topic). Sporočilo je lahko karkoli, na primer temperaturni podatek iz
 senzorja.
 − Naročanje (Subscribe): Naprave, ki želijo prejemati sporočila o določeni temi, se "naročijo" na to
 temo. Ko so naročene, bodo prejele vsa sporočila, objavljena na tej temi.
 • Posrednik (Broker): V sredini sistema MQTT je posredniški strežnik (broker), ki upravlja z
 objavljanjem in naročanjem. Broker sprejema objavljena sporočila in jih usmerja k
 naročenim napravam za ustrezne teme.
 • Različni formati sporočil: MQTT omogoča prenos različnih formatov sporočil, kot so
 besedilna sporočila, binarni podatki ali JSON.
 • Nizka pasovna širina: MQTT je zasnovan za učinkovit prenos podatkov.
 • QoS : MQTT podpira različne ravni kakovosti storitve za prenos oz. dostavo sporočil.
 • Ravni QoS:
 − QoS 0: Sporočilo se pošlje enkrat, brez potrditve.
 − QoS 1: Sporočilo se pošlje vsaj enkrat z zagotovljeno dostavo (ponovitev, če ni potrditve).
 − QoS 2: Sporočilo se pošlje natanko enkrat z zagotovljeno dostavo in dvojnim potrjevanjem.
 62
© www.ltfe.org
## p37
Zaledne platforme IoT
 Backend
© www.ltfe.org 64
## p38
Zaledne (backend) IoT platforme
• Strežniški sistemi za zajem, hrambo in obdelavo podatkov IoT ter izdelavo aplikacij
• So lahko:
 − Generične/specifične
 − V oblaku/izven oblaka
 − Horizontalne/vertikalne
 −Odprte/zaprte
 − Realno časovne/ne realno časovne
 −Podatkovno/dogodkovno naravnane
• Podpirajo raznovrstne aplikacije
• Mnogo odprtokodnih rešitev: Prilagodi in pouporabi.
 65
## p39
Programski sklad IoT
Vir: https://iot-analytics.com/leading-iot-software-companies/
 66
## p40
ThingSpeak: enostavna odprtokodna platforma
• Brezplačna registracija, omejitev le pošiljanje na najmanj 15 sekund
• Podpora za Arduino, RPi, mobilne, spletne aplikacije, socialna omrežja, analiza v Matlabu
 https://thingspeak.com/
 Primer vremenske postaje: http://goo.gl/WvUc85
 Primer obdelave v MATLABu: http://goo.gl/LgstJl
 68
## p41
5G (še vedno dolžnik) za IoT
 • eMBB
 −Peak Data Rate: 20 Gbps
 −Latency: 1 ms (air interface)
 −Area Traffic: 10Tbps/Km2
 −Indoor/hotspot and enhanced wide-area
 coverage
IoT • mMTC
 −Data Rate: Low (1 to 100 kbps)
 −Device Density: High (up to 200,000/km2)
 −Latency: seconds to hours
 −Low power: up to 15 years battery life
IoT • URLLC
 −Data Rates: Low to medium (50 kbps to 10
 Mbps)
 −Latency: < 1 ms air interface
 −Reliability and Availability: 99.999%
 −High mobility
 70
