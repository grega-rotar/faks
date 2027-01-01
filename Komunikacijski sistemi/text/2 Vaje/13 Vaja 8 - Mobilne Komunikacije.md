## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Vaja: Mobilne komunikacije
Namen:
 Namen vaje je preizkušanje uporabniških podatkovnih hitrosti in zakasnitev v mobilnih
omrežjih različnih generacij, razumevanje vplivov na podatkovne hitrosti ter spoznavanje
lastnosti sprejetih signalov v različnih okoljih z utrjevanjem uporabe signalnih enot in
razmerij (W, dBm, mnogokratniki, dB).
1. Meritev podatkovnih hitrosti različnih generacij (LTE-5G)
Za meritev podatkovnih hitrosti si na svoj telefon namestite enega od brezplačnih programov.
Za Android OS priporočamo programa »Speedtest by Ookla« oz. »AKOS Test Net« (možnost
brezplačnega prenosa podatkov!), lahko pa izberete poljubni program, ki bo prikazal vsaj:
izmerjeno efektivno hitrost v navzdolnji DL (angl. Downlink) in navzgornji smeri UL (angl.
Uplink) ter meritev latence oz. zakasnitev (angl. Ping time). Bodite pazljivi, kaj vam
program dejansko meri: (kilo-mega-giga)bite/s ali (kilo-mega)byte/s!
Pri meritvah mobilnih podatkovnih hitrosti obvezno izklopite WiFi, saj vam le-ta prioritetno
prevzame povezavo, zato lahko merite napačno omrežje. Nato omogočite podatkovne prenose
in izberite omrežni način oz. vrsto omrežja kot 2G, 3G, 4G in 5G. Tak zaklep telefona na samo
1 omrežje (npr. GSM) je potreben, saj telefoni generacijo omrežja izberejo avtomatsko glede
na prejeta navodila z baznih postaj.
Opozorilo: Nekateri telefoni ne omogočajo ločitve na posamezne generacije, več informacij
dobite na vajah.
Izvedba zaklepa (Android): Nastavitve -> Povezave -> Mobilna omrežja -> Omrežni način.
Izvedba zaklepa (Iphone): Nastaviteve -> Mobile Data Options.
Ikona na telefonu se je pri izvedbi zaklepa na GSM spremenila iz _______________ na
_______________.
Drugi primeri za ikone so za 2G: G = GPRS, E = EDGE, za 3G: W-CDMA, H = HSDPA, H+ =
HSPA+, za 4G: 4G, 4G+ ali LTE, ter za 5G: 5G ali NR.
Kaj predstavlja parameter SAR?___________________________________________
Na spletu ugotovite vrednosti SAR vašega telefona za glavo in telo: G:________ T:__________
Koliko znaša omejitev SAR v EU?__________________________________________
Omrežje GSM UMTS LTE 5G
Tehnologija
Teoretična Kbit/s Mbit/s Mbit/s Mbit/s
hitrost DL
Teoretična Kbit/s Mbit/s Mbit/s Mbit/s
hitrost UL
Zakasnitev ms ms ms ms
 1
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Za najnižjo in najvišjo doseženo efektivno hitrost v tabeli izračunajte čas prenosa datoteke
dolžine 700 MB.
.
.
.
Pri najnižji hitrosti _________________________ bi se datoteka prenašala ____________.
Pri najvišji hitrosti _________________________ bi se datoteka prenašala ____________.
Pri izvajanju meritev hitrosti mobilnega omrežja lahko posamezne zaporedno izmerjene
meritve znatno odstopajo. Naštejte in kratko opišite nekaj možnih razlogov, od česa je
odvisna efektivna hitrost prenosa.
1._________________________________________________________________________
2._________________________________________________________________________
3._________________________________________________________________________
2. Meritev signalov mobilnega omrežja
Bazne postaje v okolici fakultete so dokaj blizu in enakomerno postavljene, saj potrebujemo
veliko omrežnih kapacitet. Še vedno pa ni nujno, da se bo vaš terminal povezal na najbližjo
postajo, kot marsikdaj poenostavljeno rečemo. Navedite nekaj razlogov, zakaj lahko trenutno
izbrana bazna postaja ni najbližja.
___________________________________________________________________________
V tej vaji boste opazovali signale omrežji LTE in 5G, saj moderni telefoni ne omogočajo
zaklepa na starejše generacije.
Opazovanje moči (Android): O telefonu(vizitka) -> Podatki o stanju -> Stanje kartice
SIM
Opazovanje moči (Iphone): *3001#12345#*
Meritve sprejemnih signalov omrežja LTE in 5G bodo potekale z iskanjem značilnih
vrednosti na treh lokacijah z različno radijsko vidljivostjo, za katere velja:
 Ocena signala RSSI [dBm]
 Zelo dober ≥ –65 dBm
 Dober –65 do –80 dBm
 Povprečen –80 do –95 dBm
 Slab –95 do –105 dBm
 Zelo slab ≤ –105 dBm
 2
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Sprehodite se po celotni fakulteti in v vsakem nadstropju opravite naslednje meritve. Meritev
moči na LTE in 5G ter meritev hitrosti na LTE in 5G. Poizkusite ugotovite kje se nahaja bazna
postaja na katero ste povezani.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
.
Vse bazne postaje v vaši okolici si lahko ogledate na povezavi https://gis.akos-rs.si/. Tam
izberete generacijo tehnologije ter operaterja.
Merilni rezultati
Po opravljenih meritvah signalov LTE in 5G pretvorite logaritemsko zapisane moči (dBm) v
najbližjo od enot W, mW, μW, nW oz. pW. Prostor za izračun je na naslednji strani.
Kaj predstavlja referenco pri enoti dBm?
______________________________________________________
Kako si najprej razložite zapis -53 dBm?
______________________________________________________
 3
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Nekaj osnovnih pravil pri pretvorbi med linearnimi močmi v [W] in logaritemsko podanimi v
[dBm]:
Vsakih 10 dB predstavlja 10-kratno spremembo signala, vsakih 3 dB pa 2-kratno.
Pozitivni prirastki, npr. +10dB, predstavljajo povečanje moči na 10x, negativni pa zmanjšanje.
Signal v dBm razstavite s poskušanjem na (±a * 10 dBm ± b * 3 dB), da dobite a in b.
Upoštevajte, da m predstavlja referenco 1 mW, zato je vaš rezultat prestavljen za 103 glede
na [W].
Enoto v zapisu dBm prinese »m«, sam dB pa pomeni le premik od referenčne vrednosti.
Najprej grobo ocenite moč v [W] tako, da »ignorirate« enice v dBm (npr. -53 dBm -> -50
dBm).
Pomagajte si s številsko premico, kjer imate označene dBm in zraven mW, uW, nW in pW.
Oznaka dB ni enota, saj predstavlja le log. zapis razmerja med signaloma ([W] se pokrajša).
Opis lokacije A z odličnim signalom:
_________________________________________________________
Opis lokacije B s povprečnim signalom:
_______________________________________________________
Opis lokacije C s slabim signalom:
___________________________________________________________
Koliko krat je najvišji signal močnejši od najnižjega (npr. signala lok. A-C)? ________ dB oz.
________-krat
Pri katerih ovirah ste opazili največjo spremembo signala, koliko dB oz. koliko krat?
___________________________________________________________________________
Če bi najnižji signal C povečali za 32-krat, koliko bi znašala ta povečana moč v enotah
[W]?_____________
Kolikokrat sta si dva signala različna, če je med njima razlika le 1 dB?
______________________________
 4
