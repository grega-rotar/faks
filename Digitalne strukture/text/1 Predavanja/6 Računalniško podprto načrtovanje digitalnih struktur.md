## p1
Računalniško podprto načrtovanje
 digitalnih struktur
## p2
Računalniško podprto načrtovanje dig. struktur
Pregled programskih orodij
•minimizator (angl. minimizer) je programsko orodje za
 avtomatizirano poenostavljanje preklopnih funkcij
•z urejevalnikom shematskih prikazov (angl. schematic editor)
 izrišemo simbolno shemo vezja
•simulator vezij (angl. circuit simulator) omogoča simulacijo in
 analizo delovanja načrtovanega vezja
•v strojno opisnem jeziku (angl. hardware description
 language, HDL) opišemo gradnike vezja in povezave med njimi v
 obliki, ki omogoča realizacijo vezja s programirljivo makrostrukturo
•sintetizator geometrije (angl. layout designer) izdela načrt
 postavitve elementov in povezav na nivoju tiskanega vezja
 (postavitev integriranih vezij in ostalih komponent na tiskani plošči,
 angl. PCB layout) ali na nivoju integriranega vezja (postavitev
 tranzistorjev in ostalih elementov v čipu, angl. IC layout)
## p3
Računalniško podprto načrtovanje dig. struktur
Minimizatorji
• minimizatorji omogočajo poenostavljanje preklopnih funkcij z
 različnimi metodami minimizacije (Quine-McCluskeyev algoritem,
 Petrickova metoda, algoritem Espresso, ...), prevedbe operatorjev
 (AND-OR ↔ OR-AND ↔ XOR ↔ NAND ↔ NOR ...) in realizacije
 funkcij (z MUX, PROM, PAL ...):
 - Logic Friday*;
 - Minilog*;
 - ...
• mnoga programska orodja za simulacijo in sintezo že vsebujejo
 algoritme za minimizacijo in prevedbo funkcij; če imamo na
 razpolago takšno orodje, ne potrebujemo ločenega minimizatorja
* brezplačen
## p4
Računalniško podprto načrtovanje dig. struktur
Minimizatorji: Logic Friday
 določitev vhodnih in izhodnih spremenljivk
## p5
Računalniško podprto načrtovanje dig. struktur
Minimizatorji: Logic Friday
 vnos podatkov v pravilnostno tabelo
## p6
Računalniško podprto načrtovanje dig. struktur
Minimizatorji: Logic Friday
 (1)
 (2)
 (1) minimizacija v DNO
 (2) realizacija F1 z MUX, prevedba F2 v NOR
## p7
Računalniško podprto načrtovanje dig. struktur
Urejevalniki shematskih prikazov
• v urejevalniku shematskih prikazov izrišemo simbolno shemo vezja,
 ki ga načrtujemo, kar je uporabno za dokumentiranje, predstavlja pa
 tudi izhodišče tako za simulacijo in analizo delovanja vezja kot za
 končno sintezo geometrije vezja:
 - Altium CircuitMaker*, CircuitStudio, Designer;
 - AutoDesk Eagle;
 - NI Multisim;
 - Cadence/OrCAD Capture;
 - ...
• paketi za simulacijo in sintezo geometrije vezij imajo pogosto že
 vgrajene tudi tovrstne urejevalnike
* obstaja tudi brezplačna verzija
## p8
Računalniško podprto načrtovanje dig. struktur
Urejevalniki shematskih prikazov: OrCAD Capture
razporedimo logična vrata vezja, v katerem smo v 3. poglavju (Preklopne funkcije in
 logična vrata, slajd 45) ugotovili pojav dinamičnega hazarda
## p9
Računalniško podprto načrtovanje dig. struktur
Urejevalniki shematskih prikazov: OrCAD Capture
 vrata povežemo med seboj v preučevano vezje
## p10
Računalniško podprto načrtovanje dig. struktur
Urejevalniki shematskih prikazov: OrCAD Capture
 dodamo še vhodne signale
## p11
Računalniško podprto načrtovanje dig. struktur
Simulatorji vezij
• s simulatorjem vezij preučujemo časovne poteke notranjih in
 izhodnih spremeljivk (preklopnih funkcij) v vezjih:
 - Logisim*;
 - Cadence/OrCAD PSpice*;
 - Synopsys PrimeSim HSPICE;
 - Cadence Spectre X Simulator;
 - ...
