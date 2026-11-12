// Builds the final seminar deck as real, editable PowerPoint files (EN + VI) from slides/chapters/*.md.
// Same chapter order as slides/build_md_deck.py; same look as the Lan 2 deck (slides/build_deck.js).
// Usage (repo root): npm install pptxgenjs@3.12.0 --no-save --no-package-lock, then: node slides/build_pptx.js
// Writes slides/Seminar_Slides_final.pptx and slides/Seminar_Slides_final_vi.pptx.
// Course rule: white background, black text, large font. Each slide picks the largest font scale that fits.
// Notes: every <!-- ... --> comment of a slide goes to the speaker notes; inline TODO comments show as a red [TODO].

const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");

const CHAPTERS = ["intro", "semgrep", "zap", "ai", "audit_a05_a10", "audit_a01", "audit_a06_a09_ssrf", "closing"];
const W = 13.333, H = 7.5, X0 = 0.6, CW = W - 2 * X0;
const TOP = 1.45, BOTTOM = 6.8;                  // body area (inches)
const INK = "111111", MUTED = "555555", ACC = "B3261E", CARD = "F2F2F2", LINE = "BFBFBF", HEADFILL = "E8E8E8";
const HEAD = "Cambria", BODY = "Calibri", MONO = "Consolas";
const BASE = { body: 22, table: 17, code: 15 };   // points at scale 1
const MIN_SCALE = 0.62;

// ---------------------------------------------------------------- parsing
function readChapter(file) {
  let t = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  t = t.replace(/^---\n[\s\S]*?\n---\n/, "");            // Marp front matter
  t = t.replace(/^\s*<!--[\s\S]*?-->\s*/, "");             // chapter header note (for editors)
  const slides = [];
  let cur = [], inCode = false;
  for (const line of t.split("\n")) {
    if (line.startsWith("```")) inCode = !inCode;
    if (!inCode && line.trim() === "---") { slides.push(cur); cur = []; continue; }
    cur.push(line);
  }
  slides.push(cur);
  return slides.map(parseSlide).filter((s) => s.title || s.blocks.length);
}

function splitRow(line) {
  const cells = [];
  let cur = "", inTick = false;
  const s = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "\\" && s[i + 1] === "|") { cur += "|"; i++; continue; }
    if (c === "`") inTick = !inTick;
    if (c === "|" && !inTick) { cells.push(cur.trim()); cur = ""; continue; }
    cur += c;
  }
  cells.push(cur.trim());
  return cells;
}

