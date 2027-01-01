<!-- transcribed from the scan -->
## p1

# OSNOVE ELEKTROTEHNIKE II
# Magnetostatika

PONOVITEV: ELEKTROSTATIKA
- osnovni gradnik: $dQ$ (delček naboja)
- porazdelitve naboja: $dQ = q\cdot d\vec l = \sigma\cdot da = \rho\cdot dvol$

- $q$ ... vzdolžna porazdelitev (gostota) [C/m]
- $\sigma$ ... ploskovna porazdelitev (gostota) [C/m²]
- $\rho$ ... prostorska porazdelitev (gostota) [C/m³]

Potrebujemo "ekvivalente" v magnetiki. Izhajamo iz eksperimenta SILA MED DVEMA VZPOREDNIMA TOKOVODNIKOMA.

**OPIS EKSPERIMENTA:** Poskus prikazuje delovanje magnetnih sil med dvema vzporednima tokovodnikoma. V prvem delu poskusa imata oba vodnika skupna priključka, zato se bo ob priključitvi na vir napetosti tok porazdelil med obema vodnikoma in bo po obeh vodnikih tekel v isti smeri. V drugem delu poskusa vodnika povežemo zaporedno, tako da tok skozi vodnika teče v nasprotno smer.

**UGOTOVITVE EKSPERIMENTA:**

[Figure: two parallel vertical wires, currents $I$ and $I_1$ both upwards.]

- vzporedna vodnika s tokoma v isto smer se privlačita ($\vec F_m$ je privlačna)
- s tokoma v nasprotnih smereh pa se odbijata

Na univerzitetnem nivoju gledamo na primeru splošne krivulje, ki si jo predstavljamo kot žico.

[Figure: closed dashed curve with current $I$ and a short straight section marked $d\vec l$, "TOKOVNI ELEMENT"; a second enlarged element $d\vec l$ beside it.]

Tokovni element je kratek in še raven odsek poljubno oblikovanega tokovodnika / pot.

OSNOVNI GRADNIK: "KOŠČEK TOKA" ≡ TOKOVNI ELEMENT

Fundamentalno: → ZA MAGNETIZEM JE POMEMBEN TOK!

$$\underbrace{dQ\cdot\vec v}_{\text{gibajoč naboj}} = I\cdot d\vec l = \vec K\cdot da = \vec J\cdot dvol$$

$$\frac{dQ\cdot\vec v\cdot dt}{dt} = I\cdot d\vec l = \vec J\cdot da\cdot dl = \vec J\cdot dvol$$

Ploskovni tok se zgodi, če višamo frekvenco. Pri tem se pojavi efekt, ki ga imenujemo skin efekt.

## p2

[Figure: flat plate conductor of thickness $dh$, surface current density $\vec K$ along the plate, a small strip marked "ploskvica".]

PLOSKOVNI TOK: Ploskovni tok je prisoten pri ploščatih vodnikih.

### AMPEROVA SILA

[Figure: left, closed loop with voltage source $U_0$, resistor $R$ and current $I$; right, closed loop with current source $I_0$.] Tokovni vir je lahko v kratkem stiku.

Andre Marie Ampere je bil zaslužen za hiter razvoj magnetike. Poskušal je ugotoviti magnetno silo med dvema tokovnima elementoma. V ta namen je izdelal vrsto naprav.

[Figure: two arbitrarily shaped loops (POLJUBNO OBLIKOVAN TOKOVODNIK) with current sources $I_1$, $I_2$; elements $d\vec l_1$, $d\vec l_2$ both pointing down, with position vectors $\vec r_1$, $\vec r_2$ from the origin 0; $\vec R_{21}$ points from element 1 to element 2.]

$\vec R_{21} = \vec r_2-\vec r_1$ – DISTANČNI VEKTOR

Vzamemo en tokovni element s prve strukture in en tokovni element z druge strukture.

Leta 1820 se je dokopal do matematičnega izraza za magnetno silo med kratkima odsekoma tokovodnikov:

- SILA 1. VODNIKA NA 2. VODNIK (v mislih imamo samo tokovni element)

$$\boxed{d\vec F_{m2}^{(1)} = \frac{\mu_0}{4\pi R_{21}^3}\, I_2 d\vec l_2\times(I_1 d\vec l_1\times\vec R_{21})}$$

- SILA 2. VODNIKA NA 1. VODNIK

$$\boxed{d\vec F_{m1}^{(2)} = \frac{\mu_0}{4\pi R_{12}^3}\, I_1 d\vec l_1\times(I_2 d\vec l_2\times\vec R_{12})}$$

PONOVITEV:

$$d\vec F_e = \frac{dQ_1\cdot dQ_2}{4\pi\varepsilon_0R^3}\cdot\vec R = \frac{dQ_1\cdot dQ_2}{4\pi\varepsilon_0R^2}$$

Vidimo podobnosti in drugačnosti Amperove in Coulombove sile:

- P1: obratnosorazmerna magnetna sila s kvadratom oddaljenosti tokovnih elementov
- P2: sorazmerna s produktom jakosti tokovnih elementov
- P3: $4\pi$
- P4: oba izraza vsebujeta konstanto ($\mu_0,\varepsilon_0$)

## p3

- D1: Največja razlika je, da imamo pri magnetni sili opravka z DVOJNIM VEKTORSKIM PRODUKTOM
- D2: Razlika je v smeri
- D3: Nevzajemnost magnetne sile → $d\vec F_{m2}^{(1)}+d\vec F_{m1}^{(2)} \neq 0$

Nekaj različnih konstelacij dveh tokovnih elementov. Ugotavljamo smeri sil:

[Figure a): $I_1d\vec l_1$ and $I_2d\vec l_2$ side by side, both up; forces $d\vec F_{m1}^{(2)}$ and $d\vec F_{m2}^{(1)}$ point towards each other (attraction).]

[Figure b): $I_1d\vec l_1$ up, $I_2d\vec l_2$ down; forces $d\vec F_{m1}$ to the left and $d\vec F_{m2}$ to the right (repulsion).]

[Figure c): $I_1d\vec l_1$ up, $I_2d\vec l_2$ down and shifted lower; $\vec R_{21}$ is slanted from 1 to 2; $d\vec F_{m2}$ to the right.]

c)
- sila bo manjša, ker je radij večji s prenosom tokovnega elementa nižje.
- sila bo manjša zaradi manjšega kota (kot ni več 90°).

### PRIMERJAVA COULOMBOVE IN AMPEROVE SILE

1) Za osvetlitev te primerjave vzemimo dve enaki elektrini ($dQ$), ki se vzporedno gibljeta z enakima hitrostima ($\vec v$).

[Figure: two charges $dQ$ at distance $R$, both with velocity $\vec v$ up; electric forces $d\vec F_e$ point away from each other.]

$$\frac{|d\vec F_m|}{|d\vec F_e|} = \frac{\frac{\mu_0}{4\pi R^2}(dQ\cdot v)^2}{\frac{dQ^2}{4\pi\varepsilon_0R^2}} = \mu_0\varepsilon_0v^2 = \frac{v^2}{c_0^2} \cong 10^{-22}$$

($dQ\cdot v$: EKVIVALENT TOKOVNEGA ELEMENTA; $v$: nosilci toka se gibljejo z majhnimi hitrostmi (~ µm/s); $c_0$: vemo, da je $3\cdot10^8$ m/s)

$\mu_0\varepsilon_0c_0^2 = 1$

→ $|d\vec F_m|$ je približno 28x manjša kot $|d\vec F_e|$ [so written]

2) Primerjava na primeru dveh žic, po katerima teče električni tok.

[Figure: two parallel wires with currents $I$ up; a small piece of wire enlarged as a cube with one shaded side; $n_{pro} = 8{,}4\cdot10^{28}\ \mathrm{m^{-3}}$.]

Košček žice si predstavljamo kot kockico žice.

V koščku žice imamo:
- prosto elektrino $dQ_{pro}$
- mirujočo elektrino $dQ_{mir}$
- presežno elektrino $dQ_{pre}$

## p4

Prosti naboji $dQ_{pro}$ poskrbijo, da električni tok teče in so odgovorni za magnetno silo med tokovnima elementoma. ($n_{pro} = 8{,}4\cdot10^{28}\ \mathrm{m^{-3}} \cong 10^{28}$ → konkretno za baker)

Presežni naboji $dQ_{pre}$ so krivci za električno silo med tokovnima elementoma. Vprašamo se, kaj omejuje presežne naboje? → ELEKTRIČNI PREBOJ

[Figure: cube with one shaded side: "presežni naboj na tej strani kockice, $n_{pre}\approx10^{14}\ \mathrm{m^{-3}}$"; field arrow out of that side.]

$E > E_p = 3\cdot10^6$ V/m

$\sigma_p = \varepsilon_0E_p = 27\cdot10^{-6}\ \mathrm{C/m^3}$ – PREBOJNA PROSTORNINSKA GOSTOTA NABOJA [unit and name as written; $\varepsilon_0E_p$ is a surface density in C/m²]

$\varepsilon_0 = 8{,}854\cdot10^{-12}\ \frac{As}{Vm}$ – DIELEKTRIČNA KONSTANTA VAKUUMA

$n_{pre} = \frac{\sigma_p}{e} = 1{,}7\cdot10^{14}\ \mathrm{m^{-3}}$

$e = 1{,}602\cdot10^{-19}$ C

$$\frac{|d\vec F_m|}{|d\vec F_e|} = \frac{v^2\cdot dQ_{pro}^2}{c_0^2\cdot dQ_{pre}^2} = 10^{-25}\cdot\frac{(10^{28})^2}{(10^{14})^2} = 10^{-25}\cdot10^{28} = \underline{10^3}$$

→ Magnetna sila je velika zaradi gostote prostih elektronov $n_{pro}$, ki je v tokovodnikih veliko večja od gostote presežnih elektronov $n_{pre}$.

→ Magnetna sila bo 1000x večja kot električna sila. To je ogromen razlog, da se ukvarjamo z magnetno silo.

### BIOT – SAVARTOV ZAKON

Izhodišče tega zakona je Amperov zakon magnetne sile na tokovni element. Imenuje se po francoskih fizikih Jean-Baptiste Biot in Felix Savart. Oba sta naslednika Ampera. Ne naredita veliko novega, določita relacijo med tokovnim elementom in magnetnim poljem.

GRAVITACIJSKA SILA:

[Figure: mass $m_1$ above mass $m_2$ (Zemlja).]

$$\vec F_g = G\cdot\frac{m_1\cdot m_2}{R^2} = m\cdot g$$

($m$: objekt; $g$: polje, "stanje prostora" → kaže proti središču Zemlje)

Če si predstavljamo, da je telo z maso $m_2$ Zemlja, lahko silo drugače definiramo. Vpliv Zemlje zapakiramo v konstanto g. Ta enačba nam loči objekt, ki ga opazujemo.

ELEKTROSTATIČNA SILA:

[Figure: charges $dQ_1$ and $dQ_2$ at distance $R$.]

$$\vec F_e = \frac{dQ_1\cdot dQ_2}{4\pi\varepsilon_0R^3}\cdot\vec R$$

En naboj izberemo za objekt, vse ostalo je polje. Objekt se lahko menja.

