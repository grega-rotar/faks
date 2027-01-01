## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 27.6.2000
1. Trije vodniki so razmeščeni v oglišča trikotnika na sliki. Določite
 magnetno silo na zgornji vodnik na dolžini vodnika l=1km! (a=1cm,
 b=2cm, I=1A)
 N
2. Kolikšen tok meri amperemeter, ki je priključen znotraj zanke s 100 ovoji
 upornosti 0,05 Ω/ovoj, če ob njej leži tokovodnik s tokom
 i
 i(t)/A=10.cos(200s-1.t)! (a=b=1cm, c=3 cm)
 c
 a b
3. Skicirajte tirnico impedance vezja na sliki, če se kapacitivnost L2
 kondenzatorja C spreminja v mejah od 0 do 100 µF! (L1=5mH,
 L2=10mH, R=10Ω, ω=103 s-1)
 L1 R
 C
 R1
4. Določite trikotnik moči dvopolnega pasivnega vezja na sliki, če je moč
 na uporu R2 enaka 8W! (XL = 1Ω, XC = 3Ω, R1= 1Ω, R2= 2 Ω)
 L
 C
 R2
 R1 R2
5. Kondenzator začnemo polniti pri času t=0s in ga polnimo 2ms.
 Takoj zatem preklopimo v položaj 2. V kolikem času po
 prekolopu v položaj 2 napetost na kondenzatorju pade na 10% Ug
 napetosti generatorja? (R1=1kΩ, R2=5kΩ, C=1µF)
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 27.6.2000, Rešitve
 1
 G =0,1S ; − jBL = −j = −j0,2S
1. Potrebno je upoštevati dvakratno projekcijo vektorja sile enega od 1
 ωL1
spodnjih vodnikov na y os:
 jBC = jωC =0,1S ; jXL = jωL2 =10Ω
 2
 2
 2 a
 b − 
! l I I /2 ! 2
 µ0 ⋅ ⋅  
F =2 cos(α)⋅1y kjer je cos(α)=
 2πb b
 2
 2 a
 b − 
! l I I /2 2 ! !
 µ0 ⋅ ⋅  
F =2 ⋅ 1y ≅9,68⋅1y mN 4. Iz moči na uporu R2 izračunamo tok in nato napetost na sponkah
 2πb b
 ter določimo admitanco vezja in kompleksor moči:
 * 2 *
 S =U .I =U .Y
2. Izračunamo fluks, ki ga tokovodnik povzroča v zanki in z
odvajanjem določimo inducirano napetost, ki postane gonilna 1 1 1 1
 Y = + = + =0,1(5+ j)S
napetost skozi ovoje. Ampermeter meri efektivno vrednost toka: R jX R jX 1 j3 2 j
 1− C 2+ L − +
 dΦ d
 2
ui = −N = −N B⋅dA
 PR = I .R2 ⇒ IR = 8 2 =2A
 dt dt ∫ 2 R2 2
 a+b
 2 2
 d µ0 ⋅i µ0⋅Im a+b d
 U =IR . ZR L =2 2 +1 = 2 5V
ui(t )= −N c⋅dr = −N c⋅ln ⋅ cos(ωt ) 2 2
 dt ∫ 2πr 2π a dt
 a  
 S =(10−2 j)VA
 µ0⋅Im a+b −4
ui(t )= N c⋅ln ⋅ω⋅sin(ω t)=Uim ⋅sin(ω t)≅ 8,32⋅10 ⋅sin(ωt) V
 2π  a 
 5. Upoštevamo dva prehodna pojava (polnenje in praznenje
 ui(t ) kondenzatorja):
izanke(t)= , R =0,05⋅100 Ω=5 Ω
 R −
 t R1C
 u c(t <2ms)=Ug(1−e )
 Uim
iA =(izanke(t ))eff = ≅117,6 µA
 2⋅R u c(t = 2ms) =Uc0 = 0,86.Ug
 −
 t R2C
 u c(t >2ms)=U c0e
3. Narišemo Y=G-j/ωL1 ter prištejemo tirnico susceptance
kondenzatorja jωC. Invertiramo tirnico in določimo meje na tirnici, −  
 T R2C Uc0
 0,1Ug =U c0e ⇒ T = R2C.ln =10,76ms
v katerih se spreminja C ter prištejemo reaktanco jωL2:  
 0,1Ug
  
