# Osnove elektrotehnike II: all past questions by topic

Made by `python3 tools/questions.py`, don't edit. The steps of the solution are in the copy of the paper, in `3 Naloge in izpiti`.

## AC circuits (6)

**2026_06_29 no. 4**
Vzporedni RC dvopol zbuja harmonični tokovni vir ($R = 25\ \mathrm{k\Omega}$, $C = 100\ \mathrm{nF}$, $i_\mathrm{g}(t) = 5\cdot\sin(\omega t+\pi/4)\ \mathrm{mA}$, $\omega = 300\ \mathrm{rad/s}$). Izračunajte energijo, ki je v trenutku $t_0 = 2\ \mathrm{ms}$ akumulirana v kondenzatorju.

[Slika: tokovni vir $i_\mathrm{g}(t)$ (puščica navzgor), vzporedno $R$ in $C$.]
→ $W_\mathrm{e}(t_0) \cong 228\ \mathrm{\mu J}$

**2026_02_09 no. 1**
Izračunajte srednjo in efektivno vrednost žagaste napetosti.

[Slika: graf $u/\mathrm{V}$ v odvisnosti od $t/\mathrm{ms}$; trikotna napetost med $0$ in $30\ \mathrm{V}$. Ničle so pri $t = 0, 1, 2, 3\ \mathrm{ms}$, vrhovi $30\ \mathrm{V}$ pri $0{,}5$, $1{,}5$, $2{,}5\ \mathrm{ms}$; naraščanje in padanje sta linearna.]
→ $U_\mathrm{sr} = 15\ \mathrm{V}$, $U_\mathrm{ef} = 17{,}32\ \mathrm{V}$

**2026_02_09 no. 5**
Določite vrednost impedance $\underline{Z}_B$, pri kateri bo kompleksna moč vira $\underline{S} = (230 + \mathrm{j}0)\ \mathrm{VA}$. ($L = 800\ \mathrm{\mu H}$, $C = 150\ \mathrm{\mu F}$, $\omega = 100\pi\ \mathrm{s^{-1}}$ in $|\underline{U}_\mathrm{g}| = 23\ \mathrm{V}$)

[Slika: harmonični napetostni vir $\underline{U}_\mathrm{g}$, zaporedno z njim $\underline{Z}_B$, nato vzporedna vezava $C$ in $L$.]
→ $\underline{Z}_B = (1{,}15 - \mathrm{j}2{,}54)\ \Omega$ (uradni rezultat; glej Check)

**2025_09_03 no. 5**
Upor, tuljavo in kondenzator vežemo vzporedno. Določite kompleksno moč, ki jo oddaja vir. $R = 45\ \Omega$, $L = 0{,}25\ \mathrm{H}$, $C = 150\ \mathrm{\mu F}$, $u_\mathrm{g}(t) = 230\cos(200\ \mathrm{s^{-1}}\,t)\ \mathrm{V}$.

[Slika: napetostni vir $u_\mathrm{g}$ (+ zgoraj), vzporedno so vezani $C$, $L$ in $R$.]
→ $\underline{S} = (587{,}8 - \mathrm{j}264{,}5)\ \mathrm{VA}$

**2024_09_03 no. 4**
Z idealnim harmoničnim virom električne napetosti je preko RC delilnika napajan potenciometer upornosti $R_p = 600\ \Omega$. Kompleksor napetosti generatorja znaša $\underline U_g = 100$ V, njegova krožna frekvenca pa je $\omega = 200$ krad/s. Kapacitivnost kondenzatorja ter upornost upora RC delilnika sta $C = 50$ nF in $R = 300\ \Omega$. Lega drsnika potenciometra je nastavljena tako, da se na le-tem sprošča največja delovna moč. Kolikšna je ta moč?

[Slika: vir $\underline U_g$ napaja zaporedno vezana $R$ (zgoraj) in $C$ (spodaj). Spoj $R$ in $C$ je vezan na drsnik potenciometra. Zgornji del potenciometra je $R_x$, spodnji $R_p - R_x$. Zgornja in spodnja sponka potenciometra sta kratko povezani in vezani na spodnjo sponko vira, zato sta oba dela vzporedna kondenzatorju.]
→ $P_\text{maks.} \cong 2{,}002$ W

**2024_06_28 no. 5**
Z idealnim harmoničnim virom električne napetosti je preko RC delilnika napajan potenciometer upornosti $R_p = 400\ \Omega$. Kompleksor napetosti generatorja znaša $\underline U_g = 100$ V, njegova krožna frekvenca pa je $\omega = 100$ kHz. Kapacitivnost kondenzatorja ter upornost upora RC delilnika sta $C = 200$ nF in $R = 100\ \Omega$. Lega drsnika potenciometra je nastavljena tako, da se na le-tem sprošča največja delovna moč. Izračunajte upornost $R_x$ med drsnikom in zgornjo sponko potenciometra.

[Slika: vir $\underline U_g$ napaja zaporedno vezana $R$ (zgoraj) in $C$ (spodaj). Spoj $R$ in $C$ je vezan na drsnik potenciometra. Zgornji del potenciometra je $R_x$, spodnji $R_p - R_x$. Zgornja in spodnja sponka potenciometra sta kratko povezani in vezani na spodnjo sponko vira, zato sta oba dela vzporedna kondenzatorju.]
→ $R_x \cong 348{,}7\ \Omega$ ali $51{,}3\ \Omega$

