## p1
Sinhronska sekvenčna vezja
## p2
Sinhronska sekvenčna vezja
Kombinacijska vezja:
 𝑌𝑡 = 𝑓 𝑋𝑡−𝑑
Sinhronska sekvenčna vezja:
𝑌 𝑛 = 𝑓 𝑋 𝑛 , 𝑄 𝑛
Q(𝑛 + 1) = 𝑔 𝑋 𝑛 , 𝑄 𝑛
 ; t = n * tCLK_P
 Vhodno Izhodno
 Spominsko
 X(n) komb. Q(n) komb. Y(n)
 vezje
 vezje vezje
 CLK
## p3
Sinhronska sekvenčna vezja
Mooreovo vezje:
 𝑌 𝑛 = 𝑓 𝑄 𝑛
Mealyevo vezje:
 𝑌 𝑛 = 𝑓 𝑋 𝑛 , 𝑄 𝑛
 Vhodno Izhodno
 Spominsko
 X(n) komb. Q(n) komb. Y(n)
 vezje
 vezje vezje
 CLK
## p4
Spominske celice
 Zapah ¨Latch¨: Preklopno vezje ¨Flip-Flop¨:
CLK
 C C
 ENABLE CLK
## p5
Zapah ali flip-flop?
 Zapah (latch) Flip-flop
 nivo C (proženje na nivo): Q sledi vhodu, fronto ure (proženje na fronto): samo v
 Odziva se na
 dokler je C = 1 trenutku ↑
Izhod se spremeni kadar koli med C = 1 samo ob fronti
 Simbol vhod C vhod >C (trikotnik)
 dvoje vrat s pozitivno povratno vezavo + dva zapaha D, prvi z negirano uro
 Zgradba
 vhodna vrata (5a, 5b) (master–slave, 5c)
 zadrži vrednost, ki je bila na vhodu, ko je
 Tipična raba sinhrona vezja: registri, števci, avtomati
 C padel
Zakaj sinhrona vezja s povratno vezavo potrebujejo flip-flop
V nalogi 22 gre novo stanje Q nazaj skozi vhodno kombinacijsko vezje na vhod celice. Z zapahom bi
med C = 1 novo stanje takoj spet prišlo na vhod in vezje bi se v isti periodi lahko spremenilo večkrat –
koliko, bi določale zakasnitve vrat. Flip-flop novo stanje prevzame samo ob fronti: v vsaki periodi ure
natanko en prehod Q(n) → Q(n+1).
## p6
Spominske celice
 Spominske celice: SR T D JK
 S – set D – data, J – set
 T – toggle
 R – reset delay K – reset
 Latch
 ✓  ✓ 
 F-F
  ✓ ✓ ✓
Spominska celica => dve stanji (0,1)
Š𝑡𝑒𝑣𝑖𝑙𝑜 𝑠𝑡𝑎𝑛𝑗 = 2Š𝑡𝑒𝑣𝑖𝑙𝑜 𝑠𝑝𝑜𝑚𝑖𝑛𝑠𝑘𝑖ℎ 𝑐𝑒𝑙𝑖𝑐
## p7
Samo zapah ali samo flip-flop?
T in JK SR D
 samo flip-flop samo zapah zapah in flip-flop
• Pri T = 1 (oz. J = K = 1) • Osnovni spominski • Nima prepovedane
 celica preklopi. element: dvoje vrat s kombinacije in sam od
 pozitivno povratno vezavo. sebe ne preklaplja – zato
• Zapah bi pri C = 1 nov
 Iz njega zgradimo vse se lepo obnaša v obeh
 izhod takoj spet pripeljal na
 druge celice (5a → 5b → izvedbah.
 vhod in preklapljal znova in
 5c).
 znova – izhod bi zanihal, • Zapah D (5b): Q sledi D,
 končno stanje bi bilo • Kot flip-flop bi obdržal ko je C = 1.
 odvisno od zakasnitev vrat prepovedano kombinacijo
 • Flip-flop D (5c): osnovna
 in dolžine impulza C. S = R = 1, zato ga v tej
 celica sinhronih vezij
 vlogi nadomestita JK (S =
• Ob fronti preklopi natanko (registri, števci).
 R = 1 → preklop) in D
 enkrat.
 (kombinacije sploh ni).
Ključ: preklop in odziv na nivo ne gresta skupaj – zato T in JK le kot flip-flop.
## p8
Spominske celice na enem mestu
 Vzbujalna tabela: Q(n) → Q(n+1)
