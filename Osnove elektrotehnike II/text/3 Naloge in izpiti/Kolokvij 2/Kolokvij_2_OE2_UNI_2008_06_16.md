## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 16. 6. 2008
 1. Dolga tuljava (solenoid) s 100 ovoji in površino ovoja A = 1 cm2 se nahaja v homogenem in
 −1
 harmonično spremenljivem magnetnem polju B (t )= B0sin(ωt) ,B0 = 200 mT ,ω=1000 s . V
 tuljavi se inducira napetost, ki ima amplitudo 1 V. Izračunajte kot med osjo tuljave in smerjo
 magnetnega polja.
 2. Na feromagnetnem jedru s tremi zračnimi režami je navitje z 250
 ovoji. Pri harmoničnem vzbujanju je maksimalna vrednost magnetne
 energije 400 mJ. Določite amplitudo vzbujalnega toka skozi navitje,
 če so magnetna upornost jedra in stresanja bo režah zanemarljivi.
 2
 δ=1mm, A= 4 cm
 ( )
 3. Vezje je vzbujano s harmonično napetostjo
 o
 u (t )=30cos(ωt +30 ) V . Določite vhodni tok i (t ).
 6 −1
 ω=10 s ,C =0,1µF, L=0,1mH, R1 =100Ω,R2 =100Ω
 ( )
 4. Določite impedanco bremena, da bo nanj prenešena
 delovna moč največja.
 (ωC = 20 S,ωL = 50 mΩ, R =100 mΩ)
 5. Zapišite diferencialno enačbo za napetost na kondenzatorju med
 prehodnim pojavom (t > 0) in določite začetni pogoj zanjo, če je bil
 pred vklopom stikala (t < 0) kondenzator izpraznjen. Določite tudi
 časovno konstanto prehodnega pojava.
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 16. 6. 2008, rešitve
 dΦ
 1. Velja Φ(t ) = B (t ) Acosϕ ter uind. = −N = −NB0 Aωcosϕcos(ωt) . Amplituda inducirane
 dt
 o
  
 Um 60
 napetosti je Um = NB0 Aωcosϕ, od koder je cosϕ= =0,5 in ϕ=  .
 o
 NB0 Aω 120 
 1 2
 2. Trenutna vrednost energije v magnetnem polju tuljave je W (t )= Li , torej je maksimalna
 2
 1 2 1 2
 energija Wmax = L i = LImax. Lastno induktivnost tuljave določimo iz
 max
 2 2
 2 2
 N N δ
 enačbeL= = , kjer je Rmδ magnetna upornost (ene) zračne reže Rmδ = . Sledi
 R 3 µA
 m 0
 Rmδ
 2
 2 2
 N ImaxµoA Wmax3δ
 Wmax = , od koder je Imax = 2 ≅ 6,18 A.
 3δ N µoA
 1 o
 j9,46
 3. Impedanca vezja je Z = +(R1 + jωL) R2 =(60+ j10)Ω≅60,8e Ω. Tvorimo še
 jωC
 o
 j30
 kompleksor vhodne napetosti U =30e V in določimo kompleksor toka v vezje
 o
 j30
 o
 U 30e V j20,54
 I = ≅ o ≅ 0,493e A . S pretvorbo kompleksorja toka v časovni signal dobimo
 j9,46
 Z 60,8e A
 o
 i (t )≅0,493cos(ωt +20,54 ) A .
 1
 (R+ jωL)
 jωC
 4. Znot. = (Z L+ R) ZC = = (0,025 − j0,05) Ω . Na breme bo prenešena največja
 1
 R+ jωL+
 jωC
 *
 moč pri Zb = Znot. = 25(1+ j2) mΩ .
 ug du du
 C C
 5. Z združitvijo enačb Ig = +C (1. K.Z.) in ug =RC +uC
 Rg dt dt
 duC
 (2. K.Z.) dobimo I gRg =(R+Rg )C +uC, kar je iskana
 dt
 diferencialna enačba. Začetni pogoj je
 + −
 uC(t =0 ) =uC(t =0 ) =0 V , časovna konstanta pa
 τ=(R+Rg )C.
 −t/τ
 Dodatno: rešitev diferencialne enačbe je u c(t )= I gRg 1−e .
 ( )
