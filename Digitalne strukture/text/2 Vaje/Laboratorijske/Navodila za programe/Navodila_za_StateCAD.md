## p1
Navodila za uporabo programa Xilinx Vivado in StateCAD
Zaženite program Vivado 2018.2 s klikom na ikono na namizju. S klikom na
Open Project odprite obstoječi projekt, ki se nahaja na C:\Vaje. V oknu Sources
dvakrat kliknite na VHDL datoteko. Prikaže se vnaprej pripravljena VHDL koda in
manjkajoče komponente. Ena od manjkajočih komponent je VHDL koda iz prejšnje
naloge. Drugo komponento pa generirajte s programom StateCAD.
Zaženite program StateCAD, s klikom na ikono na namizju. V tem programu
boste risali diagrame prehajanja stanj. Program shranite na C:\Vaje pod enakim
imenom kot je ime manjkajoče VHDL komponente. Z orodji Add state/Stanja in Add
transition/Prehodi narišite diagram stanj. Z orodjem Add reset boste morali tudi
označiti v katero stanje bo skočilo vezje ob resetu. Izberite asinhron reset.
## p2
Z dvojnim klikom na stanje nastavite njegove parametre: ime (S0, S1, ...) in izhode v
tem stanju (Moorov tip avtomata), s klikom na puščico za prehode pa nastavite
pogoje za prehode. Imena vhodov (L, D...) in izhodov (leva, desna...) morajo biti
enaka imenom v VHDL kodi.
V meniju Options/Configuration morate izbrati pravilen Language Vendor in sicer
Xilinx XST. Iz diagrama stanj je potrebno le še generirati VHDL kodo, kar storite s
klikom na Generate HDL. V programu Vivado 2018.2 dodajte manjkajoče
komponente z desnim klikom v Sources in Add Sources. Nato izberite Add or
create design sources in Add Files, ter dodajte manjkajoče VHDL datoteke.
