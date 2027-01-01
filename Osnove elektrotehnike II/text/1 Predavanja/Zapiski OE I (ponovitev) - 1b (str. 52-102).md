<!-- transcribed from the scan -->
## p1

**1.) Definicija gostote električnega pretoka**

$$\vec D = \varepsilon_0 \vec E + \vec P$$

- $\varepsilon_0\vec E$: prazen prostor, $\vec D = \varepsilon_0\cdot\vec E$
- $\vec P$: doprinos snovi k polju zaradi polarizacije dielektrika

**2.) Izvornost $\vec D$**

$$\oint_A \vec D\cdot d\vec a = Q_{not\ prosti}$$

### Električna susceptibilnost, relativna dielektričnost, dielektričnost

$$\vec P = \chi_e\cdot\varepsilon_0\cdot\vec E$$

[Figure: parallel slanted field lines E with the polarization vector P (red) in the same direction; $\vec P \propto E$.]

$\vec P = k\vec E \to \chi_e\varepsilon_0\cdot\vec E$ ($\chi_e$ - susceptibilnost)

$$D = \varepsilon_0\vec E + \chi_e\varepsilon_0\vec E = \varepsilon_0\vec E\underbrace{(1+\chi_e)}_{\varepsilon_r\ \text{(relativna dielektričnost)}}$$

$$\boxed{\vec D = \varepsilon_0\varepsilon_r\vec E} = \varepsilon\cdot\vec E$$

$\varepsilon$ - dielektričnost, $\varepsilon = \varepsilon_0\cdot\varepsilon_r$

| snov | relativna dielektričnost | prebojna trdnost |
|---|---|---|
| zrak | 1,0006 | ~ 3 MV/m |
| steklo | 5 - 10 | 10 - 30 MV/m (skupaj za steklo in olja) |
| olja | 2 - 15 | 10 - 30 MV/m (skupaj za steklo in olja) |
| voda | 81 | - prevaja |
| specifične snovi | $10^6$ | |

## p2

**1.) Ploščni kondenzator (brez vira)**

[Figure: two conducting plates (prevodna plošča) perpendicular to the x axis, left with $+\sigma_{prosti}$, right with $-\sigma_{prosti}$; a dielectric is inserted between them (vstavimo dielektrik). Gaussian cylinder of cross-section S: one end inside the left plate where E=0, the other in the dielectric with $D_x$, $P_x$ along x.]

$$E_0 = \frac{\sigma_{prosti}}{\varepsilon_0},\quad U_0 = E\cdot d$$

$$\vec D = \varepsilon_0\vec E + \vec P$$

$$\vec E = \vec E_0 + \vec E_1$$

($\vec E$ - rezultančno polje, $\vec E_0$ - primarno polje, $\vec E_1$ - polarizacija)

$$\oint_A \vec D\cdot d\vec a = D_x\cdot S = \sigma_{prosti}\cdot S$$

$$\oint_A \vec P\cdot d\vec a = P_x\cdot S = -\sigma_{pol}\cdot S$$

$$\oint_A \vec E\cdot d\vec a = E_x\cdot S = \frac{\sigma_{prosti}-\sigma_{pol}}{\varepsilon_0}\cdot S$$

$$E_x = \frac{\sigma_{prosti}-\sigma_{pol}}{\varepsilon_0}$$

$$D_x = \varepsilon_0\varepsilon_r\cdot E$$

$$\sigma_{prosti} = \varepsilon_r(\sigma_{prosti}-\sigma_{pol})$$

$$\sigma_{pol} = \frac{\varepsilon_r-1}{\varepsilon_r}\sigma_{prosti}$$

$$E_x = \frac{\sigma_{prosti}-\frac{\varepsilon_r-1}{\varepsilon_r}\sigma_{prosti}}{\varepsilon_0}$$

$$E_x = \frac{\sigma_{prosti}}{\varepsilon_r\varepsilon_0} = \frac{E_0}{\varepsilon_r}$$

$$E = \frac{E_0}{\varepsilon_r}$$

[Figure: vector $\vec E_0$ to the right; below it a line of the same length split into $\vec E$ and $\vec E_1$.]

## p3

**2.) Ploščni kondenzator (z virom)**

[Figure: plate capacitor connected to a voltage source $U_g$, left plate +, right plate -; $\vec E_0$ and $\vec P$ point from left to right; a dielectric is inserted between the plates (vstavimo dielektrik).]

$$E = E_0 = \frac{U_g}{d},\qquad \sigma_{prosti} = \varepsilon_0\cdot E$$

$$\vec E = \vec E_0 + \vec E_1$$

$$\int_A^B \vec E\cdot d\vec l = U_g$$

[Figure: $\vec E_0$ followed by $\vec E_1$ to the right; below it a line split into $\vec E$ and $-\vec E_1$.]

**3.) Koaksialni kabel z izolantom**

[Figure: coaxial cable cross-section, inner conductor radius a with line charge q, outer conductor radius b with -q, insulator $\varepsilon_r$ between, source $U_0$ between the conductors (+ on the inner). $\vec D$, $\vec P$, $\vec E$ all point radially outwards, $\vec D = \vec e_r\cdot D_r$.]

$$\oint_A \vec D\cdot d\vec a = Q_{not\ prosti} = q\cdot l = D_r\cdot 2\pi\cdot r\cdot l$$

$$D_r = \frac{q}{2\pi r}$$

$$E_r = \frac{q}{2\pi\underbrace{\varepsilon_0\varepsilon_r}_{\varepsilon} r}$$

$$U_0 = \int_a^b E_r\,dr = \frac{q}{2\pi\underbrace{\varepsilon_0\varepsilon_r}_{\varepsilon}}\ln\frac{b}{a}$$

## p4

**4.) Naelektrena kroglica v dielektričnem ovoju**

[Figure: sphere of radius $r_0$ with charge Q, dielectric shell $\varepsilon_r$ from $r_0$ to $r_1$, air (zrak) outside. In the shell $\vec E$, $\vec D$, $\vec P$ point radially outwards; in air $\vec D$, $\vec E$ point outwards and $\vec P = 0$.]

$$\oint_A \vec D\cdot d\vec a = Q_{not\ prosti} = 0$$

[The final symbol looks like 0 in the scan; the next line follows from Q.]

$$D_r = \frac{Q}{4\pi r^2}$$

$$E = \begin{cases} 0 & r<r_0\\[4pt] \dfrac{Q}{4\pi\varepsilon_0\varepsilon_r r^2} & \text{vmes}\\[6pt] \dfrac{Q}{4\pi\varepsilon_0 r^2} & r>r_1\end{cases}$$

$$V = \int_{r_0}^{\infty}\vec E\cdot d\vec l = \underbrace{\int_{r_0}^{r_1}\vec E\,d\vec l}_{\text{padec napetosti v ovoju }(U_{ov})} + \underbrace{\int_{r_1}^{\infty}\vec E\cdot d\vec l}_{\text{padec napetosti v okolici zraka }(U_{zr})}$$

V prvem integralu $\vec E = \vec e_r\dfrac{Q}{4\pi\varepsilon_0\varepsilon_r r^2}$, v drugem $\vec E = \vec e_r\dfrac{Q}{4\pi\varepsilon_0 r^2}$.

[Figure: equivalent circuit, the sphere in series with $C_{ov}$ (voltage $U_{ov}$) and $C_{zr}$ (voltage $U_{zr}$) to ground.]

## p5

### Polarizacijski tok $i_{pol}$, gostota polarizacijskega toka $\vec J_{pol}$

$$\oint_A \vec P\cdot d\vec a = -Q_{pol\ not}$$

$$\oint_A \frac{d\vec P}{dt}d\vec a = -\frac{dQ_{pol\ not}}{dt} = i_{pol} = \oint_A \vec J_{pol}\cdot d\vec a$$

$$\vec J_{pol} = \frac{d\vec P}{dt}$$

### Električni pretok, pretočne cevke

[Figure: a surface with normal vector $d\vec a$, field $\vec D$ at an angle to it, and flux $\Phi_e$ (red arrow) through the surface.]

$$\boxed{\Phi_e = \int\vec D\cdot d\vec a}\ \to\ \oint\vec D\cdot d\vec a = Q_{not\ prosti}$$

Enota (kot zapisano): [A/s]. Skalarni produkt: projekcija polja v smeri ploskve, $\cos\alpha$.

$$\Phi_{cel} = Q_{not\ prosti}\quad [A/s]$$

[The unit is written as A/s in the scan; charge and electric flux have the unit As.]

[Figure: small sphere with charge Q inside a dashed closed surface, total flux leaving it, labelled $Q_{cel}$ [?].]

[Figure: $\vec D$ perpendicular to a flat surface: $\Phi_{max}$.]

[Figure: $\vec D$ parallel to a flat surface: $\Phi_e = 0$.]

## p6

### Pretočne cevke

[Figure: two parallel plates with a homogeneous field $\vec E,\vec D$ from left to right; dashed horizontal boundaries cut out tubes with equal end area A, each carrying the flux $\Phi_e$.]

ograje, v katere zajamem enak pretok polja = pretočne cevke

1.) ograje cevk vzporedne z $\vec E$

2.) ograje cevk so pravokotne na ekvipotencialke

### Mejna pogoja

[Figure: boundary (meja) between the 2nd medium ($\varepsilon_{r2},\varepsilon_2$, left) and the 1st medium ($\varepsilon_{r1},\varepsilon_1$, right); $\vec e_n$ points into the 1st medium (kaže v 1. medij); $\vec E_2$ arrives at the boundary, $\vec E_1$ leaves it. Enlarged detail: thin loop of thickness h around the boundary point T, with $T_+$ on the side of medium 1 and $T_-$ on the side of medium 2.]

**1.) Mejni pogoj za vektor električnega polja**

$$\oint_L\vec E\cdot d\vec l = 0\ \to\ \text{(ne)vrtinčnost}$$

(skalarni produkt: projekcija na vektor $\vec a$)

[Figure: thin rectangular loop across the boundary, long side $\vec a$ along the boundary, thickness h, with $\vec E(T_+)$ on the outer and $\vec E(T_-)$ on the inner side.]

$$E_t(T_-)\cdot a + E(T_+)\cdot(-a) = 0$$

(t - tangencialna, zaradi projekcije na $\vec a$)

$$\boxed{E_t(T_+) = E_t(T_-)}$$

$$\boxed{\vec e_n\times(E(T_+)-E(T_-)) = 0}$$

tangencialna smer vektorja E se ohrani

## p7

**2.) Mejni pogoj za vektor $\vec D$**

$$\oint_A\vec D\cdot d\vec a = Q_{not\ prosto}$$

(projekcija na ploskev $d\vec a$)

[Figure: boundary with a flat closed surface (pillbox) of thickness h around it, $T_+$ on the outer and $T_-$ on the inner side, $\vec e_n$ and $d\vec a$ pointing outwards; $\sigma_{prosti}$ leži na površini izolanta.]

