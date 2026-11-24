// Builds the seminar deck as real, editable PowerPoint files (EN + VI) from the same layout.
// Content mirrors archive/slides/Seminar_Slides.md and archive/slides/Seminar_Slides_vi.md; edit both .md and this file together.
// Usage: npm install pptxgenjs@3.12.0, then: node archive/slides/build_deck.js
// Course rule: white background, black text, large font (bright projector room).

const pptxgen = require("pptxgenjs");
const path = require("path");

// Fill in after Hương uploads the video; the slide shows a red TODO until then.
const VIDEO_URL = "https://www.youtube.com/watch?v=3zcaJJuI9Fg";
const REPO_URL = "https://github.com/angquoc/eshop-security-t09-group05";

const W = 13.333, X0 = 0.6, CW = W - 2 * X0;
const INK = "111111", MUTED = "555555", ACC = "B3261E", CARD = "F2F2F2", LINE = "C8C8C8", OK = "1B7F3B", WARN = "B26A00";
const HEAD = "Cambria", BODY = "Calibri", MONO = "Consolas";

// "**bold**" and "`code`" markup → pptxgenjs runs
function runs(s, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index), options: { ...base } });
    const t = m[0];
    if (t.startsWith("**")) out.push({ text: t.slice(2, -2), options: { ...base, bold: true } });
    else out.push({ text: t.slice(1, -1), options: { ...base, fontFace: MONO, color: base.codeColor || INK } });
    last = m.index + t.length;
  }
  if (last < s.length) out.push({ text: s.slice(last), options: { ...base } });
  return out;
}

// paragraphs: [{label, text}] or strings; label shown in accent color
function paras(list, base = {}) {
  const out = [];
  list.forEach((p, i) => {
    const item = typeof p === "string" ? { text: p } : p;
    const r = [];
    if (item.label) r.push({ text: item.label + " ", options: { ...base, bold: true, color: ACC } });
    r.push(...runs(item.text, base));
    r[r.length - 1].options.breakLine = i < list.length - 1;
    out.push(...r);
  });
  return out;
}

