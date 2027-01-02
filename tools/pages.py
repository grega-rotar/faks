# /// script
# requires-python = ">=3.11"
# dependencies = ["markdown-it-py", "pyyaml"]
# ///
"""Turn the Markdown guides into the data of the web app:  uv run tools/pages.py

index.html with html/assets/ is the app (written by hand), html/data/ comes from here.
A Slovenian version in slovensko/<same path> is used when it exists; it must have
the same headings in the same order, and the link targets of the original.
"""
import html
import json
import os
import re
from pathlib import Path
from urllib.parse import quote, unquote

import yaml
from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "html/data"
SUBJECTS = [   # folder, short address, plan, lessons, exam
    ("Matematika III", "mat", "PLAN.md", ["LESSONS-1.md", "LESSONS-3.md", "LESSONS-2.md"], "2027-01-18"),
    ("Komunikacijski sistemi", "ks", "PLAN.md", ["LESSONS.md"], "2027-01-20"),
    ("Osnove elektrotehnike II", "oe", "PLAN.md", ["LESSONS-1.md", "LESSONS-2.md"], "2027-01-27"),
    ("Digitalne strukture", "ds", "PLAN.md", ["LESSONS.md"], "2027-02-02"),
    ("Meritve", "meritve", "STUDY.md", ["LESSONS.md"], "2027-02-11"),
]
MONTHS = {"jan": 1, "feb": 2}
QUESTIONS = set(json.loads((ROOT / "app/data.js").read_text().removeprefix("window.DATA = ").rstrip(";\n"))["questions"])
md = MarkdownIt("commonmark", {"html": True}).enable(["table", "strikethrough"])


def slug(heading):
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", heading).strip().lower()
    return re.sub(r"[^\w\- ]", "", text).replace(" ", "-")


def headings(text):
    """[(level, text, offset)] outside code blocks"""
    out, pos, fence = [], 0, False
    for line in text.splitlines(keepends=True):
        if line.startswith("```"):
            fence = not fence
        m = None if fence else re.match(r"(#{1,6}) (.+)", line)
        if m:
            out.append((len(m[1]), m[2].strip(), pos))
        pos += len(line)
    return out


class Guide:
    """One Markdown file in one language, cut into pages. Addresses: mat/1-3, mat/nacrt."""

    def __init__(self, name, address, split, lang):
        self.name, self.lang, self.pages, self.anchors = name, lang, [], {}
        source = (ROOT / name).read_text()
        own = ROOT / "slovensko" / name
        self.translated = own.exists()
        text = own.read_text() if lang == "sl" and self.translated else source
        eng, here = headings(source), headings(text)
        if [h[0] for h in eng] != [h[0] for h in here]:
            print(f"slovensko/{name}: the headings don't match the original, so the page stays in English")
            text, here, self.translated = source, eng, False
        slugs, seen = [], {}
        for _, h, _ in eng:
            s = slug(h)
            slugs.append(s + (f"-{seen[s]}" if s in seen else ""))
            seen[s] = seen.get(s, 0) + 1
        cuts = [0] + [pos for level, _, pos in here if split and level == 2] + [len(text)]
        for i, (a, b) in enumerate(zip(cuts, cuts[1:])):
            inside = [(h, e, s) for h, e, s in zip(here, eng, slugs) if a <= h[2] < b]
            self.pages.append({"id": f"{address}-{i}" if split else address, "title": inside[0][0][1], "english": inside[0][1][1],
                               "intro": split and i == 0, "text": text[a:b], "slugs": [s for *_, s in inside],
                               "parts": [(s, h[1], e[1]) for h, e, s in inside if h[0] == 3]})
            for *_, s in inside:
                self.anchors[s] = self.pages[-1]["id"]


def inline(text, page=None, guide=None):
    """One line as HTML, with maths."""
    return render(text, page, guide).strip().removeprefix("<p>").removesuffix("</p>")


