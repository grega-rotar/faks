## p1
Matematika III
 Univerza v Ljubljani
 2. Mnogoterni
 integrali
 Fakulteta za elektrotehniko Uvedba novih spremenljivk
 v dvojni integral
 Posploˇseni dvojni integral
Kratki povzetki predavanj (8)
Matematika III
 Sˇtudijsko leto 2020/21
 1 / 10
## p2
Matematika III
 2. Mnogoterni
 integrali
Kako uvesti novi spremenljivki v dvojni integral? Uvedba novih spremenljivk
 v dvojni integral
 Posploˇseni dvojni integral
 f (x, y) dx dy = f (x(u, v), y(u, v))· du dv .
x x
D | {z } ∆ | {z }
 element element
 ploˇsˇcine ploˇsˇcine
 v xy v uv
Poiskati moramo zvezo med obema elementoma ploˇsˇcine.
 2 / 10
## p3
Matematika III
Izpeljava zveze med elementoma ploˇsˇcine v ravninah xy
in uv.
 2. Mnogoterni
 integrali
 ▶ Na obmoˇcju ∆ v ravnini uv vzemimo poljuben Uvedba novih spremenljivk
 v dvojni integral
 Posploˇseni dvojni integral
 pravokotnik M0M1M3M2 s stranicami, vzporednimi
 osema u in v. Temu pravokotniku v obmoˇcju D v
 ravnini xy pripada krivoˇcrtni (!) pravokotnik
 T0T1T3T2.
 ▶ Ocenimo ploˇsˇcino krivoˇcrtnega pravokotnika
 T0T1T3T2 oz. krivoˇcrtnega trikotnika T0T1T2 v D.
 V ta namen vpeljimo naslednje oznake:
 T0(x(u0, v0), y(u0, v0)) = T0(x0, y0),
 T1(x(u0 + ∆u, v0), y(u0 + ∆u, v0)) = T1(x1, y1),
 T2(x(u0, v0 + ∆v), y(u0, v0 + ∆v)) = T2(x2, y2).
 3 / 10
## p4
Matematika III
 2. Mnogoterni
 integrali
 Uvedba novih spremenljivk
Koordinatne funkcije iz ogliˇsˇc krivoˇcrtnega trikotnika v dvojni integral
 Posploˇseni dvojni integral
T0T1T2 lahko razvijemo v Taylorjeve vrste, da dobimo
naslednje pribliˇzke:
 x1 = x(u0 + ∆u, v0) =. x(u0, v0) + xu(u0, v0) · ∆u,
 y1 = y(u0 + ∆u, v0) =. y(u0, v0) + yu(u0, v0) · ∆u,
 x2 = x(u0, v0 + ∆v) =. x(u0, v0) + xv(u0, v0) · ∆v,
 y2 = y(u0, v0 + ∆v) =. y(u0, v0) + yv(u0, v0) · ∆v.
 4 / 10
## p5
Matematika III
 2. Mnogoterni
▶ Cˇe sta ∆u in ∆v dovolj majhna, je ploˇsˇcina integrali
 Uvedba novih spremenljivk
 v dvojni integral
 krivoˇcrtnega trikotnika T0T1T2 pribliˇzno enaka
 Posploˇseni dvojni integral
 ploˇsˇcini trikotnika M0M1M2 z ravnimi stranicami.
 Opomba. Spomnimo se, da je ploˇsˇcina trikotnika
 z ogliˇsˇci T0(x0, y0), T1(x1, y1) in T2(x2, y2) enaka
 p = 1 T0T1 × −T−0−T→2
 2−−−→
 = 1
 2 · |(x1 − x0)(y2 − y0) − (x2 − x0)(y1 − y0)| .
 5 / 10
