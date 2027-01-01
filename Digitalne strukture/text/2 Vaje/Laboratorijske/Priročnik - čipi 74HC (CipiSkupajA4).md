## p1
UNIVERZA V LJUBLJANI
 FAKULTETA ZA ELEKTROTEHNIKO
 DIGITALNE STRUKTURE
 DIGITALNA TEHNIKA
 PRIROČNIK ZA LABORATORIJSKE VAJE
 KAZALO: stran:
 1. Simboli in pravilnostna tabela za osnovne funkcije ………………………1
 2. 74HC00………………………………………………………………………..3
 3. 74HC02………………………………………………………………………..4
 4. 74HC04 ……………………………………………………………………….5
 5. 74HC08………………………………………………………………………..6
 6. 74HC10 ……………………………………………………………………….7
 7. 74HC20 …………….……… …………………………………………………8
 8. 74HC27 …………….…………………………………………………………9
 9. 74HC32 …………….………………………………………………………10
10. 74HC73 ……………………………………………………………………11
11. 74HC74 .. ……………………………………………………………………13
12. 74HC86 ……………………………………………………………………..16
13. 74HC139 …………………………………………………………………….18
14. 74HC151 ……………………………………………………………………20
15. 74HC153 …………………………………………………………………...22
16. 74HC390 …………………………………………………………………….24
 ŠTUDIJSKO LETO: 2020/2021
 I
## p2
## p3
Simboli in pravilnostna tabela za osnovne funkcije
 Simbol IEC Simbol MIL
 &
 X1 Y
 X1 Y
IN (AND) X2
 X2
 ≥1
 X1
 X1 Y Y
ALI (OR) X2
 X2
 Y X Y
 X 1
NE (NOT)
 &
 X1
 Y Y
 X1
NEIN (NAND) X2
 X2
 ≥1
 X1
 X1 Y Y
 X2
NEALI (NOR)
 X2
 =1
 X1
 X1 Y Y
IZKLJUČNI (XOR)
 X2
ALI X2
 =
 X1
 Y Y
EKVIVALENCA (XNOR) X1
 X2
 X2
X1 X2 AND OR NAND NOR XOR XNOR
0 0 0 0 1 1 0 1
0 1 0 1 1 0 1 0
1 0 0 1 1 0 1 0
1 1 1 1 0 0 0 1
 1
## p4
2
## p5
3
## p6
4
## p7
5
## p8
Philips Semiconductors Product speciﬁcation
 Quad 2-input AND gate 74HC08; 74HCT08
 handbook, halfpage 1A VCC
 1 14
handbook, halfpage
 1A 1 14 1B 2 13 4B
 VCC
 1B 2 134B
 1Y 3 12 4A
 1Y 3 124A
 2A 4 GND(1) 11 4Y
 2A 4 08 114Y
 2B 5 103B 2B 5 10 3B
 2Y 6 9 3A
 2Y 6 9 3A
 GND 7 8 3Y
 7 8
 MNA220 GND 3Y
 Top view MCE183
 (1) The die substrate is attached to this pad using conductive die
 attach material. It can not be used as a supply pin or input.
 Fig.1 Pin configuration DIP14, SO14 and
 (T)SSOP14. Fig.2 Pin configuration DHVQFN14.
 handbook, halfpage 1
 &
 3
 2
handbook, halfpage
 1 1A
 1Y 3
 2 1B
 4
 &
 4 2A 6
 2Y 6 5
 5 2B
 9 3A
 3Y 8
 9
 10 3B &
 8
 12 4A 10
 4Y 11
 13 4B
 12
 MNA222 &
 11
 13
 MNA223
 Fig.3 Logic symbol. Fig.4 IEC logic symbol.
2003 Jul 25 4
6
## p9
7
## p10
Philips Semiconductors Product speciﬁcation
 Dual 4-input NAND gate 74HC/HCT20
PIN DESCRIPTION
PIN NO. SYMBOL NAME AND FUNCTION
1, 9 1A, 2A data inputs
2, 10 1B, 2B data inputs
3, 11 n.c. not connected
4, 12 1C, 2C data inputs
5, 13 1D, 2D data inputs
6, 8 1Y, 2Y data outputs
7 GND ground (0 V)
14 VCC positive supply voltage
 Fig.1 Pin configuration. Fig.2 Logic symbol. Fig.3 IEC logic symbol.
December 1990 3
8
## p11
Philips Semiconductors Product speciﬁcation
 Triple 3-input NOR gate 74HC/HCT27
