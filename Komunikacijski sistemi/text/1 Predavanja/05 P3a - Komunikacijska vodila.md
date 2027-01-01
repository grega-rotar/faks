## p1
Komunikacijska vodila
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Nameni komunikacijskih vodil
• Pester nabor • Sistemska in interna vodila v računalnikih
 − Prenos podatkov med komponentami in sklopi, npr.
• Visoka stopnja
 • Intel Ultra Path Interconnect (UPI)
 specializacije
 • AMD Infinity Fabric
 − Hitrost
 • DDR4 in DDR5 (angl. Double Data Rate).
 − Zanesljivost delovanja
 • Priključevanje zunanjih naprav na računalnike, npr.
 −Latenca
 • PCI Express (PCIe)
 − Cena oz. kompleksnost
 • USB (angl. Universal Serial Bus)
 • Povezovanje elementov vgradnega sistema, npr.
 • I2C in SPI, tudi RS232
 • Interna komunikacija v sodobnih vozilih , npr.
 • CAN
 • Interni povezovalni element v nekaterih paketnih
 stikalih
 4
## p4
Multiple buses used in today’s vehicles
Vir: Dewesoft, https://dewesoft.com/blog/what-is-can-bus in https://www.youtube.com/watch?v=IUIk5usyAqM
 5
## p5
Komunikacijska vodila v vozilih
• Controller Area Network (CAN): Široko uporabljen komunikacijski protokol za izmenjavo
 podatkov v realnem času med različnimi enotami za krmiljenje elektronike v avtomobilu.
• Local Interconnect Network (LIN): Uporablja se za komunikacijo z nizko hitrostjo in
 nizkimi stroški, običajno za manj kritične funkcije.
• MOST (Media Oriented Systems Transport): Predvsem za multimedijske in zabavne
 sisteme, ki omogočajo hitro izmenjavo podatkov za zvok in video.
• FlexRay: High-speed, time-triggered protocol used in safety-critical and high-bandwidth
 applications, like advanced driver-assistance systems.
• Ethernet: Pridobiva priljubljenost za aplikacije z visoko pasovno širino, vključno s sistemi
 za napredno infotainment, kamerami za pomoč vozniku in posodobitvami prek zraka.
 6
## p6
Število entitet v komunikaciji
Komunikacija točka-točka Komunikacija 1-N oz. N-N
• Simboli, signali, motnje in slablenje, • Vse kot pri komunikaciji točka-točka
 prenosne hitrosti, ….
 • Poleg tega pa:
• Dvosmernost (dupleksiranje)
 −Naslavljanje
 −Če?
 −Sodostop do fizičnega medija
 (multipleksiranje)
 −Kako?
• Sinhronizacija izvora in ponora • Topologije
 − Sinhroni način delovanja −Vodilo (Bus)
 − Asinhroni način delovanja −Omrežje
 8
## p7
Razlika (tradicionalna): vodilo - omrežje
• Vodilo (tradicionalno) vsem priključenim napravam posreduje ISTI signal
 −Vsem skupna ena prenosna pot
 −Fiksna fizična povezava med končnimi napravami
 −Velikost zato omejena s propagacijo tega signala
• Omrežje naniza oz. skombinira več fizičnih prenosnih poti
 −Povezava med končnimi napravami se vzpostavi sproti
 −Končne naprave nimajo dostopa do istega signala
 • … ampak le vsaka do signala na svoji prenosni poti (kraku), s katero je povezana v omrežje
• Vodilo (danes): vsak sistem, ki zagotavlja podobne logične funkcije:
 −Skupni signal: npr. I2C, SPI
 −Veriga naprav (angl. Daisy chain): npr. FireWire, SCSI
 −Sistem hubov: npr. USB
## p8
Mehanska raznolikost
• Dimenzije in oblike
 − razpoložljiv prostor v napravi / na vodilu SUB DIN RJ 45 / 11
 − standardizirane oblike - npr. činč, jack
 − število priključkov / pinov / vodnikov
 − način pritrditve / vijačenje / spajkanje
 −temperaturna trdnost / spajkanje
 − mehanska trdnost / priklopi / pregibi
 − trajnostna zaščita / kontakti / oklop
 SMA SMA-RP ČINČ JACK
 STP
 COAX
 FLAT POWER JACK USB 3.0 A, B OPTIKA LC, ST
 15
## p9
Kontrolne informacije v podatkovnih vodilih
• Namenske linije v vodilu za prenos kontrolnih signalov
 − Signal ure (sinhrona vodila),
 − Krmilne signale za kontrolo toka in signale, ki naznanjano, da naprava ima podatke za oddajo
• Kontrolne informacije v podatkovnem okviru (PDU)
 − V asinhronih vodilih začetni (start) in zaključni (stop) biti
 − Detekcija napak pri prenosu (npr. pariteta)
• Rezervirani znaki v toku uporabniških podatkov
 − na vodilu RS232 sta znaka XOFF (desetiška ASCII vrednost 19) in XON (desetiška ASCII
 vrednost 13).
 16
