## p1
Tristanjski izravnalniki in vodila
## p2
Tristanjski izravnalniki in vodila
Izravnalnik
• izravnalnik (angl. buffer oz. noninverting buffer) zgradimo iz dveh
 zaporednih negatorjev; z njim dosežemo, da se morebitni raznoliki
 vhodni napetostni nivoji "izravnajo" – pretvorijo bodisi v nivo, ki v dani
 tehnologiji ustreza logični enici, ali pa v nivo, ki ustreza logični ničli:
 UD[V] 5
 4
 1 1 1 3
 U UD
 =
 2
 simbol vezje
 1
 izravnalnika
 0
 0 1 2 3 4 5 U[V]
 karakteristika izravnalnika
## p3
Tristanjski izravnalniki in vodila
Izravnalnik s histerezo in negator s histerezo
• izravnalnik s histerezo (angl. buffer with hysteresis oz.
 Schmitt-trigger buffer) preklopi iz ničle v enico pri nekoliko višji
 vhodni napetosti kot pa iz enice v ničlo; tako je izhod ob preklopih
 manj občutljiv na morebitni šum v vhodnem signalu
 • negator s histerezo (angl.
 inverter with hysteresis oz.
 UD[V] 5
 Schmitt-trigger inverter)
 4
 deluje enako, le z negativno
 3
 izhodno logiko (t.j. ima pri-
 bližno zrcalno karateristiko)
 2
 simbol
 1
 izravnalnika
 s histerezo
 0
 0 1 2 3 4 5 U[V]
 simbol
 karakteristika izravnalnika negatorja
 s histerezo s histerezo
## p4
Tristanjski izravnalniki in vodila
Tristanjski izravnalnik
• tristanjski izravnalnik (angl. three-state buffer) ima še
 kontrolni vhod, pri vrednosti 0 na njem pa je izhod deaktiviran
• deaktivirani izhod se obnaša tako, kot da bi bila njegova povezava z
 vhodom prekinjena (to je tretje stanje izravnalnika – t.i. stanje vi-
 soke impedance), prekinitev pa dejansko ni izvedena z mehanskim
 stikalom, temveč s tranzistorji
 • tudi trist. izr. imajo lahko ne-
 gativno logiko in/ali histerezo:
 1 1
 =
 1 1 1
 simbol nadomestno vezje
 tristanjskega
 izravnalnika
## p5
Tristanjski izravnalniki in vodila
Vodila
•vodilo (angl. bus) je pot, po kateri se v digitalnem sistemu
 prenašajo podatki
•serijsko vodilo (angl. serial bus) je 1-bitno – podatki potujejo po
 enem samem vodniku, bit za bitom; danes najbolj razširjen je proto-
 kol USB (angl. universal serial bus = univerzalno serijsko vodilo)
•paralelno vodilo (angl. parallel bus) pa za prenos podatkov
 uporablja več vzporednih vodnikov; n-bitno paralelno vodilo tako
 omogoča sočasen prenos celotnega n-bitnega podatka; primer je
 spominsko vodilo DDR (64-bitno podatkovno vodilo)
•paralelna vodila danes še najdemo v osebnih računalnikih, a
 predvsem za zadružljivost s starejšo strojno opremo:
 PCI (angl. peripheral component interconnection = medsebojna
 povezava perifernih komponent) in SCSI (angl. small computer
 system interface = vmesnik za male računalniške sisteme)
## p6
Tristanjski izravnalniki in vodila
Vodila
• v splošnem pa je trend zadnjih let spet v smeri serijskih vodil:
 PCIe (PCI express) je hitro serijsko vodilo, ki omogoča prenose
 do 5 Gbit/s na kanal, s paralelno uporabo do 16 kanalov
 (serijsko-paralelna konfiguracija) – npr. v sodobnih grafičnih
 karticah
• vodila USB od verzije USB 3.0 za hitri prenos podatkov
 uporabljajo dve vzporedni serijski povezavi – eno za oddajo in
 eno za sprejem (5 Gbit/s pri USB 3.2 Gen 1, 10 Gbit/s pri USB
 3.2 Gen 2, 20 in 40 Gbit/s pri USB 4, ...)
• tristanjski izravnalniki so bistven gradnik tako v serijskih kot v
 paralelnih vodilih, saj omogočajo, da več komponent digitalnega
 sistema pošilja podatke po istem vodilu (seveda ne sočasno)
## p7
Tristanjski izravnalniki in vodila
 1-bitno
 vodilo
Tristanjski izravnalniki in serijska vodila
• princip delovanja serijskega vodila 1
 d0
 prikazuje vezje na desni:
 - osem komponent digitalnega sistema
 (na sliki niso prikazane) generira osem
 1
 d1
 različnih 1-bitnih izhodnih podatkov
 d0-d7, ki dostopajo do vodila vsak
 skozi svoj tristanjski izravnalnik
 - deaktivacijske vhode izravnalnikov 1
 d2
 x2
 krmili binarni dekodirnik 3/8, ki
 x1 3/8
 zagotavlja, da podatke po vodilu
 x0
 vselej pošilja le ena komponenta
 - komponenti pošiljanje podatkov po vo-
 dilu omogočimo tako, da njen binarni
 naslov dovedemo na vhode dekodirnika 1
 d7
 (npr. pri x2x1x0=101 je na vodilu d5)
## p8
Tristanjski izravnalniki in vodila
 n-bitno
 vodilo
n-bitni tristanjski vmesniki in paralelna vodila
 d0,0
• po n-bitnem paralelnem vodilu prenašamo n-bitne n×1
 podatke; da podatke po vodilu vselej pošilja le
 d0,n–1
 ena komponenta, zagotavlja n-bitni tristanjski
 vmesnik (angl. d1,0
 n×1
 E
 n-bit three-state
 buffer), ki ga tvori d1,n–1
 1
 a0 y0
 n tristanjskih
 d2,0
 izravnalnikov:
 n×1
 x2
 d2,n–1
 x1 3/8
 1
 a1 y1
 x0
 n×1
 =
 d7,0
 1 n×1
 simbol n-bitnega yn–1
 an–1
 tristanjskega
 d7,n–1
 vmesnika vezje
## p9
Tristanjski izravnalniki in vodila
 Tristanj. vmesniki s histerezo in dvosmerni tristanj. vmesniki
 • tako v serijskih kot v paralelnih vodilih lahko občutljivost na šum
 znižamo z uporabo tristanjskih izravnalnikov s histerezo
 • n-bitni dvosmerni tristanjski vmesnik (angl. n-bit three-state
 transmitter-receiver oz. n-bit three-state transceiver) omogo-
 ča, da zamenjamo vlogi vhodov in izhodov vmesnika
 32-bitni tristanjski
 vmesnik 74VCX32244
 8-bitni, 8-bitni dvosmerni in 16-bitni
 (Fairchild Semiconductor)
tristanjski vmesnik SN74LS541, SN74LS245
in SN74ABT16540 (vsi Texas Instruments);
 vsak ima histerezo približno 0.4 V
