## p1
Univerza v Ljubljani
 Fakulteta za elektrotehniko
DIGITALNE STRUKTURE in
 DIGITALNA TEHNIKA
 ZBIRKA REŠENIH NALOG
 Matej Reberšek
 Tadej Kotnik
 2022
## p2
_____________________________________________________
CIP - Kataložni zapis o publikaciji
Narodna in univerzitetna knjižnica, Ljubljana
004.31(075.8)(076.2)
REBERŠEK, Matej
 Digitalne strukture in digitalna tehnika : zbirka rešenih nalog / Matej
Reberšek, Tadej Kotnik ; [izdajatelj] Fakulteta za elektrotehniko. - 1. izd.
- Ljubljana : Založba FE, 2022
ISBN 978-961-243-443-4
COBISS.SI-ID 124117507
_____________________________________________________
Copyright © 2022 Založba FE. All rights reserved.
Razmnoževanje (tudi fotokopiranje) dela v celoti ali po delih
brez predhodnega dovoljenja Založbe FE prepovedano.
Recenzentka: izr. prof. dr. Alenka Maček Lebar
Založnik: Založba FE, Ljubljana
Izdajatelj: UL Fakuleta za elektrotehniko, Ljubljana
Urednik: prof. dr. Sašo Tomažič
Natisnil: Prima IP d.o.o.
Naklada: 400 izvodov
1. izdaja
## p3
V spomin GORAZDU PUCIHARJU
## p4
## p5
Predgovor
Pričujoča zbirka rešenih nalog je nastala predvsem kot pripomoček študentom
elektrotehnike  pri  predmetih  Digitalne  strukture  (2.  letnik  univerzitetnega
študija)  in  Digitalna  tehnika  (2.  letnik  visokošolskega  strokovnega  študija)  na
Fakulteti za elektrotehniko Univerze v Ljubljani. Kljub temu pa sva se jo trudila
napisati na dovolj splošen način, da ne zahteva posebnih predznanj in bo kot
taka v pomoč tudi komur koli drugemu, ki bi želel spoznati osnove analize in
sinteze preprostih digitalnih struktur.
Zbirka je sestavljena iz štirih poglavij, v katerih obravnavamo Booleovo algebro,
kombinacijska vezja, pojav hazarda v teh vezjih in sinhronska sekvenčna vezja.
Vsako  poglavje  se  prične  s  kratkim  splošnim  uvodom,  sledi  sklop  nalog  s
celotnimi rešitvami in podrobno razlago le‐teh, kjer so prve naloge preproste,
sledijo  pa  jim  nekoliko  zahtevnejše.  Na  koncu  vsakega  poglavja  je  še  sklop
dodatnih  nalog,  pri  katerih  je  podana  končna  rešitev,  pot  do  te  pa  je
prepuščena bralcu.
Zahvaljujeva  se  vsem  študentom,  ki  so  zbirko  uporabljali  v  preteklih  letih  in
opozorili na nekatere napake. Še posebej pozorno in kritično jo je prebrala Lea
Retelj.  Ker  gre  za  prvo  tiskano  izdajo  te  zbirke,  je  v  njej  verjetno  še  vedno
kakšna pomanjkljivost.
V Ljubljani, oktobra 2011
  Gorazd Pucihar
  Tadej Kotnik
V digitalnem ponatisu prve tiskane izdaje sem v zbirki popravil nekaj napak in
dopolnil  nekaj  razlag.  Vsakomur,  ki  me  bo  opozoril  na  kakšno  še  neodkrito
napako, nedoslednost ali nerazumljiv del besedila, se že vnaprej zahvaljujem.
Za vprašanja, komentarje in pripombe sem dosegljiv po e‐pošti in na vajah.
V Ljubljani, oktobra 2015
  Matej Reberšek (matej.rebersek@fe.uni-lj.si)
## p6
V novi izdaji sva v zbirki napisala poglavje Jezik za opis digitalnih vezij – VHDL.
V Ljubljani, oktobra 2022
  Matej Reberšek
  Tadej Kotnik
## p7
Kazalo
 1.  Booleova algebra  ................................................................... 1
 1.1  Postulati in teoremi  ............................................................................. 1
 1.2  Realizacija Booleovih funkcij z logičnimi vrati  ..................................... 4
 1.3  Dodatne naloge  ............................................................................... 26
 2.  Kombinacijska vezja  ............................................................. 33
 2.1  Uvod ................................................................................................... 33
 2.2  Kodirniki in dekodirniki ...................................................................... 33
 2.3  Multipleksorji in demultipleksorji ...................................................... 39
 2.4  Seštevalniki in odštevalniki ................................................................ 47
 2.5  Primerjalniki ....................................................................................... 53
 2.6  Programirljiva kombinacijska vezja .................................................... 55
 2.7  Dodatne naloge  ................................................................................. 63
 3.  Hazard v logičnih vezjih  ........................................................ 71
 3.1  Uvod ................................................................................................... 71
 3.2  Dodatne naloge  ................................................................................. 83
 4.  Sinhronska sekvenčna vezja .................................................. 89
 4.1  Uvod ................................................................................................... 89
 4.2  Osnovne spominske celice ................................................................. 90
 4.3  Izvedbe sinhronskih sekvenčnih vezij  ................................................ 97
 4.4  Dodatne naloge ................................................................................ 134
 5.  Jezik za opis digitalnih vezij – VHDL ....................................  143
 5.1  Uvod ................................................................................................. 143
 5.2  Operatorji ......................................................................................... 148
 5.3  Pogojni in izbirni stavki ..................................................................... 153
 5.4  Sekvenčna vezja ............................................................................... 157
 5.5  Dodatna naloga ................................................................................ 163
   Literatura  ……………………………………………………………………….. 165
## p8
## p9
1. Booleova algebra
 1
1. Booleova algebra
1.1 Postulati in teoremi
Analiza  digitalnih  vezij  temelji  na  pravilih  Booleove  algebre,  ki  jo  je  osnoval
George  Boole  leta  1854.  Vsebuje  nabor  matematičnih  pravil,  ki  določajo
dvovrednostni, oz. binarni sistem števil, sestavljen iz ničel ("0") in enic ("1").
Booleova  funkcija  je  matematična  funkcija,  ki  vsebuje  binarne  spremenljivke
(npr. A, B, C, x1, x2, x3), ter tri logične operacije: logično seštevanje (" A + B ",
OR), logično množenje ("A B" , AND) in negacijo (" A ", NOT).
Osnovni postulati oz. aksiomi Booleove algebre so:
 (A1)  X = 0, če velja X ≠ 1   (A1')   X = 1, če velja X ≠ 0
 (A2)  če je X = 0, je  X = 1   (A2')   če je X = 1, je  X = 0
 (A3)  0 0=0   (A3')   1+1=1
 (A4)  1 1=1   (A4')   0+0=0
 (A5)  0 1=1 0=0   (A5')   1+0=0+1=1
Zgornjih pet postulatov popolnoma določa Booleovo algebro, z njimi pa lahko
dokažemo naslednje teoreme:
## p10
2   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Teoremi z eno spremenljivko:
 (T1)  X+0=X (T1')  X1=X
 (T2)  X+1=1  (T2')  X 0=0
 (T3)  X +X =X   (T3')  X X=X
 (T4)  X+X =1  (T4')  X X =0
 (T5)  X=X
Teoremi z več spremenljivkami:
 (T6)   X + Y = Y +X
 Komutativnost
 (T6')  X Y =Y X
 (T7)   ( X + Y)+ Z=X+(Y + Z )
 Asociativnost
 (T7')  (X Y )Z=X (Y Z)
 (T8)   X (Y + Z)=X Y+X Z
 Distributivnost
 (T8')  X +Y Z=( X + Y) ( X + Z)
 (T9)   X+X Y =X
 (T9')  X ( X + Y)=X
 (T10)   X Y+X Y =X
 (T10')  ( X + Y) ( X + Y)= X
 (T11)   X Y+X Z +Y Z = X Y+X Z
 (T11')  ( X + Y) (X + Z) (Y + Z)=( X + Y) ( X+ Z)
 (T12)   X Y = X+Y   De Morganova
 (T12')  X +Y =X Y   teorema
Če si natančno pogledamo zgornje teoreme, vidimo, da so podani v parih in da
vsak teorem lahko dobimo iz drugega teorema v paru z zamenjavo operatorjev
"+" in "∙" ter "0" in "1". Tej lastnosti pravimo dualnost.
## p11
1. Booleova algebra
 3
Naloga 1.1
S pravili Booleove algebre poenostavite naslednje izraze:
 a) A +A B
 b) A B C +A B C
 c) C D E+C D E +C D F
 d) X Y Z +A B +X Y+0+A B C
 a) A +A B =A(1+ B)=A(1)=A
 b) A B C +A B C=A B (C + C)=A B(1)=A B
 c) C D E +C D E+C D F = C D (E +E+F)= C D (1+F)= C D (1)= C D
 d) X Y Z +A B +X Y+0+A B C=X Y ( Z+1)+A B(1+ C)=X Y +A B
Naloga 1.2
Pri  poenostavitvi  spodnjega  izraza  s  pravili  Booleove  algebre  je  prišlo  do
napake. Poiščite napako in zapišite pravilno rešitev.
 A B +A (B + C)
 =A B +A B +C=
 =A B+ C
Napaka je v drugi vrstici. Izraz pravilno poenostavimo takole:
 =A B +A B +A C=
 =A B +A C=
 =A (B + C)
Naloga 1.3
S pravili Booleove algebre poenostavite naslednja izraza:
 a) f ( A, B, C)=A B +B (B + C)+B C
 b) f ( A,, E)=A B +A B C D +A B D E +A B C E +A B C E
## p12
4   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 a) f=A B +B B +B C+B C
 =A B + B +B C+B C=
 =B ( A+1+ C)+B C=
 = B +B C =          uporabimo T8'
 =(B + B) (B + C)=
 = B +C
 b)  f= A B(1+C D +D E)+A C E(B +B)=
 =A B+A C E
 Naloga 1.4
 Pri poenostavljanju naslednjih izrazov uporabite De Morganov teorem:
 a) f ( A , B , C)=A B + A C
 b) f ( X , Y , Z)= X Y Z Y
 a) f=A B A C=A B A C=A B C
 b) f = X Y Z +Y = X Y Z +Y = (Y + Y ) (X Z + Y )= X Z +Y
 
 uporabimo T8'
1.2 Realizacija Booleovih funkcij z logičnimi vrati
Booleova algebra nam omogoča, da preverjamo veljavnost izjav ("drži/ne drži",
"True/False",  logična  "1/0",  visok/nizek  napetostni  nivo).  Izjave  lahko  nato
povezujemo  v  nove  izjave  in  preverjamo  njihovo  pravilnost.  Primer  takšne
izjave bi bil: "Naprava naj se zažene, ko sta hkrati vklopljeni stikali A in B, ali pa
ko je stikalo C izklopljeno". To izjavo lahko zapišemo v obliki Booleove funkcije
kot:
 f =A B +C .
Zaradi lažjega zapisa bomo v nadaljevanju operator konjunkcije ("∙") v enačbah
izpuščali (razen, ko bomo konjunkcijo želeli posebej poudariti), tako da bo zapis
"AB"  dejansko  predstavljal  "A B".  Če  želimo  zgraditi  vezje,  ki  krmili  to
napravo, posamezne operatorje v funkciji nadomestimo z osnovnimi logičnimi
vrati  (Slika  1.1).  Logična  vrata  potem  med  seboj  povežemo  v  logično
## p13
1. Booleova algebra
 5
(digitalno/odločitveno) vezje tako, kot to določa Booleova funkcija (Slika 1.2).
Takšno digitalno vezje ima na vhodu Booleove spremenljivke, stikala A, B, C, na
izhodu pa Booleovo funkcijo f, ki zavzame vrednost 1 takrat, ko so izpolnjeni
pogoji v izjavi  f=A B +C , v ostalih primerih pa zavzame vrednost 0.
 Slika 1.1 Osnovna logična vrata.
 Slika 1.2 Primer logičnega vezja, ki preko stikal krmili napravo.
Delovanje  vezja  lahko  opišemo  analitično  (z  Booleovo  funkcijo),  grafično  (s
shematskim prikazom logičnega vezja) ali s pravilnostno tabelo. Za vezje s Slike
1.2 pravilnostno tabelo zapišemo tako, da na levo stran tabele vpišemo vhode
– Booleove spremenljivke A, B, C, na desno pa izhode – vrednosti funkcije f.
Funkcija  ima  vrednost  1  takrat,  ko  spremenljivki  A  in  B  hkrati  zavzameta
vrednost 1 (ne glede na vrednost C), ali pa ko je C enak 0 (ne glede na vrednosti
A in B):
 A  B  C  f
 0  0  0  1
 0  0  1  0
 0  1  0  1
 0  1  1  0
 1  0  0  1
 1  0  1  0
 1  1  0  1
 1  1  1  1
## p14
6   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Naloga 1.5
Podani funkciji zapišite v obliki pravilnostne tabele:
 a) f ( A, B)=A +AB
 b) f (x 1 ,x2 ,x3)=x1 (x1+x1 x2+x3 )
 a) Funkcija zavzame vrednost 1 takrat, ko bo spremenljivka A = 1, ali ko
 bosta  A  =  1  in  B  =  0.  Pri  vseh  ostalih  vrednostih  spremenljivk  bo
 vrednost funkcije 0.
 A  B  f
 0  0  0
 0  1  0
 1  0  1
 1  1  1
 Če bi pred tem izraz poenostavili, bi ugotovili, da je f(A,B) = A, torej
 bo f = 1, ko bo A = 1, kar je razvidno tudi iz tabele.
 b) Če funkcijo poenostavimo, dobimo:
 f=x1x1+x1x1x2+x1 x3=0+0+x1 x3=
 =x1x3
 Pravilnostna tabela:
 x1  x2  x3  f
 0  0  0  0
 0  0  1  0
 0  1  0  0
 0  1  1  0
 1  0  0  0
 1  0  1  1
 1  1  0  0
 1  1  1  1
 Poenostavitev je spet razvidna tudi iz tabele. Od originalnih spremenljivk
 vsebuje  poenostavljena  funkcija  spremenljivki  x1  in  x3.  Pri  realizaciji
 funkcije z logičnimi vrati tako spremenljivke x2 na vhod vezja ni potrebno
 pripeljati.
## p15
1. Booleova algebra
 7
 Naloga 1.6
 Zgraditi želimo vezje, ki bo dalo na izhodu enico takrat, ko bosta sklenjeni
 stikali A in B, ali ko stikalo B ne bo sklenjeno, ali ko bo stikalo A sklenjeno in C
 razklenjeno. Zapišite izhodno enačbo, pravilnostno tabelo in narišite vezje.
Na podlagi besedila poskušajmo zapisati izhodno enačbo logičnega vezja:
 f ( A, B, C)=AB + B +AC =
                 =( A + B )(B + B)+AC =A + B +AC =
                 = A(1+ C)+B=A + B
Zapišimo tabelo in narišimo vezje:
 A  B  C  f
 0  0  0  1
 0  0  1  1
 0  1  0  0
 0  1  1  0
 1  0  0  1
 1  0  1  1
 1  1  0  1
 1  1  1  1
Zaradi preglednosti vrat NOT (negatorje) ponavadi ne rišemo v sheme vezij, na
vhode pa pripeljemo kar negirane spremenljivke:
 Naloga 1.7
 Poimenujte logična vrata, zapišite izhodne enačbe in pravilnostne tabele.
                  a)                       b)  c)
## p16
8   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 a) AND:  f=A B    b) NOR:  f = A +B                c) XOR:  f =A B
 
 A  B  f  A  B  f  A  B  f
 0  0  0  0  0  1  0  0  0
 0  1  0  0  1  0  0  1  1
 1  0  0  1  0  0  1  0  1
 1  1  1  1  1  0  1  1  0
 ▄
Funkcije  AND,  NOR  in  XOR  so  le  tri  od  šestnajstih  možnih  funkcij  dveh
spremenljivk.  Nekaj  najpomembnejših  funkcij  je  predstavljenih  v  naslednji
tabeli:
 A  1  1  0  0  oznaka  opis
 B  1  0  1  0
 f1  0  0  0  1  AB = A +B  negacija disjunkcije, NOR
 f3  0  0  1  1  A  negacija A
 f5  0  1  0  1  B  negacija B
 f6  0  1  1  0  AB=A B +A B  XOR, vsota po modulu 2
 f7  0  1  1  1  AB=A B  negacija konjunkcije, NAND
 f8  1  0  0  0  A B  konjunkcija, AND
 AB=AB=
 f9  1  0  0  1    ekvivalenca, NXOR
 =A B +A B
 f14  1  1  1  0  A+B  disjunkcija, OR
 ▄
 Naloga 1.8
 Določite vrednost naslednjih izrazov:
 a) x 0
 b) x 1
 c) xy
 d) x y
## p17
1. Booleova algebra
 9
 a) x0=x0+x1=x
 b) x1=x1+x0=x
 c) xy =x y +x y=xy
 d)
 xy=xy=xy
 Naloga 1.9
 S pravili Booleove algebre dokažite ali ovrzite veljavnost naslednjih izrazov:
 a) x1+x2 =(x1+x3)(x1+x2) +x2x3
 b) x1=(x1 x2+x1 x2)x2
 c) (x1x2)x1=(x1x2)(x 1+x2)
 a) Poenostavimo izraz na desni strani enačaja:
 (x1+x3)(x1+x2)+x 2x3 =x 1x1+x 1x3+x 1x2+x 2x3+x 2x3 =
 =x1+x 1x3+x 1x2+x 2(x3+x3)=x1(1 +x3+x2) +x21=x1+x2
 Dobili smo enak izraz kot na levi strani enačaja.
 b) Izraz na desni strani enačaja se glasi:
 (x1 x2+x1 x2)x2=(x 1 (x2+x2))x2=x1x2
 Izraza na obeh straneh enačbe se razlikujeta.
 c) Leva stran enačbe:
 (x1x2)x1=(x1x2+x1x2)x1=(x1x2+x1x2)+x1=
 =x1(1+x2)+x1x2=x1+x1x2=(x1+x1)(x1+x2)=(x1+x2)=x1x2
 Desna stran enačbe:
 (x1x2)(x1+x2)=(x 1x2+x 1x2)(x1+x2)=(x 1x 1x2+x 1x 1x2+x 1x 2x2+x 1x 2x2)=
                              =x 1x2 +x 1x2
 Izraza na obeh straneh enačbe se razlikujeta.
## p18
10   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Naloga 1.10
Določite funkcijo f na izhodu vezja in zapišite pravilnostno tabelo zanjo.
 f ( A, B , C)=AB (B + C)=( A + B )(B + C)=AB +BB +AC +BC=
                =AB +AC +BC=AB +AC (B + B)+BC=AB +ABC +ABC +BC=
                =AB(1+ C)+BC(1+ A)=AB +BC
 Pravilnostna tabela:
 A  B  C  f
 0  0  0  0
 0  0  1  1
 0  1  0  0
 0  1  1  0
 1  0  0  0
 1  0  1  1
 1  1  0  1
 1  1  1  1
Naloga 1.11
Narišite vezje za naslednjo funkcijo:
 f (x 1 ,x2 ,x3)=x1 x2 x3+x1 x2 x3+ x1 x2 x3+x1 x2 x3
Podajte  najmanjše  število  čipov,  s  katerimi  lahko  vezje  realizirate  na
protoboardu in poiščite njihove oznake.
## p19
1. Booleova algebra
 11
Če želimo funkcijo realizirati z minimalnim številom čipov, jo moramo najprej
poenostaviti:
 f (x1 ,x2,x3)=x1x 2x3+x 1x 2x3+x 1x 2x3+x1 x 2x3+x1 x 2x3 =
                     =x1 x 3(x2+x2)+x 2x 3(x1+x1)+x1 x 2x3 =
                    =x1 x3+x 2x3+x1 x 2x3
Vezje:
Za realizacijo vezja na protoboardu potrebujemo dvoje dvovhodnih vrat AND
(npr. 74HC08), ena trivhodna vrata AND (npr. 74HC11), ena trivhodna vrata OR
(npr. 74HC4075) in troje vrat NOT (npr. 74HC04). Če bi vsak čip vseboval le ena
logična vrata, bi za realizacijo zgornjega vezja potrebovali kar sedem čipov. Ker
pa večina čipov vsebuje po več logičnih vrat istega tipa (Slika 1.3), lahko vezje
zgradimo  s  štirimi  različnimi  čipi:  dvovhodnim  AND,  trivhodnim  AND,
trivhodnim NOR in NOT.
Če  dvovhodni  AND  nadomestimo  s  trivhodnim,  pri  čemer  odvečni  vhod
vežemo na logično 1 (saj velja  A B =A B1), se znebimo čipa z dvovhodnimi
vrati, število čipov v vezju pa zmanjšamo na tri. Kot bomo videli v nadaljevanju,
je  mogoče  število  čipov  v  vezju  še  dodatno  zmanjšati,  če  za  realizacijo
uporabimo logična vrata NAND ali NOR.
## p20
12   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 74HC08  74HC11  74HC4075  74HC04
 Slika 1.3 Logična vrata v različnih čipih.
 Naloga 1.12
 Poiščite popolno in minimalno disjunktivno in konjunktivno normalno obliko
 funkcije,  podane  s  pravilnostno  tabelo,  in  narišite  vezje,  ki  bo  vsebovalo
 minimalno število logičnih vrat.
   x1  x2  x3  f
 0  0  0  0
 0  0  1  1
   0  1  0  1
 0  1  1  1
 1  0  0  0
 1  0  1  1
   1  1  0  0
 1  1  1  0
Iz  pravilnostne  tabele  dobimo  analitični  izraz  za  funkcijo  tako,  da  zapišemo
vsoto  tistih  produktov  vseh  vhodnih  spremenljivk,  pri  katerih  ima  funkcija
vrednost 1. Iz tabele sledi, da bo to takrat, ko bo x1 = 0 in x2 = 0 in x3 = 1 (takrat
bo  x1 x2x3 = 1), ali ko bo x1 = 0 in x2 = 1 in x3 = 0 (takrat bo  x1 x2x3 = 1), ali ko bo
x1 = 0 in x2 = 1 in x3 = 1 (takrat bo  x1 x2x3 = 1), ali ko bo x1 = 1 in x2 = 0 in x3 = 1
(takrat bo x1 x2x3 = 1), oziroma zapisano z enačbo:
 f ( x1 ,x2 ,x3)=x1 x2x3+x1 x2x3+x1 x2x3+x1 x2x3
## p21
1. Booleova algebra
 13
Funkcijo smo zapisali v obliki vsote produktov spremenljivk, oz. v disjunktivni
obliki. Kadar vsak posamezni produkt funkcije v disjunktivni obliki vsebuje vse
vhodne spremenljivke, pravimo, da je funkcija zapisana v popolni disjunktivni
obliki,  posamezne  produkte  funkcije  pa  imenujemo  mintermi  (mi).  Pri  tem
indeks  i  označuje  binarno  vrednost  produkta,  zapisano  desetiško  (npr.  m3  =
x1 x 2x3 = 011(2) =3(10) ).
Če  funkcijo  poenostavimo  v  največji  možni  meri,  dobimo  minimalno
disjunktivno obliko, ki jo ponavadi uporabimo, kadar gradimo vezje (takrat bo
namreč število logičnih vrat najmanjše):
 f (x 1 ,x2 ,x3)=x2x3 (x1+x1)+x1 x2 (x3+x3)=x1 x2+x2x3
Kadar  je  funkcija  zapisana  v  disjunktivni  obliki,  jo  vedno  lahko  realiziramo  v
dveh nivojih, pri čemer negatorjev ne štejemo v nivoje (Slika 1.4 – levo). Takim
funkcijam  pravimo,  da  so  zapisane  v  popolni  ali  minimalni  disjunktivni
normalni obliki (PDNO oz. MDNO). Za primerjavo zapišimo isto funkcijo še v
eni od nenormalnih oblik in narišimo vezje (Slika 1.4 – desno):
 f (x1 ,x2 ,x3)=x1 (x2x3+x2x3)+x3 (x1x2+x1 x2)
 Slika 1.4 Dvonivojska (normalna) in večnivojska (nenormalna)
 realizacija iste funkcije.
Zaradi  zakasnitev  logičnih  vrat  v  praksi  funkcije  največkrat  realiziramo
dvonivojsko.  V  tem  primeru  imajo  namreč  signali,  ki  potujejo  skozi  vezje,
najmanj  zakasnitev,  posledično  pa  je  manjša  tudi  verjetnost  pojava  začasnih
nepravilnih vrednosti izhoda – hazarda (več o hazardu v poglavju 3).
## p22
14   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Drugačen,  a  popolnoma  enakovreden  zapis  funkcije  dobimo,  če  najprej
zapišemo  njeno  negirano  vrednost,  kar  storimo  tako,  da  iz  tabele  zapišemo
minterme, pri katerih ima funkcija vrednost 0:
 f (x1 ,x2 ,x3)=x1 x 2x3+x1 x 2x3+x1x 2x3+x1x2 x 3.
Obe strani enačbe nato negiramo:
 f (x1 ,x2,x3)= f =x1 x 2x3+x1 x 2x3+x 1x 2x3+x 1x 2x3 =
                           =x1 x 2x3x1 x 2x3x1 x 2x3x1 x 2x3 =
                           =(x1+x2+x3) (x1+x2+x3) (x1+x2+x3) (x1+x2+x3)
Funkcija je sedaj zapisana v obliki produkta vsot, oz. v konjunktivni obliki. Ker
vsak člen vsebuje vse vhodne spremenljivke, pravimo, da je funkcija zapisana v
popolni konjunktivni obliki, posamezne člene pa imenujemo makstermi (Mi,
npr. M4 =  x1+x2 +x3 , ker število 4 binarno zapišemo kot 100).
Uporabimo  pravila  Booleove  algebre  (teorem  T8':  A +BC=(A + B) (A + C ))  in
funkcijo poenostavimo:
 f (x1 ,x2 ,x3)=(x1+(x2+x3)) (x1+(x2+x3)) ((x1+x2)+x3) ((x1+x2)+x3)=
                      =(x1x1 +(x2 +x3)) ((x1 +x2)+x 3x3)=
                      =(x2 +x3) (x1 +x2)
Poenostavljena funkcija je zapisana v minimalni konjunktivni obliki. Narišimo
še vezje:
 Slika 1.5 Dvonivojska realizacija funkcije v konjunktivni obliki.
Ker  nam  tudi  konjunktivna  oblika  funkcije  vedno  omogoči  dvonivojsko
(normalno)  realizacijo  vezja  (slika  1.5),  pravimo,  da  je  funkcija  zapisana  v
popolni oz. minimalni konjunktivni normalni obliki (PKNO oz. MKNO).
Konjunktivna in disjunktivna oblika sta dva različna načina zapisa iste funkcije.
To lahko dokažemo tako, da odpravimo oklepaje v MKNO zapisu funkcije:
## p23
1. Booleova algebra
 15
 fMKNO =(x2+x3) (x1+x2)=x 1x2+x1 x3+x 2x2+x 2x3 =
           = x1 x2 +x1 x3 +x 2x3 = x1 x2 +x 1x 3(x2 +x2) +x 2x3 =
           = x1 x2 +x1 x 2x3 +x 1x 2x3 +x 2x3 =
           = x1 x2(1 +x3)+x 2x3(1 +x1)=
           = x1 x2 +x 2x3 = fMDNO
V  praksi  ponavadi  uporabimo  tisto  obliko  zapisa,  pri  kateri  je  realizacija
optimalna s stališča števila vrat in števila vhodov. Paru števil {A, B}, pri čemer je
A  število  vseh  vhodov,  B  pa  število  vseh  logičnih  vrat  v  vezju,  pravimo
realizacijski par.
 ▄
Funkcije  zapisane  v  obliki  PDNO  ali  PKNO  so  največkrat  zelo  obsežne,  za
njihovo realizacijo pa bi potrebovali veliko število logičnih vrat. Zato jih želimo
čim bolj poenostaviti. Eno od metod za poenostavljanje smo že spoznali, to je
poenostavljanje  s  pravili  Booleove  algebre,  ki  pa  je  največkrat  zamudno.  Pri
razmeroma majhnem številu vhodnih spremenljivk (nekje do pet), funkcije raje
poenostavljamo  z  grafičnimi  metodami,  s  t.i.  Karnaughovimi  ali  Veitchevimi
diagrami.  Sestavljeni  so  iz  pravokotnih  polj,  ki  jih  pokrivajo  različne  vhodne
spremenljivke, posamezno polje pa predstavlja en minterm. V ustrezna polja
diagramov  zato  vpisujemo  enice,  kot  je  za  primer  funkcije
f ( x1 ,x2 ,x3)=x1 x2x3+x1 x2x3+x1 x2x3+x1 x2x3 prikazano na Sliki 1.6:
       x1x2
   x1
     00  01  11  10
 0  1  0  1  0  x2  1  1  0  0
 x3
 1  1  0  1  0    0  0  1  1
       x3
 Slika 1.6 Primer Karnaughovega in Veitchevega diagrama za funkcijo treh spremenljivk. Enice
 predstavljajo minterme funkcije  f (x1,x2 ,x3) = x 1x 2x3+ x 1x 2x3+ x 1x 2x3+ x 1x 2x 3.
Funkcijo poenostavimo tako, da združujemo skupine po 2N sosednjih enic (torej
2,  4,  8,  16,  …),  ki  se  nahajajo  v  pravokotnem  območju  in  zapišemo,  katere
vhodne  spremenljivke  pokrivajo  ta  območja.  Pri  tem  izhajamo  iz  teorema:
AB +AB = A .  V  diagramu  na  Sliki  1.6  imamo  dve  pravokotni  območji,  vsako
območje pa pokriva dve enici. Poenostavljen izraz se torej glasi:
 f (x 1 ,x2 ,x3)=x1 x2+x1 x2
## p24
16   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Bolj  podrobna  pravila  poenostavljanja  bomo  predstavili  v  nalogah.  V
nadaljevanju bomo za minimizacijo večinoma uporabljali Karnaughov diagram,
razen če bo drugače predpisano. Karnaughovi diagrami za eno, dve, tri in štiri
spremenljivke  so  prikazani  na  Sliki  1.7.  Poleg  analitičnih  in  grafičnih  metod
obstajajo  tudi  numerične  metode  za  poenostavljanje  funkcij.  Najbolj  znana
med  njimi  je  Quine‐McCluskeyeva  metoda,  ki  jo  uporabljajo  današnji
računalniški programi za načrtovanje vezij.
 x1       x1         x1x2
 0  1      0  1      00  01  11  10
 m0  m1  0  m0  m2  00  m0  m4  m12  m8
 x2
 1  m1  m3  01  m1  m5  m13  m9
 x3x4
       x1x2
 11  m3  m7  m15  m11
     00  01  11  10
 10  m2  m6  m14  m10
 0  m0  m2  m6  m4
 x3
 1  m1  m3  m7  m5
 Slika 1.7 Primeri Karnaughovih diagramov za eno, dve, tri in štiri spremenljivke.
 Naloga 1.13
 Poenostavite funkciji, podani s Karnaughovim diagramom.
 a)  b)
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 0  1  1  1  0  00  1  1  0  0
 x3
 1  1  0  0  0  01  1  1  0  0
 x3x4
 11  0  1  1  0
 10  1  0  0  1
 a) Poenostavljeno funkcijo dobimo tako, da obkrožimo sosednje enice v
 diagramu, in sicer tako, da uporabimo najmanj pravokotnih območij, ki
 bodo pokrila vse enice:
## p25
1. Booleova algebra
 17
       x1x2
     00  01  11  10
 0  1  1  1  0
 x3
 1  1  0  0  0
 f (x 1 ,x2 ,x3)=x1 x2+x2x3
 b) Kadar imamo možnost, vedno povežemo čim več enic skupaj. Pri tem
 pazimo, da povežemo le 1, 2, 4, 8,… enic v eno pravokotno območje.
 Tudi enici na dnu diagrama lahko povežemo, saj sta sosednji.
       x1x2
     00  01  11  10
 00  1  1  0  0
 01  1  1  0  0
 x3x4
 11  0  1  1  0
 10  1  0  0  1
 f (x 1 ,x2 ,x3 ,x4)=x1x3+x2x3x4+ 2 3 4
 x x x
 Naloga 1.14
 Funkciji,  podani  v  obliki  Karnaughovega  diagrama,  zapišite  v  minimalni
 disjunktivni in konjunktivni obliki.
 a)  b)
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 0  1  1  1  0  00  1  1  0  1
 x3
 1  0  0  1  1  01  1  1  0  1
 x3x4
 11  0  1  1  1
 10  1  0  0  1
