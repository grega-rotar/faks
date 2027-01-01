## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 7. 5. 2007
 16 mm
 I
 1. Tanka tračna vodnika širine a = 16 mm vodita tok I = 2A.
 Razdalja med njima je b = 4 mm. Določite vektor gostote y
 T
 magnetnega pretoka v središčni točki T med vodnikoma? 4 mm
 x
 I
 T2
 2. V dvocevnem vodniku je tok I = 10 A. Polmera vodnika in
 lukenj sta r1 =4 cm in r2 =2 cm. Izračunajte magnetni pretok skozi
 pravokotno zanko dolžine l = 5 m med točkama T1 in T2 vzdolž vodnika?
 r2
 r2
 T1
 r1
 I
 3. Ravnina x =0 je meja dveh linearnih magnetikov. Na njej je tokovna
 y
 uuv
 obloga K =(0, −30, −20) A/m. V snovi z µ1 =0,2 V ⋅s/(A ⋅m) je
 µ1 µ2
 v
 vektor gostote magnetnega pretoka B1 =(1, 0,2, 0,3) T. Določite vektor
 x < 0 x > 0
 magnetne poljske jakosti v snovi z µ 2 =0,02 V ⋅s/(A ⋅m)?
 z x
 2
 4. Trdomagnetni vložek (dolžine lm =5 mmin preseka A = 2 cm ) z dano B-H karakteristiko in
 mehkomagnetni jarm (preseka A, dolžine ls =12 cm in relativne permeabilnosti µ r =635) ter
 zračna reža dolžine δ=4 mm oblikujejo magnetni tokokrog. Kolikšna je gostota magnetnega
 pretoka v reži? (stresanje polja ob reži je zanemarljivo)
 Α
 B [T]
 1,2
 lm
 δ 0,8
 0,4
 ls
 H [kA/m] 0
 −800 −400
 5. Jedro iz transformatorske pločevine preseka 2 × 2 cm in srednje
 Α
 dolžine ls = 20 cmima zračno režo dolžine δ= 2 mmin navitje z
 Ι
 N = 100 ovoji (magnetilna krivulja je na hrbtni strani lista). V reži
 je vodnik s tokom I1 = 10 A. Določite potreben tok I skozi navitje, δ
 Ν
 da bo sila na tokovodnik v reži 0,2 N. (stresanje magnetnega polja I1
 v reži je zanemarljivo)
 ls
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 7. 5. 2007, rešitve 16 mm
 I
1. V točki T sta vertikalni komponenti gostot magnetnih
pretokov tokov enaki nič; vrednosti horizontalnih komponent sta y
 T
tam enaki; določata ju kota zveznic točke T z roboma trakov: 4mm
 x
 α1 α2
 µ0I /a µ0I
Bx (T ) = 2 (α1 −α2) = − (π−2arctan(b / a))≅ −133 µT.
 I
 2π πa
2. Tok skozi prerez dvocevnega vodnika predstavimo s tremi namišljenimi vodniki,
 T2
 2 2 2
v katerih so gostote tokov enake: J = I/ π(r1 − 2r2 ). V prvem, preseka πr1 ,je tok v
 2
list I1 = 20 A, v drugih dveh, preseka πr2 , pa sta toka iz lista, z I2 = 5 A. Magnetni
pretok toka I1 skozi pravokotnik med točkama v desno določa integral r2
 r r2
 1
 µ0 I1  µ0 I1 T1
φ1 =  2 r l dr = l,
 ∫ r1
 2πr1 4π
 0 
 I
magnetna pretoka ostalih dveh tokov v desno skozi pravokotnik pa sta negativna,
 2 2
 r1+r2 2 2
 µI  µI l r1 +r2 µI l
 0 2 0 2 0 2
φ2 = − l dr = − ln = − ln 5.
 ∫  
 r  2πr  2π r2 2π
 2
Celoten pretok skozi pravokotnik je
 µ0 I1l µ0 I 2l
φ=φ1+2φ2 = − ln 5 ≅1,95 µVs.
 4π π
 v v
3. Iz gostote polja v levem prostoru sledi: H1 =B1/µ1 =(5, 1, 1,5) A/m. Mejni pogoj vektorja jakosti,
 v v v
v v v v v v v v
en × H1 −H2 = K oz. −ex× ex(5−H2x)+ey 1−H2y +ez(1,5−H2z) =ex0−ey30−ez20, da:
 ( ) ( ( ) )
H2y = −19 A/m, H2z =31,5 A/m. Iz mejnega pogoja vektorja gostote sledi: B1x = B2xin
 v
H2x = B2x /µ2 = 50 A/m, kar da: H 2 =(50, −19, 31,5) A/m.
4. Za magnetni tokokrog zapišemo napetostno Kirchhoffovo enačbo,
 B B
H m lm +H Fe ls +Hδ =0 ⇒ H m lm + ls+ δ=0, in enačbo trajnega magneta
 µ rµ0 µ0
 H0
Hm = −H0 + B, kjer sta H 0 =800 kA/m in B0 =1,2 T. Ko enačbi združimo, dobimo:
 B0
 H 0 lm
B= ≅0,6 T.
 H0 ls δ
 lm+ +
 B0 µ rµ0 µ0
5. Da bo magnetna sila na vodnik Fm = BI1l = B⋅10 A ⋅0,02 m=0,2 N, mora biti v reži gostota
B =1 T. Enaka gostota polja je tudi v jedru; iz magnetilne krivulje sledi poljska jakost H j ≅ 200 A/m.
Napetostna enačba magnetne zanke je NI = H j ls + Hδδ= H j ls + Bδ /µ0; iz nje izračunamo tok:
 H j ls + Bδ /µ0
I = ≅16,3 A.
 N