## field and flux (11)

**2026_06_12 no. 1**
Slika prikazuje presek vzporednih vodnikov, katerih toki so: $I_1 = 9\ \mathrm{A}$, $I_2 = -6\ \mathrm{A}$, $I_3 = 0\ \mathrm{A}$, $I_4 = 4\ \mathrm{A}$. Določite vrednost integrala $(1/\mu_0)\oint\mathbf{B}\cdot\mathrm{d}\mathbf{l}$ vzdolž orientirane zanke, ki obkroža vodnike.

[Slika: referenčne smeri tokov $I_1$, $I_2$, $I_4$ so v list ($\otimes$), $I_3$ iz lista ($\odot$). Ena sklenjena orientirana krivulja, ki sama sebe seka, obkroži: $I_1$ dvakrat v desnem smislu, $I_2$ enkrat v levem, $I_3$ enkrat v levem (glede na njegovo referenčno smer $\odot$; na listu teče v smeri urnega kazalca), $I_4$ dvakrat v desnem smislu.]
→ $32\ \mathrm{A}$

**2026_06_12 no. 2**
Na ravnini $z = 0$ je tokovna obloga z gostoto $K_y = 200\ \mathrm{A/m}$. Z obeh strani ravnine je prazen prostor. Določite vektor gostote magnetnega pretoka v točki $T(-3, -3, -5)\ \mathrm{cm}$.
→ $\mathbf{B} = (-126, 0, 0)\ \mathrm{\mu T}$

**2026_02_09 no. 2**
Dan je ukrivljen tokovodnik. V točki $T$ je gostota magnetnega pretoka enaka $\mathbf{B} = \mathbf{e}_z\,4{,}14\ \mathrm{\mu T}$. Izračunajte jakost toka $I$ v vodniku. ($r = 20\ \mathrm{cm}$)

[Slika: os $x$ desno, $y$ navzgor, $z$ iz lista. Tok $I$ prihaja iz neskončnosti po vodoravnem poltraku z leve, nato teče po spodnjem polkrožnem loku polmera $r$ s središčem $T$ (od leve točke skozi najnižjo do desne), nato po navpičnem poltraku navzgor v neskončnost. Vodoravni poltrak leži na premici skozi $T$, navpični je od $T$ oddaljen $r$.]
→ $I = 2\ \mathrm{A}$

**2025_09_03 no. 1**
Simetričen bakren dvovod medosne razdalje $d = 20\ \mathrm{mm}$ in polmera vodnikov $a = 5\ \mathrm{mm}$ vodi tok $I = 100\ \mathrm{A}$. Kolikšen je magnetni pretok na dolžinski meter dvovoda med točkama $T_1$ in $T_2$?

[Slika: presek dveh okroglih vodnikov polmera $a$, razdalja med osema $d$. Levi vodnik ima tok $I$ v list ($\otimes$), desni iz lista ($\odot$). $T_1$ je na skrajnem levem robu levega vodnika, $T_2$ na skrajnem desnem robu desnega vodnika, obe na zveznici osi.]
→ $\phi/l \cong 64{,}4\ \mathrm{\mu Wb/m}$

**2025_09_03 no. 2**
Tračni vodnik širine $a = 20\ \mathrm{cm}$ vodi tok $I = 30\ \mathrm{A}$. Določite vektor gostote magnetnega pretoka v točki $T$, katere koordinati v x-y ravnini sta $x = a$ in $y = -a/2$.

[Slika: trak leži na osi $x$ od $x=0$ do $x=a$, tok $I$ teče iz lista v smeri $\mathbf{e}_z$. Točka $T(a, -a/2)$ je pod desnim robom traku. $\rho_1$ je razdalja od levega roba (izhodišča $O$) do $T$, $\rho_2 = a/2$ razdalja od desnega roba do $T$. Kota od osi $x$ navzdol do $\rho_1$ in $\rho_2$ sta označena $-\varphi_1$ in $-\varphi_2$; $-\varphi_2 = 90^\circ$.]
→ $\mathbf{B}(T) \cong (33{,}2\,\mathbf{e}_x + 24{,}1\,\mathbf{e}_y)\ \mathrm{\mu T}$

**2025_06_27 no. 1**
Izračunajte magnetni pretok skozi pravokotnik dolžine $l = 70$ m med osema vodnikov. V vodnikih teče homogeni tok $I = 200$ A.

[Slika: prerez dveh enakih okroglih vodnikov premera 4 cm (polmer $r = 2$ cm), razmik med površinama 4 cm, torej medosna razdalja $d = 8$ cm. Tok 200 A teče v levem v list, v desnem iz lista.]
→ $\phi = 10{,}6$ mWb

**2025_06_16 no. 1**
Izračunajte magnetni pretok skozi trapezno ploskev, ki jo določajo izmere $a = 4$ dm, $b = 5$ dm in $c = 9$ dm, in katere vrh se dotika dolge žice s tokom $i = 12$ A.

[Slika: vodoravna dolga žica s tokom $i$ v desno. Pod njo je trapez z vzporednima stranicama, vzporednima z žico: zgornja je na razdalji $a$ od žice, spodnja (dolžine $c$) na razdalji $a + b$. Leva stranica je pravokotna na žico, podaljšek poševne desne stranice pa seka žico v točki nad levo stranico, torej je trapez del pravokotnega trikotnika z vrhom na žici.]
→ $\phi = 1{,}2$ µWb

