## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
Izpit, 31. januar 2019
1. Tokovodnik s tokom 𝐼 = 5 A je oblikovan v polzanko s
 polmerom 𝑎 = 8 cm, kot je prikazano na sliki. Določite
 absolutno vrednost vektorja gostote pretoka 𝐵 v točki 𝑇.
2. Feromagnetno jedro permeabilnosti 𝜇r = 750 in srednje
 dolžine 𝑙sr = 40 cm ima zračno režo širine 𝛿 = 2 mm. Na
 tuljavo z 𝑁 = 500 ovoji priključimo tok 1 A. Določite
 magnetno energijo, ki se akumulira v zračni reži. Presek jedra je
 kvadratne oblike in ima površino 𝐴 = 4 cm2. Stresanje polja ob
 zračni reži zanemarite.
3. Kolikšno efektivno vrednost meri idealni
 voltmeter v pravokotni prevodni zanki,
 če ob njej leži tokovodnik s tokom
 𝑖(𝑡) = 1000 sin(400 s−1𝑡) A?
4. Določite induktivnost tako, da bo vezje pri frekvenci 𝑓 = 10 kHz
 v resonanci (fazni kot med tokom in napetostjo je 0°).
 (𝐶 = 100 nF, 𝑅 = 5 Ω)
5. Določite elemente Theveninovega nadomestnega
 vezja za vezje na sliki. Kolikšna je največja možna
 delovna moč, ki se lahko troši na bremenu?
 (𝐼g = 4 A, 𝑅 = 5 Ω, 𝐿 = 10 mH, 𝜔 = 500 s−1)
Rezultati izpita bodo objavljeni na Študijskem informacijskem sistemu: https://studij.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
Izpit, 31. februar 2019, rešitve
1. Strukturo razdelimo na tri dele: polovico tokovne zanke in dva poltraka. Izračunamo
gostote magnetnega pretoka za vsak del posebej. Ker imajo vsi vektorji enako smer, jih lahko
seštejemo.
 𝜇0𝐼
 𝐵1 = 1
 22𝑎
 𝐵2 = 𝐵3 = 𝜇0𝐼
 4𝜋𝑎
 𝐵 = 𝐵1 + 𝐵2 + 𝐵3 = 𝜇0𝐼
 4𝑎 (1 + 𝜋2) = 32,14 μT
2. Iz Amperovega zakona izračunamo gostoto pretoka v jedru in v reži.
 𝐵
 𝛿
 𝑁𝐼 = 𝐻Fe𝑙sr + 𝐻0𝛿 = 𝑙sr + 𝐵
 𝜇0𝜇r 𝜇0
 𝑁𝐼 𝐵2
 𝐵=
 𝑙sr 𝛿 = 0,25 T → 𝑤0 = 1
 2𝜇0
 +
 𝜇0𝜇r 𝜇0
 𝑊 = 𝑤0𝐴𝛿 = 20 mJ
3. Pretok skozi zanko določimo z enačbo:
 𝜙 = 𝜇0𝑖(𝑡) ⋅ 0,6 mln 60 cm
 2𝜋 20 cm
Inducirano napetost zapišemo kot odvod pretoka po času.
 ln(3) ⋅ 1000 A ⋅ 400 s−1 ⋅ cos(400 s−1𝑡)
 𝑢i = −d𝜙
 d𝑡 = 𝜇0 ⋅20𝜋,6 m
 = 52,7 ⋅ cos(400 s−1𝑡) mV
Voltmeter prikazuje efektivno vrednost napetosti. Napetost, ki jo zmerimo z voltmetrom je
 𝑢𝑖
torej 𝑈 =
 √2 = 37,3 mV.
4. Zapišemo impedanco celotnega vezja:
 j𝑅(𝑋𝐿 −𝑋𝐶)
 𝑍 =
 𝑅 + j(𝑋𝐿 − 𝑋𝐶) = 𝑅(𝑋𝐿 −𝑅2𝑋+𝐶)2( 𝑋+𝐿 j−𝑅2𝑋(𝐶𝑋)𝐿2−𝑋𝐶)
Velja da je Im{𝑍} = 0 in iz te zveze izračunamo induktivnost tuljave:
 𝑅2(𝑋𝐿 −𝑋𝐶) = 0
 1
 𝑋𝐿 = 𝑋𝐶 → 𝐿 =
 𝜔2𝐶 = 2,5 mH
5. Theveninovo nadomestno upornost izračunamo iz vzporedne vezave upora in tuljave:
 j𝜔𝐿𝑅
 𝑍th =
 𝑅 + j𝜔𝐿 = (2,5 + j2,5) Ω.
Theveninov nadomestni napetostni vir pa določimo iz Ohmovega zakona:
 𝑈th = 𝐼g𝑍th = (10 + j10) V.
Po teoremu o maksimalnem prenosu moči velja:
 2
 2
 𝑃max = 𝑈th = (10√2 V)
 8𝑅th 8 ⋅2,5 Ω = 10 W.
