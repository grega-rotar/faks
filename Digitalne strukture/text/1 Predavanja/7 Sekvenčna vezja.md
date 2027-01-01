## p1
Sekvenčna vezja
## p2
Sekvenčna vezja
Kombinacijsko in sekvenčno izvajanje nalog
• s kombinacijskimi vezji izvajamo naloge, katerih rezultat
 y
 (izhod) je v vsakem trenutku enolično določen s trenutno x1 x2
 vrednostjo končnega števila dejavnikov (vhodov) 0 0 0
 0 1 0
• za izvedbo naloge te dejavnike in rezultat izrazimo z
 1 0 1
 Booleovimi spremenljivkami, zapišemo pravilnostno
 tabelo, odtod preklopno funkcijo in iz nje zgradimo vezje 1 1 0
• za izvajanje nalog, katerih rezultat ni odvisen le od
 trenutne, temveč tudi od preteklih vrednosti vhodov, pa
 potrebujemo še način shranjevanja podatkov
 ...
 t-n t-1 t0 t0
• če je zgodovina vhodov, ki vpliva na rezultat,
 y
 x1 x2 ... x1 x2 x1 x2
 časovno omejena, lahko tudi takšno nalogo
 ...
 0 0 0 0 0 0 0
 načeloma opišemo s pravilnostno tabelo, v
 ...
 0 0 0 0 0 1 1
 kateri navedemo izhodne vrednosti pri vseh
 ... ... ... ... ... ... ... ...
 možnih zaporedjih vrednosti vhodov
## p3
Sekvenčna vezja
Kombinacijsko in sekvenčno izvajanje nalog
 ... • enice funkcije y so mintermi ...
 t-n t-1 t0 t0
 • celotna funkcija y pa je njihova vsota:
 y
x1 x2 ... x1 x2 x1 x2
 ... y(t0) = x1(t-n)x2(t-n)...x1(t-1)x2(t-1)x1(t0)x2(t0)
0 0 0 0 0 0 0
 ... + ...
0 0 0 0 0 1 1
 • kombinacijsko vezje, ki izvaja takšno funkcijo,
... ... ... ... ... ... ... ...
 lahko zgradimo z n zakasnilnimi elementi:
 . . .
 &
 . . .
x1(t0) ∆t ∆t ∆t
 ≥1
 x1(t-1) x1(t-2) x1(t-n)
 y(t0)
 . . .
 . . .
x2(t0) ∆t ∆t ∆t
 x2(t-1) x2(t-2) x2(t-n)
• za splošno nalogo takšne vrste, kjer na rezultat vpliva dolga zgodovina vhodov,
 je tak pristop zelo okoren; če zgodovina ni omejena, pa je sploh neizvedljiv
## p4
Sekvenčna vezja
Spremenljivke stanja, stanja in sekvenčna vezja
• v praksi se običajno omejimo na naloge, katerih rezultat je moč
 zapisati kot funkcijo končnega števila trenutnih vrednosti vhodov in
 končnega števila vrednosti notranjih spremenljivk – spremenljivk
 stanja; celotnemu naboru spremenljivk stanja pravimo stanje
• sekvenčno vezje (angl. sequential logic circuit): vezje, katerega
 naslednje stanje in vrednosti na izhodih so enolično določeni s
 trenutnim stanjem in trenutnimi vrednostmi na vhodih
• ker je število spremenljivk stanja končno, te spremenljivke pa so
 Booleove, je končno tudi število možnih stanj; če je spremenljivk
 stanja n, je torej število možnih stanj 2n
• v sinhronskem sekvenčnem vezju (angl. synchronous sequen-
 tial circuit) vse strukture spremenijo stanje sočasno; to dosežemo s
 proženjem, ki je lahko aperiodično ali periodično (npr. s pulzi ure)
## p5
Sekvenčna vezja
Spominske celice: primitivna spominska celica
•sekvenčna vezja temeljijo na gradnikih, ki jim omogočajo pomnjenje
 (hranjenje) podatkov o prejšnjem stanju – spominskih celicah
•najpreprostejšo, t.i. primitivno spominsko celico, zgradimo iz
 dveh zaporedno vezanih negatorjev:
 x
•če na vhod pripeljemo vrednost x, 1 x 1 x
 se po eni zakasnitvi na izhodu
 prvega negatorja pojavi x, po še
 eni pa na izhodu drugega negatorja x
## p6
Sekvenčna vezja
Spominske celice: primitivna spominska celica
•sekvenčna vezja temeljijo na gradnikih, ki jim omogočajo pomnjenje
 (hranjenje) podatkov o prejšnjem stanju – spominskih celicah
•najpreprostejšo, t.i. primitivno spominsko celico, zgradimo iz
 dveh zaporedno vezanih negatorjev:
•če na vhod pripeljemo vrednost x, 1 x 1 x
 se po eni zakasnitvi na izhodu
 prvega negatorja pojavi x, po še
 eni pa na izhodu drugega negatorja x
•če stikalo preklopimo, s tem ustvarimo povratno zvezo, ki bo odtlej
 v spominski celici vzdrževala zapisani vrednosti x in x
•če želimo v spominsko celico shraniti novo vrednost spremenljivke x,
 ponovno preklopimo stikalo na vhod in nato nazaj v povratno zvezo
## p7
Sekvenčna vezja
Spominske celice: primitivna spominska celica
•ker velja x = x x = x x, lahko namesto iz para zaporednih negatorjev
 primitivno spominsko celico z enakim delovanjem zgradimo tudi iz
 para zaporednih vrat NOR ali para zaporednih vrat NAND:
 x x ≥1 ≥1
 1 x 1 x x x
 =
 x
 zapisovanje trenutne
 x & & vrednosti x
 x x
 pomnjenje zapisane
=
 vrednosti x
## p8
Sekvenčna vezja
Spominske celice: nesinhronizirana zapaha SR in SR
•izvedbi s parom dvovhodnih vrat omogočata predelavo v obliko, v
 kateri stikala ne potrebujemo več, saj za zapisovanje in pomnjenje
 uporabimo po en vhod vsakih vrat:
 S R
 ≥1 ≥1 ≥1 ≥1
 1 1
 nesinhronizirani zapah SR
 S R
 & & & &
 nesinhronizirani zapah SR
## p9
Sekvenčna vezja
Spominske celice: nesinhronizirana zapaha SR in SR
•ker sta S in R vhoda zapaha SR, S in R pa vhoda zapaha SR, vezji
 teh spominskih celic običajno prikažemo nekoliko drugače:
 S R S R
 ≥1 ≥1 & &
 S ≥1 S &
= =
 ≥1 &
 R R
 nesinhronizirani zapah SR nesinhronizirani zapah SR
## p10
Sekvenčna vezja
Spominske celice: nesinhronizirana zapaha SR in SR
•da bi bili ti spominski celici uporabni, potrebujemo še dostop do
 vrednosti, ki jih hranita – vrednosti na izhodih njunih vrat
•kot bomo spoznali v nadaljevanju, sta ti vrednosti (tako kot v
 primitivni spominski celici) pri pravilnem delovanju oziroma uporabi
 spominske celice negaciji druga druge; običajno ju označujemo s
 simboloma Q in Q (to sta spremenljivki stanja spominske celice)
 S ≥1 S &
 Q Q
 ≥1 &
 Q Q
 R R
 nesinhronizirani zapah SR nesinhronizirani zapah SR
## p11
Sekvenčna vezja
Spominske celice: nesinhronizirani zapah SR
S ≥1 1) pri R=0 postavimo S=1:
 Q
 - ker velja x 1 = 0, bo po eni zakasnitvi na
 izhodu zgornjih vrat vrednost Q=0, ki se bo
 prenesla tudi na zgornji vhod spodnjih vrat;
 ≥1 - ker je 0 0 = 1, bo po drugi zakasnitvi na
 Q
 izhodu spodnjih vrat vrednost Q=1, ki se bo
R
 prenesla tudi na spodnji vhod zgornjih vrat;
naslednji stanji Q in Q- ker je 1 1 = 0, to ne bo spremenilo vrednosti
 na izhodu zgornjih vrat in celica bo ostala v
S R Q* Q* stanju {Q=1, Q=0}
0 0 Q Q 2) ohranimo R=0 in vrnimo S na vrednost 0:
0 1 0 1 - na izhodu zgornjih vrat imamo 0 1 = 0, na iz-
1 0 1 0 hodu spodnjih pa 0 0 = 1; celica torej ostaja
1 1 0 0 v vzpostavljenem stanju {Q=1, Q=0}
## p12
Sekvenčna vezja
Spominske celice: nesinhronizirani zapah SR
S ≥1 3) pri S=0 postavimo R=1:
 Q
 - ker velja x 1 = 0, bo po eni zakasnitvi na
 izhodu spodnjih vrat vrednost Q=0, ki se bo
 prenesla tudi na spodnji vhod zgornjih vrat;
 ≥1 - ker je 0 0 = 1, bo po drugi zakasnitvi na
 Q
 izhodu zgornjih vrat vrednost Q=1, ki se bo