$\vec F_e = \vec E\cdot dQ$ ($\vec E$: elektrostatično polje elektrine $dQ'$; $dQ$: objekt)

## p5

$$\vec E = \frac{d\vec F_e}{dQ}$$

MAGNETNA SILA

$$d\vec F_m = I\cdot d\vec l\times\vec B = dQ\,\vec v\times\vec B$$

($I\cdot d\vec l$: objekt, TOKOVNI ELEMENT; $\vec B$: magnetno polje ← magnetno polje je tisto, kar sledi vektorskemu produktu)

[Figure: element $I'd\vec l'$ = povzročitelj polja v splošni točki T v prostoru; element $Id\vec l$ placed at T.]

$$d\vec F_m = I\cdot d\vec l\times\underbrace{(I'\cdot d\vec l'\times\vec R)\cdot\frac{\mu_0}{4\pi R^3}}_{d\vec B}$$

($I'd\vec l'$: povzročitelj polja)

Naredimo soroden razmislek za magnetno silo, naredimo DEKOMPOZICIJO SILE na objekt in polje.

$$\boxed{d\vec B = \frac{\mu_0}{4\pi R^3}(Id\vec l\times\vec R)}\quad\text{BIOT–SAVARTOV ZAKON}$$

Biot–Savartov zakon vpelje magnetno polje tokovnega elementa. Če bomo imeli kompleksnejšo strukturo, bomo seštevali polja posameznih koščkov.

[Figure: curved wire and a point T.] $\vec B(T) = \int d\vec B$

### LORENTZOVA SILA

$$\vec F_L = \vec F_e+ \vec F_m = \underbrace{dQ\,\vec E}_{\text{OE I}}+\underbrace{dQ\,\vec v\times\vec B}_{\text{OE II}} = dQ(\vec E+\vec v\times\vec B)$$

### MAGNETNO POLJE TOKOVNEGA ELEMENTA

$d\vec E = \frac{dQ}{4\pi\varepsilon_0R^2}\cdot\vec e_R$ → kaže v smeri radija

[Figure: point charge $dQ$ with field arrows going out in all directions.] Elektrostatično polje je RADIALNO.

Predstavljamo si, da smo s tokovnim elementom $Id\vec l$ v koordinatnem izhodišču, usmerjen naj bo v smeri z-osi. Distančni vektor $\vec R$ bo v tem primeru kar krajevni vektor splošne točke T.

[Figure: axes x, y, z; $Id\vec l$ at the origin along z; point T at distance $\vec R$, angle $\vartheta$ from the z axis, distance $r$ from the axis; $d\vec B$ vectors tangent to the circle around z; $d\vec B=0$ on the axis.]

- Magnetno polje je CIRKULARNO: krožna smer okrog osi tokovnega elementa.
- Kot $\vartheta$: pomemben kot zaradi vektorskega produkta med $Id\vec l$ in $\vec R$.

$\vec e_{dl}\times\vec e_R = \sin\vartheta$

- Tokovni element v svoji osi ne povzroča magnetnega polja.
- Pri magnetnem polju nimamo izvora in ponora silnic → zaradi cirkularnosti.

## p6

Diferencial gostote magnetnega pretoka ($d\vec B$) bo enak:

$$d\vec B(T) = \frac{\mu_0Id\vec l\times\vec R}{4\pi R^3},\qquad d\vec l\times\vec R = \vec e_\varphi\,dl\,R\sin\vartheta$$

$$\boxed{d\vec B_\varphi(T) = \frac{\mu_0Id\vec l}{4\pi R^2}\sin\vartheta}$$

Gostota $d\vec B$ bo zato v vseh točkah na krožnici v krožni, $\varphi$-smeri.

### MAGNETNO POLJE TOKOVNE DALJICE

[Figure: segment on the z axis from $z_1$ to $z_2$, current $I$ in +z; element $Idz\cdot\vec e_z$ at $z$; point T at perpendicular distance $r$ below $z_0$; $\vec R$ from the element to T; angles $\alpha_1$ (at $z_1$), $\alpha$ (at $z$), $\alpha_2$ (at $z_2$) measured from the +z direction to the line to T; $d\vec B_\varphi$ at T points into the page.]

z-os naj bo AKSIALNA → položena na vodnik. Izberemo si reprezentančni tokovni element.

Spomnimo se Biot–Savartovega zakona:

$$d\vec B(T) = \frac{\mu_0Id\vec l\times\vec R}{4\pi R^3}$$

$$d\vec B_\varphi(T) = \frac{\mu_0I\,dz\sin\alpha}{4\pi R^2}$$

→ smernost vektorja $\vec B$ smo zapakirali v njegov indeks

Nekaj zvez:
- Izrazimo $R$ in $dz$ s koordinato $r$ in integracijskim kotom $\alpha$

$$\sin\alpha = \frac rR \Rightarrow \boxed{R = \frac r{\sin\alpha}}$$

$$\tan\alpha = \frac r{z_0-z} \Rightarrow z_0-z = r\cdot\cot\alpha \quad/\cdot\frac{dz}{d\alpha}$$

$$-dz = -r\cdot\frac1{\sin^2\alpha}\cdot d\alpha \Rightarrow \boxed{dz = r\cdot\frac1{\sin^2\alpha}\cdot d\alpha}$$

Moramo sešteti po vseh tokovnih elementih od $z_1$ do $z_2$:

$$\vec B_{daljice}(T) = \int_{z_1}^{z_2}d\vec B_\varphi(T) = \frac{\mu_0I}{4\pi}\int_{z_1}^{z_2}\frac{\sin\alpha\,dz}{R^2} = \frac{\mu_0I}{4\pi}\int_{\alpha_1}^{\alpha_2}\frac r{\sin^2\alpha}\cdot\sin\alpha\cdot\frac{\sin^2\alpha}{r^2}\,d\alpha =$$

$$= \frac{\mu_0I}{4\pi r}\int_{\alpha_1}^{\alpha_2}\sin\alpha\,d\alpha = \frac{\mu_0I}{4\pi r}\left[-\cos\alpha\right]_{\alpha_1}^{\alpha_2}$$

$$\boxed{\vec B_{daljice}(T) = \frac{\mu_0I}{4\pi r}(\cos\alpha_1-\cos\alpha_2)\cdot\vec e_\varphi}$$

[Figure: segment with current $I$ to the right, T below it; $\alpha_1$ at the left end (inside the triangle), $\alpha_2$ at the right end (outer angle).]

Vedeti moramo, kam teče tok. Kjer začenja je $\alpha_1$, kjer se izteka bo $\alpha_2$.

## p7

**ZGLED 1: MAGNETNO POLJE KVADRATNE ZANKE**

$I = 100$ A, $a = 10$ cm $= 0{,}1$ m

[Figure: square loop of side $a$, current $I$ clockwise, T in the centre.] → zanko sestavljajo štiri daljice

$B_\square = 4\cdot B_{daljica}$; $\alpha_1 = 45° = \pi/4$; $\alpha_2 = 135° = 3\pi/4$

$$B_{daljica} = \frac{\mu_0I}{4\pi r}\cdot(\cos\alpha_1-\cos\alpha_2) = \frac{4\pi\cdot10^{-7}\cdot100}{4\pi\cdot0{,}05}\cdot\left(\frac{\sqrt2}2+\frac{\sqrt2}2\right) = 2{,}828\cdot10^{-4}\ \mathrm T$$

$B_\square = 4\cdot B_{daljica} = \underline{1{,}131\ \mathrm{mT}}$

### MAGNETNO POLJE PREMICE

Premico interpretiramo kot daljico, ki jo raztegnemo v obe skrajnosti. Če raztegnemo levi konec daljice v levo → $\alpha_1=0$. Če vlečemo desni konec daljice v desno → $\alpha_2=\pi$.

[Figure: infinite line with current $I$ to the right, $\alpha_1\to0$, $\alpha_2\to\pi$, T at distance $r$ below.]

$$\boxed{\vec B_{premice} = \vec e_\varphi\frac{\mu_0I}{\pi r}}$$

[so written in the scan; the 2 is missing, the correct result, used later on p11 and p19, is $\frac{\mu_0I}{2\pi r}$] ($\vec e_\varphi$: KROŽNA SMER)

[Figure: current $I$ into the page, circular field line (gostotnica), $\vec B$ vectors tangent to it, clockwise ("tan. os").]

**ZGLED 2: MAGNETNO POLJE DVOVODA**

[Figure: two parallel lines on the x axis, left with $-q$ and current $I$ out of the page, right with $q$ and current $I$ into the page, y axis halfway between them; at T (above the right line) the vectors $\vec E_L,\vec E_D,\vec B_L,\vec B_D$ and the sum $\vec B$.]

$\vec E_D\perp\vec B_D$, $\vec E_L\perp\vec B_L$, $\vec E\perp\vec B$

→ dvovod sestavljata dve vzporedni premici

Večji prispevek je desne premice zaradi krajše razdalje $r$.

[Figure: field lines of $\vec B$ around the two wires, left current out of the page, right into the page; between the wires $\vec B$ points up.]

Gostotnice magnetnega polja ob dvovodu

## p8

**ZGLED 3: MAGNETNO POLJE TRAČNEGA VODNIKA**

[Figure: strip on the x axis from $-a$ to $a$, current $I$ out of the page, surface density $K$; point T above right; distances to T: $r_1$ from the left edge, $r$ from the element, $r_2$ from the right edge; angles $\alpha_1,\alpha,\alpha_2$ measured from the x axis.]

$K = \frac I{2a}$

→ Trak je zloženka tokovnih premic s toki $dI$

$$\boxed{\vec B_x(T) = \frac{\mu_0K}{2\pi}(\alpha_1-\alpha_2)\qquad \vec B_y(T) = \frac{\mu_0K}{2\pi}\cdot\ln\frac{r_1}{r_2}}$$

[Figure: field lines around the strip, counter-clockwise, current out of the page.]

**ZGLED 4: MAGNETNO POLJE TRAČNEGA DVOVODA**

[Figure: two parallel vertical strips, left with $-q$ and $-I$ (out of the page), right with $q$ and $I$ (into the page); between them $\vec E$ points left and $\vec B$ up, both uniform.]

cona HOMOGENOSTI električnega in magnetnega polja

$$\boxed{\vec B = \frac{\mu_0K}2+\frac{\mu_0K}2 = \mu_0K}$$

### MAGNETNO POLJE (V OSI) KROŽNEGA OVOJA

[Figure: circular turn of radius $r$ with its axis along z; element $I\cdot d\vec l = I\cdot r\cdot d\varphi$ covers the angle $d\varphi$; $\vec R$ from the element to T on the axis at distance $z$ from the centre.] $d\vec l = r\cdot d\varphi$

Vsi tokovni elementi na obodu krožne zanke so pravokotni na distančne vektorje. Izberemo diametralna koščka toka, dolžina koščka toka $Id\vec l$ pokriva kot $d\varphi$.

## p9

[Figure: side view: $I\cdot d\vec l_1$ out of the page at the top, $I\cdot d\vec l_2$ into the page at the bottom, each at distance $r$ from the axis; $\vec R$ to the point on the axis at distance $z$; $\alpha$ is the angle between $r$ and $\vec R$; $d\vec B_1$ and $d\vec B_2$ are symmetric about the axis and their sum $d\vec B_z$ lies along z; projections of $d\vec B_1$ and $d\vec B_2$ on the z axis are marked.]

$d\vec B_z = 2\cdot d\vec B_{1z}$

Če prispevka $d\vec B_1$ in $d\vec B_2$ vektorsko seštejemo, dobimo vektor, ki je usmerjen vzdolž z-osi. Če bi vzeli sosednja tokovna elementa, bi dobili enako vsoto vektorjev.

Izhajamo iz Biot–Savartovega zakona (→ ZA PROJEKCIJO UPORABIMO $\cos\alpha$):

$$d\vec B_{1z} = \frac{\mu_0Idl_1}{4\pi R^2}\cdot\underbrace{\cos\alpha}_{r/R} = \frac{\mu_0Ir^2d\varphi}{4\pi(r^2+z^2)^{3/2}},\qquad R = \sqrt{r^2+z^2}$$

Superpozicija vseh prispevkov tokovnih elementov:

$d\vec B_z = 2\cdot d\vec B_{1z}$

$$\vec B_z = \int d\vec B_z = \frac{\mu_0Ir^2}{2\pi(r^2+z^2)^{3/2}}\cdot\underbrace{\int_0^\pi d\varphi}_\pi = \frac{\mu_0Ir^2}{2(r^2+z^2)^{3/2}}$$

$$\boxed{\vec B_z(z) = \frac{\mu_0Ir^2}{2(r^2+z^2)^{3/2}}}$$

**ZGLED 5: MAGNETNO POLJE V OSI TANKE TULJAVE**

V praksi je to tulec, na katerega enakomerno navijamo ovoje.

[Figure: coil cross-section from $-a$ to $a$ (length $2a$), radius $r$, N turns carrying current $I$ (N-ovojev, po katerih teče tok I), upper side out of the page; slice $dz$; T on the axis to the right of the coil, $d\vec B_z$ to the right; angles $\alpha_1$ (from the left end) and $\alpha_2$ (from the right end). Equivalent current sheet next to it.]

$K = \frac{N\cdot I}{2a}$

Ven izrežemo en košček $dz$, ki mu pripada diferencial toka $dI = K\cdot dz = \frac{NI}{2a}\cdot dz$

Po izpeljavi dobimo:

$$\boxed{\vec B_z(T) = \frac{\mu_0NI}{4a}\cdot(\cos\alpha_1-\cos\alpha_2)}$$

Tanka → tanek sloj navitja proti dimenzijam tuljave

[Figure: coil with its field lines; inside they are parallel.] Med tuljavama je HOMOGENO POLJE

## p10

### DOLGA TANKA TULJAVA (SOLENOID)

Pri čemer dolga pomeni, da je izmera tuljavnika $l\gg r$

[Figure: long coil of radius $r$ and length $l=2a$ along z; two points marked on the axis: one at the left edge, one inside (centre).]

Zanima nas magnetno polje v označenih točkah:

$$B_{središče}\Big|_{\alpha_1\to0,\ \alpha_2\to\pi} = \frac{\mu_0IN}{2a} = \frac{\mu_0IN}l\qquad(2a=l)$$

$$B_{na\,robu}\Big|_{\alpha_1\to0,\ \alpha_2\to\pi/2} = \frac{\mu_0IN}{4a} = \frac12B_{središče} = \frac{\mu_0IN}{2l}\qquad(4a=2l)$$

### HALLOV POJAV IN MERILNIK MAGNETNEGA POLJA (TESLAMETER)

Ali se odklonijo naboji v prevodniku, če je le ta izpostavljen magnetnemu polju? Odgovor je pritrdilen in prvi ga je dokazal Edvin H Hall.

[Figure: plate with constant current $I$ to the right and $\vec B$ into the page; positive charge with $\vec v$ to the right, $d\vec F_m$ up; negative charge with $\vec v$ to the left, $d\vec F_m$ drawn down; + charges collect at the top edge, − at the bottom edge; voltmeter $U_H$ between the edges.]

$d\vec F_m = Id\vec l\times\vec B = dQ\,\vec v\times\vec B$

HALLOVA NAPETOST: $U_H = k\cdot I\cdot B = k\cdot B$ ($I$ = KONST.)

V senzor pošiljamo električni tok. Protoni se začnejo gibati v smeri toka, elektroni pa v nasprotno smer. Merimo magnetno polje, ki je pravokotno na senzor. Merimo samo eno komponento magnetnega polja. Rezultat tega je presežek naboja.

## p11

### MAGNETNI PRETOK

Je izjemno pomemben pojem, potrebovali ga bomo pri indukciji. S pojmom pretoka skozi ploskev smo se srečali pri električnem toku i in električnem pretoku $\Phi_e$.

SPLOŠNO: V predstavi imamo nek vektor $\vec x$, ki kaže skozi ploskev A. Ploskev izrežemo na majhne ploskvice $d\vec a$, po katerih vektor seštevamo.

[Figure: surface $A$ with a small element $d\vec a$ and vector arrows $\vec x$ going through it.]

PRETOK $\Phi$: $\Phi_{skozi\,A} = \int_A\vec x\cdot d\vec a$

OE1: $\Phi_e = \int_A\vec D\cdot d\vec a \rightarrow \oint_A\vec D\cdot d\vec a = Q_{not}$ ($\vec D$: GOSTOTA ELEKTRIČNEGA PRETOKA)

Po analogiji dobimo magnetni pretok: $\Phi_m = \int_A\vec B\cdot d\vec a$ ($\vec B$: VEKTOR GOSTOTE MAGNETNEGA POLJA)

Pomen vektorja $\vec B$ si bomo pogledali na parih primerih.

**ZGLED 1: MAGNETNI PRETOK RAVNEGA VODNIKA SKOZI PRAVOKOTNO ZANKO**

[Figure: straight vertical wire with current $I$ up; rectangular loop to the right, height $l$, near side at $r_1$, far side at $r_2$; strip $d\vec a$ of width $dr$ at distance $r$; $\vec B$ into the page; $\Phi_m=?$]

Pravokotnik izrežemo na diferencialno tanke ploskvice oz. tanke trakove $da = l\cdot dr$. Vse točke, ki so enako oddaljene od ravnega vodnika imajo enako polje. Zato pretok predstavimo kot vsoto pretokov ozkih trakov. Skozi te trakove je pretok ustrezno majhen.

$\vec B_\varphi = \frac{\mu_0I}{2\pi r}$ POLJE TOKOVNE PREMICE

$$\boxed{\Phi_m = \int d\Phi = \int\vec B\cdot d\vec a = \int B_\varphi\cdot da = \frac{\mu_0Il}{2\pi}\int_{r_1}^{r_2}\frac{dr}r = \frac{\mu_0Il}{2\pi}\cdot\ln\frac{r_2}{r_1}}$$

(SKALARNI PRODUKT: $\vec B_\varphi\parallel d\vec a \Rightarrow \cos0°=1$, zato NAVADNI PRODUKT)

## p12

**ZGLED 2: MAGNETNI PRETOK RAVNEGA VODNIKA SKOZI OKROGLO ZANKO**

[Figure: straight wire with current $I$ up; circular loop of radius $b$ with its centre at distance $a$ from the wire; area element $d\vec a$; $\Phi_m$ into the page.]

Dvojni integraciji se ne moremo izogniti. Krog razrežemo na izseke tortic. Po izpeljavi dobimo:

$$\boxed{\Phi_m = \mu_0I\left(a-\sqrt{a^2-b^2}\right)}$$

**ZGLED 3: MAGNETNI PRETOK DVOVODA IN PRETOČNE CEVKE**

[Figure: two-wire line, left current $I$ out of the page, right $I$ into the page; each wire is at $r_0$ from the symmetry line; field lines at distances $r_1$, $r_2$ from the left wire; equal fluxes $\Delta\Phi_m$ between neighbouring field lines (gostotnica); $\vec B$ tangent to the field line; flux tube (pretočna cevka) with cross-section $\Delta S$.]

Med gostotnicami so enakovredne vrednosti magnetnega pretoka. V vsaki pretočni cevki je določena množina magnetnega pretoka.

Magnetni pretok obkroženega pretoka: $\Phi_m = \frac{\mu_0Il}{2\pi}$ [so written, without a logarithm]

### ZNAČILNOSTI MAGNETNEGA POLJA

- NEIZVORNOST
- VRTINČNOST

#### I. NEIZVORNOST MAGNETNEGA POLJA

Matematično se je s tem vprašanjem ukvarjal Gauss, zato bi mogli razdelek nasloviti tudi kot Gaussov zakon polja $\vec B$.

Osrednje vprašanje bo: $? = \oint_A\vec x\cdot d\vec a$ → nek vektor integriramo po sklenjeni ploskvi

## p13

[Figure: left, a source (IZVOR) inside a closed surface, arrows going out on all sides: integral $\neq0$; right, a source outside the closed surface, lines go in and out: integral $=0$.]

Kje smo Gaussov zakon že srečali

1. $\oint_A\vec J\cdot d\vec a = -\frac{dQ_{not}}{dt}$
2. $\oint_A\vec E\cdot d\vec a = \frac{dQ_{not}}{\varepsilon_0}$
3. $\oint_A\vec D\cdot d\vec a = Q_{not,\,prosti}$
4. $\oint_A\vec P\cdot d\vec a = -Q_{not,\,polarizacijski}$

Za razmislek vzamemo raven vodnik in poljubno ploskev:

[Figure: straight wire with current $I$ up, a closed ring-shaped flux tube (pretočna cevka) around it crossing an arbitrary closed surface; $\Delta\Phi_m$ enters at one place and leaves at another.]

Fluks je ujet v pretočnih cevkah. Toliko magnetnega pretoka $\Delta\Phi_m$ kot gre notri v ploskev, toliko $\Delta\Phi_m$ jo tudi zapusti.

Integral pretoka vektorja $\vec B$ skozi sklenjeno ploskev bo enak:

$$\oint_A\vec B\cdot d\vec a = \sum\oint_A\underbrace{\vec B\cdot d\vec a}_{\Delta\Phi_m\text{ – PRETOČNA CEVKA}} = 0$$

$$\boxed{\oint_A\vec B\cdot d\vec a = 0}$$

Dobljena enačba je III. Maxwellova enačba in je ena od štirih Maxwellovih enačb.

Za vektor $\vec B$ ugotovimo, da nima magnetin v smislu elektrin.

## p14

**ZGLED 1: MAGNETNI PRETOK SKOZI PLOSKEV**

V prostoru si zamislimo sklenjeno konturo $\mathcal L$, na katero "napnemo" dve opni – ploskvi $A_1$ in $A_2$.

[Figure: closed surface made of two membranes $A_1$ (upper, normal $d\vec a_1$ outwards, flux $\Phi_1$ out) and $A_2$ (lower, normal $d\vec a_2$ outwards, flux $\Phi_0$) on the common edge $\mathcal L$ (rob); flux $\Phi$ passes through both. Faint pencil note next to $\Phi_0$: "([?] smer)".]

Magnetna pretoka ($\Phi_0,\Phi_1$) skozi obe opni v pozitivni smeri sta:

$$\Phi_1 = \int_{A_1}\vec B\cdot d\vec a_1\qquad \Phi_0 = -\int_{A_2}\vec B\cdot d\vec a_2$$

Ker imamo zaključeno ploskev, lahko uporabimo lastnost brezizvornosti. Pišimo:

$$\int_{A_1\cup A_2}\vec B\cdot d\vec a = 0$$

$$\underbrace{\int_{A_1}\vec B\cdot d\vec a_1}_{\Phi_1}+\underbrace{\int_{A_2}\vec B\cdot d\vec a_2}_{\Phi_0} = 0 \Rightarrow \boxed{\Phi_1=-\Phi_0} \Rightarrow \Phi_0=-\Phi_1$$

[signs as written; they do not agree with the minus in the definition of $\Phi_0$ above]

Magnetni pretok je neodvisen od oblike ploskve in postane lasten robu ploskve.

**ZGLED 2: MAGNETNI PRETOK SKOZI POLJUBNO ZVIJUGAN TRAK V OKOLICI PREMEGA VODNIKA**

[Figure: wire with current into the page; cross-section of a curved strip with its edges at distances $r_1$ and $r_2$ from the wire; flux $\Phi$ through the strip; the auxiliary surface along the circular arc has $\Phi_t=0$ because $\vec B_t$ is tangent to it.]

Povežemo krajišči zvijuganega traka v preseku. Zanima nas, kakšen je magnetni pretok skozi trak. Leva ploskev je izbrana tako, da je $\vec B$ na njo tangencialen, zato jo magnetni pretok ne pretaka $\Phi_t=0$.

Za pretok skozi opazovan trak sta pomembni le razdalji robov traku do vodnika.

## p15

[Figure: two examples of strips of arbitrary shape (wavy, looped) between end points at distances $r_1$ and $r_2$ from the wire.]

$$\boxed{\Phi_m = \frac{\mu_0Il}{2\pi}\cdot\ln\frac{r_2}{r_1}}$$

**ZGLED 3: MAGNETNI PRETOK DVOVODA SKOZI DRUG VZPOREDEN DVOVOD**

[Figure: two-wire line 1 at the bottom ($I_1$ left out of the page, right into the page), line 2 at the top ($I_2$ left out of the page, right into the page), directly above each other; $r_1$ is the vertical distance (near wire), $r_2$ the diagonal (far wire); flux $\Phi_m$ through line 2 points up.]

$r_1$ – RADIJ BLIŽNJEGA VODNIKA; $r_2$ – RADIJ BOLJ ODDALJENEGA VODNIKA

Naša naloga bo ovrednotiti pretok skozi drug dvovod zaradi prvega dvovoda.

$$\Phi_m^{(1)} = \Phi_{mL}^{(1)}+\Phi_{mD}^{(1)} = \frac{\mu_0Il}{2\pi}\cdot\ln\frac{r_2}{r_1}\cdot2$$

$$\boxed{\Phi_m = \frac{\mu_0Il}\pi\cdot\ln\frac{r_2}{r_1}}\quad\text{VELJA RECIPROČNOST}$$

#### II. VRTINČNOST MAGNETNEGA POLJA (VEKTORJA $\vec B$)

Nek vektor seštevamo po sklenjeni krivulji: $\oint_{\mathcal L}\vec x\cdot d\vec l = ?$

Temo bi lahko naslovili tudi kot Stokesov stavek vektorja $\vec B$. Večkrat smo že govorili, da je magnetno polje vrtinčno okrog osi tokovnega elementa. V tem razdelku bo naša naloga najti merilo vrtinčnosti vektorja $\vec B$ okrog poljubne sklenjene konture ($\mathcal L$) v prostoru.

Kaj znamo povedati o integralu vektorja $\vec B$ po sklenjeni poti? $\oint_{\mathcal L}\vec B\cdot d\vec l = ?$

**RAZMISLEK 1: VRTINČNOST MAGNETNEGA POLJA PREMEGA TOKA**

[Figure: current $I$ into the page, contour $\mathcal L$ = circle (KROŽNICA) of radius $a$ around it, clockwise; $d\vec l$ covers the angle $d\varphi$; $\vec B$ tangent to the circle.] $\vec B\parallel d\vec l$

## p16

Vidimo, da sta vektorja $\vec B$ in $d\vec l$ na krožnici VZPOREDNA in vektor $\vec B$ je na tej krožnici vseskozi enake absolutne vrednosti.

$$\oint_{\mathcal L}\vec B\cdot d\vec l = \oint_{\mathcal L}B\cdot dl\,(\cos0°) = \oint_{\mathcal L}\frac{\mu_0I}{2\pi a}\cdot a\,d\varphi = \frac{\mu_0I}{2\pi}\oint_{\mathcal L}d\varphi = \mu_0I$$

dolžina loka: $dl = a\cdot d\varphi$

**RAZMISLEK 2: IMAMO PREMI VODNIK IN PENTLJO, KI NI GOSTOTNICA**

[Figure: current $I$ into the page inside an arbitrary closed contour $\mathcal L$; at distance $a$ the element $d\vec l$ covers the angle $d\varphi$ and is not parallel to $\vec B$ (Vektorja nista vzporedna); detail: $dl_B$ – PROJEKCIJA VEKTORJA $d\vec l$ NA $\vec B$.]

Ker vektorja nista vzporedna in ker imamo skalarni produkt, nas zanima projekcija vektorja $d\vec l$ na vektor $\vec B$.

$$\boxed{\oint_{\mathcal L}\vec B\cdot d\vec l = \oint_{\mathcal L}\frac{\mu_0I}{2\pi a}\cdot dl_B\,(\cos0°) = \oint_{\mathcal L}\frac{\mu_0I}{2\pi a}\cdot a\cdot d\varphi = \frac{\mu_0I}{2\pi}\oint_{\mathcal L}d\varphi = \mu_0I}$$

(SKALARNI PRODUKT)

**RAZMISLEK 3:**

[Figure: current $I$ into the page, contour $\mathcal L$ around it in the opposite (counter-clockwise) direction; $d\vec l$ and $\vec B$ point in opposite directions.]

$$\oint_{\mathcal L}\vec B\cdot d\vec l\,(\cos\pi) = -\mu_0\pi$$

[so written; should be $-\mu_0I$]

Pomembno je, kam kaže vektor $\vec B$. Ker je med vektorjema kot $\pi$, bo negativen predznak.

**RAZMISLEK 4:**

[Figure: current $I$ into the page outside the contour $\mathcal L$; the same angle cuts off $d\vec l_1$ at distance $a_1$ (opposite to $\vec B_1$) and $d\vec l_2$ at distance $a_2$ (along $\vec B_2$).]

$$\oint_{\mathcal L}\vec B\cdot d\vec l = \vec B_1\cdot d\vec l_1+\vec B_2\cdot d\vec l_2 = -\frac{\mu_0I}{2\pi a_1}\cdot a_1\cdot d\varphi+\frac{\mu_0I}{2\pi a_2}\cdot a_2\cdot d\varphi = 0$$

## p17

**RAZMISLEK 5:**

[Figure: $I_1$ into the page, $I_2$ and $I_3$ out of the page; contour $\mathcal L_1$ goes twice around $I_1$; $\mathcal L_2$ is a figure-eight around $I_2$ and $I_3$ (opposite directions); $\mathcal L_3$ goes around all three, counter-clockwise.]

$$\oint_{\mathcal L_1}\vec B\cdot d\vec l_1 = 2\mu_0I_1\ \text{(DVA OBHODA)}$$

$$\oint_{\mathcal L_2}\vec B\cdot d\vec l_2 = \mu_0(I_3-I_2)$$

$$\oint_{\mathcal L_3}\vec B\cdot d\vec l_3 = \mu_0(I_2+I_3-I_1)$$

Pridemo do zaključka, da na vrtinčnost magnetnega polja vplivajo smeri tokov, smeri zank in število ovojev.

$$\boxed{\oint_{\mathcal L}\vec B\cdot d\vec l = \mu_0I_{zaobjeti} = \mu_0NI}\quad(N\text{: število ovojev})$$

Na vrtinčnost magnetnega polja vplivajo samo zaobjeti tokovi.

### VRTINČNOST MAGNETNEGA POLJA TOKOVNE DALJICE

[Figure: segment with current $I$ along z; contour $\mathcal L$ is a circle around the z axis through T; $\alpha_1$ and solid angle $\Omega_1$ at the start of the segment, $\alpha_2$ at its end; $d\varphi$ on the circle; $\vec B(T)$ into the page.]

Primer je podoben razmisleku 1, samo da imamo tokovno premico namesto tokovne daljice. Za krivuljo si izberemo krožnico.

$\vec B_\varphi = \frac{\mu_0I}{4\pi r}\cdot(\cos\alpha_1-\cos\alpha_2)$, $dl = r\cdot d\varphi$

$$\oint_{\mathcal L}\vec B_\varphi\cdot d\vec l = \oint_{\mathcal L}B_\varphi\cdot dl = \frac{\mu_0I}{4\pi}\cdot(\cos\alpha_1-\cos\alpha_2)\underbrace{\oint_{\mathcal L}d\varphi}_{2\pi} =$$

$$= \frac{\mu_0I}2\cdot(\cos\alpha_1-\cos\alpha_2) = \frac{\mu_0I}2\cdot\left(\left(1-\frac{\Omega_1}{2\pi}\right)-\left(1-\frac{\Omega_2}{2\pi}\right)\right) = \frac{\mu_0I}{4\pi}\cdot(\Omega_2-\Omega_1)$$

POVEZAVA PROSTORSKEGA IN RAVNINSKEGA KOTA:

Predstavljamo si stožec.

[Figure: cone with half-angle $\alpha$ and solid angle $\Omega$ at the apex.]

$\Omega = 2\pi\cdot(1-\cos\alpha)$

prostorski kot: $\Omega$; polni prostorski kot: $4\pi$

## p18

$$\boxed{\oint_{\mathcal L}\vec B\cdot d\vec l = \frac{\mu_0I}{4\pi}\cdot(\Omega_2-\Omega_1)}$$

### POSPLOŠITEV VRTINČNOSTI MAGNETNEGA POLJA

Izberemo zvijugan vodnik namesto tokovne daljice. Izkaže se, da je integral $\vec B$-ja poljubne tokovne niti enak $\frac{\mu_0I}{4\pi}\cdot(\Omega_2-\Omega_1)$. Tudi pentlje so poljubne.

1.

[Figure: curved current thread with current $I$ passing through a contour; solid angle $\Omega_1$ at its start, $\Omega_2$ and $\Omega_2'$ at its end.] $\Omega_2 = 4\pi-\Omega_2'$ – IZTEGNJENI KOT

2.

[Figure: almost closed current loop $I$ with ends $T_1$ and $T_2$ close together; contour $\mathcal L$ lies to the side and is not linked with the loop; solid angles $\Omega_1$, $\Omega_2$ from $T_1$, $T_2$.]

$\Omega_1\doteq\Omega_2$, $\oint_{\mathcal L}\vec B\cdot d\vec l = 0$

Ko gre točka $T_2$ proti točki $T_1$, gre tudi prostorski kot $\Omega_2$ proti $\Omega_1$ ($\Omega_1\doteq\Omega_2$). Vrtinčnost bo enaka 0. Že prej smo ugotovili, če zanka ne objame toka, da bo vrtinčnost enaka 0.

3.

[Figure: almost closed current loop $I$ with ends $T_1$ and $T_2$; the conductor passes through the contour $\mathcal L$ and returns outside it.]

$\oint_{\mathcal L}\vec B\cdot d\vec l = \mu_0I$

Pridemo do zaključka, da izraz za vrtinčnost magnetnega polja velja za vse sklenjene vodnike in ne samo za preme vodnike.

### MAGNETNO POLJE "DEBELEGA", RAVNEGA VODNIKA KROŽNEGA PRESEKA

[Figure: round conductor of radius $r_0$ with current $I$ out of the page; contours are circles of radius $r$, one inside ($\mathcal L$) and one outside ($\mathcal L_z$ [?]) the conductor; two thin wires (tanki žici) placed symmetrically give $d\vec B_s$ and $d\vec B_z$ at T, and their sum $d\vec B_\varphi$ (SKUPNO POLJE) is along $d\vec l$, tangent to the circle.]

## p19

Debelo žico si vedno lahko predstavljamo kot zloženko tokovnih premic. Vedno najdemo po dve paroma ležeči tokovni premici glede na ravnino skozi točko. Sumarni vektor je pravokoten na ravnino.

ZUNANJOST POLNEGA VODNIKA:

$$\oint_{\mathcal L}\vec B_\varphi\cdot d\vec l = \mu_0I$$

$$B_\varphi\cdot2\pi r = \mu_0I$$

$$\boxed{B_\varphi = \frac{\mu_0I}{2\pi r}}\equiv B_{premice}$$

NOTRANJOST:

$$\oint_{\mathcal L}\vec B_\varphi\cdot d\vec l = \mu_0I_{zaobjeti} = \mu_0\frac I{\pi r_0^2}\cdot\pi r^2 = \mu_0I\frac{r^2}{r_0^2}$$

($\pi r_0^2$: PLOSKEV VEČJEGA KROGA; $\pi r^2$: PLOSKEV MANJŠEGA; $I\frac{r^2}{r_0^2}$: ZAOBJETI DEL TOKA)

$$B_\varphi\cdot2\pi r = \frac{\mu_0Ir^2}{r_0^2}$$

$$\boxed{B_\varphi = \frac{\mu_0Ir}{2\pi r_0^2}}$$

$$B_\varphi = B_\varphi(r) = \begin{cases}\dfrac{\mu_0I}{2\pi r} & r\ge r_0\\[2mm] \dfrac{\mu_0Ir}{2\pi r_0^2} & r\le r_0\end{cases}$$

[Figure: graph $B_\varphi(r)$: linear rise from 0 to the peak $\frac{\mu_0I}{2\pi r_0}$ at $r_0$, then falls as $1/r$.]

### MAGNETNO POLJE CEVASTEGA VODNIKA

[Figure: tubular conductor, inner radius $r_1$, outer radius $r_2$, current $I$ out of the page; two symmetric elements give $d\vec B_s$ and $d\vec B_z$ at T outside, sum $d\vec B_\varphi$.]

$$B_\varphi = \begin{cases}0 & r<r_1\\[1mm] \dfrac{\mu_0I}{2\pi(r_2^2-r_1^2)}\cdot\left(r-\dfrac{r_1^2}r\right) & r_1<r<r_2\\[2mm] \dfrac{\mu_0I}{2\pi r} & r>r_2\end{cases}$$

## p20

### MAGNETNO POLJE KOAKSIALNEGA KABLA

[Figure: coaxial cable: core (ŽILA) of radius $r_1$ with current $I$ out of the page; sheath (PLAŠČ) from $r_2$ to $r_3$ with current $I$ into the page.]

$$B_\varphi = \begin{cases}\dfrac{\mu_0Ir}{2\pi r_1^2} & r<r_1\\[2mm] \dfrac{\mu_0I}{2\pi r} & r_1<r<r_2\\[2mm] \dfrac{\mu_0I}{2\pi(r_3^2-r_2^2)}\cdot\left(\dfrac{r_3^2}r-r\right) & r_2<r<r_3\\[2mm] 0 & r>r_3\end{cases}$$

Magnetno polje znotraj žile je enako magnetnemu polju znotraj debelega vodnika. Med žilo in plaščem je magnetno polje enako polju premega vodnika. V zunanjosti koaksialnega kabla je magnetno polje enako 0.

### MAGNETNO POLJE V OKOLICI STENE S PLOSKOVNIM TOKOM – FOLIJSKI TOK

Predstavljamo si ravnino:

[Figure: infinite wall (neskončna razsežna ploskev, po kateri teče ploskovni tok) with $\vec K$ up; square loop $\mathcal L$ of side $l$ pierces the wall (naredimo kvadratno zankico, ki prebada ploskev); $\vec B$ to the right in front of the wall and to the left behind it.]

$$\oint_{\mathcal L}\vec B\cdot d\vec l = \mu_0I_{zaobjeti} = B\cdot l+0+B\cdot l+0 = K\cdot l\cdot\mu_0$$

(0: K POLJU NIČESAR NE DOPRINESE PRAVOKOTNA KOMPONENTA)

$$\boxed{B = \frac{\mu_0K}2}$$

### MAGNETNO POLJE TOROIDNEGA NAVITJA

Navitje na toroidu naj bo enakomerno in gosto porazdeljeno po obodu. S tem moremo toke po obodu toroida razumeti tudi kot tokovno oblogo.

[Figure: toroid with inner radius $a$, outer radius $b$, z axis through the centre, N – št. ovojev, current $I$; point T in the symmetry plane between two elements $Id\vec l_1$ and $Id\vec l_2$. Detail on the right: the currents $I$ above and below the plane are split into $I_\parallel$ and $I_\perp$; the sum at T is perpendicular to the plane, $B_\perp = B_\varphi$.]

## p21

Izberemo si dva tokovna elementa, ki ležita simetrično glede na prerezno ravnino. Tok I razdelimo na pravokotno in vzporedno komponento toka glede na ravnino. Vzporedni komponenti povzročata magnetno polje, ki je pravokotno na prerezno ravnino. Pravokotni komponenti pa povzročata ravno nasprotna prispevka magnetnega polja.

Zaključimo: magnetno polje toroidnega navitja ima samo $\varphi$-komponento.

Magnetno polje bomo ugotavljali s pomočjo zakona vrtinčnosti magnetnega polja.

$$\oint_L \vec B\cdot d\vec l = B_\varphi\oint dl = B_\varphi 2\pi r = \mu_0 N I \qquad (\vec B_\varphi \parallel d\vec l)$$

$$\boxed{B_\varphi=\begin{cases}0 & r<a\\[2pt] \dfrac{\mu_0 N I}{2\pi r} & a<r<b \ \text{(za notranje točke toroida)}\\[2pt] 0\,! & r>b\ \text{(za zunanje točke toroida)}\end{cases}}$$

### PRESEKI TOROIDA, MAGNETNI PRETOK TOROIDA

[Figure: two toroid cross-sections about the z axis. PRAVOKOTNI PREREZ (rectangular): width d along z, inner radius a, outer radius b, strip at radius r with da = d·dr. KROŽNI PREREZ (circular): circle of radius b with its centre at distance a from the z axis.]

$$\Phi_m=\int_A \vec B\cdot d\vec a=\frac{\mu_0 N I}{2\pi}\cdot d\int_a^b\frac1r\,dr$$

$$\Phi_{m\,\square}=\frac{\mu_0 N I d}{2\pi}\ln\frac ba$$

Induktivnost za pravokotni presek toroida:

$$\boxed{L_\square=\frac{\mu_0N^2d}{2\pi}\ln\frac ba}$$

$$\Phi_{m\,\bigcirc}=\mu_0NI\left(a-\sqrt{a^2-b^2}\right)$$

## p22

Induktivnost za krožni presek toroida:

$$\boxed{L_\bigcirc=\mu_0N^2\left(a-\sqrt{a^2-b^2}\right)}$$

### POSEBNI PRIMERI TOKA

#### - SPIRALNO NAVIT OKLOP

Kabel, ki je zavit v aluminijasto folijo

[Figure: cable along z with radius r, wound with a slanted strip carrying current I; strip width a, winding pitch a' along z; surface current $K=\frac Ia$ split into $K_\varphi$ and $K_z$.]

- a - širina traku
- a' - korak navijanja (projekcija a)
- r - polmer kabla

Geometrijska zveza med a, a' in r:

$$(a')^{-2}+(2\pi r)^{-2}=a^{-2}$$

Ploskovni tok smo razdelili na dve smeri. Na tisto, ki teče v $\varphi$-smeri in tisto, ki teče v z-smeri.

[Figure: DEKOMPOZICIJA TOKA - vector $\vec K$ split into vertical $K_\varphi$ and horizontal $K_z$.]

1. Komponenta $K_z$ - povzroča magnetno polje le zunaj oklopa kot tanka cev / "makaron"

   [Figure: thin tube with $K_z$ along the axis; note: tok teče vzdolž osi kabla.]

2. Komponenta $K_\varphi$ - povzroča magnetno polje kot solenoid

   [Figure: three circular turns with current arrows, like a solenoid.]

## p23

#### - RADIALNI TOK

Lahko si predstavljamo, da se tok razbeži na vse strani na prevodni ravnini.

[Figure: vertical wire with current I (fed through a resistor) flows down into a conducting plane (PREVODNA RAVNINA) and spreads radially in it; point T beside the wire above the plane and another point T below the plane, each on a dashed circle around the wire axis.]

Modelna situacija:

[Figure: two models, each a plane with radially spreading current. Left: T above the plane, a dashed fictitious wire (I) below the plane with the current pointing down. Right: T below the plane, a dashed fictitious wire (I) above the plane with the current pointing up.]

#### - SFERIČNI TOK

Izolirano žico s tokom I potopimo v prevodno tekočino (elektrolit)

[Figure: conductor (VODNIK) dipped into conducting liquid (PREVODNA TEKOČINA); from its end the current I, $\vec J$ spreads in all directions.]

Tok I, ki vstopi v razstopino, se v njej razprši.

$\vec J=(J_r,0,0)$ → sferna simetrična gostota

## p24

### GIBANJE DELCA V ELEKTRIČNEM IN MAGNETNEM POLJU

[Figure: particle path from $T_0,\vec r_0,\vec v_0$ at t = 0 to $T_1,\vec r_1,\vec v_1$ at t = t₁, elapsed time Δt.]

Iz fizike vemo:

$$a=\dot{\vec v}=\frac{\vec v_1-\vec v_0}{\Delta t}\qquad \dot{\vec v}=\vec a=\frac{\vec F_L}{dm}$$

$$\vec v_1=v_0+\dot{\vec v}\cdot\Delta t\qquad \vec F_L=dQ\cdot(\vec E+\vec v\times\vec B)$$

$$\vec r_1=\vec r_0+v_0\cdot\Delta t+\tfrac12\dot{\vec v}\cdot t^2$$

#### 1) GIBANJE DELCA V ELEKTRIČNEM POLJU

Gibalna enačba je sedaj:

$$\dot{\vec v}=\frac{dQ}{dm}\cdot\vec E\qquad(\vec E\text{: homogeno električno polje})$$

Dobljeno gibanje je enakomerno pospešeno v smeri polja $\vec E$. Trajektorija gibanja je parabola.

[Figure: charged particle (nabit delec dQ) enters horizontally between two capacitor plates (kondenzatorska plošča); $\vec E$ points down, the path bends down towards the lower plate; $\vec F_e,\dot{\vec v}$ point down.]

pospešek je konstanten in je usmerjen v smeri polja $\vec E$.

#### 2) GIBANJE DELCA V MAGNETNEM POLJU

Gibalna enačba je sedaj:

$$\dot{\vec v}=\frac{dQ}{dm}(\vec v\times\vec B)\quad/\cdot\vec v\quad\leftarrow\text{DIFERENCIALNA ENAČBA}$$

Zapleteno enačbo pomnožimo z vektorjem hitrosti:

$$\vec v\cdot\dot{\vec v}=\frac{dQ}{dm}(\vec v\times\vec B)\cdot\vec v=\frac{dQ}{dm}\underbrace{(\vec v\times\vec v)}_{0}\cdot\vec B=0$$

$$(y^2)'=2y\cdot y'\qquad \tfrac12(y^2)'=y\cdot y'$$

$$\tfrac12(\vec v^2)'=0$$

$$(\vec v^2)'=0\Rightarrow|\vec v|=\text{konst.}$$

## p25

Absolutna vrednost vektorja hitrosti je ves čas konstantna.

Vektor hitrosti razstavimo na vzporedni in pravokotni del vektorja glede na gostotnice magnetnega polja:

[Figure: charge dQ in a field $\vec B$ of parallel slanted lines; $\vec v$ split into $\vec v_\parallel$ along $\vec B$ and $\vec v_\perp$ perpendicular to it.]

$$\dot{\vec v}_\perp+\dot{\vec v}_\parallel=\underbrace{\frac{dQ}{dm}(\vec v_\perp\times\vec B)}_{\perp\text{ na }\vec v_\perp\text{ in }\vec B}+\frac{dQ}{dm}\underbrace{(\vec v_\parallel\times\vec B)}_{0}$$

Že prej smo ugotovili, da se hitrost ne spreminja → $|\vec v_\perp|$ = konst

$$\left.\begin{array}{l}|\vec v_\perp|=\text{konst.}\\ \dot{\vec v}_\parallel,|\dot{\vec v}_\parallel|=0\end{array}\right\}\ \dot{\vec v}_\perp=\text{konst.}\rightarrow\text{ENAKOMERNO KROŽENJE}$$

Izrazimo radij kroženja:

$$\dot{\vec v}_\perp=a_r=\frac{v_\perp^2}{R}=\frac{dQ}{dm}(|\vec v_\perp|\cdot|\vec B|)$$

$$\Rightarrow\boxed{R=\frac{dm\cdot v_\perp}{dQ\cdot B}}$$

Čas obhoda:

$$\boxed{T=\frac{2\pi R}{v}=2\pi\cdot\frac{dm}{dQ\cdot B}}$$

Smer kroženja delca:

[Figure: circular path with $\vec B$ into the page (⊗) at the centre; positive particle dQ (pozitivno nabit delec) at the top, $\vec v_\perp$ to the left, $\vec F_m$ down towards the centre (counter-clockwise motion).]

### INTERAKCIJA MAGNETNIH SIL

- med dvema premima vodnikoma: sili nista vzajemni
- med dvema tokovnima zankama: sili sta vzajemni

\*Fizikalno premi vodniki niso realni

## p26

### DELO MAGNETNE SILE TOKOVNE ZANKE

Imamo znano zunanje magnetno polje in poljubno tokovno zanko s tokom I. Dopustimo, da se opazovana zanka pod vplivom sil premakne.

[Figure: loop with current I in an external field $\vec B$ moves from position 1 (začetna lega, surface $A_1$) to position 2 (končna lega, surface $A_2$); the loop element $d\vec l$ moves by $d\vec l\,'$ and sweeps the side surface $A_{plašč}$.]

$d\vec l\,'$ - košček poti, ki ga opravi tokovni element

Sklenjena ploskev A: $A_1\cup A_2\cup A_{plašč}$

Magnetna sila na delček zanke:

$$d\vec F_m=I\cdot d\vec l\times\vec B$$

Diferencial dela magnetne sile ($d\vec F_m$) je za omenjeni premik enak:

$$dA_m=\int_L d\vec F_m\cdot d\vec l\,'=I\int_L(d\vec l\times\vec B)\cdot d\vec l\,'=I\int_L\underbrace{(d\vec l\,'\times d\vec l)}_{d\vec a}\cdot\vec B=I\int_L\vec B\cdot d\vec a$$

$d\vec a$: vektor ploskvice usmerjen v notranjost plašča

Sešteti moramo premike vseh konturnih elementov:

$$A=\int_{\text{od 1 lege}}^{\text{do 2 lege}}dA=I\int\vec B\cdot d\vec a=I\,\Phi_{plašč}$$

$\Phi_{plašč}$ - magnetni pretok vektorja $\vec B$ skozi plašč v notranjost navidezne cevke.

Spomnimo se od zadnjič:

$$\oint_A\vec B\cdot d\vec a=0$$

$$-\Phi_1-\Phi_{plašč}+\Phi_2=0\Rightarrow\Phi_{plašč}=\Phi_2-\Phi_1$$

## p27

Pridemo do ugotovitve:

$$\boxed{A=I\cdot(\Phi_2-\Phi_1)}$$

$\Phi_2$: fluks v končni legi; $\Phi_1$: fluks v začetni legi

**ZGLED: SMER PREMIKA**

[Figure: long straight vertical wire with current I upwards; to its right a rectangular loop with current $I_1$ (down in the right side, so clockwise), $\vec B$ into the page (⊗). Forces $\vec F_m$ on all four sides point outwards: left, right, up, down.]

Govorimo o štirih silah. Zgornja in spodnja sila sta po iznosu enaki in se kompenzirata. Sila je večja v levo, zato se bo zanka premaknila v levo. Končni fluks se v referenčni smeri poveča.

**RAZMISLEK: KAKŠNA JE $\vec F_m$ NA KROŽNO ZANKO?**

[Figure: the same wire with current I upwards and to its right a circular loop with current $I_1$ (clockwise); $\vec F_m$ on the loop points left, towards the wire.]

### NAVOR NA TOKOVNO ZANKO V MAGNETNEM POLJU

Zamislimo si pravokotno zanko, po kateri teče tok I, ki se nahaja v magnetnem polju.

[Figure: small parallelogram-drawn loop with sides $d\vec l_1$ (front, to the right) and $d\vec l_2$ (right side, to the back), current I, centre T; $d\vec a$ and $\vec B_{zunanje}$ point up.]

Ker je zanka majhna, smemo privzeti, da se nahaja v homogenem magnetnem polju.

## p28

Navor $d\vec M_m$ v točki T ($\vec r$ - ROČICA):

$$d\vec M_m=\vec r\times d\vec F=-\frac{d\vec l_2}2\times(I d\vec l_1\times\vec B)+\frac{d\vec l_1}2\times(I d\vec l_2\times\vec B)+\frac{d\vec l_2}2\times(-I d\vec l_1\times\vec B)-\frac{d\vec l_1}2\times(-I d\vec l_2\times\vec B)$$

$$=I\left[d\vec l_1\times(d\vec l_2\times\vec B)-d\vec l_2\times(d\vec l_1\times\vec B)\right]$$

Iz matematike vemo:

IDENTITETA → $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$

$$d\vec M_m=I\left[(d\vec l_1\cdot\vec B)d\vec l_2-\cancel{(d\vec l_1\cdot d\vec l_2)\vec B}-(d\vec l_2\cdot\vec B)d\vec l_1+\cancel{(d\vec l_2\cdot d\vec l_1)\vec B}\right]=$$

$$=I\underbrace{(d\vec l_1\times d\vec l_2)}_{d\vec a}\times\vec B=I\cdot(d\vec a\times\vec B)$$

$$\boxed{d\vec M_m=I\cdot(d\vec a\times\vec B)}$$

Navor zavrti zankico v smeri polja (TO POMENI: $d\vec a\parallel\vec B$). Njena normala se postavi v smer polja $\vec B$. Zankica "ujame" največji možen magnetni pretok.

$\vec B\parallel d\vec a$: $\varphi=0,\ \sin\varphi=0,\ M=0$

### MAGNETNI DIPOL

V elektrostatiki smo spoznali točkasti dipol in ugotovili, da v električnem polju deluje nanj navor.

[Figure: electric dipole of charges -dQ and dQ, vector d from -dQ to dQ, slanted in a horizontal external field $\vec E_{zun.}$.]

$d\vec p=\vec d\cdot dQ$ → elektrostatski dipolski moment

$$\vec M_e=d\vec p\times\vec E$$

V magnetostatiki za točkasti magnetni dipol vzamemo majhno tokovno zankico

[Figure: small circular loop with current I, normal $d\vec a$ pointing up, in a slanted homogeneous field $\vec B$.]

$d\vec m=I\cdot d\vec a$ → magnetni dipolski moment

$$\boxed{d\vec M_m=d\vec m\times\vec B}$$

## p29

### SNOV V MAGNETNEM POLJU

OE I:

- prevodniki: influenca
- izolanti: polarizacija
- $\chi_e\to\varepsilon_r$
- $\vec P,\ \vec D=\varepsilon_0\varepsilon_r\vec E$

V nadaljevanju bomo vpeljali vektor magnetizacije ($\vec M$) in vektor magnetne poljske jakosti ($\vec H$)

### VEKTOR MAGNETIZACIJE

Za dielektrik v električnem polju smo rekli, da se polarizira (vektor $\vec P$).

$$P=\lim_{dVol\to0}\frac{\Sigma d\vec p}{dVol}$$

[Figure: small volume dVol with several electric dipoles (+ -).]

Ekvivalentno se magnetna snov magnetizira (vektor $\vec M$)

$$\boxed{\vec M=\lim_{dVol\to0}\frac{\Sigma d\vec m}{dVol}}$$

[Figure: small volume dVol with several magnetic dipoles (MAGNETNI DIPOL), small current loops I with normals $d\vec a$.]

V majhnem volumnu nas zanima gostota dipolskih momentov, ki jo označimo z $\vec M$

V nadaljevanju bomo za to gostoto uporabljali nov termin: vektor magnetizacije

### VRTINČNOST VEKTORJA MAGNETIZACIJE

OE I:

$$\left\{\oint_A\vec P\cdot d\vec a=-Q_{not.pol.}\right\}$$

[Figure: closed contour L passes through magnetised matter (magnetizirana snov); at the path element $d\vec l$ the magnetisation $\vec M$ points at an angle to it. Enlarged: a small slanted cylinder around $d\vec l$ with its axis along $\vec M$, with electron spins (SPINI ELEKTRONOV) circling around it.]

Na delčku poti je tudi vektor magnetizacije. Med seboj nista vzporedna.

$$\vec M\cdot d\vec l=\frac{dI_{magnetizacije}\cdot d\vec a}{dVol}\cdot d\vec l=dI_{mag}$$

($d\vec a\cdot d\vec l$ = dVol; $dI_{mag}$: nanaša se na vrtenje)

Volumen valjčka: $dVol=d\vec a\cdot d\vec l$

## p30

$$\boxed{\oint_L\vec M\cdot d\vec l=I_{mag}}$$

$I_{mag}$: makroskopski tok, ki prestopa opno na konturi L

### VEKTOR MAGNETNE POLJSKE JAKOSTI $\vec H$

OE I:

$$\oint_A\vec E\cdot d\vec a=\frac{Q_{not.}}{\varepsilon_0}\quad/\cdot\varepsilon_0\ \leftarrow\text{ker izraza nista na skupnem imenovalcu}$$

$$+\quad\oint_A\vec P\cdot d\vec a=-Q_{not.pol.}$$

---

$$\oint_A(\vec E\varepsilon_0+\vec P)\cdot d\vec a=Q_{not.prosti}$$

OE II:

$$\oint_L\vec B\cdot d\vec l=\mu_0I_{zaobjeti}\quad/:\mu_0\ \leftarrow\text{ker enote ne ustrezajo}$$

($I_{zaobjeti}$: zunanji tok - vključeni so vsi toki)

$$-\quad\oint_L\vec M\cdot d\vec l=I_{mag.}$$

($I_{mag.}$: tok magnetizacije - tok, ki se nanaša na krožeče naboje)

---

$$\oint_L\underbrace{\left(\frac{\vec B}{\mu_0}-\vec M\right)}_{\text{VPELJEMO NOVO KOLIČINO }(\vec H)}\cdot d\vec l=I_{prosti}$$

$$\boxed{\vec H=\frac{\vec B}{\mu_0}-\vec M}$$

Za linearne snovi je značilno, da je vektor magnetizacije sorazmeren vektorju gostote magnetnega pretoka, ki to snov magnetizira.

$\vec M\propto\vec B$ → LINEARNE SNOVI

Vpeljemo magnetno susceptibilnost, ki opredeljuje zvezo med vektorjema $\vec H$ in $\vec M$

$$\boxed{\vec M=\chi_m\cdot\vec H}\quad\text{(VSTAVIMO)}$$

$$\vec B=\mu_0(\vec H+\vec M)$$

$$\vec B=\mu_0(\vec H+\chi_m\vec H)$$

$$\vec B=\mu_0\underbrace{(1+\chi_m)}_{\mu_r\text{ - relativna permeabilnost}}\vec H$$

## p31

$$\boxed{\vec B=\mu_0\mu_r\vec H}$$

$\mu_0\mu_r$: permeabilnost snovi ($\mu=\mu_0\mu_r$)

$$\{\vec D=\varepsilon_0\varepsilon_r\vec E=\varepsilon\vec E,\ \varepsilon_r=1+\chi_e\}$$

### NAČINI MAGNETENJA SNOVI

Imamo 3 vrste magnetenja:

- diamagnetizem
- paramagnetizem
- feromagnetizem

Zanima nas, kako magnetno polje učinkuje na magnetne dipole

### DIAMAGNETNE SNOVI

Snovi, ki nimajo izraženih magnetnih dipolov. Atomi snovi ne izkazujejo lastnega magnetnega polja. Navzven je skupen magnetni dipolski moment enak 0. Če tako snov postavimo v zunanje magnetno polje $\vec B_{zun}$, bodo gibajoči elektroni začeli krožiti tako, da bodo ustvarjali magnetno polje nasprotno zunanjemu. Diamagnetne snovi oslabijo zunanje magnetno polje.

[Figure: looping charge paths in an external field $\vec B$ into the page (⊗); a positive charge with $\vec v_\perp$ to the right; the field it makes, $\vec B_1,\vec M$, points out of the page (⊙).]

$\chi_m\doteq-10^{-5}\to\mu_r\doteq0{,}99999$

Za diamagnetike je značilno, da sta vektorja $\vec M$ in $\vec B$ nasprotnih smeri:

$$\boxed{\vec M\cdot\vec B<0}$$

### PARAMAGNETNE SNOVI

Snovi imajo šibko izražene magnetne dipole, atomi izkazujejo šibko lastno magnetno polje. Ko postavimo takšno snov v zunanje magnetno polje, se magnetni dipoli skušajo usmeriti v smeri polja. Posledica tega je, da se lastno in zunanje magnetno polje podpreta.

[Figure: horizontal field $\vec B$ to the right with a small current loop whose $\vec M,\vec B_1$ points right and slightly up.]

$\chi_m\doteq+10^{-5}\to\mu_r\doteq1{,}00001$

## p32

Vektorja $\vec M$ in $\vec B$ sta vzporedna:

$$\vec M\cdot\vec B>0$$

### FEROMAGNETNE SNOVI

Feromagnetizem je potencirano izražen paramagnetizem. Atomi izkazujejo močno lastno magnetno polje. Feromagnetna snov ima skupke magnetnih dipolov grupirane v območja ali domene, v katerih so dipoli orientirani v isto smer. Domnevo o združevanju dipolov domene je postavil P. Weiss.

[Figure: matter split into irregular domains in a field $\vec B$; the dipoles in each domain point the same way, different from the other domains. Labels: ograje (domain walls), Weissova domena.]

Weissove domene so nepravilnih oblik in velikosti; smeri njihovih magnetnih polj so naključne.

### B(H) - DIAGRAM

[Figure: toroidal core with a winding carrying current I, field $\vec H,\vec B$ in the core; Hall sensor in a gap in the core. Hallov senzor: merimo magnetno polje na y-osi.]

$$\oint_L\vec H\cdot d\vec l=I_{zaobjeti}=N\cdot I\Rightarrow H=\frac{NI}{2\pi r}=\boxed{f(I)\text{ na x-osi}}$$

Imamo navitje, ki je enakomerno gosto navito na feromagnetno toroidno jedro; presek toroida naj je pravokoten.

Prvi od diagramov soodvisnosti je DEVIŠKA KRIVULJA

[Figure: graph of $\vec B,\Phi$ against $\vec H, I$. The virgin curve $\mu_0\mu_rH$ starts flat (region 1), rises steeply (region 2) and then levels off (region 3, saturation). Below it is the straight line $\mu_0H$. At a given H the height of the line is marked 1 and the difference up to the curve $\chi_m$.]

## p33

1. FAZA: Brž ko začne magnetilni tok naraščati, se sosednje domene, katerih magnetna polja so približno sosmerna s poljem magnetilnega toka, spajajo v večje. Prva faza je zelo kratko področje. REVERZIBILNO PODROČJE

2. FAZA: Ob nadaljnem povečevanju magnetilnega toka prihaja do množičnega preusmerjanja magnetnih polj domen. Druga faza je strm del krivulje. IREVERZIBILNO PODROČJE

3. FAZA: Domene so v celoti orientirane. NASIČENJE

### REMANENTNA GOSTOTA ($B_r$)

[Figure: virgin curve of B, Φ against H, I, Θ with points A, B, C (going up). When the current is switched off, the state returns along dashed curves to A', B', C' on the B axis; C' (from saturation) is $B_r$.]

To je gostota, ki jo feromagnetik zadrži, ko se magnetilni tok prekine. Ko magnetilni tok manjšamo k vrednosti nič, ostaja nekaj magnetnih polj domen v prejšnjem stanju.

### CURIEJEVA TEMPERATURA ($T_c$)

Če bomo feromagnetno snov segrevali preko Curiejeve temperature, se bodo Weissove domene začele obračati v poljubne smeri. Posledično snov izgubi magnetne lastnosti in se obnaša kot paramagnetna snov.

[Figure: strip of matter with dipoles pointing in random directions; label: SNOV IZGUBI MAG. LASTNOSTI.]

$T_c$ za železo je 770 °C.

### UDARCI IN RAZMAGNETENJE

Če nekam udarimo z magnetom, se delno razmagneti oz. poškoduje

## p34

### MAGNETILNA KRIVULJA

[Figure: B(H) curve with slope triangles ΔB, ΔH in two regions, the steep part and the saturated part.]

- področje linearnega dela: $\mu_r\mu_0=\dfrac{\Delta B}{\Delta H}$
- področje nasičenja: $\mu_0=\dfrac{\Delta B}{\Delta H}$

### LINEARIZACIJA MAGNETILNE KRIVULJE

[Figure: B(H) as two straight segments: a steep one from the origin with slope $\mu_0\mu_r$, then an almost flat one with slope $\mu_0$. The start at the origin is circled: zanemarimo.]

Poenostavljena magnetilka je lomljena krivulja. V strmem delu velja linearnost $\vec B\propto\vec H$.

### HISTEREZNA ZANKA

Oglejmo si magnetenje jedra, ki je zelo pomembno in pogosto, ko je magnetilni tok izmeničen (žagast, harmoničen).

[Figure, left: sinusoidal current i(t) between I and -I with points 1 (maximum I), 2 (zero), 3 (negative, between 0 and -I), 4 (minimum -I), 5 (zero), 6 (at $i_c$), 7 (maximum I).]

[Figure, right: B(H) hysteresis loop (histerezna zanka) with the same points: 1 and 7 upper right tip, 2 at $B_r$ on the B axis, 3 at $-H_c$ on the H axis, 4 lower left tip, 5 at $-B_r$, 6 at $H_c$. Inside, from the origin to point 1: krivulja prvega magnetenja.]

Tok se periodično spreminja med vrednostima I in -I. Začetek histerezne zanke si smemo poljubno izbrati. Naj bo to točka 1, ko je magnetilni tok največji (enak I). Brž ko se tok zmanjša do vrednosti nič, je tolikšna tudi

## p35

poljska jakost, gostota magnetnega polja pa zadrži vrednost, ki ustreza remanentni gostoti $B_r$; točka 2. Od nje dalje tok še naprej upada in magnetna jakost je vse bolj negativna. Ko doseže vrednost koercitivne jakosti $H_c$, postane gostota magnetnega pretoka enaka nič; točka 3. Od tu dalje doseže tok vrednost -I, poljska jakost in gostota magnetnega pretoka pa najbolj negativno vrednost; točka 4. Ob povečanju toka od -I do I se zgodba ponovi.

KOERCITIVNA POLJSKA JAKOST → je tista poljska jakost, ki izniči učinek magnetizacije (B = 0)

### DVE DRUŽINI FEROMAGNETNIH MATERIALOV

Glede na širino pentlje ločimo feromagnetne materiale na trdo- in mehko-magnetne snovi.

- MEHKOMAGNETNE SNOVI - transformatorska pločevina

  [Figure: narrow hysteresis loop B(H) with a lower $B_r$; its area is $A_{hist}$.]

- TRDOMAGNETNE SNOVI - trajni magneti

  [Figure: wide, tall hysteresis loop B(H) with a higher $B_r$; its area is $A_{hist}$.]

**ZGLED: MAGNETNO POLJE V IN OB RAVNEM JEKLENEM VODNIKU**

[Figure: round steel conductor of radius $r_0$ and permeability $\mu_0\mu_r$ with current I out of the page, axes x and y; $\mu_0$ outside; r is the distance from the axis.]

$$I'=\underbrace{\frac{I}{\pi r_0^2}}_{\text{celotna ploščina}}\cdot\underbrace{\pi r^2}_{\text{sorazmerni delež ploščine}}$$

Zaradi rotacijske simetrije bo magnetno polje v krožni smeri; $\vec B=(0,B_\varphi,0)$, $\vec H=(0,H_\varphi,0)$

$$\oint_L\vec H\cdot d\vec l=2\pi r\cdot H_\varphi=I_{zaobjeti}$$

$$H_\varphi=\begin{cases}\dfrac{Ir}{2\pi r_0^2}&\text{znotraj}\\[6pt]\dfrac{I}{2\pi r}&\text{zunaj}\end{cases}$$

## p36

$$\boxed{B_\varphi(r)=\mu_0\mu_rH=\begin{cases}\dfrac{\mu_0\mu_rIr}{2\pi r_0^2}&\text{znotraj}\\[6pt]\dfrac{\mu_0I}{2\pi r}\ (\mu_r=1)&\text{zunaj}\end{cases}}$$

[Figure: graph B(r). $B_{Fe}$ rises steeply and linearly up to the conductor surface and there jumps down to the $B_{Cu}$ curve. $B_{Cu}$ rises linearly with a smaller slope up to the surface and then falls as 1/r.]

- → skok je posledica magnetizacije
- → zunaj vodnika je pri obeh materialih ista slika (zrak)

### MEJNA POGOJA VEKTORJA $\vec B$ IN $\vec H$

#### MEJNI POGOJ VEKTORJA $\vec B$

Izhajamo iz brezizvornosti magnetne gostote:

[Figure: boundary (meja) between snov 1 ($\mu_{r1}$, above) and snov 2 ($\mu_{r2}$, below), point T on it, T+ just above in matter 1 and T- just below in matter 2, normal $\vec n$ pointing into matter 1.]

$$\oint_A\vec B\cdot d\vec a=0$$

$$\vec e_n(\vec B(T_+)-\vec B(T_-))=0$$

$$\boxed{B_{n1}=B_{n2}}$$

Beremo: normalna komponenta vektorja $\vec B$ prestopa mejo dveh snovi zvezno

#### MEJNI POGOJ VEKTORJA $\vec H$

Izhajamo iz vrtinčnosti magnetne jakosti:

[Figure: rectangular contour of width Δx and height Δh around the boundary y = 0; above $\mu_{r1}$ with T+, below $\mu_{r2}$ with T-; surface current $\vec K$ on the boundary, out of the page (⊙). Note: Na meji dopuščamo ploskovni tok.]

$$\oint_L\vec H\cdot d\vec l=I$$

$$H_x(T_+)\cdot(-\Delta x)+H_x(T_-)\cdot(\Delta x)=\underbrace{K_z\cdot\Delta x}_{I}$$

$$H_x(T_-)-H_x(T_+)=K_z$$

⋮

$H_y$

$H_z$

$$\boxed{\vec n\times(\vec H(T_+)-\vec H(T_-))=\vec K}$$

Beremo: tagencialna komponenta vektorja $\vec H$ napravi na meji skok v velikosti ploskovnega toka

Če na meji ni ploskovnega toka ($\vec K=0$), prehaja tangencialna komponenta vektorja $\vec H$ mejo zvezno.

## p37

$$\boxed{H_{t1}=H_{t2}}$$

#### LOMNI ZAKON MAGNETNEGA POLJA

[Figure: horizontal boundary between $\mu_{r1}$ (above) and $\mu_{r2}$ (below) with a dashed normal; $\vec B_1$ comes in at the angle $\alpha_1$ to the normal, $\vec B_2$ leaves at the angle $\alpha_2$ to the normal; $\alpha_2>\alpha_1$ in the drawing.]

$$\boxed{\frac{\operatorname{tg}\alpha_1}{\operatorname{tg}\alpha_2}=\frac{\mu_{r1}}{\mu_{r2}}=\frac{\mu_1}{\mu_2}}$$

Kota $\alpha_1$ in $\alpha_2$ sta kota, ki ju polje oklepa s smerjo normale. Razmerje tangensov kotov se v magnetnem polju izraža z razmerjem permeabilnosti.

### MAGNETNA NAPETOST, MAGNETNI POTENCIAL

OE I:

$$U=\frac{A_e}{Q};\quad V=\frac{W_{ep}}{Q};\quad\oint_L\vec E\cdot d\vec l=0;\quad\int_{T_1}^{T_2}\vec E\cdot d\vec l=U_{12};\quad V=\int_T^{T_\infty}\vec E\cdot d\vec l$$

Magnetno napetost vpeljemo zaradi analogije z električno napetostjo. Količina nima enakega fizikalnega ozadja.

Problem imamo, ker Amperov zakon toka ni enak nič:

$$\oint_L\vec H\cdot d\vec l=N\cdot I\ne0$$

Problem rešimo tako, da omejimo krivuljo tako, da ne prestopi opne zanke.

[Figure: loop with current I and its hatched membrane A; points T+ and T- on the two sides of the membrane, joined by a dashed path L that goes around the outside of the loop and does not cross the membrane.]

Magnetna napetost ustreza razliki potencialov:

$$\Theta_{T_+T_-}=V_m(T_+)-V_m(T_-)=\int_{T_-}^{T_+}\vec H\cdot d\vec l\ \rightarrow\ \vec H=-\operatorname{grad}(V_m)$$

($\Theta$: magnetna napetost; $V_m$: skalarni magnetni potencial)

Razliki potencialov pa ustreza krivuljni integral jakosti $\vec H$ po katerikoli poti.

## p38

### SKALARNI MAGNETNI POTENCIAL PREMEGA VODNIKA

[Figure: straight wire with current out of the page at the origin; point T at distance $\vec r$ and angle $\varphi_1$ from the x axis, $\vec B_\varphi,\vec H_\varphi$ tangential (counter-clockwise). The x axis is the reference plane (REFERENČNA RAVNINA): $V_m=0$ just above it and $V_m=-I$ just below it. On the other axes: $V_m=-\frac I4$ up, $V_m=-\frac I2$ left, $V_m=-\frac{3I}4$ down.]

Za referenčno ravnino si izberemo x-os. Iz do sedaj prejetih znanj vemo, da bosta vektorja $\vec B$ in $\vec H$ imela krožno smer $\left(H_\varphi=\frac{I}{2\pi r}\right)$.

#### GRADIENT MAG. POTENCIALA

- Kartezični KS

$$\operatorname{grad}(V_m)=\left(\frac{dV_m}{dx},\frac{dV_m}{dy},\frac{dV_m}{dz}\right)$$

- Valjni KS

$$(H_r,H_\varphi,H_z)=-\left(\frac{dV_m}{1\cdot dr},\frac{dV_m}{r\cdot d\varphi},\frac{dV_m}{dz}\right)$$

(1 in r: LAMMEJEVA KOEFICIENTA)

Imamo samo $\varphi$ komponento magnetne poljske jakosti, kar zelo poenostavi:

$$H_\varphi=\frac{dV_m}{r\,d\varphi}=-\frac{I}{2\pi r}$$

$$V_m=-\int_0^{\varphi_1}\frac{I}{2\pi}\cdot d\varphi=-\frac{I\,d\varphi_1}{2\pi}$$

### MAGNETNI SKALARNI POTENCIAL DVOVODA

[Figure: two parallel wires on the x axis, the left one with current out of the page (⊙), the right one into the page (⊗); point T above between them, at angle $\varphi_1$ from the left wire and $\varphi_2$ from the right wire, both measured from the x axis; $\Delta\varphi$ is the angle at T between the lines to the wires.]

- $\Delta\varphi$ - kot pod katerim vidimo dvovod, $\Delta\varphi=\varphi_2-\varphi_1$
- $\varphi_2$ - odmik od referenčne ravnine

$$V_m=-\frac{I}{2\pi}\varphi_1+\frac{I}{2\pi}\varphi_2$$

$$V_m=\frac{I}{2\pi}(\varphi_2-\varphi_1)=\frac{I}{2\pi}\cdot\Delta\varphi$$

$$\boxed{V_m=\frac{I}{2\pi}\cdot\Delta\varphi}$$

## p39

### SKALARNI MAGNETNI POTENCIAL V OSI OVOJA

[Figure: circular turn of radius $r_0$ with current I, centre 0, axis z; point T on the axis at distance z; Ω is the solid angle (prostorninski kot) under which T sees the turn.]

$$\boxed{V_m(T)=\frac{I}{4\pi}\cdot\Omega}$$

### SKALARNI MAGNETNI POTENCIAL MAGNETNEGA DIPOLA

[Figure: small loop with current I and normal $d\vec a$; one point T on the axis straight above, another T off the axis at the angle $\vartheta$ from the normal.]

$$d\vec m=I\cdot d\vec a$$

$$V_m=\frac{I\cdot d\Omega}{4\pi}\cdot\cos\vartheta\qquad d\Omega=\frac{da}{r^2}$$

$$V_m=\frac{I\cdot da}{4\pi r^2}\cdot\cos\vartheta$$

($\cos\vartheta$: KOT PREMIKA - v kolikor je naša točka izven neposredne osi gledanja)

$$\boxed{V_m=\frac{dm}{4\pi r^2}\cdot\cos\vartheta}$$

## p40

# Magnetna vezja

| | TOKOVNA POLJA | MAGNETNA POLJA |
|---|---|---|
| $\vec J$ / $\vec B$ | $\int_A\vec J\cdot d\vec a=I$ | $\int_A\vec B\cdot d\vec a=\Phi_m$ |
| | $\oint_A\vec J\cdot d\vec a=0$ (v spojiščih) | $\oint_A\vec B\cdot d\vec a=0$ |
| | $\Sigma I_k=0$ | $\Sigma\Phi_{mk}=0$ |
| MEJNI POGOJI | $J_n(T_+)+J_n(T_-)=0$ | $B(T_+)+B(T_-)=0$ |
| OHMOV ZAKON | $\vec J=\gamma\cdot\vec E$ | $\vec B=\mu\cdot\vec H$ |
| | $\oint_L\vec E\cdot d\vec l=0$ | $\oint_L\vec H\cdot d\vec l=0$ |
| | $\Sigma U_k=0$ | $\Sigma\Theta_{mk}=0$ |
| | $V=\int_T^{T_\infty}\vec E\cdot d\vec l,\ \vec E=-\operatorname{grad}V$ | $V_m=\int_T^{T_\infty}\vec H\cdot d\vec l,\ \vec H=-\operatorname{grad}V_m$ |
| | $E(T_+)-E(T_-)=0$ | $H(T_+)-H(T_-)=0$ |
| | $\gamma_1<\gamma_2$ | $\mu_{r1}<\mu_{r2}$ |
| | ELEKTRIČNA VEZJA | MAGNETNA VEZJA |

### ELEMENTI MAGNETNIH VEZIJ

#### - MAGNETNI UPOR

Vzemimo kos magnetnega kanala dolžine l in prereza S. Privzamemo homogenost magnetnega polja.

[Figure: cylinder of magnetic material (MAGNETNI MATERIAL) with cross-section S and length l; flux Φ and homogeneous $\vec B,\vec H$ along its axis; magnetic voltage Θ along l.]

Padec magnetne napetosti vzdolž magnetne poti l:

$$\Theta=\int_l\vec H\cdot d\vec l=H\cdot l$$

## p41

Magnetni pretok:

$$\Phi = \int_S \vec B\cdot d\vec a = B\cdot S$$

Njun kvocient ustreza magnetni upornosti:

$$R_m = \frac{\Theta}{\Phi} = \frac{H\cdot l}{B\cdot S} = \frac{H}{B}\cdot\frac{l}{S}$$

($\frac{H}{B}$ – snov, $\frac{l}{S}$ – geometrija)

snov → risali smo BH-diagrame

**1) LINEARIZACIJA**

[Figure: B–H graph from the origin, steep straight segment with slope $\mu_0\mu_r$, then a knee and a nearly flat straight segment with slope $\mu_0$.]

Za linearne mag. strukture velja zveza:

$$B = \mu_0\mu_r H$$

$$R_m = \frac{H\cdot l}{\mu_0\mu_r H S} = \frac{l}{\mu_0\mu_r S}$$

→ snovna-geometrijska lastnost

**2) MAGNETILNA KRIVULJA**

[Figure: B–H graph, smooth curve from the origin that rises steeply and then saturates.]

Nelinearne magnetne strukture

**3) HISTEREZNA ZANKA**

[Figure: B–H graph with a closed hysteresis loop around the origin.]

SIMBOL:

[Figure: resistor symbol labelled "1) $R_m$"; flux $\Phi$ enters from the left, magnetic voltage $\Theta$ is an arrow over it pointing right.]

↳ $\Phi$ in $\Theta$ bomo označevali brez indeksa m.

### MAGNETNI GENERATOR

RAZLIČNA MAG. JEDRA:

[Figure: three cores. (a) TOROID: winding spread over the whole ring, current I, field $\vec B$ along the ring, flux $\Phi$. (b) FEROMAGNETNI MATERIAL: ring with the winding only on a short part, current I, field still follows the whole ring. (c) Rectangular core with cross-section S, winding with current I on the left leg; field lines are marked "nehomogeno" at the corner and "homogeno magnetno polje" along the straight part.]

## p42

Pri visokopermeabilnih jedrih nikakor ni več potrebno, da ovoji ovijajo vso dolžino kanala, ampak so ti lahko zbrani le na delu jedra. Feromagnetni material je veliko bolj magnetno prevoden kot zrak ali neferomagnetni material.

Predstavljamo si segment stebra kvadratnega prereza, na katerem je N ovojev s tokom I:

[Figure: column segment with N turns carrying current I; a thin membrane ("OPNA") cuts the column, with points T+ just above and T- just below it. A closed loop $\mathcal{L}$ goes from T+ outside the column to T-. The membrane is replaced by a magnetic voltage source $\Theta_g$ (+ on top). NADOMESTNO MAG. VEZJE: series $R_m$ – source $\Theta_g$ (+ up) – $R_m$.]

Iz prejšnjega razdelka smo ugotovili:

$$\oint_{\mathcal{L}} \vec H\cdot d\vec l = N\cdot I = V_m(T_+) - V_m(T_-) = \Theta_g$$

Na mestu opne moremo navitju s tokom prirediti ekvivalenten idealni magnetni napetostni vir z napetostjo $\Theta_g = N\cdot I_g$

**ZGLED: VARILNI TRANSFORMATOR** → dvozančno jedro z dvema navitjema

[Figure: three-leg core with cross-section S. Left leg: winding $N_1$, current $I_1$ flowing in at the top terminal, flux $\Phi_{g1}$ driven up and then right. Right leg: winding $N_2$, current $I_2$ flowing in at the top terminal, flux $\Phi_{g2}$ driven down and then left. Mean path lengths: $l_1$ (left branch), $l_2$ (right branch), $l_3$ (middle leg); the middle leg has an air gap $\delta$.]

- $N_1$ – primarno navitje
- $N_2$ – sekundarno navitje
- $l_1, l_2, l_3$ – srednje dolžine magnetnih poti
- S – prerez kanala

Generirano magnetno polje se "ujame" v dobro prevodne feromagnetne kanale.

## p43

### ZRAČNA REŽA

[Figure: air gap in a core; straight field lines inside the gap ("homogeno magnetno polje") and bulging field lines at the edges ("stresano mag. polje").]

Običajen sopotnik magnetnih vezij je zračna reža. Pojavlja se v dveh svojstvih. Lahko je neželena – zlaganje pločevine v jedro. Lahko pa je tudi hotena – spreminjanje induktivnosti itd.

$$R_{m0} = \frac{\delta}{\mu_0 S\cdot k}$$

k: CARTERJEV FAKTOR – podaja odvisnost upornosti med resnično in idealizirano zračno režo.

$S_0 = S\cdot k \qquad k > 1$

### NADOMESTNO VEZJE VARILNEGA TRANSFORMATORJA

[Figure: magnetic circuit with top node $V_m$ and grounded bottom node ("ozemljimo"). Left branch: $R_{m1}$ in series with source $\Theta_1 = N_1I_1$ (+ on top). Middle branch: $R_{m3}$ in series with $R_{m0}$. Right branch: $R_{m2}$ in series with source $\Theta_2 = N_2I_2$ (- on top, + at the bottom), so the node between $R_{m2}$ and the source is at $(-\Theta_2)$. Fluxes $\Phi_{m1}$, $\Phi_{m2}$, $\Phi_{m3}$ all flow out of node $V_m$.]

Pozitivna polariteta je v smeri poganjanja magnetnega pretoka.

Uporabimo metodo spojiščnih potencialov.

$$\Phi_{m1} = \frac{V_m - \Theta_1}{R_{m1}}$$

$$\Phi_{m2} = \frac{V_m + \Theta_2}{R_{m2}}$$

$$\Phi_{m3} = \frac{V_m}{R_{m3} + R_{m0}}$$

$$\Phi_{m1} + \Phi_{m2} + \Phi_{m3} = 0 \;\Rightarrow\; V_m$$

## p44

### NELINEARNA MAGNETNA VEZJA

2) MAGNETIK Z DEVIŠKO/NELINEARNO KRIVULJO

3) MAGNETIK S HISTEREZNO ZANKO

**2)** Vzamemo magnetno vezje z eno samo zanko in enim samim pretokom.

