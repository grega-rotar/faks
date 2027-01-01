## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 3. 9. 2025
1. Simetričen bakren dvovod medosne razdalje 𝑑 = 20 mm
 in polmera vodnikov 𝑎 = 5 mm vodi tok 𝐼 = 100 A.
 Kolikšen je magnetni pretok na dolžinski meter dvovoda
 med točkama 𝑇1 in 𝑇2?
2. Tračni vodnik širine 𝑎 = 20 cm vodi tok 𝐼 = 30 A.
 Določite vektor gostote magnetnega pretoka v točki
 𝑇, katere koordinati v x-y ravnini sta 𝑥 = 𝑎 in 𝑦 =
 −𝑎⁄ 2.
3. Priključka kondenzatorja kapacitivnosti 25 µF
 povezuje zanka na sliki. Pravokotno skozi njo je
 usmerjeno harmonično homogeno magnetno polje
 amplitude 25 mT in frekvence 1,5 kHz. Pojav
 samoindukcije je zanemarljiv in zanemarljiva je
 tudi električna upornost zanke. Kolikšna je
 povprečna vrednost električne energije v
 kondenzatorju?
4.
 Linearno feromagnetno jedro srednje dolžine 𝑙S =
 60 cm, relativne permeabilnosti 𝜇r = 900 ter ploščine
 preseka 𝑆 = 15 cm2 ima zračno režo širine 𝛿 = 2 mm.
 Jedro vzbujamo s tokom 𝐼 = 4 A skozi navitje z 𝑁 =
 600 ovoji. Določite magnetno energijo v jedru in
 magnetno energijo v zračni reži. (Stresanje polja
 zanemarimo)
5. Upor, tuljavo in kondenzator vežemo vzporedno.
 Določite kompleksno moč, ki jo oddaja vir. 𝑅 =
 45 Ω, 𝐿 = 0,25 H, 𝐶 = 150 μF, 𝑢g(𝑡) =
 230 cos(200 𝑠−1𝑡) V.
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 3. 9. 2025, rešitve
1. Ker ne ena ne druga točka nista znotraj vodnikov, lahko pri prispevkih tokov obeh vodnikov
 k fluksu uporabimo formulo za pretok skozi pravokotnik ob tokovni premici:
 𝜙
 = 𝜇0𝐼 ≅ 64,4 μWb/m,
 𝑙= 2 𝜇20π𝐼 ln 𝑑+𝑎 𝑎 π ln 𝑑+𝑎 𝑎
 kjer je upoštevano, da sta ta prispevka zaradi simetrije med seboj enaka.
2. Tokovna obloga je 𝐾𝑧 = 𝐼/𝑎. Izrazimo vektor
 gostote magnetnega pretoka:
 𝐁(𝑇) = 𝜇0𝐾𝑧 )
 2π (𝐞𝑥(𝜑1 − 𝜑2) + 𝐞𝑦 ln 𝜌12
 = 𝜇0𝐼 ⁄ ) − arctg(1 ⁄ 2)) + 𝐞𝑦 ln √5)
 2π𝑎(𝐞𝑥((π 2
 ≅ (33,2𝐞𝑥 + 24,1𝐞𝑦) μT.
3. Najprej izračunamo napetost na kondenzatorju. Upoštevamo, da ima zanka en ovoj 𝑁 = 1 in
 površino 𝑆 = 0,06 m2. Ker je magnetno polje homogeno in harmonično, ga lahko opišemo s
 formulo 𝐵(𝑡) = 𝐵m cos(𝜔𝑡)
 𝑢i(𝑡) = −d𝜓 = 𝑆𝐵m𝜔sin(𝜔𝑡).
 d𝑡 = −𝑁dd𝜙𝑡 = −d(𝑆𝐵m dco𝑡s(𝜔𝑡))
 Inducirano napetost vstavimo v formulo za energijo v kondenzatorju in nato izračunamo
 1
 njeno povprečno vrednost, kjer upoštevamo, da je sin(𝑥)2 = cos(𝑥)2 =
 2
 𝑊e = 1
 2 𝐶𝑢i2(𝑡) = 12 𝐶(𝑆𝐵m𝜔 sin(𝜔𝑡))2
 𝑊e = 1
 2 𝐶(𝑆𝐵m𝜔 sin(𝜔𝑡))2 = 12 𝐶(𝑆𝐵m𝜔)2 sin(𝑥)2 =
 = 1
 4 𝐶(𝑆𝐵m𝜔)2 = 14 𝐶(𝑆𝐵m2π𝑓)2 = 𝐶(𝑆𝐵mπ𝑓)2 = 1,25mJ.
4. Za izračun magnetne energije potrebujemo gostoto magnetnega pretoka v jedru in zračni reži.
 Gostoto magnetnega pretoka pa lahko izračunamo iz nadomestnega magnetnega vezja:
 𝐵
 𝑁𝐼 = 𝐻j𝑙𝑠 + 𝐻𝛿𝛿 = 𝛿 = 𝐵 (𝑙s + 𝛿)
 𝑙s + 𝐵
 𝜇0𝜇r 𝜇0 𝜇0 𝜇r
 𝑁𝐼𝜇0
 => 𝐵 = = 1,13 T.
 (𝑙s + 𝛿)
 𝜇r
 Energijo magnetenja v jedru in zračni reži izračunamo preko gostote energije in volumnov
 posameznih delov:
 𝐵2 𝐵2
 d𝐵 =
 𝑤mag. j = ∫ 𝐻j d𝐵 = ∫ 𝐵 => 𝑊mag. j = 𝑤mag. j𝑉 = 𝑆𝑙s = 509 mJ,
 𝜇0𝜇r 2𝜇0𝜇r 2𝜇0𝜇r
## p3
d𝐵= 𝐵2 𝑆𝛿= 1,53 J.
 𝑤mag. j = ∫𝐻j d𝐵 = ∫ 𝐵 => 𝑊mag. j = 𝑤mag. j𝑉 = 𝐵2
 𝜇0 2𝜇0 2𝜇0
5. Za izračun kompleksne moči najprej izračunamo admitanco bremena:
 𝑌= 𝑌𝑅 + 𝑌𝐶 + 𝑌𝐿= 1
 𝑅+ 𝑗𝜔1𝐿 + j𝜔𝐶 = 𝑅1+ j (−ω1𝐿+ 𝜔𝐶) = (22,2 + j10) mS
 𝑆= 1
 2 𝑈 𝐼∗= 12 𝑈 𝑈∗𝑌∗ = 12 𝑈2𝑌∗= (587,8 − j264,5) VA.
