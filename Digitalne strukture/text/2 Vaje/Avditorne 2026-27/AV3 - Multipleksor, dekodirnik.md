## p1
Kombinacijska vezja:
multipleksor, dekodirnik
## p2
Multipleksor:
 Σ 𝑚 = 𝑚0+𝑚1+𝑚2+...
 f= 𝑚0 ∙𝑑0+𝑚1 ∙𝑑1+𝑚2 ∙𝑑2+...
 f= 𝑚∙𝑑Ԧ
S2, S1, S0: Izbirni vhodi MUX
d0...d7: Podatkovni vhodi MUX
## p3
Dekodirnik:
Dekodirnik 2/4 "dekodira" binarno vrednost
 𝑦0 = 𝑚0
na vhodu/vhodih tako, da aktivira samo en
izhod, in to tistega, ki ustreza tej vhodni 𝑦1 = 𝑚1
vrednosti. Uporablja se npr. za krmiljenje
 ...
več naprav iz binarnega signala.
## p4
2. Vaja: Kombinacijska vezja
a)Dvobitni primerjalnik iz vaje 1b z multipleksorjem 8/1
b)Dekodirnik 2-4
c)Dekodirnik 3-8 z dvema dekodirnikoma 2-4
d)Enobitni polni seštevalnik/odštevalnik iz vaje 1d z multipleksorjem 4/2
## p5
Naloga 2a: Realizacija dvobitnega primerjalnika z multipleksorjem 74HC151:
A (A1A0)
 𝑓= 1, 𝑘𝑜 𝐴 > 𝐵; 𝐴 ≥𝐵; 𝐴 < 𝐵; 𝐴 ≤ 𝐵
B (B1B0)
f= 𝑚∙𝑑Ԧ PDNO MUX 8/1
 A1, A0, B1: Naslovni vhodi MUX
 I0...I7: Podatkovni vhodi MUX
 Vhod enable
## p6
Naloga 2b: Dekodirnik 2-4 z logičnim vezjem 74HC139:
 E
 A1 A0 f3 f2 f1 f0
 Vhod enable
 1 X X 1 1 1 1
 0 0 0 1 1 1 0
 0 0 1 1 1 0 1
 0 1 0 1 0 1 1
 0 1 1 0 1 1 1
 Izhodi
 (f0-f3)
 Naslovni
 vhodi
## p7
Naloga 2c: Dekodirnik 3-8 z dvema dekodirnikoma 2-4 (74HC139)
 (na voljo so še vrata NOT)
 Vhod enable
 Naslovni
 Vhodi
 Izhodi
 (A2, A1, A0)
 (f0-f7)
## p8
Naloga 2d: Realizacija enobitnega popolnega seštevalnika/odštevalnika
z multipleksorjem 74HC153:
𝑆𝑖/𝐷𝑖 = 𝑦1 = 𝑚∙1𝑑
𝐶𝑖/𝐵𝑖 = 𝑦2 = 𝑚∙2𝑑
 Vhod enable
 Ai, Bi: Naslovni vhodi MUX
 I0...I3: Podatkovni vhodi MUX
 Vhod enable
## p9
Naloga 2d: Realizacija enobitnega popolnega seštevalnika/odštevalnika
z multipleksorjem 74HC153.
Namig: izhajajte iz pravilnostne tabele
 Cin
 Vhod
 enable
 0
 Vhod
 enable
 Ai, Bi: Naslovni vhodi MUX I0...I3: Podatkovni vhodi MUX
## p10
6. Naloga
Podano funkcijo realizirajte z multipleksorjem
f 𝑥1, 𝑥2, 𝑥3 = σ 1,2,3,4
a) 8/1.
## p11
6. Naloga
Podano funkcijo realizirajte z multipleksorjem
f 𝑥1, 𝑥2, 𝑥3 = σ 1,2,3,4
b) 4/1.
## p12
7. Naloga
Katero funkcijo v MDNO generira naslednje vezje:
 A
