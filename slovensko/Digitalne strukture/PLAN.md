# Digitalne strukture: začni iz nič, opravi izpit 2. februarja

Pisni izpit: **torek, 2. februar 2027**. Drugi rok: **torek, 9. februar**. Ure in predavalnice v teh datotekah ni, poglej v STUDIS.

Predmet se učiš v desetih blokih po tri ure, od 28. januarja do 1. februarja. Vsak blok ima eno lekcijo v [lekcijah](LESSONS.md) in seznam nalog na tej strani. Urnik za vse predmete je v [dnevnem načrtu](../STUDY.md#day-by-day).

[Kakšen je izpit](#what-the-exam-is) · [Pred 28. januarjem](#before-28-january) · [S čim opraviš](#what-to-pass-with) · [Kaj je odvisno od česa](#what-depends-on-what) · [Prva ura](#your-first-hour) · [Deset blokov](#the-ten-blocks) · [Seznami nalog](#problem-lists) · [Če zaostajaš](#if-you-are-behind) · [Poskusni izpiti](#mock-exams) · [Dan izpita](#exam-day)

**Kratka imena**

| Kratko | Datoteka |
|---|---|
| `Zbirka p29` | stran 29 v datoteki PDF [Zbirka rešenih nalog 2022](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>). Številka, natisnjena na papirju, je za 8 manjša (PDF p29 = natisnjena 21). |
| `1.16`, `D1.9` | številke nalog v Zbirki. `D` pomeni **dodatna naloga**: dan je samo končni odgovor, brez postopka. |
| `AV2 p11` | stran 11 avditorne vaje v mapi [Avditorne 2026-27](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27>) |
| `P7 p12` | stran 12 predavanja 7 v mapi [1 Predavanja](<../originals/Digitalne strukture/1 Predavanja>) |
| `PV p42` | stran 42 [predavanja o VHDL in FPGA](<../originals/Digitalne strukture/1 Predavanja/Načrtovanje in realizacija digitalnih vezij z VHDL-om in FPGA-ji.pdf>) |

Ko bereš formule, odpri PDF in ne besedilne kopije. V besedilnih kopijah manjka črta nad črko, ta črta pa pomeni NE.

## Kakšen je izpit

**Znano, iz gradiv:**

- Pred pisnim izpitom potrebuješ pozitivno oceno laboratorijskih vaj: »Pozitivna ocena laboratorijskih vaj je pogoj za opravljanje pisnega dela izpita.« ([Delovni zvezek](<../originals/Digitalne strukture/2 Vaje/Laboratorijske/DS-Delovni-zvezek-2026.pdf>) p5). Pozitivno pomeni 50 od 100 točk, poleg tega pa moraš imeti vsaj 5 opravljenih vaj.
- Ocena laboratorijskih vaj je **1/3 končne ocene** (AV0 p7).
- **Priprava na izpit je 15. januarja v P1** ([Plan vaj](<../originals/Digitalne strukture/0 Info/Plan vaj 2026-27.pdf>)).

**Ni znano. Tega ne piše nikjer v gradivih:**

- koliko je vprašanj, koliko časa traja in kako so razdeljene točke
- koliko točk potrebuješ, da izpit opraviš
- ali smeš imeti zapiske, list s formulami ali kalkulator
- ali je tudi ustni ali teoretični del
- ali izpit vključuje VHDL in ali moraš kodo pisati ali samo brati

V tem repozitoriju ni starih izpitov. Zato se načrt opira na najboljši približek: koliko strani in nalog temam namenijo Zbirka in avditorne vaje.

| Tema | Zbirka | Oštevilčene naloge v AV | Bloki |
|---|---|---|---|
| Booleova algebra, vrata, Karnaughovi diagrami | poglavje 1, 32 strani | 1 do 5 | 1, 2, 3 |
| MUX, dekodirnik, seštevalnik, primerjalnik, programirljiva vezja | poglavje 2, 38 strani | 6, 7, 11 do 13 | 4, 5 |
| Hazardi | poglavje 3, 18 strani | 14, 15 | 5 |
| Flip-flopi, števci, avtomati | poglavje 4, **54 strani** | 19 do 24 | 6, 7, 8, 10 |
| VHDL | poglavje 5, 21 strani | 16 do 18 | 9 |

Poglavje 4 je največje in gradi na poglavju 1. Zato so Karnaughovi diagrami na vrsti zgodaj, avtomati pa dobijo največ časa.

## Pred 28. januarjem

Majhne stvari, skupaj približno ena ura. Dni za matematiko in KS se ne dotaknejo.

- [ ] Preveri svoje točke in število opravljenih laboratorijskih vaj. Če kakšna manjka, že zdaj vprašaj za datum nadomestne vaje. Delovni zvezek p5 obljublja eno ob koncu semestra.
- [ ] Avditorna vaja v tednu od 4. januarja obravnava Moora, Mealyja in zmanjševanje števila stanj (Plan vaj). Prosojnic zanjo tukaj ni, zato pojdi tja in si delaj zapiske. Potrebuješ jih za blok 8.
- [ ] V STUDIS se prijavi na izpit 2. februarja ter si zapiši uro in predavalnico.
- [ ] **Pojdi na pripravo na izpit 15. januarja** in postavi pet vprašanj iz seznama »Ni znano« zgoraj. Zapiši vsako nalogo, ki jo tam rešijo.
- [ ] Te zapiske uporabi v bloku 10. Če se razlikujejo od tega načrta, **veljajo zapiski**.

## S čim opraviš

Če se naučiš samo to, se nauči dobro. To je moj izbor glede na število strani zgoraj in ne uradni seznam.

1. **Pravilnostna tabela ↔ funkcija ↔ vezje**, v vseh smereh (L2).
2. **Karnaughov diagram s 3 in 4 spremenljivkami**: MDNO iz enic, MKNO iz ničel, nato samo NAND ali samo NOR (L3).
3. **Funkcija z multipleksorjem** 8/1 in 4/1 (L4).
4. **Statični hazard**: najdi ga v Karnaughovem diagramu in dodaj manjkajočo skupino (L5).
5. **Tabele flip-flopov** D, T in JK, v obe smeri (L6).
6. **Recept za avtomat**: diagram, tabela stanj, kodiranje, vzbujalna tabela, Karnaughovi diagrami, enačbe (L7).
7. **Moore ali Mealy**, detektor zaporedja in združevanje stanj (L8).

Na točkah 2, 5 in 6 stoji skoraj vse drugo. Naloga iz sekvenčnih vezij je naloga s Karnaughovim diagramom, ki ima daljši začetek.

## Kaj je odvisno od česa

Puščica pomeni »to se nauči prej«.

```mermaid
flowchart TD
    L1[L1 Števila in Booleova algebra] --> L2[L2 Vrata in pravilnostne tabele]
    L2 --> L3[L3 Karnaughovi diagrami, NAND in NOR]
    L2 --> L4[L4 MUX, dekodirnik, seštevalnik]
    L3 --> L4
    L4 --> L5a[L5a PROM, PAL, PLA]
    L3 --> L5b[L5b Hazardi]
    L2 --> L6[L6 Flip-flopi]
    L3 --> L7[L7 Števci, vezje iz diagrama]
    L6 --> L7
    L7 --> L8[L8 Moore, Mealy, manj stanj]
    L6 --> L9[L9 VHDL]
    L4 --> L9
    L7 --> L10[L10 Iz vezja nazaj v diagram]
    L8 --> L10
```

Se ti je zataknilo? Pojdi po puščici nazaj, ne naprej.

| Zatakne se pri | Prava težava je običajno |
|---|---|
| avtomatu | vzbujalna tabela flip-flopa (L6) |
| enačbah avtomata | Karnaughovi diagrami z X (L3) |
| multipleksorju | branje pravilnostne tabele po dveh vrsticah skupaj (L2) |
| hazardu | katere skupine se v Karnaughovem diagramu dotikajo (L3) |
| PLA | minimalna oblika (L3) |
| branju vezja | De Morgan (L1) |

## Prva ura

Potrebuješ papir, svinčnik in štoparico. Ničesar ni treba namestiti. Naredi jo kateri koli večer pred 28. januarjem ali pa jo uporabi kot prvo uro bloka 1.

| Minuta | Naredi to |
|---|---|
| 0 do 5 | Zapiši števila od 0 do 15 dvojiško, vsako s štirimi števkami: 0000, 0001, 0010 in tako do 1111. Ta seznam potrebuješ pri vsaki pravilnostni tabeli in vsakem Karnaughovem diagramu. |
| 5 do 15 | Preberi »V enem stavku«, »Izrazi« in »Ideja« v [L1](LESSONS.md#l1--number-systems-and-boolean-algebra). |
| 15 do 25 | AV0 p15: koliko je dvojiško 100.11 v desetiškem zapisu? AV0 p16 a): koliko je 0.625 v dvojiškem? Najprej poskusi, nato preveri spodaj. |
| 25 do 30 | Na pamet nariši tri majhne pravilnostne tabele: AND (1 samo, če sta oba 1), OR (1, če je vsaj eden 1), NOT (zamenja 0 in 1). |
| 30 do 45 | Na AV1 p1 preberi stavek: »Naprava naj se zažene, ko sta hkrati vklopljeni stikali A in B, ali pa ko je stikalo C izklopljeno.« Zapiši ga kot funkcijo in izpolni 8 vrstic. Preveri s tabelo na AV1 p5. |
| 45 do 55 | Zbirka p11, naloga 1.1. Pokrij odgovore. Reši a) in b), odkrij, primerjaj. |
| 55 do 60 | Napiši dve vrstici: kaj je bilo novo in kaj ni bilo jasno. To je začetek tvojega seznama napak. |