**2025_01_23 no. 1**
V krožnem ovoju polmera $r = 50$ cm je tok $i = 12$ A. Izračunajte absolutno vrednost gostote magnetnega pretoka v točki v osi ovoja, ki je od oboda ovoja oddaljena $d = 130$ cm.
→ $|\mathbf B| = 0{,}86$ µT

**2025_01_23 no. 2**
Vsaka žica v snopu vodi sedmino enosmernega toka $i = 70$ A. Izrazite pretok skozi prerez B-B' na dolžini $l = 300$ m vzdolž snopa.

[Slika: snop sedmih enakih okroglih žic polmera $r$, ki se dotikajo: ena v sredini, šest okrog nje (vrste 2-3-2). B je os srednje žice, B' os desne žice v srednji vrsti (razdalja $2r$). A in A' sta osi leve in desne žice v zgornji vrsti.]
→ $\phi_2 = 1{,}075$ mWb

**2024_09_03 no. 1**
Vzdolž žile koaksialnega kabla je električni tok jakosti $I = 50$ A, ki se po plašču vrača nazaj. Polmer žile je $a = 5$ mm, notranji in zunanji polmer plašča sta $b = 8$ mm in $c = 10$ mm. Kolikšna je gostota magnetnega pretoka na zunanji steni plašča?

[Slika: prerez koaksialnega kabla; žila polmera $a$ s tokom $I$ iz lista, plašč med polmeroma $b$ in $c$ s tokom $I$ v list.]
→ $B = 0$

**2024_06_17 no. 1**
V vodniku s polmerom $r_0 = 2$ cm je luknja polmera $\frac{r_0}{2}$. Tok v vodniku je $I = 4$ A. Izračunajte magnetni pretok skozi zanko, ki leži v ravnini z osjo vodnika in ima širino $a = 10$ cm in dolžino $l = 1{,}5$ m.

[Slika: prerez okroglega vodnika s polmerom $r_0$, tok $I$ teče v list ($\otimes$). Luknja je na levi strani: njeno središče je $r_0/2$ levo od osi vodnika, tako da se dotika osi in levega roba. Zanka je desno, v vodoravni ravnini skozi os vodnika; bližnji rob je $a$ od osi vodnika, širina zanke je $a$ (daljni rob na $2a$). Pretok $\phi$ je usmerjen navzdol.]
→ $\phi = 850$ nWb

## force torque work (8)

**2026_09_03 no. 2**
V prostor s homogenim magnetnim poljem gostote $B = 45\ \mathrm{mT}$ je umeščena tuljava, ki jo oblikujeta tuljavnik pravokotnega preseka s površino $A = 15\ \mathrm{cm^2}$ in navitje z 200 ovoji ter tokom $I = 3\ \mathrm{A}$. Os tuljave oklepa s smerjo magnetnega polja kot $\alpha = 78^\circ$. Izračunajte absolutno vrednost navora na tuljavo.
→ $M = 39{,}6\ \mathrm{mNm}$

**2026_06_29 no. 1**
V homogenem magnetnem polju gostote $B = 200\ \mathrm{mT}$ kroži s hitrostjo $w_0 = 16\ \mathrm{m/s}$ delec z maso $m = 2\cdot10^{-19}\ \mathrm{kg}$ in nabojem $Q = 4\cdot10^{-15}\ \mathrm{As}$. Izračunajte njegov radij kroženja.

[Slika: krožnica polmera $r = ?$, $\mathbf{B}$ v list ($\otimes$); delec $Q, m$ je v najnižji točki s hitrostjo $\mathbf{w}_0$ v desno.]
→ $r = 4\ \mathrm{mm}$

**2026_06_29 no. 2**
Pravokotna zanka s tokom $I_\mathrm{z} = 7\ \mathrm{A}$ in vzporeden raven vodnik s tokom $I_\mathrm{v} = 70\ \mathrm{A}$ ležita na isti ravnini. Magnetni sili na zanko in vodnik delujeta odbojno. Koliko dela bi opravila magnetna sila, ki bi zanko odrinila daleč stran od vodnika? ($a = 22\ \mathrm{cm}$, $b = 60\ \mathrm{cm}$ in $c = 16\ \mathrm{cm}$)

[Slika: dolg vodoraven vodnik s tokom $I_\mathrm{v}$ v desno; nad njim zanka s stranico $b$ vzporedno z vodnikom in višino $c$, spodnja stranica je $a$ nad vodnikom. Tok $I_\mathrm{z}$ teče v zgornji stranici v desno (v smeri urnega kazalca).]
→ $A_\mathrm{m} = 32{,}1\ \mathrm{\mu J}$

**2025_06_27 no. 3**
V ravnini vzporedno z vodnikom na oddaljenosti $d = 10$ mm od vodnika leži pravokotna zanka širine $a = 50$ mm in dolžine $b = 2{,}2$ m. V vodniku je tok $I_1 = 1{,}5$ A. Koliko dela opravi zunanja sila ob zasuku zanke iz začetne stabilne ravnovesne lege za 90° okrog osi, ko je v zanki tok $I_2 = 30$ A?

[Slika: navpičen vodnik s tokom $I_1$ navzgor; desno od njega zanka, bližnja stranica na razdalji $d$, širina $a$, dolžina $b$ vzdolž vodnika. Tok $I_2$ teče po spodnji stranici v levo, torej v smeri urinega kazalca. Os vrtenja je navpična in gre skozi sredino zanke.]
→ $A_z = 35{,}5$ µJ

