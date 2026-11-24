"""Build the activity page and its leaderboard script from Activity_Worksheet.md and Activity_Answer_Key.md.

The two Markdown files stay the single source: edit them, then run
    python archive/activity-web/build_web.py
Outputs:
    index.html      the public page (cards only, no answers); reads the Apps Script URL from config.json
    leaderboard.gs  the Google Apps Script that scores submissions; the answer key is embedded only here
"""
import html
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ACTIVITY = HERE.parents[1] / "activity"
WORKSHEET = ACTIVITY / "Activity_Worksheet.md"
ANSWER_KEY = ACTIVITY / "Activity_Answer_Key.md"
TEMPLATE = HERE / "template.html"
GS_TEMPLATE = HERE / "leaderboard_template.gs"
CONFIG = HERE / "config.json"
OUT = HERE / "index.html"
GS_OUT = HERE / "leaderboard.gs"


def inline(text):
    parts = re.split(r"(`[^`]+`)", text)
    out = []
    for p in parts:
        if p.startswith("`") and p.endswith("`") and len(p) > 1:
            out.append("<code>" + html.escape(p[1:-1]) + "</code>")
        else:
            e = html.escape(p)
            e = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", e)
            e = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", e)
            out.append(e)
    return "".join(out)


def table(lines):
    rows = [[c.strip() for c in l.strip().strip("|").split("|")] for l in lines]
    head, body = rows[0], [r for r in rows[2:]]
    h = "".join("<th>" + inline(c) + "</th>" for c in head)
    b = "".join("<tr>" + "".join("<td>" + inline(c) + "</td>" for c in r) + "</tr>" for r in body)
    return '<div class="tbl"><table><thead><tr>' + h + "</tr></thead><tbody>" + b + "</tbody></table></div>"


def md(text):
    """Small Markdown subset used by the two activity files."""
    lines = text.split("\n")
    out, para, stack = [], [], []  # stack of (tag, indent)

    def flush_para():
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
            para.clear()

    def close_lists(to_indent=-1):
        while stack and stack[-1][1] > to_indent:
            tag, _ = stack.pop()
            out.append("</li></" + tag + ">")

    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        indent = len(line) - len(line.lstrip(" "))
        if stripped.startswith("```"):
            flush_para()
            fence_indent = indent
            code = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code.append(lines[i][fence_indent:] if lines[i][:fence_indent].strip() == "" else lines[i])
                i += 1
            out.append("<pre><code>" + html.escape("\n".join(code)) + "</code></pre>")
            if not stack or fence_indent == 0:
                close_lists()
            i += 1
            continue
        if stripped.startswith("|"):
            flush_para()
            close_lists()
            block = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                block.append(lines[i])
                i += 1
            out.append(table(block))
            continue
        if stripped.startswith(">"):
            flush_para()
            close_lists()
            out.append("<blockquote>" + inline(stripped.lstrip("> ")) + "</blockquote>")
            i += 1
            continue
        m = re.match(r"^(\s*)([-*]|\d+\.) (.*)$", line)
        if m:
            flush_para()
            tag = "ul" if m.group(2) in "-*" else "ol"
            ind = len(m.group(1))
            while stack and stack[-1][1] > ind:
                t, _ = stack.pop()
                out.append("</li></" + t + ">")
            if stack and stack[-1][1] == ind and stack[-1][0] == tag:
                out.append("</li><li>")
            elif stack and stack[-1][1] == ind:
                t, _ = stack.pop()
                out.append("</li></" + t + "><" + tag + "><li>")
                stack.append((tag, ind))
            else:
                out.append("<" + tag + "><li>")
                stack.append((tag, ind))
            out.append(inline(m.group(3)))
            i += 1
            continue
        if not stripped:
            flush_para()
            i += 1
            continue
        if stack and indent > 0:
            out.append(" " + inline(stripped))
        else:
            close_lists()
            para.append(stripped)
        i += 1
    flush_para()
    close_lists()
    return "".join(out)


def sections(text, level):
    """Split Markdown by headings of the given level; returns {heading: body}."""
    marker = "#" * level + " "
    result, current, buf = {}, None, []
    for line in text.split("\n"):
        if line.startswith(marker):
            if current is not None:
                result[current] = "\n".join(buf).strip()
            current, buf = line[len(marker):].strip(), []
        elif current is not None:
            buf.append(line)
    if current is not None:
        result[current] = "\n".join(buf).strip()
    return result


