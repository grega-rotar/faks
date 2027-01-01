# /// script
# requires-python = ">=3.11"
# dependencies = ["pymupdf", "pillow"]
# ///
"""Cut the past exams into question and solution images and write data.js.

Run from anywhere:  uv run app/build.py
After a change in the plans only:  uv run app/build.py --plan

The topics, the order of the problems and the daily plan are read from
Matematika III/PLAN.md and STUDY.md, so edit those and run this again.
"""
import json
import os
import re
import shutil
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import pymupdf
from PIL import Image, ImageChops

APP = Path(__file__).resolve().parent
ROOT = APP.parent
IMG = APP / "img"
MAT = ROOT / "originals" / "Matematika III" / "3 Naloge in izpiti"
OE = ROOT / "originals" / "Osnove elektrotehnike II" / "3 Naloge in izpiti" / "Izpiti"
OE_YEARS = ("2024_06", "2024_09", "2025", "2026")
SCALE = 2.2
MOCKS = {
    "mat": ["2023_3", "2022_3", "2022_2", "2024_3", "2026_2"],
    "oe": ["2024_06_17", "2024_06_28", "2024_09_03"],
}
# The figure of the solution sits next to the question: cut the question at this x (points).
FIGURE_BESIDE = {("2019_4", 2): 375}


# ---------- finding and cutting the questions ----------

def markers(doc, separate_solutions):
    """Return [(kind, number, page, y)] in reading order, y in points."""
    lines = []
    for pno, page in enumerate(doc):
        for block in page.get_text("dict")["blocks"]:
            for line in block.get("lines", []):
                spans = [s for s in line["spans"] if s["text"].strip()]
                if not spans:
                    continue
                s = spans[0]
                # The baseline is reliable, the bbox of some maths fonts is not.
                y = s["origin"][1] - 0.8 * s["size"]
                text = "".join(x["text"] for x in line["spans"]).strip()
                lines.append((pno, y, s["bbox"][0], s["size"], text))
    lines.sort()
    out, expected, kind = [], 1, "q"
    for pno, y, x, size, text in lines:
        m = re.match(r"(\d)\s*\.(\s|$)", text)
        if m and x < 125 and size > 9:
            n = int(m[1])
            if separate_solutions and kind == "q" and n == 1 and expected > 1 and pno > out[-1][2]:
                kind, expected = "s", 1
            if n == expected:
                out.append((kind, n, pno, y))
                expected += 1
        elif not separate_solutions and re.match(r"Re.{1,3}itev", text) and out and out[-1][0] == "q":
            out.append(("s", out[-1][1], pno, y))
    return out


class Pages:
    def __init__(self, doc):
        self.img, self.blank, self.bottom = [], [], []
        for page in doc:
            pix = page.get_pixmap(matrix=pymupdf.Matrix(SCALE, SCALE), alpha=False)
            im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            ink = im.convert("L").point(lambda v: 255 if v < 215 else 0)
            rows = ink.resize((1, im.height), Image.Resampling.BOX).tobytes()
            # BOX averaging rounds a few dark pixels down to 0, so test rows exactly.
            self.blank.append([rows[r] == 0 and ink.crop((0, r, im.width, r + 1)).getbbox() is None
                               for r in range(im.height)])
            self.img.append(im)
            end = im.height
            for block in page.get_text("dict")["blocks"]:
                for line in block.get("lines", []):
                    text = "".join(s["text"] for s in line["spans"]).strip()
                    s = line["spans"][0]
                    top = s["origin"][1] - s["size"]     # bbox is too tall in some fonts
                    page_number = text.isdigit() and abs(s["origin"][0] - page.rect.width / 2) < 30
                    if (page_number or "studis" in text.lower()) and top > page.rect.height * 0.85:
                        end = min(end, int(top * SCALE) - 4)
            for d in page.get_drawings():    # the line above the footer
                box = d["rect"]
                if box.width > page.rect.width * 0.7 and box.height < 3 and box.y0 > page.rect.height * 0.8:
                    end = min(end, int(box.y0 * SCALE) - 4)
            self.bottom.append(end)

    def cut_row(self, page, y):
        """Nearest blank row at or above the start of a line."""
        start = int(y * SCALE)
        for r in range(start, max(0, start - int(70 * SCALE)), -1):
            if self.blank[page][r]:
                return r
        return start

    def crop(self, start, end, right_edge=None):
        """Everything from start to end, both (page, row). May cross pages."""
        parts = []
        for p in range(start[0], end[0] + 1):
            top = start[1] if p == start[0] else 0
            bottom = end[1] if p == end[0] else self.bottom[p]
            bottom = min(bottom, self.bottom[p])
            if bottom - top < 4:
                continue
            part = self.img[p].crop((0, top, right_edge or self.img[p].width, bottom))
            box = ImageChops.invert(part.convert("L")).point(lambda v: 255 if v > 40 else 0).getbbox()
            if box:
                parts.append((part.crop((0, box[1], part.width, box[3])), box[0], box[2]))
        left = max(0, min(p[1] for p in parts) - 8)
        right = max(p[2] for p in parts) + 8
        gap = 22
        height = sum(p[0].height for p in parts) + gap * (len(parts) - 1) + 16
        out = Image.new("RGB", (right - left, height), "white")
        y = 8
        for part, _, _ in parts:
            out.paste(part, (-left, y))
            y += part.height + gap
        return out


