## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 4. 9. 2003
 1. Skicirajte potek Y komponente gostote magnetnega pretoka
 vzdolž osi X za dvovoda s tokom 150 A ter izračunajte najmanjšo
 absolutno vrednost gostote pretoka med vodnikoma! (a=2 m)
 y
 2. Trovod dolžine 100 m je sestavljen iz dveh vodnikov
 2I/3
 krožnega preseka s tokoma 2I/3 in I/3 ter traku, ki vodi
 I/3
 I
 tok I v nasprotno smer. Kolikšen je magnetni pretok
 skozi trak? (I=10A) x
 1,5cm 1cm 1,5cm 3cm 1,5cm 1cm
 A
 lz
 3. Kolikšen mora biti tok I1, da bo magnetni pretok v železnem
 jedru v smeri urinega kazalca enak Φ=0,2mVs, če so:
 N1=100, I2=5A, N2=400, lz=40 cm, δ=1mm, A=1 cm2 in
 µrz =100?
 I N
 1 1
 4. Določite časovni potek toka skozi kondenzator, če je tok skozi
 i(t)
 tuljavo podan grafično! (R = 4kΩ, C =1µF,L = 2mH)
 iC (t)
 i[A]
 2 R
 C
 1 3 5 7 9 11
 A 10Ω
5. Trifazno breme je priključeno na simetrično trifazno omrežje
 3x400/230 Vef s pozitivnim faznim zaporedjem. Določite delovno
 moč bremena v fazi B! -j20Ω
 20Ω
 B
 C
 j30Ω
I N 2
2
2
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 4.9.2003, Rešitve
1. Najmanjša gostota magnetnega pretoka je točno v sredini med vodnikoma in je po iznosu enaka
 −7 Vs
 4π10 ⋅150A
 µ0I
 Am
Bmin = 2⋅ = 2⋅ = 60µT
 a 2π⋅1m
 2π
 2
 B1y
 B2y
 1 2
 B2y
 B1y
 B1 y+B2y
2. Fluks toka traku skozi trak je enak nič; upoštevati je potrebno le toka vodnikov krožnega
 preseka, ki ju pri izračunu lahko smatramo kot tokovni premici.
 JK JK JK JK K
 Φ = B.d A = (B1 + B2) ⋅(1ydx '⋅dz) =
 ∫ ∫
 A A
 100m 7cm
 K µ2 I/3 K µI/3 K
 0 0
 = ( −1y +1y )(1ydx '⋅dz) =
 ∫ ∫
 2πx' 2πx'
 0 2,5cm
 µ0I  2 1 7
 = − + ln .100m=
  
 2π 3 3 2,5
 -7
 4π10 Vs/Am ⋅10A 1 7 2 -5
 = (− )ln .10 m−6,86 ⋅10 Vs
 2π 3 2,5
3. Upoštevati je potrebno, da povzročata toka v navitjih skozi jedro fluks v nasprotnih smereh in
 da v zračni reži ni stresanja ( Bl = Bδ)
 B B B  l  Φ  l 
 l δ l z l z
 I 2N2 −I1N1 = Hz ⋅lz +Hδ⋅δ= ⋅lz + ⋅δ=  +δ=  +δ
 µz µ0 µ0 µrz A⋅µ0 µrz
    
 1  Φ  l 
 l z
 I1 = I 2N2 − +δ −59,6A
  
  
 N1 A⋅µ0 µrz
   
## p3
4. Signal na sliki zapišemo s kosinusno funkcijo ter pretvorimo časovni zapis v kompleksor:
 i (t)= I0⋅cos(ωt+ϕ)
 2π
 ω= ;I0 =2A
 8ms
  2π  π
 i (t =1ms)= 2A = 2Acos ⋅1ms+ϕ ⇒ϕ= −
  
 8ms  4
 π
 −j
  2π π
 4
 i (t)=2A ⋅cos ⋅t− ⇒ I =2⋅e A
  
 8ms 4
 Nato določimo tok skozi kondenzator (tokovni delilnik) ter dobljen rezultat pretvorimo nazaj v
 časovno obliko.
 1
 R⋅
 jωC jωRC
 IC =UC ⋅ jωC = I⋅ ⋅jωC = I
 1 ⋅1+ jωRC
 R+
 jωC
 π 3 -1 3
 ωRC = ⋅10 s ⋅4 ⋅10 Ω⋅1µF=π
 4
 π π π
 −j −j −j
 jπ π⋅(π+ j) j0,3 −j0,48
 4 4 4
 IC =2A⋅e ⋅ =2A⋅e ⋅ 2A⋅e ⋅0,95⋅e 1,9⋅e A
 2
 1+ jπ 1+π
 0
 iC(t)1,9 ⋅cos(ωt−27,5 )A
5. Določimo potencial zvezdišča ter nato moč v uporu v fazi B:
 o o
 −j120 j120
 o o
 230V 230⋅e V 230⋅e V  1 −j75 1 j30 
 + o + o 23V⋅ 1+ e + e
 - j45 j90  
 10Ω 20 2⋅e Ω 30⋅e Ω  2 2 3 
 Vzvezd = = =
 1 1 1 o
 1  1 j45 j
 + o + 1+ e −
 - j45  
 10Ω 20 2⋅e Ω j30Ω 10 2 2 3
  
 o
 − j7,1
 230V ⋅(1 +0,09− j0,34+0,29+ j0,167) 1,39⋅e
 −j3,44
 Vzvezd  = 230V⋅ o = 255,76⋅e V
 −j3,66
 1 +0,25+ j0,25− j0,33 1,25⋅e
 o o 2
 −j120 − j3,44
 2 230⋅e V−255,76⋅e V
 PB = IB ⋅20Ω = o .20Ω ≅ 5748,8W
 - j45
 20 2⋅e Ω