Celica Obstaja kot Karakteristična enačba
 0 → 0 0 → 1 1 → 0 1 → 1
 SR zapah 𝑄(𝑛 + 1) = 𝑆+ 𝑅 · 𝑄(𝑛) 0 X 1 0 0 1 X 0
 D zapah, flip-flop 𝑄(𝑛+ 1) = 𝐷 0 1 0 1
 T flip-flop 𝑄(𝑛 + 1) = 𝑇 ⊕ 𝑄(𝑛) 0 1 1 0
 JK flip-flop 𝑄(𝑛+ 1) = 𝐽 · 𝑄(𝑛) + 𝐾· 𝑄(𝑛) 0 X 1 X X 1 X 0
•Vzbujalna tabela: potrebni vhodi za dani prehod – pari so v vrstnem redu S R oz. J K; X = poljubno.
•Pri SR mora veljati S·R = 0 (S = R = 1 je prepovedano).
•Karakteristična enačba → analiza; vzbujalna tabela celice → sinteza.
## p9
Zakaj različni tipi celic?
Vse hranijo en bit – razlikujejo se v tem, kako jim povemo, kaj
 Ena celica iz druge
naj storijo:
 »bodi to«
 T iz JK
 naslednje stanje zapišemo neposredno (D = Q(n+1)) →
 D
 najpreprostejša sinteza
 𝐽 = 𝐾 = 𝑇
 D iz JK
 »spremeni se / ne«
 naravna izbira za števce: bit preklopi, ko so vsi nižji biti 1
 T 𝐽 = 𝐷, 𝐾 = 𝐷
 T iz D
 »postavi / pobriši / preklopi / drži«
 𝐷 = 𝑇⊕𝑄
 v vzbujalni tabeli največ X → pogosto najmanjše
 JK
 kombinacijsko vezje
 JK iz D
 𝐷 = 𝐽 · 𝑄 + 𝐾 · 𝑄
 »postavi / pobriši«
 osnovni gradnik (zapah), iz katerega zgradimo ostale
 SR
 Izbira celice vpliva na velikost kombinacijskega dela (naloga 22: s celico T 1 × IN + 1 × ALI, s celico D
 3 × IN + ALI). V FPGA in ASIC danes skoraj izključno flip-flop D – vse drugo naredi logika.
## p10
19. Naloga
Delovanje katere spominske celice opisuje naslednji karakteristični diagram:
## p11
19. Naloga – rešitev
Krog = stanje Q, puščica = prehod ob uri, oznaka na puščici = vhod X.
 X = 1
 X = 0 Q=0 Q=1 X = 1
 X = 0
 Karakteristična tabela Karakteristična enačba
 X Q(n) Q(n+1)
 𝑄(𝑛 + 1) = 𝑋
 0 0 0
 0 1 0 ⇒ spominska celica D
 1 0 1 Naslednje stanje je enako vhodu ne glede na Q(n):
 celica ob uri prepiše vhod na izhod (zakasni ga za eno
 1 1 1
 periodo ure).
## p12
20. Naloga
Katera karakteristična enačba opisuje delovanje spominske celice T?
## p13
20. Naloga – rešitev
T = 0: celica drži stanje. T = 1: celica preklopi (toggle).
 T = 1
 T = 0 Q=0 Q=1 T = 0
 T = 1
 Karakteristična tabela Karakteristična enačba
 T Q(n) Q(n+1)
 𝑄(𝑛 + 1) = 𝑇 · 𝑄(𝑛) + 𝑇 · 𝑄(𝑛)
 0 0 0
 0 1 1
 𝑄(𝑛 + 1) = 𝑇 ⊕ 𝑄(𝑛)
 1 0 1
 ⊕ = XOR (ekskluzivni ALI). Osenčeni vrstici sta tisti,
 kjer je Q(n+1) = 1.
 1 1 0
## p14
21. Naloga
Narišite časovni potek izhoda Q D-spominskih celic, če so podani časovni
poteki vhodnih spremenljivk:
 1
 CLK
 0
 t
 1
 D
 0
 t
## p15
21. Naloga – rešitev
 CLK
 1 2
 D
 Q
 ?
 zapah D
 Q
 ?
 flip-flop D