<details>
<summary>Odgovori za minute 15 do 45</summary>

- Dvojiško 100.11 = 4 + 0 + 0 + 1/2 + 1/4 = **4.75**.
- 0.625 = 1/2 + 1/8 = dvojiško **0.101**.
- $`Y = A \cdot B + \overline{C}`$. Funkcija je 1 v vrsticah 000, 010, 100, 110 in 111 ter 0 v vrsticah 001, 011 in 101.

</details>

Če ti ta ura uspe, lahko začneš. Vse poznejše teme so sestavljene iz teh koščkov.

## Deset blokov

Vsak blok: 10 minut ponavljanja, 25 do 45 minut lekcije, 10 minut odmora, nato seznam nalog. Vsi časi so moja ocena. Bloki so polni, zato naloge za rezervo pusti za konec.

| Datum | Ura | Blok | Lekcija | Prvih 10 minut: ponovi brez zapiskov |
|---|---|---|---|---|
| **čet 28. jan** | 09:00–12:00 | 1 | L1 Številski sistemi in Booleova algebra | dvojiško od 0 do 15 |
| | 14:00–17:00 | 2 | L2 Logična vrata, pravilnostne tabele in popolne oblike | De Morgan, ena vrstica v vsako smer |
| **pet 29. jan** | 09:00–12:00 | 3 | L3 Karnaughovi diagrami in minimalne oblike | 1.10 |
| | 14:00–17:00 | 4 | L4 Multipleksor, dekodirnik, seštevalnik, primerjalnik | en Karnaughov diagram iz 1.14 |
| **sob 30. jan** | 09:00–12:00 | 5 | L5 Programirljiva vezja in hazardi | 2.14 b) |
| | 14:00–17:00 | 6 | L6 Zapahi in flip-flopi | 3.6 |
| **ned 31. jan** | 09:00–12:00 | 7 | L7 Števci, vezje iz diagrama stanj | tabele za D, T in JK |
| | 14:00–17:00 | 8 | L8 Moore, Mealy in manj stanj | vzbujalna tabela iz 4.6 |
| **pon 1. feb** | 09:00–12:00 | 9 | L9 VHDL, nato poskusni izpit 1 | diagram stanj iz 4.11, nato VHDL 85 min, poskusni izpit 75 min |
| | 14:00–17:00 | 10 | L10 Iz vezja nazaj v diagram, nato poskusni izpit 2. **Ob 17:00 končaj.** | kar je bilo narobe v poskusnem izpitu 1 |