$$+D_n(T_+)\cdot\cancel{d\vec a} - D_n(T_-)\cdot\cancel{d\vec a} = \sigma_{prosti}\cdot\cancel{d\vec a}$$

(n - normalna, zaradi projekcije na $d\vec a$)

$$\boxed{D_n(T_+)-D_n(T_-) = \sigma_{prosti}}$$

$$\boxed{\vec e_n\cdot(\vec D(T_+)-\vec D(T_-)) = \sigma_{prosti}}$$

(ob obeh enačbah opomba: $\sigma_{prosti}=0$)

**Zgled:** meja: prevodnik - izolant ≡ dielektrik

[Figure: curved boundary with surface charge $\sigma$. Left side with $T_-$: prevodnik, influenca (naboji se porazdelijo, se naberejo na robu), $\vec E=0$, $\vec D=0$, $\vec P=0$. Right side: izolant, $\varepsilon_0\varepsilon_r$, polarizacija (ustvarijo se dipoli). $\vec e_n$ points from the conductor into the insulator.]

1.) $E_t(T_+) = E_t(T_-) = 0$

obstaja samo pravokotna (normalna) komponenta polja (zunaj prevodnika)

$\vec E\perp$ ekvipotencialke = meja prevodnika je ekvipotencialka

## p8

2.) $D_n(T_+) - \underbrace{D_n(T_-)}_{=0} = \sigma_{prosti}$

$$\varepsilon_0\varepsilon_r\cdot E_n(T_+) = \sigma$$

$$E = \frac{\sigma}{\varepsilon_0\varepsilon_r} = \frac{\sigma}{\varepsilon}$$

**Zgled:** meja izolant - izolant: Lomni zakon polja

[Figure: horizontal boundary with surface charge $\sigma$, $\varepsilon_{r1}$ above, $\varepsilon_{r2}$ below, $\vec e_n$ upwards, $T_+$ just above and $T_-$ just below. $\vec E_2$ comes from below at angle $\alpha_2$ to the normal, $\vec E_1$ leaves upwards at angle $\alpha_1$ to the normal, with components $\vec E_n(T_+)$ and $\vec E_t(T_+)$.]

pri $\sigma = 0$

I. $E_t(T_+) = E(T_-)$ → splošno

$D_n(T_+) = D_n(T_-)$ → zaradi $\sigma=0$

II. $\varepsilon_{r1}\cancel{\varepsilon_0}E_n(T_+) = \varepsilon_{r2}\cancel{\varepsilon_0}E(T_-)$

$$\frac{I}{II} = \frac{E_t(T_+)}{\varepsilon_{r1}E_n(T_+)} = \frac{E_t(T_-)}{\varepsilon_{r2}E_n(T_-)}$$

(obkroženo: $E_t(T_+)/E_n(T_+) = \mathrm{tg}\,\alpha_1$, $E_t(T_-)/E_n(T_-) = \mathrm{tg}\,\alpha_2$)

$$\boxed{\frac{\mathrm{tg}\,\alpha_1}{\mathrm{tg}\,\alpha_2} = \frac{\varepsilon_{r1}}{\varepsilon_{r2}}}$$

lomni zakon el. polja pri $\sigma=0$

## p9

**Zgled:**

[Figure: two dielectric layers side by side between leads, left with $\vec E_1,\vec D_1,\varepsilon_{r1}$, right with $\vec E_2,\vec D_2,\varepsilon_{r2}$, boundary (meja) between them perpendicular to the field; $\alpha_1=0$, $\alpha_2=0$.]

$\cancel{E_{t1} = E_{t2} = 0}$ ne pove nam nič

$$D_{n1} = D_{n2}$$

$$\varepsilon_{r1}E_1 = \varepsilon_{r2}E_2$$

mejni pogoj (priprava 2LV)

## El. vir, kapacitivnost, kondenzator

### Model el. vira

[Figure: source with the upper electrode + (points C left, D right) and the lower electrode - (points B left, A right). In the left part is the medium that separates charge (medij, kjer se ločuje naboj): $\vec F_g$ (generatorska sila) and $\vec E_g$ act upwards on a + charge, $\vec E$ points downwards, a - charge moves down. In the right part $\vec E$ and $\vec F_e$ point downwards.]

$$\vec E_g = \frac{\vec F_g}{Q}$$

generatorska poljska jakost

$$\oint\vec E\cdot d\vec l = 0 = \underbrace{\int_A^B\vec E\cdot d\vec l}_{0} + \underbrace{\int_B^C\vec E\cdot d\vec l}_{-\int E_g\cdot dl} + \underbrace{\int_C^D\vec E\cdot d\vec l}_{0} + \underbrace{\int_D^A\vec E\cdot d\vec l}_{U_{DA}} = 0$$

$$U_g = U_{DA} = \int E_g\cdot dl$$

napetost vira

## p10

### simboli označevanja

[Figure: three circuit symbols. (1) (idealni) napetostni vir, + on top, $U_g=6\,V$, open terminals, $U=U_g$ from the top to the bottom terminal. (2) The same source with the polarity turned (- on top, + below), $U_g=-6\,V$. (3) Current source $I_g=6\,A$, arrow upwards, short-circuited loop with current $I=6\,A$.]

### Delo in moč vira

$$dA_g = \int\vec F_g\cdot d\vec l = dQ\int\vec E_g\cdot d\vec l = dQ\cdot U_g = \underbrace{U_g\cdot i}_{p}\cdot dt$$

($A_g$ - delo generatorja)

$p = U_g\cdot i$ nap. vir ($p$ - (trenutna) moč vira)

$p = u\cdot I_g$ tokovni vir

### Eksperimenti (videovsebina)

1. [Figure: electroscope with a + charged rod held near its top plate without touching: - charge gathers on the top, + on the stem and the needle, the needle deflects.]
2. [Figure: electroscope with the + charged rod touching the top plate: + charge everywhere on top, stem and needle, the needle deflects.]
3. Izolirana kovinska plošča v električnem polju [Figure: plates + and - with an insulated metal plate between them; its left side is charged -, its right side +; field arrows from left to right in both gaps; a small circle hangs from the lead of the right plate.]
4. če ploščo ozemljimo nam plošča predstavlja - zaslon in nam predstavlja le delno influenco (Faradayeva kletka).

## p11

### Električni preboj in prebojna trdnost ($E_p$)

dielektrik (izolant)

[Figure: atom with a + nucleus and electron $e^-$, whose orbit is stretched in an external field; a weaker field $\vec E_1$ (short arrow) and a stronger field $\vec E_2$ (long arrow) to the right; the electron is pulled out to the left.]

Pri povečevanju (jačanju) polja pride do preboja. Vzpostitev prevodnega kanala skozi izolant.

mejna vrednost E: $E_p$ - vrednost polja pri kateri v snovi pride do preboja. → različne snovi, različne prebojne trdnosti

| izolant | $E_p$ pri 20 °C (MV/m) |
|---|---|
| zrak | 3 |
| papir | 10 |
| guma | 10 |
| transformatorsko olje | 15 |
| porcelan | 20 |
| polivinil | 50 |
| polistirol | 80 |

**PREBOJ**

- reverzibilen proces: plini, kapljevine (reagira po preboju [?])
- nereverzibilen: polprevodniki, trdne snovi (trajen prevoden kanal)

## p12

### Kapacitivnost in kondenzator

Elektritev telesa

[Figure: conducting body above ground, connected through a source $U_g$ to ground; charge +Q on the body, -Q on the ground; $\Phi_e$, $\vec D$, $\vec E$ point from the body to the ground; dashed closed surface around the body.]

$$\int\vec D\cdot d\vec a = \Phi_e$$

$$\oint\vec D\cdot d\vec a = \Phi_e = Q_{not\ prosti} = Q$$

$$\Phi_e = Q$$

$$C = \frac{Q}{U} = \frac{\Phi_e}{U}$$

kapacitivnost [enota: F]. Kapacitivnost je sposobnost strukture, da shrani naboj pod vplivom napetosti.

$C = \dots$, $c = \dfrac{dQ}{dl} = \dots$ (zgledi iz preteklih predavanj)

C je snovno geometrijska lastnost strukture.

- snovno: $\varepsilon_0,\varepsilon_r,\dots$
- geometrijska: porazdelitev, oblika, velikost, strukture

### Kondenzator kot strnjen element

[Figure: two bodies with charges Q and -Q connected to a source $U_{12}$ (+ on the first); $\vec E,\vec D$ and flux $\Phi_{e12}$ go from the first to the second.]

$$C = \frac{Q}{U} = \frac{\Phi_{e12}}{U_{12}}$$

[Figure, boxed: capacitor symbol C, current i enters the +Q plate, the other plate has -Q, voltage U from the + to the - plate; $C = \frac{Q}{U}$. Caption: kondenzator - strnjen element.]

## p13

### Kondenzator v živih strukturah (časovno - dinamičnih) (spremenljivih)

[Figure: capacitor with current i into the left plate, closed surface around that plate with charge Q, $i_{odt}$ pointing out of it (left), voltage u from left to right.]

kontinuitetna enačba

$$i_{odt} = -\frac{dQ}{dt} = -i$$

$$i = \frac{dQ}{dt} = \frac{C\cdot du}{dt} = C\cdot\frac{du}{dt}$$

$$\boxed{i = C\cdot\frac{du}{dt}}$$

Za primerjavo: upor R: $U = R\cdot I$; tuljava L: $u = L\cdot\dfrac{di}{dt}$

### Delne kapacitivnosti

**Eno telo:**

[Figure: body with charge Q and potential V; $\vec E,\vec D$, $\Phi_e$ and capacitor C go to the surroundings (→ ∞ okolica) with V = 0; U = V.]

$$C = \frac{Q}{U} = \frac{\Phi_e}{V}$$

**Dve telesi:**

[Figure: body 1 with Q, $V_1$ and body 2 with -Q, $V_2$; $\vec E,\vec D$, $\Phi_e$ and capacitor C from body 1 to body 2; $U = V_1-V_2$.]

$$C = \frac{\Phi_e}{V_1-V_2} = \frac{\Phi_e}{U}$$

## p14

### Sistem več teles (delne kapacitivnosti)

(treh)

[Figure: body 1 ($V_1$) and body 2 ($V_2$) above ground (body 3). Partial capacitances $C_{12}$ between the bodies, $C_{13}$ and $C_{23}$ to ground; fluxes $\Phi_{e12}$, $\Phi_{e13}$, $\Phi_{e23}$ with $\vec E,\vec D$ in the same directions.]

- $Q_1 = Q_{12}+Q_{13}$
- $Q_2 = Q_{21}+Q_{23}$
- $Q_{21} = -Q_{12}$, $Q_{23} = -Q_{32}$
- $Q_3 = -Q_1-Q_2$
- $Q_{31} = -Q_{13}$, $Q_{32} = -Q_{23}$

**modelno vezje**

