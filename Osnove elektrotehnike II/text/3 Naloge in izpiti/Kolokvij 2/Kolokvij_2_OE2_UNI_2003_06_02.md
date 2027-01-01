## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 02. 06.2003
 -jXC
1. Dvopolno vezje priklopimo na vir harmonske napetosti
 i Z0
 u(t)=30cos(ωt-15º) V. Kolikšna mora biti impedanca Z0, da bo
 vhodni tok i(t)=5cos(ωt +30º) A? Ostali podatki: XC=5 Ω, R
 R=5iΩ.
2. Izračunajte povprečno moč na uporu R=10 Ω!
 150 V ef, 100 Hz
 L=25/π mH
 200 V ef, 200 Hz R=10 Ω
 XL = 400 Ω
3. Kolikšen je odčitek na idealnem ampermetru, če
 UB A
 tripolno vezje priključimo na negativen simetričen
 sistem napetosti 3x400/230 Vef?
 UA B A
 C
 UC
 XL = 400 Ω
4. Vzporedno k enofaznemu motorju z navidezno močjo S=5000 VA in cosϕ=0,6 priključimo
 kondenzator, s čimer povečamo cosϕna 0,85. Za koliko se zmanjša jalova moč?
 t=0
 R i1 i3
5. Zapišite izraz za čas t1, v katerem bo tok i3 dosegel polovico svoje
 končne vrednosti!
 i2 L
 R
 R
 U
Rešitve bodo objavljene na http://torina.fe.uni-lj.si/oe
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 02. 06.2003
Rešitve
 D D
 −j15 j30
1. Tok in napetost zapišemo kot kompleksorja: U =30e in I =5e . Impedanco dvopola
 D D D
 U 30 j( −15 −30 ) j45
 sprva zapišemo s pomočjo toka in napetosti: Z = = e =6e− , nato pa še v
 I 5
 1 1
 obliki: Z = Z0 +ZRC = Z0 + = Z0 + = Z0 + 5 (1− j). Iskano impedanco Z0
 Y 1 1 2
 RC
 + j
 R XC
 zapišemo kot: Z0 = a+ jb in oba zapisa impedance Z izenačimo:
 D  2 2  6 2 6 2 5 5 6 2 −5 −6 2 +5
 −j45     .
 6e =6 − j = − j = +a− j −b ⇒ a= ≅1,74 in b= ≅−1,74
  
 2 2 2 2 2  2  2 2
  
 Z0 ≅(1,74− j1,74) Ω
2. Vira sta nekoherentna, zato uporabimo teorem o superpoziciji moči:
 P=P1+P2
 2
 2 2
  
 U1,ef  U1,ef  150 V 
 2
  
 P1 = RI1,ef = R = R =10 Ω =1800 W
    
  2 2 
 Z1 5 5 Ω
   R + ωL
 ( 1 1)
  
 2
 2 2
  
 2 U2,ef  U2,ef  200 V 
  
 P2 = RI2,ef = R = R =10 Ω = 2000 W
   2  
 Z  2 
  2  10 2 Ω
 R +(ω2L2)
  
 P =3800 W
3. Impedanca idealnega A-metra je 0 Ω, zato je VZV =UB. A-meter meri tok v fazi B:
 U U 
 AB CB
 IB = −(IA +IC)= − +
  
 ZA ZC
  
 D  3 1 
 −j30
 U AB=Umf e = 400 − j  V, Umf =Umf ,ef
  
 2 2
  
 D
 −j90
 U CB=Umf e = − j400 V, Umf =Umf ,ef
 ZA =ZC = j400 Ω
 3 
 IB = + j 3 A
  
 2 2
  
 2
 2
 3  3
 IB ,ef = +   A= 3 A
  
  
 2 2
  
 IB ,ef ≅1,73 A
## p3
4. Kondenzator za kompenzacijo jalove moči na delovno moč ne vpliva:
 P1=S1cosϕ1
 cosϕ1
 P2 = P1=S2cosϕ2 ⇒ S2 =S1
 cosϕ2
 Q1 =S1sinϕ1
 Q2 =S2sinϕ2
 D
 ϕ1 =arccos(0,6) ≅53,13
 D
 ϕ2 =arccos(0,85)≅31,79
 S1 =5000 VA
 S2 ≅3529,4 VA
 Q1 =S1sinϕ1 ≅4000 VAr
 Q2 =S2sinϕ2 ≅1860 VAr
 ∆Q =Q1−Q2 ≅ 2140 VAr
 1 U 2U 1U
5. Končna vrednost toka i3 bo: I = I , I = = ⇒ I = .
 3 1 1 3
 2 R+R R 3R 3R
 Pred vklopom stikala je tok i3=0 A, po vklopu pa prične naraščati. To opišemo z rešitvijo
 diferencialne enačbe, ki jo zapišemo s pomočjo dveh zančnih in ene spojiščne enačbe:
 U =u1+u2 =i1R+i2 R
 di3
 u2 =uL +u3 =L +Ri3 =Ri2
 dt
 i1=i2 +i3
 ⇓
 di3 3 R 1U
 +i3 =
 dt 2 L 2 L
 Za reševanje te nehomogene linearne diferencialne enačbe prvega reda uporabimo nastavek
 λt
 i (t)= Ae +B (s pomočjo katerega izračunamo λ in B) ter začetni pogoj
 i (t=0) =i (t= 0 + ) = 0 A (s pomočjo katerega izračunamo še konstanto A):
 3R  1 3R
 λ+ =0 ⇒ λ = − = −
  
 2L  τ 2L
 3R 1U 1U
 B = ⇒ B=
 2L 2L 3R
 0 1U 1U
 i3 (t=0)=0= Ae +B = A+ ⇒ A= −B = −
 3R 3R
 ⇓
 3R
  −t 
 1U
 2L
 i3 (t)= 1−e 
 3R
  
 3R 3R
 1U  −t1  1 1U t1 2L
 2L   2L
 i3 (t 1)= 1−e = ⇒ e = 2 ⇒ t1= ln 2
    
 3R 2 3R 3R
  
