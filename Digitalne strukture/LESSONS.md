# Digitalne strukture: ten lessons from zero

One lesson for each three-hour block in [PLAN.md](PLAN.md#the-ten-blocks). Read the lesson first (25 to 45 minutes), then do the problems under **Next**. Nothing here assumes you remember anything.

1. [L1 · Number systems and Boolean algebra](#l1--number-systems-and-boolean-algebra)
2. [L2 · Gates, truth tables and full forms](#l2--gates-truth-tables-and-full-forms)
3. [L3 · Karnaugh maps and minimal forms](#l3--karnaugh-maps-and-minimal-forms)
4. [L4 · Multiplexer, decoder, adder, comparator](#l4--multiplexer-decoder-adder-comparator)
5. [L5 · Programmable logic and hazards](#l5--programmable-logic-and-hazards)
6. [L6 · Latches and flip-flops](#l6--latches-and-flip-flops)
7. [L7 · Counters, and building a circuit from a state diagram](#l7--counters-and-building-a-circuit-from-a-state-diagram)
8. [L8 · State machines: Moore, Mealy and fewer states](#l8--state-machines-moore-mealy-and-fewer-states)
9. [L9 · VHDL: a circuit written as text](#l9--vhdl-a-circuit-written-as-text)
10. [L10 · Reading a circuit backwards, and choosing the method](#l10--reading-a-circuit-backwards-and-choosing-the-method)

**How to read this page**

- `Zbirka p29` is page 29 of the PDF [Zbirka rešenih nalog 2022](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>). The number printed on the paper is 8 smaller.
- `AV2 p11` is an exercise lesson in [Avditorne 2026-27](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27>), `P7 p12` is page 12 of lecture 7 in [1 Predavanja](<../originals/Digitalne strukture/1 Predavanja>).
- A line above a letter means NOT: $`\overline{A}`$ is "not A". In tables it can be written as A'.
- The times are guesses. If a problem takes twice as long, that is normal the first time.
- The answers were recalculated with a script. The VHDL in L9 was compiled and simulated with GHDL.
- Some problems in the Zbirka are kept for the [mock exams](PLAN.md#mock-exams). If you see them next to another problem, cover them: 1.20, D1.14, 2.6, D2.11, 3.7, D3.5, 4.10, 4.12, 5.3, 5.4.

## L1 · Number systems and Boolean algebra

*Thu 28 Jan, 09:00-12:00*

### In one sentence

A digital circuit only knows 0 and 1, so you need two things first: how to write numbers with only 0 and 1, and how to calculate with "true" and "false".

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| bit | **bit** | one digit that is 0 or 1 |
| byte | **bajt** | 8 bits |
| binary system | **dvojiški (binarni) sistem** | numbers written with 0 and 1 |
| decimal system | **desetiški sistem** | normal numbers, digits 0 to 9 |
| hexadecimal system | **šestnajstiški (heksadecimalni) sistem** | digits 0 to 9, then A to F for 10 to 15 |
| code | **koda** | an agreed way to write something with bits |
| two's complement | **dvojiški komplement** | the way to write negative numbers with bits |
| Boolean variable | **Booleova spremenljivka** | a letter that can only be 0 (false) or 1 (true) |
| NOT | **negacija** (NE) | turns 0 into 1 and 1 into 0 |
| AND | **konjunkcija** (IN) | 1 only if everything is 1 |
| OR | **disjunkcija** (ALI) | 1 if at least one thing is 1 |
| theorem | **teorem** | a rule you may use to rewrite an expression |
| to simplify | **poenostaviti** | to write the same thing shorter |

### The idea

#### 1. Every place in a number has a weight

In 325 the digits mean 3 hundreds, 2 tens and 5 ones. Each place is worth 10 times more than the place to its right. In binary each place is worth **2 times** more. After the point the weights keep halving.

| Weight | 16 | 8 | 4 | 2 | 1 | . | 1/2 | 1/4 | 1/8 |
|---|---|---|---|---|---|---|---|---|---|
| As a power | $`2^4`$ | $`2^3`$ | $`2^2`$ | $`2^1`$ | $`2^0`$ | . | $`2^{-1}`$ | $`2^{-2}`$ | $`2^{-3}`$ |
| As a decimal | 16 | 8 | 4 | 2 | 1 | . | 0.5 | 0.25 | 0.125 |

The small number at the bottom right says which system it is: $`101_2`$ is binary five, $`101_{10}`$ is one hundred and one.

- **Binary to decimal:** add the weights where there is a 1.
- **Decimal to binary, whole part:** take away the biggest weight that fits, then the next one. Write 1 where it fitted, 0 where it didn't.
- **Decimal to binary, part after the point:** multiply by 2 again and again. The whole part that appears (0 or 1) is the next digit.
- **Binary to hex:** cut into groups of 4 bits, starting **at the point**. Each group is one hex digit. 0 to 7 are the same in hex and decimal: 0000, 0001, 0010, 0011, 0100, 0101, 0110, 0111.

| Hex | 8 | 9 | A | B | C | D | E | F |
|---|---|---|---|---|---|---|---|---|
| Decimal | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| Binary | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

#### 2. Two codes you will meet again

- **BCD** (**naravna BCD koda**): each decimal digit gets its own 4 bits. 28 is 0010 1000. That is not the binary number 28, which is 11100.
- **Gray** (**Grayeva koda**): neighbouring numbers differ in **exactly one bit**. For 2 bits the order is 00, 01, 11, 10. Learn this order now, every K-map tomorrow uses it.

| Number | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Binary | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
| Gray | 000 | 001 | 011 | 010 | 110 | 111 | 101 | 100 |

**Negative numbers** (lecture 4, p35-36): write the positive number, flip all bits, add 1. For -6 with 4 bits: 0110, flipped 1001, plus 1 gives 1010 (this is normal counting: 1+1 is binary 10, so write 0 and carry 1 to the left). The first bit is 1, so the number is negative.

#### 3. Calculating with true and false

There are only three operations. Think of switches and a lamp.

| A | B | A·B (AND) | A+B (OR) |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

NOT is written as a bar: $`\overline{A}`$. If $`A=0`$ then $`\overline{A}=1`$.

The plus is **not** normal addition. $`1+1=1`$, because "true or true" is true.

Order: first the bar over a single letter, then AND, then OR. Brackets go first. A long bar works like brackets: $`\overline{A+B}`$ means "calculate $`A+B`$, then flip".

#### 4. The rules

Same numbers as in Zbirka p10. Left and right are a pair: swap + with · and 0 with 1, and one becomes the other (**dualnost**).

| No. | OR version | AND version | In words |
|---|---|---|---|
| T1 | $`X+0=X`$ | $`X\cdot 1=X`$ | changes nothing |
| T2 | $`X+1=1`$ | $`X\cdot 0=0`$ | the constant wins |
| T3 | $`X+X=X`$ | $`X\cdot X=X`$ | twice is the same as once |
| T4 | $`X+\overline{X}=1`$ | $`X\cdot\overline{X}=0`$ | one of them is always true, never both |
| T5 | $`\overline{\overline{X}}=X`$ | | two bars cancel |
| T6 | $`X+Y=Y+X`$ | $`XY=YX`$ | order doesn't matter |
| T7 | $`(X+Y)+Z=X+(Y+Z)`$ | $`(XY)Z=X(YZ)`$ | grouping doesn't matter |
| T8 | $`X(Y+Z)=XY+XZ`$ | $`X+YZ=(X+Y)(X+Z)`$ | multiply out, in both directions |
| T9 | $`X+XY=X`$ | $`X(X+Y)=X`$ | the longer term is swallowed |
| T10 | $`XY+X\overline{Y}=X`$ | $`(X+Y)(X+\overline{Y})=X`$ | the letter that differs disappears |
| T11 | $`XY+\overline{X}Z+YZ=XY+\overline{X}Z`$ | $`(X+Y)(\overline{X}+Z)(Y+Z)=(X+Y)(\overline{X}+Z)`$ | the third term is not needed |
| T12 | $`\overline{XY}=\overline{X}+\overline{Y}`$ | $`\overline{X+Y}=\overline{X}\cdot\overline{Y}`$ | **De Morgan** |

The rules in the AND column get a small dash in their name: T1', T2' and so on. T8' looks wrong because normal numbers don't do it. In Boolean algebra it is true, and it gives a very useful shortcut: $`X+\overline{X}Y=(X+\overline{X})(X+Y)=1\cdot(X+Y)=X+Y`$.

**De Morgan in one line:** break the bar, and change the sign under the break. AND becomes OR, OR becomes AND.

**Careful with names:** lecture 2 p15 numbers its theorems differently (there De Morgan is T12 and T13). In an answer, write the rule itself, not only its number.

### Do it with me

#### Easy A: $`100.11_2`$ to decimal (AV0, task 1, p15)

1. Write the weights above the digits: 4, 2, 1, then 1/2, 1/4.
2. Add the weights that have a 1 under them: $`4+\frac12+\frac14`$.
3. $`4+0.5+0.25=4.75`$.

```math
100.11_2=4.75_{10}
```

#### Easy B: simplify $`f=AB+A\overline{B}+AC`$

| Step | Why |
|---|---|
| $`f=A\,(B+\overline{B}+C)`$ | $`A`$ is in every term, take it out (T8) |
| $`f=A\,(1+C)`$ | $`B+\overline{B}=1`$ (T4) |
| $`f=A\cdot 1`$ | $`1+C=1`$ (T2) |
| $`f=A`$ | T1' |

So $`B`$ and $`C`$ don't matter at all. Three AND gates became one wire.

#### Exam level A: $`45.625_{10}`$ to binary and hex

**Whole part 45.** Weights: 32, 16, 8, 4, 2, 1.

| Weight | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|
| What is left before | 45 | 13 | 13 | 5 | 1 | 1 |
| Does it fit? | yes | no | yes | yes | no | yes |
| Digit | 1 | 0 | 1 | 1 | 0 | 1 |
| What is left after | 13 | 13 | 5 | 1 | 1 | 0 |

So $`45=101101_2`$.

**Part after the point, 0.625.**

| Multiply by 2 | Result | Digit | Carry on with |
|---|---|---|---|
| $`0.625\cdot 2`$ | 1.25 | 1 | 0.25 |
| $`0.25\cdot 2`$ | 0.5 | 0 | 0.5 |
| $`0.5\cdot 2`$ | 1.0 | 1 | 0, stop |

Read the digits **from top to bottom**: $`0.625=0.101_2`$. This is also AV0 task 2a.

**Together:** $`45.625=101101.101_2`$.

**Hex:** groups of 4 from the point, fill with zeros on the outside: `0010 1101 . 1010`. That is 2, D, A, so $`45.625=2\text{D.A}_{16}`$.

Check: $`2\cdot16+13+\frac{10}{16}=45.625`$. Correct.

#### Exam level B: simplify with De Morgan (modelled on Zbirka 1.4, p12)

```math
f(A,B,C)=\overline{\overline{A\overline{B}}\cdot(B+\overline{C})}
```

Start with the **longest** bar. Inside there are two parts joined by AND: $`\overline{A\overline{B}}`$ and $`(B+\overline{C})`$.

| Step | Why |
|---|---|
| $`f=\overline{\overline{A\overline{B}}}+\overline{B+\overline{C}}`$ | De Morgan: break the long bar, AND becomes OR |
| $`f=A\overline{B}+\overline{B+\overline{C}}`$ | two bars cancel (T5) |
| $`f=A\overline{B}+\overline{B}\cdot\overline{\overline{C}}`$ | De Morgan again: OR becomes AND |
| $`f=A\overline{B}+\overline{B}C`$ | two bars cancel (T5) |
| $`f=\overline{B}\,(A+C)`$ | take out $`\overline{B}`$ (T8) |

Check one row: $`A=1,\ B=0,\ C=0`$. Original: $`A\overline{B}=1`$, its bar is 0, 0 times anything is 0, the long bar makes 1. Result: $`1\cdot(1+0)=1`$. Same.

### Your turn

1. Write 58 in binary and hex. Then write $`\frac{11}{16}`$ in binary.
2. Simplify $`f=ABC+AB\overline{C}+\overline{A}B`$.
3. Simplify $`f=\overline{\overline{x+y}+y\overline{z}}`$ to a sum with only two terms.

<details>
<summary>Answers</summary>

1. $`58=32+16+8+2=111010_2`$. Groups of 4: `0011 1010`, so $`3\text{A}_{16}`$. And $`\frac{11}{16}=\frac{8}{16}+\frac{2}{16}+\frac{1}{16}=\frac12+\frac18+\frac1{16}=0.1011_2`$.

2. $`AB(C+\overline{C})+\overline{A}B=AB+\overline{A}B=B(A+\overline{A})=B`$. Key step: T10, used twice.

3. Break the long bar: $`f=(x+y)\cdot\overline{y\overline{z}}`$. Break the second one: $`f=(x+y)(\overline{y}+z)`$. Multiply out: $`x\overline{y}+xz+y\overline{y}+yz=x\overline{y}+xz+yz`$. Now T11 with $`y`$ as the letter that has both forms: $`xz`$ is not needed. Result: $`f=x\overline{y}+yz`$.

</details>

### Stuck?

- **Breaking a bar without changing the sign.** $`\overline{AB}`$ is not $`\overline{A}\,\overline{B}`$. Try $`A=0,\ B=1`$: the left side is 1, the right side is 0.
- **Losing brackets after De Morgan.** $`\overline{\overline{A}B+C}=(A+\overline{B})\,\overline{C}`$. Without the brackets it is a different function. This is exactly the mistake in D1.1.
- **"Cancelling" like in normal algebra.** There is no minus and no division here. From $`A+B=A+C`$ you can't conclude $`B=C`$.
- **Hex groups from the wrong side.** Start at the point and go outwards in both directions.

### Done when

You can write all 12 rule pairs on an empty sheet, and you can do Zbirka 1.1 to 1.4 with the solutions covered, naming the rule in each step.

### Next

1. **Skim (20 min).** Lecture [1 Številski sistemi in kode](<../originals/Digitalne strukture/1 Predavanja/1 Številski sistemi in kode.pdf>) p14-15 (conversion), p17-19 (BCD) and p24 (Gray). Skip p2-13. Then lecture [2 Booleova algebra](<../originals/Digitalne strukture/1 Predavanja/2 Booleova algebra.pdf>) p5-10 and p15.
2. **Learn.** [AV0](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV0 - Uvod.pdf>) tasks 1 and 2 (p15-16). For 2b the hint is a sum: $`\frac13=\frac14+\frac1{16}+\frac1{64}+\dots`$, so the answer is $`0.010101\dots_2`$, and it never ends. Then the [Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>): the theorem table on p10, problems 1.1 and 1.2 (p11), 1.3 (p11-12), 1.4 (p12). Then [AV1](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV1 - Booleova algebra in preklopne funkcije.pdf>) task 3 a and b (p8, the answers JE = true and NI = false are printed next to them, so cover the right side).
3. **Test, without notes.** Zbirka D1.2 (p34), 1.9 a (p17), D1.5 b and c (p35).
4. **After L2.** These use the signs ⊕, ≡, ↑ and ↓, which you learn this afternoon: 1.9 b and c (p17), D1.5 a (p35), AV1 task 3 c (p8).
5. **Spare.** D1.1 (p34) and D1.6 (p35, also after L2).

---

## L2 · Gates, truth tables and full forms

*Thu 28 Jan, 14:00-17:00*

### In one sentence

A gate is a small electronic part that does one AND, OR or NOT, and a truth table is the complete list of what a circuit does, so today you learn to move freely between sentence, equation, table and drawing.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| logic gate | **logična vrata** | a part that calculates one operation |
| switching function | **preklopna (Booleova) funkcija** | an output that depends only on inputs 0 and 1 |
| truth table | **pravilnostna tabela** | all input combinations and the output for each |
| circuit | **vezje** | gates connected with wires |
| to build with gates | **realizirati** | to turn an equation into a circuit |
| minterm | **minterm** $`m_i`$ | AND of **all** variables, it is 1 in one row only |
| maxterm | **maksterm** $`M_i`$ | OR of **all** variables, it is 0 in one row only |
| full sum form | **PDNO**, popolna disjunktivna normalna oblika | OR of minterms |
| full product form | **PKNO**, popolna konjunktivna normalna oblika | AND of maxterms |
| level | **nivo** | how many gates in a row a signal goes through, NOT gates are not counted (Zbirka p21) |

### The idea

#### 1. The gates

The Zbirka and the exercise lessons use the square symbols (standard IEC). The sign inside says what the gate does. A small circle on the output means "and then flip".

| Gate | Sign in the box | Circle? | Written | Output is 1 when |
|---|---|---|---|---|
| NOT (NE) | 1 | yes | $`\overline{A}`$ | the input is 0 |
| AND (IN) | & | no | $`AB`$ | all inputs are 1 |
| OR (ALI) | ≥1 | no | $`A+B`$ | at least one input is 1 |
| NAND (NE-IN) | & | yes | $`A\uparrow B=\overline{AB}`$ | at least one input is 0 |
| NOR (NE-ALI) | ≥1 | yes | $`A\downarrow B=\overline{A+B}`$ | all inputs are 0 |
| XOR | =1 | no | $`A\oplus B=A\overline{B}+\overline{A}B`$ | the two inputs are **different** |
| NXOR | =1 (or only =) | yes with =1, no with = | $`A\equiv B=AB+\overline{A}\,\overline{B}`$ | the two inputs are **equal** |

The signs make sense: "≥1" means "at least one 1 comes in", "=1" means "exactly one 1 comes in" (for two inputs).

```text
        ____                ____
  A ---| &  |         A ---| &  |
       |    |--- f         |    |o--- f        o = flip the result
  B ---|____|         B ---|____|
     f = AB               f = NOT(AB), this is NAND
```

All two-input gates in one table:

| A | B | AND | OR | NAND | NOR | XOR | NXOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

#### 2. The truth table and its row numbers

With $`n`$ variables there are $`2^n`$ rows: 2 variables give 4 rows, 3 give 8, 4 give 16. Always write the rows in counting order: 000, 001, 010, 011 and so on. Then the **row number** is the inputs read as a binary number. Row $`101`$ is row 5. $`x_1`$ is the leftmost, heaviest bit.

#### 3. From table to equation: PDNO

Look at the rows where $`f=1`$. For each one write an AND of all variables. A variable that is 0 gets a bar. Then join them with OR.

Row 5 ($`101`$) gives $`m_5=x_1\overline{x_2}x_3`$. This product is 1 in row 5 and 0 everywhere else. The short way to write a sum of minterms is $`f=\Sigma\,1,2,3,5`$.

#### 4. From table to equation: PKNO

Look at the rows where $`f=0`$. For each one write an OR of all variables. Now the **opposite** rule: a variable that is **1** gets a bar. Then join them with AND.

Row 4 ($`100`$) gives $`(\overline{x_1}+x_2+x_3)`$. This sum is 0 in row 4 and 1 everywhere else.

#### 5. The trap: maxterm numbers run backwards

In this subject the index of a maxterm is **not** the row number. Look at Zbirka p22, where $`M_4=x_1+\overline{x_2}+\overline{x_3}`$, "because 4 is 100 in binary". The rule is the same as for minterms: bit 1 means no bar, bit 0 means a bar. The same rule is in Zbirka p27-28 and in lecture 3 p8, p10, p12 and p14.

So $`M_i`$ is the one that is 0 in row $`2^n-1-i`$:

```math
M_i=\overline{m_{\,2^n-1-i}}
```

For 3 variables, $`2^3-1=7`$, so the two numbers always add up to 7:

| Row where $`f=0`$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Inputs | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
| The bracket you write | $`x_1+x_2+x_3`$ | $`x_1+x_2+\overline{x_3}`$ | $`x_1+\overline{x_2}+x_3`$ | $`x_1+\overline{x_2}+\overline{x_3}`$ | $`\overline{x_1}+x_2+x_3`$ | $`\overline{x_1}+x_2+\overline{x_3}`$ | $`\overline{x_1}+\overline{x_2}+x_3`$ | $`\overline{x_1}+\overline{x_2}+\overline{x_3}`$ |
| **Its name here (FE)** | $`M_7`$ | $`M_6`$ | $`M_5`$ | $`M_4`$ | $`M_3`$ | $`M_2`$ | $`M_1`$ | $`M_0`$ |
| Its name in many other books | $`M_0`$ | $`M_1`$ | $`M_2`$ | $`M_3`$ | $`M_4`$ | $`M_5`$ | $`M_6`$ | $`M_7`$ |

The bracket is the same everywhere, only its name changes. For 4 variables the two numbers add up to 15.

This matters most when the exam **gives** you a function with Π (capital Greek P, "product"). $`f=\Pi\,0,2,3,7`$ with 3 variables means $`f=0`$ in rows 7, 5, 4 and 0. Most websites, calculators and AI tools will read it the other way.

### Do it with me

#### Easy: from equation to table and circuit, $`f=AB+\overline{C}`$ (Zbirka p12-13)

"The machine starts when switches A **and** B are on, **or** when C is off."

Make a helper column for each part, then join them.

| Row | A | B | C | AB | $`\overline{C}`$ | f |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| 2 | 0 | 1 | 0 | 0 | 1 | 1 |
| 3 | 0 | 1 | 1 | 0 | 0 | 0 |
| 4 | 1 | 0 | 0 | 0 | 1 | 1 |
| 5 | 1 | 0 | 1 | 0 | 0 | 0 |
| 6 | 1 | 1 | 0 | 1 | 1 | 1 |
| 7 | 1 | 1 | 1 | 1 | 0 | 1 |

The circuit: what you calculate last is the gate nearest to the output. Here that is the OR.

```text
  A ---[ & ]
  B ---[   ]-----[ ≥1 ]
                 [    ]--- f
  C ---[ 1 ]o----[    ]
```

To read a circuit, go the other way: start at the inputs and write the expression on every wire until you reach $`f`$.

#### Exam level: sentence, table, PDNO, PKNO (modelled on Zbirka 1.6, p15 and 1.12, p20-22)

"A pump runs when sensor $`x_1`$ is on and $`x_2`$ is off, or when $`x_1`$ is off and $`x_3`$ is on. Write the function, the truth table and both full forms."

**Step 1, sentence to equation.** "And" is AND, "or" is OR, "off" is a bar.

```math
f=x_1\overline{x_2}+\overline{x_1}x_3
```

**Step 2, table.**

| Row | $`x_1`$ | $`x_2`$ | $`x_3`$ | $`x_1\overline{x_2}`$ | $`\overline{x_1}x_3`$ | f |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 2 | 0 | 1 | 0 | 0 | 0 | 0 |
| 3 | 0 | 1 | 1 | 0 | 1 | 1 |
| 4 | 1 | 0 | 0 | 1 | 0 | 1 |
| 5 | 1 | 0 | 1 | 1 | 0 | 1 |
| 6 | 1 | 1 | 0 | 0 | 0 | 0 |
| 7 | 1 | 1 | 1 | 0 | 0 | 0 |

**Step 3, PDNO.** Ones are in rows 1, 3, 4, 5. Bar where the input is 0.

```math
f=\overline{x_1}\,\overline{x_2}x_3+\overline{x_1}x_2x_3+x_1\overline{x_2}\,\overline{x_3}+x_1\overline{x_2}x_3=\Sigma\,1,3,4,5
```

**Step 4, PKNO.** Zeros are in rows 0, 2, 6, 7. Bar where the input is 1.

```math
f=(x_1+x_2+x_3)(x_1+\overline{x_2}+x_3)(\overline{x_1}+\overline{x_2}+x_3)(\overline{x_1}+\overline{x_2}+\overline{x_3})
```

**Step 5, the numbers of the maxterms.** Take each zero row away from 7: $`7-0=7`$, $`7-2=5`$, $`7-6=1`$, $`7-7=0`$.

```math
f=M_7M_5M_1M_0=\Pi\,0,1,5,7
```

**Step 6, check.** Rows with a one (4) plus rows with a zero (4) must be 8. And check one bracket: in row 6 ($`110`$) the third bracket is $`0+0+0=0`$, so $`f=0`$. Correct.

**Shortcut from Σ to Π without the table:** the missing rows are 0, 2, 6, 7. Take each from 7. Done.

### Your turn

1. "The fan runs when the main switch A is on, and the temperature sensor B is on or the window contact C is off." Write $`f`$ and list the rows where $`f=1`$.
2. For $`f=(A\oplus B)+AC`$ write $`\Sigma`$ and $`\Pi`$ in the FE numbering, and the PKNO with letters.
3. A circuit has an AND gate with inputs A and B, and an XOR gate with inputs B and C. Both outputs go into a NOR gate, its output is $`f`$. Write the equation, the PDNO with letters, and $`\Pi`$.

<details>
<summary>Answers</summary>

1. $`f=A(B+\overline{C})`$. The brackets are needed: A must be on in every case. $`f=1`$ in rows 4, 6, 7.

2. XOR is 1 in rows 2, 3, 4, 5. $`AC`$ is 1 in rows 5, 7. Together $`f=\Sigma\,2,3,4,5,7`$. Zeros are in rows 0, 1, 6, so the indices are 7, 6, 1: $`f=\Pi\,1,6,7`$. With letters: $`f=(A+B+C)(A+B+\overline{C})(\overline{A}+\overline{B}+C)`$.

3. $`f=\overline{AB+(B\oplus C)}`$. It is 1 only when $`AB=0`$ and $`B=C`$: rows 0 (000), 3 (011), 4 (100). $`f=\overline{A}\,\overline{B}\,\overline{C}+\overline{A}BC+A\overline{B}\,\overline{C}`$. Zero rows are 1, 2, 5, 6, 7, so $`f=\Pi\,0,1,2,5,6`$.

</details>

### Stuck?

- **Bars the wrong way round in PKNO.** For ones (PDNO): bar where the input is 0. For zeros (PKNO): bar where the input is 1. Test your bracket with its own row, it must give 0.
- **Π read as row numbers.** In this subject subtract from $`2^n-1`$ first. If you also write the brackets with letters, a reader can't misunderstand you.
- **Mixing up XOR and OR.** The only difference is the last row: $`1+1=1`$, but $`1\oplus1=0`$.
- **A three-input NAND is not two NANDs in a row.** $`\overline{ABC}`$ is not $`(A\uparrow B)\uparrow C`$ (lecture 3 p27).

### Done when

Somebody gives you any 8 zeros and ones, and in 5 minutes you write the table, PDNO, PKNO, Σ and Π, and the numbers in Σ and Π are right at the first try.

### Next

1. **Skim (20 min).** Lecture [3 Preklopne funkcije in logična vrata](<../originals/Digitalne strukture/1 Predavanja/3 Preklopne funkcije in logična vrata.pdf>): p18-21 and p25-27 (gates), then p8-14 (minterms, maxterms, PDNO, PKNO). On p12 check the two small index tables, they show the backwards numbering. Leave p3-7 and p15-17 (K-maps) for L3.
2. **Learn.** [Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) 1.5 (p14), 1.6 (p15), 1.7 (p15-16), 1.8 (p16-17), 1.10 (p18).
3. **Learn, the important one.** 1.12 (p20-23). Today do the full forms: the PDNO at the bottom of p20 and the PKNO on p22. Only read the minimal forms, you will get them faster with a K-map in L3.
4. **Test, without notes.** D1.3 (p34-35), D1.7 (p36), D1.8 (p36).
5. **Left from L1,** if there is time. 1.9 b and c (p17), D1.5 a (p35), [AV1](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV1 - Booleova algebra in preklopne funkcije.pdf>) task 3 c (p8).
6. **Spare.** 1.11 (p18-20): fewest chips. The list of four chips on p19 says "trivhodnim NOR". That is a typing mistake: the equation, the drawing, the sentence above it and Slika 1.3 on p20 all have a three-input **OR** (74HC4075). D1.13 (p38): make the table, then write the PDNO. D1.4 (p35): only chip names, 5 minutes.

---

## L3 · Karnaugh maps and minimal forms

*Fri 29 Jan, 09:00-12:00*

### In one sentence

A Karnaugh map is a truth table folded into a small grid, so that you can see with your eyes which rows join into one shorter term, and the shorter the formula, the fewer gates you have to buy and solder.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| Karnaugh map, K-map | **Karnaughov diagram** | truth table drawn as a grid, one field per row of the table |
| Veitch diagram | **Veitchev diagram** | the same grid, but the sides are marked with a line where a variable is 1 |
| minterm | **minterm** $`m_i`$ | product of all variables that is 1 in exactly one row, row number i |
| maxterm | **maksterm** $`M_i`$ | sum of all variables that is 0 in exactly one row (careful with its number, see below) |
| neighbours | **sosednja polja** | two fields that differ in exactly one variable |
| to circle a group | **obkrožiti** | draw a loop around 1, 2, 4, 8 or 16 neighbouring fields |
| minimal sum of products | **MDNO**, minimalna disjunktivna normalna oblika | shortest "products joined with +", read from the ones |
| minimal product of sums | **MKNO**, minimalna konjunktivna normalna oblika | shortest "sums multiplied together", read from the zeros |
| don't care | **poljubna vrednost**, X | an input that never happens, so you may choose 0 or 1 |
| realisation pair | **realizacijski par** {A, B} | A = number of all gate inputs, B = number of gates |

The full forms with all minterms or maxterms are **PDNO** and **PKNO** (P = **popolna**, complete). You met them in L2.

### The idea

**Why neighbours join.** Look at two products that differ in one variable only:

```math
x_1 x_2 x_3 + x_1 \overline{x_2} x_3 = x_1 x_3 (x_2 + \overline{x_2}) = x_1 x_3 \cdot 1 = x_1 x_3
```

$`x_2`$ is 1 in one of them and 0 in the other, so it makes no difference and it drops out. The map only helps you find such pairs quickly.

**The grid.** The columns are $`x_1 x_2`$, the rows are $`x_3`$ or $`x_3 x_4`$. The number in each field is the row number of the truth table.

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 2 | 6 | 4 |
| **1** | 1 | 3 | 7 | 5 |

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 0 | 4 | 12 | 8 |
| **01** | 1 | 5 | 13 | 9 |
| **11** | 3 | 7 | 15 | 11 |
| **10** | 2 | 6 | 14 | 10 |

The order is 00, 01, **11, 10**, not 00, 01, 10, 11. This is Gray order: each step changes one bit only. That is what makes fields next to each other real neighbours. The column 10 and the column 00 also differ in one bit, so **the left edge touches the right edge, and the top touches the bottom**. The four corners touch each other too.

**The rules for circling**

1. A group has 1, 2, 4, 8 or 16 fields and is a rectangle (it may go over the edge). Never 3, never 6.
2. Make each group as big as possible. Twice as big means one variable less.
3. Use as few groups as possible. Groups may overlap.
4. Each group must cover at least one field that no other group covers. Otherwise it is not needed.

Start with the field that has only one possible biggest group. That group is certain. Then look at what is left.

**Reading a group.** Look at each variable in turn:

- it is the same in the whole group: keep it,
- it changes inside the group: drop it.

| You circle | Form | Kept variable is 0 | Kept variable is 1 | Write |
|---|---|---|---|---|
| ones | MDNO | with a bar, $`\overline{x}`$ | without a bar, $`x`$ | a product per group, join with + |
| zeros | MKNO | without a bar, $`x`$ | with a bar, $`\overline{x}`$ | a sum per group, multiply |

For zeros everything is the other way round. Reason: circling the zeros gives you $`\overline{f}`$, and De Morgan turns $`\overline{\overline{x_1} x_3}`$ into $`(x_1 + \overline{x_3})`$.

**Don't cares.** Put X in the field. When you circle ones, an X may join a group if that makes the group bigger. If it doesn't help, leave it out. You never have to cover an X. When you circle zeros, an X may join them in the same way. Example: a circuit that says 1 when a BCD digit (0 to 9 in four bits) is 5 or more. The codes 10 to 15 never come.

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 0 | 0 | X | 1 |
| **01** | 0 | 1 | X | 1 |
| **11** | 0 | 1 | X | X |
| **10** | 0 | 1 | X | X |

With the X the columns 11 and 10 become one group of eight: $`x_1`$. The rest gives two groups of four:

```math
f = x_1 + x_2 x_4 + x_2 x_3
```

Without the X you would need three products with three variables each: $`x_1 \overline{x_2}\,\overline{x_3} + \overline{x_1} x_2 x_4 + \overline{x_1} x_2 x_3`$.

**Only NAND, or only NOR.** Negate the formula twice (that changes nothing), then use De Morgan on the inner bar.

```math
f = ab + cd = \overline{\overline{ab + cd}} = \overline{\overline{ab} \cdot \overline{cd}}
```

Three NAND gates. So **MDNO goes to NAND**: same drawing as AND-OR, every gate becomes NAND.

```math
f = (a+b)(c+d) = \overline{\overline{(a+b)(c+d)}} = \overline{\overline{(a+b)} + \overline{(c+d)}}
```

Three NOR gates. So **MKNO goes to NOR**.

One trap: a term with a single letter goes straight to the last gate, **negated**. For example $`x_1 + x_2\overline{x_3}`$ becomes $`\overline{\overline{x_1} \cdot \overline{x_2 \overline{x_3}}}`$.

**Realizacijski par {A, B}.** Zbirka p23 defines it: A is the number of all inputs, B is the number of all logic gates in the circuit. Count like this:

- A: for each gate in the circuit count its input wires, also the wires that go into the **last** gate. Add them.
- B: count the gates, also the last one.
- Inverters for $`\overline{x}`$ are not counted when the task says both forms are available (**"spremenljivke v negirani in nenegirani obliki"**).

For $`x_1 + x_2\overline{x_3}`$ with NAND: the first gate has 2 inputs, the last one has 2 inputs ($`\overline{x_1}`$ and the first gate). Pair {4, 2}. For $`(x_1+x_2)(x_1+\overline{x_3})`$ with NOR: 2 + 2 + 2 inputs, 3 gates. Pair {6, 3}. It is the same function (it is the function of problem 1.17), so NAND wins.

Smaller is better. When a task says **"v smislu realizacijskega para omogočajo optimalno realizacijo"**, it wants: both minimal forms, both pairs, pick the smaller one, draw it.

### Do it with me

**Easy.** Minimise $`f(x_1,x_2,x_3) = \sum 0, 2, 4, 6, 7`$.

The sign $`\sum`$ lists the rows where f = 1. Put the ones in the fields 0, 2, 4, 6, 7, zeros elsewhere.

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 1 | 1 | 1 |
| **1** | 0 | 0 | 1 | 0 |

Step 1, the biggest group. The whole row $`x_3 = 0`$ is four ones. $`x_1`$ changes, $`x_2`$ changes, only $`x_3 = 0`$ stays. Term: $`\overline{x_3}`$.

Step 2, what is left. Only field 7 (column 11, row 1). Alone it would be $`x_1 x_2 x_3`$. Its neighbour above is also 1, so take both: the column 11. $`x_3`$ changes and drops out. Term: $`x_1 x_2`$.

```math
f_{MDNO} = \overline{x_3} + x_1 x_2
```

Step 3, the same with zeros. Zeros are in the fields 1, 3, 5.

- Fields 1 and 3: $`x_1 = 0`$ and $`x_3 = 1`$ stay. For zeros we flip: $`(x_1 + \overline{x_3})`$.
- Fields 1 and 5: over the edge, columns 00 and 10. $`x_2 = 0`$ and $`x_3 = 1`$ stay: $`(x_2 + \overline{x_3})`$.

```math
f_{MKNO} = (x_1 + \overline{x_3})(x_2 + \overline{x_3})
```

Check: multiply with the rule $`(a+c)(b+c) = ab + c`$. You get $`x_1 x_2 + \overline{x_3}`$, the same function.

**Exam level** (my own function, same kind of task as AV2 p13 and 1.17). Write $`f(x_1,x_2,x_3,x_4) = \sum 0, 1, 2, 5, 8, 9, 10`$ in MDNO and MKNO and realise it with NAND or NOR, whichever gives the better realizacijski par. Both $`x`$ and $`\overline{x}`$ are available.

Step 1, the map.

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 0 | 0 | 1 |
| **01** | 1 | 1 | 0 | 1 |
| **11** | 0 | 0 | 0 | 0 |
| **10** | 1 | 0 | 0 | 1 |

Step 2, the ones.

- Field 2 (column 00, row 10): its biggest group is the **four corners** 0, 2, 8, 10. $`x_1`$ changes, $`x_3`$ changes. $`x_2 = 0`$, $`x_4 = 0`$ stay: $`\overline{x_2}\,\overline{x_4}`$.
- Field 9 (column 10, row 01): group 0, 1, 8, 9, the top two rows over the left and right edge. $`x_2 = 0`$, $`x_3 = 0`$ stay: $`\overline{x_2}\,\overline{x_3}`$.
- Field 5 (column 01, row 01): only one neighbour is 1, field 1. Group 1, 5: $`x_1 = 0`$, $`x_3 = 0`$, $`x_4 = 1`$ stay: $`\overline{x_1}\,\overline{x_3} x_4`$.

All seven ones are covered:

```math
f_{MDNO} = \overline{x_2}\,\overline{x_4} + \overline{x_2}\,\overline{x_3} + \overline{x_1}\,\overline{x_3} x_4
```

Step 3, the zeros. They are in 3, 4, 6, 7, 11, 12, 13, 14, 15.

- Row 11, fields 3, 7, 15, 11: $`x_3 = 1`$, $`x_4 = 1`$ stay. Flip: $`(\overline{x_3} + \overline{x_4})`$.
- Column 11, fields 12, 13, 15, 14: $`x_1 = 1`$, $`x_2 = 1`$ stay. Flip: $`(\overline{x_1} + \overline{x_2})`$.
- Fields 4, 12, 6, 14, columns 01 and 11, top row and bottom row: $`x_2 = 1`$, $`x_4 = 0`$ stay. Flip: $`(\overline{x_2} + x_4)`$.

```math
f_{MKNO} = (\overline{x_3} + \overline{x_4})(\overline{x_1} + \overline{x_2})(\overline{x_2} + x_4)
```

Step 4, the pairs.

| Form | First-level gates | Last gate | {A, B} |
|---|---|---|---|
| MDNO, NAND | 2 + 2 + 3 = 7 inputs, 3 gates | 3 inputs, 1 gate | {10, 4} |
| MKNO, NOR | 2 + 2 + 2 = 6 inputs, 3 gates | 3 inputs, 1 gate | **{9, 4}** |

Same number of gates, one input less with NOR. NOR wins.

Step 5, negate twice and draw.

```math
f = \overline{\overline{(\overline{x_3} + \overline{x_4})} + \overline{(\overline{x_1} + \overline{x_2})} + \overline{(\overline{x_2} + x_4)}}
```

| Gate | Type | Inputs | Output |
|---|---|---|---|
| G1 | NOR | $`\overline{x_3}`$, $`\overline{x_4}`$ | a |
| G2 | NOR | $`\overline{x_1}`$, $`\overline{x_2}`$ | b |
| G3 | NOR | $`\overline{x_2}`$, $`x_4`$ | c |
| G4 | NOR | a, b, c | f |

Step 6, test one row. Row 5 is $`x_1x_2x_3x_4 = 0101`$. a = NOR(1, 0) = 0, b = NOR(1, 0) = 0, c = NOR(0, 1) = 0, so f = NOR(0, 0, 0) = 1. The map says 1. Good.

### Your turn

1. Find MDNO and MKNO of $`f(x_1,x_2,x_3) = \sum 1, 3, 5, 6, 7`$.
2. $`f(x_1,x_2,x_3,x_4) = \sum 0, 2, 8, 10, 11, 12, 13, 14, 15`$. Find MDNO, MKNO, both pairs {A, B}, and say which gates you take.
3. $`f(x_1,x_2,x_3) = \prod 0, 1, 2, 6`$, with the Zbirka's numbering of maxterms. Find MDNO and MKNO.

<details>
<summary>Answers</summary>

1. The row $`x_3 = 1`$ is four ones: $`x_3`$. Field 6 joins with 7: $`x_1 x_2`$.

   MDNO $`= x_3 + x_1 x_2`$. The zeros are 0, 2, 4: MKNO $`= (x_1 + x_3)(x_2 + x_3)`$.

2. Four corners: $`\overline{x_2}\,\overline{x_4}`$. Column 11: $`x_1 x_2`$. Fields 10, 11, 14, 15: $`x_1 x_3`$.

   MDNO $`= \overline{x_2}\,\overline{x_4} + x_1 x_2 + x_1 x_3`$, pair {2+2+2+3, 4} = **{9, 4}**.

   Zeros: fields 1, 3, 5, 7, then 4, 5, 6, 7, then 1 and 9 over the edge. MKNO $`= (x_1 + \overline{x_4})(x_1 + \overline{x_2})(x_2 + x_3 + \overline{x_4})`$, pair {2+2+3+3, 4} = {10, 4}. Take NAND.

3. Key step: $`M_i`$ puts a zero in row 7 - i. So the zeros are in rows 7, 6, 5, 1 and the ones in 0, 2, 3, 4.

   MDNO $`= \overline{x_2}\,\overline{x_3} + \overline{x_1} x_2`$, MKNO $`= (x_2 + \overline{x_3})(\overline{x_1} + \overline{x_2})`$.

   If you got $`x_2 x_3 + x_1 \overline{x_2}`$, you put the zeros in rows 0, 1, 2, 6. That is the numbering of other books, not of this one.

</details>

### Stuck?

- **The numbers after $`\prod`$ run backwards in the Zbirka and in lecture 3.** $`M_i`$ puts the 0 in row $`2^n - 1 - i`$ (n = number of variables): for 3 variables row 7 - i, for 4 variables row 15 - i. Proof: Zbirka p22 and p28, lecture 3 p14. Many books and websites use row i, so a tool from the internet will give you a different function.
- **Order 00, 01, 10, 11 on the edge of the map.** Write 00, 01, 11, 10 first, before anything else. A wrong order makes every group wrong.
- **Forgetting the edges.** Before you accept a group of 1 or 2, check the left-right edge, the top-bottom edge and the corners.
- **Bars in the MKNO.** For zeros: the variable is 1, so it gets a bar. If you don't trust yourself, write $`\overline{f}`$ from the zeros like a normal MDNO, then negate it with De Morgan. That is how Zbirka p26 does it.

Two solutions can both be right. Problems 1.14 a) and D1.10 each have two different MDNO with the same length.

### Done when

You can take a 4-variable function, and in 15 minutes without notes write MDNO, MKNO and both pairs {A, B}, choose NAND or NOR, draw the circuit, and check two rows of the table.

### Next

**Look first (10 min):** [lecture 3](<../originals/Digitalne strukture/1 Predavanja/3 Preklopne funkcije in logična vrata.pdf>) p3-4 (the map), p13-17 (from table to map, Veitch), p30-36 (neighbours, minimisation, conversion to NAND). [AV2](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV2 - Minimizacija funkcij.pdf>) p1-2, p6, p8.

**Learn** ([Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>), cover the solution, uncover line by line):

| Problem | Zbirka | Minutes | What it teaches |
|---|---|---|---|
| 1.12 | p20-23 | 10 | the minimal part: MDNO and MKNO of one table, and the definition of realizacijski par |
| 1.13 | p24-25 | 8 | first circles, one over the edge |
| 1.14 | p25-27 | 15 | MDNO and MKNO, two right answers, what a useless group looks like |
| 1.15 | p27-29 | 12 | $`\prod`$ and its numbering |
| 1.16 | p29 | 8 | Veitch diagram |
| 1.17 | p29-31 | 15 | the whole road: full forms, minimal forms, NAND and NOR circuits |
| 1.18 | p31-32 | 5 | NOT, AND, OR from NAND only |

**Test** (no notes): D1.9 and D1.10 (Zbirka p37, 15 min), D1.12 (p38, 7 min), AV2 task 5 (p13, 12 min).

AV2 has no printed solutions, so here are mine:

<details>
<summary>Answers to AV2 tasks 4a, 4b and 5</summary>

**4a.** Ones in rows 0, 1, 4, 6. PDNO $`= \overline{A}\,\overline{B}\,\overline{C} + \overline{A}\,\overline{B}C + A\overline{B}\,\overline{C} + AB\overline{C}`$. MDNO $`= \overline{A}\,\overline{B} + A\overline{C}`$. NAND: $`\overline{\overline{\overline{A}\,\overline{B}} \cdot \overline{A\overline{C}}}`$, pair {6, 3}.

**4b.** Zeros in rows 2, 3, 5, 7. PKNO $`= (A+\overline{B}+C)(A+\overline{B}+\overline{C})(\overline{A}+B+\overline{C})(\overline{A}+\overline{B}+\overline{C})`$. MKNO $`= (A+\overline{B})(\overline{A}+\overline{C})`$. NOR: $`\overline{\overline{(A+\overline{B})} + \overline{(\overline{A}+\overline{C})}}`$, pair {6, 3}.

**5.** The slide does not say which numbering it uses. The Zbirka and lecture 3 number backwards, so I expect that here too:

- Backwards numbering: ones in 0, 1, 3, 4, 5, 9, 11. MDNO $`= \overline{x_1}\,\overline{x_3} + \overline{x_2} x_4`$, pair {6, 3}. MKNO $`= (\overline{x_1}+\overline{x_2})(\overline{x_2}+\overline{x_3})(\overline{x_1}+x_4)(\overline{x_3}+x_4)`$, pair {12, 5}. Take NAND. This is exactly the function of D1.9 d), which is a good sign.
- If a teacher uses row = i: ones in 4, 6, 10, 11, 12, 14, 15. MDNO $`= x_1 x_3 + x_2 \overline{x_4}`$, pair {6, 3}. MKNO $`= (x_1+x_2)(x_2+x_3)(x_1+\overline{x_4})(x_3+\overline{x_4})`$, pair {12, 5}. Also NAND.

Check your notes from the exam preparation on 15 January for which numbering counts at the exam. If you have none, use the backwards one and write next to your answer: "$`M_i = \overline{m_{2^n-1-i}}`$".

</details>

**Spare:** AV2 tasks 4a and 4b (p11, p12, 8 min each, do these first), 1.19 (p32, operators AND, XOR and 1 only), D1.11 (p38), D1.15 (p40, threshold element), and [AV4](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV4 - Naloge 11-13 (kombinacijska vezja).pdf>) task 13 (p3). Task 13 is the same function as D1.12: $`x_1\overline{x_2}\,\overline{x_3}`$, one 3-input NOR with $`\overline{x_1}, x_2, x_3`$, pair {3, 1}.

---

## L4 · Multiplexer, decoder, adder, comparator

*Fri 29 Jan, 14:00-17:00*

### In one sentence

These are ready-made blocks that switch, select, add and compare bits, so you can build a circuit from a few chips instead of from dozens of single gates.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| combinational circuit | **kombinacijsko vezje** | the output depends only on the inputs right now, no memory |
| encoder | **kodirnik** | many lines in, the number of the active line out |
| priority encoder | **kodirnik s prioriteto** | if several lines are active, the highest one counts |
| decoder | **dekodirnik** | a number in, exactly one output line goes to 1 |
| multiplexer, MUX | **multipleksor** | a switch: picks one of many data inputs |
| demultiplexer | **demultipleksor** | the reverse switch: sends one input to one of many outputs |
| address (select) input | **naslovni** or **izbirni vhod** | tells the switch which line, $`A_i`$ or $`S_i`$ |
| data input | **podatkovni vhod** | the value that goes through, $`D_i`$ |
| enable | **vhod E (enable)** | turns the whole block on or off |
| half adder, full adder | **polovični, polni seštevalnik** | adds two bits, or two bits and a carry |
| carry | **prenos** | the bit that goes to the next place, $`C_i`$ |
| subtractor, borrow | **odštevalnik, sposojeni bit** | subtracts, and borrows from the next place, $`B_i`$ |
| comparator | **primerjalnik** | says if two numbers are equal, or which is bigger |

The name "4/1" means 4 data inputs and 1 output. "2/4" means 2 inputs and 4 outputs.

### The idea

**Encoder and decoder.** Think of 4 doorbells. An encoder turns "bell 2 is ringing" into the number 10 (binary for 2). A decoder does the opposite: it gets 10 and turns on lamp 2.

Decoder 2/4, where $`A_1`$ is the more important address bit:

| $`A_1`$ | $`A_0`$ | $`y_3`$ | $`y_2`$ | $`y_1`$ | $`y_0`$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 |

Each output is 1 in one row only. So **each decoder output is a minterm**: $`y_0 = \overline{A_1}\,\overline{A_0}`$, $`y_1 = \overline{A_1}A_0`$, $`y_2 = A_1\overline{A_0}`$, $`y_3 = A_1A_0`$.

**Decoder + OR = any function.** Write f as a sum of minterms, take those outputs, join them with one OR gate. For $`f(x_1,x_2,x_3) = \sum 1, 2, 4`$ use a decoder 3/8 and $`f = y_1 + y_2 + y_4`$. Nothing to minimise.

Real chips often have **negated outputs** (a small circle, active line = 0). Then use NAND on the ones, or AND on the zeros. A circle on E means that 0 turns the chip on (AV3 p6).

**MUX = truth table in hardware.** A MUX 4/1 does this:

| $`A_1`$ | $`A_0`$ | f |
|---|---|---|
| 0 | 0 | $`D_0`$ |
| 0 | 1 | $`D_1`$ |
| 1 | 0 | $`D_2`$ |
| 1 | 1 | $`D_3`$ |

```math
f = \overline{A_1}\,\overline{A_0}D_0 + \overline{A_1}A_0D_1 + A_1\overline{A_0}D_2 + A_1A_0D_3
```

Connect the variables to the address and write the column f of the truth table on the data inputs. The MUX then reads the right row for you. In the drawings of the Zbirka the **left** address input is the more important one, and the top data input is $`D_0`$.

- Number of address inputs = number of variables: the data inputs are only 0 and 1.
- One address input fewer: the last variable is left over, and each data input is one of **0, 1, x, $`\overline{x}`$**.

**Demultiplexer.** One data input E, and $`y_i = m_i \cdot E`$. Here $`m_i`$ is the minterm of the address. Put E = 1 and you have a decoder. Put a variable on E and it multiplies every output, which saves one address input.

**Adder.** Adding bits by hand: 0+0 = 0, 0+1 = 1, 1+1 = 10, so write 0 and carry 1. A **half adder** adds two bits:

```math
S = A \oplus B \qquad C = A \cdot B
```

A **full adder** also takes the carry from the place on the right, $`C_{i-1}`$:

| $`A_i`$ | $`B_i`$ | $`C_{i-1}`$ | $`C_i`$ | $`S_i`$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

Don't learn the table. Count the ones in the inputs and write the count in binary: 0 = 00, 1 = 01, 2 = 10, 3 = 11. That is $`C_i S_i`$.

```math
S_i = A_i \oplus B_i \oplus C_{i-1} \qquad C_i = A_iB_i + A_iC_{i-1} + B_iC_{i-1}
```

For longer numbers put full adders in a row. Each carry goes into the next one. The first carry is 0. This is a **serijski seštevalnik** (ripple adder).

```
 A2 B2        A1 B1        A0 B0
  |  |         |  |         |  |
 [ FA ] <-C1- [ FA ] <-C0- [ FA ] <- 0
C2  |            |            |
    S2           S1           S0
```

**Subtractor in brief.** For X - Y with a borrow $`B_{i-1}`$ from the right: the difference has the same formula as the sum, $`D_i = X_i \oplus Y_i \oplus B_{i-1}`$ (here D means difference, not data input). The borrow is different:

```math
B_i = \overline{X_i}Y_i + \overline{X_i}B_{i-1} + Y_iB_{i-1}
```

You borrow when X is too small. In practice you can also use an adder and add the two's complement (**dvojiški komplement**) of Y, lecture 4 p35-36.

**Comparator.** NXOR gives 1 when two bits are equal. Two numbers are equal when all their bits are equal, so: one NXOR per bit, then one AND. For "bigger", start at the left bit. The first place where the bits differ decides. For two-bit numbers:

```math
[A > B] = A_1\overline{B_1} + (\overline{A_1 \oplus B_1})\,A_0\overline{B_0}
```

In words: the left bit wins, or the left bits are equal and the right bit wins.

### Do it with me

**Easy.** Realise $`f(x_1,x_2,x_3) = \sum 1, 4, 6, 7`$ a) with a MUX 8/1, b) with a MUX 4/1.

Write the table and draw a line after every two rows, so that $`x_1x_2`$ is the same inside each pair.

| $`x_1`$ | $`x_2`$ | $`x_3`$ | f | pair, compare f with $`x_3`$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | |
| 0 | 0 | 1 | 1 | same as $`x_3`$, so $`D_0 = x_3`$ |
| 0 | 1 | 0 | 0 | |
| 0 | 1 | 1 | 0 | always 0, so $`D_1 = 0`$ |
| 1 | 0 | 0 | 1 | |
| 1 | 0 | 1 | 0 | opposite of $`x_3`$, so $`D_2 = \overline{x_3}`$ |
| 1 | 1 | 0 | 1 | |
| 1 | 1 | 1 | 1 | always 1, so $`D_3 = 1`$ |

a) MUX 8/1, address $`x_1x_2x_3`$: copy the column f. $`D_0 \ldots D_7`$ = 0, 1, 0, 0, 1, 0, 1, 1.

b) MUX 4/1, address $`x_1x_2`$: $`D_0 = x_3`$, $`D_1 = 0`$, $`D_2 = \overline{x_3}`$, $`D_3 = 1`$.

Check row 4 = 100: the address is 10, so $`D_2 = \overline{x_3} = \overline{0} = 1`$. Correct.

**Exam level** (the lab comparator from AV3 p5). Two 2-bit numbers $`A = A_1A_0`$ and $`B = B_1B_0`$. The output f must be 1 when A > B. Use one MUX 8/1 with the address $`A_1, A_0, B_1`$.

Step 1. Four variables, three address inputs. So $`B_0`$ is left over, and each data input will be 0, 1, $`B_0`$ or $`\overline{B_0}`$.

Step 2. Go through the eight addresses. For each one ask: is A > B when $`B_0 = 0`$, and when $`B_0 = 1`$?

| Address $`A_1A_0B_1`$ | A | B if $`B_0=0`$ | B if $`B_0=1`$ | f for $`B_0=0`$ | f for $`B_0=1`$ | Data input |
|---|---|---|---|---|---|---|
| 000 | 0 | 0 | 1 | 0 | 0 | $`D_0 = 0`$ |
| 001 | 0 | 2 | 3 | 0 | 0 | $`D_1 = 0`$ |
| 010 | 1 | 0 | 1 | 1 | 0 | $`D_2 = \overline{B_0}`$ |
| 011 | 1 | 2 | 3 | 0 | 0 | $`D_3 = 0`$ |
| 100 | 2 | 0 | 1 | 1 | 1 | $`D_4 = 1`$ |
| 101 | 2 | 2 | 3 | 0 | 0 | $`D_5 = 0`$ |
| 110 | 3 | 0 | 1 | 1 | 1 | $`D_6 = 1`$ |
| 111 | 3 | 2 | 3 | 1 | 0 | $`D_7 = \overline{B_0}`$ |

Step 3. Draw it: address $`A_1`$ (left), $`A_0`$, $`B_1`$. Data from top to bottom: 0, 0, $`\overline{B_0}`$, 0, 1, 0, 1, $`\overline{B_0}`$. The same circuit is drawn on AV5 p8.

Step 4. Compare with gates. The K-map of the same function, with the groups 8, 9, 12, 13, then 12, 14, then 4, 12:

| B1B0 \ A1A0 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 0 | 1 | 1 | 1 |
| **01** | 0 | 0 | 1 | 1 |
| **11** | 0 | 0 | 0 | 0 |
| **10** | 0 | 0 | 1 | 0 |

```math
f_{MDNO} = A_1\overline{B_1} + A_1A_0\overline{B_0} + A_0\overline{B_1}\,\overline{B_0}
```

With NAND that is 4 gates and 11 inputs, pair {11, 4}. The MUX does it with one chip and one inverter.

Step 5. Check one case: A = 3, B = 2, so $`A_1A_0B_1B_0 = 1110`$. The address is 111, $`D_7 = \overline{0} = 1`$. And 3 > 2 is true.

### Your turn

1. A MUX 4/1 has the address $`x_1`$ (left), $`x_2`$ and the data $`D_0 = 0`$, $`D_1 = x_3`$, $`D_2 = 1`$, $`D_3 = \overline{x_3}`$. Write f as a sum of minterms and as MDNO.
2. Realise $`f(x_1,x_2,x_3) = \sum 0, 3, 6`$ with a decoder 3/8 a) with normal outputs, b) with negated outputs.
3. Build a full adder from two MUX 4/1 with the address $`A_i, B_i`$.

<details>
<summary>Answers</summary>

1. Address 01 gives $`x_3`$: row 3. Address 10 gives 1: rows 4 and 5. Address 11 gives $`\overline{x_3}`$: row 6. So $`f = \sum 3, 4, 5, 6`$.

   MDNO $`= \overline{x_1}x_2x_3 + x_1\overline{x_2} + x_1\overline{x_3}`$.

2. a) One 3-input OR: $`f = y_0 + y_3 + y_6`$.

   b) One 3-input NAND on the same three outputs, because $`\overline{\overline{y_0} \cdot \overline{y_3} \cdot \overline{y_6}} = y_0 + y_3 + y_6`$. Or a 5-input AND on the negated outputs of the zeros 1, 2, 4, 5, 7.

3. Read the full adder table in pairs and compare with $`C_{i-1}`$.

   Sum: $`D_0 = C_{i-1}`$, $`D_1 = \overline{C_{i-1}}`$, $`D_2 = \overline{C_{i-1}}`$, $`D_3 = C_{i-1}`$.

   Carry: $`D_0 = 0`$, $`D_1 = C_{i-1}`$, $`D_2 = C_{i-1}`$, $`D_3 = 1`$.

</details>

### Stuck?

- **Address bits swapped.** Write next to the drawing which address input is the more important one. If you swap them, $`D_1`$ and $`D_2`$ change places. On the drawing of the real chip 74HC151 (AV3 p5) the order is the other way round: $`S_0`$, the least important one, is on the left.
- **MUX or demultiplexer?** Many inputs and one output is a MUX. One input and many outputs is a demultiplexer. A demultiplexer gives you only products, so you still need an OR.
- **Function given with $`\prod`$.** The Zbirka counts maxterms backwards: $`M_i`$ puts the 0 in row $`2^n - 1 - i`$. In problem 2.7 that turns $`\prod 1, 3, 4, 5, 7`$ into $`\sum 1, 5, 7`$.
- **Minimising when you don't need to.** If all variables fit on the address of the MUX or decoder, the truth table is enough. Minimise only for gates, or when you have to save blocks.

### Done when

You can take a truth table with three variables and realise it in three ways (MUX 8/1, MUX 4/1, decoder with OR) in 10 minutes, and write the full adder table without looking.

### Next

**Look first (10 min):** [lecture 4](<../originals/Digitalne strukture/1 Predavanja/4 Kombinacijska vezja.pdf>) p5-12 (encoder, decoder), p14-18 (MUX, and how to realise a function with it, p18 is the important one), p24-26 (demultiplexer), p28-31 (comparators, adders), p35-36 (subtraction). [AV3](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV3 - Multipleksor, dekodirnik.pdf>) p2-3.

**Learn** ([Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>), and AV3):

| Problem | Page | Minutes | What it teaches |
|---|---|---|---|
| 2.1 | Zbirka p43-44 | 8 | priority encoder, a table with "0 ali 1" |
| 2.2 | Zbirka p44-45 | 5 | decoder 2/4 |
| 2.4 | Zbirka p48-50 | 6 | MUX 2/1 and demultiplexer 1/2 from gates |
| 2.5 | Zbirka p50 | 6 | reading the output of a MUX |
| AV3 task 6 | AV3 p10-11 | 8 | the same function with MUX 8/1 and 4/1 |
| AV3 task 7 | AV3 p12 | 8 | two MUX in a row |
| 2.7 | Zbirka p51-52 | 8 | demultiplexer and OR |
| 2.10 | Zbirka p57-58 | 12 | full adder with NAND, three in a row |
| 2.13 | Zbirka p61 | 4 | equal numbers with NXOR |
| 2.14 | Zbirka p62-63 | 15 | one task with NAND and with MUX 8/1 |

Careful with 2.7: the text on p52 says that $`x_3`$ goes to the address input ("naslovni vhod"). The drawing below it is right: $`x_3`$ is on the **data** input, $`x_1`$ and $`x_2`$ are the address.

**Test** (no notes): D2.2 (Zbirka p72, 4 min), D2.6 (p73, 5 min), 2.11 (p58-59, 12 min), [AV4](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV4 - Naloge 11-13 (kombinacijska vezja).pdf>) task 12 (p2, 8 min).

AV3 and AV4 have no printed solutions, so here are mine:

<details>
<summary>Answers to AV3 tasks 6, 7 and AV4 tasks 11, 12</summary>

**AV3 task 6.** $`\sum 1,2,3,4`$. a) Address $`x_1x_2x_3`$, data 0, 1, 1, 1, 1, 0, 0, 0. b) Address $`x_1x_2`$: $`D_0 = x_3`$, $`D_1 = 1`$, $`D_2 = \overline{x_3}`$, $`D_3 = 0`$.