[Figure: nodes $V_1$ and $V_2$ joined by $C_{12}$ (charge $Q_{12}$); $C_{13}$ (charge $Q_{13}$) from $V_1$ to ground, $C_{23}$ (charge $Q_{23}$) from $V_2$ to ground; voltage sources $V_1$ and $V_2$ from each node to ground, + at the node.]

**primer:** trifazni vod nad zemljo

[Figure: conductors $L_1$, $L_2$, $L_3$ above ground; $C_{12}$ between $L_1$ and $L_2$, $C_{23}$ between $L_2$ and $L_3$, $C_{13}$ between $L_1$ and $L_3$; $C_{10}$, $C_{20}$, $C_{30}$ from each conductor to ground.]

## p15

## Električna energija

$W_e \Leftrightarrow A_e = Q\cdot V$ (delo pri premagovanju električne sile)

[Figure: charges $Q_1$ and $Q_2$ repelling each other, force $F_e$ on $Q_2$ outwards, work $A_e$ done against it.]

[Figure, mechanical analogy: mass m lifted by h: $A = \Delta W_{ep} = m\cdot g\cdot h$; container filled layer by layer to height h: $W_p = \dfrac{m\cdot g\cdot h}{2}$.]

### Elektritev in razelektritev prevodnega telesa

**1. elektritev**

[Figure: electron gun (top elektronov) sends charge dQ (e-) with velocity $\vec v$ to a body; force F towards the body, $\vec F_e$ away from it; charge of the body Q → od 0 do $Q_0$; the body has capacitance C to ∞.]

$$dA_e = V\cdot dQ = \frac{Q\cdot dQ}{C},\qquad V = \frac{Q}{C}\quad (C\text{ - konstanta})$$

$$A_e = \int_0^{Q_0}dA = \frac1C\int_0^{Q_0}Q\,dQ = \frac{Q_0}{2C}\Big|_0^{Q_0} = \frac{Q_0^2}{2C} = \frac{Q_0\cdot V_0}{2}$$

[The antiderivative is written as $Q_0/2C$ in the scan; it should be $Q^2/2C$.]

$$\boxed{A_e = \frac{Q_0\cdot V_0}{2} = \frac{Q_0^2}{2C}}$$

**2. razelektritev**

[Figure: charge travels from the body with charge Q back to the gun; $\vec F_e$ and $\vec v$ both point away from the body.]

$$dA_r = V\,dQ,\qquad V = \frac{Q_0-Q}{C}$$

$$A_r = \int_0^{Q_0}\frac{Q_0-Q}{C}\cdot dQ = \frac{Q_0}{C}\int_0^{Q_0}dQ - \frac1C\int_0^{Q_0}Q\,dQ = \frac{Q_0}{C}\cdot Q\Big|_0^{Q_0} - \frac{1}{2C}Q_0^2 =$$

$$\frac{Q_0}{C}\left(1-\frac12\right) = \frac{Q_0^2}{2C}$$

[Written $Q_0/C$ before the bracket in the scan; it should be $Q_0^2/C$.]

$$\boxed{A_r = \frac{Q_0^2}{2C} = A_e}$$

## p16

**Primer:** sistem večih teles

[Figure: bodies 1 ($Q_1$, $V_1$) and 2 ($Q_2$, $V_2$) joined by $C_{12}$; $C_{13}$ and $C_{23}$ to the grounded body 3 ($Q_3$, $V_3=0$).]

$$W_e = \frac{V_1Q_1}{2}+\frac{V_2Q_2}{2}+\dots+\frac{V_nQ_n}{2}$$

$$W_e = \frac12 + \sum_{i=1}^n Q_iV_i$$

[A plus sign is written after 1/2 in the scan; it should be a product.]

$$W_e = Q_1V_1+\frac12Q_2V_2+\underbrace{\frac12Q_3\cdot V_3}_{0\ (V_3=0)} =$$

[The factor 1/2 is missing before $Q_1V_1$ in the scan.]

$$= \frac12C_{12}(V_1-V_2)V_1+\frac12C_{13}(V_1-V_3)V_1+\frac12C_{12}(V_2-V_1)V_2+\frac12C_{23}(V_2-V_3)\cdot V_2 =$$

(oklepaj nad prvim členom: $Q_1$; $V_3=0$)

$$= \frac12C_{12}(V_1-V_2)^2+\frac12C_{13}(V_1-V_3)^2+\frac12C_{23}(V_2-V_3)^2 =$$

$$= \frac12C_{12}U_{12}^2+\frac12C_{13}U_{13}^2+\frac12C_{23}U_{23}^2$$

(učbenik 18.6)

### Energija pri strnjenem elementu C

[Figure: capacitor C with voltage U.]

$$\boxed{W_e = \frac12C\cdot U^2}$$

## p17

### Gostota električne energije: $w_e$

(prostorninska gostota)

[Figure: charged body Q with potential $V_0$ above ground (-Q, V=0); inside E=0, $w_e=0$. Equipotentials (ekvipotencialke) $V_1$, $V_2$ around it, voltages $dU_1$, $dU_2$ between them; metal-coated equipotentials (okovinjanje ekvipotencialk, green) carry -Q and +Q on their two sides. Flux tubes (pretočne cevke) with $d\Phi_e$ run from the body to the ground; one contains a chain of series capacitors.]

$$W_e = \frac12Q\cdot V_0-\underbrace{\frac12Q\cdot V}_{0\ (V=0)} = \frac12\cdot Q\cdot V_0$$

- $V_0$: vsota napetosti med ekvipotencialkami, $V_0 = dU_1+dU_2+\dots$
- $Q \Rightarrow \Phi_e = \int\vec D\cdot d\vec a$
- $dU = \vec E\cdot d\vec l$

[Figure: capacitors in series with energies $\frac12Q\,dU_1$, $\frac12Q\,dU_2$, $\frac12Q\,dU_3$, ...]

$$W_e = \frac12\Phi_e(dU_1+dU_2+\dots) = \int d\Phi_e$$

$$W_e = \frac12\int_A\vec D\cdot d\vec a\cdot\int_l\vec E\cdot d\vec l = \frac12\int\vec D\cdot\vec E\cdot dv_{ol} = \int\frac{\vec D\cdot\vec E}{2}v_{ol} = \int_{v_{ol}}w_e\cdot dv_{ol}$$

$$\boxed{w_e = \frac{\vec D\cdot\vec E}{2}} = \frac{E^2\cdot\varepsilon}{2} = \frac{D^2}{2\varepsilon}$$

($\vec D = \varepsilon\cdot\vec E$, $\varepsilon = \varepsilon_0\cdot\varepsilon_r$)

Kje je shranjena energija?

→ kjer je električno polje $\vec E,\vec D$.

## p18

# Gibalni procesi

### 1. sistem brez virov

[Figure: two charged spheres, left +Q "fiksen", right -Q "gibljivo"; force $\vec F_e$ on the right sphere points to the left one, displacement $\delta\vec l$ in the same direction.]

