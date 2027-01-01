## p1
1
Grafična analiza harmonično vzbujanih vezij
Uvod. Ta analiza se nanaša na določene grafične možnosti opazovanja »obnašanja« vezja, ki jih
ponuja kompleksna (Gaussova) ravnina v okviru t.i. jω-metode, in to predvsem, ko se v vezju kaj
spreminja (ali kak element ali frekvenca). Resnici na ljubo pa je le treba povedati, da je bila zadeva
nekdaj – ko še ni bilo na voljo računalnikov – sorazmerno aktualna (tudi elegantna), dandanes pa kar
nekako tone v pozabo. Osrednji grafični »prijem« postopkov je zajet v t.i. invertiranju, ta pa v
analitičnem smislu ustreza iskanju recipročne vrednosti. Pri električnih vezjih je tehnika invertiranja
aktualna v primerih, ko pri danem Z (impedanci) oz. polju Z-jev iščemo pripadajoč Y oz. polje Y-ov
(ali obratno) in to v nadaljevanju navezujemo na kompleksorje oz. polja kompleksorjev I, U ali S. V
zvezi s tem bo pogosto »na tapeti« nekakšno takole vprašanje: Kako se spreminjanje »nečesa« v vezju
odraža na spreminjanju »nečesa« drugega? (Detajle tega bodo najzgovorneje predstavili kar primeri
sami!) – Najprej pa seveda nekaj »nujne« teorije!!
 iy z iv w
Preslikava v kompleksnem. Imejmo kompleksni ravnini z in w;
»znotraj« njiju pišemo: z = x +iy in w = u+ iv. Bodi dana w
 z
preslikava (funkcija, predpis) w( z), ki z-ju enolično priredi w.
Ena od možnih preslikav je tudi t.i. bilinearna transformacija
 x u
 αz+β
w(z) =
 γz+δ
kjer so α, β, γ in δ kompleksna števila, njej obratna pa je
 δw−β
z(w) = −
 γw−α
Tej podobno poznamo iz transformacije bremenske impedance Z br.na vhodno stran četveropola:
 aZ br.+ b
Z vh.=
 cZ br.+ d
Preslikava w ( z) ustreza identiteti, w = z, ko so α=δ=1 in β=γ= 0. Pri β=γ= 0 je w = (α/δ)z;
multipklikacija z α/δ oz. razteg in vrtenje v Gaussovi ravnini. Pri γ = 0 je w=(α/δ)z+β/δ;
sumand β/δ pomeni še dodaten translatoren premik v tej ravnini. Pri α= δ= 0 je w=(β/γ)/z; ko je
β/δ=1⇒ w =1/ z; w in z sta si recipročna, wz = 1. Ako bo tu z ≤1 (točke na in znotraj enotinega
kroga) bo w ≥1 (točke na in izven enotinega kroga); notranjost se preslika v zunanjost in obratno,
krožnica pa vase.
Krožnica v kompleksnem. Bodi z0 središče kroga s polmerom r;
enačba krožnice bo z−z0 = r ali
 2 2
z−z0 −r =0
 2
(z−z0)(z−z0)*= (z−z0)( z*−z0*)−r = 0
 2
z z*−z0 *z−z 0 z*+z 0z0 *− r = 0
Z zvezdico smo označili konjugirano vrednost kompleksnega
števila, npr. z = x+iy , z*= x−iy. Pišimo: z A
 0 = − ,
 2 2 2 2
 z 0 z0*− r = x0 + y0 −r = B, pa dobimo standardno enačbo krožnice v kompleksnem:
z z*+A*z+ Az*+B = 0 (1)
## p2
2
Premica v kompleksnem. V realnem ima premica enačbo ax+by+c =0, v
odsečni pa obliko x / m+ y / n = 1, da sta m = −c / a in n = −c / b. Pišimo:
z = x +iy , z*= x−iy oz. x = (z + z*) / 2 in y = (z − z*) / 2i, pa dobimo:
a (z+ z*) /2+b (z− z*) /2i +c = 0 ⇒ (a −ib )z+(a +ib ) z*+2c = 0
Uvedimo okrajšavi: a+ib = K in 2c = L; izide standardna enačba premice v kompleksnem:
K*z+ K z*+L = 0 (2)
Enačbo premice ločuje od enačbe krožnice »kvadratični« sumand oz. člen z z*.
Preslikava w = 1/ z. Zanima nas, v kaj se preslikajo točke s krožnice (1) in v kaj točke s premice (2)?
Ad (1) Za splošno točko z s krožnice pišimo z = 1/ w oz. z* = 1/ w*, pa dobimo za w enačbo:
 1 A* A A A* 1
 + + + B = 0 ⇒ w w*+ + *+ = 0
