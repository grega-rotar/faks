## p1
Wi-Fi
 Predmet: Komunikacijski sistemi
© www.ltfe.org 1
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Razvrstitev brezžičnih komunikacijskih sistemov
 • Glede na območje pokrivanje oddajnika ali omrežja
 − WBAN (angl. Wireless Body Area Networks)
 • do 10 cm: NFC, pasivni RFID, do nekaj 100 kbit/s
 WLAN
 − WPAN (angl. Wireless Personal Area Networks) WWAN
 Wi-Fi (802.11xx)
 • do 10 m: Bluetooth, ZigBee, ANT+, do nekaj Mbit/s Mobilna omrežja
 − WLAN (angl. Wireless Local Area Networks)
 WGAN
 • do nekaj 100 m: Wi-Fi, hitrosti proti 10 Gbit/s
 Sateliti
 − WMAN (angl. Wireless Metropolitan Area Networks)
 WPAN
 • do nekaj km: WiMAX, hitrosti nekaj 10 Mbit/s
 Bluetooth, ZigBee
 − LPWAN (angl. Low-Power Wide-Area Networks)
 • do nekaj 10 km: LoRa, SigFox, NB-IoT, LTE-M, tipično do nekaj
 10 kbit/s WBAN LPWAN
 − WWAN (angl. Wireless Wide-Area Networks) RFID, NFC LoRa, SigFox,
 • pokrivanje naseljenih področij: mobilna omrežja do 5G, hitrosti NB-IoT, LTE-M
 preko 1 Gbit/s
 Radijsko pokrivanje oz. doseg
 − WGAN (angl. Wireless Global Area Networks):
 • satelitsko pokrivanje dela zemeljske oble: Inmarsat, Iridium,
 Globalstar, Thuraya, hitrosti do 1 Mbit/s
 • Starlink kot inovativen koncept satelitske širokopasovnosti s cca.
 10000 satelitov, povprečno D/U: 65–260/15–35 Mbit/s (maj
 2026)
 6
© www.ltfe.org
## p4
Brezžični komunikacijski sistemi:
 radijski dostop + „core“
 • Zaledni del: možne naloge
 − Upravljanje radijskega dela
 − Zagotavljanje mobilnosti
 − Kontrola dostopa (do komunikacijskih
 storitev)
 • Souporaba (komunikacijskih storitev)
 • Zaračunavanje rabe
 • Varnost
 • Zakonodaja
 • Radijski del
 − Učinkovit prenos v razpoložljivih
 frekvenčnih kanalih
 • Kodiranje
 • Korekcija napak
 − Sodostop do medija
 7
© www.ltfe.org
## p5
WLAN in Wi-Fi - standardizacija
 • Standardizacija pod okriljem IEEE: družina • Uporaba nelicenčnih področij ISM na 2,4
 802.11 GHz, 5 GHz in višjih (6 GHz, 60 GHz)
 − Standardizira radijske različice:
 • Postopne izboljšave mehanizmov za
 • (b/g/n/ac/ax/be)
 − Doseganje višjih hitrosti, nižjih zakasnitev,
 − in mehanizme
 večje robustnosti
 • i = varnost
 − Masovno uporabo v konferenčnih
 • r = roaming
 dvoranah, multimedija AR/VR, video 8K 6-
 • e = QoS DOF
 − Naprave z baterijskim napajanjem (IoT),
 • Wi-Fi Alliance 11be EHT
 Industrija 4.0, telemedicina, upravljanje
 (2024)
 − Skrbi za referenčne implementacije,
 dronov
 WPA3
 preverjanje skladnosti s standardi ter
 certificiranje Wi-Fi izdelkov
 • Izraz Wi-Fi nima pomena in ni kratica. Je
 del marketinškega slogana.
 8
© www.ltfe.org
## p6
Generacije štejemo
 od 4. naprej
Pregled inačic in generacij Wi-Fi
 Večina naprav je združljivih
 s prejšnjimi generacijami
 802.11a 802.11b 802.11g Wi-Fi 4 Wi-Fi 5 Wi-Fi 6 Wi-Fi 6E Wi-Fi 7
Launch date 1999 1999 2003 2007 2013 2019 2021 2024
IEEE standard 802.11a 802.11b 802.11g 802.11n 802.11ac 802.11ax 802.11be
Max data rate 54 Mbps 11 Mbps 54 Mbps 600 Mbps 3.5 Gbps 9.6 Gbps 46 Gbps
 5 GHz 2.4 GHz in 5 2.4 GHz in 5 1–7.25 GHz
