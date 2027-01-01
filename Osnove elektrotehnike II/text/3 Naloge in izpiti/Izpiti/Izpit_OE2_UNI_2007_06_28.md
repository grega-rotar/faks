## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. junij 2007
 1. Tračni vodnik vodi tok I. Vertikalno komponento gostote Y
 f = ?
 magnetnega pretoka v točkah na ravnini y = 0 določa izraz:
 I
 µI a+x −a a
 0 X
 By( x)= ln .
 4πa a−x
 Izrazite magnetni pretok φskozi desno polovico traku na dolžini l. (Nedoločeni integral
 logaritemske funkcije je ln x dx= xlnx−x+konst.)
 ∫
 2
 2. Trdomagnetni vložek (dolžine lm =5 mmin preseka A = 2 cm ) z dano B−H karakteristiko
 in mehkomagnetni jarm (preseka A, dolžine ls =12 cm in relativne permeabilnosti µ r =1270)
 ter zračna reža dolžine δ=2 mm oblikujejo magnetni tokokrog. Kolikšna je magnetizacija M
 v trdomagnetnem vložku? (Stresanje polja ob reži je zanemarljivo.)
 B/T
 A
 ls / 2
 1,2
 0,8
 lm d
 0,4
 ls/2
 O
 H/(kA/m) −800 −400
 a a
 3. Vzporedna dvovoda dolžine l = 1000 m iz žic I2
 y2 = ?
 polmerov r = 10 mm vodita toka I1 = 500 A in
 I2
 I2 = 250 A. Izračunajte magnetni sklep ψ2
 zgornjega dvovoda, če je razdalja a = 100 mm.
 a
 r
 I1 I1
 t = 0 s
 4. V trenutku t = 0 s sklenemo stikalo. Določite časovno
 odvisnost toka skozi tuljavo po sklenitvi stikala.
 R R
 Ug L
 5. Primarno navitje idealnega transformatorja z N = 50 ovoji je i1 (t)
 1
 priključeno na harmonični vir napetosti u g(t)=400cos(300t /s) V,
 na sekundarno stran z N2 = 20 ovoji pa je priključen grelec upornosti ug (t) R
 N1 N2
 R = 40 Ω. Določite delovno moč grelca in primarni tok i1(t).
 −7 V s
µ0 = 4π ⋅10 Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/~oe.
 A m
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 28. junij 2007, rešitve
1. Iskani magnetni pretok je enak ploskovnemu integralu gostote pretoka skozi pravokotno ploskev,
ki sovpada z desno polovico traku na dolžini l:
 a a a
 µ0Il a+x µ0Il
φ= By( x )l dx= ln dx= (ln(a+x)−ln(a−x) )dx
 ∫ ∫ ∫
 0 4πa 0 a−x 4πa 0
 µ0Il a µ0Il
φ= [(a +x)ln(a + x) −(a + x) +(a − x)ln(a − x)− (a −x)] = ln 2.
 0
 4πa 2π
2. Za magnetni tokokrog zapišemo napetostno Kirchhoffovo enačbo,
 B B
H m lm + H Fe ls+ Hδδ=0 ⇒ H m lm + ls+ δ=0, in enačbo trajnega magneta
 µ rµ0 µ0
 H0
Hm = −H0 + B, kjer sta H0 =800 kA/m in B0 =1,2 T. Ko enačbi združimo, dobimo:
 B0
 H 0 lm
B= ≅0,8 T. Magnetizacijo v trdomagnetnem vložku določimo iz gostote B in
 H0 ls δ
 lm + +
 B0 µ rµ0 µ0
 H0
jakosti Hm: M = B/µ0 −Hm = B/µ0 +H0 − B≅903 kA/m.
 B0
 a
3. Lastna induktivnost drugega dvovoda je
 I2 I2
 µ0l1 a µ0l1 
 r
L2 = +ln = +ln10 , medsebojna
   
 π 4 r π 4 
induktivnost dvovodov pa je D12
 D21
 µ0l D1 2D21 µ0l 2a ⋅a µ0l d21
L21 = ln = ln = − ln 5. d12
 2π d1 2d21 2π 5a⋅ 2a 2π
K sklepu drugega dvovoda prispevata toka obeh:
ψ 2 = L2 I2 +L2 1 I1 ≅175 mWb.
 I1 I1
4. Po vklopu stikala velja napetostna enačba Ug =Ri+L d i/dt, kjer je i tok skozi tuljavo. Splošno
 −λt
rešitev iščemo z nastavkom i (t)= Ae +B in dobimo: λ= R /L in B=U R Iz začetnega pogoja
 g / .
 Ug Rt /L
i(0) =Ug (2 R) sledi še A= −U R in rešitev za tok: i (t)= 2−e− .
 g (2 ) ( )
 2R
5. Kompleksor primarne napetosti je U1 =Ug =400 V, kompleksor
 I1 I2
sekundarne pa določimo iz napetostnega razmerja transformatorja
n = N1 /N2 = 2,5: U2 =U1 /n =160 V. Delovna moč grelca priključenega na
 Ug U1 U2 R
 2
 U2
sekundar je P= =320 W. Sekundarni tok (oz. tok skozi grelec) je
 2R
I2 = −U2 /R = −4 A, primarnega pa določimo iz tokovnega razmerja:
I1 = −I2 /n =1,6 A ⇒ i1 ( t)=1,6cos(300t /s) A.