[Figure: rectangular core with winding N, current I on the left leg, flux $\Phi$, mean length $l_s$, air gap $\delta$ in the right leg. Equivalent circuit: source $\Theta_g$ (+ on top) in series with $R_m$ (voltage $\Theta_{Fe}$, "NELINEARNO JEDRO", saturating B–H curve) and $R_{m0}$ (voltage $\Theta_{zr}$, "LINEARNA ODVISNOST", $B = \mu_0 H$).]

GRAFIČNO REŠEVANJE

Napetostni enačbi v modelnem vezju $\Theta_{Fe} = \Theta_g - R_{m0}\Phi$ ustreza premica z nagibom $-G_0 = -\frac{1}{R_0}$

($R_{m0}$: notranja upornost gen.)

[Figure: graph of $\Phi, B$ against $\Theta, H, I$. The generator line (slope set by $R_0$) goes from $\Theta_g/R_{m0}$ on the vertical axis to $\Theta_g$ on the horizontal axis. The curve of the nonlinear load ("nelinearno breme", followed "pri povečevanju toka") crosses it at the operating point D ($\Theta_D$, $\Phi_D$). On the horizontal axis, from 0 to $\Theta_D$ is $\Theta_{Fe}$ and from $\Theta_D$ to $\Theta_g$ is $\Theta_{zr}$.]

