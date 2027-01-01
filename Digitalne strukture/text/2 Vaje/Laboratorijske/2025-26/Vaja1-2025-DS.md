## p1
Digitalne strukture
 1. Vaja
Logična vrata: primerjalnik in seštevalnik/odštevalnik
## p2
1. Vaja: Logična vrata
a)Enobitni primerjalnik
b)Dvobitni primerjalnik
c)Enobitni polovični seštevalnik/odštevalnik
d)Enobitni polni seštevalnik/odštevalnik
## p3
Možne napake in rešitve
a)Čip se greje => Ugasni napajanje!!! ali je napajanje pravilno povezano,
 so izhodi povezani skupaj, ali čip deluje pravilno
b)Izhod je nedefiniran oziroma nobena LED ne sveti => so izhodi ali
 napajanje pravilno povezani
c)Izhod doseže le en nivo drugega ne oziroma LED sveti v enem stanju v
 drugem ne => ali je napajanje pravilno povezano
d)Izhod je v nekaterih primerih nedefiniran oziroma v nekaterih primerih
 nobena LED ne sveti => ali so izhodi povezani skupaj
e)Izhod niha med stanjima oziroma obe LED svetita => ali so vsi vhodi
 povezani/definirani
f)Na izhodu dobimo napačno vrednost =>
## p4
Iskanje napak v vezjih (NAND)
 f
 x1 x2 x3
 Od izhoda proti vhodom
 0 0 0 0
 0 0 1 0
1 1
 x1 &
 0 1 0 1
 1
 x2
0
 1 0 1 1 1
 &
 f
 1 0 0 1
1 1 0
 x3 &
 Napaka: namesto 0
 1 0 1 0 (1)
 dobimo 1
 1 1 0 1
 V tej veji
 1 1 1 0
 je napaka
 NAND Na izhodu NAND lahko dobimo 1, kadar je vsaj
 f
 x1 x2
 eden od vhodov v ta vrata 0. Ta vhod je napačen.
 0 0 1
 0 1 1
 1 0 1
 1 1 0
## p5
Iskanje napak v vezjih (NAND)
 f
 x1 x2 x3
 Od izhoda proti vhodom
 0 0 0 0
 0 0 1 0
0 1
 x1 &
 Napaka: namesto 1
 0 1 0 1 (0)
 1 dobimo 0
 x2
1
 0 0 1 1 1
 &
 f
 1 0 0 1
0 1 1
 x3 &
 1 0 1 0
 1 1 0 1
 V tej veji
 1 1 1 0
 je napaka
 NAND Na izhodu NAND dobimo 0, kadar so vsi vhodi v ta vrata 1.
 f
 x1 x2
 Izračunamo kateri vhod mora biti 0 in ta je napačen.
 0 0 1
 0 1 1
 1 0 1 = =
 1 1 0
## p6
Iskanje napak v vezjih (NOR)
 f
 x1 x2 x3
 Od izhoda proti vhodom
 0 0 0 0
 0 0 1 0
0
 x1 ≥1
 Napaka: namesto 1
 0 1 0 1 (0)
 1 dobimo 0
 x2
1
 0 0 1 1 1
 ≥1
 f
 1 0 0 1
0 1
 x3 0
 ≥1
 1 0 1 0
 V tej veji
 1
 1 1 0 1
 je napaka
 1 1 1 0
 NOR Na izhodu NOR lahko dobimo 0, kadar je vsaj
 f
 x1 x2
 eden od vhodov v ta vrata 1. Ta vhod je napačen.
 0 0 1
 0 1 0
 1 0 0
 1 1 0
## p7
Iskanje napak v vezjih (NOR)
 f
 x1 x2 x3
 Od izhoda proti vhodom
 0 0 0 0
 0 0 1 0
1
 x1 ≥1
 0 1 0 1
 0
 x2
0
 1 0 1 1 1
 ≥1
 f
 1 0 0 1
1 1
 x3 0
 ≥1 Napaka: namesto 0
 1 0 1 0 (1)
 dobimo 1
 1
 1 1 0 1
 V tej veji 1 1 1 0
 je napaka
 NOR Na izhodu NOR dobimo 1, kadar so vsi vhodi v ta vrata 0.
 f
 x1 x2
 Izračunamo kateri vhod mora biti 1 in ta je napačen.
 0 0 1
 0 1 0
 1 0 0
 1 1 0
 = =
## p8
Poročilo
 Naslov vaje
 Analitična rešitev
  Tabela, enačba
  PKNO, PDNO
  MKNO, MDNO
  K ali V-diagram
 Simbolni diagram
 Vezalni načrt (npr. Eagle)
