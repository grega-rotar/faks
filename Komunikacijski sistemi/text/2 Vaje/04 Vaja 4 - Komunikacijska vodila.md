## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Komunikacijska vodila
Namen:
1. spoznavanje računalniškega vodila RS-232 ter njegove implementacije v računalnikih,
2. praktično opazovanje efektivnih prenosnih hitrosti z meritvami različnih komunikacijskih nastavitev,
3. pridobivanje veščin dela s terminalskimi programi in spoznavanje posebnosti njihovih nastavitev.
Oprema za izvedbo vaj sestoji iz osebnega računalnika z RS-232 in USB-vrati ter nameščenim programom
TeraTerm, povezovalne plošče z RS-232 vmesniki in vezicami (1 plošča na mizo), priključnih kablov v obliki
RS-232 podaljškov ter namenske naprave z izhodom RS-232 (generator besedila in zagotavljanje oddaljenega
odziva).
 Slika 1: Povezovalna plošča z vmesniki RS-232 in priključnimi letvami
1. Povezljivost dveh računalnikov
NALOGA A: D-SUB priključni konektor
Za uspešno komunikacijo RS-232 med računalnikoma za isto mizo je potrebno:
 • vzpostaviti pravilno električno povezavo na fizičnem sloju,
 • zagotoviti logično povezljivost s programsko opremo in nastavitvijo komunikacijskih parametrov.
→ K naslednji shemi dopišite ustrezno oznako pina (TXD, RXD, GND) na priključnih mestih »moškega«
D-SUB konektorja in opišite njegovo vlogo pri RS-232 komunikaciji.
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
NALOGA B: Vzpostavitev električne povezave PC1 ↔ PC2
→ V naslednji tabeli dopolnite manjkajoče podatke za neposredno povezavo dveh računalnikov. Na vmesni
povezavi (črtkano) označite smer prenosa bitov.
 Številka pina Smer prenosa Številka pina
 Signal Signal
 PC 1 (ustrezno označi) PC 2
 RXD --------------------
 TXD --------------------
 GND --------------------
Kako imenujemo kabel RS-232, v katerem se oddajna in sprejemna linija križata? _____________________
Kako takšno vezavo imenujemo pri povezovanju s kabli UTP? ______________________________________
→ Sedaj na povezovalni plošči ustvarite vmesne povezave z barvnimi žičkami skladno z načrtom v zgornji
tabeli.
NALOGA C: Vzpostavitev logične povezave
→ Za uspešno vzpostavitev komunikacije v terminalskem programu uskladite parametre serijskih vrat na
obeh računalnikih.
→ Spremenite komunikacijske parametre na
1200,8,N,1 – meni je dosegljiv pod TeraTerm ->
Setup -> Serial port. Prednastavljene vrednosti
programa TeraTerm so prikazane na desni sliki. Na
kratko jih zapišemo tudi kot 9600,8,N,1 (hitrost,
dolžina, paritetni bit, število zaključnih bitov).
Potrdite izbiro z New setting, kar vas bo vrnilo v
osnovno terminalsko okno, v katerem utripa
kurzor (_). Poskusite s pisanjem besedila v
terminalsko okno in preverite odziv.
Pozor: pritisnjene tipke se prenašajo neposredno na
drugo stran, zato preverite izpis na drugem
računalniku! Če izpisa ni, preverite pravilnost električne
sheme ter komunikacijskih nastavitev programa
(morajo biti enake, npr. 1200 bit/s).
→ Nastavitev lokalnega odmeva (angl. local ECHO) lahko izvedete pod: TeraTerm -> Setup -> Terminal ->
Local ECHO (obkljukajte). Ko klepet deluje v obeh smereh, lahko nadaljujete z naslednjim korakom.
NALOGA D: Izračun prenosnih hitrosti
→ Izvedite izračune in prenose za 1200 bit/s s pripadajočo datoteko besedilo10k.txt dolžine približno 10
kB. Ugotovite dejansko velikost datoteke in zapišite število oktetov v tabelo na naslednji strani. Datoteko
najdete na spletni učilnici.
→ Sedaj izračunajte čas prenosa te datoteke prek serijske povezave z nastavitvami 1200,8,N,1 in rezultat
vnesite v tabelo pod Izračunani čas prenosa.
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
NALOGA E: Pošiljanje datoteke in meritev časa prenosa
→ Pred prenosom si pripravite štoparico. Pošiljanje datoteke se izvede v meniju TeraTerm -> File -> Send
File. Datoteko pošljite le v eno smer (npr. iz PC 1 na PC 2), lokalni odmev naj bo pri tem izklopljen.
Izmerjen čas prenosa vnesite v spodnjo tabelo, najprej za izbrano hitrost 1200 bit/s.
→ Iz izmerjenega časa izračunajte resnično bitno hitrost pri nastavitvah 1200 bit/s. (Hitrost prenosa je
lahko nekoliko nižja od nastavljene (1200), saj je med posameznimi znaki pri asinhroni komunikaciji možen
premor, ki znižuje učinkovitost prenosa.)
→ Izračunajte še efektivno oz. resnično hitrost prenosa znakov, torej koliko znakov datoteke je bilo
prenesenih v izmerjenem času. (1 znak datoteke je ena črka, zapisana z 8 biti).
 Realna Resnična Resnična
 Nastavljena dolžina bitna hitrost
 hitrost datoteke Izračunani Izmerjeni hitrost prenosa Učinkovitost
 prenosa (v oktetih) čas prenosa čas prenosa prenosa znakov prenosa
 1.200 bit/s B s s bit/s znak/s %
