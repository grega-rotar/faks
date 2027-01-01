## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 12. 6. 2003
 y
1. Izračunajte inducirano napetost v kvadratni tuljavici s 100 ovoji in
 stranico a =1 cm, ki se nahaja v izmeničnem magnetnem polju
 3 −1
 gostote By = B0sin(πz / a)cos(ωt); B0 =0,1 T, ω=10 s . B
 z
2. Izračunajte medsebojno induktivnost navitij na
 ∆1 ∆3 ∆2
 I1
 železnem jedru! Upornost železa zanemarite!
 I2
 ∆1 =0,1 mm, ∆2 =0,3 mm, ∆3 =0,2 mm, N1 =2000,
 N1 N2
 −7 2
 N2 =3000, µ0 =4π.10 Vs/Am, S=10 cm .
 S
 R
 i1
 t=0
3. Izrazite čas t ob katerem upade tok i na četrtino i2 i4
 1, 4
 svoje začetne vrednosti! i3
 R R
 L
 U
 150 V, 100 Hz
 L=25/π mH
4. Izračunajte povprečno moč na uporniku z upornostjo 10 Ω!
 200 V, 200 Hz R=10 Ω
 L
 1
5. Trifazno breme priključimo na negativen
 U2
 simetričen sistem faznih napetosti
 3×230aV. Kolikšen tok izmeri A-meter? U1 R
 2
 R= XL = XC =0,5 kΩ.
 C
 U3 3
 0 A
Rešitve bodo objavljene na http://torina.fe.uni-lj.si/oe
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 12.06.2003
Rešitve
1.
 JK JK K K
 dΦ d K K πz K K
u = −N = −N B ⋅d A , kjer je B = e B = e B cos(ωt) in dA = e ydAy = e ya ⋅dz :
 i y y y 0 sin 
 ∫
 dt dt  a 
 a a
   
 d  π   d a π 
ui = −N B0 cos(ωt )a sin z dz = −N B0 cos(ωt )a− cos z  =
      
 ∫  
 dt a  dt  π a  
  0  0
   
 2 2 2 2
 d  2a  2a d(cos(ωt)) 2a 2a
= −N B0cos(ωt) = −NB0 = −NB0 (−sin(ω t)ω)= NB0ω sin(ωt)
  
 dt π π dt π π
  
ui ≅ 0.64sin(ωt) V
2.
 N1Φ12
 M = , kjer je Φ12 pretok skozi navitje N1 zaradi toka v navitju N2. V modelnem magnetnem
 12
 I2
vezju je fluks Φ12 označen kot Φ1, to pa je tudi edini podatek, ki ni podan in ga moramo izračunati (z
analizo modelnega vezja):
 Φ1 =Φ2 −Φ3
 R∆1 R∆3 R∆2
 R∆1 Φ1  ∆1 ∆3 
 R = , R = = 2R
 Φ1R∆1 =Φ3R∆3 ⇒ Φ3 =Φ1 = ; ∆1 ∆3 ∆1
  
 N 2I2 R∆3 2  µ0S µ0S 
 N 2I2−Φ3R∆3 N 2I2 Φ32R∆1
 N I =ΦR +ΦR ⇒ Φ= = −
 2 2 2 ∆2 3 ∆3 2
 R∆2 R∆2 3R∆1
 N 2I2 2Φ3 Φ1 N 2I2 Φ1 Φ1 N 2I2 Φ1 Φ1 6 N 2I2
Φ=Φ −Φ = − − = − − = − − ⇒ Φ= ⋅
 1 2 3 1
 R∆2 3 2 R∆2 3 2 R∆2 3 2 11 R∆2
 N1Φ1 N1 6 N 2I2
M12 = = ⋅ ⋅ ≅13.7 H
 I2 I2 11 R∆2
3.
 I1 U
Začetna vrednost (pred vklopom stikala) toka i4 : i4 = I4 = = .
 2 3R
 di3 L di
Opišemo vezje in pogledamo, kje nastopa tok i : i R = L ⇒ i = 3 ; poskusimo zapisati tok
 4 4 4
 dt R dt
 z uporabo Theveninovega teorema (vejo s tuljavo iz vezja izvzamemo in preostanek vezja
i3
nadomestimo s Theveninovim nadomestnim virom). Rezultat je vezje z zaporedno vezanimi:
Theveninovim virom UT, Theveninovo upornostjo RT ter tuljavo.
 R U
RT = , UT =
 3 3
## p3
U di3
Zapišemo zančno enačbo: = R i + , ki je hkrati tudi diferencialna enačba za tok i3 :
 3
 3 3 L dt
di R U λt
 3
 + i = , rešimo pa jo z nastavkom: i3 (t)= Ae +B. Z vstavitvijo nastavka v diferencialno
 3
dt 3L 3L
enačbo ter uporabo začetnega pogoja izračunamo manjkajoče konstante:
 R U
λ= − , B =
 3L R
 + 0 U
zač. pogoj ⇒ A: i3 t =0 =0= Ae +B ⇒ A= −B = −
 ( )
 R
  − R t 
 U
 3L
Zapišemo izraz za tok i3: i3 (t)= 1−e in ga vstavimo v enačbo za tok i4:
  
 R
  
 R R
 L di L U − t U − t
 3 3L 3L
i4 = = e = e .
 R dt R 3L 3R
 R
 1 U U − 1 L
 3Lt
 i (t = t ) = = e ⇒ t1 = 3 ln 4
Uporabimo še pogoj iz naloge: 4 1
 4 3R 3R R
4.
Vira sta nekoherentna, zato uporabimo teorem o superpoziciji moči:
P=P1+P2
 2
 2 2
  
 1 2 1 U  1 U 1  150 V 
 1  1 
P1 = RI1 = R = R = 10 Ω =900 W
    
  2 2 
 2 2 Z1 2 2 5 5 Ω
   R + ωL
 ( 1 )
  
 2
 2 2
  
 1 2 1 U2  1 U2 1  200 V 
  
P2 = RI2 = R = R = 10 Ω =1000 W
   2  
 2 2 Z 2  2  2
 2 10 2 Ω
   R +(ωL)
 2
  
P =1900 W
5.
Ker je A-meter idealen, velja: ZA =0 Ω ⇒ VZV =U0 =0 V
 D D
 j120 −j120
 U U U U f U f e U f e
 1 2 3
IA =I0 =I1+I2+I3 = + + = + + =
 Z1 Z2 Z3 jωL R 1 jωC
     
 1 3 1 3
  − + j − − j 
  
 1 2 2 2 2
      −3
=U f + + S =U f 3 −1 + j 3 −3 ⋅10 S
   (( ) ( ))
 1 3 1 3 1 3
  j ⋅10 ⋅10 ⋅10 
  2 2 j2 
  
 2 2
 −3
IA,ef = 230 ⋅10 ⋅ 3 −1 + 3 −3 A ≅ 0.337 A
 ( ) ( )
