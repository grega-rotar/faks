<!-- transcribed from the paper -->
# 2026_02_09, 9. 2. 2026
## no. 1 · AC circuits
Izračunajte srednjo in efektivno vrednost žagaste napetosti.

[Slika: graf $u/\mathrm{V}$ v odvisnosti od $t/\mathrm{ms}$; trikotna napetost med $0$ in $30\ \mathrm{V}$. Ničle so pri $t = 0, 1, 2, 3\ \mathrm{ms}$, vrhovi $30\ \mathrm{V}$ pri $0{,}5$, $1{,}5$, $2{,}5\ \mathrm{ms}$; naraščanje in padanje sta linearna.]

**Solution.** Perioda je $T = 1\ \mathrm{ms}$; zaradi simetrije zadošča polovica periode:
$$U_\mathrm{sr} = \frac1T\int_0^T u\,\mathrm{d}t = \frac2T\int_0^{T/2}\frac{30\ \mathrm{V}}{T/2}t\,\mathrm{d}t = 15\ \mathrm{V}$$
$$U_\mathrm{ef} = \sqrt{\frac1T\int_0^T u^2\,\mathrm{d}t} = \sqrt{\frac2T\int_0^{T/2}\left(\frac{30\ \mathrm{V}}{T/2}t\right)^2\mathrm{d}t} = \frac{30\ \mathrm{V}}{\sqrt3}$$

**Result:** $U_\mathrm{sr} = 15\ \mathrm{V}$, $U_\mathrm{ef} = 17{,}32\ \mathrm{V}$

## no. 2 · field and flux
Dan je ukrivljen tokovodnik. V točki $T$ je gostota magnetnega pretoka enaka $\mathbf{B} = \mathbf{e}_z\,4{,}14\ \mathrm{\mu T}$. Izračunajte jakost toka $I$ v vodniku. ($r = 20\ \mathrm{cm}$)

[Slika: os $x$ desno, $y$ navzgor, $z$ iz lista. Tok $I$ prihaja iz neskončnosti po vodoravnem poltraku z leve, nato teče po spodnjem polkrožnem loku polmera $r$ s središčem $T$ (od leve točke skozi najnižjo do desne), nato po navpičnem poltraku navzgor v neskončnost. Vodoravni poltrak leži na premici skozi $T$, navpični je od $T$ oddaljen $r$.]

**Solution.** Vodoravni poltrak ne prispeva, ker je $T$ v njegovi osi. Lok da polovico polja krožne zanke, navpični poltrak polovico polja tokovne premice, oba v smeri $+z$:
$$B_{z,\mathrm{lok}} = \frac{\mu_0 I}{4r},\qquad B_{z,\mathrm{poltrak}} = \frac{\mu_0 I}{4\pi r}$$
$$\frac{\mu_0 I}{4r}\left(1+\frac1\pi\right) = 4{,}14\ \mathrm{\mu T} \Rightarrow I = \frac{4\pi r B}{\mu_0(\pi+1)}$$

**Result:** $I = 2\ \mathrm{A}$

## no. 3 · magnetisation
Žila koaksialnega kabla, polmera $a = 3\ \mathrm{mm}$, in plašč, notranjega polmera $b = 7\ \mathrm{mm}$, sta linearna magnetika relativne permeabilnosti $\mu_\mathrm{r} = 70$, izolator med njima pa je zrak. Vzdolž žile je tok jakosti $I = 6\ \mathrm{A}$, ki se po plašču vrača nazaj. Določite vektor magnetizacije na razdalji $5\ \mathrm{mm}$ od osi kabla.

**Solution.** Na razdalji $5\ \mathrm{mm}$ ($a < 5\ \mathrm{mm} < b$) je zrak, ki se ne magnetizira: $\mu_\mathrm{r} = 1 \Rightarrow \chi_\mathrm{mz} = 0$, zato $\mathbf{M} = \chi_\mathrm{mz}\mathbf{H} = \mathbf{0}$.

