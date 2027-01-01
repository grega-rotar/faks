## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 26. junij 2001
1. S kolikšno magnetno silo se odbijata 30 metrov dolga bakrena
 vodnika dvovoda, ki vodita tok 80 A? Zgornji vodnik je
 10 cm
 krožnega prereza, spodnji pa je tanek trak.
 10 cm 10 cm
 2
2. Dvodelno linearno toroidno jedro kvadratnega preseka 10 cm ,
 srednjega polmera 12 cm in relativne permeabilnosti 4000 ima na
 I=?
 zgornjem, vpetem delu, navitje s 15 ovoji. Najmanj kolikšen mora
 biti magnetilni tok I v navitju, da spodnji del jedra zaradi lastne teže
 3
 ne pade dol? (ρFe = 7.8 kg dm ).
 mg
3. Določite poprečno moč na uporniku upornosti 10Ω, če skozi njega teče tok i ( t) A =2−
 -1 -1
 −1.5sin (400 s )t +0.5cos (1200 s ) t ! Kolikšna je efektivna vrednost tega toka?
 ( ) ( )
4. Kolikšen mora biti faktor magnetnega sklopa med
 Ief.=10 A
 220 Vef.
 tuljavama, da bo žarnica pravilno napajana? -1
 ω =400 s 40 W
 k=?
5. Dva enofazna motorja s podatki: P1 =1.5 kW, cosϕ1 = 0.6 in P2 = 2 kW, cosϕ 2 = 0.8,
 priključimo (vzporedno) na omrežno napetost 220 Vef. 50 Hz. Določite vrednost
 kompenzacijskega kondenzatorja, ki v celoti kompenzira jalovo moč obeh porabnikov
 skupaj!
100 mH
100 mH
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 26. junij 2001
Rešitve
1. Najprej izberimo koordinatni sistem (glej sliko). Če Y
 zgornji vodnik zamenjamo s tokovno premico, ki leži v osi
 I
 tega vodnika in ki vodi enak tok kot sam vodnik, se
 ρ1 ρ2
 magnetno polje v točkah spodnjega vodnika ne bo
 a/2
 spremenilo. Zato se ne bo spremenila niti odbojna ϕ2
 ϕ1 I
 magnetna sila med vodnikoma. Ta sila je vzajemna in zato
 je vseeno ali izračunamo silo na zgornji vodnik (tokovno X
 premico) ali spodnji. Bolj enostavno je določiti silo na a/2 a/2
 tokovno premico (ker ni treba integrirati diferencialne prispevke k sili), ampak moramo
 poznati izraz za vektor gostote magnetnega pretoka v okolici tokovnega traku:
 µ0Kz µ0Kz ρ1
 Bx = (ϕ1 −ϕ2) , By = ln , kjer je Kz = I a ploskovni tok traku. Vektor BK
 2π 2π ρ2
 K I I
 K µ0 K µ0
 v osi tokovne premice je potemtakem B =ex π4−3π4 = −ex , velikost sile
 ( )
 2πa 4a
 na tokovno premico pa je:
 2
 µ0I l −7 2
 F = BIl = = (π⋅10 Vs Am) ⋅(80 A) ⋅30 m 20 cm  0.302 N
 4a
2. Privlačna magnetna sila med obema deloma jedra, ki sta staknjeni na dveh mestih s
 2 2
 2 B B A
 presekom A =10 cm , je Fm = 2A = . Gostoto B določimo iz pretoka φv jedru:
 2µ0 µ0
 B =φ A; φ= NI R m . Število ovojev navitja N =15 in magnetna upornost jedra
 2πr0
 Rm = , kjer je r0 =12 cm srednji polmer jedra, µ r = 4000 pa relativna
 µ 0µrA
 NIµ 0µrA
 permeabilnost jedra. Pretok je torej φ= , magnetna sila pa
 2πr0
 2 2 2 2
 φ N I µ 0µr A
 Fm = = . Da spodnji del jedra ne pade dol, mora biti magnetna sila
 2 2
 µ0A 4πr0
 najmanj enaka njegovi lastni teži: Fm =mg; m =ρ V kjer je V volumen spodnjega dela
 Fe ,
 jedra: V =πr A Zdaj izenačimo izraza za magnetno in težnostno silo:
 0 .
 2 2 2 3 3
 N I µ 0µr A 4πr0 gρFe
 =ρ πr Ag ⇒ I= 1.90 A
 2 2 Fe 0 2 2
 4πr0 N µ µ
 0 r
3. Lahko si predstavljamo, da je upornik R =10Ω priključen na vzporedno vezavo treh
 -1 -1
 tokovnih virov s toki 2 A, −(1.5 A)sin (400 s )t in (0.5 A)cos (1200 s ) t . Ker so
 ( ) ( )
 viri med seboj nekoherentni, je poprečna oz. delovna moč P na uporniku enaka
 vsoti moči, ki bi jih na njem ločeno povzročali posamezni viri:
 2 2 2
 P = (10 Ω) (2 A) +(1.5 A) 2+(0.5 A) 2 =52.5 W
  
 Efektivna vrednost toka je od tu:
 P
 Ief.= = 2.29 A
 R
## p3
4. Vsota napetosti na žarnici in napetosti na desni
 Iz
 tuljavi je enaka nič:
 Rz
 Ig -1 L L Uz
 U + jωLIz + jωM Ig = 0 ; M = k L ⋅L = kL P =
 z ω=400 s z 40 W
 2
 Iz = Uz Rz ; Rz = Uz, ef. Pz =1210 Ω
 M
 Uz 1+ jωL Rz = −I g jωkL ⇒ Uz 1+ jωL Rz = −I g jωkL ⇒
 ( ) ( )
 2
 2 Uz, ef. 1+ ωL Rz
 ( )
 Uz, ef. 1+ (ωL Rz ) = Ief.ωkL ⇒ k =  0.55
 Ief.ωL
5. Jalova moč QC na kondenzatorju mora biti ravno nasprotna jalovi
 moči obeh motorjev skupaj: QC = −(Q1+Q2).
 Z1 Z2
 2 * 2 Q C
 C
 QC = Im Uef.( jωC) = −ωCUef. ⇒ C = −
 { } 2
 ωUef.
 Q1 = S1sinϕ1 ; S1 = P1 cosϕ1 ; Q1 = P1tgϕ1 , Q2 = P2tgϕ2
 QC = −(P1 tgϕ1 +P2 tgϕ2) = −3.5 kVAr ; C  230 µF
Uef.=220 V