## p6
Matematika III
▶ Za ploˇsˇcino krivoˇcrtnega trikotnika T0T1T2 v D
 torej velja naslednje:
 2. Mnogoterni
 integrali
 p =. 1 Uvedba novih spremenljivk
 2 |(x1 − x0)(y2 − y0) − (x2 − x0)(y1 − y0)| v dvojni integral
 Posploˇseni dvojni integral
 =1
 2 |(x(u0, v0) + xu(u0, v0) · ∆u − x(u0, v0))
 · (y(u0, v0) + yv(u0, v0) · ∆v − y(u0, v0))
 − (x(u0, v0) + xv(u0, v0) · ∆v − x(u0, v0))
 · (y(u0, v0) + yu(u0, v0) · ∆u − y(u0, v0))|
 = 1
 2 |xu(u0, v0) · yv(u0, v0) − xv(u0, v0) · yu(u0, v0)| · ∆u · ∆v.
▶ Za majhne ∆u in ∆v je zato ploˇsˇcina poljubnega
 krivoˇcrtnega pravokotnika pribliˇzno enaka
 2p =. |xuyv − xvyu| · ∆u · ∆v = |J(u, v)| · ∆u · ∆v.
 6 / 10
## p7
Matematika III
 2. Mnogoterni
 integrali
Ko te zveze vstavimo v integralsko vsoto iz deﬁnicije Uvedba novih spremenljivk
 v dvojni integral
 Posploˇseni dvojni integral
dvojnega integrala, dobimo formulo za uvedbo novih
spremenljivk v dvojni integral:
 f (x, y) dx dy = f (x(u, v), y(u, v))·|J(u, v)| du dv .
x x
D | {z } ∆ | {z }
 element element
 ploˇsˇcine ploˇsˇcine
 v xy v uv
 7 / 10
## p8
Matematika III
 2. Mnogoterni
 integrali
 Uvedba novih spremenljivk
 v dvojni integral
Posploˇseni dvojni integral
 Posploˇseni dvojni integral
Pri deﬁniciji dvojnega integrala smo predpostavili, da je
integracijsko obmoˇcje D ⊆ R2 omejeno in da je povsod
na D (z robnimi toˇckami vred) omejena tudi funkcija
f = f (x, y).
Cˇe je katera izmed zgornjih predpostavk krˇsena,
govorimo o posploˇsenem dvojnem integralu.
 8 / 10
## p9
Matematika III
Loˇcimo dve vrsti posploˇsenega dvojnega integrala.
 1. Naj bo f = f (x, y) povsod na integracijskem 2. Mnogoterni
 integrali
 obmoˇcju D ⊆ R2 (z robnimi toˇckami vred)
 Uvedba novih spremenljivk
 v dvojni integral
 omejena, razen v toˇcki a ∈ D, v kateri naj bo Posploˇseni dvojni integral
 neomejena.
 Toˇcko a ∈ D iz obmoˇcja D izreˇzemo z majhnim
 krogom s srediˇsˇcem v a in polmerom ϵ > 0. Krog
 oznaˇcimo s Ka(ϵ).
 Posploˇseni dvojni integral funkcije f na D je tedaj
 f (x, y) dx dy = lim f (x, y) dx dy,
 x ϵ→0 x
 D D−Ka(ϵ)
 ˇce ta limita obstaja.
 9 / 10
## p10
Matematika III
 Podobno razmiˇsljamo, ˇce funkcija ni omejena v veˇc
 toˇckah ali pa vzdolˇz kakˇsne krivulje na obmoˇcju D.
 2. Mnogoterni
2. Naj bo integracijsko obmoˇcje D ⊆ R2 neomejeno. integrali
 Uvedba novih spremenljivk
 v dvojni integral
 Posploˇseni dvojni integral
 Podobno kot pri enojnem (doloˇcenem)
 posploˇsenem integralu opazujemo zaporedje
 omejenih podobmoˇcij {Dr} obmoˇcja D, za katero
 velja:
 D1 ⊆ D2 ⊆ D3 ⊆ . . . ⊆ D,
 lim Dr = D.
 r→∞
 Posploˇseni dvojni integral funkcije f na D je tedaj
 f (x, y) dx dy = lim f (x, y) dx dy,
 x r→∞x
 D Dr
 ˇce ta limita obstaja.
 10 / 10