PIN DESCRIPTION
PIN NO. SYMBOL NAME AND FUNCTION
1, 3, 9 1A to 3A data inputs
2, 4, 10 1B to 3B data inputs
13, 5, 11 1C to 3C data inputs
7 GND ground (0 V)
12, 6, 8 1Y to 3Y data outputs
14 VCC positive supply voltage
 Fig.1 Pin configuration. Fig.2 Logic symbol. Fig.3 IEC logic symbol.
 FUNCTION TABLE
 INPUTS OUTPUT
 nA nB nC nY
 L L L H
 X X H L
 X H X L
 H X X L
 Notes
 1. H = HIGH voltage level
 L = LOW voltage level
 X = don’t care
 Fig.4 Functional diagram. Fig.5 Logic diagram (one gate).
December 1990 3
 9
## p12
Philips Semiconductors Product speciﬁcation
 Quad 2-input OR gate 74HC/HCT32
PIN DESCRIPTION
 PIN NO. SYMBOL NAME AND FUNCTION
1, 4, 9, 12 1A to 4A data inputs
2, 5, 10, 13 1B to 4B data inputs
3, 6, 8, 11 1Y to 4Y data outputs
7 GND ground (0 V)
14 VCC positive supply voltage
 Fig.1 Pin configuration. Fig.2 Logic symbol. Fig.3 IEC logic symbol.
December 1990 3
10
## p13
Philips Semiconductors Product speciﬁcation
 Dual JK ﬂip-ﬂop with reset; negative-edge trigger 74HC/HCT73
PIN DESCRIPTION
PIN NO. SYMBOL NAME AND FUNCTION
1, 5 1CP, 2CP clock input (HIGH-to-LOW, edge-triggered)
2, 6 1R, 2R asynchronous reset inputs (active LOW)
4 VCC positive supply voltage
11 GND ground (0 V)
12, 9 1Q, 2Q true ﬂip-ﬂop outputs
13, 8 1Q, 2Q complement ﬂip-ﬂop outputs
14, 7, 3, 10 1J, 2J, 1K, 2K synchronous inputs; ﬂip-ﬂops 1 and 2
 Fig.1 Pin configuration. Fig.2 Logic symbol. Fig.3 IEC logic symbol.
December 1990 3
 11
## p14
Philips Semiconductors Product speciﬁcation
 Dual JK ﬂip-ﬂop with reset; negative-edge trigger 74HC/HCT73
 FUNCTION TABLE
 INPUTS OUTPUTS
 OPERATING
 MODE
 nR nCP J K Q Q
 asynchronous reset L X X X L H
 toggle H ↓ h h q q
 load “0” (reset) H ↓ l h L H
 load “1” (set) H ↓ h l H L
 hold “no change” H ↓ l l q q
 Notes
 1. H = HIGH voltage level
 h = HIGH voltage level one set-up time prior to the HIGH-to-LOW CP
 transition
 L = LOW voltage level
 I = LOW voltage level one set-up time prior to the HIGH-to-LOW CP
 transition
 q = lower case letters indicate the state of the referenced output one
 set-up time prior to the HIGH-to-LOW CP transition
 X = don’t care
 ↓ = HIGH-to-LOW CP transition
 Fig.4 Functional diagram.
 Fig.5 Logic diagram (one flip-flop).
December 1990 4
12
## p15
Philips Semiconductors Product speciﬁcation
 Dual D-type ﬂip-ﬂop with set and reset;
 74HC74; 74HCT74
 positive-edge trigger
FUNCTION TABLES
Table 1See note 1
 INPUT OUTPUT
 SD RD CP D Q Q
 L H X X H L
 H L X X L H
 L L X X H H
Table 2See note 1
 INPUT OUTPUT
 SD RD CP D Qn+1 Qn+1
 H H ↑ L L H
 H H ↑ H H L
Note
1.H = HIGH voltage level;
 L = LOW voltage level;
 X = don’t care;
 ↑= LOW-to-HIGH CP transition;
 Qn+1 = state after the next LOW-to-HIGH CP transition.
ORDERING INFORMATION
 PACKAGE
TYPE NUMBER
 TEMPERATURE
 PINS PACKAGE MATERIAL CODE
 RANGE
74HC74N −40 to +125 °C 14 DIP14 plastic SOT27-1
74HCT74N −40 to +125 °C 14 DIP14 plastic SOT27-1
74HC74D −40 to +125 °C 14 SO14 plastic SOT108-1
74HCT74D −40 to +125 °C 14 SO14 plastic SOT108-1
74HC74DB −40 to +125 °C 14 SSOP14 plastic SOT337-1
74HCT74DB −40 to +125 °C 14 SSOP14 plastic SOT337-1
74HC74PW −40 to +125 °C 14 TSSOP14 plastic SOT402-1
74HCT74PW −40 to +125 °C 14 TSSOP14 plastic SOT402-1
74HC74BQ −40 to +125 °C 14 DHVQFN14 plastic SOT762-1
74HCT74BQ −40 to +125 °C 14 DHVQFN14 plastic SOT762-1
2003 Jul 10 3
 13