R
 prenesla tudi na zgornji vhod spodnjih vrat;
 - ker je 1 1 = 0, to ne bo spremenilo vrednosti
 na izhodu spodnjih vrat in celica bo ostala v
S R Q* Q* stanju {Q=0, Q=1}
0 0 QQ 4) ohranimo S=0 in vrnimo R na vrednost 0:
0 1 01 - na izhodu zgornjih vrat imamo 0 0 = 1, na iz-
1 0 10 hodu spodnjih pa 1 0 = 0; celica torej ostaja
1 1 00 v vzpostavljenem stanju {Q=0, Q=1}
## p13
Sekvenčna vezja
Spominske celice: nesinhronizirani zapah SR
S ≥1 5) postavimo sedaj hkrati S=1 in R=1:
 Q
 - ker velja x 1 = 0, bo po eni zakasnitvi na
 izhodu zgornjih vrat vrednost Q=0 in hkrati
 na izhodu spodnjih vrat vrednost Q=0, obe
 ≥1 se bosta sočasno tudi prenesli na vhoda;
 Q - ker je 1 0 = 0 1 = 0, to ne bo spremenilo
R
 vrednosti na izhodih vrat in celica bo ostala v
 stanju {Q=0, Q=0}
 6) vrnimo S in R na vrednost 0:
S R Q* Q* - če prej vrnemo R, velja analiza iz primera (1)
0 0 QQ in dobimo stanje {Q=1, Q=0}; če prej S, pa
 analiza iz primera (3) in stanje {Q=0, Q=1};
0 1 01
 - če obe vrednosti vrnemo na 0 sočasno ali ne
1 0 10
 vemo, katera se je vrnila prej, pa stanja
1 1 00
 celice ne moremo predvideti
## p14
Sekvenčna vezja
Spominske celice: nesinhronizirani zapah SR
S ≥1 • s kombinacijo {S=1, R=0} torej v celico
 Q
 zapišemo vrednost Q=1, s kombinacijo
 {S=0, R=1} vrednost Q=0, pri kombinaciji
 {S=0, R=0} pa se zapisana vrednost ohranja
 ≥1
 • odtod tudi ime celice: z vhodom S=1 v celico
 Q
 zapišemo vrednost 1, z vhodom R=1 pa jo z
R
 zapisom vrednosti 0 spet izbrišemo (angl. set
 = postaviti, reset = vrniti v izhodiščno stanje)
 • pri naštetih treh kombinacijah je dosledno tudi
S R Q* Q*
 poimenovanje notranjih spremenljivk Q in Q,
0 0 QQ saj je Q dejansko vselej negacija Q
0 1 01
 • pri kombinaciji {S=1, R=1} pride do "proti-
1 0 10
 slovnega" stanja {Q=0, Q=0}, po vrnitvi na
1 1 00 Q=Q!!! {S=0, R=0} pa stanje ni več predvidljivo
## p15
Sekvenčna vezja
Spominske celice: nesinhronizirani zapah SR (angl. SR latch)
S & • na enak način lahko analiziramo tudi delovanje
 Q
 zapaha SR in ugotovimo, da s kombinacijo
 {S=1, R=0} vanj zapišemo vrednost Q=1, s
 {S=0, R=1} vrednost Q=0, pri {S=0, R=0}
 se zapisana vrednost ohranja, pri {S=1, R=1}
 &
 Q pa nastopi stanje, v katerem velja Q=1 in Q=1
R
 (t.j. Q ni negacija Q) in stanje po vrnitvi na
 {S=1, R=1} ni več predvidljivo
 • zapah SR torej deluje enako kot zapah SR, le
S R Q* Q* (i) z negativno vhodno logiko namesto
 pozitivne (odtod tudi ime) in
0 0 1 1 Q=Q!!!
 (ii) s "protislovnim" stanjem {Q=1, Q=1}
0 1 1 0
 namesto {Q=0, Q=0}
1 0 0 1
1 1 Q Q
## p16
Sekvenčna vezja
Spominske celice: nesinhronizirana zapaha SR in SR
S ≥1
 Q S RQ* Q* Q Q* S R
 0
 0 0Q Q 0 0 0 1
 SQ
 0 10 1 0 1 1 0
 RQ
 1 01 0 1 0 0 1
 ≥1
 0
 Q 1 10 0 1 1 1 0
R
 pravilnostna vzbujalna
 simbol
 tabela tabela
S &
 Q S RQ* Q* Q Q* S R
 0
 0 01 1 0 0 1 1
 SQ
 0 11 0 0 1 0 1
 RQ
 1 00 1 1 0 1 0
 &
 0
 Q 1 1Q Q 1 1 1 1
R
## p17
Sekvenčna vezja
Spominske celice: sinhronizirani zapah SR
•nesinhronizirana zapaha SR in SR se vseskozi odzivata na vhoda
•to odzivnost lahko časovno omejimo tako, da na vhoda zapaha SR
 dogradimo par vrat AND, na vhoda zapaha SR pa par vrat NAND:
 & ≥1 & &
 S S
 Q Q
 C C
 & ≥1 & &
 Q Q
 R R
## p18
Sekvenčna vezja
Spominske celice: sinhronizirani zapah SR
•delovanje obeh zapahov smo tako sinhronizirali s signalom C
 (angl. control = nadzor, kontrola oz. clock = ura); vrednosti S in R
 imata dostop v notranjost vezja le takrat, ko je C=1:
 S S
 & ≥1 & &
 S S
 Q Q
C=1 x•1=x C=1 x 1=x
 & ≥1 & &
 Q Q
 R R
 R R
•s sinhronizacijo smo dobili celici, ki imata obe vhoda S in R ter se pri
 C=1 na kombinacije {S=1, R=0}, {S=0, R=1} in {S=0, R=0} od-
 zivata enako, le pri "prepovedani" kombinaciji {S=1, R=1} zavza-
 meta v izvedbi na levi Q in Q vrednost 0, v izvedbi na desni pa 1
## p19
Sekvenčna vezja
Spominske celice: sinhronizirani zapah SR
•ker je pri pravilni uporabi delovanje obeh celic enako, ju pogosto
 poimenujemo kar z istim imenom – sinhronizirani zapah SR
 (angl. SR latch with control oz. SR latch with enable)
 & ≥1 & &
 S S
 Q Q
 C C
 ≈
 & ≥1 & &
 Q Q
 R R
•zaradi tehnoloških prednosti vrat NAND je v uporabi predvsem desna
 različica – sinhronizirani zapah SR v izvedbi NAND
## p20
Sekvenčna vezja
Spominske celice: sinhron. zapaha SR v izvedbah NOR in NAND
 S R C Q* Q* Q Q* S R
S & ≥1
 0 0 0
 Q 1 1 0 Q Q 0 0 0 1
 S Q 0 0 1 Q Q 0 1 1 0
C C
 0 1 1 0 1 1 0 0 1
 R Q 0
 & ≥1 1 0 1 1 0 1 1 1 0
 Q
 1 1 1 0 0
R
 pravilnostna vzbujalna
 simbol
 tabela tabela
 & &
S
 S R C Q* Q* Q Q* S R
 Q
 0 0 0
 1 1 0 Q Q 0 0 0 1
 S Q
 0 0 1 Q Q 0 1 1 0
C C
 R Q 0 1 1 0 1 1 0 0 1
 & &
 0
 1 0 1 1 0 1 1 1 0
 Q
R
 1 1 1 1 1
## p21
Sekvenčna vezja
Spominske celice: zapahi SR in SR
• zapahi SR in SR so uporabni za izvajanje nalog, pri katerih sta pogoja
 za zapis enice in za zapis ničle (izbris enice) med seboj neodvisna
• primer: preprosta alarmna naprava – aktivira jo signal s senzorja,
 deaktivira pa signal z vezja, v katero vtipkamo kodo za deaktivacijo
 ≥1
 S Q
 shranjeno geslo
 R Q
 alarm
 EEPROM A
senzorji gibanja (vezja
 (zvočnik)
s svetlobno občutljivimi
 A=B
elementi – fotoupori, 1 2 3
 B
 fotodiodami, ...)
 4 5 6
 7 8 9 primerjalnik
 enakosti
 0
 tipkovnica
## p22
Sekvenčna vezja
Spominske celice: zapahi SR in SR
integrirano vezje DM74LS279 (Fairchild) s štirimi nesinhroniziranimi zapahi SR:
• zapaha 1 in 3 imata po dva vhoda S in en vhod R, za vpis enice mora biti ničla
 vsaj na enem vhodu S (t.j. veljati mora 1S1 • 1S2 = 0 oz. 3S1 • 3S2 = 0);
