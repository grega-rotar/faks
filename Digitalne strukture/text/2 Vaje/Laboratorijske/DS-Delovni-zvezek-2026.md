## p1
Univerza v Ljubljani
 Fakulteta za elektrotehniko
Digitalne strukture
Delovni zvezek za laboratorijske vaje
 doc. dr. Matej Reberšek
 Ime in priimek študenta:
 _______________
## p2
## p3
V spomin GORAZDU PUCIHARJU
## p4
## p5
Navodila za laboratorijske vaje
Splošno
Vaje  potekajo  v  seminarju  Laboratorija  za  biokibernetiko  (stavba  A,  3.  nadstropje).  Začnejo  se  15
minut čez uro in trajajo 2 šolski uri (90 min), brez odmora. Vaje opravljate v parih, v skupinah, po
razporedu in terminih, objavljenih na urniku Fakultete za elektrotehniko. Če vam predvideni termin
vaj  ne  ustreza,  lahko  skupino  zamenjate,  če  iz  druge  skupine  najdete  študenta,  ki  bo  skupino
zamenjal z vami. Plan izvajanja vaj je vsako leto objavljen na spletni učilnici eFE. Laboratorijske vaje
začnemo z uvodno vajo, na kateri se seznanite z opremo, nalogami in varnostjo. Na koncu semestra
bo razpisan dodaten termin za vse, ki ste manjkali na eni izmed vaj, ali pa želite ponovno opravljati
eno izmed neuspešno opravljenih vaj.
Naloge
Na uvodni vaji prejmete list z nalogami, ki jih boste reševali za oceno v okviru laboratorijskih vaj. Na
listu z nalogami je označeno, katero skupino nalog rešujete (A, B, C, D).
Priprava na vajo
Pred vsako laboratorijsko vajo je potrebno rešiti naloge, ki so nujne za izvedbo vaje, njihov namen pa
je  priprava  študentov  na  vajo.  Naloge  za  pripravo  so  v  delovnem  zvezku  označene z  zvezdico  (*).
Rešene naloge prinesete na vajo, kjer jih asistent pregleda in oceni. Če naloge ne boste znali rešiti, se
obrnite na asistenta vsaj en dan pred vajo. Naloge so sestavni del poročila, ki ga bo potrebno izdelati
po vsaki vaji.
Poročilo
Po vsaki uspešno ali neuspešno opravljeni laboratorijski vaji boste izdelali poročilo, ki ga prinesete na
naslednjo vajo, skupaj s pripravo za tekočo vajo. Poročilo naj vsebuje:
  Ime in priimek študenta, datum vaje in skupino nalog.
  Številko vaje in besedilo vaje.
  Rešitev vaje (ponavadi je to priprava na vajo) + dodatne enačbe, tabele, diagrami
  Simbolni načrt vezja
  Vezalni načrt vezja (narisano z ravnilom ali z ustreznim programskim orodjem)
  Seznam elementov + kratek komentar
Poročila naj bodo kratka in jasna, s kratkimi komentarji, kjer je to potrebno. Poročilo izdelajte tudi, če
vaja ni delovala, pri tem pa podajte možne razloge za nedelovanje.
Ocenjevanje
Po vsaki laboratorijski vaji boste dobili tri ocene, sestavljene iz simbolov ("+", "o", "–"), in sicer za
pripravo na vajo, poročilo, ter samo vajo. Nedelujoča vaja se oceni z "–". Enako oceno dobite, če ne
prinesete  priprave  ali  poročila  za  prejšnjo  vajo.  Priprave  ni možno  prinesti  naknadno,  medtem  ko
poročilo lahko prinesete naslednjič, vendar je v tem primeru najvišja ocena "o". Odsotnost pri vaji se
oceni z "‐". Pri ponovnem opravljanju vaje je najvišja ocena "o". Končna ocena laboratorijskih vaj se
izračuna iz povprečja ocen vseh vaj in je izražena v točkah (max. 100 točk). Ta se potem upošteva pri
končni oceni predmeta. Obvezna je prisotnost na vsaj petih vajah. Pozitivna ocena laboratorijskih vaj
je pogoj za opravljanje pisnega dela izpita.
## p6
## p7
Osnovna logična vrata
 Ime  Funkcija  Simboli IEC  Simboli MIL
 AND
 fA B
 (IN)
 OR
 fAB
 (ALI)
 NOT
 f A
 (NE)
 NAND
 fA B
 (NEIN)
 NOR
 fA B
 (NEALI)
 fAB
 XOR
(IZKLJUČNO ALI)   ABAB
 fAB
 NXOR
