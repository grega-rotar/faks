## p1
Brezžične komunikacije
 Predmet: Komunikacijski sistemi
© www.ltfe.org 1
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Brezžični komunikacijski sistemi
Svetlobni (brezžični) Radijski (brezžični) - primeri
• Vidna svetloba • Lokalna omrežja
 − komunikacije na dolge razdalje na − Wi-Fi
 prostem (angl. Free-Space Optical, FSO)
 • Mobilna omrežja
 − brezžična lokalna omrežja z vidno
 Različni dosegi,
 −2G, 4G, 5G
 svetlobo (angl. Visible Light
 komunikacijske
 Communication, VLC)
 • Osebna omrežja
 hitrosti, nameni
• Infrardeča svetloba − Bluetooth, Zigbee, NFC, … uporabe,
 stopnja
 − komunikacija na kratke razdalje IrDA
 • Satelitska omrežja
 mobilnosti, …
• Ultravijolična svetloba − Komunikacijska
 − Navigacijska
 4
## p4
Elektromagnetne
valovanje
Spekter elektromagnetnega valovanja
## p5
Kako nastane elektromagnetni val?
 • (Pospešeno) premikajoč se naboj
 • Periodično gibanje naboja
 − Periodično spreminjajoče se električno (E) in magnetno (M) polje
 − Ustvari EM val
 8
© www.ltfe.org
## p6
Dipolna antena
By Schwarzbeck Mess-Elektronik - Own work, CC BY-SA 3.0, https://commons.wikimedia.org/w/index.php?curid=2044470
 9
© www.ltfe.org
## p7
Frekvenca, hitrost in valovna dolžina EMV
 𝐶 = 𝑓∙𝜆
• C – Svetlobna hitrost v praznem prostoru [m/s], konstanta
 − Hitrost razširjanja EMV v ozračju skoraj enaka C (kot v praznem prostoru)
• λ – Valovna dolžina [m]
 − Vidna svetloba približno 380-700 nm
• f – Frekvenca [1/s] oz. [Hz]
 − Radijske in mikrovalovne komunikacije približno 300 kHz … 300 GHz
 Pozor - enaka oznaka se
 uporablja za dve zelo različni
 veličini:
 • Hitrost svetlobe
 • Kapaciteta
 komunikacijskega kanala
## p8
Naravne omejitve rabe frekvečnega spektra
 Radijski spekter
 100% 60 GHz
 Mobilni sistemi
 Kisik
 Ionizirajoča sevanja
 15 dB/km
 2G-
 0,175
 5G
 50% dB/km
 Slabljenje
 24 GHz atmosfere
 Vodna para
 mm Wave
 0%
 1 km 100 m 10 m 1 m 10 cm 1 cm 1 mm 100 um 10 um 1 um 100 nm 10 nm 1 nm 0.1 nm
 300 kHz 3 MHz 30 MHz 300 MHz 3 GHz 30 GHz 300 GHz 3 THz 30 THz 300 THz 3 PHz 30 PHz 300 PHz 3 EHz
 Tehnološko nevtralni spektri (novi)
 Licitacija 4/2021 za 15 let (164 M€):
 700 MHz, 1500 MHz, 2100 MHz,
 2300 MHz, 3600 MHz in 26 GHz (5G)
 12
© www.ltfe.org
## p9
Logaritemsko izražanje razmerij moči – decibel -
dB
 Množenje “prevedemo” v seštevanje
 Deljenje “prevedemo” v odštevanje
• Decibel, dB. Enota brez enote.
• Razmerje dveh moči, izraženo v decibelih
 𝑃2
 𝑅𝑑𝐵 = 10 ∙𝑙𝑜𝑔10
 𝑃1
• Izračun druge moči iz prve in razmerja v
 decibelih
 Τ
 𝑅𝑑𝐵 10
 𝑃2 = 𝑃1 ∙10
• Npr.
 − +3 dB pomeni 2x ojačanje
 − -3 dB pomeni 2x slabljenje oz. ojačanje
 1/2x
 − +20 dB pomeni 100x ojačanje
 Logaritemske
 funkcije z različnimi
 osnovami
 15
## p10
Logaritemsko izražanje moči v primerjavi z znano
referenco 1 mW - dBm
 • dBm “nadomestni” zapis za moč v Wattih
 Zakaj?
 • Pomembno:
 V radijskih komunikacijskih sistemih operiramo
 − Pozitivna vrednost dBm pomeni, da je
 z močmi od manj kot 1 pW (-110 dBm), pa vse
 naša moč večja od referenčne 1 mW
 do moči nekaj 100 kW (80 dBm).
 − Negativna, da je manjša od referenčne
 1mW
• (Edina) veličina za merjenje moči je Watt
 [W]
 • Npr.
 − 0 dBm pomeni moč 1 mW
• Ob izbrani referenčni moči P1=1 mW lahko
 − +30 dBm pomeni moč 1000 mW
 izrazimo PW v dBm (PdBm)
 − -10 dB pomeni moč 0,1 mW
 𝑃𝑊
 𝑃𝑑𝐵𝑚 = 10 ∙𝑙𝑜𝑔10
 1 𝑚𝑊
