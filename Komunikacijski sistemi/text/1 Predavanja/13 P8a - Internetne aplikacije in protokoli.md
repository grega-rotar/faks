## p1
Internetne aplikacije in
 protokoli
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Protokolni sklad TCP/IP
 nfs
Sloj 5 + ...
 snmp dns ssh http https smtp
 rpc
Sloj 4 UDP TCP
 ICMP
 IP
Sloj 3
 ARP
Sloj 2 Podatkovni sloj
 Fizični sloj
Sloj 1
 4
## p4
Osnove internetnih aplikacij in protokolov
• Aplikacije v internetnih sistemih uporabljajo enotne (iste):
 −transportne mehanizme (TCP, UDP, SCTP),
 −omrežno povezovanje (IP).
• Načelo odjemalec – strežnik (angl. Client – Server)
 −Zahteva (Request) – Odgovor (Respone)
• Delovanje med obema koncema (end-to-end)
• Protokol komunikacije med odjemalcem in strežnikom
 −V internetnih sistemih tipično opredeljen v RFC (glej http://www.ietf.org/rfc.html)
 −Opredeljuje zahteve in odgovore
• V povezovanju odjemalec-strežnik (lahko) ločimo medijske tokove za:
 −Kontrolna sporočila
 −Vsebino (koristne podatke)
 5
## p5
Princip delovanja Odjemalec – Strežnik
 6
## p6
Odjemalec – Strežnik (client-server)
• Zelo pogost princip komunikacije na aplikacijskem sloju
 − Strežnik tipično zagotavlja storitve več odjemalcem
• Princip delovanja:
 1. Odjemalec: tvori zahtevek (Request) in ga posreduje strežniku
 2. Strežnik: (uspešno ali neuspešno) obdela zahtevek in
 3. Strežnik: vrne odgovor (Response) odjemalcu, ki ga prikaže ali drugače uporabi
• Protokol(i):
 − Obliko in pomene sporočil, ki predstavljajo zahtevke in odgovore, določa (aplikacijski) protokol
 • HTTP, DNS, ….
• Alternative (brez strežnika): peer-to-peer
• Alternative (enakovredna dvosmerna izmenjava): WebSocket
 7
## p7
Primeri aplikacijskih protokolov
• HTTP, HTTPS
 −Komunikacija med spletnih odjemalcem in strežnikom
 −Tipično uporabljena vrata (port): 80, 443
• SSH
 −Varni dostop do oddaljenega terminalskega okna (konzola)
 −Tipično uporabljena vrata: 22
• Simple Mail Transfer Protocol (SMTP)
 −Izmenjava in dostava elektronskih sporočil med strežniki elektronske pošte
 −Tipično uporabljena vrata: (25), 587
• IMAP
 −Izmenjava elektronskih sporočil med strežnikom in odjemalcem
• DHCP
• ….
## p8
SSH
• Secure Shell Protocol
• Dostop do ukazne vrstice na oddaljenem
 računalniku
• Varna (šifrirana) povezava – uporabi
 enega od transportnih enkripcijskih
 mehanizmov (npr. TLS)
• Echo
• https://www.rfc-editor.org/info/rfc4251
• Uporaba
 − Administracija oddaljenih računalnikov
 9
## p9
SSH: podrobnosti delovanja
 10
## p10
SMTP
• Simple Mail Transfer Protocol
• … a mail transport and delivery protocol
• Prva verzija 1981
• https://www.rfc-editor.org/info/rfc5321
• Uporaba
 − Pošiljanje elektronskih sporočil od
 odjemalca do strežnika elektronske pošte
 − Izmenjava in dostava elektronskih sporočil
 med strežniki elektronske pošte
 11
## p11
IMAP
• Internet Message Access Protocol
• IMAP 4.2: https://www.rfc-
 editor.org/info/rfc9051
• Uporaba
 − Dostop do elektronske pošte z različnih
 odjemalcev
 − Sinhronizacija elektronske pošte prek več
 končnih naprave
 − Odpravi problem odpovedi lokalne
 naprave
 https://www.mailmodo.com/guides/pop3-vs-imap/
 12
