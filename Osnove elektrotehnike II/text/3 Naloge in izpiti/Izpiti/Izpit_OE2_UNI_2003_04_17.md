## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 izpit, 17. 4. 2003
3. Izračunajte magnetni pretok skozi označen prerez
 I
 v levem vodniku na dolžini l=10 m, če je polmer I
 Φ
 levega vodnika R1 = 2 cm, desnega R2 = 1,5 cm,
 razdalja med vodnikoma d = 5 cm ter tok v
 vodnikih I = 10 A! R2
 R1
 d
2. Na feromagnetnem jedru prereza 8 cm2 in srednje dolžine
 gostotnice 0,3 m je navitje z N = 30 ovoji. Magnetilno krivuljo
 opisuje izraz B = kH, k = 10−3 Vs/Am. Polnilni faktor železa je
 l s
 0,95. Skozi navitje teče tok i = I0 (1 + sin ωt), I0 = 2 A, ω= 2
 kHz. Kolikšna je največja napetost med sponkama navitja, če
 zanemarimo električno upornost navitja?
 i N
3. Pri napetosti u(t) = 70 sin (106 s−1t + π/3) V teče v pasivno linearno dvopolno vezje tok
 i(t) = 0,2 sin (106 s−1t + π/6) A. Določite elemente nadomestnega dvopola v vzporedni vezavi
 in delovno moč v vezju!
 I1 R=10Ω
 I2
 A
4. Koliko kaže (idealni) ampermeter!
 XL1=25Ω
 =10V
 Ug
 ~ XM=5Ω
 XC=5Ω
 XL2=15Ω
 t=0
 5. Ob času t = 0 vklopimo stikalo. Določite in skicirajte
 časovni potek toka skozi upor Rg med prehodnim R1
 Rg
 pojavom!
 Ug = 12 V, Rg = 1 kΩ, L = 2 mH, R1 = R2 = 0.5 kΩ.
 R2
 = L
 Ug
## p2
Rezultati izpita iz OE2 (UNI), 17. 4. 2003
1. Izberemo koordinatni sistem (glej sliko) in s pomočjo Amperovega y
 zakona zapišemo posebej gostoti magnetnega pretoka zaradi levega
 vodnika (Bl) in desnega vodnika (Bd) na prerezu, kjer računamo
 x
 pretok. r označuje razdaljo od središča vsakega vodnika posebej.
 z
 µ0I 2
 Bd ⋅2πr =µ0I
 Bl ⋅2πr = µ0J ⋅ A = ⋅πr
 2
 πR1
 µ0I
 Bd =
 µ0I
 2πr
 Bl = ⋅r
 2
 2πR1 JK K K
 µ0I
 Bd = −1y ⋅B = −1y ⋅
 d
JK K K µI
 0 2πr
 Bl = −1y ⋅B = −1y ⋅ ⋅r
 l 2
 2πR JK JK l R1+R2+d K µI K
 1  0 
 Φd = Bd ⋅d A = −1y ⋅ −1ydr ⋅dz
 ∫ ∫0∫R+d   ( )
 2 2 r
 JK JK l R1 K µI  K A  π 
 0
Φ = Bl ⋅d A = −1y r ⋅ −1ydr ⋅dz
 l  2  ( )
 ∫ ∫0∫0
 2πR1 µI R +R +d
 A   0 1 2
 Φd = ⋅ln ⋅l
 2  
 µI R µI ⋅l 2π R2 +d
 0 1 0  
Φ= ⋅ ⋅l =
 l 2
 2πR1 2 4π  
 µ0Il 1 R +R +d
 1 2
 Φ=Φl +Φd =  + ln 
  
  
 2π 2 R2+d
   
 −7 Vs
 4π10 ⋅ ⋅
 10 A 10 m 1 2 +1,5+5
 Am
 Φ= +ln =15,4 µVs
   
 2π 2  1,5+5 
  