- $\Theta_{Fe}$: padec magnetne napetosti na železu
- $\Theta_{zr}$: padec magnetne napetosti na zračni reži

**3)**
- če je i harmoničen
- sta tudi H in $\Theta$ harmonična

[Figure: hysteresis loop in $\Phi, B$ against $\Theta, H, I$, run counter-clockwise. Generator lines through $\Theta_{g\,max}$ and $-\Theta_{g\,max}$ on the horizontal axis touch the loop at its two tips, the operating points D.]

## p45

### TRAJNI MAGNETI

Trajni magnet je običajno iz feromagnetne snovi. Ko takšno snov položimo v magnetno polje, se Weissove domene orientirajo, vzpostavi se magnetizacija.

[Figure: bar magnet. Inside: $\vec B$ and $\vec M$ point left, $\vec H$ points right. Outside on the left: $\vec B$ points left, $\vec M = 0$, $\vec H = \vec B/\mu_0$ points left. A dashed closed path goes through the magnet and back outside, with $\oint_{\mathcal{L}} \vec H\cdot d\vec l = N\cdot I = 0$.]

$\vec H$ nasprotuje $\vec B$ ⇒ trajni magnet je generator

Magnetno polje $\vec B$ znotraj in zunaj trajnega magneta ima isto smer. To vemo iz mejnega pogoja.

Magnetna poljska jakost $\vec H$ je zunaj zelo predvidljiva $\vec H = \frac{\vec B}{\mu_0}$. Če končamo magnetenje oz. izključimo magnetilni tok, bomo imeli $\oint_{\mathcal{L}} \vec H\cdot d\vec l = N\cdot I = 0$ ⇒ poljska jakost nasprotuje polju.

[Figure: electric analogy, a source and a resistor in one loop with current I. In the source $\vec E$ (down) opposes $\vec J$ (up); in the resistor $\vec J$ and $\vec E$ both point down, voltage U with + on top.]

[Figure: graph of $B, \Phi$ against $H, I, \Theta$ for a hard magnetic material ("TRDOMAGNETNI MATERIAL"); the curve near the vertical axis is replaced by a slightly rising straight line ("linearizirano"), $\Phi$ = konst. Equivalent circuit: flux source $\Phi$ = konst. (arrow up) connected to $R_m$.]

Če lineariziramo karakteristiko trdomagnetnega materiala, imamo konstanten magnetni pretok. Ker ima premica naklon, to pomeni, da nimamo idealnega tokovnega generatorja. ($\Phi$ = konst → tokovni gen.)
Generator ima neko notranjo upornost.

## p46

# Elektrodinamika

Znotraj dinamičnih razmer moramo opraviti dve reviziji:

- $\oint_{\mathcal{L}} \vec E\cdot d\vec l = 0 \quad \left(= -\frac{d\Phi_{\mathcal{L}}}{dt}\right)$ — FARADAYEVA KOREKCIJA (1831)
- $\oint_{\mathcal{L}} \vec H\cdot d\vec l = \int_A \vec J\cdot d\vec a \quad \left(+\int_A \frac{\partial\vec D}{\partial t}\cdot d\vec a\right)$ — MAXWELLOVA KOREKCIJA (1873)

### GIBANJE PREVODNIKA V MAGNETNEM POLJU

Prevodnik se nahaja v lokalno homogenem magnetnem polju. Kaj lahko rečemo v okviru elektromagnetike?

[Figure: upright oval conductor moving right with velocity $\vec w$ in a field $\vec B$ pointing into the page. Inside, $\vec w\times\vec B = \vec E_{ind}$ points up and $\vec E_{sta}$ points down; + charge e is pushed up, -e down, so + gathers at the top and - at the bottom. Outside, the lines of $\vec E_{sta}$ run from the top to the bottom.]

Hkrati z gibanjem prevodnika, se gibajo tudi naboji v njem. Na njih deluje magnetna sila $(\pm)e\vec w\times\vec B$. Sila na protone je usmerjena navzgor, na elektrone pa navzdol. Prevodniku se zgodi INFLUENCA. Influirani naboji povzročajo statično električno polje, ki kompenzira sili $\vec w\times\vec B$. V prevodniku se vzpostavi ravnovesje:

$$-e(\vec E + \vec w\times\vec B) = 0$$

$$\vec E + \vec w\times\vec B = 0$$

Nastopi dilema!
Notranji opazovalec, ki se giblje skupaj s prevodnikom, vidi mirujoče naboje, na katere magnetno polje ne more delovati. Premik nabojev v prevodniku se zgodi zaradi inducirane električne poljske jakosti $\vec E_{ind}$.

### LINEARNI GENERATOR

Novo spoznanje želimo inženirsko izkoristiti.

[Figure: two horizontal rails, the upper charged + and the lower -, with a conducting rod sliding right at velocity $\vec w$; $\vec B$ points into the page. Rod ends: B (top, +) and A (bottom, -). Left rail ends: C (top) and D (bottom) with voltage u (+ at C) and a capacitor connected. In the rod $\vec w\times\vec B$ points up and $\vec E_{sta}$ down; between the rails $\vec E_{sta}$ points from top to bottom.]

## p47

Med vodili priključimo kondenzator. Plošči se bosta naelektrili z nabojema $\pm Q$. Proces influence se "razširi" od vodil do plošč kondenzatorja.

Točke A, B, C in D označujejo značilna mesta linearnega generatorja

$$\oint_{\mathcal{L}} \vec E\cdot d\vec l = \underbrace{\int_A^B \vec E\cdot d\vec l}_{-\int_A^B(\vec w\times\vec B)\cdot d\vec l\;(wBl)} + \underbrace{\int_B^C \vec E\cdot d\vec l}_{\sim 0} + \underbrace{\int_C^D \vec E\cdot d\vec l}_{u} + \underbrace{\int_D^A \vec E\cdot d\vec l}_{\sim 0} = 0$$

($\sim 0$: v vodilih sta inducirana in statična električna poljska jakost enaki 0.)

$$\Rightarrow\; u = wBl = u_{ind}$$

- v palici: $\vec E_{ind} = \vec w\times\vec B,\ \vec E_{sta} = -\vec E_{ind} = -\vec w\times\vec B,\ \vec E = 0$
- v vodilih: $\vec E_{ind} = 0,\ \vec E_{sta} = 0,\ \vec E = 0$
- drugod: $\vec E \neq 0,\ \vec E_{ind} = 0,\ \vec E_{sta} \neq 0$

### OBREMENJEN LINEARNI GENERATOR

Upor je priključen med vodili. Napetost na njem je tolikšna, kot je bila prej na kondenzatorju $u_R = wBl$. Inducirani tok i v zanki je $i = wBl/R$. Hkrati s tem deluje na palico v levo usmerjena (zaviralna) magnetna sila $\vec F_m = i\vec l\times\vec B$. Zunanja sila mora biti v ravnovesju z magnetno.

$$\vec F_z + \vec F_m = 0$$

[Figure: rails (upper +, lower -) a distance l apart, $\vec B$ into the page, rod moving right with $\vec w$. Current i flows up through the rod, right along the upper rail and down through resistor R on the right (voltage u from top to bottom, "TERMIČNI UČINEK"). On the rod $\vec F_m$ points left and $\vec F_z$ right. A dashed rod shows a later position.]

V bremenu se sprošča toplota z močjo $p_J = u\cdot i$ (u je $u_{ind}$)

Sila vleče palico s hitrostjo w in dela z močjo $p_z = \vec F_z\cdot\vec w$

$$p_z = \vec F_z\cdot\vec w = i\,lBw = i\cdot u_{ind} \qquad (lBw = u_{ind})$$

$$p_z = p_J$$

Ta preprost primer pokaže na bistvo elektromagnetike:
ELEKTROMAGNETNI SISTEM ZELO "ELEGANTO" POVEŽE NEELEKTROMAGNETNE SISTEME

## p48

$$u = u_{ind} = wBl = \underbrace{\frac{x(t) - x(t+\delta t)}{\delta t}}_{w} Bl = \frac{x(t)Bl - x(t+\delta t)Bl}{\delta t} = \frac{\Phi(t) - \Phi(t+\delta t)}{\delta t}$$

(števec: $-[\Phi(t+\delta t) - \Phi(t)]$)

$\delta t \to 0$:

$$u = -\lim_{\delta t\to 0}\frac{\Phi(t+\delta t) - \Phi(t)}{\delta t} = -\frac{d\Phi}{dt}$$

$$u_{ind} = -\frac{d\Phi}{dt}$$

Enačba se nanaša na kakršnokoli spremembo magnetnega pretoka v zanki.

1. TRANSFORMATORSKI NAČIN
2. GIBALNI NAČIN

$$u_{ind} = \underbrace{-\int_{A(t)}\frac{\partial\vec B}{\partial t}\cdot d\vec a}_{\text{TRANSF.}} + \underbrace{\oint_{\mathcal{L}(t)}(\vec w\times\vec B)\cdot d\vec l}_{\text{GIB.}}$$

LENZ:

[Figure: two conducting rings crossed by an external flux $\Phi_{tuji}$ pointing up. Left: $\Phi'_{tuji} > 0$; the induced current $i_{ind}$ (arrow to the left on the front side) makes a flux $\Phi_{ind}$ that opposes the increase, "ZAVIRA POVEČEVANJE". Right: $\Phi'_{tuji} < 0$; $i_{ind}$ flows the other way (to the right on the front side) and $\Phi_{ind}$ opposes the decrease, "ZAVIRA ZMANJŠEVANJE".]

### FARADAYEV GENERATOR

Izhajamo iz linearnega generatorja, in sicer tako, da imamo dva krožna vodila in palico

$\vec w = (0, w_\varphi, 0)$

$d\vec l = (d\rho, 0, 0)$

$\vec B = (B_x, B_y, B_z)$

[Figure: two concentric circular rails with a radial rod between them, turning in the direction $\varphi$ with velocity $\vec w$, axis z. $\vec w\times\vec B$ points outwards along the rod, so the outer rail is + and the inner one -. A side sketch shows a slanted $\vec B$ with its component $B_z$.]

## p49

Hitrost je na vsakem koščku

Napetost med vodili:

$$u = u_{ind} = \int_a^b(\vec w\times\vec B)\cdot d\vec l = \int_a^b\underbrace{(d\vec l\times\vec w)}_{\vec e_z\,\omega\rho\,d\rho}\cdot\vec B = \int_a^b B_z\,\omega\rho\,d\rho = \frac{\omega B_z}{2}(b^2 - a^2)$$

(ENOSMERNA NAPETOST)

DISK POLMERA l:

$$u = \frac{\omega B_z b^2}{2} = \frac{2\pi f B_z b^2}{2} = f\,\Phi_{diska}$$

[Figure: disk of radius l turning with frequency f in a field $\vec B$ pointing up, flux $\Phi$ through the disk. A voltmeter V has sliding contacts on the disk, between the centre and the rim.]

→ s pomikanjem drsnih priključkov med obodom in središčem diska moremo izbirati vrednost generirane napetosti med vrednostma $\pm f\Phi$.

Za inducirano napetost sta pomembni frekvenca vrtenja in magnetni pretok, ki "prečka" disk

$$u_{ind} = f\cdot\Phi_{diska}$$

DOGOVOR:

Označevanje inducirane napetosti v sklenjeni zanki izvajamo v matematično pozitivnem smislu glede na smer fluksa.

[Figure: loop crossed by flux $\Phi$ pointing up; the arrow of $u_{ind}$ runs counter-clockwise (to the right on the front side).]

$$u_{ind} = -\frac{d\Phi}{dt}$$

- $\frac{d\Phi}{dt}$: SPREMEMBA PRETOKA
- minus: POSLEDICA LENZOVEGA PRAVILA IN DOGOVORA

[Figure: two loops with flux $\Phi$ pointing up. Left, $\frac{d\Phi}{dt} > 0$: the actual induced voltage and current i ("$u_{ind}$, dejanska") run opposite to the agreed arrow of $u_{ind}$ ("SE OZNAČI KOT PRAVI DOGOVOR"); the flux of the induced current inside the loop points into the page ⊗, outside ⊙. Right, $\frac{d\Phi}{dt} < 0$: the current runs along the agreed direction; its flux is ⊙ inside the loop and ⊗ outside.]

## p50

### DRUGA MAXWELLOVA ENAČBA

Zajema Faradayev izsledek. Maxwell jo je kot prvi zapisal v tej obliki.

$$u_{ind} = -\frac{d\Phi}{dt}$$

Vemo:

$$\Phi = \int_A \vec B\cdot d\vec a$$

$$u_{ind} = \oint_{\mathcal{L}} \vec E_{ind}\cdot d\vec l$$

[Figure: circular area A with boundary $\mathcal{L}$, run counter-clockwise, $\vec B$ pointing up through it, and $\vec E_{ind}$ tangent to the boundary.]

Združimo zgornje enačbe in dobimo:

$$\oint_{\mathcal{L}} \vec E_{ind}\cdot d\vec l = -\frac{d}{dt}\int_A \vec B\cdot d\vec a$$

To enačbo moremo sprejeti kot temeljno posplošitev lastnosti polja $\vec E$, ki v časovno spremenljivem polju postane vrtinčno.

$$\oint_{\mathcal{L}} \vec E_{ind}\cdot d\vec l \neq 0$$

### VRTINČNI TOKI, IZGUBE, LAMELIRANJE

- Vzemimo feromagnetni steber krožnega prereza s krožnim koncentričnim ovojem.

[Figure: top view of a round core with flux $\Phi$ out of the page and a concentric circular turn around it. $\vec E_{ind}$ is tangent to the turn everywhere (counter-clockwise), perpendicular to the radius; $\vec J, i$ flow along the turn in the same direction.]

Tokova gostota je enaka:

$$\vec J = \gamma\underbrace{(\vec E_{sta} + \vec E_{ind})}_{\text{REZULTIRAJOČE POLJE } \vec E}$$

Zapis je soroden Ohmovem zakonu, kjer vlogo $\vec E_g$ prevzema $\vec E_{ind}$ in žene tokovo gostoto oz. tok. Induciran tok nima druge "izbire", kot da teče vzdolž ovoja. Zaradi rotacijske simetrije bi moral biti $\vec E_{sta}$ enak po celotnem obodu, kar ne more biti, saj je statično polje enako 0.

## p51

- feromagnetni steber krožnega prereza s kvadratno zanko

[Figure: top view of a round core with flux $\Phi$ out of the page inside a square conducting loop, current counter-clockwise. At a point on the bottom side $\vec E_{ind}$ is perpendicular to the radius (slanting down and right), $\vec E_{sta}$ points up, and their sum $\vec E$ lies along the conductor, like $\vec J$. Near the point, surface charge is - on the inner edge and + on the outer edge.]

Prosti elektroni iz prevodnika se razporedijo po površini tako, da je sumarno polje $\vec E$ v smeri toka. Inducirano polje je krožnosimetrično, tokova gostota je vzdolž konture.

⇒ Ko nimamo krožnosimetričnega sistema, se pojavi statično polje $\vec E_{sta}$, ki je posledica separacije nabojev. Ta separacija se pa zgodi zaradi induciranega polja $\vec E_{ind}$.

UKREPI ZA PREPREČEVANJE VRTINČNIH TOKOV

**1. LAMELIRANJE**

Lameliranje se izvaja iz tankih plošč jekla, ki jih po površini prelakirajo.

[Figure: round core cross-section cut into thin parallel sheets; 90% Fe, 10% laka. Note: "VRTINČNI TOKI SO OMEJENI LE ZNOTRAJ LAMEL".]

**2. HLAJENJE**

## p52

### TRANSFORMATORSKA IN GIBALNA INDUCIRANA NAPETOST

Predstavljamo si inkrementalen premik zanke $\mathcal{L}$ v magnetnem polju.

[Figure: a loop at time $t_1$ (contour $\mathcal{L}_1$, area $A_1$, point $T_1$) and at $t_2 = t_1 + dt$ (contour $\mathcal{L}_2$, area $A_2$, point $T_2$). The element $d\vec l$ of the contour moves by $\vec v\,dt$.]

Izberemo si dva vzporedna trenutka $t_1$ in $t_2 = t_1 + dt$. V času dt se vsak diferencial $d\vec l$ zanke $\mathcal{L}$ premakne s svojo hitrostjo $\vec v$ v novo lego – opiše pot $\vec v\cdot dt$.

Zanima nas časovni odvod fluksa:

$$u_{ind} = -\frac{d\Phi}{dt} = -\frac{d}{dt}\int_{A(t)}\vec B\cdot d\vec a$$

Do iskanega časovnega odvoda pridemo z limito:

$$\frac{d}{dt}\int_{A(t)}\vec B\cdot d\vec a = \lim_{dt\to 0}\frac{1}{dt}\left(\int_{A_2}\vec B(T_2,t_2)\cdot d\vec a - \int_{A_1}\vec B(T_1,t_1)\cdot d\vec a\right)$$

Iz matematike vemo:

$$y(x+h) = y(x) + h\,y'(x) \quad\text{(PRI MAJHNEM } h)$$

$$\vec B(T_2,t_2) = \vec B(T_2,t_1) + dt\,\frac{d\vec B(T_2,t_1)}{dt} \qquad (t_2 = t_1 + dt)$$

Vnesemo v zgornjo enačbo:

$$\frac{d}{dt}\int_{A(t)}\vec B\cdot d\vec a = \int_{A_1(t)}\frac{d\vec B}{dt}\cdot d\vec a + \lim_{dt\to 0}\frac{1}{dt}\Big(\underbrace{\int_{A_2}\vec B(T_2,t_1)\cdot d\vec a}_{\text{PRETOK SKOZI } A_2 \text{ OB ČASU } t_1} - \underbrace{\int_{A_1}\vec B(T_1,t_1)\cdot d\vec a}_{\text{PRETOK SKOZI } A_1 \text{ OB ČASU } t_1}\Big)$$

RAZLIKA PRETOKOV JE ENAKA $d\Phi = \Phi_{pl}$

$$d\Phi = \oint_{\mathcal{L}}\vec B(\vec v\,dt\times d\vec l) = -\oint_{\mathcal{L}}(\vec v\times\vec B)\,d\vec l\cdot dt$$

## p53

$$\frac{d}{dt}\int_A\vec B\cdot d\vec a = \int_A\frac{d\vec B}{dt}\cdot d\vec a - \oint_{\mathcal{L}}(\vec v\times\vec B)\cdot d\vec l$$

$$u_{ind} = -\int_A\frac{d\vec B}{dt}\cdot d\vec a + \oint_{\mathcal{L}}(\vec v\times\vec B)\cdot d\vec l$$

- prvi člen: TRANSFORMATORSKA INDUCIRANA NAPETOST – Posledica spreminjanja fluksa skozi mirujočo zanko
- drugi člen: GIBALNA INDUCIRANA NAPETOST – Posledica gibanja zanke v magnetnem polju

### MAGNETNI SKLEP

Do sedaj smo se ukvarjali z eno zanko krožne ali pravokotne oblike.

Večje število ovojev:

[Figure: coil of N turns with flux into the page.]

$\Psi = N\cdot\Phi$ → MAGNETNI SKLEP JE VSOTA S KONTURO $\mathcal{L}$ OBJETEGA FLUKSA

[Figure: figure-eight loop; the left part encloses $\Phi_1$ out of the page, the right part $\Phi_2$ into the page.]

$$\Psi = \Phi_1 - \Phi_2$$

[Figure: conductor $\mathcal{L}$ wound 4 times around a column with flux $\Phi$ pointing up.]

$$\Psi = 4\cdot\Phi$$

[Figure: conductor $\mathcal{L}$ wound 4 times around the left column (flux $\Phi_1$ up) and then 2 times in the opposite sense around the right column (flux $\Phi_2$ up).]

$$\Psi = 4\cdot\Phi_1 - 2\cdot\Phi_2$$

## p54

### INDUCIRANA NAPETOST V ODPRTIH ZANKAH

- Imamo pravokotno prevodno zanko, ki objema feromagnetni steber s fluksom $\Phi(t)$. Prevodna zanka je sestavljena iz dveh materialov.

[Figure: rectangular loop around flux $\Phi$ into the page; $u_{ind}$, $E_{ind}$ and $i_{ind}$ run clockwise. Most of the loop is copper (Cu), a short part of the right side is carbon (C).]

- C – SLABŠI PREVODNIK → večji padec napetosti
- Cu – BOLJŠI PREVODNIK → zanemarljiv padec napetosti

Pri prehajanju tokove gostote iz enega v drug prevodnik se pojavi presežek elektrine: (+) elektrina pri prehodu iz boljšega v slabši prevodnik.

[Figure: layers Cu | C | Cu with $\vec J$ flowing right; + charge on the first boundary (Cu to C), - charge on the second (C to Cu).]

Mejni pogoj:

$$J_n\left(\frac{\varepsilon_1}{\gamma_1} - \frac{\varepsilon_2}{\gamma_2}\right) = \sigma$$

⇒ Na ogljiku se pojavi neka napetost $u_2$.

Naredimo prekinitev na zanki.

NAPETOSTNI VIR

[Figure: the same loop with a gap on the right side instead of the carbon; flux $\Phi$ into the page, $u_{ind}$ and $E_{ind}$ clockwise, $i, \vec J$ marked with an arrow to the left on the bottom side. At the gap the upper terminal is + and the lower -; $u_2$ points down (from + to -), u points up.]

$$u_2 = u_{ind} = -u$$

Na sponkah je celotna napetost $u_2$, ki je enaka inducirani napetosti.

[Figure: source analogy. Inside the source $\vec E_g$ points up and the force $\vec F_g$ pushes the + charge up; the upper terminal is +, the lower -, outside $\vec E$ points down and the voltage U goes from top to bottom.]

## p55

### INDUKTIVNOST

SOLENOID

[Figure: solenoid with two terminals and a point T inside it, where the field is $\vec B(T)$.]

Izpostavimo lastnost linearnosti. Ta se kaže v tem, da so gostota magnetnega pretoka, magnetni pretok, po novem pa tudi sklep, sorazmerni toku I, ki to polje povzroča.

$I_{lin} \to B(T) \to \Phi_{lin} \to \Psi$: LINEARNA ZVEZA (za neferomagnetike)

LINEARIZIRAMO ZVEZO (za feromagnetike)

[Figure: curve made of two straight segments, a steep one from the origin and then a nearly flat one.]

Kadar je linearnost strukture zagotovljena, ji lahko definiramo induktivnost.

$$L = \frac{\Psi}{I}$$

INDUKTIVNOST

$$u_{ind} = -L\cdot\frac{di}{dt} \quad\to\text{ GENERATORSKO OZNAČEVANJE}$$

ZVEZA MED NAPETOSTJO IN TOKOM NA TULJAVI

- $\{i = C\cdot\frac{du}{dt}\}$
- $\{u = R\cdot i\}$
- $u = L\cdot\frac{di}{dt}$ → BREMENSKO OZNAČEVANJE NAP.

[Figure: coil L with current i flowing down and voltage u pointing the same way, down.]

### LASTNA IN MEDSEBOJNA INDUKTIVNOST

Vzemimo v prostoru dve zanki ($\mathcal{L}_1$ in $\mathcal{L}_2$) s tokoma $i_1$ in $i_2$. Magnetne lastnosti medija so linearne.

[Figure: two loops $\mathcal{L}_1$ and $\mathcal{L}_2$ side by side, fed by current sources $i_1$ and $i_2$; the field lines of each loop pass through it and some also link the other loop.]

## p56

Tok $i_1$ povzroča magnetno polje. Nekaj polja se zaključuje skozi svojo zanko, del polja zaide skozi drugo zanko.

Magnetni sklep prve zanke ($\Psi_1$):

$$\Psi_1 = \Psi_1^{(1)} + \Psi_1^{(2)}$$

Magnetni sklep druge zanke ($\Psi_2$):

$$\Psi_2 = \underbrace{\Psi_2^{(1)}}_{\text{PRISPEVEK SOSEDNJEGA TOKA } i_1} + \underbrace{\Psi_2^{(2)}}_{\text{PRISPEVEK LASTNEGA TOKA } i_2}$$

Opredelimo štiri koeficiente:

$$\frac{\Psi_1^{(1)}}{i_1} = L_{11},\quad \frac{\Psi_1^{(2)}}{i_2} = L_{12},\quad \frac{\Psi_2^{(1)}}{i_1} = L_{21},\quad \frac{\Psi_2^{(2)}}{i_2} = L_{22}$$

$L_{11}, L_{22}$ – LASTNI INDUKTIVNOSTI

$L_{12}, L_{21}$ – MEDSEBOJNI INDUKTIVNOSTI

Inducirana napetost v prvi zanki:

$$u_{ind1} = -L_{11}\cdot\frac{di_1}{dt} - L_{12}\cdot\frac{di_2}{dt}$$

Inducirana napetost v drugi zanki:

$$u_{ind2} = -L_{21}\cdot\frac{di_1}{dt} - L_{22}\cdot\frac{di_2}{dt}$$

### POSPLOŠITEV NA N-ZANK

Magnetni sklep k-te zanke bi pisali kot vsoto,

$$\Psi_k = \sum_{j=1}^N\Psi_k^{(j)} = \sum_{j=1}^N L_{kj}\cdot i_j$$

Inducirana napetost v k-ti zanki:

$$(u_{ind})_k = -\frac{d\Psi_k}{dt} = -\sum_{j=1}^N\frac{d\Psi_k^{(j)}}{dt} = -L_{kk}\cdot\frac{di_k}{dt} - \sum_{\substack{j=1\\ j\neq k}}^N L_{kj}\cdot\frac{di_j}{dt}$$

($L_{kk}$ – LASTNA INDUKTIVNOST, $L_{kj}$ – MEDSEBOJNE INDUKTIVNOSTI)

MATRIKA INDUKTIVNOSTI

$$L = \begin{bmatrix} L_{11} & \cdots & L_{1N}\\ L_{21} & & L_{2N}\\ \vdots & & \vdots\\ L_{N1} & & L_{NN}\end{bmatrix}$$

(diagonala: LASTNE INDUKTIVNOSTI)

## p57

**ZGLED: INDUKTIVNOST NAVITIJ TRANSFORMATORJA**

[Figure: rectangular core with cross-section S and permeability $\mu_0\mu_r = \mu$. Left leg: winding $N_1$ fed by current source $i_1$; right leg: winding $N_2$ with current $i_2$ flowing out to the right, through a source pointing down. $\Psi_1$ and $\Psi_2$ both point up in their legs; the core flux $\Phi$ goes up the left leg and then right. Equivalent circuit: source $N_1 i_1$ (+ on top) on the left, $R_m$ with flux $\Phi$ flowing right, source $N_2 i_2$ (+ on top) on the right.]

$$\Phi = \frac{N_1 i_1 - N_2 i_2}{R_m}$$

$$\Psi_1 = N_1\cdot\Phi = \frac{N_1^2}{R_m}\cdot i_1 - \frac{N_1N_2}{R_m}\cdot i_2$$

$$\Psi_2 = N_2\cdot(-\Phi) = -\frac{N_1N_2}{R_m}\cdot i_1 + \frac{N_2^2}{R_m}\cdot i_2$$

$L_{11} = \frac{N_1^2}{R_m},\ L_{22} = \frac{N_2^2}{R_m}$ – LASTNI INDUKTIVNOSTI (sorazmerni s kvadratom ovojev)

$$L = \frac{N^2}{R_m} \qquad L_{ii} > 0$$

MEDSEBOJNI INDUKTIVNOSTI

$$L_{12} = -\frac{N_1N_2}{R_m} \qquad L_{ij} > 0 \text{ ali } < 0$$

Medsebojna induktivnost je pozitivna, če se magnetna pretoka para tuljav podpirata.

$$L_{12} = L_{21}$$

K definiciji medsebojne induktivnosti lahko dodamo lepo lastnost linearnih sistemov – VZAJEMNOST.

SKLOPNI FAKTOR

Govori o stopnji magnetne povezanosti med dvema zankama (navitjema, tuljavama)

$$k^2 = \frac{L_{12}\cdot L_{21}}{L_{11}\cdot L_{22}}$$

- $k = 0$: zanki sta magnetno nepovezani.
- $k = 1$: idealen sklop bo takrat, ko bo magnetni pretok ene zanke v celoti dosegel drugo.

## p58

### DILEME PRI DOLOČANJU INDUKTIVNOSTI

**1) KOŽNI EFEKT**

Je sopoten pojav pri vodenju izmeničnih tokov. Takšni toki – še posebno toki visokih frekvenc – se po prerezu vodnika razporede izrazito neenakomerno.

[Figure: round conductor cross-section with a shaded outer layer of thickness d.]

Ob površini prereza je gostota toka večja kot v sredini. IZRIV TOKA.

Večina toka teče po določeni globini, ki se imenuje udorna globina

$$d = \sqrt{\frac{2}{\omega\mu\varepsilon\,[?]}}$$

pri 50 Hz → d = 9,6 mm

pri 5 kHz → d = 1 mm

**2) DVOVOD**

Kateri fluks je pravšnji?

[Figure: two parallel round conductors of radius a, centres a distance d apart. Three possible contours between them give different fluxes: $\Phi_1$ (centre to centre), $\Phi_2$ (between the inner edges), $\Phi_3$ (between two arbitrary points, slanted).]

Odločili se bomo za povprečje pretokov skozi vse možne konture.

$$L = \frac{\langle\Phi\rangle}{i}$$

Po izpeljavi dobimo:

$$L = \frac{\mu_0 l}{\pi}\left(\frac14 + \ln\frac da\right)$$

### MEDSEBOJNE INDUKTIVNOSTI DVOVODOV

[Figure: cross-section of two two-wire lines. Upper line: left wire ⊗, right wire ⊙. Lower line (current $i_2$): left wire ⊙, right wire ⊗. Distances: p = upper left to lower left, r = upper left to lower right, q = upper right to lower left, s = upper right to lower right. Through the lower line $\Phi_2^{(2)}$ points up and $\Phi_2^{(1)}$ points down.]

$$L_{21} = -\frac{\Phi_2^{(1)}}{i_1} = -\frac{\mu_0 i_1 l}{2\pi i_1}\cdot\ln\frac{r\cdot q}{p\cdot s}$$

## p59

$$L_{21} = -\frac{\mu_0 l}{2\pi}\cdot\ln\frac{r\cdot q}{p\cdot s}$$

(minus: ker je referenčna smer fluksa usmerjena navzgor)

### TULJAVA KOT STRNJEN ELEMENT

Čas je, da prevodni zanki s pripadajočo induktivnostjo priredimo ekvivalentni element električnih vezij.

[Figure: loop $\mathcal{L}$ with N turns and a source $u_g$ ($E_g$, arrow up, + on top); current i clockwise, $\vec E$ and $\vec J$ along the wire, flux $\Phi$ pointing down through the turns.]

Gostota toka ($\vec J$) je določena z razširjenim Ohmovim zakonom:

$$\vec J = \gamma(\vec E + \vec E_g)\;/:\gamma \qquad \vec E_g \to \text{gonilna jakost vira}$$

$$\frac{\vec J}{\gamma} = \vec E + \vec E_g$$

Integral električne poljske jakosti vzdolž zanke:

