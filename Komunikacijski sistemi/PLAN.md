# Komunikacijski sistemi: the plan from zero

Exam: **Wed 20 January 2027** (written). Second date: **Fri 29 January**. Look up the hour and the room in STUDIS, the files here don't have them.

[What the exam is](#what-the-exam-is) · [Minimum to pass](#the-minimum-to-pass) · [First hour](#your-first-hour) · [Plan by day](#plan-by-day) · [If you move to 29 January](#if-the-exam-moves-to-29-january) · [Mock exam](#mock-exam) · [Theory questions](#theory-questions) · [Mistakes in the materials](#mistakes-in-the-materials)

The lessons are in **[LESSONS.md](LESSONS.md)**. This page tells you when to do what.

**The short version.** There are two kinds of calculation you can practise until they are automatic: IP subnets and dB. Do these first and do them often. The rest is theory from 100 slides that the professor marked **Pomni** (remember). You don't need to read the other slides to pass.

## What the exam is

**What the materials say**

| Fact | Where |
|---|---|
| The exam is written (**pisni**). | [P0](<../originals/Komunikacijski sistemi/1 Predavanja/01 P0 - Uvod v predmet Komunikacijski sistemi UN-EL in UN-MM.pdf>) p6 |
| An oral exam is optional. You ask for it. Otherwise the written grade goes in automatically. | P0 p6 |
| **Sprotni testi** (5 tests) give a bonus of up to 20 %, or up to two grades. The bonus only counts if the written exam is at least **50 %**. | P0 p6 |
| You may come to the exam only with at least **80 % of the labs** done. | P0 p3 |
| dB tasks are done **without a calculator**, "na vajah, na izpitu". | [Vaja 8 avditorna](<../originals/Komunikacijski sistemi/2 Vaje/14 Vaja 8 - Avditorna - Mobilne Komunikacije.pdf>) p10 |
| There is a practice sheet for IP calculation (220 pages, 440 tasks) and one for dB (20 pages, 60 tasks). | [Vadnica](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>), [Primeri nalog dB in dBm](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 8 - Primeri nalog dB in dBm.pdf>) |
| Each lecture marks its important slides with a finger with a string: **Pomni**. The "i" means **Zanimivost** (interesting). | for example [P1](<../originals/Komunikacijski sistemi/1 Predavanja/03 P1 - Osnovni pojmi - elementi komunikacijskega sistema.pdf>) p2 |

**What nobody has written down** (there is no old exam in this repo)

- how many questions there are, how much time, and how the points are split,
- whether it is open questions, multiple choice, or both,
- whether you may bring a sheet of notes, and whether a calculator is allowed for the other tasks,
- whether the guest lectures (P8c, P8d, P10b) and lab 12 (**Kibernetska varnost**) are in the exam.

**Ask this at the next lecture or lab.** The labs run until about 13 January. One minute, four questions:

> Koliko nalog je na izpitu in koliko časa imamo? Ali je teorija odprtega tipa ali na izbiro? Ali lahko prinesemo list z zapiski ali kalkulator? Ali so na izpitu tudi vabljena predavanja?

**Check now, today**

- [ ] You are signed up for 20 January in STUDIS, and you know until when you can sign out.
- [ ] Your labs: the calendar has 12. If all of them count, 80 % means **10 of 12**. Lab 12 starts on 5 January, so you may still have one to do.
- [ ] Your own points from the sprotni testi. The topics where you lost points are the first thing to repeat.

## The map

An arrow means "learn this first".

```mermaid
flowchart TD
    L1["L1 Bits, bytes, rates, Shannon<br/>P1"] --> L2["L2 Layers, packets, binary<br/>P2"]
    L2 --> L3["L3 Buses, RS-232<br/>P3a"]
    L2 --> L4["L4 Ethernet, MAC, switch<br/>P3b"]
    L2 --> L5["L5 IP, easy masks<br/>P4"]
    L4 --> L5
    L5 --> L6["L6 Subnets, any mask<br/>P4, Vadnica"]
    L5 --> L7["L7 Ports, TCP, UDP, NAT<br/>P5"]
    L1 --> L8["L8 dB and dBm<br/>P6a, Vaja 8"]
    L8 --> L9["L9 Wi-Fi<br/>P6b"]
    L8 --> L10["L10 Mobile, 5G<br/>P7"]
    L9 --> L10
    L7 --> L11["L11 Applications, DNS<br/>P8a, P8b"]
    L11 --> L12["L12 Web, IoT, cloud, wired<br/>P9, P10, P8d"]
    L8 --> L12
```

L3 and L8 are almost independent. If you get stuck somewhere, go on with one of those.

## The minimum to pass

This order is **my judgement**, not an official list. I looked at three things: is there a practice sheet for it, how many slides are marked Pomni, and do other topics need it.

| | Topic | Lesson | Why |
|---|---|---|---|
| **Must** | IP subnets | L5, L6 | Its own practice sheet with 440 tasks. Always the same steps, so these are the safest points. |
| **Must** | dB and dBm | L8 | Its own sheet with 60 tasks, and the slide mentions the exam. Same steps every time. |
| **Must** | Five layers and nesting | L2 | Everything else sits on it. It comes back in P3b, P4, P5 and P8a. |
| **Must** | Ethernet switch, MAC, broadcast domain | L4 | 8 Pomni slides. |
| **Must** | Gateway, ARP, DHCP, NAT | L5, L7 | P4 has 14 Pomni slides, the most of all lectures. |
| **Must** | TCP and UDP, ports | L7 | 7 Pomni slides, one table. |
| **Must** | DNS, client and server, HTTP | L11, L12 | 3 + 3 + 11 Pomni slides, easy to learn. |
| **Should** | Signal chain, sampling, Shannon | L1 | 11 Pomni slides, two short formulas. |
| **Should** | Buses, RS-232 rate | L3 | 7 Pomni slides, one easy calculation. |
| **Should** | Friis, Wi-Fi channels and security, cells | L8 to L10 | 5 + 5 + 4 Pomni slides. |
| **Should** | IaaS, PaaS, SaaS, VM and container | L12 | 11 Pomni slides, one table. |
| **Could** | IoT protocols | L12 | 6 Pomni slides. |
| **Could** | 5G core functions | L10 | Marked Zanimivost, not Pomni. |
| **Could** | Wired access, other guest lectures | L12 | No marks, unknown if it is asked. |

**If you fall behind,** cut from the bottom of this table. Never cut the daily IP and dB practice.

**All Pomni slides** (PDF pages). Tick a lecture off when you can explain each slide without reading it.

| Lecture | Pages |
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

Be careful: a slide without the mark can still matter. The dB slides (P6a p9 and p10) and the mask slide (P4 p13) have no mark, and you need both for the practice sheets.

## Your first hour

Do this on **Saturday 2 January**. Take 60 minutes instead of 45. You need paper, a pen and no earlier knowledge.

| Minute | Do this |
|---|---|
| 0–5 | Open [LESSONS.md](LESSONS.md) and this page. Take a notebook for this subject. Write on the first page: "B = byte = 8 bits, b = bit". |
| 5–10 | Write the row 128, 64, 32, 16, 8, 4, 2, 1. Cover it and write it again. Three times. You will use it every day. |
| 10–15 | Start the error log on the last page: three columns, "task", "what I did wrong", "what I do next time". |
| 15–25 | [L1](LESSONS.md#l1-2-jan-from-a-voice-to-bits): read "The idea". Draw the chain from izvor to ponor by hand. |
| 25–30 | Copy the easy example (3 MB photo) line by line. Close the page and do it again. |
| 30–40 | The exam-level example A (speech, 64 kbit/s). Then copy the drawing for 10011. |
| 40–50 | "Your turn" 1, 2 and 3. Look at the answers only after you have written something. |
| 50–55 | Open [P1](<../originals/Komunikacijski sistemi/1 Predavanja/03 P1 - Osnovni pojmi - elementi komunikacijskega sistema.pdf>) p11, p20, p21, p40 and p51. Just look: you now know what is on them. |
| 55–60 | Answer questions 1 to 5 in [Theory questions](#theory-questions) aloud. Write down one thing you didn't understand. |

After this hour you can calculate a transfer time and a bit rate. Those are real exam skills, and you started from nothing.

## Plan by day

**How to use 45 minutes:** 5 min warm-up (from the table), 15 min idea and easy example, 15 min exam-level example, 10 min "Your turn". Everything in "Next" is for spare time or for 19 January.

| Day | Time | Lesson | Warm-up, 5 min | You must leave with |
|---|---|---|---|---|
| **Sat 2 Jan** | 45 (take 60) | [L1](LESSONS.md#l1-2-jan-from-a-voice-to-bits) bits and rates | none | transfer time, 64 kbit/s |
| **Sun 3 Jan** | 45 | [L2](LESSONS.md#l2-3-jan-networks-layers-and-binary) layers, binary | 1 transfer time | the layer table, 0 to 255 in binary |
| **Mon 4 Jan** | 45 | [L3](LESSONS.md#l3-4-jan-buses-and-the-rs-232-frame) buses | 3 numbers to binary | RS-232 frame, 7680 bit/s |
| **Wed 6 Jan** | 45 | [L4](LESSONS.md#l4-6-jan-ethernet-and-the-switch) Ethernet | write the layer table | switch rules, 1518 B |
| **Fri 8 Jan** | 45 | [L5](LESSONS.md#l5-8-jan-ip-addresses-and-easy-masks) IP | 3 numbers to binary | /8, /16, /24 tasks, gateway |
| **Sat 9 Jan** | 45 | [L6](LESSONS.md#l6-9-jan-subnets-with-any-mask) subnets | 1 easy mask | /25, /26, /27 tasks |
| **Sun 10 Jan** | 45 | [L7](LESSONS.md#l7-10-jan-ports-tcp-udp-and-nat) TCP, UDP, NAT | 1 page of the Vadnica | the TCP and UDP table, NAT |
| **Mon 11 Jan** | 45 | [L8](LESSONS.md#l8-11-jan-db-and-dbm-without-a-calculator) dB | 1 page of the Vadnica | one dB page without a calculator |
| **Wed 13 Jan** | 45 | [L9](LESSONS.md#l9-13-jan-wi-fi) Wi-Fi | 1 dB page | channels 1, 6, 11, security |
| **Thu 14 Jan** | 45 | [L10](LESSONS.md#l10-14-jan-mobile-networks-and-5g) mobile | 1 page of the Vadnica | cells, AMF, SMF, UPF |
| **Sat 16 Jan** | 90 | [L11](LESSONS.md#l11-16-jan-applications-and-dns) DNS, then practice | none | DNS in 8 steps. Then one IP page, one dB page, 20 min of questions |
| **Mon 18 Jan** | 3 h | [L12](LESSONS.md#l12-18-jan-web-iot-cloud-wired-access) four lectures | rest first | HTTP codes, IaaS / PaaS / SaaS, MQTT |
| **Tue 19 Jan** | 6 h | repeat and mock exam | see below | 50 % or more on the mock |
| **Wed 20 Jan** | | **Exam** | | |

**Check on Saturday 16 January.** If you can't yet do one Vadnica page and one dB page without mistakes, spend the 90 minutes on those two and do the DNS lesson on Monday instead of P8d.

### Monday 18 January, 3 hours in the afternoon

Matematika III is in the morning. Eat and take a real break first.

| Time | What |
|---|---|
| 14:00–14:40 | L12 part A, web: [P9a](<../originals/Komunikacijski sistemi/1 Predavanja/17 P9a - Osnove spleta in spletne aplikacije.pdf>) |
| 14:45–15:25 | L12 part C, cloud: [P10a](<../originals/Komunikacijski sistemi/1 Predavanja/19 P10a - Računalništvo v oblaku.pdf>) |
| 15:35–16:10 | L12 part B, IoT: [P9b](<../originals/Komunikacijski sistemi/1 Predavanja/18 P9b - IoT.pdf>) |
| 16:15–16:40 | L12 part D, wired access: [P8d](<../originals/Komunikacijski sistemi/1 Predavanja/16 P8d - Vabljeno predvanje Tomislav Goluža - Ožičene širokopasovne tehnologije.pdf>) p10, p13, p21, p26 |
| 16:40–17:00 | "Your turn" of L12, then one dB page so that you don't forget |

### Tuesday 19 January, 6 hours

| Time | What |
|---|---|
| 09:00–10:30 | The [mock exam](#mock-exam), 90 minutes, no notes, no calculator. |
| 10:30–11:00 | Mark it with the answers. Write each mistake in the error log. |
| 11:00–12:00 | Practise only what you lost points on. Then 3 Vadnica pages and 2 dB pages you haven't done yet. |
| 14:00–15:30 | All Pomni slides from P1 to P5, about 2 minutes each. Look at the title, explain it aloud, then check. |
| 15:30–16:30 | All Pomni slides from P6a to P10a, about 1 minute each. |
| 16:30–17:00 | Theory questions you missed. One last page on paper: layer table, mask table, dB line, ports. |

Stop at 17:00 and sleep. In the morning write the four tables from memory once.

**In the exam:** first write on the edge of the paper the row 128 to 1, the mask table and the dB line. Do the IP and dB tasks first, then the questions you know, then the rest. Write the units. Don't leave anything empty: one true sentence can be worth a point.

## If the exam moves to 29 January

**Go on 20 January if you can.** The 29th is two days after Osnove elektrotehnike II (27 January, the only winter date) and four days before Digitalne strukture (2 February). Every hour you then give to KS, you take from DS.

**When moving makes sense:** if on Sunday 17 January you still can't do the IP and dB tasks, or you are ill. First check until when you can sign out. That deadline isn't in the materials, so look in STUDIS now and not on the 19th.

| Day | What to do for KS |
|---|---|
| Mon 18 Jan, afternoon | Do L12 as planned, the lectures before it are still fresh. |
| Tue 19 Jan | 3 hours: the mock exam and its corrections. Give the other 3 hours to OE II. |
| 20–26 Jan | OE II comes first. For KS only 15 minutes a day: one Vadnica page or one dB page, and five theory questions. |
| Wed 27 Jan | OE II exam at 10:00. Rest. In the evening 1 hour: read your error log. |
| Thu 28 Jan | The whole programme of Tuesday 19 January, from 09:00 to 17:00. Do the mock exam again. |
| Fri 29 Jan | Exam. In the afternoon go back to DS. |

In this case DS loses 28 and 29 January, so the plan in [STUDY.md](../STUDY.md) has to move: put those DS topics on 30 January to 1 February, or use the second DS date, 9 February.

**If you go on the 20th and fail:** ask whether you may use the 29th as well. I couldn't find the rule in the materials. The next dates are 15 June and 2 September ([exam calendar](../IzpitniRokiStudenta.ics), downloaded 1 January 2027).

## Mock exam

> **This format is my own guess.** No old exam and no description of the format are in the materials. I built the tasks from the practice sheets, the labs and the Pomni slides. The real exam may have other types of questions, other points and another length.

Time: 90 minutes. No notes, no calculator. 100 points, pass with 50. Questions are in Slovenian, like on the real exam.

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
<summary><b>Full answers</b></summary>

**1.**

a) /27 cuts the fourth number, block 32: 0, 32, 64, **96**, 128. 105 is in the block 96 to 127.

- Network ID 21.72.23.**96**
- Host ID 0.0.0.**9** (105 − 96)
- Broadcast 21.72.23.**127**
- Usable: 32 − 2 = **30**

In binary: 105 = 01101001, the line comes after three bits: 011|01001.

b) /20 cuts the third number. 20 − 16 = 4 bits, mask 11110000 = 240, block 256 − 240 = 16: 0, 16, **32**, 48. 45 is in the block 32 to 47.

- Network ID 172.16.**32.0**
- Host ID 0.0.**13.200** (45 − 32 = 13, and the whole fourth number stays)
- Broadcast 172.16.**47.255**
- Usable: 2^12 − 2 = 4096 − 2 = **4094**

*Points:* 2 for each answer in a), 2.5 for each in b).

**2.**

a) 4 subnets need 2 more bits (2^2 = 4), so 24 + 2 = **/26**, that is **255.255.255.192**.

b) The subnets start at 0, 64, 128 and 192. The third one: Network ID **192.168.20.128**, broadcast **192.168.20.191**, first usable **.129**, last usable **.190**.

c) **No.** 70 is in the block 64 to 127, 130 is in the block 128 to 191. The Network IDs are different, so the packet has to go through a router (**oddaljena dostava**).

**3.**

a) −40 dBm = −30 − 10: 1 µW / 10 = **100 nW** (or 0.1 µW).

b) −93 + 31 = −62 dBm. Up: −80 + 18, so 10 pW · 64 = **640 pW**. Down: −50 − 12, so 10 nW / 16 = 625 pW. Both are fine (exact: 631 pW).

c) −45 − (−88) = 43 dB = 40 + 3: 10 000 · 2 = **20 000 times**.

**4.**

a) 75 = 64 + 8 + 2 + 1 = 01001011. Smallest bit first: 1 1 0 1 0 0 1 0. Four ones, that is even, so the parity bit is 0.

| start | b0 | b1 | b2 | b3 | b4 | b5 | b6 | b7 | parity | stop |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 1 |

On the wire 0 is a positive voltage and 1 is negative.

b) 11 bits for one character. 9600 / 11 = **872.7 characters per second** (872 whole ones). Useful: 9600 · 8 / 11 = **6982 bit/s**.

c) 100 · 1024 = 102 400 characters. 102 400 · 11 / 9600 = **117.3 s**.

**5.**

a) At least 2 · 15 = **30 kHz**. Time: 1 / 30 000 s = **33.3 µs**.

b) 2^10 = **1024** levels. 30 000 · 10 = **300 kbit/s**.

c) The error because each sample is rounded to the nearest level. It can't be removed afterwards.

