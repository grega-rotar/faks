## p1
Programirljiva sekvenčna vezja
## p2
Programirljiva sekvenčna vezja
Bralno-pisalni pomnilnik (RAM)
•spomnimo se zgradbe in delovanja bralnega pomnilnika (ROM/PROM):
 povezave v pomnilni mreži vzpostavljamo oz. prekinjamo s posebnimi
 orodji (z nekajkrat večjo napetostjo od običajne, z UV svetlobo ipd.)
## p3
Programirljiva sekvenčna vezja
Bralno-pisalni pomnilnik (RAM)
•bralno-pisalni pomnilnik (angl. random-access memory, RAM)
 ima podobno zgradbo, a povezave v mreži izvedemo s spominskimi
 celicami; to omogoči zapisovanje skozi vhode – brez posebnih orodij
## p4
Programirljiva sekvenčna vezja
Statični bralno-pisalni pomnilnik (SRAM)
•statični bralno-pisalni pomnilnik (angl. static RAM, SRAM) je
 zgrajen iz spominskih celic SRAM (angl. SRAM cells)
•celico SRAM sestavljajo vrata AND, zapah D in tristanjski izravnalnik:
 I O
 I
 1
 D Q O S
 =
 &
 S
 W
 C Q
 W simbol
•na vhod I (angl. input = vhod) dovedemo podatek, ki ga želimo zapi-
 sati v celico, izhod O (angl. output = izhod) pa povežemo z vodilom
•vhod S (angl. select = izbrati) določa, kdaj je celica aktivna: pri S=1
 ima zapisani podatek Q dostop do vodila, pri S=0 pa ne
•vhod W (angl. write = pisati) omogoča zapis podatka v aktivno celico:
 če je S=1 in hkrati W=1, se vrednost z vhoda I zapiše v stanje Q
## p5
dekodirnik
 a1 a0 Programirljiva sekvenčna vezja
 Statični bralno-pisalni pomnilnik (SRAM)
 1 1
 x3 x2 x1 x0
 kodirnik
 &
 I O I O I O I O
 S S S S
 W W W W
 &
 I O I O I O I O
 S S S S
 W W W W
 &
 I O I O I O I O
 S S S S
 W W W W
 &
 I O I O I O I O
 S S S S
 W W W W
write enable WE &
chip select CS
 1 1 1 1
 &
 output
 OE
 enable
 y3 y2 y1 y0
## p6
dekodirnik
 a1 a0 Programirljiva sekvenčna vezja
 Statični bralno-pisalni pomnilnik (SRAM)
 1 1
 x3 x2 x1 x0
 kodirnik
 &
 I O I O I O I O
 S S S S
 W W W W
 &
 I O I O I O I O
 S S S S
 Pisanje podatka:
 W W W W
 &
 1) na vhode x3-x0 dovedemo 4-bitni
 I O I O I O I O
 podatek, ki ga želimo zapisati
 S S S S
 W W 2) na vhWoda a1-a0 dWovedemo naslov
 &
 vrstice, v katero ga želimo zapisati
 I O I O I O I O
 3) postavimo CS=1 in WE=1
 S S S S
 4) postavimo WE=0
 W W W W
write enable WE &
chip select CS
 1 1 1 1
 &
 output
 OE
 enable
 y3 y2 y1 y0
## p7
dekodirnik
 a1 a0 Programirljiva sekvenčna vezja
 Statični bralno-pisalni pomnilnik (SRAM)
 1 1
 x3 x2 x1 x0
 kodirnik
 &
 I O I O I O I O
 S S S S
 W W W W
 &
 I O I O I O I O
 S S S S
 Branje podatka:
 W W W W
 &
 1) na a1-a0 dovedemo naslov vrstice,
 I O I O I O I O
 iz katere želimo prebrati podatek
 S S S S
 2) postavimo CS=1 in OE=1
 W W W W
 &
 3) odčitamo podatek na izhodih y3-y0
 I O I O I O I O
 S S S S
 W W W W
