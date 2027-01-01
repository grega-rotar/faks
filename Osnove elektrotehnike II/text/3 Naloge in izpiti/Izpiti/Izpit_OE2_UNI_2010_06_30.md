## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 30. junij 2010
 Y
 1. Polkrožni žleb polmera a = 10 cm in tanek vodnik oblikujeta
 nesimetričen dvovod dolžine l = 30 m. Električni tok skozi I
 njiju je I = 20 A. Določite vektor magnetne sile na vodnik. X
 a
 I
 2. Magnetno strukturo tvorijo jedro s kotvo preseka S = 15 cm2,
 φ1
 špranji dolžine δ= 1 mm, trajni magnet s fluksom φ2 = 1,5 mWb I
 δ
 in navitje z N = 200 ovoji. V režah je absolutna vrednost gostote
 N
 magnetnega pretoka B3 = 1,2 T. Pretok φ3 ima pozitivno φ2 S
 vrednost. Jedro in kotva sta magnetno idealno prevodna.
 φ3
 Izračunajte tok I v navitju in magnetni pretok φ1.
 3. Tristebrno jedro preseka S = 20 cm2 ima navitji
 φ1 φ2
 z N1 = 200 in N2 = 30 ovoji na stranskih in režo
 i1 φ3
 dolžine δ= 2 mm na srednjem stebru. Navitji sta i2
 u δ N2
 +− N1
 idealno električno prevodni, odseki jedra pa
 idealno magnetno prevodni. Primarno navitje je
 S
 priključeno na vir harmonične napetosti z
 amplitudo Um = 300 V in krožno frekvenco ω= 300 s−1. Izračunajte amplitudo toka i2 v
 sekundarnem navitju.
 R1
 4. Podatki vezja so sledeči: Ug = 1200 V, R1 = R2 = 30 Ω in
 L = 2 H. Ob trenutku t = 0 s razklenemo stikalo. R2
 Določite časovno odvisnost napetosti uL po razklenitvi t = 0 s
 L
 stikala.
 uL
 5. RLC vezje vzbuja harmonični napetostni vir z
 amplitudo Um = 300 V; ostali podatki so: R = 40 Ω, L
 ωL = 1/ωC = 30 Ω. Izračunajte delovno, jalovo in
 navidezno moč bremena. u
 R
 C
 breme
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 30. junij 2010, rešitve
 Y
1. Absolutna vrednost odbojne magnetne sile dFm na tanek vodnik je:
 2
 μ0I ( I/ π)dα μ0I ldα
dFm = l= ⇒
 2
 2πa 2π a
 I dFm
dFmx = dFm cosα, dFmy = dFm sin α. α
 a X
Integral sil dFmx da vrednost nič, integral sil dFmy pa: dα
 π 2 π 2
 μ0I l μ0I l
F = dF = sinα dα= ≅15,3 mN. I
 my my 2 2
 ∫ ∫
 2πa πa
 0 0
2. Iz integrala magnetne jakosti skozi jedro s kotvo in režo sledi zveza ⋅dl=2B3δ /μ0 = NI
 v∫H
oziroma I =2B3δ /μ0N ≅9,55 A. Pretok φ1 sledi iz neizvornosti: φ1 =φ3 −φ2 =B3S −φ2 =0,3 mWb.
3. Ker je desno navitje idealno in v kratkem stiku,
 φ1 φ2
 dφ2
u2 = N2 =0, vzbujanje pa harmonično, je
 dt i1 φ3
 i2
 u δ N2
φ2 =0 ⇒φ1 =φ3. Z integralom magnetne jakosti skozi +− N1
idealno magnetno prevodno jedro in režo dobimo
 ⋅dl=φ 3δ /μ0S = N 2 i2. Za primarni tokokrog velja S
v∫H
 dφ1 dφ3 μ0N1N 2S i2
u1 = N1 = u= N1 = d . Zaradi harmoničnosti sta amplitudi Um in I m2 napetosti u in
 dt dt δ dt
 ωμ0N1N 2S Umδ
toka i2 v sledečem odnosu: Um = Im2 ⇒ Im2 = ≅133 A.
 δ ωμ0N1N 2S
4. Po razklenitvi stikala je v zanki tok i, ki ima začetno vrednost i(0 + )=Ug /R1,ta pa je zaradi tuljave
tolikšen kot pred t =0 s. Zaradi R1 = R2 velja za ta tok enačba
Li′ + 2R1i =Ug.Rešitev homogenega dela ima eksponentno
 R1
obliko, partikularna rešitev pa ustreza toku po izteku
prehodnega pojava. Nastavek za iskani tok je: R2
 Ug −t /T L
 t = 0 s
i= + Ae ,kjer je T = . Iz začetne vrednosti sledi
 L
 2R1 2R1 i
 Ug Ug Ug Ug −t /T uL
A= − = in tudi tok: i ( t)= 1+e .
 ( )
 R1 2R1 2R1 2R1
 −t /T −30 t/s
Napetost uL določa, glede na oznake, zveza uL = −Li′, torej uL(t) =Uge =1200 e V.
 1 Ω 5 Ω 4−
5. Admitanca bremena je: Y = = = = j3 Ω.
 1 1 18(4+ j3) 90
 jωL+ j30+
 1/R + jωC 1/ 40 + j/30
 1 ∗ 2
Kompleksna moč je S = P+ jQ= 2Y Um =(2000+ j1500) VA. Delovna moč je 2 kW, jalova je
 2 2
1,5 kvar in navidezna moč S = P +Q je 2,5 kVA.
