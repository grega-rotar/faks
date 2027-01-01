## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 5. 5. 2008
 I1
 y
1. Trije vodniki enakih medsebojnih oddaljenosti vodijo toke
 z x
 I 100A, I 50Ain I 50A. Oddaljenost med njimi je
 1 = 2 = 3 =
 I3 I2
 a =10 cm. Določite vektor sile na enoto dolžine na vodnik s tokom I1.
 a
 T2
2. Vodnik polmera r1 =0,2 cm in cevast vodnik polmerov
 a
 r2 =2 cm in r3 =1 cm tvorita dvovod s tokom I =7 A.
 r2
 Izračunajte magnetni pretok skozi pravokotno zanko r3 r1
 I
 T1
 dolžine l =20 m med točkama T1 in T2 z medsebojno
 oddaljenostjo a = 3 cm.
 I
 a a
 y
3. Ravnina x=0 je meja dveh linearnih magnetikov. V snovi z
 µ1 µ2
 µ1 =0,002 V ⋅s/(A ⋅m) je vektor gostote magnetnega pretoka
 
 x < 0 x > 0
 B1 =(400, 800, 1200) mT. V snovi z µ 2 =0,004 V ⋅s/(A ⋅m) sta
 komponenti magnetne poljske jakosti H2y =200 A/m in
 H2z =300 A/m. Določite vektor tokovne obloge na meji magnetikov.
 z x
 Α
 2
4. Trdomagnetni vložek (preseka A= 2×2cm ) z dano B-H
 lm
 y δ
 karakteristiko in mehkomagnetni jarm (preseka A, dolžine
 I F
 l 15cm in relativne permeabilnosti µ =700) ter zračna z x
 s = r
 reža dolžine δ=3mmoblikujejo magnetni tokokrog. V
 ls
 B [T]
 reži je vodnik s tokom I =10 A. Na njega deluje sila
 1.2
 −
 Fx =10 2 N. Določite dolžino lm trdomagnetnega vložka?
 0.8
 (stresanje polja ob reži zanemarimo)
 0.4
 H [kA/m] 800 400 0
5. Tristeberno jedro iz feromagnetne pločevine preseka
 lj
 2 cm×2 cm, srednje dolžine stebra ls =6 cm in srednje
 dolžine jarma l =10 cm ima na levem in desnem stebru I I
 j
 navitji z N =100ovoji in tokom I =3 A. Relativna N
 N
 permeabilnost feromagnetika je 1000. Določite gostoto Aj
 magnetnega pretoka v srednjem stebru. ls
 Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
1. kolokvij, 5. 5. 2008, rešitve
1. Vodnik s tokom I1 se nahaja v magnetnem polju spodnjih vodnikov:
    
  µ0I2   µ0I2
B = −ex2 cos30 °, I2= I3, dF = Idl ×B, dF = I1 dl(−ez) × (−ex) cos30°,
 π
 2πa a
 
dF  µ0 I1 I2 
 =ey cos30° ≅ ey0,0173 N/m.
 π
dl a
2. Tok v cevastem vodniku razstavimo na dva toka enakih gostot in nasprotnih smeri.
 I 2 I 2
 π π
I3 =JA3 = r3 ≅2,33 A, I2 = JA2 = r2 ≅9,33 A.
 2 2 2 2
 π π
 r2 −r3 r2−r3
 ( ) ( )
Magnetni pretok med točkama T1 in T2 zaradi polja vseh treh tokov je:
 2 2
 µI l (a+r3) +a µI l 2a µIl 2a
 0 3 0 2 0 −7
 Φ = ln − ln + ln ≅ −11,5 ⋅10 Vs.
 2π a+r3 2π a 2π a
3. Magnetno poljsko jakost v levem materialu določimo iz gostote magnetnega pretoka
   
 ⇒ ⇒
B1 =(0,4, 0,8, 1,2) T B=µH H1 =(200, 400, 600) A/m.
 Bx2
 ⇒
V desnem magnetiku je Bx2 = Bx1 =0,4 T Hx2 = =100 A/m, zato je poljska jakost tam
 µ2

H 2 =(100, 200, 300) A/m. Vektor tokovne obloge na meji dveh magnetikov je:
     
en× H1 −H2 = K, en = −ex , en ×(100, 200, 300)= K,
 ( )
   
 ex ey ez
  
K = −1 0 0 =ey300−ez200 A/m.
 100 200 300
     
4. Iz dane sile na vodnik v zračni reži določimo gostoto magnetnega pretoka v njej: F =Il ×B, l ⊥ B,
 F
B = = 0.05T , B0 = Bj = Bm . Iz karakteristike magneta
 0
 Il
 ⇒
odčitamoB = 0.05T H = −766666A/m. S pomočjo Amperovega
 m m
zakona, H m lm + H j lj+H 0δ= 0, izrazimo iskano dolžino magneta:
 Bj B
 0
 − lj− δ
 −Hjlj − H0δ µµ µ
 r 0 0
lm = = ≅ 0,167mm.
 Hm Hm
5. Gostoto magnetnega pretoka v srednjem stebru določimo s pomočjo
nadomestnega vezja. ΦL ΦD
 RL RD
 l +l RS
 1 s j A ⋅m/(V ⋅s) 0,06 m + 0,1 m
RL =RD = = ≅318310 A/(V ⋅s)
 −7 2
 µ Aj 1000 ⋅4π ⋅10 0,0004 m I1N1 I1N1
 ΦS
 1 ls A ⋅m/(V ⋅s) 0,06 m
RS = = ≅119366 A/(V ⋅s)
 −7 2
 µAj 1000 ⋅4π ⋅10 0,0004 m
 2I1N1 −4
 ⇒
RL⋅ΦL +RS⋅ΦL −I1N1+RS⋅ΦD =0, ΦL =ΦD,ΦS =ΦL +ΦD ΦS = ≅1,07⋅10 Vs
 (RL+2RS)
 −3
 ΦS 1,07⋅10 V⋅s
BS = = ≅ 2.69T
 2
 Aj 0,0004m
 Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/.
