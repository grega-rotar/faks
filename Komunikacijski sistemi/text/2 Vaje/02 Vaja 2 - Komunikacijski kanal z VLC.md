## p1
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Ime in priimek: Datum:
Komunikacijski kanal z VLC
Namen:
Namen vaje je spoznavanje osnovnih principov ter zakonitosti analogne komunikacije, osvajanje pojmov
simbol, bit, znak in sporočilo, izvedba brezžične komunikacije s pomočjo svetlobe ter branje analognih
senzorjev.
1. Brezžična optična komunikacija
Kaj je to VLC?
VLC ali komunikacija z vidno svetlobo (angl. Visible Light Communication) je razvijajoča se tehnologija, ki
omogoča hiter prenos podatkov predvsem v zaprtih prostorih. Zaradi uporabe široko dostopnih komponent
(svetlečih diod) je cenovno zelo ugodna in preprosta za uporabo.
Pri vaji za oddajanje signala uporabljamo visokosvetilno rdečo LED. Za sprejem uporabljamo enako LED, le
da njen signal s pomočjo tranzistorja močno ojačamo. Brezžično komuniciramo s sosedom, torej en Arduino
z našim ščitom je oddajnik, drugi pa sprejemnik in obratno.
Naloga A: Vzpostavite razvojno okolje Arduino
Povežite Arduino z osebnim računalnikom, zaženite Arduino razvojno okolje. V Upravitelju naprav (angl.
Device manager) preverite in zapišite številko vrat za vašo Arduino ploščo (COM).
Številka dodeljenih COM vrat (vidno tudi iz upravitelja naprav, angl. Device manager): _____________
S pomočjo spodnje sheme določite, na katere priključke (angl. pin) razvojne ploščice Arduino sta priklopljeni
oddajna LED dioda in vezje sprejemne LED.
 Oddajna LED: Digital pin __________ Sprejemna LED: Analog pin __________
 Slika 1: Shema izdelanega Arduino ščita
 n_2_Komunikacijski_kanal_z_VLC_1v2.docx
