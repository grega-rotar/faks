## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 20. september 2006
 a
 T
1. V enakostranični trikotni zanki s stranico a = 5 cm je tok I = 3 A. I
 Izračunajte absolutno vrednost gostote magnetnega pretoka
 a a
 a
 v točki T, ki leži v ravnini zanke.
 a
 µ µ0 µ
2. V feromagnetiku permeabilnosti µ= 10−4 V⋅s/(A⋅m), v
 B
 katerem se je pravokotno na smer magnetnega polja
 pojavila razpoka širine d = 1 mm, je gostota magnetnega
 pretoka B = 1 T. Izračunajte magnetno napetost vzdolž T1 T2
 zveznice med točkama T1 in T2. 4d
 d
3. Izrazite induktivnost dvodelnega navitja na tristebrnem jedru, če sta
 magnetni upornosti stranskih dveh magnetnih poti trikrat večji od
 magnetne upornosti Rm srednjega stebra. N
 N
 t = 0 s C
4. Stikalo sklenemo ob času t = 0 s. Izračunajte razmerje med
 napetostma na elementih C in R2 tik ob preteku dveh časovnih
 R2
 konstant polnjenja kondenzatorja.
 Ug R1
 R L
5. Izračunajte impedanco vezja.
 (R = 2 Ω, ωL = ωM = 1/ωC = 1 Ω)
 R
 M
 C
 L
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 20. september 2006, rešitve
1. Pravokotne oddaljenosti točke T do osi tokovnih daljic so enake
 d = √3a / 2. Prispevek toka prve daljice k polju v točki T je:
 µ0I µ0I
Bz1 = (cos(π/3)−cos(2π/3))= . y
 4πd 4πd x d
 π/3
Prispevka druge in tretje tokovne daljice k polju v točki T sta enaka: a
 T
 µ0I µ0I
 I
B = B = − cos(π/6)−cos(π/3) = − 3 −1 . π/3
 z2 z3 ( ) ( )
 2 d
 4πd 8πd
 a
 a
Rezultančno polje je: d
 π/6 1
 d
 µ0I µ0I µ0I
Bz = Bz1 +2Bz2 = − 3−1 = 2− 3 ≅1,86 µT.
 ( ) ( )
 4πd 4πd 4πa 3 / 2 3 a
 2 π/3
2. Ker je magnetno polje pravokotno (normalno) na razpoko, sta gostoti magnetnih pretokov v zraku
in feromagnetiku enaki:B0 = B=1T. Magnetno napetost Θ12 vzdolž zveznice med točkama T1 in T2
določa krivuljni integral vektorja magnetne poljske jakosti. Pri izračunu upoštevamo vzporednost poti
in polja in to, da ima magnetna poljska jakost na četrtini poti vrednostH0 = B µ0, na ostalih treh
 0 /
četrtinah poti pa vrednost H = B µ. Iz povedanega sledi:
 T2
 K K
Θ12 = H ⋅dl =dH0 +3dH 826A.
 ∫
 T1
 φ φ
3. Modelno vezje jedra z dvodelnim navitjem in tokom I podaja
slika. Zaradi simetrije sta toka krajnih vej enaka, tok srednje veje 2φ
pa je njun dvakratnik. Iz zapisa II. Kirchhoffovega zakona sledi:
NI = (3 )φ+ (2φ) = 5 φ ⇒ φ= NI /5 . 3R m R m 3R m
 Rm Rm Rm Rm
Induktivnost L dvodelnega navitja je enaka razmerju magnetnega
sklepa in toka skozi dvodelno navitje:
 2
 Nφ+Nφ 2N NI 2N
 (+)(+)
L= = = . NI NI
 I I 5Rm 5Rm
 duC
4. Za čase t > 0 s veljata enačbi: u2 =Ug in Ug −uC − R1C = 0. Nastavek za rešitev diferencialne
 dt
 λt λt λt
enačbe je uC(t)= Ae +B. Po njegovi vstavitvi v d. e., Aλe CR1+ Ae +B=Ug, sledita konstanti,
 − /τ
λ= −1/CR1 = −1/τ in B =Ug, in splošna rešitev: uC( t) = Ae t +Ug. Časovna konstantna polnjenja
 0
je τ=CR1. Konstanto A določi začetni pogoj uC(0) =uC(t <0) =0: uC(0)= Ae +Ug ⇒ A= −Ug.
 −2
 u (t=2τ) Ug 1−e
 C ( ) −2
Po preteku dveh časovnih konstant je iskano razmerje: = =1−e ≅0,865.
 u 2(t=2τ) Ug
 R L
5. Za vzbujano vezje zapišemo zančni enačbi:
RJ1 + jωLJ1 + jωM (J1+ J2)+R (J1+ J2)+
 R
 + jωL (J + J )+ jωM (J )=U , C
 1 2 1 g
 Ug ~ M
 J1 J2
−jJ2/ωC+R (J2 + J1)+ jωL (J2 + J1)+ jωMJ1 =0.
 L
Iz druge sledi J2 = −(1+ j)J1. To vstavimo v prvo in tvorimo
Ug /J1, kar ustreza ravno iskani impedanci: Z =4Ω.
