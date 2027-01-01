# Komunikacijski sistemi: načrt od začetka

Izpit: **sreda, 20. januar 2027** (pisni). Drugi rok: **petek, 29. januar**. Uro in predavalnico poglej v STUDIS, v teh datotekah ju ni.

[Kakšen je izpit](#what-the-exam-is) · [Najmanj za pozitivno](#the-minimum-to-pass) · [Prva ura](#your-first-hour) · [Načrt po dnevih](#plan-by-day) · [Če greš na izpit 29. januarja](#if-the-exam-moves-to-29-january) · [Poskusni izpit](#mock-exam) · [Vprašanja iz teorije](#theory-questions) · [Napake v gradivu](#mistakes-in-the-materials)

Lekcije so v **[posebni datoteki](LESSONS.md)**. Ta stran pove, kdaj narediti kaj.

**Na kratko.** Dve vrsti računov lahko vadiš, dokler ne gresta sami od sebe: podomrežja IP in dB. Začni z njima in ju vadi pogosto. Ostalo je teorija s 100 prosojnic, ki jih je profesor označil s **Pomni**. Za pozitivno oceno drugih prosojnic ni treba brati.

## Kakšen je izpit

**Kaj piše v gradivu**

| Dejstvo | Kje |
|---|---|
| Izpit je **pisni**. | [P0](<../originals/Komunikacijski sistemi/1 Predavanja/01 P0 - Uvod v predmet Komunikacijski sistemi UN-EL in UN-MM.pdf>) str. 6 |
| Ustni izpit ni obvezen. Zanj zaprosiš. Če ne, se pisna ocena vpiše samodejno. | P0 str. 6 |
| **Sprotni testi** (5 testov) prinesejo do 20 % dodatka oziroma do dve oceni. Dodatek velja samo, če je pisni izpit ocenjen z vsaj **50 %**. | P0 str. 6 |
| Na izpit smeš samo, če imaš opravljenih vsaj **80 % laboratorijskih vaj**. | P0 str. 3 |
| Naloge iz dB se rešujejo **brez kalkulatorja**, »na vajah, na izpitu«. | [Vaja 8 avditorna](<../originals/Komunikacijski sistemi/2 Vaje/14 Vaja 8 - Avditorna - Mobilne Komunikacije.pdf>) str. 10 |
| Za IP računanje obstaja vadnica (220 strani, 440 nalog), za dB pa zbirka primerov (20 strani, 60 nalog). | [Vadnica](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>), [Primeri nalog dB in dBm](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 8 - Primeri nalog dB in dBm.pdf>) |
| Na vsakem predavanju so pomembne prosojnice označene s prstom, na katerem je zavezana vrvica: **Pomni**. Znak »i« pomeni **Zanimivost**. | na primer [P1](<../originals/Komunikacijski sistemi/1 Predavanja/03 P1 - Osnovni pojmi - elementi komunikacijskega sistema.pdf>) str. 2 |

**Česa ni zapisal nihče** (v tem repozitoriju ni nobenega starega izpita)

- koliko je nalog, koliko je časa in kako so razdeljene točke,
- ali so vprašanja odprta, izbirna ali oboje,
- ali smeš prinesti list z zapiski in ali je pri drugih nalogah dovoljen kalkulator,
- ali so na izpitu tudi vabljena predavanja (P8c, P8d, P10b) in vaja 12 (**Kibernetska varnost**).

**To vprašaj na naslednjem predavanju ali vajah.** Vaje trajajo približno do 13. januarja. Ena minuta, štiri vprašanja:

> Koliko nalog je na izpitu in koliko časa imamo? Ali je teorija odprtega tipa ali na izbiro? Ali lahko prinesemo list z zapiski ali kalkulator? Ali so na izpitu tudi vabljena predavanja?

**Preveri zdaj, še danes**

- [ ] V STUDIS imaš prijavo na izpit 20. januarja in veš, do kdaj se lahko odjaviš.
- [ ] Tvoje laboratorijske vaje: v koledarju jih je 12. Če štejejo vse, 80 % pomeni **10 od 12**. Vaja 12 se začne 5. januarja, zato te morda še kakšna čaka.
- [ ] Tvoje točke na sprotnih testih. Teme, pri katerih so ti točke ušle, ponovi najprej.

## Zemljevid

Puščica pomeni »najprej se nauči to«.

```mermaid
flowchart TD
    L1["L1 Biti, bajti, hitrosti, Shannon<br/>P1"] --> L2["L2 Sloji, paketi, dvojiški zapis<br/>P2"]
    L2 --> L3["L3 Vodila, RS-232<br/>P3a"]
    L2 --> L4["L4 Ethernet, MAC, stikalo<br/>P3b"]
    L2 --> L5["L5 IP, lahke maske<br/>P4"]
    L4 --> L5
    L5 --> L6["L6 Podomrežja, poljubna maska<br/>P4, Vadnica"]
    L5 --> L7["L7 Vrata, TCP, UDP, NAT<br/>P5"]
    L1 --> L8["L8 dB in dBm<br/>P6a, Vaja 8"]
    L8 --> L9["L9 Wi-Fi<br/>P6b"]
    L8 --> L10["L10 Mobilna omrežja, 5G<br/>P7"]
    L9 --> L10
    L7 --> L11["L11 Aplikacije, DNS<br/>P8a, P8b"]
    L11 --> L12["L12 Splet, IoT, oblak, žični dostop<br/>P9, P10, P8d"]
    L8 --> L12
```

L3 in L8 sta skoraj neodvisni od drugih lekcij. Če se ti kje zatakne, nadaljuj z eno od njiju.

## Najmanj za pozitivno

Ta vrstni red je **moja presoja**, ne uradni seznam. Upoštevam tri stvari: ali za temo obstaja zbirka nalog, koliko prosojnic ima oznako Pomni in ali temo potrebujejo tudi druge.

| | Tema | Lekcija | Zakaj |
|---|---|---|---|
| **Nujno** | Podomrežja IP | L5, L6 | Lastna vadnica s 440 nalogami. Koraki so vedno isti, zato so to najbolj zanesljive točke. |
| **Nujno** | dB in dBm | L8 | Lastna zbirka s 60 nalogami, na prosojnici pa je omenjen izpit. Vsakič isti koraki. |
| **Nujno** | Pet slojev in vstavljanje enega v drugega | L2 | Na tem stoji vse drugo. Vrne se v P3b, P4, P5 in P8a. |
| **Nujno** | Ethernet stikalo, MAC, broadcast domena | L4 | 8 prosojnic Pomni. |
| **Nujno** | Privzeti prehod, ARP, DHCP, NAT | L5, L7 | P4 ima 14 prosojnic Pomni, največ med vsemi predavanji. |
| **Nujno** | TCP in UDP, vrata | L7 | 7 prosojnic Pomni, ena tabela. |
| **Nujno** | DNS, odjemalec in strežnik, HTTP | L11, L12 | 3 + 3 + 11 prosojnic Pomni, snov je lahka. |
| **Priporočeno** | Pot signala, vzorčenje, Shannon | L1 | 11 prosojnic Pomni, dve kratki formuli. |
| **Priporočeno** | Vodila, hitrost RS-232 | L3 | 7 prosojnic Pomni, en lahek račun. |
| **Priporočeno** | Friis, kanali in varnost Wi-Fi, celice | L8 do L10 | 5 + 5 + 4 prosojnice Pomni. |
| **Priporočeno** | IaaS, PaaS, SaaS, virtualni strežnik in kontejner | L12 | 11 prosojnic Pomni, ena tabela. |
| **Če je čas** | Protokoli IoT | L12 | 6 prosojnic Pomni. |
| **Če je čas** | Funkcije jedra 5G | L10 | Oznaka Zanimivost, ne Pomni. |
| **Če je čas** | Žični dostop, druga vabljena predavanja | L12 | Brez oznak, ni znano, ali pride na izpit. |

**Če zaostajaš,** izpuščaj od dna te tabele navzgor. Vsakodnevne vaje iz IP in dB ne izpusti nikoli.

**Vse prosojnice Pomni** (strani v PDF). Predavanje odkljukaj, ko vsako prosojnico razložiš brez branja.

| Predavanje | Strani |
|---|---|
| [P1](<../originals/Komunikacijski sistemi/1 Predavanja/03 P1 - Osnovni pojmi - elementi komunikacijskega sistema.pdf>) | 11, 18, 20, 21, 25, 35, 37, 39, 40, 43, 51 |
| [P2](<../originals/Komunikacijski sistemi/1 Predavanja/04 P2 - Osnovni pojmi - komunikacijska omrežja.pdf>) | 2, 4, 6, 8, 9 |
| [P3a](<../originals/Komunikacijski sistemi/1 Predavanja/05 P3a - Komunikacijska vodila.pdf>) | 3, 7, 11, 12, 20, 22, 23 |
| [P3b](<../originals/Komunikacijski sistemi/1 Predavanja/06 P3b - Ethernet.pdf>) | 3, 8, 10, 21, 22, 23, 24, 25 |
| [P4](<../originals/Komunikacijski sistemi/1 Predavanja/07 P4 - Internetne komunikacije - omrežja z IP.pdf>) | 3, 5, 9, 16, 17, 18, 19, 25, 26, 28, 29, 30, 35, 37 |
| [P5](<../originals/Komunikacijski sistemi/1 Predavanja/08 P5 - Internetne komunikacije - transport po internetnih omrežjih.pdf>) | 2, 3, 4, 5, 6, 13, 15 |
| [P6a](<../originals/Komunikacijski sistemi/1 Predavanja/10 P6a - Osnove brezžičnih komunikacij.pdf>) | 8, 18, 27, 28, 29 |
| [P6b](<../originals/Komunikacijski sistemi/1 Predavanja/11 P6b - Wi-Fi.pdf>) | 7, 11, 18, 20, 21 |
| [P7](<../originals/Komunikacijski sistemi/1 Predavanja/12 P7 - Mobilne komunikacije.pdf>) | 7, 24, 28, 29 |
| [P8a](<../originals/Komunikacijski sistemi/1 Predavanja/13 P8a - Internetne aplikacije in protokoli.pdf>) | 4, 5, 6 |
| [P8b](<../originals/Komunikacijski sistemi/1 Predavanja/14 P8b - DNS.pdf>) | 3, 5, 7 |
| [P9a](<../originals/Komunikacijski sistemi/1 Predavanja/17 P9a - Osnove spleta in spletne aplikacije.pdf>) | 4, 6, 7, 12, 15, 20, 21, 22, 28, 29, 33 |
| [P9b](<../originals/Komunikacijski sistemi/1 Predavanja/18 P9b - IoT.pdf>) | 4, 22, 25, 26, 28, 41 |
| [P10a](<../originals/Komunikacijski sistemi/1 Predavanja/19 P10a - Računalništvo v oblaku.pdf>) | 3, 6, 12, 14, 16, 17, 22, 23, 24, 25, 33 |

Pazi: tudi prosojnica brez oznake je lahko pomembna. Prosojnici o dB (P6a str. 9 in str. 10) in prosojnica o maski (P4 str. 13) nimajo oznake, za reševanje obeh zbirk nalog pa jih potrebuješ.

## Tvoja prva ura

To naredi v **soboto, 2. januarja**. Vzemi si 60 minut namesto 45. Potrebuješ papir in pisalo, predznanja pa ne.

| Minuta | Naredi to |
|---|---|
| 0–5 | Odpri [lekcije](LESSONS.md) in to stran. Vzemi zvezek samo za ta predmet. Na prvo stran napiši: »B = bajt = 8 bitov, b = bit«. |
| 5–10 | Napiši vrsto 128, 64, 32, 16, 8, 4, 2, 1. Pokrij jo in jo napiši še enkrat. Trikrat. Potrebuješ jo vsak dan. |
| 10–15 | Na zadnji strani začni dnevnik napak s tremi stolpci: »naloga«, »kaj je narobe«, »kaj naredim naslednjič«. |
| 15–25 | [L1](LESSONS.md#l1-2-jan-from-a-voice-to-bits): preberi razdelek »Ideja«. Na roko nariši pot signala od izvora do ponora. |
| 25–30 | Lahek primer (fotografija, 3 MB) prepiši vrstico za vrstico. Zapri stran in ga reši še enkrat. |
| 30–40 | Primer A na izpitni ravni (govor, 64 kbit/s). Nato prepiši risbo za 10011. |
| 40–50 | Razdelek »Zdaj ti«, naloge 1, 2 in 3. Rezultate poglej šele, ko imaš nekaj napisano. |
| 50–55 | Odpri [P1](<../originals/Komunikacijski sistemi/1 Predavanja/03 P1 - Osnovni pojmi - elementi komunikacijskega sistema.pdf>) str. 11, str. 20, str. 21, str. 40 in str. 51. Samo poglej: zdaj veš, kaj je na njih. |
| 55–60 | Na glas odgovori na vprašanja od 1 do 5 iz razdelka [Vprašanja iz teorije](#theory-questions). Zapiši eno stvar, ki je še ne razumeš. |

Po tej uri znaš izračunati čas prenosa in bitno hitrost. To je pravo izpitno znanje, in to iz nič.

## Načrt po dnevih

**Kako porabiš 45 minut:** 5 min ogrevanja (iz tabele), 15 min ideja in lahek primer, 15 min primer na izpitni ravni, 10 min »Zdaj ti«. Vse iz razdelka »Naprej« je za prosti čas ali za 19. januar.

| Dan | Čas | Lekcija | Ogrevanje, 5 min | To moraš na koncu znati |
|---|---|---|---|---|
| **sob 2. jan** | 45 (vzemi 60) | [L1](LESSONS.md#l1-2-jan-from-a-voice-to-bits) biti in hitrosti | nič | čas prenosa, 64 kbit/s |
| **ned 3. jan** | 45 | [L2](LESSONS.md#l2-3-jan-networks-layers-and-binary) sloji, dvojiški zapis | 1 čas prenosa | tabela slojev, od 0 do 255 dvojiško |
| **pon 4. jan** | 45 | [L3](LESSONS.md#l3-4-jan-buses-and-the-rs-232-frame) vodila | 3 števila v dvojiški zapis | okvir RS-232, 7680 bit/s |
| **sre 6. jan** | 45 | [L4](LESSONS.md#l4-6-jan-ethernet-and-the-switch) Ethernet | napiši tabelo slojev | pravila stikala, 1518 B |
| **pet 8. jan** | 45 | [L5](LESSONS.md#l5-8-jan-ip-addresses-and-easy-masks) IP | 3 števila v dvojiški zapis | naloge z /8, /16, /24, privzeti prehod |
| **sob 9. jan** | 45 | [L6](LESSONS.md#l6-9-jan-subnets-with-any-mask) podomrežja | 1 lahka maska | naloge z /25, /26, /27 |
| **ned 10. jan** | 45 | [L7](LESSONS.md#l7-10-jan-ports-tcp-udp-and-nat) TCP, UDP, NAT | 1 stran Vadnice | tabela TCP in UDP, NAT |
| **pon 11. jan** | 45 | [L8](LESSONS.md#l8-11-jan-db-and-dbm-without-a-calculator) dB | 1 stran Vadnice | ena stran dB brez kalkulatorja |
| **sre 13. jan** | 45 | [L9](LESSONS.md#l9-13-jan-wi-fi) Wi-Fi | 1 stran dB | kanali 1, 6, 11, varnost |
| **čet 14. jan** | 45 | [L10](LESSONS.md#l10-14-jan-mobile-networks-and-5g) mobilna omrežja | 1 stran Vadnice | celice, AMF, SMF, UPF |
| **sob 16. jan** | 90 | [L11](LESSONS.md#l11-16-jan-applications-and-dns) DNS, nato vaja | nič | DNS v 8 korakih. Nato ena stran IP, ena stran dB, 20 min vprašanj |
| **pon 18. jan** | 3 h | [L12](LESSONS.md#l12-18-jan-web-iot-cloud-wired-access) štiri predavanja | najprej počitek | kode HTTP, IaaS / PaaS / SaaS, MQTT |
| **tor 19. jan** | 6 h | ponavljanje in poskusni izpit | glej spodaj | vsaj 50 % na poskusnem izpitu |
| **sre 20. jan** | | **Izpit** | | |

**Preveri v soboto, 16. januarja.** Če ti ena stran Vadnice in ena stran dB še ne gresta brez napak, teh 90 minut porabi zanju. Lekcijo o DNS naredi v ponedeljek namesto P8d.

### Ponedeljek, 18. januar, 3 ure popoldne

Zjutraj je Matematika III. Najprej jej in si vzemi pravi odmor.

| Ura | Kaj |
|---|---|
| 14:00–14:40 | L12 del A, splet: [P9a](<../originals/Komunikacijski sistemi/1 Predavanja/17 P9a - Osnove spleta in spletne aplikacije.pdf>) |
| 14:45–15:25 | L12 del C, oblak: [P10a](<../originals/Komunikacijski sistemi/1 Predavanja/19 P10a - Računalništvo v oblaku.pdf>) |
| 15:35–16:10 | L12 del B, IoT: [P9b](<../originals/Komunikacijski sistemi/1 Predavanja/18 P9b - IoT.pdf>) |
| 16:15–16:40 | L12 del D, žični dostop: [P8d](<../originals/Komunikacijski sistemi/1 Predavanja/16 P8d - Vabljeno predvanje Tomislav Goluža - Ožičene širokopasovne tehnologije.pdf>) str. 10, str. 13, str. 21, str. 26 |
| 16:40–17:00 | »Zdaj ti« iz L12, nato ena stran dB, da ne pozabiš |

### Torek, 19. januar, 6 ur

| Ura | Kaj |
|---|---|
| 09:00–10:30 | [Poskusni izpit](#mock-exam), 90 minut, brez zapiskov, brez kalkulatorja. |
| 10:30–11:00 | Oceni ga s pomočjo rešitev. Vsako napako zapiši v dnevnik napak. |
| 11:00–12:00 | Vadi samo tisto, pri čemer so ti ušle točke. Nato 3 strani Vadnice in 2 strani dB, ki jih še nimaš rešenih. |
| 14:00–15:30 | Vse prosojnice Pomni od P1 do P5, približno 2 minuti za vsako. Poglej naslov, razloži na glas, nato preveri. |
| 15:30–16:30 | Vse prosojnice Pomni od P6a do P10a, približno 1 minuta za vsako. |
| 16:30–17:00 | Vprašanja iz teorije, ki ti prej niso šla. Še zadnji list na papirju: tabela slojev, tabela mask, črta dB, vrata. |

Ob 17:00 nehaj in se naspi. Zjutraj te štiri stvari enkrat napiši na pamet.

**Na izpitu:** najprej na rob papirja napiši vrsto od 128 do 1, tabelo mask in črto dB. Začni z nalogami iz IP in dB, nato odgovori na vprašanja, ki jih znaš, potem na ostala. Piši enote. Ničesar ne pusti praznega: en pravilen stavek je lahko vreden točko.

## Če greš na izpit 29. januarja

**Če se da, pojdi 20. januarja.** 29. januar je dva dni po Osnovah elektrotehnike II (27. januar, edini zimski rok) in štiri dni pred Digitalnimi strukturami (2. februar). Vsako uro, ki jo takrat nameniš KS, vzameš DS.

**Kdaj je prestavitev smiselna:** če ti v nedeljo, 17. januarja, naloge iz IP in dB še vedno ne gredo ali če zboliš. Najprej preveri, do kdaj se lahko odjaviš. Tega roka v gradivu ni, zato v STUDIS poglej zdaj in ne šele 19. januarja.

| Dan | Kaj narediti za KS |
|---|---|
| pon 18. jan, popoldne | Naredi L12 po načrtu, prejšnja predavanja imaš še v svežem spominu. |
| tor 19. jan | 3 ure: poskusni izpit in popravljanje. Druge 3 ure nameni OE II. |
| 20.–26. jan | Na prvem mestu je OE II. Za KS samo 15 minut na dan: ena stran Vadnice ali ena stran dB in pet vprašanj iz teorije. |
| sre 27. jan | Izpit iz OE II ob 10:00. Počitek. Zvečer 1 ura: preberi dnevnik napak. |
| čet 28. jan | Celoten program od torka, 19. januarja, od 09:00 do 17:00. Še enkrat reši poskusni izpit. |
| pet 29. jan | Izpit. Popoldne se vrni k DS. |

V tem primeru DS izgubi 28. in 29. januar, zato se mora premakniti tudi [dnevni načrt](../STUDY.md): te teme iz DS prestavi na čas od 30. januarja do 1. februarja ali pa pojdi na drugi rok za DS, 9. februarja.

**Če greš 20. januarja in izpita ne narediš:** vprašaj, ali smeš tudi na rok 29. januarja. Pravila v gradivu ni. Naslednja roka sta 15. junij in 2. september ([koledar izpitov](../IzpitniRokiStudenta.ics), prenesen 1. januarja 2027).

## Poskusni izpit

> **Ta oblika je samo moje ugibanje.** V gradivu ni nobenega starega izpita in nobenega opisa oblike. Naloge so sestavljene po zbirkah nalog, vajah in prosojnicah Pomni. Pravi izpit ima lahko drugačne vrste nalog, drugačno točkovanje in drugačno dolžino.

Čas: 90 minut. Brez zapiskov, brez kalkulatorja. 100 točk, za pozitivno jih potrebuješ 50. Naloge so zapisane tako, kot bi bile lahko na pravem izpitu.

**1. Naslavljanje IP (18 točk).** Za vsak naslov določite Network ID, Host ID, broadcast naslov in število uporabnih naslovov.
   a) 21.72.23.105/27 (8 točk)
   b) 172.16.45.200/20 (10 točk)

**2. Podomrežja (12 točk).** Omrežje 192.168.20.0/24 razdelite na 4 enako velika podomrežja.
   a) Kolikšna je nova dolžina maske in kako jo zapišemo desetiško? (4)
   b) Zapišite Network ID, broadcast ter prvi in zadnji uporabni naslov tretjega podomrežja. (4)
   c) Ali lahko napravi 192.168.20.70 in 192.168.20.130 komunicirata z lokalno dostavo? Utemeljite. (4)

**3. dB in dBm (15 točk, po 5).**
   a) Pretvorite −40 dBm v vate, z ustrezno enoto.
   b) Signal moči −93 dBm se je povečal za 31 dB. Koliko vatov je to?
   c) Prvi signal znaša −88 dBm, drugi −45 dBm. Kolikokrat je višji signal večji od nižjega?

**4. Vodilo RS-232 (12 točk).** Nastavitev je 9600 bit/s, 8E1.
   a) Narišite okvir za črko K (ASCII 75) in označite vse bite. (6)
   b) Koliko znakov na sekundo lahko prenesemo in kolikšna je koristna hitrost? (3)
   c) Koliko časa se prenaša datoteka velikosti 100 kB? (3)

**5. Digitalizacija (10 točk).** Zvočni signal vsebuje frekvence do 15 kHz. Vsak vzorec zapišemo z 10 biti.
   a) Kolikšna je najnižja vzorčevalna frekvenca in kolikšen je čas med vzorci? (4)
   b) Koliko je možnih nivojev in kolikšna je bitna hitrost? (4)
   c) Kaj je kvantizacijski šum? (2)

**6. Pot paketa (10 točk).** Računalnik 192.168.1.20/24 s privzetim prehodom 192.168.1.1 prvič odpre stran http://www.primer.si (strežnik 93.184.216.34). Javni naslov domačega usmerjevalnika je 84.20.10.5.
   a) Opišite, kako računalnik izve naslov IP strežnika. (4)
   b) Čigav naslov MAC je ponorni naslov v okviru, ki ga odda računalnik? Zakaj? (2)
   c) Zapišite izvorni in ponorni naslov IP zahteve pred in za NAT. (4)

