## p1
Številski sistemi in kode
## p2
Štetje in merjenje
Diskretne in zvezne količine
• diskretne količine vrednotimo s štetjem
• zvezne količine vrednotimo z merjenjem
 (s tehtnico, metrom, termometrom, ...)
• k merjenju se zatečemo tudi pri diskretnih
 količinah, če bi bilo štetje preveč zamudno
• načeloma je merjenje natančnejše, saj se
 npr. jabolka razlikujejo po velikosti in teži,
 a tudi z merjenjem dobimo le diskretne
 približke – števila s končno natančnostjo
## p3
Začetki štetja
Osnovi 5 in 10 – štetje prstov
 3 8
 4 9
 2 7
 5 10
 prste
iztegujemo
ali krčimo
 1 6
## p4
Začetki štetja
Osnovi 12 in 24 – štetje členkov
 6 18
 9 21
 3 15
 5 17
 8 20
 2 14
 12 24
 palec
 4 16
 7 11 23 19
usmerimo v 1 13
ustrezni členek 10 22
## p5
Začetki štetja
Osnova 60 – členki ene in prsti druge roke
 +3×12
 +4×12
 +2×12
 6
 9
 3
 +5×12
 5
 8
 2
 12
 palec
 4
 7 11
usmerimo v 1
ustrezni členek 10 +1×12
## p6
Številski sistemi
Zapis z zarezami (od ~35000 pr.n.št.), združevanje v peterice
 mečnica pavijana, kos mehkega peščenjaka, rovaš iz vrbovega lesa,
 Ishango (Kongo), New South Wales (Avstralija), Wittenberg (Nemčija),
 ~25000 pr.n.št. med ~20000 in 3000 pr.n.št. 1558
Afrika, Zahodna Azija, Vzhodna Azija Južna Amerika
 Evropa, Avstralija, (kit. 正 [sei] = pet;
 Severna Amerika tudi točno, pravilno)
## p7
Številski sistemi
Egipčanski sistem (od ~3000 pr.n.št.)
 1 10 100 1000 104 105 106
 I
 mož
 vodna prst
 črtica jarem vrv žaba se
 lilija roke
 čudi
## p8
Številski sistemi
Egipčanski sistem (od ~3000 pr.n.št.)
 = 3244
 = 21237
## p9
Številski sistemi
Babilonski sistem (od ~1900 pr.n.št.)
## p10
Številski sistemi
Babilonski sistem (od ~1900 pr.n.št.)
 = 55*602 + 11*601 + 5*600 = 198665
## p11
Številski sistemi
Rimski sistem (od ~250 pr.n.št.)
 1 5 10 50 100 500 1000
 ( ) ( ) ( )
 I V X
 L C D M
 (⊥)
## p12
Številski sistemi
 Rimski sistem
ODTOD JE DO NUCERIE MILJ 51,
DO KAPUE 84, DO MORANUMA 74,
DO COSENTIE 123, DO VALENTIE
180, ...
## p13
Številski sistemi
Indijsko – arabski sistem = desetiški z ničlo
brahmi od ~300 pr.n.št.
indijski १ २ ३ ४ ५ ६ ७ ८ ९ od ~500 n.št.
 -II- ० १ २ ३ ४ ५ ६ ७ ८ ९ od 628 n.št.
arabski od ~825 n.št.
 ۰ ۱ ۲ ۳ ٤ ٥ ٦ ۷ ۸ ۹
perzijski od ~880 n.št.
 ۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹
evropski 0 1 2 3 4 5 6 7 8 9 od ~1050 n.št.
## p14
Številski sistemi
Dvojiški (binarni) in šestnajstiški (heksadecimalni) sistem
(B65F)16
= 11*163 + 6*162 + 5*161 + 15*160=
= (46687)10
(1010.011)2
= 23 + 21 + 2-2 + 2-3 = (10.375)10
## p15
Številski sistemi
Dvojiški sistem – pretvorba iz desetiškega
(41)10
= 25 + 9 = 25 + 23 + 20 = (101001)2
## p16
Številski sistemi
Šestnajstiški sistem v (pra)naravi
Acanthostega gunnari, ena prvih
štirinožnih živali, je živela pred
pred ca. 365 milijoni let v plitvinah
Grenlandije, na sprednjih okončinah
pa je imela po osem prstov
## p17
Kode in kodiranje
Osnovni pojmi
(digitalno) kodiranje: prirejanje števil, črk in drugih znakov
v obliko, ki je primerna za zapis v dvojiškem sistemu
dekodiranje: obratna pretvorba iz kodirane v osnovno obliko
bit: osnovna enota informacije v dvojiškem sistemu
bajt, byte, beseda: skupina osmih bitov
## p18
Kode in kodiranje
Delitev kod
 utežnostne
 številske
 (BCD = Binary
 reflektivne
 Coded Decimal)
 neutežnostne enokoračne