**AV3 task 7.** The left address input of the first MUX is fixed at 1, so only $`D_2 = x_4`$ and $`D_3 = x_1`$ can come through: $`A = \overline{x_3}x_4 + x_3x_1`$. The second MUX gives $`f = \overline{x_2}A + x_2x_4`$. That is $`\sum 1, 5, 7, 9, 10, 11, 13, 15`$, and the map gives MDNO $`= x_2x_4 + \overline{x_3}x_4 + x_1\overline{x_2}x_3`$.

**AV4 task 12.** Prime digits are 2, 3, 5, 7. The codes 10 to 15 are X. MDNO $`= \overline{x_2}x_3 + x_2x_4`$, three NAND gates, pair {6, 3}. MKNO $`= (x_2+x_3)(\overline{x_2}+x_4)`$ also has {6, 3}, so NOR is just as good.

**AV4 task 11.** $`A = x_1x_3`$, $`C = \overline{x_4} + \overline{x_1}`$, $`B = x_3C`$, $`f = \overline{x_2}A + x_2B`$. That is $`\sum 6, 7, 10, 11, 14`$. With the address $`x_1x_2x_3`$ the data inputs are 0, 0, 0, 1, 0, 1, 0, $`\overline{x_4}`$.

</details>

**Spare, easy first:** D2.3 (p72), D2.12 (p76), D2.1 (p71), 2.3 (p45-47, don't cares and the 7-segment display), D2.7 (p73-74), D2.5 (p73), D2.9 (p74), 2.9 (p54-55), 2.12 (p59-60), AV4 task 11 (p1), D2.10 (p75), 2.8 (p52-53), D2.8 (p74, hard), D2.4 (p72, looking up chips).

---

## L5 · Programmable logic and hazards

*Sat 30 Jan, 09:00-12:00*

Plan for the block: programmable logic 60 minutes, hazards 120 minutes.

### In one sentence

**Programmable logic** is one chip full of AND and OR gates where you choose the connections yourself, so you don't wire ten small chips. A **hazard** is a short wrong pulse on the output, which appears because real gates need time to react.

### Words

| English | Slovenian exam term | Meaning |
|---|---|---|
| programmable logic | **programirljivo vezje** | a chip whose inner connections you choose |
| AND array | **matrika (polje) AND, dekodirnik** | the part that makes the products |
| OR array | **matrika (polje) OR, kodirnik** | the part that adds products into outputs |
| PROM | **programirljivi bralni pomnilnik** | AND fixed, OR programmable |
| PAL | **programirljivo logično polje** | AND programmable, OR fixed |
| PLA | **programirljiva logična mreža** | both programmable |
| product term | **konjunkcija** | variables joined with AND, for example $`x_1\overline{x_2}`$ |
| address | **naslov** | the input bits that choose one row of a PROM |
| gate delay | **zakasnitev** ($`\Delta t`$) | time from an input change to the output change, in nanoseconds (ns) |
| timing diagram | **časovni diagram** | drawing of signals over time |
| static hazard | **statični hazard** | the output should stay the same but blinks |
| dynamic hazard | **dinamični hazard** | the output should change once but changes three times or more |

### The idea

#### Part 1: PROM, PAL, PLA

Every function can be written as a sum of products (lesson L3). So a chip with a field of AND gates, followed by a field of OR gates, can make any function if it is big enough.

```mermaid
flowchart LR
    I["inputs and their negations"] --> A["AND array: makes products"] --> O["OR array: adds products"] --> F["outputs f1, f2, f3"]
```

The three types differ only in **which array you may program**:

| Chip | AND array | OR array | What you do first |
|---|---|---|---|
| PROM | fixed: makes **all** minterms | programmable | write the truth table, don't minimise |
| PAL | programmable | fixed: each product belongs to one output | minimise each function alone |
| PLA | programmable | programmable | minimise and look for **shared** products |

In the PAL and PLA drawings of the Zbirka (p68) **×** is a programmed connection and **•** is a fixed one. Lecture 5 draws it differently: a full dot is a connection, an empty circle is a place that you can program but that is not connected.

How to read the sizes:

- **PROM 8×4**: 8 rows (words), 4 output bits. 8 rows means 3 address inputs, because $`2^3 = 8`$.
- **PAL 4×6×3** and **PLA 4×3×3**: inputs × AND gates × outputs.

#### Part 2: why a hazard happens

Take $`f = x + \overline{x}`$. On paper this is always 1. In a real circuit $`\overline{x}`$ comes out of an inverter, so it is late by one gate delay $`\Delta t`$. When x falls from 1 to 0, there is a moment when x is already 0 and $`\overline{x}`$ is not yet 1. The OR gate sees 0 and 0, and its output drops to 0 for a moment.

The same thing happens inside bigger circuits. Two AND gates take turns holding the output at 1. If the first one lets go before the second one grabs, the output falls for a moment.

**In the K-map:** each group is one AND gate. If two 1s are neighbours but **no single group contains both**, moving between them means one gate hands over to another. That is the hazard. The fix is an extra group that covers both squares. That gate stays at 1 during the whole change.

| | AND-OR (also NAND-NAND) | OR-AND (also NOR-NOR) |
|---|---|---|
| form | sum of products | product of sums |
| look at | neighbouring **1s** | neighbouring **0s** |
| output should be | 1, blinks to 0 | 0, blinks to 1 |
| dangerous change (equal delays, x direct and through one inverter) | x goes **1 → 0** | x goes **0 → 1** |
| fix | add a product (AND gate) | add a sum (OR gate) |

**Dynamic hazard, in brief.** The output should change once, for example 1 → 0, but goes 1 → 0 → 1 → 0. It needs one input that reaches the output by at least three paths of different length, so it comes from circuits with many levels. The fix: multiply the function out and build it in two levels. Then check that two-level circuit for static hazards too.

### Do it with me

#### Example 1, very easy: read a PLA

Crosses in a PLA with two inputs:

| AND gate | x1 | not x1 | x2 | not x2 | f1 | f2 |
|---|---|---|---|---|---|---|
| A | × | | | × | × | |
| B | | × | × | | × | |
| C | × | | × | | | × |

1. Read each row on the left. Crosses in one row are joined with AND: $`A = x_1\overline{x_2}`$, $`B = \overline{x_1}x_2`$, $`C = x_1x_2`$.
2. Read each output column. Crosses in one column are joined with OR: $`f_1 = A + B = x_1\overline{x_2} + \overline{x_1}x_2`$ and $`f_2 = C = x_1x_2`$.
3. Name it: $`f_1`$ is XOR and $`f_2`$ is AND, so this is a half adder (lesson L4).

Size: 2 inputs, 3 AND gates, 2 outputs, so PLA 2×3×2.

#### Example 2, exam level: three functions in PROM, PAL and PLA

Modelled on Naloga 2.16 (Zbirka p66-68), with my own functions:

$`f_1 = \sum(1,3,6,7)`$, $`f_2 = \sum(0,1,3)`$, $`f_3 = \sum(0,1,6,7)`$

**Step 1: K-maps.** Put a 1 in every listed square. The number of a square is the binary number x1x2x3.

f1:

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 1 | 0 |
| **1** | 1 | 1 | 1 | 0 |

f2:

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 0 | 0 | 0 |
| **1** | 1 | 1 | 0 | 0 |

f3:

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 0 | 1 | 0 |
| **1** | 1 | 0 | 1 | 0 |

**Step 2: groups.**

```math
f_1 = \overline{x_1}x_3 + x_1x_2 \qquad f_2 = \overline{x_1}\,\overline{x_2} + \overline{x_1}x_3 \qquad f_3 = \overline{x_1}\,\overline{x_2} + x_1x_2
```

**Step 3: count products.** There are 2 + 2 + 2 = 6 in total, but only 3 different ones: $`\overline{x_1}\,\overline{x_2}`$, $`\overline{x_1}x_3`$ and $`x_1x_2`$.

- **PAL:** the OR array is fixed, so an AND gate can't serve two outputs. You need all 6: **PAL 3×6×3**.
- **PLA:** you make each product once and use it again: **PLA 3×3×3**.

**Step 4: the PLA table.**

| AND gate | x1 | not x1 | x2 | not x2 | x3 | not x3 | f1 | f2 | f3 |
|---|---|---|---|---|---|---|---|---|---|
| $`\overline{x_1}\,\overline{x_2}`$ | | × | | × | | | | × | × |
| $`\overline{x_1}x_3`$ | | × | | | × | | × | × | |
| $`x_1x_2`$ | × | | × | | | | × | | × |

**Step 5: the PROM.** No minimising. The address is x1x2x3 and each row stores f1f2f3. Three inputs give 8 rows, three outputs give 3 bits: **PROM 8×3**.

| Address x1x2x3 | f1 | f2 | f3 |
|---|---|---|---|
| 000 | 0 | 1 | 1 |
| 001 | 1 | 1 | 1 |
| 010 | 0 | 0 | 0 |
| 011 | 1 | 1 | 0 |
| 100 | 0 | 0 | 0 |
| 101 | 0 | 0 | 0 |
| 110 | 1 | 0 | 1 |
| 111 | 1 | 0 | 1 |

Every 1 in this table is one connection in the OR array.

#### Example 3, exam level: find, show and remove a static hazard

The function from AV5 p9-11: $`f(x_1,x_2,x_3) = \sum(0,2,3,7)`$. AV5 asks at which input change the hazard appears. Here is the whole answer.

**Step 1: K-map and minimal form.**

| x3 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 1 | 0 | 0 |
| **1** | 0 | 1 | 1 | 0 |

The top pair (000 and 010) gives $`A = \overline{x_1}\,\overline{x_3}`$. The bottom pair (011 and 111) gives $`B = x_2x_3`$. So $`f = \overline{x_1}\,\overline{x_3} + x_2x_3`$.

**Step 2: look for neighbouring 1s without a common group.** Squares 010 and 011 are one above the other. 010 is only in A, 011 is only in B. So there is a hazard between them. There $`x_1 = 0`$ and $`x_2 = 1`$ stay, only $`x_3`$ changes. In an AND-OR circuit the dangerous direction is $`x_3`$: 1 → 0, so the inputs go from **011 to 010**.

**Step 3: timing diagram.** Every gate has the same delay $`\Delta t`$. The rule for each column: a gate output now = its function of the inputs **one column earlier**. The input $`x_3`$ falls at time 0.

| Signal | before | 0 | 1Δt | 2Δt | 3Δt | 4Δt |
|---|---|---|---|---|---|---|
| $`x_3`$ | 1 | 0 | 0 | 0 | 0 | 0 |
| $`\overline{x_3}`$ (inverter) | 0 | 0 | 1 | 1 | 1 | 1 |
| $`B = x_2x_3`$ | 1 | 1 | 0 | 0 | 0 | 0 |
| $`A = \overline{x_1}\,\overline{x_3}`$ | 0 | 0 | 0 | 1 | 1 | 1 |
| $`f = A + B`$ | 1 | 1 | 1 | **0** | 1 | 1 |

B lets go at 1Δt, but A grabs only at 2Δt, because its signal had to go through the inverter first. Between them both are 0. The OR gate shows this one delay later, so f is 0 from 2Δt to 3Δt.

```text
x3      ‾‾‾‾|____________________
not x3  ________|‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾
B       ‾‾‾‾‾‾‾‾|________________
A       ____________|‾‾‾‾‾‾‾‾‾‾‾‾
f       ‾‾‾‾‾‾‾‾‾‾‾‾|____|‾‾‾‾‾‾‾     <- hazard
            0   1Δt 2Δt  3Δt
```

**Step 4: fix it.** Add the group that holds both squares, 010 and 011. It is $`\overline{x_1}x_2`$:

```math
f = \overline{x_1}\,\overline{x_3} + x_2x_3 + \overline{x_1}x_2
```

During the change $`x_1 = 0`$ and $`x_2 = 1`$, so the new gate gives 1 the whole time and f can't fall. The function is no longer minimal. That is the price, and it is correct.

#### Example 4: the same function as OR-AND

Now group the **zeros** of the same K-map: 001, 101, 100, 110.

- Zeros 100 and 110 have $`x_1 = 1, x_3 = 0`$. The sum that is 0 there is $`P = \overline{x_1} + x_3`$.
- Zeros 001 and 101 have $`x_2 = 0, x_3 = 1`$. The sum that is 0 there is $`R = x_2 + \overline{x_3}`$.

So $`f = (\overline{x_1} + x_3)(x_2 + \overline{x_3})`$. The zeros 100 and 101 are neighbours without a common group, so there is a hazard between them. In OR-AND the dangerous direction is 0 → 1, so the inputs go from 100 to 101.

| Signal | before | 0 | 1Δt | 2Δt | 3Δt |
|---|---|---|---|---|---|
| $`x_3`$ | 0 | 1 | 1 | 1 | 1 |
| $`\overline{x_3}`$ | 1 | 1 | 0 | 0 | 0 |
| $`P`$ | 0 | 0 | 1 | 1 | 1 |
| $`R`$ | 1 | 1 | 1 | 0 | 0 |
| $`f = PR`$ | 0 | 0 | 0 | **1** | 0 |

The fix is the sum that is 0 in both squares ($`x_1 = 1, x_2 = 0`$): add the factor $`(\overline{x_1} + x_2)`$.

### Your turn

1. In the PLA from example 2, set x1x2x3 = 011. Which AND gates give 1 and what is f1f2f3?
2. Find the hazard in $`f = (x_1 + x_2)(\overline{x_2} + x_3)`$ and fix it. At which input change does it appear?
3. A function of four variables has this K-map. Write the minimal sum of products, find the hazard and fix it.

| x3x4 \ x1x2 | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 1 | 0 | 0 |
| **01** | 1 | 1 | 0 | 0 |
| **11** | 0 | 1 | 1 | 0 |
| **10** | 0 | 0 | 0 | 0 |

<details>
<summary>Answers</summary>

1. Only $`\overline{x_1}x_3`$ gives 1. It has crosses at f1 and f2, so f1f2f3 = **110**. The PROM row 011 says the same.
2. This is OR-AND, so look at the zeros: 000 and 001 from the first factor, 010 and 110 from the second. Zeros 000 and 010 are neighbours without a common group. There $`x_1 = 0`$ and $`x_3 = 0`$, so add $`(x_1 + x_3)`$. The blink to 1 comes when $`x_2`$ goes 0 → 1, from 000 to 010.
3. The square of four gives $`\overline{x_1}\,\overline{x_3}`$, the pair in row 11 gives $`x_2x_3x_4`$. Neighbours without a common group: 0101 and 0111. There $`x_1 = 0, x_2 = 1, x_4 = 1`$, so $`f = \overline{x_1}\,\overline{x_3} + x_2x_3x_4 + \overline{x_1}x_2x_4`$. The inputs go from 0111 to 0101 ($`x_3`$ falls).

</details>

### Stuck?

- **PAL or PLA?** In a PA**L** the OR part is **l**ocked. In a PLA both parts are free.
- **Sharing in a PAL.** If a product is in two functions, a PAL makes it twice. Only a PLA (and a PROM, with its minterms) can share.
- **Forgetting the edges of the K-map.** The left and right columns are neighbours, and so are the top and bottom rows. Hazards hide there.
- **Everything moves at once in the timing diagram.** Fill one column at a time and look only at the column before it.

### Done when

You can take any two-level function, mark all hazard places in its K-map, write the extra terms, and draw one blink with the delays, without notes.

### Next

Read first (15 min): [Lecture 5](<../originals/Digitalne strukture/1 Predavanja/5 Programirljiva kombinacijska vezja.pdf>) p8-11 (PROM), p18-20 (PLA), p22-24 (PAL). [Lecture 3](<../originals/Digitalne strukture/1 Predavanja/3 Preklopne funkcije in logična vrata.pdf>) p40-45 (hazards). Skip Lecture 5 p12-17, memory technology, unless you have time.

**Learn** (cover the solution, do one step, uncover):

| Problem | Where | Minutes | What it trains |
|---|---|---|---|
| 2.15 | Zbirka p65-66 | 12 | PROM from a table |
| 2.16 | Zbirka p66-68 | 18 | PAL against PLA |
| 3.1 | Zbirka p80-81 | 5 | the simplest hazard |
| 3.3 | Zbirka p82-83 | 15 | timing diagram |
| 3.6 | Zbirka p87-88 | 15 | K-map method |
| 3.8 | Zbirka p90 | 12 | hazards between zeros |
| Task 14 | [AV5](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV5 - Statični hazard.pdf>) p12-13 | 15 | find, fix, draw, both forms |

Careful with 2.15: the rows in the drawing on p66 follow the order of the table on p65 (numbers 0 to 7), not the order of the addresses. The third row in the drawing belongs to address 011, not 010.

**Test** (no notes):

| Problem | Where | Minutes |
|---|---|---|
| D2.13 | Zbirka p76 | 5 |
| D2.14 | Zbirka p77 | 10 |
| D3.4 | Zbirka p92-93 | 10 |

In D2.14 the sign ≥ between variables compares them as numbers: $`x_2 \geq (x_1 \equiv x_3)`$ is false only when $`x_2 = 0`$ and $`x_1 \equiv x_3`$ is 1.

**Spare:** task 15 (AV5 p14, 10 min) and D3.2 (Zbirka p92, 8 min) first, then 3.4 (Zbirka p83-84), 3.5 (p85-86), D3.1 (p91), D3.3 (p92), D3.6 (p94-95), 2.17 (p69-70, hard), 3.2 (p81, looking up delays), and tasks 12 and 13 in the [VHDL lecture](<../originals/Digitalne strukture/1 Predavanja/Načrtovanje in realizacija digitalnih vezij z VHDL-om in FPGA-ji.pdf>) (p19-22).

AV5 has no written solutions for tasks 14 and 15, only a small timing diagram for 14b. Check yours here:

<details>
<summary>Answers to AV5 tasks 14 and 15</summary>

- **14a:** $`f = x_1x_2 + \overline{x_1}x_3`$. Hazard from 111 to 011. Add $`x_2x_3`$.
- **14b:** $`f = (x_1 + x_3)(\overline{x_1} + x_2)`$. Hazard from 000 to 100. Add the factor $`(x_2 + x_3)`$.
- **15:** $`f = x_1x_3 + \overline{x_1}x_4 + \overline{x_2}\,\overline{x_3}\,\overline{x_4}`$. Add three terms: $`x_3x_4`$, $`\overline{x_1}\,\overline{x_2}\,\overline{x_3}`$ and $`x_1\overline{x_2}\,\overline{x_4}`$.

</details>

---

## L6 · Latches and flip-flops

*Sat 30 Jan, 14:00-17:00*

### In one sentence

A **memory cell** (latch or flip-flop) is a small circuit that remembers one bit. Without it a circuit can't count, wait for a code or know what happened before.

### Words

| English | Slovenian exam term | Meaning |
|---|---|---|
| sequential circuit | **sekvenčno vezje** | the output depends on the inputs and on the past |
| memory cell | **spominska celica** | stores one bit, called Q |
| feedback | **povratna vezava** | an output goes back to an input |
| latch | **zapah** | listens during the whole time the clock is 1 |
| flip-flop | **flip-flop** | listens only at the clock edge |
| clock | **ura** (CLK or C) | a signal that jumps 0, 1, 0, 1 and gives the rhythm |
| rising edge | **pozitivna (naraščajoča) fronta** | the moment when the clock goes 0 → 1 |
| triggering | **proženje** | what makes the cell take new data: level (static) or edge (dynamic) |
| state | **stanje** | what the memory holds now |
| characteristic table, equation | **karakteristična tabela, enačba** | inputs and Q now → Q next |
| excitation table | **vzbujalna tabela** | wanted change of Q → which inputs you need |
| register | **register** | several D cells with one clock, stores a word |

Two symbols for the whole lesson:

- $`Q(n)`$ = what the cell holds **now**.
- $`Q(n+1)`$ = what it holds **after the next clock edge**.

### The idea

#### Memory is a loop

Put two inverters in a ring. If Q is 1, the first gives 0, the second gives 1 again, and that 1 comes back to the start. The value keeps itself alive. But you can't write anything into it. So replace the inverters with NOR gates, because each has one free input:

| Gate | Inputs | Output |
|---|---|---|
| NOR 1 | R, $`\overline{Q}`$ | Q |
| NOR 2 | S, Q | $`\overline{Q}`$ |

This is the **SR latch**. S means set (write 1), R means reset (write 0). A NOR gate gives 1 only when both inputs are 0. So with S = 1, R = 0: NOR 2 gives $`\overline{Q}=0`$, NOR 1 now sees 0 and 0 and gives Q = 1. Let S go back to 0: nothing changes, because Q = 1 still holds NOR 2 at 0. That is the memory.

| S | R | Q next | What it does |
|---|---|---|---|
| 0 | 0 | Q | keeps |
| 0 | 1 | 0 | resets |
| 1 | 0 | 1 | sets |
| 1 | 1 | forbidden | both outputs become equal, and when S and R drop together you can't predict Q |

You can build the same latch from NAND gates. In the last row the NOR version shows 0 and 0, the NAND version 1 and 1 (Zbirka p99-100). Both are forbidden: always keep $`S \cdot R = 0`$.

In practice S and R first go through two more gates with a third input C (the clock). Then they reach the latch only while C = 1. While C = 0 the latch keeps its value.

#### Level or edge

- **Latch:** the door is open all the time while C = 1. Every change of the input goes through.
- **Flip-flop:** takes a photo at the rising edge. Before and after it is blind.

In the symbol, a plain **C** means latch and a **small triangle** at C means flip-flop. Look for the triangle first in every exam question.

Counters and state machines need flip-flops. There Q goes back through gates to the input. With an open latch the new Q would run around the loop several times in one clock pulse. With a flip-flop you get exactly one step per clock.

#### The four cells

| Cell | In words | Characteristic equation |
|---|---|---|
| **D** | next Q is D | $`Q(n+1) = D`$ |
| **T** | T = 1 flips, T = 0 keeps | $`Q(n+1) = T \oplus Q(n)`$ |
| **JK** | J sets, K resets, both flip | $`Q(n+1) = J\,\overline{Q(n)} + \overline{K}\,Q(n)`$ |
| **SR** | S sets, R resets, both forbidden | $`Q(n+1) = S + \overline{R}\,Q(n)`$ |

$`\oplus`$ is XOR: 1 when the two values are different. In this course T and JK exist only as flip-flops, D as both, SR only as a latch (AV7 p6-7).

#### Two tables, two directions

This is the point most people mix up.

| You have | You want | Use |
|---|---|---|
| a finished circuit (**analiza**) | what it does | **characteristic** equation: inputs → Q(n+1) |
| a wanted behaviour (**sinteza**) | the circuit | **excitation** table: Q(n) → Q(n+1) gives the inputs |

Excitation table of all four cells. **X** means any value, 0 or 1. Learn this one by heart:

| Q(n) → Q(n+1) | D | T | J K | S R |
|---|---|---|---|---|
| 0 → 0 | 0 | 0 | 0 X | 0 X |
| 0 → 1 | 1 | 1 | 1 X | 1 0 |
| 1 → 0 | 0 | 1 | X 1 | 0 1 |
| 1 → 1 | 1 | 0 | X 0 | X 0 |

You don't have to memorise it blindly:

- D copies Q(n+1).
- T is 1 when the bit changes.
- JK at 0 → 1: you can set it (J K = 1 0) or flip it (1 1). J must be 1, K doesn't matter, so **1 X**.
- JK at 1 → 0: reset (0 1) or flip (1 1). K must be 1, J doesn't matter, so **X 1**.

#### Registers, in brief

Take several D flip-flops and give them the same clock. Each stores one bit, so four of them store a 4-bit number. That is a **register**. If the output of each cell goes to the D of the next one, the bits move one place at every clock: a **shift register** (**pomikalni register**).

### Do it with me

#### Example 1, very easy: latch D against flip-flop D

Time is cut into 16 equal pieces. Both cells get the same CLK and D and start with Q = 0.

| Piece | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CLK | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| D | 0 | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |
| Q latch | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| Q flip-flop | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |

**Latch:** first mark the pieces with CLK = 1: 3-5, 8-10, 13-15. There copy D. Everywhere else carry the last value on.

**Flip-flop:** first mark the rising edges: the start of pieces 3, 8 and 13. Read D only there: 1, 0, 1. Hold each value until the next edge.

Look at piece 9: D jumps to 1 while CLK is 1. The latch shows it, the flip-flop doesn't.

#### Example 2, exam level: analyse a circuit with one T flip-flop

AV7 p17-23, task 22. Inputs X1 and X2, output f. Read the circuit from the drawing:

| Element | Inputs | Output |
|---|---|---|
| AND | X2, $`\overline{Q}`$ | P |
| OR | X1, P | T |
| T flip-flop | T, CLK (with triangle) | Q, $`\overline{Q}`$ |
| wire | Q | f |

**Step 1: how many states?** One cell, so $`2^1 = 2`$ states. Name them S0 (Q = 0) and S1 (Q = 1).

**Step 2: input equation of the cell**, read from the gates:

```math
T = X_1 + X_2\,\overline{Q}
```

**Step 3: characteristic equation of the cell:** $`Q(n+1) = T \oplus Q(n)`$. When T = 1, Q flips.

**Step 4: table.** Write all combinations of X1, X2 and Q(n). First calculate T, then Q(n+1).

| X1 | X2 | Q(n) | T | Q(n+1) | How |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | keeps |
| 0 | 0 | 1 | 0 | 1 | keeps |
| 0 | 1 | 0 | 1 | 1 | X2 = 1 and not Q = 1, flips |
| 0 | 1 | 1 | 0 | 1 | not Q = 0, keeps |
| 1 | 0 | 0 | 1 | 1 | X1 = 1, flips |
| 1 | 0 | 1 | 1 | 0 | X1 = 1, flips |
| 1 | 1 | 0 | 1 | 1 | flips |
| 1 | 1 | 1 | 1 | 0 | flips |

**Step 5: state table** (**tabela prehajanja stanj**). The same data, one row per state:

| State now | X1X2 = 00 | 01 | 10 | 11 | f |
|---|---|---|---|---|---|
| **S0** | S0 | S1 | S1 | S1 | 0 |
| **S1** | S1 | S1 | S0 | S0 | 1 |

**Step 6: state diagram** (**diagram stanj**). Each entry of the table is one arrow. The label is X1X2.

```mermaid
stateDiagram-v2
    S0: S0, f = 0
    S1: S1, f = 1
    S0 --> S0: 00
    S0 --> S1: 01, 10, 11
    S1 --> S1: 00, 01
    S1 --> S0: 10, 11
```

The output f is just Q, so it depends only on the state. Such a circuit is called a **Moore** machine. More about that in lesson L8.

**Check:** the labels on the arrows that leave one state must contain all four combinations exactly once. S0: 00 and 01, 10, 11. S1: 00, 01 and 10, 11. Correct.

These six steps work for every circuit with flip-flops. Two cells only make the table longer (D4.5).

### Your turn

1. A JK flip-flop starts with Q = 0. At six clock edges JK is: 10, 00, 11, 11, 01, 11. What is Q after each edge?
2. Q should go 0, 1, 1, 0, 0, 1. Write D, T and JK for each of the five steps.
3. One D flip-flop has the input $`D = X_1\overline{Q} + \overline{X_2}\,Q`$. Make the table for all X1, X2, Q(n). Which known cell behaves like this?

<details>
<summary>Answers</summary>

1. Q = **1, 1, 0, 1, 0, 1**. (set, keep, flip, flip, reset, flip)
2. Compare Q before and after each step:

| Step | D | T | J K |
|---|---|---|---|
| 0 → 1 | 1 | 1 | 1 X |
| 1 → 1 | 1 | 0 | X 0 |
| 1 → 0 | 0 | 1 | X 1 |
| 0 → 0 | 0 | 0 | 0 X |
| 0 → 1 | 1 | 1 | 1 X |

3. For a D cell Q(n+1) = D:

| X1 | X2 | Q(n) | Q(n+1) |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |

Keep, reset, set, flip: this is a **JK** flip-flop with J = X1 and K = X2. The equation is the same as the JK characteristic equation.

</details>

### Stuck?

- **Missing the triangle.** No triangle at C = latch, and Q follows D for the whole pulse. Check this before you draw.
- **Using the new Q in the same row.** T and JK use the **old** Q(n). All cells in a circuit read their inputs at the same moment, then all change together.
- **Excitation table in analysis.** If you have the circuit, you need the characteristic equation. X never appears in an analysis table.
- **Q or $`\overline{Q}`$?** Look where the feedback wire starts. In task 22 it is $`\overline{Q}`$. One missed circle changes the whole table.

### Done when

You can write the excitation table of D, T and JK from memory in 2 minutes, and turn a circuit with one flip-flop into a state diagram without notes.

### Next

Read first (25 min): Zbirka p98-104 (all cells, one per page), AV7 p4-9 (the best summary). Lecture 7 p5-8 (memory loop), p25-27 (latch against flip-flop), p31-33 (T and JK), p40 (registers). Skip Lecture 7 p35-39, switch bounce.

**Learn:**

| Problem | Where | Minutes | What it trains |
|---|---|---|---|
| Task 19 | AV7 p10-11 | 5 | recognise a cell from its diagram |
| Task 20 | AV7 p12-13 | 5 | characteristic equation |
| Task 21 | AV7 p14-15 | 10 | latch against flip-flop |
| 4.1 | Zbirka p106-107 | 20 | the same with D latch, D flip-flop, SR latch |
| Task 22 | AV7 p17-23 | 25 | whole analysis, now without this lesson |

After task 22 look at AV7 p24-25: the same circuit with a D cell needs more gates.

**Test** (no notes):

| Problem | Where | Minutes |
|---|---|---|
| D4.5 | Zbirka p144-145 | 25 |

**Spare:** 4.2 (Zbirka p107-108, looking up chips), D4.10 (p148-150, a shift register with mistakes in it, 30 min). In D4.10 the second cell has its S input tied to ground, so Q2 is always 1. The first solution table uses Q2 = 1 in every row, even where the column Q2(n) says 0.

---

## L7 · Counters, and building a circuit from a state diagram

*Sun 31 Jan, 09:00-12:00*

### In one sentence

A counter is a circuit that steps through a fixed list of numbers, one step per clock pulse, and the way you design it is the same seven-step recipe you use for every circuit with memory.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| sequential circuit | **sekvenčno vezje** | a circuit with memory: the output depends on the past too |
| state | **stanje** | what the circuit remembers right now |
| present / next state | **sedanje / naslednje stanje** | before and after the clock edge, written $`Q(n)`$ and $`Q(n+1)`$ |
| state variable | **spremenljivka stanja** | one remembered bit, the output $`Q`$ of one memory cell |
| memory cell | **spominska celica** | a flip-flop: D, T or JK (lesson L6) |
| state diagram | **diagram stanj** | circles (states) and arrows (steps) |
| state table | **tabela stanj** | the same information as the diagram, as a table |
| coding table | **kodirna tabela** | which bits stand for which state |
| excitation table | **vzbujalna tabela** | what you must put on the cell inputs to get the step you want |
| counter modulo N | **števec po modulu N** | counts 0, 1, ..., N-1 and starts again, so it has N states |
| count up / down | **šteje navzgor / navzdol** | 0, 1, 2, ... or ..., 2, 1, 0 |
| synchronous counter | **sinhronski števec** | all cells get the same clock |
| ripple counter | **serijski (ripple) števec** | the clock of each cell is the output of the cell before it |
| register | **register** | a row of cells that stores a few bits |

### The idea

**What is a state?** Think of the floor number in a lift. If you press "up", where you end up depends on the button and on the floor you are on now. The floor is the state. The circuit keeps it in flip-flops.

**How many flip-flops?** One flip-flop remembers one bit, so $`N`$ flip-flops can remember $`2^N`$ different states. Take the smallest $`N`$ with

```math
2^N \ge \text{number of states}
```

Three or four states need 2 cells, because $`2^2 = 4`$. Five to eight states need 3 cells, because $`2^3 = 8`$.

**What you actually design.** The flip-flops are ready-made. You design only the gates in front of them, and those gates are ordinary combinational logic (K-maps from L3).

```mermaid
flowchart LR
    X[input x] --> G["gates: YOU design this"]
    G -->|"D, T or J K"| F["flip-flops"]
    F -->|"state Q"| G
    F --> Y["output y"]
    C[CLK] --> F
```

**The recipe.** Same order every time. Write these seven names on your sheet.

| Step | Slovenian name | What you do |
|---|---|---|
| 1 | diagram stanj | draw a circle per state and the arrows between them |
| 2 | kodirna tabela | give each state its bits, normally $`S_0=00`$, $`S_1=01`$, $`S_2=10`$, ... |
| 3 | tabela stanj | for each state and each input: the next state and the output |
| 4 | vzbujalna tabela | write everything in bits and fill in D, T or J and K |
| 5 | Karnaughovi diagrami | one K-map for each cell input and for each output |
| 6 | enačbe | read the shortest equations |
| 7 | vezje | draw the gates and the cells, all with the same CLK |

**How to fill step 4.** Look at one bit: what is it now, $`Q(n)`$, and what must it become, $`Q(n+1)`$? Then read this table. Learn it by heart.

| $`Q(n)`$ | $`Q(n+1)`$ | D | T | J | K | In words |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | X | stay 0 |
| 0 | 1 | 1 | 1 | 1 | X | go up to 1 |
| 1 | 0 | 0 | 1 | X | 1 | go down to 0 |
| 1 | 1 | 1 | 0 | X | 0 | stay 1 |

- **D** is the next value. Copy the column $`Q(n+1)`$.
- **T** is 1 when the bit changes.
- **J** matters only when the bit is 0, **K** only when it is 1. The other one is X.

X means "doesn't matter, 0 or 1". In a K-map you may use an X as a 1 if it makes a group bigger.

**Unused states.** With 3 cells you have 8 codes. If you need only 6 states, two codes are never used. Their next state is X. At the end, put the unused codes into your equations and see where the circuit goes. It should find its own way back into the loop.

### Do it with me

#### Easy: count down modulo 4 with D cells

Task: 3, 2, 1, 0, 3, 2, ... one step per clock.

**1. Diagram.** Four states, no input, so one arrow out of each circle.

```mermaid
stateDiagram-v2
    direction LR
    S3 --> S2
    S2 --> S1
    S1 --> S0
    S0 --> S3
```

**2. Coding.** Four states, $`2^2=4`$, so 2 cells. $`S_0=00`$, $`S_1=01`$, $`S_2=10`$, $`S_3=11`$. $`Q_1`$ is the left bit (worth 2), $`Q_2`$ the right bit (worth 1).

**3. and 4. State table and excitation table in one.** Row 00 is the number 0. After 0 comes 3, which is 11. D is a copy of the next state.

| $`Q_1(n)`$ | $`Q_2(n)`$ | $`Q_1(n+1)`$ | $`Q_2(n+1)`$ | $`D_1`$ | $`D_2`$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 0 |

**5. and 6. Equations.** With two variables you can read them from the table.

- $`D_1`$ is 1 in rows 00 and 11, so when both bits are equal: $`D_1=\overline{Q_1}\,\overline{Q_2}+Q_1Q_2 = Q_1\equiv Q_2`$. The sign $`\equiv`$ gives 1 when both sides are equal. That is one NXOR gate.
- $`D_2`$ is 1 in rows 00 and 10, so when $`Q_2=0`$: $`D_2=\overline{Q_2}`$. No gate, the cell already has this output.

**7. Circuit.** One NXOR gate into $`D_1`$, the wire $`\overline{Q_2}`$ back into $`D_2`$, CLK to both cells.

**Check.** Start in 11: $`D_1=1`$, $`D_2=0`$, so next is 10. That is 3, then 2. Correct.

#### Exam level: count up modulo 6, with D, then T, then JK

My own task, modelled on [AV8](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV8 - Števci.pdf>) task 23 (modulo 3). Count 0, 1, 2, 3, 4, 5, 0, ... like the tens of seconds on a clock.

**1. Diagram.** Six circles in a ring: $`S_0 \to S_1 \to S_2 \to S_3 \to S_4 \to S_5 \to S_0`$.

**2. Coding.** $`2^2=4`$ is too few, $`2^3=8`$ is enough, so 3 cells. Natural binary: $`S_0=000`$ up to $`S_5=101`$. Codes 110 and 111 are unused.

**3. and 4. Excitation table.** D is the next state. T is 1 where the bit changes.

| $`Q_1Q_2Q_3`$ now | next | $`D_1`$ | $`D_2`$ | $`D_3`$ | $`T_1`$ | $`T_2`$ | $`T_3`$ |
|---|---|---|---|---|---|---|---|
| 000 | 001 | 0 | 0 | 1 | 0 | 0 | 1 |
| 001 | 010 | 0 | 1 | 0 | 0 | 1 | 1 |
| 010 | 011 | 0 | 1 | 1 | 0 | 0 | 1 |
| 011 | 100 | 1 | 0 | 0 | 1 | 1 | 1 |
| 100 | 101 | 1 | 0 | 1 | 0 | 0 | 1 |
| 101 | 000 | 0 | 0 | 0 | 1 | 0 | 1 |
| 110 | XXX | X | X | X | X | X | X |
| 111 | XXX | X | X | X | X | X | X |

**5. K-maps for D.** Columns are $`Q_1Q_2`$, rows are $`Q_3`$.

$`D_1`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | X | 1 |
| **1** | 0 | 1 | X | 0 |

- The 1 in row 0, column 10 joins the X beside it. Both have $`Q_1=1`$ and $`Q_3=0`$: $`Q_1\overline{Q_3}`$.
- The 1 in row 1, column 01 joins the X beside it. Both have $`Q_2=1`$ and $`Q_3=1`$: $`Q_2Q_3`$.

$`D_2`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 1 | X | 0 |
| **1** | 1 | 0 | X | 0 |

- Row 0: the 1 joins the X: $`Q_2\overline{Q_3}`$.
- Row 1, column 00: all its neighbours are 0, so it stays alone: $`\overline{Q_1}\,\overline{Q_2}Q_3`$.

$`D_3`$ is 1 in the whole row $`Q_3=0`$ (with X as 1): $`\overline{Q_3}`$.

**6. Equations for D.**

```math
D_1=Q_2Q_3+Q_1\overline{Q_3}\qquad D_2=\overline{Q_1}\,\overline{Q_2}Q_3+Q_2\overline{Q_3}\qquad D_3=\overline{Q_3}
```

**Now T.** Same table, other columns.

$`T_1`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | X | 0 |
| **1** | 0 | 1 | X | 1 |

$`T_2`$:

| $`Q_3`$ \ $`Q_1Q_2`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | X | 0 |
| **1** | 1 | 1 | X | 0 |

The X in row 1 is used twice in $`T_1`$, once with each neighbour. $`T_3`$ is 1 everywhere.

```math
T_1=Q_2Q_3+Q_1Q_3=Q_3(Q_1+Q_2)\qquad T_2=\overline{Q_1}Q_3\qquad T_3=1
```

Fewer gates than with D. That is why T cells are popular for counters: a bit only has to know when to flip.

**Now JK.** Same next states. For each bit ask: 0 or 1 now? At 0 fill J and put X into K, at 1 fill K and put X into J.

| $`Q_1Q_2Q_3`$ now | next | $`J_1\,K_1`$ | $`J_2\,K_2`$ | $`J_3\,K_3`$ |
|---|---|---|---|---|
| 000 | 001 | 0 X | 0 X | 1 X |
| 001 | 010 | 0 X | 1 X | X 1 |
| 010 | 011 | 0 X | X 0 | 1 X |
| 011 | 100 | 1 X | X 1 | X 1 |
| 100 | 101 | X 0 | 0 X | 1 X |
| 101 | 000 | X 1 | 0 X | X 1 |
| 110 | XXX | X X | X X | X X |
| 111 | XXX | X X | X X | X X |

Draw one K-map for each of the six columns. In the columns $`J_3`$ and $`K_3`$ there are only 1 and X, so both are 1. $`K_1`$ is 0 at 100 and 1 at 101, all the rest is X, so $`K_1=Q_3`$. In the same way

```math
J_1=Q_2Q_3,\quad K_1=Q_3,\quad J_2=\overline{Q_1}Q_3,\quad K_2=Q_3,\quad J_3=K_3=1
```

**Check the unused states.** Put them into the D equations.

- 110: $`D_1=0+1=1`$, $`D_2=0+1=1`$, $`D_3=1`$, next is 111.
- 111: $`D_1=1+0=1`$, $`D_2=0+0=0`$, $`D_3=0`$, next is 100, which is in the loop.

So after a disturbance the counter repairs itself in at most two pulses. With the T equations 111 goes to 010, with JK to 000. Different, and both fine: your X became a different number each time.

#### Two more things about counters

**Ripple or synchronous?** Look at the clock wires. If every cell has the same CLK, the counter is **synchronous**. If $`Q_0`$ goes into the clock input of the next cell, it is a **ripple** counter. It needs no gates, but each cell waits for the one before it, so it is slower. To find the direction, don't guess. Write the start state, apply one clock edge, ask "did $`Q_0`$ make the edge that the next cell reacts to?", and write the new state. A triangle on the clock input means the rising edge, 0 to 1. A triangle with a small circle means the falling edge, 1 to 0.

**A counter chip with reset.** You can buy a 4-bit counter that counts 0 to 15. To get modulo N, clear it early. It matters what kind of reset the chip has:

| Reset | When it clears | Detect this number for modulo N |
|---|---|---|
| asynchronous (**asinhronski**) | at once, without waiting for the clock | N |
| synchronous (**sinhronski**) | at the next clock edge | N-1 |

Example, modulo 6 with an asynchronous reset MR that clears on 1: the number 6 is 0110. It is the first number with both $`Q_2=1`$ and $`Q_1=1`$ (here $`Q_0`$ is the lowest bit, as on the chip). So $`MR=Q_2Q_1`$. The counter shows 0, 1, 2, 3, 4, 5, then 6 for a few nanoseconds, then 0.

> **Error in the Zbirka, problem 4.4 (p111).** The chip is the 74HC193, whose reset MR is asynchronous (the [Texas Instruments data sheet](https://www.ti.com/lit/ds/symlink/sn74hc193.pdf) says "Asynchronous Clear", "independent of the count and LOAD inputs"). The Zbirka resets on 1000, which is 8. Then the state 8 disappears at once and the counter shows 0 to 7, which is **modulo 8, not 9**. For modulo 9 you must detect 9, which is 1001: $`MR=Q_3Q_0=\overline{\overline{Q_3}+\overline{Q_0}}`$. That is three NOR gates, two of them used as inverters. At an exam write one sentence about why you detect 9, because the official solution detects 8.

### Your turn

**1.** How many flip-flops do you need for a counter modulo 5, modulo 8, modulo 9 and modulo 60?

**2.** Build a synchronous circuit with D cells that goes 0, 2, 1, 0, 2, 1, ... Use the codes 00, 10, 01. Where does 11 go?

**3.** Build a counter modulo 3 with an input $`x`$ and T cells. At $`x=1`$ it counts up, at $`x=0`$ it stands still. Codes 00, 01, 10. Check the unused state for both values of $`x`$.

<details>
<summary>Answers</summary>

**1.** 3, 3, 4 and 6. Powers of two: 4, 8, 16, 32, 64. Modulo 8 fits exactly in 3 cells. 60 is more than 32, so 6 cells.

**2.** Rows: 00 goes to 10, 10 goes to 01, 01 goes to 00, 11 goes to XX.

| $`Q_1Q_2`$ | next | $`D_1`$ | $`D_2`$ |
|---|---|---|---|
| 00 | 10 | 1 | 0 |
| 01 | 00 | 0 | 0 |
| 10 | 01 | 0 | 1 |
| 11 | XX | X | X |

$`D_1=\overline{Q_1}\,\overline{Q_2}`$ and $`D_2=Q_1`$ (the X helps). From 11 we get $`D_1=0`$, $`D_2=1`$, so 01. It returns to the loop.

**3.** The input doubles the rows: first all states for $`x=0`$, then all for $`x=1`$.

| $`x`$ | $`Q_1Q_2`$ | next | $`T_1`$ | $`T_2`$ |
|---|---|---|---|---|
| 0 | 00 | 00 | 0 | 0 |
| 0 | 01 | 01 | 0 | 0 |
| 0 | 10 | 10 | 0 | 0 |
| 0 | 11 | XX | X | X |
| 1 | 00 | 01 | 0 | 1 |
| 1 | 01 | 10 | 1 | 1 |
| 1 | 10 | 00 | 1 | 0 |
| 1 | 11 | XX | X | X |

$`T_1=xQ_1+xQ_2`$ and $`T_2=x\overline{Q_1}`$. Unused state 11: at $`x=1`$ it goes to 01, back in the loop. At $`x=0`$ nothing flips, so it stays in 11 until $`x`$ becomes 1.

</details>

### Stuck?

- **You mixed up which bit is which.** Write "$`Q_1`$ = left bit, highest" above the table. In Zbirka 4.3, 4.5 and 4.6 $`Q_1`$ is the highest bit. On chips $`Q_0`$ is the lowest.
- **K-map columns in the order 00, 01, 10, 11.** The order is 00, 01, **11, 10**. Your excitation table is in counting order, so the last two columns swap when you copy.
- **J and K filled wrong.** Ask only "is the bit 0 or 1 now?". At 0 fill J and put X into K. At 1 fill K and put X into J.
- **X in the wrong place.** Only unused codes get X in the next-state columns. A used state always has a definite next state.

### Done when

You can build a counter modulo 5 with D cells on an empty sheet in 20 minutes, and your own check (put each state into your equations) gives 000, 001, 010, 011, 100, 000.

### Next

Look first (20 min):

- [Lecture 7](<../originals/Digitalne strukture/1 Predavanja/7 Sekvenčna vezja.pdf>) p42-48 (counters, ripple and synchronous), p56-58 (cell tables), p77-82 (the recipe on a full example).
- [AV8](<../originals/Digitalne strukture/2 Vaje/Avditorne 2026-27/AV8 - Števci.pdf>) p3-5 (the same counter with D, T and JK).

Then the problems from the [Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) and AV8:

| | Problem | Where | Minutes | What to watch |
|---|---|---|---|---|
| Learn | 4.3 | p108-110 | 15 | the recipe with every step explained |
| Learn | AV8 task 23 | AV8 p8-10 | 10 | modulo 3, one unused state |
| Learn | 4.5, circuit 1 only | p112-114 | 15 | an input $`x`$ that picks the direction |
| Learn | 4.6 | p116-119 | 25 | JK cells and an output |
| Learn | AV8 task 24 | AV8 p13-17 | 20 | the same with three states |
| Test | D4.1 | p142 | 10 | ripple or synchronous, which direction |
| Spare | D4.2 | p142 | 20 | T cells, with multiplexers as the gates |
| Spare | 4.5, circuit 2 | p114-116 | 15 | a register that stores or shifts, 32 rows |
| Spare | 4.4 | p110-112 | 15 | read the error note above first |

Two notes:

- In 4.5 the table on p115 has X for $`y_1y_2`$ in the 4th and 8th row. That is a slip: a register uses all four states, so the output there is 11. The equations are right.
- In D4.2 you can first find plain equations and compare with these: $`T_1=\overline{x}Q_1+xQ_2`$, $`T_2=x\overline{Q_1}+Q_2`$, $`y=Q_1`$ (codes $`S_P=00`$, $`S_Q=01`$, $`S_R=10`$).

---

## L8 · State machines: Moore, Mealy and fewer states

*Sun 31 Jan, 14:00-17:00*

### In one sentence

You turn a sentence like "give a 1 every time the input was 1, 0, 1" into a state diagram, throw away the states you don't need, and then build it with the recipe from L7.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| Moore circuit | **Mooreovo vezje, Mooreova izvedba** | the output depends only on the state |
| Mealy circuit | **Mealyjevo vezje, Mealyjeva izvedba** | the output depends on the state and on the input right now |
| transition | **prehod** | an arrow from one state to another |
| sequence detector | **detektor zaporedja** | gives 1 when a certain pattern of bits has arrived |
| compatible states | **združljiva stanja** | states that behave the same, so they can become one |
| candidates | **kandidati za združljiva stanja** | pairs with the same output, still to be checked |
| state minimisation | **minimizacija stanj** | finding and merging compatible states |

### The idea

**Moore or Mealy?** Both have states and arrows. The difference is where the output is written.

| | Moore | Mealy |
|---|---|---|
| Output depends on | state | state and input |
| In the diagram | $`y=1`$ next to the circle | on the arrow, as $`x/y`$, for example 1/0 |
| In the state table | one extra column $`y`$ | inside the cell, as $`S_2/1`$ |
| In the equation | only $`Q`$: $`y=Q_1Q_2`$ | also $`x`$: $`y=xQ_1`$ |
| Number of states | the same or more | the same or fewer |
| When the output changes | after the clock edge | as soon as the input changes |

The label **1/0** on an arrow means "input 1, output 0". It is not a fraction.

**Mealy to Moore** (**pretvorba**). A Moore state can have only one output. So look at the arrows that come **into** each state:

1. All incoming arrows have the same output: the state stays, and it gets this output.
2. They have different outputs: split the state, one copy per output. Both copies get the same outgoing arrows as the old state.
3. Every arrow now goes to the copy with its own output.

**Moore to Mealy.** On each arrow write the output of the state where the arrow **ends**. Then see if some states can be merged.

**Which states can be merged?** Two states are compatible if nobody outside could tell them apart. Two rules:

1. Their outputs are the same. For Mealy: the same for each input.
2. For each input their next states are the same state, or a pair that is itself compatible.

Rule 2 sends you to another pair, so you work in rounds and **cross out** what surely fails. When a round crosses out nothing new, everything left is compatible.

**From a sentence to a diagram.** Ask for each state: "what useful piece of the pattern have I just seen?" Name the states by that. Then every state needs exactly one arrow for $`x=0`$ and one for $`x=1`$.

### Do it with me

#### Easy: the same detector as Mealy and as Moore

Task: output 1 each time the input goes 0, 1.

**What do we have to remember?** Only whether the last bit was 0. Two states:

- A: nothing useful yet, the last bit was not 0
- B: the last bit was 0

**Mealy diagram.** From B with input 1 the pattern is complete, so that arrow gets output 1.

```mermaid
stateDiagram-v2
    direction LR
    A --> A: 1/0
    A --> B: 0/0
    B --> B: 0/0
    B --> A: 1/1
```

| State | $`x=0`$ | $`x=1`$ |
|---|---|---|
| A | B/0 | A/0 |
| B | B/0 | A/1 |

**Now make it Moore.** Look at the incoming arrows.

- Into B: from A with 0/0 and from B with 0/0. Always output 0, so B stays with $`y=0`$.
- Into A: from A with 1/0 and from B with 1/1. Two different outputs, so split: $`A_0`$ with $`y=0`$ and $`A_1`$ with $`y=1`$.

Both copies leave like A: with 0 to B, and with 1 to A. The old arrow "A with 1" had output 0, so it ends in $`A_0`$. The arrow "B with 1" had output 1, so it ends in $`A_1`$.

| State | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| $`A_0`$ | B | $`A_0`$ | 0 |
| $`A_1`$ | B | $`A_0`$ | 1 |
| B | B | $`A_1`$ | 0 |

Three states instead of two. Compare on an input, starting in A (or $`A_0`$):

| Input $`x`$ | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|
| Output $`y`$ | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |

Both give the same row. In the Mealy circuit the 1 appears while the input is there, in the Moore circuit only after the clock edge.

**And back.** Write the output of the end state on each arrow: $`A_0`$ becomes B/0, $`A_0`$/0, and $`A_1`$ becomes B/0, $`A_0`$/0. The two rows are equal, so they merge back into A.

#### Merging states with the pair table

My own example. Find the minimum number of states.

| State | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| A | B | D | 0 |
| B | B | C | 0 |
| C | A | E | 1 |
| D | B | A | 0 |
| E | A | D | 0 |

**Step 1, candidates.** Same output. With $`y=1`$ there is only C, so C stays alone. With $`y=0`$ there are A, B, D, E, which make 6 pairs.

**Step 2, next pairs.** For the pair (A, B) at $`x=0`$: A goes to B and B goes to B, the same state, fine. At $`x=1`$: A goes to D and B goes to C, so the pair (C, D). Do this for all.

| Pair | $`x=0`$ | $`x=1`$ | Round 1 | Round 2 |
|---|---|---|---|---|
| (A, B) | same | (C, D) | crossed: C and D have different outputs | |
| (A, D) | same | (A, D) | stays | stays |
| (A, E) | (A, B) | same | stays | crossed, because (A, B) was crossed |
| (B, D) | same | (A, C) | crossed | |
| (B, E) | (A, B) | (C, D) | crossed | |
| (D, E) | (A, B) | (A, D) | stays | crossed, because (A, B) was crossed |

A third round crosses nothing new. The pair (A, D) points only to itself, and that is fine: nothing ever tells A and D apart.

**Step 3, new table.** $`S_A=A=D`$, $`S_B=B`$, $`S_C=C`$, $`S_D=E`$. Replace every D by $`S_A`$.

| State | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| $`S_A`$ | $`S_B`$ | $`S_A`$ | 0 |
| $`S_B`$ | $`S_B`$ | $`S_C`$ | 0 |
| $`S_C`$ | $`S_A`$ | $`S_D`$ | 1 |
| $`S_D`$ | $`S_A`$ | $`S_A`$ | 0 |

Five states needed 3 flip-flops, four need only 2. That is the point of the whole job.

#### Exam level: detector for 101, from the sentence to the circuit

My own task, modelled on Zbirka 4.11 (p129-131), which asks for 1011.

*Build a Mealy circuit that gives $`y=1`$ each time the sequence 101 appears on input $`x`$. Use D cells.*

**1. States.** One state per useful beginning of the pattern:

- $`S_1`$: nothing useful yet
- $`S_2`$: I have seen "1"
- $`S_3`$: I have seen "10"

**2. First the arrows of the pattern.** $`S_1`$ with 1 goes to $`S_2`$. $`S_2`$ with 0 goes to $`S_3`$. In $`S_3`$ the input 1 completes 101, so output 1. But where does that arrow end?

**Overlapping (prekrivanje).** The last 1 of 101 can be the first 1 of the next 101. In 10101 the pattern appears twice. So after success we are not at the beginning, we have already seen "1": the arrow goes to $`S_2`$.

**3. Then the missing arrows.** For each one: take what you have seen, add the new bit, and ask for the longest ending that is a beginning of 101.

| State | New bit | Seen | Longest useful ending | Go to |
|---|---|---|---|---|
| $`S_1`$ | 0 | 0 | none | $`S_1`$ |
| $`S_2`$ | 1 | 11 | 1 | $`S_2`$ |
| $`S_3`$ | 0 | 100 | none | $`S_1`$ |

```mermaid
stateDiagram-v2
    direction LR
    S1 --> S1: 0/0
    S1 --> S2: 1/0
    S2 --> S2: 1/0
    S2 --> S3: 0/0
    S3 --> S1: 0/0
    S3 --> S2: 1/1
```

**4. State table and coding.** Three states, so 2 cells: $`S_1=00`$, $`S_2=01`$, $`S_3=10`$, and 11 is unused.

| State | $`x=0`$ | $`x=1`$ |
|---|---|---|
| $`S_1`$ | $`S_1`$/0 | $`S_2`$/0 |
| $`S_2`$ | $`S_3`$/0 | $`S_2`$/0 |
| $`S_3`$ | $`S_1`$/0 | $`S_2`$/1 |

No two rows have the same outputs and compatible next states, so nothing can be merged: $`S_3`$ has a different output, and $`S_1`$, $`S_2`$ lead at $`x=0`$ to $`S_1`$ and $`S_3`$, which are not compatible.

**5. Excitation table.** With D cells, D is the next state.

| $`x`$ | $`Q_1(n)`$ | $`Q_2(n)`$ | $`D_1=Q_1(n+1)`$ | $`D_2=Q_2(n+1)`$ | $`y`$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | X | X | X |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | X | X | X |

**6. K-maps.** Columns $`xQ_1`$, rows $`Q_2`$.

$`D_1`$:

| $`Q_2`$ \ $`xQ_1`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 0 | 0 |
| **1** | 1 | X | X | 0 |

$`D_2`$:

| $`Q_2`$ \ $`xQ_1`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 1 | 1 |
| **1** | 0 | X | X | 1 |

$`y`$:

| $`Q_2`$ \ $`xQ_1`$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | 1 | 0 |
| **1** | 0 | X | X | 0 |

```math
D_1=\overline{x}\,Q_2\qquad D_2=x\qquad y=xQ_1
```

In $`D_1`$ the 1 takes the X on its right: in both cells $`x=0`$ and $`Q_2=1`$. $`D_2`$ is the whole right half, where $`x=1`$. In $`y`$ the 1 takes the X below it.

**7. Circuit.** An inverter and an AND gate into $`D_1`$, the wire $`x`$ straight into $`D_2`$, an AND gate with $`x`$ and $`Q_1`$ for $`y`$. CLK to both cells. Because $`x`$ is in the equation for $`y`$, it is a Mealy circuit.

**Check with an input.** Start in $`S_1`$.

| $`x`$ | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| state before | S1 | S2 | S2 | S3 | S2 | S3 | S2 | S3 | S1 | S2 | S3 | S2 |
| $`y`$ | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |

Three hits, and the first two share a 1. The unused state 11 goes to 10 at $`x=0`$ and to 01 at $`x=1`$, so the circuit returns by itself.

**If the task says Moore.** Into $`S_2`$ come arrows with output 0 and one with output 1, so $`S_2`$ splits into $`S_{20}`$ and $`S_{21}`$. Four states:

| State | $`x=0`$ | $`x=1`$ | $`y`$ |
|---|---|---|---|
| $`S_1`$ | $`S_1`$ | $`S_{20}`$ | 0 |
| $`S_{20}`$ | $`S_3`$ | $`S_{20}`$ | 0 |
| $`S_{21}`$ | $`S_3`$ | $`S_{20}`$ | 1 |
| $`S_3`$ | $`S_1`$ | $`S_{21}`$ | 0 |

### Your turn

**1.** Moore or Mealy? a) $`y=Q_1\overline{Q_2}`$, b) $`y=\overline{x}Q_1+Q_2`$, c) a state table with one separate column $`y`$.