**6.**

a) With DNS. It asks the local DNS server. That one asks the root server (who looks after .si), then the .si server (who looks after primer.si), then the authoritative server, which gives the IP address. The local server keeps the answer and sends it back to the computer.

b) The MAC address of the **default gateway** (192.168.1.1), because the server isn't in the same network. The computer finds it with ARP.

c) Before NAT: source **192.168.1.20**, destination **93.184.216.34**. After NAT: source **84.20.10.5**, destination **93.184.216.34** (unchanged).

**7.**

a) C = 40 · log2(1 + 7) = 40 · 3 = **120 Mbit/s**.

b) Twice the distance means a quarter of the power: **−6 dB**. The capacity does **not** fall to a quarter, because S/N is inside the logarithm. S/N is now 7 / 4 = 1.75 and C = 40 · log2(2.75) = 58 Mbit/s, about half. (Without a calculator: log2(2.75) is between 1 and 2, so C is between 40 and 80 Mbit/s.)

**8.**

a) TCP sets up a connection, confirms what arrives, sends lost data again and keeps the order: web, files. UDP sends without any of this, so it is simple and has low delay: calls, live video.

b) It sends the frame out of all the other active ports. When the answer comes back, it learns where that address is.

c) With OFDM one user gets all subcarriers of the channel at once. With OFDMA the subcarriers are given to different users at the same time, so it is a way of sharing (**sodostop**).