• zapaha 2 in 4 sta običajna zapaha SR s po enim vhodom S in enim vhodom R
## p23
Sekvenčna vezja
Spominske celice: zapah D
•če je namen celice pomnjenje (hranjenje) 1-bitnega podatka, za
 zapis tega podatka potrebujemo le en vhod (in ne dveh neodvisnih)
•takšno spominsko celico lahko zgradimo tako, da v vhodni del
 sinhroniziranega zapaha SR dodamo negator, ki zagotavlja R=S:
 S=D
 & & & &
S D
 Q Q
C C
 & & & &
 Q Q
 1
R
 R=D
•tako onemogočimo nastop "prepovedane" kombinacije {S=1, R=1}
## p24
Sekvenčna vezja
Spominske celice: zapah D
• v takšni celici pri C=1 zavzame Q vrednost vhoda D, pri C=0 pa
 vhod D ne vpliva na zapisano vrednost; v celico torej zapisujemo
 1-bitni podatek D (angl. datum = podatek oz. data = podatki)
• odtod tudi poimenovanje zapah D (angl. D latch); ker ta celica pri
 C=1 prepušča vrednost D na izhod Q, jo nekateri imenujejo tudi
 prepustni ali "prosojni" zapah (angl. transparent latch)
 & &
D
 Q DC Q* Q* QQ* D
 0
 10 Q Q 0 00
 D Q
C 01 0 1 0 11
 C Q
 & & 11 1 0 1 00
 Q simbol
 1 11
 1 pravilnostna
 tabela
 vzbujalna
 tabela
## p25
Sekvenčna vezja
Spominske celice: zapahi in flip-flopi
•nesinhronizirani zapahi so celice brez proženja, saj se na
 spremembe vhodov odzivajo vseskozi
•sinhronizirani zapahi se odzivajo le v tistih časovnih intervalih, ko
 je C=1, zato jim pravimo tudi celice s statičnim proženjem
•odzivnost lahko še dodatno omejimo le na tiste trenutke, ko se
 vrednost C spremeni; tedaj govorimo o dinamičnem proženju,
 spominskim celicam s takšno lastnostjo pa pravimo celice z
 dinamičnim proženjem oz. krajše flip-flopi
•odzivnosti ob spremembi C z vrednosti 0 na 1 pravimo proženje ob
 pozitivni fronti, odzivnosti ob spremembi C z vrednosti 1 na 0 pa
 proženje ob negativni fronti
## p26
Sekvenčna vezja
Spominske celice: flip-flop D s proženjem ob pozitivni fronti
• flip-flop D s proženjem ob pozitivni fronti (angl. positive-edge-
 triggered D flip-flop) tvorita dva zapaha D in dva negatorja:
1) pri C=0 postavimo D=1:
 D Q
 D1 Q1 D2 Q2
 - ker je C1 = 1, levi zapah
 Q
 C1 Q1 C2 Q2
 prepušča D1=1 na Q1=D2=1;
 - ker je C2 = 0, se na desnem
 1 1
 zapahu ohranja dosedanji Q2=Q
 C
2) ohranimo D=1, postavimo C=1:
 - ker je C1 = 0, se na levem zapahu ohranja Q1=D2=1;
 - ker je C2 = 1, desni zapah prepušča D2=1 na Q2 in dobimo Q2=Q=1
3) ohranimo D=1, vrnimo C na vrednost 0:
 - ker je C1 = 1, levi zapah prepušča D1=1 na Q1=D2=1 (kot prej);
 - ker je C2 = 0, se na desnem zapahu ohranja Q2=Q=1;
 - D = 1 se torej zapiše v flip-flop (t.j. v Q) le ob prehodu C iz 0 na 1
## p27
Sekvenčna vezja
Spominske celice: flip-flop D s proženjem ob pozitivni fronti
• flip-flop D s proženjem ob pozitivni fronti (angl. positive-edge-
 triggered D flip-flop) tvorita dva zapaha D in dva negatorja:
4) če korake analize (1)-(3) pono-
 D Q
 D1 Q1 D2 Q2
 vimo še pri D=0, ugotovimo, da
 Q
 C1 Q1 C2 Q2
 se tudi D=0 zapiše v flip-flop
 (t.j. v Q) le ob le ob prehodu C
 iz 0 na 1 1 1
 C
• prikazana spominska celica torej zapisuje vrednost D le ob prehodu
 C iz 0 na 1 – proženju ob pozitivni fronti signala C;
• v simbolu flip-flopa takšno proženje odraža trikotnik ob vhodu C:
• flip-flope pogosto prožimo periodično, t.j. s
 D Q D Q
 pulzi ure, zato spremenljivko C in/ali vhod v C
 =
 L
 C Q Q
 simbolu označujemo tudi s CLK (angl. clock) K
## p28
Sekvenčna vezja
Spominske celice: flip-flop D s proženjem ob negativni fronti
• flip-flop D s proženjem ob negativni fronti (angl. negative-edge-
 triggered D flip-flop) dobimo z odstranitvijo prvega negatorja:
D Q D Q
 D1 Q1 D2 Q2 D1 Q1 D2 Q2
 Q Q
 C1 Q1 C2 Q2 C1 Q1 C2 Q2
 1 1 1
C C
• razlog, da v flip-flopu D s proženjem ob poz. fronti signal C dovajamo
 na C2 skozi dva negatorja in ne neposredno, je v zakasnitvah nega-
 torjev; pri izvedbi z dvema negatorjema proženje (dvig C z 0 na 1)
 najprej zapre prvi zapah D in šele nato odpre drugega; pri neposred-
 nem dovajanju C na C2 pa bi bil vrstni red nasproten in bi bila nekaj
 časa odprta (t.j. bi prepuščala) oba zapaha
## p29
Sekvenčna vezja
Spominske celice: flip-flopa D s proženjem ob poz. in neg. fronti
 D C Q* Q* Q Q* D
D D Q D Q Q D Q
 0 0
 1 1 Q Q 0 0 0
 C Q C Q Q C Q
 0 0 1 0 1 1
 1 1 0 1 0 0
 D Q
 1 1
C C 1 1 1
 L
 Q
 K
 pravilnostna vzbujalna
 simbol
 tabela tabela
 D C Q* Q* Q Q* D
D D Q D Q Q D Q
 0 0
 1 1 Q Q 0 0 0
 C Q C Q Q C Q
 0 0 1 0 1 1
 1 1 0 1 0 0
 D Q
 1
C C 1 1 1
 L
 Q
 K
## p30
Sekvenčna vezja
Spominske celice: zapahi D in flip-flopi D
• zapahe D in flip-flope D uporabljamo za izvajanje nalog, ki temeljijo
 na zapisovanju, pomnjenju (hranjenju) in branju podatkov
• med najpomembnejšimi vezji, ki vsebujejo zapahe in flip-flope D, so
 pomikalni registri in statični bralno-pisalni pomnilnik (SRAM),
 najdemo pa jih tudi v nekaterih števcih; zgradbo in delovanje teh
 vezij bomo spoznali v nadaljevanju
integrirano vezje DM74LS74A (Fairchild) z dvema
flip-flopoma D s proženjem ob pozitivni fronti in z
možnostjo prednastavitve pomnjene vrednosti:
• s PR=0 v flip-flop ne glede na C in D zapišemo
 Q=1 (angl. preset = prednastaviti);
• s CLR=0 v flip-flop ne glede na C in D
 zapišemo Q=0 (angl. clear = izbrisati);
Ker PR in CLR omogočata spreminjanje Q ob
poljubnem trenutku, pravimo, da sta to asin-
hronska vhoda flip-flopa
## p31
Sekvenčna vezja
Spominske celice: flip-flop T
• v doslej obravnavane spominske celice z ustrezno izbiro vrednosti na
 vhodih zapisujemo vrednost Q=0 ali Q=1; včasih pa želimo trenutno
 stanje Q (za katero ni nujno, da ga poznamo) negirati
• spominsko celico s takšnim delovanjem lahko
 zgradimo iz flip-flopa D, ki mu izhod Q pove-
 D Q Q
 žemo z vhodom D; stanje Q se tako negira ob
 C Q Q
 vsaki pozitivni fronti signala na vhodu C:
• za nadzor nad odzivnostjo celice izvedemo
 povratno zvezo z izhoda Q skozi vrata XOR, Q+1 = Q
 Q+0 = Q
 na drugi vhod teh vrat pa dovedemo signal
 =1
 T (angl. toggle = preklapljati); tako dobi-
 D Q Q
 T
 mo flip-flop T (angl. T flip-flop), ki se pri
 C Q Q
 T=1 odziva na proženje (t.j. negira Q ob
 C
 vsaki poz. fronti na vhodu C), pri T=0 pa
 vzdržuje obstoječe stanje Q
