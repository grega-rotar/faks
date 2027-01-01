## p1
OSNOVE ELEKTROTEHNIKE II
 Izpit, 30. 1. 2004
 y
 K a
 1. Določite vektor sile dF na enoto dolžine v točki z
 dA
 x
 T pravokotno lomljenega vodnika s tokom I! T
 (a=10 cm, I=4 A)
 a
 I
 2. Na feromagnetnem jedru sta popolnoma
 sklopljeni navitji z N1=20 ter N2=40 ovoji.
 Določite medsebojno induktivnost M, če je
 induktivnost L 0.3 H ! N 1 N 2
 1 =
 C
 3. Izračunajte, pri kateri frekvenci bo impedanca L1 R L2
 med sponkama A in B čisto ohmska!
 (C = 1µF, L1 = L2 = 1 mH, M = 0.2 mH,
 M
 R = 1 kΩ)
 A
 B
 - j 20Ω
 j 20Ω
 A
 4. Določite napetost med sponkama A in B!
 10 0 V k = 0.9
 j 20Ω
 B
 5Ω
 5. Trifazno breme (Z = 400 Ω, Z = j200 Ω, A
 1 2
 Z1
 Z3 = (100+ j100) Ω) priključimo na simetričen
 trifazni sistem napetosti (3×400 Vef ). Določite B
 Z3
 delovno moč na bremenu!
 Z2
 C
Rešitve in rezultati bodo objavljeni na http://torina.fe.uni-lj.si/oe
## p2
OSNOVE ELEKTROTEHNIKE II
 Izpit, 30. 1. 2004 - REŠITVE
 1. Rešitev:
 Zapišimo vektorsko vsoto gostote magnetnega polja v točki, na katero računamo
 silo, ki je sestavljena iz prispevka poltraka in iz prispevka daljice:
 K K K K µI  2 µI 2 
 0 0
 B=B1+B2 =ez  1+ + ⋅ 
 4πa 2  4πa 2 
    
 K K µ0I
 B=ez (1+ 2)
 4πa
 Zapišimo silo v točki T in jo izrazimo na dolžinsko enoto:
 K K K
 K K K
 dF= IdA×B= IdAB(−ex×ez)=e yIdAB
 K 2 −7 2
 dF K µI K 4π.10 .4 K
 0
 = ey 1+ 2 = ey 1+ 2 = ey38,6µN/m
 ( ) ( )
 dA 4πa 4π0.1
 2. Rešitev:
 Medsebojna induktivnost je razmerje med fluksom, ki ga skozi drugo navitje povzroča tok prvega
 navitja:
 (1) (1) (1) (1)
 (1) (2) φ2 φ1 φ1 φ2 L1
 φ1 =φ2 , M = N2 , L1 = N1 ⇒ = = ,
 I1 I1 I1 I1 N1
 (1)
 φ2 L1 0 ,3 H
 M = N2 = N2 = 40 =0,6 H
 I1 N1 20
 3. Rešitev:
 Dvopolno vezje je v resonanci, ko je imaginarna komponenta impedance enaka nič. Zapišimo
 impedanco in iz nje izrazimo pogoj za frekvenco, pri kateri bo vezje v resonanci:
  1 
 Z=j ωL1 +ωl2−ω2M − +R
  
  ωC
 Im{Z }=0
 1
 ω0 ⋅(L1+L2−2M )=
 ω0C
 1 1 3 −1
 ω0= = =25⋅10 s
 −3 −3 −6
 (L1+L2−2M )⋅C 2⋅10 −0.4 ⋅10 ⋅1⋅10
 ( )
 ω0 25 3 3
 f0= = ⋅10 =4⋅10 Hz=4kHz
 2π 2π
4. Rešitev:
 Izračunajmo tok, ki teče po zaključeni zanki:
 U 10
 I = = = 2A
 Z 5+j20−j20
 Napetost med sponkama AB je enaka vsoti padca napetosti na navitju, ki je vključena v zaključeno
 zanko in napetostjo, inducirano na drugem navitju, sklopljenem preko medsebojne induktivnosti:
 UAB = I ⋅j20 + I ⋅jXM
 XM = k X1⋅X2 = k 20 ⋅20 = 0.9 ⋅20Ω
 UAB = 2 ⋅j20+0.9 ⋅2 ⋅j20=j76V
 5. Rešitev:
 Izračunajmo moči na posameznih medfaznih bremenih trikot vezave in jih seštejmo
 med seboj:
 2 2
 Um (400 V)
 S = = =400 VA ⇒ P =400 W
 1 * 1
 Z 400 Ω
 1
## p3
2 2
 Um (400 V)
S2= = = j800 VA ⇒ P2=0
 *
 Z2 -j200 Ω
 2 2
 Um (400 V)
S3= = =(800+ j800) VA ⇒ P3=800 W
 *
 Z3 (100- j100) Ω
P= P1+P2 +P3 =1200 W
