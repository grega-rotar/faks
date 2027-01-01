<!-- transcribed from the paper -->
# 2026_06_29, 29. 6. 2026
## no. 1 · force torque work
V homogenem magnetnem polju gostote $B = 200\ \mathrm{mT}$ kroži s hitrostjo $w_0 = 16\ \mathrm{m/s}$ delec z maso $m = 2\cdot10^{-19}\ \mathrm{kg}$ in nabojem $Q = 4\cdot10^{-15}\ \mathrm{As}$. Izračunajte njegov radij kroženja.

[Slika: krožnica polmera $r = ?$, $\mathbf{B}$ v list ($\otimes$); delec $Q, m$ je v najnižji točki s hitrostjo $\mathbf{w}_0$ v desno.]

**Solution.** Magnetna sila je centripetalna, $|Q|w_0B = mw_0^2/r$:
$$r = \frac{mw_0}{|Q|B}$$

**Result:** $r = 4\ \mathrm{mm}$

## no. 2 · force torque work
Pravokotna zanka s tokom $I_\mathrm{z} = 7\ \mathrm{A}$ in vzporeden raven vodnik s tokom $I_\mathrm{v} = 70\ \mathrm{A}$ ležita na isti ravnini. Magnetni sili na zanko in vodnik delujeta odbojno. Koliko dela bi opravila magnetna sila, ki bi zanko odrinila daleč stran od vodnika? ($a = 22\ \mathrm{cm}$, $b = 60\ \mathrm{cm}$ in $c = 16\ \mathrm{cm}$)

[Slika: dolg vodoraven vodnik s tokom $I_\mathrm{v}$ v desno; nad njim zanka s stranico $b$ vzporedno z vodnikom in višino $c$, spodnja stranica je $a$ nad vodnikom. Tok $I_\mathrm{z}$ teče v zgornji stranici v desno (v smeri urnega kazalca).]

**Solution.** Delo pri premiku zanke je $A_\mathrm{m} = I_\mathrm{Z}(\phi_\mathrm{K}-\phi_\mathrm{Z})$, kjer pretok vodnika skozi zanko štejemo v smeri lastnega polja zanke (v list):
$$\phi_\mathrm{Z} = -\frac{\mu_0I_\mathrm{V}b}{2\pi}\ln\frac{a+c}{a},\qquad \phi_\mathrm{K} = 0$$
$$A_\mathrm{m} = -I_\mathrm{Z}\phi_\mathrm{Z} = I_\mathrm{Z}\frac{\mu_0I_\mathrm{V}b}{2\pi}\ln\frac{a+c}{a}$$

**Result:** $A_\mathrm{m} = 32{,}1\ \mathrm{\mu J}$

## no. 3 · magnetic circuit
Na jedru iz linearnega magnetika z $\mu_r = 250$ je navitje z 800 ovoji. Preseka širšega in ožjega dela jedra sta v razmerju $2 : 1$, srednje dolžine magnetnih poti po jedru in reži pa so: $l_1 = 40\ \mathrm{cm}$, $l_2 = 4\ \mathrm{cm}$ in $\delta = 1\ \mathrm{mm}$. V reži smo izmerili gostoto magnetnega pretoka $B = 1{,}3\ \mathrm{T}$. Kolikšen je bil takrat tok $I$ v navitju?

[Slika: jedro brez razvejitev. Glavni del ima presek $A$ in srednjo pot $l_1$, navitje $NI$ je na levem stebru. V desnem stebru je odsek s srednjo potjo $l_2$ (vključno z režo), ki je narisan dvakrat širši od ostalega jedra; v njegovi sredini je reža $\delta$. Presek širšega dela je torej $2A$.]

**Solution.** Pretok je povsod enak, reža je v širšem delu:
$$AB_1 = 2AB_2 = 2AB_\Delta \Rightarrow B_1 = 2B_\Delta = 2B_2$$
$$NI = H_1l_1 + H_2(l_2-\delta) + H_\Delta\delta = \frac{B_\Delta}{\mu_0\mu_\mathrm{r}}(2l_1+l_2-\delta+\mu_\mathrm{r}\delta)$$
$$I = \frac{B_\Delta}{\mu_0\mu_\mathrm{r}N}(2l_1+l_2-\delta+\mu_\mathrm{r}\delta)$$

**Result:** $I = 5{,}63\ \mathrm{A}$

## no. 4 · AC circuits
Vzporedni RC dvopol zbuja harmonični tokovni vir ($R = 25\ \mathrm{k\Omega}$, $C = 100\ \mathrm{nF}$, $i_\mathrm{g}(t) = 5\cdot\sin(\omega t+\pi/4)\ \mathrm{mA}$, $\omega = 300\ \mathrm{rad/s}$). Izračunajte energijo, ki je v trenutku $t_0 = 2\ \mathrm{ms}$ akumulirana v kondenzatorju.

[Slika: tokovni vir $i_\mathrm{g}(t)$ (puščica navzgor), vzporedno $R$ in $C$.]

**Solution.** Kazalec toka: $5\sin(\omega t+\pi/4) = 5\cos(\omega t-\pi/4)$, torej $\underline{I}_\mathrm{g} = 5\,\mathrm{e}^{-\mathrm{j}\pi/4}\ \mathrm{mA}$.
$$\underline{Y} = 1/R + \mathrm{j}\omega C = (40+\mathrm{j}30)\ \mathrm{\mu S},\qquad \underline{U} = \underline{I}_\mathrm{g}/\underline{Y} \cong 100\,\mathrm{e}^{-\mathrm{j}1{,}43}\ \mathrm{V}$$
$$u(t_0) \doteq 100\cos(\omega t_0-1{,}43)\ \mathrm{V} \cong 67{,}6\ \mathrm{V},\qquad W_\mathrm{e}(t_0) = \tfrac12Cu^2(t_0)$$

**Result:** $W_\mathrm{e}(t_0) \cong 228\ \mathrm{\mu J}$

## no. 5 · transient
Ob času $t = 0\ \mathrm{s}$ razklenemo stikalo. Kolikšen je tok $i_L$ skozi tuljavo ob času $t_1 = 0{,}3\ \mathrm{ms}$? ($U_g = 15\ \mathrm{V}$, $R_1 = 1\ \mathrm{k\Omega}$, $R_2 = 5\ \mathrm{k\Omega}$ in $L = 780\ \mathrm{mH}$)

[Slika: zanka: vir $U_\mathrm{g}$ (+ zgoraj), $R_1$ v zgornji veji, $R_2$ navpično, $L$ v spodnji veji s tokom $i_L(t)$ v levo (nazaj proti viru). Stikalo je vzporedno z $R_2$ in ga pred $t = 0$ kratko sklepa.]

**Solution.** Pred razklenitvijo je $R_2$ kratko sklenjen, tok tuljave pa je zvezen:
$$I_0 = \frac{U_\mathrm{g}}{R_1} = 15\ \mathrm{mA},\quad I_\infty = \frac{U_\mathrm{g}}{R_1+R_2} = 2{,}5\ \mathrm{mA},\quad \tau = \frac{L}{R_1+R_2} = 130\ \mathrm{\mu s}$$
$$i_L(t) = I_\infty + (I_0-I_\infty)\mathrm{e}^{-t/\tau}$$

**Result:** $i_L(0{,}3\ \mathrm{ms}) = 3{,}74\ \mathrm{mA}$
