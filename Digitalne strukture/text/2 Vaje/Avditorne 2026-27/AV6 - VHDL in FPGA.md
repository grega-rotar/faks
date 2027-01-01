## p1
Načrtovanje in realizacija digitalnih vezij z
 VHDL-om in FPGA-ji
 VHDL – Strojno opisni jezik
FPGA - Električno programirljivo polje vrat
## p2
Vsebina
 Kdaj izbrati HDL + FPGA realizacijo? (Zgodovinski razvoj in vrste
 digitalnih integriranih vezij)
 Nalogi s PLA - Programirljiva logična mreža
 Predstavitev VHDL-a
 VHDL naloge
 Predstavitev 4.vaje in priprava
## p3
Vrste digitalnih integriranih vezij
 7400 - Serija integriranih vezij (Mouser: 17.856)
 µP, µC – Mikroprocesorji (1.770), Mikrokontrolerji (49.318)
 PLD - Programirljiva digitalna vezja (Programmable Logic Device) (518)
 ASIC - Aplikacijsko specifično integrirano vezje (Application Specific
 Integrated Circuit) (30 mrd EUR/leto)
 FPGA - Električno programirljivo polje vrat (Field Programmable Gate
 Array) (12.101)
 SoC - Sistem na čipu (Systems on a Chip) (3.086)
 GPU - Grafični processor
 TPU - Enota za obdelavo tenzorjev
 AI čipi
 HDLs se uporabljajo za realizacijo vezij na PLD, ASIC, FPGA in SoC
## p4
Kako izbrati pravo tehnologijo?
Kaj vpliva na izbiro:
 Regulatorna zakonodaja
  Dajanje izdelkov na trg je v EU in ZDA regulirano z zakonodajo
  S posebnimi zakonodajami so regulirani izdelki, ki so lahko nevarni za
 človeka: medicinske naprave, avtomobili, letala itd.
  HW, električna varnost naprave (IEC 60601);
  SW, življenski cikel programa (IEC 62304);
## p5
Ali je VHDL + FPGA realizacija vezja
 hardware ali software?
 Dajanje izdelkov na trg je v EU in ZDA regulirano z zakonodajo
 S posebnimi zakonodajami so regulirani izdelki, ki so lahko nevarni za
 človeka: medicinske naprave, avtomobili, letala itd.
 HW, električna varnost naprave (IEC 60601);
 SW, življenski cikel programa (IEC 62304);
 Stališče Razvojnega inženirja Regulatornega organa
 Vezje realizirano s
 HW HW
 neprogramirljivimi čipi
 Program napisan s
 SW SW
 programskim jezikom
 Strojno opisni jezik HW SW
## p6
Kako izbrati pravo tehnologijo?
Kaj vpliva na izbiro:
 Regulatorna zakonodaja
 Serijski ali paralelni procesi oziroma naloge
 EKG: detektor R vala v realnem času
## p7
Kako izbrati pravo tehnologijo?
Kaj vpliva na izbiro:
Regulatorna zakonodaja
Serijski ali paralelni procesi oziroma naloge
DAQ
## p8
Kako izbrati pravo tehnologijo?
Kaj vpliva na izbiro:
Regulatorna zakonodaja
Serijski ali paralelni procesi oziroma naloge
Cena čipa in cena razvoja
 Cena razvoja izdelka z: µP < FPGA < ASIC (0.1 – 100 mio EUR)
## p9
Kako izbrati pravo tehnologijo?
Kaj vpliva na izbiro:
 Regulatorna zakonodaja
 Serijski ali paralelni procesi oziroma naloge
 Cena čipa in cena razvoja
 Kompleksnost in razvojna stopnja aplikacije
  Hitrost in učinkovitost izdelka z: µP < GPU < FPGA < ASIC
  Bitcoin rudarjenje
  Avtonomna vožnja (SoC)
