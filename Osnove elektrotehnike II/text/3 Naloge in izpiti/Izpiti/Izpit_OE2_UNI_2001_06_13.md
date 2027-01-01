## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 13. junij 2001
1. Nesimetričen bakren dvovod dolžine 20 m, medosne razdalje 30 mm in polmerov žic 5 in 10
 mm, vodi enosmerni tok 250 A. Izračunajte magnetni fluks med osema tega dvovoda!
2. Kvadratna tuljavica s 150 ovoji in tokom 300 mA je vrtljiva 150H300 mA
 okrog narisane osi in leži v ravnini z ravnim tokovodnikom, ki
 vodi tok 10 A. Koliko dela opravimo, da zanko zavrtimo za kot
 10 A
 180o okrog narisane osi?
 5 cm 10 cm
3. Kondenzator kapacitivnosti C0 je naelektren z nabojem 0 µ
 C0=1 0 F
 ±Q0 = ±3 mC, kondenzator kapacitivnosti C1 pa je prazen. Ob
 trenutku t =0 vklopimo stikalo. Izpeljite diferencialno enačbo
 R=100 kΩ t=0
 za napetost u0 na C0 po vklopu stikala in določite njen začetni
 pogoj! Kolikšna bo napetost u0 po “končanem” prehodnem
 pojavu? C1=150 µF
4. Vezje je vzbujano s harmoničnim virom spremenjljive
 40 mH
 frekvence. Pri kateri frekvenci bo jalova moč bremena
 enaka nič in kolikšna bo takrat delovna moč bremena?
 50 Ω
 f 150 µF
 Uef.=10 V
 breme
5. Izrazite frekvenčno odvisnost efektivne napetosti na
 R
 kondenzatorju nihajnega kroga (R = 25Ω, C = 4 µF in ω
 Uef.=12 V V
 L = 5 mH ) in izračunajte frekvenco, pri kateri bo odklon C
 L
 voltmetra maksimalen!
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
 izpit, 13. junij 2001
 Rešitve
1. Izberimo koordinatni sistem npr. tako kot je
 Y
 prikazano na sliki. Magnetni fluks je po
 superpoziciji enak vsoti fluksa φ1 , ki ga povzroča
 φ=? ρ2
 tok v levi žici, in fluksa φ 2, ki ga povzroča tok v ρ1
 K K
 desni žici. Podobno je tudi B = B1+BK2. Fluks med
 I X
 I
 osema bomo izračunali kot integral vektorja BK po
 pravokotni ploskvi, širine d vzdolž osi X med
 osema žic (črtkana črta) in dolžine l vzdolž osi Z:
 d
 d d
 K K
 K K K K
 φ1 = B1⋅da , φ2 = B2⋅da ; da =e yl dx
 ∫ ∫
 x=0 x=0
 µ0 K
 Ix ey , x ≤ρ1 ρ1 d
 2
 K 2 µIx µI µIl 1 µIl d
 πρ1 0 0 0 0
 B1 ( x,0, z)=  , φ1 = l dx+ l dx= ⋅ + ln
 2
 ∫ ∫2 x 2 2 2
 µ0 K 2πρ1 π π π ρ1
  0 ρ1
 I ey , x>ρ1
  2πx
 Fluks φ2 izpeljemo na enak način in dobimo:
 µ0Il 1 µ0Il d
 φ2 = ⋅ + ln
 2π 2 2π ρ2
 2 2
 µIl d  7 V ⋅s  30 
 0 −
 φ=φ1 +φ2 = 1+ln = 2 ⋅10 ⋅250 A ⋅20 m⋅ 1+ln  3.89 mWb
    
 2 A m 5 10
 π  ρ 1ρ2  ⋅  ⋅ 
2. Delo A, ki ga opravimo, da zanko zavrtimo, je
 nasprotno delu Am, ki ga pri tem opravi magnetno polje:
 NHI NHI
 A= −Am = −I⋅∆ψ, kjer je I tok v zanki, ∆ψ pa
 sprememba magnetnega sklepa skozi zanko v referenčni
 I0 φ1 φ2
 smeri. Magnetni pretok v začetni legi zanke označimo s l
 φ1, sklep pa s ψ 1, v končni legi zanke (črtkana črta) pa
 s φ2 oz. s ψ
 2 :
 b2
 µ0 I 0l b1
 φ1 = ln ; ψ1 = Nφ1
 2π a1 b1=a2
 µ0 I 0l b2
 a1
 φ2 = − ln ; ψ2 = Nφ2
 2π a2
 µ0 I 0l a 2a1
 ∆ψ=ψ2 −ψ1 = N ln
 2π b2 b1
 −7 V ⋅s 5
 A = −0.3 A ⋅150 ⋅2 ⋅10 ⋅10 A ⋅10 cm ⋅ln  14.5 µJ
 A ⋅m 25
## p3
3.
 du u0
 0
 i=C0 ; uR = Ri
 dt
 +
 i
 du0
 uR+u0−u1=0 ⇒ RC0 +u0−u1 =0 uR
 dt
 C Q +
 0 0
 C0u0 +C1u1 =Q0 ⇒ u1 = − u0 +
 C1 C1
 u1
 du0 C0 Q0
 RC0 +u0+ u0− =0
 dt C1 C1
 du0 C0+C1 Q0 RC0C1
 + u0 = ; τ= = 6 s
 dt RC0C1 RC0C1 C0 +C1
 + Q0
 Začetni pogoj: u0(0 ) = = 30 V
 C0
 du0 Q0
 Po končanem prehodnem pojavu (t τ) bo  0, napetost na C0 pa u0  =12 V
 dt C0 +C1
4. Elemente bremena označimo takole: L = 40 mH, C =150 µF in R = 50 Ω. Jalova moč bremena
 bo enaka nič, ko bo njegova impedanca Z realna:
 1
 R 2 2
 jωC R R− jωCR R  CR 
 Z(ω)= jωL+ = jωL+ = jωL+ = + jωL− 
 2 2 2
 1 jωCR+1 1 ( CR) 1 ( CR) 1 ( CR)
 +ω +ω  +ω 
 R+
 jωC
 2
 CR 1 1
 Im Z(ω0) =0 ⇒ L− =0 ⇒ ω0 = −  386 Hz ⇒ f0  61.4 Hz
 { } 2 2 2
 1+(ω0CR) LC C R
 2
 R L Uef.
 Z(ω0) = = ∈ℜ ⇒ P(ω0) = =18.75 W
 2
 1+(ω0CR) CR L CR
5.
 Ug 1 Ug
 UC =UV = ⋅ = 2 R
 R+ j ωL−1ωC jωC jωCR−ωLC+1
 ( )
 Ug UC V UV
 Uef. Uef. C
 UV, ef.(ω) = = L
 2 2 2 4 2 2 2 2 2
 (1−ωLC) +(ωCR) ωL C −ω(2LC−C R )+1
 12 V
 UV, ef.(ω) =
 −16 4 4 −8 2 2
 (4 ⋅10 s )ω −(3 ⋅10 s )ω +1
 Odklon voltmetra bo maksimalen, ko bo izraz pod korenom imel minimum:
 d −16 4 4 −8 2 2
 (4 ⋅10 s )ω −(3 ⋅10 s )ω +1 =0
 ( )
 dω
 ω =ω0
 −8 2
 −16 4 3 −8 2 6 ⋅10 s
 (16 ⋅10 s )ω0 −(6 ⋅10 s )ω0 =0 ⇒ ω0 =  6.12 kHz
 −16 4
 16 ⋅10 s
