## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. januar 2003
 −
 1. Elektron z elektrino Q=−1.6⋅10 19 As, maso B y
 −31 R
 m=9.1⋅10 kg in hitrostjo v =6 ⋅107 m/s vstopi v
 z x
 območje homogenega magnetnega polja širine l = 2 cm na
 K
 h2
 višini h 0.5 cm. Vektor B ima le z komponento. R
 1 =
 K
 Določite velikost B in smer (+eKz ali −eKz), da bo delec iz
 območja magnetnega polja izstopil na višini h2 =1 cm!
 h1 m
 v
 l
 2. V linearnem feromagnetiku permeabilnosti
 −4 µ µ
 µ0
 µ=10 V ⋅s A ⋅m se je pojavila razpoka širine
 d =1mm. Magnetno polje v feromagnetiku je B
 homogeno; velikost polja je B =1T, njegova smer pa
 je pravokotna na razpoko. Kolikšna je magnetna
 napetost med točkama T1 in T2, ki sta med seboj T1 T2
 oddaljeni za 4d?
 d
 i(t)
 3. Kolikšno efektivno vrednost inducirane napetosti
 bo izmeril voltmeter v pravokotno lomljeni a
 prevodni zanki, ki leži na ravnini skupaj z ravnim
 a 1 m a
 dolgim tokovodnikom s tokom
 -1
 i ( t) / A= 400sin((1000 s ) t)?
 a
 V
 a a a a a
 n N 2 3
 1 N
 4. Izračunajte vhodno impedanco dvopola!
 N1 N2
 Z ? 1 Ω
 -j Ω
 5. Določite časovni trenutek t1 >0,ob katerem bo We(t1) = 0,
 t 0 1 MΩ We
 če ob trenutku t =0 vključimo stikalo, pred tem pa je bil
 10 V
 +
 kondenzator naelektren z nabojem Q0 =100 µC, kot kaže
 + 10 µF
 označba polaritet!
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. januar 2003
Rešitve
1. R
 2
 K mv a a
   2 2 2 c
 B = R = +c a = (∆h) +l c = tanα⋅ l
   h2
 Q R 2 2 R
 l K K K
 −3 a
 tanα= ∆h =h2 −h1 B ≅8,03 ⋅10 T, vektor B ima smer +e z .
 h α
 ∆
 h1
2. Ker je magnetno polje pravokotno na mejo feromagnetik-zrak (mejo razpoke), je gostota
 magnetnega pretoka v zraku B0 enaka kot v feromagnetiku: B0 = B =1T. Magnetna napetost Θ12
 med točkama T1 in T2 je enaka krivuljnemu integralu magnetne poljske jakosti med tema točkama:
 T2
 K K
 Θ12 = H ⋅dl . Integral najlažje izračunamo, če kot krivuljo, po kateri integriramo, izberemo
 ∫
 T1
 daljico med omenjenima točkama, ker je magnetno polje tangencialno na to daljico. Magnetna
 poljska jakost ima na tej daljici dve različni vrednosti:
 • v feromagnetiku: H = B µ=10kA m,
 • v zraku: H0 = B0 µ0 796kA m.
 Dolžina daljice v feromagnetiku je (4d −d)=3d, v zraku pa d.
 T2
 K K
 Θ12 = H ⋅dl = H ⋅3d +H0⋅d  826A
 ∫
 T1
3.
 2a 3a
 µ0i µ0i µ0i µ0ia 3
 B( ρ)= , φ= 5a⋅dρ+ 2a⋅dρ= 5 ln 2+2 ln
  
 ∫ ∫
 2πρ 2πρ 2πρ 2π 2
 a 2a
 dφ µ0a  3 -1
 ui = − = − 5 ln 2+ 2 ln ⋅(400 A) ⋅(1000 s ) cos 1000t
  
 dt 2π 2
 µ0a  3 -1 1
 UV = 5 ln 2+2 ln ⋅(400 A) ⋅(1000 s ) ≅ 0.242 Vef
  
 2π 2 2
4.
 U I1 I2
 Z = , U =U − jXC(I +I ) , U − jXC(I +I )+RI =0
 1 1 2 2 1 2 2
 I1
 U1
 1
 U2 = U1 , I2 = −nI1 U
 2
 n R
 U
 1
 U1−(j Ω)(I1−3I1)−3 ⋅(1 Ω)I1 =0 ⇒ U1 =3⋅(3 Ω− j2 Ω)I1
 3
 -jXC
 U =(9 Ω− j6 Ω− j1 Ω−3 ⋅( −j1 Ω))I =(9 Ω− j4 Ω)I ⇒
 1 1
 Z = (9− j4) Ω
## p3
5.
 Q0
 uc(t <0)= =10 V
 C 1 MΩ
 10 V
 -Q
 dQ d duc +
 uc
 t >0: Ric +uc +10 V=0 , ic = = (Cuc)=C +Q
 dt dt dt
 ic
 duc duc uc +10 V
 RC +uc +10 V=0 ⇒ =−
 dt dt RC
 uc t
 duc dt duc dt uc +10 V t
 = − ⇒ = − ⇒ ln = − ⇒
 u +10 V RC ∫ u +10 V ∫ RC 20 V RC
 c 10 V c 0
 −t RC
 uc ( t) =(20 V)e −10 V , τ= RC =10 s
 −t τ 20 V
 1
 We ( t1) =0 ⇒ u c( t1)=0 ⇒ (20 V)e −10 V =0 ⇒ t1 =τ ln ≅ 6.93 s
 10 V
