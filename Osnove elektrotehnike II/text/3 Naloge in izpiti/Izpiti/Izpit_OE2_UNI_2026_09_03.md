<!-- transcribed from the paper -->
# 2026_09_03, 3. 9. 2026
## no. 1 · magnetisation
Magnetni dipolski moment enakomerno namagnetenega paličastega magneta znaša $50\ \mathrm{mAm^2}$. Izračunajte absolutno vrednost vektorja magnetizacije v palici z izmerami: $a = 5\ \mathrm{cm}$ in $b = c = 0{,}5\ \mathrm{cm}$.

[Slika: paličast magnet (kvader) dolžine $a$, globine $b$ in višine $c$; polovici sta rdeča in modra.]

**Solution.** Magnet je homogeno namagneten, zato je magnetizacija kar moment na volumen:
$$M = \lim_{\delta V\to0}\frac{\sum_k\delta m}{\delta V} = \frac mV = \frac{m}{abc}$$

**Result:** $M = 40\ \mathrm{kA/m}$

## no. 2 · force torque work
V prostor s homogenim magnetnim poljem gostote $B = 45\ \mathrm{mT}$ je umeščena tuljava, ki jo oblikujeta tuljavnik pravokotnega preseka s površino $A = 15\ \mathrm{cm^2}$ in navitje z 200 ovoji ter tokom $I = 3\ \mathrm{A}$. Os tuljave oklepa s smerjo magnetnega polja kot $\alpha = 78^\circ$. Izračunajte absolutno vrednost navora na tuljavo.

**Solution.** Tuljava je magnetni dipol:
$$\mathbf{m} = NI\mathbf{A},\quad \mathbf{M} = \mathbf{m}\times\mathbf{B} \Rightarrow M = mB\sin\alpha = NIAB\sin\alpha$$

**Result:** $M = 39{,}6\ \mathrm{mNm}$

## no. 3 · magnetic circuit
Na levem stebru trikrakega jedra iz linearnega magnetika z $\mu_\mathrm{r} = 443$ je navitje z $N = 600$ ovoji. Desni steber ima režo dolžine $\delta = 1\ \mathrm{mm}$. Vsi deli jedra imajo presek $A = 16\ \mathrm{cm^2}$; srednje dolžine magnetnih poti določa relacija $l_\mathrm{D} = l_\mathrm{L} = 4l_\mathrm{S} = 48\ \mathrm{cm}$. V reži smo izmerili gostoto $B = 130\ \mathrm{mT}$. Stresanje polja ob reži zanemarimo. Izračunajte tok v navitju.

[Slika: trikrako jedro. Navitje $IN$ na levem stebru, leva pot $l_\mathrm{L}$ teče od zgornjega do spodnjega vozlišča čez levi steber; srednji steber ima pot $l_\mathrm{S}$; desna pot $l_\mathrm{D}$ teče čez desni steber in vključuje režo $\delta$.]

**Solution.** V reži in desnem stebru je ista gostota, $B_\Delta = B_\mathrm{D}$. Desna zanka:
$$H_\mathrm{S}l_\mathrm{S} - H_\mathrm{D}(l_\mathrm{D}-\delta) - H_\Delta\delta = 0 \Rightarrow B_\mathrm{S} = \frac{l_\mathrm{D}-\delta+\mu_\mathrm{r}\delta}{l_\mathrm{S}}B_\mathrm{D} = 1\ \mathrm{T}$$
Vozlišče: $\phi_\mathrm{L} = \phi_\mathrm{S}+\phi_\mathrm{D}$, pri enakih presekih $B_\mathrm{L} = B_\mathrm{S}+B_\mathrm{D} = 1{,}13\ \mathrm{T}$. Leva zanka:
$$NI - H_\mathrm{L}l_\mathrm{L} - H_\mathrm{S}l_\mathrm{S} = 0 \Rightarrow I = \frac{B_\mathrm{L}l_\mathrm{L}+B_\mathrm{S}l_\mathrm{S}}{\mu_0\mu_\mathrm{r}N}$$

**Result:** $I = 1{,}98\ \mathrm{A}$

## no. 4 · three-phase
Bremena z impedancami $\underline{Z}_1 = 100\ \Omega$, $\underline{Z}_2 = (30+\mathrm{j}20)\ \Omega$ in $\underline{Z}_3 = -\mathrm{j}500\ \Omega$ priključimo na simetričen trifazni sistem $230\ \mathrm{V}/400\ \mathrm{V}$ v vezavi zvezda s povratnim vodnikom. Določite delovno moč trifaznega bremena.

**Solution.** Zaradi povratnega vodnika je na vsakem bremenu fazna napetost $U_\mathrm{ef} = 230\ \mathrm{V}$, $\underline{S}_k = U_\mathrm{ef}^2/\underline{Z}_k^*$:
$$\underline{S}_1 = 529\ \mathrm{VA},\quad \underline{S}_2 = (1221+\mathrm{j}814)\ \mathrm{VA},\quad \underline{S}_3 = -\mathrm{j}106\ \mathrm{VA}$$
$$P = \mathrm{Re}[\underline{S}_1+\underline{S}_2+\underline{S}_3]$$

**Result:** $P = 1750\ \mathrm{W}$

## no. 5 · transient
Elemente električnega vezja določajo vrednosti $U_\mathrm{g} = 30\ \mathrm{V}$, $R_1 = 100\ \Omega$, $R_2 = 50\ \Omega$ in $L = 6\ \mathrm{mH}$. Stikalo v trenutku $t = 0\ \mathrm{s}$ razklenemo. Določite tok $i(t)$ skozi vir po razklenitvi stikala.

[Slika: zanka: vir $U_\mathrm{g}$ (+ zgoraj), tok $i$ iz vira v desno skozi $R_1$ v zgornji veji, $R_2$ navpično, $L$ v spodnji veji. Stikalo je vzporedno z $R_2$ in ga pred $t = 0$ kratko sklepa.]

**Solution.** Tok tuljave je zvezen: $i(0^+) = i(0^-) = U_\mathrm{g}/R_1$. Po razklenitvi:
$$Li' + (R_1+R_2)i = U_\mathrm{g} \Rightarrow i = \frac{U_\mathrm{g}}{R_1+R_2} + A\mathrm{e}^{\lambda t},\quad \lambda = -\frac{R_1+R_2}{L},\quad \tau = -\frac1\lambda = 40\ \mathrm{\mu s}$$
Iz začetne vrednosti $A = \dfrac{U_\mathrm{g}}{R_1} - \dfrac{U_\mathrm{g}}{R_1+R_2} = 0{,}1\ \mathrm{A}$.

**Result:** $i(t) = (0{,}2 + 0{,}1\,\mathrm{e}^{-t/40\ \mathrm{\mu s}})\ \mathrm{A}$