**7. Radijski kanal (8 točk).** Kanal ima pasovno širino 40 MHz in razmerje S/N = 7.
   a) Kolikšna je največja kapaciteta? (4)
   b) Razdaljo do oddajnika podvojimo. Za koliko dB se spremeni moč sprejetega signala? Ali se kapaciteta zmanjša na četrtino? (4)

**8. Teorija (15 točk, po 3).** Odgovorite z enim do tremi stavki.
   a) V čem se razlikujeta TCP in UDP? Za vsakega navedite primer uporabe.
   b) Kaj naredi Ethernet stikalo z okvirom, katerega ponornega naslova MAC ne pozna?
   c) Kaj je razlika med OFDM in OFDMA?
   d) Kaj pomenijo IaaS, PaaS in SaaS?
   e) Primerjajte izvajanje kode na strani strežnika (server-side) in v brskalniku (client-side).

<details>
<summary><b>Celotne rešitve</b></summary>

**1.**

a) /27 razreže četrto število, blok je 32: 0, 32, 64, **96**, 128. 105 je v bloku od 96 do 127.

- Network ID 21.72.23.**96**
- Host ID 0.0.0.**9** (105 − 96)
- Broadcast 21.72.23.**127**
- Uporabnih naslovov: 32 − 2 = **30**