Bands 2.4 GHz 2.4 GHz 5 GHz 6 GHz
 Le v ZDA! GHz GHz (2.4, 5, 6 GHz)
Security
 WEP WEP WPA WPA 2 WPA 2 WPA 3 WPA3
(native)
 20, 40, 80, 20, 40, 80, 20, 40, 80,
 Up to 320
Channel size 20 MHz 20 MHz 20 MHz 20, 40 MHz 80+80, 160 80+80, 160 80+80, 160
 MHz
 MHz MHz MHz
 64-QAM 4096-QAM
 64-QAM BPSK/QPSK 64-QAM 256-QAM 1024-QAM
Modulation DSSS or CCK or OFDMA (with
 OFDM DSSS or CCK OFDM OFDM OFDMA
 OFDM extensions)
 4x4 MIMO, DL 16x16 MU-
MIMO MIMO ŠE NI BIL UPORABLJEN 4x4 MIMO 8x8 UL/DL MU-MIMO
 MU-MIMO MIMO
 10
## p7
Gradniki omrežij WLAN
 • Omrežna oprema WLAN
 Omogoča tudi:
 − dostopovne točke (angl. access point)
 Access Point
 • osnovna enota, vidna na stenah hodnikov
 Wireless Client
 • prehod iz žičnega v brezžični svet
 Bridge
 − ponavljalniki (angl. repeater, extender)
 Bridge with AP
 • podaljševanje brezžičnega dosega Repeater
 • ponovna oddaja brezžičnega signala WISP Client Router
 WISP Repeater
 − mostovi (angl. bridge)
 • vzpostavljanje povezav točka-točka
 • mostovi ne sprejmejo uporabnikov
 • možnost t.i. angl. mixed mode
 • Povezovalno omrežje
 − elementi LAN/WAN hrbtenice
 − stikala, usmerjevalniki, požarni zidovi, RADIUS strežniki
 11
© www.ltfe.org
## p8
Domači brezžični usmerjevalnik
 • Multifunkcijska naprava
 − usmerjevalnik s storitvami: NAT, DHCP, požarni zid, prehod, filtriranje
 Tomato
 − stikalo: razdeljuje promet znotraj enega omrežja LAN (žični + brezžični)
 − dostopovna točka: omogoča brezžični podaljšek LAN (žica -> radio)
 Nalaganje nove
 Modem Usmerjevalnik programske opreme
 Priključno Zasebni IP
 Priključna
 (xDSL, (NAT, DHCP, Stikalo
 mesto WAN Pozor: Nepravilna
 mesta
 optika) (javni IP) FW, PPP) (več mest)
 namestitev lahko
 LAN
 onemogoči delovanje
 usmerjevalnika.
 WLAN WLAN
 Računalnik
 Dostopovna Uporabniki
 točka WLAN
 Primer distribucije DD-WRT na:
 https://router-firmware-test.
 gamma.nu/DD-WRT/ (varno)
 WAN LAN
 Več na: https://www.maketecheasier.com/dd-wrt-vs-tomato-vs-openwrt-router-firmware/
 12
© www.ltfe.org
## p9
Osnovne nastavitve brezžičnega omrežja
 Radijski
 Predstavitev omrežja
 • a
 kanali in
 posebnosti
 Varnost (zaščita povezave)
 13
© www.ltfe.org
## p10
Identifikacija omrežja WLAN
 • Oznaka omrežja SSID (Service Set IDentifier)
 − poimenska ločitev omrežij WLAN
 • dostopovne točke z istim SSID se ločijo po naslovih MAC
 • vloga pri odkrivanju omrežij v okolici, možnost skritega SSID
 Slišnost
 omrežja
Eduroam
 FS, NTF, …
 FGG
 FE
 IJS, FMF
 Vir: http://www.wigle.net/gps/gps/main/ssidstats
 14
© www.ltfe.org
## p11
Slovenija in EU Japonska
 Izbira radijskega kanala
 • Uporaba nelicenčnih spektrov
 − na 2,4 GHz s skupnim pasom 83,5 MHz
 • v Sloveniji dovoljenih 13 kanalov (1-13) pasovne širine 20 MHz z močjo 100 mW
 TDWR (angl. Terminal
 • prekrivanje sosednjih kanalov -> priporočena izbira 1, 6, 11 ali 1, 5, 9, 13
 Doppler Weather Radar)
 −na 5 GHz pas 455 MHz + dodatku 6 GHz s pasom 500 MHz
 • možna postavitev 20 kanalov po 20 MHz ali 10 po 40 MHz, tudi 80 in 160 MHz
 − trenutno manj zasedeno področje
 • višje dovoljene moči: 200 mW (kanali 36-64) ali 1000 mW (kanali 100-140)
 − vsi kanali niso dovoljeni (npr. 120, 124, 128 zaradi vremenskih radarjev)
 − priporočljiva uporaba DFS (angl. Dynamic Frequency Selection)
 Skupaj 200 MHz Skupaj 255 MHz
 Skupaj 500 MHz
 15