def save(im, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.quantize(32, method=Image.Quantize.MAXCOVERAGE, dither=Image.Dither.NONE).convert("RGB").save(
        path, "WEBP", lossless=True, quality=80, method=4)
    return [im.width, im.height]


def cut_paper(pdf, subject, pid, separate_solutions):
    doc = pymupdf.open(pdf)
    marks = markers(doc, separate_solutions)
    pages = Pages(doc)
    pos = [(p, pages.cut_row(p, y)) for _, _, p, y in marks]
    last = (len(doc) - 1, pages.bottom[-1])
    qs = {}
    for i, (kind, n, pno, _) in enumerate(marks):
        end = pos[i + 1] if i + 1 < len(marks) else last
        if separate_solutions and kind == "q" and i + 1 < len(marks) and marks[i + 1][0] == "s":
            end = (pno, pages.bottom[pno])   # last question: stop before the solutions
        rel = f"{subject}/{pid}/{n}{kind}.webp"
        edge = None
        if kind == "q" and (pid, n) in FIGURE_BESIDE:
            end, edge = (marks[i + 1][2], int(marks[i + 1][3] * SCALE) - 4), int(FIGURE_BESIDE[pid, n] * SCALE)
        size = save(pages.crop(pos[i], end, edge), IMG / rel)
        qs.setdefault(n, {})[kind] = {"src": "img/" + rel, "w": size[0], "h": size[1]}
    text = "".join(p.get_text() for p in doc)
    points = re.findall(r"\[\s*(\d+)\s*T?\s*\]", text)
    if len(points) != len(qs):
        points = [None] * len(qs)
    out = []
    for (n, parts), pts in zip(sorted(qs.items()), points):
        if set(parts) != {"q", "s"}:
            sys.exit(f"{pdf.name}: question {n} has no solution or no question")
        out.append({"id": f"{subject}:{pid}:{n}", "n": n, "pts": int(pts) if pts else None, **parts})
    return out


# ---------- reading the plans ----------

def mat_id(ref):
    """'2026_4' -> '2026_4', 'K1 2026' -> 'K1_2026'"""
    return ref.replace(" ", "_")


def read_steps(known):
    steps, text = [], (ROOT / "Matematika III" / "PLAN.md").read_text()
    for m in re.finditer(r"^### Step (\d+): (.+?)\n(.*?)(?=^### Step|^## |\Z)", text, re.S | re.M):
        body = m[3]
        qs = []
        for para in re.findall(r"\*\*Problems[^\n]*\n?[^\n]*", body):
            for ref, n in re.findall(r"`((?:K[12] )?\d{4}(?:_\d)?) no\. (\d)`", para):
                qid = f"mat:{mat_id(ref)}:{n}"
                if qid not in known:
                    sys.exit(f"PLAN.md step {m[1]}: no such question {ref} no. {n}")
                if qid not in qs:
                    qs.append(qid)
        ready = re.search(r"\*\*Ready when:\*\* (.+)", body)
        learn = re.search(r"\*\*Learn:\*\* (.+)", body)
        steps.append({
            "id": f"mat-{m[1]}", "subject": "mat", "step": int(m[1]), "title": m[2].strip(), "qs": qs,
            "ready": ready[1].replace("`", "") if ready else "",
            "learn": learn[1].replace("`", "") if learn else "",
        })
    return steps


def expand(spec):
    """'1–2' -> [1, 2], '1 and 5' -> [1, 5]"""
    out = []
    for a, b in re.findall(r"(\d+)(?:–(\d+))?", spec):
        out += range(int(a), int(b or a) + 1)
    return out


def read_days(known):
    """Daily plan from STUDY.md, and the OE II topics, which are defined there."""
    months = {"Jan": 1, "Feb": 2}
    days, topics, date = [], [], None
    plan = (ROOT / "STUDY.md").read_text().split("\n## Day by day\n", 1)[1]
    for line in plan.splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        m = re.match(r"\*\*\w{3} (\d+) (Jan|Feb)\*\*", cells[0]) if line.startswith("|") else None
        if m:
            date = f"2027-{months[m[2]]:02d}-{int(m[1]):02d}"
        elif not (line.startswith("|") and cells[0] == "" and len(cells) == 5):
            continue
        clean = [re.sub(r"\*\*|`|\[([^\]]+)\]\([^)]*\)", lambda x: x[1] or "", c) for c in cells]
        if len(cells) == 3:      # Meritve: one row, morning and afternoon
            for time, what in (("09:00–12:00", clean[1]), ("14:00–17:00", clean[2])):
                days.append({"date": date, "time": time, "subject": "Meritve", "topic": what, "what": "", "go": []})
            continue
        if len(cells) != 5:
            continue
        _, time, subject, topic, what = clean
        go = []
        if "Mat III" in subject:
            for spec in re.findall(r"[Ss]teps? (\d+(?:(?:–| and |, )\d+)*)", what):
                go += [f"mat-{n}" for n in expand(spec)]
            go += [f"paper:mat:{p}" for p in re.findall(r"Full exam (\d{4}_\d)", topic)]
        if subject == "OE II":
            go += [f"paper:oe:{p}" for p in re.findall(r"Full exam (\d{4}_\d\d_\d\d)", topic)]
            qs = [f"oe:{p}:{n}" for p, spec in re.findall(
                r"(\d{4}_\d\d_\d\d) no\. (\d(?:–\d| and \d)*)", what) for n in expand(spec)]
            if qs:
                missing = [q for q in qs if q not in known]
                if missing:
                    sys.exit(f"STUDY.md: no such questions {missing}")
                tid = f"oe-{len(topics) + 1}"
                title = topic.replace(": exam questions", "")
                topics.append({"id": tid, "subject": "oe", "step": len(topics) + 1, "title": title,
                               "qs": qs, "ready": "", "learn": ""})
                go.append(tid)
        days.append({"date": date, "time": time, "subject": subject, "topic": topic, "what": what, "go": go})
    return days, topics


# ---------- main ----------

def write(data):
    (APP / "data.js").write_text("window.DATA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")


def plans_only():
    """Keep the cut questions, read the topics and the daily plan again."""
    data = json.loads((APP / "data.js").read_text().removeprefix("window.DATA = ").rstrip(";\n"))
    steps = read_steps(data["questions"])
    data["days"], topics = read_days(data["questions"])
    data["topics"] = steps + topics
    write(data)
    print(f"{len(data['days'])} blocks, {len(data['topics'])} topics")


def main():
    if "--plan" in sys.argv:
        return plans_only()
    shutil.rmtree(IMG, ignore_errors=True)
    jobs, papers, questions = [], [], {}

    def add(pdf, subject, pid, title, kind, separate):
        jobs.append((pdf, subject, pid, title, kind, separate))

    for pdf in sorted((MAT / "Izpiti").glob("*.pdf"), reverse=True):
        pid = pdf.stem.removeprefix("izp_mat3_")
        if pid != "2016_1":      # a scan without solutions
            add(pdf, "mat", pid, pid.replace("_", " / "), "izpit", False)
    for k in (1, 2):
        for pdf in sorted((MAT / f"Kolokvij {k}").glob("*.pdf"), reverse=True):
            year = pdf.stem.split("_")[2]
            add(pdf, "mat", f"K{k}_{year}", year, f"kolokvij {k}", False)
    others = []
    for pdf in sorted(OE.glob("*.pdf"), key=lambda p: p.stem.lower(), reverse=True):
        pid = re.sub(r"(?i)izpit_oe2_uni_", "", pdf.stem)
        if pid.startswith(OE_YEARS):
            y, m, d = pid.split("_")
            add(pdf, "oe", pid, f"{int(d)}. {int(m)}. {y}", "izpit", True)
        else:
            others.append({"title": pid.replace("_", "-"), "pdf": str(pdf.relative_to(ROOT))})

    with ProcessPoolExecutor(max(1, min(8, (os.cpu_count() or 2) // 2))) as pool:
        cut = list(pool.map(cut_paper, *zip(*[(j[0], j[1], j[2], j[5]) for j in jobs])))
    for (pdf, subject, pid, title, kind, _), qs in zip(jobs, cut):
        if len(qs) < 3:
            sys.exit(f"{pdf.name}: found only {len(qs)} questions")
        for q in qs:
            questions[q["id"]] = {**q, "paper": f"{subject}:{pid}", "subject": subject}
        papers.append({"id": f"{subject}:{pid}", "subject": subject, "pid": pid, "title": title, "kind": kind,
                       "mock": pid in MOCKS[subject], "pdf": str(pdf.relative_to(ROOT)), "qs": [q["id"] for q in qs]})
        print(f"{subject} {pid}: {len(qs)} questions")

    steps = read_steps(questions)
    days, topics = read_days(questions)
    data = {"questions": questions, "papers": papers, "topics": steps + topics, "days": days, "older": others}
    write(data)
    size = sum(f.stat().st_size for f in IMG.rglob("*.webp"))
    print(f"{len(papers)} papers, {len(questions)} questions, {len(steps + topics)} topics, {size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
