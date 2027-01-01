## p1
Programirljiva kombinacijska vezja
## p2
Programirljiva kombinacijska vezja
Programirljivost
• v kombinacijskih vezjih, ki smo jih obravnavali v prejšnjem
 poglavju, so povezave med logičnimi vrati vnaprej določene in
 nespremenljive – pravimo, da vezja niso programirljiva
• v tem poglavju pa bomo spoznali nekaj osnovnih programirljivih
 vezij (angl. Programmable Logic Device, PLD), v katerih
 nekatere povezave v notranjosti določa uporabnik:
 - programirljivi bralni pomnilnik (PROM),
 - izbrisljivi PROM (EPROM),
 - električno izbrisljivi PROM (EEPROM),
 - EEPROM s hitrim izbrisom (Flash)
 - programirljivo logično mrežo (PLA),
 - programirljivo logično polje (PAL)
## p3
Programirljiva kombinacijska vezja
Pomnilna mreža
• pomnilna mreža je struktura, ki v notranjosti hrani urejeno N-terico
 M-bitnih besed, z zunanjostjo pa jo povezuje N 1-bitnih vhodov in
 M 1-bitnih izhodov, ki delujejo kot en M-bitni (vektorski) izhod
• na izhodu dobimo tisto besedo, na vhodu katere je enica
 M–1 j 1 0
 ... ...
 x0→ 0– 1
 k0,M-1 k0,j k0,1 k0,0
 ... ...
 x1→ k1,M-1 k1,j k1,1 k1,0 1– 1
 . . ... . ... . .
 ... ...
 xi → ki,M-1 ki,j ki,1 ki,0 i– 1
 . . ... . ... . .
 x2n-1→ k2n-1,M-1 ... k2n-1,j ... k2n-1,1 k2n-1,0 2n–1
 ↓ ↓ ↓ ↓
 ... ...
 yM-1 yj y1 y0
## p4
Programirljiva kombinacijska vezja
Pomnilna mreža
• pomnilna mreža je struktura, ki v notranjosti hrani urejeno N-terico
 M-bitnih besed, z zunanjostjo pa jo povezuje N 1-bitnih vhodov in
 M 1-bitnih izhodov, ki delujejo kot en M-bitni (vektorski) izhod
• na izhodu dobimo tisto besedo, na vhodu katere je enica
 M–1 j 1 0
 ... ...
 0→ 0– 1
 k0,M-1 k0,j k0,1 k0,0
 ... ...
 0→ 1– 1
 k1,M-1 k1,j k1,1 k1,0
 . . ... . ... . .
 ... ...
 1→ ki,M-1 ki,j ki,1 ki,0 i– 1
 . . ... . ... . .
 0→ k2n-1,M-1 ... k2n-1,j ... k2n-1,1 k2n-1,0 2n–1
 ↓ ↓ ↓ ↓
 ... ...
 ki,M-1 ki,j ki,1 ki,0
## p5
Programirljiva kombinacijska vezja
Pomnilna mreža
• pomnilna mreža je struktura, ki v notranjosti hrani urejeno N-terico
 M-bitnih besed, z zunanjostjo pa jo povezuje N 1-bitnih vhodov in
 M 1-bitnih izhodov, ki delujejo kot en M-bitni (vektorski) izhod
• na izhodu dobimo tisto besedo, na vhodu katere je enica
 • vhodno-izhodne povezave
 M–1 j 1 0
 ... ... mreže torej podaja izraz
 x0→ 0– 1
 k0,M-1 k0,j k0,1 k0,0
 N−1
 ... ...
 x1→ k1,M-1 k1,j k1,1 k1,0 1– 1
 y x k
 j = ∑ i i ,j
 i=0
 . . ... . ... . .
 ... ... ali matrično
 xi → ki,M-1 ki,j ki,1 ki,0 i– 1
 y = x • K
 . . ... . ... . .
 kjer ima lahko le eden
 x2n-1→ k2n-1,M-1 ... k2n-1,j ... k2n-1,1 k2n-1,0 2n–1
 ↓ ↓ ↓ ↓
 od vhodov xi vrednost 1
 ... ...
 yM-1 yj y1 y0
## p6
Programirljiva kombinacijska vezja
Pomnilna mreža
• spomnimo se, kako deluje kodirnik: če je na i-tem vhodu enica, na
 preostalih pa ničle, dobimo na izhodu M-bitni vektor, ki predstavlja
 M-bitni zapis kode (binarne, BCD, ...) za število i
 x0 x1 x2 x3 x4 x5 x6 x7 y2 y1 y0
 1 0 0 0 0 0 0 0 0 0 0
 0 1 0 0 0 0 0 0 0 0 1
 0 0 1 0 0 0 0 0 0 1 0
 8/3 0 0 0 1 0 0 0 0 0 1 1
 0 0 0 0 1 0 0 0 1 0 0
 0 0 0 0 0 1 0 0 1 0 1
 binarni kodirnik 8/3
 0 0 0 0 0 0 1 0 1 1 0
 (M=3) in njegova
 0 0 0 0 0 0 0 1 1 1 1
 pravilnostna tabela
