## p1
Matematika III
 Univerza v Ljubljani
 5. Kompleksna
 analiza
 Fakulteta za elektrotehniko Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
 integracije v kompleksni
 ravnini
 Konformne preslikave
Kratki povzetki predavanj (26)
 Matematika III
 Sˇtudijsko leto 2020/21
 1 / 12
## p2
Matematika III
Izrek. (Izrek o residuih) Naj bo f analitiˇcna funkcija 5. Kompleksna
 analiza
kompleksne spremenljivke povsod na zaprtem in Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
omejenem obmoˇcju D ⊆ C razen morda v konˇcno integracije v kompleksni
 ravnini
mnogo notranjih singularnih toˇckah Konformne preslikave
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
 2 / 12
## p3
Matematika III
Raˇcunanje realnih integralov s pomoˇcjo
integracije v kompleksni ravnini
 5. Kompleksna
 analiza
 Teorija residuov
Z izrekom o residuih si lahko pomagamo pri izraˇcunu
 Raˇcunanje realnih
 integralov s pomoˇcjo
nekaterih integralov realnih funkcij. integracije v kompleksni
 ravnini
 Konformne preslikave
 1. Vzemimo druˇzino realnih doloˇcenih integralov
 oblike
 Z 2π
 R(cos ϕ, sin ϕ) dϕ,
 0
 kjer je R realna racionalna funkcija dveh
 spremenljivk, integracijsko obmoˇcje pa je nujno
 enako [0, 2π].
 Takˇsne integrale ˇze znamo izraˇcunati – z uvedbo
 univerzalne nove spremenljivke t = tan ϕ
 2 .
 3 / 12
## p4
Matematika III
 5. Kompleksna
Izrek o residuih daje alternativno moˇznost izraˇcuna. analiza
 Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
 integracije v kompleksni
Cˇe uvedemo kompleksno novo spremenljivko ravnini
 Konformne preslikave
z = eiϕ, dobimo
 z
 sin ϕ = eiϕ − e−iϕ = z − 1 ,
 2i 2i
 z
 cos ϕ = eiϕ + e−iϕ = z + 1 ,
 2 2
 dϕ = dz
 iz .
 4 / 12
## p5
Matematika III
Po uvedbi te nove spremenljivke realni integral 5. Kompleksna
 analiza
preide v kompleksni integral: Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
 integracije v kompleksni
 ravnini
 Z 2π I Konformne preslikave
 R(cos ϕ, sin ϕ) dϕ = R1(z)dz
 0 C : |z|=1 iz ,
kjer je R1 kompleksna racionalna funkcija ene
spremenljivke, integracijska krivulja C pa enotska
kroˇznica s srediˇsˇcem 0 v kompleksni ravnini.
Pri tem celo (sklenjeno) kroˇznico, ki omogoˇca
uporabo Cauchyjevih izrekov, dobimo zaradi
integracijskega obmoˇcja ϕ ∈ [0, 2π].
 5 / 12
## p6
Matematika III
2. Vzemimo druˇzino realnih posploˇsenih doloˇcenih
 5. Kompleksna
 analiza
 integralov oblike
 Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
 integracije v kompleksni
 Z ∞ ravnini
 f (x ) dx , Konformne preslikave
 −∞
 kjer je f realna racionalna funkcija ene
 spremenljivke, katere imenovalec ima vsaj za dva
 viˇsjo stopnjo kot ˇstevec (!), integracijsko obmoˇcje
 pa je nujno enako (−∞, ∞).
 Zahteva o razliki stopenj imenovalca in ˇstevca
 zagotavlja konvergenco danega posploˇsenega
 integrala.
 6 / 12
## p7
Matematika III
 5. Kompleksna
 analiza
 Teorija residuov
 Raˇcunanje realnih
Dan realni integral primerjajmo s kompleksnim integralov s pomoˇcjo
 integracije v kompleksni
 ravnini
integralom podobne oblike
 Konformne preslikave
 I
 f (z) dz,
 C
kjer je z ∈ C, odsekoma gladka in sklenjena
krivulja C pa obkroˇzi vse singularne toˇcke funkcije
f v zgornji polravnini kompleksne ravnine.
 7 / 12
## p8
Matematika III
Naj bo krivulja C = [−R, R] ∪ C˜R, kjer je C˜R
polkroˇznica v zgornji polravnini z dovolj velikim 5. Kompleksna
 analiza
polmerom R ∈ R.
 Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
 integracije v kompleksni
 ravnini
Tedaj velja: Konformne preslikave
 I Z R Z
 f (z) dz = f (x) dx + f (z) dz
 C −R C˜R
 = 2πi X
 Resz=zk f (z)
 polkrog,
 omejen s C
Zahteva o razliki stopenj imenovalca in ˇstevca
zagotavlja konˇcno mnogo singularnih toˇck
kompleksne funkcije f = f (z) v celotni kompleksni
ravnini.
 8 / 12
## p9
Matematika III
 5. Kompleksna
 analiza
Pokaˇzemo lahko Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
 integracije v kompleksni
 Z ravnini
 lim f (z ) dz = 0, Konformne preslikave
 R→∞
 C˜R
iz ˇcesar sledi izraˇcun realnega integrala z residui:
 Z ∞
 X
 f (x) dx = 2πi
 Resz=zk f (z).
 −∞
 zgornja
 polravnina
 9 / 12
## p10
Matematika III
 5. Kompleksna
Konformne preslikave analiza
 Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
 integracije v kompleksni
 ravnini
 Konformne preslikave
Deﬁnicija. Preslikavo f : D → C, D ⊆ C, ki ohranja
kote in smisel vrtenja (orientacijo), imenujemo
konformna.
Cˇe imamo dve krivulji C1 in C2 skozi toˇcko z0 ∈ C,
katerih tangenti oklepata kot α v z0, potem sliki f (C1) in
f (C2) v toˇcki f (z0) oklepata isti kot α in smisel vrtenja
se ohranja.
 10 / 12
## p11
Matematika III
 5. Kompleksna
 analiza
 Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
Deﬁnicija. Preslikavo f : D → C, D ⊆ C, ki ohranja integracije v kompleksni
 ravnini
kote, smisel vrtenja (orientacijo) pa obrne, imenujemo Konformne preslikave
antikonformna.
Primer. Konjugiranje oziroma zrcaljenje ˇcez realno os,
f (z) = z, je antikonformno.
 11 / 12
## p12
Matematika III
 5. Kompleksna
 analiza
Izrek. Naj bo f : D → C, D ⊆ C, analitiˇcna preslikava. Teorija residuov
 Raˇcunanje realnih
 integralov s pomoˇcjo
Potem je f konformna v vseh toˇckah obmoˇcja D razen v integracije v kompleksni
 ravnini
toˇckah, v katerih velja f ′(z ) = 0. Konformne preslikave
Analitiˇcna preslikava, katere odvod je od 0 razliˇcen, je
torej konformna preslikava (ohranja kote in smisel
vrtenja).
Primer. Konformne preslikave: ez, Az + B.
 12 / 12