## p26
18   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Posamezno enico v diagramu lahko obkrožimo večkrat, vendar mora ostati v
vsakem obkroženem paru vsaj ena enica, ki je obkrožena samo enkrat.
 a) Enice lahko povežemo na dva načina, s čimer dobimo dve enakovredni
 rešitvi:
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 0  1  1  1  0  0  1  1  1  0
 x3  x3
 1  0  0  1  1  1  0  0  1  1
 fMDNO(x 1 ,x2 ,x3)=x1x3+x1 x2+x1x3   fMDNO(x 1 ,x2 ,x3)=x1x3+x2x3+x1x3
 MKNO obliko funkcije dobimo, če povežemo minterme, pri katerih ima
 funkcija vrednost 0, nato pa funkcijo negiramo:
       x1x2
     00  01  11  10
 0  1  1  1  0
 x3
 1  0  0  1  1
 f MKNO(x1 ,x 2,x3)= x1 x3 + x1x2 x3
 f MKNO = fMKNO = x1 x3 +x1 x2 x3 =(x1x3) (x1x 2x3)=(x1 + x3)(x1 + x2 + x3)
 b) Poiščimo še MDNO in MKNO obliko funkcije za drugi diagram. Ponovno
 se držimo pravila, da poskušamo povezati čim več enic. Upoštevamo
 še, da so sosednje tudi vse štiri enice na robovih diagrama:
       x1x2
     00  01  11  10
 00  1  1  0  1
 01  1  1  0  1
 x3x4
 11  0  1  1  1
 10  1  0  0  1
## p27
1. Booleova algebra
 19
 fMDNO(x1 ,x2 ,x3 ,x4)=x1x3+x1x2+x2x4+x2x3x4
 f MKNO(x1 ,x2 ,x 3,x4)= x1 x2 x3 + x2 x 3x4 + x1x2 x 3x4 =
 f MKNO = fMKNO = x1 x2 x3 + x 2x 3x4 +x1x2 x 3x4 =(x1x2 x3) (x2 x 3x4) (x1x2 x 3x4)=
                         =(x1 +x2 +x3)(x2 +x3 +x4)(x1 +x2 +x3 +x4)
Pokažimo na tem primeru še, kako izgleda napačno obkroževanje enic:
       x1x2
     00  01  11  10
 00  1  1  0  1
 01  1  1  0  1
 x3x4
 11  0  1  1  1
 10  1  0  0  1
 f (x1 ,x2 ,x 3,x4)=x1x3+x1x2+x2 x4+x2 x 3x4+ x1x 2x4
 
 odvečen  člen
Ker  sta  obe  enici  v  produktu  x1 x2x4   obkroženi  dvakrat,  ta  produkt  predstavlja
odvečen  člen.  Oblika  funkcije  ni  več  minimalna,  tak  način  obkroževanja  pa
uporabljamo le v primerih, ko želimo preprečiti pojav hazarda v vezju (Poglavje 3).
 Naloga 1.15
 Z uporabo Karnaughovega diagrama poenostavite podano funkcijo.
 f (x1 ,x2 ,x3)= 0, 2, 3, 7
Iz  zapisa  najprej  ugotovimo,  da  je  funkcija  podana  v  obliki  produkta
makstermov.  Simbol  Π  namreč  označuje  produkt,  številke  pa  indekse
posameznih makstermov: M0, M2, M3 in M7. Zapisano drugače:
 f (x1 ,x2 ,x3)=M0 M2 M3 M7 =(x1+x2+x3)(x1+x2+x3)(x1+x2+x3)(x1+x2+x3)
Makstermi predstavljajo največjo površino v Karnaughovem diagramu (ravno
obratno  kot  mintermi,  ki  predstavljajo  najmanjšo  površino).  Maksterm
M2=x1+x2+x3   lahko  v  diagramu  predstavimo  s  senčeno  površino,  ki  jo
pokrivajo spremenljivke x1  ali x2 ali x3 :
## p28
20   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
       x1x2
     00  01  11  10
 0  1  1  1  1
 x3
 1  1  1  1  0
Na  podoben  način  bi  v  isti  diagram  morali  vnesti  še  M0,  M3  in  M7.  Ker  bi
diagram  v  tem  primeru  postal  nepregleden,  namesto  makstermov  raje
vnašamo negirane maksterme. Ti predstavljajo nepokrita mesta v diagramu, ki
jih  označimo  z  ničlo.  Ta  mesta  so  hkrati  tudi  mintermi,  iz  česar  sledi,  da  je
negacija vsakega maksterma eden od mintermov in obratno:  Mi = m j , oziroma
Mi = m j.  Negiranemu  makstermu  M2  tako  ustreza  minterm  m5:
M2 =(x1+x2+x3)=x1 x 2x3 =m5 . Povezava med makstermi in mintermi izhaja že iz
De  Morganovega  izreka:  A +B=A B ,  izkoristimo  pa  jo,  kadar  pretvarjamo
funkcije iz PKNO (zapis z makstermi) v PDNO (zapis z mintermi) in obratno.
Za  minimizacijo  podane  funkcije  imamo  dve  možnosti:  v  diagram  lahko
neposredno  vpišemo  ničle  za  vsak  maksterm  (kot  smo  že  pokazali)  ali  pa
funkcijo  pretvorimo  v  PDNO  in  v  diagram  vpišemo  enice.  Poglejmo  si  torej,
kako funkcijo v PKNO obliki pretvorimo v PDNO obliko.
Makstermom v podani funkciji najprej poiščemo ustrezne minterme (po pravilu
Mi =m N
 2 i 1), jih prečrtamo, preostali mintermi pa sestavljajo funkcijo v PDNO:
 M0 M1 M2 M3 M4 M5 M6 M7
    
 m7 m6 m5 m4 m3 m2 m1 m0
 fPDNO(x1 ,x2 ,x3)=m1+m2+m3+m6 =x1x2x3+x1x2x3+x1x2x3+x1x2x3
Minterme vnesemo v Karnaughov diagram in funkcijo poenostavimo:
       x1x2
     00  01  11  10
 0  0  1  1  0
 x3
 1  1  1  0  0
 fMDNO(x1 ,x2 ,x3)=x1x3+x2 x3
## p29
1. Booleova algebra
 21
Naloga  ni  predpisala,  v  kakšni  obliki  (disjunktivni  ali  konjunktivni)  naj  bo
zapisana  minimalna  funkcija,  zato  smo  se  odločili  za  disjunktivno  obliko.
Enakovreden zapis v konjunktivni obliki se glasi:
      x1x2
    00  01  11  10
 0  0  1  1  0
x3
 1  1  1  0  0
 f MKNO(x1 ,x2 ,x3)= x1x3 + x 2x3
 f MKNO = fMKNO = x1x3 + x 2x3 =(x1x3) (x 2x3)=(x1 +x3)(x2 + x3)
 Naloga 1.16
 Poenostavite funkcijo:
 f (x1 ,x2 ,x3 ,x4) = 2, 3, 5, 7, 9, 11, 14, 15
 
Funkcija je podana v obliki vsote mintermov. Simbol Σ namreč označuje vsoto,
številke pa indekse posameznih mintermov: m2, m3, m5, … Zapišimo funkcijo:
 f (x1 ,x2 ,x3 ,x4)=m2+m3+m5+m7+m9+m11+m14+m15=
                     =x1x2x 3x4+x1x2x 3x4+x1x2x 3x4+x1x2x 3x4+
                      +x1x2 x3x4+x1x2 x3x4+x1x2x3x4+x1x2x3x4
Zapišimo tokrat minterme v Veitchev diagram in funkcijo minimizirajmo.
   x1
 0  1  0  0
 x2
 0  1  1  1
 x4
 1  1  1  0
 0  0  1  0
     x3
 fMDNO(x1 ,x2 ,x3 ,x4)=x1x2x3+x1x2x4+x1x2x4+ 1 2 3
 x x x
 Naloga 1.17
## p30
22   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 Zapišite funkcijo v popolni in minimalni konjunktivni in disjunktivni normalni
 obliki ter jo (v minimalni obliki) realizirajte z vrati NAND oz. NOR.
 f (x1 ,x2 ,x3)=x1x3+x2 x3+x1x2
Za zapis v popolni obliki funkcijo razširimo z manjkajočimi spremenljivkami:
       f (x1 ,x2,x3)=x1 x 3(x2+x2)+x 2x 3(x1+x1)+x1 x 2(x3+x3)=
 
 1
                            =x1 x 2x3 +x1x 2x3 +x1 x 2x3 +x1 x 2x3 + x1 x 2x3 +x1 x 2x3 =
 fPDNO(x1 ,x2,x3)=x1 x 2x3+x1x 2x3+x1 x 2x3+x1 x 2x3+x1x 2x3 = 2,4,5,6,7
 
Popolno  konjunktivno  normalno  obliko  funkcije  (fPKNO)  dobimo,  če  poiščemo
ustrezne maksterme:
 m0 m1 m2 m3 m4 m5 m6 m7
     
 M7 M6 M5 M4 M3 M2 M1 M0
 fPKNO = 4,6,7=M4 M6 M7 =(x1+x2+x3)(x1+x2+x3)(x1+x2+x3)
 
Poiščimo sedaj še minimalni zapis funkcije v disjunktivni in konjunktivni obliki:
       x1x2
     00  01  11  10
 0  0  1  1  1
 x3
 1  0  0  1  1
 fMDNO=x1+ 2 3
 x x
       x1x2
     00  01  11  10
 0  0  1  1  1
 x3
 1  0  0  1  1
 f MKNO = x1 x3 + x1 x2
 f MKNO = f MKNO = x1x3 +x1 x2 =(x1 + x3)(x1 + x2)
## p31
1. Booleova algebra
 23
Za realizacijo z vrati NAND dvakrat negiramo funkcijo v MDNO, za realizacijo z
vrati NOR pa dvakrat negiramo funkcijo v MKNO. V obeh primerih nato le eno
od negacij preoblikujemo skladno z De Morganovim teoremom:
NAND:
fMDNO = f MDNO =x1+x 2x3 =x1x 2x3 =A B, A=x1 ,B=x 2x3
NOR:
f MKNO = f MKNO =(x1 + x3)(x1 + x2)=(x1 +x3)+(x1 + x2)= A + B, A =(x1 + x3),B =(x1 + x2)
Vezji:
 Naloga 1.18
 Z dvovhodnimi logičnimi vrati NAND realizirajte funkcije NOT, AND in OR.
 NOT:  f =A=A A
 AND:  f =A B=A B=(A B)=(A B) (A B)
 OR:  f=A + B=A + B=A B
## p32
24   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Vsako preklopno funkcijo lahko zapišemo s kombinacijo operatorjev NOT, AND
in  OR.  Pravimo,  da  ti  trije  operatorji  tvorijo  funkcijsko  poln  sistem.  Pravkar
smo  pokazali,  da  vsako  od  omenjenih  funkcij  lahko  realiziramo  samo  z  vrati
NAND,  zato  tudi  operator  NAND  (t.i.  Schefferjev  operator)  predstavlja  poln
sistem.  V  praksi  to  pomeni,  da  lahko  poljubno  vezje  zgradimo  samo  z  vrati
NAND. Podobne lastnosti ima tudi operator NOR (t.i. Peirceov operator).
 Naloga 1.19
 Funkcijo  f ( x1 ,x2 ,x3 ,x4)= 2, 3, 6, 7, 12, 14
   realizirajte  v  minimalni  obliki  z
 naborom operatorjev ( ∙ , , 1).
Poiščimo najprej minimalno disjunktivno obliko funkcije, ki bo bolj primerna za
pretvorbo v zapis z zahtevanimi operatorji:
 f (x1,x2,x3,x4) =(x1+x2+x3+x4) (x1+x2+x3+x4) (x1+x2+x3+x4)
                            (x1+x2+x3+x4) (x1+x2+x3+x4) (x1+x2+x3+x4)
       x1x2
     00  01  11  10
 00  1  1  0  0
 01  0  1  0  0
 x3x4
 11  0  1  1  1
 10  1  1  1  1
 f=x1 x3+x1 x2+x1 x4
Sedaj je potrebno operatorje (+, ∙ , ˉ) nadomestiti z ( ∙ , , 1). Konjunkcija "∙"
nastopa v obeh naborih in jo pustimo. Operatorja "+" se znebimo, če funkcijo
dvakrat negiramo:
 f = f =x1 x3+x1 x2+x1 x4 =x1 x3x1 x2x1 x4
 .
V nalogi 1.8 smo že pokazali, da velja 1x=x , iz česar sledi končni izraz:
  f =x 1x3x 1x2x 1x4 =
    =11(x 1x3)1((1 x1)x2)1((1 x1) (1 x4))
## p33
1. Booleova algebra
 25
 Naloga 1.20
 Podano preklopno funkcijo:
 f (x ,x ,x )= (x  x ) +x x  x 
 1 2 3  1 2 3 2 1
 realizirajte s tistimi logičnimi vrati NAND ali NOR, ki v smislu realizacijskega
 para  omogočajo  optimalno  realizacijo.  Podajte  tudi  optimalno  vezje.
 Dosegljive so spremenljivke v negirani in nenegirani obliki.
S pomočjo tabele najprej poiščimo funkcijo:
 x1  x2  x3  A=x x   B = A + x3  C=x x   F =B C
 1 2 2 1
 0  0  0  1  1  0  0
 0  0  1  1  1  0  0
 0  1  0  0  0  1  0
 0  1  1  0  1  1  1
 1  0  0  1  1  1  1
 1  0  1  1  1  1  1
 1  1  0  1  1  0  0
 1  1  1  1  1  0  0
 f (x1 ,x2 ,x3)=x1x2x3+x1x2 x3+x1x2x3
 Vstavimo minterme v Karnaughov diagram in zapišimo MDNO in MKNO:
       x1x2
     00  01  11  10
 0  0  0  0  1
 x3
 1  0  1  0  1
 fMDNO =x 1x2+x 1x 2x3
 fMKNO=(x1+x2)(x1+x2)(x2+x3)
Za  realizacijo  je  bolj  optimalna  oblika  MDNO  (manjše  število  členov),  torej
uporabimo vrata NAND. Realizacijski par, brez upoštevanja negatorjev, je v tem
primeru {7, 3}. Pri realizaciji z vrati NOR pa bi bil {9, 4}.
## p34
26   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Vezje:
 ▄
1.3 Dodatne naloge
D1.1 Pri poenostavljanju izraza s pravili Booleove algebre je prišlo do napake.
Poiščite napako in zapišite pravilno rešitev.
 A B +C=A B C =A +B C =A +B C
Rešitev: Napaka se pojavi v tretjem izrazu. Pravilna rešitev je:
 ( A + B )C
D1.2 S pravili Booleove algebre poenostavite naslednji izraz:
 f ( A , B , C)=A B +C( A + B)
Rešitev:
 f ( A , B , C)=A B
D1.3 Poimenujte logična vrata glede na njihov simbol, zapišite izhodne enačbe
in pravilnostne tabele.
 a)  b)  c)
## p35
1. Booleova algebra
 27
Rešitev:
 a) OR  b) NAND  c) NXOR (oz. XNOR)
 f (x1 ,x2)=x1+x2   f (x ,x )=x x   f (x1 ,x2)=x1x2+x1x2
 1 2 1 2
 x1  x2  f  x1  x2  f  x1  x2  f
 0  0  0  0  0  1  0  0  1
 0  1  1  0  1  1  0  1  0
 1  0  1  1  0  1  1  0  0
 1  1  1  1  1  0  1  1  1
D1.4  Katera  logična  vrata  najdete  v  čipih  z  oznakami:  74HC00,  74HCT02,
54HC04,  74HC11,  74HCT30,  74HC86.  Kakšna  je  razlika  med  serijo  74HCxx  in
54HCxx?
Rešitev:  74HC00  (dvovhodna  NAND),  74HCT02  (dvovhodna  NOR),  54HC04
(negator),  74HC11  (trivhodna  AND),  74HC86  (dvovhodna  XOR),  74HCT30
(osemvhodna NAND). HC je oznaka za hitri CMOS "High speed CMOS", HCT pa
je  ista  serija,  vendar  kompatibilna  s  starejšo  LS  serijo  (Low‐power  Schottky).
Serija  54HCxx  je  vojaška  izvedba  serije  74HCxx,  z  razširjenim  temperaturnim
območjem delovanja in napajanja.
D1.5  Preverite  veljavnost  naslednjih  izrazov.  Pri  tem  uporabite  le  pravila
Booleove algebre.
 a) x1x2 =x1 x2
 b) x2=x1x2x3+x1x2+x2x3
 c) x1=x1+x1x1+x2
Rešitev: a) velja, b) velja, c) ne velja
D1.6 Preverite, ali velja enakost:
 (x1+x2) x3=(x1x2)x3
Rešitev: Velja.
## p36
28   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
D1.7  Podano  funkcijo  zapišite  v  obliki  pravilnostne  tabele  in  jo  realizirajte  z
minimalnim številom logičnih vrat.
 f (x 1 ,x2 ,x3)=x1 x2+x2 (x3+x1 x2 )
Rešitev:
 x1  x2  x3  f
 ≥1 &
 0  0  0  0  x1 f
 0  0  1  0
 x3 x2
 0  1  0  0
 0  1  1  1
 1  0  0  0
 1  0  1  0
 1  1  0  1
 1  1  1  1
D1.8 Poiščite izhodno enačbo vezja na sliki in zapišite pravilnostno tabelo.
 Rešitev:  f=x1 x2 x3
 x1  x2  x3  f
 0  0  0  0
 0  0  1  0
 0  1  0  1
 0  1  1  0
 1  0  0  0
 1  0  1  0
 1  1  0  0
   1  1  1  0
## p37
1. Booleova algebra
 29
D1.9 Funkcije v diagramih zapišite v minimalni disjunktivni in konjunktivni
obliki.
 a)  b)
   x1            x1x2
     00  01  11  10
 x2  1  1  0  0
 0  0  1  1  1
   0  1  0  0  x3
 1  0  0  0  0
     x3
 c)  d)
   x1              x1x2
     00  01  11  10
 0  0  0  0
 x2  00  1  1  0  0
 1  1  1  1
 x4  01  1  1  0  1
 1  1  1  1  x3x4
 11  1  0  0  1
 0  0  0  0
 10  0  0  0  0
     x3
Rešitev:
 a)  fMDNO =x1 x2+x1 x3 b)  fMDNO =x1 x3+x 2x3
 fMKNO=x1 (x2+x3) fMKNO=x 3(x1+x2)
 c)  fMDNO =x4 d)  fMDNO =x 1x3+x 2x4
 fMKNO =x 4   fMKNO =(x1+x2)(x2+x3)(x1+x4)(x3+x4)
D1.10 Iz podanega Karnaughovega diagrama poiščite poenostavljeno funkcijo v
disjunktivni obliki:
       x1x2
     00  01  11  10
 0  0  1  1  1
 x3
 1  1  1  0  1
Rešitev:  fMDNO =x1x3+x2x3+x1x2   ali   fMDNO =x2x3+x1x2+x1x3
## p38
30   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
D1.11 Z logičnimi vrati NOR realizirajte funkcije AND, OR in XOR.
Rešitev:
D1.12  Podano  funkcijo  realizirajte  s  tistimi  vrati  NAND  ali  NOR,  ki  v  smislu
realizacijskega para omogočajo optimalno realizacijo.
 f ( x1 ,x2 ,x3)=(x1+x3)x2 (x3x1)
  
Rešitev: Bolj ugodna je realizacija z vrati NOR.
 ≥1
 f
 x1
 x2
 x3
D1.13 Podajte dvonivojsko realizacijo preklopne funkcije:
 f (x1 ,x2,x3)=(x1 (x2 x3))(x1 (x2 x3))
Rešitev:
f ( x1 ,x2 ,x3)=x1 x2x3+x1 x2x3+x1 x2x3+x1 x2x3
## p39
1. Booleova algebra
 31
D1.14 Poiščite takšno realizacijo preklopne funkcije, ki zadošča minimalnemu
realizacijskemu paru. Na razpolago imate vrata NAND ali NOR.
 f (x1 ,x2 ,x3 ,x4)= 2, 4, 5, 6, 12, 13, 15
Rešitev: Ugodnejša je realizacija z vrati NOR, kjer je realizacijski par {11, 4}.
 fMKNO(x1 ,x2 ,x3 ,x4)=(x2+x3)(x1+x3+x4)(x1+x2+x4)
## p40
32   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
D1.15 Z vrati NOR želimo zgraditi logično vezje, ki se bo obnašalo kot pragovni
element na sliki. Pragovni element naj ima tri obtežene vhode, en izhod in prag
P = 2.
Rešitev: Izhod pragovnega elementa bo 1, kadar bo vsota produktov vhodov in
uteži večja ali enaka pragu P, drugače bo izhod 0:
 n
 
 0, če w ixi  P
 
 i1
  f (x1,,xn)=
 n
 
 1, če w ixi  P
 
  i1
 n
 x1  x2  x3  wi xi f
 
 i1
 0  0  0  0  0
 0  0  1  2  1
 0  1  0  1  0
 0  1  1  3  1
 1  0  0  ‐1  0
 1  0  1  1  0
 1  1  0  0  0
 1  1  1  2  1
Pragovne  elemente  lahko  uporabimo  za  opis  formalnih  nevronov,  s  katerimi
lahko približno opišemo  ali simuliramo obnašanje  dejanskih bioloških živčnih
celic – nevronov. Uteži pragovnih elementov predstavljajo ekscitacijske (w>0)
oziroma inhibicijske (w<0) sinapse, P pa prag aktivacije nevrona.
 ▄
## p41
2. Kombinacijska vezja
 33
2. Kombinacijska vezja
2.1 Uvod
Vezje,  pri  katerem  je  izhod  določen  s  trenutno  kombinacijo  vhodnih
spremenljivk,  imenujemo  kombinacijsko  vezje.  Po  tej  definiciji  med
kombinacijska  vezja  spadajo  že  osnovna  logična  vrata,  ki  smo  jih  spoznali  v
prejšnjem  poglavju.  Tukaj  bomo  bolj  podrobno  obravnavali  kombinacijska
vezja sestavljena iz več logičnih vrat, ki se v praksi tako pogosto uporabljajo, da
so  dobila  svoja  imena  in  oznake:  npr.  kodirnik,  dekodirnik,  multipleksor,
demultipleksor, seštevalnik, ... Zaradi večjega števila logičnih vrat, iz katerih so
zgrajena ta vezja, jim pravimo tudi vezja srednje stopnje integracije.
V splošnem kombinacijska vezja načrtujemo tako, da najprej določimo vhodne
in  izhodne  spremenljivke  vezja,  zapišemo  pravilnostno  tabelo,  poiščemo
poenostavljene  izhodne  funkcije  in  narišemo  vezje.  Kadar  želimo  analizirati
delovanje kombinacijskega vezja, postopek izvedemo v nasprotni smeri.
2.2 Kodirniki in dekodirniki
Kodirnik  je  kombinacijsko  vezje,  ki  ima  2N  ali  manj  vhodov  in  N  izhodov.
Kodirniki imajo torej vselej večje število vhodov kot izhodov. Najbolj preprost
primer  kodirnika  predstavlja  vezje,  ki  z  binarno  vrednostjo  na  izhodu  kodira
informacijo o tem, na kateri vhodni liniji se nahaja logična 1.
## p42
34   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Tabela kodirnika in grafični simbol:
 IN   …  I3  I2  I1  I0  AN‐1  …  A1  A0
 2 ‐1
 0  …  0  0  0  1  0  …  0  0
 0  …  0  0  1  0  0  …  0  1
 0  …  0  1  0  0  0  …  1  0
 0  …  1  0  0  0  0  …  1  1
                   
 1  …  0  0  0  0  1  …  1  1
 Slika 2.1 Najpogosteje uporabljena simbola kodirnika. Ii – vhodi, Ai – izhodi, E – enable.
Vhode  kodirnika  ponavadi  označujemo  s  črko  Ii,  izhode  pa  z  Ai  ali  Si.  Večja
kombinacijska  vezja  imajo  ponavadi  še  vhod  E  (angl.  enable),  s  katerim
omogočimo/onemogočimo  delovanje  vezja.  Osnovni  kodirniki  so  ponavadi
sestavljeni  iz  zaporedja  elementov  OR.  V  splošnem  so  lahko  kodirniki  zelo
raznolika vezja, vedno pa je njihova lastnost ta, da je izhod generiran iz vhodov
po nekem kodirnem pravilu.
Obratna operacija kodiranja je dekodiranje. Zato je dekodirnik kombinacijsko
vezje, ki ima N vhodov in 2N ali manj izhodov. Iz tega sledi, da ima dekodirnik
vselej  večje  število  izhodov  kot  vhodov.  Najbolj  preprost  in  pogost  primer
dekodirnika  je  vezje,  pri  katerem  se  pojavi  enica  le  na  tistem  izhodu,  ki  ga
kodira vhodna kombinacija bitov.
Tabela dekodirnika, grafični simbol in splošne enačbe:
 AN‐1  …  A1  A0  y N   …  y3  y2  y1  y0
 2 ‐1
 0  …  0  0  0  …  0  0  0  1
 0  …  0  1  0  …  0  0  1  0
 0  …  1  0  0  …  0  1  0  0
 0  …  1  1  0  …  1  0  0  0
                   
 1  …  1  1  1  …  0  0  0  0
## p43
2. Kombinacijska vezja
 35
 y 0(AN‐1,...,A0)= AN‐1...A1 A0
 y1 (AN‐1,...,A0)= AN‐1...A1 A0
 
   y N (A ,...,A )=A ...A A
 2 ‐1 N‐1 0 N‐1 1 0
Slika 2.2 Najpogosteje uporabljena simbola dekodirnika in splošne enačbe posameznih izhodov.
 Ai – vhodi, yi – izhodi, E – enable.
Vhode dekodirnika ponavadi označujemo s črkami Ai ali Si, izhode pa z yi. Za
dekodirnik  lahko  zapišemo  tudi  splošne  enačbe,  iz  katerih  je  razvidno,  da  je
vsak izhod yi določen le z enim mintermom, ki ga lahko realiziramo z vrati AND.
Dekodirniki so tako vedno sestavljeni iz zaporedja elementov AND.
 Naloga 2.1
 Z logičnimi vrati zgradite kodirnik 4/2 s prioriteto.
Kodirnik  s  prioriteto  uporabimo,  kadar  se  na  vhodnih  linijah  kodirnika  lahko
hkrati  pojavi  več  logičnih  enic.  Tak  kodirnik  da  na  izhodu  y  informacijo,  na
kateri vhodni liniji Ii se nahaja enica z največjo utežjo – prioriteto. Pravilnostna
tabela za kodirnik s prioriteto s štirimi vhodi in dvema izhodoma (4/2):
 I3  I2  I1  I0  y1  y0
 0  0  0  0 ali 1  0  0
 0  0  1  0 ali 1  0  1
 0  1  0 ali 1  0 ali 1  1  0
 1  0 ali 1  0 ali 1  0 ali 1  1  1
Enico  na  vhodu  Ii  kodiramo  z binarno  vrednostjo "i"  tega  vhoda.  Na  primer,
pojav enice na vhodu I3 kodiramo kot y1y0 = 11(2) = 3(10), ne glede na to, ali so se
hkrati pojavile enice še na vhodih I2, I1 in I0. Pomanjkljivost tega kodirnika je, da
ima izhod y1y0 = 00 tako v primeru, ko je enica le na vhodu I0, kot če ni enice na
nobenem od vhodov. Kadar to povzroča težave, v vezje dodamo še en izhod, s
katerim opozorimo na odsotnost logične 1 na vhodu. Zapišimo izhodni enačbi
kodirnika s prioriteto in narišimo vezje:
## p44
36   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 y1:  y0:
       I3I2          I3I2
     00  01  11  10      00  01  11  10
 00  0  1  1  1  00  0  0  1  1
 01  0  1  1  1  01  0  0  1  1
 I1I0  I1I0
 11  0  1  1  1  11  1  0  1  1
 10  0  1  1  1  10  1  0  1  1
 y (I , I , I , I )=I + I   y 0(I 3, I 2, I1 , I0) =I3 + I 2 I1
 1 3 2 1 0 3 2
 Naloga 2.2
 Z logičnimi vrati zgradite dekodirnik 2/4.
Zapišimo  tabelo  dekodirnika  z  dvema  vhodoma  in  štirimi  izhodi  (2/4)  in
zapišimo izhodne enačbe:
 A1  A0  y3  y2  y1  y0  y 0(A1 ,A0)=A1 A0
 0  0  0  0  0  1
 y1 (A1 ,A0)=A1 A0
 0  1  0  0  1  0
 y2 (A1 ,A0)=A1 A0
 1  0  0  1  0  0
 y3 (A1 ,A0)=A1 A0
 1  1  1  0  0  0
Če,  na  primer,  vhod  dekodirnika  postavimo  na  A1A0  =  10(2)  =  2(10),  se  bo  na
izhodu y2 pojavila 1. Vezje dekodirnika 2/4 in logični simbol:
## p45
2. Kombinacijska vezja
 37
Naloga 2.3
Zgradite  vezje,  ki  pretvori  BCD  kodo  v  kodo,  primerno  za  prikaz  na
7‐segmentnem prikazovalniku.
Na vhodu dekodirnika bo BCD (Binary Coded Decimal) koda, oziroma desetiško
kodirana binarna koda, ki desetiška števila od 0 do 9 kodira binarno. Na izhodu
dekodirnika pa bo koda primerna za prikaz na 7‐segmentnem prikazovalniku
(Slika 2.3).
 Slika 2.3 Shema 7‐segmentnega prikazovalnika.
## p46
38   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Prikazovalnik  vsebuje  sedem  enot  (segmentov)  in  piko,  ki  je  ne  bomo
uporabljali.  Če  želimo  prikazati  neko  število,  na  primer  število  3,  vklopimo
segmente a, b, c, d in g. Zapišimo torej tabelo dekodirnika, ki pretvarja BCD
števila v ustrezne vrednosti na prikazovalniku:
   BCD  7‐SEG
   x1  x2  x3  x4  a  b  c  d  e  f  g
 0  0  0  0  0  1  1  1  1  1  1  0
 1  0  0  0  1  0  1  1  0  0  0  0
 2  0  0  1  0  1  1  0  1  1  0  1
 3  0  0  1  1  1  1  1  1  0  0  1
 4  0  1  0  0  0  1  1  0  0  1  1
 5  0  1  0  1  1  0  1  1  0  1  1
 6  0  1  1  0  1  0  1  1  1  1  1
 7  0  1  1  1  1  1  1  0  0  0  0
 8  1  0  0  0  1  1  1  1  1  1  1
 9  1  0  0  1  1  1  1  1  0  1  1
Vsak izhod dekodirnika a–g lahko poenostavimo in realiziramo z vezjem. Kot
primer poiščimo poenostavljeno funkcijo za izhod b in narišimo vezje. Vhodne
binarne kombinacije od 10 do 15 se ne bodo pojavile in jih označimo z X, pri
čemer X predstavlja poljubno vrednost 0 ali 1.
       x1x2
     00  01  11  10
 00  1  1  X  1
 01  1  0  X  1
 x3x4
 11  1  1  X  X
 10  1  0  X  X
 b (x1 ,x2 ,x3 ,x4)=x2+x3x4+x3x4
