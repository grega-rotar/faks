# Komunikacijski sistemi iz nič: 12 lekcij

Za nekoga, ki še nič ne ve. Ena lekcija za vsak termin v [načrtu](PLAN.md). Izrazi, ki jih potrebuješ na izpitu, so **krepko**: nauči se teh besed, ker jih napišeš na izpitno polo.

| Lekcija | Datum | Tema | Predavanje |
|---|---|---|---|
| [L1](#l1-2-jan-from-a-voice-to-bits) | sob 2. jan | Signali, biti, bajti, hitrosti, vzorčenje, kapaciteta | P1 |
| [L2](#l2-3-jan-networks-layers-and-binary) | ned 3. jan | Omrežja, paketi, sloji, dvojiški zapis | P2 |
| [L3](#l3-4-jan-buses-and-the-rs-232-frame) | pon 4. jan | Vodila, okvir in hitrost RS-232 | P3a |
| [L4](#l4-6-jan-ethernet-and-the-switch) | sre 6. jan | Ethernet, MAC, stikalo, okvir | P3b |
| [L5](#l5-8-jan-ip-addresses-and-easy-masks) | pet 8. jan | Naslov IP, maske /8 /16 /24, privzeti prehod, DHCP, ARP | P4 |
| [L6](#l6-9-jan-subnets-with-any-mask) | sob 9. jan | Podomrežja s poljubno masko, delitev omrežja | P4, Vaja 5 |
| [L7](#l7-10-jan-ports-tcp-udp-and-nat) | ned 10. jan | Vrata, TCP, UDP, NAT | P5, P4 |
| [L8](#l8-11-jan-db-and-dbm-without-a-calculator) | pon 11. jan | dB, dBm, Friis | P6a, Vaja 8 |
| [L9](#l9-13-jan-wi-fi) | sre 13. jan | Kanali Wi-Fi, varnost, OFDMA | P6b |
| [L10](#l10-14-jan-mobile-networks-and-5g) | čet 14. jan | Celice, jedro 5G, frekvenca in kapaciteta | P7 |
| [L11](#l11-16-jan-applications-and-dns) | sob 16. jan | Odjemalec in strežnik, protokoli, DNS | P8a, P8b |
| [L12](#l12-18-jan-web-iot-cloud-wired-access) | pon 18. jan | Splet, IoT, oblak, žični dostop | P9a, P9b, P10a, P8d |

**Kako brati številke strani.** `P1 str. 20` pomeni stran 20 v datoteki PDF, ne majhne številke, ki je natisnjena na prosojnici. Nista enaki.

**Kako predelati lekcijo.** Enkrat preberi »Zamisel«. Med branjem prepisuj »Rešimo skupaj« na papir. Zapri stran in reši še enkrat na pamet. Potem reši »Zdaj ti«. Če imaš samo 45 minut, so naloge pomembnejše od branja.

V računih pišem decimalno piko (1.5). Na izpitu piši vejico (1,5).

---

## L1 (2. januar): od glasu do bitov

**V enem stavku:** komunikacijski sistem vzame nekaj (tvoj glas, fotografijo), to spremeni v enice in ničle ter jih pošlje po žici, steklu ali zraku, da lahko druga stran vse sestavi nazaj.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **izvor, ponor** | source, sink | kjer se informacija začne, kjer se konča |
| **komunikacijski kanal** | channel | vse, kar je med njima in prenaša signal |
| **prenosna pot** | transmission path | fizična stvar: žica, optično vlakno, zrak |
| **vzorčenje** | sampling | merjenje signala v enakih časovnih korakih |
| **kvantizacija** | quantisation | zaokrožanje vsake izmerjene vrednosti na eno od nekaj dovoljenih ravni |
| **bit, oktet (bajt)** | bit, byte | ena števka, 0 ali 1; skupina 8 bitov |
| **bitna hitrost** | bit rate | koliko bitov gre mimo vsako sekundo, v bit/s |
| **simbol** | symbol | en košček signala, ki nosi enega ali več bitov |
| **pasovna širina** | bandwidth | kako širok pas frekvenc smeš uporabiti, v Hz |
| **šum** | noise | naključni signal, ki ga nočeš |

### Zamisel

```mermaid
flowchart LR
    A["Izvor<br/>glas"] --> B["Izvorni pretvornik<br/>mikrofon, A/D"]
    B --> C["Izvorni kodirnik<br/>odstrani nepotrebno"]
    C --> D["Kanalski kodirnik<br/>doda zaščitne bite"]
    D --> E["Signalni generator, modulator<br/>iz bitov v signal"]
    E --> F["Prenosna pot<br/>žica, vlakno, zrak"]
    F --> G["isti bloki<br/>v obratnem vrstnem redu"]
    G --> H["Ponor"]
```

Dva bloka imata podobno ime, a delata ravno nasprotno. **Izvorni kodirnik** odstrani bite, ki jih nihče ne potrebuje (MP3, ZIP). **Kanalski kodirnik** doda odvečne bite (**redundanca**), da lahko napake najdemo in popravimo. Naprej **signalni generator** spremeni bite v koščke signala, **modulator** pa ta signal prestavi na frekvenco, na kateri želiš oddajati.

**Pot od glasu do bitov** se imenuje pretvorba A/D in ima dva koraka:

1. **Vzorčenje.** Signal izmeri velikokrat na sekundo. Pravilo (Nyquist-Shannon) pravi: vzorči vsaj dvakrat hitreje, kot je najvišja frekvenca v signalu.

```math
f_{vz} \ge 2 \cdot f_{max} \qquad T_{vz} = \frac{1}{f_{vz}}
```

   $f_{max}$ je najvišja frekvenca v signalu, $f_{vz}$ je število vzorcev na sekundo (oboje v Hz, kar pomeni »na sekundo«), $T_{vz}$ je čas med dvema vzorcema (v sekundah). Če vzorčiš prepočasi, se visoke frekvence pretvarjajo, da so nizke. To je **prekrivanje (aliasing)** in zaradi njega je pred vzorčenjem filter.

2. **Kvantizacija.** Vsak vzorec zaokroži na najbližjo dovoljeno raven. Z $n$ biti imaš $2^n$ ravni. Napaka zaokroževanja je **kvantizacijski šum**. Odpraviti ga ne moreš nikoli več.

**Velikosti in hitrosti.** Ta majhna tabela prepreči polovico napak pri tem predmetu:

| | Črka | Kaj pomeni predpona | Primer |
|---|---|---|---|
| Velikost datoteke | **B** = bajt = 8 bitov | 1 kB = 1024 B, 1 MB = 1024 kB | fotografija s 3 MB |
| Hitrost | **b** = bit | 1 kbit/s = 1000 bit/s, 1 Mbit/s = 1 000 000 bit/s | povezava s 24 Mbit/s |

Tak je dogovor pri predmetu (Vaja 8 avditorna str. 4): 1024 za datoteke, 1000 za hitrosti. Tudi pri frekvencah velja 1000: 1 kHz = 1000 Hz, 1 MHz = 1 000 000 Hz, 1 GHz = 1 000 000 000 Hz.

**Čas pošiljanja datoteke:**

```math
t = \frac{\text{velikost v bitih}}{\text{hitrost v bit/s}}
```

Obstaja še druga zakasnitev: signal potrebuje čas za pot. To je razdalja, deljena s hitrostjo širjenja. V optičnem vlaknu je ta hitrost okoli 200 000 km/s (splošno znanje, ni na prosojnicah), zato 1000 km traja 5 ms. Prva zakasnitev je odvisna od velikosti datoteke, druga samo od razdalje.

**Kako hiter je lahko kanal?** Shannon-Hartley da absolutno mejo:

```math
C = B \cdot \log_2\left(1 + \frac{S}{N}\right)
```

- $C$ je **kapaciteta kanala** v bit/s.
- $B$ je pasovna širina v Hz.
- $S$ in $N$ sta moči signala in šuma v vatih. Njuno razmerje nima enote.
- $\log_2(x)$ sprašuje: »2 na katero potenco da $x$?« Torej je $\log_2 8 = 3$, ker je $2^3 = 8$.

### Rešimo skupaj: čisto lahek primer

Kako dolgo se pri 24 Mbit/s prenaša fotografija s 3 MB?

1. Velikost v bajtih: $3 \cdot 1024 \cdot 1024 = 3\,145\,728$ B. Ker je 1 MB = 1024 kB in 1 kB = 1024 B.
2. Velikost v bitih: $3\,145\,728 \cdot 8 = 25\,165\,824$ bitov. Ker je hitrost v bitih in je 1 bajt = 8 bitov.
3. Hitrost: $24 \cdot 1\,000\,000 = 24\,000\,000$ bit/s.
4. Deli: $25\,165\,824 / 24\,000\,000 = 1.05$ s.

Hitro preverjanje na pamet: 3 MB je približno 24 Mbit, pri 24 Mbit/s je to približno 1 sekunda. To vedno preveri.

### Rešimo skupaj: izpitna raven

**A. Digitalizacija govora** (P1 str. 20 in 21). Telefonski signal vsebuje frekvence do 4 kHz. Vsak vzorec dobi 8 bitov. Poišči frekvenco vzorčenja, čas med vzorcema in bitno hitrost.

1. $f_{vz} = 2 \cdot f_{max} = 2 \cdot 4000 = 8000$ Hz. To je 8000 vzorcev vsako sekundo.
2. $T_{vz} = 1 / 8000 = 0.000125$ s $= 125$ µs. Ena µs je milijoninka sekunde.
3. Število ravni: $2^8 = 256$.
4. Bitna hitrost: vzorci na sekundo krat biti na vzorec, $8000 \cdot 8 = 64\,000$ bit/s $= 64$ kbit/s. Ta številka je tudi na prosojnici.
5. Dodatek: ena minuta je $64\,000 \cdot 60 = 3\,840\,000$ bitov. Deli z 8: $480\,000$ B. Deli s 1024: $468.75$ kB.

**B. Risanje signala BFSK** (naloga na P1 str. 47). BFSK pomeni: 1 pošljemo z eno frekvenco, 0 z drugo. Simbol 1 je 100 kHz, simbol 2 je 120 kHz. Oba trajata 1 ms in imata amplitudo 1 V (val niha med +1 V in −1 V). »1« postane simbol 1, »0« postane simbol 2. Nariši signal za 10011.

1. Pet bitov, en bit na simbol, torej pet simbolov. Vsak traja 1 ms, zato je cela slika dolga 5 ms.
2. Nad časovno os napiši bite:

```text
bit        1         0         0         1         1
f      100 kHz   120 kHz   120 kHz   100 kHz   100 kHz
t   0 -------- 1 -------- 2 -------- 3 -------- 4 -------- 5 ms
os y: napetost od -1 V do +1 V
```

3. Koliko valov gre v en simbol? Frekvenca krat čas: $100\,000 \cdot 0.001 = 100$ valov za 1 in $120\,000 \cdot 0.001 = 120$ valov za 0. 100 valov ne moreš narisati. Nariši jih nekaj, za 0 bolj na gosto, in zraven napiši frekvenco.
4. Amplituda je ves čas 1 V, ker se spreminja samo frekvenca.
5. Spekter (**frekvenčni spekter**, slika, ki pokaže, katere frekvence so v signalu): na osi x je frekvenca v kHz, na osi y amplituda v V. Dva vrhova, pri 100 kHz in pri 120 kHz. (V resnici ima vsak vrh nekaj širine, ker je vsak simbol kratek.)
6. Naloga pravi: enote na obeh oseh so obvezne. To so zastonj točke.
7. Bitna hitrost: 1 bit na 1 ms $= 1000$ bit/s. Hitreje gre, če so simboli krajši (potem potrebujejo več pasovne širine) ali če je različnih simbolov več, tako da vsak nosi več bitov (potem jih v šumu teže ločimo).

### Zdaj ti

1. Datoteka s 700 MB, 20 Mbit/s. Koliko časa? (Ta velikost datoteke je iz Vaje 8 str. 2.)
2. Glasba do 20 kHz. Kolikšna je najnižja frekvenca vzorčenja? CD uporablja 44 100 Hz, 16 bitov na vzorec in 2 kanala, levega in desnega (ni na prosojnicah). Kolikšna bitna hitrost je to?
3. Kanal ima $B = 20$ MHz in $S/N = 15$. Izračunaj $C$. Potem ga izračunaj še (a) z dvakrat večjo pasovno širino in istim $S/N$, (b) s staro pasovno širino in $S/N = 31$.

<details>
<summary>Rešitve</summary>

1. $700 \cdot 1024 \cdot 1024 \cdot 8 = 5\,872\,025\,600$ bitov. Deljeno z $20\,000\,000$ da 293.6 s, skoraj 5 minut.
2. Vsaj $2 \cdot 20 = 40$ kHz. CD: $44\,100 \cdot 16 \cdot 2 = 1\,411\,200$ bit/s, približno 1.4 Mbit/s.
3. $1 + 15 = 16$ in $\log_2 16 = 4$, torej $C = 20 \cdot 4 = 80$ Mbit/s ($B$ v MHz da $C$ v Mbit/s). (a) $40 \cdot 4 = 160$ Mbit/s, dvakrat več. (b) $1 + 31 = 32$, $\log_2 32 = 5$, $C = 100$ Mbit/s. Dvakrat močnejši signal je dal samo 25 % več. To je bistvo formule: pasovna širina pomaga veliko, moč malo.

</details>

### Se zatika?

- **Manjka množenje z 8.** Datoteke so v bajtih, hitrosti v bitih. Če je tvoj rezultat 8-krat premajhen, je razlog tu.
- **Pomešano 1000 in 1024.** 1024 za datoteke, 1000 za hitrosti.
- **V Shannonovi formuli so dB.** dB je drugačen zapis razmerja (lekcija L8). $S/N$ v formuli je navadno razmerje. Če je podano kot 30 dB, ga najprej pretvori v 1000.
- **Bitna in simbolna hitrost nista isto.** Pri 4 različnih simbolih vsak nosi 2 bita, zato je bitna hitrost dvakrat večja od simbolne.

### Kdaj je lekcija končana

Ko na pamet narišeš verigo od izvora do ponora in z enim stavkom poveš, kaj dela vsak blok, ter iz »4 kHz, 8 bitov« brez gledanja dobiš 64 kbit/s.

### Naprej

[P1](<../originals/Komunikacijski sistemi/1 Predavanja/03 P1 - Osnovni pojmi - elementi komunikacijskega sistema.pdf>) str. 11, 18, 20, 21, 25, 35, 37, 39, 40, 43, 51. To so prosojnice, ki jih je profesor označil s **Pomni**. Potem enkrat na papir reši primer s str. 47.

---

## L2 (3. januar): omrežja, sloji in dvojiški zapis

**V enem stavku:** omrežje omogoča, da si veliko naprav deli iste žice, ker podatke razreže na majhne naslovljene pakete, delo pa je razdeljeno na pet slojev, da ima vsak lahko nalogo.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **terminal, končna naprava** | terminal | telefon, prenosnik, strežnik |
| **omrežni element** | network element | naprava znotraj omrežja (stikalo, usmerjevalnik) |
| **dostopovni del, jedro** | access part, core | del, na katerega se priključijo uporabniki, in hitra sredina |
| **posredovanje** | forwarding | podajanje podatkov naprej proti cilju |
| **paketno posredovanje** | packet switching | podatki so v paketih, vsak paket ima naslov |
| **tokokrogovno posredovanje** | circuit switching | pot, rezervirana za ves klic |
| **glava, telo** | header, body | krmilne informacije, tvoji podatki |
| **protokolna podatkovna enota (PDU)** | protocol data unit | splošno ime za »en paket« |
| **sloj, plast** | layer | ena raven dela |
| **gnezdenje, enkapsulacija** | encapsulation | vstavljanje enega paketa v drugega |

### Zamisel

**Paketi so pisma.** Na vsako ovojnico napišeš naslov, pošta pa lahko vsako pismo pošlje po drugi poti. **Tokokrog** je zasebni predor: najprej ga rezerviraš, tvoj je tudi, ko molčiš, na koncu ga sprostiš.

| | **Paketno** | **Tokokrogovno** |
|---|---|---|
| Naslovi | v vsakem paketu | krmilna sporočila (**signalizacija**) pot postavijo vnaprej |
| Pred pošiljanjem | ni treba nič | **vzpostavitev zveze** |
| Viri | deljeni, povezava je dobro izkoriščena | rezervirani zate |
| Zakasnitev | se lahko spreminja, paketi se lahko izgubijo | stalna |
| Primeri | IP, Ethernet | ISDN (stara digitalna telefonska linija), klici GSM (2G), WDM (več barv svetlobe v enem vlaknu) |

**Pet slojev** (P2 str. 16). To tabelo se nauči na pamet. Skoraj vsako naslednje predavanje je ena njena vrstica.

| Sloj | Ime | Naloga | Naslov | PDU | Naprava |
|---|---|---|---|---|---|
| L5 | **aplikacijski** | kaj hoče program (splet, pošta) | ime, URL | sporočilo | končne naprave |
| L4 | **transportni** | kateri program na napravi | vrata | segment (TCP), datagram (UDP) | končne naprave |
| L3 | **omrežni** | katera naprava na svetu | naslov IP | paket IP (**datagram**) | **usmerjevalnik** (router) |
| L2 | **podatkovni** | naslednji skok v lokalnem omrežju | naslov MAC | **okvir** (frame) | **stikalo** (switch) |
| L1 | **fizični** | biti kot napetost, svetloba ali radijski val | nima | biti | **obnavljalnik** (repeater) |

TCP, UDP in vrata pridejo na vrsto v L7. Za zdaj so samo imena v tabeli.

**Gnezdenje** je pismo v ovojnici, ta pa v večji ovojnici:

```text
L5                            [ podatki ]
L4               [ glava TCP  | podatki ]
L3   [ glava IP  | glava TCP  | podatki ]
L2 [ glava Eth  | glava IP  | glava TCP  | podatki | rep Eth ]
```

Pošiljatelj na poti navzdol dodaja glave. Prejemnik jih na poti navzgor odstranjuje. Stikalo prebere samo ovojnico L2, usmerjevalnik jo odpre in prebere L3.

**Dvojiški zapis.** Računalniki pišejo števila samo z 0 in 1. V številu 352 so mesta vredna 100, 10 in 1. V dvojiškem zapisu je vsako mesto vredno dvakrat toliko kot mesto desno od njega. Za 8 bitov:

```text
vrednost      128   64   32   16    8    4    2    1
```

Teh osem števil se nauči zdaj. Uporabljajo jih naslovi IP, maske in RS-232. Z $n$ biti lahko zapišeš $2^n$ različnih vrednosti:

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 16 | 32 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $2^n$ | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 1024 | 65 536 | 4 294 967 296 |

### Rešimo skupaj: čisto lahek primer

Zapiši 77 dvojiško z 8 biti. Pojdi od leve proti desni in se sprašuj »ali gre noter?«

| Mesto | Ali gre v to, kar je ostalo? | Bit | Ostanek |
|---|---|---|---|
| 128 | ne, 77 je manjše | 0 | 77 |
| 64 | da | 1 | 77 − 64 = 13 |
| 32 | ne | 0 | 13 |
| 16 | ne | 0 | 13 |
| 8 | da | 1 | 13 − 8 = 5 |
| 4 | da | 1 | 5 − 4 = 1 |
| 2 | ne | 0 | 1 |
| 1 | da | 1 | 0 |

Bite preberi od zgoraj navzdol: **01001101**. Preverjanje: $64 + 8 + 4 + 1 = 77$.

Nazaj v desetiški zapis je lažje: seštej mesta, kjer je 1. $10110100 = 128 + 32 + 16 + 4 = 180$.

### Rešimo skupaj: izpitna raven

**A. Naslov s P4 str. 11.** Pretvori 10101001 11000111 01000101 10001001 v običajno obliko.

1. 10101001: $128 + 32 + 8 + 1 = 169$
2. 11000111: $128 + 64 + 4 + 2 + 1 = 199$
3. 01000101: $64 + 4 + 1 = 69$
4. 10001001: $128 + 8 + 1 = 137$

Rezultat: **169.199.69.137**. To je naslov IPv4: 32 bitov v štirih skupinah po 8.

**B. Kaj se zgodi z ovojnicami?** Tvoj prenosnik odpre spletno stran. Med tabo in strežnikom sta stikalo in usmerjevalnik. Kdo pogleda kaj?

1. Brskalnik sestavi zahtevo HTTP, »daj mi to stran« (L5).
2. TCP doda vrata: izvorna vrata so tvoj brskalnik, ciljna vrata 80 so spletni strežnik (L4).
3. IP doda tvoj naslov IP in naslov IP strežnika (L3).
4. Ethernet doda tvoj naslov MAC in naslov MAC **usmerjevalnika** (L2), ker je usmerjevalnik naslednji skok.
5. Stikalo prebere ciljni naslov MAC in pošlje okvir usmerjevalniku. Ničesar ne spremeni.
6. Usmerjevalnik odstrani ovojnico Ethernet, prebere ciljni naslov IP in da paket v **novo** ovojnico L2 za naslednji skok.
7. Strežnik odstrani vse od L2 do L4 in zahtevo preda spletnemu programu.

Stavek, ki si ga zapomni: **naslova MAC se zamenjata pri vsakem usmerjevalniku, ciljni naslov IP ostane enak vso pot.**

### Zdaj ti

1. Zapiši 45 in 200 dvojiško z 8 biti.
2. Zapiši 11100000 in 10101100 desetiško.
3. Razvrsti od zunanje ovojnice do notranje: glava TCP, podatki, glava Ethernet, glava IP. Katera naprava prebere samo zunanjo?

<details>
<summary>Rešitve</summary>

1. $45 = 32 + 8 + 4 + 1$, torej 00101101. $200 = 128 + 64 + 8$, torej 11001000.
2. $128 + 64 + 32 = 224$. $128 + 32 + 8 + 4 = 172$.
3. Glava Ethernet, glava IP, glava TCP, podatki. **Stikalo** (switch).

</details>

### Se zatika?

- **Tvoje dvojiško število ima manj kot 8 števk.** Spredaj dopiši ničle: 5 je 00000101.
- **»Transport« na P2 str. 15 ni TCP.** To piše na sami prosojnici. Tam pomeni prenos bitov skozi dostopovno omrežje.
- **Paket = okvir = segment?** Vse to so PDU. Ime pove samo, na katerem sloju si.

### Kdaj je lekcija končana

Ko na prazen list napišeš tabelo slojev (ime, naslov, PDU, naprava) in poljubno število od 0 do 255 pretvoriš v dvojiško v manj kot 30 sekundah.

### Naprej

[P2](<../originals/Komunikacijski sistemi/1 Predavanja/04 P2 - Osnovni pojmi - komunikacijska omrežja.pdf>) str. 4, 6, 8, 9 (označeno Pomni), potem str. 11, 12 in 16. [Vaja 5 avditorna](<../originals/Komunikacijski sistemi/2 Vaje/07 Vaja 5 - Avditorna - Nastavitve IP in računanje.pdf>) na str. 8 in 9 pokaže bližnjice za dvojiški zapis.

---

## L3 (4. januar): vodila in okvir RS-232

**V enem stavku:** vodilo je skupen snop žic, po katerem se pogovarjajo čipi in naprave, ki so blizu skupaj, vse vprašanje pa je, kako sprejemnik ve, kdaj se začne posamezen bit.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **vodilo** | bus | skupna signalna pot, vse naprave vidijo isti signal |
| **zaporedno (serijsko), vzporedno (paralelno)** | serial, parallel | biti eden za drugim ali veliko hkrati po več žicah |
| **sinhrono** | synchronous | obstaja posebna žica za uro |
| **asinhrono** | asynchronous | žice za uro ni, obe strani se o hitrosti dogovorita vnaprej |
| **ura, takt** | clock | signal, ki pravi »zdaj preberi bit« |
| **paritetni bit** | parity bit | en dodaten bit za odkrivanje napake |
| **gospodar, suženj** (tudi nadrejen, podrejen) | master, slave | kdo vodi, kdo odgovarja |
| **efektivna (koristna) hitrost** | effective rate | koristni podatkovni biti na sekundo |

### Zamisel

**Vodilo ali omrežje?** Na vodilu vsi slišijo isti signal na eni poti, zato je dolžina omejena. Omrežje poveže veliko ločenih poti (P3a str. 7).

**Sprejemnik mora vedeti dvoje** (P3a str. 11): kdaj oddajnik začne in kdaj prebrati vsak bit. Sinhrono vodilo pošilja uro po svoji žici. Asinhrono vodilo žice za uro nima, zato se vsak znak začne s **start bitom**, obe strani pa morata biti nastavljeni na isto hitrost. Prosojnica te opozori: ne drži, da asinhronega vodila časovni potek ne zanima.

| Vodilo | Žica za uro? | Žice | Kako izbere napravo | Uporaba |
|---|---|---|---|---|
| **RS-232** | ne | TXD, RXD, GND | je ne, napravi sta samo dve | stara serijska vrata, besedilne konzole naprav |
| **CAN** | ne | CAN-H, CAN-L, GND * | z identifikatorjem v okviru * | avtomobili, zelo robustno |
| **I2C** | da | SDA (podatki), SCL (ura) | 7-bitni naslov, potem 1 bit: 0 pisanje, 1 branje | senzorji, počasno in z malo žicami |
| **SPI** | da | SCLK, MOSI, MISO, SS/CS | posebna izbirna žica za vsako napravo | zasloni, kartice SD, hitro |
| **DDR5** | da | 64 ali več vzporedno | pomnilniške naslovne linije | RAM, dolžina največ okoli 15 cm |

\* Ni na prosojnicah, je iz [učbenika](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) str. 71 in 72.

USB je drevo: na vrhu gostitelj (računalnik), pod njim razdelilniki (hub), do 127 naprav. Prosojnica Pomni P3a str. 11 ga navaja kot asinhronega, str. 25 in učbenik (str. 72) pa mu pravita »sinhrona«. Učbenik tudi pravi, da nima žice za uro. Če te vprašajo, napiši to.

**Okvir RS-232.** Vsak znak je zapakiran takole:

```text
mir 1 | START 0 | podatki, najnižji bit prvi | (pariteta) | STOP 1 | mir 1
```

Nastavitev **8N1** pomeni 8 podatkovnih bitov, brez paritete (**N**, angl. none), **1** stop bit. **E** je soda pariteta (**soda**, angl. even), **O** je liha pariteta (**liha**, angl. odd).

**Soda pariteta:** paritetni bit izberi tako, da je število enic skupaj s paritetnim bitom sodo. Torej: liho število enic v podatkih da pariteto 1, sodo število da 0.

### Rešimo skupaj: čisto lahek primer

9600 bit/s, nastavitev 8N1. Koliko znakov na sekundo in koliko koristnih bitov na sekundo?

1. Biti na žici za en znak: 1 start + 8 podatkovnih + 0 paritetnih + 1 stop = 10.
2. Znaki na sekundo: $9600 / 10 = 960$.
3. Koristni biti: 8 od vsakih 10. $9600 \cdot 8 / 10 = 7680$ bit/s. To je številka na P3a str. 15.

### Rešimo skupaj: izpitna raven

**A. Nariši okvir za črko J, nastavitev 8E1** (P3a str. 15).

1. J je število 74 v tabeli ASCII, to je seznam, ki vsakemu znaku da številko. $74 = 64 + 8 + 2$, torej 01001010.
2. RS-232 najprej pošlje najmanj pomemben bit, zato zapis obrni: 0 1 0 1 0 0 1 0.
3. Preštej enice: so 3. To je liho, zato je bit sode paritete 1.
4. Sestavi:

| start | b0 | b1 | b2 | b3 | b4 | b5 | b6 | b7 | pariteta | stop |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 |

5. Napetost: pri RS-232 je logična 0 **pozitivna** (+3 do +15 V), logična 1 pa **negativna** (−3 do −15 V). Zato je slika videti obrnjena na glavo. Start bit gre navzgor.
6. Čas: 11 bitov pri 9600 bit/s traja $11 / 9600 = 1.146$ ms.

**B. Kako dolgo se prenaša datoteka?** (Vaja 4, NALOGA D.) Besedilna datoteka z 10 kB, 1200 bit/s, 8N1.

1. Znaki: $10 \cdot 1024 = 10\,240$ bajtov, en bajt pa je en znak.
2. Vsak stane 10 bitov na žici: $10\,240 \cdot 10 = 102\,400$ bitov.
3. Čas: $102\,400 / 1200 = 85.3$ s.
4. Brez start in stop bitov bi bilo $10\,240 \cdot 8 / 1200 = 68.3$ s. Vaja 8 avditorna str. 5 ima isti primer brez teh dodatnih bitov in navaja 68,2 s (števke so odrezali). Zato preberi, ali vprašanje omenja 8N1.
5. Na vajah je izmerjeni čas daljši od izračunanega, ker so med znaki lahko presledki. Če izmeriš 90 s: dejanska bitna hitrost je $102\,400 / 90 = 1138$ bit/s in $10\,240 / 90 = 113.8$ znaka na sekundo.

### Zdaj ti

1. 115 200 bit/s, 8N1. Koliko znakov na sekundo? Kolikšna je koristna bitna hitrost?
2. Napiši okvir 8E1 za črko C (ASCII 67).
3. Pri 9600 bit/s primerjaj 7E1, 8N1 in 8E2: biti na znak, znaki na sekundo, koristna bitna hitrost.

<details>
<summary>Rešitve</summary>

1. $115\,200 / 10 = 11\,520$ znakov na sekundo. Koristno: $11\,520 \cdot 8 = 92\,160$ bit/s.
2. $67 = 64 + 2 + 1 = 01000011$. Najmanj pomemben najprej: 1 1 0 0 0 0 1 0. Tri enice, zato je pariteta 1. Okvir: **0 | 1 1 0 0 0 0 1 0 | 1 | 1**.
3. 

| | biti na znak | znaki/s | koristni bit/s |
|---|---|---|---|
| 7E1 | 1 + 7 + 1 + 1 = 10 | 960 | 960 · 7 = 6720 |
| 8N1 | 1 + 8 + 0 + 1 = 10 | 960 | 960 · 8 = 7680 |
| 8E2 | 1 + 8 + 1 + 2 = 12 | 800 | 800 · 8 = 6400 |

</details>

### Se zatika?

- **Manjka start bit.** Vedno je tam, v zapisu »8N1« pa ga ni.
- **Biti so v vrstnem redu branja.** Najprej gre najmanj pomemben bit.
- **TXD na TXD.** Med dvema računalnikoma je to narobe: kar eden oddaja, mora drugi sprejemati. Žici prekrižaj (TXD na RXD). Tak kabel se imenuje **null-modem**.
- **Različne nastavitve na obeh straneh.** Potem dobiš nesmiselne znake ali nič. Hitrost, podatkovni biti, pariteta in stop biti morajo biti enaki.

### Kdaj je lekcija končana

Ko iz »9600, 8N1« na pamet dobiš 7680 bit/s in v dveh stavkih razložiš, kako I2C in SPI izbereta napravo, s katero se pogovarjata.

### Naprej

[P3a](<../originals/Komunikacijski sistemi/1 Predavanja/05 P3a - Komunikacijska vodila.pdf>) str. 3, 7, 11, 12, 20, 22, 23 (označeno Pomni) in str. 14 do 17 za RS-232. Potem [Vaja 4](<../originals/Komunikacijski sistemi/2 Vaje/04 Vaja 4 - Komunikacijska vodila.pdf>) str. 2 in 3: v tabele vpiši izračunane vrednosti.

---

## L4 (6. januar): Ethernet in stikalo

**V enem stavku:** z Ethernetom si naprave v isti stavbi pošiljajo okvire, stikalo pa je škatla, ki se nauči, kdo je kam priključen.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **lokalno omrežje (LAN)** | local area network | omrežje v enem domu ali stavbi |
| **okvir** | frame | PDU Etherneta |
| **naslov MAC** | MAC address | 48-bitni naslov mrežne kartice, zapisan šestnajstiško |
| **stikalo** | switch | posreduje okvire glede na naslov MAC, sloj 2 |
| **vozel** | hub | stara škatla, vse prepiše vsem, sloj 1 |
| **usmerjevalnik** | router | povezuje različna omrežja, sloj 3 |
| **broadcast domena** | broadcast domain | vsi, ki slišijo »sporočilo za vse« |
| **kolizijska domena** | collision domain | vsi, katerih okviri lahko trčijo med seboj |

### Zamisel

**Naslov MAC.** 48 bitov = 6 bajtov, na primer `3C:86:9A:12:34:56`. Vsak par je en bajt v šestnajstiškem zapisu (števke od 0 do 9, potem A do F za 10 do 15). Prvi 3 bajti povejo, kdo je izdelal kartico (**OUI**), zadnje 3 določi proizvajalec. `FF:FF:FF:FF:FF:FF` pomeni »vsem« (**broadcast**).

**Stikalo ima eno tabelo in tri pravila** (P3b str. 23; da se uči iz izvornega naslova, piše v [učbeniku](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) str. 80). **Vrata** (angl. **port**) so tu vtičnica na stikalu, v katero vtakneš kabel. Vrata v L7 so nekaj drugega.

1. **Učenje:** poglej **izvorni** MAC vsakega okvira in zapiši, skozi katera vrata je prišel. Vnos se po 300 s brez prometa izbriše.
2. **Znan cilj:** okvir pošlji samo skozi ta ena vrata.
3. **Neznan cilj, broadcast ali multicast** (sporočilo za skupino): okvir pošlji skozi vsa druga aktivna vrata.

**Okvir** (P3b str. 11), velikosti v bajtih:

```text
|Preambula | SFD | ciljni MAC      |izvorni MAC | Type | podatki     | FCS |
|    7     |  1  |        6        |     6      |  2   | 46 do 1500  |  4  |
```

- Preambula in SFD zbudita sprejemnik in se ne štejeta v velikost okvira.
- **Type** pove, kaj je znotraj: 0800 (šestnajstiško) je IPv4, 0806 je ARP.
- **FCS** je kontrolno število (CRC). Če se ne ujema, je okvir pokvarjen in gre v smeti.
- Glava in rep: $6 + 6 + 2 + 4 = 18$ bajtov. Največji okvir: $1500 + 18 = 1518$ bajtov. Najmanjši: $46 + 18 = 64$ bajtov. Če je podatkov manj, prostor zapolnijo bajti **PAD**.

**Kdo kaj ustavi?**

| Naprava | Sloj | Loči kolizijske domene? | Loči broadcast domene? |
|---|---|---|---|
| obnavljalnik, vozel (hub) | L1 | ne | ne |
| most, stikalo | L2 | da | ne (samo z **VLAN**) |
| usmerjevalnik | L3 | da | da |

Še trije dodatki, vsak v eni vrstici: **VLAN** na istih stikalih naredi ločena navidezna omrežja LAN. **STP** blokira zanke, zato imaš lahko rezervne kable. **PoE** po omrežnem kablu pošilja napajanje.

### Rešimo skupaj: čisto lahek primer

Trije računalniki na stikalu: A na vratih E1, B na E2, C na E3. Tabela je prazna.

| Okvir | Stikalo se nauči | Kam gre okvir? |
|---|---|---|
| A za B | A je na E1 | B je neznan: skozi E2 in E3 |
| B za A | B je na E2 | A je znan: samo E1 |
| A za B | nič novega | B je zdaj znan: samo E2 |
| C za FF:FF:FF:FF:FF:FF | C je na E3 | broadcast: E1 in E2 |

### Rešimo skupaj: izpitna raven

**A. Čas in izkoristek okvira.** Poln okvir (1500 B podatkov) pošljemo pri 100 Mbit/s. Koliko časa traja in kolikšen del okvira so podatki?

1. Velikost okvira: $1500 + 18 = 1518$ B.
2. V bitih: $1518 \cdot 8 = 12\,144$ bitov.
3. Čas: $12\,144 / 100\,000\,000 = 0.00012144$ s $= 121.44$ µs.
4. Izkoristek: $1500 / 1518 = 0.988 = 98.8\,\%$.
5. Če šteješ tudi preambulo in SFD (8 B): $1500 / 1526 = 98.3\,\%$. Napiši, kaj je v tvojem računu upoštevano.

**B. Preštej domene** (slika s P3b str. 25). Usmerjevalnik ima dve stikali, na vsaki strani eno. Vsako stikalo ima 3 računalnike.

1. Broadcast domene: broadcast ustavi samo usmerjevalnik. Na vsaki strani je ena, torej **2**.
2. Kolizijske domene: vsaka vrata stikala so svoja domena. Stikalo 1 ima 3 računalnike in 1 povezavo do usmerjevalnika, to so 4. Pri stikalu 2 je enako. Skupaj **8**.
3. Če stikalo 1 zamenjaš z vozlom (hub), je na tej strani samo še 1 kolizijska domena, ker vozel vse prepiše vsem. Skupaj je potem $1 + 4 = 5$. Število broadcast domen ostane 2.

### Zdaj ti

1. Koliko bitov ima naslov MAC in kaj povejo prvi trije bajti? Na katerem sloju je usmerjevalnik?
2. V enem okviru Ethernet želiš poslati 20 B podatkov. Kako velik je okvir (brez preambule)?
3. Imaš 10 000 B podatkov. Koliko okvirov potrebuješ in koliko bajtov gre ven skupaj (brez preambul)?

<details>
<summary>Rešitve</summary>

1. 48 bitov. Proizvajalca kartice (OUI). Na sloju 3 (dela tudi na L1 in L2).
2. Podatkovno polje mora imeti vsaj 46 B, zato se doda 26 B polnila PAD. $46 + 18 = 64$ B.
3. $10\,000 / 1500 = 6.67$, torej 7 okvirov (6 polnih in eden s 1000 B). Dodatek: $7 \cdot 18 = 126$ B. Skupaj $10\,126$ B.

</details>

### Se zatika?

- **Stikalo se uči iz izvornega naslova, ne iz ciljnega.** Posreduje pa glede na ciljnega.
- **Stikalo ne ustavi broadcasta.** To naredi samo usmerjevalnik ali VLAN.
- **Naslov MAC ni tvoj naslov IP.** MAC je za lokalno omrežje, IP za ves svet. L5 razloži, zakaj potrebuješ oba.
- P3b str. 12 pravi, da je zadnji bit prvega bajta 0 za unicast (ena naprava) in 1 za broadcast. Natančneje: 1 pomeni »za skupino«, torej multicast ali broadcast. Primer na prosojnici, 01:00:5E, je multicast.

### Kdaj je lekcija končana

Ko na pamet narišeš okvir z vsemi velikostmi in za pet okvirov brez napake odigraš vlogo stikala.

### Naprej

[P3b](<../originals/Komunikacijski sistemi/1 Predavanja/06 P3b - Ethernet.pdf>) str. 3, 8, 10, 21 do 25 (označeno Pomni) in str. 11, 12 in 26.

---

## L5 (8. januar): naslovi IP in lahke maske

**V enem stavku:** naslov IP pove, v katerem omrežju si in katera naprava si v njem, maska pa pove, kje se en del konča in drugi začne.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **naslov IP** | IP address | 32 bitov, zapisanih kot štiri števila od 0 do 255 |
| **maska podomrežja** | subnet mask | 32 bitov: najprej enice, potem ničle. Enice označujejo omrežni del |
| **omrežni naslov, Network ID** | network address | prvi naslov, v delu za napravo so same ničle |
| **Host ID** | host part | katera naprava znotraj omrežja |
| **broadcast naslov** | broadcast address | zadnji naslov, v delu za napravo so same enice |
| **privzeti prehod** | default gateway | usmerjevalnik, ki mu daš vse, kar ni lokalno |
| **lokalna, oddaljena dostava** | local, remote delivery | isto omrežje ali prek usmerjevalnika |

### Zamisel

Predstavljaj si telefonsko številko: najprej koda države, potem oseba. V `193.77.79.5/24` del **/24** pomeni: prvih 24 bitov je omrežje, preostalih 8 je naprava.

Vsako od štirih števil ima 8 bitov. Zato so tri maske zelo lahke, ker režejo točno pri piki:

| Maska | Desetiško | Omrežni del | Del za napravo |
|---|---|---|---|
| /8 | 255.0.0.0 | prvo število | zadnja tri |
| /16 | 255.255.0.0 | prvi dve | zadnji dve |
| /24 | 255.255.255.0 | prva tri | zadnje |

**Pet odgovorov, ki jih sprašujejo** (Vadnica zahteva prve štiri):

1. **Network ID:** omrežni del pusti, drugje napiši ničle.
2. **Host ID:** v omrežnem delu napiši ničle, ostalo pusti.
3. **Broadcast:** omrežni del pusti, drugje napiši 255.
4. **Število uporabnih naslovov:** $2^{32 - \text{maska}} - 2$. Minus 2 zato, ker je prvi naslov omrežje, zadnji pa broadcast. Nobena naprava ju ne sme imeti.
5. Prvi uporabni = Network ID + 1. Zadnji uporabni = broadcast − 1.

**Kako se računalnik odloči, kam pošlje** (P4 str. 28):

```mermaid
flowchart TD
    A["Pošiljam na neki naslov IP"] --> B{"Ali ima isti Network ID kot jaz?"}
    B -- "da, lokalna dostava" --> C["ARP: kdo ima ta IP?<br/>Okvir pošljem na njegov MAC"]
    B -- "ne, oddaljena dostava" --> D["ARP: kdo ima IP privzetega prehoda?<br/>Okvir pošljem na MAC prehoda"]
    D --> E["Usmerjevalnik pošlje paket naprej"]
```

**Štirje pomočniki**

- **ARP** poišče naslov MAC za naslov IP v lokalnem omrežju. Vpraša vse: »kdo ima ta IP?«
- **DHCP** tvoji napravi samodejno da nastavitve. Štiri sporočila: **discover, offer, request, ACK**. Dobiš naslov IP, masko, privzeti prehod in običajno strežnik DNS, za omejen čas (**najem**).
- **ICMP** sporoča težave. Uporabljata ga dva ukaza: `ping` vpraša napravo »si tam?«, `tracert` izpiše usmerjevalnike na poti.
- **Zasebni naslovi** delujejo samo doma ali v podjetju: `10.0.0.0/8`, `172.16.0.0/12` (to je od 172.16 do 172.31) in `192.168.0.0/16`. Torej je 172.31.255.1 zaseben, 172.32.1.1 pa javen.

Sam IP je **nepovezaven** (pred pošiljanjem ni vzpostavitve zveze) in **best-effort**: trudi se, a ne obljublja ničesar. Kar se izgubi, popravi TCP.

### Rešimo skupaj: čisto lahek primer

Naslov 192.168.1.77/24.

1. /24 reže za tretjim številom. Omrežni del: 192.168.1. Del za napravo: 77.
2. Network ID: **192.168.1.0**
3. Host ID: **0.0.0.77**
4. Broadcast: **192.168.1.255**
5. Biti, ki ostanejo za naprave: $32 - 24 = 8$. Vsi naslovi: $2^8 = 256$. Uporabni: $256 - 2 =$ **254**.
6. Prvi uporabni 192.168.1.1, zadnji uporabni 192.168.1.254.

### Rešimo skupaj: izpitna raven

**A. Iz Vadnice, str. 6: 32.20.4.33/16.**

1. /16 reže za drugim številom. Omrežni del: 32.20. Del za napravo: 4.33.
2. Network ID: **32.20.0.0**
3. Host ID: **0.0.4.33**
4. Broadcast: **32.20.255.255**. Obe števili v delu za napravo postaneta 255, ne samo zadnje.
5. Biti, ki ostanejo: $32 - 16 = 16$. Uporabni: $2^{16} - 2 = 65\,536 - 2 =$ **65 534**.

**B. S str. 1: 10.68.6.72/8.**

1. /8 reže za prvim številom.
2. Network ID **10.0.0.0**, Host ID **0.68.6.72**, broadcast **10.255.255.255**.
3. Uporabni: $2^{24} - 2 = 16\,777\,216 - 2 =$ **16 777 214**. Potenca $2^{24}$ je natisnjena na dnu lista.

**C. Lokalno ali oddaljeno?** Tvoj računalnik je 192.168.1.77/24, privzeti prehod je 192.168.1.1. S pingom preveriš 192.168.1.5 in potem 8.8.8.8 (Googlov strežnik). Čigav naslov MAC je na okviru?

1. 192.168.1.5 je z masko /24 v omrežju 192.168.1.0. Moje je isto. Lokalno: okvir gre na **MAC naprave 192.168.1.5**.
2. 8.8.8.8 je v drugem omrežju. Oddaljeno: okvir gre na **MAC privzetega prehoda 192.168.1.1**. Ciljni IP v paketu je še vedno 8.8.8.8.
3. Zato `arp -a` v Vaji 6 str. 3 (izpiše pare IP in MAC, ki jih tvoj računalnik pozna) po pingu pokaže soseda, naslova 8.8.8.8 pa nikoli.

### Zdaj ti

Poišči Network ID, Host ID, broadcast in število uporabnih naslovov.

1. 72.8.23.3/24 (Vadnica str. 2)
2. 129.9.14.20/8 (Vadnica str. 5)
3. Tvoj računalnik je 10.60.5.9/16 s privzetim prehodom 10.60.0.1. Pošiljaš na 10.60.200.7 in na 10.61.5.9. Kateri je lokalen in čigav MAC je na vsakem okviru?

<details>
<summary>Rešitve</summary>

1. 72.8.23.0, 0.0.0.3, 72.8.23.255, 254.
2. 129.0.0.0, 0.9.14.20, 129.255.255.255, 16 777 214.
3. Moje omrežje je 10.60.0.0. 10.60.200.7 se začne z 10.60, zato je lokalen: njegov lastni MAC. 10.61.5.9 je v omrežju 10.61.0.0, zato je oddaljen: MAC privzetega prehoda 10.60.0.1.

</details>

### Se zatika?

- **255 je samo na zadnjem mestu.** Pri /16 postaneta 255 dve števili, pri /8 tri.
- **Manjka −2.** »Število vseh naslovov« je brez −2, »število uporabnih« je z −2. Preberi besedo.
- **»Ista prva števila pomenijo isto omrežje.«** Samo, če tako pravi maska. 10.60.x in 10.61.x sta pri /8 isto omrežje, pri /16 pa različni.
- **Domači usmerjevalnik se imenuje »usmerjevalnik«, a P4 str. 39 pravi, da ni pravi**, ker ne govori usmerjevalnih protokolov (OSPF, BGP, RIP). Dela pa NAT (lekcija L7).

### Kdaj je lekcija končana

Ko nalogo z /8, /16 ali /24 iz Vadnice rešiš v manj kot minuti in znaš razložiti, zakaj okvir za 8.8.8.8 nosi MAC usmerjevalnika.

### Naprej

[P4](<../originals/Komunikacijski sistemi/1 Predavanja/07 P4 - Internetne komunikacije - omrežja z IP.pdf>) str. 3, 5, 9, 16 do 19, 25, 26, 28, 29, 35, 37 (označeno Pomni; str. 30 je za L7). Potem **prva** naloga na straneh 7 do 12 v [Vadnici](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>). Na vsaki strani Vadnice je prva naloga /8, /16 ali /24, zato lahko rešiš že vseh 220.

---

## L6 (9. januar): podomrežja s poljubno masko

**V enem stavku:** kadar maska reže sredi števila, so naslovi razdeljeni v bloke, ti pa moraš samo ugotoviti, v katerem bloku si.

To je najbolj predvidljiv račun pri predmetu. Vadnica ima 440 nalog točno te vrste. Tu si vzemi čas.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **podomrežje** | subnet | manjše omrežje, izrezano iz večjega |
| **dolžina maske** | mask length | število enic, število za poševnico |
| **vsi naslovi, uporabni naslovi** | all addresses, usable addresses | s prvim in zadnjim ter brez njiju |
| **VLSM** | variable length subnet mask | delitev omrežja na podomrežja, tudi različnih velikosti |

### Zamisel

Vzemi zadnje število naslova z masko /26. Maska je tam 11000000. Dva bita pripadata omrežju, šest napravi. Šest bitov da $2^6 = 64$ vrednosti, zato so naslovi v **blokih po 64**:

```text
zadnje št.:   0 ... 63 | 64 ... 127 | 128 ... 191 | 192 ... 255
              blok 1     blok 2       blok 3        blok 4
```

Prvo število bloka je **Network ID**, zadnje je **broadcast**.

Nauči se te tabele. V eni minuti jo lahko narediš tudi na robu izpitne pole: blok vsakič razpolovi.

| Maska | Biti za naprave | Blok = vsi naslovi | Uporabni | Število v maski (256 − blok) |
|---|---|---|---|---|
| /24 | 8 | 256 | 254 | 0 |
| /25 | 7 | 128 | 126 | 128 |
| /26 | 6 | 64 | 62 | 192 |
| /27 | 5 | 32 | 30 | 224 |
| /28 | 4 | 16 | 14 | 240 |
| /29 | 3 | 8 | 6 | 248 |
| /30 | 2 | 4 | 2 | 252 |

**Postopek, štirje koraki:**

1. Katero število reže maska? (/25 do /32: četrto. /17 do /24: tretje. /9 do /16: drugo. /1 do /8: prvo.)
2. Velikost bloka v tem številu: 2 na število bitov, ki **v tem številu** ostanejo za naprave. Četrto število: 32 − maska, kot v tabeli. Tretje število: 24 − maska, zato /23 da $2^1 = 2$, /22 da $2^2 = 4$, /20 da $2^4 = 16$.
3. Hodi po korakih velikosti bloka: 0, blok, 2 · blok, ... in se ustavi pri zadnjem, ki ni večji od tvojega števila. To je **Network ID**.
4. Broadcast = začetek naslednjega bloka − 1. Vsako število desno od reza je v Network ID enako 0, v broadcastu pa 255.

Število uporabnih naslovov je vedno $2^{32 - \text{maska}} - 2$. Enako blok − 2 je samo takrat, ko je rez v četrtem številu.

### Rešimo skupaj: čisto lahek primer

192.168.10.100/27.

1. /27 reže četrto število.
2. Blok: 32.
3. 0, 32, 64, **96**, 128. Število 100 je med 96 in 128. Network ID: **192.168.10.96**.
4. Broadcast: $128 - 1 = 127$, torej **192.168.10.127**.
5. Host ID: $100 - 96 = 4$, torej **0.0.0.4**.
6. Uporabni: $32 - 2 =$ **30**, od .97 do .126.

### Rešimo skupaj: izpitna raven

**A. Vadnica str. 2: 132.9.33.65/26, tokrat tudi dvojiško.** Na izpitu je morda treba pokazati bite.

1. Zapiši četrto število: $65 = 64 + 1 = 01000001$.
2. Maska /26: 24 enic v prvih treh številih, potem še dve: 11000000.
3. Za drugim bitom nariši črto: `01|000001`. Levo je omrežje, desno naprava.
4. Network ID: desno napiši ničle: `01|000000` = 64. Torej **132.9.33.64**.
5. Host ID: obdrži samo desno stran: `000001` = 1. Torej **0.0.0.1**.
6. Broadcast: desno napiši enice: `01|111111` = $64 + 63 = 127$. Torej **132.9.33.127**.
7. Uporabni: $2^6 - 2 =$ **62**.
8. Preverjanje z bloki: 0, **64**, 128. 65 je v bloku od 64 do 127. Rezultat je isti.

**B. Maska reže tretje število: 192.168.15.8/23** (Vaja 5 str. 2).

1. /23 je za eno manj kot /24, zato je rez v tretjem številu.
2. Tam je maska 11111110 = 254. Blok: $256 - 254 = 2$.
3. Tretje število 15: 0, 2, 4, ..., **14**, 16. Torej je 15 v bloku od 14 do 15.
4. Network ID: **192.168.14.0**. (Ne 15.0!)
5. Broadcast: tretje število je $16 - 1 = 15$, četrto je 255: **192.168.15.255**.
6. Host ID: tretje število $15 - 14 = 1$, četrto 8: **0.0.1.8**.
7. Vsi naslovi: $2^{32-23} = 2^9 = 512$. Uporabni: **510**.
8. Prvi uporabni: 192.168.14.1. Zadnji uporabni: 192.168.15.254. Maska: 255.255.254.0.

**C. Razdeli 192.168.1.0/24 na 8 enakih podomrežij** (Vaja 5 str. 3). Napiši podatke za mizo 3. Tabla je podomrežje 1, miza 1 je podomrežje 2 in tako naprej.

1. Vsi naslovi: 256. Deljeno z 8: **32** za vsako. Uporabni: **30**.
2. 32 naslovov potrebuje 5 bitov ($2^5 = 32$), zato je nova maska $32 - 5 =$ **/27**, to je 255.255.255.224. Drugače: 8 podomrežij potrebuje 3 bite več ($2^3 = 8$) in $24 + 3 = 27$.
3. Podomrežja se začnejo pri 0, 32, 64, 96, 128, 160, 192, 224.
4. Miza 3 je 4. po vrsti: **192.168.1.96/27**.
5. Broadcast **192.168.1.127**, prvi uporabni **.97**, zadnji uporabni **.126**.
6. Če vse maske skrajšamo za ena (/26), se dva soseda zlijeta v en blok po 64. Miza 3 (96) je v bloku od 64 do 127 skupaj z mizo 2 (64). Zato se mizi 2 in 3 vidita.

### Zdaj ti

1. 64.7.24.65/25 (Vadnica str. 1)
2. 72.128.12.132/27 (Vadnica str. 5)
3. 192.168.186.23/22 (rešitev je na P4 str. 15, poglej šele, ko končaš)

<details>
<summary>Rešitve</summary>

1. Blok 128, 65 pa je med 0 in 127. Network ID 64.7.24.0, Host ID 0.0.0.65, broadcast 64.7.24.127, uporabnih 126.
2. Blok 32: 0, 32, 64, 96, **128**, 160. Network ID 72.128.12.128, Host ID 0.0.0.4, broadcast 72.128.12.159, uporabnih 30.
3. Rez je v tretjem številu, maska 252, blok 4. 0, 4, ..., **184**, 188. Network ID 192.168.184.0, Host ID 0.0.2.23, broadcast 192.168.187.255, uporabnih $1024 - 2 = 1022$.

Dodatek (Vaja 5 avditorna str. 6): katero masko potrebuješ za 255 uporabnikov? /24 ima samo 254 uporabnih, zato potrebuješ /23 (510).

</details>

### Se zatika?

- **Zaokroženo navzgor.** Network ID ni nikoli večji od tvojega naslova.
- **Broadcast je naslednji Network ID.** Ne, je za eno manjši.
- **Pri /23 in /22 računaš s četrtim številom.** Najprej se vprašaj, katero število reže maska.
- **Na listu piše $2^{14}$ = 16386.** To je tipkarska napaka, na vsaki strani. Pravilno je 16 384.

### Kdaj je lekcija končana

Ko celo stran Vadnice (dve nalogi) rešiš v manj kot 4 minutah brez napake, in to tri strani zapored.

### Naprej

**Druga** naloga na straneh 7 do 16 v [Vadnici](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>) (vse so /25, /26 ali /27). Potem na papir izpolni [Vajo 5](<../originals/Komunikacijski sistemi/2 Vaje/06 Vaja 5 - Nastavitve IP in računanje.pdf>) str. 2 in 3. Rezultate preveri s tem ukazom, internet ni potreben:

```bash
python3 -c "import ipaddress as i; a=i.ip_interface('132.9.33.65/26'); n=a.network; print(n, n.broadcast_address, n.num_addresses-2)"
```

---

## L7 (10. januar): vrata, TCP, UDP in NAT

**V enem stavku:** naslov IP pripelje paket do pravega računalnika, vrata pa do pravega programa na njem.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **vrata** | port | 16-bitno število, ki označuje en program, od 0 do 65 535 |
| **vtičnica** | socket | naslov IP + vrata + protokol |
| **transportni naslov** | transport address | obe vtičnici skupaj, označuje en pogovor |
| **povezaven** | connection oriented | najprej vzpostavi zvezo, potem pošilja |
| **potrjevanje** | acknowledgement | »prejeto« |
| **kontrola pretoka** | flow control | ne pošiljaj hitreje, kot prejemnik lahko bere |
| **preprečevanje zasičenja (zamašitev)** | congestion avoidance | ne zasuj omrežja s prometom |
| **NAT, prenaslavljanje** | address translation | zamenjava zasebnih naslovov z enim javnim naslovom |

### Zamisel

Naslov IP je stanovanjski blok. Vrata so številka stanovanja. Tvoj brskalnik ima eno stanovanje, pošta drugo. Transportni sloj teče samo v končnih napravah. Usmerjevalniki ga prenašajo, a vanj ne gledajo (izjema je usmerjevalnik z NAT, glej spodaj).

**TCP je priporočeno pismo. UDP je razglednica.** (P5 str. 15)

| | **UDP** | **TCP** |
|---|---|---|
| Najprej vzpostavi povezavo | ne | da (SYN), podre jo s FIN |
| Vrata | da | da |
| Izgubljene pakete pošlje še enkrat | ne | da |
| Pravi vrstni red, brez podvojitev | ne | da |
| Kontrola pretoka, preprečevanje zasičenja | ne | da |
| Enostaven in hiter | da | ne |
| Primeren za | klice, video v živo, igre, DNS | splet, pošto, datoteke |

TCP se začne s tremi sporočili, to je **trosmerno rokovanje**: SYN (»začniva«), potem SYN + ACK (»velja, tudi jaz začenjam«), potem ACK (»dobro«). (Ime je iz [učbenika](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) str. 109. Prosojnica P5 str. 14 omenja samo SYN in FIN.)

**Vrata, ki jih znaj na pamet:**

| 22 | 25, 587 | 53 | 80 | 443 |
|---|---|---|---|---|
| SSH | SMTP (pošiljanje pošte) | DNS | HTTP | HTTPS |

Najdeš jih na P5 str. 7 in P8a str. 7, razen 53, ki ga ni na prosojnicah. Kaj sta SSH in DNS, pride na vrsto v L11.

**NAT.** Doma ima vsaka naprava zasebni naslov, na primer 192.168.1.44. Internet teh naslovov ne pozna. Domači usmerjevalnik ima en javni naslov. Ko paket odhaja, usmerjevalnik čez tvoj naslov napiše svojega javnega in si v tabelo zapiše, kdo je vprašal. Ko se odgovor vrne, pogleda v tabelo in nazaj napiše tvoj naslov.

```mermaid
sequenceDiagram
    participant PC as Računalnik 192.168.1.44
    participant R as Usmerjevalnik (NAT) 85.112.221.20
    participant S as Strežnik 212.235.185.13
    PC->>R: SRC 192.168.1.44:1024, DST 212.235.185.13:80
    Note over R: zapiše vrstico v tabelo NAT
    R->>S: SRC 85.112.221.20:1024, DST 212.235.185.13:80
    S->>R: SRC 212.235.185.13:80, DST 85.112.221.20:1024
    Note over R: vrata 1024 pripadajo 192.168.1.44
    R->>PC: SRC 212.235.185.13:80, DST 192.168.1.44:1024
```

### Rešimo skupaj: čisto lahek primer

Paket ima izvor 192.168.1.101:49888 in cilj 184.31.4.102:80, protokol TCP. Kaj se dogaja?

1. Ciljna vrata 80 so HTTP. Nekdo odpira spletno stran.
2. 49888 je visoka številka, ki jo je računalnik izbral za ta pogovor.
3. Vtičnica računalnika: {TCP, 192.168.1.101, 49888}. Vtičnica strežnika: {TCP, 184.31.4.102, 80}. Skupaj sta **transportni naslov**.
4. V odgovoru je vse obrnjeno: izvor 184.31.4.102:80, cilj 192.168.1.101:49888.

### Rešimo skupaj: izpitna raven

**Dva računalnika za enim NAT** (po vzoru P4 str. 31 in 32). PC1 je 192.168.1.44, PC2 je 192.168.1.45, javni naslov je 85.112.221.20. Oba odpreta stran na 212.235.185.13 in po naključju oba uporabita izvorna vrata 1024. Izpolni tabelo NAT in povej, kako usmerjevalnik loči odgovora.

1. Paket računalnika PC1 odide: 192.168.1.44:1024 postane 85.112.221.20:1024. Prva vrstica v tabeli.
2. Paket računalnika PC2 odide z istimi vrati. Usmerjevalnik ne more še enkrat uporabiti 85.112.221.20:1024, ker bi bila odgovora potem videti enaka. Izbere druga prosta vrata, na primer 1025.

| Inside local (zasebni) | Inside global (javni) | Outside (strežnik) |
|---|---|---|
| 192.168.1.44:1024 | 85.112.221.20:1024 | 212.235.185.13:80 |
| 192.168.1.45:1024 | 85.112.221.20:1025 | 212.235.185.13:80 |

3. Odgovor pride na 85.112.221.20:1025. Usmerjevalnik najde drugo vrstico, cilj spremeni v 192.168.1.45:1024 in paket pošlje v LAN.
4. Nekaj pride na vrata 5000, ki jih v tabeli ni. Usmerjevalnik ne ve, komu naj to da, zato paket zavrže. Zato se mora pogovor začeti znotraj (P4 str. 31), razen če nastaviš stalno pravilo (**destination NAT**).

Prosojnica pokaže samo preprost primer, v katerem vrata ostanejo enaka. Vrata usmerjevalnik zamenja takrat, ko dve napravi izbereta ista.

### Zdaj ti

1. Za vsak primer izberi TCP ali UDP in navedi en razlog: videoklic, prenos datoteke PDF, vprašanje DNS.
2. Številka vrat ima 16 bitov. Kolikšna je največja številka vrat? Koliko različnih vrat obstaja?
3. Računalnik 192.168.1.20 pošilja z vrat 50000 na 93.184.216.34:443. Javni naslov usmerjevalnika je 84.20.10.5, vrat pa ne spremeni. Napiši izvor in cilj (a) v omrežju LAN, (b) na internetu, (c) odgovora na internetu, (d) odgovora v omrežju LAN.

<details>
<summary>Rešitve</summary>

1. Klic: UDP, prepozen paket je tako ali tako neuporaben, zato je majhna zakasnitev pomembnejša. PDF: TCP, priti mora vsak bajt. DNS: UDP, eno kratko vprašanje in en kratek odgovor, povezave ni treba vzpostavljati.
2. $2^{16} = 65\,536$ različnih vrednosti, od 0 do 65 535. (Na P5 str. 6 piše 65355, dve števki sta zamenjani.)
3. (a) 192.168.1.20:50000 na 93.184.216.34:443. (b) 84.20.10.5:50000 na 93.184.216.34:443. (c) 93.184.216.34:443 na 84.20.10.5:50000. (d) 93.184.216.34:443 na 192.168.1.20:50000.

</details>

### Se zatika?

- **»UDP nima naslovov.«** Ima vrata, prav tako kot TCP. To je edino, kar delata oba.
- **NAT odhodnemu paketu spremeni cilj.** Ne. Na poti ven spremeni izvor, na poti nazaj cilj.
- **»Zaradi TCP je omrežje zanesljivo.«** Omrežje še vedno izgublja pakete. TCP v obeh končnih napravah to opazi in pošlje znova.

### Kdaj je lekcija končana

Ko na pamet izpolniš tabelo TCP in UDP ter brez slike napišeš štiri pare naslovov enega pogovora prek NAT.

### Naprej

[P5](<../originals/Komunikacijski sistemi/1 Predavanja/08 P5 - Internetne komunikacije - transport po internetnih omrežjih.pdf>) str. 2 do 6, 13, 15 (označeno Pomni), str. 7 za vrata. [P4](<../originals/Komunikacijski sistemi/1 Predavanja/07 P4 - Internetne komunikacije - omrežja z IP.pdf>) str. 30 do 32 za NAT. Pokrij desno stran tabele na P5 str. 15 in jo izpolni na pamet.

---

## L8 (11. januar): dB in dBm brez kalkulatorja

**V enem stavku:** moči v radijski tehniki segajo od tisočev vatov do milijoninke milijoninke vata, decibeli pa ta grda množenja spremenijo v seštevanje majhnih števil.

Na prosojnicah za vaje piše naravnost: »Računanje brez pomočnikov (na vajah, na izpitu)«, torej brez kalkulatorja, tudi na izpitu (Vaja 8 avditorna str. 10). Na vsaki strani lista za vajo so tri take naloge.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **moč** | power | energija na sekundo, v vatih (W) |
| **decibel (dB)** | decibel | kolikokrat močnejše ali šibkejše. Razmerje, ne moč |
| **dBm** | dBm | prava moč, primerjana z 1 mW |
| **ojačanje, slabljenje** | gain, attenuation | močnejše, šibkejše |
| **dobitek antene (dBi)** | antenna gain | kako dobro antena usmeri moč v eno smer |
| **nosilna frekvenca** | carrier frequency | radijska frekvenca, ki nosi tvoje podatke |
| **valovna dolžina** | wavelength | dolžina enega vala, v metrih |

### Zamisel

Dovolj sta dve pravili:

| Sprememba | Moč |
|---|---|
| **+10 dB** | × 10 |
| **−10 dB** | ÷ 10 |
| **+3 dB** | × 2 |
| **−3 dB** | ÷ 2 |

Seštevanje dB pomeni množenje. Torej +26 dB = +10 +10 +3 +3 pomeni $10 \cdot 10 \cdot 2 \cdot 2 = 400$-krat.

**dBm ima stalno izhodišče: 0 dBm = 1 mW.** Od tam hodiš gor in dol:

```text
dBm    30    20    10     0    -10   -20   -30   -40   -50   -60   -70   -80   -90  -100
       1 W  100   10     1    0.1   0.01   1    100   10     1    100   10     1    0.1
            mW    mW     mW   mW    mW     uW   nW    nW     nW   pW    pW     pW   pW
```

Na vsakih 30 dB navzdol se zamenja enota: mW (0), µW (−30), nW (−60), pW (−90). Na izpitu to črto nariši pred vsem drugim. Od zgoraj: $1\text{ W} = 1000\text{ mW}$, $1\text{ mW} = 1000$ µW, $1$ µW $= 1000\text{ nW}$, $1\text{ nW} = 1000\text{ pW}$.

**Poljubna zadnja števka iz desetic in trojk.** Vse lahko sestaviš, a to tabelo se splača naučiti:

| dB nad desetico | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| sestavljeno kot | 10−9 | 12−10 | 3 | 10−6 | 15−10 | 6 | 10−3 | 18−10 | 9 |
| **krat** | **1.25** | **1.6** | **2** | **2.5** | **3.2** | **4** | **5** | **6.4** | **8** |
| točno | 1.26 | 1.58 | 2.00 | 2.51 | 3.16 | 3.98 | 5.01 | 6.31 | 7.94 |

Majhne razlike niso težava. Na prosojnicah piše **dopustni približki**.

**Kaj smeš seštevati:**

| Račun | Rezultat |
|---|---|
| dBm + dB, dBm − dB | dBm (moč, ki je postala močnejša ali šibkejša) |
| dBm − dBm | dB (kolikokrat močnejše) |
| dBm + dBm | nima smisla, tega ne delaj |

Formula v ozadju, če te vprašajo: $P_{dBm} = 10 \cdot \log_{10}(P / 1\text{ mW})$. Tu $\log_{10}(x)$ sprašuje »10 na katero potenco da $x$?«, zato je za 1000 mW enak 3 in dobiš 30 dBm.

### Rešimo skupaj: čisto lahek primer

**−50 dBm v vatih** (Vaja 8 avditorna str. 12). Začni pri 0 dBm = 1 mW in pojdi za pet desetic navzdol.

1. −30 dBm: 1 mW ÷ 1000 = 1 µW.
2. −40 dBm: 1 µW ÷ 10 = 100 nW.
3. −50 dBm: 100 nW ÷ 10 = **10 nW**.

**27 dBm v vatih.** $27 = 30 - 3$. 30 dBm je 1 W, −3 dB pa je polovica: **0.5 W**.

### Rešimo skupaj: izpitna raven

**Cela prva stran lista za vajo** (Primeri nalog str. 1).

**1. Pretvori −90 dBm.** To je okroglo število: tri skupine po 30 pod 1 mW, torej mW, µW, nW, pW: **1 pW**.

**2. Signal z −57 dBm se poveča za 39 dB. Koliko vatov je to?**

1. Najprej seštej: $-57 + 39 = -18$ dBm. Še vedno moč, še vedno dBm.
2. Pojdi na okroglo število **pod tem**: −20 dBm. Od −20 do −18 je +2 dB.
3. −20 dBm = 1 mW ÷ 100 = 0.01 mW = 10 µW.
4. +2 dB pomeni × 1.6 (iz tabele). $10 \cdot 1.6 =$ **16 µW**.
5. Brez tabele: $-18 = -30 + 12$. −30 dBm je 1 µW, 12 dB pa so štiri trojke: $2 \cdot 2 \cdot 2 \cdot 2 = 16$. Spet 16 µW. (Točno: 15.85 µW.)

**3. Prvi signal −82 dBm, drugi −56 dBm. Kolikokrat je močnejši večji od šibkejšega?**

1. Močnejši je tisti, ki je bliže ničli: −56.
2. Razlika: $-56 - (-82) = 26$ **dB**. Razlika dveh dBm je v dB.
3. $26 = 20 + 6$: $100 \cdot 4 =$ **400-krat**. (Točno: 398.)

**B. Še dve vprašanji z vaj.**

*−92 dBm okrepimo 64-krat. Koliko je to?* (str. 14) 64 je $2^6$, torej šestkrat po 3 dB = 18 dB. $-92 + 18 = -74$ dBm. $-74 = -80 + 6$: 10 pW krat 4 = **40 pW**.

*Kolikokrat je 1 dB?* (str. 15) $1 = 10 - 9$: $10 / 8 =$ **1.25-krat**.

**C. Friis: kaj se zgodi, ko se oddaljiš?** (P6a str. 27)

```math
P_{sprejemna} = G_{oddajni} \cdot G_{sprejemni} \cdot \left(\frac{c}{4\pi \cdot f \cdot r}\right)^2 \cdot P_{oddajna}
```

$P$ so moči (W), $G$ dobitki anten (brez enote), $c$ svetlobna hitrost ($3 \cdot 10^8$ m/s), $f$ nosilna frekvenca (Hz) in $r$ razdalja (m). Večinoma potrebuješ samo učinek **kvadrata**:

- Dvakratna razdalja: moč pade na $1/2^2 = 1/4$, to je −6 dB.
- Dvakratna frekvenca: prav tako 1/4, −6 dB.
- Želiš 4-krat večjo razdaljo? Potem potrebuješ $4^2 = 16$-krat večjo moč.

Valovna dolžina je $\lambda = c / f$. Za Wi-Fi pri 2.4 GHz: $(3 \cdot 10^8) / (2.4 \cdot 10^9) = 0.125$ m = 12.5 cm.

### Zdaj ti

Trije celi sklopi z lista za vajo. Najprej nariši črto.

1. **str. 2:** (a) 30 dBm v W. (b) −87 dBm, močnejši za 20 dB. (c) −97 dBm in −80 dBm, kolikokrat?
2. **str. 4:** (a) −70 dBm. (b) −83 dBm, močnejši za 17 dB. (c) −68 dBm in −35 dBm.
3. **str. 5:** (a) −10 dBm. (b) −85 dBm, močnejši za 13 dB. (c) −105 dBm in −42 dBm.

<details>
<summary>Rešitve</summary>

1. (a) 1 W. (b) −67 dBm = −70 + 3: 100 pW · 2 = 200 pW (0.2 nW). (c) 17 dB = 20 − 3: 100 / 2 = 50-krat.
2. (a) 100 pW (0.1 nW). (b) −66 dBm = −60 − 6: 1 nW / 4 = 250 pW. (c) 33 dB = 30 + 3: 2000-krat.
3. (a) 0.1 mW (100 µW). (b) −72 dBm = −80 + 8: 10 pW · 6.4 = 64 pW. Druga pot, −60 − 12: 1 nW / 16 = 62.5 pW. Oboje je v redu (točno 63.1). (c) 63 dB = 60 + 3: 2 000 000-krat.

</details>

### Se zatika?

- **−80 se zdi močnejše od −50.** Pri negativnih številih je večje tisto, ki je bliže ničli. −50 dBm je 1000-krat močnejše od −80 dBm.
- **Odgovor pri nalogi 3 je v dBm.** Razlika dveh dBm je v dB, potem pa jo moraš še pretvoriti v »krat«.
- **Prištevaš 3 dB in prišteješ 2.** +3 dB pomeni **krat** 2.
- **Negativen dBm ni negativna moč.** Pomeni samo, da je moč manjša od 1 mW.

### Kdaj je lekcija končana

Ko eno stran lista (tri naloge) brez kalkulatorja rešiš v manj kot 5 minutah in so vse enote pravilne.

### Naprej

[Primeri nalog dB in dBm](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 8 - Primeri nalog dB in dBm.pdf>) str. 6 do 10, eno stran naenkrat. Točni rezultati za preverjanje str. 6: 10 pW, 12.6 nW, 398 000-krat. Potem [P6a](<../originals/Komunikacijski sistemi/1 Predavanja/10 P6a - Osnove brezžičnih komunikacij.pdf>) str. 8, 18, 27, 28, 29 (označeno Pomni) in str. 9, 10 in 12 za dB. [Vaja 8 avditorna](<../originals/Komunikacijski sistemi/2 Vaje/14 Vaja 8 - Avditorna - Mobilne Komunikacije.pdf>) na str. 12 do 16 pokaže narisane črte. Na voljo je tudi [navodilo za AI-tutorja za dB](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 8 - AI tutor za dB, dBm in pretvorbe moči (brez kalkulatorja).md>). Pripravili so ga pri predmetu, prilepiš pa ga v klepet z umetno inteligenco.

---

## L9 (13. januar): Wi-Fi

**V enem stavku:** Wi-Fi je Ethernet brez kabla, in ker si vsi delijo isti zrak, so pomembna vprašanja, na katerem kanalu si, kdo govori kdaj in kdo sme noter.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **dostopovna točka** | access point (AP) | škatla, ki brezžične naprave poveže z žičnim omrežjem |
| **ponavljalnik** | repeater | sprejme in znova odda, za večji doseg |
| **most** | bridge | brezžična povezava točka-točka med dvema omrežjema |
| **ime omrežja, SSID** | SSID | ime, ki ga vidiš na seznamu |
| **kanal** | channel | rezina frekvenc, ki jo uporablja AP |
| **šifriranje** | encryption | podatki postanejo neberljivi za druge |
| **avtentikacija** | authentication | preverjanje, kdo si |
| **sodostop** | shared access | kako si več uporabnikov deli en kanal |

### Zamisel

**Kanali na 2.4 GHz.** V Sloveniji je 13 kanalov. Njihova središča so narazen samo 5 MHz, vsak kanal pa je širok 20 MHz. Zato se sosednji prekrivajo:

```math
f_{center} = 2407 + 5 \cdot n \quad \text{MHz} \qquad (n = 1 \ldots 13)
```

Dva kanala se ne motita, kadar sta njuni središči vsaj 20 MHz narazen, torej vsaj 4 številke narazen. Od tod priporočena nabora na P6b str. 11: **1, 6, 11** ali **1, 5, 9, 13**.

| | 2.4 GHz | 5 GHz |
|---|---|---|
| Doseg, stene | bolje | slabše |
| Prost prostor | malo, gneča | veliko več |
| Širina kanala | priporočeno 20 MHz | 20, 40, 80, 160 MHz |
| Pazi na | prekrivanje kanalov | vremenski radar (120, 124, 128) |

**Generacije** (P6b str. 6):

| Ime | Standard | Pasovi (GHz) | Največji kanal (MHz) | Največja hitrost na prosojnici |
|---|---|---|---|---|
| Wi-Fi 4 | 802.11n | 2.4, 5 | 40 | 600 Mbit/s |
| Wi-Fi 5 | 802.11ac | 5 | 160 | 3.5 Gbit/s |
| Wi-Fi 6 | 802.11ax | 2.4, 5 | 160 | 9.6 Gbit/s |
| Wi-Fi 7 | 802.11be | 2.4, 5, 6 | 320 | 46 Gbit/s |

**Varnost, od najslabše do najboljše:** odprto omrežje, **WEP** (razbit v nekaj minutah), **WPA** (TKIP), **WPA2** (AES), **WPA3** (SAE, teže ga je uganiti s slovarjem). TKIP, AES in SAE so samo imena metod v ozadju, ni ti treba vedeti, kako delujejo. Doma uporabljaš eno skupno geslo (**PSK**). V službi ali na omrežju Eduroam ima vsak svojo prijavo, preveri jo strežnik **RADIUS** (**802.1x**). Skrivanje imena SSID in filtriranje naslovov MAC nista prava zaščita, ker je oboje mogoče prebrati ali prekopirati iz zraka.

**OFDM in OFDMA.** Ena črka, velika razlika:

- **OFDM** razdeli kanal na veliko majhnih podnosilcev (**podkanali**) in **en uporabnik** dobi vse. To je način oddajanja. Wi-Fi 4 in 5.
- **OFDMA** da **različnim uporabnikom** različne podnosilce ob istem času. To je način deljenja (**sodostop**). Wi-Fi 6, 4G, 5G.

Naprave Wi-Fi se tudi izmenjujejo, in to tako, da najprej poslušajo: če je zrak prost, oddajajo, sicer počakajo naključen čas. To je **CSMA/CA**. Z OFDMA lahko namesto tega vrstni red načrtuje dostopovna točka ([učbenik](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) str. 151 in 152, ni na prosojnicah).

### Rešimo skupaj: čisto lahek primer

Ali se kanala 1 in 3 prekrivata?

1. Središče kanala 1: $2407 + 5 \cdot 1 = 2412$ MHz. Sega 10 MHz na vsako stran: od 2402 do 2422.
2. Središče kanala 3: $2407 + 5 \cdot 3 = 2422$ MHz. Sega od 2412 do 2432.
3. Od 2412 do 2422 sta prisotna oba. **Da, prekrivata se.**

### Rešimo skupaj: izpitna raven

**Postavi domače omrežje.** Telefon pokaže močna soseda na kanalih 1 in 6 ter šibkega na 11. (a) Kateri kanal izbereš na 2.4 GHz? (b) Kakšno širino? (c) Katero zaščito? (d) AP oddaja 100 mW. Zapiši v dBm. (e) Telefon sprejema −67 dBm. Kolikokrat šibkeje je to?

1. (a) **Kanal 11.** Ne prekriva se s kanaloma 1 in 6, signal, ki je že tam, pa je šibek. Ne izbiraj 3 ali 8 »vmes«: tam motiš kar dve omrežji hkrati.
2. (b) **20 MHz.** Kanal s 40 MHz zasede približno polovico celega pasu ($40 / 83.5 = 48\,\%$).
3. (c) **WPA3** ali **WPA2-PSK z AES**, če stare naprave ne zmorejo WPA3, z dolgim geslom. Zamenjaj tudi skrbniško geslo usmerjevalnika.
4. (d) $100$ mW je $10 \cdot 10$-krat 1 mW, torej $10 + 10 =$ **20 dBm**.
5. (e) Izguba je $20 - (-67) = 87$ dB. $87 = 90 - 3$: $10^9 / 2 =$ **500 milijonkrat šibkeje**. In vseeno deluje. Zato uporabljamo dB.

### Zdaj ti

1. Poišči središče kanala 6 in njegova robova. Ali se kanal 3 prekriva z njim?
2. Razvrsti od najšibkejše do najmočnejše zaščite: WPA2-AES, WEP, WPA3, WPA-TKIP. Kakšna je razlika med PSK in 802.1x?
3. V spalnici imaš −70 dBm, v dnevni sobi −55 dBm. Kolikokrat močnejši je signal v dnevni sobi? Razdaljo do AP podvojiš (brez sten). Koliko dB izgubiš?

<details>
<summary>Rešitve</summary>

1. $2407 + 30 = 2437$ MHz, od 2427 do 2447. Kanal 3 sega od 2412 do 2432, zato imata skupno območje od 2427 do 2432. Da, prekrivata se.
2. WEP, WPA-TKIP, WPA2-AES, WPA3. PSK je eno geslo za vse (doma). Pri 802.1x ima vsak uporabnik svojo prijavo, preveri jo strežnik RADIUS (podjetje, Eduroam).
3. 15 dB = pet trojk: $2^5 = 32$-krat. Podvojena razdalja: četrtina moči, −6 dB (Friis, L8).

</details>

### Se zatika?

- **»Wi-Fi« ni okrajšava za nič.** Tako piše na P6b str. 5: to je tržno ime.
- **Hitrost na škatli ni tvoja hitrost.** To je največja možna hitrost za AP, ki si jo delijo vsi uporabniki, v popolnih razmerah.
- **OFDM = OFDMA?** Črka A pomeni dostop (angl. access): veliko uporabnikov.
- **Domači usmerjevalnik je ena škatla z več nalogami:** usmerjevalnik z NAT in DHCP, stikalo in dostopovna točka (P6b str. 8).

### Kdaj je lekcija končana

Ko s številkami utemeljiš, zakaj so 1, 6, 11 dobra izbira, in OFDM ter OFDMA razložiš vsakega z enim stavkom.

### Naprej

[P6b](<../originals/Komunikacijski sistemi/1 Predavanja/11 P6b - Wi-Fi.pdf>) str. 7, 11, 18, 20, 21 (označeno Pomni) in str. 6, 8, 15, 16, 19. Potem izpolni tabelo v [Vaji 7](<../originals/Komunikacijski sistemi/2 Vaje/11 Vaja 7 - Brezžične komunikacije Wi-Fi.pdf>) str. 1.

---

## L10 (14. januar): mobilna omrežja in 5G

**V enem stavku:** mobilno omrežje pokrije državo z veliko majhnimi radijskimi celicami, za njimi pa jedro omrežja ve, kdo si in kje si, ter prenaša tvoje podatke v internet.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **bazna postaja** | base station | stolp z antenami, s katerim se pogovarja tvoj telefon |
| **celica** | cell | območje, ki ga pokriva ena bazna postaja |
| **pouporaba frekvenc** | frequency reuse | ista frekvenca še enkrat v dovolj oddaljeni celici |
| **predaja, handover** | handover | prehod v drugo celico brez prekinitve klica |
| **jedro** | core | osrednji del s krmilnimi funkcijami |
| **uporabniška, kontrolna, storitvena raven** | user plane, control plane, service plane | tvoji podatki, upravljanje, storitve |
| **rezinjenje omrežja** | network slicing | več navideznih omrežij na isti opremi |
| **zakasnitev, latenca** | delay | koliko časa potrebuje paket |

### Zamisel

**Zakaj celice?** Država proda le malo frekvenc. En velikanski stolp bi jih moral razdeliti med vse uporabnike. Veliko majhnih celic lahko iste frekvence uporablja vedno znova. Manjše celice pomenijo več kapacitete na isti površini. Pravilo na P7 str. 29: celici z isto frekvenco morata biti na razdalji $d > 2r$, kjer je $r$ polmer celice.

**Generacije, na kratko** (P7 str. 5): 1G govor. 2G govor, SMS, malo podatkov. 3G več podatkov. 4G vse prek IP, hitri podatki. 5G zelo hitri podatki in veliko povezanih stvari.

**Kaj želi 5G** (P9b str. 41):

| | Za kaj | Ključna številka |
|---|---|---|
| **eMBB** | hiter internet, video | največ 20 Gbit/s |
| **mMTC** | zelo veliko majhnih senzorjev | do 1 milijon naprav na km² na sliki, 200 000 v besedilu iste prosojnice |
| **URLLC** | roboti, vozila | pod 1 ms po zraku, 99.999 % zanesljivost |

**Jedro 5G** je ekipa programov (**omrežne funkcije**) na običajnih strežnikih:

| Funkcija | Poklic iz vsakdana | Kaj dela |
|---|---|---|
| **AMF** | recepcija | dostop, prijava, mobilnost |
| **AUSF** | preverjanje osebne izkaznice | avtentikacija |
| **UDM** | kartoteka strank | podatki o naročnikih |
| **SMF** | načrtovalec | vzpostavi podatkovno sejo (**PDU Session**), dodeli naslov IP, krmili UPF |
| **PCF** | pravilnik | QoS (kakovost storitve: kdo dobi koliko in kako hitro), omejitve, obračunavanje |
| **UPF** | dostavni kombi | **edina prenaša tvoje podatke** |

**NSA ali SA?** **NSA** (non-standalone): radijski del 5G, a še vedno jedro 4G. **SA** (standalone): radijski del 5G in jedro 5G. Samo SA ti da vse, na primer rezinjenje.

**Deljenje radijskega prostora:** 4G in 5G uporabljata OFDMA (L9). 2G je najprej delil po frekvenci in prostoru (celice), potem po časovnih rezinah (TDM).

### Rešimo skupaj: čisto lahek primer

Vklopiš telefon in odpreš spletno stran. Kdo dela in v kakšnem vrstnem redu?

1. Telefon poišče bazno postajo (5G NR, radijski del).
2. **AMF** sprejme prijavo. **AUSF** preveri, kdo si, s podatki iz **UDM**.
3. **SMF** vzpostavi sejo PDU in telefonu dodeli naslov IP. **PCF** mu pove pravila tvoje naročnine.
4. Tvoji podatki gredo: telefon, bazna postaja, **UPF**, internet. AMF in SMF jih nikoli ne vidita.

### Rešimo skupaj: izpitna raven

**700 MHz ali 3500 MHz?** Operater ima 10 MHz pasovne širine pri 700 MHz in 140 MHz pri 3500 MHz (podobne številke, kot jih ima Telekom Slovenije na P7 str. 38). Isti stolp, ista moč, iste antene, ista razdalja. Pri 3500 MHz ima telefon $S/N = 15$. Primerjaj sprejeto moč in kapaciteto.

1. Friis: sprejeta moč pada s kvadratom frekvence. Razmerje frekvenc: $3500 / 700 = 5$. Torej je pri 700 MHz signal $5^2 = 25$-krat močnejši.
2. V dB: $25 = 100 / 4$, torej $20 - 6 =$ **14 dB** močnejši.
3. Ob enakem šumu je pri 700 MHz $S/N = 15 \cdot 25 = 375$.
4. Kapaciteta pri 3500 MHz: $C = 140 \cdot \log_2(16) = 140 \cdot 4 =$ **560 Mbit/s**.
5. Kapaciteta pri 700 MHz: $C = 10 \cdot \log_2(376)$. $2^8 = 256$ in $2^9 = 512$, zato je logaritem med 8 in 9 (točno 8.55). $C \approx$ **86 Mbit/s**.
6. Sklep z besedami: nizka frekvenca seže dlje in gre bolje skozi stene, zato potrebuješ manj stolpov. Visoka frekvenca ima veliko več pasovne širine, zato da več kapacitete tam, kjer je veliko ljudi. Operaterji uporabljajo obe. Točno tako razlaga P6a str. 29.

(To je poenostavljeno: s pasovno širino raste tudi šum. Sklep je enak.)

**Signal tvojega telefona:** −53 dBm. $-53 = -50 - 3$: 10 nW / 2 = **5 nW**. Po tabeli v Vaji 8 str. 2 je to »zelo dober« signal (−65 dBm ali več).

### Zdaj ti

1. Katera funkcija: (a) telefonu dodeli naslov IP, (b) prenaša video, (c) hrani podatke o tvoji naročnini, (d) skrbi za prehod v drugo celico?
2. Na mestu A izmeriš −65 dBm, na mestu C −95 dBm. Kolikokrat močnejši je A? Za GSM telefon pokaže ASU = 10 (ASU je telefonova lastna številka za moč signala). Koliko dBm je to? ($P = 2 \cdot ASU - 113$, Vaja 8 avditorna str. 7.)
3. Celice imajo polmer 500 m. Kako daleč narazen morata biti celici z isto frekvenco? Kaj pridobiš in kaj plačaš, če celice pomanjšaš?

<details>
<summary>Rešitve</summary>

1. (a) SMF, (b) UPF, (c) UDM, (d) AMF.
2. 30 dB = 1000-krat. $2 \cdot 10 - 113 = -93$ dBm.
3. Več kot $2 \cdot 500 = 1000$ m. Pridobiš kapaciteto (frekvence se uporabijo večkrat, na celico je manj uporabnikov). Plačaš z več baznimi postajami in več predajami.

</details>

### Se zatika?

- **Preveč kratic.** Za pozitivno oceno potrebuješ AMF, SMF, UPF, UDM, PCF: tiste, ki jim P7 str. 18 pravi »bistvene«.
- **»Višja frekvenca pomeni hitreje.«** Ne sama po sebi. Hitreje je zato, ker je tam zgoraj na voljo več pasovne širine.
- **Najbližja postaja ni vedno tvoja.** Lahko je polna, lahko jo kaj zakriva ali pa je od drugega operaterja.

### Kdaj je lekcija končana

Ko narišeš telefon, bazno postajo, AMF, SMF, UPF in internet ter z dvema barvama pokažeš, kje gre signalizacija in kje podatki.

### Naprej

[P7](<../originals/Komunikacijski sistemi/1 Predavanja/12 P7 - Mobilne komunikacije.pdf>) str. 7, 24, 28, 29 (označeno Pomni) in str. 16 do 18, 26 in 35. Potem vprašanja v [Vaji 8](<../originals/Komunikacijski sistemi/2 Vaje/13 Vaja 8 - Mobilne Komunikacije.pdf>) str. 2 in 4. [P8c](<../originals/Komunikacijski sistemi/1 Predavanja/15 P8c - Vabljeno predavanje Miha King - 5G skozi oči mobilnega operaterja - Telekom Slovenije.pdf>) str. 4, 21 in 30 preleti samo, če imaš čas.

---

## L11 (16. januar): aplikacije in DNS

**V enem stavku:** programi na internetu delujejo z vprašanji in odgovori (odjemalec in strežnik), DNS pa je telefonski imenik, ki ime, kot je www.ltfe.org, spremeni v naslov IP.

Imaš 90 minut: 50 za to lekcijo, potem 20 za eno stran IP in eno stran dB, nato 20 za teoretična vprašanja iz [načrta](PLAN.md#theory-questions).

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **odjemalec, strežnik** | client, server | sprašuje, odgovarja |
| **zahteva (zahtevek), odgovor** | request, response | dve sporočili |
| **domensko ime** | domain name | ime, ki ga ljudje znamo prebrati |
| **vrhnja domena (TLD)** | top-level domain | zadnji del: .si, .com |
| **lokalni strežnik DNS** | resolver | sprašuje naokoli v tvojem imenu |
| **korenski strežnik** | root server | vrh drevesa |
| **pooblaščeni strežnik** | authoritative server | ima pravi zapis |
| **predpomnilnik** | cache | odgovori, shranjeni za nekaj časa |

### Zamisel

**Odjemalec in strežnik.** Odjemalec začne, strežnik čaka in odgovarja veliko odjemalcem. Obliko sporočil določa **protokol**, običajno zapisan v dokumentu RFC. Druga možnost je **peer-to-peer**, kjer osrednjega strežnika ni.

| Protokol | Za kaj | Vrata |
|---|---|---|
| HTTP, HTTPS | splet | 80, 443 |
| SSH | šifrirana ukazna vrstica na drugem računalniku | 22 |
| SMTP | **pošiljanje** pošte in prenos med poštnimi strežniki | 25, 587 |
| IMAP | **branje** pošte, usklajeno na vseh tvojih napravah | (ni na prosojnicah) |
| DNS | iz imena v naslov IP | 53 prek UDP (na listu za vajo je prazno polje zate) |
| DHCP | nastavitve IP | (ni na prosojnicah) |

**Ime beremo z desne.** `www.ltfe.org`: **org** je TLD, **ltfe** je domena druge ravni (**SLD**), **www** je naprava (host). Celo ime je **FQDN** (polno domensko ime). TLD so treh vrst: **gTLD** (.com, .org), **ccTLD** za države (.si, .at) in novi (.info, .biz).

**DNS je razporejen po veliko strežnikih** (»nihče ne pozna vsakogar«), zato ni enojne točke odpovedi:

```mermaid
sequenceDiagram
    participant B as Brskalnik
    participant L as Lokalni DNS
    participant K as Korenski
    participant T as TLD .si
    participant P as Pooblaščeni primer.si
    B->>L: 1. www.primer.si?
    L->>K: 2. www.primer.si?
    K->>L: 3. vprašaj strežnike za .si
    L->>T: 4. www.primer.si?
    T->>L: 5. vprašaj strežnik za primer.si
    L->>P: 6. www.primer.si?
    P->>L: 7. tu je naslov IP
    L->>B: 8. tu je naslov IP
```

Pravi odgovor je samo korak 7. Korenski strežnik in strežnik TLD povesta samo, koga vprašati naslednjega. Lokalni strežnik potem odgovor hrani toliko časa, kolikor določa **TTL**.

### Rešimo skupaj: čisto lahek primer

Poimenuj dele imena `vaje.ltfe.org` in povej, kateri strežnik ve kaj.

1. Z desne: **org** = TLD (vrhnja domena). Korenski strežniki vedo, kdo skrbi za .org.
2. **ltfe** = domena druge ravni. Strežniki za .org vedo, kateri strežnik je odgovoren za ltfe.org.
3. **vaje** = naprava (host). Njen naslov IP pozna pooblaščeni strežnik za ltfe.org.

### Rešimo skupaj: izpitna raven

**Kaj se zgodi od trenutka, ko vpišeš http://www.primer.si, do trenutka, ko vidiš stran?** Tvoj prenosnik se je pravkar povezal v domači Wi-Fi. To eno vprašanje poveže L4 do L11. Odgovor napiši kot oštevilčen seznam.

1. **DHCP:** discover, offer, request, ACK. Prenosnik ima zdaj naslov IP (recimo 192.168.1.77), masko /24, privzeti prehod 192.168.1.1 in strežnik DNS.
2. **DNS:** brskalnik potrebuje naslov IP za www.primer.si. Vprašanje gre na lokalni strežnik DNS, vrata 53, UDP. Prvič: koraki od 1 do 8 na sliki.
3. **Lokalno ali oddaljeno?** IP strežnika ni v 192.168.1.0/24, zato gre paket na privzeti prehod.
4. **ARP:** »kdo ima 192.168.1.1?« Odgovor je naslov MAC usmerjevalnika. (V resnici se to zgodi pred korakom 2: tudi vprašanje DNS potuje v okviru in potrebuje naslov MAC.)
5. **TCP:** SYN, SYN + ACK, ACK s strežnikom na vratih 80.
6. **HTTP:** brskalnik pošlje `GET / HTTP/1.1`. Gnezdenje: HTTP v TCP, ta v IP, ta v okviru.
7. **NAT:** domači usmerjevalnik izvor 192.168.1.77 zamenja s svojim javnim naslovom in si to zapiše v tabelo.
8. Usmerjevalniki na poti preberejo ciljni naslov IP in paket pošljejo naprej.
9. Strežnik odgovori `200 OK` z vsebino HTML. Tabela NAT poskrbi, da pride nazaj do tebe.
10. Brskalnik nariše stran in zahteva še slike, vsako z novo zahtevo.

Drugi obisk: korak 1 je že opravljen, na korak 2 odgovori predpomnilnik, zato gre hitreje.

### Zdaj ti

1. Poveži: branje pošte na dveh napravah, pošiljanje pošte, oddaljena ukazna vrstica, šifriran splet. Napiši protokol in vrata, kjer jih poznaš.
2. Nekdo je prek tvojega lokalnega strežnika DNS že obiskal www.primer.si. Zdaj ti sprašuješ za **mail**.primer.si. Katere strežnike mora lokalni še vprašati?
3. `ping 8.8.8.8` deluje, `ping rtvslo.si` pa pravi, da naprave ne najde. Kaj je pokvarjeno? Kateri ukaz poskusiš potem?

<details>
<summary>Rešitve</summary>

1. IMAP. SMTP (25, 587). SSH (22). HTTPS (443).
2. Samo pooblaščeni strežnik za primer.si. Kdo skrbi za .si in za primer.si, je še v predpomnilniku (če TTL še ni potekel).
3. Omrežje deluje, ker 8.8.8.8 odgovarja. Imena ne delujejo, zato je težava v DNS. Strežnik DNS preveri z `ipconfig /all` in poskusi `nslookup rtvslo.si`.

</details>

### Se zatika?

- **Lokalni strežnik DNS ni pooblaščeni.** Lokalni pomeni »tisti, ki sprašuje namesto tebe«.
- **TTL ima dva pomena.** V DNS je to, kako dolgo se sme odgovor hraniti (čas). V paketu IP je to, koliko usmerjevalnikov sme paket še prečkati (število skokov). Na to opozarja Vaja 9 str. 4.
- **DNSSEC ni šifriranje.** DNSSEC dokaže, da je odgovor pristen. **DoH** in **DoT** skrijeta tvoja vprašanja.
- **SMTP ali IMAP?** S kot »sending«, pošiljanje.

### Kdaj je lekcija končana

Ko brez gledanja narišeš osem korakov DNS in v dveh minutah na glas poveš zgodbo v desetih korakih.

### Naprej

[P8a](<../originals/Komunikacijski sistemi/1 Predavanja/13 P8a - Internetne aplikacije in protokoli.pdf>) str. 4, 5, 6 (označeno Pomni) in 7. [P8b](<../originals/Komunikacijski sistemi/1 Predavanja/14 P8b - DNS.pdf>) str. 3, 5, 7 (označeno Pomni), 4 in 9. Potem odgovori na vprašanja v [Vaji 9](<../originals/Komunikacijski sistemi/2 Vaje/17 Vaja 9 - PiholeDNS.pdf>) str. 1, 2 in 4.

---

## L12 (18. januar): splet, IoT, oblak, žični dostop

**V enem stavku:** štiri kratka predavanja o tem, kar teče nad omrežjem: spletne strani, majhne pametne naprave, najeti računalniki in kabel, ki internet pripelje do tvoje hiše.

Po izpitu iz Matematike III imaš 3 ure, zato najprej jej in se spočij. Štirje deli po 40 minut s 5-minutnimi odmori. Če je energije malo, dela A in C predelaj temeljito, B in D pa samo preleti. To je večinoma teorija, računov je zelo malo.

### Izrazi

| Izraz | Angleško | Pomen |
|---|---|---|
| **vir** | resource | vse, kar ima URL: stran, slika, podatki |
| **statusna koda** | status code | število v odgovoru: 200, 404 |
| **dinamična stran** | dynamic page | za vsako zahtevo narejena na novo |
| **tipalo (senzor), aktuator** | sensor, actuator | meri, nekaj naredi |
| **objavljanje, naročanje** | publish, subscribe | pošlji v temo, poslušaj temo |
| **virtualni strežnik (VM)** | virtual machine | cel računalnik, ki ga posnema programska oprema |
| **kontejner** | container | ena zapakirana aplikacija, sistem si deli z drugimi |
| **bakrena parica** | copper pair | stara telefonska linija |
| **optični delilnik** | splitter | svetlobo brez napajanja razdeli na veliko domov |

### Del A: splet (P9a)

**URL:** kako, kje, kaj.

```text
http://  vaje.ltfe.org  :80    /echo.php   ?ime=Jaka&faks=fe
protokol domensko ime   vrata  pot in vir  parametri
```

**HTTP** so vprašanja in odgovori prek TCP. Je **brez stanja** (angl. **stateless**): po vsakem odgovoru te pozabi, zato mora za stvari, kot je prijava, poskrbeti programer.

| | **GET** | **POST** |
|---|---|---|
| Za kaj | pridobivanje nečesa | pošiljanje nečesa (obrazci, nalaganje datotek) |
| Parametri | v URL, vsi jih vidijo | v telesu |
| Telo | nima | ima, s Content-Length |

| Koda | Pomen | Primer |
|---|---|---|
| 2xx | uspeh | 200 OK |
| 3xx | pojdi drugam | 301 Moved Permanently |
| 4xx | **tvoja** napaka (odjemalec) | 403 Forbidden, 404 Not Found |
| 5xx | napaka **strežnika** | 500 |

**HTTPS** je isti HTTP, le da je med HTTP in TCP še **TLS** (sloj, ki šifrira), na vratih 443. To ni ločen protokol (P9a str. 18).

**Trije jeziki v brskalniku:** HTML je zgradba, CSS videz, JavaScript obnašanje. **HTML ≠ HTTP**: prvi je dokument, drugi ga prenaša.

| | **Strežniška stran (server-side)** | **Odjemalska stran (client-side)** |
|---|---|---|
| Kje teče koda | na strežniku | v brskalniku |
| Primeri | PHP, Python, Java | JavaScript |
| Ali uporabnik vidi kodo? | ne | da |
| Odziv | potrebna je pot do strežnika | takojšen |

**Spletni strežnik** daje strani brskalnikom. **Strežnik API** daje podatke programom, pogosto v obliki JSON (preprost besedilni zapis podatkov).

### Del B: internet stvari (P9b)

Senzorji so majhni, poceni, na eni bateriji zdržijo leta in pošljejo le nekaj bajtov. Zato je običajna tehnologija pretežka. Potrebujejo druge radijske tehnologije in druge protokole.

| Radijska tehnologija | Doseg | Opombe |
|---|---|---|
| Bluetooth, ZigBee | okoli 10 m | osebno omrežje (PAN) |
| **LoRaWAN** | 2 do 15 km | prosti pas ISM (licence ne potrebuje nihče), 1 % duty cycle (oddajaš lahko 1 % časa) |
| **NB-IoT, LTE-M** | mobilno omrežje | licenčne frekvence operaterja (ne piše na prosojnici), dodatek k 4G, kanal 200 kHz za NB-IoT |

| | **MQTT** | **CoAP** |
|---|---|---|
| Model | **objavljanje in naročanje**, prek **brokerja** (posrednik, strežnik na sredini) | zahteva in odgovor, kot majhen HTTP |
| Transport | TCP (ne piše na prosojnici) | UDP |
| Dobro, kadar | iste podatke želi veliko poslušalcev | so naprave zelo šibke |

MQTT QoS: **0** največ enkrat, brez potrditve. **1** vsaj enkrat, zato lahko pride dvakrat. **2** natanko enkrat.

### Del C: oblak (P10a)

»There is no cloud, it's just someone else's computer« (oblaka ni, to je samo računalnik nekoga drugega), piše na skodelici na P10a str. 3. Vprašanje je, **kdo skrbi za kaj**:

| Najameš | Ti skrbiš za | Ponudnik skrbi za | Primer |
|---|---|---|---|
| **IaaS** | operacijski sistem, izvajalno okolje (kar aplikacija potrebuje za delovanje, na primer PHP), aplikacijo, podatke | strojno opremo, virtualizacijo | AWS EC2 |
| **PaaS** | aplikacijo in podatke | vse spodaj | Google App Engine, ThingSpeak |
| **SaaS** | samo svojo uporabo | vse | Google Docs |

Na poti od IaaS do SaaS imaš manj dela in manj nadzora.

**VM ali kontejner?** VM ima svoj cel operacijski sistem in teče na **hipervizorju**, to je program, ki en pravi računalnik razdeli med več VM: težak je, a na njem lahko narediš vse. Kontejner si deli sistem gostitelja in vsebuje eno aplikacijo: lahek in hiter, manj nadzora.

**Kje je?** **Zasebni** oblak (samo tvoj), **javni** (deljen z drugimi), **hibridni** (oboje).

**CDN** hrani kopije vsebine blizu uporabnikov. Je hitrejši, razbremeni glavni strežnik in pomaga proti napadom DDoS (strežnik zasujejo z zahtevami, dokler se ne ustavi).

### Del D: žični dostop (P8d)

| | Medij | Deljen? | Hitrost na prosojnici | Doseg |
|---|---|---|---|---|
| **VDSL2** | bakrena parica | lastna parica | do približno 100 do 300 Mbit/s | 1.5 km |
| **DOCSIS** | koaksialni kabel | deljen | 3.1: do približno 5 do 10 Gbit/s | 1 do 3 km z ojačevalniki |
| **GPON** | eno vlakno za več uporabnikov | deljen | 2.488 navzdol, 1.244 Gbit/s navzgor | do 40 km |
| **FTTH P2P** | lastno vlakno | lasten | 0.1, 1 ali 10 Gbit/s | odvisno od modula |

Baker je z razdaljo počasnejši, motijo pa ga sosedje v istem kablu (**presluh**). Pri GPON gre eno vlakno od **OLT** (operater) do pasivnega delilnika in od tam do največ 64 domov (**ONT**). Navzdol: vsi dobijo vse, šifrirano. Navzgor: domovi oddajajo drug za drugim, vsak v svojem času (**TDMA**).

### Rešimo skupaj: čisto lahek primer

Razstavi `https://vaje.ltfe.org/echo.php?ime=Ana&letnik=2`.

1. **https**: HTTP s TLS, vrata 443 (ne pišejo, ker so privzeta).
2. **vaje.ltfe.org**: domensko ime. DNS ga spremeni v naslov IP.
3. **/echo.php**: pot in vir. Končnica .php pove, da stran nastane na strežniku.
4. Za **?** pridejo parametri, ločeni z **&**: ime = Ana, letnik = 2.
5. Parametri so v URL, zato je metoda **GET**.

### Rešimo skupaj: izpitna raven

**A. Preberi odgovor HTTP** (po vzoru P9a str. 13).

```text
HTTP/1.1 404 Not Found
Server: Apache/2.4.54
Content-Type: text/html; charset=UTF-8
Content-Length: 438

<html> ...
```

1. To je **odgovor**, ker je v prvi vrstici statusna koda. Zahteva se začne z metodo, na primer `GET`.
2. 404 je 4xx: odjemalec je zahteval nekaj, česar ni. Sam strežnik deluje.
3. Vrstice od 2 do 4 so glava. Konča jo prazna vrstica. Potem pride telo.
4. Telo je HTML in ima 438 bajtov, zato vseeno vidiš stran (»ni najdeno«).

**B. Svetloba v omrežju GPON** (P8d str. 21). Laser oddaja 3 dBm. Pot: 20 km vlakna z 0.3 dB na km, en **zvar** 0.1 dB, trije konektorji po 0.2 dB, delilnik z 9.9 dB. Sprejemnik potrebuje vsaj −32 dBm. Ali je dovolj?

1. Vlakno: $20 \cdot 0.3 = 6$ dB.
2. Zvar in konektorji: $0.1 + 3 \cdot 0.2 = 0.7$ dB.
3. Vse skupaj: $6 + 0.7 + 9.9 = 16.6$ dB.
4. Sprejeto: $3 - 16.6 = -13.6$ dBm. Izgube odštejemo. dBm − dB = dBm.
5. $-13.6$ je več kot $-32$, torej da. Rezerva: $-13.6 - (-32) = 18.4$ dB.
6. Koliko izgubi delilnik 1:32? $32 = 2^5$, torej $5 \cdot 3 = 15$ dB (točno: 15.05). Vsaka razpolovitev stane 3 dB.

**C. NB-IoT** (P9b str. 28). 250 kbit/s si deli 100 naprav: $250 / 100 = 2.5$ kbit/s za vsako. V bajtih: $2500 / 8 = 312.5$ B/s. Dovolj za termometer, neuporabno za video.

### Zdaj ti

1. GET ali POST: (a) iskanje na Googlu, (b) pošiljanje gesla, (c) nalaganje fotografije. Kaj ti povesta 301 in 503 že po prvi števki?
2. Podjetje želi poganjati svoj nenavaden program in samo izbrati operacijski sistem, ne želi pa kupiti strežnikov. IaaS, PaaS ali SaaS? In kaj za službeno pošto brez vsakega upravljanja?
3. Delilnik 1:4, 10 km vlakna z 0.3 dB/km, dva konektorja po 0.2 dB, laser oddaja 3 dBm. Kolikšna moč pride na cilj?

<details>
<summary>Rešitve</summary>

1. (a) GET, iskane besede so v URL. (b) POST, da gesla ni v URL (in vedno s HTTPS). (c) POST. 301: pojdi na drug naslov. 503: težava na strežniku.
2. IaaS, ker potrebuje nadzor nad operacijskim sistemom. SaaS.
3. 1:4 sta dve razpolovitvi: 6 dB. Vlakno 3 dB. Konektorja 0.4 dB. Skupaj 9.4 dB. $3 - 9.4 = -6.4$ dBm.

</details>

### Se zatika?

- **»POST je skrit.«** Podatkov samo ni v URL. Brez HTTPS jih lahko prebere vsak na poti.
- **Broker in strežnik.** Pri MQTT se naprave ne pogovarjajo med seboj. Vse gre prek brokerja.
- **G.fast, MSAN, BNG, OMCI** in druge kratice na P8d: za pozitivno oceno potrebuješ baker ali vlakno, lastno ali deljeno, OLT, ONT in delilnik.
- Omejitev pri storitvi **ThingSpeak**: P9b str. 40 pravi 15 s, vaja pravi 30 s. Napiši, od kod je tvoja številka.

### Kdaj je lekcija končana

Ko razstaviš URL, razložiš 200, 301, 404 in 500, narišeš IaaS, PaaS in SaaS kot tabelo, kdo skrbi za kaj, ter razložiš MQTT s tremi besedami: publisher (objavitelj), broker (posrednik), subscriber (naročnik).

### Naprej

[P9a](<../originals/Komunikacijski sistemi/1 Predavanja/17 P9a - Osnove spleta in spletne aplikacije.pdf>) str. 4, 6, 7, 12, 15, 20 do 22, 28, 29, 33 (označeno Pomni) in str. 13, 14, 18. [P10a](<../originals/Komunikacijski sistemi/1 Predavanja/19 P10a - Računalništvo v oblaku.pdf>) str. 3, 6, 12, 14, 16, 17, 22 do 25, 33. [P9b](<../originals/Komunikacijski sistemi/1 Predavanja/18 P9b - IoT.pdf>) str. 4, 22, 25, 26, 28, 41 ter 35 in 36. [P8d](<../originals/Komunikacijski sistemi/1 Predavanja/16 P8d - Vabljeno predvanje Tomislav Goluža - Ožičene širokopasovne tehnologije.pdf>) str. 10, 13, 21, 26. Potem v torek dopoldne poskusni izpit v [načrtu](PLAN.md#mock-exam).
