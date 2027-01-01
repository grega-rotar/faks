## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 20. september 2004
 1. Dotikajoča ravna vodnika premerov 2 cm vodita tok 420 A. Izračunajte
 T
 absolutno vrednost gostote magnetnega pretoka v točki T, ki leži na
 zveznici med osema vodnikov in je od osi enega izmaknjena za 6 mm.
 210 A 210 A
 2. V enakostranični trikotni zanki s stranico 15 cm je tok 20 A. Zanka se nahaja v homogenem
 magnetnem polju gostote 30 mT in leži tako, da je v stabilni legi. Kolikšno delo opravi
 zunanja sila, da jo zavrti v labilno lego?
 3. Prevoden disk polmera 30 cm se nahaja v homogenem magnetnem polju gostote 25 mT. Disk
 se enakomerno vrti okrog svoje osi s 3000 obrati na minuto. Izračunajte inducirano napetost
 med osjo in obodom diska, če je kót med smerjo magnetnega polja in osjo diska 60 °.
 4. Kondenzator s kapacitivnostjo 40 µF je naelektren z nabojema ±20 mC. Na ta kondenzator
 nato priključimo zaporedno vezje upora upornosti 20 Ω in kondenzatorja kapacitivnosti 10 µF.
 Določite časovno odvisnost toka skozi upor med prehodnim pojavom.
 5. Primarno navitje idealnega transformatorja ima 40, sekundarno pa 10 ovojev. Na sekundarno
 stran transformatorja priključimo grelo upornosti 5 Ω, primarno stran transformatorja pa
 priključimo na harmonični vir, ki ima efektivno vrednost napetosti 300 V. Koliko toplote se
 sprosti v grelu v desetih minutah?
Rešitve so objavljene na spletni strani http://torina.fe.uni-lj.si/oe/
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
izpit, 20. september 2004, rešitve
 Bd
1. Prispevka k vektorju gostote magnetnega pretoka B v točki T od levega (Bl) Y
in desnega toka (Bd) določimo po enačbah za magnetno polje v zunanjosti in
 rT 2r0−rT
notranjosti tokovodnika krožnega prereza; upoštevamo še, da sta ta prispevka
 T
tam vertikalna vektorja nasprotnih smeri. Pri r0 = 10 mm in rT = 6 mm je:
 Bl
 µI  1 r  210 A
 o T 210 A
B = Bd − Bl = Bdy − Bly =  −  = 480 µT.
 2
 2π 2r0 −rT r0
  
2. V desni (stabilni) legi zanke je magnetni pretok φd polja B skozi zanko v
referenčni smeri (ki jo določata smer toka I v zanki in desno pravilo, torej v list)
enak BS, v levi (labilni) legi pa je magnetni pretok φl polja B v novi referenčni
smeri (iz lista) enak −BS, kjer je S površina opne enakostranične trikotne zanke.
 I I
Delo Az zunanje sile za zasuk je:
 Az = −Am = −I(φl −φd) = 2ISB ≅11,7mJ.
 dl v
3. Diferencial inducirane napetosti duind. na diferencialu radialnega
odseka dl, ki kroži na radiju l s hitrostjo v, je enak (v × B)⋅ dl. π/3
 B
Uporabimo lastnost mešanega množenja: (v × B)⋅ dl = (dl × v)⋅ B.
 v
Vektorski produkt je vektor, ki je usmerjen vzdolž osi diska, njegova
 ω
 R dl
absolutna vrednost pa je (zaradi pravokotnosti) enaka ωldl. Po skalarnem l
množenju tega vektorja z vektorjem B in ob upoštevanju kota, ki ga
slednji oklepa z osjo, dobimo: duind. = B cos (π/ 3)ωldl = (ωB / 2) ldl. Po
integraciji diferencialov napetosti med osjo in obodom diska sledi:
 R
 2
uind. = duind. = (ωB / 2) l dl =ωBR / 4 ≅ 0,177V. (Podobna naloga: izpit 24. junij 2003, naloga 3.)
 ∫ ∫
 0
4. Po vklopu stikala velja v zanki enačba:
 t = 0
 t t
 i
  Q10 1 / /  1 / /
−u1 +u2 +uR =0 ⇒ − − i (t )dt + i ( t )dt +Ri=0,
 ∫ ∫ + +
 C1 C1 C2
  0  0
 u1 u2
 C1 − −
 C2
kjer pomeni Q10 naboj levega kondenzatorja pred vklopom stikala, t/ pa je R
integracijski čas med vklopnim in časom t. Po njenem odvajanju se dobi:
 − uR +
 di i C1C2
R + =0, kjer je C12 = =8 µF.
 dt C12 C1+C2
Začetni pogoj sledi iz zančne enačbe, ki jo zapišemo pod limito, ko gre t → 0:
 t t
  Q 1 1  Q Q
 10 / / / / 10 + + 10
lim − + i (t )dt + i (t )dt + Ri= − + Ri(0 )=0 ⇒ i(0 )= = 25 A.
t → 0 ∫ ∫
 C1 C1 0 C2 0 C1 C1R
  
 λt 4 −1
Homogeno diferencialno enačbo reši nastavek Ae , kjer je λ = −1 / RC12 = −0,625.10 s . Ko od njega
zahtevamo še izpolnitev začetnega pogoja, sledi konstanta A = 25 A in rešitev:
 4
 −0,625.10 t/s
i ( t)=25 e A. (Podobna naloga: izpit 11. december 2002, naloga 5.)
5. Prestavno razmerje n = 40 /10 = 4 govori, da je efektivna vrednost harmonične napetosti na
sekundarju četrtina tiste na primarni strani, torej 75 V. Moč v bremenu upornosti 5 Ω je (75 V)2 / 5 Ω
oziroma 1125 W. V 10 minutah se v uporu sprosti toplota, ki je 1125 W ⋅ 600 s oziroma 675 kJ.