## p7
Programirljiva kombinacijska vezja
Pomnilna mreža
• tudi pomnilno mrežo lahko obravnavamo kot kodirnik, le da
 izhodni vektor {ki,0, ki,1, ..., ki,M-1} v splošnem ni ena standardnih
 kod za število i, temveč poljubno zaporedje M bitov, ki smo ga
 zapisali (programirali) v i-to vrstico mreže
 • zagotoviti moramo še, da
 M–1 j 1 0
 ... ... bo v vhodnem vektorju x
 0→ 0– 1
 k0,M-1 k0,j k0,1 k0,0
 ... ... enica le v i-ti vrstici, ki jo
 0→ 1– 1
 k1,M-1 k1,j k1,1 k1,0
 želimo brati
 . . ... . ... . .
 ... ... • vhode mreže povežemo
 1→ ki,M-1 ki,j ki,1 ki,0 i– 1
 na izhode dekodirnika iz
 . . ... . ... . .
 binarne kode, na vhode
 0→ k2n-1,M-1 ... k2n-1,j ... k2n-1,1 k2n-1,0 2n–1
 le-tega pa pripeljemo
 ↓ ↓ ↓ ↓
 ... ...
 ki,M-1 ki,j ki,1 ki,0 binarni zapis števila i
## p8
Programirljiva kombinacijska vezja
Bralni pomnilnik (ROM)
• iz binarnega dekodirnika in splošnega kodirnika smo sestavili
 bralni pomnilnik (angl. Read-Only Memory, ROM):
 an-1...a1 a0
binarni
 zapis
 kodirnik (pomnilna mreža)
števila i
(naslov ... ...
 → x0=0 → k0,M-1 k0,j k0,1 k0,0
 i-te
 ... ...
vrstice) → x1=0 → k1,M-1 k1,j k1,1 k1,0
 .iiiii
 .iiiii
 .iiiii . ... . ... . .
 ... ...
 → xi=1 → ki,M-1 ki,j ki,1 ki,0
 .iiiii
 .iiiii
 .iiiii . ... . ... . .
 → x2n-1=0 → k2n-1,M-1 ... k2n-1,j ... k2n-1,1 k2n-1,0
 dekodirnik
 bralni pomnilnik (ROM)
 ... ...
 yM-1 yj y1 y0
 binarna vrednost, shranjena
 v i-ti vrstici kodirnika =ki,M-1 =ki,j =ki,1 =ki,0
## p9
Programirljiva kombinacijska vezja
Programirljivi bralni pomnilnik (PROM)
 povezave v matriki povezave v matriki
 a1 a0
 AND so stalne (niso OR določa uporabnik
 programirljive) (so programirljive)
 1 1
 kodirnik (matrika OR)
 &
 &
 &
 &
 ≥1 ≥1 ≥1 ≥1
 dekodirnik
 (matrika AND)
 y3 y2 y1 y0
## p10
Programirljiva kombinacijska vezja
 Uporaba PROM za shranjevanje in branje podatkov
 2) na vhod vpišemo binarni naslov vrstice, ki jo želimo prebrati
 a1 a0
 1) s prekinjanjem povezav v pomnilni mreži (kodirniku)
 vanjo vpisujemo ničle, preostale povezave so enice
 1 1
 kodirnik
 &
 = 1 0 1 0
 &
 = 1 1 0 1
 &
 = 0 0 0 0
 &
 = 0 1 0 1
 ≥1 ≥1 ≥1 ≥1
 dekodirnik
3) na izhodu preberemo
 y3 y2 y1 y0
 vsebino naslovljene vrstice
## p11
Programirljiva kombinacijska vezja
Uporaba PROM za realizacijo preklopnih funkcij
 y3(a1,a0) = a1a0 + a1a0
 a1 a0
 y2(a1,a0) = a1a0 + a1a0
 y1(a1,a0) = a1a0
 1 1
 y0(a1,a0) = a1a0 + a1a0
 kodirnik
 &
 &
 &
 &
 ≥1 ≥1 ≥1 ≥1
 dekodirnik
 y3 y2 y1 y0
## p12
Programirljiva kombinacijska vezja
Izvedbe pomnilnika PROM
• prvotni programirljivi bralni pomnilnik (angl. Programmable
 Read-Only Memory, PROM) je enkrat električno zapisljiv: pove-
 zave so varovalke, ki jih prežgemo z visoko napetostjo (10-30 V);
 z vsako prežgano varovalko izbrišemo enega od mintermov v eni
 od izhodnih funkcij yj(ak,ak-1,...,a1,a0)