d) IaaS: you rent virtual hardware and look after the system and the apps. PaaS: you rent a ready platform and look after the app and data. SaaS: you only use a finished program.

e) Server-side: the code runs on the server (PHP), the user can't see it, and each change needs a request to the server. Client-side: the code runs in the browser (JavaScript), it reacts at once, but everybody can see it.

</details>

**What your result means**

| Points | Do next |
|---|---|
| under 40 | Only tasks 1, 2, 3 and the "Must" topics. Forget the rest for today. |
| 40 to 60 | Repair the two tasks where you lost the most. |
| over 60 | Go through all Pomni slides, then the theory questions. |

## Theory questions

84 short questions, in Slovenian like on the exam. Cover the answer, say yours aloud, then check. Mark the ones you miss and repeat them the next day. Answers in English, with the Slovenian words you should use.

<details>
<summary><b>P1: signals and channels (1–9)</b></summary>

1. **Kakšna je razlika med analognim in digitalnim signalom?** An analogue signal can have any value at any time (**zvezen**). A digital one has only a few allowed values (**diskreten**).
2. **Katera dva koraka ima A/D pretvorba?** **Vzorčenje** (measuring at equal times) and **kvantizacija** (rounding to one of 2^n levels).
3. **Kaj pravi Nyquist-Shannonov teorem?** The sampling frequency must be at least twice the highest frequency in the signal: f_vz ≥ 2 · f_max.
4. **Kaj je aliasing in kako ga preprečimo?** If you sample too slowly, high frequencies look like low ones (**prekrivanje**). A filter before sampling removes frequencies that are too high.
5. **V čem se razlikujeta izvorni in kanalski kodirnik?** The source coder removes what isn't needed (**irelevanca**). The channel coder adds **redundanca**, so that errors can be found and fixed.
6. **Kaj naredi signalni generator?** It turns bits into a physical signal, by choosing symbols from a library (**knjižnica simbolov**).
7. **Po čem se razlikujejo ASK, FSK, PSK in QAM?** By what changes: amplitude, frequency, phase, or amplitude and phase together.
8. **Od česa je odvisna največja kapaciteta kanala?** From the bandwidth B and the ratio S/N: C = B · log2(1 + S/N).
9. **Kaj je naloga L1 in kaj L2?** L1 carries bits over the medium. L2 organises them: addressing, sharing the channel, finding errors.