**2.** Turn this Mealy table into Moore. How many states do you get? What does the circuit do?

| State | $`x=0`$ | $`x=1`$ |
|---|---|---|
| E | E/0 | O/1 |
| O | O/1 | E/0 |

**3.** Build a Mealy detector for 100 with D cells: diagram as a table, then the equations. Codes $`S_1=00`$, $`S_2=01`$, $`S_3=10`$.

<details>
<summary>Answers</summary>

**1.** a) Moore, only $`Q`$ in the equation. b) Mealy, $`x`$ is in the equation. c) Moore, one output per state.

**2.** Into E: E with 0/0 and O with 1/0, always output 0. Into O: E with 1/1 and O with 0/1, always output 1. Nothing is split, so there are **2 states**: E with $`y=0`$ and O with $`y=1`$. The output is 1 when the number of ones so far is odd. Example: input 10110 gives 11011.

**3.** $`S_1`$: nothing, $`S_2`$: seen "1", $`S_3`$: seen "10".

| State | $`x=0`$ | $`x=1`$ |
|---|---|---|
| $`S_1`$ | $`S_1`$/0 | $`S_2`$/0 |
| $`S_2`$ | $`S_3`$/0 | $`S_2`$/0 |
| $`S_3`$ | $`S_1`$/1 | $`S_2`$/0 |