Dvojiško: 105 = 01101001, meja je za tretjim bitom: 011|01001.

b) /20 razreže tretje število. 20 − 16 = 4 biti, maska 11110000 = 240, blok 256 − 240 = 16: 0, 16, **32**, 48. 45 je v bloku od 32 do 47.

- Network ID 172.16.**32.0**
- Host ID 0.0.**13.200** (45 − 32 = 13, četrto število pa ostane celo)
- Broadcast 172.16.**47.255**
- Uporabnih naslovov: 2^12 − 2 = 4096 − 2 = **4094**

*Točke:* 2 za vsak odgovor pri a), 2.5 za vsakega pri b).

**2.**

a) Za 4 podomrežja potrebuješ 2 dodatna bita (2^2 = 4), torej 24 + 2 = **/26**, kar je **255.255.255.192**.

b) Podomrežja se začnejo pri 0, 64, 128 in 192. Tretje: Network ID **192.168.20.128**, broadcast **192.168.20.191**, prvi uporabni naslov **.129**, zadnji uporabni naslov **.190**.

c) **Ne.** 70 je v bloku od 64 do 127, 130 pa v bloku od 128 do 191. Network ID sta različna, zato mora paket skozi usmerjevalnik (**oddaljena dostava**).

**3.**

a) −40 dBm = −30 − 10: 1 µW / 10 = **100 nW** (ali 0.1 µW).