**2024_09_03 no. 2**
Ion litija, mase $m = 1{,}152\cdot10^{-26}$ kg in naboja $Q = 1{,}602\cdot10^{-19}$ C, prileti s hitrostjo $\mathbf v_0 = \mathbf e_x 20$ km/s pravokotno v razsežen pas elektromagnetnega polja. Širina tega pasu je $d = 9$ mm, jakost električnega polja v pasu je $\mathbf E = \mathbf e_y 2$ kV/m, gostota pretoka magnetnega polja pa $\mathbf B = \mathbf e_y 150$ mT. Kolikšna je absolutna vrednost vektorja pospeška iona v pasu elektromagnetnega polja?

[Slika: pas širine $d$ od $x = 0$ naprej; $\mathbf E$ in $\mathbf B$ oba kažeta v smeri $+y$; ion prileti z leve vzdolž osi $x$; os $z$ kaže iz lista.]
→ $|\mathbf a| \doteq 5{,}014\cdot10^{10}$ m/s²

**2024_06_28 no. 1**
V praznem prostoru se gibljeta naelektrena delca. Množina naboja prvega delca je $Q_1 = -4$ µC, drugega pa $Q_2 = 3$ µC. V trenutku $t_0$ sta krajevni vektor in vektor hitrosti prvega delca enaka $\mathbf r_1(t_0) = (-5\mathbf e_x + 2\mathbf e_z)$ cm in $\mathbf w_1(t_0) = (-6\mathbf e_x + 6\mathbf e_z)\cdot 10^6$ m/s, drugega pa $\mathbf r_2(t_0) = (1\mathbf e_x - 4\mathbf e_z)$ cm in $\mathbf w_2(t_0) = -\mathbf e_y 8\cdot 10^6$ m/s. Kolikšen je vektor Lorentzove sile na prvi delec v trenutku $t_0$?
→ $\mathbf F_\text{Lor} \cong (10{,}5922\,\mathbf e_x + 0{,}0113\,\mathbf e_y - 10{,}5922\,\mathbf e_z)$ N

**2024_06_17 no. 3**
Elektromagnet sestavljata jedro in kotva iz materiala permeabilnosti $9800\,\mu_0$, skupne dolžine magnetne poti 50 cm in preseka 10 cm². Določite tok v navitju s 100 ovoji, da bo sila med jedrom in kotvo 30 N.

[Slika: jedro v obliki narobe obrnjene črke U z navitjem $NI$ na zgornjem kraku; spodaj se ga brez reže dotika ravna kotva, torej sta stični ploskvi dve.]
→ $I \cong 78{,}8$ mA

**2024_06_17 no. 4**
Izračunajte delo, ki ga opravi magnetna sila pri premiku kvadratne zanke s tokom $I_2 = 4$ A iz začetne (1) v končno lego (2), če ima premi vodnik tok $I_1 = 5$ A in je oddaljenost $a = 2$ m.

[Slika: premi vodnik leži v osi $y$, tok $I_1$ teče v smeri $+y$. Lega (1): pravokotnik od $x = a$ do $2a$ in od $y = a$ do $3a$ (širina $a$, višina $2a$); tok $I_2$ teče po levi stranici navzdol, torej v nasprotni smeri urinega kazalca. Lega (2): pravokotnik od $x = 3a$ do $5a$ in od $y = 2a$ do $3a$ (širina $2a$, višina $a$); tok teče po spodnji stranici v desno, torej prav tako v nasprotni smeri urinega kazalca.]
→ $A_m = 7$ µJ

## induction and inductance (5)

**2025_09_03 no. 3**
Priključka kondenzatorja kapacitivnosti $25\ \mathrm{\mu F}$ povezuje zanka na sliki. Pravokotno skozi njo je usmerjeno harmonično homogeno magnetno polje amplitude $25\ \mathrm{mT}$ in frekvence $1{,}5\ \mathrm{kHz}$. Pojav samoindukcije je zanemarljiv in zanemarljiva je tudi električna upornost zanke. Kolikšna je povprečna vrednost električne energije v kondenzatorju?

[Slika: pravokotna zanka $30\ \mathrm{cm} \times 20\ \mathrm{cm}$, kondenzator je vezan v levi stranici, $\mathbf{B}$ je usmerjen v list ($\otimes$).]
→ $\overline{W_\mathrm{e}} = 1{,}25\ \mathrm{mJ}$

**2025_06_27 no. 2**
Jedro sestavljata dva kosa feromagnetnega materiala preseka $S = 3\cdot10^{-4}$ m² ter zanemarljive magnetne upornosti. Širina zračnih rež je $\delta = 2{,}3$ mm. Na jedru je tuljava z $N = 250$ ovoji. Izračunajte lastno induktivnost tuljave in magnetno energijo v njej, če je tok skozi tuljavo $I = 4$ A.

[Slika: dva kosa jedra v obliki črke C, obrnjena drug proti drugemu, med njima sta dve enaki zračni reži $\delta$ (zgoraj in spodaj); tuljava $N$ s tokom $I$ je na levem kosu.]
→ $L = 5{,}12$ mH, $W_m = 40{,}10$ mJ