Zapah D: ko je CLK = 1 (osenčeno), Q sledi D; ko je CLK = 0, Q drži zadnjo vrednost.
Flip-flop D: ob naraščajoči fronti (↑) Q prevzame vrednost D in jo drži do naslednje fronte.
Impulz 1 (CLK = 0) ne vidi nobena celica, impulz 2 (CLK = 1) vidi samo zapah.
## p16
Analiza in sinteza sekvenčnih vezij
## p17
22. Naloga
Analizirajte podano sekvenčno vezje in narišite diagram stanj:
## p18
22. Naloga
Analizirajte podano sekvenčno vezje in narišite diagram stanj:
Pomoč:
1.Spominska celica?
2.Karakteristična tabela spomin. celice?
3.Vzbujalna enačba?
4.Vzbujalna tabela?
5.Tabela prehajanja stanj?
6.Diagram stanj? Q f
 X1 ≥1
 T
 X2 & C Q
 CLK
## p19
Vrste tabel in druga pomoč – primer za JK f-f
## p20
Katera tabela je kaj?
 Pojem Kaj povezuje Kje
Pravilnostna tabela celice kaj naredi celica pri danih vhodih (in uri) opis celice, 5. vaja
 Karakteristična tabela /
 vhodi celice in Q(n) → Q(n+1) analiza
 enačba
 Vzbujalna tabela celice prehod Q(n) → Q(n+1) → potrebni vhodi celice sinteza
 analiza: s sheme; sinteza:
 Vzbujalna enačba vhod celice (T, D, J, K …) kot funkcija X in Q
 K-diagram
Vzbujalna tabela (naloga
 za vse X in Q(n): vhodi celic in Q(n+1) analiza in sinteza
 22)
 Tabela prehajanja stanj S(n) in X → S(n+1) (pri Mealyevem še izhod) med tabelo in diagramom
 konec analize, začetek
 Diagram stanj isto kot tabela prehajanja, grafično
 sinteze
Analiza: vezje → vzbujalne enačbe → vzbujalna tabela (s karakteristično tabelo celice) → tabela
prehajanja → diagram stanj
Sinteza: diagram stanj → kodiranje stanj → tabela prehajanja → vzbujalna tabela (z vzbujalno tabelo
celice) → K-diagrami → vzbujalne enačbe → vezje
## p21
22. Naloga – rešitev (1/3)
1. Spominska celica
ena celica T → 21 = 2 stanji
S0: Q = 0, S1: Q = 1
2. Karakteristična tabela celice T 3. Vzbujalna enačba
 beremo jo s sheme (vhodno kombinacijsko vezje)
 T(n) Q(n) Q(n+1)
 0 0 0
 𝑇(𝑛) = 𝑋1(𝑛) + 𝑋2(𝑛) · 𝑄(𝑛)
 0 1 1
 1 0 1
 • vrata IN: X2 in povratna vezava z negiranega
 1 1 0 izhoda celice
 • vrata ALI: prištejemo še X1
 𝑄(𝑛 + 1) = 𝑇 ⊕𝑄(𝑛)
## p22
22. Naloga – rešitev (2/3)
4. Vzbujalna tabela 𝑄(𝑛 + 1) = 𝑓(𝑋(𝑛), 𝑄(𝑛))
 Vzbujalna enačba
 Q(n) T(n) Q(n+1) S(n+1)
 X1 X2
 0 0 0 0 0 S0
 𝑇= 𝑋1 + 𝑋2 · 𝑄
 0 0 1 0 1
 S1
 Celica T
 0 1 0 1 1
 S1
 𝑇= 0 ⇒ 𝑄(𝑛 + 1) = 𝑄(𝑛)
 0 1 1 0 1
 S1
 𝑇= 1 ⇒ 𝑄(𝑛 + 1) = 𝑄(𝑛)
 1 0 0 1 1 S1
 Stanja
 1 0 1 1 0
 S0
 S0 ⇔ Q = 0
 1 1 0 1 1 S1 ⇔ Q = 1
 S1
 1 1 1 1 0 S0
 osenčeno: T = 1 → celica preklopi
## p23
22. Naloga – rešitev (3/3)
5. Tabela prehajanja stanj
 • Vsak vnos v tabeli = ena puščica v
 00 01 10 11
 S(n) \ X1X2
 diagramu.
 • Izhod f = Q → Mooreovo vezje (izhod
 S0 S0 S1 S1 S1
 v krogu stanja).
 S1 S1 S1 S0 S0
6. Diagram stanj
 01, 10, 11
 00 S0 S1 00, 01
 f = 0 f = 1
 10, 11
