## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 23. junij 2005
 Y
 I1
 1. Tokovodnik s tokom I2 = 10 A se nahaja med
 vodnikoma tračnega dvovoda širine a = 25 mm in
 d
 medsebojne razdalje d = 10 mm, ki vodi tok I1 = 20 A. I2 X
 Določite vektor magnetne sile Fm na vmesni
 tokovodnik na dolžini 5 m.
 I1
 a
 2. Tokovna zanka s tokom I2 = 100 A leži med vodnikoma I1
 dvovoda s tokom I1 = 3 A. Koliko dela bi opravila
 I2
 zunanja sila, da bi zanko odvlekla stran od dvovoda?
 20 cm
 I1
 3. Pravokotna prevodna zanka in kondenzator
 i1
 kapacitivnosti C = 1 mF ležita ob vodniku s tokom
 C
 i(t) = 1000 A ⋅ cos (400 s−1 t). Določite funkcijo
 20 m
 polnilnega toka i1 kondenzatorja. Samoindukcijo
 zanemarite.
 i
 4. O neznanem bremenu impedance Z2 vemo le to, da je
 V1 V2
 kapacitivnega značaja. Da bi določili njegovo impedanco, si
 pomagamo z merilnim vezjem, ki ga vzbuja harmonični vir
 efektivne napetosti U = 24 V. Voltmetra, ki merita efektivno R = 10 Ω Z2 = ?
 vrednost napetosti, izmerita U1 = 10 V in U2 = 16 V.
 U
 Kolikšna je impedanca Z2 neznanega bremena?
 ~
 5. Tri grela z upornostmi R1 = 25 Ω, R2 = 30 Ω in R3 = 35 Ω vežemo v zvezdo in priključimo na
 simetričen trifazni sistem medfaznih napetosti 3 × 400 Vef. brez povratnega vodnika.
 Izračunajte delovno moč trifaznega bremena.
Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
50 cm 50 cm
12
18
22 cm
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 23. junij 2005, rešitve
 j1 = 2p - a j2 = p + a
1. Vektor magnetne sile na vmesni tokovodnik na
 Y
 I1
dolžini l = 5 m določa enačbaFm = I 2lez ×B, kjer je B
 a
vektor gostote magnetnega pretoka tračnega dvovoda na r1 r2 = r1
mestu tokovodnika. Zaradi simetrije (ρ1 = ρ2) je d
 I2 X
 µ0 I1 µ0 I1
B=2ex (ϕ1 −ϕ2)=ex (π−2α).
 2πa πa
 I1
 a
Iz slike sledita kót α=arctand /ain vektor sile:
 µ0 I1 µ0 I1 I 2l
Fm = I 2lez ×ex (π−2arctand / a)=ey (π−2arctand / a)≅ey38,1mN.
 πa πa
2. Pri vlečenju premaguje zunanja sila magnetno; njeno delo je zato nasprotno delu magnetne sile:
 (1) (1)
Az = −Am = I2(φzač. −φkon.) = I2(φzač. −φkon.). Pri pretoku skozi zanko v referenčni smeri, ki jo določa
njen tok, upoštevamo le prispevek toka I1 (pretok skoznjo zaradi lastnega toka se med vlečenjem ne
 (1)
spreminja). Ko je zanka daleč stran od dvovoda, je φkon. = 0, ko pa je v začetni legi, je
 (1) µ0 I1 ⋅20 cm 10 cm 18 cm  µ0 I1 ⋅20 cm
φzač. = ln + ln  = ln3,75,
 2π 4 cm 12 cm 2π
  
zato je
 µ0 I1 I2 ⋅
Az = 20 cm ln3,75 ≅15,9 µJ.
 2π
3. Polnilni tok i1 kondenzatorja je odvisen od napetosti kondenzatorja; ta je enaka inducirani napetosti
vzdolž toka v zanki: i1 = C duind. dt . Inducirana napetost v zanki je: uind. = −dφ dt . Referenčno smer
tega pretoka določa desno pravilo:
 µ0i ( t) ⋅20 m 100 cm µ0 ⋅20 m
 φ= − ln = − ln 2⋅i (t ).
 2π 50 cm 2π
Če izraze povežemo, dobimo:
 2 2 µ0 ⋅20 m 2 2 µ0 ⋅20 m −3 3 -1 2 -1
i1 ( t) = −C d φ dt = ln 2⋅C d i dt = − ln 2 ⋅10 F ⋅10 A ⋅(400 s ) ⋅cos(400 s ⋅t),
 2π 2π
 -1
i1 (t) ≅ −444 mA ⋅cos(400 s ⋅t).
 U1, R I
4. Nalogo rešimo s pomočjo kazalčnega diagrama: kazalec
napetosti U1 na uporu je v fazi z bremenskim tokom I, kazalec
 2
napetosti U2 na bremenu kapacitivnega značaja pa za tokom I
zaostaja. Fazni kót ϕ impedance Z = R+Z določimo iz U2, Z2
 2
 U , Z
trikotnika napetosti oziroma impedanc. Po kosinusnem izreku je
 2 2 2
cosϕ=(U +U1 −U2)/(2UU1)→ϕ≅ −29 D .Absolutna
vrednost impedance je Z =U /I =UR /U1 =24Ω. Impedanca
neznanega bremena jeZ2 =Z −R≅(11− j11,6)Ω.
5. Delovna moč na uporovnem trifaznem bremenu ni odvisna od faznega zaporedja. Kazalci faznih
 D D
 −j120 j120
napetosti naj so: U 1 =230V, U2 =U1e ,U3 =U1e . Potencial zvezdišča in moč bremena sta:
 2
 3
 U G +U G +U G Ui −V zv
 1 1 2 2 3 3
Vzv = ≅(20,4− j9,3)V, P= ≅5339W.
 ∑
 G1 + G2 + G3 i=1 Ri
