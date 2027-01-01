# /// script
# requires-python = ">=3.11"
# dependencies = ["pymupdf", "python-pptx"]
# ///
"""Make a plain-text copy of every course file, so nobody has to open the PDFs.

Run from anywhere:  uv run tools/text.py

originals/<Subject>/a/b.pdf becomes <Subject>/text/a/b.md, with a "## p12" line
before each page. Every subject also gets text/INDEX.md. A copy that starts with
"<!-- transcribed" was typed from a scan and is never overwritten. Files that
did not change are skipped; add --all to redo everything.
"""
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import pymupdf
from pptx import Presentation

ROOT = Path(__file__).resolve().parent.parent
ORIG = ROOT / "originals"
# Lists with other students' numbers and results: never copied.
PRIVATE = ("REZULTATI", "Evidenca in razpored", "Končna razporeditev")
HAND = "<!-- transcribed"
pymupdf.TOOLS.mupdf_display_errors(False)


def pages(path):
    if path.suffix == ".pdf":
        return [p.get_text(sort=True) for p in pymupdf.open(path)]
    if path.suffix == ".pptx":
        return ["\n".join(s.text_frame.text for s in slide.shapes if s.has_text_frame)
                for slide in Presentation(path).slides]
    # Mathematica notebook: the readable strings only
    found = re.findall(r'"((?:[^"\\]|\\.)*)"', path.read_text(errors="ignore"))
    return [" ".join(s for s in found if re.search(r"\w", s) and not re.fullmatch(r"[0-9a-f-]{36}", s))]


def target(path):
    subject, *rest = path.relative_to(ORIG).parts
    name = Path(rest[-1])
    stem = name.stem if name.suffix == ".pdf" else name.name
    return ROOT / subject / "text" / Path(*rest[:-1]) / (stem + ".md")


def note(parts):
    size = sum(len(p.strip()) for p in parts) / max(1, len(parts))
    return "mostly pictures, check the PDF" if size < 130 else ""


def convert(path):
    """Returns (path, pages, note, has a text copy)."""
    out = target(path)
    if out.exists() and out.read_text().startswith(HAND):
        return path, len(re.findall(r"^## p\d+", out.read_text(), re.M)), "typed from the scan", True
    if "--all" not in sys.argv and out.exists() and out.stat().st_mtime >= path.stat().st_mtime:
        parts = re.split(r"^## p\d+\n", out.read_text(), flags=re.M)[1:]
        return path, len(parts), note(parts), True
    parts = pages(path)
    size = sum(len(p.strip()) for p in parts) / max(1, len(parts))
    if size < 30:
        out.unlink(missing_ok=True)
        return path, len(parts), "", False
    body = "\n".join(f"## p{i}\n{p.strip()}" for i, p in enumerate(parts, 1))
    body = re.sub(r"[ \t]+", " ", body)
    body = re.sub(r"\n\s*\n+", "\n", body) + "\n"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(body)
    return path, len(parts), note(parts), True


def main():
    files = sorted(p for p in ORIG.rglob("*")
                   if p.suffix in (".pdf", ".pptx", ".nb") and not any(x in p.name for x in PRIVATE))
    with ProcessPoolExecutor() as pool:
        rows = list(pool.map(convert, files, chunksize=4))
    for subject in sorted({p.relative_to(ORIG).parts[0] for p in files}):
        lines = [f"# {subject}: text copies", "",
                 "Made by `uv run tools/text.py`, don't edit. The original is at the same path in "
                 f"`originals/{subject}/`.", ""]
        folder = None
        for path, n, note, ok in rows:
            sub, *rest = path.relative_to(ORIG).parts
            if sub != subject:
                continue
            if "/".join(rest[:-1]) != folder:
                folder = "/".join(rest[:-1])
                scans = [p.stem for p, _, _, k in rows if p.parent == path.parent and not k]
                lines += ["", f"## {folder}", ""]
                if scans:
                    lines += ["Scans without text, only in `originals`: " + ", ".join(scans), ""]
            if ok:
                lines.append(f"- {target(path).name} · {n} p" + (f" · {note}" if note else ""))
        (ROOT / subject / "text" / "INDEX.md").write_text("\n".join(lines) + "\n")
    print(sum(r[3] for r in rows), "text copies,", sum(not r[3] for r in rows), "scans without text")


if __name__ == "__main__":
    main()
