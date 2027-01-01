## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Naloga: Brezžične komunikacije Wi-Fi
Namen:
Namen vaje je spoznati postopke postavitve in upravljanja domačega brezžičnega omrežja
(Wi-Fi) z osrednjim elementom – brezžičnim usmerjevalnikom. Obravnavani osnovni parametri
so nujni za zagotavljanje učinkovitih in varnih brezžičnih povezav.
1.Osnovne nastavitve brezžičnega dela domačih usmerjevalnikov
Domači brezžični usmerjevalnik WR (angl. WIreless Router) lahko vsebuje več možnosti
vzpostavljanja povezav do odjemalcev/interneta. Pojasnite namen naslednjih začetnih
konfiguracij te naprave:
 a) Dostopovna točka AP (angl. Access Point)___________________________
 b) Odjemalec (angl. Client)_________________________________________
 c) Ponavljalnik (angl. Repeater)_____________________________________
Na radijskem delu obstaja več različic oz. generacij, vsaka od njih omogoča tipično višje
prenostne hitrosti, večje število uporabnikov, boljše pokrivanje z naprednimi antenskimi sistemi
(MIMO) in/ali boljše možnosti varčevanja z energijo (npr. uporaba za senzorje IoT). V spodnjo
tabelo vnesite lastnosti posameznih generacij (pomagajte si s spletom ali s prosojnicami s
predavanj).
Različica Generacija Frekvenčni Največja širina Najvišja Praktičen
 pasovi (GHz) kazala (MHz) teoretična hitrost primer
 (Mbit/s) hitrosti
802.11n Wi-Fi 4
802.11ac Wi-Fi 5
802.11ax Wi-Fi 6
802.11be Wi-Fi 7
Na posameznih frekvenčnih pasovih veljajo določene dobre prakse in pravila. Izpolnite
naslednja polja.
Dovoljeno število kanalov na 2,4 GHz v EU:__________, drugje npr. na Japonskem:_______.
Centralna frekvenca 1. kanala: _____________GHz in zadnjega: __________________GHz:
Ugotovljen razmik med kanali: ________MHz. Kaj opazite?_______________________.
Priporočena pasovna širina na 2,4 GHz: _______________MHz, možna tudi __________MHz.
Katerim kanalom na 5 GHz se moramo izogibati zaradi možnih motenj vremenskih
radarjev?__________.
Katere pasovne širine kanalov je priporočljivo uporabiti na 5 GHz: _________MHz, največ
do:________ MHz.
 1
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
2.Vzpostavitev topologije z domačim usmerjevalnikom in prvi zagon
Brezžični usmerjevalnik Innbox U92 (WR) povežite po zgledu prejšnje vaje (Domače omrežje)
tako:
 • Kable UTP med računalniki in vtičnicami FE izvlecite s panela in jih vklopite v vhode
 LAN na WR,
 • Z drugim kablom UTP povežite WR vhod WAN na vtičnico FE na panelu.
