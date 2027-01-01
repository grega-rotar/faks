## p1
Fakulteta za elektrotehniko
 Laboratorij za telekomunikacije
Ime in priimek: Datum:
Spajkanje Arduino vtičnika z A in D senzorji
Namen:
Namen vaje je spoznati pravilno tehniko ročnega spajkanja prototipnih tiskanih vezij, izdelavo preprostega
Arduino ščita, razvijanje ročnih spretnosti in oživljanje izdelanega prototipnega vezja.
1. Spajkanje
Kaj je to mehko spajkanje?
Za vsak resen sodoben elektronski prototip je potrebno poznavanje veščin ročnega spajkanja. Glavni razlog
tiči v številu elektronskih gradnikov in priključkov, ki jih ti gradniki imajo. Pri enostavnih napravah bi nekako
še lahko shajali brez spajkanja, pri sodobnih kompliciranih napravah pa to ni več mogoče. Poleg tega je
večina sodobnih elektronskih gradnikov prilagojena prav takšnemu načinu vgradnje. Vsi bi se morali naučiti
kakovostnega spajkanja, saj si tu napak preprosto ne moremo privoščiti. Že preprosta razvojna ploščica, ki
jo boste sestavljali na vaji, vsebuje okoli 100 spajkalnih spojev. En sam hladen spoj na nepravilnem mestu
bo povzročil zelo neprijetno občasno napako, ki pa se žal ne bo pojavila takoj, pač pa čez čas in še to ne
vedno. Tako bo iskanje napake zelo zamudno delo!
Za kakovostno spajkanje potrebujemo res skromna sredstva ter osnovno poznavanje pravilne tehnike. Z
nekakovostnim spajkalnikom bomo najverjetneje uničili kup elektronskih sestavnih delov, ki jih ne bo mogel
oživeti niti najbolj izkušen strokovnjak, zato ob nakupu opreme raje izberimo kakovostno orodje, v našem
primeru spajkalnik, ki mu lahko nastavljamo temperaturo. Stran od igrač, ki jih za spajkanje ponujajo
diskontni trgovci!
S spajkalnikom spajamo skupaj kovinske dele s primerno zlitino, ki ima dosti nižje tališče od spojenih delov.
Zlitino za spajanje imenujemo spajka, ki med spajanjem v tekočem stanju omoči spojene kovinske dele.
Spajkanje se razlikuje od varjenja po tem, da pri varjenju (angl. welding) spajamo dele z enako ali podobno
zlitino, iz katere so izdelani spojeni deli. Razlikujemo trdo in mehko spajkanje. Pri trdem spajkanju (angl.
brazing) uporabljamo spajko s tališčem nad 450°C, običajno na osnovi srebra (Ag). Pri mehkem spajkanju
(angl. soldering) uporabljamo spajko s tališčem pod 450°C, največkrat na osnovi kositra (Sn). Pri ročnem
delu v glavnem uporabljamo mehko spajkanje, predvsem zaradi nižje temperature.
V elektroniki pri prototipni izdelavi uporabljamo spajko, ki ima med 60-63% kositra (Sn), 35-38% svinca (Pb)
in lahko še okoli 2% bakra (Cu). Takšna evtektična zlitina ima točno določeno tališče, ko spajka preide iz
trdnega v tekoče stanje. Tališče take zlitine kositra in svinca je pri komaj 183°C. Pri spajkanju seveda ne
zadošča, da z vročo konico spajkalnika stalimo spajko. Staljena spajka se pri temperaturi taljenja še ne veže
na druge kovine. Temperatura konice spajkalnika mora biti dovolj visoka, da staljena spajka omoči kovinske
dele, ki jih želimo spajkati. Običajna temperatura konice spajkalnika zato znaša med 350°C in 400°C. Pozor!
Previsoka temperatura spajkalne konice hitro uničuje njeno površino, zato spajkalnika nikar ne nastavljajmo
višje od 400°C, če to ni nujno potrebno.
 Fluks
 Slika 1: Spajkalna žica in njen prerez
 n_1_Spajkanje_v2_1.docx
## p2
Fakulteta za elektrotehniko
 Laboratorij za telekomunikacije
Za uspešno spajkanje moramo s površine spojnih mest odstraniti oksid, ki preprečuje, da bi spajka omočila
kovino. Umazanijo lahko do določene mere odstranimo mehansko, najlažje pa to storimo s kemičnimi
sredstvi, ki jih imenujemo fluks. Fluks je lahko vgrajen v samo spajko v obliki žice, ki ima eno ali več sredic
iz kolofonije in plašč iz želene zlitine. Lahko ga dodamo tudi od zunaj. Večina fluksov je kemično nevtralnih
pri sobni temperaturi in se aktivirajo šele takrat, ko jih segrejemo s spajkalnikom. Poleg tega s segrevanjem
počasi izparevajo do te mere, da kemično niso več učinkoviti.
Kako pravilno spajkamo?
Opisana teorija spajkanja sicer lepo stoji na papirju, vendar se moramo veščin spajkanja naučiti s praktičnimi
poskusi. Vseeno se poskusimo držati osnovnih pravil spajkanja po naslednjem postopku.
 Slika 2: Tehnika pravilnega spajkanja
