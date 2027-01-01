## p1
Digitalne strukture
 7. Vaja
Realizacija sinhronskih sekvenčnih vezij s
 programirljivim vezjem FPGA
## p2
Imena v programu in datotekah
a)Ime naj se vedno začne z angleško črko
b)Uporabljajte zgolj angleške črke in arabska števila
## p3
Vaja 7a in b
 NIVOJI MODELIRANJA
 Tranzistorji
 Logična vrata
 Nivo registrov
 Grafični modeli
 Obnašanje vezja
 Sistemski modeli
 VHDL koda
## p4
Vaja 7c in d
 NIVOJI MODELIRANJA
 Tranzistorji
 Logična vrata
 Nivo registrov
 Grafični modeli
 Obnašanje vezja
 Sistemski modeli
 Aldec, Active-HDL 15
## p5
Naloge
7a: Z jezikom VHDL zapišite delovanje sinhronskega števca po modulu 5.
 x
 Q2
Uporabite stavka process in if… then…else
 +1/-1 0, 1, 2,…
 Q1
 CLK
process (spremenljivke) if izraz 1 then
 stavki; Q0
begin
: elsif izraz 2 then
sekvenčni stavki; stavki;
: : Ukaz za proženje števca ob uri:
end process; else izraz n;
 if (clk'event and clk='1') then
 end if;
 stavki;
 end if;
## p6
FPGA – Field Programmable Gate Array
## p7
Naloge
7a: Z jezikom VHDL zapišite delovanje sinhronskega števca po modulu 5.
 x
 Q2
 +1/-1 0, 1, 2,…
 Q1
 CLK
 Q0
 set_property CLOCK_DEDICATED_ROUTE FALSE [get_nets clk_IBUF]
## p8
Naloge
7b: Zapišite VHDL kodo za vezje, ki bo frekvenco CLK na plošči Xilinx
 zmanjšalo iz 100 MHz na 1 Hz.
 100 MHz 1 Hz
 delilnik
 W5
 frekvence
7c: Zgradite sinhronsko sekvenčno vezje, ki bo vklapljalo smernike pri
 avtomobilu.
7d: Zgradite vezje, ki bo simuliralo delovanje semaforja.
## p9
Xilinx Vivado-predloga (C:\Vaje; Vaja7c in Vaja7d)
Project name (Vaja7b): \srcs\sources\delilnik.vhd
Active-HDL (Vaja7c): \compile\utripanje.vhd
Active-HDL (Vaja7d): \compile\semafor.vhd
## p10
VHDL Diagram stanj
 koda (Active-HDL)
 Vaja7c Vaja7d
 CLKIN delilnik utripanje CLKIN delilnik semafor
 rdeca
 leva
(100 MHz) (100 MHz)
 Leva Rdeca
 1 Hz 1 Hz
 CLKIN CLK CLKIN
 CLK CLK CLK
 rumena
 L, D, E D Rumena
 L, D, E desna D
 Desna zelena
 RESET RESET Zelena
 RESET RESET
 Vhodi: CLKIN, RESET, L, D, E Vhodi: CLKIN, RESET, D
 Izhodi: leva, desna Izhodi: rdeca, rumena, zelena
 Project name: Vaja7b VHDL Source name: delilnik
 Active-HDL (Vaja7c): utripanje
 Active-HDL (Vaja7d): semafor
## p11
Active-HDL
 Ko končamo z
 risanjem diagrama
 stanj, ga pretvorimo
 v VHDL kodo.
## p12
Active-HDL – Definiranje stanj
 State/Stanje
## p13
Active-HDL – Definiranje prehodov
 Transition/Prehodi
## p14
Active-HDL – Definiranje pogoja za prehod
 Condition/Pogoj za prehod
## p15
Active-HDL – Definiranje izhodov
 State action/Stanje izhoda
## p16
Xilinx Vivado-predloga (C:\Vaje; Vaja7c in Vaja7d)
 Vaja7c
 Delilnik.vhd
 Utripanje.vhd
 Vaja7d
 Delilnik.vhd
 Semafor.vhd
## p17
Za to vajo ni potrebno izdelati poročila.