$$\delta A_e = \vec F_e\cdot\delta\vec l$$
$$\delta W_e = 0$$ [as written]
$$\delta A_e + \delta W_e = 0$$
$$\delta W_e = -\delta A_e = -\vec F_e\cdot\delta\vec l$$
$$\{\,\delta V = -\vec E\cdot d\vec l \Rightarrow \vec E = -\mathrm{grad}(V) = \left(\frac{dV}{dx},\frac{dV}{dy},\frac{dV}{dz}\right)$$ [as written, no minus before the last bracket]

**Okvirjeno:**
$$\vec F_e = -\left(\frac{dW_e}{dx},\frac{dW_e}{dy},\frac{dW_e}{dz}\right)$$

### 2. sistem z viri

[Figure: spheres +Q and -Q connected through a voltage source $U_g$ (+ on the side of +Q); the right sphere moves towards the left one.]

$$\delta A_e = \vec F_e\, d\vec l$$
$$\delta W_e > 0$$
$$\delta A_g = \delta Q\cdot U_g$$
$$\delta A_e + \delta W_e = \delta A_g$$
$$\vec F_e\cdot d\vec l + \tfrac12 (Q\cdot\delta Q)U_g - \tfrac12 Q U_g = \delta Q\cdot U_g$$ [as written; the bracket looks like $Q\cdot\delta Q$, the next line needs $Q+\delta Q$]
$$\vec F_e\cdot d\vec l = \delta Q U_g - \tfrac12 dQ U_g = \tfrac12\delta Q U_g = \delta W_e$$

**Okvirjeno:**
$$\vec F_e = \mathrm{grad}(W_e) = \left(\frac{dW_e}{dx},\frac{dW_e}{dy},\frac{dW_e}{dz}\right)$$

### zgled: elektrostatično omakanje

[Figure: two vertical parallel plates, spacing $d$, height $l_1$ above the liquid surface, depth $l_2$, connected to source $U_g$ and dipped in a vessel with "tekočina (dielektrik)"; the liquid rises by $h$ between the plates. Side view: rectangle $l_2$ wide, $l_1$ high, filled up to $h$.]

$$W_e = \tfrac12 C U_g^2$$
$$C = C_1 + C_2 = \varepsilon_0\frac{l_2(l_1-h)}{d} + \varepsilon_0\varepsilon_r\frac{l_2\cdot h}{d}$$
$$F_e = \frac{dW_e}{dh} = \frac{dW_e}{dC}\cdot\frac{dC}{dh} = \tfrac12 U_g^2\left(-\frac{\varepsilon_0}{d}l_2 + \varepsilon_0\varepsilon_r\frac{l_2}{d}\right) = \underline{\underline{\tfrac12 U_g^2\varepsilon_0\frac{l_2}{d}(\varepsilon_r-1)}} =$$
$$= F_g = m\cdot g = \rho\cdot V_d\cdot g = \rho\cdot h\cdot l_2\cdot d\cdot g$$

## p19

### Kapacitivnost ploščnega kondenzatorja

[Figure: two parallel plates of area $A$ at distance $d$, field $\vec E$ from the left to the right plate.]

$$U = \int E\,dl = E\cdot d,\qquad \sigma = \varepsilon_0\cdot E$$
$$E = \frac{\sigma}{\varepsilon_0},\qquad \sigma = \frac{Q}{A}$$
$$C = \frac{Q}{U} = \frac{Q\cdot\varepsilon_0\cdot A}{Q\cdot d}$$

**Okvirjeno:** $$C = \frac{\varepsilon_0\cdot A}{d}$$

# Kondenzatorska vezja

Preproste vezave

- **vzporedna vezava**

[Figure: $C_1$ (charges $+Q_1,-Q_1$) and $C_2$ ($+Q_2,-Q_2$) in parallel under the common voltage $U$, replaced by one capacitor $C$ with voltage $U$.]

$$Q = Q_1 + Q_2$$
$$C\cdot U = C_1\cdot U + C_2\cdot U$$
**Okvirjeno:** $$C = C_1 + C_2$$

- **zaporedna vezava**

[Figure: $C_1$ and $C_2$ in series with voltages $U_1$, $U_2$, each with charges $Q$, $-Q$ ($-Q_1$ and $Q_2$ on the inner, isolated node are circled), replaced by one $C$ with charge $Q$ and voltage $U$.]

$$U = U_1 + U_2$$
$$\frac{Q}{C} = \frac{Q}{C_1} + \frac{Q}{C_2}$$
**Okvirjeno:** $$\frac1C = \frac1{C_1} + \frac1{C_2}$$

## p20

### zgled 1

$C = 10\,\mathrm{nF}$

[Figure: square with both diagonals, centre node B. Corners: top left 30 V, top right A, bottom right -8 V, bottom left ground (0 V). Capacitors $C$ (all equal) on all four sides and on all four half-diagonals from B to the corners. Source $U_g=30$ V between ground and top left (+ on top); a second source between ground (+) and bottom right (-), 8 V.]

[Side figure: node with three capacitors, charges $Q_1,Q_2,Q_3$, enclosed by a surface.]

modificiran I. K. Z. $Q_1+Q_2+Q_3$ [as written, "= 0" missing]

II. K. Z. $\sum_{j=1}^{n} U_j = 0$

$$Q = C\cdot U$$
A: $$C(V_A-30) + C(V_A-V_B) + C(V_A+8\,\mathrm V) = 0$$
B: $$C(V_B-V_A) + C(V_B+8\,\mathrm V) + C(V_B-0) + C(V_B-30\,\mathrm V) = 0$$
$$3V_A - V_B = 22$$
$$-V_A + 4V_B = 22$$
$$\underline{V_A = 10\,\mathrm V},\qquad \underline{V_B = 8\,\mathrm V}$$

### zgled 2

[Figure: three charged capacitors $C$, $2C$, $3C$, each with initial charge $Q_0$ (+ on the left plate), connected in a closed loop: $C$ and $2C$ in series on top (voltages $U_1$, $U_2$ to the right), $3C$ at the bottom between the outer ends. The $U_3$ arrow is drawn at the bottom pointing from right to left.]

$$\oint\vec E\cdot d\vec l = 0 \Rightarrow \sum U = 0$$
$$U_1 + U_2 - U_3 = 0\quad(1.)$$
$$-C_1U_1 + 2CU_2 = -Q_0 + Q_0 = 0\quad(2.)$$
$$-2CU_2 - 3C\cdot U_3 = -Q_0 - Q_0 = -2Q_0$$
$$U_1 = \frac{4}{11}\frac{Q_0}{C},\qquad U_2 = \frac{2}{11}\frac{Q_0}{C},\qquad U_3 = \frac{6}{11}\frac{Q_0}{C}$$

| | | | |
|---|---|---|---|
| stare napetosti | $\frac{Q_0}{C}$ | $\frac{Q_0}{2C}$ | $\frac{Q_0}{3C}$ |
| nove napetosti | $U_1$ | $U_2$ | $U_3$ |
| novi naboji | $CU_1$ | $2CU_2$ | $3CU_3$ |

## p21

### Energijski defekt

[Figure: two capacitors, each $C=3\,\mu$F, connected through a switch that closes. Before: left $Q=10\,\mu$C, right uncharged. After (red): $Q=5\,\mu$C on each.]

**staro stanje**
$$W_{C1} = \frac{C\cdot U^2}{2} = \frac{Q_1^2}{2C} = \frac{100\cdot10^{-6}}{6}$$
$$W_{C1} = \underline{\underline{\tfrac{100}{6}\,\mu\mathrm J}}$$
$$W_{C2} = \underline{\underline{0\,\mathrm J}}$$

**novo stanje**
$$W_{C1}' = \frac{Q_1^2}{2C} = \underline{\underline{\tfrac{25}{6}\,\mu\mathrm J}}$$
$$W_{C2}' = \underline{\underline{\tfrac{25}{6}\,\mu\mathrm J}}$$
$$\sum W_C = \tfrac{100}{6}\,\mu\mathrm J \to \sum W_C' = \tfrac{50}{6}\,\mu\mathrm J$$

**Okvirjeno:** $$\Delta W_C = W_C - W_C'$$ → energijski defekt

## p22

# TOKOVNO POLJE

## Konduktivni tok

### Elektritev/razelektritev sistema

[Figure: charged body with charge $Q$ and potential $V$ above ground, connected to a source $U_g=V$; field lines run from the body to ground, with $\delta Q$, $\vec F_e$, $\vec E$, $\vec J$ and current $I$ along them.]

teče električni tok = posledica "neidealnega izolanta" (→ delno prevodna snov); razelektritev

### Prevodne lastnosti snovi – Ohmov zakon

[Figure: tube of conductive material ("prevoden material") with end potentials $V_1$, $V_2$ and current $I$ from $V_1$ to $V_2$.]

ohm: $I \propto (V_1 - V_2)$, kjer $V_1-V_2 = U_{12} \propto \vec E$; $\propto$ ... sorazmernost (linearna odvisnost)

$$\vec J \propto I \propto U_{12} \propto \vec E$$
$$\rho\cdot\vec v = \vec J \propto \vec E = \frac{\delta\vec F_e}{\delta Q}$$
($\rho$ ... konstanta) gostota toka je sorazmerna električnemu polju
$$\vec v \propto \delta\vec F_e$$
ohmov zakon velja ⇒ upor linearn s hitrostjo gibanja delcev

Empirična ugotovitev:
$$\vec J = \frac{n\cdot e_0\cdot T_t}{m}\cdot\vec E$$ [as written, $e_0$ without a square]

- n ... število prostih nosilcev prevodnika
- $e_0$ ... osnovni naboj
- $\frac{1}{f_t} = T_t$ ... čas med dvema zaporednima trkoma nosilcev $\doteq 10^{-15}$ s
- m ... masa nosilcev

**Okvirjeno:** $$\vec J = \gamma\cdot\vec E$$ ⇒ Ohmov zakon v diferencialni obliki za vsako točko v prostoru.

$\gamma$ ... specifična prevodnost snovi [S/m] (S = A/V)

## p23

$$E = \frac1\gamma\vec J = \rho\vec J$$
$\rho$ ... specifična upornost snovi [Ωm] (Ω = V/A)

| snov | $\gamma$ [S/m] |
|---|---|
| superprevodnik | $\to\infty$ |
| srebro | $61{,}4\cdot10^6$ |
| baker | $56{,}5\cdot10^6$ |
| zlato | $41\cdot10^6$ |
| aluminij | $35{,}4\cdot10^6$ |
| jeklo | $10\cdot10^6$ |
| grafit [C] (ogljik) | $10^4$ |
| morska voda | $4$ |
| zemlja | $10^{-5} - 10^{-2}$ |
| zrak | $10^{-10}$ |
| izolanti | $10^{-13}$ |
| vakum | $0$ |

standardni preseki: 1,5 mm²; 2,5 mm²; 4 mm²; 6 mm²; 10 mm²; 16 mm²; 25 mm²

### Temperaturna odvisnost ρ

[-20 °C, 80 °C]

[Figure: graph of $\rho$ against T [K], [°C]: starts at the origin, steeper rise after 4 K, then linear between -20 °C and 80 °C ("linearno področje"), steep rise near the melting point ("tališče").]

## p24

$$\rho = \rho_{20^\circ C}\,[1 + \alpha\cdot(T - 20^\circ C)]$$
- $\rho_{20^\circ C}$ ... podano v tabelah
- $\alpha$ ... temperaturni koeficient snovi; $\alpha_{Cu} = 0{,}0039/\mathrm K \to 0{,}4\,\%/\mathrm K$

### Joulov zakon

[Figure: a small volume $\delta vol$ with charge density $\rho$ at time $t$ moves by $d\vec l$ under the force $\vec F_e$; second circle shows it at $t+dt$.]

$$\vec w = \frac{d\vec l}{dt}$$
**Okvirjeno:** $$\vec J = \rho\cdot\vec w$$
$$d\vec F_e = dQ\vec E = \rho\cdot\delta vol\cdot\vec E$$
$$dA_e = \vec F_e\cdot d\vec l = \rho\cdot\delta vol\cdot\vec w\cdot dt\cdot\vec E = \vec J\cdot\vec E\cdot\delta vol\cdot dt\qquad (d\vec l = \vec w\cdot dt)$$
$$P = \frac{dA_e}{dt} = \vec J\cdot\vec E\cdot\delta vol$$

volumska gostota, **okvirjeno:** $$p_e = \vec J\cdot\vec E$$

Joulov zakon v diferencialni obliki velja za vsako točko prostora

### Enačbe (časovno stalnega) tokovnega polja

časovno stalnega → enosmerni

$$\oint\vec J\cdot d\vec a = 0 = -\frac{dQ_{not}}{dt}$$ v vezjih ≡ I. K. Z.
$$\oint_{\mathcal L}\vec E\cdot d\vec l = 0 + \dots \Rightarrow \text{II. K. Z.}$$
$$\oint\vec D\cdot d\vec a = Q_{not\ prosti}$$

## p25

zveze med snovmi

$$\vec D = \varepsilon\cdot\vec E\qquad \vec J = \gamma\cdot\vec E\quad(\vec E \to (\vec E + \vec E_g))$$
$$V = \int_T^{T_\infty}\vec E\cdot d\vec l\qquad U_{AB} = \int_A^B\vec E\cdot d\vec l$$
$$E = -\mathrm{grad}(V)$$
$$w_e = \frac{\varepsilon\cdot E^2}{2}\qquad p_e = \vec J\cdot\vec E$$

## Mejni pogoj tokovnega polja

[Figure: boundary between 1. medij ($\varepsilon_1,\gamma_1$, outer side, point $T_+$) and 2. medij ($\varepsilon_2,\gamma_2$, inner side, point $T_-$); normal $\vec e_n$ points into medium 1.]

$$\oint_{\mathcal L}\vec E\cdot d\vec l = 0\ (\text{II. K. Z.}) \to E_t(T_+) = E_t(T_-)$$
$$\oint_A\vec D\cdot d\vec a = Q_{not\ prosti} \to D_n(T_+) - D_n(T_-) = \sigma_{prosti}$$
$$\vec D = \varepsilon\vec E = \frac\varepsilon\gamma\vec J,\qquad E = \frac{\vec J}{\gamma}$$
$$\to \frac{\varepsilon_1}{\gamma_1}J_n(T_+) - \frac{\varepsilon_2}{\gamma_2}J_n(T_-) = \sigma_{prosti}$$

**Okvirjeno:** $$\left(\frac{\varepsilon_1}{\gamma_1} - \frac{\varepsilon_2}{\gamma_2}\right)\cdot J_n = \sigma_{prosti}$$

## p26

$$\oint_A\vec J\cdot d\vec a = -\frac{dQ_{not}}{dt} = 0\quad(\text{I. K. Z.})$$
$$J_n(T_+) - J_n(T_-) = 0$$
**Okvirjeno (mejni pogoj tokovnega polja):** $$J_n(T_+) = J_n(T_-) = J_n$$

[Figure: conductor with three sections in series: Cu ($\gamma_1,\varepsilon_1$), middle section ($\gamma_2,\varepsilon_2$; label looks like "C" [?]), Cu ($\gamma_1,\varepsilon_1$); current $I$, $J_n$ flows to the right. Surface charge gathers on both boundaries: $\sigma\neq0$.]

### Zgled: kondenzator

[Figure: plate capacitor, dielectric $\gamma_1,\varepsilon_1$ between plates of conductivity $\gamma_2$; field $E_1$ from the + plate (left) to the - plate (right), $\sigma_{prosti}$ on the plate.]

$$\left(\frac{\varepsilon_1}{\gamma_1} - 0\right)\cdot J_n = \sigma_{prosti}\qquad(0,\text{ ker } \gamma_2\gg\gamma_1)$$
$$\varepsilon_1\frac{J_n}{\gamma_1} = \sigma_{prosti}$$
**Okvirjeno:** $$\varepsilon_1\cdot E_1 = \sigma_{prosti}$$
**Okvirjeno:** $$\varepsilon_{r1}\cdot\varepsilon_0\cdot E_1 = \sigma_{prosti}$$

### meja dveh medijev

[Figure: horizontal boundary, 1. medij ($\varepsilon_1,\gamma_1$) above, 2. medij ($\varepsilon_2,\gamma_2$) below; $\vec E$ with components $E_n$, $E_t$ makes angle $\alpha_1$ with the normal $\vec e_n$ above and $\alpha_2$ below.]

$$E_t(T_+) = E_t(T_-)$$
$$J_n(T_+) = J_n(T_-)\qquad(\vec J = \gamma\cdot\vec E)$$
$$\gamma_1E_n(T_+) = \gamma_2E_n(T_-)$$
Delimo prvo enačbo s tretjo (v zapiskih znak ":"):
$$\frac{E_t(T_+)}{\gamma_1E_n(T_+)} = \frac{E_t(T_-)}{\gamma_2E_n(T_-)},\qquad \frac{E_t(T_+)}{E_n(T_+)} = \mathrm{tg}\,\alpha_1,\quad \frac{E_t(T_-)}{E_n(T_-)} = \mathrm{tg}\,\alpha_2$$

**Okvirjeno (lomni zakon):** $$\frac{\mathrm{tg}\,\alpha_1}{\mathrm{tg}\,\alpha_2} = \frac{\gamma_1}{\gamma_2}$$

## p27

v elektrostatiki: $D_n(T_+) = D_n(T_-)$! $\sigma_{prosti}$ mora biti 0. **V tokovnem polju to ne velja.**
$$\frac{\mathrm{tg}\,\alpha_1}{\mathrm{tg}\,\alpha_2} = \frac{\varepsilon_1}{\varepsilon_2}$$

### meja: dober prevodnik – dober izolant

1. medij (dober izolant) $\gamma_1 = 10^{-13}$ S/m, PVC

2. medij (dober prevodnik) $\gamma_2 = 10^{7}$ S/m, Cu

[Figure: surface of a wire ("žica") with current $I$ to the right. In the insulator the field is almost normal to the surface ($\alpha_1\to0$), in the conductor $\vec J$ is almost parallel to it ($\alpha_2\to\frac\pi2$), with a small normal component $J_{n1}$; $E_{t1}$, $E_{t2}$ marked at the boundary.]

$$\vec J = \gamma\cdot\vec E$$
$$E_{n1} = 10^6\ \mathrm{V/m}$$
$$E_{t1} = 0{,}1\ \mathrm{V/m}$$
$$J_{n1} = 10^{-7}\ \mathrm{A/m^2}$$
$$J_{t2} = 10^6\ \mathrm{A/m^2}$$

### Idealen prevodnik, idealen izolant

[Figure: $\vec E$ perpendicular to the surface outside, $\vec J$ parallel to the surface inside the conductor.]

[Figure: circuit with source $U_1$, current $I$, a conductor ($\vec J=\gamma\cdot\vec E$, "padec napetosti na vodniku") and a load ("breme").]

$$\int E_t\cdot d\vec l = U_p$$
$$U_1 = U_2 + U_p$$

## p28

## Električna upornost/prevodnost [R/G]

[Figure: conductive channel ("prevodni kanal") in an insulator ("izolant"); current $I_1$ enters through $A_1$ at $T_1$, $I_2$ leaves through $A_2$ at $T_2$, small leakage $I_3$ through the side surface $A_3$; cross-section $A_p$ [?], voltage $U_{12}$, $\vec J$ inside, $\vec E$ outside.]

$$I_3 \ll I_1, I_2$$
$$A = A_1\cup A_2\cup A_3$$ → sklenjena ploskev
$$\oint_A\vec J\cdot d\vec a = 0 = \int_{A_1}\vec J\cdot d\vec a + \int_{A_2}\vec J\cdot d\vec a + \int_{A_3}\vec J\,d\vec a$$
$$0 = -I_1 + I_2 + I_3\qquad(I_3\text{ zanemarljiv})$$
$$I_1 = I_2 = I = \int_{A_1}\vec J\,d\vec a$$
$$U_{12} = \int_{T_1}^{T_2}\vec E\,d\vec l = U\quad\text{... padec napetosti na prevodniku}$$

$\vec J = \gamma\cdot\vec E$ ... ohmov zakon v diferencialni obliki (linearna odvisnost)

$$I = k\cdot U$$ k → G – prevodnost kanala [enota: S] (simens)
$$U = R\cdot I = \frac IG$$ R – upornost kanala [enota: Ω] (ohm); ohmov zakon v integralni obliki

### Upor kot strnjen element

[Figure: resistor $R$ with current $I$ and voltage $U$ in the same direction.]

$$U = R\cdot I$$

Joulov zakon v integralni obliki: $p = \vec J\cdot\vec E \Rightarrow$ **okvirjeno** $P = U\cdot I$ $= \int p\,dvol$

## p29

### U-I karakteristika

[Figure: I [A] against U [V], two straight lines through the origin: steeper $G_2,R_2$, flatter $G_1,R_1$; G grows with the slope. "linearni upor"]

$$G_2 > G_1,\qquad R_2 < R_1$$

### Nelinearni element

ne velja Ohmov zakon

- upor [Figure: resistor symbol with U, I; irregular rising I(U) curve]
- dioda [Figure: diode symbol with U, I; I(U) about zero for negative U, exponential rise for positive U]
- zener dioda [Figure: symbol; I(U) as for a diode, plus a steep breakdown at negative U, labelled "stabilizacija (napetost niha)"]
- tlivka, vakumske diode [Figure: S-shaped I(U) curve with ignition point "vžig"]

### Podobnost električnega in tokovnega polja – dualnost

[Figure: two electrodes with $Q$ and $-Q$, voltage $U$ between them, medium $\varepsilon,\gamma$; equivalent capacitor $C$ and, in parallel, a resistor with leakage current $I_{izg}=I$; fields $\vec J,\vec D,\vec E$ leave the electrodes.]

$$\vec D = \varepsilon\cdot\vec E,\qquad \vec J = \gamma\cdot\vec E$$
$$Q = C\cdot U$$
$$I = G\cdot U$$
$$I = G\cdot U = \frac\gamma\varepsilon\cdot Q = \frac\gamma\varepsilon\cdot C\cdot U$$
$$I = I_{izg} = \oint_A\vec J\cdot d\vec a = \gamma\oint_A\vec E\cdot d\vec a = \frac\gamma\varepsilon\underbrace{\oint\vec D\cdot d\vec a}_{Q_{not\ prosti}=Q} = \frac{\gamma\cdot Q}{\varepsilon}$$

## p30

**Okvirjeno (dualnost):** $$\frac GC = \frac\gamma\varepsilon$$

**Dvovod**

[Figure: two parallel wires of radius $r$, axis distance $d$ (arrow not labelled), with $C$ and $G$ between them.]

$$C_{dvovoda} = \pi\cdot\varepsilon\cdot l\left(\ln\frac{d+\sqrt{\dots}}{2r}\right)$$
$$G_{dvovod} = \pi\cdot\gamma\cdot l\left(\ln\frac{d+\sqrt{\dots}}{2r}\right)$$
[As written: the square root is left as dots, and no exponent $-1$ is visible on the brackets.]

**Koaksialni**

[Figure: coaxial cable, inner radius $r_1$, outer radius $r_2$, with $C$ and $G$ between the conductors.]

$$C = \frac{2\pi\varepsilon_0l}{\ln\frac{r_2}{r_1}}\qquad G = \frac{2\pi\gamma l}{\ln\frac{r_2}{r_1}}$$

### Ozemljitvena oziroma ponikalna upornost

[Figure left: lightning strikes a building (small label in a box: [?]), conductor leads into the ground to a strip 25×4 mm.]

[Figure right: wire from the air ("izolant – zrak") to a round electrode "ozemljilo (prevodnik)" under the surface; the soil is "zemlja: (slab–dober) prevodnik".]

$$\gamma_{oz} = 10^{10}\ \mathrm{S/m}$$
$$\gamma_{zemlje} = 10^{-2}\ \mathrm{S/m}$$
$$\gamma_{zraka} = 10^{-7}\ \mathrm{S/m}$$ [as written; the table on p23 gives $10^{-10}$]

## p31

### zgled: Ponikalna upornost polkrožnega ozemljila

**a.) Prvi pristop: integracija tokovnega polja**

