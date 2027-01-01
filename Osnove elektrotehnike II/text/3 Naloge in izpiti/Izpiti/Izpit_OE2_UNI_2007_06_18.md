## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 18. junij 2007
 1. Vodnika krožnega prereza in medosne razdalje 30 cm oblikujeta dvovod, ki vodi tok 200 A.
 Izračunajte absolutno vrednost vektorja gostote magnetnega pretoka v točki, ki je 20 cm
 oddaljena od osi obeh vodnikov.
 2. V enakostranični trikotni zanki z obsegom 45 cm je tok 20 A. Zanka se nahaja v homogenem
 magnetnem polju gostote 30 mT in leži tako, da je v stabilni legi. Kolikšno delo opravi
 zunanja sila, da jo zavrti v labilno lego?
 2 −1
 3. Tuljava s N = 400 ovoji in površino A = 25 cm rotira s kotno hitrostjoω=1000 s v
 homogenem magnetnem polju gostote B = 250 mT; os vrtenja je pravokotna na magnetno
 polje. Med sponki tuljave priključimo kondenzator s kapacitivnostjo 200 µF. Določite
 maksimalno vrednost električne energije v kondenzatorju.
 4. Dvopol kondenzatorja kapacitivnosti C = 250 µF in vzporednega upora upornosti R = 10 Ω
 −1
 priključimo na harmonični vir s tokom ig (t)/ A =20sin(400 s t). Kolikšna je kompleksna
 moč dvopola?
 5. Kondenzator s kapacitivnostjo 40 µF je naelektren z nabojema ±20 mC. Na ta kondenzator
 nato priključimo zaporedno vezje upora upornosti 20 Ω in kondenzatorja kapacitivnosti
 10 µF. Določite časovno odvisnost toka skozi upor med prehodnim pojavom.
µ0 = 4π⋅10−7 V⋅s/A⋅m Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/~oe/
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 18. junij 2007, rešitve
 B
1. Vektorja gostot magnetnih polj tokovodnikov sta pravokotna
na ustrezni zveznici točke z osema. Njuna vsota je vertikalni
 α α
 B1 B2
vektor; določa ga projekcija:
 µ0I d 2 µ0Id
B=2B1cosα=2 = =300 µT.
 2
 2πa a 2πa
 α α
 I = 200 A I
 d = 30 cm
2. V desni (stabilni) legi zanke je magnetni pretok φd polja B skozi zanko v
referenčni smeri (ki jo določata smer toka I v zanki in desno pravilo, torej v list)
enak BS, v levi (labilni) legi pa je magnetni pretok φl polja B v novi referenčni
smeri (iz lista) enak −BS, kjer je S površina opne enakostranične trikotne zanke.
 I I
Delo Az zunanje sile za zasuk je:
 Az = −Am = −I(φl −φd) = 2ISB ≅11,7 mJ.
3. Fluks skozi tuljavo je harmoničen: φ(t)= BAcos(ωt+α). Inducirana napetost med sponkama
tuljave je u t = −Nφ′(t)=ωNBAsin(ωt +α)=U sin(ωt +α )in je hkrati enaka tudi napetosti
 ind.( ) m
kondenzatorja. Trenutna energija v kondenzatorju je sorazmerna kvadratu njegove napetosti:
 1 2
WC (t ) = Cuind.(t) . Maksimalno energijo v kondenzatorju določa torej kvadrat amplitude inducirane
 2
 2 2
 1 2 1 1 -1 −4 2
napetosti: WC,max = CUm = C (ωNBA) = ⋅ ⋅ 400 ⋅ 25 ⋅10 m ⋅0,25 T = 6,25 J .
 2 2 2 200 µF (1000 s )
4. Harmoničnemu viru določimo kazalec toka:
 −1 −jπ 2
ig ( t) A = 20cos(ωt −π 2), ω= 400 s , Ig = 20e A = −20j A.
Kazalec napetosti dvopola je:
 −1 −1
U = Ig(1/R+ jωC) = −20j A ⋅ (0,1+ j0,1) Ω= ( −100− j100) V.
Kompleksna moč bremena je:
 1 * 1
S = U I = − − j100) V ⋅20j A = (1− j) kV ⋅A.
 2 2 ( 100
5. Po vklopu stikala velja v zanki enačba:
 t t
 Q 1  1
 10
−u1 +u2 +uR =0 ⇒ − − i (t 1)dt1+ i (t 1)dt1+Ri=0,
 ∫ ∫
 C1 C1 0 C2 0
  
kjer pomeni Q10 naboj levega kondenzatorja pred vklopom stikala, t1pa čas med vklopnim in
kasnejšim časom t. Po njenem odvajanju se dobi:
 di C1C2
C1 2R + i=0, kjer je C12 = =8 µF.
 dt C1 + C2
Začetni pogoj sledi iz zančne enačbe, ki jo zapišemo pod limito, ko gre t → 0:
 t t
  Q 1 1  Q + + Q
 10 10 10
lim − + i (t 1)dt1 + i (t 1)dt1 + Ri= − + Ri(0 )=0 ⇒ i(0 )= = 25 A.
t → 0 ∫ ∫
 C1 C1 0 C2 0 C1 C1R
  
Homogeno diferencialno enačbo reši nastavek Aeλt, kjer je λ = −1 / RC12 = −6250 s−1. Ko od njega
zahtevamo še izpolnitev začetnega pogoja, sledi konstanta A = 25 A in rešitev:
 −6250 t/s
i ( t)=25 e A.
