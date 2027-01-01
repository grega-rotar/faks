## p1
Laboratorij za telekomunikacije
Ime in priimek: Datum:
Naloga: Spletne tehnologije
Namen:
Namen vaje je spoznati arhitekturo statičnega in dinamičnega streženja spletnih vsebin
ter izvajanja dodatne programske kode na strani strežnika oz. odjemalca. V vaje boste
uporabili tudi dve orodji:
 • Wireshark (zajem in analiza internetnega prometa)
 • Developer Tools v brskalniku
 1. Naslavljanje spletnih virov (URL)
Obiščite spletno stran www.google.si in v okno iskalnika vnesite »UL FE«. V spodnja polja
izpišite posamezne dele naslovne vrstice zahteve (za »kaj« je dovolj le prvi del do znaka &).
Protokol ugotovite po ikoni ključavnice pred URL (zaprta = varen protokol) oz. z večkratnim
klikom na sam naslov.
Kako (protokol na L5): ________ Vrata (L4): _____ Kje (spletno mesto): ________________________
Kaj (pot in iskani niz): _______________________________________________ (le do prvega znaka »&«)
Zakaj se nekateri znaki v URL prenašajo kodirano?
_____________________________________________
V kaj se spremeni presledek: ________, znak »&« ________, znak »/« _________ in znak »#«
_________
Kako imenujemo metodo HTTP, kjer iskalne (in druge) parametre prenašamo v naslovu:
_______________
Kako imenujemo metodo HTTP, kjer iskalne (in druge) parametre prenašamo »skrito«:
________________
Kdaj se uporablja metoda s »skritim« prenosom parametrov?
_____________________________________
2. Analiza HTTP zahtev s programom Wireshark
Za analizo HTTP zahtevkov je na voljo več programom oziroma opcij, ki nam prikažejo
delovanje posamezne HTTP seje. Brskalniki imajo vgrajena orodja za analizo HTTP prometa,
ki so dosegljiva z desnim klikom na stran in izbiro »Inspect«. Na vajah bomo spoznali
delovanje protokola HTTP s programom Wireshark, ki zajame ves omrežni promet, ki ga
generira naša naprava. Ker Wireshark prikazuje ves promet našega računalnika, moramo
uporabiti »filtre«, ki bodo prikazali le željen HTTP promet.
Ko odpremo program Wireshark moramo najprej izbrati vmesnik, na katerem želimo
zajemati promet. Izberite Ethernet. Če niste prepričani, kateri vmesnik je pravilen,
počakajte nekaj sekund in boste v grafičnem vmesniku videli »signal« na posameznem
vmesniku.
Z izbranim vmesnikom potem kliknemo na modro ikono (Plavut) in s tem pričnemo zajem
prometa. V spodnjo vrstico (filter) vpišemo HTTP.
 1
## p2
Laboratorij za telekomunikacije
Promet bomo opazovali za domeno http://vaje.ltfe.org/splet, kjer si bomo ogledali HTTP
komunikacijo za nekaj primerov spletnih strani oziroma aplikacij. Oglejte si prvo serijo
zahtevkov in izpolnite sledeča vprašanja.
Katero HTTP metodo smo uporabili za pridobivanje vsebine?_____________________
Kaj predstavlja polje »Host« ter »Request URI«?_____________________________
Kaj določa parameter »User Agent«?__________________________________________
V katerem zahtevku dobimo vsebino spletne strani ter kakšen tip odgovora je?
____________________________________________________________
Kaj pomenijo posamezne številke: 200 - ______________________, 3xx - _________________________,
404 - _____________________________________, 5xx - _______________________________________.
Sedaj odprite prvo povezavo »Statična spletna stran s sliko« in opazujte razlike v HTTP
poizvedbah.
Koliko odgovorov pošlje strežnik in kaj se nahaja v posameznem odgovoru?
___________________________________
3. Statične in dinamične spletne strani
Spletna stran je lahko sestavljena iz več resoursov (besedilo, slike, …), ki določajo njeno
vsebino ter njeno obliko (pisave, razporeditev na zaslonu, barve, okvirji, …). Vsebina, oblika
in vključevanje drugih resoursov je združeno v klasični strani HTML, ki ste jo opazovali na
koncu prejšnje naloge.
a) Statične spletne strani
Statične spletne strani so sestavljene iz statične HTML kode, ki se ne spreminja (spremeni
lahko le programer). Vsi viri, ki jih spletna stran potrebuje za delovanje, so vnaprej določeni
in shranjeni na strežniku.
Za spletno stran http://vaje.ltfe.org/splet/staticna_s_sliko.html si oglejte html kodo z
desnim klikom na spletno stran ter »Ogled vira strani«.
Kateri statični vir vidite ter kakšen je njegov url?__________________________________
b) Dinamične spletne strani - kalkulator
Dinamične spletne strani spreminjajo svojo vsebino glede na obnašanje uporabnika. To
pomeni tudi, da bo spletna stran imela v ozadju (backend) neko obliko logike, ki jo
dosežemo z programiranjem.
Odprite povezavo http://vaje.ltfe.org/splet/server_side_rendering.php ter v spletno formo
vpišite poljubne številke.
 Katera metoda se uporablja za pošiljanje podatkov v spletni formi?__________________
 2