© www.ltfe.org
## p12
Moč sprejemnega
 Zaznani signali
signala [dBm]
 Kanali
 Izbira frekvenčnega
 področja 16
## p13
Posnetek realne zasedenosti omrežja
 • Prikaz parametrov iz sprejetih oglaševalskih paketov
 − razporeditev po kanalih in frekvenčnih območjih (2,4 in 5 GHz)
 − nivoji signalov, širine kanalov (20/40 MHz) in oblike spektrov
 − vrsta uporabljenega varovanja povezave, nastavljeni parametri AP
 18
© www.ltfe.org
## p14
Souporaba frekvenčnega
 kanala
 Izbrani kanal (hkrati) uporabljam več uporabnikov
© www.ltfe.org 19
## p15
OFDM: boljši način delitve kanala ≠sodostop !!!
• Kanal frekvenčno razdelimo na podkanale
 (angl. Subcarriers)
• En uporabnik porabi vse podkanale
• Podkanali so ortogonalni
 − Se frekvenčno ne prekrivajo v sredini kanala
• Posamezni podkanal lahko “bitno
 obremenimo” glede na trenutno razmerje
 S/N v tem podkanalu
 − Večja skupna kapaciteta kanala
 − Večja odpornost na motnje v kanalu
• Uporabljajo:
 − Žični sistemi (xDSL, Docsis 3.1)
 − Brezžični sistemi (Wi-Fi 4, 5)
• Uporaba iFFT za generacijo signalov
 20
## p16
OFDMA: način sodostopa uporabnikov do kanala
• Kanal frekvenčno
 razdelimo na ortogonalne
 podkanale (angl.
 Subcarriers)
• Posamezen podkanal lahko
 dodelimo posameznemu
 uporabniku
 − OFDMA je način
 sodostopa!
• Uporabljajo:
 − Brezžični sistemi (Wi-Fi
 6)
 − Mobilni sistemi (Radijski
 del v 4G, 5G)
 https://support.keenetic.com/tr/hero/kn-1012/en/20208-what-you-need-to-know-about-wi-fi-6--ieee-802-11ax-.html
 24
## p17
Dostop in povezovanje v
 Wi-Fi omrežje
 1. Kontrola povezovanja na dostopovno točko (access point)
© www.ltfe.org 25
## p18
Pasivno odkrivanje
 Varnostne nastavite Wi-Fi
 Možnosti
 Kaj potrebujemo
 1. Odkrivanje (scanning) dostopovnih točk Wired Equivalent Privacy (WEP)
 (access point, AP)
 Wi-Fi Protected Access (WPA)
 − Pasivno (poslušanje oglaševalskih
 − Poimenovan tudi TKIP
 paketov)
 − Dinamična generacija šifrirnih ključev
 − Aktivno (pošiljanje poizvedbe na vsakem
 − Message integrity check
 kanalu)
 Wi-Fi Protected Access II (WPA2) – 2004 …
 2. Kontrola dostopa (access control)
 − AES enkripcija
 −(Open access)
 − Opcija: EAP-TLS (Extensible
 − Avtentikacija naprave
 Authentication Protocol - Transport Layer
 − Izmenjava šifrirnih ključev
 Security)
 3. Šifriranje vsebine (encryption)
 Wi-Fi Protected Access 3 (WPA3) – 2018 …
 − Tajnost, zasebnost komunikacije
 26
© www.ltfe.org
## p19
Osnovni pristopi k (ne)varnosti
 • Izklop oglaševanja SSID
 − skrivanje prikaza v seznamu najdenih omrežij
 • radijski promet še vedno razkriva SSID in MAC
 • Filtriranje naslovov MAC
 − dostop omogočen le določenim naslovom MAC
 • naslov MAC za kartico se lahko “izposodi”
 • Uporaba WPS (Wi-Fi Protected Setup) Ugotavljanje WPS PINa s programom Reaver
 − možnost ugibanja 8-mestnega PINa
 • razbitje s programi, npr. Reaver
 • Uporaba varnostnih nastavitev WEP
 − združljivo s starimi napravami (1999)
 − odkrite številne pomanjkljivosti
 • možno hitro razbiti, npr. Aircrack-ng
 • novejši usmerjevalniki WEP ne podpirajo več
 29