## Seznami nalog

**Uči se** = pokrij rešitev, naredi eno vrstico, odkrij, primerjaj. **Test** = samostojno, brez zapiskov. **Rezerva** = samo, če ti ostane čas. Rešuj v zapisanem vrstnem redu.

V oklepaju: stran PDF v Zbirki, nato minute. Pri straneh iz drugih datotek je napisano tudi ime datoteke.

### Blok 1: čet 28. jan, 09:00–12:00, L1 Številski sistemi in Booleova algebra

- **Najprej preberi:** predavanje 1 p14-15, p17-19, p24. Predavanje 2 p5-10, p15 (20 min)
- **Uči se:** AV0 nalogi 1, 2 (AV0 p15-16, 10) · 1.1 (p11, 10) · 1.2 (p11, 5) · 1.3 (p11-12, 15) · 1.4 (p12, 15) · AV1 naloga 3 a, b (AV1 p8, 7)
- **Test:** D1.2 (p34, 5) · 1.9 a (p17, 8) · D1.5 b, c (p35, 7)
- **Rezerva:** D1.1 (p34, 5)

### Blok 2: čet 28. jan, 14:00–17:00, L2 Logična vrata, pravilnostne tabele in popolne oblike

- **Najprej preberi:** predavanje 3 p18-21, p25-27, nato p8-14 (20 min)
- **Uči se:** 1.5 (p14, 10) · 1.6 (p15, 10) · 1.7 (p15-16, 5) · 1.8 (p16-17, 5) · 1.10 (p18, 15) · 1.12, samo popolni obliki (p20-22, 25)
- **Test:** D1.3 (p34-35, 5) · D1.7 (p36, 10) · D1.8 (p36, 10)
- **Rezerva:** 1.9 b, c (p17) · D1.5 a (p35) · AV1 naloga 3 c (AV1 p8) · 1.11 (p18-20, 15) · D1.6 (p35, 10) · D1.13 (p38, 15) · D1.4 (p35, 5)