(EKVIVALENCA)   AB AB
A  B  AND  OR   NAND  NOR  XOR  NXOR
0  0  0  0  1  1  0  1
0  1  0  1  1  0  1  0
1  0  0  1  1  0  1  0
1  1  1  1  0  0  0  1
## p8
## p9
Pregled spominskih celic
Zapah SR
 Shema  Pravilnostna tabela
 C  S  R  Q  Q
 0  X  X  Q  Q
 1  0  0  Q  Q
 1  0  1  0  1
 1  1  0  1  0
 1  1  1   1*   1*
 X – poljubno, 0 ali 1
 Karakteristična tabela
 (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 S(n)  R(n)  Q(n)  Q(n+1)
 0  0  0  0
 0  0  1  1
 0  1  0  0
 0  1  1  0
 1  0  0  1
 1  0  1  1
 1  1  0   1*
 1  1  1   1*
 Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  S(n)  R(n)
 0  0  0  X
 0  1  1  0
 1  0  0  1
 1  1  X  0
 X – poljubno, 0 ali 1
## p10
Zapah D
 Shema  Pravilnostna tabela
 C  D  Q  Q
 0  X  Q  Q
 1  0  0  1
 1  1  1  0
 X – poljubno, 0 ali 1
 Karakteristična tabela
 (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 D(n)  Q(n)  Q(n+1)
 0  0  0
 0  1  0
 1  0  1
 1  1  1
    Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  D(n)
 0  0  0
 0  1  1
 1  0  0
 1  1  1
## p11
Flip‐flop D
 Shema  Pravilnostna tabela
 C  D  Q  Q
 X  X  Q  Q
   0  0  1
 1  1  0
 X – poljubno, 0 ali 1
 Karakteristična tabela
 (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 D(n)  Q(n)  Q(n+1)
 0  0  0
 0  1  0
 1  0  1
 1  1  1
   Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  D(n)
 0  0  0
 0  1  1
 1  0  0
 1  1  1
## p12
Flip‐flop JK
 Shema
 Pravilnostna tabela   Karakteristična tabela
 (Q(n): sed. stanje, Q(n+1): nasl. stanje)
 C  J  K  Q  Q   J(n)  K(n)  Q(n)  Q(n+1)
 X  X  X  Q  Q   0  0  0  0
 0  0  1  1
   0  0  Q  Q
 0  1  0  0
 0  1  0  1
 0  1  1  0
   1  0  1  0
 1  0  0  1
   1  1  Q   Q
 1  0  1  1
 1  1  0  1
 1  1  1  0
 Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  J(n)  K(n)
 0  0  0  X
 0  1  1  X
 1  0  X  1
 1  1  X  0
 X – poljubno, 0 ali 1
## p13
Flip‐flop T
 Shema (izvedba s f‐f D)  Pravilnostna tabela
 C  T  Q  Q
 X  X  Q  Q
   0  Q  Q
   1  Q
  Q
 X – poljubno, 0 ali 1
 Shema (izvedba s f‐f JK)
 Karakteristična tabela
 (Q(n): sedanje stanje, Q(n+1): naslednje stanje)
 T(n)  Q(n)  Q(n+1)
 0  0  0
 0  1  1
 1  0  1
 1  1  0
    Vzbujalna tabela   Diagram stanj  Simbol
 Q(n)  Q(n+1)  T(n)
 0  0  0
 0  1  1
 1  0  1
 1  1  0
## p14
## p15
Primer poročila za laboratorijsko vajo
Naloga: Funkcijo, ki ste jo dobili na listu, zapišite v popolni in minimalni disjunktivni in konjunktivni
normalni  obliki  (PDNO,  PKNO,  MDNO,  MKNO).  Funkcijo  v  minimalni  obliki  nato  na  protoboardu
realizirajte z logičnimi vrati NAND.
 Primer funkcije, ki jo moramo realizirati z vrati NAND:
 f (x1,x2,x3)= 2,3,4,6
 
 Rešitev:*
   x1  x2  x3  f
 fPDNO=x1x2 x3+x1x2x3+x1x2 x3+x1x2x3 0  0  0  0
 f =x x +x x 0  0  1  0
 MDNO 1 3 1 2
 0  1  0  1
 0  1  1  1
 m0 m1 m2 m3 m4 m5 m6 m7
     1  0  0  1
 M M M M M M M M 1  0  1  0
 7 6 5 4 3 2 1 0
 1  1  0  1
 1  1  1  0
 fPKNO=x1+x2+x3x1+x2+x3x1+x2+x3x1+x2+x3
 fMKNO=x1+x2x1+x3
 Realizacija z NAND: funkcijo v MDNO 2× negiramo:
 fMDNO= fMDNO=x 1x3+x 1x2=x 1x3x 1x2
       x1x2          x1x2
     00  01  11  10      00  01  11  10
 0    1  1  1  0  0
 x3  x3
 1    1      1  0    0  0
* Izpolnite kot pripravo na vajo.
## p16
Simbolni načrt vezja:*
 (npr. s programskim orodjem Eagle)
 Vezalni načrt vezja:
 (npr. s programskim orodjem Eagle)
 Spisek  Komentar:
 uporabljenih
 elementov:   Pri vaji nismo imeli težav…
   Vezje ni delovalo, ker ….
 1×74HC00  Za realizacijo vaje nam je zmanjkalo časa…
 1×74HC04  Ugotovili smo, ….
   .
 .
 .
* Izpolnite kot pripravo na vajo.
## p17
VAJA 1: Realizacija primerjalnika z logičnimi vrati
 Ime in priimek:    Datum:
 Sodelavec:    Skupina nalog:
Naloga  1a:  Zgradite  primerjalnik  dveh  enobitnih  števil  A  in  B,  kot  zahteva  naloga  na  listu.  Vezje
zgradite na protoboardu z uporabo logičnih vrat AND in NOT.
 Rešitev (tabela, enačba):*
 A  B  f
 Simbolni načrt vezja*:
 Vezalni načrt vezja:
* Izpolnite kot pripravo na vajo.
## p18
Naloga 1b: Zgradite primerjalnik dveh dvobitnih števil A (A1A0) in B (B1B0), kot zahteva naloga na listu.
Izhodno funkcijo zapišite v popolni in minimalni disjunktivni in konjunktivni normalni obliki (PDNO,
PKNO, MDNO, MKNO). Funkcijo v minimalni obliki nato realizirajte na protoboardu z logičnimi vrati
NAND oz. NOR.
 Rešitev:*
 A1  A0  B1  B0  f
       A1A0          A1A0
     00  01  11  10      00  01  11  10
 00          00
 01          01
 B1B0  B1B0
 11          11
 10          10
* Izpolnite kot pripravo na vajo.
## p19
Simbolni načrt vezja:*
 Vezalni načrt vezja:
Naloga 1c: Zgradite polovični seštevalnik/odštevalnik, kot zahteva naloga na listu. Vezje zgradite na
protoboardu s poljubno izbranimi logičnimi vrati.
 Rešitev (tabela, enačba):*
* Izpolnite kot pripravo na vajo.
## p20
Simbolni načrt vezja:*
 Vezalni načrt vezja:
Naloga  1d:  Zgradite  polni  seštevalnik/odštevalnik,  kot  zahteva  naloga  na  listu.  Vezje  zgradite  na
protoboardu s poljubno izbranimi logičnimi vrati.
 Rešitev (tabela, enačba):*
* Izpolnite kot pripravo na vajo.
## p21
Simbolni načrt vezja:*
 Vezalni načrt vezja:
 Spisek  Komentar:
 uporabljenih
 elementov:
* Izpolnite kot pripravo na vajo.
## p22
## p23
Pomoč pri pripravi na 1. laboratorijsko vajo
Karnaughov oziroma Veitchev diagram je grafična metoda za poenostavljanje Booleovih
funkcij oziroma za iskanje sosednjih mintermov oziroma makstermov. Funkcije
poenostavljamo tako, da združujemo sosednje minterme oziroma maksterme. V vsakem
koraku združevanja sosedov se znebimo ene od spremenljivk, zato lahko združujemo
oziroma obkrožujemo le po 2N mintermov oziroma makstermov na sledeče načine:
Za minimalno obliko funkcije moramo izvesti čim manj obkrožitev, s katerimi zajamemo
celotno funkcijo, pri tem pa morajo biti obkrožitve čim večje. Pri poenostavljanju moramo
upoštevati, da diagram dejansko predstavlja razrezano površino torusa in da ima zato vsak
minterm oziroma maksterm enako število sosedov kar pomeni, da imajo v diagramu robni
mintermi in makstermi sosede na nasprotni strani diagrama kot prikazujejo puščice:
Za konjunktivno obliko funkcije je potrebno funkcijo dvakrat negirati. Prvo negacijo
izvedemo tako, da izberemo ničle funkcije. Drugo negacijo pa izvedemo nad disjunktivno
obliko negirane funkcije.
       XY
     00  01  11  10
 𝑓௉௄ேை ൌ 𝑓 ൌ 𝑋തത𝑌തത𝑍തതത൅തതത𝑋തത𝑌തത𝑍ത ൌ ሺ𝑋ത ൅𝑌ത ൅𝑍ሻ∙ሺ𝑋ത ൅𝑌 ൅𝑍ሻ
 0  1  1  1  1
 Z
 1  1  1  0  0  𝑓ெ௄ேை ൌ 𝑓 ൌ 𝑋തതത𝑍തൌ ሺ𝑋ത ൅𝑍ሻ
Vezja z manjšim številom vrat je lažje realizirati. MDNO in MKNO zagotavljata minimalno
realizacijo z NAND, NOR ali AND in OR kombinacijo logičnih vrat. Funkciji seštevanje in
odštevanje binarnih števil pa temeljita na vsoti po modulu 2 in je zato pri njuni minimizaciji
smiselno v vezje vključiti tudi XOR logična vrata.
## p24
## p25
VAJA 2: Kombinacijska vezja: multipleksor, dekodirnik
 Ime in priimek:    Datum:
 Sodelavec:    Skupina nalog:
Naloga 2a: Dvobitni primerjalnik iz Naloge 1b zgradite z multipleksorjem 74HC151, ki ima 3 naslovne
in 8 podatkovnih vhodov. Na naslovne vhode priključite vhodne spremenljivke A1, A0 in B1. Na voljo
imate še vrata NOT.
 Rešitev:*
   f
 A1  A0  B1
 Vezalni načrt primerjalnika z multipleksorjem 74HC151:
* Izpolnite kot pripravo na vajo.
74HC151
## p26
Naloga 2b: Z logičnim vezjem 74HC139 zgradite dekodirnik 2‐4, ki ima dva naslovna vhoda A1 in A0 in
vhod enable, ter štiri izhode f. Delovanje dekodirnika prikazuje tabela:
 E  A1  A0  f3  f2  f1  f0
 1  X  X  1  1  1  1
 0  0  0  1  1  1  0
 0  0  1  1  1  0  1
 0  1  0  1  0  1  1
 0  1  1  0  1  1  1
 Vezalni načrt dekodirnika 2‐4:
Naloga 2c: Z dvema dekodirnikoma 2‐4 (74HC139) zgradite dekodirnik 3‐8. Na voljo imate še vrata
NOT. Dekodirnik naj ima tri naslovne vhode A2, A1, A0 in osem izhodov fi. Tabela delovanja je podobna
tabeli za dekodirnik 2‐4.
 Simbolni načrt dekodirnika 3‐8:*
* Izpolnite kot pripravo na vajo.
## p27
Vezalni načrt dekodirnika 3‐8:
Naloga 2d: Polni seštevalnik/odštevalnik iz Naloge 1d zgradite z multipleksorjema v vezju 74HC153,
kot zahteva naloga na listu. Na voljo imate še vrata NOT.
 Rešitev:*
* Izpolnite kot pripravo na vajo.
74HC153
## p28
Vezalni načrt vezja 74HC153:
Spisek  Komentar:
uporabljenih
elementov:
## p29
Pomoč pri pripravi na 2. laboratorijsko vajo
Multipleksor je kombinacijsko vezje, ki izbere enega od podatkovnih vhodov Di in njegovo vrednost
prenese  na  izhod  f.  Izbiro  podatkovnega  vhoda  upravljamo  z  naslovnimi  vhodi  Ai.  Delovanje
multipleksorja je torej podobno stikalu:
Izhodna funkcija multipleksorja v splošni obliki se glasi:
 𝑓ሺ𝐴ே ଵ, … , 𝐴଴, 𝐷ଶ ଵ, … , 𝐷଴ሻ ൌ 𝑚 ∙𝑑 ൌ 𝑚଴𝐷଴ ൅ 𝑚ଵ𝐷ଵ ൅ ⋯ ൅ 𝑚ଶ ଵ𝐷ଶ ଵ
Pri tem so mi mintermi naslovnih vhodov (npr. 𝑚଴ ൌ 𝐴ே ଵ… 𝐴ଵ𝐴଴). Splošna enačba multipleksorja je
napisana  v  obliki  vsote  produktov,  kar  pomeni,  da  z  dovolj  obsežnim  multipleksorjem  lahko
realiziramo poljubno preklopno funkcijo.
Naloga: Funkcijo podano z mintermi realizirajte z multipleksorjem 4/1
 𝑓ሺ𝑥ଵ, 𝑥ଶ, 𝑥ଷሻ ൌ 𝑚ଵ ൅ 𝑚ଶ ൅ 𝑚ଷ ൅ 𝑚ସ
Rešitev: Multipleksor 4/1 ima 4 podatkovne vhode (D3,D2,D1,D0), 2 naslovna vhoda (A1,A0) in 1 izhod.
Na  izhodu  multipleksorja  bo  realizirana  bo  realizirana  funkcija  𝑓ሺ𝑥ଵ, 𝑥ଶ, 𝑥ଷሻ.  Da  lahko  funkcijo  𝑓
zapišemo v multipleksorski obliki, moramo najprej izbrati dve spremenljivke, ki jih bomo priključili na
naslovna vhoda. Izberimo, da x1 priključimo na A1 in x2 na A0. V tem primeru so mintermi naslovnih
vhodov 𝑚௜ே௏enaki:
 𝑚଴ே௏ ൌ 𝑥ଵ𝑥ଶ;    𝑚ଵே௏ ൌ 𝑥ଵ𝑥ଶ;    𝑚ଶே௏ ൌ 𝑥ଵ𝑥ଶ;    𝑚ଷே௏ ൌ 𝑥ଵ𝑥ଶ
Opomba:  Upoštevati  moramo,  da  je  A1  MSB  in  A0  LSB  ter  da  mintermi  𝑚௜  funkcije  𝑓  niso  enaki
mintermom naslovnih vhodov multipleksorja 𝑚௜ே௏.
Nato funkcijo 𝑓 zapišemo s spremenljivkami xi, spremenljivki x1 in x2 zamenjamo z mintermi naslovnih
vhodov ter tako zapišemo funkcijo v multipleksorski obliki:
 𝑓ெ௎௑ሺ𝑥ଵ, 𝑥ଶ, 𝑥ଷሻ ൌ 𝑥ଵ𝑥ଶ𝑥ଷ ൅ 𝑥ଵ𝑥ଶ𝑥ଷ ൅ 𝑥ଵ𝑥ଶ𝑥ଷ ൅ 𝑥ଵ𝑥ଶ𝑥ଷ ൌ
 ൌ 𝑚଴ே௏ ∙𝑥ଷ ൅𝑚ଵே௏ ∙ሺ𝑥ଷ ൅𝑥ଷሻ൅𝑚ଶே௏ ∙𝑥ଷ ൌ
 ൌ 𝑚଴ே௏ ∙𝑥ଷ ൅ 𝑚ଵே௏ ∙1 ൅ 𝑚ଶே௏ ∙𝑥ଷ ൅ 𝑚ଷே௏ ∙0
Iz  funkcije  v  multipleksorski  obliki  𝑓ெ௎௑  lahko  sedaj  razberemo  vrednosti  podatkovnih  vhodov  in
narišemo simbolni načrt vezja:
## p30
## p31
VAJA 3: Simulacija delovanja kombinacijskih vezij s programskim orodjem
 P‐SPICE
 Ime in priimek:    Datum:
 Sodelavec:    Skupina nalog:
Naloga  3a:  Delovanje  dvobitnega  primerjalnika  iz  Naloge  1b  simulirajte  v  programskem  okolju  P‐
SPICE. Skicirajte časovne diagrame vhodnih spremenljivk in izhodne funkcije.
 Časovni diagram
Naloga 3b: Določite zakasnitev Δt enega logičnega elementa NAND oz. NOR.
 ΔtNAND/NOR:
Naloga 3c: Simulirajte delovanje multipleksorja iz Naloge 2a in narišite časovni diagram vhodnih in
izhodne funkcije.
 Časovni diagram:
## p32
Naloga 3d. Funkcijo, podano na listu, zapišite v minimalni disjunktivni oz. konjunktivni obliki (AND‐OR
oz. OR‐AND). Simulirajte delovanje vezja in ugotovite, pri kateri spremembi vhodnih spremenljivk se v
vezju pojavi statični hazard.
 Funkcija:
 Rešitev:*
       x1x2
     00  01  11  10
   0
   x3
 1
 Statični hazard se bo v vezju pojavil pri naslednji spremembi vhodnih spremenljivk
 X1X2X3:______________→________________ .
 Simbolni načrt:*
* Izpolnite kot pripravo na vajo.
## p33
Časovni diagram vezja s hazardom:
 Narišite zgolj tisto spremembo vhodnih spremenljivk, pri kateri se pojavi statični hazard! Pri
 risanju časovnega diagrama upoštevajte zakasnitev posameznih logičnih vrat!
Naloga 3e: Vezje iz Naloge 3d dopolnite tako, da boste hazard odpravili.
 Simbolni načrt vezja brez hazarda:*
* Izpolnite kot pripravo na vajo.
## p34
## p35
VAJA 4: Opis digitalnih vezij z jezikom VHDL
 Ime in priimek:    Datum:
 Sodelavec:    Skupina nalog:
Naloga 4a: S strojno opisnim jezikom VHDL zapišite delovanje enobitnega primerjalnika iz Naloge 1a.
 VHDL koda enobitnega primerjalnika:*
 library IEEE;
 use IEEE.STD_LOGIC_1164.ALL;
 entity primerjalnik1a is
     Port (A: in  STD_LOGIC;
              B: in  STD_LOGIC;
               f: out  STD_LOGIC);
 end primerjalnik1a;
 architecture Behavioral of  primerjalnik1a is
 begin
 end Behavioral;
Naloga 4b: S strojno opisnim jezikom VHDL zapišite delovanje dvobitnega primerjalnika iz Naloge 1b.
Izhajajte iz zapisa MDNO, posamezne produkte v funkciji pa zapišite kot nove spremenljivke (npr. S1 =
A0A1B1).
 VHDL koda dvobitnega primerjalnika:*
 library IEEE;
 use IEEE.STD_LOGIC_1164.ALL;
 entity primerjalnik1b is
     Port (A: in  STD_LOGIC_VECTOR (1 downto 0);
              B: in  STD_LOGIC_VECTOR (1 downto 0);
               f: out  STD_LOGIC);
 end primerjalnik1b;
 architecture Behavioral of  primerjalnik1b is
 begin
* Izpolnite kot pripravo na vajo.
## p36
end Behavioral;
Naloga 4c: S strojno opisnim jezikom VHDL zapišite delovanje multipleksorja iz Naloge 2a (uporabite
stavek when…else).
 VHDL koda multipleksorja:*
 library IEEE;
 use IEEE.STD_LOGIC_1164.ALL;
 entity mux is
     Port (A: in  STD_LOGIC_VECTOR (1 downto 0);
               B: in  STD_LOGIC_VECTOR (1 downto 0);
                f: out  STD_LOGIC);
 end mux;
 architecture Behavioral of  mux is
 begin
 end Behavioral;
* Izpolnite kot pripravo na vajo.
## p37
Naloga  4d:  S  strojno  opisnim  jezikom  VHDL  zapišite  delovanje  dekodirnika  2‐4  iz  Naloge  2b
(uporabite stavek with… select…when).
 VHDL koda dekodirnika:*
 library IEEE;
 use IEEE.STD_LOGIC_1164.ALL;
 entity dekodirnik is
     Port ( A : in  STD_LOGIC_VECTOR (1 downto 0);
                Enable : in  STD_LOGIC;
                Y : out  STD_LOGIC_VECTOR (3 downto 0));
 end dekodirnik;
 architecture Behavioral of  dekodirnik is
 begin
 end Behavioral;
* Izpolnite kot pripravo na vajo.
## p38
RTL shematike:
 Naloga 4a
 Naloga 4b
 Naloga 4c
 Naloga 4d
## p39
Pomoč pri pripravi na 4. laboratorijsko vajo (VHDL)
VHDL je strojno opisni jezik s katerim lahko opišemo delovanje digitalnega vezja, programska
oprema pa nato avtomatično sintetizira digitalno vezje na nivoju logičnih vrat. Sintetizirano
vezje  lahko  nato  implementiramo  na  programirljivih  vezjih  kot  je  FPGA.  Pri  opisu  vezja  z
VHDL‐om moramo definirati uporabljene knjižnice, vmesnik in opis vezja.
 Definicija knjižnic (stavek library):
 library IEEE;
 use IEEE.STD_LOGIC_1164.ALL;  ‐‐ standardna knjižnica, ki definira podatkovne tipe
   ‐‐ in logične operacije
 use IEEE.STD_LOGIC_ARITH.ALL;  ‐‐ deklaracija aritmetičnih operacij med vektorji
 use IEEE.STD_LOGIC_UNSIGNED.ALL;   ‐‐ deklaracija nepredznačenih vektorjev
 Definicija vmesnika (stavek entity):
 entity ime_vezja is
     port (definicija vhodov/izhodov);
 end ime_vezja;
 Znotraj vmesnika moramo s stavkom port definirati vhode in izhode iz vezja. V
 nadaljevanju je zapisano, kako definiramo enobiten ali večbiten vhod ter enobiten ali
 večbiten izhod:
 o Definicija vhodov/izhodov (stavek port):
 port (A,B,C : in  STD_LOGIC;        ‐‐ enobitni vhodi
                        d,e,f : in  STD_LOGIC_VECTOR (7 downto 0);  ‐‐ osembitni vhodni vektorji
                       f1 : out  STD_LOGIC;        ‐‐ enobitni izhod
    f2 : out  STD_LOGIC_VECTOR (3 downto 0));  ‐‐ štiribitni izhodni vektor
Opomba: Izhodov iz vezja ne moremo prebrati in vhodom v vezje ne moremo spreminjati vrednosti
(pisati). V takšnem primeru uporabimo notranje spremenljivke.
 Definicija opisa vezja (stavek architecture):
 architecture opis of ime_vezja is
 :
 definicije spremenljivk;  ‐‐ tu določimo vse notranje spremenljivke, ki nastopajo v opisu vezja
 :                            ‐‐ in niso določene v stavku port
 Begin     ‐‐ stavku architecture (za definicijo spremenljivk) vedno sledi stavek
 :                ‐‐ begin
 stavki;               ‐‐ delovanje vezja oziroma
 :        ‐‐ vse stavke/ukaze zapišemo znotraj stavka begin
 end opis;
 Znotraj opisa vezja pred stavkom begin zapišemo notranje spremenljivke vezja, ki jih
 deklariramo s stavkom signal. V nadaljevanju je zapisano, kako definiramo enobitne in
 večbitne notranje spremenljivke:
 o Definicija spremenljivk (stavek signal):
 ‐‐ vedno znotraj stavka architecture, pred stavkom begin
 signal x, y, z: std_logic;        ‐‐ enobitne notranje spremenljivke
 signal w, q, r : std_logic_vector (3 downto 0);  ‐‐ štiribitne notranje spremenljivke
## p40
Znotraj stavka begin opišemo delovanje vezja. V nadaljevanju je zapisano, kako
 spremenljivkam priredimo vrednost, jih primerjamo in med njimi izvajamo operacije ter
 kako zapišemo stavka when…else in with…select…when:
 o Prirejanje vrednosti spremenljivkam:
 A<='1';  ‐‐ enobitni spremenljivki A se priredi vrednost 1
 B<=A;  ‐‐ spremenljivki B priredimo vrednost spremenljivke A
 w<="0111";  ‐‐ vektorju w se priredi dvojiška vrednost 0111
 q<=7;  ‐‐ vektorju q se priredi desetiška vrednost 7
 r<=x"7";      ‐‐ vektorju r se priredi šestnajstiška vrednost 7
 w(2)<='0';       ‐‐ bitu z indeksom 2 vektorja w (w= w3w2w1w0) se priredi vrednost 0,
 ‐‐ w=0011
 q<=(others => '0');  ‐‐ agregat others vsem bitom priredi enako vrednost
 ‐‐ v našem primeru vsem bitom priredi vrednost 0
Opomba: Operator "=" ni prireditveni operator.
 o Primerjanje vrednosti spremenljivk:
 A='1';  ‐‐ vrednost spremenljivke A se primerja z '1'. Rezultat je true/false.
 w/="0111";  ‐‐ ni enako
 w<q;  ‐‐ je manjše
 w<=q;  ‐‐ je manjše ali enako
 w>q;  ‐‐ je večje
 w>=q;  ‐‐ je večje ali enako
 Primer:
 f<='1' when A='1' else '0';  ‐‐ spremenljivka f zavzame vrednost 1, če je spremenljivka
 ‐‐ A enaka  1, sicer je f =0.
 o Logični operatorji:
 f<= not A;  ‐‐ negacija
 f<= A and B;  ‐‐ in
 f<= A nand B; ‐‐ nein
 f<= A or B;  ‐‐ ali
 f<= A nor B;  ‐‐ neali
 f<= A xor B;  ‐‐ izključni ali
 f<= A xnor B;  ‐‐ ekvivalenca
 o Združevanje signalov (operator "&")
 Primer: A<='1';  B<='0';  C<="110";
 f<=A&B&C;     ‐‐ vektorju f se priredi vrednost f=10110
Opomba: Operator "&" ni logični IN (AND).
 o Seštevanje in odštevanje:
 w<=w+1;  ‐‐ w se poveča za vrednost 1, w=4(10)=0100(2)
 w<=w‐3;  ‐‐ w se zmanjša za vrednost 3, w=1(10)=0001(2)
## p41
o Stavek when…else:
 ime_spremenljivke  <=  vrednost1 when primerjava1 else
 vrednost2 when primerjava2 else
 …
 vrednost n;   ‐‐ na koncu stavka je podpičje
 o Stavek with…select…when:
 with ime_izbirnega_signala select
 ime_spremenljivke <=vrednost1 when izbor1,  ‐‐ na koncu vsakega
 ‐‐ izbora je vejica
 vrednost2 when izbor2,
 …
 vrednost n when others;    ‐‐ na koncu stavka
 ‐‐ je podpičje
VHDL ne loči med spremenljivkami zapisanimi z veliko in malo začetnico (A=a). Imena v programu in
datotekah naj se vedno začnejo z angleško črko in uporabljajte zgolj angleške črke in arabske
številke! Vsak prireditveni stavek (npr. f<= a and b;) se mora zaključiti s podpičjem. Podpičje je tudi za
vsakim stavkom end.
Naloga: V VHDL‐u napišite kodo za dekodirnik 1/2 s stavkom with... select... when.
Rešitev:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity dek1_2 is
  Port ( Enable, A : in STD_LOGIC;
           Y : out STD_LOGIC_VECTOR (1 downto 0));
 Y0
end dek1_2;
 Enable
architecture dekodirnik of dek1_2 _1 is
 Dk
signal S: std_logic_vector (1 downto 0);
 Y1
begin
 A
S <= Enable & A;
with S select
     Y <= ˝01˝ when ˝10˝,
             ˝10˝ when ˝11˝,
             ˝00˝ when others;
end dekodirnik;
## p42
## p43
VAJA 5: Sekvenčna vezja: Spominske celice
 Ime in priimek:    Datum:
 Sodelavec:    Skupina nalog:
Naloga 5a: Narišite časovni diagram izhodov Q in Q  zapaha SR, če je podan časovni diagram vhodnih
spremenljivk (glej diagram na listu).
 Rešitev:*
 C
                                   t
 S
                                   t
 R
                                   t
 Q
                                   t
 Q
                                   t
Naloga 5b: Z logičnimi vrati NAND na protoboardu realizirajte vezje zapaha SR. Vhodne spremenljivke
spreminjajte tako, kot prikazuje časovni diagram v Nalogi 5a in preverite, če na izhodih Q in Q  dobite
predvidene  vrednosti.  Nato  vhodni  spremenljivki  S  in  R  sočasno  večkrat  spremenite  iz  11  v  00  in
vsakič zapišite vrednosti izhodov. Podajte razlago za obnašanje vezja pri teh prehodih.
 Simbolni načrt zapaha SR:
 C  S  R  Q  Q
 1  1  1
 1  0  0
 1  1  1
 1  0  0
 1  1  1
 1  0  0
 1  1  1
 1  0  0
 1  1  1
 Razlaga obnašanja vezja pri prehodu SR iz 11 v
 1  0  0
 00:
* Izpolnite kot pripravo na vajo.
## p44
Vezalni načrt zapaha SR z vrati NAND:
Naloga  5c:  Narišite  časovni  diagram  izhoda  Q  zapaha  D,  če  je  podan  časovni  diagram  vhodnih
spremenljivk (glej diagram na listu).
 Rešitev:*
 C
                                   t
 D
                                   t
 Q
                                   t
Naloga  5d:  Z  logičnimi  vrati  NAND  in  NOT  na  protoboardu  realizirajte  vezje  zapaha  D.  Vhodne
spremenljivke spreminjajte tako, kot prikazuje časovni diagram v Nalogi 5c in preverite, če na izhodu
Q dobite predvidene vrednosti.
 Simbolni načrt zapaha D:
* Izpolnite kot pripravo na vajo.
## p45
Vezalni načrt zapaha D z vrati NAND in NOT:
Naloga  5e:  Narišite  časovni  diagram  izhoda  Q  flip‐flopa  D,  če  je  podan  časovni  diagram  vhodnih
spremenljivk (glej diagram na listu).
 Rešitev:*
 C
                                   t
 D
                                   t
 Q
                                   t
Naloga  5f:  Z  logičnimi  vrati  NAND  in  NOT  na  protoboardu  realizirajte  vezje  flip‐flopa  D.  Vhodne
spremenljivke spreminjajte v zaporedju, prikazanem v časovnem diagramu Naloge 5e in preverite, če
na izhodu Q dobite predvidene vrednosti.
 Simbolni načrt flip‐flopa D:
 Pri katerem prehodu spremenljivke C se spremeni izhod Q?
* Izpolnite kot pripravo na vajo.
## p46
Vezalni načrt flip‐flopa D:
Spisek  Komentar:
uporabljenih
elementov:
## p47
VAJA 6: Sekvenčna vezja: sinhronski števec
Ime in priimek:    Datum:
Sodelavec:    Skupina nalog:
Naloga 6a: Zgradite sinhronski števec, ki šteje gor/dol tako, kot določajo navodila na listu. Narišite
diagram prehajanja stanj, zapišite tabelo prehajanja stanj in vzbujalno tabelo ter podajte simbolni
načrt vezja. Vezje nato realizirajte na protoboardu.
Modul štetja:
Smer štetja:
Komb. del:
Spom. del:
Diagram prehajanja stanj:*
Tabela stanj in kodirana tabela stanj:*
* Izpolnite kot pripravo na vajo.
## p48
Vzbujalna tabela:*
Simbolni načrt vezja:*
* Izpolnite kot pripravo na vajo.
## p49
Vezalni načrt vezja:
Naloga 6b: Z vezjem SN74HC390 zgradite desetiški sinhronski števec (števec, ki šteje od 0 do 9).
Vezalni načrt desetiškega števca z SN74HC390:
## p50
Naloga 6c: Števec iz Naloge 6b dopolnite tako, da bo štel od 00 do 59. Uporabite vezje SN74HC390 in
logična vrata AND.
Simbolni načrt števca 00‐59:*
Vezalni načrt števca 00‐59:
* Izpolnite kot pripravo na vajo.
## p51
Spisek  Komentar:
uporabljenih
elementov:
## p52
## p53
Pomoč pri pripravi na 6. laboratorijsko vajo
Naloga: Zgradite sinhronski števec, ki šteje navzgor in navzdol po modulu 3. Smer štetja naj določa
vhodna spremenljivka x (x = 0, štetje navzgor; x = 1, štetje navzdol). Spominski del vezja realizirajte s
celicami JK, kombinacijskega pa z minimalnim številom logičnih vrat.
Opomba: Nekateri morate zgraditi števec, ki šteje le navzgor. V tem primeru ne boste potrebovali
vhodne spremenljivke x.
Rešitev: Modul štetja pove, koliko stanj ima vezje, v našem primeru torej 3 stanja. Števec naj šteje
navzgor …0, 1, 2, 0, 1... (ko bo x = 0) in navzdol …2, 1, 0, 2, 1... (ko bo x = 1). Iz teh podatkov lahko
narišemo diagram stanj:
Iz  diagrama  stanj  zapišemo  tabelo  stanj.  Nato  stanja  zakodiramo  (če  ni  določeno,  uporabimo  kar
naravno binarno kodo). Za kodiranje treh in štirih stanj zadoščata dve spremenljivki stanj (Q1 in Q2),
kar pomeni, da bomo za realizacijo vezja potrebovali dve spominski celici JK.
 Tabela stanj  Kodirana tabela stanj
 Sedanje  Naslednje stanje  Stanje  Q1  Q2
 stanje  S0  0  0
 x = 0  x = 1
 S1  0  1
 S0  S1  S2
 S2  1  0
 S1  S2  S0
 S2  S0  S1
S pomočjo tabele stanj in kodirane tabele stanj zapišemo vzbujalno tabelo (Qi(n) ‐sedanje stanje, Qi(n+1)
– naslednje stanje, X – poljubna vrednost, lahko 0 ali 1):
 Vzbujalna tabela
 x  Q1(n)  Q2(n)  Q1(n+1)  Q2(n+1)  J1  K1  J2  K2
 0  0  0  0  1  0  X  1  X
 0  0  1  1  0  1  X  X  1
 0  1  0  0  0  X  1  0  X
 0  1  1  X  X  X  X  X  X
 1  0  0  1  0  1  X  0  X
 1  0  1  0  0  0  X  X  1
 1  1  0  0  1  X  1  1  X
 1  1  1  X  X  X  X  X  X
Stolpce za J1, K1 in J2, K2 dobimo s pomočjo vzbujalne tabele za celico JK  Q( n) Q(n1) J( n) K( n)
(glej  "Pregled  spominskih  celic").  Na  primer,  J1  in  K1  v  drugi  vrstici  0 0 0 X
 0 1 1 X
vzbujalne tabele dobimo tako, da pogledamo kakšna morata biti J in K,
 1 0 X 1
da se bo spremenljivka stanj Q1 spremenila iz Q1(n) v Q1(n+1), torej iz 0 v 1.
 1 1 X 0
Iz tabele za celico JK razberemo, da bomo želeno spremembo dobili, ko
bosta: J1 = 1 in K1 = X.
Sedaj je potrebno zgraditi še vezje (glej Sliko 1). Spominski del vezja bo sestavljen iz dveh spominskih
celic  JK.  Da  dobimo  zahtevane  spremembe  spremenljivk  stanj  na  izhodu  celic,  Q(n)    Q(n+1),
potrebujemo še ustrezno vhodno kombinacijsko vezje, ki bo na vhode spominskih celic (J1, K1, J2, K2)
## p54
pripeljalo ustrezne signale, tako kot to določa vzbujalna tabela. Na primer, če pogledamo peto vrstico
vzbujalne tabele, vidimo, da bomo pri x = 1, ob CLK pulzu, prešli iz stanja S0 (Q1(n) Q2(n) = 00) v stanje S2
(Q1(n+1) Q2(n+1) = 10). Ta sprememba stanja pa se bo zgodila le, če bodo vhodi v spominske celice (oz.
izhodi iz kombinacijskega vezja) J1 = 1, K1 = X, J2 = 0 in K2 = X. Vhodi v kombinacijsko vezje bodo torej x,
Q1n, Q2n, izhodi iz kombinacijskega vezja pa J1, K1, J2, K2.
 Slika1. Shema sekvenčnega vezja.
Naloga zahteva, da kombinacijsko vezje realiziramo z minimalnim številom logičnih vrat. Z uporabo K‐
diagramov dobimo minimalni zapis funkcij J1, K1, J2 in K2, ki jih nato realiziramo z logičnimi vrati. Izhod
sekvenčnega vezja je v našem primeru kar izhod iz celic JK (Q1, Q2), v splošnem pa ima sekvenčno
vezje lahko še izhodno kombinacijsko vezje.
J1:        xQ1(n)    K1:        xQ1(n)
      00  01  11  10        00  01  11  10
 0  0  X  X  1  0  X  1  1  X
 Q2(n)  Q2(n)
 1  1  X  X  0  1  X  X  X  X
J2:        xQ1(n)    K2:        xQ1(n)
      00  01  11  10        00  01  11  10
 0  1  0  1  0  0  X  X  X  X
 Q2(n)  Q2(n)
 1  X  X  X  X  1  1  X  X  1
  J1 ( x ,Q1( n),Q2( n))=xQ2( n) +xQ2( n) =xQ2( n)
 K 1( x ,Q1( n),Q2( n))=1
 J2 ( x ,Q1( n),Q2( n))=xQ1( n) +xQ1( n) =x Q1( n)
 K 2( x ,Q1( n),Q2( n))=1
 Vezje:
## p55
VAJA 7: Realizacija sinhronskih sekvenčnih vezij s programirljivim
 vezjem FPGA
 Ime in priimek:    Datum:
 Sodelavec:    Skupina nalog:
Naloga  7a:  S  strojno  opisnim  jezikom  VHDL  zapišite  delovanje  sinhronskega  števca,  kot  določajo
navodila  na  listu  (uporabite  stavka  process  in  if…then).  Glej  tudi  Pomoč  pri  pripravi  na  4.
laboratorijsko vajo (VHDL).
 VHDL koda števca:*
 library IEEE;
 use IEEE.STD_LOGIC_1164.ALL;
 use IEEE.NUMERIC_STD.ALL;
 entity stevec is
     Port (clk : in  STD_LOGIC;
                 q : out  STD_LOGIC_VECTOR (2 downto 0));
 end stevec;
 architecture Behavioral of stevec is
 begin
   process (clk)
     begin
 end process;
 end Behavioral;
* Izpolnite kot pripravo na vajo.
## p56
Naloga 7b: Zapišite VHDL kodo za vezje, ki bo frekvenco ure na plošči Xilinx zmanjšalo s 100 MHz na 1
Hz (Namig: delilnik frekvence lahko naredimo s števcem).
 VHDL koda za delilnik frekvence ure:*
 library IEEE;
 use IEEE.STD_LOGIC_1164.ALL;
 use IEEE.NUMERIC_STD.ALL;
 entity delilnik is
     Port (clkin : in  STD_LOGIC;  ‐‐ CLK 100 MHz iz plošče Xilinx
                 clk : out  STD_LOGIC  ‐‐ CLK 1 Hz
              );
 end delilnik;
 architecture Behavioral of delilnik is
 begin
   process (clkin)
     begin
 end process;
 end Behavioral;
* Izpolnite kot pripravo na vajo.
## p57
Naloga 7c: Zgradite sinhronsko sekvenčno vezje v Mooreovi obliki, ki bo vklapljalo smernike (LED) pri
avtomobilu. Pri tem naj vhodni spremenljivki L in D določata, kateri od obeh smernikov bo utripal
(utripanje  smernikov  je  potrebno  zagotoviti  z  diagramom  stanj).  Vhodna  spremenljivka  E  naj  ima
prednost pred vhodoma L in D. Ko je E = 1, naj ne glede na vrednosti L in D utripata oba smernika
hkrati  (varnostni  smerniki).  Tako  kot  pri  avtomobilih,  naj  prehodi  med  stanji  potekajo  zgolj  preko
stanja, v katerem sta oba smernika izklopljena. Narišite čimbolj preprost diagram in tabelo stanj,
vezje pa realizirajte z uporabo programirljivega vezja FPGA.
 Diagram stanj (Čimbolj poenostavljen!):*
 Tabela stanj:*
   Naslednje stanje
 Sed.  LDE  LDE   LDE  LDE  LDE  LDE  LDE  LDE  Izhodi
 stanje  000  001  010  011  100  101  110  111  Leva  Desna
 S0
 S1
 S2
 S3
* Izpolnite kot pripravo na vajo.
## p58
Naloga 7d: Zgradite krmilno vezje za semafor v Mooreovi obliki, ki naj deluje po naslednjem pravilu:
  V dnevnem načinu delovanja (D = 1) se odvija sekvenca: zelena – rumena – rdeča – rumena –
 zelena… Pri tem naj zelena in rdeča luč svetita tri periode urinega signala, rumena pa eno urino
 periodo.
  V nočnem načinu delovanja (D = 0), oziroma v primeru napake, naj utripa le rumena luč.
Narišite diagram in tabelo stanj, vezje pa realizirajte z uporabo programirljivega vezja FPGA.
 Diagram stanj:*
 Tabela stanj:*
   Sed.  Nasl. stanje  Izhodi
   stanje
 D = 0  D = 1  rdeca  rumena  zelena
* Izpolnite kot pripravo na vajo.
## p59
Pomoč pri pripravi na 7. laboratorijsko vajo (VHDL)
Sinhronska sekvenčna vezja ob naraščajoči ali padajoči fronti ure spremenijo notranje stanje vezja
glede na trenutno notranje stanje. Takšno vezje v VHDL‐u realiziramo s stavkom process ter s
stavkom if…then…else oziroma pogojem za fronto ure:
 Stavek process:    ‐‐ Ukazi znotraj stavka process se izvajajo zaporedno
 ‐‐ Opis vezja (architecture) lahko vsebuje več stavkov process
 ‐‐ Kadar imamo več procesov jih unikatno poimenujemo
 Ime_procesa: process (spisek spremenljivk, ki nastopijo znotraj tega stavka)
 begin      ‐‐stavek process ima svoja stavka begin in end
 :
 sekvenčni stavki;        ‐‐stavek process se uporablja za zapis sekvenčnih/zaporednih ukazov
 :
 end process;
 Stavek if…then…else:    ‐‐stavek if je sekvenčni stavek in se vedno uporablja znotraj stavka process
 if izraz 1 then
 stavki;
 elsif izraz 2 then
 stavki;
 :
 else izraz n;
 end if;           ‐‐stavek if ima svoj stavek end
 Proženje na naraščajoči del CLK pulza (prednja fronta):
 if (clk'event and clk='1') then
 stavki;
 end if;
Naloga: V VHDL‐u napišite kodo za delilnik frekvence s faktorjem 6 in 50% delovnim ciklom.
Rešitev:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.STD_LOGIC_ARITH.ALL;
use IEEE.STD_LOGIC_UNSIGNED.ALL;
entity delilnik_f6 is
  Port ( CLKin : in STD_LOGIC;
           CLK : out STD_LOGIC);
end delilnik_f6;
architecture DC50 of delilnik_f6 is
signal D,R: std_logic_vector (1 downto 0);
signal a,t: std_logic;
begin
process (CLK, D)
     begin
## p60
if (CLK'event and CLK='1') then
  R<=D;
  a<=t;
     end if;
end process;
D <= ¨00¨ when R =¨10¨ else    ‐‐ namesto ¨00¨ lahko tudi: (others=>'0')
         R+1;
t <= not (a) when R =¨10¨ else
         a;
CLK <= a;
end DC50;
