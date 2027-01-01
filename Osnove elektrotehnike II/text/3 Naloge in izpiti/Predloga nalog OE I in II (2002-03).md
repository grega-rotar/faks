## p1
OSNOVE ELEKTROTEHNIKE I in II
 Predloga nalog za študijsko leto 2002/2003
 Pripravila Anton R. Sinigoj in Edi Bulić
(Predloga nalog v pdf formatu je dostopna na naslovu http://torina.fe.uni-lj.si/oe/. Na tem
naslovu so zbrane tudi izpitne in kolokvijske naloge z rešitvami.)
 Ljubljana, 2002
## p2
Kazalo
Osnove elektrotehnike I
1. Elektrostatično polje . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1
2. Časovno konstantno tokovno polje . . . . . . . . . . . . . . . . . . . . . . . . . . . . 17
3. Enosmerna električna vezja . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 19
Osnove elektrotehnike II
4. Magnetostatično polje . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 24
5. Dinamično elektromagnetno polje . . . . . . . . . . . . . . . . . . . . . . . . . . . . 29
6. Električna vezja spremenljivih tokov . . . . . . . . . . . . . . . . . . . . . . . . . . 33
 Magnetilne krivulje . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 41
## p3
## p4
1. Elektrostatično polje
1.1. V ravnini z = konst. je točka T(x,y), ki ni izhodiščna; v njej izrazite smernika eρ in eϕ s
smernikoma ex in ey − ter obratno!
1.2. V točki T iz naloge 1.1 je vektor L izražen s komponentama Lx in Ly oz. z Lρ in Lϕ. Določite
matriki, ki povezujeta oba para komponent!
1.3. V koordinatnem izhodišču in ravnini z =0 sta enotska vektorja f1 in f2, ki
oklepata z osjo X kota α in β. S pomočjo skalarnega in vektorskega produkta Y z=0
 f2
pokažite, da veljata tile enakosti:
 β f1
a) cos(α+β) = cosαcosβ−sinαsinβ in b) sin(α+β) = sinαcosβ+cosαsinβ.
 α
Napotek bodi: produkt izvedemo po definiciji, tega pa nato izenačimo s produktom, 0 X
pridobljenim po »receptu« za komponentno podana faktorja (produkta).
1.4. V kartezičnem oz. valjnem k. s. sta podani skalarni funkciji V(x,y) = 2xy in
U(ρ,ϕ) =5 cosϕ/ρ. Določite množico točk, kjer bo prva imela vrednosti 10, 20, ..., druga pa
vrednosti 50, 100, ...! In še: prvo izrazite kot funkcijo polarnih, drugo pa kot funkcijo kartezičnih
koordinat!
 2
1.5. Imamo vektorsko polje E=(Eρ, Eϕ)=k(cosϕ, sinϕ)/ρ. Na krožnici z radijem ρ=ρ0
skicirajte vektor E pri nekaj polarnih kotih ϕ! Kaj moremo reči o E = E na tej krožnici?
1.6. Izračunajte časovno po(v)prečje funkcije p(t) =UmImcos(ωt+α) cos(ωt+β). Pri katerih
odnosih med kotoma α in β bo to (poprečje) enako nič in kdaj največje?
1.7. Dano je vektorsko polje S(x,y) =(5y, 5x). S ⋅dl vzdolž zveznice
 Izračunajte (krivuljni integral) ∫
med točkama T1(0, 0) in T2(2, 3)! Kolikšen je ta integral po kakšni drugi poti med njima? Kaj
ugotavljamo?
1.8. Dano je vektorsko polje P=(3, 4, −5). Trikotna ploskev je napeta med točke T1(1, 0, 0),
T2 (0, 1, 0) in T3 (0, 0, 1); izračunajte ⋅da! (pretok polja P skozi trikotno ploskev)
 ∫P
1.9. Funkciji V(x,y) =sin(πx/a) sinh(πy/a) določite oba parcialna odvoda!
1.10. Točkasti naboj Q =1 µC se v danem trenutku t nahaja v točki T. Takrat in tam sta vektorja
 6
ELMG polja E=(2, 3, 1) kV/m in B=(−2, 1, 3) mT, naboj pa ima hitrost v =(3, −1, 2).10 m/s.
Določite vektor Lorentzove sile in njegovo velikost? Opišite trajektorijo gibanja delca z maso m, ki
»nosi« ta naboj, če bi bili omenjeni polji homogeni, torej krajevno in časovno neodvisni!
1.11. Ob času t=0 začne z ene plošče kondenzatorja odtekati (na drugo pa pač pritekati) naboj s
tokom i(t)/A =5 exp(−10t). Koliko električnega naboja je na plošči ob t 0, če je na koncu
 1 ≥
praznenja plošča brez naboja?
 1
## p5
1.12. Koliko elektronov prestopi namišljen presek žice v1 µs pri toku I =1 A?
1.13. Določite oddaljenost x in množino naboja Q , ki zagotavljata, Q Qx 4Q
 x
da bodo sile na vse tri točkaste naboje enake nič (Q =9 µC,
d =30 mm)!
 x d-x
1.14. Trije enaki točkasti naboji (naboj vsakega je Q) so razmeščeni na oglišča enakostraničnega
trikotnika. Kolikšen naboj Qx moramo namestiti v njegovo težišče, da bodo Coulombove sile na vse
štiri naboje enake nič?
1.15. Štiri enake točkaste naboje (naboj vsakega je Q) postavimo v oglišča kvadrata. Kolikšen naboj
Q0 moramo postaviti v njegovo težišče, da bodo električne sile na vse naboje enake nič?
1.16. V ogliščih tetraedra z robom a se nahajajo štirje enaki naboji (naboj vsakega je Q). Določite
električno silo na enega izmed njih! Zamislimo si, da bi bil eden od nabojev nasprotnega predznaka;
najmanj kolikšna bi bila tista sila, ki bi ta naboj še povlekla iz težišča preostalih treh stran, razdalje do
njih pa bi bile pri tem vseskozi enake? Je kakšna formalna razlika do primera, ko bi sistem treh
nabojev zamenjali z naelektrenim prstanom?
 1.17. Na gladki vodoravni površini se nahajajo tri kroglice z naboji:
 Q1 =Q, Q2 =2Q, Q3 =3Q. Prvi dve sta fiksno nameščeni na
 medsebojni oddaljenosti d, tretja pa je z vrvico dolžine l gibljivo
 pripeta na ostali dve, da je a+b =l > d. Določite razdalji a in b oz.
 stabilno lego tretje kroglice, če sama podlaga pri tem nima
 nikakršnega električnega učinka!
 1.18. Dve majhni naelektreni kroglici z nabojema Q1 in Q2 ter
 masama m1 in m2 sta na medsebojni oddaljenosti d. Kolikšno kinetično
energijo pridobi druga, ko jo prepustimo vplivu odbojne (Q1 Q2>0) električne sile, če je gravitacijska
sila med njima zanemarljiva? In kako je obratno, ko vlogi kroglic zamenjamo?
1.19. Najmanj kolikšno hitrost v0 mora imeti curek
elektronov ob »izstrelitvi«, da še premaga zaviralni učinek
električnega polja naelektrenega obroča? − Mesto izstrelitve
je daleč od obroča.
 1.20. Koliko dela opravi polje električne sile dveh premih
 nabojev (q in −q), da premakne točkasti naboj Q od točke T1
 do točke T2?
1.21. Zapišite vektor sile f e, sile na dolžinski meter na eno od
daljnovodnih vrvi s premimi naboji q1, q2 in q3! − Sistem nabojev je
uravnotežen: q1 +q2 +q3 =0. Kako je s trenutno vrednostjo in
poprečjem te sile, ko imajo naboji naslednje (harmonične) časovne
odvisnosti: q1(t) = q0 cosωt, q2(t)= q0 cos(ωt +2π/3) in q3(t) = q0 cos(ω t−2π/3). (Trifazni
sistem.)
 2
## p6
1.22. V in ob plasti (oblaku) nabojev, debeline d in gostote
 ρ, določite polje E! Kako interpretirati produkt ρd pri
 polju izven oblaka? Kolikšno hitrost v smeri Z osi bi moral
 tik pod oblakom imeti naboj Q z maso m, da bi ga še
 preletel? – Možnost trkov izločimo!
1.23. Ob n-p spoju je podana poenostavljena porazdelitvena funkcija prostorske gostote nabojev:
  x
 −ρ0 x ≤ x0
 ρ(x) =  x
 0 x > x0
Določite E(x), V(x) in napetost U =V(x0)−V(−x0) med krajnima mejama plasti nabojev!
1.24. Določite radialno funkcijsko odvisnost električne poljske jakosti v in ob dolgem, ravnem in
enakomernem curku elektronov dane gostote ρe in premera d =2ρ0!
1.25. V in ob krogelni lupini s prostorsko gostoto ρ= konst. določite vektor E!
Narišite funkcijski potek radialne komponente polja (Er) v odvisnosti od r!
Razmislite tudi o primeru, ko je d = r2 −r1 precej manjši od r2 in moremo naboj
v tanki lupini opisati s ploskovno gostoto σ=ρd.
1.26. Gostota prostorsko porazdeljenega naboja je podana s funkcijo:
 3
ρ(r)= ρ0 exp(−(r/r0) ). Določite jakost E=(Er, 0, 0) na splošni oddaljenosti r od centra oblaka!
1.27. Dani so trije ravninski sloji s ploskovnimi gostotami σ1 = −σ, σ 3σ
 2 =
in σ3 = −2σ. Določite jakost E v vseh štirih podprostorih!
 1.28. Dve naelektreni kovinski kroglici z nabojema
 Q in −Q sta mehansko povezani z izolacijskim
 distančnikom dolžine d, vse skupaj pa se nahaja v
 homogenem polju jakosti E0. Zapišite navor Me, ki deluje na tak, togo povezan
 par nabojev (t.i. točkasti električni dipol)!
1.29. Enaki vzporedni premi naboji so v prerezni ravnini razmeščeni v oglišča enakostraničnega
mnogokotnika. Določite silo fe (silo na dolžinski meter) na enega od teh nabojev!
1.30. Vprašanja iz nalog 1.18, 1.19 in 1.20 pokomentirajte v luči potencialne energije in potencialne
funkcije − potenciala!
1.31. Določite funkcijska poteka električnega potenciala pri nalogah 1.25 in 1.27!
1.32. Kolikšen je upadek potencialne energije elektrinskega para (dipola) v nalogi 1.28, ko se ta − pod
vplivom polja − »postavi« v smer polja E! »Sestavite« izraz za potencialno energijo dipola v takšnem
(homogenem) polju!
1.33. Opredelite funkciji V(x,y) in E(x,y) v splošni točki
T(x,y) v okolici dveh premih ( ±q − tim. »raznoimenskih«)
nabojev! Poenostavite zapisa za potencial in jakost, ko je s
 2 2
krepko pod x + y oz., ko je vprašanje po daljnjem polju
para premih nabojev!
 3