**Result:** $\mathbf{M} = \mathbf{0}\ \mathrm{A/m}$

## no. 4 · transient
Kondenzator kapacitivnosti $2\ \mathrm{\mu F}$ ima med ploščama razmika $0{,}1\ \mathrm{mm}$ dielektrik, katerega prebojna trdnost je $2\ \mathrm{MV/m}$. Ob katerem času po vklopu stikala bo prišlo v kondenzatorju do preboja, če je pred tem kondenzator prazen?

[Slika: napetostni vir $1\ \mathrm{kV}$ (+ zgoraj) z zaporednim uporom $300\ \Omega$ je prek stikala, ki se sklene ob $t = 0\ \mathrm{s}$, priključen na vzporedno vezavo kondenzatorja $2\ \mathrm{\mu F}$ in upora $100\ \Omega$.]

**Solution.** Prebojna napetost je $2\ \mathrm{MV/m}\cdot 0{,}1\ \mathrm{mm} = 200\ \mathrm{V}$. Z $R_\mathrm{g} = 300\ \Omega$, $R_C = 100\ \Omega$:
$$-u_\mathrm{g} + R_\mathrm{g}(u_C/R_C + C u_C') + u_C = 0 \Rightarrow \underbrace{\frac{R_\mathrm{g}R_C C}{R_\mathrm{g}+R_C}}_{\tau = 0{,}15\ \mathrm{ms}}u_C' + u_C = \underbrace{\frac{R_C u_\mathrm{g}}{R_\mathrm{g}+R_C}}_{u = 250\ \mathrm{V}}$$
$$u_C(t) = 250\ \mathrm{V}\,(1-\mathrm{e}^{-t/0{,}15\ \mathrm{ms}}) = 200\ \mathrm{V} \Rightarrow t = 0{,}15\ \mathrm{ms}\cdot\ln\frac{250}{250-200}$$

**Result:** $t = 0{,}241\ \mathrm{ms}$

## no. 5 · AC circuits
Določite vrednost impedance $\underline{Z}_B$, pri kateri bo kompleksna moč vira $\underline{S} = (230 + \mathrm{j}0)\ \mathrm{VA}$. ($L = 800\ \mathrm{\mu H}$, $C = 150\ \mathrm{\mu F}$, $\omega = 100\pi\ \mathrm{s^{-1}}$ in $|\underline{U}_\mathrm{g}| = 23\ \mathrm{V}$)

[Slika: harmonični napetostni vir $\underline{U}_\mathrm{g}$, zaporedno z njim $\underline{Z}_B$, nato vzporedna vezava $C$ in $L$.]

**Solution.** $|\underline{U}_\mathrm{g}|$ je amplituda:
$$\underline{S} = \frac{|\underline{U}_\mathrm{g}|^2}{2\underline{Z}^*} \Rightarrow \underline{Z}^* = \frac{|\underline{U}_\mathrm{g}|^2}{2\underline{S}} = 1{,}15\ \Omega \Rightarrow \underline{Z} = 1{,}15\ \Omega$$
$$\underline{Z} = \underline{Z}_B + \frac{1}{\mathrm{j}\omega C + \frac{1}{\mathrm{j}\omega L}} \Rightarrow \underline{Z}_B = \underline{Z} - \frac{1}{\mathrm{j}\omega C + \frac{1}{\mathrm{j}\omega L}}$$

**Result:** $\underline{Z}_B = (1{,}15 - \mathrm{j}2{,}54)\ \Omega$ (uradni rezultat; glej Check)

**Check:** the official imaginary part looks 10 times too large. $\omega L = 0{,}2513\ \Omega$ and $\omega C = 0{,}0471\ \mathrm{S}$ give $\underline{Z}_{LC} = \mathrm{j}0{,}254\ \Omega$, so $\underline{Z}_B = (1{,}15 - \mathrm{j}0{,}254)\ \Omega$. With the official value the source power would be about $(46 - \mathrm{j}92)\ \mathrm{VA}$, not $230\ \mathrm{VA}$.
