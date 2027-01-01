## p1
Matematika III
 Univerza v Ljubljani
 1. Osnove
 diferencialne
 Fakulteta za elektrotehniko geometrije
 Loˇcna dolˇzina krivulje v
 prostoru
 Naravna parametrizacija
 krivulje
Kratki povzetki predavanj (2)
Matematika III
 Sˇtudijsko leto 2022/23
 1 / 13
## p2
Matematika III
 1. Osnove
 diferencialne
 geometrije
 Loˇcna dolˇzina krivulje v
Loˇcna dolˇzina krivulje v prostoru prostoru
 Naravna parametrizacija
 krivulje
Zanima nas dolˇzina (loka) krivulje v prostoru, ki je
podana v parametriˇcni obliki s tremi gladkimi (tj. zvezno
odvedljivimi) koordinatnimi funkcijami kot
 x = x(t), y = y(t), z = z(t),
kjer je t ∈ [α, β].
 2 / 13
## p3
Matematika III
Do dolˇzine pridemo po naslednjem postopku:
 1. Osnove
 diferencialne
 geometrije
 ▶ Interval [α, β] razdelimo na n podintervalov z
 Loˇcna dolˇzina krivulje v
 prostoru
 delilnimi toˇckami Naravna parametrizacija
 krivulje
 α = t0 < t1 < · · · < tn = β,
 katerim pripada n + 1 toˇck T0, T1, . . . , Tn na
 krivulji, pri ˇcemer naj bo
 xk = x(tk), yk = y(tk), zk = z(tk)
 in zato
 Tk(xk, yk, zk).
 3 / 13
## p4
Matematika III
▶ Toˇcke T0, T1, . . . , Tn na krivulji poveˇzemo s 1. Osnove
 diferencialne
 tetivami (daljicami), da dobimo poligonsko ˇcrto,
 geometrije
 Loˇcna dolˇzina krivulje v
 katere dolˇzina je prostoru
 Naravna parametrizacija
 krivulje
 n
 X
 Sn = Tk−1Tk
 k=1
 n
 =Xp
 (xk −xk−1)2 + (yk −yk−1)2 + (zk −zk−1)2.
 k=1
 Cˇe obstaja limita te vsote, ko gre ˇstevilo
 podintervalov n ˇcez vse meje, razdalje
 δk = tk −tk−1 pa proti niˇc, je ta limita iskana
 loˇcna dolˇzina.
 4 / 13
## p5
Matematika III
 1. Osnove
▶ Uporabimo Lagrangeov izrek za realne funkcije diferencialne
 geometrije
 x = x (t), y = y (t) in z = z (t). Loˇcna dolˇzina krivulje v
 prostoru
 Naravna parametrizacija
 krivulje
 Izrek. (Lagrange) Cˇe je realna funkcija f
 deﬁnirana in odvedljiva na intervalu [a, b], obstaja
 c ∈ [a, b], za katero velja
 f ′(c) = f (b) − f (a).
 b −a
 Odvod f v c je torej enak naklonu premice skozi
 krajiˇsˇcni toˇcki krivulje.
 5 / 13
## p6
Matematika III
 1. Osnove
 diferencialne
 geometrije
 Loˇcna dolˇzina krivulje v
Po Lagrangeovem izreku za vsak podinterval prostoru
 Naravna parametrizacija
 krivulje
[tk−1, tk] dolˇzine δk = tk − tk−1 velja
 xk − xk−1 = x˙(γk) · δk,
 yk − yk−1 = y˙(γk′ ) · δk,
 zk − zk−1 = z˙(γk′′) · δk,
kjer leˇzijo γk, γk′ , γk′′ na intervalu [tk−1, tk].
 6 / 13
## p7
Matematika III
▶ Dolˇzina poligonske ˇcrte je sedaj enaka
 1. Osnove
 n diferencialne
 geometrije
 q
 X Loˇcna dolˇzina krivulje v
 Sn = x˙(γk)2 · δk2 + y˙ (γk′ )2 · δk2 + z˙(γk′′)2 · δk2 prostoru
 Naravna parametrizacija
 k=1 krivulje
 n
 q
 X
 = x˙(γk)2 + y˙(γk′ )2 + z˙(γk′′)2 · δk.
 k=1