b) −93 + 31 = −62 dBm. Navzgor: −80 + 18, torej 10 pW · 64 = **640 pW**. Navzdol: −50 − 12, torej 10 nW / 16 = 625 pW. Oboje je v redu (točno: 631 pW).

c) −45 − (−88) = 43 dB = 40 + 3: 10 000 · 2 = **20 000-krat**.

**4.**

a) 75 = 64 + 8 + 2 + 1 = 01001011. Najprej najmanj pomemben bit: 1 1 0 1 0 0 1 0. Enice so štiri, to je sodo število, zato je paritetni bit 0.

| start | b0 | b1 | b2 | b3 | b4 | b5 | b6 | b7 | pariteta | stop |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 1 |

Na vodniku je 0 pozitivna napetost, 1 pa negativna.

b) 11 bitov za en znak. 9600 / 11 = **872.7 znaka na sekundo** (872 celih). Koristno: 9600 · 8 / 11 = **6982 bit/s**.

c) 100 · 1024 = 102 400 znakov. 102 400 · 11 / 9600 = **117.3 s**.

**5.**

a) Vsaj 2 · 15 = **30 kHz**. Čas: 1 / 30 000 s = **33.3 µs**.

b) 2^10 = **1024** nivojev. 30 000 · 10 = **300 kbit/s**.

