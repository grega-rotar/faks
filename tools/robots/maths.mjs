// The reader of typed maths: what counts as the same answer, and what is refused.  node tools/robots/maths.mjs
import { report } from "./browser.mjs";
import "../../html/assets/math.js";

const { same, tex, parse } = globalThis.MATHS, test = report("maths");
const check = (a, b, want, how) => { let got; try { got = same(a, b, how); } catch (e) { got = e.message; } test.ok(`${a}  ${want ? "=" : "is not"}  ${b}`, got === want, got); };
const SAME = [
  ["2sin t cos t", "sin(2t)"], ["sin 2t", "2 sin(t) cos(t)"], ["sin^2 t + cos^2 t", "1"], ["t=0", "0"], ["13pi/9", "13/9 pi"], ["1/2x", "x/2"], ["e^(-y)", "1/e^y"],
  ["x-2y+z=0", "2x-4y+2z=0"], ["x-2y+z=0", "-x+2y=z"], ["sqrt(50)-sqrt 8", "3√2"], ["|x|", "x"], ["1/(1+i)", "(1-i)/2"], ["e^(i pi)", "-1"], ["ln(1+xy)", "log(1+x*y)"],
  ["3,14", "3.14"], ["1.57", "pi/2"], ["2 pi i", "2πi"], ["-sin t - cos t", "-(sin t+cos t)"], ["(-sin t - cos t, sin t - cos t, -1)", "(-cos t-sin t,-cos t+sin t,-1)"],
  ["-2^2", "-4"], ["x^-2", "1/x²"], ["|t-1|^2", "(t-1)^2"], ["4cos(3t/13)", "4cos(-3t/13)"], ["1,2", "1.2"], ["exp(2x)", "e^(2x)"], ["xy", "yx"], ["(x+1)(x-1)", "x^2-1"],
  ["3t/13", "(3/13)t"], ["8 000", "8000"], ["1 000 000", "10^6"], ["2 3", "6"], ["(3,1,2)+t(3,-1,-2)", "(3+3t,1-t,2-2t)"], ["sqrt(3)(1,2,0)", "(sqrt 3,2sqrt 3,0)"],
  ["(2,4)/2", "(1,2)"], ["-(1,2)", "(-1,-2)"], ["2cos t 4cos t", "8cos^2 t"], ["60°", "pi/3"], ["cos 2t", "cos(2t)"], ["sin 3t/13", "sin(3t)/13"],
  ["8*0,607", "8e^(-1/2)"], ["4-4*0,223", "4-4e^(-3/2)"], ["4-4e^(-1,5)", "4-4e^(-3/2)"], ["0,5x", "x/2"], ["(1,5+2,5)/2", "2"], ["4,85/4", "2e^(-1/2)"], ["1,41*0,217", "0.217sqrt(2)"], ["12pi a^5/5", "2.4 a^5 pi"],
];
const DIFFERENT = [["(1,2,3)", "(2,4,6)"], ["x-2y+z=1", "x-2y+z=0"], ["2", "3"], ["x", "y"], ["x^2", "2x"], ["5", "(5,5)"], ["R_1", "R_2"], ["(1,2)+3", "(4,5)"], ["10000011", "10000010"], ["(1,2)(3,4)", "(3,8)"], ["8*0,6", "8e^(-1/2)"], ["8*0,617", "8e^(-1/2)"], ["(1,2,3)", "6"], ["0,607x", "e^(-1/2)x"]];
for (const [a, b] of SAME) check(a, b, true);
for (const [a, b] of DIFFERENT) check(a, b, false);
check("(1,2,3)", "(2,4,6)", true, { scale: true }); // a direction may have any length
check("(t,2t)", "(1,2)", false, { scale: true });
check("3,-3", "-3,3", true, { set: true }); // in any order
for (const text of ["(3,1,2)+t(3,-1,-2)", "e^(-2x)/2", "sin^2 t", "1/2 sqrt3", "(x+1)^2/3", "|x|", "2*(-3)", "pi r^2", "phi r", "12pi a^5/5", "lambda a"]) test.ok(`${text}  is drawn as  ${tex(text)}`, tex(text).length > 0 && !/\\(pi|varphi|lambda)[a-z]/.test(tex(text)));
for (const text of ["(1+", "sin", "2+", "1)", "#", "x^"]) { let said = ""; try { parse(text); } catch (e) { said = e.message; } test.ok(`${text}  is refused: ${said}`, said); }
test.end();
