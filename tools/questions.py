"""Collect all transcribed exam questions into one file per subject.  python3 tools/questions.py

Reads the exam copies that start with "<!-- transcribed from the paper -->" and
writes <Subject>/text/QUESTIONS.md, grouped by topic: question and result only.
"""
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HEAD = "<!-- transcribed from the paper -->"


def order(topic):
    step = re.search(r"step (\d+)", topic)
    return (0, int(step[1])) if step else (1, topic)


def group(topic, titles):
    """The first topic; for math the step number decides, so spelling doesn't matter."""
    step = re.search(r"step (\d+)", topic)
    if step and step[1] in titles:
        return f"step {step[1]} {titles[step[1]]}"
    return re.split(r",|;| \+ ", topic)[0].strip()


for folder in sorted(ROOT.glob("*/text/3 Naloge in izpiti")):
    topics, count = defaultdict(list), 0
    plan = folder.parents[1] / "PLAN.md"
    titles = dict(re.findall(r"^### Step (\d+): (.+)$", plan.read_text(), re.M)) if plan.exists() else {}
    for path in sorted(folder.rglob("*.md"), key=lambda p: p.stem, reverse=True):
        text = path.read_text()
        if not text.startswith(HEAD):
            continue
        paper = re.search(r"^# ([^,\n]+)", text, re.M)[1].strip()
        for n, head, body in re.findall(r"^## no\. (\d+)([^\n]*)\n(.*?)(?=^## no\. |\Z)", text, re.S | re.M):
            topic = head.split("·")[-1].strip() or "other"
            points = re.search(r"(\d+) points", head)
            result = re.search(r"\*\*Result:\*\*\s*(.+?)(?=\n\*\*Check|\Z)", body, re.S)
            question = body.split("**Solution.**")[0].strip()
            topics[group(topic, titles)].append(
                f"**{paper} no. {n}**" + (f" ({points[1]} points)" if points else "") +
                (f" [{topic}]" if re.search(r",|;| \+ ", topic) else "") +
                f"\n{question}\n→ {result[1].strip() if result else 'see the paper'}\n")
            count += 1
    if not count:
        continue
    lines = [f"# {folder.parts[-3]}: all past questions by topic", "",
             "Made by `python3 tools/questions.py`, don't edit. The steps of the solution are in the copy of the paper, in `3 Naloge in izpiti`.", ""]
    for topic in sorted(topics, key=lambda x: (order(x)[0], str(order(x)[1]).zfill(3))):
        lines += [f"## {topic} ({len(topics[topic])})", "", *topics[topic]]
    (folder.parent / "QUESTIONS.md").write_text("\n".join(lines))
    print(folder.parts[-3], count, "questions,", len(topics), "topics")