def pick(secs, prefix):
    hits = [k for k in secs if k.startswith(prefix)]
    assert len(hits) == 1, (prefix, list(secs))
    return secs[hits[0]]


def strip_tables(body):
    return "\n".join(l for l in body.split("\n") if not l.strip().startswith("|"))


def build():
    ws = WORKSHEET.read_text(encoding="utf-8")
    ak = ANSWER_KEY.read_text(encoding="utf-8")
    ws2, ak2 = sections(ws, 2), sections(ak, 2)

    # Worksheet: priority order, background, schedule, cards, rubric, heuristic prompt.
    sec0 = pick(ws2, "0.")
    prow = [l for l in sec0.split("\n") if l.startswith("| Thẻ |")]
    assert len(prow) == 1
    priority = re.findall(r"C\d\d", prow[0])
    assert len(priority) == 12 and len(set(priority)) == 12

    cards_sec = sections(pick(ws2, "4."), 3)
    cards = []
    for cid in sorted(cards_sec):
        m = re.search(r"```text\n(.*?)\n```", cards_sec[cid], re.S)
        assert m, cid
        cards.append({"id": cid, "pre": m.group(1)})
    assert [c["id"] for c in cards] == ["C%02d" % n for n in range(1, 13)]

    public = {
        "cards": cards,
        "priority": priority,
        "rulesHtml": md(pick(ws2, "2.")),
    }

    # Answer key: summary table, per-card detail, AI runs, sample heuristics.
    summary = pick(ak2, "1.")
    answers = {}
    for l in summary.split("\n"):
        cells = [c.strip() for c in l.strip().strip("|").split("|")]
        if len(cells) == 4 and re.fullmatch(r"C\d\d", cells[0]):
            answers[cells[0]] = {
                "accepted": re.findall(r"REAL|FP|NMI", cells[1]),
                "acceptedText": cells[1],
                "final": cells[2],
                "reasonHtml": inline(cells[3]),
            }
    assert sorted(answers) == [c["id"] for c in cards]
    bonus_line = [l for l in summary.split("\n") if l.startswith("**Nhóm thưởng")]
    assert len(bonus_line) == 1
    bonus_group = sorted(set(re.findall(r"C\d\d", bonus_line[0].split("Cho điểm thưởng")[0])))
    notes = [l for l in summary.split("\n") if l.startswith("Tổng nhãn cuối") or l.startswith('**"Được chấp nhận"')]

    per_card = sections(pick(ak2, "2."), 3)
    for head, body in per_card.items():
        cid = head[:3]
        answers[cid]["title"] = inline(head[5:])
        answers[cid]["detailHtml"] = md(body)
    assert all("detailHtml" in a for a in answers.values())

    ai_sec = pick(ak2, "3.")
    ai_rows = [l for l in ai_sec.split("\n") if l.strip().startswith("|")]
    runs = [c.strip() for c in ai_rows[0].strip().strip("|").split("|")][2:]
    for l in ai_rows[2:]:
        cells = [c.strip() for c in l.strip().strip("|").split("|")]
        answers[cells[0]]["ai"] = cells[2:]
        assert len(cells[2:]) == len(runs)

    secret = {
        "answers": answers,
        "aiRuns": runs,
        "aiNotesHtml": md(strip_tables(ai_sec)),
        "bonusGroup": bonus_group,
        "bonusHtml": inline(bonus_line[0]),
        "notesHtml": "".join("<p>" + inline(n) + "</p>" for n in notes),
    }
    api_url = json.loads(CONFIG.read_text(encoding="utf-8")).get("apiUrl", "") if CONFIG.exists() else ""
    assert re.fullmatch(r"(https://script\.google\.com/macros/s/[\w-]+/exec|https?://localhost:\d+/exec)?", api_url), api_url

    page = TEMPLATE.read_text(encoding="utf-8")
    page = page.replace("__PUBLIC_JSON__", json.dumps(public, ensure_ascii=False).replace("</", "<\\/"))
    page = page.replace("__API_URL__", api_url)
    OUT.write_text(page, encoding="utf-8", newline="\n")

    gs = GS_TEMPLATE.read_text(encoding="utf-8").replace("__KEY_JSON__", json.dumps(secret, ensure_ascii=False, indent=1))
    GS_OUT.write_text(gs, encoding="utf-8", newline="\n")
    print("wrote", OUT.name, len(page), "bytes and", GS_OUT.name, len(gs), "bytes;", len(cards), "cards; priority",
          " ".join(priority), "; apiUrl", api_url or "(empty)")


if __name__ == "__main__":
    build()