$$\oint_{\mathcal{L}}\vec E\cdot d\vec l = \underbrace{\oint_{\mathcal{L}}\frac{\vec J}{\gamma}\cdot d\vec l}_{R\cdot i\text{ padec napetosti}} - \underbrace{\oint_{\mathcal{L}}\vec E_g\cdot d\vec l}_{u_g} = -\underbrace{\frac{d\Psi}{dt}}_{L\cdot i'\text{ inducirana napetost}} \qquad (\Psi = N\cdot\Phi)$$

V členih prepoznavamo lastnosti električnega vezja.

[Figure: REALNA TULJAVA – two terminals with R and L in series, current i, voltages $R\cdot i$ and $L\cdot i'$.]

$$u_g = R\cdot i + L\cdot i'$$

- $R\cdot i$ → padec napetosti zaradi izgubne upornosti zanke
- $L\cdot i'$ → padec napetosti zaradi časovne spremembe magnetnega sklepa v zanki
- R → upornost navitja žice

## p60

[Figure: IDEALNA TULJAVA – coil L with current i flowing down and voltage $L\cdot i'$ pointing down.]

$$u = L\cdot\frac{di}{dt}$$

IDEALNA TULJAVA

- upor R, tok i: $u = R\cdot i$
- kondenzator C, tok i: $i = C\cdot u'$
- tuljava, tok i: $u = L\cdot i'$

### MODELNO VEZJE DVEH MAGNETNO SKLOPLJENIH TULJAV

Vzemimo dve prevodni zanki (navitji) z znanimi induktivnostmi. Lastno magnetno polje prvega navitja seže tudi do drugega, pravimo, da so navitja med seboj magnetno sklopljena.

[Figure: two loops side by side. Left $\mathcal{L}_1$: source $u_{g1}$ (+ on top), current $i_1$ clockwise, $\gamma_1$, $R_1$, $\vec J_1$. Right $\mathcal{L}_2$: source $u_{g2}$ (+ on top), current $i_2$ counter-clockwise, $\gamma_2$, $R_2$, $\vec J_2$. Some field lines link both loops.]

$$\vec J_1 = \gamma_1(\vec E_1 + \vec E_{g1})$$

$$\vec J_2 = \gamma_2(\vec E_2 + \vec E_{g2})$$

$$\oint_{\mathcal{L}_1}\vec E_1\cdot d\vec l = \underbrace{\oint_{\mathcal{L}_1}\frac{\vec J_1}{\gamma_1}\cdot d\vec l}_{R_1\cdot i_1} - \underbrace{\oint_{\mathcal{L}_1}\vec E_{g1}\cdot d\vec l}_{u_{g1}} = -\underbrace{\frac{d\Psi_1}{dt}}_{L_{11}\cdot i_1' + L_{12}\cdot i_2'}$$

Magnetni sklep je za razliko od prej posledica prvega in drugega toka.

$$R_1\cdot i_1 + L_{11}\cdot i_1' + L_{12}\cdot i_2' = u_{g1}$$

$$R_2\cdot i_2 + L_{21}\cdot i_1' + L_{22}\cdot i_2' = u_{g2}$$

## p61

**MODELNO VEZJE 1:**

[Figure: two loops. Left: source $u_{g1}$ (+ on top), $R_1$, coil $L_{11}$, current $i_1$ flowing right out of the + terminal. Right: source $u_{g2}$ (+ on top), $R_2$, coil $L_{22}$, current $i_2$ flowing left out of the + terminal. The coils are coupled, $L_{12}=L_{21}$.]

**MODELNO VEZJE 2:**

[Figure: the same two loops without the coupling arrow; in the bottom branch of the left loop a dependent voltage source $L_{12}\cdot i_2'$, in the right loop $L_{21}\cdot i_1'$, both with - on the left and + on the right.]

### DOGOVOR O PIKAH

Novo označevanje:

$$L_{11}=L_1,\qquad L_{22}=L_2,\qquad |L_{12}|=|L_{21}|=M$$

**Če toka "tečeta" v piko, se magnetna pretoka podpirata.**

$L_{12}=L_{21}>0$; PODPIRATA
$L_{12}=L_{21}<0$; NASPROTUJETA

[Figure: the same circuit with coils $L_1$, $L_2$, coupling $M$, dots at the top of both coils; $i_1$ and $i_2$ both enter the dots.]

$$R_1 i_1+L_1 i_1' \oplus M i_2'=u_{g1}$$
$$R\, i_2+M i_1'+L_2 i_2'=u_{g2}$$

(the plus before $M i_2'$ is circled; "R" without the index 2 in the original)

[Figure: the same circuit, dot at the top of $L_1$ and at the bottom of $L_2$.]

$$R_1 i_1+L_1 i_1'-M i_2'=u_{g1}$$

## p62

### SKLOPNI FAKTOR

Definiramo sklopni faktor med j-to in m-to zanko:

[Figure: two separate loops with sources, $\mathcal{L}_j$ and $\mathcal{L}_m$, with orientation arrows.]

$$\boxed{k_{jm}^2=\frac{\Psi_j^{(m)}\cdot\Psi_m^{(j)}}{\Psi_m^{(m)}\cdot\Psi_j^{(j)}}}$$

$$k_{jm}=\frac{|L_{jm}|}{\sqrt{L_{mm}\cdot L_{jj}}}$$

### ZGLED: DVA VZPOREDNA DVOVODA

$i_1=2\,\mathrm{A}\cos(\omega t)$, $\omega=10^4\pi/\mathrm{rad}$ (unit as written)

[Figure: outer two-wire line, spacing $d_1$, resistance $R_1$, fed by a source $u_1$ on the left and loaded with $R_b=100\,\Omega$ on the right. Inside it, symmetrically, an inner two-wire line, spacing $d_2$, resistance $R_2$, shorted on the left and open on the right with voltage $u_2$ and $i_2=0$. Length $l=1$ km.]

$r_0=1$ mm
$\gamma_{Cu}=56\cdot10^6$ S/m
$d_1=40$ cm
$d_2=20$ cm

$$R_1=R_2=\frac{2\cdot l}{\gamma_{Cu}\pi r_0^2}=11{,}4\,\Omega$$

**Lastni induktivnosti dvovoda**

$$L_{11}=\frac{\mu_0 l}{\pi}\left(\frac14+\ln\frac{d_1}{r_0}\right)=2{,}5\text{ mH}$$
$$L_{22}=\frac{\mu_0 l}{\pi}\left(\frac14+\ln\frac{d_2}{r_0}\right)=2{,}22\text{ mH}$$

**Medsebojni induktivnosti dvovoda**

$$L_{12}=L_{21}=\frac{\mu_0 l}{\pi}\cdot\ln\frac{(d_1+d_2)/2}{(d_1-d_2)/2}=0{,}44\text{ mH}$$

## p63

Napetost $u_1$ bo:

$$u_1=(R_1+R_b)i_1+L_{11}\frac{di_1}{dt}+L_{12}\underbrace{\frac{di_2}{dt}}_{0}=(R_1+R_b)i_1+L_{11}\frac{di_1}{dt}$$

Napetost $u_2$ pa:

$$u_2=R_2 i_2+L_{21}\frac{di_1}{dt}+L_{22}\frac{di_2}{dt}=L_{21}\frac{di_1}{dt}$$

V enačbi vnesemo tok $i_g$ in dobimo obe napetosti:

$$u_1=(R_1+R_b)I_g\cos\omega t-\omega L_{11}I_g\sin\omega t$$
$$u_2=-\omega L_{21}I_g\sin\omega t=\underline{\underline{27{,}6\text{ V}\sin\omega t}}$$

(the last result is written without the minus sign in the original)

### ENERGIJA MAGNETNEGA POLJA

Začnimo z modelnim vezjem realne tuljave.

[Figure: series circuit $u_g$, $R$, $L$ with current $i$. Graph of $u_g(t)$: rectangular pulse from 0 to $T$; the current $i$ rises exponentially in it; times $t_1<t_2$ are marked inside the pulse.]

Napetostno enačbo tega vezja zapišemo kot

$$u_g=R i+L i'\quad/\cdot i$$
$$u_g i=R i^2+L i i'\quad/\cdot\int_{t_1}^{t_2}dt$$
$$\underbrace{\int_{t_1}^{t_2}u_g i\,dt}_{A_g(t_1,t_2)}=\underbrace{\int_{t_1}^{t_2}R i^2dt}_{A_J(t_1,t_2)}+\underbrace{\int_{t_1}^{t_2}L i\frac{di}{dt}dt}_{\frac{Li^2(t_2)}{2}-\frac{Li^2(t_1)}{2}}$$

- $A_g(t_1,t_2)$: DELO GENERATORJA
- $A_J(t_1,t_2)$: JOULSKE IZGUBE
- $\frac{Li^2(t_2)}{2}-\frac{Li^2(t_1)}{2}$: ENERGIJA MAGNETNEGA POLJA TULJAVE

**1) $0<t<T$: VKLOP VIRA** (naj je enosmeren)

$$\boxed{A_g(0,T)=A_J(0,T)+\frac L2 I^2}$$

Tok narašča po eksponentni funkciji

**2) $t>T$: IZKLOP VIRA**

Napetostna enačba izgubi vir

$$R i+L i'=0$$
$$\boxed{A_J=\frac L2 I^2}$$

## p64

Povsem očitno je magnetno polje tuljave nekaj takega, kot je električno polje kondenzatorja: tuljava je sistem, ki je sposoben sprejemati in akumulirati magnetno energijo in jo kasneje oddajati.

### ENERGIJA MAGNETNEGA POLJA SKLOPLJENIH TULJAV

[Figure: two loops, $u_{g1}$, $R_1$, $L_{11}$ and $u_{g2}$, $R_2$, $L_{22}$, coupled with $L_{12}$; both sources have + on top.]

$$A_{g1}(t_1,t_2)=A_{J1}(t_1,t_2)+\int_{t_1}^{t_2}(L_{11}i_1'+L_{12}i_2')i_1\,dt$$
$$+\;A_{g2}(t_1,t_2)=A_{J2}(t_1,t_2)+\int_{t_1}^{t_2}(L_{21}i_1'+L_{22}i_2')i_2\,dt$$

Vsota:

$$A_g(t_1,t_2)=A_J(t_1,t_2)+\frac{L_{11}i_1^2}{2}+\frac{L_{12}i_1i_2}{2}+\frac{L_{21}i_1i_2}{2}+\frac{L_{22}i_2^2}{2}$$
$$\boxed{A_g(0,T)=A_J(0,T)+\frac{L_{11}I_1^2}{2}+L_{12}I_1I_2+\frac{L_{22}I_2^2}{2}}$$

### ENERGIJA MAGNETENJA

Shranjena magnetna energija v sistemu tuljav s tokoma $i_1$ in $i_2$ je

$$W_m=\frac12(L_{11}i_1^2+L_{12}i_1i_2+L_{21}i_1i_2+L_{22}i_2^2)$$
$$W_m=\frac12 i_1\underbrace{(L_{11}i_1+L_{12}i_2)}_{\Psi_1}+\frac12 i_2\underbrace{(L_{21}i_1+L_{22}i_2)}_{\Psi_2}$$
$$\boxed{W_m=\frac12 i_1\Psi_1+\frac12 i_2\Psi_2}$$

**POSPLOŠITEV ZA N-TULJAV**

$$\boxed{W_m=\frac12\sum_{k=1}^N i_k\Psi_k=\frac12\sum_{k=1}^N\sum_{j=1}^N L_{jk}i_ji_k}$$
$$\Psi_k=\sum_{j=1}^N\Psi_k^{(j)}=\sum_{j=1}^N L_{jk}i_j$$

## p65

### MAGNETENJE NELINEARNIH STRUKTUR

Tipičen primer je navitje na feromagnetnem jedru z nelinearno krivuljo magnetenja.

[Figure: closed rectangular core with a winding ($N$ turns, wire resistance $R$ (žice)) on the left leg, fed by a voltage source, flux $\Phi$. Arrow "MODELNO VEZJE NELINEARNE STRUKTURE" to a circuit: source, $R$, current $i$, coil with an iron core ("Lamelirano železno jedro") and voltage $\frac{d\Psi}{dt}$ pointing down.]

- **Linearna odvisnost:** imamo linearno zvezo med $B,\Phi,\Psi$ in $i,\Theta,H$

  To linearno zvezo smo srečali v zraku: $B=\mu_0H$

[Figure: $B(H)$ is a straight line through the origin.]

- **Nelinearna odvisnost**

[Figure left: $B,\Phi$ against $i,H$, S-shaped magnetisation curve from 0, "zanemarljivo ozka histerezna zanka". At $t_1$ (steep part) "L zelo visoka", at $t_2$ (saturation, flat tangent) "L majhna"; noted $L=\frac{d\Psi}{dt}$ (as written). Figure right: $B,\Phi$ against $i,H$, wide loop, "histerezna zanka".]

Napetostna enačba bo:

$$u_g=R i+\frac{d\Psi}{dt}\quad/\cdot i$$
$$u_g i=R i^2+i\frac{d\Psi}{dt}$$

- $u_g\cdot i$ → TRENUTNA MOČ VIRA
- $R\cdot i^2$ → JOULSKE IZGUBE NAVITJA
- $i\cdot\frac{d\Psi}{dt}$ → TRENUTNA INTENZIVNOST VLAGANJA ENERGIJE V MAGNETENJE JEDRA

## p66

### ENERGIJSKI VLOŽEK ZA MAGNETENJE

**a) Magnetenje feromagnetnega jedra z deviško krivuljo**

ENERGIJSKI VLOŽEK:

$$\int_{t_1}^{t_2}i\frac{d\Psi}{dt}dt=\int_{\Psi_1}^{\Psi_2}i\,d\Psi=W_m(t_1,t_2)$$

$i_1=i(t_1);\ \Psi_1=\Psi(t_1)$
$i_2=i(t_2);\ \Psi_2=\Psi(t_2)$

[Figure: $\Psi(i)$ virgin curve; the area between the curve and the $\Psi$ axis from $\Psi_1$ to $\Psi_2$ is shaded as $W_m(t_1,t_2)$, with a horizontal strip $d\Psi$. Small side sketch: $\int y\cdot dx$ as vertical strips $dx$ under a curve.]

Energijski vložek je sorazmeren površini lika med magnetilno krivuljo in ordinato.

**b) Magnetenje jedra s histerezno zanko**

[Figure: hysteresis loop $\Psi(i)$. Points: 1 and 7 = upper right tip, 1' = its projection on the $\Psi$ axis, 2 = crossing of the positive $\Psi$ axis, 3 = crossing of the negative $i$ axis, 4 = lower left tip, 4' = its projection on the $\Psi$ axis, 5 = crossing of the negative $\Psi$ axis, 6 = crossing of the positive $i$ axis, 0 = origin. Area 1,1',2 (blue): "energijski vložek se vrne (modra)"; area 4,4',5 (orange): "energijski vložek se vrne (oranžna)"; inside of the loop: "histerezne izgube, energija se nikoli ne vrne!". Second graph: triangular $i(t)$, positive peak at $t_1$, zero at $t_2$, $t_3$ on the negative slope, negative peak at $t_4$, zero at $t_5$, $t_6$ on the rising slope, peak at $t_7$.]

Kaj moremo reči o integralih?

