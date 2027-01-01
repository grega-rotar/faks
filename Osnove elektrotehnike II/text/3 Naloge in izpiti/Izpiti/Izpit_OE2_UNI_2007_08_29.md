## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 29. avgust 2007
 1. V sredini tridelnega kovinskega žleba, ki vodi tok I, leži vodnik,
 ki vodi povratni tok. Določite magnetno silo na ta vodnik na
 dolžini l.
 I
 I
 a
 2. Na vrtljivem pravokotnem okvirju je navitje z N = 50 ovoji in
 tokom I = 3 A. Ob njem je raven vodnik s tokom I1 = 150 A.
 Izračunajte delo navora, ki zasuče okvir za 180° okoli dane osi.
 Osnovna mera a = 20 cm. I1
 I
 N
 2a a 2a
 3. Navitje z N = 250 ovoji objema feromagnetni steber. V stebru je harmonični magnetni pretok,
 ki ima amplitudo φm = 200 µWb in krožno frekvenco ω= 300 rad/s. Med sponki navitja je
 priključen kondenzator kapacitivnosti C = 200 µF. Izračunajte efektivno vrednost polnilnega
 toka kondenzatorja.
 4. Vezje vzbuja harmonični tokovni vir jakosti Ief. = 2 A in krožne R
 Ief.
 frekvence ω= 4000 rad/s. Izračunajte delovno moč upora, če so:
 L
 R = 30 Ω, L = 10 mH in C = 5 µF. C
 ω
 5. Zaporedno vezje upora upornosti R in praznega kondenzatorja kapacitivnosti C priključimo na
 idealen napetostni vir napetosti Ug. Izrazite energijo, ki jo vir posreduje elementoma v času
 prehodnega pojava.
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/~oe/
a
a
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 29. avgust 2007, rešitve
 Y
1. Žleb oblikujejo trije enaki trakovi; vsak s tokom I / 3. Določimo
vektor sile (Fm1) na vodnik zaradi toka v spodnjem traku (od tokov v dFm1
bočnih trakovih pričakujemo, da učinkujeta na sredinski vodnik z
nasprotnima silama). Pomagamo si s simetrijo in zapišemo najprej
diferencial sile kot učinek označenih diferencialnih tokov na I
sredinski tokovodnik, nato pa še njen integral:
   2
 µ0Il ( I /3a)dx a/ 2 µ0( a/ 2)I l dx
   dI dI
dFm1y =2 = ⇒
  2  2 2 2
 2 2
 2π a/ 2 +x  a/ 2 + x 3πa (a/ 2) + x −a/2 a/2 X
 ( ) ( ) ( )
   x dx
 2 a/ 2 2 a/ 2 2
 µ0I l (a/ 2 )dx µ0I l  x  µ0I l
Fm1y = = arctan = .
 2 2  
 3πa ∫ 3πa a/ 2 12a
 a/ 2 +x  0
 0 ( )
Enak izraz določa očitno tudi x komponenti sil na tokovodnik zaradi tokov v bočnih trakovih; ti se pač
odštejeta. Rezultančna je potemtakem enaka kar delni sili, ki smo jo določevali.
2. V narisani (stabilni) legi je magnetni pretok φs skozi okvir (zaradi I1) v referenčni smeri (v list)
 µ0 I1a 5a
enak:φs = ln , v novi (labilni) legi, v katero ga zasuče navor zunanjih sil, pa je magnetni
 2π 2a
 µ0 I1a 4a
pretok (zaradi I1) skozenj v referenčni smeri (iz lista) enak φ l = − ln . Delo navora zunanjih sil
 2π a
(Az) je nasprotno delu magnetnih sil (Am); ker pa ima navitje na N ovojev, je celotno delo:
 µ0 I 1a 5 µ0 I 1a
Az = −Am = −NI(φl −φs) = −NI −ln 4 − ln = NI ln10 ≅2,07 mJ.
  
 2π  2 2π
3. Magnetni pretok v stebru je harmoničen:φ( t)=φmsin(ωt+α). Inducirana napetost med sponkama
navitja je hkrati že tudi napetost kondenzatorja: u ( t)=u ( t)= −Nφ′( t)= −ωNφ cos(ωt +α).
 C ind. m
 2
Polnilni tok kondenzatorja določa odvod njegove napetosti:i (t) =CuC′(t) = −ωCNφmsin(ωt +α).
 2
Polnilni tok je harmoničen z amplitudo ωCNφm,zato je njegova efektivna vrednost
 2
IC,ef .=ωCNφ 2 ≅ 0,636 A.
 m /
4. Pri dani krožni frekvenci so impedance elementov R, L in C sledeče: 30 Ω, j40 Ω in −j50 Ω.
Impedanca desne veje jeZ 1 =(30+ j40) Ω,leve pa Z 2 = −j50 Ω.Impedanca sestavljenega bremena je
Z =Z 1Z2/(Z1+Z2). Če je I amplitudni kazalec toka generatorja, potem je amplitudni kazalec toka
desne veje I1 = Z I /Z1 =Z 2I /(Z1 + Z2) = (0,5− j1,5) I. Delovna moč upora je
 1 2 2 1 2 2
P = 2R I1 = 0,5 − j1,5 R 2 I = 2,5 RIef . = 300 W.
 ( ) ( )
5. Moč vira je enaka produktu njegove napetosti (Ug) in polnilnega toka (i). Delo oziroma energija, ki
 ∞ ∞
jo ta posreduje elementoma, jeAg = U gi ( t)dt=Ug i (t)d t, če je t = 0 s čas priklopa na vir. Integral
 ∫ ∫
 0 0
toka je enak množini naboja, ki se (skozi vir) izmenja med ploščama kondenzatorja, ko se ta elektri in
na koncu naelektri z nabojema ±CUg ter doseže napetost, ki je enaka napetosti vira. Integral toka je
 2 1 2
torej enak CUg, delo vira je zato enako CU Polovico energije ( g
 g . 2 CU ) posreduje vir kondenzatorju
v akumulacijo v obliki električne energije, druga polovica pa se pretvori v toploto v uporu.
a/2
