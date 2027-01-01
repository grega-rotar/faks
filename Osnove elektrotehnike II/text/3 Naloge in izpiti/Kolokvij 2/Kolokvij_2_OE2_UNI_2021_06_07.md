## p1
OSNOVE ELEKTROTEHNIKE II (UNI)
 2. kolokvij, 7. 6. 2021
1. Izračunajte efektivno vrednost toka 𝑖, če se magnetni
 pretok Φ v feromagnetnem stebru spreminja z danim
 časovnim diagramom. Samoindukcijo zanemarimo.
 𝑅 = 200 Ω
2. Z elektromagnetom, navitim na feromagnetno jedro
 kvadratnega preseka 𝐴 = 25 cm2, želimo dvigniti
 5,26 kg feromagnetno kotvo. Zaradi preprečitve
 poškodbe površin je med objektoma položen karton.
 Določite maksimalno debelino kartona 𝛿, da bomo
 še vedno lahko dvignili kotvo. Kotva in jedro imata
 enako permeabilnost.
 𝑁 = 150, 𝑖 = 2 sin(𝜔𝑡) A, 𝑙1 = 0,6 m,
 𝑙2 = 0,2 m, 𝜇r = 4000, 𝑔 = 9,81 m/s2
 3. Določite breme 𝑍B, da se bo na njem trošila največja
 moč.
 𝜔 = 10 kHz, C = 5 μF, L = 1 mH, R1 = R2 = 10 Ω
 4. Ob času t0 odklopimo stikalo. Določi tok 𝑖2 skozi
 upor 𝑅2 ob 𝑡1 = 4 ms po odklopu stikala.
 𝑈𝑔 = 12 V, R1 = 2 Ω, 𝑅2 = 4 Ω, C = 2 mF
5. Na simetrični trifazni sistem 400/230 V brez
 ničelnega vodnika priklopimo asimetrično breme.
 Določite efektivno vrednost toka v faznem vodniku
 C.
Rezultati bodo objavljeni v sistemu Studis
## p2
OSNOVE ELEKTROTEHNIKE II (UNI)
2. kolokvij, 7. 6. 2021, rešitve
1.
 𝑑Φ
Izračunamo inducirano napetost zaradi spreminjajočega se Φ(𝑡): 𝑢ind(𝑡) = −Ψ′ = −(−Φ′) =
 𝑑𝑡
 𝑑Φ
 𝑢ind 𝑑𝑡
Nato izračunamo tok 𝑖(𝑡) = =
 𝑅 𝑅
 𝑡+𝑇
𝑖ef = √1 𝑖2(𝑡)𝑑𝑡
 𝑇∫𝑡
 1 𝑡+𝑇 1 40 70 50
2 = 𝑖2(𝑡)𝑑𝑡 = (−5 A)2 𝑑𝑡 + ∫ (5 A)2 𝑑𝑡] =
𝑖ef 𝑇∫𝑡 20 50 3 A2 ≐ 4,08 A
 60 μs [∫ 3 A2 → 𝑖𝑒𝑓 = √50
2.
Magnetna sila mora biti vsaj enaka sili gravitacije. 𝐹g = 𝐹m
𝐹g = 𝑚𝑔 = 50 N
Iz magnetne sile izrazimo gostoto magnetnega pretoka, s katerim moramo magnetiti jedro s kotvo in
kartonom.
 𝐵2𝐴
𝐹m = 2𝑓𝐴 = →𝐵 = √𝐹mμ0
 μ0 𝐴
Z uporabo Amperovega zakona lahko izrazimo debelino kartona:
 𝐵
 𝑁𝐼ef− [𝑙1+𝑙2]
 𝜇rμ0
 = 0,74 mm
∮𝐻 𝑑𝑙 = 𝑁𝐼ef = 𝐻(𝑙1 + 𝑙2) + 2𝐻δ𝛿 → 𝛿 =
 2 𝐵
 μ0
3.
 ∗
Največja moč na 𝑍B se bo trošila ko bo veljalo 𝑍B = 𝑍Th
Določimo Theveninovo nadomestno vezje: 𝑍Th = 𝑍R2 ∥ 𝑍C + 𝑍R1 ∥ 𝑍L = (13 + j) Ω
 ∗
𝑍B = 𝑍𝑇ℎ = (13 − j) Ω
4.
 𝑈g
Za čas 𝑡 < 𝑡0 velja: 𝑖 = = 2 A
 𝑅1+𝑅2
Napetost na kondenzatorju je 𝑢C = 𝑖𝑅2 = 8 V
Za čas 𝑡 > 𝑡0 velja:
𝑖(𝑡) = 𝑖C(𝑡) + 𝑖2(𝑡)
 𝑢C
Dobimo homogeno dif. enačbo: 0 = 𝑖𝐶𝑢C′ +
 𝑅2
 − 1 𝑡
 𝐶𝑅2
Rešitev iščemo z nastavkom 𝑢C = 𝐴e𝜆𝑡 in dobimo rešitev enačbe 𝑢C(𝑡) = 𝐴e
Upoštevamo začetni pogoj 𝑢C(0+) = 𝑢C(0−) = 𝑖𝑅2 = 8 V in dobimo:
 − 1 𝑡
 𝐶𝑅2
𝑢C(𝑡) = 8 e V
 8 − 1 − 1
Za tok i2 velja: 𝑖2(𝑡) = −𝑖C(𝑡) = −𝐶𝑢C′ (𝑡) = e 𝐶𝑅2 A = 2 e 𝐶𝑅2 A
 𝑅2
Rezultati bodo objavljeni v sistemu Studis
## p3
𝑖2(𝑡1 = 4 ms) = 2 e−12 = 1,21 A
5.
 jπ j7π j11π
Kompleksorji napetosti so 𝑈A = 230 ⋅ e2 V, 𝑈B = 230 ⋅ e 6 V, 𝑈C = 230 ⋅ e 6 V
Vsota kompleksorjev tokov 𝐼A + 𝐼B + 𝐼C = 0
𝐼C = −𝑈A − 𝑈C − 𝑈B − 𝑈C = (17,26 − j6,9) A
 50 Ω 30 Ω
𝐼C = |𝐼C| = 18,6 A
Rezultati bodo objavljeni v sistemu Studis
