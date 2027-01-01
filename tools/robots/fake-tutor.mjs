// Stands in for the tutor command of server/server.mjs: reads one question, streams a fixed answer in the same format.
const FIGURE = {
  box: [-3, 3, -1, 5], axes: ["x", "y"], slide: { name: "s", from: "-2", to: "2", start: "1", label: "točka x" }, note: "Modra črta je tangenta.",
  items: [{ curve: "(t, t^2)", t: ["-2.2", "2.2"], look: "dark" }, { curve: "(s+t, s^2+2s t)", t: ["-1", "1"], look: "main" }, { point: "(s, s^2)", label: "T" }],
};
const block = (kind, text) => `\n\n\`\`\`${kind}\n${text}\n\`\`\`\n`;
const figure = JSON.stringify(FIGURE), half = figure.length >> 1;
const ANSWERS = [ // the first one that fits the last question, in pieces as they arrive
  [/nariši/i, [`To je **tangenta** na krivuljo.\n\n\`\`\`graf\n${figure.slice(0, half)}`, `${figure.slice(half)}\n\`\`\`\nPremakni točko.`]],
  [/pokvarjen/i, [`Poskus.${block("graf", '{"box":[1],"items":[{"curve":"alert(1)"}]}')}Konec.`]],
  [/motor/i, [`Tako je videti.${block("slika", "A clean flat illustration of an electric motor")}`]],
  [/./, ["Manjka **notranji odvod** $\\frac{3}{13}$. ", "<img src=x onerror=alert(1)> $$x^2$$"]],
];

let input = "";
for await (const part of process.stdin.setEncoding("utf8")) input += part;
const last = input.slice(input.lastIndexOf("Študent:")).split("\\n")[0];
for (const text of ANSWERS.find(([words]) => words.test(last))[1]) {
  console.log(JSON.stringify({ type: "stream_event", event: { delta: { type: "text_delta", text } } }));
  await new Promise((done) => setTimeout(done, 150));
}