</details>

<details>
<summary><b>P2: networks (10–15)</b></summary>

10. **Kaj sta dostopovni del in jedro omrežja?** The access part connects users and is widely branched. The core joins the access parts, and runs control and services.
11. **Kaj je PDU in iz česa je?** **Protokolna podatkovna enota**: a header (**glava**) with control information and a body (**telo**) with user data.
12. **Kakšna je razlika med paketnim in tokokrogovnim posredovanjem?** In packets, each one carries its own control data and resources are shared. In circuits you first set up a connection and resources are reserved.
13. **Naštejte dve prednosti in dve slabosti paketnega posredovanja.** Good: sharing of links (**statistično multipleksiranje**), it adapts to bursts. Bad: delay can't be predicted, packets can be lost.
14. **Zakaj uporabljamo plastovite modele?** To split the work into levels, and so that parts from different makers work together (**interoperabilnost**).
15. **Naštejte sloje modela TCP/IP.** Fizični, podatkovni, omrežni, transportni, aplikacijski (L1 to L5).

</details>

<details>
<summary><b>P3a: buses (16–22)</b></summary>

16. **V čem se vodilo razlikuje od omrežja?** On a bus all devices get the same signal over one path. In a network every device has its own path, and connections are made as needed.
17. **Kaj je sinhrono vodilo?** One with a separate clock signal, which says when to read bits. Examples: I2C, SPI, DDR.
18. **Kako sprejemnik na asinhronem vodilu ve, kdaj brati?** A start bit marks the beginning, and both sides are set to the same speed in advance.
19. **Zakaj so zaporedna vodila danes pogosta?** Fewer wires, less trouble with timing between them, and less crosstalk (**presluh**).
20. **Kako I2C izbere napravo in kako SPI?** I2C sends a 7-bit address on the data line. SPI has a separate SS/CS wire for each device.
21. **Kaj pomeni 8N1?** 8 data bits, no parity, 1 stop bit. With the start bit that is 10 bits for one character.
22. **Čemu služi paritetni bit?** To detect a single wrong bit in a character. It can't repair it.

