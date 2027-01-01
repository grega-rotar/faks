## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
Prvi kolokvij, 5. maj 2003 a
 1. Zanka trapezne oblike in premi vodnik, a a
 2 2
 skozi katerega teče tok I = 100A, ležita v
 isti ravnini. Določite magnetni pretok φ a I
 a
 2 2
 skozi zanko! (a =10cm.)
 z
 2. Skozi razsežno tanko folijo, ki leži v
 ravnini z =0, teče ploskovni tok gostote y
 K
 K
 K =ey10 A/m. Določite vektor magnetne
 poljske HK jakosti v točkah nad ravnino, x
 z >0!
 K
 3. Ekscentričen cevast vodnik in vzporeden
 tanek vodnik tvorita dvovod. Določite z
 vektor magnetne sile na enoto dolžine
 levega vodnika!
 r0 I
 ( r0 =1cm, d =4cm, I = 3A.)
 0 x
 d
 I
 4. V magnetiku permeabilnosti µ1 =3µ0 je
 znan vektor gostote magnetnega pretoka:
 K K
 B = e 1T. Drugi medij je sprva zrak µ2
 y
 (1)
 permeabilnosti µ = µ, potem pa ga y
 2 0 α
 γ x
 zapolnimo z magnetikom permeabilnosti
 (2) (2)
 µ2 = 6µ0. Določite kot α −α(1), ki
 pove, za koliko se spremeni smer vektorja
 µ1
 gostote magnetnega pretoka v drugem
 mediju! (γ= 30 D. )
 5. Določite potrebno število ovojev, da bo v A
 zračni reži gostota magnetnega pretoka
 I
 Bzr = 0,4T! Jedro je iz litega železa;
 δ
 njegova magnetilna krivulja je na hrbtni N
 b
 strani lista!
 (I =10 A, a = 20 cm, b = 30 cm, δ= 1 mm.)
 a a
 Rešitve in rezultati bodo objavljeni na:
 http://torina.fe.uni-lj.si/oe
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
Prvi kolokvij, 5. maj 2003
Rešitve
 a
1. Zapišimo gostoto magnetnega pretoka v okolici l dρ
 a
 2 a 3
 premega vodnika:
 2
 K µI
 K ρ a 3
 I
 B=eϕ 0 .
 4
 2πρ
 Iz podobnih trikotnikov lahko zapišemo funkcijsko odvisnost dolžine (l) diferencialno
 tankega segmenta trapeza od integracijske spremenljivke ( ρ):
 l a/ 2 2ρ
 → l= .
 ρ= a 3 / 4 3
 K 2ρ
 K K
 Vektor diferenciala ploščine trapeza je: dA=e ldρ=e dρ
 ϕ ϕ
 .
 3
 Pretok je integral gostote magnetnega pretoka po površini trapeza. Integracijski meji sta
 a/ 2
 višini enakostraničnih trikotnikov s stranico in a:
 a 3 /2
 K K  
 K µ0I K 2ρ µ0I a 3 a 3 µ0Ia
 φ= B⋅dA= eϕ ⋅eϕ dρ=  − = =1 µWb.
 ∫ ∫  
 A 2πρ 3 π 3 2 4 4π
 a 3 /4  
2. Nalogo lahko rešimo tako, da neskončno ravnino razdelimo v tokovne premice vzporedne
 z y osjo in v določeni točki nad ravnino seštejemo prispevke posameznih premic; torej
 z
 integriramo po celotni x osi.
 Drug (bolj enostaven) način reševanja je
 z uporabo Ampereovega zakona. Glede
 y
 na Biot-Savartov zakon in iz skice
 1 a 2
 opazno simetrijo je očitno, da bo imel
 K
 a
 H od nič različno zgolj x komponento, x
 ta pa ne bo odvisna od x oziroma y
 4 3
 koordinate. Ker sta usmerjenosti poljske K
 jakosti nad in pod ravnino ravno
 nasprotni, lahko zapišemo Ampereov
 zakon za namišljeno kvadratno zanko 12341:
 K K
 H ⋅dl = H(2 a)+ 0+ H(2 a)+ 0 = K(2 a) → H = K / 2..
 v∫
 K
 K K
 Torej, za z > 0 velja: H = e xK / 2 = ex5A/m.
 Vidimo tudi, da je HK neodvisen od oddaljenosti od ravnine ter od x in y koordinate. Smer
 vektorja lahko določimo iz smeri ploskovnega toka KK tudi s pravilom desne roke.
