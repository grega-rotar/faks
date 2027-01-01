## p1
Matematika III
 Univerza v Ljubljani
 3. Vektorska
 analiza
 Fakulteta za elektrotehniko Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
 Krivuljni integral 1. vrste
Kratki povzetki predavanj (13)
 Matematika III
 Sˇtudijsko leto 2025/26
 1 / 25
## p2
Matematika III
Rotor vektorskega polja
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
Definicija. Naj bo enaˇcbe
 4. Krivuljni in
 ploskovni integral
 v (x , y , z ) = (v1(x , y , z ), v2(x , y , z ), v3(x , y , z )) Krivuljni integral
 Krivuljni integral 1. vrste
odvedljivo vektorsko polje (tj. koordinatne funkcije
v1, v2, v3 so odvedljive na vse tri spremenljivke). Rotor
vektorskega polja v je vektorsko polje, dano s predpisom
 i j k
 ∂ ∂ ∂
 rotv(x, y, z) = ∇ × v = .
 ∂x ∂y ∂z
 v1 v2 v3
 2 / 25
## p3
Matematika III
Rotor vektorskega polja nam pove, ali se vektorsko polje
v doloˇceni toˇcki vrtinˇci ali ne in v kateri smeri se vrtinˇci,
 3. Vektorska
ˇce se: analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 ▶ rotv(x, y, z) = (0, 0, 0): polje se v toˇcki (x, y, z)
 4. Krivuljni in
 ne vrtinˇci, ploskovni integral
 Krivuljni integral
 Krivuljni integral 1. vrste
 ▶ rotv(x, y, z) = (0, 0, 0): polje se v toˇcki (x, y, z)
 vrtinˇci:
 ▶ smer vrinˇcenja je doloˇcena s pravilom desne
 roke – ˇce palec desne roke kaˇze v smeri
 rotorja, drugi prsti kaˇzejo v smeri vrtinˇcenja
 vektorskega polja,
 ▶ hitrost vrtinˇcenja je doloˇcena z dolˇzino
 rotorja – daljˇsi rotor pomeni veˇcjo hitrost
 vrtinˇcenja.
 3 / 25
## p4
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
Primer. Pri rotaciji trdnega telesa okoli fiksne osi bi
 ploskovni integral
dobili, da ima rotor hitrostnega polja v = ω × r smer osi Krivuljni integral
 Krivuljni integral 1. vrste
rotacije, dolˇzina (velikost) rotorja pa je enaka
dvakratniku dolˇzine kotne hitrosti ω, tj.
 | rotv| = 2|ω|.
 4 / 25
## p5
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
Definicija. Vektosko polje v, za katerega povsod velja
 Krivuljni integral 1. vrste
rotv = 0, imenujemo irotacionalno ali nevrtinˇcno polje.
Pravimo tudi, da je tako polje brez vrtincev.
 5 / 25
## p6
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
Primer. Primeri irotacionalnih vektorskih polj: enaˇcbe
 4. Krivuljni in
 ▶ uniformno hitrostno polje tekoˇcine, kjer hitrost ploskovni integral
 Krivuljni integral
 povsod kaˇze v isto smer, Krivuljni integral 1. vrste
 ▶ elektrostatiˇcno polje (rotE = 0),
 ▶ potencialno odvedljivo vektorsko polje.
Magnetno polje in vektorski magnetni potencial sta
vrtinˇcni vektorski polji.
 6 / 25
## p7
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
Uniformno hitrostno polje tekoˇcine: rot v = 0
 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
 ▶ Uniformno polje: hitrost v je povsod enaka (ista Krivuljni integral 1. vrste
 po velikosti in smeri).
 ▶ Ker ni prostorskih sprememb hitrosti, tekoˇcina ne
 ustvarja vrtincev – polje je brez vrtenja (rot v = 0).
 7 / 25
## p8
Matematika III
 3. Vektorska
 analiza
