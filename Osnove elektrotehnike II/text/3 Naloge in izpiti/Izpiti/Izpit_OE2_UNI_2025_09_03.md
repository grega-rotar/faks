<!-- transcribed from the paper -->
# 2025_09_03, 3. 9. 2025
## no. 1 · field and flux
Simetričen bakren dvovod medosne razdalje $d = 20\ \mathrm{mm}$ in polmera vodnikov $a = 5\ \mathrm{mm}$ vodi tok $I = 100\ \mathrm{A}$. Kolikšen je magnetni pretok na dolžinski meter dvovoda med točkama $T_1$ in $T_2$?

[Slika: presek dveh okroglih vodnikov polmera $a$, razdalja med osema $d$. Levi vodnik ima tok $I$ v list ($\otimes$), desni iz lista ($\odot$). $T_1$ je na skrajnem levem robu levega vodnika, $T_2$ na skrajnem desnem robu desnega vodnika, obe na zveznici osi.]

**Solution.** Točki nista znotraj vodnikov, zato za vsak vodnik velja formula za pretok skozi pravokotnik ob tokovni premici (razdalji $a$ in $d+a$ od osi). Prispevka sta zaradi simetrije enaka:
$$\frac{\phi}{l} = 2\,\frac{\mu_0 I}{2\pi}\ln\frac{d+a}{a} = \frac{\mu_0 I}{\pi}\ln\frac{d+a}{a}$$

**Result:** $\phi/l \cong 64{,}4\ \mathrm{\mu Wb/m}$

## no. 2 · field and flux
Tračni vodnik širine $a = 20\ \mathrm{cm}$ vodi tok $I = 30\ \mathrm{A}$. Določite vektor gostote magnetnega pretoka v točki $T$, katere koordinati v x-y ravnini sta $x = a$ in $y = -a/2$.

[Slika: trak leži na osi $x$ od $x=0$ do $x=a$, tok $I$ teče iz lista v smeri $\mathbf{e}_z$. Točka $T(a, -a/2)$ je pod desnim robom traku. $\rho_1$ je razdalja od levega roba (izhodišča $O$) do $T$, $\rho_2 = a/2$ razdalja od desnega roba do $T$. Kota od osi $x$ navzdol do $\rho_1$ in $\rho_2$ sta označena $-\varphi_1$ in $-\varphi_2$; $-\varphi_2 = 90^\circ$.]

**Solution.** Tokovna obloga je $K_z = I/a$. Kota sta $\varphi_1 = -\arctan(1/2)$, $\varphi_2 = -\pi/2$, razmerje razdalj $\rho_1/\rho_2 = \sqrt5$.
$$\mathbf{B}(T) = \frac{\mu_0 K_z}{2\pi}\left(\mathbf{e}_x(\varphi_1-\varphi_2) + \mathbf{e}_y\ln\frac{\rho_1}{\rho_2}\right) = \frac{\mu_0 I}{2\pi a}\left(\mathbf{e}_x\left(\tfrac{\pi}{2}-\arctan\tfrac12\right) + \mathbf{e}_y\ln\sqrt5\right)$$

**Result:** $\mathbf{B}(T) \cong (33{,}2\,\mathbf{e}_x + 24{,}1\,\mathbf{e}_y)\ \mathrm{\mu T}$

## no. 3 · induction and inductance
Priključka kondenzatorja kapacitivnosti $25\ \mathrm{\mu F}$ povezuje zanka na sliki. Pravokotno skozi njo je usmerjeno harmonično homogeno magnetno polje amplitude $25\ \mathrm{mT}$ in frekvence $1{,}5\ \mathrm{kHz}$. Pojav samoindukcije je zanemarljiv in zanemarljiva je tudi električna upornost zanke. Kolikšna je povprečna vrednost električne energije v kondenzatorju?