**2025_06_16 no. 3**
Tuljava pravokotnega preseka $A = 3\cdot10^{-4}$ m² z $N = 400$ ovoji se enakomerno vrti v homogenem magnetnem polju gostote $B = 400$ mT s frekvenco $f = 50$ Hz. Koliko toplote se sprosti v času $t = 1$ s na uporu upornosti $R = 10\ \Omega$ priključenem na tuljavo, če sta upornost tuljave in samoindukcija zanemarljivi?

[Slika: pravokotna tuljava ploščine $A$ se vrti z $\omega$ okrog vodoravne osi, polje $\mathbf B$ je pravokotno na os (navzdol); upor $R$ je priključen prek drsnih kontaktov.]
→ $Q = 11{,}4$ J

**2024_09_03 no. 3**
Simetrični dvovod medosne razdalje $d = 20$ mm in polmera vodnikov $a = 5$ mm vodi tok $I = 100$ A. Dolžina dvovoda znaša $l = 100$ m. Kolikšna energija je akumulirana v magnetnem polju dvovoda?

[Slika: prerez dveh enakih okroglih vodnikov polmera $a$ z medosno razdaljo $d$; tok $I$ v levem teče v list, v desnem iz lista.]
→ $W_m \cong 327$ mJ

**2024_06_28 no. 3**
Bakren simetrični dvovod medosne razdalje $d = 12$ mm in polmera vodnikov $a = 3$ mm vodi tok $I = 80$ A. Dolžina dvovoda znaša $l = 20$ m. Kolikšna je induktivnost dvovoda?

[Slika: prerez dveh enakih okroglih vodnikov polmera $a$ z medosno razdaljo $d$; tok $I$ v levem teče v list, v desnem iz lista.]
→ $L \cong 13{,}09$ µH

## magnetic circuit (7)

**2026_09_03 no. 3**
Na levem stebru trikrakega jedra iz linearnega magnetika z $\mu_\mathrm{r} = 443$ je navitje z $N = 600$ ovoji. Desni steber ima režo dolžine $\delta = 1\ \mathrm{mm}$. Vsi deli jedra imajo presek $A = 16\ \mathrm{cm^2}$; srednje dolžine magnetnih poti določa relacija $l_\mathrm{D} = l_\mathrm{L} = 4l_\mathrm{S} = 48\ \mathrm{cm}$. V reži smo izmerili gostoto $B = 130\ \mathrm{mT}$. Stresanje polja ob reži zanemarimo. Izračunajte tok v navitju.

[Slika: trikrako jedro. Navitje $IN$ na levem stebru, leva pot $l_\mathrm{L}$ teče od zgornjega do spodnjega vozlišča čez levi steber; srednji steber ima pot $l_\mathrm{S}$; desna pot $l_\mathrm{D}$ teče čez desni steber in vključuje režo $\delta$.]
→ $I = 1{,}98\ \mathrm{A}$

**2026_06_29 no. 3**
Na jedru iz linearnega magnetika z $\mu_r = 250$ je navitje z 800 ovoji. Preseka širšega in ožjega dela jedra sta v razmerju $2 : 1$, srednje dolžine magnetnih poti po jedru in reži pa so: $l_1 = 40\ \mathrm{cm}$, $l_2 = 4\ \mathrm{cm}$ in $\delta = 1\ \mathrm{mm}$. V reži smo izmerili gostoto magnetnega pretoka $B = 1{,}3\ \mathrm{T}$. Kolikšen je bil takrat tok $I$ v navitju?

[Slika: jedro brez razvejitev. Glavni del ima presek $A$ in srednjo pot $l_1$, navitje $NI$ je na levem stebru. V desnem stebru je odsek s srednjo potjo $l_2$ (vključno z režo), ki je narisan dvakrat širši od ostalega jedra; v njegovi sredini je reža $\delta$. Presek širšega dela je torej $2A$.]
→ $I = 5{,}63\ \mathrm{A}$

**2026_06_12 no. 3**
Na feromagnetnem jedru s presekom $A = 2\ \mathrm{cm^2}$, srednjo dolžino $l_\mathrm{s} = 30\ \mathrm{cm}$ in relativno permeabilnostjo $\mu_\mathrm{r} = 900$ je navitje s $N = 300$ ovoji in tokom $I = 180\ \mathrm{mA}$. Jedro ima zračno režo dolžine $\delta = 1\ \mathrm{mm}$. Stresanje polja ob reži zanemarimo. Določite gostoto magnetnega pretoka v jedru.

[Slika: pravokotno jedro brez razvejitev s presekom $A$, navitje $NI$ na levem stebru, zračna reža $\delta$ v desnem stebru, srednja pot $l_\mathrm{s}$ je črtkana.]
→ $B = 50{,}9\ \mathrm{mT}$

**2025_09_03 no. 4**
Linearno feromagnetno jedro srednje dolžine $l_\mathrm{S} = 60\ \mathrm{cm}$, relativne permeabilnosti $\mu_\mathrm{r} = 900$ ter ploščine preseka $S = 15\ \mathrm{cm^2}$ ima zračno režo širine $\delta = 2\ \mathrm{mm}$. Jedro vzbujamo s tokom $I = 4\ \mathrm{A}$ skozi navitje z $N = 600$ ovoji. Določite magnetno energijo v jedru in magnetno energijo v zračni reži. (Stresanje polja zanemarimo.)