| Integral $\int i\,d\Psi$ | Sorazmeren s ploščino | predznak $i$ | predznak $d\Psi$ | Jedro |
|---|---|---|---|---|
| $t_1\to t_2$ | (1,1',2) | + | - | GEN |
| $t_2\to t_3$ | (2,3,0) | - | - | BREME |
| $t_3\to t_4$ | (3,4,4',0) | - | - | BREME |
| $t_4\to t_5$ | (4,4',5) | - | + | GEN |
| $t_5\to t_6$ | (5,6,0) | + | + | BREME |
| $t_6\to t_7$ | (6,7,1',0) | + | + | BREME |

$\oplus\cdot\ominus<0$: GEN → JEDRO VRAČA ENERGIJO

## p67

[Figure: hysteresis loop $\mathcal{H}$ with the hatched inside labelled "HISTEREZNE IZGUBE". Two arrows lead to: "Mehkomagnetni materiali" (narrow loop) and "Trdomagnetni materiali" (wide loop).]

### MOČ HISTEREZNIH IZGUB

Če je $f$ frekvenca vzbujanja, potem se delovna točka "sprehodi" po zanki $f$-krat; pripadajoča povprečna moč histereznih izgub je s tem takole:

$$P_h=\frac1T\oint_{\mathcal H}i\,d\Psi$$
$$\boxed{P_h=f\oint_{\mathcal H}i\,d\Psi}$$

Računi pokažejo, da so pri 50 Hz te izgube 0,5 W/kg.

### POSLEDICA NELINEARNOSTI

$u,i,p$ razmere v toroidni tuljavi z upoštevanjem histereze feromagnetika.

[Figure: $u,i$ against $\omega t$ (marks 20, 40, 180 degrees). $u(\omega t)$ is a sine half-wave from 0 to 180. $i(\omega t)$ is not a sine: it starts at a negative value, crosses zero between about 20 and 40, then rises slowly, and steeply again towards 180.]

## p68

Na magnetno strukturo imamo priključeno sinusno napetost. Tok, ki ga dobimo, nima sinusne oblike.

⇒ ZELO FIN MEHKOMAGNETNI MATERIAL

[Figure: $\Psi(i)$, a single S-shaped curve through the origin without hysteresis.]

APROKSIMACIJA: $\boxed{i=k\cdot\Psi^3}$

Za funkcijsko odvisnost $\Psi(i)$ si izberemo preprosto analitično funkcijo s katero aproksimiramo magnetilno krivuljo.

$$R=0$$
$$u=\frac{d\Psi}{dt}=U_{gm}\cos\omega t$$
$$\Psi=\frac{U_{gm}}{\omega}\sin\omega t$$
$$i=\underbrace{k\left(\frac{U_{gm}}{\omega}\right)^3}_{C}\sin^3\omega t=C\sin^3\omega t=\frac34C\sin\omega t-\frac14C\sin3\omega t$$

- $\frac34C\sin\omega t$: osnovna komponenta
- $\frac14C\sin3\omega t$: višje harmonska komponenta, posledica nelinearnosti

Amplituda glavnega signala je trikrat večja od višjega harmonika. Prevladuje glavni signal.

### GOSTOTA MAGNETNE ENERGIJE

Govorili bomo o volumski gostoti energije magnetenja.

[Figure: $\Psi(i)$ virgin curve; the area between the curve and the $\Psi$ axis is shaded.]

Energija, ki jo zunanji vir vloži v magnetenje od $t=0$ do $t$, je enaka integralu,

$$W_m(t)=\int_0^t i\,d\Psi$$

## p69

→ $d\Psi=N\,d\Phi=N\,d\vec B\cdot d\vec a$

→ $N i=\oint_{\mathcal L}\vec H\cdot d\vec l$

$$W_m=\int_0^tN i\,d\vec B\cdot d\vec a=\oint_{Vol}\int_0^t\vec H\cdot d\vec B\,dvol$$

(Vol: volumen celotne strukture)

$$\boxed{W_m(t)=\int_{Vol}\left(\int_0^t\vec H\cdot d\vec B\right)dvol}$$

S tem pa smo prišli tudi do gostote energije magnetenja,

$$\boxed{w_m(t)=\int_0^t\vec H\cdot d\vec B}$$

V linearnem prostoru ($\vec B=\mu_0\mu_rH$) zapišemo gostoto magnetne energije kot

$$\boxed{w_m(t)=\int_0^tH\,dB=\int_0^t\frac{B}{\mu_0\mu_r}dB=\frac{B^2}{2\mu_0\mu_r}=\frac{\mu_0\mu_rH^2}{2}}$$

### GIBALNI PROCESI V MAGNETNEM POLJU

**1) AVTONOMEN SISTEM = SISTEM BREZ VIROV**

Gibalne procese v avtonomnih sistemih srečamo pri trajnih magnetih.

[Figure: two cylindrical permanent magnets with magnetisations $\vec M_1$, $\vec M_2$ and field lines $\vec B$ leaving their top faces.]

Vsak magnet zase ima okrog sebe določeno magnetno polje, torej tudi energijo. Magneta strmita k zbližanju. Ko se zbližata, je skupno magnetno polje vektorska vsota; pri tem se spremeni tudi magnetna energija, ki je odvisna od njune medsebojne lege.

$$\boxed{\vec F_m=-\left(\frac{dW_m}{dx},\frac{dW_m}{dy},\frac{dW_m}{dz}\right)}$$
$$W_m=\frac12\int_{Vol}\vec B\cdot\vec H\,dvol$$

## p70

**2) SISTEM Z VIRI**

V prostoru imamo zanke s tokovi, kjer dopuščamo možnost, da se pod vplivom magnetnih sil ena od zank premakne. Ostale zanke so togo vpete. Ni nujno, da so povsod viri.

[Figure: fixed loop $\mathcal L_1$ ($R_1,L_1$, current $i_1$) and movable loop ($R_2,L_2$, current $i_2$), on which the force $\vec F_m$ acts; between the times $t$ and $t_2=t+dt$ it moves by $d\vec l$.]

Energijsko bilanco v kratkem intervalu časa, v katerem se izvrši premik, bi pisali:

$$A_g(t,t+dt)=W_J(t,t+dt)+\frac12\sum_{k=1}^Ni_k\,d\Psi_k+\vec F_m\cdot d\vec l$$
$$dA_g=dW_J+dW_m+\vec F_m\cdot d\vec l$$

Viri morajo pokriti joulske izgube, spremembo magnetne energije zaradi premika in delo za ta premik.

DRUG VIDIK → z vidika vezja

$$dA_g=dW_J+\underbrace{\int_t^{t+dt}\sum_{k=1}^Ni_k\,d\Psi_k}_{\sum_{k=1}^Ni_k\,d\Psi_k}=dW_J+\sum_{k=1}^Ni_k\,d\Psi_k$$

$$dA_g-dW_J=\sum_{k=1}^Ni_k\,d\Psi_k$$

→ viri "nič ne vejo", ali se dogajajo kakšni premiki

$$\frac12\sum_{k=1}^Ni_k\,d\Psi_k+\vec F_m\cdot d\vec l=\sum_{k=1}^Ni_k\,d\Psi_k$$
$$\vec F_m\cdot d\vec l=\frac12\sum_{k=1}^Ni_k\,d\Psi_k=dW_m$$
$$\boxed{\vec F_m=\left(\frac{dW_m}{dx},\frac{dW_m}{dy},\frac{dW_m}{dz}\right)}$$

**ZGLED 1: DVOVOD**

[Figure: cross-section of a two-wire line, left wire with current into the page, right wire out of the page, wire radius $\rho_0$, distance $x$, the right wire moves by $dx$.]

## p71

Magnetna energija sistema je

$$W_m=\frac12Li^2=\frac{\mu_0l}{2\pi}\left(\frac14+\ln\frac{x}{\rho_0}\right)i^2$$
$$L=\frac{\mu_0l}{\pi}\left(\frac14+\ln\frac{x}{\rho_0}\right)$$

Med žicama deluje razdvajalna sila, ki je enaka spremembi magnetne energije zaradi spremembe oddaljenosti.

$$F_{mx}=\frac{dW_m}{dx}=\frac{\mu_0l\,i^2}{2\pi x}$$

Stranski račun: $\left(\ln\frac{x}{\rho_0}\right)'=\frac{1}{x/\rho_0}\cdot\frac1{\rho_0}=\frac1x$

**ZGLED 2: SISTEM DVEH TOGIH ZANK**

Togi zanki → $L_{11}=$ konst., $L_{22}=$ konst.
**$L_{12}$ SE SPREMINJA OB PREMIKU**

[Figure: two loops with current sources: left "FIKSNA" ($L_{11}$, $i_1$), right "GIBLJIVA" ($L_{22}$, $i_2$), coupled with $L_{12}$.]

Dopuščamo možnost, da se druga zanka premakne glede na prvo, potem je pri

$$W_m=\frac12L_{11}i_1^2+\frac12L_{22}i_2^2+L_{12}i_1i_2$$

sila $F_m$ kar

$$F_m=\left(\frac{dL_{12}}{dx},\frac{dL_{12}}{dy},\frac{dL_{12}}{dz}\right)i_1i_2$$

**ZGLED 3**

[Figure: two coils seen from the side with a common centre, one "FIKSNA" (horizontal, left end current into the page, right end out of the page), the other "VRTLJIVA" (upper end into the page, lower end out of the page); $\alpha$ is the angle between their normals.]

$L_{12}=f(\alpha)$
$\alpha=0^\circ$; $L_{12\,max}$
$\alpha=90^\circ$; $L_{12}=0$

Navor:

$$M=\frac{dL_{12}}{d\alpha}\,i_1i_2$$

## p72

### ELEKTROMAGNETI - PLOSKOVNE SILE

Zamislimo si linearno feromagnetno jedro z zračno režo.

[Figure: rectangular core with a winding on the top leg fed by a current source ($i$), mean path length in iron $l_s$, cross-section $S$, air gap $\Delta$ in the right leg.]

Magnetna energija bo pri toku $i$ in številu ovojev $N$ naslednja:

$$W_m=\frac12Li^2=\frac{N^2}{2R_m}i^2$$

Magnetna upornost krogotoka:

$$R_m=\frac{l_s}{\mu_0\mu_rS}+\frac{\Delta}{\mu_0S}$$

Če dopuščamo možnost, da se reža spremeni za diferencial $d\Delta$, potem bo magnetna sila enaka:

$$F_{m\Delta}=\frac{dW_m}{d\Delta}=\frac{dW_m}{dR_m}\cdot\frac{dR_m}{d\Delta}=-\frac{N^2i^2}{2R_m^2}\cdot\frac{1}{\mu_0S}=-\frac{\Phi_m^2}{2\mu_0S}=-\frac{B^2S^2}{2\mu_0S}=-\frac{B^2}{2\mu_0}S$$

$$\Theta=N i$$
$$\Phi_m=\frac{\Theta}{R_m}=\int_A\vec B\cdot d\vec a=B\cdot S$$

($B\cdot S$: HOMOGENO MAGNETNO POLJE V ZRAČNI REŽI)

Negativni predznak pomeni, da deluje sila v smislu zmanjševanja špranje $\Delta$.

Za ploskovno silo dobimo

$$\boxed{f_m=\frac{B^2}{2\mu_0}}$$
$$F_m=f_m\cdot S$$

## p73

### REVIZIJA ČETRTE MAXWELLOVE ENAČBE
### RAZŠIRJEN AMPEROV ZAKON TOKA

Tema bo posvečena posplošitvi Amperovega zakona na nesklenjene toke.

Vrnimo se na vrtinčnost vektorja $\vec B$ tokovne niti

**1.**

[Figure: open current filament $i$ from $T_1$ (charge $-Q$) to $T_2$ (charge $+Q$); both ends lie on the same side of the surface $A$ with boundary $\mathcal L$ and normal $d\vec a$ (pointing away from the filament). The surface is seen from $T_1$ under the solid angle $\Omega_1$ and from $T_2$ under $\Omega_2$. The filament does not cross $A$.]

$$\oint_{\mathcal L}\vec B\cdot d\vec l=\frac{\mu_0i}{4\pi}(\Omega_2-\Omega_1)$$

Za $i$ pišemo $\frac{dQ}{dt}$, kar da:

$$\oint_{\mathcal L}\vec B\cdot d\vec l=\mu_0\varepsilon_0\frac{d}{dt}\frac{Q}{4\pi\varepsilon_0}(\Omega_2-\Omega_1)=\mu_0\varepsilon_0\frac{d}{dt}(\Phi_{e2}-\Phi_{e1})=\mu_0\varepsilon_0\frac{d}{dt}\int_A\vec E\cdot d\vec a=\mu_0\varepsilon_0\frac{d\Phi_e}{dt}$$

(pod $\Phi_{e2}$: $\int_A\vec E_+d\vec a$; pod $\Phi_{e1}$: $\int_A\vec E_-d\vec a$; skupaj $\int_A\vec E\cdot d\vec a$)

OE1: Točkasti naboj $Q$, ki je v točki $T_2$, ustvarja okrog sebe električno polje $\vec E_{od\,Q}$, ki je radialno simetrično. Pretok tega polja skozi ploskev $A$ pa je sorazmeren ravno prostorninskemu kotu $\Omega_2$

$$\Phi_{e2}=\int_A\vec E_{od\,Q}\cdot d\vec a=\frac{Q}{4\pi\varepsilon_0}\Omega_2$$

Točkasti naboj $-Q$ v točki $T_1$ ima tudi svoje polje $\vec E_{od\,-Q}$.

$$\Phi_{e1}=\int_A\vec E_{od\,-Q}\cdot d\vec a=-\frac{Q}{4\pi\varepsilon_0}\Omega_1$$

(minus: PRETAKA PLOSKEV V NASPROTNI SMERI)

$$\boxed{\oint_{\mathcal L}\vec B\cdot d\vec l=\mu_0\varepsilon_0\frac{d\Phi_e}{dt}}$$

Vrtinčnost je proporcionalna časovni spremembi vektorja $\vec E$ skozi opno na konturi $\mathcal L$.

**2.**

[Figure: the filament $i$ from $T_1$ ($-Q$, solid angle $\Omega_1$) now crosses the surface $A$ and ends at $T_2$ ($+Q$) on the other side; $\Omega_2'$ is the solid angle under which $T_2$ sees the surface, $\Omega_2$ the rest of the full angle.]

$$\Omega_2'=4\pi-\Omega_2$$

## p74

Vrtinčnost je

$$\oint_{\mathcal L}\vec B\cdot d\vec l=\frac{\mu_0i}{4\pi}(\Omega_2-\Omega_1)=\mu_0i-\frac{\mu_0i}{4\pi}(\Omega_2'-\Omega_1)=\mu_0i+\mu_0\varepsilon_0\frac{d}{dt}\int_A\vec E\cdot d\vec a$$

($\Omega_2$ SEDAJ JE $4\pi-\Omega_2'$; člen $\mu_0i$: ta člen je bil v prejšnji konstelaciji enak 0. The sign in $(\Omega_2'-\Omega_1)$ is as written; from $\Omega_2=4\pi-\Omega_2'$ and the next formula it should be $(\Omega_2'+\Omega_1)$.)

Elektrini na koncih povzročata električno polje $\vec E=\vec E_{od\,Q}+\vec E_{od\,-Q}$. Obe polji pretakata ploskev v negativni smeri, kar da:

$$\int_A\vec E\cdot d\vec a=-\frac{Q}{4\pi\varepsilon_0}(\Omega_1+\Omega_2')$$
$$\boxed{\oint_{\mathcal L}\vec B\cdot d\vec l=\mu_0i+\mu_0\varepsilon_0\int_A\frac{d\vec E}{dt}\cdot d\vec a}$$

Vrtinčnost je proporcialna vsoti toka, ki opno prestopi in časovni spremembi pretoka vektorja $\vec E$.

RAZVIJAMO NAPREJ:

$$\oint_{\mathcal L}\vec B\cdot d\vec l=\mu_0\int_A\left(\vec J+\frac{d(\varepsilon_0\vec E)}{dt}\right)d\vec a$$

($\frac{d(\varepsilon_0\vec E)}{dt}$: "MAXWELLOV TOK")

Vrtinčnost vektorja $\vec B$ razširimo na vse toke, ki opno $A$ prestopajo v pozitivnem smislu. Pisali bomo:

$$i=i_{kond}+i_{konv}+i_{pol}+i_{mag}$$
$$\int_A\vec J\cdot d\vec a=\int_A\vec J_{kond}\cdot d\vec a+\int_A\vec J_{konv}\cdot d\vec a+\int_A\frac{d\vec P}{dt}\cdot d\vec a+\oint_{\mathcal L}\vec M\cdot d\vec l,\qquad\vec J_{pol}=\frac{d\vec P}{dt}$$
$$\boxed{\oint_{\mathcal L}\vec B\cdot d\vec l=\mu_0\int_A\left(\vec J_{prosti}+\frac{d\vec P}{dt}+\frac{d\varepsilon_0\vec E}{dt}\right)d\vec a+\mu_0\oint_{\mathcal L}\vec M\cdot d\vec l}\quad/:\mu_0$$

($\frac{d\varepsilon_0\vec E}{dt}$: ODVOD POLJA)

$$\oint_{\mathcal L}\underbrace{\left(\frac{\vec B}{\mu_0}-\vec M\right)}_{\vec H}\cdot d\vec l=\int_A\left(\vec J_{prosti}+\frac{d}{dt}\underbrace{(\varepsilon_0\vec E+\vec P)}_{\vec D}\right)\cdot d\vec a$$

I. Maxwellova enačba:

$$\boxed{\oint_{\mathcal L}\vec H\cdot d\vec l=\int_A\left(\vec J_{prosti}+\frac{d\vec D}{dt}\right)\cdot d\vec a}$$

Glede na Amperov zakon je sprememba v dvojem:

- tokova gostota $\vec J$ pomeni sedaj gostoto vseh pretokov elektrin
- pojavi se dodaten člen $\frac{d\varepsilon_0E}{dt}$, ki pomeni spremembo električnega polja.

## p75

# Električna vezja časovno spremenljivih tokov

### OZNAČEVANJE VELIČIN

- časovno nespremenljive: $U, I, \vec E, \vec B, \Phi, \Theta$
- časovno spremenljive: $u, i, \vec E(t), \vec B(t), \Phi(t), \Theta(t)$ (poudarimo časovno odvisnost)

Časovna spremenljivost pomeni, da imamo neko funkcijo časa.

$$u=u(t)=f(t)$$

### NEPERIODIČNE FUNKCIJE

- prehodni pojavi
- šumi

### PERIODIČE FUNKCIJE

So tiste funkcije, ki se časovno ponavljajo. Pomemben podatek funkcije je čas trajanja ponavljajoče sekvence oziroma perioda $T$.

$$\boxed{f(t+mT)=f(t)},\quad m\in\mathbb Z$$

[Figure: periodic $f(t)$ with equal values marked at $t$ and $t+T$; $t+T$ → ČASOVNI PREMIK.]

- **pulzirajoče veličine**

[Figure: conductor with current $i$ to the right and electrons $e^-$ moving the opposite way.]

Elektroni tečejo v nasprotno smer kot tok. V povprečju elektroni potujejo.

$$\boxed{\int_{t_1}^{t_2}f(t)\,dt\neq\int_{t_2}^{t_3}f(t)\,dt}$$

[Figure: $f(t)$ with a large positive area from $t_1$ to $t_2$ and a small negative area from $t_2$ to $t_3$.]

## p76

- **izmenične veličine**

$$\boxed{\left|\int_{t_1}^{t_2}f(t)\,dt\right|=\left|\int_{t_2}^{t_3}f(t)\,dt\right|}$$

[Figure: $f(t)$ with a positive area from $t_1$ to $t_2$ and an equal negative area of a different shape from $t_2$ to $t_3$.]

obliki funkcije nad in pod časovno osjo nista nujno enaki.

- **simetrične izmenične veličine**

[Figure: $f(t)$ whose negative half-period has the same shape as the positive one, mirrored.]

simetrična funkcija čez os $t$.

- **harmonične veličine**

Harmonično funkcijo moremo povsem enakovredno zapisati s kosinusno ali s sinusno funkcijo.

[Figure: sine $f(t)$.]

### FREKVENCA $f$ [Hz]

Frekvenca oziroma pogostnost pove, koliko enakih prizorov izvede izmenična funkcija.

$$f=\frac1T$$

### KOTNA HITROST $\omega$ [rad/s]

$$\omega=2\pi f$$

## p77

### SREDNJA VREDNOST $I_{sr}$ HARMONIČNE FUNKCIJE

$$\boxed{I_{sr}=\frac1T\int_t^{t+T}i(t)\,dt=0}$$

Srednja vrednost ni primerna za podajanje neke veličine.

### MAKSIMALNA VREDNOST $I_m$ HARMONIČNE FUNKCIJE

$$P=\frac{U\cdot I}{2}=\frac{U_m\cdot I_m}{2}$$

[Figure left: sine with the amplitude $I_m$ and the peak-to-peak value $I_{pp}$. Figure right: $f(t)$ with narrow spikes, where $I_m$ is the height of the spike.]

V elektronskem vezju se pojavljajo špice, ki so po površini zanemarljive in ničesar ne doprinesejo k funkciji.

### EFEKTIVNA VREDNOST $I_{ef}$ HARMONIČNE FUNKCIJE ($I_{ef}=I$)

Pri efektivni vrednosti govorimo o učinku toka.

Učinek: moč, ki se sprosti na uporu, ko preko njega teče tok.

$$P=\frac1T\int_t^{t+T}p(t)\,dt=R\cdot\underbrace{\frac1T\int_t^{t+T}i^2(t)\,dt}_{I_{ef}^2}=R\cdot I_{ef}^2$$
$$\boxed{I_{ef}=\sqrt{\frac1T\int_t^{t+T}i^2(t)\,dt}}$$

Harmonični tok z efektivno vrednostjo isto segreje upor kot bi ga enosmerni tok.

$$\boxed{I_{ef}=\frac{I_m}{\sqrt2}}$$

→ velja samo za harmonične veličine. (ne velja za trikotne, pravokotne veličine.)

$$P=U\cdot I$$

### FAKTOR OBLIKE, TEMENSKI FAKTOR

$$\frac{I}{I_{sr}},\qquad\frac{I_m}{I}$$

($I$ = EFEKTIVNA VREDNOST)

za harmonične veličine: $\sqrt2$

## p78

### PREHODNI POJAVI

ELEMENTI:

- aktivni $U_g, I_g$
- pasivni $R$
- re-aktivni $C, L$

Najprimerneje bo, če osrednjo problematiko spoznamo skozi primer. Oglejmo si vklop in izklop RC člena.

[Figure: source $U_g$ (+ on top) to switch contact "1"; contact "0" goes through $R_2$ to the bottom node; the switch arm goes through $R_1$ to the capacitor $C$, current $i$ flows down into $C$.]

ZAČETNI POGOJ: $u_C(0)=U_0$ → začetna (pred)napetost na kondenzatorju

**1) VKLOP - POLOŽAJ "1"  $0<t<t_1$**

Naj je pred vklopom kondenzator (the sentence is unfinished in the original)

Zapišemo napetostno enačbo:

$$-U_g+R_1i+u_C=0$$

→ dve veličini se časovno spreminjata, $U_g$ je enosmeren.

$i=C\,u_C'$ ZVEZA ZA KONDENZATOR

Preoblikujemo enačbo:

$$\boxed{R_1C\,u_C'+u_C=U_g}$$

→ v enačbi nastopa spremenljivka in njen odvod.

NEHOMOGENA DIFERENCIALNA ENAČBA I. REDA

Pri nehomogeni diferencialni enačbi najprej rešujemo homogeni del + partikularna rešitev

Rešujemo:

$$R_1C\,u_C'+u_C=U_g,\quad u_C(0)=U_0$$

**a) METODA REŠEVANJA Z NASTAVKI** → dobimo homogeni del rešitve.

Nastavki ($A=?$, $\lambda=?$):

$$\boxed{u_{Ch}=A e^{\lambda t},\qquad u_{Ch}'=A\lambda e^{\lambda t}}$$

$$R_1C\,u_{Ch}'+u_{Ch}=0$$
$$R_1CA\lambda e^{\lambda t}+Ae^{\lambda t}=0$$
$$\underbrace{(R_1C\lambda+1)}_{=0}\cdot\underbrace{Ae^{\lambda t}}_{\neq0}=0$$

($Ae^{\lambda t}\neq0$: z inženirskega vidika je nesprejemljivo, da je rešitev enačbe enaka 0.)

## p79

$$R_1C\lambda=-1$$
$$\lambda=-\frac{1}{R_1C}=-\frac1\tau\quad(\tau\text{: časovna konstanta})$$

**b) METODA RAZMISLEKA**

Po dolgem času se bo kondenzator nabil na končno vrednost napetosti, takrat bo tok enak 0.

pri $t\to\infty$: $i\to0$, $u_C'\to0$

$$u_{Cp}=U_g$$

Splošna rešitev:

$$u_C=u_{Ch}+u_{Cp}=Ae^{-\frac{t}{R_1C}}+U_g$$

→ Uporabimo začetni pogoj:

$$u_C(0)=U_0=Ae^0+U_g\Rightarrow A=U_0-U_g$$
$$u_C=(U_0-U_g)e^{-\frac{t}{R_1C}}+U_g\underbrace{-U_0+U_0}_{\text{"KOZMETIKA"}}$$
$$\underline{\underline{u_C=U_0+(U_g-U_0)\left(1-e^{-\frac{t}{R_1C}}\right)}}$$

Kakšne možnosti imamo za napetost $u_C$?

1. $U_0=0$
2. $U_0=-U_g$
3. $U_0=U_g$ → kondenzator se nič ne polni, ker je začetna napetost enaka $U_g$.

[Figure: $u_C(t)$ for the three cases: 1 rises from 0 to $U_g$, 2 rises from $-U_g$ to $U_g$, 3 is constant at $U_g$; the end value is practically reached at $5\tau$.]

$$i=C\,u_C'=\frac{U_g-U_0}{R_1}e^{-\frac{t}{R_1C}}$$

[Figure: $i(t)$ decays exponentially to 0, from a positive value for $U_g>0$ and from a negative value for $U_g<0$.]

## p80

**2) IZKLOP - POLOŽAJ "0"  $t_1<t$**

[Figure: closed loop of $R_0$ (left, - on top, + at the bottom), $R_1$ (top, + on the left, - on the right) and $C$ (right) with voltage $u_C$, + on top. $R_0$ is the resistor labelled $R_2$ in the figure on p78.]

Zapišemo napetost na kondenzatorju:

$$u_C(t_1)=(U_0-U_g)e^{-\frac{t_1}{\tau}}+U_g=U_1<U_g$$

($U_1$: ZAČETNA VREDNOST PO PREKLOPU)

Zapišemo napetostno enačbo:

$$R_1i+u_C+R_0i=0$$
$$(R_1+R_0)C\,u_C'+u_C=0$$
$$\boxed{R_{10}C\,u_C'+u_C=0}$$

HOMOGENA LINEARNA DIFERENCIALNA ENAČBA I. REDA

**a) METODA REŠEVANJA Z NASTAVKI**

$$u_{Ch}=Ae^{\lambda t}$$
$$u_{Ch}'=A\lambda e^{\lambda t}$$
$$(R_{10}C\lambda+1)\underbrace{Ae^{\lambda t}}_{\neq0}=0$$
$$\lambda=-\frac{1}{R_{10}C}$$
$$u_{Ch}(t_1)=U_1=A e^{-\frac{t_1}{R_{10}C}}$$
$$A=U_1e^{\frac{t_1}{R_{10}C}}$$
$$u_{Ch}=Ae^{-\frac{t}{R_{10}C}}=U_1e^{-\frac{(t-t_1)}{R_{10}C}}$$

($t-t_1$: ČASOVNI ZAMIK)

[Figure: $u_C(t)$ rises from $U_0<0$ towards $U_g$, reaches $U_1$ at $t_1$, then decays exponentially to 0. Current $i$ (dashed): positive and decaying until $t_1$, at $t_1$ it jumps to a negative value and returns to 0. Note: OS PREMAKNEMO ZA $t_1$ V DESNO.]

## p81

Ko preklopimo, kondenzator postane vir. Ker je edini vir, poganja tok ravno v nasprotno smer.

### VKLOP IN IZKLOP RL ČLENA

Energija je tista veličina, ki mora biti zvezna funkcija. Če ne bi bila, bi pri odvodu rabili neskončno moč, kar pa ni mogoče.

$W_e = \frac{C u^2}{2}$ → napetost na kondenzatorju je zvezna funkcija

$W_m = \frac{L i^2}{2}$ → tok skozi tuljavo je zvezna funkcija

[Figure: outer loop with DC source $U_g$ (+ on top), switch $S_1$ closing at $t=0$, resistor $R_1$, coil $L$ (current $i$ downwards) and resistor $R_2$ in the bottom wire back to the source. Switch $S_2$, closing at $t=t_1$, connects the node between $S_1$ and $R_1$ to the bottom wire, between $R_2$ and $L$.]

ZAČETNI POGOJ: $i(0) = 0$

#### 1) VKLOP $S_1$ – $0 < t < t_1$

Med $t=0$ in $t_1$ je aktualna zunanja zanka. Napetostna enačba zanjo je:

$R_1 i + u_L + R_2 i = U_g$, $\quad u_L = L i'$

$(R_1+R_2) i + L i' = U_g$

$$\boxed{R_{12} i + L i' = U_g}$$

NEHOMOGENA LINEARNA DIFERENCIALNA ENAČBA I. REDA

**a) HOMOGENI DEL**

$$\boxed{i = A e^{\lambda t}, \quad i' = A\lambda e^{\lambda t}}$$

$(R_{12}\lambda + L)\cdot A e^{\lambda t} = 0$

$\lambda = -\frac{L}{R_{12}} = -\frac{1}{\tau}$

$\tau = \frac{R_{12}}{L}\ [s]$

[Note: written this way in the scan, but the boxed equation gives $(R_{12} + L\lambda)Ae^{\lambda t}=0$, so $\lambda = -R_{12}/L$ and $\tau = L/R_{12}$.]

Prehodni pojav v času $5\tau$ izzveni.

## p82

**b) PARTIKULARNI DEL**

Pogledamo, kaj se dogaja s tokom v nekem dolgem obdobju. Po času $t \gg \tau$ se vzpostavijo stacionarne enosmerne razmere. Tuljava v enosmernih razmerah predstavlja kratek stik.

$i(\infty) = i_p = \frac{U_g}{R_{12}}$

SPLOŠNA REŠITEV:

$$i = A e^{-\frac{L}{R_{12}}t} + \frac{U_g}{R_{12}} = \frac{U_g}{R_{12}}\left(1 - e^{-\frac{L}{R_{12}}t}\right)$$

[Note: exponent as in the scan; it should be $-\frac{R_{12}}{L}t$, see p81.]

$i(0^-) = i(0^+) = 0 = A e^0 + \frac{U_g}{R_{12}}$

$A = -\frac{U_g}{R_{12}}$

[Figure: graph of $i(t)$ rising exponentially from 0 towards the dashed asymptote $U_g/R_{12}$; at $t_1$ the current value is marked $I_1$.]

#### 2) VKLOP $S_2$

Ob vklopu drugega stikala "razpade" vezje v dva ločena dela (na levo in desno zanko). Napetostni enačbi sta:

[Figure: two separate loops. Left: source $U_g$ (+ on top) and resistor $R_2$, clockwise current $i_2$. Right: resistor $R_1$ and coil $L$, clockwise current $i_1$ (down through $L$).]

$-U_0 + R_2 i_2 = 0 \qquad R_1 i_1 + L i_1' = 0$

Rešitev prve je enosmerni tok $i_2 = I_2 = \frac{U_0}{R_2}$. Nastavek za rešitev druge je spet eksponenten, ustrezno konstanto pa določimo iz pogoja $i_1(t_1) = I_1$.

Dobimo $i_1(t) = I_1 e^{-(t-t_1)/\tau_1}$

## p83

[Figure: graph of $i(t)$: exponential rise towards $U_g/R_{12}$ until $t_1$ (dashed continuation), then a faster exponential decay to 0, labelled "se hitreje izprazni".]

Tok se ne obrne kot se je prej pri kondenzatorju, obrne se napetost. Tok teče v isto smer.

### VKLOP IN IZKLOP RLC ČLENA

[Figure: series loop of $R$, $L$, $C$ and DC source $U_g$ (+ on the left, bottom wire), with a switch in the left wire having positions "1" (closed) and "0" (open).]

ZAČETNA POGOJA:

$u_C(0^-) = 0$

$i(0^-) = 0$

#### 1) VKLOP – $0 < t < t_1$

$u_R + u_L + u_C = U_g \quad /\cdot\frac{d}{di}$ [Note: as in the scan; $\frac{d}{dt}$ is meant.]

$R i' + L i'' + \frac{i}{C} = 0$

$$\boxed{i'' + \frac{R}{L} i' + \frac{i}{LC} = 0}$$

Ob strani: $u_R = R i$; $u_L = L i'$; $i = C u_C' \rightarrow u_C' = \frac{i}{C}$; $u_C = \frac{1}{C}\int i\,dt$

HOMOGENA LINEARNA DIFERENCIALNA ENAČBA II. REDA

Enačbo rešujemo z nastavki:

$i = A e^{\lambda t}$

$i' = A\lambda e^{\lambda t}$

$i'' = A\lambda^2 e^{\lambda t}$

$\underbrace{\left(\lambda^2 + \frac{R}{L}\lambda + \frac{1}{LC}\right)}_{\text{KARAKTERISTIČNI POLINOM}} A e^{\lambda t} = 0$

## p84

$$\lambda_{1,2} = \frac{-\frac{R}{L} \pm \sqrt{\left(\frac{R}{L}\right)^2 - \frac{4}{LC}}}{2} = -\frac{R}{2L} \pm \sqrt{\left(\frac{R}{2L}\right)^2 - \frac{1}{LC}}$$

$p = \frac{R}{2L}, \quad q^2 = \left(\frac{R}{2L}\right)^2 - \frac{1}{LC}$

REŠEVANJE KVADRATNE ENAČBE:

1) $q^2 > 0$: $\lambda_1 = -p - q$, $\lambda_2 = -p + q$ (DVE REŠITVI)

2) $q^2 = 0$: $\lambda_1 = \lambda_2 = -p$ (ENA DVOJNA REŠITEV)

3) $q^2 < 0$: $\lambda_1 = -p - iq$, $\lambda_2 = -p + iq$ (KOMPLEKSNI REŠITVI)

[Figure: three sketches of an upward parabola: crossing the horizontal axis at two points, touching it at one point, and lying entirely above it.]

$$i = A_1 e^{\lambda_1 t} + A_2 e^{\lambda_2 t}$$

1) $i = \frac{U_g/L}{\lambda_1 - \lambda_2}\left(e^{\lambda_1 t} + e^{\lambda_2 t}\right) = -\frac{U_g/L}{2q}\left(e^{-pt-qt} - e^{-pt+qt}\right) = -\frac{U_g}{qL} e^{-pt}\left(\frac{e^{-qt} - e^{qt}}{2}\right) = -\frac{U_g}{qL} e^{-pt}\,\mathrm{sh}(qt)$

[Note: signs as in the scan. The first bracket should have a minus, and the last result should be $+\frac{U_g}{qL}e^{-pt}\,\mathrm{sh}(qt)$.]

2) $i = \frac{U_g}{L} t\, e^{-pt}$

3) $i = \frac{U_g e^{-pt}}{i|q|L}\,\mathrm{sh}\, i|q|t = \frac{U_g}{|q|L} e^{-pt}\sin(qt)$ (the $i$ in the sh argument is marked: IMAGINARNA KOMPONENTA)

Imaginarna komponenta nas pripelje do sinusa, dobimo NIHANJE.

[Figure: graph of $i(t)$ with three curves from 0: 1) a high single pulse with slow decay; 2) a lower single pulse, "bolj zadušen tok"; 3) a damped oscillation, "nihanje".]

## p85

Zaporedno vezavo upora, tuljave in kondenzatorja imenujemo tudi zaporedni nihajni krog.

- Tuljava ima med lastnimi ovoji kapacitivnost ⇒ mali prehodni pojav ⇒ malo nihanja

[Figure: square-wave signal with small damped ringing after each rising and falling edge.]

### VKLOP RL ČLENA NA HARMONIČNI VIR

[Figure: series loop of AC source $u_g$ (+ on top), switch closing at $t=0$, resistor $R$ and coil $L$.]

Tokrat bomo opazovali razmere po vklopu RL člena na harmonični vir napetosti $u_g = U_{gm}\cos(\omega t + \varphi_u)$. ($\varphi_u$: ZAČETNA FAZA)

Zapišimo napetostno enačbo:

$u_R + u_L = u_g$

$$\boxed{R i + L i' = U_{gm}\cos(\omega t + \varphi_u)}$$

Ob strani: nap: $\varphi_u$; tok: $\varphi_i$; razlika faz: $\varphi_u - \varphi_i = \varphi$

**a) HOMOGENI DEL**

Nastavki: $i = A e^{\lambda t}$, $i' = A\lambda e^{\lambda t}$

$\left(i' + \frac{R}{L} i\right) = 0$

$\left(\lambda + \frac{R}{L}\right) A e^{\lambda t} = 0$

$\lambda = -\frac{R}{L} = -\frac{1}{\tau}$

**b) PARTIKULARNA REŠITEV**

$i_p = I_m\cos(\omega t + \varphi_i)$

$i_p = I_m\cos(\omega t + \varphi_u - \varphi)$

$i_p' = -\omega I_m\sin(\omega t + \varphi_u - \varphi)$

## p86

⇒ $R I_m\cos(\omega t + \varphi_u - \varphi) - \omega L I_m\sin(\omega t + \varphi_u - \varphi) = U_{gm}\cos(\omega t + \varphi_u)$

$\sin(x \pm y) = \sin x\cos y \pm \cos x\sin y$

$\cos(x \pm y) = \cos x\cos y \pm \sin x\sin y$ [Note: as in the scan; the right side should have $\mp$.]

$R I_m\cos\varphi\cos(\omega t + \varphi_u) + R I_m\sin\varphi\sin(\omega t + \varphi_u) - \omega L I_m\cos\varphi\sin(\omega t + \varphi_u) + \omega L I_m\sin\varphi\cos(\omega t + \varphi_u) = U_{gm}\cos(\omega t + \varphi_u)$

$\omega L I_m\cos\varphi + R I_m\sin\varphi = 0 \quad /:(-\cos\varphi)$ [Note: as in the scan; from the line above the first term should be $-\omega L I_m\cos\varphi$.]

$\omega L I_m\sin\varphi + R I_m\cos\varphi = U_{gm}$

$$I_m = \frac{U_{gm}}{\sqrt{R^2 + \omega^2 L^2}} \qquad \mathrm{tg}\,\varphi = \frac{\omega L}{R}$$

($\varphi$: FAZNI ZAMIK)

$i_p = \frac{U_{gm}}{\sqrt{R^2 + \omega^2 L^2}}\cos\left(\omega t + \varphi_u - \mathrm{arctg}\frac{\omega L}{R}\right)$

Seštejemo homogeni in partikularni del, izrazimo $A$:

$i = i_h + i_p$

$i(0^+) = i(0^-) = 0 = A e^{-\frac{R}{L}t} + I_m\cos(\omega t + \varphi_u - \varphi)$

$A + I_m\cos(\varphi_u - \varphi) = 0$

$A = -I_m\cos(\varphi_u - \varphi)$

REŠITEV:

$$i(t) = -I_m\cos(\varphi_u - \varphi)\, e^{-\frac{R}{L}t} + I_m\cos(\omega t + \varphi_u - \varphi)$$

[Figure: graph of the sinusoidal current in time; the first part is labelled "PREHODNI POJAV", the later part, in a dashed box, "STACIONARNO STANJE harmonično vzbujana vezja".]

## p87

### HARMONIČNO VZBUJANA ELEKTRIČNA VEZJA

V elektrotehniki imamo zelo pogosto opraviti s harmoničnimi viri. Časovno obliko npr. napetostnega vira opredeljuje zapis: $u_g(t) = U_{gm}\cos(\omega t + \varphi_g)$.

**Vstopamo v kompleksni prostor**

[Figure: unit circle in the complex plane (axes Re and jIm, points 1, -1, i, -i). Phasor $e^{i\alpha}$ at angle $\alpha$ with projections $\cos\alpha$ and $i\sin\alpha$, its conjugate $e^{-i\alpha}$ at angle $-\alpha$ with projection $-i\sin\alpha$. Rotation $\omega$ counter-clockwise. Label: "KAZALEC/VEKTOR, KI SE VRTI".]

Kompleksnemu številu $e^{i\alpha}$ pripada v kompleksni $(x, iy)$ ravnini točka na enotski krožnici. Konjugirano kompleksno število k $e^{i\alpha}$ je $e^{-i\alpha}$.

- Vsak periodični signal je vsota harmoničnih signalov.

[Figure: two circuits. Left: a periodic source (symbol N) feeding $R$ and $L$ in series. Right: the same $R$ and $L$ fed by series AC sources $U_0, U_1, U_2, U_3$ with frequencies $f_0, f_1, f_2, f_3$ and so on.]

### UPORABA KOMPLEKSNEGA RAČUNA PRI HARMONIČNIH VEZJIH

Iz matematike poznamo Eulerjev obrazec:

$e^{j\alpha} = \cos\alpha + j\sin\alpha$

Kompleksor harmonične funkcije:

$\underline{F} = F e^{j\varphi_f} = F\cos\varphi_f + jF\sin\varphi_f$

→ Kompleksni zapis napetosti:

$\underline{U} = U_m e^{j(\omega t + \varphi_u)}$

$\underline{U} = U_m\cos(\omega t + \varphi_u) + jU_m\sin(\omega t + \varphi_u)$ (FUNKCIJA V ČASOVNEM PROSTORU)

## p88

$$\boxed{u(t) = \mathrm{Re}(\underline{U})}$$

Če je vzbujanje harmonična funkcija z $\omega$, je tudi odziv harmonična funkcija z $\omega$.

$\underline{U} = U_m\cdot e^{j\varphi_u}\cdot e^{j\omega t}$ (the factor $e^{j\omega t}$ is crossed out) → OPUŠČAMO PISANJE VRTENJA KOMPLEKSORJEV

$$\boxed{\underline{U} = U_m\cdot e^{j\varphi_u}}$$

### KIRCHHOFFOVA ZAKONA V KOMPLEKSNEM

Prvega bi pri harmoničnih tokih zapisali takole:

$\sum_{k=1}^{n} i_k = 0 \Rightarrow \sum_{k=1}^{n} I_k\cos(\omega t + \varphi_k)$

Z vpeljavo kompleksorjev tokov zapišemo to isto kot

$\sum_{k=1}^{n}\mathrm{Re}(\underline{I}_k e^{j\omega t}) = \mathrm{Re}\left[\left(\sum_{k=1}^{n}\underline{I}_k\right)e^{j\omega t}\right] = 0$

V oglatem oklepaju je vrteč kompleksor; njegova projekcija na realno os bo nič, če bo dolžina kompleksorja enaka nič, torej:

$$\boxed{\sum_{k=1}^{n}\underline{I}_k = 0} \qquad \boxed{\sum_{k=1}^{n}\underline{U}_k = 0}$$

### OHMSKA UPORNOST PRIKLJUČENA NA HARMONIČNI VIR

[Figure: resistor $R$ with current $i$ entering from the left and voltage $u$ from left (+) to right (−).]

Relacija na uporu je $u = R\cdot i$. Če je tok harmoničen, potem je takšna tudi napetost.

$i = I_m\cos\omega t \rightarrow \underline{I} = I_m e^{j\varphi_i}$

$u = R I_m\cos\omega t = U_m\cos\omega t \rightarrow \underline{U} = U_m e^{j\varphi_u}$ ($\varphi_u = 0$ V NAŠEM PRIMERU)

Iz primerjave sledi:

$\underline{U} = U_m e^{j\varphi_u} = R I_m e^{j\varphi_i} = R\cdot\underline{I}$

$$\boxed{\underline{U} = R\cdot\underline{I}} \qquad \boxed{\varphi = \varphi_u - \varphi_i = 0}$$

## p89

[Figure: left, time graph for a resistor: $u(t)$ (amplitude $U_m$) and $i(t)$ (amplitude $I_m$) are cosines in phase, $p(t)$ is non-negative with double frequency. Right, phasor diagram: $\underline{I}$ and $\underline{U}$ both along the Re axis.]

$U_m = R\cdot I_m$ → amplitudi sta v razmerju upornosti

$\varphi_u = \varphi_i$ → fazi sta enaki

$\underline{U} = R\cdot\underline{I}$ – Kazalca sta v fazi

**TRENUTNA MOČ**

$p = u\cdot i = U_m I_m\cos^2\omega t = U_m I_m\frac{1+\cos 2\omega t}{2} = \frac{U_m}{\sqrt2}\cdot\frac{I_m}{\sqrt2}(1+\cos 2\omega t)$ ($2\omega t$: DVOJNA FREKVENCA)

- nenegativna veličina
- frekvenca je 2x večja

⇒ Energija na upor ne prihaja konstantno, prihaja "v paketih"

⇒ Frekvenca utripanja je 100 Hz.

[Figure: graph of $p(t)$ pulsating between 0 and its maximum, with the mean value $P$ dashed.]

$\overline{p} = \frac{U_m}{\sqrt2}\cdot\frac{I_m}{\sqrt2} = U_{ef}\cdot I_{ef} = P$ → DELOVNA MOČ

### KONDENZATOR PRIKLJUČEN NA HARMONIČNI VIR

[Figure: capacitor $C$ with current $i$ entering from the left and voltage $u$ from left to right.]

Na njem je $i = C\cdot\frac{du}{dt}$.

Najprej definiramo napetost:

$u = U_m\cos\omega t$

$i = \frac{dQ}{dt} = C\cdot\frac{du}{dt} = -\omega C U_m\sin\omega t = \omega C U_m\cos\left(\omega t + \frac{\pi}{2}\right)$

Iz primerjave dobimo

$$\boxed{I = \omega C U} \qquad \boxed{\varphi = \varphi_u - \varphi_i = -\frac{\pi}{2}}$$

Amplitudi sta v razmerju $\omega C$, faza toka pa je za $\pi/2$ večja od faze napetosti.

## p90

$\underline{U} = U_m e^{j\varphi_u}$

$\underline{I} = \omega C U_m e^{j(\varphi_u + \frac{\pi}{2})}$ (here $\varphi_u = 0$, so $\varphi_i = \frac{\pi}{2}$)

$\underline{I} = \omega C U_m e^{j(\varphi_u + \frac{\pi}{2})} = \omega C\underbrace{e^{j\frac{\pi}{2}}}_{j}\cdot\underbrace{U_m e^{j\varphi_u}}_{\underline{U}} = j\omega C\underline{U}$

[Figure: left, time graph for a capacitor: $u$ is a cosine with amplitude $U_m$, $i$ (amplitude $I_m$) peaks a quarter period earlier. Right, phasor diagram: $\underline{U}$ along Re, $\underline{I}$ along +jIm, right angle between them.]

$\underline{I} = j\omega C\underline{U}$ – Tok prehiteva napetost za 90°

Če potujemo po časovni osi, najprej naletimo na $I_m$, šele nato na $U_m$. Vidimo, da tok prehiteva za 90°.

$p(t) = U_m\cos\omega t\cdot(-I_m)\sin\omega t = -\frac{U_m}{\sqrt2}\cdot\frac{I_m}{\sqrt2}\cdot\sin 2\omega t$

- niha z dvojno frekvenco
- povprečna vrednost je enaka 0

⇒ Kondenzator se polni v enem delu periode, v drugem delu periode se prazni. Energija se pretaka na eno ali drugo stran.

### TULJAVA PRIKLJUČENA NA HARMONIČNI VIR

[Figure: coil $L$ with current $i$ entering from the left and voltage $u$ from left to right.]

Na njej je $u = L\cdot\frac{di}{dt}$. Pri harmonični napetosti $u = U_m\cos\omega t$ bo tok:

$u = L\cdot\frac{di}{dt} \rightarrow i = \frac{1}{L}\int u\,dt = \frac{U_m}{\omega L}\sin\omega t = \frac{U_m}{\omega L}\cos\left(\omega t - \frac{\pi}{2}\right)$

$\underline{U} = U_m e^{j\varphi_u}$

$\underline{I} = \frac{U_m}{\omega L}\cdot e^{j(\varphi_u - \frac{\pi}{2})}$

$\underline{I} = \frac{U_m e^{j\varphi_u}}{\omega L}\cdot\underbrace{e^{-j\frac{\pi}{2}}}_{-j = \frac{1}{j}} = \frac{\underline{U}}{j\omega L}$

## p91

