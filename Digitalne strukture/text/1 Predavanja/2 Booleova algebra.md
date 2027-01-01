## p1
Booleova algebra
## p2
Booleova algebra
Izjave in Booleove spremenljivke
•vsako izjavo obravnavamo kot
 spremenljivko
•če je izjava resnična (pravilna),
 ima ta spremenljivka vrednost 1,
 če je neresnična (nepravilna), pa
 vrednost 0
•pravimo, da gre za Booleovo
 spremenljivko
 George Boole (1815-1864)
## p3
Booleova algebra
Izjave in Booleove spremenljivke
•vsako izjavo obravnavamo kot
 spremenljivko
•če je izjava resnična (pravilna),
 ima ta spremenljivka vrednost 1,
 če je neresnična (nepravilna), pa
 vrednost 0
•pravimo, da gre za Booleovo
 spremenljivko
 naslovnica Booleove knjige
 The Mathematical Analysis of Logic
## p4
Booleova algebra
Izjave in Booleove spremenljivke
 tip spremenljivke angleško zaloga vrednosti
 kompleksna complex vsa kompleksna števila ( )
 realna real vsa realna števila ( )
 celoštevilska integer vsa cela števila ( )
 Booleova Boolean števili 0 in 1
## p5
Booleova algebra
Operacije z izjavami
•disjunkcija = logično seštevanje = ALI (angl. OR); simboli +, V, ll
•konjunkcija = logično množenje = IN (angl. AND); simboli •, Λ, &
•negacija = logično zanikanje = NE (angl. NOT); simbola ¯, ¬
 vhodni izjavi izhodna izjava
ČE dežuje ALI slaba vremenska napoved POTEM vzamem dežnik
 operacija med
 vhodnima izjavama
 (dežuje) + (slaba vremenska napoved) = (vzamem dežnik)
## p6
Booleova algebra
Operacije z izjavami
• disjunkcija = logično seštevanje = ALI (angl. OR); simboli +, V, ll
• konjunkcija = logično množenje = IN (angl. AND); simboli •, Λ, &
• negacija = logično zanikanje = NE (angl. NOT); simbola ¯, ¬
 (vzamem dežnik) = (dežuje) + (slaba vremenska napoved)
 dežuje slaba napoved dežnik
 dežuje
 NE NE NE
 ALI
 vzamem
 (+) NE DA DA
 dežnik
 slaba
napoved DA NE DA
 DA DA DA
## p7
Booleova algebra
Operacije z izjavami
• disjunkcija = logično seštevanje = ALI (angl. OR); simboli +, V, ll
• konjunkcija = logično množenje = IN (angl. AND); simboli •, Λ, &
• negacija = logično zanikanje = NE (angl. NOT); simbola ¯, ¬
 (vzamem dežnik) = (dežuje) + (slaba vremenska napoved)
 x y x + y
 dežuje
 0 0 0
 ALI
 vzamem
 (+) 0 1 1
 dežnik
 slaba
napoved 1 0 1
 1 1 1
 pravilnostna tabela za disjunkcijo
## p8
Booleova algebra
Operacije z izjavami
• disjunkcija = logično seštevanje = ALI (angl. OR); simboli +, V, ll
• konjunkcija = logično množenje = IN (angl. AND); simboli •, Λ, &
• negacija = logično zanikanje = NE (angl. NOT); simbola ¯, ¬
 (vzamem dežnik) = ((dežuje) + (slaba vremenska napoved))
 • (peljem se z avtomobilom)
 x y x•y x x
 dežuje
 ALI
 0 0 0 0 1
 (+)
 slaba
 0 1 0 1 0
 IN
 napoved
 vzamem
 1 0 0
 ( •)
 dežnik
 1 1 1
 NE
avtomobil
 pravilnostni tabeli za
 (¯)
 konjunkcijo in negacijo