w w* w w* B w B w B
Ko uvedemo S = A*/B in T = 1/ B, dobimo tudi za w enačbo krožnice:
w w*+S*w+S w*+T = 0 (3)
Če so bili parametri kroga v z ravnini A in B oz. x0, y0 in r, da so:
 2 2 2
x0 +iy0 = −A , x0 + y0 −r = B ⇒ r = AA*−B
potem so parametri kroga v w (ki je slika onega iz z) S in T oz. u0, v0 in ρ, da velja
 A 2 2 2 1
u0 + iv0 = −S = − * , u0 + v0 − ρ = T = ⇒ ρ= SS *−T
 B B
in so: u0 = x0 /B , v0 = −y0 /B in ρ= r/ B. Parametre starega in novega kroga povezuje mera
 2 2 2
B = x0 + y0 −r , ki ustreza kvadratu dolžine daljice na tangenti krožnice med izhodiščem in
dotikališčem v prvotni ravnini.
Ad (2) Pri zamenjavi z = 1/ w se enačba premice (2) iz z ravnine kaže v w ravnini z enačbo
K* K K K*
 + + L = 0 ⇒ w w*+ + *= 0
 w w* L w L w
ko pa uvedemo K*/L = M, da je
w w*+M *w+ M w*= 0 (4)
prepoznamo – iz (1) ali (3) – v njej enačbo krožnice brez konstantnega člena oz. krog s središčem v
 2 2
u0 +iv0 = −M in radijem ρ= u0 +v0 ; to je torej krožnica, ki gre skozi izhodišče.
Sklenimo. S preslikavo z = 1/ w se krožnica preslika v krožnico – če seveda tudi premico razumemo
kot krožnico z neskončnim radijem. V okviru slednjega so izjeme: da se premica, ki ne gre skozi
izhodišče, preslika v krožnico, ki gre skozi izhodišče (in obratno), in da se premica, ki gre skozi
izhodišče, preslika v premico, ki gre spet skozi izhodišče, saj je v (2) takrat L = 0, (4) pa se glasi
K z+ K* z*= 0, kar je ponovno premica skozi izhodišče. @ Bralec bo utegnil sam pokazati, da tudi
za bilinearno preslikavo velja podobno: krožnica ⇔ krožnico.@
## p3
3
Zgled 1. V kaj se preslika vertikalna premica x =m?
V implicitni obliki je zgornje premica z
a =1, b=0 in c=−m ⇒ K =1, L =−2m. To so
koeficenti premice v z ravnini, v enačbi (2). V
enačbi (4) je zato koeficient M =−1/2m,
parametri krožnice v w ravnini pa so:
u0 =1/2m, v0 =0 in ρ=1/2m.
Vertikalna premica se preslika v krožnico s središčem na realni osi; zgornji del polpremice se slika v
spodnji del polkroga – in obratno; število z iz prvega kvadranta ima sliko v četrtem kvadrantu; m se
preslika v 1/m in neskončni točki s premice imata sliko v izhodišču; gibanje po premici navzgor
ustreza gibanju po krožnici v desno.
Zgled 2. V kaj se slika horizontalna premica y =n?
Pohitimo! V z ravnini so:
a =0, b=1 in c =−n ⇒ K =i, L =−2n, v w pa:
M =i/ 2n, u0 =0, v0 =−1/2n in ρ=1/2n.
Komentar je v doberšnji meri podoben onemu iz
prvega zgleda: ležeča premica se slika v krožnico s
središčem na imaginarni osi; desna polpremica se
preslika v desni del polkrožnice – in nasprotno; in se
slika v −i / n in »krajni« točki s premice »padeta« v izhodišče; gibanje po premici v desno ustreza
gibanju po krožnici v levo.
Zgled 3. V kaj se preslika poševna premica x/m+ y/n=1?
V z ravnini so:
a =1/m, b=1/n in c =−1 ⇒ K =n+im, L =−2,
 v w pa:
M = −(n−im)/2mn, u0 =1/2m, v0 = −1/2n,
 2 2
ρ= m +n /2mn.
Nagnjena premica se preslika v »prevrnjen« krog;
odseki premice iz drugega, prvega in četrtega kvadranta se preslikajo v segmente krožnice v tretjem,
četrtem in drugem kvadrantu; sečišči premice z osema se preslikata v sečišča krožnice z osema;
 2 2