</details>

<details>
<summary><b>P3b: Ethernet (23–30)</b></summary>

23. **Koliko bitov ima naslov MAC in kaj je OUI?** 48 bits. OUI is the first 3 bytes, which say who made the card.
24. **Kako stikalo gradi tabelo MAC?** It reads the **source** address of each frame and notes the port it came from. Entries are deleted after 300 s.
25. **Kaj naredi stikalo z broadcast okvirom?** It sends it to all active output ports, except the one it came from.
26. **Kolikšna je največja velikost okvira in koliko je koristne vsebine?** 1518 bytes, of which at most 1500 are data. Header and tail are 18.
27. **Čemu služi FCS?** It holds a CRC value, with which the receiver finds errors in the frame.
28. **Kaj je broadcast domena in kaj jo omeji?** All devices that get a broadcast frame. A router or a VLAN limits it, a plain switch doesn't.
29. **Kaj omogoča VLAN?** Several separate virtual LANs on the same physical equipment.
30. **Na katerih slojih delujejo obnavljalnik, stikalo in usmerjevalnik?** L1, L2, L3.

</details>

<details>
<summary><b>P4: IP (31–41)</b></summary>

31. **Iz česa je sestavljen naslov IP?** From the network part (**NetID**) and the device part (**HostID**). The mask says where the border is.
32. **Katera dva naslova v podomrežju sta rezervirana?** The first (all zeros in the host part, **omrežni naslov**) and the last (all ones, **broadcast**).
33. **Kateri so zasebni naslovni prostori?** 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.
34. **Kaj pomeni, da je IP best-effort in nepovezaven?** It sends without a set-up and doesn't guarantee delivery. Repairing is left to higher layers, for example TCP.
35. **Kdaj je dostava lokalna in kdaj oddaljena?** Local: both devices are in the same network, so the frame goes directly. Remote: the packet goes to the default gateway.
36. **Kaj dela ARP?** It finds the MAC address that belongs to an IP address in the local network.
37. **Kateri so štirje koraki DHCP?** Discover, offer, request, ACK.
38. **Kateri parametri so potrebni za IP povezavo?** IP address, mask and default gateway. For names you also need a DNS server.
39. **Kaj dela NAT?** It replaces private source addresses with one public one, and keeps a table so that answers get back to the right device.
40. **Čemu služi ICMP?** For messages about errors and for checking the network, for example with ping.
41. **Naštejte tri razlike IPv6.** 128-bit addresses, no broadcast, a simpler header with a fixed length (40 bytes). Neighbor Discovery replaces ARP.

