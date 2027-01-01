## p1
Sinhronska sekvenčna vezja
## p2
6. Vaja: Števec
a)Sinhronski števec po modulu 4
b)Desetiški asinhronski števec z vezjem SN74LS390 (štetje 0-9)
c)Števec od 00 do 59 z vezjem SN74LS390
## p3
Naloga 6a: Sinhronski števec po modulu 4
 ❑ Spominski del vezja: spominske celice T, JK ali D
 ❑ Kombinacijski del vezja: vrata XOR
 Q1 Q2 Q'1 Q'2 D1 D2
 0 0 0 1 0 1
 0 1 1 0 1 0
 1 1
 1 0 1 1
 1 1 0 0 0 0
## p4
Naloga 6a – s celicami T in JK
Isti števec po modulu 4 (Q1 višji, Q2 nižji bit); Q' = naslednje stanje.
 Q1 Q2 Q'1 Q'2 T1 T2 J1 K1 J2 K2
 0 0 0 1 0 1 0 X 1 X
 0 1 1 0 1 1 1 X X 1
 1 0 1 1 0 1 X 0 1 X
 1 1 0 0 1 1 X 1 X 1
 Celica D Celica T Celica JK
 𝐷1 = 𝑄1 ⊕𝑄2 𝑇1 = 𝑄2 𝐽1 = 𝐾1 = 𝑄2
 𝐷2 = 𝑄2 𝑇2 = 1 𝐽2 = 𝐾2 = 1
 vrata XOR brez vrat brez vrat
Bit števca preklopi, ko so vsi nižji biti 1 – zato je celica T za števce naravna izbira.
## p5
Vrste tabel in druga pomoč – primer za JK f-f
## p6
Naloga 6b: Desetiški asinhronski števec z vezjem SN74LS390 (štetje 0-9)
 vhodi
 izhodi
## p7
Naloga 6c: Števec dopolnite tako, da bo štel od 00 do 59.
 Na razpolago so še logična vrata AND.
 vhodi
 izhodi
## p8
23. Naloga
Zgradite sinhronski števec, ki šteje navzgor po modulu 3. Uporabite D-FF.
## p9
23. Naloga – rešitev (1/2)
Modul 3 → 3 stanja → 2 celici (22 = 4 ≥ 3) Kodirna tabela
 S Q1 Q2
 0 0
 S0
 S0 S1 S2 S3 0 1
 S1
 S2 1 0
 neuporabljeno
 1 1
 S3
prehod ob vsaki fronti ure
Vzbujalna tabela
 • Celica D: D = Q(n+1) –
 Q1(n) Q2(n) Q1(n+1) Q2(n+1) D1 D2
 stolpca D prepišemo iz
 0 0 0 1 0 1 naslednjega stanja.
 • Stanje 11 se ne pojavi:
 0 1 1 0 1 0
 naslednje stanje je vseeno →
 1 0 0 0 0 0 X.
 1 1 X X X X
## p10
23. Naloga – rešitev (2/2)
 D1 D2
 Q2 D Q Q1
 0 1 0 1
Q1 \ Q2 Q1 \ Q2
 CLK C 𝑄
 0 0 1 0 1 0
 1 0 X 1 0 X
 ≥1
 Q1
 D Q Q2
 (X uporabimo kot 1) Q2
𝐷1 = 𝑄2
 CLK C 𝑄
𝐷2 = 𝑄1 · 𝑄2 = 𝑄1 ↓ 𝑄2
 enako ime = ista povezava
(X uporabimo kot 0; ↓ = NE-ALI)
Kontrola neuporabljenega stanja: iz 11 je D1 = 1, D2 = 0 → S2. Števec se po motnji sam vrne
v zanko.
## p11
Primeri kod
D-FF:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity D_FF is
 Port ( D, CLK : in STD_LOGIC;
 Q : out STD_LOGIC);
