## p1
Načrtovanje in realizacija digitalnih vezij z
 VHDL-om in FPGA-ji
 VHDL – Strojno opisni jezik
FPGA - Električno programirljivo polje vrat
## p2
Vsebina
Zgodovina in vrste integriranih vezij
Naloge s PLA - Programirljiva logična mreža
Predstavitev VHDL-a in naloge
Predstavitev 4.vaje in priprava
## p3
Zgodovinski razvoj in vrste digitalnih integriranih vezij
 7400 - Serija integriranih vezij
 µP - Mikroprocesorji
 PLD - Programirljiva digitalna vezja (Programmable Logic Device)
 AISC - Aplikacijsko specifično integrirano vezje (Application Specific
 Integrated Cicuit)
 FPGA - Električno programirljivo polje vrat (Field Programmable Gate
 Array)
## p4
Serija integriranih vezij – 7400
  Prva vezja v 1960-tih
 Prednosti
 • >500 različnih logičnih vrat, kombinacijskih
 in sekvenčnih vezij
 • Takojšna inicializacija po vklopu napajanja
 Slabosti
 • Zavzamejo veliko prostora
 • Počasna vezja
 • Primerna za enostavna digitalna vezja
## p5
µP - Mikroprocesorji – Intel 4004
  Razvit v letu 1971
 Prednosti
 • Zaradi programiranja je vezje splošno
 uporabno
 • Hitrost vezja
 Slabosti
 • Serijska obelava podatkov
 • Omejitev velikosti podatkov
 • Omejen vmesnik
 2250 tranzistorjev
## p6
Serija integriranih vezij in µP – Apple-1
  Razvit v letu 1976
## p7
PLD – Programirljiva digitalna vezja (Programmable Logic Device)
  PROM, EPROM, PLA, PAL, GAL...
  Prva vezja v 1970-tih
  Stiki povezav določajo končno funkcijo
 vezja
 Prednosti
 • Nekaj 100 logičnih vrat v enem IC-ju
 Slabosti
 • Površina vezja se veča s kvadratom št.
 vhodov
## p8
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
## p9
Načrtovanje integriranih vezij v 1960-tih in 1970-tih
## p10
EDA – Računalniško podprto načrtovanje digitalnih struktur
(Electronic Design Automation) (1981)
 U.S. Department of Defense
 Prvi komercialni EDA
 Financira projekt VHDL
## p11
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
## p12
FPGA – Električno programirljivo polje vrat (Field Programmable Gate Array)
 Matrika logičnih celic (LB) obkroženih z
 vhodno/izhodnimi celicami
 Celice povezane preko povezovalnega
 polja
 Razvit v letu 1985
 Prednosti
 • Nad 100.000 logičnih vrat in več
 1000 spominskih celic v enem IC-ju
 • Enostavno popravljanje napak –
 poceni razvoj
 Slabosti
 • Počasnejši od ASIC-ov
 • Drago vezje - Primerno za majhne
 serije kompleksnih vezij
## p13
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
## p14
Primerjava FPGA-ja in ASIC-a – Število novih projektov
## p15
Primerjava FPGA-ja in ASIC-a – Cena razvoja ASIC-a
## p16
Primerjava FPGA-ja in ASIC-a – Cena razvoja ASIC-a
## p17
VHDL + FPGA
Prednosti v primerjavi z ASIC-i ali standardnimi IC-ji (npr.: 7400 in 4000) pri
obsežnih vezjih:
 Lažje/cenejše odpravljanje napak
 Bolj enostavno razvijanje novih naprav
 Boljši pregled nad vezjem
## p18
Programirljiva kombinacijska vezja:
PLA – Programirljiva logična mreža
## p19
12. Naloga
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
## p20
Za prikazano vezje PLA 3x4x3 določite vrednost izhoda, če na vhod privedemo
kombinacijo x1x2x3 = 110-
## p21
13. Naloga
Z vezjem PLA želimo realizirati naslednje tri funkcije:
 𝑓1 𝑥1, 𝑥2, 𝑥3 = ෍2,3,4
 𝑓2 𝑥1, 𝑥2, 𝑥3 = ෍ 2,3,5
 𝑓3 𝑥1, 𝑥2, 𝑥3 = ෍4,5
