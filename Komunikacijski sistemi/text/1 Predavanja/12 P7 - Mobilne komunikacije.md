## p1
Mobilne komunikacije
 Predmet: Komunikacijski sistemi
© www.ltfe.org 1
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Trend gibanja prometa mobilnega
 širokopasovnega dostopa
 S strani Evropske komisije je od 2.
 četrtletja 2024 naprej prišlo do
 spremembe definicije fiksno
 brezžičnega dostopa, ki po novem
 vključujejo tudi fiksno mobilne
 priključke (vključno s prometom na
 fiksno mobilnem širokopasovnem
 dostopu in prihodki iz naslova fiksno
 mobilnih priključkov.
 Vir: AKOS, november 2026; https://eanalitik.akos-rs.si/
 5
© www.ltfe.org
## p4
Vir: https://www.operatorwatch.com/2026/09/the-worlds-10-largest-mobile-operators.html
 6
## p5
Govor Podatki SMS IoT ?
 Ožičeni dostop PSTN +
 1G +
 2G + + +
 3G + ++ +
 Mobilni dostop ++++ +
 4G
 5G +++++ ++
 +++++
 6G ? +++ ?
 +++++
 7
© www.ltfe.org
## p6
5G
 Motivacije
© www.ltfe.org 10
## p7
Izzivi novih aplikacij za 5G
 Vir: ITU-R IMT Requirements
 12
## p8
5G vertikale in pričakovani komunikacijski
kazalniki
 13
## p9
14
© www.ltfe.org
## p10
Arhitektura in funkcionalne ravni omrežja
Arhitektura omrežja Funkcionalne ravni
 Storitvena
 Kontrolna
 Uporabniška
 16
## p11
5G – Uporabniška raven
 17
## p12
PDU Session in QoS Flows
 PDU Session PDU Session types:
 • Zagotavlja povezljivost (connectivity) med • IP PDU Session
 končno napravo in podatkovnim
 − IPv4 PDU Session
 omrežjem
 − IPv6 PDU Session
 • Podatkovna omrežja: − Dual-Stack IPv4v6
 − Internet; omrežja za govorne storitve z
 • Ethernet PDU Session
 IMS; poslovna (privatna) omrežja
 • Unstructured PDU Session
 5G NR 5G Core Data network
 (Internet, IMS,
 PDU Session
 123 123
 poslovna)
© www.ltfe.org
 QoS Flows
## p13
5G – Kontrolna raven
 21
## p14
NSA: Non-standalone deployment
 LTE EPC
 Data network
 5G NR 5G Core (Internet, IMS,
 poslovna)
## p15
SA: Standalone deployment
 LTE
 Data network
 5G NR 5G Core (Internet, IMS,
 poslovna)
 Wifi
## p16
5G Core značilnosti
 Virtualizacija omrežnih funkcij
• Uporabniška raven (uporabniški promet) in
 • Omrežne funkcije so (samo) kosi
 kontrolna raven (signalizacija) sta
 programske opreme, ki se lahko poganjajo
 popolnoma ločeni
 na COTS strežniški opremi (in ne več na
 − v 4G še ne čisto
 namenskih omrežnih elementih)
• All-IP (že v 4G)
 • COTS strežnik + NFV infrastruktura +
• Storitveno naravnana
 Virtualizirane funkcije omrežja
 infrastruktura/arhitektura
 − Service-based Architecture, SBA • Upravljanje in orkestracija omrežnih
 • Skalabilnost funkcij
 • Podpora zunanjim (3rd party)
 • HTTP API-ji; JSON podatki
• Virtualizacija omrežnih funkcij (Network
 Function Virtualization; NFV)
 24
## p17
Jedro: 5G Core
 5G Core
 AUSF/UDM
 Authentication User
 LTE
 Sesssion
 NB-IoT, LTE-M
 function/Unified Data
 Management
 AMF PCF
 Access and Mobility Policy Control
 function function
 SMF
 Session Management
 function
 UPF
 5G NR Data Network
 User Plane
 25
## p18
Omrežne funkcije - bistvene
• User Plane Function (UPF) – dejansko usmerja uporabniške podatke (podatkovna
 ravnina). Je edina omrežna funkcija, ki posreduje uporabniški promet, ne le signalizacije;
• Access and Mobility Management Function (AMF) – upravlja dostop uporabniške
 naprave do omrežja, njeno mobilnost (handover), avtentikacijo in signalizacijo med
 napravo in omrežjem;
• Session Management Function (SMF) – upravlja podatkovne seje (angl. PDU
 Session). Podatkovne seje so dvosmerne, najpogosteje komunikacijske seje IP, ki prek
 celotnega omrežja 5G segajo od uporabniške naprave do ciljnega podatkovnega omrežja.
 SMF npr. dodeljuje naslove IP in nadzira UPF;
• Unified Data Management (UDM) – hrani naročniške podatke in uporabniške profile;
• Policy Control Function (PCF) – določa politike delovanja podatkovnih sej in uporabe
 storitev, npr. QoS, obračunavanje uporabe ter omejitve pasovne širine.
 27
## p19
Omrežne funkcije - pogoste
• Authentication Server Function (AUSF) – izvaja avtentikacijo uporabniške naprave;
• Network Repository Function (NRF) – je imenik oz. register vseh NF-jev in omogoča,
 da se funkcije med sabo odkrijejo in registrirajo (angl. Service Discovery);
• Network Slice Selection Function (NSSF) – izbere ustrezno omrežno rezino za
 napravo;
• Network Exposure Function (NEF) – prek API-jev izpostavi zmogljivosti omrežja
 zunanjim aplikacijam, npr. za določene scenarije IoT.
 28
## p20
5G – Storitvena raven
 29
## p21
Kdo zagotavlja logiko storitev
Mobilno omrežje 5G Zunanji sistemi
• Podatkovne povezave • Internet
 − Vse internetne aplikacije
• Mobilnost
 • IMS
• Podpora raznolikim scenarijem z
 − Govorne in multimedijske storitve, SMS
 rezinjenjem
 − V povezavi z jedrom 5G
• Podpora IoT za nizko latenco in veliko
 • VoLTE, Vo5G
 zanesljivost
 • Poslovna okolja
• “Privatna mobilna omrežja” na
 − “Privatna mobilna omrežja” na
 infrastrukturi operaterja
 infrastrukturi operaterja
 − V povezavi z jedrom in radijskim delom 5G
## p22
IMS
## p23
Sodostop do radijskega
 omrežja v mobilnih
 sistemih
© www.ltfe.org 33
## p24
Kapaciteta radijskega kanala (oz. omrežja)
 Friisova enačba
 Zmogljivost komunikacijskega
 kanala 2
 𝐶𝑠𝑣𝑒𝑡𝑙𝑜𝑏𝑒
 • Zmogljivost kanala [bit/s]
 𝑆 = 𝑃𝑟 = 𝐺𝑡 ∙𝐺𝑟 ∙ ∙𝑃𝑡
 4𝜋∙𝑓∙𝑟
 • Shannon-Hartley − P: oddajna in sprejemna moč
 − C – maksimalna kapaciteta kanala (bitna − G: dobitek oddajne in sprejemne antene
 hitrost) [bit/s]
 − Csvetlobe: svetlobna hitrost
 − B – pasovna širina frekvenčnega pasu,
 − f: nosilna frekvenca signala
 ki je na voljo [Hz]
 − R: doseg, oz. oddaljenost sprejemnika in
 − S (tudi Pr) – moč signala pri sprejemu
 oddajnika
 [W]
 − N – moč šuma pri sprejemu [W]
 34
© www.ltfe.org
## p25
Ampak tudi …
 35
## p26
Ureditev sodostopa do radijskega omrežja
2G, 3G 4G (LTE), 5G (NR)
 • Sodostop + kapaciteta dostopovnega
• Sodostop + kapaciteta
 omrežja
 dostopovnega omrežja
 • Še vedno tudi celice
• Celičnost
 −SDM+FDM • OFDMA
 − Kanal frekvenčno razdelimo na
 − Pouporaba istih frekvenc v prostorsko
 ortogonalne podkanale (angl. Subcarriers)
 ločenih (neprekrivajočih) celicah
 − Posamezen podkanal lahko dodelimo
• V posameznem kanalu (frekvenca v celici) posameznemu uporabniku
 − nato še TDM (časovne rezine)
 • Možnost enofrekvenčnega omrežja SFN
 − Single-frequency network
 − Bazne postaje morajo biti časovno
 sinhronizirane
 37
## p27
Celičnost
© www.ltfe.org 38
## p28
Celičnost
 • Način ureditve radijskega dostopovnega omrežja
 − Frekvenčni spekter je omejen
 • Glavni cilj: čim večja zmogljivost radijskega omrežja
 − Kapaciteta sistema [bit/s]
 − Veliko število uporabnikov
 − Mobilnost uporabnikov
 • Pristop:
 1. Pouporaba istih frekvečnih pasov na prostorsko ločenih lokacijah (celice)
 2. Prilagajanje velikosti celic pričakovani obrementivi (gostoti uporabnikov) na posamezni lokaciji
 39
© www.ltfe.org
## p29
Velike in male celice
 • Princip celičnosti
 − omejen radijski spekter za mobilnost
 − omejena zmogljivost oz. kapaciteta celice
 • GSM - 22 hkratnih govornih zvez
 r d r
 • UMTS - 20-50 hkratnih zvez
 d>2*r
 • LTE - okoli 100 aktivnih prenosov
 • 5G - >10.000 aktivnih sej
 − različne velikosti celic
 Pravilo za
 • makro, mikro, nano, piko, femto => nov izraz: small cells
 ponovno n n
 • hitrejše tehnologije => manjše celice 1 1
V hišah in stanovanjih uporabo
 − moč 50 mW, doseg do 10 m, 4-6 uporabnikov
 − moč 100-250 mW, doseg do 25 m, 16-32 uporabnikov frekvence v
 V poslovnih stavbah
 mobilnem
 • Večanje zmogljivosti omrežja
 omrežju
 − manjšanje velikosti celic
 • nujno v mestih in pri višanju hitrosti
 − večanje števila celic
 • pouporaba frekvenc
 41
© www.ltfe.org
## p30
Bazne postaje: Telekom Slovenije
 – vir: https://gis.akos-rs.si/
 42
© www.ltfe.org
## p31
Bazne postaje in mobilna pokritost 5G: TS
 43
© www.ltfe.org
## p32
Število lokacij baznih postaj
(brez lokacij v notranjosti objekta)
 Vir AKOS: Letno poročilo o odprtem dostopu do interneta jan. 2025
 45
## p33
Vir AKOS: Pokritost s storitvami mobilnih tehnologij; podatki za jan. 2025
 48
© www.ltfe.org
## p34
OFDMA
© www.ltfe.org 50
## p35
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
 − Brezžični sistemi (WiFi 6)
 − Mobilni sistemi (Radijski
 del v 4G, 5G)
 https://support.keenetic.com/tr/hero/kn-1012/en/20208-what-you-need-to-know-about-wi-fi-6--ieee-802-11ax-.html
 53
## p36
Vir: Nokia
 55
## p37
Radijski dostop: 5G New Radio (5G NR)
• Dve frekvenčni območji – Frequency range (FR)
• FR1: 410 MHz-7125 MHz
 − Tudi frekvenčni pasovi obstoječih LTE omrežij
 − Frekvečni pas okrog 3500 MHz se kaže kot možen globalni skupin imenovalec
• FR2: 24250 MHz – 52600 MHz
 − Za ultra-visoke bitne hitrosti
• Dynamic spectrum sharing (DSS)
• Slovenija: dražba april 2021: 164.236.603 EUR
## p38
5G frekvenčna območja v SLO
 Frekvečna Frekvečnio
 Operater Frekvečni pas
 širina območje
 A1 Slovenija 2x10 MHz FR1 723-733/778-788 MHz
 1x40 MHz FR1 1472-1512 MHz
 2x15 MHz FR1 1920-1935/2110-2125 MHz
 1x100 MHz FR1 3700-3800 MHz
 1x400 MHz FR2 26700-27100 MHz
 T-2 2x10 MHz FR1 1970-1980/2160-2170 MHz
 1x40 MHz FR1 2320-2360 MHz
 Telekom Slovenije 2x10 MHz FR1 703-713/758-768 MHz
 1x15 MHz FR1 738-753 MHz
 1x20 MHz FR1 1432-1452 MHz
 2x20 MHz FR1 1950-1970/2140-2160 MHz
 1x140 MHz FR1 3420-3560 MHz
 1x400 MHz FR2 27100-27500 MHz
 Telemach 2x10 MHz FR1 713-723/768-778 MHz
 1x20 MHz FR1 1452-1472 MHz
 2x15 MHz FR1 1935-1950/2125-2140 MHz
 1x30 MHz FR1 2360-2390 MHz
 1x140 MHz FR1 3560-3700 MHz
 1x200 MHz FR2 26500-26700 MHz
## p39
6G
 Motivacije
© www.ltfe.org 73
## p40
Pot do 6G: ITU-T IMT in 3GPP
ITU-T IMT 3GPP
## p41
Od 5G do 6G – kaj se spreminja – IMT 2030
• 5G (danes) = povezljivost
 − eMMB / URLLC / mMTC
 − AI kot dodatek – zunaj radijskega vmesnika
 − Statične konfiguracije, centralno uporavljanje
 − Ločena zaznava (radar, kamere) – zunaj
 omrežja
• 6G / IMT–2030 = zaznava + inteligenca
 − AI native po zasnovi – AI v radiu, AI v jedru,
 AI v zunanjih aplikacijah
 − Integrirane komunikacije in zaznava (ISAC)
 −Kvantno-varno
• Omrežje, ki hkrati povezuje, zaznava okolje
 in se samooptimizira z umetno inteligenco
## p42
Timelines
Vir: https://www.itu.int/en/ITU-R/study-groups/rsg5/rwp5d/imt-2030/pages/default.aspx
 76
## p43
Zmogljivosti 6G / IMT-2030
 Razširjene zmogljivosti iz 5G Nove zmogljivosti v 6G
Najvišja hitrost do 200 Gbit/s Pokritost NTN: sateliti, morje
Izkustvena hitrost več kot 300 Mbit/s Pozicioniranje cm (indoor/outdoor)
Spektralna učinkovitost do 3x več od 5G Zaznavanje (ISAC) Omrežje kot radar in okoljski senzor
Prometna gostota do 50 Mbit/s/m2 Umetna inteligenca AI kot native funkcija omrežja
Gostota naprav do 108/m2 Trajnost 10-100x boljša učinkovitost
Mobilnost do 1000 km/h Interoperabilnost Večdomensko, večstoritveno
Zakasnitev od 1 ms do 0,1 ms
Zanesljivost do 10-7
Varnost, zasebnost, odpornost kvantno-varno
 Vir: ETSI
## p44
79
© www.ltfe.org