Vaša opažanja: __________________________________________________________________________
_______________________________________________________________________________________
→ POČAKAJTE! Preverite pravilnost meritev in izračuna za 1200 bit/s, nato se lotite meritev s hitrostmi
9600 bit/s(datoteka: besedilo100k.txt) in 115.200 bit/s(datoteka: besedilo1000k.txt).
 Realna Resnična Resnična
 Nastavljena dolžina bitna hitrost
 hitrost datoteke Izračunani Izmerjeni hitrost prenosa Učinkovitost
 prenosa (v oktetih) čas prenosa čas prenosa prenosa znakov prenosa
 9.600 bit/s B s s bit/s znak/s %
115.200 bit/s B s s bit/s znak/s %
Prostor za izračun:
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
NALOGA F: Ugotovitve
Pri kateri hitrosti prenosa lahko besedilo še sproti prebirate (subjektivna ocena)? ________________ bit/s.
Zakaj se izračunani in izmerjeni čas razlikujeta? Navedite vsaj 2 razloga!
_______________________________________________________________________________________
_______________________________________________________________________________________
Kako bi se lahko izognili uporabi start/stop bitov, če še vedno želimo uporabljati asinhrono komunikacijo?
_______________________________________________________________________________________
_______________________________________________________________________________________
2. Povezava računalnika s serijsko napravo
→ V naslednji tabeli dopolnite manjkajoče podatke za povezavo med računalnikom in napravo.
 Številka pina Smer prenosa Številka pina
 Signal Signal
 PC 1 (ustrezno označi) naprava
 RXD --------------------
 TXD --------------------
 GND --------------------
→ Na povezovalni plošči nastavite povezave med priključnima mestoma PC in naprava na eni strani plošče.
V tej nalogi je uporabljen le en računalnik na vsaki mizi, kable RS-232 z drugih odstranite in zložite na mizo.
→ Priključite napravo na ustrezno priključno mesto in prilagodite komunikacijske parametre (nastavitev:
9600, 8, N, 1). Naprava potrebuje vmesnik USB le za napajanje, komunikacija pa se izvaja prek RS-232.
Preizkusite delovanje vezave s pritiskanjem tipke reset na napravi (oddaja sporočila) in tipkanjem besedila
na PC. Kaj opazite, če imate v terminalskem programu vklopljen lokalni odmev?
_______________________________________________________________________________________
Kateri odmev še obstaja in kakšno vlogo opravlja?
_______________________________________________________________________________________
_______________________________________________________________________________________
→ Po koncu vaj vso opremo zložite na mizo v obliki, kot ste jo prevzeli.
