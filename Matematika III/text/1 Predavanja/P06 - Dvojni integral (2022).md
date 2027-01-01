## p1
Matematika III
 Univerza v Ljubljani
 2. Mnogoterni
 integrali
 Fakulteta za elektrotehniko Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
Kratki povzetki predavanj (6)
Matematika III
 Sˇtudijsko leto 2022/23
 1 / 16
## p2
Matematika III
Dvojni integral
 2. Mnogoterni
 integrali
 Dvojni integral
O dvakratnem integralu smo govorili ˇze v podpoglavju Prevedba dvojnega
 integrala na dvakratnega
o integralih s parametrom. Zdaj si oglejmo, kaj je dvojni
integral.
Naj bo f = f (x, y) zvezna funkcija na omejenem
obmoˇcju D ⊆ R2 s ploˇsˇcino pl(D). Funkcija f naj bo
zvezna tudi v robnih toˇckah D.
Funkcija f v prostoru R3 doloˇca ploskev z = f (x, y) nad
D. Poiˇsˇcimo prostornino telesa, ki ga omejujejo ploskev
z = f (x, y), obmoˇcje D in plaˇsˇc iz daljic, ki pod pravim
kotom na ravnino xy segajo do ploskve z = f (x, y).
 2 / 16
## p3
Matematika III
Postopek izraˇcuna prostornine razdelimo na veˇc korakov.
 2. Mnogoterni
 integrali
 Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
 ▶ Obmoˇcje D ⊆ R2 razdelimo na n ∈ N manjˇsih
 podobmoˇcij, ki jih imenujmo parcele:
 D1, D2, . . . , Dn. Ploˇsˇcino parcele Di ⊆ R2
 oznaˇcimo z wi.
 ▶ V vsaki parceli Di poiˇsˇcimo toˇcki z najveˇcjo in
 najmanjˇso vrednostjo funkcije f . Taki toˇcki
 obstajata, ker je funkcija f na D z robnimi toˇckami
 vred (in torej tudi na parceli Di) zvezna ter zato na
 obe strani omejena. Najveˇcjo in najmanjˇso
 vrednost funkcije f na Di oznaˇcimo z Mi in mi.
 3 / 16
## p4
Matematika III
 2. Mnogoterni
▶ Naj bo Ti(xi, yi) poljubna toˇcka na parceli Di.
 integrali
 Tedaj velja Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
 mi ≤f (xi, yi) ≤ Mi,
 wi · mi ≤wi · f (xi, yi) ≤ wi · Mi,
 n n n
 X X X
 wi · mi ≤ wi · f (xi, yi) ≤ wi · Mi.
 i=1 i=1 i=1
 Srednja neenakost navzgor in navzdol omejuje
 prostornino stolpiˇca nad Di, zadnja pa vsoto n
 stolpiˇcev nad D, tj. pribliˇzek za prostornino
 iskanega telesa.
 4 / 16
## p5
Matematika III
 2. Mnogoterni
 integrali
 Dvojni integral
▶ Ker je f tudi na D na obe strani omejena,obstajata Prevedba dvojnega
 integrala na dvakratnega
 natanˇcna spodnja meja m in natanˇcna zgornja
 meja M, da za vsak (x, y) ∈ D velja
 m ≤ f (x, y) ≤ M.
 Za vsak i = 1, 2, . . . , n velja ˇse
 m ≤ mi ≤ f (xi, yi) ≤ Mi ≤ M.
 5 / 16
## p6
Matematika III
▶ Pribliˇzek za prostornino iskanega telesa, 2. Mnogoterni
 integrali
 Dvojni integral
 n n n
 Prevedba dvojnega
 integrala na dvakratnega
 X X X
 wi · mi ≤ wi · f (xi, yi) ≤ wi · Mi,
 i=1 i=1 i=1
 lahko dodatno omejimo,
 n n n
 X X X
 m·pl(D) ≤ wi·mi ≤ wi·f (xi, yi) ≤ wi·Mi ≤ M·pl(D),
 i=1 i=1 i=1
 pri ˇcemer sta spodnja meja m · pl(D) in zgornja
 meja M · pl(D) za iskano prostornino telesa
 neodvisni od delitve obmoˇcja D na parcele.
 6 / 16
## p7
Matematika III
 2. Mnogoterni
 integrali
 Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
▶ Ker je funkcija f zvezna, je razlika funkcijskih
 vrednosti Mi − mi na parceli Di poljubno majhna,
 ˇcej je parcela Di dovolj majhna. Parcele zato tako
 dolgo delimo na vedno manjˇse (pod)parcele, da
 postane Di pri dovolj pozni delitvi dovolj majhna.
 7 / 16
## p8
Matematika III
 2. Mnogoterni
 integrali
▶ Pri poljubni zaporedni delitvi/parcelaciji na vedno Dvojni integral
 Prevedba dvojnega
 veˇc manjˇsih parcel (n = 1, 2, 3, . . .) dobimo dve integrala na dvakratnega
 monotoni in (na obe strani) omejeni zaporedji
 pribliˇzkov za iskano prostornino telesa:
 - zaporedje spodnjih vsot s sploˇsnim ˇclenom
 Pn
 i=1 wi · mi pri parcelaciji naraˇsˇca in je
 navzgor omejeno z M · pl(D),
 - zaporedje zgornjih vsot s sploˇsnim ˇclenom
 Pn
 i=1 wi · Mi pri parcelaciji pada in je navzdol
 omejeno z m · pl(D).
 8 / 16
