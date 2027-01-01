## p1
DNS in pihole
Uvod v laboratorijske vaje
Predmet: Komunikacijski sistemi
## p2
Namen vaje „DNS in pihole“ 
Spoznavanje delovanja storitve DNS in DNS „sinkhola“ 
povezave med domenskim imenom in naslovom IP 
delovanja strežnikov in storitev DNS
## p3
Domenska imena – primer www.ltfe.org
Hierarhija domenskih imen
vrhnje domene (TLD): .com, .si, .biz, .info
domene druge ravni (SLD): ltfe, rtvslo, google
poddomene (tudi hostname): www, vaje, fe
FQDN in PQDN
polno domensko imeime gostitelja + ime domene
www + ltfe.org = www.ltfe.org
delno domensko imene določa polnega imena
pogosto se www izpušča (privzeto)
možen klic le na ltfe.org (PQDN)
## p4
Pihole
Raspberry pi lahko deluje kot DNS strežnik
Uporaba DNS „sinkhola“ pihole
Raspberry pi odgovarja na DNS requeste
## p5
Blokiranje reklam
Vsaka rekla na spletu potrebuje DNS request
Pyhole lahko blokira vse te requeste
## p6
Uporaba ukazne vrstice za preverjanje zapisov DNS
Ukaz „nslookup“ (angl. name server lookup)najprej se pogleda v lokalni DNS tabeli na PC
pri novi poizvedbi odgovori primarni DNS strežnik
na dnu je naveden rezultat poizvedbe
## p7
Arhitektura poizvedb DNS
Koraki poizvedbe Brskalnik vpraša lokalni DNS strežnik
Lok. DNS vpraša korenskega, kje je .com
Korenski strežnik mu vrne odgovor
Lok. DNS vpraša TLD strežnik .COM, kje je example
TLD strežnik mu vrne odgovor
Lok. DNS vpraša pooblaščeni strežnik za example.com
Pooblaščeni strežnik mu vrne odgovor
Lokalni DNS strežnik vrne dobljeni odgovor brskalniku
Brskalnik prek naslova IP naslovi spletni strežnik
Spletni strežnik mu vrne vsebino strani
## p8
Preverjanje predpomnjenih vnosov
## p9
Wireshark – podrobnosti o protokolu DNS
