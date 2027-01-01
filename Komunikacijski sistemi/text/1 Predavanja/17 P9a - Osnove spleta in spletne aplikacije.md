## p1
Osnove spleta in spletne
 aplikacije
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Resource
 Vir, digitalni zapis, dosegljiv na
 Internetu.
 Locator
 Kazalec, ki kaže na določen vir in hkrati
 določa, kako do vira dostopamo
 Uniform
 Ker podpira:
 URL
 Poljubne tipe virov
 Uniform Resource Locator
 Poljubne protokole = načine dostopa do
 vira
© www.ltfe.org 5
## p4
URL: Uniform Resource Locator
 Pot do vira
 Vrata na
 Protokol Domensko ime Ime vira
 strežniku
 http:// vaje.ltfe.org :80 /splet/ slika1.jpg
 ? = ločini znak za ločitev vira od dodatnih parametrov
 Več parametrov ločimo z &
 Ime in pot
 Protokol Domensko ime do vira
 http:// vaje.ltfe.org /echo.php ? ime=Jaka & faks=fe
 GET Parametri: spremenljivka=vrednost
## p5
Brskalnik
© www.ltfe.org 7
## p6
Kaj dela brskalnik:
 1. ->> Pretvori URL v HTTP request
 Enostavna statična stran
 2. Odda request in prejme response
 Strežnik HTTP
Uporabnik Brskalnik HTTP
 3. <<- Izrisuje (rendering) vsebino
 prejetega HTTP reponsa
 URL/klik
 HTTP Request
 HTTP Response
 Izris strani
 8
© www.ltfe.org
## p7
Tvorba in obdelava zahtevka ter odgovor s HTTP
Odjemalec Strežnik
1. (URL)
 −Navodilo brskalniku, kje, kaj in kako mora
 zahtevati
2. (DNS pozivedba za domensko ime
 strežnika)
3. Vzpostavitev seje TCP na IP strežnika
4. Tvorba in pošiljanje HTTP zahtevka na
 strežnik (prek vzpostavljene TCP seje)
 5. Obdelava zahtevka, tvorba in pošiljanje
6. Obdelava in prikaz odgovora
 odgovora
7. (Rušenje seje TCP)
 8. (Rušenje seje TCP)
 9
## p8
Zahtevani viri: statični oz. dinamični na strežniku
 Strežnik HTTP
 Zahteva: pozdrav.html
 pozdrav.html
 Lep pozdrav Lep pozdrav
 Zahteva: slika.jpg
 Slika.jpg
 Zahteva: ura.php ura.php
 <?php
 echo date("H:i:s");
 ?>
 12:00:00
## p9
HTTP
 Komunikacijski protokol med spletnim strežnikom in odjemalcem
© www.ltfe.org 15
## p10
Protokol HTTP
 • HTTP je komunikacijski protokol na aplikacijskem sloju
 • Deluje po načelu odjemalec-strežnik (client-server)
 − zahteva/odgovor (angl. request/response)
 • Stateless
 − Ne ohranja stanja oz. mora za ohranjanje stanja poskrbeti razvijalec
 • HTTP sporočila so HTTP protokolne podatkovne enote
 −Zahteva-odgovor (request-response)
 • Glave sporočil so tekstovne
 • Prenašana vsebina (Content)
 − V osnovi za prenos "hiperbesedila" (besedila s hiperlinki) (angl. Hypertext)
 − Dejansko pa za prenos virov v poljubni obliki (besedilo, binarno, audio, video, …)
 16
© www.ltfe.org
## p11
Splošni format: zahtevek in odgovor HTTP
 HTTP zahtevek HTTP odgovor
 Request line Response line
 • General headers • General headers
 • Request headers • Response headers
 • Entity headers • Entity headers
 [prazna vrstica] PDU [prazna vrstica] PDU
 • Request body • Response body
 18
