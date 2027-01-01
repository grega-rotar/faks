## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit, 17. 6. 2021
 1. V ravnino postavimo 2 koncentrični, ozki in tanki tuljavi
 polmerov 𝑎 = 1 m, 𝑏 = 2 m, naviti v isto smer, vsaka z
 𝑁 = 100 ovoji žice. V notranji tuljavi je tok 𝐼𝑎 = 1 A.
 Kolikšen mora biti tok 𝐼𝑏v zunanji tuljavi, da bo v točki
 𝑇𝑐, ki leži na osi tuljav in je 𝑐 = 1 m oddaljena od
 ravnine tuljav, gostota magnetnega polja 𝑩 = 0 T?
 𝑎
 2. Dva prevodna diska polmerov 𝜌1 = 𝑎 = 1 m in 𝜌2 =
 2
 sta položena drug ob drugega v isto ravnino tako, da se
 brez drsenja dotikata. Vsak okoli svoje osi se vrtita v
 homogenem magnetnem polju jakosti 𝐵 = 1 T, ki vpada
 pravokotno na ravnino diskov. Večji disk se vrti s
 hitrostjo 𝑛1 = 100 vrtljajev na minuto. Izračunajte
 inducirano napetost med osema diskov.
 3. Na okroglo linearno feromagnetno jedro preseka 𝑆 =
 4 cm2 je navitih 𝑁 = 200 ovojev žice. V jedru je zračna
 reža dolžine 𝛿 = 1 mm. Navitje je priključeno na
 harmonični vir toka 𝑖 = 1,24 ⋅ sin(400𝑡) A. Izračunajte
 povprečno silo s katero se konca jedra v zračni reži
 privlačita med sabo, če zanemarite ohmsko upornost
 navitja in magnetno upornost jedra.
 4. Trikotno oblikovana žica enakomerno rotira s krožno
 frekvenco 𝜔 = 25 rad/s v homogenem magnetnem
 polju gostote 𝐵 = 200 mT (smer magnetnega polja je
 pravokotna na smer vrtenja). Kolikšna delovna moč se
 troši na bremenu, ki je priklopljeno med koncema žice?
 R = 2 Ω, L = 40 mH, a = 10 cm, b = 12 cm
 5. Določite odčitek idealnega voltmetra, ki kaže efektivno
 vrednost napetosti če so bremena, ZA = −j Ω, ZB = 0,5 Ω
 in ZC = 1 Ω priključena na simetrični pozitivni trifazni
 sistem 230/400 V.
Rezultati bodo objavljeni v sistemu Studis
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
Izpit, 17. 6. 2021, rešitve
1. Polje v točki 𝑇𝑐:
 𝑎2 𝑏2
𝐵z(𝑇𝑐) = 𝜇0𝐼1𝑁1( (
 2 3⁄2) + 𝜇0𝐼22𝑁2 3⁄2) = 0
 (𝑎2 + 𝑐2) (𝑏2 + 𝑐2)
 ⁄
 3 2
𝐼2 = −𝐼1𝑁1(𝑎2(𝑏2 + 𝑐2)
 ⁄ ) = −0,99 A
 𝑁2 𝑏2(𝑎2 + 𝑐2)3 2
 100
2. Če se večji disk vrti s frekvenco 𝑓1 = 60 vrtljajev na sekundo se desni vrti s frekvenco 𝑓2 = 2𝑓1 =
200
60 vrtljajev na sekundo v obratni smeri od levega.
V disku 1 se med osjo in obodom diska inducira napetost (glej Faradayev generator) 𝑈1 = π𝑓1𝐵𝑎2, v
 2
 𝑎 1
 = −
disku 2 se med osjo in obodom inducira napetost 𝑈2 = −π𝑓2𝐵(2)
 2 π𝑓1𝐵𝑎2.
 3
Napetost med osema 𝑈 = 𝑈1 −𝑈2 =
 2 π𝑓1𝐵𝑎2 = 7,9 V.
 𝑁2 𝑁2𝜇0𝑆
3. Če zanemarimo magnetno upornost jedra je induktivnost jedra z režo 𝐿 = =
 𝑅𝛿 𝛿
 ∂𝑊m 1 d𝐿 𝑖2𝑁2𝜇0𝑆 𝐼2 sin2 𝜔𝑡 𝑁2𝜇0𝑆
Velikost sile v reži je 𝐹 = = −
 ∂𝛿 = 2d𝛿𝑖2 = − 2 𝛿2 2 𝛿2 .
 𝐼2𝑁2𝜇0𝑆
Povprečna vrednost sile v reži je 𝐹 = − = −7,8 N. Konca jedra se torej privlačita s
 4 𝛿2
povprečno silo 7,8 N.
4. Izrazimo inducirano napetost zaradi kroženja trikotne zanke
 d𝛷 d 𝑎𝑏
 𝑢𝑖 = −
 d𝑡 = −d𝑡 (𝐵𝐴 cos(𝜔𝑡)) = 𝜔𝐵𝐴 sin(𝜔𝑡), 𝐴 = 2 ,
nato izrazimo kompleksor napetosti 𝑈 = j𝜔𝐵𝐴
Impedanca bremena je 𝑍 = 𝑅 + j𝜔𝐿 = (2 + j) Ω
 ∗
 1 1 𝑈 1|𝑈2| 1(𝜔𝐵𝐴)2
Izračunamo navidezno moč 𝑆 = = = (180 + j90)μVA
 2 𝑈 𝐼∗ = 2 𝑈 (𝑍) 2 𝑍∗ = 2 2−j
Delovno moč izrazimo kot 𝑃 = 𝑅𝑒{𝑆} = 180 μW
5. Izrazimo tokove IA=YA(UA-V0), IB= YB(UB-V0) in IC= YC(UC-V0) in upoštevamo IA+IB+IC=0 in
 𝑌A 𝑈A+𝑌B 𝑈B+𝑌C 𝑈C
dobimo 𝑉0 = ,
 𝑌A +𝑌B+𝑌C
Rezultati bodo objavljeni v sistemu Studis
## p3
1 1 1
𝑌A = = j S, YB = = 2 S, 𝑌C = = 1 S ,
 𝑍A 𝑍B 𝑍C
𝑈A = 230ej90° V = j230 V, UB = 230e−j30° V = 230(√3 /2 − j 1/2) V, 𝑈𝐶= 230e−j150° V =
230(−√3 /2 − j 1/2) V
𝑉0 = 𝑌A 𝑈A + 𝑌B 𝑈B + 𝑌C 𝑈C = (−43,7 − j100,4) V
 𝑌A + 𝑌B + 𝑌C
|𝑉0| = 109,5 V
Rezultati bodo objavljeni v sistemu Studis
