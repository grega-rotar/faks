// Everything the robots know about the app's markup and state. It runs inside the page, before the app.
// When a page is redesigned, change the selectors here and nowhere else. The robots only use ROBOT.
window.ROBOT = (() => {
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const shown = (el) => { const r = el?.getBoundingClientRect(); return !!r && r.width > 0 && r.height > 0; };
  const first = (selector) => all(selector).find(shown);
  const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
  const until = async (test, ms = 5000) => { for (const end = performance.now() + ms; ;) { const got = test(); if (got || performance.now() > end) return got; await sleep(15); } };
  const painted = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  const set = (input, text) => { input.value = text; input.dispatchEvent(new Event("input", { bubbles: true })); };
  const screenWidth = () => document.documentElement.clientWidth; // innerWidth grows together with a page that is too wide
  const FIGURE = ".figfull svg.fig, .figbox svg.fig";

  const api = {
    all, shown, first, sleep, until, painted, screenWidth,
    SELECTORS: {
      field: ".dock input", begin: ".begin", check: ".dock form .btn.main", mathKey: '.keys button[data-k="^"]', start: ".hero .start", burger: ".burger", askButton: ".ask-btn",
      zoomIn: "[data-z=in]", zoomOut: "[data-z=out]", zoomReset: "[data-z=reset]", fullScreen: "[data-z=full]", play: ".play",
      views: { top: "[data-z=top]", front: "[data-z=front]", side: "[data-z=side]" },
    },
    async middleOf(selector) { // waits until the element stands still, and scrolls it free if something covers it
      const el = await until(() => first(selector), 2000); if (!el) return null;
      const box = el.getBoundingClientRect(); if (box.top < 0 || box.bottom > innerHeight) el.scrollIntoView({ block: "center" });
      for (const again of [true, false]) {
        let x, y; for (let same = 0, i = 0; same < 3 && i < 60; i++) { await painted(); await sleep(30); const r = el.getBoundingClientRect(), now = [r.left + r.width / 2, r.top + r.height / 2]; same = now[0] === x && now[1] === y ? same + 1 : 0; [x, y] = now; }
        const hit = document.elementFromPoint(x, y);
        if (hit && (el.contains(hit) || hit.contains(el))) return [x, y];
        if (again) el.scrollIntoView({ block: "center" });
      }
      return null;
    },

    /* ---- pages ---- */
    async ready() { if (!(await until(() => typeof META !== "undefined" && META && Object.keys(TOPICS_).length && here && document.querySelector("#view").children.length, 30000))) throw new Error("the app did not start"); await AI.ready; await document.fonts.ready; },
    async goTo(hash) { // by way of home, so that the page is always made again
      const text = /^#\/(vodic|[a-z]+\/(nacrt|\d+-\d+))/.test(hash);
      clicked = true;
      if (location.hash !== "#/" && location.hash) { location.hash = "#/"; await until(() => here.page === ""); }
      if (hash !== "#/") {
        clicked = true; location.hash = hash;
        const page = hash.split("/")[1];
        if (!(await until(() => here.page.split("/")[0] === page && (!text || document.querySelector(".text")), 15000))) throw new Error(`${hash} did not open`);
      }
      await painted();
      await until(() => all("#view img").every((i) => i.complete || !shown(i) || i.loading === "lazy"), 5000);
    },
    session(ids, i = 0) { S.session = { title: "Robot", back: "#/teme", ids, i, review: false }; },
    questionWithSolution: () => Object.values(Q).find((q) => q.q && q.s).id,
    syncNow: () => sync(),

    /* ---- what may be wrong with a page ---- */
    sideways: () => document.documentElement.scrollWidth > screenWidth() + 1,
    outside() { // visible things that stick out of the screen and can't be reached by scrolling their own box
      const found = [];
      for (const el of all("button, a, p, h1, h2, h3, li, input, img, canvas, label, .opt, .note, .figbox, .figbar, .term")) {
        const r = el.getBoundingClientRect();
        if (!r.width || (r.right <= screenWidth() + 1 && r.left >= -1) || el.closest(".skip, .tutor, svg, .katex, #side, dialog:not([open])")) continue;
        let box = el.parentElement, scrolls = false;
        for (; box && box !== document.body && !scrolls; box = box.parentElement) scrolls = /auto|scroll/.test(getComputedStyle(box).overflowX);
        if (!scrolls) found.push(`${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 24)}" ${Math.round(r.left)}..${Math.round(r.right)}`);
      }
      return found;
    },
    faults() { // in the text of a problem
      const found = [];
      if (api.sideways()) found.push(`page is ${document.documentElement.scrollWidth} px wide`);
      for (const e of all('.work .katex-error, .work .katex [style*="cc0000"], .work .katex [style*="rgb(204, 0, 0)"]')) found.push(`formula ${e.textContent.slice(0, 60)}`);
      const words = all(".book p, .note, .opt, .ask").map((e) => { const copy = e.cloneNode(true); all(".katex", copy).forEach((x) => x.remove()); return copy.textContent; }).join(" ");
      const raw = words.match(/.{0,20}(\*\*|\$|\\frac|undefined|NaN|\[object).{0,20}/); if (raw) found.push(`raw text ${raw[0]}`);
      for (const e of all(".opt, .note, .lines p")) if (e.scrollWidth > e.clientWidth + 2) found.push(`cut off ${e.textContent.slice(0, 40)}`);
      return found;
    },

    /* ---- solving a problem ---- */
    async openProblem(id, n) { const page = n === "start" ? n : n + 1; await api.goTo(`#/r/${id}/${page}`); if (!(await until(() => W.id === id && W.n === n))) throw new Error(`${id}/${page} did not open`); },
    begin: () => first(".begin")?.click(), // a fresh problem shows one button until its first question is on the screen
    async start(id, n, solved = 0) { // with the first steps already solved
      const steps = api.problem(id, n).steps;
      P.at[key(id, n)] = JSON.stringify({ t: Date.now(), v: steps.slice(0, solved).map((s) => (s.pick ? String(s.pick.findIndex((o) => o.ok)) : s.answer ?? "-")) });
      await api.openProblem(id, n);
    },
    problem: (id, n) => (n === "start" ? TOPICS_[id].start : TOPICS_[id].tasks[n]),
    stepsDone: () => W.v.length, answers: () => [...W.v], isSolved: (id, n) => taskDone(id, n) && !!first(".won"), topicIsDone: (id) => !TOPICS_[id].page || isDone(TOPICS_[id].page),
    field: () => first(".dock input"),
    async answer(text) { api.begin(); set(api.field(), text); document.querySelector(".dock form").requestSubmit(); await sleep(0); },
    options: () => all(".lines .opt"), goOn: () => document.querySelector("[data-go]").click(),
    saidWrong: () => shown(document.querySelector(".note.bad")), saidHint: () => shown(document.querySelector(".note.tip")), noteText: () => document.querySelector(".note")?.textContent || "",
    help: (name) => document.querySelector(`[data-h=${name}]`)?.click(), // hint, show, final, again
    stepShown: () => !!document.querySelector(".given"),

    /* ---- the figure: now SVG. For another engine these are the only functions to write again ---- */
    hasFigure: () => !!first(FIGURE),
    figureFault() {
      const svg = first(FIGURE); if (!svg) return "no figure";
      return !svg.querySelector("path, circle") ? "empty figure" : /NaN|Infinity/.test(svg.innerHTML) ? "NaN in the figure" : "";
    },
    figure() { // size: how big things in the figure are drawn, picture: changes whenever the drawing does
      const svg = first(FIGURE), r = svg.getBoundingClientRect(), axes = all(".axis", svg).map((a) => a.getAttribute("d").match(/-?[\d.]+/g).map(Number));
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, top: r.top + scrollY, size: Math.max(...axes.map((a) => Math.hypot(a[2] - a[0], a[3] - a[1]))), picture: svg.innerHTML };
    },
    async showFigure() { const el = first(FIGURE); el.scrollIntoView({ block: el.closest(".figfull") || innerHeight > 700 ? "center" : "start" }); if (innerHeight <= 700) scrollBy(0, -80); await painted(); return api.figure(); },
    async turnFrames(n) { // drags the figure a little in every frame and gives back how long each frame took
      const el = first(FIGURE), r = el.getBoundingClientRect(), y = r.top + r.height / 2, x = (i) => r.left + r.width * (0.5 + 0.3 * Math.sin(i / 15)), times = [];
      const send = (type, i) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77, pointerType: "touch", isPrimary: true, clientX: x(i), clientY: y }));
      send("pointerdown", 0); let last = await new Promise(requestAnimationFrame);
      for (let i = 1; i <= n; i++) { send("pointermove", i); const now = await new Promise(requestAnimationFrame); times.push(now - last); last = now; }
      send("pointercancel", n); return times;
    },
    sliders: () => all(".figbox .slide, .figfull .slide").filter(shown), slide: (input, value) => set(input, value),
    isFullScreen: () => !!document.querySelector(".figfull"), figureHasViews: () => !!first(".views"),
    fullScreenFits() {
      const box = document.querySelector(".figfull");
      return box.scrollWidth <= screenWidth() + 1 && all("button, input", box).every((x) => { const r = x.getBoundingClientRect(); return !r.width || (r.left >= 0 && r.right <= screenWidth() && r.bottom <= innerHeight); });
    },

    /* ---- the tutor ---- */
    tutor: {
      on: () => AI.on, ask: (text) => ask(text), toggle: () => ACT.chat(), panelOpen: () => document.body.classList.contains("chat"), context: () => place_now(),
      messages: () => all(".talk .msg").length, panel: () => document.querySelector(".talk"), box: () => { const r = document.querySelector(".tutor").getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; },
      tapText(selector) { const el = first(selector), r = el.getClientRects()[0]; el.scrollIntoView({ block: "center" }); getSelection().removeAllRanges(); const q = el.getBoundingClientRect(); el.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: q.left + Math.min(q.width, r.width) / 2, clientY: q.top + q.height / 2 })); },
      choices: () => first(".pop"), choose: (name) => document.querySelector(`[data-p=${name}]`).click(), // explain, example, draw
      explanation: () => document.querySelector(".ex"), explained: () => first(".ex .then button"), then: (name) => document.querySelector(`[data-n=${name}]`).click(), closeExplanation: () => document.querySelector(".ex .x").click(),
      statement: ".ask", formula: ".ask .katex", paragraph: ".text > p:not(.to-task):not(.row)", drawn: ".made svg", offer: ".talk .offer",
    },
    lesson: { terms: () => all(".term"), told: () => document.querySelector(".told-term"), stepButtons: () => all(".more-steps"), hiddenSteps: () => all(".later").length },
  };
  return api;
})();
