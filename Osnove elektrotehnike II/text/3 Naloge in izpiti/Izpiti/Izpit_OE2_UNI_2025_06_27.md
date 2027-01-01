<!-- transcribed from the paper -->
# 2025_06_27, 27. 6. 2025

## no. 1 · field and flux

Izračunajte magnetni pretok skozi pravokotnik dolžine $l = 70$ m med osema vodnikov. V vodnikih teče homogeni tok $I = 200$ A.

[Slika: prerez dveh enakih okroglih vodnikov premera 4 cm (polmer $r = 2$ cm), razmik med površinama 4 cm, torej medosna razdalja $d = 8$ cm. Tok 200 A teče v levem v list, v desnem iz lista.]

**Solution.** Pretok enega vodnika razdelimo na del znotraj in del zunaj vodnika.

Znotraj: $B_N = \dfrac{\mu_0 i\rho}{2\pi r^2} \Rightarrow \phi_N = \displaystyle\int_0^{r}\dfrac{\mu_0 i\rho}{2\pi r^2}\,l\,\mathrm d\rho = \dfrac{\mu_0 il}{4\pi}$

Zunaj (kot tokovna premica): $\phi_Z = \dfrac{\mu_0 il}{2\pi}\ln\dfrac{d}{r}$

Prispevka obeh vodnikov sta enaka: $\phi = 2(\phi_N + \phi_Z) = \dfrac{\mu_0 il}{\pi}\left(\dfrac12 + \ln\dfrac{d}{r}\right)$

**Result:** $\phi = 10{,}6$ mWb

## no. 2 · induction and inductance

Jedro sestavljata dva kosa feromagnetnega materiala preseka $S = 3\cdot10^{-4}$ m² ter zanemarljive magnetne upornosti. Širina zračnih rež je $\delta = 2{,}3$ mm. Na jedru je tuljava z $N = 250$ ovoji. Izračunajte lastno induktivnost tuljave in magnetno energijo v njej, če je tok skozi tuljavo $I = 4$ A.

[Slika: dva kosa jedra v obliki črke C, obrnjena drug proti drugemu, med njima sta dve enaki zračni reži $\delta$ (zgoraj in spodaj); tuljava $N$ s tokom $I$ je na levem kosu.]

**Solution.** $L = \dfrac{\Psi}{I} = \dfrac{N\phi}{I}$. Magnetno vezje ima samo dve zaporedni reži:

$NI = \phi\cdot2R_\delta = \phi\,\dfrac{2\delta}{\mu_0S} \Rightarrow \phi = \dfrac{NI\mu_0S}{2\delta}$

$L = \dfrac{N^2\mu_0S}{2\delta}$, $\quad W_m = \dfrac12LI^2 = \dfrac{N^2\mu_0SI^2}{4\delta}$

**Result:** $L = 5{,}12$ mH, $W_m = 40{,}10$ mJ

**Check:** $L = 5{,}122$ mH is right, but $W_m = \frac12\cdot5{,}122\text{ mH}\cdot(4\text{ A})^2 = 40{,}98$ mJ, not 40,10 mJ. The official number is probably a typing error.

## no. 3 · force torque work

V ravnini vzporedno z vodnikom na oddaljenosti $d = 10$ mm od vodnika leži pravokotna zanka širine $a = 50$ mm in dolžine $b = 2{,}2$ m. V vodniku je tok $I_1 = 1{,}5$ A. Koliko dela opravi zunanja sila ob zasuku zanke iz začetne stabilne ravnovesne lege za 90° okrog osi, ko je v zanki tok $I_2 = 30$ A?

[Slika: navpičen vodnik s tokom $I_1$ navzgor; desno od njega zanka, bližnja stranica na razdalji $d$, širina $a$, dolžina $b$ vzdolž vodnika. Tok $I_2$ teče po spodnji stranici v levo, torej v smeri urinega kazalca. Os vrtenja je navpična in gre skozi sredino zanke.]

**Solution.** Delo magnetne sile je $A_m = I_2(\phi_k - \phi_z) = -A_z$.

$\phi_z = \dfrac{\mu_0I_1b}{2\pi}\ln\dfrac{a+d}{d} = 1{,}183$ µWb, po zasuku za 90° pa je $\phi_k = 0$.

$A_z = I_2(\phi_z - \phi_k) = I_2\dfrac{\mu_0I_1b}{2\pi}\ln\dfrac{a+d}{d}$

**Result:** $A_z = 35{,}5$ µJ

## no. 4 · transient

Med žilo in oklopom ekscentričnega kabla je priključen visokonapetostni izmenični vir, na drugem koncu kabla pa sta odprti sponki. Kapacitivnost med žilo in oklopom znaša $C = 150$ nF, izgubna upornost izolacije med njima pa je $R = 3{,}9$ GΩ. V nekem trenutku visokonapetostni vir odklopimo, ravno takrat je napetost na njegovih sponkah znašala $U_0 = 20$ kV. V kolikšnem času po odklopu vira se napetost $u(t)$ med žilo in oklopom zmanjša na 1% njene vrednosti ob odklopu?

**Solution.** Kabel je vzporedna vezava $R$ in $C$; po odklopu se $C$ prazni prek $R$.

$-u_C + Ri = 0,\ i = -Cu_C' \Rightarrow u_C + RCu_C' = 0$, časovna konstanta $\tau = RC$

Z začetnim pogojem $u_C(0) = U_0$: $u_C(t) = U_0\,\mathrm e^{-t/RC}$.

$0{,}01\,U_0 = U_0\,\mathrm e^{-t_1/RC} \Rightarrow t_1 = RC\ln\dfrac{U_0}{0{,}01\,U_0} = RC\ln100$

**Result:** $t_1 \cong 2694$ s $\cong 44{,}9$ min

## no. 5 · resonance coupled coils transformer

Vezje vzbujamo s harmoničnim signalom $u_g$ frekvence $f = 50$ Hz. Določite potrebno induktivnost tuljave $L$, da bo fazni kot med napetostjo $u_g$ in tokom $i$ enak $\varphi = 0$. Vrednosti preostalih elementov v vezju so $R_1 = 2\ \Omega$, $C = 200$ µF in $R_2 = 5\ \Omega$.

[Slika: vir $u_g$ s tokom $i$ napaja zaporedno vezavo: vzporedna vezava $R_1$ in $C$, nato $L$, nato $R_2$.]

**Solution.** Pogoj $\varphi = 0$ pomeni $\mathrm{Im}(\underline Z) = 0$.

$\underline Z = \dfrac{R_1}{1 + \mathrm j\omega CR_1} + \mathrm j\omega L + R_2 = R_2 + \dfrac{R_1 - \mathrm j\omega CR_1^2}{1 + (\omega CR_1)^2} + \mathrm j\omega L$

$\mathrm{Im}(\underline Z) = \dfrac{-\omega CR_1^2}{1 + (\omega CR_1)^2} + \omega L = 0 \Rightarrow L = \dfrac{CR_1^2}{1 + (2\pi fCR_1)^2}$

**Result:** $L = 787{,}6$ µH