[Slika: pravokotno jedro brez razvejitev s presekom $S$; navitje $N$ na levem stebru napaja tokovni vir $I$, zračna reža $\delta$ je v desnem stebru, srednja pot $l_\mathrm{s}$ je črtkana.]
→ $W_\mathrm{jedro} = 509\ \mathrm{mJ}$, $W_\mathrm{reža} = 1{,}53\ \mathrm{J}$

**2025_06_16 no. 2**
Tristebrno jedro iz transformatorske pločevine z dano magnetilno krivuljo ima navitje s 400 ovoji na srednjem stebru. V njem je gostota magnetnega pretoka 1,75 T. Dolžine: $l_2 = 3l_1 = 30$ cm. Kolikšen je tok v navitju?

[Slika: simetrično tristebrno jedro; $l_1$ je dolžina srednjega stebra z navitjem, $l_2$ dolžina poti skozi vsak stranski steber. Magnetilna krivulja $B(H)$, odčitane točke ($H$ v kA/m, $B$ v T), približno: (0; 0), (1; 0,12), (2; 0,47), (2,5; 0,87), (3; 1,25), (4; 1,57), (5; 1,69), (6; 1,75), (8; 1,80), (10; 1,82).]
→ $I \doteq 3{,}4$ A

**2025_01_23 no. 3**
Linearno magnetno jedro relativne permeabilnosti $\mu_r = 600$, srednje dolžine $l_s = 40$ cm ter ploščine preseka $S = 2$ cm² ima zračno režo širine $\delta = 1$ mm. Jedro vzbujamo s tokom $I = 2{,}5$ A skozi navitje z $N = 1000$ ovoji. Kolikšna je magnetna napetost na zračni reži? Stresanje polja ob reži zanemarite.

[Slika: pravokotno jedro z navitjem $N$ na levem stebru in zračno režo $\delta$ v desnem stebru.]
→ $\Theta_z = 1500$ A

**2024_06_28 no. 2**
Vsak izmed treh stebrov železnega jedra ima presek ploščine $S = 5$ cm². Okrog levega stebra je navita tuljava z $N_1 = 250$ ovoji in tokom $I_1 = 2$ A, okrog desnega stebra pa tuljava z $N_2 = 150$ ovoji in tokom $I_2 = 1$ A. V vsakem izmed stebrov je zračna reža. Širina reže levega stebra je $\delta_1 = 3$ mm, desnega $\delta_2 = 2$ mm in srednjega $\delta_3 = 1$ mm. Magnetne upornosti železnih delov stebrov so zanemarljive. Kolikšna je gostota $B_1$ magnetnega pretoka v levi reži?

[Slika: tristebrno jedro z režami $\delta_1$ (levo), $\delta_3$ (sredina), $\delta_2$ (desno). $\mathbf B_1$ v levi reži kaže navzgor. $I_1$ vstopa v spodnjo sponko leve tuljave in gre spredaj z leve proti desni, zato $N_1I_1$ poganja pretok navzgor. $I_2$ vstopa v zgornjo sponko desne tuljave in gre spredaj z desne proti levi, zato $N_2I_2$ poganja pretok navzdol.]
→ $B_1 \cong 188{,}5$ mT

## magnetisation (3)

**2026_09_03 no. 1**
Magnetni dipolski moment enakomerno namagnetenega paličastega magneta znaša $50\ \mathrm{mAm^2}$. Izračunajte absolutno vrednost vektorja magnetizacije v palici z izmerami: $a = 5\ \mathrm{cm}$ in $b = c = 0{,}5\ \mathrm{cm}$.

[Slika: paličast magnet (kvader) dolžine $a$, globine $b$ in višine $c$; polovici sta rdeča in modra.]
→ $M = 40\ \mathrm{kA/m}$

**2026_02_09 no. 3**
Žila koaksialnega kabla, polmera $a = 3\ \mathrm{mm}$, in plašč, notranjega polmera $b = 7\ \mathrm{mm}$, sta linearna magnetika relativne permeabilnosti $\mu_\mathrm{r} = 70$, izolator med njima pa je zrak. Vzdolž žile je tok jakosti $I = 6\ \mathrm{A}$, ki se po plašču vrača nazaj. Določite vektor magnetizacije na razdalji $5\ \mathrm{mm}$ od osi kabla.
→ $\mathbf{M} = \mathbf{0}\ \mathrm{A/m}$

**2024_06_17 no. 2**
Izbrani transformatorski pločevini smo izmerili histerezno zanko oziroma karakteristiko $H$-$B$ glede na pričakovano maksimalno vrednost gostote magnetnega pretoka v njej. Iz karakteristike smo s preštevanjem kvadratkov ocenili, da znaša (integral) $\oint H\,\mathrm{d}B = 45$ J/m³. Izračunajte moč histereznih izgub v W/kg, če vemo, da bo jedro transformatorja obratovalo pri 60 Hz in je gostota pločevine $\rho = 7800$ kg/m³.
→ $P_\text{his.}/m = 0{,}35$ W/kg

## resonance coupled coils transformer (5)

**2026_06_12 no. 4**
Napetost harmoničnega vira ima amplitudo $U_\mathrm{g} = 120\ \mathrm{V}$ in frekvenco $50\ \mathrm{Hz}$. Podatki ostalih elementov so: $R = 12\ \Omega$, $L_1 = 50\ \mathrm{mH}$, $L_2 = 70\ \mathrm{mH}$ in faktor sklopa tuljav je $k = 0{,}8$. Določite Theveninovo nadomestno impedanco vezja.

