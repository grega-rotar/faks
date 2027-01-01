<!-- transcribed from the paper -->
# 2025_06_16, 16. 6. 2025

## no. 1 · field and flux

Izračunajte magnetni pretok skozi trapezno ploskev, ki jo določajo izmere $a = 4$ dm, $b = 5$ dm in $c = 9$ dm, in katere vrh se dotika dolge žice s tokom $i = 12$ A.

[Slika: vodoravna dolga žica s tokom $i$ v desno. Pod njo je trapez z vzporednima stranicama, vzporednima z žico: zgornja je na razdalji $a$ od žice, spodnja (dolžine $c$) na razdalji $a + b$. Leva stranica je pravokotna na žico, podaljšek poševne desne stranice pa seka žico v točki nad levo stranico, torej je trapez del pravokotnega trikotnika z vrhom na žici.]

**Solution.** Trapez razdelimo na trakove širine $\mathrm dr$ vzdolž žice. Iz $(a+b):c = r:l(r)$ sledi $l(r) = \dfrac{cr}{a+b}$.

$\mathrm d\phi = \dfrac{\mu_0 i}{2\pi r}l(r)\,\mathrm dr = \dfrac{\mu_0 ic}{2\pi(a+b)}\,\mathrm dr$

$\phi = \displaystyle\int_a^{a+b}\dfrac{\mu_0 ic}{2\pi(a+b)}\,\mathrm dr = \dfrac{\mu_0 ibc}{2\pi(a+b)}$

**Result:** $\phi = 1{,}2$ µWb

## no. 2 · magnetic circuit

Tristebrno jedro iz transformatorske pločevine z dano magnetilno krivuljo ima navitje s 400 ovoji na srednjem stebru. V njem je gostota magnetnega pretoka 1,75 T. Dolžine: $l_2 = 3l_1 = 30$ cm. Kolikšen je tok v navitju?

[Slika: simetrično tristebrno jedro; $l_1$ je dolžina srednjega stebra z navitjem, $l_2$ dolžina poti skozi vsak stranski steber. Magnetilna krivulja $B(H)$, odčitane točke ($H$ v kA/m, $B$ v T), približno: (0; 0), (1; 0,12), (2; 0,47), (2,5; 0,87), (3; 1,25), (4; 1,57), (5; 1,69), (6; 1,75), (8; 1,80), (10; 1,82).]

**Solution.** Zanka magnetnega vezja: $NI = H_1l_1 + H_2l_2$.

Pretok srednjega stebra se zaradi simetrije enakomerno razdeli v stranska: $\phi_1 = 2\phi_2 \Rightarrow B_2 = B_1/2 = 0{,}875$ T (enaki preseki).

Iz krivulje: $B_1 = 1{,}75$ T $\Rightarrow H_1 \doteq 6$ kA/m, $B_2 = 0{,}875$ T $\Rightarrow H_2 \doteq 2{,}5$ kA/m.

$I = \dfrac{H_1l_1 + H_2l_2}{N}$, kjer je $l_1 = 10$ cm in $l_2 = 30$ cm.

**Result:** $I \doteq 3{,}4$ A

## no. 3 · induction and inductance

Tuljava pravokotnega preseka $A = 3\cdot10^{-4}$ m² z $N = 400$ ovoji se enakomerno vrti v homogenem magnetnem polju gostote $B = 400$ mT s frekvenco $f = 50$ Hz. Koliko toplote se sprosti v času $t = 1$ s na uporu upornosti $R = 10\ \Omega$ priključenem na tuljavo, če sta upornost tuljave in samoindukcija zanemarljivi?

[Slika: pravokotna tuljava ploščine $A$ se vrti z $\omega$ okrog vodoravne osi, polje $\mathbf B$ je pravokotno na os (navzdol); upor $R$ je priključen prek drsnih kontaktov.]

**Solution.** $\phi = BA\cos(\omega t)$, $\omega = 2\pi f = 100\pi$ s⁻¹.

$u_i = -N\dfrac{\mathrm d\phi}{\mathrm dt} = N\omega BA\sin(\omega t) = U_m\sin(\omega t)$

Čas 1 s je večkratnik periode, zato računamo z efektivno vrednostjo: $P = \dfrac{U_\text{ef}^2}{R} = \dfrac{U_m^2}{2R}$, $\quad Q = Pt = \dfrac{(N\omega BA)^2}{2R}\,t$

**Result:** $Q = 11{,}4$ J

## no. 4 · transient

Stikalo v vezju je bilo dalj časa ($\Delta t \gg 5R_1C$) v položaju »1«. Ob času $t_0$ začetka opazovanja ga prestavimo v položaj »2«. Koliko toplote se sprosti na uporu $R_2$ med prehodnim pojavom? Podatki: $U_g = 12$ V, $R_1 = 12\ \Omega$, $R_2 = 1$ kΩ, $C = 1000$ µF.

[Slika: v položaju 1 je $C$ prek $R_1$ vezan na vir $U_g$; v položaju 2 je $C$ vezan samo na $R_2$.]

**Solution.** Kondenzator se v celoti sprazni prek $R_2$, zato se vsa njegova energija pretvori v toploto: $Q = W_C = \frac12Cu_C^2(t_0)$. Pred preklopom je prehodni pojav izzvenel, zato $u_C(t_0) = U_g$ in $Q = \frac12CU_g^2$.

**Result:** $Q = 72$ mJ

## no. 5 · resonance coupled coils transformer

Upor, tuljavo in kondenzator vežemo vzporedno, določite frekvenco napetostnega vira, pri kateri bo vezje v resonanci. $R = 20\ \Omega$, $L = 0{,}1$ H, $C = 50$ µF, $u_g(t) = 230\cos(\omega t)$ V.

[Slika: vir $u_g$, $C$, $L$ in $R$ so vsi vezani vzporedno.]

**Solution.** V resonanci je vezje navzven ohmsko, torej $\mathrm{Im}\{\underline Y\} = 0$. Uradna rešitev zapiše

$\underline Y = \underline Y_C + \underline Y_L + \underline Y_R = \mathrm j\omega C + \dfrac{1}{\mathrm j\omega L} + R = R + \mathrm j\left(\omega C - \dfrac{1}{\omega L}\right)$

$\omega C - \dfrac{1}{\omega L} = 0 \Rightarrow \omega = \sqrt{\dfrac{1}{LC}} = 447{,}2$ s⁻¹, $\quad f = \dfrac{\omega}{2\pi}$

**Result:** $f = 71{,}2$ Hz

**Check:** the result is right. The official text has a slip: the admittance of the resistor is $1/R$, not $R$. The imaginary part is not affected.