After 100 no ending is useful, so back to $`S_1`$. In $`S_3`$ with 1 the last bit is a useful "1", so go to $`S_2`$. The next states are the same as for 101, only the output moved: $`D_1=\overline{x}Q_2`$, $`D_2=x`$, $`y=\overline{x}Q_1`$. Check: input 1100100010 gives 0001001000.

</details>

### Stuck?

- **After a wrong bit you always go back to the start.** Wrong. The wrong bit can be the beginning of a new try. Use the question "what is the longest useful ending?".
- **A state has a missing arrow.** Count them: with one input $`x`$ each state has exactly two arrows out, one for 0 and one for 1.
- **When converting Mealy to Moore you look at outgoing arrows.** Look at the **incoming** ones. They decide if a state is split.
- **You merge states only because they have the same output.** Same output makes them only candidates. The next pairs must be compatible too.

### Done when

On an empty sheet you can go from "detect 101" to $`D_1`$, $`D_2`$ and $`y`$ in 25 minutes, and your state table gives the right outputs for the input 10101: 0, 0, 1, 0, 1.

### Next

Look first (15 min): [Lecture 7](<../originals/Digitalne strukture/1 Predavanja/7 Sekvenčna vezja.pdf>) p59-61 (Mealy and Moore), p76 (both diagrams side by side), p77-82 (the detector for 111, complete). In the [Zbirka](<../originals/Digitalne strukture/3 Naloge in izpiti/Zbirka rešenih nalog 2022.pdf>) read p105: the same circuit as Moore and as Mealy, with a timing diagram.