[Figure: hemispherical electrode ("ozemljilo") of radius $r_0$ at the surface between air ("zrak") and soil ("zemlja", $\gamma_{zemlje}$); current $I$ enters from above, $\vec J$ spreads radially through the hemisphere $A$ of radius $r$; $d\vec l = \vec e_r\cdot dr$; potential $V(T_0)$ on the electrode, $V(\infty)=0$.]

$$R_{oz} = ?$$
$$J = \frac IA = \frac{I}{2\pi r}\qquad\left(A = \frac{4\pi r^2}{2}\right)$$ [as written; $r^2$ in the next line]
$$E = \frac{J}{\gamma_{zemlje}} = \frac{I}{2\pi\gamma_{zemlje}r^2}$$
$$V(T_0) = \int_{T_0}^{T_\infty}\vec E\cdot d\vec l = \int_{r_0}^\infty\frac{I}{2\pi\gamma_zr^2}\,dr$$
$$V(T_0) = \frac{I}{2\pi\gamma_z}\int_{r_0}^\infty\frac{dr}{r^2} = -\frac{I}{2\pi\gamma_zr}\Big|_{r_0}^\infty\qquad\left(\int\frac{dr}{r^2} = \frac{r^{-1}}{-1}\right)$$
$$V(T_0) = -\underbrace{\frac{I}{2\pi\gamma_z(\infty)}}_{0} + \frac{I}{2\pi\gamma_zr_0}$$
$$V(T_0) = \frac{I}{2\pi\gamma_zr_0}$$
$$R_{oz} = \frac UI = \frac{V(T_0)-0}{I} = \frac{I}{2\pi\gamma_zr_0I} = \frac{1}{2\pi\gamma_zr_0}$$

