## p1
Navodila za simulacijo vezij s programom OrCAD PSpice
Program zaženete s klikom na ikono OrCAD Capture CIS Lite . Ko se odpre okno
programa, izberete nov projekt (File/New/Project), ga poimenujete (Pri vseh imenih
uporabljajte zgolj angleške črke in arabska števila ter ime vedno začnite z angleško črko),
izberete vrsto projekta (Analog or Mixed A/D) in določite njegovo lokacijo (C:/Vaje). Odpre
se vam novo okno v katerem izberete prazen projekt (Create a blank project).
## p2
S klikom na OK se vam odpre delovni list v katerem boste risali sheme vezij.
 knjižnica
Elementi se nahajajo v knjižnici, ki jo odprete s klikom na ikono (Place Part) , v orodni
vrstici na desnem robu lista. Če je knjižnica prazna, je potrebno elemente najprej naložiti. To
storite s klikom na Add Library, kjer v mapi pspice izberete željene datoteke (74HC, source,
sourcstm in special).
 Add Library
## p3
Prenešene knjižnice se pojavijo v osrednjem delu okna
(Libraries) njihova vsebina pa je v zgornjem delu (Part
List). Med elementi izberete željenega (npr. 74HC00 -
dvovhodna NAND vrata), kliknite (Place part) in s
 Place part
klikom na levi gumb miške ali ENTER postavite element
na list. Postavljanje prekinete z ESC. Iz knjižnice nato Place wire
izberete nov element (npr. 74HC04 - negator) in
postopek ponovite.
Elemente povežete s povezavami, ki jih vključite s
klikom na ikono (Place Wire) v orodni vrstici na
desnem robu lista.
Vhodne spremenljivke
Narisanemu vezju je potrebno dodati še vhodne spremenljivke (x1,...,x4). Če želimo delovanje
vezja preizkusiti pri vseh možnih kombinacijah vhodov (x1x2x3x4 od 0000 do 1111) je
potrebno v vezje dodati element, ki bo generiral takšno zaporedje signalov. Najbolj enostaven
način za izvedbo je, da vsako vhodno spremenljivko predstavite z generatorjem ure
(DigClock), ki se nahaja v knjižnici SOURCE. Generatorje prenesete v delovni list in jih
povežete v vezje.
## p4
Pravokotni pulz, ki se pojavi na izhodu vsakega
generatorja ure, spreminja vrednost med 0 in 5 V,
kar predstavlja logično 0 oziroma logično 1. Zaradi
prednastavljenih vrednosti, se vsi izhodi
generatorjev spreminjajo istočasno, kar pomeni, da
je na vhodih v vezje (x1,...,x4) vedno 0000 ali 1111.
Če želite imeti na vhodu vse možne kombinacije
štirih vhodnih spremenljivk (0000, 0001, 0010,
0011, 0100, ... ,1111) je potrebno nastavitve
generatorjev ustrezno spremeniti. Npr., signal iz
generatorja za spremenjivko x3 se mora spreminjati
2× počasneje kot za x4, za spremenjivko x2 2× počasneje kot za x3, itd. Parametre pulza
nastavite s klikom na OFFTIME (čas trajanja logične 0) in ONTIME (čas trajanja logične 1).
Ostalih parametrov ne spreminjajte.
Vhodne in izhodne povezave vezja nato še
poimenujte (vhodi = x1,...,x4, izhod = y). To storite
s klikom na Place Net Alias , ki se nahaja v
orodni vrstici na desni strani lista. Odpre se vam
okno v katerega vpišete želeno ime povezave (npr.
x1). S klikom na OK se okno zapre, ime pa morate
z miško postaviti neposredno na povezavo, ki jo
želite poimenovati z x1.
Vhodne spremenljivke lahko v simulaciji nastavite tudi na konstantno vrednost. V tem
primeru kliknite na Place Ground ali Place Power, ki se nahajata v orodni vrstici. Kliknite na
Add Library in v mapi pspice izberete datoteko source. Izberite simbol HI ali LO in z njim
nastavite vhod na logično 1 oziroma logično 0.
Simulacija vezja
Pred simulacijo vezja je potrebno nastaviti parametre simulacije. V orodni vrstici na vrhu lista
najprej kliknite na New Simulation Profile . Vpišite ime simulacijske datoteke in kliknite
Create. Samodejno se odpre novo okno z nastavitvami simulacije (Simulation Settings), kjer
v zavihku Analysis nastavite trajanje simulacije (Run to time). Ostalih parametrov ne
spreminjajte.
## p5
Preden zaženete simulacijo, dodajte v vezje napetostne sonde (Voltage/Level Marker)
(orodna vrstica na vrhu lista), in sicer na tista mesta, kjer želite opazovati časovni potek
signalov (npr. vhodi in izhod). Vezje, pripravljeno za simulacijo, izgleda takole:
Simulacijo zaženete s klikom na Run PSpice (orodna vrstica na vrhu lista). Če v vezju
ni napak, se odpre program Pspice A/D, v katerem se rezultati simulacije prikažejo v obliki
časovnega diagrama.
 vhodi izhod
Določanje zakasnitev
Zakasnitve v vezju določite v oknu, kjer so
prikazani rezultati simulacije, z uporabo
markerjev, ki jih vklopite s klikom na Toggle
cursor (orodna vrstica na vrhu lista).
Diagram lahko povečate le po časovni osi in
sicer s klikom na Zoom In ali pa z drsnikom na miški. Prvi marker postavite s klikom na
desni gumb miške, drugega pa z levim. Razlika se izpiše v oknu na spodnjem delu zaslona.
Če želite signale opazovati v obliki večbitnega signala, dvokliknite na ime signala. Na dnu
okna, ki se odpre, v zaviti oklepaj vpišite želene signale, npr. {x1,x2}.
