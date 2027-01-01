## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 19.9.2001
 1. Dolocite izraza za gostoto magnetnega pretoka B ( r )v notranjosti in zunanjosti premega vodnika polnega
 krožnega preseka polmera a=2cm, ce je vektor gostote toka v vodniku podan z izrazom
 uv v 2 2 9 4
 Jz =1 z(2a +4r ) ⋅10 A/m ! Vodnik je vzporeden z osjo z.
 2. Dolocite cos(ϕ) vezja na sliki!
 A
3. Dolocite medsebojno induktivnost tuljav, ce so N1=100, N2=400, lz
 2 -1
 lz=20 cm, δ=0,5mm, A=10 cm, :z=10 Vs/Am!
 I N
 1 1
 y
4. Izracunajte inducirano napetost v pravokotni tuljavici s 100
 ovoji in s stranicami a=5cm in b=10cm, ki se nahaja v
 izmenicnem magnetnem polju gostote
 x 3-1
 By = B π )cos(ω t)! (B0=0,2T, T=10 s ) x
 0 cos(
 a a
 V
5. Trifazno breme na sliki prikljucimo na pozitivni simetricni
 trifazni sistem napetosti 3x400 V. Koliko kaže idealni
 voltmeter? (ZA=50 Ω, ZB=100e-j60S, ZC=200ej60S)
I N 2
2
2
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit 19.9.2001, Rešitve 3. Dolocimo fluks, ki ga v drugi tuljavi povzroca tok prve
 tuljave in iz razmerja medsebojno induktivnost:
1. Uporabimo Amperov zakon in za r<a pišemo N2Φ21
 L12 =L21=
 r
 I1
 uv uv 9 4 v 2 2 v
B ( r).2π r = µ0. J ⋅d A = 10 A/m µ0 1z (2a + 4r' ) ⋅1 z2πr ⋅' dr '
 ( )
 ∫ ∫
 I1 N1 =Φ21(Rl + Rδ )
 A 0 z
 r 2 4
 µ ⋅4π 2µ  r r   
 9 4 0 2 3 9 4 0 2 lz δ 1 lz δ 5
B ( r) = 10 A/m (a r' +2 r' )dr '= 10 A/m a + 2 R + R = + = + 4 ⋅10 A/Vs
 ( ) ( )   lz δ   ;
 ∫
 2πr r 2 4 µzA µ0A A µz µ0
 0    
 9 4 2 3 −4 2 3 3
B ( r)= 10 A/m µ a r+r = 400π(4 ⋅10 m ⋅r+r )T/m N 2I 1N1 100 ⋅400
 ( ) 0( )
 L21= = 100mH
 5 ;
 I 1(Rl + Rδ ) 4 ⋅10 A/Vs
 z
Za r>a moramo vzeti celoten tok skozi vodnik in velja 4. Tuljavica miruje (se ne vrti), spreminja pa se polje
 a b a/ 2
 9 4 µ ⋅4π 2 3 dΦ d d  x 
 uv uv 0 uv uv
B ( r).2π r = µ . J ⋅d A = 10 A/m (a r ' +2 r ' )dr '= u i = −N = −N B ⋅d A = −N 2B0 cos(π )cos(ωt)dx ⋅dz
 0 ( )
 ∫ ∫ ∫ ∫∫
 A 2πr 0 dt dt A dt 0 0 a
  
 2 4 a/ 2
 9 4 2µ0 2 a a   
 d  a x  2ab d
= 10 A/m a +2
 ( )   u i = −N 2B0 b sin(π )cos(ωt)  = −NB0 (cos(ωt))
  
 r 2 4  
   dt  π a  π dt
 0
  
 9 4 4 9 4 4 −41
B ( r)= 2 ⋅ 10 A/m µ a /r = 2 ⋅ 10 A/m µ a /r =4,02 ⋅10 Tm ab 200
 ( ) 0 ( ) 0
 u i = 2NB0 ω sin(ωt) = sin(ωt) V 63,66sin(ωt) V
 r ;
 π π
 5. Idealen voltmeter ima neskoncno notranjo upornost, zato v
2. Dolocimo impedanco vezja in iz nje cos(ϕ): fazi A ni toka. Voltmeter meri efektivno vrednost napetosti.
 UBC
 UV = UAB +UZ =UAB + .ZB =
 B
Z = 5+((3+ j8) (−j15)) Ω Z +Z
 ( ) B C
 −j90
Z (16,64 +j12,16) Ω j30 400e −j60
 ; = 400.e + .100e
 −j60 j60
 16,64 100.(e +2e )
cos(ϕ) 0,8
 ; 2 2 ;
 16,64 +12,16 UV = UV 231 V
 ;
