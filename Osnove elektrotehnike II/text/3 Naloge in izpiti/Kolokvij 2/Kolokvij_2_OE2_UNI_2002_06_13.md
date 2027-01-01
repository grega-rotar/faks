## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 13. 06.2002
 i A i B
1. V dvovodu A se tok časovno spreminja po podanem
 diagramu. Določite efektivno vrednost napetosti, ki se
 a d a
 inducira v dvovodu (tokovni zanki) B! Vsi vodniki
 potekajo vzporedno in so dolgi 1 km. i [A]
 10
 Ostali podatki:
 -7 V⋅s
 a=30 cm, d =100 cm, µ0 = 4π10 .
 A⋅m
 t [µs]
 0 5 15 20 30
 R XL
2. Določite jalovo moč v vezju, če ga vzbujamo z napetostjo
 D
 u(t)=100sin(200t +70 ) V!
 Ostali podatki: R =10 Ω, XL =10 Ω, XC =5 Ω. XC R
 t=0
3. Stikalo sklenemo ob času t=0. V kolikšnem razmerju sta napetosti
 na elementih C in R2 po preteku dveh časovnih konstant polnjenja
 C
 kondenzatorja?
 R2
 Ug R1
 R XL2
4. Določite največjo delovno moč, ki jo more prejeti impedanca Z!
 Vrednosti elementov vezja so:
 U =100 V, X =10 Ω, X =10 Ω, X =5 Ω, R =10 Ω. +
 g L1 L2 M
 XM
 XL1
 Z
 Ug
 -j5 Ω
5. Kolikšen je odčitek na idealnem voltmetru, če tripolno A
 UB
 vezje priključimo na negativen simetričen sistem
 10 Ω
 napetosti 3x400/230 Vef?
 UA B
 j10 Ω
 UC
 C V
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 13.06.2002, rešitve
1.
 a +d 2a +d
   
 dΦ d µ0l dr dr µ0l a+d a+d di
 ui = − = −  i ( t) −  = − ln ⋅
  
 dt dt 2π  ∫ r ∫ r  2π d 2a+d dt
    
   d a +d 
 di 6
 t[µs]: 0 < t < 5 = 2 ⋅10 A/s ⇒ ui 1 ≅ −21,89 V
 ( )
 dt
 di 6
 t[µs]: 5 < t <15 = −10 A/s ⇒ ui(2) ≅10,94 V
 dt
 −6 −6
 5⋅10 s 15 ⋅10 s
  
 1 2 2
 U =  u (t )dt + u ( t )dt ≅15,5 V
 ef −6 i(1) i(2)
  ∫ ∫ 
 15 ⋅10 s −6
 0 5 ⋅10 s
  
2.
 1 2 *
 Q=Im{S}=  U Y 
 Im 2 
  (−j5) ⋅10
 Z = R+ jXL + (−jXC) R = 10+ j10+ Ω =(12+ j6) Ω
  
  −j5 +10 
 1 1 *
 Y = = S≅(0,067-j0,033) S ⇒ Y ≅(0,067+ j0,033) S
 Z 12+ j6
 D
 D −j20
 u ( t)=100sin(200t+70 ) V ⇒ U =100 V e , U =100 V
 1 2 * 1 2 
 Q = U Y ≅ Im (100) (0,067+ j0,033) VAr ≅ Im {330+ j165} VAr =165 VAr
 Im 2  2 
3.
 t >0:
 uR2 =Ug
 duC
 Ug −uC −uR1 =Ug −uC −R1iC =Ug −uC −R1C = 0 ⇒ linearna nehomogena diferencialna enačba 1. reda:
 dt
 λt λt λt
 uC'CR1+uC =Ug ⇒ rešitev v obliki uC(t) = Ae + B vstavimo v diferencialno enačbo : Aλe CR1 + Ae + B =Ug
 t
 −
 1 τ
 Enačba bo izpolnjena za vsak t > 0, če bo λ= − in B =Ug ⇒ uC(t) = Ae +Ug, τ=CR1
 CR1
 0
 Za določitev konstante A uporabimo začetni pogoj uC(0) =uC(t < 0) = 0; uC(0) = Ae +Ug ⇒ A= −Ug
 t
  − 
 τ
 uC(t) =Ug 1−e
  
  
 −2
 u (t =2τ) Ug(1−e ) −2
 C
 = =1−e ≅ 0,865
 uR2(t =2τ) Ug
## p3
4.
 Če vezje brez impedance Z (med sponkama te impedance) ponazorimo s Theveninovim nadomestnim virom,
 je na tej impedanci maksimalna moč:
 2
 UT
 Pmax = , kjer je RT = Re{ZT}.
 8RT
 Ker sta v vezju sklopljeni tuljavi, računamo impedanco ZVH = ZT kot kvocient napetosti in toka pri
 deaktiviranem napetostnem viru, ob uporabi naslednjih enačb:
 R I2 XL2 I
 U
 ZT =
 I I1
 XM
 U =(I jXL2 +I1jXM)+(I1jXL1+I jXM)= I(jXL2 + jXM)+I1(jXL1+ jXM)
 XL1 U
 I1jXL1+I jXM = I 2R R− jX
 M
  ⇒ I1 = I
 I = I1+I2 R+ jXL1
 
 R− jXM U 45 75
 U = I(jXL2 + jXM)+I(jXL1+ jXM) ⇒ ZT = = + j Ω ⇒ Re{ZT}= RT =11,25 Ω
  
 R+ jXL1 I  4 4 
 U
 g
 U =U −U =(I jXL1−0)−(0−I jXM)= I (jXL1+ jXM)= (jXL1+ jXM)=75+ j75 ⇒
 T L1 L2 1 1 1
 R+ jXL1
 U =106,07 V R XL2
 T I2=0
 I1
 2 2 UR UL2
 UT 11250 V
 +
 Pmax = = =125 W
 8RT 8 ⋅11,25 Ω XL1 UL1 XM
 Ug UT
5.
 UA =230 V
 D  1 3 
 j120
 UB =U Ae =230− + j  V
  
 2 2
  
 D  
 −j120 1 3
 UC =U Ae =230− − j  V
  
 2 2
  
 UV=UR−UBC
 −UAB 200(− 3+ j
 U = I BR = R = )10 V = (−356,8+ j21,6) V
 R
 ZAB 10− j5
  1 3 1 3
 UBC =UB −UC =230− + j + + j  V = j230 3 V ≅ 400j V
  
 2 2 2 2
  
 U =U −U = (−356,8+ j21,6− j400) V = (−356,8− j378,4) V
 V R BC
 2 2
 UVef =UV = ( −356,8) + ( −378,4) V ≅ 520 V