© www.ltfe.org
## p12
Metode HTTP
 • Protokol HTTP predvideva različne tipe/načine/metode zahtevkov odjemalca na strežni
 • Metode predstavljajo semantiko (pomen) HTTP sporočil
 • Metoda je zapisana v request line
 • Primeri metod HTTP: GET, POST, HEAD, …
 • Od uporabljene metode je odvisno:
 − Kakšna bo glava zahtevka HTTP
 − Ali bo zahtevek vseboval tudi telo (pri rabi metode GET ima zahtevek samo glavo in nič telesa)
 − Kaj bo prikazano v naslovni vrstici spletnega brskalnika (URL)
 • Od uporabljene metode pa je predvsem odvisno, kako bo strežnik zahtevek obdelal!
 • Obdelava pomeni:
 − Kako bo sprejel dodatne parametre v zahtevku (URL encoded, v telesu zahtevka)
 − Kaj bo naredil z virom, ki ga opredeljuje URL (vrnil v odgovoru, spremenil, pobrisal, kreiral, …)
 20
© www.ltfe.org
## p13
HTTP z metodo GET:
 zahtevek (request) in odgovor (response)
• HTTP zahtevek z metodo GET /index.html HTTP/1.1
 GET nima telesa!! Zahtevek -> Host: www.ltfe.org
 Glava
• Zaključuje ga prazna vrstica
• Statusne kode v odgovoru:
 HTTP/1.1 200 OK
 − 1xx Informational
 Date: Mon, 23 May 2022 22:38:34 GMT
 −2xx Success Server: Apache/2.4.54 (Unix) (Red-Hat/Linux)
 Odgovor ->
 • 200 OK Last-Modified: Wed, 08 Jan 2021 23:11:55 GMT
 Etag: "3f80f-1b6-3e1cb03b"
 − 3xx Redirection Glava
 Accept-Ranges: bytes
 • 301 Moved Permanently
 Content-Length: 438
 − 4xx Client Error
 Connection: close
 • 403 Forbidden
 Content-Type: text/html; charset=UTF-8
 • 404 Not Found
 −5xx Server Error
 <html>
 …
 Telo
 </html>
## p14
Zahtevek (request) z metodo POST
• Zahteva za “shranjevanje” podatkov POST /path/script.cgi HTTP/1.1
 Host: www.ltfe.org
 − Uporablja se za pošiljanje podatkov
 User-Agent: HTTPTool/1.0
 •Upload datotek
 Glava
 Content-Type: application/x-www-form-urlencoded
 •Shranjevanje obrazcev
 Content-Length: 42
 − V je glavi eksplicitno podana dolžina polja z
 vsebino (Content-length) v bytih
 ime=jaka
 Telo
 faks=FE
• Odgovor je podoben kot pri GET
 −HEAD
 •glava
 −BODY
 •vsebina
## p15
Delovanje HTTP in uporaba DNS
 1. Uporabnik v brskalnik vnese URL: http://www.e-cho.org/index.html in stisne [ENTER]
 5. Odjemalski program prikaže vsebino
 Uporabnik datoteke “index.html”
 +
 4. Program pošlje “GET /index.html”, strežnik
 brskalnik
 vrne vsebino datoteke “index.html”, TCP
 povezava se nato lahko prekine
 2. Zahteva za naslov IP,
 strežnik DNS vrne naslov
 zahtevanega WEB-strežnika
 (212.235.185.80)
 Internet
 3. Program vzpostavi
 povezavo TCP na vrata 80
 Strežnik HTTP
 npr. www.e-cho.org
 Strežnik DNS
 (212.235.185.80)
 npr. 8.8.8.8
## p16
Web Developer Tools (v brskalniku)
 25
## p17
HTTPS
© www.ltfe.org 26
## p18
Hypertext Transfer Protocol Secure - HTTPS
• HTTPS, S – secure: rešitev za
 zagotavljanje tajnosti v spletnih
 komunikacijah.
• HTTPS ni ločen oz. poseben protokol.
• Uporaba TLS:
 −Vmesni sloj med HTTP in TCP.
• V preteklosti v podobni vlogi tudi SSL, ki
 pa je deprecated, zaradi varnostnih
 lukenj!
• TCP port 443
• Enako velja za WSS
## p19
Spletne vsebine
 Content
