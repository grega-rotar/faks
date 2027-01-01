## p1
Komunikacijsko omrežje
Komunikacijski sistem z več komunikacijskimi kanali in več priključenimi
terminali.
## p2
Komunikacijsko omrežje: kaj nas (lahko) zanima?
 • Zakaj omrežje sploh potrebujemo?
 • Kako je urejeno naslavljanje naprav/uporabnikov v omrežju
 • Arhitektura (zgradba) in elementi omrežja
 • Kako poteka posredovanje podatkov med izvorom in ponorom?
 82
© www.ltfe.org
## p3
Enostaven topološki model IKT sistema
 TE
 TE
 NE NE
 TE
 NE
 NE
 TE
 TE
• Terminali –TE, (angl. Terminal Equipment)
 − npr. mobilni telefon, osebni računalnik z omrežno povezavo, …
• Omrežni elementi – NE, (angl. Network Element)
 − npr. usmerjevalniki (omrežja IP), požarne stene (omrežja IP), centrale (omrežje ISDN), nadzorniki
 baznih postaj (mobilna omrežja), …
 83
## p4
(Zelo) splošen model sodobnega omrežja
• Dostopovni del
 − Priključevanje uporabnikov
 Dostopovni del Jedro
 Druga omrežja
 −Razvejano
 (Access) (Core)
 −Lahko heterogeno
• Jedro
 − Povezuje dele dostopovnega/agregacijske omrežja
 − Kontrola in izvajanje storitev
• Prehodi v druga omrežja
 − Istega tipa; Drugega tipa
 84
## p5
Storitve komunikacijskih
omrežij
## p6
Storitve komunikacijskih omrežij
Posredovanje Druge storitve (opcijske)
• Bistvena storitev vsakega • Varnostne storitve
 komunikacijskega sistema
 • Zagotavljanje QoS
• Naslavljanje
 • Mobilnost
• Usmerjanje in posredovanje prometa v
 • Redundanca in prometni inženiring
 omrežju
 • Virtualizacija v omrežju
## p7
Paketno posredovanje
Posredovanje je bistvena storitev vsakega komunikacijskega omrežja
## p8
Posredovanje oz. prenos podatkov
• (Fizični prenos bitov v kanalu z rabo signalov po prenosni poti imamo že urejen)
• Kaj prenašamo:
 − Uporabniški podatki = „koristni podatki“ = payload = data = content, ….
 − Kontrolne informacije, signalizacija
• Način strukturiranja podatkov za prenos (prek omrežja ali prenosne poti) med ponorom in
 izvorom
 −Paketno posredovanje
 −Tokokrogovno posredovanje
• Podporne informacije in mehanizmi za posredovanje
 − Kontrolne informacije v protokolnih podatkovnih enotah
 − Signalizacija
 92
## p9
Paketni način posredovanja
 • Osnova paketnega načina posredovanja je protokolna
 podatkovna enota (Protocol Data Unit, PDU):
 − Npr. paket/packet, sporočilo/messge, okvir/frame,
 segment/segment
 • Sestavni deli paketa
 − Telo paketa: za uporabniške informacije
 − Glava paketa: za kontrolne informacije
 • Kontrolne informacije so vključene v samo PDU
 • Omrežje lahko paket na podlagi kontrolnih informacij v
 posameznem paketu vsak posamezni paket uspešno
 posreduje med izvorom in ponorom!
 93
© www.ltfe.org
## p10
Paketno posredovanje
• Paketno posredovanje
 − vsak paket (=PDU) nosi vse potrebne kontrolne podatke za usmerjanje skozi omrežje
 − paket je lahko spremenljive dolžine
 − izvor lahko oddaja toliko paketov kot dopušča celotno omrežje
 94
## p11
Značilnosti paketnega posredovanja
 Paketno posredovanje
 • Dominanten način posredovanja
 • Možnost statističnega multipleksiranja (združevanje prometnih tokov več
 izvorov v istem omrežju oz. na isti prenosni poti)
 Prednosti •
 Možnost podpore izbruhom prometa oz. prilagajanje izvoru
 • Kakovost storitev posredovanja ni (nujno) zagotovljena
 • Zakasnitve pri prenosu niso nujno predvidljive
 • V nepovezavnih paketnih omrežjih večja verjetnost izgub, manjša zanesljivost
 Slabosti
 • Medsebojni vpliv posameznih podatkovnih tokov
 • V omrežnem elementu je potrebna je obdelava vsakega posameznega paketa
 95
## p12
Alternativni način posredovanja: tokokrogovno
• Tokokrogovni način/circuit switched, zveza/connection, seja/session
• „Tokokrog“
 − Podatki niso strukturirani v PDU
 − Kontrolne informacije zagotavlja signalizacijski sistem (posredovanje teh lahko poteka
 popolnoma ločeno in neodviseno od uporabniški podatkov)
 − Pred izmenjavo uporabniški podatkov je potrebno zvezo vzpostaviti, po tem pa zaključiti
• Rezervacija (omrežnih) virov za čas trajanja zveze
• Primeri: ISDN, GSM, WDM
 96
## p13
Modeli komunikacijskih
sistemov
## p14
Topološki modeli komunikacijskih sistemov
• Zanesljivost delovanja (availability)
 − Razpoložljivost komunikacijskih storitev v
 primeru odpovedi posameznih povezav ali
 elementov omrežja
• Razširljivost (scalability)
 − Širjenje omrežja, dodajanje novih naprav
• Specifične naloge
 − V jedru: velike zmogljivosti; V dostopu:
 heterogeni terminali
• Cena postavitve omrežja
 101
## p15
Funkcionalni modeli komunikacijskih sistemov
• Storitveni sloj (angl. Service Layer, Service
 Provisioning Layer)
 − Upravljanje storitev (in uporabnikov)
 − Danes močno centralizirano
• Nadzorni sloj (angl. Control Layer)
 − Kontrola transporta za podporo storitvam
 − Varnost, zanesljivost, QoS
 −SDN
• Dostopovno-agregacijski sloj (angl. Access
 and Aggregation Layer)
 − Fizični prenos, tudi “transport”
 − (≠ transport v TCP ali UDP)
 − Prevladujoč je transport prek IP omrežij
 − Dostopovni podsloj omrežja
 • Hetereogene dostopovne tehnologije, veliko
 število priključkov, cena, ..
 − Agregacijski podsloj omrežja
 • Združevanje prometa različnih dostopovnih točk
 in posredovanje do/iz jednega dela omrežja
 103
## p16
Plastoviti modeli komunikacijskih sistemov
Zakaj plastoviti modeli? Referenčni model TCP/IP
• Hierarhična razdelitev nalog v
 komunikacijskem sistemu
• Zagotavljanje združljivosti komponent
• Interoperabilnosti elementov različnih
 proizvajalcev
 104