</details>

<details>
<summary><b>P5: transport (42–47)</b></summary>

42. **Kje teče transportni sloj?** Only in end devices (**end-to-end**), not in routers.
43. **Kaj so vrata?** A 16-bit number (0 to 65 535) that says which program gets the data.
44. **Kaj je vtičnica in kaj transportni naslov?** A socket is IP address, port and protocol. The transport address joins two sockets and marks one flow.
45. **Kako TCP zagotovi zanesljivost?** With sequence numbers, acknowledgements, and sending lost or damaged segments again.
46. **Kaj je razlika med kontrolo toka in preprečevanjem zasičenja?** Flow control protects the receiver. Congestion avoidance protects the network.
47. **Kdaj izberemo UDP?** When low delay matters more than every packet: voice, live video, short questions like DNS.

</details>

<details>
<summary><b>P6a: radio (48–53)</b></summary>

48. **Kaj je dBm?** A power compared with 1 mW, written as a logarithm. 0 dBm = 1 mW.
49. **Kaj pomenita +3 dB in −10 dB?** Twice the power, and a tenth of the power.
50. **Kaj je dobitek antene?** How much an antenna focuses power in one direction compared with a reference (**dBi**: with an isotropic one).
51. **Kaj vpliva na moč sprejetega signala po Friisu?** Transmit power, the gain of both antennas, carrier frequency and distance.
52. **Kaj se zgodi, če nosilno frekvenco podvojimo?** The received power falls to a quarter (−6 dB).
53. **Zakaj imajo višje frekvence kljub temu večje kapacitete?** Because there is more free bandwidth up there, and capacity grows directly with B.