| | Problem | Where | Minutes | What to watch |
|---|---|---|---|---|
| Learn | 4.7 | p119-121 | 25 | Mealy to Moore, two states split. Do the diagram and table, only read the big 16-row table on p121 |
| Learn | 4.8 | p122-123 | 10 | merging, small |
| Learn | 4.9 | p124-126 | 20 | merging, with a second round |
| Learn | 4.11 | p129-131 | 30 | a detector with overlapping |
| Test | D4.4 | p144 | 10 | Moore to Mealy, then merge |
| Test | D4.7 | p146 | 10 | diagram from a sentence |
| Spare | D4.3 | p143 | 30 | merging and equations, whole recipe |
| Spare | D4.8 | p146-147 | 25 | two inputs, so four arrows out of each state |

Notes:

- **Skip D4.6 (p145-146).** It is the same table as 4.9 with the same answer.
- The Zbirka stops 4.11 at the diagram. Finish it yourself and compare:

<details>
<summary>Equations for 4.11 (my calculation, checked by simulation)</summary>

Codes $`S_1=00`$, $`S_2=01`$, $`S_3=10`$, $`S_4=11`$:

```math
D_1=\overline{x}\,Q_2+xQ_1\overline{Q_2}\qquad D_2=x\qquad y=xQ_1Q_2
```

