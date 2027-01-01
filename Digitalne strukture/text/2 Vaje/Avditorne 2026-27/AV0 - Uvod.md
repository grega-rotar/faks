## p1
Digitalne strukture
 Avditorne vaje
 Avditorne vaje
 doc. dr. Samo Mahnič
 samo.mahnic@fe.uni-lj.si
 Laboratorijske vaje
 izr. prof. Matej Reberšek
 matej.rebersek@fe.uni-lj.si
 https://ucilnica-fe.uni-lj.si/
## p2
Digitalne strukture
 Načrtovanje/sinteza in analiza
 osnovnih digitalnih vezij
 Opis vezja Digitalno vezje
"Naprava naj se
 Sinteza vezja
zažene, ko sta
hkrati vklopljeni
stikali A in B, ali
pa ko je stikalo
 Analiza vezja
C izklopljeno"
## p3
Plan vaj
datum Avditorne (čet,pet) Laboratorijske DS (pon, tor, sre) Laboratorijske DT (tor,sre)
28.09
05.10 Predstavitev, osnove
12.10 MDNO/MKNO, NAND/NOR
19.10 multipleksor, dekodirnik Uvodna: protoboard, logična vrata Uvodna: protoboard, logična vrata
26.10
02.11 Statični hazard 1.vaja: Primerjalnik z NAND/NOR 1.vaja: Primerjalnik z NAND/NOR
09.11 Dodatne naloge EBTT EBTT
16.11 Sinhronska vezja, celice, analiza 2.vaja: MUX, dekodirnik 2.vaja: MUX, dekodirnik
23.11 VHDL -> P1 27.11. 3.vaja: simulacija s PSPICE 3.vaja: simulacija s PSPICE
30.11 Sinhronska-sinteza, števec 4. vaja: VHDL 4. vaja: VHDL
07.12 Sinhronska-sinteza z FPGA 5.vaja: spominske celice
 5.vaja: števec m=8 z vrati,
14.12 6.vaja: števec z vrati + števec z IC
 števec sekund 00-59 z IC
21.12
28.12
 Moore – Mealy,
04.01 7.vaja: semafor, smerniki z FPGA 6.vaja: semafor, koračni mot. z FPGA
 Sinhronska-minimizacija
11.01 Priprava na izpit -> P1 15.1. Ponovitev vaj Ponovitev vaj
Skupaj Samo Matej
 https://ucilnica-fe.uni-lj.si/
## p4
Razporeditev za laboratorijske vaje
Možne so zamenjave po parih (en
 študent zamenja z drugim) med
 skupinami.
 Vse menjave oz. karkoli glede
laboratorijskih vaj se dogovarjate
neposredno z Matejem Reberškom
 (matej.rebersek@fe.uni-lj.si).
## p5
Avditorne vaje – razpored za 2026/27
 samo določene termine konec decembra
 in/ali januarja (javljeno vnaprej)
## p6
Literatura
➢ Delovni zvezek za laboratorijske vaje (bo na voljo v skriptarni FE, pb. 2 €)
➢ Digitalne strukture in Digitalna tehnika - Zbirka rešenih nalog (6,40 €)
➢ Načrtovanje digitalnih vezij v jeziku VHDL, Andrej Trost
 Založba ali knjižnica FE
➢ PPT predavanja, avditorne in laboratorijske
➢ Navodila za vaje
➢ Podatkovni listi
➢…
 https://ucilnica-fe.uni-lj.si/
## p7
Ocena vaj
➢Ocena vaj (0-100 točk) prispeva k 1/3 končne ocene
➢Pozitivna ocena laboratorijskih vaj je 50 točk
➢Pri vsaki vaji se oceni: priprava na vajo, izvedba in poročilo (razen zadnje)
➢Vaje se ocenjujejo z znaki: +, o, - (možne tudi kombinacije o in + ter o in -)
 Te ocene lahko razumete tudi kot številske od 1 (-) do 5 (+).
➢Ponovitev vaj z oceno o
## p8
Razlika med analogno in digitalno elektroniko
 1986
glasba
 2006
filmi
## p9
Razlika med analogno in digitalno elektroniko
 Analogni invertirajoči ojačevalnik Digitalni TTL inverter
 Vcc
 R1 R2
 IZHOD
 VHOD T1
 R3
 R4
 IZHOD IZHOD
 Vcc Vcc
 0 t 0 t
## p10
Razlika med analogno in digitalno elektroniko
 ➢Prednosti digitalne elektronike:
 TTL napetostni nivoji
 ➢ Temperaturno stabilnejša
 ➢ Neodzivna na manjše motnje
 ➢ Majhna poraba energije
 ➢Slabosti digitalne elektronike:
 ➢ Obsežna vezja
## p11
Nivoji modeliranja digitalnih vezij
 Vcc
➢ Sistemski nivo R1
 Elektromehanska
 VHOD IZHOD
 tehnologija
➢ Nivo registrov Rel1
➢ Nivo logičnih vrat
 Vcc
➢ Nivo tehnologije
 R1 R2
 TTL tehnologija
 IZHOD
 1
 VHOD T2
 x y
 T1
 x y Vcc
 T1
 x y CMOS tehnologija
 VHOD IZHOD
 0 1 T2
 1 0
 TTL: transistor-transistor logic
 CMOS: complementary metal-oxide semiconductor
## p12
Nivoji modeliranja digitalnih vezij
➢ Sistemski nivo
➢ Nivo registrov
➢ Nivo logičnih vrat
➢ Nivo tehnologije
 Ai Bi
 1-BITNI
 Ci Ci-1
 POLNI
 SEŠTEVALNIK
 Si
 IEC: International Electrotechnical Commission
 ANSI: American National Standards Institute
## p13
Nivoji modeliranja digitalnih vezij
➢ Sistemski nivo
➢ Nivo registrov
➢ Nivo logičnih vrat Register
 ALE Programski
 števec spominskega
 naslova
➢ Nivo tehnologije
 Podatkovni
 registri
 Multipleksor
 Ukazni
 register
 Spomin
## p14
Nivoji modeliranja digitalnih vezij
➢ Sistemski nivo
 Kontroler
➢ Nivo registrov
 tipk in
 zaslona
 Upravljanje
➢ Nivo logičnih vrat na dotik
 napajanja
 LCD Aplikacijski
➢ Nivo tehnologije
 kontroler procesor
 Digitalna Zvočni
 kamera kodek
 USB
 GPS Procesor Bluetooth
 radijskih
 signalov
 WLAN Mobilna RF
## p15
1. Naloga
Kateri je pravilen desetiški zapis dvojiškega števila:
100.112
## p16
2. Naloga
Kateri je pravilen dvojiški zapis desetiškega števila:
a)
 𝑁𝐴𝑀𝐼𝐺5
 0.62510
 8
b)
 ∞
 𝑁𝐴𝑀𝐼𝐺
 1 1
 ෍
 22𝑛
 310
 𝑛=1