## p7
1.34. V preseku para »istoimenskih« premih nabojev skicirajte
 družino ekvipotencialk! (Dobljene so tim. Cassinijeve krivulje −
 med njimi je tudi krivulja, oblikovana kot ležeča »osmica«,
 imenovana leminiskata. Takšno potencialno sliko srečamo v
 okolici »dvojčka« kot izvedbe faznega vodnika npr. na našem
 400 kV daljnovodu.
1.35. Dva raznoimenska točkasta naboja sta vsaksebi na oddaljenosti l.
Opredelite lego ekvipotencialke s potencialom nič voltov, ko je Q1 ≥ Q2 !
 1.36. V medprostoru soosnih valjev s polmeroma a in b ter raznoimenskima
 nabojema/m ( ±q)določite družino devetih ekvipotencialnih ploskev!
 1.37. Dani sta dve tanki koncentrični krogelni lupini (polmerov r1 = r0 in r2 = 2 r0) z
nabojema Q1 in Q2. Določite relacijo med njima, da bo potencial znotraj notranje krogle enak nič!
1.38. V okolici štirih premih nabojev izrazite potencial V(T) z
razdaljami ρ1, ρ2, ρ3 in ρ4 ter skicirajte nekaj ekvipotencialk!
1.39. Premememu dipolu (Zgled 16.5 v OE) določite družino
ekvipotencialk in skicirajte vektor E v nekaj izbranih točkah! Izrazite
 2
 E dv zunaj valja polmera a na
tudi E2; kaj ugotavljate? Kolikšen je ∫
dolžini l? (Glejte nalogo 1.5.)
1.40. V prerezni (X,Y) ravnini so dani štirje primeri parov ekvipotencialk. Pri vsakem od njih določite
 100kV
 U=1kV
 a a a=10cm
 b b=20cm
 10kV 100V
 2c c c=5cm
 3d 2d d=1mm
lego in velikost premih nabojev ( ±q), ki med ekvipotencialkama »generirata« podano napetost U!
Izpeljite si tudi formule, ko sta geometrija in napetost splošno podana (oznake za geometrijo si izberite
sami).
 4
## p8
1.41. Potencial V podaja linearna funkcija: V(x,y,z)=ax+by+cz+d. (Homogeno polje!) Določite
E in E = E ter razmak med ekvipotencialkama s potencialno razliko U!
1.42. V (X,Y) ravnini, v ravnini z = konst., je potencial podan z enačbo: V (ϕ) = V0(1−ϕ/π), ϕ≤π.
Skicirajte nekaj ekvipotencialk in vektor E v nekaj izbranih točkah! Naloga nikakor ni izmišljena;
takšno porazdelitev potenciala srečamo ob dveh trakovih (mikrotrakasti liniji npr.), ki ležita na ravnem
substratu in se ravno še ne dotikata.
1.43. Dva vzporedna vodnika polmerov a in b ter medosne razdalje c oblikujeta nesimetričen dvovod.
Izrazite ekscentričnosti e in f , ki določata električni osi dvovoda oz. določite ekscentrično lego
pomožnih linijskih nabojev ( ±q), ki sta matematični nadomestek za naboja na obeh vodnikih!
1.44. Izrazite navora na oba točkasta dipola! Ali velja
za navora načelo vzajemnosti − recipročnosti?
1.45. Kovinsko kroglico (polmera r0 ) z nabojem Q
postavimo v homogeno polje jakosti E0. Kolikšen mora biti Q, da bo ploskovna gostota σv vseh
točkah površine kroglice nenegativna, σ≥ 0? (Zgled 18.3 v OE.)
1.46. Koaksialni kabel dolžine l=100 m, polmera žile ρ 1 mm in polmera plašča ρ 3 mm,
 n = z =
priključimo na vir z napetostjo U =1 kV. Določite funkciji V(ρ) in Eρ(ρ), gostoto σna stenah žil
ter sumarni naboj na žili oz. plašču kabla!
1.47. Izračunajte mejno množino naboja na kovinski kroglici polmera 1 cm, da v zraku, kjer ta je, še
ne pride do preboja! (Mejna jakost za zrak je pri normalnih atmosferskih pogojih okrog 29 kV/cm.)
1.48. Na kolikšnem potencialu je z množino Q naelektrena prevodna krogla polmera r0, če je
koncentrično »objeta« z nevtralno sferično prevodno lupino polmerov 2r0 in 3r0? Kolikšen potencial
zavzame lupina? Skicirajte tudi poteka V(r) in Er(r)! (Zgled 18.4 v OE.)
1.49. Določite polji E(x) in V(x)! Ugotovite tudi, kako je s tema količinama,
ko je vir priključen med srednjo in obe krajni plošči, ki sta takrat galvansko
 X
povezani in ozemljeni − na potencialu nič voltov?
 1 2mm
 1.50. Med katodo in anodo je potencial podan z
 4/3
 enačbo: V(x)/U = (x/d) . Določite količino
 100V
 naboja (prostih elektronov, ki se od katode
 pospešeno gibljejo k anodi) v curku prereza S! Kolikšen je el. tok v curku?
 S Kako je ta v relaciji z napetostjo U? Rezultat je vsekakor zanimiv: enačba
 razkriva (U,I)karakteristiko vakuumske diode, ki je sorazmerno blizu
 0 d X
 izmerjeni; bistveno odstopanje je v področju nasičenja, katerega pa
 zgornja enačba ne »pokriva«.
 1.51. Po obeh straneh dolgega Y
naelektrenega traku širine 2a in zanemarljive debeline je ploskovna X
 2 −1/2 -a a
gostota naboja podana z izrazom: σ(x) =σ0(1−(x/a) ) .
Določite množino naboja /m oz. q!
 5
## p9
a 1.52. Zunanja sila povleče majhno naelektreno kroglico (z nabojem Q ) na
 Q A dvojno oddaljenost od ozemljene prevodne stene; koliko dela opravi pri tem
 premiku? − S potencialom zrcalnega naboja si tu nimamo kaj pomagati!
B 6
 2a 1.53. Potencial je podan z enačbo: V(x,y) = Kxy, K =10 V/m2. Določite navor
 −9
 na dipol z el. momentom p =(1, 2).10 C.m, če je ta v T(x =1m, y =1m)!
1.54. Tri vzporedne žice enakih polmerov so mestoma galvansko
 1 2 3
 1cm
povezane in naelektrene z nabojem q1 +q2 +q3 = 2 q1 +q2 = q.
 1m 1m
Določite razmerji q1 /q oz. q 2 /q oz. procentualne deleže
celotnega naboja, ki jih prevzamejo posamezne žice!
1.55. Štiri vzporedne žice enakih polmerov,
r = 2 cm,dolžine l=100 min enakomernega razmaka
a = 20 cm so galvansko povezane in naelektrene.
Kolikšen odstotek celotnega naboja je na posameznih
žicah?
 1.56. Dve kovinski kroglici zanemarljivega polmera »nosita«
 naboja ±Q in se nahajata ena vrh druge nad ozemljeno
 prevodno podlago. Določite radij ρ0 krožnice na podlagi, na
 kateri se zamenja predznak funkcije σ(ρ)! Koliko naboja je
 znotraj te krožnice?
 1.57. Dolga tanka
 naelektrena žica z
 −
linijskim nabojem q =10 7 C/m se nahaja na višini
h =8 m nad zemljo. Določite ploskovno gostoto naboja
(σ) v točki T na površini zemlje, ki je od žice oddaljena
za 10 m!
1.58. Določite funkcijski potek gostote σ na prevodni podlagi (zemlji), če je vzporedno nad njo na
višini h obešen vodnik polmera ρ0 s potencialom V =U do zemlje! (Polmer je glede na višino
zanemarljivo majhen.)
1.59. Tanki naelektreni žici (q1 = q in q2 = −2 q) polmera ρ0 = a/10
ležita ob ozemljenem valju polmera a. Kolikšna sta potenciala žic?
1.60. Z nabojem q =18 nC/m naelektreno tanko žico debeline 1 mm
približamo k nevtralnemu prevodnemu valju premera 50 mm na
oddaljenost 25 mm. Izračunajte napetost med žico in valjem!
(Ekscentričnost v žici je zanemarljiva.)
 1.61. Določite razmerje med σmax. in σmin. na notranji steni tanke prevodne in
 ozemljene krogelne lupine, ko ta »objema« točkast naboj (Q)! Kolikšna je
 gostota σ v splošni točki notranjega dela stene? Kolikšna je sila na naboj?
 Kolikšen potencial bi zavzela krogelna lupina, če bi ne bila ozemljena, bila pa bi
 nevtralna? Bi naboj Q za to kaj »vedel«? − Če morda ne, zakaj ne?
 6
## p10
1.62. Ravni plošči kondenzatorja sta na medsebojni oddaljenosti d in ozemljeni; med njiju vstavimo
tretjo ploščo z nabojem Q, da je od ene oddaljena za x, od druge pa za d − x. Določite potencial te
plošče in naboja na krajnih dveh, če je površina vsake S! (d je mnogo manj kot S.)
1.63. Nevtralna prevodna krogla ima središče v osi naelektrenega prstana z nabojem Q =13 nC.
Kolikšen potencial ima krogla, če sta radija obeh enaka in enaka 50 mm, težišči obeh pa sta 120 mm
vsaksebi?
 Y
 U
1.64. Med kovinskim valjem in vzporedno prevodno ozemljeno steno
je priključen vir z napetostjo U =1 kV. Določite potek σ(y) na steni
in ugotovite razmerje med σmax. in σmin. na valju! Koliko naboja je
na steni oz. valju na dolžini desetih metrov? Kolikšen odstotek
množine naboja valja je na prednji in kolikšen na hrbtni strani
 X
njegove površine?
 V=0V
1.65. Določite električno silo/m, delujočo na premi naboj q, če leži ta
simetrično v oddaljenosti a do obeh sten ozemljenega 90o-skega
 6cm 2cm
kovinskega vogala! Izrazite tudi funkcijski potek σna stenah vogala!
1.66. Nadzemni vod premera 3 cm je obešen na višini 10 m in ozemljen. Atmosferska poljska jakost je
usmerjena k zemlji in znaša 500 V/m. Določite gostoto naboja q na vodniku!
 1.67. Vzporedna nevtralna vodnika polmerov r =1cm,
 medsebojne oddaljenosti d =1 m in dolžin l =100 m ležita
 prečno v polju jakosti E 1 kV m. S kratkotrajnim vklopom
 0 =
 dosežemo, da se vodnika naelektrita z nabojema
 ±Q = ±ql.Kolikšen je ta Q, ki med preklopnim manevrom
steče skozi stikalo? Bi s takšno pripravo mogli meriti jakost polja? Bi bila kakšna druga geometrija
prevodnikov ugodnejša, primernejša? Kaj ko bi stikalo nadomestili z ampermetrom, zgornji dvovod pa
enakomerno vrteli okrog težišča (in ga verjetno skrajšali za kak meter)? Bi tako morda dobili
generator(?) in kakšen?
1.68. Kolikšna sila deluje na točkast naboj, če se ta nahaja pred kroglo z enakim nabojem in v
oddaljenosti, ki je enaka njenemu polmeru? Koliko dela bi bilo opravljenega, če bi »zadevo« prepustili
težnji sile?
1.69. Zamislimo si razsežen »plavajoč« atmosferski oblak nabojev enakomerne gostote in debeline
100 m na višini 500 m nad morjem. Nad morsko gladino izmerimo jakost enega MV/m. Kolikšen je
potencial vrhnje plasti oblaka (na 600 metrih), če predpostavimo, da nad njim ni polja (jakost polja je
nič); kolikšna je prostorska gostota nabojev v oblaku?
1.70. Za krogelni kondenzator, ki ga priključimo na napetost U, izpeljite funkcijsko odvisnost
E(r1)= f(r1,r2,U) in pri r 2 cm poiščite tisti r10, ki zagotavlja minimalno jakost ob površini
 2 =
notranje krogle!
1.71. V razmaku d med vzporednima ozemljenima ravninama se nahaja prostorski oblak nabojev
konstantne gostote ρ. Določite jakost in potencial v oblaku! Kolikšna je gostota σna stenah?
 7
## p11
1.72. Četvorček, štirje enaki vodniki polmerov b so vzporedni in razmeščeni tako, da tvorijo njihove
osi v preseku oglišča kvadrata s stranico a. Kolikšna je napetost med dvema sosednjima žicama, ko je
med drugi dve priključen generator z napetostjo U? Kako je s to stvarjo, ko prerezna slika osi ni
»lepa«, ampak so njihove osi na prerezni ravnini »razmetane«? − Vpeljite potrebne oznake in priredite
račun! Je izražena napetost kdaj nič; in če, zakaj?
1.73. Točkasti dipol se nahaja nad ozemljeno prevodno podlago, njegov moment pa je nanjo
vertikalen. Izrazite ploskovno gostoto naboja na podlagi! Bo kaj matematičnih »težav«, ko bo njegova
orientacija na podlago horizontalna?
1.74. Pred ozemljeno kovinsko steno ( x≥0) se v točki T ( 1 dm, 0, 0) nahaja točkasti dipol z
 1 −
 −9
momentom p =10 ex Cm. Določite gostoto ploskovno porazdeljenega naboja na steni!
1.75. Elektronski curek določene debeline in elektrinske gostote je »naciljan« soosno skozi primerno
debelejši ozemljen cilinder. Izrazite jakost in potencial v in ob curku!
1.76. Nad prevodno podlago s polkrožno izboklino je podan
 r 3
 0
potencial z izrazom: V(r,ϑ) = E0r1−( )  cosϑ.
  r 
Določite ploskovno gostoto naboja na podlagi in na
polkrožnem delu! Kje nad podlago je jakost polja največja in
kje najmanjša − kolikšna je ?
1.77. Vodni (kroglasti) kapljici polmera 2 mm sta predhodno nabiti in precej narazen ter imata −
vsaka zase − potencial 100 V. Kolikšen je potencial kapljice, ki nastane z združitvijo obeh?
1.78. V 1D prostoru je potencial podan s splošno funkcijo V(x). Izrazite E in ρna splošnem mestu!
Kako je s tem v 2D, ko je pot. podan kot V(x,y), in v 3D, ko je potencial zapisljiv kot V(x,y,z)?
1.79. Trasa nadzemnega voda s potencialom V0 do zemlje
poteka nad dolgim nasipom polkrožnega profila. Izrazite V
in E v splošni točki nad zemljo!
1.80. Dimenzionirajte simetričen zračni dvovod oz. določite
razmerje k =d /ρ0, da bo − pri stalni napetosti U med
vodoma − največja poljska jakost E minimalna! (Na
smiselno podoben način kot pri koaksialnem kablu v OE,
list 79/80, ali pri nalogi 1.70.)
1.81. Naelektreno telo z nabojem Q oblikujeta dva odrezana in na ravnih delih spojena dela kovinskih
krogel polmera r0. Določite potencial novega telesa, če je medsrediščna razdalja ravno 2 r0!
1.82. V ploščni kondenzator, z razmakom plošč d = 2 cm,
je vstavljen izolacijski listič relativne dielektričnosti ε 3
 r =
in debeline d /2. Določite električno poljsko jakost v zraku
(med zgornjo ploščo in lističem), če je kondenzator
priključen na vir napetosti 1000 V!
 8
## p12
1.83. Določite potek potenciala V(x) med ploščama kondenzatorja in
 jakost polja v obeh dielektrikih (v gumi, ε 3 in v zraku, ε 1)! Pri
 r = r =
 kolikšni napetosti U bi prišlo do preboja v zraku? (Prebojna jakost zraka je
 29 kV/cm.) Določite ploskovne gostote vezanih nabojev na stenah gume in
 ploskovno gostoto prostih nabojev na kovinskih ploščah!
 100 V ε0 2ε0 -50 V
 1.84. Določite množino naboja na srednji,
 ozemljeni plošči (V =0), če krajnima
 dvema (ploščama) vsilimo potenciala
 2
 100 V in −50 V! S=100 cm
1.85. Med ploščama kondenzatorja je zaporeden niz izolacijskih
slojev debelin d1, d2,...,dn in dielektričnosti ε1, ε2,...,εn; Površina
plošč je S. Plošči sta na potencialni razliki U. Določite razmerje
 1 cm 1 cm
φe /U! Razmislite tudi o primeru, ko bi se dielektričnost εmed levo
(x 0) in desno ploščo (x 2 = d) zvezno spreminjala po funkciji ε(x) =ε0 exp(x/d). Določite
 1 =
koordinato xk ekvipotencialne ravnine s potencialom V(x ) k U, k<1, če je desna plošča ozemljena!
 k =
 1.86. V dielektriku z ε 3 je podan potencial z
 r =
 3
 izrazom: V(x,y) =(x+2y+0,3).10 V. Določite
 potencial v točki T(0, 1 cm) nad dielektrikom!
1.87. Kovinska palica polmera a, s potencialom V0, ter ozemljen
koncentričen oklop (cev) notranjega polmera b sta do polovice
potopljena v olje (ε 4). Določite polja E, P, D in V v olju in
 r =
zraku!
1.88. Kovinska kroglica polmera r0 ima presežni naboj Q in je ovita v dielektrik debeline d = r0in z
ε 2. Določite polja E, D in V!
 r =
1.89. Opredelite elektrostatični sistem (lego
prevodnikov, izolantov in potrebne vire), da bo njemu
pripadajoč potek potenciala ustrezal podanemu
diagramu V(x)!
1.90. Za dielektrično palico, z ε=εrε0 in radijem ρ0, ki
jo položimo poprek v homogeno električno polje jakosti
E0 − ta je v smeri X osi −, je na voljo rešitev za potencial:
   
 εr −1 ρ0 2
 C0 −1− ( ) E0 ρcosϕ ρ≥ρ0
  1
  εr + ρ 
 V(ρ,ϕ)=
 2
 
 C0 − E0 ρcosϕ ρ≤ρ0
 
  εr +1
Preverite, ali rešitev zadošča mejnim pogojem na/ob stiku palice in okoliškega zraka?
1.91. V nalogi 1.49 določite polja E, P, D in V, če je ožji presledek (med levima ploščama) izpolnjen z
dielektrikom susceptibilnosti χ 2,širši presledek (med desnima ploščama) pa z dielektrikom
 1 =
susceptibilnosti χ 4! Kolikšne so ploskovne gostote prostih nabojev na posameznih stenah
 2 =
prevodnih plošč?
 9
## p13
1.92. K nalogi 1.48 obdelajte − v smislu teksta − primer, ko je med kroglo in lupino izolant
dielektričnosti ε, zunaj lupine pa je dielektrik zrak! Na kaj spominja potek potenciala − V(r)−, ko ε
»limitira« k neskončnosti?
 1.93. Imamo tri razsežne prevodne plošče z vmesnima
 dielektrikoma. Zunanji dve priključimo na vir, notranjo
 pa ozemljimo. Kolikšna sta potenciala krajnih plošč?
 1.94. V izolantu dielektričnosti 4ε0 je zračni mehurček
 premera 1 mm, v njem pa je poljska jakost 10 MV/m.
 Določite vektor el. poljske jakosti v izolantu tik ob
mehurčku! − To izrazite v primernem k.s.
1.95. Ravnina z= 0je meja dveh izolantov; prvi, v z < 0, ima dielektričnost 2ε0, drugi, v z > 0, ima
dielektričnost 4ε0. Električno polje v prvem je homogeno z jakostjo E =(1, 2, 2) kV/m.Izračunajte
napetost med točkama T1 in T2, ki sta si zrcalni preko meje in od nje oddaljeni za 5 mm!
 1.96. V izolatorju − njegova el. susceptibilnost je
 enaka 2 − se je pojavila razpoka širine d. Izrazite
 el. napetost med označenima točkama, če sta ti na
 oddaljenosti 6d, homogeno polje E0 pa vstopa na
 mejo pod kotom 600 glede na normalo reže!
1.97. Pod katerim kotom mora vstopati homogeno električno polje v izolacijski listič z dielektričnostjo
εr, da bo gostota energije povsod (pred, v in za lističem) enaka!
 r=1cm
 a
 a=30cm
1.98. Izračunajte dozemno kapacitivnost galvansko povezanega
 a
daljnovodnega trojčka! − Privzetek: naboji na vrveh so enaki.
Čim višje je obešanje, toliko bolj je to res.
 h=10m
1.99. Določite modelno kondenzatorsko vezje nadzemnega
dvovoda polmera žic 1 cm, če sta vrvi obešeni ena vrh druge na
višinah 5 in 6 m in sta dolgi po 1000 m! Koliko naboja/m je na
obeh žicah in koliko na zemlji, če med žici priključimo napetostni vir (U g =100 kV), spodnjo pa
ozemljimo? Kolikšen potencial zavzameta žici do zemlje, če spodnje ne ozemljimo?
1.100. Dve daljnovodni vrvi premera 3 cm in dolžine 50 km sta obešeni na višini 5 m nad zemljo v
medsebojni oddaljenosti 5 m. Določite naboja na vrveh, če med njiju priključimo vir napetosti 100 kV!
1.101. Določite funkcijsko odvisnost C(x) triploščnega
 x
kondenzatorja pri premakljivi srednji plošči! Plošče so enake, s
površino S. d-x
1.102. Za koliko procentov se poveča kapacitivnost ploščnega kondenzatorja s površino plošč S in
medsebojnega razmaka d, če vzporedno med njiju položimo dielektrični listič debeline d/2 in el.
susceptibilnosti χ 3?
 e =
 10
## p14
1.103. Določite potencial desne plošče! Kolikšna je gostota
σna desni plošči? Kolikšna je kapaciteta tega triplastnega
kondenzatorja, če je površina plošč 1 dm2?
 1.104. Za koliko odstotkov se
 poveča kapacitivnost dvovoda z
 razmakom d, če med žici polmera
 d/100 simetrično položimo
nevtralno kovinsko cev premera d/2?
1.105. Izrazite kapacitivnost dvovoda dolžine l, če se ta nahaja
vzporedno ob razsežni (visoki) ozemljeni bakreni pločevini in je r << a!
 1.106. Izračunajte kapacitivnost 10 m
 dolgega dvovoda, ki se nahaja
 simetrično ob ozemljenem
 kovinskem vogalu! Koliko procentov
 je ta večja od tiste, pri kateri vogala
 ne bi upoštevali?
 1.107. Vodnik je položen vzdolž globokega
 ozemljenega žlebu. Določite kar najboljšo
 aproksimacijo kapacitivnosti! − Neskončno
zrcaljenje.
1.108. Dve žici polmerov 2 cm in 2 mm in medosne oddaljenosti 1 metra tvorita
dvovod. Kolikšna je kapacitivnost na dolžinski meter? V katerem procentualnem
deležu bi se razdelil naboj med obe žici, če bi ju na konceh kratkostično spojili,
celotno zanko pa naelektrili z nabojem Q? 90
 1.109. Dvovodu, ki se nahaja simetrično med dvema
 d/2
 razsežnima ozemljenima ploščama, izračunajte
 kapacitivnost/m!
 d/2
 1.110. Dva vodnika premera 3 cm sta obešena nad
zemljo na višini 5 m v medsebojni oddaljenosti 5 m in sta ozemljena. Kolikšen bo naboj na vodnikih,
ko bo sistem izpostavljen vertikalnemu atmosferskemu polju jakosti 50 kV/m in kolikšna bo takrat
jakost polja v točki, ki je tik nad zemljo in je enako oddaljena od obeh vodnikov?
1.111. Krogla polmera 40 cm je za 10 cm dvignjena nad prevodno podlago. Določite kapacitivnost
takšnega sistema!
1.112. Kovinske cevi z notranjimi radiji 10, 12, 14, 16 in 18 cm in debelinami sten po 1 cm, enakih
dolžin (4 m), so koncentrično vstavljene ena znotraj druge. Kolikšna je nadomestna kapacitivnost med
notranjo in zunanjo cevjo?
1.113. Koaksialni kabel dolžine 100 m, z radijem žile 2 mm in radijema oklopa 4 mm in 5 mm, ki ni
ozemljen, ima izolator dielektričnosti 3ε0. Tak kabel je položen nad ozemljeno prevodno podlago, da
je os kabla 13 mm nad podlago. Izračunajte nadomestno kapacitivnost med žilo in podlago!
 11
## p15
1.114. Vodnik premera 3 mm je ekscentrično položen v kovinsko cev notranjega premera 8 cm.
Določite kapacitivnost takšnega sistema, ki je dolžine 54 m, vodnik pa je iz osi cevi izmaknjen za
 polovico njenega radija! − Ekscentričnost znotraj žice je
 zanemarljiva.1
 1.115. Ocenite kapacitivnost sistema, ki ga tvorita kovinska
 krogla polmera r 20 cm in koncentričen krožni ovoj
 0 =
 polmera ρ1 = 40 cm ter debeline žice 2ρ0 =1 mm, če vemo
 za kapacitivnost samega ovoja; ta je:
 2
 Covoja ≅ 4πε0ρ1 /ln(8ρ1 /ρ0).
1.116. Kolikšen procent celotne elektrine Q obeh
kondenzatorjev se izmenja med paroma plošč
kondenzatorjev, ko dielektrični listič potegnemo iz
levega v desni kondenzator? − Razmak levih plošč je
za dve debelini lističa, razmak desnih pa za eno.
1.117. V homogenem polju jakosti E0 leži dielektrični listič susceptibilnostiχ 1tako, da oklepa
 e =
normala lističa s smerjo polja kot 45o. Ugotovite faktor povečanja gostote energije v lističu glede na
gostoto energije izven njega! Pri katerem vpadnem kotu (glede na normalo lističa) bi bil ta faktor enak
ena?
1.118. Med dvema vzporednima ozemljenima kovinskima ploščama je elektronski oblak. Prva plošča
je na x = −x0, druga pa na x = x0. Potencial med ploščama je podan z izrazom:
 2
V(x) =V0 (x/x0) −1 Določite naboj na ploščah in energijo med njima, če je S površina plošč!
 [ ].
1.119. Osamljeno prevodno telo ima kapacitivnost C do neskončne okolice; je naelektreno in na
potencialu V0. Koliko el. energije je akumulirano znotraj ekvipotencialke s potencialom V1, ki to telo
obkroža?
1.120. Koliko električne energije bo akumulirano na 10 km dolgi trasi nadzemnega vodnika polmera
2 cm, ki je obešen na višini 10 m od tal, ko ga priključimo na napetost 100 kV?
1.121. Izrazite množino električne energije v kroglastem elektronskem oblaku enakomerne gostote
ρin polmera r0!
1.122. Simetričen zračni dvovod (d , ρ0 , l) je naelektren z nabojem ±Q. Akumulacija el. energije je
odvisna od medosne razdalje, torej: We =We(d). El. silo med vodnikoma dvovoda določite s pomočjo
odvoda te (energije)! − Upoštevajte tudi ekscentričnost.
1.123. V kateri legi l drsnika linearnega uporovnega delilnika
bo skupna akumulirana energija v polju kondenzatorjev
ekstremna? Je to minimum ali maksimum?
 1.124. Polnilni tok kondenzatorja ima »žagast« časovni potek.
 Določite časovna poteka napetosti na in energije v polju
 kondenzatorja ter njuni časovni poprečji! Kdaj je režim
 kondenzatorja porabniški in kdaj generatorski?
1 ln20≅3
 12
## p16
1.125. Simetriči trifazni daljnovod dolžine 100 km, medosnih razdalj 5 m (osi so v ogliščih
enakostraničnega trikotnika) in polmera žic 2 cm je napajan s simetričnim sistemom medfaznih
napetosti (frekvence 50 Hz in efektivne medfazne napetosti U 400 kV) :u1 2= 2 Um cosωt,
 m =
u2 3= 2 Um cos(ωt + 2π/3) in u31 = 2 Um cos(ω t −2π/3). Določite poprečno akumulacijo el.
energije na trasi! − Zanemarite vpliv zemlje! Kolikšni so polnilni tokovi posameznih faznih vodnikov
na generatorski strani, če so na koncu trase vodniki »odprti«?
1.126. V (U,Q) diagramu opredelite tale gibalni proces. Imamo triploščni kondenzator; krajni dve sta
 ----- galvansko spojeni. Naboj kondenzatorja je ±60 µC. Pod
 x1 =0.6mm
 vplivom polja el. sile se srednja plošča približa spodnji na
 +++++
 +++++ oddaljenost x2 /2. Koliko dela opravi polje, če je
 x2 =0.4mm
 ----- kapacitivnost v začetni legi srednje plošče enaka 50 nF?
1.127. En centimeter pod gladino
olja (ε 5) se nahaja ena plošča,
 r =
en centimeter nad gladino pa druga
plošča kondenzatorja. Določite dvig
(h) gladine olja v polju
kondenzatorja, med ploščama, ko je
naboj na njiju privzet s konstantno
 −6 2
gostoto±σ= ±20⋅10 C/m . Gostota olja je 900 kg/m3 !
 1.128. Edino kondenzator kapacitivnosti 5C je predhodno nabit z
 nabojem ±Q. Koliko naboja steče s plošč tega kondenzatorja po
 C 2C
 5C
 preklopu stikala?
 + -
 4C
 1.129. Določite naboje na
 3C 6C
 kondenzatorjih po preklopu
stikala! (Pretvorba trikot-zvezda.)
 1.130. V narisani situaciji vezja sta
 zgornja kondenzatorja prazna, brez naboja, spodnji pa je nabit
 (U g=1000 V, C =1 µF, Q0 =3 mC). Nato stikalo za kratek čas sklenemo
 in spet odpremo. Kolikšne so zatem napetosti na posameznih kondenzatorjih?
1.131. Tri naelektrene kondenzatorje povežemo v sklenjeno verigo.
Opredelite nove (Q,U) razmere na njih! Kolikšen je energijski »defekt«?
1.132. Kondenzatorje s kapacitivnostmi C1 =C0, C 2 =2C0 in C 3 =3C0
predhodno naelektrimo z virom napetosti 1100 V, nato pa jih povežemo v sklenjeno zanko: plus
sponko prvega kondenzatorja z minus sponko drugega, plus sponko drugega z minus sponko tretjega
in še plus sponko tretjega kondenzatorja z minus sponko prvega. Določite nove napetosti na
kondenzatorjih!
1.133. Koliko naboja, napetosti in energije je na/v i-tem
kondenzatorju?
 13
## p17
1.134. Vrtilnemu kond. se s kotom zasuka od 00 do 900 kapacitivnost
 C1 linearno spreminja od C do 10C. V začetni legi (00) je naboj na 2C
 enak ±10 µC Za koliko stopinj moramo zavrteti os, da bo na
 omenjeni kondenzator priteklo ±15 µC naboja?
 1µF
 1.135. Izračunajte potencial spojišča A 3V
 in naboje ter napetosti na 1µF
 A
kondenzatorjih! 6V
 1µF
1.136. Določite razmerje r kapacitivnosti dveh kondenzatorjev, da bosta 12V
nadomestni kapacitivnosti njune vzporedne oz. zaporedne vezave v razmerju k! So za voljen k kakšne
omejitve?
 1.137. Izračunajte nadomestno kapacitivnost
 »neskončne verige« enakih kondenzatorjev!
 1.138. Sosednja oglišča šestkotnika
 (A,B,C,D,E,F) so med seboj povezana s
 kondenzatorji, hkrati pa tudi s kondenzatorji
 do centra (S) šestkotnika. − Vseh
 kondenzatorjev je torej dvanajst,
 kapacitivnosti teh so enake in znašajo po
 1 µF. Določite nadomestne kapacitivnosti:
CAB, CAC, CAD in CAS!
1.139. Med sosednja oglišča kocke je povezanih dvanajst enakih kondenzatorjev kapacitivnosti
C =1µF. Med dve najbližji oglišči (spojišči) pritisnemo napetost 1 kV. Kolikšni naboji so na
posameznih kondenzatorjih?
1.140. Med oglišča kocke povežemo (po robovih) dvanajst enakih kondenzatorjev kapacitivnosti
3 µF. Določite nadomestne kapacitivnosti med ogliščema (krajiščema) ali robu ali ploskovne ali
prostorske diagonale!
1.141. Koliko energije je na metru dolžine dielektričnega valja iz naloge 1.90?
1.142. V nalogi 1.88 določite razmerje, v katerem se celotna energija polja razdeli med dielektrik in
 okoliški zrak!
 1.143. V danem četveropolu T izrazite napetosti U U2 z
 1 in
 nabojema Q1 in Q2!
1.144. V neskončni verigi kondenzatorjev
tvorijo potenciali spojišč geometrično zaporedje:
Vi+1 = k Vi. Za k se dobita dve rešitvi; kaj katera
pomeni? V katerem deležu se razdeli energija
med vzdolžne in prečne kondenzatorje?
1.145. »Neskončna« veriga celic L, ki imajo v vzdolžni veji enake kondenzatorje kapacitivnosti C1, v
prečni veji pa enake kondenzatorje kapacitivnosti C 2 =C1/2, je na začetku priključena na vir
napetosti Ug. Skupaj koliko energije vsebujejo vzdolžni kondenzatorji in skupaj koliko energije
vsebujejo prečni kondenzatorji? Za kater faktor manjšo energijo vsebuje vsaka naslednja celica?
 14
## p18
1.146. Kolikšne so napetosti na kondenzatorjih po preklopu stikala?
 (C1 =3 µF, C2 =1,5 µF in C3 = C4 = 6 µF.)
 600 V
 +
 _
 C1 C3
 1.147. Vsi kondenzatorji imajo kapacitivnost
 C2 C4 C =10 nF. Koliko energije je v označenem 30V
 kondenzatorju? Koliko naboja je steklo skozi vsak
vir, če so bili predhodno (pred priključitvijo virov) vsi kondenzatorji
prazni?
1.148. Dva kondenzatorja sta vezana zaporedno na napetostni vir. Seštevek
 8V
njunih kapacitivnosti je C0. Kolikšni morata biti njuni kapacitivnosti, da bo
skupna električna energija v njiju 3/4 največje možne?
 30pF 20pF
 1.149. Koliko naboja odteče v zemljo po 1µF
 8µF
200V -200V
 vklopu stikala?
 Ug =?
 2µF
 A B
 1.150. Kolikšna sta C in Ug, če sta
 VA =6 Vin VB =1 V?
 C=? 20µF
 1.151. Določite razmerje C/C1, da bo na
 kond. C1 napetost kU; k < 0,5!
 1.152. Določite Cx, da bodo el. energije v
 vseh treh kondenzatorjev enake?
1.153. Simetričen trovod enakih vodnikov premerov 3 cm in
 −6
medosnih oddaljenosti 6 m je naelektren z naboji q=2 ⋅10 C/m, −q/2 in −q/2. Koliko
električne energije je akumulirano na 100 km trase trovoda? − Učinek zemlje zanemarimo!
1.154. Dielektrični listič susceptibilnosti 5 leži vzporedno med ploščama predhodno naelektrenega
kondenzatorja in zapolnjuje 70% medploščne oddaljenosti. Za koliko % se poveča akumulacija el.
energije v kondenzatorju, ko listič v celoti izvlečemo iz njega?
1.155. Dva enaka zračna kondenzatorja povežemo vzporedno in naelektrimo z nabojem ±Q. Enega od
njiju nato potopimo v kad z oljem električne susceptibilnosti χ 3. Določite množino naboja, ki se
 e =
pri tem izmenja med kondenzatorjema! Za koliko procentov se pri tem zmanjša akumulacija električne
energije v polju obeh kondenzatorjev skupaj?
 1.156. Kondenzatorja, od katerih je levi predhodno
 nabit s ±Q, vežemo najprej v »stik«, nato pa v
 »protistik«. Kolikšen del začetne energije ostane na
 koncu še v polju obeh kondenzatorjev?
1.157. Imamo tri kondenzatorje. Prvi, s kapaciteto C1, je naelektren, druga dva pa sta prazna. S prvim
naelektrimo drugega, z naelektrenim drugim pa naelektrimo še tretjega. Kolikšni sta kapacitivnosti C2
in C3, da bo na koncu obeh postopkov el. energija v polju vseh treh kondenzatorjih enaka? – Zaradi
lažjega fizikalnega razmisleka si k drugemu kondenzatorju mislite zaporedno vezan upornik!!
 15
## p19
1.158. Pri nalogi 1.99 določite vstopno/iztopna
tokova v enostransko odprt nadzemni dvovod!
Napetost vira je harmonična časovna funkcija:
ug(t) =Ug m cos 100πt, Ug m = 30 kV. Kje
teče razlika obeh tokov? Kolikšni so ti tokovi
na 100, 200, ..., 1000 metrih trase?
 16
## p20
2. Časovno konstantno tokovno polje
2.1. Izračunajte upornosti krožnim
ovojem (toroidom) danih presekov!
(Oznake za geometrijo in snovnost si
izberite sami.)
 2.2. Skozi
 izolacijo
 koaksialnega kabla teče tok v radialni smeri od žile proti plašču. Na dolžini
 l kabla je ta tok enak I. Določite napetost U med žilo in plaščem, če je
 polmer žile a ter plašča b! Specifična prevodnost izolacije med žilo in
 plaščem je γ.
 -1
2.3. Za koliko procentov se poveča upornost bakrenemu navitju (α 0,0039 K ), ko se njegova
 Cu =
temperatura dvigne s 40 oC na 100 oC?
2.4. Vzdolž en meter dolge Fe žice s presekom S se njena temperatura linearno spreminja od 20oC do
120oC. Za koliko odstotkov je upornost tega kosa žice večja kot v primeru, ko je vsa žica na
 -1
temperaturi 20oC, če je temperaturni koeficient α 0,0045 K ?
 Fe =
 2.5. Določite izraz za el. upornost
 »razsežne« kovinske plošče med
 priključkoma žic okroglega preseka!
2.6. Določite upornost stene pločevinastega lončka med
priključnima žičama!
 7
2.7. Krogelna lupina iz pločevine (γ=10 S/m) ima polmer
0,5 m in debelino 2 mm. Priključni žici polmera 1 mm sta
prispajkani diametralno na kroglo. Kolikšna je upornost med
priključkoma?
 2.8. Določite potencialni lijak − V(ρ) − na površini zemlje
 ob paličastem ozemljilu, ko iz zemlje v ozemljilo in odvod
 teče tok 100 A! Kolikšne so »napetosti koraka«, če je ta
 (»vojaški«) dolg 0,75 m? (Glejte Zgled 34.4 v OE.)
 2.9. Izračunajte ozemljitveno upornost zakopanega
 krogelnega ozemljila, katerega središče je na globini 1 m,
 −
 ima pa polmer 1 m; γzemlje =10 2S/m.
 2.10. Dve votli kovinski krogli polmerov r =1m plavata do
 polovice potopljeni na morski gladini v medsebojni
oddaljenosti d =50 m. Izračunajte električno upornost konduktivne poti med kroglama, če znaša
specifična prevodnost γ 3.5 S m!
 morja =
 17
## p21
2.11. V nalogi 1.125 (ali 1.158) določite toplotne izgube v Cu vrveh zaradi polnilnega toka, če upada
jakost toka na trasi linearno od vrednosti vztopnega toka (na začetku) proti vrednosti nič (na koncu
trase)! Kolikšno je časovno poprečje te moči?
2.12. Skozi upornik upornosti 10 Ω povečujemo v časovnem intervalu ene minute tok linearno od 0 do
20 A, potem pa tok izklopimo. Koliko toplote se sprosti na njem do trenutka, ko skozi njega steče že
polovica celotnega naboja?
2.13. V bližini naelektrenega prstana je potencial podan s temle
aproksimativnim izrazom:
 Q 8ρ0
 V(T) ≅ ln ,
 2
 4πε0ρ0 a
ob pogoju, da je razdalja a << ρ0. Z njegovo pomočjo določite ozemljitveno upornost krožnega ovoja
polmera 10 m, ki je vkopan v globino 0,5 m, žica pa ima polmer 1 cm; γ 0,003 S/m.
 zemlje =
 2.14. Ploščati vodnik širine a in debeline b vodi tok I.
 Določite porazdelitev tokovne gostote J(x), če je (zaradi
 I
 temperaturnega gradienta med robovoma traku)
 specifična električna upornost nehomogena in podana z
 izrazom ρ(x)= Ax+B!
 X
2.15. V prevodnem kvadru z robovi a, b in c je temperatura podana po
funkciji: ϑ(x)=(ϑ2 −ϑ1) x/a+ϑ1 − se linearno spreminja od ϑ1 do ϑ2.
Pri izhodiščni temperaturi ϑ 20oC je specifična upornost prevodnika
 0 =
ρ0, temperaturni koeficient pa je α. Izrazite upornost kvadra, ko teče tok
vdolž osi Z! − Kolikšna bi bila upornost kvadra, če bi bila sp. prevodnost
podana s funkcijo: γ(x) = f(x), npr. f(x) =sin(π/a)x?
 −x/d
2.16. Med ravnima ploščama, x= 0 in x = d =1 cm, je uporovna masa z γ(x) = γ0 e ,
 −3
γ0 =5.10 S/m. Desna plošča (x = d) je ozemljena, leva pa je na potencialu 20 V. Določite
koordinato ekvipotencialke s potencialom 10 V! Iščite podobnosti z nalogo 1.85!
2.17. Izrazite upornost grelne spirale, ki je podana z enačbo v polarni obliki: ρ(ϕ) = f(ϕ)! − Npr.
Arhimedova ali logaritmična spirala z N zavoji. Potrebne podatke oz. oznake si izberite sami!
2.18. Določite upornost zelo razsežne plošče debeline h in
specifične prevodnosti γmed krožnima luknjama polmerov a, ki
sta na medsrediščni oddaljenosti d?
2.19. Koaksialni kabel je priključen na napetost 10 kV. Radij žile
je 0,3 cm, radij plašča pa 1 cm. Specifična prevodnost izolacije je
10-10 S/m. Določite gostoto izgubnega (prečnega) izolacijskega
toka ob plašču kabla in celoten izgubni tok na dolžini desetih kilometrov! Kolikšne so izolacijske
izgube?
 18
## p22
3. Enosmerna električna vezja
3.1. Najmanj koliko baterij z napetostjo Ug in notranjo upornostjo Rg moramo povezati vzporedno, da
bo pri napajanju bremena R b = Rg /2 napetost na njem večja od 91% Ug?
3.2. Dve greli vežemo prvič vzporedno, drugič pa zaporedno na napetostni vir. Določite razmerje
njunih upornosti, da bosta moči obeh grel skupaj pri prvi oz. drugi vezavi v razmerju 5:1!
 3.3. Izračunajte nadomestno upornost mostičnega vezja!
 3.4. Sosednja oglišča šestkotnika (A,B,C,D,E,F) so med
 seboj povezana z enakimi uporniki, hkrati pa tudi z
 enakimi uporniki do centra (S) šestkotnika. − Vseh skupaj
je dvanajst. Določite nadomestne upornosti: RAB, RAC, RAD in RAS!
 3.5. Določite in skicirajte funkcijsko odvisnost upornosti R ( ) med
 nad. ϕ
 sponkama (vedno) diametralno ležečih drsnikov na obodu električno
 kratko premoščenega uporovnega obroča upornosti R!
 3.6. Dva realna (izgubna) kondenzatorja z enakima izmerama in
 različnima izolacijskima snovema (ε 1≠ε2 in γ 1≠γ2) vežemo
 zaporedno in priključimo na napetostni vir. Kakšno je nadomestno
 vezje? Ali je to kondenzatorski ali uporovni delilnik?
 3.7. Določite upornosti R1 in R2, da
bo žarnica pravilno napajana, pri tem pa bosta moči na njiju enaki!
Podatke za U, Us in Ps si izberite sami.
 3.8. Določite funkcijsko odvisnost
 Ub(l,k)/U linearnega potenciometra, če
 podaja l lego drsnika, k pa je razmerje R / b! Kako si stojita »nasproti«
 p R
 linearnost delilnika in izkoristek (Pb(l,k)/ Pcel.)?
 3.9. Pri kateri vrednosti spremenljivega upornika
 bo moč na bremenu (Rb =10 Ω) enaka 40 W?
 3.10. Koliko energije dajo v eni
 minuti v vezje posamezni
 generatorji? Je katera od nijih
 negativna; in če, kaj to pomeni?
 3.11. Določite moč na uporniku
 upornosti 1 Ω!
 19
## p23
3.12. Določite moči na posameznih pasivnih elementih v
 narisanem vezju!
 3.13. V vezje je vključen nelinearen element (Zener dioda)
 z dano karakteristiko. Določite moči obeh generatorjev in
 moči na posameznih pasivnih elementih!
3.14. Pri kateri vrednosti spremenljivega upora R1 bo moč na
R* enaka nič? (R =1 kΩ, I0 =10 mA, U0 =20 V)
 3.15. Upornost R
 nastavimo tako, da
 je moč na njem
 maksimalna; kolikšna
 je?
3.16. Poiščite enačbi, ki povežeta tokova z napetostima −
 in obratno! (R1 =1 Ω, R2 =3 Ω)
 3.17. Pri
 sklenjenem stikalu sta:I 5 mA, I 1 mA.
 1 = 2 =
 Določite I 2, ko je stikalo (S) odprto!
3.18. V zgornjem položaju stikala kaže A-meter (RA ≅0 Ω)
tok 2 mA. Kolikšen bo tok skozi stikalo v spodnjem položaju?
3.19. Razmislite o Theveninovem nadomestnem vezju dvovoda
nad zemljo, ko je med eno žico in zemljo priključen vir
napetosti Ug, druga žica pa je prosta! − Eno sponko
nadomestnega vezja predstavja prosta žica, drugo pa zemlja.
3.20. Kolikšna je napetost na označenem uporniku?
 20
## p24
3.21. »Neskončno« upornikov upornosti R je planarno
 povezanih med kvadratno mrežo spojišč. Določite
 nadomestno upornost med sosednjima spojiščema!
 Kolikšna je ta, ko je mreža trikotna ali šestkotna?
 Kolikšna je ta, ko je mreža upornikov prostorska:
 kubna, tetraedrska, ... − prostorsko simetrična
 »zloženka«?
 3.22. Določite I, da
 bosta moči na
 upornikih enaki!
 3.23. Določite priključno napetost U, da bosta moči na upornikih
 enaki!
 3.24. Izračunajte VA, Jα in Pg!
 3.25. Določite največjo moč, ki jo more
 +
80 V 30 Ω
 prejemati spremenljiv upornik R !
 3.26. Enosmernemu linearnemu viru smo izmerili (U,I) karakteristiko: tok
 R
 + kratkega stika je 1 A, napetost odprtih sponk je 3 V. Pri kateri bremenski
60 Ω 80 V
 upornosti bo moč na bremenu (3/4)Pmax.?
 3.27. Določite vrednost maksimalne možne moči na spremenljivem
 uporniku!
 3.28. Pri odprtem stikalu (S) kaže
 V-meter 48 V, pri zaprtem pa 40 V.
 Določite Nortonov oz. Theveninov
 nadomestni vir k danemu aktivnemu
 linearnemu vezju!
 3.29. Dano vezje med sponkama »a« in »b« nadomestite s
 Theveninovim in Nortonovim ekvivalentnim
 generatorjem!
 3.30. Danemu aktivnemu
 dvopolnemu linearnemu
 vezju določite ekvivalentno
 Theveninovo nadomestno
 vezje!
 21
## p25
3.31. Verigo žarnic dopolnite z elementi, ki bodo
 zagotavljali njihovo pravilno napajanje!
3.32. Pri kateri legi drsnika bo moč v vezju največja?
 3.33. S
 kolikšnima
 močema
 obratujeta
 generatorja?
 +
 80 V 10 Ω
 3.34. Določite moči na upornikih!
 20 Ω
3.35. Dvožilni kabel dolžine l=6400 m ima stik na ozemljen oklop.
S spremenljivim upornikom uravnotežimo Wheatstonov mostič pri +
 20 Ω 80 V
R1 =222 Ω. Koliko metrov od merilnega mesta se nahaja kratek stik?
3.36. Linearna vira z napetostima odprtih sponk, Uo1 =20 V, Uo2 =10 V, in tokoma kratkih
stikov,Ik1 =1 A, Ik2 =2 A, vežemo enkrat vzporedno, drugič zaporedno; katere karakteristike imajo
tako pridobjeni novi viri?
3.37. Izračunajte moč napetostnega generatorja!
 3.38. Izračunajte tok I0!
 3.39. Določite maksimalno moč na spremenljivem
 uporniku!
 3.40. Pri katerih vrednostih upornosti R1, R2 in R3
 bodo moči na vseh petih upornikih mostičnega vezja
 enake? – Podobno vprašanje bi si postavili pri C
 vezju (s kondenzatorji) in vprašali: kolikšni naj so
 C1, C2 in C3, da bodo energije v polju vseh petih »kondijev« enake(?); ko
 seveda dana upornika zamenjamo s kondenzatorjema npr. kapacitete
 C =1 mF;in še: kolikšna bi bile energije v kondenzatorjih?
 22
## p26
3.41. Največ koliko toplote se more sprostiti na spremenljivem
uporniku v eni uri?
 3.42. Pri katerem Rx bo napetost na
 njem 20 V? Ali še: napetostni vir naj
 ima 100 V, neznanega zamenjamo s
 50 ohmskim, drugega pa z dvesto
 ohmskim. Kolikšen tok naj ima
 tokovni vir, da bosta moči na
upornikih enaki?
 3.43. Določite moči, s katerima obratujeta generatorja!
 3.44. Dimenzionirati želimo takšen uporovni delilnik, celico L, da bo
 vhodna upornost polovica bremenske upornosti, bremenska napetost pa
 polovica vhodne napetosti. Kolikšna sta iskana upora te celice? In še
 splošno: kako je s tem, ko je prvo razmerje enako a, drugo razmerje pa
 je enako b!
3.45. Četveropol X iz naloge 3.16 je na vhodni strani priključen na tokovni vir s tokom Ig. Določite
Nortonov nadomestni generator za sponki na izhodu!
3.46. Danemu četveropolu (delilniku) določite koeficiente upornostne,
prevodnostne in verižne matrike!
3.47. Določite vhodne upornosti neskončnih verig enakih četveropolov
T ali Π ali X! Kako je pri njih s tokovnim, napetostnim in močnostnim
slabljenjem?
 3.48. Pri katerem Rx bo izvor oddajal največjo moč?
 3.49. Pasivni linearni četveropol je podan s parametri oz. z
 upornostmi R11, R12 in R22. Izrazite razmerje moči,
 P2/P1 =U2(−I2)/U1I1, če je U2 /U1 =α!
3.50. Dimenzionirajte četveropola Τ in Π , ki bosta na vhodu nudila prilagoditev na upornost R10, na
izhodu na upornost R20, pri tem pa bo slabljenje (U / 1) zavzelo predpisano vrednost a. Ali so za
 2 U
R10, R20 in a kakšne omejitve in katere?
3.51. »Neskončno » dolg kabel z vzdolžno upornostjo r (ohm/m) in prečno prevodnostjo g (mho/m) je
na enem koncu priključen na vir z napetostjo Ug. a) Kolikšen je vhodni tok; ali: kolikšna je vhodna
upornost? b) Na katerih dolžinah kabla je napetost med žilama le še 90, 80, 70, ....,10% Ug?
c) Kolikšna bi bila vhodna upornost, če bi na omenjenih dolžinah napravili med žilama kratek stik?
 23
