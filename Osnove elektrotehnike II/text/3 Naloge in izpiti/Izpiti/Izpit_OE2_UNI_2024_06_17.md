<!-- transcribed from the paper -->
# 2024_06_17, 17. 6. 2024

## no. 1 · field and flux

V vodniku s polmerom $r_0 = 2$ cm je luknja polmera $\frac{r_0}{2}$. Tok v vodniku je $I = 4$ A. Izračunajte magnetni pretok skozi zanko, ki leži v ravnini z osjo vodnika in ima širino $a = 10$ cm in dolžino $l = 1{,}5$ m.

[Slika: prerez okroglega vodnika s polmerom $r_0$, tok $I$ teče v list ($\otimes$). Luknja je na levi strani: njeno središče je $r_0/2$ levo od osi vodnika, tako da se dotika osi in levega roba. Zanka je desno, v vodoravni ravnini skozi os vodnika; bližnji rob je $a$ od osi vodnika, širina zanke je $a$ (daljni rob na $2a$). Pretok $\phi$ je usmerjen navzdol.]

**Solution.** Vodnik z luknjo je vsota dveh tokovnih premic z nasprotnima tokovoma: poln vodnik $I_1$ v osi in luknja $I_2$, premaknjena za $r_0/2$ levo.

$J = \dfrac{I}{\pi(r_0^2 - r_0^2/4)} = \dfrac{4I}{3\pi r_0^2}$, $\quad I_1 = \frac{4}{3}I$, $\quad I_2 = \frac{1}{3}I$

$\phi = \dfrac{\frac43\mu_0 I l}{2\pi}\ln\dfrac{2a}{a} - \dfrac{\frac13\mu_0 I l}{2\pi}\ln\dfrac{2a+\frac{r_0}{2}}{a+\frac{r_0}{2}} = \dfrac{\mu_0 I l}{6\pi}\left(4\ln 2 - \ln\dfrac{2a+\frac{r_0}{2}}{a+\frac{r_0}{2}}\right)$

**Result:** $\phi = 850$ nWb

## no. 2 · magnetisation

Izbrani transformatorski pločevini smo izmerili histerezno zanko oziroma karakteristiko $H$-$B$ glede na pričakovano maksimalno vrednost gostote magnetnega pretoka v njej. Iz karakteristike smo s preštevanjem kvadratkov ocenili, da znaša (integral) $\oint H\,\mathrm{d}B = 45$ J/m³. Izračunajte moč histereznih izgub v W/kg, če vemo, da bo jedro transformatorja obratovalo pri 60 Hz in je gostota pločevine $\rho = 7800$ kg/m³.

**Solution.** $P_\text{his.} = f\cdot\oint H\,\mathrm{d}B\cdot V_\text{jedra}$, masa jedra $m = \rho V_\text{jedra}$, zato

$\dfrac{P_\text{his.}}{m} = \dfrac{f\oint H\,\mathrm{d}B}{\rho}$

**Result:** $P_\text{his.}/m = 0{,}35$ W/kg

## no. 3 · force torque work

Elektromagnet sestavljata jedro in kotva iz materiala permeabilnosti $9800\,\mu_0$, skupne dolžine magnetne poti 50 cm in preseka 10 cm². Določite tok v navitju s 100 ovoji, da bo sila med jedrom in kotvo 30 N.

[Slika: jedro v obliki narobe obrnjene črke U z navitjem $NI$ na zgornjem kraku; spodaj se ga brez reže dotika ravna kotva, torej sta stični ploskvi dve.]

**Solution.** Sila deluje na dveh stičnih ploskvah: $F_m = 2\,\dfrac{B^2}{2\mu_0}S$. Gostota je $B = \mu_0\mu_r NI/l$, zato

$I = \dfrac{l}{\mu_0\mu_r N}\sqrt{\dfrac{\mu_0 F_m}{S}}$

**Result:** $I \cong 78{,}8$ mA

## no. 4 · force torque work

Izračunajte delo, ki ga opravi magnetna sila pri premiku kvadratne zanke s tokom $I_2 = 4$ A iz začetne (1) v končno lego (2), če ima premi vodnik tok $I_1 = 5$ A in je oddaljenost $a = 2$ m.

[Slika: premi vodnik leži v osi $y$, tok $I_1$ teče v smeri $+y$. Lega (1): pravokotnik od $x = a$ do $2a$ in od $y = a$ do $3a$ (širina $a$, višina $2a$); tok $I_2$ teče po levi stranici navzdol, torej v nasprotni smeri urinega kazalca. Lega (2): pravokotnik od $x = 3a$ do $5a$ in od $y = 2a$ do $3a$ (širina $2a$, višina $a$); tok teče po spodnji stranici v desno, torej prav tako v nasprotni smeri urinega kazalca.]

**Solution.** Pretok v začetni in končni legi (negativen, ker polje $I_1$ kaže nasproti normali zanke):

$\phi_1 = -\dfrac{\mu_0 I_1\,2a}{2\pi}\ln\dfrac{2a}{a} = -2{,}77$ µWb, $\quad \phi_2 = -\dfrac{\mu_0 I_1\,a}{2\pi}\ln\dfrac{5a}{3a} = -1{,}02$ µWb

$A_m = I_2(\phi_2 - \phi_1)$

**Result:** $A_m = 7$ µJ

## no. 5 · resonance coupled coils transformer

Pri določeni krožni frekvenci je fazni kot dvopolnega vezja enak nič; $C = 10$ µF, $L = 5$ mH, $R = 1\ \Omega$. Kolikšna je takrat impedanca vezja?

[Slika: med sponkama je kondenzator $C$, vzporedno z njim pa zaporedna veja $L$ in $R$.]

**Solution.** $Y(\omega) = \mathrm{j}\omega C + \dfrac{1}{\mathrm{j}\omega L + R} = \dfrac{\mathrm{j}\omega\left(C((\omega L)^2 + R^2) - L\right) + R}{(\omega L)^2 + R^2}$

Fazni kot je nič, ko je $C((\omega' L)^2 + R^2) - L = 0$, torej $(\omega' L)^2 + R^2 = L/C$. Takrat je

$Y = \dfrac{R}{L/C} = \dfrac{RC}{L}, \quad Z = \dfrac{L}{RC}$

Informativno: $\omega' = \sqrt{1/(LC) - R^2/L^2} = 4467{,}66$ rad/s.

**Result:** $Z = 500\ \Omega$