## p9
Booleova algebra
Operacije z izjavami
• disjunkcija = logično seštevanje = ALI (angl. OR); simboli +, V, ll
• konjunkcija = logično množenje = IN (angl. AND); simboli •, Λ, &
• negacija = logično zanikanje = NE (angl. NOT); simbola ¯, ¬
vrstni red izvajanja operacij:
- brez oklepajev: najprej negacija,
 x•z + y•z + x•y•z
 nato konjunkcija, na koncu disjunkcija
- morebitne oklepaje upoštevamo x•(z + y)•z + x•y•z
 enako kot v običajni aritmetiki
 x•y = (x•y)
- negacija nad izrazom z več spremenljivkami
 se izvaja, kot da je izraz v oklepajih
 x+y = (x+y)
- kot pri običajnem množenju
 xy = x•y
 tudi tukaj znak • včasih opustimo
 xz + (yz + xy)z + zx
## p10
Booleova algebra
 Aksiomi in teoremi
 aksiomi (postulati): pravila, ki se med seboj ne izključujejo in
 jih privzamemo brez preverjanja
 teoremi: dodatna pravila, ki jih lahko izpeljemo iz aksiomov
 Huntingtonovi postulati: sistem aksiomov (eden od možnih),
 ki omogoča postavitev pravil za sistem operacij {+, •, ¯}
 P1 x+0 = x P3 x+y = y+x
 nevtralnost komutativnost
 P1' x•1 = x P3' x•y = y•x
 P2 x+x = 1 P4 (x+y)+z = x+(y+z)
 komplemen-
 asociativnost
 tarnost
 P2' x•x = 0 P4' (x•y)•z = x•(y•z)
 P5 x•(y+z) = x•y+x•z
 distributivnost
 P5' x+y•z = (x+y)•(x+z)
te lastnosti ustrezajo algebrski
strukturi (kolobarju), odtod "Booleova algebra"
## p11
Booleova algebra
Vennovi diagrami
• z Vennovimi diagrami grafično ponazorimo Booleove spremenljivke
 in operacije med njimi kot množice
• disjunkcija med Booleovima spremenljivkama je ekvivalentna uniji
 med množicama, konjunkcija preseku, negacija pa komplementu
 x x
konstanta 1 konstanta 0 funkcija f(x)=x f(x) = x
 x y
 x y x y x y
 z
 f(x,y) = xy f(x,y) = x + y f(x,y) = xy f(x,y,z) = xy + z
## p12
Booleova algebra
Trije načini dokazovanja teoremov
• iz aksiomov in že dokazanih teoremov
• s pravilnostno tabelo (popolna indukcija)
• z Vennovimi diagrami
Teorem T1: x + 1 = 1
Dokaz iz aksiomov:
x + 1 = (x + 1)•1 (uporabili smo P1': x•1 = x)
 = (x + 1)•(x + x) (P2: x + x = 1)
 = x + 1•x (P5': x + y•z = (x + y)•(x + z)
 = x + x•1 (P3': x•y = y•x)
 = x + x (P1': x•1 = x)
 = 1 (P2: x + x = 1)
## p13
Booleova algebra
Trije načini dokazovanja teoremov
•iz aksiomov in že dokazanih teoremov
•s pravilnostno tabelo (popolna indukcija)
•z Vennovimi diagrami
Teorem T1: x + 1 = 1
Dokaz s pravilnostno tabelo:
x 1 x + 1
0 1 1
1 1 1
## p14
Booleova algebra
Trije načini dokazovanja teoremov
•iz aksiomov in že dokazanih teoremov
•s pravilnostno tabelo (popolna indukcija)
•z Vennovimi diagrami
Teorem T1: x + 1 = 1
Dokaz z Vennovimi diagrami:
 x
 + =
funkcija f(x)=x konstanta 1 konstanta 1
## p15
Booleova algebra
Teoremi z eno in dvema spremenljivkama
T1 x + 1 = 1 T6 x + x•y = x
T2 x + x = x T7 x •(x + y)= x
T3 x • x = x T8 (x + y) • y = x•y
T4 x • 0 = 0 T9 x•y + y = x + y
T5 x = x T10 x + y + x = 1
 T11 x•y•x = 0
 T12 x + y = x•y
 T13 x•y = x + y
