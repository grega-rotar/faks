## p1
OSNOVE ELEKTROTEHNIKE II
 IZPIT, 14. 09. 2004.
 i
1.Po vodniku v obliki narisane zanke teče tok 125 A.
 v
Kolikšna je sila dF d v točki T? (µ =µ0). 0
 l 60
 20 cm
 T
 i
2. Vzporedno z dolgim navpičnim strelovodom je v
 dolžini 3 m ploščat antenski kabel. V strelovodu je ob
 udaru strele tok s strmino čela 40 kA/µs. Kolikšna
 0.5 m
 napetost se inducira v antenskem kablu na tem delu ob
 3 m
 udaru strele?v točki T? (µ =µ0).
 i
 strelovod
 kabel
 −j20Ω 10Ω j20Ω
3. Ohmsko breme (Zb) prejema v danem vezju
 maksimalno moč. Kolikšno upornost mora k = 0.4
 imeti breme in kolikšno moč prejema?
 4 A j20Ω
 R
 Z b =
 ZA
4. V simetričnem trifaznem sistemu 3x400/231 V merimo toke IA
 A A
 v fazah in v nevtralnem vodniku. Bremena so ZA =R1,
 ZB
 IB
 Z B=XC, Z C=R2, toki pa I 20A, I 20A in
 A = B = B A
 ZC
 I 20A. Koliko kaže ampermeter v nevtralnem vodniku?
 C = IC
 A
 C
 I0
 0 A
 t=0
 a
5. Koliko toplote se sprosti na uporu R1 = 4
 b
 Ω med prehodnim pojavom (t>0) po L=2H
 5A R1=4Ω
 preklopu stikala iz položaja a v položaj 1kΩ
 b.
 R2=1Ω
-----------------------
 −7
µ0 = 4π ⋅10 Vs/Am
Rešitve in vprašanja za ustni del izpita so objavljene na naslovu: http://torina.fe.uni-lj.si/oe
12 mm
## p2
OSNOVE ELEKTROTEHNIKE II
 IZPIT, 14. 09. 2004. – REŠITVE
 v v v
1. dF=id xB
 l
 v v
Gostoto Bizračunamo po formuli za gostoto B v okolici po odsekih ravnega vodnika
v µ0 ⋅i
 v
B=e (cosα −cosα ) y
 φ 1 2
 4π ⋅r
 0
α1=0,α2 =60 i
 1
 0 0 r1
β1=120 ,β2 =180
 0
v v v v l3 T 60
BT=B1+B2=2B1
 x
 l3 0
r1=r2= sin60 =5 3cm
 2 2 i
 −7
v 4π ⋅10 ⋅125 0 0
 v v
BT =−ez 2⋅ (cos0 −cos60 )=−ez 0.144mT
 −2
 4π ⋅5⋅ 3⋅10
 v
dF −3
 v v
 =ex125⋅0.144⋅10 =ex18 mN/m
d
 l
2.
d1=0.5m, d2 =12mm, =3m
 l
 dΦ di ∆i
ui =− =−M =− M
 dt dt ∆t
 µ0i d1+d2
 l
Φ= ln
 2π d1
 −7 −3
 Φ µ0 d1+d2 4π ⋅10 512⋅10 −9
 l
M = = ln = ⋅3⋅ln =14.23⋅10 H
 −3
 i 2π d1 2π 500⋅10
 3
 −9 40⋅10
ui=14.22⋅10 ⋅ =569V
 −6
 10
3. = Z − j20Ω 10Ω j20Ω
 RPmax 0
Računamo nadomestni vir
 k = 0.4
Z0 =U0 Ik 4A j20Ω U
 0 Ik
X M =0.4 j20⋅j20=j8Ω
U0 =4⋅j20−4j8=j48V
Ik :Pri kratkem stiku sta dve vzporedni enaki veji in tok se razdeli v razmerju 1:1.
Ik =2A
Z0=j24 Ω → R=24Ω
 x
 2 x  j48   j48 
P=I ⋅R=I⋅I ⋅R= ⋅24=48W
  ⋅ 
 j24+24 j24+24
    
## p3
4.
Najenostavneje rešitev poiščemo s pomočjo kazalčnega ali kompleksorskega diagrama.
I0=IA+ IB+ IC
 2 2 2 2
I0 = (IA +IC ) +IB = 20 +20 =28.28A
 UC
 IC I I
 A+ C
 I0
 UA
 IA
 IB
UB
Drugi način:
I0=IA+ IB+ IC
 0 0 0  3 1  1 3 
 j0 j(−120+90 ) −j240
I0 =20e +20e +20e =20(1+j0)+20 −j +20 − +j
    
 2 2 2 2
    
=20(1.366 +j0.366) A
 2 2
I0 =20 1.366 +0.366 =28.28A
5.
V času t<0 teče tok 5 A preko vzporedne vezave tuljave in 4 Ω upora. Tok preko upora 1 kΩ
je le nekaj mA – zanemarimo.
I4Ω+I1Ω=5A
I4Ω =1A, I1Ω =4A
V tuljavi je tok 4 A in akumilirana energija
 2 2
 i 4
W =L =2⋅ =16J
 2 2
V času t>0 se akumulirana energija potroši na zaporedni vezavi 1Ω in 4 Ω v razmerju
njihovih upornosti.
 ∞ ∞ ∞
 2 2 2
W= (R1+R4)i dt= R1i dt+ R4i dt
 ∫ ∫ ∫
 0 0 0
Na uporu R = 4 Ω se potroši 4/5 energije
 4
W4Ω =16⋅ =12.8J
 5