Okvirček ob strani:
- $\gamma_z = 10^{-7}$ [as written; $16\,\Omega$ corresponds to $10^{-2}$ S/m]
- $r_0 = 1$ m
- $R_{oz} = 16\,\Omega$
- $U_{[?]} = \int_{1m}^{2m}\dots = I$, $I$ ← 10 kA

## p32

**b.) uporaba dualnosti**

[Figure: sphere of radius $r_0$ with charge $Q$ and surface potential $V(r_0)$.]

$$\frac GC = \frac\gamma\varepsilon$$
$$V = \frac{Q}{4\pi\varepsilon_0r_0}$$
$$C = \frac QU = \frac{Q}{V(r_0)-0} = \frac QV$$
$$C = \frac{Q\,4\pi\varepsilon_0r_0}{Q}$$
$$C = 4\pi\varepsilon r_0$$
$$\downarrow$$
$$G = 4\pi\gamma r_0$$
$$G_{pol} = 2\pi\gamma r_0 \to R_{oz} = \frac{1}{G_{pol}} = \frac{1}{2\pi\gamma r_{oz}}$$ [last index as written; $r_0$ is meant]

**zgled: dualnost**

[Figure: two-wire line ("dvovod"), two wires of radius $r_0$ at axis distance $d$, length $l$, in a medium with conductivity $\gamma$.]

$C_{dvovod} =$ [left blank in the notes]

$G =$ [left blank in the notes]

## p33

# ENOSMERNA ELEKTRIČNA VEZJA

## Elementi enosmernih električnih vezjih

- **pasivni** – porabljajo energijo
  - linearni R
  - nelinearni
- **reaktivni** – časovno spremenljivi elementi [symbols: variable capacitor, coil]
- **aktivni** – dajejo energijo (viri) [symbols: sources U, I, voltage source $U_0$, current source $I_0$]

### Nelinearni elementi (linearizacija)

[Figure: rising curved I(U) with operating point ("delovna točka") at $U_{DT}$, $I_{DT}$; the chord from the origin to this point is $R_{STAT}$.]

$$R_{STAT} = \frac{U_{DT}}{I_{DT}}\qquad R_{DIN} = \frac{du}{di}$$

### Pasivni element – linearni upor R – breme

[Figure: resistor $R$ with current $I$ and voltage $U$ in the same direction; I(U) is a straight line through the origin.]

$$R = \frac UI$$
moč na uporu: $$P = U\cdot I$$

## p34

### Aktivni element – vir – generator

[Figure: generator as two plates, + on top and - at the bottom; field $E$ points down, generator force $F_g$ up, $\vec E_g = \frac{\vec F_g}{Q}$; internal resistance $R_g$, current $I$ leaves at the + plate, voltage $U$ from + to -.]

$$U + R_g\cdot I - U_g$$ [as written, "= 0" missing]
- $U_g$ ... notranja napetost vira – posledica generatorskih sil
- $R_g$ ... notranja upornost generatorja

**a.) napetostni generator – notranja upornost generatorja**

**Okvirjeno:** $$U = U_g - R_g\cdot I$$

[Figure: source $U_g=U_0$ in series with $R_g=R_0$, current $I$, terminal voltage $U$, load drawn dashed. Graph I(U) for the real source ("realni vir"): straight line from $I_k=\frac{U_g}{R_g}$ ("kratkostičn tok") on the I axis to $U_g=U_0$ ("napetost odprtih sponk") on the U axis.]

Idealen vir: $U = U_g$, $R_g = 0$ [Figure: I(U) is a vertical line at $U_g$.]

**b.) tokovni (vir) generator**

$$R_g\cdot I = U_g - U\ /:R_g$$
$$I = \frac{U_g}{R_g} - \frac{U}{R_g}$$
**Okvirjeno:** $$I = I_{KRATKOSTIČNI} - \frac{U}{R_g} = I_k - G_g\cdot U$$

[Figure: current source $I_k$ in parallel with $R_g$, output current $I$, voltage $U$, load $R$ drawn dashed. Graph I(U): straight line from $I_k$ to $U_g$.]

## p35

### Preprost tokokrog

[Figure: source $U_g$ (+ on top) in series with $R_g$, feeding load $R_b$; $U$ is the terminal voltage, arrow down. Left of the terminals: "vir (realni nap)", right: "breme".]

$$\left.\begin{aligned} U &= U_g - R_g\cdot I \quad\text{(vir)}\\ U &= R_b\cdot I \quad\text{(breme)}\end{aligned}\right\}\quad I=\dots,\; U=\dots$$

[Graph: I (vertical) against U (horizontal). The falling line "vir" and the rising line "breme" through the origin cross at D.T. (delovna točka) with coordinates U, I. The shaded rectangle under D.T. is the power.]

$$\boxed{P = U\cdot I}$$

### Zakoni el. vezij

**I. Kirchhoffov zakon** iz kontinuitetne enačbe

$$\oint_A \vec J\cdot d\vec a = -\frac{dQ}{dt}$$

odtekajoči so pozitivni

[Figure left: body with charge Q inside a dashed closed surface, current i leaves through a wire, $\vec J$ and $d\vec a$ point outwards. Figure right: node with Q = 0 and four wires, currents $i_1, i_2, i_3, i_4$ all flowing out.]

$$\boxed{\sum_{k=1}^{n} I_k = 0}$$

vsota vseh odtekajočih tokov

**II. Kirchhoffov zakon** iz ne-vrtinčnosti

$$\oint_{\mathcal L} \vec E\cdot d\vec l = 0 + \dots(\text{indukcija}) \;\to\; \boxed{\sum_{k=1}^{n} U_k = 0}$$

vsota vseh napetosti v zanki je 0

$$\int_{T_1}^{T_2}\vec E\cdot d\vec l = U_{12}$$

## p36

**Zgled:**

**a)** [Figure: node with four branches; $I_1$, $I_3$ and $I_4$ point into the node, $I_2$ points out. Next to branch 4 an outward arrow is marked +6A.]

$I_1 = 3\,A$, $I_2 = 1\,A$, $I_3 = 4\,A$, $I_4 = ?$

$$-I_1 + I_2 - I_3 - I_4 = 0$$
$$-I_1 + I_2 - I_3 = I_4$$
$$-3 + 1 - 4 = I_4$$
$$\underline{\underline{I_4 = -6\,A}}$$

**b)** [Figure: one loop with a voltage source (+ on top) and three resistors in series; points $T_1$ and $T_2$ are at the ends of the top resistor.]

$U_g = 110\,V$, $R_1 = 30\,\Omega$, $R_2 = 50\,\Omega$, $R_3 = 30\,\Omega$, $I = ?$

$$R_n = R_1+R_2+R_3 = 30+50+30 = 110\,\Omega$$
$$I = \frac{U}{R_n} = \frac{110\,V}{110\,\Omega} = \underline{\underline{1\,A}}$$

### Preproste vezave elementov

**1. zaporedna vezava elementov (uporov)** $\quad R = R_1+R_2+\dots$

[Figure: $R_1, R_2, R_3, \dots$ in series with voltages $U_1, U_2, U_3$ and common current I, equivalent to one resistor $R_n$ with voltage U and current I.]

$$\sum U = 0 \to U = U_1+U_2+U_3+\dots \qquad (U_1 = R_1 I,\; U_2 = R_2 I,\; U_3 = R_3 I)$$
$$U = I(R_1+R_2+R_3+\dots)\quad /:I$$
$$R_n = \frac{U}{I} = \sum_{k=1}^{n} R_k$$

**1b) zaporedna vezava virov**

[Figure: series chain $U_1, R_{n1}, U_2, R_{n2}, U_3, R_{n3}$, redrawn as three sources in series followed by three resistors in series.]

$$U = U_1+U_2+U_3 \qquad R_n = R_{n1}+R_{n2}+R_{n3}$$

## p37

**1c.) Razširitev merilnega območja V-metra**

[Figure: voltmeter V (range 0...1V, internal resistance $R_V$) in parallel with $R_{merjeni}$; the voltage to be measured is 0...100V.]

$R_V$ → velika upornost (MΩ, GΩ), 1 MΩ

$$I = \frac{1\,V}{1\,M\Omega}$$

[Figure: $R_V$ (0...1V across it) in series with $R_p$; 0...100V across both.]

$$R_p = \frac{100V-1V}{I}$$
$$R_p = \frac{99\cdot 10^6}{1} = \underline{\underline{99\,M\Omega}}$$

**1d.) napetostni delilnik**

[Figure: $R_1$ and $R_2$ in series across U, with voltages $U_1$ and $U_2$; $R = R_1+R_2$.]

$$\frac{U_1}{U_2} = \frac{R_1\cdot I}{R_2\cdot I} = \frac{R_1}{R_2}$$

napetost se razdeli sorazmerno z upornostjo

$$\frac{U_2}{U} = \frac{R_2\cdot I}{R\cdot I} = \frac{R_2}{R_1+R_2}$$

**2. Vzporedna vezava uporov**

[Figure: $G_1, G_2, G_3$ in parallel, currents $I_1, I_2, I_3$, total current I, common voltage U.]

$$I = I_1+I_2+I_3 \qquad (I_1 = G_1U,\; I_2 = G_2U,\; I_3 = G_3U)$$
$$I = (G_1+G_2+G_3)\cdot U$$
$$G_n = \frac{I}{U} = (G_1+G_2+G_3)$$
$$\frac{1}{R_n} = \frac1{R_1}+\frac1{R_2}+\frac1{R_3}$$

[Figure: $R_1$ and $R_2$ in parallel.]

$$R_n = \frac{R_1\cdot R_2}{R_1+R_2}$$

Trije upori:

$$R_n = \frac{R_1\cdot R_2\cdot R_3}{R_2R_3+R_3R_1+R_1R_2}$$

## p38

**2b.) Vzporedna vezava virov**

[Figure left: current sources $I_1, I_2, I_3$ (arrows up), each with its own conductance $G_1, G_2, G_3$, all in parallel between two terminals. Figure right: voltage source $U_g$ in series with $R_n$ is equivalent to a current source $I_k = \frac{U_g}{R_n}$ in parallel with $R_n$; the I-U line runs from $I_k$ on the I axis to $U_g$ on the U axis, slope marked $R_n$.]

$$I = I_1+I_2+I_3+\dots$$
$$G_n = G_{n1}+G_{n2}+G_{n3}+\dots$$
$$\frac1{R_n} = \frac1{R_1}+\frac1{R_2}+\frac1{R_3}+\dots$$

**2c) Razširitev merilnega območja A-metra.**

[Figure: ammeter A in the line with current I.]

0...10A; $R_A = 0{,}2\,\Omega$

$R_A$ → zelo majhna upornost (1Ω...1mΩ)

želimo 0...50A