### Blok 3: pet 29. jan, 09:00–12:00, L3 Karnaughovi diagrami in minimalne oblike

- **Najprej preberi:** predavanje 3 p13-17, p30-36. AV2 p1-2, p6, p8 (10 min)
- **Uči se:** 1.12, minimalni obliki (p20-23, 10) · 1.13 (p24-25, 8) · 1.14 (p25-27, 15) · 1.15 (p27-29, 12) · 1.16 (p29, 8) · 1.17 (p29-31, 15) · 1.18 (p31-32, 5)
- **Test:** D1.9 in D1.10 (p37, 15) · D1.12 (p38, 7) · AV2 naloga 5 (AV2 p13, 12)
- **Rezerva:** AV2 nalogi 4a, 4b (AV2 p11-12, 16) · 1.19 (p32) · D1.11 (p38) · D1.15 (p40). Preskoči AV4 nalogo 13, to je ista funkcija kot D1.12.

### Blok 4: pet 29. jan, 14:00–17:00, L4 Multipleksor, dekodirnik, seštevalnik, primerjalnik

- **Najprej preberi:** predavanje 4 p5-11, p14-18, p24-26, p28-31, p35-36 (10 min)
- **Uči se:** 2.1 (p43-44, 8) · 2.2 (p44-45, 5) · 2.4 (p48-50, 6) · 2.5 (p50, 6) · AV3 naloga 6 (AV3 p10-11, 8) · AV3 naloga 7 (AV3 p12, 8) · 2.7 (p51-52, 8) · 2.10 (p57-58, 12) · 2.13 (p61, 4) · 2.14 (p62-63, 15)
- **Test:** D2.2 (p72, 4) · D2.6 (p73, 5) · 2.11 (p58-59, 12) · AV4 naloga 12 (AV4 p2, 8)
- **Rezerva:** D2.3 (p72) · D2.12 (p76) · D2.1 (p71) · 2.3 (p45-47) · D2.7 (p73-74) · D2.5 (p73) · D2.9 (p74) · 2.9 (p54-55) · 2.12 (p59-60) · AV4 naloga 11 (AV4 p1) · D2.10 (p75) · 2.8 (p52-53) · D2.8 (p74, težka) · D2.4 (p72, iskanje čipov)

