## p1
Matematika III
 Univerza v Ljubljani
 2. Mnogoterni
 integrali
 Fakulteta za elektrotehniko Uporaba dvojnega
 integrala (v geometriji)
Kratki povzetki predavanj (9)
Matematika III
 Sˇtudijsko leto 2020/21
 1 / 9
## p2
Matematika III
Uporaba dvojnega integrala (v geometriji) 2. Mnogoterni
 integrali
 Uporaba dvojnega
 integrala (v geometriji)
 a.) Povpreˇcna vrednost funkcije dveh spremenljivk:
 1
 f (x, y) = f (x, y) dx dy.
 x
 pl(D)
 D
 b.) Ploˇsˇcina obmoˇcja v ravnini:
 pl(D) = dx dy.
 x
 D
 2 / 9
## p3
Matematika III
c.) Prostornina telesa v prostoru.
 Naj bo z = f (x, y) ≥ 0 enoliˇcna in zvezna funkcija 2. Mnogoterni
 integrali
 obeh spremenljivk na obmoˇcju D ⊆ R2. Po Uporaba dvojnega
 integrala (v geometriji)
 deﬁniciji dvojnega integrala je
 f (x, y) dx dy
 x
 D
 prostornina telesa med obmoˇcjem D in ploskvijo
 z = f (x, y).
 Cˇe imamo dve ploskvi z1 = f1(x, y) in z2 = f2(x, y)
 nad D, za kateri povsod na D velja
 f1(x, y) ≤ f2(x, y), je prostornina telesa med
 ploskvama enaka
 (f2(x, y) − f1(x, y)) dx dy.
 x
 D
 3 / 9
## p4
Matematika III
d.) Povrˇsina ploskve v prostoru.
 2. Mnogoterni
 integrali
 Uporaba dvojnega
 Naj bo f = f (x , y ) enoliˇcna in zvezno odvedljiva integrala (v geometriji)
 funkcija obeh spremenljivk na obmoˇcju D ⊆ R2.
 Obmoˇcje D razdelimo na manjˇsa podobmoˇcja
 (parcele) Ω1, Ω2, . . . , Ωn s ploˇsˇcinami
 ω1, ω2, . . . , ωn. Na vsaki parceli Ωk izberimo toˇcko
 Tk(xk, yk) in izraˇcunajmo zk = f (xk, yk). V toˇcki
 Pk(xk, yk, zk), ki leˇzi na ploskvi z = f (x, y),
 poloˇzimo tangentno ravnino na ploskev.
 Stebriˇc, ki stoji na parceli Ωk s ploˇsˇcino osnovne
 ploskve ωk, izreˇze iz tangentne ravnine ploskvico
 Σk s ploˇsˇcino σk.
 4 / 9
## p5
Matematika III
 2. Mnogoterni
 integrali
 Uporaba dvojnega
 integrala (v geometriji)
Naj bo ϕk kot, ki ga oklepa normala
nk = (−pk, −qk, 1) = (−zx(xk, yk), −zy(xk, yk), 1)
na ploskvico Σk z osjo z oz. vektorjem
k = (0, 0, 1). Enak kot ϕk oklepa tudi tangentna
ravnina na ploskev z ravnino xy.
Za ploˇsˇcino parcele Ωk in ploˇsˇcino ploskvice Σk
tedaj velja
 ωk = σk · cos ϕk.
 5 / 9
## p6
Matematika III
 2. Mnogoterni
 integrali
Razmerje cos ϕk = ωk sedaj izrazimo z vektorjema
 σk Uporaba dvojnega
 integrala (v geometriji)
nk in k. Ker velja nk · k = |nk| · |k| cos ϕk, sledi
 nk · k (−pk, −qk, 1) · (0, 0, 1)
cos ϕk = = √
 p 1
 |nk| · |k| (−pk)2 + (−qk)2 + 1 ·
 1
 =
 pp2
 k + qk2 + 1
in zato
 q
 σk = p2
 k + qk2 + 1 · ωk.
 6 / 9
## p7
Matematika III
Vsota ploˇsˇcin vseh ploskvic Σk je
 2. Mnogoterni
 n n
 integrali
 q Uporaba dvojnega
 X X
 σk = 1 + p2 integrala (v geometriji)
 k + qk2 · ωk,
 k=1 k=1
od koder sledi formula za raˇcunanje povrˇsine
ploskve:
 P = p1 + p2 + q2 dx dy,
 x
 D | {z }
 dolˇzina normale
 n = (−p, −q, 1)
 na ploskev
kjer sta p = zx(x, y) in q = zy(x, y), ploskev je
dana v eksplicitni obliki z = f (x, y) in f je zvezno
odvedljiva funkcija na D.
 7 / 9
## p8
Matematika III
Cˇe je ploskev dana v parametriˇcni obliki
r = r(u, v), normalo n = (−p, −q, 1) = rx × ry, ki
 2. Mnogoterni
jo dobimo v posebnem primeru eksplicitnega zapisa
 integrali
 Uporaba dvojnega
ploskve, nadomestimo s sploˇsno obliko integrala (v geometriji)
 n = ru ×rv.
Cˇe uporabimo Lagrangeovo identiteto
(u × v) · (w × z) = (u · w) · (v · z) − (u · z) · (v · w),
dobimo dolˇzino te normale v obliki
 |ru × rv|2 = (ru × rv) · (ru × rv)
 = (ru ·ru) · (rv · rv) −(ru ·rv) · (rv ·ru)
 = EG − F 2,
kjer smo vpeljali oznake E = ru ·ru, F = ru ·rv in
G = rv ·rv.
 8 / 9
## p9
Matematika III
 2. Mnogoterni
 integrali
 Uporaba dvojnega
 integrala (v geometriji)
Formula za izraˇcun povrˇsine ploskve, dane v
parametriˇcni obliki r = r(u, v), se zato glasi takole:
 √
 P = EG − F 2 du dv,
 x
 D | {z }
 dolˇzina normale
 n =ru ×rv
 na ploskev
pri ˇcemer velja E = ru ·ru, F = ru ·rv in G = rv ·rv.
 9 / 9
