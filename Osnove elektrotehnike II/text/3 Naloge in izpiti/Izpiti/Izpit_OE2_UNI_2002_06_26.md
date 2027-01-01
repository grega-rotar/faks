## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 26. 6. 2002
1. Določite gostoto magnetnega pretoka v točki T(1 mm, 0)
 lomljenega vodnika na sliki, ki leži v ravnini! (I=10 A, a = 2 mm)
2. Tuljava v obliki trikotne zanke se vrti v homogenem
 magnetnem polju gostote B = 5 mT, ki je pravokotno na os
 vrtenja. S kolikšno močjo bo obratovalo ohmsko breme
 R=1kΩ, če je frekvenca vrtenja zanke takšna, da je tok skozi
 upor v fazi z inducirano napetostjo. Induktivnost ovojev vrteče
 zanke s 500 ovoji je L=10 mH, C=1 µF?
3. Kolikšno efektivno vrednost kaže idealni voltmeter,
 priključen na sponki zanke (z enim ovojem), ki oklepa
 feromagnetno jedro z zračno režo debeline 0.5 mm, če na
 sponki navitja z N=500 ovoji priključimo tokovni vir s
 periodičnim signalom na sliki? (l1=2 cm, l2=1.5 cm, µr=100,
 A=1cm2)
 i(t)
 0.5A
 0A
 1 2 3 4
 t[ms]
 o
4. Tok v pasivno dvopolno vezje je i (t) =50cos(ωt) A, napetost pa u (t) =100cos(ωt-30 ) V.
 Realizirajte vezje v obliki vzporedne vezave dveh elementov! (ω= 5.104 s-1)
5. Določite jalovo moč trifaznega bremena, ki ga priključimo na
 pozitivni simetričen trifazni sistem medfaznih napetosti
 3×400 V.
 o
 j60
 (ZA = ZB = 40Ω, ZC = 40e Ω)
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 26. 6. 2002, Rešitve
1. Celotna gostota magnetnega pretoka v točki T je vsota
prispevkov polkrožnega odseka in dvakratnega prispevka
tokovnega poltraka:
 1 o
 α=Arctg =26.57
  
 2
 b =a⋅sin(α)  0,9 mm
 JK K K
 µ0I µ0I o o
 B = −1z ⋅π−2 ⋅1z cos(0 )−cos(180 −α)
  
 4πa 4πa
 JK K µI K
 0
 B = −1z (π+2(1−( −0.89))) = −1z 7.69 mT
 4πa
2. Kotno frekvenco vrtenja določimo iz pogoja za resonanco vezja (ko sta napetost in tok skozi elemente v
fazi). Moč določimo iz amplitude inducirane napetosti:
  1  1 4 -1
 ImR+ jωL+ =0⇒ω= =10 s
 jωC LC
  
 Uind = NBAω= 62.5V
 2
 Uind
 P = ≅1.95 W
 2R
3. Določimo medsebojno induktivnost med navitjem tuljave in zanko z voltmetrom in nato še inducirano
napetost v zanki z voltmetrom. Voltmeter kaže efektivno vrednost inducirane napetosti:
 N 500 −5
 M = = =1.3 ⋅10 H
 R +R 1 (3+4)cm 
 jedra δ
 +0.05cm
  
 µ0A 100 
 di
 uV(t)=M
 dt
 i
 d (0< t <1ms) =500A/s
 dt
 i
 d (1ms< t <3ms)= −250A/s
 dt
 T
 1 2 −5 1 2 2
 UV = uV(t) ⋅dt =1.3 ⋅10 H⋅ (500V/s) ⋅1ms+(250V/s) ⋅2ms ≈¨4.6mV
 ( )
 ∫
 T 0 3ms
## p3
4. Zapišemo kompleksor toka in napetosti ter izračunamo admitanco vezja. Iz admitance ugotovimo
elemente vezja:
 I =50 A
 o
 −j30
 U=100e V
 I 50 A o
 j30 o o
 Y = = o = 0.5e S = 0.5(cos(30 ) + jsin(30 )) S
 −j30
 U 100e V
 Y ≅ (0.43+ j0.25) S =G + jωC
 G = 0.43 S ⇒ R ≅ 2.31 Ω
 C = 0.25 F = 5 µF
 4
 5 ⋅10
 Dvopol sestavljata upor upornosti 2.31 Ω in vzporedno kondenzator kapacitivnosti 5 µF!
5. Določimo potencial zvezdišča V0 in po formuli za moč izračunamo jalovo moč za breme v fazi C, saj sta
breme v fazi A in B realna:
 U AYA+U BYB+U CYC
 V0 =
 YA+YB+YC
 o o 0
 −j120 j120 −j60
 1 400 1+e +e e
 ( ) o
 3 40 1 j19.1
 V0 = V= 151.3e V=(82.38+j28.52)V
 o
 1 −j60 3
 1 + 1+e
 ( )
 40
 2 *
 Q =QC = Im{SC}= UB −V0 ⋅Im YC
 { }
 U B −V 0 = 400 ( −0.5 + j0.87) + 82.38+j28.52 = 231V
 3
 2 1 o
 Q =(231V) ⋅ sin(60 )S1155.32 VAr
 40
