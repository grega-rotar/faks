## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 15. junij 2005
 NI
 1. Elektromagnet sestavljata jedro in kotva iz materiala
 permeabilnosti 9800 µ0, skupne dolžine magnetne poti 50 cm
 in preseka 10 cm2. Določite tok v navitju s 100 ovoji, da bo
 sila med jedrom in kotvo 30 N.
 2. Kovinsko palico dolžine 20 cm bomo vrteli s frekvenco 100 Hz
 T2
 B
 pravokotno na magnetno polje gostote 0,1 T. Določite oddaljenost
 osi vrtenja od točke T1, da bo inducirana napetost med točko T1 in
 f
 točko T2 enaka 0,5 V.
 T1
 x = ?
 3. Kondenzator kapacitivnosti 2 µF ima med ploščama razmika t = 0 s
 0,1 mm dielektrik, katerega prebojna trdnost je 2 MV/m. Ob 1 kV +_
 katerem času po vklopu stikala bo prišlo v kondenzatorju do
 2 µF
 preboja? 100 Ω
 300 Ω
 2j Ω
 4. Pri kateri vrednosti impedance Z bremena bo delovna moč
 na njem maksimalna?
 j Ω
 2j Ω Z
 2 Ω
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
2. kolokvij, 15. junij 2005, rešitve
1. Magnetna sila med kotvo in jedrom je Fm = 2(B2 / 2µ0)S. Gostoto B določa enačba: B = µ0µrNI / l,
zato je
 l µ0Fm
I = ≅78,8 mA.
 µ 0µrN S
2. Inducirano napetost med koncema palice določa inducirana poljska jakost Eind. = v × B. Če ima
polje B smer Z osi, imajo diferenciali palice obodno hitrost v ϕ smeri:
B = ezB, v = eϕ2πfr ⇒ Eind. = eϕ×ez 2πfBr = er2πfBr.
Diferencial inducirane napetosti na diferencialu palice je:
duind. = Eind. ⋅erdr = 2πfBrd r.
Inducirana napetost med T1 in T2 ter iskana oddaljenost x sta:
 T2 l −x
 2 2 l uind. 
uind. = duind. =πfB 2 r dr =πfB (l− x) − x =πfBl (l − 2 x) ⇒ x= 1− ≅ 6,02 cm.
 ∫ ∫ ( )  2
 T −x 2 πfBl 
 1
3. Vezju med sponkama kondenzatorja priredimo Theveninovo nadomestno vezje. Napetost odprtih
sponk in notranja upornost vezja sta:
 1 kV
UT = 100 Ω=250 V, RT =100 Ω 300 Ω=75 Ω.
 (100+300) Ω
Napetost na kondenzatorju določa funkcija:
 −/(RTC)
u (t) =UT 1− e t
 ( )
Če ob času t1 izolant prebije, potem velja:
 −1/(RTC)
u (t 1)= Epreb.d =UT 1− e t ⇒
 ( )
 1
t1= RTCln ≅241,4 µs.
 1− Epreb.d /UT 2j Ω
 +
4. Impedančno breme odstranimo in preostalemu vezju
 j Ω
določimo Theveninovo napetost UT, 2j Ω
 U UT
 U
UT = j(2 −1) = (1+ j)U / 4,
 2 Ω _
 2+ j(2+2 −1 −1) Ω
in Nortonov tok IN, ki ga dobimo iz enačb leve,
U =(2+ j2) Ω⋅I1 + j Ω⋅(IN −I1)− j2 Ω⋅(IN −I1)− j Ω⋅I1 =(2+ j2) Ω⋅I1 − j Ω⋅IN,
in desne zanke,
 2j Ω
j2 Ω⋅(IN −I1)+ j Ω⋅I1 =0 ⇒ I1=2IN,
iz česar sledi: I1
 U
U =(4+ j3) Ω⋅I ⇒ I = . j Ω
 N N U 2j Ω
 IN
 (4+ j3) Ω
Notranja impedanca vezja je:
 2 Ω
 IN − I1
Z not.= U T /I N = (0,25 + j1,75) Ω.
Delovna moč na bremenu bo maksimalna, ko bo:
 *
Z = Z not.= (0,25 − j1,75) Ω.
## p3
5. Kazalec toka skozi kondenzator in upor je:
 j90° - j30° j90° - j30°
 UA −UB 230 V(e −e ) e −e
IAB = = =10 A⋅ .
 (23− j23) Ω (23− j23) Ω 1− j
Kazalec napetosti na voltmetru je:
UV =23 Ω⋅IAB +UB −UC ≅(126,3+ j72,9) V.
Voltmeter meri absolutno vrednost efektivnega kazalca, torej 145,8 V.
