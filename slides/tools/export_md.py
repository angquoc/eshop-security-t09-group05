"""Export the HTML deck to Markdown, one section per slide.

The course asks for the slides as a text file (Markdown) next to the PPTX and
PDF. The HTML deck is the only source, so regenerate the Markdown after every
slide change instead of editing it by hand:

    python slides/tools/export_md.py slides/Seminar_Slides_vi.html slides/Seminar_Slides_vi.md

Image paths stay relative to slides/, the same as in the HTML.
"""
import re
import sys

from bs4 import BeautifulSoup, NavigableString, Tag

INLINE = {"b", "strong", "i", "em", "code", "a", "span", "small", "br", "sup", "sub", "mark", "u", "kbd"}


def clean(text):
    return re.sub(r"[ \t\r\n]+", " ", text).strip()


def inline(node):
    """Text of an inline subtree, with code, links and bold kept."""
    if isinstance(node, NavigableString):
        return str(node)
    if not isinstance(node, Tag):
        return ""
    if node.name == "br":
        return " "
    if node.name == "img":
        return f"![{clean(node.get('alt', ''))}]({node.get('src', '')})"
    inner = "".join(inline(c) for c in node.children)
    if node.name == "code":
        text = clean(inner)
        return f"`{text}`" if text else ""
    if node.name in ("b", "strong"):
        text = clean(inner)
        return f"**{text}**" if text else ""
    if node.name == "a" and node.get("href", "").startswith("http"):
        return f"[{clean(inner)}]({node['href']})"
    if node.name == "small":
        return f" ({clean(inner)})" if clean(inner) else ""
    return inner


def is_inline_only(node):
    return all(isinstance(c, NavigableString) or (isinstance(c, Tag) and c.name in INLINE) for c in node.children)


def table(node):
    rows = []
    for tr in node.find_all("tr"):
        cells = [clean(inline(td)).replace("|", "\\|") for td in tr.find_all(["th", "td"])]
        rows.append(cells)
    if not rows:
        return []
    width = max(len(r) for r in rows)
    rows = [r + [""] * (width - len(r)) for r in rows]
    out = ["| " + " | ".join(rows[0]) + " |", "|" + " --- |" * width]
    out += ["| " + " | ".join(r) + " |" for r in rows[1:]]
    return out + [""]


def block(node, depth=0):
    """Markdown lines for a block-level subtree."""
    if isinstance(node, NavigableString):
        text = clean(str(node))
        return [text, ""] if text else []
    if not isinstance(node, Tag) or node.name in ("script", "style", "aside"):
        return []
    name = node.name
    classes = node.get("class", [])
    if name == "table":
        return table(node)
    if name == "pre":
        return ["```", node.get_text().strip("\n"), "```", ""]
    if name == "img":
        return [inline(node), ""]
    if name in ("h3", "h4"):
        return [f"#### {clean(inline(node))}", ""]
    if name in ("ul", "ol"):
        out = []
        for i, li in enumerate(node.find_all("li", recursive=False), 1):
            mark = f"{i}." if name == "ol" else "-"
            out.append("  " * depth + f"{mark} {clean(inline(li))}")
        return out + [""]
    if "stats" in classes:
        out = []
        for item in node.find_all("div", recursive=False):
            v, l = item.find(class_="v"), item.find(class_="l")
            if v or l:
                out.append(f"- {clean(inline(v)) if v else ''}: {clean(inline(l)) if l else ''}")
        return out + [""]
    if "diag" in classes:
        nodes = [clean(inline(n)) for n in node.find_all(class_="node")]
        return [" → ".join(nodes), ""] if nodes else []
    if "step" in classes:
        num = node.find(class_="n", recursive=False)
        rest = [c for c in node.children if c is not num]
        lines = []
        for c in rest:
            lines += block(c, depth)
        if num and lines:
            lines[0] = f"{clean(num.get_text())}. {lines[0]}"
        return lines
    if name == "p" or is_inline_only(node):
        text = clean(inline(node))
        return [text, ""] if text else []
    out = []
    for c in node.children:
        out += block(c, depth)
    return out


def slide_md(num, sec):
    kicker = sec.find(class_="kicker")
    title = sec.find(["h1", "h2"])
    title_text = clean(inline(title)) if title else ""
    main = "main" in sec.get("class", [])
    num_tag = sec.find(class_="num") if not title_text else None
    if num_tag:  # chapter dividers carry their title in .num instead of <h2>
        title_text = clean(num_tag.get_text())
        num_tag.decompose()
    heading = title_text or (clean(kicker.get_text()) if kicker else "")
    lines = [f"## Slide {num}: {heading}", ""]
    meta = []
    if kicker and title:
        meta.append(clean(kicker.get_text()))
    if main:
        meta.append("slide chính (phím M)")
    if meta:
        lines += [f"*{' | '.join(meta)}*", ""]
    content = sec.find(class_="content")
    body = content if content else sec
    for c in body.children:
        if isinstance(c, Tag) and (c is kicker or c is title or c.name in ("footer", "aside")):
            continue
        lines += block(c)
    footer = sec.find("footer")
    if footer and clean(footer.get_text()):
        lines += [f"Nguồn: {clean(inline(footer))}", ""]
    out, blank = [], False
    for line in lines:
        if line == "" and blank:
            continue
        blank = line == ""
        out.append(line.rstrip())
    return out


def main(src, dst):
    soup = BeautifulSoup(open(src, encoding="utf-8").read(), "lxml")
    sections = soup.find_all("section", class_="slide")
    title = clean(soup.title.get_text()) if soup.title else "Seminar slides"
    main_count = sum("main" in s.get("class", []) for s in sections)
    lines = [
        f"# {title}",
        "",
        f"Bản chữ của `{src.replace(chr(92), '/').split('/')[-1]}`, sinh tự động bằng `slides/tools/export_md.py`. "
        f"{len(sections)} slide, trong đó {main_count} slide chính (phím `M`). Ảnh nằm trong `slides/`.",
        "",
    ]
    for i, sec in enumerate(sections, 1):
        body = slide_md(i, sec)
        lines += body + ([""] if body and body[-1] != "" else [])
    with open(dst, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines).rstrip() + "\n")
    print(f"{dst}: {len(sections)} slides, {main_count} main")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
