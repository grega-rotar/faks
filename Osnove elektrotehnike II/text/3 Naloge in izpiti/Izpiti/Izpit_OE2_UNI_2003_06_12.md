## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 12. junij 2003
1. Vzporedni vodniki trifaznega daljnovoda so na stebrih razmešceni tako, da so eden do
 drugega oddaljeni 5 m. Skozi njih tecejo simetricni trifazni toki efektivnih vrednosti 800
 amperov. Izracunajte poprecno magnetno silo na enega od njih na dolžini 300 m!
 y
 T
2. Vzdolž polkrožnega žlebu polmera 15 cm tece tok 30 A.
 Izracunajte vektor gostote magnetnega pretoka v tocki T,
 ki se nahaja 30 cm nad žlebovim dnom! 0 x
 r0
 I
3. Na feritnem toroidu s srednjim obsegom 10 cm in presekom 2 cm2 sta namešceni dve
 navitji z N1 = 300 in N2 = 150 ovoji; faktor sklopa je 0,95; B-H karakteristiko ferita podaja
 enacba B = 0,003 ⋅ H T.m/A! Izracunajte efektivno vrednost inducirane napetosti med
 sponkama drugega navitja, ce tece skozi prvo navitje harmonicni tok amplitude 300 mA
 in frekvence 400 Hz!
4. Dva tokovna vira s tokoma i1 = 3 A . sin(300 s−1 t) in i2 = 4 A . cos(300 s−1 t) vežemo
 vzporedno v sestavljen vir. Na tako sestavljen vir prikljucimo kondenzator kapacitivnosti
 120 µF. Izracunajte poprecno elektricno energijo v polju kondenzatorja!
5. Na voljo imamo dva enaka kondenzatorja kapacitivnosti 150 µF in upor upornosti
 15 Ω. Na simetricen trifazni sistem napetosti 3 × 230 V / 400 V / 50 Hz jih prikljucimo v
 vezavi zvezda brez niclovoda. Kolikšna je delovna moc sestavljenega bremena?
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
y
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 12. junij 2003
 i1
Rešitve
 F13 F12
 x
1. Opazujmo silo na zgornji vodnik! Iz simetricnosti
 trifaznih tokov sledi, da je poprecna magnetna sila v
 horizontalni smeri enaka nic, zato zapišimo le vertikalno
 komponento: i3 i2
 µ0 i1 i2 l µ0i1i3l
 F1y = − cos(π /6) − cos(π /6) =
 2πr 2πr
 µ0 2
 = − l Imax cos(π /6)(cos(ωt)cos(ωt−2π /3)+cos(ωt)cos(ωt +2π /3))=
 2πr
 µ0 2
 = − l Imax cos(π /6)(cos(−2π /3)+cos (2ωt −2π /3)+cos (2π /3)+cos (2ωt +2π /3))=
 4πr
 µ0 2
 = − l Imax cos(π /6)(2cos (2π /3)+cos (2ωt −2π /3)+cos (2ωt +2π /3) ).
 4πr
 Poprecno silo v tej smeri lahko izracunamo kot:
 2π
 ω
 ω µ0l 2
 F1y = F1 ydt = − Imax cos(π /6 )cos (2π /3) 3.33N.
 ∫ B
 2π 0 2πr
 y
2. Žleb razdelimo na tokovne premice, ki vodijo tok
 dBx
 dI = ( I/ π)dϕ. Od simetrale žlebu enako oddaljeni
 tokovni premici povzrocata v tocki T polji enake
 absolutne vrednosti; horizontalni komponenti sta enaki,
 vertikalni pa nasprotni. Upoštevamo, da je središcni kot
 ϕ/2
 ϕ dvakrat vecji od obodnega kota. Zapišimo gostoto
 0 x
 magnetnega pretoka para tokovnih premic,
 r r0
 µ0dI µ0Idϕ µ0Idϕ
 dBx =2 cos(ϕ /2)= = 2 ,
 ϕ
 2πr 2 r  π (2r0)
 I
 π  
 cos(ϕ 2) dϕ
  
 in te delne prispevke integrirajmo (po polovicnem loku dI dI
 žlebu); dobimo:
 π / 2
 v µ0I µ0I
 v v v v
 B=ex dBx =ex 2 dϕ =ex ex20µT.
 ∫ ∫ B
 2π r0 0 4πr0
3. Inducirana napetost uind.2 je posledica spreminjanja magnetnega fluksa skozi ovoje
 drugega navitja:
 dφ2 kdφ1
 uind.2(t ) = −N2 = −N2 ,
 dt dt
 kjer je k = 0.95 faktor sklopa. Fluks φ1 doloca tok prvega navitja:
 i1 N1 B −3 V.s
 φ1 = B1 A= µ0 µrH 1A= µ 0µr A, µ0 µr = =3.10 .
 ls H A.m
 Po vstavitvi druge enacbe v prvo dobimo izraz za inducirano napetost:
 A d A
 uind.2(t ) = −µ 0µr N1 N 2k (I1,max cos(ωt +α)) =ωµ 0µrN 1N2 k I1,max sin(ωt +α).
 l s dt ls
## p3
Inducirana napetost je harmonicna funkcija; njena efektivna vrednost je:
 1 A
 U2,ef. = ωµ0 µr N1 N2 k I1,max 136,8V.
 B
 2 ls
4. Zapišimo toka virov v kompleksni obliki:
 π
 − j
 −1 −1 2
 i1 = 3A ⋅sin(300 s t)= 3A ⋅cos(300 s t−π /2) → I1 = 3 ⋅e A = − j3A,
 −1
 i2 = 4A ⋅cos(300 s t)→ I2 = 4A.
 Skupen tok je enak vsoti obeh tokov,
 I = I +I =(4− j3)A.
 1 2
 Zapišimo casovno odvisnost napetosti in energije na kondenzatorju:
 −1
 UC = I/ jωC = (−13.3− j17.7)V→uC( t) 22.1 ⋅cos(300 s t−2.21)V,
 B
 2
 W (t) =Cu (t)/2.
 Povprecna vrednost kvadrata kosinusne funkcije je enaka eni polovici, zato je:
 2
 W (t) = CUC / 4 15 mJ.
 B
5. Privzemimo, da na fazi A in B prikljucimo kondenzatorja, na fazo C pa upor. Dolocimo
 potencial zvezdišca:
 jωCUA + jωCUB +U C /R
 Vzv = (141+81)V
 B
 2j ωC+1/R
 Delovna moc je v uporu. Napetost na uporu je potencialna razlika napetosti faze C in
 potenciala zvezdišca. Iskana moc je:
 2
 UC −Vzv
 P = 5289W.
 B
 R
