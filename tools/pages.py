# /// script
# requires-python = ">=3.11"
# dependencies = ["markdown-it-py"]
# ///
"""Turn the Markdown guides into web pages:  uv run tools/pages.py

index.html is the start page, html/<subject>/ has the plan and one page for each
lesson. A Slovenian version in slovensko/<same path> is used when it exists; it
must have the same headings in the same order, and the link targets of the original.
"""
import html
import json
import re
import shutil
from pathlib import Path
from urllib.parse import quote, unquote

from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "html"
SUBJECTS = [   # folder, short address, plan, lessons, exam
    ("Matematika III", "mat", "PLAN.md", ["LESSONS-1.md", "LESSONS-3.md", "LESSONS-2.md"], "2027-01-18"),
    ("Komunikacijski sistemi", "ks", "PLAN.md", ["LESSONS.md"], "2027-01-20"),
    ("Osnove elektrotehnike II", "oe", "PLAN.md", ["LESSONS-1.md", "LESSONS-2.md"], "2027-01-27"),
    ("Digitalne strukture", "ds", "PLAN.md", ["LESSONS.md"], "2027-02-02"),
    ("Meritve", "meritve", "STUDY.md", ["LESSONS.md"], "2027-02-11"),
]
MAT_PLAN = "Matematika III/PLAN.html"      # made by hand, in Slovenian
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
    """One Markdown file, cut into pages."""

    def __init__(self, name, address, split):
        self.name, self.dir, self.pages, self.anchors = name, Path(address).parent, [], {}
        source = (ROOT / name).read_text()
        own = ROOT / "slovensko" / name
        text = own.read_text() if own.exists() else source
        self.slovenian = own.exists()
        eng, here = headings(source), headings(text)
        if len(eng) != len(here) or [h[0] for h in eng] != [h[0] for h in here]:
            raise SystemExit(f"slovensko/{name}: the headings don't match the original")
        self.slugs, seen = [], {}
        for _, h, _ in eng:
            s = slug(h)
            self.slugs.append(s + (f"-{seen[s]}" if s in seen else ""))
            seen[s] = seen.get(s, 0) + 1
        self.title = here[0][1]
        cuts = [0] + [pos for level, _, pos in here if split and level == 2] + [len(text)]
        stem = Path(address).name
        for i, (a, b) in enumerate(zip(cuts, cuts[1:])):
            inside = [(h, s) for h, s in zip(here, self.slugs) if a <= h[2] < b]
            first = inside[0]
            page = stem if not split else f"{stem}-{i}" if i else stem
            english = eng[here.index(first[0])][1]
            self.pages.append({"english": english, "file": f"{address.rsplit('/', 1)[0]}/{page}.html", "title": first[0][1],
                               "text": text[a:b], "slugs": [s for _, s in inside]})
            for _, s in inside:
                self.anchors[s] = self.pages[-1]["file"]


def inline(text):
    """A heading as HTML, with maths."""
    return render(text, None, None).removeprefix("<p>").strip().removesuffix("</p>")


def rel(target, page):
    """Address of a repo path, seen from a page."""
    return "../" * page.count("/") + quote(target)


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
        if guide and guide.name.startswith("Meritve/STUDY"):
            parts[i] = re.sub(r"(?<![\\$`])\$([^$\n`]+?)\$", lambda m: hold(m[1]), parts[i])
    body = md.render("".join(parts))
    if page:
        ids = iter(page["slugs"])
        body = re.sub(r"<h([1-6])>", lambda m: f'<h{m[1]} id="{next(ids)}">', body)
        body = re.sub(r'(href|src)="([^"]+)"', lambda m: f'{m[1]}="{link(html.unescape(m[2]), page, guide)}"', body)
        body = re.sub(r">(?:<code>)?(PLAN|STUDY|LESSONS|README|QUESTIONS)(?:-(\d))?(?:\.md)?(?:</code>)?</a>", label, body)
        body = questions(body, page, guide)
    body = re.sub(r"<blockquote>\s*<p>\[!(\w+)\]\s*", r'<blockquote class="\1"><p>', body)
    body = re.sub(r"<table>.*?</table>", lambda m: f'<div class="wide">{m[0]}</div>', body, flags=re.S)
    body = re.sub(r"<li>\[ \] (.*?)</li>", r'<li class="tick"><label><input type="checkbox"><span>\1</span></label></li>', body, flags=re.S)
    body = re.sub(r"<p>(\x02\d+\x03)</p>", lambda m: m[1] if keep[int(m[1][1:-1])].startswith(("<div", "<pre")) else m[0], body)
    return re.sub(r"\x02(\d+)\x03", lambda m: keep[int(m[1])], body)


