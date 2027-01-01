## p1
Osnove internetnih
 komunikacij
 Komunikacijski sistemi
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Omrežja s protokolom IP – na kratko
 • Kakšno omrežje je to?
 − Prostrano omrežje (glede na fizični obseg) – WAN
 − Logično omrežje
 − Paketno
 − Deluje po načelu best-effort
 − PDU se imenuje datagram oz. paket IP
 • Kje in zakaj ga uporabljamo?
 − Poenoti tehnološko različna in prostorsko razpršena lokalna podatkovna omrežja
 − Poveže jih v enoten, transparenten komunikacijski oblak
 • Kako je urejeno naslavljanje naprav v omrežju?
 − Naslovi IP, naslovi naprav, naslovi podomrežij, broadcast naslovi
 − Ročno ali z DHCP
 − Zasebni in javni naslovi
 • Arhitektura (zgradba) in elementi omrežja
 − Več protokolov v napravi za delovanje omrežja: IPv4, IPv6, ICMP, ARP
 − Tipični omrežni element je usmerjevalnik/router
 • Kako poteka posredovanje podatkov?
 − Posredovanje datagramov med vhodom in izhodom usmerjevalnika
 − Usmerjanje: naloga usmerjevalnikov, da osvežujejo podatke o dosegljivosti podomrežij
 − Dodani protokoli v usmerjevalnikih za usmerjanje: BGP, OSPF, RIP, …
 − Širok obseg uporabljenih podatkovnih tehnologij ter dejansko razpoložljivih prenosnih hitrosti
 5
© www.ltfe.org
## p4
Namen omrežij IP
## p5
Namen omrežij s protokolom IP
• Odpravimo omejitve lokalnosti (LAN → WAN)
 −Omejitev fizične velikosti lokalnega omrežja: omrežje IP je lahko (teoretično) ∞ veliko
 −Problematika broadcast prometa v Ethernetu: podomrežja IP – v omrežje IP lahko (teoretično)
 priključimo ∞ naprav
• Logično omrežje za integracijo različnih podatkovnih tehnologij (data link layer L1+L2)
 −Ethernet, xDSL, FTTx, WiFi, 2G-6G, Starlink, …
• Prilagodljivost in adaptiranje na spremembe v topologiji uporabljenih podatkovnih omrežij
• Decentralizacija upravljanja omrežja
 −Podomrežja (angl. Subnet)
• Podpora različnim storitvam in aplikacijam: neomejeno pestre možnosti uporabe
 7
## p6
Omrežni sloj s protokolom IP: logično omrežje
 8
## p7
Omrežni sloj s protokolom IP: logično omrežje
 9
## p8
Naslavljanje v IP (v4)
## p9
Princip naslavljanja v IP
 • Naslov IP (32 bitna binarna številka)
 − Naslovi IP v omrežju morajo biti nastavljeni unikatno
 − Naslov IP = naslov podomrežja (NetID) + naslov naprave v tem podomrežju (HostID)
 • Maska (pod)omrežja (32 bitna binarna številka)
 − za pravilno interpretacijo naslova IP
 • Podomrežje (angl. Subnet) (32 bitna binarna številka)
 • Unicast, Broadcast in Multicast naslovi
 12
© www.ltfe.org
## p10
Naslavljanje: izvor (source) in ponor (destination)
 • Izvor in ponor
 − Definirano z vidika naprave, ki tvori datagram
 • Pri dvosmerni komunikaciji je vsaka stran enkrat
 izvor, drugič pa ponor
 • Izvorni in ponorni naslov sta zapisana v glavi
 vsakega datagrama
 172.16.3.10
192.168.100.99 Source IP = 192.168.100.99
 Destination IP = 172.16.3.10
 Source IP = 172.16.3.10
 Destination IP = 192.168.100.99
 13