## p16
Philips Semiconductors Product speciﬁcation
 Dual D-type ﬂip-ﬂop with set and reset;
 74HC74; 74HCT74
 positive-edge trigger
PINNING
 PIN SYMBOL DESCRIPTION
 1 1RD asynchronous reset-direct input (active LOW)
 2 1D data input
 3 1CP clock input (LOW-to-HIGH, edge-triggered)
 4 1SD asynchronous set-direct input (active LOW)
 5 1Q true ﬂip-ﬂop output
 6 1Q complement ﬂip-ﬂop output
 7 GND ground (0 V)
 8 2Q complement ﬂip-ﬂop output
 9 2Q true ﬂip-ﬂop output
 10 2SD asynchronous set-direct input (active LOW)
 11 2CP clock input (LOW-to-HIGH, edge-triggered)
 12 2D data input
 13 2RD asynchronous reset-direct input (active LOW)
 14 VCC positive supply voltage
 handbook, halfpage 1RD VCC
handbook, halfpage 1 14
 1RD 1 14
 VCC
 1D 2 13 2RD
 1D 2 13 2RD
 1CP 3 12 2D
 1CP 3 12 2D
 1SD 4 74 11 2CP 1SD 4 11 2CP
 GND(1)
 1Q 5 10 2SD
 1Q 5 10 2SD
 1Q 6 9 2Q
 1Q 6 9 2Q
 GND 7 8 2Q
 7 8
 MNA417
 GND 2Q
 Top view MNB038
 (1) The die substrate is attached to this pad using conductive die
 attach material. It can not be used as a supply pin or input.
 Fig.1 Pin configuration DIP14, SO14 and
 (T)SSOP14. Fig.2 Pin configuration DHVQFN14.
2003 Jul 10 4
14
## p17
Philips Semiconductors Product speciﬁcation
 Dual D-type ﬂip-ﬂop with set and reset;
 74HC74; 74HCT74
 positive-edge trigger
handbook, halfpage 4 10 handbook, halfpage4
 S 5
 1SD 2SD 3
 C1
 2
 SD 1D 6
 2 1Q 5 1
 1D D Q R
 12 2D 2Q 9
 3 1CP
 CP
 11 2CP 10
 FF
 1Q 6 S 9
 Q 11
 2Q 8 C1
 RD 12
 1D 8
 1RD 2RD 13
 R
 1 13 MNA418
 MNA419
 Fig.3 Logic symbol. Fig.4 IEC logic symbol.
handbook, halfpage
 1SD
 4
 SD
 1D
 2 D Q 1Q 5
 1CP
 3 CP
 FF
 1Q
 Q 6
 RD
 1 1RD
 2SD
 10
 SD
 2D
 12 D Q 2Q 9
 2CP
 11 CP
 FF
 2Q
 Q 8
 RD
 13 2RD MNA420
 Fig.5 Functional diagram.
2003 Jul 10 5
 15
## p18
Philips Semiconductors Product speciﬁcation
 Quad 2-input EXCLUSIVE-OR gate 74HC/HCT86
PIN DESCRIPTION
PIN NO. SYMBOL NAME AND FUNCTION
1, 4, 9, 12 1A to 4A data inputs
2, 5, 10, 13 1B to 4B data inputs
3, 6, 8, 11 1Y to 4Y data outputs
7 GND ground (0 V)
14 VCC positive supply voltage
 Fig.1 Pin configuration. Fig.2 Logic symbol. Fig.3 IEC logic symbol.
December 1990 3
16
## p19
Philips Semiconductors Product speciﬁcation
 Quad 2-input EXCLUSIVE-OR gate 74HC/HCT86
 Fig.4 Functional diagram. Fig.5 Logic diagram (one gate).
FUNCTION TABLE
 INPUTS OUTPUTS
 nA nB nY
 L L L
 L H H
 H L H
 H H L
Notes
1.H = HIGH voltage level
 L = LOW voltage level
December 1990 4
 17
## p20
Philips Semiconductors Product speciﬁcation
 Dual 2-to-4 line decoder/demultiplexer 74HC/HCT139
PIN DESCRIPTION
PIN NO. SYMBOL NAME AND FUNCTION
1, 15 1E, 2E enable inputs (active LOW)
2, 3 1A0, 1A1 address inputs
4, 5, 6, 7 1Y0 to 1Y3 outputs (active LOW)
8 GND ground (0 V)
12, 11, 10, 9 2Y0 to 2Y3 outputs (active LOW)
14, 13 2A0, 2A1 address inputs
16 VCC positive supply voltage
 Fig.1 Pin configuration. Fig.2 Logic symbol.
 (a) (b)
 Fig.3 IEC logic symbol.