Pri  obkroževanju  enic  lahko  upoštevamo  tudi  polja,  ki  vsebujejo  poljubne
vrednosti X, v tem primeru bo X = 1, če nam to pripomore k boljši poenostavitvi
preklopne funkcije.
Postopek lahko ponovimo še za vse preostale izhodne funkcije dekodirnika. Ker
se tak dekodirnik v praksi pogosto uporablja, bi bila s stališča števila logičnih
vrat  in  posledično  števila  čipov  vsakokratna  izgradnja  vezja  časovno  in
prostorsko  obsežna.  V  izogib  temu  so  proizvajalci  čipov  celotno  vezje
## p47
2. Kombinacijska vezja
 39
pretvornika  vgradili  v  eno  ohišje,  ki  ga  najdemo  pod  oznakami:  HEF4511,
74HC4511, 74LS48 (Slika 2.4).
Slika 2.4 Prikaz priključkov dekodirnika 74HC4511 in povezava s 7‐segmentnim prikazovalnikom.
2.3 Multipleksorji in demultipleksorji
Multipleksor je kombinacijsko vezje, ki izbere enega od podatkov iz 2N vhodnih
linij  Di  in  ga  prenese  na  izhod  f.  Izbiro  podatkov  upravljamo  s  skupino  N
vhodnih  naslovnih  vhodov  Ai.  Delovanje  multipleksorja  je  torej  podobno
delovanju stikala (Slika 2.5). V praksi se multipleksor največkrat uporablja za
prenos več vhodnih podatkov po eni liniji.
 Slika 2.5 Simbol multipleksorja in primerjava z delovanjem stikala.
Izhodna funkcija multipleksorja v splošni obliki se glasi:
 f (AN‐1,...,A0 ,D2 N‐1,...,D0)= m 0D0 +m1D1 +...m2N1D2N1
Pri tem so mi mintermi spremenljivk, ki jih pripeljemo na naslovne (adresne oz.
izbirne)  vhode  Ai  (npr.  m0 = AN‐1...A1 A0 ),  Di  pa  so  podatkovni  vhodi.  Splošna
enačba multipleksorja je napisana v obliki vsote produktov, kar pomeni, da z
dovolj  obsežnim  multipleksorjem  lahko  realiziramo  poljubno  preklopno
funkcijo.  V  tem  primeru  na  naslovne  in  podatkovne  vhode  pripeljemo
konstante (0 ali 1) ali spremenljivke (x1, x2, …).
Demultipleksor je kombinacijsko vezje, ki podatke iz vhodne linije E prenese na
enega od 2N izhodov yi. Izbiro izhodne linije upravljamo s skupino N vhodnih
naslovnih  vhodov  Ai.  Podobno  kot  smo  ugotovili  pri  multipleksorju,  je  tudi
delovanje demultipleksorja podobno delovanju stikala (Slika 2.6). V praksi se
## p48
40   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
multipleksor  in  demultipleksor  uporabljata  v  paru  za  prenos  več  vhodnih
podatkov po eni liniji na več izhodov.
 Slika 2.6 Simbol demultipleksorja in primerjava z delovanjem stikala.
Zapišimo izhodne funkcije demultipleksorja v splošni obliki:
 y 0(E ,AN‐1,...,A0)=m0E
 y1 (E ,AN‐1,...,A0)=m1E
                 
 y N (E ,AN‐1,...,A0)=m N E
 2 ‐1 2 1
Pri tem so mi mintermi spremenljivk na naslovnih vhodih Ai (npr.  m0 = AN‐1...A1 A0 ),
E pa je podatkovni vhod. Na izhodu demultipleksorjev yi torej vedno dobimo le
produkte. Če želimo demultipleksor uporabiti za realizacijo preklopnih funkcij,
potrebujemo  še  dodatno  vezje,  ki  bo  generiralo  disjunkcije  (npr.  vrata  OR,
NAND)  ali  pa  demultipleksor  uporabimo  v  kombinaciji  z  multipleksorjem.  Če
podatkovni vhod demultipleksorja E postavimo na 1, dobimo dekodirnik.
 Naloga 2.4
 Z logičnimi vrati zgradite vezje multipleksorja 2/1 in vezje demultipleksorja
 1/2.
Iz  splošne  enačbe  multipleksorja  zapišimo  enačbo  za  multipleksor  z  dvema
podatkovnima vhodoma in enim izhodom (2/1):
 f ( A,D1 ,D0)=m0D0+m1D1 =AD0+AD1
Za upravljanje dveh podatkovnih vhodov potrebujemo en naslovni vhod A. Na
podatkovnih vhodih D0 in D1 naj bosta spremenljivki x1 in x2:
 f ( A, x2 ,x1)=Ax1+Ax2
Sedaj lahko narišemo vezje z logičnimi vrati:
## p49
2. Kombinacijska vezja
 41
Če na naslovni vhod A pripeljemo logično 0, dobimo na izhodu spremenljivko,
ki se nahaja na vhodu D0, torej x1. Če pa na A postavimo 1, na izhodu dobimo
x2. Zapisano še v obliki tabele:
 A  f  A  x1  x2  f
 0  x1  0  0  0  0
 1  x2  0  0  1  0
 0  1  0  1
 0  1  1  1
 1  0  0  0
 1  0  1  1
 1  1  0  0
 1  1  1  1
Zapišimo  še  enačbo  za  demultipleksor  z  enim  podatkovnim  vhodom,  na
katerega  pripeljemo  spremenljivko  x,  in  dvema  izhodoma  (1/2)  in  narišimo
vezje:
 y 0(E , A)=m0E
 y1 (E , A)=m1E
 y 0( x , A)=Ax
 y1 ( x , A)=Ax
## p50
42   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Z naslovnim vhodom A določimo, na kateri izhod yi se bo prenesel vhodni
podatek x. Zapišimo delovanje demultipleksorja še v obliki tabele:
 A  y0  y1  A  x  y1  y0
 0  x  0  0  0  0  0
 1  0  x  0  1  0  1
 1  0  0  0
 1  1  1  0
 Naloga 2.5
 Kaj dobimo na izhodih multipleksorjev oz. demultipleksorjev na sliki?
 a)  b)  c)  d)
 a) Na izhodu dobimo podatek iz vhoda D1, torej f = 0.
 b)  f (x1 ,x2 ,x3)=x1x2x3+x1x2x3+ 1 2
 x x
 c)     d)
 Naloga 2.6
 Preklopno funkcijo realizirajte z minimalnim številom multipleksorjev 4/1.
 f (x1 ,x2 ,x3 ,x4)=(x1+x2)(x1+x3)(x2+x4)(x1+x3)
## p51
2. Kombinacijska vezja
 43
Oznaka  4/1  pomeni,  da  gre  za  multipleksor  s  štirimi  podatkovnimi  vhodi  (in
posledično  dvema  naslovnima  vhodoma)  in  enim  izhodom.  Za  realizacijo  z
multipleksorjem je potrebno funkcijo najprej pretvoriti v (M)DNO.
       x1x2
     00  01  11  10
 00  0  0  1  0
 fMDNO(x1,x2,x3,x4)=x 1x 2x3+x 1x 2x3+x 1x 3x4
 01  0  0  1  0
 x3x4  fMUX =x 1x 3(x2)+x 1x 3(x2+x4)
 11  1  1  0  0
 10  0  1  0  0
Iz MDNO zapisa izberemo dve spremenljivki, ki ju priključimo na naslovni vhod
multipleksorja. Ponavadi izberemo tiste spremenljivke, ki se ponovijo v največ
členih  MDNO.  V  našem  primeru  sta  to  x1  in  x3.  Funkcijski  ostanek  x2+x 4
razširimo v obliko x2x4+x2 x4+x2x 4 in realiziramo z dodatnim multipleksorjem.
 Naloga 2.7
 Realizirajte podano preklopno funkcijo. Na voljo imate demultipleksor 1/4 in
 poljubno število logičnih vrat OR.
 f (x1 ,x2 ,x3)= 1, 3, 4, 5, 7
Na izhodih demultipleksorja lahko dobimo samo produkte. Ker pa je preklopna
funkcija  vedno  zapisana  v  obliki  produkta  vsot  ali  vsote  produktov,  za
realizacijo funkcije z demultipleksorjem potrebujemo še dodatne elemente, ki
omogočijo disjunkcije. V ta namen bomo uporabili logična vrata OR. Poiščimo
najprej disjunktivno obliko podane funkcije:
## p52
44   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 f (x1 ,x2,x3)=M1 M3M4M5M7 =m1+m5+m7 =
                      =x1 x 2x3 +x1x 2x3 +x1 x 2x3
Sedaj moramo izbrati še spremenljivko, ki jo bomo postavili na naslovni vhod.
Najbolj primerna je x3, ki se ponovi v vseh členih funkcije v isti obliki. Vezje je
naslednje:
 ≥1
 f
 x3
 D
 x1x2
Načeloma  bi  lahko  funkcijo  zapisali  tudi  v  minimalni  obliki,
fMDNO( x1 ,x2 ,x3)=x1 x3+x2x3 . V danem primeru krajši zapis ne pripomore k boljši
realizaciji,  saj  ima  demultipleksor  1/4  dovolj  vhodov  za  vse  vhodne
spremenljivke.
 Naloga 2.8
 Preklopno  funkcijo  realizirajte  z  enim  multipleksorjem  4/1  in  enim
 demultipleksorjem 1/4. Na voljo imate še negator. Katere čipe potrebujemo
 za realizacijo vezja na protoboardu?
 f (x1,...,x5)=x 1x 2x 3x 4x5+x 1x 3x4+x 1x 2x 4x5+x 1x 3x4+x 1x 2x 3x 4x5+
                     +x 1x 2x4 +x 1x 2x 4x5+x 1x 3x4
Najtežji  korak  pri  tej  nalogi  je  izbrati  ustrezne  spremenljivke  na  naslovnih
vhodih  multipleksorja  in  demultipleksorja.  Kadar  ima  funkcija  veliko
spremenljivk in ni zapisana v popolni obliki, je ne poenostavljamo kar takoj (kot
smo  naredili  npr.  v  Nalogi  2.6).  Najprej  preverimo,  če  se  v  zapisu  funkcije
kakšne spremenljivke pojavljajo v vseh členih in te spremenljivke postavimo na
naslovne  vhode  multipleksorja.  Če  takšnih  spremenljivk  ne  najdemo,  potem
funkcijo  poenostavimo.  V  našem  primeru  se  v  vseh  členih  ponovita
spremenljivki x1 in x4. Preoblikujmo funkcijo v obliko, primerno za realizacijo z
multipleksorjem in narišimo prvi del vezja:
 f (x1,...,x5)=x1x4(1)+x1x 4(x2+x3+x5)+x1x 4(x2x3x5)+x1x 4(x2x3x5)
## p53
2. Kombinacijska vezja
 45
Za  realizacijo  funkcijskih  ostankov  na  podatkovnih  vhodih  multipleksorja
imamo  na  voljo  demultipleksor.  Pri  tem  nam  težavo  dela  člen  x2 +x3 +x5 ,  ki
vsebuje  disjunkcije,  saj  teh  na  izhodu  demultipleksorja  ne  moremo  dobiti.  Z
dodatnim negatorjem lahko disjunkcije odpravimo: x2 +x3+x5 = x 2x 3x 5.
Določiti moramo še spremenljivko na naslovnem vhodu demultipleksorja. To je
lahko x2 ali  x 5, saj se oba ponovita v vseh členih v isti obliki. Če izberemo x2, je
vezje naslednje:
Za realizacijo vezja na protoboardu potrebujemo tri čipe: npr. 74HC153 (dva
4/1 multipleksorja), 74HC139 (dva 1/4 demultipleksorja) in negator (74HC04).
Negator bi načeloma lahko realizirali tudi z multipleksorjem. A čeprav 74HC153
vsebuje dva multipleksorja, za realizacijo funkcije pa potrebujemo le enega, to
v našem primeru ni izvedljivo, saj sta naslovna vhoda obeh multipleksorjev v
tem čipu povezana. Shema obeh čipov z oznakami priključkov je prikazana na
Sliki 2.7.
Slika  2.7  Shematski  prikaz  in  opis  priključkov  za  čipa  74HC153  (dva  4/1  multipleksorja)  in
74HC139 (dva 1/4 demultipleksorja). Oznake: Si, Ai – naslovni vhodi, Ii – podatkovni vhodi, Yi –
izhodi, E – enable.
## p54
46   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Naloga 2.9
Podano  funkcijo  realizirajte  z  minimalnim  številom  multipleksorjev  2/1.
Dostopne so spremenljivke v negirani in nenegirani obliki.
 f (x1,...,x5)=  2, 3, 6, 7, 10, 14, 18, 19, 22, 23, 26, 30
 
Kadar ima funkcija večje število spremenljivk in je podana v popolni obliki, se
postopka realizacije z multipleksorji lotimo nekoliko drugače. V tem primeru je
namreč težko ugotoviti, katere spremenljivke postaviti na naslovne vhode, da
bo  število  multipleksorjev  najmanjše.  Minterme  podane  funkcije  najprej
zapišemo v obliki tabele:
 x1  x2  x3  x4  x5  x2  x3  x4  x5
 0  0  0  1  0  0  0  1  0
 0  0  0  1  1  0  0  1  1
 0  0  1  1  0  0  1  1  0
 0  0  1  1  1  0  1  1  1
 0  1  0  1  0  1  0  1  0
 0  1  1  1  0  1  1  1  0
 1  0  0  1  0
 1  0  0  1  1
 1  0  1  1  0
 1  0  1  1  1
 1  1  0  1  0
 1  1  1  1  0
Opazimo,  da  je  tabela  simetrična  na  x1,  kar  pomeni,  da  je  ta  spremenljivka
odveč,  saj  velja:  x1f (x2,,x5)+x1f (x2,,x5)=(x1+x1)f (x2,,x5)=
= f (x2,,x5).  Z  nekoliko  več  dela  bi  do  istega  zaključka  prišli,  če  bi  funkcijo
poenostavili s Karnaughovim diagramom za 5 spremenljivk.
Narišimo novo tabelo, ki ne vsebuje x1. Na podoben način ugotovimo, da je od
preostalih spremenljivk x2, x3, x4, x5 odveč tudi x3. Ker je odvečne spremenljivke
včasih težko razbrati neposredno iz tabele, lahko zmanjšani nabor spremenljivk
vstavimo v Karnaughov diagram in funkcijo poenostavimo:
## p55
2. Kombinacijska vezja
 47
       x2x3
 f (x1,...,x5)=x 2x4+x 4x5
     00  01  11  10
 00  0  0  0  0
 fMUX =x4(0)+x 4(x2+x5)=
 01  0  0  0  0          =x4(0)+x 4(x 2x5+x 2x5+x5)=
 x4x5
         =x4(0)+x 4(x5(1)+x 5(x2))
 11  1  1  0  0
 10  1  1  1  1
Spremenljivka x3 je res odveč, saj ne nastopa v rešitvi. Za realizacijo funkcije s
preostalimi  tremi  spremenljivkami,  x2,  x4,  x5  pa  potrebujemo  le  dva
multipleksorja 2/1:
Ekvivalentno vezje dobimo, če na naslovni vhod levega multipleksorja namesto
x5 postavimo x2, na podatkovna vhoda pa 1 in x 5 .
2.4 Seštevalniki in odštevalniki
Seštevalniki in odštevalniki so v osnovi kodirniki s posebnim kodirnim pravilom
– seštevanjem oz. odštevanjem. Pravila seštevanja in odštevanja binarnih števil
so  podobna  pravilom,  ki  veljajo  za  desetiška  števila.  Poglejmo  si,  kako
seštevamo dve enobitni števili:
 Ai 0 1 0 1
 +Bi  +0 +0 +1 +1
 = Si    0   1   1  10
 
                                                prenos na
                                               višje mesto
Pri kombinaciji  1+1 = 10 pride do prenosa bita na višje mesto Ci. Vsota je tako
dvobitna, sestavljena iz prenosa Ci in vsote Si. Kadar želimo zgraditi seštevalnik,
ki sešteva na poljubnem, i‐tem mestu bitne besede, moramo upoštevati tudi
prenos z nižjega mesta, Ci‐1. Takšen seštevalnik imenujemo polni seštevalnik.
## p56
48   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Seštevalnik, ki ne upošteva prenosa z nižjega mesta in je torej primeren le za
seštevanje na zadnjem, najmanj pomembnem mestu pa imenujemo polovični
seštevalnik. Tabeli obeh seštevalnikov:
    polovični seštevalnik                polni seštevalnik
 Ai  Bi  Ci  Si  Ai  Bi  Ci‐1  Ci  Si
 0  0  0  0  0  0  0  0  0
 0  1  0  1  0  0  1  0  1
 1  0  0  1  0  1  0  0  1
 1  1  1  0  0  1  1  1  0
 1  0  0  0  1
 1  0  1  1  0
 1  1  0  1  0
 1  1  1  1  1
Poglejmo si še pravila odštevanja dveh enobitnih števil:
                               sposojeni bit z
                               višjega mesta
 
 Xi 0 1 (1)0 1
 ‐Yi  ‐ 0 ‐ 0 ‐ 1 ‐ 1
 = Di    0   1   1  0
Pri kombinaciji  0‐1 =1 smo si morali "sposoditi" enico z višjega mesta, tako da
smo v bistvu odštevali 10‐1=1 . Razlika je dvobitna, sestavljena iz sposojenega
bita  Bi  in  razlike  Di.  Za  odštevanje  na  i‐tem  mestu  moramo  upoštevati  tudi
sposojeni  bit,  ki  smo  ga  uporabili  za  odštevanje  na  nižjem  mestu,  Bi‐1.  Tako
ločimo  polovični  odštevalnik,  ki  bita  za  odštevanje  na  nižjem  mestu  ne
upošteva, in polni odštevalnik, ki sposojeni bit upošteva. Tabeli odštevalnikov:
    polovični odštevalnik             polni odštevalnik
 Xi  Yi  Bi  Di  Xi  Yi  Bi‐1  Bi  Di
 0  0  0  0  0  0  0  0  0
 0  1  1  1  0  0  1  1  1
 1  0  0  1  0  1  0  1  1
 1  1  0  0  0  1  1  1  0
 1  0  0  0  1
 1  0  1  0  0
 1  1  0  0  0
 1  1  1  1  1
## p57
2. Kombinacijska vezja
 49
 Naloga 2.10
 Realizirajte enomestni polni seštevalnik z logičnimi vrati NAND. Shematsko
 prikažite, kako bi tak seštevalnik uporabili za seštevanje dveh tribitnih števil.
Na vhodu seštevalnika sta enobitni števili Ai in Bi ter prenos z nižjega bita Ci‐1,
na izhodu pa prenos na višje mesto Ci in vsota Si. Zapišimo pravilnostno tabelo
seštevalnika  in  poiščimo  minimalni  zapis  izhodnih  funkcij,  ki  bo  primeren  za
realizacijo z vrati NAND:
 Ai  Bi  Ci‐1  Ci  Si  Ci:        AiBi
 0  0  0  0  0        00  01  11  10
 0  0  1  0  1
 0  0  0  1  0
 0  1  0  0  1  Ci‐1
 0  1  1  1  0  1  0  1  1  1
 1  0  0  0  1
 Si:
 1  0  1  1  0
         AiBi
 1  1  0  1  0
     00  01  11  10
 1  1  1  1  1
 0  0  1  0  1
 Ci‐1
 1  1  0  1  0
 C i(Ai ,Bi ,Ci‐1)= Ai Bi + AiCi‐1 +BiCi‐1
 Ci ‐NAND = Ai Bi  AiCi‐1 BiCi‐1
 Si (Ai ,Bi ,Ci‐1)= AiBiCi‐1 + AiBiCi‐1 + AiBiCi‐1 + AiBiCi‐1
 Si ‐NAND = AiBiCi‐1 AiBiCi‐1 AiBiCi‐1 AiBiCi‐1
## p58
50   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Vezje polnega seštevalnika z vrati NAND:
Narišimo še shematski simbol polnega seštevalnika in prikažimo seštevalnik
dveh 3‐bitnih števil A = A2A1A0 in B = B2B1B0.
 Naloga 2.11
 Realizirajte enomestni polni odštevalnik z multipleksorji z dvema naslovnima
 vhodoma.
V  večbitni  besedi  je  potrebno  pri  odštevanju  na  i‐tem  mestu  upoštevati
sposojeni bit za odštevanje na nižjem mestu, Bi‐1. Pravilnostna tabela polnega
odštevalnika, izhodne enačbe v obliki, primerni za realizacijo z multipleksorji, in
vezje so naslednji:
## p59
2. Kombinacijska vezja
 51
 xi  yi  Bi‐1  Di  Bi  Di:        xiyi
 0  0  0  0  0        00  01  11  10
 0  0  1  1  1
 0  0  1  0  1
 0  1  0  1  1  Bi‐1
 0  1  1  0  1  1  1  0  1  0
 1  0  0  1  0
 Bi:        xiyi
 1  0  1  0  0
       00  01  11  10
 1  1  0  0  0
 0  0  1  0  0
 1  1  1  1  1
 Bi‐1
 1  1  1  1  0
 Di ( x i,y i,Bi‐1)= x iy iBi‐1 + x iy iBi‐1 +x iy iBi‐1 + x iy iBi‐1
 Di ‐MUX = x iy i(Bi‐1)+ x iy i(Bi‐1)+ x iy i(Bi‐1)+ x iy i(Bi‐1)
 Bi ( x i,y i,Bi‐1)= y iBi‐1 + x iBi‐1 + x iyi
 Bi ‐MUX = x iy iBi‐1 + x iy iBi‐1 +x iy iBi‐1 +x iy iBi‐1 + x iyi =
           = x iy i(Bi‐1)+ x iy i(Bi‐1 +1)+ x iyi(0)+ x iy i(Bi‐1)
 Naloga 2.12
 Zapišite  izhodne  funkcije  polovičnega  seštevalnika  po  modulu  3.  Vezja  ni
 potrebno risati.
Seštevalnik po modulu 3 ima na vhodih in izhodih števila v trojiškem sistemu,
zapisana binarno. Na vhodu/izhodu se torej lahko pojavijo števila 0(3), 1(3) in 2(3),
ki jih binarno zapišemo kot 00(2), 01(2) in 10(2).
Zapišimo tabelo, v kateri bomo prikazali izhode iz seštevalnika po modulu 3 pri
vseh  možnih  vhodnih  kombinacijah.  Najvišja  vsota  bo  11(3),  ki  jo  binarno
zapišemo kot 0101(2) oziroma 101(2)!
## p60
52   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
   A  B  ∑
 A+B= ∑  A1  A0  B1  B0  C  S1  S0
 0+0 = 0(3)  0  0  0  0  0  0  0
 0+1 = 1(3)  0  0  0  1  0  0  1
 0+2 = 2(3)  0  0  1  0  0  1  0
 1+0 = 1(3)  0  1  0  0  0  0  1
 1+1 = 2(3)  0  1  0  1  0  1  0
 1+2 = 10(3)  0  1  1  0  1  0  0
 2+0 = 2(3)  1  0  0  0  0  1  0
 2+1 = 10(3)  1  0  0  1  1  0  0
 2+2 = 11(3)  1  0  1  0  1  0  1
Vnesimo izhodne funkcije seštevalnika v Karnaughov diagram in jih zapišimo v
minimalni obliki. Kombinacije, ki ne nastopajo, označimo z X:
 C:  S1:
       A1A0          A1A0
     00  01  11  10      00  01  11  10
 00  0  0  X  0  00  0  0  X  1
 01  0  0  X  1  01  0  1  X  0
 B1B0  B1B0
 11  X  X  X  X  11  X  X  X  X
 10  0  1  X  1  10  1  0  X  0
 S0:
       A1A0
     00  01  11  10
 00  0  1  X  0
 C (A1 ,A0 ,B1 ,B0)=A1B0+A1B1+A0B1B0
 01  1  0  X  0
 B1B0  S1 (A1 ,A0 ,B1 ,B0)=A0B0+A1B1B0+A1 A0B1
 11  X  X  X  X
 S 0(A1 ,A0 ,B1 ,B0)=A1B1+A0B1B0+A1 A0B0
 10  0  0  X  1
## p61
2. Kombinacijska vezja
 53
2.5 Primerjalniki
Primerjalniki so kombinacijska vezja, ki primerjajo dve števili (npr. X in Y), tako
da določijo njuni relativni velikosti. Ponavadi na izhodu primerjalnikov dobimo
informacijo  o  tem,  ali  sta  števili  X  in  Y  enaki  ( X=Y )  ali  pa  različni  ( X>Y
oziroma  X <Y ). Pri gradnji primerjalnikov pogosto uporabljamo logična vrata
XOR  in  NXOR  (glej  poglavje  1,  Boolova  algebra),  saj  ta  vrata  na  izhodu
zavzamejo vrednost 1 kadar sta vhodna signala enaka (vrata NXOR) oziroma
različna (vrata XOR).
Naloga 2.13
Zgradite primerjalnik dveh tribitnih števil A in B. Pri gradnji uporabite tudi
vrata NXOR.
Primerjalnik bo imel na vhodu dve števili: A = A2A1A0 in B = B2B1B0, izhod y pa
bo zavzel vrednost 1, ko bosta obe števili enaki. To bo takrat, ko bodo v obeh
številih biti z isto utežjo enaki, torej A0 = B0, A1 = B1 in A2 = B2. Logična vrata
NXOR so vedno le dvovhodna, izhod pa zavzame vrednost 1 samo takrat, ko sta
oba  vhoda  enaka.  Tako  lahko  uporabimo  vrata  NXOR  za  primerjavo  na
posameznem bitu. Izhode iz vrat povežemo z vrati AND, ki bodo dala na izhodu
1, ko bodo vsi biti z isto utežjo pri obeh številih enaki.
Iz zapisanega lahko kar neposredno narišemo vezje primerjalnika:
## p62
54   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 Naloga 2.14
 Zgradite vezje, ki bo dalo na izhodu enico, ko bosta dvobitni vhodni števili A
 in B različni.
 a) Uporabite minimalno število logičnih vrat NAND.
 b) Uporabite multipleksor s tremi naslovnimi vhodi.
V  pravilnostno  tabelo  vpišemo  vse  možne  kombinacije  dveh  dvobitnih  števil
A1A0  in  B1B0.  Izhod  bo  1,  ko  bosta  števili  različni.  S  pomočjo  Karnaughovega
diagrama poenostavimo izhodno funkcijo.
 A1  A0  B1  B0  f        A1A0
 0  0  0  0  0      00  01  11  10
 0  0  0  1  1
 00  0  1  1  1
 0  0  1  0  1
 0  0  1  1  1  01  1  0  1  1
 B1B0
 0  1  0  0  1
 11  1  1  0  1
 0  1  0  1  0
 0  1  1  0  1
 10  1  1  1  0
 0  1  1  1  1
 1  0  0  0  1
 1  0  0  1  1  f (A1 ,A0 ,B1 ,B0)=A1 B1+A1 B1+A0B0+A0B0
 1  0  1  0  0
 1  0  1  1  1
 1  1  0  0  1
 1  1  0  1  1
 1  1  1  0  1
 1  1  1  1  0
Izhodno funkcijo pretvorimo v obliko, primerno za realizacijo z vrati NAND oz.
multipleksorjem.  Za  realizacijo  z  multipleksorjem  izmed  štirih  vhodnih
spremenljivk izberemo tri, npr. A1, A0 in B1, ki jih pripeljemo na naslovne vhode
multipleksorja.
 fNAND =  A1B1 A1B1 A0B0 A0B0
## p63
2. Kombinacijska vezja
 55
fMUX =A1B1 (A0+A0)+A1B1 (A0+A0)+A0B0 (A1+A1)(B1+B1)+A0B0 (A1+A1)(B1+B1)=
        =A1 A0B1+A1 A0B1+A1 A0B1+A1 A0B1+A1 A0B1B0+A1 A0B1B0+A1 A0B1B0+
         +A1 A0B1B0+A1 A0B1B0+A1 A0B1B0+A1 A0B1B0+A1 A0B1B0 =
        =A1 A0B1(B0)+A1 A0B1(1+B0)+A1 A0B1 (B0)+A1 A0B1(1+B0)+
         +A1 A0B1(1+B0)+A1 A0B1 (B0)+A1 A0B1(1+B0)+A1 A0B1 (B0)
Vezje z vrati NAND in vezje z multipleksorjem:
2.6 Programirljiva kombinacijska vezja
Že v poglavju o Booleovi algebri smo omenili, da je mogoče vsako preklopno
funkcijo  zapisati  v  obliki  vsote  produktov  oz.  produkta  vsot,  torej  v  popolni
disjunktivni  oz.  konjunktivni  obliki.  Za  zapis  poljubne  funkcije  torej
potrebujemo vrata AND, OR in negatorje. Programirljiva kombinacijska vezja v
enem čipu vsebujejo polje vrat AND, OR in negatorje, povezave med njimi pa
so  v  določeni  meri  programirljive  (Slika  2.8).  S  takšnimi  vezji,  z  zadostnim
številom vrat in notranjih povezav, torej lahko realiziramo poljubne preklopne
funkcije.
## p64
56   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 Slika 2.8 Primer programirljivega kombinacijskega vezja.
Glede na to, katero logično polje je mogoče programirati, delimo vezja na:
  Programirljivi bralni pomnilnik ROM (PROM, EPROM): programirljivo je
 le polje vrat OR.
  Programirljivo logično polje PLA: programirljivi sta polji vrat AND in OR.
  Programirljivo logično polje PAL: programirljivo je le polje vrat AND.
Polje vrat AND tvori dekodirnik (glej npr. Nalogo 2.2), polje vrat OR pa kodirnik.
Dekodirnik določa število besed v spominskem vezju in s tem število naslovov
oz.  adres  pomnilnika.  Kodirnik  pa  omogoča  generiranje  vsebine  na  naslovih
pomnilnika  in  določa  število  bitov  v  besedi.  S  programiranjem  povezav  med
vrati lahko realiziramo poljubno preklopno funkcijo, ki je lahko zelo obsežna v
smislu  števila  vhodov,  izhodov  in  logičnih  vrat.  To  je  tudi  eden  od  glavnih
razlogov, da se danes programirljiva vezja v praksi zelo pogosto uporabljajo in
da so izpodrinila vezja, sestavljena iz več ločenih neprogramirljivih čipov. Ti se
sicer  še  vedno  uporabljajo  kot  vmesni  elementi  med  posameznimi  večjimi
sklopi  vezij.  Ker  programirljiva  logična  vezja  lahko  vsebujejo  tudi  več  tisoč
logičnih vrat, jih uvrščamo med vezja visoke stopnje integracije (LSI).
## p65
2. Kombinacijska vezja
 57
Naloga 2.15
Zgradite vezje, ki pretvarja 3‐bitna števila, zapisana v Grayevi kodi, v števila,
zapisana  v  In‐3  (Excess‐3)  kodi.  Za  realizacijo  uporabite  pomnilnik  PROM
8×4.
Grayeva  koda  je  enokoračna  koda,  za  katero  je  značilno,  da  se  dve  sosednji
skupini  bitov  razlikujeta  le  za  en  bit.  In‐3  koda  je  naravna  BCD  koda,  ki  je
premaknjena  za  binarno  število  3(10)  =  0011(2).  To  pomeni,  da  je  število  0
kodirano z 0011, število 1 z 0100, itd. Ker za kodiranje števil od 0 do 7 v In‐3
kodi  potrebujemo  4  bite,  bo  imelo  vezje  4  izhode.  Zapišimo  pravilnostno
tabelo, ki ima na vhodu števila v Grayevi kodi, na izhodu pa števila v In‐3 kodi:
   Gray  In‐3
   x1  x2  x3  a  b  c  d
 0  0  0  0  0  0  1  1
 1  0  0  1  0  1  0  0
 2  0  1  1  0  1  0  1
 3  0  1  0  0  1  1  0
 4  1  1  0  0  1  1  1
 5  1  1  1  1  0  0  0
 6  1  0  1  1  0  0  1
 7  1  0  0  1  0  1  0