## p11
IPv4 naslovi
 • IP naslov je številka, ki natančno določa računalnik v omrežju
 • 32-bitni naslov IP:
 • 1010100111000111010001011000100 (32 bit)
 • 10101001 11000111 01000101 10001001 (4x 8 bit = 4x 1Byte)
 • Zapis naslova v (človekoljubni) obliki desetiškega četverčka:
 • 169 . 199 . 69 . 137 (vsak byte(bin)<=>desetiško(dec))
 14
© www.ltfe.org
## p12
IPv4 naslovi
• IP naslov ima dva dela:
 − omrežni del
 − del za naslavljanje naprav
• Kako ju ločimo med sabo?
 15
## p13
Ločevanje naslova: uporaba maske
 Zapis maske:
• Maska podomrežja
 • decimalni
 − 32 bitno število
 npr: 255.255.0.0
 − Uporaba za ločevanje omrežni dela od dela za naslavljanje naprav
 • s poševnico
 − Zaporedje 1, ki se nadaljuje z zaporedjem 0 /16 (število enic)
 • 1: omrežni del
 • 0: del za naprave
 11111111111111110000000000000000
 16
## p14
Primer
• Naslov omrežja: 192.168.184.0
• Maska podomrežja: 255.255.252.0
• Naslov omrežja binarno:
 −11000000.10101000.10111000.00000000
• Maska podomrežja binarno:
 −11111111.11111111.11111100.00000000
• Dolžina maske: /22
 17
## p15
http://jodies.de/ipcalc
 19
© www.ltfe.org 1.10.2014
## p16
Tipi naslovov IP
• Naslov naprave – naslov namenjen končni napravi v omrežju
• Omrežni naslov – naslov, ki se nanaša na omrežje
 − same 0 v delu za naprave (HostID)
• Broadcast naslov – poseben naslov, ki se uporablja za pošiljanje podatkov vsem
 napravam v omrežju
 − same 1 v delu za naprave (HostID)
• Omrežni in broadcast naslov sta rezervirana
 Naslovi naprav ne morejo imeti samih
 0 ali 1 v delu za naslavljanje naprav
 (HostID)!
 Maska podomrežja: 255.255.255.0
 20
## p17
Parametri IP omrežne povezave
• Omrežna povezava je (logična) točka, kjer je naprava (PC, usmerjevalnik) priključena v omrežje IP
 − posamezna naprava ima lahko 1 ali več omrežnih povezav
 • 1 naslov, npr. PC kot delovni računalnik
 • 2 ali več naslovov: npr. usmerjevalnik, PC v vlogi usmerjevalnika, PC z WiFi in Ethernet omrežno kartico
 − praviloma pripada 1 omrežnemu vmesniku (npr. mrežni kartici) 1 omrežna povezava
• Parametri omrežne povezave
 − IP naslov omrežne povezave
 − maska podomrežja
 − izhodni usmerjevalnik (default gateway)
• Način dodeljevanja parametrov
 − ročno
 − protokol DHCP
 • omogoča centralno dodeljevanje in upravljanje z naslovi IP
 • deluje v načinu klient-strežnik
 • koncept “najema" naslovov IP za določen čas
 • podpira statične naslove – na primer za strežnike
 − protokol DHCP lahko napravi dodeli tudi druge parametre (npr. strežnik DNS), ki pa z vidika IP naslavljanja niso nujni
 21
## p18
ipconfig
 22
© www.ltfe.org
## p19
DHCP
• DHCP je komunikacijski protokol, ki omogoča centralno dodeljevanje in upravljanje z IP
 naslovi
• Deluje v načinu klient-strežnik
• Uporablja se koncept “najema" IP naslovov za določen čas
• DHCP podpira statične naslove – na primer za strežnike
 Strežnik DHCP
 POŠLJI MOJE NASTAVITVE
 Klient DHCP
 TVOJE NASTAVITVE SO:
 naslov: 172.16.10.13
 maska: 255.255.255.0
 DG:172.16.10.1
 DNS: 10.0.2.3
 čas veljavnost: 10 dni
 23
