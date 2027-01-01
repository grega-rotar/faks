"""Check that every local link in the Markdown guides and PLAN.html exists.  python3 tools/check_links.py"""
import re
import sys
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent


def slug(heading):
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", heading).strip().lower()
    return re.sub(r"[^\w\- ]", "", text).replace(" ", "-")


def anchors(path):
    text = re.sub(r"^```.*?^```", "", path.read_text(), flags=re.S | re.M)
    return {slug(h) for h in re.findall(r"^#+ (.+)$", text, re.M)} | set(re.findall(r'id="([^"]+)"', text))


bad = 0
files = [p for p in [*ROOT.glob("*.md"), *ROOT.glob("*/*.md"), *ROOT.glob("*/*.html"), ROOT / "index.html"] if p.parent.name not in ("originals", "slovensko")]  # links in slovensko/ are resolved by pages.py
for f in files:
    text = f.read_text()
    found = re.findall(r'href="([^"]+)"', text) if f.suffix == ".html" else \
        [a or b for a, b in re.findall(r"\]\((?:<([^>]+)>|([^)\s]+))\)", text)]
    for link in found:
        if re.match(r"[a-z]+:|\$", link) or (f.suffix == ".html" and link.startswith("#")):
            continue
        name, _, anchor = unquote(link).partition("#")
        target = (f.parent / name) if name else f
        if not target.exists():
            print(f"{f.relative_to(ROOT)}: missing {link}")
            bad += 1
        elif anchor and target.suffix == ".md" and anchor not in anchors(target):
            print(f"{f.relative_to(ROOT)}: no heading {link}")
            bad += 1
print(f"{len(files)} files, {bad} broken links")
sys.exit(bool(bad))