[Slika: vir $\underline{U}_\mathrm{g}$ na levi, zaporedno $L_1$ do srednjega vozlišča; od tam $R$ navzdol do spodnjega voda in $L_2$ naprej do sponke A. Sponka B je na spodnjem vodu. Tuljavi sta sklopljeni ($M$), piki sta pri obeh na desnem koncu: pri $L_1$ na strani vozlišča, pri $L_2$ na strani sponke A.]
→ $\underline{Z}_\mathrm{Th} = (28{,}7 + \mathrm{j}29{,}9)\ \Omega$

**2025_06_27 no. 5**
Vezje vzbujamo s harmoničnim signalom $u_g$ frekvence $f = 50$ Hz. Določite potrebno induktivnost tuljave $L$, da bo fazni kot med napetostjo $u_g$ in tokom $i$ enak $\varphi = 0$. Vrednosti preostalih elementov v vezju so $R_1 = 2\ \Omega$, $C = 200$ µF in $R_2 = 5\ \Omega$.

[Slika: vir $u_g$ s tokom $i$ napaja zaporedno vezavo: vzporedna vezava $R_1$ in $C$, nato $L$, nato $R_2$.]
→ $L = 787{,}6$ µH

**2025_06_16 no. 5**
Upor, tuljavo in kondenzator vežemo vzporedno, določite frekvenco napetostnega vira, pri kateri bo vezje v resonanci. $R = 20\ \Omega$, $L = 0{,}1$ H, $C = 50$ µF, $u_g(t) = 230\cos(\omega t)$ V.

[Slika: vir $u_g$, $C$, $L$ in $R$ so vsi vezani vzporedno.]
→ $f = 71{,}2$ Hz

**2025_01_23 no. 4**
Tuljava z induktivnostjo $L_1 = 20$ mH je priključena na harmoničen vir napetosti $u_1(t) = 200\cos(\omega t)$ V. Določite napetost $u_2(t)$ v trenutku $t_1 = 13$ ms, če so vrednosti preostalih elementov v vezju $L_2 = 17$ mH, $M = 9$ mH, $R_2 = 15\ \Omega$ in $\omega = 1000$ rad s⁻¹.

[Slika: vir $u_1$ je priključen na $L_1$, tok $i_1$ teče v zgornjo sponko $L_1$. $L_1$ in $L_2$ sta sklopljeni z $M$. Pika pri $L_1$ je zgoraj, pika pri $L_2$ je spodaj. $R_2$ je zaporedno z $L_2$ v zgornjem vodu; izhodni sponki sta odprti, puščica $u_2$ kaže od zgornje proti spodnji sponki.]
→ $u_2(t_1) = 81{,}7$ V

**2024_06_17 no. 5**
Pri določeni krožni frekvenci je fazni kot dvopolnega vezja enak nič; $C = 10$ µF, $L = 5$ mH, $R = 1\ \Omega$. Kolikšna je takrat impedanca vezja?

[Slika: med sponkama je kondenzator $C$, vzporedno z njim pa zaporedna veja $L$ in $R$.]
→ $Z = 500\ \Omega$

## three-phase (3)

**2026_09_03 no. 4**
Bremena z impedancami $\underline{Z}_1 = 100\ \Omega$, $\underline{Z}_2 = (30+\mathrm{j}20)\ \Omega$ in $\underline{Z}_3 = -\mathrm{j}500\ \Omega$ priključimo na simetričen trifazni sistem $230\ \mathrm{V}/400\ \mathrm{V}$ v vezavi zvezda s povratnim vodnikom. Določite delovno moč trifaznega bremena.
→ $P = 1750\ \mathrm{W}$

**2024_09_03 no. 5**
Trifazno breme v trikot vezavi je priključeno na simetrični trifazni sistem napetosti z negativnim faznim zaporedjem in frekvenco $f = 50$ Hz. Kazalec napetosti prve faze znaša $\underline U_1 = 230$ V. Absolutne vrednosti impedanc elementov trifaznega bremena so sledeče: $R = 200\ \Omega$, $\omega L = 500\ \Omega$ in $1/(\omega C) = 400\ \Omega$. Kolikšna je vrednost napetosti $u_L$ na tuljavi v trenutku $t_0 = 1{,}67$ ms?

[Slika: trikot vezava na sponke 1, 2, 3: $C$ med 1 in 2, $L$ med 2 in 3, $R$ med 3 in 1. Puščica napetosti $u_L$ kaže od sponke 2 proti sponki 3.]
→ $u_L(t_0) \cong -282{,}2$ V

**2024_06_28 no. 4**
Trifazno breme v trikot vezavi je priključeno na simetrični trifazni sistem napetosti s pozitivnim faznim zaporedjem in frekvenco $f = 50$ Hz. Kazalec napetosti prve faze znaša $\underline U_1 = 230$ V. Absolutne vrednosti impedanc elementov trifaznega bremena so sledeče: $R = 300\ \Omega$, $\omega L = 100\ \Omega$ in $1/(\omega C) = 200\ \Omega$. Določite kompleksno moč na kondenzatorju.

[Slika: trikot vezava na sponke 1, 2, 3: $C$ med 1 in 2, $L$ med 2 in 3, $R$ med 3 in 1.]
→ $\underline S_C \approx -\mathrm j800$ VA (brez zaokrožanja napetosti na 400 V: $-\mathrm j793{,}5$ VA)

