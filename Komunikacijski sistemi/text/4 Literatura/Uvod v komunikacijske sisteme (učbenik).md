## p1
## p2
Kazalo
Kazalo ......................................................................................................................................................................... .i
Kazalo slik ........................................................................................................................................................... v..i.i.
Kazalo kratic in pojmovnik ........................................................................................................................ i.x..
Uporaba učbenika ............................................................................................................................................. .1.
1 Uvod ....................................................................................................................................................................1
 1.1 Komunikacijski sistem ..................................................................................................................1. .
 1.2 Primer komunikacijskega sistema ..................................................................................... 3...
2 Elementi komunikacijskega sistema .........................................................................................4.. .
 2.1 Signali izvorov ....................................................................................................................................4
 2.1.1 Analogni izvorni signali ........................................................................................................... .4
 2.1.2 Digitalni in binarni izvorni signali ................................................................................ 5..
 2.1.3 Analogno in digitalno .......................................................................................................... 5.
 2.1.3.1 Analogno -digitalna pretvorba ..................................................................................2..
 Časovno vzorčenje signala ......................................................................................................... 2.
 Kvantizacija vzorcev ..................................................................................................................... 3...
 2.1.3.2 Digitalno -analogna pretvorba ..................................................................................3..
 2.1.4 Časovna in frekvenčna ponazoritev signalov ..................................................... .4..
 2.1.4.1 Primer inverzne Fourierove preslikave ................................................................ 6..
 2.1.5 Izvorni signali in prenos prek komunikacijskega sistema ..........................6.. .
 2.2 Komunikacijski kanal ...................................................................................................................7..
 2.2.1 Digitalni komunikacijski kanal ..................................................................................... 7...
 2.2.2 Prenosna pot ..........................................................................................................................1..1.
 2.2.3 Signali na prenosni poti ......................................................................................................11
 2.2.3.1 Signali v analognem komunikacijskem kanalu ............................................1.2
 2.2.3.2 Signali v digitalnem komunikacijskem kanalu .............................................1.2
 2.2.4 Kapaciteta komunikacijskega kanala .......................................................................13
 2.3 Nekaj zgledov komunikacijskih sistemov in kanalov ............................................. .1.4
 2.3.1 Prenos govora prek analognega komunikacijskega kanala ................... .1..5
 2.3.2 Prenos znakov prek digitalnega kanala z RS232 ............................................. .1.6
 2.3.3 Prenos govora prek enostavnega digitalnega kanala ..................................1.7
i
## p3
2.3.4 Prenos govora v LTE ............................................................................................................1.8
 2.4 Komunikacijsko omrežje ........................................................................................................... 1.8
 2.5 Modeli komunikacijskih sistemov .................................................................................... .2..0
 2.5.1 Topološki model komunikacijskega sistema ................................................... .2..0
 2.5.1.1 Primer topološkega modela mobilnega komunikacijskega sistema
 21
 2.5.2 Plastoviti modeli komunikacijskih sistemov ..................................................... .2..1
 2.5.2.1 Model ISO/OSI ..................................................................................................................2..2
 2.5.2.2 Model TCP/IP ................................................................................................................... .2..2
 2.5.3 Funkcionalni modeli komunikacijskih sistemov .............................................2.4
 2.6 Komunikacijski terminali ......................................................................................................... .26
 2.6.1 Primer komunikacijskega terminala ....................................................................... .26
3 Omrežne storitve ....................................................................................................................................28
 3.1 Posredovanje ....................................................................................................................................28
 3.1.1 Tokokrogovno posredovanje ..........................................................................................2..9.
 3.1.2 Paketni način posredovanja ....................................................................................... 2..9.
 3.1.2.1 Protokolne podatkovne enote ............................................................................... 3..0
 3.1.2.2 Naslavljanje v paketnih sistemih ............................................................................3.1
 3.1.2.3 Usmerjanje in posredovanje v paketnih sistemih .......................................32
 3.1.3 Primerjava tokokrogovnega in paketnega načina posredovanja ........ .33
 3.2 Druge omrežne storitve ........................................................................................................... 3.4
 3.2.1 Varnostne storitve v omrežjih .................................................................................... .3..5
 3.2.2 Zagotavljanje kvalitete storitev ..................................................................................3..6
 3.2.3 Mobilnost ..................................................................................................................................3.6
 3.2.4 Redundanca in prometni inženiring ....................................................................... .37
 3.2.5 Virtualizacija v omrežjih ....................................................................................................37
4 Komunikacijska vodila ...................................................................................................................... .3..9
 4.1 Vzporedna in zaporedna vodila ........................................................................................ 4..0.
 4.2 Sinhrona in asinhrona vodila ..................................................................................................4.1
 4.3 Kontrolne informacije v podatkovnih vodilih in podatkovni okviri .............. 4..2
 4.4 Primeri in uporaba nekaterih vodil ..................................................................................4..3
 4.4.1 RS232 ........................................................................................................................................... 4.3
 4.4.2 SPI ................................................................................................................................................. 4..5
 4.4.3 I²C ................................................................................................................................................ 4..6
ii
## p4
4.4.4 Vodilo CAN ............................................................................................................................ 4..7..
 4.4.5 USB ............................................................................................................................................. .4.8
5 Ethernet ..................................................................................................................................................... .5..0
 5.1 Gradniki Ethernet sistemov ..................................................................................................... 51
 5.2 Naslavljanje in posredovanje v Ethernetu ......................................................................52
 5.2.1 Naslovi MAC ..........................................................................................................................5..3.
 5.3 Ethernet okvir ................................................................................................................................ 5..5
 5.4 Ethernet stikalo ........................................................................................................................... .5..6.
6 Omrežja s protokolom IP ................................................................................................................. 5..8
 6.1 Naslavljanje v i nternetnih omrežjih ..................................................................................6..1
 6.1.1 Naslovi in interpretacija naslovov IPv4 ........................................................................ .61
 6.1.1.1 Oblika naslova IP ............................................................................................................. .6.1
 6.1.1.2 Pomen naslova IP ........................................................................................................... 6.2
 6.1.1.3 Podomrežja ....................................................................................................................... 6..3.
 6.1.1.4 Število naprav v podomrežju ..................................................................................6..4
 6.1.1.5 Naslavljanje z razredi in brezrazredno naslavljanje ....................................64
 6.1.1.6 Naslovi za posebne namene ...................................................................................6..4
 6.1.1.7 Naslovi multicast .............................................................................................................6.4
 6.1.1.8 Lokalna zanka ...................................................................................................................6..5
 6.1.1.9 Zasebni (in javni) naslovi IP ..................................................................................... .6..5
 6.1.1.10 Naslavljanje v IPv6 .......................................................................................................66
 6.1.2 Konfiguracija omrežne povezave ............................................................................. .6.7
 6.2 Posredovanje in usmerjanje v internetnih omrežjih ............................................. .6.8
 6.2.1 Okvir IP ....................................................................................................................................... .69
 6.2.2 Gnezdenje datagramov ....................................................................................................69
 6.2.3 Segmentacija in ponovno sestavljanje datagramov .......................................71
 6.2.4 Lokalna in oddaljena dostava ..................................................................................... .7..1
 6.2.5 Preslikave omrežnih naslovov ................................................................................... .7..3
 6.2.5.1 Delovanje NAT N -1 .......................................................................................................... 7.3
 6.2.5.2 Dodatne prednosti in omejitve NAT ............................................................ 7..4..
 6.2.6 Usmerjanje ............................................................................................................................ .7..5.
 6.3 Omrežna plast za internetne komunikacije .............................................................. 7..6.
 6.3.1 Protokol IP v omrežni plasti ........................................................................................ 7..6.
iii
## p5
6.3.2 Mapiranje med naslovi omrežne in podatkovne plasti z ARP ................ 7..7
 6.3.3 Protokol nadzornih sporočil za kontrolo delovanja omrežne plasti ..... 77
 6.3.4 Podpora varnosti, robustnosti omrežja in prometnemu inženiringu . 78
7 Transport med končnimi napravami po internetnih omrežjih ................................ 7..9
 7.1 Transportno naslavljanje .......................................................................................................... 7.9
 7.1.1 Vrata in vtičniki ........................................................................................................................ 7..9.
 7.1.2 Transportni tokovi in transportni naslovi .......................................................... .8..0.
 7.2 Transportna plast za internetne aplikacije ..................................................................... 81
 7.3 Transportni protokoli ................................................................................................................ .8.4
 7.3.1 UDP .............................................................................................................................................8.4
 7.3.2 TCP ............................................................................................................................................... 8..5
 7.3.2.1 Zanesljivost prenosa .......................................................................................................86
 7.3.2.2 Kontrola toka ................................................................................................................ 8..6
 7.3.2.3 Preprečevanje zasičenja v omrežju ................................................................ 8..6
 7.3.3 SCTP .............................................................................................................................................8.7
8 Internetne aplikacije ..........................................................................................................................8..8.
 8.1 Komunikacija odjemalec -strežnik ...................................................................................8..8.
 8.2 Sistem domenskih imen ..........................................................................................................9.0
 8.2.1 Naslavljanje z domenskimi imeni .............................................................................9.0
 8.2.2 Sistem domenskih strežnikov ................................................................................... .9..2
 8.2.3 Dodatne vloge sistema DNS ...................................................................................... 9..3.
 8.3 Spletne komunikacije in aplikacije ...................................................................................9..4
 8.3.1 Enoviti naslov vira - URL ..................................................................................................9.5
 8.3.2 HTTP in WebSocket ........................................................................................................... 9.7
 8.3.2.1 Sporočila HTTP ................................................................................................................. 9..8
 8.3.2.2 Zahtevki HTTP .............................................................................................................. 9..8
 8.3.2.3 Metode zahtevkov HTTP ...................................................................................... 9..9.
 8.3.2.4 Odgovori HTTP ........................................................................................................... 1.00
 8.3.2.5 HTTPS ............................................................................................................................ .1..0.2
 8.3.2.6 WebSocket ..................................................................................................................1..02
 8.3.3 Spletne vsebine in spletne aplikacije ..................................................................... 103
 8.3.3.1 Spletne vsebine ............................................................................................................. .1.03
 8.3.3.2 Spletne aplikacije ......................................................................................................104
iv
## p6
8.3.3.3 Arhitekture za izvajanje spletnih aplikacij ............................................... .1.05
9 Brezžični komunikacijski sistemi ............................................................................................ .1..0.7
 9.1 Elektromagnetna valovanja in elektromagnetni spekter ................................ 1..08
 9.2 Radijske komunikacije ............................................................................................................1.09
 9.2.1 Radijski signali ................................................................................................................... .1..09
 9.2.1.1 Jakost radijskih signalov .......................................................................................... .1..1.1
 9.2.1.1.1 Logaritemsko izražanje razmerij moči - dB .............................................. .1.11
 9.2.1.1.2 Logaritemsko izražanje moči v primerjavi z znano referenco - dBm
 112
 9.2.1.2 Nosilna frekvenca in pasovna širina radijskega signala ....................... .1..13
 9.2.1.2.1 Vpliv nosilne frekvence na kapaciteto brezžičnega
 komunikacijskega kanala ........................................................................................................... 1.14
 9.2.1.2.2 Vpliv pasovne širine na kapaciteto brezžičnega komunikacijskega
 kanala 114
 9.2.1.3 Pravica do uporabe brezžičnega frekvenčnega spektra .................... .1..15
 9.2.1.3.1 Nelicencirani frekvenčni spekter ISM .........................................................1..1.5
 9.2.2 Antene ....................................................................................................................................... .116
 9.2.3 Propagacija radijskih signalov ...................................................................................1..18
10 Brezžična lokalna omrežja Wi -Fi ................................................................................................ .1.19
 10.1 Arhitektura in gradniki Wi -Fi ............................................................................................ .1..2.0
 10.2 Radijske komunikacije v Wi -Fi ..........................................................................................1..2.1
 10.2.1 Frekvenčna območja in kanali Wi -Fi .......................................................................121
 10.3 Fizična plast Wi -Fi: kanalsko kodiranje, tvorba signalov in modulacija ter
 antenski sistemi ......................................................................................................................................... .124
 10.4 Podatkovna plast Wi -Fi: sodostop do kanala, protokolne podatkovne enote
 in identifikacija omrežij Wi -Fi ............................................................................................................1.25
 10.4.1 Uokvirjanje in naslavljanje ..........................................................................................1..2..5
 10.4.2 Identifikatorji omrežij Wi -Fi ....................................................................................... .1..26
 10.4.3 Sodostop do radijskega kanala ................................................................................ .1.27
 10.4.4 Potrjevanje in ponovno pošiljanje okvirov ....................................................... 1...28
 10.4.5 Pridružitev k omrežju: kontrola dostopa do omrežja in šifriranje vsebine
 128
 10.5 Ključne nastavitve domačega omrežja ........................................................................ .130
 10.6 Upravljanje korporacijskih omrežij Wi -Fi .......................................................................131
 10.7 Druga brezžična omrežja ........................................................................................................1.32
v
## p7
11 Mobilni sistemi ........................................................................................................................................ 1.33
 11.1 Generacije mobilnih sistemov .......................................................................................... 1..3..3
 11.2 Omrežja 5G ......................................................................................................................................136
 11.2.1 Arhitektura omrežja 5G ..................................................................................................1.36
 11.2.1. 1 Radijski in jedrni del omrežja 5G ......................................................................... .136
 11.2.1.2 Izhodišča za arhitekturo omrežij 5G ..................................................................1.37
 11.2.1.3 Ključne omrežne funkcije v jedru 5G .............................................................. .1..37
 11.2.1.4 Ciljna podatkovna omrežja za 5G ....................................................................139
 11.2.2 Specifikacije in standardizacija 5G .......................................................................... .139
 11.2.3 Podpora uporabi v različnih ciljnih okoljih ...................................................... 1..4.0
 11.2.4 Govorne komunikacije v 5G – IP -Multimedia Subsystem ...................... .1..42
 11.2.5 Radijske komunikacije v 5G ...................................................................................... .1..43
 11.2.5.1 Reševanje problema interferenc na robovih celic ....................................143
 11.2.5.2 OFDMA ..........................................................................................................................1..4.4
 11.2.5.3 Frekvenčna območja za delovanje sistemov 5G ....................................144
 11.3 Prihodnost mobilnih sistemov – IMT -2030 in 6G ...................................................1..45
12 Dodatni viri .............................................................................................................................................. .1.47
vi
## p8
Kazalo slik
Slika 1: Shematski diagram Shannonovega splošnega komunikacijskega sistema [1] .................................................................. .2.
Slika 2: Komunikacijski sistem ...............................................................................................................................................................................................4.. .
Slika 3: Časovni vzorci zveznega signala in kvantizacija vzorcev .................................................................................................................. 2...
Slika 4: Časovni potek pretvorjenega zvočnega signala ....................................................................................................................................... .5
Slika 5: Frekvenčni spekter zvočnega signala .......................................................................................................................................................... .5.. ..
Slika 6: Približek pravokotnega signala, sestavljen iz niza sinusnih komponent ...............................................................................6..
Slika 7: Model digitalnega komunikacijskega kanala ............................................................................................................................................ 7..
Slika 8: Prenos govora prek analognega komunikacijskega kanala ..........................................................................................................1.5
Slika 9: Prenos znakov prek digitalnega kanala z RS232 .....................................................................................................................................16
Slika 10: Prenos govora prek enostavnega digitalnega kanala ....................................................................................................................1..7.
Slika 11: Povezovanje več naprav (a) brez in (b) z omrežjem .........................................................................................................................2..0..
Slika 12: Topološki model postavitve mobilnega omrežja pri mobilnem operaterju ..................................................................... .21
Slika 13: Plastoviti model TCP/IP ....................................................................................................................................................................................... .2..3.
Slika 14: Funkcionalni model komunikacijskega sistema ...............................................................................................................................2..5.
Slika 15: Naloge komunikacijskega terminala - omrežni in uporabniški del .................................................................................... .2..7.
Slika 16: Protokolna podatkovna enota ..........................................................................................................................................................................3.0
Slika 17: Podatkovni okvir RS232: podatkovni in kontrolni biti .................................................................................................................... .4..3.
Slika 18: Komunikacijski signal na vodilu RS232 ....................................................................................................................................................4..4.
Slika 19: Vodilo SPI z eno nadrejeno in tremi podrejenimi napravami ....................................................................................................4.6
Slika 20: Primer topologije omrežja Ethernet .........................................................................................................................................................5..1..
Slika 21: Zapisi naslovov MAC ...............................................................................................................................................................................................5..3.
Slika 22: Broadcast naslov MAC ........................................................................................................................................................................................5..3..
Slika 23: Ethernet okvir tipa Ethernet II in IEEE 802.3 ..........................................................................................................................................5.4
Slika 24: Logična in fizična priključitev naprave pri internetnih komunikacijah ............................................................................. 5..8
Slika 25: Zapisi naslova IPv4 ....................................................................................................................................................................................................6.0
Slika 26: Interpretacija naslova IPv4 ................................................................................................................................................................................ .6..1
Slika 27: Fizični podatkovni vmesnik in lokalna zanka v končni napravi ............................................................................................. 6..4..
Slika 28: Zapisi naslova IPv6 .................................................................................................................................................................................................. .6.5
Slika 29: Enkapsulacija aplikacijskega zahtevka za lokalno dostavo, npr. DNS strežniku v lokalnem omrežju ......... 6.8
Slika 30: Vgnezdene protokolne podatkovne enote v modelu TCP/IP .................................................................................................. .6.9
Slika 31: Lokalna in oddaljena dostava ............................................................................................................................................................................ .7.1
Slika 32: Protokoli omrežne plasti v internetnih sistemih ...............................................................................................................................7..5.
Slika 33: Primer zapisa vtičnika .........................................................................................................................................................................................7..9..
Slika 34: Transportno naslavljanje ....................................................................................................................................................................................8..0.
Slika 35: Princip komunikacije odjemalec -strežnik ..............................................................................................................................................8..9
Slika 36: Primer ureditve domen in poddomen ....................................................................................................................................................9..0.
Slika 37: Poizvedba in strežniki DNS ............................................................................................................................................................................... .9..2
Slika 38: Struktura URL ............................................................................................................................................................................................................. 9..5
Slika 39: Dodatne spremenljivke v URL za tvorbo vira ........................................................................................................................................ 9.5
Slika 40: Primer zahtevka HTTP 1.1 ...................................................................................................................................................................................9..7.
vii
## p9
Slika 41: Primer odgovora HTTP 1.1 ...................................................................................................................................................................................9..9.
Slika 42: Protokolni sklad HTTPS ..................................................................................................................................................................................... .1..0.1
Slika 43: Primeri tipa in podtipa vira pri HTTP 1.1 ................................................................................................................................................. .1..02
Slika 44: Primer opredelitve tipa in podtipa vira v sporočilu HTTP 1.1 .................................................................................................. .1.02
Slika 45: Izvor radijskega elektromagnetnega valovanja ............................................................................................................................. 1..0..7
Slika 46: Frekvenčnih spekter elektromagnetnih valovanj ........................................................................................................................1..0..8
Slika 47: Nosilna frekvenca in pasovna širina signalov ........................................................................................................................................ 1.12
Slika 48: Gradniki sistema Wi -Fi ...................................................................................................................................................................................... .1..1.9
Slika 49: Frekvenčni kanali Wi -Fi - frekvenčno območje 2,4 GHz ..............................................................................................................1..21
Slika 50: Identifikatorji omrežij Wi -Fi ............................................................................................................................................................................. 1..25
Slika 51: Generacije mobilnih sistemov v Sloveniji in nekatere ključne storitve ..............................................................................1..33
Slika 52: Poenostavljena arhitektura omrežja 5G ................................................................................................................................................. 1..3.5
Slika 53: Ključne omrežne funkcije v jedru 5G .......................................................................................................................................................1..3..7
Slika 54: Scenariji uporabe 5G, vir: ITU -R IMT Requirements ..................................................................................................................... 1..4..0
viii
## p10
Kazalo kratic in pojmovnik
 Kratica Pojem Slovenski pomen
 4 -Way Handshake Četverna izmenjava
 5G NR 5G New Radio Radijsko omrežje 5G
 5-Tuple Petorček
 AC, ACC Access Control Kontrola dostopa
 Access Layer Dostopovni sloj
 AP Access Point Dostopovna točka
 Access -Agnostic Dostopovno agnostičen
 Acknowledgement Number Potrditveno število
 AD Active Directory Imenik Active Directory
 ARP Address Resolution Protocol Protokol za ločevanje naslovov
 AES Advanced Encryption Standard Napredni standard šifriranja
 ATA Advanced Technology Attachment
 Aggregation Layer Združevalni sloj
 AI Capacity Zmogljivosti za AI
 Alias Vzdevek
 Aliasing Prekrivanje
 Amendment Dopolnilni
 Analog -Digital Conversion, AD Analogno -digitalna pretvorba
 API Gateway API prehod
 L5 Application Layer Aplikacijska plast
 API Application Programming Aplikacijski programski vmesniki
 Interface
 Artificial Intelligence and Umetna inteligenca in komunikacije
 Communication
 Association Pridružitev
 Authoritative DNS Server Pooblaščeni strežnik DNS poddomene
 Authoritative TLD Server Pooblaščeni strežniki vrhnjih domen
 Autoconfiguration Samonastavitev
 Backend Zaledni
 BSSID Basic Service Set Identifier Identifikator osnovnega niza storitev
 Beam Forming Oblikovanje snopa
 Beamforming Oblikovanje snopov radijskih signalov
 Best Effort Načelo najboljših zmožnosti
 BER Bit Error Rate Pogostost bitnih napak
 BT Bluetooth Bluetooth
 BGP Border Gateway Protocol Protokol mejnih usmerjevalnikov
ix
## p11
Bottleneck Ozko grlo
 Bridge Most
 Byte Oriented Oktetno naravnano
 Cache Lokalna shramba
CSMA Carrier -Sense Multiple Access Mehanizem za dostop do medija
CSS Cascading Style Sheet Oblikovne predloge
 Channel Kanal, komunikacijski kanal
 Circuit Switching Tokokrogovno posredovanje
 Classful IP Addressing Naslavljanje z razredi
 Classless Inter -Domain Routing Brezrazredno naslavljanje, brezrazredno
 usmerjanje
CCA Clear Channel Assessment Zaznavanje zasedenosti kanala
 Client Odjemalec
 Client Side Odjemalski
 Cloud -native Network Avtohtono oblačna omrežja
CDMA Code Division Multiple Access Kodni sodostop
 Collision Trk
CA Collision Avoidance Izogibanje trkom
COTS Commercial Off -The -Shelf Raba splošno namenske strojne opreme
 Congestion Control, Congestion Preprečevanje zasičenja v omrežju
 Avoidance
 Connection Oriented Povezavno
 Connectionless Nepovezavno
CDN Content Distribution Network Omrežje za distribucijo vsebin
 Content Type Tip zahtevane oz. posredovane vsebine
 Control Frame Kontrolni okvir
 Control Layer Nadzorni sloj
CAN Controller Area Network
 Cookie Piškotek
ccTLD Country Code Domains Domene držav
 Data Podatki, vsebina, uporabniška vsebina,
 uporabniški podatki
 Data Frame Podatkovni okvir
L2 Data Layer Podatkovna plast, povezavna plast
 Data Link Layer
 Data Network Podatkovno omrežje
 Datagram Datagram, PDU pri omrežnem protokolu IP.
 Deep Packet Inspection Poglobljeno pregledovanje paketov
 Default Gateway Privzeti prehod
x
## p12
DWDM Dense Wavelength Division Gosto valovnodolžinsko multipleksiranje
 Multiplexing
 Deploy Postaviti
 Deployment Model Model postavitve
 Deprecated Odsvetovano
 Differential Signaling Diferencialni prenos
 Diffraction Uklon
 DSL Digital Subscriber Line Digitalna naročniška zanka
 DA Digital -Analog Conversion Digitalno -analogna pretvorba
 Dispersion Disperzija
 Razpršitev
 DDoS Distributed Denial of Service Porazdeljeni napad za onemogočanje storitev
 Diversity Antenska raznolikost
 Domain Name Domensko ime
 DNS Domain Name System Sistem domenskih imen
 DDR Double Data Rate
 Duplex Dvosmernost, dvosmerni prenos
 Duplication Podvojitev
 DFS Dynamic Frequency Selection Dinamična izbira frekvenc
 DHCP Dynamic Host Configuration Protokol za dinamično konfiguracijo naprav
 Protocol
 Dynamic Port Dinamična vrata
 Edge Cache Robni strežnik
 EM Electromagnetic Elektromagnetno
 Embedded Vgradni sistemi
 Encapsulation Enkapsulacija
 Endpoint Končna točka
 E2E End -to -End Med obema koncema
 eMBB Enhanced Mobile Broadband Izboljšan mobilni širokopasovni dostop
 Error Correction Odprava napak
 ESSID Extended Service Set Identifier Identifikator razširjenega niza storitev
 EAP Extensible Authentication Protocol Razširljivi avtentikacijski protokol
 Fairness Pravičnost
 Fallback Prehod na alternativno možnost
 FW Firewall Požarna stena
 Flag Zastavica
 Flow Tok
 FEC Forward Error Correction Vnaprejšnja odprava napak
 Forwarding Posredovanje
xi
## p13
Forwarding Decision Posredovalna odločitev
 Forwarding Table Posredovalna tabela
 Frame Okvir
 Framework Programsko ogrodje
 FSO Free -Space Optical Komunikacije na dolge razdalje na prostem
 FR Frequency Range Frekvenčni razpon
 Frontend Prednji
 Full mesh Polno povezano
 General Header Splošna polja glave
 Geo Location Geo lociranje
 Guard Band Varovalni rob
 Half Duplex Pol -dupleks
 Handover Predaja
 Handshake Začetno rokovanje
 Header Glava
 Home Router Domači usmerjevalnik
 Home Gateway
 Horn Lijakasto, npr. lijakasta antena
 Host Gostitelj
 Host ID, Host Naslov naprave
 HTTPS HTTP Secure Protokol HTTPS
 HTTP Streaming Pretakanje prek HTTP
 HCI Human -Computer Interaction Interakcija med človekom in napravo
 HTML Hyper Text Markup Language Hiptertekstni označevalni jezik
 Image Slika
 ISM Industrial, Scientific, Medical Industrial, scientific, medical
 ICT Information -Communication Informacijsko -komunikacijske tehnologije
 Technologies
 IR Infrared Infra -rdeča
 IEEE Institute of Electrical and
 Electronics Engineers
 ISAC Integrated Sensing and Integrirano zaznavanje in komunikacije
 Communication
 IBN Intent -Based Networking Omrežja, ki temeljijo na namerah
 ICIC Inter -Cell Interference Koordinacija med sosednjimi celicami
 Coordination
 Interface ID Identifikator vmesnika
 I2C Inter -Integrated Circuit
 I²C
xii
## p14
ISO International Standardization Mednarodna organizacija za standardizacijo
 Organization
 IP Internet Protocol Internetni protokol
 IPsec Internet Protocol Security
 IMS IP Multimedia Subsystem IP -multimedijski podsistem
 JSON JavaScript Object Notation JavaScript opisi objektov
 Language
 Jitter Potresavanje
 KPI Key Performance Indicator Kazalniki zmogljivosti
 Keying Ključenje. Termin še brez res ustreznega
 slovenskega prevoda, v tem pomenu
 srečujemo tudi npr. uporabo termina kodiranje
 ali modulacija. Se priporočamo za predloge!
 L7 Load Balancing Aplikacijsko razporejanje
 Latency Zakasnitev, latenca
 Layered Model Plastoviti model
 LA Link Aggregation Agregacija linkov
 Load Balancing Porazdelitev bremena
 LAN Local Area Network Lokalno omrežje
 Local DNS (tudi Resolver) Lokalni strežnik DNS
 Local Loop Lokalna zanka
 Logical Logično
 Logical Network Logično omrežje
 LoRa Long Range LoRa
 LTE Long -Term Evolution Radijski del mobilnih omrežij 4. generacije
 Loop Zanka
 Low Pass Nizkoprepustno, npr. sito, ki prepušča nizke
 frekvence v signalu in zaduši visoke.
 Low -Power Nizko -energetski
 LP -WAN Low -Power WAN Omrežje na zelo velike razdalje ob nizki porabi
 energije
 MAC Table Posredovalna tabela
 Management Frame Upravljalni okvir
 mMTC Massive Machine -Type Množične strojne komunikacije
 Communications
 Massive MIMO Številčnejši sistemi MIMO
 Master Nadrejeni
 MAC Media Access Control Mehanizem za uravnavanje dostopa do medija
 Message Sporočilo
 Method Metoda
 Micro Service Mikrostoritev
 Mobile Coverage Pokritost s signalom mobilnega omrežja
xiii
## p15
MEC Mobile Edge Computing Aplikacije blizu roba omrežja
MLO Multi -Link Operation Večpovezavno delovanje
MIMO Multiple Input Multiple Output Antenska polja
MPLS Multi -Protocol Label Switching Večprotokolna komutacija na osnovi label
MU - Multi -User MIMO Večuporabniški MIMO
MIMO
 Native Naravni sestavni del
NAT Network Address Translation Preslikava omrežnih naslovov
NaaS Network as a Service Omrežje kot storitev
NF Network Function Omrežna funkcija
NFV Network Function Virtualization Virtualizacija omrežnih funkcij
NIC Network Interface Card Omrežni vmesnik
L3 Network Layer Omrežna plast
 Network Mask Maska podomrežja
NP Network Part Omrežni del
NTP Network Time Protocol Omrežni časovni protokol
 Networking Omrežni vidik
NSA Non -Stand Alone Nesamostojna postavitev
 Omnidirectional Antenna Dipolna antena
 Open System Authentication Priključevanje na odprto omrežje
OLS Optical Line System Sistem optičnih linij
 Packet Paket
 Packet Switching Paketno posredovanje
 Parallel Bus Vzporedno vodilo
 Parity Pariteta
 Payload Vsebina, uporabniška vsebina, uporabniški
 podatki
 PDU Session Seja PDU
PCI Peripheral Component
 Interconnect
L1 Physical Layer Fizična plast
 Plug -and -Play Priključi in uporabi
 Point -to -Point Točka -točka
 Port Vrata
PF Port Forwarding Preslikava vrat
 Power Control Nadzor moči
PoE Power over Ethernet Napajanje prek Etherneta
 Preamble Preambula
 Pre -Boot Predzagonski
 Prefix Predpona
xiv
## p16
PSK Preshared Key Deljeno geslo za dostop do omrežja
 Privacy Zasebnost
 Private Zasebno
 Propagation Razširjanje
PDU Protocol Data Unit Protokolna podatkovna enota
 Provisioning Dobava, zagotavljanje (storitev)
PSTN Public Switched Telephone Javno telefonsko omrežje, analogno.
 Network
 QoS Flow Tok QoS
QAM Quadrature Amplitude Modulation Kvadraturna amplitudna modulacija
QoS Quality of Service Kvaliteta storitve
RRM Radio Resource Management Optimalna razporeditev kanalov in oddajnih
 moči v celotnem omrežju
RSTP Rapid Spanning Tree Protocol Hitri protokol vpetega drevesa
RTP Real -Time Protocol Protokol za transport v realnem času
 Reassembly Ponovno sestavljanje segmentov
 Record Zapis
RedCap Reduced Capabilities Naprave z zmanjšanimi zmogljivostmi
 Reference Model Referenčni model
 Reflection Refleksija
 Refraction Lom
 Regenerator Obnavljalnik
 Registered Port Registrirana vrata
Rel Release Izdaja
 Repeater Obnavljalnik
 Representation Predstavitev vsebine
 Request Line Vrstica zahtevka
 Request -specific Polja, specifična za zahtevek
 Resolver (tudi Local DNS) Lokalni strežnik DNS
 Resource Vir
 Response Line Vrstica odgovora
 Retransmission Ponovna oddaja
 Reuse Ponovna uporaba
 Reuse Factor Faktor ponovne uporabe
 Roaming Prehajanje med operaterji, med dostopovnimi
 točkami
 Root DNS Korenski strežniki DNS
xv
## p17
V RMS Root Mean Square Voltage Efektivna napetost, ustrezna enosmerna
 napetost, ki bi dala enako moč kot primerjana
 izmenična. Za sinusno napetost velja 𝑉𝑅𝑀𝑆 =
 𝑉⁄√2, pri čemer je V amplituda sinusne
 napetosti.
 Router Usmerjevalnik
 Routing Protocol Usmerjevalni protokol
 Routing Table Usmerjevalna tabela
 Sampling Frequency Frekvenca vzorčenja
 Sandbox Peskovnik
 Scalability Razširljivost
 Scanning Skeniranje
 Scattering Sipanje
 Scheduling Razvrščanje
SLD Secondary Level Domains Sekundarne domene
SSL Secure Sockets Layer Plast varnih vtičnikov, varnostni komunikacijski
 protokol SSL
 Segment Segment
 Odsek
 Segmentation Razdelitev na segmente
 Sequence Number Sekvenčno število
SATA Serial ATA
 Serial Bus Zaporedno vodilo
 Serijsko vodilo
SPI Serial Peripheral Interface
 Server Strežnik
 Server Side Strežniški
SBA Service Based Architecture Storitveno osnovana arhitektura
 Service Capabilities Storitvene zmogljivosti
 Service Discovery Odkrivanje in registracija funkcij
SFC Service Function Chaining Veriženje omrežnih funkcij
 Service Layer Storitveni sloj
SSID Service Set Identifier Ime omrežja Wi -Fi
 Session Seja
SIP Session Initiation Protocol Protokol za inicializacijo sej
 Session Layer Sejna plast
STP Shielded Twisted Pair Oklopljeni sukani par
SMS Short Message Service Storitev pošiljanja kratkih sporočil
 Signaling Signalizacija
SS7 Signaling System No. 7 Signalizacija številka 7
xvi
## p18
SPA Single Page Application Enostranska aplikacija
 Slave Podrejeni
 Slice Rezina
 Slicing Rezinjenje
 Slicing Rezinjenje
 SCSI Small Computer System Interface
 SPF Small Form -factor Pluggable Mali vtični modul
 Socket Vtičnik
 SDN Software Defined Network Programsko določena omrežja
 SaaS Software -as -a-Service Storitve programske opreme v oblaku
 STP Spanning Tree Protocol Protokol vpetega drevesa
 Spatial Multiplexing Prostorsko ločeni kanali , p rostorsko
 multipleksiranje
 Spatial Stream Prostorsko neodvisni podatkovni tok
 sTLD Sponsored TLD Sponzorirane TLD
 SA Stand Alone Samostojna postavitev
 Start Bit Začetni bit
 State Machine Avtomat stanj
 Stateless Ne ohranjanje stanja
 Stop Bit Zaključni bit
 SCTP Stream Control Transmission Protokol za nadzor prenosa tokov
 Protocol
 Subcarrier Podnosilec
 SCS Subcarrier Spacing Razmik med sosednjimi nosilci
 Subnet Podomrežje
 Subnet Address, Subnet ID, Net ID, Naslov podomrežja
 tudi Network Address
 Subnet Mask Maska podomrežja
 Switch Stikalo
 SER Symbol Error Rate Verjetnost simbolne napake
 Tail Rep
 TKIP Temporal Key Integrity Protocol Protokol za zagotavljanje integritete časovno
 odvisnih ključev
 Three -Way Handshake Trosmerno rokovanje
 Tooltip Namig
 TLD Top -Level Domain Vrhnja domena
 TE Traffic Engineering Prometni inženiring
 Traffic Flow Prometni tok
 TCP Transmission Control Protocol Protokol za krmiljenje prenosa
 Transmission Path Prenosna pot
xvii
## p19
L4 Transport Layer Transportna plast
 TLS Transport Layer Security Protokol varnosti transportne plasti
 Tunnel Tunel
 Ubiquitous Connectivity Vseprisotna povezljivost
 uRLLC Ultra -Reliable Low Latency Zanesljive komunikacije z nizko zakasnitvijo
 Communications
 URI Uniform Resource Identifier Enoviti identifikator virov
 URL Uniform Resource Locator Enoviti naslov vira
 USB Universal Serial Bus
 Unnamed Root Nepoimenovani koren
 UTP Unshielded Twisted Pair Neoklopljeni sukani par
 URL Encoded Zakodiranje v URL
 USB -IF USB Implementers Forum
 UDP User Datagram Protocol Protokol uporabniških sporočil
 UP User Part Uporabniški del
 V2X Vehicle -to -Everything Povezovanje vozila z vsem
 VLAN Virtual LAN Navidezni LAN
 VPN Virtual Private Network Navidezno zasebno omrežje
 VL Visible Light Vidna svetloba
 VLC Visible Light Communication Brezžična lokalna omrežja z vidno svetlobo
 VoIP Voice over IP Prenos govora prek IP
 VoLTE Voice over LTE Prenos govora v 4G
 Web Splet
 WAF Web Application Firewall Požarna stena na aplikacijski ravni za spletne
 aplikacije
 Web Server Spletni strežnik
 WS WebSocket Spletni vtičnik
 Well -known Port Splošno znana vrata
 WAN Wide Area Network Prostrano omrežje
 WPS Wi -Fi Protected Setup Mehanizem zaščitene nastavitve omrežja Wi -Fi
 WLAN Wireless LAN Tehnologija brezžičnih lokalnih omrežij
 WPAN Wireless Personal Area Network Brezžična komunikacijska tehnologija
 kratkega dosega
 WSS WS Secure Varna oblika WS
xviii
## p20
Uporaba učbenika
 Okvirček z zgledi prikazuje
 konkretne zglede in primere, ki
 ponazarjajo razlago ter olajšajo
 razumevanje obravnavane snovi.
 Okvirček za poudarke izpostavlja nekatere ključne pojme, definicije in
 pomembne informacije, ki jih je treba posebej razumeti ali si jih
Uvod v komunikacijske sisteme v0.5.1.docx (6. 10. 2026 15:36:00 )
## p21
1 Uvod
1 Uvod
Termin »komunikacijski sistem« ni enoumno dolo čen. Morebitne razlike v
razumevanju tega, kaj komunikacijski sistem je, odra žajo skoraj stoletje
znanstvenega in tehnološkega razvoja , v katerem so bila postavljena teoretična
izhodišča za preučevanje ter udejanjen niz prakti čnih komunikacijskih sistemov.
Tradicionalna definicija termina komunikacijski sistem izhaja iz del Clauda
Shannona, ki je postavil matemati čno teorijo komunikacij [1], [2] . Splošni
komunikacijski sistem opredeli s petimi sestavnimi deli: izvor in ponor sporo čil, ki
sta prek sprejemnika in oddajnika povezna s komunikacijskim kanalom.
Slika 1: S hematski diagram Shannonovega splošnega komunikacijskega sistema
 [1]
Takšno pojmovanje komunikacijskega sistem a je odlično izhodišče za preučevanje
fizičnega prenosa signalov po komunikacijsk em kanal u. V njem pa težje
obravnavamo vidike omrežnih topologij, usmerjanja prometnih tokov v omrežju,
mobilnost naprav in uporabnikov ali zagotavljanje kvalitete storitev.
1.1 Komunikacijski sistem
V tem učbeniku komunikacijski sistem zato opredeljujemo nekoliko širše. Tudi za
naše potrebe bomo izhajali iz omenjenega splošnega komunikacijskega sistema.
Njegove sestavne dele bomo razdelali podrobneje ter z njim opisali dogajanje v
digitalnem komunikac ijskem kanalu. Z digitalnimi komunikacijskimi kanali bomo
med seboj povezovali tudi omrežne elemente in tako v komunikacijskih sistemih
naslovili njihov omrežni vidik (angl. Networking).
Komunikacijski sistem sestavljajo:
 ▪ Komunikacijski kanal i: so fizičn e povezav e oz. prenosn e pot i med dvema
 točkama ter oddajnik om in sprejemnik om na konceh te prenosne poti .
 Digitalni komunikacijski kanali lahko vključujejo tudi kanalski kodirnik in
 dekodirnik za povečanje zanesljivosti prenosa .
1
## p22
1 Uvod
 ▶ Komunikacijski kanali priključujejo na omrežje terminalne naprave
 ter povezujejo med seboj omrežne elemente.
 ▪ Omrežni elementi : so naprave, ki se s komunikacijskimi kanali povezujejo
 med seboj ter z enim ali več izvori in ponori. Povezani omrežni elementi
 tvorijo komunikacijsko omrežje. V primerjavi z neposredno povezavo med
 izvorom in ponorom s skupnim komunikacijskim kanalom (oz. isto prenosno
 potjo) , omogoča komunikacijsko omrežje:
 ▶ nizanje večjega števila (tudi) raznolikih prenosnih poti na poti med
 izvorom in ponorom . O mogoča pretvorbe fizičnih signalov, če
 raznolikost prenosn ih poti v komunikacijskih kanalih to zahteva ,
 ▶ priključevanje in povezovanje večjega števila izvorov in ponorov
 (komunikacija več -z-več ),
 ▶ usmerjanje signalov ali podatkovnih tokov prek omrežnih elementov
 med izvorom in ponorom, ki komunikacijsko storitev omrežja v
 nekem trenutku dejansko potrebujeta ,
 ▶ optimizacijo potrebnih virov za zagotavljanje komunikacijskih storitev
 nizu uporabnikov.
 ▪ Terminalne naprave : so naprave, ki jih priključujem o na komunikacijski
 kanal ali omrežje . Niso in ne opravljajo nalog, ki jih opravljajo omrežni
 elementi. Terminalne naprave same so lahko izvori in ponori signalov oz.
 tvorci in prejemniki sporočil, ki jih želimo posredovati . Na omrežje priključen
 strežnik je terminalna naprava, hkrati pa tudi izvor (in ponor) sporočil.
 Terminalna naprav a lahko opravlja pretvarjanje izvornih signalov v obliko,
 primerno za nadaljnjo obdelavo, vključno z analogno -digitalno pretvorbo in
 izvornim kodiranjem signala. Prek komunikacijske ga kanal a te rminal (in
 prek njega izvor) dostopa do omrežnih storitev , kot npr. posredovanje
 sporočil prek niza omrežnih elementov v omrežju do ustreznega ponora.
2
## p23
1 Uvod
1.2 Primer komunikacijskega sistema
Komunikacijski sistem, ki ga kaže Slika 2, sestavlj ajo tri terminaln e naprav e in štirje
omrežni elementi, ki sestavljajo omrežje. Komunikacijski kanali povezujejo
terminala z omrežjem in omrežne elemente med seboj. Uporabljene prenosne poti
in tehnologije v posameznem kanalu so lahko popolnoma različne. Terminal lahko
nastopa v vlo gi posrednika med človekom in sistemom (npr. mobilni terminal ali
osebni računalnik) ali pa deluje avtonomno (strežnik, ki se odziva na zahtevke).
 Slika 2: Komunikacijski sistem
Ko želimo v sistemu dodatno poudariti oz. pojasniti tudi informacijski vidik njegove
rabe, govorimo o informacijski -komunikacijskih sistemih in tehnologijah (angl.
Information -Communication Technologies, ICT). Tvorba in obdelava informaciji se
praviloma vr ši v končnih, terminalnih napravah. V sodobnih IKT sistemih sta
informacijski in komunikacijski vidik testno prepletena in je natančna ločnica med
njima pogosto težko določljiva.
3
## p24
2 Elementi komunikacijskega sistema
2 Elementi komunikacijskega siste m a
V tem poglavju predstavimo osnovne naloge gradnikov , kot so komunikacijski
kanal, komunikacijski terminal ter omrežj e z omrežnimi elementi. Seznanimo se s
klasifikacijo in načini opisovanja signalov, ki jih tvorijo izvori oz. ki jih prenašamo po
komunikacijskih kanalih. Podamo tudi značilnosti in namen topoloških, plastovitih
in funkcionalnih modelov komunikacijskih sist emov, ki prispevajo k njihovem
lažjem razumevanju, načrtovanju in izvedbi.
Najb olj zvedavi bralci si lahko dodatno pomagajo s podrobnejšimi tujimi [3] in
domačimi [4], [5] viri.
2.1 Signali izvorov
Signali izvorov se razlikujejo po fizikalni veličini, ki podaja informacijo, ter po
zveznosti in časovni kontinuiteti vrednosti (amplitud ) signala.
2.1.1 Analogni izvorni signali
Analogni signali so časovno kontinuirane in amplitudno zvezne funkcije fizikalnih
veličin. To pomeni, da ima tak signal v intervalu opazovanja v vsakem trenutku
definirano vrednost. Vrednost signala 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡) lahko zavzame vsako vrednost med
 minimalno in maksimalno
 vrednostjo analognega signala ,
 Izvor človeškega govora so glasilke.
 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖_𝑚𝑖𝑛 ≤ 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖 ≥ 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖_𝑚𝑎𝑥.
 Analogni izvorni signal, ki ga tvorijo, Analogni signal opišemo z analogno
 je spreminjanje zračnega tlaka.
 funkcijo vrednosti signala v
 Govorni signal lahko torej opišemo odvisnosti od časa.
 kot časovno kontinuirano in
 Analogni signal ene fizikalne veličine
 amplitudno zvezno funkcijo tlaka.
 lahko pretvorimo v analogni signal
 druge veličine. Mikrofon pretvori
človeški glas ( nihanje zračnega tlaka) v nihanje električne napetosti na izhodu iz
mikrofona. Na vrvico pritrjena konzerva pretvori nihanje zračnega tlaka v nihanje
vrvice. S takšnimi pretvorbami analogne izvorne signale prilagodimo za obdelavo
ali prenos po izbrani prenosni poti.
Za prenos analognega signala po digitalnem komunikacijskem kanalu je potrebna
analogno -digitalna pretvorba , poglavje 2.1.3.1. T o pretvorb o izvaj a komunikacijski
terminal , poglavje 2.2.4 .
4
## p25
2 Elementi komunikacijskega sistema
2.1.2 Digitalni in binarni izvorni signali
 Vrednosti digitalnega signala lahko
 zavzemajo le eno (in ne tudi
 Primer digitalnega signala je niz
 vmesnih) iz omejenega nabora
 znakov , ki ga predstavlja niz črk, ločil
 diskretnih vrednosti. Hkrati so
 in števil. Digitalne signale lahko
 vrednosti diskretnega signala znane
 preslikamo v binarno obliko. S kodno
 oz. določene le ob diskontinuranih
 tabelo vsem možnim vrednostim
 časih (in ne tudi vmesnih). Signal ima
 digitalnega signala (črke, ločila,
 vrednosti določene le ob
 števila) določimo unikatne
 večkratnikih časa periode T. Če
 kombinacije binarnih števil. V tabeli
 poznamo trenutke, ko je digitalni
 ASCII jih npr. preslikamo v nize
 signal opredeljen, ga lahko opišemo
 dolžine 7 ali 8 bitov.
 z diskretno številsko vrednostjo
 signala ob teh trenutkih. Z drugimi
besedami, vrednost signal a lahko zapišemo z znak i oz. števil i. Vrednosti diskretnih
izvornih signalov so omejene na končno množico znakov iz abecede, ki jo uporablja
izvor.
 Enačba 1
 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖[𝑖]; 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖 ⊂ 𝑜1, 𝑜2, 𝑜3, 𝑜4, …
Če zaloga diskretnih vrednosti signala obsega le dve vrednosti, govorimo o
binarnem signalu.
 Enačba 2
 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖 ⊂ {0,1}
Binarne izvorne signale pogosto imenujemo tudi binarni nizi . Takšno
poimenovanje je smiselno, saj pri njih ne gre za signal v smislu poteka fizikalne
veličine v odvisnosti od časa, ampak za niz digitalnih oz. binarnih znakov.
2.1.3 Analogno in digitalno
 Analogno -digitalna pretvorba (angl.
 Analog -Digital Conversion, AD) je
 Primer binarnega izvornega signala
 je niz znakov, ki zavzemajo binarni postopek, s katerim analogni signal
 vrednosti 0 ali 1 in predstavljajo bite v pretvorimo v digitalno obliko. Signal
 v digitalni obliki lahko nato
 oddanem okviru Ethernet. Ta okvir v
 sebi nosi del datotek e s procesiramo z digitalnimi postopki
 ter hranimo ali prenašamo v digitalni
 programčkom, ki ga na svoj
 računalnik nalagamo s strežnika. obliki. Prednosti digitalne obdelave,
 Binarni niz določa informacijo, ki jo v hrambe in prenosa signalov so
 številne 1.
 času prenesemo prek digitalnega
 komunikacijskega kanala.
1 Nekatere od prednosti so npr. uporaba zmogljivih program irljivih digitalnih
signalnih procesorjev za obdelavo signalov, robustnost ob degradacijah signala pri
prenosu in z njo večja kvaliteta govorne komunikacije v digitalnih mobilnih
komunikacijski sistemih, shranjevanje signalov v oblačnih shrambah, enostavna
5
## p26
2 Elementi komunikacijskega sistema
Inverzni postopek je digitalno -analogna pretvorba (angl. Digital -Analog
Conversion, DA), ki rekonstruira prej digitalizirani analogni signal. Zaradi značilnosti
pretvorbe AD , rekonstruirani analogni signal ni popolnoma identičen izvornemu.
2.1.3.1 Analogno -digitalna pretvorba
Namen analogno -digitalne pretvorbe je pretvorba amplitudno zveznega in
časovno kontinuiranega signala v obliko z diskretnim amplitudnimi vrednostmi in
znanim vrednostmi signal a le ob diskretnih trenutkih . Pretvorbo sestavljata dva
koraka , časovno vzorčenje in kvantizacija vzorcev.
 Slika 3: Časovni vzorci zveznega signala in kvantizacija vzorcev
Časovno vzorčenje signala
Časovno vzorčenje signala zagotovi časovno diskretne , še vedno pa amplitudno
zvezne vzorce signala. Časovno kontinuirani signal tipično vzorčimo z enakomerno
periodo med vzorci – čas vzorčenja , 𝑇𝑣𝑧. Frekvenca vzorčenja (angl. Sampling
Frequency) je inverzna vrednost tega časa ⁄ . Za pravilno preslikavo
 , 𝑓𝑣𝑧 ≥ 1 𝑇𝑣𝑧
analognega v digitalizirani signal mora biti vzorčevalna frekvenca večja ali enaka
dvakratniku najvišje frekvence v vzorčenem signalu. Ta pogoj se imenuje Nyquistov
oz. Nyquist -Shannonov teorem o vzorčenju. Tako določeno vzorčevalno frekvenco
imenujemo tudi Nyquistova frekvenca.
 Enačba 3
 𝑓𝑣𝑧 ≥ 2 ∙ 𝑓𝑚𝑎𝑥
Za analogno -digitalno pretvorbo moramo zato poznati in po potrebi z ustreznimi
siti omejiti frekvenčni spekter izvornega signala. Prenizka vzorčevalna frekvenca ne
omogoča verodostojnega opisa analognega signala, pri čemer naknadna
rekonstrukcija s pomočjo digitalno -analogne pretvor be ni več pravilna. Previsoka
izdelava kopij signalov, digitalizirani govorni signal lahko dodamo kot priponko v
elektronsko pošto, itd.
2
## p27
2 Elementi komunikacijskega sistema
 vzorčevalna frekvenca sicer ne vodi
 do degradacij, a ustvari preveliko
 Osciloskop je n aprava , ki omogoča število podatkov, ki po nepotrebnem
 obremenjujejo komunikacijski
 merjenje in prikaz časovnega poteka
 signalov . sistem.
 Vrednosti časovnih vzorcev so še
 vedno zvezne.
Če vzorčevalna frekvenca ni dovolj velika, pride do t.i. prekrivanja v frekvenčnem
spektru vzorčenega signala (angl. Aliasing). Pravilna digitalno -analogna pretvorba
potem ni več mogoča.
Kvantizacija vzorcev
Kvantizacija preslika zvezn o vrednost časovn ega vzorc a v končno število kvantov –
delov, na katere razdelimo celotno zalogo vrednosti zveznega signala. Vsem
(zveznim) vrednostim, ki padejo v isti kvant, pripišemo isto kvantizirano vrednost.
Kvantizirane vrednosti se zato deloma razlikujejo od zveznih. Razlika se imenuje
kvantizacijska napaka. Skupna posledica kvantizacijskih napak pa se kaže kot
kvantizacijski šum.
Velikost kvanizacijske napake je odvisna od števila kvantov v uporabljenem AD
pretvorniku. Število kvanto v je tipično 2𝑛. Pri tem je n število bitov, ki jih
potrebujemo za opredelitev izbranega kvanta. Govorimo npr. o 8 -bitnem
kvantizatorju, vrednost vzorca je pri tem umeščena v enega od 256 možnih
kvantov, izbrani kvant pa opredelimo z 8 biti.
Če je kvantizator bolj ločljiv (večji n), je število kvantov večje, kvantizacijska napaka
manjša, za zapis digitaliziranega signala pa potrebujemo več bitov . Bolj grob
kvantizator povzroči večjo kvantizacijsk o napako, a za zapis signala potrebuje
manjše število bitov. Odločitev o tipu kvantizatorja zato pogojuje uporabniški
primer. Ta določa, kaj je za nas ustrezen kompromis med jakostjo kvanti zacijskega
šuma in številom bitov za opis signala.
Ne glede na izbiro kvantizatorja, kvantizacijskega šuma ne moremo povsem
izničiti. Lahko ga le omejujemo.
2.1.3.2 Digitalno -analogna pretvorba
Digitalno -analogna pretvorba iz digitalnega niza tvori analogni signal. Tudi ta
poteka v dveh fazah. Najprej posamezni kvantizirani vzorec pretvorimo v ustrezno
velikost vzorca. Vsem kvantiziranim vzorcem v istem kvantu pripišemo enako
vrednost. Odstopanja od velikosti izvornih nekvantiziranih vzorcev so posledica
kvantizacijske napake.
N iz dekvantiziranih vzorcev nato frekvenčno omejim o z nizkoprepustnim (angl.
Low Pass) sitom. Mejna frekvenca sita je Nyquistova frekvenca. Takšno filtriranje
linearno interpolira vrednosti niza dekvantiziranih vzorcev in vrne časovno zvezno
krivuljo, ki povezuje vrednosti niza dekvantiziranih vzorcev.
3
## p28
2 Elementi komunikacijskega sistema
2.1.4 Časovna in frekvenčn a ponazoritev signalov
Signale izvorov in signale na prenosni poti pri obravnavi v komunikacijskih sistemih
opisujemo na dva načina, z njihovim časovnim potekom ali z njihovim frekvenčnim
spektrom. Ne glede na način opisa signala, gre v obeh primerih za isti signal. Med
obema ob likama opisa prehajamo s Fourierovo oz. inverzno Fourierovo
transformacijo. To je matematična operacija, ki preslikava med obema opisoma. S
Fourierovo transformacijo signala ne spremenimo, ostaja isti, le način njegovega
opisa je drugačen.
Funkcija časovnega poteka signala podaja vrednosti signala v odvisnosti od časa.
Čas je torej neodvisna spremenljivka, amplituda signala pa odvisna, skladno s
funkcijo, ki signal opisuje. Časovna ponazoritev signala je blizu človekovemu
pojmovanju obnašanj a vrednosti signala. Slika 4 prikazuje časovn i potek zvočnega
signala 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡). Fizikalna veličina izvornega signala je sprememba zračnega tlaka
[Pa]. Z mikrofonom izvorni signal pretvorimo v analogni električni signal
𝑜𝑝𝑟𝑒𝑡𝑣𝑜𝑟𝑗𝑒𝑛𝑖(𝑡). Na sliki opazujemo trajanje signala v časovnem obdobju 45 ms.
Amplituda 2 izvornega signala je omejena na ±3 Pa . Signal je periodičen in je (skoraj)
sinusne oblike , s frekvenco 775 Hz. Izvorni signal na sliki je žvižg pri frekvenci 775
Hz.
 Zakaj časovna in frekvenčna ponazoritev signalov?
 Številna dogajanja v komunikacijskem kanalu lažje preučujemo in
 pojasnimo, če poznamo frekvenčni spekter signala in frekvenčno pogojene
 karakteristike prenosne poti.
 Frekvenčno odvisno je lahko slabljenje ali šum in druge degradacije signala.
 Širina frekvenčnega spektra signala je ključni podatek za pravilno analogno -
 digitalno pretvorbo. Poznavanje spektrov signala je temelj frekvenčnega
 načrtovanja radijskega dostopa v brezžičnih in mobilnih omrežjih.
2 Vrednosti na osi y so izražene v decibelih, dB. Vrednost v decibelih je izračunana
glede na referenco največjega možnega signala na izhodu iz mikrofona. Ker je slika
zaslonski posnetek aplikacije na navadnem mobilnem telefonu, natančne
karakteristike mikr ofona ne poznamo. Tipično pa 0 dB v tem primeru ustreza
referenci približno 50 mV RMS . Če pri oceni upoštevamo še tipično občutljivost
mikrofonov v mobilnih napravah, ki je 5.0 mV/Pa , lahko ocenimo, da je amplituda
signala na izhodu mikrofona 16 mV, amplituda našega izvornega signala približno
3 Pa.
4
## p29
2 Elementi komunikacijskega sistema
 Slika 4: Časovni potek pretvorjenega zvočnega signala
 Frekvenčni spekter signala podaja
 Spektralni analizator je n aprava, ki
 skupek vseh frekvenčnih
 omogoča merjenje in prikaz
 komponent, ki ta signal sestavljajo.
 frekvenčnega spektra signalov .
 Pri frekvenčni analizi periodičnih
 signalov so frekvenčne komponente
harmonični signali z različnimi frekvencami. Ustreza kombinacija skupka
harmoničnih signalov, vsakega z ustrezno amplitudo, se sestavi v izhodiščni signal.
Slika 5 prikazuje frekvenčni spekter istega zvočnega signala, ki izkazuje izrazito
komponento pri frekvenci 775 Hz. Opazimo tudi dve doda tni komponenti pri dva -
in trikratniku te frekvence. To so višje -harmonske frekvence, saj žvižg oz. pisk ni bil
popolnoma idealen oz. čist.
 Slika 5: Frekvenčni spekter zvočnega signala
5
## p30
2 Elementi komunikacijskega sistema
2.1.4.1 Primer inverzne Fourierove preslikave
Primer inverzne Fourierove preslikave je pravokotni 3 signal, ki ga sestavimo iz niza
35 frekvenčnih komponent . Vrednost d je naravno število, ki v našem primeru
zavzema lihe vrednosti med 1 in 35. Posamezna komponenta oz. njihova vsota je
določen a z:
 1
 ∑ ( Enačba 4
 𝑑
 𝑑∙sin(𝑑 ∙2𝜋∙𝑡))
Časovni potek signala, ki je vsota harmoničnih sinusnih funkcij z ustrezno
amplitudo in frekvenco, se s svojo obliko približuje periodičnemu pravokotnemu
signalu. Odstopanja, ki so opazna predvsem ob prehodih med maksimalnimi in
minimalnimi vrednostmi sign ala, so posledica omejitve niza na zgolj 35 vrednosti.
Odstopanja se zmanjšajo (oz. izničijo), če število komponent v vsoti povečujemo (v
neskončnost).
 Slika 6: Približek pravokotnega signala, sestavljen iz niza sinusnih komponent
Tako kot smo z inverzno transformacijo signal sestavili iz njegovih komponent, ga
s Fourierovo transf ormacijo na te komponente razgradimo.
2.1.5 Izvorni signali in prenos prek komunikacijskega sistema
Nekatere a nalogne izvorne signale lahko prek komunikacijskega kanala
prenašamo v njihovi izvorni obliki (npr. zvok prek zraka). Izvorni in signal na
prenosni poti sta v tem primeru ista . Če prenašamo signal v pretvorjeni analogni
obliki ( npr. električni ekvivalent zvoka iz mikrofona, priključenega na ožičeni medij) ,
staizvorni in signal na prenosni poti različni fizikalni veličini, imata pa enako obliko.
Če izvorne signalne pred prenosom pretvorimo v diskretno obliko ali če je že sam
izvor diskreten, so primerni za prenos po digitalnem komunikacijskem kanalu
(poglavje 2.2.1) . Diskretna oblika izvornega signala predstavlja »recept«, po katerem
oddajnik sestavlja signal (poglavje 2.2.3.2) na prenosni poti (poglavje 2.2.2).
3 Natančneje, gre za približek periodičnega pravokotnega signala.
6
## p31
2 Elementi komunikacijskega sistema
2.2 Komunikacijski kanal
Komunikacijski kanal (angl. Channel) povezuje izvor in ponor informacij. V tem
kontekstu lahko govorimo tudi o oddajni (izvorni) in sprejemni (ponorni) strani.
Izvori in ponori informacij so lahko komunikacijski terminali (končne naprave) ali
omrežne naprave. Če je izvor terminal, obravnavamo povezovanje končne naprave
neposredno na drugo končno napravo ali na omrežje. Če je izvor omrežna naprava,
pa preučujemo povezovanje omrežnih naprav v omrežj u.
Komunikacijske kanale lahko delimo v analogne in digitalne kanale. Analogni
kanali so namenjeni prenosu vhodnih informacij, zapisanih v analogni obliki, torej
kot časovna (oz. frekvenčna) funkcija neke fizikalne veličine. Digitalni
komunikacijski kanali so namenjeni prenosu digitalnih oz. binarnih nizov podatkov.
Prek digitalnega kanala lahko prenašamo tudi informacije o analognih izvornih
signalih. V tem primeru mora komunikacijski terminal opraviti tudi analogno -
digitalno pretvorbo. Analogni signal torej digitaliziramo in ga v digitalni obliki
prenesemo prek digi talnega komunikacijskega kanala.
V tem poglavju si bomo nekoliko podrobneje ogledali dogajanje v digitalnem
komunikacijskem kanalu, saj so takšni kanali v sodobnih komunikacijskih sistemi
prevladujoči.
A ne pozabimo, pole g komunikacijskih kanalov, komunikacijski sistem vključuje
tudi omrežne vidike komunikacije . A o tem več v nadaljevanju (poglavje 2.4 ).
2.2.1 D igitaln i komunikacijsk i kanal
P rek fizične prenosne poti, ki je tudi del kanala, komunikacijski kanal prenaša
signale od izvora do ponora. Slika 7 prikazuje gradnike digitalnega
komunikacijskega kanala. Pri tem smo predpostavili, da je izvor digitalen oz.
digitaliziran, zato je vhodni signal v digitalni komunikacijski kanal niz informacijskih
znakov , 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖], pri tem pa velja 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖 ⊂{𝑜1, 𝑜2, 𝑜3, 𝑜4, … }. Če znake
črpamo iz knjižnice znakov, ki jo prestavljata dve vrednosti, 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖 ⊂ {0,1},
govorimo o binarnem informacijskem nizu.
 Slika 7: Model digitalnega komunikacijskega kanala
7
## p32
2 Elementi komunikacijskega sistema
Glede na dani informacijski niz 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖] kanalski kodirnik in oddajnik na
oddajni strani zagotovita prilagoditev in pripravo signalov za izbrano prenosno pot.
 ▪ Kanalski kodirnik bitom informacijskega niza 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖] dodaja
 dodatne, redundančne bite oz. redundanco. Redundanca je potrebna za
 detekcijo in korekcijo napak pri sprejemu. Kanalsko kodiranje in z njim
 stopnja dodane redundance je zato tesno povezana z razmerami pri
 fizičnem prenosu signalov po prenosni poti. Na poteh, kjer je degradacija
 prenesenih signalov večja (npr. radijske komunikacije zaradi šumov, odboj ev
 in slabljenja signalov), je potrebno več redundance, s katero nato kanalski
 dekodirnik bolj pravilno določi sprejeti informacijski niz 𝑠𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖]. Z
 dodajanjem redundance možnosti napak v sprejetem informacijskem nizu
 sicer nikoli ne moremo popolnoma izničiti, lahko pa verjetnost teh napak
 znižamo na sprejemljivo vrednost . Na prenosnih poteh, kjer je degradacija
 signalov majhna (ožičene povezave, npr. optično vlakno) , je potrebnih manj
 redundanč ih informacij. V skrajnem primeru, ko je pričakovana verjetnost
 napak pri prenosu za izbrani primer uporabe v celoti sprejemljiva, lahko
 kanalski kodirni k v digitalnem kanalu celo opustimo.
Izhod iz kanalskega kodirnika je kodirani binarni niz 𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗], ki ga sestavljajo
informacijski in redundanč ni biti, ter prestavlja vhod v oddajnik.
 ▪ Oddajnik sestavlja več gradniko v, pri čemer sta modulator oz. mešalnik
 opcijska.
 ▶ Signalni generator je ključni vmesni člen med binarnimi niz i in
 fizičnimi signali, ki se prenašajo po prenosni poti. Signalni generator
 izhaja iz izbrane knjižnice simbolov 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖[𝑘]. Simbol (angl. Symbol) je
 osnovni gradnik signala , v knjižnici pa potrebujemo najmanj dva
 različna simbola, 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖[𝑘] ⊂ {s1(t), s2(t)} .
V signalnem generatorju mora biti opredeljena tudi preslikava med možnimi znak i
kodiranega niza 𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗] in množico simbolov 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖[𝑘]. Če imamo v množici
simbolov 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖[𝑘] dva simbola, govorimo o dvonivojskem kodiranju. Denimo, da
je simbol s1(t) eno sekundo trajajoč električni impulz z amplitudo +1V, s2(t) pa
podoben pulz z amplitudo -1V. Preslikava bi npr. vrednosti logične »0« iz
𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗] ⊂ {0,1} pri pi sala simbol s1(t), vrednosti »1« pa s2(t).
 Kodirani informacijski niz je »navodilo«, simboli pa raznobarvne kroglice, ki
 jih signalni generator skladno z navodilom in izbrano preslikavo niza v
 ogrlico.
Signalni generator bi prejemal bite 𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗] iz vhodnega niza in jih glede na
njihove vrednosti ter tako dogovorjena pravila preslikaval v ustrezne simbole.
Simbole bi nizal v časovno zaporedje, ki predstavlja diskretni signal 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖(𝑡).
Poleg dvonivojskega kodiranja (angl. Keying) v digitalnih komunikacijskih kanali
pogosto srečamo večnivojsko kodiranje. V tem primeru je knjižnica simbolov večja,
𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖[𝑘] ⊂ {s1(t), s2(t), … , s𝑖(t), … , s𝑛(t)} . Velikost knjižnice n je tipično potenca števila
8
## p33
2 Elementi komunikacijskega sistema
2. Pri večnivojskem kodiranj v posamezni simbol preslikamo več kot en bit iz
informacijskega niza naenkrat.
Pri knjižnici z osmimi različnimi simboli, n=8, bi v posamezni simbol preslikali
zaporedje 3 bitov iz informacijskega niza. Trije biti lahko zavzamejo 2 3=8 različnih
kombinacij, vsaka med njimi pa ravno izbere enega od osmih simbolov
𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖[𝑘], 𝑘 = 1. .8.
Pri večnivojskem kodiranju posamezni simbol »nosi« več kot samo en bit
informacije. Hitrost oddajanja bitov je zato višja od hitrosti oddajanja simbolov. To
lahko pomembno vpliva na doseženo bitno hitrost v realnem komunikacijskem
kanalu. V sodobn ih kodnih in modulacijskih pristopih je v knjižnici simbolov lahko
celo 2 12 ali več simbolov!
 • Modulator je opcijski gradnik, ki signal v osnovnem frekvenčnem pasu 4
 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖(𝑡) iz signalnega generatorja vtisne v dodatni, nosilni signal 𝑜𝑛𝑜𝑠𝑖𝑙𝑛𝑖(𝑡).
 Nosilni signal je najpogosteje harmonični signal. Modulator s signalom
 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖(𝑡) spreminja amplitudo, frekvenco, fazo ali kombinacijo amplitude in
 faze nosilnega signala. Modulirani signal 𝑜𝑚𝑜𝑑𝑢𝑙𝑖𝑟𝑎𝑛𝑖(𝑡) ima drugačne
 frekvenčne lastnosti kot vhodni signal v modulator 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖(𝑡). Najpogosteje
 se modulirani signal iz osnovnega frekvenčnega pasu premakne k drugi
 frekvenci, imenovani vmesna frekvenca.
Ob modulatorju lahko v oddajniku uporabimo tudi mešalnik . Njegov namen je
dodatno premikanje moduliranega signala v druga frekvenčna območ ja.
Modulator in mešalnik sta lahko sicer implementirana v enem gradniku , tipično pa
sta modulacija (in premik na vmesno frekvenco) ter mešanje (in prilagodljivo
premikanje na izbrano ciljno nosilno frekvenco) izvedena ločeno.
Mešalnik uporabimo v primerih, ko bi radi modulirani signal učinkovito frekvenčno
premikali na druge frekvence. S tem se npr. dosežemo oddajanje radijskega
signala na frekvencah, kjer nam je to dovoljeno. Podobno lahko na isti prenosni poti
uredimo več loč enih komunikacijskih kanalov 5 ali poskrbimo za dvosmerni prenos.
 ▪ Oddajno vezje je elektronsko vezje, ki tvori fizični signal na prenosni poti
 𝑜𝑑𝑑𝑎𝑛𝑖(𝑡). Generira torej električn o, elektromagnetn o, optičn o ali drugo
 fizikalno veličino, ki je prilagojena uporabljeni prenosni poti. Zgotovi
 ustrezn o amplitud o in moč oddanega signala. Oddajno vezje in signalni
 generator sta lahko implementirana v enem gradniku .
4 Osnovni frekvenčni pas pri digitalnem komunikacijskem kanalu je določen s
pripadajočim frekvenčnim potekom časovnega signala 𝑜𝑠𝑖𝑚𝑏𝑜𝑙𝑖(𝑡) kot pride iz
signalnega generatorja. Osnovni frekvenčni pas pri analognih signalih pa določa
kar frekvenčni potek izvornega signala 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡).
5 Potreba po več komunikacijskih kanalih na isti prenosni poti je komunikacijskih
sistemih pogosta. V primeru brezžičnih komunikacij si uporabniki delijo isto
prenosno pot. Z modulacijo lahko uredimo sodostop do te prenosne poti. Podobna
potreba se pojavi p ri dvosmernem prenosu (angl. Duplex), kjer vsak terminal deluje
hkrati kot izvor in ponor informacij, zato moramo na isti prenosni poti zagotoviti
komunikacijo v obe smeri. Poleg ločevanje signalov po frekvencah, poznamo sicer
še druge načine za sodostop i n smerno ločevanje signalov.
9
## p34
2 Elementi komunikacijskega sistema
Na ponorni strani komunikacijski kanal zaključujejo ustrezni sprejemni oz.
dekodirni elementi.
 ▪ Sprejemno vezje zajema signal 𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖(𝑡) na ponorni strani prenosne poti. Ta
 signal se razlikuje od oddanega signala 𝑜𝑑𝑑𝑎𝑛𝑖(𝑡), ker je oslabljen ter
 degradiran zaradi šumov, motenj in disperzije. Razmerje moči ⁄
 𝑆𝑁
 sprejetega signala in dodanih šumov ključno določa uspešnost nadaljnjih
 korakov na sprejemni strani, vključno z verjetnostjo napak pri dekodiranju
 simbolov in napak v dekodiranem bitnem nizu ter maksimalno kapaciteto
 komunikacijskega kanala.
 ▪ Sprejemni mešalnik in d emodulator sprejeti signal 𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖(𝑡) ponovno
 vrneta iz zamaknjene na vmesno frekvenco ter z demodulacijo izluščita
 digitalni signal v osnovnem frekvenčnem pasu 𝑠𝑠𝑖𝑚𝑏𝑜𝑙𝑖(𝑡).
 ▪ Vzorčevalnik in odločitveno vezje v sprejetem digitalnem signalu
 razbereta najbolj verjetno zaporedje simbolov 𝑠𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗], ki bi tvorili ta signal
 v izvoru. Vzorčevalnik zajame časovno diskretne vzorce sprejetega
 digitalnega signala, odločitveno vezje pa določi, kateri simbol ustreza
 posameznemu vzorcu iz sprejetega signala.
Podobno kot sprejeti (modulirani) signal , se tudi (demodulirani) digitalni signal na
ponorni strani zaradi vpliva prenosne poti razlikuje od digitalnega signala na izvorni
strani. To pomeni, da simboli v digitalnem signalu v ponoru nimajo čisto enake
oblike oz. trajanja kot v izvoru.
Zato je odločitev o simbolih bistveno bolj zahtevna kot generacija simbolov na
izvorni strani. Če odločitveno vezje zaradi prevelike degradacije sprejetega signala
sprejeti simbol določi napačno, govorimo o simbolni napaki oz. o pogostosti
simbolnih napak (angl. Symbol Error Rate, SER).
Napačno sprejeti simboli vodijo v napačno sprejete bite v nizu 𝑠𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗]. Simbolne
napake pri sprejemu se tako odražajo tudi kot bitne napake pri sprejemu.
 ▪ Kanalski dekodirnik ob pretvorbi v ponorni informacijski niz 𝑠𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖] z
 redundanco odpravlja bitne napake v nizu 𝑠𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗], oz. skuša določiti
 informacijski niz 𝑠𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖], ki je brez bitnih napak oz. z največjo
 verjetnostjo ustreza oddanemu informacijskemu nizu 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖].
 Uspešnost odprave napak (angl. Error Correction), je odvisna od verjetnosti
 simbolnih napak, deleža dodane redundance in tehnike kanalskega
 dekodirnika, odločitvenega vezja in vzorčevalnika.
Ob uspešni odpravi vseh bitnih napak velja:
 Enačba 5
 𝑠𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖] = 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖]
Z dodano redundanco lahko ta enačba velja torej tudi v primeru, ko je za nekatere
j:
 Enačba 6
 𝑠𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗] ≠ 𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗]
10
## p35
2 Elementi komunikacijskega sistema
2.2.2 Prenosna pot
Prenosna pot (angl. Path, Transmission Path), je fizični medij, ki povezuje izvorni in
ponorni komunikacijski termina l. V sodobnih komunikacijskih sistemih
uporabljamo različne fizične medije. Nekateri med njimi so:
 ▪ Brezžični mediji
 ▶ Prazen prostor
 ▶ Atmosfera
 ▶ Voda
 ▪ Ožičeni mediji
 ▶ Kovinski vodniki
 - Parica
 - Koaksialni kabel
 - Kovinski valovod
 ▶ Optična vlakna
 - Enorodovna vlakna
 - Mnogorodovna vlakna
Signali v naštetih medijih so elektromagnetna valovanja oz. svetloba. Mediji se med
seboj pomembno razlikujejo v tem, katere frekvence signalov lahko prenašajo,
kakšno je njihovo slabljenje, če oz. kako je slabljenje odvisno od frekvence signalov,
ali pri prenosu signalov prihaja do frekvenčne razpršitve signala (angl. Dispersion)
in podobno. Izbira in poznavanje značilnosti prenosne poti zato pogojuje, kakšne
signale bomo pri prenosu v komunikacijskem kanalu lahko uporabili, kakšna bo
hitrost razširjanja signala, kako velika bo degradacija signalov na prenosni poti in
kakšna bo zmogljivost oz. kapaciteta komunikacijskega kanala.
2.2.3 Signali na prenosni poti
 Signali na prenosni poti so fizikalne
 Človeški govor (zvok) je v izvorni veličine. Sprememba signala na
 obliki analogno spreminjanje vhodu na prenosno pot se širi (angl.
 zračnega tlaka. Zato takšnega Propagation) po prenosni poti proti
 signala ne moremo prenašati po ponoru. Fizikalna veličina, ki jo
 vakumu. Ta signal ni prilagojen oz. ne izberemo za signal, mora ustrezati
 ustreza izbrani prenosni poti. izbrani prenosni poti. Prav tako mora
 biti prenosni poti prilagojeno tudi
 To pa ne pomeni, da brezzračni
 frekvenčno območje signala.
 prostor ni odlična prenosa pot za npr.
 elektromagnetna valovanja. V optičnem vlaknu lahko prenašamo
 svetlobo (elektromagnetno
 valovanje) npr. pri frekvencah 6 194,
231 ali 353 THz. Elektromagnetnega signala, ki je namenjen prenosu po sukanih
dvovodih in frekvenčno sega do nekaj 100 MHz, po optičnem vodniku brez
6 To ustreza valovnim dolžinam svetlobe 1550, 1300 in 850 nm.
11
## p36
2 Elementi komunikacijskega sistema
dodatnih pretvorb ne moremo prenašati, saj optični vodnik ne omogoča prenosa
pri tako nizkih frekvencah.
Kot smo omenili v poglavju 2.1.1, lahko signale pretvarjamo iz ene fizikalne veličine
v drugo. S tem signal le preslikamo v fizikalno veličino, ki ustreza izbrani prenosni
pot. Preslikani signal ohranja obliko, s tem pa tudi informacijo, ki jo signal nosi.
S postopkom modulacije lahko izhodiščni signal preslikamo iz enega frekvenčnega
območja v drugo. Tako ga prilagodimo frekvenčnim značilnostim prenosne poti.
Po sprejemu modulirani signal z demodulacijo ponovno povrnemo v originalno
frekvenčno območje.
Pretvarjanje med fizikalnimi veličinami ter modulacija in demodulacija sta nalogi
komunikacijskih terminalov oz. oddajnikov in sprejemnikov , ki terminale
priključujejo na komunikacijski kanal.
2.2.3.1 Signali v analognem komunikacijskem kanalu
Analogni komunikacijski kanal na vhodu prejme analogni signal 𝑜𝑝𝑟𝑒𝑡𝑣𝑜𝑟𝑗𝑒𝑛𝑖(𝑡), ki ga
je iz izvornega signala 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡) generiral izvorni pretvornik. Oddajno vezje
𝑜𝑝𝑟𝑒𝑡𝑣𝑜𝑟𝑗𝑒𝑛𝑖(𝑡) oddaja na prenosno pot. Na poti do sprejemnika na 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡) učinkuje
prenosna pot, ki signal oslabi in mu dodaja šume. Si g nal 𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖𝑖(𝑡) zato ni identičen
kot 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡). Sprejeti signal lahko sprejemno vezje sicer ojači, vplivov šuma pa iz
sprejetega analognega signala ne moremo v celoti izločiti.
2.2.3.2 Signali v digitalnem komunikacijskem kanalu
Digitalni komunikacijski kanal na vhodu prejme digitalni informacijski niz
𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖]. Dogajanje v digitalnem komunikacijskem kanalu je zato enako za
digitalne izvore ali izvorne signale, ki smo jih z AD pretvorili iz analogne oblike v
digitalno obliko.
Po kanalskem kodiranju pa tudi v primeru digitalnega komunikacijskega kanala,
signalni generator in oddajno vezje na prenosno pot oddata signal 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡), ki je
analogen. Signal na prenosni poti je vedno naravna fizikalna veličina (npr. napetost
na bakrenem vodniku) , ki je časovno in amplitudno zvez na . P rehodi med
diskretnimi vrednostmi fizikalne veličine se ne zgodijo hipno, temveč potrebujejo
čas za prehodni pojav.
Enako kot pri analognem komunikacijskem kanalu, tudi pri digitalnem na poti do
sprejemnika na 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡) učinkuje prenosna pot, ki signal oslabi in mu dodaja
šume. Signal 𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖(𝑡) zato ni identičen kot 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡). A v digitalnem
komunikacijskem kanalu lahko vplive degradacije signala 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡) na sprejeti
informacijski niz 𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖] na sprejemni strani zmanjšamo ali v celoti
odpravimo. Z dodano redundanco in uspešnim kanalskim dekodiranjem lahko
zmanjšamo ali izničimo morebitne bitne napake v sprejetem informacijskem nizu
𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖]. To je možno kljub temu, da signala 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡) in 𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖(𝑡) nista
popolnoma identična.
12
## p37
2 Elementi komunikacijskega sistema
2.2.4 Kapaciteta komunikacijskega kanala
Kapaciteta komunikacijskega kanala je najvišja hitrost prenosa informacij [bit/s] po
izbranem kanalu. Shannon -Hart leyev teorem določa kapaciteto realnega
komunikacijskega kanala, ki ima frekvenčno omejeno pasovno širino B [Hz] in v
katerem se sprejemanemu informacijskemu signalu 𝑆𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖 na prenosni poti doda
tudi šum 7 𝑁𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖, ki je različen od nič. Kapaciteta C v takšnem kanalu se nanaša na
hitrost prenosa informacij brez napak .
 𝑆𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖
 𝐶 = 𝐵 ∙ 𝑙𝑜𝑔2(1 + ) Enačba 7
 𝑁𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖
Enačba pove, da je kapaciteta kanala linearno odvisna od širine razpoložljivega
frekvenčnega pasu B. Dvakrat širši frekvenčni pas pomeni dvakratno maksimalno
hitrost prenosa. Kapaciteta C je tudi logaritemsko odvisna od razmerja moči 8 med
sprejetim signalom in šumom v sprejetem signalu. S p ovečevanje m oddajne moči
kapacite ta kanala zato ne narašča linearno. Dvojiški logaritem določa, da je merska
enota za kapaciteto izražena v bitih na časovno enoto.
Pri velikih razmerjih med močjo signala in šuma lahko enačbo poenostavimo v:
 𝑆𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖
 𝐶 = 𝐵 ∙𝑙𝑜𝑔2( ) Enačba 8
 𝑁𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖
Močnejši oddani signal 𝑆𝑜𝑑𝑑𝑎𝑛𝑖, boljše antene ali krajša prenosa pot, ki signal med
širjenjem oslabi manj, seveda povečujejo tudi moč sprejetega signal a 𝑆𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖. A
poudariti velja, da se enačba nanaša na moči signala in šuma pri sprejemu, saj je le
tako u strezno u poštevan vpliv prenosne poti v komunikacijskem kanalu na oddani
signal.
Kapaciteta C je teoretična meja realnega kanala. Kakšno bitno hitrost bomo
dejansko dosegli v resničnem komunikacijskem sistem u s takšnim kanalom, pa je
odvisno od razpoložljivosti tehnike ter dodelanosti metod za kanalsko in simbolno
kodiranje. V nekaterih komunikacijskih kanalih trenutne metode in naprave za
digitalno obdelavo signalov omogočajo, da se tudi v realnosti s komunikacijskimi
hitrostmi zelo približamo maksimalni kapaciteti kanala C.
7 Za šum v enačbi predvidevamo, da je Gaussov beli šum, t.j. šum z enako močno
oz. intenzivnostjo pri vseh frekvencah v frekvenčnem pasu B.
8 Razmerje moči v wattih in ne v decibelih.
13
## p38
2 Elementi komunikacijskega sistema
2.3 Nekaj zgledov komunikacijskih sistemov in
 kanalov
V konkretnih primerih komunikacijskih sistemov so lahko naloge komunikacijskih
kanalov in pripadajočih komunikacijskih naprav izvedene zelo različno. Pestrost
izhaja iz različnih tipov izvorov (analogni, digitalni), raznovrstnih potreb po
izvorne m in kanalskem kodiranju ter frekvenčnih in drugih lastnosti prenosnih
poti .
S primeri v nadaljevanju ilustriramo delovanje nekaterih komunikacijskih sistemov.
V Tabela 1 lahko opazimo, da so mnogi gradniki komunikacijskega sistema oz.
komunikacijskega kanala opcijski.
 Enostaven
 Analogni Prenos
 digitalni Prenos
 prenos zakov prek
 prenos govora v LTE
 govora RS232
 govora
 Analogen Digitalen Analogen Analogen
 Izvorni signal
 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡) 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖[𝑖] 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡) 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡)
 Komunikacijski Analogen Digitalen Digitalen Digitalen
 kanal
 Izvorni
 pretvornik
 Izvorni
 kodirnik
 Kanalski
 kodirnik
 Oddajnik
 Tabela 1: Zgledi različnih komunikacijskih sistemov in kanalov
14
## p39
2 Elementi komunikacijskega sistema
2.3.1 Prenos govora prek analognega komunikacijskega
 kanala
V tem zgledu gre za prenos analognega signala prek analognega
komunikacijskega kanala. Izvorni signal 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡) je človeški govor . T ak signal je
anal ogna funkcija nihanja zračnega tlaka . Vhodni pretvornik je mikrofon, ki ga
pretvori v analogni električni signal
𝑜𝑝𝑟𝑒𝑡𝑣𝑜𝑟𝑗𝑒𝑛𝑖(𝑡) z enako obliko. Tudi oddajno vezje generira analogni signal,
𝑜𝑑𝑑𝑎𝑛𝑖(𝑡), ki se od pretvorjenega razlikuje le po amplitudi oz. moči signala , ohranja
pa njegovo obliko. Oddani signal se prek para žic razširja do sprejemnika, kjer ga
zvočnik dekodira v sprejeti izvorni signal.
 Slika 8: Prenos govora prek analognega komunikacijskega kanala
Ključna informacija je oblika analogne ga signala in ta se ohranja oz. je vidna v vseh
elementih sistema.
15
## p40
2 Elementi komunikacijskega sistema
2.3.2 Prenos znakov prek digitalnega kanala z RS232
V tem zgledu gre za prenos digitalnega niza prek digitalnega komunikacijskega
kanala. Izvorni signal
𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖[𝑖] je niz znakov (črke, številke, drugi znaki), kjer je vsak znak določen z
osmimi biti. Dodatnega izvornega kodiranja, npr. kompresije, ne uporabljamo.
Kanalski kodirnik bitom znaka iz izvornega niza dodaja Start, Stop in Paritetne bite.
Delovanje kanalskega kodirnika je torej določeno z izbranimi nastavitvami
komunikacije RS232. Pri npr. nastavitvi 8 -E -1 osmim informacijskim bitom dodamo
en Start bit, en paritetni bit za zagotavljanje sode paritete ( Even) ter en Stop bit.
Poleg osmih informacijskih bitov kanalski kodirnik vsakič doda še 3 bite, ki so
potrebni za preverjanje pravilnosti prenosa (pariteta) oz. za samo delovanje
prenosa prek RS232 (Start in Stop biti).
V oddajniku simbolni generator, ki je hkrati tudi oddajno vezje, tako kodiran znak
𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗] pretvori v električni signal 𝑜𝑑𝑑𝑎𝑛𝑖(𝑡), ki se prek para žic v RS232 kablu
razširja do sprejemnika.
 Slika 9: Prenos znakov prek digitalnega kanala z RS232
16
## p41
2 Elementi komunikacijskega sistema
2.3.3 Prenos govora prek enostavnega digitalnega kanala
V tem hipotetičnem zgledu gre za prenos analognega signala prek digitalnega
komunikacijskega kanala. Izvorni signal 𝑜𝑖𝑧𝑣𝑜𝑟𝑛𝑖(𝑡) je človeški govor. Tak signal je
analogna funkcija nihanja zračnega tlaka. Vhodni pretvornik je mikrofon, ki ga
pretvori v analogni električni signal 𝑜𝑝𝑟𝑒𝑡𝑣𝑜𝑟𝑗𝑒𝑛𝑖(𝑡) z enako obliko. Izvorni pretvornik
ga nato iz analogne pretvori v digitalno obliko, 𝑜𝑝𝑟𝑒𝑡𝑣𝑜𝑟𝑗𝑒𝑛𝑖[ℎ]. Ker v tem zgledu ne
uporabljamo dodatnega izvornega kodiranj a, je niz 𝑜𝑝𝑟𝑒𝑡𝑣𝑜𝑟𝑗𝑒𝑛𝑖[ℎ] enak nizu
𝑜𝑖𝑛𝑓𝑜𝑟𝑚𝑎𝑐𝑖𝑗𝑠𝑘𝑖[𝑖]. Ker ne uporabljamo niti redundanč nega kanalskega kodiranja, je
enak tudi 𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗]. Bite iz 𝑜𝑘𝑜𝑑𝑖𝑟𝑎𝑛𝑖[𝑗] nato oddajnik pretvori v simbole, oddajno
vezje pa tvori signal 𝑜𝑑𝑑𝑎𝑛𝑖(𝑡), ki vstopa v prenosno pot.
 Slika 10: Prenos govora prek enostavnega digitalnega kanala
Ključna informacija je oblika analogne ga signala . Za prenos po digitalnem kanalu
jo mora izvor pretvoriti iz analogne v digitalno obliko. Prenos digitaliziranega
signala nato poteka na podoben način, kot bi potekal prenos kateregakoli
digitalnega niza.
17
## p42
2 Elementi komunikacijskega sistema
2.3.4 Prenos govora v LTE
Tudi v primeru prenosa govora v LTE gre za digitalni prenos govora. Komunikacijski
sistem se od primer a v prejšnjem zgledu razlikuje v tem, da sistem dodatno
vključuje izvorno (kompresijsko) kodiranje digitaliziranega govora. V sistemu je
uporabljeno tudi kanalsko ( redundanč no) kodiranje , ki poveča robustnost v
primeru simbolnih oz. bitnih napak pri prenosu.
2.4 Komunikacijsko omrežje
Komunikacijski kanal (poglavje 2.2) fizično poveže nanj priključene terminale.
Značilnost komunikacije v posameznem komunikacijskem kanalu je torej
neposredni dostop do signala na prenosni poti (poglavje 2.2.3) za vse na kanal
priključene naprave. Vse naprave torej sprejemajo signal 𝑠𝑝𝑟𝑒𝑗𝑒𝑡𝑖𝑖(𝑡), ki ga določa jo
oddani signal 𝑜𝑜𝑑𝑑𝑎𝑛𝑖(𝑡) ter vplivi prenosne poti, ki oddani signal oslabi in mu dodaja
šume.
Komunikacijsko omrežje je element komunikacijskega sistema, kjer terminali niso
nujno priključeni v skupni kanal in nimajo dostopa do istega signala. Omrežje
sestavljajo omrežni elementi in komunikacijski kanali med omrežnimi elementi. Na
omrežne elemente se nato priključujejo tudi terminali, ki tako uporabljajo storitve,
ki jih omrežje zagotavlja.
Omrežni elementi se od komunikacijskih terminalov razlikujejo v tem, da izvajajo
samo naloge, potrebne za delovanje omrežja. Ne izvajajo pa nalog, ki s o specifične
za uporabniški vidik delovanja in rabe informacijsko -komunikacijskih sistemov.
Komunikacijsko omrežje povezuje terminal e in jim zagotavlja omrežne storitve.
Večje število terminalov (N) lahko načeloma med seboj povezujemo tudi brez
omrežnih elementov . To naredi mo tako, da je vsak terminal z N -1 komunikacijskim
kanalom povezan z vsakim ostalim terminal om . Tak tip povezovanja imenujemo
polno povezano (angl. Full Mesh).
Tudi »pravo« omrežje omogoča povezovanje večjega števila terminalov (N). Pri tem
terminali niso povezani neposredno med seboj, ampak na omrežni element oz. niz
med sabo povezanih omrežnih elementov. Ne glede na število priključenih
terminalov, potrebuje vsak terminal samo en komunikacijski kanal za povezavo na
omrežje. Nov terminal dodamo v omrežje tako, da ga povežemo na enega od
18
## p43
2 Elementi komunikacijskega sistema
 omrežnih elementov. S tem novi
 terminal že dobi možnost
 Primer polno povezanega omrežja bi
 komunikacije z vsemi ostalimi. Tak
 bilo lokalno omrežje z N=3
 način povezovanja terminalov je zelo
 računalniki, kjer za povezovanje ne bi
 razširljiv. V konkretnih primerih
 uporabili stikala (omrežni element v
 komunikacijskih sistemov (Internet,
 omrežju Ethernet). Vsak med njimi bi
 operaterska mobilna omrežja) je
 imel dva (N -1) fizična vmesnika tipa
 lahko v isto omrežje hkrati povezanih
 Ethernet. Z Ethernet kabli bi naredili
 več milijonov terminalov. Terminali si
 nepos redne povezave med
 pri tem delijo zmogljivosti (vire) v
 posameznimi računalnikom in
 omrežju, omrežni viri so bistveno
 preostalima dvema. Če bi v tak
 bolje izkoriščeni, z agotavljanje
 sistem želeli dodati še četrti
 omrežnih storitev vsem terminalom
 računalnik (N=4), bi morali v vseh
 je zato cenejše 9.
 zagotoviti po 3 fizične vmesnike in
 dodati 3 nove kable. P rednost polne Slika 11 (a) kaže p rimer polno
 povezanosti je v odsotnosti omrežnih povezanega lokalnega omrežja z N=3
 elementov (okvare, preobremenitve), računalniki (A, B in C) , kjer za
 minimalnih zakasnitvah in povezovanje ne uporabimo stikala
 robustnosti. Čeprav tehnološk o (omrežni element v omrežju
 izvedljiv, je tak pristop izredno Ethernet). Vsak med njimi ima dva
 potraten z viri (vmesniki in kabli) za (N -1) fizična vmesnika tipa Ethernet.
 povezovanje. Njegova razširljivost Z Ethernet kabli naredimo
 (angl. Scalability) je v praksi omejena neposredne povezave med
 in se ga uporablja v redkih primerih posameznimi računalnikom in
 in ob malem številu povezanih preostalima dvema. Če bi v tak
 naprav. sistem želeli dodati še četrti
 računalnik D (N=4), bi morali v vseh
 zagotoviti po 3 fizične vmesnike in
dodati 3 nove kable. Prednost polne povezanosti je v odsotnosti omrežnih
elementov (okvare, preobremenitve), minimalnih zakasnitvah in robustnosti.
Čeprav tehnološko izvedljiv, je tak pristop izredno potraten z viri (vmesniki in kabli)
za povezovanje. Njeg ova razširljivost (angl. Scalability) je v praksi omejena in se ga
uporablja v redkih primerih in ob malem številu povezanih naprav.
 (a) (b)
 Slika 11: Povezovanje več naprav (a) brez in (b) z omrežjem
9 V večjih omrežjih je to edini praktični oz. cenovno sprejemljiv način za
zagotavljanje komunikacijskih storitev vsem terminalom oz. uporabnikom.
19
## p44
2 Elementi komunikacijskega sistema
Omrežno povezanost teh naprav kaže Slika 11(b). V tem primeru vsak računalnik
potrebuje le en omrežni vmesnik in en Ethernet kabel s katerim je povezan na
stikalo, ki je omrežni element. Dodajanje novega računalnika D v tak
komunikacijski sistem je enostavno in zahteve le priključitev nove naprave v
omrežje. Ko računalnik D povežemo na stikalo, pridobi možnost komunikacije z
vsemi ostalimi v omrežju.
2.5 Modeli komunikacijskih sistemov
Modeli so poenostavljene predstavitve kompleksnih sistemov, procesov ali
konceptov. Služijo kot orodja za preučevanje, načrtovanje, izdelavo in upravljanje
sistemov, saj jih razdelijo na manjše in lažje obvladljive dele. Hkrati omogočajo tudi
abstrakcijo k ompleksnosti, ki je pri preučevanju resničnih sistemov nujna. Model
tako poudari bistvene vidike sistema in prikrije manj kritične, ki jih v neki fazi
preučevanja sistema ne potrebujemo.
Z modeli lahko opisujemo tako konkretne obstoječe komunikacijske sisteme, kot
tudi tiste, ki sploh še ne obstajajo. Modeli novih, bodočih sistemov so pomembno
orodje za njihovo načrtovanje. Ker načrtujemo oz. opisujemo različne vidike
delovanja komunikacij skega sistema, uporabljamo pri tem različne modele.
2.5.1 Topološki model komunikacijskega sistema
Topološki model hipotetičnega komunikacijskega sistema smo spoznali že
uvodoma, v poglavju 1.2. Slika 2 predstavlja preprost model omrežne topologije, ki
vključuje tri terminale (A, B, C) in štiri omrežne elemente (1, 2, 3, 4). Omrežni
elementi so med seboj povezani, kar omogoča komunikacijo med terminali prek
različnih poti. Terminali so priključeni na omrežje prek bližnjih omrežnih
elementov: A je povezan z 1, B s 3, in C s 4. Zelena linija ponazarja omrežno povezavo
med elementi, medtem ko »oblak« predstavlja celotno omrežje. Model ne podaja,
kako zmogljive in kakšnega tipa so povezave. Ravno tako ne opredeljuje specifičnih
komunikacijskih protokolov v omrežju ali do terminalov.
Iz modela razberemo, da med terminaloma A in B obstajata dve možni poti, prek
1-3 ali prek 1 -2-3. Med terminaloma B in C obstaja le ena možna pot prek omrežja,
3-4. Tudi tako enostaven model že zadostuje npr. za diskusijo o uporabi različnih
poti, zaneslji vosti oz. redundančnosti povezav v omrežju.
Topološki model opisuje razporeditev naprav in komunikacijskih povezav v
komunikacijskem sistemu. Naprave so lahko uporabniški terminali ali omrežni
elementi. Topološki model uporabimo pri načrtovanju postavitve omrežja ter pri
preučevanju učinkovitosti pr enosa ali odpornosti na napake v posameznih
elementih komunikacijskega sistema, npr. ob odpovedi omrežnega elementa ali
povezave med elementoma v omrežju.
V topološkem modelu lahko tudi označimo, katere naprave so pod nadzorom
operaterja in katere pod nadzorom uporabnika.
Model lahko po potrebi konkretiziramo s podatki o specifičnih omrežnih elementih,
tipih in zmogljivosti povezav in osnovnimi konfiguracijskimi parametri omrežja. Tak
topološki model imenujemo tudi model postavitve (angl. Deployment Model).
20
## p45
2 Elementi komunikacijskega sistema
2.5.1.1 Primer topološkega modela mobilnega komunikacijskega sistema
Slika 12 prikazuje topologijo postavitve omrežja pri mobilnem operaterju. Radijsko
dostopovno omrežje sestavljata 5G RAN za 5G povezave ter LTE za združljivost s
starejšimi napravami. Operater je v jedru omrežja uporabil jedro 5G Core . S tega
sklepamo, da lahko operater svojim uporabnikom ponuja tudi nekatere
naprednejše storitve 5G, ki jih podobna postavitev z rabo starejšega jedra EPC ne
bi omogočala. Jedro je povezano v dva tipa ciljnih okolij, Internet in poslovna okolja.
Ker jedro ni povezano v operaterske sisteme za multimedijske storitve, lahko
sklepamo, da operater uporabnikom ne omogoča npr. storitev govorne
komunikacije ali pošiljanja SMS, temveč se osredotoča izključno na prenos
podatkov.
Slika 12: Topološki model postavitve mobilnega omrežja pri mobilnem operaterju
2.5.2 Plastoviti modeli komunikacijskih sistemov
Plastoviti modeli (angl. Layered Model) podajajo hierarhično razdelitev nalog v
komunikacijskem sistemu. Osredotočajo se na komunikacijski vidik sistema,
posamezne naloge pa so umeščene v plasti oz. sloje. Plastoviti model uporabljamo
pri standardizaciji k omunikacijskih protokolov, načrtovanju omrežnih sistemov in
za zagotavljanje združljivosti komponent v posameznem elementu
komunikacijskega sistema ter interoperabilnosti elementov različnih proizvajalcev.
Njihova vloga pa presega zgolj preučevanje in opisovanje zgradbe elementov
komunikacijskega sistema. Ti elementi so tudi dejansko zgrajeni skladno s
plastovitimi modeli.
Plastovite modele imenujemo tudi referenčni modeli (angl. Reference Model), ker
prestavljajo enoten okvir za opis elementov poljubnega komunikacijskega sistema.
Vsaka plast je odgovorna za določene naloge, kot so prenos podatkov,
vzpostavljanje povezav ali aplikacijske storitve . P ri tem se plasti medsebojno
povezujejo preko jasno določenih vmesnikov.
Komunikacijska priporočila in standardi opredeljujejo naloge posamezne plasti in
vmesnike med plastmi. Ne opredeljujejo pa, na kakšen način je treba te funkcije
implementirati. Implementacija (izvedba oz. izdelava) je prepuščena proizvajalcem
posameznega d ela komunikacijskega elementa.
V praksi najpogosteje srečujemo dva plastovita modela komunikacijskih sistemov,
 ▪ osnovni referenčni model ISO/OSI in
 ▪ referenčni model TCP/IP.
21
## p46
2 Elementi komunikacijskega sistema
2.5.2.1 Model ISO/ OSI
Referenčni model ISO/OSI [6] je formalno definiran in standardiziran pod okriljem
Mednarodne organizacije za standardizacijo (angl. International Standardization
Organization, ISO). Uporablja se predvsem pri tradicionalnih telekomunikacijskih
sistemih, npr. signalizaciji številka 7, digitalnih omrežij za govorne komunikacije in
prvih inačicah digitalnih mobilnih sistemov. V internetnih sistemih pogosteje
uporabljamo model TCP/IP.
Model ISO/OSI je sedem plasten. Podrobnosti modela ISO/OSI v tem učbeniku ne
potrebujemo. Ključna razlika med njima, da ima model ISO/OSI transportno in
aplikacijsko plast v več plasti razdelani kot model TCP/IP.
2.5.2.2 Model TCP/IP
Referenčni model je poimenovan po dveh ključnih protokolih, ki delujeta v
internetnih komunikacijah. – TCP in IP. Ta dva nista ne edina, ne zadostna osnova
za delovanje internetnih sistemov, zato v modelu TCP/IP srečujemo in uporabljamo
tudi številne druge protokole.
Referenčni model TCP/IP [7] formalno ni standardiziran. Gre za t.i. neformalni oz.
dejanski (de -facto) standard, ki se ponaša z široko sprejetostjo in uporabo.
Uporabljamo ga zlasti za modeliranje internetnih komunikacijskih sistemov.
Odsotnost formalne strukture tega modela se odra ža tudi v tem, da v različnih
strokovnih virih poimenovanje plasti ni popolnoma poenoteno ali celo, da model
TCP/IP opredeljujejo 10 kot 4 ali 5 plastnega.
 Slika 13: Plastoviti model TCP/IP
10 To dejstvo je na prvi pogled presenetljivo. Vendar gre le za nekoliko razhajajočo
se stopnjo abstrakcije, kjer so v štiri plastnem modelu v isto plast združili naloge
dveh plasti iz 5 -plastnega.
22
## p47
2 Elementi komunikacijskega sistema
V tem učbeniku uporabljamo pet plastni model TCP/IP. Razlog za to odločitev je
predvsem v tem, da se potem prve tri plasti po imenih, nalogah (in številu) ujemajo
tudi z modelom OSI.
 1. Fizična plast (angl. Physical Layer) zagotavlja fizični prenos bitov med
 dvema komunicirajočima entitetama. Ustvari torej digitalni komunikacijski
 kanal (poglavje 2.2) med izvorom in ponorom.
Fizična plast je edina, ki naprave v istem komunikacijskem kanalu poveže med
seboj fizično, da je med njimi mogoč prenos signalov po skupni prenosni pot.
 2. Podatkovna plast (angl. Data Layer, Data Link Layer) za prenos prek
 komunikacijskega kanala opredeljuje protokolne podatkovne enote (angl.
 Protocol Data Unit, PDU). Te poleg uporabnih informacij (angl. Payload,
 Data) sestavljajo tudi glave (angl. Header). Kontrolne informa cije v glavi PDU
 na podatkovni plasti omogočajo npr. delitev zmogljivosti fizične plasti med
 več napravami in s tem sodostop do komunikacijskega kanala.
Naslavljamo fizične naprave, ki so povezane na isti komunikacijski kanal, in s tem
pošiljanje podatkov med temi napravami.
 3. Omrežna plast (angl. Network Layer) v komunikacijskem sistemu dodaja
 vidik omrežnega povezovanja. Če se fizična in podatkovna plast
 osredotočata na dogajanje na posamezni prenosni poti, v omrežni plasti
 obravnavamo omrežje kot skupek povezanih omrežnih elementov.
 Omrež na plast uvaja protokolne podatkovne enote, ki so potrebne za
 delovanje omrežja kot celote, dodaja omrežno naslavljanje, podpira
 usmerjanje, itd.
Naslavljamo logične naslove naprav, ki so povezane v isto omrežje, ne pa nujno tudi
priključene na isti (skupen) komunikacijski kanal.
23
## p48
2 Elementi komunikacijskega sistema
 4. Transportna plast (angl. Transport Layer) zagotavlja transport podatkov
 med dvema aplikacijskima procesoma na dveh končnih napravah.
 Transport med dvema koncema (angl. End -To -End) uporablja storitve
 omrežnega posredovanja, ki mu ga zagotavlja omrežna plast. Tudi protokoli
 transportne plasti uvajajo svoje protokolne podatkovne enote. Te med
 drugim omogočajo naslavljanje v transportni plasti ter sam transport
 uporabnih informacij. Lahko pa podpirajo tudi dodatne funkcije v
 transportu, npr. kontrolo toka med obema transportnim a agentoma,
 pravilnost prenosa ali preprečevanje zasičenja v omrežju.
Naslavljamo posamezna aplikacijska procesa na izvorni in ponorni strani, ki za svoje
delovanje potrebujeta medsebojno izmenjavo podatkov.
 5. Aplikacijska plast (angl.
 Application Layer) opredeljuje pester
 Omrežna plast s protokolom IP
 nabor aplikacijskih protokolov. Vsak
 zagotavlja storitev posredovanja
 med njimi je specializiran za
 datagramov IP med poljubnim
 specifični vidik uporabe
 parom izvorne in ponorne naprave,
 komunikacijskega sistema, npr.
 ki sta priključeni v internetno
 brskanje po spletu, izmenjavo
 omrežje. Storitev posredovanja
 elektronske pošte ali za varen dostop
 uporablja višjeležeča plast za
 do ukaznih vrstic na oddaljenih
 transport svojih protokolnih
 računalnikih. Komunikacija v
 podatkov nih enot (npr. protokol TCP
 aplikacijski plasti pogosto poteka
 v transportn i plasti ) med agentoma
 med (aplikacijskim) odjemalcem in
 TCP na obeh končnih napravah.
 aplikacijskim strežnikom.
 Aplikacijska plast je z vidika
 komunikacijskega sistema izvor in
 ponor digitalnih informacij.
2.5.3 Funkcionalni modeli komunikacijskih sistemov
Funkcionalni model povzema funkcionalne sloje komunikacijskega sistema, npr.
sloje za priključevanje končnih uporabnikov na komunikacijski sistem, združevanje
uporabniškega prometa, upravljanje omrežnih zmogljivosti in zagotavljanje
uporabniških storitev.
Funkcionalni model lahko deloma odseva tudi topološke značilnosti
komunikacijskega sistema. To predvsem takrat, ko so elementi v topologiji
namenjeni specifičnim funkcijam. V sodobnih komunikacijskih sistemih izvajanje
njihovih funkcij praviloma v ključuje več raznolikih elementov v omrežju.
24
## p49
2 Elementi komunikacijskega sistema
 Slika 14: Funkcionalni model komunikacijskega sistema
Dostopovn o-agregacijski sloj sestavljata dostopovni in agregacijski podsloj .
Ustrezno načrtovanje dostopovno -agregacijskega sloja omogoča široko, a
ekonomsko zdržno pokritost z dostopovnimi tehnologijam.
Dostopovni podsloj oz. s loj za povezovanje končnih uporabnikov (angl. Access
Layer) opredeli, kakšne dostopovne tehnologije v sistemu uporabimo za
priključevanje uporabniških terminalov v komunikacijski sistem. V enostavnih
komunikacijskih omrežjih, npr. v domačem ožičenem lokaln em omrežju tipa
Etherent, posebne pestrosti v dostopovnem sloju ni. Vse naprave so z bakrenimi
vodniki UTP povezane na stikalo Ethernet. V razvejanih operaterskih omrežjih
lahko v dostopovnem sloju srečamo različne brezžične in ožičene dostopovne
tehnologi je, vključno z mobilnim in brezžičnim dostopom, DSL ter optične
dostopovne tehnologije. Operatersko dostopovno omrežje je razvejano tudi po
obsegu, saj zagotavlja dostop do omrežnih storitev na celotnem področju, ki ga
pokriva operater – npr. v regiji ali celotni državi.
Združevalni pod sloj (angl. Aggregation Layer) zbira promet iz več dostopnih točk
in ga posreduje v osrednje oz . hrbtenično omrežje operaterja .
Nadzorni sloj (angl. Control Layer) upravlja omrežne vire, zagotavlja kvaliteto
storitev (angl. Quality of Service, QoS), izvaja politike in podpira varnost, ter
optimizira delovanje omrežja. Uporablja se z rešitvami, kot so omrežni krmilniki,
programsko določena omrežja ( angl. Software Defined Network, SDN) in sistemi za
upravljanje omrežja.
Storitveni sloj (angl. Service Layer, Service Provisioning Layer) zagotavlja
komunikacijske storitve uporabnikom. Tipični sklopi storitev s npr. zmogljiv dostop
do interneta, govorne, sporočilne ali multimedijske storitve, podpora delovanju
poslovnih omrežij ali komunikacijske storitve za internet stvari. Storitveni sloj
predstavlja logiko dobave (angl. Provisioning) teh storitev. Pri zagotavljanju storitev
lahko prek sloja nadzora upravlja dostop in agregacijo.
25
## p50
2 Elementi komunikacijskega sistema
2.6 Komunikacijski terminali
Komunikacijski terminali oz. terminalne naprave so vmesniki med človekom ali
okoljem ter vmesniki do komunikacijskih sistemov, ki zagotavljajo posredovanje
med temi napravami. Nabor nalog komunikacijskih terminalov je zato pester.
S pravilno načrtovano uporabniško izkušnjo terminali skrbijo za učinkovito
večmodalno interakcijo med človekom in napravo (angl. Human -Computer
Interaction). Dobra uporabniška izkušnja olajša uporabo aplikacij oz. aktivnosti, ki
jih z rabo komunikacijskih sistemov izvajamo.
V internetu stvari poteka interakcija med terminalom in okoljem. Pri tem so bolj
izpostavljeni nekateri drugi vidiki, npr. zanesljivost, varnost delovanja, robustnost
ter ekonomična raba energije.
 V terminologiji referenčnega modela OSI imenujemo plasti L1 -L3 omrežni del
 (angl. Network Part), plasti L4 -L7 pa uporabniški del (angl. User Part).
 Komunikacijski terminal sestavljajo vse plasti - omrežni in uporabniški del.
Poleg interakcije s človekom ali okoljem pa terminali izvajajo tudi vse funkcije, ki so
potrebne za povezovanja v omrežja ali komunikacijo z drugimi terminali.
Komunikacijski terminal zato izvaja vse plasti plastovitih modelov. To so tist e, ki so
potrebni za rabo omrežnih storitev (L1 -L3), kot on e za izvajanje končnih
uporabniških storitev (L4 -L7) in so specifičn e za končno napravo samo. Za razliko
od komunikacijskih terminalov omrežni elementi tipično 11 izvajajo le funkcije
omrežnega dela (L1 -L3).
2.6.1 Primer komunikacijskega terminala
Slika 15 prikazuje enostavno bločno shemo terminala, ki omogoča iterakcijo z
uporabnikom in komunikacijo prek omrežja. Del terminala so kanalski kodirniki,
dekodirniki ter oddajniki in sprejemniki, ki na prenosni poti, na katero je terminal
povezan, ustvarijo komu nikacijski kanal. Omrežna povezljivost v terminalu
dodatno zagotavlja možnost komunikacije prek omrežja, do katerega dostopamo
prek komunikacijskega kanala. V terminalu se izvajajo trije aplikacijski procesi, ki
vsi za delovanje tudi omrežno povezljivost. Aplikacijski proces št. 3 sprejema izvorne
signale iz zunanjega izvora, strojna oprema in programska oprema terminala pa
opravita izvorno pretvorbo in izvorno kodiranje. V terminalu se izvaja tudi proces, ki
zagotavlja uporabniški vmesnik za interakcijo z uporabnikom terminala.
11 Osnovne omrežne storitve, kot sta posredovanje protokolnih enot in usmerjanje
v omrežju, delujejo na plasteh L1-L3. Nekatere dodatne omrežne storitve pa za svoje
delovanje potrebujejo tudi vpogled v vsebino oz. komunikacijo na višje ležečih
plasteh . Primer takšne storitve je podrobna analiza paketov (angl. Deep Packet
Inspection) za zagotavljanje kibernetske varnosti v omrežju.
26
## p51
2 Elementi komunikacijskega sistema
 Slika 15: Naloge komunikacijskega terminala - omrežni in uporabniški del
O sebni računalnik je povezan z ožičeno povezavo na stikalo in tako priključen v
lokalno omrežje Ethernet. Prek stikala, ki deluje tudi kot prehod, je povezan v
Internet. Uporabnik z računalnikom dostopa do spletnih aplikacij.
 1. Omrežna kartica v osebnem računalniku zagotavlja fizično (L1)
 povezovanje, torej tvorbo in sprejem digitalnega signala, lahko tudi
 zazna vo in popravke napak pri prenosu po komunikacijskem kanalu.
 2. Izvaja tudi naloge podatkovnega (L2) sloja, saj tvori protokolne
 podatkovne enote za prenos po fizičnem omrežju – okviri Ethernet.
 3. Računalnik je hkrati povezan tudi v logično omrežje IP. Omrežni sloj (L3),
 ki je del operacijskega sistema računalnika, zagotovi povezovanje
 terminala z omrežjem IP.
 4. Transportni sloj (L4) že sodi k uporabi naravnanemu delu terminala, saj
 nadzoruje transport med točno določenima končnima aplikacijskima
 procesoma na izvornem in na ponornem terminalu. Komunikacijsko
 omrežje zagotavlja transparentno 12 storitev posredovanja podatkov med
 tema terminaloma.
 5. Aplikacijski sloj (L5) določa specifični način komunikacije obeh končnih
 točk aplikacije, npr. obliko in pomen zahtevkov in odgovorov v
 komunikaciji med spletnim odjemalcem (brskalnik v računalniku) in
 spletnim strežnikom (strežniški del spletne aplikacije ).
12 Omrežja vsebina posredovanih podatkov “ne zanima”, oz. uporabniška vsebina
na samo posredovanje ne vpliva. Transparetnosti se lahko odpovemo, č e omrežje
poleg storitve posredovanja zagotavlja tudi druge storitve, npr. za podporo
varnosti , ko je potreben tudi vpogled v vsebino posredovanih podatkov, ne zgolj v
glave protokolnih podatkovnih sporočil.
27
## p52
3 Omrežne storitve
3 Omrežne storitve
 Posredovanje informacij med
 Eno od ključnih načrtovalskih izvorom in ponorom je bistvena
 izhodišč za razvoj internetnega storitev, ki jo uporabniki (upravičeno)
 komunikacijskega protokola IP je pričakujemo od vsakega
 bilo zagotavljanje omrežnih storitev komunikacijskega sistema.
 tudi v primeru, ko bi se fizična Komunikacijsko omrežje sestavlja niz
 topologija omrežja nenadoma komunikacijskih kanalov, zato
 močno spremenila. Protokol IP je bil neposredne fizične povezave med
 zasnovan na vrhuncu hladne vojne, terminali zato (praviloma) ni. Zato
 kot vojaški projekt. Na srečo nismo posredovanje v omrežjih, za razliko
 delovanja ob (tako) drastični od posredovanja prek posameznega
 spremembi fizičnega omrežja nikdar komunikacijskega kanala, zahteva
 preverili v praksi. dodatne mehanizme.
 Mehanizmi, specifični za omrežni
vidik delovanja komunikacijskega sistema, so npr. naslavljanje priključenih
terminalov (izvorov in ponorov), vzpostavljanje povezav ali usmerjanje
posredovanih podatkov med izvorom in ponorom, ki v nekem trenutku
potrebujeta omrežno povezljivost.
Komunikacijsko omrežje se od komunikacijskega kanala razlikuje tudi na druge
načine. Število priključenih terminalov v omrežju je lahko zelo veliko , terminali v
omrežju so lahko mobilni, omrežna topologija (poglavje 2.5.1) se lahko spreminja.
Od sodobnih omrežij pričakujemo storitve z zagotovljeno kvaliteto in varnostjo,
hkrati pa optimalno uporabljenimi viri (npr. omrežni elementi, komunikacijski
kanali), da je zagotavljanj e omrežja in omrežni h storitev tudi ekonomsko
upravičeno. Omrežni vidiki zato v komunikacijske sisteme vnašajo niz zanimivih
inženirskih izzivov.
3.1 Posredovanje
Osnovna povezljivost je torej nujna oz. minimalna storitev vsakega
komunikacijskega omrežja. Pri rabi omrežij izvor in ponor praviloma med seboj
nista stalno v interakciji . Stalen je le komunikacijski kanal med priključenim
terminalom in omrežje m . Komunikacijsko povezljivost dveh terminalov pa omrežje
uredi takrat, ko jo le-ta potrebujeta. Naloga omrežje je, da pri tem prek niza
omrežnih elementov uredi povezavo ali posredovan je podatkov med obema
koncema .
 Naslavljanje je nujen mehanizem za delovanje posredovanja med izvorom
 in ponorom, ko je v omrežje priključnih več naprav.
Poznamo dva temeljna principa posredovanja med terminali oz. zagotavljanja
omrežne povezljivosti , tokokrogovn o (angl. Circuit Switch ing ) in paketn o
posredovanje (angl. Packet Switching).
28
## p53
3 Omrežne storitve
3.1.1 Tokokrogovn o posredovanj e
 Tokokrogovni način posredovanja v
 Princip tokokrogovnega omrežju je starejši . N a ta način so
 posredovanja uporabljamo v npr. delovala prva analogna
 najnaprednejših sistemih optičnih komunikacijska omrežja (angl. Public
 linij (angl. Optical Line System, OLS) Switched Telephone Network, PSTN),
 za postavitev in nadzor optičnih primarno namenjena storitvam
 linkov prek omrežja DWDM. govorne telefonije. Kot nakazuje
 poimenovanje načina, je omrežje
 med terminaloma, ki sta potrebovala
povezljivost, vzpostavilo ekvivalent tokokrogovne (fizične) povezave. Omrežni
elementi so torej fizično sklopili vhodne in izhodne analogne komunikacijske
kanale tako, da je bil me izvorom in ponorom vzpostavljen neposreden fizični kanal
– tokokrog. V toko krog sta terminal a potem lahko oddajala analogni električni
signal, ki ga je terminal (telefon) dobil s pretvorbo govora (poglavje 2.1.1in 0 ).
Ko potrebe po povezavi ni bilo več, so omrežni elementi vire (prevezave v stikalni
matriki v omrežnem elementu, linki med elementi, linki do terminalov) sprostili, da
so bili na voljo za vzpostavljanje novega tokokroga.
Terminalne naprave v omrežjih PSTN so bile naslovljene s telefonskimi številkami.
Tak način naslavljanja je še vedno aktualen v mobilnih komunikacijskih sistemih.
Ta pristop k naslavljanju je standardiziran pri Mednarodni organizaciji za
telekomunikacije ( angl. International Telecommunications Union, ITU) v standardu
z oznako E.164 [8].
Terminali so namero po vzpostavitvi tokokrogovne povezave omrežju naznanili s
signalizacijo (angl. Signaling), ki je nujen mehanizem za vzpostavljanje, upravljanje
in rušenje tokokrogovnih povezav.
Analogna omrežja s tokokrogovnim povezovanjem in tak način posredovanja so
danes v celoti nadomestila omrežja z digitalnimi kanali oziroma paketno
posredovanj e.
3.1.2 Paketni način posredovanja
Paketno posredovanje je prevladujoč način posredovanja prometa med
terminalnimi napravami v današnjih komunikacijskih omrežjih. Eden ključnih
razlogov za takšno prevlado je raba internetnega protokola IP. Ta ni več le ključni
protokol omrežne plasti (L3) v Internetu. Uveljavil se je tudi kot podlaga za omrežno
povezljivost v vseh slojih (dostopovni, združevalni, kontrolni in storitveni, poglavje
0 ) modernih komunikacijskih sistemov , vključno s 4. in 5. generacij o mobilnih
sistemov .
29
## p54
3 Omrežne storitve
Pri paketnem načinu komunicirajoča terminala pred posredovanjem podatkov ne
vzpostavita kanala prek omrežja, ki bi povezoval oba konca. Namesto tega
 Glavo PDU si lahko predstavljamo kot ovojnico pisemske pošiljke, ki je
 opremljena z naslovi in drugimi podatki, potrebnimi za posredovanje in
 vročanje pošiljke. V ovojnici pa se nahaja samo sporočilo – vsebina, ki jo
 želimo posredovati .
posredovane podatke oblikujeta v protokolne podatkovne enote (angl. Protocol
Data Unit, PDU). Protokolno podatkovno enoto sestavlja glava (angl. Header) in
uporabniška vsebina - Slika 16.
Vsebina so uporabniške informacije, ki jih naprava želi posredovati. V glavi pa so
kontrolne informacije, ki jih omrežni elementi potrebujejo zato, da posamezen
PDU pravilno posredujejo prek omrežja od izvorne do ponorne naprave. Del
kontrolnih informacij v glavi PDU so praviloma vedno izvorni in ponorni naslovi
naprav.
Izvorni terminal pri paketnem posredovanju le tvori ustrezno oblikovan PDU ter ga
posreduje do omrežnega elementa, na katerega je priključen. Elementi v omrežju
lahko nato glede na kontrolne informacije v glavi in pravila za posredovanje oz.
usmerjanje PDU , ki veljajo v omrežju, PDU posredujejo do ponorne naprave. Pri
tem ne potrebujejo več interakcije z izvorno napravo.
3.1.2.1 Protokolne podatkovne enote
Kako točno je oblikovan PDU in kakšne informacije se nahajajo v glavi, je odvisno
od posameznega komunikacijskega protokola oz. sistema. Slika 16 prikazuje
generično protokolno podatkovno eno to . V dejanskih komunikacijskih sistemih
tako srečujemo r azlične »inkarnacije « PDU . Različna so lahko tudi poimenovanja
 PDU -jev v posameznem sistemu. V
 omrežjih Ethernet se PDU imenuje
 Nekateri komunikacijski sistemi, npr. okvir (angl. Frame) . Pri komunikaciji z
 omrežje Ethernet, kontrolnih internetnim protokolom IP govorimo
 informacij ne vključujejo le v glavo o p aket ih (angl. Packet) ali
 PDU, ampak tudi v dodaten rep datagramih (angl. Datagram) , pri
 (angl. Tail). Kje točno so kontrolne protokolu UDP o sporoči lih (angl.
 informacije vsebovane pa na princip Message), pri protokolu TCP pa o
 paketnega posredovanja ne vpliva. segmentih (angl. Segment) .
 Slika 16: Protokolna podatkovna enota
30
## p55
3 Omrežne storitve
3.1.2.2 Naslavljanje v paketnih sistemih
Princip naslavljanja je pogojen s konkretnim paketnim komunikacijskim sistemom
oz. protokoli, ki določajo omrežni vidik komunikacije. Obliko naslova opredeljuje
število in tip znakov, ki sestavljajo veljaven naslov.
 Namen naslovov oz. naslavljanja pa
 Standard RFC 791 med drugim ni nujno omejen zgolj na
 določa tudi obliko naslov ov v identifikacijo posamezne izvorne ali
 internetnih sistemih s protokolom IP ponorne naprave. Naslovi (iste
 inačice 4: »… Addresses are fixed oblike) imajo lahko različne pomene.
 Naslavljanje lahko tako omogoča
 length of four octets (32 bits). …«
 tudi delitev omrežja v podomrežja,
 hkratno naslavljanje sku pine
naprave ali hkratno naslavljanje vseh naprav v omrežju.
Poudariti velja, da za celovito komunikacijo na aplikacijski plasti v internetnih
sistemih niso vključene le PDU ene same plasti. Vsaka plast uvaja in uporablja svoje
PDU -je, ki so oblikovani specifično za potrebe posamezne plasti. Tudi naslovi v teh
PDU -jih se med plastmi razlikujejo. V ozadju neke internetne aplikacije tako
potekajo komunikacije v različnih plasteh plastovitega modela ( 2.5.2.2),
uporabljamo različne oblike PDU in v njihovih glava različne oblike naslovov. A o
tem več v poglavju o Komunikacijah v internetnih sistemih.
Uporaba naslovov pri posredovanju med izvornimi in ponornimi napravami je pri
paketnem posredovanju bistveno različna od tokokrogovnega. V tokokrogovnih na
podlagi ciljnega naslova signalizacija v omrežju vzpostavi E2E komunikacijski kanal
med izvorom in ponorom . Ko je kanal vzpostavljen, lahko prek njega posredujemo
gole uporabniške podatke brez dodatnih glav oz. kontrolnih informacij. Paketni
sistemi za posredovanje ne zahtevajo signalizacije ali vzpostavitve povezave v
naprej. Morajo pa ustrezno oblikovati PDU -je. Paketno omrežje nato zgolj na
podlagi kontrolnih informacij v glavi vsakega posameznega PDU izvede ustrezne
posredovalne odločitve in dostavi PDU ustrezni ponorni napravi.
31
## p56
3 Omrežne storitve
3.1.2.3 Usmerjanje in posredovanje v paketnih sistemih
 Mehanizma usmerjanja (angl.
 Routing) in posredovanja (angl.
 Usmerjanje si lahko predstavljamo
 Forwarding) sta notranja mehanizma
 kot načrtovanje potovanja z
 v. v paketnem omrežju. Notranja zato,
 zemljevidom, kjer izberemo
 ker ju izvajajo le omrežni elementi, ne
 najboljšo pot do cilja. Posredovanje
 pa tudi terminali, ki uporabljajo
 pa je kot vožnja po izbrani poti, pri
 omrežne storitve. Usmerjanje
 čemer na križiščih zavijamo glede na
 zagotavlja konsistentno podobo o
 prej določen i načrt.
 tem, katere poti oz. komunikacijski
 kanali in pod kakšnimi pogoji so v
omrežju trenutno na volj o. Omrežni elementi si podatke za usmerjanje o
trenutnem stanju izmenjujejo z usmerjevalnimi protokoli (angl. Routing Protocol).
Ti tudi sproti določajo najbolj optimalne poti skozi omrežje . S tem tudi vplivajo , na
katere od svojih izhodn ih komunikacijsk ih kanal ov posamezen omrežni element
posreduje sprejete PDU. Elementi posredovalne odločitev torej sprejemajo za vsak
PDU posebej, glede na ciljni naslov v glavi PDU in trenutna pravila za posredovanje.
V zelo enostavnih primerkih paketnih omrežij, kjer se topologija omrežja ne
spreminja in so razmere v omrežju statične, so lahko pravila za usmerjanje
določen a statično in postavljena ročno . V internetnih sistemih pa kompleksni
usmerjevalni protokoli in posredovalne odločitve bistveno pripomorejo k
zmogljivost i posredovanja in zanesljivosti delovanja omrežja.
32
## p57
3 Omrežne storitve
3.1.3 Primerjava tokokrogovnega in paketnega načina
 posredovanja
Čeprav je danes paketno posredovanje izrazito prevladujoče, ni vseh pogledih
»boljše« od tokokrogovnega. Gre za nekakšnega zmagovalca v kombinaciji
različnih kriterijev, ki jih povzema Tabela 2.
 Tokokrogovno Paketno
 Nizke zakasnitve ▪ Dobra izkoriščenost
 omrežnih virov
 Privzeto rezervirani viri
 ▪ Nižja cena za primerljive
 v omrežju
 zmogljivosti
Prednosti
 Zagotavljanje QoS
 ▪ Enostavnost (ob
 delovanju po načelu best -
 effort, sicer pa ne nujno )
 ▪ Uveljavljenost
 Slabša izkoriščenost ▪ Nezanesljivost (ob
 omrežnih virov delovanju po načelu best -
 effort )
 Kompleksnost
Slabosti ▪ Nepredvidljive zakasnitve
 ▪ Mehanizimi za
 zagotavljanje QoS
 omrežje zapletejo
 Nizanje dejansko ▪ Statistično
Združevanje vzpostavljenih multipleksiranje
prometnih tokokrogov, ne glede
tokov na njihovo trenutno
 izkoriščenost
 Ciljni naslov uporabi ▪ Ciljni naslov je vključen v
Uporaba signalizacija v fazi glavo PDU, omrežni
naslavljanja pri vzpostavitve povezave elementi nato za vsak
posredovanju med izvorno in PDU izvajajo
 ponorno napravo posredovalno odločitev
 GSM ▪ Ethernet
 ▪ Omrežja IP
 DWDM
 ▪ Vsi komunikacijski
Primeri sistemi, ki temeljijo na
 omrežni povezljivosti z IP
 (npr. 4. in 5. generacija
 mobilnih sistemov)
 Tabela 2: Primerjava tokokrogovnega in paketnega načina posredovanja v
 omrežjih
33
## p58
3 Omrežne storitve
Pomembno je, da lahko ključne slabosti paketnih sistemov omilimo oz. odpravimo,
če v te sisteme dodamo mehanizme, ki zagotavljajo zanesljivost ali upravljanje
kvalitete storitev. S temi dodatki vnesemo prednosti tokokrogovnih omrežij tudi v
paketna, a s te m seveda povečamo tudi njihovo kompleksnost.
3.2 Druge omrežne storitve
Poleg storitev posredovanja (poglavje 3.1), ki so bistvene za vsako smiselno
komunikacijsko omrežje, lahko omrežja zagotavljajo tudi druge omrežne storitve.
Le -te storitve posredovanja izboljšujejo oz. dopolnjujejo. Primer, kako z dodatnimi
omrežnimi storitvami nadgradimo v izhodišču podobne omrežne tehnologije,
lahko najdemo v komunikacijskih sistemih z internetnim protokolom IP.
Največja postavitev omrežja s tem protokolom je Internet. Gre za javno, odprto
omrežje, ki omogoča omrežno posredovanje ogromnemu številu naprav. Na račun
svoje odprtosti pa deluje po načelu najboljših zmožnosti (angl. Best Effort), kar v
praksi močno otež i npr. zagotavljanje kvalitete pri storitvi posredovanja ali enotno
raven varnosti, ki bi bila vključena v omrežje za vse. Te omejitve za številne primere
uporabe niso tako pereče, da posredovanje v javnem Internetu zanje ne bi bila
ustrezna omrežna storit ev.
V operaterskih okoljih je posredovanje z omrežnim protokolom IP ključno za
delovanje operaterskih 13 omrežij. Tudi v njih omrežno posredovanje temelji na
omrežne protokolu IP. Vendar za ta okolja delovanje po načelu najboljših
zmožnosti ni dovolj dobro. Prednost operaterja omrežja je v tem, da ima za razliko
od javnega Interneta, v lasti oz. vsaj pod nadzorom celotno omrežno infrastrukturo,
vse njene elemente in vse komunikacijs ke kanal e. S tem lahko v svojem omrežju
uvaja mehanizme, ki jih zaradi porazdeljen e pristojnosti 14 v Internetu ne moremo
uporabiti. Taki mehanizmi zagotavljajo prometni inženiring, robustnost in
zanesljivost delovanja omrežja, prioretizacijo prometnih tokov, garancije pri
parametrih kvalitete storitev ali virtualizacijo v omrežju. Dodatne storitve oz.
funkcije operaterskega omrežja lahko zahtevajo naprednejše elemente v omrežju
in vodijo v kompleksnejše upravljanje omrežja.
Podobne izzive najdemo tudi v poslovnih omrežjih. Ta sicer ravno tako temeljijo na
posredovanju z IP, a imajo podobno kot operaterska okolja dodatne zahteve, ki jim
samo komunikacija prek javnega interneta ne zadošča. Za razliko od operaterskih ,
urejajo poslovna omrežja omrežne storitve predvsem za lastno interno uporabo (in
ne za zagotavljanje storitev drugim), lastno omrežno infrastrukturo pa
kombinirajo 15 s storitvami javnega interneta, ker je to zanje ceneje. Od pričakovanj
je pogosto poudarjena varnost, prilagodljivost in učinkovitost delovanja.
13 Npr. aktualno mobilno omrežje za mobilne komunikacije.
14 V internetu si dele omrežja in omrežne elemente v njih lastijo in z njimi upravljajo
neodvisni subjekti. Centraliziranega upravljanja in usklajevanja delovanja ni.
15 Npr. komunikacijska povezava na oddaljeno lokacijo, lahko na drugem
kontinentu – postavitev ali zakup lastne fizične povezave bi bil za poslovno okolje
34
## p59
3 Omrežne storitve
V primeru odprtega interneta ter poslovnih in operaterskih omrežij vidimo, da jim
je skupno osnovno načelo posredovanja prometa s protokolom IP, da pa lahko
uporaba dodatnih mehanizmov, raven golega posredovanja močno nadgradi.
3.2.1 Varnost ne storitve v omrežjih
 Pogosta varnostna storitev v omrežju
 VPN lahko vzpostavimo tudi je kontrola dostopa (angl. Access
 neodvisno od omrežja , na končnih Control) do omrežja ter filtriranje oz.
 napravah. Primer so tuneli SSL, ki s preprečevanje prometnih tokov.
 plastjo varnih vtičnikov (angl. Secure Storitev zagotavljajo namenski
 Sockets Layer, SSL) prek ne -varnega omrežni elementi – požarne
 interneta varno povežejo dve končni pregrade – (angl. Firewall) oz. je lahko
 točki – povezava tipa točka -točka funkcionalno dodana v omrežne
 (angl. Point -to -Point). Poznamo in elemente, ki so primarno namenjeni
 uporabljamo številne inačic e SSL posredovanju. Če so požarne stene
 VPN -jev. Nekateri odjemalci za VPN izvedene kot namenski omrežni
 podpirajo tudi več različnih – npr. elementi, so praviloma postavljene
 OpenConnect. na rob omrežja, da upravljajo,
 filtrirajo in omejujejo prometne
 tokove že na vstopu v del omrežja, ki
ga ščitijo. V najsodobnejših poslovnih omrežjih je pogosta tudi raba požarne stene
v oblaku. Ta omogoča centralizirano postavitev požarne stene za vse akterje in
poslovne enote, s tem pa enostavnejše upravljanje varnostnih politik, razširljivost v
primeru potrebe po povečanih zmogljivostih in kombinacijo z drugimi varnostnimi
storitvami poleg filtriranja.
 Kontrolo dostopa in filtriranje prometnih tokov lahko izvajamo tudi na
 končnih napravah, npr. računalnikih, priključenih na omrežje. Čeprav s
 podobnimi nameni, v tem primeru ne gre za omrežno storitev, torej ne za
 storitev, ki bi jo zagotavljajo že omrežje in je na voljo vsem uporabnikom
 omrežnih storitev.
Druga oblika varnostne storitve v omrežju so navidezna zasebna omrežja (angl.
Virtual Private Network, VPN) oz. varni tuneli (angl. Tunnel) . Z njimi v obstoječem
fizičnem omrežju organiziramo navidezna omrežja, ki si delijo skupno oz. isto
fizično infrastrukturo na varen način. Varnost pri tem pomeni predvsem, da so
prometni tokovi posameznega VPN -ja ločeni in nedostopni ostalim VPN -jem v
omrežju. Če fizično omrežje to omogoča, lahko VPN -jem poleg varnosti zagotavlja
tudi dogovorjeno kvaliteto storitve.
Takšna funkcionalnost je v omrežja s protokolom IP vgrajena na različne načine. V
poslovnih in operaterskih lokalnih omrežjih Ethernet npr. s tehnologij o navideznih
LAN -ih (angl. Virtual LAN, VLAN) . V omrežjih IP tudi z IPsec (angl. Internet Protocol
Security ), ki je sicer že del omrežnega protokola IP. V operaterskih omrežjih pa
predrag, zato lahko uredijo ustrezno povezavo med oddaljenima lokacijama na
varen način a brez eksplicitne garancije kvalitete prek javnega interneta.
35
## p60
3 Omrežne storitve
dodatno tudi z ve čprotokoln o komutacij o na osnovi label (angl. Multi -Protocol
Label Swit ch ing , MPLS), ki lahko poleg varnosti , pripomore tudi k podpori kvaliteti
storitev ( 3.2.2) in prometnemu inženiringu v omrežju ( 3.2.4 ).
V vseh navedenih primerih gre za varnostne storitve, ki so vgrajene v omrežje, ne
pa dodane z aplikacijskimi rešitvami (L5).
3.2.2 Zagotavljanje k valitet e storitev
Kvaliteto storitve posredovanja opredeljujejo različni tehnološki kazalniki
zmogljivosti (angl. Key Performance Indicator), npr. minimalna in povprečna bitna
hitrost pri posredovanju, minimalne in povprečne zakasnitve ter potresavanje
(angl. Jitter) zakasnitev ali verjetnosti bitnih napak in izgub PDU pri posredovanju
prek omrežj a. Za podporo kvaliteti storitev potrebujemo dvoje:
 1. m ehanizem označevanja posamezn ih prometn ih tokov glede na njihove
 potrebe , oz. ki tokove s podobnimi potrebami uvršča v iste storitvene
 razrede,
 2. podporo v vseh omrežnih elementih na celi poti posredovanja , da so le -ti
 dejansko sposobni zagotavljati posredovanje z različnimi in zagotovljenimi
 kazalniki kvalitete.
 Komunikacijski protokol IP že
 vsebuje mehanizem za umeščanje
 Time -Sensitive Networking (TSN)
 datagramov v različne razrede QoS.
 Task Group - https://1.ieee802.org/tsn/ - je
 Vendar v javnem internetu omrežje
 posebna strokovna skupina pri IEEE,
 oz. omrežni elementi pri
 ki se osredotoča na standardizacijo
 posredovanju teh razredov v praksi
 za omrežne rešitve za (časovno)
 ne upoštevajo. Omenil smo, da javni
 deterministično povezovanje prek
 internet deluje po načelu najboljših
 lokalnih omrežij tipa Ethernet.
 zmožnosti in zato ne zagotavlja
 bitnih hitrosti, zakasnitev ali
dogovorjene verjetnosti izgub datagramov. Operatersko omrežje te kazalnike
lahko upošteva in podpira, zlasti če je v omrežju vključen tudi MPLS.
Zagotavljanje kvalitete storitev je bistveno za delovanje sodobnih mobilnih omrežij .
V sistemih 5G je podpora QoS privzeto vključena v vse funkcionalne sloje ( 0 )
omrežja. Omrežje zagotavlja QoS med posameznima končnima točkama. Med
mobilnim terminalom in ciljnim okoljem se vzpostavi seja PDU (angl. PDU Session ),
znotraj seje pa lahko terminal tvori različne tokove QoS (angl. QoS Flow). Omrežje
zagotavlja dogovorjeno raven kvalitete storitev vsakemu od tokov QoS.
3.2.3 Mobilnost
Terminali lahko spreminjajo točko, v kateri so fizično priključeni v omrežje. V
mobilnih sistemih je to zelo očitno, saj se lahko mobilni terminal nahaja kjerkoli v
področju radijskega dosega operaterjevega dostopovne ga omrežja. Terminal se pri
tem lahko premika celo s hitrostmi močno prek 100 km/h. Pri tem se mobilno
omrežje ne le zaveda, kje se terminal trenutno nahaja, temveč mu lahko s predajo
(angl. Handover) toka podatkov med različnimi komunikacijski kanali , ki je za
36
## p61
3 Omrežne storitve
 uporabnika neopazna, neprekinjeno
 zagotavlja vse omrežne storitve.
 Pri mobilnosti s protokolom IP velja
 Drugi vidik mobilnosti v mobilnih
 poudariti, da gre za storitev, ki jo
 sistemih so prehodi med operaterji
 zagotavlja omrežje. Funkcionalnost
 (angl. Roaming), kjer uporabniku 16, ki
 enoznačne identitete naprave ob
 se trenutno ne nahaja na področju
 njem premikanju po delih omrežja,
 svojega domačega mobilnega
 lahko zagotovimo drugače, npr. z
 operaterja, mobilne storitve
 uporabo dinamičnega
 zagotavlja gostiteljski operater. Velik
 poimenovanja za DNS ali z ra bo
 del kompleksnosti sodobnih
 digitalnih certifikatov. Ti pristopi niso
 mobilnih omrežij se skriva ravno v
 generični in zato privzeto ne na voljo
 tem, kako zanesljivo podpreti razne
 vsem napravam, ki so priključene na
 oblike mobilnosti termi nalov.
 omrežje.
 Mobilnost pa ni vezana izključno na
mobilne naprave. Tudi terminali z ožičenimi komunikacijskimi kanali lahko
spremenijo mesto priklopa na omrežje. V nekaterih primerih takšna sprememba
lokacije vodi tudi v spremembo omrežnega naslova in s tem ključne identitete
terminala v omrežju. V internetnem protokolu IP - zlasti v inačici IPv6 - je možna
dosegljivost naprav na istem internetnem naslovu [9] (identiteta naprave se
ohrani), tudi če se naprav a priključuje v omrežje na različnih mestih.
3.2.4 Redundanca in prometni inženiring
Redundanca in prometni inženiring (angl. Traffic Engineering , TE ) sta interna
mehanizma v omrežju, vendar bistvena za npr. podporo QoS ter varnosti v omrežju.
Obema je skupno, da imamo v omrežju večje število komunikacijskih kanalov od
minimalno potrebnega. To zagotavlja zanesljivost delovanja v primeru izpada
posameznega kanala ter možnost usmerjanja prometa v omrežju po različni poteh.
Obe motivaciji sta tesno povezani s podporo kvaliteti storitev ( 3.2.2) oz. z
zmogljivostmi posredovanja v omrežju ( 3.1). Zato so tudi nekateri mehanizmi
podobni oz. navezani na mehanizme za QoS. Ključni tak mehanizem je že omenjeni
MPLS. Prometni inženiring lahko dodatno izvajamo z usmerjevalnimi protokoli v
omrežju IP (npr. z usmerjevalnim protokolom mejnih usmerjevalnikov (angl.
Border Gateway Protocol, BGP) ) – BGP TE. V lokalnih omrežjih Ethernet pa je
uporaba redundanč nih povezav npr. omogočena s (hitrim) protokol vpetega
drevesa (angl. Rapid Spanning Tree Protocol, RSTP) .
3.2.5 Virtualizacija v omrežj ih
Virtualizacija se v komunikacijskih omrežjih približuje širokemu naboru namenov
in uporab virtualizacije informacijske infrastrukutre. Virtualizacija v omrežjih
presega tradicionalne rešiteve VPN . V ključuje napredne tehnologije, kot so
virtualizacija omrežnih funkcij (angl. Network Function Virtualization, NFV),
programsk o definirana omrežja SDN in rezinjenje omrežja ( angl. Slicing, N etwork
16 Uporabnik pri tem ohrani identiteto (telefonsko številko) pri domačem
operaterju, ta mu tudi edini obračunava porabljene storitve.
37
## p62
3 Omrežne storitve
slicing). NFV omogoča ločevanje omrežnih funkcij od strojne opreme, kar ponuja
večjo prilagodljivost in hitrejše uvajanje novih storitev. SDN ločuje upravljanje
 omrežja od prenosa podatkov, kar
 omogoča centralizirano upravljanje
 V prihodnje bodo napredne
 in večjo avtomatizacijo (glej tudi 0 ).
 virtualizacijske tehnologije
 Rezinjenje pa omogoča ustvarjanje
 omogočile še večjo prilagodljivost in
 namenskih virtualnih omrežij znotraj
 optimizacijo omrežnih virov s
 iste fizične infrastrukture . To
 pristopi kot so avtohtono oblačna
 operaterjem na primer v 5G omrežjih
 omrežja (angl. Cloud -Native
 omogoča prilagajanje storitev glede
 Network), omrežja, ki temeljijo na
 na specifične potrebe uporabniških
 namerah (angl. Intent -Based
 skupin, vključno z prioretizacijo in
 Networki ng, IBN), omrežje kot
 rezervacijo (fizičnih) omrežnih virov ,
 storitev (angl. Network as a Service,
 tako v radijskem kot v jedrnem
 NaaS) in veriženje omrežnih funkcij
 omrežju operaterja .
 (angl. Service Function Chaining,
 SFC).
38
## p63
4 Komunikacijska vodila
4 Komunikacijska vodila
Komunikacijske vodila so primer komunikacijskega sistema, kjer so vse
komunicirajoče naprave priključene na isti 17 komunikacijski kanal ter skupno oz.
isto prenosno pot . V se naprave imajo torej fizični stik in si lahko neposredno
izmenjujejo (oddajajo in sprejemajo) signale na prenosni poti . Velikost vodil oz.
njihov doseg je zato praviloma omejen.
V komunikacijskem omrežju naprave niso povezane na skupno vodilo,
komunikacija med njim je možna s posredovanjem prek niza kanalov oz. omrežnih
elementov.
Poznamo in uporabljamo zelo pester niz komunikacijskih vodil, saj je vsako
praviloma specializirano za določen namen. Možne uporabe vključujejo :
 ▪ Sistemska vodila v računalnikih, ki povezujejo procesorske enote, pomnilnik
 in drugo čipovje. Fizične dimenzije teh vodil so majhne. Odlikujejo jih zelo
 visoke hitrosti in minimalne zakasnitve pri prenosu. Primeri takšnih vodil so
 Intel Ultra Path Interconnect (UPI) ali AMD Infinity Fabric , ki dosegajo hitrosti
 nekaj 10 Gb/s. Podobno mesto imajo tudi pomnilniška vodila, npr. DDR4 in
 DDR5 (angl. Double Data Rate).
 ▪ Priključevanje zunanjih naprav na računalnike, npr. PCI Express (PCIe) ali
 USB ( angl. Universal Serial Bus) . Tudi tak a vodila dosegajo visoke
 komunikacijske hitrosti, hkrati pa so prilagodljiva glede priključevanja
 naprav.
 ▪ Povezovanje elementov vgradnega sistema , npr. zunanjih prikazovalnikov
 ali digitalnih senzorjev. Tovrstna vodila praviloma ne potrebujejo visokih
 hitrosti , tipično zadošča nekaj Mb/s ali celo nekaj 100 kb/s. S o pa
 enostavnejša in lahko omogočajo večje dosege. Primeri vodil so I2C in SPI ,
 tudi RS232.
 ▪ Interna komunikacija v sodobnih vozilih vključuje souporabo različnih
 tipov vodil, števil na med njim so namensko razvita za avtomobilsko
 industrijo oz. celo za specifični vidik delovanja v vozilu. Tovrstna vodila
 pogosto zaznamujejo zelo visoke zahteve po zanesljivosti delovanja (varnost
 vožnje) v okolijsko zahtevnih razmerah (temperatura, vibr acije) ter nizke
 latence. Primer je vodilo CAN (angl. Controller Area Network , CAN) za realno -
 časovno povezovanje mikrokrmilnikov v avtomobilu.
 ▪ V srednje zmogljivih stikalih Ethernet ali usmerjevalnikih IP smo
 komunikacijska vodila do nedavnega srečevali kot interni povezovalni
 element med vhodi in izhodi omrežne naprave.
17 Nekatera vodila od tega načela deloma odstopajo, npr. USB. Komunikacijski kanal
je tam urejen v več segmentov, ki so med seboj povezani z vozli (angl. Hub).
Segmentacija omogoča doseganje višjih komunikacijskih hitrosti, večanje dosega
komunikacije z rege neracijo signalov, souporabo istega vmesnika na računalniku
več napravam ter poenostavljeno razširljivost. Vodilo USB s tem že vključuje
določene elemente komunikacijskega omrežja.
39
## p64
4 Komunikacijska vodila
Mnoga vodila omogočajo priključevanje več 18 naprav, zato moramo v njih urediti
sodostop do vodila oz. naslavljanje naprav. Tudi pri tem se rešit ve močno razlikujejo.
Vključujejo lahko princip nadrejeni -podrejeni (angl. Master -Slave), kjer nadrejena
naprava določa, katera podrejena naprav a sme v nekem trenutku komunicirati .
Srečujemo tudi uporabo protokolnih podatkovnih enot na vodilu, ki omogočajo
dodajanje naslovov v kontrolno informacijo PDU -ja.
Poleg prenosa uporabniških podatkov v vodilih praviloma prenašamo oz.
vključujemo tudi kontrolne informacije, npr. za časovno sinhronizacijo naprav na
vodilu, kontrolo toka podatkov in podporo prej omenjenim mehanizmom
naslavljanja. Zato fizično prenosno pot vodil pogosto sestavlja več komunikacijskih
linij (žile oz. žice). Raznolikost vodil se odraža tudi v njihovi fizični izvedb i.
Dva dodatna klasifikatorja vodil pa sta še vrstni red prenosa bitov v posameznem
znaku oz. okviru (vzporedno ali zaporedno) ter časovna usklajenost naprava na
vodilu (sinhrono ali asinhrono delovanje).
4.1 Vzporedna in zaporedna vodila
Po komunikacijskih vodilih lahko bite iz informacijskega niza prenašamo
zaporedno (angl. Serial Bus). Tudi če imamo za prenos po vodilu opredeljene znake
ali podatkovne okvir e (angl. Frame), ki jih sestavlja več bitov, prenašamo po en bit
znaka ali okvira naenkrat. Pri vzporednem prenosu (angl. Parallel Bus) pa naenkrat,
sočasno, v enem koraku prenesemo več oz. vse bite znaka ali okvira.
 Vzporedna vodila so zato lahko
 Razvoj tehnologije serijskih vodil in hitrejša, a za delovanje potrebujejo
 njihova enostavnost sta pripeljala v več vzporednih komunikacijskih linij.
 postopen upad in rabo vzporednih Vzporedno vodilo je uporablja več
 vodil le v zelo specifičnih primerih. paralelnih komunikacijskih kanalov,
 zato so vzporedna vodila bolj
 kompleksna. Vzporedna vodila so
bila aktualna v starejših arhitekturah (osebnih) računalnikov, npr. za priključevanje
perifernih naprav (vodila ATA ( angl. Advanced Technology Attachment) , PCI ( angl.
Peripheral Component Interconnect) in Centronics )) ali diskov (vodilo SCSI ( angl.
Small Computer System Interface) ). Zaradi pričakovanih zmogljivosti so bila
vzporedna tudi vodila, ki so služila kot interni povezovalni element med vhodi in
izhodi omrežnih naprav. Predvsem kompleksnost vzporednih vodil je razlog, da
zaporedna vodila danes prevladujejo in jih nadomeščajo. Kompleksnost se ne kaže
le v številu žic v vodilu, ampak v zahtevni sinhronizacij i19 in takti h v signalu ter
presluhi med žilami. Aktualni primeri rabe vzporednih vodil so redki in specifični .
Najdemo jih tam, kjer zasnovo vodila v celoti podredimo zelo visoki hitrosti in
minimalni latenci pri prenosu. Te zahteve močno omejijo tudi največjo dolžino
18 Na druga lahko priključimo le en par naprav, npr. RS232.
19 Vse žile vodila morajo biti enak dolge.
40
## p65
4 Komunikacijska vodila
vodila. Tipično gre za interna sistemska vodila v računalnikih ali pomnilniška vodila
DDR4/DDR5 20.
Zaporedna vodila prenašajo podatke zaporedno, bit za bitom. To minimizira število
potrebnih linij v vodilu in poenostavi njegovo mehansko izvedbo. Za dvosmerno
zaporedno komunikacijo zadostujejo tipično tri linije, dve komunikacijski liniji za
ločeni smer i prenosa in skupna masa. Pri vodilu One -Wire pa poleg mase)
zadostuje ena sama žica, na kateri uredimo pol -dupleksno (angl. Half Duplex)
dvosmerno komunikacijo .
Sodobna serijska vodila (npr. USB) so za priključevanje perifernih enot dosegla in
presegla komunikacijske hitrosti predhodnih vzporednih vodil. Poznamo serijska
vodila (npr. SATA ( angl. Serial ATA) ), ki delujejo s hitrostmi več 10 Gb/s.
4.2 Sinhrona in asinhrona vodila
Sinhrona vodila temeljijo na časovn em ujemanj u med oddanim signalom in
dodanim taktom (uro) . Za signal takta vodilo potrebuje dodatno, namensko linijo.
Ura je skupna vsem napravam na vodilu in jo tipično nadzira nadrejena naprava na
vodilu (tudi gospodar, angl. Master) . Ta z uravnavanjem takta sproža prenos
podatkov s/na podrejeno napravo (tudi suženj, angl. Slave) . Pri tem so dovoljena
določena odstopanja v taktu, saj podrejena tesno sledi (dejanskemu) taktu
nadrejene naprave .
Primer sinhronih vodil sta I²C (angl. Inter -Integrated Circuit, I2C, I²C) in DDR.
Si nh ronost vodila zagotavlja predvidljivo časovno delovanje, omogoča visoke
prenosne hitrosti in stabilne podatkovne prenose.
Asinhrona vodila ne zagotavljajo časovne usklajenosti med oddajno in sprejemno
napravo. To jih deloma poenostavi, saj v vodilu nimamo linij za prenos takta.
Asinhronost vodila pa ne pomeni, da med oddajno in sprejemno naprava vseeno
ne potrebujemo časovne usklajenosti, le doseči jo morata drugače. Za to moramo
urediti dvoje:
 ▪ Indikacija sprejemni napravi, da se je oddaja pričela . Indikacijo dosežemo
 s posebnimi zaporedji na liniji, ki sicer prenaša podatkovne signale. Takšno
 zaporedje 21 je npr. začetni bit pri vodilu RS232 (za podrobnosti glej 4.4.1).
 ▪ Pravilna frekvenca odčitavanj a simbolov v signalu. To dosežemo z
 nastavitvami enakih oddajnih in sprejemnih hitrosti na vseh priključenih
 napravah. Pri vodilu RS232 (za podrobnosti glej 4.4.1), kjer izberemo
 komunikacijsko hitrost 9600 b/s, bo oddajna stran oddajala spremembe,
20 Odvisno od konfiguracije vodila lahko DDR5 vzporedno prenese 64 ali 72 bitov,
frekvenca prenašanja znaša približno 4 do 10 ∙109 prenosov na sekundo, maksimalna
dolžina vodila pa je pri tem omejena na 100 to 150 mm .
21 Podobno vlogo ima tudi preambula (angl. Preamble), ki naznani prihod okvira
Ethernet. V tehnologiji Ethernet se je ohranila iz zgodovinskih razlogov oz. iz časov,
ko je Ethernet povezljivost zagotavljal kot komunikacijsko vodilo in še ne kot
omrežje.
41
## p66
4 Komunikacijska vodila
 sprejemna pa odčitavala vrednosti oddanega signala (in ugotavljala
 vrednosti oddanih simbolov) vsakih 1/9600 s. Če pomotoma ne bi izbrali
 enakih hitrosti, bi bilo odčitavanje sprejetega signala popolnoma nepraviln o
 in komunikacija napačna.
4.3 Kontrolne informacije v podatkovnih vodilih in
 p odatkovni okviri
V komunikacijskem vodilu ne prenašamo le koristnih uporabniških informacij,
temveč tudi kontrolne. Nekatere med njimi so nujne za delovanje vodila, druge so
opcijske in dodajajo funkcije v posredovanju prek vodila. Srečujemo različne načine
vključevanja ko ntrolnih informacij v vodilo:
▪ Namenske linije v vodilu za prenos kontrolnih signalov. Z namenskimi linijami
 lahko po vodilu prenašamo :
 ▶ signal ure (sinhrona vodila) ,
 ▶ krmilne signale za kontrolo toka in signale, ki naznanjano, da naprava
 ima podatke za oddajo, oz. da jih je pripravljena sprejeti (za zglede teh
 signalov v RS232 glej 4.4.1) ter naslove, ukaze in korekcijske informacije
 (DDR) .
▪ Kontrolne informacije v podatkovnem okviru so dodane podatkovnim bitom.
 V asinhronih vodilih začetni (start) in zaključni (stop) biti naznanjajo pojav in
 zaključek okvira. V okvir dodane informacije lahko zagotovijo tudi detekcijo
 napak pri prenosu. Ker moramo v podatkovnem okviru prenašati tako
 kontrolne kot uporabniške informacije, dodajanje kontrolnih vpliva (niža)
 efektivno (uporabniško) hitrost prenosa po vodilu.
▪ Rezervirani znaki v toku uporabniških podatkov se prenašajo v enakih
 podatkovnih okvirih kot uporabniški znaki , le določene vrednosti znakov so
 rezervirane oz. imajo poseben pomen. Primer rezerviranih znakov na vodilu
 RS232 sta znaka XOFF (desetiška ASCII vrednost 19) in XON (desetiška ASCII
 vrednost 13). Ta znaka nista del uporabnikove informacije, temveč ju za
 programsko kontrolo pretoka generira naprava, ki želi tok podatkov začasno
 ustaviti (XOFF) ali ponovno zagnati (XON). Težavi vključevanja kontrolnih
 informacij v uporabniški promet sta latenca pri propagaciji kontrolne
 informacije (kontrolna sporočila čakajo na posre dovanje predhodnih
 podatkovnih sporočil) in transparentnost komunikacije (v uporabniški podatkih
 se ne sme pojaviti kontrolni znak). Zato je tak način vključevanja kontrolnih
 informacij v vodili h redko uporabljen.
Primer podatkovne ga okvira, ki ga sestavljajo kontrolni in podatkovni biti, kaže
Slika 17.
42
## p67
4 Komunikacijska vodila
4.4 Primeri in uporaba nekaterih vodil
4.4.1 RS232
Vodilo RS232 je asinhrono serijsko komunikacijsko vodilo, ki omogoča prenos
podatkov med dvema napravama. Podatki se prenašajo bit za bitom v obliki
zaporednih impulzov brez potrebe po skupnem časovnem signalu (ur a oz takt ), kar
pomeni, da oddajnik in sprejemnik za pravilno komunikacijo uporabljata
dogovorjeno hitrost prenosa podatkov.
 RS232 – na kratko :
 ▪ Asinhrono serijsko vodilo.
 ▪ Poveže dve napravi.
 ▪ Hitrosti tipično nekaj kb/s do 115 kb/s.
 ▪ 9 ali 25 žilno vodilo, praktično pa je uporabljenih še manj žil.
 ▪ Komunikacijski signali ter signali za kontrolo komunikacije, kontrolo toka.
 ▪ Različne nastavitve za podatkovni okvir (PDU).
 ▪ Ni skalabilno.
Namen RS232 je predvsem zagotoviti enostavno, zanesljivo in standardizirano
komunikacijo med računalniki in perifernimi napravami. Najbolj pogoste uporabe
vodila so v preteklosti vključevale povezovanje računalnikov z modemi, tiskalniki in
industrijsko opr emo . Danes ga še vedno srečamo pri povezovanju z merilnimi
instrumenti, različnimi krmilnimi napravami ali razvojnimi ploščami.
Fizična povezava RS232 običajno vključuje kabel z devetimi ali petindvajsetimi
žilami, ki se zaključuje s standardnimi konektorji tipa DB -9 ali DB -25. Čeprav
standard RS232 definira do 25 različnih signalnih linij, se v praksi pogosto uporablja
le nekaj os novnih žic (oddaja, sprejem, masa in osnovni krmilni signali), kar
omogoča uporabo preprostejših kablov.
Hitrost prenosa podatkov preko vodila RS232 se giblje tipično med 1200 bit/s do
115200 bit/s. Najpogosteje uporabljena hitrost prenosa je 9600 bit/s, vendar je izbira
hitrosti odvisna od vrste in potreb aplikacije, dolžine kabla ter kakovosti povezave.
 Slika 17: Podatkovni okvir RS232: podatkovni in kontrolni biti
43
## p68
4 Komunikacijska vodila
Za prenos znakov (npr. binarno zakodirane črke s tipkovnice) prek RS232 ta
opredeljuje podatkovni okvir - PDU za RS232. P osamezen okvir vključuje začetni bit
(S tart bit), od 5 do 8 podatkovnih bitov, opcijski paritetni bit (angl. P arity) za
 H itrost, ki jo nastavimo na vodilu RS232, je hitrost prenašanja vseh bitov v
 okvirju, podatkovnih in kontrolnih bitov. Pri izračunu efektivne (koristne,
 uporabne) hitrosti prenosa zato nazivno hitrost na vodilu množimo z
 razmerjem med številom podatkovnih in številom vseh bitov v okviru.
preverjanje napak pri prenosu terenega ali dva zaključna bita ( angl. S top Bit ). O kvir
zagotavlja pravilno prepoznavo začetka in konca posameznega prenosa znakov. Za
pravilno delovanje morata obe komunicirajoči strani uporabiti iste nastavitve za
obliko podatkovnega okvira. Nastavitev 8N1 npr. pomeni, da v okviru uporabljamo
8 podatkovnih bitov (številka 8), ne uporabljamo paritetnih bitov (črka N) in 1
zaključni bit (številka 1). Okvir se privzeto vedno začne z enim začetnim bitom.
Celoten okvir 8N1 torej sestavlja 10 bitov, 8 bitov je podatkovnih, 2 bita sta kontrolna.
Nastavitev 8N2 pomeni, da okvir zakl jučujeta 2 zaključna bita (številka 2). Nastavitev
7E1 pa, da privzetemu začetnemu bitu sledi 7 podatkovnih bitov, en paritetni bit
(črka E) , ki zagotovi sodo pariteto 22 v okviru , in en zaključni bit.
Glavni signali oz žile, ki se uporabljajo na vodilu RS232, so signali za oddajo podatkov
TXD (Transmit Data) in sprejem podatkov RXD (Receive Data), žila za skupno maso
GND (Ground) ter krmilni signali, kot so RTS (Request To Send), CTS (Clear To Send),
DT R (Data Terminal Ready) in DSR (Data Set Ready). Ti signali omogočajo nadzor
poteka komunikacije in zagotavljajo, da prenos podatkov poteka pravilno in brez
izgub.
 Slika 18: Komunikacijski signal na vodilu RS232
22 Pariteta je binarna vsota vseh bitov v okviru. Pri sodi pariteti (angl. Even, E) je
paritetni bit postavljen tako, da je vsota 0, pri lihi (angl. Odd, O) pa tako, da je vsota
1. S preverjanem paritete v sprejetem okviru lahko detektiramo morebitno bitno
na pako, ki bi se pojavila pri prenosu.
44
## p69
4 Komunikacijska vodila
Vodilo RS232 za prenos podatkov praviloma uporablja bipolarne električne signale ,
kjer napetostni nivoji predstavljajo logične vrednosti bitov. Logična vrednost '1'
(stanje mirovanja, oziroma „mark“) je predstavljena z negativno napetostjo v
območju od -3 V do -15 V, logična vrednost '0' („space“) pa s pozitivno napetostjo v
območju o d +3 V do +15 V. Območje med -3 V in +3 V predstavlja nedoločeno stanje,
zato se mu je potrebno pri snovanju komunikacijskih sistemov izogibati. Takšni
relativno visoki napetostni nivoji zagotavljajo dobro odpornost proti šumu in
omogočajo zanesljiv prenos tudi na daljših razdaljah do približno 15 metrov.
Vodilo RS232 ni skalabilno, saj sta nanj lahko priključeni le točno dve komunicirajoči
napravi.
4.4.2 SPI
Vodilo SPI (angl. Serial Peripheral Interface) je sinhrono serijsko komunikacijsko
vodilo, namenjeno hitremu prenosu podatkov med mikrokrmilnikom in
 SPI – na kratko :
 ▪ Sinhrono serijsko vodilo. Skupna ura oz. takt, ki se distribuira po posebni
 liniji v vodilu.
 ▪ Povezuje več naprav na istem vodilu.
 ▪ Hitrosti tipično nekaj Mb/s.
 ▪ Pet žil: oddajna, sprejemna, signal ure, izbira naprave ter skupna masa.
 ▪ Deloma sklabilno.
perifernimi napravami. Namen SPI vodila je predvsem zagotavljanje učinkovite,
hitre in preproste komunikacije med različnimi integriranimi vezji in perifernimi
napravami na krajših razdaljah. Najpogostejše uporabe vključujejo komunikacijo
mikrokrmilnikov s pomnilniki, AD in DA pretvorniki, različnimi senzorji, zasloni
(LCD, OLED, TFT) ter napravami za shranjeva nje podatkov.
Dogajanje na vodilu nadzira nadrejena naprava, na vodilo je lahko priključeno več
podrejenih naprav.
Fizična povezava SPI zahteva običajno štiri signalne žice. Te vključujejo:
 1. linijo ure (SCLK oz. SCK) – ta določa, kdaj se posamezni biti berejo oz.
 zapisujejo ter tako zagotavlja sinhrono delovanje,
 2. linijo za oddajanje podatkov (MOSI – Master Out Slave In),
 3. linijo za sprejem podatkov (MISO – Master In Slave Out) ter
 4. signal za izbiro periferne naprave (SS ali CS – Slave Select ali Chip Select) –
 oblika naslavljanja naprav na vodilu.
Poleg teh signalnih žic je potrebna še skupna masa (GND). Za povezovanje se
večinoma uporabljajo neposredne povezave prek kontaktnih točk na tiskanem
vezju, brez specifičnih standardnih konektorjev.
Slika 19 prikazuje vodilo SPI, kjer nadrejena nadzoruje tri podrejene naprave. Prenos
se začne z aktivacijo signala SS, nato sledi serijsko pošiljanje bitov preko MOSI in/ali
sprejemanje preko MISO linije, pri čemer vsak posamezni bit spremlja takt ure
45
## p70
4 Komunikacijska vodila
(SCLK). Po končanem prenosu podatkov glavni krmilnik deaktivira signal SS, s
čimer označi konec podatkovnega okvirja.
 Slika 19: Vodilo SPI z eno nadrejeno in tremi podrejenimi napravami
Hitrost prenosa podatkov preko vodila SPI je višja kot pri I 2C in običajno znaša od 1
Mbit/s do več deset Mbit/s. Hitrosti do 10 Mbit/s ali celo več so v praksi precej
pogoste.
Podatkovni okvir na SPI vodilu ni določen s standardom, običajno se podatki (znaki)
prenašajo v okvirih dolžine 8 bitov, možne pa so tudi druge dolžine (npr. 16 ali 32
bitov).
Vodilo SPI je deloma skalabilno, vendar priključevanje dodatne naprave na vodilo
zahteva tudi dodatno kontrolno linijo. Dodajanje linij v vodilo v praksi močno omeji
priključevanje dodatnih naprav. Pri vodilu I2C dodatnih linij ne potrebujemo.
4.4.3 I²C
 I²C – na kratko :
 ▪ Sinhrono serijsko vodilo. Skupna ura oz. takt, ki se distribuira po posebni
 liniji v vodilu.
 ▪ Povezuje več naprav na istem vodilu.
 ▪ Hitrosti tipično nekaj 100 kb/s do nekaj Mb/s.
 ▪ Tri žile: podatkovna, signal ure in skupna masa.
 ▪ Podatkovni okvir (PDU) vsebuje tudi naslov naprave in smer prenosa
 (branje ali pisanje).
 ▪ Enostavno skalabilno.
Vodilo Inter -Integrated Circuit je sinhrono serijsko komunikacijsko vodilo, ki
omogoča komunikacijo med več napravami na skupnem vodilu. Za prenos
46
## p71
4 Komunikacijska vodila
podatkov uporablja skupni sinhronizacijski signal ( ura oz. takt ), zato morajo biti vse
povezane naprave časovno usklajene. P odatki prenašajo zaporedno, bit za bitom.
Glavni namen vodila I²C je preprosta, učinkovita in ekonomična komunikacija med
različnimi integriranimi vezji na isti tiskanini oziroma znotraj enega sistema.
Najpogosteje se uporablja za povezovanje mikrokrmilnikov z različnimi perifernimi
vezji, kot so temperaturni senzorji, pomnilniki EEPROM, ADC pretvorniki, ure
realnega časa (RTC) ter zasloni OLED in LCD.
Standardna hitrost prenosa na vodilu I²C je 100 kbit/s, hitri način (Fast Mode) deluje
s hitrostjo 400 kbit/s in visoko -hitrostni način (High -Speed Mode) z do 3,4 Mbit/s.
Obstajajo pa tudi novejši načini, kot je način Ultra Fast Mode, ki omogoča hitrosti
do 5 Mbit/s.
Fizična povezava vodila I²C je zelo enostavna in zahteva samo dve signalni žici:
serijsko podatkovno linijo (SDA) in serijsko uro (SCL). Poleg teh dveh linij je
potrebna še skupna masa (GND). Za pravilno delovanje vodila sta liniji SDA in SCL
povezani na n apajalno napetost preko uporov za dvig potenciala (pull -up). Tipično
se uporabljajo standardni konektorji ali pa neposredn o spajkanje na tiskanem
vezju.
Podatkovni okvir sestavljajo začetni signal (START), naslov naprave, bit za določitev
smeri prenosa (branje ali pisanje), niz podatkovnih bitov, potrditveni bit ACK/NACK
in zaključni signal (STOP). Logične vrednosti na SDA in SCL so definirane z nizkimi
napetostnimi nivoji blizu 0 V („LOW“) in visokimi nivoji blizu napajalne napetosti
(„HIGH“), najpogosteje 3,3 V ali 5 V.
Ke r vodilo I2C uporablja naslove za naslavljanje prejemnika, je zelo skalabilno. Na
isto vodilo enostavno priključujemo dodatne naprave, ki se razlikujejo po naslovih.
4.4.4 Vodilo CAN
Vodilo CAN ( angl. Controller Area Network) je asinhrono serijsko komunikacijsko
vodilo, ki omogoča zanesljivo in robustno komunikacijo med napravami v
kompleksnih okoljih.
 CAN – na kratko :
 ▪ Asinhrono serijsko vodilo.
 ▪ Hitrosti tipično nekaj 100 Kb/s – nekaj Mb/s.
 ▪ Poudarjena zanesljivost in robustnost delovanja.
 ▪ Kompleksen podatkovni okvir za zagotavljanje zanesljivosti delovanja.
CAN je bil prvotno razvit za avtomobilsko industrijo, z namenom poenostavitve
povezav med elektronskimi krmilnimi enotami ( angl. Electronic control unit , ECU)
ter senzorji in aktuatorji v vozilih. Danes je njegova uporaba široko razširjena tudi v
industrijski avtomatizaciji, robotiki, medicinski opremi in letalski industriji,
predvsem zaradi njegove odpornosti proti motnjam in visoke zanesljivosti.
Fizična povezava CAN vključuje dve signalni liniji, imenovani CAN -H (CAN High) in
CAN -L (CAN Low), ter skupno maso (GND). Ti dve liniji sta med seboj prepleteni v
47
## p72
4 Komunikacijska vodila
obliki parice, kar zagotavlja večjo odpornost proti elektromagnetnim motnjam.
Najpogosteje se uporabljajo standardni konektorji (DB -9, RJ45 ali namenski
avtomobilski konektorji). Na obeh koncih vodila je običajno nameščen
terminacijski upor, ki preprečuje odboje signala. Komunikacija poteka zaporedno .
Bitno č asovno usklajenost naprav dosežemo z mehanizmom časovnih rezin v
podatkovnem signalu . S tem se naprava prilagodi dejanskim zakasnitvam in
frekvencam oscilatorjev v drugih naprav na vodilu.
Tipične hitrosti prenosa podatkov preko vodila CAN znašajo med 125 kbit/s in 1
Mbit/s. V avtomobilskih aplikacijah se pogosto uporablja hitrost 500 kbit/s, za
industrijske aplikacije pa hitrosti od 125 kbit/s do 250 kbit/s, odvisno od dolžine
vodila in zahtev aplikacije.
Podatkovni okvir na vodilu CAN vključuje številne kontrolne informacije, povezane
predvsem z zanesljivostjo delovanja in raznovrstnostjo uporabe CAN. Okvir vsebuje
začetni bit, identifikator sporočila (11 -bitni pri standardnem CAN ali 29 -bitni pri
razširjenem CAN), kodo dolžine podatkov (angl. Data Length Code , DLC ),
podatkovno polje (do 8 bajtov pri klasičnem CAN oz. do 64 bajtov pri CAN FD),
kontrolno vsoto za preverjanje napak (CRC), potrditvene bite (ACK) in zaključni bit.
Vodilo CAN uporablja napreden mehanizem zaznavanja in odpravljanja napak, kar
zagotavlja z anesljivost komunikacije v zahtevnih okoljih.
4.4.5 USB
Vodilo USB (angl. Universal Serial Bus) je sinhrono serijsko komunikacijsko vodilo,
ki omogoča hitro in enostavno povezovanje računalnikov s široko paleto zunanjih
perifernih naprav. Primarni namen USB -ja je poenostaviti povezovanje naprav, kot
so tipkovni ce, miške, tiskalniki, pomnilniške enote, kamere, mobilni telefoni in
drugi pripomočki, z računalniki in drugimi gostiteljskimi napravami. Vodilo USB
podpira funkcionalnost »plug -and -play«, kar pomeni, da računalnik samodejno
zazna priključeno napravo, nas tavi potrebne gonilnike in pripravi komunikacijo z
napravo brez posredovanja uporabnika. Računalnik, krmilnik ali druga gostiteljska
naprava (angl. Host) prevzame vlogo nadzorne naprave na vodilu in ga upravlja. Na
vodilo z eno gostiteljsko napravo je potem mogoč priklop več perifernih naprav.
Fizična povezava vodila USB vključuje štiri žice: dve za napajanje (V+ in masa GND)
ter dve za diferencialni prenos 23 podatkov (D+ in D –). Standardni USB uporablja
različne vrste konektorjev (USB -A, USB -B, USB -C, Mini -USB, Micro -USB). Vodilo USB
nima posebne linije za prenos urinega signala. Namesto tega nadrejena naprava
na vodilu (USB host) določi časovno korekcijski faktor za vsako napravo, ki
potrebuje časovno usklajenost.
Tipične hitrosti prenosa podatkov preko USB so odvisne od različice standarda.
USB 1.1 podpira hitrost do 12 Mbit/s, USB 2.0 do 480 Mbit/s, USB 3.0 (oz. USB 3.1 Gen1)
23 Pri diferencialnem prenosu (angl. D ifferential S ignaling ) so simboli definirani kot
razlika napetosti na dveh signalnih vodnikih (in ne v primerjavi s skupno maso).
Signala sta tipično invertirana. Tak prenos zagotavlja večjo odpornost proti šumu
in motnjam, oz. večje razdalje ali večje hitrosti na vodilu. Pole g USB tak način
uporablja npr. tudi vodilo CAN ter nekatere inačice Etherneta.
48
## p73
4 Komunikacijska vodila
do 5 Gbit/s, USB 3.1 Gen2 do 10 Gbit/s ter najnovejši USB 3.2 in USB4 standardi
dosegajo hitrosti do 40 Gbit/s (USB4 v2.0) in celo 80 Gbit/s .
USB uporablja strukturiran podatkovni okvir (frame), ki ga določa protokol USB in
vsebuje različne informacije, kot so naslov naprave, sinhronizacija komunikacije,
potrditve prenosa in nadzor napak ter informacije za upravljanje vodila (prioritete
pri prenosu, delitev bitne hitrosti) .
USB danes ni več preprosto linearno vodilo (en sam komunikacijski kanal) , ampak
omogoča uporabo vozlišč (hubov) za hierarhično strukturo oziroma drevesno
topologijo USB . S pomočjo vozlišč lahko en gostitelj (angl. Host), npr. računalnik ali
krmilnik , upravlja več naprav hkrati .
Standardizacijo vodila USB koordinira organizacija USB Implementers Forum
(USB -IF) [10].
49
## p74
5 Ethernet
5 Ethernet
Tehnologija Ethernet omogoča postavitev lokalnih komunikacijskih omrežij ( LAN ),
ki povezujejo raznolike naprave. Termin lokalno se nanaša na dva vidika .
 ▪ Velikost omrežij Ethernet je fizično omejena. Zaradi raznovrstnih fizičnih
 vodnikov, ki tvorijo komunikacijske kanale v Ethernetu, je velikost v metrih
 težko natančno opredeliti. Zelo okvirna ocena pri uporabi bakrenih vodnikov
 je do (nekaj) sto metrov, pri uporabi optičnih pa lah ko tudi do (nekaj)
 kilometrov. Več o tem v poglavju 5.1.
 ▪ Drugi vidik lokalnega dometa pa je praktična omejitev glede števila
 priključenih naprav. Ethernet namreč ne vključuje mehanizmov za
 omejevanje broadcast prometa v omrežju. Če je sočasno priključenih naprav
 veliko, lahko tovrstni promet omeji praktično uporabnost omrežja. Tudi
 največjega števila naprav v enem lokalnem omrežju Ethernet ne moremo
 opredeliti natančno, saj je omejitev povezana tudi z aktivnostjo priključenih
 naprav. Več o tem v poglavju 5.2.1.
Omrežje Ethernet zagotavlja storitev posredovanja Ethernet okvirov med lokalno
povezanimi napravami. Gre torej za paketni način posredovanja. Ethernet okvir
sestavljajo uporabniški podatki ter glava in rep okvira s kontrolnimi informacijami
za delovanje posredovanja in dodatnih podpornih mehanizmov v Ethernetu.
Struktura in namen delov Ethernet okvira so podani v poglavju 5.2. Posredovanje
deluje po načelu najboljših zmožnosti, kar pripomore k enostavnosti tehnologije,
omejuje pa možnosti za zagotavljanje kvalitete storitev oz. zanesljivosti
posredovanja. Omrežja Ethernet odlikuje zelo širok nabor komunikacijskih hitrosti
do t erminalov in med omrežnimi napravami Ethernet . Vmesnike različnih hitrosti
lahko uporabimo v istem lokalnem omrežju in se tako učinkovito prilagajamo
potrebam posameznih naprav in omrežja kot celote. V praksi tako uporabljamo
vmesnike pri hitrosti 100 Mbit/s, pa vse do hitrosti 100 in 400 Gbit/s. Trenutni
standardi opredeljujejo tudi hitrosti 800 Gbit/s, prihajajoči pa celo 1,6 Tbit/s. S tem
je tehnologija Ethernet postala dominanta tehnologija v domačih in poslovnih
lokalnih omrežjih, prav tako pa ključna za dostopovna omrežja komunikacijskih
operaterjev in ena od notranjih tehnologij največjih podatkovnih centrov.
Poleg storitev posredovanja lahko gradniki in omrežja Ethernet vključujejo tudi
dodatne podporne mehanizme za izboljšanje varnosti, omogočanje redundance in
enostavnega prometnega inženiringa, ter za napajanje terminalnih naprav prek
omrežja. Med podporne mehanizme v Ethernet lahko štejemo tehnologijo
navideznih lokalnih omrežij (VLAN), uporaba redundanč nih povezav in
prerazporejanje prometa s (hitrim) protokolom vpetega drevesa (STP, RSTP) ali z
agregacijo povezav (angl. Link Aggregation) ali zagotavljanje napajalne moči prek
Etherneta (angl. Power over Ethernet, PoE).
Osnovna postavitev lokalnega omrežja Ethernet je enostavna, saj za storitev
posredovanja ne na terminalih ne na omrežnih elementih Ethernet ne
potrebujemo konfiguracije oz. nastavitev. Deluje po načelu priključi in uporabi
(angl. Plug -and -Play ), kar pomeni, da naprave začnejo delovati takoj po priklopu .
To velja le za osnovno storitev posredovanja. Za uporabo podpornih mehanizmov
moramo izbrati ustrezne (boljše) gradnike omrežja, ki te mehanizme podpirajo, in
od administrator omrežja zahtevajo ustrezne nastavitve.
50
## p75
5 Ethernet
Standardizacija tehnologije Ethernet poteka pod okriljem Inštituta inženirjev
elektrotehnike in elektronike (angl. Institute of Electrical and Electronics
Engineers, IEEE) v okviru delovne skupine (angl. Working Group) z nazivom 802.3
Ethernet [11]. Druge delovne skupine pri IEEE vodijo npr. tudi standardizacijo za
komunikacijo v brezžičnih omrežjih (802.11) ali Bluetooth (802.15).
5.1 Gradniki Ethernet sistemov
 Omrežja Ethernet gradimo z
 V preteklosti smo v Etherentu omrežnimi elementi in fizičnimi
 uporabljali tudi druge tipe omrežnih povezavami med njimi. Omrežni
 elementov kot sta v ozel (angl. H ub) element Ethernet je stikalo (angl.
 ali p remoščevalnik (angl. B ridge) . Switch). Ethernet stikalo opravlja
 Ethernet stikala so ju v celoti naloge fizične (L1) in podatkovne (L2)
 nadomestila. plasti v plastovitem referenčnem
 modelu komunikacijskih sistemov.
 Delovanje Ethernet stikala je
podrobneje opisano v poglavju 5.4 . Ethernet stikala med seboj povezujemo z
bakrenimi vodniki – UTP (angl. Unshielded Twisted Pair) ali STP (angl. Shielded
Twisted Pair) ter optičnimi vodniki – enorodovna ali večrodovna vlakna.
Topologija omrežja je drevesna. V osnovni inačici Etherneta so zanke 24 (angl. Loop)
v topologiji prepovedane. Morebitno ustvarjanje zank vodi v (resno) nedelovanje
omrežja. Zanke so dopustne in koristne le v inačicah Etherneta, kjer omrežni
elementi podpirajo protokol vpetega drevesa STP ali RSTP.
Redko v omrežju Ethernet najdemo tudi (o ptičn e) obnavljalnik e signalov (angl.
Regenerator, R epeater) . Obnavljalnik izvaja le funkcije fizične plasti (L1) in zato
funkcionalno ni enakovreden stikalu Ethernet. Uporabimo ga za povečevanje
dosega optičnih povezav med elementi v omrežju. Kot nakazuje ime, obnavljalnik
sprejema in nato na novo generira fizične signale. Omogoča lahko tudi prehode
med eno - in večrodovnimi vlakni ali spremembo med eno - in dvovlakensko
povezavo.
24 Zanka je način povezovanja omrežnih elementov med seboj, ko imamo med
dvema elementoma več alternativnih poti za posredovanje. V omrežju brez zank
obstaja le ena možna pot med dvema elementoma.
51
## p76
5 Ethernet
 Slika 20 : Primer topologije omrežja Ethernet
Tudi terminalne naprave priključujemo na omrežje Ethernet z bakrenimi ali
optičnimi vodniki, najpogosteje UTP ali večrodovnimi vlakni. Terminalna naprava
za to potrebuje omrežni vmesnik (angl. Network Interface Card, NIC). Ta vključuje
vse funkcije fizične (L1) in podatkovne (L2) plasti, ki jih naprava potrebuje za
komunikacijo z lokalnim omrežje Ethernet. Omrežni vmesnik Ethernet je torej kos
strojne opreme in je tipično integriran na matično ploščo računalnika oz. izveden
kot namenska kartica za namestite v na periferno vodilo računalnika ali kot USB
ključek.
Slika 20 prikazuje topologijo enostavnega omrežja Ethernet. Sestavljajo jo štiri
stikala (S1-S4), vsako stikalno ima 4 vrata. Na vrata posameznega stikala lahko
priključujemo druga stikala (npr. na vratih 4 v S1 je povezava do vrat 2 v S3) ali
končne terminale (np r. termina l T1 je priključen na vrata 1 v S2). Med stikali v
omrežju ni zank.
5.2 Naslavljanje in posredovanje v Ethernetu
Tehnologija Ethernet in omrežja, zgrajena s to tehnologijo, opravlja jo naloge fizične
(L1) in podatkovne (L2) plasti v plastovitem referenčnem modelu komunikacijskih
sistemov. Končne naprave so lahko povezane na isto ali na eno od med seboj
povezanih stikal. Ključna storitev omrežja Ethernet je posredovanje Ethernet
okvirov med lokalno povezanimi napravami. Storitev posredovanja je paketna
(PDU oz. okvir) . D eluje po načelu najboljših zmožnosti , kar pa jev sodobnih omrežji
Ethernet bistveno manj izrazita težava, kot v začetnih inačicah.
Obstaja verjetnost , dapride do bitnih napak pri prenosu okvira okviru. Fizična plast
(L1) v Ethernetu lahko uporablja mehanizme redundanč nih kodiranj FEC (angl.
Forwar d Error Correction) za nižanje pogostosti bitnih napak (angl. Bit Error Rate,
BER). Ti mehanizmi so del kanalskega kodirnika v digitalnem komunikacijskem
kanalu (poglavje 2.2.1). Z njim zagotavljamo vrednosti BER 10 -12 ali manj.
52
## p77
5 Ethernet
Če se kljub temu pojavi napaka v okviru, jo ponorna naprava zazna (detekcija) in
okvarjen sprejeti okvir zavrž e. Ethernet pa ne vključuje L2 mehanizmov za korekcijo
napak v sprejetih okvirih oz. za odprav o tovrstne izgube.
Posredovanje v komunikacijskem omrežju zahteva naslavljanje izvornih in
ponornih entitet. V Ethernetu so to naslovi MAC (angl. Media Access Control)
(poglavje 5.2.1), ki so zapisani v glavah Ethernet okvirov (poglavje 5.3).
 V začetnih inačicah Etherneta je lahko prihajalo do trkov (angl. Collision)
 signalov, ki so jih hkrati oddajali različni terminali. Trk je vodil v izgubo (delno)
 oddanih okvirov in potrebo po ponovni oddaji. Kolizije signalov so s stikali
 Ethernet v celoti odpravljene. Stikalo namreč začasno zadrži oddajo ene
 izvorne naprave, če ponorna naprava trenutno aktivno komunicira (poteka
 prenos okvira z druge naprave nanjo). Oddajo nato dovoli, ko je ponorna
 naprava prosta. S tem se ognemo izgubam na račun kolizij.
5.2.1 Naslovi MAC
V omrežjih Ethernet naslovimo fizični Ethernet vmesnik 25, ki priključuje napravo v
omrežje. Naslove Ethernet zato imenujemo tudi fizični naslovi oz. naslovi MAC.
Naslovi MAC vseh naprav v lokalnem omrežju morajo biti unikatni, da lahko
naprave ločujemo med seboj. Ker naslov MAC fizičnemu vmesniku dodeli
proizvajalec vmesnika in naslova vmesniku ( načeloma) ne moremo spreminjati,
proizvajalci upoštevajo dogovor za unikatno dodeljevanje naslovov MAC.
Naslov MAC je 48 bitna številka (6 oktetov). 48 bitov za izvorni in 48 bitov za ponorni
naslov MAC je vključenih v glavo Ethernet okvira. Za lažje beleženje pa naslove MAC
zap isujemo kot niz šestnajstiški vrednosti, kjer sta po dve šestnajstiški cifri po
navadi ločeni z dvopičjem ali vezajem.
 Če v napravi obstoječi omrežni vmesnik nadomestimo z drugim, npr. zaradi
 okvare, bo naprava dobila nov naslov MAC.
25 Fizični vmesnik poimenujemo lahko tudi omrežni vmesnik, omrežna kartica
(angl. Network Interface Card, NIC) ali Ethernet kartica. Tipično je integriran na
matično ploščo računalnika ali mikrokrmilniške razvojne ploščice, nastopa lahko
kot računalniška kar tica, ki jo priključimo na enega od vodil, ali USB ključek.
53
## p78
5 Ethernet
 šestnajstiški zapis :
 50 -61-bf -c0 -fb -c7
 50:61:bf:c0:fb:c7
 binarni zapis 26:
 01010000 01100001 1011111111000000 1111101111000111
 Slika 21: Zapisi naslovov MAC
Unikatnost naslovov MAC je zagotovljena tako, da prvi trije okteti iz naslova
predstavljajo identifikator proizvajalca (angl. Organizationally Unique Identifier,
OUI) Ethernet vmesnika . Za unikatno dodeljevanje OUI -jev skrbi IEEE, ki vodi
register dodeljenih OUI -jev [12].
O stale 3 oktete unikatno določa proizvajale c.
Ethernet opredeljuje tudi poseben naslov MAC, ki ga sestavljajo same enice –
broadcast naslov.
 ff: ff: ff: ff: ff: ff
 Slika 22: Broadcast naslov MAC
 Če je Ethernet okvir naslovljena na
 broadcast naslov, ga prejmejo vse
 Iz vrednosti OUI dela naslova MAC
 naprave v lokalnem omrežju. Tak
 lahko ugotovimo proizvajalca
 način naslavljanja potrebujemo, ko
 omrežnega vmesnika. Za primer, ki
 želimo komunicirati z napravo, za
 ga kaže Slika 21, npr. ugotovimo, da
 katero vemo, da je v našem lokalnem
 OUI z vrednostjo 50:61:bf pripada
 omrežju, ne poznamo pa njenega
 podjetju Juniper Network s.
 unikatnega naslova MAC. Ker okvir
 posredujemo vsem napravam, ga
posredujemo zato seveda tudi iskani.
Hkrati pa s tem »po nepotrebnem« obremenimo tudi vse ostale naprave v
lokalnem omrežju. V velikih omrežjih in pri pogosti rabi broadcast naslavljanja
lahko broadcast promet močno obremeni omrežje. Uporaba broadcasta je zato
ključna ovira za skaliranje oz. število naprav v posameznem lokalnem omrežju.
Težavo prekomernega prometa broadcast rešu jemo tako, da lokalno omrežje
segmentiramo v dva ali več segmentov 27, posamezne segmente pa povežemo prek
usmerjevalnika. Broadcast prometi ostanejo omejeni na posamezni segment. Tudi
lokalna povezanost naprav je omejena na posamezni segment, komunikacija med
segmenti pa je možna le prek usmerjevalnika.
Primer rabe broadcast naslavljanja v Ethernetu je protokol ARP (angl. Address
Resolution Protocol).
26 Ločilni presledki med okteti bitov so dodani le za boljšo preglednost izpisa.
27 Segment, ki omejuje broadcast promet imenujemo tudi broadcast domena.
54
## p79
5 Ethernet
5.3 Ethernet okvir
Okvir Ethernet sestavljajo glava, vsebina in rep okvira. Glava in rep vsebujeta
kontrolne informacije za delovanje Ethernet sistema oz. za posredovanje vsebine v
okviru med izvorno in ponorno napravo v lokalnem omrežju.
 Slika 23: Ethernet okvir tipa Ethernet II in IEEE 802.3
Srečujemo več oblik Ethernet okvirov, ki se razlijejo v podrobnosti formata glave.
 ▪ Vsebina okvira so podatki, ki jih okvir prenaša. Ethernet v vsebino ne posega
 oz. deluje neodvisno od tega, kakšno vrednost ima polje z vsebino okvira.
 Količina podatkov v okviru Ethernet je spremenljiva in omejena na 46 – 1500
 B. Če je vsebine za prenos manj kot 46 B se jo do minimuma dopolni s
 polnilnimi biti (angl. Padding).
 ▪ Rep (angl. Tail) okvir je dolg 4 B, ki vsebujejo kontrolno vsoto glave in vsebine
 okvira (angl. Frame Check Sequence, FCS). Kontrolna vsota je namenjena
 ugotavljanju morebitnih bitnih napak v prenesenem paketu. Vrednost polja
 FCS v repu izračuna izvorna naprava. Po sprejemu vrednost ponovno
 izračuna tudi ponorna naprava in jo primerja z FCS v repu. Če se vrednosti
 ne razlikujeta, lahko sklepamo, da pri prenosu ni prišlo do bitnih napak v
 okviru. Sicer pa okvir smatramo za okvarjen in ga zavržemo.
 ▪ Glava okvira je dolga 14 B. Sestavljata jo ponorni in izvorni naslov MAC (6+6
 B) ter dva dodatna okteta za kontrolne informacije, ki pa imata lahko različne
 pomene:
 ▶ Pri okviru tipa Ethernet II, ta dva okteta določata tip vsebine v okviru
 (angl. Ethernet Type) oz. protokol v omrežni plasti, ki je tvoril vsebino
 okvira, npr. 0x0800 za IPv4 , 0x86DD za IPv6 ali 0x8100 za VLAN ).
 ▶ Pri tipu okvira IEEE 802.3 okteta vsebujeta dolžino vsebinskega dela
 okvira, merjeno v oktetih. Ločevanje med obema tipoma je urejeno
 tako, da gre pri vrednostih, manjših ali enakih 1500, za podatek o
 dolžini, sicer pa za podatek o tipu. Slika 23 kaže, da je format okvirov
 tipa Etherent II in IEEE 802.3 enak, razlikujeta se le v pomenu
 omenjenih dveh oktetov.
55
## p80
5 Ethernet
 ▶ Pri tipu okvira 802.1Q , ki ga potrebujemo za podporo navideznih
 Ethernet omrežij (VLAN) so v glavo, neposredno za izvorni naslov MAC
 postavljeni 4 dodatni okteti .
 Del dodatnih oktetov je identifikator protokola, ki je dodal v glavo dodatne
 oznake (angl. Tag Protocol Identifier, TPID), polje za podporo kvalitete
 storitev ter polje z identifikatorjem VLAN -a, ki mu paket pripada (angl. VLAN
 Identifier, VID). Slika 23 tega polja ne prikazuje.
Sodobne naprave Ethernet avtomatično podpirajo različne formate okvirov, zato
raznovrstnost okvirov - poleg naštetih, obstajajo še drugi formati - ne zaplete
uporabe tehnologije Ethernet.
5.4 Ethernet stikalo
Ethernet stikalo je omrežni element v lokalnih omrežjih Ethernet. Stikalo ima več
vhodov (angl. Port), na katere priključimo končne naprave ali druga stikala. Ključna
naloga stikala je, da sprejeti okvir iz vhodnih, posreduje na ustrezna izhodna vrata,
ki okvir nato oddajo prek komunikacijskega kanala.
Odločitev (angl. Forwarding Decision) o ustreznih izhodnih vratih temelji na
ciljnem naslovu MAC v okviru ter trenutnih zapisih v MAC posredovalni tabeli (angl.
MAC Table, Forwarding Table). Tabela vsebuje vrstice s podatkom o številki vrat in
naslovu MAC naprave, ki je trenutno priključena na ta vrata. Posredovalno tabelo
stikalo dinamično gradi in dopolnjuje.
Če med posredovalno odločitvijo stikalo v posredovalni tabeli najde zapis za ciljni
naslov MAC, iz tabele prebere vrednost ustreznih vrat in okvir posreduje na ta vrata.
Stikalo vsebino tabele MAC gradi tako, da po priklopu nove naprave na stikalo
(takrat stikalo še nima podatka o tej napravi v tabeli), prebere izvorni naslov v
okviru, ki ga je nova naprava poslala na stikalo kot izvorna. Izvorni naslov v okviru je
seveda MAC naslov naprave, ki je okvir generirala. Dinamični vnosi se v tabeli
hranijo omejen čas, tipično 300 s. Po izteku tega časovnika se postopek dodajana
vnosa v tabelo ponovi.
Če ciljnega naslova ne najde v tabeli MAC, okvir posreduje na vsa aktivna vrata
(zaznana L1 fizična priključitev naprave), za katera pa v tabeli še nima ustrezne
vrstice. Pri tem predpostavlja, da bo ciljna naprav a priključn a na ena od teh vrat.
Verjetnost, da bi izvorne naprave na stikalu lokalnega pogosto naslavljale ciljne
naprave, ki jih v tem omrežju sploh ni (in zato niso zabeležene v tabeli MAC) , ni
velika. V okvirih Ethernet tipično prenašamo datagrame IP (poglavje 6.2) med
napravami v istem podomrežju (poglavje 6.1.1.2), ki so priključene v isto lokalno
omrežje . Mehanizem ARP (poglavje 6.2.2) v končnih napravah poskrbi, da te pri
komunikaciji s protokolom IP, te naprave tvorijo Ethernet okvire, ki so naslovljeni
na eno od dejanskih naprav (L2) v lokalnem omrežju – torej na napravo, ki je res
priključena na isto stikalo.
Pri broadcast naslavljanju v Ethernetu (poglavje 5.2.1) stikalo replicira sprejeti okvir
in pošlje kopij e na vsa aktivna vrata na stikalu.
Implementacije stika Ethernet se močno razlikujejo po velikosti in zmogljivosti
stika. Majhna pisarniška stikala imajo tipično 4 ali 8 vrat, ki so integrirana v en kos
56
## p81
5 Ethernet
opreme. Teh stikal ne upravljamo ali konfiguriramo , so enostavna in poceni . Večja
stikala imajo npr. 24 ali 48 vrat. Vrata so lahko integrirana v stikalo ali pa v obliki
malih vtičnih modulov (angl. Small Form -factor Pluggable , SPF ), ki omogočajo
večjo fleksibilnosti in postopno nadgradnjo stikala. Največja stikala niso enoviti kosi
opreme, temveč jih sestavljajo namenske rezine (angl. Slice), npr. rezine z vrati ter
rezina s stikalnim elementom. To dodatno podpre fleksibilnost in možnosti
nadgradnje omrežja.
57
## p82
6 Omrežja s protokolom IP
6 Omrežja s protokolom IP
P odatkovna plast (L2) komunikacijskega sistema zagotovi p odatkovn o povezav o
(angl. Data Link) med dvema točkama. Podatkovne povezave v omrežjih s
protokolom IP potrebujemo za priključevanje terminalov na omrežje in za
povezovanje omrežnih elementov med seboj.
 Dilema : v čem je razlika med podatkovno povezavo in npr. digitalnim
 komunikacijskim vodilom, ki (tudi) omogoča prenos med dvema točkama?
 Oboje je tesno povezano. Vodilo je komunikacijski sistem, podatkovna
 povezava pa storitev, ki jo ta sistem zagotavlja. Povezava opiše, kaj dobimo,
 sistem pa, kako to naredimo.
Digitalni komunikacijski kanal za podatkovno povezavo lahko zagotovimo na več
načinov in z različnimi tehnologijami. Pogosto za to uporabimo lokalno omrežje
Ethernet , zaradi njegove prilagodljivosti in enostavnosti. Pri uporabi brezžičnih
omrežij podatkovno povezavo dodatno odlikuje odsotnost ožičene priključitve
terminala. Podatkovno povezavo v mobilnih komunikacijskih sistemih zagotavlja
kompleksno in razvejano omrežje, ki ga upravlja mobilni operater. Značilnost
podatkovne povezave v takšnem omrežju je poleg brezžičnosti tudi mobilnost
terminala po vseh delih o mrežja, vključno z možnostjo gostovanja v omrežjih
drugih operaterjev. Pri tem omrežje skrbi, da je podatkovna povezava (kot storitev)
uporabnikovemu terminalu stalno zagotovljena. Podobno raznolikost srečamo pri
dostopovnih komunikacijskih sistemih kot so xDSL, DOCSIS ali različne inačice
 optičnih dostopovnih sistemov. V
 tem segmentu raznolikost (še
 Mobilnega telefona ne moremo vedno) vsaj deloma odraža v
 priključiti v optični vhod na Ethernet preteklosti zgrajena namenska
 vmesniku na strežniku. omrežja (npr. telefonsko ali kabelsko
 TV dostopovno omrežje) ter željo
 Lokalnega omrežja Ethernet v Evropi
 operaterjev omrežij, da svoje
 in nekje v Aziji ne moremo spojiti v
 pretekle investicije najbolje
 enoviti Ethernet LAN.
 izkoristijo.
58
## p83
6 Omrežja s protokolom IP
H eterogenost komunikacijskih tehnologij je za podatkovne povezave nujna ,
neobhodna in dobrodošla . Hkrati pa se odraža v dveh omejitvah, ki jih zgolj s
tehnologijami za podatkovne povezave, ne moremo premostiti:
 1. Naprave z raznolikimi tehnologijami na fizični (L1) in podatkovni (L2) plasti
 niso neposredno povezljive.
 2. Tehnologije na podatkovni plasti (L2) so fizično omejene na lokalni obseg.
Obe omejitvi odpravljajo komunikacijska omrežja z internetnim protokolom IP.
 Omrežje IP:
 1. zagotovi poenoteno storitev posredovanja podatkov prek heterogenih
 podatkovnih povezav,
 2. odpravi omejitve obsega lokalnih omrežij,
 3. omogoča porazdelitev upravljanja omrežja.
Omrežje IP ni še ena od možnosti za zagotavljanje podatkovnih povezav. Gre za
dodatno komunikacijsko plast – omrežn a plast (L3) – ki se razteza čez niz različnih
tehnologij in omrežij za podatkovne povezave (L2). Ker delovanje omrežne plasti v
internetnih sistemih temelji na spodaj ležečih podatkovnih povezavah, govorimo o
logičnem (angl. Logical) omrežju. Značilnosti takšnega logičnega omrežja sta, da je
po fizičnem obsegu praktično neomejeno in da končnim napravam prikrije
heterogenost uporabljenih podatkovnih povezav.
Slika 24 prikazuje to dvojno vpetost terminalov, ki komunicirajo prek IP. Na sliki so
trije terminali. Terminal A je mobilna naprava, priključena v omrežje 5G. Terminal B
je strežnik, priključen v omrežje Ethernet pri upravljalcu podatkovnega centra, kjer
se strežn ik nahaja. Terminalna naprava C pa je prenosnik, prek omrežja Wi -Fi
priključen na dostopovno točko v domače m brezžičn em omrežj u. Terminali A, B in
C uporabljajo različne fizične priključitve (L1) oz. podatkovne povezave (L2). Vsi pa
imajo urejeno tudi priključitev v logično omrežje IP.
Omrežje IP jim ne glede na tip podatkovne povezave omogoča enovito omrežno
storitev, to je posredovanje protokolnih podatkovnih enot IP (imenujejo se
datagrami) med logičnimi priključki v omrežje IP. Enovitost storitve posredovanja
kot jo zagotavlja omrežna plast (L3) z IP pomeni, da končne naprave prek
logičnega omrežja komunicirajo tako, da PDU -je naslavljajo na logične naslove
ciljnih končnih naprav. Posredovanje je za izvorno napravo popolnoma neodvisno
od vrste fizičn e podatkovn e povezav e (L2) , ki jo uporablja ciljn a naprav a.
Za pravilno delovanje takšnega komunikacijskega sistema, mora imeti končna
naprava delujočo priključitev v omrežje za podatkovno povezavo (L1 in L2) in tudi
ustrezno nastavljeno povezavo v logični plasti (L3).
59
## p84
6 Omrežja s protokolom IP
 Slika 24 : Logičn a in fizična priključitev naprave pri internetnih komunikacijah
Slika 24 ne prikazuje notranje ureditve omrežja IP oz. omrežnih elementov, ki ga
sestavljajo. Za razliko od končnih naprav, ki enovito storitev posredovanja zgolj
uporabljajo, omrežni elementi v omrežjih IP – usmerjevalniki (angl. Router) – to
storitev dejansko omogočajo . O storitvi posredovanja v omrežjih IP in ter o
dogajanju v notranjosti omrežja nekaj več v poglavju 6.2.
Zagot avljanje omrežne komunikacije s protokolom IP ima še dodatno pomembno
vlogo. Za zanesljivo delovanje in zagotavljanje moramo omrežja tudi upravljati.
Čeprav logična, je Internet največja inkarnacija komunikacijskega omrežja, kar jih
poznamo. Centralizirano upravljanje tako velikega sistema bi bilo zapleteno,
predvsem pa bi omejilo odprtost komunikacij v javnem Internetu , ki šteje med
glavne razloge za razmah njegove uporabe. Omrežn a plast s protokolom IP
omogoča tudi porazdelitev nalog (in dolžnosti) upravljanja posameznih delov tega
skupnega omrežja. Zato Internet ne potrebuje in nima centraliziranega upravljanja.
Ključni dejavni k za porazdelitev teh pristojnosti je možnost, da internetno omrežje
uredimo na podomrežja (angl. Subnet) – glej poglavje 6.1.1.3.
 Opredelimo tri pojme, ki so povezani, a se tudi ključno razlikujejo.
 ▪ Protokol IP , ki nastopa v inačicah 4 in 6, je ključni, ne pa edini protokol v
 internetnih omrežnih (L3) komunikacijah.
 ▪ Omrežna plast (L3) v internetnih sistemih za delovanje zahteva tudi
 nekatere druge protokole. Poleg IPv4 oz. IPv6 npr. še ICMP za nadzorna
 sporočila za kontrolo delovanja omrežne plasti ali ARP za mapiranje med
 naslovi IP in naslov i MAC za lokalno dostavo v Ethernet LAN.
 ▪ Internet je javna in največja postavitev komunikacijskega omrežja s
 protokolom IP. V tem primeru tolmačimo Internet v ožjem pomenu, kot
 komunikacijsko omrežje. Razumemo ga lahko tudi širše, v celotnem
 informacijskem in komunikacijskem obsegu. Takrat pod besedo Int ernet
 razumemo tudi aplikativni, uporabniški in celo njegov socialni vidik.
60
## p85
6 Omrežja s protokolom IP
6.1 Naslavljanje v internetnih omrežjih
Omrežje z internetnim protokolom IP omogoča posredovanje protokolnih
podatkovnih enot, imenovanih datagram, med izvornimi in ponornimi napravami.
Te naprave so v omrežju IP identificirane z naslovi IP. Naslovi IP so fiksne dolžine.
Pri protokolu IPv4 [13] je to 32 bitov, pri IPv6 [14] pa 128. Izvorni in ponorni naslov se
nahajata v glavi vsakega datagrama.
Pristop k naslavljanju v IP je podrobneje predstavljen v poglavju 6.1.1, osnovni
mehanizmi za posredovanje datagramov in usmerjanje pa v 6.2.
 Protokol IP nastopa v inačicah v4 in v6. Obe sta standardizirani pri IETF – RFC
 791 in RFC 8200. Obe inačici sta tudi dobro podprti v aktualnih operacijskih
 sistemih terminalnih naprav in v usmerjevalnikih IP.
 Njuni vlogi v omrežjih s protokolom IP sta zelo podobni. Na razlike med njima
 bomo posebej opozorili, kjer bo to potrebno.
 Če ni zapisano drugače, se zgledi v tem gradivu nanašajo na inačico IPv4.
6.1.1 Naslovi in interpretacija naslovov IPv4
Identifikator omrežne povezave (L3) na napravi v omrežju IP je njen logični naslov
oz. naslov IP. V neki postavitvi omrežja s protokolom IP (npr. Internet) so naprave
poimenovane z unikatnimi naslovi. Za pravilno številčenje naprav morajo poskrbeti
adminis tratorji omrežja in naprav.
 Pripreslikavi iz desetiške notacije v binarno, vrednost posameznega okteta
 vedno zapišemo z 8 biti, tako da morebitne manjkajoče začetne vrednosti v
 oktetu napolnimo z 0.
 Vrednost .14 (DEC) sicer preslikamo v 1110 (BIN), a jo zapišemo kot 00001110.
 Tako zagotovimo fiksno dolžino naslova 32 bitov.
6.1.1.1 Oblika naslova IP
Naslov IPv 4 je 32 bitna binarna številka, dolžina naslova je fiksna. V tej obliki je IP
naslov zapisan v glavi IP datagrama. Za bolj priročno delo (npr. konfiguriranje) pa
naslove pogosto zapisujemo v t.i. desetiškem zapisu oz. desetiški notaciji. Gre za
obliko, kjer vsakega od 4 oktetov bitov, ki sestavljajo naslov IP, iz binarne vrednosti
pretvorimo v desetiško. Štiri tako določene desetiške vrednosti zapišemo z ločilno
piko med njimi. Slika 25 prikazuje primer binarne vrednosti naslova IP ter
pripadajoči desetiški zapis.
61
## p86
6 Omrežja s protokolom IP
 Binarni zapis 28:
 11000000 10101000 00000001 00000001
 Desetiški zapis:
 192.168.1.1
 Slika 25: Zapisi naslova IP v4
6.1.1.2 Pomen naslova IP
Pomensko naslov IP sestavljata dva podatka, naslov podomrežja (angl. Subnet
Address, Subnet ID, Net ID, Network Address, Network), v katerega je naprava
priključena in naslov naprave (angl. Host ID, Host) v tem podomrežju. Prvi del
naslova IP določa podomr ežje, preostali del pa napravo v podomrežju.
Slika 26 prikazuje primer takšne razdelave naslova IP. Binarna vsota vrednosti
naslova podomrežja in naslova naprave da vrednost celotnega naslova IP.
Za pravilno razumevanje pomena naslova IP zato potrebujemo še podatek, na
katerem mestu je ločnica med delom za naslov omrežja in naslov naprave. Ta
dodani podatek je maska podomrežja (angl. Ne twork Mask, Subnet Mask). Tudi
maska je 32 bitno število, ki ima na začetku neprekinjen niz enic in se konča z
neprekinjenim nizom ničel. Meja med enicami in ničlami v maski določa mejo med
omrežnim delom in delom za naslavljanje naprave. Tudi masko lahko z apišemo v
desetiški obliki (enak princip kot za naslove IP), lahko pa v t.i. notaciji /n. Število n
pri tem predstavlja število enic v maski. Vrednost maske 255.240.0.0 iz primera na
sliki bi lahko zapisali tudi kot /12. Katero obliko notacije uporabljamo določa
operacijski sistem oz. uporabniški vmesnik naprave, ki ji urejamo nastavitve IP.
 11111111 11110000 00000000 00000000
 Maska podomrežja 255.240.0.0
 11000000 10100000 00000000 00000000
 Naslov podomrežja 192.160.0.0
 Naslov naprave 0 .8.1.1 00000000 00001000 00000001 00000001
 11000000 10101111 11111111 11111111
 Naslov brodacast 192.175.255.255
 11000000 10100000 00000000 00000001
 Prvi IP v podomrežju 192.160.0.1
 11000000 10101111 11111111 11111110
 Zadnji IP v podomrežju 192.175.255.254
 Slika 26 : Interpretacija naslov a IP v4
28 Ločilni presledki med okteti bitov so dodani le za boljšo preglednost izpisa.
62
## p87
6 Omrežja s protokolom IP
S poznavanjem naslova IP in pripadajoče maske podomrežja , ki sta nujna
parametra za konfiguracijo logične povezave v omrežje IP, lahko z binarnimi
računskimi operacijami določimo ostale relevantne naslove, pomembne za
dotično podomrežje.
Naslov podomrežja – logična AND operacija med naslovom IP in masko – unikatno
opredeljuje podomrežje. Vse naprave v tem podomrežju imajo isti naslov
podomrežja.
Naslov broadcast – logična XOR operacija med naslovom IP in masko – hkrati
naslovi vse naprave v istem podomrežju. Gre za specifičen način naslavljanja, ki ne
določa unikatno ene same naprave, temveč vse, z istim naslovom podomrežja. Ta
način naslavljanja uporabimo takrat, ko ne poznamo naslova ponorne naprave,
vem pa, da je povezana v npr. isto podomrežje, kot izvorna naprava.
Prvi uporabni naslov v podomrežju – binarna vrednost za 1 večja od vrednosti
naslova podomrežja. Naslov podomrežja ima v IP poseben pomen, zato ga ne
moremo dodeliti posamezni napravi. Priključenim napravam lahko dodeljujemo
vse naslove med prvim in zadnjim uporabnim.
Zadnji uporabni naslov v podomrežju – binarna vrednost za 1 manjša od vrednosti
naslova broadcast v tem podomrežju. Naslov broadcast ima v IP poseben pomen,
zato ga ne moremo dodeliti posamezni napravi. Priključenim napravam lahko
dodeljujemo vse naslove med prvim in zadnjim uporabnim.
6.1.1.3 Podomrežja
Omrežje IP je razdeljeno v podomrežja zato, da lahko dele logičnega omrežja (L3)
zgradimo nad različnimi lokalnimi omrežji oz. podatkovnimi povezavami (L2).
Podomrežja v celoto spajajo usmerjevalniki. Usmerjevalnik je priključen v najmanj
dve podomrežji. T ako lahko posreduje datagrame me d njima.
 ▪ Pri umeščanju dve h napravi v isto podomrežje IPmorata biti obe priključeni
 v isto lokalno oz. fizično (L1 -L2) omrežje. Med njima mora biti možna
 vzpostavitev neposrednega L2 podatkovnega kanala. Hkrati pa morata biti
 omrežna dela njunih naslovov IP enaka. Med dvema napravama v istem
 podomrežju je možna lokalna dostava (poglavje 6.2.4 ) datagramov, za
 posredovanje med njima ne potrebujemo usmerjevalnika.
 ▪ Če napravi nista priključeni v isto lokalno omrežje, mora vsaka pripada ti tudi
 različnemu logičnemu podomrežju, njuna L3 omrežna naslova bosta
 različna. Med tema napravama je zato možna le oddaljena dostava
 datagramov (poglavje 6.2.4 ), pri posredovanju pa sodeluje vsaj en
 usmerjevalnik.
 ▪ Dve napravi sta lahko priključeni v isto lokalno oz. fizično (L1 -L2) omrežje,
 vendar pa vsako umestimo v različno logično podomrežje. Ne glede na
 neposredni podatkovni kanal, lokalna dostava med njima ni mogoča. Za
 prehod iz enega v drugo podomrežje na L3 tudi v tem primeru potrebujemo
 usmerjevalnik.
Delitev na podomrežja omogoča tudi to, da naloge upravljanja celotnega omrežja,
porazdelimo med različne akterje in upravljanje tako decentraliziramo.
63
## p88
6 Omrežja s protokolom IP
6.1.1.4 Število naprav v podomrežju
Priključenim napravam lahko dodeljujemo vse naslove med prvim in zadnjim
uporabnim. Število teh naslovov določa Število naprav = 232-n-2
 Enačba 9. Vrednost n je dolžina enic v maski podomrežja, 32 -n število
preostalih mest (ki določajo napravo v podomrežju). Ker so naslovi binarni, je število
različnih možnosti potenca števila 2. Tej vrednosti moramo odšteti dva posebna
naslova v naboru teh kombina cij – naslov podomrežja in broadcast, ker imata
poseben pomen in ju napravam ne moremo dodeliti.
 Š𝑡𝑒𝑣𝑖𝑙𝑜 𝑛𝑎𝑝𝑟𝑎𝑣 = 232−𝑛 − 2 Enačba 9
S spreminjanem velikosti maske neposredno določamo, koliko naprav lahko
priključimo v posamezno podomrežje.
6.1.1.5 Naslavljanje z razredi in brezrazredno naslavljanje
V preteklosti se je za interpretacijo naslova IP in ločevanje med naslovom
podomrežja in naprave uporabljal tudi pristop, ki maske ni zahteval. Tam so bili
naslovi IP razdeljeni v razrede (angl. Classful IP Addressing ). Razred naslova so
 določali začetni biti v IP naslovu,
 izbrani razred pa razmejitev v IP
 Naslavljanje z razredi je zaradi naslovu. Razred A ustreza vrednosti
 neprilagodljivosti pri načrtovanju maske /8, razred B /16 in razred C /24.
 omrežij IP v praksi opuščeno. Še
 Naslavljanje z razredi je zaradi
 vedno pa v strokovni latovščini
 neprilagodljivosti pri načrtovanju in
 srečamo ta poimenovanja. Izraz
 usmerjanju v omrežjih IP v praksi
 »Klasa C« pomeni blok 256 naslovov
 nad omeščeno z brezrazrednim
 IP, torej naslove, z masko n=24.
 usmerjanjem (angl. Classless Inter -
 Domain Routing , CIDR ), ki zahteva
 rabo maske podomrežja .
6.1.1.6 Naslovi za posebne namene
Naslavljanje v Internetu poleg naslovov IP naprav in naslovov omrežij določa tudi
nekatere naslove za posebne namene. Ti naslovi imajo sicer isto obliko kot navadni
naslovi IP, podpora posebnim namenom je torej dobra praksa in ne tehnična
posebnost teh naslovov. Nabore naslovov za posebne namene je določila IANA [15]
oz. jih opredeljuje ta RFC 6890 [16] in 5771 [17].
6.1.1.7 Naslovi multicast
Naslovom tipa multicast [17] pripada blok v IPv4 naslovnem prostoru 224.0.0.0/4 .
Za razliko od naslavljanja broadcast, kjer so naprave vedno v broa dcast skupini
svojega podomrežja, naslov multicast opredeljuje skupino naprav, ki se želijo
priključiti skupinskemu naslavljanju. Takšno naslavljanje je smiselno, ko skupini
naprave posredujemo datagrame z isto vsebino. Primer takšne rabe distribucija
vsebi na za internetno televizijo, kjer naprave v isti skupini prejemajo isto vsebino.
Prednost rabe multicasta je, da razbremeni omrežje, ker iste vsebine ne replicira v
ločene datagrame za vsako napravo, temveč za vse posreduje le po en datagram.
Muticast se l ahko uporabi npr. tudi za časovno usklajevanje prek omrežja s
protokolom NTP (angl. Network Time Protocol).
64
## p89
6 Omrežja s protokolom IP
6.1.1.8 Lokalna zanka
Naslovi v bloku 127.0.0.0/8 [16] so namenjeni lokalnim zankam (angl. Local Loop,
Local Loop Interface , Loopback ). Gre za naslove IP v končni napravi, ki jih ne
dodeljujemo pravim vmesnikom za podatkovne povezave (L2), npr. Ethernet ali Wi -
Fi . Namesto tega operacijski sistem naprave zagotovi navidezno podatkovno
povezavo, ki vse prejete podatke enostavno prepošlje nazaj. Logično priključitev v
IP lahko tako uporabimo tudi v napravi, ki sploh nima delujočih fizičnih vmesnikov
za podatkovne povezave. Uporabimo jo lahko tudi za interno komunikacijo med
procesi v končni napravi, kjer komunikacija temelji na protokolu I P, datagramov pa
ne posredujemo ven iz naprave (varnost, razbremenjevanje omrežja).
 Slika 27: Fizični podatkovni vmesnik in lokalna zanka v končni napravi
Slika 27 prikazuje tipičen primer naprave, ki je prek fizičnega podatkovnega
vmesnika priključena na omrežje Wi -Fi , hkrati pa ima tudi lokalno zanko (LO), ki
navidezno opravlja funkcije podatkovnega vmesnika. Naprava je z navadnim
naslovom IP (IP1) identificirana v podomrežju, ki je dostopno prek vmesnika Wi -Fi ,
z drugimi naslovi(IP2 so lahko vsi oz. katerikoli iz 127.0.0.0/8) pa pri interni
komunikaciji prek lokalne zanke.
6.1.1.9 Zasebni (in javni) naslovi IP
Med posebne naslove IP [16] spadajo tudi zasebni (angl. Private) naslovi IP. Zanje so
določeni trije bloki naslovov:
 ▪ 10.0.0.0/8
 ▪ 172.16.0.0/12
 ▪ 192.168.0.0/16
Zasebne naslove IP lahko dodeljujemo končnim napravam, z obliko in pomenom
naslova, ki ju podajata poglavji 6.1.1.1in 6.1.1.2. Posebnost zasebnih naslovov je, da
njihovo posredovanje v (javnem) Internetu ni podprto. Omrežn a plast v Internetu
morebitne zasebno naslovljene datagrame ignorira.
Zasebne naslove zato uporabimo, ko želimo postaviti zasebno omrežje s
protokolom IP, npr. domače ali korporacijsko omrežje. Takšno omrežje je ločeno od
javnega dela Interneta, kar deloma pripomore k zagotavljanju komunikacijske
varnosti v lokalnem omrežju, predvsem pa olajša dodeljevanje naslovov IP
napravam. Napravam v zasebnem omrežju nato omogočimo dostop do javnega
Interneta s posebno omrežno napravo, ki preslikava zasebne naslove v javne –
poglavje 6.2.5 – ter posreduje datagrame med zasebnim in javni delom omrežja.
65
## p90
6 Omrežja s protokolom IP
Ker zasebno naslavljane ni vidno v javnem internetu, lahko iste zasebne naslove
uporabimo v več zasebnih omrežjih. Celotno zasebno omrežje se v javnem
internetu kaže z enim samim javim naslovom IP, število zasebnih naslovov IP v
zasebnem omrežju pa je lahk o bistveno večje. To pripomore premoščanju težav z
omejenim 29 naslovnim prostorom v javnem internetu.
6.1.1.10 Naslavljanje v IPv6
Pomembna sprememba inačice v6 internetnega protokola je spremenjena oblika
naslovov IP, ki so dolgi 128 bitov. V IPv6 z aradi bistveno večjega naslovnega prostora
omejitve glede števila javnih naslov praktično odpadejo, s tem pa tudi potreba po
zasebnem naslavljanju in uporabi NAT .
Naslov zapisujemo kot 8 sklopov (angl. Segment) po 16 bitov. Sklope zapišemo kot
njihove (štirimestne ) šestnajstiške vrednosti in jih ločimo z dvopičji.
 Binarni zapis 30 :
0010000000000001.0000110110111000.0000000000000000.0000000001000010.
 0000000000000000.1000101000101110.0000001101110000.0111001100110100
 Šestnajstiški zapis:
 2001:0db8:0000:0042:0000:8a2e:0370:7334
 Strnjeni šestnajstiški zapis:
 2001:db8::42:0:8a2e:370:7334
 Slika 28 : Zapisi naslova IPv6
Za bolj strnjen zapis so določena tudi pravila za okrajšave :
 ▪ začetne ničle v zapisu segmenta lahko izpustimo, :0db8: zapišemo kot :db8:,
 ▪ niz štirih ničel v sklopu :0000: lahko zapišemo kot :0: ,
 ▪ zaporedne ničelne segmente, sicer zapisane kot npr. :0:0:0:, lahko zapišemo
 tudi z enim samim ::. To okrajšavo lahko pri zapisu naslova uporabimo le
 enkrat,
 ▪ začetni ali zaključni niz ničelnih segmentov lahko pri zapisu izpustimo.
Pomensko se naslov IPv6 de li na predpono (angl. Prefix) ter na identifikator
vmesnika oz. naslov (angl. Interface ID). Predpona ima podobno vlogo kot maska
pri naslavljanju v IPv4, je spremenljive dolžine (zapišemo jo s t.i. CIDR notacijo, /n)
in določa (pod)omrežje, v katero je na prava priključena. Predpono uporabljamo
tudi pri usmerjanju prometa prek omrežja IP.
IPv6 uvaja več tipov naslovov: unicast (enolični naslov posamezne naprave),
multicast (skupina naprav), in anycast (ena oz. katerakoli naprava iz skupine
naprav). V IPv6 multicast nadomešča tudi broadcast, ker je bolj učinkovit in tvori
29 Omejitve veljajo zgolj pri rabi protokola IPv4. Zaradi bistveno večjega naslovnega
prostora v IPv6 omejitve glede števila javnih naslov praktično odpadejo, s tem pa
tudi potreba po zasebnem naslavljanju.
30 Ločilni pike med sklopi bitov so dodane le za boljšo preglednost izpisa.
66
## p91
6 Omrežja s protokolom IP
manj nepotrebnega prometa. Pri naslavljanju anycast je datagram posredovan le
na eno (najbližjo) od naprav z istim naslovom. Na ta način lahko naslavljamo npr.
strežnike DNS, da se zahteva posreduje najbližjemu iz nabora več strežnikov.
Omrežje s protokolom IPv6 omogoča z mehanizmom SLAAC ( angl. Stateless
Address Autoconfiguration), samonastavit ev (angl. Autoconfiguration) naslova na
napravi brez rabe strežnika DHCP, zgolj s podporo usmerjevalnika v lokalnem
omrežju. Tak način je primeren za enostavnejša, npr. domača omrežja.
Č e želimo centralizirano upravljanje dinamičnih konfiguracij naslovov IP , npr. za
zahtevnejša korporacijska omrežja , lahko naslavljanje na napravah urejamo tudi s
strežnikom za DHCPv6.
6.1.2 Konfiguracija omrežne povezave
Tematiko naslavljanja v omrežjih s protokolom IP lahko na kratko povzamemo s
trem i nujnimi konfiguracijskimi parametri vsake priključitve končne naprave v
logično omrežje IP:
 ▪ naslov IP naprave,
 ▪ maska podomrežja,
 ▪ privzeti prehod (angl. Default Gateway).
Prva dva parametra sta pojasnjena v poglavju 6.1.1.2. Parameter privzeti prehod pa
podaja naslov IP omrežje naprave v istem podomrežju (ista omrežna naslova), ki
posreduje datagrame med lokalnim in oddaljenimi podomrežj i. Privzeti prehod
končne naprave v podomrežju uporabijo vedno, ko potrebujejo posredovanje
datagramov izven lastnega podomrežja. Razlike med lokalno in oddaljeno dostavo
datagramov so podrobneje predstavljene v poglavju 6.2.4 .
Parametre posamezno končno napravo določi upravitelj (pod)omrežja, v napravo
jih lahko vnesemo statično oz. ročno, v nastavitvah omrežnih povezav.
Naslavljanje v podomrežju pa lahko uredimo tudi s protokolom za dinamičn o
konfiguracijo naprav (angl. Dynamic Host Configuration Protocol) [18]. Dinamično
dodeljevanje nastavitev zahteva strežnik DHCP v lokalnem podomrežju. Upravitelj
omrežja na strežniku nastavi, kateri naslovi IP in drugi parametri se dinamično
dodeljujejo napravam. Med zagonom operacijskega sistema naprave v lokalnem
omrežju oz . pri dinamični inicializaciji omrežnih povezav, terminalna naprava s
poizvedbami DHCP najprej sestavi spisek (potrebujemo vsaj enega) vseh DCHP
strežnikov v podomrežju, nato pa na izbrani strežnik naslovi še zahtevo po dodelitvi
nastavitev IP. V odgovoru s strežnika DHCP prejme vsaj vse tri nujne
konfiguracijske parametre.
Z DHCP lahko poleg nujnih, na napravi izvajamo tudi dodatne nastavitve, npr.
določitev strežnikov DNS ali podporo za nalaganje predzagonskih datotek (angl.
Pre -Boot) – npr. slike (angl. Image) operacijskega sistema - na napravo.
Omrežna komunikacija priključene naprave je nato enaka, ne glede na statični ali
dinamični način konfiguracije.
67
## p92
6 Omrežja s protokolom IP
6.2 Posredovanje in usmerjanje v internetnih omrežjih
Omrežja s protokolom IP so paketno naravnana, zato tudi za njih veljajo temeljne
značilnosti paketnega posredovanja in usmerjanja (poglavje 3.1.2.3).
Protokolna podatkovna enota v omrežjih IP je datagram (poglavje 6.2.1). Izvorni in
ponorni naslovi ter druge kontrolne informacije v glavi datagrama omogočajo
omrežnim elementom ustrezne posredovalne odločitve za vsak datagram, ki se
posreduje prek omrežja. Posredovanje v omrežjih s protokolom IP deluje po načelu
najboljših zmožnosti (angl. Best Effort) . To pomeni, da omrežje ne zagotavlja
zanesljivosti pri posredovanju, vključno z odpravo izgub, zagotavljanjem vrstnega
reda ali obvladovanja zakasnitev pri posredovanju.
Posredovanje v omrežjih IP je proces, v katerem datagram IP iz izvorne naprave
pripotuje v ponorno napravo. Z vidika končnih naprav in komunikacije s
protokolom IP v omrežni plasti (L3) se sicer zdi, da si izvorna in ponorna naprava
datagram izmenjata enos tavno tako, da izvorna oblikuje ustrezno glavo in jih doda
vsebino za prenos, omrežje pa ga dostavi na cilj. (Navidezna) enostavnost
komunikacije za končne naprave je temeljni namen komunikacije v logičnem
omrežju s protokolom IP. Dejansko izvajanje posred ovanja v omrežju je seveda bolj
zapleteno, a je ta kompleksnost končnim napravam prikrita.
Poleg posredovanja datagramov, protokol IP zagotavlja tudi fragmentacijo in
defragmentacijo datagramov, če tehnologije podatkovne plasti (L2) ne omogočajo
prenosa celotnega datagrama v enem kosu (poglavje 6.2.3).
D atagram pri potovanju prek omrežja prepotuje niz digitalnih komunikacijskih
kanalov tako, da ga umeščamo v protokolne podatkovne enote na podatkovni
ravni (L2) in jih v fizični ravni (L1) prenašamo prek posameznega kanala. Mehanizem
lokalne dostave datagrama prek L1 -L2 je predstavljen v poglavju 6.2.4 .
Digitalne kanale, ki so lahko izvedeni z različnimi tehnologijami, v omrežje spajajo
omrežni elementi - usmerjevalniki. Topologija velikega javnega omrežja kot je
Internet se spreminja. Razlogi za to so različni, npr. širit ev omrežja, povečevanj e
zmogljivosti in zanesljivosti delovanja , a tudi napak e v delovanj u ali odpovedi
določenih komunikacijskih kanalov ali omrežnih naprav. Usmerjanje v omrežjih IP
(poglavje 6.2.6 ) poskrbi, da posredovanje med izvorom in ponorom deluje tudi ob
takšnih spremembah topologije in da hkrati razpoložljive komunikacijske kanale v
omrežju uporabimo učinkovito in tako večamo zmogljivosti posredovanja prek
omrežja. V omrežju lahko funkcije usmerjanja dopolnjujemo s preslikavo omrežnih
naslovov (angl. Network Address Translation, NAT) . NAT - poglavje 6.2.5 – zelo
pogosto srečamo pri rabi protokola IPv4 in povezovanju notranjega zasebnega
(6.1.1.9) omrežja z zunanjim javnim.
68
## p93
6 Omrežja s protokolom IP
6.2.1 Okvir IP
Protokolna podatkovna enota protokola IPv4 je opredeljen a v istem dokumentu
[13] kot ostale temeljne lastnosti delovanja protokola. Dolžina glave je tipično 31 20
B .
D olžina vsebine datagrama je spremenljiva, skupna dolžina datagrama pa ne sme
presegati 65535 B. Ker datagrame gnezdimo (poglavje 6.2.2) v PDU -je na
podatkovni plasti (L2) njihovo dejansko velikost pogojuje tudi L2. Pri npr.
posredovanju datagrama prek lokalnega omrežja Ethernet, kjer je vsebina
podatkovnega okvira omejena na 1500 B, bo tudi velikost datagramov omejena na
1500 B ali manj. Dodatno lahko maksimalno velikost datagrama omeji tudi sama
končna naprava.
Polja v glavi so določena glede na bitno pozicijo od začetka glave. Glavo datagrama
IP sestavljata izvorni in ponorni naslov IP . Prvi bit v glavi ima pozicijo 0, npr. izvorni
naslov se nahaja na pozicijah od 96 do 127. Podrobnosti sestave glave datagrama
za nas niso nujno potrebne za naše razumevanje omrežnih komunikacij s
protokolom IP. Kot zanimivost omenim, da glavo sestavljajo tudi polje z inačico
protokola IP, kontrolna vsota glave in skupna dolžina datagrama, življenjski čas
datagrama (angl. Total Time to Live, TTL), kategorija oz. tip storitve 32, ki bi jo pri
posredovanju od omrežja želeli , fragmentacijski odmik in oznaka protokola v
transportni plasti (L4), ki je zagotovila vsebino datagrama. Nekatera od teh polji
bomo omenili pri razlagi delovanja omrežne plasti za internetne komunikacije
(poglavje 0 ), pri gnezdenju datagramov (poglavje 6.2.2) ter njihovi segmentaciji in
ponovnem sestavljanju (poglavje 6.2.3).
6.2.2 Gnezdenje datagramov
Gnezdenje oz. enkapsulacija (angl. Encapsulation) je mehanizem v plastovitih
komunikacijskih sistemih (poglavje 2.5.2) za vertikalno povezovanje (spajanje,
stikanje) komunikacijskih protokolov na različnih plasteh. Nižje ležeča plast
zagotavlja komunikacijsko storitev višje ležeči plasti. Višje ležeča plast to
komunikacijsko storitev uporabi tako, da svoj PDU vgradi oz. ugnezdi v PDU nižje
ležeče plasti.
31 Pri rabi dodatnih opcijskih polj v glavi je lahko večja, vedno pa je zaokrožena na 4
B. Raba opcijskih polj je sicer redka.
32 S tipom storitve lahko tudi pri posredovanju z IP ločujemo promet in storitev
posredovanja prilagajamo kategorijam (npr. nižje latence pri posredovanju, manjša
verjetnost izgube datagramov). Tak način podpore kvaliteti storitev je mogoč v t.i.
upravljanih omrežjih (angl. Managed Network), kjer so vsi omrežni elementi tega
pod nadzorom enega upravitelja. Primeri upravljanih omrežij so korporacijska in
operaterska omrežja. Javno omrežje internet nima enovitega upravljanja, zato
prilagajanje kategorijam prome ta tam ni udejanjeno.
69
## p94
6 Omrežja s protokolom IP
 Slika 29 : Enkapsulacija aplikacijskega zahtevka za lokalno dostavo , npr. DNS
 strežniku v lokalnem omrežju
Na podoben način poteka tudi enkapsulacija med višje ležečimi plastmi. Slika 29
prikazuje aplikacijsko sporočilo (L5), npr. celoten zahtevek odjemalca za strežnik
DNS, ki se enkapsulira kot vsebina v sporočilo UDP (L4). Sporočilo UDP se opremi z
ustrezno glavo UDP. Glava in vsebina sporočila UDP pri enkapsulaciji v datagram
IP postaneta njegova vsebina, dodamo pa ustrezno glavo datagrama IP.
V tem primeru Ethernet zagotavlja storitev lokalnega posredovanja okvirov (L2)
med napravami v istem fizičnem lokalnem omrežju, vključno z fizičnim prenosom
signalov (L1). Ker smo na tem omrežju Ethernet uredili tudi logično omrežje s
protokolom IP (L3), p otem datagram IP drugi napravi prek Etherneta posredujemo
tako, da ga vgradimo v ustrezen Ethernet okvir (L2). Celotni datagram, njegova
glava in vsebina, postaneta vsebina okvira Ethernet. Ob vgradnji pa tvorimo tudi
ustrezno glavo in rep Ethernet okvira. Tak okvir lahko nato omrežje Ethernet
posreduje ciljni Ethernet napravi v lokalnem omrežju (oz. njegovi podatkovni
povezavi) tako, da fizično prenaša vse bite glave, vsebine in repa po fizični prenosni
poti.
 Slika 30 : Vgnezdene protokolne podatkovne enote v modelu TCP/IP
Postopek gnezdenja zagotovi podporo delovanju komunikacijskih protokolov v
vseh plasteh naprave, ker v vsakem koraku gnezdenja doda ja (ne pa nadomešča
prejšnjih) kontrolne informacije v ustrezno oblikovane glave na posamezni plasti .
Gnezdenje poteka vertikalno med plastmi v isti naprava in sicer do vključno
podatkovne plasti (L2). Slika 30 prikazuje celotno vgnezdeno strukturo na plasti L2.
Ta struktura se nato fizično prenese iz izvorne na ponorno napravo.
Na ponorni napravi poteka inverzni postopek. Potek ko naprava sprejme vse bite
vgnezdene strukture, prične z dekapsulacijo. Iz sprejetega okvira Ethernet izlušči
datagram IP in s podatki v glavi datagrama nad njim izvede operacije, ki jih
70
## p95
6 Omrežja s protokolom IP
narekuje delovanje omrežne plasti, npr. preveri kontrolno vsoto in s tem pravilnost
glave ali pa zavrže datagram, ker njegov izvorni naslov spada v seznam
prepovedanih. Iz datagrama nato izlušči sporočilo UDP, iz njega pa zahtevo DNS, ki
jo preda strežniškemu procesu na ciljni napravi.
Z vertikalno enkapsulacijo na oddajni stran in vertikalno dekapsulacijo na
sprejemni, dosežemo navidezno horizontalno komunikacijo med aplikacijskima
procesoma (L5) na dveh napravah na različni priključitvah v omrežje IP.
6.2.3 Segmentacija in ponovno sestavljanje datagramov
Dolžina vsebine datagrama je spremenljiva, skupna dolžina datagrama pa ne sme
presegati 65535 B. Ker datagrame gnezdimo (poglavje 6.2.2) v PDU -je na
podatkovni plasti (L2) njihovo dejansko velikost pogojuje tudi L2. Pri npr.
posredovanju datagrama prek lokalnega omrežja Ethernet, kjer je vsebina
podatkovnega okvira omejena na 1500 B, bo tudi velikost datagramov omejena na
1500 B ali manj. Dodatno lahko maksimalno velikost datagrama omeji tudi sama
terminalna naprava.
Izvorna naprava načeloma določi takšno maksimalno velikost datagrama, ki jo je
tudi ponorna naprava sposobna sprejeti. Če med posredovanjem v omrežju
datagrama potuje po komunikacijski povezavi, ki omogoča le manjše od
nastavljene izhodiščne vrednosti, pro tokol IP izvede segmentacijo (angl.
Segmentation). V segmentaciji prevelik datagram razstavi na dva ali več manjših,
da gre za segmente in ne celotni izhodiščni datagram pa označi tudi v glavi
datagrama.
Sprejemna stran segmente ponovno sestavi v izhodiščni datagram (angl.
Reassembly).
6.2.4 Lokalna in oddaljena dostava
Pri posredovanju datagramov med izvorno in ponorno napravo ločimo dva načina
dostave . Lokalna dostava deluje med napravami v istem podomrežju, oddaljena
dostava pa med napravami v različnih podomrežjih (glej poglavje 6.1.1.3).
Pri lokalni dostavi sta obe napravi povezani v isto lokalno (L2) omrežje, hkrati pa
umeščeni tudi v isto logično podomrežje (L3). Lokalna dostava deluje tako, da
izvorna naprav ugnezdi datagram v okvir lokalnega omrežja (glej poglavje 6.2.2),
lokalno omrežje pa ta okvir fizično dostavi ponorni napravi. Ponorna naprava izvede
dekapsulacijo in iz sprejetega okvira izlušči posredovani datagram.
Pri oddaljeni dostavi sta izvorna in ponorna naprava v različnih podomrežjih,
praviloma med njima tudi nimamo neposredne podatkovne povezave. Pri
oddaljeni dostavi pri posredovanju med njima zato sodelujejo usmerjevalniki.
Izvorna naprava mora za oddaljeno dostavo poznati naslov privzetega
usmerjevalnika oz. prehoda (angl. Default Gateway) v njenem podomrežju. Ta
usmerjevalnik mora imeti torej isti naslov podomrežja in mora biti priključen v isto
lokalno (L2) omrežje kot izv orna naprava. Za oddaljene ponorne naprave zato
izvorna naprave datagram dostavi privzetemu prehodu (med njima je lokalna
71
## p96
6 Omrežja s protokolom IP
dostava mogoča), privzeti usmerjevalnik pa potem poskrbi za posredovanje proti
ponorni napravi.
Naslov IP privzetega prehoda je zato poleg naslova IP in maske podomrežja nujen
konfiguracijski parameter vsake omrežne priključitve v IP, če želimo napravi
omogočiti tudi komunikacijo izven lokalnega omrežja. Naslov privzetega prehoda
na napravi nastavimo ročno ali pa ga pridobimo z mehanizmom DHCP (glej
poglavje 6.1.2). V domačih omrežjih funkcijo privzetega prehoda opravlja »domači
usmerjevalnik« z mehanizmom NAT. V poslovnih in korporacijskih omrežjih pa to
funkcijo izvajajo pravi in zmogljivi usmerjevalniki.
 Slika 31: Lokalna in oddaljena dostava
Slika 31 prikazuje vlogo lokalne in oddaljene dostave. V notranjem omrežju z
naslovom 192.168.1.0/24 sta dve končni napravi (A in B) ter prehod. Vse te tri naprave
imajo enak omrežni naslov, med njimi je mogoča lokalna dostava. Če želi npr.
naprava A posredovati datagram nap ravi B, stori to z lokalno dostavo in sicer tako,
da datagram enkapsulira v Ethernet okvir, ga prek lokalnega omrežja Ethernet
fizično dostavi naprava B, ki izvede dekapsulacijo. V lokalno dostavo med
napravama A in B prehod ni vpleten.
Naprava C se nahaja v podomrežju z različnim omrežnim naslovom, zato lokalna
dostava med napravo A (ali B) in napravo C ni mogoča. Dostava je v tem primeru
oddaljena, v lokalnem omrežju zanjo poskrbi prehod, ki na eni strani lokalno
komunicira z napravam A in B, na drugi pa je povezan v javno omrežje IP (naslov
212….).
Pri posredovanju prek javnega omrežja IP na poti med prehodom in ciljno napravo
C praviloma sodeluje niz usmerjevalnikov. Vendar morajo naprava v lokalnem
omrežju za oddaljeno dostavo poznati naslov oz. komunicirati le s svojim privzetim
prehodom.
72
## p97
6 Omrežja s protokolom IP
6.2.5 Preslikave omrežnih naslovov
Izvorni in ponorni naslov v glavah IP datagramov določi izvorna naprava, enako
velja tudi za izvorna in ponorna transportna vrata (poglavje 7.1.1). Internetno
omrežje glede teh naslovov praviloma deluje transparentno, kar pomeni, da pri
posredovanju prek omrežja oz. pri transportu med končnima napravama elementi
v omrežju teh naslovov ne spreminjajo.
Vendar pa v internetnih sistemih uporabljamo tudi mehanizme, ki od načela
transparentnosti odstopajo. To so mehanizmi za preslikave omrežnih naslovov
NAT. Uporaba NAT je v pri omrežjih s protokolom IPv4 celo zelo pogosta. Preslikava
naslovov deluje med napravami v notranjem omrežju ter zunanjimi, javnimi naslovi
IP v internetu.
Redkeje uporabljeni sta preslikavi tipa 1-1, kjer eni napravi z notranjim (praviloma
zasebnim) dodelimo en zunanji (praviloma javni ) naslov IP, oz. ali N -N, kje r vsaki od
N notranjih naprav dodelimo po enega od N zunanjih naslovov IP. N otranje
naprave pri tem obdržijo notranje naslove, NAT preslikava pa omogoča, da se v
javnem omrežju predstavljajo z javnimi naslovi. Na ta način naprave v notranjem
omrežju (in od javnega ločene npr. s požarno steno) naredimo dosegljive tudi iz
zunanjega omrežja.
Zelo pogosta pa je preslikava N -1, kjer N naprav v notranjem omrežju, preslikavamo
v en sam zunanji oz. javni naslov IP. Konfiguracija preslikav 1 -1 in N -N je enostavna,
saj moramo le označiti pare notranjih in zunanjih naslovov IP. Pri preslikavi N -1 pa
za enolično preslikavo poleg naslovov IP potrebujemo še dodatne informacije, ki
jih črpamo iz protokolnih podatkovnih enot transportn e plasti .
Preslikavo NAT izvajajo omrežne naprave. S preslikavo N -1 uspešno preslikavamo
notranja omrežja, npr. domače omrežje, na en sam javni naslov IP, prek katerega je
celotno domače omrežje priključeno v internet. Naprava, ki izvaja NAT , je tipično
kar domači usmerjevalnik 33 (angl. Home Router, Home Gateway, Modem), NAT pa
le ena od funkcij, ki jih opravlja.
Takšna preslikava učinkovito obide omejitve pri dodeljevanju javnih naslovov IPv4,
okrepi pa tudi varnost notranjega omrežja.
6.2.5.1 Delovanje NAT N -1
Interakcija v transportni seji se vedno začne v notranjem 34 omrežju, torej napravi za
napravo NAT. Sejo iniciira naprava v lokalnem omrežju (notranja naprava) in se
33 Čeprav ime nakazuje drugače, domači usmerjevalnik praviloma ne deluje kot
pravi usmerjevalnik (angl. Router), ker ne izvaja usmerjevalnih protokolov. Njegova
naloga pri posredovanju datagramov je izvedena kot NAT in ne kot usmerjanje, a
za razumevanje vlo ge NAT lahko pri poimenovanjih omenjene naprave zamižimo
na eno oko.
34 Notranje omrežje v tem kontekstu pogosto imenujemo kar zasebno (zaradi
pogoste uporabe zasebnega naslavljanja IP v notranjem omrežju) oz. lokalno
omrežje (kot podlaga zasebnega). Obe poimenovanji sicer nista popolnoma
ustrezni (notranje omrežje je lahko n pr. korporacijsko ali pa dostopovno omrežje
73
## p98
6 Omrežja s protokolom IP
terminira pa naprav a v zunanjem omrežju IP (zunanja naprava) . Na primer,
računalniku v domačem omrežju s spletnim brskalnikom zahteva vire na javnem
spletnem strežniku v internetu.
Temelj za preslikavo NAT je posredovalna tabela (oz. tabela NAT), ki jo naprava NAT
tvori dinamično, na podlagi glave in vsebine datagramov, ki tvorijo transportno
sejo, in jih naprava NAT preslikava med notranjim in zunanjim omrežjem:
 1. Ob vsak i novo začeti transportni seji doda v tabelo nov vnos, ki vključuje :
 ▪ naslov IP notranje naprave in transportna vrata, na katerih notranja
 naprava pošilja/ pričakuje podatke v transportni seji,
 ▪ javni naslov IP naprave NAT in transportna vrata, na katerih naprava
 NAT pošilja/ pričakuje podatke v tej transportni seji,
 ▪ naslov IP in transportna vrata zunanje naprave.
 2. Preslikava deluje tako, da naprava NAT v odhodnih datagramih (iz
 notranjosti v zunanjost) lokalni naslov notranje naprave nadomesti s svojim
 javnim naslovom IP, transportna vrata na notranji napravi pa s pripadajočimi
 vrati na napravi NAT za to sejo . Če so vrata ista, jih ne spreminja.
 3. V dohodnih datagramih (iz zunanjosti na napravo NAT), naprava NAT iz
 zapisov v posredovalni tabeli (naslov IP in vrata zunanje naprave ter vrata na
 NAT napravi) lahko določi, kateri notranji napravi so datagrami namenjeni in
 na katerih transportnih vratih jih notranja naprava pričakuje. Naprava NAT v
 dohodnem datagamu svoj javni naslov IP nadomesti s pripadajočim
 naslovom notranje naprave, transportna vrata na napravi NAT pa s
 pripadajočimi vrati na napravi notranji napravi.
Transportna vrata na notranji napravi in pripadajoča vrata na napravi NAT imajo
pogosto enako vrednost. V tem primeru naprava NAT spreminja le naslove IP,
transportnih vrat pa ne spreminja.
6.2.5.2 Dodatne prednosti in omejitve NAT
Poleg možnosti, da prek enega javnega naslova IP omogočimo dostop do
internetih storitev nizu naprav v zasebnem notranjem omrežju, omogoča
mehanizem NAT še nekatere druge dobrobiti oz. omejitve.
Z NAT pripomoremo k omrežni varnosti notranjega omrežja. Zaradi NAT je notranja
ureditev omrežja in naslavljanje v njem zunanjemu omrežju skrita oz. se mu
predstavlja le z eno samo priključitvijo v javno zunanje omrežje. Omrežno varnost
za celotno notranje omrežje lahko na napravi NAT dodatno ojačamo še z
naprednejšim nadzorom komunikacijskega prometa, npr. s požarn o steno.
N AT prinaša nekaj omejitev pri zmogljivostih posredovanja zaradi obdelave
datagramov v procesu NAT ter možnost, da napravi NAT zmanjka prostih
transportnih vrat na javnem priključku. O be možnosti sta bolj teoretični. V realnih
notranjih omrežjih se ob rabi NAT tem omejitvam v praksi ne približamo.
Če bi želeli v notranjem omrežju postaviti strežnik, ki bi bil dostopen v javne m
omrežju, NAT tega ne omogoča, saj njegovo delovanje zahteva, da transportne seje
vedno začnejo naprave v notranjem omrežju. Rešitev v tem primeru je ročna
mobilnega operaterja), a za razumevanje NAT lahko pri tem zamižimo še na drugo
oko.
74
## p99
6 Omrežja s protokolom IP
nastavitev preslikave vrat (angl. Port Forwar d ing, PF). N a napravi PF izberemo vrata
na priključitvi v javni internet ter jim dodelimo napravo v notranjem omrežju (IP) in
vrata na napravi, kamor posredujemo vse dohodne datagrame v transportni seji za
vrata, ki jih preslikavamo. S takšno ročno nastavitvijo nato n aprava PF izvede
preslikavo v datagramih na podoben način kot pri preslikavi NAT.
6.2.6 Usmerjanje
Za posredovanje datagramov med končnima napravam prek omrežja s
protokolom IP mora to omrežje ne glede fizično topologijo (L1 -L2) in logično
ureditev v podomrežja (L3) delovati enovito. Na enovitost lahko torej gledamo z
dveh vidikov:
 1. m ožnost prehajanja prek niza podatkovnih kanalov (L1-L2), lahko realiziranih
 z različnimi tehnologijami, kar omogoča fizični prenos enkapuliranih
 datagramov ,
 2. spajanje oz. možnost prehajanja med različnimi podomrežji, ki jih mora med
 izvorom in ponorom prepotovati datagram pri oddaljeni dostavi.
Oba vidika sta neločljiva in tesno povezana. Kot smo omenili uvodoma (poglavje 6),
uporaba komunikacijskega sistema s protokolom IP od končne naprava zahteva
tako ustrezno nastavljeno in delujočo podatkovno (L1 in L2) kot logično (L3)
priključitev . Enako mora tudi komunikacijsko omrežje s protokolom IP pravilno in
enovito delovati na vseh treh plasteh , zato usmerjevalniki udejanjajo oba zgornja
vidika hkrati.
Zagotavljanje enovitosti in zanesljivosti delovanja komunikacijskega omrežja s
protokolom IP upošteva nekatere ključne značilnosti internetnih komunikacij:
 ▪ med dvema priključitvama na omrežje s protokolom IP lahko obstaja več kot
 ena sama pot za posredovanje,
 ▪ topologija omrežja se lahko spreminja ,
 ▪ v omrežnih povezavah in omrežnih elementih lahko pride do okvar ,
 napačnih konfiguracij ali nepravilnosti v delovanju,
 ▪ javni internet deluje brez posamične centralne avtoritete oz. upravljavske
 entitete.
Omrežni elementi v omrežju IP zato potrebujejo mehanizme, ki jim v teh
spremenljivih okoliščinah omogočajo ustvarjanje konsistentne informacije o
trenutni dosegljivosti posameznih podomrežji v omrežju ter o razpoložljivosti in
značilnostih podatkovnih kana lov, ki proti tem podomrežje m vodijo. Vsak
usmerjevalnik sestavlja in obnavlja usmerjevalno tablo (angl. Routing Table). Ta bela
združuje informacije o neposredno (lokalno) dosegljivih podomrežjih - torej
podomrežjih , v katera je usmerjevalnik neposredno priključe n - in informacij e o
dosegljivosti oddaljenih podomrež ij.
Usmerjevalni protokoli so komunikacijski protokoli med usmerjevalniki, ki
omogočajo izmenjavo vsebine posredovalnih tabel in tako njihovo osveževanje oz.
spreminjanje. Uporabljamo več različnih usmerjevalnih protokolov , npr. RIP [19] in
OSPF [20] . Drugi (npr. BGP [21]) poleg osnovnih izmenjav usmerjevalnih informacij
pripomorejo tudi k uvajanju redundanč nih komunikacijskih poti za zanesljivost, k
75
## p100
6 Omrežja s protokolom IP
prometnemu inženiringu za enakomernejše obremenjevanje delov omrežja ali
zagotavljanju kvalitete storitev .
Na podlagi izmenjanih usmerjevalnih informacij usmerjevalnik določi trenutno
najbolj učinkovito (kriteriji za učinkovitost so lahko različni) pot za posredovanje do
določenega podomrežja. Za vsak datagram, ki ga usmerjevalnik posreduje, le -ta
ugotovi omrežni naslov ciljne naprave, t.j. podomrežje, v katerem se ciljna naprava
nahaj a, in z usmerjevalno tabelo določi ustrezen izhodni podatkovni kanal, v
katerega datagram nato posreduje. Nova posredovalna odločitev se ponovi v
vsakem usmerjevalniku na poti med izvorom in ponorom.
6.3 Omrežn a plast za internetne komunikacije
Posredovanje s protokolom IP je del omrežne plasti
internetnih komunikacijskih sistemov. Pri tem protokol IP L3 ≠ (samo) IP
v inačici 4 ali 6 ni edini protokol v omrežni plasti (L3).
Dodatni protokoli v tej plasti zagotavljajo nekatere nujne ali
pa dopolnjujoče funkcije omrežne plasti.
 Slika 32: Protokoli omrežne plasti v internetnih sistemih
6.3.1 Protokol IP v omrežn i plasti
Naloge protokola IP (ne glede na inačic o) v omrežni plasti so podrobno
predstavljene v poglavjih 6.1 in 6.2 ter vključujejo naslavljanje omrežnih priključitev
v logično omrežje, formiranje datagrama in njegovo posredovanje prek omrežja IP,
vključno s segmentacijo in ponovno sestavo datagramov.
76
## p101
6 Omrežja s protokolom IP
6.3.2 Mapiranje med naslovi omrežne in podatkovne plasti z
 ARP
Protokol za ločevanje naslovov (angl. Address Resolution Protocol, ARP) je
bistvenega pomena za delovanje komunikacij s protokolom IP. Čeprav rešuje na
videz majhno podrobnost, je nujno potreben.
Pri gnezdenju datagrama v okvir Ethernet (poglavje 6.2.2) za lokalno dostavo
(poglavje 6.2.4 ) izvorna naprava pozna lastni naslov IP in lastni MAC ter naslov IP
ciljne naprave (ker ga je npr. določila aplikacija ali izbral uporabnik internetne
komunikacije). Ne pozna pa MAC naslova ciljne naprave, ker so naslovi MAC
identifikatorji fizičnih vmesnikov naprav, vezani na trenutno uporabljeni fizični
vmesnik ciljne naprave. Brez ARP lokalna dostava (poglavje 6.2.4 ) datagramov ne
bi mogla delovati . Brez njega izvorna naprava ne pozna naslova MAC , ki pripada
ciljni napravi z znanim naslovom IP.
Vsaka naprava, priključena v omrežje Ethernet za komunikacijo s protokolom IP,
dinamično gradi svojo tabelo ARP. Zapisi v njej povezujejo naslove MAC in IP ciljnih
naprav v lokalnem omrežju.
 ▪ Če v tabeli ARP obstaja zapis za izbrani ciljni naslov IP, naprava iskano
 vrednost MAC prebere iz tabele.
 ▪ Če zapisa v tabeli še ni, p rotokol ARP omogoči poizvedbo o neznanem
 naslovu MAC naprave z znanim naslovom IP v istem logičnem podomrežju,
 priključene v isto lokalno omrežje.
 ▶ Ločevanje naslovov v prvem koraku uporabi broadcast naslavljanje v
 Ethernetu in datagram dostavi vsem lokalno priključenim naprava m,
 vključno z iskano napravo. Ostale naprave datagram ignorirajo, ker ni
 naslovljen na njih, iskana naprava pa se nanj odzove in v odgovoru kot
 izvorni vnese svoj naslov IP.
 ▶ To je tudi iskani naslov, ki ga izhodiščna naprava po prejemu
 odgovora shrani v tabelo ARP.
6.3.3 Protokol nadzornih sporočil za kontrolo delovanja
 omrežne plasti
Internetni protokol nadzornih sporočil (angl. Internet Control Message Protocol,
ICMP) [22] omogoča delni nadzor nad delovanjem omrežne plasti oz. nad
posredovanje m , ki s protokolom IP poteka v omrežni plasti . Protokol ICMP je
opcijski, zato se nanj ne moremo v celoti zanašati. Ni namenjen zagotavljanju
zanesljivosti, temveč zgolj nadzoru delovanja omrežja. ICMP lahko tako npr.
obvešča izvorno napravo o nedosegljivosti ciljne, javi v primeru izgub datagramov
na račun zasičenja v omrežju ali pomaga pri preverjanju omrežne komunikacije.
Različne naloge protokola so podprte z različnimi tipi sporočil ICMP. Sporočila se
posredujejo neposredno v datagramih IP in jih tvorijo procesi drugih protokolov
omrežne plasi ali pa enostavne uporabniške aplikacije, npr. ping ali traceroute
(Slika 32). V tem se raba protokola ICMP razlikuje aplikacijski protokolov, ki za
transport med oddaljenima deloma aplikacije potrebujejo tudi enega od
transportnih protokolov (poglavje 7.1).
77
## p102
6 Omrežja s protokolom IP
Pogosto uporabljeni sporočili sta Echo in Echo Reply. Gre za enostavno po izvedbo
z izvorne na ponorno napravo (Echo), ki se ji ponorna odzove z enakim odgovorom
(Echo Reply). Na ta način lahko z ukazom ping, ki je uporabno diagnostično orodje,
preverimo delovanje omrežne povezljivosti do ciljne naprave ter ocenimo latenco
pri komunika ciji med njima.
6.3.4 Podpora varnosti , robustnosti omrežja in prometnemu
 inženiringu
Storitve omrežja poleg posredovanja (poglavje 3.1) pogosto vključujejo tudi druge
omrežne storitve za podporo varnosti ( 3.2.1) in robustnosti omrežja ( 3.2.4 ), za
zagotavljanje kvalitete storitev pri posredovanju ( 3.2.2) ali naprednejše upravljanje
prometnih tokov v omrežju ( 3.2.4 ).
V omrežjih IP te dodatne storitve omogočimo z dodatnimi protokoli v omrežni
plasti. V operaterskih in večjih poslovnih omrežjih lahko to naredimo s protokolom
IPsec ter tehnologijo večprotokolne komutacije na osnovi label MPLS.
Varnostna arhitektura IPSec [23] je dodatek k protokolu IP, ki omogoča šifriranje
posredovan e vsebine. S tem lahko prek ne -varnega omrežja s protokolom IP
vzpostavimo varne kanale oz. tunele. Analiza vsebine takšnega prometa napadalcu
ne omogoča vpogleda v komunikacijo. IPSec je vgrajen v omrežje (v plast L3) in
zato drugačen od rešitev za komunik acijsko varnost, ki jih izvajamo v aplikacijski
plasti L5 med posameznima končnima napravama.
Tehnologija MPLS se umešča me d protokol IP in podatkovno povezavo v plasti L2
– tipično izvedeno z optičnimi linki v sistemu DWDM ali z namenskimi optičnimi
vodi . MPLS komunikacije z IP ne nadomešča , ampak jo dopolnjuje. Datagrami IP
se gnezdijo v nove protokolne podatkovne enot e sistema MPLS, ti PDU -ji so
enostavnejši od datagramov IP, naslovljeni so z labelami (angl. Label). Posredovanje
MPLS PDU -jev v stikalu MPLS je bolj učinkovito od posredovanja datagramov v
usmerjevalniku, zato lahko tako dosegamo višje podatkovne hitrosti. Dodatno
lahko z MPLS uravnavamo promet prek različnih redundanč nih povezav L2 oz.
tvorimo navidezna zasebna omrežja L2.
78
## p103
7 Transport med končnimi napravami po internetnih omrežjih
7 Transport med končnimi napravami po
 internetnih omrežjih
Omrežja s protokolom IP omogočajo posredovanje med priključenimi napravami,
kjer je končna naprava, npr. računalnik ali mobilni telefon, najpogosteje naslovljena
z enim samim unikatnim naslovom IP. Na napravi pa tipično sočasno poganjamo
več aplikacijskih procesov, ki za svoje delovanje potrebujejo komunikacijo v
omrežju IP. Samo z naslovom IP ne moremo opredeliti posameznega
aplikacijskega procesa, ker je naslov IP za vse te procese na eni napravi tipično
enak.
Transportna plast (L4) v internetnih sistemih zato:
 • uvede dodatno (transportno) naslavljanje, ki enoumno opredeli posamezni
 izvorno -ponorni aplikacijski proces, ki generira oz. konzumira podatke za
 prenos po omrežju IP,
 • omogoči segmentacijo aplikacijskih podatkov za transport,
 • opcijsko zagotovi tudi dodatne mehanizme pri transportu za zanesljivost
 transporta, uravnavanje transportnih tokov ter preprečevanje zasičenja v
 omrežju IP.
Celotno delovanje transportne plasti se dogaja med o bema koncema, E2E . To
pomeni, da se vse naloge transportnih protokolov izvajajo samo na končnih
napravah in ne tudi na usmerjevalnikih v omrežju IP.
Načelo ureditve komunikacijskega sistema v plasti naloge omrežne (L3) in
transportne plasti (L4) učinkovito ločuje. Transportna plast v končnih napravah
uporabi storitev posredovanja datagramov (L3) med dvema naslovoma IP, da prek
omrežja IP transportira s voje (L4) protokolne podatkovne enote. Te podatkovne
enote so vgnezdene (poglavje 6.2.2) v datagrame IP kot njihova vsebina. Za omrežje
IP je vsebina datagramov transparentna , saj ne vpliva na izvajanja posredovanja in
omrežje vanjo ne posega .
S transportnim slojem, ki deluje prek internetnega omrežja , tako opredelimo in
uravnavamo prometne (transportne) tokove (angl. Flow, Traffic Flow, Transport
Flow) med dvema aplikacijskima procesoma, ki se izvajata na lahko tudi fizično
ločenih napravah, ki so priključene v omrežje IP.
7.1 Transportno naslavljanje
7.1.1 Vrata in vtičniki
Posamezen aplikacijski proces, ki uporablja posredovanje prek omrežja IP,
opredeljujejo v rata (angl. Port) . Vrata so 16 bitna številka, ki je del glave vsake
transportne protokolne podatkovne enote (npr. sporočilo pri rabi protokola UDP ali
segment pri TCP), ki jo ta proces sprejeme ali odda.
Naslov IP, vrata in pa izbrani transportni protokol določajo vtičnik (angl. Socket) .
Vtičnik naslavlja specifično končno točko komunikacije (angl. Endpoint) –
79
## p104
7 Transport med končnimi napravami po internetnih omrežjih
aplikacijski proces, ki transportira z izbranim transportnim protokolom, prek
določenih vrat, na napravi z naslovom IP. Vtičnik zapišemo v obliki naslova IP,
ločenega od vrat z dvopičjem.
 212.235.185.47:443
 Slika 33: Primer zapisa vtičnika
Za dodeljevanje pripadajočih vrat procesom, je nabor vrednosti vrat urejen v tri
skupine [24] :
 ▪ Splošno znana vrata (angl. Well -known Port) , vrednosti 0 -1023, uporabimo
 za strežniške dele (angl. Server) široko uveljavljenih in dobro znanih
 internetnih storitev, npr. spletnih (vrata 80 za protok ol HTTP ali vrata 443 za
 HTTPS) ali strežnikov DNS (vrata 53). Z izbiro splošno z nanih vrat za takšne
 aplikacije odjemalcem (angl. Client) poenostavimo dilemo, na kateri vtičnik
 se morajo priključiti, če želijo uporabiti izbrani tip storitve .
 ▶ Podobno kot naslove IP za posebne namene (poglavje 6.1.1.6) tudi
 pomene splošno znanih vrat ureja IANA [15].
 ▪ Registrirana vrata (angl. Registered Port ), vrednosti 1024 -49151, uporab ljajo
 aplikacije, ki so manj pogoste .
 ▪ Začasna oz. dinamična vrata (angl. Dynamic Port) , vrednosti 4915 2-65535,
 niso povezana s specifičnimi aplikacijami. Tipično jih izbira oz. dodeljuje
 op eracijski sistem končne naprave za odjemalske dele aplikacij, ki se
 povezujejo na vtičnike strežniških delov splošno znanih ali drugih aplikacij.
Omenjena delitev je sicer najpogosteje upoštevana, je pa zgolj priporočena in ne
zavezujoča. Ker je celotno izvajanje transportnih mehanizmov, vključno z
dodeljevanjem vrat, v domeni končne naprave (oz. njenega upravitelja), lahko
omenjena priporočila tudi obidemo. Spletnemu strežniku lahko namesto privzetih
vrat 80 dodelimo npr. vrata 8080. Operacijski sistem lahko dinamično dodeljuje že
vrata od 1024 naprej in ne nujno le nad 4915 1.
7.1.2 Transportni tokovi in transportni naslovi
Transportni tok med dvema končnima točkama se vrši med dvema vtičnikoma.
Transportni tok je zato enoumno opredeljen s transportnim nasl ovom, ki je
kombinacija vtičnikov na enem in drugem koncu. Transportni naslov sestavlja
peterček spremenljivk (angl. 5 -Tuple):
 ▪ naslov IP na strani 1,
 ▪ vrata na strani 1,
 ▪ naslov IP na strani 2,
 ▪ vrata na strani 2,
 ▪ uporabljeni transportni protokol, npr. TCP ali UDP.
Ker želimo različne transportne tokove ločevati med seboj, se morajo njihovi
transportni naslov i razlikovati vsaj v eni od petih spremenljivk.
80
## p105
7 Transport med končnimi napravami po internetnih omrežjih
 Slika 34 : Transportno naslavljanje
Slika 34 prikazuje tri transportne tokove. Vsi transportirajo med spletnim
strežnikom oz. procesom, ki na končni napravi zagotavlja vtičnik 184.31.4.102:80, ter
tremi spletnimi odjemalci. Dva od teh odjemalcev tečeta na istem računalniku,
njuna vtičnika se razliku jeta samo po vratih. Tretji odjemalec teče na drugi končni
napravi . Trije transportni tokovi so opredeljeni z:
 Tok 1: 192.168.1.101:49888, 184.31.4.102:80, TCP
 Tok 2: 192.168.1.101:49890, 184.31.4.102:80, TCP
 Tok 3: 172.16.5.5:49888, 184.31.4.102:80, TCP
7.2 Transportna plast za internetne aplikacije
Tra nsportna plast (L4) za podporo internetnim aplikacijam vključuje različne
transportne protokole ter dodatne , ki lahko delovanje transportnih v določenih
vidik ih nadgradijo .
Najbolj pogosta transportna protokola sta protokol uporabniških sporočil (angl.
User Datagram Protocol , UDP) in p rotokol za krmiljenje prenosa (angl.
Transmission Control Protocol , TCP) . Sta del vseh operacijskih sistemov sodobnih
terminalnih naprav.
Skupna naloga vseh transportnih protokolov je transportno naslavljanje (poglavje
7.1.). Protokolne podatkovne enote UDP in TCP zato v glavah vključujejo izvorna in
ponorna vrata. Princip transportnega naslavljanja ter koncept vrat in vtičnikov je
torej enak za vse transportne protokole . Bistvene razl ike med njimi pa so v tem,
kako sam pote ka transport.
81
## p106
7 Transport med končnimi napravami po internetnih omrežjih
 Protokol UDP je enostaven, edina
 Čeprav sta protokola UDP in TCP pri naloga, ki jo zagotavlja je transportno
 transportu v izrazito dominantna, naslavljanje ter transport
 poznamo tudi druge transportne aplikacijskih podatkov v sporočilih
 protokole. P rotokol za nadzor UDP. Deluj e nepovezavno (angl.
 prenosa tokov (angl. Stream Control Connection less), ne omogoča
 Transmission Protocol , SCT P) je tako zanesljivosti pri transportu in ne
 kot TCP povezano naravnan in nadzira transportnih tokov.
 zanesljiv. Hkrati pa odpravlja Enostavnost – njegova bistvena
 nekatere pomanjkljivosti protokola značilnost – pa mu omogoča tudi
 TCP, ki so postale omejujoče pri ključno prednost pred npr.
 transportu najzahtevnejših protokolom TCP. To so nizke
 signalizacijski informacij za zakasnitve (angl. Latency) pri
 operaterska omrežja za govorne posredovanju. Transport z UDP
 storitve prek omrežij IP. uporabimo torej pri časovno kritičnih
 oz. realno -časovnih aplikacijah (angl.
 Real Time), npr. realno -časovnih
avdio in video komunikacijah ali omrežnih igrah. Nekaj podrobnosti o protokolu
UDP podajamo v poglavju 7.3.1.
Protokol TCP je povezaven (angl. Connection Oriented) , zato da poleg
transportne ga naslavljanja zagotavlja tudi zanesljivost prenosa, kontrolo toka in
preprečevanje zasičenja v omrežju IP . Ti mehanizmi vnašajo pri transportu dodatne
latence , njegovo delovanje je bolj zapleteno kot pri UDP. Transport s TCP omogoča
dvosmeren tok podatkov, tok je oktetno naravnan (angl. Byte Oriented) in
zagotovljeno nima izgub, napak ali podvojitev v prenesenih podatkih. Nekaj
podrobnosti o protokolu TCP podajamo v poglavju 7.3.2.
Izbiro transportnega protokola zato v glavni meri narekujejo potrebe oz. značilnosti
aplikacije, ki transport potrebuje.
Pri zasnovi in razvoju uporabniške programske opreme, lahko razvijalci uporabijo
tudi oba načina transporta hkrati. Tak primer je pogost pri npr. programski opremi
za realno -časovne govorne komunikacije. Tam potrebujemo zanesljiv transport
signalnih sporočil za vzpostavljanje govorne povezave (v tem delu uporabimo TCP),
za prenos digitaliziranega govora pa zahtevamo nizke latence (tu uporabimo UDP).
V transportnem sloju lahko delovanje transportnih protokolov nadgradimo z
dodatnimi protokoli. Primera takšnih protokolov sta npr. protokol za transport v
realnem času (angl. Real -Time Protocol , RTP ) ali protokol varnosti transportne
plasti (angl. Transport Layer Security , TLS ).
RTP uporabi za transport UDP, ostaja nepovezaven in zato časovno učinkovit,
dodaja pa sekvenčna števila in časovne žige, s čimer olajša rekonstrukcijo in
časovno sinhronizacijo pri sprejemu audio in video podatkov.
TLS omogoča šifriranje transportirane vsebine ne glede na uporabljeni transportni
protokol (lahko TCP ali UDP). Je ključen za zagotavljanje zasebnosti pri
komunikaciji prek omrežij IP. Ker gre za protokol na končni napravi, je tovrstno
zagotavljanje zasebn osti neodvisno od morebitnih mehanizmov v plasteh L1 -L3.
82
## p107
7 Transport med končnimi napravami po internetnih omrežjih
Pri rabi protokolov RTP ali TLS aplikacijski proces podatkov ne oddaja neposredno
v vtičnik, ampak jih pred tem pred tem obdela s tem dodatnim protokolom in nato
transportira s transportnim.
Dejstvo, da je TLS in z njim zasebnost dopolnilo transportu in ne npr. kar sestavni
del protokola TCP, odraža zgodovino razvoja internetnih sistemov. Tu v začetnem
obdobju vidika komunikacijske varnosti niso poudarjali. Ta je bila vključevana
naknadno oz. kasneje, ob že postavljene in delujoče sisteme ter uveljavljene
transportne in aplikacijske protokole. Prednost umestitve z dopolnilnimi protokoli
je, da obstoječi del protokolnega sklada lahko ostane nespremenjen.
 Tudi protokol za varno prenašanje hiperteksta (angl. Hypertext Transfer
 Protocol Secure, HTTPS) ni samostojen protokol, temveč kombinacija (ne -
 varnega) protokola za prenašanje hiperteksta (angl. Hypertext Transfer
 Protocol, HTTP) in protokola za šifriranj e s TLS.
 Oba, HTTP in HTTPS transport nato izvajata s TCP.
Zanimivo je, da stroka podaja deloma različne poglede, v katero plast modela
TCP/IP (poglavje 2.5.2.2) umesti ti protokol TLS. Namesto v transportno , ga nekateri
umeščajo v aplikacijsko plast , saj ni ne čisto pravi transportni, ne aplikacijski
protokol. Umeščanje je enostavnejše pri modelu ISO/OSI (poglavje 2.5.2.1), ki ima
med transportno in aplikacijsko tudi sejno plast (angl. Session Layer, OSI L6). Te
dileme glede umeščanja se nanašajo zgolj na modeliranje komunikacijskih
sistemov ter ne vplivajo na opisano delovanje oz. implementacijo programskih
rešitev za aplikacije in transport.
83
## p108
7 Transport med končnimi napravami po internetnih omrežjih
7.3 Transportni protokoli
Tabela 3 podaja kratko primerjavo nalog in značilnosti protokolov UDP in TCP. Oba
na enak način omogočata transportno naslavljanje (poglavje 7.1). UDP je
nepovezaven, zato enostaven in vnaša v transport minimalne latence. TCP je
kompleksnejši in uvaja večje latence, povezanost pa omogoča napredne
mehanizme za zagotavljanje zanesljivosti transporta, uravnavanje transportnih
tokov ter preprečevanje zasičenja v omrežju IP.
Tabela 3: Primerjava in naloge TCP ter UDP
Naloge in značilnosti UDP TCP
Transportno naslavljanje
Zaneslji vo st transporta
 • Napake
 • Izgube paketov
 • Podvojitve
 • Vrstni red
Kontrola toka
Preprečevanje zasičenja v omrežju
Povezavnost
Enostavnost, hitrost
7.3.1 UDP
Protokol UDP je opredeljen s priporočilom RFC 768 [25]. Zanimivo je, da gre za eno
redkih priporočil za temeljne internetne protokole, ki od nastanka (UDP v letu 1980 )
ni bilo več spremenjeno ali dopolnjeno.
Priporočilo opredeljuje strukturo PDU za UDP. Glavo sestavljajo izvorna in ponorna
vrata, podatek o dolžini sporočila UDP ter kontrolna vsota. Potem ko izvorna
naprava generira sporočilo UDP, ga enkapsulira v datagram IP in ga posreduje
ponorni napravi. Vs ebina sporočila UDP so podatki, ki jih je za transport v sporočilo
vstavil aplikacijski proces.
UDP deluje po načelu najboljših zmožnosti in v primeru izgube sporočila ne nudi
nobenih ukrepov. Za zanesljivost prenosa pri rabi UDP sicer lahko po potrebi
neodvisno od transporta skrbi aplikacijski proces.
84
## p109
7 Transport med končnimi napravami po internetnih omrežjih
7.3.2 TCP
Protokol TCP je bil v izhodišču podan s priporočilom RFC 793 [26] , ki je bilo večkrat
dopolnjeno v trenutno aktualno inačico RFC 9293 [27] .
Povezavnost je temeljna lastnost protokola TCP, ki je podlaga vsem dodatnim
mehanizmom, ki jih UDP nima. Načelo povezavnosti ni specifično za TCP in ga v
raznolikih oblikah srečujemo v različnih komunikacijskih sistemih. Pomeni, da
komunicirajoči entiteti pred samim posredovanjem uporabniških oz. aplikacijskih
podatkov, vzpostavita povezavo. Tokokrogovno posredovanje (poglavje 3.1.1) že
samo narekuje vzpostavitev (fizične) povezave. Pri paketnem načinu posredovanja
(poglavje 3.1.2) pa je komunikacija lahko povezavna ali pa ne – npr. pri TCP je, pri
rabi UDP ni. Povezavnost v tem primeru dosežemo z vzpostavitvijo (logične in ne
fizične) seje (angl. Session) . Pri TCP vzpostavitev seje omogoči logičn o uskladitev
agentov 35 TCP (angl. TCP Agent) na obeh končnih napravah.
Agenta TCP sejo vzpostavita pred prenosom uporabniških podatkov s t.i.
trosmernim rokovanjem (angl. Three -Way Handshake). Trosmerno rokovanje je
izmenjava namenskih (t.i. signalizacijskih) TCP PDU -jev za vzpostavitev seje.
Agenta med rokovanjem uskladita velikosti PDU -jev in nastavita sekvenčna števila
(angl. Sequence Number) za spremljanje prenesenih podatkov. Po vzpostavljeni
seji agenta segmentirata aplikacijske oktete ter tvorita in si posredujeta segmente.
Poleg izmenjave segmentov v transportni seji agenta TCP potrjujeta pravilnost
sprejema segmentov ter npr. izvajata ponovno oddajo morebitnih izgubljenih
(poglavje 7.3.2.1), kontrolirata hitrost podatkovnega toka (poglavje 7.3.2.1) ter
sodelujeta pri preprečevanju morebitnega zasičenja v omrežju (poglavje 7.3.2.3).
Ob zaključku transporta agenta vzpostavljeno sejo z izmenjavo ustreznih
signalizacijskih sporočil tudi podreta in tako sprostita vire, ki sta jih potrebovala za
upravljanje seje.
Vzpostavitev, vzdrževanje in podiranje seje TCP ter funkcije, ki jih v seji TCP izvaja,
zahtevajo med agentoma TCP dodatne kontrolne informacije, ki jih UDP ne
potrebuje. Poleg izvornih in ponornih vrat so tudi te informacije vključene v glavo
segmenta TCP . Ključne dodatne informacije v glavi TCP so npr. sekvenčna števila
(16 bitov) oddanih segmentov v prometnem toku, potrditvena števila (16 bitov) že
pravilno sprejetih seg mentov ter zastavice (angl. Flag) (po 1 bit za vsako) za npr.
vzpostavljanje (SYN), podiranje (FIN) ali ponastavitev (RST) seje ter potrjevanje
segmentov (ACK).
Segmenti TCP imajo torej dvojno vlogo. Transportirajo aplikacijske podatke in
podpirajo delovanje seje. Aplikacijski podatki so v telesu segmenta, kontrolne
informacije za sejo pa v glavi. Telo segmenta ni obvezno. Trosmerno rokovanje se
npr. izvede z izme njavo segmentov TCP, ki imajo le glavo in ne telesa.
Stanje vtičnika in s ejo v agentu TCP lahko opišemo tudi z avtomatom stanj (angl.
State Machine) . Delujoči vtičnik je lahko v zaprtem stanju in čaka na zahtevo po
vzpostavitvi seje. Lahko je v fazi vzpostavljanja ali podiranja seje. V stanju
35 Termin »agent TCP « pomeni proces v končni napravi, ki izvaja posamezno
transportno sejo.
85
## p110
7 Transport med končnimi napravami po internetnih omrežjih
vzpostavljene seje ločimo še dodatna podstanje glede na trenutno dogajanje pri
preprečevanju zasičenja in odpravi napak.
7.3.2.1 Zanesljivost prenosa
Zanesljivost prenosa v TCP ima več vidikov in vključuje pravilnost vrstnega reda
sprejetih segmentov, zaznavo in ponovno pošiljanje izgubljenih segmentov ter
izločanje morebitnih podvojenih. S kontrolno vsoto v glavi segmenta omogoča tudi
zaznavo bitnih napak v sprejetem segmentu. Segment z napako sprejemnik zavrže
in ga obravnava enako kot izgubljenega.
Poslani segmenti so označeni s sekvenčnimi števili, zato lahko sprejemni agent
vsebino sprejetega segmenta uvrsti na ustrezno mesto v sekvenci sprejetih
podatkov tudi v primeru, če bi segmenti na sprejemno stran prispeli v pomešanem
vrstnem redu. Sprejeta segmenta z enakimi sekvenčnimi številkami kažeta na
podvojitev (angl. Duplication), zato sprejemnik podvojenega zavrže.
V tr ansportn i sej i TCPsi agenta potrjujeta sprejete segmente. Vsak segment v glavi
vsebuje tudi potrditveno število (angl. Acknowledgement Number), ki oddajnemu
agentu naznani, katere segmente je sprejemni agent že pravilno sprejel, oz.
katerega v sekvenci še pričakuje. V primeru izgube segmenta, ga sprejemni agent
seveda ne potrdi, ampak ponovno potrdi zadnjega pravilno sprejetega. Iz
ponovljenih potrditev lahko nato oddajni agent sklepa, da je prišlo do izgube in
ponovni odda izgubljeni segment (angl. Retrans mission). Ker so poslani segmenti
označeni s sekvenčnimi števili, lahko sprejemni agent vsebino ponovljenega
segmenta uvrsti na ustrezno mesto v sekvenci sprejetih podatkov.
7.3.2.2 K ontrol a toka
Podatkovni tok v transportni seji s TCP je dvosmeren in oktetno naravnan.
Sistemske zmogljivosti 36 obeh končnih naprav z agentoma seje TCP so lahko zelo
različne. Kontrola toka prepreči možnost, da bi bolj zmogljiva končna naprava s
posredovanimi segmenti preobremenila manj zmogljivo.
Kontrola toka torej omejuje hitrost oddaje izvornega agenta in jo prilagodi
dejanskim zmožnostim sprejemnega agenta. TCP kontrol o toka doseže z drsečim
oknom (angl. Sliding Window), ki omeji število oddanih nepotrjenih segmentov ter
s potrjevanjem sprejetih segmentov , ki omogoča kontroliran premik drsečega
okna . Če ponorni agent trenutno ne zmore obdelave sprejetih segmentov , prekine
potrjevanje njihovega sprejema . To je znak oddajnemu agentu, da pošiljanje
začasno ustavi , in ganadaljuje po ponovno prejeti potrditvi .
7.3.2.3 P reprečevanje zasičenja v omrežju
Prometni tokovi v omrežju tekmujejo za omrežne vire, npr. deleže zmogljivosti
podatkovn ega kanala ali prostor v čakalnih vrstah usmerjevalnika . Če ponujani
promet dosega oz. presega razpoložljive zmogljivosti, nastane t.i. ozko grlo (angl.
Bottleneck), ki se zasiči. Usmerjevalniki takrat zavržejo del datagra mov IP, ki bi jih
36 Sistemske zmogljvosti so zmožnost procesiranja in shranjevanja podatkov in
hitrost podatkovne povezave (L2). V seji TCP sta lahko povezana npr. super
računalnik in naprava IoT z mikrokrmilnikom.
86
## p111
7 Transport med končnimi napravami po internetnih omrežjih
morali posredovati prek zasičene ga kanala. Pri posredovanju prek omrežja IP zato
pride do izgub zaradi zasičenja.
 Čeprav TCP omogoča ponovno
 Poznamo različne modifikacije oddajo izgubljenih segmentov, se
 algoritmov za nadzor zasičenja v skušamo zasičenju izogniti oz. ga
 omrežju (angl. Congestion Control preprečiti. P reprečevanje zasičenja v
 Algorithm, CCA) in s tem tudi vsaj omrežju (angl. Congestion Control,
 deloma različne inačice oz. Congestion Avoidance) deluje tako,
 implementacije protokola TCP. da zniža hitrost oddaje v izvornih
 agentih, ki transportirajo prek istega ,
 deloma zasičenega kanala. Za
agente so izgube segmentov glavni indikator nastajajočega zasičenja med
transportom. Agenti v tem primeru znižajo oddajne hitrosti in se tako zasičenju
izognejo. Če do izgub ne prihaja, pa agenti oddajne hitrosti povečujejo, da tako
najbolj izkoristijo razpoložljive vire v omrežju in zagot ovijo čim hitrejši transport.
Preprečevanje zasičenja v TCP je torej nenehno lovljenje ravnotežne točke v količini
trenutno poslanih segmentov, da vire v omrežju izkoristimo maksimalno, hkrati pa
omrežja ne pahnemo prek točke zasičenja. Preprečevanje zasičenja izvajajo vsi
agenti na zelo podoben način, saj samo to zagotavlja hkrati učinkovitost
preprečevanja ter pravičnost (angl. Fairness) pri uporabi omrežnih virov.
Protokol UDP mehanizmov za preprečevanje zasičenja nima. Hitrost oddaje pri
UDP ne upošteva morebitnih izgub v omrežju in ignorira pravičnost do drugih
transportnih tokov. Lahko rečemo, da je z vidika omrežja promet UDP bolj
agresiven od TCP.
7.3.3 SCTP
Prenos signalnih sporočil za povezavno naravnane komunikacije v operaterskih
omrežjih zahteva izredno visoko zanesljivost posredovanja teh sporočil. Gre za
nekakšen »živčni sistem« komunikacijskega omrežja, kjer ima lahko vsaka napaka
v njegovem delovanju drastične posledice za trenutno vzpostavljene seje oz. za
delovanje omrežja kot celote. V preteklosti so zahteve po zanesljivosti
signalizacijskih sistemov reševali z namenskimi signalizacijskimi omrežji, npr. z
omrežje m za signalizacijo številka 7 (angl. Signalling System No. 7, SS7) . Morebitne
odpovedi v delovanju tega omrežja so bile v velikostnem razredu nekaj minut na
leto – načelo pet devetic – delovanje v 99,999% časa . Uvajanje internetnih
protokolov, zlasti posredovanje z IP, je nadomestilo tudi namenska signalizacijska
omrežja. A zahtev po zanesljivosti delovanja klasični internetni komunikacijski
pristopi niso mogli v celoti izpolniti.
Pr otokol za nadzor prenosa tokov SCTP je primer internetnega protokola, ki
zapolnjuje eno od teh vrzeli. Čeprav je bil previden za različne oblike uporabe, ga
skoraj izključno uporabljamo pri transportu najzahtevnejših signalizacijski
informacij znotraj operaterskih omrežij za govorne storitve prek omrežij IP.
SCTP je povezavno naravnan in zagotavlja zanesljivost, kontrolo toka in
preprečevanje zasičenja v omrežju na enak način kot TCP. Dodatno pa omogoča
sočasno uporabo več omrežnih priključitev IP (za večjo robustnost) ter ločeno
87
## p112
8 Internetne aplikacije
uravnavanje prometnih tokov v napravi (za izolacijo morebitnega medsebojnega
vpliva).
8 Internetne aplikacije
Protokoli aplikacijske plasti (L5) se osredotočajo na komunikacijo, ki je prilagojena
potrebam in delovanju posamezne ga načina uporabe internetnega sistema.
Številni načini uporabe se odražajo tudi v raznolikosti aplikacijskih protokolov.
Plastovitost internetnih sistemov (poglavje 2.5.2) omogoča, da vsi aplikacijski
protokoli uporabljajo enotne transportne mehanizme (L4) in isto posredovanje (L3)
v omrežju.
Aplikacijski protokoli določajo le komunikacijo med različnimi deli porazdeljenih
aplikacij, ne narekujejo pa, kako morajo biti te aplikacije izdelane, kakšni so njihovi
uporabniški vmesniki in kako širok nabor funkc ij omogočajo. Vse to je prosta
odločitev razvijalca aplikacije, ki je zavezan zgolj k implementaciji pravil
aplikacijskega komuniciranja, kot ga narekuje izbrani oz. uporabljeni aplikacijski
protokol.
Malenkost podrobneje se bomo spoznali (le) z dvema aplikacijskima protokoloma,
DNS (poglavje 8.2) in HTTP (poglavje 8.3.2 ). Ustrezno ilustrirata nekatere vidike
delovanja internetih aplikacij, sta temeljna za razumevanje delovanja internetnih
sistemov kot celote ter dominantna pri tvorbi prometnih tokov v internetnih
omrežjih.
 Motivirane bralce vabimo, da se
 samostojno seznanijo še z drugimi
 Primeri uporabe internetnih
 aplikacijskimi protokoli. Na primer
 sistemov so npr. brskanje po spletu,
 SSH za varen oddaljeni dostop do
 strujanje video vsebin, elektronska
 ukazne vrstice (tipično Linux)
 pošta, varen oddaljeni dostop do
 računalnikov in omrežnih
 omrežij, oddaljeno upravljanje
 elementov, SIP za uporabniško
 računalnikov, govorne in sporočilne
 signalizacijo v sistemih za prenos
 aplikacije, omrežne igre ali omrežne
 govora prek omrežij IP ali namenske
 shrambe podatkov.
 protokole v internetu stvari, npr.
 CoAP in MQTT, ki odražata zahteve
po varčevanju z energijo ter komunikacijsko in računsko omejenost enostavnih
senzorskih naprav.
8.1 Komunikacija odjemalec -strežnik
Aplikacijski protokoli se , enako kot transportni , izvajajo na končnih napravah. Pri
tem aplikacijska procesa na obeh koncih tipično nista identična. Odjemalec (angl.
Client) tvori aplikacijske zahtevke (angl. Request), jih pošlje strežniku (angl. Server),
ki zahtevek obdela in odjemalcu vrne odgovor (angl. Response). Po načelu
odjemalec -strežnik delujejo npr. aplikacijskih protokoli DNS, HTTP, SSH in številni
drugi. Tipično strežnih sprejema zahtevke od več odjemalcev in je centrala točka
pri zagotavljanju aplikacijske storitve.
88
## p113
8 Internetne aplikacije
Načelo odjemalec -strežnik je sicer dominantno, ni pa edino pri aplikacijskem
komuniciranju. Aplikacijska procesa sta lahko tudi enakovredna, noben nima
specializirane vloge, oba izvajata enake funkcije oz. tvorita ali obdelujeta zahteve.
To je komuniciranje enakovrednih (angl. Peer -to -Peer, P2P), kjer nimam centralne
točke za zagotavljanje storitve. Aplikacijsko storitev zagotavljajo (in uporabljajo) vsi
povezani peer -i. Načelo P2P je bistveno za delovanje d istribuiranih sistemov za
deljenje datotek (angl. File Sharing) – npr. Bittorrent in omrežij blokovnih verig
(angl. Blockchain) – npr. Ethereum ali Bitcoin. Porazdeljenost sistema in odsot nost
centralne entitete omogoča decentralizacijo sistema, s tem pa robustnost in
zaupanje, ki ga v sistemih odjemalec -strežnik ne moremo zagotoviti.
Storitev elektronske pošte omogočajo strežniki elektronske pošte, ki lahko vsi
delujejo hkrati kot izvor in ponor elektronskih sporočil z drugih strežnikov. Čeprav
je ne umeščamo med P2P, tudi aplikacijska komunikacija med strežniki z
enostavnim protokolom za prenos elektronske pošte (angl. Simple Mail Transfer
Protocol, SMTP) izkazuje značilno sti enakovrednega komuniciranja.
 Ne glede na način opredelitve protokola, morata oba dela komunicirajoče
 aplikacije uporabljati enakega.
Delovanje splošno uveljavljenih aplikacijskih protokolov je določeno v okviru IETF z
ustreznimi priporočil i RFC (http://www.ietf.org/rfc.html ). Ta opredeljujejo obliko in
namene protokolnih podatkovnih enot aplikacijskega protokola . V primeru načela
odjemalec -strežnik so to zahteve in odgovori. Manj pogosti aplikacijski protokoli so
lahko določeni manj zavezujoče, ne v okviru IETF, ampak so opredeljeni le s
tehničnimi dokumenti samega proizvajalca.
Tudi v aplikacijski plasti PDU -je sestavljata dva gradnika, prenesena vsebina ter
glava s kontrolnimi informacijami, ki natančno opredelijo zahtevek in odgovor. Ker
so aplikacijski protokoli raznoliki in prirejeni potrebam aplikacijskega
komuniciranja specifične aplikacije, se tudi nabori spremenljivk in način njihovega
zapisa v glavah PDU med seboj močno razlikujejo.
Slika 35 prikazuje načelo aplikacijske komunikacije tipa odjemalec -strežnik.
Odjemalec tvori zahtevek (Request) in ga posreduje strežniku. Strežnik zahtevek
obdela in strežniku posreduje odgovor. Odgovor lahko vsebuje pričakovani rezultat
zahteve ali pa obvestilo o napaki, če strežnik zahtevka ni mogel uspešno obdelati.
Če odjemalec npr. zahteva od strežnika vir, ki na strežniku ne obstaja, strežnik tak
zahtevek prejme, ga obdela, a v odgovoru ne vrne zahtevanega vira, temveč
obvestilo o napaki. Odjemalec nato prikaže ali drugače uporabi vsebino prejetega
odgovora oz. ustrezno reagira pri morebitnem obvestilu o napaki.
89
## p114
8 Internetne aplikacije
 Slika 35: Princip komunikacije odjemalec -strežnik
Čas od oddaje zahtevka pa do prejema odgovora imenujemo obhodni čas (angl.
Roundtrip Time) in vključuje čase posredovanja obeh PDU -jev, propagacijo po
fizičnih medijih ter čas obdelave zahtevka na strežniku.
8.2 Sistem domenskih imen
Sistem domenskih imen (angl. Domain Name System, DNS) je aplikacijska rešitev,
ki omogoča še dodatno raven naslavljanja naprav, priključenih v internetna
omrežja. Omrežne komunikacije z IP temeljijo na naslavljanju z IP naslovi (poglavje
6.1), ki je osnova za posredovanja v omrežjih IP (poglavje 6.2).
Sistem DNS pa omogoči dodatno, človeku prijazno poimenovanje naprav v
omrežju IP s t.i. domenskimi imeni (angl. Domain Name) ter preslikavo med
domenskimi imeni in pripadajočimi naslovi IP. Protokol DNS je aplikacijski
protokol, s katerim odjemalci DNS komunicirajo s strežniki DNS.
Domenski sistem DNS hkrati omogoča še nekatere druge dobrobiti. Ker gre za
porazdeljen sistem, lahko z njim možnosti urejanja poimenovanj v podvejah
sistema DNS porazdelimo med različne akterje (institucije, podjetja, posameznike).
S tem se v znatni meri ognemo centraliziranosti pri internetnem naslavljanju.
Hkrati sistem DNS omogoča tudi dodatne funkcije, ki ključno podpirajo delovanje
in kibernetsko varnost v najkompleksnejših sodobnih spletnih aplikacijah (poglavje
8.2.3 ).
8.2.1 Naslavljanje z domenskimi imeni
Domenski naslovni prostor je drevesno strukturiran. Celotni nabor poimenovanj
izvira iz t.i. nepoimenovega korena (angl. Unnamed Root), iz katerega izhaja več
glavnih vej. Glavne veje pripadajo vrhnjim domenam (angl. Top -Level Domains,
TLD) . Vrhnje domena je lahko generična , gTLD (npr. .com, .net, .org, .info ) ali pa z
dvočrkovno kodo predstavlja posamezno državo ccTLD (angl. Country Code
Domains) , npr. .si, .it, .at ali .hr . Takšna ureditev TLD je ostajala dolgo nespremenjena
in je bila opredeljena v RFC 1591 [28] . Precej kasneje so bile v poimenovanje
vključene nekatere dodatne, sponzorirane TLD (angl. Sponsored TLD , sTLD) , npr.
.aero, .mobi ali .travel.
90
## p115
8 Internetne aplikacije
Vrhnja domena TLD se lahko deli na podveje oz. sekundarne domene (angl.
Sec ondary Level Domains, SLD). Celotno razvejitev vseh podvej, ki pripeljejo do
določene poddomene, zapišemo z aporedjem s piko ločenih imen podvej, ki
pripeljejo do te poddomene.
 Slika 36: Primer ureditve domen in poddomen
Podobno kot naslove IP za posebne namene (poglavje 6.1.1.6) in pomene splošno
znanih vrat (poglavje 7.1.1) tudi delovanje vrhnjega sloja sistema domenskih imen
ureja IANA [15]. Delovanje podvej nato koordinirajo pooblaščene institucije, npr. za
domeno .si je to ARNES, ki lahko pooblastila za globlje podveje delegirajo tudi
drugim. Za urejanje podveje uni -lj.si je pooblaščena Univerza v Ljubljani, njeno
podvejo fe.uni -lj.si pa ureja Fakulteta za elektrotehniko.
V posame zni veji ali podveji nato dodajamo zapise (angl. Record), ki domensko ime
povežejo z naslovi IP. Ti zapis i so porazdeljeno shranjeni v domenskih strežnikih , ki
so podatkovne baze zapis ov. Vsak pooblaščenec zagotovi vsaj par 37 domenskih
strežnikov za svojo vejo in upravlja z vsebino v strežniku DNS za to vejo . To so t.i.
avtoritativni strežnik DNS za izbrano podvejo. V poddomeni fe.uni -lj.si sta npr.
dodani domenski imeni www.fe.uni -lj.si in e.fe.uni -lj.si, ki se preslikata v naslova IP
teh dveh spletnih strežnikov.
Strežniki DNS hranijo zapis e različnih tipov. Zapis i tipa A oz. AAAA so namenjeni
preslikavam domenskih imen v naslove IPv4 oz. IPv6. Zapis a NS in SOA
opredeljujeta avtoritativnost strežnika. CNAME in DNAME sta namenjena
vzdevkom (angl. Alias), ki kažejo na zapis e tipa A/AAAA. Zapis MX določa strežnik
elektronske pošte za izbrano domeno. Drugi tipi zapis ov lahko opredeljujejo
dodatne storitve, ki so na voljo v domeni – npr. strežnik za govorne komunikacije
prek IP, ali varnostne vidike uporabe DNS.
Celotna informacija za domenske poizvedbe torej ni shranjena na enem samem
mestu, temveč je porazdeljena na nizu avtoritativnih strežnikov. Sistem DNS
porazdeljene avtoritativne strežnike povezuje v vsebinsko celoto, ki zagotavlja
aktualne informacije ob poizvedbah v sistem, ne glede na to, kje se te nahajajo.
37 Par zaradi redundance in večje zanesljivosti delovanja sistema.
91
## p116
8 Internetne aplikacije
8.2.2 Sistem domenskih strežnikov
Sistem domenskih imen deluje po načelu odjemalec -strežnik. Odjemalec je
proces, ki teče na končnih napravah in tvori zahtevek s poizvedbo za npr. pretvorbo
domenskega imena v internet priključene naprave, v naslov IP, ki ga ta naprava
uporablja. Pri obravn avi zahtevka sodelujejo različni strežniki DNS, ki se razlikujejo
v svoji vlogi.
 ▪ L okalni strežnik DNS (angl. L ocal DNS , Resolver ) je strežnik, s katerim
 odjemalec začne poizvedovanje. Naslov lokalnega strežnika DNS nastavimo
 na končni napravi. Enako kot pri omrežnih nastavitvah (naslov IP, maska,
 privzeti prehod), lahko tudi strežnik DNS nastavimo ročno ali dinamično z
 DHCP (poglavje 6.1.2). V enostavnih domačih omrežjih je lokalni strežnik DNS
 vključen v domači usmerjevalni k. Pogosta alternativa za lokalni strežnik je
 kateri od uveljavljenih lokalnih strežnikov DNS, npr. tisti na naslovu 1.1.1.1,
 8.8.8.8 ali 8.8.4.4. V korporacijskih omrežjih pogosto uporabljamo dedicirane
 strežnike DNS.
 ▪ K orenski strežnik i DNS ( angl. R oot DNS) ne hranijo zapisov s preslikavami,
 ampak podatke o tem, kje se nahajajo pooblaščeni strežniki posamezne
 vrhnje domene. Korenski strežniki so urejeni v 13 neodvisnih logičnih instanc,
 ki so fizično replicirane na nekaj 100 strežnikov, za zanesljivost in zmogljivost
 delovanja.
 ▪ P ooblaščeni strežniki vrhnjih domen (angl. TLD Authoritative Server)
 sprejemajo zahtevke za svojo vrhnjo domeno in hranijo zapise od
 avtoritativnih strežnikih za SLD in druge poddomene.
 ▪ P ooblaščeni strežnik DNS poddomen e (angl. A uthoritive DNS Server ) pa
 vsebuje dejanske zapise za poizvedbe o teh poddomeni.
Slika 37 prikazuje izmenjavo DNS zahtevkov in odgovorov med vpletenimi strežniki
DNS in odjemalcem. Odjemalec pošlje zahtevek s pričakovano preslikavo
lokalnemu strežniku DNS. Ta najprej na enem od korenskih strežnikov pridobi
podatek o naslovu avtoritativnega str ežnika TLD, od tega pa z novim zahtevkom
dobi še naslov avtoritativnega strežnika za iskano poddomeno. Na ta strežnik nato
lokalni strežnik pošlje zahtevek za preslikavo. Odgovor z iskano preslikavo vrne
odjemalcu, ki je interakcijo sprožil. Lokalni strežn ik pridobljeni zapis praviloma
shrani tudi v svojo lokalno shrambo (angl. Cache).
Za večjo odzivnost strežbe in razbremenitev sistema DNS se celotna opisana
interakcija izvede le, če lokalni strežnik DNS nima že od prej začasno shranjenega
iskanega zapisa. V tem primeru lokalni strežnik odjemalcu vrne začasno shranjeno
vrednost.
Tak odgovor sicer ni avtoritativen – ker ne izvira iz avtoritativnega strežnika – a je
vseeno vsebinsko pravilen. Z nastavitvami časovnikov na avtoritativnih strežnikih
določimo, kako pogosto se ponovno osvežijo začasno shranjeni zapisi. Uporaba
začasne hr ambe in časovnika lahko povzroči, da se morebitne sprememba zapisov
v sistemu DNS pri odjemalcih odrazi z določenim časovnim zamikom.
92
## p117
8 Internetne aplikacije
 Slika 37: Poizvedba in strežniki DNS
8.2.3 Dodatne vloge sistema DNS
V sodobnih kompleksnih spletnih aplikacijah ima lahko sistem DNS še dodatne
vloge. Njegov pomen tam ni omejen zgolj na preslikave iz zapisov v strežnikih DNS.
Pomeni lahko močno orodje pri zagotavljanju kibernetske varnosti. Lokalni
strežniki DNS lahko omogočijo napredno filtriranje zahtevkov DNS in ne vračajo
odgovorov za poizvedbe o neželenih ali zlonamernih domenah. Na ta način
preprečimo vso nadaljnjo intera kcijo z morebitnim problematičnimi spletnimi
domenami. Orodje Pi -Hole [28] je primer odprtokodnega strežnika DNS, ki
omogoča filtriranje. Njegova postavitev je enostavna in nezahtevna glede sistemih
virov. V domačem okolju je odlična dopolnitev za omejevanje neželenih reklam v
spletnih straneh ali zaščito pred zlonamernimi spletnimi stranmi. Podoben namen
ima spletna storitev OpenDNS [29] . Prednost tovrstnih rešitev je tudi v tem, da se
nabor zlonamernih strani stalno osvežuje in dopolnjuje.
Mobilne aplikacije za svoje delovanje zelo pogosto zahtevajo internetno
komunikacijo, npr. za sinhronizacijo, shranjevanje podatkov v oblaku ali za upo rabo
strežniških spletnih storitev. Raba domenskih imen pri sklicevanju na te omrežne
vire je pomembna dobra praksa pri razvoju mobilnih aplikacij. Omogoča fleksibilno
premeščanje in spreminjanje postavitev na zalednem – strežniškem delu aplikacije,
ne da bi bilo za to treba posegati v aplik acijo samo. Zaledni strežnik npr. preselimo
z enega na drugega ponudnika spletnega gostovanja. Naslovi IP strežnika se zato
spremenijo. Če bi bile lokatorji virov v aplikaciji zapisani z IP naslovi, bi morali ob
tem posodobiti vse instance aplikacije, že n aložene pri uporabnikih. Z rabo
93
## p118
8 Internetne aplikacije
domenskih imen za lociranje virov pa se temu v celoti izognemo, saj spremembo
naslova IP zalednega strežnika uredimo enostavno s popravljenim zapisom v DNS.
Tretja možna vloga je tudi povezana z najbolj zahtevnimi spletnimi aplikacijami, ki
se zaradi zanesljivosti in zmogljivosti izvajajo na nizu zalednih strežnikov, pogosto
razpršenih po celem svetu. V tem primeru lahko avtoritativni strežnik DNS vrača
različ ne rezultate (različne naslove IP) ob isti zahtevani preslikavi. Na ta način lahko
spletno strežbo porazdelimo (angl. Load Balancing) na več ločenih instanc
spletnega strežnika. Podobno deluje tudi geo lociranje (angl. Geo Location), kjer
odgovor strežnika DNS pokaže na naslov spletnega strežnika, ki je odjemalcu
(fizično) najbližji. S tem minimiziramo latence v nadaljnji interakciji končne naprave
in spletnega strežnika ali pa napravi strežemo vsebine, ki so prilagojene fizični
lokaciji naprave (npr. privz eta izbira jezika).
8.3 Spletne komunikacije in aplikacije
Spletne aplikacije temeljijo na rabi spletnih aplikacijskih komunikacijskih
protokolov – zlasti HTTP – za dostop do raznolikih tipov spletnih virov (angl.
Resource). Pomen spletnih tehnologij se je v desetletjih njihove uporabe bistveno
predrugačil. Od začetnega dostopa do spletno prepletenih besedilnih
dokumentov so spletne tehnologije postale 38 primarno aplikacijsko okolje za
multimedijske ter realno -časovne spletne aplikacije . So bistveni sestavi del
delovanja mobilnih in aplikacij interneta stvari ter podlaga za storitve programske
opreme v oblaku (angl. Software -as -a-Service, SaaS) ter ogrodje za razvoj
aplikativne programske v posameznih operacijskih sistemih, npr. Electron.
P rotokol HTTP je aplikacijski protokol za komunikacijo med odjemalcem in
strežnikom HTTP. Pri tem v vsakdanji rabi pogosto ne delamo stroge ločitve med
komunikacijskim protokolom in spletno aplikacijo oz. spletom (angl. Web).
Podobno skoraj kot sinonim uporabljamo termina odjemalec HTTP ter spletni
brskalnik (angl. Browser). Slednji vključuje vse funkcije odjemalca HTTP, a poleg
tega zagotavlja še številne druge. Te so uporabniški vmesnik programa, začasna
shramba naloženih spletnih virov, sestavljanje iz različnih virov in izris spletne
vsebine ter izvajanje programske kode JavaScript (JS) za manipuliranje trenutno
izrisane spletne vsebine. Odjemalec HTTP pa je le tisti del programske opreme, ki
tvori in pošilja zahtevke HTTP ter sprejema dogovore od strežnika HTTP. Delujoč
odjemalec HTTP je lahko izredno enostaven, zapisan npr. kot nekaj vrstic
programske kode za mikrokrmilnik v razvojem ogrodju Arduino.
Podobno razmejitev moramo poznati pri strežnikih HTTP in spletnih strežnikih
(angl. Web Server). Slednji opravljajo nalogo strežnika HTTP, hkrati pa omogočajo
npr. modularno dodajanje funkcij spletnemu strežniku, kontrolo dostopa do virov,
izvajanje progra mske kode na strežniku, ki dinamično gradi vire. Spletni strežniki
38 S pojmom multimedijski merimo na vsebine, ki vključujejo besedilo, slike,
strujane avdio in video elemente, 3D in prikaze virtualne resničnosti. Realno časovni
vidik pa pri aplikacijah dodatno izpostavlja zahtevo po nizki latenci, npr. za realno -
časovne ko nferenčne sisteme ali interaktivne video igre.
94
## p119
8 Internetne aplikacije
so prilagojeni za raznolike podpore spletnih aplikacijam (npr. spletni strežnik
Apache) ali za učinkovito obravnavo velikega števila sprejetih zahtevkov HTTP (npr.
spletni strežnik Nginx) .
Odjemalec HTTP od strežnika zahteva vire. Strežnik HTTP sledi načelom delovanja
komunikacije -odjemalec -strežnik (poglavje 8.1) ter zahtevek obdela in vrne
zahtevani vir ali ustrezno obvestilo o napaki, če zahtevka ne more obdelati na
pričakovan način 39. Pri tem kot navodilo odjemalcu, kako , od kod in kateri vir
zahtevati, služi enoviti naslov vira (angl. Uniform Resource Locator, URL) (poglavje
8.3.1).
8.3.1 Enoviti naslov vira - URL
E notni naslov vira je standar diziran način naslavljanja virov v Internetu. Opredeljen
je kot primer (še splošnejšega) enovitega identifikatorja virov (angl. Uniform
Resource Identifier, URI) [30] . Enovitost pri tem vključuje več vidikov. Način
naslavljanja in struktura URL sta standardiziran a in enaka za vse vire na Internetu.
Naslavljaje ne omejuje tipa vsebine vira (angl. Content Type) ali komunikacijskega
protokola za dostop do vira. To zagotavlja, da različna programska oprema za
internetne aplikacije (spletni strežniki, brskalniki, mobiln e aplikacije) lociranje virov
interpretira na enak način.
S plošno strukturo URL sestavljajo:
 • Aplikacijski komunikacijski protokol s katerim odjemalec dostopa do
 strežnika, ko od njega zahteva izbrani vir. Pogosti protokoli v URL za spletne
 so HTTP, HTTPS ali WS (angl. WebSocket). Internetne aplikacije pa lahko v
 URL uporabljajo tudi druge, manj pogoste aplikacijske protokole, npr. S IP.
 • Domensko ime strežnika , kjer se vir nahaja. Namesto domenskega imena,
 lahko v URL -ju uporabimo tudi naslov IP strežnika. Ob rabi domenskega
 imena, mora odjemalec, ki na podlagi URL tvori in pošlje zahtevek na
 strežnik, s protokolom DNS najprej domensko ime preslikati v naslov I P.
 • Transportna vrata na strežniku , na katerih zahtevke odjemalcev pričakuje
 strežniški aplikacijski proces. Za uveljavljene internetne storitve strežniki
 praviloma uporabljajo splošno znana vrata (glej poglavje 7.1.1), npr. spletnih
 vrata 80 za protokol HTTP ali 443 za HTTPS.
 • P ot do vira na strežniku. Strežnik ima lahko za večjo preglednost in
 sistematično urejanje pravic dostopa svoje vire urejene v drevesno strukturo,
 ki pogosto enostavno odraža ureditev map in podmap, kjer so shranjeni viri
 na strežniku. Pot do vira na strežniku sestavlja lokalna umestitev v drevesno
 strukturo (oz. podmapo v datotečnem sistemu) ter ime vira.
Pri statičnih virih je ime vira pogosto ime datoteke na strežniku, v kateri je
shranjena vsebina vira. Pri dinamičnih virih pa s potjo oz. z imenom vira
opredeljujemo programsko kodo na strežniku, ki vsebino dinamičnega vira ob
prejetem zahtevku zgradi sproti. Iz imena vira ne moremo zanesljivo sklepati, če je
ta na strežniku shranjen statično ali se zgradi dinamično.
39 Na primer, če odjemalec zahteva neobstoječ vir ali nima pravice dostopa do
zahtevanega vira.
95
## p120
8 Internetne aplikacije
 Slika 38 : Struktura URL
 Spletni brskalnik iz podanega URL tvori ustrezen zahtevek HTTP za
 pridobitev tega vira. URL opredeli, kako, od kod in kateri vir pridobiti.
Slika 38 prikazuje zapis URL. Strežnik z virom ima domensko ime vaje.ltfe.org . D o
vira na strežniku lahko odjemalci dostopajo z aplikacijskim protokolom HTTP,
strežniški proces se odziva na transportnih vratih 80. Pot do vira na strežniku je
slike/ logo.gif , ime vira pa logo.gif.
Slika 39 prikazuje URL dinamično grajenega vira imenik.php, ki je na istem
strežniku kot slike/logo.gif. Vir imenik.php je programska koda – v tem primeru v
programskem jeziku PHP – ki ob klicu zgenerira vsebino vira. Dinamičnemu viru
lahko v URL podamo tudi vhodn e spremenljivke, ki jih koda vira upošteva ob
izvajanju. Primer vira imenik.php prejme spremenljivko z imenom user in
vrednostjo spremenljivke Rok. Spremenljivke viru v URL dodajamo za ločilnim
znakom ? v obliki ključ -vrednost (angl. Key -Value). Navedemo lahko več
spremenljivk, tako da jih ločimo z ločilnim znakom &, npr.
user=Rok&department=FE.
Tak način podajanja spremenljivk viru se imenuje kodiranje v URL (angl. URL
E ncoded). Omejen je z velikostjo spremenljivk (zaradi omejene dolžine oz. števila
znakov v URL) in lahko predstavlja tveganje pri zasebnosti, saj so vrednosti
spremenljiv vidne.
 Slika 39 : Dodatne spremenljivke v URL za tvorbo vira
96
## p121
8 Internetne aplikacije
URL torej določa, na katerem strežniku se vir nahaja, na kakšen način lahko
odjemalec od strežnika vir zahteva, opredeli, kje na strežniku se vir nahaja, ter
imenuje izbrani vir. Če vir to potrebuje, lahko URL opredeli tudi dodatne
spremenljivke, ki jih st režnik uporabi pri dinamični izdelavi vira.
8.3.2 HTT P in WebSocket
Aplikacijski protokol HTTP za komunikacijo med odjemalcem in strežnikom HTTP
nastopa v treh inačicah. HTTP 1.1 (RFC 7230 -7235), HTTP 2 (RFC 7540) in HTTP 3 (RFC
9114) imajo enake pomene (semantika) zahtev in odgovorov HTTP . Razl ikujejo se v
načinu zapisa glav in predvsem transporta sporočil med odjemalcem in
strežnikom.
Inačica HTTP 1.1 uporablja transportni protokol TCP in glave sporočil HTTP v
besedil ni obliki . Tudi inačica HTTP 2 uporablja TCP, dele sporočil HTTP pa dodatno
enkapsulira v binarn e aplikacijsk e okvir e. Ti okviri lahko nosijo podatke glav
sporočil, nastavitve ali pa vsebino. Z binarnimi okviri učinkovito združimo prenose
različnih tipov podatkov prek iste seje TCP. Inačica HTTP 3 za transport uporablja
kombinacijo protokolov UDP in QUIC ( angl. Quick UDP Internet Connections ), RFC
9000 . To zmanjšuje latence pri aplikacijskih interakcijah in povečuje učinkovitost
transporta . Za razliko od TPC ali UDP, QUIC ni del operacijskega sistema, temveč
posamezne aplikacije na končni napravi, npr. spletnega brskalnika. V transport
prek UDP dodaja mehanizme za kontrolo toka in preprečevanje zasičenja ,
podobne tistim v TCP, ter obvezno enkripcijo s TLS.
Ker so pomeni sporočil HTTP pri vseh inačicah enaki, v nadaljevanju uporabljamo
zglede za inačico HTTP 1.1. Podobno velja tudi za protokol HTTPS (angl. HTTP
Secure). Pri slednjem sploh ne gre za nov protokol, temveč za transport HTTP (brez
S) sporočil prek seje TLS in osnovnega transporta s TCP (ali UDP pri HTTP 3). Za
podrobnejšo razlago glej poglavje 7.2.
Protokol HTTP ne ohranjanja stanja med odjemalcem in strežnikom (angl.
Stateless). Deluje torej nepovezavno, zaporedni zahtevki odjemalca po istem viru
so popolnoma neodvisni in strežnik vsakega ponovno obdeluje na enak način. Ta
osnovni način nepovezavneg a delovanja je sicer enostaven, v sodobnih spletnih
aplikacijah pa pogosto neučinkovit. Zato so se s časom razvili mehanizmi, ki
protokolu HTTP dodajajo povezavno naravo.
Primer takšnega mehanizma so piškotki (angl. Cookie), kjer strežnik in odjemalec
s polji v glavi sporočil označita pripadnost aplikacijski seji ter podata spremenljivke,
potrebne za uporabo te seje. Kaj točno seja počne , je nato prepuščeno razvijalcu
spletne aplikacije, ki sprogramira zaledni del na strežniku ter uporabniški del z
JavaScript v odjemalcu.
Drugi primer povezavnosti je spletni vtičnik WebSocket. Gre za (opcijsko)
nadgradnjo (angl. Upgrade) komunikacije , za katero se v posamezni aplikacijski
interakciji lahko dogovorita odjemalec in strežnik HTTP. Po prehodu iz HTTP v
komunikacijo WS stoga ločitev vlog na odjemalca (ki generira zahtevke) in
strežnik a (ki generira odgovore) odpade. Obe komunicirajoči strani lahko namreč
v WS podatke drugi pošiljata enakovredno, tudi brez predhodnega zahtevka. WS
uporablja drugačno obliko PDU kot HTTP. Glave sporočil WS so enostavnejše in
97
## p122
8 Internetne aplikacije
sporočila praviloma krajša kot pri HTTP. To poveča učinkovitost aplikacijskega
prenosa in boljšo odzivnost aplikacije.
8.3.2.1 S poročil a HTTP
Sporočila HTTP so lahko zahteve ali odgovori. Obema je skupna osnovna sintaks a.
Sporočilo sestavlja glava in telo.
Glava je tekstovne oblike, urejena v več vrstic. Prva je vrstica zahtevka (angl.
Request Line) oz. odgovora , ki opredeli metodo (glej poglavje 8.3.2.3 ) in pot do
zahtevanega vira na strežniku . Nadaljnje vrstice nosijo dodatne parametre, ki
podrobneje opredelijo kontekst zahtevka za prilagajanje odgovora s strežnika.
Dodatni parametri so zapisani v obliki ključ -vrednost, npr. za opredelitev
domenskega imena za strežbo vsebine, določitev tipa vsebine, ki jo odjemalec
lahko sprejme v odgovoru ali podajanje lastnosti brskalnika, ki je zahtevo generiral
in bo uporabniku prikazal vsebino odgovora.
Glavo in telo sporočila ločuje prazna vrstica.
Telo sporočila je opcijsko. Odgovori HTTP tipično imajo telesa, saj v njih s strežnika
na odjemalec prenašamo zahtevani vir . Tudi zahtevek lahko ima telo. V njem
odjemalec podatke nalaga na strežnik (angl. Upload). Nekateri zahtevki HTTP
telesa ne potrebujejo. Sestavlja jih le glava in obvezna ločilna prazna vrstica.
8.3.2.2 Zahte vki HTTP
Slika 40 40 prikazuje primer zahtevka HTTP. Sestavljajo ga tri vrstice. Prvi dve vrstici
staglava zahtevka, tretja je obvezna ločilna vrstica. Ta zahtevek nima telesa.
 1. GET /slike/logo.gif HTTP/1.1
 2. Host: vaje.ltfe.org
 3. [prazna vrstica]
 Slika 40 : Primer zahtevka HTTP 1.1
URL, ki je v brskalniku podlaga temu zahtevku na sliki, je
http://vaje.ltfe.org/slike/logo.gif . V URL -ju manjka zapis o vratih na strežniku (npr.
:80), zato to vrednost določi brskalnik, ki pri tem uporabi privzeto vrednost za vrata
pri protokolu HTTP.
V vrstici zahtevka (prva vrs tica) je opredeljena metoda zahtevka (GET), pot do
zahtevanega vira (slike/logo.gif ) in inačica uporabljenega komunikacijskega
protokola (HTTP/1.1). Druga vrstica podaja spremenljivko Host, ki ima v tem primeru
vrednost vaje.ltfe.org. Ker lahko isti spletni strežnik streže vsebine za več različnih
domen, s to vrstico opredelimo ime izbra ne domene.
P rotokol HTTP poleg vrstice zahtevka , polja Host in prazne ločilne vrstice ne
zahteva drugih obveznih elementov v glavi. Praviloma pa je v glavo vključenih še
več dodatnih polij.
40 Številke vrstic v prikazu niso del vsebine zahtevka.
98
## p123
8 Internetne aplikacije
Splošn a polja glave (angl. General Header ), npr. Cache -Control, Connection ,
vsebujejo metapodatke o sami zahtevi, kot so pravila predpomnjenja ali trajnost
povezave. Polja, specifična za zahtevek, (angl. Request -specific), npr. Host, User -
Agent, Authorization ali Cookie, določajo domensko ime ciljn ega strežnik a,
podrobnosti o odjemalcu ali podatke za nadzor dostop do vira. Za zahtevek
specifični so tudi p iškotki (angl. Cookie) . S o mehanizem, s katerim spletni
odjemalec in strežnik vodita aplikacijsko sejo . Polja glave za predstavitev vsebine
(angl. Representation), Content -Type ter Content -Length , opisujejo telo sporočila,
na primer tip podatkov in dolžino. Glave za sprejem/ dogovarjanje (angl.
Accept/Negotiation), npr. Accept, Accept -Language, Accept -Encoding , strežniku
sporočajo, v katerih formatih lahko odjemalec sprejme vsebino. Druge vrstice glave
omogočajo še preverjanje, ali se je vir od zadnjega zahtevka spremenil, in s tem
preprečujejo nepotrebne prenose.
8.3.2.3 Metode zahtevkov HTTP
Prvi element v vrstici zahtevka je metoda (angl. Method), ki strežniku pove, na
kakšen način naj ravna z virom, navedenim v zahtevku. Upravitelj strežnika določi,
katere metode strežnik podpira. Podprte metode se lahko razlikujejo za vsak
posamezni vir na strežniku.
Izvedba metod ni privzeta, omogočiti jo moramo v nastavitvah strežnika. P odpora
izvajanju nekaterih metod je praviloma pogojena tudi z avtentikacijo uporabnika
in preverjanjem njegovih pravic, zlasti v primeru metod za brisanje in kreiranje
novih virov na strežniku.
Tipične metode HTTP so:
 ▪ GET - osnovna metoda, ki od strežnika zahteva vsebino vira. Zahtevek z
 metodo GET ima le glavo in nima telesa,
 ▪ POST – omogoča nalaganje vsebine z odjemalca na strežnik za kreiranje
 novega vira ali za dostavo vsebine zahtevka dinamičnemu viru. Zahtevek
 POST ima telo. Če je vir dinamičen, vir vsebino zahtevka prejme kot vhodni
 podatek in jo obdela ,
 ▪ PUT – omogoča nalaganje vsebine z odjemalca na strežnik ter kreiranje
 novega ali zamenjavo vsebine obstoječega vira. Zahtevek PUT ima telo.
 Strežnik lahko vsebino telesa zapiše kot novo vsebino vira na strežniku ,
 ▪ DELETE – izbriše vir, naveden v zahtevku ,
 ▪ OPTIONS odjemalcu vrne seznam vseh metod, ki jih strežnik podpira.
Metoda ni določena z URL. Metodo zahtevka ob njegovi generaciji določi
odjemalec. S tem določi pomen (angl. Semantics) zahtevka oz. sporoči, kaj želi, da
bi se ob zahtevku z virom zgodilo – npr. zahtevamo vsebino vira, spremenimo
vsebino vira, ga novo kreiramo ali izbrišemo.
99
## p124
8 Internetne aplikacije
 Metodi GET in POST delujeta enako, če z njima zgolj zahtevamo vir od
 spletnega strežnika. Razlikujeta se, ko bi v zahtevi strežniku radi podali še
 dodatne podatke.
 Metoda GET je pri tem zelo omejena , ker zahteva GET nima telesa . Manjše
 parametre lahko sicer vključimo v sam URL - Slika 39 - in se prenesejo v glavi
 zahtevka. Parametri in nj ihove vrednosti v URL ostanejo vidni, tudi če
 uporabljamo varno inačico HTTPS.
 Zahteva POST ima telo, kamor lahko shranimo poljubne podatke. Tip in
 velikost podatkov nista omejena kot pri GET. Raba varne inačice HTTPS
 podatke v telesu šifrira in onemogoči nepooblaščen dostop do njih.
8.3.2.4 Odgovori HTTP
Slika 4141 prikazuje primer odgovora HTTP. Sestavlj a ga devet vrstice. Prv ih sedem
vrsticje glava odgovora, osma je obvezna ločilna vrstica. Vrstica 9 je vsebina oz. telo
odgovora. V tem primeru gre za vsebino vira, ki je enostavna spletna stran, zapisana
v jeziku HTML.
 1. HTTP/1.1 200 OK
 2. Date: Sat, 23 August 2025 22:38:34 GMT
 3. Server: Apache/2.4.65 (Unix) (Red-Hat/Linux)
 4. Last-Modified: Wed, 08 Jan 2025 23:11:55 GMT
 5. Content-Length: 117
 6. Connection: close
 7. Content-Type: text/html; charset=UTF-8
 8. [prazna vrstica]
 9. <html><head><meta charset="utf-8">
 <title>UKS</title></head><body><h1>
 Uvod v komunikacijske sisteme</h1></body></html>
 Slika 41: Primer odgovora HTTP 1.1
V vrstici odgovora (angl. Reponse Line) je podana inačica uporabljenega
komunikacijskega protokola (HTTP/1.1) ter statusna koda (200 OK), ki označuje
rezultat obdelave zahtevka pri tvorbi odgovora. Prazna vrstica je obvezna.
Zaključuje glavo odgovora in nakazuje začetek telesa.
41 Številke vrstic v prikazu niso del vsebine odgovora.
100
## p125
8 Internetne aplikacije
Statusne kode odjemalcu v vrstici odgovora nakažejo status reševanja zahtevka, ki
je vodilo do prejetega odgovora. Kode so trimestna števila. Prva cifra v številu
opredeljuje tipodgovora:
 ▪ 1xx – obdelava zahtevka je v teku. Koda 101 npr. nakazuje strežnikov predlog
 za nadgradnjo komunikacije HTTP v WS.
 ▪ 2xx – uspešna izvedba zahtevka. Koda 200 sporoči, da v odgovoru pošilja mo
 zahtevani vir, koda 201 pa, da je bil vir uspešno na novo kreiran.
 ▪ 3xx – preusmeritve. Z njimi strežnik sporoči, da je bil zahtevani vir
 nadomeščen oz. prestavljen ter tipično odjemalca usmeri na ustrezen nov
 URL.
 ▪ 4xx - napaka na strani odjemalca, zaradi katere strežnik zahtevka ni mogel
 obdelati po pričakovanjih. Tipični primer je koda 404, ki sporoči, da je
 odjemalec zahteval vir, ki na strežniku ne obstaja. 401 pove, da vir sicer
 obstaja, a da odjemalec nima pravice dostopa do njega.
 ▪ 5xx - napake na strani strežnika. Strežnik v tem primeru zahtevek prejme,
 začne z njegovo obdelavo, a te ne more ustrezno izvesti. Koda 500 se pojavi,
 npr. ko strežnik izvaja dinamično generiranje vira s poizvedbo v podatkovno
 bazo na strežniku, pri tem pa ba za trenutno ni delujoča.
 Strežnik vrne odgovor HTTP, tudi če obdelava na strežniku ni bila uspešna. V
 odgovoru sicer ni pričakovanega rezultata, je pa pojasnilo odjemalcu, ki lahko
 nato ustrezno ukrepa.
 Odgovora sploh ni v primeru, če med obema ne deluje npr. transport ali
 omrežna komunikacija.
Statusne kode so torej pomemben indikator odjemalcu, kako ravnati naprej, zlasti
v primerih, če obdelava zahtevka ni potekala v celoti skladno z odjemalčevimi
pričakovanji. Natančen pomen statusnih kod je opredeljen v priporočilih za HTTP.
Ostala polja glave odgovora delimo na več razredov, na splošna, specifična za
odgovor, povezana z vsebino odgovora in kodiranje m , ter polja za avtentikacijo in
varnost, preusmeritve in začasno hrambo (angl. Cache) odgovorov.
Polja glave odgovora na sliki podajajo dodatne informacija o strežniku in
zahtevanemu viru. Vrstica 3 podaja inačico programske opreme strežnika HTTP, 4
datum zadnje spremembe vira, 5 dolžino telesa v Bytih, 6 nakazuje, da strežnik po
poslanem odgovoru zaključi transportno sejo, 7 opredeljuje tip vsebine in način
njenega kodiranja.
101
## p126
8 Internetne aplikacije
8.3.2.5 HTTPS
Slika 42 prikazuje protokolni sklad pri rabi HTTPS. Pri tem protokol HTTP ostaja
nespremenjen, v transportni sloj pa je dodan TLS. Ta poskrbi za enkripcijo celotnih
HTTP sporočil, to je glave in telesa, zahtevkov in odgovorov.
 Slika 42 : Protokolni sklad HTTPS
Komunikacija med odjemalsko napravo in strežnikom torej poteka tako, da
odjemalec najprej vzpostavi transportno sejo s TCP med svojim in vtičnikom za
HTTPS na strežniku. Poznana vrata strežnika HTTPS so 443. Nato v tej seji TCP
vzpostavi sejo TLS, prek kat ere posreduje svoje zahtevek in prejme odgovor. Tak
način posredovanja zagotovi visoko stopnjo zasebnosti (angl. Privacy), saj so pred
nepooblaščenimi vpogledi varna vsa sporočila HTTP in v celoti – glava in telo.
Tudi pri rabi WebSocket je delovanje enako, le da se po vzpostavitvi seje TLS
dodatno z dogovarjanjem in z ustreznim sporočili HTTP aplikacijska komunikacija
nadgradi v WS. Glede zagotavljanja zasebnosti oz. varnosti komunikacije pa razlik
ni.
8.3.2.6 WebSocket
Pri HTTP odjemalec vedno začne komunikacijo, strežnik pa le odgovori.
Transportna p ovezava je pri tem običajno kratkotrajna , pogosto le en zahtevek in
en odgovor, čeprav jo HTTP/1.1 in novejše različice lahko ohranijo odprto. Ta način
aplikacijske interakcije je uporaben zlasti v primerih, kjer podatki večinoma tečejo
od strežnika do odjemalca po posameznih zahtevah.
WebSocket pa omogoča polni dvosmeri prenos , saj lahko tako odjemalec kot
strežnik pošiljata sporočila kadar koli. Po začetnem rokovanju (angl. Handshake) s
HTTP se povezava nadgradi v trajen kanal, ki omogoča sprotno komunikacijo. Zato
je WS primeren za spletne aplikacije, ki vključujejo klepete , neskončne sprotne
posodobitve ali strujanje vsebine. Ker gre pri WS za nadgradnjo komunikacije
HTTP, uporablja ista transportna vrata na strežniku.
Na enak način kot pri HTTPS pretvorimo WS v varno obliko WSS (angl. WS Secure ,
WSS ).
102
## p127
8 Internetne aplikacije
8.3.3 Spletne vsebine in spletne aplikacije
8.3.3.1 Spletne vsebine
Protokol HTTP je bil zasnovan za prenos besedilnih virov z zapisi v hiptertekstnem
označevalnem jeziku (angl. HyperText Markup Language, HTML). Danes pa
prevladujoči način za izmenjavo poljubnih digitalnih virov. Protokol HTTP
opredeljuje tip zahtevane oz. posredovane vsebine (angl. Content Type) in ga lahko
označi v glavah sporočil HTTP.
Protokol HTTP loči pet osnovnih tipov vsebin:
 ▪ text – besedilni viri, vključno navadnimi besedilnimi dokumenti, zapisi
 HTML, kodo JavaScript.
 ▪ image – slike v različnih formatih.
 ▪ audio – avdio zapisi v različnih formatih.
 ▪ video – video zapisi v različnih formatih.
 ▪ application – vsi ostali tipi virov, ki ne sodijo v prej naštete. Tip Application
 vključuje tudi dokumente pdf, stisnjene datoteke (npr. zip).
Oznaka tipa omogoča strežniku, da v odgovoru vrne vir v obliki (tip vira), ki
odjemalcu najbolj ustreza. Odjemalcu omogoča, da po sprejemu z virom ravna
naj bolj ustrezno. Če je tip vira text/html, bo brskalnik tak vir uporabniku prikazal.
Če bi bil tip application/zip, pa bi uporabniku verjetno raje ponudil možnost
shranjevanja vira na lokalni disk.
 text/html
 text/javascript
 image/gif
 application/pdf
 application/zip
 Slika 43 : Primeri tipa in podtipa vira pri HTTP 1.1
Osnovni tip vira je dodatno opredeljen s podtipom . Slika 43 kaže nekaj primerov
tipov in podtipov vsebin. V sporočilih HTTP lahko poleg tega dodamo še
podrobnejše parametre za opredelitev vsebine, npr. način kodiranja vsebine. Slika
44 kaže primer takšnega zapisa v glavi sporočila HTTP, kjer za besedilni dokument
navajamo še njegovo kodiranje.
 Content-Type: text/html; charset=utf-8
 Slika 44 : Primer opredelitve tipa in podtipa vira v sporočilu HTTP 1.1
Viri različnih tipov in podtipov so temelj spletnim vsebinam in spletnim
aplikacijam. V spletnih aplikacijah uporabnik s spletnim brskalnikom dostopa do
virov na spletnih strežnikih. Brskalnik z zahtevki pridobi vire in z njimi izrisuje
podobno spletne aplikacije. Pri izdelavi spletnih vsebin prednjačijo sledeče vrste
virov:
103
## p128
8 Internetne aplikacije
 ▪ B esedilni dokument i HTML omogočajo podajanje vsebine ( zapisano
 besedilo v strani), njeno strukturiranje (ureditev v poglavja, odseke, tabele,
 sezname) in oblikovanje (npr. nastavitev oblike besedila, barve, poravnave).
 Strukturiranje in oblikovanje v strani HTML dosežemo z uporabo značk (angl.
 Tag).
 ▪ Oblikovne predloge (angl. Cascading Style Sheet, CSS) so besedilni
 dokumenti, ki združujejo oblikovna izhodišča za eno ali več strani HTML. Z
 zbirko oblikovnih pravil v ločenem dokumentu poenostavimo izdelavo in
 spremembe bolj razvejanih spletnih strani.
 ▪ Programska koda v jeziku JavaScript je tudi lahko zbrana v ločenih
 besedilnih dokumentih, ki jih kot vir s strežnika zahteva odjemalec. Koda
 JavaScript se interpretira v brskalniku in omogoča manipulacijo v brskalniku
 prikazane vsebine ter komunikacijo z spletnimi strežniki v ozadju. JavaSc ript
 je ključni mehanizem za interaktivnost spletne vsebine pri uporabniku.
 Brskalnik predstavlja peskovnik (angl. Sandbox) za varno izvajanje
 programske kode na uporabnikovem računalniku. Če uporabnik eksplicitno
 ne dovoli drugače, so možnosti delovanja kode JavaScript omejene na
 brskalnik oz. spletno stran, ki kodo uporablja.
 ▪ St rukturirane vsebine , pogosto v obliki JavaScript opisov objektov (angl.
 JavaScript Object Notation Language , JSON ), niso namenjene
 neposrednemu prikazu v spletni strani, temveč predvsem učinkovitemu
 prenosu podatkov med zalednimi strežniki in kodo JavaScript v odjemalcu.
 Ta koda nato obdeluje in uporabi vsebino, ki je v brskalnik prišla v obliki
 JSON.
 ▪ Multimedijskih gradniki kot so slike ter audio in video zapisi.
Vsem tem raznovrstnim gradnikom spletnih vsebin je skupen prenos s strežnikov
z aplikacijskim komunikacijskim protokolom HTTP (poglavje 8.3.2).
8.3.3.2 Spletn e aplikacij e
Spletne aplikacije so programske rešitve, do katerih uporabniki dostopajo prek
spletnih brskalnikov. Vsebine oz. uporabniški vmesniki spletnih aplikacij niso
statični, ampak jih v veliki meri sproti gradi in prilagaja programska koda spletnih
aplikacij. Pr ogramsko kodo spletne aplikacije delimo na prednji (angl. Frontend) in
zaledni (angl. Backend). Prednji in zaledni del spletne aplikacije komunicirata s
protokolom HTTP.
Ker se izvaja na strežnikih in ne v brskalniku, zaledni del procesiranja spletnih
aplikacij pogosto imenujemo tudi strežniški (angl. Server Side). Prednji del pa na
 podoben način imenujemo tudi
 odjemalski (angl. Client Side).
 Primeri bolj pogostih programski
 Zaledni del teče na strežnikih, ki
 jezikov za izdelavo zalednih delov
 servirajo statične ali dinamične
 spletnih aplikacij so PHP, Java in C#,
 spletne vire. Sodobne spletne
 lahko tudi Python ter ob uporabi
 aplikacije za izdelavo dinamičnih
 NodeJS tudi JavaScript. Za vsak jezik
 virov uporabljajo različne
 obstajajo različna programska
 programske jezike in programska
 ogrodja, npr. Express.js, Django,
 ogrodja (angl. Framework). Za
 Flask, ASP.NET Core ali Ruby on Rails.
 enostavnejš e dinamične vire izbira
 okolja v zalednih sistemih ni bistvena.
104
## p129
8 Internetne aplikacije
Pri zahtevnejših, zmogljivejših in zelo obremenjenih zalednih delih, pa k uspešnosti
delovanja spletne aplikacije bistveno pripomore pravilna izbira izhodišč za razvoj
zalednega dela aplikacije.
Programska koda prednjega dela je zapisana v jeziku JavaScript in se izvaja v
brskalniku. Skupaj s spletnimi vsebinami sestavlja uporabniški vmesnik do spletne
aplikacije. Možnosti za izbiro programskega jezika kot pri zalednih delih tukaj
nimamo. Programska koda JavaScript v brskalniku lahko manipulira vsebino virov,
ki jih je brskalnik pridobil s strežnika. Takšna manipulacija ne potrebuje
komunikacije z zalednimi strežniki, zato je primerna tudi za operacije, ki zahtevajo
minimalno latenco in visoko odzivnost. Tako npr. implementiramo pojasnila oz.
namige (angl. Tooltip), ki se izpisujejo ob preletu kazalca miške prek različnih delov
splet ne vsebine.
Programska koda JavaScript v brskalniku pa lahko komunicira z zalednim delom
aplikacije, od tam pridobiva vsebino, ki jo dodaja v izrisano stran v brskalniku ali
drugače procesira. Primer takšne uporabe so enostranske aplikacije (angl. Sigle
Pa ge Application) ali pretakanje prek HTTP (angl. HTTP Streaming).
8.3.3.3 Arhitekture za izvajanje spletnih aplikacij
Osnovn o arhitekturo za izvajanje spletni aplikacij sestavlja spletni strežnik in
odjemalci, tipično spletni brskalniki. Strežnik hrani statične in generira dinamične
vire, ki sestavljajo spletne strani oz. tvorijo spletno aplikacijo.
Sodobne, velike, globalne spletne aplikacije pa zahtevajo znatno bolj kompleksno
arhitekturo in niz raznolikih strežnikov v zaledju. Namen takšne arhitekture je
porazdeliti globalne zahtevke odjemalcev, zagotoviti visoko razpoložljivost
aplikacije in nizke latence pri delovanju. Hkrati pa vključuje tudi obrambne
mehanizme pred kibernetskimi napadi, zlasti za varovanje spletnih aplikacij na
aplikacijski ravni (angl. Web Applicaion Firewall, WAF) in porazdeljenimi napadi za
onemogočanje storitev (angl. Distri bute Denial of Service, DDoS). Tipični odjemalci
teh spletnih zalednih delov niso le spletni brskalniki, ampak v veliki meri tudi
mobilne aplikacije.
Prva stopnja je globalno razporejanje obremenitev. Tega dosežemo z
razporejanjem na nivoju DNS (glej poglavje 8.2.3 ), oziroma z aplikacijskim
globalnim razporejanjem (angl. L7 Load Balancing) . Odjemalčevi zahtevki se s tem
usmerijo v geografsko regijo, ki je uporabniku blizu. S tem razporedimo
obremenitve in hkrati minimiziramo latence pri komunikaciji prek omrežij IP.
Statični viri se odjemalcu pri tem postrežejo iz robnih strežnikov (angl. Edge Cache).
Robni strežniki se nahajajo pri ponudnikih dostopa do interneta, torej blizu
končnega uporabnika. Te vire lahko na robne strežnike aplikacija naloži v naprej,
pri tem pa za večjo učinkovitost uporabi omrežje za distribucijo vsebin (angl.
Content Distribution Network). CDN je sicer tudi omrežje s komunikacijskih
protokolom IP, vendar je izrazito namensko in prilagojeno distribuciji ogromnih
količin podatkov na znane končne točke . Robne strežnike in namenski CDN
pogosto uporabljajo veliki ponudniki pretočnih vsebin, npr. Google za Youtube ali
Netflix.
Dinamičn i vir i so v zalednem delu aplikacije tipično dostopni prek spletnih
aplikacijskih programskih vmesnikov (angl. Application Programming Interfaces,
API). Tudi vire v API -jih lociramo z URL -ji ter do njih dostopamo s spletnimi
105
## p130
8 Internetne aplikacije
komunikacijskimi protokoli. Za razliko od klasičnih spletnih strežnikov, API -ji
strežejo dinamične vire v strukturiranih oblikah zapisa. Strežniki API so
najpogosteje specializirani in zagotavljajo posamezno storitev, ki je nato vključena
v delovanje splet ne aplikacije. Raba spletnih API -jev omogoča, da posamezno
zaledno storitev delimo z različnimi razvijalci spletni aplikacij. Sistem Google Maps
npr. omogoča, da v lastno spletno aplikacijo vključimo uporabo spletnih
zemljevidov. Razvijalec aplikacije pri tem storitve zemljevida ne implementira sam,
ampak prek API -ja uporabi obstoječo storitev drugega ponudnika. Do spletnih API -
jev lahko dostopajo brskalniki končnih uporabnikov ali pa aplikacijska koda na
drugih zalednih strežnikih. Zato so bistveni za medsebojno povezovanje različnih
spletnih aplikacij.
V kompleksnih arhitekturah spletnih aplikacij dostop do API -jev upravljajo API
prehodi (angl. API Gateway), ki lahko zagotovijo enotno politiko kontrole dostopa
do API -jev ter razporejanje zahtevkov med strežniki API . Ti so specializirani za
izvajanje mikro storitev (angl. Micro Service). Arhitektura mikro storitev omogoča,
da izvajanje posamezne storitve ločeno optimiziramo za posebnosti njenega
delovanja. Posameznim mikro storitvam lahko tako zagotovimo učinkovitejši
do stop do objektnih shramb podatkov, jih povežemo z relacijskimi podatkovnimi
bazami ali sporočilnimi sistemi , jim omogočimo velike procesorske zmogljivosti,
namestimo podatkovne baze v pomnilniku in podobno. Razdrobitev zaledne
aplikacijske logike v mikro storitve omogoča tudi učinkovitejšo uporabo
virtualizacije na strežniških sistemih, kjer storitve poganjamo. Poganjanje mikro
storitev s tem narekuje tudi arhitekturo podatkovnih centrov (angl. Data Center),
ki nudijo fizično infrastrukturo za spletne aplikacije.
Sodobne spletne aplikacije med prehodi API in strežniki mikro storitev pogosto
dodajajo arhitekturni vzorec »zaledni del za prednji del « (angl. Backend -for -
Frontend , BFF). BBF generično mikro storitev prilagodi v namensko zaledno
storitev , ki je prilagojena posameznemu tipu odjemalca , npr. spletnemu
brskalniku, mobilni aplikaciji ali vgradni napravi. Prilagoditev lahko vključuje
spremembo nabora in oblike podatkov ali redukcijo števila klicev med odjemalcem
in strežniki API. Uporabniku oz. njegovemu odjemalcu tako zagotovi bolj ustrezne
podatke in poenostavi njegovo interakcijo z zalednim delom.
106
## p131
9 Brezžični komunikacijski sistemi
9 Brezžičn i komunikacijski sistemi
Elektromagnetno (angl. Electromagnetic, EM) valovanje je fizikalni pojav, kjer
pospešeno gibajoči se naboj tvori spreminjajoče se elektro -magnetno polje, ki se
širi (angl.Propagation) stran od izvora. Izvori nekaterih elektromagnetnih valovanj
(npr. svetloba ali sevanje gama) so lahko tudi elektronski prehodi v atomih ali
jedrski prehodi.
V naravi srečujemo elektromagnetna valovanja v širokem spektru frekvenc . Ker sta
narava in možna uporaba elektromagnetnih valovanj pri različnih frekvencah zelo
raznolik i, frekvenčni spekter EMV pogosto umeščamo v tri ključna območ ja:
radijske in mikrovalove, svetlobo ter ionizirajoča sevanja. Ta delitev ni natančno
utemeljena, sajodraža deloma različno fizikalno osnovo EMV (gibanje elektronov
ter elektronski in jedrski prehodi) , kontekst več kot stoletje dolgega tehnološkega
razvoja radijskih komunikacijskih sistemov ter neredko komercialne trende na
področju komunikacijskih sistemov.
Elektromagnetno valovanje ima za človeka različne koristne uporabe. Omogoča
prenos energije na daljavo. S preučevanjem valov, ki jih sevajo npr. zvezde, lahko
 opazujemo vesolje ( astronomski
 teleskopi), z odbojem
 elektromagnetnih valov zaznavamo
 Prenos energije z elektromagnetnim
 objekte (radar) ali določamo pozicijo
 valovanjem se kaže v številnih, zelo
 v zaprtem prostoru .
 različnih vidikih. Vidna svetloba
 človeku omogoča vizualno
 Če v elektromagnetni val vtisnemo
 zaznavanje okolja. Infrardeče simbole, tako ustvarimo brezžični
 sevanje nas greje, ultravijolično pa
 komunikacijski kanal in na daljavo
 opeče.
 prenašamo informacije. Slednje je
 podlaga za brezžične
 komunikacijske sisteme, kjer je
elektromagnetni val nosilni signal, medij za prenos signala pa tipično atmosfera ali
prazen prostor.
Brezžične komunikacijske sisteme delimo na svetlobne in radijske . Svetlobne
komunikacije uporabljajo vidno (angl. Visible Light, VL) , infra -rdečo (angl. Infrared,
IR) in tudi ultravijolično svetlobo. Primeri svetlobnih komunikacijskih sistemov so
npr. enostavna komunikacija na kratke razdalje po standardu Infrared Data
Association, IrDA, komunikacije na dolge razdalje na prostem (angl. Free -S pace
O ptical, FSO) ter brezžična lokalna omrežja z vidno svetlobo (angl. Visible Light
Communication, VLC).
Za radijske komunikacije je zanimivo območ je, ki sega približno 42 od 10 6 Hz do 10 12
Hz. V tem območ ju najdemo številne in zelo raznolike radijske komunikacijske
sisteme in omrežja.
V poglavju 9.1 predstavimo, kaj je elektromagnetno valovanje in kako ga pogojuje
zemeljska atmosfera. Poglavje 9.2 poda osnove radijskih komunikacij, kar vključuje
42 Obstajajo tudi radijski komunikacijski sistemi, ki delujejo na frekvencah že od
nekaj 10 kHz naprej. Srečamo jih npr. v radioamaterskih komunikacijah.
107
## p132
9 Brezžični komunikacijski sistemi
(9.2.1) preučevanje jakosti in frekvenčnih odvisnosti radijskih komunikacij, ( 9.2.2)
osnovno klasifikacijo in namen anten ter ( 9.2.3) ključne značilnosti propagacije
radijskega signala.
9.1 Elektromagnetna valovanja in elektromagnetni
 spekter
Izvor elektromagnetnega valovanja v radijskih komunikacijah je pospešeno
gibajoči se naboj. Tipično gre za nihanje naboja, kar tvori elektromagneti val, EMV.
Slika 45 kaže izmenični generator napetosti, ki ustvarja nihajoči naboj v obeh
odprtih koncih vodnika, priključenega na generator. Nihanje je pospešeno gibanje.
Odprta konca vodnika delujeta kot antena. Antena na sliki seva elektromagnetno
polje v prostor. Frekvenca valovanja jakosti električnega in magnetnega polja je
enaka frekvenci generatorja, ki napaja anteno. Jakost sevanja je odvisna od tipa in
oblike antene. V primeru na sliki je sevanje najmočnejše pravokotno na anteno in
nič v smeri vzdolž antene.
 Slika 45 : Izvor radijskega elektromagnetnega valovanja
Hitrost raz širj anja elektromagnetnega vala je v praznem prostoru konstantna in
enaka svetlobni hitrosti (C) , C=3 ∙108 m/s . Pri radijskih komunikacijah v atmosferi je
le malenkost nižja, zato najpogosteje privzamemo, da je enaka v obeh primerih. Ob
znani hitrosti propagacije je povezava med frekvenco (f) elektromagnetnega
valovanj a in valovno dolžino (λ) določena z enačbo:
 𝑓= 𝐶/𝜆 Enačba 10
Vpliv atmosfere na elektromagnetno valovanje je močno povezan s frekvenco
valovanja. Molekule in atomi v atmosferi lahko pri določenih frekvencah resonirajo
z elektromagnetnim valovanjem, s tem absorbirajo del njegove energije in ga pri
tej frekvenci močno oslabijo. Pri frekvencah ultravijolične svetlobe ali ionizirajočih
sevanj je to za človeka koristno, saj nas atmosfera pretežno ščiti pred njihovimi
škodljivimi posledicami. Pri radijskih komunikacijah pa bi si želeli čim manjšo
absorpcijo za čim boljšo p ropagacijo elektromagnetnega vala skozi atmosfero.
108
## p133
9 Brezžični komunikacijski sistemi
 Uporabo elektromagnetnega
 Človeško oko se je v evoluciji valovanja za komunikacije moramo
 prilagodilo na zaznavanje zato prilagajati značilnostim
 elektromagnetnega valovanja pri atmosfere. Z a radijske komunikacije
 valovnih dolžina h v t.i oknu vidne je zlasti primerno t.i. radijsko okno ter
 svetlobe, kjer je absorpcija atmosfere nekatera manjša okn a v območ ju
 minimaln a in zato vidno zaznavanje milimetrskih in mikrovalov. Okno je
 tam najbolj učinkovito. pri tem del frekvenčnega spektra,
 kjer je absorpcija atmosfer e majhn a.
 Raba elektromagnetnega spektra
izven atmosferskih oken je tudi mogoča, a moramo tam upoštevati bistveno večje
slabljenje elektromagnetnega vala na račun absorpcije .
 Slika 46 : Frekvenčnih spekter elektromagnetnih valovanj
9.2 Radijske komunikacije
Za radijski komunikacijski kanal veljajo vse temeljenje značilnosti komunikacijskih
kanalov, predstavljene v 2.2. Specifična je fizična prenosna pot. Pri radijskih
komunikacijah je to prazen prostor ali zrak. Fizični signal radijskih komunikacij je
elektromagnetno valovanje. Oddajno vezje radijskega oddajnika izseva
elektromagnetni val v prostor skozi anteno. Elektr omagnetni val se širi do
sprejemne antene, ki del oddanega signala sprejme in posreduje v sprejemno
vezje.
9.2.1 Radijsk i signali
Radijske komunikacije delujejo v radijskem, mikrovalovnem in milimetrskem
območju elektromagnetnega spektra. Ta poimenovanja ne določajo popolnoma
natančnih mej med njimi, zato lahko pri prebiranju različnih virov naletimo na
drugačne o predelitve mej .
109
## p134
9 Brezžični komunikacijski sistemi
Radijski spekter sega od nekaj 100 kHz (valovna dolžina 3∙10 3 m) pa do približno 300
MHz (valovna dolžina 1 m) . Tipični primeri brezžičnih komunikacijskih sistemov v
tem delu spektra so različne oblike analogne ga radia ( AM, FM), digitalni radio DAB
in nekatere pomorski ter letalski komunikacijski sistemi. Ključne značilnosti
radijske komunikacije v tem delu spektra so dolgi dosegi (tudi več 100 km), dobro
prodiranje elektromagnetnega valovanja v ovire (npr. v stavbe) ter nizke bitne
hitrosti.
Mikrovalovni frekvenčni spekter sega od 300 M Hz do 30 GHz (valovna dolžina 10 -2
m) . V njem se vrši večina današnjih radijskih komunikacij za mobilna (2G, 3G, 4G in
5G) in brezžična podatkovna omrežja ( Wi -Fi ), Bluetooth, satelitske komunikacije ter
radijski relejni linki. V tem delu spektra je absorpcija signala sicer višj a, na račun
večje pasovne širine pa v komunikacijskem kanalu lahko dosežemo večje bitne
hitrosti. Prodornost skozi ovire je manjša kot v radijskem spektru.
V milimetrski frekvenčni spekter štejejo valovanja pri frekvenc ah med 30 do 300
GHz (valovna dolžina 10 -3 m) . Pri tako visokih frekvencah so dosegi komunikacije
zelo majhni. Minimalna je tudi zmožnost penetracije skozi ovire (signal lahko npr. v
celoti utiša že dež na prenosni poti) , oddajna in sprejemna antena pa morata imeti
direktno vidljivost . Ključna prednost je, da lahko pri tako visokih frekvencah
uporabimo zelo velike pasovne širine in na ta račun (sicer na kratki razdalji)
 dosegamo zelo visoke
 komunikacijske hitrosti.
 S ipanje v radijskih kanalih je lahko
 Poleg slabljenja na račun absorpcije
 tudi koristno. Troposfersko sipanje
 tako omogoča komunikacije na lahko radijski signal slabi tudi zaradi
 geometrijskega širjenja in sipanja. Če
 velike razdalje, ki segajo za obzorje,
 kamor direktni val ne sega. izvorna antena oddaja signal v vse
 smeri v obliki krogle oz. deloma
 usmerjeno v obliki lijaka, z
oddaljenostjo od antene narašča tudi površina, v katero je izvorni signal izsevan.
Moč oz. energija izsevanega valovanja ostaja sicer ne glede na to enaka. Toda delež
le -te, ki ga lahko zajamemo na sprejemni anteni, zato zaradi geometrije slabi
sorazmerno s kvadratom razdalje med antenama. Sipanje (angl. Scattering) je
pojav, ko se valovanje deloma razprši v različnih smereh, ker pri širjenju naleti na
majhne objekte (manjši od valovne dolžine valovanja) ali nehomogenosti v
atmosferi, npr. dežne kapljice ali nepravilnosti v ionosferi.
Radijsko valovanje je poleg slabljenja pri širjenju izpostavljeno še drugim
propagacijskim vplivom. Refleksija (angl. Reflection) je odboj valovanja od objektov,
npr. od stavb ali ionosfere. Elektromagnetnega valovanja ne oslabi, spremeni pa
njegovo smer. Odboji za radijski komunikacijski kanal nimajo izključno negativnih
posledic. Uklon (angl. Diffraction) povzročajo robovi ovir, sprememba smeri
valovanja je precej predvidljiva, energija pa ostane še skoncentrirana v eni smeri.
L om (angl. Refraction) valovanja se zgodi pri prehodu med različnimi mediji, pri
radijski valovih npr. med različnimi plastmi atmosfere. Val pri tem spremeni smer
in hitrost. Kombinacija različnih propagacijskih vplivov lahko pripelje do presiha
signala (angl. Fading). Pri tem se moč signala na račun interferenc med večpotnimi
signali spreminja. Presihanje je lahko hitro ali počasno .
110
## p135
9 Brezžični komunikacijski sistemi
Sodobni antenski sistemi (glej poglavje 9.2.2115) lahko tudi odbite valove izkoristijo
za komunikacijo in z njimi povečajo robustnost delovanja radijskega kanala ter
njegovo kapaciteto.
9.2.1.1 Jakost radijskih signalov
Moč oz. jakost signal a, to je izsevani energijski tok iz antene , merimo v merski enoti
Watt (W) 43.
9.2.1.1.1 Logaritemsko izražanje razmerij moči - dB
V radijskih komunikacijah pri primerjavi moči signalov pogosto uporabljamo
logaritemsko razmerje med dvema vrednost ima moči. Tako določeno razmerje R dB
je brez fizikalne enote, imenujemo ga decibel (dB).
 𝑃2
 ) Enačba 11
 𝑅𝑑𝐵 = 10 ∙ 𝑙𝑜𝑔10 (
 𝑃1
Iz vrednosti R dB , poda ne v decibelih, določimo razmerje moči z:
 𝑃2 ⁄ ⁄
 ⁄ = 10(𝑅𝑑𝐵 10) oz. ) Enačba 12
 𝑃2 = 𝑃1 ∙10(𝑅𝑑𝐵 10
 𝑃1
Tako izraženo razmerje pove, kolikokrat je moč P 2 večja od moči P 1. Iz osnovnih
lastnosti logaritemske funkcije izhaja, da pri je pri pozitivnih vrednostih
logaritemskega razmerja v dB moč P 2 večja od moči P 1, pri negativnih pa manjša.
Če je razmerje med močmi, izraženo v dB, enako nič, potem sta moči P 1 in P 2 enaki.
 Vrednost +3 dB npr. pomeni, da je
 Za inženirski pristop, ki nam daje signal P 2 (približno) dvakrat, pri +20
 občutek za vrednosti moči ter dB pa (natanko) stokrat močnejši od
 omogoča koristna preračunavanja P 1. Vrednost -30 dB pove, da je P 1
 brez kalkulatorja, upoštevamo kar tisočkrat manjši od signala P 2.
 zaokrožitev za + 3 dB na faktor 2,
 Seštevanje več logaritemsko
 čeprav je točna vrednost 1,995…. Oz.
 izraženih razmerij ustreza 44
 zaokrožitev fakorja 2 na +3dB,
 množenju razmerij v teh členih. Če
 namesto na 3,01 dB.
 npr. prenosna pot signal oslabi
 stokrat (-20 dB), nato pa ga
ojačevalnik v sprejemniku ojači štirikrat (+6 dB), je ko nčno razmerje med vhodnim
in izhodnim signalom -20 dB + 6 dB= -14 dB – izhodni signal je oslabljen približno
petindvajsetkrat (oz. natačneje 26,39 krat).
43 Watt je izpeljana enota v Mednarodnem sistemu enot (SI).
44 Ponovo osnovna lastnost logaritemske funkcije.
111
## p136
9 Brezžični komunikacijski sistemi
9.2.1.1.2 Logaritemsko izražanje moči v primerjavi z znano referenco - dBm
Logaritemsko razmerje lahko uporabimo tudi za izražanje moči posameznega
signala, tako da tega primerjamo z izbrano referenčno vrednostjo. Pogosta
referenčna vrednost pri tem je 1 mW, oz. v prejšnji enačbi P 1=1 mW. Tako zapisano
moč P 1 smo sedaj izrazili v dBm. Tudi dBm je brez fizikalne enote, mala črka m pa
pove, da je bila za preračun upoštevanja referenca 1 mW.
 𝑃𝑊
 Enačba 13
 𝑃𝑑𝐵𝑚 = 10 ∙ 𝑙𝑜𝑔10 (
 1 𝑚𝑊)
Preračunavanje iz logaritemskega zapisa z znano referenco poteka po enačbi:
 ⁄
 𝑃𝑊 = 1 𝑚𝑊 ∙10(𝑃𝑑𝐵𝑚 10) Enačba 14
Izraz P dBm =0 dBm npr. pove, da je moč P W enaka referenčni vrednosti 0,001 W , izraz
P dBm =33 dBm pa, da je ta 2 W.
V praktičnih zgledih radijskih komunikacijskih sistemov srečujemo uporabne moči
v izredno širokem razponu vrednosti. Razlikujejo se že oddajne moči, različna so
slabljena pri razširjanju signala in zato tudi moči sprejetega signala .
Tabela 4 prikazuje nekaj tipičnih oddajnih moči v različnih sistemih in vrednosti
sprejemnih moči 45, pri katerih ti sistemi (še vedno) delujejo.
Vrednosti v tabeli so zgolj orientacijski primeri, podrobnejše podajanje teh
vrednosti bi zahtevalo niz dodatnih pojasnil in scenarijev. V 5G je npr. upravljanje
moči urejeno v več močnostnih kategorij, ki so povezane s frekvenčnim območ jem
delovanja 5G ter specifičnim namenom uporabe. Pri sprejemnih močeh navedene
vrednosti sicer še zagotavljajo delovanje sistema, ne izražajo pa dejstva, da je pri
nizki sprejemni moči kapaciteta komunikacijskega kanala takrat nizka. Hkrati je pri
podajan ju sprejemnih moči v celoti prezrt vpliv šumov in s amo visoka sprejemna
moč ni dovolj za visoko kapaciteto . Mobilni terminal lahko pri sprejemnem signalu
–80 dBm z močnimi sosednjimi motnjami deluje slabše kot pri –100 dBm brez
motenj. Ne glede na to pa vrednosti kažejo, da v radijski h komunikacijah v praksi
operiramo z močmi v velikostnem razredu manj kot 1 pW ( -110 dBm) , pa do nekaj
100 kW (80 dBm). Tako širok razpon je dodaten razlog za izražanje in primerjanje
moči v logaritemskem razmerju.
 Pozor: primerjava pokaže tudi, kako pomemben je predznak pri vrednostih
 v dBm. Če bi vaš mobilni terminal sprejemal signal 110 dBm (in ne -110), bi
 branje tega gradiva verjetno zaključili predčasno.
45 Pri tem je zlasti zanimivo opazovati najmanjše moči sprejetega signala, pri
katerih komunikacijski sistemi še vedno delujejo.
112
## p137
9 Brezžični komunikacijski sistemi
 Radijski komunikacijski sistem Oddajne moči Sprejemne
 moči
Bluetooth (BT 5) 0 -20 dBm ≥ -90 dBm
LoRa 10-20 dBm ≥ -148 dBm
Wi -Fi 802.11.n 20 dBm ≥ -90 dBm
GSM terminal ≤ 33 dBm ≥ -105 dBm
5G terminal ≤ 23 dBm ≥ -110 dBm
DAB+ 50 -60 dBm ≥ -95 dBm
FM radio 60 -80 dBm ≥ -70 dBm
AM radio 80 -90 dBm ≥ -70 dBm
Tabela 4: Primeri oddajnih in sprejemnih moči radijskega signali pri nekaterih
komunikacijskih sistemih
9.2.1.2 Nosilna frekvenca in pasovna širina radijskega signala
Na kapaciteto brezžičnega komunikacijskega kanala vplivata tako nosilna
frekvenca kot njegova pasovna širina. Nosilna frekvenca signal umesti v frekvenčni
spekter, pasovna širina pa določa, kakšen signal lahko pri izbrani nosilni frekvenci
oddajamo.
Slika 47 kaže tri signale pri različnih nosilnih frekvencah. Signala pri frekvenci f 1 in f 2
imata enako pasovno širino B, signal pri frekvenci f 3 pa štirikrat večjo.
 Slika 47 : Nosilna frekvenca in pasovna širina signalov
113
## p138
9 Brezžični komunikacijski sistemi
9.2.1.2.1 Vpliv nosilne frekvence na kapaciteto brezžičnega komunikacijskega
 kanala
Vpliv nosilne frekvence na kapaciteto kanala je posreden, pojasnjuje pa ga Friisova
enačba:
 2
 𝐶
 𝑃𝑠𝑝𝑟𝑒𝑗𝑒𝑚𝑛𝑎 = 𝐺𝑜𝑑𝑑𝑎𝑗𝑛𝑖 ∙𝐺𝑠𝑝𝑟𝑒𝑗𝑒𝑚𝑛𝑖 ∙( ∙𝑃𝑜𝑑𝑑𝑎𝑗𝑛𝑎 Enačba 15
 4𝜋∙𝑓∙𝑟)
V enačbi je 𝑃𝑠𝑝𝑟𝑒𝑗𝑒𝑚𝑛𝑎 moč signala pri sprejemu. To je tudi moč, ki nastopa v osnovni
enačbi za kapaciteto komunikacijskega kanala – poglavje 2.2.4 . Večja sprejemna
moč pomeni večjo kapaciteto, vpliv povečanja je logaritemski.
Friisova enačba opisuje razmere v praznem prostoru, kjer slabljenja signala zaradi
absorpcije ni. Enačba pove, da je sprejemna moč linearno odvisna od oddajne moči
𝑃𝑜𝑑𝑑𝑎𝑗𝑛𝑎, dobitkov (angl. Gain) oddajne in sprejemne antene (glej poglavje 9.2.2 ter
kvadratno sorazmerna z obratno vrednostjo produkta nosilne frekvence f in
oddaljenosti med sprejemno in oddajno anteno r. C v enačbi je svetlobna hitrost v
praznem prostoru.
Če v komunikaciji povečamo zgolj nosilno frekvenco, ostale parametre
komunikacije (pasovna širina B, šum, drugi vplivi prenosne poti, razdalja med
antenama) pa ohranimo nespremenjene, se sprejemna moč zniža, s tem pa tudi
maksimalna kapaciteta (brezžičnega) komunikacijskega kanala. V primeru, ki ga
kaže Slika 47 , bi bila kapaciteta kanal pri f 2 štirikrat nižja kot pri f 1, ker je razmerje
med nosilnima frekvencama v primeru enako dva, pasovni širini sta pa enaki.
9.2.1.2.2 Vpliv pasovne širine na kapaciteto brezžičnega komunikacijskega
 kanala
 Večja pasovna širina (B) pomeni
 večjo kapaciteto, kar izhaja
 Praktični pogled na »frekvence« in neposredno iz Shannon -
 kapaciteto Hartleyevega teorema oz. enačbe za
 kapaciteto komunikacijskega
 Višanje nosilne frekvence ima
 kanala – poglavje 2.2.4 . Kapaciteta
 prepleten vpliv na kapaciteto kanala.
 kanala se spreminja linearno s
 Nosilna frekvenca in pasovna širina
 spreminjanjem pasovne širine.
 sta v enačbah dve neodvisni
 spremenljivki. Samo višanje Večanje pasovne širine se zdi
 frekvence kapaciteto kanala znižuje. enostaven pristop za povečevanje
 Le v primeru, da ob tem hkrati komunikacijskih kapacitet kanala,
 povečamo pasovno širino, pov ečanje vendar ima to v praksi pomembne
 pasovne širine nadomešča oz. omejitve. Te so zlasti izrazite pri
 preseže zmanjšanje kapacitete na brezžičnih komunikacijah, zaradi
 račun višje nosilne frekvence. deljenega frekvenčnega spektra. Tu
 je pasovna širina redka in dragocena
 V praksi je motiv za uporabo višjih
 dobrina, saj so pretežni deli
 frekvenc v brezžičnih komunikacijah
 radijskega in nižje frekvence v
 pogosto tudi boljša možnost, da pri
 mikrovalovnem spektru že
 višjih frekvencah pridobimo več
 zasedene z delujočimi brezžičnimi
 nezasedene pasovne širine.
 sistemi ali pa je frekvenčni spekter
 razdeljen vsaj regulativno.
114
## p139
9 Brezžični komunikacijski sistemi
V primeru, ki ga kaže Slika 47 , je na račun višje frekvence kapaciteta kanala pri f 3
2,25-krat nižja kot pri f 2 (razmerje (3 GHz/2 GHz) 2 = (3/2) 2 = 2,25), a hkrati na račun
večje pasovne širine 4 -krat višja. Upoštevaje oba dejavnika je kapaciteta kanala pri
f3 1,778-krat (4/2,25=1,778) večja kot pri f 2.
9.2.1.3 Pravica do uporabe brezžičnega frekvenčnega spektra
Pri ožičenih komunikacijah je koristni signal pretežno ujet v fizični komunikacijski
medij (npr. koaksialni vodnik, optično vlakno), zato povzroča le minimalne motnje 46
sosednjim sorodnim komunikacijskim kanalom. Prav tako ga ožičeni medij vsaj
delno varuje pred vstopom zunanjih motenj in šumov, ki degradirajo koristni signal.
V brezžičnih komunikacijskih sistemih pa (radijski) signal ni ujet v fizični
komunikacijski med ij. Zato je zlasti dovzeten za sleherne signale (moteči signali
drugih oddajnikov , šumi), ki z njim sovpadajo.
Zato moramo pri brezžičnih komunikacijah premišljeno načrtovati rabo
frekvenčnega prostora. Ta poteka na dveh nivojih:
 ▪ dogovori o pravici do uporabe
 posameznih delov brezžičnega
 Mobilni operaterji npr. zakupijo frekvenčnega spektra, usklajeno oz.
 licenco, kar predstavlja pravico do regulirano dodeljevanje pravic za
 uporabe točno določenega dela njegovo uporabo in mehanizmi za
 brezžičnega frekvenčnega spektra . Z kaznovanje morebitnih kršitev. Ti
 licenco je opredeljena npr. določena dogovori se usklajujejo nacionalno in
 nosilna frekvenca in pasovna širina mednarodno. Na mednarod ni ravni
 signalov, tipično tudi omejitve glede za to skrbi npr. ITU -R, v Sloveniji pa
 maksimalnih oddajnih moči. Agencija za komunikacijska omrežja
 in storitve,
 Navdušeni elektrotehnik ne sme
 ▪ načini za sodostop (angl.
 poganjati radijske postaje s svojim
 Multiple Access) do (regulativno)
 projektnim oddajnikom FM pri
 dodeljene pasovne širine
 frekvenci 101.1 MHz, čeprav to
 brezžičnega kanala. S sodostopom
 koristno vpliva na njegovo
 razpoložljivo pasovno širino delimo
 razumevanje delovanja radijskih
 med več sočasnih uporabnikov,
 komunikacij in daje mu izkušnje z
 tipični način ureditve sodostopa pa
 izdelavo elektronskih vezij.
 so prostorski, časovni, frekvenčni i n
 kodni.
9.2.1.3.1 Nelicencirani frekvenčni spekter ISM
Nekateri deli radijskega frekvenčnega spektra so namenjeni nelicencirali uporabi,
ki ne zahteva predhodnega soglasja za oddajo radijskih signalov. Ta spekter
imenujemo tudi Industrial, Scientific, Medical, IMS, ker so bilifrekvenčni pasovi ISM
primarno namenjeni industrijskim, znanstvenim in medicinskim aplikacijam.
Danes jih uporabljamo tudi za splošnejše brezžične radijske komunikacije. Možnost
uporabe nelicenciranega spektra poenostavi začetne ovire za razvoj in uporabo
46 Pojav, kjer se del koristnega signala izseva iz vodnika in tako moti signal drugega
vodnika, imenujemo presluh.
115
## p140
9 Brezžični komunikacijski sistemi
radijskih tehnologij , niža ceno uporabe radijske komunikacijo ter omogoča
enostavno uporabo v potrošniških izdelkih.
 N ajpogosteje uporabljeni frekvenčni
 pasovi ISM so pri frekvencah:
 Islandski radijski oddajnik
 ▪ 433 MHz – za enostavne
 Hellissandur, ki je deloval še do
 daljince, povezovanje senzorjev,
 nedavnega, je uporabljal za anteno
 brezžične alarmne naprave;
 stolp višine 412 m in z njim oddajal
 ▪ 2,4 GHz – brezžični LAN z Wi -
 signal pri frekvenci 189 kHz z močjo
 Fi , osebne brezžične komunikacije
 300 kW, z dosegom v velikostnem
 Bluetooth in ZigBee ter tudi
 razredu 1000 km. Namenjen je bil
 mikrovalovne pečice;
 radiodifuznemu oddaj anju.
 ▪ 24 GHz – avtomobilski radarji,
 senzorji gibanja.
Poleg teh uporabljamo še nekatere druge nelicenčne frekvenčne pasove:
 ▪ 868 MHz (Evropa) in 915 MHz (ZDA) za enostavne daljince, industrijske
 senzorje, komunikacije IoT, tudi LoRa
 ▪ 5,8 GHz - brezžični LAN z Wi -Fi , brezžični avdio in video prenosi;
Ne glede na odsotnost zahteve po pridobitvi licenc pa tudi pri frekvenčnih pasovih
ISM ostajajo določene tehnične omejitve za učinkovitejšo in pravičnejšo rabo teh
pasov. Naprave morajo predvidevati motnje drugih naprav. Maksimalna oddajna
moč je omejena n a 100 mW (dosežemo jo npr. pri dostopovni točki za Wi -Fi ). Za
sodostop in souporabo frekvenčnih pasov ter manjšanje medsebojnega vpliva
različnih signalov se uporabljajo napredne, npr. DSSS, FHSS ali OFDM, za
razprševanja signala oz. ureditev podkanalov v razpoložljivem spektru.
9.2.2 Antene
Antena je pretvornik med električnim signalom v vodniku in elektromagnetnim
valovanjem v prostoru ( terobratno) . Teoretični model antene predstavlja izotropna
antena. To je točkasta antena, ki seva z enako močno v vse smeri. Praktično
izvedljive antene sevajo v nekaterih smereh bolj izrazito kot v drugih, v določenih
lahko sploh ne sevajo.
Dipolna antena (angl. Omnidirectional) ima enostavno paličasto obliko in seva
enakomerno pravokotno nase, v smeri vzdolž antene pa sevanja ni. Dipolne antene
uporabljamo npr. v dostopovnih točkah Wi -Fi . Raba dipolnih anten je primerna, če
oddajnik in sprejemnik nimata fiksne lokacije ter če oddajnik komunicira z več
sprejemnimi točkami hkrati.
Usmerjene antene elektromagnetno valovanje sevajo še bolj izrazito v samo
določeno smer. Uporabljamo jih takrat, ko želimo radijski signal skoncentrirati v
precej jasno omejeni smeri. To poveč a moč signala v radijskem kanalu, hkrati pa
niža motnje, ki bi jih naš koristni signal pomenil za druge radijske kanale.
Sevalni diagram natančno prikaže smerne značilnosti izsevanega signala. Pokaže,
v kateri smeri je sevanje najmočnejše in kolikokrat je na račun usmerjenosti večje
od neusmerjenega sevanja. Sevalni diagram prikaže tudi ničle sevanja . To so smeri,
v katerih izsevanega signala praktično ni.
116
## p141
9 Brezžični komunikacijski sistemi
Usmerjenost in ponazoritev s sevalnim diagramom veljata le za posamezno, točno
določeno frekvenco. Pri spremenjeni frekvenci je (lahko) sevalni diagram iste
antene popolnoma drugačen. Sevalne diagrame imajo tako oddajne kot
sprejemne antene.
Učinkovitost sevanja antene je največja, če je njena velikost prilagojena valovni
dolžini radijskega signala. Pri npr. dipolni anteni je sevanje največje, če je njena
dolžina λ/2 (ali λ/4 za polovično dipolno anteno) . Antena, ki po velikosti ni ustrezno
prilagojena 47 valovni dolžini, še vedno seva, vendar je zaradi manjšega izkoristka
delež izsevane moči manjši. Preostala moč se odbija nazaj v oddajno vezje in ga
lahko v skrajnem primeru celo poškoduje.
Kot referenco za preučevanje usmerjenih anten pogosto uporabimo izotropno ali
dipolno anteno. Ojačitev izsevanega signala na račun smernosti imenujemo
dobitek 48 antene (angl. Gain). Dobitek določamo v smeri, kamor usmerjena antena
seva najbolj izrazito. Dobitek usmerjene antene izražamo v logaritemskem
razmerju (dB) in pogosto označimo z dBd, kjer d nakazuje, da gre za primerjavo z
dipolno anteno. Kot referenco l ahko uporabimo tudi izotropno anteno, ki pa zgolj
teoretična in je praktično ne moremo izdelati. Dobitek pri tem označimo z dBi, kjer
i nakazuje, da gre za primerjavo z izotropno anteno. Dipolna antena je v primerjavi
z izotropno že deloma usmerjena in ima glede na njo dobitek približno 2,15 dB.
Delno usmerjene antene v mobilnih komunikacijskih sistemih imajo dobitke
približno 5 -10 dBi, usmerjene antene za komunikacijo točka -točka do približno 25
dBi, parabolične antene pa prek 30 dBi.
 Praktični primeri usmerjenih anten
 so lijakaste (angl. Horn), zbiralne oz.
 Komercialnih mobilni sistemi 5G že
 antene z zbiralno lečo – npr. Yagi -Uda
 sedaj uporabljajo številčnejše
 ter zbiralna zrcala – npr. parabolična
 sisteme MIMO tipa 64T64R s po 64
 satelitska antena. Zanimive nove
 oddajnimi in sprejemnimi
 uporabne možnosti pa ponujajo
 antenskimi elementi.
 antenska polja (angl. Multiple Input
 Mul tiple Output, MIMO), kjer anteno
sestavlja več med seboj natančno usklajenih sevalnih elementov . Enostavnejši
sistemi MIMO uporabljajo npr. po 2 -4 antenske elemente v sprejemni in oddajni
anteni. V številčnejših sistemih MIMO (angl. Massive MIMO) je teh elementov v
posamezni anteni lahko 64 ali več.
Pri klasičnih (usmerjenih) antenah je sevalni diagram odvisen predvsem od
geometrijskih značilnosti same antene. Pri antenah tipa MIMO pa sevalni diagram
z zakasnitvami in sestavljanjem sprejetih signalov iz posameznega antenskega
elementa oblikujemo bolj učinkovito (angl. Beam Forming), ga prilagajamo
47 Po velikosti neprilagojene antene srečamo npr. v mobilnih terminalih, kjer
velikost naprave omejuje velikost vgrajene antene. V pretek losti so mobilni
terminali zato uporabljali štrleče antene, ki so mogoče kazile estetiko naprave, a
izboljšale nj eno delovanje.
48 Natančneje, dobitek - poleg smernosti - vključuje tudi izkoristek antene. Za
poenostavitev v učbeniku predpostavljamo, da je izkoristek antene enak 1.
117
## p142
9 Brezžični komunikacijski sistemi
dinamično ali hkrati ustvarimo več sočasnih, prostorsko ločenih (angl. Spatial
Multiplexing) radijskih kanalov.
9.2.3 Propagacija radijskih signalov
Idealno delovanje radijskega komunikacijskega kanala lahko opišemo z oddajno
anteno, ki manj ali bolj usmerjeno seva radijski signal. Ta se skladno z sevalnim
diagramom antene širi v vse smeri, gostota energije radijskega sevanja pada zaradi
geometrijskega širjenja. Malenkost bolj realen model propagacije radijskih
signalov dodatno upošteva tudi atmosfe rsko absorpcijo (poglavje 9.2.1). Zlasti v
ubranih okoljih pa moramo pri propagaciji radijskih signalov upoštevati še vpliv
stavb in drugih ovir. Ovire, predvsem tiste, ki so zgrajene iz betona in kovine,
absorbirajo EMV in dodatno slabijo signal . Stavbe in druge ovire povzročajo
refleksij e in uklon e. Oboje povzroči, da signal med oddajnikom in sprejemnikom
potuje po več poteh. Te poti niso nujno enako dolge, zato so lahko komponente
signala različno zakasnjene. Dodatna tegoba pri propagaciji radijskih signalov so
interference signalov drugih virov. Ti signali predstavljajo šum, ki degradira
prenašani signal.
118
## p143
10 Brezžična lokalna omrežja Wi -Fi
10 Brezžična lokalna omrežja Wi -Fi
Wi -Fi predstavlja tehnologijo brezžičnih lokalnih omrežij (angl. Wireless LAN,
WLAN), ki temeljijo na družini standardov IEEE 802.11. Wi -Fi opredeljuje (L1)
delovanje fizičnega komunikacijskega kanala, vključno z značilnostmi radijske
komunikacije in upora bo frekvenčnega prostora, ter (L2) podatkovne povezave v
tem kanalu, vključno s souporabo in varnostjo podatkovnih povezav.
 Standardizacijo Wi -Fi od nastanka
 koordinira delovna skupina za WLAN
 Izraz Wi -Fi nima pomena in ni
 standarde ( The Working Group for
 kratica. Je del marketinškega
 WLAN Standards [31]). Prvi
 slogana iz leta 1999, v katerem so
 mednarodno uveljavljen in široko
 novo skovani izraz uporabili namesto
 uporabljan standard WLAN je nastal
 uporabnikom manj prijazne
 leta konec prejšnjega tisočletja. Od
 tehnične oznake standarda IEEE
 takrat so standardi WLAN doživeli niz
 802.11b.
 nadgradenj oz. prehodov generacij.
 Podobno kot v mobilnih
komunikacijskih sistemih, tudi pri WLAN v zadnjem času generacije ločujemo s
prijaznimi oznakami, npr. Wi -Fi 7. Posamezna generacija Wi -Fi se nanaša na točno
določen sklop tehničnih standardov iz družine IEEE 802.11. Poleg osnovnih
standardov neke generaci je WLAN, so del družine IEEE 802.11 tudi dopoln ilni (angl.
Amendment), ki podrobneje opredeljujejo npr. varnostne vidike delovanja. Novejše
generacije Wi -Fi tipično izkoriščajo dognanja v razvoju radijskih komunikacij, zato
izkazujejo višje komunikacijske hitrosti v primerjavi s prejšnjimi ter odražajo
napredek na področju kibernetske varnosti.
Priprava tehnično zrelih standardov za Wi -Fi je podlaga za njihovo implementacijo
in uporabo v omrežnih in končnih napravah Wi -Fi. Za referenčne implementacije,
preverjanje skladnosti s standardi ter certificiranje Wi -Fi izdelkov skrbi Wi -Fi
Alliance [32]. Hkrati aktivno sodeluje pri urejanju varnostnih vidikov delovanja Wi -
Fi ter podpira posvajanje novih generacij tehnologij za brezžična lokalna omrežja.
Sistemi Wi -Fi delujejo v nelicenciranem radijskem spektru pri frekvencah 2,4 GHz
in 5 GHz, v novejših generacijah Wi -Fi tudi 6 GHz. Z a postavitev dostopovne točke
in priključevanje končnih naprav (oboje so oddajniki radijskega signala), ne
potrebujemo soglasij , kar je ključen razlog za razmah Wi -Fi. Držati se moramo le
omejitve maksimalne oddajne moči, ki je pri Wi -Fi na 2,4 GHz omejena na 100 mW.
 Omrežje Wi -Fi omogoča storitev brezžičnega lokalnega povezovanja
 naprav in posredovanje podatkovnih okvirov med njimi. Pri tem lahko
 poskrbi tudi za avtentikacijo naprav ob priključevanju in šifriranje prenašanih
 podatkov.
Tehnologij WLAN ne odlikuje samo uporabnost na račun brezžičnost i, ampak
postajajo tudi z vidika komunikacijskih hitrosti in varnosti vse bolj primerljive z
ožičenimi izvedbami lokalnih omrežij. Z brezžičnimi komunikacijami lahko
119
## p144
10 Brezžična lokalna omrežja Wi -Fi
dosegamo nizke latence v komunikaciji, celo nižje kot v ožičenih sistemih. Slabost
brezžičnih LAN s tehnologij o Wi -Fi so manj predvidljive efektivne hitrosti, ker si
uporabniki delijo dostopovne zmogljivosti. Omejena je tudi uporaba v nizko -
energetskih (angl. Low -Power) vgradnih sistemih (angl. Embedded), saj Wi -Fi ni bil
primarno načrtovan za t a namen. Za takšne specifične namene obstajajo drugi,
energetsko izredno učinkoviti brezžičnih sistemi.
10.1 Arhitektura in gradniki Wi -Fi
Omrežja Wi -Fi sestavljajo omrežne in končne naprave. Komunikacijski moduli Wi -
Fi so danes vgrajeni v računalnike, mobilne terminale in številne vgradne sisteme.
Osnovna omrežna naprava Wi -Fi je d ostopovna točka (angl. Access Point , AP ), ki
zagotavlja končnim napravam radijske povezave za priklop na brezžično omrežje,
omogoča kontrolo dostopa za zagotavljanje varnosti ter priključitev v internetno
omrežje. Dostopovno točko potrebujemo, ko želimo ustvariti novo lokalno
brezžično omrežje. Radijsko povezovanje je omejeno na lokalne naprave, torej tiste,
ki so dovolj blizu dostopovne točke. Zaradi raznolikosti vplivov na propagacijo
radijskega signala je velikost lokalnega WLAN ene dostopovne točke težko
natančneje opredeliti. Pri uporabi neu smerjenih dipolnih anten je to v praksi nekaj
10 m, v dobri razmerah pa tudi prek 100 m.
Dostopovna točka Wi -Fi je pogosto sestavni del domačega usmerjevalnika, ki
poleg funkcionalnosti AP vključuje tudi druge, potrebne za delovanje domačega
omrežja – npr. stikalo Ethernet, strežnik DHCP in DNS ter prevajalnik NAT.
Obnavljalnik (angl. Repeater) je element v sistemu Wi -Fi , ki sprejme in ojači radijski
signal neke dostopovne točke. Za razliko od dostopovne točke ne ustvari novega,
temveč zgolj poveča obseg obstoječega lokalnega brezžičnega omrežja. V
angleščini ga zato pogosto imenujejo tudi »signal extender«.
Most (angl. Bride) oz. premoščevalnik uporabimo ga takrat, ki bi želeli med seboj
brezžično povezati dve prostorsko ločeni (ožičeni) lokalni omrežji. Most ustvari
podatkovno povezavo tipa točka -točka. Zato je v mostu možna in smiselna
uporaba usmerjenih anten. Če za radijsk o komunikacijo v mostu uporabimo
usmerjene antene, je lahko njegov razpon precej večji od velikosti WLAN.
120
## p145
10 Brezžična lokalna omrežja Wi -Fi
 Slika 48 : Gradniki sistema Wi -Fi
Slika 48 prikazuje sistem Wi -Fi, kjer je dostopovna točka AP priključne na ožičeno
lokalno omrežje oz. povezana v internet. Z radijskim signalom ustvari brezžično
lokalno omrežje, v katerega je priključenih več končnih naprav in obnavljal nik.
Obnavljal nik je brezžično priključen na AP, sprejeti signal pa ojači in z njim poveča
WLAN. Če je za končno napravo to bolj učinkovito, le -ta radijsko ne komunicira
neposredno s dostopovno točko, ampak s obnavljal nikom. Podatkovno povezavo
(L2) te naprave pa še vedno upravlja AP, ki npr. preverja pravice dostopa naprave
do WLAN in zanjo posreduje podatke v LAN oz. internet. V prikazanem sistemu
uporabljam tudi most, ki brezžično poveže LAN 2 in LAN oz. internet. Ke r smo za
most uporabili usmerjene antene, z radijskim signalom ne pokrivamo večjega
področja, kar je cilj WLAN, ampak se osredotočimo na radijsko komunikacijo med
obema koncema mostu.
10.2 Radijske komunikacije v Wi -Fi
Delovanju sistemov Wi -Fi so dodeljena tri frekvenčna območja. Možnost njihove
uporabe globalno ni v celoti poenotena. Razlog za to so npr. omejitve na račun
obstoječih radijskih sistemov blizu omenjenih frekvenc oz. razlike v regionalni
regulativi, ki dovo ljuje njihovo uporabo. Te razlike lahko vplivajo na število in izbiro
frekvenčnih kanalov v posameznih frekvenčnih območjih. V nadaljevanju zato
navajamo predvsem najbolj pogoste izbire oz. tiste, ki veljajo tudi v EU.
10.2.1 Frekvenčna območja in kanali Wi -Fi
Frekvenčno območje okrog 2,4 GHz je v uporabi od prvih inačic Wi -Fi naprej.
Območji pri 5 in 6 GHz sta bili z verzijama Wi -Fi 4 in 6E dodani kasneje. Tabela 5
povzema bistvene značilnosti treh frekvenčnih področij.
121
## p146
10 Brezžična lokalna omrežja Wi -Fi
 2,4 GHz 5 GHz 6 GHz
Frekvenčno 2400 – 2483,5 MHz 5150 - 5895 MHz (v 5925 – 7125 MHz (v
 EU 5725 MHz) EU trenutno 5945 –
območje
 6425 MHz)
Skupna pasovna 83,5 MHz ≈700 MHz (v EU ≈1200 MHz (v EU
širina 49 ≈500 MHz) trenutno 480 MHz)
Prehod skozi Dober Slabši Slabši
ovire
Največja oddajna 100 mW Do 200 ali 1000 Do 200 ali 1000
moč mW, odvisno od mW, odvisno od
 kanala. kanala.
Širine kanalov 20, 40 MHz 20, 40, 80, 160 MHz 20, 40, 80, 160, 320
 MHz
Število 3 Do 35 Do 59
neprekrivajočih
se 20 MHz
kanalov
Tabela 5: Značilnosti frekvenčnih področij Wi -Fi
Na posameznem frekvenčnem območju je skupna pasovna širina razdeljena na
frekvenčne kanale. Ti kanali so med seboj frekvenčno zamaknjeni, vendar se lahko
delno prekrivajo. Pri 2,4 GHz je skupna širina omejena na približno 84 MHz,
frekvenčni kanali imajo ši rino okrog 50 20 MHz, nosilne frekvence kanalov so
zamaknjene za 5 MHz. Neko omrežje Wi -Fi za delovanje uporabi enega od
razpoložljivih kanalov. Širna frekvenčnega kanala tako neposredno določa
kapaciteto tega brezžičnega omrežja. Število možnih kanalov je povezano s
številom omrežij Wi -Fi, ki jih na nekem frekvenčnem območju lahko vzpostavimo.
49 Vrednosti so lahko regijsko pogojene in niso enake po celem svetu.
50 Kljub enakemu razmaku med nosilnima frekvencama sosednjih kanalov se lahko
celotne širine kanala pri nekaterih generacijah sistemov Wi -Fi razlikujejo. Starejše
inačice imajo celotno širino 22 MHz, kar vključuje tudi varovalni rob . Novejše
uporabljajo celotno širino 20 MHz in ne uporabljajo varovalnega rob . Te razlike ne
vplivajo odločilno na delovanje radijskega dela Wi -Fi.
122
## p147
10 Brezžična lokalna omrežja Wi -Fi
 Večja skupna pasovna širina je
 ključen razlog za uvajanje višjih
 Oddaja Wi -Fi je lahko na nekaterih
 frekvenčnih območij pri Wi -Fi. Tja
 kanalih tu še dodatno regijsko
 lahko umestimo večje število kanalov
 prepovedana. Sodobne inačice Wi -Fi
 oz. tvorimo več neprekrivajočih se
 omogočajo tudi dinamično izbiro
 brezžičnih omrežij. Na območjih 5 in
 frekvenc (angl. Dynamic Frequency
 6 GHz lahko poleg večjega števila
 Selection, DFS), ki je priporočena.
 uporabimo tud i širše kanale. Poleg
 Dostopovna točka z DFS analizira
 osnovnih 20 MHz so podprte tudi
 frekvenčni prostor n a kraju, kjer
 širine 40, 80, 160 ali 320 MHz .
 deluje, in samodejno izloči kanale, ki
 Bistveno večja širina kanal pomeni
 bi sovpadali s signali vremenskih
 tudi bistveno večjo zmogljivost
 radarjev.
 pripadajočega brezžičnega omrežja.
 Pri frekvencah 5 in 6 GHz je slabljenje
signala večje kot pri 2,4 GHz, signali tudi slabše prehajajo skozi ovire, npr. stavbe,
drevesa. Zato je pri frekvencah 5 in 6 GHz dovoljena večja oddajna moč. Ti
frekvenčni območji lahko postavljata dodatne omejitve pri uporabi nekaterih od
razpoložljivih kanalov, ko frekvence sovpadajo npr. z vremenskimi radarji.
Slika 49 prikazuje frekvenčne kanale Wi -Fi na območju 2,4 GHz. Kanalov je 13,
nosilna frekvenca prvega je 2,412 GHz, celotna širina kanala, ki vključuje tudi
varovalni rob (angl. Guard Band ), pa 22 MHz. S frekvenčnim območjem prvega
kanala se prekrivajo tudi signali kanalov 2 -5. Kanal 6 je od kanala 1 odmaknjen
dovolj, da se z njim nikjer ne prekriva.
 Slika 49 : Frekvenčni kanali Wi -Fi - frekvenčno območje 2,4 GHz
Radijski signali enega pomenijo motnjo za drugi prekrivajoči se kanal. Sistem Wi -
Fi kljub takšnemu prekrivanju omogoča delovanje brezžičnih omrežij v obeh
kanalih, tako da si omrežji uporabo prekrivajočega se dela frekvenčnega prostora
razdelita. Prekrivan je (delitev) tipično povzroči znižanje komunikacijskih hitrosti v
obeh omrežjih.
Zaradi vpliva na hitrost je pri nastavitvi delovanja brezžičnega omrežja zato
smiselno izbrati neprekrivajoče se kanale. Frekvenčno območje 2,4 GHz omogoča
3 neprekrivajoče se kanale. Tipično kot neprekrivajoče štejemo kanale 1, 6 in 11 (ne
pa npr. 2, 7 in 12), ker raba kanalov 12 in 13 v severni Ameriki ni dovoljena, kanal 14
pa je dovoljen le na Japonskem. Frekvenčni območji 5 in 6 GHz imata do 35 oz. 59
neprekrivajočih se kanalov.
123
## p148
10 Brezžična lokalna omrežja Wi -Fi
10.3 Fizična plast Wi -Fi: kanalsko kodiranje, tvorba
 signalov in modulacija ter antenski sistemi
Fizična plast (L1) Wi -Fi poskrbi za dejanski prenos bitov z radijskimi signali po
brezžičnem mediju in tako ustvari digitalni komunikacijski kanala (glej poglavje
2.2.1). Obsega redundantno kanalsko kodiranje, signalni generator (mapiranje bitov
v simbole) z modulacijo za oblikovanje spektra oddajanega signala ter naloge
oddajnega vezja z antenskim sistemom.
Redundantno kanalsko kodiranje potrebujemo zaradi šuma in drugih vplivov na
prenašani radijski signal. Vgrajen je princip v naprejšnj e odprava napak z
redundanco FEC. Kanalsko kodiranje močno zniža verjetnosti bitnih napak, do
katerih bi pri prenosu prišlo zaradi zunanjih vplivov na radijski signal.
Tvorba signalov poteka hkratno z modulacijo. Aktualne inačice Wi -Fi uporabljajo
modulacijo OFDM. OFDM kanal Wi -Fi razdeli na več deset podnosilcev (angl.
Subcarrier) (podkanalov) in sočasno oddaja na vseh podnosilcih. N ekateri
podnosilci se uporabljajo za podatke, drugi za kontrolne signale , potrebne za
delovanje omrežja (sinhronizacija), nekateri pa ostanejo prazni kot varnostni rob , ki
kanale dodano ločuje med seboj . Podnosilci OFDM se razlikujejo po nosilnih
frekvencah, ki so izbrane tako, da so signali sosednjih podnosilcev ortogonalni – vrh
podnosilca pade ravno v ničlo sosednjih po dnosilcev. Podnosilci se zato kljub
prekrivanju ne motijo. Radijska komunikacija v vsakem podnosilcu lahko upošteva
dejanska razmerja med signalom in motnjami v tem podnosilcu. Slabše razmere v
nekem podnosilcu vplivajo le na komunikacijo v njem, ne pa v ce lotnem kanalu
brezžičnega omrežja. OFDM naredi radijsko komunikacijo zato bolj učinkovito,
odporno na presihe signala in manj občutljiv o na časovno razpršitev signala zaradi
odbojev . OFDM omogoča zelo natančno omejevanje frekvenčnega spektra
celotnega kanala, v arnostni rob pri OFDM pa dodatno ločuje komunikacijo v
različnih kanalih Wi -Fi, kar manjša medsebojne vplive med kanali na istem
frekvenčnem območju. Vsak posnosilec je nato ločeno moduliran s kvadraturno
amplitudno modulacijo (angl. Quadrature Amplitude Modulation, Q AM), ki v zadnji
inačicah Wi -Fi omogoča posameznem podnosilcu prenos do 12 bitov z enim
samim simbolom podnosilcu – QAM 4096.
Prvotne inačice Wi -Fi so uporabljale po eno oddajno in sprejemno anteno. Ta način
je ob začetku uvajanja Wi -Fi sicer omogočil zelo enostavno postavitev in
priključevanje naprav v brezžično omrežje, a je omejen z vidika hitrosti delovanja in
odpornosti na m otnje. Inačica Wi -Fi 4 je prva uvedla antenske sisteme tipa MIMO
(glej 9.2.2). MIMO v radijsko komunikacijo Wi -Fi dodaja več naprednih
komunikacijskih prvin:
 • A ntenska raznolikost (angl. Diversity) uporablja več anten za sprejem istega
 signal a po različnih poteh , da se izbere ali kombinira najboljša različica
 signala . Antenska raznolikost poveča zanesljivost delovanja radijskega
 kanala.
 • Oblikovanje snopa (angl. Beam Forming) z upravljanjem faz signala na
 posamezni anteni v MIMO, usmeri signal proti specifičnemu sprejemniku,
 namesto da bi ga oddal enakomerno na vse strani. Rezultat je močnejši
 sprejemni signal brez povečevanja oddajne moči.
124
## p149
10 Brezžična lokalna omrežja Wi -Fi
 • Prostorsko multipleksiranje (angl. Spatial M ultiplexing ) je vzporedno
 pošiljanje več prostorsko neodvisnih podatkovnih tokov (angl. Spacial
 Stream) na isti frekvenci. Pri radijskih kanalih, kjer je so odboji radijskega
 signala pogosti, to omogoča doseganje višjih komunikacijskih hitrosti, saj
 odbiti signali ne predstavljajo motnje, ampak koristno prenaša informacije.
 • Večuporabniški MIMO (angl. Multi -User MIMO , MU -MIMO) uporabi
 dostopovna točka zato, z ločenimi prostorskimi tokovi hkrati streže več
 napravam, namesto da bi se naprave pri pravici do uporabe radijskega
 kanala izmenjevale v času. To poveča skupno prepustnost omrežja z več
 napravami.
 • Večpovezavno delovanje (angl. Multi -Link Operation, MLO) j e mehanizem,
 ki končni napravi omogoča, da hkrati vzpostavi in istočasno uporablja več
 radijskih povezav (linkov) med isto dostopno točko in isto napravo , npr. eno
 na 2,4 GHz, eno na 5 GHz in eno na 6 GHz . Prenosi po hkratnih radijski se
 agregirajo v en sam L2 podatkovni kanal z večjo hitrostjo, nižjo latenco in bolj
 robustnim delovanjem.
Nekatere od teh prvin so v Wi -Fi vključene že dlje časa, druge so novosti, ki prehaja
v širšo uporabo s prehodi v najnovejše inačice Wi -Fi.
Dodatna naloga fizične plasti Wi -Fi je tudi z aznavanje zasedenosti kanala (angl.
Clear Channel Assessment), ki zagotavlja informacije za delovanje mehanizma za
uravnavanje dostopa do medija (angl. Media Access Control, MAC) CSMA/CA , ki pa
ni več del L1, ampak spada že v podatkovno plast (L2).
10.4 Podatkovna plast Wi -Fi: sodostop do kanala,
 protokolne podatkovne enote in identifikacija
 omrežij Wi -Fi
Podatkovna plast (L2) Wi -Fi dopolnjuje fizični prenos bitov po radijskem kanalu.
Uvaja protokolne podatkovne enote za prenos podatkov, skrbi za urejeno
souporabo skupnega fizičnega medija oz. radijskega kanala, dodaja mehanizme
za potrjevanje in ponovno oddajo izgubljenih PDU in opcijsko podporo kvaliteti
storitev, ter ureja pridruževanje k brezžičnim omrežjem.
10.4.1 Uokvirjanje in naslavljanje
Osnova delovanja omrežja in posredovanja podatkov v Wi -Fi so okviri. Za razliko od
ožičenih lokalnih omrežij Ethernet (poglavje 5.3) omrežja Wi -Fi uporabljajo tri tipe
okvirov:
 • Upravljalni okviri (angl. Management Frame) skrbijo za vzpostavitev,
 vzdrževanje in prekinitev povezave med napravo in dostopno točko . Mednje
 šteje več tipov okvirov za npr. oglaševanje ali aktivno iskanje razpoložljivih
 omrežij WiFi ter osnovne korake pridruževanja in razdruževanja naprave od
 omrežja. Z upravljalnimi okviri dostopovna točka sporoča tudi svoj
 identifikator omrežja, podp rte hitrosti in kanala za delovanje ter varnostne
 zmožnosti in omogoča uskladitev zmožnosti s končno napravo.
125
## p150
10 Brezžična lokalna omrežja Wi -Fi
 • Kontrolni okviri (angl. Control Frame) omogočajo potrjevanje uspešnega
 sprejema okvira in opcijski mehanizem rezervacije radijskega kanala pred
 oddajo.
 • Podatkovni okviri (angl. Data Frame) posredujejo dejanske uporabniške
 podatke. Podatkovni okvir Wi -Fi sestavlja glava MAC, telo in rep
 podatkovnega okvira. V repu je kontrolna vsota okvira za zaznavo
 morebitnih bitnih napak, ki bi nastale med prenosom. Glava MAC vključuje
 naslove , podatke o tipu okvira, sekvenčne številke za potrjevanje, itd.
Tudi sistemi Wi -Fi za naslavljanje uporabljajo naslove MAC (48 bitov), vendar je
naslavljanje bolj zapleteno kot v ožičenih omrežjih Ethernet (glej poglavje 5.2). V
slednjih si izvorna in ponorna naprava prek stikala okvire posredujeta neposredno
po istem fizičnem mediju. V Wi -Fi pa posredovanje tipično poteka prek vmesne
dostopovne točke, ki tudi povezuje brezžični in ožičeni del omrežja. Zato v Wi -Fi
ločujemo naslove MAC izvorne in ponorne naprave ter naslove MAC dejanskih
fizičnih posrednikov okvirov. V glavi okvira Wi -Fi imam zato štiri naslovna polja. Dva
naslova sta vedno naslov fizičnega oddajnika in sprejemnika, pomen ostalih dveh
pa se razlikuje glede na scenarij uporabe – npr. končna naprava Wi -Fi prek AP
komunicira z ožičenim omrežjem ali dve končni napravi Wi -Fi komunicirata prek
obnavljalnika .
10.4.2 Identifikatorji omrežij Wi -Fi
Različna omrežja Wi -Fi, ki lahko delujejo tudi na isti lokaciji, med seboj ločujemo z
njihovimi identifikatorji. Za delovanje so ključni trije:
 ▪ identifikator osnovnega niza storitev (angl. Basic Service Set Identifier,
 BSSID ) je unikatni identifikator brezžične dostopovne točke oz. njen naslov
 MAC. Zapisan je v glavah okvirov Wi -Fi. Je naslov strojne opreme in sledi
 formatu naslovov MAC (48 bitov) ,
 ▪ ime omrežja Wi -Fi (angl. Service Set Identifier, SSID ) določimo ob
 nastavitvah posamezne dostopovne točke oz. ob konfiguraciji omrežja Wi -
 Fi. Praviloma gre za ime, ki povedno poimenuje omrežje Wi -Fi, npr.
 »mojedomaceomrezjeWIFI«. Nastavljeno vrednost SSID dostopovna točka
 oglašuje 51 v oddanih upravljalskih okvirih, t.i. beacon okvirih, kar omogoča
 končnim napravam izbiro in začetek priključevanja v določeno brezžično
 omrežje ,
 ▪ identifikator razširjenega niza storitev (angl. Extended Service Set Identifier,
 ESSID ) je poseben tip SSID v večjih in kompleksnejših omrežjih Wi -Fi, kjer v
 isto omrežje (SSID) lahko dostopamo prek različnih dostopovnih točk in pri
 tem uporabljamo tudi možnost prehajanja (angl. Roaming) med
 dostopovnimi točkami.
51 Oglaševanje z okviri beacon ni obvezno in ga lahko v dostopovni točki izklopimo,
kar imenujemo skrivanje SSID. Končne naprave, ki SSID sicer poznajo, se na skrito
omrežje še vedno lahko priključujejo z eksplicitno zahtevo.
126
## p151
10 Brezžična lokalna omrežja Wi -Fi
 Slika 50 : Identifikatorji omrežij Wi -Fi 52
Domačim uporabnikom je najbolj poznan identifikator ime omrežja, saj morajo le -
tega poiskati in izbrati ob priključevanju svojih naprav v omrežje. BSSID je strojno
zapisan v dostopovni točki in ga ne spreminjamo. ESSID ima za končnega
uporabnika enako vlog o kot SSID, pomemben pa je za upravitelja velikega
brezžičnega omrežja.
Slika 50 kaže omrežje Wi -Fi, ki ga tvorita dve dostopovni točki, ki se ločita po BSSID
(11-22-33-44 -55-66 ter 66 -55-44 -33-22-11). Na obeh AP je nastavljeno isto ime
omrežja »WiFi Wikipedia«, povezani pa sta v enotno omrežje z enakim ESSID.
Uporabniške naprave izbe rejo (E)SSID »WiFi Wikipedia«, v katero se nato
priključujejo prek katerekoli dostopovne točke v razširjenem omrežju.
10.4.3 Sodostop do radijskega kanala
Okviri Wi -Fi so temelj osnovnega upravljanja in kontrole omrežja Wi -Fi ter
posred ovanja podatkov med končnimi napravami. Z okviri pa urejamo tudi
sodostop do radijskega kanala. Ta je skupen oz. deljen med vsemi napravami v
brezžičnem omrežju. Mehanizem za dostop do medija uravnava trenutek začetka
oddaje novega okvira, tako da preverja ali je radijski kanal prost (angl. Carrier -Sense
 Multiple Access, CSMA) in skuša
 oddajo izvesti tako, da ne sovpade z
 Mehanizem CSMA/CA je uporabljen
 drugo oz. z že potekajočim
 tudi v omrežju Etherent, kjer pa
 oddajanjem (angl. Collision
 zaradi ožičenega medija morebitne
 Avoidance, CA). Osnovni princip
 trke v celoti onemogoči.
 CSMA/CA je v Wi -Fi dopolnjen še z
52 By Superspritz - This file was derived from: SSID ESS.svg by Boberchik, CC BY -SA
4.0, https://commons.wikimedia.org/w/index.php?curid=168473742
127
## p152
10 Brezžična lokalna omrežja Wi -Fi
drugimi (opcijskimi) mehanizmi, ki dodatno minimizirajo možnost trka (angl.
Collision). S poljem Duration v glavi okvira lahko naprava v naprej pove, koliko časa
bo zaradi njenega oddajanja kanal zaseden. To ostalim naprava omogoča boljše
prilagajanje zače tka nove oddaje.
Mehanizem CSMA/CA sicer minimizira možnost kolizije pri oddaji, je pa ne odpravi
v celoti. V primeru trka oddajna naprava to zazna zaradi odsotnosti potrditve
prenosa okvira. Nato okvir odda ponovno, pred tem pa naključno določi čas čakanja
pred ponovitvijo, da se ognemo sinhronizaciji oddajnikov pri ponovi oddaji.
Sodobne inačice Wi -Fi uvajajo še drugačen princip sodostopa do kanala na podlagi
ortogonalnega frekvenčnega sodostopa OFDMA . Pri tem AP centralno razporeja
dostop do kanala namesto čistega naključnega tekmovanja CSMA/CA .
10.4.4 Potrjevanje in ponovno pošiljanje okvirov
 Okviri Wi -Fi vsebujejo sekvenčne
 Ožičeni Ethernet teh mehanizmov
 številke, ki identificirajo posamezne
 nima. okvire v celotnem podatkovnem toku
 med dvema napravama. Kontrolni
okviri omogočajo potrjevanje uspešnega sprejema . Odsotnost potrditve npr. zaradi
napak, izgube ali trka je oddajni napravi indikator za ponovno oddajo okvira.
10.4.5 Pridružitev k omrežju: kontrola dostopa do omrežja
 in šifriranje vsebine
Celoten postopek priključevanja naprave v omrežje sestavlja več faz. Podrobnosti
delovanja posamezne faze se razlikujejo glede inačice uporabljenih varnostnih
protokolov in ureditev upravljanja varnosti v omrežju Wi -Fi. Ne glede na izvedbene
razlike imajo postopki priključevanja v omrežje dva bistvena namena:
 1. dostopovna točka dovoli priključitev le tistim končnim napravam, ki se
 ustrezno izkažejo in potrdijo avtentičnost svoje identiteto,
 2. končna naprava in dostopovna točka se dogovorita o mehanizmih za
 šifriranje vsebine posredovanih okvirov ter uskladita šifrirne ključe za te
 mehanizme.
Faze priključevanja so skeniranje omrežja, avtentikacija z upravljalskimi okviri,
pridružitev naprave in četvorna izmenjava.
Skeniranje (angl. Scanning) omrežja je korak, v katerem končna naprava s
pasivnim sprejemanjem okvirov beacon ali z eksplicitnimi zahtevami (glej poglavje
10.4.2) preveri, če je želeno omrežje Wi -Fi na trenutni lokaciji dejansko na voljo.
V naslednjem koraku je predvide na avtentikacija naprave s posebnimi
avtentikacijskimi upravljalskimi okviri . Ta način ponuja omejene možnosti pri
nadgradnji in upo rabi ustrezno varnih algoritmov, zato se je njegova vloga s časom
močno spreminjala:
 ▪ Starejše inačice Wi -Fi – avtentikacija na tem nivoju je sicer možna (npr. s
 pristopom WEP), vendar zaradi nezadostne varnosti resno tvegana in danes
 v celoti odsvetovana.
128
## p153
10 Brezžična lokalna omrežja Wi -Fi
 ▪ Novejše inačice Wi -Fi oz. vse tiste, ki uporabljajo pristop WPA2, ta korak
 izvedejo kot priključevanje na odprto omrežje (angl. Open System
 Authentication), kjer je avtentikacija zgolj formalnost in ne zagotavlja
 istovetnosti identitete naprave. Dejanska a vtentikacija naprave se izvede
 kasneje, hkrati z določitvijo šifrirnih ključev v četverni izmenjavi
 ▪ Najnovejše inačice Wi -Fi, oz. vse tiste, ki uporabljajo pristop WPA3, odprto
 priključevanje na omrežje v tej fazi nadomestijo z ločeno in ustrezno varno
 avtentikacijo, ki se izvede pred pridružitvijo. Četverna izmenjava kasneje se
 še vedno opravi, vendar je namenjena izključno nastavitvi enkripcijskih
 ključev, ne pa tudi avtentikaciji naprave.
Pridružitev (angl. Association) poteka med končno napravo in posamezno
dostopovno točko 53. Je predpogoj za pošiljanje podatkovnih okvirov na AP. Naprava
v zahtevi po pridružitvi, ki jo pošlje na AP, navede svoje podprte standarde,
komunikacijske hitrosti, varnostne zmožnosti in morebitna pričakovanja glede
kvalitete storitev. AP potrdi sprejem in napravo doda v interno tabelo pridruženih
naprav.
Četverna izmenjava (angl. 4 -Way Handshake) po uspešni pridružitvi v omrežje:
 ▪ na novo generira in uskladi šifrirne ključe . Ključi se ne ponavljajo in
 specifični za posamezno asociacijo naprave. Če se asociacija spremeni, npr.
 zaradi pridružitve na drugo AP v razširjenem omrežju, se četverna izmenjava
 izvede ponovno in določijo novi ključi . Druga naloga četverne izmenjave je
 lahko tudi
 ▪ avtentikacija komunicirajočih strani.
Četverna izmenjava ima nekaj alternativnih potekov glede na uporabljene pristope
z avtentikacijo:
 ▪ V enostavnih domačih omrežjih Wi -Fi (inačica WPA2 -Personal ) si AP in
 naprava ob usklajevanju šifrirnih ključev hkrati dokažeta, da poznata gesla
 za dostop do omrežja (angl. Preshared Key, PSK) 54, kar ju vzajemno
 avtenticira. Avtentikacija pri tem poteka neposredno med končno napravo
 in AP ter nadomesti ono z upravljalskimi okviri.
 ▪ V večjih poslovnih omrežjih Wi -Fi (inačica WPA2 -Enterprise) avtentikacije ne
 izvaja AP, ampak namenska centralizirana entiteta v omrežju. Pogosto jo
 imenujemo tudi strežnik RADUIS, ki deluje kot avtentikacijski strežnik in
 strežnik identitet za vse AP in n aprave v razširjenem omrežju. Temu je
 prilagojen tudi postopek četverne izmenjave, ki tu služi zgolj usklajevanju
 šifrirnih ključev, ne pa tudi za avtentikacijo naprav.
53 Ne pa npr. med napravo in celotnim razširjenim omrežjem ESSID.
54 Ključ pogosto poimenujemo tudi geslo za dostop do omrežja. Treba ga je ločevati
od gesla za dostop do upravljalskega vmesnika dostopovne točke. Nastaviti
moramo obe gesli in seveda uporabiti različni.
129
## p154
10 Brezžična lokalna omrežja Wi -Fi
10.5 Ključne nastavitve domačega omrežja
Tudi kot domači uporabniki se pogosto soočimo z nalogo konfiguracije domačega
omrežja Wi -Fi. Razumevanje ključnih nastavitev je bistveno za varno in uspešno
delovanje brezžičnega omrežja.
 V teh omrežjih domači usmerjevalnik
 izvaja raznovrstne naloge, ki
 Privzete nastavitve naprav so znane
 vključujejo poleg dostopovne točke
 vsem. Admin/Admin sodi v spletne
 Wi -Fi tudi ožičeno stikalo Ethernet,
 meme, ne v vašo napravo.
 strežnike DHCP in DNS za lokalno
 omrežje IP ter NAT. Sama naprava
tipično omogoča upravljanje prek vgrajenega spletnega vmesnika. Nujno je, da
omejimo pravice in načine za dostop do tega vmesnika, sicer lahko napadalec v
popolnosti prevzame nadzor nad našim domačim omrežjem. Nastaviti moramo
novo geslo za upravljavski ra čun in ne uporabljati privzetega. Prav tako je
pripo ročljivo, da omejimo dostop do upravljavskega vmesnika z interneta.
Dovolimo ga le napravam, ki so v našem lokalnem omrežju, najbolje le tistim, ki so
v omrežje priključene z ožičeno povezavo.
Pri konfiguraciji novega brezžičnega omrežja izberemo ustrezna frekvenčna
področja in v njih poiščemo najmanj obremenjene kanale. Za novo omrežje
izberemo SSID. Domači usmerjevalniki brezžični omrežji na 2,4, in 5 GHz pogosto
obravnavajo kot popolnoma loče ni, zato moramo nadaljnje nastavitve za vsako od
njiju urejati posebej.
 V novem omrežju nato določimo tudi
 Če imamo v AP npr. hkrati inačico pristopov za avtentikacijo ter
 omogočen WPA2 in WEP, bo šifriranje vsebine. Dostopovne točke
 napadalec seveda izbral slednjega. različnih proizvajalcev kombinacije
 varnostnih pristopov pogosto
 poimenujejo nekoliko različno, npr.
WPA/WPA2 – Personal , WPA/WPA2 PSK ali WEP . Dostopovne točke predlagane
izbire dodatno dokumentirajo. Posebna pozornost je nujna pri starejših AP, ki
pogosto še vedno ponujajo varnostne mehanizme, ki so zastareli, neustrezni in zato
nevarni. V domačem omrežju bo ustrezna izbira tipično WPA2 – Personal , ki temelji
na deljenih ključih za dostop do brezžičnega omrežja. V nastavitvah varnosti ta
ključ izberemo sami.
Dodatno lahko pri izbranem varnostnem pristopu izbiramo še med mehanizmi za
šifriranje podatkov. Najpogosteje podprta v domačih omrežjih sta napredni
standard šifriranja (angl. Advanced Encryption Standard, AES) in protokol za
zagotavljanje integritete časovno odvisnih ključev (angl. Temporal Key Integrity
Protocol, TKIP) . Današnjim varnostnim zahtevam ustreza AES, TKIP je odsvetovan.
Dostopovne točke pogosto dovolijo izbiro več načinov za zagotavljanje varnega
priključevanja. S tem načeloma podpremo končne naprave z različnimi
zmožnostmi. V praksi se raje omejimo na enega samega ter onemogočimo
starejše, ki so lahko prisotn e zaradi združljivosti, vendar n e več priporočen e oz.
odsvetovane (angl. Deprecated) za novo uporabo (npr. WEP).
130
## p155
10 Brezžična lokalna omrežja Wi -Fi
Sledijo nastavitve za delovanje omrežja IP in povezovanja v internet. Te niso
specifične za brezžično omrežje, ampak potekajo enako kot pri ožičenih lokalnih
omrežjih. Nastavimo območja uporabljenih lokalnih naslovov IP, način
dodeljevanja z DHCP, naslove strežnikov DHCP. Povezovanje v internet lahko
dodatno kontroliramo s požarno steno, za lokalne naprave, ki morajo biti dostopne
z interneta uredimo preslikave vrat PF.
Dodatno preverimo tudi, da je v domačem usmerjevalniku izklopljen mehanizem
zaščiten e nastavit ve omrežja Wi -Fi (angl. Wi -Fi Protected Setup, WPS) ter
opuščene inačice protokolov, npr. WEP in WPA. Zavedati se moramo, da nekateri
ukrepi, ki so označeni kot varnostni, npr. skrivanje SSID ali filtriranje naslovov MAC,
k izboljšanju varnosti v ničemer ne pripomorejo, zato se nanje ne smemo zanašati.
10.6 Upravljanje korporacijskih omrežij Wi -Fi
Korporacijska omrežja se od domačih razlikujejo predvsem v večjem številu
dostopovnih točk ter številnih, lahko dinamično vključevanih uporabnikih. To
zahteva prilagojene pristope k upravljanju omrežja.
V domačem omrežju je nastavitev radijske komunikacije lokaln a in statičn a.
 V k orporaciji pa je upravljanje
 Primer kompleksnega centralizirano, dinamično in
 korporacijskega omrežja je optimizirano na nivoju celotne ga
 EDUROAM [33]. Ta poleg omrežja, ki ga tvori več AP.
 omenjenega omogoča tudi Centralizirano upravljanje pri tem
 souporabo različnih ponudnikov omogoči optimalno razporeditev
 identitet (angl. Identity Provider) pri kanalov in oddajnih moči v celotnem
 izobraževalnih in raziskovalnih omrežju (angl. Radio Resource
 institucijah. Uporabnikom omogoča Management , RRM ), dinamično
 gostovanje kjerkoli v omrežju prilagajanje kanalov in oddajnih
 EDUROAM z uporabo iste identitete moči, koordinacijo AP za
 kot jo uporabljajo v svojem minimizacijo medsebojnih
 poslovnem okolju. Raziskovalec iz interferenc, aktivno usmerjanje
 Univerze v Ljubljani se tako lahko v končnih naprav na najbolj ustrezno
 omrežje EDUROAM s svojo identiteto frekvenčno področje ter podporo
 prijavi npr. med obiskom na španski učinkovitemu prehajanju med deli
 univerzi. Povezava ponudnikov omrežja (angl. Fast Roaming) . V
 identitet je izvedena s povezovanjem korporacijskih omrežjih je zaradi
 njihovih strežnikov RADIUS v skupni, gostote uporabnikov tudi uvajanje
 federacijski sistem RADUIS. OFDMA bolj sistematično.
 Dostopovna točka v domačem
 omrežju tipično določa tudi deljeni
ključ za dostop do Wi -Fi, ki je skupen vsem končnim napravam. Ob neželenem
razkritju tega ključa ga moramo spremeniti v AP in v vseh priključenih napravah. V
korporacijske omrežju lahko vsak uporabnik oz. njegove naprave dobijo unikatno
identiteto, kar omo goča granularen nadzor in individualen preklic identitete ter
ločevanje prometa med uporabniki. Preverjanje identitet izvaja avtentikacijski
strežnik, ki mu AP s protokolom RADIUS le posredujej o avtentikacijske zahtevke.
131
## p156
10 Brezžična lokalna omrežja Wi -Fi
Avtentikacijski strežnik je pogosto povezan z obstoječimi sistemi uporabniških
identitet v korporaciji, npr. imenik om Active Directory (angl. Active Directory, AD) .
Uporabniki lahko naprave v omrežje Wi -Fi prijavljajo s svojim domenskim
uporabniškim imenom in geslom.
Korporacijska omrežja uporabljajo tudi razširljivi avtentikacijski protokol (angl.
Extensible Authentication Protocol, EAP) , RFC 3748 . EAP ne definira konkretnega
avtentikacijskega mehanizma, ampak je le komunikacijsko ogrodje , znotraj
katerega lahko izberemo poljubn o avtentikacijsk o metod o. Primeri teh metod so
npr. PEAP -MSCHAPv2 , EAP -TLS ali EAP -TTLS . S tem lahko v korporaciji izbirajo
način overovitve uporabnikove identitete, ki lahko temelji npr. na uporabniških
imenih in geslih, digitalnih certifikatih ali fizičnih identitetah mobilnih naprav.
10.7 Druga brezžična omrežja
Poleg brezžičnih lokalnih omrežij poznamo še druga brezžična omrežja. Njihovi
nameni so drugačni kot pri Wi -Fi, zato
Bluetooth (BT) je brezžična komunikacijska tehnologija kratkega dosega (angl.
Wireless Personal Area Network, WPAN) , namenjena predvsem neposrednemu
povezovanju osebnih naprav, kot so slušalke, tipkovnice, miške, pametne ure,
senzorji in druge naprave interneta stvari . Enako kot Wi -Fi tudi BT deluje na
frekvenčnem področju ISM 2,4 GHz. Zaradi svojega namena pa je tehnologija BT
optimizirana za nizko porabo energije, preprosto vzpostavljanje povezav in
delovanje z majhno oddajno močjo, kar omogoča dolgo avtonomijo baterijsko
napajanih naprav.
Prva inačica BT 1.0 je nastala pod okriljem IEEE. Nato je standardizacijske aktivnosti
in certificiranje prevzela organizacija Bluetooth Special Interest Group (Bluetooth
SIG) . Za vse Vse nadaljnje različice (B T 2.1, 3.0, 4.x, 5.x, 6.x) določa celotno
specifikacijo BT , vključno z radijskim vmesnikom, protokoli, varnostnimi
mehanizmi, profili naprav in postopki za zagotavljanje interoperabilnosti med
izdelki različnih proizvajalcev.
LoRa (angl. Long Range) brezžična komunikacijska tehnologija, namenjena
prenosu majhnih količin podatkov na zelo velike razdalje ob izjemno nizki porabi
energije (angl. Low -Power WAN, LP -WAN) . V kombinaciji z omrežno arhitekturo
LoRaWAN je zasnovana predvsem za naprave kot so merilniki porabe, okoljski
senzorji, sledilne naprave in sistemi za pametna mesta . V primerjavi z omrežji Wi -
Fi, katerih cilj je zagotavljanje visoke prenosne hitrosti in stalne povezljivosti
uporabniških naprav, LoRaWAN daje prednost velikemu dosegu, dolgi življenjski
dobi baterije in zmožnosti povezovanja velikega števila naprav. Temu so prilagojeni
vsi vidiki delovanja LoRa, vključno z modulacijo, kanalskim kodiranjem, pasovnimi
širinami in oddajnimi močmi ter podprtimi podatkovnimi hitrostmi in varnostnimi
mehanizmi. LoRa deluje v nelicenciranih frekvenčnih pasovih pod 1 GHz (v Evropi
predvsem 868 MHz).
132
## p157
11Mobilni sistemi
11Mobilni sistemi
Mobilna komunikacijska omrežja so primer prostranih (angl. Wide -Area Network
WAN) brezžičnih komunikacijskih sistemov. Mobilna omrežja so tipično
operaterska, kar pomeni, da jih zagotavljajo gospodarske družbe, specializirane za
to nalogo. Razlogov, zakaj mobilnih omrežij uporabniki ne postavljamo (angl.
Deploy) sami, je več.
Mobilna omrežja za radijske komunikacije uporabljajo večinoma licencirana
frekvenčna območja, licence pa lahko pridobijo oz. zakupijo le uradno registrirani
operater ji elektronskih komunikacijskih omrežij in storitev . Zanje zakonodaja
opredeljuje jasne zaveze glede varnosti delovanja omrežij in rabe storitev. Mobilna
omrežja so del kritične infrastrukture (npr. podpora delovanju reševalnih služb ter
nujnih telekomunikacij), kar dodatno poudari zahteve glede zanesljivo sti in
varnosti njihovega delovanja.
Število uporabnikov 55 v mobilnem omrežju nekega operaterja je bistveno večje kot
v brezžičnem lokalnem omrežju, tudi če gre za velika poslovna omrežja Wi -Fi.
Mobilna omrežja so prostrana in tipično pokrivajo področje celih držav. Izkazujejo
večjo zanesljivost delovanja, imajo vgrajeno podporo zagotavljanju kvalitete
storitev ter omogočajo gostovanje oz. prehajanje uporabnikov med omrežjih
različnih operaterjev.
Mobilna omrežja omogočajo tudi širok nabor storitev, ki vključuje prenos podatkov
za dostop do interneta, govorne in sporočilne komunikacije ali različne načine
povezovanja za internet stvari. Značilnosti omogočenih storitev vplivajo na
arhitekturo mobilne ga omrežja in obratno. Dvosmernost navezave se odraža tudi
v kompleksnosti mobilnih sistemov ter v značilnostih posameznih generacij.
11.1Generacije mobilnih sistemov
Za prvo generacij (1G) javnih mobilnih sistemov štejemo Nordic Mobile Telephone
(NMT), ki so ga operaterji v Evropi začeli uvajati v 80 - oz. 90 -ih letih prejšnjega
stoletja. Sistem je bil analogen in je omogočal le storitev govorne telefonije. V
Sloveniji je to omrežje imelo približno 40.000 naročnikov in je delovalo skoraj 15 let.
Prehod iz prve v drugo generacijo (2G) je predstavljal bistveno spremembo v
celotni arhitekturi mobilnega sistema. Sistem 2G - z GSM in vsemi njegovimi
nadgradnjami - ter tudi vse sledeče generacije mobilnih sistemov so postali v celoti
digitalni. To pomen i digitalne komunikacije od končnih naprav (npr. telefoni GSM),
prek celotnega radijskega in jedrnega omrežja in pri prehajanju v druga
komunikacijska omrežja. Digitalni komunikacijski sistem 2G je omogočal več
storitev kot enostavni analogni 1G, kljub tem u pa je bila primarna storitev še vedno
govorna telefonija. Temu je bila podrejena celotna arhitektura osnovnega sistema
GSM. Ena od negovornih storitev GSM je bila možnost pošiljanja kratkih sporočil
(angl. Short Message Service, SMS). Dejanska priljublje nost in razmah te storitve je
55 Število naročnikov pri posameznih največjih mobilnih operaterjih na svetu je
nekaj 100 milijonov.
133
## p158
11Mobilni sistemi
daleč presegel pričakovanja ob zasnovi sistema GSM in je poleg govornih
komunikacij pomenila pomemben delež prihodkov mobilnih operaterjev.
 Slika 51: Generacije mobilnih sistemov v Sloveniji in nekatere ključne storitve
S časom so pričakovanja uporabnikov vedno bolj izpostavljala potrebo po hitrejšem
podatkovnem prenosu za mobilni dostop do interneta. Osnovni sistem 2G je
podatkovni prenos omogočal le zelo omejeno. Nekatere nadgradnje 2G so sicer te
zmogljivosti nekoliko povečale, vendar se omejitvam v zasnovi radijskega dela in
arhitekturi omrežja GSM niso mogle ogniti. Tretja generacija (3G) mobilnih
sistemov predstavlja le delno nadgradnjo predhodne. Sistem 3G je dobil nov
radijski del, ki je omogočil dvig hitrosti poda tkovnega prenosa, jedro 3G pa je ostalo
zelo podobno nadgrajenemu jedru 2G in je zato podedovalo tudi vse njegove
omejitve.
Z nenehno naraščajočimi potrebami uporabnikov glede mobilnega dostopa do
interneta je bil zato potreben nov korenit rez v arhitekturi mobilnih sistemov, ki ga
je prinesla četrta generacija (4G). Najbolj očitna novost 4G je t.i. »all -IP« pristop, s
katerim osnovna komunikacijska storitev od terminalov in v celotnem omrežju
postane podatkovni prenos s protokolom IP. Temu je bila podrejena zasnova
arhitekture omrežja 4G, vključno z radijskim delom omrežja.
Trend zahtev po hitrejšem mobilnem dostopu do interneta je bil tudi ključno, a ne
edino pričakovanje za zasnovo generacije 5G. Le -ta generacijo 4G izboljšuje s
podporo aplikacijam, ki zahtevajo izredno zanesljivost delovanja omrežja in
poudarjeno nizke lat ence, ter aplikacijam interneta stvari, kjer je gostota mobilnih
naprav IoT na nekem področju zelo visoka. Predvideni načini uporabe oz. nove
aplikacijske zahteve za omrežja 5G so se odrazili v novem radijskem in jedrnem
delu omrežja, ob tem ohranili prist op »all -IP« ter podprli enostavnejše prilagajanje
omrežja različnim načinom uporabe. Podrobnejšo primerjavo 5G in 4G podaja
poglavje 11.2.
134
## p159
11Mobilni sistemi
Trenutno smo v fazi začetne standardizacije sistemov 6G, ki bo opredelila
konkretne tehnološke pristope v bodočih mobilnih omrežjih. Okvirno so že
določeni nekatere ključni odmiki od arhitekture 5G, saj 6G predvideva integracijo
metod umetne inteligence ne posredno v jedro in radijski del omrežja. Poleg
razširitev komunikacijskih storitev iz 5G naj bi 6G ponujal tudi pozicioniranj e in
integrirano zaznavanje (angl. Integrated Sensing and Communication , ISAC).
 Posamezna generacija mobilnih sistemov v življenjskem ciklu doživi številne
 nadgradnje in dopolnitve. Zato tehnološko ni tako monolitna, kot mogoče
 nakazujejo številčne oznake izhodiščnih generacij. Poimenovanja vmesnih
 nadgradenj za razlikovanje od izhodi ščne inačice so pestra. Nekatere so
 poimenovane po ključnih tehnologijah (npr. EDGE ali GPRS kot nadgradnji
 v 2G GSM), druge z inkrementom osnovne generacije (npr. 3.5G ali 3.75G),
 tretje spet z dodatnimi oznakami, ki nakazujejo izboljšave (npr. Advanced,
 Pro).
Prehodi med generacijami torej pomenijo manjše oz. večje preskoke v
arhitekturah mobilnih sistemov. Nekateri od teh prehodov zahtevajo dopolnitve
fizičnega omrežja (npr. za operaterja postavljanje novih baznih postaj in
spreminjanje radijskega dela omrežja , za uporabnika pa nakup novega mobilnega
terminala), druge so programske nadgradnje jedrnega dela omrežja. Na uvajanje
oz. postavitev mobilnih sistemov različnih generacij poleg razpoložljivosti
tehnologij močno vplivajo poslovni vidiki mobilnih operaterj ev. Celotno delovanje
omrežja operater financira s prodajo komunikacijskih storitev uporabnikom. Slika
51 kaže približno časovnico uvajanja in delovanja posameznih generacij mobilnih
sistemov v Sloveniji. Opazimo, da praktično vedno sočasno delujejo omrežja
različnih generacij. Življenjski cikli omrežja neke generacije pri operaterju so
merljivi v desetletjih , saj skušajo operaterji maksimirati prihode od prodaje storitev
in z njimi pokrivati stroške investicij za postavitev ter vzdrževanje mobilnega
omrežja. Postopne prehode med generacijami upravičuje tudi ravnanje
naročnikov, ki imajo glede ravni mobilnih s toritev različne potrebe in uporabljajo
različno zmogljive mobilne terminale. Danes omrežja 5G (in še vedno tudi 4G)
rešujejo potrebo uporabnikov po zmogljivem dostopu do interneta, zato
operaterjih v njih vlagajo največ. Hkrati pa tudi po desetletjih od z agona omrežje
2G pri ključnih operaterjih v Sloveniji še vedno deluje in npr. zagotavlja govorne
storitve manj zahtevnimi uporabnikom (npr. starostniki z enostavnimi telefoni),
enostavna oddaljena merjenja (npr. odčitavanje števcev prek GPRS) ter opravlja
vlogo kritične infrastrukture (npr. klici na 112 zaradi zelo dobre pokritosti s signalom
2G). Nadgradnje že postavljenega omrežja 2G so minimalne, njegovo vzdrževanje
pa operaterjem ne predstavlja velikega stroška.
Omrežje, ki je bilo v Sloveniji v celoti ugasnjeno, je 1G. Njegov izklop je odredila
Agencija za komunikacijska omrežja in storitve, ko so bile njegove storitve vsem
zagotovljene na druge načine (2G). Ključen motiv izklopa je bilo sproščanje
frekvenčnih ob močij 1G za potrebe novejših generacij, ki frekvenčne pasove
izkoriščajo bistveno bolj učinkovito. Na lastno pobudo posameznih operaterjev so
pretežno izklopljena so tudi omrežja 3G. Njihove storitve govornih komunikacij
lahko na enak način in enako dobro omogočajo omrežja 2G istih operaterjev. Hkrati
135
## p160
11Mobilni sistemi
pa omrežja 3G ne zagotavljajo več danes smiselne storitve prenosa podatkov. Zato
operaterji frekvenčna območja ugasnjenih sistemov 3G raje uporabijo za bolj
zmogljiva omrežja 4G in 5G.
11.2 Omrežja 5G
11.2.1Arhitektura omrežja 5G
Postavitev, arhitekturo in gradnike omrežja 5G lahko dobro predstavimo s
splošnejšimi topološkimi (poglavje 2.5.1) in funkcionalnimi (poglavje 0 ) modeli
komunikacijskih sistemov. Slika 52 prikazuje zelo poenostavljeno topološko
arhitekturo omrežja 5G. Sestavljata ga radijski in jedrni del.
 Slika 52: Poenostavljena arhitektura omrežja 5G
11.2.1.1 Radijski in jedrni del omrežja 5G
Radijski del zagotavlja brezžično komunikacijo med mobilnimi terminali in
omrežje. Zagotavljati mora radijske signale na čim večjem področju mobilnega
operaterja (angl. Mobile Coverage). Idealno bi bilo, če bi s signalom pokrili celotno
področje. V praksi je to zaradi značilnosti terena težko. Operaterji pri gradnji
radijskega omrežja mobilno pokritost najprej zagotavljajo na področjih z veliko
 gostoto uporabnikov (urbana
 območja in ključne cestne povezave).
 Elemente radijskega dostopovnega
 Kasneje s signalom pokrijejo tudi
 omrežja lahko opazimo v naši okolici.
 redkeje naseljena in nenase ljena
 To so bazne postaje, ki jih
 področja. Zato operaterjih pogosto
 prepoznamo po antenskih stolpih in
 kot kazalnik raje navajajo pokritost
 skupkih anten. Praviloma so
 prebivalstva in ne ozemlja. Pokritost
 postavljene na nekoliko višjih legah,
 prebivalstva s 5G pri ključnih
 najpogostejše so v urbanih središčih
 mobilnih operaterjih v Sloveniji še ne
 in avtocestnih pove zavah. Večji doseg tiste v omrežjih 2G/4G. V
 mobilni operaterji v Sloveniji imajo
 slednjih je ta prek 99%. Geoportal
 približno 1000 -1500 baznih postaj.
 AKO S [33] podaja aktualne vpoglede
 Tipično na lokaciji neke bazne
 v stanje mobilnih in drugih
 postaje delujejo antenski sistemi za
 komunikacijskih omrežij v Sloveniji.
 več različnih generacij mobilnih Radijski del 5G skrbi tudi za
 omrežij.
 neopazno predajo priključitve
136
## p161
11Mobilni sistemi
terminala na omrežje, ko se ta premika. Pri tem je uporaba storitev za uporabnika
neprekinjena. Aktualno inačico radijskega omrežja 5G imenujemo 5G NR (angl. 5G
New Radio).
J edrni del omrežja sprejema podatkovne tokove iz radijskega dela, skupaj z njim
tvori dostopovno -agregacijski sloj in s tem možnost posredovanja podatkov med
uporabniškimi terminali in ciljnimi podatkovnimi omrežji. Celotno posredovanje v
5G poteka prek protokola IP – »all -IP«.
Jedrni del je bistven za delovanje nadzornega in storitvenega sloja. Nadzira in
upravlja omrežne vire , ki so potrebni za posredovanje podatkov, pri tem zagotavlja
kvaliteto storitev, izvaja politike in podpira varnost ter optimizira delovanje omrežja.
To je podlaga za zagotavljanje komunikacijskih storitev uporabnikom.
Za razliko od radijskega omrežja, ki je pozornemu opazovalcu vsaj deloma vidno,
jedrni del predstavljajo različni informacijsko -komunikacijski sistemi (podatkovni
centri, strežniška infrastruktura, komunikacijske povezave) pri operaterju omrežja.
11.2.1.2 Izhodišča za arhitekturo omrežij 5G
Na arhitekturo omrežij 5G je močno vplival tudi splošni tehnološki razvoj na
področju informacijsko -komunikacijskih tehnologij. Takšna tehnološka izhodišča
so npr. že omenjeni pristop »all -IP«, poleg tega pa še storitveno osnovana
arhitektura (angl. Servic e Based Architecture, SBA), raba splošno namenske strojne
opreme (angl. Commercial Off -The -Shelf , COTS) ter raba virtualizacije in oblačnih
pristopov. Predhodne generacije mobilnih sistemov, sploh očitno za tiste do
vključno 3G, so temeljile na tradicionalnih, monolitnih, operaterskih oz.
»telekomunikacijskih« pristopih. Ti so se osredotočali predvse m na zanesljivost
delovanja, manj pa na skalabilnost, funkcionalno razširljivost, odprtost ter ceno
mobilnega sistema.
S toritveno osnovana arhitektura SBA razdeli delovanje (jedra) omrežja v ločene
omrežne funkcije (angl. Network Function, NF), s katerimi storitve omrežja
gradimo modularno.
Omrežne funkcije poganjamo na nenamenski strežniški infrastrukturi, vključno z
virtualiziranimi oblačnimi sistemi. Med seboj se povezujejo prek spletnih API -jev.
To zmanjšuje vezanost na posameznega proizvajalca strojne opreme ter
poenostavi in poceni skal iranje. V omrežje lahko poleg komunikacijskih storitev
vgradimo tudi informacijske, npr. možnost lokalnega shranjevanja podatkov za
uporabniške aplikacije blizu roba omrežja (angl. Mobile Edge Computing , MEC ) ter
njihovo obdelavo z metodami strojnega učenja in umetne inteligence v samem
omrežju.
Storitveno osnovana arhitektura omogoča tudi rezinjenje (angl. Slicing). V 5G lahko
mobilni operater na eni fizični infrastrukturi ustvari več ločenih, virtualnih omrežij -
rezin , in vsaki zagotavlja njene izbrane komunikacijske lastnosti – npr. hitrost,
latenco, zanesljivost ali prioriteto. Vsaka rezina deluje neodvisno, kot da bi šlo za
ločeno omrežje, čeprav si vse delijo ist i fizični radijski in jedrni del omrežja. Možnost
uporabe omreži 5G v različnih ciljnih okoljih obravnava poglavje 11.2.3.
11.2.1.3 Ključne omrežne funkcije v jedru 5G
Povezane med seboj in zgrajene za storitveno osredotočeno arhitekturo
predstavljajo ključne omrežne funkcije arhitekturo jedra 5G:
137
## p162
11Mobilni sistemi
 ▪ User Plane Function (UPF) – dejansko usmerja uporabniške podatke
 (podatkovna ravnina). Je edina omrežna funkcija, ki posreduje uporabniški
 promet, ne le signalizacije;
 ▪ Access and Mobility Management Function (AMF) – upravlja dostop
 uporabniške naprave do omrežja, njeno mobilnost (handover), avtentikacijo
 in signalizacijo med napravo in omrežjem;
 ▪ Session Management Function (SMF) – upravlja podatkovne seje (angl.
 PDU Session). Podatkovne seje so dvosmerne, najpogosteje komunikacijske
 seje IP, ki prek celotnega omrežja 5G segajo od uporabniške naprave do
 ciljnega podatkovnega omrežja. SMF npr. dodeljuje naslove IP in nadzira
 UPF;
 ▪ Unified Data Management (UDM) – hrani naročniške podatke in
 uporabniške profile;
 ▪ Policy Control Function (PCF) – določa politike delovanja podatkovnih sej
 in uporabe storitev, npr. QoS, obračunavanje uporabe ter omejitve pasovne
 širine.
 Slika 53: Ključne omrežne funkcije v jedru 5G
138
## p163
11Mobilni sistemi
V jedru 5G so pogosto podprte tudi:
 ▪ Network Repository Function (NRF) – je imenik oz. register vseh NF -jev in
 omogoča, da se funkcije med sabo odkrijejo in registrirajo (angl. Service
 Discovery);
 ▪ Authentication Server Function (AUSF) – izvaja avtentikacijo uporabniške
 naprave;
 ▪ Network Slice Selection Function (NSSF) – izbere ustrezno omrežno rezino
 za napravo;
 ▪ Network Exposure Function (NEF ) – prek API -jev izpostavi zmogljivosti
 omrežja zunanjim aplikacijam, npr. za določene scenarije IoT.
11.2.1.4 Ciljna podatkovna omrežja za 5G
Jedrni del omrežja 5G se povezuje s ključnimi podatkovnimi omrežji 56 (angl. Data
Network), ki predstavljajo smisel uporabe storitev 5G. V latovščini 5G so podatkovna
omrežja ciljni informacijsko -komunikacijski sistemi, na katere se z rabo mobilnih
sistemov povezujejo uporabniki. Ključna podatkovna omrežja za 5G so:
 ▪ internet,
 ▪ poslovna omrežja in
 ▪ IP -multimedijski podsistem (angl. IP Multimedia Subsystem , IMS ) – glej
 poglavje 11.2.4.
11.2.2 Specifikacije in standardizacija 5G
Specifikacije in standardizacijo mobilnih sistemov soustvarjata mednarodno
standarizacijska institucija ITU -R ter organizacija Third Generation Partnership
Project , 3GPP 57 [34] . ITU -R je formalno standardizacijsko telo, ki zagotavlja globalno
legitimnost in usklajenost z ureditvijo frekvenčnega spektra ter definira vizijo,
ključne zmogljivosti in tehnične zahteve ter metodologijo evalvacije. 3GPP, ki je
industrijsko partnerstvo in ne uradna standardizacijska organizacija, pa je zadolžen
za razvoj same tehnologije (protokoli, arhitektura). 3GPP nato rezultat svojega dela
formalno vrne v ITU -R kot t.i. kandidatno tehnologijo.
Vizijo 5 generacije mobilnih sistemov je ITU -R opredelil v dokumentu M.2083 [35], ki
se imenuje IMT -2020. Tehnične specifikacije, ki jih pripravlja 3GPP, predstavljajo
kompleten opis generacije mobilnih komunikacij in vključujejo določitev nabora
56 Čeprav podatkovna omrežja niso del arhitekture samega mobilnega omrežja, je
omrežje 5G načrtovano za povezovanje z njimi. To se kaže med drugim v
standardiziranih vmesnikih med 5G in podatkovnimi omrežji. Ti vmesniki ne
omogočajo le dvosmernega prenosa up orabniških podatkov, temveč tudi
sodelovanje pri kontroli uporabe in delovanja storitev, npr. pri logiki upravljanja
govorne zveze med dvema uporabnikoma ali preverjanju varnosti na podlagi
lokacije pri dostopu do poslovnega omrežja.
57 Kot nakazuje ime, je 3GPP prevzela specifikacije in standardizacijo že za omrežja
3G, nadaljevala v 4G in 5G ter je ključna tudi za opredelitev namena in tehnologij
tudi za prihajajoče sisteme 6G.
139
## p164
11Mobilni sistemi
storitvenih zmogljivosti (angl. Service Capabilites), informacijsko -komunikacijske
tehnologije za radijski in jedrni del omrežja ter arhitekturo mobilnega sistema.
3GPP svoje standarde objavlja v izdajah (angl. Release, Rel). Rel. 15 je prinesel
temeljno s tandardizacijo za 5G in sicer novo:
 ▪ radijsko tehnologijo 5G NR,
 ▪ jedro omrežja 5G Core s SBA, popolno ločitvijo uporabniške in kontrolne
 ravni in rezinjenjem, ter
 ▪ arhitekturo, ki podpira uporabo tako starejšega jedra iz omrežji 4G (za
 začetne faze uvajanja 5G sistemov) kot novega jedra 5G (za polno
 funkcionalnost 5G).
Sledeči izdaji Rel. 16 in 17 sta dodali specializirane funkcionalnosti, npr. polno
delovanje za zanesljive komunikacije z nizko latenco, podporo za naprave z
zmanjšanimi zmogljivostmi (angl. Reduced Capabilities, RedCap), industrijski IoT
in povezovanje vo zila z vsem (angl. Vehicle -to -Everything , V2X ) ter napredno
rezinjenje.
11.2.3 Podpora uporabi v različnih ciljnih okoljih
Vizija 5G je temeljila na predvidenih scenarijih uporabe in aplikacijah, ki jih
predhodne generacije, vključno s 4G niso mogle zadovoljivo podpreti. Prevideli so
tri ključne smeri uporabniških scenarijev, ki izkazujejo raznolike zahteve po
performančnih ka zalnikih , ki jih morajo sistemi 5G zagotoviti.
 ▪ Izboljšan mobilni širokopasovni dostop (angl. Enhanced Mobile
 Broadband, eMBB )
 Scenariji eMBB se nanašajo na uporabnika osredotočene aplikacije, ki
 zahtevajo visoke bitne hitrosti. To so predvsem aplikacije, kot so je
 pretakanje videoposnetkov visoke ločljivosti (4K/8K), obogatena (angl.
 Augmented Reality, AR) in navidezna resničnost (angl. Virtual Reality, VR).
 Tipični kazalniki, ki opredeljujejo komunikacije pri tovrstnih uporabniških
 scenarijih, so vršne bitne hitrosti 20 Gb/s od omrežja in 10 Gb/s proti omrežju,
 efektivne uporabniške 100 Mb/s in 50 Mb/s ter zmogljivosti pri gostem
 pokrivanju 10 Mb/s/m².
 ▪ Zanesljive komunikacije z nizko zakasnitvijo (angl. Ultra -Reliable Low
 Latency Communications, uRLLC )
 Scenarije uRLLC predstavljajo aplikacije, ki zahtevajo visoko raven in
 garantirano kvaliteto komunikacijskih storitev. Vključujejo npr. industrijske
 kontrolne sisteme, operacije na daljavo, pametna elektro energetska
 omrežja, varnost v prometu in avtonomno vožnjo.
 Tipični kazalniki, ki opredeljujejo komunikacije pri tovrstnih uporabniških
 scenarijih, so zakasnitve pod 1 ms in zanesljivost prenosa PDU do te
 zakasnitve večja od 99,999%.
 ▪ Množične strojne komunikacije (angl. Massive Machine -Type
 Communications, mMTC )
140
## p165
11Mobilni sistemi
 Tipični kazalniki, ki opredeljujejo komunikacije pri tovrstnih uporabniških
 scenarijih, so gostota naprav do 10 6/km 2 in bistveno nižja poraba energije za
 komunikacijo.
 Slika 54 : Scenariji uporabe 5G, v ir: ITU -R IMT Requirements
Uporabniški scenariji in značilnosti komunikacijskih storitev v 5G kažejo, da so
omrežja 5G namenjena delovanju zelo različnih vertikal. Vertikale so poslovne sfere
- od industrije, prometa, logistike, energetike, do reševalnih služb, medicine ali
nujnih k omunikacij - ki so v preteklosti praviloma uporabljale lastniške in
namenske komunikacijske sisteme, prilagojene njihovim zahtevam. Sistemi 5G
prvič ponujajo realno možnost poenotenja.
Prednosti enotnega mobilnega sistema, v primerjavi z razdrobljenimi lastniškimi,
so številne: boljša je pokritost s signalom, boljše je lahko vzdrževanje in upravljanje
omrežja, vzpostavitev omrežja je cenejša. Večja je tudi interoperabilnost in varnost.
O mrežje 5G lahko ob tem po potrebi in brez dodatne gradnje omrežja ponudi tudi
storitve, ki jih trenutno neka vertikala še ne potrebuje, ampak se z novimi
aplikacijami v neki vertikali pojavijo naknadno.
Rezinjenje je tehnični vidik podpore različnim vertikalam. Gre za virtualizacijo
omrežnih virov v radijskem in jedrnem omrežju nekega operaterja, ki delovanje
rezin izolira med seboj. To je pomembno zaradi:
 ▪ varnosti - komunikacija različnih rezin je v celoti ločena,
 ▪ uporabniških scenarijev v posamezni rezini - ločene nastavitve
 performančnih indikatorjev in rezervacija virov v fizičnem omrežju za
 zagotavljanje teh parametrov ter
 ▪ prioretizacije rezin - v primeru katastrofalnega izpada v mobilnem omrežju
 se viri uporabijo npr. za delovanje rezine za kritične komunikacije, ne pa tudi
 za rezino širokopasovnega dostopa do interneta za rezidenčne uporabnike.
Dodatna možnosti omrežij 5G so zasebna mobilna omrežja. Ta uporabljajo princip
rezinjenja, poleg tega pa lahko tudi dodatno nadgrajen radijskih del na področju
zasebnega omrežja (npr. ob železniških povezavah ali v pristanišču). Zasebno
141
## p166
11Mobilni sistemi
omrežje 5G lahko v celoti gostuje na fizični infrastrukturi operaterja, uporabi lahko
le njegov radijskih del in mu doda lastno jedro, itd. S tem je možna popolna
prilagoditev tehničnim, poslovnim in kadrovskim potrebam in zmogljivostim
zasebne vertikale.
Prilagodljivost arhitekture omrežij 5G se kaže tudi v alternativnih možnostih
njihove postavitve (angl. Deployment). Že izhodiščna inačica standardov (Rel. 15) je
predvidela nesamostojno (angl. Non -Stand Alone, NSA) in samostojno (angl. Stand
Alone, SA) po stavitev omrežja 5G. Samostojna postavitev predstavlja »pravo«
omrežje 5G, torej 5G NR in 5G Core in jo kaže Slika 52. Ta postavitev zagotavlja vse
za 5G predvidene performančne indikatorje in podpira tudi vse tri tipe
uporabniških scenarijev, eMBB, URLLC in mMTC.
Nesamostojna postavitev je bila predvidena za prvo fazo prehoda iz omrežji 4G v
5G. Uporablja nov radijskih del 5G NG, ki pa je povezan na starejše jedro omrežja
4G. Takšna postavitev je bistveno enostavnejša in cenejša od SA, saj ne zahteva
nadgradnje jed rnega dela omrežja. Zlasti primerna je za operaterje mobilnih
sistemov, ki že imajo delujoče omrežje 4G. Omejitev postavitve NSA je, da podpira
le eMBB in s tem omejen nabor scenarijev uporabe. Za večino obstoječih
operaterjev ta omejitev ni bila kritična. Tržno najbolj zanimiva in takoj prodajljiva
storitev je ravno storitev zmogljivega mobilnega dostopa do interneta, ki je z eMBB
v primerjavi s 4G znatno izboljšana. V Sloveniji smo prvo postavitev SA dobili
približno 3 leta po prvi NSA.
11.2.4 Govorne komunikacije v 5G – IP -Multimedia
 Subsystem
Omrežje 5G govornih storitev – telefonskih klicev – ne zagotavlja neposredno. Za
razliko od omrežij 2G in 3G, kjer je arhitektura omrežja in zasnova njegovega jedra
zagotavljala namenske komunikacijske storitve za posredovanje govorne
komunikacije, posredu je 5G celoten uporabniški promet le s protokolom IP. Čeprav
arhitektura 5G (enako velja tudi za 4G) ni specializirana za govorne komunikacije,
te s posredovanje prek IP seveda še vedno lahko zagotovimo. Princip prenosa
govora prek IP (angl. Voice over IP, VoIP) je poznan že v drugih poslovnih in tudi
ožičenih operaterskih omrežjih.
Prenos govora v omrežjih 5G prek IP se imenuje Voice over New Radio (VoNR). Za
posredovanje digitaliziranega govora uporablja IP oz. omrežno funkcijo UPF
(poglavje 11.2.1.3), enako kot za vse ostale tipe uporabniškega prometa. Govorne
komunikacije prek IP pa poleg posredovanja digitalizranega govora za delovanje
potrebujejo tudi kontrolno logiko, ki omogoča npr. klicanje, vzpostavitev povezav
ali preusmeritve klicev. Logiko izvajanja govornih povezav, enako pa tudi video
klicev in izmenjave kratkih sporočil SMS, v sistemih 5G omogoča IP -multimedijski
podsistem (IMS), ki je eno od ciljih podatkovnih omrežij (poglavje 11.2.1.3) za jedro
5G. IMS torej povezama logiko upravljanja govornih in video povezav ter
posredovanja SMS.
Mehanizem, s katerim si IMS, jedro in uporabniške naprave izmenjujejo sporočila z
kontrolo IP multimedijskih storitev, je protokol za inicializacijo sej (angl. Session
Intialization Protocol, SIP). Gre za isti protokol, ki ga srečamo tudi v drugih sistemih
VoIP ter pri prenosu govora v 4G (angl. Voice -over LTE, VoLTE).
142
## p167
11Mobilni sistemi
IMS torej ni integralni del arhitekture 5G. Operaterji ga namestijo in uporabijo
takrat, ko bi prek omrežja 5G uporabnikom želeli zagotavljati tudi govorne in druge
multimedijske storitve. IMS sodeluje s funkcijo PCF v omrežju 5G, da se govornemu
prometu z agotovi posredovanje z ustrezno kvaliteto (nizke latence in nizko
potresavanje latence). Ker se sistem IMS nahaja izven arhitekture mobilnega
omrežja, je dostopovno agnostičen (angl. Access -Agnostic). Zato lahko isti sistem
deluje z jedri omrežja 5G ali 4G , enako pa tudi z ožičenimi dostopovnimi omrežji.
Rabo VoNR mora podpirati tudi uporabniška naprava. Zato številne postavitve
sistemov 5G poleg VoNR omogočajo možnost klicanja prek 4G ali celo 3G/2G
omrežij, ko tega prek VoNR ne bi bilo mogoče narediti. Prehod na alternativno
možnost (angl. Fallback) se i zvede avtomatično. Funkcija Sin gle Radio Voice Call
Continuity ( SRVCC ) poskrbi še za neprekinjene prehode klicev med alternativnimi
načini zagotavljanja govornih storitev, kjer povezljivost 5G ni na voljo.
11.2.5 Radijske komunikacije v 5G
V mobilnih omrežjih pokrivanje z radijskim signalom uredimo tako, da celotno
področje razdelimo na prostorsko omejene celice.
Celice so v praksi različno velike. Prilagajanje velikosti celic gostoti uporabnikov na
nekem področju, je za operaterje pomemben način večanja oz. prilagajanja
kapacitete radijskega dostopovnega omrežja dejanskim potrebam. Skupno
kapaciteto komunikacijske ga kanala, ki ga ustvarja neka celica, si med seboj delijo
vsi uporabniki v tej celici. Z manjšanjem celic, višamo efektivno hitrost, ki jo izkusi
posamezni uporabnik. Celice v gosteje naseljenih področjih so zato manjše, v
redkeje poseljenih pa večje. Oči ten trend pri prehodih med vsemi generacijami
mobilnih sistemov je manjšanje celic, saj so pričakovane zmogljivosti omrežja
vedno večje.
11.2.5.1 Reševanje problema interferenc na robovih celic
Ker radijskega signala v praski ne moremo omejiti natančno na rob celice, se
sosednje celice med seboj deloma prekrivajo, Problem interference radijskih
signalov mobilna omrežja rešujejo na različne načine.
 1. V omrežjih 2G (GSM) je celotno frekvenčno območje razdeljeno na več delov,
 npr. 7. Vsaka celica lahko uporabi le del celotnega frekvenčnega območja in
 sicer tako, da so frekvence sosednjih celic različne. Isto frekvenco lahko
 ponovno uporabimo (angl. Reuse) šele v neprekrivajoči se celici. Faktor
 pouporabe (angl. Reuse Factor) pove, na koliko celic se razdeli celoten
 razpoložljivi spekter, preden se frekvenca ponovno uporabi.
 Pasovna širina v neki celici je neposredno povezana s faktorjem pouporabe.
 Večji ko je ta, manjšo pasovno širino ima celica dejansko na razpolago.
 Omrežja 2G nimajo drugih mehanizmov za bolj proti medcelični
 interferenci. Morebitna uporaba istih frekvenc n a sosednjih celicah bi zato
 vodila do odpovedi delovanja radijskega omrežja na področju prekrivanja.
 Delitev za pouporabo se neposredno odraža v zmanjšani kapaciteti
 komunikacijskega kanala (glej poglavje 2.2.4 ), ki ga tvori celica oz. v
 zmanjšani kapaciteti celotnega radijskega dostopovnega omrežja.
143
## p168
11Mobilni sistemi
 V naslednjih generacijah mobilnih sistemov problem interference signalov
 sosednjih celic rešujemo na drugačne načine in ne s frekvenčnim
 načrtovanjem.
 2. Sistemi 3G uporabljajo kodni sodostop (angl. Code Division Multiple Access,
 CDMA) oz. kodno ločevanje in s tem iste frekvence tudi v sosednjih celicah.
 Interferenca signalov sosednjih celic se odraža kot šum, ki sicer vpliva na
 kapaciteto kanala prek razme rja S/N, delovanje radijske komunikacije pa ne
 onemogoči.
 3. Omrežja 4G in 5G uporabljajo princip ortogonalnega frekvenčnega
 sodostopa (angl. Orthogonal Frequency -Division Multiple Access, OFDMA).
 Ta dopušča faktor pouporabe 1 oz. uporabo celotnega razpoložljivega
 frekvenčnega spektra v vsaki celici.
 Vendar OFDMA problema interference na robovih celic ne reši avtomatično.
 Je podlaga za dodatne mehanizme, ki problem obvladujejo:
 o koordinacija med sosednjimi celicami (angl. Inter -Cell Interference
 Coordination, ICIC) o tem, katere RB uporabljajo za robne uporabnike;
 o nadzor moči (angl. Power Control);
 o frekvenčno -selektivno razvrščanje (angl. Scheduling) glede na stanje
 kanala;
 o oblikovanje snopov radijski signalov (angl. Beamforming) na podlagi
 MIMO, ki prostorsko zmanjša interferenco.
11.2.5.2 OFDMA
V poglavju 10.3 smo omenili modulacijo OFDM, uporabljeno v sodobnih sistemih
Wi -Fi. Pri tem se razpoložljiv frekvenčnih pas razdeli na niz podnosilcev. Podnosilci
se razlikujejo po nosilnih frekvencah, ki so izbrane tako, da so signali sosednjih
podnosilcev ortogonalni – vrh podnosilca pade ravno v ničlo sosednjih podnosilcev.
Podnosilci se zato kljub prekrivanju ne motijo. OFDM naredi radijsko komunikacijo
bolj učinkovito, odporno na presihe signala in manj občutljiv o na časovno
razpršitev signala zaradi odbojev .
OFDMA uporablja deloma podoben pristop in delitev na frekvenčno ortogonalne
podnosilce. Razmik med sosednjimi nosilci (angl. Subcarrier Spacing, SCS) je v LTE
(radijski dostop v 4G) fiksen in znaša 15 kHz. V 5G NR je SCS skalabilen, znaša od 15
do 240kHz. Odvisen je od frekvenčnega območja delovanja radijskega dela
omrežja. Po 12 podnosilcev je združenih v blok (angl. Resouce Block, RB).
Bistveno za OFDMA (v primerjavi z OFDM - brez A) je, da pravico do uporabe
posameznega podnosilca (oz. v mobilnih sistemih posameznega bloka
podnosilcev) dinam ično dodeljujemo različnim napravam. To omogoča fleksibilno
alokacijo zmogljivosti radijskega omrežja glede na potrebe naprave in trenutno
stanje radijskega kanala vsakega uporabnika.
11.2.5.3 Frekvenčna območ ja za delovanje sistemov 5G
Frekvenčni prostor za radijska omrežja 5G je precej drugačen od ureditev v
predhodnih inačicah mobilnih sistemov. Uporablja bistveno večji nabor
frekvenčnih območij, širše frekvenčne kanale in skalabilen razmik med podnosilci
pri OFDMA. 5G NR deli spekter na dva frekvenčna razpona ( angl. Frequency Range,
FR):
144
## p169
11Mobilni sistemi
Frekvenčni razpon (FR1 ) sega od 410 MHz do 7,125 GHz . Omogoča kanale s pasovno
širino do 100 MHz. FR1 je marketinško poimenovan tudi "sub -6 GHz" ali "sub -6".
Razpon FR1 se osredotoča na dobro pokritost terena s signalom. Zaradi ožjih
frekvenčnih pasov kor FR2 pa omogoča nižje komunikacijske hitrosti. FR1 obsega
obstoječe frekvenčne pasove iz 2G/3G/4G in vključuje nekatere nove.
Frekvenčni razpon 2 (FR2) sega od 24,25 GHz do 71 GHz , z marketinškim imenom
»milimetrski valovi « (angl. mmWave) , omogoča kanale s pasovno širino do 400
MHz. FR2 se nadalje deli na dva podrazpona, FR2 -1 24,25 –52,6 GHz in FR2 -2 52,6 –71
GHz.
Frekvenčn i razpon FR2 je primarno namenjen za vstopne točke (angl. Hotspot) oz.
rabo v gosto naseljenih območjih. Zaradi visokih frekvenc ga odlikuje kratek doseg
(za majhne celice) , zaradi velikih pasovnih širin pa velika kapaciteta.
V Sloveniji je bila pravica do uporabe novih frekvenčnih območij v razponih FR1 in
FR2 mobilnim operaterjem dodeljena leta 2021 na dražbi, ji jo je izvedla AKOS. 5G
radijska omrežja slovenskih operaterjev zaradi potreb uporabnikov trenutno
pretežno delujej o na FR1. Delovanje v FR2 se preizkuša v pilotnih postavitvah.
11.3 Prihodnost mobilnih sistemov – IMT -2030 in 6G
Tudi prihodnost mobilnih sistemov v tesnem sodelovanju ITU -R in 3GPP. ITU -R je z
IMT -2030 [36] že definiral vizijo, ključne zmogljivosti in tehnične zahteve ter
metodologijo evalvacije sistemov 6G. Trenutno (Rel. 20) se pri 3GPP končuje
definicija zahtev storitev in sistemske arhitekture 6G . V zporedno z razvoje m 5G -
Advanced poteka tudi študija scenarijev in zahtev za radijski del 6G. Prvo celovito
specifikacijo 6G pričakujemo v Rel. 21 (2029) ter njene dodelave v Rel. 22. Prve
komercialne postavitve omrežij 6G lahko pričakujemo v letu 2030, z godnje pilotne
postavitve pa že kakšno leto prej.
Vizija IMT -2030 [37] podaja šest scenarijev uporabe za naslednjo generacijo
mobilnih sistemov. Od teh trije nadgrajujejo scenarije eMBB, URLLC in mMTC,
poznane iz 5G. Trije novi scenariji pa dodajo drugačne poudarke:
 ▪ Vseprisotna povezljivost (angl. Ubiquitous Connectivity) je navezovanje na
 druge obstoječe brezžične komunikacijske sisteme, npr. satelitske sisteme
 ali namenska omrežja LP -WAN za IoT, da bi komunikacijsko povezljivost
 zagotovili tudi na območjih, ki so z radijskim signalom slabše pokrita, npr. v
 nenaseljenih, r edno poseljenih ali ruralnih področjih.
 ▪ Umetna inteligenca in komunikacije (angl. Artificial Intelligence and
 Communication) predvideva, da bo umetna inteligenca postala naravni
 sestavni del (angl. Native) omrežja, ne le aplikacija, ki sicer uporablja
 komunikacijske zmogljivosti omrežja, a se izvaja izven njega. Omrežje bo
 tako hkrati podpiralo storitve AI in uporabljalo AI za l astno delovanje. Zato se
 ta scenarij deloma prekriva z in dopolnjuje ostalih pet ter deluje kot vzvod za
 njihovo delovanje.
 Primeri uporabe v tem scenariju so porazdeljeno izvajanje modelov AI
 (deloma na robu omrežja, deloma v oblaku), avtonomna kolaboracija vozil,
145
## p170
11Mobilni sistemi
 robotov, itd. v realnem času ali samodejno upravljanje radijskega in jedrnega
 dela omrežja.
 Tehnološke zahteve scenarija so zelo nizka latenca in visoka zanesljivost za
 distribucijo izračunov AI ter ogromna prepustnost za prenos modelov med
 elementi arhitekture omrežja. Scenarij uvaja novo metriko mobilnih omrežij:
 zmogljivosti za AI (angl. AI Ca pacity), ki se nanaša na učenje modelov in
 inferenco znotraj omrežja, ne le na klasične hitrosti prenosa podatkov.
 ▪ Integrirano zaznavanje in komunikacije (angl. Integrated Sensing and
 Communication) pomeni, da iste radijske signale uporabljamo hkrati za
 komunikacijo in zaznavanje. Bazne postaje lahko tako zaznavajo objekte,
 njihovo lokacijo in gibanje, razdaljo ali hitrost.
 Ključni primeri uporabi bi lahko bili zaznavanje ovir, oseb ali vozil,
 prepoznava gest brez dodatnih nosljivih naprav, zaznavanje padavin prek
 radijskih signalov ali natančno sledenje objektom v tovarnah in pri logistiki.
 Integrirano zaznavanje od omrežja pričakuje visoko ločljivost v prostoru in
 času ter izpostavlja potrebo po uporabi višjih frekvenčnih pasov za boljšo
 ločljivost zaznavanja.
146
## p171
12 Dodatni viri
12 Dodatni viri
[1] C. E. Shannon, “A Mathematical Theory of Communication,” Bell Syst. Tech. J. ,
 vol. 27, no. 3, pp. 379 –423, Jul. 1948, doi: 10.1002/j.1538 -7305.1948.tb01338.x.
[2] C. Shannon, “A Mathematical Theory of Communication,” BELL Syst. Tech. J. , vol.
 27, no. 4, pp. 623 –656, 1948, doi: 10.1002/j.1538 -7305.1948.tb00917.x.
[3] J. G. Proakis and M. Salehi, Digital Communications, 5th edition . McGraw -Hill
 Higher Education, 2008. [Online]. Available:
 https://books.google.si/books?id=tOpKAQAACAAJ
[4] Sašo Tomažič, Digitalne komunikacije: prenos digitalnih signalov . Založba FE,
 2017. Accessed: Oct. 08, 2024. [Online]. Available:
 http://www.dlib.si/details/URN:NBN:SI:doc -2BS25AQC
[5] Pavešić, Nikola, Informacija in kodi , 1st ed. Ljubljana: Fakulteta za
 elektrotehniko, 1997.
[6] “ISO/IEC 7498 -1:1994,” ISO. Accessed: Nov. 28, 2024. [Online]. Available:
 https://www.iso.org/standard/20269.html
[7] R. Braden, “Requirements for Internet Hosts - Communication Layers,” RFC
 Editor, RFC1122, Oct. 1989. doi: 10.17487/rfc1122.
[8] “E.164 : The international public telecommunication numbering plan.”
 Accessed: Feb. 26, 2025. [Online]. Available: https://www.itu.int/rec/T -REC -E.164 -
 201011-I/en
[9] D. B. Johnson, J. Arkko, and C. E. Perkins, “Mobility Support in IPv6,” Internet
 Engineering Task Force, Request for Comments RFC 6275, Jul. 2011. doi:
 10.17487/RFC6275.
[10] “About USB -IF,” USB Implementers Forum. Accessed: Mar. 25, 2025. [Online].
 Available: https://www.usb.org/about
[11]“IEEE 802.3 Ethernet.” Accessed: Mar. 25, 2025. [Online]. Available:
 https://www.ieee802.org/3/
[12] “OUI Registry.” Accessed: Apr. 25, 2025. [Online]. Available: https://standards -
 oui.ieee.org/
[13] “Internet Protocol,” Internet Engineering Task Force, Request for Comments
 RFC 791, Sep. 1981. doi: 10.17487/RFC0791.
[14] S. E. Deering and B. Hinden, “Internet Protocol, Version 6 (IPv6) Specification,”
 Internet Engineering Task Force, Request for Comments RFC 8200, Jul. 2017.
 doi: 10.17487/RFC8200.
[15] “IANA IPv4 Special -Purpose Address Registry.” Accessed: May 21, 2025. [Online].
 Available: https://www.iana.org/assignments/iana -ipv4 -special -registry/iana -
 ipv4 -special -registry.xhtml#iana -ipv4 -special -registry -1
[16] M. Cotton, L. Vegoda, R. Bonica, and B. Haberman, “Special -Purpose IP Address
 Registries,” Internet Engineering Task Force, Request for Comments RFC 6890,
 Apr. 2013. doi: 10.17487/RFC6890.
147
## p172
12 Dodatni viri
[17] D. Meyer, M. Cotton, and L. Vegoda, “IANA Guidelines for IPv4 Multicast Address
 Assignments,” Internet Engineering Task Force, Request for Comments RFC
 5771, Mar. 2010. doi: 10.17487/RFC5771.
[18] R. Droms, “Dynamic Host Configuration Protocol,” Internet Engineering Task
 Force, Request for Comments RFC 2131, Mar. 1997. doi: 10.17487/RFC2131.
[19] “Routing Information Protocol,” Internet Engineering Task Force, Request for
 Comments RFC 1058, Jun. 1988. doi: 10.17487/RFC1058.
[20] J. Moy, “OSPF Version 2,” Internet Engineering Task Force, Request for
 Comments RFC 2328, Apr. 1998. doi: 10.17487/RFC2328.
[21] Y. Rekhter, S. Hares, and T. Li, “A Border Gateway Protocol 4 (BGP -4),” Internet
 Engineering Task Force, Request for Comments RFC 4271, Jan. 2006. doi:
 10.17487/RFC4271.
[22] “Internet Control Message Protocol,” Internet Engineering Task Force,
 Request for Comments RFC 792, Sep. 1981. doi: 10.17487/RFC0792.
[23] K. Seo and S. Kent, “Security Architecture for the Internet Protocol,” Internet
 Engineering Task Force, Request for Comments RFC 4301, Dec. 2005. doi:
 10.17487/RFC4301.
[24] “Assigned Numbers,” Internet Engineering Task Force, Request for
 Comments RFC 1340, Jul. 1992. doi: 10.17487/RFC1340.
[25] “User Datagram Protocol,” Internet Engineering Task Force, Request for
 Comments RFC 768, Aug. 1980. doi: 10.17487/RFC0768.
[26] “Transmission Control Protocol,” Internet Engineering Task Force, Request
 for Comments RFC 793, Sep. 1981. doi: 10.17487/RFC0793.
[27] W. Eddy, “Transmission Control Protocol (TCP),” Internet Engineering Task
 Force, Request for Comments RFC 9293, Aug. 2022. doi: 10.17487/RFC9293.
[28] “Pi -hole – Network -wide Ad Blocking.” Accessed: Aug. 22, 2025. [Online].
 Available: https://pi -hole.net/
[29] “Cloud Delivered Enterprise Security by OpenDNS,” OpenDNS. Accessed:
 Aug. 22, 2025. [Online]. Available: https://www.opendns.com/
[30] T. Berners -Lee, R. T. Fielding, and L. M. Masinter, “Uniform Resource Identifier
 (URI): Generic Syntax,” Internet Engineering Task Force, Request for Comments
 RFC 3986, Jan. 2005. doi: 10.17487/RFC3986.
[31] “IEEE 802.11 - The Working Group for WLAN Standards.” Accessed: Jul. 02, 2026.
 [Online]. Available: https://www.ieee802.org/11/
[32] “Wi -Fi Alliance,” Wi -Fi Alliance. Accessed: Jul. 02, 2026. [Online]. Available:
 https://www.wi -fi.com
[33] “Geoportal AKOS.” Accessed: Aug. 31, 2026. [Online]. Available:
 https://gis.akos -rs.si/
[34] “3GPP – The Mobile Broadband Standard,” 3GPP. Accessed: Sep. 02, 2026.
 [Online]. Available: https://www.3gpp.org/
148
## p173
12 Dodatni viri
[35] “M.2083 : IMT Vision - Framework and overall objectives of the future
 development of IMT for 2020 and beyond.” Accessed: Sep. 07, 2026. [Online].
 Available: https://www.itu.int/rec/R -REC -M.2083 -0 -201509 -I/en
[36] “M.2160 : Framework and overall objectives of the future development of IMT
 for 2030 and beyond.” Accessed: Sep. 05, 2026. [Online]. Available:
 https://www.itu.int/rec/R -REC -M.2160/en
[37] “IMT towards 2030 and beyond (IMT -2030),” ITU. Accessed: Sep. 05, 2026.
 [Online]. Available: https://www.itu.int:443/en/ITU -R/study -
 groups/rsg5/rwp5d/imt -2030/pages/default.aspx
149
