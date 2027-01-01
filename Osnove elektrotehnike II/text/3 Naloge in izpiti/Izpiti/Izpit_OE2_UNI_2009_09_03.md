## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 3. september 2009
 T
 1. Vodnika polmera r = 2 cm in medosne razdalje d = 8 cm r
 r
 vodita tok I = 700 A. Izračunajte absolutno vrednost vektorja
 gostote magnetnega pretoka B v točki T. I I
 d
 2. V enakostranični trikotni zanki z obsegom 60 cm je tok 150 A. Zanka se nahaja v homogenem
 magnetnem polju gostote 20 mT in leži tako, da je v stabilni legi. Kolikšno delo opravi
 zunanja sila, da jo zavrti v labilno lego?
 3. Podatki elektromagneta so: S = 50 cm2, l = 60 cm, μ= 0,01 V⋅s/A⋅m,
 i l
 N = 200, δ = 1 mm, i(t) = Im ⋅ sin (400 s−1 t) in Im = 7 A. Izračunajte
 d
 poprečno magnetno silo na kotvo.
 N
 d
 m S m
 4. Dano RLC breme vzbuja harmonični generator spremenljive
 L
 frekvence; R = 40 Ω, L = 5 mH, C = 2 μF. Pri določeni
 frekvenci ω1 je napetost med sponkama vira v fazi s tokom.
 C
 Izračunajte vrednost admitance bremena pri tej frekvenci. ω
 R
 5. Podatki elementov vezja so sledeči: Ug = 12 V, R1 = 50 Ω,
 R1 R2
 R2 = 100 Ω in C = 40 μF. Ob času t0 izklopimo stikalo.
 +_
 Izračunajte vrednost napetosti na kondenzatorju 4 ms po C
 Ug
 t0
 izklopu stikala.
Rešitve bodo objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 3. september 2009, rešitve
1. Če os X usmerimo v desno in os Y navzgor, sta komponenti vektorja gostote B v točki T sledeči:
 μ0Ir μ0I μ0Id
Bx (T)= − in B y(T)= −
 2 2 2 2
 2π d +r 2πr 2π d +r
 ( ) ( )
Od tu sledi absolutna vrednost:
 2 2 μ0I d
B= Bx +By = ≅6,79 mT.
 2 2
 2πr
 d +r
2. V desni (stabilni) legi zanke je magnetni pretok φd homogenega polja B skozi
zanko v referenčni smeri (ki jo določata smer toka I v zanki in desno pravilo, torej
v list) enak BS, v levi (labilni) legi pa je magnetni pretok φl polja B v novi
referenčni smeri (iz lista) enak −BS, kjer je S površina opne enakostranične trikotne
 I I
zanke. Delo Az zunanje sile za zasuk je:
 Az = −Am = −I(φl −φd) = 2ISB ≅104 mJ.
3. Iz magnetne napetosti in upornosti sledita gostota magnetnega pretoka in poprečna sila:
 2
 ⎛ ⎞
 2 ⎜ ⎟
 Ni φ Ni B S NIm
φ= ⇒ B= = ⇒ F =2 S = ⎜ ⎟ ≅1,43 kN.
 2δ l−2δ S 2δ l−2δ 2μ 2μ⎜ 2δ l−2δ⎟
 0 0
 + + +
 ⎜ ⎟
 μ0S μS μ0 μ μ0 μ
 ⎝ ⎠
 1 R− jωL
4. Admitanca bremena je Y(ω)= jωC + = jωC + . Pri frekvenci ω1 je
 2 2
 R+ jωL R +(ωL)
 ω1L
imaginarni del admitance enak nič, da je: ω1C = . Admitanca bremena je takrat realna:
 2 2
 R +(ω1L)
 R RC
Y(ω1)= = =16 mS.
 2 2
 R +(ω1L) L
5. Naj je u napetost kondenzatorja. Po izklopu stikala ostaja aktivna le leva zanka. Njena napetostna
enačba se glasi: −Ug +R1 (Cu′ )+u =0. Začetni pogoj napetosti določi pred izklopom aktualen
 R2
uporovni delilnik: u ( t0)= g =8 V. Po rešitvi linearne diferencialne enačbe dobimo:
 U R1+R2
 −(t −t0)/R1C
u ( t)=8 V+4 V 1−e . Štiri ms po izklopu stikala je u (t 0 +4 ms)=11,5 V.
 ( )