oznake na puščicah: X1X2
## p24
Ozadje: Karnaughjev diagram
• Pravilnostna tabela, preurejena v mrežo:
 Stolpec T iz vzbujalne tabele
 sosednji polji se razlikujeta v eni sami
 spremenljivki (Grayev vrstni red 00, 01, 11, 10).
 00 01 11 10
 Q \ X1X2
• Sosednje enice združimo v skupino –
 spremenljivka, ki se v skupini spreminja,
 0 0 1 1 1
 izpade.
• Skupine imajo 1, 2, 4, 8 … polj in so
 1 0 0 1 1
 pravokotne; lahko se ovijejo čez rob.
• Skupine naj bodo čim večje in čim manj jih bo;
 vsaka 1 mora biti pokrita vsaj enkrat
 𝑇 = 𝑋1 + 𝑋2 · 𝑄
 (prekrivanje je dovoljeno).
 rdeča: X1 = 1, X2 in Q izpadeta
• X (poljubno) vključimo v skupino le, če jo s tem
 modra: Q = 0 in X2 = 1, X1 izpade
 povečamo.
Pri analizi enačbo preberemo s sheme – K-diagram je tu le kontrola. Pri sintezi pa iz tabele
iščemo čim enostavnejšo enačbo (čim manj vrat). O tem pa naslednjič…
## p25
Ozadje: od analize k sintezi
 Vzbujalni tabeli celic T in D
 Q(n+1) iz vzbujalne tabele
 Q(n) Q(n+1) T D
 00 01 11 10
Q \ X1X2
 0 0 0 0
 0 0 1 1 1
 0 1 1 1
 1 1 1 0 0
 1 0 1 0
 1 1 0 1
𝑄(𝑛 + 1) = 𝑋1 · 𝑄 + 𝑋2 · 𝑄 + 𝑋1 · 𝑄
 T = 1, ko se stanje spremeni; D = Q(n+1).
• celica D: D = Q(n+1) → 3 × IN + ALI
• celica T (naloga 22): 1 × IN + 1 × ALI
Sinteza (naslednjič, 23. in 24. naloga) – analiza v obratni smeri:
 diagram kodiranje tabela vzbujalna vzbujalne
 K-diagrami vezje
 stanj stanj prehajanja tabela enačbe
## p26
Digitalne strukture
 5. Vaja
 Spominske celice
## p27
Gradimo iz diskretnih vrat (4 × NE-IN). Vezje ostane –
5a: Zapah SR nadaljujemo v 5b.
## p28
Zapah SR iz vrat NE-IN
a, b = izhoda vhodnih vrat (zgornja, spodnja). Q dajo zgornja, negirani Q spodnja
vrata para s povratno vezavo.
 C S R a b Q 𝑄 učinek
 NE-IN: izhod je 0 le, ko sta
 oba vhoda 1. Že ena 0 na
 0 X X 1 1 prejšnje drži
 vhodu ⇒ izhod 1.
 1 0 0 1 1 prejšnje drži
 1 1 0 0 1 1 0 postavi
 Par s povratno vezavo se
 odziva na ničlo: a = 0
 1 0 1 1 0 0 1 pobriše
 postavi, b = 0 pobriše, a = b
 = 1 drži.
 1 1 1 0 0 1 1 prepovedano
• C = 0 ⇒ a = b = 1 ⇒ par s povratno vezavo le drži stanje; vhoda S in R nimata vpliva.
• S = 1 pri C = 1 ⇒ a = 0 ⇒ Q = 1 ⇒ spodnja vrata imajo na vhodih b = 1 in Q = 1 ⇒ negirani izhod 0.
• S = R = 1 ⇒ a = b = 0 ⇒ oba izhoda 1. Ko C pade, a in b hkrati skočita na 1 in v tekmi zmagajo hitrejša
 vrata ⇒ stanje ni določeno.
• Zapah D (5b): R je negirani D, zato pri C = 1 ostaneta le vrstici »postavi« in »pobriše«.
## p29
Nadaljujemo iz 5a: dodamo le invertor. Nič ne podiramo.
5b: Zapah D
## p30
Nadaljujemo iz 5b: + drugi zapah D in 2 invertorja na uri.
5c: Flip-flop D Nič ne podiramo.
## p31
Flip-flop D (master–slave) v času
 C
 1 2
 D
 QM
 izhod mastra
 Q
 izhod = flip-flop
