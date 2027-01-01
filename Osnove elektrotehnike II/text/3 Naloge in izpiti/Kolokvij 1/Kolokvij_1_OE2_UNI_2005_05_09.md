## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 9. maj 2005
 y
 1. Tokovodnik je oblikovan tako kot kaže slika. Določite vektor
 gostote magnetnega pretoka v točki T. (I = 1 A, a = 2 cm.)
 T
 x
 a
 I
 y
 2. Tračni in tanek vodnik oblikujeta dvovod. Določite vektor magnetne
 sile na desni vodnik na dolžini 10 m. (I = 5 A, a = 3 cm, b = 2 cm.) I I
 x
 a b
 y
 3. Dva vodnika cevastega prereza tvorita dvovod. Določite
 magnetni pretok na enoto dolžine med osema vodnikov.
 I I
 φ / l
 (I = 10 A, a = 2 cm, b = 2 cm, c = 2,2 cm.) c
 b x
 a
 4. V jedro iz linearnega magnetika permeabilnosti µ= 120µ0 je l2
 vključen trajni magnet. V zračni reži smo izmerili gostoto
 magnetnega pretoka B = 0,2 T. Določite absolutno vrednost M
 l1 δ
 vektorja magnetizacije v trajnem magnetu. Stresanje magnetnega
 polja ob reži je zanemarljivo. (l1 = 3 cm, l2 = 6 cm, δ= 1 mm.)
 µ l2
 5. Tristebrno jedro ima tri enake zračne reže. Določite gostoto A
 magnetnega pretoka v srednji reži, če so magnetne upornosti delov
 jedra zanemarljive. Stresanje magnetnega polja ob reži je
 zanemarljivo. (N1I1 = 200 A, N2I2 = 400 A, δ= 1 mm, A = 1 cm2.) δ δ δ
 N1 N2
 I1 I2
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/
trajni magnet
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 9. maj 2005, rešitve
1. Magnetno polje določajo tokovni polpremici in polkrožni zavoj. V točki T sta vektorja gostote
magnetna pretoka spodnje tokovne polpremice in tokovnega polkrožnega zavoja usmerjena iz lista (v
smeri osi Z), vektor gostote magnetna pretoka zgornje tokovne polpremice pa je usmerjen v list; torej:
 1 µ0I 1 µ0I 1 µ0I µ0I
Bz (T)= ⋅ + ⋅ − ⋅ = ≅15,7 µT.
 2 2πa 2 2a 2 2πa 4a
2. Tračni vodnik razdelimo na diferencialno ozke trakove širine dx. Magnetna sila na desni tokovodnik
na dolžini l = 10 m zaradi toka dI = (I / a)dx v diferencialno ozkem traku skozi točko T(x, 0) je
odbojna:
 2
 µ0dI µ0I ldx
dFmx = Il= .
 2π(a+b−x) 2πa (a+b−x)
Rezultančno silo dá integral:
 a 2 2 a 2
 µ0I l dx µ0I l dx µ0I l a+b
Fmx = dFmx = = = ⋅ln ≅1,53 mN.
 ∫ ∫ ∫
 02πa (a+b−x) 2πa 0(a+b−x) 2πa b
3. Magnetni pretok med osema simetričnega dvovoda je enak dvakratniku pretoka magnetnega polja
levega tokovodnika med njegovima osema. Gostoto magnetnega pretoka polja levega tokovodnika v
točki T(x, 0) na osi X med njegovo osjo in osjo desnega dobimo z uporabo Ampèrovega zakona:
 
 0 , 0≤ x≤b
 
 2
  µ0I  b 
By( x)= 2 2 x−  , b< x≤c
 2π(c −b ) x
   
 
 µ0I
 , c< x≤a+2c.
 2πx
Iskan pretok na dolžinsko enoto dobimo z integracijo:
 c 2 a+2c 2 2
φ µ0I  b  µ0I µ0I c −b 2 c µ0I a+2c
 =2 x− dx+2 dx= −b ln + ln =
 2 2   2 2  
 ∫ ∫
l b2π(c −b ) x c 2πx π(c −b ) 2 b π c
    
 2
µ0I1 b c a+2c
  − 2 2 ln +ln ≅4,46 µWb/m.
π 2 c −b b c
  
4. Gostota magnetnega pretoka B je v vseh delih jedra in reži enaka. Vzdolž jedra in reže
zapišemozakon vrtinčnosti magnetne poljske jakosti:
  B  B B B  2l2 
 ⋅dl=l1 −M +2l2 +δ =0 ⇒ M = l1+ +δ ≅170 kA/m.
v∫H  
 µ0 120µ0 µ0 l1µ0 120 
  
5. Magnetni strukturi priredimo magnetno vezje. Magnetna upornost zračnih
 φ1 φ2
rež je Rm = δ/ (µ0A). Zapišemo spojiščno enačbo in izrazimo prva dva pretoka
s tretjim pretokom, magnetnima napetostma in upornostma: Rm Rm Rm
 Θ1 − Rmφ3 Θ2 − Rmφ3 Θ1 + Θ2 Θ1 + Θ2
φ3 =φ1 +φ2 = + ⇒ φ3 = = µ0A= B3 A ⇒
 R R 3R 3δ φ3
 m m m + +
 _ _
 θ1 θ2
 Θ1 + Θ2
B3 =µ0 ≅0,25 T.
 3δ
