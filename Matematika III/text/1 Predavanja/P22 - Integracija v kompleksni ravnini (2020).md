## p1
Matematika III
 Univerza v Ljubljani
 5. Kompleksna
 analiza
 Fakulteta za elektrotehniko Integracija v kompleksni
 ravnini
Kratki povzetki predavanj (22)
 Matematika III
 Sˇtudijsko leto 2020/21
 1 / 10
## p2
Matematika III
Integracija v kompleksni ravnini 5. Kompleksna
 analiza
 Integracija v kompleksni
 ravnini
Naj bo C neka gladka, zaprta in omejena krivulja v
kompleksni ravnini in naj bo f : C → C zvezna funkcija
kompleksne spremenljivke, deﬁnirana vzdolˇz krivulje C.
Integral kompleksne funkcije deﬁniramo analogno
(navadnemu) doloˇcenemu integralu realne funkcije – kot
limito integralskih vsot:
 n
 Z
 X
 f (z) dz = lim f (ξk)∆zk.
 n →∞
 C
 k=1
 ∆zk →0
 2 / 10
## p3
Matematika III
Cˇe zapiˇsemo f (z) = u(x, y) + iv(x, y) in z = x + iy, 5. Kompleksna
 analiza
dobimo, da je integral zvezne kompleksne funkcije Integracija v kompleksni
 ravnini
kompleksna vsota dveh realnih krivuljnih integralov
2. vrste:
 Z Z
 f (z) dz = (u + iv)(dx + idy)
 C C
 Z Z
 = (udx − vdy) + i (vdx + udy)
 C C
 Z Z
 = (u, −v) · dr + i (v, u) · dr,
 C C
kjer je dr = (dx, dy).
 3 / 10
## p4
Matematika III
 5. Kompleksna
Iz znanih lastnosti realnih integralov sledijo naslednje analiza
 Integracija v kompleksni
 ravnini
lastnosti kompleksnih integralov:
 ▶ R R f (z) dz + R f (z) dz, ˇce je
 C f (z) dz = C1 C2
 C = C1 ∪C2 in C1 ∩C2 = ∅
 ▶ R R
 C kf (z) dz = k C f (z) dz,
 ▶ R R
 C f (z) dz = − C⋆ f (z) dz, kjer je C⋆ nasprotno
 orientirana krivulja C,
 ▶ R R R
 C(f (z) + g(z)) dz = C f (z) dz + C g(z) dz.
 4 / 10
## p5
Ocenimo absolutno vrednost integrala v kompleksni Matematika III
ravnini.
 5. Kompleksna
Ker je funkcija f zvezna na zaprti in omejeni krivulji C s analiza
 Integracija v kompleksni
konˇcno dolˇzino ℓ, je f omejena, tj. obstaja zgornja meja ravnini
M ∈ R, da za vse z ∈ C velja
 |f (z)| ≤ M.
Dobimo naslednjo oceno:
 Z Z
 f (z) dz |f (z)| · |dz|
 C C
   ≤
 Z
 ≤ M · |dz|
 C
 Z
 = M |dz|
 C
 = M · ℓ.
 5 / 10
## p6
Matematika III
 5. Kompleksna
 analiza
 Integracija v kompleksni
 ravnini
Primer. Poseben primer kompleksnega integrala, ki ga
bomo potrebovali kasneje:
 (
 I dz 2πi, k = 0,
 C0 (z −z0)k+1 = 0, k = 0,
kjer je k ∈ Z ter C0 kroˇznica s polmerom r in srediˇsˇcem
v z0 ∈ C.
 6 / 10
## p7
Matematika III
 5. Kompleksna
Za analitiˇcne funkcije kompleksne spremenljivke velja analiza
 Integracija v kompleksni
 ravnini
nekaj pomembnih integralskih izrekov.
Izrek. (Cauchyjev izrek – CI) Naj bo f analitiˇcna
funkcija kompleksne spremenljivke na zaprtem in
omejenem obmoˇcju D ⊆ C, katerega rob je odsekoma
gladka in sklenjena krivulja C. Potem velja
 I
 f (z) dz = 0.
 C
 7 / 10
## p8
Matematika III
Izrek. (Posledica Cauchyjevega izreka) Naj bo f 5. Kompleksna
 analiza
analitiˇcna funkcija kompleksne spremenljivke na Integracija v kompleksni
 ravnini
enostavno povezanem obmoˇcju D ⊆ C (tj. vsako
sklenjeno krivuljo je mogoˇce zvezno skrˇciti v toˇcko
znotraj D). Potem velja naslednje:
 ▶ integral funkcije f je neodvisen od poti na D,
 ▶ za odsekoma gladki, nesekajoˇci se in sklenjeni
 krivulji C1 in C2, ki sta takˇsni, da je mogoˇce eno
 zvezno deformirati v drugo znotraj D, velja
 I I
 f (z) dz = f (z) dz.
 C1 C2
 8 / 10
## p9
Matematika III
Naslednji izrek pravi, da lahko vrednost funkcije znotraj
obmoˇcja izraˇcunamo s pomoˇcjo vrednosti funkcije na
 5. Kompleksna
 analiza
robu.
 Integracija v kompleksni
 ravnini
Izrek. (Cauchyjeva integralska formula – CIF) Naj bo f
analitiˇcna funkcija kompleksne spremenljivke na zaprtem
in omejenem obmoˇcju D ⊆ C, ki je ˇse enostavno
povezano in katerega rob je odsekoma gladka in
sklenjena krivulja C. Naj bo z0 ∈ D −C. Potem velja
 1 I f (z)
 f (z0) = dz,
 2πi C z −z0
kjer integriramo po krivulji C v pozitivni smeri oz. v
nasprotni smeri urinega kazalca.
 9 / 10
## p10
Matematika III
 5. Kompleksna
 analiza
 Integracija v kompleksni
 ravnini
Dokaz. (Ideja dokaza)
Dokaz naredimo s pomoˇcjo prejˇsnjega izreka.
Integriramo po kroˇznici |z −z0| = ρ ter uporabimo ˇze
znan rezultat
 I dz
 = 2πi,
 C0 z −z0
kjer je C0 kroˇznica s polmerom ρ in srediˇsˇcem v z0.
 10 / 10