Naloga zahteva, da vezje  realiziramo z bralnim  pomnilnikom PROM. Naslove
pomnilnika predstavljajo števila v Grayevi kodi, vsebino pa števila v In‐3 kodi.
Na  primer,  ko  se  na  vhodu  pomnilnika  pojavi  naslov  x1x2x3  =  101,  se  bo  na
izhodu  pojavila  temu  naslovu  ustrezna  vsebina  abcd  =  1001.  Za  realizacijo
imamo na voljo PROM 8×4, ki ima 8 naslovov s 4‐bitno vsebino. Z njim torej
lahko shranimo 32 bitov podatkov. Naslove generiramo z dekodirnikom 3/8, ki
predstavlja  polje  vrat  AND  (glej  Nalogo  2.2),  vsebino  pa  s  kodirnikom,  ki  ga
sestavljajo štiri vrata OR. PROM za naš primer izgleda takole:
## p66
58   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Včasih ne potrebujemo vseh mintermov, ki nam jih generira dekodirnik, ali pa se
isti  mintermi  ponovijo  v  različnih  funkcijah  (npr.  mintermx1x2 x 3se  ponovi  v
funkciji  c  in  d).  V  teh  primerih  lahko  uporabimo  programirljivi  dekodirnik  oz.
programirljivo AND polje in/ali programirljivi kodirnik oz. programirljivo OR polje.
Poleg  tega  v  programirljivih  mrežah  zaradi  preglednosti  pogosto  rišemo  samo
eno povezavo na vhodih logičnih vrat (primerjaj vrata OR v rešitvi s Sliko 2.8).
 Naloga 2.16
 Realizirajte naslednje funkcije z uporabo vezja PAL in vezja PLA.
 f1 (x1 ,x2 ,x 3,x4)=  5, 7, 8, 9, 12, 13, 15
 
 f2 (x1 ,x2 ,x 3,x4)=  8, 9, 12, 13, 14, 15
 
 f3 (x1 ,x2 ,x 3,x4)=  5, 7, 12, 13, 14, 15
 
Funkcije najprej minimiziramo:
 f1:  f2:
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 00  0  0  1  1  00  0  0  1  1
 01  0  1  1  1  01  0  0  1  1
 x3x4  x3x4
 11  0  1  1  0  11  0  0  1  0
 10  0  0  0  0  10  0  0  1  0
## p67
2. Kombinacijska vezja
 59
 f3:
       x1x2
     00  01  11  10
 00  0  0  1  0
 f1 (x1 ,x2 ,x 3,x4)=x1 x3+x 2x4
 01  0  1  1  0
 x3x4  f2 (x1 ,x2 ,x 3,x4)=x1 x2+x1x3
 11  0  1  1  0
 f3 (x1 ,x2 ,x 3,x4)=x1 x2+x 2x4
 10  0  0  1  0
Vezje PAL (Programmable Array Logic) ima programirljivo polje AND vrat, vezje
PLA (Programmable Logic Array) pa polji AND in OR. Za realizacijo funkcij s PAL
bomo potrebovali vezje s štirimi vhodi, x1, x2, x3, x4, šestimi konjunkcijami (ker
je OR del vezja fiksen) in tremi izhodi, f1, f2, f3, oz. PAL 4×6×3. Za realizacijo s
PLA  pa  vezje  s  štirimi  vhodi,  tremi  konjunkcijami  (ker  lahko  iste  konjunkcije
uporabimo večkrat) in tremi izhodi, oz. PLA 4×3×3.
Če bi isto vezje realizirali z vezjem PROM, bi bilo še precej bolj obsežno, saj
zaradi  fiksnega  dekodirnika  funkcij  ne  bi  mogli  poenostaviti.  PROM  bi  tako
sestavljal  dekodirnik  s  šestnajstimi  konjunkcijami  (naslovi)  in  kodirnik  s
sedmimi vhodi in tremi vrati OR (vsebino), oz. PROM 16×3 (pomnilniki PROM,
ki  jih  dobimo  na  tržišču,  so  praviloma  namenjeni  hranjenju  8‐  in  večbitnih
besed, kar pomeni, da bi za realizacijo vezja potrebovali vsaj PROM 16×8).
## p68
60   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Vezje PAL 4×6×3: × – programirljivo, • – fiksno
Vezje PLA 4×3×3:
## p69
2. Kombinacijska vezja
 61
 Naloga 2.17
 Na razpolago je vezje PLA 4×8×3, ki ima namesto standardnega 4‐vhodnega
 dekodirnika dva 2‐vhodna dekodirnika. Dekodirnika imata poleg nenegiranih
 tudi  negirane  izhode.  Določite  primerno  nenormalno  obliko  preklopnih
 funkcij, da jih bo mogoče realizirati z omenjenim vezjem.
 y1 (x1 ,x 2,x 3,x4)=  7, 10, 11, 13, 14, 15
 
 y2 (x1 ,x 2,x 3,x4)=  2, 3, 5, 6, 8, 9, 12, 15
 
 y 3(x1 ,x 2,x 3,x4)=  1, 3, 4, 6, 9, 11, 12, 14
 
Poiščimo najprej poenostavljeno obliko preklopnih funkcij:
 y1:  y2:
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 00  0  0  0  0  00  0  0  1  1
 01  0  0  1  0  01  0  1  0  1
 x3x4  x3x4
 11  0  1  1  1  11  1  0  1  0
 10  0  0  1  1  10  1  1  0  0
 y3:
       x1x2
     00  01  11  10
 00  0  1  1  0  y1 (x1 ,x2 ,x 3,x4)=x1 x3+x1 x 2x4+x 2x 3x4
 y 2(x1 ,x2 ,x 3,x4)=x1 x 3x4+x1x 2x3+x1x 3x4+
 01  1  0  0  1
 x3x4  +x1 x2 x3+x1 x2 x 3x4+x1 x2 x 3x4
 11  1  0  0  1
 y 3(x1 ,x2 ,x 3,x4)=x 2x4+x2 x4
 10  0  1  1  0
Zaradi omejitve PLA mreže (na voljo je le 8 konjunkcij) vseh 11 konjunkcij, ki
nastopajo  v  funkcijah,  ne  moremo  realizirati.  Lahko  pa  uporabimo  izhode
dekodirnikov, na katerih dobimo hkrati produkte (nenegirani izhodi) in vsote
(negirani izhodi). Če funkcije zapišemo v nenormalni obliki, postane razvidno,
katere spremenljivke moramo priključiti na naslovne vhode dekodirnikov:
## p70
62   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 y1 (x1 ,x2 ,x 3,x4)=x1 x3+x1 x2 x4+x2 x 3x4 =x1x3+x 2x 4(x1+x3)
 y 2(x1 ,x2 ,x 3,x4)=x1 x 3x4+x1 x2 x3+x1x 3x4+x1x 2x3+x1x 2x 3x4+x1x 2x 3x4 =
                             =x1 x 3(x2+x4)+x1 x 3(x2+x4)+x 2x 4(x1x3 +x1x3)=
                             =(x2+x4)(x1 x3+x1 x3)+x2 x 4(x1 +x3)(x1 +x3)=
                             =(x2+x4)(x1+x3)(x1+x3)+x2 x 4(x1 +x3)(x1 +x3)
 y 3(x1 ,x2 ,x 3,x4)=x 2x4+x2 x4
Vezje PLA z dvema 2‐vhodnima dekodirnikoma:
 ▄
## p71
2. Kombinacijska vezja
 63
2.7 Dodatne naloge
D2.1 Zgradite primerjalnik dveh 2‐bitnih števil A in B, ki bo dal na izhodih y1 in
y2 naslednje vrednosti:
 y1 y2 A , B
 1 0 če A >B
 0 1 če A <B
 1 1 če  =
 A B
Za realizacijo vezja izberite tista vrata NAND ali NOR, ki omogočajo optimalno
realizacijo  s  stališča  minimalnega  števila  vrat  in  vhodov  in  narišite  vezje.
Dostopne so spremenljivke v negirani in nenegirani obliki.
Rešitev:
 y1MDNO(A1 ,A0 ,B1 ,B0)=A1 A0+A1B1+A1B0+A0B1+B1B0
 y1MKNO(A1 ,A0 ,B1 ,B0)=(A1+B1)(A0+B1+B0)(A1+A0+B0 )
 y2MDNO(A1 ,A0 ,B1 ,B0)=A0B1+A1 A0+B1B0+A1B0+A1B1
 y2MKNO(A1 ,A0 ,B1 ,B0)=(A1+B1)(A1+A0+B0)(A0+B1+B0 )
V  obeh  primerih  je  bolj  ugodna  oblika  MKNO  (manj  členov),  zato  vezje
realiziramo z vrati NOR.
## p72
64   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
D2.2 Prikažite delovanje dekodirnika 1/2, ki vsebuje tudi vhod E (enable). Kako
imenujemo tako vezje?
Rešitev: Tako vezje je po zgradbi in delovanju enako demultipleksorju z enim
naslovnim vhodom.
 E  A0  y1  y0
 0  0  0  0
 0  1  0  0
 1  0  0  1
 1  1  1  0
 y 0(E ,A0)=EA0
 y 1(E ,A0)=EA0
D2.3 Z multipleksorji 2/1 realizirajte logične funkcije NOT, AND in OR.
Rešitev:
NOT:  f (x1)=x1   AND:  f (x1 ,x2)=x1 x 2  OR:  f (x1 ,x2)=x1+x2
D2.4 Na spletu poiščite katera kombinacijska vezja vsebujejo čipi z naslednjimi
oznakami: 74HC151, 74HC148, M2716, 74HC154, PLS101, 74HC157, 74HC583,
74HC181.
Rešitev: 74HC151: multipleksor 8/1; 74HC148: kodirnik prioritete 8/3; M2716:
EPROM  2Kb×8;  74HC154:  4/16  dekodirnik/demultipleksor;  PLS101:  PLA
## p73
2. Kombinacijska vezja
 65
16×48×8;  74HC157:  multipleksor  2/1;  74HC583:  4‐bitni  polni  seštevalnik;
74HC181: aritmetično‐logična enota.
D2.5 Z minimalnim številom multipleksorjev 2/1 realizirajte podano preklopno
funkcijo. Na voljo so spremenljivke v negirani in nenegirani obliki.
 f (x1 ,x2 ,x 3,x4)= 0, 2, 5, 7, 12, 13, 14, 15
 
Rešitev:
 x2
 M
 x2 f
 M
 x2
 x1
 x4
D2.6 Realizirajte naslednjo funkcijo z dekodirnikom 3/8 in logičnimi vrati OR.
 f (x1 ,x2 ,x3)= 0, 2, 5, 7
 
Rešitev:
D2.7 Podano funkcijo realizirajte z dekodirnikom 3/8, ki ima negirane izhode.
Na voljo imate še logična vrata AND.
 f (x1 ,x2 ,x 3,x4)= 2, 3, 4, 5, 6, 7, 8, 9, 14, 15
 
## p74
66   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Rešitev:
 fMKNO =(x1+x2+x3)(x1+x2+x3)(x1+x2+x3)
D2.8  Podano  funkcijo  realizirajte  z  najmanjšim  številom  multipleksorjev  in
demultipleksorjev z dvema naslovnima vhodoma. (Namig: minterme zapišite v
tabelo,  iz  katere  boste  razbrali,  ali  je  katera  spremenljivka  odveč  in  katero
priključiti na naslovni vhod demultipleksorja).
 f (x1,...,x6)= 7, 13, 19, 25, 39, 45, 51, 57
 
Rešitev: Ena od možnih izvedb:
D2.9 Zapišite funkcijo na izhodu vezja.
Rešitev:  f (x1 ,x2,x3)=x2+x1 x3 =(x1+x2)(x2+x3)
## p75
2. Kombinacijska vezja
 67
D2.10  Podano  funkcijo  realizirajte  z  enim  dekodirnikom  in  enim
multipleksorjem, ki imata po dva naslovna vhoda. Na voljo imate še negator.
 f (x1 ,x 2,x 3,x4)=(x1+x3)(x1+x2)(x1+x4)(x3+x4)(x1+x2+x3)(x2+x3+x4)
Rešitev:
 fMDNO(x1,x2,x3,x4)=x 1x 2x3+x 1x 3x4+x 1x 2x 3x4+x 1x 2x 3x4
 fMUX =x 1x 3(x 2x4)+x 1x 3(x2+x4)+x 1x 3(x 2x4)
D2.11 Zgradite vezje, ki detektira praštevila (2, 3, 5, …), kodirana s štiribitno
Grayevo kodo. Za realizacijo uporabite multipleksor s tremi naslovnimi vhodi.
Na voljo so spremenljivke v negirani in nenegirani obliki.
Rešitev: Prikazana je le ena od možnih rešitev.
 Desetiško  2  3  5  7  11  13
 Gray  0011  0010  0111  0100  1110  1011
 f (x1,x2,x3,x4)=x 1x 3x4+x 1x 2x3+x 2x 3x4+x 1x 2x 3x4+x 1x 2x 3x4
 fMUX =x 2x 3x 4(x1)+x 2x 3x4(1)+x 2x 3x 4(x1)+x 2x 3x 4(x1)+x 2x 3x 4(x1)
## p76
68   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
D2.12 Z logičnimi vrati NOR zgradite enomestni polovični odštevalnik. Na voljo
so spremenljivke v negirani in nenegirani obliki.
Rešitev:
D2.13 Podana je mreža PLA. Ugotovite, kaj dobimo na izhodih ob vhodni
kombinaciji A2A1A0 = 101?
Rešitev: Na izhodih dobimo vrednost 111.
## p77
2. Kombinacijska vezja
 69
D2.14  Prikažite  minimalno  vezje  PLA,  ki  ima  tri  vhode  x1,  x2,  x3  in  tribitno
vsebino f1, f2, f3:
 f1 (x1 ,x 2,x3)=1 za x2 (x1  x3), sicer f 1= 0
 f2 (x1 ,x 2,x3)= 0 za x1 (x2 +x3), sicer f2 =1
 f3 (x1 ,x 2,x3)=x1x2
Rešitev:
 f1 (x1 ,x2 ,x3)=x2+x1 x3+x1 x3
 f2 (x1 ,x2 ,x3)=x1 x2+x1 x3
 f3 (x1 ,x2 ,x3)=x1 x2+x1 x2
 ▄
## p78
70   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
## p79
3. Hazard v logičnih vezjih
 71
3. Hazard v logičnih vezjih
3.1 Uvod
Pri dosedanji obravnavi logičnih vezij smo predpostavili, da signali skozi vezje
potujejo  brez  zakasnitev  in  da  se  izhod  spremeni  v  trenutku,  ko  se  pojavi
sprememba na vhodu. V realnih vezjih temu ni tako, saj imajo vsaka logična
vrata neko zakasnitev Δt, zakasnitev na izhodu vezja pa je tem večja, čim več
zaporedno  vezanih  elementov,  oziroma  vrat,  vsebuje  vezje.  Zakasnilni  čas  je
pomemben tudi zato, ker določa maksimalno hitrost, s katero vezje lahko še
zanesljivo  deluje.  To  je  tudi  eden  od  razlogov,  da  preklopne  funkcije  vedno
realiziramo  v  normalni  obliki,  torej  praviloma  dvonivojsko  (glej  npr.  Nalogo
1.12). Zakasnitve v vezju pa ne vplivajo samo na hitrost vezja, povzročijo lahko
tudi motnje v delovanju. Različne veje vezja namreč lahko vsebujejo različno
število logičnih vrat. To pomeni, da signali na izhod ne bodo prispeli istočasno,
kar  lahko  povzroči  kratkotrajne  neželene  spremembe  izhoda.  Nepravilnemu
delovanju vezja zaradi takšnih zakasnitev pravimo hazard.
Poglejmo  si  primer  hazardnega  pojava  na  preprostem  AND‐NOT  vezju  (Slika
3.1). Funkcija na izhodu vrat AND je določena kot  f=x x . V idealnem primeru
bi  bila  njena  vrednost  vedno  0.  Ker  pa  v  vezju  nastopajo  realni  elementi  z
zakasnitvami  Δt,  so  signali,  ki  potujejo  skozi  te  elemente,  zakasnjeni.  Če
spremenimo vrednost vhodne spremenljivke x iz 0 v 1, se izhod iz negatorja
spremeni za Δt kasneje, zaradi česar sta na vhodih vrat AND, za čas Δt, prisotni
vrednosti 1 tako pri spremenljivki x kot pri  x . To povzroči začasno spremembo
izhoda iz 0 v 1 in nazaj na 0 in s tem pojav hazarda.
## p80
72   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 Slika 3.1 Pojav hazardnega prehoda. Δt – zakasnitev logičnih vrat.
Ločimo dve vrsti hazardov:
 Statični hazard: O statičnem hazardu govorimo takrat, ko bi moral izhod
 po spremembi vhodne spremenljivke ostati na isti vrednosti, a se zaradi
 zakasnitev  v  vezju  za  kratek  čas  spremeni  (Slika  3.1).  Statični  hazard
 prepoznamo po dveh prehodih izhoda iz ene vrednosti na drugo in nazaj.
 Odpraviti ga je mogoče z dodajanjem konjunkcij v vezje.
 Dinamični  hazard:  O  dinamičnem  hazardu  govorimo  takrat,  ko  izhod
 spremeni  vrednost  po  spremembi  vhodne  spremenljivke,  a  se  zaradi
 zakasnitev v vezju ponovno nepravilno spremeni, šele nato pa zavzame
 stabilno  vrednost.  To  pomeni,  da  nastopijo  vsaj  trije  prehodi  izhoda.
 Dinamičen hazard je v splošnem posledica predolgih povezav v vezjih in
 nesmiselne  faktorizacije  funkcij. Z odpravo  faktorizacije odpravimo tudi
 dinamični hazard.
Ker  v  zapisu  preklopnih  funkcij  čas  kot  spremenljivka  ne  nastopa,  vsi  zapisi
logičnih  funkcij  veljajo  le  za  stacionarno  stanje  in  ne  opisujejo  prehodnih
pojavov.  Hazard  je  lahko  kritičen  predvsem  v  sekvenčnih  vezjih,  kot  bomo
spoznali v poglavju o asinhronskih vezjih.
Naloga 3.1
Ali v vezju na sliki lahko pride do pojava hazarda?
Narišimo  časovni  potek  vhodne  spremenljivke,  negirane  spremenljivke  in
izhoda:
## p81
3. Hazard v logičnih vezjih
 73
Funkcija na izhodu vrat OR bi morala biti ves čas 1, saj velja  f= x +x =1. Zaradi
zakasnitve  negatorja  pride  na  izhodu  do  pojava  statičnega  hazarda,  ko  f  za
kratek čas Δt zavzame vrednost 0. Do hazarda pride le pri spremembi x iz 1 v 0.
 Naloga 3.2
 Poiščite  zakasnitev  naslednjih  logičnih  vezij:  74HC00,  74HCT00,  74ALS00,
 CD4011, 74HC04, 74HCT04, 74HC30, 74HC151, HCF4032, PLS101.
Podatke o zakasnitvah (angl. propagation delay) najdemo v tehničnih podatkih
za posamezni čip, ki so na voljo na spletu. Z nekoliko brskanja ugotovimo:
 vezje  74HC00  74HCT00  74ALS00  CD4011  74HC04
 7  10  3  ≈125  7
 zakasnitev (ns)
 vezje  74HCT04  74HC30  74HC151  HCF 4032  PLS101
 8  12  17  ≈260  35
 zakasnitev (ns)
## p82
74   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Naloga 3.3
S  časovnim  diagramom  pokažite,  da  se  bo  na  izhodu  vezja  pojavil  statični
hazard, ko se bodo vhodi x1x2x3 spremenili iz 101 v 001. Predpostavite, da
imajo vsi elementi v vezju enako zakasnitev.
Najprej  narišemo  časovne  diagrame  vhodnih  spremenljivk,  nato  pa  še  za
posamezne označene izhode logičnih vrat:
## p83
3. Hazard v logičnih vezjih
 75
Spremembe na vhodu se po zakasnitvi Δt najprej odrazijo na izhodih B in C, še
en Δt kasneje na izhodih D in f, in nato še enkrat na izhodu f. Kot je razvidno iz
diagrama, so zakasnitve povzročile pojav statičnega hazarda. Pri vezjih AND‐OR
in NAND, ki jih realiziramo dvonivojsko, hazardni pojav povzroči le sprememba
vhoda iz 1 v 0, pri vezjih OR‐AND in NOR pa sprememba vhoda iz 0 v 1.
Naloga 3.4
Narišite  časovni  diagram  izhodne  spremenljivke  pri  spremembi  vhodnih
spremenljivk  x1x2x3  iz  101  v  111.  Predlagajte  rešitev  za  odpravo  hazarda.
Predpostavite, da imajo vsi elementi v vezju enako zakasnitev.
Spremembe na vhodu se po prvi zakasnitvi Δt najprej odrazijo na izhodu A in
izhodu f, še eno zakasnitev kasneje na izhodu B, in tako naprej do izhoda f, ki
šele po štirih zakasnitvah zavzame pravilno vrednost. Časovni diagram:
## p84
76   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
V vezju nastopi statični hazard, ki je posledica večnivojske realizacije funkcije.
Pretvorimo funkcijo v obliko z manjšim številom nivojev in poglejmo, ali pri isti
vhodni  kombinaciji  na  izhodu  še  vedno  dobimo  hazard.  Najprej  zapišimo
funkcijo:
 f (x1,x2 ,x3) = x1 x2 x3 x2
V naslednjem koraku odpravimo negacije:
 f (x1,x2,x3)=x1x2x3x2 =(x1+x2)x3x2 =((x1x2)+x3)x2 =
                       =((x1 +x2)x3)+x2
Izraz poenostavimo in zapišemo funkcijo v obliki, primerni za realizacijo z vrati
NAND, ki so bila uporabljena že v osnovnem vezju:
 f (x1,x2,x3)=x 1x3+x 2x3+x2 =x2+x3
 fNAND =x2+x3=x 2x3
Ta  oblika  funkcije  je  enonivojska  in  ima  le  en  člen,  v  katerem  se  vsaka
spremenljivka  pojavi  le  enkrat,  zato  pri  nobeni  vhodni  kombinaciji  ne  more
povzročiti  hazarda.  Kot  primer  narišimo  časovni  diagram  poenostavljene
funkcije  za  isto  spremembo  vhodnih  spremenljivk:  x1x2x3  iz  101  v  111.
Spremenljivka x1 je sedaj odveč in je ne rišemo:
Obravnavani  primer  je  bil  poseben,  saj  ponavadi  pri  poenostavljanju
večnivojskih funkcij dobimo dvonivojsko funkcijo. Kot bomo pokazali kasneje
(glej  npr.  Nalogo  3.6),  tudi  pri  dvonivojskih  funkcijah  ne  moremo  vedno
preprečiti pojava statičnega hazarda, lahko pa ga uspešno odpravimo z drugimi
metodami.
## p85
3. Hazard v logičnih vezjih
 77
Naloga 3.5
S časovnim diagramom pokažite, da se bo na izhodu vezja pojavil dinamični
hazard, ko se bodo vhodne spremenljivke spremenile iz x1x2x3 = 111 v 011.
Predpostavite, da imajo vsi elementi v vezju enako zakasnitev.
Sprememba x1 proti izhodu vezja potuje po treh različnih poteh, vsaka pot pa
ima različno zakasnitev. Pri takih pogojih lahko pride do nastanka dinamičnega
hazarda.  S  časovnim  diagramom  pokažimo,  kaj  se  zgodi  na  izhodu  vezja  ob
spremembi vhoda x1 iz 1 v 0:
## p86
78   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Funkcija  na  izhodu  se spremeni  iz 1 v  0, vendar se vmes pojavi še neželena
sprememba  –  hazard.  Podobno  kot  v  prejšnji  nalogi  je  hazard  nastal  zaradi
večnivojske  zgradbe  vezja,  odpravimo  pa  ga  tako,  da  funkcijo  realiziramo
dvonivojsko. Ker so za dinamični hazard potrebne tri zakasnitve ali več, ga z
dvonivojsko  realizacijo  zanesljivo  odpravimo.  Zapišimo  izhodno  funkcijo,  jo
poenostavimo in pretvorimo v obliko, primerno za realizacijo z vrati NAND:
 f (x1 ,x2 ,x3) = ((x1 x3) x2) (x1 x3) (x1 x2) =
                       = ((x 1x3)+ x2) (x1 + x3)+ x 1x2 =
                       = x 1x2 +x 2x3 +x 1x2
 fNAND = (x 1x2) (x 2x3) (x 1x2)
Narišimo vezje in časovni diagram še za to funkcijo:
Kot vidimo, smo z dvonivojsko realizacijo uspešno odpravili dinamični hazard,
kar pa še ne pomeni, da v vezju ne bi mogel nastopiti tudi statični hazard.
## p87
3. Hazard v logičnih vezjih
 79
 Naloga 3.6
 Ugotovite, ali se v vezju na sliki lahko pojavi statični hazard in ga po potrebi
 odpravite.
Statične in dinamične hazarde bi načeloma lahko poiskali tako, da bi za vsako
spremembo  vhodnih  spremenljivk  narisali  časovne  diagrame  izhoda.  Ker  je
risanje  takšnih  diagramov  zamudno,  za  iskanje  hazardov  v  vezju  običajno
uporabljamo  druge  metode.  Ena  od  teh  je  simulacija  digitalnih  vezij  z
ustreznimi programskimi orodji. Kadar ta ni na voljo, lahko hazarde poiščemo
tudi  s  Karnaughovimi  diagrami.  Za  razliko  od  računalniških  simulacij,  so
Karnaughovi diagrami uporabni le za iskanje statičnih hazardov.
Zapišimo najprej funkcijo na izhodu vezja.
 f ( A , B , C)=AB +BC
Vpišimo minterme funkcije v Karnaughov diagram in obkrožimo polja enic, ki
jih lahko združimo:
       AB
     00  01  11  10
 0  0  0  0  1
 C
 1  0  1  1  1
Iz diagrama je razvidno, da funkcijo sestavljata dve sosednji polji enic, ti dve
polji pa med seboj nista povezani. Na prehodu med poljema (siva puščica v
Karnaughovem  diagramu),  torej  pri  spremembi  vhodnih  spremenljivk  ABC  iz
111 v 101, bo prišlo do hazarda. Preden se lotimo odprave hazarda, pokažimo s
časovnim  diagramom,  da  bo  omenjena  vhodna  sprememba  res  povzročila
hazard:
## p88
80   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Hazard odpravimo tako, da v Karnaughov diagram dodamo novo polje, ki bo pri
hazardni vhodni kombinaciji povezalo obe prejšnji polji.
       AB
     00  01  11  10
 0  0  0  0  1
 C
 1  0  1  1  1
To  pomeni,  da  moramo  funkciji  dodati  nov  člen  –  konjunkcijo,  v  vezje  za
realizacijo te funkcije pa dodati še ena vrata AND:
f ( A , B , C)=AB +BC+(AC )
Funkcija zdaj sicer ni več zapisana v
minimalni obliki, ne vsebuje pa
hazarda. Dokaz s časovnim
diagramom je prepuščen bralcem.
## p89
3. Hazard v logičnih vezjih
 81
Naloga 3.7
Ugotovite,  ali  preklopna  funkcija  vsebuje  hazard.  Če  ga,  predlagajte
možnosti za njegovo odpravo.
 f (x1 ,x2,x3,x4)= 1, 3, 4, 5, 7, 10, 11, 12, 14, 15
 
Zapišimo minterme v Karnaughov diagram in obkrožimo polja z enicami:
       x1x2
     00  01  11  10
 00  0  1  1  0
 01  1  1  0  0
 x3x4
 11  1  1  1  1
 10  0  0  1  1
Funkcija v minimalni obliki se glasi:
 f (x1 ,x 2,x 3,x4)=x1x4 +x1x3+x 2x 3x 4
Hazard  lahko  nastopi  na  prehodu  med  sosednjimi  obkroženimi  polji  (kjer  se
spremeni le ena spremenljivka):
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 00  0  1  1  0  00  0  1  1  0
 01  1  1  0  0  01  1  1  0  0
 x3x4  x3x4
 11  1  1  1  1  11  1  1  1  1
 10  0  0  1  1  10  0  0  1  1
Za odpravo vseh hazardov moramo v funkcijo dodati tri člene. Funkcija brez
hazarda se tako glasi:
 f (x1 ,x 2,x 3,x4)=x1 x4+x1 x3+x2 x 3x4+x 3x4+x1x 2x3+ 1 2 4
 x x x
## p90
82   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 Naloga 3.8
 Pretvorite funkcijo v minimalno konjunktivno obliko in zagotovite, da ne bo
 vsebovala statičnih hazardov.
 f (x1 ,x2 ,x3)=x1x2 x3+x1x2x 3
Vpišimo oba minterma funkcije v Karnaughov diagram:
       x1x2
     00  01  11  10
 0  0  0  1  0
 x3
 1  1  0  0  0
Funkcija v minimalni konjunktivni obliki se glasi:
 f (x1 ,x2 ,x3)=(x1+x3)(x2+x3)(x1+x2 )
Za odpravo hazardov pri konjunktivni obliki funkcije moramo povezati sosednja
obkrožena polja ničel:
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 0  0  0  1  0  0  0  0  1  0
 x3  x3
 1  1  0  0  0  1  1  0  0  0
Funkcija brez hazardov:
 f (x1 ,x2 ,x3)=(x1+x3)(x2+x3)(x1+x2)(x1+x2)(x1+x3)(x2+x3)
 ▄
## p91
3. Hazard v logičnih vezjih
 83
3.2 Dodatne naloge
D3.1  Poiščite,  kje  v  vezju  nastopi  hazard,  in  ga  odpravite.  Pojav  hazarda
prikažite tudi s časovnim diagramom.
Rešitev:  Statični  hazard  se  bo  pojavil  pri  spremembi  vhodnih  spremenljivk
x1x2x3 iz 100 v 000. Odpravimo ga lahko z dodatno konjunkcijox2 x3 .
## p92
84   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
D3.2 Odpravite hazard v vezju na sliki.
Rešitev:  V  vezjih  z  vrati  NOR  hazard  poiščemo  tako,  da  v  Karnaughovem
diagramu povežemo polja z ničlami. Funkcija brez hazarda:
 f (x1 ,x 2,x3) = (x1 + x2)(x2 + x3)(x1 +x3)
D3.3 Preverite, ali se v funkciji lahko pojavi hazard, in ga po potrebi odpravite.
 f (x1 ,x2 ,x3 ,x4)=(x1+x2+x3)(x3+x4)(x2+x4)
Rešitev: V funkciji nastopijo trije hazardi. Funkcija brez hazardov:
 f (x1 ,x2 ,x3 ,x4)=(x1+x2+x3)(x3+x4)(x2+x4)(x2+x3)(x1+x3+x4)(x1+x2+x4)
D3.4  Funkciji,  podani  s  Karnaughovima  diagramoma,  želimo  realizirati  z
minimalnim  številom  vrat  NAND.  Zapišite  ustrezne  funkcije,  ki  ne  bodo
vsebovale hazarda.
 a)  b)
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 0  1  1  0  0  00  1  0  0  1
 x3
 1  0  0  1  1  01  1  1  0  0
 x3x4
 11  1  1  0  1
 10  1  0  0  1
## p93
3. Hazard v logičnih vezjih
 85
Rešitev:
 a)
       x1x2
 V vezju se ne pojavi hazard.
     00  01  11  10
 fNAND = (x 1x3) (x 1x3)
 0  1  1  0  0
 x3
 1  0  0  1  1
 b)
       x1x2
 V vezju nastopi hazard. Funkcija brez
     00  01  11  10
 hazarda:
 00  1  0  0  1
 fNAND = (x 1x4) (x 2x4) (x 2x3) (x 1x2)
 01  1  1  0  0
 x3x4
 11  1  1  0  1
 10  1  0  0  1
D3.5  Ugotovite,  ali  v  podani  funkciji  lahko  nastopi  hazard.  Funkcijo  nato
zapišite  še  v  disjunktivni  obliki  (z  vezjem  AND‐OR)  in  preverite  možnost
nastanka hazarda še za to obliko vezja.
 f (x1 ,x 2,x3,x4)= 0, 1, 3, 4, 5, 6, 7, 9, 11
 
Rešitev:
       x1x2
     00  01  11  10
 00  1  0  0  0
 01  1  1  1  0
 x3x4
 11  1  1  0  0
 10  1  0  0  0