## p20
DHCP delovanje
 discover (broadcast) Strežnik DHCP
 Klient DHCP
 offer (unicast)
 request (broadcast)
 ACK (unicast)
 24
## p21
Uporaba VLSM
 • Primer:
 192.168.121.32/27
 -30- • Celoten razpoložljiv naslovni prostor:
 −192.168.121.0/24
 Maribor
192.168.121.64/27 • 8 omrežij s po 30 uporabnimi naslovi IP:
 -30-
 −podomrežje /27
 192.168.121.0/27
 Kranj
 -30- • Za povezave točka-točka se uporabi:
 Celje
 −podomrežje /30 – po 2 uporabna IP
 ?
 192.168.121.128/27
 -2- naslova
 Ljubljana
 192.168.121.96/27
 -30-
 25
## p22
Javni in zasebni naslovi IP
## p23
Zasebni naslovni prostor
• Organizacija Internet Assigned Numbers Authority
 (IANA) je rezervirala nabor naslovov IP, ki se
 lahko uporabljajo v zasebnih omrežjih
 • 10.0.0.0 – 10.255.255.255 (10.0.0.0/8)
 • 172.16.0.0 – 172.31.255.255 (172.16.0.0/12)
 • 192.168.0.0 – 192.168.255.255 (192.168.0.0/16)
• Nabor javnih naslovov IP ostaja globalen in
 unikaten
• Nabor zasebnih naslovov IP se v hrbteničnem
 omrežju ne oglašuje
• Dostop iz lokalnega zasebnega omrežja (privatni
 naslovi) do zunanjih naprav (javni naslovi)
 omogoča mehanizem NAT
 27
## p24
Posredovanje s
protokolom IP
Lastnosti protokola IP
Enkapsulacija
Lokalna in oddaljena dostava
## p25
Lastnosti protokola IP
• Nepovezavno naravnan protokol omrežnega sloja
• Komuniciranje z najboljšim možnim uspehom (best-effort)
 − ne vključuje mehanizmov za zagotavljanje kvalitete storitev
 − ne vključuje mehanizmov za odpravo napak (zgolj obvešča)
• Ne zagotavlja vročitve naslovniku
 − to nalogo prepušča višjim slojem (npr. TCP)
• Vsak paket v glavi nosi izvorni in ciljni naslov
• Usmerjanje se za vsak paket izvrši v vsakem vozlišču posebej, neodvisno od ostalih
 paketov istega podatkovnega toka
• Neodvisen od tehnologij fizičnega in podatkovnega sloja
 31
## p26
Gnezdenje/enkapsulacija
 Aplikacijska plast
 Podatki
 Transportna plast
 TCP Podatki
usmerjevalnik
 Omrežna plast
 Glava IP Podatki
 stikalo
 Podatkovna plast
 Ethernet Podatki rep
 obnavljalnik
 Fizična plast Fizični prenos
 010101010101000010101111111010101111
 32
## p27
Paket IPv4
• PDU protokola IPv4 0 4 8 16 24 31
• Glava Type of
 Ver IHL Total lenght
 service
 − Tipična dolžina 20 Byte
 Fragment
 − Kontrolne informacije za delovanje Identification Flags
 offset
 protokola oz. omrežja IP
 TTL Protocol Header checksum
• Vsebina
 − Poljubna
 Source address
 − Napolni jo višjeležeči protokol
• Skupna dolžina datagrama
 Destination address
 −Max. 65535 Byte
 − Dejansko pa jo omejuje velikost
 Options Padding
 podatkovnega dela v PDU-ju
 spodajležečega fizičnega omrežja
 33