kode
 druge
 splošne
 ASCII
 (alfanumerične)
 Unicode
## p19
Kode in kodiranje
Utežnostne številske kode
število naravna BCD bikvinarna BCD naravna BCD koda:
(digit) (8 4 2 1) (5 0 4 3 2 1 0)
 • preprosto kodiranje in
 0 0 0 0 0 0 1 0 0 0 0 1 dekodiranje, tudi “na pamet”
 • seštevanje ne deluje vedno:
 1 0 0 0 1 0 1 0 0 0 1 0
 2 0 0 1 0 0 1 0 0 1 0 0 28 0010 1000
 +31 +0011 0001
 3 0 0 1 1 0 1 0 1 0 0 0
 
 59 0101 1001
 4 0 1 0 0 0 1 1 0 0 0 0
 28 0010 1000
 5 0 1 0 1 1 0 0 0 0 0 1
 +32 +0011 0010
 6 0 1 1 0 1 0 0 0 0 1 0
 60 0101 1010 
 7 0 1 1 1 1 0 0 0 1 0 0 • koda primerna za prenos
 številskih podatkov, a sama
 8 1 0 0 0 1 0 0 1 0 0 0
 ne omogoča odkrivanja
 9 1 0 0 1 1 0 1 0 0 0 0
 napak
## p20
Kode in kodiranje
Utežnostne številske kode
število naravna BCD bikvinarna BCD bikvinarna BCD koda:
(digit) (8 4 2 1) (5 0 4 3 2 1 0)
 • zaradi lastnosti pomikanja
 0 0 0 0 0 0 1 0 0 0 0 1 enic je uporabna za
 štetje ...
 1 0 0 0 1 0 1 0 0 0 1 0
 2 0 0 1 0 0 1 0 0 1 0 0
 3 0 0 1 1 0 1 0 1 0 0 0
 4 0 1 0 0 0 1 1 0 0 0 0
 5 0 1 0 1 1 0 0 0 0 0 1
 6 0 1 1 0 1 0 0 0 0 1 0
 7 0 1 1 1 1 0 0 0 1 0 0
 8 1 0 0 0 1 0 0 1 0 0 0
 9 1 0 0 1 1 0 1 0 0 0 0
 rimski abakus, ~50 pr.n.št.
## p21
Kode in kodiranje
Utežnostne številske kode
število naravna BCD bikvinarna BCD bikvinarna BCD koda:
(digit) (8 4 2 1) (5 0 4 3 2 1 0)
 • ... z dodatnimi operacijami
 0 0 0 0 0 0 1 0 0 0 0 1 pa tudi za aritmetiko
 1 0 0 0 1 0 1 0 0 0 1 0
 2 0 0 1 0 0 1 0 0 1 0 0
 3 0 0 1 1 0 1 0 1 0 0 0
 4 0 1 0 0 0 1 1 0 0 0 0
 5 0 1 0 1 1 0 0 0 0 0 1
 6 0 1 1 0 1 0 0 0 0 1 0
 7 0 1 1 1 1 0 0 0 1 0 0
 8 1 0 0 0 1 0 0 1 0 0 0
 9 1 0 0 1 1 0 1 0 0 0 0
 računalnik IBM 650, 1953
## p22
Kode in kodiranje
Utežnostne številske kode
število naravna BCD bikvinarna BCD bikvinarna BCD koda:
(digit) (8 4 2 1) (5 0 4 3 2 1 0)
 • parnost enic omogoča
 0 0 0 0 0 0 1 0 0 0 0 1 odkrivanje napak brez
 dodatnih sredstev
 1 0 0 0 1 0 1 0 0 0 1 0
 2 0 0 1 0 0 1 0 0 1 0 0
 3 0 0 1 1 0 1 0 1 0 0 0
 4 0 1 0 0 0 1 1 0 0 0 0
 5 0 1 0 1 1 0 0 0 0 0 1
 6 0 1 1 0 1 0 0 0 0 1 0
 7 0 1 1 1 1 0 0 0 1 0 0
 8 1 0 0 0 1 0 0 1 0 0 0
 9 1 0 0 1 1 0 1 0 0 0 0