## p9
Matematika III
▶ Obe (od izbire ustrezne parcelacije odvisni)
 zaporedji konvergirata proti iskani prostornini
 2. Mnogoterni
 telesa, zato proti iskani prostornini konvergira tudi
 integrali
 pribliˇzek (integralska vsota), ki ga prejˇsnji zaporedji Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
 objemata:
 n
 X
 V = lim wi · mi
 n→ ∞ i=1
 wi → 0
 n
 X
 = lim wi · f (xi, yi)
 n→ ∞ i=1
 wi → 0
 n
 X
 = lim wi · Mi.
 n→ ∞ i=1
 wi → 0
 9 / 16
## p10
Matematika III
 2. Mnogoterni
 integrali
▶ Dobljeno limito integralskih vsot imenujemo dvojni
 Dvojni integral
 integral funkcije f na obmoˇcju D in piˇsemo Prevedba dvojnega
 integrala na dvakratnega
 n
 X
 f (x, y) dx dy = lim wi · f (xi, yi).
 x
 D n→ ∞ i=1
 wi → 0 | integra{lszka vsota }
 Vrednost zgornje limite integralskih vsot (in s tem
 dvojni integral) je enaka iskani prostornini telesa in
 je neodvisna od naˇcina delitve/parcelacije obmoˇcja
 D.
 10 / 16
## p11
Matematika III
 2. Mnogoterni
 integrali
Trditev. Naj bo m natanˇcna spodnja in M natanˇcna Dvojni integral
 Prevedba dvojnega
zgornja meja funkcije f = f (x , y ) na obmoˇcju D s integrala na dvakratnega
ploˇsˇcino pl(D). Potem velja
 m · pl(D) ≤ f (x, y) dx dy ≤ M · pl(D).
 x
 D
Odtod sledi, da obstaja m ≤ µ ≤ M, za katerega velja
 f (x, y) dx dy = µ · pl(D).
 x
 D
 11 / 16
## p12
Matematika III
 2. Mnogoterni
 integrali
 Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
Opomba. Cˇe v neenakost iz zgornje trditve vstavimo
konstantno funkcijo f , dobimo veljavno trditev za vsa
omejena obmoˇcja D ⊆ R2:
 dx dy = pl(D).
 x
 D
 12 / 16
## p13
Matematika III
Neposredno iz deﬁnicije dvojnega integrala (limita 2. Mnogoterni
 integrali
integralskih vsot) sledi veˇc lastnosti, na primer: Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
 ▶
 [f (x, y) + g(x, y)] dx dy =
 x
 D
 f (x, y) dx dy + g(x, y) dx dy,
 x x
 D D
 ▶
 f (x, y) dx dy =
 x
 D=D1∪D2, D1∩D2=∅
 f (x, y) dx dy + f (x, y) dx dy.
 x x
 D1 D2
 13 / 16
## p14
Matematika III
 2. Mnogoterni
 integrali
 Dvojni integral
Prevedba dvojnega integrala na dvakratnega
 Prevedba dvojnega
 integrala na dvakratnega
Najprej si oglejmo poseben primer takˇsne prevedbe ob
naslednjih predpostavkah:
 ▶ f (x, y) = f1(x) · f2(y),
 ▶ obmoˇcje D je pravokotnik s stranicami,
 vzporednimi koordinatnima osema,
 tj. D = {(x, y) ∈ R2 : a ≤ x ≤ b in c ≤ y ≤ d}.
 14 / 16
## p15
Matematika III
Postopek prevedbe v veˇc korakih.
 ▶ Intervala [a, b] in [c, d] razdelimo na n
 2. Mnogoterni
 podintervalov: integrali
 Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
 a = x0 < x1 < x2 < . . . < xn = b,
 c = y0 < y1 < y2 < . . . < yn = d.
 ▶ Pravokotnik D razdelimo na parcele, ki so majhni
 pravokotniki s stranicami dolˇzin
 ∆xi = xi − xi−1, i = 1, . . . , n,
 ∆yj = yj − yj−1, j = 1, . . . , n.
 Ploˇsˇcina parcele Dij je enaka
 pl(Dij) = ∆xi · ∆yj.
 15 / 16
## p16
Matematika III
▶ Prostornina telesa med ploskvijo z = f (x, y) in
 obmoˇcjem D je enaka limiti integralskih vsot, ki jo
 2. Mnogoterni
 dobimo tako, da seˇstejemo prostornine stebriˇckov
 integrali
 (zdaj pravih kvadrov) nad posameznimi parcelami: Dvojni integral
 Prevedba dvojnega
 integrala na dvakratnega
 f (x, y) dx dy =
 x
 D
 | dvojni{izntegral }
 n n
 XX
 = lim f (xi, yj) · pl(Dij)
 n→ ∞ i=1 j=1
 |prostornin{azstebriˇcka}
 pl(Dij) → 0
 n n
 XX
 = lim f1(xi)f2(yj) · ∆xi · ∆yj
 n→ ∞ i=1 j=1
 pl(Dij) → 0
 16 / 16
## p17
Matematika III
 n n
 2. Mnogoterni
 integrali
= lim X X
 f1(xi ) · ∆xi f2(yj ) · ∆yj Dvojni integral
 n→ ∞ Prevedba dvojnega
 i=1 j=1 integrala na dvakratnega
 ∆xi → 0
 ∆yj → 0
 n n
 X X
= lim f1(xi) · ∆xi · lim f2(yj) · ∆yj
 n→ ∞ i=1 n→ ∞ j=1
 ∆xi → 0 ∆yj → 0
 Z b Z d
= f1(x) dx · f2(y) dy
 a c
 Z bZ d 
= f (x, y) dy dx .
 a c
 | dvakrat{nizintegral }
 17 / 16
