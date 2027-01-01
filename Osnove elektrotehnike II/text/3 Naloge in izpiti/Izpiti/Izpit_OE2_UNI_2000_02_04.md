## p1
OSNOVE ELEKTROTEHNIKE 2
 IZPIT (UNI), 4.2.2000
1. Delec z maso 2.10-22 kg in naelektren z Q=1.10-12 C
 lz
 `elimo usmerjati s spreminjanjem magnetnega polja v
 re`i magnetnega jedra za kot do ±900. Delce
 usmerjamo pravokotno in v sredino zra~ne re`e preseka
 1 cm2 s pomo~jo pospe{evalnika napetosti U=10 kV. V
 katerem obsegu moramo spreminjati ampereske ovoje I.N
 (N.I) na navitju jedra? (µ(jedra)=2.10-3 H/m, µ0=4π.10-7
 H/m, a=1 cm, δ=1 mm, lz=15 cm).
 v Q
 a
 a
2. Izra~unajte medsebojno induktivnost M med dvema
 vzporednima dvovodoma na sliki, ~e sestavljata prvi
 dvovod `ici A in A', drugi dvovod pa `ici B in B'. Dol`ina
 dvovodov je 1 km, razdalja med `icama dvovoda a pa 1m!
3 V prostoru x>0 z µ1=2.µ0 je gostota magnetnega pretoka
 ! ! !
 B1 = (1x.0,5+ 1y.0,1) T , v prostoru x<0 pa je µ2=µ0. Koliko je gostota magnetnega pretoka za
 ! !
 4
 x<0, ~e je gostota ploskovnega toka na meji enaka G = 2.10 .1y A/m?
 u[V]
4. Idealni harmonski vir s potekom napetosti,
 prikazanim na sliki, priklju~imo na vezje,
 5V
 sestavljeno iz zaporedne vezave upora R1=1
 kΩ in vzporedne vezave upora R2=1 kΩ ter
 kondenzatorja C=1 µF. Izra~unajte in
 skiciraje ~asovni potek napetosti na uporu R1. 1 ms t [ms]
 5W -j10W
5. Dolo~ite delovno mo~, ki se tro{i v vezju, ki je priklju~eno na
 harmonski generator efektivne napetosti Uef=100V!
 -j20W
 20W
 Uef =100V
 10W
## p2
RE[ITVE IZPITA IZ OSNOV ELEKTROTEHNIKE 2 (UNI), 4.2.2000 2.
 ΨBB' ΦB
1. Z izena~enjem kineti~ne in potencialne energijo naelektrenega delca M = = 2
 IA IA
 dolo~imo hitrost delca. Iz izena~enja centrifugalne in magnetne sile
 izra~unamo potrebno polje v re`i za maksimalen odklon 900. Iz µ.I
 0 A
 B=
 amperovega zakona dolo~imo potrebno {tevilo amperskih ovojev na
 2πr
 jedru.
 r2
 2
mv 2Q.U µ0.IA
 6
 =Q.U ⇒ v = =10.10 m/s .dr .l
 ∫
 2 m r 2πr .l
 1 µ0 −4
 2 M =2 = .ln( 2)=1,386.10 H
 mv mv
F F ; QvB B 0,4 T IA π
 cf = m = δ ⇒ δ = =
 r Qr
NI H .dl H .l H . 4. Zapi{emo skupno impedanco vezja in izra~unamo tok skozi vezje, iz
 = = z z+ δδ
 !∫
 toka pa napetost na uporu R1:
 B Bz Bδ
 δ UR1 = I .R1=U .Y .R1
Hδ = , Φ z = Φδ ⇒ Bz = Bδ ⇒ Hz = =
 µ0
 µz µz u[V]
 −j90 2π 2π 3 -1
 U =5e ;ω= = =1,57.10 s
 −2 −3 5V
 B B  l δ  15.10 10  T 4ms
 δ δ z
NI = .lz+ .δ= Bδ. + =0,4 3 + 7 A =348,31A −3
    − −  3,6V
 2.10 4 10 YRC =G2 + jωC =(1+ j1,57)10 S
 µz µ0 µz µ0   π  uR
 1
Potrebujemo ± 348,31 A ovojev. 1 ms t [ms]
 ZRC = =(288,61− j453,12)Ω f
 YRC
3. Uporabimo mejne pogoje za normalno komponento gostote mag. Z = R1 +ZRC = (1288,6− j453,12)Ω = Ω
 pretoka in tangencialni komponenti jakosti mag. polja. Izra~unamo −j90
 5e .1000 -j70,63
 UR1 =U .Y .R1 = =3,66e V
 poznane vrednosti, ostale pa dolo~imo iz podanih komponent tokovne −j19,37
 1366e
 obloge na meji. 3 0
 uR( t)=3,66.cos(1,57.10 t−70,63 ) V
 0,5 0,5
Bn1 = Bn2 ⇒ B1x = B2x =0,5 T ⇒ H1x = ; H2x = 3 0
 2 uR( t)=3,66.sin(1,57.10 t+19,37 ) V
 µ0 µ0
" " " " " "
G =1n×(H1−H2) ; 1n =1x
 B1y
H1y = = 0,1 ; H1z =0 5.
 µ1 2µ0 2
 * U  2 *
" " " 0,5 0,5 " 0,1 "
 P=Re S =ReU .I = Re =U .ReY 
H −H =1 ( − )+1 ( −H )+1 (0−H ) [ ]  *
 1 2 x y 2y z 2z    
 2 2 Z
 µ0 µ0 µ0  
 Z =10− j10+20 (−j20)+5=15− j10+(10− j10)=25− j20Ω
 " " "
 1x 1y 1z
 " " " 0,05
 * * 25− j20
(G x,G y,G z)= 1 0 0 =1x (0)−1y (0−H2z)+1z ( −H2y) Z (25 j20) Y S
 = + Ω ⇒ = 2 2
 µ0
 −0,25 0,05 25 +20
 −H2y 0−H2z
 µ0 µ0 2 25
 P =100 . 2 2 =243,9 W
 4 0,05 25 20
 +
H2z =2.10 A/m ; H2y=
 µ0
##" " " "
 4
H 2 =(1x .0,5 +1 y.0,05 +1z .2.10 .µ0) /µ0 A/m
#" ##" ##" " " "
B2 =µ2.H2 =µ0.H2 =(1x .0,5 +1 y.0,05 +1z .0,025) T
