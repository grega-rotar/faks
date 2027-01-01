<!-- transcribed from the scan -->
## p1

# Lorentzova sila

$$\delta\vec F_L = \underbrace{\delta Q\vec E}_{\text{elektrostatika } \vec F_e} + \underbrace{\delta Q\,\vec w\times\vec B}_{\text{magnetizem } \vec F_m}$$

($\delta\vec F_L$: sila na "majhen" izsek naboja)

$$d\vec F_L = dQ\vec E + dQ(\vec w\times\vec B)$$

Okvir:
- I. semester
  - Coulombova sila (Coulomb odkril elektrostatiko $\vec F_e$; enota za naboj)
  - Ampere-ova sila (Ampere odkril magnetizem $\vec F_m$; enota za el. tok)
  - Lorentz združil obe sili skupaj
- II. semester
  - Faradeyeva indukcija
  - zakon o ohranitvi naboja

$\delta Q$ - naboj oziroma elektrina [enota: C, As]
- nosilci naboja: elektroni $-e_0$, protoni $+e_0$
- naboj je kvantiziran (ne more imeti poljubnih vrednosti, temveč le mnogokratnike določenih vrednosti); kvant: $e_0 = 1{,}6\cdot10^{-19}$ C
- naboj je lahko: vezani; prosti (nosilci el. toka)

[Figure: atom sketch, + charges in the nucleus (v jedru), - charges in the shell (v ovoju atoma).]

$\delta\vec F_L$ - Lorentzova sila (združuje Coulombovo in Amperovo silo)

$\vec E$ - vektor električne poljske jakosti [enota: V/m]

$\vec B$ - vektor gostote magnetnega pretoka [enota: T]

$\vec w$ - vektor hitrosti gibanja naelektrenega delca [enota: m/s]

Okvir: oznake v elektrotehniki: $V$ potencial, $v$ volumen, $w$ hitrost

$\vec E(T,t)$ - odvisno od lokacije točke v prostoru; $\vec B(T,t)$; $T$ = točka v prostoru, $t$ = čas

→ ti dve količini se spreminjata v prostoru in času

## p2

# Porazdelitve električnega naboja

**1. Prostorninska porazdelitev: $\rho$** (prostorska gostota naboja)

[Figure: cloud of point charges, a small volume $\delta v$ circled.]

$$\rho = \lim_{\delta v\to0}\frac{\delta Q}{\delta v}\quad[\text{enota: } C/m^3]$$

prostih elektronov Cu (baker): $8{,}4\cdot10^{28}/m^3$, $84/nm^3$

$\rho_{Cu} = -1{,}34\cdot10^{10}\ C/m^3 = -13{,}4\ C/mm^3$ ↔ pri streli se sprosti 100 C.

**2. Ploskovna porazdelitev: $\sigma$**

[Figure: irregular surface covered with charges. Note: "na površini ima vsak 45 miljontni atom presežen elektron".]

$$\sigma = \lim_{\delta a\to0}\frac{\delta Q}{\delta a}\quad[\text{enota: } C/m^2]$$

$E = 100$ V/m → $\sigma = 5{,}53\cdot10^{9}\ C/m^2$ (exponent as written; $\sigma=\varepsilon_0E$ gives $8{,}85\cdot10^{-10}$, so at least a minus sign is missing)

**3. Dolžinska porazdelitev: $q$**

[Figure: curve $\mathcal L$ with a segment $\delta l$ carrying charge $\delta Q$.]

$$q = \lim_{\delta l\to0}\frac{\delta Q}{\delta l}\quad[\text{enota: } C/m]$$

## p3

**4. Točkasta porazdelitev: $\delta Q$**
- najbolj preprost model

[Figure: a region of space (prostor) with total charge $Q_{cel}$, containing n point charges $\delta Q$, a line $\mathcal L$ with density $q$ and segment $\delta l$, a surface $\mathcal A$ with density $\sigma$, and a volume $v$ with density $\rho$.]

$$Q_{cel} = \sum_{i=1}^{n}\delta Q_i + \int_{\mathcal L} q\,dl + \int_{\mathcal A}\sigma\,da + \int_v\rho\,dv$$

# Električni tok $i, I$ [enota: A]

[Figure: surface $\mathcal A$ with current $i$ passing through it.]

$$i_{\text{skozi ploskev }\mathcal A} = \lim_{\delta t\to0}\frac{\delta Q}{\delta t} = i(t)$$

$$i = \lim_{\delta t\to0}\frac{Q(t+\delta t)-Q(t)}{\delta t} = \frac{dQ}{dt} = Q'(t) = i$$

(števec: sprememba naboja; imenovalec: v času)

$$\int dQ = \int i\,dt$$

$$Q(t_2) = Q(t_1) + \int_{t_1}^{t_2} i\,dt$$

[Figure: graph $Q(t)$, a rising curve with the line through the points $t$ and $t+\delta t$, values $Q(t)$ and $Q(t+\delta t)$.]

[Figure: body with charge $Q$, current $i$ flowing into it.]

Okvir: $y$ odvisna, $x$ neodvisna; $y(x)$, $y'(x)$; $y' = \frac{\Delta y}{\Delta x} = k$ (tu $i$)

## p4

[Figure: graph $Q(t)$, a rising straight line with $t_1$ and $t$ marked; below it graph $i(t)$, constant at value $a$.]

$Q = at+b$

$i = a = $ konst. → enosmerni tok

[Figure: graph $i(t)$ = cosine, $\cos\omega t$, amplitude $I_m$; below it graph $Q(t)$ = sine, $\sin\omega t$, amplitude 31,6 mC, peak to peak $Q_{pp}=63{,}2$ mC.]

$Q_m = 31{,}6$ mC

$Q_{pp} = 63{,}2$ mC

$n = 4\cdot10^{17}$

Vrste tokov:
- konduktivni, konvektivni: makroskopska
- polarizacijski tok, tok magnetizacije: mikroskopska (v notranjosti snovi)

[Figure: small dipole with + and - ends.]

## p5

# Gostota električnega toka $\vec J$ [enota: $A/m^2$]

$$\delta i = \frac{\delta Q}{\delta t} = \rho\frac{\delta v}{\delta t} = \rho\frac{\delta\vec a\cdot\vec w\cdot\delta t}{\delta t} = \rho\,\delta\vec a\cdot\vec w = \underbrace{\rho\vec w}_{\vec J}\cdot\delta\vec a$$

$$\delta i = \vec J\cdot\delta\vec a$$

[Figure: surface $\mathcal A$ with a small slanted prism: base $\delta\vec a$, side $\vec w\,\delta t$, arrows $\vec w$, $\delta i$, $\delta\vec a$.]

$\delta v = \delta\vec a\cdot\vec w\,\delta t$ (osnovnica $\delta\vec a$, višina $\vec w\,\delta t$); pod oklepajem: $\delta a\cdot w\cdot\cos\varphi$

$dQ = \rho\,dv$

$\delta Q = \rho\,\delta v$

$$\boxed{\vec J = \rho\,\vec w}$$

$$\boxed{i = \int_{\mathcal A}\vec J\cdot d\vec a}\quad\text{celoten tok skozi ploskev }\mathcal A$$

[Figure: surface element with $d\vec a$ and $\vec J$ at angle $\varphi$ between them.]

$$\boxed{\vec J\cdot d\vec a = J\,da\cos\varphi} = J_n\,da$$

($J$ projeciramo na $d\vec a$; $n$ = normala)

[Figure, in a frame: projection (projekcija) of a stick (palica) onto the ground (tla), angle $\varphi$, light from above.]

$J = 4\ A/mm^2 = 4\ MA/m^2$ (gostota za baker)

$w = 300\ \mu m/s$

## p6

grafično upodabljanje

[Figure: current $i$ as one curved arrow; below it current tubes with $\vec J_1\to i_1$, $\vec J_2\to i_2$, $\vec J_3\to i_3$.]

$$i = \int_{\mathcal A}\vec J\cdot d\vec a$$

# Zakon o ohranitvi naboja

[Figure: closed box (not / zun), $\sum Q$ = konst.; no charge crosses the wall (both arrows crossed out); inside, a neutral body separates (razdvajanje) into a + body and a - body.]

$Q_{not}+Q_{zun} = C$ / odvajamo ($C$ = konstanta)

$Q'_{not}+Q'_{zun} = 0$

Okvir: $i = \frac{dQ}{dt}$ definicija toka

**Kontinuitetna enačba**

[Figure: body with volume $v_{znotraj\,\mathcal A}$ and charge $Q = Q_{not}(t)$, surrounded by a dashed closed surface $\mathcal A$ (ograja = sklenjena ploskev: $\mathcal A$); current $i$ flows out, $Q_{zun}$ outside.]

$Q_{not}+Q_{zun} = C$

$Q'_{not}+Q'_{zun} = 0$

$i = Q'_{zun} = -Q'_{not}$

$$\boxed{i = -\frac{dQ}{dt}}\quad\text{Kontinuitetna enačba}$$

količina notranjih nabojev se zmanšuje, če nam naboj iz objekta odteka

$i = \oint_{\mathcal A}\vec J\cdot d\vec a$ (skalarni produkt)

$Q = \int_{v_{znotraj\,\mathcal A}}\rho\,dv$ (notranji volumen)

## p7

$$\boxed{\oint_{\mathcal A}\vec J\cdot d\vec a = -\frac{d}{dt}\int_{v_{znotraj\,\mathcal A}}\rho\,dv}$$

(minus: zmanšanje)

Zgled:

[Figure: two bodies with charges $Q$ and $-Q$, voltage $u$ from $Q$ to $-Q$; current $i$ flows into the first and out of the second. In a frame: capacitor symbol with $Q$, $-Q$ and $u$.]

$$i = \frac{dQ}{dt} = \frac{d(C u)}{dt} = C\frac{du}{dt} = Cu'$$

Okvir: $i = C\,u'$; $u = R\,i$; $u = L\,i'$

