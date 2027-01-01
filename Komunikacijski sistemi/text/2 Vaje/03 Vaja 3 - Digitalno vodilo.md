## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Digitalno vodilo
Namen:
Namen vaje je spoznavanje osnovnih principov ter zakonitosti digitalne komunikacije ter uporaba
preprostega digitalnega vodila.
 1. Digitalno podatkovno vodilo
Kaj je digitalno vodilo?
Vse telekomunikacijske naprave za komuniciranje v svoji notranjosti ali z zunanjim svetom uporabljajo
komunikacijska vodila. To so lahko silno zapleteni brezžični radijski vmesniki ali povsem preproste žične
povezave, kjer prisotnost signala pomeni določeno vnaprej dogovorjeno sporočilo. Za prenašanje večjih
količin podatkov ali zahtevnejših sporočil z enostavno žično povezavo in detektiranjem prisotnosti signala ne
pridemo prav daleč. Dogovoriti se moramo za enoznačno določen postopek komuniciranja, ki se ga držita
tako pošiljatelj kot naslovnik.
Primer takšnega preprostega vodila, ki ga pozna ali uporablja večina sodobnih integriranih vezji, je SPI (angl.
Serial Peripheral Interface Bus). Je standard za sinhrono serijsko pošiljanje podatkov, ki deluje v
dvosmernem (angl. duplex) načinu, kjer komunikacija lahko hkrati teče v obe smeri. Deluje po principu
gospodar/suženj (angl. master/slave), kjer glavna naprava (gospodar) vodi in upravlja komunikacijo s
podrejenimi napravami (sužnji). Za osnovno delovanje potrebuje vsega dva signala, podatkovno linijo in uro.
Če želimo iz podrejene naprave tudi sprejemati sporočila, uporabimo dodatno podatkovno linijo. Še več. Na
isto komunikacijsko vodilo lahko vežemo več podrejenih naprav vzporedno, komu so podatki namenjeni, pa
določamo z dodatnim signalom vsakemu odjemalcu (SS – Slave Select).
Preprost primer integriranega vezja, ki uporablja digitalno vodilo, je pomikalni register (angl. Shift Register).
Pomikalni register podatke sprejme v zaporednem (serijskem) načinu in jih na svoje izhode premakne
paralelno. Pomikalni register serije 74HC595, ki je nameščen na IKT ščitu, vsebuje 8 digitalnih izhodov ter
številne kontrolne linije.
 Slika 1: Pomikalni register 74HC595
Izhodi registra so označeni s črkami Q0 – Q7. Izhod Q7S je linija iz pomikalnega registra namenjena kaskadni
vezavi več čipov. Na Vcc pripeljemo +5V, na GND pa 0V. V pomikalni register podatke vpišemo s pomočjo
treh kontrolnih linij: DS (Serial Data In), STCP (Latch input) in SHCP (Shift Register Clock input). Kontrolni
liniji MR ter OE sta že vezani na logično 1 in 0 tako, da naš čip pravilno deluje.
Naloga A: Vzpostavite razvojno okolje Arduino
Povežite Arduino na osebni računalnik, zaženite Arduino razvojno okolje. V Upravitelju naprav (angl. Device
manager) preverite in zapišite številko vrat za vašo Arduino ploščo (COM)
Številka dodeljenih COM vrat (vidno tudi iz upravitelja naprav, angl. Device manager): _____________
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Na logične izhode pomikalnega registra so na našem IKT Arduino ščitu vezane SMD svetleče diode. Tako
lahko vizualno preverimo rezultat komunikacije. Pri tem pazimo, da se nogic pomikalnega registra ne
dotikamo, kadar te niso ustrezno krmiljenje preko Arduina, saj lahko čip z nabojem našega telesa spravimo
v neznano stanje.
Določite, na katere pine razvojne ploščice Arduino Mega ADK so priklopljeni komunikacijski vodi pomikalnega
registra (pomagajte si s shemo na Sliki 2).
 DS: Digital pin __________ , SHCP: Digital pin __________ , STCP: Digital pin __________
 Slika 2: Shema izdelanega Arduino ščita
