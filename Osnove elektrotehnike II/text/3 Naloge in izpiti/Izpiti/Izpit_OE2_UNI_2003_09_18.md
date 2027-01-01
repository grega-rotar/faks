## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 18.9.2003
 y
1. Določite izraz za vektor gostote magnetnega pretoka
 lomljenega vodnika s tokom I v točki T!
 T
 a a x
 I
 V
 -1
2. Ob ravnem tokovodniku s tokom i (t)=150cos(5000 s t) A je
 C
 pravokotna zanka z zaporedno vezanim upornikom upornosti R = 100 Ω
 in kondenzatorjem kapacitivnosti C = 2 µF. Koliko kaže voltmeter
 vezan na kondenzator, če je zanemarljiva inducirana napetost v
 I
 R
 priključnih vodnikih voltmetra in je pojav samoindukcije zanemarljiv? b
 (a = c = 4 cm, b = 20 cm)
 c a
 3. Določite potrebno debelino zračne reže, da bo v njej
 gostota magnetnega pretoka enaka 0,2 T! I = 5 A, N =
 400, a = 2 cm, A = 1 cm2, µ =100?
 r
 R
 4. Določite kapacitivnost C2 tako, da bo jalova moč v
 vezju enaka nič!
 +
 (U = 60V ,R =10Ω, X =10Ω, XL1 XC2
 g ef M Ug1 ~
 XM
 XC1
 XL1 = XL2 =20Ω,XC1 =10Ω, f =10kHz)
 XL2
 t=0
 5. Določite napetost na kondenzatorju med prehodnim
 pojavom in skicirajte časovni potek moči na
 R1
 kondenzatorju! Rg
 (Ug =12V,C =6nF, R1 = Rg =1kΩ, R2 =2kΩ)
 c
 R2
 Ug =
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 18.9.2003, Rešitve
1. Lomljen vodnik razdelimo na štiri odseke. Prispevek vodoravnega tokovnega poltraka (1) v
 1 µI
 0
 točki T je enak polovici polja tokovne premice ⋅ , prispevek polovice krožne tokovne
 2 2πa
 1 µI µI  π 3π
 0 0
 zanke (2) je ⋅ , daljice (3) cos −cos in navpičnega poltraka (4)
     
 2 2a 4πa 2  4 
  
 µI  3π 
 0
 − cos −cos(π) , skupno torej
    
 4πa  4 
  
   1 µI 1 µI µI  π 3π 3π 
 0 0 0
 B (T ) =1z ⋅ ⋅ + ⋅ + cos −cos −cos +cos(π)  =
        
 2 2πa 2 2a 4πa 2  4   4  
  
        
 µI 2 2 µI
 0 0
 =1z ⋅ 1+π+0−− −− −1 =1z ⋅ 2 +π
       ( )
 4πa 2 2 4πa
      
 dΦ
2. V zanki se inducira napetost u = − , ki se razdeli na padec napetosti na uporu in
 i
 dt
 kondenzatorju. Voltmeter meri efektivno vrednost napetosti na kondenzatorju UV = UC .
 ef
 Določimo najprej inducirano napetost, jo zapišemo v obliki kompleksorja ter določimo padec
 napetosti na kondenzatorju:
 2a
 dΦ d   µI d µIb 
 0 0
 u = − = − B ⋅d A = dr ⋅b = − ln 2 ⋅cos(ωt)
 i  
 ∫ ∫
 dt dt 2πr dt 2π 
 A a
 µ0Ib 150Aµ0b
 u = ln 2⋅ω⋅sin(ωt) ⇒ U = ln 2⋅ω=15mV
 i ief
 2π 2 2π
 1
 jωC 1
 U =U ⋅ =U
 Cef ief ief
 1 ⋅1+ jωRC
 R+
 jωC
 1 1 1
 U = U = U ⋅ = U ⋅ =15mV⋅ =10,6mV
 V Cef ief ief
 2
 1+ jωRC 2
 1+(ωRC)
3. Narišemo si ustrezno ekvivalentno magnetno vezje in zapišemo sistem dveh enačb, kjer Φ1 in
 Φ2 predstavljata zančna »toka« (magnetna fluksa). Iz enačb izpeljemo magnetno upornost v
 zračni reži, kjer je Φ2 znan iz znane gostote magnetnega pretoka v jedru in nato še debelino
 reže:
## p3
IN =Φ(R +R )−Φ⋅R
 1 m1 m2 2 m2
 
0=Φ2(Rm1+Rm2+Rδ)−Φ1Rm2
 
⇒
 IN  R 
 m2
Rδ= +R −R −R
  m2  m1 m2
 Φ2 Rm1+Rm2
   
  IN 3a 3a  7a 3a
δ= µA + − − ≈1,9 mm
  0  
 0,2 T⋅A µ 3a+7a µ µ
  r r r
4. Jalova moč vezja bo enaka nič, ko bo imaginarni del impedance vezja enaka nič:
 * * 2
 Q=Im{ S}=Im U ⋅I =Im I ⋅Z ⋅I = I ⋅Im{ Z}=0. Potrebno je torej poiskati impedanco
 { } { }
 vezja, ker pa so v vezju sklopljeni elementi, je potrebno rešiti sistem enačb z upoštevanjem
 medsebojnih induktivnosti. J1 in J2 sta zančna toka znotraj levega in desnega zanke! vezja
 usmerjena v smeri urinega kazalca:
 J 1R1+(J1−J2)(jXL1+ jXM)+J1(jXL2+ jXM)+J1(−jXC1)=Ug
 J (−jX ) +(J −J )⋅ jX −J ⋅ jX =0
 2 C2 2 1 L1 1 M
 ⇒⇒⇒
   +  
 XL1 XM
 J1R1+1− (jXL1+ jXM)+ jXL2+ jXM − jXC1=Ug
 X −X
   L1 C2 
 Ug
 Z=
 J1
  20Ω+10Ω
 Im{ Z} = 1− (30Ω)+ 20Ω +10Ω -10Ω = 0
  
  20Ω - XC2 
 X =2Ω
 C2
 1
 C2 = ≈8μF
 4 −1
 2π10 s ⋅2Ω
5. Določimo napetost na kondenzatorju na začetku in na koncu prehodnega pojava (z
 upoštevanjem, da je ob preklopu napetost na kondenzatorju enaka nič, po preteku prehodnega
 pojava pa ima neskončno upornost) ter iz eksponentnega poteka uganemo rešitev:
 + R2
 uC(t = 0 ) =0V, uC(t = ∞) = g =8V
 U R +R
 g 2
 −t
 τ
 u (t)= 8 ⋅ 1−e V
 C
 ( )
 τ= R R +R ⋅C =10μs
 ( g 2 1)
 p (t)=u (t)⋅i (t)
 C C C
 −t −t
 duC(t) 1 τ τ
 iC(t)=C⋅ =C⋅8V e =4,8e mA
  
 dt τ 
 −t −t
 τ τ
 pC(t)=38,4e ⋅ 1−e mW
 ( )
