## p1
Domače omrežje
 Avditorne vaje
 Predmet: Komunikacijski sistemi
 viš. pred. dr. Andrej Štern
© www.ltfe.org 1
## p2
Namen vaje „Domače omrežje“
 • Spoznavanje
 − postopkov nastavitev in vzdrževanja domačega omrežja
 − rokovanja z osrednjim domačim omrežnim elementom
 • brezžični usmerjevalnik, modem, … različna poimenovanja
 − osnovnih pristopov k odkrivanju težav v omrežju
 Vsebina teh vaj bo
 vezana le na upravljanje
 US ARPANET omrežje (1969-1989), stanje 1974
 žičnega dela omrežja
 R1 R2 R3 R6
 LAN
 JAVNI INTERNET
 WAN
 R4 R5
© www.ltfe.org 2
## p3
Domači usmerjevalnik Innbox U92
 • Pogosta odločitev slovenskih ISP
 − omogoča Gigabitne hitrosti
 − priklop na ETH, LTE, xDSL, optika
 − poseben upravljavski vmesnik
 • odprt dostop (na vajah)
 • zaklenjen na operaterja (doma)
 Možnosti „konfirguracije“ U92 čez spletni
 vmesnik pri enem od slovenskih ISP
© www.ltfe.org 3
## p4
Topologija povezav
 Staro omrežje za računalnik
 • Dodajanje novega usmerjevalnika v omrežje - na FE omrežju: 10.8.128.x/26 (FE)
 - na LTFE omrežju: 10.60.x.x/16 ( )
 Zunanje
 omrežje
 Innbox U92
 Usmerjevalnik 1
 (WAN)
 Zunanja omrežja
 Omrežno stikalo 1
 Privzeti prehod 1 (proti javnemu
 Usmerjevalnik 2
 internetu)
 Omrežno stikalo 2
 Novo lokalno Privzeti prehod 2
 omrežje LAN 1 Internetni strežniki
 (WWW, mail, torrenti …)
 Namizni računalniki z žično Ethernet povezavo
© www.ltfe.org 4
## p5
Prijava v upravljavski
 vmesnik in pregled
 • IP vmesnika = IP privzetega
 prehoda (v tem primeru prvi
 uporabni naslov)
 WAN
 admin
 admin
 LAN
© www.ltfe.org 5
## p6
Analiza omrežnih parametrov
 LAN WAN
 R1 = Innbox U92
 R1 WAN IP R2 LAN IP Zunanja
 R2
 omrežja proti
 javnemu internetu
 Računalniki PC1-PC3
 Spletni
 PC1
 strežniki,
 Maska omrežja: ______________________ Javni naslovi IP
 npr. Google
 Usmerjevalnik R1
 Privzeti prehod: ______________________
 Naslov IP (LAN): ______________________
 Zasebni naslovi:
 PC2 Naslov IP (WAN): _____________________
 Naslov IP PC1: _______________________
 Maska na WAN: ______________________
 Naslov IP PC2: _______________________
 Pr. prehod na WAN: ___________________
 Naslov IP PC3: _______________________
 Javni naslov IP (s pomočjo myip…): Usmerjevalnik R2
 PC3
 Za PC1-PC3: _________________________ Naslov IP (LAN): ______________________
© www.ltfe.org 6
## p7
Nastavitev DHCP za LAN odjemalce
 • Osnovne nastavitve DHCP
 − izbira naslova podomrežja
 • privzeto: 192.168.1.0/24
 − izbira obsega dodeljenih IP
 • začetek obsega
 • konec obsega
 − rezerviran statični naslov čez DHCP
 • za npr. strežnike
© www.ltfe.org 7
## p8
Preverjanje dosegljivost ene naprave (ne deluje vedno)
 Detektivsko delo
 • Ukazi v ukazni vrstici (cmd)
 − ipconfig
 − ping
 −tracert
 −arp
 −nestat
 − route print
 − nslookup
 Dosegljivost z brskalnikom
 je vseeno uspešna!
Več ukazov na: https://www.networkstraining.com/windows-ip-commands/
 © www.ltfe.org 8
## p9
Detektivsko delo
 • Sledenje paketom do naslovnika
 Pot potovanja paket od domačega računalnika do strežnika
 − pot ni znana vnaprej
 − določi se sproti po trenutnih kriterijih
 − podatkov o prepotovani poti ni
 v paketu IP
 • Trik
 − usmerjevalnik mora obvestiti
 pošiljatelja, če je njegov paket zavrgel
 TTL
© www.ltfe.org 9
