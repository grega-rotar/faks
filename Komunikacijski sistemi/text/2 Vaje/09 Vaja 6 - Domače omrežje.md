## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Naloga: Domače omrežje
Namen:
Namen vaje je spoznati postopke nastavitev domačega omrežja z domačim brezžičnim usmerjevalnikom ter
preverjanje posameznih segmentov omrežja od uporabnika do naprav v javnem internetu.
1. Vzpostavitev topologije z domačim usmerjevalnikom
Brezžični usmerjevalnik je priljubljena domača omrežna naprava, ki v svoji notranjosti združuje več
funkcionalnosti: omrežno stikalo (angl. switch), usmerjevalnik (angl. router) ter tudi brezžično dostopovno
točko (angl. wireless access point), ki bo predmet naslednje vaje.
Katere naloge opravlja stikalo? _____________________________________________________________
Katere naloge opravlja usmerjevalnik? _______________________________________________________
Naslednja slika prikazuje priključna mesta, tipke ter indikatorje LED za usmerjevalnik Innbox U92.
 Slika 1: Priključna mesta domačega brezžičnega usmerjevalnika Innbox U92
Opišite razlike med priključnimi mesti WAN in LAN, katere naprave so tam povezane, s katerimi naslovi?
_______________________________________________________________________________________
_______________________________________________________________________________________
Kateri omrežni element skrbi za povezavo med LAN in WAN? _____________________________________
Kako imenujemo funkcionalnost, ki na usmerjevalniku prevaja med javnimi in zasebnimi naslovi? ________
Prvi korak: s kabli UTP vzpostavite naslednje povezave (pazljivo upoštevajte navodila!):
 • kabel, ki gre iz računalnika do vtičnice na panelu med/nad mizami, izvlecite iz vtičnice na panelu in
 ga vklopite v en vmesnik LAN usmerjevalnika, to storite za vse računalnike za eno mizo;
 • ko so računalniki priklopljeni na usmerjevalnik, z dodatnim kablom priklopite usmerjevalnikov
 vmesnik WAN v vtičnico na panelu, označeno z zeleno ● piko (omrežje LTFE).
Drugi korak: domači usmerjevalnik priklopite na napajanje in vklopite s stikalom. Nato počakajte nekaj
sekund, da se dodelijo vsi naslovi IP. Preverite omrežne nastavitve vašega računalnika, kjer mora spadati
dodeljeni naslov v podomrežje z zasebnimi naslovi 192.168.x.x. Če vaš računalnik ni prejel takega
naslova, se obrnite na asistenta!
Tretji korak: sedaj je potrebno usmerjevalniku povrniti privzete nastavitve. To storite tako, da se v
spletnem brskalniku povežete na upravljavsko okno usmerjevalnika na naslovu 192.168.1.1, vnesite
admin za uporabniško ime ter admin za geslo. Nato v zavihku System na levi strani poiščite
Reboot/Restore in tam izberite Restore device. Tak postopek je pri tem usmerjevalniku boljši kot
uporaba gumba Reset, sicer v praksi velja tudi pravilo resetiranja 30-30-30 (poiščite na Googlu!).
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
2. Nastavitve domačega usmerjevalnika (žični del)
Po (ponovni) prijavi v upravljavski vmesnik se odpre okno »Innbox nadzorna plošča« s prikazom nastavitev
skozi izbiro zavihkov. Prvi zavihek »Status« podaja pregled pomembnih nastavitev usmerjevalnika in
povezljivost odjemalcev. Pod osnovnim razdelkom »Information« (zgoraj levo) si lahko pod naslovom
»Internet status« ogledamo vse parametre povezave WAN, podatke si zapišite v spodnjo tabelo.
 PARAMETRI za omrežje WAN ODGOVOR
 Naslov usmerjevalnika v WAN (WAN IP)
 Uporabljena omrežna maska (desetiško) Dolžina maske: /
 Privzeti prehod v omrežju WAN
 Prvi strežnik DNS v omrežju WAN
