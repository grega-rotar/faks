## p1
OSNOVE ELEKTROTEHNIKE II (UN)
1. kolokvij, 20.4.2023
1. Nabiti delec z nabojem Q = −105 Q0 se giblje s hitrostjo w = (0, 2, 0) · 104 km/s v homogenem
električnem polju z električno poljsko jakostjo E = (0, 5, 0)·107 V/m. V prostoru je prav tako prisotno
magnetno polje z gostoto magnetnega pretoka B = (500, 0, 500) mT. Določite vektor sile F na nabiti
delec! (Q0 predstavlja osnovni naboj.)
2. Cevasti vodnik s tokom I = 30 A ima ekscen- I
trično luknjo. Premer vodnika je d1 = 40 cm,
 a
premer luknje d2 = 20 cm in ekscentričnost b
e = 10 cm. Električni tok je enakomerno po- B
 A e e
razdeljen po preseku vodnika. Določite magnetni
pretok skozi pravokotnik med točkama A in B na
dolžini l = 10 m!
3. Ravnina x-y predstavlja mejo dveh linearnih feromagnetnih snovi. V snovi 1 (z < 0) je gostota
magnetnega pretoka B1 = (500, 250, 125) mT in Hz1 = 10 A/m. V snovi 2 (z > 0) sta By2 = 2,5 T in
Hz2 = 1 A/m. Določite tokovno oblogo K tako, da velja Bx2 = 0!
4. Kolikšno delo opravi magnetna sila, da zanko
dimenzij a = 5 cm ter b = 10 cm in električnim
 (1) (2)
tokom I2 = −1 A odrine iz začetne lege (1), kjer a
je za d = 15 cm oddaljena od zunanjega roba
vodnika, za c = 45 cm v končno lego (2) od ceva-
 I
 I2 b I2
stega vodnika s tokom I = 5 A. Zunanji polmer
 r1
vodnika znaša r1 = 5 cm, notranji pa r2 = 3 cm. r2
 d c
5. Določite vektor magnetizacije v točki T, ki
je tik nad zračno režo, za feromagnetno jedro
 I1
kvadratnega preseka A = 25 cm2 z navitjem z
 z
 T
N = 200 ovoji, če sila na vodnik s tokom I2 = 5 A
v zračni reži znaša F 2 = ex375 mN? Za ne-
 N x
 I2
linearno razmerje med gostoto magnetnega pre-
 √ F2
toka in magnetno poljsko jakost velja B = K H,
K = 0,05 Tpm/A. Predpostavite, da v reži ni
stresanja polja.
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
{
## p2
## p3
Rešitve:
 1. Za gibajoči se nabiti delec v električnem in magnetnem polju izračunamo Lorentzovo silo po
 enačbi
 F L = Q(E + w × B) = F e + F m
 Izrazimo električno in magnetno komponento:
 F e = QE = −1,6 · 10−14 C · (0, 5, 0) · 107 V/m = (0, −800, 0) nN
 F m = Q w × B = −1,6 · 10−14 C (0, 2, 0) · 107 m/s × (500, 0, 500) · 10−3 T = (−160, 0, 160) nN
 Seštejemo v končni rezultat:
 F L = F e + F m = (0, −800, 0) nN + (−160, 0, 160) nN = (−160, −800, 160) nN
 2. Vodnik modeliramo z dvema modeloma vodnikov – model polnega vodnika in model vodnika
 ekscentrične luknje (z električnim tokom v nasprotni smeri).
 Iz položaja ploskve (točki A in B) skozi katerega želimo izračunati magnetni pretok ϕ lahko
 razberemo, da model polnega vodnika ne prispeva magnetnega pretoka skozi ploskev.
 Izračunajmo modeliran tok I2, ki bi tekel po vodniku v ekscentrični luknji.
 I
 I2 = −JS2 = −
 π(a2 −b2) πb2 = −10 A
 Magnetni pretok razdelimo na dve območji, območje znotraj modeliranega vodnika in območje
 izven modeliranega vodnika.
 Z bµ0I2ρ Z 2eµ0I2 1 
 ϕ = ϕ1 + ϕ2 =
 0 2πb2 ldρ + b 2πρ ldρ = · · · = µ20Iπ2l2 + ln 2be
 1 
 ϕ = 4π · 10−7 Wb/Am(−10 A)10 m = −23,9 µWb
 2π 2 + ln 2
 Ker ni definirane referenčne smeri ploskve, nas zanima absolutna vrednost magnetnega pretoka
 |ϕ| = 23,9 µWb
 3. Najprej izračunajmo permabilnost µ1 v snovi 1:
 µ1 = Bz1 = 125 · 10−3 T = 125 · 10−4 Wb/Am = 0,0125 Wb/Am
 Hz1 10 A/m
 Nato izrazimo magnetno poljsko jakost v snovi 1:
 H 1 = B1 = (500, 250, 125) · T
 µ1 125 · 10−4 Wb/Am = (40, 20, 10) A/m
 Upoštevamo normalno komponento vektorja gostote magnetnega pretoka (se ohranja) in z-
 komponento vektorja magnetne poljske jakosti v snovi 2 (Hz2 = 1 A/m), kar nam omogoča
 izračun permeabilnosti snovi 2.
 µ2 = Bz2 = 125 mT
 Hz2 1 A/m = 0,125 Wb/Am
## p4
Tokovna obloga na meji feromagnetnih materialov je določena kot K = en × (H 2 − H 1). Z
 upoštevanjem Bx2 = 0 in By2 = 2,5 T dobimo
 K = en × (H 2 − H 1) = ez × (Hx2 − Hx1, Hy2 − Hy1, Hz2 − Hz1)
 K = (Hy1 − Hy2, −Hx1, 0) A/m = (0, −40, 0) A/m
4. Cevasti vodnik s koncentrično luknjo lahko modeliramo kot tokovno premico v osi cevastega
 vodnika. Delo magnetne sile lahko izrazimo kot
 µ0Ib 
 Am = I2(ϕ2 −ϕ1) = I2 − µ0Ib
 2π ln a +c +c +d +d +r1r1 2π ln a +d +d +r1r1
 Am = µ0II2b ln (a + c + d + r1)(d + r1) =. 14,9 nJ
 2π (a + d + r1)(c + d + r1)
5. Iz sile na vodnik I2 lahko izrazimo gostoto magnetnega pretoka v zračni reži B0.
 F 2 = I2l × B → B = −ez 1,5 T
 √
 Nadalje preko zveze B = K H izrazimo magnetno poljsko jakost H v jedru.
 H = B2
 K2 = 01,,05522 = 900 A/m
 Nato iz osnovne enačbe B = µ0(H + M ) izrazimo vektor magnetizacije:
 M = B −H
 µ0
 V točki T so vektorji H , B in M usmerjeni "navzdol", oziroma imajo smerni vektor −ez, torej
 je:
  1,5 T 
 M = −ezBz −(−ez)Hz = −ez =. −ez1,19 MA/m
 µ0 4π · 10−7 Wb/Am − 900 A/m
