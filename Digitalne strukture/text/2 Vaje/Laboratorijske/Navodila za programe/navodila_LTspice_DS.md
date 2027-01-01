## p1
Navodila za namestitev programa LTspice
 Bor Kos
 29. 10. 2020
1 Uvod
LTspice je programski paket za simulacijo elektriˇcnih vezij (primarno ana-
lognih), ki ga brezplaˇcno ponuja proizvajalec integriranih vezij Analog
Devices. Zaradi brezplaˇcne uporabe in relativne preprostosti ima tudi
ˇzivahno skupnost uporabnikov, ki razvijajo modele za nova vezja, doda-
jajo knjiˇznice, pomagajo zaˇcetnikom in pripravljajo vsebine na druˇzabnem
omreˇzju youtube.
Ta navodila predpostavljajo, da uporabljate operacijski sistem Windows.
Kdor uporablja raˇcunalnike Mac bo prenesel ustrezno razliˇcico za svoj ope-
racijski sistem, uporabniki Linux pa se boste verjetno morali uporabiti
emulator za OS Windows.
2 Namestitev osnovnega programa
LTspice si lahko prenesete s spletne strani proizvajalca Analog Devices.
Po prenosu namestitvene datoteke za vaˇs operacijski sistem (LTspiceXVII.exe)
zaˇzenite namestitveni program in sledite navodilom na zaslonu. Ko je na-
mestitev zakljuˇcena lahko programski paket zaˇzenete z bliˇznjico LTspice
XVII v meniju Start.
3 Namestitev knjiˇznice 74HC
S spletne uˇcilnice e.FE si prenesite arhiv knjiznice.zip, v katerem so naloˇzene
dodatne knjiˇznice za simulacijo integriranih vezij druˇzine 74HC. Arhivska
datoteka vsebuje 6 datotek: 74HC.lib, 74HC.zip, dview.lib, dview5.asy,
dview10.asy in test_za_74HC.asc.
Datoteki 74HC.lib in dview.lib skopirajte v mapo sub, ki se nahaja
v podatkovni mapi, ki jo LTspice privzeto ustvari v vaˇsi mapi Documents
oz Dokumenti, odvisno od jezika vaˇse namestitve operacijskega sistema
Windows:
 1
## p2
Digitalne strukture 2020/21
C:\Users\<uporabniˇsko ime>\Documents\LTspiceXVII\lib\sub
 Slika 1: Pravilna lokacija za datoteki 74HC.lib in dview.lib
Datoteka 74HC.zip vsebuje logiˇcne simbole za integrirana vezja. Vsebino
arhivske datoteke razˇsirite v mapo sym\74HC znotraj LTspiceve podat-
kovne mape:
C:\Users\<uporabniˇsko ime>\Documents\LTspiceXVII\lib\sym
Pri tem pazite, da ostanejo vse datoteke s konˇcnico .asy znotraj mape
74HC, da bo uporabniˇski vmesnik programa ostal pregleden.
Preostali dve datoteki (dview5.asy in dview10.asy) skopirajte ne-
posredno v mapo:
C:\Users\<uporabniˇsko ime>\Documents\LTspiceXVII\lib\sym
4 Preizkus delovanja
Datoteka test_za_74HC.asc vsebuje preprosto vezje za simulacijo dvo-
vhodnih NAND vrat. Cˇe ste vse knjiˇznice namestili na pravilno lokacijo
lahko po ponovnem zagonu programa LTspice odprete simulacijsko vezje z
uporabo osnovnega menija (File\Open). Po pritisku na gumb Run se mora
simulacija zagnati brez opozoril ali napak in omogoˇciti prikaz ˇcasovnega
poteka simuliranih napetosti na vhodih in izhodih.
## p3
Digitalne strukture 2020/21
Slika 2: Pravilna lokacija za datoteki dview5.asy, dwiew10.asy in mapo s
simboli 74HC
 Slika 3: Zagon testne simulacije v programu LTspice XVII