## p94
86   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
V  funkciji,  realizirani  v  minimalni  konjunktivni  obliki,  nastopi  en  hazardni
prehod. Funkcija brez hazardov:
 f (x1 ,x2 ,x 3,x4)=(x1+x2)(x2+x4)(x1+x3)(x1+x4)
Funkcija v disjunktivni obliki ne vsebuje hazardov:
       x1x2
     00  01  11  10
 00  1  0  0  0
 01  1  1  1  0
 x3x4
 11  1  1  0  0
 10  1  0  0  0
 f (x1 ,x2 ,x 3,x4)=x1x2+x1x4+x2x 3x 4
D3.6  Preverite,  ali  v  vezju  lahko  nastopi  dinamični  hazard  in  ga  po  potrebi
odpravite. Nato preverite še, če se v tako prirejenem vezju lahko pojavi statični
hazard in po potrebi odpravite še tega.
Rešitev: V vezju nastopi dinamični hazard. Povzroči ga sprememba x1 iz 0 v 1 (x1
je  edina  spremenljivka,  ki  ima  tri  različne  povezave  do  izhoda).  Vrednosti
ostalih spremenljivk, pri katerih se pojavi ta hazard, lahko razberemo iz enačbe
vezja. Le pri x2 = x3 = 0 dobimo zapis, ki ustreza dinamičnemu hazardu:
 f (x1 ,x2 ,x3)=(x1+x2)(x1+x3)+x1
 f (x1, 0, 0)= (x1 x1)+x1
## p95
3. Hazard v logičnih vezjih
 87
Časovni diagram:
Dinamični hazard odpravimo, če funkcijo realiziramo dvonivojsko:
 f (x1 ,x 2,x3)=(x1+x2)(x1+x3)+x1=
 = x1+x3
Iz zapisa razberemo, da ta funkcija nima statičnega hazarda.
 ▄
## p96
88   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
## p97
4. Sinhronska sekvenčna vezja
 89
4. Sinhronska sekvenčna vezja
4.1 Uvod
Sekvenčna  vezja  potrebujemo  takrat,  ko  se  pojavi  potreba  po  štetju,
pomnjenju,  premikanju  podatkov.  Za  lažje  razumevanje  osnovnih  pojmov
sekvenčnih vezij si poglejmo primer upravljalnika TV programov. Upravljalnik
ima  dve  tipki:  "P+",  s  katero  preklapljamo  med  programi  navzgor  in  "P‐",  s
katero  preklapljamo  med  programi  navzdol.  Na  kateri  program  se  bomo
premaknili pa ni odvisno le od tega, katero tipko pritisnemo, temveč tudi na
katerem  programu  (npr.  "P20")  oziroma  v  katerem  stanju  se  trenutno
nahajamo (Slika 4.1).
 Slika 4.1 Diagram stanj upravljalnika TV programov.
Takemu  prikazu  delovanja  vezja  pravimo  diagram  stanj.  Če  želimo  zgraditi
vezje upravljalnika, potrebujemo kombinacijsko vezje, ki bo odločalo o smeri
preklapljanja  ("P+",  "P‐"),  in  spominsko  vezje,  ki  bo  hranilo  podatek  o
trenutnem programu oz. stanju vezja (npr. "P20"). Naslednje stanje vezja bo
torej  odvisno  od  sedanjega  stanja  in  od  trenutnih  vhodov.  Zato  sekvenčna
vezja  vedno  vsebujejo  povratno  povezavo.  Pri  kombinacijskih  vezjih  so  bili
izhodi vezja ob vsakem časovnem trenutku določeni le s trenutno kombinacijo
vhodnih spremenljivk. Shematsko sekvenčno vezje predstavimo takole:
## p98
90   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Slika  4.2  Shematski  prikaz  sinhronskega  sekvenčnega  vezja  v  Mooreovi  izvedbi.  xi  –  vektor
vhodnih spremenljivk, yi – vektor izhodnih spremenljivk, Qi(n) – vektor (sedanjih) spremenljivk
stanj, CLK – ura. Prekinjena črta prikazuje povezavo v primeru Mealyjeve izvedbe sekvenčnega
vezja.
Kombinacijski del sekvenčnega vezja lahko zgradimo iz logičnih vrat ali iz vezij
višje stopnje integracije, ki smo jih spoznali v prejšnjih poglavjih. Spominski del
sekvenčnega  vezja  pa  sestavljajo  spominske  celice,  ki  omogočajo  pomnjenje
stanja  v  vezju.  Poznamo  štiri  osnovne  vrste  spominskih  celic:  SR,  D,  T  in  JK.
Preden  jih  bomo  podrobno  predstavili,  si  poglejmo,  kako  z  logičnimi  vrati
zgradimo najpreprostejšo spominsko celico.
4.2 Osnovne spominske celice
Vzemimo negator in izhod Q povežimo z vhodom:
 Slika 4.3 Negator s povratno zvezo.
Izhod  negatorja  se  bo  izmenično  spreminjal  med  logično  0  in  logično  1  z
zakasnitvijo, enako zakasnitvi negatorja. Dodajmo v vezje še en negator:
 Slika 4.4 Primitivna spominska celica.
Sedaj se izhod Q ne spreminja več, ampak ohranja konstantno vrednost. Dobili
smo preprosto (primitivno) spominsko celico. Težava te celice je v tem, da ne
moremo predvideti vrednosti na njenem izhodu (lahko je 0 ali 1) in da vanjo ne
moremo zapisovati podatkov. Zamenjajmo negatorje z vrati NOR in odprimo
vhode v vrata:
## p99
4. Sinhronska sekvenčna vezja
 91
 Slika 4.5 Osnovna spominska celica – zapah.
Dobili smo osnovno spominsko celico, v katero lahko zapišemo podatek (en bit)
oz. shranjeni podatek iz celice preberemo. Imenujemo jo zapah (angl. latch).
Njeno delovanje prikazuje tabela:
 A  B  Q  Q
 0  0  Q  Q
 0  1  1  0
 1  0  0  1
 1  1   0*   0*
Pri tej celici vhodna kombinacija AB = 11 povzroči protislovno izhodno stanje,
saj  dobimo  na  negiranem  in  nenegiranem  izhodu  enako  vrednost,Q =Q=0.
Ker  je  pri  prehodu  AB  iz  11  v  00  izhodno  stanje  nepredvidljivo,  se  temu
prehodu  izogibamo.  Kadar  želimo  podatke  zapisovati  oziroma  brati  le  ob
določenih  časovnih  trenutkih,  dodamo  še  vhod  za  sinhronizacijo,  C,  ki  lahko
predstavlja urin pulz (CLK) ali pa krmilni signal (Control, Enable). Pravimo, da
smo dobili sinhronizirano spominsko celico oz. sinhronizirani zapah. Celico na
Sliki 4.5, v nesinhronizirani in sinhronizirani obliki, lahko prikažemo tudi tako:
 Slika 4.6 Nesinhronizirani (levo) in sinhronizirani (desno) zapah.
Zapis  podatka  v  celico  se  zgodi  v  času,  ko  je  na  vhodu  C  prisotna  enica.  Z
zakasnitvijo se nato spremeni izhod Q. Celico na Sliki 4.6 imenujemo set ‐ reset
celica, oz. sinhronizirani zapah SR. Z enico na vhodu B (Set) se namreč podatek
## p100
92   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
naloži v celico (Q = 1), z enico na vhodu A (Reset) pa se izbriše (Q = 0), zato ta vhoda
pogosto označujemo s črkama S in R. V praksi namesto vrat AND in NOR uporabimo
vrata NAND. V nadaljevanju bomo predstavili zgradbo in delovanje dveh osnovnih
zapahov, ki sta zgrajena z vrati NAND.
Zapah SR
 Shema  Pravilnostna tabela
 C  S  R  Q  Q
 0  X  X  Q  Q
 1  0  0  Q  Q
 1  0  1  0  1
 1  1  0  1  0
 1  1  1   1*   1*
 X – poljubno, 0 ali 1
Karakteristična tabela (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 S(n)  R(n)  Q(n)  Q(n+1)
 0  0  0  0
 0  0  1  1
 0  1  0  0
 0  1  1  0
 1  0  0  1
 1  0  1  1
 1  1  0   1*
 1  1  1   1*
 Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  S(n)  R(n)
 0  0  0  X
 0  1  1  0
 1  0  0  1
 1  1  X  0
X – poljubno, 0 ali 1
## p101
4. Sinhronska sekvenčna vezja
 93
Zapah D
 Shema  Pravilnostna tabela
 C  D  Q  Q
 0  X  Q  Q
 1  0  0  1
 1  1  1  0
 X – poljubno, 0 ali 1
 Karakteristična tabela
 (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 D(n)  Q(n)  Q(n+1)
 0  0  0
 0  1  0
 1  0  1
 1  1  1
 Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  D(n)
 0  0  0
 0  1  1
 1  0  0
 1  1  1
V teoriji obstajata tudi zapah JK in zapah T, ki pa se v praksi ne uporabljata, saj
je  njuno  delovanje  pri  pogojih  JK  =  11,  oz.  T  =  1  nestabilno.  V  času  trajanja
pulza  C  se  namreč  izhoda  zapahov  stalno  spreminjata  s  frekvenco,  ki  jo
določajo  zakasnitve  logičnih  vrat.  V  splošnem  za  zapahe  velja,  da  se  njihovi
izhodi odzivajo na vhodne spremembe ves čas trajanja pulza C. Kadar želimo
odzivnost spominskih celic omejiti le na točno določene trenutke, npr. le na
naraščajoče  ali  padajoče  dele  pulza  C,  uporabimo  spominske  celice  z
dinamičnim  proženjem,  oz.  flip‐flope.  Poglejmo  si  še  zgradbo  in  delovanje
osnovnih flip‐flopov, ki se v praksi največkrat uporabljajo.
## p102
94   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Flip‐flop D
 Shema  Pravilnostna tabela
 C  D  Q  Q
 X  X  Q  Q
   0  0  1
   1  1  0
 X – poljubno, 0 ali 1
 Karakteristična tabela
 (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 D(n)  Q(n)  Q(n+1)
 0  0  0
 0  1  0
 1  0  1
 1  1  1
  Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  D(n)
 0  0  0
 0  1  1
 1  0  0
 1  1  1
## p103
4. Sinhronska sekvenčna vezja
 95
Flip‐flop JK
 Shema
 Pravilnostna tabela   Karakteristična tabela
 (Q(n): sed. stanje, Q(n+1): nasl. stanje)
 C  J  K  Q  Q   J(n)  K(n)  Q(n)  Q(n+1)
 X  X  X  Q  Q   0  0  0  0
 0  0  1  1
   0  0  Q  Q
 0  1  0  0
 0  1  0  1
 0  1  1  0
   1  0  1  0
 1  0  0  1
   1  1  Q   Q
 1  0  1  1
 1  1  0  1
 1  1  1  0
 Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  J(n)  K(n)
 0  0  0  X
 0  1  1  X
 1  0  X  1
 1  1  X  0
X – poljubno, 0 ali 1
## p104
96   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Flip‐flop T
 Shema (izvedba s f‐f D)  Pravilnostna tabela
 C  T  Q  Q
 X  X  Q  Q
   0  Q  Q
   1  Q   Q
 X – poljubno, 0 ali 1
 Shema (izvedba s f‐f JK)
 Karakteristična tabela
 (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 T(n)  Q(n)  Q(n+1)
 0  0  0
 0  1  1
 1  0  1
 1  1  0
   Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  T(n)
 0  0  0
 0  1  1
 1  0  1
 1  1  0
## p105
4. Sinhronska sekvenčna vezja
 97
4.3 Izvedbe sinhronskih sekvenčnih vezij
Sekvenčna  vezja  ponavadi  gradimo  v  eni  od  dveh  standardnih  izvedb:
Mooreovi  ali  Mealyjevi  izvedbi.  Pri  Mooreovi  izvedbi  ima  vsako  stanje  le  en
izhod, pri Mealyjevi pa ima lahko vezje v nekem stanju več različnih vrednosti
izhodov. Ker se pri Mealyjevi izvedbi vezja izhod spremeni že ob spremembi
vhodnih  spremenljivk,  pri  Mooreovi  pa  šele,  ko  prispemo  v  dano  stanje,
pravimo, da Mealyjevo vezje prehiteva Mooreovega. Ker med stanji prehajamo
ob  točno  določenih  trenutkih,  ki  jih  določa  zunanja  ura  (clock,  CLK),  takim
vezjem pravimo sinhronska sekvenčna vezja.
Slika 4.7 Diagram stanj sinhronskega sekvenčnega vezja v Mooreovi (levo) in Mealyjevi (desno)
izvedbi. x – vhod, y – izhod, Si – stanje.
Izhod pri Mooreovi izvedbi je določen s trenutnim stanjem vezja, pri Mealyjevi
pa s trenutnim stanjem in vhodom. Razliko med obema izvedbama prikazuje
časovni diagram na Sliki 4.8, ki ga dobimo iz diagramov stanj na Sliki 4.7.
Slika 4.8 Časovni diagram za vezji na Sliki 4.7. Prikazan je primer, ko se na vhodu pojavi sekvenca
100100. Zaradi zakasnitev logičnih vrat sta izhoda nekoliko zakasnjena glede na CLK. yMo – izhod
iz vezja v Mooreovi izvedbi, yMe – izhod iz vezja v Mealyjevi izvedbi.
Sekvenčna  vezja  načrtujemo  tako,  da  iz  zahtev v besedilu  narišemo  diagram
stanj  ali  tabelo  stanj,  nato  stanja  zakodiramo,  zapišemo  vzbujalno  tabelo,
poiščemo poenostavljene vhodne enačbe spominskih celic in izhodne enačbe
vezja in narišemo vezje. Kadar želimo analizirati delovanje sekvenčnega vezja,
## p106
98   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
pa gremo po obratni poti: iz vezja najprej zapišemo vhodne enačbe spominskih
celic in izhodne enačbe vezja, zapišemo vzbujalno tabelo in narišemo diagram
oziroma tabelo stanj.
 Naloga 4.1
 Narišite  časovni  potek  izhoda  Q  spominskih  celic  na  sliki,  če  so  podani
 časovni poteki vhodnih spremenljivk.
 a)
 b)
 c)
 a) Podana  spominska  celica  je  zapah  D.  Izhod  celice  bo sledil  vhodu  le  v
 časovnih  intervalih,  ko  je  prisoten  sinhronizacijski  pulz  CLK.  Zaradi
 zakasnitev  logičnih  vrat,  iz  katerih  je  sestavljena  spominska  celica,  je
 izhod vedno nekoliko zakasnjen glede na vhod. Časovni diagram izhoda
 Q je naslednji:
## p107
4. Sinhronska sekvenčna vezja
 99
 b) Podana celica je flip‐flop D, oziroma celica z dinamičnim proženjem. To
 označuje trikotnik na vhodu CLK. Izhod iz flip‐flopa D se bo spreminjal le
 ob naraščajočih (pozitivnih oz. sprednjih) prehodih CLK pulza:
 c) Podan je zapah SR. Izhod se bo spreminjal v času trajanja pulza CLK, po
 pravilih, ki veljajo za celico SR:
Naloga 4.2
Na spletu poiščite oznake čipov, ki vsebujejo spominske celice D, JK in T z
dinamičnim proženjem (flip‐flop). Preverite tudi, katera vezja vsebujejo čipi z
oznakami:  74HC279,  74HC93,  74HC193,  74LS373,  74HC195,  74LS90,
74HC164.
Z malce brskanja najdemo za spominsko celico D vezje 74HC74 (vsebuje dve
celici D), za spominsko celico JK vezje 74HC76 (vsebuje dve celici JK), za celico T
pa vezja ne najdemo, saj ga lahko dobimo tako, da celici JK povežemo vhoda J
in K skupaj.
## p108
100   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Vezje 74HC279 vsebuje štiri zapahe SR, vezje 74HC93 je 4‐bitni serijski (ripple)
binarni števec, vezje 74HC193 je 4‐bitni dvosmerni (up/down) binarni števec,
vezje  74LS373  vsebuje  osem  zapahov  D,  vezje  74HC195  je  4‐bitni  paralelni
register,  vezje  74LS90  je  dekadni  števec,  vezje  74HC164  pa  je  8‐bitni
serijsko/paralelni register.
Naloga 4.3
Zgradite sinhronski števec, ki šteje navzgor po modulu 4. Za kombinacijski
del vezja uporabite logična vrata, za spominski del pa celice D.
Števci so najbolj osnovna sekvenčna vezja. Štejejo v danem zaporedju navzgor,
navzdol ali v obe smeri. Modul štetja 4 pomeni, da ima števec 4 stanja in torej
navzgor šteje v zaporedju 0, 1, 2, 3, 0, 1, … Narišimo najprej diagram stanj za
tak števec. Ker števec lahko šteje v zahtevanem zaporedju ob vsakem proženju,
vhodnih  pogojev  ne  potrebujemo.  Izhodi  so  odvisni  le  od trenutnega  stanja,
zato bomo vezje zgradili v Mooreovi izvedbi:
Če  želimo  zgraditi  digitalno  vezje,  moramo  posameznim  stanjem  pripisati
ustrezne binarne vrednosti; pravimo, da stanja zakodiramo. To lahko naredimo
na več načinov, ponavadi pa izberemo kar naravno binarno kodo. Drugačen izbor
kode  delovanja  vezja  ne  bo  spremenil,  vplival  pa  bo  na  zgradbo  in  obsežnost
vezja.  V  primeru  števca  bomo  najpreprostejše  vezje  dobili,  če  bomo  stanja
zakodirali enako kot izhode. V tem primeru bodo namreč izhodi iz spominskih
celic, ki določajo stanja vezja, kar enaki izhodom iz vezja, izhodno kombinacijsko
vezje pa ne bo potrebno. Zapišimo diagram stanj v obliki tabele stanj:
     Tabela stanj:     Kodirna tabela:
 Sed.  Nasl.     Q1  Q2
 stanje  stanje
 S0  0  0
 S0  S1  S1  0  1
 S1  S2  S2  1  0
 S2  S3  S3  1  1
 S3  S0
V  kodirni  tabeli  sta  Q1  in  Q2  spremenljivki  stanj,  ki  ju  dobimo  na  izhodih
spominskih celic. Število spremenljivk stanj nam pove, koliko spominskih celic
## p109
4. Sinhronska sekvenčna vezja
 101
bomo potrebovali za realizacijo vezja. V našem primeru sta spremenljivki stanj
dve, kar pomeni, da bomo potrebovali dve celici, postopek načrtovanja pa je
najpreprostejši, če izberemo celici D. V splošnem je število spominskih celic, ki
jih potrebujemo za realizacijo, določeno kot najmanjša vrednost N, pri kateri je
2N več ali enako številu stanj.
Zapišimo  sedaj  vzbujalno  tabelo,  iz  katere  bomo  določili  vhodni  enačbi
spominskih celic (D1, D2) in izhodni enačbi (y1, y2). V tabelo na levo stran najprej
zapišemo vsa možna sedanja stanja, ki se lahko pojavijo v vezju (Q1(n)Q2(n)). Iz
diagrama  oziroma  tabele  stanj  nato  razberemo  še  naslednja  stanja
(Q1(n+1)Q2(n+1)), ki ustrezajo posameznim sedanjim stanjem.
 Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  D1  D2  y1  y2
 0  0  0  1
 0  1  1  0
 1  0  1  1
 1  1  0  0
Stolpce za vhoda celic D1 in D2 določimo iz vzbujalne tabele za spominsko celico D:
 Q(n)  Q(n+1)  D(n)  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  D1  D2  y1  y2
 0  0  0  0  0  0  1  0  1  0  0
 0  1  1  0  1  1  0  1  0  0  1
 1  0  0  1  0  1  1  1  1  1  0
 1  1  1  1  1  0  0  0  0  1  1
Na  primer,  D2  v  tretji  vrstici  vzbujalne  tabele  dobimo  tako,  da  pogledamo,
kakšen mora biti D, da se bo vzbujalna spremenljivka Q2 spremenila iz Q2(n) v
Q2(n+1), torej iz 0 v 1. Iz vzbujalne tabele za spominsko celico D razberemo, da
bomo želeno spremembo dobili, ko bo D2 = 1. Ker izhodnega kombinacijskega
vezja  ne  potrebujemo,  bosta  izhoda  y1,  y2  kar  enaka  trenutnim  izhodom
spominskih celic oziroma spremenljivkam stanj (Q1(n)Q2(n)).
S  pomočjo  vzbujalne  tabele  lahko  sedaj  zgradimo  vezje.  Za  spominski  del
sekvenčnega  vezja  smo  že  ugotovili,  da  potrebujemo  dve  spominski  celici,
sedaj  pa  je  potrebno  realizirati  še  vhodni  kombinacijski  del  (glej  shemo
sekvenčnega  vezja  na  Sliki  4.2).  Da  dobimo  zahtevane  spremembe
spremenljivk  stanj  Qi(n)  na  izhodu  spominskih  celic,  potrebujemo  ustrezno
vhodno  kombinacijsko  vezje,  ki  bo  na  vhoda  spominskih  celic  (D1,  D2)
pripeljalo  signale,  kot  jih  določa  vzbujalna  tabela.  Na  primer,  v  tretji  vrstici
vzbujalne tabele lahko vidimo, da bomo ob urinem pulzu CLK prešli iz stanja S2
(Q1(n) = 1, Q2(n) = 0) v stanje S3 (Q1(n+1) = 1, Q2(n+1) = 1). Ta sprememba stanja pa
se bo zgodila le, če bodo vhodi v spominske celice D1 = 1, D2 =1. Na izhodu bo
## p110
102   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
takrat y1 = 1, y2 = 0. Vhoda v vhodni kombinacijski del vezja bosta torej Q1(n),
Q2(n),  izhoda  iz  vhodnega  kombinacijskega  vezja  pa  D1,  D2.  Ko  poznamo
spremenljivke na vhodih in izhodih kombinacijskega vezja, nam preostane le,
da poiščemo minimalni zapis izhodov kombinacijskega vezja Di:
 D1 (Q1( n),Q2( n))=Q1( n)Q2( n)+Q1( n)Q2( n)=Q1( n) Q2( n)
 D2 (Q1( n),Q2( n))=Q2( n)
Vhodno kombinacijsko vezje bo sestavljeno le iz enih logičnih vrat, izhodnega
kombinacijskega  vezja  pa  ne  bo,  saj  smo  stanji  Q1  in  Q2  zakodirali  tako,  da
hkrati predstavljata tudi izhoda:
 y 1(Q1( n),Q2( n))=Q1( n)
 y 2(Q1( n),Q2( n))=Q2( n)
Narišimo vezje:
V splošnem bi kombinacijski del vezja lahko realizirali tudi z multipleksorji, z
vezjem  PROM,  …  V  praksi  takšnih  števcev  ne  gradimo  iz  posameznih
spominskih celic, temveč kupimo integrirano vezje, v katerem je vezje števca že
vgrajeno.
Naloga 4.4
Zgraditi želimo števec, ki šteje navzgor po modulu 9 (0, 1, 2 …, 8, 0, 1, …). Na
voljo  imate  vezje  dvosmernega  (up/down)  binarnega  števca  74HC193  in
logična vrata NOR. Prikažite potrebne povezave za pravilno delovanje števca.
## p111
4. Sinhronska sekvenčna vezja
 103
V podatkovnih listih vezja 74HC193 najprej poiščemo podatke o delovanju in
priključnih sponkah čipa (Slika 4.9).
Slika 4.9 Prikaz priključnih sponk dvosmernega (up/down) števca v integriranem vezju 74HC193.
Qi – izhodi (Q0 je izhod z najmanjšo utežjo), Di – podatkovni vhodi, s katerimi naložimo poljubno
začetno vrednost štetja (D0 je vhod z najmanjšo utežjo), CPD – CLK za štetje navzdol, CPU – CLK za
štetje navzgor, MR – resetiranje števca, TCD in TCU – izhoda za proženje naslednjega števca v
kaskadni vezavi več števcev, PL – aktivacija vhodov D,  VCC – napajanje, GND – masa.
Za  štetje  navzgor  moramo  CLK  pripeljati  na  sponko  CPU.  V  tem  primeru  bo
števec  štel  od  0000  do  1111,  nato  pa  bo  ponovno  začel  šteti  od  0000.  Ker
želimo zgraditi števec po modulu 9, ga moramo resetirati, ko se bo na izhodu
pojavila kombinacija 1000. Takrat bodo Q3 = 1, Q2 = 0, Q1 = 0, Q0 = 0, tako da bo
vrednost 1 zavzela funkcija:
 f (Q3 ,Q2 ,Q1 ,Q0)=Q3Q2Q1Q0
To funkcijo moramo priključiti na vhod MR (reset) števca. Za realizacijo vezja
torej potrebujemo še ena štirivho dna vrata AND in tri negatorje, torej vsaj dva
različna čipa. Lahko pa funkcijo zapišemo tudi drugače:
 f (Q3 ,Q2 ,Q1 ,Q0)=Q3Q2Q1Q0 =Q3+Q2+Q1+Q0
V  tem  primeru  potrebujemo  štirivhodna  vrata  NOR  in  en  negator.  V  vezju
74HC4002  je  na  voljo  dvoje  štirivhodnih  vrat  NOR,  tako  da  lahko  ena
uporabimo za negacijo spremenljivke Q3. Tako števec po modulu 9 zgradimo le
z  dvema  čipoma.  Za  pravilno  delovanje  je  potrebno  vhoda  CPD  in  PL  števca
postaviti na 1, vhode Di pa na 0 ali 1, kar razberemo iz podatkovnih listov.
## p112
104   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Naloga 4.5
Zgradite  dve  sekvečni  vezji,  vsako  sposobno  dveh  različnih  načinov
delovanja, med katerima izbiramo s spremenljivko x. Prvo vezje naj deluje
kot  dvobitni  števec  po  modulu  3,  ki  pri  x  =  0  šteje  navzgor,  pri  x  =  1  pa
navzdol. Drugo vezje pa naj pri x = 0 deluje kot navadni dvobitni register, ki
shrani vhodni podatek A1A2, pri x = 1 pa kot pomikalni register, ki pomakne
obstoječo vrednost Q1 v Q2, vhod A2 pa zapiše v Q1. Za realizacijo uporabite
spominske celice D in minimalno število logičnih vrat.
Zgraditi moramo dve sekvenčni vezji, eno, ki bo štelo (števec), in drugo, ki bo
premikalo  podatke  (register).  Način  delovanja  vezja  bomo  izbirali  z  vhodno
spremenljivko x in sicer:
 vezje 1  vezje 2
 funkcija  funkcija
 x  x
 vezja  vezja
 0  štetje navzgor  0  navadni register
 1  štetje navzdol  1  pomikalni register
Zgradimo najprej števec, ki bo imel tri stanja (modul 3), štel pa bo navzgor in
navzdol. Diagram stanj za števec:
Smer štetja določa vhod x. Ko bo x = 0, bo števec štel navzgor, pri  x = 1 pa
navzdol. Stanja zakodirajmo z naravno binarno kodo:
## p113
4. Sinhronska sekvenčna vezja
 105
   Q1  Q2
 S0  0  0
 S1  0  1
 S2  1  0
Za realizacijo števca bomo torej potrebovali dve spominski celici D. Iz diagrama
stanj zapišimo tabelo stanj in izhodov za števec:
 Nasl. stanje  Izhod
 Sed.
 stanje
 x=0  x=1  y1y2
 S0  S1  S2  00
 S1  S2  S0  01
 S2  S0  S1  10
Napišimo vzbujalno tabelo:
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  D1  D2  y1  y2
 0  0  0  0  1  0  1  0  0
 0  0  1  1  0  1  0  0  1
 0  1  0  0  0  0  0  1  0
 0  1  1  X  X  X  X  X  X
 1  0  0  1  0  1  0  0  0
 1  0  1  0  0  0  0  0  1
 1  1  0  0  1  0  1  1  0
 1  1  1  X  X  X  X  X  X
Za  spominski  del  sekvenčnega  vezja  smo  že  ugotovili,  da  potrebujemo  dve
spominski celici, sedaj pa je potrebno realizirati še kombinacijski del. Vhodi v
kombinacijsko vezje so x, Q1(n), Q2(n), izhoda iz kombinacijskega vezja pa sta D1
in D2. Poiščimo minimalni zapis enačb spominskih celic in izhodnih enačb:
D1:        xQ1(n)    D2:        xQ1(n)
      00  01  11  10        00  01  11  10
 0  0  0  0  1  0  1  0  1  0
 Q2(n)  Q2(n)
 1  1  X  X  0  1  0  X  X  0
## p114
106   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
y1:        xQ1(n)    y2:        xQ1(n)
      00  01  11  10        00  01  11  10
 0  0  1  1  0  0  0  0  0  0
 Q2(n)  Q2(n)
 1  0  X  X  0  1  1  X  X  1
 D1 ( x ,Q1( n),Q2( n))= xQ2( n)+xQ1( n)Q2( n) y1 ( x ,Q1( n),Q2( n))=Q1( n)
 D ( x ,Q ,Q )= xQ +xQ Q y 2( x ,Q1( n),Q2( n))=Q2( n)
 2 1( n) 2( n) 1( n) 1( n) 2( n)
Na podoben način zgradimo še vezje dvobitnega registra. Shemo navadnega in
pomikalnega (serijskega) registra prikazuje slika 4.10.
 navadni
 register
 pomikalni
 register
 Slika 4.10 Shema navadnega in pomikalnega registra. ff‐i – spominske celice, Ai ‐ vhodi, Qi –
 izhodi spominskih celic.
Pri  navadnem  registru  se  vsi  vhodni  podatki  Ai  hkrati  prenesejo  na  izhode
spominskih  celic  Qi,  torej  Qi(n+1)  =  Ai.  Pri  pomikalnem  registru  pa  se  vhodni
podatki postopoma pomikajo od prve do zadnje celice, torej Q1(n+1) = A, Q2(n+1) =
Q1(n), … Delovanje registra bolje ponazorimo s tabelo stanj kot pa z diagramom:
 Sed.  Nasl. stanje  Izhod    Q1  Q2
 stanje  x=0  x=1  y1y2  S0  0  0
 S0  A1,A2  A2,Q1(n)  00  S1  0  1
 S1  A1,A2  A2,Q1(n)  01  S2  1  0
 S2  A1,A2  A2,Q1(n)  10  S3  1  1
 S3  A1,A2  A2,Q1(n)  11
Ker  imamo  2‐bitne  vhodne  podatke  (A1,  A2),  bomo  za  njihovo  shranjevanje
potrebovali dve spominski celici. Ko bo vhodna spremenljivka x = 0, bo vezje
## p115
4. Sinhronska sekvenčna vezja
 107
vhodne  podatke  A1A2  shranilo,  ko  bo  x  =  1,  pa  pomikalo  (v  tem  primeru
shranjujemo  le  A2).  Zapišimo  vzbujalno  tabelo  za  register.  Ker  imamo  v  tem
primeru  pet  vhodnih  spremenljivk  (x  določa  delovanje  vezja,  A1  in  A2
predstavljata  podatke,  Q1(n)  in  Q2(n)  pa  trenutni  spremenljivki  stanj)  bo
vzbujalna tabela nekoliko obsežnejša, saj bo vsebovala 32 vrstic:
 x  A1  A2  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  D1  D2  y1  y2
 0  0  0  0  0  0  0  0  0  0  0
 0  0  0  0  1  0  0  0  0  0  1
 0  0  0  1  0  0  0  0  0  1  0
 0  0  0  1  1  0  0  0  0  X  X
 0  0  1  0  0  0  1  0  1  0  0
 0  0  1  0  1  0  1  0  1  0  1
 0  0  1  1  0  0  1  0  1  1  0
 0  0  1  1  1  0  1  0  1  X  X
 0  1  0  0  0  1  0  1  0  0  0
 0  1  0  0  1  1  0  1  0  0  1
 0  1  0  1  0  1  0  1  0  1  0
 0  1  0  1  1  1  0  1  0  1  1
 0  1  1  0  0  1  1  1  1  0  0
 0  1  1  0  1  1  1  1  1  0  1
 0  1  1  1  0  1  1  1  1  1  0
 0  1  1  1  1  1  1  1  1  1  1
 1  0  0  0  0  0  0  0  0  0  0
 1  0  0  0  1  0  0  0  0  0  1
 1  0  0  1  0  0  1  0  1  1  0
 1  0  0  1  1  0  1  0  1  1  1
 1  0  1  0  0  1  0  1  0  0  0
 1  0  1  0  1  1  0  1  0  0  1
 1  0  1  1  0  1  1  1  1  1  0
 1  0  1  1  1  1  1  1  1  1  1
 1  1  0  0  0  0  0  0  0  0  0
 1  1  0  0  1  0  0  0  0  0  1
 1  1  0  1  0  0  1  0  1  1  0
 1  1  0  1  1  0  1  0  1  1  1
 1  1  1  0  0  1  0  1  0  0  0
 1  1  1  0  1  1  0  1  0  0  1
 1  1  1  1  0  1  1  1  1  1  0
 1  1  1  1  1  1  1  1  1  1  1
