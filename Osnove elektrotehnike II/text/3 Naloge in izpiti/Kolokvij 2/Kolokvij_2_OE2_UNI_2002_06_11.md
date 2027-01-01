## p1
Osnove elektrotehnike 2
 2. kolokvij (11.06.2002)
1. S koliko obrati na minuto se mora vrteti trikotno
 oblikovana žica v homogenem magnetnem polju gostote
 B = 0,6 T, ki je pravokotno na os vrtenja, da bo žarnica z
 upornostjo Rž = 10 Ω, in nazivno močjo Pž = 20 W pravilno
 napajana? Samoindukcijo zanemarimo!
2. Aproksimacija krivulje magnetenja feromagnetnega jedra je
 podana grafično, B0 = 0,5 T, H0 = 50 A/m. Kolikšna energija
 je potrebna za namagnetenje jedra volumna V = 150 dm3
 do nasičenja (do gostote B0)?
3. Vezje na sliki je napajno s harmoničnim napetostnim
 virom ug=60cos(ωt+ϕ0)V. Določite impedanco ZB
 bremena tako, da bo na njem največja delovna moč!
 Kolikšna je ta moč?
4. Določite trikotnik moči S = P + jQ harmonično
 vzbujanega dvopolnega vezja, če je moč na uporu
 R2 enaka 4W. (R1 = 1 Ω, R2 = 2 Ω, XC = 5 Ω)
5. Na pozitiven simetričen trifazni sistem napetosti
 3x230/400 V je priključeno nesimetrično breme.
 Določite odčitek idealnega A–metra v fazi A!
 ZB =40e-j40° Ω, ZC =40ej70° Ω!
 Rešitve bojo objavljene na internetnem naslovu http://torina.fe.uni-lj.si/~oe/
## p2
Osnove elektrotehnike 2
 2. kolokvij (11.06.2002) - rešitve
1.
Uind = 2Pž Rž = 20V
 φ
uind = − d ; φ(t) = BAtrik cos(ωt +ϕ0)
 dt
uind = BAtrikωsin(ωt +ϕ0)
 Uind -1
Uind = BAtrikω ⇒ ω= = 3333s
 BAtrik
 60ω 3
ω=2πf ; n=60f ⇒ n= 31,8 ⋅10 ob/min
 2π
2.
 B0 V ⋅s
B=kH; k = =
 H0 0,01 A ⋅m
 B0 B0 2
 B B0
w= HdB= dB=
 ∫ ∫
 k 2k
 0 0
 2 2
 B0 0,5
W = w dV = V = 0,15J=1,875J
 ∫
 V 2k 2 ⋅0.01
3.
ZTh = (10+ j10) ( −j5)+ j20Ω=[(2− j6)+ j20]Ω=(2+ j14)Ω
  
 ∗
ZB =ZTh =(2−j14)Ω
 60
U =U = I⋅( −j5)Ω= ( −j5)V= ( −12− j24)V
 Th C
 10+ j5
 2 2
 UTh
Pmax = = 26,83 W =45W
 8RTh 8 ⋅2
4.
 2P
I2 = =2A ;U =R2 I2 =4V
 R2
 U 4 2+j10 28+j10
I1 = = A= A; I=I1+I2 = A
 Z1 1−j5 13 13
 1 ∗ 1 28−j10
S = U I = 4 = (4,31− j1,54)VA
  
 2 2  13 
P= 4,31W
Q=-1,54VAr
## p3
5. Ker ima idealni ampermeter notranjo upornost 0 Ω je na sponkah bremen ZB in ZC medfazna
n napetost UBA ter UCA.
 D D D
 j0 -j120 j120
UA =230e V; UB =230e V; UC =230e V;
 D D
 -j120 −j150
UZ =UB−UA =230(e −1)V≅( −345−j199)V≅400e V
 B
 D D
 j120 j150
UZ =UC−UA =230(e −1)V≅( −345+ j199)V≅400e V
 C
 D
 −j150
 U D
 ZB 400e −j110
IB = = D A =10e A
 −j40
 ZB 40e
 D
 j150
 U D
 ZC 400e j80
IC = = D A =10e A
 j70
 ZC 40e
 D
 −j15
IA = −(IB +IC)=(1,68− j0,45)A=1,74e A
IA = IA =1,74A
