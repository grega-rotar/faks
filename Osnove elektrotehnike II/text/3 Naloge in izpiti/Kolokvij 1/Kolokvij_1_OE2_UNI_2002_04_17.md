## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 1. kolokvij , 17.4.2002
 −19
1. Elektron z elektrino Q =−1.6⋅10 As, maso
 −31 6
 m =9.1⋅10 kg in hitrostjo v = 6 ⋅10 m/s vstopi v območje
 homogenega magnetnega polja širine l= 2 cm na višini
 K
 h 0.5 cm. Vektor B ima le z komponento. Določite njeno
 1 =
 K K K
 velikost B ter predznak ( +1z ali −1z), da bo delec iz območja
 magnetnega polja izstopil na višini h 1 cm!
 2 =
2. Določite gostoto magnetnega pretoka v točki T, ki je za razdaljo 2
 cm oddaljena od spojišča! (I1=1A, I2=0.2A, α=300)
 I2
 I1
 α
 T
 α
 I3
3. Določite mesto točke T(x0,0) na osi x tako, da bo magnetni pretok
 vzdolž polnega vodnika od središča do roba enak pretoku od roba
 vodnika do točke T! (polmer vodnika je R=1cm)
 I T(x ,0)
 0
 Φ Φ
 K
4. V prostoru z<0 je feromagnetik z µ1 =1000µ0in B1 = ( −0.1,0.2,0.5)T . Določite vektor gostote
 magnetnega pretoka v prostoru z>0, permeabilnosti µ2 = 4000µ0, če je na meji med feromagnetikoma
 JK
 −3
 tokovna G = (0.1, −0.5,0) ⋅10 /µ0 A/m .
 B
 1T
5. Kolikšna naj bo debelina zračne reže, da bo
 gostota magnetnega pretoka v njej enaka 0,4T?
 (I=1A, N1=400,N2=600, A=1cm2, a=2cm, a>>δ)
 H
 2000 A/m
## p2
OSNOVE ELEKTROTEHNIKE II
 1. kolokvij, 17.4.2002, rešitve
1.
 2
 K mv a
   2
B = R= +c
  
 Q R 2 R
 2 2 a l c
a = (∆h) +l c = tanα⋅ tanα l
 h2
 2 = ∆h R
 K K
 −4
∆h = h2 −h1 B ≅1z 8,03 ⋅10 T, a
 K α
z komponenta vektorja B ima pozitiven predznak!
 h1
ali pa tudi:
 2 2 2
(R−(h2 −h1)) +l = R ⇒ R=4.25cm
 mv
B= ........
 QR
2. Seštejemo (odštejemo) prispevka tokovnih daljic I2 in I3:
 a je razdalja od tokovne daljice pravokotno na točko T
 0
a=2cm ⋅sin(30 )=1cm
I3 = I1−I2 =0.8A
JK JK JK K µ
 0
B = B2 +B3 =1z (I3(cos(α)−cos(π))−I2(cos(α)−cos(π)))
 4πa
 −7 Vs
 4π⋅10
JK K K
 Am
B =1z ((0.8A−0.2A) ⋅1.86) =1z11.16 µT
 −2
 4π⋅10 m
3. Zapišemo gostoto magnetnega pretoka na pozitivni x osi in izenačimo fluksa:
JK K µ
 0I
Bznotraj ,x = −1y r, {y = z = 0,0 < x < R}
 2
 2πR
JK K
 µ0I
Bzunaj ,x = −1y , {y = z = 0, x > R}
 2πr
 JK JJK JK JJK
Φznotraj = Φzunaj ⇒ Bznotraj ,x ⋅dA = Bzunaj ,x ⋅dA
 ∫ ∫
JJK K
dA= −1ydr ⋅l
 R rT
 µ0I µ0I
l rdr =l dr
 2
 ∫ ∫
 2πR 2πr
 0 R
 2
 1 R rT 12
 =ln ⇒rT = R ⋅e =1.65cm
 2
R 2 R
## p3
4. Zapišemo mejne pogoje za normalno in tangencialni komponenti:
B = B ⇒ B = B = 0.5T
 n2 n1 z2 z1
K JJK JJK JK
1n×(H1−H2)=G
 JK
JJK B1 1
H1 = = (−0.1,0.2,0.5 )T
 µ1 1000µ0
JJK K K
H2 =(H2x,H2y,H2z), 1n = −1z
 1x 1y 1z
 0.1 0.5 −3
 0 0 −1 =( ,− ,0) ⋅10
 µ0 µ0
 −0.1 0.2 0.5
 −H2x −H2y −H2z
1000µ0 1000µ0 1000µ0
 −4 −4 −4
 0.2 10 10 10
H2y = − = ⇒ B2y =4000µ0 =0.4T
 1000µ0 µ0 µ0 µ0
 −4 −4 −4
 −0.1 5 ⋅10 6 ⋅10 6 ⋅10
H2x = − = − ⇒ B2x = −4000µ0 = −2.4T
 1000µ0 µ0 µ0 µ0
JK
B2 = ( −2.4,0.4,0.5)T
5. Ker ima magnetni material linearno magnetilno krivuljo lahko uporabljamo enačbe za linearna magnetna
 vezja. Narišemo magnetno vezje ter določimo Theveninovo nadomestno vezje med sponkama magnetne
 upornosti zračne reže, iz znane gostote polja v reži pa določimo potreben fluks v reži. Iz teh izračunov
 nastavimo enačbo za izračun magnetne upornosti zračne reže in nato debeline zračne reže:
 7a 3a B 1T
Rm1 = ,Rm2 = ,µ= =
 µA µA H 2000A/m Rm1 Rm2
 Rm1
 a a
RmTh = Rm1 Rm2 +Rm1 = (3 7+7)=9.1 +
 µA µA
 N1I
 Rδ
 N2I
 I (N +N ) +
 1 2
UmTh = Rm2 −IN2 =0.3 I (N1 +N2)−IN2 =0.1I (3N1 −7N2)
 Rm1+Rm2
 −4 UmTh U
 mTh
Φ = B ⋅A=0.4 ⋅10 Vs= ⇒ Rδ = −RmTh
 RmTh +Rδ B ⋅A
 δ 0.1I 3N −7N a
 1 2
Rδ = = −9.1
 µ0A B ⋅A µA
 I 3N1−7N2 µ0A aµ0A I 3N1−7N2 µ0 aµ0
δ= −9.1 = −9.1
 10B ⋅A µA 10B µ
 3 1200 − 4200 −2  −7
δ= −9.1 ⋅2 ⋅10 ⋅2000 4π10 m=2.37 mm
  
  10 ⋅0.4 
