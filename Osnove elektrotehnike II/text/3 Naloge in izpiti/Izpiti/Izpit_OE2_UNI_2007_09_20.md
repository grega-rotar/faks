## p1
OSNOVE ELEKTROTEHNIKE II (UNI)1
izpit, 20. september 2007
 1. Vzdolž dvovoda s tokom I = 100 A Φ= ?
 se razteza pravokotno oblikovan trak
 30 cm
 (žleb) dolžine l = 20 m. Izračunajte
 magnetni pretok Φskozi trak.
 I
 I
 20 cm 40 cm 20 cm
 2. Trikotna zanka, ki je iz žice z upornostjo 2 Ω in ima površino 10 cm2, se nahaja v homogenem
 in harmonično spreminjajočem magnetnem polju frekvence 100 Hz, katerega gostota ima
 amplitudo 10 mT. Ravnina zanke oklepa z gostotnicami magnetnega polja kot 30°. Izračunajte
 amplitudo toka v zanki, če je pojav samoindukcije zanemarljiv.
 A
 3. Na linearnem feromagnetnem jedru z relativno
 ls
 permeabilnostjo 1000, srednjo dolžino ls = 0,3 m in S
 presekom A = 4 cm2 je navitje s 100 ovoji in
 upornostjo 10 Ω. Izračunajte vrednost toka v navitju 12 V
 1ms po vklopu stikala S.
 k = 0,8
 j20 Ω j20 Ω
 4. Izračunajte amplitudo napetosti na idealnem voltmetru.
 20 0 V −j20 Ω V
 10 Ω
 ZA
 5. Trifazno breme z impedancami ZA = 20 Ω in ZB = ZC = 20ej60° Ω A
 je priključeno na simetričen trifazni sistem medfaznih napetosti
 ZB
 3×400 V. Določite kompleksno moč bremena z impedanco ZA. B
 ZC
 C
1 Rešitve bodo objavljene na naslovu http://torina.fe.uni-lj.si/~oe
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 20. september 2007, rešitve
1. Za magnetni pretok polja ravnega tokovodnika skozi vzporeden trak sta pomembni oddaljenosti
robov traku do tokovodnika. Pri danem traku sta (za vsak tokovodnik) ti razdalji enaki 60 in 20 cm.
Iskan pretok oblikujeta dva enaka prispevka, zato je
 µ0Il 40+20
Φ=2 ln ≅879 µWb.
  
  2π 20 
2. Harmonično spreminjajočo gostoto magnetnega pretoka podaja zapisB (t)=Bmcos(ωt), kjer sta
 −1
Bm =0,01 T in ω= 2πf =200π s . Zaradi poševne lege (30°) je pretok skozi zanko prepolovljen:
 −3 2
Φ(t) = AB(t)sin(30°) = AB (t)/ 2; A =10 m je površina zanke. Inducira napetost v zanki je
harmonična, uind. = −dΦ(t)/dt = (ωAB ) in(ωt), in takšen je tudi induciran tok, ki je pri
 m / 2 s
zanemarljivi samoindukciji določen z i ≅ uind. /R, če je R = 2 Ω električna upornost zanke:
i≅(ωAB R)sin(ωt). Izraz v oklepaju določa iskano amplitudo toka:Im ≅ωAB R≅1,57 mA.
 m / 2 m / 2
3. Induktivnost navitja s feromagnetnim jedrom določata število ovojev in magnetna upornost jedra
 2 2
(permeabilnost, presek in sredna dolžina):L = N /Rm =µ rµ0N A /ls ≅16,8 mH. Upornost navitja je
podana:R =10 Ω. Nadomestno vezje navitja z jedrom oblikuje zaporedna vezava upora upornosti R in
tuljave induktivnosti L. Izraz za tok i skozi zaporedni RL člen po vklopu (t =0 s) na enosmerni vir
 −t/τ
napetosti (U) je znan; določa ga funkcija i (t)=(U /R) 1−e , kjer je τ= L/R časovna konstanta.
 ( )
 12 V −0,001/0,00168
Ob času 1ms po vklopu je tok skozi navitje sledeč:i(1 ms)= −e ≅539 mA.
 ( )
 10 Ω 1
4. Idealni voltmeter predstavlja odprte sponke; tok skozi njega je enak nič in zato ni povratnega vpliva
desne tuljave na levo. Aktivna je torej le leva zanka; kazalec toka v njej določa zančna enačba:
20 V=(j20− j20+10) Ω⋅I ⇒ I =2 A. Kazalec napetosti voltmetra je enak vsoti kazalcev napetosti
desne tuljave in kondenzatorja: UV = jk 20 Ω⋅20 Ω⋅I − j20 Ω⋅I =(j16− j20) Ω⋅I = −j8 V.
Amplituda napetosti, ki jo meri voltmeter, je torej 8 V.
 ZA
 A
5. Oblikujmo zančna toka J1 in J2 in zapišimo napetostni enačbi zank:
 j60° J1 ZB
ZA(J1 + J2)+Z BJ1 −UBA =0⇒20 Ω⋅(J1 + J2)+20e Ω⋅J1 −UBA =0,
 B
 j60°
ZA(J1 + J2)+Z CJ2 −UCA =0⇒20 Ω⋅(J1 + J2)+20e Ω⋅J2 −UCA =0.
 J2 ZC
Za določitev kompleksne moči zgornjega bremena potrebujemo kazalec C
 j60°
toka J1 + J2 (tega dobimo, če enačbi seštejemo, (40+20e ) Ω⋅(J1 + J2)−(UBA +UCA)=0)
oziroma kvadrat njegove absolutne vrednosti:2
 2 2
 2 ±j60° 2
 2 U +U UBA 1+e (400 V) ⋅3
 BA CA 2
J1 + J2 = = = =1200 A . Od tu je
 2 2 2
 j60° 2 2 j60°
 (20 Ω) ⋅7 7
 40+20e Ω (20 Ω) 2+e
 2
SA = PA + jQA =ZA J1+ J2 ≅(3,43+ j0) kVA.
2 Predznaka ± v števcu spodnjega izraza zajemata možnost pozitivnega oziroma negativnega faznega zaporedja. In še: če sta dve impedanci
trifaznega bremena enaki, je fazno zaporedje napetosti simetričnega sistema – z vidika moči – nepomembno.