• profesionalne izvedbe vsebujejo knjižnice s podatki o dejanskih
 integriranih vezjih različnih proizvajalcev in tehnologij, kar omogoča
 analizo zakasnitev, padcev napetosti, tokov, porabe moči ipd.
* brezplačen oz. obstaja tudi brezplačna verzija
## p12
Računalniško podprto načrtovanje dig. struktur
 Simulatorji vezij: OrCAD PSpice
v programu OrCAD Capture poimenujemo spremenljivke (x1,x2,...A,B,...), dodamo sonde
 za njihov zajem, nato pa s klikom na ikono aktiviramo simulacijo
## p13
Računalniško podprto načrtovanje dig. struktur
Simulatorji vezij: OrCAD PSpice
s tem se zažene program OrCAD PSpice, ki izvede simulacijo delovanja vezja in
 prikaže časovne poteke spremenljivk, ki jih zajemamo s sondami
## p14
Računalniško podprto načrtovanje dig. struktur
Strojno opisni jeziki
•strojno opisni jeziki (HDL), med katerimi sta danes najbolj razširjena
 VHDL in Verilog, omogočajo realizacijo najrazličnejših digitalnih vezij
 s programirljivimi makrostrukturami (CPLD, FPGA);
•takšna realizacija poteka v treh korakih:
 - v urejevalniku besedila (angl. text editor) napišemo kodo
 (program), ki v sintaksi izbranega HDL opisuje gradnike vezja in
 povezave med njimi,
 - s prevajalnikom (angl. HDL compiler) kodo prevedemo v
 splošno obliko, primerno za programiranje makrostruktur
 - s sintetizatorjem (angl. HDL synthesizer) priredimo prevedeno
 kodo specifični makrostrukturi, v kateri nato s programatorjem
 (angl. CPLD/FPGA programmer) vzpostavimo povezave, ki
 zagotovijo njeno delovanje skladno z opisom delovanja vezja v HDL
## p15
Računalniško podprto načrtovanje dig. struktur
Sintetizatorji vezij s strojno opisnem jezikom
• s sintetizatorjem vezja s strojno opisnem jezikom izdelamo načrt
 vezja za programirljive makrostrukture:
 - AMD Vivado* za vezja Xilinx;
 - Intel Quartus Prime* za vezja Altera;
 - Siemens ModelSim;
 - ...
* obstaja tudi brezplačna verzija
## p16
Računalniško podprto načrtovanje dig. struktur
VHDL
 (1)
 (2)
 (1) pisanje in (2) sinteza kode VHDL v orodju Vivado
## p17
Računalniško podprto načrtovanje dig. struktur
Programatorji
 univerzalni programator vezij, ki omogoča tudi programiranje makrostruktur
## p18
Računalniško podprto načrtovanje dig. struktur
Sintetizatorji geometrije vezij
• s sintetizatorjem geometrije vezja izdelamo načrt postavitve
 elementov in povezav na nivoju tiskanega vezja:
 - Cadence Allegro X Design;
 - Altium CircuitMaker*, CircuitStudio, Designer;
 - AutoDesk Eagle;
 - Cadence/OrCAD PCB Layout;
 - ...
• ali na nivoju integriranega vezja:
 - Synopsys Design Compiler & IC Compiler II;
 - Cadence Virtuoso Studio;
 - Siemens Oasys RTL & Aprisa Soc Design
 - ...
* obstaja tudi brezplačna verzija
## p19
Računalniško podprto načrtovanje dig. struktur
Sintetizatorji geometrije tiskanih vezij: OrCAD PCB Designer
 sinteza geometrije tiskanega vezja matične plošče osebnega računalnika
## p20
Računalniško podprto načrtovanje dig. struktur
Sintetizatorji geometrije tiskanih vezij: OrCAD PCB Designer
sinteza geometrije tiskanega vezja matične plošče osebnega računalnika (povečava)
## p21
Računalniško podprto načrtovanje dig. struktur
Sintetizatorji geometrije integriranih vezij: Virtuoso Studio
 sinteza geometrije integriranega vezja