## p27
4. Magnetostatično polje
4.1. Primerjalno opišite polji E in B elektronskega curka gostote ρe in debeline d, ki se giblje
premočrtno vzdolž osi Z s hitrostjo v!
4.2. Zapišite polje B v točki T(x,y) na opni pravokotne tokovne zanke s stranicama a in b; ta leži na
ravnini z =0!
4.3. Določite B v težišču enakostranične trikotne tokovne zanke s tokom I! Kolikšno je to polje v
točkah na osi, ki gre skozi težišče in je pravokotna na ravnino ovoja?
4.4. Ovoj s tokom I je oblikovan v elipso s polosema a in b < a. Kolikšen je B v obeh goriščih elipse?
 
 4.5. Določite vektor sile f na dolžinsko enoto v točki T pravokotno
I
 lomljenega vodnika, po katerem teče tok I !
 T I
 I
 4.6. Opredelite silo fm =dFm /dlv točki T,
 a ki je za a oddaljena od pregiba
 α
 tokovodnika!
 I
4.7. Daljnovodni sistem ima fazne vrvi razporejene ali (prvič) v oglišča enakostraničnega trikotnika s
stranico a ali (drugič) vodoravno v razponih a, a in 2a. Kolikšna je poprečna sila fm na posamezne
vrvi v prvem in drugem primeru, če je sistem faznih tokov simetričen − enakih amplitud I= 2000 A
in faznih premikov po 2π/3 −, razdalja a pa je 2 m?
4.8. Tanka žica in tanek trak tvorita vodnika dvovoda, ki vodi tok I.
Določite izraz za njuno odbojno magnetno silo na dolžinskem metru!
 4.9. Izpeljite izraz za magnetno
 silo med vodnikoma tračnega
 dvovoda! Kako bi bilo s to silo,
 ko bi vodnika ležala eden vrh drugega na oddaljenosti a?
 4.10. Tankostenska cev kvadratnega preseka
 vodi tok I; določite B v točkahT1, T2, T3
