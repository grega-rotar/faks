## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 1. julij 2009
 1. Vodnika polmera r = 3 mm, dolžine l = 80 m in medosne r
 r
 razdalje d = 20 mm vodita tok I = 70 A. Izračunajte magnetni
 I I
 pretok med njunima osema.
 d
 2. Raven vodnik s tokom I1 = 3 kA in tuljavica z N = I1
 50 ovoji na obroču premera d = 10 cm ter tokom I2
 r
 = 100 mA ležita na isti ravnini. Središče tuljavice
 I2
 je od vodnika oddaljeno za r = 13 cm. Izračunajte
 d
 magnetno silo na tuljavico.
 N
 3. Navitje elektromagneta je priključeno na vir harmonične
 napetosti. Podatki strukture so: u = Um sin (ωt), Um = 120 V, ω
 = 400 s−1, N = 200 in S = 3 (dm)2. Izračunajte poprečno ~
 N
 magnetno silo na kotvo. Upornost navitja in stresanje
 magnetnega polja ob režah sta zanemarljiva.
 S
 4. Ob času t0 izklopimo stikalo. Koliko dela opravi vir med
 R1 R2
 prehodnim pojavom? Podatki elementov vezja so sledeči:
 +_
 Ug = 12 V, R1 = 50 Ω, R2 = 100 Ω in C = 40 μF. C
 Ug
 t0
 5. Trifazno breme je priključeno na simetričen trifazni L R
 I1
 sistem. Efektivna vrednost fazne napetosti je Uf = 230
 V. Upornosti so R = 50 Ω, lastne induktivnosti so L =
 M
 L R
 30 mH in absolutne vrednosti medsebojnih I2
 induktivnosti so M = 15 mH. Pri tako označenih tokih
 so vse medsebojne induktivnosti negativne. M M
 L R
 Izračunajte delovno moč trifaznega bremena. I3
Rešitve bodo objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 1. julij 2009, rešitve
1. Magnetni pretok med osema simetričnega dvovoda določata dva enaka prispevka, ki sledita iz
integracij gostote magnetnega pretoka posameznih tokov med osema vodnikov:
 r d
 ⎛ μI μI ⎞ μIl⎛1 d⎞
 0 0 0
φ=2⎜ ρldρ+ ldρ⎟= +ln ≅5,37 mV ⋅s.
 2 ⎜ ⎟
 ∫ ∫
 0 2πr r2πρ π ⎝2 r⎠
 ⎝ ⎠
2. Glede na označene toke deluje magnetna sila na tuljavico vertikalno navzgor, številsko pa ustreza
produktu toka I2, števila ovojev N in negativnega odvoda pretoka po oddaljenosti r polja ravnega
tokovodnika skozi ovoje tuljave:
 2 2
 ⎛ ⎞
 dφ d 2 2 r− r −( d / 2)
Fm = −NI2 = −NI2 μ0 I1 r− r − ( d/ 2) =μ0NI1 I2 ⎜ ⎟≅1,57 mN.
 ( ) 2 2
 dr dr ⎜ ⎟
 r − ( d/ 2)
 ⎝ ⎠
3. Iz napetosti vira in indukcije sledi u = Nφ′, od tu pa harmonična fluks in gostota magnetnega
pretoka v režah: φ= −(Um /ωN)cosωt, B = −(Um /ωNS)cosωt. Poprečna sila na kotvo je
 2 2
 B Um
F =2 S = 2 2 ≅29,8 N.
 2μ0 2μ 0ωN S
4. Pred izklopom stikala je napetost na kondenzatorju 8 V; določata jo upornosti uporovnega delilnika.
Po izteku prehodnega pojava se ta še dodatno naelektri; njegova napetost doseže vrednost 12 V. V
času prehodnega pojava pridobita plošči kondenzatorja naboja ± C(12 V − 8 V) in skozi vir napetosti
12 V steče naboj C(4 V). Vir opravi delo C(4 V)⋅(12 V), kar znese 1,92 mJ.
5. Ker je trifazno breme simetrično in je simetričen tudi sistem napetosti, je vozlišče vej na potencialu
nič voltov. Za prvo vejo zapišemo napetostno enačbo, −U1 + RI1 + jωLI1 − jωM I2 − jωM I3 =0, in v
njej upoštevamo še vozliščno, I1 +I2 +I3 =0, pa dobimo: −U1 +(R+ jω(L+M )I1 =0. Delovna
 2 2
 U U1
 1
moč trifaznega bremena je P=3R =3R ≅ 2940 W.
 2 2 2
 R+ jω(L+M) R +ω(L+M)