## p32
Sekvenčna vezja
Spominske celice: flip-flopi T
• flip-flopi T so najpogostejši gradniki števcev
 T C Q* Q* Q Q* T
 T Q
 0 0
 =1 1 1 Q Q 0 0 0
 C Q
 D Q Q
 0 Q Q 0 1 1
T
 C Q Q 1 Q Q 1 0 1
 T Q
C
 C 1 1 0
 L
 Q
 K
 vzbujalna
 tabela
 pravilnostna
 simbol
 tabela
## p33
Sekvenčna vezja
 Spominske celice: flip-flop JK
 • flip-flop JK (angl. JK flip-flop, po njegovem izumitelju Jacku Kilbyju)
 združuje zmožnosti doslej obravnavanih celic, saj omogoča tako zapis
 vrednosti (stanja) Q=0 ali Q=1 kot negiranje trenutnega stanja Q
 J Q J K C Q* Q* Q Q* J K
 & 0 0 0 0
 C 1 1 1
 Q Q 0 0 0 1
 0
 K Q
J 0 0 Q Q 0 1 1 1
 ≥1
 0
 simbol
 D Q Q 0 1 0 1 1 0 1 1
 1 0
 &
K 1 0 1 0 1 1 1 0
 C Q Q
 1 1 Q Q
 vzbujalna
 tabela
 pravilnostna
 tabela
C
 • flip-flope JK najdemo v serijskih seštevalnikih in nekaterih števcih,
 a se v števcih danes uporabljajo redkeje od flip-flopov T in D
## p34
Sekvenčna vezja
Spominske celice: flip-flopi JK
• zaradi svoje prilagodljivosti so
 flip-flopi JK uporabni v fazi raz-
 voja in testiranja sekvenčnih
 vezij (npr. na protoboardu), z
 njimi pa lahko izvedemo tudi
 druge flip-flope:
 T J Q
 C C
 K Q
 flip-flop T, izveden s flip-flopom JK
 integrirano vezje DM74LS109A (Fairchild)
 z dvema flip-flopoma JK (t.j. K v negativni
 logiki) s proženjem ob poz. fronti (CLK) in
 možnostjo prednastavitve pomnjene vred-
 nosti Q (PR za zapis 1, CLR za zapis 0)
## p35
Sekvenčna vezja
Stabilizatorji preklopnikov
•za vnos podatkov v digitalne sisteme, pa tudi za njihov zagon in
 zaustavitev, pogosto uporabljamo mehanske preklopnike: stikala,
 tipke in rotacijske preklopnike:
•načeloma bi logično 1 oz. 0 lahko dovedli kar s stika-
 +U
 lom s sponkama na ustrezni napetosti in ozemljitvi (a),
 a priklop neposredno na vir +U lahko
 +U
 privede do prevelikih tokov v digitalne
 gradnike med njihovim preklapljanjem
 P P
•za omejitev teh tokov med vir +U in
 sponko vgradimo upor (nekaj kΩ) (b) (a) (b)
## p36
Sekvenčna vezja
Stabilizatorji preklopnikov
 +U
• ker je vhodna upornost digitalnih gradnikov v stacio-
 narnih razmerah zelo visoka (pri CMOS več GΩ), je
 padec napetosti na uporu zanemarljiv in P≈+U
• v času, ko se takšno stikalo nahaja med sponkama,
 P
 napetost P ni določena, pri "plavajoči" vhodni nape-
 (b)
 tosti pa digitalni gradniki delujejo nezanesljivo
• nedoločenost lahko odpravimo tako, da uporabimo +U
 stikalo z le eno sponko (t.j. enopolno stikalo), vejo z
 uporom pa prestavimo za stikalo (c); tako dobi upor
 pri razklenjenem stikalu vlogo "dvigovalca" nivoja
 P
 napetosti P (angl. pull-up resistor)
 +U
 (c)
• za diskretizacijo izhodnih napetostnih
 nivojev dodamo na izhod stikala še
 negator za negativno izhodno logiko,
 P 1 1
 ali dva negatorja za pozitivno (d) PD
 (d)
## p37
Sekvenčna vezja
Stabilizatorji preklopnikov
 +U
 P 1 1
 PD
• tudi delovanje takšnega preklopnika pa ni brezhibno, saj lahko zaradi
 prožnosti stikala ob preklopu pride do kratkotrajnih vibracij, v času
 katerih (~5-30 ms) se stik večkrat prekine in spet vzpostavi:
 začetek preklopa stik
 +U
 P
 0
 odboj
 +U
 PD
 0
## p38
Sekvenčna vezja
Stabilizatorji preklopnikov
• ker so zakasnitve v digitalnih gradnikih znatno krajše od časa vibrira-
 nja preklopnika, se ti gradniki odzovejo na vsak stik in odboj posebej
• to odpravimo s stabilizatorjem preklopnika (angl. switch
 debouncer oz. debounce circuit), ki ga zgradimo z zapahom SR
 +U 1) ko je stikalo v zgornji legi, je A=0 in B=+U,
 zato je S=0 in R=1, t.j. S=1 in R=0, zato
 se na izhodu vzdržuje stanje Q=PD=1
 A
 2) ko se stikalo giblje navzdol in zgornja sponka
 SQ PD
 B izgubi stik z ozemljitvijo, postane A=+U in
 RQ
 s tem S=1, t.j. S=0; ker je R=0, se na
 izhodu ohranja stanje Q=PD=1
 3) ko se stikalo dotakne spodnje lege, postane
 +U
 B=0 in s tem R=0, t.j. R=1, zato Q=PD=0
4) če se stikalo odbije, spodnja sponka začasno izgubi stik z ozemljitvijo,
 zato postane B=+U in R=0, a ker je S=0, se ohranja Q=PD=0
## p39
Sekvenčna vezja
Stabilizatorji preklopnikov
• ker so zakasnitve v digitalnih gradnikih znatno krajše od časa vibrira-
 nja preklopnika, se ti gradniki odzovejo na vsak stik in odboj posebej
• to odpravimo s stabilizatorjem preklopnika (angl. switch
 debouncer oz. debounce circuit), ki ga zgradimo z zapahom SR
 +U 5) če korake (1)-(4) ponovimo še za preklop
 stikala iz spodnje lege v zgornjo, ugotovimo,
 da se tudi v tem primeru že ob prvem dotiku
 A
 stikala z zgornjo sponko vzpostavi stanje
 S Q PD
 Q=PD=1, ki se ohrani tudi ob odbojih stikala
 B
 R Q
 6) celotna analiza (1)-(5) seveda velja le, če
 odboji niso nikoli tako izraziti, da bi se
 stikalo dotaknilo nasprotne sponke; to
 +U zagotovimo z ustreznim dimenzioniranjem
 stikala, prožnostjo vzmeti v njem ipd.
## p40
Sekvenčna vezja
Registri
• register (angl. register) je skupi-
 D0 D Q Q0 D0 D Q Q0
 na dveh ali več spominskih celic D
 C Q C Q
• iz n celic dobimo n-bitni register;
 vanj najpogosteje zapišemo en
 D1 D Q Q1 D1 D Q Q1
 n-bitni podatek, lahko pa tudi n
 neodvisnih 1-bitnih podatkov C Q C Q
• ločimo registre z dinamičnim
 D2 D Q Q2 D2 D Q Q2
 proženjem (iz flip-flopov D, zato
 imenovani tudi n-bitni flip-flopi D)
 C Q C Q
 in reg. s statičnim proženjem
 (iz zapahov D, n-bitni zapahi D)
 D3 D Q Q3 D3 D Q Q3
• prek vhoda C sinhroniziramo zapis
 C Q C Q
 podatkov v vse celice (bite) registra
 C C
 4-bitni flip-flop D 4-bitni zapah D
## p41
Sekvenčna vezja
Registri
4-bitni flip-flop D s proženjem ob
poz. fronti 74HC175N (Motorola);
MR: izbris vseh Q (master reset)
CP: proženje (control/clock pulse)
 8-bitni flip-flop D 74HC273N in 8-bitni zapah D
 74HC373N (oba Philips); zapis v celice zapaha
 je mogoč pri LE=1 (latch enable), branje izho-
 dov pa pri OE=0 (output enable, neg. logika)
## p42
Sekvenčna vezja
Števci
 D Q Q0 T Q Q0
• n-bitni števec (angl. counter) je C C Q C C Q
 skupina n spominskih celic, katerih
 množica stanj {Q0,Q1,...,Qn–1} pred-
 stavlja n-bitno število, ki se ob D Q Q1 T Q Q1
 vsakem proženju poveča za 1
 C Q C Q
• n-bitni serijski števec (angl. ripple
 counter) zgradimo iz n flip-flopov
 D ali T s proženjem ob negativni D Q T Q
 Q2 Q2
 fronti, v katerih izhode Q kaskadno
 C Q C Q
 povežemo s prožilnimi vhodi C