- $\vec J = 0$ → Elektrostatika, kondenzatorska vezja: 2/3 sem. (I)
- $\vec J = \vec J(T)$ → enosmerni toki → tokovno polje, uporovna vezja: 1/3 sem. (I.); $Q_{not} = k_1t+k_2$
  - → magnetna polja: 1/2 sem. (II)
- $\vec J = \vec J(T,t)$ → elektrodinamika, izmenična vezja: 1/2 sem. (II)

**I. Kirchhoffov zakon**

$$\underbrace{\oint_{\mathcal A}\vec J\cdot d\vec a}_{\to\ \sum i} = -\frac{d}{dt}\underbrace{\int\rho\,dv}_{0}$$

[Figure: node enclosed by surface $\mathcal A$; $i_1$ and $i_3$ flow out, $i_2$ and $i_4$ flow in.]

$$\boxed{\sum i_{\text{odtekajočih}} = 0}$$

## p8

# ELEKTROSTATIKA

# Coulombova sila

$T_1: \vec r_1 = (x_1,y_1,z_1)$

$T_2: \vec r_2 = (x_2,y_2,z_2)$

[Figure: axes x, y, z; position vectors $\vec r_1$ to $Q_1$ and $\vec r_2$ to $Q_2$; $\vec R_{12}$ drawn from $Q_1$ to $Q_2$, $\vec R_{21}$ from $Q_2$ to $Q_1$; repulsive forces $\vec F_{e1}^{(2)}$ on $Q_1$ and $\vec F_{e2}^{(1)}$ on $Q_2$, pointing away from each other.]

$R_{12} = -R_{21} = (x_1-x_2,\ y_1-y_2,\ z_1-z_2)$

$|R_{12}| = |R_{21}| = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$

$$\vec F_{e1}^{(2)} = k\frac{Q_1Q_2}{R_{12}^2}\left(\frac{\vec R_{12}}{R_{12}}\right)$$

($\vec R_{12}/R_{12}$: radialna smer $\vec e_{R12}$, enotski vektor)

$\vec F_{e1}^{(2)}$ ⇒ kakšna je sila na prvi objekt zaradi drugega

[Figure, in a frame: arrows pointing out from a charge, radialna smer.]

- sila je sorazmerna produktu nabojev
- sila je obratnosorazmerna s kvadratom oddaljenosti
- sila je radialno usmerjena
  - ⊕⊕ ali ⊖⊖ odbojna
  - ⊖⊕ ali ⊕⊖ privlačna

## p9

$$\vec F_{e2}^{(1)} = k\frac{Q_1Q_2}{R_{21}^3}\vec R_{21}$$

$$\boxed{\vec F_{e1}^{(2)} = \vec F_{e2}^{(1)}}\quad\text{sili sta med seboj vzajemni}$$

(as written, without a minus sign)

$k = \frac{1}{4\pi\varepsilon_0}$

$\varepsilon_0$ - dielektričnost praznega prostora

$\varepsilon_0\,\mu_0\,c_0^2 = 1$

$c_0 = 29979458$ m/s (as written, one digit missing; the exact value is 299792458) → svetlobna hitrost

$\mu_0 = 4\pi\cdot10^{-7}$ Vs/Am → permeabilnost

$$\varepsilon_0 = \frac{1}{\mu_0c_0^2} = 8{,}854187817\cdot10^{-12}\ \frac{As}{Vm}$$

$$\boxed{\vec F_e = \frac{Q_1Q_2}{4\pi\varepsilon_0R^3}\vec R}$$

[Figure, in a frame: $Q_1$, vector $\vec R$ to $Q_2$, force $\vec F_e$ on $Q_2$ in the same direction.]

**Električna sila gruče nabojev**

[Figure: charges $Q_1, Q_2, Q_3, \dots, Q_n$ around charge $Q$, each giving a force $\vec F_1, \vec F_2, \vec F_3, \dots, \vec F_n$ on $Q$.]

$$\vec F_e = \sum_{i=1}^{n}\frac{Q_i\,Q}{4\pi\varepsilon_0R_i^3}\vec R_i$$

Okvir: [two masses $m_1$, $m_2$ attracting each other] $\vec F_g = G\frac{m_1m_2}{R^2}\frac{\vec R}{R}$

**Porazdeljen naboj**

[Figure: surface with density $\sigma$, element $\delta Q$, vector $\vec R$ from the element to charge $Q$.]

$$\delta\vec F_e = \frac{Q\,\delta Q\,\vec R}{4\pi\varepsilon_0R^3}$$

$$\boxed{\vec F_e = \frac{Q}{4\pi\varepsilon_0}\int\frac{dQ\,\vec R}{R^3}}$$

## p10

[Figure: electroscope, positively charged ball and two leaves pushed apart by forces $\vec F_e$.]

