## p1
OSNOVE ELEKTROTEHNIKE II
 Drugi kolokvij, 25.5.2001
 B
 *
1. V homogenem magnetnem polju B* = ez0.4T se
 x
 l=0.1 m
 enakomerno vrti po sliki oblikovan in uležajen y
 z
 električno prevoden vodnik. Krožna frekvenca
 -1 a=0.05 m ω
 vrtenja je ω=120 s . Določite obliko in velikost
 inducirane napetosti, ki jo bo prikazal po sliki
 priključen osciloskop!
 OSC
 u [ V ]
2. Izračunajte poprečno in efektivno 2
 vrednost periodičnega signala
 napetosti po sliki! 0
 T/4 T/2 T= 0.02 s t [ s ]
 -2
 R
 C
3. Narišite kazalčni diagram napetosti in tokov pri
 ω〈ω0 ter določite enačbo za izračun resonančne
 L
 frekvence! u(t)
 XL 1=5Ω
 a
4. Določite vhodno impedancoZabvezja na sliki med
 k= 0.4
 sponkama a in b! XL 2=4Ω
 b
 R = 6Ω
 R =10Ω
 A
 XC =10Ω
5. Trifazno nesimetrično breme v vezavi zvezda je
 B
 priključeno na simetrično trifazno napetost
 400 230 V . Določite delovno moč, ki se troši XL =10Ω
 3× ef
 C
 na bremenu ter tok I0!
 I0
 0
## p2
OSNOVE ELEKTROTEHNIKE II
 Rešitve drugega kolokvija, 25.5.2001
1.
 * * *
Ui = l ⋅ v × B
 ( )
 *
 *
 l =−eyl
 * * *
 v =exv=exωacos(ωt)
 * *
 B = ezB
 * * *
Ui = −eyl ⋅(ezB ×exωrcos(ωt))= lBωacos(ωt)= 0.24cos(ωt) V
2.
 T
 1 
U pop=  u ( t)dt
 ∫
 T
 0 
 T
 1 
 2
U ef=  u ( t)dt T /2 3T /4 T
 ∫ 1 4 
 T 0
   U tdt 2 dt 0dt 0 V
 pop=  + (− ) =
 ∫ ∫ ∫
 T 0 T T/2 3T /4
 4 T  
u t = t ⇒ 0 ≤ t≤
 ( ) 2
 T /2 3T /4 T
 T 2  
 1 4  2 2 5
 U ef=  t dt + (− 2) dt 0 dt = V
 T 3T ∫ ∫ ∫
u 2 ⇒ t T  T   3
 ( t) = − ≤ ≤  0 T /2 3T /4 
 2 4
 3T
u t = 0 ⇒ ≤ t ≤ T
 ( )
 4
 č
3.
 U
 R jX RL
 ⋅ L IR
Z = − jXC
 R+ jXL
 2 2 2
Im{Z}=0, R XL − XCR − XCXL =0
 2
 1 R
 U
f = C I L
 0 2 2
 2π RCL−L
 IRL
 U
4. XL 1=5Ω
U = I1(R+ jX1 + jX2)−2jXMI1 − jX2I2 + jXMI2 a
 k= 0.4 X =4Ω
 U
0 = jX2 I 2 + jX M I1 − jX2 I1 I 1 I2
 U
 b
Z = = 6+ j4.2 Ω
 I1
5. Delovna moč se troši le na uporu R in znaša:
 U 230(1+ j0)
I a = = = 23A
 R 10
 ∗
S =U⋅I = P+ jQ =230(1+ j0)⋅23=5290 + j0 VAP=5290W
 230(1+ j0) 230(−0.5− j0.866) 230(−0.5+ j0.866)
I0 = Ia + Ib + Ic = + + =63 A
 10 − j10 j10