© www.ltfe.org 34
## p20
Content-type: tip vsebine v HTTP sporočilu
 Type Description Example of typical subtypes
 Represents any document that contains text and is
 text text/plain, text/html, text/css, text/javascript
 theoretically human readable
 Represents any kind of images. Videos are not included,
 image/gif, image/png, image/jpeg, image/bmp,
 image though animated images (like animated gif) are described
 image/webp
 with an image type.
 audio/midi, audio/mpeg, audio/webm, audio/ogg,
 audio Represents any kind of audio files
 audio/wav
 video Represents any kind of video files video/webm, video/ogg
 application/octet-stream, application/pkcs12,
 application Represents any kind of binary data. application/vnd.mspowerpoint, application/xhtml+xml,
 application/xml, application/pdf, application/json
 35
© www.ltfe.org 1.10.2014
## p21
HTML
 <!DOCTYPE html>
 <html>
HTML ≠ HTTP
 <head>
 <title>Page Title</title>
 </head>
 <body>
• Spletna stran je sestavljena iz objektov:
 −HTML
 <h1>This is a Heading</h1>
 •Besedilo, struktura, povezave
 <p>This is a paragraph.</p>
 −Slike
 −Video
 </body>
 −Oblikovne predloge in skriptna logika
 </html>
• Osnovna HTML datoteka kaže na ostale
 objekte na strani
## p22
HTML
• HyperText Markup language
 −(jezik za označevanje hiperteksta)
• Je podzvrst jezika XML
 −Extensible Markup Language (razširljiv označevalni jezik)
 −Označbe in atributi
 −Označbe so enkapsulirane med znaka < in >
 −Začetne in končne označbe ter prazne označbe
• HTML
 −Je XML s fiksno določenimi označbami in atributi
 −HTML določa strukturo in izgled dokumenta
 •Kontejnerji (div, span), slike, tabele, hiperpovezave
 •Poudarjanje besedila, spreminjanje pisave, spreminjanje ozadja
 −Omogoča prenos bogatih besedil (rich text)
 v osnovnem ASCII naboru (plain text)
 37
## p23
Ogrodje HTML dokumenta
 <html>
 <head>
 <meta>
 <style></style> (za internal in external)
 <script></script> (opcijsko tu)
 </head>
 <body>
 <div>
 <p>..</p>
 </div>
 <script></script>
 </body>
 </html>
## p24
HTML 5: (kar) nekaj koristnih naprednosti
 − Neposredna podpora za video <video src=… />
 − Shranjevanje podatkov v brskalniku (local storage)
 − Web Workers
 − Web Sockets
 • nadgradi HTTP povezavo v full duplex
 • strežnik lahko pošlje podatke brskalniku po že vzpostavljeni povezavi
 − Geolokacija
 • JS API za lociranje
 −Canvas
 • risanje z JS;
 • 2D in 3D (WebGL - Web Graphics Library)
 −CSS4
 • Font face: podpora poljubnim fontom
 • Prosojnost, rotiranje elementov
 • Zaobljeni robovi, gradienti, sence
 −…
 40
## p25
CSS stili
• Cascading style sheets
• Poseben jezik za opis oblike HTML dokumenta
• Za vsak HTML element lahko povemo:
 − barvo (polnilo, obrobo)
 − položaj (absolutni, relativni)
 − pisavo
 − ozadje, posebne učinke
• Stile lahko določimo
 − V ločeni datoteki
 − Znotraj HTML datoteke
• Veljavnost stilov
 − Prednastavljene vrednosti (glede na izbran brskalnik).
 − Določene vrednosti se lahko dedujejo.
 41
## p26
JavaScript
• Skriptni jezik
 − Interpreter implementiran v vseh spletnih brskalnikih.
 −Enostaven.
 −Uporaba:
 • v ločeni datoteki
 • Znotraj HTML datoteke
 − Omogoča dinamično spreminjanje spletnih strani.
 • Osnova za WEB 2.0
 • Številne optimizacije
 (lahko tudi več MB javascripta v spletni aplikaciji)
 − Delno compilanje
## p27
Razvoj spletnih storitev
Client-side: v odjemalcu, t.j. v spletnem brskalniku
Server-side: v strežniku
 43
