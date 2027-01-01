## p1
OSNOVE ELEKTROTEHNIKE II (UN)
izpit, 17. 6. 2024
 𝑟0
1. V vodniku s polmerom 𝑟0 = 2 cm je luknja polmera 2. Tok v vodniku
 je 𝐼 = 4 A. Izračunajte magnetni pretok skozi zanko, ki leži v ravnini z
 osjo vodnika in ima širino 𝑎 = 10 cm in dolžino 𝑙 = 1,5 m.
2. Izbrani transformatorski pločevini smo izmerili histerezno zanko oziroma karakteristiko H-
 B glede na pričakovano maksimalno vrednost gostote magnetnega pretoka v njej. Iz
 karakteristike smo s preštevanjem kvadratkov ocenili, da znaša (integral) ∮𝐻d𝐵 = 45 J/m3.
 Izračunajte moč histereznih izgub v W/kg, če vemo, da bo jedro transformatorja obratovalo
 pri 60 Hz in je gostota pločevine 𝜌 = 7800 kg/m3.
 NI
3. Elektromagnet sestavljata jedro in kotva iz materiala
 permeabilnosti 9800 µ0, skupne dolžine magnetne poti 50 cm in
 preseka 10 cm2. Določite tok v navitju s 100 ovoji, da bo sila
 med jedrom in kotvo 30 N.
4. Izračunajte delo, ki ga opravi magnetna sila pri
 premiku kvadratne zanke s tokom 𝐼2 = 4 A iz
 začetne (1) v končno lego (2), če ima premi
 vodnik tok 𝐼1 = 5 A in je oddaljenost 𝑎 = 2 m.
 L
5. Pri določeni krožni frekvenci je fazni kot dvopolnega vezja enak nič;
 𝐶 = 10 μF, 𝐿 = 5 mH, 𝑅 = 1 Ω. Kolikšna je takrat impedanca vezja?
 C
 R
Ocene bodo objavljene v študijskem informacijskem sistemu STUDIS FE: https://studisfe.uni-lj.si/.
Rešitve nalog bodo objavljene v spletni učilnici FE: https://e.fe.uni-lj.si/.
## p2
OSNOVE ELEKTROTEHNIKE II (UN)
izpit. 17. 6. 2024, rešitve
1. Vodnik z luknjo upoštevamo kot sestavek dveh tokovnih premic z
 nasprotnimi tokovi. Toka 𝐼1 in 𝐼2 izračunamo preko tokovne gostote
 vodnika 𝐽 in površin vodnika z luknjo 𝐴, polnega vodnika 𝐴1 in luknje
 𝐴2.
 𝐼 4𝐼
 𝐽= 𝐼 2
 𝐴 = π(𝑟02 −𝑟02/4) = 3π𝑟0
 𝐼1 = 𝐽𝐴1 = 4 𝐼2 = 𝐽𝐴2 = 1
 3 𝐼, 3 𝐼
 Pretok skozi zanko zapišemo kot vsoto (razliko) pretokov obeh premic.
 4 1
 2𝑎 + 𝑟0 2𝑎 + 𝑟0
 3 𝜇0𝐼𝐼 3 𝜇0𝐼𝐼 2 2
 𝜙 = ln 2𝑎 ln = 𝜇0𝐼𝐼 ቍ = 850 nWb .
 2π 𝑎 − 2π 6π ቌ4 ln 2 − ln
 𝑎 + 𝑟0 𝑎+ 𝑟0
 2 2
2. Moč histereznih izgub je 𝑃his. = 𝑓 ∙∮ 𝐻d𝐵 ∙𝑣𝑣𝑣𝑣𝑣𝑣𝑣jedra.
 Če to moč delimo z maso jedra, 𝑚 = 𝜌 ∙𝑣𝑣𝑣𝑣𝑣𝑣𝑣jedra,
 dobimo iskane izgube, izražene v W/kg:
 𝑃his.
 = 0,35 W/kg.
 𝑚 = 𝑓 ∙∮𝜌𝐻d𝐵
3. Magnetna sila med kotvo in jedrom je Fm = 2(B2 / 2µ0)S.
 l µF
 Gostoto B določa enačba: B = µ0µrNI / l, zato je:
 I= ≅
 µ µN 0Sm
 0 r 78,8 mA.
4. Izračunamo magnetni pretok v začetni in končni legi zanke, ter nato delo magnetne sile:
 ln 2𝑎 ln 5𝑎
 𝜙1 = −𝜇0𝐼1 2𝑎
 2π 𝑎 = −2,77 μWb, 𝜙2 = −𝜇02𝐼π1 𝑎 3𝑎 = −1,02 μWb
 𝐴m = 𝐼2(𝜙2 − 𝜙1) = 7 μJ.
5. Izrazimo admitanco dvopolnega vezja:
 1
 𝑌(𝜔) = j𝜔𝜔 + = j𝜔(𝐶((𝜔𝜔)2 + 𝑅2) − 𝐿) + 𝑅.
 j𝜔𝜔 + 𝑅 = −𝜔2𝐿j𝐿𝜔+𝜔 +j𝜔𝑅𝜔𝜔 + 1 (𝜔𝜔)2 + 𝑅2
 Pri krožni frekvenci 𝜔′, ko je Im[𝑌(𝜔′)] = 𝐶((𝜔′𝐿)2 + 𝑅2) − 𝐿= 0, je fazni kot vezja enak
 nič. Takrat sta admitanca in impedanca sledeči:
 𝑅 𝑅
 𝑌 = = 𝑅𝑅
 (𝜔′𝐿)2 + 𝑅2 = 𝐿⁄𝐶 𝐿 in 𝑍 = 𝑅𝐿𝑅 = 500 Ω.
 Informativno: iz enačbe 𝐶((𝜔′𝐿)2 + 𝑅2) − 𝐿 = 0 sledi tudi ta krožna frekvenca:
 𝜔′ = ඥ1 ⁄𝐿𝐿 − 𝑅2 ⁄𝐿2 = 4467,66 rad/s.