</details>

<details>
<summary><b>P6b: Wi-Fi (54–59)</b></summary>

54. **Kaj dela dostopovna točka?** It joins wireless devices to the wired network.
55. **Zakaj na 2,4 GHz priporočamo kanale 1, 6 in 11?** Centres are 5 MHz apart and channels are 20 MHz wide, so neighbours overlap. These three don't.
56. **Kaj je SSID?** The name of a wireless network. Access points with the same SSID differ by MAC address.
57. **Zakaj filtriranje MAC in skrivanje SSID nista dobra zaščita?** Both can be read from radio traffic, and a MAC address can be copied.
58. **Kakšna je razlika med PSK in 802.1x?** PSK is one shared password (home). 802.1x gives every user their own login through a RADIUS server.
59. **Kaj je novega v WPA3?** SAE, which makes guessing passwords with a dictionary harder, and longer keys for companies.

</details>

<details>
<summary><b>P7: mobile (60–65)</b></summary>

60. **Kaj je celičnost in zakaj jo uporabljamo?** The area is split into cells, and frequencies are used again in cells far enough apart. So a limited spectrum serves more users.
61. **Zakaj v mestih gradimo manjše celice?** More cells in the same area means more total capacity.
62. **Kaj dela UPF?** It carries user data between the radio part and the data network. It is the only core function that does.
63. **Kaj delata AMF in SMF?** AMF: access, sign-in and mobility. SMF: data sessions, IP addresses, control of the UPF.
64. **Kakšna je razlika med NSA in SA?** NSA is 5G radio with the 4G core. SA is 5G radio with the 5G core.
65. **Kaj je virtualizacija omrežnih funkcij (NFV)?** Network functions are programs on ordinary servers, and no longer special boxes.

</details>

<details>
<summary><b>P8a, P8b: applications and DNS (66–72)</b></summary>

