<!-- transcribed from the paper -->
# 2025_01_23, 23. 1. 2025

## no. 1 · field and flux

V krožnem ovoju polmera $r = 50$ cm je tok $i = 12$ A. Izračunajte absolutno vrednost gostote magnetnega pretoka v točki v osi ovoja, ki je od oboda ovoja oddaljena $d = 130$ cm.

**Solution.** Formula za polje v osi ovoja; $d$ je že razdalja od oboda do točke ($d = \sqrt{r^2 + z^2}$):

$|\mathbf B| = \dfrac{\mu_0 i r^2}{2d^3}$

**Result:** $|\mathbf B| = 0{,}86$ µT

## no. 2 · field and flux

Vsaka žica v snopu vodi sedmino enosmernega toka $i = 70$ A. Izrazite pretok skozi prerez B-B' na dolžini $l = 300$ m vzdolž snopa.

[Slika: snop sedmih enakih okroglih žic polmera $r$, ki se dotikajo: ena v sredini, šest okrog nje (vrste 2-3-2). B je os srednje žice, B' os desne žice v srednji vrsti (razdalja $2r$). A in A' sta osi leve in desne žice v zgornji vrsti.]

**Solution.** Prispevek desnih štirih vodnikov (srednji, desni, zgornji desni, spodnji desni) je zaradi simetrije glede na B-B' enak nič. Ostanejo trije levi: zgornji in spodnji levi sta od B oddaljena $2r$, od B' pa $2r\sqrt3$; skrajni levi je od B oddaljen $2r$, od B' pa $4r$.

$\phi_2 = 0 + \dfrac{\mu_0 l(i/7)}{2\pi}\left(2\ln\dfrac{2r\sqrt3}{2r} + \ln\dfrac{4r}{2r}\right) = \dfrac{\mu_0 li}{14\pi}(\ln3 + \ln2) = \dfrac{\mu_0 li}{14\pi}\ln6$

**Result:** $\phi_2 = 1{,}075$ mWb

## no. 3 · magnetic circuit

Linearno magnetno jedro relativne permeabilnosti $\mu_r = 600$, srednje dolžine $l_s = 40$ cm ter ploščine preseka $S = 2$ cm² ima zračno režo širine $\delta = 1$ mm. Jedro vzbujamo s tokom $I = 2{,}5$ A skozi navitje z $N = 1000$ ovoji. Kolikšna je magnetna napetost na zračni reži? Stresanje polja ob reži zanemarite.

[Slika: pravokotno jedro z navitjem $N$ na levem stebru in zračno režo $\delta$ v desnem stebru.]

**Solution.** $R_m = R_j + R_z = \dfrac{l_s}{\mu_0\mu_rS} + \dfrac{\delta}{\mu_0S} = \dfrac{l_s + \mu_r\delta}{\mu_0\mu_rS}$, $\quad \phi = NI/R_m$

$\Theta_z = \phi R_z = NI\,\dfrac{\mu_r\delta}{l_s + \mu_r\delta}$

**Result:** $\Theta_z = 1500$ A

## no. 4 · resonance coupled coils transformer

Tuljava z induktivnostjo $L_1 = 20$ mH je priključena na harmoničen vir napetosti $u_1(t) = 200\cos(\omega t)$ V. Določite napetost $u_2(t)$ v trenutku $t_1 = 13$ ms, če so vrednosti preostalih elementov v vezju $L_2 = 17$ mH, $M = 9$ mH, $R_2 = 15\ \Omega$ in $\omega = 1000$ rad s⁻¹.

[Slika: vir $u_1$ je priključen na $L_1$, tok $i_1$ teče v zgornjo sponko $L_1$. $L_1$ in $L_2$ sta sklopljeni z $M$. Pika pri $L_1$ je zgoraj, pika pri $L_2$ je spodaj. $R_2$ je zaporedno z $L_2$ v zgornjem vodu; izhodni sponki sta odprti, puščica $u_2$ kaže od zgornje proti spodnji sponki.]

**Solution.** $\underline U_1 = 200$ V. Zančni enačbi:

$\underline U_1 = \mathrm j\omega L_1\underline I_1 + \mathrm j\omega M\underline I_2, \quad \underline U_2 = \mathrm j\omega M\underline I_1 + \mathrm j\omega L_2\underline I_2$

Sponki sta odprti, $\underline I_2 = 0$, zato $\underline U_2 = \dfrac{M}{L_1}\underline U_1 = 90$ V in $u_2(t_1) = 90\cos(\omega t_1)$ V.

**Result:** $u_2(t_1) = 81{,}7$ V

**Check:** the size is right, but the sign looks wrong for the printed figure. The dots are at opposite ends ($L_1$ top, $L_2$ bottom) and the $u_2$ arrow points from top to bottom, which gives $u_2 = -M\,\mathrm di_1/\mathrm dt = -90\cos(\omega t)$ V, so $u_2(t_1) = -81{,}7$ V. The official solution uses $+M$.

## no. 5 · transient

Ob času 0 odklopimo stikalo. Določi tok $i_2$ skozi upor $R_2$ ob $t_1 = 4$ ms po odklopu stikala. $U_g = 12$ V, $R_1 = 2\ \Omega$, $R_2 = 4\ \Omega$, $C = 2$ mF.

[Slika: vir $U_g$, stikalo (odpre se ob $t_0$) in $R_1$ zaporedno; za njimi sta vzporedno vezana $C$ (tok $i_C$) in $R_2$ (tok $i_2$).]

**Solution.** Pred odklopom skozi $C$ ne teče tok: $i(0^-) = i_2(0^-) = \dfrac{U_g}{R_1 + R_2} = 2$ A, $u_C(0^-) = iR_2 = 8$ V.

Po odklopu je $i_C + i_2 = 0$, torej $Cu_C' + \dfrac{u_C}{R_2} = 0$. Z začetnim pogojem $u_C(0^+) = u_C(0^-) = 8$ V:

$u_C(t) = 8\,\mathrm e^{-t/(CR_2)}$ V, $\quad i_2(t) = \dfrac{u_C(t)}{R_2} = 2\,\mathrm e^{-t/(CR_2)}$ A, $\quad i_2(t_1) = 2\,\mathrm e^{-1/2}$ A

**Result:** $i_2(4\text{ ms}) = 1{,}21$ A

**Check:** the result is right. The official text has a slip in one step: it writes $i_2(t) = (u_C(t)/R_2)\,\mathrm e^{-t/(CR_2)}$, with the exponential twice; it should be $u_C(t)/R_2$.