najbližje število z´ (oddaljeno od izhodišča za mn/ m +n ) se preslika v najbolj oddaljeno število
 2 2
w´ (odmaknjeno od izhodišča za m +n /mn); gibanje po premici pošeno navzdol ustreza gibanju
po krožnici v levo.
 2 2 2
Zgled 4. V kaj se preslika krožnica (x− p) +(y−q) −r =0?
Brž ugotovimo, da sta v z ravnini A= −(p+iq) in
 2 2 2
B = p +q −r , v w ravnini pa sta
S = −(p−iq)/B in T =1/Boz., da so parametri
p´, q´ in r´ krožnice v novi ravnini izraženi s
parametri v stari ravnini na tale način:
p´= p/B, q´= −q/B in r´= r/B; slika. @ Bralec naj »začeto« sliko dopolni z usteznimi in
## p4
4
potrebnimi oznakami – kot v prejšnjih zgledih –, ki osvetljujejo transformacijo w =1 /z.@ Pri vseh
 iϕ −1 −iϕ −iϕ
teh preslikavah tudi vidimo, da se splošna točka z = ze preslika v točkow=1/z = z e = we
oz., da sta: abs(w) =1/abs(z) in arg(w) = −arg(z),da ima slika originalni recipročno oddaljenost od
izhodišča, argument pa menja predznak; sliki, ki imata to lastnost, pravimo inverzna, sami grafični
tehniki pa invertiranje.
»Preskok« v kompleksno (Re, jIm) ravnino. V smislu prehoda v simbolični električni račun bomo
kompleksna števila zamenjali s kazalci in za imaginarno enoto uporabljali oznako j. Kaj hitro bomo
aktualizirali tudi premice in kroge; te bomo v nadaljnjem imenovali tirnice kazalcev. In še: do tu smo
ravnini z in w risali ločeno – od tu dalje ju bomo združevali(!), čeravno bosta recipročni vrednosti
ustrezali različnima količinama; realno in imaginarno os bomo označevali z Re in jIm. Preostali
komentar bomo predstavili skozi zglede!
Zgled 5. Določimo tirnico admitance dvopola, ko se R spreminja od nič do
»neskončnosti«!
Impedanca vezja je določena z vsoto:Z = R+ jωL.Grafično bi to ponazorili z
vodoravno polpremico, po kateri »drsi« kazalec impedance Z, ko se upornost R
 spreminja znotraj skrajnih meja, R =0, R =inf; polpremica je torej
 tirnica oz. polje impedance. Sklicujoč se na drugi zgled, je
 admitanca Y =1/Z kazalec, ki – s spreminjanjem upornosti –
 »drsi« po polkrožnici s središčem na negativnem delu imaginarne
 osi (v točki − j/2ωL); polkrožnica je tirnica oz. polje admitance
 dvopola. Točka jωL (pri R =0)se preslika v − j /ωL, točka v
 neskončnosti (pri R =inf)pa se preslika v izhodišče. Vmesne točke
 polpremice se preslikajo v vmesne točke polkrožnice; gibanje po
 polpremici v desno (označeno s puščico) ustreza gibanju po
polkrožnici »navzgor«; R prevzema vlogo parametra na tirnicah. Takšna grafična rešitev je zaenkrat
načelnega značaja, dobi pa konkretnejšo težo, če je reaktanca tuljave npr. podana; bodi ωL =100 Ω.
Za impedanco in admitanco si izberemo smiselni merili: mZ = 40 Ω/cm, mY = 2,5 mS/cm,da je pač
slika kar najbolj pregledna; da omogoča jasno označevanje – to je edini kriterij. Tako zasnovan
diagram omogoča solidno odčitavanje admitance pri nekem izbranem R-ju. Bodi R = 75 Ω. Impedanca
Z je takrat 75+ j100 Ω. Tej ustreza točka na polpremici, in tudi kazalec; kot kazalca nato prenesemo
preko realne osi in oblikujemo kazalec pripadajoče admitance s konjico na polkrožnici; zatem jo
 0
 −j53
odčitamo, sklicujoč se na merilo zanjo. Odčitki so: Y ≅ 4,8− j6,4=8 e mS.Aktualen bi bil tudi
primer, ko se upornost spreminja npr. od 50 do 200 Ω. Tirnica impedance bi bila daljica med točkama
 0 0