write enable WE &
chip select CS
 1 1 1 1
 &
 output
 OE
 enable
 y3 y2 y1 y0
## p8
Programirljiva sekvenčna vezja
Statični bralno-pisalni pomnilnik (SRAM)
 I O
 I
 1
 S
 = D Q O
 W S &
 C Q
 W
•ker se zapah odziva na spremembe na vhodu D ves čas, ko je C=1,
 morajo vrednosti I in s tem vrednosti na podatkovnih vhodih xi ostati
 stalne ves čas, ko je S=1 in W=1; pri uporabi flip-flopa to ne bi bilo
 potrebno, a bi bilo vezje z enakim številom celic dvakrat večje
•zahteva po čim večjem številu celic SRAM v vezju je tudi razlog, da v
 dejanskih tehnoloških izvedbah vrata AND nadomestimo z vrati NOR:
 I O
 I
 1
 S
 = D Q O
 W ≥1
 S
 C Q
 W
## p9
Programirljiva sekvenčna vezja
Statični bralno-pisalni pomnilnik (SRAM)
•pri pisanju moramo biti še posebej pozorni na to, da se v času, ko je
 W=1, ne spreminjajo vrednosti na naslovnih vhodih ai, sicer v enem
 pisalnem ciklu pride do zapisa istega podatka v dve ali več vrstic
•v osnovni izvedbi SRAM, ki smo jo obravnavali doslej, moramo
 dovajanje podatkov na naslovne vhode ai, podatkovne vhode xj ter
 kontrolne vhode CS, WE in OE med seboj sinhronizirati z ustrezno
 vhodno logiko, ki jo dogradimo k vezju pomnilnika; ker sam pomnil-
 nik te logike ne vsebuje, ga imenujemo tudi asinhronski SRAM
•v sinhronskem SRAM (SSRAM) je ta vhodna logika že vgrajena;
 onemogoča spremembe ai in xj med trajanjem pisalnega cikla,
 prožena pa je dinamično, kar zagotavlja še časovno natančen in
 sočasen zajem podatkov
## p10
Programirljiva sekvenčna vezja
Statični bralno-pisalni pomnilnik (SRAM)
• nekatere različice SRAM, od nekaterih najstarejših asinhronskih do
 najsodobnejše sinhronske izvedbe QDR SSRAM (quad-data-rate =
 štirikratna hitrost prenosa podatkov), uporabljajo ločeni vodili za
 vhodne in izhodne podatke
• preostale izvedbe SRAM, npr. LW SSRAM (late-write = zakasnjeno
 zapisovanje) in ZBT SSRAM (zero-bus-turnaround = preklop smeri
 vodila brez zakasnitve), pa so narejene za dvosmerno vodilo:
 I O I O I O I O
 S S S S
 W W W W
 &
 I O I O I O I O
 S S S S
 W W W W
 WE &
 CS
 1 1 1 1
 &
 OE
 x3/y3 x2/y2 x1/y1 x0/y0
## p11
Programirljiva sekvenčna vezja
Statični bralno-pisalni pomnilnik (SRAM)
 2M×36 QDR II SSRAM
 µPD44645362 (NEC/Renesas)
 z 2097152-imi 36-bitnimi
 vrsticami
 8K×8 SRAM HM6264 z 8192-imi 8-bitnimi vrsticami in
512K×8 SRAM HM628512 s 524288-imi 8-bitnimi vrsticami
(oba Hitachi); I/O pri WE = 1 delujejo kot vhodi (skoznje
zapisujemo podatke v vrstice), pri WE = 0 pa kot izhodi
 (skoznje podatki dostopajo iz pomnilnika na vodilo)
## p12
Programirljiva sekvenčna vezja
Dinamični bralno-pisalni pomnilnik (DRAM)
• dinamični bralno-pisalni pomnilnik (angl. dynamic RAM, DRAM)
 je zgrajen iz spominskih celic DRAM (angl. DRAM cells)