function parseSlide(lines) {
  const slide = { title: "", sub: "", cover: false, blocks: [], notes: [] };
  // multi-line and whole-line comments -> notes
  const text = lines.join("\n").replace(/<!--([\s\S]*?)-->/g, (m, c, off, all) => {
    const before = all.slice(Math.max(0, all.lastIndexOf("\n", off) + 1), off);
    const inline = before.trim() !== "" || /-->[^\n]*\S/.test(all.slice(off, all.indexOf("\n", off + m.length) + 1 || all.length));
    if (/TODO/.test(c)) { if (!inline) slide.notes.push(c.trim()); return inline ? "\u0000TODO\u0000" : ""; }
    slide.notes.push(c.trim());
    return "";
  });
  const L = text.split("\n");
  let i = 0;
  const isList = (l) => /^\s*(- |\d+\. )/.test(l);
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("# ")) { slide.title = l.slice(2).trim(); slide.cover = true; i++; continue; }
    if (l.startsWith("## ")) { if (!slide.title) slide.title = l.slice(3).trim(); else slide.sub = l.slice(3).trim(); i++; continue; }
    if (l.startsWith("```")) {
      const code = []; i++;
      while (i < L.length && !L[i].startsWith("```")) code.push(L[i++]);
      i++;
      slide.blocks.push({ type: "code", lines: code });
      continue;
    }
    if (l.trim().startsWith("|")) {
      const rows = [];
      while (i < L.length && L[i].trim().startsWith("|")) {
        const cells = splitRow(L[i]);
        if (!cells.every((c) => /^:?-{3,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      slide.blocks.push({ type: "table", rows });
      continue;
    }
    if (isList(l)) {
      const items = [];
      while (i < L.length && L[i].trim() && isList(L[i])) {
        const m = L[i].match(/^(\s*)(- |(\d+)\. )(.*)$/);
        items.push({ level: m[1].length >= 2 ? 1 : 0, num: m[3] || null, text: m[4] });
        i++;
      }
      slide.blocks.push({ type: "list", items });
      continue;
    }
    const para = [];
    while (i < L.length && L[i].trim() && !/^(#|```|\s*\|)/.test(L[i]) && !isList(L[i])) para.push(L[i++].trim());
    slide.blocks.push({ type: "para", lines: para });
  }
  return slide;
}

// "**bold**", "`code`", "<url>", red [TODO] -> pptxgenjs runs
function runs(s, base) {
  s = s.replace(/\\\*/g, "*").replace(/\s+\u0000TODO\u0000|\u0000TODO\u0000/g, (m) => (m.startsWith(" ") ? " " : "") + "\u0000TODO\u0000");
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|<https?:[^>]+>|\u0000TODO\u0000)/g;
  let last = 0, m;
  const push = (text, o) => { if (text) out.push({ text, options: { ...base, ...o } }); };
  while ((m = re.exec(s))) {
    push(s.slice(last, m.index), {});
    const t = m[0];
    if (t.startsWith("**")) {
      // bold may contain `code`
      for (const r of runs(t.slice(2, -2), { ...base, bold: true })) out.push(r);
    } else if (t.startsWith("`")) push(t.slice(1, -1), { fontFace: MONO, color: base.codeColor || INK });
    else if (t.startsWith("<")) push(t.slice(1, -1), { color: "1F4E9A", hyperlink: { url: t.slice(1, -1) } });
    else push("[TODO]", { color: ACC, bold: true });
    last = m.index + t.length;
  }
  push(s.slice(last), {});
  return out.length ? out : [{ text: " ", options: { ...base } }];
}
const plain = (s) => s.replace(/\*\*|`|\\(?=\*)/g, "").replace(/<(https?:[^>]+)>/g, "$1").replace(/\u0000TODO\u0000/g, "[TODO]");

// ---------------------------------------------------------------- measuring (inches)
const charW = (pt, mono) => (pt * (mono ? 0.6 : 0.5)) / 72;
const lineH = (pt) => (pt * 1.22) / 72;
// effective length: inline `code` is set in Consolas, about 1.25x wider than Calibri
function effLen(s) {
  let n = 0;
  s.replace(/\\\*/g, "*").split(/(`[^`]+`)/).forEach((part) => {
    n += part.startsWith("`") ? (part.length - 2) * 1.25 : plain(part).length;
  });
  return n;
}
function textLines(s, widthIn, pt, mono = false) {
  const cpl = Math.max(4, Math.floor((widthIn * 0.94) / charW(pt, mono)));
  return Math.max(1, Math.ceil(effLen(s) / cpl));
}
function colWidths(rows, total) {
  const n = Math.max(...rows.map((r) => r.length));
  const len = Array.from({ length: n }, (_, c) => Math.max(...rows.map((r) => Math.min(60, plain(r[c] || "").length)), 3));
  const sqrt = len.map((v) => Math.sqrt(v));
  const sum = sqrt.reduce((a, b) => a + b, 0);
  let w = sqrt.map((v) => (v / sum) * total);
  const minW = 0.75;
  w = w.map((v) => Math.max(minW, v));
  const k = total / w.reduce((a, b) => a + b, 0);
  return w.map((v) => v * k);
}
function blockHeight(b, sc) {
  const bodyPt = BASE.body * sc, tabPt = BASE.table * sc;
  if (b.type === "para") return b.lines.reduce((h, l) => h + textLines(l, CW, bodyPt) * lineH(bodyPt), 0) + 0.12;
  if (b.type === "list")
    return b.items.reduce((h, it) => h + textLines(it.text, CW - 0.45 - it.level * 0.4, bodyPt) * lineH(bodyPt) + 0.06, 0) + 0.1;
  if (b.type === "code") {
    const pt = codePt(b, sc);
    return b.lines.length * lineH(pt) + 0.3;
  }
  if (b.type === "table") {
    const cw = colWidths(b.rows, CW);
    return b.rows.reduce((h, r) => h + Math.max(...r.map((c, j) => textLines(c, cw[j] - 0.16, tabPt))) * lineH(tabPt) + 0.12, 0) + 0.15;
  }
  return 0;
}
function codePt(b, sc) {
  const longest = Math.max(...b.lines.map((l) => l.length), 10);
  const fit = ((CW - 0.45) * 72) / (longest * 0.61);
  return Math.max(9, Math.min(BASE.code * sc, fit));
}

// ---------------------------------------------------------------- building
function build(suffix, footer, outName) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = suffix ? "Kiểm thử bảo mật EShop (Group05)" : "Security Testing on EShop (Group05)";
  pres.author = "Group05";
  pres.company = "CS423/CSC13003";
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: "FFFFFF" },
    objects: [{ text: { text: footer, options: { x: X0, y: 7.02, w: 9, h: 0.3, fontFace: BODY, fontSize: 11, color: MUTED, margin: 0 } } }],
    slideNumber: { x: W - X0 - 0.6, y: 7.0, w: 0.6, h: 0.32, fontFace: BODY, fontSize: 12, color: MUTED, align: "right" },
  });

  const report = [];
  for (const ch of CHAPTERS) {
    const file = path.join(__dirname, "chapters", `${ch}${suffix}.md`);
    for (const sl of readChapter(file)) {
      const s = pres.addSlide({ masterName: "CONTENT" });
      if (sl.notes.length) s.addNotes(sl.notes.join("\n\n"));
      let y;
      if (sl.cover) {
        s.addText(runs(sl.title, { fontFace: HEAD, fontSize: 40, bold: true, color: INK }), { x: X0, y: 0.55, w: CW, h: 0.9, margin: 0, valign: "middle", isTextBox: true });
        if (sl.sub) s.addText(runs(sl.sub, { fontFace: BODY, fontSize: 26, color: ACC, bold: true }), { x: X0, y: 1.45, w: CW, h: 0.6, margin: 0, valign: "middle", isTextBox: true });
        y = 2.3;
      } else {
        s.addShape(pres.shapes.RECTANGLE, { x: X0, y: 0.42, w: 0.12, h: 0.72, fill: { color: ACC }, line: { color: ACC } });
        const oneLine = ((CW - 0.3) * 72 * 0.95) / (effLen(sl.title) * 0.52);
        const tPt = Math.max(24, Math.min(32, Math.floor(oneLine)));
        s.addText(runs(sl.title, { fontFace: HEAD, fontSize: tPt, bold: true, color: INK }), { x: X0 + 0.3, y: 0.3, w: CW - 0.3, h: 0.98, margin: 0, valign: "middle", isTextBox: true });
        y = TOP;
      }
      // largest scale that fits
      const avail = BOTTOM - y;
      let sc = 1;
      const total = (k) => sl.blocks.reduce((h, b) => h + blockHeight(b, k), 0) + 0.12 * Math.max(0, sl.blocks.length - 1);
      while (sc > MIN_SCALE && total(sc) > avail) sc -= 0.03;
      report.push({ title: plain(sl.title), scale: +sc.toFixed(2), est: +total(sc).toFixed(2), avail: +avail.toFixed(2) });
      for (const b of sl.blocks) {
        const h = blockHeight(b, sc);
        const bodyPt = +(BASE.body * sc).toFixed(1), tabPt = +(BASE.table * sc).toFixed(1);
        if (b.type === "para") {
          const r = [];
          b.lines.forEach((l, k) => {
            const lr = runs(l, { fontFace: BODY, fontSize: bodyPt, color: INK });
            lr[lr.length - 1].options.breakLine = k < b.lines.length - 1;
            r.push(...lr);
          });
          s.addText(r, { x: X0, y, w: CW, h, margin: 0, valign: "top", isTextBox: true, paraSpaceAfter: 2 });
        } else if (b.type === "list") {
          const r = [];
          b.items.forEach((it, k) => {
            const lr = runs((it.num ? it.num + ". " : "") + it.text, { fontFace: BODY, fontSize: bodyPt, color: INK });
            if (!it.num) lr[0].options.bullet = { code: "2022" };
            else lr[0].options.bullet = false;
            lr[0].options.indentLevel = it.level;
            lr[lr.length - 1].options.breakLine = k < b.items.length - 1;
            r.push(...lr);
          });
          s.addText(r, { x: X0, y, w: CW, h, margin: 0, valign: "top", isTextBox: true, paraSpaceAfter: 4 });
        } else if (b.type === "code") {
          const pt = +codePt(b, sc).toFixed(1);
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: X0, y, w: CW, h: h - 0.06, fill: { color: CARD }, line: { color: CARD }, rectRadius: 0.06 });
          s.addText(b.lines.join("\n"), { x: X0 + 0.2, y: y + 0.1, w: CW - 0.4, h: h - 0.26, fontFace: MONO, fontSize: pt, color: INK, margin: 0, valign: "top", isTextBox: true });
        } else if (b.type === "table") {
          const cw = colWidths(b.rows, CW);
          const rows = b.rows.map((r, ri) =>
            r.map((c) => ({
              text: runs(c, { fontFace: BODY, fontSize: tabPt, color: INK, bold: ri === 0 ? true : undefined }),
              options: { fill: { color: ri === 0 ? HEADFILL : "FFFFFF" }, valign: "middle", margin: [3, 5, 3, 5] },
            }))
          );
          s.addTable(rows, { x: X0, y, w: CW, colW: cw, fontFace: BODY, fontSize: tabPt, color: INK, border: { type: "solid", pt: 0.75, color: LINE }, autoPage: false });
        }
        y += h + 0.12;
      }
    }
  }
  return pres.writeFile({ fileName: path.join(__dirname, outName) }).then(() => {
    const small = report.filter((r) => r.scale < 0.8);
    console.log(`${outName}: ${report.length} slides; smallest scale ${Math.min(...report.map((r) => r.scale))}; slides below 0.8: ${small.length}`);
    small.forEach((r) => console.log(`  ${r.scale}  ${r.title}`));
  });
}

build("", "T09 Security Testing (SAST / DAST)  |  Group05", "Seminar_Slides_final.pptx")
  .then(() => build("_vi", "T09 Kiểm thử bảo mật (SAST / DAST)  |  Group05", "Seminar_Slides_final_vi.pptx"));