</details>

- In D4.3 a dash in the output means "doesn't matter". The four last states merge only if you read both dashes as 1.
- In D4.8 the example output already counts the ones that arrived in the same column.

---

## L9 · VHDL: a circuit written as text

*Mon 1 Feb, 09:00-12:00*

Lesson and problems: about 85 minutes. After a break you write mock exam 1, 75 minutes.

### In one sentence

VHDL is a way to describe a circuit with text instead of a drawing, because nobody can draw a chip with a million gates by hand.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| hardware description language | **jezik za opis digitalnih vezij** | text that describes a circuit, not a program that runs step by step |
| library | **knjižnica** (library) | ready definitions you load at the top of the file |
| entity | **vmesnik** (entity) | the outside of the box: its name, inputs and outputs |
| architecture | **arhitektura**, **zgradba** (architecture) | the inside of the box: what the circuit does |
| internal signal | **notranji signal** | a wire inside the box |
| vector | **vektor**, **večbitni signal** | several wires with one name |
| assignment operator | **prireditveni operator** `<=` | connects the right side to the wire on the left side |
| joining, splitting | **združevanje, razdruževanje signalov** | making one wide signal from narrow ones, or the opposite |
| conditional statement | **pogojni stavek** `when-else` | choose a value by conditions, like a multiplexer |
| selection statement | **izbirni stavek** `with-select-when` | choose a value by one signal, like a decoder |
| concurrent, sequential | **sočasno, sekvenčno** | all at once; one after another |
| clock edge | **fronta ure** | the moment the clock changes, 0 to 1 is the positive edge |