• celico DRAM sestavljata le en tranzistor in en kondenzator:
 G
 S D
 C
•
 napetost na kondenzatorju (UC) je 1-bitni podatek
• navpični vodnik je povezan z vodilom
• napetost na vodoravnem vodniku določa, kdaj ima podatek dostop do
 vodila; tranzistor je zgrajen tako, da ima povezava S-D pri UGS>0 niz-
 ko upornost in omogoča tok v obe smeri (t.j. tako IDS>0 kot IDS<0),
 pri UGS≤0 pa zelo visoko upornost in deluje kot razklenjeno stikalo
## p13
kapacitivnost navpičnih vodnikov je posledica
 njihove dolžine in spojev s celicami DRAM
 dekodirnik
 a1 a0 Programirljiva sekvenčna vezja
 Dinamični bralno-pisalni pomnilnik (DRAM)
 1 1
 &
 kodirnik
 &
 &
 &
write enable WE &
chip select CS
 1 1 1 1 1 1 1 1
 &
 output
 OE
 enable
 x3/y3 x2/y2 x1/y1 x0/y0
## p14
dekodirnik
 a1 a0 Programirljiva sekvenčna vezja
 Dinamični bralno-pisalni pomnilnik (DRAM)
 1 1
 &
 kodirnik
 Pisanje podatka:
 &
 1) na x3-x0 dovedemo podatek
 2) postavimo CS=1 in WE=1; napetosti z
 x3-x0 naelektrijo navpične vodnike (prika-
 &
 zano s kondenzatorji na vrhu teh vodnikov)
 3) na a1-a0 dovedemo naslov vrstice, v katero
 želimo zapisati podatek; tranzistorji celic
 &
 DRAM te vrstice se odpro in napetost z
 navpičnih vodnikov se prenese na konden-
 zatorje v teh celicah; ker je WE=1, to ne
write enable WE & spremeni napetosti na navpičnih vodnikih
chip select 4) postavimo WE=0
 CS
 1 1 1 1 1 1 1 1
 &
 output
 OE
 enable
 x3/y3 x2/y2 x1/y1 x0/y0
## p15
dekodirnik
 a1 a0 Programirljiva sekvenčna vezja
 Dinamični bralno-pisalni pomnilnik (DRAM)
 1 1
 &
 kodirnik
 Branje podatka:
 &
 1) na x3-x0 dovedemo napetost na meji med
 območjema logične 0 in 1 (UCC/2)
 2) postavimo CS=1 in WE=1; navpični
 &
 vodniki se naelektrijo na UCC/2
 3) postavimo WE=0; UCC/2 ne vzdržujemo več
 4) na a1-a0 dovedemo naslov vrstice; v celicah
 &
 te vrstice se tranzistorji odpro, kondenzatorji
 z UC=0 naelektrijo, z UC=UCC pa delno razel-
 ektrijo, kar napetost na ustreznih navpičnih
write enable WE & vodnikih zniža pod UCC/2 oz. zviša nad UCC/2
chip select 5) postavimo OE=1; izravnalniki pretvorijo
 CS
 napetosti pod oz. nad UCC/2 v yi=0 oz. 1
 1 1 1 1 1 1 1 1
 & 6) odčitamo podatek na izhodih y3-y0
 output
 OE
 enable
 x3/y3 x2/y2 x1/y1 x0/y0
## p16
Programirljiva sekvenčna vezja
Dinamični bralno-pisalni pomnilnik (DRAM)
•ker pride ob vsakem branju podatka do delne razelektritve konden-
 zatorjev, v katerih je zapisana logična 1, in delne naelektritve
 kondenzatorjev, v katerih je zapisana logična 0, je potrebno
 prebrano vrstico osvežiti: ob branju jo shranimo v register in jo
 nato ponovno zapišemo
•kondenzatorji v celicah DRAM se tudi sicer postopoma praznijo, zato
 je potrebno občasno osveževati tudi neprebrane vrstice; v tipičnih
 celicah DRAM se napetost na kondenzatorjih prepolovi po približno
 100 ms, zato vse zapisane podatke osvežujemo vsakih 64 ms