Naloga B: Komunicirajte s pomikalnim registrom
Preko serijske povezave na izhode pomikalnega registra pošljite 8-bitno vrednost, kot je predvideno v
navodilu vaje (spodaj). Komunikacija s pomikalnim registrom poteka skladno s časovnim diagramom.
 +5V
 DS 0 1
 0V
 SHCP
 STCP
 Slika 3: Časovni potek komunikacije s pomikalnim registrom
 1. Na izhod pomikalnega registra pošljite vrednost B01010101
 2. Na izhod pomikalnega registra pošljite vrednost B10011001
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Za nastavljanje logičnih vrednosti na digitalnih izhodih Arduina uporabljajte vgrajeno funkcijo digitalWrite. V
funkciji setup() ne pozabite s funkcijo pinMode nastaviti uporabljenih pinov kot izhode!
 digitalWrite(ŠT_PINA, LOGIČNO_STANJE); in pinMode(ŠT_PINA, OUTPUT);
Pomoč: Kako se lotiti pisanja programa?
 1. korak Vse tri linije (DS, SHCP, STCP) nastavim na logično 0.
 2. korak Linijo DS nastavim na željen podatek (LED on -> 1, LED off -> 0).
 3. korak Linijo SHCP (ura) nastavim na logično 1.
 4. korak Linijo SHCP (ura) nastavim na logično 0.
 5. korak Ponovim korak 2 – 4 še 7×
 6. korak Linijo STCP (ura) nastavim na logično 1.
 7. korak Linijo STCP (ura) nastavim na logično 0.
Ko zaključite s korakom 7, ste v pomikalni register zapisali 8 bitov informacije in vrednost prenesli na njegove
izhode, zato morajo (nekatere) SMD LED zasvetiti.
Dodajte nekaj časovne zakasnitev s funkcijo delay() in kodo ponovite.
Naloga C: Komunikacijo zapišite s funkcijo
 void posljiPodatek(char podatek)
Komunikacijo v nadaljevanju vaje pretvorite v svojo funkcijo. Ta naj kot parameter vzame 8-bitno vrednost,
ter jo pošlje pomikalnemu registru.
Kako v programskem jeziku C primerjamo bitno vrednost dveh števil? _______________________________
Kako v programskem jeziku C premaknemo bite za 1 mesto v desno? _______________________________
Naloga D: Ustvarite animacijo z LED diodami
Z vpisovanjem poljubnih 8-bitnih podatkov v pomikalni register ustvarite spreminjajoč vzorec na LED diodah
pomikalnega registra. Med posameznimi koraki naredite ustrezno zakasnitev (angl. delay). Vzorec naj ima
vsaj 4 različna stanja.
Primera vzorcev (komunikacijo opravite s pomočjo funkcije):
 • B10000001 -> delay -> B11000011 -> delay -> B11100111 -> delay -> B11111111 -> delay
 • B11100111 -> delay -> B11000011 -> delay -> B10000001 -> delay -> B00000000 -> delay
 2. Digitalno podatkovno vodilo z naslavljanjem
