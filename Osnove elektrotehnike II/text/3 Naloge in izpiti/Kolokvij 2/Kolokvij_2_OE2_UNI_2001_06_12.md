## p1
OSNOVE ELEKTROTEHNIKE II 12.04.2001
 2. kolokvij
1. Na jedro okroglega preseka 25 cm2, srednje
 dolžine silnic 40 cm, je navito navitje s 400 ovoji.
 Izračunajte izgube pri magnetenju jedra s podano
 histerezno zanko pri amplitudi magnetilnega toka
 1 A in frekvence 50 Hz!
2. V trenutku t = 0 preklopimo stikalo v položaj 2.
 Določite časovni potek napetosti na kondenzatorju
 in napetost po 2 µs po preklopu stikala!
3. Na enosmerno vzbujalno napetost nazivne vrednosti
 20 V je superponirana motnja harmonične oblike z
 amplitudo 20% nazivne (enosmerne) vrednosti.
 Izračunajte delovno moč na priključenem bremenu!
 (R = 40 Ω, XL1= 32 Ω, XL2= 2 Ω, XC= 20 Ω,
 k = 0,375)
4. Določite breme ZB, da se bo na njem trošila največja
 moč! (ω= 5 kHz, C = 10 µF, L= 2 mH,
 R1 = R2 = 10 Ω)
5. Dano trifazno breme priključimo na pozitivni
 simetrični trifazni sistem. Efektivna vrednost
 napetosti trifaznega sistema je 400/230 V. Kolikšno
 napetost izmerimo z idealnim voltmetrom?
## p2
OSNOVE ELEKTROTEHNIKE II 12.06.2001
 2. kolokvij - rešitve
1. Najprej preverimo kolikšno maksimalno magnetno poljsko jakost povzroči v jedru magnetilni tok.
 NImax
 Hmax = =1000 A/m. Vidmo, da je v eni periodi zajeta celotna histerezna zanka. Izgube pri
 lsr
 magnetenju so proporcionalne frekvenci magnetilnega toka, gostoti magnetne energije ter volumnu.
 3 −4
 w= HdB = 2 ⋅1400= 2800 J/m ; P = fwV =50 ⋅2800 ⋅25 ⋅10 ⋅0,4=140 W
 ∫
2. Ob preklopu stikala opazujemo prehodni pojav praznjenja kondenzatorja. Pred vklopom stikala teče tok le
 preko uporovnega napetostnega delilnika (1:1). Tako lahko določimo začetno vrednost napetosti na
 kondenzatorju - UC0 = 2 V.
 duc uc
 Nastaviti moramo diferencialno enačbo za napetost uc. i +i = 0  C + = 0
 c R
 dt R
 λt
 Za rešitev te homogene diferencialne enačbe uporabimo splošno rešitev usp = Ae .
  1 ╖ λt 1
 Dobimo : ⌡λ+ ╕Ae = 0;λ= − .
  RC╣ RC
 S pomočjo začetne vrednosti napetosti na kondenzatorju določimo še konstanto A.
 0
 U(t = 0) = Ae = A = 2 V. Končno je napetost na kondenzatorju:
 t 2
 − −
 RC 1
 uC = 2e V in uC(2 µs) = 2e V =0,27V .
3. Posebej izračunamo moč zaradi enosmernega vira in nato še delovno moč zaradi navideznega izmeničnega
 vira. Kondenzator za enosmerne razmere predstavlja odprte sponke, tuljavi pa kratek stik.
 2
 U
 P 10 W
 − = =
 R
 jXL(−jXC)
 Z = R+ =(40− j40)Ω; pri čemerje XL = XL1 + XL2 +2k XL1XL2 =40 Ω
 jXL − jXC
 2 2
 U 4 j45  Imax ╖ 0,071
 I = = = (0,05 + j0,05) A=0,071e A ; P = R = 40 = 0,1 W ;
 ~ ⌡ ╕
 Z 40+ j40  2 ╣ 2
 P = P + P 10,1 W
 − ~ =
4. Izračunamo Theveninovo nadomestno upornost gledano s sponk bremena:
 R(−jXC) RjXL
 ZT = + = (8− j4)+(5+ j5) = (13+ j) Ω
 R− jXC R+ jXL
 *
 Na bremenu se bo trošila največja moč takrat ko bo ZB = ZT = (13− j) Ω.
5. V ničelnem vodniku zaradi idealnega voltmetra ne teče noben tok. Voltmeter bo izmeril potencial zvezdišča.
 U0 =Z0I0
 1
 Z0 = =(60− j20) Ω
 1 1 1
 + +
 100 − j100 100+ j100
 −j120 j120
 230 230e 230e
 I0 = + + =(4,71+ j0,43) A
 100 − j100 100(1+ j)
 U0 =Z0I0 =(60− j20)(4,71+ j0,43)=(291− j69) V
 UV =U0 =299 V