[Figure: ammeter A in series with $R_{merjeni}$. Below: $R_A = 0{,}2\,\Omega$ carrying 10A (2V across it) in parallel with a shunt carrying 40A.]

$$\frac{2V}{40A} = 0{,}05 = R_s$$

**2d.) Tokovni delilnik**

[Figure: current source I feeding $R_1$ and $R_2$ in parallel, currents $I_1$ and $I_2$ down, common voltage U.]

$$\frac{I_1}{I_2} = \frac{U}{R_1\frac{U}{R_2}} = \frac{R_2}{R_1}$$

razmerje toka je obratno-sorazmerno upornosti

$$\frac{I_2}{I} = \frac{U}{R_2\frac{U}{R}} = \frac{R_1\cdot R_2}{R_2(R_1+R_2)} = \frac{R_1}{R_1+R_2}$$

$$I = \frac{R_1\cdot R_2}{R_1+R_2}$$

[Transcriber's note: the last line is written with I in the scan; the expression is the equivalent resistance R.]

## p39

**3. Sestavljene vezave**

[Figure 1: $R_1, R_2, R_3$ in series. Figure 2: $R_1, R_2, R_3$ in parallel.]

[Figure 3, marked 3x: $R_1$ in series with ($R_2 \parallel R_3$), reduced to $R_1$ in series with $R_{23}$.]

$$R_{23} = \frac{R_2\cdot R_3}{R_2+R_3} \qquad R_n = R_1+\frac{R_2\cdot R_3}{R_2+R_3}$$

[Figure 4, marked 3x: ($R_2$ in series with $R_3$) in parallel with $R_1$, reduced to $R_{23} \parallel R_1$.]

$$R_{23} = R_2+R_3 \qquad R_n = \frac{R_1\cdot(R_2+R_3)}{R_1+R_2+R_3}$$

**8 možnih vezav**

**Zgled:**

50Ω/25W

želimo 50Ω/100W

[Figure: two parallel branches, each with two 50/25 resistors (50Ω, 25W) in series; together equal to one resistor 50/100W.]

## p40

**3a) Mostično vezje**

[Figure: bridge. Upper branch $R_1$ then $R_2$ with midpoint $V_{12}$; lower branch $R_3$ then $R_4$ with midpoint $V_{34}$; $R_5$ joins the two midpoints.]

Ravnotežje (ravnovesje) mostiča:

$$\boxed{\frac{R_1}{R_2} = \frac{R_3}{R_4}}$$

$V_{12} = V_{34}$

$U_5 = 0 \to I_5 = 0$

[Figure: two equivalent drawings of the balanced bridge, one with the midpoints shorted and one with $R_5$ left out.]

**3b) Pretvorba zvezda trikot**

[Figure: triangle with nodes 1, 2, 3 and resistors $R_{12}, R_{23}, R_{31}$ replaced by a star with $R_1, R_2, R_3$ from nodes 1, 2, 3 to the common centre; (trikot) Δ ⇄ λ (zvezda).]

Δ → λ:

$$R_1 = \frac{R_{12}\cdot R_{31}}{R_{12}+R_{23}+R_{31}}$$
$$R_2 = \frac{R_{12}\cdot R_{23}}{R_{12}+R_{23}+R_{31}}$$
$$R_3 = \frac{R_{23}\cdot R_{31}}{R_{12}+R_{23}+R_{31}}$$

λ → Δ:

$$R_{12} = \frac{R_1R_2+R_2R_3+R_1R_3}{R_3}$$
$$R_{23} = \frac{R_1R_3+R_{23}+R_1R_2}{R_1}$$
$$R_{31} = \frac{R_1R_2+R_2R_3+R_1R_3}{R_2}$$

[Transcriber's note: in $R_{23}$ the scan has "$R_{23}$" in the numerator; by the pattern of the other two it should be $R_2R_3$.]

## p41

### Metode za reševanje električnih vezij

OSNOVNI POJMI:

- **električno vezje:** je skupek dvopolnih elementov, ki se spajajo v spojiščih oziroma vozliščih
- **veja:** lahko vsebuje aktiven ali pasiven dvopolni element

[Figure: three branch types. Napetostni vir: $U_g$ (+ on the left) with optional series $R_g$, $U = U_g+R_g\cdot I$. Tokovni vir: $I_g$ (arrow left) with optional parallel $G_g$, $I = I_g+G_g\cdot U$. Resistor R.]

- **graf:** vezju lahko priredimo graf vezja, ki s črtami ponazarja povezave med spojišči

[Figure, the example circuit used on the following pages: nodes A ($V_A$, left), B ($V_B$, right), C ($V_C$, bottom, grounded). Branch 4 (top, B to A): $R_4$ in series with source $U_0$ (+ towards $R_4$/B, - towards A), current $I_4$ from B to A. Branch 3 (B to A): $R_3$, current $I_3$ from B to A. Branch 2 (C to A): $R_2$, current $I_2$ from C to A. Branch 1 (B to C): $R_1$ in parallel with current source $I_0$ (arrow from C towards B), branch current $I_1$ from B to C, current through $R_1$ is $U_1/R_1$. Voltages $U_1$ to $U_4$ point the same way as the currents. Clockwise loops: $L_1$ (branches 4 and 3) and $L_2$ (branches 3, 1, 2).]

$R_1 = 10\,\Omega$, $R_2 = 20\,\Omega$, $R_3 = R_4 = 40\,\Omega$, $U_0 = 40\,V$, $I_0 = 10\,A$

$$\frac{U_1}{R_1}-I_0-I_1 = 0$$

graf vezja

[Figure: graph with nodes A, B, C; two edges A-B, one edge A-C, one edge B-C.]

**drevo vezja:** je podmnožica grafa vezja, ki poveže vsa spojišča tako, da pri tem ni nobene zaključene zanke

[Figure: three example trees of this graph; the left-out edges are dashed and marked "vezi".]

## p42

Vezje ima: → 4 veje → 3 spojišča

**Enačbe vej:**

| | $U = f(I)$ | $I = f(U)$ |
|---|---|---|
| 1. | $U_1 = R_1I+R_1\cdot I_0$ | $I_1 = G_1U_1-I_0$ |
| 2. | $U_2 = R_2\cdot I_2$ | $I_2 = G_2U_2$ |
| 3. | $U_3 = R_3\cdot I_3$ | $I_3 = G_3\cdot U_3$ |
| 4. | $U_4 = U_0+R_4I_4$ | $I_4 = G_4U_4-G_4U_0$ |

Sistem teh enačb: **SØ**

[Transcriber's note: in row 1 the scan has I without an index; it means $I_1$.]

**Metode:**

- neposredna Kirchhoffova metoda
- metoda zančnih tokov
- metoda spojiščnih potencialov

### Neposredna Kirchhoffova metoda

I. K.Z. $\quad\sum I = 0$

- A: $-I_2-I_3-I_4 = 0$
- B: $I_1+I_3+I_4 = 0$
- C: ~~$-I_1+I_2 = 0$~~ $\;0 = 0$ (jo odstranimo, ni koristna; ponavadi tisto, ki je ozemljena)

A in B: **S1**, dve neodvisni enačbi

II. K.Z. $\quad\sum U = 0$

$$\left.\begin{aligned}U_3-U_4 &= 0\\ U_1+U_2-U_3 &= 0\end{aligned}\right\}\;\textbf{S2}$$

## p43

SØ → S2 + S1

$$0\cdot I_1+I_2+I_3+I_4 = 0$$
$$I_1+0I_2+I_3+I_4 = 0$$
$$0I_1+0\cdot I_2+R_3I_3-R_4I_4 = +U_0$$
$$R_1I_1+R_2I_2-R_3I_3+0\cdot I_4 = -R_1I_0$$

$$\underbrace{\begin{bmatrix}0&1&1&1\\1&0&1&1\\0&0&40&-40\\10&20&-40&0\end{bmatrix}}_{\text{matrika koeficientov}}\cdot\underbrace{\begin{bmatrix}I_1\\I_2\\I_3\\I_4\end{bmatrix}}_{\text{stolpični vektor neznank}} = \underbrace{\begin{bmatrix}0\\0\\U_0=40\\-R_1I_0=-100\end{bmatrix}}_{\text{stolpični vektor rezultatov}}$$

→ $I_1 = I_2 = -1{,}6\,A$, $I_3 = 1{,}3\,A$, $I_4 = 0{,}3\,A$

SØ → S1 + S2

$$G_2U_2+G_3U_3+G_4U_4-G_4U_0 = 0$$
$$G_1U_1-I_0+G_3U_3+G_4U_4-G_4U_0 = 0$$
$$U_3-U_4 = 0$$
$$U_1+U_2-U_3 = 0$$

### Metoda zančnih tokov

$J_1, J_2$ → zančni toki

$$\left.\begin{aligned}I_1 &= J_2 = -1{,}6\\ I_2 &= J_2 = -1{,}6\\ I_3 &= +J_1-J_2 = 1{,}3\\ I_4 &= -J_1 = 0{,}3\,A\end{aligned}\right\}\;\textbf{S6}\text{ (pomožne enačbe)}$$

## p44

S6 → S1 (dobimo neuporabne enačbe)

SØ → S2 + S6

$$R_1I_0+R_1J_2+R_2J_2-R_3(J_1-J_2) = 0$$
$$R_3(J_1-J_2)-(-R_4J_1)-U_0 = 0$$

→

$$(R_3+R_4)J_1-R_3J_2 = 0$$
$$-R_3J_1+(R_1+R_2+R_3)J_2 = -R_1I_0$$

[Transcriber's note: the first of these two has 0 on the right in the scan; the line above and the numbers below give $U_0$.]

$$\begin{aligned}8J_1-4J_2 &= 4\\ -4J_1+7J_2 &= -10\end{aligned}\qquad\begin{aligned}8J_1-4J_2 &= 4\\ -8J_1+14J_2 &= -20\end{aligned}$$
$$10J_2 = -16$$
$$\underline{\underline{J_2 = -1{,}6}}$$

### Metoda spojiščnih potencialov

$$\left.\begin{aligned}U_1 &= V_B-V_C = V_B = 84\,V \quad (V_C = 0)\\ U_2 &= -V_A = -32\,V\\ U_3 &= V_B-V_A = 52\,V\\ U_4 &= V_B-V_A = 52\,V\end{aligned}\right\}\;\textbf{S9}$$

SØ → S1

- S1: enačbe 1. K.Z., tokovi v spojiščih
- SØ: tok zamenjamo z napetostmi
- S9: napetosti zamenjamo s potenciali(oma) → 2 neznanki $V_A$ in $V_B$

[Figure: arrows connect the steps: S9 into the voltages, the voltages into the currents of SØ, those into the node equations S1.]

## p45

$$-\left(-G_2V_A+G_3(V_B-V_A)+G_4(V_B-V_A)-G_4U_0\right) = 0$$
$$G_1V_B-I_0+G_3(V_B-V_A)+G_4(V_B-V_A)-G_4U_0 = 0$$