### Blok 5: sob 30. jan, 09:00–12:00, L5 Programirljiva vezja in hazardi

- **Najprej preberi:** predavanje 5 p8-11, p18-20, p22-24. Predavanje 3 p40-45 (15 min)
- **Uči se:** 2.15 (p65-66, 12) · 2.16 (p66-68, 18) · 3.1 (p80-81, 5) · 3.3 (p82-83, 15) · 3.6 (p87-88, 15) · 3.8 (p90, 12) · AV5 naloga 14 (AV5 p12-13, 15)
- **Test:** D2.13 (p76, 5) · D2.14 (p77, 10) · D3.4 (p92-93, 10)
- **Rezerva:** AV5 naloga 15 (AV5 p14, 10) · D3.2 (p92, 8) · 3.4 (p83-84) · 3.5 (p85-86) · D3.1 (p91) · D3.3 (p92) · D3.6 (p94-95) · 2.17 (p69-70) · 3.2 (p81) · predavanje o VHDL, nalogi 12, 13 (PV p19-22)

### Blok 6: sob 30. jan, 14:00–17:00, L6 Zapahi in flip-flopi

- **Najprej preberi:** Zbirka p98-104. AV7 p4-9. Predavanje 7 p5-8, p25-27, p31-33, p40 (25 min)
- **Uči se:** AV7 naloga 19 (AV7 p10-11, 5) · naloga 20 (AV7 p12-13, 5) · naloga 21 (AV7 p14-15, 10) · 4.1 (p106-107, 20) · AV7 naloga 22 (AV7 p17-23, 25)
- **Test:** D4.5 (p144-145, 25)
- **Rezerva:** 4.2 (p107-108) · D4.10 (p148-150, 30)

### Blok 7: ned 31. jan, 09:00–12:00, L7 Števci, vezje iz diagrama stanj

- **Najprej preberi:** predavanje 7 p42-48, p56-58, p77-82. AV8 p3-5 (20 min)
- **Uči se:** 4.3 (p108-110, 15) · AV8 naloga 23 (AV8 p8-10, 10) · 4.5, vezje 1 (p112-114, 15) · 4.6 (p116-119, 25) · AV8 naloga 24 (AV8 p13-17, 20)
- **Test:** D4.1 (p142, 10)
- **Rezerva:** D4.2 (p142, 20) · 4.5, vezje 2 (p114-116, 15) · 4.4 (p110-112, 15, najprej preberi opombo o napaki v L7)

### Blok 8: ned 31. jan, 14:00–17:00, L8 Moore, Mealy in manj stanj

- **Najprej preberi:** predavanje 7 p59-61, p76, p77-82. Zbirka p105 (15 min)
- **Uči se:** 4.7 (p119-121, 25) · 4.8 (p122-123, 10) · 4.9 (p124-126, 20) · 4.11 (p129-131, 30)
- **Test:** D4.4 (p144, 10) · D4.7 (p146, 10)
- **Rezerva:** D4.3 (p143, 30) · D4.8 (p146-147, 25). Preskoči D4.6, to je ista tabela kot pri 4.9.

### Blok 9: pon 1. feb, 09:00–12:00, L9 VHDL, nato poskusni izpit 1

