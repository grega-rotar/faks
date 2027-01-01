<!-- transcribed from the paper -->
# 2026_06_12, 12. 6. 2026
## no. 1 · field and flux
Slika prikazuje presek vzporednih vodnikov, katerih toki so: $I_1 = 9\ \mathrm{A}$, $I_2 = -6\ \mathrm{A}$, $I_3 = 0\ \mathrm{A}$, $I_4 = 4\ \mathrm{A}$. Določite vrednost integrala $(1/\mu_0)\oint\mathbf{B}\cdot\mathrm{d}\mathbf{l}$ vzdolž orientirane zanke, ki obkroža vodnike.

[Slika: referenčne smeri tokov $I_1$, $I_2$, $I_4$ so v list ($\otimes$), $I_3$ iz lista ($\odot$). Ena sklenjena orientirana krivulja, ki sama sebe seka, obkroži: $I_1$ dvakrat v desnem smislu, $I_2$ enkrat v levem, $I_3$ enkrat v levem (glede na njegovo referenčno smer $\odot$; na listu teče v smeri urnega kazalca), $I_4$ dvakrat v desnem smislu.]

**Solution.** Amperov zakon, predznak po desnem vijaku glede na referenčno smer vsakega toka:
$$\frac{1}{\mu_0}\oint\mathbf{B}\cdot\mathrm{d}\mathbf{l} = 2I_1 - I_2 - I_3 + 2I_4 = 18 + 6 - 0 + 8$$

**Result:** $32\ \mathrm{A}$

## no. 2 · field and flux
Na ravnini $z = 0$ je tokovna obloga z gostoto $K_y = 200\ \mathrm{A/m}$. Z obeh strani ravnine je prazen prostor. Določite vektor gostote magnetnega pretoka v točki $T(-3, -3, -5)\ \mathrm{cm}$.

**Solution.** Polji na obeh straneh ravnine sta nasprotni, tangentni na ravnino in pravokotni na oblogo: $H_{x+} = -H_{x-}$. Mejni pogoj $H_{x+} - H_{x-} = K_y$ da $H_{x-} = -K_y/2$, kar velja za vsak $z < 0$, torej tudi za $T$:
$$B_{x-} = \mu_0 H_{x-} = -\mu_0 K_y/2 = -126\ \mathrm{\mu T}$$

**Result:** $\mathbf{B} = (-126, 0, 0)\ \mathrm{\mu T}$

## no. 3 · magnetic circuit
Na feromagnetnem jedru s presekom $A = 2\ \mathrm{cm^2}$, srednjo dolžino $l_\mathrm{s} = 30\ \mathrm{cm}$ in relativno permeabilnostjo $\mu_\mathrm{r} = 900$ je navitje s $N = 300$ ovoji in tokom $I = 180\ \mathrm{mA}$. Jedro ima zračno režo dolžine $\delta = 1\ \mathrm{mm}$. Stresanje polja ob reži zanemarimo. Določite gostoto magnetnega pretoka v jedru.

[Slika: pravokotno jedro brez razvejitev s presekom $A$, navitje $NI$ na levem stebru, zračna reža $\delta$ v desnem stebru, srednja pot $l_\mathrm{s}$ je črtkana.]

**Solution.** Brez stresanja je $B_\mathrm{j} = B_\delta = B$. Napetostna enačba magnetnega vezja:
$$NI = H_\mathrm{j}l_\mathrm{s} + H_\delta\delta = \frac{B}{\mu_\mathrm{r}\mu_0}(l_\mathrm{s}+\delta\mu_\mathrm{r}) \Rightarrow B = \frac{\mu_\mathrm{r}\mu_0 NI}{l_\mathrm{s}+\delta\mu_\mathrm{r}}$$

**Result:** $B = 50{,}9\ \mathrm{mT}$

## no. 4 · resonance coupled coils transformer
Napetost harmoničnega vira ima amplitudo $U_\mathrm{g} = 120\ \mathrm{V}$ in frekvenco $50\ \mathrm{Hz}$. Podatki ostalih elementov so: $R = 12\ \Omega$, $L_1 = 50\ \mathrm{mH}$, $L_2 = 70\ \mathrm{mH}$ in faktor sklopa tuljav je $k = 0{,}8$. Določite Theveninovo nadomestno impedanco vezja.

[Slika: vir $\underline{U}_\mathrm{g}$ na levi, zaporedno $L_1$ do srednjega vozlišča; od tam $R$ navzdol do spodnjega voda in $L_2$ naprej do sponke A. Sponka B je na spodnjem vodu. Tuljavi sta sklopljeni ($M$), piki sta pri obeh na desnem koncu: pri $L_1$ na strani vozlišča, pri $L_2$ na strani sponke A.]

**Solution.** Vir ugasnemo ($\underline{U}_\mathrm{g} = 0$), med A in B priključimo vir $\underline{U}_2$. $M = k\sqrt{L_1L_2} = 47{,}33\ \mathrm{mH}$, $\omega = 100\pi\ \mathrm{s^{-1}}$. Zančna toka sta oba usmerjena navzdol skozi upor:
$$\underline{I}_1(R+\mathrm{j}\omega L_1) + \underline{I}_2(R-\mathrm{j}\omega M) = 0$$
$$\underline{I}_1(R-\mathrm{j}\omega M) + \underline{I}_2(R+\mathrm{j}\omega L_2) - \underline{U}_2 = 0$$
Iz prve izrazimo $\underline{I}_1$ in vstavimo v drugo:
$$\underline{Z}_\mathrm{Th} = \frac{\underline{U}_2}{\underline{I}_2} = (R+\mathrm{j}\omega L_2) - \frac{(R-\mathrm{j}\omega M)^2}{R+\mathrm{j}\omega L_1}$$

**Result:** $\underline{Z}_\mathrm{Th} = (28{,}7 + \mathrm{j}29{,}9)\ \Omega$

## no. 5 · transient
Tuljava induktivnosti $L = 6\ \mathrm{mH}$ in upornosti $R = 3\ \mathrm{m\Omega}$ je daljši čas priključena na vir napetosti $U = 1\ \mathrm{mV}$. V trenutku $t = 0\ \mathrm{s}$ deaktiviramo napetostni vir. Po kolikšnem času za tem se energija magnetnega polja tuljave zmanjša na 25 % prvotne vrednosti?

[Slika: zaporedna vezava vira $u(t)$, $L$ in $R$; graf $u(t)$: vrednost $U$ za $t < 0$, pri $t = 0$ skoči na $0$ in ostane $0$.]

**Solution.** Pred izklopom je $I = U/R$. Po njem $L\,\mathrm{d}i/\mathrm{d}t + Ri = 0$, $i(t) = I\mathrm{e}^{-t/\tau}$, $\tau = L/R$. Energija je $W_\mathrm{m}(t) = \frac12 L I^2\mathrm{e}^{-2t/\tau}$, zato
$$\mathrm{e}^{-2t_0/\tau} = 0{,}25 \Rightarrow t_0 = -\frac{\tau}{2}\ln 0{,}25 = \frac LR\ln 2$$

**Result:** $t_0 \doteq 1{,}39\ \mathrm{s}$