a
 inT4!
 4.11. Vzdolž polkrožnega žlebu teče tok I;
 a
 kolikšen je B v označenih točkah?
 4.12. Tokovodnik toka I ima polkrožen presek; kolikšen je B v točki T0?
 4.13. Izrazite pretoka magnetna
 polja ravnega tokovodnika
skozi trapezno in krožno ploskev, če leže vsi na isti
ravnini! Potrebne oznake geometrije si izberite sami!
 24
## p28
4.14. Za posamezne primere oblikovanosti
tokovodnikov iz ravnih in krožnih delov polmera a
določite gostoto B v označenih točkah!
 4.15. Gostemu
 spiralnemu navitju
 − kratki in visoki
 tuljavi s polmeroma
 a in b − z N ovoji in tokom I določite B v osi! Kolikšen je
 B ⋅dl od z 0 do z2 →∞ vzdolž osi Z?
 (integral) ∫ 1 =
4.16. Določite B v osi zračne tuljave z N ovoji in tokom I, če ima tuljavnik dolžino l, notranji polmer a
in zunanji b!
4.17. Z enoslojno supraprevodno tuljavo dolžine 2 m in premera 1 m, ki ima 100 ovojev, želimo v
njenem centru doseči gostoto 1,8 T. Kolikšen tok mora teči skozi tuljavo?
4.18. Snop sedmih žic vodi tok I; določite sile/m, s katerimi tiščijo obodne žice skupaj,
če je a njih polmer!
 4.19. Simetričen dvovod vodi tok I; določite
 legi točk T0 in T0' v obeh žicah, kjer je B = 0.
 Kolikšen je magnetni fluks/m med T0 in T0' in kolikšni so ti
 med T1 in T1', T2 in T2' ter medT3 in T3'? Razmislite o
 vprašanju: kolikšen je fluks dvovoda? Ali ima smisel govoriti