66. **Kako deluje načelo odjemalec-strežnik?** The client sends a request, the server processes it and returns a response.
67. **Čemu služita SMTP in IMAP?** SMTP sends mail and passes it between servers. IMAP lets you read it from several devices.
68. **Kaj je SSH?** An encrypted connection to the command line of another computer, port 22.
69. **Čemu služi DNS?** It changes domain names into IP addresses, and the other way.
70. **Katere vrste strežnikov DNS poznamo?** Local (resolver), root (**korenski**), TLD and authoritative (**pooblaščeni**).
71. **Zakaj je DNS porazdeljen?** No single point of failure, quicker answers, easier management.
72. **Kaj je DNS spoofing in kaj pomaga?** False answers to DNS questions. DNSSEC proves that an answer is real. DoH and DoT encrypt the question.

</details>

<details>
<summary><b>P9a, P9b: web and IoT (73–79)</b></summary>

73. **Iz česa je sestavljen URL?** Protocol, domain name, port, path and name of the resource, and parameters after the question mark.
74. **Kakšna je razlika med GET in POST?** GET asks for a resource, its parameters are in the URL and it has no body. POST sends data in the body.
75. **Kaj pomenijo kode 2xx, 3xx, 4xx in 5xx?** Success, redirection, client error, server error.
76. **Kaj pomeni, da je HTTP stateless?** It doesn't remember earlier requests. The developer has to take care of state.
77. **Kaj je HTTPS?** HTTP over TLS, port 443. TLS sits between HTTP and TCP and keeps the content secret.
78. **Zakaj IoT potrebuje posebne protokole?** Many devices, small messages, little energy and weak hardware.
79. **Kako deluje MQTT?** A device publishes a message to a topic (**tema**), and the **broker** passes it to everyone who has subscribed.

</details>

<details>
<summary><b>P10a, P8d: cloud and wired access (80–84)</b></summary>

80. **Kakšna je razlika med virtualnim strežnikom in kontejnerjem?** A virtual machine has its own operating system. A container shares it with the host and holds one application.
81. **Katere namestitvene modele oblaka poznamo?** Private, public, hybrid (and community).
82. **Kaj je CDN in zakaj ga uporabljamo?** A network of servers that keeps content near users. Quicker pages, less load on the main server, protection against DDoS.
83. **Zakaj je VDSL počasnejši na daljši razdalji?** Copper weakens the signal more with distance, and neighbours in the same cable add crosstalk (**presluh**).
84. **Kako deluje GPON?** One fibre goes from the OLT to a passive splitter and on to up to 64 users. Down everybody gets the encrypted traffic, up they take turns (TDMA).

</details>

## Mistakes in the materials

Small errors that can confuse a beginner.

| Where | It says | Correct |
|---|---|---|
| [Vadnica](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>), bottom of every page | 2^14 = 16386 | 16 384 |
| P5 p6 | ports 0 to 65355 | 0 to **65 535** |
| P4 p11 | a "32 bit" number in one piece that has only 31 digits | the line below it, in four groups, is right |
| P1 p29 | "8000 kHz" | 8000 Hz (8 kHz) |
| P6a p10 | "−10 dB pomeni moč 0,1 mW" | −10 **dBm** |
| P3a p11 and p25 | USB once asynchronous, once "sinhrona" | the slides disagree, and the textbook (p72) says "sinhrono" too. It has no clock wire, so by the definition on the Pomni slide p11 it is asynchronous. Ask if you need to know |
| P3a p9 (and the textbook p66) | XON is ASCII 13 | XON is **17** in the ASCII table (13 is Enter). XOFF = 19 is right |
| P3b p12 | the bit "1" means broadcast | 1 means a group: multicast or broadcast |
| P9a p22 (Pomni) | HTML is a kind of XML ("podzvrst jezika XML") | they look alike (tags and attributes), but HTML has its own rules. Only XHTML is XML. This is general knowledge, not from the slides. On the exam the slide's version is probably what they expect |
| P9b p29 | LoRaWAN: 70 s per device per day for 100 devices | not surely wrong, but the slide doesn't show how. 1 % of a day is 864 s. Split among 100 devices that is 8.64 s, and with 8 channels 69 s, which is my guess at what they meant. The number to quote is the one on the slide |
| P9b p41 | mMTC up to 200 000 devices per km² in the text, 1 million in the picture | the 5G requirement is **1 million** per km² (ITU, not from the slides) |
| P9b p40 and Vaja 11 | ThingSpeak every 15 s, and every 30 s | name the source in your answer |