c) Napaka, ki nastane, ker vsak vzorec zaokrožimo na najbližji nivo. Pozneje je ne moremo več odstraniti.

**6.**

a) Z DNS. Vpraša lokalni strežnik DNS. Ta vpraša korenski strežnik (kdo skrbi za .si), nato strežnik za .si (kdo skrbi za primer.si), nato pooblaščeni strežnik, ki vrne naslov IP. Lokalni strežnik si odgovor shrani in ga pošlje računalniku.

b) Naslov MAC **privzetega prehoda** (192.168.1.1), ker strežnik ni v istem omrežju. Računalnik ga izve s protokolom ARP.

c) Pred NAT: izvor **192.168.1.20**, ponor **93.184.216.34**. Za NAT: izvor **84.20.10.5**, ponor **93.184.216.34** (nespremenjen).

**7.**

a) C = 40 · log2(1 + 7) = 40 · 3 = **120 Mbit/s**.

b) Dvakratna razdalja pomeni četrtino moči: **−6 dB**. Kapaciteta se **ne** zmanjša na četrtino, ker je S/N znotraj logaritma. S/N je zdaj 7 / 4 = 1.75 in C = 40 · log2(2.75) = 58 Mbit/s, približno polovica. (Brez kalkulatorja: log2(2.75) je med 1 in 2, zato je C med 40 in 80 Mbit/s.)

**8.**

a) TCP vzpostavi povezavo, potrjuje prejete podatke, izgubljene pošlje znova in ohrani vrstni red: splet, datoteke. UDP pošilja brez vsega tega, zato je preprost in ima majhno zakasnitev: klici, video v živo.

b) Okvir pošlje na vse druge aktivne porte. Ko pride odgovor, se nauči, kje je ta naslov.

c) Pri OFDM en uporabnik naenkrat dobi vse podnosilce kanala. Pri OFDMA so podnosilci hkrati razdeljeni med različne uporabnike, zato je to način **sodostopa**.

d) IaaS: najameš navidezno strojno opremo, za sistem in aplikacije pa skrbiš ti. PaaS: najameš pripravljeno platformo, skrbiš pa za aplikacijo in podatke. SaaS: samo uporabljaš gotov program.

e) Na strani strežnika (server-side): koda teče na strežniku (PHP), uporabnik je ne vidi, vsaka sprememba pa potrebuje zahtevo strežniku. Na strani odjemalca (client-side): koda teče v brskalniku (JavaScript) in se odzove takoj, vendar jo lahko vidi vsak.

</details>

**Kaj pomeni tvoj rezultat**