## p23
Kode in kodiranje
Neutežnostne številske kode
število reflektivna reflektivna BCD koda:
(digit) BCD koda
 • zaradi zrcalnosti omogoča
 0 0 0 0 0 preprosto določanje
 komplementa
 1 0 0 0 1
 2 0 0 1 0 25 = 0010 1100
 ↕ ↕
 3 0 0 1 1
 74 = 1010 0100
 4 0 1 0 0
 5 1 1 0 0
 6 1 0 1 1
 7 1 0 1 0
 8 1 0 0 1
 9 1 0 0 0
## p24
Kode in kodiranje
Neutežnostne številske kode
število enokoračna število enokoračna Grayeva koda:
(digit) Grayeva koda (digit) Grayeva koda
 • enokoračna
 0 0 0 0 0 10 1 1 1 1 (sosednji števili
 se razlikujeta le
 1 0 0 0 1 11 1 1 1 0
 enem od štirih
 2 0 0 1 1 12 1 0 1 0
 bitov)
 3 0 0 1 0 13 1 0 1 1
 • reflektivna (če z
 njo kodiramo
 4 0 1 1 0 14 1 0 0 1
 šestnajstiška ...
 5 0 1 1 1 15 1 0 0 0
 ... osmiška ...
 6 0 1 0 1 ... ali štiriška
 števila)
 7 0 1 0 0
 8 1 1 0 0
 9 1 1 0 1
## p25
Kode in kodiranje
 0 0 0 0
Kodiranje kota / zasuka
 0 0 1 1
 0 1 0 2
 število binarna Grayeva 0 1 1 3
 (digit) koda koda 1 0 0 4
 1 0 1 5
 0 0 0 0 0 0 0
 1 1 0 6
 1 0 0 1 0 0 1 1 1 1 7
 0 0 0 0
 2 0 1 0 0 1 1
 binarni kodirnik
 3 0 1 1 0 1 0
 0 0 0 0
 4 1 0 0 1 1 0
 0 0 1 1
 5 1 0 1 1 1 1
 0 1 1 2
 0 1 0 3
 6 1 1 0 1 0 1
 1 1 0 4
 7 1 1 1 1 0 0
 1 1 1 5
 1 0 1 6
 1 0 0 7
 0 0 0 0
 Grayev kodirnik
## p26
Kode in kodiranje
 0 0 0 0 0 0 0 0
Kodiranje kota / zasuka
 0 0 1 1 0 0 1 1
 0 0 0 0
 0 1 0 2 0 1 0 2
 število binarna Grayeva 0 1 1 3 0 1 1 3
 1 1 0 6
 (digit) koda koda 1 0 0 4 1 0 0 4
 1 0 1 5 1 0 1 5
 0 0 0 0 0 0 0 1 0 0 4
 1 1 0 6 1 1 0 6
 1 0 0 1 0 0 1 1 1 1 7 1 1 1 7
 0 1 0 2
 0 0 0 0 0 0 0 0
 2 0 1 0 0 1 1
 binarni kodirnik
 3 0 1 1 0 1 0
 0 0 0 0 0 0 0 0
 4 1 0 0 1 1 0
 0 0 1 1 0 0 1 1
 5 1 0 1 1 1 1
 0 1 1 2 0 1 1 2
 0 1 0 3 0 1 0 3
 6 1 1 0 1 0 1
 1 1 0 4 1 1 0 4
 7 1 1 1 1 0 0
 1 1 1 5 1 1 1 5
 1 0 1 6 1 0 1 6
 1 0 0 7 1 0 0 7
 0 0 0 0 0 0 0 0
 Grayev kodirnik