[Slika: pravokotna zanka $30\ \mathrm{cm} \times 20\ \mathrm{cm}$, kondenzator je vezan v levi stranici, $\mathbf{B}$ je usmerjen v list ($\otimes$).]

**Solution.** En ovoj, $N = 1$, $S = 0{,}06\ \mathrm{m^2}$, $B(t) = B_\mathrm{m}\cos(\omega t)$:
$$u_\mathrm{i}(t) = -\frac{\mathrm{d}\psi}{\mathrm{d}t} = S B_\mathrm{m}\omega\sin(\omega t)$$
Energija je $W_\mathrm{e} = \frac12 C u_\mathrm{i}^2(t)$; povprečje $\overline{\sin^2 x} = \frac12$ da
$$\overline{W_\mathrm{e}} = \tfrac14 C (S B_\mathrm{m}\omega)^2 = C(S B_\mathrm{m}\pi f)^2$$

**Result:** $\overline{W_\mathrm{e}} = 1{,}25\ \mathrm{mJ}$

## no. 4 · magnetic circuit
Linearno feromagnetno jedro srednje dolžine $l_\mathrm{S} = 60\ \mathrm{cm}$, relativne permeabilnosti $\mu_\mathrm{r} = 900$ ter ploščine preseka $S = 15\ \mathrm{cm^2}$ ima zračno režo širine $\delta = 2\ \mathrm{mm}$. Jedro vzbujamo s tokom $I = 4\ \mathrm{A}$ skozi navitje z $N = 600$ ovoji. Določite magnetno energijo v jedru in magnetno energijo v zračni reži. (Stresanje polja zanemarimo.)

[Slika: pravokotno jedro brez razvejitev s presekom $S$; navitje $N$ na levem stebru napaja tokovni vir $I$, zračna reža $\delta$ je v desnem stebru, srednja pot $l_\mathrm{s}$ je črtkana.]

**Solution.** Iz nadomestnega magnetnega vezja:
$$NI = H_\mathrm{j}l_\mathrm{s} + H_\delta\delta = \frac{B}{\mu_0}\left(\frac{l_\mathrm{s}}{\mu_\mathrm{r}}+\delta\right) \Rightarrow B = \frac{NI\mu_0}{l_\mathrm{s}/\mu_\mathrm{r}+\delta} = 1{,}13\ \mathrm{T}$$
Energija je gostota energije krat volumen:
$$W_\mathrm{jedro} = \frac{B^2}{2\mu_0\mu_\mathrm{r}}S l_\mathrm{s},\qquad W_\mathrm{reža} = \frac{B^2}{2\mu_0}S\delta$$
(V uradni rešitvi je tudi energija v reži označena z indeksom "mag. j"; mišljena je reža.)

**Result:** $W_\mathrm{jedro} = 509\ \mathrm{mJ}$, $W_\mathrm{reža} = 1{,}53\ \mathrm{J}$

## no. 5 · AC circuits
Upor, tuljavo in kondenzator vežemo vzporedno. Določite kompleksno moč, ki jo oddaja vir. $R = 45\ \Omega$, $L = 0{,}25\ \mathrm{H}$, $C = 150\ \mathrm{\mu F}$, $u_\mathrm{g}(t) = 230\cos(200\ \mathrm{s^{-1}}\,t)\ \mathrm{V}$.

[Slika: napetostni vir $u_\mathrm{g}$ (+ zgoraj), vzporedno so vezani $C$, $L$ in $R$.]

**Solution.** Admitanca bremena:
$$\underline{Y} = \frac1R + \mathrm{j}\left(\omega C - \frac{1}{\omega L}\right) = (22{,}2 + \mathrm{j}10)\ \mathrm{mS}$$
$230\ \mathrm{V}$ je amplituda, zato
$$\underline{S} = \tfrac12\underline{U}\,\underline{I}^* = \tfrac12 U^2\underline{Y}^*$$

**Result:** $\underline{S} = (587{,}8 - \mathrm{j}264{,}5)\ \mathrm{VA}$