• izvedba s flip-flopi D prišteje 1 ob
 vsaki neg. fronti C, izvedba s flip-
 D Q Q3 T Q Q3
 flopi T pa le, če je ob neg. fronti C
 C Q C Q
 E=1 (angl. enable = aktivirati) E
 4-bitni ser.št. s f.-f.D 4-bitni ser.št. s f.-f.T
## p43
Sekvenčna vezja
Števci
 D Q Q0 T Q Q0
 C C Q C C Q
• če izhod Q3 enega 4-bitnega serij-
 skega števca povežemo z vhodom
 C drugega takšnega števca, dobi-
 mo 8-bitni serijski števec; iz treh D Q T Q
 Q1 Q1
 4-bitnih dobimo tako 12-bitnega,
 C Q C Q
 iz štirih 16-bitnega itd.
• serijski števci so preprosti, a podob-
 bno kot serijski seštevalniki, ki smo
 D Q Q2 T Q Q2
 jih opisali med kombinacijskimi vez-
 C Q C Q
 ji, so počasni, saj Q0 vpliva na Q1
 šele po eni zakasnitvi flip-flopa, na
 Q2 po še eni zakasnitvi itd.
• serijski števci so asinhronski; D Q T Q
 Q3 Q3
 čeprav ima v števcu vsak flip-flop
 C Q C Q
 svoj vhod C, proženje teh vhodov E
 ne poteka sinhrono, t.j. sočasno
 4-bitni ser.št. s f.-f.D 4-bitni ser.št. s f.-f.T
## p44
Sekvenčna vezja
Števci in diagrami stanj
• eno od orodij za analizo delovanja sekvenčnih vezij je t.i. diagram
 stanj oz. diagram prehajanja stanj (angl. state diagram), ki
 podaja vsa stanja vezja in vse prehode med njimi
• ker si pri števcih stanja vselej sledijo v enakem vrstnem redu, vsi
 prehodi pa se zgodijo ob enakem pogoju, so diagrami stanj števcev
 preprosti; diagram stanj 4-bitnega serijskega števca je takšen:
 E=1 E=1 E=1 E=1 E=1 E=1 E=1
 0000 0001 0010 0011 0100 0101 0110 0111
 E=1
E=1
 E=1 E=1 E=1 E=1 E=1 E=1 E=1
 1111 1110 1101 1100 1011 1010 1001 1000
• če so za posamezen prehod poleg proženja potrebni dodatni pogoji,
 jih dopišemo k puščici; pri ser. števcu s flip-flopi D teh ni, saj šteje
 ob vsakem proženju, pri ser. števcu s flip-flopi T pa je pogoj E=1
## p45
Sekvenčna vezja
Števci
 1 T Q
 Q0
• sinhronski števec (angl. synchronous C C Q
 counter) zgradimo iz flip-flopov T s pro-
 ženjem ob pozitivni fronti, njihove vhode
 C pa povežemo na skupni signal C T Q
 Q1
• ker pri štetju negacija posameznega bita
 C Q
 nastopi le, če imajo vsi nižje ležeči biti
 vrednost 1, izhode Q vežemo kaskadno
 &
 na vhode T celic, ki vsebujejo višje ležeče
 T Q Q2
 bite; izhod Q0 vežemo neposredno, vse
 C Q
 ostale pa prek vrat AND
 &
 T Q Q3
 C Q
 4-bitni sinhronski števec
## p46
Sekvenčna vezja
Števci
 1 T Q
 Q0
• proženje flip-flopov in s tem spreminjanje C C Q
 stanj Q je sočasno, zato je tak števec sin-
 hronski, a spremembe na vratih AND
 potujejo kaskadno; če naslednje proženje T Q
 Q1
 nastopi prehitro, vrednosti na vhodih T, do
 C Q
 katerih se te spremembe še niso razširile,
 lahko še niso pravilne in pride do napake
 &
• za pravilno delovanje takšnega števca
 T Q Q2
 mora biti na vhodu T zgornjega flip-flopa
 C Q
 enica, tak števec pa (podobno kot serijski
 števec, izveden s flip-flopi D) tudi ne
 omogoča deaktivacije štetja (ni vhoda E) &
 T Q Q3
 C Q
 4-bitni sinhronski števec
## p47
Sekvenčna vezja
Števci
 E T Q
 Q0
• deaktivacijo omogočimo tako, da tudi C C Q
 kaskadno vezavo Q0 izvedemo skozi vrata
 AND, na vhod zgornjega flip-flopa T in
 &
 hkrati na drugi vhod dodanih vrat AND pa T Q
 Q1
 privedemo signal E
 C Q
• tako dobimo sinhronski števec z akti-
 vacijo (angl. synchronous counter with
 &
 enable), ki šteje le pri E=1
 T Q Q2
• spremembe se skozi vrata AND tudi tu
 C Q
 širijo kaskadno, zato prekratek zamik
 med zaporednimi proženji (oz. previsoka
 &
 frekvenca ure pri periodičnem proženju)
 T Q Q3
 privede do napak pri štetju
 C Q
 4-bitni sinhr. števec z aktivacijo
## p48
Sekvenčna vezja
Števci
 E T Q
 Q0
• za povsem paralelno delovanje števca C C Q
 se moramo izogniti kaskadnemu širjen-
 ju podatkov o vrednostih nižje ležečih
 &
 bitov, zato v vsak flip-flop dovedemo T Q
 Q1
 podatke o vseh nižje ležečih bitih
 C Q
• za to potrebujemo vrata AND z ustreznim
 številom vhodov: zgornja so tudi tukaj
 &
 2-vhodna (E in Q0), sledijo 3-vhodna
 T Q Q2
 (E, Q0, Q1), nato 4-vhodna itd.
 C Q
• tako dobimo sinhronski paralelni šte-
 vec z aktivacijo (angl. synchronous
 &
 parallel counter with enable), ki je
 T Q Q3
 najhitrejša, a hkrati tudi najobsežnejša
 izvedba digitalnega števca C Q
 4-bitni sinhr. par. števec z aktivacijo
## p49
Sekvenčna vezja
Števci
4-bitna sinhronska paralelna števca: 74HCT161 4-bitni sinhronski paralelni števec
z binarnim štetjem (0-1-2-3-4-5-6-7-8-9-10-11 s štetjem navzgor in navzdol DM-
-12-13-14-15-0) in 74HCT160 z BCD štetjem (0 74LS169 (Natl. Semiconductor);
-1-2-3-4-5-6-7-8-9-0) (oba Philips); U/D=1: štetje navzgor (0-1-2-...)
CEP: aktivacija štetja (count enable parallel) U/D=0: navzdol (0-15-14-13-...)
PE: asinhronska prednastavitev števca z vhodov
D0-D3 (parallel enable, pri PE=0 prednastavitev)
## p50
Sekvenčna vezja
Pomikalni registri
• pomikalni register (angl. shift
 SI D Q SI D Q Q1
 register) je register, zgrajen tako,
 C C Q C C Q
 da se podatki v njem ob vsakem
 proženju pomaknejo za en bit
 D Q D Q Q2
• serijski pomikalni register
 (angl. serial-in, serial-out shift C Q C Q
 register, SISO shift register)
 in serijsko-paralelni pomikalni
 D Q D Q Q3
 register (angl. serial-in, para-
 C Q C Q
 llel-out shift register, SIPO
 shift register) zgradimo iz kas-
 D Q SO D Q Q4
 kade flip-flopov D
 C Q C Q
 4-bitni pomikalni 4-bitni pomikalni
 register SISO register SIPO
## p51
Sekvenčna vezja
Pomikalni registri
• v pomikalnem registru SISO je
 SI D Q SI D Q Q1
 navzven dosegljiv le en izhod,
 C C Q C C Q
 uporaben pa je za zakasnitev
 signala; če na C dovedemo peri-
 odično proženje, izhod n-bitnega D Q D Q Q2
 registra zaostaja za vhodom za
 C Q C Q
 n pulzov ure
• v pomikalnem registru SIPO so
 D Q D Q Q3
 navzven dosegljivi izhodi iz vseh
 C Q C Q
 flip-flopov, uporabljamo pa jih
 predvsem pri pretvorbah podatkov
 D Q SO D Q Q4
 iz serijske v paralelno obliko
 C Q C Q
 4-bitni pomikalni 4-bitni pomikalni
 register SISO register SIPO
## p52
Sekvenčna vezja
Pomikalni registri in krožni števci
• s pomikalnim registrom lahko zgradimo tudi
 SI D Q Q1
 krožni števec (angl. ring counter), katerega
 C C Q
 stanje tvorijo ničle in ena enica, ki se ob vsakem
 proženju pomakne za eno mesto oz. en bit;
 D Q Q2
