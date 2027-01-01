## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 3. 12. 2001
 1. Simetričen zračni dvovod, z medosno razdaljo 30 cm, vodi tok 200 A. Izračunajte
 gostoto magnetnega pretoka v točki, ki je 20 cm oddaljena od osi obeh vodnikov!
 2. Zračna toroidna tuljava ima N =300 ovojev, skozi katere teče tok I =20A. Presek
 toroida je kvadraten s stranico a =5cm, srednji polmer toroida pa je ρ s =10cm.
 Izračunajte magnetni sklep toroidnega navitja!
 3. V homogenem magnetnem polju gostote B =200mT leži v stabilni legi krožna
 zanka s tokom I =30A in premerom 2ρ 0 =50cm. Kolikšno delo opravi zunanja
 (mehanska) sila, da ovoj zavrti za 180 stopinj?
 4. Dvopol kondenzatorja kapacitivnosti C =250 µF in vzporednega upora upornosti
 −1
 R = 10Ω priključimo na tokovni vir s tokom ig (t )/ A =20sin(400 s t). Kolikšna je
 poprečna električna energija v polju kondenzatorja?
 5. V termoakumulacijski peči so tri enaka grela z upornostmi R =120 Ω vezana v trikot
 in priključena na simetričen sistem medfaznih napetosti 3 ×400 Ve f.. Za koliko
 wattov se zmanjša moč peči, ko v enem od faznih vodnikov pregori varovalka?
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 3. december 2001
Rešitve
 B
1. Po superpoziciji sledi:
 K K K
 B=B1+B2
 B1 B2
 I d 2 Id
 µ0 µ0
 B=2B1cosα=2 = = 300µT
 2
 2πa a 2πa
 I=200 A α α I
 d=30 cm
2. Znotraj toroidne tuljave je gostota magnetnega pretoka odvisna od oddaljenosti ρ od osi tuljave;
 magnetni pretok znotraj tuljave dololočimo z integracijo te gostote po preseku toroida:
 ρs+a2 ρs+a2
 µ0IN µ0INa dρ µ0INa ρs +a 2
 B(ρ)= ; φ= B(ρ) adρ= = ln
 2 ∫ρs−a 2 ∫ρs−a 2 2 2 a 2
 πρ π ρ π ρs −
 Magnetni sklep je:
 2
 µ0IN a ρs +a 2
 ψ= Nφ= ln  9.19mWb
 2π ρs −a 2
3. Ker leži zanka v stabilni legi, je homogeno magnetno polje nanjo pravokotno. Ko se zavrti za 180
 stopinj, se spremeni magnetni pretok (zaradi zunanjega (tujega) polja) skozi njo za predznak. To
 pomeni, da je sprememba tujega magnetnega pretoka enaka dvakratnemu začetnemu pretoku:
 2
 ∆φ=2Bρ 0π. Delo je enako produktu toka zanke in spremembe magnetnega pretoka skozi zanko:
 2
 A= I∆φ=2IBρ 0π 2.36J
4. Določimo kompleksor toka tokovnega vira:
 -1 −jπ2
 ig ( t) A=20cos(ωt−π2) , ω=400s , Ig=20e A
 Kompleksor napetosti dvopola je:
 −1 −jπ2 −1 −jπ2 10Ω −j3π4
 U = Ig(1 R+ jωC) = (20e A)(1 10Ω+ j0.1S) =(20e A) V =100 2e V
 1+ j
 Električna energija v polju kondenzatorja in njena poprečna vrednost sta:
 2
 2
 Cu ( t) C U
 We ( t)= , We = = 1.25J
 2 2 2
5. Določimo prvotno moč peči:
 1
 2
 Um
 P1 =3 =4kW, R R
 R
 R
 2
 3
 in njeno moč, po pregoretju npr. tretje varovalke:
 1
 2 2 2
 Um Um 3Um
 P2 = + = = 2kW
 R R
 R 2R 2R
 R
 2
 Zmanjšanje moči je:
 P1−P2 = 2kW
