## p1
Digitalne strukture
Laboratorijske vaje
 Matej Reberšek
 matej.rebersek@fe.uni-lj.si
## p2
Povzetek vsebine
 Uvodna vaja: Integrirana vezja, katalogi, osnovna logična vrata,
 protoboard (alarm)
 Vaja 1: Logična vrata: primerjalnik in seštevalnik/odštevalni
 Vaja 2: Kombinacijska vezja: multipleksor, dekodirnik
 Vaja 3: Simulacija delovanja kombinacijskih vezij (PSPICE)
 Vaja 4: Opis delovanja digitalnih vezij z VHDL in realizacija s programirljivo
 makrostrukturo FPGA
 Vaja 5: Osnovne spominske celice
 Vaja 6: Sekvenčno vezje - števec
 Vaja 7: Sekvenčno vezje - smerniki pri avtomobilu, semafor. Realizacija z
 FPGA.
 https://e.fe.uni-lj.si
## p3
Plan vaj
datum Avditorne (čet,pet) Laboratorijske DS (pon, tor, sre)
29.09
06.10 Predstavitev, osnove
13.10 MDNO/MKNO, NAND/NOR
20.10 multipleksor, dekodirnik Uvodna: protoboard, logična vrata
27.10
03.11 Statični hazard 1.vaja: Primerjalnik z NAND/NOR
10.11 Dodatne naloge EBTT
17.11 Sinhronska vezja, celice, analiza 2.vaja: MUX, dekodirnik
24.11 VHDL -> P1 28.11. 3.vaja: simulacija s PSPICE
01.12 Sinhronska-sinteza, števec 4. vaja: VHDL
08.12 Sinhronska-sinteza z FPGA 5.vaja: spominske celice
15.12 6.vaja: števec z vrati + števec z IC
22.12
29.12
 Moore – Mealy,
05.01 7.vaja: semafor, smerniki z FPGA
 Sinhronska-minimizacija
12.01 Priprava na izpit -> P1 16.1. Ponovitev vaj
 https://e.fe.uni-lj.si
## p4
Literatura
 Delovni zvezek za laboratorijske vaje
 Digitalne strukture in Digitalna tehnika - Zbirka rešenih nalog
 Načrtovanje digitalnih vezij v jeziku VHDL, Andrej Trost
 Založba ali knjižnica FE
 PPT predavanja, avditorne in laboratorijske
 Navodila za vaje
 Podatkovni listi
…
 https://e.fe.uni-lj.si
## p5
Ocena vaj
Ocena vaj (0-100 točk) prispeva k 1/3 končne ocene
Pozitivna ocena laboratorijskih vaj je 50 točk
Pri vsaki vaji se oceni: priprava na vajo, izvedba in poročilo (razen zadnje)
Vaje se ocenjujejo z znaki: +, o, -
Ponovitev vaj z oceno o
## p6
Ocena vaj
Za pripravo na vajo morate v delovnem zvezku rešiti naloge označene z *.
za pripravo na vajo dobite + oceno, če:
  imate pravilno rešene vse naloge z *
  znate obrazložiti rezultate priprave
  so sheme in načrti narisani z ravnilom ali računalnikom
  imate vse rešitve v delovnem zvezku in ne na posebnih listih
## p7
Ocena vaj
Pri izvedbi vaje morate pokazati delujoče naloge (3-5 na vajo).
za izvedbo posamezne naloge dobite + oceno, če:
 vezje deluje popolnoma pravilno
 jo naredite samostojno
 jo naredite v časovnem okviru 10:15 – 11:45
## p8
Ocena vaj
Za poročilo morate v delovnem zvezku rešiti vse naloge.
za poročilo dobite + oceno, če:
  poročilo prinesete že na naslednjo vajo
  imate pravilno rešene vse naloge
  znate obrazložiti rezultate vaje
  so sheme in načrti narisani z ravnilom ali računalnikom
  imate vse rešitve v delovnem zvezku in ne na posebnih listih
## p9
Varnost pri delu
Opravljeno usposabljanje Varnost pri delu
Napačno priklopljena ali poškodovana vezja se lahko močno segrejejo.
230 V vtičnice.
Stikalo za izklop v sili
## p10
Integrirano vezje (čip, IC)
Prvo integrirano vezje, 1958
 (Jack Kilby)
## p11
Integrirano vezje
(primer 74HC02 – NOR vrata)
 MOSFET
 +V
 14
 tranzistor
 5
 4
 6
 7
 Y A BGND
 Štiri dvovhodna NOR vrata
 Dvovhodna
 NOR vrata
## p12
Tehnični podatki za IC (data sheet)
Štiri dvovhodna
 7402 HC, HCT
vrata NOR (NEALI)
 vrata NOR hitri CMOS
zakasnitveni čas
 (HC = 7 ns)
## p13
1
 Opis
 2
priključkov
 .
 .
 .
 vhodi izhod
 A B Y
 0 0 1
 0 1 0
 1 0 0
 1 1 0
 Shema
 Pravilnostna
 tabela
## p14
Napajanje (+5 V)
Protoboard
 Izhodi - LED
 protoboard
 Vhodi - stikala
## p15
Protoboard – postavitev elementov
 Priključitev
 napajanja
 (+5V in GND)
prevezave
## p16
Protoboard – postavitev elementov
## p17
## p18
Digitalna strukture
Načrtovanje/sinteza in analiza osnovnih digitalnih vezij.
 Opis vezja Digitalno vezje
 "Naprava naj se
 Sinteza vezja
 zažene, ko sta
 hkrati vklopljeni
 stikali A in B, ali
 pa ko je stikalo
 Analiza vezja
 C izklopljeno"
## p19
Naloga 1: Kakšno funkcijo opravlja integrirano vezje?
 Vdd = 5V izhod izhod
 ? ?
 ? ?
 1
 izhod izhod Vss = 0V
## p20
Osnovna logična vrata
 Ime Simboli IEC Simboli MIL
 NAND
 NOR
 XOR
 NXOR
Pravilnostna tabela
## p21
Naloga 2. Krmilno vezje za alarm z vrati AND in OR.
Krmilno vezje naj vklopi alarm, ko je aktiviran gumb za alarm (stikalo 1) in je
hkrati odprto okno (stikalo 2) ali vrata (stikalo 3).
 Logična vrata:
 • AND
 • OR
 Krmilno
 vezje
 LED na
 protoboardu
 Stikala na
 protoboardu
## p22
Nekaj nasvetov
Pred in po vsaki vaji preverite delovanje IC
IC s protoboarda odstranite s pinceto
VDD = VCC = napajanje (5 V) = Logična ‘1’
VSS = GND = masa (0 V) = Logična ‘0’
Vsi vhodi logičnih vrat morajo biti nekam priključeni (5 V ali GND)
Neuporabljene izhode logičnih vrat ne povezujte nikamor
Pozor, nepravilno priključen IC se lahko močno segreje!
Za uvodno vajo ni potrebno izdelati poročila
Na vsako vajo prinesite pripravo na vajo