o poprečnem fluksu(?); v mislih imamo seveda induktivnost(!).
4.20. Izrazite B v luknji, v prerezu in izven ravnega ekscentričnega cevastega
tokovodnika, ki vodi tok enakomerne gostote J. Izračunajte tudi fluks skozi
pravokotno zanko dolžine l med T1 in T2! Polmera sten (notranjega in
zunanjega radija) sta a in b, izmik njunih središč pa je e. Kaj imamo, ko je
a=b?
 4.21. Po cevastem bakrenem vodniku, ki ima ekscentrično luknjo, teče tok
 I I=3 A. Izračunajte magnetni fluks skozi pravokotno zanko dolžine l= 2 m
 e med točkama T1 in T2 vzdolž vodnika! Polmera vodnika in luknje sta
 T1 T2 r 4 cm in r 2 cm, ekscentričnost luknje pa je e =1 cm.
 1 = 2 =
 r2
 4.22. Izrazite magnetni fluks na dolžini l znotraj
 r1
 neferomagnetnega cevastega tokovodnika, če vzdolž
 njega teče električni tok I! Notranji polmer cevi je a,
 y zunanji pa je b = ea.(Razmerje radijev je osnova
 naravnega logaritma.)
 φ
 I 4.23. Cevasti vodnik z notranjim polmerom ρ in
 n
 z zunanjim ρz vodi tok I z enakomerno gostoto po prerezu. Določite izraz
 x za količino magnetnega pretoka na enoto dolžine v cevi (med polmeroma
 ρn
 ρz ρn in ρ z )!
 25
