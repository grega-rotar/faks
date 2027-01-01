## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 16. junij 2004
 1. Na feromagnetnem jedru, ki ima presek S = 4 cm2 in srednjo B
 dolžino magnetne poti l = 15 cm, je navitje z N = 40 ovoji in tokom B1
 i = 3 cos(100πt s−1) A. Določite povprečno moč histereznih izgub
 v jedru z dano histerezo. (H1 = 600 A/m, B1 = 1 T)
 H1 H
 2. V trenutku t = 0 s odklopimo stikalo. Določite čas t1, ob
 katerem bo imela magnetna energija v polju tuljave le še
 R R
 polovico začetne vrednosti. (R = 1 Ω, L = 100 mH)
 Ug L
 3. Na harmonični generator z napetostjo Ug = 120 V in notranjo Zg
 impedanco Zg = (4 + j3) Ω priključimo:
 (1) kompleksno breme, ki ima tolikšno impedanco Z, da je
 (1) Z: P1
 delovna moč P1 v njem maksimalna, ~
 Ug
 (2) ohmsko breme, ki ima tolikšno upornost R, da je delovna (2) R: P2
 moč P2 v njem maksimalna.
 Določite razmerje moči P1 / P2.
 R L
 4. Določite impedanco vezja.
 R
 (R = 2 Ω, ωL = ωM = 1/ωC = 1 Ω) C
 M
 L
 L
 A
 5. Vezje je priključeno na simetričen trifazni sistem napetosti.
 C
 B
 Efektivna vrednost fazne napetosti je 24 V. Fazno zaporedje
 napetosti je pozitivno. Kolikšno efektivno vrednost toka bo
 C A
 izmeril ampermeter v fazi C, ki ima zanemarljivo notranjo
 impedanco? (R = ωL = 1/ωC = 2 Ω)
 R
 0
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 16. junij 2004, rešitve
 1. Preverimo najprej, če amplituda toka zadostuje pogoju, da
 B
 magnetna poljska jakost v jedru prekorači vrednost H1 (da ima
 B1
 histereza za magnetenje s takšnim tokom sploh smisel):
 NImax
 Hmax = =800A m > H1.
 l
 H1 H
 Površina histereze v B-H diagramu ustreza volumski gostoti
 energije, porabljeni za magnetenje jedra v času ene periode,
 wmag. = HdB = 2B1H1.
 v∫
 Iz površine histereze, frekvence vzbujanja in prostornine jedra sledi moč histereznih izgub:
 1
 Ph = wmag.dv = 2 fSlB1H1 = 3,6 W.
 ∫
 T
 V
 2. Po izklopu stikala velja napetostna enačba −Ug +2Ri (t)+L d i/dt =0, kjer je i tok skozi
 −λt
 tuljavo. Splošno rešitev iščemo z nastavkom i ( t)= Ae +B in dobimo: λ=2R /L in
 B=U R Iz začetnega pogoja i(0)=U0/R sledi še A=U R in rešitev za tok:
 g 2 . g / 2
 Ug −2Rt /L 1 −2Rt /L
 i (t)= 1+e = i(0) 1+e .
 ( ) ( )
 2R 2
 Magnetna energija Wm = Li2 /2 v tuljavi bo v trenutku t1 upadla na polovico začetne vrednosti
 2
 Wm(0) = Li (0), če bo i (t 1) =i(0)/ 2 :
 1 −2Rt /L −2Rt /L L
 1 1
 i ( t1)=i(0)/ 2 = i(0) 1+e ⇒ 2 = 1+e ⇒t1 = − ln 2 −1 ≅ 44 ms.
 ( ) ( ) ( )
 2 2R
 *
 3. (1) Delovna moč P1 bo maksimalna, če bo Z =Zg =(4− j3)Ω:
 2 2
 U Ug
 1 2 1 g
 P1 = Re( Z )I1 = Re( Z) = =450 W.
 2 2 Z +Zg 8Re(Zg)
 (2) Delovna moč P2 bo maksimalna, če bo R= Zg =5Ω:
 2 2
 U Ug
 1 2 1 g
 P2 = RI2 = = =400 W.
 2 2R Zg +R 4 Re(Z )+ Z
 ( g g )
 Razmerje moči je: P1 /P2 ≅1,13.
 4. Zapišimo zančni enačbi:
 RJ1 + jωLJ1 + jωM (J1+ J2)+R (J1+ J2)+ jωL (J1 + J2)+ jωM (J1)=Ug,
 −jJ2/ωC+R (J2 + J1)+ jωL (J2 + J1)+ jωMJ1 =0.
 R L
 Iz druge enačbe sledi zveza J2 = −(1+ j)J1. Če jo
 vstavimo v prvo in tvorimo kvocient Z =Ug J1 ,
 R
 dobimo iskano impedanco: Z =Ug J1 =4Ω. C
 Ug ~ M
 J1 J2
 L
## p3
5. Zaradi neznatne impedance ampermetra sta napetosti tuljave
 in kondenzatorja kar medfazni napetosti UAC in UBC. IC
 Kompleksor I toka v fazi C je:
 IR
 UA−UC UC
 I= + jωC (UB −UC)− . UAC
 jωL R IL UC
 Ampermeter izmeri tok: 32,8 A. 0 UA
 I ≅
 * Iskani tok moremo določiti tudi iz kazalčnega diagrama.
 UBC
 UB
 Kazalec IC +IL je v fazi s kazalcem IR, po absolutni
 vrednosti pa je enak IC+ IL= IC= IL.
 Velja: I= IR + IC +IL = IR + IC =(12+12 3)A≅32,8 A, to je pa tudi vrednost, ki jo
 pokaže ampermeter.