## p28
Lokalna in oddaljena dostava
Lokalna dostava: Oddaljena dostava:
 − Obe napravi sta povezani v isto lokalno − Napravi nista v istem logičnem omrežju;
 fizično omrežje lahko tudi ne v istem fizične lokalnem
 omrežju
 − Obe napravi sta v istem logičnem omrežju
 −Dostava med dvema napravama zato
 −Dostava med dvema napravama je
 možna le z uporabo
 mogoča neposredno z izmenjavo PDU v
 prehodov/usmerjevalnikov
 fizičnem omrežju, npr:
 −Izvorna naprava posreduje datagram
 • enkapsulacija oddanega datagrama IP v
 Ethernet okvir privzetemu prehodu (default gateway):
 • (fizični) prenos Etherenet okvira na drugo • DG pa je v istem lokalnem fizičnem in v
 napravo prek lokalnega fizičnega omrežja istem logičnem omrežju; do njega je
 lokalna dostava možna
 • dekapsulacija datagrama IP iz Ethernet
 okvira − Privzeti prehod nato poskrbi za
 posredovanje datagrama proti ciljnemu
 omrežju
 35
## p29
Lokalna in oddaljena dostava: primer
 Privzeti prehod:
 Usmerjevalnik IP ali NAT
 Logično omrežje 1
 192.168.1.0/24 Logično omrežje 2
 192.168.3.0/24
 Fizično omrežje 2
 Logično omrežje 3
 192.168.2.0/24 LTE
 36
## p30
NAT – Network Address Translation
• Prenaslavljanje izvornega privatnega naslova IP paketa v zunanji javni naslov IP
• Uporaba
 − preslikava zasebnega nabora naslovov IP v en javni naslov IP (N 1)
 − zakritje izvorne naprave
 − mapiranje naslova IP s številko vrat strežnika (destination NAT)
 37
## p31
Delovanje NAT
Zahteva: lokalno → javno Odgovor: javno → lokalno
• Komunikacija se vedno začne v zasebnem omrežju!!! • POZOR: SRC in DST pri odgovoru sta obrnjena
 − Npr. spletni brskalnik pošlje zahtevo na javni spletni strežnik
 • Prehod sprejme paket iz javnega naprave, naslovljen na javni IP
 prehoda
• Prehod sprejme paket iz lokalne naprave, naslovljen na javni IP
 strežnika − SRC IP: javni IP strežnika
 − SRC IP: lokalni − DST IP: javni IP prehoda
 − DST IP: javni naslov strežnika − SRC Port: proces na lokalnem računalniku
• Prehod “pogleda” izvorni port v vsebini tega paketa • Prehod “pogleda” ponorni port v vsebini tega paketa in v NAT
 tabeli poišče lokalni IP naslov naprave, ki je vezana na ta port
 − SRC Port: proces na lokalnem računalniku
• Prehod sproti tvori tabelo NAT, tako da vanjo zapiše:
 − SRC IP: lokalni
 • Nato tvori nov datagram IP (tudi novo transportno sejo!), v
 − DST IP: javni naslov strežnika katerem zamenja izvorni naslov IP:
 − SRC Port: proces na lokalnem računalniku − SRC IP: javni IP strežnika
 − DST IP: javni IP prehoda → lokalni IP
• Nato tvori nov datagram IP (tudi novo transportno sejo!), v
 − DST Port: proces na lokalnem računalniku
 katerem zamenja izvorni naslov IP:
 − SRC IP: lokalni → javni IP prehoda
 − DST IP: javni IP strežnika
 − SRC Port: proces na lokalnem računalniku
 38
## p32
Router#show ip nat translations
 Pro Inside global Inside local Outside local Outside global
Delovanje NAT Tcp 85.112.221.20:1024 192.168.1.44:1024 212.235.185.13:80 212.235.185.13:80
 --- 85.112.221.20 192.168.1.44 — ---
 Inside local
 Inside global Outside global
 SRC: 192.168.1.44:1024 SRC: 85.112.221.20:1024
 DST: 212.235.185.13:80 DST: 212.235.185.13:80
 NAT
 SRC: 212.235.185.13:80 SRC: 212.235.185.13:80
 DST: 192.168.1.44:1024 DST: 85.112.221.20:1024
 40
