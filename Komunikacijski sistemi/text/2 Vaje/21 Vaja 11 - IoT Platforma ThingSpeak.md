## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Naloga: IoT in ThingSpeak
Namen:
Namen vaje je vzpostavitev sistema za zajem parametrov okolice, njihov prenos do spletne platforme
ThingSpeak in seznanjanje z njenimi osnovnimi funkcijami.
1. Splošna arhitektura IoT
IoT arhitektura je osnovana na številnih senzorjih, ki izmerjene vrednosti prek majhnih in energijsko
učinkovitih platform pošiljajo v oblak z uporabo žičnih ali brezžičnih komunikacijskih vmesnikov. Ti podatki se
v oblaku shranijo, lahko pa tudi obdelajo in ponudijo končnim uporabnikom v obliki prijaznih uporabniških
storitev (npr. grafični prikaz, obvestila po e-pošti) oz. programskih vmesnikov API, ki so na voljo razvijalcem
novih storitev. Splošna arhitektura IoT z glavnimi gradniki je prikazana na naslednji sliki.
2. Spletna platforma IoT: ThingSpeak
Na vajah boste uporabili rešitev ThingSpeak, dosegljivo na naslovu https://thingspeak.com/, za katero je
potrebno opraviti brezplačno registracijo (angl. Sign Up) z vašim e-naslovom. Lastnik platforme je hkrati tudi
ponudnik znanega orodja Matlab, zato prijava poteka v skupen MathWorks račun. Registracijo morate
opraviti samostojno že pred vajo!
Uporabljeno uporabniško ime (e-naslov):
Po uspešni prijavi v sistem je potrebna vzpostavitev novega
komunikacijskega kanala (angl. New Channel) med ploščo
Arduino in platformo ThingSpeak. Kanal predstavlja osnovo za
prenos parametrov z enega ali več senzorjev ter njihov skupni
prikaz v grafičnem vmesniku. Za vsak parameter dodajte vnosno
polje (angl. Field), npr. svetloba ali temperatura. V Arduino skici je
pomemben le vrstni red zapisanih polj, ne pa tudi določena imena
polj pri ustvarjanju kanala!
Kanal lahko pred shranjevanjem opremite tudi z lokacijo senzorjev,
naslovom objavljene programske kode na GitHub-u in kazalcem na
YouTube predstavitev delovanja sistema. Po shranjevanju v
zavihku Sharing nastavite javni značaj podatkov (angl. Share
channel view with everyone), da bodo podatki dostopni vsem tudi
brez posebnega ključa za branje.
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Za povezljivost vaše Arduino skice s platformo ThingSpeak se potrebujejo identifikacijski parametri, nastali
med procesom ustvarjanja kanala:
 • identifikacija kanala (angl. Channel ID), na katerega boste dostavljali podatke in bo služil tudi kot
 številka kanala pri javnem dostopu v obliki https://thingspeak.com/channels/vaš_Channel_ID;
 • skrivni ključ za pisanje (angl. Write API Key), namenjen avtentikaciji vaše Arduino plošče na
 platformi ThingSpeak (ključi so dosegljivi v zavihku API Keys),
 • skrivni ključ za branje (angl. Read API Key), namenjen branju shranjenih podatkov v primeru, da so
 podatki shranjeni kot zasebni (vaši bodo javni, ta ne bo potreben!).
