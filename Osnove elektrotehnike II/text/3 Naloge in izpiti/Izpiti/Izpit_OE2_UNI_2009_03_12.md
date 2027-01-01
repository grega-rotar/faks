## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 12. marec 2009
 Y
 I1
 1. Med tračnima vodnikoma (a = 25 mm, d = 10 mm) s
 tokoma I1 = 20 A leži tanek vodnik s tokom I2 = 10 A.
 d
 Določite vektor magnetne sile na sredinski vodnik na X
 I2
 dolžini l = 5 m.
 I1
 a
 2. Med vodnikoma dvovoda s tokom I1 = 3 A leži tokovna I1
 zanka s tokom I2 = 100 A. Koliko dela bi opravila zunanja
 I2
 sila, da bi zanko odvlekla stran od dvovoda?
 20 cm
 I1
 3. Plošči kondenzatorja kapacitivnosti C = 1 mF sklene i1
 pravokotna zanka, ki leži ob ravnem vodniku s
 C
 tokom i(t) = 1000 cos (400 s−1 · t) A. Določite
 20 m
 funkcijo polnilnega toka i1 kondenzatorja.
 Samoindukcijo zanemarite.
 i
 4. O neznanem bremenu vemo le to, da je kapacitivnega značaja.
 V1 V2
 Da bi določili njegovo impedanco Z2, si pomagamo z merilnim
 vezjem, ki ga vzbuja sinusni vir efektivne napetosti U = 24 V.
 Idealna voltmetra merita efektivne vrednosti; izmerita napetosti R = 10 Ω Z2 = ?
 U1 = 10 V in U2 = 16 V. Določite impedanco bremena?
 U
 ~
 5. Tri grela z upornostmi R1 = 25 Ω, R2 = 30 Ω in R3 = 35 Ω vežemo v zvezdo in priključimo na
 simetričen trifazni sistem medfaznih napetosti 3 × 400 Vef. brez povratnega vodnika.
 Izračunajte delovno moč trifaznega bremena.
Rešitve bodo objavljene na naslovu http://torina.fe.uni-lj.si/oe.
12
18
22 cm
50 cm 50 cm
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 12. marec 2009, rešitve
 j1 = 2p - a j2 = p + a
 Y
 I1
1. Magnetna sila na srednji vodnik je Fm = I 2lez ×B. a
 r1 r2 = r1
Gostoto B določata tokova v trakovih:
 d
 I2 X
 µ0 I1 ρ1 µ0 I1
B=2 ex(ϕ1 −ϕ2)+eyln =ex (π−2α).
  
 2πa ρ2 πa
  
 I1
 a
Kot α=arctand /a in
 µ0 I1 µ0 I1 I 2l
Fm = I 2lez ×ex (π − 2arctand / a) = ey (π − 2arctand / a) ≅ ey38,1mN.
 πa πa
2. Med oddaljevanjem zanke je delo zunanje sile ravno nasprotno delu magnetne. Delež lastnega toka
k pretoku v zanki je med tem nespremenjen, zato je dovolj upoštevati le pretok, ki ga prispeva tok
 (1) (1) (1)
dvovoda: Az = −Am = I2(φzač. −φkon.) = I2(φzač. −φkon.). Daleč stran od dvovoda je pretok φkon. = 0, v
 (1) µ0 I1 ⋅20 cm 10 cm 18 cm  µI ⋅
 0 1 20 cm
začetni legi pa je ta enak φzač. = ln + ln = ln3,75.
  
 2π 4 cm 12 cm 2π
  
 µ0 I1 I2 ⋅
Od tod je Az = 20 cm ln3,75 ≅15,9 µJ.
 2π
3. Polnilni tok kondenzatorja, i1 = C duind. dt, določa inducirana napetost, uind. = −dφ dt, njo pa (ob
zanemarljivi samoindukciji) magnetni pretok v list papirja skozi zanko zaradi toka i v vodniku:
 µ0i ( t) ⋅20 m 100 cm µ0 ⋅20 m
φ= − ln = − ln 2⋅i (t ). Po vstavitvah sledi:
 2π 50 cm 2π
 2 2 µ0 ⋅20 m 2 2 µ0 ⋅20 m −3 3 −1 2 −1
i1 ( t) = −C d φ dt = ln 2⋅C d i dt = − ln 2 ⋅10 F ⋅10 A ⋅(400 s ) ⋅cos(400 s ⋅t),
 2π 2π
 −1
i1 (t) ≅ −444 mA ⋅cos(400 s ⋅t).
 U1, R I
4. Napetost na uporu (U 1) je v fazi s tokom I, napetost na neznanem
 2
bremenu kapacitivnega značaja (U 2) pa za njim fazno zaostaja. Iz
kosinusnega izreka v trikotniku napetosti (in impedanc, Z = R+Z2)
 U2, Z2
 2 2 2 D U , Z
sledijo: cosϕ=(U +U1 −U2)/(2UU1)⇒ϕ≅−29 ,absolutna
vrednost impedance Z =U /I =UR /U1 =24Ω in impedanca
bremena Z2 =Z −R=Z(cosϕ+ jsin ϕ)−R≅(11− j11,6)Ω.
5. Delovna moč na realnem bremenu ni odvisna od faznega zaporedja. Privzemimo simetrični sistem
 D D
 −j120 j120
s pozitivnim faznim zaporedjem: U 1 =230V, U2 =U1e ,U3 =U1e . Potencial zvezdišča je
 2
 3
 U G +U G +U G Ui −V zv
 1 1 2 2 3 3
Vzv = ≅(20,4− j9,3)V, delovna moč pa je P= ≅5339W.
 ∑
 G1 + G2 + G3 i=1 Ri