• v izbrisljivem PROM (angl. Erasable PROM, EPROM): povezave
 so MOS tranzistorji, v katerih z visoko napetostjo (10 V) ustvarimo
 trajno neprevodno plast; ob izpostavitvi ultravijolični svetlobi
 (valovna dolžina ~235 nm) se ta plast poruši, kar omogoči
 ponovno programiranje
• v električno izbrisljivem PROM (angl. Electrically Erasable
 PROM, EEPROM ali E2PROM) izvedemo brisanje z izpostavitvijo
 tranzistorjev v pomnilni mreži napetosti nasprotne polaritete od
 tiste, ki jo uporabljamo za pisanje; pisanje, branje in brisanje
 potekajo korakoma po zaporednih besedah (byte-ih) pomnilnika
## p13
Programirljiva kombinacijska vezja
EPROM in EEPROM
32 KB (256 Kbit) EPROM M27C256B 8 KB (64 Kbit) EEPROM AT28C64B
 (ST Microelectronics) (Atmel)
## p14
Programirljiva kombinacijska vezja
Flash EEPROM
•sodobni EEPROM s hitrim izbrisom (Flash) ima besede organizirane
 v strani (po 512 - 4096 besed), strani pa v bloke (32-128 strani);
•ločimo dve tehnološki različici:
 - v NAND Flash pišemo in beremo po straneh, brišemo pa po blokih;
 to je hitreje kot v NOR Flash, a večja verjetnost napake pri branju
 in pisanju (~ 10-4 do 10-6) terja kontrolo in odpravljanje napak;
 uporablja se za hranjenje podatkov v prenosnih (USB "ključki")
 in notranjih pomnilnih enotah (SSD, angl. Solid-State Drive), ki
 zaradi hitrosti in energijske varčnosti iz računalnikov izrivajo
 mehanske trde diske (HDD, angl. Hard-Disk Drive) – iz osebnih
 hitro, iz strežnikov počasneje zaradi še vedno višje cene na TB;
 - v NOR Flash pišemo in beremo po besedah, brišemo pa po blokih
 (t.j. izbriše se ves blok naenkrat); zelo zanesljivo je tako branje
 (verjetnost napake < 10-10) kot pisanje (< 10-8); primer uporabe
 je vezje BIOS v osebnih računalnikih
## p15
Programirljiva kombinacijska vezja
Flash EEPROM v prenosnih in kartičnih pomnilnih enotah
1 TB "ključka" USB 3.2 Gen 2
s konektorjem USB-A (zgoraj)
 oz. USB-C (spodaj)
(DataTraveler Max, Kingston,
 4 TB M.2 kartica SSD s pomnilnikom iz dveh
 210 €)
 V-NAND Flash integriranih vezij (zgoraj na levi)
 (990 PRO, Samsung, 600 €)
## p16
Programirljiva kombinacijska vezja
Flash EEPROM v pomnilnih enotah v ohišju
 največja pomnilna kapaciteta
 2018: 3D-QLC
100 TB
 2013: 3D-TLC(V-NAND)
 2010: TLC
10 TB 2025:
 HAMR
 1 TB 2013: SMR
 2005: tehno-
100 GB logija PMR
 246 TB E3.L SSD (6600 ION,
 Micron, 153.200 €)
10 GB
 1997: tehnologija DLC
 1 GB
100 MB
 1991: prvi SSD, 20MB (SanDisk
10 MB
 SDP3B-20, tehnologija SLC)
 1956: prvi HDD, 4MB (IBM 350, tehnologija LMR)
 1 MB
 44 TB 3.5" HDD (Mozaic 4+,
 SSD (Flash EEPROM) HDD (magnetni trdi disk) Seagate, 3.200 €)
1956
1959
1962
1965
1968
1971
1974
1977
1980
1983
1986
1989
1992
1995
1998
2001
2004
2007
2010
2013
2016
2019
2022
2025
## p17
Programirljiva kombinacijska vezja
Flash EEPROM v pomnilnih enotah v ohišju
 cena na 1 TB
1.1E0+1G0€
1.1E +G9€
110.0E +M8€
 8 TB zunanji SSD USB3.2
11.0E +M7€
 (Crucial X10 CT8000X,
1.1E +M6€ Micron Technology, 989 €)
110.E0+k5€
11.E0+k4€
1.E1+k3€
11.E0+0 2€
1.E1+0 1€
1.E+1 0€
 22 TB zunanji HDD USB3.0
 SSD (Flash EEPROM) HDD (magnetni trdi disk) (Expansion, Seagate, 649 €)