## p10
Klasifikacije vodil
Sinhrona in asinhrona
Paralelna in serijska
 17
## p11
Sinhronost in asinhronost
 Sinhronost Asinhronost
 • Ni skupne ure
 • Imamo ločen urni signal (takt)
 • Še vedno pa mora sprejemna naprava
 • Ta zagotovi časovno usklajenost naprav
 ugotoviti:
 na vodilu − Kdaj se začne oddaja okvira
 • Indikacija sprejemni napravi, da je oddajna
 − Kdaj se začne oddaja okvira
 začela z oddajo, START biti, preambule
 − Kdaj je treba odčitavati bite v okviru
 − Kdaj je treba odčitavati bite v okviru
 • (predhodna) nastavitev enakih oddajnih in
 sprejemnih hitrosti na vseh priključenih
 napravah
 • Npr. I2C, SPI, DDR
 • Npr. RS232, USB, CAN, (tudi Ethernet)
 • NE DRŽI, da nas v asinhronih vodilih
V vsakem primeru moramo na nek način urediti dvoje:
 TIMING NE ZANIMA!
1. Indikacija sprejemni napravi, da se je oddaja pričela.
2. Pravilna frekvenca odčitavanja simbolov v signalu.
 19
## p12
Zaporedna in vzporedna vodila
• Zaporedna oz. serijska vodila
 − prednosti zaporednega prenos signalov
 • manj težav s sinhronizacijo in takti (prehodi)
 • manj potrebnih povezav oz. žic, zato možno več oklopa
 • manj težav s presluhi zaradi manjšega števila induktorjev
 − današnja uporaba: RS-232, RS-485, USB, I2C, I2S, SATA, SPI, SMBUS, 1-
 WIRE
 • primarna uporaba (v preteklosti): teleprinter, terminal, ukazne konzole
• Vzporedna oz. paralelna vodila
 − prednosti
 • n-kratna kapaciteta enega samega vodila
 • enostavnost izvedbe brez pretvorbe SER->PAR
 − tipično povezovanje perifernih enot
 • visoka hitrost na krajših razdaljah, ločeno naslovno in podatkovno vodilo
 • ATA, PCI, SCSI, spominska in podatkovna vodila DDR4/5
 • tudi kot osrednji povezovalni element v Etherent stikalih ali usmerjevalnikih
 20
## p13
Asinhrona vodila
RS232
 21
## p14
RS-232
 Pogled v
 računalnik
 (DTE)
• Klasično serijsko vodilo
 − prvo serijsko vodilo (starost ~40 let)
 − standard RS-232 določa
 • električne karakteristike
 − logična 0: 3 – 15 V, 1: -3 – 15 V
 • mehanske lastnosti vmesnika DB-9
 − pin 2: vhod (RXD - sprejem)
 − pin 3: izhod (TXD - oddaja)
 − pin 5: skupna masa
 − pin 4, 6, 7, 8: krmiljenje pretoka
 − pin 1: zaznava signala DCD
 − pin 9: oznaka poziva (RING)
 • topologijo povezovanja točka-točka
 PC Naprava
 − DTE-DCE, DTE-DTE (null-modem)
 RXD RXD
 • krmiljenje pretoka
 TXD TXD
 GND GND
 Krmiljenje pretoka RTS/CTS
 RTS RTS
 CTS CTS
 22
## p15
(J = ASCII znak 74)
Signali na vodilu RS-232
• Urejen prenos z okvirji
 − uporaba UART okvirjev (višji nivo)
 1 2 3 4 5 6 7 8 9 10 11
 −dodajanje START / STOP / PARITY
 − primer: prenos črke “J”
 • znak J je na 74. mestu v ASCII tabeli
 • 74 (DEC) = 01001010 (BIN)
 obrnjeno 01001010 = 74
 Start bit
 • pošiljanje od zadaj naprej (LSB)
 Pariteta
 Stop bit
 Asinhrono vodilo liho št. enic = 1
• Tipične serijske hitrosti (nima dodane linije ure) sodo št. enic = 0
 − do 115.200 bit/s (tudi 1,5 Mbit/s)
 • do 300 m pri 9600 bit/s
 Osnovna nastavitev (8,N,1)
 • do 45 m pri 19,2 kbit/s
 Baud 9600
 − manjša efektivna hitrost zaradi START / STOP bitov
 Data bits 8
 • 9600 bit/s * 8/10 = 7680 bit/s
 Parity None
 • premori med posameznimi znaki
 Stop bits 1
 23
## p16
Podatkovni okvir RS232: podatkovni in kontrolni biti
 24
## p17
Nekaj primerov nastavitev podatkovnega okvira
• Obe strani morata uporabiti enako Format Podatkovni Pariteta Stop biti
 nastavitev
 biti
• Število podatkovnih bitov je lahko različno 7E1 7 Even 1
 7E2 7 Even 2
• Start bit je prisoten vedno
 7N1 7 None 1
