## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 20. junij 2006
 i ( t)
 i[kA]
 1. V vodniku v ravnini pravokotne zanke
 100
 se pojavi tokovni impulz trikotne 2 cm
 1 cm
 oblike. Koliko toplote se sprosti na 4 cm
 50
 uporu, če pojav samoindukcije
 zanemarimo? t[ µs]
 1 2
 2 Ω
 2. S tristebrnim elektromagnetom želimo dvigniti l2
 breme mase m =1500 kg. Preseka jedra in kotve sta
 NI
 2 l1 l3
 S =100 cm . Kolikšen mora biti tok skozi navitje z
 N =1000 ovoji, če pri tem težo kotve zanemarimo?
 −3
 (µ=10 Vs/Am, l1=l3 =1 m, l2 =0,25 m)
 −j40 Ω
 3. Koliko kaže idealni V-meter?
 20 Ω
 100 Vef
 V
 j20 Ω j40 Ω
 10 Ω
 j2 Ω
 4. Pri kateri vrednosti impedance Z bremena bo
 delovna moč na njem maksimalna? j Ω
 j2 Ω Z
 Ug
 2 Ω
 5. Določite kapacitivnost kompenzacijskih kondenzatorjev v trikotni vezavi, ki bodo povsem
 kompenzirali jalovo moč trifaznega motorja 3 ×400 Ve f /50 Hz, P =75 kW, cosϕ= 0,85.
Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 20. junij 2006, rešitve
1. Inducirano napetost v pravokotni zanki določa Faradayev zakon:
 dφ µ0 ⋅4 cm 1 cm+2 cm di di −9
ui = − = − ln ⋅ ≅ − ⋅8,79.10 Vs/A. Pri zanemarljivi samoindukciji
    
 dt 2π 1 cm dt dt
je napetost na uporu enaka kar tej: uR = ui. Med trajanjem impulza je moč na uporu konstantna, saj je
 2
 di 2
 2   −18 2 11 −18 2
uR /R≅ ⋅38,6.10 Vs /A= ±10 A/s ⋅38,6.10 Vs /A=386 kW, sproščena toplota pa je
   ( )
 dt
zato enaka produktu:Q ≅386 kW ⋅2 µs ≅0,772 J.
 2 2 2
2. Sila med jedrom in kotvo je F = B1 +B2 +B3 S/ (2µ0); B1, B2 in B3 so gostote magnetnih
 ( )
pretokov v levem, srednjem in desnem stebru. Zaradi simetrije, φ3 =φ1 in φ2 =2φ1, in enakih presekov
 2 2 2
delov jedra je sila F = 2B1 +B2 S/ (2µ0)=3SB1 /µ0. Iz zančne enačbe magnetnih
 ( )
napetosti, IN = R1φ1 + R2φ2, sledi φ1 = B1S = IN /(R1 + 2R2) = 2IN µS /(3l 1). S tem je sila
 2 2 3l1 µ0mg
mg = F =3SB1 /µ0 =3S(2INµ/3l1) /µ0, iskani tok pa I = ≅1,189 A.
 2µN 3S
3. Iz zančne enačbe desne zanke,
 −j40 Ω
(20+ j20)I1−(20+ j20+ j40− j40)I2 =0,
 20 Ω
 I2
 I1
slediI1 = I2, iz zančne enačbe leve zanke,
 100 Vef
 j0
(10+20+ j20)I1−(20+ j20)I2 =U/Ω=100e A
 V
pa I1 = I2 =10 A.
UV =20 Ω(I2 −I1) + (−j40 Ω)I2 ≅−j400 V. j20 Ω j40 Ω
Voltmeter meri napetost UV = UV =400 V.
 10 Ω
4. Najprej določimo kazalec Theveninove napetosti med sponkama A in B, ko je I 2 =0:
U = j2− j I Ω= jI Ω= jU / 2+ j2+ j2−2 ⋅j = jU / 2+ j2 , j2 Ω
 Th ( ) 1 1 g ( ) g ( ) A
nato pa še kazalec kratkostičnega Nortonovega toka med A in B:
 j Ω
(2+ j4− j2)I1 Ω+ (−j2+ j)I2 Ω=Ug,
 I1 I2
 U
 g
j2I + −j2+ j I =0⇒ I = I = . j2 Ω
 2 ( ) 1 N 2 Ug
 (4+ j3) Ω 2 Ω
Razmerje obeh vrednosti je Znot vezja med A in B: B
Znot =UTh / I N = (0,25+ j1,75 )Ω. Delovna moč na bremenu bo maksimalna, kadar bo njegova
 *
impedanca enaka konjugirani vrednosti notranje impedance: Z = Znot = (0,25− j1,75 )Ω.
5. Dodani kondenzatorji morajo kompenzirati jalovo moč motorja Q= Ptanϕ. Vsak izmed
kondenzatorjev kompenzira tretjino moči, ker pa so napetosti na kondenzatorjih v vezavi trikot enake
medfaznim, je vrednost kapacitivnosti:
 Q/3 Ptanϕ P 1
C = = = −1≅308 µF.
 2 2 2 2
 ωUm-f 3ωUm-f 3ωUm-f cos ϕ
