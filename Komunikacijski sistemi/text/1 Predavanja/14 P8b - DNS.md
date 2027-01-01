## p1
DNS
Domenska imena in domenska strežba
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
DNS: kaj nas (lahko) zanima?
• Zakaj DNS sploh potrebujemo?
 −Preslikava (lepih) domenskih imen v naslove IP (in obratno)
 −Uravnotežanje obremenitev strežnikov (load balancing)
 −Poenostavi vzdrževanje (spremembe) uporabniških aplikacij (mobilnih app-ov)
• Kako je urejeno naslavljanje naprav/uporabnikov v omrežju
 −Dodaten nivo naslavljanja naprav v internetnih sistemih
 −Domenska imena
• Arhitektura (zgradba) in elementi Sistema DNS
 −Hierarhična struktura domen
 −Domenski strežniki, deloma odražajo to hierarhijo: lokalni, pooblaščeni, korenski
• Kako poteka poizvedovanje v DNS?
 −Poizvedbe v domenskih strežnikih
## p4
Domene
• Domene – prepoznavni naslovi
 − imenski prostor je organiziran hierarhično (fe.uni-lj.si)
 − vrhnja domena (TLD) .si, .at, .com, .net
 − poddomena pod vrhnjo domeno (SLD), uni-lj.si
• Vrhnje domene
 − gTLD - generic TLD
 • .com, .net, .org, …
 • http://rs.internic.net/
 −ccTLD - country code TLD
 • ISO 3166 lista dvočrkovnih državnih oznak
 • .si, .ca, .fr, .nl, .de ...
 −nTLD - new TLD
 • .biz, .info
 5
## p5
DNS – Domain Name System/Service
• DNS je porazdeljena podatkovna baza, ki jo internetne aplikacije uporabljajo:
 −za “pretvorbo” med imenom hosta in njihovo IP številko
 −dela v obe smeri
• Porazdeljena baza:
 −“nihče ne pozna vsakogar”
 −izogib enojni točki odpovedi
 −odzivnost strežbe
 −porazdeljeno in lažje upravljanje
• Hierarhična struktura
 6
## p6
7
## p7
Tipi strežnikov DNS
• Lokalni strežnik DNS (local DNS) oz. DNS resolver
 − Sprejema poizvedbe od odjemalcev in v njihovem
 imenu izvede DNS pretvorbo.
 − Naslov IP lokalnega strežnika tipično nastavimo
 hkrati z nastavitvami IP.
 − Po potrebi zaporedno sprašuje korenski, TLD in
 pooblaščeni strežnik, odgovore pa shrani v
 predpomnilnik za hitrejše nadaljnje poizvedbe.
• Korenski strežnik DNS (DNS Root)
 − Je vrh hierarhije DNS. Resolverju ne vrne
 končnega naslova, temveč ga napoti na ustrezne
 TLD strežnike.
• TLD strežniki (DNS TLD)
 − Upravljajo posamezno domeno najvišje ravni (npr.
 .si) in resolverju povedo, kateri pooblaščeni
 strežnik DNS je odgovoren za iskano domeno (npr.
 primer.si).
• Pooblaščeni DNS (Authoritive DNS)
 − Hrani dejanske zapise DNS (npr. A, MX) za
 določeno domeno in vrne dokončen, verodostojen
 (authoritative) odgovor.
 https://docs.ovhcloud.com/en/guides/web-cloud/domains/dns-server-general-information
 8
## p8
9
## p9
Varnost DNS
Grožnje Možnosti
• Sistem DNS je ključni element internetne • Enkripcija poizvedb
 infrastrukture
 −DNS over HTTPS (DoH)
 −DNS over TLS (DoT)
• DDoS
 − Onemogočanje strežnikov DNS
 • Zagotavljanje avtentičnosti posredovanih
 DNS vnosov
• DNS Spoofing, DNS Highjack, DNS cache
 −DNSSEC
 poisoning
 − Lažni odgovori DNS poizvedb
 • Zasebni strežniki DNS
 −https://pi-hole.net/
• DNS tunneling
 − Zlonamerni tuneli med strežniki DNS
• Zasebnost
• (mnogi) Brskalniki in mobilne aplikacije
 − Nameno ignorirajo nastavitve strežnikov DNS
 10
## p10
Kako do lastne domene
• Izbira registrarja in preverjanje razpoložljivosti nove domene
• Zakup domene
• Izbira domenskih strežnikov za novo domeno
• Konfiguracija domenskih strežnikov za novo domeno
