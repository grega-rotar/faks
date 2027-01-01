## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Vaja: PiHole DNS
Namen:
Namen vaje je spoznavanje postopkov pri registraciji in nastavitvahdomen ter preverjanje delovanja
nastavitev DNS na domačem računalniku s pomočjo PiHole. Vajo boste izvajali na omrežju LTFE
(zelena pika).
1. Splošno o domenah
Domenska imena so sestavljena po določenih pravilih iz črk, številk, vezajev in pik, ki ločujejo
posamezne dele hierarhično sestavljenih imen z dolžino do 63 znakov. V spodnji tabeli poimenujte
posamezne sklope za primer www.ltfe.org, ki predstavlja t.i. FQDN (angl. Fully Qualifed Domain
Name).
 Del Kratica Angleški naziv Slovenski naziv
org
ltfe
www
Marsikdaj del www izpustimo, saj strežnik predvidi, da želite dostopati do spletnega strežnika.
Med domenami srečamo različne tipe, npr: povsem splošne in dostopne vsakomur (gTLD),
pripadajoče državam in mestom (ccTLD), nove domene, ki jih ne moremo razvrstiti med druge tipe
(nove TLD), in internacionalizirane domene IDN (IDN SLD). V polja vnesite po 3 primere za vsak tip.
gTLD: _______________________________________ ccTLD: ___________________________________
Nove TLD: ___________________________________ IDN SLD: _________________________________
2. Preverjanje nastavitev DNS na računalniku
Pregled nastavitev DNS na vašem računalniku preverite z ukazom ipconfg /all. Rezultate vpišite v
tabelo.
 PARAMETER Dodeljena vrednost
 DNS strežnik 1
 DNS strežnik 2
 1
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ali se kateri od naslovov strežnika DNS pojavi ob izvedbi ukaza nslookup? ___________________________
Kako imenujemo tak strežnik DNS? __________________________________________________________
Katere vrste imenskih strežnikov poznamo (po hierarhiji)?
  najvišje (nad vsemi): ___________________, kaj ta ve/pozna: _____________________________
  nivo nižje: ____________________, kaj ti vedo/poznajo: __________________________________
  nivo nižje: ____________________, kaj ti vedo/poznajo: __________________________________
Skicirajte shemo DNS poizvedbe po prej ustvarjeni spletni strani, ko naslov prvič vnesete v vaš
brskalnik.
3. PiHole DNS strežnik
Za najboljše razumevanje delovanja DNS, si lahko postavimo svoj lasten DNS strežnik z sposobnostjo
blokiranja domen in preslikav naslovov. PiHole je t.i. DNS »sinkhole«, ki ščiti vaše naprave pred
neželenimi vsebinami, brez uporabe programske opreme na dejanski napravi. Osnovna postavitev
PiHole DNS bo potekala na Raspberry Pi.
- namestitev okolja
Do Raspberry Pi lahko dostopamo z programom PuTTY, preko protokola SSH. V PuTTY vnesemo
uporabniško ime (pi) in IP naslov naprave. Raspberry Pi poganja operacijski sistem Linux (Raspbian).
Za prijavo uporabimo uporabniško ime (pi) in geslo (raspberry). Vsakemu Raspberry-ju je dodeljen
njegov lasten IP, ki vam ga poda asistent. IP vašega Raspberry Pi: _____________________________________.
 2
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Po prijavi lahko namestimo PiHole z ukazom: sudo curl -sSL https://install.pi-hole.net | bash Za
namestitev sledimo navodilom na zaslonu. Geslo za dostop do uporabniškega vmesnika nastavimo z
ukazom: sudo pihole setpassword in si ga zapišemo: ________________________________. Za spremembo
gesla moramo ponovno zagnati Pi z ukazom sudo reboot.
- dostop do dashboarda (nastavitev PiHole)
Do nastavitev na PiHole-u lahko dostopamo z lokalnega računalnika, preko brskalnika, kjer vnesemo
»https://<ip-raspberry>/admin«.
- nastavitve dns strežnika na lokalnem računalniku
Če želimo uporabljati naš nov DNS strežnik, moramo na lokalnem računalniku spremeniti nastavitve
DNS. To lahko storimo v nastavitvah omrežja. Pod DNS strežnik vnesemo IP naslov PiHole-a.
- testiranje delovanja
Odprite poljubno spletno stran in si oglejte promet na PiHole dashboard-u. Kaj vidite? Dodajte nov
lokalni DNS vnos na dashboard-u pod »Local DNS«, »DNS records«. Domenski naslov je lahko
popolnoma poljuben.
Dodajte DNS vnos za računalnik svojega soseda. IP naslov soseda: ____________________________________.
Domenski naslov vašega soseda: _______________________________________________________________________.
V ukaznem pozivu (CMD) izvedite ukaz »nslookup <domenski naslov vašega soseda>«. Kaj se izpiše? Ali
lahko pingate domenski naslov vašega soseda?
PiHole omogoča tudi blokiranje domen (blocklist). Dodajte soseda na seznam blokiranih domen. Ga
potem lahko pingate?
 3
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Z postavljenim PiHole strežnikom ponovno narišite lokalno DNS poizvedbo:
S pomočjo PiHole DNS strežnika si lahko ogledamo tudi zgodovino DNS poizvedb. To lahko storimo v
»Query Log« meniju na dashboard-u.
4. Preverjanje začasno hranjenih vnosov DNS na računalnikov
Vaš računalnik si odgovore s strežnikov začasno hrani (angl. DNS cache), saj si lahko s tem zmanjša
število poizvedb v internet in tudi obremenitve povezav. Vsak zapis v teh shrambi se hrani le določen
čas (angl. Time-to-Live), kar določijo sistemski administratorji posamezne domene. Pozor: naziv TTL je
enak tudi številu preostalih skokov pri posredovanju paketov IP, kjer čas ne igra vloge. Izpis začasne
lokalne shrambe parov naslov - številka IP je v konzoli računalnika dosegljiv z znanim ukazom in
dodatnim parametrom: ipconfg /displaydns.
Ali na seznamu opazite domenski naslov vašega soseda? ______________________________________________.
Kaj se zgodi če zaženemo ipconfg /fushdns? ___________________________________________________________.
Za konec še splošne informacije glede samega protokola DNS:
DNS zahteve se pošiljajo na vrata __________, in uporabljajo transportni protokol ______________. Deluje
na TCP/IP sloju ____________.
Po koncu vaje izbrišemo PiHole z ukazom pihole uninstall.
 4
