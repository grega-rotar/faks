## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 19. januar 2006
 −27 −19
 1. Proton z maso 1,67 ⋅10 kg in nabojem 1,60 ⋅10 C se giblje v homogenem magnetnem
 polju gostote B =ex0,5 T po spirali. V določenem trenutku ima hitrost
 6
 v=(ex2+ey3+ez4) ⋅10 m/s. Izračunajte radij in korak spirale.
 I2 I2
 2. Izrazite delo, ki ga polje magnetnih sil opravi pri odmiku
 I1
 pravokotne tokovne zanke od ravnega tokovodnika.
 b
 a a a a
 2
 3. Trdomagnetno toroidno jedro s presekom S =10 cm in srednjim polmerom a =10 cm ter
 zračno režo δ= 2 mmje predhodno namagneteno (trajni magnet). V reži med poloma
 izmerimo gostoto B =0,8 T. Kolikšna je srednja magnetizacija M v jedru?
 4. Pri frekvenci ω je impedanca dvopola realna. Kolikšna je takrat L
 1
 njegova impedanca? C R
 5. Trifazni asinhronski motor delovne moči 75 kW in faktorja 1
 C
 delavnosti 0,8 je priključen na simetričen sistem medfaznih
 M
 napetosti efektivnih vrednosti 400 V in frekvence 50 Hz. ~
 ~
 2
 Določite kapacitivnosti kondenzatorjev, ki bodo 100 % C
 kompenzirali jalovo moč.
 3
 C
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 19. januar 2006, rešitve
 1. Gibanje delca je sestavljeno iz enakomernega premočrtnega gibanja v smeri polja, s hitrostjo
 6 2 2 6 6
 2 ⋅10 m/s, in enakomernega kroženja, z obodno hitrostjo 3 +4 ⋅10 m/s=5 ⋅10 m/s.
 Radij kroženja sledi iz formule: radij je masa × obodna hitrost, deljeno z naboj × gostota polja.
 −27 6 −19
 To da (1,67⋅10 kg⋅ 5 ⋅10 m/s):(1,60 ⋅10 C⋅ 0,5 T)=104,4 mm. Obhodni čas je
 6 6
 2π⋅0,1044 m / 5 ⋅10 m/s=131 ns, korak spirale pa je 2 ⋅10 m/s ⋅131 ns=262 mm.
 2. Delo magnetnih sil je Am = I(φ2 − φ1), kjer je φ1 magnetni pretok polja ravnega tokovodnika
 skozi zanko v začetni legi, φ2 pa magnetni pretok skozi zanko v končni legi − obakrat v
 referenčni smeri, ki jo določa tok I2 v zanki, torej ven iz papirja. Delo magnetnih sil je zato:
  µ0 I1b 4a  µ0 I1b 2a µ0 I1 I 2b 3
 Am = I2(φ2 −φ1)= I2 − ln − − ln = ln .
   
  2π 3a  2π a  2π 2
 3. Ker jedro ni vzbujano, je ⋅dl=0. Če integriramo v smeri magnetne gostote, ki je v jedru
 v∫H
 tolikšna kot izmerjena v reži, dobimo Hjedra(2πa −δ) + Hrežeδ= 0. Magnetizacija M jedrav
 jedru je
 Bjedra B H δ B  δ 
 reže reže reže
 M jedra= − Hjedra = + = 1+ =
 µ0 µ0 (2πa−δ) µ0 (2πa−δ)
  
 0,8 T  2 
 1+ =639 kA/m.
 −7 -1 -1 
 4π.10 V.s.A .m (200π−2)
  
 2
 R(1/ jωC) R− jωCR
 4. Zapišimo impedanco vezja:Z(ω) = jωL+ = jωL+ 2 . Pri frekvenci ω1
 R+(1/ jωC) 1+(ωCR)
 R
 bo impedanca realna in enaka Z(ω1) = Re[Z(ω1)]= , če bo
 2
 1+(ω1CR)
 2
 ω1CR R L
 Im[Z(ω1)]=ω1L− 0. Od tu dobimo = , ki je hkrati tudi
 2 = 2
 1+(ω1CR) 1+ (ω1CR) RC
 R L
 Z(ω1)= = .
 2
 1+(ω1CR) RC
 5. Dodani kondenzatorji morajo kompenzirati jalovo moč motorja, ki je: Q = P tan ϕ. Vsak
 izmed kondenzatorjev kompenzira tretjino te moči. Ker so napetosti na kondenzatorjih v
 vezavi zvezda enake faznim, je vrednost kapacitivnosti naslednja:
 Q/3 Q/3 Ptanϕ P 1
 C = = = = −1≅1,12mF.
 2 2 2 2 2
 ωUf ωUm /3 ωUm ωUm cos ϕ
