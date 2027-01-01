## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 18. 6. 2007
 2 −1
 1. Tuljava z N = 400 ovoji in površino A = 25 cm rotira s kotno hitrostjoω=1000 s v homogenem
 magnetnem polju gostote B = 250 mT; os vrtenja je pravokotna na magnetno polje. Med sponki
 tuljave priključimo kondenzator s kapacitivnostjo 200 µF. Določite maksimalno vrednost
 električne energije v kondenzatorju.
 −4 AFe
 2. Feromagnetno jedro s permeabilnostjoµFe =10 Vs/Amin
 lFe
 srednjo dolžino lFe = 20 cm ima režo dolžine δ = 0,5 mm.
 Določite razmerje energij magnetnega polja v jedru in reži.
 Stresanje magnetnega polja ob zračni reži zanemarimo.
 I
 L
 3. Določite tok iC(t ), če je ug (t) =10cos(ωt) V.
 3 −1
 R =5 kΩ, L =500 mH,C = 200 nF,ω=10 s .
 ug ( t)
 C
 R
 iC ( t)
 i ( t)
 4. Izračunajte delovno moč bremena, če je i ( t)=50sin(ωt) A.
 k
 3 −1
 L1 = 40 mH, L2 =10 mH,k =0,5, R =5Ω,C = 0,1mF, ω=10 s .
 L2 L1
 R
 C
 Rg
 t = 0 s
 5. Ob času t = 0 s razklenemo stikalo. Določite napetost uL
 tuljave ob času t = 3 ms .
 uL L
 U g =120 V , Rg = 1 Ω, R1 = 5 Ω, R2 = 15 Ω, L = 20 mH.
 Ug
 R1
 R2
 −7
µ0 =4π ⋅10 Vs/Am Rešitve so objavljene na strani http://torina.fe.uni-lj.si/~oe
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 18. 6. 2007, rešitve
1. Fluks skozi tuljavo je harmoničen: Φ( t)= BAcos(ωt+α). Inducirana napetost med sponkama
 dΦ( t)
 tuljave je ui (t) = −N = NBAωsin(ωt +α) =Um sin(ωt +α) in je hkrati enaka tudi napetosti
 dt
 kondenzatorja. Trenutna energija v kondenzatorju je sorazmerna kvadratu njegove napetosti:
 1 2
 WC (t) = 2Cui (t) . Maksimalno energijo v kondenzatorju določa torej kvadrat amplitude inducirane
 2 2
 1 2 1 1 −4 2 -1
 napetosti: WC,max = 2CUm = 2C (NBAω) = ⋅ 400 ⋅ 25 ⋅10 m ⋅0,25 T ⋅1000 s = 6,25 J .
 2 200 µF ( )
 2
2. Gostota magnetne energije in energija v jedru sta wFe = BFe / 2µFe in WFe = wFeAF elFe , v zračni reži pa
 2
 wδ = Bδ / 2µ0 in Wδ = wδAδ δ. Ker zanemarimo stresanje ob reži, je Bδ = BFe . Razmerje med
 −7
 WFe µ0 lFe 4π ⋅10 Vs/Am 20 cm
 energijama polj v jedru in reži je = = ≅5.
 −4
 Wδ µFe δ 10 Vs/Am 0,05 cm
 −j
3. Kompleksor napetosti je Ug =10 V, impedanci pa sta ZL = jωL = j500Ω in ZC = = −j5 kΩ .
 ωC
 Prek impedance vezja Z = ZL + R ZC =(2,5− j2) kΩ določimo kazalec toka skozi vir:
 Ug 10 V
 I = = ≅(2,44+ j1,95 )mA. Iz kazalca toka kondenzatorja,
 Z (2,5− j2) kΩ
 R 5 kΩ 1+ j o
 j83,7
 IC = I = I =I ≅(0,244+ j2,20 )mA ≅ 2,21e mA, sledi
 R+ ZC (5− j5) kΩ 2
 jωt o
 iC(t) = Re ICe ≅ 2,21cos(ωt +83,7 ) mA .
 { }
4. Kompleksor toka jeI = −j50 A, impedance vezja pa so:
 ZL = j40Ω, ZL = j10Ω, ZM = j0,5 40 ⋅10 Ω= j10Ω, ZC = −j10Ω.
 1 2
 Izenačimo kazalce napetosti obeh vej:
 ZL I1+RI1 +ZM I2 =Z CI2 +ZL I2 +ZM I1 oziroma
 1 2
 j40I1 + 5I1 + j10I2 = −j10I2 + j10I 2 + j10I 1 , pri čemer je I = I1 + I 2 . Iz
 enačb dobimo I1(5+ j20) = −j10I , od koder sledi I1 = I1 ≅ 24,3 A.
 1 2
 Delovna moč vezja je enaka delovni moči upora: P = I1 R ≅1,47 kW.
 2
 di
5. Enačba desne zanke po razklenitvi stikala je (R1+R2 )i+ =0V; i je zančni tok v smeri
 L dt
 − / L
 urinega kazalca. Splošna rešitev enačbe je tok i (t) = Ae t τ, kjer je τ= =1ms . Konstanto
 R1+R2
 + − Ug R
 1
 A določimo iz začetnega pogoja i (t =0 s) =i (t =0 s) = ≅6,32 A , od koder
 Rg+R1 R2 R1+R2
 −t/τ
 sledi i (t)≅6,32e A. Napetost na tuljavi je
 −t/τ
 uL( t) = −(uR (t) +uR ( t)) = −i ( t )(R1 + R2) ≅ −126e V . Ob času t = 3 ms je napetost na tuljavi
 1 2
 3 ms
 −
 1 ms
 uL(t = 3 ms) ≅ −126e V ≅ −6,29 V .
 di
 Opomba: Napetost na tuljavi lahko določimo tudi z odvajanjem toka: u L( t)= .
 L dt