Vnesite identifikacijo ustvarjenega kanala (Channel ID): ____________________________________
Vnesite skrivni ključ za pisanje (Write API Key): ___________________________________________
3. ThingSpeak knjižnica in primeri za Arduino
ThingSpeak na spletni strani https://github.com/mathworks/thingspeak-arduino ponuja knjižnico, s katero je
pošiljanje podatkov na strežnik v obliki zahtev HTTP s programerskega stališča zelo poenostavljeno.
Potrebujete le vrstici za nastavitev vsebine vnosnih polj in pošiljanje na vaš kanal na strežniku:
ThingSpeak.setField(1, vrednost_polja1) in ThingSpeak.writeFields(myChannelNumber, myWriteAPIKey).
1. korak - preverjanje knjižnice ThingSpeak: Pod vgrajenimi primeri v Arduino IDE (File -> Examples)
preverite, ali je knjižnica nameščena. Knjižnico sicer namestite ali posodobite z izbiro Tools -> Manage
Libraries (oz. z ikono knjig na levi v Arduino IDE), kamor v iskalno okno na vrhu vnesite »ThingSpeak«.
Sistem bo samodejno poiskal zadnjo različico »ThingSpeak by MathWorks«, ki jo namestite na novo oz.
posodobite. Nato najprej usposobite branje senzorjev v korakih 2 in 3.
2. korak - priprava senzorja temperature: Za delo boste uporabili Arduino IKT ščit, sestavljen med prvo
vajo. Senzor, ki ga uporabljamo za zaznavo temperature je BME280.
➔ Poskrbite, da je v okolju Arduino nameščena najnovejša različica knjižnice BME280 avtorja Tyler Glenn.
➔ S pomočjo vgrajenega primera izmerite parametre prostora. Odprite, naložite in poženite primer File->
Examples->BME280->BME_280_I2C_Test. Rezultat preberite v oknu Serial Monitor.
Spremenite Baud Rate na 9600!
3. korak - priprava senzorja svetlobe: Za delo boste uporabili senzor VEML6040, ki deluje preko vodila
I2C.
➔ Poskrbite, da je v okolju Arduino nameščena knjižnica VEML6040. Knjižnico preverite v oknu Tools->
Manage Libraries. V iskalnik vpišite VEML6040 in preverite, ali je nameščena najnovejša različica knjižnice
VEML6040 avtorja thewknd.
➔ S pomočjo vgrajenega primera določite osvetlitev prostora (lux) in barvno temperaturo (K). Odprite,
naložite in poženite primer File->Examples->VEML6040->auto_mode. Rezultat preberete v oknu Serial
Monitor.
4. korak - avtentikacija uporabnika (secrets.h): Iz primerov odprite File -> Examples -> ThingSpeak
-> ArduinoEthernet -> WriteMultipleFields. Ob odpiranju se vam v desnem zavihku odpre tudi datoteka
secrets.h, ki je vključena iz praktičnih razlogov: v njej se določijo vrednosti, ki javnosti ne smejo biti dostopne
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
(npr. naslov MAC, številka vašega kanala, skrivni API-ključi, gesla za dostop do WiFi in podobno). Tako lahko
vašo skico WriteMultipleFields (brez secrets.h) objavite na internetu (npr. na platformi GitHub) brez
razkrivanja občutljivih podatkov. Secrets.h je v WriteMultipleFields vključena z #include "secrets.h".
V datoteko secrets.h zapišite zahtevane parametre:
• v vrstici #define SECRET_MAC {0x90, 0xA2, 0xDA, 0x10, 0x40, 0x4F} spremenite zadnji oktet naslova
 MAC na številko vašega računalnika (nalepka na zaslonu, npr. zadnji oktet 0x4F na 0x17 za PC17),
• v vrstici SECRET_CH_ID 000000 vnesite številko vašega kanala brez narekovajev (npr. 123456) in
• v vrstici #define SECRET_WRITE_APIKEY "XYZ" vnesite vaš skrivni ključ za pisanje (v narekovajih).
5. korak - dopolnitev programa z AI (ChatGPT, Gemini):
S pomočjo umetne inteligence (ChatGPT, Gemini,...) združite vse tri programe (ThingSpeak
WriteMultipleFields, VEML6040 auto_mode in BME280_i2c_test) tako da se bodo podatki zajeti z senzorjev
pisali na platformo ThingSpeak.
Na ThingSpeak pišemo vsakih 30 sekund, drugače nas blokirajo.
Rezultat tega dela naloga naj bodo 3 grafi na ThingSpeaku, ki prikazujejo temperaturo (v °C), vlago (v %) in
osvetlitev (v lux).
4. Oblikovanje grafov na platformi ThingSpeak
Po uspešnem prikazu vsaj 10 meritev izboljšajte izgled uporabniškega vmesnika na strežniku.
1. korak - oblikovanje grafov: Med zavihki na vrhu grafov sta dve možnosti prikaza vsebine:
• Private View: namenjen je ustvarjalcem kanala, kjer se lahko prikažejo tudi zasebni podatki.
• Public View: namenjen je javnemu ogledu kanala, zato je tu več poudarka na oblikovanju.
Izberite »Public view« in nad vsakim grafom ikono svinčnika za urejanje prikaza. Tu
nastavite (lahko le nekaj od navedenih možnosti):
• poimenovanje posameznih osi, barve in stili črt ter ozadja grafa,
• tip prikaza (črta, stolpci, …) in število naenkrat prikazanih vzorcev,
• povprečenje prikaza in glajenje krivulj (npr. statistično drseče povprečje),
• meje prikaznih osi (omejitev prikaza grafa na min./maks.) in druga polja pod »Channel Settings«.
2. korak - dodajanje gradnikov (angl. Widgets): V pogledu grafov obstaja zavihek
za dodajanje gradnikov. K javnemu pogledu (zavihek Public View) dodajte:
• prikaz števca (angl. Gauge) za temperaturo, določite primeren obseg in »rdeče« polje števca;
 celoten obseg od: °C do: °C, rdeče polje se začne pri: °C,
• opozorilno lučko (angl. Lamp indicator) za svetlobo, ko le ta preseže normalno sobno jakost;
 uporabljen prag za povečano svetlobo: (preizkusite z lučko telefona, svetiti morate
 dlje časa, saj se vrednost na platformo ThingSpeak pošilja le vsakih 30 sekund).
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
5. Dostop do podatkov z javnih kanalov
Primeri javno dosegljivih kanalov se nahajajo na povezavi https://thingspeak.com/channels/public, kjer
obstaja tudi iskalnik po vsebini ali uporabnikih. Ker smo blizu praznikov, za začetek preučite delovanje storitve
CheerLights (ID kanala = 1417). Osnovno arhitekturo te znane storitve narišite spodaj, več o njej najdete na
https://cheerlights.com oz. na spletnih iskalnikih.