## p27
Kode in kodiranje
Alfanumerične kode – 7-bitna ASCII koda
 0 NUL 16 DLE 32 SP 48 0 64 @ 80 P 96 ` 112 p
 1 SOH 17 DC1 33 ! 49 1 65 A 81 Q 97 a 113 q
 2 STX 18 DC2 34 " 50 2 66 B 82 R 98 b 114 r
 3 ETX 19 DC3 35 # 51 3 67 C 83 S 99 c 115 s
 4 EOT 20 DC4 36 $ 52 4 68 D 84 T 100 d 116 t
 5 ENQ 21 NAK 37 % 53 5 69 E 85 U 101 e 117 u
 6 ACK 22 SYN 38 & 54 6 70 F 86 V 102 f 118 v
 7 VEL 23 ETB 39 ' 55 7 71 G 87 W 103 g 119 w
 8 BS 24 CAN 40 ( 56 8 72 H 88 X 104 h 120 x
 9 TAB 25 EM 41 ) 57 9 73 I 89 Y 105 i 121 y
10 LF 26 SUB 42 * 58 : 74 J 90 Z 106 j 122 z
11 VF 27 ESC 43 + 59 ; 75 K 91 [ 107 k 123 {
12 FF 28 FS 44 , 60 < 76 L 92 \ 108 l 124 |
13 CR 29 GS 45 - 61 = 77 M 93 ] 109 m 125 }
14 SO 30 RS 46 . 62 > 78 N 94 ^ 110 n 126 ~
15 SI 31 US 47 / 63 ? 79 O 95 _ 111 o 127 DEL
## p28
Kode in kodiranje
Alfanumerične kode – 7-bitna ASCII koda
 osmi bit - kontrola parnosti
 PAR 64 32 16 8 4 2 1
 0 0 1 1 1 0 0 1 = 57 = "9"
 1 1 0 0 0 0 0 0 = 64 = "@"
 1 1 0 1 0 1 1 1 = 87 = "W"
 0 1 1 1 1 0 1 1 = 123 = "{"
 1 1 1 1 1 0 1 1 = NAPAKA !
## p29
Kode in kodiranje
Alfanumerične kode – Unicode (UTF-8, UTF-16)
• 8-bitni Unicode: kot ASCII, a brez kontrole paritete znotraj same
 kode; tako omogoča 28 = 256 različnih znakov namesto 27 = 128,
 vendar je napake potrebno iskati z dodatnimi kontrolnimi kodami
• 16-bitni Unicode: dve besedi (bajta) namesto ene, s tem omogoča
 216 = 65536 različnih znakov, kar pokrije:
 - latinske črke z diakritiki: à, á, â,ã, ä, å, æ, ă, ā, ...
 - grške črke: α, β, γ, δ, ε, ζ, η, θ,...
 - cirilske črke: б, в, г, д, ж, з, и, й, л, ...
 - hebrejske črke: א,ב,ד,ה,ז, ...
 - arabske črke in številke: ؤ, ﻊﺟﺋ,٥,۳,...
 - matematične in druge posebne znake: √, ∞, ∫, ≈, ∂, ☺, ☼, ♀,♦, ♫, ...
## p30
Kode in kodiranje
Odkrivanje in odpravljanje napak
odkrivanje (detekcija): ugotavljamo le, ali je prišlo do napake
odpravljanje (korekcija): določimo, kje je prišlo do napake in
napačne podatke nadomestimo s pravilnimi
## p31
Kode in kodiranje
Odkrivanje in odpravljanje napak
•z bitom za kontrolo parnosti odkrijemo vsako enojno napako
 (napako enega bita) v besedi (bajtu)
•če je verjetnost enojne napake majhna, je verjetnost dvojne napake
 (torej dveh enojnih napak hkrati) še precej manjša:
 p - verjetnost, da je v posameznem bitu prišlo do napake,
 Pm - verjetnost, da je v posamezni besedi prišlo do m napak,
 primer: p = 10-4 ⇒P1 = 7.994*10-4, P2 = 2.798*10-7
## p32
kontrolni bit
 v besedi
Kode in kodiranje
Odkrivanje in odpravljanje napak
 besede
• za določitev besede, ki
 vsebuje napako, kontroli
 parnosti bitov v besedi
 ("horizontalni" kontroli)
 napaka:
 dodamo še "vertikalno"
 parnost v
 kontrolo parnosti po
 besedi se
 besedah
 bit z
 ne ujema
 napačno
 vrednostjo
 kontrolna
 beseda
 napaka: parnost v
 vertikali se ne ujema
## p33
Kode in kodiranje
Odkrivanje in odpravljanje napak
• če želimo še večjo natančnost, uvedemo dodatne kontrole (parnost
 po diagonali, dodatne kontrolne besede, ...)
• v "vertikalni kontroli" se namesto same parnosti uporabljajo tudi
 vsote po različnih modulih ali komplement takšne vsote (checksum,
 ciklična kontrola, ...)
• pri večji, predvsem pa spremenljivi pogostosti napak je smiselno
 prilagajati tudi pogostost kontrole
• prilagodljiva kontrola parnosti je osnova odkrivanja in odpravljanja
 napak tudi v najučinkovitejših sodobnih kodah za prenos podatkov:
 turbo kode (mobilna telefonija, satelitske komunikacije), LDPC kode
 (WiMAX, digitalna televizija)
