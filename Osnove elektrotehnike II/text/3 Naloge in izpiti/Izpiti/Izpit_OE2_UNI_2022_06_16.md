## p1
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 16. 6. 2022
 1. V središču tokovodnika oblike pravilnega 6-
 kotnika smo izmerili 𝐵 = 6 mT. Določite tok 𝐼 v
 zanki, če je stranica a dolga 10 cm.
 2. Ekscentrični cevasti vodnik vodi tok 𝐼= 60 A
 enakomerno razporejen po preseku vodnika.
 Zunanji polmer je 𝑎 = 10 cm, polmer luknje je
 𝑏 = 5 cm in ekscentričnost znaša 𝑒 = 5 cm. Na
 osi y ležita točki C in D. Določite magnetni pretok
 skozi zanko širine CD 100 m dolgega vodnika.
 3. Trdomagnetno toroidno jedro s presekom 𝑆 =
 5 cm2, srednjim polmerom 𝑟 = 10 cm in zračno
 režo 𝛿 = 5 mm je predhodno namagneteno
 (trajni magnet). V reži med poloma izmerimo
 gostoto 𝐵 = 1,0 T. Kolikšna je srednja
 magnetizacija M v jedru?
 4. Določite reaktanco Xc kondenzatorja C, da bo
 vezje med sponkama čisto ohmsko?
 𝑅 = 12 Ω, 𝜔𝐿1 = 6 Ω, 𝜔𝐿2 = 6 Ω, 𝜔𝑀 = 2 Ω
 5. 3-fazno breme, ki ga sestavljajo impedance
 𝑍A = j10 Ω, 𝑍B = −j20 Ω in 𝑍C = 10 + j10 Ω,
 je priključeno na 3-fazni sistem 230/400 V v
 vezavi zvezda z ničelnim vodnikom. Določite
 delovno moč bremena.
Rezultati bodo objavljeni v sistemu Studis
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
Izpit, 16. 6. 2022, rešitve
 1. Gostota magnetnega pretoka v središču pravilnega 6-kotnika je enaka 6-kratnemu prispevku
 posamezne stranice.
 𝐵(𝑇) = 6𝐵𝑎 = 6 μ0𝐼
 4π𝜌 (cos 𝛼1 − cos 𝛼2)
 Iz enačbe izrazimo tok I
 𝐵(𝑇) 4π𝜌
 𝐼=
 6 μ0 (cos 𝛼1 − cos 𝛼2)
 𝑎2 1
 𝑎√3
 in velja razdalja stranice od središča 𝜌= √𝑎2 −( = √𝑎2(1 −
 2) 4) = 2 , 𝛼1 = 60° in 𝛼2 = 120°.
 𝐵(𝑇) 4π𝜌 6 ⋅10−3 ⋅ 4π ⋅5√3 ⋅ 10−2
 𝐼=
 6 μ0 (cos 𝛼1 − cos 𝛼2) = 6 ⋅4π ⋅10−7 ⋅ (cos 60° − cos 120°) ≐ 8,7 ⋅102 A.
 2. Magnetni pretok 𝜙CD skozi ploskev na dolžino l izrazimo kot vsoto prispevkov magnetnih pretokov
 dveh modelnih vodnikov, model polnega vodnika s tokom I1 in modelom vodnika luknje s tokom I2.
 Tokova modelnih vodnikov izrazimo s ploskovno gostote toka J.
 𝐼
 𝐽= 𝐼
 𝑆= π(𝑎2 − 𝑏2) → 𝐼1 = 𝐽𝑆1 = 𝐽π𝑎2 = 80 A, 𝐼2 = 𝐼 −𝐼1 = −20 A.
 𝜙CD = 𝜙1 + 𝜙2
 𝑎
 𝜙1 = −∫ μ0𝐼1𝜌 = −μ0𝐼1𝑙 = 320 μWb
 0 2π𝑎2 𝑙d𝜌 4π = −800 μWb, 𝜙2 = − μ20𝐼π2 𝑙ln √𝑎2 𝑏+ 𝑏2
 𝜙𝐶𝐷 ≐−480 μWb.
 3. Jedro ni vzbujano, zato velja ∮𝐻d𝑙 = 𝐻j𝑙j + 𝐻δ𝛿 = 𝐻j(2π𝑟 − 𝛿) + 𝐻δ𝛿 = 0.
 Srednja vrednost vektorja magnetizacije v jedru izračunamo kot:
 𝐵j 𝐻δ𝛿 𝛿 𝛿
 𝑀𝑗= −𝐻j = 𝐵δ + + 𝐵δ (1 +
 μo μ0 2π𝑟 −𝛿 = 𝐵μ0δ μ02π𝑟 − 𝛿 = 𝐵μ0δ 2π𝑟 − 𝛿) ≐ 8,0 ⋅105 A/m.
 4. Da bo breme povsem ohmsko mora biti imaginarna komponenta impedance oziroma admitance enaka
 0: Im{𝑍} = Im{𝑌} = 0
 1 1 12 8
 𝑌= j𝜔𝐶 +
 𝑅+ j𝜔𝐿1 + j𝜔𝐿2 − j2𝜔𝑀 = j𝜔𝐶 + 12 − j8 = 122 + 82 + j (𝜔𝐶 − 122 + 82)
 8
 ℑ(𝑌) = 𝜔𝐶 −
 122 + 82 = 0
 1 8
 = 𝜔𝐶 = = 26 Ω.
 𝑋C 122 + 82 → 𝑋C = 122 8+ 82
 5. Delovno moč 3-faznega bremena izračunamo kot vsoto delovnih moči posameznih bremen.
 𝑃= Re(𝑆A) + Re(𝑆B) + Re(𝑆C) = 𝑃A + 𝑃B + 𝑃C
 Bremeni ZA in ZB sta povsem imaginarni, zato se na njiju troši samo jalova moč: 𝑃A = 𝑃B = 0
 1 1
 Moč, ki se troši na ZC je 𝑆C = ∗= 𝑈e2f 𝑌𝐶∗ = 2302
 2 𝑈m 𝐼m 10√2 ej45° ≐2645(1 + j) VA → 𝑃C =
 2645 W.
 Skupna delovna moč, ki se troši na 3-faznem bremenu je torej 𝑃 = 𝑃A + 𝑃B + 𝑃C = 2645 W.
Rezultati bodo objavljeni v sistemu Studis