• In obratno:
 Τ
 𝑃𝑑𝐵𝑚 10
 𝑃𝑊 = 1 𝑚𝑊 ∙10
 16
## p11
Nekaj primerov obsegov moči radijskega signala
Radijski komunikacijski sistemi Oddajne moči Sprejemne moči
Bluetooth (BT 5) 0-20 dBm ≥ -90 dBm
LoRa 10-20 dBm ≥ -148 dBm
Wi-Fi 802.11.n 20 dBm ≥ -90 dBm
GSM terminal ≤ 33 dBm ≥ -105 dBm
5G terminal ≤ 23 dBm ≥ -110 dBm
DAB+ 50-60 dBm ≥ -95 dBm
FM radio 60-80 dBm ≥ -70 dBm
AM radio 80-90 dBm ≥ -70 dBm
 17
## p12
Primeri
Dostopovna točka Wi-Fi oddaj z Oddani signal se na prenosni
močjo 100 mW poti oslabi za -3 dB
• PW=100 mW • P1[W]=100 mW, RdB=-3 dB
 100 𝑚𝑊 Τ
 𝑅𝑑𝐵 10
 𝑃2 = 𝑃1 ∙10
 𝑃𝑑𝐵𝑚 = 10 ∙𝑙𝑜𝑔10
 1 𝑚𝑊
 Τ
 𝑃2 = 𝑃1 ∙ 10 −3 10 ≈ 𝑃1 ∙0,5
 𝑃𝑑𝐵𝑚 = 10 ∙𝑙𝑜𝑔10 100
 •
 𝑃2 = 50 𝑚𝑊
•
 𝑃𝑑𝐵𝑚 = 10 ∙ 2 = 20 𝑑𝐵𝑚
 18
## p13
19
## p14
Radijske komunikacije
© www.ltfe.org 23
## p15
Radijski komunikacijski sistem
 • Relacija izvor - oddajnik - kanal - sprejemnik - ponor
 − Izločanje irelevance (izgubno ali brezizgubno)
 − Dodajanje redundance (zaščita podatkov, v slabih razmerah več!!!)
 − Moduliranje (nalaganje informacije na višjo nosilno frekvenco)
 − Prenosna pot do sprejemnika (številne ovire, motnje, slabljenje)
 Električni tok EMV
 IZVOR IZVORNI KANALSKI
 MODULATOR
 INFORMACIJE KODIRNIK KODIRNIK
 Valovni
 Govor, WAV, Zaščiten AM/FM, pojavi,
 MP3, signal, QPSK,
 glasba, izgube,
 PRENOSNA
 JPEG, pripravljen QAM64,
 slike, presihi,
 na prenosni
 video, DivX, kHz, MHz, presluhi,
 kanal POT
 podatki ZIP GHz šumi,
 Frekvence, interference
 kanali,
 pasovne
 PONOR PONORNI KANALSKI DE-
 širine
 INFORMACIJE DEKODER DEKODER MODULATOR
 24
© www.ltfe.org
## p16
Posebnosti radijskih komunikacije: kaj in kdo
 Različne oblike brezžičnosti Specifike postavljanja omrežij
 • Glede na fizično mobilnost priključene • Kdo lahko postavi brezžično oz. mobilno
 naprave) omrežje
 − Fiksne brezžične povezave: direktni linki, − Posameznik
 TV
 −Podjetje
 − Nomadska omrežja: Wifi, BT
 −Operater
 − Mobilna omrežja: 2G, 4G, 5G, (6G)
 • Omejitve
 − Pravice rabe frekvenčnega prostora:
 • Licencirani
 • ISM - Industrial, scientific and medical
 − Zakonodaja glede zagotavljanja storitev
 25
© www.ltfe.org
## p17
Antene
 26
## p18
Dobitek antene (dBi)
Antene
 • Dobitek = smernost * izkoristek
 −Fokusiranje izsevane moči
 • Tipično ga merimo v dB in izrazimo kot:
 −dBi (glede na izotropno) ali
Vrste anten
 −dBd (glede na dipolno)
• Izotropne (teoretično)
• Dipolna (angl. Omnidirectional)
• Usmerjene
 −Valovodni lijak
 −Antene z zbiralno lečo
 −Zbiralno zrcalo
 −Skupina anten
• Izotropna ali dipolna antena pogosto
 služita kot referenca za primerjavo
 usmerjenih anten
 Primer praktično izmerjenega smernega diagrama antene. By LSO.27
## p19
Vrste anten
Izotropna antena (teoretična) Dipolna (Omnidirectional)
 CC BY-SA 3.0, https://commons.wikimedia.org/w/index.php?curid=960123
 28
## p20
Vrste anten
 Lijakasta (horn) antena Yagi-Uda (zbiralna leča)
By Chetvorno - Own work, CC0, https://commons.wikimedia.org/w/index.php?curid=18612907
 29
## p21
Vrste anten
Zbiralo zrcalo Antensko polje
 By Richard Bartz, Munich aka Makro Freak - Own work, CC BY-SA By Chetvorno - Own work, CC0,
 2.5, https://commons.wikimedia.org/w/index.php?curid=3798274 https://commons.wikimedia.org/w/index.php?curid=54005685
 30
