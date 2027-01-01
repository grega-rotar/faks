## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 30. 6. 2023
1. Dva tračna vodnika, širine a = 5 cm z eno-
 y
smernim električnim tokom I1 = 5 A, sestavljata
dvovod. Na sredini nad dvovodom se nahaja I2
premi vodnik s tokom I2 = 5 A. Določite vek-
 {
tor sile F na premi vodnik na dolžini l = 1 m.
 a
 I1 I1
 x
 a a a a
2. Tristeberno linearno feromagnetno jedro s sre-
 lL lD
dnjimi dolžinami stebrov, lL = 0,9 m, lS = 0,3 m
 I
in lD = 0,9 m, permeabilnostjo µ = 200µ0 kon-
stantnega preseka A = 36 cm2 ima na srednjem
 N
stebru navitje z N = 2000 ovoji. Določite tok
magnetenja Im v navitju, da bo gostota magne-
tnega pretoka v desnem stebru BD = 0,5 T. lS
 A
3. Za dani periodični signal električnega toka i(t)
 i(t)
z amplitudo Im = 4 A in frekvenco f = 100 Hz
 Im
določi temenski faktor k = Im (razmerje med am-
 Ief
plitudo in efektivno vrednostjo).
 t
 0
 T/3 T
4. Določite reaktanco kondenzatorja XC, da bo R
 XL1
harmonično vzbujano vezje na sponkah izkazovalo
povsem ohmski značaj.
 U XC XM 2R 2R
R = 5 Ω, XL1 = 6 Ω, XM = 1 Ω.
 XL1
5. Na trifazni generator 230/400 V s pozitivnim
zaporedjem faz je priključeno nesimetrično breme UA A
brez nevtralnega vodnika. Določite efektivni od- ZB
čitek idealnega A-metra v fazi A. Notranja im-
 UB
pedanca idealnega A-metra je enaka nič.
 ZC
UA = (230 + j0) V, ZB = j10 Ω, ZC = 10 Ω
 UC
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
## p3
Rešitve:
 1. Silo na premi vodnik določimo kot magnetno silo na tokovni element
 F = Il × B.
 V prvem koraku izrazimo gostoto magnetnega pretoka B v središču premega vodnika. Iz med-
 sebojne postavitve vseh treh vodnikov je razvidno Bx = 0. Skupno komponento By pa izrazimo
 kot: √
 2
 By = 2By = 2µ0K = µ0I √
 2π ln r12 πa ln a 5
 B = [Bx By 0] =. [0 −18,3 0] µT
 Nazadnje izrazimo silo na premi vodnik po prvotni enačbi:
 F = Il × B = Ilez × eyBy = −exIlBy =. ex 91,6 µN
 2. Določimo magnetne pretoke Φ v posameznih stebrih, da velja
 ϕS = ϕL + ϕD.
 Ker ima jedro konstanten presek se enačba pretvori v
 BS = BL + BD.
 Zapišimo modificiran Amperov zakon po zanki, ki vključuje levi in desni steber.
 I BD
 H dl = HLlL −HDlD = 0 → HL = HD = , BL = BD
 200µ0
 Izrazimo gostoto magnetnega pretoka BS in magnetno poljsko jakost HS v srednjem stebru:
 BS = BL + BD = 2BD = 1,0 T
 HS = BS
 µ = 2BµD
 Ponovno zapišimo modificiran Amperov zakon, katerega pentlja poteka po srednjem in desnem
 stebru
 I
 H dl = NIm = HSlS + HDlD = 2BDlS + BDlD = BD
 µ µ µ (2lS + lD)
 Tok magnetenja Im nato izrazimo kot
 Im = BD
 µN (2lS + lD) =. 1,49 A.
 3. Efektivno vrednost danega periodičnega signala izrazimo kot
 s
 1 Z t0+T
 Ief = i2(t) dt
 T t0
## p4
Periodični signal lahko razdelimo na dve območji
 i1(t) = Im, 0 ≤ t < T
 3
 T
 i2(t) = 0,
 3 ≤t < T
  Z T/3 Z T 
 Ie2f = 1 i21(t) dt + i2(t) dt =
 T 0 T/3
  Z T/3 Z T 
 = 1 I2 0 dt =
 m dt +
 T 0 T/3
  T 
 = 1 Im2 =
 T 3 + 0
 m
 =I2 √
 3 → Ief = Im3
 Sedaj lahko izrazimo temenski faktor k:
 √
 k = Im = Im = 3.
 Im
 Ief √
 3
4. Vezje bo izkazovalo povsem ohmski značaj, ko bo imaginarni del vhodne impedance enak nič.
 Im{Z} = Im{Y } = 0
 Najprej določimo impedanco oziroma admitanco vezja.
 Z = ZC || ZRL
 1 1  
 = jωC + ωC − 1
 Y = Y C + Y RL = Y C +
 ZRL 10 + j10 = 210 + j 20
 Izrazimo imaginarno komponento admitance vhodnega vezja in jo enačimo z nič.
 Im{Y } = ωC − 1
 20 = 0
 ωC − 1
 20 = 0
 1
 − 1
 XC 20 = 0
 XC = 20.
5. Odčitek idealnega A-metra v fazi A je enak vsoti tokov v fazah B in C.
 IA = IB + IC
 Pozitivno fazno zaporedje napetosti nam da sledeče fazne napetosti
 UA = 230 V
 √
 3
 UB = 230(−1
 2 −j 2 ) V
 √
 3
 UC = 230(−1
 2 + j 2 ) V
## p5
Toka v fazah B in C sta potem
 √
 3
 2 −j 2 ) −230
 = 230(−1 =.(−20 + j34,5) A
 IB = UB −UA
 ZB j10
 √
 3
 2 + j2 ) −230
 = 230(−1 =.(−34,5 + j20) A
 IC = UC −UA
 10
 ZC
 IA = IB + IC = (−20 + j34,5) + (−34,5 + j20) = (−54,5 + j54,5) A
 q
 IA = −54,52 + 54,52 =. 77,1 A
