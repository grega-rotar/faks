## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 Izpit, 15.6.2000
1. Določite gostoto magnetnega pretoka v izhodišču
 koordinatnega sistema, ki jo povzroča tok I=8A v
 vodniku, ki je oblikovan kot kaže skica ! (r0=2cm,
 ϕ0=450)
2. Magnetni pretok skozi tuljavo s 500 ovoji se
 spreminja kot je prikazano na sliki. Narišite potek
 inducirane napetosti v tuljavi in izračunajte njeno
 efektivno vrednost! (Perioda signala je 3ms.)
 1 2 3 4 t[ms]
3. Določite povprečno magnetno silo, s katero
 vleče polje kotvo k jedru, ki je vzbujano s
 harmonično napetostjo 50 Hz, če sta magnetna
 upornost železa in navitja zanemarljivi!
 (Ueff=20V, A=20 cm2, N=100)
4. Na podano vezje neznane induktivnosti L je priključen L
 harmoničen generator u(t)=Um.cos(ωt). Določite
 induktivnost L tako, da bo imelo vezje ohmski karakter in
 določite delovno moč vezja pri teh pogojih! (Um=20V, C
 ω=1000 rad/s, R=125Ω, C=6µF)
 R
 (10+j10)W
 A
5. Za koliko (W) se spremeni delovna moč na bremenu v
 fazi A, če pride do prekinitve faznega vodnika v fazi C!
 (10+j10)W
 (UA=230.e-j0 V) B
 (10+j10)W
 C
## p2
REŠITVE IZPITA IZ OSNOV ELEKTROTEHNIKE II (UNI),
 15.6.2000
1. Prispevek tokovih poltrakov je dvakraten prispevek polovice tokovne
 premice, ki mu dodamo še prispevek dela tokovne zanke: 4. Iz pogoja, da mora biti imaginarni del impedance vezja enak nič določimo
 induktivnost tuljave, moč, ki se troši v vezju pri resonančnih pogojih pa je
 π π
!" " " ( + ) " "
 1 µ0I µ0I µ0I  3π −4
 2 4 le na realnem delu impedance:
B = −1z .2. −1z . = −1z . 1+ = −1z .1,74.10 T
  
 2 2πr0 2π 2r0 2πr0  8  1 −3
 YRC = + jωC =(8+ j6).10 S
 R
 1 R R 1− jωRC
 ( )
2. Ker je potek magnetnega pretoka odsekoma linearna funkcija, lahko Z = = = =(80− j60)Ω
 RC 2
 izračunamo odvode iz razmerja končnih diferenc: YRC 1+ jωRC 1+ ωRC
 ( )
 dΦ ∆Φ
 ui = −N = −N Z = jωL + (80 − j60)Ω
 dt ∆t
 −3 Im Z =0 ⇒ ωL=60Ω;L=60mH
 0,5.10 0 [ ]
  − 
 ui (t<1ms) = −500 3 = −250V 2
  − 
 10 −0
   2  1   20  1
 P=Re S =U .Re = . =2,5W
 [ ]  *  
 ui(1ms < t < 2ms) = 0V
 Z 2 80
    
 −3
  0−0,5.10 
 ui(2ms < t < 3ms) = −500 3 3 = 250V
  − − 
 3.10 −2.10
  
 1 2 −3 2 −3 2 2 5. V začetku imamo simetrično breme, s potencialom zvezdišča enakim nič,
 Uef = . (250) .10 + (250) .10 = . (250) ≅ 204 V
 −3 ( ) ( )
 3.10 3 po prekinitvi vodnika C pa spremenjeno vezavo bremena:
 2 * 2  1 
3. Potrebno je določiti fluks, ki se inducira v jedru zaradi vzbujanja, iz fluksa P1 = Re Sb =UA.ReYb =230 .Re = 2645W
 [ ]  
  
 10+ j10
 gostoto magnetnega pretoka in nato silo:  
 t 2
 dΦ(t) Um Um  
 2 230. 3
u (t)=Um.cos(ωt)= N. ⇒ Φ(t)= cos(ωt ).dt = .sin(ωt)
 P2 = I .Re Zb =  .Re 10+ j10 =1983,75W
 ∫ [ ] [ ]
 dt N ωN  
 0 20+ j20
  
 Φ(t) Um
 P2 −P1 = −661,25W
B (t)= = .sin(ωt)
 A ωNA
 2
 1 B (t ).2A
F (t)= .
 2 µ0
 2
 Bef .A U 1
 m
F = ;Bef = . = 0,318T
 µ0 ωNA 2
 2 4
 −
 0,318 .20.10
 ( )
F = =161,3N
 −7
 4π10