## transient (7)

**2026_09_03 no. 5**
Elemente električnega vezja določajo vrednosti $U_\mathrm{g} = 30\ \mathrm{V}$, $R_1 = 100\ \Omega$, $R_2 = 50\ \Omega$ in $L = 6\ \mathrm{mH}$. Stikalo v trenutku $t = 0\ \mathrm{s}$ razklenemo. Določite tok $i(t)$ skozi vir po razklenitvi stikala.

[Slika: zanka: vir $U_\mathrm{g}$ (+ zgoraj), tok $i$ iz vira v desno skozi $R_1$ v zgornji veji, $R_2$ navpično, $L$ v spodnji veji. Stikalo je vzporedno z $R_2$ in ga pred $t = 0$ kratko sklepa.]
→ $i(t) = (0{,}2 + 0{,}1\,\mathrm{e}^{-t/40\ \mathrm{\mu s}})\ \mathrm{A}$

**2026_06_29 no. 5**
Ob času $t = 0\ \mathrm{s}$ razklenemo stikalo. Kolikšen je tok $i_L$ skozi tuljavo ob času $t_1 = 0{,}3\ \mathrm{ms}$? ($U_g = 15\ \mathrm{V}$, $R_1 = 1\ \mathrm{k\Omega}$, $R_2 = 5\ \mathrm{k\Omega}$ in $L = 780\ \mathrm{mH}$)

[Slika: zanka: vir $U_\mathrm{g}$ (+ zgoraj), $R_1$ v zgornji veji, $R_2$ navpično, $L$ v spodnji veji s tokom $i_L(t)$ v levo (nazaj proti viru). Stikalo je vzporedno z $R_2$ in ga pred $t = 0$ kratko sklepa.]
→ $i_L(0{,}3\ \mathrm{ms}) = 3{,}74\ \mathrm{mA}$

**2026_06_12 no. 5**
Tuljava induktivnosti $L = 6\ \mathrm{mH}$ in upornosti $R = 3\ \mathrm{m\Omega}$ je daljši čas priključena na vir napetosti $U = 1\ \mathrm{mV}$. V trenutku $t = 0\ \mathrm{s}$ deaktiviramo napetostni vir. Po kolikšnem času za tem se energija magnetnega polja tuljave zmanjša na 25 % prvotne vrednosti?

[Slika: zaporedna vezava vira $u(t)$, $L$ in $R$; graf $u(t)$: vrednost $U$ za $t < 0$, pri $t = 0$ skoči na $0$ in ostane $0$.]
→ $t_0 \doteq 1{,}39\ \mathrm{s}$

**2026_02_09 no. 4**
Kondenzator kapacitivnosti $2\ \mathrm{\mu F}$ ima med ploščama razmika $0{,}1\ \mathrm{mm}$ dielektrik, katerega prebojna trdnost je $2\ \mathrm{MV/m}$. Ob katerem času po vklopu stikala bo prišlo v kondenzatorju do preboja, če je pred tem kondenzator prazen?

[Slika: napetostni vir $1\ \mathrm{kV}$ (+ zgoraj) z zaporednim uporom $300\ \Omega$ je prek stikala, ki se sklene ob $t = 0\ \mathrm{s}$, priključen na vzporedno vezavo kondenzatorja $2\ \mathrm{\mu F}$ in upora $100\ \Omega$.]
→ $t = 0{,}241\ \mathrm{ms}$

**2025_06_27 no. 4**
Med žilo in oklopom ekscentričnega kabla je priključen visokonapetostni izmenični vir, na drugem koncu kabla pa sta odprti sponki. Kapacitivnost med žilo in oklopom znaša $C = 150$ nF, izgubna upornost izolacije med njima pa je $R = 3{,}9$ GΩ. V nekem trenutku visokonapetostni vir odklopimo, ravno takrat je napetost na njegovih sponkah znašala $U_0 = 20$ kV. V kolikšnem času po odklopu vira se napetost $u(t)$ med žilo in oklopom zmanjša na 1% njene vrednosti ob odklopu?
→ $t_1 \cong 2694$ s $\cong 44{,}9$ min

**2025_06_16 no. 4**
Stikalo v vezju je bilo dalj časa ($\Delta t \gg 5R_1C$) v položaju »1«. Ob času $t_0$ začetka opazovanja ga prestavimo v položaj »2«. Koliko toplote se sprosti na uporu $R_2$ med prehodnim pojavom? Podatki: $U_g = 12$ V, $R_1 = 12\ \Omega$, $R_2 = 1$ kΩ, $C = 1000$ µF.

[Slika: v položaju 1 je $C$ prek $R_1$ vezan na vir $U_g$; v položaju 2 je $C$ vezan samo na $R_2$.]
→ $Q = 72$ mJ

**2025_01_23 no. 5**
Ob času 0 odklopimo stikalo. Določi tok $i_2$ skozi upor $R_2$ ob $t_1 = 4$ ms po odklopu stikala. $U_g = 12$ V, $R_1 = 2\ \Omega$, $R_2 = 4\ \Omega$, $C = 2$ mF.

[Slika: vir $U_g$, stikalo (odpre se ob $t_0$) in $R_1$ zaporedno; za njimi sta vzporedno vezana $C$ (tok $i_C$) in $R_2$ (tok $i_2$).]
→ $i_2(4\text{ ms}) = 1{,}21$ A
