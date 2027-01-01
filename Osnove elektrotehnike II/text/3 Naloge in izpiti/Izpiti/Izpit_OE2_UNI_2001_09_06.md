## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 6.9.2001
 1. Tokovna zanka kvadratne oblike vodi tok 10 A. Kolikšna je gostota magnetnega pretoka v oglišcu zanke?
 Stranica zanke meri 5 cm.
 y
2. Trovod dolžine 10 km je sestavljen iz dveh vodnikov
 2I/3
 krožnega preseka, ki vodita tok 2I/3 in I/3 v eno smer ter iz I/3
 I
 tokovnega traku, ki vodi tok I v nasprotno smer. Kolikšen je
 magnetni pretok skozi trak v smeri osi y? (I=10A) x
 1,5cm 1cm 1,5cm 3cm 1,5cm 1cm
 A
 3. Kolikšna je magnetna energija v zracni reži magneta, ce je lz
 2
 I1=10 A, N1=100, I2=5A, N2=400, lz=40 cm, δ=1mm, A=1 cm,
 -1
 :z=10 Vs/Am?
 I N
 1 1
 4. Dolocite kompleksno upornost Zb pasivnega vezja tako, da
 bo na njej najvecja delovna moc!
 5. Levi kondenzator je v stacionarnem stanju v položaju 1. Desni
 kondenzator je prazen. Preklop izvršimo pri casu t=0s. Dolocite
 cas t1, ko bo napetost na desnem kondenzatorju polovica napetosti
 na levem! (Ug=10V, R1=1kΩ, R2=5kΩ, C=1µF)
I N 2
2
2
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 6.9.2001, Rešitve
1. Na gostoto mag. pretoka vplivata le stranici, ki nista v stiku z 3. Upoštevati je potrebno, da navitji povzrocata skozi jedro fluks v
 oglišcem. nasprotnih smereh:
 µ I µ I
 0 0
B = .(cos(π /2)−cos(3π/4)) +(cos(π /4)−cos(π /2))= 2
   Bl B
 4πa 4πa δ
 I 2N2 −I1 N1 = Hz ⋅lz +Hδ ⋅δ = ⋅lz + ⋅δ
 −7
 µz µ0
 4π10 Vs/Am ⋅10A −6 2
B = 2 28,3 ⋅10 Vs/m
 −2 ;
 4π 5.10 m B B  l δ 
 δ δ z
 = ⋅lz + ⋅δ = Bδ + ⇒ Bδ ≈1,25T
  
 µz µ0 µz µ0
  
 2 2 2
 Bδ 1,25 T −4 2 −3
2. Fluks tokovnega traku skozi trak je enak nic, zato je potrebno
 Wδ = wδ .V = ⋅Aδ = ⋅10 m ⋅10 m 62mJ
 −7 ;
 upoštevati le vodnika krožnega preseka, ki ju pri izracunu lahko 2µ0 2 ⋅4π10 Vs/Am
 smatramo kot tokovni premici.
 4. Dolocimo vhodno upornost impedance vezja med sponkama
 uv uv uv uv v bremena Zb ter s konjugacije dolocimo vrednost upora:
Φ = B.d A = (B1 + B2) ⋅(1ydx '⋅dz) =
 ∫ ∫
 A A
 10km 7cm
 I1(25+ j20)+(I1 −I2)⋅j10+I2 ⋅j2 +(I1− I2)⋅ j4+ I1⋅ j4=0
 v µ02 I / 3 v µ0I / 3 v
= (−1y +1y )(1ydx' ⋅dz) =
 ∫ ∫ I2(−j10+ j40)+(I2 −I1). j10−I2 ⋅j2−(I2− I1)⋅ j2−I1⋅ j4=U U
 2π x' 2π x '
 0 2,5cm
 µ0I  2 1 7
= − + ln .10km= I2⋅ j12
   I (25+ j38)−I . j12=0 ⇒ I =
 1 2 1 I2
 2π  3 3 2,5 I1
 (25+ j38)
 -7
 4 π10 Vs/Am ⋅10A 1 7 4 I1(−j12)+I 2j36=U
= (− )ln .10 m=-6,86mVs
 2π 3 2,5 j12(−j12)  U
 I2. + j36 =U ⇒ Zvh = =(1,56− j29,9) mΩ
  
 (25+ j38) I
   2
 *
 Zb =Zvh =(1,56− j29,9) mΩ
## p3
5. Za lažjo predstavo vzemimo, da predstavlja C1 levi, C2 pa desni
 kondenzator ter oznacimo napetosti in tok v nasprotni smeri urinega
 kazalca:
 + −
uC (t =0 )=uC (t=0 )=Ug
 1 1
uC (t → ∞) = −uC (t → ∞)=Ug / 2
 1 2
 +
uC (t =0 )=0V
 2
 +
i(t =0 )= −Ug /R2 , i(t→∞)=0A
 d
uC +uC +uR =0 /
 1 2 2
 dt
i(t) i(t) di(t) −t /τ
 + + R2 = 0⇒i(t) = −Ug /R2 ⋅e
 C1 C2 dt
 C1C2
τ = R2 ⋅ = R2C / 2
 C1+C2
 Ug
 −t /τ
uC (t) = − (1−e )
 2
 2
 U g −t /τ
uC (t)= −uC −uR = (1+e )
 1 2 2
 2
 Ug t / Ug t /
 −1 τ − 1 τ
uC (t=t1 ) = −uC (t=t 1) / 2⇒ (1−e )= (1+ e )
 2 1
 2 4
 −t1 /τ
1/2=3/2⋅e ⇒t = τ⋅ln3 2,75ms
 1 ;