## p33
L3 - Omrežni sloj
L3 ≠ samo IP
## p34
Protokolni sklad TCP/IP
 nfs
Sloj 5 + ...
 snmp dns ftp http https smtp
 rpc
Sloj 4 UDP TCP
 ICMP
 IP
Sloj 3
 ARP
Sloj 2 Podatkovni sloj
 Fizični sloj
Sloj 1
 42
## p35
Naloge omrežnega sloja z IP
 • L3 - Omrežni sloj v internetnih sistemih:
 − Sestavlja ga protokol IP (pomemben, ne pa edini) + drugi protokoli!
 • 3x ključne naloge: posredovanje, kontrola, mapiranje IP-MAC v končni napravi
 • Posredovanje
 − Naslavljanje
 − Fragmentacija prevelikih PDU in defragmentacija
 − Usmerjanje (naloga omrežni elementov – usmerjevalnikov)
 • Z usmerjevalnimi protokoli se usmerjevalniki obveščajo o trenutni konfiguracij in dosegljivosti
 podomrežij
 • Enostavna kontrola delovanja omrežnega sloja (ICMP)
 • Mapiranje naslovov MAC <-> IP v posamezni napravi (ARP)
 43
© www.ltfe.org
## p36
Protokol ICMP
• ICMP (Internet Control Message Protocol)
 −del omrežnega sloja (L3)
 −za obveščanje o (nekaterih) napakah in ostalih dogodkih, ki zahtevajo pozornost
 −ne obvešča o napakah ICMP paketov, generiranje ICMP datagramov ni obvezno
 −nadzor omrežja
 IP datagram
 IP glava ICMP sporočilo
 20 oktetov
## p37
ping
 45
© www.ltfe.org
## p38
Protokol ARP
• Address Resolution Protocol
• Del omrežnega sloja (L3)
• Preslikava IP naslovov v fizične (MAC)
• Omogoči pripravo ustreznega paketa na
 fizičnem nivoju
• ARP je odvisen od omrežja
• Inverzno operacijo izvajajo (RARP, BOOTP,
 DHCP)
 46
## p39
Routing: “Notranjost” omrežja IP
• Elementi omrežja so umerjevalniki
 − Iščejo pot datagramov IP med izvorom in ponorom
 − Posredujejo promet (datagrame) iz enega podomrežja v drugo
 − Ločujejo in povezujejo podomrežja
• Usmerjevalniki se usklajujejo o stanju omrežja
 − Sprotno usklajevanje o dosegljivosti podomrežij
 − Prilagajanje spremembam v topologiji
 − Prometni inženirng, redundančnost povezav, kvaliteta storitev
• Jezik tega usklajevanja so usmerjevalni protokoli (angl. Routing Protocol)
 −ISPF, BGP, RIP, …
• Domači usmerjevalnik (home router) NI usmerjevalnik!
 − Ne govori routing protokolov
 −NAT
 47
## p40
Posebnosti IPv6
## p41
Ključne razlike v IPv6
• Povečan naslovni prostor (128 bitov) = 3.4*10^38 naslovov
• Naslavljanje unicast, multicast, anycast
 − nič več ˝broadcast˝ naslavljanja
• Poenostavljen format glave
 − fiksna dolžina glave (40 oktetov)
 − zmanjšano število polj
 − polja, ki niso nujna se nahajajo v opcijskih glavah
• Mehanizem za določitev MTU
 − IPv6 ne podpira fragmentacije paketov
• Nov protokol za poizvedbe med sosedi
 − protokol Neighbor Discovery
 − nadomešča protokol ARP
• Varnostni mehanizmi integrirani – obvezen IPSec
• Izboljšan mehanizem QoS
 − dodatno polje ˝Flow label˝, ki označuje prometni pretok
• Mehanizem za avtomatsko dodeljevanje naslovov
• Izboljšana mobilnost
 49