end D_FF;
architecture P5 of D_FF is
begin
process (CLK, D)
 begin
 if (CLK'event and CLK='1') then
 Q<=D;
 end if;
end process;
end P5;
## p12
Primeri kod
Števec po modulu 3:
Library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;
entity COUNT_M3 is
 Port ( CLK : in STD_LOGIC;
 Q : out UNSIGNED (1 downto 0));
end COUNT_M3;
architecture P6 of COUNT_M3 is
signal D,R: unsigned (1 downto 0);
begin
process (CLK, D)
 begin
 if (CLK'event and CLK='1') then
 R<=D;
 end if;
end process;
D <= "00" when R ="10" else -- namesto "00" lahko tudi: (others=>'0')
 R+1;
Q <= R;
end P6;
## p13
24. Naloga
Iz podanega diagrama stanj zgradite sekvenčno vezje. Uporabite JK-FF in
ugotovite za kateri tip avtomata gre.
 Vhodno Izhodno
 Spominsko
 X(n) komb. Q(n) komb. Y(n)
 vezje
 vezje vezje
 CLK
## p14
24. Naloga – rešitev (1/4)
Na puščicah je vhod/izhod (x/y) → izhod je odvisen od vhoda → Mealyev avtomat.
Kodirna tabela Tabela stanj (S(n+1) / y) Vzbujalna tabela celice JK
 S S(n) x = 0 x = 1 Q(n) Q(n+1) J K
 Q1 Q2
 0 0 0 0 0 X
 S0 S0 S2/1 S1/0
 0 1 0 1 1 X
 S1 S1 S1/1 S0/0
 S2 1 0 S2 S0/0 S1/1 1 0 X 1
 1 1 X 0
 1/0
 Postopek: kodirna tabela → tabela stanj → vzbujalna
 tabela → K-diagrami → enačbe → vezje
 0/1
 S0 S1
 1/0 Tabelo stanj preberemo z diagrama: npr. iz S0 pri x = 0 v S2 z
 izhodom 1 → S2/1.
 0/0
 1/1
0/1
 S2
## p15
24. Naloga – rešitev (2/4)
Vzbujalna tabela: Q(n+1) in y iz tabele stanj, J in K iz vzbujalne tabele celice JK
 x y
 Q1(n) Q2(n) Q1(n+1) Q2(n+1) J1 K1 J2 K2
 0 0 0 1 0 1 1 X 0 X
 0 0 1 0 1 1 0 X X 0
 0 1 0 0 0 0 X 1 0 X
 0 1 1 X X X X X X X
 1 0 0 0 1 0 0 X 1 X
 1 0 1 0 0 0 0 X X 1
 1 1 0 0 1 1 X 1 1 X
 1 1 1 X X X X X X X
 Sivo: Q1Q2 = 11 je neuporabljeno stanje → povsod X.
## p16
24. Naloga – rešitev (3/4)
 J1 K1 J2
Q2 \ xQ1 00 01 11 10 Q2 \ xQ1 00 01 11 10 Q2 \ xQ1 00 01 11 10
 0 1 X X 0 0 X 1 1 X 0 0 0 1 1
 1 0 X X 0 1 X X X X 1 X X X X
 𝐾1 = 1 𝐽2 = 𝑥
 𝐽1 = 𝑥· 𝑄2 = 𝑥 ↓𝑄2
 K2 y
Q2 \ xQ1 00 01 11 10 Q2 \ xQ1 00 01 11 10
 Stolpci xQ1 v Grayevem
 0 X X X X 0 1 0 1 0
 vrstnem redu. X uporabimo,
 kjer povečajo skupino.
 1 0 X X 1 1 1 X X 0
 𝐾2 = 𝑥
 𝑦= 𝑥 · 𝑄1 + 𝑥· 𝑄1 = 𝑥 ≡ 𝑄1
 ≡ = ekvivalenca (XNOR)
## p17
24. Naloga – rešitev (4/4)
 x ≥1
 J Q Q1
 Q2
 CLK C x =1
 y
 Q1
 1 K 𝑄
 izhodno kombinacijsko vezje
 x J Q 𝐽1 = 𝑥 ↓𝑄2
 Q2
 CLK C 𝐾1 = 1
 𝐽2 = 𝐾2 = 𝑥
 x K 𝑄
 𝑦= 𝑥 ≡𝑄1
 enako ime = ista povezava
Izhod y je odvisen od vhoda x (ne le od stanja) → Mealyev avtomat: y se spremeni takoj ob
spremembi x, ne šele ob uri.
