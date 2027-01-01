## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 5. septembra 2002
 1. Snop treh žic vodi tok I. Določite silo na dolžinski meter ene od žic, če je
 polmer žic a!
 2. Simetričen bakren dvovod ima naslednje izmere: polmer žic je 5 mm, njuna medosna razdalja
 je 10 cm in dolžina dvovoda je 75 m. Izračunajte magnetni pretok med osema vodnikov, če
 dvovod vodi tok 30 A!
 3. Desni kolut ženemo z n obrati na minuto, levi pa se brez
 drsenja vrti ob njem v obratni smeri. Polmer desnega je a/2
 n
 polmer levega pa a.Izrazite inducirano napetost med osema
 uind.=?
 kolutov, če se vrtita v homogenem magnetnem polju gostote
 B, ki vpada pravokotno nanju!
 B
 4. Določite jalovo moč na dvopolu, ki je vzbujan s tokom
 R=50 Ω
 -1
 i ( t)=10cos(1000 s t) A! i (t)
 L=50 mH
 5. Tuljavo z induktivnostjo 20 mH in upornostjo navitja 1.5 Ω priklopimo na enosmerni
 napetostni vir z napetostjo 12 V in notranjo upornostjo 0.5 Ω. Izračunajte čas po priklopu, v
 katerem bo akumulacija magnetne energije v polju tuljave dosegla 50% te energije, po
 končanem prehodnem pojavu!
Rešitve so objavljene na: http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 5. septembra 2002
Rešitve
1. Določimo silo na npr. zgornji vodnik. Sili f1 in f2 (glej
 (1)
 I/3
 sliko), s katerima spodnja dva vodnika delujeta na B
 zgornjega, imata enaki navpični komponenti, ter
 nasprotni vodoravni. Rezultančna sila f = f1 + f2 ima zato
 a a
 le navpično komponento, ki je dvakrat večja od navpične
 f1 f2
 I (1)
 komponente sile f1: f = 2f1cos30D; f1 = B (velikost o o
 3 a a
 30 30
 sile na dolžinski meter, s katero spodnji levi vodnik
 µI 3 a a
 (1) 0
 deluje na zgornjega), kjer je B = gostota
 2π(2 a)
 I/3 I/3
 magnetnega pretoka, ki jo spodnji levi vodnik povzroča v
 osi zgornjega. Za velikost sile na dolžinski meter
 2
 I µ0 I 3 D µ0I
 zgornjega vodnika tako dobimo: f =2 cos30 = , smer te sile pa je navpično
 3 2π(2a) 12 3πa
 navzdol.
2. Magnetni pretok, ki ga med osema vodnikov povzroča
 ρ0=5 mm ρ0
 levi vodnik, je zaradi simetrije enak pretoku, ki ga φ=?
 povzroča desni vodnik: φ=φlev. +φdes. = 2φlev.. Pretok
 I I
 levega vodnika določimo tako, da med osema integriramo
 gostoto magnetnega pretoka Blev., ki jo povzroča ta
 vodnik. Izraz za gostoto, ki jo povzroča raven vodnik
 okroglega preseka, je različen za notranjost in zunanjost d
 ρ0 d ρ0 d
 µ0Iρ µ0I
 vodnika: φlev. = Blev., not.( ρ) ldρ+ Blev., zun.( ρ)ldρ= 2 ldρ+ ldρ, kjer je l = 75 m
 ∫ ∫ ∫ ∫
 2πρ0 2πρ
 0 ρ0 0 ρ0
 dolžina dvovoda. Ko integrala rešimo in pretok φlev. pomnožimo z 2, dobimo celotni pretok φmed
 µ0Il1 d 
 osema vodnikov: φ= + ln  3.15 mV ⋅s .
  
 π 2 ρ0
  
3. Inducirano napetost uind. med osema kolutov določimo kot vsoto inducirane napetosti uind1. med
 osjo in obodom levega koluta ter napetosti uind2. med obodom in osjo desnega koluta:
 2
 2 a n 2 n
 uind. = uind.1 + uind.2 = −πa Bf1 −π Bf2, kjer sta f 1= in f 2 = frekvenci vrtenja levega
  
 2 60 60
 ter desnega koluta (zaradi dvakrat večjega obsega je frekvenca levega dvakrat manjša od
 2
 2 n 2 a n
 frekvence desnega). Inducirana napetost med osema bo torej: uind. = −πa B −π B =
 60 4 60
 1 2
 = − π .
 80 a Bn
4. Jalova moč Q na dvopolu je enaka imaginarnemu delu navidezne moči S dvopola: Q = Im{S};
 1 * 1 2
 S = U I = ZI , kjer sta U kompleksor napetosti na dvopolu in Z impedanca dvopola:
 2 2
 -1
 jωLR j(1000 s ) ⋅(50 mH) ⋅(50 Ω)
 Z = = =25 ⋅(1+ j)Ω. Navidezna moč je potem:
 -1
 R + jωL (50 Ω)+ j(1000 s ) ⋅(50 mH)
 2
 S = 1 ⋅(25Ω) ⋅(1+ j) ⋅(10 A) =1250 ⋅(1+ j) VA in jalova: Q =1250 VAr .
 2
## p3
5. Po drugem Kirchhoffovem zakonu sledi: R = t=0 L=20 mH
 g 0.5 Ω
 Ug = Rgi+L d i dt+RLi. Od tod sledi diferencialna i
 di Rg +RL Ug
 enačba za tok i: + i= . Začetni pogoj za
 dt L L
 tok i, ki je tok skozi tuljavo, se glasi: i(0)=0 (kot
 trenutek priklopa tuljave na vir smo izbrali t=0). Rešitev diferencialne enačbe z začetnim
 Ug −t τ L
 pogojem je: i (t≥ 0) = 1−e kjer je τ= =10 ms časovna konstanta
 ( ),
 Rg+RL Rg+RL
 prehodnega pojava. Časovni potek akumulacije magnetne energije v polju tuljave je:
 2
 1 LU 2
 2 g −tτ
 Wm(t ≥0)= Li ( t)= 1−e . Čas po priklopu, ko ta energija doseže 50% svoje
 2( )
 2 2(Rg+RL)
 2
 LUg 1
 končne vrednosti Wm(t →∞)= 2, označimo s t0: Wm( t0)= m(t →∞). Od tod sledi:
 2(Rg+RL) 2W
 2 2
 LUg 2 1 LUg 2 1 1
 −t0τ −t0τ
 2 1−e = 2 ⇒ 1− e = ⇒ t0 =τln  12.3 ms .
 ( ) ( )
 2(Rg +RL) 2 2(Rg +RL) 2 1 −1 2
U = g
= g 12 V
R = L
= L 1.5 Ω
