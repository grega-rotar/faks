## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 20. junij 2006
 1. Vzdolž dvovoda s tokom I = 200 A se razteza polkrožno φ = ?
 zaobljen trak dolžine l = 10 m. Izračunajte magnetni pretok
 φskozi trak.
 I I
 20 40 cm 20
 2. S kratkotrajno sklenitvijo stikala smo feromagnetno jedro
 ls
 srednje dolžine ls = 0,3 m namagnetili in nato v reži širine
 δ= 1 mm izmerili gostoto magnetnega pretoka B = 0,6 T.
 δ
 Izračunajte srednjo vrednost M magnetizacije v jedru.
 + −
 i ( t)
 i[kA]
 3. V vodniku v ravnini pravokotne zanke
 se pojavi tokovni impulz trikotne 100
 oblike. Koliko toplote se sprosti na 2 cm
 1 cm
 uporu, če pojav samoindukcije 50 4 cm
 zanemarimo?
 1 2 t[ µs]
 2 Ω
 j2 Ω
 4. Pri kateri vrednosti impedance Z bremena bo delovna
 moč na njem maksimalna?
 j Ω
 j2 Ω Z
 Ug
 2 Ω
 5. Določite kapacitivnost kompenzacijskih kondenzatorjev v trikotni vezavi, ki bodo povsem
 kompenzirali jalovo moč trifaznega motorja 3 ×400 Ve f /50 Hz, P = 75 kW, cosϕ= 0,85.
Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 20. junij 2006, rešitve
1. Za magnetni pretok polja ravnega tokovodnika skozi vzporeden trak sta pomembni oddaljenosti
robov traku do tokovodnika. Pri danem traku sta (za vsak tokovodnik) ti razdalji enaki 60 in 20 cm.
Iskan pretok φ oblikujeta dva enaka prispevka, zato je
 0I 40+20
φ=2l µ ln ≅879 µV.s.
 2π 20
2. Po razklenitvi stikala velja za vektor magnetne poljske jakosti vzdolž jedra in reže enačba
 JJK K JJK JK JJK
 H ⋅dl =0. Če upoštevamo definicijsko enačbo H = B/µ0 −M in privzetek, da je magnetno polje
v∫
L
tangentno vzdolž jedra in reže, ter to, da je gostota magnetnega pretoka v reži in jedru enaka, sledi:
 B  B B 0,6 0,301
 −M ls + δ=0 ⇒ Mls = (ls+δ) ⇒ M = ≅ 480 kA m.
 −7
 µ0 µ0 µ0 4π⋅10 0,300
 
3. Inducirano napetost v pravokotni zanki določa Faradayev zakon:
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
4. Najprej določimo kazalec Theveninove napetosti med sponkama A in B, ko je I 2 =0:
UTh =(j2− j)I1 Ω= jI1 Ω= jUg / (2+ j2+ j2−2 ⋅j)= jUg / (2+ j2), j2 Ω
 A
nato pa še kazalec kratkostičnega Nortonovega toka med A in B:
 j Ω
(2+ j4− j2)I1 Ω+ (−j2+ j)I2 Ω=Ug,
 I1 I2
 U
 g
j2I2 + (−j2+ j)I1 =0⇒ IN = I2 = . j2 Ω
 Ug
 (4+ j3) Ω 2 Ω
Razmerje obeh vrednosti je Znot vezja med A in B:
 B
Znot =UTh / IN = (0,25+ j1,75 )Ω. Delovna moč na bremenu bo maksimalna, kadar bo njegova
 *
impedanca enaka konjugirani vrednosti notranje impedance: Z = Znot =(0,25− j1,75 )Ω.
5. Dodani kondenzatorji morajo kompenzirati jalovo moč motorja Q= Ptanϕ. Vsak izmed
kondenzatorjev kompenzira tretjino moči, ker pa so napetosti na kondenzatorjih v vezavi trikot enake
medfaznim, je vrednost kapacitivnosti:
 Q/3 Ptanϕ P 1
C = = = −1≅308 µF.
 2 2 2 2
 ωUm-f 3ωUm-f 3ωUm-f cos ϕ