September 1993 3
18
## p21
Philips Semiconductors Product speciﬁcation
 Dual 2-to-4 line decoder/demultiplexer 74HC/HCT139
 Fig.4 Functional diagram.
FUNCTION TABLE
 INPUTS OUTPUTS
 nE nA0 nA1 nY0 nY1 nY2 nY3
H X X H H H H
L L L L H H H
L H L H L H H
L L H H H L H
L H H H H H L
Notes
1.H = HIGH voltage level
 L = LOW voltage level
 X = don’t care
 Fig.5 Logic diagram (one decoder/demultiplexer).
September 1993 4
 19
## p22
Philips Semiconductors Product speciﬁcation
 8-input multiplexer 74HC/HCT151
PIN DESCRIPTION
PIN NO. SYMBOL NAME AND FUNCTION
4, 3, 2, 1, 15, 14, 13, 12 I0 to I7 multiplexer inputs
5 Y multiplexer output
6 Y complementary multiplexer output
7 E enable input (active LOW)
8 GND ground (0 V)
11, 10, 9 S0, S1, S2 select inputs
16 VCC positive supply voltage
 Fig.1 Pin configuration. Fig.2 Logic symbol.
 Fig.3 IEC logic symbol.
December 1990 3
20
## p23
Philips Semiconductors Product speciﬁcation
 8-input multiplexer 74HC/HCT151
FUNCTION TABLE
 INPUTS OUTPUTS
 E S2 S1 S0 I0 I1 I2 I3 I4 I5 I6 I7 Y Y
 H X X X X X X X X X X X H L
 L L L L L X X X X X X X H L
 L L L L H X X X X X X X L H
 L L L H X L X X X X X X H L
 L L L H X H X X X X X X L H
 L L H L X X L X X X X X H L
 L L H L X X H X X X X X L H
 L L H H X X X L X X X X H L
 L L H H X X X H X X X X L H
 L H L L X X X X L X X X H L
 L H L L X X X X H X X X L H
 L H L H X X X X X L X X H L
 L H L H X X X X X H X X L H
 L H H L X X X X X X L X H L
 L H H L X X X X X X H X L H
 L H H H X X X X X X X L H L
 L H H H X X X X X X X H L H
Notes
1. H = HIGH voltage level
 L = LOW voltage level
 X = don’t care.
 Fig.4 Functional diagram. Fig.5 Logic diagram.
December 1990 4
 21
## p24
Philips Semiconductors Product speciﬁcation
 Dual 4-input multiplexer 74HC/HCT153
PIN DESCRIPTION
PIN NO. SYMBOL NAME AND FUNCTION
1, 15 1E, 2E output enable inputs (active LOW)
14, 2 S0, S1 common data select inputs
6, 5, 4, 3 1I0 to 1I3 data inputs from source 1
7 1Y multiplexer output from source 1
8 GND ground (0 V)
9 2Y multiplexer output from source 2
10, 11, 12, 13 2I0 to 2I3 data inputs from source 2
16 VCC positive supply voltage
 Fig.1 Pin configuration. Fig.2 Logic symbol.
 Fig.3 IEC logic symbol. Fig.4 Functional diagram.
December 1990 3
22
## p25
Philips Semiconductors Product speciﬁcation
 Dual 4-input multiplexer 74HC/HCT153
FUNCTION TABLE
 SELECT OUTPUT
 DATA INPUTS OUTPUT
 INPUTS ENABLE
 S0 S1 nI0 nI1 nI2 nI3 nE nY
 X X X X X X H L
 L L L X X X L L
 L L H X X X L H
 H L X L X X L L
 H L X H X X L H
 L H X X L X L L
 L H X X H X L H
 H H X X X L L L
 H H X X X H L H
Note
1.H = HIGH voltage level
 L = LOW voltage level
 X = don’t care
 Fig.5 Logic diagram.
December 1990 4
 23
## p26
SN54390, SN54LS390, SN54393, SN54LS393
 SN74390, SN74LS390, SN74393, SN74LS393
 DUAL 4-BIT DECADE AND BINARY COUNTERS
 SDLS107 – OCTOBER 1976 – REVISED MARCH 1988
PRODUCTION DATA information is current as of publication date. Copyright © 1988, Texas Instruments Incorporated
Products conform to specifications per the terms of Texas Instruments
standard warranty. Production processing does not necessarily include
testing of all parameters.
 POST OFFICE BOX 655303 • DALLAS, TEXAS 75265 1
24
## p27
SN54390, SN54LS390, SN54393, SN54LS393
SN74390, SN74LS390, SN74393, SN74LS393
DUAL 4-BIT DECADE AND BINARY COUNTERS
SDLS107 – OCTOBER 1976 – REVISED MARCH 1988
2 POST OFFICE BOX 655303 • DALLAS, TEXAS 75265
 25
