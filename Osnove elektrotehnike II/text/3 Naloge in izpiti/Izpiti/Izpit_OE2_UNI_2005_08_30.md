## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 30. avgust 2005
 1. Tokovna zanka ima obliko pravilnega šestkotnika, katerega
 obseg meri 72 cm. Določite gostoto magnetnega pretoka v
 težišču zanke, če je v njej tok 50 A.
 2. V zraku nad površino feromagnetika relativne permeabilnosti 200 je homogeno magnetno
 polje gostote 25 mT, katerega gostotnice oklepajo z normalo površine kót 3 °. Izračunajte
 razmerje med gostotama magnetnih energij v feromagnetiku in zraku.
 3. Specifična električna upornost izolanta koaksialnega kabla je 2,3.1013 Ωm, njegova relativna
 dielektričnost pa je 4,5. Ob trenutku t1 = 0 s odklopimo kabel od vira napetosti 50 kV. Ob
 katerem času t2 bo napetost med žilo in plaščem le še 60 V?
 C L1
 4. Določite medsebojno induktivnost M, da bo delovna moč
 na uporu enaka nič. (u 0(t)=5cos(ωt ),ω=1000 Hz, M
 u t + R
 0( ) L2
 C =500 µF, L1=6 mH, L2 =4 mH, R=10 Ω)
 A
 5. Fazne napetosti določajo efektivni kazalci UA = 230 ej90º V, −j 23 Ω
 UB = 230 e−j30º V in UC = 230 e−j150º V. Kolikšno efektivno
 vrednost napetosti meri voltmeter? B
 23 Ω
 C
 V
 0
Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 30. avgust 2005, rešitve a
 o o
 60 120
1. Magnetno polje v težišču zanke je enako šestkratniku polja ene tokovne
 a v a
 µ0I
daljice, B = 6 (cos60 ° − cos120 °), kot vektor pa je usmerjeno v list;
 4πv
 B
v = 3a / 2 je višina enakostraničnega trikotnika, katerega stranica meri
 µ0I
a = obseg/6 =12 cm. Od tu je B = 3  289 µT .
 πa
2. Iz zakonitosti preloma magnetnega polja določimo kót odklona polja od normale v železu:
tanαFe µ rµ0
 = =µr →αFe 84,6 °.
 tanα0 µ0
Ob meji se normalna komponenta gostote magnetnega pretoka ohranja, zato je:
BFecosαFe =B0cosα0 →BFe 263 mT.
Razmerje med gostotama magnetnih energij v železu in zraku je:
 2 2 2
wFe BFe B0 BFe
 = : =  0,55 .
 2
 w0 2µFe 2µ0 µrB0
3. Odklop koaksialnega kabla obravnavamo kot praznjenje kondenzatorja, katerega napetost določa
 −tτ
izraz: u (t )=U 0e . U0 je začetna napetost oziroma napetost, na katero je bil kabel priključen,
τ= RC pa je časovna konstanta, ki jo (zaradi analogije med tokovnim in električnim poljem,
RC =ρε) določa tudi produkt . 2
 ρε Če označimo z U vrednost napetosti med žilama kabla v trenutku
 −t2τ
t2, potem je U2 =U0e . Iz izraza določimo čas t 2:
t2 = −ρεln(U2 /U0) 6160 s  1ura 43 minut .
4. Nalogo rešimo z nastavkom: C L1
P =0 ⇒ I3 =0 ; I1 + I2 + I3 =0⇒ I1 = −I2 M
 u t +
 0( ) L2 R
 I2
RI3 = jωL2 I2 + jωM I1 = 0 ⇒ M = − L2 = L2 = 4 mH .
 I1
5. Kazalec toka skozi kondenzator in upor je:
 j90° - j30° j90° - j30°
 UA −UB 230 V(e −e ) e −e
IAB = = =10 A⋅ .
 (23− j23) Ω (23− j23) Ω 1− j
Kazalec napetosti na voltmetru je:
UV =23 Ω⋅IAB +UB −UC ≅(126,3+ j72,9) V.
Voltmeter meri absolutno vrednost efektivnega kazalca, torej 145,8 V.