50+ j100 Ω. in 200+ j100 Ω oz. odsek polpremice med kotoma 63,4 in 26,5 , tirnica admitance pa
del polkrožnice med enakima negativnima kotoma.
## p5
5
Zgled 6. Določimo tirnico vhodnega toka I, ko se C spreminja znotraj
»skrajnih« mej: C∈(0, ∞)!
 Vhodna impedanca je Z=5− j/ωC;
 njena tirnica je vertikalna polpremica v
 IV. kvadrantu. Glede na 1. zgled se (pri
 Y =1 /Z) spodnji del polpremice preslika v zgornji del polkroga s
 središčem na pozitivni strani realne osi; premer kroga je 0,2 S; za Z in
 Y si izberemo pač takšno merilo, da je slika pregledna; da je moč na
 njej označiti značilne točke. V končnem nas zanima vhodni tok;
 dobimo ga, ko admitanco Y pomnožimo z napetostjo generatorja:
 I =Y Ug =Y (10+ j0). Grafično opravimo to tako, da tirnico
 admitance »pomnožimo« z 10 V in
to prikažemo z novim kazalčnim diagramom, v katerem nastopata
napetost in tok; vsak v svojem merilu. Ko se C spreminja znotraj
svojih mej, drsi kazalec toka po polkrožnici. Največji tok je 2 A (ko
je C »neskončno«); tok in napetost sta v fazi. Tok fazno prehiteva
napetost največ za π/2, vendar je I takrat že enak nič.
Zgled 7. Določimo največjo moč, ki jo more vezje prejeti od vira!
Tirnico za Y 1določimo z invertiranjem impedanceZ 1! Celoten Y
 dobimo, ko k Y1 dodamo
 (prištejemo) še 1 S prevodnosti
 vzporednega upornika;
 napravimo novo sliko!
 Tirnica vhodne admitance Y je s tem
 dana: to je polkrožnica, ki je
 pomaknjena v desno. Vhodni tok I
 dobimo, ko tirnico te admitance
 pomnožimo z Ug =100 V;
pridobimo tirnico I-ja. Dalje je moč P =Re(UgI*)/2=(UgIcosϕ)/2.
 Produkt I cosϕ pomeni projekcijo kazalca I na U g. Joulska moč
 bo očitno največja, ko bo I=150+ j50 A. Če gremo s tem v
 0
 prejšnji diagram, je Y =1,5+ j0,5 S. Y1 je takrat pod kotom 45 ,
 kar pomeni, da je Z1 =1− j Ω. Torej: ko bo R =1 Ω, bo moč P
 maksimalna in enaka 100.150/2 je 7,5 kW.
Zgled 8. Določimo napetost UAB v mostičnem vezju!
## p6
6
 Tirnico admitance desne (druge) veje poznamo že iz petega zgleda.
 Če to pomnožimo z U g, dobimo tirnico toka I 2, ki je njej
 podobna. Napetost U L, ki je tudi potencial VB, dobimo s
 produktom jωLI2; UL prehiteva tok za π/2, kar pomeni, da je
 njena tirnica v bistvu tirnicaI 2, zavrtena za π/2 v pozitivni smeri
 in množena z ωL. Ker pa je Ug /2, seže ta kazalec do
 V A =
 središča kroga; od tu je UAB =VA −VB, torej kazalec, ki je po
iznosu – neglede na to, kolikšen je R – vedno enak Ug /2. To moremo preveriti tudi računsko:
 1 jωL  Ug R− jωL 
UAB =VA −VB =Ug − = ⇒ UAB = Ug /2
    
 2 R+ jωL 2 R+ jωL
    
Podobno lastnost izkazuje tudi naslednje mostično vezje, in sicer, če je
R = L/C in se spreminja ω. Analitična in grafična pot pokažeta, da
je Ug za vse frakvence. @ V to naj se prepriča bralec sam.@
 U AB =
Zgled 9. Vzemimo serijski nihajni krog in naj se frekvenca vzbujanja
spreminja znotraj skrajnih mej,ω∈(0, ∞). Določimo tirnici njegove
impedance in admitance!
Impedanco podaja vertikalna premica, saj je Z = R+ j(ωL −1/ωC), admitanco pa krožnica (drugi
 zgled). Značilna je točka, ko je Z = R, kar se zgodi pri resonančni
 frekvenci ω0 =1/ LC. Vlogi
 impedance in admitance se
 zamenjata, ko je nihajni krog
 vzporeden. Če bi ga vzbujali s
 frekvenčnim tokovnim gen.,
 potem bi tirnici napetosti na
 elementih ustrezal zgornjemu
 podoben krog. Pasovno širino
 določata ω1 in ω2; ko U usahne na RIg / 2.