## p116
108   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Minimalni zapis enačb spominskih celic in izhodnih enačb lahko določimo kar iz
vzbujalne tabele:
 D1 ( x ,A1 ,A2 ,Q1( n),Q2( n))=xA1 +xA2
 D2 ( x ,A1 ,A2 ,Q1( n),Q2( n))=xA2 +xQ1( n)
 y 1( x ,A1 ,A2 ,Q1( n),Q2( n))=Q1( n)
 y 2( x ,A1 ,A2 ,Q1( n),Q2( n))=Q2( n)
Narišimo  še  vezji  za  števec  (levo)  in  register  (desno),  ki  sta  nekoliko  bolj
obsežni:
Naloga 4.6
Iz podanega diagrama stanj zgradite sinhronsko sekvenčno vezje. Uporabite
spominske  celice  JK  in  minimalno  število  logičnih  vrat.  Za  kakšno  izvedbo
sinhronskega vezja gre?
## p117
4. Sinhronska sekvenčna vezja
 109
Iz  diagrama  najprej  zapišemo  tabelo  stanj,  stanja  pa  nato  zakodiramo.  Za
kodiranje štirih stanj zadoščata dve spremenljivki stanj (Q1 in Q2), kar pomeni,
da bomo za realizacijo vezja potrebovali dve spominski celici JK.
Tabela stanj:  Kodirna tabela:
 Sed.  Nasl. st./Izhod    Q1  Q2
 stanje
 x=0  x=1  S0  0  0
 S0  S3/0  S1/0  S1  0  1
 S1  S2/0  S0/0  S2  1  0
 S2  S1/0  S3/1  S3  1  1
 S3  S2/0  S1/1
Vzbujalna tabela:
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  J1  K1  J2  K2  y
 0  0  0  1  1  1  X  1  X  0
 0  0  1  1  0  1  X  X  1  0
 0  1  0  0  1  X  1  1  X  0
 0  1  1  1  0  X  0  X  1  0
 1  0  0  0  1  0  X  1  X  0
 1  0  1  0  0  0  X  X  1  0
 1  1  0  1  1  X  0  1  X  1
 1  1  1  0  1  X  1  X  0  1
Vrednosti v stolpcih J in K določimo s pomočjo vzbujalne tabele za celico JK:
 Q(n)  Q(n+1)  J(n)  K(n)
 0  0  0  X
 0  1  1  X
 1  0  X  1
 1  1  X  0
Iz stolpcev J1, K1, J2, K2 in y zapišemo Karnaughove diagrame za teh pet funkcij,
z minimizacijo pa dobimo še enačbe:
J1:        xQ1(n)    K1:        xQ1(n)
      00  01  11  10        00  01  11  10
 0  1  X  X  0  0  X  1  0  X
 Q2(n)  Q2(n)
 1  1  X  X  0  1  X  0  1  X
## p118
110   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
J2:        xQ1(n)    K2:        xQ1(n)
      00  01  11  10        00  01  11  10
 0  1  1  1  1  0  X  X  X  X
 Q2(n)  Q2(n)
 1  X  X  X  X  1  1  1  0  1
y:        xQ1(n)      J1 ( x ,Q1( n),Q2( n))= x
      00  01  11  10
 K 1( x ,Q1( n),Q2( n))= xQ2( n) +xQ2( n)
 0  0  0  1  0
 J2 ( x ,Q1( n),Q2( n))=1
 Q2(n)
 1  0  0  1  0  K 2( x ,Q1( n),Q2( n))= x +Q1( n)
 y ( x ,Q1( n),Q2( n))= xQ1( n)
Na podlagi enačb lahko narišemo še vezje:
Iz enačb (in vezja) vidimo, da je izhod y odvisen od vhodne spremenljivke x in
spremenljivke  stanj  Q1,  kar  pomeni,  da  gre  za  Mealyjevo  izvedbo  vezja.  To
hkrati tudi pomeni, da  ima  lahko Mealyjevo vezje v posameznem  stanju več
različnih vrednosti na izhodu, odvisno od vrednosti x.
Izvedbo vezja bi lahko določili že iz diagrama stanj in sicer tako, da bi pogledali,
kakšni so izhodi, ko pridemo v dano stanje (gledamo povezave, ki kažejo v dano
stanje). Če je pri vseh poteh, po katerih pridemo v posamezno stanje, izhod
enak, gre za Mooreovo izvedbo vezja. Če pa je izhodov več, gre za Mealyjevo
izvedbo. Ker v našem vezju v stanje S1 lahko pridemo iz stanja S0, S2 in S3, pri
tem pa so izhodi različni (0, 0 in 1), gre torej za Mealyjevo izvedbo vezja.
V  Mealyjevem  diagramu  stanj  povezave  ponavadi  zapisujemo  v  obliki  x/y
(vhod/izhod)  ob  puščicah,  ki  označujejo  ustrezne  prehode.  Vendar  pa  samo
## p119
4. Sinhronska sekvenčna vezja
 111
način označevanja ni dovolj, da bi avtomatično sklepali o izvedbi vezja. Vedno
je potrebno preveriti izhode ali zapisati izhodno enačbo.
 Naloga 4.7
 Pretvorite vezje iz prejšnje naloge iz Mealyjeve v Mooreovo obliko.
Pretvorbo najlažje naredimo, če izhajamo iz diagrama stanj. Poglejmo, kakšni
so  izhodi pri  prehodih v posamezno stanje. Pri tem gledamo  le povezave,  ki
kažejo v stanje. Ugotovimo naslednje:
  v stanje S0 pridemo iz S1, pri tem je izhod 0,
  v stanje S1 pridemo iz S0, S2 in S3, izhod je 0 ali 1,
  v stanje S2 pridemo iz S1 in S3, izhod je v obeh primerih 0,
  v stanje S3 pridemo iz S0 in S2, izhod je 0 ali 1.
Ker ima v Mooreovi izvedbi vezja v vsakem stanju izhod lahko le eno vrednost,
moramo vsako stanje, ki ima različne izhode (npr. S1 in S3) nadomestiti s toliko
novimi stanji, kolikor je različnih izhodov v teh stanjih. Stanje S1 tako razširimo
v novi stanji S10 (izhod 0) in S11 (izhod 1), stanje S3 pa v S30 (izhod 0) in S31 (izhod
1). Stanji S0 in S2 ostaneta nespremenjeni.
Diagram  stanj  za  vezje  v  Mooreovi  izvedbi  bo  tako  imel  šest  stanj.  Preden
narišemo celoten diagram, si za lažje razumevanje poglejmo, kako povezave v
nekem stanju SX v Mealyjevi  izvedbi pretvorimo v povezave  med SX0 in SX1 v
Mooreovi izvedbi:
                   Mealy                    Moore
Pri  pretvorbi  upoštevamo,  da  povezave  med  stanji  v  Mooreovem  diagramu
določimo glede na izhode v Mealyjevem diagramu. Na primer, pri Mealyjevem
diagramu pri vhodu x = 0 pridemo v stanje SX, pri tem pa je izhod y = 1. Ker smo
pri  Mooreovem  diagramu  SX  nadomestili  s  stanji  SX0  (y  =  0)  in  SX1  (y  =  1),
moramo  povezavo  x  =  0  povezati  v  stanje,  ki  ima  izhod  y  =  1,  torej  v  SX1.
## p120
112   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Povezavo x = 0 iz stanja SX v Mealyjevem diagramu pretvorimo v povezavi iz
obeh  novih  stanj  (SX0,  SX1)  v  Mooreovem  diagramu.  Obe  novi  stanji  skupaj
namreč  predstavljata  prejšnje  stanje  SX.  Na  podoben  način  pretvorimo  še
povezavo x = 1, ki se začne in zaključi v stanju SX. Na koncu preverimo, če iz
vsakega stanja izhajata po dve povezavi, za x = 0 in x = 1.
Pretvorba diagrama iz naloge izgleda takole:
                    Mealy                          Moore
Ko  imamo  narisan  diagram  stanj,  lahko  zapišemo  tabelo  stanj.  Pri  tabeli  je
potrebno paziti na izhode, ki pri Mooreovi izvedbi ustrezajo sedanjim stanjem!
Na primer, če se nahajamo v stanju S31, bo izhod y = 1. Če se na vhodu pojavi
x  =  0,  se  ob  urinem  impulzu  premaknemo  v  S2,  ki  ima  izhod  y  =  0,  kar
razberemo tudi iz tabele za sedanje stanje S2.
 Tabela stanj:               Kodirna tabela:
 Sed.  Nasl. stanje  Izhod    Q1  Q2  Q3
 stanje
 x=0  x=1  y  S0  0  0  0
 S0  S30  S10  0  S10  0  0  1
 S10  S2  S0  0  S11  0  1  0
 S11  S2  S0  1  S2  0  1  1
 S2  S10  S31  0  S30  1  0  0
 S30  S2  S11  0  S31  1  0  1
 S31  S2  S11  1
Za kodiranje šestih stanj potrebujemo tri spremenljivke stanj (Q1, Q2, Q3), kar
pomeni, da bo vezje vsebovalo tri spominske celice JK. V primerjavi z vezjem v
Mealyjevi izvedbi, je Mooreovo vezje torej bolj obsežno. V splošnem velja, da
je vezje v Mooreovi izvedbi vedno vsaj enako ali bolj obsežno kot v Mealyjevi.
## p121
4. Sinhronska sekvenčna vezja
 113
Zapišimo vzbujalno tabelo:
 x  Q1(n)  Q2(n)  Q3(n)  Q1(n+1)  Q2(n+1)  Q3(n+1)  J1  K1  J2  K2  J3  K3  y
 0  0  0  0  1  0  0  1  X  0  X  0  X  0
 0  0  0  1  0  1  1  0  X  1  X  X  0  0
 0  0  1  0  0  1  1  0  X  X  0  1  X  1
 0  0  1  1  0  0  1  0  X  X  1  X  0  0
 0  1  0  0  0  1  1  X  1  1  X  1  X  0
 0  1  0  1  0  1  1  X  1  1  X  X  0  1
 0  1  1  0  X  X  X  X  X  X  X  X  X  X
 0  1  1  1  X  X  X  X  X  X  X  X  X  X
 1  0  0  0  0  0  1  0  X  0  X  1  X  0
 1  0  0  1  0  0  0  0  X  0  X  X  1  0
 1  0  1  0  0  0  0  0  X  X  1  0  X  1
 1  0  1  1  1  0  1  1  X  X  1  X  0  0
 1  1  0  0  0  1  0  X  1  1  X  0  X  0
 1  1  0  1  0  1  0  X  1  1  X  X  1  1
 1  1  1  0  X  X  X  X  X  X  X  X  X  X
 1  1  1  1  X  X  X  X  X  X  X  X  X  X
S Karnaughovimi diagrami iz vzbujalne tabele določimo enačbe za Ji, Ki in y v
minimalni obliki. Že iz tabele razberemo, da bo K1 = 1, minimizacijo za ostale
izraze pa izvedite sami. Končni rezultat se glasi:
 J1 ( x ,Q1( n),Q2( n),Q3( n))=xQ2( n)Q3( n)+xQ2( n)Q3( n)
 K 1( x ,Q1( n),Q2( n),Q3( n))=1
 J2 ( x ,Q1( n),Q2( n),Q3( n))=Q1( n)+xQ3( n)
 K 2( x ,Q1( n),Q2( n),Q3( n))= x +Q3( n)
 J3 ( x ,Q1( n),Q2( n),Q3( n))=xQ1( n)+xQ2( n)+xQ1( n)Q2( n)
 K 3( x ,Q1( n),Q2( n),Q3( n))=xQ2( n)
 y ( x ,Q1( n),Q2( n),Q3( n))=Q2( n)Q3( n)+Q1( n)Q3( n)
Iz  enačbe  za  y  vidimo,  da  je  izhod  odvisen  le  od  spremenljivk  stanj,  kar  je
značilnost Mooreovega vezja. Zaradi obsežnosti vezja ne bomo risali.
## p122
114   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Naloga 4.8
Sekvenčno vezje je podano v obliki tabele stanj. Poiščite minimalno število
stanj tega vezja in zapišite poenostavljeno tabelo stanj.
   x=0  x=1  y
  S0  S2  S1  0
 S1  S3  S0  1
 S2  S2  S3  0
  S3  S3  S0  1
Včasih pri načrtovanju sekvenčnega vezja nehote predvidimo kakšno odvečno
stanje. Z metodo, ki jo bomo opisali, ugotovimo katera so ta odvečna stanja in
s  katerimi  stanji  jih  lahko  združimo.  Postopku  pravimo  minimizacija  stanj,  z
njim pa zmanjšamo število stanj vezja in posledično število spominskih celic.
Pri minimizaciji stanj upoštevamo naslednji pravili:
 1) Kandidati za združljiva stanja so lahko le tisti pari sedanjih stanj, ki imajo
 pri istih vhodnih vrednostih iste izhodne vrednosti.
 2) Med stanji v točki 1 so združljiva le tista sedanja stanja, iz katerih pri istih
 vhodnih vrednostih pridemo v ista ali združljiva naslednja stanja.
Na  podlagi  pravila  1  najprej  zapišimo  vse  kandidate  za  združljiva  stanja.  Iz
tabele razberemo, da imata isti izhod stanji S0 in S2 (y = 0) ter S1 in S3 (y = 1).
Kandidata za združljiva stanja sta torej:
 (S0, S2) pri y = 0
 (S1, S3) pri y = 1.
Poiščimo vsakemu kandidatu še ustrezne pare naslednjih stanj in jih zapišimo v
tabelo:
 Kandidati za   Pari nasl. stanj  Izhod
 združljiva
 x=0  x=1  y
 stanja
 (S0, S2)  (S2, S2)  (S1, S3)  0
 (S1, S3)  (S3, S3)  (S0, S0)  1
Nato  uporabimo  pravilo  2,  s  katerim  ugotovimo,  kateri  od  kandidatov  za
združljiva stanja so res združljivi. V ta namen moramo najprej preveriti, če so
njihovi pari naslednjih stanj združljivi. Za par (S0, S2) ugotovimo, da pri x = 0
pridemo v par istih stanj (S2, S2), pri x = 1 pa v (S1, S3). Iz pravila 2 sledi, da par
## p123
4. Sinhronska sekvenčna vezja
 115
naslednjih stanj (S2, S2) že ustreza zahtevi za združljivost, medtem ko za par (S1,
S3)  tega  še  ne  vemo.  To  ugotovimo  v  naslednjem  koraku,  ko  preverimo
združljivost parov naslednjih stanj za kandidata (S1, S3). Ker pri obeh vhodnih
kombinacijah pridemo v isto naslednje stanje: pri x = 0 v (S3, S3), pri x = 1 pa v
(S0, S0), sledi, da sta oba para naslednjih stanj združljiva (zaradi preglednosti
takšna stanja iz tabele odstranimo, oz. jih ponavadi v tabelo sploh ne pišemo).
To pa pomeni, da sta kandidata za združljiva stanja (S1, S3) res združljiva:
 Kand. za   Pari nasl. stanj  Izh.    Kand. za   Pari nasl. stanj  Izh.
 združljiva   združljiva
 stanja  x=0  x=1  y  stanja  x=0  x=1  y
 (S0, S2)  (S2, S2)  (S1, S3)  0    (S0, S2)    (S1, S3)  0
 (S1, S3)  (S3, S3)  (S0, S0)  1    (S1, S3)      1
Ker smo ugotovili, da je  par  (S1, S3) združljiv, je posledično združljiv tudi par
stanj (S0, S2):
   Možna   Pari nasl. stanj  Izh.
 združljiva
 sed. stanja  x=0  x=1  y
   (S0, S2)    (S1, S3)  0
   (S1, S3)      1
Stanja preimenujmo:
 SA = S0 = S2
 SB = S1= S3
Zapišimo končno tabelo stanj v minimalni obliki:
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 SA  SA  SB  0
 SB  SB  SA  1
Namesto  štirih  stanj  imamo  sedaj  le  dve  stanji,  kar  pomeni,  da  lahko  vezje
zgradimo le z eno spominsko celico namesto z dvema.
## p124
116   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Naloga 4.9
Poiščite minimalno število stanj sinhronskega sekvenčnega vezja, podanega
s tabelo stanj.
   x=0  x=1  y
  S1  S2  S3  1
 S2  S4  S6  1
 S3  S6  S5  0
  S4  S2  S7  1
 S5  S6  S3  0
 S6  S5  S4  0
 S7  S6  S7  0
Zapišimo vse možne kandidate za združljiva stanja:
 y = 0: (S3, S5), (S3, S6), (S3, S7), (S5, S6), (S5, S7), (S6, S7)
 y = 1: (S1, S2), (S1, S4), (S2, S4)
Poiščimo pripadajoče pare naslednjih stanj:
 Kandidati za   Pari nasl. stanj  Izhod
 združljiva
 x=0  x=1  y
 stanja
 (S3, S5)  (S6, S6)  (S3, S5)  0
 (S3, S6)  (S5, S6)  (S4, S5)  0
 (S3, S7)  (S6, S6)  (S5, S7)  0
 (S5, S6)  (S5, S6)  (S3, S4)  0
 (S5, S7)  (S6, S6)  (S3, S7)  0
 (S6, S7)  (S5, S6)  (S4, S7)  0
 (S1, S2)  (S2, S4)  (S3, S6)  1
 (S1, S4)  (S2, S2)  (S3, S7)  1
 (S2, S4)  (S2, S4)  (S6, S7)  1
## p125
4. Sinhronska sekvenčna vezja
 117
Poiščimo združljive pare naslednjih stanj in jih iz tabele odstranimo:
 Kand. za   Pari nasl. stanj  Izh.    Kand. za   Pari nasl. stanj  Izh.
združljiva   združljiva
 stanja  x=0  x=1  y  stanja  x=0  x=1  y
 (S3, S5)  (S6, S6)  (S3, S5)  0    (S3, S5)      0
 (S3, S6)  (S5, S6)  (S4, S5)  0    (S3, S6)  (S5, S6)  (S4, S5)  0
 (S3, S7)  (S6, S6)  (S5, S7)  0    (S3, S7)    (S5, S7)  0
 (S5, S6)  (S5, S6)  (S3, S4)  0    (S5, S6)    (S3, S4)  0
 (S5, S7)  (S6, S6)  (S3, S7)  0    (S5, S7)    (S3, S7)  0
 (S6, S7)  (S5, S6)  (S4, S7)  0    (S6, S7)  (S5, S6)  (S4, S7)  0
 (S1, S2)  (S2, S4)  (S3, S6)  1    (S1, S2)  (S2, S4)  (S3, S6)  1
 (S1, S4)  (S2, S2)  (S3, S7)  1    (S1, S4)    (S3, S7)  1
 (S2, S4)  (S2, S4)  (S6, S7)  1    (S2, S4)    (S6, S7)  1
Ugotovimo,  da  sta  stanji  S3  in  S5  združljivi.  V  naslednjem  koraku  moramo
ugotoviti,  kateri  od  preostalih  parov  naslednjih  stanj  so  še  združljivi.  Ker  je
takšnih  parov  veliko,  rajši  uporabimo  obratno  (hitrejšo)  pot  –  izločimo  pare
stanj,  ki  zagotovo  niso  združljivi.  To  so  tisti  pari  naslednjih  stanj,  ki  imajo
različen izhod,  v tabeli pa so prečrtani. Takšen par je na primer (S4, S5) pri x = 1
v drugi vrstici tabele, saj ima S4 izhod 1, S5 pa 0. Vsak kandidat za združljivo
stanje, ki ima vsaj en par naslednjih nezdružljivih stanj, pa gotovo ni združljiv in
ga označimo s "".
   Kandidati za   Pari nasl. stanj  Izh.
 združljiva
 stanja  x=0  x=1  y
   (S3, S5)      0
   (S3, S6)  (S5, S6)  (S4, S5)  0
   (S3, S7)    (S5, S7)  0
   (S5, S6)    (S3, S4)  0
   (S5, S7)    (S3, S7)  0
   (S6, S7)  (S5, S6)  (S4, S7)  0
   (S1, S2)  (S2, S4)  (S3, S6)  1
   (S1, S4)    (S3, S7)  1
   (S2, S4)    (S6, S7)  1
## p126
118   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Postopek ponavljamo, dokler za vse kandidate ne ugotovimo združljivosti:
   Kandidati za   Pari nasl. stanj  Izh.
 združljiva
 stanja  x=0  x=1  y
   (S3, S5)      0
   (S3, S6)  (S5, S6)  (S4, S5)  0
   (S3, S7)    (S5, S7)  0
   (S5, S6)    (S3, S4)  0
   (S5, S7)    (S3, S7)  0
   (S6, S7)  (S5, S6)  (S4, S7)  0
   (S1, S2)  (S2, S4)  (S3, S6)  1
   (S1, S4)    (S3, S7)  1
   (S2, S4)    (S6, S7)  1
Iz tabele razberemo, da so združljivi pari:
 (S3, S5), (S3, S7), (S5, S7) pri y = 0
 (S1, S4) pri y = 1.
Ker  so  stanja  S3,  S5  in  S7  med  seboj  paroma  združljiva,  lahko  tudi  vsa  tri
združimo v eno stanje. Stanji S2 in S6 nista združljivi z nobenim od ostalih stanj.
Stanja preimenujmo:
 SA = S1 = S4
 SB = S2
 SC = S3 = S5 = S7
 SD = S6
Zapišimo končno tabelo stanj v minimalni obliki:
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 SA  SB  SC  1
 SB  SA  SD  1
 SC  SD  SC  0
 SD  SC  SA  0
Če  nismo  prepričani,  ali  smo  uspeli  odpraviti  vsa  odvečna  stanja,  lahko
postopek združevanja na poenostavljeni tabeli ponovimo. Poenostavljanje se
nam  je  v  tem  primeru  splačalo,  saj  bi  za  vezje  v  originalni  obliki  (7  stanj)
potrebovali 3 spominske celice, v poenostavljeni obliki (4 stanja) pa le 2 celici.
## p127
4. Sinhronska sekvenčna vezja
 119
 Naloga 4.10
 Sinhronsko  sekvenčno  vezje  v  Mooreovi  izvedbi  je  podano  v  obliki  tabele
 stanj. Poiščite Mealyjevo izvedbo vezja. Za realizacijo uporabite spominske
 celice JK in logična vrata.
     A=0  A=1  y
 S1  S4  S2  00
 S2  S2  S4  01
 S3  S3  S2  10
   S4  S3  S1  –
Iz  tabele  narišemo  diagram  stanj,  tega  pa  potem  pretvorimo  v  Mealyjevo
obliko.  Oznaka  "–"  v  tabeli  predstavlja  poljubno  vrednost  izhoda.  Sekvenčno
vezje  v  Mealyjevi  izvedbi  ima  vedno  enako  ali  manjše  število  stanj  kot
Mooreovo. Tako lahko v prvem koraku pretvorbe obdržimo vsa stanja, kasneje
pa preverimo, če so katera od stanj združljiva po postopku, ki smo ga opisali v
Nalogi 4.8. Mealyjev diagram bo torej imel 4 stanja, povezave med stanji pa
bodo ostale enake kot pri Mooreovem diagramu. Določiti moramo le izhode, ki
se  pri  Mealyjevem  diagramu  spremenijo  že  ob  prehodu  med  stanji.  Pri  tem
upoštevamo, da so izhodi pri Mealyjevi izvedbi enaki izhodom, ki jih določajo
naslednja stanja pri Mooreovi izvedbi.
                Moore  Mealy
Iz tabele stanj razberemo, da stanja niso združljiva. Stanja zakodirajmo:
   A=0  A=1    Q1  Q2
 S1  S4/–  S2/01  S1  0  0
 S2  S2/01  S4/–  S2  0  1
 S3  S3/10  S2/01  S3  1  0
 S4  S3/10  S1/00  S4  1  1
## p128
120   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Vzbujalna tabela:
 A  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  J1  K1  J2  K2  y1  y2
 0  0  0  1  1  1  X  1  X  X  X
 0  0  1  0  1  0  X  X  0  0  1
 0  1  0  1  0  X  0  0  X  1  0
 0  1  1  1  0  X  0  X  1  1  0
 1  0  0  0  1  0  X  1  X  0  1
 1  0  1  1  1  1  X  X  0  X  X
 1  1  0  0  1  X  1  1  X  0  1
 1  1  1  0  0  X  1  X  1  0  0
Iz vzbujalne tabele določimo enačbe za J1, K1, J2, K2, y1, y2 v minimalni obliki in
narišemo vezje.
 J1 ( A ,Q1( n),Q2( n))=AQ2( n)+AQ2( n) =A Q2( n)
 K 1( A ,Q1( n),Q2( n))=A
 J2 ( A ,Q1( n),Q2( n))=A +Q1( n)
 K 2( A ,Q1( n),Q2( n))=Q1( n)
 y1 ( A ,Q1( n),Q2( n))=AQ1( n)
 y 2( A ,Q1( n),Q2( n))=AQ2( n)+Q1( n)
Vezje:
## p129
4. Sinhronska sekvenčna vezja
 121
Naloga 4.11
Zgradite sekvenčno vezje v Mealyjevi izvedbi, ki bo na izhodu y dalo enico
vsakič, ko se bo na vhodu x pojavilo zaporedje 1011. Uporabite spominske
celice D in minimalno število logičnih vrat.
Zgraditi moramo sekvenčno vezje, ki bo zahtevano zaporedje zaznalo znotraj
poljubno dolgega vhodnega niza ničel in enic. Upoštevati moramo tudi, da se
zaporedje  1011  v  vhodnem  nizu  lahko  pojavi  večkrat,  vsakič  pa  se  mora  na
izhodu pojaviti enica.
Naloge se lotimo tako, da najprej narišemo diagram stanj, ki ima toliko stanj,
kolikor je bitov v zahtevanem zaporedju. Diagram bo imel torej štiri stanja. V
naslednje  stanje  se  premaknemo,  ko  se  pojavi  pravilna  vhodna  vrednost.
Narišimo najprej povezave, ki jih določa zahtevano zaporedje 1011, pri tem pa
zadnjo povezavo zaenkrat pustimo nepovezano. Izhod y bo 1 le takrat, ko se bo
pojavil zadnji bit iskanega 4‐bitnega zaporedja, v vseh ostalih primerih bo na
izhodu 0.
Preden  povežemo  zadnjo  povezavo,  preverimo,  ali  se  zahtevano  zaporedje
lahko ponovno začne, še preden se prejšnje zaključi. Ker se zaporedje začne in
konča  z  enico,  je  to  mogoče,  saj  zadnja  enica  lahko  hkrati  predstavlja  prvo
enico nove ponovitve zaporedja (1011). Zato stanje S4 povežemo s stanjem S2.
To  omogoči,  da  v  vhodnem  nizu  npr.  x  =  1011011  zaznamo  zahtevano
zaporedje dvakrat.
Sledi  najtežji  korak,  to  je  dodati  povezave  pri  ostalih  vrednostih  vhodnih
spremenljivk. Postavimo se v dano stanje in povežemo manjkajočo povezavo
tako, da se zahtevano zaporedje do tega stanja pravilno ponavlja. Začnimo s
stanjem S1, kjer je potrebno določiti povezavo za x = 0 (pri x = 1 že preidemo v
S2).  Ker  se  zahtevano  zaporedje  začne  z  enico,  moramo  ostati  v  stanju  S1,
dokler se na vhodu ne pojavi enica. Stanje S1 pri x = 0 torej povežemo samo
vase.
## p130
122   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Poglejmo,  kam  povežemo  x  =  1,  ko  se  nahajamo  v  stanju  S2.  Imamo  dve
možnosti:
 a) S2 povežemo z S1,
 b) ostanemo v S2.
Pravilna je druga možnost. Če namreč povežemo S2 v S1, bi pri vhodnem nizu
 1 1 0
x = 110 dobili: S1S2S1S1. To pa je narobe, saj ta niz že vsebuje prva dva
bita  zahtevanega  zaporedja  (110),  mi  pa  končamo  v  začetnem  stanju  S1!  Pri
 1 1 0
pravilni povezavi S2 pri istem vhodnem nizu dobimo: S1S2S2S3.
Ko smo v stanju S3, lahko x = 0 povežemo na S1, S2 ali ostanemo v S3. Ker nam
pojav  ničle  v  stanju  S3  poruši  celotno  zaporedje  do  tega  stanja,  se  moramo
vrniti na začetek, torej na S1.
Preostane nam le še določiti povezavo za x = 0 v stanju S4. Kot smo omenili že
na  začetku,  povežemo  manjkajoče  povezave  tako,  da  se  do  danega  stanja
zaporedje pravilno ponavlja. Pravilno zaporedje do S4 je 101, sedaj pa se pojavi
x  =  0,  torej  1010.  Če  želimo  imeti  ob  prihodu  v  stanje  S4  zadnje  tri  bite
vhodnega  niza  vedno  101,  moramo  S4  povezati  na  S3,  s  čimer  dosežemo
 1 0 1
ponavljanje zaporedja 101 v “zanki”: S3S4 S3S4. Tako bodo vsakič,
ko bomo prišli v S4, zadnji trije biti zaporedja 101, ne glede na to, po kateri poti
bomo prišli v to stanje. Ko se bo v S4 pojavil x = 1 (…1011), bo izhod y = 1, saj bo
zaporedje  v  nizu  enako  zaporedju  zahtevanemu  v  nalogi:
 1 0 1 1
S3S4 S3S4S2.
 y0 y0 y0 y1
## p131
4. Sinhronska sekvenčna vezja
 123
Od tu dalje je postopek podoben kot pri prejšnjih nalogah: iz diagrama stanj
napišemo tabelo stanj, stanja zakodiramo, zapišemo vzbujalno tabelo, enačbe
in narišemo vezje.
Naloga 4.12
Zgraditi  želimo  sinhronsko  sekvenčno  vezje  v  Mooreovi  izvedbi,  ki  bo  na
izhodu dalo enico vsakič, ko se bo na vhodu pojavilo zaporedje 110 ali 010.
Narišite diagram in tabelo stanj tako, da bo imelo vezje minimalno število
stanj.  Napišite  vzbujalno  tabelo  in  zapišite  enačbe  za  spominske  celice  in
izhod (v minimalni obliki), če želimo vezje realizirati s spominskimi celicami
D. Vezja ni potrebno risati.
Narišimo  najprej diagram  stanj.  Pri  tem  upoštevajmo,  da  mora  vezje  zaznati
pojav obeh zaporedij. Najprej narišimo povezave za zaporedje 110:
Dodajmo sedaj še ustrezna stanja in povezave za drugo zaporedje 010:
Smiselno povežimo še preostale povezave:
Zapišimo tabelo stanj in poglejmo, ali lahko kakšno stanje združimo:
## p132
124   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 S0  S4  S1  0
 S1  S4  S2  0
 S2  S3  S2  0
 S3  S4  S2  1
 S4  S4  S2  0
 Kand. za   Pari nasl. stanj  Izh.    Kand. za   Pari nasl. stanj  Izh.
 združljiva   združljiva
 x=0  x=1  y  x=0  x=1  y
 stanja  stanja
 (S0, S1)    (S1, S2)  0    (S0, S1)    (S1, S2)  0
 (S0, S2)  (S3, S4)  (S1, S2)  0    (S0, S2)  (S3, S4)  (S1, S2)  0
 (S0, S4)    (S1, S2)  0    (S0, S4)    (S1, S2)  0
 (S1, S2)  (S3, S4)    0    (S1, S2)  (S3, S4)    0
 (S1, S4)      0    (S1, S4)      0
 (S2, S4)  (S3, S4)    0    (S2, S4)  (S3, S4)    0