C = 0 (modro): master sledi D, slave drži Q.
C = 1 (rdečkasto): master drži, slave prepiše QM na izhod.
1: D se spremeni pri C = 1 – master tega ne vidi. 2: master sledi, slave je zaprt – Q ostane. ⇒ Q se
spremeni le ob ↑ fronti C.
## p32
5. vaja – kaj preveriti
Celice gradimo iz diskretnih vrat na protoboardu. Vsaka podvaja nadaljuje iz že
zvezanega vezja – vmes ne podiramo ničesar.
5a: Zapah SR 5b: Zapah D 5c: Flip-flop D
4 vrata NE-IN vezje 5a + invertor vezje 5b + drugi zapah D + 2
 invertorja na uri
• C = 0: Q drži stanje. • D na vhod S, prek • Zapaha D sledita vhodu
 invertorja na vhod R → S izmenično (master–slave).
• C = 1: S = 1 postavi (Q =
 in R nista nikoli hkrati 1.
 1), R = 1 pobriše (Q = 0), S • C = 0: master sledi D,
 = R = 0 drži. • C = 1: Q sledi D. slave drži Q.
• S = R = 1: oba izhoda sta • C = 0: Q drži zadnjo • C = 1: master drži, slave
 1 (1*); ko C pade na 0, vrednost. prenese vrednost na Q.
 stanje ni določeno →
 • → Q se spremeni samo ob
 prepovedano.
 naraščajoči fronti C.
Spreminjaj D, ko je C = 1: zapah se odzove takoj, flip-flop šele ob naslednji naraščajoči fronti
(kot v 21. nalogi).
## p33
Gradnja na protoboardu
5a: Zapah SR 5b: Zapah D 5c: Flip-flop D
 dodamo: 4 × NE-IN dodamo: 1 × NE dodamo: zapah D + 2 × NE
•vhodna vrata s C + par •prevežemo: D na vhod S, •drugi zapah D (4 × NE-IN
 vrat s povratno vezavo D prek NE na vhod R + 1 × NE) in 2 × NE na uri
 (ločena S in R izgineta)
•vhodi S, R, C; izhoda Q in •prevežemo: uro zapaha iz
 negirani Q •skupaj: 4 × NE-IN + 1 × 5b prek prvega NE
 NE (master); Q mastra na D
•skupaj: 4 × NE-IN
 slava; uro slava z izhoda
 drugega NE
 •skupaj: 8 × NE-IN + 4 ×
 NE
Ko kaj ne dela: vsako stopnjo najprej preveri po pravilnostni tabeli in šele nato nadaljuj. Preveri
napajanje in maso vsakega čipa ter da noben uporabljen vhod ne visi v zraku.
## p34
VHDL stavki
Obnašanje vezja (“behavioral description”):
•Sočasno (vzporedno)
•Sekvenčno (zaporedno)
Sekvenčni stavek “process”:
process (<vhodni_signali>)
begin
-- sekvenčni stavki
end process;
## p35
VHDL stavki
Sekvenčni pogojni stavek “if-then-elsif-else”:
if <izraz1> = 1 then
-- stavki
elsif <izraz2> = 1 then
-- stavki
... ... ...
else
-- stavki
end if;
Op.: zgornja koda se izvede sekvenčno, ne paralelno kot priredilni stavki
(spomni se na with X select … when … when others)
## p36
Primeri kod
Zapah-SR:
process (S, C, R, Q)
 begin
 if (C='1' and S='1') then Q<='1';
 elsif (C='1' and R='1') then Q<='0';
 else
 Q<= Q;
 end if;
end process;
## p37
VHDL stavki
Pogoj za fronto ure:
if (CLK'event and CLK='1') then ...
if rising_edge(CLK) then ...
if (CLK'event and CLK='0') then ...
if falling_edge(CLK) then ...
## p38
Primeri kod
Flip-flop D:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity DFF is
 Port ( D, CLK : in STD_LOGIC;
 Q : out STD_LOGIC);
end DFF;
architecture P2 of DFF is
begin
process (CLK, D)
 begin
 if (CLK'event and CLK='1') then
 Q<=D;
 end if;
end process;
end P2;
## p39
VHDL: zapah D ali flip-flop D
Zapah D (nivo) Flip-flop D (fronta)
process (C, D) process (CLK)
begin begin
 if C = '1' then if rising_edge(CLK) then
 Q <= D; Q <= D;
 end if; end if;
end process; end process;
•Pogoj na nivo (C = '1') → zapah; pogoj na fronto (rising_edge) → flip-flop.
•Ko pogoj ni izpolnjen, Q ohrani vrednost (if brez else) → orodje naredi spominsko celico.
•Seznam občutljivosti: zapah potrebuje C in D, flip-flop samo CLK.
