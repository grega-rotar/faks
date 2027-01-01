## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. junij 2006
 a
 I / 4 I / 4
 1. Štirje vzporedni vodniki (razmeščeni v oglišča kvadrata s stranico
 a) oblikujejo cepljen tokovodnik. Tok v vsakem vodniku je I / 4.
 Določite absolutno vrednost vektorja magnetne sile na dolžinski a a
 meter na enega od štirih vodnikov.
 I / 4 I / 4
 a
 2. Nesimetrični dvovod dolžine l = 10 m vodi tok I = 100 A. I f = ?
 I
 Izračunajte magnetni pretok φmed osema dvovoda.
 1 cm 0,5 cm
 Polmera vodnikov sta 1 cm in 0,5 cm, njuna medosna
 razdalja pa 2,5 cm.
 2,5 cm
 3. Sklenjena zanka leži ob ravnem tokovodniku, ki vodi tok
 i (t)/ A =1000sin(ωt), kjer je ω= 1000 s−1. Izračunajte
 i (t) 30 cm
 efektivno vrednost napetosti, ki jo meri voltmeter.
 V
 40 cm
 25 cm 50 cm
 60 Ω
 4. Izračunajte efektivno vrednost toka skozi ampermeter. A
 230 Vef
 0.2 H
 50 Hz
 50 µF
 1
 5. Trifazno breme je priključeno na simetrično trifazno omrežje
 50 Ω
 efektivnih napetosti 3× 400/ 230 V z negativnim faznim zaporedjem.
 2
 Izračunajte efektivno vrednost napetosti voltmetra.
 j50 Ω
 3
 V
 -j50 Ω
 0
Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
3 400/230 V x
x
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. junij 2006, rešitve
 a
1. Izberimo npr. desni zgornji vodnik in v izbranem koordinatnem sistemu I / 4 I / 4
izrazimo po superpoziciji polje drugih tokov na njegovem mestu:
 y
 K µI 4 µI 4 µI 4  2 2
 K 0 K 0 0 K K
B=e −e + −e +e , a a
 y x  x y 
  
 2πa 2πa 2π(a 2) 2 2
  
 z x
 K µI 4K 1 K 1  3µI K K
 0     0
B = ex −1− + ey 1+ = ( −ex + e y ). I / 4 I / 4
      a
 2πa   2  2 16πa
Iz toka vodnika in polja na njegovem mestu sledi magnetna sila nanj na dolžinski meter:
 K
 2 2
 K K 3 I 3 2 I
 dFm I K µ0 K K µ0
 fm = = ez ×B = ( −ex −e y) ⇒ fm = .
 dl 4 64πa 64πa
2. Vsoto magnetnih polj obeh tokov v točkah med osema vodnikov
 I f = ?
 I
izrazimo v izbranem koordinatnem sistemu:
  µI µI 1 cm 0,5 cm
 0 0
 2 x+ , 0≤ x<1 cm
 
 2π(1 cm) 2π(2,5 cm−x)
  y
  µ0I µ0I
By( x)= + , 1 cm≤ x<2 cm
 2πx 2π(2,5 cm−x) z
 
 0 1 2 2,5 x/cm
 µI µI
 0 0
 + (2,5 cm−x), 2 cm≤ x<2,5 cm.
 2
 2πx 2π(0,5 cm)
 2,5 cm
Iskan pretok je enak produktu dolžine l in integrala gostote pretoka med osema: l By( x)dx,
 φ= ⋅ ∫
 0
 2 2
 µ0Il 1 (1 cm) 2,5 cm 2 cm 1,5 cm 2,5 cm 1 (0,5 cm) 
φ=  2 +ln +ln +ln +ln + 2 ,
 2π (1 cm) 2 1,5 cm 1 cm 0,5 cm 2 cm (0,5 cm) 2
  
 µ0Il1 1 2,5 ⋅2 ⋅1,5 ⋅2,5 µ0Il 18,75
φ= + +ln = 1+ln ≅705 µWb.
    
 2π 2 2 1,5 ⋅1 ⋅0,5 ⋅2  2π  1,5 
3. Voltmeter meri vsoto induciranih napetosti v pravokotnih ovojih, ki ju določa Faradayev zakon:
 25 cm +50 cm
 dψ µ0i µ0i 75 cm
ui ( t) = − , ψ= ⋅(70 cm + 40 cm) ⋅dρ= ⋅(110 cm) ⋅ln
 ∫
 dt 2πρ 2π 25 cm
 25 cm
 µ0(110 cm) ⋅ln 3 µ0(110 cm) ⋅ln 3
ψ= i , ui (t) = − ⋅(1000 A)⋅ω⋅cosωt  −242cosωt mV.
 2π 2π
Efektivna vrednost harmonične napetosti je UV-m =Ui, max 2 171 mV.
 1  1000 
4. Admitanca vezja, priključenega na omrežje, je Y = jωC+ = j5π+ mS
  
 R+ jωL  60+ j20π
 o
≅(7,95+ j7,38) mS≅10,85 mS ∠42,89 . Efektivna vrednost toka skozi ampermeter je
IA, ef = Y ⋅230 V ≅10,85 mS ⋅230 V ≅ 2,50 A.
5. Voltmeter meri potencial zvezdišča:
 U 50 Ω +U j50 Ω +U ( − j50 Ω) D D
 1 2 3 j120 −j120
U V =V zvez. = =U1 1− j ⋅e + j ⋅e ,
 ( )
 1 50 Ω+1 j50 Ω+1 (− j50 Ω)
 D D
 j30 −j30
U V =U1(1+ e + e ) =U1 1+ 2⋅ 3 2 ⇒ UV, ef = 230 V ⋅ 1+ 3 ≅ 628 V.
 ( ) ( )