Po povezavi kablov priključite napajanje in izvedite reset. To storite tako, da se v spletnem
brskalniku povežete na upravljavsko okno usmerjevalnika na naslovu 192.168.1.1, vnesite
admin za uporabniško ime in geslo. Nato v zavihku system na levi strani poiščete
Reboot/restore in tam izberete Restore device.
3. Parametri brezžičnega dela usmerjevalnika
Kratek pregled nastavitev Wi-Fi je viden na vstopni strani (zavihek »Ststus«, polji »Wi-Fi 2.4
GHz in »Wi-Fi 5 GHz«). Ker je usmerjevalnik Innbox u)2 namenjen operaterski rabi in ni tipičen
sekundarni domači usmerjevalnik, so tu nastavitve na področji 2.4 GHz in 5 GHz ločene, npr.
kot bi imeli dva usmerjevalnika v enem. Prav tako ta WR že v osnovi podpira 4 brezžična
omrežja (z imeni SSID), kot lahko na FE vidite v obliki »Eduroam«, »FE-user« in »FE-guest«
iz ene same dostopovne točke.
Ali status Wi-Fi povezav po resetu prikazujeta delujoče stanje Wi-Fi (enabled)?__________.
Zakaj se priporoča, da je Wi-Fi privzeto izkopljen?_________________________________.
Pojasnilo: enostavni domači usmerjevalniki omogočajo privzeto le 1 SSID s skupnim
upravljanjem radijskega dela (2,4 in 5 GHz združeno) ter več načinov delovanja te naprave
(npr. tudi kot odjemalec in ne samo kot dostopovna točka).
Aktivacija vmesnika Wi-Fi: V upravljavskem vmesniku izberite zavihek »Wi-Fi« in v njem na
levi »Wi-Fi 2.4 GHz«. Privzeto stanj po resetu WR kaže, da SSID 1 na 2,4 GHz ni omogočen.
Ta SSID 1 aktivirajte (Enable), vse ostale SSID (2,3 in 4) pa onemogočite (kljukice odstranite).
Nato na dnu strani izberite gumb Apply Settings. Prvi SSID mora bit sedaj aktiviran, zato izpišite
privzete nastavitve.
Privzeto ime SSID 1 na 2,4 GHz: _____________________________
 a) Pregled privzetih nastavitev varnosti Wi-Fi
 V zavihku »Wi-Fi« v razdelku »Wi-Fi 2.4 GHz« nadaljujte s pregledom privzetih
 nastavitev varnosti.
 Varovanje na brezžičnem delu (Security mode): _______________________.
 Katera druga možnost varovanja brezžičnega dostopa še obstaja: ________________.
 Privzeta vrsta zaščite WPA (WPA mode): ____________________________________.
 Katere druge možnosti zaščite WPA še obstajajo: _____________________________.
 Katere vrste šifriranja obstajajo (Encryption)? K vsaki pripišete stopnjo varnosti (1-3, 1
 najmanjša): ____________________________________________________.
 V katerih okoljih se uporablja tip vranosti WPA »802.1x« (pod WPA
 type):___________.
 2
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
 V katerih okoljih se uporablja tip varnosti WPA »PSK string« (pod WPA type):
 __________.
 V čem se razlikuje prijava v brezžično omrežje pri 802.1x in PSK:
 ______________________________.
 b) Priporočene nastavitve varnosti Wi-FI.
 Po pregledu privzetih nastavitev varnosti sedaj WR nastavite za domačo varno uporabo
 tako:
 - Spremenite SSID 1 na 2,4 GHz na »Miza <vaša_št_mize>, kaj ste
 izbrali?_________
 - Za varnost nastavite (Security/WPA mode/ncryption) izberite najboljšo zaščito v
 domačem omrežju. Kaj ste izbrali___________. Kateri standard WPA je danes
 zadnji in s tem najboljši? ____________.
 - Geslo PSK za dostop do omrežja nastavite na vsaj 8 znakov, kaj ste izbrali?
 ___________________.
 c) Nastavitve radijskega kanala
 Po osnovnih nastavitvah varnosti je potrebno določi še posebnosti radijskega vmesnika
 (npr. frekvence in širine kanalov ter različice Wi-Fi). To storite pod Wi-Fi in »Advanced
 setup 2.4 GHz« na levi strani.
 Koliko omrežij Wi-Fi lahko postavite na 2,4 GHz, da se njihovi kanali ne prekrivajo?
 __________.
 Ocenite del zasedena spektra na 2,4 GHz, če je nastavljen kanal širine 40 MHz:
 __________%.
 Kanal boste nastavljali ročno s pomočjo pregleda zasdenosti kanalov. Opazovanje
 zasedenosti omogoča že vaš mobilni telegon z različnimi aplikacijami (s ključno besedo
 »wifi«). Namestite si eno od njih (na Androidu »WiFi Analyzer«) in spodaj narišite
 približni spekter signalov z izstopajočim SSID (npr. po moči, po širini, po različici). Slika
 je lahko približna.
Na kateri kanal na 2,4 GHz bi postavili novo dostopovno točko?_________________.
 3
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Kateremu kanali bi se zagotovo izognili, zakaj?______________________________.
Kako bi z oceno 1(min) – 10(maks) ocenili prektivanje izbranega kanala s sosednjim?______.
Sedaj v upravljavskem vmesniku pod »Wi-Fi« in »Advanced Setup 2.4 GHz« nastavite izbran
kanal (Wi-Fi channel), njegovo pasovno širino (Bandwidth« na 20 MHz, različico (802.11
mode) pa na najboljšo.
S telefonom preverite, ali so spremembe vidne in se na to omrežje tudi povežite. Vsake toliko
preverite parametre (kanale, pasovne širine, sprejemne moči) sosednjih dostopovnih točk. V
primeru večjih prekrivanj kanalov skupaj s sosedi poiščite ustrezen kompromis in se
dogovorite za nastavitve, ki ustrezajo vsem.
4. Testiranje hitrosti na Wi-Fi omrežju 2,4 GHz
Hitrost prenosa boste opazovali na telefonu (brezžično) in na računalniku (žično). Na
računalniku obiščite spletno stran https://www.speedtest.net/, na telefon pa si naložite eno
od znanih aplikacij, npr. Speedtest (Ookla) ali slovensko uradno AKOS Test Net (AKOS).
Zaporedno v razmiku vsaj 1 minute izvedite 3 meritve.
Telefon (hitrost DL): 1: ____________________ 2: ____________________ 3:
_____________________
Telefon (hitrost UL): 1: ____________________ 2: ____________________ 3:
_____________________
Računalnik (na kablu, dovolj je že ena meritev): hitrost DL: _______________ in hitrost UL:
______________
5.Testiranje hitrosti na Wi-Fi omrežju 5 GHz
Telefon (hitrost DL): 1: ____________________ 2: ____________________ 3:
_____________________
Telefon (hitrost UL): 1: ____________________ 2: ____________________ 3:
_____________________
Od česa je odvisna posamezna meritev hitrosti na Wi-Fi? Naštejte nekaj možnih razlogov!
___________________________________________________________________________
___________________________________________________________________________
Zakaj prihaja do razlik v hitrosti med 2,4 ter 5 GHz?
___________________________________________________________________________
___________________________________________________________________________
 4