def label(m):
    """A link called PLAN.md or LESSONS-2 gets a name for the reader."""
    return ">" + {"PLAN": "the plan", "STUDY": "the daily plan", "LESSONS": "the lessons",
                  "README": "the start page", "QUESTIONS": "the practice app"}[m[1]] + (f", part {m[2]}" if m[2] else "") + "</a>"


def link(url, page, guide):
    if re.match(r"[a-z]+:", url):
        return html.escape(url)
    name, _, anchor = unquote(url).partition("#")
    target = (ROOT / guide.name).parent / name if name else ROOT / guide.name
    target = str(Path(re.sub(r"[^/]+/\.\./", "", str(target.relative_to(ROOT)))))
    if target == "Matematika III/PLAN.md":
        step = re.match(r"step-(\d+)", anchor)
        return rel(MAT_PLAN, page["file"]) + (f"#k{step[1]}" if step else "")
    if target in GUIDES:
        g = GUIDES[target]
        file = g.anchors.get(anchor, g.pages[0]["file"])
        if file == page["file"] and anchor:
            return "#" + quote(anchor)
        return rel(file, page["file"]) + ("#" + quote(anchor) if anchor else "")
    if target == "README.md":
        return rel("app/index.html" if anchor == "practice-app" else "index.html", page["file"])
    if target.endswith("text/QUESTIONS.md"):
        return rel("app/index.html", page["file"]) + "#topics"
    return rel(target, page["file"]) + ("#" + quote(anchor) if anchor else "")


def questions(body, page, guide):
    """Past questions open in the practice app, with the solution covered."""
    math, oe = "Matematika" in guide.name, "elektrotehnike" in guide.name

    def one(m):
        ref = m[1].replace(" ", "_")
        number = m[2]
        qid = f"oe:{ref}:{number}" if re.fullmatch(r"\d{4}_\d\d_\d\d", ref) else f"mat:{ref}:{number}"
        if qid not in QUESTIONS or ref.startswith("K") and not math or qid.startswith("mat") and oe:
            return m[0]
        return f'<a class="q" href="{rel("app/index.html", page["file"])}#one/{qid}">{m[0]}</a>'

    out = []
    for piece in re.split(r"(<a .*?</a>|<pre.*?</pre>)", body, flags=re.S):
        out.append(piece if piece.startswith(("<a ", "<pre")) else re.sub(
            r"(?<![\w>])((?:K[12] )?\d{4}(?:_\d\d_\d\d|_\d)?) (?:no\.|št\.) (\d)(?!\d)", one,
            re.sub(r"<code>((?:K[12] )?\d{4}(?:_\d)?(?:_\d\d_\d\d)? (?:no\.|št\.) \d)</code>", r" \1", piece)))
    return "".join(out).replace("  <a", " <a")


def shell(title, body, file, scripts="", slovenian=True):
    up = "../" * file.count("/")
    return f"""<!DOCTYPE html>
<html lang="{"sl" if slovenian else "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<title>{re.sub("<[^>]+>", "", title)}</title>
<link rel="stylesheet" href="{up}html/assets/katex/katex.min.css">
<link rel="stylesheet" href="{up}html/assets/style.css">
</head>
<body>
<header class="bar"><a class="brand" href="{up}index.html">faks</a>
<nav aria-label="Glavni meni"><a href="{up}index.html">Danes</a><a href="{up}html/nacrt.html">Ves načrt</a><a href="{up}app/index.html">Vaja z izpiti</a></nav></header>
{body}
<script src="{up}html/assets/katex/katex.min.js"></script>
{scripts}<script src="{up}html/assets/page.js"></script>
</body>
</html>
"""


def write(file, text):
    path = ROOT / file
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


