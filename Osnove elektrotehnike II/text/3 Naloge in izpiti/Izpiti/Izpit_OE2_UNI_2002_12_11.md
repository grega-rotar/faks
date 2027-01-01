## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 11. 12. 2002
1. Določite gostoto magnetnega pretoka v točki T(1 mm, 0) lomljenega
 vodnika na sliki, ki leži v xy ravnini! (I=10 A, a = 2 mm)
2. S kolikšno močjo gori žarnica Rb=1,5 Ω, če vrtimo zanko z
 N=300 ovoji v homogenem polju B=0,2 T s kotno hitrostjo 10 cm
 ω=20 rad.s-1. Upornost enega ovoja je 0,005 Ω. Pojav
 samoindukcije je zanemarljiv!
 1 cm 1 cm
 10 cm
 1,5Ω
3. Tok v pasivno dvopolno vezje je i (t)=50cos(ωt) A, napetost pa
 o
 u (t) =100cos(ωt - 30 ) V . Realizirajte to vezje v obliki vzporedne vezave dveh
 elementov! (ω= 5.104 s-1)
 Zb
 10 Ω
4. Določite kompleksno upornost Zb pasivnega vezja tako, da
 bo na njejo prenešena največja moč! -j10 Ω
 Ug j10 Ω
 j5 Ω
 10 Ω j10 Ω
5. Levi kondenzator je v stacionarnem stanju v položaju 1. Desni
 kondenzator je prazen. Preklop izvršimo ob času t=0 s.
 Določite čas t1, ko bo napetost na desnem kondenzatorju
 polovica napetosti na levem! (Ug=10 V, R1=1 kΩ, R2=5 kΩ,
 C=1 µF)
## p2
REŠITVE IZPITA OSNOVE ELEKTROTEHNIKE II (UNI) 11.12.2002
1. Celotna gostota magnetnega pretoka v točki T je vsota prispevkov polkrožnega odseka in
 dvakratnega prispevka tokovnega poltraka:
 1 o
 α= Arctg  26.57
  
 2
 b = a⋅sin(α)  0,9 mm
 JK K µI K µI
 0 0 o o
 B = −1z ⋅π−2 ⋅1z cos(0 )−cos(180 −α)
  
 4πa 4πb
 JK K µI K
 0 2
 B  −1z (π+ (1−( −0.89))) −1z 5,8 mT
 o
 4πa sin(26.57 )
2. Določimo inducirano napetost v zanki, ki je obenem gonilna napetost žarnice. Oblika zanke
 ni pomembna, pomembna je le njena površina!
 d
 u = ui= −N. (A. B.cos(ωt)) = N . A.B.ω.sin(ωt) = Um.sin(ωt)
 dt
 2 −3 2 −3 2 -1
 A = 0,09.0,1 m = 9.10 m ,U = 300 ⋅(9.10 m ) ⋅(0,2T) ⋅(20s ) =10.8V
 m
 2
 2 Um
 Pb =0,5.Im.Rb =0,5. .Rb
 2
 (Rov +Rb)
 2
 (10,8V)
 Pb =0,5. .1,5Ω =9,72 W
 2
 (300.0,005Ω+1,5Ω)
3. Zapišemo kompleksor toka in napetosti ter izračunamo admitanco vezja. Iz admitance
 ugotovimo elemente vezja:
 I =50 A
 o
 −j30
 U=100e V
 I 50 A o
 j30 o o
 Y = = o =0.5e S = 0.5(cos(30 ) + jsin(30 )) S
 −j30
 U 100e V
 Y ≅ (0.43+ j0.25) S =G + jωC
 G = 0.43 S ⇒ R ≅ 2.31 Ω
 C = 0.25 F =5 µF
 4
 5 ⋅10
 Dvopol sestavljata upor upornosti 2.31 Ω in vzporedno kondenzator kapacitivnosti 5 µF!
## p3
4. Poiskati moramo kompleksno nadomestno upornost vezja gledano s sponk bremenske
 impedance. To naredimo tako, da predpostavimo neko napetost med sponkama
 bremenskega upora ter določimo tok in določimo razmerje napetosti in toka (pri tem
 napetostni generator Ug zamenjamo s kratkim stikom). Pogoj za maksimalno delovno
 *
 moč je Zb =Zvh.
 I1(10+10)Ω+(I1 −I2)⋅ j10Ω+ I2 ⋅ j5Ω = 0
 I2(−j10+ j10)Ω+(I2 −I1)⋅ j10Ω−I2 ⋅ j5Ω−(I2 −I1)⋅ j5Ω =U
 I2 ⋅ j5Ω
 I1(20+ j10)Ω−I2. j5Ω =0 ⇒ I1 =
 (20+ j10)Ω
 I2 ⋅ j5Ω
 I1(−j5)Ω+I2 ⋅0Ω =U ⇒ U = −j5Ω⋅I1 = −j5Ω⋅
 (20+ j10)Ω
 U 25V
 Zvh = = =(1− j0,5) Ω
 I2 (20+ j10)A
 *
 Zb = Zvh = (1+ j0,5)Ω
 5. Za lažjo predstavo označimo kapacitivnost levega kondenzatorja z C1, desnega pa z C2 ,
 ter označimo napetosti in tok v desni zanki v nasprotni smeri urinega kazalca:
 + −
 uC (t =0 )=uC (t =0 )=Ug
 1 1
 uC (t → ∞) = −uC (t → ∞) =Ug / 2
 1 2
 +
 uC (t =0 )=0V
 2
 +
 i(t =0 ) = −Ug /R2 , i(t →∞) = 0A
 d
 uC +uC +uR =0
 1 2 2
 dt
 i(t) i(t) di(t) −t /τ
 + +R2 =0⇒i(t) = −Ug /R2 ⋅e
 C1 C2 dt
 C1C2
 τ= R2 ⋅ = R2C / 2
 C1+C2
 Ug
 −t /τ
 uC (t) = − (1−e )
 2
 2
 Ug
 −t /τ
 uC (t)= −uC −uR = (1+e )
 1 2 2
 2
 Ug Ug
 −t1 /τ −t1 /τ
 −uC (t=t 1) = uC (t=t 1) / 2 ⇒ (1− e ) = (1+ e )
 2 1
 2 4
 −t1 /τ
 1/ 2 = 3/ 2⋅e ⇒ t1 =τ⋅ln3  2,75 ms