- **Najprej preberi:** Zbirka, razdelki 5.1 do 5.4: p151-156, p159-163, p165-169 (25 min). **Pokrij siva okvirja na p160 in p164**, ker sta v poskusnih izpitih. Preskoči AV6 p56-57 ter PV p43 in p56, to sta isti nalogi.
- **Uči se:** 5.1 (p157, 4) · 5.2 (p157-158, 6)
- **Test:** D5.1 (p171, 2) · predavanje o VHDL, naloga 4b (PV p47, 8) · AV6 nalogi 4c, 4d (AV6 p61, 10)
- **Rezerva:** AV8 p11-12 · AV7 p39 · Zbirka p166, p169-171 · AV6 p63-66

### Blok 10: pon 1. feb, 14:00–17:00, L10 Iz vezja nazaj v diagram, nato poskusni izpit 2

- **Najprej preberi:** svoje zapiske s 15. januarja (10 min)
- **Uči se:** 4.13 (p133-134, 12) · 4.15 (p137-139, 18)
- **Test:** 4.16 (p139-141, 20)
- **Rezerva:** 4.14 (p134-137) · D4.9 (p147-148) · predavanje 7 p54-77

## Če zaostajaš

Izpuščaj v tem vrstnem redu. Začni na vrhu.

1. Vse naloge za **rezervo**. S tem že odpadejo dolge naloge z multipleksorji (2.8, 2.9) in dinamični hazardi (3.5, D3.6).
2. PROM, PAL in PLA: obdrži samo 2.15 in to, kateri del je stalen. Izpusti 2.16, D2.13 in D2.14.
3. Majhni gradniki: izpusti 2.1, 2.5 in D2.2.
4. Številske kode: izpusti del o BCD v predavanju 1. Obdrži dvojiški zapis in Grayev vrstni red 00, 01, 11, 10.
5. VHDL: obdrži samo branje kode. Pisanje preskoči. Če na pripravi 15. januarja izveš, da je VHDL na izpitu, ga ne izpuščaj.
6. Poskusni izpit 2. Reši samo 1. in 4. nalogo.

Nikoli ne izpusti Karnaughovih diagramov (blok 3), tabel flip-flopov (blok 6) in recepta za avtomat (blok 7).

**Izgubiš cel blok?** Združi bloka 5 in 6: 40 minut hazardov, brez programirljivih vezij, nato flip-flopi. Blokov 7 in 8 ne premikaj.

## Poskusni izpiti

**Ta oblika je samo moja domneva.** Ne vem, koliko vprašanj ima pravi izpit in kako dolg je. Iz vsake velike teme je ena naloga, 75 minut pa zato, da gre v blok. Če 15. januarja izveš pravo obliko, to spremeni.

Pravila: 75 minut, samo papir, brez zapiskov, telefon stran. Pred vsako nalogo zapiši, kateri postopek izbiraš. Teh nalog ni nikjer drugje v načrtu, zato jih ne glej prej.

| | Poskusni izpit 1 (pon 1. feb, dopoldne) | Točke | Poskusni izpit 2 (pon 1. feb, popoldne) | Točke |
|---|---|---|---|---|
| 1 | **D1.14** (Zbirka p39): minimalna oblika, NAND ali NOR | 20 | **1.20** (Zbirka p33): minimalna oblika, NAND ali NOR | 20 |
| 2 | **2.6** (p50): funkcija z multipleksorji 4/1 | 20 | **D2.11** (p75): praštevila v Grayevi kodi z multipleksorjem 8/1 | 20 |
| 3 | **3.7** (p89): poišči in odpravi hazarde | 20 | **D3.5** (p93): hazardi v obeh oblikah | 20 |
| 4 | **4.12** (p131): detektor za 110 ali 010, Moore, celice D | 30 | **4.10** (p127): iz Mooreove tabele v Mealyjevo vezje, celice JK | 30 |
| 5 | **5.3** (p160): vrednost vektorja v VHDL | 10 | **5.4** (p164): vrednost izhoda v VHDL | 10 |

Tudi točke so moja ocena. Pod 50 točk: najprej ponovi lekcijo za svojo najslabšo nalogo, šele nato vse drugo. Nad 70 točk: popravi posamezne napake in končaj.