GUIDES = {}


def numbers(spec):
    """'1–3' -> 1 2 3, '12 and 13' -> 12 13"""
    out = []
    for a, b in re.findall(r"(\d+)(?:–(\d+))?", spec):
        out += range(int(a), int(b or a) + 1)
    return out


def buttons(subject, text, original):
    """Links to the exact lessons of one block, read from the English row."""
    want = []      # (folder, start of the heading, label)
    if "Mat III" in subject:
        for spec in re.findall(r"[Ss]teps? (\d+(?:(?:–| and |, )\d+)*)", original):
            want += [("Matematika III", rf"Step {n}:", f"Korak {n}") for n in numbers(spec)]
        if "Lessons 0." in original:
            want.insert(0, ("Matematika III", r"Step 0:", "Korak 0"))
        if "First part of LESSONS-3" in original:
            want.insert(0, ("Matematika III", r"Before step 12", "Kompleksna števila"))
    want += [("Komunikacijski sistemi", rf"L{n}\b", f"KS {n}") for n in re.findall(r"KS lesson L(\d+)", original)]
    want += [("Osnove elektrotehnike II", rf"{n}\b", f"OE {n}") for n in re.findall(r"[Ll]esson ([FB]\d)", original)]
    if subject == "DS":
        want += [("Digitalne strukture", rf"L{n}\b", f"Lekcija {n}") for n in re.findall(r"Lesson L(\d+)", original)]
    if subject == "Meritve":
        for spec in re.findall(r"[Ss]tage (\d+(?:–\d+)?)", original):
            want += [("Meritve", rf"Stage {n}:", f"Lekcija {n}") for n in numbers(spec)]
    out, seen = [], set()
    for folder, start, label in want:
        for name, g in GUIDES.items():
            for p in g.pages if name.startswith(folder + "/LESSONS") else []:
                if re.match(start, p["english"]) and label not in seen:
                    seen.add(label)
                    out.append(f'<a class="btn" data-page="{p["file"]}" href="{quote(p["file"])}">{label}</a>')
    out += [f'<a class="btn" href="app/index.html#paper/{s}:{p}">Odpri izpit</a>'
            for p in re.findall(r"Full exam (\d{4}_\d(?:\d_\d\d)?)", original) for s in ["oe" if subject == "OE II" else "mat"]]
    return f'<p class="go">{"".join(out)}</p>' if out else ""


