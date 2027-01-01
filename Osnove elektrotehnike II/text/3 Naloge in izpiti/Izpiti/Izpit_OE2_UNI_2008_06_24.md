## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 24. junij 2008
 1. V nizkem tuljavniku notranjega polmera a = 3 cm in zunanjega
 NI
 polmera b = 9 cm je navitje z N = 500 ovoji in tokom I = 0,1 A.
 Izračunajte absolutno vrednost vektorja gostote magnetnega pretoka a
 B = ? b
 v težišču tuljavnika.
 2. Ob ravnem vodniku s tokom I1 = 50 A je pravokoten okvir, na 20 mm
 I1
 katerem je navitje z N = 150 ovoji in tokom I = 1 A. Silo kolikšne
 NI
 absolutne vrednosti bi morali imeti na voljo, da bi okvir odvlekli
 40 mm
 stran od vodnika?
 20 mm
 3. Tuljava elektromagneta z N = 250 ovoji je priključena na
 S
 omrežno napetost 230 Vef / 50 Hz. Na steno vpeti vzmeti
 u S
 vzdržujeta špranji med jedrom in kotvo s presekoma S = 30 cm2.
 Kolikšna je poprečna magnetna sila, ki napenja vsako od vzmeti?
 (upornost navitja tuljave je zanemarljiva)
 = konst.
 mr
 k
 4. Grelo je prek kondenzatorja in magnetno sklopljenih tuljav C
 i
 priključeno na harmonični tokovni vir i = Im cos ωt. Koliko
 L1 L2 R
 toplote se sprosti v grelu v eni uri? (Im = 10 A, ω= 1000 s−1,
 L1 = 80 mH, L2 = 20 mH, k = 0,9, C = 50 µF, R = 10 Ω)
 5. Ob času t = 0 s priključimo prazen kondenzator na uporovni
 delilnik. Določite časovni potek napetosti na kondenzatorju po 3 kΩ
 vklopu stikala.
 +− 12 V
 t= 0 s
 6 kΩ
 250 µF
Rezultati izpita bodo objavljeni na sistemu e-Študent.
Rešitve nalog so objavljene na spletni strani http://torina.fe.uni-lj.si/oe.
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 24. junij 2008, rešitve
1. Navitje razdelimo na diferencialno ozke kolobarje oziroma krožne
 Z
tokovne zanke širine dρs toki dI = NI dρ/(b − a). Iskano polje določimo s
 NI
superpozicijo prispevkov teh zank. Prispevek zanke polmera ρ je v težišču
 µ0dI µ0NI dρ a
 dr r
tuljavnika dB =dBz = = , vsota vseh teh pa je b
 2ρ 2(b−a) ρ
 ρ=b b
 µ0NI dρ µ0NI b
B = dB = = ln ≅ 0,575 mT.
 ∫ ∫
 ρ=a 2(b−a)a ρ 2(b−a) a
2. Magnetni sili na bočni stranici okvirja sta si nasprotni, vsota sil na ostali dve pa je privlačna (k
 I   NII
 µ0 1 1 1 µ0 1
vodniku) ter absolutne vrednosti: Fm =(NI ⋅20 mm)  −  = . Na voljo
 2π  20 mm 60 mm 3π
moramo imeti ravno nasprotno silo njej enake absolutne vrednosti: F =Fm =1mN.
3. Časovni potek omrežne napetosti je u (t) = 2Uef cos(ωt +ϕu), kjer je njena efektivna vrednost
Uef = 230 V ter krožna frekvenca ω= 2πf =100π Hz. Pri zanemarljivi upornosti navitja tuljave je
njena napetost enaka omrežni: uL = Ndφdt =u. Od tu sledi magnetni pretok φv jedru in kotvi:
 1 2Uef
φ(t )= u (t )dt = sin(ωt+ϕu). Ta določa magnetni sili Fm na režah, ki napenjata vzmeti:
 ∫
 N Nω
 2 2 2
 φ(t ) Uef 2 Uef
Fm(t ) = = sin (ωt +ϕu). Njuni poprečji sta Fm = ≅1,14 kN.
 2 2 2 2
 2µ0S N ω µ0S 2N ω µ0S
4. Kompleksor toka leve zanke je I =Im. Kompleksor toka desne zanke označimo z I2 in ga
usmerimo npr. v smeri urinega kazalca. Medsebojna induktivnost tuljav je M = k L1 L2 =36 mH. Iz
zančne enačbe desne zanke določimo njen tok:
 −jωM I
jωL I + jωM I + ( −j/ωC )I + RI =0 ⇒ I = = −j36 A. Iz njega določimo
 2 2 2 2 2
 R+ j(ωL2 −1/ωC)
 2
delovno moč grela, P = RI = 6,48 kW, iz te pa še toplotno energijo, sproščeno v njem v eni uri:
 2 / 2
Wt = P ⋅3600 s ≅ 23,3 MJ.
5. Referenčne napetosti in tokove na pasivnih elementih usmerimo navzdol. Napetost na
kondenzatorju označimo z uC. Tok skozi zgornji upor, (12 V −uC)/3 k Ω, se razdeli na tok skozi
spodnji upor, uC /6 k Ω, in polnilni tok kondenzatorja, (250 µF)duC /dt :
12 V−uC uC duC uC uC
 = + (250 µF) . Po ureditvi sledi enačba d =16 V/s, katere rešitev je
 3 kΩ 6 kΩ dt dt + 0,5 s
 −t / 0,5 s
uC( t) =8 V ⋅(1−e ).