def render(text, page, guide):
    keep = []

    def hold(tex, block=False):
        tag = "div" if block else "span"
        keep.append(f'<{tag} class="tex">{html.escape(tex.strip())}</{tag}>')
        return f"\x02{len(keep) - 1}\x03"

    def diagram(m):
        keep.append(f'<pre class="mermaid">{html.escape(m[1])}</pre>')
        return f"\n\n\x02{len(keep) - 1}\x03\n\n"

    text = re.sub(r"^[ ]*```math\n(.*?)^[ ]*```", lambda m: f"\n\n{hold(m[1], True)}\n\n", text, flags=re.S | re.M)
    text = re.sub(r"^```mermaid\n(.*?)^```", diagram, text, flags=re.S | re.M)
    parts = re.split(r"(^[ ]*```.*?^[ ]*```)", text, flags=re.S | re.M)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r"\$`(.+?)`\$", lambda m: hold(m[1]), parts[i])
        if guide:
            parts[i] = re.sub(r"(?<![\\$`])\$([^$\n`]+?)\$", lambda m: hold(m[1]), parts[i])
    body = md.render("".join(parts))
    if page:
        ids = iter(page["slugs"])
        body = re.sub(r"<h([1-6])>", lambda m: f'<h{m[1]} id="{next(ids)}">', body)
        body = re.sub(r'(href|src)="([^"]+)"', lambda m: f'{m[1]}="{link(html.unescape(m[2]), page, guide)}"', body)
        words = LABELS[guide.lang]
        body = re.sub(r">(?:<code>)?(PLAN|STUDY|LESSONS|README|QUESTIONS)(?:-(\d))?(?:\.md)?(?:</code>)?</a>",
                      lambda m: f">{words[m[1]]}{' ' + m[2] if m[2] else ''}</a>", body)
        body = re.sub(r"<p>(?=<strong>(?:In one sentence|V enem stavku|Z enim stavkom|V eni povedi))", '<p class="lead">', body)
        body = questions(body, page, guide)
    body = re.sub(r"<blockquote>\s*<p>\[!(\w+)\]\s*", r'<blockquote class="\1"><p>', body)
    body = re.sub(r"<table>.*?</table>", lambda m: f'<div class="wide">{m[0]}</div>', body, flags=re.S)
    body = re.sub(r"<li>\[ \] (.*?)</li>", r'<li class="tick"><label><input type="checkbox"><span>\1</span></label></li>', body, flags=re.S)
    body = re.sub(r"<p>(\x02\d+\x03)</p>", lambda m: m[1] if keep[int(m[1][1:-1])].startswith(("<div", "<pre")) else m[0], body)
    return re.sub(r"\x02(\d+)\x03", lambda m: keep[int(m[1])], body)


LABELS = {"sl": {"PLAN": "načrt", "STUDY": "vodič", "LESSONS": "lekcije", "README": "začetna stran", "QUESTIONS": "naloge"},
          "en": {"PLAN": "the plan", "STUDY": "the guide", "LESSONS": "the lessons", "README": "the start page", "QUESTIONS": "the problems"}}


def link(url, page, guide):
    """A path in the repo becomes a page of the app, anything else stays a file."""
    if re.match(r"[a-z]+:", url):
        return html.escape(url)
    name, _, anchor = unquote(url).partition("#")
    target = (ROOT / guide.name).parent / name if name else ROOT / guide.name
    target = str(Path(re.sub(r"[^/]+/\.\./", "", str(target.relative_to(ROOT)))))
    if target == "STUDY.md" and anchor == "day-by-day":
        return "#/koledar"
    target = target.replace("Matematika III/PLAN.html", "Matematika III/PLAN.md")
    if target in GUIDES[guide.lang]:
        g = GUIDES[guide.lang][target]
        return f"#/{g.anchors.get(anchor, g.pages[0]['id'])}" + (f"/{anchor}" if anchor in g.anchors else "")
    if target == "README.md":
        return "#/teme" if anchor == "practice-app" else "#/"
    if target.endswith("text/QUESTIONS.md") or target == "app/index.html":
        return "#/teme"
    return quote(target) + ("#" + quote(anchor) if anchor else "")


def questions(body, page, guide):
    """Past questions open in the practice app, with the solution covered."""
    math, oe = "Matematika" in guide.name, "elektrotehnike" in guide.name

    def one(m):
        ref = m[1].replace(" ", "_")
        number = m[2]
        qid = f"oe:{ref}:{number}" if re.fullmatch(r"\d{4}_\d\d_\d\d", ref) else f"mat:{ref}:{number}"
        if qid not in QUESTIONS or ref.startswith("K") and not math or qid.startswith("mat") and oe:
            return m[0]
        return f'<a class="q" href="#/naloga/{qid}">{m[0]}</a>'

    out = []
    for piece in re.split(r"(<a .*?</a>|<pre.*?</pre>)", body, flags=re.S):
        out.append(piece if piece.startswith(("<a ", "<pre")) else re.sub(
            r"(?<![\w>])((?:K[12] )?\d{4}(?:_\d\d_\d\d|_\d)?) (?:no\.|št\.) (\d)(?!\d)", one,
            re.sub(r"<code>((?:K[12] )?\d{4}(?:_\d)?(?:_\d\d_\d\d)? (?:no\.|št\.) \d)</code>", r" \1", piece)))
    return "".join(out).replace("  <a", " <a")