def main():
    for old in OUT.glob("*/"):
        if old.name != "assets":
            shutil.rmtree(old)
    study = GUIDES["STUDY.md"] = Guide("STUDY.md", "html/nacrt", False)
    for folder, short, plan, lessons, _ in SUBJECTS:
        if short != "mat":
            GUIDES[f"{folder}/{plan}"] = Guide(f"{folder}/{plan}", f"html/{short}/nacrt", False)
        for name in lessons:
            n = re.search(r"\d", name)
            GUIDES[f"{folder}/{name}"] = Guide(f"{folder}/{name}", f"html/{short}/lekcije{n[0] if n else ''}", True)

    cards = []
    for folder, short, plan, lessons, exam in SUBJECTS:
        guides = [GUIDES[f"{folder}/{n}"] for n in lessons]
        pages = [(g, p) for g in guides for p in g.pages]
        plan_file = MAT_PLAN if short == "mat" else f"html/{short}/nacrt.html"

        def menu(here):
            items = [f'<li><a href="{rel(plan_file, here)}"{" aria-current=page" if plan_file == here else ""}>Načrt</a></li>']
            for g, p in pages:
                current = " aria-current=page" if p["file"] == here else ""
                items.append(f'<li><a data-page="{p["file"]}" href="{rel(p["file"], here)}"{current}>{inline(p["title"])}</a></li>')
            return "\n".join(items)

        todo = pages if short == "mat" else [(GUIDES[f"{folder}/{plan}"], GUIDES[f"{folder}/{plan}"].pages[0]), *pages]
        for g, p in todo:
            body = render(p["text"], p, g)
            i = next((k for k, (_, x) in enumerate(pages) if x is p), None)
            foot = ""
            if i is not None:
                back = f'<a class="btn" href="{rel(pages[i - 1][1]["file"], p["file"])}">Nazaj</a>' if i else ""
                on = f'<a class="btn" href="{rel(pages[i + 1][1]["file"], p["file"])}">Naprej</a>' if i + 1 < len(pages) else ""
                foot = f'<footer class="foot">{back}<button class="btn main" id="done">Končano</button>{on}</footer>'
            page = (f'<div class="cols"><aside><details class="menu" open><summary>{folder}</summary><ol>{menu(p["file"])}</ol></details></aside>'
                    f'<main class="text" data-page="{p["file"]}">{body}{foot}</main></div>')
            up = "../" * p["file"].count("/")
            write(p["file"], shell(f"{inline(p['title'])}, {folder}", page, p["file"],
                                   f'<script src="{up}html/assets/mermaid.min.js"></script>\n' if 'class="mermaid"' in body else "", g.slovenian))
        links = "\n".join(f'<li><a data-page="{p["file"]}" href="{quote(p["file"])}">{inline(p["title"])}</a></li>' for _, p in pages)
        d = exam.split("-")
        cards.append(f'<details class="card" data-exam="{exam}"><summary><b>{folder}</b><span>{int(d[2])}. {int(d[1])}.</span>'
                     f'<span class="left"></span></summary><p><a class="btn main" href="{quote(plan_file)}">Načrt</a></p><ol>{links}</ol></details>')

    page = study.pages[0]
    body = render(page["text"], page, study)
    write(page["file"], shell("Ves načrt", f'<main class="text one" data-page="{page["file"]}">{body}</main>', page["file"],
                              '<script src="../html/assets/mermaid.min.js"></script>\n', study.slovenian))

    # the start page: today's rows of the daily plan
    start = {"file": "index.html", "slugs": []}
    days, date = {}, None
    plan = page["text"][[h[2] for h, s in zip(headings(page["text"]), study.slugs) if s == "day-by-day"][0]:]
    source = (ROOT / "STUDY.md").read_text().split("\n## Day by day\n", 1)[1]
    rows_here, rows_source = ([x for x in s.splitlines() if x.startswith("|")] for s in (plan, source))
    if len(rows_here) != len(rows_source):
        raise SystemExit("slovensko/STUDY.md: the daily tables have a different number of rows")
    for line, english in zip(rows_here, rows_source):
        cells = [c.strip() for c in line.strip()[1:-1].split("|")]
        m = re.match(r"\*\*\w+\.? (\d+)\.? (\w{3})", cells[0])
        if m and m[2].lower() in MONTHS:
            date = f"2027-{MONTHS[m[2].lower()]:02d}-{int(m[1]):02d}"
        elif cells[0] or not date:
            continue
        rows = [("09:00–12:00", "Meritve", cells[1], ""), ("14:00–17:00", "Meritve", cells[2], "")] if len(cells) == 3 else [tuple(cells[1:5])]
        for k, (time, subject, topic, what) in enumerate(rows):
            original = english if len(cells) != 3 else english.split("|")[2 + k]
            text = render(f"**{topic}**\n\n{what}", start, study)
            days.setdefault(date, []).append(f'<li><time>{time}</time><div><span class="soft">{subject}</span>{text}{buttons(subject, text, original)}</div></li>')
    day_html = "\n".join(f'<ol class="day" data-day="{d}">{"".join(rows)}</ol>' for d, rows in days.items())
    write("index.html", shell("faks", f"""<main class="home">
<h1 id="next">Načrt učenja</h1>
<section><div class="row"><h2 id="date">Danes</h2><span><button class="btn" id="prev" aria-label="Prejšnji dan">←</button> <button class="btn" id="now">Danes</button> <button class="btn" id="later" aria-label="Naslednji dan">→</button></span></div>
{day_html}
<p class="day free" id="free">Ta dan ni učenja po načrtu.</p></section>
<section><h2>Predmeti</h2>{"".join(cards)}</section>
</main>""", "index.html"))
    print(sum(len(g.pages) for g in GUIDES.values()) + 1, "pages,", sum(g.slovenian for g in GUIDES.values()), "of", len(GUIDES), "guides in Slovenian")


if __name__ == "__main__":
    main()