kolikšno je najmanjše število vrat AND in OR v PLA s katerim lahko to
dosežemo?
## p22
Z vezjem PLA želimo realizirati naslednje tri funkcije. Kolikšno je najmanjše
število vrat AND in OR v PLA s katerim lahko to dosežemo?
## p23
VHDL: Very High Speed Integrated
 Circuit Hardware Description
 Language
(jezik za opis zelo hitrih digitalnih vezij)
## p24
Načrtovanje digitalnih vezij:
 shematsko (enostavna vezja na nivoju logičnih
 vrat, tranzistorjev, registrov)
 library IEEE;
 pri kompleksnih vezjih zaradi večje preglednosti
 use IEEE.STD_LOGIC_1164.ALL;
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
## p25
VHDL
Prvotno razvit zgolj za opis delovanja integriranih vezij
Sledila je uporaba pri simulaciji ASIC vezij
Kasneje uporabljen tudi za sintezo ASIC vezij
Danes se uporablja za opis, simulacijo in sintezo tako ASIC kot tudi
programirljivih logičnih vezij (npr.: FPGA, CPLD, itd).
Obstojajo tudi drugi HDL jeziki npr.: Verilog, SystemC, Abel, itd.
## p26
VHDL
 NIVO MODELIRANJA
 VHDL koda
Tranzistorji
Logična vrata
Nivo registrov
Grafični modeli
Obnašanje vezja
Sistemski modeli
## p27
VHDL + FPGA
Implementacija VHDL kode v FPGA vezje:
-Vhdl
-Sinteza
-Implementacija
-Konfiguriranje/programiranje
 Sinteza Implementacija
## p28
VHDL
Znotraj VHDL datoteke morate definirati:
 Knjižnico (Library)
 Vmesnik (Entity) -> IOB
 Zgradba vezja (Architecture) -> LB
library …
 primer_vezja
entity sestevalnik is
... x
 vhod
 z
end sestevalnik;
 izhod
 y
 reset
architecture multipleksor of sestevalnik is clk
…
end multipleksor;
## p29
VHDL
Knjižnica (Library):
Library IEEE;
## p30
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
## p31
VHDL
Paketi knjižnice:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
-- deklaracija logičnih multi-vrednosti:
-- deklarira podatkovna tipa std_logic in std_logic_vector
## p32
VHDL
Paketi knjižnice:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE. NUMERIC_STD.ALL;
-- deklaracija aritmetičnih operacij
 s podatkovnima tipoma signed in unsigned
## p33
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
## p34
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
## p35
VHDL
Struktura vezja (Architecture):
architecture <ime_strukture> of <ime_vezja> is
-- definicija spremenljivk
begin
-- opis vezja
end <ime_strukture>;
## p36
VHDL
Definicija internih spremenljivk (signal):
-- enobitne spremenljivke
signal x,y,z: std_logic;
-- večbitne spremenljivke / vektorji
signal w,q,r: std_logic_vector (3 downto 0);
## p37
Operatorji
Prireditveni operator:
D<=A;
D<=‘1‘; -- enbit ‘1‘
E<=“1101“; -- dvojiško število “1101“
E<=13; -- desetiško število 13
E<=x“D“; -- šestnajstiško število x“D“
E(3)<=‘0‘;
Seštevanje in odštevanje:
W<=R+1;
Q<=R-1;
## p38
Operatorji
Relacijski operatorji:
A=B
A/=B
A<B
A<=B
A>B
A>=B
!!! = ni prireditveni operator, <= je lahko tudi prireditveni operator !!!
## p39
Operatorji
Logični operatorji:
F<= not A;
F<= A and B;
F<= A nand B;
F<= A or B;
F<= A nor B;
F<= A xor B;
F<= A nxor B;
## p40
Operatorji
Združevanje signalov:
C <= A&B
!!! & ni logični operator AND !!!
Razdruževanje signalov:
A(7 downto 0) <= C(15 downto 8);
B(7 downto 0) <= C(7 downto 0);
## p41
primer_vezja
Model vezja v VHDL:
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
## p42
14. naloga
V vezju nastopata enobitna spremenljivka A in tribitna spremenljivka B. Kako
ju pravilno deklariramo v jeziku VHDL?
REŠITEV:
signal A: std_logic;
signal B: std_logic_vector(2 downto 0);
## p43
15. naloga
V jeziku VHDL sta podana vektorja A in B:
signal A,B: std_logic_vector (3 downto 0);
A<=“0011“;
B<=“0100“;
Katera vrednost je zapisana v vektorju C, če ga definiramo takole:
C <= A(2) & B(3 downto 1);
 REŠITEV
 C <= '0' & "010";
 C <= "0010";