• Paritetni bit je opcijski
 7O1 7 Odd 1
• Stop bit je en ali sta dva 7O2 7 Odd 2
 8E1 8 Even 1
 8E2 8 Even 2
• Izbrana nastavitev vpliva na efektivno
 8N1 8 None 1
 (koristno) hitrost prenosa.
 8N2 8 None 2
 8O1 8 Odd 1
 8O2 8 Odd 2
 25
## p18
CAN - Controller Area Network
• Asinhrono serijsko vodilo.
• Hitrosti tipično nekaj 100 Kb/s – nekaj
 Mb/s.
• Poudarjena zanesljivost in robustnost
 delovanja.
• Kompleksen podatkovni okvir za
 zagotavljanje zanesljivosti delovanja.
 26
## p19
Sinhrona vodila
I2C, SPI
 27
## p20
I2C - sinhrono vodilo
 pull-up upor
• Inter-IC bus (Philips)
 − topologija
 • skupno 2-žično serijsko vodilo SCL/SDA
 • povezava točka - več točk (tudi več točk - več točk)
 • uporaba “pull-up” uporov za določanje nivojev napetosti
 − komunikacija
 • gospodar vodi komunikacijo (pošiljanje START/STOP)
 • naslavljanje naprav s 7-bitnim naslovom (112 različnih)
 • 8. bit označuje pisanje (0) ali branje (1)
 − hitrosti 0,1 / 0,4 / 1 / 3,4 / 5,0 MHz
 • senzorji, ure, EEPROM, LCD-ji
 − sorodni standardi
 • SMBus: uporaba v PC za nadzor temperature
 • 1-Wire: različni temp. senzorji, npr. DS18B20
 28
## p21
Format okvira I2C
 Sprejemna stran potrdi
 sprejem naslovnega dela
 Sprejemna stran potrdi
 sprejem vsakega
 podatkovnega byta
 https://vlsiverify.com/protocols/i2c/i2c-frame-format/
 29
## p22
SPI - sinhrono vodilo
• Serial Peripheral Interface Bus
 − skupno deljeno štiri-žično vodilo
 1. enosmerni podatkovni kanali MOSI in
 2. MISO
 3. naslavljanje s pomočjo SS/CS (Slave/Chip Select)
 4. mogoč samo en gospodar, ki krmili SS/CS
 − uporaba hitrosti od 1 do 70 MHz
 • prikaz videa na barvnem zaslonu (TFT)
 • vmesnik za komunikacijske module
 − Ethernet, USB, USART, CAN, IEEE 802.15.4, IEEE 802.11
 • A/D pretvorniki
 − nadomešča počasnejše vodilo I2C
 • različni senzorji
 − pospeškometri, žiroskopi s hitrim osveževanjem
 • dostop do kartic MMC in SD
 − dostop v SPI in SDIO načinu
 30
## p23
SPI – fizična ureditev
• Fizična priključitev SPI zahteva običajno
 štiri signalne žice:
 − linija ure (SCLK oz. SCK) – ta določa, kdaj
 se posamezni biti berejo oz. zapisujejo ter
 tako zagotavlja sinhrono delovanje,
 − linija za oddajanje podatkov (MOSI –
 Master Out Slave In),
 − linija za sprejem podatkov (MISO – Master
 In Slave Out) ter
 − signal za izbiro periferne naprave (SS ali
 CS – Slave Select ali Chip Select) – oblika
 naslavljanja naprav na vodilu.
 31
## p24
DDR5 - Double Data Rate 5
• Vzporedno prenese 64 ali 72
 ali 80 bitov
• Sinhrono vodilo
• Takt prenašanja znaša
 približno 4 do 10∙109
 prenosov na sekundo
• Maksimalna dolžina vodila
 omejena na 100 to 150 mm.
 32
## p25
USB
Universal Serial Bus, sinhrona serijska komunikacija
 33
## p26
Hitrosti USB
 34
## p27
Arhitektura USB
• Topologija: več nivojska zvezda (angl. tiered star)
 − do 5 nivojev globine vozlišč (angl. hub)
 − nadzornik (host) upravlja do 127 naprav
• Priključevanje naprav USB
 − oštevilčenje (enumeracija) vodila
 • vzpostavitev logične povezave do privzetega
 naslova 0
 − ugotavljanje zmogljivosti in potreb naprave z
 deskriptorji
 • naprave (1): PID/VID, število konfiguracij
 • konfiguracije (1-n): napajanje, poraba, število
 vmesnikov
 • vmesniki (1-n): skupina končnih točk (npr. multif.
 naprava)
 • končne točke (1-32): smer prenosa, količina
 podatkov
• Nalaganje gonilnika za napravo
 − identifikacija naprave PID/VID, uporaba cevi (angl.
 pipes)
 − gonilnik na enem priključnem mestu USB
 35
## p28
Topologija USB
 https://www.sciencedirect.com/topics/engineering/universal-serial-bus-device
 36
