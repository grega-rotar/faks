## p1
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 6. 6. 2024
 c
 a
1. Izračunajte medsebojno induktivnost med vodnikom in zanko
 (𝑎 = 2 cm, 𝑏 = 2 cm, 𝑐 = 4 cm). b
 i
2. Izpeljite izraz za magnetno energijo v bakrenem cevnem vodniku dolžine 𝑙,
 a
 polmerov 𝑎 in 𝑏 s tokom 𝑖.
 b
 2j Ω
3. Pri kateri vrednosti impedance Z bremena bo delovna
 moč na njem maksimalna? j Ω
 2j Ω Z
 2 Ω
 A
 −j 23 Ω
4. Fazne napetosti določajo efektivni kazalci UA = 230 ej90° V, B
 UB = 230 e−j30° V in UC = 230 e−j150° V. 23 Ω
 Kolikšno efektivno vrednost napetosti meri voltmeter?
 C
 V
 0
 t = 0 s
 1 kV +_
5. Kondenzator kapacitivnosti 2 µF ima med ploščama razmika
 2 µF
 0,1 mm dielektrik, katerega prebojna trdnost je 2 MV/m. Ob
 100 Ω
 300 Ω
 katerem času po vklopu stikala bo prišlo v kondenzatorju do
 preboja?
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
## p3
OSNOVE ELEKTROTEHNIKE II (UN)
2. kolokvij, 6. 6. 2024, rešitve
1. Induktivnost določa pretok polja toka v vodniku skozi zanko:
 𝜙zan. = 𝜇0𝑖vod.𝑐 ln 𝑎 + 𝑏 ⇒ 𝐿zan.−vod. = 𝜙zan. = 𝜇0𝑐 = 5,55 nH
 2π 𝑏 𝑖vod. 2π ln 𝑎 +𝑏 𝑏
2. Za magnetno polje na oddaljenosti 𝜌 od osi je odgovoren tok 𝑖(𝜌), torej tok znotraj krožnice
 z radijem 𝜌:
 𝜇0𝑖
 𝐵𝜑(𝜌) = 𝜇0
 2π𝜌 𝑖(𝜌) = 2𝜇π0𝜌 ቆ𝜌𝑏2 − 𝑎2 𝑖ቇ = 2π(𝑏2 − 𝑎2) ቆ𝜌 − 𝑎𝜌2ቇ
 𝑏 𝑏
 𝐵𝜌2 𝜇0𝑙𝑖2
 𝑊m = න 2π𝜌𝜌d𝜌 = =
 𝑎 𝑎
 2𝜇0 4π(𝑏2 − 𝑎2)2 න ቆ𝜌3 − 2𝑎2𝜌 + 𝑎𝜌4ቇd𝜌
 𝜇0𝑙𝑖2
 − 𝑎2(𝑏2 − 𝑎2) + 𝑎4 ln 𝑏
 4π(𝑏2 − 𝑎2)2 ቆ𝑏4 −4 𝑎4 𝑎ቇ
 U
3. Impedančno breme odstraUnim=o in preostalemu ve−zju d=olo+čimUo Theveninovo napetost UT,
 + + − −
 T
 j(2 1) (1 j) /4,
 2 j(2 2 1 1)
 U = + ⋅I + ⋅I −I − ⋅ I −I − ⋅I = + ⋅I − ⋅I
 in Nortonov tok IN, ki ga dobimo iz enačb leve,
 1 N 1 N 1 1 1 N
 2j Ω
 (2 j2) Ω j Ω ( ) j2 Ω ( ) j Ω (2 j2) Ω j Ω ,
 ⋅ I −I + ⋅I = ⇒ I = I +
 in desne zanke,
 N 1 1 1 N
 j Ω
 j2 Ω ( ) j Ω 0 2 , U 2j Ω UT
 U
 iz česar sledUi: = + ⋅I ⇒ I = 2 Ω _
 +
 N N
 (4 j3) Ω . 2j Ω
 (4 j3) Ω
 I1
 Z =U I = +
 Notranja impedanca vezja je:
 not. N j Ω
 U 2j Ω IN
 (0,25 j1,75) Ω.
 T /
 Z=Z = −
 Delovna moč na bremenu bo maksimalna, ko bo: 2 Ω IN − I1
 *
 not.
 (0,25 j1,75) Ω.
 − −
 UA−UB − −
4. Kazalec toka skozi kon=denzator in u=por je: = ⋅
 IAB j90° j30° j90° j30°
 − − −
 230 V(e e ) e e
 10 A .
 (23 j23) Ω (23 j23) Ω 1 j
 U = ⋅IAB +UB −UC ≅ +
 Kazalec napetosti na voltmetru je:
 V
 23 Ω (126,3 j72,9) V.
 Voltmeter meri absolutno vrednost efektivnega kazalca, torej 145,8 V.
## p4
5. Vezju med sponkama kondenzatorja priredimo Theveninovo nadomestno vezje.
 Napetost odprtih spo=nk in notranja uporn=ost vezja sta=: =
 U R
 T 1 kV T
 100 Ω 250 V, 100 Ω 300 Ω 75 Ω.
 (100+300) Ω
 − R C
 Napetost na kondenzatorju določa funtkc=ijUa: −
 ( )
 /( T )
 T
 ( ) 1 e t
 − R C
 Če ob času t1 izola=nt preb=ije, pot−em velja: ⇒ = ≅
 u t E d U ( ) t R C
 1/( T )
 −E d U
 1 preb. T 1 T 1
 ( ) 1 e t ln preb. T 241,4 μs.
 1 /