Pod zavihkom »Network/DHCP server« si oglejte, kako usmerjevalnik dodeljuje naslove svojim
odjemalcem, nato podatke vnesite v tabelo spodaj.
 PARAMETRI za omrežje LAN ODGOVOR
 Naslov usmerjevalnika v LAN (LAN IP)
 Uporabljena omrežna maska (desetiško) Dolžina maske: /
 Način dodeljevanja naslovov odjemalcem (namig: statično ali dinamično)
 Prvi možni dodeljeni naslov odjemalcem
 Zadnji možni dodeljeni naslov odjemalcem
S pridobljenimi podatki dopolnite spodnjo shemo ter na njej označite naslove IP za vsak omrežni vmesnik.
 Slika 2: Naslovi naprav v testnem omrežju (za dopolnitev)
S katero poizvedbo zagotovite informacijo o javnem naslovu IP PC1-PC3? ___________________________
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
3. Spreminjanje nastavitev dodeljevanja LAN IP s strani domačega usmerjevalnika
V tej nalogi želimo postaviti v omrežje LAN še nekaj strežnikov, dosegljivih vedno na istem naslovu, jih
moramo izvzeti iz dinamičnega dodeljevanja konfiguracije IP. Zato boste za strežnike rezervirali naslovni
prostor od 192.168.1.2 do 192.168.1.9, strežnikom pa bi konfiguracijo nastavili ročno (manual).
Pred spremembo dinamično dodeljeni naslov IP vašemu računalniku: ____________________________.
Nastavitve pod zavihkom »Network/DHCP server« spremenite tako, da se bo dinamično dodeljevanje IP
izvajalo od zadnjega rezerviranega naslova (192.168.1.9) naprej in to samo za 50 naprav.
Kako se glasi novi razpon naslovov IP za dinamično dodeljevanje (rubrika IP range)?
Začetek dinamičnega območja: ________________________ Zadnji naslov: _________________________
Ali strežnikom lahko dodelimo vedno isti naslov kljub omogočenemu DHCP v njihovih nastavitvah? Kako?
_______________________________________________________________________________________
Spremembe obsega dodeljevanja shranite s klikom na gumb Add/Apply(na dnu nastavitev). Nato v
ukazni vrstici (cmd) najprej napišite ukaz ipconfig /release, nato pa ipconfig /renew. Ta ukaza
bosta računalniku naročila, naj ponovno vrne naslov IP in zaprosi za novega.
Po spremembi obsega dodeljeni naslov vašemu računalniku: _____________________________________
Poleg opravljenih nastavitev je pri prvem dostopu do domačega usmerjevalnika v praksi potrebno nujno
spremeniti še eno nastavitev, povezano z varnostjo. Katero?
_______________________________________________________________________________________
4. Preslikava med naslovi IP (L3) in naslovi MAC (L2)
Odprite ukazno vrstico (cmd - zaženite kot skrbnik, angl. administrator!) in vnesite naslednji ukaz: arp -a.
Kako imenujemo predstavljeno vsebimo v odgovoru na ukaz? _____________________________________
Kaj predstavlja prvi stolpec odgovora? _______________________________________________________
Kaj predstavlja drugi stolpec odgovora? ______________________________________________________
Vsebino tabele izbrišite v ukazni vrstici z ukazom arp -d. Sedaj računalnik ne pozna več povezav med
naslovi MAC in IP. Hitro ponovite ukaz za izpis tabele arp -a in opazujte število vrstic (arp -a pokaže le
tiste vnose, ki so prispeli na novo v nekaj (mili)sekundah, saj računalniki nenehno komunicirajo v ozadju!).
Kateri naslov IP se med prvimi pojavi v tabeli ARP? _____________________________________________
Preverite, ali se naslova sosednjega računalnika nahajata v tabeli ARP (DA/NE): ______________________
Sedaj v ukazno vrstico vnesite ukaz ping [naslov_IP_sosednjega_PC].
Ponovno z arp -a preverite, ali se naslova sosednjega računalnika nahajata v tabeli (DA/NE): __________
Sedaj v ukazno vrstico vnesite ukaz ping 8.8.8.8, (to je naslov enega od Googlovih strežnikov v ZDA).
Z arp -a preverite, ali se naslova IP in MAC tega strežnika nahajata v tabeli (DA/NE): ________________
Zakaj tako? _____________________________________________________________________________
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
5. Odkrivanje težav v domačem omrežju
Najpogostejša težava v domačih omrežjih se da opisati z izrazom »ne dela«. V takem primeru je še pred
klicem v center ponudnika interneta potrebno poskusiti locirati napako in tako pohitriti reševanje. V prvem
koraku vedno preverite trenutne omrežne nastavitve računalnika in drugih naprav z ipconfig /all. V kolikor
so omrežne nastavitve smiselne, je potrebno dodatno preveriti povezljivost na strani LAN in WAN.
a) Dosegljivost omrežnih vmesnikov na domačem usmerjevalniku
Z ukazom pingiz ukazne vrstice (cmd) na vašem PC preizkusite dosegljivost domačega usmerjevalnika na
LAN in WAN naslovih (parametri IP so že zapisani na sliki 2). S tem ugotovite, ali usmerjevalnik vsaj
osnovno deluje in tudi, ali mu je naslednji usmerjevalnik (R2 na sliki 2) dodelil pravilno konfiguracijo.
PING na LAN IP domačega usmerjevalnika: ali deluje (4x) ____________, čas odziva ______________ ms.
PING na WAN IP domačega usmerjevalnika: ali deluje (4x) ___________, čas odziva ______________ ms.
Kaj predstavlja polje TTL? _________________________________________________________________
S katero enoto so zapisane vrednosti TTL? ___________________________________________________
Kaj pri ukazu ping predstavlja parameter -i, npr. »ping ltfe.org -i 3«? ______________________________
b) Dosegljivost omrežja do strežnikov v spletu
Spletni strežniki lahko imajo z namenom preprečevanja zlonamernega bombardiranja z zahtevami ICMP
(protokol pri ukazu ping) odzive izklopljene, prav tako tudi UL iz omrežja FE blokira ta promet. V teh
primerih s ping dosegljivosti omrežnih naprav ni možno preveriti (lahko pa naslovimo strežnike z
brskalnikom). Vseeno se splača najprej preizkusiti prav dosegljivost z ukazom ping.
PING na facebook.com: deluje DA/NE, čas odziva ________ ms, TTL _____, deluje prek brskalnika DA/NE.
PING na rtvslo.si: deluje DA/NE, čas odziva ________ ms, TTL _____, deluje prek brskalnika DA/NE.
PING na vaš javni IP (poglejte na sliko 2): deluje DA/NE, čas odziva _________ ms, TTL _______.
Redko se zgodi, da se zaradi poškodb osnovne infrastrukture, npr. prekinitve optičnih vlaken zaradi
gradbenih del, ustavi pot paketov IP na poti do spletnega strežnika. Ta del infrastrukture ni pod našim
upravljanjem, zato lahko le preverimo napredovanje paketov vzdolž poti.
Spremljanje poti paketov se izvaja z ukazom tracert <URL ali naslov_ip>(tracert je angl. okrajšava za trace
route oz. sledenje poti). Opišite, kako ukaz tracertdeluje (namig: s pomočjo ping).
_______________________________________________________________________________________
Izvedite ukaz »tracert facebook.com« v ukaznem načinu (cmd), opazujte izpis in odgovorite na vprašanja.
Koliko usmerjevalnikov se nahaja med vašim računalnikom in spletno stranjo? _______________________
Ali je ugotovljena pot paketov stalna ali zgolj slučajna v danem trenutku? ___________________________
Zakaj tako? _____________________________________________________________________________
Prek katerih znanih omrežij potujejo (npr. LTFE, FE, Arnes in naprej)? ______________________________
Kje se nahaja strežnik (lokacijo poiščite s pomočjo https://www.iplocation.net)? ______________________
Z izvedenim pristopom boste lahko določili vsaj osnovno povezljivost in ugotovili, kje prihaja do težav.