## p10
Kako izbrati pravo tehnologijo?
Kaj vpliva na izbiro:
Regulatorna zakonodaja
Serijski ali paralelni procesi oziroma naloge
Cena čipa in cena razvoja
Kompleksnost in razvojna stopnja aplikacije
Znanje …
## p11
Zgodovinski razvoj digitalnih integriranih vezij
 1960 1970
US$1,000 US$20
Danes: Danes:
US$10,607 US$162
 Apollo
 2800x
 program
 dvojna
 3-vhodna
 NEALI
 vrata
## p12
Serija integriranih vezij – 7400
  Prva vezja v 1960-tih
 Prednosti
 • Enostavna vezja (enostavne funkcije)
 • >500 različnih logičnih vrat, kombinacijskih
 in sekvenčnih vezij
 • HW zagotavljanje varnosti naprav
 • Takojšna inicializacija po vklopu napajanja
 Slabosti
 • Primerna za enostavna digitalna vezja
 • Počasna vezja pri kompleksnih funkcijah
 • Zavzamejo veliko prostora
## p13
Razvoj integriranih vezij po letu 1970
Serijsko izvajanje nalog  Paralelno izvajanje nalog
µP  PLD
Glavno gonilo razvoja: število  Glavno gonilo razvoja:
 operacij na sekundo večopravilnost
SW realizacija funkcij  HW realizacija funkcij
## p14
µP - Mikroprocesorji – Intel 4004
  Razvit v letu 1971
 Prednosti
 • Zaradi programiranja je vezje splošno
 uporabno
 • Hitrost vezja
 • Serijska obdelava podatkov (ser. pr.)
 Slabosti
 • Serijska obdelava podatkov (par. pr.)
 • Omejitev velikosti podatkov (4-bit)
 • Omejen vmesnik (A, D, C)
 2250 tranzistorjev
## p15
PLD – Programirljiva digitalna vezja (Programmable Logic Device)
  PROM, EPROM, PLA, PAL, GAL...
  Prva vezja v 1970-tih
  Stiki povezav določajo končno funkcijo
 vezja
 Prednosti
 • Nekaj 100 logičnih vrat v enem IC-ju
 Slabosti
 • Površina vezja se veča s kvadratom št.
 vhodov, uporabnost narašča linearno
## p16
Integracija serijskega in paralelnega izvajanja nalog
 v integriranih vezjih po letu 1974
 Serijsko izvajanje nalog  Paralelno izvajanje nalog
 µP  PLD, FPGA
  Mikrokontrolerji (µC): µP + Spomin +
 Programirljivo I/O periferijo, števce, ure itd.
  Sistem na čipu (SoC): µC, ki deluje z OS +
 Prog. Strukturo (FPGA)
  Xilinx, Zynq
## p17
Zgodovinski razvoj digitalnih integriranih vezij
1960 1971
 Apollo Apple-1
 program Prvi PC
 Razvit v letu 1976
 (Steve Wozniak)
## p18
Načrtovanje integriranih vezij v 1960-tih in 1970-tih
 Leta 1980 imajo integrirana vezja že 50.000 tranzistorjev.
 •Zahtevno risanje načrtov
 •Nerazumljive/nepregledne sheme
## p19
EDA – Računalniško podprto načrtovanje digitalnih struktur
(Electronic Design Automation) (1981)
 U.S. Department of Defense
 Prvi komercialni EDA
 Financira projekt VHDL
## p20
Zgodovinski razvoj digitalnih integriranih vezij
1960 1971 1981
 Moore-ov zakon
 Apollo Apple-1EDA
 program VHDL
## p21
ASIC – Aplikacijsko specifično integrirano vezje
 (Application Specific Integrated Cicuit)
  Razviti za specifično aplikacijo
  Prva vezja v 1980-tih
 Prednosti
 •Poljubno digitalno vezje
 •Hitro delovanje
 •Poceni proizvodnja
 Slabosti
 •Napak ni možno popravljati
 •Drag razvoj vezja
 •Primerna za velike serije vezij
