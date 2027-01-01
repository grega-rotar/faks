## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 19. september 2005
 y
 T
 1. Vzdolž polkrožnega žlebu polmera 15 cm teče tok 30 A.
 Izračunajte vektor gostote magnetnega pretoka v točki T, ki se
 nahaja 30 cm nad žlebovim dnom! 0 x
 r0
 I
 2. Bakren disk premera 40 cm se vrti s 3000 obrati/minuto v
 homogenem magnetnem polju gostote 10 mT. Smer B
 magnetnega polja oklepa z osjo diska kot 60 °. Diska se
 dotikata dva drsnika: prvi na radiju 10 cm in drugi na radiju
 20 cm. Kolikšno absolutno vrednost napetosti meri idealni
 V
 voltmeter, ki je priključen med oba drsnika?
 2
 3. Dvodelno linearno toroidno jedro kvadratnega preseka 10 cm ,
 srednjega polmera 12 cm in relativne permeabilnosti 4000 ima na
 I=?
 zgornjem, vpetem delu, navitje s 15 ovoji. Najmanj kolikšen mora
 biti magnetilni tok I v navitju, da spodnji del jedra zaradi lastne
 3
 teže ne pade dol? (ρFe = 7.8 kg dm ).
 mg
 4. Kondenzator kapacitivnosti 2 µF ima med ploščama razmika t = 0 s
 0,1 mm dielektrik, katerega prebojna trdnost je 2 MV/m. Ob
 1 kV +_
 katerem času po vklopu stikala bo prišlo v kondenzatorju do
 2 µF
 preboja?
 100 Ω
 300 Ω
 5. O neznanem bremenu impedance Z2 vemo le to, da je V1 V2
 kapacitivnega značaja. Da bi določili njegovo impedanco, si
 pomagamo z merilnim vezjem, ki ga vzbuja harmonični vir
 R = 10 Ω Z2 = ?
 efektivne napetosti U = 24 V. Voltmetra, ki merita efektivno
 vrednost napetosti, izmerita U1 = 10 V in U2 = 16 V. Kolikšna U
 je impedanca Z2 neznanega bremena? ~
Rešitve so objavljene na naslovu http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 19. september 2005, rešitve
1. Žleb razdelimo na tokovne premice, ki vodijo tok
 y
dI =( I/π)dϕ. Od simetrale žlebu enako oddaljeni
 T
tokovni premici povzročata v točki T polji enake
 e x dBx
absolutne vrednosti; horizontalni komponenti sta enaki,
vertikalni pa nasprotni. Upoštevamo, da je središčni kot ϕ
dvakrat večji od obodnega kota. Zapišimo gostoto
magnetnega pretoka para tokovnih premic,
 x
 0
 µ0dI µ0Idϕ µ0Idϕ
dBx = 2 cos(ϕ/ 2) = = ,
 2 2 r
 2πr π (r cos(ϕ2)) π (2r0)
 r0
 j
in te delne prispevke integrirajmo (po polovičnem loku
žlebu); dobimo:
 π/ 2
 dj I
 µ0I µ0I
B=ex dBx =ex dϕ=ex =ex20µT.
 2
 ∫ ∫
 2πr0 0 4πr0 dI
 dI
2. Zapišimo napetost, ki se inducira v radialni smeri diska med dvema radijema:
 rz
 2 2
Uind = ( × B)⋅dl = fπ rz − rn Bnor.
 ∫ v ( )
 rn
(Anton. R. Sinigoj, Osnove elektromagnetike, Zgled 53.4, str. 345)
Smer magnetnega polja oklepa z osjo diska kot ϕ = 60 °. Inducirano napetost povzroča normalna
komponenta gostote mag. pretoka Bnor. = Bcosϕ.
Zapišimo absolutno vrednost napetosti, inducirane med priključkoma voltmetra:
 2 2
Uind = fπ rz − rn Bcosϕ 23,6mV.
 ( )
3. Gostota magnetnega pretoka na srednji gostotnici v toroidu je B = µ rµ0NI / 2πr0. Aproksimativno
 2 2
vrednost privlačne magnetne sile na spodnji del jedra določa izraz: Fm = 2(B / 2µ0)A = B A/µ0.
Najmanjšo potrebno vrednost toka I skozi navitje dobimo iz ravnotežne enačbe − ko je sila teže
spodnjega dela jedra enaka magnetni sili:
 2
 2
 B A µNI 2πr πr gρ
 r 0 0 Fe
ρ Feπr0 Ag = =µ0A  ⇒ I = ≅1.90 A.
 µ0 2πr0 Nµr µ0
  
4. Vezju med sponkama kondenzatorja priredimo Theveninovo nadomestno vezje. Napetost odprtih
sponk in notranja upornost vezja sta:
 1 kV
UT = 100 Ω=250 V, RT =100 Ω 300 Ω=75 Ω.
 (100+300) Ω
Napetost na kondenzatorju določa funkcija:
 − /(RTC)
u (t) =UT 1− e t
 ( )
Če ob času t1 izolant prebije, potem velja:
 −1/(RTC)
u (t 1) = Epreb.d =UT 1− e t ⇒
 ( )
 1
t1 = RTCln ≅241,4 µs.
 1− Epreb.d /UT
## p3
5. Nalogo rešimo s pomočjo kazalčnega diagrama: kazalec U1, R I
napetosti U1 na uporu je v fazi z bremenskim tokom I, kazalec
 2
napetosti U2 na bremenu kapacitivnega značaja pa za tokom I
zaostaja. Fazni kót ϕ impedance Z = R+Z2 določimo iz trikotnika U2, Z2
 U , Z
napetosti oziroma impedanc. Po kosinusnem izreku je
 2 2 2 D
cosϕ=(U +U1 −U2)/(2UU1)→ϕ≅−29 .Absolutna vrednost
impedance je Z =U /I =UR /U1 =24Ω. Impedanca neznanega
bremena jeZ2 =Z −R≅(11− j11,6)Ω.