© www.ltfe.org
## p20
Boljši zaščiti WPA in WPA2 in WPA3
 • WPA (Wi-Fi Protected Access)
 − učinkovito nadomestilo za šibki WEP
 • procesorsko manj zahtevni algoritmi delujejo na starejših karticah
 − možnosti avtentikacije
 • DOMA: uporaba osebnega ključa PSK na AP (angl. Preshared Key)
 • V SLUŽBI: dodelitev ključa s strežnika Radius/Diameter z 802.1x
 − dinamična menjava šifrirnih ključev (TKIP)
 • oteženo odkrivanje z opazovanjem prometa
 • WPA2 (WPA druge generacije) 2004
 − avtentikacija povzeta po WPA 1. generacije
 − uporaba TKIP in naprednega šifriranja AES
 • spoštovanje priporočil standarda 802.11i
 − najbolj varna domača izbira do WPA3: WPA2-PSK AES
 • 2017: ugotovljena slabost (KRACK), prizadene 50% Android naprav <- Nujno posodobiti FrmW!
 Testiranje varnosti: https://www.krackattacks.com/
 https://www.cyberark.com/resources/threat-research-blog/cracking-Wi-Fi-at-scale-with-one-simple-trick
 30
© www.ltfe.org
## p21
Novejša zaščita WPA3
 • Posodobitev varnostnih mehanizmov po 14 letih
 − Težji vdori s slovarjem z uporabo SAE
 • angl. Simultaneous Authentication of Equals
 − Daljša šifriranja za poslovna okolja
 • 192-bitna nadgradnja klasične 128-bitne zaščite
 − Dodatni protokoli
 • Easy Connect - za onboarding IoT-naprav, npr. s QR-kodami
 • Enhanced Open - šifriranje odprtih povezav med uporabniki in AP 1-na-1 (OWE)
 * Nekaj slabosti že zaznanih, mogoče dobimo kmalu WPA3.1
 Dodatno branje: https://www.smart-com.si/varnostni-standard-wpa3-je-napocil-cas-zanj-v-vasem-Wi-Fi-omrezju/
 31
© www.ltfe.org
## p22
Napredne ureditve
 brezžičnega omrežja
© www.ltfe.org 33
## p23
Omrežje EduRoam
 • Globalno omrežje za izobraževalno in raziskovalno sfero
 − Globalna (unikatna) identifikacija uporabnika
 • izdaja s strani matične organizacije, npr. UL FE
 − Enakovredna uporaba v Sloveniji ali tujini
 Vir: https://www.eduroam.org/where/
 • brez dodatne registracije, gesel ali časovne omejitve
 • organizacije same določajo interna pravila, npr. filtriranje
 AAI - Infrastruktura za ORPS – Organisational NRPS – National
 enotno overjanje RADIUS Proxy Server RADIUS Proxy Service
 (Authentication and
 Authorization Infrastructure)
 Izvedba
 avtentikacije
 čez hierarhijo
 strežnikov
 Lokacija Avtentikacija v
 gostujočega domačem
 uporabnika omrežju
 34
© www.ltfe.org
## p24
Wi-Fi Mesh
 • Širitev domače mreže brez ponavljalnika
 − vsaka dostopovna točka deluje
 samostojno
 − med seboj se točke usklajujejo
 • Vse tri točke delujejo kot eno omrežje
 − za uporabnika prehodi niso zaznavni
 Vir: https://www.t-2.net/pametna-wi-fi-mreza
 35
© www.ltfe.org
## p25
Brezžična osebna omrežja
© www.ltfe.org 36
## p26
WPAN - brezžična osebna omrežja
 • Prenos informacij v osebnem krogu na razdalji ~10 metrov
 − značilnosti družine WPAN (angl. Wireless Personal Area Networks)
 • velika razširjenost (npr. telefoni, naprave)
 • zmerne podatkovne hitrosti (do nekaj Mbit/s)
 • zmožnost prenosa podatkov, avdia in/ali sporočil
 • nizka poraba energije (baterijske naprave)
 • neposredne povezave (ad-hoc) brez AP
 • podpora razvejanim in zankastim omrežjem
 Razvejano
 drevo
 Mreža
 PAN koordinator
 Zvezda Zmogljive naprave
 Varčne naprave
 37
© www.ltfe.org
