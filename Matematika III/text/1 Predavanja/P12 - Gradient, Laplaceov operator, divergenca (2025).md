## p1
Matematika III
 Univerza v Ljubljani
 3. Vektorska
 analiza
 Fakulteta za elektrotehniko Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 polja
Kratki povzetki predavanj (12)
 Matematika III
 Sˇtudijsko leto 2025/26
 1 / 16
## p2
Matematika III
Uporaba gradienta
 3. Vektorska
 c.) Potencialno vektorsko polje. analiza
 Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 Nekatera vektorska polja lahko zapiˇsemo kot polja
 gradient nekega sklalarnega polja. Takˇsna
 vektorska polja imenujemo potencialna ali
 konzervativna. Pripadajoˇce skalarno polje v tem
 primeru imenujemo potencial vektorskega polja.
 Torej:
 v(x, y, z) = grad f (x, y, z) .
 | {z } | {z }
 potencialno potencial
 vektorsko vektorskega
 polje polja v
 Opomba. Ni vsako vektorsko polje potencialno.
 2 / 16
## p3
Matematika III
Laplaceov operator
 3. Vektorska
 analiza
Definicija. Skalarni diferencialni operator delta ali Gradient skalarnega polja
 Laplaceov operator
Laplaceov operator, ki ga oznaˇcimo z ∆, slika s Divergenca vektorskega
 polja
predpisom
 ∆= ∂2
 ∂x2 + ∂∂y22 + ∂∂z22 .
Laplaceov operator skalarnemu polju f = f (x, y, z)
priredi skalarno polje
 ∆f = ∂2f
 ∂x2 + ∂y2f2 + ∂2zf2 .
To beremo kot delovanje operatorja delta na skalarnem
polju f .
 3 / 16
## p4
Matematika III
 3. Vektorska
 analiza
Opomba. Laplaceov operator lahko zapiˇsemo kot Gradient skalarnega polja
 Laplaceov operator
skalarni produkt dveh operatorjev nabla: Divergenca vektorskega
 polja
 ∆ = ∇ · ∇ = ∇2.
Definicija. Nablo ∇ (Hamiltonov operator) imenujemo
tudi osnovni diferencialni operator 1. reda. Delto ∆
(Laplaceov operator) imenujemo tudi osnovni
diferencialni operator 2. reda.
 4 / 16
## p5
Matematika III
 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 polja
Definicija. Diferencialno enaˇcbo ∆f = 0, torej
 fxx + fyy + fzz = 0,
imenujemo Laplaceova (parcialna) diferencialna enaˇcba.
 5 / 16
## p6
Matematika III
Divergenca vektorskega polja
 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
Definicija. Naj bo Divergenca vektorskega
 polja
 v(x, y, z) = (v1(x, y, z), v2(x, y, z), v3(x, y, z))
odvedljivo vektorsko polje (tj. koordinatne funkcije
v1, v2, v3 so odvedljive na vse tri spremenljivke).
Divergenca vektorskega polja v je skalarno polje, dano s
predpisom
 div v(x, y, z) = ∂v1
 ∂x + ∂∂vy2 + ∂∂vz3 .
 6 / 16
## p7
Matematika III
 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
Opomba. Divergenco vektorskega polja v lahko Divergenca vektorskega
 polja
zapiˇsemo kot skalarni produkt nable in v:
 divv = ∂v1
 ∂x + ∂∂vy2 + ∂∂vz3
  ∂ 
 = · (v1, v2, v3)
 ∂x , ∂∂y , ∂∂z
 = ∇·v.
 7 / 16
## p8
Matematika III
Med diferencialnimi operatorji ter vektorskimi in
skalarnimi polji obstajajo razliˇcne zveze. 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
Naj bo f = f (x, y, z) dvakrat odvedljivo skalarno polje.
 Divergenca vektorskega
 polja
Potem je grad f odvedljivo vektorsko polje in lahko
izraˇcunamo divergenco:
 ∂f 
 div grad f = div
 ∂x , ∂yf , ∂fz
 ∂f  ∂f  ∂f 
 = ∂ + ∂ + ∂
 ∂x ∂x ∂y ∂y ∂z ∂z
 = ∂2f
 ∂x2 + ∂y2f2 + ∂2zf2
 = ∆f .
 8 / 16
## p9
Matematika III
 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 polja
Naj bo f = f (x, y, z) odvedljivo skalarno polje, v pa
odvedljivo vektorsko polje. Potem velja:
 div(f v) = f div v + grad f · v.
 9 / 16
