## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 29. januar 2007
 i1
 1. Vodniki trifaznega sistema leže v razmaku a =10 cm. Toki v njih so:
 i ( t) I cos( t), i ( t) I cos( t 2π /3) i ( t) I cos( t 2π /3); b
 1 = 0 ω 2 = 0 ω− in 3 = 0 ω+ a a
 −1 T
 I =100 A,ω=100π s .Določite vektor gostote magnetnega pretoka B v Y
 0
 b b
 točki T ob času t0 =0 s. a
 i2 i3 X
 2. Elektron vstopi s hitrostjo v0 =880 km/s v območje homogenega B
 magnetnega polja. Določite gostoto B magnetnega pretoka v tem
 območju, če elektron izstopi iz njega na višini h =1 mm. Masa
 h
 − −19
 elektrona je m9,11 ⋅10 31 kg, njegov naboj pa Q  −1,6⋅10 C.
 v0
 Q,m
 3. Dolg vodnik in krožni ovoj (a =10 cm, c =16 cm)iz žice premera 2b =1 mm ležita v isti
 ravnini. Induktivnost ovoja določa izraz L ≅ µ0a(ln(8 a / b) − 7/ 4), = ?
 I2 2b
 2 2
 medsebojno med vodnikom in ovojem pa izraz M ≅µ c− c −a . a
 0
 ( )
 I1
 Tok skozi vodnik je harmoničen (frekvence 1 MHz) in mu pripada
 kazalec I 1 =5 A. Določite kazalec I2 induciranega toka v ovoju, če je
 c
 električna upornost ovoja veliko manjša od reaktance ovoja.
 2
 4. Jedro dolžine ls = 2 m in prereza A = 20 cm ima zračno režo
 A
 širine δ=0,2 mm. Aproksimativni izraz za začetno krivuljo ls
 magnetenja jedra je B=K H, K =0,06 T⋅ m/A. Pred d
 priključitvijo vira je bilo jedro razmagneteno. Koliko energije je
 vir oddal za magnetenje, da se je v reži dosegla gostota 0,9 T?
 Stresanje polja ob reži je zanemarljivo.
 5. Kolikšen je faktor magnetnega sklopa k med tuljavama, če je
 Ief.=10 A
 efektivna vrednost izhodne napetosti Uef. = 200 V?
 U
 −1
 w = 400 s
 k = ?
 −7 V s
µ0 = 4π ⋅10 Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
 A m
100 mH
100 mH
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 29. januar 2007
Rešitve
1. V enakostraničnem trikotniku je b=a/ 3. Vektor gostote pretoka B v T
 i1
določimo s superponiranjem prispevkov treh polj, katerih referenčne smeri
 B2 b
opredeljuje desno pravilo (v našem primeru kotα , α= π/6):
 a
 a a
B(T , t)=B1(T , t)+B2(T , t)+B3(T , t) B1
 T
 µ0 b b
 Y
 = i1 (t)ex+i2 ( t)(−exsinα+eycosα)+i3 (t )(−exsinα−eycosα) .
 ( )
 2πb
 a a
 i2 i3 X
Vrednosti tokov ob času t 0 = 0 s so: i1 ( t0)= I0 in i2 ( t0) =i3 ( t0)= −I0 / 2,
 B3
 3µ0 I0 3 3µ0 I0
zato je B(T , t0)=ex =ex ≅ex520 µT.
 4πb 4πa
 B
2. V območju homogenega magnetnega polja se giblje elektron po krožnici
polmera r =mv Q B. Višina h, na kateri elektron izstopi iz tega območja, h
 0 / r
 v0
je potemtakem enaka premeru kroženja: h=2r =2mv0/ Q B. Od tu sledi
 Q,m
iskana gostota: B=2mv0/ Q h≅10 mT.
3. Lastno induktivnost ovoja in medsebojno med vodnikom in ovojem izračunamo iz podanih izrazov:
L ≅ 707 nH in M ≅ 44,1 nH. Zančna enačba ovoja upornosti R se glasi: RI2 + jωLI2 + jωM I1 =0;
ker pa je rečeno, da je RωL,je I2 ≅−I 1M /L≅−312 mA.
4. Ob zanemaritvi stresanja polja sta doseženi gostoti v reži in jedru enaki:B0 =0,9 T. Energijski
 3
 B0 B0 Al B
 2 s 0
vložek za magnetenje jedra je WFe = Als wFe = Als H dB= Als (B /K) dB= =0,27 J,
 2
 ∫0 ∫0
 3K
 2
akumulirana energija v polju reže pa je W0 = Aδw0 = AδB0 /(2µ0)≅0,13 J. Obe energiji da vir:
W =WFe +W0 ≅0,4 J.
5. Kazalec napetosti odprtih sponk je U = jωM I ⇒ Uef. =ωMIef. ⇒ M =Uef. /(ωIef.) = 50 mH. Iz
zveze med medsebojno in lastnima induktivnostma sledi faktor sklopa: k =M L1L2 =0,5.