## p22
Sodobni antenski sistemi
• Tradicionalno: SISO, 1-na-1 • Masive MIMO
 − Eno anteno sestavlja nekaj 100 manjših
 anten, ki lahko delujejo samostojno 1-na-
 1 ali kombinirano
• MIMO
 31
## p23
DIY: Making Long Range WiFi Cantenna
 https://www.youtube.com/watch?v=tOIbvvLSrTA
 32
## p24
Širjenje radijskega
valovanja
 34
## p25
Propagacijski vplivi na širjenje radijskega signala
• Slabljenje (angl. Attenuation) • Sipanje (angl. Scattering)
 − Geometrično slabljenje − Objekti, manjši od valovne dolžine valovanja in
 nehomogenosti v atmosferi (npr. dežne kapljice) ali
 • r2
 nepravilnosti v ionosferi
 − Atmosfersko slabljenje
 • Neposredni vplivi atmosphere, resonanca z delci • Odboj oz. refleksija (angl. Reflection)
 v atmosferi
 − Odboj od velikih objektov, npr. od stavb ali
 ionosfere
 • Uklon (angl. Diffraction)
 − Robovi ovir spremenijo smer propagacije
 • Lom (angl. Refraction)
 − Prehod valovanja med različnimi mediji (npr.
 plastmi atmosfere)
 • Distorzija (angl. Distorsion)
 − Spremeni se oblika, amplituda ali faza signala
 • Presih signala (angl. Fading)
 − Spreminjanje moči signala na račun interferenc
 med večpotnimi komponentami signala. Počasno
 ali hitro.
 M. Vidmar
## p26
Kapaciteta radijskega
komunikacijskega kanala
Nosilna frekvenca, oddaljenost, frekvenčni pas ….
## p27
Friisova enačba - vpliv nosilne frekvence in
oddajenosti na sprejeti signal
 2
 λ
 4𝜋∙𝑟
 2
 𝐶𝑠𝑣𝑒𝑡𝑙𝑜𝑏𝑒
 𝑃𝑠𝑝𝑟𝑒𝑗𝑒𝑚𝑛𝑎 = 𝐺𝑜𝑑𝑑𝑎𝑗𝑛𝑖 ∙𝐺𝑠𝑝𝑟𝑒𝑗𝑒𝑚𝑛𝑖 ∙ ∙𝑃𝑜𝑑𝑑𝑎𝑗𝑛𝑎
 4𝜋∙𝑓∙𝑟
• Friisova enačba - na jakost sprejetega signala vpliva:
 −Oddajna moč (P)
 Posledice:
 − Dobitek (G) oddajne in sprejemne antene
 •
 16x Poddaja => le 4x večji doseg r
 − Nosilna frekvenca signala (f)
 • 2x višja nosilna frekvenca => 0,5x r
 − Oddaljenost med oddajnikom in sprejemnikom (r)
 • Povišanje nosilne frekvence 2x f =>
 − C je hitrost svetlobe - konstanta
 sprejemna moč pade na ¼
## p28
Kapaciteta radijskega kanala
 Zmogljivost komunikacijskega
 Friis in Shannon
 kanala
 • Zmogljivost kanala [bit/s]
 • Shannon-Hartley
 2
 − C – maksimalna kapaciteta kanala (bitna
 𝐶𝑠𝑣𝑒𝑡𝑙𝑜𝑏𝑒
 hitrost) [bit/s]
 𝑆 = 𝑃𝑟 = 𝐺𝑡 ∙𝐺𝑟 ∙ ∙𝑃𝑡
 4𝜋∙𝑓∙𝑟
 − B – pasovna širina frekvenčnega pasu, ki
 je na voljo [Hz]
 − S (tudi Pr) – moč signala pri sprejemu [W]
 − N – moč šuma pri sprejemu [W]
 Isto kot že
 S
 nekajkrat
 C = B 1+ 
 do sedaj! log2
 N
  
 41
© www.ltfe.org
## p29
Vpliv nosilne frekvence in pasovne širine na
kapaciteto radijske povezave
B in f Vendar …
• Večja pasovna širina B pomeni večjo • Če pri višji frekvenci hkrati tudi
 kapaciteto povečamo pasovno širino, lahko
 kapaciteto s tem povečamo
 − Neposredno iz Shannon-Hartleyevevga
 teorema − Del Shannon-Hartleyeve enačb manjšamo,
 drugega pa povečamo
• Višja nosilna frekvenca pomeni večje
 slabljenje • Pri višjih nosilnih frekvencah je povečanje
 pasovne širine praktično lažje dosegljivo.
 − Friisova enačba, zato nižje razmerje med
 sprejetim signalom in šumom S/N
 • Še vedno v celoti veljata posamezni trditvi
• … in zato manjšo kapaciteto, če pasovne z leve strani!!!
 širine ne spremenimo
 − Spet Shannon-Hartley
 42
## p30
Nosilna frekvenca in pasovna širina
 43