Kaj je digitalno vodilo I2C?
Pogosto želimo vzpostaviti komunikacijo z večjim številom zunanjih naprav. Samo po sebi to ni pretirano
zahtevna naloga, le do vsake naprave moramo ločeno pripeljati povezave za uro, podatke in zapah (clock,
data, latch -> SHCP, DS, STCP). Težave nastopijo, ko število naprav naraste do te mere, da količina potrebnih
povezav preseže število razpoložljivih priključkov krmilnika, ali pa dosežemo prostorske omejitve na tiskanem
vezju oziroma uporabljenem konektorju.
Tehnološko preprosta rešitev je uporaba skupnega vodila za vse naprave in njihovo ločevanje z naslavljanjem.
Pri tem lahko komunikacija poteka v obe smeri in med poljubnimi napravami povezanimi na isto vodilo, a le
med dvema napravama sočasno. Primer takšnega vodila je danes izjemno razširjen I2C (angl. Inter-
Integrated Circuit) podjetja Philips.
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
I2C je serijski komunikacijski protokol, ki omogoča prenos podatkov med integriranimi vezji na kratkih
razdaljah. Za komunikacijo uporablja samo dve liniji: podatkovno (SDA) za prenos podatkov in urno (SCL) za
sinhronizacijo. Protokol deluje na principu nadrejen-podrejen, kjer nadrejena naprava generira urni signal in
sproži komunikacijo z eno ali več podrejenimi napravami. Vsaka podrejena naprava na vodilu ima edinstven
7-bitni ali 10-bitni naslov, kar omogoča nadrejeni napravi, da izbere, s katero napravo želi komunicirati.
Zaradi svoje preprostosti, nizke porabe energije in majhnega števila potrebnih povezav se pogosto uporablja
v vgrajenih sistemih za komunikacijo s senzorji, pomnilniki in drugimi perifernimi napravami.
 Slika 4: Vezava nadrejenih/podrejenih naprav na enotno vodilo
Naloga A: Preberite naslova podrejenih naprav
Na IKT ščit previdno nasadite razširitveni modul s senzorji. Modul je obrnjen navzgor, na IKT ščit pa ga
nasadite, kadar je Arduino izključen iz USB povezave z računalnikom. Na skupnem I2C vodilu sta nameščena
senzorja osvetlitve okolice VEML6040 in senzor temperature, vlažnosti ter zračnega pritiska BME280.
➔ S pomočjo vgrajenega primera preberite oba naslova podrejenih naprav prisotnih na I2C vodilu. V okolju
Arduino IDE odprite vgrajen primer: File->Examples->Wire->i2c_scanner
Skico naložite na Arduino in jo poženite. Naslova I2C naprav: _____________ in _____________.
Naloga B: Izmerite barvno temperaturo okolice
Senzor VEML6040 meri barvne komponente svetlobe (rdeča, zelena, modra, bela), poda njihovo intenziteto,
izračuna barvno temperaturo v K, ter osvetlitev v lux.
➔ Poskrbite, da je v okolju Arduino nameščena knjižnica VEML6040.Knjižnico preverite v oknu Tools->
Manage Libraries. V iskalnik vpišite VEML6040 in preverite, ali je nameščena najnovejša različica knjižnice
VEML6040 avtorja thewknd.
➔ S pomočjo vgrajenega primera določite osvetlitev prostora (lux) in barvno temperaturo (K). Odprite,
naložite in poženite primer File->Examples->VEML6040->auto_mode. Rezultat preberete v oknu Serial
Monitor.
Osvetlitev prostora, kadar senzor usmerite proti luči na stropu: _____________ K, _____________ lux.
➔ V senzor z razdalje 20 cm posvetite z lučko telefona. Preračunajte % barvnih komponent.
 Redeča: __________ %, Zelena: __________ %, Modra: __________ %, Bela: __________ %
Naloga C: Izmerite temperaturo, vlažnost in zračni tlak v prostorju
Senzor BME280 meri temperaturo, vlažnost ter zračni tlak. Za pravilno interpretacijo podatkov potrebuje
kalibracijske vrednosti in ustrezno matematično obdelavo. Ta je vgrajena v knjižnici BME280.
➔ Poskrbite, da je v okolju Arduino nameščena najnovejša različica knjižnice BME280 avtorja Tyler Glenn.
➔ S pomočjo vgrajenega primera izmerite parametre prostora. Odprite, naložite in poženite primer File->
Examples->BME280->BME_280_I2C_Test. Rezultat preberite v oknu Serial Monitor.
 ►►► V kodi spremenite Baud Rate na 9600! ◄◄◄
 Temperatura: __________ °C, Vlažnost: __________ %, Pritisk: __________ Pa