| Točke | Kaj narediti |
|---|---|
| manj kot 40 | Samo naloge 1, 2, 3 in teme z oznako »Nujno«. Na ostalo danes pozabi. |
| od 40 do 60 | Ponovi snov dveh nalog, pri katerih ti je ušlo največ točk. |
| več kot 60 | Preglej vse prosojnice Pomni, nato vprašanja iz teorije. |

## Vprašanja iz teorije

84 kratkih vprašanj. Pokrij odgovor, svojega povej na glas, nato preveri. Označi vprašanja, ki ti ne gredo, in jih ponovi naslednji dan. Izrazi v krepkem tisku so tisti, ki jih uporabi v odgovoru na izpitu.

<details>
<summary><b>P1: signali in kanali (1–9)</b></summary>

1. **Kakšna je razlika med analognim in digitalnim signalom?** Analogni signal ima lahko kadar koli katero koli vrednost (je **zvezen**). Digitalni ima samo nekaj dovoljenih vrednosti (je **diskreten**).
2. **Katera dva koraka ima A/D pretvorba?** **Vzorčenje** (merjenje v enakih časovnih razmikih) in **kvantizacija** (zaokroževanje na enega od 2^n nivojev).
3. **Kaj pravi Nyquist-Shannonov teorem?** Vzorčevalna frekvenca mora biti vsaj dvakrat tolikšna kot najvišja frekvenca v signalu: f_vz ≥ 2 · f_max.
4. **Kaj je aliasing in kako ga preprečimo?** Pri prepočasnem vzorčenju so visoke frekvence videti kot nizke (**prekrivanje**). Filter pred vzorčenjem odstrani previsoke frekvence.
5. **V čem se razlikujeta izvorni in kanalski kodirnik?** Izvorni kodirnik odstrani, česar ne potrebujemo (**irelevanca**). Kanalski kodirnik doda **redundanco**, da lahko napake odkrijemo in popravimo.
6. **Kaj naredi signalni generator?** Bite pretvori v fizični signal, tako da izbira simbole iz **knjižnice simbolov**.
7. **Po čem se razlikujejo ASK, FSK, PSK in QAM?** Po tem, kaj se spreminja: amplituda, frekvenca, faza ali amplituda in faza skupaj.
8. **Od česa je odvisna največja kapaciteta kanala?** Od pasovne širine B in razmerja S/N: C = B · log2(1 + S/N).
9. **Kaj je naloga L1 in kaj L2?** L1 prenaša bite po mediju. L2 jih ureja: naslavljanje, sodostop do kanala, odkrivanje napak.

</details>

<details>
<summary><b>P2: omrežja (10–15)</b></summary>

10. **Kaj sta dostopovni del in jedro omrežja?** Dostopovni del povezuje uporabnike in je zelo razvejan. Jedro povezuje dostopovne dele ter skrbi za nadzor in storitve.
11. **Kaj je PDU in iz česa je?** **Protokolna podatkovna enota**: sestavljata jo **glava** s kontrolnimi informacijami in **telo** z uporabniškimi podatki.
12. **Kakšna je razlika med paketnim in tokokrogovnim posredovanjem?** Pri paketnem vsak paket nosi svoje kontrolne podatke, viri pa so deljeni. Pri tokokrogovnem najprej vzpostavimo povezavo, viri pa so rezervirani.
13. **Naštejte dve prednosti in dve slabosti paketnega posredovanja.** Dobro: povezave si delimo (**statistično multipleksiranje**), način se prilagaja izbruhom prometa. Slabo: zakasnitve ni mogoče napovedati, paketi se lahko izgubijo.
14. **Zakaj uporabljamo plastovite modele?** Da delo razdelimo na ravni in da deli različnih proizvajalcev delujejo skupaj (**interoperabilnost**).
15. **Naštejte sloje modela TCP/IP.** Fizični, podatkovni, omrežni, transportni, aplikacijski (od L1 do L5).

</details>

<details>
<summary><b>P3a: vodila (16–22)</b></summary>

16. **V čem se vodilo razlikuje od omrežja?** Na vodilu vse naprave dobijo isti signal po eni skupni poti. V omrežju ima vsaka naprava svojo pot, povezave pa se vzpostavljajo po potrebi.
17. **Kaj je sinhrono vodilo?** Vodilo z ločenim signalom ure, ki pove, kdaj je treba brati bite. Primeri: I2C, SPI, DDR.
18. **Kako sprejemnik na asinhronem vodilu ve, kdaj brati?** Začetek označi začetni bit, obe strani pa imata vnaprej nastavljeno isto hitrost.
19. **Zakaj so zaporedna vodila danes pogosta?** Manj vodnikov, manj težav s časovno usklajenostjo med njimi in manj **presluha**.
20. **Kako I2C izbere napravo in kako SPI?** I2C pošlje 7-bitni naslov po podatkovnem vodniku. SPI ima za vsako napravo svoj vodnik SS/CS.
21. **Kaj pomeni 8N1?** 8 podatkovnih bitov, brez paritete, 1 stop bit. Skupaj z začetnim bitom je to 10 bitov za en znak.
22. **Čemu služi paritetni bit?** Odkrije en napačen bit v znaku. Popraviti ga ne more.

</details>

<details>
<summary><b>P3b: Ethernet (23–30)</b></summary>

23. **Koliko bitov ima naslov MAC in kaj je OUI?** 48 bitov. OUI so prvi 3 bajti, ki povedo, kdo je izdelal kartico.
24. **Kako stikalo gradi tabelo MAC?** Pri vsakem okvirju prebere **izvorni** naslov in si zapiše port, s katerega je prišel. Zapisi se izbrišejo po 300 s.
25. **Kaj naredi stikalo z broadcast okvirom?** Pošlje ga na vse aktivne izhodne porte, razen na tistega, s katerega je prišel.
26. **Kolikšna je največja velikost okvira in koliko je koristne vsebine?** 1518 bajtov, od tega največ 1500 podatkov. Glava in rep imata skupaj 18 bajtov.
27. **Čemu služi FCS?** V njem je vrednost CRC, s katero sprejemnik odkrije napake v okvirju.
28. **Kaj je broadcast domena in kaj jo omeji?** Vse naprave, ki dobijo okvir broadcast. Omeji jo usmerjevalnik ali VLAN, navadno stikalo pa ne.
29. **Kaj omogoča VLAN?** Več ločenih navideznih omrežij LAN na isti fizični opremi.
30. **Na katerih slojih delujejo obnavljalnik, stikalo in usmerjevalnik?** L1, L2, L3.