GUIDES = {"sl": {}, "en": {}}


def numbers(spec):
    """'1–3' -> 1 2 3, '12 and 13' -> 12 13"""
    out = []
    for a, b in re.findall(r"(\d+)(?:–(\d+))?", spec):
        out += range(int(a), int(b or a) + 1)
    return out


def lessons_of(subject, original):
    """Addresses of the lessons of one block, read from the English row."""
    want = []      # (folder, start of the heading, part)
    if "Mat III" in subject:
        part = re.search(r"[Ll]essons? (0\.\d)", original)
        if part:
            want.append(("Matematika III", r"Step 0:", part[1]))
        if "First part of LESSONS-3" in original:
            want.append(("Matematika III", r"Before step 12", None))
        for spec in re.findall(r"[Ss]teps? (\d+(?:(?:–| and |, )\d+)*)", original):
            want += [("Matematika III", rf"Step {n}:", None) for n in numbers(spec)]
    want += [("Komunikacijski sistemi", rf"L{n}\b", None) for n in re.findall(r"KS lesson L(\d+)", original)]
    want += [("Osnove elektrotehnike II", rf"{n}\b", None) for n in re.findall(r"[Ll]esson ([FB]\d)", original)]
    if subject == "DS":
        want += [("Digitalne strukture", rf"L{n}\b", None) for n in re.findall(r"Lesson L(\d+)", original)]
    if subject == "Meritve":
        for spec in re.findall(r"[Ss]tage (\d+(?:–\d+)?)", original):
            want += [("Meritve", rf"Stage {n}:", None) for n in numbers(spec)]
    out = []
    for folder, start, part in want:
        for name, g in GUIDES["en"].items():
            for p in g.pages if name.startswith(folder + "/LESSONS") else []:
                if re.match(start, p["english"]) and p["id"] not in [x[0] for x in out]:
                    out.append([p["id"], next((s for s, _, e in p["parts"] if part and e.startswith(part)), "")])
    return out


SUBJECT = {"Mat III": "mat", "KS": "ks", "OE II": "oe", "DS": "ds", "Meritve": "meritve"}


def days():
    """The daily plan, in both languages."""
    def rows(lang):
        text = GUIDES[lang]["STUDY.md"].pages[0]
        found = headings(text["text"])
        start = found[text["slugs"].index("day-by-day")][2]
        return [x for x in text["text"][start:].splitlines() if x.startswith("|")]

    sl, en, out, date = rows("sl"), rows("en"), {}, None
    if len(sl) != len(en):
        raise SystemExit("slovensko/STUDY.md: the daily tables have a different number of rows")
    for both in zip(sl, en):
        a, b = ([c.strip() for c in x.strip()[1:-1].split("|")] for x in both)
        m = re.match(r"\*\*\w+ (\d+) (\w{3})", b[0])
        if m and m[2].lower() in MONTHS:
            date = f"2027-{MONTHS[m[2].lower()]:02d}-{int(m[1]):02d}"
        elif b[0] or not date:
            continue
        if len(b) == 3:
            blocks = [("09:00–12:00", "Meritve", a[1], b[1], "", ""), ("14:00–17:00", "Meritve", a[2], b[2], "", "")]
        else:
            blocks = [(b[1], b[2], a[3], b[3], a[4], b[4])]
        for time, subject, tsl, ten, wsl, wen in blocks:
            page = {"id": "", "slugs": []}
            out.setdefault(date, []).append({
                "time": time, "subjects": [SUBJECT[s] for s in subject.split(" + ") if s in SUBJECT],
                "sl": [inline(tsl, page, GUIDES["sl"]["STUDY.md"]), inline(wsl, page, GUIDES["sl"]["STUDY.md"])],
                "en": [inline(ten, page, GUIDES["en"]["STUDY.md"]), inline(wen, page, GUIDES["en"]["STUDY.md"])],
                "lessons": lessons_of(subject, f"{ten} {wen}"),
                "papers": [f"{'oe' if subject == 'OE II' else 'mat'}:{p}" for p in re.findall(r"Full exam (\d{4}_\d(?:\d_\d\d)?)", ten + wen)]})
    return out


