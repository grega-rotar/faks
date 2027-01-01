## p1
Minimizacija s K-diagramom
➢ Funkcije poenostavljamo tako, da združujemo sosednje minterme
 oziroma maksterme.
 𝐴𝐵ത+𝐴𝐵=𝐴
 𝐴𝑖𝑛𝐴𝐵ത 𝑛𝑖𝑠𝑡𝑎 𝑠𝑜𝑠𝑒𝑑𝑎
 𝐴𝑖𝑛 𝐴 𝑠𝑡𝑎 𝑠𝑜𝑠𝑒𝑑𝑎
➢V vsakem koraku združevanja sosedov se znebimo ene od spremenljivk,
 zato lahko združujemo oziroma obkrožujemo le po 2N mintermov oziroma
 makstermov na sledeče načine:
➢ Za minimalno obliko funkcije moramo izvesti čim manj obkrožitev s
 katerimi zajamemo celotno funkcijo, pri tem pa morajo biti obkrožitve čim
 večje.
## p2
Minimizacija s K-diagramom
Površina torusa
## p3
1. Vaja: Logična vrata
a)Enobitni primerjalnik
b)Dvobitni primerjalnik
c)Enobitni polovični seštevalnik/odštevalnik
d)Enobitni polni seštevalnik/odštevalnik
## p4
1a) Enobitni primerjalnik z vrati AND in NOT
 A>B A<B
 A B f A B f
 0 0 0 0 0 0
 0 1 0 0 1 1
 1 0 1 1 0 0
 1 1 0 1 1 0
 A B
 & &
 B A
 1 1
## p5
1b) Dvobitni primerjalnik z vrati NAND
 A B
 NAND:
 f (X ,Y)= X Y
 A>B
 A1 A0 B1 B0
 0 0 0 0 0
 X
 & X Y
 0 0 0 1 0
 Y
 ⁞ ⁞ ⁞ ⁞ ⁞
 1 0 0 0 1
 1 0 0 1 1
 1 0 1 0 0
 Poiščemo MDNO in funkcijo 2×negiramo
 Teoremi z več spremenljivkami:
 ⁞ ⁞ ⁞ ⁞ ⁞
 (T6)
 Komutativnost
 (T6')
 1 1 1 0 1 (T7) ( X + Y)+Z=X+(Y + Z)
 Asociativnost
 (T7') (X Y)Z=X (Y Z)
 (T8)
 1 1 1 1 0 Distributivnost
 (T8')
 (T9)
 Teoremi z eno spremenljivko: (T9') X( X + Y)=X
 (T1) (T1') (T10)
 (T10') ( + ) ( + )=
 (T2) (T2')
 (T11) X Y+X Z +Y Z=X Y+X Z
 (T3) (T3')
 (T11') ( + ) ( + ) ( + )=( + ) ( + )
 (T4) (T4')
 (T12) X Y =X +Y De Morganova
 (T5) X = X (T12') X + Y =X Y teorema
## p6
1b) Primer realizacije funkcije z NAND
 X
 & X Y
 Y
 x1
 &
x1 x x x x
 ( 13) x1 ( 12)
 & &
 &
 x2
 f
 &
 x2
## p7
1b) Dvobitni primerjalnik z NOR
 A B
 NOR:
 A>B
 A1 A0 B1 B0
 0 0 0 0 0
 X
 X+Y
 ≥1
 0 0 0 1 0
 Y
 ⁞ ⁞ ⁞ ⁞ ⁞
 1 0 0 0 1
 1 0 0 1 1
 1 0 1 0 0
 Poiščemo MKNO in funkcijo 2×negiramo
 Teoremi z več spremenljivkami:
 ⁞ ⁞ ⁞ ⁞ ⁞
 (T6)
 Komutativnost
 (T6')
 1 1 1 0 1 (T7) ( X + Y)+Z=X+(Y + Z)
 Asociativnost
 (T7') (X Y)Z=X (Y Z)
 (T8)
 1 1 1 1 0 Distributivnost
 (T8')
 (T9)
 Teoremi z eno spremenljivko: (T9') X( X + Y)=X
 (T1) (T1') (T10)
 (T10') ( + ) ( + )=
 (T2) (T2')
 (T11) X Y+X Z +Y Z=X Y+X Z
 (T3) (T3')
 (T11') ( + ) ( + ) ( + )=( + ) ( + )
 (T4) (T4')
 (T12) X Y =X +Y De Morganova
 (T5) X = X (T12') X + Y =X Y teorema
## p8
1b) Primer realizacije funkcije z vrati NOR
 f (x ,x ,x )= x +x  x + x
 MKNO 1 2 3 ( 1 3) ( 1 2)
 f =f =(x + x ) (x + x ) X
 MKNO 1 3 1 2 X+Y
 ≥1
 Y
 ≥1
 x +x x +x
 1 3) ( 1 2)
 ≥1 ( ≥1
x ≥1
3 x2
 f
 x1
 ≥1
 x2
## p9
Enobitni polovični seštevalnik
 A B Vsota Prenos
 0 0 0 0
 0 1 1 0
 1 0 1 0
 1 1 0 1
## p10
Enobitni polni seštevalnik
 Prenos (od Prenos
A B Vsota
 prej) naprej
0 0 0 0 0
0 0 1 1 0
0 1 0 1 0
0 1 1 0 1
1 0 0 1 0
1 0 1 0 1
1 1 0 0 1
1 1 1 1 1
## p11
4a. Naloga
Za s tabelo podano funkcijo določite:
a) PDNO, MDNO in narišite vezje samo z NAND logičnimi vrati
 A B C F
 0 0 0 1
 0 0 1 1
 0 1 0 0
 0 1 1 0
 1 0 0 1
 1 0 1 0
 1 1 0 1
 1 1 1 0
## p12
4b. Naloga
Za s tabelo podano funkcijo določite:
b) PKNO, MKNO in narišite vezje samo z NOR logičnimi vrati
 A B C F
 0 0 0 1
 0 0 1 1
 0 1 0 0
 0 1 1 0
 1 0 0 1
 1 0 1 0
 1 1 0 1
 1 1 1 0
## p13
5. Naloga
Podano funkcijo zapišite v MDNO in MKNO in jo realizirajte s tistimi vrati
NAND ali NOR, ki v smislu realizacijskega para omogočajo optimalno
realizacijo.
 f 𝑥1, 𝑥2, 𝑥3, 𝑥4 = ς 0,1,2,3,5,7,8,9,13
