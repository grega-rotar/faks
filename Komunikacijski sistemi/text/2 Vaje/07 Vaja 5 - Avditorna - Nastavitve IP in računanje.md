## p1
Nastavitve IP in računanje
 Avditorne vaje
 Predmet: Komunikacijski sistemi
 viš. pred. dr. Andrej Štern
© www.ltfe.org 1
## p2
Namen vaje „Nastavitve IP in računanje“
 • Spoznavanje in utrjevanje omrežnih nastavitev IP
 − utrjevanje izračunov naslovnega prostora IP
 − postopki konfiguracije žične omrežne povezave
 − preverjanje delovanja omrežja IP z osnovnimi ukazi
© www.ltfe.org 2
## p3
Hierarhija naslovnih prostorov
 • Primerjava s telefonskimi številkami
 − zapis +386 41 123 456 vs. 193.77.79.5/24
 − razdelitev na omrežni in uporabniški del
 • uporaba omrežne maske, ki določa, kam naj se usmeri klic +33151600700/2 <- Francija
 +49757262313/2 <- Nemčija
 • 1. nivo = država: +386 41 123 456 /prve 3 cifre +17864744783/1 <- ZDA, Kanada
 +1 786 4744783/4 <- ZDA, Miami
 • 2. nivo = operater v državi: +386 41 123 456 /prvih 5 cifer +1 438 4758838/4 <- Kanada, Montreal
 • 3. nivo = uporabniki v državi pri operaterju: +386 41 123 456 /vse cifre
 • Dodatno (uporabniki znotraj omrežja): +386 41 123 456 /desni del
 • pri telefoniji tudi 1 in 2-mestni državni prefiksi
© www.ltfe.org 3
## p4
Parametri pri naslavljanju IP
 • Enoumno določen zapis uporabnika v omrežju: 193.77.79.5/24
 − 193.77.79.5 = uporabniški IP
 − /24 = dolžina omrežne maske (določi omrežje in naslova IP)
 • 24 enic z LEVE strani (binarno): 11111111 11111111 11111111 | 00000000
 • Izpeljani parametri
 − omrežje (angl. Network ID): levi del prekrivanja naslova IP z masko = prvi naslov v omrežju
 − uporabnik (angl. Host ID): desni del prekrivanja IP z inverzno masko (0..0 0..0 0..0 | 11111111)
 − broadcast naslov: Host ID del se nadomesti z enicami = zadnji naslov v omrežju (Net ID + enice)
 − število vseh naslovov IP v omrežju: 2(32-dolžina_maske) = 2(32-24) = 28 = 256
 − število uporabnih naslovov IP v omrežju: 2(32-dolžina_maske)-2 = 2(32-24)-2 = 28-2 = 256-2 = 254
 − prvi uporabni naslov IP v podomrežju: Network ID + 1 (na desni se k Net ID prišteje 1)
 − zadnji uporabni naslov IP v podomrežju: Broadcast – 1 (na desni se od Bcast odšteje 1)
 − privzeti prihod je največkrat prvi uporabni naslov v omrežju, ni pa nujno (včasih je tudi zadnji)
© www.ltfe.org 4
## p5
Primera 193.77.79.5/24 in 193.77.79.50/24
 • 193.77.79.5 (DEC) = 11000001 01001101 01001111 | 00000101 (BIN)
 • 193.77.79.50 (DEC) = 11000001 01001101 01001111 | 00110010 (BIN)
 • Maska /24 = 11111111 11111111 11111111 | 00000000 (BIN)
 − Ali ta dva naslova spadata v isto podomrežje, zakaj?
 − V katerem delu se ta dva naslova razlikujeta?
 − Kateri parametri v omrežju bodo za oba naslova enaki oz. različni?