## p22
CPLD – Kompleksna programirljiva digitalna vezja (Complex PLD)
  Več blokov PLD povezanih s
 programljivo povezovalno
 matriko
  Razvit v letu 1984
 Prednosti
 • Od 1000 do 100.000 logičnih vrat
 • Omogoča izvedbo kompleksnih
 kombinacijskih logičnih funkcij
 Slabosti
 • Nekaj 100 spominskih celic v enem
 IC-ju
## p23
FPGA – Električno programirljivo polje vrat (Field Programmable Gate Array)
 Matrika logičnih celic (LB) obkroženih z
 vhodno/izhodnimi celicami
 Celice povezane preko povezovalnega
 polja
 Razvit v letu 1985 (Ross Freeman)
 Prednosti
 • Izkoriščenost vezja je večja
 • Nad 100.000 logičnih vrat in več
 1000 spominskih celic v enem IC-ju
 • Enostavno popravljanje napak –
 poceni razvoj
 Slabosti
 • Počasnejši od ASIC-ov
 • Drago vezje - Primerno za majhne
 serije kompleksnih vezij
## p24
FPGA – Električno programirljivo polje vrat (Field Programmable Gate Array)
 MUX
 x1 x2 x3 x4 f
 0 0 0 0 1
 0 0 0 1 1
 x1
 & 0 0 1 0 0
 x2
 ≥1 f
 f = x1x2x4+x3
 x4 0 0 1 1 0
 0 1 0 0 1
 x3
 LUT sestavlja
 1 ⁞ ⁞ ⁞ ⁞ ⁞
 16 SRAM celic
 1 1 1 0 0
 1 1 1 1 1
## p25
FPGA – Najbolj pogoste digitalne strukture v sodobnih FPGA-jih
 Logični bloki
 Spominski bloki (RAM)
 Signalni procesorji (DSP)
## p26
Zgodovinski razvoj digitalnih integriranih vezij
 Primerjava FPGA-ja in ASIC-a
1960 1971 1981 1984
 Število novih projektov
 Apollo Apple-1EDA
 program VHDL
## p27
VHDL + FPGA
Prednosti v primerjavi z ASIC-i ali standardnimi IC-ji (npr.: 7400 in 4000) pri
obsežnih vezjih:
 Lažje/cenejše odpravljanje napak
 Bolj enostavno razvijanje novih naprav
 Boljši pregled nad vezjem
## p28
GPU - grafični processor
 Nvidia 1999
 • 100x ali 1000x jeder
• 1-32 jeder
 • Specializirana jedra,
• Splošno uporabna jedra,
 200 različnih ukazov
 1000 različnih ukazov
 npr. za D = A * B + C
• Optimizirana za
 • Optimizirana za
 sekvenčno procesiranje
 vzporedno procesiranje
LLMji (Large Language Model, AI) delujejo na nevronskih mrežah.
Najbolj pogosti izračuni v nevronskih mrežah:
D = A * B + C
## p29
TPU - enota za obdelavo tenzorjev
 (Tensor Processing Unit), Google 2015
LLMji (Large Language Model, AI) delujejo na nevronskih mrežah.
Najbolj pogosti izračuni v nevronskih mrežah:
D = A * B + C
## p30
AI čipi
 Nvidia – Rubin GPU (28,672 CUDA jeder, 896 Tensor jeder)
 Tesla – AI4 SoC (20 jedrni CPU, 3 NPU, 2 GPU, 27.648 MAC vezij)
 AMD – 2020-2022 kupi Xilinx (FPGA)
 AMD – Instinct MI355X (16.384 pretočnih jeder, 1.024 Tensor jeder)
 Google – TPU (256x256 = 65.536 MAC vezij)
 Amazon AWS – Trainium3
 Microsoft – Maia 200
## p31
Programirljiva kombinacijska vezja:
PLA – Programirljiva logična mreža
## p32
14. Naloga
Za prikazano vezje PLA 3x4x3 določite:
 x1 x2 x3
 1 1 1
 &
 x x x
 A
 &
 x x x
 B
 &
 x x x
 C
 &
 x x x x x x
 D
 ≥1 ≥1 ≥1
 f1 f2 f3