Združimo lahko le stanji S1 in S4, kar bi sicer lahko razbrali že iz diagrama. Stanja
preimenujmo in zapišimo poenostavljeno tabelo stanj:
 SA = S0   Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 SB = S1 = S4
 SA  SB  SB  0
 SC = S2
 SB  SB  SC  0
 SD = S3  SC  SD  SC  0
 SD  SB  SC  1
Diagram stanj:
## p133
4. Sinhronska sekvenčna vezja
 125
 Naloga 4.13
 Analizirajte sinhronsko sekvenčno vezje na sliki.
Kadar  moramo  zgraditi  sekvenčno  vezje,  ponavadi  najprej  narišemo  diagram
stanj,  nato  zapišemo  tabelo  stanj,  vzbujalno  tabelo  in  enačbe  ter  na  koncu
narišemo vezje. Pri tej nalogi bo pot ravno obratna. Zapišimo najprej vhodne
enačbe v spominske celice in izhodno enačbo:
 D( x ,Q1( n),Q2( n))= xQ2( n)
 J ( x ,Q1( n),Q2( n))=Q1( n)
 K ( x ,Q1( n),Q2( n))= x
 y ( x ,Q1( n),Q2( n))=Q1( n)Q2( n)
Izhod y je odvisen le od spremenljivk stanj, kar pomeni, da imamo Mooreovo
izvedbo sekvenčnega vezja. Na podlagi enačb zapišimo vzbujalno tabelo:
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  D  J  K  y
 0  0  0      0  0  0  0
 0  0  1      0  0  0  0
 0  1  0      0  1  0  0
 0  1  1      0  1  0  1
 1  0  0      1  0  1  0
 1  0  1      0  0  1  0
 1  1  0      1  1  1  0
 1  1  1      0  1  1  1
S  pomočjo  karakteristične  tabele  za  celici  D  in  JK  izpolnimo  še  stolpce  za
naslednji stanji Q1(n+1) in Q2(n+1). Ker za celico D velja Q(n+1) = D, lahko stolpec D
kar  prepišemo  v  Q1(n+1).  Karakteristična  tabela  za  celico  JK  pa  je  podana  na
strani 95.
## p134
126   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Popolna vzbujalna tabela izgleda takole:
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  D  J  K  y
 0  0  0  0  0  0  0  0  0
 0  0  1  0  1  0  0  0  0
 0  1  0  0  1  0  1  0  0
 0  1  1  0  1  0  1  0  1
 1  0  0  1  0  1  0  1  0
 1  0  1  0  0  0  0  1  0
 1  1  0  1  1  1  1  1  0
 1  1  1  0  0  0  1  1  1
Iz vzbujalne tabele zapišimo tabelo stanj. Stanje določata spremenljivki stanj Q1
in Q2. Z dvema spremenljivkama stanj imamo lahko štiri stanja, ki jih označimo
z S0…S3. Nalogo zaključimo z diagramom stanj.
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 S0 = 00  00  10  0
 S1 = 01  01  00  0
 S2 = 10  01  11  0
 S3 = 11  01  00  1
Naloga 4.14
Sekvenčno vezje v Mooreovi izvedbi je podano v obliki časovnega diagrama.
Zapišite  tabelo,  poiščite  minimalno  število  stanj  in  narišite  diagram  stanj.
Zapišite  še  vhodne  enačbe  spominskih  celic  T  in  izhodno  enačbo. Začetno
stanje vezja naj bo S1 (x = 0, y = 0). Predpostavite, da prikazane spremembe
vhoda peljejo skozi vsa obstoječa stanja vezja. Vezja ni potrebno risati.
## p135
4. Sinhronska sekvenčna vezja
 127
Časovni  diagram  je  še  ena  od  možnosti  predstavitve  delovanja  sekvenčnega
vezja. Diagram prikazuje časovne spremembe izhoda vezja y zaradi sprememb
na vhodu x. Iz diagrama težko neposredno ugotovimo, koliko stanj ima vezje in
v  katerem  stanju  se  nahajamo,  saj  smo  skozi  neka  stanja  lahko  prehajali
večkrat po različnih poteh. Ker ne vemo, koliko stanj je v vezju, predpostavimo,
da nas vsak pulz CLK prestavi v novo stanje. Takih stanj je sedem, označena pa
so pod diagramom:
Če želimo časovni diagram pretvoriti v vezje, moramo najprej zapisati tabelo
stanj. Potem bomo stanja združili in s tem dobili originalno tabelo sekvenčnega
vezja. Od tu naprej bo postopek realizacije vezja enak kot pri prejšnjih nalogah.
Iz časovnega diagrama razberemo, da ima vezje en vhod in en izhod. Nadalje
upoštevamo,  da  v  časovnem  diagramu  poznamo  naslednje  stanje  le  pri  eni
vrednosti vhoda, razen v začetnem stanju, ki je izrecno določeno v nalogi. Tako
ostanemo v S1, dokler je x = 0, ko pa se pojavi x = 1, se premaknemo v S2. Ko
smo v stanju S2, iz časovnega diagrama razberemo le naslednje stanje pri x = 0,
to bo S3. Ker za x = 1 ne vemo, v katero stanje se bomo premaknili, ta prehod
označimo  s  "–".  Izhode  določimo  glede  na  sedanja  stanja,  saj  imamo
Mooreovo izvedbo vezja (npr. v stanju S2 je izhod y = 1). Celotna tabela stanj
izgleda takole:
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 S1  S1  S2  0
 S2  S3  –  1
 S3  –  S4  0
 S4  –  S5  1
 S5  S6  –  0
 S6  –  S7  0
 S7  S1  –  0
## p136
128   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Preverimo, če so katera stanja združljiva:
 Kand. za   Nasl. stanja  Izh.    Kand. za   Nasl. stanja  Izh.
 združljiva   združljiva
 stanja  x=0  x=1  y  stanja  x=0  x=1  y
 S1, S3  S1, –  S2, S4  0    S1, S3    S2, S4  0
 S1, S5  S1, S6  S2, –  0    S1, S5  S1, S6    0
 S1, S6  S1, –  S2, S7  0    S1, S6    S2, S7  0
 S1, S7  S1, S1  S2, –  0    S1, S7      0
 S3, S5  –, S6  S4, –  0    S3, S5      0
 S3, S6  –, –  S4, S7  0    S3, S6    S4, S7  0
 S3, S7  –, S1  S4, –  0    S3, S7      0
 S5, S6  S6, –  –, S7  0    S5, S6      0
 S5, S7  S6, S1  –, –  0    S5, S7  S1, S6    0
 S6, S7  –, S1  S7, –  0    S6, S7      0
 S2, S4  S3, –  –, S5  1    S2, S4      1
Združljiva stanja:
 SA = S1 = S3 = S7
 SB = S2 = S4
 SC = S5 = S6
Poenostavljena tabela stanj in diagram stanj:
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 SA  SA  SB  0
 SB  SA  SC  1
 SC  SC  SA  0
Če stanja  zakodiramo  po  pravilu:  SA  = 00,  SB  = 01,  SC  =  10  dobimo  naslednjo
vzbujalno tabelo za celice T, iz katere lahko zapišemo vhodne enačbe celic in
izhodno enačbo vezja.
## p137
4. Sinhronska sekvenčna vezja
 129
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  T1  T2  y
 0  0  0  0  0  0  0  0
 0  0  1  0  0  0  1  1
 0  1  0  1  0  0  0  0
 0  1  1  X  X  X  X  X
 1  0  0  0  1  0  1  0
 1  0  1  1  0  1  1  1
 1  1  0  0  0  1  0  0
 1  1  1  X  X  X  X  X
Če poenostavimo izraze za T in y dobimo:
 T1 ( x ,Q1( n),Q2( n))=xQ1( n)+xQ2( n)
 T2 ( x ,Q1( n),Q2( n))=Q2( n)+xQ1( n)
 y ( x ,Q1( n),Q2( n))=Q2( n)
Naloga 4.15
Sinhronsko  sekvenčno  vezje  v  Mealyjevi  obliki  je  podano  z  naslednjimi
enačbami:
 T1 ( x ,Q1( n),Q2( n))=xQ1( n)+xQ2( n)
 T2 ( x ,Q1( n),Q2( n))=xQ2( n)+xQ1( n)Q2( n)
 y ( x ,Q1( n),Q2( n))=Q1( n)+xQ2( n)
Pri tem je x vhodna, y pa izhodna spremenljivka. Najmanj značilno mesto je
označeno z indeksom 2. Zapišite vzbujalno tabelo, tabelo stanj ter narišite
diagram stanj. Poiščite nato še minimalno število stanj za  Mooreovo izvedbo
vezja ter narišite diagram stanj še za ta primer.
Iz  enačb  in  karakteristične  tabele  za  spominsko  celico  T  lahko  zapišemo
vzbujalno tabelo:
## p138
130   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  T1  T2  y
 0  0  0  0  1  0  1  0
 0  0  1  0  1  0  0  0
 0  1  0  1  0  0  0  1
 0  1  1  1  1  0  0  1
 1  0  0  1  0  1  0  1
 1  0  1  0  0  0  1  0
 1  1  0  0  0  1  0  1
 1  1  1  0  0  1  1  1
Tabela stanj in diagram stanj:
 Sed.  Nasl. st/izhod
 stanje
 x=0  x=1
 S0 = 00  01/0  10/1
 S1 = 01  01/0  00/0
 S2 = 10  10/1  00/1
 S3 = 11  11/1  00/1
Postopek  združevanja  stanj  je  podoben,  kot  smo  ga  opisali  v  nalogi  4.8  za
primer  Mooreove  izvedbe.  Ponovno  velja,  da  so  združljiva  le  tista  stanja,  ki
imajo iste izhode. V primeru Mealyjeve izvedbe je potrebno gledati izhode pri
vseh  možnih  vrednostih  vhodnih  spremenljivk  hkrati.  Ugotovimo,  da  sta
združljivi stanji le S2 in S3, ker imata le ti dve stanji iste izhode, hkrati pa sta
združljivi tudi njuni naslednji stanji. Poenostavljena tabela in diagram stanj:
 Nasl. st/izhod
 Sed. stanje
 x=0  x=1
 S0 = SA  SB/0  SC/1
 S1 = SB  SB/0  SA/0
 S2 = S3 = SC  SC/1  SA/1
Pretvorimo  diagram  iz  Mealyjeve  v  Mooreovo  obliko.  Ker  sta  izhoda,  ko
pridemo v stanje SA, različna, to stanje razdelimo v dve novi stanji, SA0 in SA1.
## p139
4. Sinhronska sekvenčna vezja
 131
Naloga 4.16
Študent je dobil nalogo, da izdela sinhronski števec, ki šteje po modulu 8.
Zgradil je vezje, ki je podano  na sliki,  in ugotovil,  da  ne  deluje  pravilno. S
pomočjo  vzbujalne  tabele  in  diagrama stanj  poskušajte  za  prikazano  vezje
odkriti in odpraviti napake, tako da bo vezje pravilno delovalo.
Kadar  napak  ne  vidimo  neposredno  iz  vezja,  je  potrebno  narediti  natančno
analizo vezja. V vezju nastopajo spominske celice T, ki imajo poleg običajnih
vhodov  še  asinhronske  vhode  S  (Set)  in  R  (Reset).  Ti  vhodi  omogočajo
nastavljanje (Q = 1) oz. brisanje (Q = 0) stanja spominskih celic ob poljubnem
času, torej tudi, kadar ni signala CLK. Najprej zapišimo vhodne enačbe celic:
 T1 (Q1( n),Q2( n),Q3( n))=Q1( n)Q3( n)
 T2 (Q1( n),Q2( n),Q3( n))=Q3( n)
 T3 (Q1( n),Q2( n),Q3( n))=Q2( n)
Spremenljivka stanj Q3 bo vedno 1, ne glede na vrednost T3, ker je asinhronski
vhod S te celice ozemljen in ima tako vselej vrednost 0. Vhodne enačbe celic T
so torej:
## p140
132   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 T1 (Q1( n),Q2( n),Q3( n))=Q1( n)
 T2 (Q1( n),Q2( n),Q3( n))=1
 T3 (Q1( n),Q2( n),Q3( n))=Q2( n)
Iz enačb zapišemo vzbujalno tabelo:
 Q1(n)  Q2(n)  Q3(n)  Q1(n+1)  Q2(n+1)  Q3(n+1)  T1  T2  T3
 0  0  0        0  1  0
 0  0  1        0  1  0
 0  1  0        0  1  1
 0  1  1        0  1  1
 1  0  0        1  1  0
 1  0  1        1  1  0
 1  1  0        1  1  1
 1  1  1        1  1  1
Stolpca za naslednji stanji Q1(n+1) in Q2(n+1) dobimo iz karakteristične tabele za
spominske celice T, pri Q3(n+1) pa upoštevamo, da ima zaradi aktivnega vhoda S
stalno vrednost 1.
 Q1(n)  Q2(n)  Q3(n)  Q1(n+1)  Q2(n+1)  Q3(n+1)  T1  T2  T3
 0  0  0  0  1  1  0  1  0
 0  0  1  0  1  1  0  1  0
 0  1  0  0  0  1  0  1  1
 0  1  1  0  0  1  0  1  1
 1  0  0  0  1  1  1  1  0
 1  0  1  0  1  1  1  1  0
 1  1  0  0  0  1  1  1  1
 1  1  1  0  0  1  1  1  1
Narišimo diagram stanj. Pri tem naj oštevilčenje stanj sledi binarni vrednosti
spremenljivk stanj (S0 = 000, S1 = 001,…, S7 = 111):
## p141
4. Sinhronska sekvenčna vezja
 133
Iz  diagrama  je  razvidno,  da  vezje  ne  deluje  kot  števec.  Poskusimo  popraviti
delovanje.  V  ta  namen  napišimo  vzbujalno  tabelo,  kot  bi  morala  biti,  če  bi
želeli, da vezje šteje navzgor po modulu 8. V tabelo vpišemo naslednja stanja
Qi(n+1), na podlagi teh pa določimo še pravilne vhode v spominske celice T (TP):
 Q1(n)  Q2(n)  Q3(n)  Q1(n+1)  Q2(n+1)  Q3(n+1)  T1P  T2P  T3P
 0  0  0  0  0  1  0  0  1
 0  0  1  0  1  0  0  1  1
 0  1  0  0  1  1  0  0  1
 0  1  1  1  0  0  1  1  1
 1  0  0  1  0  1  0  0  1
 1  0  1  1  1  0  0  1  1
 1  1  0  1  1  1  0  0  1
 1  1  1  0  0  0  1  1  1
Zapišimo pravilne vhodne enačbe celic, TP, in jih primerjajmo s tistimi v vezju:
 P
 T1(Q1( n),Q2( n),Q3( n))=Q2( n)Q3( n)
 P
 T2(Q1( n),Q2( n),Q3( n))=Q3( n)
 P
 T3(Q1( n),Q2( n),Q3( n))=1
Za  pravilno  delovanje  bo  torej  potrebno  spremeniti  nekaj  povezav.  Na  vrata
AND pride namesto Q1 spremenljivka stanj Q2, vhod v spominsko celico T3 pa
bo potrebno povezati na 1. Nadalje je potrebno na pravilne vrednosti postaviti
še asinhronske vhode S in R. Za želeno delovanje števca, moramo postaviti vse
S in R vhode na +5 V (ti vhodi so namreč negirani, na ta način pa postanejo
neaktivni). Pravilno vezje števca je naslednje:
 ▄
## p142
134   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
4.4 Dodatne naloge
D4.1 Poimenujte števec na sliki in ugotovite, v katero smer šteje (gor ali dol).
Začetno stanje števca je Q0 = Q1 = 0, pri čemer je Q0 najmanj pomemben bit
(LSB – Least Significant Bit).
 a)  b)
Rešitev:
 a) Serijski (ripple) števec, šteje navzdol: 00, 11, 10, 01, 00, …
 b) Sinhronski števec, šteje navzgor: 00, 01, 10, 11, 00, …
D4.2  Iz  podane  tabele  stanj  zgradite  sinhronsko  sekvenčno  vezje.  Uporabite
spominske celice T in multipleksorje z dvema izbirnima vhodoma.
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 SP  SP  SQ  0
 SQ  SP  SR  0
 SR  SP  SR  1
Rešitev:  Če  stanja  kodiramo  z  naravno  binarno  kodo,  na  izbirna  vhoda
multipleksorjev pa postavimo spremenljivki x in Q1(n), dobimo naslednje vezje:
## p143
4. Sinhronska sekvenčna vezja
 135
D4.3  Določite  minimalno  število  stanj  in  izvedbo  sinhronskega  sekvenčnega
vezja,  ki  je  podan  s  tabelo  stanj.  Zapišite  pripadajoče  vhodne  enačbe
spominskih celic D, izhodno enačbo in narišite diagram stanj.
   x=0  x=1
 S1  S1/1  S4/0
 S2  S1/0  S5/0
 S3  S2/0  S6/0
 S4  S2/0  S6/0
 S5  S3/0  S7/1
 S6  S3/0  S7/1
 S7  S4/0  S8/–
 S8  S4/0  S8/–
Rešitev: Združljiva stanja: SA = S1, SB = S2, SC = S3 = S4, SD = S5 = S6 = S7 = S8
Poenostavljena tabela stanj                   Diagram stanj
   x=0  x=1
 SA = 00  SA/1  SC/0
 SB = 01  SA/0  SD/0
 SC = 10  SB/0  SD/0
 SD = 11  SC/0  SD/1
 D1 ( x ,Q1( n),Q2( n))=x +Q1( n)Q2( n)
 D2 ( x ,Q1( n),Q2( n))=Q1( n)Q2( n)+xQ2( n)
 y ( x ,Q1( n),Q2( n))=xQ1( n)Q2( n)+xQ1( n)Q2( n)
Iz tabele, diagrama ali enačb lahko razberemo, da je podano sekvenčno vezje v
Mealyjevi izvedbi.
## p144
136   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
D4.4 Pretvorite diagram stanj v Mooreovi izvedbi v diagram v Mealyjevi izvedbi
tako, da bo imel minimalno število stanj.
Rešitev: Združljiva stanja: SA = S0 = S2, SB = S1 = S3.
D4.5  Analizirajte  sekvenčno  vezje  na  sliki  (zapišite  vzbujalno  tabelo,  tabelo
stanj in narišite diagram stanj).
## p145
4. Sinhronska sekvenčna vezja
 137
Rešitev:
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  T1  T2  y1  y2
 0  0  0  0  0  0  0  0  0
 0  0  1  0  1  0  0  0  1
 0  1  0  1  0  0  0  1  0
 0  1  1  1  1  0  0  1  1
 1  0  0  0  1  0  1  0  0
 1  0  1  1  0  1  1  0  1
 1  1  0  1  1  0  1  1  0
 1  1  1  0  0  1  1  1  1
 Sed.  Nasl. stanje  Izhod
 stanje  x=0  x=1  y1y2
 00  00  01  00
 01  01  10  01
 10  10  11  10
 11  11  00  11
Vezje je števec, ki ob pulzih CLK šteje pri x = 1 in miruje pri x = 0.
D4.6  Poiščite  minimalno  število  stanj  sinhronskega  sekvenčnega  vezja,
podanega s tabelo stanj.
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 S1  S2  S3  1
 S2  S4  S6  1
 S3  S6  S5  0
 S4  S2  S7  1
 S5  S6  S3  0
 S6  S5  S4  0
 S7  S6  S7  0
Rešitev:
Združljiva stanja so: SA = S1 = S4, SB = S2, SC = S3 = S5 = S7, SD = S6
## p146
138   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Poenostavljena tabela stanj:
 Sed.  Nasl. stanje  Izhod
 stanje
 x=0  x=1  y
 SA  SB  SC  1
 SB  SA  SD  1
 SC  SD  SC  0
 SD  SC  SA  0
D4.7 Podajte diagram stanj za Mealyjevo sekvenčno vezje, ki da na izhodu y
enico vsakič, ko se na vhodu x zaporedoma pojavita najmanj 2 enici ali najmanj
2 ničli.
Rešitev:
D4.8 Sinhronsko sekvenčno vezje naj ima dva vhoda (x1 in x2) in izhod y. Izhod
naj zavzame vrednost 1 takrat, ko skupno število enic, ki so se dotlej pojavile
na vhodih x1 in x2, doseže večkratnik števila 4 (0, 4, 8, 12, …). Pojav ničle na
vhodu ne vpliva na štetje enic. Narišite diagram stanj in tabelo stanj za vezje v
Mooreovi  izvedbi.  Poiščite  minimalni  zapis  enačb  za  spominske  celice  T  in
izhodno enačbo. Vezja ni potrebno risati.
Primer:
 x1 = 01011101001…
 x2 = 00110111011…
  y = 10010010000…
## p147
4. Sinhronska sekvenčna vezja
 139
Rešitev:
 Nasl. stanje  Izhod
 Sed. stanje
 x=00  x=01  x=10  x=11  y
 S0  S0  S1  S1  S2  1
 S1  S1  S2  S2  S3  0
 S2  S2  S3  S3  S0  0
 S3  S3  S0  S0  S1  0
Če stanja zakodiramo po pravilu: S0 = 00, S1 = 01, S2 = 10, S3 = 11, dobimo:
 T1 (x1,x 2,Q1( n),Q2( n))= x1 x2+x 1Q2( n) +x 2Q2( n)
 T2 (x1,x 2,Q1( n),Q2( n))= x1 x2+x 1x2
 y (x1,x 2,Q1( n),Q2( n))=Q1( n)Q2( n)
D4.9  Delovanje  sinhronskega  sekvenčnega  vezja  v  Mooreovi  izvedbi  je
prikazano  s  časovnim  diagramom.  Zapišite  minimalno  tabelo  stanj,  vhodne
enačbe spominskih celic D in izhodni enačbi. Začetno stanje naj bo S0 (x = 0,
y1y2 = 00). Vezja ni potrebno risati.
## p148
140   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Rešitev:
Združljiva stanja so: SA = S0 = S2, SB = S1 = S3 = S7, SC = S4 = S5 = S8, SD = S6 = S9
Poenostavljena tabela stanj:
 Nasl. stanje  Izhod
 Sed. stanje
 x=0  x=1  y1y2
 SA = 00  00  01  00
 SB = 01  00  10  01
 SC = 10  11  10  11
 SD = 11  00  01  10
 D1 ( x ,Q1( n),Q2( n))=Q1( n)Q2( n)+xQ1( n)Q2( n)
 D2 ( x ,Q1( n),Q2( n))=xQ1( n)Q2( n)+xQ1( n)Q2( n)+xQ1( n)Q2( n)
 y1 ( x ,Q1( n),Q2( n))=Q1( n)
 y2 ( x ,Q1( n),Q2( n))=Q1( n)Q2( n)+Q1( n)Q2( n)
D4.10  Zaradi  napak  vezje  na  sliki  ne  deluje  kot  3‐bitni  serijski  register.  S
pomočjo  vzbujalne  tabele  prikažite  trenutno  delovanje  vezja  in  predlagajte
spremembe  (v  obliki  enačb  ali  vezja),  ki  bodo  omogočile  pravilno  delovanje
registra. Diagrama stanj ni potrebno risati.
## p149
4. Sinhronska sekvenčna vezja
 141
Rešitev:
Vzbujalna tabela trenutnega vezja:
 x  Q1(n)  Q2(n)  Q3(n)  Q1(n+1)  Q2(n+1)  Q3(n+1)  T1  T2  T3
 0  0  0  0  0  1  0  0  0  0
 0  0  0  1  0  1  0  0  0  1
 0  0  1  0  0  1  0  0  0  0
 0  0  1  1  0  1  0  0  0  1
 0  1  0  0  0  1  0  1  1  0
 0  1  0  1  0  1  0  1  1  1
 0  1  1  0  0  1  0  1  1  0
 0  1  1  1  0  1  0  1  1  1
 1  0  0  0  1  1  0  1  0  0
 1  0  0  1  1  1  0  1  0  1
 1  0  1  0  1  1  0  1  0  0
 1  0  1  1  1  1  0  1  0  1
 1  1  0  0  1  1  0  0  1  0
 1  1  0  1  1  1  0  0  1  1
 1  1  1  0  1  1  0  0  1  0
 1  1  1  1  1  1  0  0  1  1
## p150
142   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Pravilna vzbujalna tabela serijskega 3‐bitnega registra:
 x  Q1(n)  Q2(n)  Q3(n)  Q1(n+1)  Q2(n+1)  Q3(n+1)  T1  T2  T3
 0  0  0  0  0  0  0  0  0  0
 0  0  0  1  0  0  0  0  0  1
 0  0  1  0  0  0  1  0  1  1
 0  0  1  1  0  0  1  0  1  0
 0  1  0  0  0  1  0  1  1  0
 0  1  0  1  0  1  0  1  1  1
 0  1  1  0  0  1  1  1  0  1
 0  1  1  1  0  1  1  1  0  0
 1  0  0  0  1  0  0  1  0  0
 1  0  0  1  1  0  0  1  0  1
 1  0  1  0  1  0  1  1  1  1
 1  0  1  1  1  0  1  1  1  0
 1  1  0  0  1  1  0  0  1  0
 1  1  0  1  1  1  0  0  1  1
 1  1  1  0  1  1  1  0  0  1
 1  1  1  1  1  1  1  0  0  0
Popravki v vezju:
Asinhronski vhod S na drugi celici je potrebno postaviti na +5 V, logična vrata
NXOR nadomestiti z XOR in tretjo povratno vezavo povezati na  Q3 namesto Q3
T2 ( x ,Q1( n),Q2( n),Q3( n))=Q1( n)Q2( n)
T3 ( x ,Q1( n),Q2( n),Q3( n))=Q2( n)Q3( n)
 ▄
## p151
5. Jezik za opis digitalnih vezij ‐ VHDL
 143
5. Jezik za opis digitalnih vezij -
VHDL
5.1 Uvod
Digitalna  vezja  smo  pri  dosedanji  obravnavi  načrtovali  shematsko.  Sodobna
digitalna  integrirana  vezja  se  zaradi  obsežnosti  načrtujejo  z  visokonivojskimi
jeziki  za  opis  digitalnih  vezij,  kot  je  jezik  za  opis  zelo  hitrih  integriranih  vezij
oziroma jezik VHDL (Very high‐speed integrated circuit Hardware Description
Language).
Z  jezikom  VHDL  lahko  opišemo  oziroma  modeliramo  delovanje  kateregakoli
digitalnega vezja. S programsko opremo lahko nato delovanje digitalnega vezja
tudi  simuliramo  ali  pa  s  pomočjo  programa  za  sintezo  in  implementacijo
realiziramo realno digitalno vezje. Realno digitalno vezje lahko z jezikom VHDL
realiziramo tudi na programirljivih vezjih, kot je električno programirljivo polje
vrat oziroma FPGA (Field‐Programmable Gate Array).
V nadaljevanju bomo spoznali osnove jezika VHDL, ki zadoščajo za opis do sedaj
obravnavanih digitalnih struktur. Najprej bomo pogledali kako izgleda osnovna
struktura VHDL datoteke, ki ima končnico .vhd. VHDL datoteka ima tri osnovne
sestavne dele: knjižnico (library), vmesnik (entity) in arhitekturo (architecture).
V prvem sestavnem delu so zapisane knjižnice, ki so uporabljene pri opisu vezja.
V vmesniku so opisane vse vhodne in izhodne povezave vezja. In v arhitekturi je
opisano notranje delovanje oziroma zgradba vezja.
## p152
144   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 Slika 5.1 Osnovna struktura VHDL vezja.
Tako  vmesnik  (entity)  kot  arhitektura  (architecture)  imata  svoje  lastno  ime
(ime_vmesnika in ime_arhitekture):
 entity ime_vmesnika is
 ...
 end ime_vmesnika;
 architecture ime_arhitekture of ime_vmesnika is
 …
 end ime_arhitekture;
Vezje  z  vmesnikom  z  imenom  »sestevalnik«  in  arhitekturo  z  imenom
»multipleksor« ima zato naslednjo VHDL strukturo:
 library …
 entity sestevalnik is
 ...
 end sestevalnik;
 architecture multipleksor of sestevalnik is
 …
 end multipleksor;
Imena datoteke, vmesnika, arhitekture in signalov naj vsebujejo le črke angleške
abecede in arabske številke. Prvi znak mora biti obvezno črka. Imena ne smejo
biti rezervirane besede jezika VHDL, ki so označene z odebeljenim tiskom. Jezik
VHDL ne pozna razlike med zapisom z malimi ali velikimi črkami.
## p153
5. Jezik za opis digitalnih vezij ‐ VHDL
 145
Knjižnica (library)
Jezik  VHDL  je  standardiziral  Inštitut  inženirjev  elektrotehnike  in  elektronike
oziroma IEEE (Institute of Electrical and Electronics Engineers), zato se knjižnica
IEEE pri jeziku VHDL najpogosteje uporablja. Ob knjižnici lahko uporabljamo tudi
pakete, ki nam definirajo konstrukte. Najpogosteje uporabljen paket je paket
»IEEE.std_logic_1164«,  ki  predvsem  definira  »standard  logic«  signale  z
naslednjimi devetimi logičnimi vrednostmi:
 Vrednost  Interpretacija  »Interpretation«
 'U'  nedefinirana vrednost  Uninitialized
 'X'  kratek stik  Forcing Unknown
 '0'  logična 0  Forcing 0
 '1'  logična 1  Forcing 1
 'Z'  visoka impedanca  High Impedance
 'W'  šibka nedefinirana vrednost  Weak Unknown
 'L'  šibka logična 0  Weak 0 (pull‐down)
 'H'  šibka logična 1  Weak 1 (pull‐up)
 '‐'  nepomembno stanje  Don't care
Osnovne  celoštevilske  aritmetične  operacije  v  jeziku  VHDL  definira  paket
»IEEE.numeric_std«.  Paket  definira  in  omogoča  operacije  nad  dvema
vektorskima  podatkovnima  tipoma  in  sicer  »unsigned«  (cela  števila  brez
predznaka) in »signed« (cela števila s predznakom). V VHDL strukturo vključimo
pakete z ukazom »use«, z ukazom »all« pa vključimo vse definicije paketa. VHDL
knjižnico zato najpogosteje definiramo takole:
 library IEEE;
 use IEEE.std_logic_1164.all;
 use IEEE.numeric_std.all;
Podatkovni tipi
 V jeziku VHDL lahko torej uporabljamo naslednje podatkovne tipe:
 Za enobitne signale:  std_logic
 Za večbitne signale:  std_logic_vector
   unsigned
   signed
Enobiten signal »std_logic« v vezju predstavlja eno linijo, medtem ko večbitni
oziroma vektorski  signali »std_logic_vector«, »unsigned«  in »signed« v vezju
predstavljajo  sklop  linij.  Pri  večbitnih  signalih  moramo  določiti  kateri  bit  je
## p154
146   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
najpomembnejši  oziroma  MSB  (Most  Significant  Bit)  in  kateri  bit  je  najmanj
pomemben oziroma LSB (Least Significant Bit). Kot običajno je tudi pri jeziku
VHDL  MSB  vedno  na  levi  strani  in  LSB  na  desni  strani.  Z  ukazom  »downto«
definiramo kateri indeks ima MSB in katerega LSB, pri čemer indeksi padajo od
MSB do LSB. Pri tem ima LSB najpogosteje indeks 0. 4‐bitni vektorski podatkovni
tip bi zato definirali takole:
 std_logic_vector(3 downto 0)
 Slika 5.2 Podatkovni tip »std_logic_vector(3 downto 0)« združuje štiri linije v en sklop linij.
Vmesnik (entity)
Z  ukazom  »port«  v  oklepaju  definiramo  signale  vmesnika  oziroma  vhode  in
izhode  vezja.  Vsakemu  signalu  najprej  določimo  ime,  nato  za  dvopičjem
določimo smer signala in podatkovni tip. Smer signala je lahko »in« ali »out«.
Različne podatkovne tipe ločimo s podpičjem. Več signalov enakih podatkovnih
tipov lahko deklariramo samo enkrat, imena pa ločimo z vejico:
 port (ime1: smer podatkovni_tip;
           ime2, ime3, ime4: smer podatkovni_tip);
