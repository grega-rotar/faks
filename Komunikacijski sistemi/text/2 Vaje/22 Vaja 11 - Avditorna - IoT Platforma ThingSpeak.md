## p1
IoT na platformi ThingSpeak
 Uvod v laboratorijske vaje
 Predmet: Komunikacijski sistemi
 viš. pred. dr. Andrej Štern
© www.ltfe.org 1
## p2
Namen vaje „IoT in ThingSpeak“
 • Spoznavanje
 − osnovnih funkcij IoT-platforme v oblaku ThingSpeak
 Domenski
 11
 − vzpostavitve sistema za zajem parametrov okolice (temperatura, svetilnost)
 strežniki
 − možnosti prenosa do spletne platforme ThingSpeak
 9
 IoT
 Mobilni
 8
 operater
 Domači spletni strežnik
 10
 7
 Svetovni
 Internet
 Domači 10
 usmerjevalnik
 Javni spletni strežniki
 Fiksni
 4 5
 ISP
 Optični/xDSL/
 LAN
 CaTV modem
 6
 Senzorji WAN
 Varnost
 Google,
 1 2 3 12
 Facebook,
 Računalniki, tiskalniki …
© www.ltfe.org 2
## p3
Referenčna arhitektura IoT
 STREŽNIKI STORITVE
 UPORABNIKI NAPRAVE KOMUNIKACIJA
 Brezžično
 INTERNET
 Senzorji / (BT, ZB, WiFi)
 Storitve
 aktuatorji
 (API)
 Naprave
 (IoT HW) Strežniki
 (IoT platforme)
 UPORABNIK
 Računalniki
 OBDELAVA
 STORITEV IoT
 / telefoni PODATKOV IN
 POSREDOVANJE
 / avtomobili
 REZULTATOV
 Senzorji /
 vmesniki
 POSREDOVANJE
 GENERIRANJE IN ZBIRANJE
 PODATKOV PODATKOV
 UPORABNIKI
 NAPRAV
© www.ltfe.org 3
## p4
Uporaba izdelanega ščita
 • Temperaturni senzor MCP970x
 − podatkovni list https://www.microchip.com/en-us/product/MCP9700
 • Lastnosti
 − izhodna napetost 500 mV pri 0 °C (ker se negativnih napetosti ne meri)
 − sprememba izhodne napetosti 10 mV/°C (linearne spremembe)
 Analogni izhod MCP9700
 • Arduino meri napetost z 10-biti oz. 1024 vrednostmi (0-1023)
 na analogni vhod A1
 − pri 0 °C oz. 500 mV: 1023 * (500 mV / 5000 mV) = 102 (vrednost na vhodu A1)
 − pri 35 °C
 • začnemo pri 0 °C oz. 500 mV
 x
 • premaknemo se za
 35 °C * 10 mV/°C = 350 mV
 • prištejemo 500 mV in dobimo
 dejansko napetost 850 mV
 • vrednost 174 na A/D vhodu A1
Vrednosti A/D: 102 pri 0 °C in 174 pri 35 °C
© www.ltfe.org 4
## p5
Zagotavljanje žične komunikacije
 • Povezljivost v žični Ethernet
 − uporaba Ethernet ščita z vezjem W5100
 • vsebovan sklad TCP/IP za razbremenitev Arduino plošče
 • na plošči Arduino teče le knjižnica za komunikacijo z vezjem W5100
 − poznavanje sklada TCP/IP Arduino mikrokontrolerju ni potrebno
 − posebnosti
 • naslov MAC ni „zapečen“ v Ethernet ščit
 − nastavitev naslova MAC v kodi
 − dogovor o unikatnosti naslova (PC17: 17 gre v zadnji oktet, 0x17)
 − spreminjamo le zadnji del na številko računalnika (npr. PC12)
 − s tem zagotovimo unikatnost MAC naslovov v lokalnem omrežju
© www.ltfe.org 5
## p6
Internetna platforma IoT: ThingSpeak
 • Odprtokodna prosto dostopna platforma
 − potrebna registracija na strani https://thingspeak.com/ - opravite jo še pred vajami!
 −omogoča
 • sprejem in hranjenje podatkov s senzorjev z raličnih platform (Arduino, R PI, … pripravljeni primeri)
 − največ 8 parametrov, pošiljanje na 30 sekund brezplačno, na 1 sekundo plačljivo
 • obdelavo in prikaz podatkov (grafi, widgeti, različne statistične možnosti)
 • posredovanje podatkov iz javnih in zasebnih kanalov (s ključem)
© www.ltfe.org 6
## p7
Nastavitev platforme ThingSpeak
 • Po registraciji nastavite lastnosti kanala
 − ime, opis, lokacija, javna vidnost
 − za vsak kanal nastavite parametre (sprejemna polja)
 − za pošiljanje boste potrebovali: številko kanala in Write API Key
 https://thingspeak.com/
© www.ltfe.org 7
## p8
Namestitev knjižnice ThingSpeak na Arduinu
 • Namestitev knjižnice oz. preverjanje posodobitev
 − s pomočjo Upravitelja knjižnic (angl. Library manager)
 − dosegljiv je pod Tools -> Manage Libraries…
 − preverite namestitev knjižnice »ThingSpeak by MathWorks«
© www.ltfe.org 8
## p9
Vgrajeni primeri knjižnice ThingSpeak
 • Primer WriteMultipleFields- nastavitve parametrov
 − dosegljiv pod File -> Examples -> ThingSpeak -> ArduinoEthernet
 − odpre se tudi posebna datoteka za nastavitve secrets.h
 • nastavitev številke kanala, ključa za pisanje in MAC-naslova ščita (le zadnji oktet!)
© www.ltfe.org 9
## p10
Vgrajeni primeri
 • Primer WriteMultipleFields
 − prenašajo se 4 vrednosti
 • 1 števec + 3 naključna števila
 • Potrebne spremembe
 − namesto števca uporabite
 • branje analognih vrednosti vrat A1
 − za pretvorbo uporabite funkcijo map
 • Primer linearne regresije
int tempAD = analogRead(A1);
float tempC = map(tempAD, 81, 221, 0, 35);
© www.ltfe.org 10
## p11
Javni kanal na ThingSpeak: CheerLights
© www.ltfe.org 11