## p3
3. Cevast vodnik si lahko predstavljamo kot »vsoto« dveh polnih vodnikov: vodnika (a)
 polmera r0 , katerega tok teče v isto smer kot tok cevastega vodnika, ter vodnika (b)
 polovičnega polmera r , katerega tok teče v nasprotno smer kot tok cevastega vodnika
 0 / 2
 in leži v luknji cevastega vodnika. Toka obeh vodnikov določimo iz tokovne gostote.
 Gostota toka v cevastem vodniku je:
 K I 4I
 K K
 J =ey =ey .
 2 2 2
 π r −(r / 2) 3πr0
 ( 0 0 )
 Toka vodnikov (a) in (b) sta po iznosu:
 2 2
 2 4I 2 4 r0  4I r0 I
 I( a) = Jπr0 = πr0 = I ; I( b) = −Jπ = − π = − ,
 2   2  
 3πr0 3  2 3πr0  2 3
 kjer pomeni minus nasprotno smer, kot je smer toka v cevastem vodniku.
 Zaradi vzajemnosti je sila na levi vodnik nasprotna sili na desnega.
 Zapišimo silo teh dveh tokov na desni vodnik (različna smer tokov – odbojna sila, enaka
 smer tokov – privlačna sila):
 K µ 4 K µ 1
 K K 0 2 K K 0 2
 F( a) = e xB( a)Il = ex I l; F( b) = e xB( b)Il = −ex I l;
 2πd 3 2π(d + r0 / 2) 3
 K K K K
 F F F( a) F( b) K µ 2  4 1  K
 levi desni 0
 = − = − − = −ex I − ≈ −ex46,7µN/m.
  
 l l l l 6π d d + r0 / 2
  
 (1)
4. Zapišimo mejni pogoj za prvo stanje (µ2 =µ0):
 tanγ µ1 (1) 1
 = →α = arctan( tan γ) ≈10,9 D.
 (1) (1)
 tanα µ2 3
 (2)
 Zapišimo še mejni pogoj za drugo stanje (µ2 =6µ0):
 tanγ µ1 (2)
 = →α =arctan(2tan γ)≈ 49,1D.
 (2) (2)
 tanα µ2
 (2) (1)
 Sprememba kota je α −α ≈38,2 D.
5. Označimo veličine levega stebra z indeksom 1, veličine srednjega stebra z indeksom 2 in
 veličine desnega stebra z indeksom 3. Privzemimo referenčno smer polja v prvem stebru
 navzgor, v preostalih dveh stebrih pa navzdol.
 Zapišimo srednje dolžine magnetnih poti posameznih stebrov:
 l1 =2a+b=0,7m,
 l2 =b=0,3m,
 l3 =2a+b−δ≅0,7m.
 Iz podane gostote magnetnega poljaBzr v zračni reži določimo magnetno poljsko jakost v
 reži in tretjem stebru:
 B3 = Bzr =0,4T ⇒iz karakteristike⇒ H3Fe ≈1300A/m,
 B2 0,4
 H3zr = = ≈318kA/m.
 −7
 µ0 4π.10
 Z integracijo magnetne poljske jakosti v smeri urinega kazalca okrog desnega okna
 izračunajmo H 2:
## p4
Hdl =0,
v∫
−H 2 l2 + H3zrδ+ H3Fel3 = 0,
 H3Fel3 +H3zrδ
H2 = ≅ 4090 A/m.
 l2
Iz karakteristike odčitamo gostoto B2 :
H2 ≅ 4090A/m⇒iz karakteristike⇒ B2 ≅0,7T.
Zapišimo »I. Kirchhoffov zakon« za magnetni pretok:
φ1=φ2+φ3,
B1 A= B2 A+B3 A,
B1 = B2+B3 ≅1,1T.
Iz karakteristike odčitamo magnetno poljsko jakost H 1:
B1 =1,1T ⇒iz karakteristike⇒ H1 ≅18000A/m.
Zapišimo integral magnetne poljske jakosti v smeri urinega kazalca okrog levega okna:
 Hdl = H 1l1+ H 2 l2=Θ = ΙΝ,
v∫
 Θ H 1l1+ H 2 l2
Ν= = ≈1380.
 Ι I