**Kje so rešitve**, vse so preverjene s skripto:

<details>
<summary>Poskusni izpit 1</summary>

1. p39. Zapomni si, da Zbirka maksterme šteje v obratni smeri (glej L2), zato so ničle v vrsticah 0, 2, 3, 9, 10, 11 in 13. $`f = (x_2+\overline{x_3})(\overline{x_1}+x_3+\overline{x_4})(x_1+x_2+x_4)`$, torej NOR.
2. p51. $`f = x_1x_2\overline{x_3} + \overline{x_1}x_2x_3 + \overline{x_1}x_3x_4`$. Dva multipleksorja.
3. p89. Nevarni so štirje prehodi, pokrijejo pa jih tri dodatne skupine: $`x_3x_4`$, $`\overline{x_1}x_2\overline{x_3}`$ in $`x_1x_2\overline{x_4}`$.
4. p131 do p132. Natisnjena rešitev se ustavi pri diagramu s štirimi stanji. Naloga zahteva tudi enačbe, zato so tukaj, s kodami $`S_A=00`$, $`S_B=01`$, $`S_C=10`$, $`S_D=11`$ za $`Q_1Q_2`$:

```math
D_1 = xQ_2 + Q_1\overline{Q_2} \qquad D_2 = \overline{x} + \overline{Q_1}\,\overline{Q_2} \qquad y = Q_1Q_2
```

   Z drugimi kodami dobiš druge enačbe. Svoje preveri tako, da greš skozi vseh 8 vrstic vzbujalne tabele.

5. p160. C = "0010".

</details>

<details>
<summary>Poskusni izpit 2</summary>

1. p33 do p34. Funkcija je 1 v vrsticah 3, 4 in 5. $`f = x_1\overline{x_2} + \overline{x_1}x_2x_3`$, NAND, par {7, 3}.
2. p75. Enice so v vrsticah 2, 3, 4, 7, 11 in 14. Če je naslov $`x_2x_3x_4`$, so vhodi od 0 do 7 enaki $`0, 0, \overline{x_1}, 1, \overline{x_1}, 0, x_1, \overline{x_1}`$. Z drugim naslovom so vhodi drugačni in so vseeno lahko pravilni.
3. p93 do p94. MKNO ima en hazard, med vrsticama 8 in 12. Dodatna vsota je $`\overline{x_1}+x_4`$. MDNO hazarda nima.
4. p127 do p128. Obdrži vsa štiri stanja, izhod pa prestavi iz stanja na puščico, ki pride vanj.
5. p164. A = "11", torej F = "110".

</details>

Po vsakem poskusnem izpitu: 20 minut s seznamom napak (po poskusnem izpitu 1 na začetku odmora za kosilo, ker je blok že poln). Za vsako izgubljeno točko zapiši, **kaj piše v tvoji rešitvi, kaj je prav in katero pravilo velja**.

## Dan izpita

- Najprej preberi vse naloge. Začni s tisto, pri kateri poznaš recept, ne z nalogo 1 samo zato, ker je prva.
- Funkcijo ali tabelo prepiši natančno, nato jo primerjaj z nalogo. En napačen bit pokvari vse za njim.
- Vrstice vsake pravilnostne tabele piši v dvojiškem vrstnem redu. Stolpce Karnaughovega diagrama piši kot **00, 01, 11, 10**.
- Pokaži vsak korak: tabelo, diagram, skupine, enačbo. Majhno napako potem lažje opaziš, lažje pa jo vidi tudi tisti, ki ocenjuje.
- Pri avtomatu vedno napiši tabelo stanj, tudi če vezja ne moreš dokončati.
- Zadnjih 5 minut: v končno enačbo vstavi dve vrstici tabele.

Če 2. februarja ne gre dobro, imaš čas do 9. februarja, vendar so Meritve 11. februarja. Te dni nameni temam, pri katerih izgubiš točke, in ne novemu krogu vseh desetih lekcij.
