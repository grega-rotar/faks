## p1
Navodila za uporabo programa Xilinx Vivado
Zaženite program Vivado 2018.2 s klikom na ikono na namizju. S klikom na
Create Project odprite nov projekt. Kliknite Next. Projekt poimenujte (Pri vseh imenih
uporabljajte zgolj angleške črke in arabska števila ter ime vedno začnite z angleško
črko) in določite njegovo lokacijo (C:\Vaje). Kliknite Next. Izberite RTL Project.
Kliknite Next.
Kot ciljni in simulacijski jezik izberite VHDL. S klikom na Create File ustvarite novo
VHDL datoteko. Datoteko poimenujte. Kliknite OK. Kliknite Next.
## p2
S klikom na Create File ustvarite novo Constraint datoteko. Datoteko poimenujte.
Kliknite OK. Kliknite Next.
Označite katero FPGA integrirano vezje (xc7a35tcpg236-1) se nahaja na vašem
razvojnem tiskanem vezju. Kliknite Next.
## p3
Potrdite izbiro s klikom na Finish:
Poimenujte in določite vhode in izhode vezja, Port Name, Direction, Bus, MSB in
LSB. Kliknite OK.
## p4
Odpre se razvojno okolje Vivado. Kliknite na vašo VHDL datoteko. Odpre se okno,
kjer boste vpisovali VHDL kodo. Napisana je že predloga. Tekst, obarvan s sivo,
predstavlja komentarje in ga po želji lahko pobrišete ali dopišete. V VHDL datoteko je
vključena že knjižnica/Library, ki definira logične nivoje. Definiran je že
vmesnik/Entity z imenom vezja in vhodi/izhodi. Zapisan je že tudi stavek
Architecture znotraj katerega vpišite VHDL kodo, ki opisuje delovanje vašega vezja.
Koda/Syntax se bo preverila vsakič, ko kliknete Save File. Če koda vsebuje kritične
napake/critical warnings, se bodo le te zapisale v sporočila/Messages. Ko je koda
zapisana pravilno, med sporočili ni kritičnih napak.
## p5
Shemo vezja za poročilo odprete s klikom na Schematic v navigatorju/Flow
Navigator pod RTL Analysis - Open Elaborated Design. Kliknite OK.
Po izoblikovani zasnovi/Elaborated Design izberite I/O Planning postavitev/Layout.
Odpre se zavihek I/O Ports, kjer izberete vhodne in izhodne priključke na plošči
BASYS3 (stikala in LED), ki bodo ustrezali vhodnim/izhodnim spremenljivkam v
vašem vezju. Vrednosti so napisane na plošči, v oklepajih pod posameznimi stikali
(V17,V16,W16,W17,W15,V15,W14,W13,V2,T3,T2,R3,W2,U1,T1,R2) oziroma LED
diodami (U16,E19,U19,V19,W18,U15,U14,V14,V13,V3,W3,U3,P3,N3,P1,L1). Vsem
vhodom in izhodom določite tudi 3,3 voltni I/O standard (LVCMOS33).
## p6
Sedaj je potrebno VHDL kodo pretvoriti v programirljivo datoteko/Bitstream. V
navigatorju kliknite na Generate Bitstream. Kliknite Save, OK, in Yes. Programsko
okolje bo nekaj minut sintetiziralo vašo kodo, jo implementiralo in generiralo
programirljivo datoteko, kar bo razvidno v programskem okolju desno zgoraj.
Počakajte, da program zapiše Bitstream. Nato za Open Implemented Design
kliknite Cancel.
Vključite razvojno ploščo BASYS3. Kliknite Open Target in izberite Open New
Target. Kliknite Next. Nato izberite Local server in kliknite Next. Izberite JTAG
Clock Frequency 15 MHz in kliknite Next. Kliknite Finish.
Sedaj kliknite še Program Device in izberite vaš FPGA (xc7a35t). Kliknite Program
in preizkusite delovanje vezja.