## p2
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Naloga B: Preverjanje delovanja z vgrajenim programom
➔ Iz menija File -> Examples -> 01.Basicodprite skico Blink.
Prikazala se vam bo izvorna koda, kjer prižiganje in ugašanje LED krmilita dve časovni zakasnitvi po 1000
ms. LED je že nameščena na plošči Arduino Mega ADK blizu priključnega mesta USB in je interno povezana
na digitalni PIN 13 (LED_BUILTIN). Skico naložite z ikono oz. z izbiro File -> Upload.
Kaj morate storiti, da zakasnitev med utripanjem zmanjšate na 200 ms?______________________________
_______________________________________________________________________________________
Kaj morate storiti, da LED dioda hitro utripne, nato dolgo ugasne? _________________________________
_______________________________________________________________________________________
Naloga C: Razumevanje zgradbe programa
Programska koda v Arduino okolju je navadno razvrščena v tri segmente:
 1. Komentarji (// ali /* … */), vključevanje knjižnic (#include < … >), deklaracije globalnih spremenljivk
 (int, const int, long, String…), definicije (#define), …
 2. Funkcija setup()– namenjena določitvi funkcionalnosti posameznih priključnih mest (npr. pinMode(13,
 OUTPUT);), hitrosti serijskega vmesnika COM1 do serijskega monitorja (terminalskega programa) na
 računalniku (npr. Serial.begin(9600);), določitvi vrednosti spremenljivk, … → Funkcija setup se zažene
 natanko enkrat po vsakem resetu plošče, zato vanjo zapisujemo samo kodo, ki opravi začetne nastavitve!
 3. Funkcija loop()– namenjena glavnemu delu programa (kot funkcija mainv jeziku C). Njena posebnost
 je, da se vsebina te funkcije ob prihodu na konec { .. } zopet ponovi od začetka. To pomeni, da se bo
 koda v njej ponavljala v neskončnost -> npr. zapisana funkcija za generiranje tonov (tone(PIN, frequency,
 duration);) se ponavlja do izklopa napajanja, če pred njo ni ustreznega mehanizma za odločanje (if.. ),
 kdaj piskanje preneha.
➔ S pomočjo zgornjega primera Blinkodgovorite na naslednja vprašanja.
Kateri del nastavitev poteka pod funkcijo setup()? ______________________________________________
S katerim ukazom nastavljate digitalni signal LED_BUILTIN na logično enico? ________________________
Koliko voltov znaša napetost na digitalnem izhodu pri logični enici? ________________________________
Naloga D: Uporaba IKT Arduino ščita
➔ Na Arduino previdno nataknite svoj IKT ščit, ki ste ga izdelali na prejšnji vaji.
➔ Spremenite kodo programa Blink tako, da bo namesto vgrajene diode svetila ODDAJNA na IKT ščitu.
Kateri dve vrstici programa morate popraviti? __________________________________________________
➔ Preizkusite še sprejemni del ščita. Iz menija File -> Examples -> 01.Basicodprite skico AnalogReadSerial.
Kje preberete analogne vrednosti osvetlitve prostora, ki jih detektira sprejemna LED? __________________
_______________________________________________________________________________________
 n_2_Komunikacijski_kanal_z_VLC_1v2.docx
## p3
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
➔Kodo spremenite tako, da bo izpis potekal vsakih 100 ms. Na priključnem mestu A0 se nahaja vezje za
detekcijo svetlobe IKT ščita. Skico naložite na ploščo in vključite serijski monitor (Tools -> Serial Monitor
oz. z ikono zgoraj desno).
➔Z lučko telefona posvetite neposredno v sprejemno LED diodo in opazujte dogajanje na Serijskem
monitorju. Nato sprejemno LED diodo pokrijte (spravite v popolno temo) in opazujte spremembo. S pomočjo
meritev v danih razmerah poskušajte določiti obseg vrednosti Arduino A/D pretvornika.
Obseg vrednosti od: ________ do ________. Število stanj: ________. Število bitov kvantizatorja: ______.
Kakšno vrednost A/D izmerite, kadar je senzor usmerjen v zaslon? _________________________________
Kolikšni napetosti v mV ustreza ta vrednost A/D? ________________________________________________
Kakšno vrednost A/D izmerite, ko svetlobni senzor pokrijete s prstom? ______________________________
Kolikšni napetosti v mV ustreza ta vrednost? ___________________________________________________
Naloga E: Vzpostavite optično zvezo
S pomočjo dveh IKT ščitov boste vzpostavili preprosto optično zvezo.
➔Poprosite sosede za isto mizo, da nalogo opravite skupaj.
 1. Ena Arduino plošča naj bo oddajnik, ki prižiga oddajno LED diodo s periodo 1 s. Pomagajte si s
 primerom Blink.
 2. Druge Arduino plošče naj bodo sprejemniki, ki na serijski izhod izpisujejo analogno vrednost sprejema
 v obliki 10-bitnega števila. Pomagajte si s primerom AnalogReadSerial.
Kolikšna je vrednost na sprejemu, kadar sprejemno LED diodo pokrijemo s prstom? ___________________
Kolikšna je vrednost na sprejemu, kadar sprejemno LED diodo usmerimo v luč na stropu? ______________
Kolikšna je vrednost na sprejemu, kadar sprejemno LED diodo usmerimo v zaslon pred vami? ____________
Kolikšna je vrednost na sprejemu, kadar se čim bolj približamo prižgani sosednji rdeči LED? _____________
Dopolnite spodnjo tabelo (uporabite en oddajnik in en sprejemnik):
 Oddaljenost med sprejemnikom #1 in oddajnikom ~10 cm ~20 cm ~30 cm ~40 cm ~50 cm
 Vrednost na sprejemu pri: Oddaja ON
 Vrednost na sprejemu pri: Oddaja OFF
Naloga F: (POČAKAJTE NA NAVODILA) Ponovite meritve z ugasnjenimi lučmi
Zaradi toleranc uporabljenih komponent in osvetlitve v prostoru se lahko vrednosti sprejetega signala
razlikujejo. Ponovite meritve z drugim sprejemnikom in ugasnjenimi lučmi v prostoru. Pred meritvami
počakajte, da so luči v prostoru povsem ugasnjene.
Dopolnite spodnjo tabelo:
 Oddaljenost med sprejemnikom #2 in oddajnikom ~10 cm ~20 cm ~30 cm ~40 cm ~50 cm
 Vrednost na sprejemu pri: Oddaja ON
 Vrednost na sprejemu pri: Oddaja OFF
 n_2_Komunikacijski_kanal_z_VLC_1v2.docx
## p4
Fakulteta za elektrotehniko Laboratorij za telekomunikacije
Naloga G: Pretvorite analogno vrednost v binarno
 1. Vrednost signala na sprejemu je analogna vrednost v obsegu od 0 do 1023. Popravite kodo
 sprejemnika tako, da ta vrača 1, kadar oddajnik sveti v sprejemnik, in 0, kadar oddajnik ne sveti.
Odločitveno mejo v programu določite s stavkom if(….){….};.
Kakšna je vaša izbrana vrednost (meja) za logično enico? ____________
Kolikšna je največja razdalja, ko pri utripanju oddajnika sprejemnik še vedno loči med 0 in 1? ____________
 2. Poskušajte določiti največjo razdaljo med sprejemnikom in oddajnikom ter postavite mejo za
 odločanje tako, da bo komunikacija uspešno potekala tudi pri prisotnem šumu na kanalu.
Dopolnite spodnjo tabelo:
 Motnja/šum Največja razdalja Izbrana odločitvena meja
 Plastična vrečka
 Polprosojen papir
 Motenje komunikacije z lučko,
 vgrajeno v mobilni telefon
Naloga H: Meritev temperature z NTC uporom
Na IKT ščitu se nahaja preprost temperaturni senzor, zgrajen iz upora z negativnim temperaturnim
koeficientom ter iz enakega upora, ki ni temperaturno občutljiv, s tem pa tvorimo preprost uporovni delilnik
napetosti. Shemo temperaturnega senzorja prikazuje Slika 2.
 Slika 2: Shema NTC temperaturnega senzorja
➔ Izmerite temperaturo okolice z upoštevanjem karakteristike NTC upora.
Za izračun temperature v °C sledimo enačbi:
 1
 𝑇𝐶 = − 273.15
 𝐴𝐷𝐶
 𝑅𝑓⋅
 1 1023.0 − 𝐴𝐷𝐶
 + 1 )
 𝑇0 𝛽 ln ( 𝑅0
kjer je ADC = analogRead(A1), 𝑅𝑓 = 4700 Ω, 𝑅0 = 4700 Ω, 𝑇0 = 298.15𝐾, 𝛽 = 3480
Podatke pridobimo iz podatkovnega lista NTC upora.
➔ Kolikšna je temperatura prostora? ____________ °C
➔ Kolikšna je povprečna temperatura prostora na podlagi meritev treh (3) IKT ščitov? __________ °C
 n_2_Komunikacijski_kanal_z_VLC_1v2.docx