• diagram stanj 4-bitnega krožnega števca torej
 izgleda takole: C Q
 0001 0010
 D Q Q3
 C Q
 1000 0100
 D Q Q4
• izvedemo ga s 4-bitnim registrom SIPO, v kate-
 C Q
 rega ob prvih štirih proženjih zapišemo zaporedje
 4-bitni pomikalni
 {1,0,0,0}, nato pa SI povežemo z izhodom Q4
 register SIPO
## p53
Sekvenčna vezja
Pomikalni registri in krožni števci
 4-bitni dvosmerni pomikalni register
 74HCT194 (Philips);
 S0=0,S1=0:pomikanje deaktivirano
 S0=0,S1=1:pomikanje v levo
 (branje podatka iz DSL)
 S0=1,S1=0:pomikanje v desno
 (branje podatka iz DSR)
 S0=1,S1=1:paralelni zapis vhodov D0-D3
## p54
Sekvenčna vezja
Analiza in sinteza sekvenčnih vezij
• analiza sekvenčnega vezja je postopek, s katerim pridemo do
 razumevanja vezja (t.j. iz zgradbe vezja dobimo opis delovanja),
 sinteza pa postopek, s katerim načrtujemo vezje, ki bo izvajalo
 zastavljene naloge (t.j. iz opisa delovanja dobimo zgradbo vezja)
• oba postopka sta najpreprostejša v primeru sinhronskih sekven-
 čnih vezij s periodičnim dinamičnim proženjem
• takšnim vezjem bomo odslej rekli sekvenčna vezja z uro (angl.
 clocked sequential circuits); besedi "sinhronska" in "dinamično"
 bomo opustili, saj je praviloma ura namenjena sinhronizaciji, pro-
 ženje s pulzi ure pa je dinamično (t.j. celice v teh vezjih so flip-flopi)
• v shematskih prikazih teh vezij bomo signal, ki dovaja pulze ure,
 označili s "CLK", v simbolih flip-flopov D, T in JK v vezjih pa bomo
 obdržali splošnejši "C" (control/clock/count/...), saj so sami flip-flopi
 enaki ne glede na to, ali je proženje periodično ali aperiodično
## p55
Sekvenčna vezja
Analiza sekvenčnih vezij
• pri analizi delovanja sekvenčnega vezja so nam v pomoč tabele,
 enačbe in diagrami, ki opisujejo delovanje vezja na nivoju
 posameznih flip-flopov:
 - vzbujalna tabela flip-flopa, ki smo jo že spoznali pri obravnavi
 posameznih flip-flopov
 - karakteristična tabela flip-flopa,
 - karakteristična enačba flip-flopa in
 - karakteristični diagram flip-flopa
• ... ter na nivoju vezja kot celote:
 - vzbujalne enačbe sekvenčnega vezja,
 - enačbe stanj in izhodov sekvenčnega vezja,
 - tabela stanj in izhodov sekvenčnega vezja in
 - diagram stanj sekvenčnega vezja, preprosta primera katerega
 smo spoznali pri opisu delovanja navadnega in krožnega števca
## p56
Sekvenčna vezja
Karakteristična tabela, enačba in diagram flip-flopa D
• karakteristična tabela flip-flopa podaja njegovo naslednje stanje
 (Q*) kot funkcijo vhodov (D / T / J in K) in trenutnega stanja (Q);
 dobimo jo s predelavo iz vzbujalne tabele, v kateri prestavimo
 stolpce tako, da si sledijo vhodi, trenutno stanje in naslednje stanje
• karakteristično enačbo flip-flopa dobimo, če iz karakteristične
 tabele flip-flopa (tako kot iz pravilnostne tabele preklopne funkcije)
 zapišemo vsoto mintermov in rezultat poenostavimo
• karakteristični diagram podaja pravila prehajanja stanj še grafično
 Q Q* D D Q Q* Q* = DQ + DQ = D
 0 0 0 0 0 0 karakteristična enačba
 D Q
 0 1 1 0 1 0
 D=1
 C Q D=1
 1 0 0 1 0 1
 Q=0 Q=1
 1 1 1 1 1 1 D=0
 D=0
 flip-flop D vzbuj. tabela karakt. tabela karakteristični diagram
## p57
Sekvenčna vezja
Karakteristična tabela, enačba in diagram flip-flopa T
 Q Q* T TQ Q* Q* = TQ + TQ = T + Q
 0 0 0 0 0 0 karakteristična enačba
 T Q
 0 1 1 0 1 1
 T=0
 C Q T=1
 1 0 1 1 0 1
 Q=0 Q=1
 1 1 0 1 1 0 T=1
 T=0
flip-flop T vzbuj. tabela karakt. tabela karakteristični diagram
## p58
Sekvenčna vezja
Karakteristična tabela, enačba in diagram flip-flopa JK
 Q Q* J K J K Q Q* Q* = JQ + KQ
 0
 0 0 0 1 0 0 0 0 karakteristična enačba
 J Q
 0
 0 1 1 1 0 0 1 1
 C
 0
 K Q 0
 1 0 1 1 0 1 0 0
 JK=11
 0
 0
 JK= 10
 1 1 1 0 0 1 1 0
 Q=0 Q=1
 1 0 0 1
flip-flop JK vzbuj. tabela
 0
 JK=01
 1 0 1 1 0
 JK= 11
 1 1 0 1
 karakteristični diagram
 1 1 1 0
 karakt. tabela
## p59
Sekvenčna vezja
Mealyjeva in Mooreova vezja
•po principu delovanja delimo sekvenčna vezja z uro na:
 - Mealyjeva vezja, v katerih so tako naslednje stanje kot izhodi
 funkcije vhodov in trenutnega stanja,
 - Mooreova vezja, v katerih je naslednje stanje funkcija vhodov in
 trenutnega stanja, izhodi pa so funkcije zgolj trenutnega stanja
•tako Mealyjeva kot Mooreova vezja tvorijo trije deli:
 - vhodna kombinacijska struktura, v katero vstopajo vhodi in
 (prek povratne zveze) stanje vezja ter določa naslednje stanje
 - sekvenčna struktura iz flip-flopov, v kateri je zapisano trenutno
 stanje vezja, vsi flip-flopi pa so proženi z istim signalom (CLK),
 - izhodna kombinacijska struktura, v katero vstopajo vhodi in
 stanje (pri Mealyjevih vezjih) oziroma le stanje (pri Mooreovih)
 ter določa izhode
## p60
Sekvenčna vezja
 Mealyjeva in Mooreova vezja
 vhodna
 sekvenčna izhodna
 kombinacijska vzbujanje izhodi
vhodi struktura kombinacijska
 struktura
 struktura
 zapisuje in hrani stanje
 določa naslednje
 stanje določa izhode
 stanje
 ura
 Mealyjevo vezje
vhodi
 vhodna
 sekvenčna izhodna
 kombinacijska vzbujanje stanje izhodi
 struktura kombinacijska
 struktura
 struktura
 zapisuje in hrani
 določa naslednje
 stanje določa izhode
 stanje
 ura
 Mooreovo vezje
## p61
Sekvenčna vezja
Mealyjeva in Mooreova vezja
•v sekvenčnih vezjih z več izhodi so lahko ti tudi različnih tipov:
 nekateri Mealyjevi, drugi Mooreovi
•v Mooreovih vezjih so izhodi sinhronski, t.j. spreminjajo se samo ob
 proženjih, ko se spreminjajo tudi stanja v sekvenčni strukturi vezja
•v Mealyjevih vezjih pa so izhodi asinhronski, saj sprememba vhodov
 vpliva na izhode tudi mimo sekvenčne strukture, zato se lahko
 izhodi spremenijo tudi med dvema proženjema (lahko tudi večkrat);
•ker v Mealyjevih vezjih vhodi vplivajo na izhode po dveh poteh z
 različnima zakasnitvama, lahko začasno pride tudi do nepravilne
 vrednosti izhodov, ki traja do trenutka, ko se sprememba vhodov
 odrazi tudi na izhodu sekvenčne strukture
•ti težavi Mealyjevih vezij odpravimo tako, da spreminjanje vhodov
 omejimo na le eno spremembo na en pulz ure, izhode pa vzorčimo
 le enkrat na pulz; oboje lahko izvedemo s spominskimi celicami
## p62
vhod
Sekvenčna vezja
 & vzbujanjestanje
Primer analize vezja z uro
 x
 ≥1
 D0
 D Q
 Q0
• oglejmo si postopek analize
 &
 sekvenčnega vezja z uro na C Q Q0
 primeru vezja na desni
• vezje ima en vhod (x), dve
 D1
 spremenljivki stanja (Q0
 &
 in Q1, t.j. 4 možna stanja: D Q
 Q1
 Q0Q1= 00,01,10,11) in en
 C Q
 izhod (y)
 CLK