2. Zapišemo izraz za inducirano napetost, fluks ter amperov zakon v jedru. Združimo izraze in
 odvajamo tok po času, da dobimo maksimalno inducirano napetost:
 dΦ(t)
 ui (t) = −N
 dt
 Φ(t)=0,95⋅B (t)⋅A=0,95⋅kH (t)⋅A
 i (t)⋅N = H (t)⋅ls
 i (t)⋅N
 Φ(t)=0,95⋅k ⋅A⋅
 ls
 2 2
 0,95N kA di (t) 0,95N kA
 ui (t) = − ⋅ = − ⋅Ioωcos(ωt)
 ls dt ls
 2 −3 Vs −4 2
 2 0,95 ⋅30 ⋅10 ⋅8 ⋅10 m
 0,95N kA 3 -1
 Am
 Umax = ⋅Ioω= ⋅2A ⋅2 ⋅10 s =9,12V
 ls 0,3m
3. Zapišemo tok in napetost v kompleksni obliki ter izračunamo moč in admitanco vezja. Iz
 predznaka kompleksnega člena admitance razberemo reaktivni element vzporedne vezave.
 (Ker smo pri pretvorbi v kompleksorje ohranili maksimalne vrednosti toka in napetosti,
 moramo to upoštevati pri izrazu za moč!)
## p3
π π
 −j +j
 2 3
 U=70e V
 π π
 −j +j
 2 6
 I =0,2e A
 π π π π π
 −j +j j −j j
 1 *  π π
 2 3 2 6 6
 S = U ⋅I = 1 70e V ⋅0,2e A=7e VA = 7 cos + jsin VA  (6,06+ j3,5)VA
     
 2 2  6 6
 P = Re{ S} = 6,06 W
 π π
 −j j
 π
 2 6 −j
 I 0,2e e A
 6
 Y = = = 2,86e mS  (2,48 - j1,43)mS
 π π
 U −j j
 2 3
 70e e V
 1
 1
 R= = 400Ω
 G
 2,48mS
 1 1
 − = −1,43mS⇒ L =  0,7mH
 6 -1
 ωL 10 s ⋅1,43mS
4. Zapišemo sistem enačb z upoštevanjem medsebojnih induktivnosti. Ampermeter meri
 efektivno vrednost toka!
 10V= I1⋅(10+ j25+ j15)Ω−I2⋅ j25Ω+(I1−I2)⋅ j5Ω+I1⋅ j5Ω
 
 0V= I2⋅( j25− j5)Ω−I1⋅ j25Ω−I1⋅ j5Ω
 
 3
 Iz druge enačbe sledi I2 = I1 , zato:
 2
 3 I1 R=10Ω
 I2
 10V=I1⋅(10+ j50)Ω− I1⋅ j30Ω A
 2
 XL1=25Ω
 10
 Ug=10V
 I1 = A , I1 =0,89A
 ~ X=5Ω
 10+j5 M
 1
 XC=5Ω
 IA = I1 0,63A
 2
 XL2=15Ω
5. Določimo tok skozi upor tik po vklopu (iRg(t=0+)) ter po koncu prehodnega pojava
 (iRg(t=∞)). Časovna konstanta je τ= , kjer je RTh Theveninova nadomestna upornost
 L RTh
 gledano s strani tuljave: RTh = Rg R2 +R1 =(1 0,5+0,5) kΩ =0,833kΩ.
 L 2mH
 τ= = = 2,4µs
 RTh 0,833kΩ
 + Ug 12V
 i (mA)
 iRg(t=0 )= = =8mA
 Rg +R2 1,5kΩ
 Ug 12V
 iRg(t = ∞) = = =9,6mA
 8,0
 Rg +R1 R2 1,25kΩ
 −t/τ −t/ 0
 i (t)= 8+(9,6−8) ⋅ 1−e mA= 8 +1,6 ⋅ 1−e mA
 Rg ( ) ( ) 2 4 t[µs]
    2,4µs  6
