## p1
Digitalne strukture
 4. Vaja
 Opis vezij z VHDL
## p2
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
## p3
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
 Y1
 vrednost 2 when izbor 2,
 …
 A0
 vrednost n when others; Y0
## p4
Imena v programu in datotekah
a)Ime naj se vedno začne z angleško črko
b)Uporabljajte zgolj angleške črke in arabska števila
## p5
Xilinx Vivado – Programiranje FPGA
## p6
Xilinx Vivado – Programiranje FPGA
## p7
Xilinx Vivado – Programiranje FPGA
## p8
Xilinx Vivado – Programiranje FPGA
## p9
Xilinx Vivado – Programiranje FPGA
## p10
Xilinx Vivado – Programiranje FPGA
## p11
Xilinx Vivado – Programiranje FPGA
## p12
Poročilo
VHDL koda za vsako nalogo
RTL shematika