</details>

<details>
<summary><b>P4: IP (31–41)</b></summary>

31. **Iz česa je sestavljen naslov IP?** Iz omrežnega dela (**NetID**) in dela za napravo (**HostID**). Maska pove, kje je meja.
32. **Katera dva naslova v podomrežju sta rezervirana?** Prvi (v delu za napravo so same ničle, **omrežni naslov**) in zadnji (same enice, **broadcast**).
33. **Kateri so zasebni naslovni prostori?** 10.0.0.0/8, 172.16.0.0/12 in 192.168.0.0/16.
34. **Kaj pomeni, da je IP best-effort in nepovezaven?** Pošilja brez vzpostavitve povezave in dostave ne zagotavlja. Popravljanje napak prepusti višjim slojem, na primer TCP.
35. **Kdaj je dostava lokalna in kdaj oddaljena?** Lokalna: obe napravi sta v istem omrežju, zato gre okvir neposredno. Oddaljena: paket gre na privzeti prehod.
36. **Kaj dela ARP?** V lokalnem omrežju poišče naslov MAC, ki pripada naslovu IP.
37. **Kateri so štirje koraki DHCP?** Discover, offer, request, ACK.
38. **Kateri parametri so potrebni za IP povezavo?** Naslov IP, maska in privzeti prehod. Za imena potrebuješ še strežnik DNS.
39. **Kaj dela NAT?** Zasebne izvorne naslove zamenja z enim javnim in vodi tabelo, da odgovori pridejo nazaj do prave naprave.
40. **Čemu služi ICMP?** Za sporočila o napakah in za preverjanje omrežja, na primer z ukazom ping.
41. **Naštejte tri razlike IPv6.** 128-bitni naslovi, ni naslova broadcast, preprostejša glava stalne dolžine (40 bajtov). ARP nadomesti Neighbor Discovery.

</details>

<details>
<summary><b>P5: transport (42–47)</b></summary>

42. **Kje teče transportni sloj?** Samo v končnih napravah (**end-to-end**), v usmerjevalnikih ne.
43. **Kaj so vrata?** 16-bitno število (od 0 do 65 535), ki pove, kateri program dobi podatke.
44. **Kaj je vtičnica in kaj transportni naslov?** Vtičnica je naslov IP, vrata in protokol. Transportni naslov združi dve vtičnici in označuje en tok podatkov.
45. **Kako TCP zagotovi zanesljivost?** Z zaporednimi številkami, s potrditvami in s ponovnim pošiljanjem izgubljenih ali poškodovanih segmentov.
46. **Kaj je razlika med kontrolo toka in preprečevanjem zasičenja?** Kontrola toka varuje sprejemnik. Preprečevanje zasičenja varuje omrežje.
47. **Kdaj izberemo UDP?** Ko je majhna zakasnitev pomembnejša od vsakega posameznega paketa: govor, video v živo, kratka vprašanja, kot je DNS.

</details>

<details>
<summary><b>P6a: radio (48–53)</b></summary>

48. **Kaj je dBm?** Moč v primerjavi z 1 mW, zapisana v logaritemskem merilu. 0 dBm = 1 mW.
49. **Kaj pomenita +3 dB in −10 dB?** Dvakratno moč in desetino moči.
50. **Kaj je dobitek antene?** Pove, koliko antena usmeri moč v eno smer v primerjavi z referenčno (**dBi**: v primerjavi z izotropno anteno).
51. **Kaj vpliva na moč sprejetega signala po Friisu?** Oddajna moč, dobitka obeh anten, nosilna frekvenca in razdalja.
52. **Kaj se zgodi, če nosilno frekvenco podvojimo?** Sprejeta moč pade na četrtino (−6 dB).
53. **Zakaj imajo višje frekvence kljub temu večje kapacitete?** Ker je tam na voljo več pasovne širine, kapaciteta pa raste premo sorazmerno z B.

</details>

<details>
<summary><b>P6b: Wi-Fi (54–59)</b></summary>

54. **Kaj dela dostopovna točka?** Brezžične naprave poveže z žičnim omrežjem.
55. **Zakaj na 2,4 GHz priporočamo kanale 1, 6 in 11?** Središča kanalov so 5 MHz narazen, kanali pa so široki 20 MHz, zato se sosednji prekrivajo. Ti trije se ne.
56. **Kaj je SSID?** Ime brezžičnega omrežja. Dostopovne točke z istim SSID se razlikujejo po naslovu MAC.
57. **Zakaj filtriranje MAC in skrivanje SSID nista dobra zaščita?** Oboje se da prebrati iz radijskega prometa, naslov MAC pa se da tudi ponarediti.
58. **Kakšna je razlika med PSK in 802.1x?** PSK je eno skupno geslo (doma). Pri 802.1x ima vsak uporabnik svojo prijavo prek strežnika RADIUS.
59. **Kaj je novega v WPA3?** SAE, ki oteži ugibanje gesel s slovarjem, in daljši ključi za podjetja.

</details>

<details>
<summary><b>P7: mobilna omrežja (60–65)</b></summary>

60. **Kaj je celičnost in zakaj jo uporabljamo?** Območje razdelimo na celice, iste frekvence pa ponovno uporabimo v dovolj oddaljenih celicah. Tako z omejenim spektrom oskrbimo več uporabnikov.
61. **Zakaj v mestih gradimo manjše celice?** Več celic na isti površini pomeni večjo skupno kapaciteto.
62. **Kaj dela UPF?** Prenaša uporabniške podatke med radijskim delom in podatkovnim omrežjem. Je edina funkcija jedra, ki to počne.
63. **Kaj delata AMF in SMF?** AMF: dostop, prijava in mobilnost. SMF: podatkovne seje, naslovi IP, krmiljenje UPF.
64. **Kakšna je razlika med NSA in SA?** NSA je radijski del 5G z jedrom 4G. SA je radijski del 5G z jedrom 5G.
65. **Kaj je virtualizacija omrežnih funkcij (NFV)?** Omrežne funkcije so programi na običajnih strežnikih in ne več posebne naprave.

