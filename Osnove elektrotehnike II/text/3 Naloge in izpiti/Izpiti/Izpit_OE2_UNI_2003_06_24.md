## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 24. junij 2003
 1. Skozi žico ravne zračne tuljave s 150 ovoji, dolžine 10 cm in premera 3 cm teče
 harmonični tok amplitude 2,5 A. Izračunajte efektivno vrednost gostote magnetnega
 pretoka v središču tuljave!
 2. Raven tokovodnik s tokom 400 A in
 pravokotna tokovna zanka s 150 ovoji ter
 tokom 0,2 A ležita v isti ravnini. Koliko dela
 opravi zunanja sila, da zavrti zanko okrog 400 A 150 0,2 A
 svoje osi za kot 45 °?
 20 cm 10 cm
 3. Bakren disk premera 40 cm se vrti s 3000
 obrati/minuto v homogenem magnetnem polju B
 gostote 10 mT. Smer magnetnega polja oklepa z
 osjo diska kot 60 °. Diska se dotikata dva
 drsnika: prvi na radiju 10 cm in drugi na radiju V
 20 cm. Kolikšno absolutno vrednost napetosti
 meri idealni voltmeter, ki je priključen med oba drsnika?
 4. Koaksialni kabel ima izolant dielektričnosti 4,5ε0 in izolacijske upornosti 2,3.1013 Ωm.
 Ob trenutku t1 = 0 s ga odklopimo od vira napetosti 50 kV. Ob katerem času t2 bo
 napetost med žilo in plaščem padla na nenevarnih 60 V?
 5. Izrazite impedanco dvopola, ki vključuje tuljavi
 idealnega transformatorja!
 N1
 R N2
Rešitve izpitnih nalog bodo dosegljive na naslovu http://torina.fe.uni-lj.si/oe. Rezultati pisnih izpitov in
razpored ustnih bo objavljen na straneh e-Študent.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 24. junij 2003
Rešitve
1. Za izračun gostote magnetnega pretoka
 v središču tuljave uporabimo enačbo
 µ0Ni
 Bz (T , t) = (cosβ1+cosβ2)
 2l
 Ni
 V središču tuljave velja:
 l β1 Z
 2ρ0
 cosβ=cosβ = ϕ
 1 2 T β2
 2 2
 2 l 4+ρ0
 Amplitudo gostote magnetnega
 l
 pretoka zapišemo kot:
 µ0NImax
 Bz,max(T ) = (2cosβ1)  4,5mT
 2l
 Efektivno vrednost določimo po enačbi:
 Bz,max(T )
 Bz,ef (T )=  3,2mT
 2
2. Delo zunanje sile je po velikosti enako delu magnetnih sil, vendar nasprotno predznačeno.
 Označimo z I1 tok v premem vodniku in z I2 tok v tokovni zanki z N ovoji. Označimo s φ1
 magnetni fluks skozi tokovno zanko v prvotnem
 ρ1
 položaju ter s φ2 magnetni fluks skozi tokovno NI2
 I1
 zanko v končnem položaju.
 Wzun = −NI2∆φ= −NI2(φ2 −φ1)
 ρ2
 Magnetni fluks skozi tokovno zanko v prvotnem
 položaju je enak
 ρ'1
 µI l ρ
 0 1 2 NI2
 φ= ln , l =20 cm I1
 1  
 2π ρ1
  
 Po zasuku tuljave pa je magnetni fluks skozi ρ '2
 tokovno zanko enak
 '
 µI l ρ 
 0 1 2
 φ2 = ln
  '
 2π ρ1
  
 pri čemer sta razdalji med robovi tuljave in vodnikom enaki
 2 2
 '
 ρ2 = 25cm+5 2 cm + 5 2cm
 ( ) ( )
 2 2
 '
 ρ1 = 25cm−5 2 cm + 5 2cm
 ( ) ( )
 Po vstavitvi razdalj v izraz za delo zunanje sile dobimo:
 '
 I l ρ ρ
 0 1 2 2
 W = −NI ∆φ= NI µ ln −ln  61µJ
 zun 2 2  '
 2π ρ1 ρ1
  
## p3
3. Zapišimo napetost, ki se inducira v radialni smeri diska med dvema radijema:
 rz
 K K
 K 2 2
 Uind = v × B ⋅dl = fπ rz − rn Bnor.
 ( ) ( )
 ∫
 rn
 (Anton. R. Sinigoj, Osnove elektromagnetike, Zgled 53.4, str. 345)
 Smer magnetnega polja oklepa z osjo diska kot ϕ=60 °. Inducirano napetost povzroča
 normalna komponenta gostote mag. pretoka Bnor. = Bcosϕ.
 Zapišimo absolutno vrednost napetosti, inducirane med priključkoma voltmetra :
 2 2
 Uind = fπ rz − rn Bcosϕ 23,6mV
 ( )
 −tτ
4. Odklop koaksialnega kabla obravnavamo kot praznjenje kondenzatorja: uC( t)=U 0e ;
 kjer predstavlja U0 začetno vrednost, na katero je bil priključen kabel, časovna konstanta
 pa je določena z izrazom τ= RC.
 Zapišimo izraz za kapacitivnost koaksialnega kabla:
 2πεl
 C =
 lnρ2 ρ1
 Z dualnostjo zapišimo tudi prevodnost oziroma upornost izolacije koaksialnega kabla:
 1 ρlnρ2 ρ1
 R = =
 G 2πl
 Po vstavitvi zadnjih dveh enačb v izraz za časovno konstanto dobimo: τ=ρε.
 2 2
 Z U označimo vrednost napetosti na koaksialnem kablu v iskanem trenutku t .
 −t2τ
 Zapišemo enačbo za praznjenje: U2 =U0e .
 Iz nje lahko določimo trenutek t 2:
 U 
 2
 t = −ρεln  6160s 1ura 43minut
 2  
 U0
  
5. Glede na oznake na skici zapišimo enačbe, ki veljajo za idealen transformator:
 N1 1
 U1 = nU2 = U I1 = − I2 I1
 2 ,
 N2 n
 Zapišimo Kirchoffova zakona:
 U U1 N1
 2
 I1 = I2 + in UVH =U1+U2
 R
 UVH
 Iz tega lahko izpeljemo:
 UVH =(n+ 1)U 2, U2 =(n+1)RI1
 U 2 R U2 N2
 VH
 ZVH = =(n+1) R
 I1
 I2
