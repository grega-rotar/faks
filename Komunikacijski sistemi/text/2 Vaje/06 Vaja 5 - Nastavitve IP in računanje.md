## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Naloga: Nastavitve IP in računanje
Namen:
Namen vaje je spoznati postopke nastavljanja parametrov žične omrežne povezave na namiznem
računalniku, preverjanje delovanja omrežja z osnovnimi ukazi ter utrjevanje izračunov naslovov IP.
1. Pregled omrežnih nastavitev računalnika
Mrežno kartico v računalniku povežite na eno od FE vtičnic na panelu, da zagotovite dodeljene naslove le iz
enega samega omrežja (FE = 10.8.128.***, kot je napisano spodaj ob zaslonu). Prvi korak pri ugotavljanju
nastavitev naj bo vedno ukaz za izpis omrežnih parametrov, ki ga zaženete v ukaznem načinu (cmd):
 ipconfig -all
S tem ukazom se prikažejo podatki o vseh omrežnih vmesnikih, vas pa bo zanimal le tisti z imenom
»Ethernet adapter Ethernet«. Zanj v spodnjo tabelo vnesite prepoznane podatke.
 Slovenski izraz Angleški izraz Vrednost parametra
 Naslov MAC (na L2)
 Naslov IPv4 (na L3)
 Maska podomrežja
 Privzeti prehod
Iz zgornje tabele izračunajte in določite parametre v naslednji tabeli.
 PARAMETER Izračunana oz. določena vrednost
 Dolžina maske (0-32)
 Network ID
 Host ID
 Broadcast address
 Št. vseh naslovov
 IP v tem omrežju
 Št. uporabnih naslovov
 IP v tem omrežju
Prostor za izračun (rezultate izračunov lahko preverite na spletnih kalkulatorjih IP, npr. na https://jodies.de/ipcalc).
.
.
.
.
.
.
.
.
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
2. Dodaten računski primer
Za utrditev znanja rešite naslednji primer, kjer maska podomrežja sega tudi v 3. oktet naslova (dolžina
maske je pod 24). Priporočen postopek: najprej v prostor za izračun zapišite naslov in masko v binarni
obliki (naslov zapišite nad masko), nato vse izračunane parametre vnesite v pripravljeno tabelo.
Naslov IP naprave s podano masko: 192.168.15.8/23 (osnova za izračun)
 PARAMETER Izračunana oz. določena vrednost
 IP naprave
 Maska (desetiško)
 Maska (binarno)
 Dolžina maske (0-32)
 Network ID
 Host ID
 Broadcast naslov
 Število vseh naslovov
 Prvi uporabni naslov
 Zadnji uporabni naslov
 Št. uporabnih naslovov
Prostor za izračun
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
3. Ustvarjanje podomrežij v domačem omrežju (VLSM)
VLSM (angl. Variable Length Subnet Mask) predstavlja način delitve naslovnega prostora IP večjega
omrežja med več manjših podomrežij. Masko podomrežja je možno prilagajati na 1 bit natančno, vsak bit
pa število vseh naslovov poveča ali zmanjša za 2-krat. Uporabljen primer temelji na pogosti domači
dodelitvi naslovnega prostora v omrežju 192.168.1.0/24, kjer bi ta naslovni prostor radi razdelili na 8
medsebojno ločenih sob. V laboratoriju bo tako vsaka oštevilčena miza (1-6) s 3 računalniki postala svoje
podomrežje (npr. tabla = prvo podomrežje, miza 1 = drugo podomrežje, miza 7 = zadnje, 8. podomrežje).
Izračunajte število vseh naslovov IP v omrežju z masko /24: _____________________________________.
Če to število enakomerno porazdelimo med 8 miz, koliko naslovov IP pripada vsaki: __________________.
Koliko uporabnih naslovov zdaj pripada vsaki mizi: _____________________________________________.
S koliko biti lahko pokrijemo to število vseh/uporabnih naslovov IP: _______________________________.
Koliko znaša zdaj nova dolžina maske za vsako mizo: ___________________________________________.
Zapišite novo omrežno masko v desetiški obliki (255.255…): ____________________________________.
Prostor za izračun
.
.
.
.
.
Sedaj določite parametre za vašo mizo št. __________. Binarno zapisana št. mize: __________________.
Dolžina maske za vašo mizo: _____. Maska desetiško: __________________________________________.
Določite Network ID za vašo mizo (dec.): ____________________________________________________.
Zapišite Network ID ene od sosednjih miz (dec.): ___________________________ Za mizo št. _________.
Določite Broadcast naslov za vašo mizo (dec.): ________________________________________________.
Določite prvi uporabni naslov IP za vašo mizo (dec.): ___________________________________________.
Določite zadnji uporabni naslov IP za vašo mizo (dec.): _________________________________________.
Prostor za izračun
.
.
.
.
.
.
.
.
.
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Računalniki z različnih miz se na tako nastavljenih podomrežjih ne bi videli več lokalno, saj se Network ID-ji
razlikujejo in lokalna dostava ni več mogoča.
Kam so poslani paketi, kjer lokalna dostava ni več mogoča? ______________________________________
Kako imenujemo tak tip dostave do končnega naslova? __________________________________________
S katerim podomrežjem bi se zdaj vaši računalniki lahko videli, če bi na vseh PC v laboratoriju dolžino
maske zmanjšali za 1 (naštejte njihove št. miz in Network ID-je)?
_______________________________________________________________________________________
Koliko podomrežij bi imeli na mizah, če masko nastavimo na dolžino 25? ____________________________
4. Spreminjanje nastavitev IP na računalniku (OS Windows)
Nastavitve omrežnega vmesnika (v vašem primeru »Ethernet adapter Ethernet«) lahko opravite v
posebnem vmesniku. V zagonsko vrstico vnesite »Ethernet« in izberite sistemski predlog »Nastavitve za
ethernet« (korak 1). Nato izberite vaše omrežje (korak 2) in preglejte parametre.
Kateri parametri IP so nujni za delovanje interneta, npr. za branje pošte in dostop do YouTube?
 1. ________________________________ (vnesite le nazive parametrov, vrednosti niso potrebne)
 2. ________________________________
 3. ________________________________
 4. ________________________________
V koraku 3 lahko z izbiro gumba Uredinastavite nov nabor parametrov IP. Preglejte možnosti, a ničesar ne
potrjujte! Kateri dve možnosti urejanja teh parametrov obstajata, v čem se razlikujeta?
 1. _________________________________________________________________________________
 2. _________________________________________________________________________________
Po koncu vaje preverite delovanje interneta na računalniku in pokličite asistenta za potrditev.