1956
1959
1962
1965
1968
1971
1974
1977
1980
1983
1986
1989
1992
1995
1998
2001
2004
2007
2010
2013
2016
2019
2022
2025
## p18
Programirljiva kombinacijska vezja
Programirljiva logična mreža (PLA)
• v vseh naštetih izvedbah vezij PROM obsežnost dekodirnika
 eksponentno narašča s številom vhodnih spremenljivk
• za realizacijo obsežnejših preklopnih funkcij zato potrebujemo
 velik in posledično drag bralni pomnilnik
• programirljiva logična mreža (angl. Programmable Logic
 Array, PLA) je bolj prilagodljiva od bralnega pomnilnika, saj je
 programirljiv tudi dekodirni del pomnilnika, t.j. matrika AND
• zaradi večje prilagodljivosti je vezje PLA precej manjše od vezja
 PROM, ki bi ga potrebovali za realizacijo iste preklopne funkcije
## p19
Programirljiva kombinacijska vezja
Programirljiva logična mreža (PLA)
a3 a2 a1 a0
 1 1 1 1
 programirljiv kodirnik (matrika OR)
 &
 &
 &
 &
 ≥1 ≥1 ≥1 ≥1
 programirljiv dekodirnik
 (matrika AND)
 y3 y2 y1 y0
## p20
Programirljiva kombinacijska vezja
Programirljiva logična mreža (PLA)
 y3(a3,a2,a1,a0) = a3a0
a3 a2 a1 a0 y2(a3,a2,a1,a0) = a2a1+a2a1a0+ a2a0
 y1(a3,a2,a1,a0) = a2a1a0
 1 1 1 1 y0(a3,a2,a1,a0) = a2a1+a2a0
 programirljiv kodirnik (matrika OR)
 &
 &
 &
 &
 ≥1 ≥1 ≥1 ≥1
 programirljiv dekodirnik
 (matrika AND)
 y3 y2 y1 y0
## p21
Programirljiva kombinacijska vezja
Programirljiva logična mreža (PLA)
 16x48x8 PLA vezje 82S100N
 [16 vhodov, 48 vrat AND, 8 vrat OR / izhodov;
 2x16x48=1536 varovalk v matriki AND in 48x8=384 v matriki OR]
 (Signetics)
## p22
Programirljiva kombinacijska vezja
Programirljivo logično polje (PAL)
•vezja PLA so sicer bolj prilagodljiva, a hkrati počasnejša od vezij
 PROM, saj so zakasnitve signala na programirljivih povezavah
 praviloma daljše kot na nespremenljivih, zato se danes le še redko
 uporabljajo
•v programirljivem logičnem polju (angl. Programmable Array
 Logic, PAL) je programirljiva le matrika AND, matrika OR pa je
 nespremenljiva; takšno vezje deluje hitreje kot PLA, a je manj
 fleksibilno
## p23
Programirljiva kombinacijska vezja
Programirljivo logično polje (PAL)
a3 a2 a1 a0
 1 1 1 1
 nespremenljiv
 &
 kodirnik
 (matrika OR)
 &
 &
 &
 ≥1
 programirljiv dekodirnik
 (matrika AND)
 y
## p24
Programirljiva kombinacijska vezja
Programirljivo logično polje (PAL)
a3 a2 a1 a0
 1 1 1 1
 nespremenljiv
 &
 kodirnik
 (matrika OR)
 &
 &
 &
 ≥1
 programirljiv dekodirnik
 y(a3,a2,a1,a0) = a3a2a1+a3a2a0
 (matrika AND)
 y + a3a0+ a3a1a0
## p25
Programirljiva kombinacijska vezja
Programirljivo logično polje (PAL)
 16x64x8 PAL vezje PAL16L8
 [od 10 do 16 vhodov, 8x8=64 vrat AND, od 8 do 2 izhodov;
 2x16x64=2048 varovalk v matriki AND]
 (MMI)
## p26
Programirljiva kombinacijska vezja
Programirljivo logično polje (PAL)
•v prvotnih vezjih PLA in PAL je programiranje tako kot v PROM
 potekalo s prežiganjem varovalk in je bilo izvedljivo le enkrat;
•postopoma so jih pričela nadomeščati vezja, ki vsebujejo tudi
 spominske celice; to pri podobni velikosti vezja omogoča večjo
 prilagodljivost
•v t.i. generičnih logičnih poljih (angl. Generic Array Logic, GAL)
 so povezave dekodirnika programirljive električno (kot v vezjih
 EEPROM), zato je mogoče vsako povezavo izbrisati in/ali ponovno
 vzpostaviti; novejša vezja PAL in GAL vsebujejo na nekaterih
 izhodih pomnilne mreže tudi spominske celice in jih lahko
 uporabljamo tudi za izvajanje sekvenčnih funkcij, zato bomo ta
 vezja obravnavali med programirljivimi sekvenčnimi vezji