Vmesnik z imenom »sestevalnik«, ki ima en 1‐biten vhod »enable« in dva 4‐bitna
vhoda A in B ter en 4‐bitni izhod C in en 1‐biten izhod »carry« deklariramo torej
v jeziku VHDL na naslednji način:
 Slika 5.3 Vmesnik z imenom »sestevalnik«.
 entity sestevalnik is
      port (enable: in std_logic;
                A, B: in std_logic_vector(3 downto 0);
                C: out std_logic_vector(3 downto 0);
                carry: out std_logic );
 end sestevalnik;
## p155
5. Jezik za opis digitalnih vezij ‐ VHDL
 147
Arhitektura (architecture)
V  arhitekturi  najprej  definiramo  notranje  signale  vezja  torej  signale,  ki
povezujejo  strukture  znotraj  vezja  in  so  dostopni  zgolj  v  VHDL  kodi  oziroma
vezju.  Po  definiciji  notranjih  signalov  z  ukazom  »begin«  začnemo  z  opisom
arhitekture vezja:
 architecture ime_arhitekture of ime_vmesnika is
      Definicija notranjih signalov
 begin
      Opis arhitekture vezja
 end ime_arhitekture;
V  primeru,  da  povezav  med  notranjimi  strukturami  vezja  oziroma  notranjih
signalov nimamo, definicijo notranjih signalov izpustimo.
Notranji signali
Signale,  ki  se  bodo  uporabljali  zgolj  v  arhitekturi  vezja  definiramo  z  ukazom
»signal«. Vsakemu notranjemu signalu najprej določimo ime, nato za dvopičjem
določimo  še  podatkovni  tip.  Definicijo  notranjega  signala  zaključimo  s
podpičjem.  Več  signalov  enakih  podatkovnih  tipov  lahko  deklariramo  samo
enkrat, imena pa ločimo z vejico:
 signal ime1: podatkovni_tip;
 signal ime2, ime3, ime4: podatkovni_tip;
Če torej v vezju rabimo dva 1‐bitna signala CS2 (»Chip Select 2«) in CS3 (»Chip
Select 3«) ter dva 8‐bitna »unsigned« signala A in B, jih bomo v jeziku VHDL
deklarirali na naslednji način:
 Slika 5.4 Notranji signali vezja, ki jih rabimo za povezavo med notranjimi strukturami.
## p156
148   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 signal CS2, CS3: std_logic;
 signal A, B: unsigned (7 downto 0);
5.2 Operatorji
V VHDL‐u operator izvede preslikavo med dvema signaloma oziroma številom.
Prireditveni operator
V opisu arhitekture vezja s prireditvenim operatorjem <= signalom na levi strani
priredimo vrednost izraza na desni strani. Stavek se konča s podpičjem:
 signal <= vrednost_izraza;
Signalu lahko priredimo vrednost zgolj, če je enakega podatkovnega tipa kot je
vrednost izraza. Notranji signali vezja se lahko pojavijo tako na levi kot na desni
strani  prireditvenega  operatorja.  Medtem  ko  se  vhodni  signali  vezja  lahko
pojavijo zgolj na desni strani prireditvenega operatorja ter izhodi vezja zgolj na
levi strani prireditvenega operatorja. Torej, vhodne signale v vezje lahko zgolj
beremo in v njih ne moremo pisati, medtem ko lahko v izhodne signale vezja
zgolj pišemo in jih ne moremo prebrati.
Števila
V VHDL‐u lahko signalom priredimo ali jih primerjamo z dvojiškimi, desetiškimi
ali šestnajstiškimi števili. Za zapis 1‐bitnih dvojiških števil uporabljamo enojne
narekovaje  '0'  ali  '1'.  Za  zapis  več‐bitnih  dvojiških  števil  uporabljamo  dvojne
narekovaje  "10011010".  Desetiška  števila  zapišemo  brez  narekovajev  255.
Šestnajstiška števila pa zapišemo s črko x pred dvojnimi narekovaji x"F9".
 signal A: std_logic;
 signal B,C,D: std_logic_vector(7 downto 0);
 A <= ‘1’;
 B <= "10011010";
 C <= 255;
 D <= x"F9";
Logični operatorji
V  jeziku  VHDL  so  operatorji  za  logične  funkcije  enaki  angleškemu  kratkemu
zapisu logičnih funkcij:
## p157
5. Jezik za opis digitalnih vezij ‐ VHDL
 149
 VHDL ukaz  Logična funkcija
 and  konjukcija
 or  disjunkcija
 not  negacija
 nand  negacija konjukcije
 nor  negacija disjunkcije
 xor  vsota po modulu 2
 xnor  ekvivalenca
 Naloga 5.1
 Z jezikom VHDL opišite strukturo vezja, ki primerja enobitni števili A in B ter v
 primeru, da sta števili enaki, da na izhodu F logično 1 drugače 0. Pri opisu vezja
 uporabite zgolj logične operatorje.
Zahtevano  funkcijo  vezja  najlažje  realiziramo  z  ekvivalenco  oziroma  NXOR
logičnimi vrati (angleško tudi »xnor«):
 library IEEE;
 use IEEE.std_logic_1164.all;
 entity primerjalnik is
      port (A, B: in std_logic;
                F: out std_logic );
 end primerjalnik;
 architecture ekvivalenca of primerjalnik is
 begin
      F <= A xnor B;
 end ekvivalenca;
 Naloga 5.2
 Z jezikom VHDL opišite strukturo polnega seštevalnika. Uporabite zgolj logične
 operatorje, povezave med logičnimi vrati pa realizirajte z notranjimi signali.
## p158
150   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Polni seštevalnik bomo realizirali z minimalnim številom logičnih vrat. S polnim
seštevalnikom bomo seštevali enobitni števili A in B, CN bo prenos z nižjega bita
ter S vsota in C prenos na višji bit. Vpeljali bomo tudi notranje signale M, N in O:
 Slika 5.5 Polni seštevalnik z minimalnim številom logičnih vrat.
 library IEEE;
 use IEEE.std_logic_1164.all;
 entity sestevalnik is
      port (A, B, CN: in std_logic;
                S, C: out std_logic );
 end sestevalnik;
 architecture logicna of sestevalnik is
      signal M, N, O: std_logic;
 begin
      S <= M xor CN;
      C <= N or O;
      M <= A xor B;
      N <= M and CN;
      O <= A and B;
 end logicna;
## p159
5. Jezik za opis digitalnih vezij ‐ VHDL
 151
Sočasni stavki
Pri nalogi 5.1 lahko opazimo, da smo prireditvene stavke, ki definirajo izhode
vezja,  zapisali  pred  prireditvenimi  stavki,  ki  definirajo  notranje  signale.  V
programskem jeziku, kjer se ukazi izvajajo zaporedno, bi bil takšen vrstni red
napačen, saj bi morali v programskem jeziku najprej definirati notranje signale
in šele nato izhode, ki so definirani z notranjimi signali. Prireditveni stavki jezika
VHDL  pa  so  deli  zgradbe  digitalnega  vezja  in  se  izvajajo  sočasno.  Vrstni  red
prireditvenih stavkov v jeziku VHDL je zato poljuben.
Prireditveni stavki v jeziku VHDL se torej izvajajo vzporedno kar pomeni, da lahko
tudi digitalne funkcije z jezikom VHDL izvajamo vzporedno. Iz slednjega sledi, da
je v primerjavi s programskimi jeziki, ki se na procesorju izvajajo zaporedno, jezik
VHDL idealen za izvajanje vzporednih funkcij.
Združevanje in razdruževanje signalov
Pri  digitalnih  vezjih  pogosto  želimo  združevati  ali  razdruževati  signale.  To
pomeni,  da  signale  z  manj  linijami  združimo  v  signal  z  več  linijami  ali  ravno
obratno.  Včasih  z  združevanjem  in  razdruževanjem  signalov  opravljamo
določeno digitalno funkcijo, kot je pomik bitov v levo ali desno, včasih s tem
pripravimo  podatke  za  naslednje  vezje  in  včasih  to  naredimo  zgolj  zaradi
boljšega pregleda nad vezjem. Signale združujemo z združevalnim operatorjem
&, medtem ko signale razdružujemo s tem, ko v vezju uporabimo zgolj specifične
linije. Združevalnega operatorja & ne zamenjujte z logično funkcijo and.
Recimo, da želimo združiti dva 8‐bitna signala A in B v en 16‐bitni signal C tako,
da  bo  imel  signal  A  večjo  težo  od  signala  B.  Signalu  C  bomo  torej  priredili
vrednost A & B. Signal A bo zapisan na levi strani zato, da bo imel v signalu C
večjo težo:
 Slika 5.6 Združevanje dveh 8‐bitnih signalov v 16‐bitni signal z združevalnim operatorjem &.
 signal A, B: std_logic_vector(7 downto 0);
 signal C: std_logic_vector(15 downto 0);
 C <= A & B;
## p160
152   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
V primeru, da bi 16‐bitni signal C radi razdružili v dva 8‐bitna signala A in B ter bi
pri tem želeli, da ima signal A večjo težo od signala B, bomo to naredili na sledeč
način:
 A <= C (15 downto 8);
 B <= C (7 downto 0);
 Naloga 5.3
 V jeziku VHDL sta podana vektorja A in B:
 signal A,B: std_logic_vector(3 downto 0);
 A <= "0011";
 B <= "0100";
 Katera vrednost je zapisana v vektorju C, če ga definiramo takole:
 C <= A(2) & B(3 downto 1);
Vektor  C  definiramo  tako,  da  najprej  razdružimo  vektorja  A  in  B.  In  sicer  iz
vektorja A prevzamemo drugi najbolj pomemben bit A(2), ki ima vrednost '0' in
iz vektorja B prevzamemo tri najbolj pomembne bite B(3 downto 1), ki imajo
vrednost "010". Ko razdružena vektorja združimo z združevalnim operatorjem &
dobimo vektor C, ki ima vrednost "0010".
Relacijski operatorji
Pri pogojnih ali izbirnih stavkih z relacijskimi operatorji primerjamo signale med
seboj  ali  s  števili.  V  VHDL‐u  so  relacijski  operatorji:  je  enako  =,  ni  enako  /=,
manjše <, manjše ali enako <=, večje > ter večje ali enako >=.
 signal A,B: std_logic_vector(7 downto 0);
 A = B
 A /= B
 A < B
 A <= B
 A > B
 A >= B
Operatorja = in /= sta definirana za vse podatkovne tipe signalov, medtem ko so
ostali  relacijski  operatorji  definirani  zgolj  za  vektorske  signale.  Pri  uporabi
relacijskih operatorjev je potrebno biti pozoren, da operator = ni prireditveni
## p161
5. Jezik za opis digitalnih vezij ‐ VHDL
 153
operator in da se operator <= uporablja kot relacijski operator, če se nahaja
znotraj pogojnega ali izbirnega stavka, drugače je to prireditveni operator.
5.3 Pogojni in izbirni stavki
Pri opisu kombinacijskih vezij z VHDL‐om se poleg operatorjev uporabljata tudi
pogojni  in  izbirni  stavek.  Pogojni  stavek  se  pogosto  uporablja  pri  opisu
multipleksorja, medtem ko se pri opisu dekodirnika pogosto uporablja izbirni
stavek.
Pogojni stavek »when-else«
Kadar  enemu  signalu  <izhod>  želimo  pod  določenim  pogojem  prirediti  eno
izmed različnih vrednosti <vhodN>, uporabimo pogojni stavek »when‐else«:
 Slika 5.7 Multipleksorska struktura pogojnega stavka »when.. else..«.
 <izhod> <= <vhod1> when <pogoj1> else
                      <vhod2> when <pogoj2> else
                                          …   …   …
                      <vhodN>;
Pogoj zapišemo z uporabo relacijskih operatorjev npr.: A = B. Sestavljene pogoje
pa zapišemo z logičnimi operatorji npr.: A = '0' and B ='0'. Pogojni stavek se mora
vedno zaključiti z ukazom else, da definiramo vrednost izhoda pri vseh možnih
kombinacijah pogoja.
S pogojnim stavkom lahko izbiramo med dvema ali več vhodi. Osnovni pogojni
stavek izbira med dvema vhodoma kot multipleksor 2/1. V naslednjem primeru
se bo na izhod prenesla vrednost signala a, če je signal izbira enaka '0', drugače
pa se na izhod prenese signal b:
 izhod <= a when izbira = '0' else
                 b;
 Slika 5.8 Osnovni pogojni stavek.
## p162
154   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Če  želimo  z  VHDL‐om  opisati  delovanje  multipleksorja  4/1,  naredimo  to  na
sledeč način:
 Slika 5.9 Opis multipleksorja 4/1 z VHDL‐om.
 library IEEE;
 use IEEE.std_logic_1164.all;
 use IEEE. numeric_std.all;
 entity mux4_1 is
      port (A: in std_logic_vector (1 downto 0);
                D: in std_logic_vector (3 downto 0);
                F: out std_logic );
 end mux4_1;
 architecture pogojna of mux4_1 is
 begin
      F <= D(0) when A = ˝00˝ else
               D(1) when A = ˝01˝ else
               D(2) when A = ˝10˝ else
               D(3);
 end pogojna;
Ker moramo definirati vrednost  izhoda pri vseh možnih vrednostih  izbirnega
vhoda A tudi na primer pri vrednostih "UU", "ZZ" ali "XX", smo zadnji pogoj A =
"11" izpustili.
Pogojni  stavek  bo  obravnaval  pogoje  zaporedno  s  prioriteto  od  pogoja  1  do
pogoja N‐1. Pri kompleksnejših pogojih bo sinteza zato namesto multipleksorja
sintetizirala počasno zaporedno (večnivojsko) logiko.
Izbirni stavek »with-select-when«
Kadar  želimo  samo  z  enim  izbirnim  signalom  izbrati  katero  izmed  različnih
vrednosti  <vhodN>  bomo  priredili  signalu  <izhod>,  uporabimo  izbirni  stavek
»with‐select‐when«:
## p163
5. Jezik za opis digitalnih vezij ‐ VHDL
 155
 with <izbirni_signal> select
 <izhod> <= <vhod1> when <izbor1>,
                      <vhod2> when <izbor2>,
                                          …   …   …
                      <vhodN> when others;
Torej,  ko  bo  <izbirni_signal>  enak  izboru  <izbor1>  bo  vezje  izhodu  priredilo
vrednost <vhod1> itd. Izbirni stavek se mora vedno zaključiti z ukazom when
others, da definiramo vrednost izhoda pri vseh možnih kombinacijah izbirnega
signala.  Posamezne  izbore  ločimo  z  vejico.  Pri  izbirnem  stavku  so  izbori
enakovredni in vezje vzporedno poišče vrednost, ki jo priredi izhodu. Izbirna
vezja so zato običajno hitrejša od pogojnih.
Če želimo z VHDL‐om opisati delovanje dekodirnika 1/2 z »enable« vhodom,
naredimo to na sledeč način:
 Slika 5.10 Opis dekodirnika 1/2 z »enable« vhodom z VHDL‐om.
 library IEEE;
 use IEEE.std_logic_1164.all;
 use IEEE. numeric_std.all;
 entity dek1_2Enable is
      port (Enable, A: in std_logic;
                Y: out std_logic_vector (1 downto 0));
 end dek1_2Enable;
 architecture izbirna of dek1_2Enable is
      signal S: std_logic_vector (1 downto 0);
 begin
      S <= Enable & A;
      with S select
           Y <= ˝01˝ when ˝10˝,
                   ˝10˝ when ˝11˝,
                   ˝00˝ when others;
 end izbirna;
Pri izbirnem stavku izbiramo vrednost izhoda na podlagi enega izbirnega signala,
naš dekodirnik ima pa dva kontrolna signala in sicer »Enable« in A. Zato najprej
## p164
156   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
deklariramo  notranji  signal  S  in  mu  priredimo  vrednost  združenih  signalov
Enable & A. V stavku »with‐select‐when« torej poteka izbira glede na signal S.
Dekodirnik deluje le, ko je »Enable« = '1', zato definiramo izbore samo za tiste
izbirne  kombinacije  izbirnega  signala  S,  ko  je  »Enable«  =  '1'.  Vse  ostale
kombinacije signala S, ko dekodirnik ne deluje in je na izhodu vrednost "00",
združimo v ukaz when others.
Naloga 5.4
Delovanje digitalnega vezja je opisano z naslednjo kodo VHDL:
 signal A,X,Y: std_logic_vector (1 downto 0);
 A <= X(0) & Y(1);
 with A select
      F <= ˝000˝ when ˝00˝,
   ˝101˝ when ˝01˝,
   ˝100˝ when ˝10˝,
   ˝110˝ when others;
Kakšna je vrednost F pri  X =¨01¨ in Y =¨10¨?
Vektor A definiramo tako, da združimo liniji X(0), ki ima vrednost '1', in Y(1), ki
ima prav tako vrednost '1', in tako dobimo vektor A "11". Stavek »with A select«
za  vektor  F  izbere  vrednost  "110"  pod  izborom  »when  others«,  ker  med
možnimi izbori ni vrednosti "11".
## p165
5. Jezik za opis digitalnih vezij ‐ VHDL
 157
5.4 Sekvenčna vezja
Jezik VHDL nam omogoča izbiro načina izvajanja stavkov oziroma opis obnašanja
vezja (»behavioral description«). Stavki se lahko v jeziku VHDL izvajajo sočasno
(vzporedno) ali sekvenčno (zaporedno). Kot smo spoznali v poglavju 5.2 se stavki
v jeziku VHDL brez opisa obnašanja vezja izvajajo sočasno.
Sekvenčni stavek »process«
Kadar v jeziku VHDL želimo, da se naše operacije in stavki izvajajo sekvenčno,
moramo uporabiti sekvenčni stavek »process«:
 process (signal1, signal2, ... signalN)
      Definicija notranjih signalov procesa
 begin
      Opis sekvenčnega procesa
 end process;
Stavek  »process«  moramo  uporabiti  znotraj  arhitekture.  Takoj  za  stavkom
»process«  v  oklepaju  določimo  seznam  vseh  vhodnih  signalov  v  »process«
(»sensitivity  list«).  Stavek  »process«  se  namreč  po  definiciji  izvede  zgolj  v
primeru, ko se spremeni vrednost enega izmed signalov (signalN) v seznamu. Za
seznamom vhodnih signalov lahko tako kot v arhitekturi tudi v procesu določimo
notranje signale. Po definiciji notranjih signalov z ukazom »begin« začnemo z
opisom sekvenčnega procesa, ki se konča z »end process«.
Sekvenčni pogojni stavek »if-then-elsif-else«
Kadar  želimo  sekvenčno  preverjati  pogoje  <pogojN>,  uporabimo  sekvenčni
pogojni stavek »if‐then‐elsif‐else«:
 if <pogoj1> then sekvenčni stavki
 elsif <pogoj2> then sekvenčni stavki
                …   …   …
 elsif <pogojN> then sekvenčni stavki
 else sekvenčni stavki
 end if;
Pri tem se bodo pogoji preverjali sekvenčno od <pogoj1> do <pogojN>. Izvršili se
bodo zgolj sekvenčni stavki pri prvem pogoju, ki bo izpolnjen »true«. Pogojna
stavka »elsif« in/ali »else« lahko izpustimo. Ker je »if« stavek sekvenčni stavek,
se mora vedno nahajati znotraj stavka »process«.
## p166
158   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
Če želimo z VHDL‐om opisati delovanje zapaha SR, naredimo to na sledeč način:
 Slika 5.11 Opis zapaha SR z VHDL‐om.
 library IEEE;
 use IEEE.std_logic_1164.all;
 entity zapahSR is
      port (S, R, C : in  std_logic;
                Q : out std_logic);
 end zapahSR;
 architecture sekvenca of zapahSR is
      signal I: std_logic;
 begin
 process (S,R,C)
      Begin
      if (C='1' and S='1') then I <= '1';
      elsif (C='1' and R='1') then I <= '0';
      else
           I <= I;
      end if;
 end process;
 Q <= I;
 end sekvenca;
Notranji signal I smo uvedli, ker signala Q ne moremo prebrati. Znotraj procesa
najprej  preverimo,  če  sta  vhodna  signala  C  in  S  enaka  '1'  in  v  tem  primeru
setiramo notranje stanje I. Če nista, preverimo še, če sta vhodna signala C in R
enaka '1' in v tem primeru resetiramo notranje stanje I. Če noben od naštetih
pogojev ni izpolnjen, ohranjamo notranje stanje I (I <= I). Izven sekvenčnega
stavka »process« (kombinacijsko vezje) izhodu Q priredimo vrednost notranjega
signala I (Q <= I).
Pogoji za fronto ure
Sinhronska  sekvenčna  vezja  sinhroniziramo  na  takt  ure  (CLK).  Lahko  jih
sinhroniziramo na pozitivno ali negativno fronto ure. Pogoj za pozitivno fronto v
## p167
5. Jezik za opis digitalnih vezij ‐ VHDL
 159
jeziku VHDL zapišemo z oznako dogodka »'event« na urinem signalu in pogojem,
da ima signal po dogodku vrednost '1':
 Slika 5.12 Pozitivna fronta ure.
 CLK'event and CLK='1'
ali pa s funkcijo »rising_edge«:
 rising_edge(CLK)
Pogoj za negativno fronto v jeziku VHDL zapišemo z oznako dogodka »'event«
na urinem signalu in pogojem, da ima signal po dogodku vrednost '0':
 Slika 5.13 Negativna fronta ure.
 CLK'event and CLK='0'
ali pa s funkcijo »falling_edge«:
 falling_edge(CLK)
Če želimo z VHDL‐om opisati delovanje flip‐flopa D, naredimo to na sledeč način:
 Slika 5.14 Opis flip‐flopa D z VHDL‐om.
 library IEEE;
 use IEEE.std_logic_1164.all;
 entity FF_D is
      port (D, C : in  std_logic;
                Q : out std_logic);
 end FF_D;
## p168
160   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 architecture dogodek of FF_D is
 begin
 process (C,D)
      begin
      if (C’event and C='1') then
           Q <= D;
      end if;
 end process;
 end dogodek;
S stavkom »if (C’event and C='1')« torej zaznamo pozitivno fronto na signalu C.
Pozitivno fronto bi lahko zaznali tudi s stavkom »if rising_edge(C)«. Ob pozitivni
fronti se vhod D prepiše na izhod Q (Q <= D), kar je funkcija flip‐flopa D.
Če želimo z VHDL‐om opisati delovanje števca navzgor po modulu 3, naredimo
to na sledeč način:
 2
 C Q
 Slika 5.15 Opis števca navzgor po modulu 3 z VHDL‐om.
 library IEEE;
 use IEEE.std_logic_1164.all;
 use IEEE. numeric_std.all;
 entity COUNT_M3 is
      port (C : in  std_logic;
                Q : out std_logic_vector (1 downto 0));
 end COUNT_M3;
 architecture stevec of COUNT_M3 is
      signal D,R: std_logic_vector (1 downto 0);
 begin
 process (C,D)
      begin
      if (C’event and C='1') then
           R <= D;
      end if;
 end process;
 D <= ˝00˝ when R = ˝10˝ else
      R+1;
## p169
5. Jezik za opis digitalnih vezij ‐ VHDL
 161
 Q <= R;
 end stevec;
Kot vsa sinhronska sekvenčna vezja je tudi to vezje razdeljeno na tri dele: vhodno
kombinacijsko  vezje,  spominsko  vezje  in  izhodno  kombinacijsko  vezje.
Spominsko vezje se nahaja znotraj stavka »process«. Koda za spominsko vezje
je popolnoma enaka kot pri flip‐flopu D. Razlika je le v tem, da sta signala R in D
sedaj v vektorski obliki. Ob pozitivni fronti na signalu C se vektor D prepiše v
vektor R (R <= D). Notranja signala D in R smo definirali, ker signala Q ne moremo
prebrati  in,  ker  je  D  izhod  iz  vhodnega  kombinacijskega  vezja.  V  vhodnem
kombinacijskemu vezju s pogojnim stavkom »when‐else« vektorju D priredimo
vrednost ˝00˝, če je trenutna vrednost R enaka 2 oziroma ˝10˝. V preostalih
primerih vektorju D priredimo R+1. Namesto velikega vektorja ničel ˝00000000˝
lahko  pišemo  tudi  (others=>'0').  Z  izhodnim  kombinacijskim  vezjem  vektor  R
zgolj prepišemo na izhod Q.
Če  želimo  z  VHDL‐om  opisati  delovanje  delilnika  frekvence  z  MSB  metodo,
naredimo to na sledeč način:
 C CLK
 Slika 5.15 Opis trikratnega delilnika frekvence z MSB metodo z VHDL‐om.
 library IEEE;
 use IEEE.std_logic_1164.all;
 use IEEE. numeric_std.all;
 entity delilnik_3 is
      port (C : in  std_logic;
                CLK : out std_logic);
 end delilnik_3;
 architecture stevec of delilnik_3 is
      signal D,Q: std_logic_vector (1 downto 0);
 begin
 process (C,D)
      begin
      if (C’event and C='1') then
           Q <= D;
      end if;
 end process;
## p170
162   M. Reberšek, T. Kotnik, Zbirka rešenih nalog
 D <= ˝00˝ when Q = ˝10˝ else
      Q+1;
 CLK <= Q(1)
 end stevec;
Slika 5.15 Časovni diagram delovanja šestkratnega delilnika frekvence s 50% delovnim ciklom, ki
 smo ga zapisali z VHDL‐om.
Delilnik frekvence z MSB metodo je skoraj popolnoma enak števcu po modulu.
Edina razlika je v izhodnem kombinacijskem vezju, kjer na izhod zapišemo zgolj
MSB.
Če  želimo  z  VHDL‐om  opisati  delovanje  delilnika  frekvence  s  50%  delovnim
ciklom, naredimo to na sledeč način:
 C CLK
 Slika 5.15 Opis šestkratnega delilnika frekvence s 50% delovnim ciklom z VHDL‐om.
 library IEEE;
 use IEEE.std_logic_1164.all;
 use IEEE. numeric_std.all;
 entity delilnik_6 is
      port (C : in  std_logic;
                CLK : out std_logic);
 end delilnik _6;
 architecture cikel_50 of delilnik _6 is
      signal Q: std_logic_vector (1 downto 0);
      signal CLK_IN,CLK_OUT: std_logic;
 begin
 process (C,Q)
      begin
      if (C’event and C='1') then
           if Q >= "10" then
## p171
5. Jezik za opis digitalnih vezij ‐ VHDL
 163
                CLK_OUT <= CLK_IN;
                Q <= (others => '0') ;
           else
                Q <= Q+1;
           end if;
      end if;
 end process;
 CLK_IN <= not(CLK_OUT);
 CLK<=CLK_OUT;
 end cikel_50;
Slika 5.15 Časovni diagram delovanja šestkratnega delilnika frekvence s 50% delovnim ciklom, ki
 smo ga zapisali z VHDL‐om.
Namesto  velikega  vektorja  ničel  ˝00000000˝  lahko  pišemo  tudi  (others=>'0')
stavkom »if (CLK’event and CLK='1')« torej zaznamo pozitivno fronto na signalu
CLK. Pozitivno fronto bi lahko zaznali tudi s stavkom »if rising_edge(CLK)«. Ob
pozitivni fronti se vhod D prepiše na izhod Q (Q <= D), kar je funkcija flip‐flopa
D.
 ▄
5.5 Dodatna naloga
D5.1 V vezju nastopata enobitna spremenljivka A in tribitna spremenljivka B.
Kako ju pravilno deklariramo v jeziku VHDL?
Rešitev:
 signal A: std_logic;
 signal B: std_logic_vector(2 downto 0);
 ▄
## p172
## p173
165
Literatura
1) M. Čupić, Zbirka riješenih zadataka iz digitalne elektronike i digitalne logike,
 FER, Zagreb, Hr, 2006.
2) J. R. Gibson, Electronic Logic Circuits, 3rd ed., Newnes, Oxford, VB, 2002.
3) C. Maxfield, Bebop to the Boolean Boogie, An Unconventional Guide to
 Electronics, 3rd ed., Elsevier, Burlington, MA, ZDA, 2009.
4) M. Morris Mano, Michael D. Ciletti, Digital Design, 4th ed., Prentice Hall, NJ,
 ZDA, 2007.
5) V. A. Pedroni, Digital electronics and design with VHDL, Morgan Kufmann,
 Burlington, MA, USA, 2008.
6) S. Reberšek, L. Vodovnik, Osnove digitalne tehnike, Založba FER, Ljubljana,
 1994.
7) A. Stefanovska, Rešeni primeri iz preklopnih vezij, Založba FER, Ljubljana,
 1995.
8) J.  F.  Wakerly,  Digital  design:  Principles  and  Practices,  4th  ed.,  Pearson
 Prentice Hall, New Jersey, ZDA, 2006.
9) K. L. Short, VHDL for Engineers, Prentice Hall, NJ, ZDA, 2009.
10) A.  Trost,  Načrtovanje  digitalnih  vezij  v  jeziku  VHDL,  Založba  FE  in  FRI,
 Ljubljana, 2011.
11) http://www.ibiblio.org/kuphaldt/socratic/index.html
 ▄
## p174
## p175
## p176
DIGITALNE STRUKTURE ZBIRKA REŠENIH NALOG
Zbirka vsebuje rešene naloge iz Booleove algebre, kombinacijskih vezij, hazarda v logičnih vezjih,
sinhronskih sekvenčnih vezij in jezika za opis digitalnih vezij. Vsako poglavje se prične s kratkim
splošnim uvodom. sledi sklop nalog s celotnimi rešitvami in podrobno razlago le‐teh. na koncu
vsakega poglavja pa je še sklop dodatnih nalog. pri katerih je podana le končna rešitev. Zbirka je
namenjena študentom 2. letnika Fakultete za elektrotehniko pri predmetih Digitalne strukture in
Digitalna tehnika.
KLJUČNA GESLA
Booleova algebra, logična vrata, kombinacijska vezja, hazard v kombinacijskih vezjih, spominske
celice, sinhronska sekvenčna vezja, jezik za opis digitalnih vezij, VHDL
Matej Reberšek se je rodil leta 1979 v Ljubljani. Doktoriral je leta 2008 na Univerzi v Ljubljani. Na
Fakulteti za elektrotehniko vodi vaje pri predmetih Digitalne strukture in Digitalna tehnika,
raziskovalno pa se ukvarja z razvojem naprav za elektroporacijo bioloških celic in preučevanjem
vplivov električnih polj na biološke celice. Je avtor več kot 30 znanstvenih člankov v mednarodnih
revijah s faktorjem vpliva, ki so doslej prejeli preko 1000 čistih citatov.
Tadej Kotnik se je rodil leta 1972 v Ljubljani. Doktoriral je leta 2000 na Univerzi Paris XI v Franciji. Je
redni profesor na Fakulteti za elektrotehniko Univerze v Ljubljani (UL FE), kjer izvaja predavanja pri
predmetih Digitalne strukture, Digitalna tehnika, Biološki sistemi, Bioelektromagnetika in
Mikrobioelektromagnetika, raziskovalno pa se ukvarja s preučevanjem vplivov elektromagnetnih polj
na biološke sisteme. Je avtor več kot 60 znanstvenih člankov v mednarodnih revijah s faktorjem
vpliva (od tega prvi avtor 25 in edini avtor 6 člankov), ki so doslej prejeli več kot 4000 čistih citatov.
Bil je prejemnik Galvanijeve nagrade Mednarodnega društva za bioelektrokemijo
(Bioelectrochemical Society) za leto 2001, eden od desetih prejemnikov nagrade »Najodmevnejši
raziskovalni dosežki Univerze v Ljubljani« za leto 2014 in prejemnik Vodovnikove nagrade UL FE za
izjemne dosežke za leto 2017. Na UL FE je bil v letih 2013‐2017 prodekan za znanstveno‐raziskovalno
dejavnost, od leta 2019 pa je predstojnik Laboratorija za biokibernetiko.