</details>

<details>
<summary><b>P8a, P8b: aplikacije in DNS (66–72)</b></summary>

66. **Kako deluje načelo odjemalec-strežnik?** Odjemalec pošlje zahtevo, strežnik jo obdela in vrne odgovor.
67. **Čemu služita SMTP in IMAP?** SMTP pošilja pošto in jo prenaša med strežniki. IMAP omogoča branje pošte z več naprav.
68. **Kaj je SSH?** Šifrirana povezava do ukazne vrstice drugega računalnika, vrata 22.
69. **Čemu služi DNS?** Domenska imena pretvarja v naslove IP in obratno.
70. **Katere vrste strežnikov DNS poznamo?** Lokalni (resolver), **korenski**, TLD in **pooblaščeni**.
71. **Zakaj je DNS porazdeljen?** Ni ene same točke, ki bi ob odpovedi ustavila vse, odgovori so hitrejši, upravljanje je lažje.
72. **Kaj je DNS spoofing in kaj pomaga?** Lažni odgovori na vprašanja DNS. DNSSEC dokaže, da je odgovor pristen. DoH in DoT vprašanje šifrirata.

</details>

<details>
<summary><b>P9a, P9b: splet in IoT (73–79)</b></summary>

73. **Iz česa je sestavljen URL?** Protokol, domensko ime, vrata, pot in ime vira ter parametri za vprašajem.
74. **Kakšna je razlika med GET in POST?** GET zahteva vir, njegovi parametri so v URL in nima telesa. POST pošlje podatke v telesu.
75. **Kaj pomenijo kode 2xx, 3xx, 4xx in 5xx?** Uspeh, preusmeritev, napaka odjemalca, napaka strežnika.
76. **Kaj pomeni, da je HTTP stateless?** Ne pomni prejšnjih zahtev. Za stanje mora poskrbeti razvijalec.
77. **Kaj je HTTPS?** HTTP prek TLS, vrata 443. TLS je med HTTP in TCP in skrbi, da vsebina ostane tajna.
78. **Zakaj IoT potrebuje posebne protokole?** Veliko naprav, majhna sporočila, malo energije in šibka strojna oprema.
79. **Kako deluje MQTT?** Naprava objavi sporočilo na **temo**, **broker** pa ga posreduje vsem, ki so nanjo naročeni.

</details>

<details>
<summary><b>P10a, P8d: oblak in žični dostop (80–84)</b></summary>

80. **Kakšna je razlika med virtualnim strežnikom in kontejnerjem?** Virtualni strežnik ima svoj operacijski sistem. Kontejner si ga deli z gostiteljem in vsebuje eno aplikacijo.
81. **Katere namestitvene modele oblaka poznamo?** Zasebni, javni, hibridni (in skupnostni).
82. **Kaj je CDN in zakaj ga uporabljamo?** Omrežje strežnikov, ki hrani vsebino blizu uporabnikov. Strani se naložijo hitreje, glavni strežnik je manj obremenjen, zaščiti pa tudi pred napadi DDoS.
83. **Zakaj je VDSL počasnejši na daljši razdalji?** Baker signal z razdaljo bolj slabi, sosednji vodi v istem kablu pa dodajo **presluh**.
84. **Kako deluje GPON?** Eno vlakno gre od OLT do pasivnega delilnika in naprej do največ 64 uporabnikov. Navzdol vsi dobijo ves promet, ki je šifriran, navzgor pa oddajajo izmenično (TDMA).

</details>

## Napake v gradivu

Majhne napake, ki lahko začetnika zmedejo.

| Kje | Kaj piše | Kaj je prav |
|---|---|---|
| [Vadnica](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>), na dnu vsake strani | 2^14 = 16386 | 16 384 |
| P5 str. 6 | vrata od 0 do 65355 | od 0 do **65 535** |
| P4 str. 11 | »32-bitno« število v enem kosu, ki ima samo 31 števk | prav je v vrstici pod njim, kjer je zapisano v štirih skupinah |
| P1 str. 29 | »8000 kHz« | 8000 Hz (8 kHz) |
| P6a str. 10 | »−10 dB pomeni moč 0,1 mW« | −10 **dBm** |
| P3a str. 11 in str. 25 | USB je enkrat asinhrono vodilo, drugič »sinhrona« | prosojnici si nasprotujeta, tudi v učbeniku (str. 72) piše »sinhrono«. USB nima vodnika za uro, zato je po definiciji s prosojnice Pomni (str. 11) asinhrono vodilo. Če moraš to vedeti zagotovo, vprašaj |
| P3a str. 9 (in učbenik str. 66) | XON je ASCII 13 | XON je v tabeli ASCII **17** (13 je Enter). XOFF = 19 je prav |
| P3b str. 12 | bit »1« pomeni broadcast | 1 pomeni skupino: multicast ali broadcast |
| P9a str. 22 (Pomni) | HTML je vrsta jezika XML (»podzvrst jezika XML«) | podobna sta si (oznake in atributi), vendar ima HTML svoja pravila. XML je samo XHTML. To je splošno znanje in ni s prosojnic. Na izpitu verjetno pričakujejo različico s prosojnice |
| P9b str. 29 | LoRaWAN: 70 s na napravo na dan pri 100 napravah | ni nujno narobe, vendar prosojnica ne pokaže računa. 1 % dneva je 864 s. Če to razdeliš med 100 naprav, dobiš 8.64 s, pri 8 kanalih pa 69 s. Po mojem ugibanju so mislili to. Na izpitu navedi število s prosojnice |
| P9b str. 41 | mMTC: v besedilu do 200 000 naprav na km², na sliki 1 milijon | zahteva za 5G je **1 milijon** na km² (ITU, ni s prosojnic) |
| P9b str. 40 in Vaja 11 | ThingSpeak enkrat na 15 s, drugič na 30 s | v odgovoru navedi vir |