• sekvenčno strukturo tvorita
 dva flip-flopa D s proženjem ≥1
 ob poz. fronti, strukturo pa izhod
 ob vsakem proženju vzbu-
 &
 jamo skozi vhoda D0 in D1
 y
 1
## p63
Sekvenčna vezja
 &
 sekvenčna
Primer analize vezja z uro
 struktura
 x
 ≥1
 D Q
 Q0
• vezje je Mealyjevo, saj vhod
 &
 vpliva na izhodno kombina- C Q Q0
 cijsko strukturo v vezju tudi
 neposredno, ne le skozi
 stanje sekvenčne strukture
 &
 D Q
 Q1
 C Q
 vh. komb.
 struktura
 CLK
 izh. komb.
 ≥1
 struktura
 &
 y
 1
## p64
Sekvenčna vezja
 & vzbujanje
Vzbujalne enačbe
 x
 ≥1
 D0
 D Q
 Q0
• vzbujalne enačbe sekven-
 &
 čnega vezja podajajo vhode C Q Q0
 v posamezne flip-flope kot
 funkcije trenutnih stanj teh
 flip-flopov in vhodov vezja:
 D1
 &
 D Q
 Q1
 D0 = Q0x + Q1x = (Q0+Q1)x
 C Q
 D1 = Q0x
 CLK
 ≥1
 &
 y
 1
## p65
Sekvenčna vezja
 & stanje
Enačbe stanj in izhodov
 x
 ≥1
 D Q
 Q0
• enačbe stanj dobimo z
 &
 vstavitvijo vzbujalnih enačb C Q Q0
 vezja v karakteristične
 enačbe ustreznih flip-flopov,
 enačbe izhodov pa
 &
 razberemo iz zgradbe vezja:
 D Q
 Q1
 Q0 C Q
 * = D0 = (Q0+Q1)x
 CLK
 Q1* = D1 = Q0x
 ≥1
 y = (Q0+Q1)x
 izhod
 &
 y
 1
## p66
Sekvenčna vezja
 &
Tabela stanj in izhodov
 x
 ≥1
 D Q
 Q0
• tabelo stanj in izhodov
 &
 dobimo tako, da zapišemo C Q Q0
 vse kombinacije trenutega
 stanja in vhodov, nato pa iz
 enačb stanj in izhodov dolo-
 čimo naslednje stanje in
 &
 izhode za vsako kombinacijo: D Q
 Q1
 *
 x y C Q
 Q0 Q1 Q0* Q1
Q0*=(Q0+Q1)x
 0 0 0 0 0 0 CLK
 0 0 1 0 1 0
Q1*=Q0x
 ≥1
 0 1 0 0 0 1
y=(Q0+Q1)x
 0 1 1 1 1 0
 1 0 0 0 0 1
 &
 1 0 1 1 0 0
 y
 1 1 0 0 0 1 1
 1 1 1 1 0 0
## p67
Sekvenčna vezja
 &
Diagram stanj
 x
 ≥1
 D Q
 Q0
• diagram stanj dobimo iz ta-
 &
 bele st. in izh.: za vsako stanje C Q Q0
 narišemo krog in vanj vpišemo
 vrednosti Q0Q1...Qn, za vsak
 prehod pa puščico ter ob njej
 vhod, ki povzroči ta prehod, in
 &
 izhod, ki nastopi ob prehodu D Q
 Q1
 *
 x y C Q
Q0 Q1 Q0* Q1
0 0 0 0 0 0 CLK
0 0 1 0 1 0
 ≥1
0 1 0 0 0 1 00
0 1 1 1 1 0
1 0 0 0 0 1
 &
1 0 1 1 0 0
 y
1 1 0 0 0 1 1
1 1 1 1 0 0
## p68
Sekvenčna vezja
 &
Diagram stanj
 x
 ≥1
 D Q
 Q0
• diagram stanj dobimo iz ta-
 &
 bele st. in izh.: za vsako stanje C Q Q0
 narišemo krog in vanj vpišemo
 vrednosti Q0Q1...Qn, za vsak
 prehod pa puščico ter ob njej
 vhod, ki povzroči ta prehod, in
 &
 izhod, ki nastopi ob prehodu D Q
 Q1
 *
 x y 0/0 C Q
Q0 Q1 Q0* Q1
0 0 0 0 0 0 CLK
0 0 1 0 1 0
 ≥1
0 1 0 0 0 1 00
0 1 1 1 1 0
1 0 0 0 0 1 1/0
 &
1 0 1 1 0 0
 y
1 1 0 0 0 1 1
 01
1 1 1 1 0 0
## p69
Sekvenčna vezja
 &
Diagram stanj
 x
 ≥1
 D Q
 Q0
• diagram stanj dobimo iz ta-
 &
 bele st. in izh.: za vsako stanje C Q Q0
 narišemo krog in vanj vpišemo
 vrednosti Q0Q1...Qn, za vsak
 prehod pa puščico ter ob njej
 vhod, ki povzroči ta prehod, in
 &
 izhod, ki nastopi ob prehodu D Q
 Q1
 *
 x y 0/0 C Q
Q0 Q1 Q0* Q1
0 0 0 0 0 0 CLK
0 0 1 0 1 0
 ≥1
0 1 0 0 0 1 00
0 1 1 1 1 0
1 0 0 0 0 1
 1/0 0/1
 &
1 0 1 1 0 0
 y
1 1 0 0 0 1 1
 01 11
 1/0
1 1 1 1 0 0
## p70
Sekvenčna vezja
 &
Diagram stanj
 x
 ≥1
 D Q
 Q0
• diagram stanj dobimo iz ta-
 &
 bele st. in izh.: za vsako stanje C Q Q0
 narišemo krog in vanj vpišemo
 vrednosti Q0Q1...Qn, za vsak
 prehod pa puščico ter ob njej
 vhod, ki povzroči ta prehod, in
 &
 izhod, ki nastopi ob prehodu D Q
 Q1
 *
 x y 0/0 C Q
Q0 Q1 Q0* Q1
0 0 0 0 0 0 CLK
0 0 1 0 1 0
 ≥1
0 1 0 0 0 1 00 10
0 1 1 1 1 0
 0/1
1 0 0 0 0 1 1/0
 0/1 1/0
 &
1 0 1 1 0 0
 y
1 1 0 0 0 1 1
 01 11
 1/0
1 1 1 1 0 0
## p71
Sekvenčna vezja
 &
Diagram stanj
 x
 ≥1
 D Q
 Q0
• diagram stanj dobimo iz ta-
 &
 bele st. in izh.: za vsako stanje C Q Q0
 narišemo krog in vanj vpišemo
 vrednosti Q0Q1...Qn, za vsak
 prehod pa puščico ter ob njej
 vhod, ki povzroči ta prehod, in
 &
 izhod, ki nastopi ob prehodu D Q
 Q1
 *
 x y 0/0 1/0 C Q
Q0 Q1 Q0* Q1
0 0 0 0 0 0 CLK
0 0 1 0 1 0
 0/1
 ≥1
0 1 0 0 0 1 00 10
0 1 1 1 1 0
 0/1
1 0 0 0 0 1 1/0
 0/1 1/0
 &
1 0 1 1 0 0
 y
1 1 0 0 0 1 1
 01 11
 1/0
1 1 1 1 0 0
## p72
Sekvenčna vezja
 &
Poimenovanje stanj
 x
 ≥1
 D Q
 Q0
• stanja lahko tudi poimenujemo:
 &
 C Q Q0
 Q0Q1=00=S0, Q0Q1=01=S1, ...
 ter temu prilagodimo tabelo
 stanj in izhodov ter diagram
 stanj
 &
 D Q
 Q1
 *
 x y x=0 x=1 C Q
Q0 Q1 Q0* Q1
0 0 0 0 0 0 S S* y S* y
 CLK
0 0 1 0 1 0
 0 S1 0
 S0 S0
 ≥1
0 1 0 0 0 1
 1 S3 0
 S1 S0
0 1 1 1 1 0
 1 S2 0
 S2 S0
1 0 0 0 0 1
 1 S2 0
 S3 S0 &
1 0 1 1 0 0
 y
1 1 0 0 0 1 1
1 1 1 1 0 0
## p73
Sekvenčna vezja
 &
Poimenovanje stanj
 x
 ≥1
 D Q
 Q0
• stanja lahko tudi poimenujemo:
 &
 C Q Q0
 Q0Q1=00=S0, Q0Q1=01=S1, ...
 ter temu prilagodimo tabelo
 stanj in izhodov ter diagram
 stanj
 &
 D Q
 Q1
 x=0 x=1 0/0 1/0 C Q
S S* y S* y
 CLK
 0 S10
S0 S0 0/1
 ≥1
 S0 S2
 1 S30
S1 S0
 1 S20
S2 S0
 0/1
 1/0
 0/1 1/0
 1 S20