## p28
Interaktivnost spletnih vsebin
 • Dinamično izvajanje na spletnem strežniku (server-side):
 − Spletni vir (resource) se dinamično zgradi ob procesiranju zahtevka po viru. Logiko izgradnje
 vira določa programska koda, ki se sproti izvede na strežniku.
 − npr. skripta PHP, ki se na strežniku izvede, kot rezultat pa odjemalcu vrne HTML kodo.
 • Dinamično izvajanje v brskalniku (client-side):
 − Prikaz vira v brskalniku spreminja JavaScript koda v brskalniku.
 − Uporablja se kombinacija (statičnih ali/in dinamičnih) HTML vsebin in JavaScript-a (client-side),
 lahko tudi dodatni podatki v strukturirani obliki (npr. JSON), ki se v odjemalcu sproti vgrajujejo
 v naloženo spletno stran.
 − Koda JavaScript se izvaja v brskalniku in spreminja DOM (document object map), ki ga
 brskalnik izrisuje.
 • Kombinacija: server-side + client-side
 − Najpogosteje pri vseh malo bolj zahtevnih spletnih straneh.
 45
© www.ltfe.org
## p29
Interaktivnost: Server-side / Client-side
Server-side Client-side
• Uporaba strežniških resoursov • Uporaba uporabnikovih resoursov
 − Omejen nadzor nad učinkovitostjo
• Nadzor nad podatki in programsko kodo
 izvajanja
 za procesiranje virov
 • Podatki in koda so razkriti, dostopa do njih
• Skrivanje programske kode (copyright)
 ne moremo nadzorovati
• Prenos podatkov na strežnik in nazaj
 − Zasebnost, avtorske pravice
 − Za vsako spremembo, vidno v brskalniku,
 • Velika odzivnost
 je potrebna komunikacija s strežnikom
 − Client-side interativnost ne zahteva nujno
• Niz programskih jezikov in orodij:
 komunikacije s strežnikom
 −PHP, Java, C#, Python, PERL, JS, TS, Go
 • Tipično: JavaScript
 −MySQL
 46
## p30
Primer: JS vs PHP
• http://vaje.ltfe.org/dsa/time.php • WireShark
 • V brskalniku
 − View Page Source
 −Inspect (Q)
## p31
Strežniki v ozadju
Backend oz. server-side strežniki
 52
## p32
Spletni strežnik
• Programska oprema, ki implementira delovanje protoka HTTP (in HTTPS/WS/WSS).
• Obdeluje HTTP zahteve
• Streže:
 − Statične vire
 − Dinamično kreirane vire
• Izvaja aplikacije za končne uporabnike.
• Širok izbor spletnih strežnikov za različne potrebe.
 − Podpora različnim programskih jezikom
 − Specializirani za strežbo statičnih ali dinimičnih virov
 − Brezplačni in plačljivi
 56
## p33
LAMP/WAMP
• L – Linux/W - Windows
• A – Apache
• M – MySQL
• P – PHP/PERL
• Je skupek tehnnologij, ki se pogosto uporabljajo skupaj, v enem paketu
• LAMP namestitveni paket samodejno namesti in nastavi vse tehnologije v enem koraku
 − Takoj po namestitvi je paket primeren za uporabo
 − Primerno za razvoj in testiranje
 − Ni primerno za produkcijo brez dodatnih nastavitev (varnost)
 63
## p34
API
 Application Programming Interface
 … „veleprodajni“ dostop do našega (spletnega) skladišča …
© www.ltfe.org 64
## p35
Web vs. API strežnik: ne vedno ostra meja!
Spletni strežnik API strežnik
 • Komunikacija: WebSocket, HTTP
• Komunikacija: HTTP
 • Strežene vsebine:
• Strežene vsebine:
 −JSON, XML, PB
 −HTML, CSS, JS
 − Slike, video
 − Slike
 • Glavni namen:
• Glavni namen:
 − Učinkovitost posredovanja vsebin
 − Splošnost pri zagotavljanju in strežbi virov
 −Varnost
 − Backend spletnih aplikacij
 − Backend spletnih, pa tudi mobilnih
 aplikacij
 • Kaj dostopa do API strežnika:
• Kaj dostopa do Web strežnika:
 − Drugi APIji ali Web strežniki, brskalnik,
 − Brskalnik
 mobilne aplikacije
 66