## p3
Laboratorij za telekomunikacije
Katere podatke smo poslali v HTTP poizvedbi?____________________________________
Katera sprememba je narejena v HTML-ju po oddanem obrazcu?____________________
Kje se izvrši php koda (na strani odjemalca/strežnika)?____________________________
Na povezavi na dnu spletne strani si oglejte izvorno kodo na strežniku in odgovorite na
naslednja vprašanja.
Kje se začne in konča programski blok kode?____________________________________
V kateri vrstici kode se shranijo spremenljive naše POST poizvedbe?_________________
c) Dinamične spletne strani – števec obiskov
Odprite povezavo http://vaje.ltfe.org/splet/server_side_rendering_sql.php in jo nekajkrat
osvežite.
Kako si spletna stran »zapomni« števec obiskov?_______________________________
d) Spletna stran z izvajanjem na strani brskalnika – spletni kalkulator
Odprite povezavo http://vaje.ltfe.org/splet/client_side_rendering.html in vpišite številke v
vnosna polja.
Ali je odziv hitrejši kot v prvem primeru spletnega kalkulatorja?______________________
Kje se izvaja koda kalkulatorja?_______________________________________________
Odprite »ogled vira strani« in si oglejte kje se izvaja koda za računanje.
Zakaj se koda za računanje ne prenese kot lasten vir v HTTP zahtevku?
________________________________________________________________
4. Spreminjanje kode na strani uporabnika
Vso HTML ter Javascript kodo, ki nam jo vrne HTTP poizvedba, lahko poljubno spreminjamo
na strani odjemalca v brskalniku. Vse spremembe bodo vidne samo nam in se bodo
ponastavile, ko naredimo novo poizvedbo po istem spletnem viru.
Odprite povezavo http://vaje.ltfe.org/splet/staticna_s_sliko.html in z desnim klikom na
spletno stran izberite opcijo »Preglej«. Na desni strani se vam bo odprlo okno, ki vsebuje
vse HTML elemente naložene spletne strani. Z desnim klikom na poljuben HTML element
lahko izberete opcijo »Edit as HTML«.
Spremenite HTML tako, da bo prikazoval logotip FE.
Narejena sprememba: ______________________________________________________.
5. Spletni programski vmesnik (Web API)
API-ji nam omogočajo, da programi med seboj komunicirajo. To vključuje prenos podatkov
iz namenskih spletnih strežnikov s pomočjo HTTP zahtev.
Za pošiljanje HTTP zahtev lahko uporabljamo CLI (command line interface) orodje curl.
 3
## p4
Laboratorij za telekomunikacije
Možnosti orodja curl si lahko ogledamo z ukazom curl -h.
a) Zahteve z orodjem curl (z postman-echo)
Če želimo strežniku poslati GET request: curl https://postman-echo.com/get
Če želimo poslati POST request: curl -X POST -d "foo=bar&x=10" https://postman-
echo.com/post
Če si želimo ogledati HTTP header: curl -H "X-Demo: test" https://postman-echo.com/headers
b) Demonstracija uporabe API z pomočjo deckofcardsapi
S pomočjo deckofcardsapi bomo odigrali partijo vojne. Vsi ukazi dostopni na spletni strani
deckofcardsapi.com.
Ustvarite si kupček kart z ukazom: curl https://deckofcardsapi.com/api/deck/new/shuffle/?
deck_count=1
Kaj je ID (identifikator) vašega kupčka? __________________________________
Povlečite 2 karti (ena za igralca A, druga za igralca B). To lahko storite z ukazom:
curl "https://deckofcardsapi.com/api/deck/$deck_id/draw/?count=2"
Ukaz lahko ponavljate dokler vam v kupčku ne zmanjka kart. Če se nam zdi, da naš
nasprotnik goljufa, lahko kupček premešamo z <deck ID>/shuffle/
c) BLACKJACK
1) Ustvari kupček kart. Identifikator kupčka: _______________
2) Razdeli karte. Igralec dobi dve karti, delilec dobi dve karti. Vse karte se vlečejo iz
začetnega kupčka.
Igralec: ____________________________ Delilec: ____________________________
3) Izračunaj vrednost kart (karte 2-10 so vredne toliko kot njihova številka, Janez, Kraljica,
Kralj 10, As pa je lahko vreden 1 ali 11, odvisno od tega kaj je za igralca bolje).
4) Glede na vrednost trenutnih kart imaš 3 izbire (tvoj cilj se je približati, a ne presežti,
21):
- HIT (povlečeš še eno karto iz kupčka)
- STAND (ne narediš nič)
5) Delilec vleče karte dokler nima 17 ali več. Glede na številke po končanem vlečenju
kart določimo izid: igralec > 21 → bust, delilec > 21 → igralec zmaga, oboji ≤ 21 → višja
vrednost zmaga, enako → push (neodločeno).
 4
