"use strict";
/* Reads what you type (2sin t, e^(-x), (1, 2t, 0), x+y=1), draws it as TeX and tells if two answers are the same. */
(() => {
  const FUN = ["arctan", "arcsin", "arccos", "sinh", "cosh", "sqrt", "atan", "sin", "cos", "tan", "exp", "ln", "log", "abs", "Re", "Im"];
  const GREEK = { varphi: "\\varphi", phi: "\\varphi", theta: "\\vartheta", alpha: "\\alpha", beta: "\\beta", lambda: "\\lambda", omega: "\\omega", rho: "\\rho", eps: "\\varepsilon", mu: "\\mu", pi: "\\pi" };
  const UNI = { "π": " pi ", "φ": " phi ", "ϕ": " phi ", "ϑ": " theta ", "θ": " theta ", "α": " alpha ", "β": " beta ", "λ": " lambda ", "ω": " omega ", "ρ": " rho ", "ε": " eps ", "μ": " mu ", "√": " sqrt ", "°": "*pi/180", "·": "*", "×": "*", "−": "-", "–": "-", "²": "^2", "³": "^3", "⁴": "^4", "[": "(", "]": ")", "{": "(", "}": ")", ":": "/", ";": "," };
  const WORDS = [...FUN, ...Object.keys(GREEK)].sort((a, b) => b.length - a.length);
  function tokens(text, comma) {
    const s = [...String(text)].map((c) => UNI[c] ?? c).join("").replace(/\*\*/g, "^").replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, "$1").replace(comma ? /\d+(?:,\d+)+/g : /(?!)/g, (x) => (x.split(",").length === 2 ? x.replace(",", ".") : x)), out = [];
    for (let i = 0; i < s.length;) {
      const rest = s.slice(i), num = rest.match(/^\d+(\.\d+)?/);
      if (/^\s/.test(rest)) { i++; continue; }
      if (num) { out.push({ k: "num", v: +num[0], s: num[0] }); i += num[0].length; continue; }
      const word = WORDS.find((w) => rest.startsWith(w));
      if (word) { out.push(FUN.includes(word) ? { k: "fun", v: { log: "ln", atan: "arctan" }[word] || word } : { k: "var", v: word === "varphi" ? "phi" : word }); i += word.length; continue; }
      const letter = rest.match(/^[a-zA-Z](_[a-zA-Z0-9])?/);
      if (letter) { out.push({ k: "var", v: letter[0] }); i += letter[0].length; continue; }
      if ("+-*/^(),=|".includes(s[i])) { out.push({ k: s[i] }); i++; continue; }
      throw new Error(`Znaka ${s[i]} ne poznam.`);
    }
    return out;
  }
  function parse(text, comma) { // comma: one number is asked for, so the comma in 8*0,607 is a decimal one
    const t = tokens(text, comma); let p = 0, bars = 0;
    const is = (...k) => t[p] && k.includes(t[p].k), eat = (k) => { if (!is(k)) throw new Error(k === ")" ? "Manjka zaklepaj." : `Manjka ${k}.`); return t[p++]; };
    const begins = () => is("num", "var", "fun", "(") || (is("|") && !bars);
    function list() { const a = [relation()]; while (is(",")) { p++; a.push(relation()); } return a.length > 1 ? { k: "list", a } : a[0]; }
    function relation() { const a = sum(); if (!is("=")) return a; p++; return { k: "=", a, b: sum() }; }
    function sum() {
      let a;
      if (is("-")) { p++; a = { k: "neg", a: product() }; } else { if (is("+")) p++; a = product(); }
      while (is("+", "-")) { const k = t[p++].k; a = { k, a, b: product() }; }
      return a;
    }
    function product() {
      let a = signed();
      for (;;) { if (is("*", "/")) { const k = t[p++].k; a = { k, a, b: signed() }; } else if (begins()) a = { k: "*", a, b: power(), near: true }; else return a; }
    }
    function signed() { if (is("-")) { p++; return { k: "neg", a: signed() }; } return power(); }
    function power() { const a = atom(); if (!is("^")) return a; p++; return { k: "^", a, b: signed() }; }
    function atom() {
      if (is("num")) { const x = t[p++]; return { k: "num", v: x.v, s: x.s }; }
      if (is("var")) return { k: "var", v: t[p++].v };
      if (is("(")) { p++; const was = bars; bars = 0; const a = list(); bars = was; eat(")"); return a.k === "list" ? a : { k: "()", a }; }
      if (is("|")) { p++; bars++; const a = sum(); bars--; eat("|"); return { k: "fun", v: "abs", a }; }
      if (is("fun")) {
        const v = t[p++].v; let up = null, a;
        if (is("^")) { p++; up = signedAtom(); }
        if (is("(")) { a = atom(); if (a.k === "()") a = a.a; }
        else { if (!begins() || is("fun")) { if (!is("fun")) throw new Error(`Kaj je v ${v}?`); } a = power(); while (begins() && !is("fun", "(", "num")) a = { k: "*", a, b: power(), near: true }; }
        const f = { k: "fun", v, a }; return up ? { k: "^", a: f, b: up } : f;
      }
      throw new Error(p < t.length ? "Tu nekaj manjka." : "Izraz ni končan.");
    }
    const signedAtom = () => (is("-") ? (p++, { k: "neg", a: atom() }) : atom());
    if (!t.length) throw new Error("Napiši odgovor.");
    const out = list(); if (p < t.length) throw new Error(t[p].k === ")" ? "En zaklepaj je odveč." : "Tega ne znam prebrati.");
    return out;
  }
  /* ---- TeX ---- */
  const level = (n) => ({ "=": 0, list: 9, "+": 1, "-": 1, neg: 1, "*": 2, "/": 9, "^": 4, num: 9, var: 9, "()": 9, fun: 3 })[n.k];
  const bare = (n) => (n.k === "()" ? bare(n.a) : n);
  const wrap = (n, min) => { const b = bare(n); return level(b) < min ? `\\left(${tex(b)}\\right)` : tex(b); };
  const last = (n) => (n.k === "*" ? last(bare(n.b)) : n), first = (n) => (n.k === "*" ? first(bare(n.a)) : n.k === "^" ? first(bare(n.a)) : n);
  function tex(n) {
    switch (n.k) {
      case "num": return n.s.replace(".", "{,}");
      case "var": { const [a, b] = n.v.split("_"); return (GREEK[a] ? GREEK[a] + " " : (a === "e" || a === "i" ? `\\mathrm{${a}}` : a)) + (b ? `_{${b}}` : ""); }
      case "()": return bare(n).k === "list" ? tex(bare(n)) : `\\left(${tex(n.a)}\\right)`;
      case "list": return `\\left(${n.a.map(tex).join(",\\;")}\\right)`;
      case "=": return `${tex(n.a)}=${tex(n.b)}`;
      case "neg": return `-${wrap(n.a, 2)}`;
      case "+": return `${tex(n.a)}+${wrap(n.b, 1)}`;
      case "-": return `${tex(n.a)}-${wrap(n.b, 2)}`;
      case "*": { const a = wrap(n.a, 2), b = wrap(n.b, 2), y = first(bare(n.b)), x = last(bare(n.a)); return a + (y.k === "num" || y.k === "neg" || (y.k === "/" && x.k !== "num") ? "\\cdot " : (y.k === "fun" && x.k !== "num") || x.k === "fun" ? "\\," : "") + b; }
      case "/": return `\\frac{${tex(bare(n.a))}}{${tex(bare(n.b))}}`;
      case "^": { const a = bare(n.a); if (a.k === "fun" && !["sqrt", "abs", "exp"].includes(a.v)) return fun(a, `^{${tex(bare(n.b))}}`); return `${level(a) < 5 || a.k === "/" || a.k === "list" ? `\\left(${tex(a)}\\right)` : tex(a)}^{${tex(bare(n.b))}}`; }
      case "fun": return fun(n, "");
    }
  }
  function fun(n, up) {
    const a = bare(n.a);
    if (n.v === "sqrt") return `\\sqrt{${tex(a)}}`;
    if (n.v === "abs") return `\\left|${tex(a)}\\right|`;
    if (n.v === "exp") return `\\mathrm{e}^{${tex(a)}}`;
    const name = n.v === "Re" || n.v === "Im" ? `\\operatorname{${n.v}}` : `\\${n.v}`;
    return ["num", "var"].includes(a.k) || (a.k === "*" && first(a).k !== "fun" && level(a) === 2 && !/\\left|\\frac/.test(tex(a))) ? `${name}${up} ${tex(a)}` : `${name}${up}\\left(${tex(a)}\\right)`;
  }
  /* ---- values: every number is complex, [re, im] ---- */
  const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], div = ([a, b], [c, d]) => { const q = c * c + d * d; return [(a * c + b * d) / q, (b * c - a * d) / q]; };
  const exp = ([a, b]) => [Math.exp(a) * Math.cos(b), Math.exp(a) * Math.sin(b)], ln = ([a, b]) => [Math.log(Math.hypot(a, b)), Math.atan2(b, a)];
  const add = (x, y) => [x[0] + y[0], x[1] + y[1]], sub = (x, y) => [x[0] - y[0], x[1] - y[1]], I = [0, 1];
  const real = (f) => (z) => (z[1] === 0 ? f(z[0]) : null);
  const F = {
    exp, ln, sqrt: (z) => (z[1] === 0 ? (z[0] >= 0 ? [Math.sqrt(z[0]), 0] : [0, Math.sqrt(-z[0])]) : exp(mul([0.5, 0], ln(z)))), abs: (z) => [Math.hypot(...z), 0], Re: (z) => [z[0], 0], Im: (z) => [z[1], 0],
    sin: ([a, b]) => [Math.sin(a) * Math.cosh(b), Math.cos(a) * Math.sinh(b)], cos: ([a, b]) => [Math.cos(a) * Math.cosh(b), -Math.sin(a) * Math.sinh(b)], tan: (z) => div(F.sin(z), F.cos(z)),
    sinh: ([a, b]) => [Math.sinh(a) * Math.cos(b), Math.cosh(a) * Math.sin(b)], cosh: ([a, b]) => [Math.cosh(a) * Math.cos(b), Math.sinh(a) * Math.sin(b)],
    arctan: (z) => (z[1] === 0 ? [Math.atan(z[0]), 0] : [NaN, NaN]), arcsin: (z) => (z[1] === 0 ? [Math.asin(z[0]), 0] : [NaN, NaN]), arccos: (z) => (z[1] === 0 ? [Math.acos(z[0]), 0] : [NaN, NaN]),
  };
  function pow(a, b) {
    if (b[1] === 0 && Number.isInteger(b[0]) && Math.abs(b[0]) <= 64) { let r = [1, 0]; for (let i = 0; i < Math.abs(b[0]); i++) r = mul(r, a); return b[0] < 0 ? div([1, 0], r) : r; }
    if (a[1] === 0 && b[1] === 0 && a[0] >= 0) return [a[0] ** b[0], 0];
    return a[0] === 0 && a[1] === 0 ? [0, 0] : exp(mul(b, ln(a)));
  }
  function value(n, env) {
    const v = (x) => value(x, env);
    switch (n.k) {
      case "num": return [n.v, 0];
      case "var": if (Object.hasOwn(env, n.v)) { const x = env[n.v]; return Array.isArray(x) ? x : [x, 0]; } if (n.v === "pi") return [Math.PI, 0]; if (n.v === "e") return [Math.E, 0]; if (n.v === "i") return I; return [NaN, NaN];
      case "()": return v(n.a); case "neg": { const [a, b] = v(n.a); return [-a, -b]; }
      case "+": return add(v(n.a), v(n.b)); case "-": return sub(v(n.a), v(n.b)); case "*": return mul(v(n.a), v(n.b)); case "/": return div(v(n.a), v(n.b));
      case "^": return pow(v(n.a), v(n.b)); case "fun": return F[n.v](v(n.a));
      case "list": case "=": return [NaN, NaN];
    }
  }
  const names = (n, set = new Set()) => { if (!n || typeof n !== "object") return set; if (n.k === "var") set.add(n.v); for (const x of [n.a, n.b].flat()) names(x, set); return set; };
  const SEEDS = [0.37, 0.83, 1.19, 0.61, 1.43, 0.29];
  const env = (vars, j) => Object.fromEntries(vars.map((v, i) => [v, SEEDS[j] * (1 + 0.271 * i) + 0.113 * ((i * 7 + j * 3) % 5)]));
  const near = (x, y) => Math.hypot(x[0] - y[0], x[1] - y[1]) <= 1e-9 * (1 + Math.hypot(...x) + Math.hypot(...y));
  /* same value, or with scale the same up to one number that is not 0 */
  function agree(a, b, scale) {
    const vars = [...new Set([...a, ...b].flatMap((x) => [...names(x)]))].filter((v) => !["pi", "e", "i"].includes(v)).sort(); let seen = 0, k = null;
    for (let j = 0; j < SEEDS.length; j++) {
      const at = env(vars, j), x = a.map((n) => value(n, at)), y = b.map((n) => value(n, at));
      if ([...x, ...y].flat().some((q) => !Number.isFinite(q))) continue;
      seen++;
      if (scale) { const m = y.reduce((best, q, i) => (Math.hypot(...q) > Math.hypot(...y[best]) ? i : best), 0); if (Math.hypot(...y[m]) < 1e-9) { if (x.some((q) => Math.hypot(...q) > 1e-9)) return false; continue; } const c = div(x[m], y[m]); if (Math.hypot(...c) < 1e-9 || (k && !near(k, c) && scale === "one")) return false; k ??= c; if (!x.every((q, i) => near(q, mul(c, y[i])))) return false; }
      else if (!x.every((q, i) => near(q, y[i]))) return false;
    }
    return seen >= 3;
  }
  /* (3, 1, 2)+t(3, -1, -2) -> one vector */
  function spread(n) {
    if (!n || ["num", "var"].includes(n.k)) return n;
    if (n.k === "()") { const a = spread(n.a); return a.k === "list" ? a : { ...n, a }; }
    if (n.k === "list") return { ...n, a: n.a.map(spread) };
    const a = spread(n.a), b = n.b ? spread(n.b) : null, one = { ...n, a, ...(b ? { b } : {}) };
    if (a.k !== "list" && b?.k !== "list") return one;
    if (n.k === "neg") return { k: "list", a: a.a.map((x) => ({ k: "neg", a: x })) };
    if ("+-".includes(n.k) && a.k === "list" && b.k === "list" && a.a.length === b.a.length) return { k: "list", a: a.a.map((x, i) => ({ k: n.k, a: x, b: b.a[i] })) };
    if (n.k === "*" && a.k !== b.k && (a.k === "list" || b.k === "list")) return { k: "list", a: (a.k === "list" ? a : b).a.map((x) => ({ k: "*", a: a.k === "list" ? b : a, b: x })) };
    if (n.k === "/" && a.k === "list" && b.k !== "list") return { k: "list", a: a.a.map((x) => ({ k: "/", a: x, b })) };
    return one;
  }
  /* 8*0.607 for 8e^(-1/2): right when the difference is no more than the rounding of the decimals in it, and that is small */
  function rounded(a, b) {
    const nums = [], find = (n) => { if (!n || typeof n !== "object") return; if (n.k === "num" && /\./.test(n.s)) nums.push(n); for (const x of [n.a, n.b].flat()) find(x); }; find(a);
    if (!nums.length || [...names(a), ...names(b)].some((v) => !["pi", "e"].includes(v))) return false;
    const x = value(a, {}), y = value(b, {}); let may = 0;
    for (const n of nums) { const was = n.v; n.v += 0.51 * 10 ** -n.s.split(".")[1].length; may += Math.hypot(value(a, {})[0] - x[0]); n.v = was; }
    return Math.abs(x[1]) < 1e-9 && Math.abs(y[1]) < 1e-9 && may <= 0.01 * Math.abs(y[0]) && Math.abs(x[0] - y[0]) <= may;
  }
  const lhs = (n) => ({ k: "-", a: n.a, b: n.b });
  function same(mine, right, o = {}) {
    const b = bare(spread(typeof right === "string" ? parse(right) : right)); let a = bare(spread(typeof mine === "string" ? parse(mine, b.k !== "list") : mine));
    if (b.k !== "=" && a.k === "=") a = bare(bare(a.a).k === "var" ? a.b : a); // "t = 0" is as good as "0"
    if (a.k === "=" || b.k === "=") return a.k === b.k && agree([lhs(a)], [lhs(b)], "one");
    if (a.k !== "list" && b.k !== "list") { const dec = (n) => (n.k === "num" && /\./.test(n.s) ? n : n.k === "neg" ? dec(n.a) : null), d = dec(a); if (d && ![...names(b)].some((v) => !["pi", "e"].includes(v))) { const x = value(a, {}), y = value(b, {}), places = d.s.split(".")[1].length; if (places >= 2) return Math.abs(x[0] - y[0]) <= 0.51 * 10 ** -places && Math.abs(y[1]) < 1e-9; } return agree([a], [b]) || rounded(a, b); }
    if (a.k !== b.k || a.a.length !== b.a.length) return false;
    const x = a.a.map(bare), y = b.a.map(bare);
    if (o.set) { const left = [...y]; return x.every((n) => { const i = left.findIndex((m) => same(n, m)); if (i < 0) return false; left.splice(i, 1); return true; }); }
    if ([...x, ...y].some((n) => n.k === "list" || n.k === "=")) return x.every((n, i) => same(n, y[i]));
    return agree(x, y, o.scale ? "one" : false);
  }
  globalThis.MATHS = { parse, tex: (s, comma) => tex(bare(parse(s, comma))), same, value, bare, at: (s) => { const n = bare(parse(s)), l = n.k === "list" ? n.a : [n]; return (env) => l.map((x) => value(x, env)[0]); } };
})();
