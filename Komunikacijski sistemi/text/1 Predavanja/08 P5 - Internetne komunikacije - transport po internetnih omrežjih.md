## p1
Transport in aplikacije v
internetnih sistemih
## p2
Transport v internetnih sistemih – na kratko
 • Kaj je to?
 − Mehanizmi v končnih napravah (end-to-end), ki omogočajo povezovanje posameznih aplikacij prek
 omrežja IP
 • Kje in zakaj ga uporabljamo?
 − Zagotovi transportno naslavljanje
 − Lahko tudi dodatne koristne funkcije
 • Kako je urejeno naslavljanje entitet?
 − Port, Socket, Transportni naslov
 • Delovanje (zgradba) in gradniki transportnega sloja
 − Procesi tečejo na končnih napravah (end-to-end) in ne v usmerjevalnikih oz. v omrežju
 − UDP: enostaven, nizke zakasnitve
 − TCP: povezaven, zagotavlja zanesljivost prenosa, kontrolo toka in preprečevanje zasičenja v IP
 omrežju
 • Kako poteka posredovanje podatkov?
 − UDP: nepovezavno; UDP sporočila
 − TCP: povezavno, seja/session, dvosmerna; potrjevanje; TCP segmenti;
 55
© www.ltfe.org
## p3
Storitve od konca do konca (end-to-end)
• Transport v internetnih sistemih (L4)
 −End-to-End
 − Predmet oz. naloga dveh procesov v končnih napravah
 − Vse transportne protokole (TCP, UDP) izvajajo (“poganjajo”) končne naprave, ne usmerjevalniki
 ali stikala
 − PDU-ji transportnega protokola (TCP segmenti, UDP sporočila) so samo vsebina oz. tovor, ki ga
 prenaša omrežje IP
 56
## p4
Naloge transportnega sloja
• Osnovne naloge:
 − Transportno naslavljanje za identifikacijo
 posameznih aplikacij v končni napravi
 − Osnovni prenos podatkov oz. upravljanje
 posameznih prometnih tokov med
 aplikacijami
 • Segmentiranje podatkov
 • Upravljanje posameznih segmentov
 • Sestavljanje segmentov
• Možne dodatne naloge:
 • Zagotavljanje pravilnosti transporta
 − Odprava izgub
 − Pravilni vrstni red
 − Odprava podvojitev
 • Kontrola podatkovnega toka med obema
 koncema
 • Preprečevanje zasičenja v omrežju
 57
## p5
Transportno naslavljanje
 Transportni naslov Vtičnica (socket)
 • Nasloviti želimo prometni tok, ki vključuje • Vtičnico sestavlja:
 vse podatkovne enote, ki se izmenjujejo
 − Naslov IP 1
 med dvema aplikacijama na dveh različnih
 −Transportna vrata (port) 1
 napravah
 − Uporabljeni protokol [UDP ali TCP]
 • Prometni tok je (lahko) dvosmeren
 • Transportni naslov sestavlja:
 • S transportnim naslovom povežemo dve
 vtičnici med seboj
 − Naslov IP 1
 − Naslov IP 2
 −Transportna vrata (port) 1
 −Transportna vrata (port) 2
 − Uporabljeni protokol [UDP ali TCP]
 58
© www.ltfe.org
## p6
Vrata (port)
• 216 =[0-65355] različnih kombinacij
• Številka vrat (ang. port number) določa
 kateremu procesu na računalniku, bo
 prejeto sporočilo dostavljeno
 − Internetni brskalnik (Chrome, EDGE, …)
 − Odjemalec za elektronsko pošto (Outlook,
 Opera)
 − Odjemalec oblačne shrambe (OneDrive,
 Dropbox)
 − Realnočasovna video aplikacija (Zoom)
 − Omrežna igrica
 − Konzola za delo na oddaljenem
 računalniku (Putty)
• …
 59
## p7
Nekatera tipična vrata in aplikacije
• Vrata
 − 16 bitni naslov, ki pove, kateri aplikaciji
 pripada podatkovni tok
 Port Protokol Ime aplikacije Funkcija
• Vtičnica (socket) 21 tcp ftp prenos datotek
 22 tcp ssh navidezni terminali na
 − kombinacija podatka o protokolu, portu in
 oddaljenih računalnikih
 naslovu IP
 - kriptirano
 {tcp, 193.44.234.3, 12345}
 23 tcp telnet navidezni terminali na
 oddaljenih računalnikih
• Transportni naslov
 25 tcp smtp elektronska pošta
 − Poveže dve vtičnici
 80 tcp http WWW
 − Določa prometni tok med njima 161 udp snmp nadzor in upravljanje
 111 udp rpc delenje mrežnih virov
 443 tcp https WWW - kriptirano
• WELL KNOWN PORT NUMBERS: https://tools.ietf.org/html/rfc1340#page-9
 60
## p8
Porti v končni napravi
 61
## p9
Hkratne povezave/transportni tokovi
 Source Port Destination Port
 Transportni tok 1
 49888 80
 Transportni tok 2
 80
 49890
192.168.1.101 80
 184.31.4.102
 49888
 172.16.5.5
 62
## p10
63
## p11
UDP in TCP
## p12
Protokol UDP (User Datagram Protocol)
• UDP (User Datagram Protocol)
 − osnovni standard RFC 768
 − enostaven, hiter – omogoča izmenjavo datagramov med aplikacijami
 − brez nadzora in odprave napak
 − kontrolna vsota
 − ne dodaja kontrole pretoka
• Primeren za:
 − aplikacije, ki same skrbijo za pravilnost podatkov
 − ki zahtevajo nizke zakasnitve Datagram IP
 − prenos podatkov v realnem času
 • zvok, video Glava IP Glava UDP Vsebina
 Datagram UDP
 65
## p13
Naloge protokola TCP
• Transportno naslavljanje
• Pretvorba podatkov v sporočila (segmenti) in obratno
• Zanesljivost prenosa podatkov
 − Avtomatična ponovna oddaja izgubljenih segmentov
 − Avtomatična ponovna oddaja okvarjenih segmentov (bitne napake)
 − Brisanje podvojenih segmentov
 − Ponovno vzpostavljanje pravilnega vrstnega reda pomešanih segmentov
• Krmiljenje pretoka med obema koncema
• Preprečevanje zamašitev v omrežju
 66
## p14
Protokol TCP
• TCP (ang. Transmission Control Protocol)
 − osnovni standard RFC 793
 − urejen, zanesljiv, dvosmeren transport po omrežju IP
 −omogoča prenos podatkov brez napak
 − zaporedne številke paketov, potrjevanje paketov
 − kontrolna vsota
 • vključuje glavo TCP
 • podatke datagrama TCP
 • izvorni in ponorni naslov ter nekatera ostala polja iz glave IP
 − kontrola pretoka – princip okna
• Povezavno usmerjen protokol
 Datagram IP
 − vzpostavitev povezave – SYN
 Glava
 −rušenje povezave – FIN
 Glava TCP Vsebina
 IP
 Segment TCP
 67
## p15
Primerjava in naloge TCP ter UDP
Naloge in značilnosti UDP TCP
Povezavnost (connection oriented)
Transportno naslavljanje
Zanesljivost transporta
• Napake
• Izgube paketov
• Podvojitve
• Vrstni red
Kontrola toka (flow control)
Preprečevanje zasičenja v omrežju (congestion
avoidance)
Enostavnost, hitrost
 69