© www.ltfe.org 5
## p6
Primer 10.20.30.130/25
 • 10.20.30.130 (DEC) = 00001010 00010100 00011110 1|0000010
 • Maska /25 = 11111111 11111111 11111111 1|0000000
 − Koliko tu znaša Network ID?
 − Koliko tu znaša Broadcast naslov?
 − Kako dolga bi morala biti maska, da lahko strežemo 255 uporabnikom?
 − Kateri parametri se s spremembo maske spremenijo?
 Podoben primer bomo podrobneje rešili na vajah!
© www.ltfe.org 6
## p7
Primer 8.8.8.8/5
 • 8.8.8.8 (DEC) = 00001|000 00001000 00001000 00001000
 • Maska /5 = 11111|000 00000000 00000000 00000000
 − Koliko tu znaša Network ID?
 − Koliko tu znaša Broadcast naslov?
 Podoben primer bomo podrobneje rešili na vajah!
© www.ltfe.org 7
## p8
Binarne bližnjice za hitro računanje
 • Primeri za 8 bitov
 − kadar so zaporedne enice z desne (LSB -> MSB) – uporabno pri broadcast naslovih
 • primer: 00011111 <- ena manj od 00100000
 • enica na 6. mestu => 26-1 = 32, ena manj je 31
 − kadar so zaporedne enice z desne, kjer kakšna enica vmes manjka
 • primer: 01111011 <- ena manj od 10000000 in še nekaj manj
 • enica na 8. mestu => 28-1 = 128, ampak manjka tudi enica na 3. mestu (vrednost 4)
 • rešitev: 128 – 1 – 4 = 123 (namesto 1+2+8+16+32+64 = 123)
 0 0 0 0 0 0 1 1 1 1 1
 prenos pri +1 5 enic
 (angl. carry)
 V binarnem: 1 + 1 = 10, 11+1 = 100
© www.ltfe.org 8
## p9
Binarne bližnjice za hitro računanje
 • Primeri za 8 bitov
 + 0
 − kadar so zaporedne enice z leve (MSB -> LSB) – pri maskah
 • primer: 11100000 <- od najvišje vrednosti odštejemo desnih 5 enic
 • 255 – 31 = 224 <= tu si je najbolje zapomniti tabelo na desni
 − premikanje enic levo-desno uporabno za deljenje/množenje z 2
 • primer 1: če bin. vrednost 101 2x povečamo, dobimo 1010
 − 101 = 0101 (BIN) = 5 (DEC), 1010 (BIN) = 10 (DEC)
 • primer 2: koliko je 30 (DEC) v BIN
 − 32 – 2 ni enostavno, ker ima 32 na desni same ničle (00100000)
 Te vrednosti boste vedno srečali v
 − lahko 31 – 1 (00011111 – 1 = 00011110) ali
 decimalnem zapisu omrežnih mask.
 − tudi 15x2 = 00001111 premik v levo = 00011110
 Maske ne morejo vsebovati drugih
 številk kot: 0, 128, 192, 224, 240,
 248, 252, 254 in 255!
© www.ltfe.org 9
## p10
Pripravljena zgoščena pomoč
 • „Plonkci“ za treniranje (angl. Cheat sheet)
 − https://www.google.com/search?q=subnet+cheat+sheet
 • Spletni kalkulatorji omrežij
 − http://jodies.de/ipcalc
 − https://www.subnet-calculator.com/
 − http://www.subnetmask.info
© www.ltfe.org 10
## p11
Pregled nastavitev IP (ipconfig /all)
 Nujni parametri za delovanje
 raznih internetnih storitev!
© www.ltfe.org 11
## p12
Spreminjanje nastavitev 1/2
© www.ltfe.org 12
## p13
Spreminjanje nastavitev 2/2
 NAPREDNI NAČIN (dodatno, za doma)
 Izbira „Ročno“
 Dodeljen IP naslov OBVEZNI PARAMETRI
 vašemu računalniku
 Dolžina maske
 Vnesite prvi
 uporabni naslov v
 vašem podomrežju
 <Ne spreminjajte>
 <Ne spreminjajte>
 IPv6 izklopljen!
 13
© www.ltfe.org 13