$\underline{I} = \frac{\underline{U}}{j\omega L} \rightarrow \boxed{\underline{U} = j\omega L\underline{I}}$

[Figure: left, time graph for a coil: $u$ is a cosine with amplitude $U_m$, $i$ (amplitude $I_m$) peaks a quarter period later, $p$ oscillates around 0 with double frequency. Right, phasor diagram: $\underline{U}$ along Re, $\underline{I}$ along −jIm.]

- napetost prehiteva tok za 90°.
- za tuljavo velja: $\varphi = \varphi_u - \varphi_i = \frac{\pi}{2}$

$p(t) = U_m\cos\omega t\sin\omega t = \frac{U_m}{\sqrt2}\cdot\frac{I_m}{\sqrt2}\sin 2\omega t$ [Note: as in the scan; the middle expression is missing the factor $I_m$.]

- niha z dvojno frekvenco

### SKLOPLJENI TULJAVI PRIKLJUČENI NA HARMONIČNI VIR

$u_1 = L_1\frac{di_1}{dt} + M\frac{di_2}{dt} \rightarrow \underline{U}_1 = j\omega L_1\underline{I}_1 + j\omega M\underline{I}_2$

$u_2 = M\frac{di_1}{dt} + L_2\frac{di_2}{dt} \rightarrow \underline{U}_2 = j\omega M\underline{I}_1 + j\omega L_2\underline{I}_2$

(Levi enačbi: VELJA ZA VSE ČASOVNE OBLIKE. Desni enačbi: VELJA ZA HARMONIČNE VELIČINE.)

#### ZGLED

$U_g = 10$ V, $\omega = 1$ kHz, $R_1 = 4\ \Omega$, $R_2 = 1\ \Omega$, $L_1 = 4$ mH, $L_2 = 1$ mH, $k = 1$, $M = 2$ mH, $C = 1$ mF

[Figure: two magnetically coupled loops. Left: source $U_g = 10\cos\omega t$, $R_1$ (current $i_1$ to the right) and coil $L_1$. Right: coil $L_2$, $R_2$ in the top wire (current $i_2$ to the left, towards $L_2$) and capacitor $C$.]

Vezje najprej preslikamo v kompleksni prostor

[Figure: the same circuit with phasors: source $\underline{U}$, $R_1$, $\underline{I}_1$, $j\omega L_1$, coupling $j\omega M$, $j\omega L_2$, $R_2$, $\underline{I}_2$, and the capacitor labelled $j\omega C$ (its admittance). Left loop arrow clockwise, right loop arrow counter-clockwise.]

## p92

- Upora ostaneta enaka.
- Spremembi sta na $C$ in $L$.

Kirchhoffova zakona ostaneta enaka. Obe zančni enačbi sta:

$(R_1 + j\omega L_1)\underline{I}_1 + j\omega M\underline{I}_2 = \underline{U}$

$j\omega M\underline{I}_1 + \left(R_2 + j\omega L_2 + \frac{1}{j\omega C}\right)\underline{I}_2 = 0$

$(4 + j4)\underline{I}_1 + j2\underline{I}_2 = 10$

$j2\underline{I}_1 + \underline{I}_2 = 0$

$\underline{I}_1 = 1 - \frac{j}{2} = 1{,}12\ \text{A}\,e^{-j26{,}6°} \rightarrow i_1 = 1{,}12\cos(\omega t - 0{,}46)$ A ($0{,}46$ is marked $\varphi_{i1}$)

$\underline{I}_2 = -1 - j2 = 2{,}24\ \text{A}\,e^{j243°} \rightarrow i_2 = 2{,}24\cos(\omega t + 4{,}25)$ A

### IMPEDANCA IN ADMITANCA

Vzemimo poljubno pasivno dvopolno vezje. Imamo harmonično vzbujanje dvopolnega vezja.

[Figure: two-terminal passive network (circle containing $R$, $C$ with $j\omega C$, $L$ with $j\omega L$), input current $i, \underline{I}$ into the upper terminal and voltage $u, \underline{U}$ from the upper to the lower terminal.]

Po analogiji z Ohmovim zakonom priredimo kvocientu kazalcev napetosti in toka ustrezno kompleksno upornost ali impedanco $\underline{Z}$ oz. kompleksno prevodnost ali admitanco $\underline{Y}$.

$$\boxed{\underline{Z} = \frac{\underline{U}}{\underline{I}} \qquad \underline{Y} = \frac{\underline{I}}{\underline{U}}}$$

V časovnem prostoru kvocient $\frac{u(t)}{i(t)}$ ne pomeni ničesar.

| ELEMENT | IMPEDANCA | ADMITANCA |
|---|---|---|
| upor | $R$ | $\frac{1}{R}$ |
| kond. | $\frac{1}{j\omega C}$ | $j\omega C$ |
| tuljava | $j\omega L$ | $\frac{1}{j\omega L}$ |

## p93

### ZAPOREDNA IN VZPOREDNA VEZAVA IMPEDANC

**ZAPOREDNA VEZAVA**

$$\boxed{\underline{Z}_{nad} = \sum_{i=1}^{n}\underline{Z}_i}$$

[Figure: $R$ and $j\omega L$ in series, current $\underline{I}$, voltage $\underline{U}$ across both.]

$\underline{Z} = R + j\omega L$

[Figure: $R$, $j\omega L$ and a capacitor ($j\omega C$) in series, current $\underline{I}$.]

$\underline{Z} = R + j\omega L + \frac{1}{j\omega C}\ \left(\frac{/\cdot j}{/\cdot j}\right) = R + j\left(\omega L - \frac{1}{\omega C}\right)$

**VZPOREDNA VEZAVA**

$$\boxed{\underline{Y}_{nad} = \sum_{k=1}^{n}\underline{Y}_k \ \text{ali}\ \underline{Z}_{nad}^{-1} = \sum_{k=1}^{n}\underline{Z}_k^{-1}}$$

$\underline{Y}_{nad} = \underline{Y}_1 + \underline{Y}_2$

$\frac{1}{\underline{Z}_{nad}} = \frac{1}{\underline{Z}_1} + \frac{1}{\underline{Z}_2}$

$\underline{Z}_{nad} = \frac{\underline{Z}_1\cdot\underline{Z}_2}{\underline{Z}_1 + \underline{Z}_2}$

[Figure: $R$ and $C$ in parallel.]

$\underline{Y}_{nad} = \frac{1}{R} + j\omega C$

[Figure: two parallel branches: $\underline{Z}_1$ = $R$ in series with $L$; $\underline{Z}_2$ = $R$ in series with $C$.]

$\underline{Y}_{nad} = \frac{1}{\underline{Z}_1} + \frac{1}{\underline{Z}_2}$

$\underline{Y}_{nad} = \frac{1}{R + j\omega L} + \frac{1}{R + \frac{1}{j\omega C}}$

- $\frac{1}{a+jb} = \frac{a-jb}{(a+jb)(a-jb)}$
- $\frac{1}{Z e^{j\varphi}} = \frac{1}{Z}\cdot e^{-j\varphi}$

## p94

### KOMPLEKSOR MOČI

Še vedno smo pri pasivnem dvopolnem linearnem vezju. Trenutna moč je določena s produktom vhodne napetosti in toka,

$p(t) = u(t)\cdot i(t) = U_m\cos(\omega t + \varphi_u)\cdot I_m\cos(\omega t + \varphi_i)$

Upoštevajmo adicijski izrek:

$\cos\alpha\cos\beta = \frac12(\cos(\alpha-\beta) + \cos(\alpha+\beta))$

$p(t) = \frac12 U_m I_m\cos(\underbrace{\varphi_u - \varphi_i}_{\varphi}) + \frac12 U_m I_m\cos(2\omega t + \varphi_u + \varphi_i)$

Moč razdelimo na dva dela:

$p_1(t)$ – stalno nenegativen del

$p_2(t)$ – jalov del

Spreminjajoč del v $p(t)$ še enkrat razstavimo:

$\frac12 U_m I_m\cos(2\omega t + \varphi_u + \varphi_i) = \frac12 U_m I_m\cos(2\omega t + 2\varphi_u - \varphi) = \frac12 U_m I_m\cos(2(\omega t + \varphi_u) - \varphi) = \frac12 U_m I_m\cos\varphi\cos 2(\omega t + \varphi_u) + \frac12 U_m I_m\sin\varphi\sin 2(\omega t + \varphi_u)$

Za skupno moč $p(t)$ dobimo:

$p(t) = \underbrace{\frac12 U_m I_m\cos\varphi(1 + \cos 2(\omega t + \varphi_u))}_{p_1(t)} + \underbrace{\frac12 U_m I_m\sin\varphi\sin 2(\omega t + \varphi_u)}_{p_2(t)}$

$$\boxed{P = \overline{p_1} = \frac12 U_m I_m\cos\varphi} \qquad \boxed{\overline{p_2} = 0;\quad Q = \frac12 U_m I_m\sin\varphi}$$

$P$: DELOVNA MOČ. $Q$: JALOVA MOČ – maksimalna vrednost moči $p_2(t)$.

Definirajmo kompleksor navidezne moči $\underline{S}$:

$$\boxed{\underline{S} = P + jQ}$$

$\underline{S} = P + jQ = \frac12 U_m I_m\cos\varphi + j\frac12 U_m I_m\sin\varphi = \frac12 U_m I_m e^{j\varphi} = \frac12\underbrace{U_m e^{j\varphi_u}}_{\underline{U}}\cdot\underbrace{I_m e^{-j\varphi_i}}_{\underline{I}^*} = \frac12\underline{U}\,\underline{I}^*$

[Figure: power triangle in the complex plane: $\underline{S}$ at angle $\varphi$, real part $P$, imaginary part $jQ$.]

## p95

Kompleksor navidezne moči lahko izrazimo tudi s kompleksorjema toka in napetosti:

$$\boxed{\underline{S} = \frac12\underline{U}\,\underline{I}^* = \frac12\underline{Z}I^2 = \frac12\underline{Y}^* U^2}$$

#### ZGLED

$U = 250$ V, $I = 4$ A, $\varphi = 30° \rightarrow \cos\varphi = \frac{\sqrt3}{2}$

$P, Q, S = ?$

$P = \frac12 UI\cos\varphi = 433$ W

$Q = \frac12 UI\sin\varphi = 250$ VAr

$S = \frac12 UI = 500$ VA

$\underline{S} = P + jQ = (433 + j250)$ VA

- $\varphi > 0$ → induktivni karakter bremena

S → navidezna moč [VA]
P → delovna moč [W]
Q → jalova moč [VAr] [var]

### KOMPENZACIJA JALOVE MOČI

Za distributerja električne energije je moteče prenašanje jalovega dela energije; to paralizira omrežje, krivec zanj pa so v glavnem bremena induktivnega značaja. Da bi se neželjeni učinek izmenjavanja energije omilil, se uporablja ukrep kompenzacije. POZOR: to niso izgube.

[Figure: supply voltage $\underline{U}$ on two terminals, supply current $\underline{I}_{dovod}$, load ("breme", $P$, $\cos\varphi$) with current $\underline{I}_m$, and a capacitor $C$ with current $\underline{I}_C$ connected in parallel with the load. Caption: "Bremenu vzporedno priključimo kondenzator."]

$P = 2$ kW, $\cos\varphi = 0{,}8$, $U = 220$ V, $f = 50$ Hz

$S = \frac{P}{\cos\varphi} = 2{,}5$ kVA

$Q = S\cdot\sin\varphi = \sqrt{S^2 - P^2} = 1{,}5$ kvar

## p96

Če se je pri nekompenziranem bremenu del energije izmenjaval med bremenom in omrežjem, potem se ta del energije pri kompenziranem bremenu izmenjuje le med bremenom in kondenzatorjem.

Kompleksor vhodne moči bo:

$\underline{S} = \frac12\underline{U}\,\underline{I}^* = \frac12\underline{U}(\underline{I}_m^* - j\omega C\underline{U}^*) = P + \underbrace{(jQ - j\omega C U^2)}_{\mathrm{Im}\{\underline{S}\} = 0}$

⇒ Če želimo popolno kompenzacijo, mora biti jalova moč enaka 0. Takrat bo kompleksor moči čisto realen.

$Q = \omega C U^2$

$C = \frac{Q}{\omega U^2} = \underline{\underline{98{,}6\ \mu\text{F}}}$

### $j\omega$ – METODA

| KOLIČINA (OPERATOR) | ČASOVNI PROSTOR | KOMPLEKSNI PROSTOR |
|---|---|---|
| tok | $i(t)$ | $\underline{I}$ |
| napetost | $u(t)$ | $\underline{U}$ |
| impedanca | — | $\underline{Z}$ |
| moč | $p(t) = u(t)\cdot i(t)$ | $\underline{S} = P + jQ = \frac12\underline{U}\,\underline{I}^*$ |
| produkt | $a\cdot i(t)$ | $a\cdot\underline{I}$ |
| odvod | $\frac{di}{dt}$ | $j\omega\cdot\underline{I}$ |
| integral | $\int i\,dt$ | $\frac{\underline{I}}{j\omega}$ |
| zamik | $i(t \pm t_1)$ | $\underline{I}e^{\pm j\omega t_1}$ |

- Operacija odvajanja v časovnem prostoru se prevede v množenje z $j\omega$ v kompleksnem prostoru.
- Operacija integriranja v časovnem prostoru se prevede v deljenje z $j\omega$ v kompleksnem prostoru.

## p97

### METODE REŠEVANJA HARMONIČNO VZBUJANIH VEZIJ

[Figure: two-mesh circuit. Left branch: source $\underline{U}_g$ (voltage arrow downwards). Top: coil $jX_1$ (dot on its left end, current $\underline{I}_1$ to the right), middle node, then coil $jX_2$ (dot on its left end, current $\underline{I}_2$ to the right); the coils are coupled by $jX_M$. Middle branch: capacitor $-jX_C$ with current $\underline{I}_3$ downwards and voltage $\underline{U}_3$ downwards. Right branch: resistor $R$. Branch voltage $\underline{U}_1$ runs along the source and $jX_1$ to the middle node; $\underline{U}_2$ runs from the middle node along $jX_2$ and $R$ to the bottom. Meshes I and II are both clockwise.]

$X_1 = 20\ \Omega$, $X_2 = 20\ \Omega$, $X_M = 10\ \Omega$, $X_C = 20\ \Omega$ (REAKTANCE)

$R = 6\ \Omega$, $U_g = 150$ V

#### 1) NEPOSREDNA RABA KIRCHHOFFOVIH ZAKONOV

Tokovna Kirchhoffova enačba,

$-\underline{I}_1 + \underline{I}_2 + \underline{I}_3 = 0$

Dve napetostni,

$\underline{U}_1 + \underline{U}_3 = 0 \qquad -\underline{U}_3 + \underline{U}_2 = 0$

Vejne napetosti so povezane z vejnimi toki:

$\underline{U}_1 = -\underline{U}_g + jX_1\underline{I}_1 + jX_M\underline{I}_2$

$\underline{U}_2 = jX_2\underline{I}_2 + jX_M\underline{I}_1 + R_2\underline{I}_2$ [Note: $R_2$ as in the scan; it is $R$ in the figure.]

$\underline{U}_3 = -jX_C\underline{I}_3$

Lahko izrazimo tudi toke:

$\underline{I}_1 = \frac{\underline{U}_1 + \underline{U}_g - jX_M\underline{I}_2}{jX_1}$

$\underline{I}_2 = \frac{\underline{U}_2 - jX_M\underline{I}_1}{jX_2}$ [Note: as in the scan; with $R$ the denominator should be $R + jX_2$.]

$\underline{I}_3 = \frac{j\underline{U}_3}{X_C}$

$-\underline{I}_1 + \underline{I}_2 + \underline{I}_3 = 0$

$jX_1\underline{I}_1 + jX_M\underline{I}_2 - jX_C\underline{I}_3 = \underline{U}_g$

$jX_M\underline{I}_1 + (R + jX_2)\underline{I}_2 + jX_C\underline{I}_3 = 0$

PO STOLPCIH VSTAVLJAMO ISTE SPREMENLJIVKE

## p98

#### 2) METODA ZANČNIH TOKOV

Obema zankama priredimo zančna toka $\underline{J}_I$ in $\underline{J}_{II}$, s katerima moremo izraziti vejne toke.

$\underline{I}_1 = \underline{J}_I$

$\underline{I}_2 = \underline{J}_{II}$

$\underline{I}_3 = \underline{J}_I - \underline{J}_{II}$

Pri konceptu zančnih tokov se ponovno opremo na oba Kirchhoffova zakona:

$j(X_1 - X_C)\underline{J}_I + jX_C\underline{J}_2 = \underline{U}_g - jX_M\underline{J}_2$

$jX_C\underline{J}_I + (R + j(X_2 - X_C))\underline{J}_2 = -jX_M\underline{J}_1$

$\left.\begin{array}{l} 0\,\underline{J}_1 + j30\,\underline{J}_2 = 150 \\ j30\,\underline{J}_1 + 6\,\underline{J}_2 = 0 \end{array}\right\} \Rightarrow \underline{J}_1 = 1\ \text{A},\quad \underline{J}_2 = -j5\ \text{A}$

#### 3) METODA SPOJIŠČNIH POTENCIALOV

(only the heading, no text)

### STAVKI O HARMONIČNO VZBUJANIH VEZJIH

**STAVEK SUPERPOZICIJE**

V kompleksnem prostoru velja ta stavek za linearna vezja, ki so vzbujana s koherentnimi viri → istih frekvenc in istih faz

V nasprotnem, ko viri niso koherentni, omenjeni stavek v kompleksnem ne velja, velja v časovnem prostoru.

- Vire vezja deaktiviramo:

[Figure: a voltage source is replaced by closed terminals (short circuit), a current source by open terminals (open circuit).]

Napetostni vir nadomestimo z zaprtimi sponkami.

Tokovni vir nadomestimo z odprtimi sponkami.

## p99

#### ZGLED: HARMONIČNA NAPETOST Z OFFSETOM

[Figure: DC source $U_0$ (+ on top) in series with AC source $u_g$ (+ on top), then resistor $R$ (current $i_\sim$ to the right), then a parallel combination of $R$ and $L$ back to the sources.]

$U_0 = 10$ V

$u_g = 10\ \text{V}\cos\omega t$

$\omega L = R = 1\ \Omega$

**1. ZA HARMONIČNI DEL**

Enosmerni vir izključimo in ga nadomestimo s kratkim stikom.

Za harmonični vir je impedanca vezja enaka

$\underline{Z} = R + \frac{Rj\omega L}{R + j\omega L} = \frac{3+j}{2}$

Kompleksor toka $\underline{I}_\sim$ bo:

$\underline{I}_\sim = \frac{\underline{U}_g}{\underline{Z}} = 2\cdot\frac{10e^{j0}}{3+j} = (6 - j2)$ A

Časovna oblika:

$i_\sim = \sqrt{40}\cos(\omega t - \mathrm{arctg}\,1/3)\ \text{A} = 6{,}32\cos(\omega t - 0{,}32)$ A

**2. ZA ENOSMERNI DEL**

Drugi vir kratko sklenemo. V enosmernih razmerah je idealna tuljava kratek stik.

[Figure: loop of a 10 V DC source and $R = 1\ \Omega$, clockwise current $I$.]

$I = \frac{10\ \text{V}}{1\ \Omega} = 10$ A

Skupen tok je

$i = I + i_\sim = (10 + 6{,}32\cos(\omega t - 0{,}32))$ A

## p100

Izračunajmo še povprečno moč v vezju:

$P = \overline{(U_0 + u_g)\cdot(I + i_\sim)} = \overline{U_0 I} + \underbrace{\overline{U_0 i_\sim}}_{=0} + \underbrace{\overline{u_g I}}_{=0} + \overline{u_g i_\sim}$

Povprečji mešanih členov sta nič, saj sta to čisti harmonični funkciji.

$\overline{U_0 I} = \frac{U_0^2}{R} = 100$ W

$\overline{u_g i_\sim} = \mathrm{Re}\left(\frac12\underline{U}_g\underline{I}_\sim^*\right) = 30$ W

$P = P_= + P_\sim = \underline{\underline{130\ \text{W}}}$

Če so v vezju vsi viri med seboj nekoherentni, potem je delovna moč na posameznem uporu enaka vsoti moči, ki bi jih na njem ločeno povzročali posamezni viri.

**STAVEK O NADOMESTITVI**

Če v harmonično vzbujanem vezju poznamo tok veje ($\underline{I}$) ali napetost veje ($\underline{U}$), potem moremo vejo zamenjati s tokovnim virom $\underline{I}_g = \underline{I}$ ali napetostnim virom $\underline{U}_g = \underline{U}$. Razmere v vezju ostanejo nespremenjene.

[Figure: a branch with impedance $\underline{Z}$, current $\underline{I}$ and voltage $\underline{U}$ is replaced either by a current source $\underline{I}$ (same direction) or by a voltage source $\underline{U}$.]

**STAVEK THEVENINA IN NORTONA**

[Figure: "AKTIVNO LINEARNO DVOPOLNO VEZJE" with terminals A, B ≡ "Theveninovo nadomestno vezje" (source $\underline{U}_T$, arrow downwards, in series with $\underline{Z}_T$, terminals A, B) ≡ "Nortonovo nadomestno vezje" (current source $\underline{I}_N$, arrow upwards, in parallel with $\underline{Z}_N$, terminals A, B).]

Med vsemi tremi elementi velja zveza $\underline{U}_T = \underline{Z}_{not}\cdot\underline{I}_N$

Notranja impedanca dvopola med sponkama A in B je:

$\underline{Z}_T = \underline{Z}_N = \underline{Z}_{not}$

## p101

### ZGLED: AVTOTRANSFORMATOR

[Figure: source $\underline U_g$ across a winding (R, L) with a sliding tap; upper part $N_1$, lower part $N_2$; terminal A at the tap, B at the bottom. Equivalent circuit: $\underline U_g$ in series with $R_1$, $L_1$ (together $\underline Z_1$), then node A; from A down to B: $R_2$, $L_2$ (together $\underline Z_2$) with current $\underline I$. $L_1$ and $L_2$ are coupled by $jX_M$, dots at the left end of $L_1$ and the top of $L_2$.]

Delilnik razdeli ovoje na zgornje in spodnje;

$$N = N_1 + N_2$$

Zgornji in spodnji del upornosti sta:

$$R_1 = R\cdot\frac{N_1}{N} \qquad R_2 = R\cdot\frac{N_2}{N}$$

→ premosorazmerni s številom ovojev N

Induktivnosti sta:

$$L_1 = L\cdot\left(\frac{N_1}{N}\right)^2 \qquad L_2 = L\cdot\left(\frac{N_2}{N}\right)^2$$

$$k=1 \rightarrow M = \sqrt{L_1L_2} = L\cdot\frac{N_1N_2}{N^2}$$

Napetost odprtih sponk bo kar napetost na spodnjem delu navitja,

[Figure: Thevenin equivalent: source $\underline U_T$ in series with $\underline Z_T$, terminals A and B.]

$$\underline U_T = \frac{\underline U_g}{\underline Z_1+\underline Z_2+2jX_M}(\underline Z_2+jX_M)$$

Pri deaktiviranem $\underline U_g$ dobimo notranjo impedanco.

[Figure: two parallel branches between A and B, voltage $\underline U$ from A to B, total current $\underline I$ into A. Left branch: $\underline I_1$ down through $jX_1$ (dot at the bottom) and $R_1$. Right branch: $\underline I_2$ down through $jX_2$ (dot at the top) and $R_2$. Coupling $jX_M$.]

- Na sponke priključimo napetost $\underline U$.

$$\underline Z_T = \frac{\underline U}{\underline I} \qquad \underline I = \underline I_1+\underline I_2$$

Leva veja: $\underline U = \underline Z_1\underline I_1 - jX_M\underline I_2$

Desna veja: $\underline U = -jX_M\underline I_1 + \underline Z_2\underline I_2$

## p102

$$\underline I_1 = \frac{\underline Z_2+jX_M}{\underline Z_1\underline Z_2+X_M^2}\cdot\underline U$$

$$\underline I_2 = \frac{\underline Z_1+jX_M}{\underline Z_1\underline Z_2+X_M^2}\cdot\underline U$$

$$\Rightarrow \underline Z_T = \frac{\underline Z_1\underline Z_2+X_M^2}{\underline Z_1+\underline Z_2+2jX_M}$$

[Note: the scan has $-2jX_M$ in the denominator of $\underline Z_T$; the sum of the two currents above gives $+2jX_M$.]

### STAVEK TELLEGENA

Če kazalce vejnih tokov in vejnih napetosti označujemo istosmiselno, dobimo relacijo

$$\boxed{\sum_{j=1}^{n}\frac12\underline U_j\underline I_j^* = 0}$$

Vsota kompleksorjev moči po posameznih vejah je enaka nič.

[Figure: an impedance and a source, each with $\underline I$ and $\underline U$ pointing the same way (left to right); the current direction at the source is marked with "!".]

### STAVEK NAJVEČJE MOČI

Ta stavek se nanaša na delovno moč $P_b$ na kompleksnem bremenu $\underline Z_b = R_b+jX_b$, ki ga priključimo na realen napetostni ali tokovni vir.

[Figure: source $\underline U_g$ in series with $\underline Z_g$, feeding the load $\underline Z_b$ (power $P_b$) with current $\underline I$; terminal voltage $\underline U$.]

Zastavlja se vprašanje: kolikšen naj je $\underline Z_b$, da bo moč $P_b$ na njem največja?

Tok $\underline I$ v vezju je:

$$\underline I = \frac{\underline U_g}{\underline Z_g+\underline Z_b} = \frac{\underline U_g}{(R_g+R_b)+j(X_g+X_b)}$$

Moč $P_b$ je dalje:

$$P_b = \mathrm{Re}\left[\frac12\underline Z_bI^2\right] = \frac{U_g^2}{2}\,\frac{R_b}{(R_g+R_b)^2+(X_g+X_b)^2} = f(R_b,X_b)$$

Očitno je $P_b$ odvisen od realne in imaginarne komponente bremenske impedance; je funkcija dveh spremenljivk.

## p103

Parcialno odvajajmo:

$$\frac{\partial P_b}{\partial R_b} = \dots = 0 \Rightarrow R_b = R_g$$

$$\frac{\partial P_b}{\partial X_b} = \dots = 0 \Rightarrow X_b = -X_g$$

Ekstrem, ki je tudi maksimum moči $P_b$, nastopi pri

$$\boxed{\underline Z_b = \underline Z_g^*}$$

in takrat doseže maksimalno moč

$$\boxed{P_{b\,max} = \frac{U_g^2}{8R_g}}$$

- Poseben primer, ko je bremenska upornost čisto realna ($X_b=0$)

Za $R_b$ dobimo:

$$R_b = |\underline Z_g| = \sqrt{R_g^2+X_g^2}$$

Za maksimalno moč pa:

$$P_{b\,max} = \frac{U_g^2}{4(R_g+|\underline Z_g|)}$$

### STAVEK RECIPROČNOSTI

Če imamo na voljo pasivno linearno štiripolno vezje, potem dobimo z razmislekom,

$$\boxed{\left.\frac{\underline U_1}{\underline I_2}\right|_{\underline I_1=0} = \left.\frac{\underline U_2}{\underline I_1}\right|_{\underline I_2=0}}$$

$$\begin{bmatrix}\underline U_1\\ \underline U_2\end{bmatrix} = \begin{bmatrix}j\omega L_1 & j\omega M\\ j\omega M & j\omega L_2\end{bmatrix}\cdot\begin{bmatrix}\underline I_1\\ \underline I_2\end{bmatrix}$$

## p104

# TRANSFORMATOR

A) idealizirani (brezizgubni, $k=1$)

B) idealni ($\mu\to\infty$)

C) realni

### A) IDEALIZIRANI TRANSFORMATOR

Shema:

[Figure: closed rectangular core ($\mu=\mu_0\mu_r$, reluctance $R_m$, flux $\Phi$) with two windings $N_1$ (left: $\underline U_1$, $\underline I_1$ in) and $N_2$ (right: $\underline U_2$, $\underline I_2$ in). Both windings have $R=0$; hysteresis and eddy losses $P_h\to0$, $P_v\to0$.]

Nadomestno vezje:

[Figure: source $\underline U_g$ on the primary ($\underline U_1$, $\underline I_1$ into $L_1$), coupling M with $k=1$, dots at the top of both windings; secondary $L_2$ with $\underline U_2$, $\underline I_2$ into the winding, load $\underline Z_b$. The outgoing secondary current is marked $(-\underline I_2)$ !]

Transformator tvorita dve navitji na skupnem feromagnetnem jedru, ki ju čvrsto magnetno poveže.

Napetostni enačbi za dve sklopljeni navitji:

$$\underline U_1 = j\omega L_1\underline I_1+j\omega M\underline I_2$$

$$\underline U_2 = j\omega M\underline I_1+j\omega L_2\underline I_2$$

Induktivnosti navitij in medsebojna induktivnost:

$$L_1 = \frac{N_1^2}{R_m},\quad L_2=\frac{N_2^2}{R_m},\quad M=\frac{N_1N_2}{R_m}\ \text{ oz. }\ M=\sqrt{L_1L_2}$$

→ upoštevamo popoln sklep

Izrazimo vhodni količini z izhodnima,

$$\underline I_1 = \frac{\underline U_2}{j\omega M}+\frac{L_2}{M}(-\underline I_2)$$

$$\underline U_1 = j\omega L_1\left(\frac{\underline U_2}{j\omega M}-\frac{L_2}{M}\underline I_2\right)+j\omega M\underline I_2 = \frac{L_1}{M}\underline U_2$$

[Note: the scan has $j\omega L_2\underline I_2$ as the last term; by the voltage equation above it is $j\omega M\underline I_2$.]

$$\begin{bmatrix}\underline U_1\\ \underline I_1\end{bmatrix} = \begin{bmatrix}L_1/M & 0\\ 1/j\omega M & L_2/M\end{bmatrix}\cdot\begin{bmatrix}\underline U_2\\ (-\underline I_2)\end{bmatrix}\quad\text{VERIŽNA MATRIKA}$$

Pri verižnem zapisu četveropolnih enačb je dogovor, da označujemo tok $\underline I_2$ ven iz vezja

## p105

### 1) NAPETOSTNA PRESTAVA

Napetosti na navitjih sta v stalnem razmerju $N_1/N_2=n$, ne glede na to, kolikšen je sekundarni tok $\underline I_2$,

$$\underline U_1 = \frac{L_1}{M}\underline U_2 = \frac{N_1}{N_2}\underline U_2 = n\,\underline U_2$$

n – prestava

To velja, ker je $k=1$

### 2) MAGNETILNI TOK

Če so na sekundarni strani sponke odprte ($|\underline Z_b|\to\infty$), teče na primarni strani tok

$$\underline I_2 = 0$$

$$\underline I_1 = \frac{\underline U_2}{j\omega M} = \frac{\underline U_1}{j\omega L_1} = \underline I_{1m}$$

Za transformator rečemo, da je v prostem teku.

### 3) RAVNOTEŽNI TOK

Če je sekundarna stran obremenjena z bremensko impedanco $\underline Z_b$, teče skozi njo tok $(-\underline I_2)=\underline I_b=\underline U_2/\underline Z_b$. Ta izzove na primarni strani dodaten (ravnotežni) tok

$$\underline I_1 = \underline I_{1m}+\underbrace{\frac{N_2}{N_1}(-\underline I_2)}_{\underline I_{1r}} = \underline I_{1m}+\underline I_{1r} = \underline I_{1m}+\frac1n(-\underline I_2)$$

Pri pogoju $\underline I_{1m}\ll\underline I_{1r}$ dobimo tokovno prestavo:

$$\underline I_1\approx\underline I_{1r} = -\frac{N_2}{N_1}\underline I_2 = -\frac1n\underline I_2$$