### The idea

**A file has three parts.** Think of a chip on a table.

```text
library       which tools I use           "I use the IEEE package"
entity        the chip from outside       the legs: inputs and outputs
architecture  the chip from inside        gates and flip-flops between the legs
```

A complete file for one AND gate (same as AV6 p63):

```vhdl
library IEEE;
use IEEE.std_logic_1164.all;

entity vrata_and is
  port (A, B : in  std_logic;
        F    : out std_logic);
end vrata_and;

architecture P1 of vrata_and is
begin
  F <= A and B;
end P1;
```

Read it aloud: "A box called `vrata_and` has inputs A and B and output F, one wire each. Inside, F is A AND B."

**Two types of wire.**

| You write | You get | A value looks like |
|---|---|---|
| `std_logic` | one wire | `'1'` with single quotes |
| `std_logic_vector(3 downto 0)` | four wires, numbered 3, 2, 1, 0 | `"1101"` with double quotes |

The number 3 is the leftmost wire, the most significant bit (MSB). If `A` is `"1101"`, then `A(3)='1'`, `A(2)='1'`, `A(1)='0'`, `A(0)='1'`. Four wires are `3 downto 0`, not `4 downto 0`: count the zero too.

To **count** with a vector, use the type `unsigned` and add the line `use IEEE.numeric_std.all;`. This type is a vector that is allowed to do `+ 1`.

**Operators.** `and`, `or`, `not`, `nand`, `nor`, `xor`, `xnor` are gates (AV6 p50 writes `nxor`, but VHDL knows only `xnor`). To compare: `=`, `/=` (not equal), `<`, `>`, `<=`, `>=`. The sign `<=` has two jobs: outside a condition it assigns, inside a condition it means "less than or equal".

**The biggest difference from Python or C.** The lines in an architecture are not steps. Every line is a piece of circuit, and all pieces work at the same time. So the order of the lines does not matter. This is why the Zbirka writes the output line first and the lines for the inner wires after it (p158).

**Joining and slicing.** `&` puts wires side by side. It is **not** AND.

```vhdl
signal A, C : std_logic_vector(3 downto 0);
A <= "1101";
C <= A(2 downto 0) & A(3);
```

Step by step: `A(2 downto 0)` is the three right bits, `"101"`. `A(3)` is the left bit, `'1'`. Side by side: C = `"1011"`. All bits moved one place left and the left one came back in on the right. No gate was used, only wires.

**when-else** checks conditions from top to bottom and takes the first true one:

```vhdl
Y <= "11" when I(3) = '1' else
     "10" when I(2) = '1' else
     "01" when I(1) = '1' else
     "00";
```

If `I(3)` and `I(1)` are both 1, the first line wins and Y = `"11"`. So this text is an encoder with priority (**kodirnik s prioriteto**), the same circuit as Zbirka 2.1. The last value has no condition: it covers everything else.

**with-select** looks at one signal and picks a row, like reading a truth table. Here G is a 2-bit number in Gray code and B becomes the normal binary number:

```vhdl
with G select
  B <= "00" when "00",
       "01" when "01",
       "10" when "11",
       "11" when others;
```

The rows end with a comma, and the last one is always `when others`. Here "others" is G = `"10"`, so B = `"11"`.

**Memory needs a process with a clock edge.** A flip-flop copies D to Q only at the edge:

```vhdl
process (CLK)
begin
  if rising_edge(CLK) then
    Q <= D;
  end if;
end process;
```

The name in brackets after `process` is the signal that wakes it up: here it reacts only when CLK changes. There is no `else`. When there is no edge, nobody says what Q should be, so Q keeps its old value. That is the memory. In older style the same condition is `if (CLK'event and CLK='1') then`. The Zbirka uses this one.

| Condition | What you get |
|---|---|
| `if C = '1' then Q <= D;` | latch, **zapah D**: open the whole time C is 1 |
| `if rising_edge(CLK) then Q <= D;` | **flip-flop D**: copies only at the edge |

### Do it with me

**Very easy: from text to gates.** What does this circuit do?

```vhdl
architecture opis of vezje is
  signal w : std_logic;
begin
  F <= w or C;
  w <= A and not B;
end opis;
```

1. Find the inner wire: `signal w`. It is not a leg of the chip, it is inside.
2. Read the line for `w`: it is $`w = A\,\overline{B}`$. That is an inverter on B and one AND gate.
3. Read the line for `F`: it is $`F = w + C`$. That is one OR gate.
4. Put w into F:

```math
F = A\,\overline{B} + C
```

5. Check with a table:

| A | B | C | w | F |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 |

The line for F stands before the line for w. That is fine, both are wires that exist at the same time.

**Harder: read a counter.** Modelled on the counter in Zbirka p168-169 and AV8 p12. What does this circuit do?

```vhdl
library IEEE;
use IEEE.std_logic_1164.all;
use IEEE.numeric_std.all;

entity stevec is
  port (CLK, x : in  std_logic;
        Q      : out unsigned(1 downto 0);
        y      : out std_logic);
end stevec;

architecture opis of stevec is
  signal R : unsigned(1 downto 0) := "00";
  signal D : unsigned(1 downto 0);
begin
  process (CLK)
  begin
    if rising_edge(CLK) then
      R <= D;
    end if;
  end process;

  D <= R    when x = '0' else
       "10" when R = "00" else
       R - 1;

  Q <= R;
  y <= '1' when R = "00" else '0';
end opis;
```

**Step 1. Find the memory.** Look for the clock edge. `R <= D` happens at the edge and R has two bits, so there are **two D flip-flops**. R is the present state, D is the next state. The `:= "00"` is the start value of R. The books leave it out, but in a simulator R then starts as unknown (`U`) and the counter never begins to count.

**Step 2. Name the three parts.** Everything outside the process is gates.

```mermaid
flowchart LR
    X[x] --> N["input gates: the D line"]
    N -->|D| M["memory: the process, 2 flip-flops"]
    M -->|R| O["output gates: the lines Q and y"]
    M -->|R| N
    O --> Y["Q, y"]
```

Why do we need R at all? Because the book's rule is that an output (`out`) can only be written, not read (Zbirka p156). The circuit must read its own state, so the state lives in the inner signal R and is copied to Q.

**Step 3. Work out the next state** from the `when-else` line, top to bottom.

- x = 0: first line, D = R. The state stays.
- x = 1 and R = 00: second line, D = 10. It needs its own line, because 00 - 1 in two bits would give 11.
- x = 1 and R is something else: last line, D = R - 1.

| State R | Next, x = 0 | Next, x = 1 | y |
|---|---|---|---|
| 00 | 00 | 10 | 1 |
| 01 | 01 | 00 | 0 |
| 10 | 10 | 01 | 0 |
| 11 (not used) | 11 | 10 | 0 |

**Step 4. Draw it and say it in words.**

```mermaid
stateDiagram-v2
    s0: 00, y=1
    s1: 01, y=0
    s2: 10, y=0
    s0 --> s2: x=1
    s2 --> s1: x=1
    s1 --> s0: x=1
    s0 --> s0: x=0
    s1 --> s1: x=0
    s2 --> s2: x=0
```

It counts 0, 2, 1, 0, 2, ... So it is a **counter modulo 3 that counts down** (**števec navzdol po modulu 3**). It counts when x = 1 and waits when x = 0. The output y says "the state is 0". The output depends only on the state, so it is a **Moore** circuit.

**To write such a counter yourself,** keep the whole text and change only the `D <=` line. For a counter up modulo 3:

```vhdl
D <= "00" when R = "10" else
     R + 1;
```

### Your turn

**1.** `A` is `"1001"`, `B` is `"0111"`, both `std_logic_vector(3 downto 0)`. What is `C <= B(1 downto 0) & A(3 downto 2);`?

**2.** Write the entity `mux2` with one-wire inputs `A`, `D0`, `D1` and output `F`. Then write one `when-else` line: F is D0 when A is 0, otherwise D1.

**3.** Write the signal declaration and the `D <=` line for a counter up modulo 5. How many flip-flops does it have? What happens if it wakes up in state 5, 6 or 7?

<details>
<summary>Answers</summary>

**1.** `B(1 downto 0)` is the two right bits, `"11"`. `A(3 downto 2)` is the two left bits, `"10"`. C = `"1110"`.

**2.**

```vhdl
entity mux2 is
  port (A, D0, D1 : in  std_logic;
        F         : out std_logic);
end mux2;
```

```vhdl
F <= D0 when A = '0' else
     D1;
```

Key step: the last value has no condition. In a complete file the two library lines stand above the entity, as in `vrata_and`.

**3.** The states are 0, 1, 2, 3, 4. Two bits give only 4 states, so you need 3 bits, which is **3 flip-flops**.

```vhdl
signal R : unsigned(2 downto 0) := "000";
signal D : unsigned(2 downto 0);
```

```vhdl
D <= "000" when R = "100" else
     R + 1;
```

From 5 it goes to 6, from 6 to 7, and from 7 back to 0, because three bits can't hold 8. So it finds its way back into the loop by itself.

</details>

### Stuck?

