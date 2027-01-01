## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 31. avgust, 2004
 1. Raven cevast vodnik notranjega premera 1 cm in zunanjega premera
 I
 2 cm vodi enosmerni tok jakosti 150 A. Izračunajte magnetni pretok
 okrog osi v vodniku na dolžini 20 m.
 2. Izrazite delo, ki ga opravi polje magnetnih sil pri premiku
 I2 I2
 pravokotne tokovne zanke vstran od ravnega tokovodnika?
 I1
 b
 a a a a
 3. Navitji magnetno sklaplja linearno feromagnetno jedro.
 Določite faktor sklopa med navitjema, če je magnetna
 upornost srednjega kraka trikrat manjša od magnetne N1 N2
 upornosti levega oziroma desnega kraka tristebrnega jedra.
 4. R-L vezje je vzbujano s harmoničnim tokovnim virom, ki
 ima amplitudo 5 A in krožno frekvenco 400 rad/s.
 i ( t) 3 Ω 10 mH
 Izračunajte množino toplote, ki se sprosti v uporu v eni
 periodi, in poprečno akumulacijo magnetne energije v
 polju tuljave.
 5. Trifazni asinhronski motor ima delovno moč 75 kW in faktor
 1
 delavnosti 0,8. Določite vrednost kapacitivnosti
 C
 kompenzacijskih kondenzatorjev v vezavi zvezda, ki bodo M
 ~
 100 % kompenzirali jalovo moč motorja, ko je ta priključen ~
 2
 C
 na simetričen sistem medfaznih napetosti efektivnih
 vrednosti 400 V in frekvence 50 Hz.
 3
 C
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 31. avgust, 2004, rešitve
 1. Iz Amperovega zakona vrtinčnosti vektorja gostote magnetnega
 Bϕ(ρ)
 I
 pretoka določimo komponento Bϕ v prerezu vodnika:
 ρ 2
 I µI  ρ  Z
 0 1
 2πρBϕ(ρ)=µ0 2πr dr ⇒ Bϕ(ρ)= ρ− . ρ
 ∫ 2 2 2 2
 ρ1
 ρπ (ρ2 −ρ1) 2π (ρ2 −ρ1) ρ
 1
 Iskan magnetni pretok φznotraj vodnika dobimo z integracijo
 ρ2
 diferencialnih magnetnih pretokov Bϕldρmed radijema ρ1 in ρ2:
 ρ2 2 2 2
 µIl  ρ  µIl ρ −ρ 2 ρ 
 0 1 0 2 1 2
 φ= ρ− dρ=  −ρ1 ln  ≅161 µWb.
 2 2 ∫ 2 2
 2π (ρ2 −ρ1) ρ 2π (ρ2 −ρ1) 2 ρ1
 ρ1   
 2. Delo magnetnih sil je Am =I2(φ2 − φ1), kjer je φ1 magnetni pretok polja ravnega tokovodnika
 skozi zanko v začetni legi, φ2 pa magnetni pretok skozi zanko v končni legi − obakrat v
 referenčni smeri, ki jo določa tok I2 v zanki, torej ven iz papirja. Delo magnetnih sil je zato:
  µ0 I1b 4a  µ0 I1b 2a µ0 I1 I 2b 3
 Am = I2(φ2 −φ1)= I2 − ln − − ln = ln .
   
  2π 3a  2π a  2π 2
 3. Za magnetno strukturo narišimo pripadajoče magnetno vezje; iz njega določimo lastni in
 medsebojno induktivnost:
 (1) 2 2
 φ1 N1 N1 I1 N1 N2
 L11 = N1 = = , L22 = ,
 1 2
 I1 I1 3Rm +3Rm ||Rm 3,75Rm 3,75Rm
 (1) 3Rm 3Rm
 φ N  N I  N N
 2 2 1 1 1 2
 L12 = N2 = 0,25⋅ = , Rm
 I1 I1 3Rm +3Rm ||Rm 3,75Rm
  
 N1i1 N2 i2
 Iz njih izračunamo faktor sklopa:
 L12
 k = =0,25.
 L1 1L22
 4. Impedanca Z sestavljenega bremena je:
 jωLR
 3 Ω 10 mH
 Z = ⇒ Z =2,4 Ω. I
 R+ jωL IL
 IR
 Kazalca in amplitudi tokov skozi upor in tuljavo so:
 Z Z I Z Z I
 IR = I ⇒ IR = =4 A, IL = I ⇒ IL = =3 A.
 R R jωL jωL
 Pri harmoničnem toku je sproščena toplota v uporu v eni periodi enaka produktu poprečne
 moči in časa ene periode, poprečna magnetna energija v tuljavi pa je enaka polovici
 maksimalne energije:
 2 2
 R IR 2π L IL
 Q= ⋅ =0,377mJ in Wm = =22,5mJ.
 2 ω 4
 5. Dodani kondenzatorji morajo kompenzirati jalovo moč motorja, ki je: Q = P tan ϕ. Vsak
 izmed kondenzatorjev kompenzira tretjino te moči. Ker so napetosti na kondenzatorjih v
 vezavi zvezda enake faznim, je vrednost kapacitivnosti naslednja:
 Q/3 Q/3 Ptanϕ P 1
 C = = = = −1≅1,12mF.
 2 2 2 2 2
 ωUf ωUm /3 ωUm ωUm cos ϕ