## p10
Matematika III
Divergenca vektorskega polja nam pove, ali polje v dani
toˇcki izvira ali ponika: 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
 ▶ div v(x, y, z) > 0: polje v toˇcki (x, y, z) izvira,
 Divergenca vektorskega
 polja
 ▶ div v(x, y, z) < 0: polje v toˇcki (x, y, z) ponika,
 ▶ div v(x, y, z) = 0: polje v toˇcki (x, y, z) ne ponika
 in ne izvira (silnice so zakljuˇcene zanke ali pa se
 konˇcajo v neskonˇcnosti).
Definicija. Vektosko polje v, za katerega povsod velja
divv = 0, imenujemo solenoidalno polje. Pravimo tudi,
da je tako polje brez izvorov in ponorov.
 10 / 16
## p11
Matematika III
 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 polja
Primer. Primeri solenoidalnih vektorskih polj:
 ▶ hitrostno polje nestisljive tekoˇcine,
 ▶ magnetno polje (divB = 0),
 ▶ elektriˇcno polje (divE = 0).
 11 / 16
## p12
Matematika III
 3. Vektorska
 analiza
 Gradient skalarnega polja
Hitrostno polje nestisljive tekoˇcine: div v = 0 Laplaceov operator
 Divergenca vektorskega
 polja
 ▶ Tekoˇcina nikjer ne izginja ali nastaja (ni izvirov ali
 ponorov v polju).
 ▶ Zakon o ohranitvi mase (kontinuitetna enaˇcba) za
 nestisljivo tekoˇcino doloˇca pogoj ∇· v = 0. Ta
 pogoj pomeni, da je hitrostno polje solenoidno
 (brez izvirov) v celotnem prostoru toka.
 12 / 16
## p13
Matematika III
 3. Vektorska
Magnetno polje: div B = 0
 analiza
 Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 ▶ V naravi ne obstajajo izolirani magnetni naboji polja
 (magnetni monopoli). Magnetne silnice so zato
 vedno sklenjene zanke, polje je brezizvirno (brez
 virov).
 ▶ Gaussov zakon za magnetizem (ena od
 Maxwellovih enaˇcb) pravi, da je ∇· B = 0. Skupni
 magnetni pretok skozi vsako zaprto ploskev je torej
 vedno niˇc, kar odraˇza dejstvo, da magnetni
 monopoli ne obstajajo.
 13 / 16
## p14
Matematika III
Elektriˇcno polje v obmoˇcju brez naboja: div
 3. Vektorska
E = 0 analiza
 Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 ▶ Cˇe v prostoru ni prostih elektriˇcnih nabojev, ima polja
 elektriˇcno polje v tem obmoˇcju niˇcelno divergenco.
 To pomeni, da polje tam nima virov ali ponorov –
 elektriˇcne silnice, ki vstopijo v poljubno zaprto
 povrˇsino, iz nje tudi izstopijo.
 ▶ Gaussov zakon za elektriˇcno polje povezuje polje z
 gostoto naboja: ∇· E = ρ/ε0. V obmoˇcju brez
 naboja je gostota naboja ρ = 0, zato iz zakona
 sledi ∇· E = 0. Elektriˇcno polje v takem obmoˇcju
 je torej solenoidno (brez izvirov).
 14 / 16
## p15
Matematika III
 3. Vektorska
Primer. Gravitacijsko polje
 analiza
 Gradient skalarnega polja
 Laplaceov operator
 (x , y , z ) Divergenca vektorskega
 polja
 p(x, y, z) = −c r
 r 3 = −c (x2 + y 2 + z2)3/2 ,
tj. gravitacijska sila toˇckovne mase M, ki deluje na
toˇckovno maso m, je odvisna od oddaljenosti obeh mas.
Koordinatno izhodiˇsˇce postavimo v teˇziˇsˇce/lego (veˇcje)
mase M, vektor r = (x, y, z) je krajevni vektor lege mase
m, c pa je konstanta, odvisna od obeh mas ter
gravitacijske konstante g.
Gravitacijsko polje je potencialno: p = grad c
 r .
 15 / 16
## p16
Matematika III
 3. Vektorska
 analiza
 Gradient skalarnega polja
 Laplaceov operator
 Divergenca vektorskega
 polja
Gravitacijsko polje je solenoidalno: divp = 0.
V r = (0, 0, 0) gravitacijsko polje p ni definirano, v
r = (0, 0, 0) pa nima izvora in ne ponora.
 16 / 16