[Figure: two point charges $\delta Q$ and $\delta Q'$.]

$$\boxed{\delta\vec F_e = \frac{\delta Q\cdot\delta Q'}{4\pi\varepsilon_0R^3}\vec R}$$

sila ↦ polje

# Vektor električne poljske jakosti

- polje: stanje prostora, ki opisuje vplive okolice (→ sile) na objekt
- polje narišemo s silnicami (→ vektor)
- električno - elektrostatična sila
- jakost - inteziteto

[Figure: observed object (opazovalni objekt) outside a dashed region with a point: elementi prostora (okolica).]

Definicija: Ločiti objekt in polje

$$\delta\vec F_e = \underbrace{\delta Q}_{\text{objekt}}\cdot\underbrace{\frac{\delta Q'}{4\pi\varepsilon_0R^3}\vec R}_{\vec E}$$

$$\boxed{\delta\vec E = \frac{\delta\vec F_e}{\delta Q}}$$

električno polje je električna sila normirana z nabojem

Okvir: $F_g = -G\frac{m\,m_z}{4\pi R^3}\vec R = m\cdot\vec g$ → polje ($m$ = objekt, ostalo = $\vec g$ - polje); $\vec F_g = m\cdot\vec g$

[Figure, in the frame: Earth (zemlja, $m_z$) with field arrows pointing inwards.]

## p11

**Električno polje točkastega naboja**

[Figure: charge $\delta Q$, vector $\vec R$ to point $T$, field $\delta E(T)$ at $T$ along $\vec R$.]

$$\boxed{\delta\vec E = \frac{\delta Q}{4\pi\varepsilon_0R^3}\vec R}$$

- električno polje točkastega naboja upada s kvadratom oddaljenosti
- usmerjeno je radialno (pri pozitivnih nabojih navzven, pri negativnih nabojih navznot)

[Figure, in a frame: radial direction (radialna smer), arrows out of + and into -.]

**Električno polje gruče**

[Figure: group of point charges, each contributing to the field at point $T$.]

$$\boxed{\vec E = \frac{1}{4\pi\varepsilon_0}\sum_{i=1}^{n}\frac{\delta Q_i}{R_i^3}\vec R_i}$$

[Figure: charged surface $\mathcal A$ with a hatched element.]

$$\boxed{\vec E = \frac{1}{4\pi\varepsilon_0}\int_{\mathcal A}\frac{dQ_i}{R^3}d\vec R}$$

(as written, with $dQ_i$ and $d\vec R$)

## p12

**Električna poljska jakost ($\vec E$) v osi naelektrenega obroča**

[Figure: ring with centre 0, radius $r_0 = 5$ cm, charge $Q = 10$ nC, line density $q$ (half of the ring marked $Q/2$); axis z through the centre, r radial; point $T$ on the axis at distance $z$; two opposite elements $dQ$ at distance $R$ from $T$, angle $\varphi$ between $\vec R$ and the axis; their fields $d\vec E$ add up to a resultant along z.]

$\cos\varphi = \frac zR$

$dE_z = dE\cdot\cos\varphi$ (projekcija), $dE = \frac{dQ}{4\pi\varepsilon_0R^2}$ (prispevek točkastega naboja)

$$E(T) = E_z = \int dE_z = \frac{1}{4\pi\varepsilon_0}\int_0^Q\frac{dQ}{R^2}\frac zR = \frac{1\cdot Q\cdot z}{4\pi\varepsilon_0(r_0^2+z^2)^{3/2}} = \underline{\underline{\frac{Q\cdot z}{4\pi\varepsilon_0(r_0^2+z^2)^{3/2}}}}$$

[Figure: graph $|E|$ against $z$, odd curve through 0, maximum at $z = \frac{r_0}{\sqrt2}$, falling off for large z; comparison curve labelled $1/z^3$ [?] (the exponent looks like 3; the formula gives $1/z^2$ for large z); $\vec E$ points right for z > 0 and left for z < 0.]

**Električno polje naelektrene premice**

[Figure: charged line along z with density $q$, origin 0; two symmetric elements $dQ = q\,dz$; point at distance $\rho$ below 0; vectors $\vec R$ from the elements to the point, angle $\beta$ between $\rho$ and $\vec R$; fields $d\vec E_1$, $d\vec E_2$ add up to $dE_\rho$ pointing away from the line.]

$|\vec R_1| = |\vec R_2| = \vec R$

Okvir: za označevanje radijev: $r$, $\rho$, $R$

## p13

$$d\vec E_\rho = d\vec E_1+d\vec E_2 = \frac{\overbrace{q\,dz}^{dQ}}{4\pi\varepsilon_0R^3}\underbrace{(\vec R_1+\vec R_2)}_{2\rho}$$

$$dE_\rho = \frac{q\,dz\,2\rho}{4\pi\varepsilon_0R^3}\vec e_\rho$$

Ob strani:

$\rho = R\cos\beta \Rightarrow R = \frac{\rho}{\cos\beta}$

$\operatorname{tg}\beta = \frac z\rho \Rightarrow z = \rho\operatorname{tg}\beta$

$\frac{dz}{d\beta} = z' = \rho\frac{1}{\cos^2\beta}$

$$E_\rho = \int dE_\rho = \frac{q\rho}{2\pi\varepsilon_0}\int\frac{1}{R^3}dz = \frac{q\rho}{2\pi\varepsilon_0}\int_0^\infty\frac{dz}{(z^2+\rho^2)^{3/2}} =$$

($R^3 = (\rho^2+z^2)^{3/2}$)

$$=\int_0^{\pi/2}\cos\beta\,d\beta = \sin\Big|_0^{\pi/2} = 1-0 =$$

$$= \frac{q}{2\pi\varepsilon_0}\int_0^{\pi/2}\frac{\rho\cos^3\beta}{\rho^3\cos^2\beta}d\beta = \frac{q}{2\pi\varepsilon_0\rho}\cdot1 = \underline{\underline{\frac{q}{2\pi\varepsilon_0\rho}}}$$

(as written; the factor $\rho$ from $q\rho$ in front of the integral was dropped in the notes)

$$\boxed{\vec E = \vec e_\rho\frac{q}{2\pi\varepsilon_0\rho}}$$

- polje naelektrene premice kaže v radialni smeri
- polje naelektrene premice upada s prvo potenco

[Figure: cross-section of the line $q$ with radial arrows pointing out.]

Ponovitev (okvir):

$dE_{točke} = \frac{dQ}{4\pi\varepsilon_0R^3}\vec R$, $|dE_{točke}| = \frac{dQ}{4\pi\varepsilon_0R^2}$

$\vec E_{premice} = \frac{q}{4\pi\varepsilon_0r^2}\vec r$ (as written, $4\pi$), $|dE_{premice}| = \frac{q}{2\pi\varepsilon_0r}$

## p14

**Električna poljska jakost ravnine**

[Figure: cross-section of a plane with density $\sigma$, divided into lines (premica) of width $dz$ with $q = \sigma\,dz$; two symmetric lines give fields at point $T$ that add up to $d\vec E$ along the normal $\vec e_n$; $\vec E = 0$ in the plane itself, field points away on both sides. Beside it: a surface with density $\sigma$.]

$$\vec E_{ravnine} = \int d\vec E = \vec e_n\cdot\frac{\sigma}{2\varepsilon_0}$$

[Figure: cross-section of the plane (prerez ravnine), $\sigma$, $\vec E = 0$ in it, $\vec E$ pointing away left and right.]

$$\boxed{\vec E = \vec e_n\frac{\sigma}{2\varepsilon_0}}\quad\text{polje je \underline{neodvisno} od razdalje}$$

**Električna poljska jakost dveh ravnin**

[Figure: parallel plates I ($+Q$, density $\sigma$) and II ($-Q$). Left and right of them $\vec E_I$ and $\vec E_{II}$ are opposite, so $\vec E = 0$; between them both point from I to II, so $\vec E = \frac{\sigma}{\varepsilon_0}$ (homogeno polje); curved lines at the edges: streseno polje.]

- levo: $\vec E = 0$
- med ravninama: $\vec E = \frac{\sigma}{\varepsilon_0}$
- desno: $\vec E = 0$

[Figure: long hollow cylinder with surface density $\sigma$ and a point $T$ outside.]

## p15

# Gaussov zakon električnega polja ↔ Izvornost

I. Maxvellova enačba:

$$\boxed{\oint_{\mathcal A}\vec E\cdot d\vec a = \frac{Q_{not}}{\varepsilon_0}}$$

- Električno polje je izvorno,
- k integralu polja prispevajo notranji naboji.

[Figure, in a frame: closed surface with arrows going out, $\neq0$ (izvor); surface with lines passing through, $=0$, and surface with circulating arrows, $=0$ (ni izvora).]

[Figure: charge $Q$, cone with solid angle (zorni kot, "prostorski kot") to an element of surface $\mathcal A$ at distance $\vec R$; $d\vec a$ (normala - vektor pravokoten na ploskev); projeciramo $\vec E$ na $d\vec a$.]

$$\vec E\cdot d\vec a = \frac{Q}{4\pi\varepsilon_0R^3}\vec R\ [\cdot d\vec a] = \frac{Q}{4\pi\varepsilon_0R^2}\underbrace{\left(\frac{\vec R}{R}\right)\cdot d\vec a}_{\vec e_R\cdot d\vec a} = \frac{Q}{4\pi\varepsilon_0}\frac{da'}{R^2} = \frac{Q}{4\pi\varepsilon_0}d\Omega = \frac{Q}{\varepsilon_0}\cdot\frac{d\Omega}{4\pi}$$

(the factor in square brackets is missing in the notes)

$\vec e_R = \frac{\vec R}{R}$; $\vec e_R\cdot d\vec a$ = projekcija ploščine ($da'$); $\frac{da'}{R^2} = d\Omega$ (prostorski kot)

Okvir: $\Omega: 0\dots4\pi$

$$\boxed{\oint_{\mathcal A}\vec E\cdot d\vec a = \frac{Q}{4\pi\varepsilon_0}\int_0^{4\pi}d\Omega = \frac{Q}{\varepsilon_0}}$$

**1.**

[Figure: closed surface $\mathcal A$ with charge $Q_1$ inside, arrows pointing out.]

$$\oint_{\mathcal A}\vec E\cdot d\vec a = \frac{Q_1}{\varepsilon_0}$$

## p16

**2.**

[Figure: charge $Q_2$ outside a closed surface; a cone $d\Omega$ passes through the surface twice; at the entry $d\vec a$ points against $\vec E$, at the exit along it.]

$$\oint_{\mathcal A}\vec E\cdot d\vec a = 0$$

$$\oint_{\mathcal A}\vec E\cdot d\vec a = -\frac{Q_2}{4\pi\varepsilon_0}d\Omega+\frac{Q_2}{4\pi\varepsilon_0}d\Omega = 0$$

Okvir: $d\Omega = \frac{da'}{R^2}$

**3.**

[Figure: closed surface $\mathcal A$ with $Q_1$ and $Q_3$ inside and $Q_2$ outside.]

$$\oint_{\mathcal A}\vec E\cdot d\vec a = \frac{Q_1\cdot Q_3}{\varepsilon_0}$$

(as written, with a product sign; by Gauss's law it should be the sum $Q_1+Q_3$)

**Električna poljska jakost debele žice**

[Figure: long hollow wire of radius $r_0$ with line density $q$; two coaxial Gaussian cylinders of length $l$, one inside the wire ($r<r_0$) and one outside ($r>r_0$).]

1.) $r<r_0$

$$\oint_{\mathcal A}\vec E\cdot d\vec a = E_{plašča}\cdot da_{plašča} = \underbrace{E_{plašča}}_{=0}\underbrace{\int_{\mathcal A}da_{plašča}}_{\mathcal A_{plašča}\neq0} = 0$$

($E$ skozi dno in pokrov je 0; $E$ plašča)

$E_r = 0$ (električno polje v radialni smeri je 0)

## p17

2.) $r>r_0$

$$E_{plašča}\cdot\mathcal A_{plašča} = E_{plašča}\cdot2\pi r\cdot l = \frac{Q_{not}}{\varepsilon_0} = \frac{q\,l}{\varepsilon_0}$$

$$E_r = \frac{q}{2\pi\varepsilon_0r}$$

$$\vec E = \frac{q}{2\pi\varepsilon_0r}\vec e_r$$

[Figure: graph of the field against distance: 0 up to the wire radius, then a jump and a fall as 1/r.]

Ponovitev (okvir):

Gaussov zakon $\vec E$: $\oint_{\mathcal A}\vec E\cdot d\vec a = \frac{Q_{not}}{\varepsilon_0}$

"debela" žica: [Figure: wire with $q$, graph $E(r)$: 0 for $r<r_0$, $\frac{q}{2\pi\varepsilon_0r}$ for $r>r_0$.] ⇒ kot pri tanki žici "premica"

**Električna poljska jakost koaksialnega kabla**

[Figure: coaxial cable: inner conductor (žila) of radius $r_1$ with line density $q$, outer shell (plašč koaksialnega kabla) of radius $r_2$ with $-q$.]

Okvir: primeri koaksialnega kabla: TV, slušalke (mobi), osciloskop

$$\oint_{\mathcal A_{valj-plašč}}\vec E\cdot d\vec a = \frac{Q_{not}}{\varepsilon_0}$$

$$E\,2\pi r\,l = \begin{cases}0 & \text{za } r<r_1\\ \frac{ql}{\varepsilon_0} & \text{za } r_1<r<r_2\\ 0 & \text{za } r>r_2\end{cases}$$

$$\boxed{\vec E = \begin{cases}0 & \text{zunaj žile}\\ \frac{q}{2\pi\varepsilon_0r}\vec e_r & \text{vmes}\\ 0 & \text{zunaj plašča}\end{cases}}$$

(first case as written, "zunaj žile"; it matches $r<r_1$, so inside the core)

## p18

### Električna poljska jakost sfere oziroma krogle

[Figure: sphere of radius $r_0$ with charge $Q$ on its surface, two concentric Gaussian spheres of radius $r$ (one inside, one outside), $d\vec a=\vec e_r\,da$ pointing radially outwards. Outside point T with $\vec E_p$ (prostora), note "(1) $\vec E(T)$: vsi v radialni smeri". Graph below of $E(r)$: 0 up to $r_0$, then a jump and a fall as $\frac{Q}{4\pi\varepsilon_0 r^2}$.]

$$\oint_A \vec E\cdot d\vec a=\int \vec E\cdot\underbrace{\vec e_r\cdot\vec e_r}_{1}\cdot d\vec a=E\int_{A\ \text{krogelne lupine}} da=4\pi r^2E=\begin{cases}0 & r<r_0\\ \frac{Q}{\varepsilon_0} & r_0<r\end{cases}$$

- (2) $\vec E$: konstantne dolžine polja
- (3) $d\vec a$: ploskev kaže v radialni smeri

**Rezultat:**

$$\vec E=\begin{cases}0 & \text{znotraj krogle}\\ \frac{Q}{4\pi\varepsilon_0r^2}\vec e_r & \text{zunaj krogle s polmerom } r_0\end{cases}$$

### Sferični kondenzator

[Figure: two concentric spheres, inner radius $r_1$ with charge $Q$, outer radius $r_2$ with charge $-Q$.]

$$\vec E=\begin{cases}0 & \text{znotraj } r_1\\ \frac{Q}{4\pi\varepsilon_0r^2}\vec e_r & \text{vmes}\\ 0 & \text{zunaj } r_2\end{cases}$$

## p19

[Figure: ball of radius $r_0$ with volume charge density $\rho$, Gaussian spheres of radius $r$ inside and outside, a point T on each, $d\vec a$ radially outwards. Graph below of $|E|(r)$: rises linearly from 0 to its maximum at $r_0$, then falls as $1/r^2$.]

$$4\pi r^2E=\begin{cases}\frac{\rho\cdot4\pi r^3}{3\varepsilon_0} & \text{znotraj}\\ \frac{\rho\,4\pi r_0^3}{3\varepsilon_0} & \text{zunaj}\quad(r_0\ \text{konstanta})\end{cases}$$

**Rezultat:**

$$\vec E=\begin{cases}\frac{\rho r}{3\varepsilon_0}\vec e_r & \text{znotraj}\\ \frac{\rho r_0^3}{3\varepsilon_0r^2}\vec e_r & \text{zunaj}\end{cases}$$

### Delo električne sile

$$dA=\vec F\cdot d\vec s\Rightarrow A=\int_{\mathcal L}\vec F\cdot d\vec s$$

(skalar) projekcija = vpliva samo komponenta sile, ki je vzporedna s potjo $d\vec s$ → $\cos\varphi$

[Figure: mass element $dm$ moving with velocity $\vec v$ along $d\vec s$. Second figure: curved path $\mathcal L$ cut into elements $d\vec s=d\vec l$, force $F$ split into $F_\perp$ and $F_\parallel$ to the path.]

$d\vec s=d\vec l$

$$\boxed{A_e=\int_{\mathcal L}\vec F_e\cdot d\vec l}=Q\int_{\mathcal L}\vec E\cdot d\vec l$$

$A_e$ … električno delo

[Figure: charge $Q$ with parallel arrows $E$ and $\vec F_e$ in the same direction.]

## p20

### 1. Delo, ki ga opravimo za premik naboja v okolici drugega naboja vzdolž radija

[Figure: $Q_1$ fixed (fiksen); $Q_2$ moves (se giblje) along the radial line from distance $r_1$ to $r_2$ (position $Q_2'$); current distance $r$, step $d\vec l$.]

$r_1$ … začetna lega, $r_2$ … končna lega

$$A_{e1,2}=\int\vec F_e\,d\vec l=\int_{r_1}^{r_2}\frac{Q_1Q_2}{4\pi\varepsilon_0r^2}\underbrace{\vec e_r\cdot\vec e_r}_{1}\cdot dr=\frac{Q_1Q_2}{4\pi\varepsilon_0}\left(-\frac1{r_2}+\frac1{r_1}\right)$$

kjer je $d\vec l=\vec e_r\cdot dr$.

Ob strani: $\int\frac{dr}{r^2}=r^2dr$ [sic, should be $\int r^{-2}dr$] $=\frac{r^{-1}}{-1}=-\frac1r$

$$\boxed{A_{e1,2}=\frac{Q_1Q_2}{4\pi\varepsilon_0}\left(\frac1{r_1}-\frac1{r_2}\right)}$$

### 2. Delo, ki ga opravimo za premik naboja v okolici drugega naboja, ki ni vzdolž radija

[Figure: $Q_1$ fixed; $Q_2$ moves along a curved path $\mathcal L$ from distance $r_1$ to $r_2$ ($Q_2'$); at distance $r$ the step $d\vec l$ is at an angle to $\vec e_r$. Side sketch: $dr$ is the projection of $d\vec l$ on $\vec e_r$.]

$$A_{e1,2}=\frac{Q_1Q_2}{4\pi\varepsilon_0}\int\frac{\overbrace{\vec e_r\cdot d\vec l}^{dr}}{r^2}=\frac{Q_1Q_2}{4\pi\varepsilon_0}\int_{r_1}^{r_2}\frac{dr}{r^2}=\frac{Q_1Q_2}{4\pi\varepsilon_0}\left(\frac1{r_1}-\frac1{r_2}\right)$$

- $\vec e_r\cdot d\vec l$: projekcija poti na radialno smer
- $\left(\frac1{r_1}-\frac1{r_2}\right)$: začetna in končna točka! pot ni pomembna

## p21

### Električna potencialna energija $dW_{ep}$

$$dW_{ep}=dA_e(T,T_\infty)$$

- $T_\infty$: daleč stran; referenčna točka je tista točka, kjer je energija "0" (potencial enak 0)
- energija "0": sile, ki delujejo na telo "0" → umaknemo daleč stran

$$dW_{ep}=\int_r^{r_\infty}\vec E\cdot d\vec l=\frac{Q_1Q_2}{4\pi\varepsilon_0}\left(\frac1r\right)=\frac{Q_1Q_2}{4\pi\varepsilon_0r}$$

$$dW_{ep}=dQ\int_T^{T_\infty}\vec E\cdot d\vec l=\frac{dQ}{4\pi\varepsilon_0}\int\frac{dQ'}{R}$$

- $T_\infty$: referenčna točka; $W_{ep}$ v $\infty$ okolici je 0
- $\vec E$: polje gruče nabojev-povzročiteljev
- $dQ$: objekt; $dQ'$: povzročitelj objekta

[Figure: cluster of charges $dQ'$ and a point outside it with $E(T)$.]

$A_e\to W_{ep}\to V$ (električno delo → električna potencialna energija → potencial)

## p22

### Električni potencial V [enota: V]

$$V=\frac{W_{ep}}{dQ}=\underbrace{\int_T^{T_\infty}\vec E\cdot d\vec l}_{\text{I. koncept}}=\underbrace{\int_{Q_{cel}}\frac{dQ}{4\pi\varepsilon_0R}}_{\text{II. koncept}}$$

- $\frac{W_{ep}}{dQ}$: električni potencial normiran z nabojem
- I. koncept: potencial kot integral polja
- II. koncept: celoten naboj seštevamo po vseh prispevkih

$\left\{d\vec E=\frac{d\vec F}{dQ}\right\}$

[Figure: charged ring cut into elements, each at distance $R$ from a point on the axis; small arrows along the axis from the centre, marked V.]

$V=0$ v referenčni točki $T_\infty$

### Električna napetost U [enota: V]

$$U_{12}=V(T_1)-V(T_2)$$

$$U_{12}=\frac{dW_{ep1}-dW_{ep2}}{dQ}=\frac{dA(T_1,T_2)}{dQ}=\int_{T_1}^{T_\infty}\vec E\cdot d\vec l-\int_{T_2}^{T_\infty}\vec E\cdot d\vec l=\int_{T_1}^{T_2}\vec E\cdot d\vec l$$

$$\boxed{U_{12}=\int_{T_1}^{T_2}\vec E\cdot d\vec l}$$

napetost je enaka vsoti polja po neki poti

### Označevanje napetosti in potenciala

[Figure: points A(1,3,-2) m with potential $V_A$ and B(0,1,1) m with potential $V_B$; arrow from A to B marked $U_{AB}$, arrow from B to A marked $-U_{AB}$. Next to it a line with an arrow, $i=3\,A$.]

$$U_{AB}=V_A-V_B=V(A)-V(B)=\int_{T_A}^{T_B}\vec E\cdot d\vec l$$

## p23

### (Ne)vrtinčnost električnega polja

[Figure: closed curve through $T_1$ and $T_2$; two paths from $T_1$ to $T_2$, lower $\mathcal L'$ and upper, marked $\mathcal L'''$ in the figure but $\mathcal L''$ in the equations.]

Ob strani:
- $\oint_{\mathcal L}\vec x\cdot d\vec l=?$ vrtinčnost (neko polje po določeni sklenjeni krivulji)
- Gauss: $\oint_A\vec x\cdot d\vec a=?$ izvornost; $\vec x$ je $\vec E$, rezultat je $\frac{Q_{not}}{\varepsilon_0}$

$$\int_{T_1,\mathcal L',T_2}\vec E\cdot d\vec l=\int_{T_1,\mathcal L'',T_2}\vec E\cdot d\vec l\qquad(\text{oba sta } U_{12})$$

$$\int_{T_1,\mathcal L',T_2}\vec E\cdot d\vec l+\int_{T_2,\mathcal L'',T_1}\vec E\cdot d\vec l=0\;\to\;\boxed{\oint_{\mathcal L}\vec E\cdot d\vec l=0}$$

(plus zaradi tega, ker smo obrnili pot $T_1,\mathcal L'',T_2\to T_2,\mathcal L'',T_1$)

**V ELEKTROSTATIKI!!!** $\frac{d\Phi}{dt}=0$ (indukcija; časovni odvodi mirujejo)

### II. Kirchhoffov zakon

$\oint_{\mathcal L}\vec E\cdot d\vec l=0$ … električna poljska jakost po sklenjeni ploskvi [sic]

Ob strani (I. K. Z.): $\left\{\oint\vec J\cdot d\vec a=-\frac{Q_{not}}{dt}\right\}$ [sic, $dQ_{not}/dt$], gostota pretoka skozi sklenjeno ploskev

[Figure: closed loop A → B → C → A with voltages $U_{AB}$, $U_{BC}$, $U_{CA}$.]

$$\int_A^B\vec E\cdot d\vec l+\int_B^C\vec E\cdot d\vec l+\int_C^A\vec E\cdot d\vec l=0$$

$$\boxed{U_{AB}+U_{BC}+U_{CA}=0}\quad\text{II. Kirchhoffov zakon (nevrtinčnost)}$$

## p24

### Določanje potenciala osnovnih struktur

I. koncept: $V=\int_T^{T_\infty}\vec E\cdot d\vec l$ [Figure: charged disc with field arrows summed along the axis.]

II. koncept: $V=\int_{Q_{cel}}\frac{dQ}{4\pi\varepsilon_0R}$ [Figure: charged body cut into elements, each gives $dV$ at a point.]

### 1. Potencial točkastega naboja

II. koncept

[Figure: charge $Q$, point T at $\vec R$, integration variable $R'$ continues along the same ray to infinity.]

$$\boxed{V=\frac{Q}{4\pi\varepsilon_0R}}$$

I. koncept

$$E=\frac{Q}{4\pi\varepsilon_0R^2}$$

$$V=\int_R^\infty\underbrace{\frac{Q}{4\pi\varepsilon_0R^2}}_{E_R}\underbrace{dR'}_{dl_R}$$

$$V=\frac{Q}{4\pi\varepsilon_0}\left(-\frac1{R'}\right)\Big|_R^\infty=\frac{Q}{4\pi\varepsilon_0R}$$

Ob strani: $\frac{dx}{x^2}=-\frac1x$ [sic, integral sign missing]

### 2. Potencial gruče nabojev

[Figure: charges $Q_1,Q_2,Q_3$ at distances $\vec R_1,\vec R_2,\vec R_3$ from point T.]

$$V=\sum_{i=1}^{3}\frac{Q_i}{4\pi\varepsilon_0R_i}$$

## p25

### 3. Potencial v osi obroča

[Figure: ring of radius $r_0$ with charge $Q$, element $dQ$ at distance $\vec R$ from a point on the axis at height $z$; contribution $dV$.]

I. koncept [sic, by p22 this is concept II]

$$\boxed{V=\int dV=\frac1{4\pi\varepsilon_0}\int\frac{dQ}{R}=\frac1{4\pi\varepsilon_0R}\int_{Q_{cel}}dQ=\frac{Q}{4\pi\varepsilon_0\sqrt{r_0^2+z^2}}}$$

II. koncept [sic, by p22 this is concept I]

$$V=\int_T^{T_\infty}\vec E\cdot d\vec l$$

$$V=\int_z^\infty\frac{Qz}{4\pi(r_0^2+z^2)^{3/2}}\,dz$$

[sic, $\varepsilon_0$ is missing in the denominator]

### 4. Potencial v in ob krogelnem oblaku

[Figure: ball of radius $r_0$ with volume charge density $\rho$, dashed spheres of radius $r$ inside and outside, integration variable $r'$ from $r$ to infinity, boundary point marked $V_{na\ meji}$.]

$$E_r=\frac1{4\pi\varepsilon_0r^2}\begin{cases}\rho\cdot\frac{4\pi r^3}{3} & \text{znotraj}\\ \rho\cdot\frac{4\pi r_0^3}{3} & \text{zunaj}\end{cases}$$

$$E_r=\frac{\rho}{3\varepsilon_0}\begin{cases}r & \text{znotraj}\\ \frac{r_0^3}{r^2} & \text{zunaj}\end{cases}$$

$$V=\int_r^\infty\vec E\cdot d\vec l=\int_r^\infty E_r\cdot dr'$$

zunaj:

$$V=\frac{\rho r_0^3}{3\varepsilon_0}\int_r^\infty\frac{dr'}{r'^2}=\frac{\rho r_0^3}{3\varepsilon_0}\qquad\left(\int\to-\frac1r\Big|_r^\infty\right)$$

[sic, the result lacks $r$ in the denominator: $\frac{\rho r_0^3}{3\varepsilon_0r}$]

## p26

Potencial na meji $r=r_0$

$$V=\frac{\rho r_0^2}{3\varepsilon_0}$$

Potencial v notranjosti

$$V=V_{na\ meji}+\int_r^{r_0}E_r\,dr',\qquad E_r=\frac{\rho r}{3\varepsilon_0}$$

(enačba na strani 10-16)

### 5. Potencial v okolici naelektrene premice - težava: K

[Figure: x-y plane, line charge $q$ perpendicular to it, points A at distance $r_A$ and B at distance $r_B$, a path from A to B; normala = radialna, tangenta = cirkularna.]

$$V=\int_A^\infty\vec E\cdot d\vec l=\int_{r_A}^\infty\frac{q}{2\pi\varepsilon_0r}dr=\frac{q}{2\pi\varepsilon_0}\int_{r_A}^\infty\frac{dr}{r}=-\frac{q}{2\pi\varepsilon_0}\ln r_A+K$$

- $K$: nedoločljiva konstanta; $\underbrace{\frac{q}{2\pi\varepsilon_0}\ln\infty}_{V(\infty)}$
- problem: $Q=q\cdot l$, $l$: premica $\infty$

## p27

### NAPETOST MED TOČKAMA V OKOLICI NAELEKTRENE PREMICE

$$U_{AB}=\int_A^B\vec E\cdot d\vec l=\int_{r_A}^{r_B}E_r\,dr=\frac{q}{2\pi\varepsilon_0}\int_{r_A}^{r_B}\frac{dr}{r}=\frac{q}{2\pi\varepsilon_0}\ln\frac{r_B}{r_A}=V_A-V_B=$$

$$=-\frac{q}{2\pi\varepsilon_0}\ln r_A+K+\frac{q}{2\pi\varepsilon_0}\ln r_B-K\qquad(K\text{ sta prečrtana})$$

Ob strani: $\ln r_B-\ln r_A=\ln\frac{r_B}{r_A}$

### 6. Potencial v okolici dvovoda

[Figure: x-y plane, line charges $q$ and $-q$, point C at distance $r_{1C}$ from $q$ and $r_{2C}$ from $-q$; $Q=0$.]

$V_C=\ldots$ (ni dokončano)

### 7. Potencial koaksialnega kabla

[Figure: coaxial cable cross-section, core radius $r_1$ with charge $q$, shield radius $r_2$ with charge $-q$, source $U_0$ with + on the core and - on the grounded shield. $V(r_1)=U_0$, $V(r_2)=0$, $V(\infty)=0$. $\vec E=0$ inside the core and outside the shield; med plaščem in žilo $\vec E=\frac{q}{2\pi\varepsilon_0r}\vec e_r$. Point D at $r_D$ between them with potential $V(D)$.]

$$U_0=\int_{r_1}^{r_2}\vec E\cdot d\vec l=\frac{q}{2\pi\varepsilon_0}\ln\frac{r_2}{r_1}\to q=\frac{2\pi\varepsilon_0\cdot U_0}{\ln\frac{r_2}{r_1}}\qquad(U_0\text{ merimo})$$

$$V(D)=\int_{T\to r_D}^{T_\infty}\vec E\cdot d\vec l=\int_{r_D}^{r_2}\vec E\cdot d\vec l=\frac{q}{2\pi\varepsilon_0}\ln\frac{r_2}{r_D}\;!\qquad(T_\infty\to V(r_2)=0)$$

$$V(r)=\frac{q}{2\pi\varepsilon_0}\ln\frac{r_2}{r}$$

potencial pada z logaritemsko funkcijo

## p28

[Figure: graph $V(r)$ of the coaxial cable: constant $U_0$ up to $r_1$, logarithmic fall between $r_1$ and $r_2$, 0 beyond $r_2$ (the sketch shows a small jump at $r_2$).]

znotraj in zunaj $E=0\to V=$ konstanten

### 8. Potencial ploščnega kondenzatorja

[Figure: two plates at $x=-\frac d2$ (charge $Q$, density $\sigma$, potential $V_L$) and $x=\frac d2$ (charge $-Q$, density $-\sigma$, potential $V_D$), spacing $d$; $\vec E$ in the +x direction between them, $\vec E=0$ outside; $U_{LD}$ from left to right. Graph of $V(x)$ below: straight line falling from the left plate to the right plate, $V(0)=0$.]

$$\vec E=\frac{\sigma}{\varepsilon_0}\vec e_x$$

$$V(x)=V(0)+\int_0^xE\,dx$$

[sic, by $dV=-E\,dx$ and the falling graph the sign should be minus]

$$U_{LD}=\int_L^DE\,dx=E\cdot d=V_L-V_D\qquad(E\text{ homogeno})$$

## p29

iz $\vec E\to V$

Iz potenciala v električno poljsko jakost $V\to E$?

$$V(T)=\int_T^{T_\infty}\vec E\cdot d\vec l,\qquad\vec E=(E_x,E_y,E_z)$$

### EKVIPOTENCIALKE

(ekvi = enakost)

- ploskve ali krivulje z enakim potencialom
- način podajanja potenciala oziroma polja

[Figure: concentric circles around a charge $Q$, at radius $r$ $V=$ konst., outer $V_2=$ konst.; the same around a line charge $q$.]

[Figure: map contour lines, izohipse (izo = enakost; kjer so točke z enako nadmorsko višino).]

[Figure: plate capacitor with equipotentials 5 V, 4, 3, 2, 1 V from left to right; field lines point right, perpendicular to the equipotentials.]

## p30

Ponovitev: [Figure: two equipotentials, $V=$ konst., crossed at right angles by field lines $\vec E$.]

$$V(T)=\int_T^{T_\infty}\vec E\cdot d\vec l\Rightarrow dV=\vec E\cdot d\vec l\qquad(\vec E=?)$$

[sic, the sign is minus, see the next line]

$$\int_T^{T_1}\vec E\cdot d\vec l=V(T)-V(T_1)=-dV$$

[Figure: equipotential $V=$ konst. with a step $d\vec l$ split into a normal part $dl_n$ along $\vec e_n$ and a tangential part $dl_t$ along $\vec e_t$.]

$$d\vec l=\vec e_n\cdot dl_n+\vec e_t\,dl_t$$

**1.) premik v tangecialni smeri glede na ekvipotencialke**

$dV=0=E_t\cdot dt\Rightarrow E_t=0$ (smo na ekvipotencialki)

zaključek: **$\vec E$ samo v smeri normale oz. je pravokoten na ekvipotencialke**

**2.) premik v smeri normale glede na ekvipotencialke**

$$d\vec l=\vec e_n\cdot dl_n$$

$$dV=\underbrace{-\vec E\cdot\vec e_n}_{E_n}\cdot dl_n$$

$$dV=-E_n\cdot dl_n$$

$$E_n=-\frac{dV}{dl_n}\Rightarrow\vec E=-\vec e_n\frac{dV}{dl_n}$$

- minus: polje kaže v nasprotni smeri kot narašča potencial
- $\frac{dV}{dl_n}$: v smeri največje spremembe polja oziroma potenciala

[Figure: parallel equipotentials, $\vec E$ perpendicular to them, V narašča in the opposite direction.]

## p31

[Figure: contour lines with arrows perpendicular to them. Strmina višine = gradient; kaže v smeri največjega padca.]

### Zgled

**1. Točkasti naboj**

[Figure: charge $Q$, point T at distance $R$ on the equipotential $V=$ konst.; $\vec e_n=\vec e_R=\frac{\vec R}{R}$, $dl_n=dR$.]

$$\vec E(T)=\frac{Q}{4\pi\varepsilon_0R^3}\vec R\;\to\;V(T)=\frac{Q}{4\pi\varepsilon_0R}$$

$$\vec E=-\vec e_R\frac{dV}{dR}=-\vec e_R\frac{-Q}{4\pi\varepsilon_0R^2}=\frac{Q\vec R}{4\pi\varepsilon_0R^3}$$

Ob strani: $(x^{-1})'=-1\cdot x^{-2}$, $\left(\frac1R\right)'=-\frac1{R^2}$

**2.**

[Figure: five parallel equipotentials 1 mm apart, at 0, 1, 2, 3, 4 mm with potentials 0 V (grounded), 1 V, 2 V, 3 V, 4 V ($U_0=4$ V); $\vec e_n$ and $\vec E$ both point towards the lower potential.]

$$\frac{dV}{dn}=\frac{(2-3)\,V}{1\,mm}=-1\,\frac{V}{mm}$$

$$\vec E=-\vec e_n\frac{dV}{dn}=1\,\frac{V}{mm}$$

problem: "ročnega" določanja normale

Matematična operacija: gradient (divergenca in rotor sta prečrtana)

## p32

$$\vec E=(E_x,E_y,E_z)$$

$$d\vec l=(dx,dy,dz)$$

1.) $d\vec l=(dx,0,0)$

$$dV=-\vec E\,d\vec l=-(E_x,E_y,E_z)\cdot(dx,0,0)=-E_x\,dx$$

$$E_x=-\frac{dV}{dx}\qquad E_y=-\frac{dV}{dy}\qquad E_z=-\frac{dV}{dz}$$

$$\boxed{\vec E=-\left(\frac{dV}{dx},\frac{dV}{dy},\frac{dV}{dz}\right)}\qquad V\to E$$

grad: $\left(\frac{d}{dx},\frac{d}{dy},\frac{d}{dz}\right)$

$\vec E=-\mathrm{grad}(V)$ (več izpeljav v knjigi stran 11-6)

### Krogelni koordinatni sistem

$$\vec E=-\left(\frac{dV}{dR},\underbrace{\frac1R\frac{dV}{d\vartheta}}_{=0},\frac1{R\sin\vartheta}\underbrace{\frac{dV}{d\varphi}}_{0}\right)$$

$\frac1R$ in $\frac1{R\sin\vartheta}$: Lammejevi [sic, Lamé] koeficienti

$$\vec E=-\vec e_R\frac{dV}{dR}=\frac{Q\cdot\vec R}{4\pi\varepsilon_0R^3}$$

[Figure: summary diagram, $F_e\to\vec E$, $W_e\to V$, $A_e\to U$, with arrows both ways between $\vec E$ and $V$.]

## p33

### Električni dipol

(dipol = dvopol)

[Figure: charges $-dQ$ and $+dQ$, $\vec d$ and $d\vec p$ point from $-dQ$ to $+dQ$. Next to it a water molecule (molekula vode): O is the negative side $-dQ$, the two H the positive side $dQ$, distance $d$.]

$$\boxed{d\vec p=dQ\cdot\vec d}\quad\text{električni dipolski moment}$$

### Navor na dipol

[Figure: dipole with $dQ$ at $T_+$ and $-dQ$ at $T_-$, centre T, halves $\vec d/2$.]

$$d\vec M=\vec r\times d\vec F_e=\frac{\vec d}2\times dQ\vec E(T_+)+\left(-\frac{\vec d}2\right)\times(-dQ)E(T_-)=$$

$$=dQ\,\vec d\times\frac{\vec E(T_+)+\vec E(T_-)}2=d\vec p\times\vec E$$

- $\vec r$: ročica ($d/2$); $d\vec F_e$: sila, $d\vec F_e=dQ\vec E$
- $\vec E$: povprečje v središču dipola

$$\boxed{d\vec M=d\vec p\times\vec E}$$

[Figure: field lines $E$ with small dipoles turning to line up with them.]

Usmeritev dipolov je v smeri električnega polja

## p34

### Potencialna energija dipola

[Figure: dipole with $dQ$ at $T_+$ and $-dQ$ at $T_-$; $\vec E$ points from $dQ$ to $-dQ$, $\vec d$ from $-dQ$ to $dQ$.]

$$dW_{ep}=dQ\,V(T_+)+(-dQ)V(T_-)$$

$$dQ\underbrace{(V(T_+)-V(T_-))}_{U=-\vec E\cdot\vec d}=-dQ\,E(T)\,\vec d$$

$$\boxed{dW_{ep}=-dQ\,\vec d\cdot\vec E=-d\vec p\cdot\vec E}$$

### Sila na dipol

**1.) v homogenem polju**

[Figure: dipole in two positions in a uniform field $\vec E$; the forces $\vec F_e$ on $dQ$ and $-dQ$ are equal and opposite.]

$$\sum\vec F_e=0$$

**2.) nehomogeno polje**

$$d\vec F_e=d\vec F_++d\vec F_-=dQ\frac{(E(T_+)-E(T_-))\cdot\vec d}{d}$$

$$=dQ\underbrace{(E(T_+)-E(T_-))}_{\frac{d\vec E}{dl}\cdot\vec d}$$

[Figure: graph of a rising curve; over the interval $dx$ the rise is $h_0$ [?].]

$$h=dy=k\cdot dx$$

$dy=k\cdot dx$ ($k$: odvod)

## p35

$$\boxed{d\vec F_e = d\vec p\,\frac{dE}{dl}}$$

($\frac{dE}{dl}$: sprememba polja v prostoru, če je homogeno $\frac{d\vec E}{d\vec l}=0$, $\vec F_e = 0$)

V nehomogenem polju nam sila vleče dipola v smeri večanja polja, kar imenujemo dielektroforeza

**Ponovitev**

[Figure: dipole in field E; charges -dQ and +dQ joined by vector d pointing from -dQ to +dQ.]

- $d\vec p = dQ\cdot\vec d$
- $d\vec M = d\vec p\times E$
- $dW_{ep} = \dots$
- $d\vec F_e \Rightarrow$ samo v nehomogenem polju

Dipol je večji, če je razdalja med nabojema večja

### Potencial in električno polje dipola

**Točkasti dipol**

[Figure: dipole -dQ, +dQ with vector d; point T at distance R from the dipole centre, R+ from +dQ, R- from -dQ.]

$$R_-\cdot R_+ \doteq R^2$$
$$R_- \doteq R_+ \doteq R$$
$$R, R_+, R_- \gg d$$
$$R_- - R_+ = \vec d\cdot\frac{\vec R}{R}$$

[Figure: vector d and its projection $d_R$ on the direction of R.]

$d_R \to$ projekcija $\vec d$ na $\frac{\vec R}{R}$ ($=\vec e_R$)

$$d_R = \vec d\cdot\frac{\vec R}{R} = d\cdot\frac{R}{R}\cdot\cos\alpha$$

$$dV = \frac{dQ}{4\pi\varepsilon_0}\left(\frac{1}{R_+}-\frac{1}{R_-}\right) = \frac{dQ}{4\pi\varepsilon_0}\left(\frac{R_- - R_+}{R_+\cdot R_-}\right) \doteq \frac{\overbrace{dQ\cdot\vec d}^{d\vec p}\cdot\vec R}{4\pi\varepsilon_0R^2\;R} = \frac{\overbrace{d\vec p\cdot R}^{dp\cdot R\cdot\cos\vartheta}}{4\pi\varepsilon_0R^3} = \frac{dp\cdot\cos\vartheta}{4\pi\varepsilon_0R^2}$$

$$\boxed{V = \frac{dp\cdot\cos\vartheta}{4\pi\varepsilon_0R^2}}$$

## p36

$$\vec E = -\mathrm{grad}(V)$$
$$E_r = -\frac{dV}{dR} = \frac{dp\cdot 2\cdot\cos\vartheta}{4\pi\varepsilon_0R^2}$$

[Note: the page has $R^2$ here; the derivative of V gives $R^3$.]

$$E_\vartheta = -\frac1R = \frac{dp\cdot\sin\vartheta}{4\pi\varepsilon_0R^3}$$

[Note: written like this; the factor $\frac{dV}{d\vartheta}$ is missing after $-\frac1R$.]

$$E_\varphi = -\dots\frac{dV}{d\varphi} = 0$$

$\frac{\partial}{\partial}\Rightarrow$ parcialni odvod (odvajamo samo po eni spremenljivki, ostalo tretiramo kot konstando)

Premi dipol (primer: daljnovod) enačbe stran 12-4

Ploskovni dipol (dve plošči kondenzatorja: primer) enačbe stran 12-5

### Snov in električno polje

- prevodnik
- izolanti – dielektrik

## Prevodnik in električno polje

a.)

[Figure: homogeneous primary field E0 (primarno polje) with dashed equipotentials V0 perpendicular to it; a dashed outline marks where the object will be, with point Tn inside and Tz outside.]

## p37

b.)

[Figure: conducting object (prevoden objekt) in the primary field E0 (primarno polje); positive charges gather on the side E0 points to, negative on the opposite side. They create the secondary field E1. Point Tn inside, Tz outside.]

$\vec E_1$: sekundarno polje (posledica vplivov vstavljenega polja)

$$\vec E = \vec E_0+\vec E_1$$

$\vec E$: drugačno polje v bližini objekta; ostaja $\vec E_0$ (daleč stran)

**1.** Polje $\vec E$ v notranjosti prevodnega polja $\boxed{\vec E(T_n)=0}$

- naboji se premikajo dokler nanje deluje elektrostatična sila
- → dosežejo ravnovesno stanje, $\vec F_e=0\Rightarrow\vec E=\frac{\vec F_e}{Q}=0$

$$E(T_n)=0$$

**2.** Protislovje

[Figure: closed equipotentials around a point with Vmax, E pointing outwards.]

$$\oint\vec E\cdot d\vec a = \frac{Q_{zaobjeti}}{\varepsilon_0}\Rightarrow Q_{zaobjeti}=0\Rightarrow\vec E=0$$

**Polje zunaj objekta**

[Figure: conducting sphere in field E0, + on the side E0 points to, - on the opposite side; lines of E1 run outside from + back to -.]

$$\vec E=\vec E_0+\vec E_1$$

## p38

**3.** A in B v notranjosti prevodnika

$$V(A)-V(B)=\int_A^B\vec E\cdot d\vec l = 0\qquad(E_{not}=0)$$

<u>vse točke v notranjosti prevodnika na istem potencialu</u>

**4.** $\vec E=\vec E_0+\vec E_1$ ($\vec E_1$: sekundarno; rezultančno)

$$\vec E(T_n)=0\Rightarrow\vec E_1=-\vec E_0$$

[Figure: conductor in field E0; inside it E0 and E1 are opposite.]

$\vec E_1$ ravno nasprotna $\vec E_0$

**5.**

[Figure: surface of a conductor (površina prevodnika) with points A and B joined by path L along the surface; inside E = 0, V = konstanten.]

$$0=V(A)-V(B)=\int_{A\mathcal LB}\vec E\cdot d\vec l=\int\vec E\cdot d\vec l=\int E_t\cdot dl_t$$

- $0 = V(A)-V(B)$: tudi meja objekta je <u>ekvipotencialka</u>
- $A\mathcal LB$: v tangencialni smeri; $d\vec l$: tangencialna smer
- $\vec E$: projekcija $\vec E$ na tangencialno smer $E_t$
- $0: E_t=0$

$$E_n=\frac{-dV}{dn}$$
$$\vec E=-\vec e_n\frac{dV}{dn}$$

tangencialna (smer) komponenta je 0, normalna komponenta lahko obstaja

## p39

**6.**

[Figure: conductor with E = 0 inside and outward normal e_n; enlarged part of the surface with a small disk (disk na površini), point T on the surface, T- just inside, T+ just outside.]

$$\vec E=\vec E'+\vec E''$$

$\vec E'$: posledica nabojev na disku; $\vec E''$: posledica ostalih nabojev

$$\vec E(T_+)=\vec E'(T_+)+\vec E''(T_+)=\vec e_n\frac{\sigma}{\varepsilon_0}$$
$$\vec E(T)=\vec E'(T)+\vec E''(T)=\vec e_n\frac{\sigma}{2\varepsilon_0}$$
$$\vec E(T_-)=\vec E'(T_-)+\vec E''(T_-)=0$$
$$\Rightarrow E''(T_-)=+\vec e_n\frac{\sigma}{2\varepsilon_0}=\vec E''(T)=\vec E''(T_+)$$

$$\vec E'=\begin{cases}+\vec e_n\frac{\sigma}{2\varepsilon_0} & T_+\\ 0 & T\\ -\vec e_n\frac{\sigma}{2\varepsilon_0} & T_-\end{cases}$$

[Figure: sphere with surface charge σ and axis x from its centre; an arrow inside labelled E [?]; at the surface the values σ/ε0 and σ/(2ε0) (circled, labelled E) are marked.]

## p40

### Prevodnik v električnem polju – influenca

zgledi:

1. nevtralen vodnik pravokotnega preseka v homogenem polju
2. nevtralen vodnik v homogenem polju (nevtralen pomeni, da ni naelektren)

   [Figure: sphere (krogla); field at its surface is $3\cdot E_0$ (3-krat primarno polje).]
3. naelektren vodnik v homogenem polju ima radialno polje v okolici

### Električno zaključen sistem, avtonomnost

[Figure: closed metal (kovina) shell, half-round with flat bottom; a closed surface A (sklenjena ploskev, dashed) runs inside the metal. Charges Qnot on objects inside (notranji), Qzun outside (zunanji).]

toliko kolikor imamo naboja na notranjih objektih, toliko se nasprotno predznačenega naboja nabere na notranji steni posode.

$$\oint_{\mathcal A}\vec E\cdot d\vec a=\frac{Q_{not}}{\varepsilon_0}=0\qquad(\vec E\to0)$$

- vsota notranjih nabojev enaka nič ⇒ EZS (električno zaključen sistem)
- vsota notranjih nabojev enaka nič

[Figure: round metal shell, charge Q1 inside (EZS), -Q1 on the inner wall, +Q1 on the outer wall. Enlarged wall: - on the inner side, + on the outer side, E = 0 in the metal, E outside pointing outwards.]

## p41

### Faradeyeva kletka

[Figure: closed metal shell, external charge Qzun, Qnot = 0 inside; an assumed field Enot inside and an equipotential closed surface (ekvipotencialka – sklenjena ploskev, A ploskev).]

Ali imamo vpliv zunanjega naboja v notranjost posode: $\vec E_{not}=?$

Dokaz s protislovjem

predpostavka $\vec E_{not}\neq0$; $Q_{not}=0$

$$\int_{A_{ploskev}}\underbrace{\vec E}_{\neq0}\cdot da\neq0=\frac{Q_{not}}{\varepsilon_0}$$

$\boxed{\to\vec E_{not}=0}$ predpostavka ne drži, električno polje mora biti 0 ($\vec E_{not}=0$).

Očitno: zunanji viri (naboji) s svojim poljem ne vplivajo v notranjost okovinjene posode = Faradeyeve kletke

Dobra lastnost Faradeyeve kletke je zaslanjanje polja

[Figure: earthed metal grid.]

Armiran beton je delna Faradeyeva kletka

## p42

### Okovinjanje in zrcaljenje

[Figure: line charges q (left) and -q (right) with equipotentials (ekvipotencialke) 10 V, 20 V, 30 V around q and -10 V, -20 V, -30 V around -q; symmetry plane is 0 V. The 30 V and -30 V equipotentials are replaced by metal shells (okovinjanje ekvipotencialke, V = 30 V and V = -30 V). E is perpendicular to the equipotential. A voltmeter between the shells shows V = 60 V.]

[Figure left: metal shell with -q inside off centre, +q on the inner wall, -q on the outer wall, E = 0 in the metal.]

[Figure right: the inner charge is joined with the inner wall: nevtralizacija (+q, -q), Enot = 0, -q stays on the outer wall.]

zunanja situacija se ne spremeni

[Figure: filled circle.] debel vodnik (napolnimo s prevodnikom)

## p43

**1.)** dobimo model dvovoda dveh "debelih" žic

[Figure: two equal thick wires with charges +q and -q, symmetric about a plane; the equivalent line charges +q and -q lie off centre, shifted towards each other.]

vodnik nadomestimo s premi nabojem

**2.)** ekscentričen koaksialni kabel

[Figure: two eccentric circles, inner V1 = konst, outer V2 = konst, both left of the symmetry plane; line charge q inside the inner circle, image -q right of the plane.]

**3.)** debel vodnik pred ozemljeno kovinsko steno

[Figure: thick wire V = konst left of a wall with V = 0; equivalent line charge q inside the wire, shifted towards the wall, image -q behind the wall.]

**4.)** vodnik nad zemljo (obrnemo za 90° in ustrezno zmanjšamo)

[Figure: wire at potential V above earth (V = 0), image (-q) at equal depth below (zrcaljenje); point A at distance r+ from the wire and r- from the image; a brace above the ground is labelled V(-q) [?].]

$$V_A=\frac{q}{2\pi\varepsilon_0}\ln\frac{r_-}{r_+}$$

## p44

**5.)** žici dveh različnih debelin

[Figure: thin wire left and thicker wire right of the plane, with equivalent line charges q and -q off centre.]

$$V=\frac{q}{2\pi\varepsilon_0}\ln\dots$$

**Ponovitev**

Prevodnik v $\vec E$ – influenca (v prevodniku se polje spremeni)

[Figure: conductor in field E, - on the left side, + on the right side, E = 0 inside.]

← razdelitev el. naboja ⇒ električna influenca

### Simetričen dvovod

[Figure: two equal wires of radius r0, axes at distance d, voltage U between them (+ left, - right). Equivalent line charges (+q) and (-q) are shifted from the axes by e towards each other; the distance between them is labelled e2. On the axis line: B is the outer and A the inner surface point of the left wire, C the inner surface point of the right wire. Model: dvovod premih elektrin.]

$$V=\frac{q}{2\pi\varepsilon_0}\ln\frac{r_-}{r_+}$$

[Figure: point T at distance r+ from q and r- from -q.]

## p45

$$V(A)=V(B)$$
$$V(A)=-V(C)\Rightarrow U=V(A)-V(C)=\underline{\underline{2V(A)}}$$
$$V(A)=\frac{q}{2\pi\varepsilon_0}\ln\frac{d-r_0-e}{r_0-e}=V(B)=\frac{d-r_0-e}{r_0+e}$$

[Note: written like this; the next line shows that V(B) should be $\frac{q}{2\pi\varepsilon_0}\ln\frac{d+r_0-e}{r_0+e}$.]

$$(d+r_0-e)(r_0-e)=(d-r_0-e)(r_0+e)$$
$$e^2-de+r_0^2=0$$
$$e_{1,2}=\frac d2\pm\sqrt{\left(\frac d2\right)^2-r_0^2}=\frac d2-\sqrt{\left(\frac d2\right)^2-r_0^2}$$

(+ bi bila rešitev za večjo razdaljo ($e_2$))

$$\boxed{e=\frac d2-\sqrt{\left(\frac d2\right)^2-r_0^2}}$$

$$U=2\cdot V(A)=\frac{q}{\pi\varepsilon_0}\ln\frac{d-r_0-e}{r_0-e}$$

$$C=\frac QU=\frac{q\cdot l\cdot\pi\cdot\varepsilon_0}{q\cdot\ln\frac{d-r_0-e}{r_0-e}}\qquad(q\text{ se krajša})$$

C: snovno geometrijska lastnost

$$c=\frac Cl=\frac{\pi\varepsilon_0}{\ln\frac{d+\sqrt{d^2-4r_0^2}}{2r_0}}\overset{e\to0}{=}\frac{\pi\varepsilon_0}{\ln\frac d{r_0}}$$

$e\to0$ (tanki žici ali žici daleč narazen)

## p46

### Vodnik nad zemljo (prevodno ozemljeno ploščo)

[Figure: wire of radius r0 at height h above earth, r0 << h; A on the wire, image (-q) below the ground. Point T at r+ from the wire and r- from the image; point B on the ground at equal distance m from both.]

$V(A)$ – potencial vodnika $=U_A=V(A)-V(B)$, $V(B)=0$

$$V(A)=\frac{q}{2\pi\varepsilon_0}\ln\frac{2h}{r_0}=U_A\Rightarrow c=\frac Cl=\frac{q\cdot l}{U_A\cdot l}=\frac{q\cdot2\pi\varepsilon_0}{q\ln\frac{2h}{r_0}}=\underline{\underline{\frac{2\pi\varepsilon_0}{\ln\frac{2h}{r_0}}}}\qquad\left(C=\frac QU\right)$$

⇒ kapacitivnost vodnika nad zemljo

$$V(B)=\frac{q}{2\pi\varepsilon_0}\ln\frac mm=\underline{\underline{0\,\mathrm V}}$$

[Figure: +q at height h above the plane (axis x), -q mirrored below; point T on the plane at distance ρ from +q, angle α at +q between the vertical and ρ. At T the normal e_n points up; the fields of both charges add up to a field straight down, component En' marked. Surface charge σ on the plane.]

[Figure: graph of σ against x, a bell-shaped curve with its peak at x = 0, drawn above the axis and marked with a circled minus (σ is negative).]

## p47

$\sigma(x)$

$$\sigma=\varepsilon_0\cdot E_n=\varepsilon_0\cdot\vec e_n\vec E$$
$$\sigma=-\varepsilon_0\cdot2\cdot\vec E_n'=-\varepsilon_0\cdot2\cdot E\cdot\cos\alpha\qquad\left(E=\frac{q}{2\pi\varepsilon_0\rho},\ \cos\alpha=\frac h\rho\right)$$
$$\sigma=-\frac{q\cdot h}{\pi\rho^2}$$
$$\sigma=-\frac{q\cdot h}{\pi(x^2+h^2)}$$

**Polje od dveh točkastih nabojih**

[Figure: Q1 and Q2 on an axis; point T0 at distance R10 from Q1 and R20 from Q2; a dashed arc through T0 (the V = 0 equipotential) curves around Q2.]

$Q_1\cdot Q_2<0$ nasprotno predznačena

$$V(T)=\frac{Q_1}{4\pi\varepsilon_0R_1}+\frac{Q_2}{4\pi\varepsilon_0R_2}$$

- če je $V(T)=0$ ⇒ krožnica oz. ekvipotencialka je sfera
- če ni $V(T)=0$ → ni krožnica

**situacija**

1. [Figure: charge (Q1) outside an earthed sphere (ozemljena krogla, sfera); image (Q2) inside the sphere.]
2. [Figure: charge Q1 inside an earthed hollow sphere (sfera); image (Q2) outside.]

[Figure: Q1 left and Q2 right of a slightly curved earthed surface (zemlja, sfera).]

## p48

[Figure: earthed sphere of radius r0, charge Q1 at distance d from its centre; image Q2 inside the sphere, shifted from the centre by e towards Q1. A is the surface point nearest to Q1, B the farthest one, both on the axis.]

$$\boxed{e=\frac{r_0^2}{d}}\quad\text{ekscentričnost}$$
$$Q_2=-\frac{r_0}{d}Q_1=-\frac{e}{r_0}Q_1$$

### Vloga zemlje

[Figure: Earth as an earthed sphere with r0 = 6400 km; charge Q at height h above the surface, image Q' at depth h below it, at distance e from the centre.]

$$e=\frac{r_0^2}{d}=\frac{r_0^2}{1+\frac h{r_0}}=r_0\left(1-\frac h{r_0}\right)$$

[Note: written like this; with $d=r_0+h$ the middle term should be $\frac{r_0}{1+h/r_0}$.]

$$\frac1{1+x}=1-x\qquad(x:\ 0.001)$$
$$e=r_0-h$$

## p49

objekti se prezrcalijo na enako oddaljenost

$$Q'=-\frac{r_0}{d}Q=-\frac{r_0}{r_0+h}Q=-Q$$
$$Q'=-Q\quad\text{zrcaljenje}$$

## Dielektrik in električno polje oz. izolant (polarizacija)

izolant ≠ dielektrik

voda

- polarne molekule (pol → dipoli → dielektrik)
- ni izolant

Vrste polarizacije: P (polarizacija)

- dipolska
- ionska
- elektronska

**1. Dipolska polarizacija – voda**

[Figure left: dipoles dp in random directions, no field.]

$\vec E=0,\ \vec P=0$ → povprečje dipolskih momentov = merilo polarizacije

[Figure right: dipoles in a horizontal field E; forces Fe on + (along E) and on - (against E) turn the dipoles dp towards E.]

$\vec E\neq0$, $\underline{\underline{\vec P\neq0}}$ polarizacija

## p50

**2. Ionska polarizacija – NaCl (natrijev klorid)**

[Figure left: NaCl lattice without field; equal dipoles dp from Cl- to the neighbouring Na+ in opposite directions cancel out.]

$\vec E=0$, $\vec P=0$

[Figure right: in field E (to the right) Na+ ions move along E and Cl- against it; dipoles dp1 along E get longer, dp2 against E shorter, so the total P points along E.]

$d\vec p=dQ\cdot\vec d$ dipolski moment; $\vec E\neq0$, $\vec P\neq0$

**3. Elektronska polarizacija – borov model atoma**

[Figure left: nucleus + in the centre of the electron cloud e-; the centres of both charges coincide.]

$\vec E=0$, $\vec P=0$

[Figure right: in field E the electron cloud is pulled by Fe against E; the centre of the negative charge is left of the nucleus, dp and P point along E.]

$\vec E\neq0$, $\vec P\neq0$

**Vektor polarizacije**

$$\vec P=\lim_{\delta v_{ol}\to0}\frac{\delta\vec p}{\delta v_{ol}}\quad[\mathrm{C/m^2}]$$

- $\vec P$: volumska gostota dipola
- $\delta v_{ol}$: volumen
- $\mathrm{C/m^2}$: kot pri $\sigma$

[Figure: small volume δv with dipoles in different directions and their resultant P.]

$\vec P$ – lahko povežemo z $\vec E$

## p51

### Izvornost $\vec P$

$$\oint_{\mathcal A}\vec X\cdot d\vec a\longrightarrow\oint_{\mathcal A}\vec P\cdot d\vec a=?$$

[Figure: piece of dielectric (dielektrik, kos materiala) in field E, partly cut by closed surface A. Enlarged: dipoles of length dl cross the surface element da, with charge +σpol on the outer side and -σpol on the inner side; E and P point outwards at an angle to da.]

$$\vec P\cdot d\vec a=\frac{\sigma_{pol}\cdot da'\cdot dl}{dv_{ol}}\cdot d\vec a$$

- $\vec P=\frac{d\vec p}{dv_{ol}}$, $d\vec p\to dQ\cdot\vec d$, $dQ\to\sigma_{pol}\cdot da'$
- $da'$: projekcija ploskvice na smer polja
- $dl\cdot d\vec a\to dv_{ol}$

$$\boxed{\vec P\cdot d\vec a=\sigma_{pol}\cdot da'=dQ_{pol\,zunanji}=-dQ_{pol\,notranji}}$$
$$\boxed{\oint_{\mathcal A}\vec P\cdot d\vec a=-Q_{pol\,not}}$$

### Vektor gostote električnega pretoka $\vec D$

$$\oint_{\mathcal A}\vec E\cdot d\vec a=\frac{Q_{not}}{\varepsilon_0}\quad\Big/\cdot\varepsilon_0\qquad(Q_{not}:\text{ vsi})$$
$$\varepsilon_0\oint_{\mathcal A}\vec E\cdot d\vec a=Q_{not}$$
$$\oint_{\mathcal A}\vec P\cdot d\vec a=-Q_{pol\,not}\to\text{vezani naboji}$$

vsi naboji = vezani naboji + prosti naboji

Vsota obeh enačb:

$$\oint_{\mathcal A}(\varepsilon_0\cdot\vec E+\vec P)\cdot d\vec a=Q_{not}-Q_{pol\,not}=Q_{not\,prosti}$$
$$\oint_{\mathcal A}\vec D\cdot d\vec a=Q_{not\,prosti}$$