function build(L, T, outFile) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = T.deckTitle;
  pres.author = "Group05";
  pres.company = "CS423/CSC13003";

  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: "FFFFFF" },
    objects: [
      { text: { text: T.footer, options: { x: X0, y: 7.02, w: 9, h: 0.3, fontFace: BODY, fontSize: 11, color: MUTED, margin: 0 } } },
    ],
    slideNumber: { x: W - X0 - 0.6, y: 7.0, w: 0.6, h: 0.32, fontFace: BODY, fontSize: 12, color: MUTED, align: "right" },
  });

  const card = (s, x, y, w, h, fill = CARD) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.08 });
  const text = (s, content, opts) =>
    s.addText(typeof content === "string" ? runs(content, { color: opts.color || INK }) : content,
      { fontFace: BODY, color: INK, valign: "top", margin: 0, isTextBox: true, ...opts });

  function contentSlide(num, title, notes) {
    const s = pres.addSlide({ masterName: "CONTENT" });
    s.addShape(pres.shapes.OVAL, { x: X0, y: 0.5, w: 0.62, h: 0.62, fill: { color: ACC }, line: { color: ACC } });
    s.addText(String(num), { x: X0, y: 0.5, w: 0.62, h: 0.62, align: "center", valign: "middle", fontFace: BODY, fontSize: 20, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
    s.addText(title, { x: X0 + 0.85, y: 0.4, w: CW - 0.85, h: 0.82, fontFace: HEAD, fontSize: 34, bold: true, color: INK, valign: "middle", margin: 0, isTextBox: true });
    if (notes) s.addNotes(notes);
    return s;
  }
  const arrow = (s, x, y, w = 0.45) =>
    s.addShape(pres.shapes.RIGHT_ARROW, { x, y, w, h: 0.4, fill: { color: ACC }, line: { color: ACC } });

  // ---------- Title ----------
  {
    const s = pres.addSlide({ masterName: "CONTENT" });
    text(s, "T09  |  SECURITY TESTING", { x: X0, y: 0.75, w: CW, h: 0.4, fontSize: 16, bold: true, color: ACC, charSpacing: 2 });
    s.addText("Security Testing (SAST / DAST)", { x: X0, y: 1.2, w: CW, h: 1.0, fontFace: HEAD, fontSize: 46, bold: true, color: INK, margin: 0, isTextBox: true });
    text(s, T.subtitle, { x: X0, y: 2.2, w: CW, h: 0.6, fontSize: 26, color: INK });
    text(s, T.course, { x: X0, y: 2.85, w: CW, h: 0.45, fontSize: 18, color: MUTED });
    const cw = (CW - 0.6) / 3;
    T.members.forEach((m, i) => {
      const x = X0 + i * (cw + 0.3);
      card(s, x, 3.65, cw, 1.85);
      text(s, m.name, { x: x + 0.3, y: 3.85, w: cw - 0.6, h: 0.45, fontSize: 21, bold: true });
      text(s, m.id, { x: x + 0.3, y: 4.3, w: cw - 0.6, h: 0.35, fontSize: 15, color: MUTED });
      text(s, m.area, { x: x + 0.3, y: 4.7, w: cw - 0.6, h: 0.7, fontSize: 16, color: ACC, bold: true });
    });
    text(s, T.instructors, { x: X0, y: 5.95, w: CW, h: 0.45, fontSize: 18 });
    s.addNotes(T.titleNotes);
  }

  // ---------- 1. Why ----------
  {
    const s = contentSlide(1, T.s1.title, T.s1.notes);
    s.addText(T.s1.quote, { x: X0, y: 1.65, w: 4.9, h: 1.6, fontFace: HEAD, fontSize: 30, italic: true, bold: true, color: ACC, margin: 0, valign: "top", isTextBox: true });
    text(s, T.s1.def, { x: X0, y: 3.4, w: 4.9, h: 1.6, fontSize: 19 });
    text(s, T.s1.lead, { x: X0, y: 5.1, w: 4.9, h: 1.0, fontSize: 19, bold: true });
    const gx = 5.95, gw = (W - X0 - gx - 0.25) / 2, gh = 1.62;
    T.s1.principles.forEach((p, i) => {
      const x = gx + (i % 2) * (gw + 0.25), y = 1.5 + Math.floor(i / 2) * (gh + 0.2);
      card(s, x, y, gw, gh);
      text(s, p[0], { x: x + 0.25, y: y + 0.18, w: gw - 0.5, h: 0.4, fontSize: 19, bold: true, color: ACC });
      text(s, p[1], { x: x + 0.25, y: y + 0.6, w: gw - 0.5, h: 0.9, fontSize: 17 });
    });
  }

  // ---------- 2. SAST DAST IAST SCA ----------
  {
    const s = contentSlide(2, "SAST, DAST, IAST, SCA", T.s2.notes);
    const cw = (CW - 0.75) / 4;
    T.s2.cards.forEach((c, i) => {
      const x = X0 + i * (cw + 0.25);
      card(s, x, 1.5, cw, 3.35);
      text(s, c[0], { x: x + 0.25, y: 1.65, w: cw - 0.5, h: 0.55, fontSize: 28, bold: true, color: ACC });
      text(s, c[1], { x: x + 0.25, y: 2.22, w: cw - 0.5, h: 0.65, fontSize: 16 });
      text(s, paras([{ label: T.s2.blind, text: c[2] }], { fontSize: 15 }), { x: x + 0.25, y: 2.95, w: cw - 0.5, h: 1.2 });
      text(s, c[3], { x: x + 0.25, y: 4.25, w: cw - 0.5, h: 0.45, fontSize: 17, bold: true });
    });
    text(s, T.s2.costLabel, { x: X0, y: 5.25, w: 2.6, h: 1.3, fontSize: 22, bold: true, fontFace: HEAD, valign: "middle" });
    const sw = (CW - 2.8) / 5;
    T.s2.stats.forEach((st, i) => {
      const x = X0 + 2.8 + i * sw;
      text(s, st[0], { x, y: 5.2, w: sw - 0.1, h: 0.75, fontSize: 40, bold: true, color: i === 0 ? INK : ACC, align: "center" });
      text(s, st[1], { x, y: 5.95, w: sw - 0.1, h: 0.6, fontSize: 15, color: MUTED, align: "center" });
    });
  }

  // ---------- 3. Toolset ----------
  {
    const s = contentSlide(3, T.s3.title, T.s3.notes);
    const cw = (CW - 0.6) / 3;
    T.s3.tools.forEach((t, i) => {
      const x = X0 + i * (cw + 0.3);
      card(s, x, 1.5, cw, 2.9);
      text(s, t[0], { x: x + 0.3, y: 1.68, w: cw - 0.6, h: 0.5, fontSize: 24, bold: true });
      text(s, t[1], { x: x + 0.3, y: 2.2, w: cw - 0.6, h: 0.4, fontSize: 17, bold: true, color: ACC });
      text(s, t[2], { x: x + 0.3, y: 2.62, w: cw - 0.6, h: 0.4, fontSize: 16, color: MUTED });
      text(s, t[3], { x: x + 0.3, y: 3.1, w: cw - 0.6, h: 1.1, fontSize: 18 });
    });
    card(s, X0, 4.75, CW, 1.9, "FBECEA");
    text(s, "1 + 1", { x: X0 + 0.35, y: 4.95, w: 2.4, h: 1.5, fontSize: 60, bold: true, color: ACC, fontFace: HEAD, valign: "middle", align: "center" });
    text(s, paras([T.s3.pairing, T.s3.compare], { fontSize: 20, paraSpaceAfter: 8 }), { x: X0 + 3.0, y: 4.98, w: CW - 3.3, h: 1.45, valign: "middle" });
  }

  // ---------- 4. Scope ----------
  {
    const s = contentSlide(4, T.s4.title, T.s4.notes);
    const hdr = T.s4.head.map((h) => ({ text: h, options: { bold: true, color: "FFFFFF", fill: { color: INK } } }));
    const rows = T.s4.rows.map((r) => [
      { text: r[0], options: { bold: true } }, { text: r[1] },
      { text: r[2], options: { bold: true, color: ACC, fontSize: 22, align: "center" } }, { text: r[3] },
    ]);
    s.addTable([hdr, ...rows], { x: X0, y: 1.5, w: CW, colW: [3.6, 5.4, 1.4, CW - 10.4], fontFace: BODY, fontSize: 18, color: INK, border: { type: "solid", pt: 0.75, color: LINE }, rowH: 0.62, valign: "middle", margin: [0.04, 0.12, 0.04, 0.12] });
    if (T.s4.foot) text(s, T.s4.foot, { x: X0, y: 6.15, w: CW, h: 0.45, fontSize: 15, color: MUTED });
  }

  // ---------- 5. Method ----------
  {
    const s = contentSlide(5, T.s5.title, T.s5.notes);
    const cw = (CW - 0.75) / 4, ch = 2.05;
    T.s5.steps.forEach((st, i) => {
      const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4;
      const x = X0 + col * (cw + 0.25) + (row ? (cw + 0.25) / 2 : 0), y = 1.55 + row * (ch + 0.3);
      card(s, x, y, cw, ch);
      s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y + 0.25, w: 0.6, h: 0.6, fill: { color: ACC }, line: { color: ACC } });
      s.addText(String(i + 1), { x: x + 0.25, y: y + 0.25, w: 0.6, h: 0.6, align: "center", valign: "middle", fontFace: BODY, fontSize: 20, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
      text(s, st, { x: x + 0.25, y: y + 0.98, w: cw - 0.5, h: 0.95, fontSize: 18, bold: true });
    });
    if (T.s5.foot) text(s, T.s5.foot, { x: X0, y: 6.4, w: CW, h: 0.4, fontSize: 15, color: MUTED });
  }

  // ---------- 6. A05 (An) ----------
  {
    const s = contentSlide(6, "A05 Injection: SQLi + XSS", T.s6.notes);
    text(s, paras(T.s6.rows, { fontSize: 22, paraSpaceAfter: 22 }), { x: X0, y: 1.6, w: CW, h: 5.1 });
  }

  // ---------- 7. A01 (Hương) ----------
  {
    const s = contentSlide(7, "A01 Broken Access Control: BFLA, BOLA, BOPLA", T.s7.notes);
    text(s, paras(T.s7.rows, { fontSize: 18, paraSpaceAfter: 12 }), { x: X0, y: 1.5, w: 6.5, h: 5.3 });
    const tx = X0 + 6.8, tw = CW - 6.8;
    card(s, tx, 1.5, tw, 5.25);
    text(s, T.s7.tableTitle, { x: tx + 0.25, y: 1.65, w: tw - 0.5, h: 0.45, fontSize: 18, bold: true });
    const hdr = T.s7.head.map((h, i) => ({ text: h, options: { bold: true, color: "FFFFFF", fill: { color: INK }, align: i ? "center" : "left" } }));
    const rows = T.s7.checks.map((c) => [
      { text: [{ text: c[0], options: { fontFace: MONO, fontSize: 14, breakLine: true } }, { text: c[1], options: { fontSize: 13, color: MUTED } }], options: { fill: { color: "FFFFFF" } } },
      { text: c[2], options: { align: "center", fill: { color: "FFFFFF" } } },
      { text: c[3], options: { align: "center", bold: true, color: ACC, fill: { color: "FFFFFF" } } },
    ]);
    s.addTable([hdr, ...rows], { x: tx + 0.25, y: 2.2, w: tw - 0.5, colW: [tw - 0.5 - 1.9, 1.05, 0.85], fontFace: BODY, fontSize: 15, color: INK, border: { type: "solid", pt: 0.75, color: LINE }, rowH: 0.52, valign: "middle", margin: [0.03, 0.08, 0.03, 0.08] });
    text(s, T.s7.after, { x: tx + 0.25, y: 6.2, w: tw - 0.5, h: 0.45, fontSize: 17, bold: true, color: OK });
  }

  // ---------- 8. A06 (Ngọc) ----------
  {
    const s = contentSlide(8, T.s8.title, T.s8.notes);
    text(s, paras(T.s8.rows, { fontSize: 18, paraSpaceAfter: 12 }), { x: X0, y: 1.5, w: 8.2, h: 5.3 });
    const sx = X0 + 8.55, sw = CW - 8.55;
    T.s8.stats.forEach((st, i) => {
      const y = 1.5 + i * 1.75;
      card(s, sx, y, sw, 1.55);
      text(s, st[0], { x: sx + 0.25, y: y + 0.12, w: sw - 0.5, h: 0.75, fontSize: 36, bold: true, color: ACC });
      text(s, st[1], { x: sx + 0.25, y: y + 0.85, w: sw - 0.5, h: 0.6, fontSize: 15 });
    });
  }

  // ---------- 9. A10, A09, SSRF ----------
  {
    const s = contentSlide(9, T.s9.title, T.s9.notes);
    const cw = (CW - 0.6) / 3;
    T.s9.cols.forEach((c, i) => {
      const x = X0 + i * (cw + 0.3);
      card(s, x, 1.5, cw, 5.25);
      text(s, c.head, { x: x + 0.28, y: 1.68, w: cw - 0.56, h: 0.5, fontSize: 24, bold: true, color: ACC });
      text(s, c.owner, { x: x + 0.28, y: 2.18, w: cw - 0.56, h: 0.35, fontSize: 15, color: MUTED });
      text(s, paras(c.body, { fontSize: 18, paraSpaceAfter: 12 }), { x: x + 0.28, y: 2.65, w: cw - 0.56, h: 3.95 });
    });
  }

  // ---------- 10. AI in the loop ----------
  {
    const s = contentSlide(10, T.s10.title, T.s10.notes);
    const n = T.s10.flow.length, aw = 0.45, bw = (CW - (n - 1) * (aw + 0.2)) / n;
    T.s10.flow.forEach((f, i) => {
      const x = X0 + i * (bw + aw + 0.2);
      card(s, x, 1.5, bw, 1.45, i === 2 ? "FBECEA" : CARD);
      text(s, f, { x: x + 0.18, y: 1.55, w: bw - 0.36, h: 1.35, fontSize: 16, align: "center", valign: "middle" });
      if (i < n - 1) arrow(s, x + bw + 0.1, 2.02, aw);
    });
    const hdr = T.s10.head.map((h, i) => ({ text: h, options: { bold: true, color: "FFFFFF", fill: { color: INK }, align: i ? "center" : "left" } }));
    const rows = T.s10.rows.map((r) => r.map((c, i) => ({ text: c, options: { align: i ? "center" : "left", bold: i === 0 } })));
    rows[0][1].options.color = OK;
    s.addTable([hdr, ...rows], { x: X0, y: 3.3, w: CW, colW: [3.4, 1.7, 2.3, 2.37, 2.36], fontFace: BODY, fontSize: 18, color: INK, border: { type: "solid", pt: 0.75, color: LINE }, rowH: 0.55, valign: "middle", margin: [0.04, 0.12, 0.04, 0.12] });
    text(s, paras([{ label: T.s10.humanLabel, text: T.s10.human }], { fontSize: 19 }), { x: X0, y: 5.25, w: CW, h: 0.9 });
    text(s, T.s10.foot, { x: X0, y: 6.25, w: CW, h: 0.4, fontSize: 14, color: MUTED });
  }

  // ---------- 11. Results ----------
  {
    const s = contentSlide(11, T.s11.title, T.s11.notes);
    const mark = (c) => {
      const color = c.startsWith("✓") ? OK : c.startsWith("✗") ? ACC : c.startsWith("⚠") ? WARN : MUTED;
      return { text: c, options: { align: "center", color, bold: c.length <= 2 } };
    };
    const hdr = T.s11.head.map((h, i) => ({ text: h, options: { bold: true, color: "FFFFFF", fill: { color: INK }, align: i ? "center" : "left" } }));
    const rows = T.s11.rows.map((r) => [{ text: r[0], options: { bold: true } }, ...r.slice(1).map(mark)]);
    s.addTable([hdr, ...rows], { x: X0, y: 1.5, w: CW, colW: [3.0, 2.75, 2.05, 2.05, CW - 9.85], fontFace: BODY, fontSize: 19, color: INK, border: { type: "solid", pt: 0.75, color: LINE }, rowH: 0.62, valign: "middle", margin: [0.04, 0.12, 0.04, 0.12] });
    text(s, T.s11.legend, { x: X0, y: 5.7, w: CW, h: 0.4, fontSize: 16, color: MUTED });
    text(s, T.s11.parts, { x: X0, y: 6.2, w: CW, h: 0.5, fontSize: 19 });
  }

  // ---------- 12. Failure modes ----------
  {
    const s = contentSlide(12, T.s12.title, T.s12.notes);
    const cw = (CW - 0.3) / 2, ch = 2.45;
    T.s12.cards.forEach((c, i) => {
      const x = X0 + (i % 2) * (cw + 0.3), y = 1.5 + Math.floor(i / 2) * (ch + 0.25);
      card(s, x, y, cw, ch);
      text(s, c[0], { x: x + 0.28, y: y + 0.18, w: cw - 0.56, h: 0.4, fontSize: 17, bold: true, color: ACC });
      text(s, c[1], { x: x + 0.28, y: y + 0.6, w: cw - 0.56, h: 1.2, fontSize: 18, bold: true });
      text(s, paras([{ label: T.s12.guard, text: c[2] }], { fontSize: 16 }), { x: x + 0.28, y: y + 1.75, w: cw - 0.56, h: 0.6 });
    });
  }

  // ---------- 13. Demo → live → activity ----------
  {
    const s = contentSlide(13, T.s13.title, T.s13.notes);
    const n = 3, aw = 0.45, bw = (CW - (n - 1) * (aw + 0.2)) / n;
    T.s13.steps.forEach((st, i) => {
      const x = X0 + i * (bw + aw + 0.2);
      card(s, x, 1.5, bw, 3.75, i === 2 ? "FBECEA" : CARD);
      text(s, st.head, { x: x + 0.28, y: 1.68, w: bw - 0.56, h: 0.5, fontSize: 22, bold: true, color: ACC });
      text(s, st.sub, { x: x + 0.28, y: 2.18, w: bw - 0.56, h: 0.4, fontSize: 15, color: MUTED });
      text(s, paras(st.body, { fontSize: 18, paraSpaceAfter: 8 }), { x: x + 0.28, y: 2.65, w: bw - 0.56, h: 2.5 });
      if (i < n - 1) arrow(s, x + bw + 0.1, 3.08, aw);
    });
    const link = VIDEO_URL
      ? [{ text: T.s13.videoLabel + " ", options: { bold: true } }, { text: VIDEO_URL, options: { hyperlink: { url: VIDEO_URL }, color: ACC, underline: true } }]
      : [{ text: T.s13.videoLabel + " ", options: { bold: true } }, { text: "TODO(link, 23:00)", options: { color: ACC, bold: true } }];
    text(s, link, { x: X0, y: 5.55, w: CW, h: 0.5, fontSize: 24 });
    text(s, T.s13.foot, { x: X0, y: 6.2, w: CW, h: 0.4, fontSize: 16, color: MUTED });
  }

  // ---------- 14. Takeaways ----------
  {
    const s = contentSlide(14, T.s14.title, T.s14.notes);
    T.s14.takeaways.forEach((t, i) => {
      const y = 1.5 + i * 1.32;
      card(s, X0, y, 7.4, 1.15);
      text(s, String(i + 1), { x: X0 + 0.2, y: y + 0.12, w: 0.6, h: 0.9, fontSize: 40, bold: true, color: ACC, fontFace: HEAD, align: "center", valign: "middle" });
      text(s, t, { x: X0 + 0.95, y: y + 0.12, w: 6.25, h: 0.92, fontSize: 18, valign: "middle" });
    });
    const rx = X0 + 7.8, rw = CW - 7.8;
    text(s, paras(T.s14.side, { fontSize: 17, paraSpaceAfter: 14 }), { x: rx, y: 1.5, w: rw, h: 3.9 });
    text(s, [{ text: REPO_URL.replace("https://", ""), options: { hyperlink: { url: REPO_URL }, color: ACC, underline: true } }], { x: rx, y: 5.6, w: rw, h: 0.4, fontSize: 15 });
    text(s, T.s14.qa, { x: X0, y: 5.6, w: 7.4, h: 0.9, fontSize: 40, bold: true, fontFace: HEAD, color: INK, valign: "middle" });
  }

  return pres.writeFile({ fileName: outFile });
}

// ======================= CONTENT =======================
const members = (areas) => [
  { name: "Trần Thanh An", id: "23120017", area: areas[0] },
  { name: "Hồ Thùy Hương", id: "23120046", area: areas[1] },
  { name: "Nguyễn Thị Ánh Ngọc", id: "23120061", area: areas[2] },
];

const EN = {
  deckTitle: "T09 Security Testing (SAST / DAST), Group05",
  footer: "Group05  |  T09 Security Testing (SAST / DAST)  |  SUT: EShop",
  subtitle: "Auditing EShop with scanners and AI triage",
  course: "Group05  |  CS423/CSC13003 Software Testing (AI-First 2026)",
  members: members(["Semgrep (SAST), A05 Injection, A10", "OWASP ZAP (DAST), A01 Access Control", "AI triage, A06, A09, SSRF, coordination"]),
  instructors: "Lecturer: Dr. Lâm Quang Vũ   |   Lab instructor: Hồ Tuấn Thanh",
  titleNotes: "Seminar slot: 20 minutes in total (pitch ~8, demo ~5, activity ~5, Q&A ~2). SUT: EShop, commit 85af3ba (Node + Express + SQLite / React). Every claim points to report/User_Guide.md.",
  s1: {
    title: "Why security testing?",
    quote: "Find the bug before an attacker does.",
    def: "Non-functional testing that uncovers **vulnerabilities, threats and risks**.",
    lead: "Six principles, each broken somewhere in EShop:",
    principles: [
      ["Confidentiality", "Any order readable without login"],
      ["Integrity", "Checkout trusts the client's total"],
      ["Authentication", "Hardcoded JWT key: anyone can forge a login"],
      ["Authorization", "Admin routes never check the role"],
      ["Availability", "Two wrong passwords lock an account (from the code)"],
      ["Non-repudiation", "No security events logged by the code"],
    ],
    notes: "Source: User_Guide §1.1, §1.2; lecture S11.1 p.4–6.",
  },
  s2: {
    blind: "Blind spot on EShop:",
    cards: [
      ["SAST", "Source code at rest", "Business rules, missing code, rules it lacks", "Semgrep CE"],
      ["DAST", "The running app", "Flows it never reaches (baseline: GET only, no login)", "OWASP ZAP"],
      ["IAST", "Static + dynamic, instrumented", "Not used", "Concept only"],
      ["SCA", "Third-party dependencies", "Not the source of Group A findings", "npm audit (mentioned)"],
    ],
    costLabel: "Triage is the real cost",
    stats: [["13", "Semgrep findings"], ["9", "real"], ["3", "root causes"], ["2", "false positives"], ["2", "real but insignificant"]],
    notes: "Source: User_Guide §1.3, §4.4; lecture S11.1 p.24–28.",
  },
  s3: {
    title: "Our toolset and the rule of pairing",
    tools: [
      ["Semgrep CE 1.180.0", "Traditional, SAST", "Free, open source", "Rulesets + custom rules"],
      ["OWASP ZAP 2.17.0", "Traditional, DAST", "Free, open source", "Baseline + Automation Framework"],
      ["Claude (Claude Code)", "AI", "Paid plan used (Max)", "Triage, business-logic review, fix drafts"],
    ],
    pairing: "**Rule of pairing:** Every demo pairs **1 traditional feature + 1 AI feature**.",
    compare: "AI compared with ChatGPT and Gemini (free and paid plans) on the **same prompt**.",
    notes: "Source: User_Guide §1.4, §2.4.",
  },
  s4: {
    title: "Scope",
    head: ["OWASP category", "Lecture test-case group", "Findings", "Owner"],
    rows: [
      ["A05 Injection (SQLi, XSS)", "Input validation; other tests (XSS)", "4", "An"],
      ["A01 Broken Access Control", "Business logic: trust relationships", "5", "Hương"],
      ["A06 Insecure Design", "Business logic: client-side logic, multi-step flows", "7", "Ngọc"],
      ["A10 Exceptional Conditions", "Business logic: incomplete input handling", "4", "An"],
      ["A09 Logging & Alerting", "Report-style finding", "1", "Ngọc"],
      ["SSRF", "Theory only (no sink in EShop)", "0", "Ngọc"],
    ],
    foot: "",
    notes: "Split with the other T09 team agreed on 06/10/2026. Source: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md (#1–5, #6, #23–26, #38–44, #58, #59–62); lecture S11.1 p.7–10.",
  },
  s5: {
    title: "Audit method: 7 steps per vulnerability",
    steps: ["What it is + violated principle", "Real-world example (CVE, ≤ 5 years)", "Manual detection", "Tool detection (traditional + AI)", "Research paper (CORE/CCF ≥ B, ≤ 5 years)", "PoC on EShop + fix (AI vs real)", "Failure modes"],
    foot: "",
    notes: "Source: admin/Phan_cong.md (frame updated 16/10), lecture type \"Security Auditing\".",
  },
  s6: {
    rows: [
      { label: "Violates:", text: "Confidentiality + Integrity. CVE-2023-34362 (MOVEit, SQLi), CVE-2024-4439 (WordPress, stored XSS)." },
      { label: "Detection:", text: "`p/owasp-top-ten` missed **0/7** → custom rules caught **20** (SQLi + 4 XSS sinks + 15 error leaks). AI labels \"real\" + proposes fix." },
      { label: "PoC (localhost, 5/5 PASS):", text: "`' OR '1'='1` dumps all rows; UNION exfiltrates the **cleartext admin password**; `<img onerror>` name stored unescaped." },
      { label: "Real vs AI fix:", text: "parameterised `?` + render as text; AI is right but often misses the error leak / adds needless DOMPurify." },
      { label: "Paper:", text: "Splendor, ISSTA 2023 (CORE A) — [P4]." },
    ],
    notes: "Owner: An. Source: User_Guide §4.5.1.",
  },
  s7: {
    rows: [
      { label: "Authorization", text: "broken: user token → admin APIs, no login → product writes, any order by id, `role` self-set, `password` returned (CVE-2025-29927, Next.js)" },
      { label: "Detection:", text: "code reading finds 5/5 · ZAP baseline **0/5** · ZAP Automation Framework checkpoints + custom rule **5/5**" },
      { label: "PoC:", text: "6 checkpoints answer 200 instead of 401/403/404/400; data-driven CSV (10 order ids): 4 other customers' orders readable; test user becomes `admin`" },
      { label: "Fix:", text: "`requireAdmin` + ownership query + reject `role` + no `password` → all checkpoints pass" },
      { label: "Papers:", text: "BACScan [CCS'25], BolaRay [CCS'24], mass assignment [ICSE'23]" },
    ],
    tableTitle: "ZAP checkpoints, before the fix",
    head: ["Request", "Expected", "Got"],
    checks: [
      ["GET /api/admin/users", "user token", "403", "200"],
      ["GET /api/admin/orders", "user token", "403", "200"],
      ["POST /api/products", "no token", "401", "200"],
      ["GET /api/orders/1", "no token", "401", "200"],
      ["GET /api/orders/1", "user token, admin's order", "404", "200"],
      ["PUT /api/users/me", "body with role: admin", "400", "200"],
    ],
    after: "After the fix: 0 differences",
    notes: "Owner: Hương. Source: User_Guide §3.2, §4.3, §4.5.2. Table transcribed from scripts/zap/out/before/zap_a01_run.txt (the run in report/img/a01/01_zap_a01_checkpoints.png); after the fix, scripts/zap/out/after/zap_a01_run.txt has no differences.",
  },
  s8: {
    title: "A06 Insecure Design: Business flows",
    rows: [
      { label: "Violates:", text: "Integrity, Authorization. 7 flaws vs EShop's own spec (FR-08, FR-09, FR-10). CVE-2025-6025 (WooCommerce: negative tip becomes a discount, CWE-602)." },
      { label: "Tools:", text: "Semgrep **0** findings on these lines; ZAP baseline never reached checkout. **AI (Prompt D: spec + code)** found the coupon flaws." },
      { label: "PoC (localhost):", text: "Total equal to the 300,000 minimum → rejected (`>` instead of `>=`); checkout with `total_amount: 1` → order stored." },
      { label: "Fix:", text: "Server takes prices from the DB, checks every coupon rule with the logged-in user, records usage atomically." },
      { label: "Paper:", text: "YuraScanner, NDSS 2025 (CORE A*): LLM agent reaches multi-step flows (tests XSS, not logic)." },
    ],
    stats: [["4/4", "coupon flaws found by AI in ~40 s"], ["−4,500,000", "discount: SAVE10 on a 500,000 order, no login"], ["1", "order total accepted from the client"]],
    notes: "Owner: Ngọc. Source: User_Guide §4.5.4; docs/audit/A06_A09_SSRF.md §1; screenshots admin/weekly/W05/23120061/.",
  },
  s9: {
    title: "A10, A09, SSRF: Hard to scan",
    cols: [
      { head: "A10", owner: "An", body: ["SQL error leak `server.js:149` → caught by custom rule; missed by `p/owasp-top-ten`.", "CSV without rollback (#60), ignored `err` (#61) need code review/grep.", "Paper: ICSE 2023 [P5]."] },
      { head: "A09", owner: "Ngọc", body: ["The code logs no failed login, rejected token or admin deletion; no tool reports **missing** code.", { label: "Test:", text: "List security events, grep each handler, trigger and watch the log." }, { label: "CVE:", text: "CVE-2022-30305" }, { label: "Paper:", text: "SCLogger, FSE 2024 (A*)" }] },
      { head: "SSRF", owner: "Ngọc", body: ["No outbound request in EShop (checked by grep) → theory only.", { label: "CVE:", text: "CVE-2025-57822 (Next.js)" }, { label: "Papers:", text: "SSRF vs. Developers, USENIX Security 2024 (A*); Artemis, OOPSLA 2025 (A, LLM-assisted taint analysis)" }] },
    ],
    notes: "Source: User_Guide §4.5.3, §4.5.5, §4.5.6; ranks from the ICORE portal (CORE2023).",
  },
  s10: {
    title: "AI in the loop",
    flow: ["**Semgrep or ZAP** JSON output", "**Prompt A**: one template, reused", "**REAL / FP / NEED MORE INFO** + reason quoting the code", "Check vs **13 reference labels** (NIST SP 500-297, human-reviewed)"],
    head: ["Same prompt, 11 clear findings", "Claude", "+ Trail of Bits skill", "ChatGPT Plus / Free", "Gemini Plus / Pro"],
    rows: [["Agreement", "11/11", "10/11", "10/11, 10/11", "10/11, 10/11"], ["Wrong OWASP/CWE pairs", "3", "n/a", "1, 9", "9, 1"]],
    humanLabel: "Human had to correct:",
    human: "\"need more info\" from missing code, overconfident \"safe\", wrong codes.",
    foot: "One run each: describes these runs, not a ranking of models.",
    notes: "Source: User_Guide §4.4; scripts/ai_triage/comparison_6_runs.md.",
  },
  s11: {
    title: "Results: Who found what?",
    head: ["Finding", "Manual", "Semgrep owasp", "Semgrep custom", "AI"],
    rows: [
      ["SQLi #23", "✓", "✗", "✓", "✓"],
      ["XSS #24–26", "⚠ (safe vs unsafe)", "✗", "✓", "✓"],
      ["SQL error leak #59", "✓", "✗", "✓", "✓"],
      ["A01 #1–5", "✓", "✗", "n/a", "✓"],
      ["A06 #38–44", "✓", "✗ (logic bug)", "n/a", "✓ coupon #39–42"],
    ],
    legend: "✓ found      ✗ missed      ⚠ false positive / noisy",
    parts: "3 parts: **Data-driven** + **Checkpoints** = `poc_injection.py`; **Record & Playback** = ZAP (Hương).",
    notes: "Source: User_Guide §4.1, §4.5. A01: ZAP Automation Framework 5/5 (slide 7); A06 AI = Prompt D on FR-09.",
  },
  s12: {
    title: "Failure modes: How the tools mislead",
    guard: "Guard:",
    cards: [
      ["Semgrep", "Ruleset name ≠ coverage: SQLi found only by `p/expressjs`; XSS missed by all 13 rulesets", "Several rulesets + custom rules"],
      ["Semgrep", "7 of 13 findings = 1 hardcoded key; one reported at the wrong line", "Group by root cause, open the code"],
      ["ZAP baseline", "0 A01 alerts while all 5 issues were exploitable", "Authenticated checkpoints"],
      ["AI", "4/6 runs called HTTP-to-localhost \"safe\" in absolute terms; all 5 runs that gave OWASP codes had at least one wrong CWE pair", "Reviewed reference labels; look up codes"],
    ],
    notes: "Source: User_Guide §5 rows 3, 4, 8 (9 rows; required by the T09 brief); ZAP card from §4.5.2 (Hương).",
  },
  s13: {
    title: "Demo video → Live demo → Activity",
    steps: [
      { head: "Demo video", sub: "5–8 min, English narration", body: ["Semgrep (An)", "ZAP (Hương)", "Claude AI triage (Ngọc)"] },
      { head: "Live demo", sub: "Real terminal and IDE on EShop", body: ["No slides", "1 traditional + 1 AI feature"] },
      { head: "Activity", sub: "False-Positive Triage Sprint, 5 min", body: ["12 real Semgrep finding cards", "Work down the priority list (at least P1, P2)", "Label REAL / FP / NEED MORE INFO with a one-line reason"] },
    ],
    videoLabel: "Demo video (YouTube, 7:23):",
    foot: "Clip list: demo/Demo_Videos.md   |   Worksheet: activity/Activity_Worksheet.md (full 25-min version for practice)",
    notes: "Clips: demo/Kich_ban_quay_video.md. Answer key: activity/Activity_Answer_Key.md (facilitator only).",
  },
  s14: {
    title: "Takeaways, references, team",
    takeaways: [
      "Each tool sees part of the bugs: SAST reads code, DAST hits the running app, neither knows the business rules.",
      "Triage, not scanning, is the main cost.",
      "AI triages fast, but every claim needs a real check.",
    ],
    side: [
      { label: "References:", text: "OWASP Top 10:2025; NIST SP 500-297; NVD; papers in User_Guide §7.1 (all CORE A or A*)." },
      { label: "Team:", text: "Contribution table in User_Guide Appendix B; commit history in `admin/seminar/Lan2/`." },
      { label: "AI disclosure:", text: "Claude, ChatGPT, Gemini used; every output reviewed by a team member (User_Guide Appendix A)." },
    ],
    qa: "Q&A",
    notes: "Debrief + Q&A, ~2 min.",
  },
};

const VI = {
  deckTitle: "T09 Security Testing (SAST / DAST), Group05",
  footer: "Group05  |  T09 Security Testing (SAST / DAST)  |  SUT: EShop",
  subtitle: "Kiểm định bảo mật EShop bằng công cụ quét và AI triage",
  course: "Group05  |  CS423/CSC13003 Kiểm thử phần mềm (AI-First 2026)",
  members: members(["Semgrep (SAST), A05 Injection, A10", "OWASP ZAP (DAST), A01 Access Control", "AI triage, A06, A09, SSRF, điều phối"]),
  instructors: "Giảng viên lý thuyết: TS. Lâm Quang Vũ   |   Giảng viên thực hành: Hồ Tuấn Thanh",
  titleNotes: "Thời lượng: tổng 20 phút (trình bày ~8, demo ~5, hoạt động ~5, hỏi đáp ~2). SUT: EShop, commit 85af3ba (Node + Express + SQLite / React). Mọi khẳng định trỏ về report/User_Guide.md.",
  s1: {
    title: "Vì sao cần kiểm thử bảo mật?",
    quote: "Tìm ra lỗi trước kẻ tấn công.",
    def: "Kiểm thử phi chức năng nhằm tìm **lỗ hổng, mối đe dọa và rủi ro**.",
    lead: "Sáu nguyên lý, nguyên lý nào cũng bị vi phạm ở đâu đó trong EShop:",
    principles: [
      ["Confidentiality", "Không đăng nhập vẫn đọc được mọi đơn hàng"],
      ["Integrity", "Checkout tin tổng tiền do client gửi"],
      ["Authentication", "Khóa JWT viết cứng: ai cũng giả được đăng nhập"],
      ["Authorization", "Route admin không hề kiểm tra role"],
      ["Availability", "Sai mật khẩu 2 lần là khóa tài khoản (theo code)"],
      ["Non-repudiation", "Code không ghi log sự kiện bảo mật nào"],
    ],
    notes: "Nguồn: User_Guide §1.1, §1.2; bài giảng S11.1 tr.4–6.",
  },
  s2: {
    blind: "Điểm mù trên EShop:",
    cards: [
      ["SAST", "Mã nguồn, không chạy app", "Luật nghiệp vụ, code bị thiếu, rule không có", "Semgrep CE"],
      ["DAST", "App đang chạy", "Luồng không chạm tới (baseline: chỉ GET, không đăng nhập)", "OWASP ZAP"],
      ["IAST", "Kết hợp tĩnh + động, cài vào app", "Không dùng", "Chỉ nêu khái niệm"],
      ["SCA", "Thư viện bên thứ ba", "Không phải nguồn của lỗi Nhóm A", "npm audit (chỉ nhắc đến)"],
    ],
    costLabel: "Chi phí thật nằm ở triage",
    stats: [["13", "finding Semgrep"], ["9", "lỗi thật"], ["3", "nguyên nhân gốc"], ["2", "báo động giả"], ["2", "đúng nhưng không đáng kể"]],
    notes: "Nguồn: User_Guide §1.3, §4.4; bài giảng S11.1 tr.24–28.",
  },
  s3: {
    title: "Bộ công cụ và nguyên tắc ghép cặp",
    tools: [
      ["Semgrep CE 1.180.0", "Truyền thống, SAST", "Miễn phí, mã nguồn mở", "Bộ rule + custom rule"],
      ["OWASP ZAP 2.17.0", "Truyền thống, DAST", "Miễn phí, mã nguồn mở", "Baseline + Automation Framework"],
      ["Claude (Claude Code)", "AI", "Dùng gói trả phí (Max)", "Triage, rà logic nghiệp vụ, nháp bản sửa"],
    ],
    pairing: "**Nguyên tắc ghép cặp:** Mỗi demo ghép **1 tính năng truyền thống + 1 tính năng AI**.",
    compare: "So sánh AI với ChatGPT và Gemini (gói miễn phí và trả phí) trên **cùng một prompt**.",
    notes: "Nguồn: User_Guide §1.4, §2.4.",
  },
  s4: {
    title: "Phạm vi",
    head: ["Loại OWASP", "Nhóm test case theo bài giảng", "Số lỗi", "Phụ trách"],
    rows: [
      ["A05 Injection (SQLi, XSS)", "Input validation; other tests (XSS)", "4", "An"],
      ["A01 Broken Access Control", "Business logic: trust relationships", "5", "Hương"],
      ["A06 Insecure Design", "Business logic: logic phía client, quy trình nhiều bước", "7", "Ngọc"],
      ["A10 Exceptional Conditions", "Business logic: xử lý input không đầy đủ", "4", "An"],
      ["A09 Logging & Alerting", "Lỗi dạng báo cáo", "1", "Ngọc"],
      ["SSRF", "Chỉ lý thuyết (EShop không có sink)", "0", "Ngọc"],
    ],
    foot: "",
    notes: "Chia phạm vi với nhóm T09 còn lại đã thống nhất ngày 06/10/2026. Nguồn: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md (#1–5, #6, #23–26, #38–44, #58, #59–62); bài giảng S11.1 tr.7–10.",
  },
  s5: {
    title: "Phương pháp kiểm định: 7 bước cho mỗi lỗ hổng",
    steps: ["Là gì + nguyên lý bị vi phạm", "Ví dụ thực tế (CVE, ≤ 5 năm)", "Phát hiện thủ công", "Phát hiện bằng công cụ (truyền thống + AI)", "Bài báo nghiên cứu (CORE/CCF ≥ B, ≤ 5 năm)", "PoC trên EShop + cách sửa (AI vs thật)", "Failure modes"],
    foot: "",
    notes: "Nguồn: admin/Phan_cong.md (khung cập nhật 16/10), loại \"Security Auditing\" trong bài giảng.",
  },
  s6: {
    rows: [
      { label: "Vi phạm:", text: "Confidentiality + Integrity. CVE-2023-34362 (MOVEit, SQLi), CVE-2024-4439 (WordPress, stored XSS)." },
      { label: "Phát hiện:", text: "`p/owasp-top-ten` bỏ sót **0/7** → custom rule bắt **20** (SQLi + 4 sink XSS + 15 chỗ lộ err). AI phân loại \"real\" + gợi ý fix." },
      { label: "PoC (localhost, 5/5 PASS):", text: "`' OR '1'='1` lộ cả bảng; UNION lấy **mật khẩu admin rõ**; tên `<img onerror>` lưu không escape." },
      { label: "Fix thật vs AI:", text: "tham số hóa `?` + render text; AI đúng ý nhưng hay sót lỗ lộ lỗi / thêm DOMPurify thừa." },
      { label: "Paper:", text: "Splendor, ISSTA 2023 (CORE A) — [P4]." },
    ],
    notes: "Phụ trách: An. Nguồn: User_Guide §4.5.1.",
  },
  s7: {
    rows: [
      { label: "Vi phạm Authorization:", text: "token user → API admin, không đăng nhập → ghi sản phẩm, đọc đơn bất kỳ theo id, tự đặt `role`, lộ `password` (CVE-2025-29927, Next.js)" },
      { label: "Phát hiện:", text: "đọc code ra 5/5 · ZAP baseline **0/5** · ZAP Automation Framework (checkpoint + rule tự viết) **5/5**" },
      { label: "PoC:", text: "6 checkpoint trả 200 thay vì 401/403/404/400; data-driven từ CSV (10 mã đơn): đọc được 4 đơn của khách khác; user thường thành `admin`" },
      { label: "Sửa:", text: "`requireAdmin` + truy vấn theo chủ sở hữu + chặn `role` + bỏ `password` → mọi checkpoint đạt" },
      { label: "Bài báo:", text: "BACScan [CCS'25], BolaRay [CCS'24], mass assignment [ICSE'23]" },
    ],
    tableTitle: "Checkpoint ZAP, trước khi sửa",
    head: ["Request", "Mong đợi", "Nhận"],
    checks: [
      ["GET /api/admin/users", "token user", "403", "200"],
      ["GET /api/admin/orders", "token user", "403", "200"],
      ["POST /api/products", "không có token", "401", "200"],
      ["GET /api/orders/1", "không có token", "401", "200"],
      ["GET /api/orders/1", "token user, đơn của admin", "404", "200"],
      ["PUT /api/users/me", "body có role: admin", "400", "200"],
    ],
    after: "Sau khi sửa: 0 checkpoint lệch",
    notes: "Phụ trách: Hương. Nguồn: User_Guide §3.2, §4.3, §4.5.2. Bảng chép từ scripts/zap/out/before/zap_a01_run.txt (lượt chạy trong ảnh report/img/a01/01_zap_a01_checkpoints.png); sau khi sửa, scripts/zap/out/after/zap_a01_run.txt không còn dòng lệch.",
  },
  s8: {
    title: "A06 Insecure Design: Luồng nghiệp vụ",
    rows: [
      { label: "Vi phạm:", text: "Integrity, Authorization. 7 lỗi so với chính đặc tả của EShop (FR-08, FR-09, FR-10). CVE-2025-6025 (WooCommerce: tiền tip âm thành giảm giá, CWE-602)." },
      { label: "Công cụ:", text: "Semgrep **0** finding ở các dòng này; ZAP baseline không chạm tới checkout. **AI (Prompt D: đặc tả + code)** tìm ra các lỗi coupon." },
      { label: "PoC (localhost):", text: "Tổng đúng bằng mức tối thiểu 300.000 → bị từ chối (`>` thay vì `>=`); checkout với `total_amount: 1` → đơn được lưu." },
      { label: "Sửa:", text: "Server lấy giá từ DB, kiểm mọi luật coupon theo user đã đăng nhập, ghi lượt dùng trong một bước nguyên tử." },
      { label: "Bài báo:", text: "YuraScanner, NDSS 2025 (CORE A*): agent LLM đi được luồng nhiều bước (kiểm XSS, không kiểm logic)." },
    ],
    stats: [["4/4", "lỗi coupon AI tìm ra trong ~40 giây"], ["−4.500.000", "giảm giá: SAVE10 cho đơn 500.000, không đăng nhập"], ["1", "tổng tiền đơn hàng lấy từ client"]],
    notes: "Phụ trách: Ngọc. Nguồn: User_Guide §4.5.4; docs/audit/A06_A09_SSRF_vi.md §1; ảnh chụp admin/weekly/W05/23120061/.",
  },
  s9: {
    title: "A10, A09, SSRF: Khó quét bằng công cụ",
    cols: [
      { head: "A10", owner: "An", body: ["lộ lỗi SQL `server.js:149` → custom rule bắt; `p/owasp-top-ten` sót.", "CSV không rollback (#60), callback bỏ `err` (#61) cần đọc code/grep.", "Paper: ICSE 2023 [P5]."] },
      { head: "A09", owner: "Ngọc", body: ["Code không ghi log khi đăng nhập sai, token bị từ chối hay admin xóa user; không công cụ nào báo **code bị thiếu**.", { label: "Cách kiểm:", text: "Liệt kê sự kiện bảo mật, grep từng handler, kích hoạt rồi xem log." }, { label: "CVE:", text: "CVE-2022-30305" }, { label: "Bài báo:", text: "SCLogger, FSE 2024 (A*)" }] },
      { head: "SSRF", owner: "Ngọc", body: ["EShop không gửi request ra ngoài (đã kiểm bằng grep) → chỉ lý thuyết.", { label: "CVE:", text: "CVE-2025-57822 (Next.js)" }, { label: "Bài báo:", text: "SSRF vs. Developers, USENIX Security 2024 (A*); Artemis, OOPSLA 2025 (A, taint analysis có LLM hỗ trợ)" }] },
    ],
    notes: "Nguồn: User_Guide §4.5.3, §4.5.5, §4.5.6; hạng lấy từ cổng ICORE (CORE2023).",
  },
  s10: {
    title: "AI trong quy trình",
    flow: ["Output JSON của **Semgrep hoặc ZAP**", "**Prompt A**: một template, dùng lại", "**REAL / FP / NEED MORE INFO** + lý do trích code", "Đối chiếu **13 nhãn tham chiếu** (NIST SP 500-297, người duyệt)"],
    head: ["Cùng prompt, 11 finding rõ ràng", "Claude", "+ skill Trail of Bits", "ChatGPT Plus / Free", "Gemini Plus / Pro"],
    rows: [["Khớp nhãn tham chiếu", "11/11", "10/11", "10/11, 10/11", "10/11, 10/11"], ["Cặp OWASP/CWE ghép sai", "3", "n/a", "1, 9", "9, 1"]],
    humanLabel: "Người phải sửa lại:",
    human: "\"need more info\" do thiếu code, nói chắc \"an toàn\" quá mức, mã tham chiếu sai.",
    foot: "Mỗi cách chạy một lần: mô tả các lượt chạy này, không dùng để xếp hạng model.",
    notes: "Nguồn: User_Guide §4.4; scripts/ai_triage/comparison_6_runs.md.",
  },
  s11: {
    title: "Kết quả: Ai tìm ra gì?",
    head: ["Lỗi", "Thủ công", "Semgrep owasp", "Semgrep custom", "AI"],
    rows: [
      ["SQLi #23", "✓", "✗", "✓", "✓"],
      ["XSS #24–26", "⚠ (không rõ an/nguy)", "✗", "✓", "✓"],
      ["Lộ lỗi SQL #59", "✓", "✗", "✓", "✓"],
      ["A01 #1–5", "✓", "✗", "n/a", "✓"],
      ["A06 #38–44", "✓", "✗ (lỗi logic)", "n/a", "✓ coupon #39–42"],
    ],
    legend: "✓ tìm ra      ✗ bỏ sót      ⚠ báo sai/thừa",
    parts: "3 phần: **Data-driven** + **Checkpoints** = `poc_injection.py`; **Record & Playback** = ZAP (Hương).",
    notes: "Nguồn: User_Guide §4.1, §4.5. A01: ZAP Automation Framework 5/5 (slide 7); AI ở A06 = Prompt D trên FR-09.",
  },
  s12: {
    title: "Failure modes: Công cụ đánh lừa ta thế nào",
    guard: "Cách phòng:",
    cards: [
      ["Semgrep", "Tên ruleset ≠ độ phủ: SQLi chỉ `p/expressjs` bắt; XSS cả 13 ruleset đều sót", "Chạy nhiều ruleset + custom rule"],
      ["Semgrep", "7 trên 13 finding = 1 khóa viết cứng; một finding báo sai dòng", "Gộp theo nguyên nhân gốc, mở code ra xem"],
      ["ZAP baseline", "0 cảnh báo A01 trong khi cả 5 lỗi đều khai thác được", "Checkpoint có đăng nhập"],
      ["AI", "4/6 lượt nói gọi HTTP tới localhost \"an toàn\" một cách tuyệt đối; cả 5 lượt có ghi mã OWASP đều ghép sai ít nhất một CWE", "Nhãn tham chiếu đã duyệt; tra lại mã"],
    ],
    notes: "Nguồn: User_Guide §5 dòng 3, 4, 8 (9 dòng; bắt buộc theo T09 brief); thẻ ZAP lấy từ §4.5.2 (Hương).",
  },
  s13: {
    title: "Video demo → Demo trực tiếp → Hoạt động",
    steps: [
      { head: "Video demo", sub: "5–8 phút, thuyết minh tiếng Anh", body: ["Semgrep (An)", "ZAP (Hương)", "Claude AI triage (Ngọc)"] },
      { head: "Demo trực tiếp", sub: "Terminal và IDE thật trên EShop", body: ["Không dùng slide", "1 tính năng truyền thống + 1 tính năng AI"] },
      { head: "Hoạt động", sub: "False-Positive Triage Sprint, 5 phút", body: ["12 thẻ finding Semgrep thật", "Làm theo danh sách ưu tiên (ít nhất P1, P2)", "Gắn nhãn REAL / FP / NEED MORE INFO kèm lý do một dòng"] },
    ],
    videoLabel: "Video demo (YouTube, 7:23):",
    foot: "Danh sách clip: demo/Demo_Videos.md   |   Worksheet: activity/Activity_Worksheet.md (bản đầy đủ 25 phút để tự luyện)",
    notes: "Clip: demo/Kich_ban_quay_video.md. Đáp án: activity/Activity_Answer_Key.md (chỉ người điều phối).",
  },
  s14: {
    title: "Điều cần nhớ, tài liệu, nhóm",
    takeaways: [
      "Mỗi công cụ chỉ thấy một phần lỗi: SAST đọc code, DAST đánh vào app đang chạy, không công cụ nào biết luật nghiệp vụ.",
      "Chi phí chính là triage, không phải quét.",
      "AI triage nhanh, nhưng mọi khẳng định đều phải kiểm chứng thật.",
    ],
    side: [
      { label: "Tài liệu:", text: "OWASP Top 10:2025; NIST SP 500-297; NVD; bài báo ở User_Guide §7.1 (đều CORE A hoặc A*)." },
      { label: "Nhóm:", text: "Bảng đóng góp ở User_Guide Phụ lục B; lịch sử commit ở `admin/seminar/Lan2/`." },
      { label: "Khai báo AI:", text: "Có dùng Claude, ChatGPT, Gemini; mọi output đều được thành viên nhóm duyệt (User_Guide Phụ lục A)." },
    ],
    qa: "Q&A",
    notes: "Tổng kết + hỏi đáp, ~2 phút.",
  },
};

(async () => {
  const out = process.env.OUT_DIR || __dirname;
  await build("en", EN, path.join(out, "Seminar_Slides.pptx"));
  await build("vi", VI, path.join(out, "Seminar_Slides_vi.pptx"));
  console.log("wrote Seminar_Slides.pptx, Seminar_Slides_vi.pptx");
})();