## p44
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
## p45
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
## p46
Digitalne strukture
Digitalna tehnika
 4. Vaja
 Opis vezij z VHDL
## p47
4a) Enobitni primerjalnik (Vaja1a)
 VHDL:
 f<= x1 and not (x2);
4b) Dvobitni primerjalnik (Vaja1b)
 Izhajajte iz oblike MDNO, vpeljite nove spremenljivke:
 npr: f (x1,x2,x3) = x1x2 + x2x3 = w+y
 VHDL:
 signal w, y: std_logic;
 f<= w or y;
 w<= x1 and x2 ;
 y<= x2 and not (x3);
## p48
0
4c) Primerjalnik z multipleksorjem (Vaja2a)
 0
 Uporabite stavek when…else
 B0
 f
 0
 ime_spremenljivke<= vrednost1 when izraz1 else M
 1
 vrednost2 when izraz2 else
 0
 …
 1
 vrednost n;
 B0
 A1A0B1
4d) Dekodirnik 2-4 (Vaja2b)
 Y3
 Uporabite stavek with…select…when
 E
 Y2
 with ime_izbirnega_signala select
 ime_spremenljivke <= vrednost 1 when izbor 1, Dk
 A1
 vrednost 2 when izbor 2, Y1
 …
 A0
 vrednost n when others; Y0
## p49
EDA Playground (www.edaplayground.com)
• Brezplačno spletno orodje za opis in simulacijo digitalnih vezij v različnih
 strojnih jezikih (tudi VHDL).
• Vse naloge laboratorijske vaje imajo predpripravljene nastavitve za
 preverbo pravilnega delovanja kode. Dostop do posameznih nalog je
 omogočen preko povezav.
• Za zaganjanje simulacij je potrebna brezplačna registracija.
 Povezave do posameznih nalog:
 Naloga 4a: https://www.edaplayground.com/x/UeUr
 Naloga 4b: https://www.edaplayground.com/x/TZw5
 Naloga 4c: https://www.edaplayground.com/x/uTqG
 Naloga 4d: https://www.edaplayground.com/x/dM2T
## p50
EDA Playground – vnašanje vhdl kode
 2. Poženite simulacijo
 1. Vnesite kodo posamezne naloge
## p51
EDA Playground - simulacija
3. Preverite pravilnost delovanja vaše kode
4. Potek simulacije skopiraje (print screen) in prilepite v poročilo
## p52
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
## p53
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
## p54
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
## p55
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
 ˝00˝ when others; Y1
 A
end P4;
## p56
16. Naloga
Delovanje digitalnega vezja je opisano z naslednjo kodo VHDL:
signal A,X,Y: std_logic_vector (1 downto 0);
A <= X(0) & Y(1);
with A select
 F <= ˝000˝ when ˝00˝,
 REŠITEV
 ˝101˝ when ˝01˝, A <= X(0) & Y(1);
 A <= '1' & '1';
 ˝100˝ when ˝10˝,
 A <= "11";
 ˝110˝ when others;
 F <= "110";
Kakšna je vrednost F pri X =¨01¨ in Y =¨10¨?