## p29
B ⋅dl za naznačene pentlje, ki
 4.24. Kolikšen je (int.) ∫
 »objemajo« vodnika dvovoda?
 4.25. Izrazite B v ravnem tokovodniku krožnega preseka,
 ki vodi enosmerni tok, temperatura v njem pa je
 nehomogena in funkcija oddaljenosti od osi (je radialna
 funkcija)!
4.26. Po premem okroglem vodniku polmera ρ0 teče električni tok I0 z y
neenakomerno gostoto po prerezu. Gostota električnega toka je funkcija
  
 3I0
oddaljenosti od osi vodnika: J(ρ) =ez ρ. Določite izraz za vektor
 3
 2πρ0
  z T0
gostote magnetnega pretoka B v točki T0 , ki je od osi vodnika oddaljena za x
  ρ0
polovico njegovega polmera! Vodnik je iz neferomagnetnega materiala. J
4.27. Izrazite magnetni fluks/m med osjo koaksialnega kabla in zunanjim polmerom plašča, ko ta vodi
 2 2 2
tok I! Polmeri kabla (a<b<c) so v relaciji: a +b = c .
4.28. Pravokotno oblikovana žica in ravna, tanka ter
»razsežna« plošča tvorita tokokrog enosmernemu
toku I; B(T) =?Oddaljenost točke T do žice je a, do
 plošče pa b.
 4.29. Skozi izolirano žico vstopa tok v prevodno razstopino.
 Določite B v označenih točkah! − Pri določitvi tokovne gostote
 v razstopini si pomagajte z »zrcalnim izvorom« na višini h nad
 gladino.
 4.30. Delec z nabojem ±Q
 in maso m vstopi s hitrostjo
 v pod kotom α v območje
 homogenega magnetnega
polja gostote B in širine d. Določite nadaljnjo trajektorijo gibanja
delca in opredelite pogoje, ko (±) delec ne prestopi pasu
magnetnega polja!
 4.31. Koliko dela bi opravila magnetna sila, da bi kvadratno zanko s tokom
 I premaknila v črtkano lego, vstran od dolgega ravnega vodnika s tokom
 I1?
 4.32. Kombinirana Al/Fe daljnovodna vrv preseka 120/20 mm2 vodi
 enosmerni tok 400 A. Izrazite magnetni fluks φFe v strženu vrvi in fluks
 φAl , če sta el. prevodnosti materialov v razmerju 1:4 permeabilnosti pa v
 razmerju 500:1! z
 6 3µ
 6µ0 0
4.33. Ravnina y =0 je meja dveh linearnih feromagnetikov. V območju
 
 y<0 y>0
y <0 je vektor jakosti magnetnega polja H =(50, 100, 50) A m. Določite
vektor gostote magnetnega polja B v območju y>0, če je meja y =0 brez
 x y
tokovne obloge!
 26
## p30
4.34. Ravnina x = 0 je meja dveh snovi. V levi snovi (x < 0), z µ 0.1 Vs/Am, je gostota
 1 =
B =(100, 100, 100) mT. Določite poljsko jakost H v desni snovi, z µ 0.01 Vs/Am! Kolikšen bi
 2 =
moral biti ploskovni tok K na stiku, da bi bil B v desni snovi brez tangencialne komponente?
 x
4.35. Ravnina z =0 je meja dveh linearnih feromagnetikov. V območju z <0
  2µ0 10µ0
je vektor jakosti magnetnega polja H =(100, 100, 125) A m. V območju z >0
 z<0 z>0
sta tangencialni komponenti vektorja gostote magnetnega pretoka
 −4 −4
Bx = 8π⋅10 T in By = 2π⋅10 T. Določite Bz v območju z >0 ter vektor
 y z
 
tokovne obloge K na meji z =0!
4.36. Določite magnetno polje v okolici tračnega vodnika s pomočjo skalarnega magnetnega
potenciala!
4.37. Manjša tokovna zanka s polmerom a1 in tokom I1 leži soosno v ravnini večje tokovne zanke s
polmerom a2 in tokom I2. Najmanj kolikšno silo moramo imeti na voljo, da povlečemo manjšo zanko
vzdolž osi daleč stran od večje zanke? − Privzetek: a1<< a2.
4.38. Dani sta dve majhni planarni tokovni zankici z magnetnima dipolskima momentoma m1 in m2 in
težiščnima točkama T1 in T2. Izrazite navora na prvo in drugo zankico!
4.39. Na primarno navitje transformatorja s 150 ovoji (srednje dolžine ovoja 10 cm, prereza žice 2.5
 6
mm2 in sp. prevodnosti 56⋅10 S m) priključimo vir napetosti 0.5 V. Določite računski (poprečni) B
in fluks φ v jedru, ki ima srednjo dolžino gostotnice 0.5 m in presek 6 cm2, če je ekvivalentna zračna
reža stikov pločevine 0.5 mm, polnilni faktor stisnjene pločevine pa je 0.95! Kolikšen je poprečen M v
pločevini! (magnetilne krivulje so na zadnji strani)
4.40. Koliko fluksa bo v podložki iz transformatorske
pločevine debeline 3 mm, če jo ovija žica s tokom 10 A?
(Pomagajte si s Simpsonovo integracijsko formulo.)
 4.41. Dana je
 magnetilna »kasnilka« (histerezna pentlja) v »grobi«,
 odsekoma ravni aproksimaciji. Skicirajte časovni potek B(t),
 če je H(t) »žagaste« oblike! Skicirajte B(t) tudi v primeru,
 ko bi žago zamenjali s harmonično funkcijo amplitude 500
 A/m.
 4.42. Dve podkvi, kot dva enaka dela toroidnega jedra iz
 trans. pločevine, predhodno namagnetimo, nato pa v enakih
 režah s Hallovo sondo izmerimo B = 0.5 T. Kolikšna sta H in
 M v podkvah, če računamo s srednjo dolžino magnetne poti
 l 0.1 m, reži pa sta po 1 mm?
 s =
4.43. S kolikšnim tokom I tuljave (N =150) moramo magnetiti
tristebrno jedro iz trans. pločevine, da bo magnetna gostota v levem
stebru 0.6 T? (l1=0.9 m, l2 =1.2 m in l3 =0.3 m) V čem bi bilo
drugače, če bi bili stebri različnih presekov?
 27
## p31
4.44. Tristebrno jedro ovijemo s tokovno pentljo. Določite
 razmerja φ1 :φ2:φ3, če je magnetna upornost srednjega stebra
 trikrat manjša od upornosti krajnih dveh magnetnih poti!
 4.45. Določite potrebno
 magnetno napetost
 θ= NI, da bo pretok v
zračni reži 0.4 mWb! Jedro je iz litega železa.
 4.46. Kolikšne
 so gostote magnetnega pretoka v posameznih režah v
 primeru, ko smemo upornosti magnetnih poti fluksa po
 železu zanemariti? (I 2 A, I 1 A, 200,
 1 = 2 = N1 =
 100)
 N2 =
 4.47. Na magnetnem jedru s srednjo dolžino magnetne
 2
 poti l 0.5 m in presekom A= 30 cm je navitje z
 s =
2000 ovoji. Magnetilna krivulja jedra je podana z enačbo B = K H , kjer je K =0.05 T m A.
 −3
Kolikšen mora biti električni tok v navitju, da v jedru dosežemo magnetni fluks φ=3⋅10 Wb?
4.48. Kolikšen tok magnetenja v tuljavniku z N =320ovoji
moramo imeti na voljo, da v feromagnetnem jedru iz
transformatorske pločevine in litega jekla dosežemo fluks
 2
φ=1 mWb?Presek obeh delov jedra je S =10 cm , srednji
magnetni poti pa sta: l 40 cm in l 10 cm.
 1 = 2 =
 4.49. Med dve krožni plošči polmera b iz
 mehkomagnetnega materiala zanemarljive magnetne upornosti je koncentrično
 vstavljen trajni magnet v obliki kratkega valjčka dolžine c in polmera a. Glede na dano
 geometrijo izrazite odnose med B1, H1 in M1 v valjčku in B2 ter H2 v reži! − Robni efekt
 stresanja polja ob obodih plošč zamemarimo.
 4.50. Raven vodnik s tokom I leži vzporedno na oddaljenosti a od feromagnetne stene
 relativne permeabilnosti µr. Magnetno polje B pred steno je mogoče matematično
 opisati s tokom I in njemu »zrcalnim« I1 v steni − na globini a −, magnetno polje B v
steni pa s tokom I2 na mestu samega tokovodnika; obakrat kot da je ves prostor permeabilnosti µ0,
medtem ko je H pred steno enak B /µ0, v steni pa B/µrµ0. Kolikšna sta ta, pomožna tokova?
Kolikšna je sila na tokovodnik?
4.51. Glede na ugotovitve iz prejšnje naloge razmislite o primerih, ko je pred feromagnetno steno ali
dvovod ali večja ali manjša tokovna zanka (magnetni dipol)! Kako je z magnetnim poljem
(potencialom in jakostjo) in silami v takšnih primerih?
4.52. Vodnik s tokom I leži simetrično ob razsežnem feromagnetnem vogalu a
 I
visoke relativne permeabilnosti. Izrazite magnetno silo na dolžinski meter
tokovodnika! a
 28
## p32
5. Dinamično elektromagnetno polje
5.1. Izračunajte poprečno moč na uporniku – pri zanemaritvi
samoindukcije –, ko mehanizem z enako dolgima ročicama
pretvarja kroženje v translatorno drsenje palice po vodilih v
homogenem magnetnem polju! – Kako bi bilo s to rečjo, ko bi
bila ročica ob vrtišču krajša od one pri palici?
 5.2. Majhno zanko polmera a1 in upornosti R1 povlečemo iz
 ravnine veliko večje zanke – s tokom I2 in polmerom a2 – »daleč
 stran«. Koliko naboja steče skozi presek žice prve zanke v času
 potega te zanke?
5.3. Trapezno (ali kako drugače) oblikovana žica enakomerno rotira s
frekvenco 25 Hz v homogenem magnetnem polju gostote 100 mT; smer
polja oklepa z osjo vrtenja kot 60o. Koliko toplote se sprosti na uporu v eni
minuti, če efekt samoindukcije zanemarimo? Kolikšen tok bo tekel po
vrtečem okviru, ko upornik zamenjamo s kondenzatorjem kapacitete 1 mF.
V kateri legi okvira je We v polju kondenzatorja največja?
 5.4. Levi kolut ženemo z n obrati na minuto, desni pa se brez drsenja
 vrti ob njem v obratni smeri. Polmer prvega je a, polmer drugega pa
 a/2.Izrazite inducirano napetost med osema kolutov, če se ta dva
 vrtita v homogenem magnetnem polju gostote B, ki vpada pravokotno
 nanju!
 Y
 b
 5.5. Pravokotna zanka (a × b), v kateri
 
se nahaja enosmerni vir z napetostjo U 0, se giblje s hitrostjo v =exv0.
 B