Elektrostatiˇcno polje: rot E = 0 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ▶ Elektrostatiˇcno polje nastane okoli mirujoˇcih
 ploskovni integral
 elektriˇcnih nabojev in je ˇcasovno nespremenljivo Krivuljni integral
 Krivuljni integral 1. vrste
 (stacionarno).
 ▶ Faradayjev zakon elektromagnetne indukcije pravi
 rotE = −∂B
 ∂t . V elektrostatiˇcnem primeru je
 ∂B
 ∂t = 0, zato sledi rotE = 0 (polje nima
 vrtinˇcenja).
 8 / 25
## p9
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
Izrek. Naj bo v zvezno odvedljivo vektorsko polje na enaˇcbe
zvezdastem obmoˇcju. Potem je v potencialno natanko 4. Krivuljni in
 ploskovni integral
tedaj, ko je v irotacionalno. Krivuljni integral
 Krivuljni integral 1. vrste
Definicija. Odprto povezano obmoˇcje V ⊆ R3 je
zvezdasto, ˇce obstaja toˇcka T0 ∈ V , da je za vsak
T ∈ V vsa daljica T0T vsebovana v V .
 9 / 25
## p10
Matematika III
 3. Vektorska
Dokaz. Delni dokaz. Naj bo f = f (x, y, z) dvakrat analiza
 Rotor vektorskega polja
odvedljivo skalarno polje.
 Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
Izraˇcunajmo: ploskovni integral
 Krivuljni integral
 Krivuljni integral 1. vrste
 rot grad f = rot(∇f )
 = ∇ × (∇f )
 = (∇ × ∇)f
 = 0.
Zadnja enakost velja, ker je vektorski produkt dveh
enakih vektorjev (ali vektorskih operatorjev) enak 0.
 10 / 25
## p11
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
Dokazali smo, da ˇce je odvedljivo vektorsko polje
 4. Krivuljni in
 ploskovni integral
potencialno (v = grad f ), je tudi irotacionalno
 Krivuljni integral
 Krivuljni integral 1. vrste
(rotv = 0). Obrat velja ob dodatnih predpostavkah iz
izreka (zvezna odvedljivost v, ki je definirano na
zvezdastem definicijskem obmoˇcju).
Konec dokaza.
 11 / 25
## p12
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
Torej, ˇce nas za dano vektorsko polje v zanima, ali je 4. Krivuljni in
 ploskovni integral
potencialno, velikokrat (ko je v zvezno odvedljivo Krivuljni integral
 Krivuljni integral 1. vrste
vektorsko polje na zvezdastem obmoˇcju) ni treba najti
njegovega potenciala (tj. skalarnega polja f , za katerega
velja grad f = v), ampak zadoˇsˇca preveriti, ali je
irotacionalno (tj. rotv = 0).
 12 / 25
## p13
Matematika III
 3. Vektorska
 analiza
Med diferencialnimi operatorji ter vektorskimi in
 Rotor vektorskega polja
skalarnimi polji obstajajo razliˇcne zveze. Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
Naj bo v = v (x , y , z ) dvakrat odvedljivo vektorsko polje. Krivuljni integral 1. vrste
Potem je rotv odvedljivo vektorsko polje in lahko
izraˇcunamo divergenco:
 div(rotv) = ∇ · (∇ × v) = (∇, ∇, v) = 0.
Zadnja enakost velja, ker je meˇsani produkt z dvema
enakima vrsticama enak 0.
 13 / 25
## p14
Matematika III
Transformacija Laplaceove enaˇcbe
 3. Vektorska
 analiza
 Rotor vektorskega polja
Laplaceovo enaˇcbo bomo pogosto morali zapisati v
 Transformacija Laplaceove
 enaˇcbe
drugih koordinatah (npr. polarne, cilindriˇcne, sferiˇcne),
 4. Krivuljni in
saj bomo na tak naˇcin lahko poenostavili robne pogoje, ploskovni integral
 Krivuljni integral