S3 S0 &
 y
 1
 S1 S3
 1/0
## p74
Sekvenčna vezja
 &
Besedni opis delovanja vezja
 x
 ≥1
 D Q
 Q0
• iz diagrama stanj je najlažje
 &
 razumeti tudi delovanje vezja: C Q Q0
• če izhajamo iz S0, pri x=0 vezje
 ostaja v S0 z y=0; pri x=1 se
 sproži prehajanje med stanji, še
 &
 vedno pa velja y=0
 D Q
 Q1
• ob spremembi x
 0/0 1/0 C Q
 z 1 na 0 dobi
 y vrednost 1, CLK
 vezje pa se 0/1
 ≥1
 S0 S2
 vrne v S0
• vezje je torej 0/1
 1/0
 0/1 1/0
 detektor &
 y
 (vhodnega) 1
 S1 S3
 1/0
 zaporedja "10"
## p75
Sekvenčna vezja
Poimenovanje stanj in kodirna tabela
• za boljše razumevanje delovanja vezja so lahko poimenovanja stanj
 tudi opisna – npr. pri vezjih, ki upravljajo delovanje semaforjev na
 križišču: RD(eča), RU(mena), ZE(lena)
• če stanja poimenujemo opisno, diagram stanj več ne vsebuje podat-
 kov o binarnih vrednostih spremenljivk stanja, zato moramo za
 popoln opis delovanja vezja priložiti še kodirno tabelo, ki podaja
 dogovor o kodiranju stanj:
 S
 Q0 Q1 Q2
 RD- RD- RD- RD-
 RD-RD1 0 0 0
 RD1 RU1 ZE RU2
 RD-RU1 0 0 1
 RD-ZE 0 1 0
 RD-RU2 0 1 1
 RD-RD2 1 0 0 RU- ZE- RU- RD-
 RU-RD1 1 0 1 RD2 RD RD1 RD2
 ZE-RD 1 1 0
 RU-RD2 1 1 1
## p76
Sekvenčna vezja
Diagrami stanj Mealyjevih in Mooreovih vezij
• tako v Mealyjevih kot v Mooreovih vezjih vhodi vplivajo na sekvenčno
 strukturo in s tem na stanje vezja; vsak prehod med stanjema je tako
 odvisen od vhodov, zato v diagramu stanj vrednosti vhodov pišemo
 ob ustrezni puščici
• v Mealyjevih vezjih so izhodi odvisni tako od stanja kot neposredno
 od vhodov, zato v diagramu
 1/0 1/1 1 1
 stanj vrednosti izhodov pišemo
 ob puščici, ki podaja prehod iz
 0/1 0
 ustreznega stanja ob ustrezni
 S0 S1 S0/0 S1/1
 vrednosti vhodov
 1/1 1
• v Mooreovih vezjih pa so
 0/0 0/0 0 0
 izhodi odvisni samo od stanja,
 S2 S2/0
 zato v diagramu stanj njihove
 vrednosti navajamo kar ob
 diagram stanj diagram stanj
 ustreznih stanjih
 Mealyjevega vezja Mooreovega vezja
## p77
Sekvenčna vezja
Analiza in sinteza sekvenčnih vezij
•postopek analize sekvenčnega vezja z uro, ki smo ga spoznali na pri-
 meru detektorja zaporedja "10", je sestavljen iz naslednjih korakov:
 1) določimo vzbujalne enačbe flip-flopov
 2) določimo enačbe stanj in izhodov
 3) zapišemo tabelo stanj in izhodov (stanja lahko tudi poimenujemo)
 4) narišemo diagram stanj (pri opisnih imenih dodamo kodirno tabelo)
 5) podamo besedni opis delovanja vezja
•pri sintezi vezja sledimo tem korakom približno v nasprotnem redu:
 1) podamo besedni opis delovanja vezja
 2) narišemo diagram stanj (število stanj lahko nato še minimiziramo)
 3) zapišemo kodirno tabelo in tabelo stanj
 4) določimo enačbe stanj in izhodov ter jih minimiziramo
 5) izberemo vrsto flip-flopov in določimo vzbujalne enačbe
 6) narišemo simbolno shemo vezja
## p78
Sekvenčna vezja
Primer sinteze vezja z uro
• tudi postopek sinteze sekvenčnega vezja z uro si oglejmo na primeru
 vezja, ki deluje kot detektor zaporedja
• besedni opis delovanja: sekvenčno vezje naj bo Mooreovo, deluje
 pa naj kot detektor vhodnega zaporedja x="111"; ob takem zapo-
 redju naj se na izhodu pojavi y=1, sicer pa naj bo na izhodu y=0
• diagram stanj:
 - v izhodiščnem stanju S0 bo y=0 0
 1
 - pri x=0 bo vezje ostalo v S0
 S0/0 S1/0
 0
 - pri x=1 bo prešlo v S1 (detekcija "1"),
 kjer bo še vedno y=0
 1
 - pri x=0 se bo vezje iz S1 vrnilo v S0,
 pri x=1 pa bo prešlo v S2 S2/0
 (detekcija "11"), še vedno z y=0
## p79
Sekvenčna vezja
Primer sinteze vezja z uro
• tudi postopek sinteze sekvenčnega vezja z uro si oglejmo na primeru
 vezja, ki deluje kot detektor zaporedja
• besedni opis delovanja: sekvenčno vezje naj bo Mooreovo, deluje
 pa naj kot detektor vhodnega zaporedja x="111"; ob takem zapo-
 redju naj se na izhodu pojavi y=1, sicer pa naj bo na izhodu y=0
• diagram stanj:
 ... (nadaljevanje)
 0
 1
 - pri x=0 se bo vezje iz S2 vrnilo v S0,
 S0/0 S1/0
 0
 pri x=1 pa prešlo v S3 (detekcija "111"),
 kjer bo y=1, saj je prišlo do detekcije "111"
 0
 1
 0
 - pri x=0 se bo vezje tudi iz S3 vrnilo v S0,
 pri x=1 pa bo ostalo v S3, saj tudi zapo-
 S3/1 S2/0
 1
 redja štirih in več enic vsebujejo "111"
 1
## p80
Sekvenčna vezja
Primer sinteze vezja z uro
• za štiri različna stanja, S0-S3, bomo potrebovali dve spremenljivki
 stanja; kot običajno ju poimenujmo Q0 in Q1, izberimo pa tudi
 običajni način kodiranja, ki ga podaja spodnja kodirna tabela
• tabelo stanj in izhodov dobimo iz diagrama stanj: iz vsakega od
 osmih prehodov med stanji razberemo ustrezne vrednosti Q0*, Q1* in y
 *
 xQ0* Q1 y
0 Q0 Q1
 1
 0 0 0 0 0 0
 S
 S0/0 S1/0 Q0 Q1 0 0 1 0 1 0
 0
 0 0 0 1 0 0 0 0
 S0
 0
 1 0 1 1 1 0 0
 0 0 1
 S1
 1 0 0 0 0 0
 S2 1 0
 1 0 1 1 1 0
 S3/1 S2/0
 S3 1 1
 1
 1 1 0 0 0 1
 1 1 1 1 1 1 1
## p81
Sekvenčna vezja
Primer sinteze vezja z uro
• enačbe stanj in izhodov zapišemo iz tabele stanj in izhodov kot
 vsote mintermov, ki jih nato minimiziramo (pri obsežnejših izrazih si
 pomagamo s K-diagramom in/ali drugimi postopki poenostavljanja)
• za Q0 in Q1 potrebujemo dve spominski celici; če izberemo flip-flopa D,
 velja Q* = D, zato sta vzbujalni enačbi kar enaki enačbama stanj
 *
 x y
Q0 Q1 Q0* Q1
 Q0* = Q0Q1x + Q0Q1x + Q0Q1x = (Q0+Q1)x
0 0 0 0 0 0
 Q1* = Q0Q1x + Q0Q1x + Q0Q1x = (Q0+Q1)x
0 0 1 0 1 0
0 1 0 0 0 0
 y = Q0Q1x + Q0Q1x = Q0Q1
0 1 1 1 0 0
1 0 0 0 0 0 D0 = (Q0+Q1)x
1 0 1 1 1 0
 D1 = (Q0+Q1)x
1 1 0 0 0 1
1 1 1 1 1 1
## p82
Sekvenčna vezja
 ≥1
Primer sinteze vezja z uro
 &
• iz vzbujalnih enačb obeh
 D Q Q0
 x
 flip-flopov in enačbe
 C Q
 izhoda sledi še zgradba
 vezja, ki jo podaja
 simbolna shema na desni
 &
 D Q
y = Q0Q1x + Q0Q1x = Q0Q1 Q1
 ≥1
 C Q Q1
D0 = (Q0+Q1)x
D1 = (Q0+Q1)x
 CLK
 &
 y