$$\begin{bmatrix}G_2+G_3+G_4&-G_3-G_4\\-G_3-G_4&G_2+G_3+G_4\end{bmatrix}\begin{bmatrix}V_A\\V_B\end{bmatrix} = \begin{bmatrix}-G_4U_0\\I_0+G_4U_0\end{bmatrix}$$

[Transcriber's note: the bottom right entry above is a slip in the scan; the next matrix has the right one, with $G_1$.]

$$\begin{bmatrix}G_2+G_3+G_4&-G_3-G_4\\-G_3-G_4&G_1+G_3+G_4\end{bmatrix}\begin{bmatrix}V_A\\V_B\end{bmatrix} = \begin{bmatrix}-U_0G_4\\I_0+U_0G_4\end{bmatrix}$$

$$\begin{bmatrix}2&-1\\-1&3\end{bmatrix}\begin{bmatrix}V_A\\V_B\end{bmatrix} = \begin{bmatrix}-20\\220\end{bmatrix}$$

$V_A = 32\,V$

$V_B = 84\,V$

### Analiza vezij z idealnimi elementi

[Figure: symbols of an ideal voltage source and an ideal current source.]

**zgled: idealni napetostni vir** → uporabimo metodo zančnih tokov

[Figure: the circuit from p41 without $R_4$. Top branch: ideal source $U_0$ (- left, + right), $I_4$ to the left. Middle: $R_3$, $I_3$ to the left. Left side: $R_2 = 20\,\Omega$, $I_2$ up to the left. Right side: $R_1 = 10\,\Omega$ in series with source $I_0R_1 = 100\,V$ (+ towards $R_1$), $I_1$ down. Clockwise loop currents $J_1$ (top) and $J_2$ (bottom).]

$$\begin{bmatrix}40&-40\\-70&70\end{bmatrix}\begin{bmatrix}J_1\\J_2\end{bmatrix} = \begin{bmatrix}40\\-100\end{bmatrix}$$

[Transcriber's note: the scan has -70 in the second row; the results below need -40 ($-R_3$).]

$J_1 = -1\,A$

$J_2 = -2\,A$ → $I_1 = I_2 = -2\,A$

$I_3 = J_1-J_2 = 1\,A$

$I_4 = -J_1 = 1\,A$

## p46

[Figure: the circuit with ideal source $U_0$, $R_3$, $R_2$ and $R_1 \parallel I_0$ equals the sum of two circuits. First: $U_0$ (- left, + right) with $R_3$ only, currents $I_4'$ and $I_3'$ both to the left. Second: $U_0$ with $R_2$, $R_1$ and source $I_0R_1$ (+ towards $R_1$) in one loop, currents $I_4''$ (left), $I_1''$ (down), $I_2''$ (towards $R_2$, up left).]

$$I_3' = -I_4' = \frac{U_0}{R_3}$$
$$I_1'' = I_2'' = -I_4'' = \frac{U_0-I_0R_1}{R_1+R_2}$$

$I_1 = I_1'+I_1''$

$I_2 = I_2'+I_2''$

$I_3 = I_3'+I_3''$

$I_4 = I_4'+I_4''$

**zgled: idealen tokovni vir** → metoda spojiščnih potencialov

[Figure: the circuit with voltage source and series resistor on top, resistor in the middle, resistor on the left side and an ideal current source (arrow up right) on the right side.]

> - Vezje, ki ima realne tokovne vire in idealne napetostne vire priporočam metodo zančnih tokov.
> - Vezje, ki ima realne napetostne vire in idealne tokovne vire priporočam metodo spojiščnih potencialov

### Stavki (teoremi, izreki) o enosmernih el. vezjih

**1. Stavek superpozicije**

Enosmerno linearno vezje, ki ima dva ali več virov: vejske toke, napetosti, zančne toke ali spojiščne potenciale lahko izračunamo s superpozicijo prispevkov vsakega izmed virov posebej pri čemer so ostali viri deaktivirani.

## p47

**Deaktivacija** vseh virov razen enega

[Figure: a current source is replaced by an open switch (open circuit), a voltage source by a closed link (short circuit). Two versions of the circuit from p41: "aktiven samo tokovni vir" ($U_0$ shorted, loop currents $J_1', J_2'$) and "aktiven samo napetostni vir" ($I_0$ open, loop currents $J_1'', J_2''$).]

$$J_1 = J_1'+J_1'' = -0{,}3\,A$$
$$J_2 = J_2'+J_2'' = -1{,}6\,A$$

Samo tokovni vir:

$$80J_1'+40J_2' = 0$$
$$-40J_1'+70J_2' = -100$$
$$J_1' = -1\,A \qquad J_2' = -2\,A$$

[Transcriber's note: the scan has +40 in the first equation; the results need $-40J_2'$.]

Samo napetostni vir:

$$80J_1''-40J_2'' = 40$$
$$-40J_1''+70J_2'' = 0$$
$$J_1'' = 0{,}7\,A \qquad J_2'' = 0{,}4\,A$$

**2. Stavek o nadomestitvi**

Če v vezju v določeni veji poznamo napetosti $U_i$ in tok vej $I_i$ se razmere v vezju ne bodo spremenile, če vejo nadomestimo s tokovnim generatorjem $I_i$ ali napetostnim generatorjem $U_i$.

[Figure: a resistor branch with $U_i$ and $I_i$ ≡ current source $I_i$ with voltage $U_i$ ≡ voltage source $U_i$ (+ on the left) with current $I_i$.]

## p48

**3. Tellegenov stavek - močnostna bilanca enosmernega vezja**

Če v enosmernem vezju označimo vejske toke $I_i$ in vejske napetosti $U_i$ istosmiselno potem velja, da je vsota vseh moči enaka nič.

[Figure left, "bremensko označevanje": resistor with $I_i$ and $U_i$ both pointing down, $P_b = U_b\cdot I_b > 0$. Figure right, "generatorsko označevanje": voltage source (+ on top) with $U_i$ down; the current arrow is turned to point down, "da dosežemo istosmiselnost označevanja", $P_g = U_gI_g < 0$.]

$$\boxed{\sum_{i=1}^{n}U_iI_i = 0}\quad\text{Tellegenov teorem}$$

$$\sum_{i=1}^{n}\left(V_j^{(i)}-V_k^{(i)}\right)I_i = V_k\underbrace{\sum I_i}_{=0}+V_j\underbrace{\sum I_i}_{=0}+\dots = 0$$

prva vsota: ki se stekajo v vejo k; druga vsota: ki se stekajo v vejo j

**Zgled:**

$I_1 = -1{,}6\,A = I_2$, $I_2 = 1{,}3\,A$, $I_4 = 0{,}3\,A$

$U_1 = 84\,V$, $U_2 = -32\,V$, $U_3 = 54\,V$, $U_4 = 54\,V$

[Transcriber's note: the second "$I_2$" means $I_3 = 1{,}3\,A$. The scan has 54 V for $U_3$ and $U_4$; p44 and the powers below give 52 V.]

$$\sum U_iI_i = -134{,}4+51{,}2+67{,}6+15{,}6\,W = 0\quad\text{moči vej}$$

moči na uporih

$$P_{R1} = G_1U_1^2 = 705{,}6\,W$$
$$P_{R2} = I_2^2\cdot R_2 = 51{,}2\,W$$
$$P_{R3} = I_3^2\cdot R_3 = 67{,}6\,W$$
$$P_{R4} = I_4^2\cdot R_4 = 3{,}6\,W$$

moči generatorjev (niso označeni istosmiselno)

$P_{g4} = -12\,W$ → breme

$P_{g1} = 840\,W$ → napaja celo vezje

## p49

**4. Stavek Thevenina in Nortona**

Vsako aktivno linearno dvopolno vezje je mogoče ekvivalentno nadomestiti z realnim napetostnim virom ali realnim tokovnim virom, kjer pomenijo:

- $U_T$ (Theveninova napetost) - napetost odprtih sponk vezja med 1 in 2.
- $\frac{U_T}{R_T} = I_N$ (Nortonov tok) - kratkostični tok vezja med 1 in 2
- $R_{TH}/G_N$ = notranja upornost/prevodnost vezja med 1 in 2 (pri deaktiviranih virih)

[Figure: "aktivno (imamo vir) linearno (linearni upor) dvopolno vezje" with terminals 1 and 2 ≡ Theveninovo nadomestno vezje (napetostni generator): source $U_T = U_0$ in series with $R_0 = R_{TH}$; Nortonovo nadomestno vezje (tokovni generator): source $I_N$ (arrow up) in parallel with $G_0 = G_N$.]

[Figure, example: the circuit from p41 with $R_2$ removed, terminals A and C (C at 0V). Between A and B: 40V source (- at A, + towards B) in series with 40Ω, in parallel with 40Ω (- at A, + at B, marked 80V). Between B and C: 10Ω in parallel with a 10A source (arrow towards B). B is at 100V (10A·10Ω), A is at 80V. In blue: the voltage source shorted and the current source opened, for the internal resistance.]

[Figure: Theveninovo nadomestno vezje: 80V source (+ on top) in series with 30Ω.]

[Transcriber's note: the 80V over the 40Ω resistor doesn't fit A = 80V and B = 100V, which give 20V.]

## p50

**5. Stavek maksimalne moči**

Če na neko linearno dvopolno vezje priključimo upor, potem bo moč na njem največja, če bo njegova upornost enaka notranji upornosti vezja.

[Figure: "el. linearno dvopolno vezje" with variable load $R_b$ → source $U_T$ in series with $R_0$ and load $R_b$; $I_b = I$, $U_b = U_T-R_0I$.]

$$P_b = U_b\cdot I_b = (U_T-R_0I)\cdot I$$
$$\frac{dP_b}{dI} = -R_0I+(U_T-R_0I) = U_T-2R_0I = 0 \to \max$$
$$I = \frac{U_T}{2R_0}$$

iz vezja $I = \frac{U_T}{R_0+R_b}$

$\boxed{R_b = R_0}$ → za maksimalno moč za prilagojeno breme

$$P_b = \frac{U_b^2}{R_b} = \frac{(U_{TH}/2)^2}{[?]} = \frac{U_T^2}{4R_0}$$

[Transcriber's note: the middle denominator is whited out in the scan; the result needs $R_0$.]

## p51

**6. Stavek recipročnosti**

[Figure: "pasivno linearno dvovhodno vezje", left port with $U_1$ and $I_1$ (into the box), right port with $U_2$ and $I_2$ (into the box).]

Če med levima sponkama priključimo $U_1$, bo skozi kratek stik na desni strani tekel tok $I_2'$. Če med desni sponki priključimo $U_2''$ bo na levi strani tekel tok $I_1''$. Med temi količinami velja zveza

$$\boxed{\frac{U_1'}{I_2'} = \frac{U_2''}{I_1''}}$$

kratkostični tok

$U_1' \to I_2'$

$U_2'' \to I_1''$