vrednost izhoda, če na vhod privedemo kombinacijo x1x2x3 = 110.
## p33
15. Naloga
Z vezjem PLA želimo realizirati naslednje tri funkcije:
 𝑓1 𝑥1, 𝑥2, 𝑥3 = ෍ 2,3,4
 𝑓2 𝑥1, 𝑥2, 𝑥3 = ෍ 2,3,5
kolikšno je najmanjše število vrat AND in OR v PLA s katerim lahko to
 𝑓3 𝑥1, 𝑥2, 𝑥3 = ෍ 4,5
dosežemo?
## p34
VHDL: Very High Speed Integrated
 Circuit Hardware Description
 Language
(jezik za opis zelo hitrih digitalnih vezij)
## p35
Načrtovanje digitalnih vezij:
 shematsko (enostavna vezja na nivoju logičnih
 vrat, tranzistorjev, registrov)
 library IEEE;
 pri kompleksnih vezjih zaradi večje preglednosti use IEEE.STD_LOGIC_1164.ALL;
 use IEEE.STD_LOGIC_ARITH.ALL;
 uporabimo strojno opisne jezike
 use IEEE.STD_LOGIC_UNSIGNED.ALL;
 entity prim is
 Port ( A : in STD_LOGIC_VECTOR (1 downto 0);
 B : in STD_LOGIC_VECTOR (1 downto 0);
 f : out STD_LOGIC);
 end prim;
 architecture Behavioral of prim is
 signal f1, f2, f3: std_logic;
 begin
 f1<= A(1) or (not B(1));
 f2<= A(1) or A(0) or (notB(0));
 f3<= A(0) or (not B(1)) or (not B(0));
 f<= f1 and f2 and f3;
 end Behavioral;
## p36
VHDL
Prvotno razvit zgolj za opis delovanja integriranih vezij
Sledila je uporaba pri simulaciji ASIC vezij
Kasneje uporabljen tudi za sintezo ASIC vezij
Danes se uporablja za opis, simulacijo in sintezo tako ASIC kot tudi
programirljivih logičnih vezij (npr.: FPGA, CPLD, SoC itd).
Obstojajo tudi drugi HDL jeziki npr.: Verilog, SystemC, Abel, itd.
## p37
VHDL
 NIVO MODELIRANJA
 VHDL koda
Tranzistorji
Logična vrata
Nivo registrov
Grafični modeli
Obnašanje vezja
Sistemski modeli
## p38
VHDL + FPGA
Implementacija VHDL kode v FPGA vezje:
-Vhdl
-Sinteza
-Implementacija
-Konfiguriranje/programiranje
 Sinteza Implementacija
## p39
VHDL
Znotraj VHDL datoteke morate definirati:
 Knjižnico (Library)
 Vmesnik (Entity) -> IOB
 Zgradba vezja (Architecture) -> LB
library …
 primer_vezja
entity sestevalnik is
 x
...
 vhod
 z
end sestevalnik;
 izhod
 y
 reset
 clk
architecture multipleksor of sestevalnik is
…
end multipleksor;
## p40
VHDL
Knjižnica (Library):
Library IEEE;
## p41
VHDL
Paketi knjižnice:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
-- deklaracija logičnih multi-vrednosti:
'0' strong drive, logic zero
'1' strong drive, logic one
'Z' high impedance
'X' strong drive, unknown logic value
'L' weak drive, logic zero
'H' weak drive, logic one
'W' weak drive, unknown logic value
'U' uninitialized
'-' don't care
## p42
VHDL
Paketi knjižnice:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
-- deklaracija logičnih multi-vrednosti:
-- deklarira podatkovna tipa std_logic in std_logic_vector
## p43
VHDL
Paketi knjižnice:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE. NUMERIC_STD.ALL;
-- deklaracija aritmetičnih operacij
 s podatkovnima tipoma signed in unsigned
## p44
VHDL
Podatkovni tipi:
 Za enobitne signale: std_logic
 Za večbitne signale:std_logic_vector
 unsigned
 signed