Ohmska upornost zanke je R . Vektor gostote magnetnega pretoka je v
   a
 −xb
območju gibanja zanke enak B(x) = ezB0e . Določite časovno v
odvisnost toka i(t ) v zanki, če ob t =0 leva stranica zanke sovpada z
 i( t)
osjo Y ! (Samoindukcijo zanemarite.)
 U0
 Z
 5.6. Pravokotna zanka
 O X
 dolžine l in širine a ena-
 komerno rotira s frekvenco ω v polju dvovoda z
 medosno razdaljo d in tokom I . Določite uind. v zanki oz.
 amplitude višjih harmonikov v njej! (Opirajte se na
 formulo z dna strani 356 v Osnovah elektromagnetike.)
5.7. S trifaznimi tokovi vzbujana simetrična trifazna navitja statorja generirajo v rotorskem področju
vrtilno magnetno polje B =(Bx ,By,0) – konstantnega iznosa, B =konst .= B0–, ki rotira z ezω1.
Rotorska zanka je planarna, površine S, in rotira z ezω2. Določite inducirano napetost v njej z vidika
odnosa med obema kotnima hitrostima!
5.8. Kovinska krogla se giblje enakomerno in pravokotno na homogeno magnetno polje. Določite
Estatični znotraj in zunaj krogle!
 29
+
## p33
5.9. Določite Estatični in Einducirani v obroču iz dveh kovin okrog feromagnetnega stebra s harmoničnim
fluksom φ(t) =φ0cosωt,če samoindukcijo zamemarimo! Radij obroča je a, sp. prevodnosti delov
obroča sta v razmerju γ1/γ2 =b, kota zapolnitve obroča pa sta v razmerju α1/α2 =c.
5.10. Določite vrtinčne tokove v tanki krožni Cu plošči debeline h in polmera a, ko se magnetno polje
– pravokotno nanjo – harmonično spreminja in je učinek samoindukcije še zanemarljiv! Izrazite tudi
poprečno sproščeno toploto v njej!
5.11. Določite porazdelitev vrtinčnih tokov v tanki Fe pločevini debeline d, ko ta »vodi« harmonično
spremenljiv magnetni fluks z amplitudo gostote B0 in kotne frekvence ω, če je pojav samoindukcije
neizražen! Toplotne izgube (moč) v njej izrazite v W/kg!
5.12. Razmislite o zaviralni sili na razsežno
prevodno ploščo debeline d, če bi jo povlekli s
hitrostjo v skozi režo elektromagneta krožnega
preseka, polmera a, ki ima tam gostoto B! Ali se
more kaj tega tudi izračunati, ko privzamemo, da
je povratni učinek magnetnega polja induciranega
vrtinčnega toka v plošči zanemarljiv glede na
primarno polje B?
5.13. Kolikšen sklep ψ bi priredili navitju iz naloge 4.44, ko bi tega izrazili z linerno kombinacijo
posameznih fluksov?
5.14. Sistem štirih enakih vodnikov je enkrat
povezan vzporedno v cepljen dvovod, drugič pa
zaporedno v dvojno zanko. Izračunajte nadomestne
induktivnosti za obe postavitvi in obe povezavi! –
Geometrijske oznake si postavite sami!
 x d 5.15. Določite izmik x med dvema enakima dvovodoma, da bo
 njuna medsebojna induktivnost enaka nič!
 d
 5.16. Izrazite inducirano
 napetost v dolgi
 d
 pravokotni zanki, ko se
tok v središčno položeni krožni spreminja po zakonitosti
 −αt
i(t)= Ie cos(βt+γ)! – Izberite si potrebne geometrijske oznake!
 5.17. Izrazite induktivnost prvega in drugega dvovoda nad
 idealno feromagnetno podlago! Koliko fluksa »povleče«
 na sebe podlaga pri toku I dvovoda? (Splošne mere.)
5.18. Koliko fluksa krožne tokovne zanke doseže idealizirano
ravno feromagnetno podlago? – Za samo nalogo nepotrebna
informacija je približek za induktivnost zanke:
L/H ≅µ0a(ln(8a/b)−7/4).
 30
## p34
5.19. Izrazite napetost u2 med sponkama drugega »navitja«, če je
 prvo »navitje« vzbujano s tokom i1(t)/A =10 cos400t, magnetna
 upornost železa pa je zanemarljiva glede na upornosti špranj širine
 1 mm!
 5.20. Izrazite inducirano
napetost v drugem navitju, če se v prvem spreminja tok po
harmonični zakonitosti: i(t)/A =10 cos(400t+α)!
Magnetne upornosti stebrov so: R1=3R 2= R 3=103 A/Vs.
 5.21. Izrazite induktivnost
 dvodelnega navitja na tristebernem jedru, če sta magnetni upornosti
 stranskih dveh magnetnih poti trikrat večji od magnetne upornosti Rm
 srednjega stebra! – Pozorni bodite na smer navijanja!
 5.22. Prvo enakomerno gosto
toroidno navitje z N1 ovoji objema drugo enakomerno gosto
toroidno navitje z N2 ovoji. Določite izraz za njuno med-
sebojno induktivnost, če sta preseka toroidov kvadrata s
stranicama a1 in a2, srednji polmer toroidov pa je r0!
 a a B
 5.23. Dano je magnetno jedro z dano linearno
 1T
 magnetilno krivuljo, N 200, N 400,
 1 = 2 =
 2
 a=10 cm in presek jedra A=10 cm .
 2a
 Izračunajte medsebojno induktivnost navitij L12!
 N1 N2
 5.24. Izrazite medsebojno induktivnost med
 dvema majhnima tokovnima zankicama –
 magnetnima dipoloma!
 100Am H
5.25. Za par magnetno sklopljenih dvovodov
oblikujte nadomestno električno vezje! –
Upoštevajte induktivnosti in upornosti, če so žice
krožnih presekov!
5.26. Razmislite o modelnem vezju koaksialnega kabla ali kako drugače oblikovane homogene linije,
ko želimo upoštevati vse štiri porazdeljene parametre: vzdolžno upornost, prečno prevodnost,
induktivnost in kapacitivnost! Razmislite še o potrebni kritičnosti oz. vprašljivosti modela pri visokih
frekvencah!
5.27. 40% fluksa prve tuljave doseže drugo in 90% druge tuljave doseže prvo. Kolikšen je faktor
sklopa?
5.28. Določite poprečno množino magnetne energije/meter v Cu cevi krožnega preseka s polmeroma
2 in 2,5 cm, ki vodi tok i(t)/A =3000 cos100πt!
 2
5.29. Feromagnetno jedro s srednjo dolžino magnetne poti l=30 cm, presekom S=10 cm ter z
zračno režo δ=1 mm namagnetimo do gostote B 1 T. Kolikšen je energijski vložek v magnetenje
 0 =
 2
takšne strukture, če je magnetilna krivulja feromagnetika podana z izrazom H =kB ,
 2
k=900 A/(m.T )?
 31
## p35
5.30. Funkcijska odvisnost magnetizacije v nelinearnem feromagnetnem jedru prostornine 1 dm3 je
 B1
podana z izrazom M(H) = arctan(H /H2) in sta B 1,2 T ter H 10 000 A/m. Kolikšen je
 1 = 2 =
 µ0
potreben energijski vložek v magnetenje jedra od nič do jakosti H 20 000 A/m?
 3 =
5.31. Feromagnetno jedro preseka 5 cm2 in srednje dolžine magnetne poti 40 cm namagneti vir s
počasi monotono naraščajočim tokom od 0 do 1 A skozi tuljavo s 180 ovoji. Koliko energije (brez
joulskih izgub v žici) je v magnetni sistem vnesel vir, če je magnetilna krivulja jedra podana z
aproksimativnim izrazom:B = H /30?
 2
5.32. Na magnetnem jedru s srednjo dolžino magnetne poti ls=0.5 m in presekom A=30 cm je
 −tτ
navitje z 200 ovoji. Tok v navitju je časovno odvisen in podan kot i(t)= I0(1−e ) , kjer sta
I 0.4 A in τ=1 ms. Magnetilna krivulja jedra je podana z enačbo B = K H , kjer je
 0 =
K =0.05 T m A . Kolikšen je energijski vložek v magnetenje jedra v časovnem intervalu [0,τ] ?
5.33. C-jedro je sestavljeno iz dveh »C« delov in vzbujano tako, da je v jedru gostota 1 T
(µ konst.). Kolikšna sila je potrebna za razsklenitev delov jedra preseka 10 cm2?
 r =
5.34. Kolikšna je poprečna sila v vzmeti, ki drži kotvo
v narisani legi, če je u(t)/V =10cos400t? – Upornost
navitja in magnetna upornost jedra s kotvo sta
zanemarljivi.
 = 5.35. Podkev
 dvižnega
 elektromagneta je polkrožna in ima krožni presek. Kolikšno
 40
 magnetno napetost moramo imeti na voljo, da bi magnet
 S 60 cm
 dvignil 5-tonsko železno ploščo debeline 3 cm?
 Permeabilnost jedra in plošče je 104 µ0. Kako bi bilo s
stvarjo, če bi bila med ploščo in podkvijo določena zračna reža (oksidirana površina pločevine)?
5.36. Določite poprečno silo na kotvo, če je jedro trifazno vzbujano,
 2
gostota polja v režah (S =1 cm , d=0,5 mm) pa doseže vrednost 1 T!
Kolikšna bi bila ta sila, če bi bilo vzbujano le eno navitje, npr. srednje?
 32
## p36
6. Električna vezja spremenljivih tokov
6.1. Danemu toku določite srednjo in
efektivno vrednost v odvisnosti od kota α!
6.2. Tuljava z induktivnostjo L =100 mH je
priključena na tokovni generator
 3
ig(t)/A =100 sin 10 t. Določite trenutno
napetost na tuljavi ter trenutno in poprečno energijo v polju tuljave!
6.3. Kondenzator s kapacitivnostjo C =10 µF je priključen na generator napetosti
 4 3
ug(t)/V =10 sin 10 t. Določite trenutni tok skozi kondenzator in maksimalni naboj na ploščah ter
trenutno in poprečno energijo v polju kondenzatorja!
6.4. Tuljava induktivnosti L in zanemarljive notranje upornosti je priključena na napetostni vir žagaste
napetosti s srednjo vrednostjo nič voltov. Določite časovni potek toka in magnetne energije, če je
i(t=0) =0.
6.5. Realen kondenzator z izgubno upornostjo 10 Mohm in kapacitivnostjo 1µF priključimo na
tokovni vir jakosti 1 mA za 10 ms. Kolikšna je napetost na kondenzatorju 10 s za tem?
6.6. Dva enaka kondenzatorja kapacitivnosti C predhodno naelektrimo: prvega z nabojema ±Q,
drugega pa z nabojema ±2Q. Nato ju staknemo v zanko preko zaščitnega upornika upornosti R.
Določite funkcijo toka v C-R-C zanki! – Izberite si enega od dveh možnih stikov!
6.7. Označen četveropol predstavlja nadomestno vezje
magnetno nepopolno sklopljenih navitij na linearnem
neizgubnem jedru. Določite toka i () in i ()po vklopu –
 1 t 2 t
z Rb obremenjenega četveropola – na vir enosmerne
napetosti! Kolikšne so izgube na Rb v času prehodnega
pojava?
 6.8. Analizirajte vklop R-L dvopola na harmonični vir napetosti;
 ug(t) =Ug cos(ω t+ϕg)!
 6.9. Enožilni kabel dolžine 2 km ima kapacitivnosti 150 nF in izgubno
upornost 1 GΩ. Ob odklopu kabla je bila napetost med žilama 60 kV. V kolikšnem času se napetost
med žilo in plaščem zmanjša na »nenevarnih« 50 V?
6.10. Kolikšen je tok skozi stikalo v prvi milisekundi po vklopu
stikala?
 6.11. Določite i(t) po vklopu
 stikala!
 6.12. Zaporedni R-C člen s časovno konstanto τ= RC je vzbujan
napetostnim impulznim generatorjem: čas trajanja impulza je T1, čas pavze je T2, napetost impulzov pa
je U0. Določite mejne vrednosti U1 in U2, med katerima »niha« napetost na kondenzatorju, ter izgube
na uporniku v času ene periode (T =T1 +T2)?
 33
## p37
6.13. Določite u () in u () na kondenzatorjih po vklopu stikala!
 1 t 2 t
Koliko toplote se pri tem sprosti na uporih?
 6.14. Določite i(t) po vklopu
 s
 zaporednega nihajnega kroga na
 enosmerni napetostni vir; ugotovite stacionarno stanje; določite i(t)
 po preklopu stikala! V obeh primerih dopustite možnost, da ima
 karakteristična enačba realna ali kompleksna korena.
 6.15. Določite u () in u ()
 1 t 2 t 
 po vklopu stikala! B
 6.16. Trikotno oblikovana žica 8 cm
 enakomerno rotira s krožno
 frekvenco ω= 25 rad s v
homogenem magnetnem polju gostote B =100 mT; smer
 10 cm
magnetnega polja je pravokotna na os vrtenja. Med koncema
žice je priklopljeno breme, ki je sestavljeno iz zaporedne
vezave upora R = 2Ω in tuljave L = 40 mH. Določite
 2 Ω 40 mH