▶ V limiti, ko gre n → ∞ in δk → 0, dobimo loˇcno
 dolˇzino krivulje:
 Z β
 ℓ = lim px˙(t)2 + y˙(t)2 + z˙(t)2 dt.
 Sn =
 n →∞ α
 δk →0
 7 / 13
## p8
Matematika III
 1. Osnove
 diferencialne
 geometrije
 Loˇcna dolˇzina krivulje v
 prostoru
 Naravna parametrizacija
 krivulje
Opomba. Loˇcna dolˇzina krivulje, podane v eksplicitni
obliki kot y = y(x), z = z(x), kjer je x ∈ [a, b], je enaka
 Z b
 ℓ = p1 + y ′(x)2 + z′(x)2 dx.
 a
 8 / 13
## p9
Matematika III
Naravna parametrizacija krivulje
 1. Osnove
Zapiˇsimo formulo za izraˇcun loˇcne dolˇzine krivulje (v diferencialne
 geometrije
parametriˇcni obliki), pri ˇcemer zgornje meje ne ﬁksiramo, Loˇcna dolˇzina krivulje v
 prostoru
 Naravna parametrizacija
 krivulje
 Z t
 s(t) = ℓ(t) = px˙(t)2 + y˙(t)2 + z˙(t)2 dt.
 α
Loˇcna dolˇzina s = s(t) je sedaj funkcija zgornje meje t.
Velja:
 ▶ s je strogo naraˇsˇcajoˇca in zato injektivna, tudi
 zvezna funkcija parametra t,
 ▶ s ima inverzno funkcijo t = t(s), ki je zvezna
 funkcija loˇcne dolˇzine s.
 9 / 13
## p10
Matematika III
 1. Osnove
 diferencialne
Koordinatne funkcije x = x(t), y = y(t) ter z = z(t) geometrije
 Loˇcna dolˇzina krivulje v
krivulje, parametrizirane s parametrom t, so torej prostoru
 Naravna parametrizacija
posredno odvisne od parametra (loˇcne dolˇzine) s: krivulje
 x = x(t(s)), y = y(t(s)), z = z(t(s)).
Krivuljo smo tako parametrizirali na poseben (nov)
naˇcin, tj. s parametrom loˇcne dolˇzine s.
Parameter s imenujemo naravni parameter, dobljeno
parametrizacijo krivulje pa naravna parametrizacija.
 10 / 13
## p11
Matematika III
 1. Osnove
 diferencialne
 geometrije
 Loˇcna dolˇzina krivulje v
 prostoru
 Naravna parametrizacija
 krivulje
Opomba. Ko je t = α, je s(t) = s(α) = 0, naravni
parameter oz. parameter loˇcne dolˇzine s pa meri dolˇzino
krivulje od zaˇcetne toˇcke r(0) do izbrane toˇcke r(s) na
krivulji. Ta dolˇzina je enaka vrednosti parametra s.
 11 / 13
## p12
Matematika III
 1. Osnove
 diferencialne
Loˇcna dolˇzina geometrije
 Loˇcna dolˇzina krivulje v
 prostoru
 Naravna parametrizacija
 Z t krivulje
 s(t) = px˙(t)2 + y˙(t)2 + z˙(t)2 dt
 α
je deﬁnirana kot integral s parametrom t v zgornji meji.
Odvajajmo jo po spremenljivki t:
 s˙(t) = px˙(t)2 + y˙(t)2 + z˙(t)2.
Odvod po parametru ponavadi oznaˇcujemo s piko.
 12 / 13
## p13
Matematika III
 1. Osnove
 diferencialne
 geometrije
 Loˇcna dolˇzina krivulje v
 prostoru
Trditev. Za naravno parametrizacijo Naravna parametrizacija
 krivulje
r(s) = r(x(s), y(s), z(s)) krivulje velja naslednje:
 x′(s)2 + y ′(s)2 + z′(s)2 = 1.
To je eden od naˇcinov, kako lahko za dano
parametrizacijo krivulje v prostoru preverimo, ali je
naravna.
 13 / 13
