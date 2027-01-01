## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 8. aprila 2002
 −27 −19
 1. Proton z maso 1,67.10 kg in nabojem 1,60.10 C se v homogenem magnetnem polju gostote
 B =ex0,5 T giblje po spirali (heliksu). V določenem trenutku ima proton hitrost
 6
 v = (ex2+ey3+ez4).10 m/s. Izračunajte radij in korak spirale!
 2
 2. Trdomagnetno toroidno jedro s presekom S =10 cm in srednjim polmerom a =10 cm ter zračno
 režo δ= 2 mmje predhodno namagneteno (trajni magnet). V reži med poloma izmerimo gostoto
 B = 0,8 T. Kolikšna je srednja magnetizacija M v jedru?
 3. Ob ravnem tokovodniku, ki vodi tok
 -1
 i(t)/A =1000cos(4000 s t), se nahaja 50 cm
 pravokotna zanka z uporom upornosti
 R =1 Ω. Koliko toplote se sprosti na 20 m
 uporu v eni uri, če je pojav samoindukcije 50 cm
 zanemarljiv?
 i
 4. Žagasti napetosti izračunajte efektivno vrednost! 10 V
 0 5 10 15 20 t/ms
 5. Določite največjo delovno moč, ki jo more prejemati
 spremenljiv upor!
 400 Veff. X =
 C 40 Ω
 R
 50 Hz Pmax.=?
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
1 Ω
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 8. april 2002
Rešitve
1. Gibanje delca je sestavjeno iz enakomernega premočrtnega gibanja v smeri polja s hitrostjo
 6
 2.10 m/s(na to komponento hitrosti mag. polje nima vpliva) in enakomernega kroženja z obodno
 2 2 6 6
 hitrostjo 3 +4 .10 m/s =5.10 m/s (ki ga mag. polje vzdržuje s stalno centripetalno silo). Obe
 hitrosti se ohranjata! Radij kroženja sledi iz formule: radij je masa ä obodna hitrost, deljeno z
 −27 6 −19
 naboj ä gostota polja. To da (1,67.10 kg. 5.10 m/s):(1,60.10 C. 0,5 T) =104,4 mm. Obhodni
 6 6
 čas je 2π.0,1044 m / 5.10 m/s=131 ns, korak spirale pa je 2.10 m/s . 131 ns = 262 mm.
2. Pri trajnem magnetu je sklenjen krivuljni integral magnetne poljske jakosti vzdolž magneta in reže
 2πa B
 enak nič. Sledi: (B/µ0 −M)(2πa−δ)+(B/µ0)δ=0 ⇒ M = . ≅ 639 kA/m.
 2πa−δ µ0
3. Inducirana napetost je negativni časovni odvod fluksa ravnega tokovodnika v pravokotni zanki:
 d µ020 m -1 100 cm -1
 uind. = − 1000 A cos(4000 s t) ln = 11,09 V sin(4000 s t). Napetost je
  
 dt  2π 50 cm 
 harmonična z efektivno vrednostjo 11,09 V / 2 = 7,84 Veff.. Ker je pojav samoindukcije
 zanemarljiv, je tok v zanki določen le s to napetostjo, sproščena toplota na uporu upornosti 1Ω v
 2
 (7,84 Veff.)
 eni uri pa je enaka 3600 s ≅ 221,4 kJ.
 1 Ω
 10 V
4. V času ene periode, T =5 ms,zapišemo trenutno napetost s funkcijo u(t*)= . t*, kjer
 T
 pomeni t* čas, ki ga štejemo od začetka naraščanja trenutne napetosti. Njena efektivna vrednost
 2 2
 1 T 10 V 1 T 10 V T 10 V
 2
 je Ueff. = u (t*)dt * = . . (t*) dt* = . = = 5,77 V.
 ∫ 0 ∫ 0
 T T T T 3 3
5. Delovna moč na realnem bremenu je največja, ko je R = Z not., kjer je Znot. notranja impedanca
 aktivnega dvopola z gledišča sponk odstranjenega bremena. Sledi: R = − jXC = 40 Ω. Efektivni
 400 V 10
 tok v zanki je Ieff.= = A. Maksimalna delovna moč je tako:
 40− j40 Ω 2
 10 2
 Pmax. = 40 Ω . ( A) = 2 kW.
 2