•tudi pomnilnik DRAM je v osnovi asinhronski, če mu dodamo logiko
 za sinhronizacijo vhodov, pa dobimo sinhronski DRAM (SDRAM)
•večina današnjih izvedb, vključno z vsemi različicami trenutno
 najbolj razširjenega DDR SDRAM (double data rate = dvakratna
 hitrost prenosa podatkov), uporablja dvosmerno vodilo
## p17
Programirljiva sekvenčna vezja
Dinamični bralno-pisalni pomnilnik (DRAM)
 4 GB DDR3 SDRAM modul
 MT16JSS51264H (Micron Technology)
 vsebuje 8 vezij 8M×64 DDR3 SDRAM s
 po 8388608-imi 64-bitnimi vrsticami
## p18
Programirljiva sekvenčna vezja
Generično logično polje (GAL)
•spomnimo se sedaj še programirljivega logičnega polja (PAL), ki ga
 uporabljamo za izvedbo preklopnih funkcij: povezave programiramo
 v dekodirniku (spet s posebnimi orodji), kodirnik pa je nespremenljiv
## p19
Programirljiva sekvenčna vezja
Generično logično polje (GAL)
• v generičnih logičnih poljih (angl. Generic Array Logic, GAL) so
 programirljive povezave dekodirnika električno izbrisljive (kot v vezjih
 EEPROM), novejša vezja PAL in GAL pa vsebujejo tudi spominske
 celice (predvsem flip-flope D), zato jih lahko programiramo za
 izvajanje tako kombinacijskih kot sekvenčnih funkcij
 vezja PAL16L8, PAL16R4, PAL16R6 in PAL16R8 (Texas Instruments); L8 je povsem
 kombinacijski, R4, R6 oz. R8 pa vsebujejo 4, 6 oz. 8 flip-flopov D; vezji GAL16V8
 (Lattice) in PALCE16V8 (AMD) lahko emulirata delovanje vseh štirih vezij
## p20
Programirljiva sekvenčna vezja
Kompleksno programirljivo vezje (CPLD)
• vezja PROM, PLA, PAL in GAL uvrščamo med enostavna programir-
 ljiva vezja (angl. Simple Programmable Logic Devices, SPLD)
• za reševanje nalog, ki so preobsežne za eno samo vezje SPLD, lahko
 uporabimo dve ali več takšnih vezij, lahko pa uporabimo tudi kom-
 pleksno programirljivo vezje (angl. Complex Programmable
 Logic Device, CPLD), ki v enem integriranem vezju združuje več
 vezij SPLD (najpogosteje PAL/GAL), shematsko pa ga lahko
 prikažemo takole:
 programirljiva matrica povezav (angl.
 programmable interconnect matrix oz.
 SPLD SPLD SPLD SPLD programmable switch matrix, PSM)
 omogoča povezavo poljubnega zunanjega
 vhoda ali izhoda SPLD na poljubni vhod
 katerega od preostalih SPLD ali zunanji izhod
 SPLD SPLD SPLD SPLD
 vhodno-izhodni blok (angl. input-output
 block, IOB) tvorijo vhodi in izhodi vezja
 CPLD ter njihove povezave s PSM
## p21
Programirljiva sekvenčna vezja
Kompleksno programirljivo vezje (CPLD)
 CPLD MAXII EPM570G (Altera) s 57 vezji SPLD in 34 vhodno-izhodnimi bloki;
 deluje pri napetosti 1.8 V in z maksimalno frekvenco 304 MHz
## p22
Programirljiva sekvenčna vezja
Električno programirljivo polje vrat (FPGA)
• vse bolj prevladujoča alternativa CPLD je električno programirljivo
 polje vrat (angl. Field-Programmable Gate Array, FPGA)
