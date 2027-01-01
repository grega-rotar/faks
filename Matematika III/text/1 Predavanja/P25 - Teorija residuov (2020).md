## p1
Matematika III
 Univerza v Ljubljani
 5. Kompleksna
 analiza
 Fakulteta za elektrotehniko Teorija residuov
Kratki povzetki predavanj (25)
Matematika III
 Sˇtudijsko leto 2020/21
 1 / 9
## p2
Matematika III
Teorija residuov
 5. Kompleksna
Ker koeﬁciente Laurentove vrste izraˇcunamo kot analiza
 Teorija residuov
 1 I f (w)
 an =
 2πi C (w −z0)n+1 dw,
je residuum funkcije f v toˇcki z0 enak
 1 I
 f (w) dw.
 Resz=z0 f (z) = a−1 =
 2πi C
Od tu pa ob predpostavkah za razvoj funkcije f v
Laurentovo vrsto okrog z0 sledi
 I
 f (w) dw = 2πi Resz=z0 f (z).
 C
 2 / 9
## p3
Matematika III
Cˇe funkcija f v toˇcki z0 ni odvedljiva (analitiˇcna), je pa
odvedljiva (analitiˇcna) v neki njeni okolici, je z0
 5. Kompleksna
singularna toˇcka funkcije f . Loˇcimo tri vrste analiza
 Teorija residuov
singularnosti, ki se loˇcijo po dolˇzini glavnega dela
Laurentove vrste.
 1. Odpravljiva singularnost: Pri razvoju funkcije f v
 Laurentovo vrsto okrog toˇcke z0 glavnega dela
 vrste ni oz. je niˇceln. Na primer, funkcija z
 odpravljivo singularnostjo v toˇcki z0 = i:
 Funkcija : f (z) = z2 + 1
 z −i ,
 Laurentova vrsta okrog i : (z −i) + 2i,
 Residuum : 0.
 3 / 9
## p4
Matematika III
 5. Kompleksna
2. Pol n-tega reda: Pri razvoju funkcije f v analiza
 Teorija residuov
 Laurentovo vrsto okrog toˇcke z0 ima glavni del
 vrste konˇcno ˇstevilo neniˇcelnih ˇclenov in najviˇsja
 1
 vsebovana negativna potenca je
 (z−z0)n. Na primer,
 funkcija s polom 2. reda v toˇcki z0 = 1:
 1 2
 Funkcija : f (z) = (z − 1) +
 (z −1)2 + z −1,
 1 2
 Laur. v. okrog 1 : (z −1) +
 (z −1)2 + z −1,
 Residuum : 2.
 4 / 9
## p5
Matematika III
 5. Kompleksna
 analiza
3. Bistvena singularnost: Pri razvoju funkcije f v Teorija residuov
 Laurentovo vrsto okrog toˇcke z0 ima glavni del
 vrste neskonˇcno mnogo neniˇcelnih ˇclenov. Na
 primer, funkcija z bistveno singularnostjo v toˇcki
 z0 = 0:
 1
 Funkcija : f (z) = ez ,
 1 1
 Laur. vrsta okrog 0 : 1 + 1
 z + 2!z2 + 3!z3 + · · · ,
 Residuum : 1.
 5 / 9
## p6
Vˇcasih lahko residuum izraˇcunamo brez razvoja funkcije Matematika III
v Laurentovo vrsto. Spet loˇcimo tri primere.
 5. Kompleksna
 analiza
 Teorija residuov
 1. Cˇe ima funkcija f v toˇcki z0 odpravljivo
 singularnost, velja
 Resz=z0 f (z) = 0.
 2. Cˇe ima funkcija f v toˇcki z0 pol 1. reda (enostavna
 singularnost), velja
 Resz=z0 f (z) = lim f (z)(z − z0).
 z→z0
 Cˇe pa ima f v toˇcki z0 pol n-tega reda, velja
 1 dn−1
 Resz=z0 f (z) =
 (n − 1)! zl→imz0 dzn−1 (f (z)(z − z0)n) .
 6 / 9
## p7
Matematika III
 5. Kompleksna
 analiza
 Teorija residuov
3. Cˇe ima funkcija f v toˇcki z0 bistveno singularnost,
 1
 se residuuma (tj. koeﬁcienta pred ) ne da
 z−z0
 izraˇcunati s pomoˇcjo limite, zato ga razberemo iz
 Laurentove vrste ali pa izraˇcunamo po znani
 formuli:
 1 I
 f (w) dw.
 Resz=z0 f (z) = a−1 =
 2πi C
 7 / 9
## p8
Matematika III
Izrek. (Izrek o residuih) Naj bo f analitiˇcna funkcija 5. Kompleksna
 analiza
kompleksne spremenljivke povsod na zaprtem in Teorija residuov
omejenem obmoˇcju D ⊆ C razen morda v konˇcno
mnogo notranjih singularnih toˇckah
a1, a2, . . . , an ∈ D − ∂D. Naj bo obmoˇcje D ˇse
enostavno povezano in njegov rob naj bo odsekoma
gladka in sklenjena krivulja ∂D = C. Potem velja
 n
 I
 f (z) dz = 2πi X
 Resz=ak f (z),
 C
 k=1
kjer integriramo po krivulji C v pozitivni smeri oz. v
nasprotni smeri urinega kazalca.
 8 / 9
## p9
Matematika III
 5. Kompleksna
 analiza
 Teorija residuov
Opomba. Integralov neanalitiˇcnih kompleksnih funkcij,
kot je f (z) = z, ne moremo raˇcunati s pomoˇcjo izreka o
residuih.
 9 / 9