Pretvorbe med podatkovnimi tipi:
 std_logic_vector (a)
 unsigned (b)
 signed (c)
## p45
VHDL
Vmesnik (Entity):
entity <ime_vezja> is
 Port ( A : in STD_LOGIC;
 B : in STD_LOGIC_VECTOR (3 downto 0);
 C : in STD_LOGIC_VECTOR (0 to 1);
 D : out STD_LOGIC;
 E : out STD_LOGIC_VECTOR (3 downto 0);
 F : inout STD_LOGIC_VECTOR (7 downto 0));
end <ime_vezja>;
!!! Izhodov iz vezja ne moremo brati in v vhode ne pisati !!!
V takšnem primeru uporabimo „notranje“ signale
## p46
VHDL
Struktura vezja (Architecture):
architecture <ime_strukture> of <ime_vezja> is
-- definicija spremenljivk
begin
-- opis vezja
end <ime_strukture>;
## p47
VHDL
Definicija spremenljivk (signal):
-- enobitne spremenljivke
signal x,y,z: std_logic;
-- večbitne spremenljivke / vektorji
signal w,q,r: std_logic_vector (3 downto 0);
signal a,b,c: unsigned (3 downto 0);
signal d,e,f: signed (3 downto 0);
## p48
Operatorji
Prireditveni operator:
D<=A;
D<=‘1‘; -- enbit ‘1‘
E<=“1101“; -- dvojiško število “1101“
E<=13; -- desetiško število 13
E<=x“D“; -- šestnajstiško število x“D“
E(3)<=‘0‘;
Seštevanje in odštevanje (unsigned, signed):
W<=R+1; W<= std_logic_vector (unsigned (R)+1);
Q<=R-1;
## p49
Operatorji
Relacijski operatorji:
A=B
A/=B
A<B
A<=B
A>B
A>=B
!!! = ni prireditveni operator, <= je lahko tudi prireditveni operator !!!
## p50
Operatorji
Logični operatorji:
F<= not A;
F<= A and B;
F<= A nand B;
F<= A or B;
F<= A nor B;
F<= A xor B;
F<= A nxor B;
## p51
Operatorji
Združevanje signalov:
C <= A&B
!!! & ni logični operator AND !!!
Razdruževanje signalov:
A(7 downto 0) <= C(15 downto 8);
B(7 downto 0) <= C(7 downto 0);
## p52
Model vezja v VHDL: primer_vezja
 x
 vmesnik (entity)
 vhod
 z
 izhod
entity primer_vezja is y
 reset
port (vhod: in std_logic_vector (3 downto 0);
 clk
reset, clk: in std_logic;
 izhod: out std_logic_vector (3 downto 0));
end primer_vezja;
 zgradba (architecture)
architecture opis of primer_vezja is
signal x, y, z: std_logic;
begin
x<= (vhod(0) and vhod(1)) or (vhod(2) and vhod(3));
izhod (0)<= not(x);
:
end opis;
## p53
Stavki
Pogojni stavek when-else:
<izhod> <= <vhod1> when <pogoj1> else
 <vhod2> when <pogoj2> else
 ... ... ...
 <vhodN>;
 0
 0
 B0
 f
 0
 M
 1
 0
 1
 B0
 A1A0B1
## p54
Stavki
Izbirni stavek with-select-when:
with <izbirni_signal> select
 <izhod> <= <vhod1> when <izbor1>,
 <vhod2> when <izbor2>,
 ... ... ...
 Y3
 <vhodN> when others;
 E
 Y2
 Dk
 A1
 Y1
 A0
 Y0