• vezja CPLD so zgrajena iz nekaj vezij PAL ali GAL, vezja FPGA pa iz
 znatno manjših programirljivih logičnih blokov (angl.
 configurable logic block, CLB), ki omogočajo le izvajanje
 preprostih kombinacijskih in/ali sekvenčnih funkcij, a je teh blokov
 bistveno več (tudi več stotisoč), tvorjenje bolj zapletenih funkcij pa
 omogoča izredno prilagodljiva matrica povezav:
 programirljivi logični blok (CLB) je zgrajen iz
 nekaj deset celic SRAM, nekaj multipleksor-
 jev in nekaj flip-flopov D
 programirljiva matrica povezav omogoča
 povezavo poljubnega izhoda CLB na poljubni
 vhod katerega od preostalih CLB
 vhodno-izhodni blok tvorijo vhodi in izhodi
 vezja FPGA, vsak blok je programirljiv
## p23
Programirljiva sekvenčna vezja
Električno programirljivo polje vrat (FPGA)
•vpogledna tabela (angl. Look-Up Table, LUT) je 2n-bitni
 pomnilnik (najpogosteje PROM), v katerega se ob programiranju
 FPGA shrani pravilnostna tabela preklopne funkcije n spremenljivk;
 v LUT, ki so del CLB, se shranjujejo funkcije, ki nastopajo v nalogi,
 ki jo rešuje FPGA; tako se vrednosti teh funkcij dejansko ne
 izračunavajo, temveč prebirajo iz tabel LUT, kar je hitreje
•za splošno shranjevanje podatkov sodobni FPGA uporabljajo
 blokovni bralno-pisalni pomnilnik (angl. Block RAM, BRAM),
 vsak BRAM vsebuje več tisoč celic SRAM
•za dejansko izračunavanje vrednosti preklopnih funkcij pa sodobni
 FPGA uporabljajo procesor digitalnih signalov (angl. digital
 signal processor, DSP), katerega podenote so seštevalnik,
 množilnik, ALU za izvajanje logičnih funkcij ter nekaj multipleksorjev
 in registrov; bloki DSP se nahajajo v bližini blokov BRAM, kar
 omogoča čim hitrejši zajem in obdelavo tam shranjenih podatkov
## p24
Programirljiva sekvenčna vezja
Električno programirljivo polje vrat (FPGA)
 • tiskano vezje FPGA
 je razdeljeno na
 področja, vsako tvori
 sklop pravokotno
 razvrščenih CLB (z
 LUT), BRAM in DSP
 razporeditev CLB, BRAM
 in DSP v področju pri
 vezjih FPGA družine
 Spartan-7 (Xilinx)
## p25
Programirljiva sekvenčna vezja
Električno programirljivo polje vrat (FPGA)
FPGA Spartan-7 XC7VX980T (Xilinx) tvori 60 področij s skupno
76500 CLB, vsak od katerih vsebuje 8 enot LUT, 16 flip-flopov D
in dva 4-bitna seštevalnika; deluje pri napetosti 1.0 V, različne
podenote pa imajo maksimalno frekvenco med 200 in 1800 MHz
## p26
Programirljiva sekvenčna vezja
Sistemi na čipu (SoC)
• sistem na čipu (angl. System on a Chip, SoC) je razširitev oz.
 nadgradnja FPGA, v kateri je nekaj področij CLB/BRAM/DSP
 nadomeščenih z:
 - mikroprocesorjem,
 - zagonskim bralnim pomnilnikom (BIOS),
 - dodatnim notranjim pomnilnikom SRAM,
 - povezavami za zunanji pomnilnik (Flash, SRAM in/ali DRAM),
 - vmesniki (DMA, Ethernet, USB) in dodatnimi vh.-izh. povezavami
 vezja SoC družine Zynq-7000 (Xilinx) so
 zgrajena na tehnologiji FPGA Spartan-7, a
 z vgrajenim mikroprocesorjem, zagonskim
 pomnilnikom, dodatnim SRAM ter dodatnimi
 povezavami na zunanje enote in vodila