S spajkalnikom z dletasto konico najprej previdno segrevamo tako povezavo na tiskanini kot nogico elementa.
Nato dodamo cin na segreto območje, pri tem pa cina ne topimo na konici spajkalnika, saj bo tam tudi ostal.
Ko dosežemo zadovoljivo količino cina, umaknemo žico, s spajkalnikom pa mesto segrevamo še naprej, da
spajka lepo oblije želeno povezavo. Spoj je uspešen, če je videti kot vulkan, površina pa je gladka in svetleča.
Prevelika količina cina bo naredila bunko, ki sama po sebi še ni problem, vendar lahko zakrije hladen spoj,
povzroči stik s sosednjo povezavo ter oteži morebitno kasnejše popravljanje vezja. Premalo cina ne zagotavlja
ustreznega spoja in lahko povzroči mehansko odpoved.
Če je temperatura spajkalne konice prenizka oziroma če spajkanje prehitro zaključimo, dobimo hladen spoj.
Pri hladnem spoju spajka kovinske dele samo oblije, vendar jih ne omoči in z njimi ne tvori površinske zlitine.
Takrat se fluks zgolj stali, kemično pa se še ne aktivira, tako da na površini kovin ostane plast oksidov in
druge umazanije. Hladen spoj je povsem neuporaben in predstavlja največjo nevarnost pri spajkanju, saj je
lahko tako zakrit, da ga nevešče oko sploh ne opazi. Mehanska trdnost takšnega spoja je nična, zagotovljen
ni niti električni stik. Popravimo ga z dodatnim segrevanjem ter dodajanjem fluksa.
V nasprotnem primeru, ko pretiravamo s količino dovedene toplote oziroma po odmiku cina s spajkalnikom
grejemo predolgo, dobimo pregret spoj. Pri pregretem spoju se spajka razlije in omoči preveliko površino
kovinskih delov, površina spajke oksidira in postane sivkaste barve ter hrapava. V takšnem spoju se zelo hitro
širijo razpoke, mehanska trdnost pa je zelo slaba, zato bo spoj kmalu odpovedal. Popravimo ga z dodajanjem
fluksa in cina.
Nazadnje, pri spajkanju SMD gradnikov smo omejeni s številom rok, saj moramo poleg spajkalnika in cina v
rokah držati še pinceto z elementom. Zato postopamo na drugačen način. Na eno izmed očesc, kamor bomo
namestili SMD element, najprej dodamo majhno količino cina. Nato s pinceto in segrevanjem pocinjenega
mesta namestimo SMD gradnik. S tem bomo ustvarili pregret spoj. Sledi pravilno spajkanje druge strani
komponente oziroma preostalih nogic. Nazadnje se vrnemo k prvemu spoju, ki mu dodamo še malo cina in
fluksa, da dobimo pravilen spoj.
 n_1_Spajkanje_v2_1.docx
## p3
Fakulteta za elektrotehniko
 Laboratorij za telekomunikacije
Naloga 1: Pripravimo spajkalno mesto
 Spajkalnik je nastavljen na 370°C in prižgan. ✓
 Gobica za brisanje konice je vlažna.
 Na mizi imamo pinceto in zvitek cina.
 Ali moramo paziti na polariteto SMD uporov? DA / NE
 Ali moramo paziti na polariteto SMD keramičnih kondenzatorjev 100 nF? DA / NE
 Ali moramo paziti na polariteto LED diod? DA / NE
 Kaj pomeni oznaka SMD? ______________________________________________________
Naloga 2: Prispajkamo SMD komponente
Elemente prispajkamo po vrstnem redu, kot si sledijo v spodnjih tabelah. Pomagajmo si s shemo in Sliko 4.
Pri spajkanju LED diod pazimo, da jih ne segrevamo preveč, saj bi lahko stopili plastično lečo diode. Zato jih
bomo namestili šele za upori in kondenzatorjem, ko bomo že osvojili nekaj veščin ročnega dela.
 1 Upori R1 - R12 ✓
 2 Kondenzator C1
 3 NTC upor RT1
 4 SMD LED D3 - D10 Polariteta!
 5 Tranzistor Q1 Orientacija!
 6 Čip IC1 Orientacija!
Naloga 3: Prispajkamo komponente z žičnimi priključki
 7 THT LED D1 – D2 Polariteta!
 Arduino
 8 Zatične letve /
 šablona!
Naloga 4: Preverimo delovanje tiskanine
Po končanem spajkanju preverimo, ali ploščica deluje pravilno. Priključimo jo na testno Arduino napravo, na
kateri je nameščena programska koda, ki preveri delovanje vseh komponent. Če se pojavi napaka, najprej
preverimo pravilno orientacijo LED diod, tranzistorja in čipa, nato se lotimo iskanja hladnih spojev. Pri tem si
pomagamo z multimetrom in mikroskopom.
 n_1_Spajkanje_v2_1.docx
## p4
Fakulteta za elektrotehniko
 Laboratorij za telekomunikacije
 Slika 3: Shema vezja
 Slika 4: Razporeditev elementov na tiskanini
 n_1_Spajkanje_v2_1.docx