def plain(body):
    body = re.sub(r'<(span|div) class="tex">.*?</\1>|<pre class="mermaid">.*?</pre>', " ", body, flags=re.S)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", body))).strip()


def rich(text):
    """Short text of a guided problem: $maths$ for the browser, **bold**, an empty line is a break."""
    if text in (None, ""):
        return ""
    kept = []

    def keep(m):
        kept.append(f'<div class="tex">{html.escape(m[1].strip())}</div>' if m[1] else f'<span class="tex">{html.escape(m[2])}</span>')
        return f"\x00{len(kept) - 1}\x00"

    out = html.escape(re.sub(r"\$\$(.+?)\$\$|\$(.+?)\$", keep, str(text).strip(), flags=re.S))
    out = re.sub(r"\n[ \t]*\n", "<br><br>", re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", out, flags=re.S))
    def put(m):   # a short formula keeps the full stop behind it on its line
        x = kept[int(m[2])]
        return f'<span class="nb">{m[1]}{x}{m[3]}</span>' if (m[1] or m[3]) and x.startswith("<span") and len(x) < 60 else f"{m[1]}{x}{m[3]}"

    out = re.sub("([(»]?)\x00(\\d+)\x00([.,:;?!)«]*)", put, out)
    return re.sub(r"(<br><br>)?\s*(<div.*?</div>)\s*(<br><br>)?", r"\2", out, flags=re.S)


def source(paper):
    """K1_2026 no. 1 -> 1. kolokvij 2026, naloga 1"""
    m = re.fullmatch(r"K(\d)_(\d{4}) no\. (\w+)", paper)
    if m:
        return f"{m[1]}. kolokvij {m[2]}, naloga {m[3]}"
    m = re.fullmatch(r"(\d{4})_(\d\d)_(\d\d) no\. (\w+)", paper)
    if m:
        return f"Izpit {int(m[3])}. {int(m[2])}. {m[1]}, naloga {m[4]}"
    m = re.fullmatch(r"(\d{4})_(\d) no\. (\w+)", paper)
    return f"Izpit {m[1]}, {m[2]}. rok, naloga {m[3]}" if m else html.escape(paper)


def long(text):
    """Longer text of a guided problem: every paragraph and every formula stands on its own, so that each can be tapped."""
    parts = re.split(r"<br><br>|(?=<div)|(?<=</div>)", rich(text))
    return "".join(x if x.startswith("<div") else f"<p>{x.strip()}</p>" for x in parts if x.strip())


def one_step(s):
    s = {k: v for k, v in s.items() if k != "check"}
    s |= {k: rich(s[k]) for k in ("say", "hint", "why") if k in s} | {k: long(s[k]) for k in ("more",) if k in s}
    if "answer" in s:
        s["answer"] = str(s["answer"])
    if "also" in s:
        s["also"] = [str(a) for a in s["also"]]
    if "wrong" in s:
        s["wrong"] = {str(k): rich(v) for k, v in s["wrong"].items()}
    if "pick" in s:
        s["pick"] = [{**o, "a": rich(o["a"]), **({"why": rich(o["why"])} if o.get("why") else {})} for o in s["pick"]]
    return s


def work(x):
    """What a problem and the start of a topic share: steps and a figure."""
    fig = x.get("figure")
    if fig:
        fig = {**fig, **({"note": rich(fig["note"])} if fig.get("note") else {})}
        if fig.get("slide"):
            fig["slide"] = {**fig["slide"], "label": rich(fig["slide"].get("label", fig["slide"]["name"]))}
    return {"steps": [one_step(s) for s in x["steps"]], **({"figure": fig} if fig else {})}


def topics():
    """Guided problems from naloge/."""
    out = {}
    for file in sorted((ROOT / "naloge").glob("*/*.yaml"), key=lambda f: (f.parent.name, int(f.stem))):
        try:
            topic = yaml.safe_load(file.read_text())
            tasks = []
            for x in topic["tasks"]:
                final = {**x["final"], "answer": str(x["final"]["answer"])} if x.get("final") else None
                tasks.append({"name": rich(x["name"]), "source": source(str(x["paper"])), "ask": rich(x["ask"]), "idea": rich(x["idea"]), **work(x),
                              **({"pts": x["pts"]} if x.get("pts") else {}), **({"final": final} if final else {}),
                              **({"plain": rich(x["plain"])} if x.get("plain") else {}), **({"written": long(x["written"])} if x.get("written") else {})})
            start = topic.get("start")
            out[topic["id"]] = {"id": topic["id"], "title": rich(topic["title"]), "goal": rich(topic["goal"]), "page": topic["page"], "keys": topic.get("keys", []),
                                **({"start": {"about": rich(start["about"]), **work(start)}} if start else {}), "tasks": tasks}
        except Exception as e:  # noqa: BLE001
            print(f"left out {file.relative_to(ROOT)}: {type(e).__name__} {e}")
    return out


WRITTEN = set()


def write(name, call, *values):
    OUT.mkdir(parents=True, exist_ok=True)
    new = OUT / f"{name}.{os.getpid()}"  # swapped in whole, so that an open app never finds a missing or half-written file
    new.write_text(f"FAKS.{call}({','.join(json.dumps(v, ensure_ascii=False, separators=(',', ':')) for v in values)});\n")
    new.replace(OUT / name)
    WRITTEN.add(name)


def main():
    for lang in GUIDES:
        GUIDES[lang]["STUDY.md"] = Guide("STUDY.md", "vodic", False, lang)
        for folder, short, plan, lessons, _ in SUBJECTS:
            GUIDES[lang][f"{folder}/{plan}"] = Guide(f"{folder}/{plan}", f"{short}/nacrt", False, lang)
            for name in lessons:
                n = re.search(r"\d", name)
                GUIDES[lang][f"{folder}/{name}"] = Guide(f"{folder}/{name}", f"{short}/{n[0] if n else 1}", True, lang)

    for lang in GUIDES:
        index = []
        for g in GUIDES[lang].values():
            pages = {p["id"]: render(p["text"], p, g) for p in g.pages}
            write(f"{lang}-{re.sub('[^a-z0-9]', '', next(iter(pages)).rsplit('-', 1)[0] if g.pages[0]['intro'] else next(iter(pages)))}.js", "pages", lang, pages)
            for id, body in pages.items():
                for piece in re.split(r"(?=<h[1-4] id=)", body):
                    m = re.match(r'<h[1-4] id="([^"]+)">(.*?)</h[1-4]>', piece, re.S)
                    if m:
                        index.append([id, m[1], plain(m[2]), plain(piece[m.end():])[:1500]])
        write(f"{lang}-search.js", "search", lang, index)

    plan = days()
    first = {}     # lesson -> place in the daily plan, so a subject is listed in the order it is learned
    for blocks in plan.values():
        for b in blocks:
            for id, _ in b["lessons"]:
                first.setdefault(id, len(first))
    guided = topics()
    write("tasks.js", "tasks", guided)
    by_page = {x["page"]: x["id"] for x in guided.values()}
    for blocks in plan.values():
        for b in blocks:
            b["topics"] = [by_page[id_] for id_, part in b["lessons"] if id_ in by_page and not part]
    subjects = []
    for folder, short, _, lessons, exam in SUBJECTS:
        out = []
        for name in lessons:
            for p, q in zip(GUIDES["sl"][f"{folder}/{name}"].pages, GUIDES["en"][f"{folder}/{name}"].pages):
                out.append({"id": p["id"], "intro": p["intro"], "sl": inline(p["title"]), "en": inline(q["title"]), "parts": len(p["parts"])})
        order = {}
        for n in {l["id"].rsplit("-", 1)[0] for l in out}:     # a page the plan doesn't name goes before the next one, or to the end
            place = 1e9
            for l in reversed([l for l in out if l["id"].rsplit("-", 1)[0] == n]):
                place = order[l["id"]] = first.get(l["id"], place)
        out.sort(key=lambda l: (not l["intro"], order[l["id"]]))
        subjects.append({"id": short, "name": folder, "exam": exam, "lessons": out})
    write("meta.js", "meta", {"subjects": subjects, "days": plan})
    for old in OUT.glob("*.js"):
        if old.name not in WRITTEN:
            old.unlink()
    done = sum(g.translated for g in GUIDES["sl"].values())
    print(f"{sum(len(g.pages) for g in GUIDES['sl'].values())} pages in 2 languages, {done} of {len(GUIDES['sl'])} guides in Slovenian")


if __name__ == "__main__":
    main()