kar bo za reˇsitev te parcialne diferencialne enaˇcbe nujno. Krivuljni integral 1. vrste
V Laplaceovo enaˇcbo v dveh dimenzijah,
 ∆f = fxx + fyy = 0,
najprej uvedimo polarni koordinati:
 x(r, φ) = r cos φ, y(r, φ) = r sin φ.
 14 / 25
## p15
Matematika III
 3. Vektorska
S pomoˇcjo veriˇznega pravila za odvajanje funkcije analiza
 Rotor vektorskega polja
f (x , y ) = f (x (r , φ), y (r , φ)) dobimo: Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ploskovni integral
 fx = fr · rx + fφ · φx = fr · cos φ + fφ · − sin φ , Krivuljni integral
 r Krivuljni integral 1. vrste
  
 fxx = fr · cos φ + fφ · −sin φ · rx
 r
 r
  
 + fr · cos φ + fφ · −sin φ · φx
 r
 φ
 = . . .
 15 / 25
## p16
Matematika III
 3. Vektorska
 analiza
Po daljˇsem raˇcunu dobimo dvodimenzionalno Laplaceovo
 Rotor vektorskega polja
enaˇcbo v polarnih koordinatah, Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
 ∆f = frr + 1
 Krivuljni integral 1. vrste
 r fr + r12 fφφ = 0,
ter dvodimenzionalni Laplaceov diferencialni operator v
polarnih koordinatah,
 ∂ ∂2
 ∆= ∂2
 ∂r 2 + 1r ∂r + r12 ∂φ2 .
 16 / 25
## p17
V Laplaceovo enaˇcbo v treh dimenzijah, Matematika III
 ∆f = fxx + fyy + fzz = 0,
 3. Vektorska
 analiza
uvedimo cilindriˇcne koordinate: Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
x(r, φ, z) = r cos φ, y(r, φ, z) = r sin φ, z(r, φ, z) = z. 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
S pomoˇcjo veriˇznega pravila za odvajanje funkcije Krivuljni integral 1. vrste
f (x, y, z) = f (x(r, φ, z), y(r, φ, z), z(r, φ, z)) dobimo
trodimenzionalno Laplaceovo enaˇcbo v cilindriˇcnih
koordinatah,
 ∆f = frr + 1
 r fr + r12 fφφ + fzz = 0,
ter trodimenzionalni Laplaceov diferencialni operator v
cilindriˇcnih koordinatah,
 ∂ ∂2
 ∆= ∂2
 ∂r 2 + 1r ∂r + r12 ∂φ2 + ∂∂z22 .
 17 / 25
## p18
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
4. Krivuljni in ploskovni integral Krivuljni integral 1. vrste
 18 / 25
## p19
Matematika III
Krivuljni integral
 3. Vektorska
 analiza
 Rotor vektorskega polja
Pojem krivuljnega integrala je naravna posploˇsitev pojma Transformacija Laplaceove
 enaˇcbe
doloˇcenega integrala. Pri doloˇcenem integralu
 4. Krivuljni in
 ploskovni integral
integriramo vzdolˇz intervala na realni osi, pri krivuljnem
 Krivuljni integral
 Krivuljni integral 1. vrste
integralu pa vzdolˇz neke krivulje v ravnini ali prostoru.
Posebej bomo obravnavali
 ▶ krivuljni integral skalarnega polja oz. krivuljni
 integral 1. vrste ter
 ▶ krivuljni integral vektorskega polja oz. krivuljni
 integral 2. vrste.
 19 / 25
## p20
Matematika III
 3. Vektorska
Krivuljni integral 1. vrste
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
Naj bo C krivulja v prostoru, dana v parametriˇcni enaˇcbe
 4. Krivuljni in
oz. vektorski obliki kot r(s) = (x(s), y(s), z(s)), kjer je
 ploskovni integral
s ∈ [a, b] naravni (!) parameter. Krivuljni integral
 Krivuljni integral 1. vrste
