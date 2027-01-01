# Komunikacijski sistemi from zero: 12 lessons

For someone who knows nothing yet. One lesson per slot in [PLAN.md](PLAN.md). The exam is in Slovenian, so the Slovenian terms are in **bold**: learn those words, they are what you write on the paper.

| Lesson | Date | Topic | Lecture |
|---|---|---|---|
| [L1](#l1-2-jan-from-a-voice-to-bits) | Sat 2 Jan | Signals, bits, bytes, rates, sampling, capacity | P1 |
| [L2](#l2-3-jan-networks-layers-and-binary) | Sun 3 Jan | Networks, packets, layers, binary | P2 |
| [L3](#l3-4-jan-buses-and-the-rs-232-frame) | Mon 4 Jan | Buses, RS-232 frame and speed | P3a |
| [L4](#l4-6-jan-ethernet-and-the-switch) | Wed 6 Jan | Ethernet, MAC, switch, frame | P3b |
| [L5](#l5-8-jan-ip-addresses-and-easy-masks) | Fri 8 Jan | IP address, masks /8 /16 /24, gateway, DHCP, ARP | P4 |
| [L6](#l6-9-jan-subnets-with-any-mask) | Sat 9 Jan | Subnets with any mask, splitting a network | P4, Vaja 5 |
| [L7](#l7-10-jan-ports-tcp-udp-and-nat) | Sun 10 Jan | Ports, TCP, UDP, NAT | P5, P4 |
| [L8](#l8-11-jan-db-and-dbm-without-a-calculator) | Mon 11 Jan | dB, dBm, Friis | P6a, Vaja 8 |
| [L9](#l9-13-jan-wi-fi) | Wed 13 Jan | Wi-Fi channels, security, OFDMA | P6b |
| [L10](#l10-14-jan-mobile-networks-and-5g) | Thu 14 Jan | Cells, 5G core, frequency and capacity | P7 |
| [L11](#l11-16-jan-applications-and-dns) | Sat 16 Jan | Client and server, protocols, DNS | P8a, P8b |
| [L12](#l12-18-jan-web-iot-cloud-wired-access) | Mon 18 Jan | Web, IoT, cloud, wired access | P9a, P9b, P10a, P8d |

**How to read page numbers.** `P1 p20` means page 20 of the PDF file, not the small number printed on the slide. They are different.

**How to do a lesson.** Read "The idea" once. Copy "Do it with me" on paper while you read it. Close the page and do it again. Then do "Your turn". If you have only 45 minutes, the exercises matter more than the reading.

In calculations I write a decimal point (1.5). On a Slovenian exam write a comma (1,5).

---

## L1 (2 Jan): from a voice to bits

**In one sentence:** a communication system takes something (your voice, a photo), turns it into ones and zeros, and sends them over a wire, glass or air so that the other side can rebuild it.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| source, sink | **izvor, ponor** | where the information starts, where it ends |
| channel | **komunikacijski kanal** | everything between them that carries the signal |
| transmission path | **prenosna pot** | the physical thing: wire, fibre, air |
| sampling | **vzorčenje** | measuring the signal at equal time steps |
| quantisation | **kvantizacija** | rounding each measured value to one of a few allowed levels |
| bit, byte | **bit, oktet (bajt)** | one 0 or 1; a group of 8 bits |
| bit rate | **bitna hitrost** | how many bits pass each second, in bit/s |
| symbol | **simbol** | one piece of signal, which carries one or more bits |
| bandwidth | **pasovna širina** | how wide a range of frequencies you may use, in Hz |
| noise | **šum** | the random signal you don't want |

### The idea

```mermaid
flowchart LR
    A["Izvor<br/>voice"] --> B["Izvorni pretvornik<br/>microphone, A/D"]
    B --> C["Izvorni kodirnik<br/>removes what is not needed"]
    C --> D["Kanalski kodirnik<br/>adds protection bits"]
    D --> E["Signalni generator, modulator<br/>bits to signal"]
    E --> F["Prenosna pot<br/>wire, fibre, air"]
    F --> G["the same boxes<br/>in reverse"]
    G --> H["Ponor"]
```

Two boxes sound alike but do opposite things. The **izvorni kodirnik** takes away bits nobody needs (MP3, ZIP). The **kanalski kodirnik** adds extra bits (**redundanca**) so that errors can be found and fixed. Further on, the **signalni generator** turns bits into pieces of signal, and the **modulator** moves that signal to the frequency you want to send on.

**From voice to bits** is called A/D conversion and has two steps:

1. **Vzorčenje.** Measure the signal many times per second. The rule (Nyquist-Shannon) says: sample at least twice as fast as the highest frequency in the signal.

```math
f_{vz} \ge 2 \cdot f_{max} \qquad T_{vz} = \frac{1}{f_{vz}}
```

   $f_{max}$ is the highest frequency in the signal, $f_{vz}$ is how many samples you take per second (both in Hz, which means "per second"), $T_{vz}$ is the time between two samples (in seconds). If you sample too slowly, high frequencies pretend to be low ones. That is **prekrivanje (aliasing)**, and it is why a filter comes first.

2. **Kvantizacija.** Round each sample to the nearest allowed level. With $n$ bits you have $2^n$ levels. The rounding error is **kvantizacijski šum**. You never get it back.

**Sizes and speeds.** This small table prevents half of the mistakes in this subject:

| | Letter | Prefix means | Example |
|---|---|---|---|
| File size | **B** = byte = 8 bits | 1 kB = 1024 B, 1 MB = 1024 kB | a 3 MB photo |
| Speed | **b** = bit | 1 kbit/s = 1000 bit/s, 1 Mbit/s = 1 000 000 bit/s | a 24 Mbit/s link |

This is the convention of the course (Vaja 8 avditorna p4): 1024 for files, 1000 for speeds. Frequencies also use 1000: 1 kHz = 1000 Hz, 1 MHz = 1 000 000 Hz, 1 GHz = 1 000 000 000 Hz.

**Time to send a file:**

```math
t = \frac{\text{size in bits}}{\text{rate in bit/s}}
```

There is also a second delay: the signal needs time to travel. It is distance divided by speed. In fibre the speed is about 200 000 km/s (general knowledge, not on the slides), so 1000 km takes 5 ms. The first delay depends on file size, the second only on distance.

**How fast can a channel be?** Shannon-Hartley gives the absolute limit:

```math
C = B \cdot \log_2\left(1 + \frac{S}{N}\right)
```

- $C$ is the **kapaciteta kanala** in bit/s.
- $B$ is the bandwidth in Hz.
- $S$ and $N$ are the powers of signal and noise in watts. Their ratio has no unit.
- $\log_2(x)$ asks: "2 to what power gives $x$?" So $\log_2 8 = 3$, because $2^3 = 8$.

### Do it with me: a very easy one

How long does a 3 MB photo take at 24 Mbit/s?

1. Size in bytes: $3 \cdot 1024 \cdot 1024 = 3\,145\,728$ B. Because 1 MB = 1024 kB and 1 kB = 1024 B.
2. Size in bits: $3\,145\,728 \cdot 8 = 25\,165\,824$ bits. Because the speed is in bits, and 1 byte = 8 bits.
3. Speed: $24 \cdot 1\,000\,000 = 24\,000\,000$ bit/s.
4. Divide: $25\,165\,824 / 24\,000\,000 = 1.05$ s.

Quick check in your head: 3 MB is about 24 Mbit, at 24 Mbit/s that is about 1 second. Always do this check.

### Do it with me: exam level

**A. Digitising speech** (P1 p20 and p21). A phone signal contains frequencies up to 4 kHz. Each sample gets 8 bits. Find the sampling frequency, the time between samples and the bit rate.

1. $f_{vz} = 2 \cdot f_{max} = 2 \cdot 4000 = 8000$ Hz. That is 8000 samples every second.
2. $T_{vz} = 1 / 8000 = 0.000125$ s $= 125$ µs. One µs is a millionth of a second.
3. Number of levels: $2^8 = 256$.
4. Bit rate: samples per second times bits per sample, $8000 \cdot 8 = 64\,000$ bit/s $= 64$ kbit/s. This is the number on the slide.
5. Extra: one minute is $64\,000 \cdot 60 = 3\,840\,000$ bits. Divide by 8: $480\,000$ B. Divide by 1024: $468.75$ kB.

**B. Drawing a BFSK signal** (the task on P1 p47). BFSK means: a 1 is sent as one frequency, a 0 as another. Symbol 1 is 100 kHz, symbol 2 is 120 kHz. Both last 1 ms and have amplitude 1 V (the wave swings between +1 V and −1 V). A "1" becomes symbol 1, a "0" becomes symbol 2. Draw the signal for 10011.

1. Five bits, one bit per symbol, so five symbols. Each lasts 1 ms, so the whole drawing is 5 ms.
2. Write the bits above the time axis:

```text
bit        1         0         0         1         1
f      100 kHz   120 kHz   120 kHz   100 kHz   100 kHz
t   0 -------- 1 -------- 2 -------- 3 -------- 4 -------- 5 ms
y axis: voltage from -1 V to +1 V
```

3. How many waves fit in one symbol? Frequency times time: $100\,000 \cdot 0.001 = 100$ waves for a 1, and $120\,000 \cdot 0.001 = 120$ waves for a 0. You can't draw 100 waves. Draw a few, denser for the 0, and write the frequency next to them.
4. The amplitude stays 1 V all the time, because only the frequency changes.
5. Spectrum (**frekvenčni spekter**, the picture of which frequencies are in the signal): x axis frequency in kHz, y axis amplitude in V. Two peaks, at 100 kHz and at 120 kHz. (In reality each peak has some width, because each symbol is short.)
6. The task says: units on both axes are obligatory. That is free points.
7. Bit rate: 1 bit per 1 ms $= 1000$ bit/s. To go faster you can make symbols shorter (they then need more bandwidth), or use more different symbols so that each carries more bits (they are then harder to tell apart in noise).

### Your turn

1. A 700 MB file, 20 Mbit/s. How long? (This file size is from Vaja 8 p2.)
2. Music up to 20 kHz. What is the lowest sampling frequency? A CD uses 44 100 Hz, 16 bits per sample and 2 channels, left and right (not on the slides). What bit rate is that?
3. A channel has $B = 20$ MHz and $S/N = 15$. Find $C$. Then find it again (a) with twice the bandwidth and the same $S/N$, (b) with the old bandwidth and $S/N = 31$.

<details>
<summary>Answers</summary>

1. $700 \cdot 1024 \cdot 1024 \cdot 8 = 5\,872\,025\,600$ bits. Divided by $20\,000\,000$ gives 293.6 s, almost 5 minutes.
2. At least $2 \cdot 20 = 40$ kHz. CD: $44\,100 \cdot 16 \cdot 2 = 1\,411\,200$ bit/s, about 1.4 Mbit/s.
3. $1 + 15 = 16$ and $\log_2 16 = 4$, so $C = 20 \cdot 4 = 80$ Mbit/s ($B$ in MHz gives $C$ in Mbit/s). (a) $40 \cdot 4 = 160$ Mbit/s, twice as much. (b) $1 + 31 = 32$, $\log_2 32 = 5$, $C = 100$ Mbit/s. Twice the signal gave only 25 % more. This is the point of the formula: bandwidth helps a lot, power helps a little.

</details>

### Stuck?

- **You forgot the 8.** Files are in bytes, speeds in bits. If your answer is 8 times too small, this is why.
- **You mixed 1000 and 1024.** 1024 for files, 1000 for speeds.
- **You put dB into Shannon.** dB is another way to write a ratio (lesson L8). $S/N$ in the formula is an ordinary ratio. If it is given as 30 dB, first change it to 1000.
- **Bit rate and symbol rate are not the same.** With 4 different symbols each carries 2 bits, so the bit rate is twice the symbol rate.

### Done when

You can draw the chain from izvor to ponor from memory and say in one sentence what each box does, and you can get 64 kbit/s from "4 kHz, 8 bits" without looking.

### Next

[P1](<../originals/Komunikacijski sistemi/1 Predavanja/03 P1 - Osnovni pojmi - elementi komunikacijskega sistema.pdf>) p11, p18, p20, p21, p25, p35, p37, p39, p40, p43, p51. These are the slides the professor marked **Pomni** (remember). Then do the example on p47 once on paper.

---

## L2 (3 Jan): networks, layers and binary

**In one sentence:** a network lets many devices share the same wires by cutting data into small addressed packets, and the work is split into five layers so that each one has an easy job.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| terminal | **terminal, končna naprava** | a phone, a laptop, a server |
| network element | **omrežni element** | a device inside the network (switch, router) |
| access part, core | **dostopovni del, jedro** | the part users connect to, the fast middle |
| forwarding | **posredovanje** | passing data on towards the destination |
| packet switching | **paketno posredovanje** | data in packets, every packet has an address |
| circuit switching | **tokokrogovno posredovanje** | a reserved path for the whole call |
| header, body | **glava, telo** | control information, your data |
| protocol data unit | **protokolna podatkovna enota (PDU)** | the general name for "one packet" |
| layer | **sloj, plast** | one level of the work |
| encapsulation | **gnezdenje, enkapsulacija** | putting a packet inside another one |

### The idea

**Packets are letters.** You write an address on every envelope, and the post office can send each letter a different way. A **circuit** is a private tunnel: you book it first, it is yours even when you are silent, and you close it at the end.

| | **Paketno** | **Tokokrogovno** |
|---|---|---|
| Addresses | in every packet | control messages (**signalizacija**) set up the path in advance |
| Before sending | nothing is needed | **vzpostavitev zveze** (set-up) |
| Resources | shared, good use of the link | reserved for you |
| Delay | can change, packets can get lost | constant |
| Examples | IP, Ethernet | ISDN (old digital phone line), GSM (2G) calls, WDM (several colours of light in one fibre) |

**The five layers** (P2 p16). Learn this table by heart. Nearly every lecture after this one is a row in it.

| Layer | Slovenian | Job | Address | PDU | Device |
|---|---|---|---|---|---|
| L5 | **aplikacijski** | what the program wants (web, mail) | name, URL | message | end devices |
| L4 | **transportni** | which program on the device | port | segment (TCP), datagram (UDP) | end devices |
| L3 | **omrežni** | which device in the world | IP address | IP packet (**datagram**) | **usmerjevalnik** (router) |
| L2 | **podatkovni** | the next hop in the local network | MAC address | **okvir** (frame) | **stikalo** (switch) |
| L1 | **fizični** | bits as voltage, light or radio | none | bits | **obnavljalnik** (repeater) |

TCP, UDP and ports come in L7. For now they are only names in the table.

**Gnezdenje** is a letter in an envelope in a bigger envelope:

```text
L5                            [ data ]
L4               [ TCP header | data ]
L3   [ IP header | TCP header | data ]
L2 [ Eth header | IP header | TCP header | data | Eth tail ]
```

The sender adds a header on the way down. The receiver removes them on the way up. A switch only reads the L2 envelope, a router opens it and reads L3.

**Binary.** Computers write numbers with only 0 and 1. In the number 352 the places are worth 100, 10 and 1. In binary each place is worth twice the one on its right. For 8 bits:

```text
place value   128   64   32   16    8    4    2    1
```

Learn these eight numbers now. IP addresses, masks and RS-232 all use them. With $n$ bits you can write $2^n$ different values:

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 16 | 32 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $2^n$ | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 1024 | 65 536 | 4 294 967 296 |

### Do it with me: a very easy one

Write 77 in binary with 8 bits. Go from left to right and ask "does it fit?"

| Place | Fits into what is left? | Bit | Left over |
|---|---|---|---|
| 128 | no, 77 is smaller | 0 | 77 |
| 64 | yes | 1 | 77 − 64 = 13 |
| 32 | no | 0 | 13 |
| 16 | no | 0 | 13 |
| 8 | yes | 1 | 13 − 8 = 5 |
| 4 | yes | 1 | 5 − 4 = 1 |
| 2 | no | 0 | 1 |
| 1 | yes | 1 | 0 |

Read the bits from the top: **01001101**. Check: $64 + 8 + 4 + 1 = 77$.

Back to decimal is easier: add the places where there is a 1. $10110100 = 128 + 32 + 16 + 4 = 180$.

### Do it with me: exam level

**A. The address from P4 p11.** Turn 10101001 11000111 01000101 10001001 into the usual form.

1. 10101001: $128 + 32 + 8 + 1 = 169$
2. 11000111: $128 + 64 + 4 + 2 + 1 = 199$
3. 01000101: $64 + 4 + 1 = 69$
4. 10001001: $128 + 8 + 1 = 137$

Answer: **169.199.69.137**. This is an IPv4 address: 32 bits in four groups of 8.

**B. What happens to the envelopes?** Your laptop opens a web page. Between you and the server there is a switch and a router. Who looks at what?

1. The browser makes an HTTP request, "give me this page" (L5).
2. TCP adds ports: source port is your browser, destination port 80 is the web server (L4).
3. IP adds your IP address and the server's IP address (L3).
4. Ethernet adds your MAC address and the **router's** MAC address (L2), because the router is the next hop.
5. The switch reads the destination MAC address and sends the frame to the router. It changes nothing.
6. The router removes the Ethernet envelope, reads the IP destination, and puts the packet in a **new** L2 envelope for the next hop.
7. The server removes everything from L2 to L4 and gives the request to the web program.

One sentence to remember: **the MAC addresses change at every router, the destination IP address stays the same all the way.**

### Your turn

1. Write 45 and 200 in binary with 8 bits.
2. Write 11100000 and 10101100 in decimal.
3. Put in order from the outermost envelope to the innermost: TCP header, data, Ethernet header, IP header. Which device reads only the outermost one?

<details>
<summary>Answers</summary>

1. $45 = 32 + 8 + 4 + 1$, so 00101101. $200 = 128 + 64 + 8$, so 11001000.
2. $128 + 64 + 32 = 224$. $128 + 32 + 8 + 4 = 172$.
3. Ethernet header, IP header, TCP header, data. The switch (**stikalo**).

</details>

### Stuck?

- **Your binary number has fewer than 8 digits.** Put zeros in front: 5 is 00000101.
- **You thought "transport" in P2 p15 is TCP.** The slide itself says it is not. There it means carrying bits through the access network.
- **Packet = frame = segment?** All are PDUs. The name only tells you which layer you are on.

### Done when

You can write the layer table (name, address, PDU, device) on an empty page, and you can change any number from 0 to 255 to binary in under 30 seconds.

### Next

[P2](<../originals/Komunikacijski sistemi/1 Predavanja/04 P2 - Osnovni pojmi - komunikacijska omrežja.pdf>) p4, p6, p8, p9 (marked Pomni), then p11, p12 and p16. [Vaja 5 avditorna](<../originals/Komunikacijski sistemi/2 Vaje/07 Vaja 5 - Avditorna - Nastavitve IP in računanje.pdf>) p8 and p9 show shortcuts for binary.

---

## L3 (4 Jan): buses and the RS-232 frame

**In one sentence:** a bus is a shared set of wires over which chips and devices close to each other talk, and the whole question is how the receiver knows when each bit starts.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| bus | **vodilo** | a shared signal path, all devices see the same signal |
| serial, parallel | **zaporedno (serijsko), vzporedno (paralelno)** | bits one after another, or many at once on many wires |
| synchronous | **sinhrono** | there is a separate clock wire |
| asynchronous | **asinhrono** | no clock wire, both sides agree on the speed in advance |
| clock | **ura, takt** | the signal that says "read the bit now" |
| parity bit | **paritetni bit** | one extra bit for finding an error |
| master, slave | **gospodar, suženj** (also nadrejen, podrejen) | who leads, who answers |
| effective rate | **efektivna (koristna) hitrost** | useful data bits per second |

### The idea

**Bus or network?** On a bus everybody hears the same signal on one path, so the length is limited. A network joins many separate paths (P3a p7).

**The receiver must know two things** (P3a p11): when the sender starts, and when to read each bit. A synchronous bus sends the clock on its own wire. An asynchronous bus has no clock wire, so each character begins with a **start bit** and both sides must be set to the same speed. The slide warns you: it is wrong to say that an asynchronous bus doesn't care about timing.

| Bus | Clock wire? | Wires | How it picks a device | Used for |
|---|---|---|---|---|
| **RS-232** | no | TXD, RXD, GND | it doesn't, only two devices | old serial ports, text consoles of devices |
| **CAN** | no | CAN-H, CAN-L, GND * | by an identifier in the frame * | cars, very robust |
| **I2C** | yes | SDA (data), SCL (clock) | 7-bit address, then 1 bit: 0 write, 1 read | sensors, slow and with few wires |
| **SPI** | yes | SCLK, MOSI, MISO, SS/CS | a separate select wire for each device | displays, SD cards, fast |
| **DDR5** | yes | 64 or more in parallel | memory address lines | RAM, at most about 15 cm long |

\* Not on the slides, this is from the [textbook](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) p71 and p72.

USB is a tree: a host (the computer) at the top, hubs below, up to 127 devices. The Pomni slide P3a p11 lists it as asynchronous, but p25 and the textbook (p72) call it "sinhrona". The textbook also says it has no clock wire. If you are asked, write that.

**RS-232 frame.** Every character is packed like this:

```text
idle 1 | START 0 | data bits, smallest first | parity (optional) | STOP 1 | idle 1
```

The setting **8N1** means 8 data bits, **N**o parity, **1** stop bit. **E** is even parity (**soda**), **O** is odd parity (**liha**).

**Even parity:** choose the parity bit so that the number of ones, parity bit included, is even. So: odd number of ones in the data gives parity 1, even number gives 0.

### Do it with me: a very easy one

9600 bit/s, setting 8N1. How many characters per second, and how many useful bits per second?

1. Bits on the wire for one character: 1 start + 8 data + 0 parity + 1 stop = 10.
2. Characters per second: $9600 / 10 = 960$.
3. Useful bits: 8 of every 10. $9600 \cdot 8 / 10 = 7680$ bit/s. This is the number on P3a p15.

### Do it with me: exam level

**A. Draw the frame for the letter J, setting 8E1** (P3a p15).

1. J is number 74 in the ASCII table, a list that gives every character a number. $74 = 64 + 8 + 2$, so 01001010.
2. RS-232 sends the smallest bit first, so write it backwards: 0 1 0 1 0 0 1 0.
3. Count ones: there are 3. That is odd, so the even parity bit is 1.
4. Put it together:

| start | b0 | b1 | b2 | b3 | b4 | b5 | b6 | b7 | parity | stop |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 |

5. Voltage: in RS-232 a logical 0 is **positive** (+3 to +15 V) and a logical 1 is **negative** (−3 to −15 V). So the drawing looks upside down. The start bit goes up.
6. Time: 11 bits at 9600 bit/s take $11 / 9600 = 1.146$ ms.

**B. How long does a file take?** (Vaja 4, NALOGA D.) A 10 kB text file, 1200 bit/s, 8N1.

1. Characters: $10 \cdot 1024 = 10\,240$ bytes, and one byte is one character.
2. Each costs 10 bits on the wire: $10\,240 \cdot 10 = 102\,400$ bits.
3. Time: $102\,400 / 1200 = 85.3$ s.
4. Without start and stop bits it would be $10\,240 \cdot 8 / 1200 = 68.3$ s. Vaja 8 avditorna p5 has this same example "without overhead" and gives 68,2 s (they cut the digits off). So read whether the question mentions 8N1.
5. In the lab the measured time is longer than the calculated one, because there can be gaps between characters. If you measured 90 s: real bit rate $102\,400 / 90 = 1138$ bit/s, and $10\,240 / 90 = 113.8$ characters per second.

### Your turn

1. 115 200 bit/s, 8N1. Characters per second? Useful bit rate?
2. Write the 8E1 frame for the letter C (ASCII 67).
3. At 9600 bit/s, compare 7E1, 8N1 and 8E2: bits per character, characters per second, useful bit rate.

<details>
<summary>Answers</summary>

1. $115\,200 / 10 = 11\,520$ characters per second. Useful: $11\,520 \cdot 8 = 92\,160$ bit/s.
2. $67 = 64 + 2 + 1 = 01000011$. Smallest first: 1 1 0 0 0 0 1 0. Three ones, so parity 1. Frame: **0 | 1 1 0 0 0 0 1 0 | 1 | 1**.
3. 

| | bits per character | characters/s | useful bit/s |
|---|---|---|---|
| 7E1 | 1 + 7 + 1 + 1 = 10 | 960 | 960 · 7 = 6720 |
| 8N1 | 1 + 8 + 0 + 1 = 10 | 960 | 960 · 8 = 7680 |
| 8E2 | 1 + 8 + 1 + 2 = 12 | 800 | 800 · 8 = 6400 |

</details>

### Stuck?

- **You forgot the start bit.** It is always there and it isn't written in "8N1".
- **You sent the bits in reading order.** The smallest bit goes first.
- **TXD to TXD.** Wrong between two computers: what one sends, the other must receive. Cross them (TXD to RXD). That cable is called **null-modem**.
- **Different settings on the two sides.** Then you get rubbish or nothing. Speed, data bits, parity and stop bits must be equal.

### Done when

You get 7680 bit/s from "9600, 8N1" in your head, and you can explain in two sentences how I2C and SPI choose which device they talk to.

### Next

[P3a](<../originals/Komunikacijski sistemi/1 Predavanja/05 P3a - Komunikacijska vodila.pdf>) p3, p7, p11, p12, p20, p22, p23 (marked Pomni), plus p14 to p17 for RS-232. Then [Vaja 4](<../originals/Komunikacijski sistemi/2 Vaje/04 Vaja 4 - Komunikacijska vodila.pdf>) p2 and p3: fill in the tables with calculated numbers.

---

## L4 (6 Jan): Ethernet and the switch

**In one sentence:** Ethernet is how devices in one building send frames to each other, and the switch is the box that learns who is plugged in where.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| local area network | **lokalno omrežje (LAN)** | a network in one home or building |
| frame | **okvir** | the PDU of Ethernet |
| MAC address | **naslov MAC** | 48-bit address of a network card, written in hex |
| switch | **stikalo** | forwards frames by MAC address, layer 2 |
| hub | **vozel** | old box, copies everything to everybody, layer 1 |
| router | **usmerjevalnik** | connects different networks, layer 3 |
| broadcast domain | **broadcast domena** | everyone who hears a "message to all" |
| collision domain | **kolizijska domena** | everyone whose frames could crash into each other |

### The idea

**MAC address.** 48 bits = 6 bytes, for example `3C:86:9A:12:34:56`. Each pair is one byte in hex (digits 0 to 9, then A to F for 10 to 15). The first 3 bytes say who made the card (**OUI**), the last 3 are given by the maker. `FF:FF:FF:FF:FF:FF` means "to everybody" (**broadcast**).

**The switch has one table and three rules** (P3b p23; that it learns from the source address is in the [textbook](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) p80). A **port** (**vrata**) here is a socket on the switch where you plug in a cable. The port in L7 is something else.

1. **Learn:** look at the **source** MAC of each frame and write down the port it came in on. The entry is deleted after 300 s without traffic.
2. **Known destination:** send the frame only out of that one port.
3. **Unknown destination, broadcast or multicast** (a message to a group): send it out of all the other active ports.

**The frame** (P3b p11), sizes in bytes:

```text
| Preamble | SFD | Destination MAC | Source MAC | Type | Data        | FCS |
|    7     |  1  |        6        |     6      |  2   | 46 to 1500  |  4  |
```

- The preamble and SFD wake up the receiver and are not counted in the frame size.
- **Type** says what is inside: 0800 (hex) is IPv4, 0806 is ARP.
- **FCS** is a check number (CRC). If it doesn't match, the frame is broken and thrown away.
- Header and tail: $6 + 6 + 2 + 4 = 18$ bytes. Largest frame: $1500 + 18 = 1518$ bytes. Smallest: $46 + 18 = 64$ bytes. If you have less data, **PAD** bytes fill it up.

**Who stops what?**

| Device | Layer | Splits collision domains? | Splits broadcast domains? |
|---|---|---|---|
| repeater, hub | L1 | no | no |
| bridge, switch | L2 | yes | no (only with **VLAN**) |
| router | L3 | yes | yes |

Three extras, one line each: **VLAN** makes separate virtual LANs on the same switches. **STP** blocks loops, so that you can have spare cables. **PoE** sends power over the network cable.

### Do it with me: a very easy one

Three PCs on a switch: A on port E1, B on E2, C on E3. The table is empty.

| Frame | The switch learns | Where does the frame go? |
|---|---|---|
| A to B | A is on E1 | B is unknown: out of E2 and E3 |
| B to A | B is on E2 | A is known: only E1 |
| A to B | nothing new | B is known now: only E2 |
| C to FF:FF:FF:FF:FF:FF | C is on E3 | broadcast: E1 and E2 |

### Do it with me: exam level

**A. Time and efficiency of a frame.** A full frame (1500 B of data) is sent at 100 Mbit/s. How long does it take, and what part of it is data?

1. Frame size: $1500 + 18 = 1518$ B.
2. In bits: $1518 \cdot 8 = 12\,144$ bits.
3. Time: $12\,144 / 100\,000\,000 = 0.00012144$ s $= 121.44$ µs.
4. Efficiency: $1500 / 1518 = 0.988 = 98.8\,\%$.
5. If you also count the preamble and SFD (8 B): $1500 / 1526 = 98.3\,\%$. Write which one you used.

**B. Count the domains** (drawing from P3b p25). A router has two switches, one on each side. Each switch has 3 PCs.

1. Broadcast domains: only the router stops broadcast. One on each side, so **2**.
2. Collision domains: every port of a switch is its own. Switch 1 has 3 PCs and 1 link to the router, that is 4. Switch 2 the same. Together **8**.
3. If a hub replaced switch 1, that side would be just 1 collision domain, because a hub copies everything. Then the total is $1 + 4 = 5$. The number of broadcast domains stays 2.

### Your turn

1. How many bits is a MAC address, and what do the first three bytes say? Which layer is a router?
2. You want to send 20 B of data in one Ethernet frame. How big is the frame (without preamble)?
3. You have 10 000 B of data. How many frames do you need, and how many bytes go out in total (without preambles)?

<details>
<summary>Answers</summary>

1. 48 bits. The maker of the card (OUI). Layer 3 (it also works on L1 and L2).
2. The data field must have at least 46 B, so 26 B of PAD are added. $46 + 18 = 64$ B.
3. $10\,000 / 1500 = 6.67$, so 7 frames (6 full ones and one with 1000 B). Extra: $7 \cdot 18 = 126$ B. Total $10\,126$ B.

</details>

### Stuck?

- **The switch learns from the source address, not from the destination.** It forwards by the destination.
- **A switch doesn't stop broadcast.** Only a router or a VLAN does.
- **The MAC address is not your IP address.** MAC is for the local network, IP for the whole world. L5 explains why you need both.
- P3b p12 says the last bit of the first byte is 0 for unicast (one device) and 1 for broadcast. More exactly, 1 means "for a group", multicast or broadcast. The example on the slide, 01:00:5E, is multicast.

### Done when

You can draw the frame with all sizes from memory and play the switch for five frames without a mistake.

### Next

[P3b](<../originals/Komunikacijski sistemi/1 Predavanja/06 P3b - Ethernet.pdf>) p3, p8, p10, p21 to p25 (marked Pomni), plus p11, p12 and p26.

---

## L5 (8 Jan): IP addresses and easy masks

**In one sentence:** an IP address says both which network you are in and which device you are there, and the mask says where one part stops and the other begins.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| IP address | **naslov IP** | 32 bits, written as four numbers 0 to 255 |
| subnet mask | **maska podomrežja** | 32 bits: ones, then zeros. Ones mark the network part |
| network address | **omrežni naslov, Network ID** | the first address, host part all zeros |
| host part | **Host ID** | which device inside the network |
| broadcast address | **broadcast naslov** | the last address, host part all ones |
| default gateway | **privzeti prehod** | the router you give everything that isn't local |
| local, remote delivery | **lokalna, oddaljena dostava** | same network, or through a router |

### The idea

Think of a phone number: country code first, then the person. In `193.77.79.5/24` the **/24** means: the first 24 bits are the network, the remaining 8 are the device.

Each of the four numbers is 8 bits. So three masks are very easy, because they cut exactly at a dot:

| Mask | Decimal | Network part | Device part |
|---|---|---|---|
| /8 | 255.0.0.0 | first number | last three |
| /16 | 255.255.0.0 | first two | last two |
| /24 | 255.255.255.0 | first three | last one |

**The five answers they ask for** (the Vadnica sheet wants the first four):

1. **Network ID:** keep the network part, zeros for the rest.
2. **Host ID:** zeros for the network part, keep the rest.
3. **Broadcast:** keep the network part, 255 for the rest.
4. **Number of usable addresses:** $2^{32 - \text{mask}} - 2$. Minus 2 because the first address is the network and the last is the broadcast. No device may have them.
5. First usable = Network ID + 1. Last usable = broadcast − 1.

**How a PC decides where to send** (P4 p28):

```mermaid
flowchart TD
    A["I want to send to an IP address"] --> B{"Same Network ID as mine?"}
    B -- "yes, lokalna dostava" --> C["ARP: who has this IP?<br/>I send the frame to that MAC"]
    B -- "no, oddaljena dostava" --> D["ARP: who has the gateway's IP?<br/>I send the frame to the gateway's MAC"]
    D --> E["The router passes the packet on"]
```

**Four helpers**

- **ARP** finds the MAC address for an IP address in the local network. It asks everybody: "who has this IP?"
- **DHCP** gives your device its settings automatically. Four messages: **discover, offer, request, ACK**. You get an IP address, mask, gateway and usually a DNS server, for a limited time (**najem**).
- **ICMP** reports problems. Two commands use it: `ping` asks a device "are you there?", `tracert` lists the routers on the way.
- **Private addresses** work only inside your home or company: `10.0.0.0/8`, `172.16.0.0/12` (that is 172.16 to 172.31) and `192.168.0.0/16`. So 172.31.255.1 is private and 172.32.1.1 is public.

IP itself is **nepovezaven** (no set-up before sending) and **best-effort**: it tries, but promises nothing. TCP repairs what gets lost.

### Do it with me: a very easy one

Address 192.168.1.77/24.

1. /24 cuts after the third number. Network part: 192.168.1. Device part: 77.
2. Network ID: **192.168.1.0**
3. Host ID: **0.0.0.77**
4. Broadcast: **192.168.1.255**
5. Bits left for devices: $32 - 24 = 8$. All addresses: $2^8 = 256$. Usable: $256 - 2 =$ **254**.
6. First usable 192.168.1.1, last usable 192.168.1.254.

### Do it with me: exam level

**A. From the Vadnica sheet, p6: 32.20.4.33/16.**

1. /16 cuts after the second number. Network part: 32.20. Device part: 4.33.
2. Network ID: **32.20.0.0**
3. Host ID: **0.0.4.33**
4. Broadcast: **32.20.255.255**. Both numbers in the device part become 255, not only the last one.
5. Bits left: $32 - 16 = 16$. Usable: $2^{16} - 2 = 65\,536 - 2 =$ **65 534**.

**B. From p1: 10.68.6.72/8.**

1. /8 cuts after the first number.
2. Network ID **10.0.0.0**, Host ID **0.68.6.72**, broadcast **10.255.255.255**.
3. Usable: $2^{24} - 2 = 16\,777\,216 - 2 =$ **16 777 214**. The power $2^{24}$ is printed at the bottom of the sheet.

**C. Local or remote?** Your PC is 192.168.1.77/24, the gateway is 192.168.1.1. You ping 192.168.1.5 and then 8.8.8.8 (a Google server). Whose MAC address is on the frame?

1. 192.168.1.5 with mask /24 is in network 192.168.1.0. Mine is the same. Local: the frame goes to **the MAC of 192.168.1.5**.
2. 8.8.8.8 is in another network. Remote: the frame goes to **the MAC of the gateway 192.168.1.1**. The destination IP in the packet is still 8.8.8.8.
3. That is why, in Vaja 6 p3, `arp -a` (it prints the IP and MAC pairs your PC knows) shows your neighbour after a ping but never shows 8.8.8.8.

### Your turn

Find Network ID, Host ID, broadcast and the number of usable addresses.

1. 72.8.23.3/24 (Vadnica p2)
2. 129.9.14.20/8 (Vadnica p5)
3. Your PC is 10.60.5.9/16 with gateway 10.60.0.1. You send to 10.60.200.7 and to 10.61.5.9. Which one is local, and whose MAC is on each frame?

<details>
<summary>Answers</summary>

1. 72.8.23.0, 0.0.0.3, 72.8.23.255, 254.
2. 129.0.0.0, 0.9.14.20, 129.255.255.255, 16 777 214.
3. My network is 10.60.0.0. 10.60.200.7 starts with 10.60, so it is local: its own MAC. 10.61.5.9 is in network 10.61.0.0, so it is remote: the MAC of the gateway 10.60.0.1.

</details>

### Stuck?

- **Only the last number became 255.** With /16 two numbers become 255, with /8 three.
- **You forgot the −2.** "Število vseh naslovov" is without −2, "število uporabnih" is with −2. Read the word.
- **"Same first numbers means same network."** Only if the mask says so. 10.60.x and 10.61.x are the same network with /8, and different ones with /16.
- **The home router is called "usmerjevalnik", but P4 p39 says it isn't a real one**, because it doesn't speak routing protocols (OSPF, BGP, RIP). It does NAT (lesson L7).

### Done when

You do a /8, /16 or /24 task from the Vadnica in under a minute, and you can explain why the frame to 8.8.8.8 carries the router's MAC.

### Next

[P4](<../originals/Komunikacijski sistemi/1 Predavanja/07 P4 - Internetne komunikacije - omrežja z IP.pdf>) p3, p5, p9, p16 to p19, p25, p26, p28, p29, p35, p37 (marked Pomni; p30 is for L7). Then the **first** task on pages 7 to 12 of the [Vadnica](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>). On every page of that sheet the first task is /8, /16 or /24, so you can already do all 220 of them.

---

## L6 (9 Jan): subnets with any mask

**In one sentence:** when the mask cuts in the middle of a number, addresses come in blocks, and you only need to find which block you are in.

This is the most predictable calculation in the subject. The Vadnica sheet has 440 tasks of exactly this kind. Take your time here.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| subnet | **podomrežje** | a smaller network cut from a bigger one |
| mask length | **dolžina maske** | the number of ones, the number after the slash |
| all addresses, usable addresses | **vsi naslovi, uporabni naslovi** | with and without the first and the last |
| variable length subnet mask | **VLSM** | cutting a network into subnets, also of different sizes |

### The idea

Take the last number of an address with mask /26. The mask there is 11000000. Two bits belong to the network, six to the device. Six bits give $2^6 = 64$ values, so addresses come in **blocks of 64**:

```text
last number:  0 ... 63 | 64 ... 127 | 128 ... 191 | 192 ... 255
              block 1    block 2      block 3       block 4
```

The first number of a block is the **Network ID**, the last is the **broadcast**.

Learn this table. You can also make it on the edge of the exam paper in one minute: halve the block each time.

| Mask | Bits for devices | Block = all addresses | Usable | Mask number (256 − block) |
|---|---|---|---|---|
| /24 | 8 | 256 | 254 | 0 |
| /25 | 7 | 128 | 126 | 128 |
| /26 | 6 | 64 | 62 | 192 |
| /27 | 5 | 32 | 30 | 224 |
| /28 | 4 | 16 | 14 | 240 |
| /29 | 3 | 8 | 6 | 248 |
| /30 | 2 | 4 | 2 | 252 |

**The method, four steps:**

1. Which number does the mask cut? (/25 to /32: the fourth. /17 to /24: the third. /9 to /16: the second. /1 to /8: the first.)
2. Block size in that number: 2 to the power of the bits left for devices **in that number**. Fourth number: 32 − mask, as in the table. Third number: 24 − mask, so /23 gives $2^1 = 2$, /22 gives $2^2 = 4$, /20 gives $2^4 = 16$.
3. Go in steps of the block: 0, block, 2 · block, ... and stop at the last one that isn't bigger than your number. That is the **Network ID**.
4. Broadcast = start of the next block − 1. Every number to the right of the cut is 0 in the Network ID and 255 in the broadcast.

The number of usable addresses is always $2^{32 - \text{mask}} - 2$. It is block − 2 only when the cut is in the fourth number.

### Do it with me: a very easy one

192.168.10.100/27.

1. /27 cuts the fourth number.
2. Block: 32.
3. 0, 32, 64, **96**, 128. The number 100 is between 96 and 128. Network ID: **192.168.10.96**.
4. Broadcast: $128 - 1 = 127$, so **192.168.10.127**.
5. Host ID: $100 - 96 = 4$, so **0.0.0.4**.
6. Usable: $32 - 2 =$ **30**, from .97 to .126.

### Do it with me: exam level

**A. Vadnica p2: 132.9.33.65/26, this time also in binary.** On the exam you may have to show the bits.

1. Write the fourth number: $65 = 64 + 1 = 01000001$.
2. The mask /26: 24 ones in the first three numbers, then two more: 11000000.
3. Draw a line after the second bit: `01|000001`. Left is network, right is device.
4. Network ID: put zeros on the right: `01|000000` = 64. So **132.9.33.64**.
5. Host ID: keep only the right side: `000001` = 1. So **0.0.0.1**.
6. Broadcast: put ones on the right: `01|111111` = $64 + 63 = 127$. So **132.9.33.127**.
7. Usable: $2^6 - 2 =$ **62**.
8. Check with blocks: 0, **64**, 128. 65 is in the block from 64 to 127. Same result.

**B. The mask cuts the third number: 192.168.15.8/23** (Vaja 5 p2).

1. /23 is one less than /24, so the cut is in the third number.
2. There the mask is 11111110 = 254. Block: $256 - 254 = 2$.
3. Third number 15: 0, 2, 4, ..., **14**, 16. So 15 is in block 14 to 15.
4. Network ID: **192.168.14.0**. (Not 15.0!)
5. Broadcast: the third number is $16 - 1 = 15$, the fourth is 255: **192.168.15.255**.
6. Host ID: third number $15 - 14 = 1$, fourth 8: **0.0.1.8**.
7. All addresses: $2^{32-23} = 2^9 = 512$. Usable: **510**.
8. First usable: 192.168.14.1. Last usable: 192.168.15.254. Mask: 255.255.254.0.

**C. Split 192.168.1.0/24 into 8 equal subnets** (Vaja 5 p3). Give the data for table 3. The board is subnet 1, table 1 is subnet 2, and so on.

1. All addresses: 256. Divided by 8: **32** for each. Usable: **30**.
2. 32 addresses need 5 bits ($2^5 = 32$), so the new mask is $32 - 5 =$ **/27**, that is 255.255.255.224. Another way: 8 subnets need 3 more bits ($2^3 = 8$), and $24 + 3 = 27$.
3. The subnets start at 0, 32, 64, 96, 128, 160, 192, 224.
4. Table 3 is the 4th one: **192.168.1.96/27**.
5. Broadcast **192.168.1.127**, first usable **.97**, last usable **.126**.
6. If all masks become one shorter (/26), two neighbours melt into one block of 64. Table 3 (96) is in block 64 to 127 with table 2 (64). So tables 2 and 3 see each other.

### Your turn

1. 64.7.24.65/25 (Vadnica p1)
2. 72.128.12.132/27 (Vadnica p5)
3. 192.168.186.23/22 (the answer is on P4 p15, look only after you finish)

<details>
<summary>Answers</summary>

1. Block 128, and 65 is in 0 to 127. Network ID 64.7.24.0, Host ID 0.0.0.65, broadcast 64.7.24.127, usable 126.
2. Block 32: 0, 32, 64, 96, **128**, 160. Network ID 72.128.12.128, Host ID 0.0.0.4, broadcast 72.128.12.159, usable 30.
3. The cut is in the third number, mask 252, block 4. 0, 4, ..., **184**, 188. Network ID 192.168.184.0, Host ID 0.0.2.23, broadcast 192.168.187.255, usable $1024 - 2 = 1022$.

Extra (Vaja 5 avditorna p6): which mask do you need for 255 users? /24 has only 254 usable, so you need /23 (510).

</details>

### Stuck?

- **You rounded up.** The Network ID is never bigger than your address.
- **The broadcast is the next Network ID.** No, it is one less.
- **With /23 and /22 you worked on the fourth number.** First ask which number the mask cuts.
- **The sheet prints $2^{14}$ = 16386.** That is a typing mistake, on every page. It is 16 384.

### Done when

You do one whole page of the Vadnica (two tasks) in under 4 minutes, without a mistake, three pages in a row.

### Next

The **second** task on pages 7 to 16 of the [Vadnica](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 5 - Vadnica - Naloge IP računanje.pdf>) (they are all /25, /26 or /27). Then fill in [Vaja 5](<../originals/Komunikacijski sistemi/2 Vaje/06 Vaja 5 - Nastavitve IP in računanje.pdf>) p2 and p3 on paper. Check yourself with this, no internet needed:

```bash
python3 -c "import ipaddress as i; a=i.ip_interface('132.9.33.65/26'); n=a.network; print(n, n.broadcast_address, n.num_addresses-2)"
```

---

## L7 (10 Jan): ports, TCP, UDP and NAT

**In one sentence:** the IP address brings a packet to the right computer, and the port brings it to the right program on it.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| port | **vrata** | a 16-bit number that marks one program, 0 to 65 535 |
| socket | **vtičnica** | IP address + port + protocol |
| transport address | **transportni naslov** | both sockets together, it marks one conversation |
| connection oriented | **povezaven** | set up first, then send |
| acknowledgement | **potrjevanje** | "I got it" |
| flow control | **kontrola pretoka** | don't send faster than the receiver can read |
| congestion avoidance | **preprečevanje zasičenja (zamašitev)** | don't flood the network |
| address translation | **NAT, prenaslavljanje** | changing private addresses to one public address |

### The idea

An IP address is a block of flats. The port is the flat number. Your browser has one flat, your mail another. The transport layer runs only in end devices. Routers carry it but don't look at it (a NAT router is the exception, see below).

**TCP is registered mail. UDP is a postcard.** (P5 p15)

| | **UDP** | **TCP** |
|---|---|---|
| Connection set up first | no | yes (SYN), closed with FIN |
| Ports | yes | yes |
| Lost packets are sent again | no | yes |
| Right order, no duplicates | no | yes |
| Flow control, congestion avoidance | no | yes |
| Simple and quick | yes | no |
| Good for | calls, live video, games, DNS | web, mail, files |

TCP starts with three messages, **trosmerno rokovanje**: SYN ("let's start"), then SYN + ACK ("yes, I start too"), then ACK ("good"). (The name is in the [textbook](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) p109. The slide P5 p14 only says SYN and FIN.)

**Ports to know by heart:**

| 22 | 25, 587 | 53 | 80 | 443 |
|---|---|---|---|---|
| SSH | SMTP (sending mail) | DNS | HTTP | HTTPS |

They are on P5 p7 and P8a p7, except 53, which is not on the slides. What SSH and DNS are comes in L11.

**NAT.** At home every device has a private address, for example 192.168.1.44. The internet doesn't know these. Your home router has one public address. When a packet leaves, the router writes its own public address over yours, and notes in a table who asked. When the answer comes back, it looks in the table and writes your address back.

```mermaid
sequenceDiagram
    participant PC as PC 192.168.1.44
    participant R as Router (NAT) 85.112.221.20
    participant S as Server 212.235.185.13
    PC->>R: SRC 192.168.1.44:1024, DST 212.235.185.13:80
    Note over R: writes the row into the NAT table
    R->>S: SRC 85.112.221.20:1024, DST 212.235.185.13:80
    S->>R: SRC 212.235.185.13:80, DST 85.112.221.20:1024
    Note over R: port 1024 belongs to 192.168.1.44
    R->>PC: SRC 212.235.185.13:80, DST 192.168.1.44:1024
```

### Do it with me: a very easy one

A packet has source 192.168.1.101:49888 and destination 184.31.4.102:80, protocol TCP. What is going on?

1. Destination port 80 is HTTP. Somebody is opening a web page.
2. 49888 is a high number that the PC picked for this one conversation.
3. Socket of the PC: {TCP, 192.168.1.101, 49888}. Socket of the server: {TCP, 184.31.4.102, 80}. Together they are the **transportni naslov**.
4. The answer has everything turned round: source 184.31.4.102:80, destination 192.168.1.101:49888.

### Do it with me: exam level

**Two PCs behind one NAT** (modelled on P4 p31 and p32). PC1 is 192.168.1.44, PC2 is 192.168.1.45, the public address is 85.112.221.20. Both open a page on 212.235.185.13, and by chance both use source port 1024. Fill in the NAT table and say how the router tells the answers apart.

1. PC1's packet leaves: 192.168.1.44:1024 becomes 85.112.221.20:1024. First row in the table.
2. PC2's packet leaves with the same port. The router can't use 85.112.221.20:1024 again, because then the two answers would look the same. It chooses another free port, for example 1025.

| Inside local (private) | Inside global (public) | Outside (server) |
|---|---|---|
| 192.168.1.44:1024 | 85.112.221.20:1024 | 212.235.185.13:80 |
| 192.168.1.45:1024 | 85.112.221.20:1025 | 212.235.185.13:80 |

3. An answer arrives for 85.112.221.20:1025. The router finds the second row, changes the destination to 192.168.1.45:1024 and sends it into the LAN.
4. Something arrives for port 5000, which is not in the table. The router doesn't know whom to give it to, so it drops it. That is why a conversation must begin inside (P4 p31), unless you set up a fixed rule (**destination NAT**).

The slide only shows the simple case where the port stays the same. Changing the port is what routers do when two devices collide.

### Your turn

1. For each one choose TCP or UDP and give one reason: a video call, downloading a PDF, a DNS question.
2. What does a port number of 16 bits mean for the largest port? How many different ports are there?
3. PC 192.168.1.20 sends from port 50000 to 93.184.216.34:443. The public address of the router is 84.20.10.5 and it keeps the port. Write source and destination (a) in the LAN, (b) on the internet, (c) of the answer on the internet, (d) of the answer in the LAN.

<details>
<summary>Answers</summary>

1. Call: UDP, a late packet is useless anyway, so low delay matters more. PDF: TCP, every byte must arrive. DNS: UDP, one short question and one short answer, no need to set up a connection.
2. $2^{16} = 65\,536$ different values, from 0 to 65 535. (P5 p6 says 65355, two digits are swapped.)
3. (a) 192.168.1.20:50000 to 93.184.216.34:443. (b) 84.20.10.5:50000 to 93.184.216.34:443. (c) 93.184.216.34:443 to 84.20.10.5:50000. (d) 93.184.216.34:443 to 192.168.1.20:50000.

</details>

### Stuck?

- **"UDP has no addresses."** It has ports, just like TCP. That is the one thing both do.
- **NAT changes the destination of an outgoing packet.** No. Going out it changes the source, coming back it changes the destination.
- **"TCP makes the network reliable."** The network still loses packets. TCP in the two end devices notices and sends again.

### Done when

You can fill in the TCP and UDP table from memory, and write the four address pairs of a NAT conversation without the drawing.

### Next

[P5](<../originals/Komunikacijski sistemi/1 Predavanja/08 P5 - Internetne komunikacije - transport po internetnih omrežjih.pdf>) p2 to p6, p13, p15 (marked Pomni), p7 for ports. [P4](<../originals/Komunikacijski sistemi/1 Predavanja/07 P4 - Internetne komunikacije - omrežja z IP.pdf>) p30 to p32 for NAT. Cover the right side of P5 p15 and fill it in yourself.

---

## L8 (11 Jan): dB and dBm without a calculator

**In one sentence:** radio powers go from thousands of watts to a millionth of a millionth of a watt, and decibels turn those ugly multiplications into adding small numbers.

The lab slides say it directly: "Računanje brez pomočnikov (na vajah, na izpitu)", so without a calculator, also on the exam (Vaja 8 avditorna p10). Three tasks of this kind are on every page of the practice sheet.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| power | **moč** | energy per second, in watts (W) |
| decibel | **decibel (dB)** | how many times stronger or weaker. A ratio, not a power |
| dBm | **dBm** | a real power, compared with 1 mW |
| gain, attenuation | **ojačanje, slabljenje** | stronger, weaker |
| antenna gain | **dobitek antene (dBi)** | how well the antenna focuses power in one direction |
| carrier frequency | **nosilna frekvenca** | the radio frequency that carries your data |
| wavelength | **valovna dolžina** | the length of one wave, in metres |

### The idea

Two rules are enough:

| Change | Power |
|---|---|
| **+10 dB** | × 10 |
| **−10 dB** | ÷ 10 |
| **+3 dB** | × 2 |
| **−3 dB** | ÷ 2 |

Adding dB means multiplying. So +26 dB = +10 +10 +3 +3 means $10 \cdot 10 \cdot 2 \cdot 2 = 400$ times.

**dBm has a fixed point: 0 dBm = 1 mW.** From there you walk up and down:

```text
dBm    30    20    10     0    -10   -20   -30   -40   -50   -60   -70   -80   -90  -100
       1 W  100   10     1    0.1   0.01   1    100   10     1    100   10     1    0.1
            mW    mW     mW   mW    mW     uW   nW    nW     nW   pW    pW     pW   pW
```

Every 30 dB down the unit changes: mW (0), µW (−30), nW (−60), pW (−90). Draw this line on the exam before anything else. From the top: $1\text{ W} = 1000\text{ mW}$, $1\text{ mW} = 1000$ µW, $1$ µW $= 1000\text{ nW}$, $1\text{ nW} = 1000\text{ pW}$.

**Any last digit from tens and threes.** You can build all of them, but this table is worth learning:

| dB above the ten | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| built as | 10−9 | 12−10 | 3 | 10−6 | 15−10 | 6 | 10−3 | 18−10 | 9 |
| **times** | **1.25** | **1.6** | **2** | **2.5** | **3.2** | **4** | **5** | **6.4** | **8** |
| exact | 1.26 | 1.58 | 2.00 | 2.51 | 3.16 | 3.98 | 5.01 | 6.31 | 7.94 |

Small differences are fine. The slides say **dopustni približki**, approximations are allowed.

**What you may add:**

| Calculation | Result |
|---|---|
| dBm + dB, dBm − dB | dBm (a power made stronger or weaker) |
| dBm − dBm | dB (how many times stronger) |
| dBm + dBm | makes no sense, don't do it |

The formula behind it, in case they ask: $P_{dBm} = 10 \cdot \log_{10}(P / 1\text{ mW})$. Here $\log_{10}(x)$ asks "10 to what power gives $x$?", so for 1000 mW it is 3 and you get 30 dBm.

### Do it with me: a very easy one

**−50 dBm in watts** (Vaja 8 avditorna p12). Start at 0 dBm = 1 mW and go down five tens.

1. −30 dBm: 1 mW ÷ 1000 = 1 µW.
2. −40 dBm: 1 µW ÷ 10 = 100 nW.
3. −50 dBm: 100 nW ÷ 10 = **10 nW**.

**27 dBm in watts.** $27 = 30 - 3$. 30 dBm is 1 W, and −3 dB is half: **0.5 W**.

### Do it with me: exam level

**The whole first page of the practice sheet** (Primeri nalog p1).

**1. Convert −90 dBm.** It is a round number: three groups of 30 below 1 mW, so mW, µW, nW, pW: **1 pW**.

**2. A −57 dBm signal gets 39 dB stronger. How many watts?**

1. Add first: $-57 + 39 = -18$ dBm. Still a power, still dBm.
2. Go to a round number **below**: −20 dBm. From −20 up to −18 is +2 dB.
3. −20 dBm = 1 mW ÷ 100 = 0.01 mW = 10 µW.
4. +2 dB means × 1.6 (from the table). $10 \cdot 1.6 =$ **16 µW**.
5. Without the table: $-18 = -30 + 12$. −30 dBm is 1 µW, and 12 dB is four threes: $2 \cdot 2 \cdot 2 \cdot 2 = 16$. Again 16 µW. (Exact: 15.85 µW.)

**3. First signal −82 dBm, second −56 dBm. How many times is the stronger one bigger?**

1. The stronger is the one closer to zero: −56.
2. Difference: $-56 - (-82) = 26$ **dB**. Two dBm subtracted give dB.
3. $26 = 20 + 6$: $100 \cdot 4 =$ **400 times**. (Exact: 398.)

**B. Two more questions from the lab.**

*−92 dBm is made 64 times stronger. How much is that?* (p14) 64 is $2^6$, so six times 3 dB = 18 dB. $-92 + 18 = -74$ dBm. $-74 = -80 + 6$: 10 pW times 4 = **40 pW**.

*How many times is 1 dB?* (p15) $1 = 10 - 9$: $10 / 8 =$ **1.25 times**.

**C. Friis: what happens when you move away?** (P6a p27)

```math
P_{sprejemna} = G_{oddajni} \cdot G_{sprejemni} \cdot \left(\frac{c}{4\pi \cdot f \cdot r}\right)^2 \cdot P_{oddajna}
```

$P$ are powers (W), $G$ antenna gains (no unit), $c$ the speed of light ($3 \cdot 10^8$ m/s), $f$ the carrier frequency (Hz) and $r$ the distance (m). You mostly need what the **square** does:

- Twice the distance: power falls to $1/2^2 = 1/4$, that is −6 dB.
- Twice the frequency: also 1/4, −6 dB.
- You want 4 times the distance? Then you need $4^2 = 16$ times the power.

The wavelength is $\lambda = c / f$. For Wi-Fi at 2.4 GHz: $(3 \cdot 10^8) / (2.4 \cdot 10^9) = 0.125$ m = 12.5 cm.

### Your turn

Three full sets from the practice sheet. Draw the line first.

1. **p2:** (a) 30 dBm in W. (b) −87 dBm, stronger by 20 dB. (c) −97 dBm and −80 dBm, how many times?
2. **p4:** (a) −70 dBm. (b) −83 dBm, stronger by 17 dB. (c) −68 dBm and −35 dBm.
3. **p5:** (a) −10 dBm. (b) −85 dBm, stronger by 13 dB. (c) −105 dBm and −42 dBm.

<details>
<summary>Answers</summary>

1. (a) 1 W. (b) −67 dBm = −70 + 3: 100 pW · 2 = 200 pW (0.2 nW). (c) 17 dB = 20 − 3: 100 / 2 = 50 times.
2. (a) 100 pW (0.1 nW). (b) −66 dBm = −60 − 6: 1 nW / 4 = 250 pW. (c) 33 dB = 30 + 3: 2000 times.
3. (a) 0.1 mW (100 µW). (b) −72 dBm = −80 + 8: 10 pW · 6.4 = 64 pW. The other way, −60 − 12: 1 nW / 16 = 62.5 pW. Both are fine (exact 63.1). (c) 63 dB = 60 + 3: 2 000 000 times.

</details>

### Stuck?

- **You thought −80 is stronger than −50.** With minus signs the number closer to zero is bigger. −50 dBm is 1000 times stronger than −80 dBm.
- **You answered task 3 in dBm.** The difference of two dBm is in dB, and then you still have to turn it into "times".
- **You added 3 dB and added 2.** +3 dB means **times** 2.
- **A negative dBm is not a negative power.** It only means less than 1 mW.

### Done when

You do one page of the sheet (three tasks) in under 5 minutes without a calculator and every unit is right.

### Next

[Primeri nalog dB in dBm](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 8 - Primeri nalog dB in dBm.pdf>) p6 to p10, one page at a time. Exact answers to check p6: 10 pW, 12.6 nW, 398 000 times. Then [P6a](<../originals/Komunikacijski sistemi/1 Predavanja/10 P6a - Osnove brezžičnih komunikacij.pdf>) p8, p18, p27, p28, p29 (marked Pomni), plus p9, p10 and p12 for dB. [Vaja 8 avditorna](<../originals/Komunikacijski sistemi/2 Vaje/14 Vaja 8 - Avditorna - Mobilne Komunikacije.pdf>) p12 to p16 show the lines drawn. There is also a [dB tutor prompt](<../originals/Komunikacijski sistemi/3 Naloge in izpiti/Vaja 8 - AI tutor za dB, dBm in pretvorbe moči (brez kalkulatorja).md>) from the course that you can paste into an AI chat.

---

## L9 (13 Jan): Wi-Fi

**In one sentence:** Wi-Fi is Ethernet without the cable, and because everybody shares the same air, the important questions are which channel, who talks when, and who is allowed in.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| access point (AP) | **dostopovna točka** | the box that connects wireless devices to the wired network |
| repeater | **ponavljalnik** | receives and sends again, for more range |
| bridge | **most** | a wireless point-to-point link between two networks |
| SSID | **ime omrežja, SSID** | the name you see in the list |
| channel | **kanal** | the slice of frequencies an AP uses |
| encryption | **šifriranje** | making data unreadable for others |
| authentication | **avtentikacija** | checking who you are |
| shared access | **sodostop** | how many users share one channel |

### The idea

**Channels on 2.4 GHz.** In Slovenia there are 13 channels. Their centres are only 5 MHz apart, but each is 20 MHz wide. So neighbours overlap:

```math
f_{center} = 2407 + 5 \cdot n \quad \text{MHz} \qquad (n = 1 \ldots 13)
```

Two channels are free of each other when their centres are at least 20 MHz apart, so at least 4 numbers apart. That gives the recommended sets on P6b p11: **1, 6, 11** or **1, 5, 9, 13**.

| | 2.4 GHz | 5 GHz |
|---|---|---|
| Range, walls | better | worse |
| Free space | little, crowded | much more |
| Channel width | 20 MHz recommended | 20, 40, 80, 160 MHz |
| Watch out for | overlapping channels | weather radar (120, 124, 128) |

**Generations** (P6b p6):

| Name | Standard | Bands (GHz) | Max. channel (MHz) | Max. speed on the slide |
|---|---|---|---|---|
| Wi-Fi 4 | 802.11n | 2.4, 5 | 40 | 600 Mbit/s |
| Wi-Fi 5 | 802.11ac | 5 | 160 | 3.5 Gbit/s |
| Wi-Fi 6 | 802.11ax | 2.4, 5 | 160 | 9.6 Gbit/s |
| Wi-Fi 7 | 802.11be | 2.4, 5, 6 | 320 | 46 Gbit/s |

**Security, from worst to best:** open, **WEP** (broken in minutes), **WPA** (TKIP), **WPA2** (AES), **WPA3** (SAE, harder to guess with a dictionary). TKIP, AES and SAE are only names of the methods inside, you don't need to know how they work. At home you use one shared password (**PSK**). At work or on Eduroam everybody has their own login, checked by a **RADIUS** server (**802.1x**). Hiding the SSID and filtering MAC addresses are not real protection, because both can be seen or copied from the air.

**OFDM and OFDMA.** One letter, a big difference:

- **OFDM** splits a channel into many small subcarriers (**podkanali**), and **one user** gets all of them. It is a way to send. Wi-Fi 4 and 5.
- **OFDMA** gives **different users** different subcarriers at the same time. It is a way to share (**sodostop**). Wi-Fi 6, 4G, 5G.

Wi-Fi devices also take turns by listening first: if the air is free, they send, otherwise they wait a random time. This is **CSMA/CA**. With OFDMA the access point can plan the turns instead ([textbook](<../originals/Komunikacijski sistemi/4 Literatura/Uvod v komunikacijske sisteme (učbenik).pdf>) p151 and p152, not on the slides).

### Do it with me: a very easy one

Do channels 1 and 3 overlap?

1. Centre of channel 1: $2407 + 5 \cdot 1 = 2412$ MHz. It covers 10 MHz to each side: 2402 to 2422.
2. Centre of channel 3: $2407 + 5 \cdot 3 = 2422$ MHz. It covers 2412 to 2432.
3. From 2412 to 2422 both are there. **Yes, they overlap.**

### Do it with me: exam level

**Set up a home network.** Your phone shows strong neighbours on channels 1 and 6, and a weak one on 11. (a) Which channel do you choose on 2.4 GHz? (b) What width? (c) Which security? (d) The AP sends 100 mW. Write it in dBm. (e) Your phone receives −67 dBm. How many times weaker is that?

1. (a) **Channel 11.** It doesn't overlap with 1 and 6, and the signal already there is weak. Don't choose 3 or 8 "between" them: you would then disturb two networks at once.
2. (b) **20 MHz.** With 40 MHz you would take about half of the whole band ($40 / 83.5 = 48\,\%$).
3. (c) **WPA3**, or **WPA2-PSK with AES** if old devices can't do WPA3, with a long password. And change the admin password of the router.
4. (d) $100$ mW is $10 \cdot 10$ times 1 mW, so $10 + 10 =$ **20 dBm**.
5. (e) The loss is $20 - (-67) = 87$ dB. $87 = 90 - 3$: $10^9 / 2 =$ **500 million times weaker**. And it still works. That is why we use dB.

### Your turn

1. Find the centre of channel 6 and its edges. Does channel 3 overlap with it?
2. Put in order from the weakest to the strongest protection: WPA2-AES, WEP, WPA3, WPA-TKIP. What is the difference between PSK and 802.1x?
3. In the bedroom you get −70 dBm, in the living room −55 dBm. How many times stronger is the signal in the living room? You double your distance from the AP (no walls). How many dB do you lose?

<details>
<summary>Answers</summary>

1. $2407 + 30 = 2437$ MHz, from 2427 to 2447. Channel 3 covers 2412 to 2432, so they share 2427 to 2432. Yes, they overlap.
2. WEP, WPA-TKIP, WPA2-AES, WPA3. PSK is one password for everybody (home). With 802.1x each user has their own login, checked by a RADIUS server (company, Eduroam).
3. 15 dB = five threes: $2^5 = 32$ times. Doubling the distance: a quarter of the power, −6 dB (Friis, L8).

</details>

### Stuck?

- **"Wi-Fi" is not short for anything.** P6b p5 says so: it is a marketing name.
- **The speed on the box is not your speed.** It is the largest possible for the AP, shared by all users, in perfect conditions.
- **OFDM = OFDMA?** The A stands for access: many users.
- **The home router is one box with several jobs:** router with NAT and DHCP, switch, and access point (P6b p8).

### Done when

You can say why 1, 6, 11 is a good choice using numbers, and explain OFDM and OFDMA in one sentence each.

### Next

[P6b](<../originals/Komunikacijski sistemi/1 Predavanja/11 P6b - Wi-Fi.pdf>) p7, p11, p18, p20, p21 (marked Pomni), plus p6, p8, p15, p16, p19. Then fill in the table on [Vaja 7](<../originals/Komunikacijski sistemi/2 Vaje/11 Vaja 7 - Brezžične komunikacije Wi-Fi.pdf>) p1.

---

## L10 (14 Jan): mobile networks and 5G

**In one sentence:** a mobile network covers the country with many small radio cells, and behind them a core network knows who you are, where you are, and carries your data to the internet.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| base station | **bazna postaja** | the mast your phone talks to |
| cell | **celica** | the area one base station covers |
| frequency reuse | **pouporaba frekvenc** | the same frequency again in a cell far enough away |
| handover | **predaja, handover** | moving to another cell without losing the call |
| core | **jedro** | the central part with the control functions |
| user plane, control plane, service plane | **uporabniška, kontrolna, storitvena raven** | your data, the management, the services |
| network slicing | **rezinjenje omrežja** | several virtual networks on the same equipment |
| delay | **zakasnitev, latenca** | how long a packet needs |

### The idea

**Why cells?** The state sells only a few frequencies. One huge mast would have to share them among everybody. Many small cells can use the same frequencies again and again. Smaller cells mean more capacity for the same area. The rule on P7 p29: two cells with the same frequency need a distance $d > 2r$, where $r$ is the radius of a cell.

**Generations, very short** (P7 p5): 1G voice. 2G voice, SMS, a little data. 3G more data. 4G everything over IP, fast data. 5G very fast data, and many things connected.

**What 5G wants to do** (P9b p41):

| | For | Key number |
|---|---|---|
| **eMBB** | fast internet, video | peak 20 Gbit/s |
| **mMTC** | very many small sensors | up to 1 million devices per km² in the picture, 200 000 in the text of the same slide |
| **URLLC** | robots, vehicles | under 1 ms on the air, 99.999 % reliable |

**The 5G core** is a team of programs (**omrežne funkcije**) on ordinary servers:

| Function | Everyday job | What it does |
|---|---|---|
| **AMF** | reception desk | access, sign-in, mobility |
| **AUSF** | ID check | authentication |
| **UDM** | customer file | subscriber data |
| **SMF** | planner | sets up the data session (**PDU Session**), gives the IP address, controls the UPF |
| **PCF** | rule book | QoS (quality of service: who gets how much and how fast), limits, charging |
| **UPF** | delivery van | **the only one that carries your data** |

**NSA or SA?** **NSA** (non-standalone): 5G radio, but still the 4G core. **SA** (standalone): 5G radio and 5G core. Only SA gives you everything, for example slicing.

**Sharing the radio:** 4G and 5G use OFDMA (L9). 2G first split by frequency and place (cells), then by time slots (TDM).

### Do it with me: a very easy one

You switch on your phone and open a page. Who works, in which order?

1. The phone finds a base station (5G NR, the radio part).
2. **AMF** takes the sign-in. **AUSF** checks who you are with the data from **UDM**.
3. **SMF** sets up a PDU session and gives the phone an IP address. **PCF** tells it the rules of your subscription.
4. Your data goes: phone, base station, **UPF**, internet. AMF and SMF never see it.

### Do it with me: exam level

**700 MHz or 3500 MHz?** An operator has 10 MHz of bandwidth at 700 MHz and 140 MHz at 3500 MHz (numbers like those of Telekom Slovenije on P7 p38). Same mast, same power, same antennas, same distance. At 3500 MHz the phone has $S/N = 15$. Compare the received power and the capacity.

1. Friis: the received power falls with the square of frequency. Ratio of frequencies: $3500 / 700 = 5$. So at 700 MHz the signal is $5^2 = 25$ times stronger.
2. In dB: $25 = 100 / 4$, so $20 - 6 =$ **14 dB** stronger.
3. With the same noise, at 700 MHz $S/N = 15 \cdot 25 = 375$.
4. Capacity at 3500 MHz: $C = 140 \cdot \log_2(16) = 140 \cdot 4 =$ **560 Mbit/s**.
5. Capacity at 700 MHz: $C = 10 \cdot \log_2(376)$. $2^8 = 256$ and $2^9 = 512$, so the logarithm is between 8 and 9 (exactly 8.55). $C \approx$ **86 Mbit/s**.
6. Conclusion in words: the low frequency reaches further and better through walls, so you need fewer masts. The high frequency has much more bandwidth, so it gives more capacity where many people are. Operators use both. This is exactly the argument on P6a p29.

(I simplified: the noise also grows with bandwidth. The conclusion is the same.)

**Signal from your phone:** −53 dBm. $-53 = -50 - 3$: 10 nW / 2 = **5 nW**. By the table in Vaja 8 p2 this is "zelo dober" (−65 dBm or more).

### Your turn

1. Which function: (a) gives the phone its IP address, (b) carries a video, (c) keeps your subscription data, (d) handles moving to another cell?
2. At place A you measure −65 dBm, at place C −95 dBm. How many times stronger is A? For GSM the phone shows ASU = 10 (ASU is the phone's own number for signal strength). How many dBm is that? ($P = 2 \cdot ASU - 113$, Vaja 8 avditorna p7.)
3. Cells have a radius of 500 m. How far apart must two cells with the same frequency be? What do you gain and what do you pay when you make cells smaller?

<details>
<summary>Answers</summary>

1. (a) SMF, (b) UPF, (c) UDM, (d) AMF.
2. 30 dB = 1000 times. $2 \cdot 10 - 113 = -93$ dBm.
3. More than $2 \cdot 500 = 1000$ m. You gain capacity (frequencies are used more often, fewer users per cell). You pay with more base stations and more handovers.

</details>

### Stuck?

- **Too many short names.** For a pass you need AMF, SMF, UPF, UDM, PCF: the ones P7 p18 calls "bistvene".
- **"Higher frequency means faster."** Not by itself. It is faster because there is more free bandwidth up there.
- **The nearest mast is not always yours.** It can be full, or something blocks it, or another operator owns it.

### Done when

You can draw phone, base station, AMF, SMF, UPF and internet, and show with two colours where signalling goes and where data goes.

### Next

[P7](<../originals/Komunikacijski sistemi/1 Predavanja/12 P7 - Mobilne komunikacije.pdf>) p7, p24, p28, p29 (marked Pomni), plus p16 to p18, p26 and p35. Then the questions on [Vaja 8](<../originals/Komunikacijski sistemi/2 Vaje/13 Vaja 8 - Mobilne Komunikacije.pdf>) p2 and p4. Skim [P8c](<../originals/Komunikacijski sistemi/1 Predavanja/15 P8c - Vabljeno predavanje Miha King - 5G skozi oči mobilnega operaterja - Telekom Slovenije.pdf>) p4, p21 and p30 only if you have time.

---

## L11 (16 Jan): applications and DNS

**In one sentence:** programs on the internet work by asking and answering (client and server), and DNS is the phone book that turns a name like www.ltfe.org into an IP address.

You have 90 minutes: 50 for this lesson, then 20 for one IP page and one dB page, then 20 for theory questions from [PLAN.md](PLAN.md#theory-questions).

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| client, server | **odjemalec, strežnik** | asks, answers |
| request, response | **zahteva (zahtevek), odgovor** | the two messages |
| domain name | **domensko ime** | a name people can read |
| top-level domain | **vrhnja domena (TLD)** | the last part: .si, .com |
| resolver | **lokalni strežnik DNS** | asks around on your behalf |
| root server | **korenski strežnik** | the top of the tree |
| authoritative server | **pooblaščeni strežnik** | has the real record |
| cache | **predpomnilnik** | answers kept for a while |

### The idea

**Client and server.** The client starts, the server waits and answers many clients. The form of the messages is a **protocol**, usually written in an RFC document. The other way is **peer-to-peer**, where there is no central server.

| Protocol | For | Port |
|---|---|---|
| HTTP, HTTPS | web | 80, 443 |
| SSH | encrypted command line on another computer | 22 |
| SMTP | **sending** mail, and between mail servers | 25, 587 |
| IMAP | **reading** mail, kept in sync on all your devices | (not on the slides) |
| DNS | name to IP address | 53 over UDP (the lab sheet leaves it blank for you) |
| DHCP | IP settings | (not on the slides) |

**A name is read from the right.** `www.ltfe.org`: **org** is the TLD, **ltfe** is the second-level domain (**SLD**), **www** is the host. The whole name is an **FQDN** (polno domensko ime). TLDs are of three kinds: **gTLD** (.com, .org), **ccTLD** for countries (.si, .at), and new ones (.info, .biz).

**DNS is spread over many servers** ("nihče ne pozna vsakogar"), so there is no single point of failure:

```mermaid
sequenceDiagram
    participant B as Browser
    participant L as Lokalni DNS
    participant K as Korenski
    participant T as TLD .si
    participant P as Pooblaščeni primer.si
    B->>L: 1. www.primer.si?
    L->>K: 2. www.primer.si?
    K->>L: 3. ask the .si servers
    L->>T: 4. www.primer.si?
    T->>L: 5. ask the server for primer.si
    L->>P: 6. www.primer.si?
    P->>L: 7. here is the IP address
    L->>B: 8. here is the IP address
```

Only step 7 is the real answer. The root and the TLD server only tell you whom to ask next. The local server then keeps the answer for the time called **TTL**.

### Do it with me: a very easy one

Name the parts of `vaje.ltfe.org` and say which server knows what.

1. From the right: **org** = TLD (vrhnja domena). The root servers know who looks after .org.
2. **ltfe** = second-level domain. The .org servers know which server is responsible for ltfe.org.
3. **vaje** = host. The authoritative server for ltfe.org knows its IP address.

### Do it with me: exam level

**What happens from the moment you type http://www.primer.si until you see the page?** Your laptop has just joined the home Wi-Fi. This one question connects L4 to L11. Write it as a numbered list.

1. **DHCP:** discover, offer, request, ACK. The laptop now has an IP address (say 192.168.1.77), mask /24, gateway 192.168.1.1 and a DNS server.
2. **DNS:** the browser needs the IP address of www.primer.si. The question goes to the local DNS server, port 53, UDP. First time: steps 1 to 8 in the drawing.
3. **Local or remote?** The server's IP is not in 192.168.1.0/24, so the packet goes to the gateway.
4. **ARP:** "who has 192.168.1.1?" The answer is the MAC address of the router. (In practice this comes before step 2: the DNS question also travels in a frame and needs a MAC address.)
5. **TCP:** SYN, SYN + ACK, ACK with the server on port 80.
6. **HTTP:** the browser sends `GET / HTTP/1.1`. Nested: HTTP in TCP, in IP, in the frame.
7. **NAT:** the home router changes the source 192.168.1.77 to its public address and notes it in the table.
8. Routers on the way read the destination IP address and pass the packet on.
9. The server answers `200 OK` with the HTML. The NAT table brings it back to you.
10. The browser draws the page and asks for the pictures, each with a new request.

Second visit: step 1 is done and step 2 is answered from the cache, so it is quicker.

### Your turn

1. Match: reading mail on two devices, sending mail, remote command line, encrypted web. Give the protocol, and the port where you know it.
2. Somebody has already visited www.primer.si through your local DNS server. You now ask for **mail**.primer.si. Which servers must the local one still ask?
3. `ping 8.8.8.8` works, but `ping rtvslo.si` says it can't find the host. What is broken? Which command would you try next?

<details>
<summary>Answers</summary>

1. IMAP. SMTP (25, 587). SSH (22). HTTPS (443).
2. Only the authoritative server for primer.si. Who looks after .si and primer.si is still in the cache (if TTL hasn't run out).
3. The network works, because 8.8.8.8 answers. Names don't, so DNS is the problem. Check the DNS server with `ipconfig /all` and try `nslookup rtvslo.si`.

</details>

### Stuck?

- **The local DNS server is not the authoritative one.** Local means "the one that asks for you".
- **TTL has two meanings.** In DNS it is how long an answer may be kept (time). In an IP packet it is how many more routers it may pass (a number of hops). Vaja 9 p4 warns about this.
- **DNSSEC is not encryption.** DNSSEC proves that an answer is real. **DoH** and **DoT** hide your questions.
- **SMTP or IMAP?** S for sending.

### Done when

You can draw the eight DNS steps without looking, and tell the ten-step story aloud in two minutes.

### Next

[P8a](<../originals/Komunikacijski sistemi/1 Predavanja/13 P8a - Internetne aplikacije in protokoli.pdf>) p4, p5, p6 (marked Pomni) and p7. [P8b](<../originals/Komunikacijski sistemi/1 Predavanja/14 P8b - DNS.pdf>) p3, p5, p7 (marked Pomni), p4 and p9. Then answer the questions on [Vaja 9](<../originals/Komunikacijski sistemi/2 Vaje/17 Vaja 9 - PiholeDNS.pdf>) p1, p2 and p4.

---

## L12 (18 Jan): web, IoT, cloud, wired access

**In one sentence:** four short lectures on what runs on top of the network: web pages, small smart devices, rented computers, and the cable that brings the internet to your house.

You have 3 hours after the Matematika exam, so eat and rest first. Four parts of 40 minutes with 5-minute breaks. If you are tired, do parts A and C properly and only skim B and D. This is mostly theory, with very few calculations.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| resource | **vir** | anything with a URL: page, picture, data |
| status code | **statusna koda** | the number in the answer: 200, 404 |
| dynamic page | **dinamična stran** | made fresh for each request |
| sensor, actuator | **tipalo (senzor), aktuator** | measures, does something |
| publish, subscribe | **objavljanje, naročanje** | send to a topic, listen to a topic |
| virtual machine | **virtualni strežnik (VM)** | a whole computer pretended by software |
| container | **kontejner** | one packed application, shares the system |
| copper pair | **bakrena parica** | the old phone line |
| splitter | **optični delilnik** | splits light to many homes without power |

### Part A: web (P9a)

**URL:** how, where, what.

```text
http://  vaje.ltfe.org  :80    /echo.php   ?ime=Jaka&faks=fe
protokol domensko ime   vrata  pot in vir  parametri
```

**HTTP** is ask and answer over TCP. It is **stateless**: it forgets you after each answer, so the programmer must take care of things like logins.

| | **GET** | **POST** |
|---|---|---|
| For | getting something | sending something (forms, uploads) |
| Parameters | in the URL, everybody sees them | in the body |
| Body | none | yes, with Content-Length |

| Code | Meaning | Example |
|---|---|---|
| 2xx | success | 200 OK |
| 3xx | go somewhere else | 301 Moved Permanently |
| 4xx | **your** mistake (client) | 403 Forbidden, 404 Not Found |
| 5xx | **server's** mistake | 500 |

**HTTPS** is the same HTTP with **TLS** (the layer that encrypts) between HTTP and TCP, on port 443. It is not a separate protocol (P9a p18).

**Three languages in the browser:** HTML is the structure, CSS the looks, JavaScript the behaviour. **HTML ≠ HTTP**: one is a document, the other carries it.

| | **Server-side** | **Client-side** |
|---|---|---|
| Where the code runs | on the server | in the browser |
| Examples | PHP, Python, Java | JavaScript |
| Can the user see the code? | no | yes |
| Reaction | needs a trip to the server | immediate |

A **web server** gives pages to browsers. An **API server** gives data to programs, often as JSON (a simple text format for data).

### Part B: Internet of things (P9b)

Sensors are small, cheap, live on a battery for years, and send only a few bytes. So ordinary technology is too heavy. They need other radios and other protocols.

| Radio | Range | Notes |
|---|---|---|
| Bluetooth, ZigBee | about 10 m | personal network (PAN) |
| **LoRaWAN** | 2 to 15 km | free ISM band (nobody needs a licence), 1 % duty cycle (you may send 1 % of the time) |
| **NB-IoT, LTE-M** | mobile network | the operator's licensed frequencies (not stated on the slide), an addition to 4G, 200 kHz channel for NB-IoT |

| | **MQTT** | **CoAP** |
|---|---|---|
| Model | **objavljanje in naročanje**, through a **broker** (a server in the middle) | request and response, like a small HTTP |
| Transport | TCP (not stated on the slide) | UDP |
| Good when | many listeners want the same data | very weak devices |

MQTT QoS: **0** at most once, no confirmation. **1** at least once, so it can come twice. **2** exactly once.

### Part C: cloud (P10a)

"There is no cloud, it's just someone else's computer", says the mug on P10a p3. The question is **who takes care of what**:

| You rent | You take care of | Provider takes care of | Example |
|---|---|---|---|
| **IaaS** | operating system, runtime (what the app needs to run, for example PHP), app, data | hardware, virtualisation | AWS EC2 |
| **PaaS** | app and data | everything below | Google App Engine, ThingSpeak |
| **SaaS** | only your use of it | everything | Google Docs |

Going from IaaS to SaaS you have less work and less control.

**VM or container?** A VM has its own whole operating system and runs on a **hypervisor**, the program that shares one real computer among VMs: heavy, but you can do anything. A container shares the system of the host and holds one app: light and quick, less control.

**Where is it?** **Private** cloud (only yours), **public** (shared with others), **hybrid** (both).

**CDN** keeps copies of content near the users. It is faster, takes load off the main server and helps against DDoS attacks (flooding a server with requests until it stops).

### Part D: wired access (P8d)

| | Medium | Shared? | Speed on the slide | Reach |
|---|---|---|---|---|
| **VDSL2** | copper pair | own pair | up to about 100 to 300 Mbit/s | 1.5 km |
| **DOCSIS** | coaxial cable | shared | 3.1: up to about 5 to 10 Gbit/s | 1 to 3 km with amplifiers |
| **GPON** | one fibre for many | shared | 2.488 down, 1.244 Gbit/s up | up to 40 km |
| **FTTH P2P** | own fibre | own | 0.1, 1 or 10 Gbit/s | depends on the module |

Copper gets slower with distance and suffers from neighbours in the same cable (**presluh**). In GPON one fibre goes from the **OLT** (operator) to a passive splitter and from there to up to 64 homes (**ONT**). Down: everybody gets everything, encrypted. Up: homes take turns in time (**TDMA**).

### Do it with me: a very easy one

Take apart `https://vaje.ltfe.org/echo.php?ime=Ana&letnik=2`.

1. **https**: HTTP with TLS, port 443 (not written, because it is the default).
2. **vaje.ltfe.org**: the domain name. DNS turns it into an IP address.
3. **/echo.php**: path and resource. The ending .php tells you it is made on the server.
4. After **?** come parameters, separated by **&**: ime = Ana, letnik = 2.
5. The parameters are in the URL, so the method is **GET**.

### Do it with me: exam level

**A. Read an HTTP answer** (modelled on P9a p13).

```text
HTTP/1.1 404 Not Found
Server: Apache/2.4.54
Content-Type: text/html; charset=UTF-8
Content-Length: 438

<html> ...
```

1. It is an **answer**, because the first line has a status code. A request would begin with a method, for example `GET`.
2. 404 is 4xx: the client asked for something that doesn't exist. The server itself works.
3. Lines 2 to 4 are the header. The empty line ends it. Then comes the body.
4. The body is HTML and has 438 bytes, so you still see a page ("not found").

**B. Light in a GPON network** (P8d p21). The laser sends 3 dBm. The path: 20 km of fibre with 0.3 dB per km, one weld (**zvar**) 0.1 dB, three connectors 0.2 dB each, a splitter with 9.9 dB. The receiver needs at least −32 dBm. Is it enough?

1. Fibre: $20 \cdot 0.3 = 6$ dB.
2. Weld and connectors: $0.1 + 3 \cdot 0.2 = 0.7$ dB.
3. Everything: $6 + 0.7 + 9.9 = 16.6$ dB.
4. Received: $3 - 16.6 = -13.6$ dBm. Losses are subtracted. dBm − dB = dBm.
5. $-13.6$ is bigger than $-32$, so yes. Reserve: $-13.6 - (-32) = 18.4$ dB.
6. How much does a 1:32 splitter lose? $32 = 2^5$, so $5 \cdot 3 = 15$ dB (exact: 15.05). Each halving costs 3 dB.

**C. NB-IoT** (P9b p28). 250 kbit/s are shared by 100 devices: $250 / 100 = 2.5$ kbit/s for each. In bytes: $2500 / 8 = 312.5$ B/s. Enough for a thermometer, useless for video.

### Your turn

1. GET or POST: (a) searching on Google, (b) sending a password, (c) uploading a photo. What do 301 and 503 tell you, just from the first digit?
2. A company wants to run its own unusual program and choose its own operating system, but not buy servers. IaaS, PaaS or SaaS? And for company mail without any administration?
3. A 1:4 splitter, 10 km of fibre at 0.3 dB/km, two connectors at 0.2 dB, and the laser sends 3 dBm. What power arrives?

<details>
<summary>Answers</summary>

1. (a) GET, the words are in the URL. (b) POST, so that it isn't in the URL (and always with HTTPS). (c) POST. 301: go to another address. 503: a problem on the server.
2. IaaS, because they need control over the operating system. SaaS.
3. 1:4 is two halvings: 6 dB. Fibre 3 dB. Connectors 0.4 dB. Together 9.4 dB. $3 - 9.4 = -6.4$ dBm.

</details>

### Stuck?

- **"POST is secret."** It is only not in the URL. Without HTTPS anyone on the path can read it.
- **Broker and server.** In MQTT devices don't talk to each other. Everything goes through the broker.
- **G.fast, MSAN, BNG, OMCI** and other short names on P8d: for a pass you need copper or fibre, own or shared, OLT, ONT and splitter.
- **ThingSpeak** limits: P9b p40 says 15 s, the lab says 30 s. Write where your number comes from.

### Done when

You can take apart a URL, explain 200, 301, 404 and 500, draw IaaS, PaaS and SaaS as a table of who does what, and explain MQTT with the three words publisher, broker, subscriber.

### Next

[P9a](<../originals/Komunikacijski sistemi/1 Predavanja/17 P9a - Osnove spleta in spletne aplikacije.pdf>) p4, p6, p7, p12, p15, p20 to p22, p28, p29, p33 (marked Pomni) and p13, p14, p18. [P10a](<../originals/Komunikacijski sistemi/1 Predavanja/19 P10a - Računalništvo v oblaku.pdf>) p3, p6, p12, p14, p16, p17, p22 to p25, p33. [P9b](<../originals/Komunikacijski sistemi/1 Predavanja/18 P9b - IoT.pdf>) p4, p22, p25, p26, p28, p41, plus p35 and p36. [P8d](<../originals/Komunikacijski sistemi/1 Predavanja/16 P8d - Vabljeno predvanje Tomislav Goluža - Ožičene širokopasovne tehnologije.pdf>) p10, p13, p21, p26. Then the mock exam in [PLAN.md](PLAN.md#mock-exam), on Tuesday morning.