## p55
16. Naloga
V vezju nastopata enobitna spremenljivka A in tribitna spremenljivka B. Kako
ju pravilno deklariramo v jeziku VHDL?
## p56
17. Naloga
V jeziku VHDL sta podana vektorja A in B:
signal A,B: std_logic_vector (3 downto 0);
A<=“0011“;
B<=“0100“;
Katera vrednost je zapisana v vektorju C, če ga definiramo takole:
C <= A(2) & B(3 downto 1);
## p57
18. Naloga
Delovanje digitalnega vezja je opisano z naslednjo kodo VHDL:
signal A,X,Y: std_logic_vector (1 downto 0);
A <= X(0) & Y(1);
with A select
 F <= ˝000˝ when ˝00˝,
 ˝101˝ when ˝01˝,
 ˝100˝ when ˝10˝,
 ˝110˝ when others;
Kakšna je vrednost F pri X =¨01¨ in Y =¨10¨?
## p58
Digitalne strukture
Digitalna tehnika
 4. Vaja
 Opis vezij z VHDL
## p59
VHDL + FPGA
Razvojno okolje Vivado 2024 (Xilinx):
-Vhdl
-Sinteza
-Implementacija
-Konfiguriranje/programiranje
BASYS 3 razvojna plošča z Artix-7 FPGA (XC7A35T-1CPG236C):
## p60
4a) Enobitni primerjalnik
 VHDL:
 f<= x1 and not (x2);
4b) Dvobitni primerjalnik
 Izhajajte iz oblike MDNO, vpeljite nove spremenljivke:
 npr: f (x1,x2,x3) = x1x2 + x2x3 = w+y
 VHDL:
 signal w, y: std_logic;
 f<= w or y;
 w<= x1 and x2 ;
 y<= x2 and not (x3);
## p61
0
4c) Primerjalnik z multipleksorjem
 0
 Uporabite pogojni stavek when-else
 B0
 f
 0
 <izhod> <= <vhod1> when <pogoj1> else M
 1
 <vhod2> when <pogoj2> else
 0
 …
 1
 <vhodN>;
 B0
 A1A0B1
4d) Dekodirnik 2-4
 Y3
 Uporabite izbirni stavek with-select-when
 E
 Y2
 with <izbirni signal> select
 <izhod> <= <vhod1> when <izbor1>, Dk
 A1
 Y1
 <vhod2> when <izbor2>,
 …
 A0
 <vhodN> when others; Y0
## p62
Poročilo

 VHDL koda za vsako nalogo

 RTL shematika
## p63
Primeri kod
Vrata AND:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity vrata_and is
 Port ( A,B : in STD_LOGIC;
 F : out STD_LOGIC);
end vrata_and;
architecture P1 of vrata_and is
begin
F<= A and B;
end P1;
## p64
Primeri kod
Mux 2-1 z logičnimi vrati:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity mux_vrata is
 Port ( A,D0,D1 : in STD_LOGIC;
 F : out STD_LOGIC);
end mux_vrata;
architecture P2 of mux_vrata is
signal x,y: std_logic;
begin D0
F<= x or y; F
x<= not (A) and D0; D1
y<= A and D1;
end P2;
 A0
## p65
Primeri kod
Mux 4-1 s stavkom when... else:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity mux4_1 is
 Port ( A : in STD_LOGIC_VECTOR (1 downto 0);
 D : in STD_LOGIC_VECTOR (3 downto 0);
 F : out STD_LOGIC); D0
end mux4_1;
 D1
architecture P3 of mux4_1 is
 F
begin
 D2
F <= D(0) when A = ˝00˝ else
 D(1) when A = ˝01˝ else
 D3
 D(2) when A = ˝10˝ else
 D(3);
end P3;
 A1A0
## p66
Primeri kod
Dekodirnik 1-2 s stavkom with... select... when:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity dek1_2 is
 Port ( Enable, A : in STD_LOGIC;
 Y : out STD_LOGIC_VECTOR (1 downto 0));
end dek1_2;
architecture P4 of dek1_2 is
signal S: std_logic_vector (1 downto 0);
begin
 Y0
S <= Enable & A;
 Enable
with S select
 Y <= ˝01˝ when ˝10˝,
 Dk
 ˝10˝ when ˝11˝,
 Y1
 ˝00˝ when others;
 A
end P4;