- **`&` read as AND.** In VHDL `&` joins wires. The gate is the word `and`. In a drawing, the box with `&` in it is the AND gate. Confusing, but that is how it is.
- **Wrong quotes.** One bit: `'1'`. More bits: `"10"`. Writing `"1"` for one wire is an error.
- **Reading the lines as steps.** Outside a process nothing is "first" or "later". Draw each line as its own gate and connect equal names.
- **No `else` or no `when others`.** In `when-else` and `with-select` always write the last line. Leave out the `else` only when you want memory, inside a process with the clock.

### Done when

You can cover this page and write, on paper in 8 minutes, a full file for a counter modulo 3: library, entity, two inner signals, process with clock edge, the `D <=` line, `Q <= R`. Then compare with AV8 p12.

### Next

**Careful, two grey boxes are saved for a mock exam.** Zbirka p160 and p164 each have a grey task box with the answer under it. Cover both and read only the text around them. The same tasks are in AV6 p56-57 and in the VHDL lecture p43 and p56, so skip those four slides too.

**Learn (about 35 min)**

| What | Pages | Time | What to take from it |
|---|---|---|---|
| Zbirka section 5.1, structure of a file | p151-156 | 10 min | entity, types, inner signals |
| Zbirka **5.1** and **5.2** | p157, p157-158 | 10 min | write 5.2 yourself from the drawing, then compare |
| Zbirka sections 5.2 and 5.3, joining, when-else, with-select | p159-163 | 7 min | MUX 4/1 on p162, decoder on p163 |
| Zbirka section 5.4, process and edge, flip-flop D, counter | p165-169 | 8 min | the counter on p168-169 |

**Three small faults in the Zbirka, so they don't confuse you:**

- The counter on p168 and the dividers on p169-171 declare `R` or `Q` as `std_logic_vector` and then write `R+1` or `Q+1`. But p153 says that `numeric_std` does arithmetic only on `unsigned` and `signed`, and the compiler really stops there: no operator "+". AV8 p12 has the same counter with `unsigned`. Write it like AV8.
- On p170 the line `CLK <= Q(1)` needs a semicolon, and the caption of the first timing diagram says "šestkratnega", but the diagram shows the divider by 3.
- On p159 "Pri nalogi 5.1" means task 5.2.

**Test, without notes (about 20 min)**

| What | Pages | Time |
|---|---|---|
| Zbirka **D5.1**, declare two signals | p171 | 2 min |
| VHDL lecture, task **4b**: two-bit comparator A > B with gates and inner signals | p47 | 8 min |
| AV6, task **4c**: the same comparator as MUX 8/1 with `when-else` | p61 | 5 min |
| AV6, task **4d**: decoder 2-4 with enable, with `with-select` | p61 | 5 min |

The slides have no answers for 4b, 4c and 4d, so here are mine.

<details>
<summary>Answers for 4b, 4c, 4d</summary>

**4b.** The K-map gives $`f = A_1\overline{B_1} + A_0\overline{B_1}\,\overline{B_0} + A_1A_0\overline{B_0}`$. With inner signals u, v, w:

```vhdl
f <= u or v or w;
u <= A(1) and not B(1);
v <= A(0) and not B(1) and not B(0);
w <= A(1) and A(0) and not B(0);
```

**4c.** The address is `S <= A(1) & A(0) & B(1);` with S declared as `std_logic_vector(2 downto 0)`. The data inputs from the drawing are 0, 0, $`\overline{B_0}`$, 0, 1, 0, 1, $`\overline{B_0}`$.

```vhdl
f <= '0'      when S = "000" else
     '0'      when S = "001" else
     not B(0) when S = "010" else
     '0'      when S = "011" else
     '1'      when S = "100" else
     '0'      when S = "101" else
     '1'      when S = "110" else
     not B(0);
```

**4d.** In the drawing the enable input and the outputs have circles, so they are active at 0 (the table is in AV3 p6). `S <= E & A;` with A two bits wide, so S has three bits.

```vhdl
with S select
  Y <= "1110" when "000",
       "1101" when "001",
       "1011" when "010",
       "0111" when "011",
       "1111" when others;
```

</details>

**Spare**

- AV8 p11-12: flip-flop D and the counter modulo 3, the clean version.
- AV7 p39: latch and flip-flop side by side.
- Zbirka p166 (latch SR) and p169-171 (frequency dividers).
- AV6 p63-66: four short complete files. Cover the code, look at the drawing, write it.

**Then** take 10 minutes off and write **mock exam 1** in [PLAN.md](PLAN.md#mock-exams), 75 minutes, no notes.

---

## L10 · Reading a circuit backwards, and choosing the method

*Mon 1 Feb, 14:00-17:00*

Lesson and problems: about 75 minutes. Then mock exam 2, 75 minutes, then your mistakes. Stop by 17:00.

### In one sentence

Somebody gives you a finished circuit with flip-flops and you find out what it does, which is also how you find a mistake in your own circuit.

### Words

| English | Slovenian exam term | What it means |
|---|---|---|
| analysis | **analiza** | from the circuit to what it does |
| synthesis | **sinteza** | the opposite: from a description to the circuit |
| present state, next state | **sedanje stanje, naslednje stanje** | Q now, $`Q_{(n)}`$, and Q after the clock edge, $`Q_{(n+1)}`$ |
| input equations of the flip-flops | **vhodne enačbe spominskih celic**, **vzbujalne enačbe** | what arrives at each D, T, J or K |
| excitation table | **vzbujalna tabela** | every x and Q, the flip-flop inputs, and the next Q |
| characteristic table | **karakteristična tabela** | what one flip-flop does for its inputs |
| state table, state diagram | **tabela stanj, diagram stanj** | the same behaviour by state names, as a table or as circles |
| find and remove the faults | **odkriti in odpraviti napake** | compare the table you have with the table you want |

### The idea

In L7 and L8 you went from words to a circuit. Analysis walks the same road backwards. You did it once in L6, with one flip-flop. Now there are two.

```mermaid
flowchart LR
    A[words] --> B[state diagram] --> C[state table] --> D[excitation table] --> E[equations] --> F[circuit]
    F -. analysis .-> E -. analysis .-> D -. analysis .-> C -. analysis .-> B -. analysis .-> A
```

Analysis is easier than synthesis. There is nothing to invent and no K-map to draw. You only copy, fill in and read.

**The recipe**

1. **Equations.** Go to the input of each flip-flop (D, T, J, K) and follow the wire back through the gates. Write what you find. Do the same for the output y. Watch for the small circles and for wires that come from $`\overline{Q}`$.
2. **Moore or Mealy?** Look at the equation for y. Only Q inside: **Moore**. Also x inside: **Mealy**.
3. **Table, left side.** Write all combinations of x and the Qs. One x and two flip-flops: 8 rows.
4. **Flip-flop inputs.** Fill in D, T, J, K and y from the equations, row by row.
5. **Next state.** For each flip-flop use its rule:

| Cell | Next state | In words |
|---|---|---|
| D | $`Q_{(n+1)} = D`$ | copy D |
| T | $`Q_{(n+1)} = T \oplus Q_{(n)}`$ | T = 0 keep, T = 1 flip |
| JK | $`Q_{(n+1)} = J\,\overline{Q_{(n)}} + \overline{K}\,Q_{(n)}`$ | 00 keep, 01 write 0, 10 write 1, 11 flip |

6. **State table and diagram.** Give the states names: S0 = 00, S1 = 01, S2 = 10, S3 = 11. Every row of the big table is one arrow.
7. **One sentence in words.** Start in S0, hold x = 1 for a few clocks, then x = 0, and say what happens.

Which state is left, which is right? Use the order in the task. In the Zbirka Q1 is usually the left, more important bit.

**Finding a fault.** Make two tables: what the circuit does, and what it should do. Mark the rows that differ. Then make the correct equations and compare them with the wrong ones. The difference is the wire you have to move.

Also check the **S** and **R** pins on top and bottom of a flip-flop. If they have a circle, they are active at 0. Then S at GND (0 V) means Q is stuck at 1, whatever the clock does. For normal work both must be at +5 V.

### Do it with me

**Very easy: one flip-flop.** One T cell, one input x, and one XOR gate. Its inputs are x and Q, its output goes to T. The output of the circuit is y = Q. What does it do?

Step 1, the equation: $`T = x \oplus Q`$. Step 2: y = Q has no x, so it is Moore. Steps 3 to 5, the table:

| x | Q(n) | T = x ⊕ Q | Q(n+1) | why |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | keep |
| 0 | 1 | 1 | 0 | flip |
| 1 | 0 | 1 | 1 | flip |
| 1 | 1 | 0 | 1 | keep |

Step 7: compare the columns x and Q(n+1). They are equal. So the circuit copies x at every clock edge: it is a **D flip-flop made from a T flip-flop**.

**Exam level: two cells of different type.** Modelled on Zbirka 4.13 (p133-134), with other wires. The input is x. Cell 1 is JK, cell 2 is D.

```text
x ----------------------> D2
x AND Q2 ---------------> J1
x through an inverter --> K1
Q1 ---------------------> y
```

**Step 1, equations.**

```math
J_1 = x\,Q_{2(n)} \qquad K_1 = \overline{x} \qquad D_2 = x \qquad y = Q_{1(n)}
```

**Step 2.** There is no x in y, so it is a **Moore** circuit.

**Steps 3 to 5, the excitation table.** First fill J1, K1, D2 and y. Then Q1(n+1) from the JK rule and Q2(n+1) = D2.

| x | Q1(n) | Q2(n) | J1 | K1 | D2 | Q1(n+1) | Q2(n+1) | y |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

Two rows in slow motion:

- Row 1 0 1 (x = 1, Q1 = 0, Q2 = 1): J1 = 1 AND 1 = 1, K1 = NOT 1 = 0. J = 1, K = 0 means "write 1", so Q1 becomes 1. D2 = 1, so Q2 becomes 1.
- Row 1 1 0: J1 = 1 AND 0 = 0, K1 = 0. J = K = 0 means "keep". Q1 was 1, so it stays 1.

**Step 6, state table and diagram.**

| Present state | Next, x = 0 | Next, x = 1 | y |
|---|---|---|---|
| S0 = 00 | S0 | S1 | 0 |
| S1 = 01 | S0 | S3 | 0 |
| S2 = 10 | S0 | S3 | 1 |
| S3 = 11 | S0 | S3 | 1 |

```mermaid
stateDiagram-v2
    S0: S0, y=0
    S1: S1, y=0
    S2: S2, y=1
    S3: S3, y=1
    S0 --> S0: 0
    S0 --> S1: 1
    S1 --> S0: 0
    S1 --> S3: 1
    S3 --> S3: 1
    S3 --> S0: 0
    S2 --> S0: 0
    S2 --> S3: 1
```

No arrow goes into S2, so after the start the circuit never gets there. S2 and S3 also have the same output and the same next states, so they can be joined (**združljivi stanji**). Three states are enough.

**Step 7, in words.** A zero always sends it back to S0. The first one goes to S1, the second one in a row goes to S3, and there y = 1. So: **y is 1 when x was 1 at both of the last two clock edges.** It is a detector of two (or more) ones in a row.

**Find the fault.** Modelled on Zbirka 4.16. A student wants a counter up modulo 4 (0, 1, 2, 3, 0, ...) with two D cells. The circuit has $`D_1 = Q_1 + Q_2`$ (an OR gate) and $`D_2 = \overline{Q_2}`$.

| Q1 | Q2 | the circuit goes to | it should go to | same? |
|---|---|---|---|---|
| 0 | 0 | 01 | 01 | yes |
| 0 | 1 | 10 | 10 | yes |
| 1 | 0 | 11 | 11 | yes |
| 1 | 1 | **10** | **00** | **no** |

The circuit counts 0, 1, 2, 3, 2, 3, 2, 3, ... and never returns to 0. Only one row is wrong, and only in Q1: for Q1 = Q2 = 1 we need D1 = 0, but OR gives 1. The gate that gives 1 for 01 and 10, and 0 for 00 and 11, is XOR:

```math
D_1 = Q_1 \oplus Q_2
```

Fix: replace the OR gate with an XOR gate. Nothing else changes.

#### Which method for which question

Find the words from the task on the left, then do the thing on the right. The words are from the Zbirka.

| The task says | It means | Do this | Example |
|---|---|---|---|
| **S pravili Booleove algebre poenostavite**, **dokažite ali ovrzite** | algebra, no K-map | distributive law, then $`X + \overline{X} = 1`$, then De Morgan. To prove false, one counterexample is enough | 1.3, 1.9 |
| **zapišite pravilnostno tabelo** | all combinations | 2, 4, 8 or 16 rows, one helper column per gate | 1.5 |
| **v popolni obliki** | full forms (PDNO, PKNO) | every row with f = 1 is a minterm, every row with f = 0 a maxterm | 1.12, 1.17 |
| **v minimalni disjunktivni / konjunktivni obliki** | MDNO / MKNO | K-map, circle the ones / circle the zeros | 1.14 |
| **v smislu realizacijskega para**, **vrata NAND ali NOR** | choose the cheaper one | MDNO for NAND, MKNO for NOR, count inputs and gates, take the smaller | D1.12 |
| **z multipleksorjem** | MUX | choose address variables, write f as $`m_0D_0 + m_1D_1 + \dots`$, read the D inputs | 2.14 b |
| **z dekodirnikom**, **z demultipleksorjem** + OR | sum of minterms | one decoder output per minterm, join them with OR | 2.7, D2.6 |
| **seštevalnik, odštevalnik** | adder, subtractor | truth table with the carry or borrow, then K-maps for two outputs | 2.10, 2.11 |
| **primerjalnik** | comparator | bit by bit with NXOR, or a 16-row table | 2.13 |
| **PROM** | no minimisation | write the whole truth table into the memory | 2.15 |
| **PAL, PLA** | AND matrix, then OR | K-maps. In a PLA look for products that the functions share | 2.16 |
| **ali lahko nastopi hazard**, **odpravite** | static hazard | K-map: two neighbours in different circles. Add the circle that covers both | 3.6, 3.8 |
| **s časovnim diagramom pokažite** | timing | one line per gate, each one delay later than its input | 3.3, 3.5 |
| **narišite časovni potek izhoda Q** | latch or flip-flop | first look at the clock symbol: level or edge | 4.1 |
| **števec po modulu** N | counter | states 0 to N-1, excitation table, K-maps, unused states are X | 4.3 |
| **zaporedje** 1011 | sequence detector | one state per bit you already have, then where to go after a wrong bit | 4.11 |
| **iz diagrama stanj zgradite vezje** | synthesis | state table, coding, excitation table, K-maps, circuit | 4.6 |
| **pretvorite iz Mealyjeve v Mooreovo** | conversion | look at the arrows that enter a state. Different outputs: split the state | 4.7 |
| **poiščite minimalno število stanj** | state minimisation | pairs with equal outputs, cross out pairs whose next states can't be joined | 4.8, 4.9 |
| **podano s časovnim diagramom** | states from a timing diagram | a new state at every clock edge, state table with gaps, then minimise | 4.14 |
| **analizirajte vezje** | analysis | the 7 steps of this lesson | 4.13 |
| **odkriti in odpraviti napake** | fault finding | table you have, table you want, compare | 4.16 |
| **deklarirajte, opišite z jezikom VHDL** | VHDL | library, entity, architecture | 5.1, 5.2 |

Two more words that change the answer:

- **Dostopne so spremenljivke v negirani in nenegirani obliki**: you get $`\overline{x}`$ for free, don't draw inverters.
- **Vezja ni potrebno risati**: stop at the equations.

### Your turn

**1.** Two D cells, no input: $`D_1 = Q_2`$, $`D_2 = \overline{Q_1}`$. Start at Q1Q2 = 00. Which states follow?

**2.** One input x, two T cells: $`T_1 = x\,Q_2`$, $`T_2 = x`$, output $`y = x\,Q_1Q_2`$. Moore or Mealy? What does it do?

**3.** A student wants a counter up modulo 4 with T cells. The circuit has $`T_1 = \overline{Q_2}`$ and $`T_2 = 1`$. What does it do instead, and what is the smallest repair?

<details>
<summary>Answers</summary>

**1.**

| Q1 | Q2 | D1 = Q2 | D2 = NOT Q1 | next |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 01 |
| 0 | 1 | 1 | 1 | 11 |
| 1 | 1 | 1 | 0 | 10 |
| 1 | 0 | 0 | 0 | 00 |

The sequence is 00, 01, 11, 10, 00. Four states, and only one bit changes each time, so it counts in Gray code.

**2.** x is in the equation for y, so it is **Mealy**. For x = 0 both T are 0 and the state stays. For x = 1:

| Q1 | Q2 | T1 | T2 | next | y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 01 | 0 |
| 0 | 1 | 1 | 1 | 10 | 0 |
| 1 | 0 | 0 | 1 | 11 | 0 |
| 1 | 1 | 1 | 1 | 00 | 1 |

It counts the ones on x, modulo 4. The output is 1 at every fourth one.

**3.**

| Q1 | Q2 | T1 | T2 | goes to | should go to |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 11 | 01 |
| 0 | 1 | 0 | 1 | 00 | 10 |
| 1 | 0 | 1 | 1 | 01 | 11 |
| 1 | 1 | 0 | 1 | 10 | 00 |

It goes 0, 3, 2, 1, 0: it counts **down**. Q2 is right in every row, Q1 is wrong in every row. Correct is $`T_1 = Q_2`$: move the wire from the output $`\overline{Q_2}`$ to the output $`Q_2`$.

</details>

### Stuck?

- **Using the new Q in the same row.** Both flip-flops change at the same edge. All inputs in a row use the old values Q(n), also for the second cell.
- **Missing a circle.** A wire from $`\overline{Q}`$ read as Q ruins the whole table. Put a finger on the wire and go back to where it starts.
- **Using the wrong table for the cell.** In analysis you know J and K and look for the next Q. In synthesis you know both Qs and look for J and K. The table with X in it is for synthesis.
- **Saying Mealy because the next state depends on x.** The next state depends on x in both types. Look only at the equation for y.

### Done when

You can take any circuit with two flip-flops, and in 15 minutes write the equations, the 8-row table, the state diagram, the word Moore or Mealy with the reason, and one sentence about what it does.

### Next

**Learn (about 30 min)**

| Problem | Pages | Time | Why this one |
|---|---|---|---|
| Zbirka **4.13** | p133-134 | 12 min | full analysis of a drawn circuit with D and JK, Moore |
| Zbirka **4.15** | p137-139 | 18 min | analysis from equations, T cells, Mealy, then to Moore with the fewest states |

**Test, without notes (about 20 min)**

| Problem | Pages | Time | Watch for |
|---|---|---|---|
| Zbirka **4.16** | p139-141 | 20 min | the S pin of the third cell is at GND |

The drawing for 4.16 is at the bottom of p139. Cover everything below it and don't turn the page.

**Spare**

- Zbirka **4.14**, p134-137: the circuit is given by a timing diagram.
- Zbirka **D4.9**, p147-148: the same with two outputs.
- Lecture 7, p54-77: the same recipe on a lecture example, drawn slowly. The steps are listed on p77.
- AV7 p17-23: one T cell with two inputs, and p20 says which table is for what.

**Then** write **mock exam 2** in [PLAN.md](PLAN.md#mock-exams), 75 minutes, no notes. After that go through your mistakes: for each one write the task, the first wrong step, and the rule for next time. Read the method table above once more and stop by 17:00.