Spomnimo se, da je tedaj dolˇzina loka med toˇckama
r(s2) in r(s1) na krivulji enaka s2 −s1.
Naj bo f : V → R, V ⊆ R3, zvezno skalarno polje, ki je
definirano v vsaki toˇcki krivulje C. Obmoˇcje V torej
vsebuje celotno krivuljo C. Obiˇcajno bo obmoˇcje V kar
enako krivulji C.
 20 / 25
## p21
Matematika III
Interval [a, b] razdelimo na n podintervalov:
 a = s0 < s1 < s2 < . . . < sn = b. 3. Vektorska
 analiza
 Rotor vektorskega polja
Vsakemu podintervalu [sk , sk+1] ⊆ [a, b] pripada natanko Transformacija Laplaceove
 enaˇcbe
en odsek/lok na krivulji C, tj. lok med toˇckama r(sk) in 4. Krivuljni in
 ploskovni integral
r (sk+1). Krivuljni integral
 Krivuljni integral 1. vrste
Na vsakem odseku/loku krivulje C izberimo poljubno
toˇcko r(ξk) in definirajmo integralsko vsoto
 n
 X
 Jn = f (r(ξk)) · (sk+1 − sk)
 k=1
 |loˇcna{dzolˇzina}
 n
 = X .
 f (x(ξk), y(ξk), z(ξk)) · ∆sk
 k=1 |{z}
 loˇcna
 dolˇzina
 21 / 25
## p22
Matematika III
To naredimo za vsak n ∈ N na poljuben naˇcin, vendar 3. Vektorska
 analiza
tako, da gre najveˇcji ∆sk z naraˇsˇcajoˇcim n proti niˇc. Cˇe Rotor vektorskega polja
 Transformacija Laplaceove
ne glede na delitev in izbor toˇck obstaja limita zaporedja enaˇcbe
realnih ˇstevil 4. Krivuljni in
 ploskovni integral
 J1, J2, J3, . . . , Krivuljni integral
 Krivuljni integral 1. vrste
to limito imenujemo krivuljni integral skalarnega polja
oz. krivuljni integral 1. vrste vzdolˇz naravno (!)
parametrizirane krivulje r = r(s) in piˇsemo
 n
 Z
 X
 lim f (x(ξk), y(ξk), z(ξk))·∆sk = f (x, y, z) ds.
 n →∞ C
 k=1
 ∆sk →0
 22 / 25
## p23
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
Ker je s naravni parameter, dolˇzina loka med toˇckama
 Transformacija Laplaceove
 enaˇcbe
r(sk+1) in r(sk) na krivulji merimo enako kot razdaljo
 4. Krivuljni in
med sk+1 in sk na realni premici. ploskovni integral
 Krivuljni integral
 Krivuljni integral 1. vrste
Ko je s naravni parameter, krivuljni integral 1. vrste zato
prevedemo na obiˇcajni doloˇceni integral:
 Z Z b
 f (x, y, z) ds = f (x(s), y(s), z(s)) ds.
 C a
 23 / 25
## p24
Matematika III
Za krivuljni integral 1. vrste zato veljajo enake lastnosti 3. Vektorska
 analiza
kot za doloˇceni integral, na primer: Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 Z Z Z 4. Krivuljni in
 f ds = f ds + f ds, ploskovni integral
 C = C1 ∪ C2, Krivuljni integral
 C1 C2
 C1 ∩ C2 = ∅ Krivuljni integral 1. vrste
 Z Z
 kf ds = k f ds,
 C C
 Z Z Z
 (f + g) ds = f ds + g ds.
 C C C
 24 / 25
## p25
Matematika III
 3. Vektorska
 analiza
 Rotor vektorskega polja
 Transformacija Laplaceove
 enaˇcbe
 4. Krivuljni in
 ploskovni integral
 Krivuljni integral
 Krivuljni integral 1. vrste
Primer. Izraˇcun mase krivulje z dano dolˇzinsko gostoto.
 25 / 25
