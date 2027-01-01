## p1
Statični hazard
## p2
Razlaga OR-AND vs AND-OR in zakaj hazard na
 prehodu enkrat 0 → 1, drugič 1 → 0
AND–OR vezje (Sum of Products) OR–AND vezje (Product of Sums)
OR izhod je 1, če je vsaj en AND AND izhod je 0, če je vsaj en OR
= 1 = 0
Kje je problem? Kje je problem?
Ko se vhod spremeni iz 1 → 0, Ko se vhod spremeni iz 0 → 1,
lahko en AND pade na 0 prej, kot lahko en OR naraste na 1 prej,
drugi zraste na 1 (različne kot drugi pade na 0 ali se
zakasnitve poti!). spremeni.
Rezultat: OR ostane brez "1" za Rezultat: Za kratek čas sta oba
kratek čas → izhod pade na 0 → OR = 1, kar pomeni da AND vidi
glitch same 1 → izhod skoči na 1 →
 glitch.
## p3
Statični vs. dinamični hazard
• Statični hazard • Dinamični hazard
Izhod digitalnega vezja bi moral Izhod bi moral samo enkrat
ostati nespremenjen (na 0 ali 1), preklopiti (iz 0 v 1 ali obratno),
vendar zaradi različnih zakasnitev vendar zaradi različnih zakasnitev
signalov za kratek trenutek signalov med preklopom večkrat
preskoči v nasprotno stanje in se zaniha med 0 in 1, preden se
nato vrne nazaj. Nastane kratek, ustali.
neželen impulz.
• Glavna razlika
Pri statičnem hazardu izhod ne bi smel spremeniti stanja, pri
dinamičnem pa bi ga moral spremeniti samo enkrat.
## p4
3. Vaja: Simulacija kombinacijskih vezij
a)Simulacija dvobitnega primerjalnika iz vaje 1b
b)Zakasnitev logičnih vrat (glejte NAND ali NOR, ne NOT)
c)Simulacija dvobitnega primerjalnika iz vaje 2a
d)Statični hazard
e)Odprava hazarda
## p5
OrCAD PSpice
OrCAD 17.2-2016 Lite Capture CIS
## p6
OrCAD PSpice
 OrCAD 17.2-2016 Lite Capture CIS
 Prenos brezplačne različice (uradno ni več podprta/na voljo):
https://lbk.fe.uni-lj.si/sw/spice/17.2_OrCAD_Lite_Capture_PSpice.zip
## p7
Naloga 3a: Simulacija dvobitnega primerjalnika z NAND/NOR:
 ΔtNAND/NOR
 A1
 &
 B1
 A0
 & &
 B1 f
 B0
 A1
 &
 A0
 B0
Naloga 3b: Zakasnitev (“propagation delay”) vrat NAND/NOR - ΔtNAND/NOR
## p8
Naloga 3c: Simulacija dvobitnega primerjalnika z multipleksorjem 74HC151:
 0
 0
 B0
 f
 0
 M
 1
 0
 1
 B0
 A1A0B1
## p9
Naloga 3d: Statični hazard v vezjih AND-OR oz. OR-AND:
 f (x ,x ,x ) 0, 2, 3, 7
 1 2 3
 = 
## p10
Naloga 3d: Statični hazard v vezjih AND-OR oz. OR-AND:
 f (x ,x ,x ) 0, 2, 3, 7
 1 2 3
 = 
 x1
 &
 x3
 x1 x2
 00 01 11 10 x2
 & ≥1
 f
 0 1 1
 x3
 x3
 1 1 1
 Časovni diagram: pri kateri spremembi vhodov se pojavi hazard?
## p11
Naloga 3d: Statični hazard v vezjih AND-OR oz. OR-AND:
 f (x ,x ,x ) 0, 2, 3, 7
 1 2 3
 = 
 x1
 &
 x3
 x1 x2
 00 01 11 10 x2
 & ≥1
 f
 0 1 1
 x3
 x3
 1 1 1
 x1 &
 x2
Naloga 3e: Odprava hazarda:
 x1 x2
 00 01 11 10
 0 1 1
 x3
 1 1 1
## p12
14. Naloga
Poiščite in odpravite hazard v vezju:
a)
 A
 B
Pojav pokažite s časovnim diagramom.
## p13
14. Naloga
Poiščite in odpravite hazard v vezju:
b)
 A
 B
Pojav pokažite s časovnim diagramom.
## p14
15. Naloga
Katere člene moramo prišteti funkciji, da njena izvedba z vezjem ne bo
vsebovala hazarda?
f= 𝑥1 ∙𝑥3 + 𝑥1 ∙𝑥4 + 𝑥2 ∙𝑥3 ∙𝑥4
