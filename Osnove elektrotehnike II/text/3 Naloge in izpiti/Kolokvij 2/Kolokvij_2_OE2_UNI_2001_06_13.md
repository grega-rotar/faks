## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Kolokvij, 13.6.2001
 B
1. Določite in skicirajte časovni potek inducirane
napetosti, če prečno postavljeni in zaporedno vezani
enaki tuljavi vrtimo s kotno hitrostjo T. Slika prikazuje 0
 45
položaj tuljav ob času t=0! Površina ene tuljavice je 12 w
cm2, število ovojev pa 500. (B=0.3 T, T=100 rad/s).
 t=0
2. Ob času t=0 priklopimo tuljavo in upor na
enosmerni napetostni vir. V katerem trenutku bo tok
 Rb
skozi tuljavo enak toku skozi upor R2? (Ub=12V,
Rb=1aMS, L=2 mH, R2=2 MS) R2
 L
 Ub =
 R=5Ω
3. Kolikšna jalova moč se sprošča na tuljavi, če
vezje vzbujamo s sofaznima viroma - tokovnim in XC=5Ω
napetostnim, kot prikazuje slika? XL=10Ω
 100V/50Hz
 2A/50Hz
 R=10Ω
4. Izračunajte vhodno impedanco vezja na sliki!
 XL1=25Ω
 XM=5Ω
 XC=5Ω
 XL2=15Ω
 R
 1
5. Kolikšen je odčitek idealnega voltmetra,
 U2
ko tripolno vezje priključimo na negativen
 U1 R/ωL=1
simetričen trifazni sistem napetosti?
 2
Efektivna vrednost fazne napetosti
trifaznega sistema je 230 V.
 U3
 3 V
## p2
Rešitve kolokvija iz OSNOV ELEKTROTEHNIKE II (UNI), 13.6.2001
1. Zapišemo izraz za magnetni sklep, ga preuredimo in odvajamo:
  π π π
Ψ(t )= NB. A. cos(ωt+ )+cos(ωt+ + )
  
  4 4 2 
 π π π
Ψ(t ) = NBA.2cos(ωt + )cos( ) = NBA 2 cos(ωt + ) = − 2NBAsin(ωt)
 2 4 2
 dΨ −1
ui (t ) = − = 2NBAωcos(ωt) = 25,46 ⋅cos(100s t) V
 dt
2. Določimo začetne pogoje za tok skozi tuljavo in upor ter "uganemo" časovni potek tokov.
Izenačimo toka in izračunamo čas!
 Ub Ub −t/τ
iL(t =0) =0A,iL(t = ∞) = ⇒ iL(t) = .(1−e )
 Rb Rb
 Ub Ub −t/τ
iR (t =0) = , iR (t = ∞) = 0A ⇒ iR (t) = e
 2 2 2
 Rb +R2 Rb +R2
 L 2mH
τ= = = 3 ns
 Rb R2 1MΩ 2MΩ
 Ub −t /τ Ub −t /τ
 0 0
iL(t 0) =iR (t 0)⇒ .(1−e ) = .e
 2
 Rb Rb +R2
 Rb
t0 =τln( +1) =0,86 ns
 Rb +R2
 2
3. Uporabimo stavek o superpoziciji, moč izračunamo po izrazu Q = Im ZI
 { }
 −jXC ( −1− j)
(1) prispevek tokovnega vira I '= Ig ⋅ = 2⋅ A
 R+ jXL − jXC 2
 U
(2) prispevek napetostnega vira: I ''= =10(1− j) A
 R+ jXL− jXC
 2 2 2 2 2
IL = I '+ I ''= (9− j11)A ⇒ IL = (9 +11 )A = 202A Q = j10 ⋅202VAr = 2020VAr
4. Zapišemo zančni enačbi. kjer napetosti na elementih izrazimo z zančnima tokoma I1 in I2.
 U
Izraz za vhodno impedanco se glasi: Zvh = in Ivh = I1.
 Ivh
U = I 1R +( I1 − I 2 ) jXL1 + I 1jXM + I 1jXL2 +( I1 − I 2) jXM = I 1(10 + j50)+ I 2(− j30)
 3
0 = I2(-jXC )+ (I2 − I 1) jXL1 − I 1jXM = I 1(− j30)+ I 2( j20) ⇒ I2= I1 ,kar vstavimo v
 2
 3
zgornjo enačbo: U =I 1(10+ j50)+ I 1(−j30)= I 1(10+ j 5)
 2
## p3
5. Označimo vejske toke – R veja: I1, L veja: I2. Skozi vejo, v kateri je idealni voltmeter, tok
(I3) ne teče in lahko zapišemo: UV =U3 −Vzvez . Potencial zvezdišča določimo s pomočjo
zančne enačbe:
 D
 j120
 U U −U U −U e 1+ 3 3+ 3
 12 1 2 1 1
U −V = I1⋅R= ⋅R= ⋅R= ⇒ V =U  + j 
 1 zvez zvez 1
  
 R + jωL R(1+ j ) (1+ j ) 4 4
  
 D  1 3 3 3 3 3 D
 −j120 − − + + −j120
UV =U3 −V zvez=U 1e −V zvez=U1 − j = U 1e
  
 4 4 2
  
 UV =230⋅2,37 V ≅544,2 V