kompleksor moči na bremenu!
 6.17. Pravokotno na ravnino vezave treh enakih kondenzatorjev
 kapacitivnosti C =100 µF je usmerjeno homogeno magnetno
C C=100µF C polje gostote B(t)/ T =0,3 cos103t. Določite poprečno akumula-
 cijo električne energije v kondenzatorskem vezju, če njihove
 30x40 cm 60x40 cm priključne vezi oblikujejo pravokotne zanke danih izmer!
 Upornost žic in samoindukcija sta zanemarljiva!
 6.18. Kolikšna je napetost na uporniku 10 Ω, ko je napetost na tuljavi induktivnosti 5
 milihenrijev enaka nič? (u(t)/V =10 sin1000t)
 6.19. Izračunajte impedanco in admitanco
 dvopola pri f= 200 kHz!
 6.20. Izrazite Z(ω) in določite ω´, da
 bo Im{Z}=0; kolikšen je Z(ω´)?
 Z
 6.21. Določite R, da bo Im{Z}=0!
 6.22. Določite vrednost kapaci-
 tivnosti kondenzatorja, da bo žarnica pravilno napajana! Kolikšna je
 napetost na žarnici v trenutku, ko je napetost na kondenzatorju enaka
 nič?
 6.23. Določite upornost R upornika,
da bo žarnica pravilno napajana! Dioda ima idealno karakteristiko. R=?
 Uef=300 V 220 Ve f 100 W
 34
## p38
6.24. Izračunajte poprečno moč na bremenu R =10 Ω! Podatki so:
L 1 H, L 4 H, u(t)/V =220 2cos100πt!
 1 = 2 =
 6.25. Koliko magnetne energije vsebuje
 vezje v trenutku, ko je u(t) maksimalna?
 6.26. Določite
vrednosti kondenzatorjev, da bosta žarnici pravilno
napajani!
 XL1 =20 Ω R =15 Ω
 6.27. Določite vhodno impedanco danega vezja!
 XM =10 Ω
 XL2=10 Ω XC=5 Ω
 6.28. Skicirajte kazal-
 čni diagram tokov in
Z vh
 napetosti v vezju ter
 iz njega odčitajte
njihove vrednosti, če je ωL =1/ωC = R=100 Ω, moč na uporniku pa je
200 W!
 6.29. Določite XC, da bo impedanca vezja realna!
 Z
 6.30. Izračunajte poprečno moč na 9 H
 bremenu!
 6.31. Določite U, da bo I=j2 A!
 6.32. Vezju določite impedanco!
 Z
 6.33. Izračunajte poprečno moč na
 uporniku!
6.34. Določite tok I1 enosmernega generatorja, da bosta poprečni
moči na upornikih enaki!
6.35. Določite ekvivalentni Theveninov generator! Katero
kompleksno breme na sponkah bo imelo največjo moč? Katero
realno breme na sponkah bo imelo največjo moč? Kolikšni sta ti
moči?
 35
## p39
R
 6.36. Pri kateri impedanci Zb bo delovna moč na bremenu največja in
 kolikšna je ta moč? Upornost upora je R =1 Ω, reaktanca kondenzatorja
 Xc
 + je X =2 Ω, kompleksor maksimalne vrednosti napetosti vira je
Ug Zb C
 U 4 V.
 g =
6.37. Vezje R-L je vzbujano z dvema napetostnima viroma različnih
frekvenc. Določite poprečno moč na uporniku R = 20 Ω!
 6.38. Določite delovno
 moč, ki se sprošča v
 vezju, če sta napetosti
 neodvisnih virov
  π
 U 6 V in u2(t )=5cos ωt+ V, krožna
 1 =
  4
 frekvenca pa je ω= 300 Hz!
 R= 2.5 Ω Zb
6.39. Določite impedanco bremena Zb, tako da
se bo na njej sproščala maksimalna delovna moč
 Ig2=2 A
in določite, kolikšna je ta moč!
 + X =1 Ω
 Ug1=5 V C
 X L 1= 5 Ω X =3 Ω
6.40. Določite mejni vrednosti kompenzacijskega M
kondenzatorja, znotraj katerih bo ta motorju, s
podatki:
 XL2 = 4 Ω
P = 2,2 kW, cosϕ= 0,75, Uef = 220 V in f =50 Hz,
 popravil faktor delovnosti nad 0,95!
 6.41. Brez kondenzatorja je absolutna vrednost navidezne moči
 dvakrat večja kot z njim. Določite cosϕ impedance Z!
 Z
 6.42. Kolikšna je moč na
 Rb =10 Ω in kolikšen del te moči
se prenese nanj preko magnetnega sklopa?
 6.43. Kolikšna moč se transformira preko magnetnega sklopa? Kako je s
 tem, ko sponki ene od tuljav zamenjamo?
 6.44. Določite frekvenco, pri kateri bo vezje
 čisto reaktivno – in kolikšna bo takrat
 susceptanca B?
 6.45. Določite elementa R in C, da bosta
 vejska tokova enakih jakosti, med seboj pa
 bosta fazno premaknjena za π/2!
 6.46. Določite Zb, da bo delovna moč P na njem
 maksimalna – in kolikšna bo?
 36
## p40
6.47. Določite trikotnik moči oz. S = P+ jQ dvopola, če je moč na
 uporniku 2Ω enaka 20 W!
 6.48. Koliko kaže idealni V-meter?
 6.49. Harmoničnemu napetostnemu viru
 spreminjamo frekvenco ω. Določite ωm,
 pri kateri bo odklon idealnega V-metra
 maksimalen – in kolikšen bo?
6.50. Vezju določite frekvenco tokovne in frekvenco napetostne resonance!
 R L
 6.51. Pri kateri frekvenci bo vezje čisto
 ohmsko?
 6.52. Dvopolnem
 vezju na sliki
 C
 določite frekvenco
tokovne resonance! Transformator je idealen.
 -1
6.53. Opredelite elemente četveropola T, če sta četveropolni enačbi pri ω=106s takile:
 2U1 =U2 + jI2, 2I1 = −jU2 −I2!
 6.54. Katero upornost R »zmore« reaktivni četveropol preslikati
 »vase« – da bo Z vh.= R – in kdaj?
 6.55. Določite im- L L L L
 pedanco Z(ω)
 Z(ω) …
 »neskončne« ve-
 C C C
rige enakih L-C celic! Kako fizikalno interpretiramo
dejstvo, da je ReZ(ω) = R(ω) ≥0?
 6.56. Določite vhodno upornost; transformator je idealen!
 R
 6.57. Pozitivni simetrični trifazni sistem napetosti A
 priključimo na dano trifazno breme v zvezda vezavi XL =2 Ω
 B
 s povratnim vodnikom. Efektivna vrednost fazne
 XC
napetosti trifaznega sistema je 230 V. Kolikšni morata biti upornost R in
 C
reaktanca Xc , da bo tok v povratnem vodniku enak nič?
 0
 ZA
6.58. Izračunajte kompleksorje moči v posameznih fazah trifaznega bremena, ki je A
priključeno na pozitiven simetrični trifazni sistem napetosti! Fazna napetost ZB
 B
trifaznega sistema je U 220 V, impedance bremen v posameznih fazah so
 f =
 Z C
 C
    
 1 3 1 3
ZA =100 Ω, ZB =100 − j Ω in ZC =100 + j Ω..
     0
 2 2  2 2 
 37
## p41
6.59. Kolikšen je odčitek na idealnem ampermetru, ko tripolno vezje priključimo
na pozitiven simetričen sistem medfaznih napetosti 3×380 Vef ?
 6.60. Kolikšen je odčitek idealnega voltmetra, ko tripolno
 vezje priključimo na simetričen sistem medfaznih
 napetosti 3×380 Vef ?
 6.61. Kolikšno je razmerje odklonov V-m pri pozitivnem
 oz. negativnem faznem zaporedju trifaznega sistema
napetosti? Kako je s tem, ko V-m zamenjamo z A-m?
 6.62. Določite Z, da bo tok v fazi A enak nič!
 6.63. Določite odčitke prvih dveh A-
 Z
 metrov, če kaže tretji tok 10 A!
 6.64. Kolikšna je medfazna napetost
 simetričnega trifaznega sistema, če kaže
 voltmeter 600 Vef.
 6.65. Določite tok v vodniku faze A, če je vezje priključeno
na omrežje 3×230/400 Vef!
 6.66. Določite odčitek A-metra in delovno moč v vezju,
 ko je to priključeno na trifazen sistem napetosti
 3×380 Vef !
 1
 6.67. Določite vrednost kapacitivnosti enakih
kondenzatorjev, da bo žarnica, moči 100W pri U 220 V, pri priključitvi na
 ef =
 2
simetričen trifazni sistem napetosti 3×220 3 Vef/50 Hz pravilno napajana!
 3
 6.68. Določite tok v fazi A! (XL = XC = 3R)
 6.69. Določite največjo moč, ki jo more prejeti Rb pri stiku
 vezja na simetričen trifazni sistem3×400 Vef /50 Hz!
 6.70. Določite elemente R, L in C, da bo pri enem faznem zaporedju
 napetost na žarnici nič, pri drugem faznem zaporedju napetosti
 3×380 Vef /50 Hz pa bo pravilno napajana z 220 Vef!
 6.71. Določite vrednosti kompenzacijskih kondenzatorjev v zvezda ali trikot
stiku, ki bodo povsem kompenzirali jalovo moč trifaznega motorja 3 ×380 Ve f /50 Hz, P =75 kW,
cosϕ=0,85!
6.72. Opredelite stik, ki bo omogočal priklop predhodno kompenziranega trifaznega motorja moči 2,1
kW na enofazno omrežje 220 Vef /50 Hz! – Pri stiku uporabimo reaktivne elemente!
 38
## p42
6.73. Določite simetrične komponente faznih tokov, ko je nesimetrično
breme enkrat z ničlovodom, drugič pa brez (stikalo S)! Velja še:
R =XL = XC =10 Ω in sistem napetosti je 3×230/400 Vef.
6.74. Simetričen daljnovod – z lastnimi impedancami vrvi Zl = R+ jωL in
medsebojnimi impedancami Zm = jωM – povezuje simetrično breme
3×Zbv zvezda vezavi in simetričen generator trifaznih napetosti. Določite
tokove v vrveh!
6.75. Kolikšna je jalova energija na simetričnem daljnovodu, ki je enostransko odprt in vzbujan s
3×400 kVef /50 Hzmedfazne napetosti? Polmer vrvi je 2 cm, medosna razdalja je 5 m, dolžina trase
pa je 50 km. Kolikšni so »polnilni« tokovi?
6.76. Določite tirnice impedanc
naslednjim dvopolom! Kako je s
tirnicami, ko se elementom spreminjajo
vrednosti v »realnih« mejah:
R ∈(R1 , R2) , C ∈(C1 , C2) , L ∈(L1 , L2)?
6.77. Dvopoloma določite tirnici
admitance! Pri drugem vezju se vzbujalna
frekvenca spreminja od polovične do
dvojne resonančne frekvence.
6.78. Spremenljivim elementom določite tiste vrednosti, pri katerih se bodo vezja navzven kazala kot
čisto ohmska!
6.79. Določite tirnico napetosti na tuljavi (serijskega
nihajnega kroga), ko se vrednost kapacitivnosti kondenzatorja
spreminja med skrajnima mejama!
 6.80. Določite tirnico
 napetosti na konden-
 zatorju (zaporednega nihajnega kroga), ko se vrednost
 upornosti upora spreminja med skrajnima mejama! Grafično
 določite še upornost upora R tako, da bo delovna moč vezja
 največja!
 6.81. Določite XC da bo odči-
tek A-metra neodvisen od spremenljivega upornika!
 6.82. Pri prvem vezju določite tirnico I2,pri
 drugem pa tirnico U2!
 39
## p43
6.83. Določite tirnico kompleksorja moči S in ugotovite vrednost
upornosti R, pri kateri bo delovna moč P maksimalna – in kolikšna bo!
 6.84. Napetostnemu viru
 (U 100 V)spreminjamo krožno
 ef =
 frekvenco ω. DoločiteR x, da bo
 odklon A-metra neodvisen od ω! Kolikšen bo ta odklon?
 (Transformator je idealen.)
 40
## p44
41
I
II
III
0,4
0,6
0,8
1,0
1,2
1,4
1,6
1,8
2,0
0,2
0
0,2
I
II
0,4
0,6
0,8
1,0
1,2
1,4
1,6
1,8
2,0
2
4
6
8
10
12
14
16
18
20
0
0,4
0,6
0,8
1,0
1,2
1,4
1,6
1,8
2,0
2,2
2,4
2,6
0,2
0,2
I
II
III
0,4
0,6
0,8
1,0
1,2
1,4
1,6
1,8
2,0
2
4
6
8
10
12
14
16
18
20
20
40
60
80
100
120
140
160
180
200
B /T
B/T
H /(kA/m)
H/(kA/m)
dinamska pločevina
transformatorska pločevina
I
I
II
II
lito železo
lito jeklo
Začetne krivulje magnetenja za mehke magnetne materiale