### 4) MAGNETNA NAPETOST NA JEDRU

Feromagnetno jedro magnetita oba toka $\underline I_1$ in $\underline I_2$. Magnetna napetost je vsota,

$$\underline\Theta = N_1\underline I_1+N_2\underline I_2 = N_1\underline I_{1m}+\underbrace{N_1\frac{N_2}{N_1}(-\underline I_2)+N_2\underline I_2}_{0} = N_1\underline I_{1m}$$

Magnetna napetost je neodvisna od bremenskega toka in je enaka magnetni napetosti v praznem teku.

### 5) TRANSFORMACIJA IMPEDANCE

Impedanca, ki jo generator čuti na vhodni strani, je

$$\underline Z_{vh} = \frac{\underline U_1}{\underline I_1} = \frac{n\,\underline U_2}{\frac{\underline U_2}{j\omega M}+\frac1n(-\underline I_2)}\quad\begin{matrix}/:(-\underline I_2)\\ /:(-\underline I_2)\end{matrix}$$

## p106

$$\underline Z_{vh} = \frac{n\,\underline Z_b}{\frac{\underline Z_b}{j\omega M}+\frac1n}$$

### 6) TRANSFORMACIJA MOČI

Kompleksor moči $\underline S_1$ na vhodu:

$$\underline S_1 = \frac12\underline U_1\underline I_1^* = \frac12\underline U_1\underline I_{1m}^*+\frac12\underline U_1\frac1n(-\underline I_2)^*,\qquad \underline I_1^*=\underline I_{1m}^*+\underline I_{1r}^*$$

$$\underline S_1 = jQ_{1m}+\underbrace{\underline S_2}_{\underline S_b},\qquad P_1=P_2$$

[Figure: complex plane (axes 1, j): $\underline S_1$ is the sum of $\underline S_2$ and the vertical phasor $jQ_{1m}$.]

Glede na to, da je magnetilni tok zanemarljivo majhen, lahko pišemo: $\underline S_1\approx\underline S_2$

### B) IDEALNI TRANSFORMATOR

Ko je magnetno jedro idealno, je njegova permeabilnost "neskončna". V tem primeru gredo tudi induktivnosti proti neskončnosti ($L_1,L_2,M\to\infty$)

1) $\underline U_1 = n\,\underline U_2$
2) $\underline I_{1m}\to0$
3) $\underline I_1 = -\frac1n\underline I_2$
4) $\underline\Theta\to0$
5) $\underline Z_{vh} = n^2\underline Z_b$
6) $\underline S_1=\underline S_2$

[Figure, top: ideal transformer $N_1:N_2$, dots at the top of both windings, $\underline U_1$, $\underline U_2$, both currents $\underline I_1$, $\underline I_2$ into the dotted ends. Figure, bottom: the same with $j\omega L_1$ in parallel with the primary; $\underline I_1$ splits into $\underline I_{1m}$ (through $j\omega L_1$) and $\underline I_{1r}$ (into $N_1$).]

### C) REALNI TRANSFORMATOR

[Figure: ideal transformer $N_1:N_2$. Primary side: series resistor ("žice") and series inductor ("stresanje"), then in parallel with $N_1$ a resistor ("histerezne + vrtinčne") and an inductor ("fluks v jedru"). Secondary side: series inductor ("stresanje") and series resistor ("žice").]

V vezje dodamo, kar smo zamolčali:

- Vrtinčne in histerezne izgube. V modelnem vezju jih ponazorimo z uporom.

## p107

- Stresanje magnetnega polja
- Navitje ni idealno ($R\ne0$)

Modelna vezja smo risali za normalno obratovanje transformatorja. Če imamo udare, strele, kratke stike, nimamo normalnega obratovanja.

[Figure: two transients against time: a single pulse with a fast rise and slow decay, and a damped oscillation.]

→ upad aperiodičnih signalov

# ZAPOREDNA VEZAVA UPORA, TULJAVE IN KONDENZATORJA

[Figure: series circuit R, $\omega L$, $\frac{1}{\omega C}$ with current i, voltages $u_R$, $u_L$, $u_C$ and total voltage u at the terminals.]

ZAPOREDNI NIHAJNI KROG, FILTER

$$i = I_m\cos\omega t$$

$$u = u_R+u_L+u_C = R\cdot i+L\cdot\frac{di}{dt}+\frac1C\int i\cdot dt$$

$$u = U_m\cos(\omega t+\varphi) = RI_m\cos\omega t-\omega LI_m\sin\omega t+\frac{1}{\omega C}I_m\sin\omega t$$

ADICIJSKI IZREK

$$\cos(\alpha+\beta) = \cos\alpha\cdot\cos\beta-\sin\alpha\cdot\sin\beta$$

$$U_m(\cos\omega t\cdot\cos\varphi-\sin\omega t\cdot\sin\varphi) = RI_m\cos\omega t+\left(\frac{1}{\omega C}-\omega L\right)I_m\sin\omega t$$

Združimo kosinuse in sinuse:

$$U_m\cos\varphi = R\cdot I_m$$

$$U_m\sin\varphi = \left(\omega L-\frac{1}{\omega C}\right)I_m$$

- Enačbi kvadriramo in seštejemo:

$$U_m^2(\cos^2\varphi+\sin^2\varphi) = U_m^2 = I_m^2\left(R^2+\left(\omega L-\frac{1}{\omega C}\right)^2\right)$$

$$U_m = I_m\underbrace{\sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}}_{Z}$$

## p108

Absolutna vrednost impedance nihajnega kroga

$$\boxed{Z = \sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}}$$

- Enačbi delimo:

$$\frac{U_m\sin\varphi}{U_m\cos\varphi} = \boxed{\mathrm{tg}\,\varphi = \frac{\omega L-\frac{1}{\omega C}}{R}}$$

V časovnem prostoru:

$$u(t) = I_m\sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}\cdot\cos\left(\omega t+\mathrm{arctg}\frac{\omega L-\frac{1}{\omega C}}{R}\right)$$

### KAZALČNI DIAGRAM ZAPOREDNEGA NIHAJNEGA KROGA

[Figure: complex plane: R along Re, $j\omega L$ up from its tip, $1/j\omega C$ back down; the resultant is $\underline Z$ at angle $\varphi$.]

$$\underline Z = R+j\left(\omega L-\frac{1}{\omega C}\right)$$

$$\underline U = \underline Z\cdot\underline I$$

$$\mathrm{tg}\,\varphi = \frac{\omega L-\frac{1}{\omega C}}{R}$$

a) $\omega L>\frac{1}{\omega C}$, $\varphi>0$: INDUKTIVNI ZNAČAJ

[Figure: R to the right, $j(\omega L-\frac{1}{\omega C})$ up, resultant $\underline Z$.]

b) $\omega L=\frac{1}{\omega C}$, $\varphi=0$: OHMSKI ZNAČAJ, RESONANCA VEZJA

[Figure: R to the right; $j\omega L$ up and $\frac{1}{j\omega C}$ down are equal and cancel.]

c) $\omega L<\frac{1}{\omega C}$, $\varphi<0$: KAPACITIVNI ZNAČAJ

[Figure: R to the right, $j(\omega L-\frac{1}{\omega C})$ down.]

## p109

### FREKVENČNA KARAKTERISTIKA ZAPOREDNEGA NIHAJNEGA KROGA

[Figure: against $\omega$: $|\underline I(\omega)|$ has its maximum at $\omega_0$, $|\underline Z(\omega)|$ has its minimum there. Dashed: $\frac{1}{\omega C}$ falling, $\omega L$ – linearno narašča, R – konstanta; the $\omega L$ and $\frac{1}{\omega C}$ lines cross at $\omega_0$.]

Frekvenčna odvisnost absolutne vrednosti impedance in amplitude toka v zaporednem nihajnem vezju.

Tok ima največjo amplitudo pri frekvenci $\omega_0$, takrat je vezje v resonanci: govorimo o tokovni resonanci v zaporednem nihajnem krogu.

[Figure: $\varphi(\omega)$ rises from $-\frac\pi2$ through 0 at $\omega_0$ towards $+\frac\pi2$; regions: C below $\omega_0$, R at $\omega_0$, L above.]

Resonančna krožna frekvenca $\omega_0$:

Nastopi takrat, ko je vsota reaktanc reaktivnih elementov nična.

$$\boxed{\omega_0L-\frac{1}{\omega_0C}=0 \Rightarrow \omega_0=\frac{1}{\sqrt{LC}} \Rightarrow f_0=\frac{1}{2\pi\sqrt{LC}}}$$

Kako spremenljiv upor vpliva na odziv?

[Figure: series circuit with variable resistor R, L and C.]

## p110

[Figure: resonance curves against $\omega$ for three resistances: $R\to0$ goes to infinity at resonance, R has a finite peak, $R\to\infty$ is low and flat.]

Upornost vpliva na odziv resonance. Če je upor majhen, je odziv intenziven. Če je upor velik, je resonanca izravnana.

[Figure: $\varphi(\omega)$ for the same resistances: $R\to0$ is a step ("stopnica") at resonance, R is a steep S-curve, $R\to\infty$ is a gentle one.]

# VZPOREDNA VEZAVA UPORA, TULJAVE IN KONDENZATORJA

[Figure: R, L and C in parallel, supply voltage u, total current i.]

VZPOREDNI NIHAJNI KROG

Glede na prejšnji nihajni krog se tu napetostno-tokovne razmere ravno obrnejo.

Absolutna vrednost admitance:

$$Y = \sqrt{\left(\frac1R\right)^2+\left(\omega C-\frac{1}{\omega L}\right)^2}$$

$$\mathrm{tg}\,\varphi = \frac{\omega C-\frac{1}{\omega L}}{G}$$

## p111

[Figure, left: complex plane: G along Re, $j\omega C$ up, $\frac{1}{j\omega L}$ down, resultant $\underline Y$. Figure, right: against $\omega$: $|\underline U(\omega)|$ has its maximum at $\omega_0$, $|\underline Y(\omega)|$ has its minimum there.]

# ENERGIJSKE RAZMERE (V RESONANCI)

[Figure: powers against t: $p_C$ and $p_L$ are sinusoidal around zero, $p_L$ "v protifazi z $p_C$"; $p_R$ is always $\ge0$ and pulsates at the same frequency.]

Energijo si podajata kondenzator in tuljava. Ko je na kondenzatorju moč maksimalna, je na tuljavi minimalna. Na uporu se energija porablja, na reaktivnih elementih pa se shranjuje.

Faktor delavnosti:

$$Q = 2\pi\frac{\text{energija v sistemu v resonanci}}{\text{energija izgubljena v sistemu v resonanci}} = 2\pi\cdot\frac{LI_m^2/2}{R\left(\frac{I_m}{\sqrt2}\right)^2T_0} = 2\pi f_0\frac LR = \frac{\omega_0L}{R}$$

$$\boxed{Q=\frac{\omega_0L}{R}}$$

Definiran faktor delavnosti izven resonance:

$$Q = \frac{\omega L}{R}$$

$$Q = \frac{U_L}{U} = \frac{I_L}{I}$$

→ v resonanci: $U=U_R$

## p112

# PASOVNA ŠIRINA FILTRA, RAZGLAŠENOST, KVALITETA

$$\left(\omega L-\frac{1}{\omega C}\right) = \omega_0L\left(\frac{\omega}{\omega_0}-\frac{1}{\omega\omega_0LC}\right) = \omega_0L\underbrace{\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)}_{\nu\ -\ \text{razglašenost}},\qquad \omega_0^2=\frac{1}{LC}$$

$$\boxed{\nu = \frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}}$$

Razglašenost pove, koliko smo oddaljeni od resonančne frekvence.

Bočna frekvenca:

$$\frac{I_{\omega_0}}{I_\omega} = \frac{U/R}{U/Z} = \frac{\sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}}{R} = \sqrt2$$

$$= \sqrt{1+\left(\frac{\omega_0L}{R}\cdot\nu\right)^2} = \sqrt{1+1^2}$$

[Figure: $|\underline I(\omega)|$ with peak $I_{\omega_0}$ at $\omega_0$; the level $I_\omega=\frac{I_{\omega_0}}{\sqrt2}$ is reached at $\omega_s$ (below) and $\omega_z$ (above); bandwidth B is the distance between them.]

Pasovno širino določata krožni frekvenci, pri katerih je amplituda toka enaka 70,7 % maksimalne amplitude.

$$B = \omega_z-\omega_s$$

$$B = f_z-f_s\quad[\mathrm{Hz}]$$

Kvaliteta vezja Q:

$$Q\cdot\frac{\omega_0L}{R}\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right) = \pm1$$

[Note: so in the scan; since $Q=\frac{\omega_0L}{R}$, the "·" is most likely meant as "=".]

$$Q\cdot\left(\frac{\omega_z}{\omega_0}-\frac{\omega_0}{\omega_z}\right) = 1$$

$$Q\cdot\left(\frac{\omega_s}{\omega_0}-\frac{\omega_0}{\omega_s}\right) = -1$$

$$\omega_0 = \sqrt{\omega_s\cdot\omega_z}$$

## p113

# SPLOŠNO O RESONANCI

### VZPOREDNI NIHAJNI KROG Z IZGUBNO TULJAVO

[Figure: branch R in series with L, in parallel with C; angular frequency $\omega$.]

Pri osnovnih nihajnih krogih smo videli, da vhodni tok ali vhodna napetost doseže maksimalno vrednost takrat, ko je imaginarni del impedance ali admitance nič. V splošnem, ko imamo neko poljubno (RLC) vezje, pa temu ni več tako.

Za admitanco dobimo:

$$\underline Y = j\omega C+\frac{1}{R+j\omega L}$$

Ta je čisto realna pri frekvenci:

$$\mathrm{Im}(\underline Y)=0$$

$$\omega_0 = \sqrt{\frac{1}{LC}-\frac{R^2}{L^2}}$$

### VEZJE S PARALELNO IN SERIJSKO RESONANČNO FREKVENCO

[Figure: branch $C_1$ in series with L, in parallel with $C_2$; angular frequency $\omega$.]

Zapišimo admitanco

$$\underline Y = j\omega C_2+\frac{1}{j\omega L+\frac{1}{j\omega C_1}} = j\left(\omega C_2+\frac{\omega C_1}{1-\omega^2LC_1}\right)$$

$$\mathrm{Im}(\underline Y)=0=\frac{\omega C_2-\omega^3LC_1C_2+\omega C_1}{1-\omega^2LC_1}$$

- $\omega_1=\sqrt{LC_1}$: pol funkcije [Note: so in the scan; the denominator above gives $\omega_1=1/\sqrt{LC_1}$.]
- $\omega_2=\sqrt{(C_1+C_2)/LC_1C_2}$: ničla
- $\omega_3=0$: ni zanimiva

## p114

Ničle funkcije ustrezajo frekvencam napetostne resonance, poli pa frekvencam tokovne resonance.

Resonanca ni nujno ena sama. Bolj, ko je vezje kompleksno, več je lahko resonanc.

# TRIFAZNI SISTEMI

Ideja večfaznosti je vznikla Nikoli Tesli (kot dvofaznost), svojo dovršitev pa je zadeva dosegla v trifaznem sistemu.

LASTNOSTI (PREDNOSTI):

1) Manjša poraba materiala
2) Skupna moč je konstantna
3) Vrtilno magnetno polje

## GENERATORSKI DEL

[Figure: three-phase generator cross-section: rotor electromagnet with current I turning counter-clockwise with $\omega$; stator windings around it, clockwise from the top: 1, 3', 2, 1', 3, 2'. Conductor 1 has the current out of the page, 1' into the page.]

Magnetni pretok vrtečega elektromagneta prehaja tudi skozi navitja na obodu statorja; v njih se inducirajo tri med seboj fazno premaknjene harmonične napetosti.

Navitja so med seboj fazno zamaknjena za $2\pi/3$, za enak kot so med seboj fazno zamaknjene tudi inducirane napetosti v navitjih. Zapišimo jih takole:

$$u_1 = U_m\cos(\omega t+\alpha)$$

$$u_2 = U_m\cos(\omega t+\alpha\mp2\pi/3)$$

$$u_3 = U_m\cos(\omega t+\alpha\mp4\pi/3)$$

[Note: the sign in $u_3$ looks like $\pm$ in the scan; with the upper sign for the positive sequence, as the text below says, it has to be $\mp4\pi/3$.]

V predznakih tretjinskih kotov se skrivata fazni zaporedji: pri zgornjih predznakih je fazno zaporedje pozitivno, pri spodnjih pa je negativno.

## p115

[Figure: $u_1$, $u_2$, $u_3$ against t, shifted by a third of a period each. Order of the peaks $u_1, u_2, u_3$: pozitivno zaporedje faz; order 1, 3, 2: negativno zaporedje faz.]

### SISTEM TRIFAZNEGA GENERATORJA

[Figure: three sources $u_1,\underline U_1$; $u_2,\underline U_2$; $u_3,\underline U_3$ with the minus poles joined and grounded (terminal 0), plus poles at terminals 1, 2, 3; currents $i_1,\underline I_1$; $i_2,\underline I_2$; $i_3,\underline I_3$ flow out, $i_0$ flows back in through 0 ("po dogovoru označimo notri").]

Za skupno zvezdišče velja:

$$i_1+i_2+i_3=i_0$$

$$\underline I_1+\underline I_2+\underline I_3=\underline I_0$$

# OZNAČEVANJE KAZALCEV V ENERGETIKI

1) "Amplitudni" kazalci

$$u(t) = U_m\cos(\omega t+\alpha_u) \rightarrow \underline U=U_me^{j\alpha_u} \rightarrow u=\mathrm{Re}(\underline Ue^{j\omega t})$$

2) "Efektivni" kazalci

$$u(t) = \underbrace{\sqrt2U_{ef}}_{U_m}\cos(\omega t+\alpha_u) \rightarrow \underline U=U_{ef}e^{j\alpha_u} \rightarrow u=\mathrm{Re}(\sqrt2\,\underline Ue^{j\omega t})$$

$$i(t) = \sqrt2I_{ef}\cos(\omega t+\alpha_i) \rightarrow \underline I=I_{ef}e^{j\alpha_i}$$

V elektroenergetiki je sprejeto, da absolutna vrednost kazalca ustreza efektivni vrednosti harmonične količine.

V čem je prikladnost drugačnega dogovora? V izrazu za kazalec moči izostane "polovička"

$$\underline S = P+jQ = \underline U\cdot\underline I^*$$

Impedanca ostane enaka.

## p116

### FAZNE IN MEDFAZNE NAPETOSTI V KAZALČNEM DIAGRAMU

[Figure: phasors: $\underline U_1$ at 90°, $\underline U_2$ at −30°, $\underline U_3$ at 210°; line voltages $\underline U_{12}$ at 120° (drawn as $\underline U_1$ plus $-\underline U_2$), $\underline U_{23}$ at 0°, $\underline U_{31}$ at 240°. Rotation $\omega$ counter-clockwise.]

Fazne napetosti: $\underline U_1,\underline U_2,\underline U_3$

Medfazne napetosti: $\underline U_{12},\underline U_{23},\underline U_{31}$

$$\underline U_{12}=\underline U_1-\underline U_2$$

Kazalci tvorijo enakostranične trikotnike. Očitno bo veljala zveza:

$$\boxed{U_m=\sqrt3\cdot U_f}$$

Simetrični trifazni sistem napetosti predstavljajo trije enaki izmenični generatorji, ki imajo amplitude napetosti enake, fazno pa so napetosti zamaknjene za $2\pi/3$.

# BREMENSKI DEL

### TRIFAZNO BREME V ZVEZDA VEZAVI

→ s povratnim vodnikom

[Figure: generator GEN with terminals 1, 2, 3, 0; loads $\underline Z_1$, $\underline Z_2$, $\underline Z_3$ with currents $\underline I_1$, $\underline I_2$, $\underline I_3$, each from its phase to the common conductor 0. On the right the same drawn as a star, with the star point connected to 0.]

## p117

Pri tej vezavi so posamezni fazni toki povsem neodvisno določeni s faznimi napetostmi in impedancami v posameznih fazah,

$$\underline I_k = \frac{\underline U_k}{\underline Z_k} = \underline Y_k\underline U_k\qquad k=1,2,3$$

Tok povratnega vodnika je vsota faznih tokov,

$$\underline I_0 = \sum_{k=1}^{3}\underline I_k$$

V primeru, da je breme simetrično, je povratni tok nič, saj je vsota kazalcev sistema simetričnih napetosti enaka nič.

→ brez povratnega vodnika

[Figure: three grounded sources feed $\underline Z_1$, $\underline Z_2$, $\underline Z_3$ (currents $\underline I_1$, $\underline I_2$, $\underline I_3$) through terminals 1, 2, 3; the loads meet in a star point with potential $\underline V_0=\underline V_{zv}$, which is not connected to terminal 0.]

Drugačnost je razvidna: če je prej nevtralni vodnik zagotavljal zvezdišču izhodiščni potencial, ga sedaj ne. Prej znane napetosti bremen so postale neznane.

Vpeljimo $\underline V_0$ kot kazalec potenciala zvezdišča:

$$\underline I_1+\underline I_2+\underline I_3=0$$

$$(\underline U_1-\underline V_0)\underline Y_1+(\underline U_2-\underline V_0)\underline Y_2+(\underline U_3-\underline V_0)\underline Y_3=0$$

$$\underline U_1\underline Y_1+\underline U_2\underline Y_2+\underline U_3\underline Y_3=\underline V_0(\underline Y_1+\underline Y_2+\underline Y_3)$$

$$\boxed{\underline V_0 = \frac{\underline U_1\underline Y_1+\underline U_2\underline Y_2+\underline U_3\underline Y_3}{\underline Y_1+\underline Y_2+\underline Y_3}}$$

### TRIFAZNO BREME V TRIKOTNI VEZAVI

[Figure: delta load: $\underline Z_{12}$ between 1 and 2 (current $\underline I_{12}$ from 1 to 2), $\underline Z_{23}$ between 2 and 3 ($\underline I_{23}$ from 2 to 3), $\underline Z_{31}$ between 3 and 1 ($\underline I_{31}$ from 3 to 1).]

## p118

Bistvo trikotne vezave je v tem, da je vsako breme priključeno na svojo medfazno napetost.

Kazalci tokov skozi bremena so:

$$\underline I_{ij} = \frac{\underline U_{ij}}{\underline Z_{ij}}$$

Toki faznih vodnikov:

$$\underline I_1=\underline I_{12}-\underline I_{31}$$

$$\underline I_2=\underline I_{23}-\underline I_{12}$$

$$\underline I_3=\underline I_{31}-\underline I_{23}$$

### ZVEZDA – TRIKOT STIKALO

Ob vklopu preveže to stikalo navitja motorja v zvezdo – toke skozi navitja določajo fazne napetosti – ko pa motor pridobi določene obrate, se izvrši še druga stopnja preklopa, stikalo preveže navitja v vezavo trikot oz. na medfazne napetosti.

# KONSTANTEN PRENOS MOČI

Če je breme simetrično, potem so toki v posameznih fazah fazno premaknjeni za enake kote glede na svoje napetosti. Trenutna moč je,

$$p(t)=p_1(t)+p_2(t)+p_3(t)=u_1(t)i_1(t)+u_2(t)i_2(t)+u_3(t)i_3(t)$$

$$\begin{aligned}p(t)=\;&UI\cos(\omega t+\varphi_u)\cos(\omega t+\varphi_i)\\&+UI\cos(\omega t-2\pi/3+\varphi_u)\cos(\omega t-2\pi/3+\varphi_i)\\&+UI\cos(\omega t+2\pi/3+\varphi_u)\cos(\omega t+2\pi/3+\varphi_i)\end{aligned}$$

Razstavimo:

$$p(t)=3\cdot\frac{UI}{2}\cos\varphi+\frac{UI}{2}\Big(\cos(2\omega t-\varphi)+\cos(2\omega t-4\pi/3-\varphi)+\cos(2\omega t+4\pi/3-\varphi)\Big)$$

Za harmonični del ni težko videti, da je enak nič; sledi

$$\boxed{p(t)=\frac32UI\cos\varphi=3U_{ef}I_{ef}\cos\varphi}$$

Očitno je, da doteka delovna energija v trifazno simetrično breme enakomerno in ne pulzirajoče, kot pri enofaznem napajanju. Če je breme nesimetrično, potem trenutna moč te lastnosti nima.

## p119

# VRTILNO MAGNETNO POLJE

Oglejmo si, kakšno magnetno polje povzročajo navitja, ki so po statorskem obodu premaknjena po 120°.

[Figure: three coils on a circle in the x-y plane. Current into the page: $i_1$ at 0° (+x), $i_2$ at 120°, $i_3$ at 240°; out of the page on the opposite sides. Fields at the centre: $\vec B_1(t)$ along +y, $\vec B_2(t)$ down left (210°), $\vec B_3(t)$ down right (−30°).]

Toki, ki tečejo skozi navitja:

$$i_1=I\cos\omega t$$

$$i_2=I\cos(\omega t-2\pi/3)$$

$$i_3=I\cos(\omega t+2\pi/3)$$

Vsak od tokov povzroča v centralni točki magnetno polje z amplitudo $B_0$. Posamezna polja se vektorsko seštevajo v skupno magnetno polje $\vec B$, ki ima komponenti $B_x$ in $B_y$; zapišimo ju:

$$B_x=-B_0\cos(\omega t-2\pi/3)\cos\pi/6+B_0\cos(\omega t+2\pi/3)\cos\pi/6$$

$$B_y=B_0\cos\omega t-B_0\cos(\omega t-2\pi/3)\sin\pi/6-B_0\cos(\omega t+2\pi/3)\sin\pi/6$$

Po adicijskem teoremu dobimo:

$$\boxed{B_x=-\frac32B_0\sin\omega t}\qquad\boxed{B_y=\frac32B_0\cos\omega t}$$

Magnetno polje je v centru po iznosu konstantno in enako $3B_0/2$ ter se v (x, y) ravnini vrti s kotno hitrostjo $\omega$ v pozitivni smeri. Takšnemu polju rečemo vrtilno magnetno polje.

## p120

# Srednje krivulje magnetiziranja za mehke magnetne materiale

[Figure: two B(H) charts, B in T, H in kA/m. Each curve has its own H scale: I is 0 to 2,0; II is 0 to 20; III is 0 to 200 kA/m. The tables below are approximate values read from the curves, about ±0,02 T; they are not printed on the page.]

Left chart, B/T of dinamska pločevina (dashed) and transformatorska pločevina (solid):

| H/(kA/m) for I (II: ×10, III: ×100) | dinamska I | dinamska II | dinamska III | transf. I | transf. II | transf. III |
|---|---|---|---|---|---|---|
| 0,1 | 0,52 | 1,38 | 1,80 | 0,80 | 1,35 | 1,73 |
| 0,2 | 0,87 | 1,51 | 1,93 | 1,01 | 1,45 | 1,86 |
| 0,4 | 1,16 | 1,62 | 2,08 | 1,18 | 1,55 | 1,98 |
| 0,6 | 1,27 | 1,69 | 2,16 | 1,26 | 1,62 | 2,03 |
| 0,8 | 1,33 | 1,74 | 2,21 | 1,31 | 1,67 | 2,07 |
| 1,0 | 1,38 | 1,78 | 2,25 | 1,35 | 1,71 | 2,09 |
| 1,2 | 1,41 | 1,81 | 2,28 | 1,37 | 1,75 | 2,12 |
| 1,4 | 1,44 | 1,84 | 2,31 | 1,39 | 1,77 | 2,14 |
| 1,6 | 1,46 | 1,87 | 2,34 | 1,41 | 1,80 | 2,17 |
| 1,8 | 1,48 | 1,90 | 2,37 | 1,42 | 1,83 | 2,19 |
| 2,0 | 1,50 | 1,92 | 2,40 | 1,44 | 1,85 | 2,22 |

Right chart, B/T of lito železo (dashed) and lito jeklo (solid):

| H/(kA/m) for I (II: ×10) | lito železo I | lito železo II | lito jeklo I | lito jeklo II |
|---|---|---|---|---|
| 0,1 | 0,02 | 0,32 | 0,07 | 1,14 |
| 0,2 | 0,05 | 0,54 | 0,20 | 1,40 |
| 0,3 | 0,09 | 0,64 | 0,45 | 1,50 |
| 0,4 | 0,13 | 0,70 | 0,66 | 1,56 |
| 0,6 | 0,19 | 0,80 | 0,87 | 1,65 |
| 0,8 | 0,25 | 0,87 | 1,00 | 1,71 |
| 1,0 | 0,31 | 0,93 | 1,11 | 1,76 |
| 1,2 | 0,36 | 0,98 | 1,19 | 1,81 |
| 1,4 | 0,41 | 1,02 | 1,26 | 1,84 |
| 1,6 | 0,46 | 1,06 | 1,30 | 1,86 |
| 1,8 | 0,50 | 1,10 | 1,35 | 1,89 |
| 2,0 | 0,53 | 1,13 | 1,38 | 1,90 |

## p121

### u, i, p razmere v toroidni tuljavi z upoštevanjem histereze feromagnetika

$N=500$, $\rho_0=2\ \mathrm{cm}$, $l=0{,}5\ \mathrm{m}$

$u(t)=240\sin(100\pi t)\ \mathrm V$; $f=50\ \mathrm{Hz}$

$$B(t)=-\frac{240\ \mathrm V}{\omega N\pi\rho_0^2}\cos(100\pi t)=-1{,}2\ \mathrm T\cos(100\pi t)$$

$$B(t)\rightarrow H(t)$$

$$i(t)=\frac lN H(t)=10^{-3}\ \mathrm m\,H(t)$$

[Figure: toroid with a round ferromagnetic cross-section of radius $\rho_0$, ampere-turns $iN$, rotation axis below.]

1) $$P=\frac1T\int_0^Tu(t)\cdot i(t)\,dt=\frac{1}{18}\sum_{K=1}^{18}u_K\cdot i_K=0{,}824\ \mathrm W$$

2) $$P=A_h(B,H)\cdot V\cdot f=A_h(B,H)\cdot\pi\rho_0^2l\cdot f=0{,}814\ \mathrm W$$

$$P/m=0{,}167\ \mathrm{W/kg}$$

[Figure: upper halves of three hysteresis loops, B/T from 0 to 1,4 against H/(A/m) from −15 to 25, for $B_m=1{,}0$; $1{,}2$; $1{,}4$. Values read from the chart, approximate: coercivity $H_c\approx5$; $5{,}7$; $6{,}2$ A/m, remanence $B_r\approx0{,}8$; $1{,}0$; $1{,}23$ T, loop tips at $H\approx11{,}5$; $15$; $23{,}5$ A/m.]

[Figure: $u(\omega t)$ in V and $i(\omega t)$ in mA for $\omega t$ from 0 to 180°: u is a half sine with a peak of 240 V at 90°; i is distorted, rises from −15 mA at 0° through zero at about 34° to +15 mA at 180°.]

| ωt/° | B/T | H/(A/m) |
|---|---|---|
| 0 | -1,20 | -15,00 |
| 10 | -1,18 | -10,75 |
| 20 | -1,13 | -4,75 |
| 30 | -1,04 | -0,75 |
| 40 | -0,92 | 1,00 |
| 50 | -0,77 | 2,50 |
| 60 | -0,60 | 3,50 |
| 70 | -0,41 | 4,50 |
| 80 | -0,21 | 5,00 |
| 90 | 0,00 | 5,75 |
| 100 | 0,21 | 6,25 |
| 110 | 0,41 | 7,00 |
| 120 | 0,60 | 7,75 |
| 130 | 0,77 | 8,75 |
| 140 | 0,92 | 9,75 |
| 150 | 1,04 | 11,50 |
| 160 | 1,13 | 13,25 |
| 170 | 1,18 | 14,50 |
| 180 | 1,20 | 15,00 |

