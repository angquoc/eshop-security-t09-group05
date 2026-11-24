// Final seminar deck (v4, 13/11/2026), built as a structured deck following the pptx skill:
// one theme (colors + fonts), named layouts with placeholders, one section per chapter, icons in circles.
// Slides are for presenting (Ngọc 13/11): few words on the slide, explanations and sources in the speaker notes.
// Content: archive/slides/deck/content.js (every text in English and Vietnamese). Real screenshots: slides/deck/img/.
// Usage (repo root):
//   npm install pptxgenjs@3.12.0 jszip react-icons react react-dom sharp --no-save --no-package-lock   (one command:
//   a second `npm install --no-save` removes packages installed by the first)
//   NODE_PATH=node_modules PPTX_SKILL_DIR=<pptx skill folder> node archive/slides/deck/build.js [outDir]
//   (NODE_PATH lets the skill's apply_theme.js find pptxgenjs/jszip installed in this repo)
// Writes Seminar_Slides_final(.pptx|.md) and Seminar_Slides_final_vi(.pptx|.md).

const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const JSZip = require("jszip");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { slides } = require("./content");

// slides/Seminar_Slides_final_vi.html shares these screenshots, so they stay under slides/.
const IMG = path.join(__dirname, "..", "..", "..", "slides", "deck", "img");

// ---------------------------------------------------------------- theme
const THEME = {
  name: "Group05 T09",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1E333F", lt1: "FFFFFF", dk2: "16394D", lt2: "EAF2F5",
    accent1: "0E7C86", accent2: "17A398", accent3: "D98A14", accent4: "C65A2E", accent5: "3A6B7E", accent6: "5E7A89",
    hlink: "0E7C86", folHlink: "3A6B7E",
  },
};
// Tints that are not theme slots (hex on purpose; they will not follow a theme change)
const TINT = { mint: "E1F4EF", peach: "FBEEDD", code: "F4F7F9", line: "C2CFD6", mark: "E8553A" };
const HEADF = "+mj-lt", MONO = "Consolas";
const W = 13.333, X0 = 0.6, CW = W - 2 * X0;
const TITLE_MAX = 46; // characters that fit one line at 36 pt
const SIGN_DY = 0.4; // content shift when a slide has a `sign` line

const L = (v, lang) => (v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "vi" in v) ? v[lang] : v);

// ---------------------------------------------------------------- icons (react-icons -> PNG)
const iconCache = {};
async function icon(name, hex = "FFFFFF") {
  const key = name + hex;
  if (!iconCache[key]) {
    if (!fa[name]) throw new Error(`unknown icon ${name}`);
    const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(fa[name], { color: "#" + hex, size: 256 }));
    const png = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
    iconCache[key] = "image/png;base64," + png.toString("base64");
  }
  return iconCache[key];
}

// "**bold**" and "`code`" -> runs
function runs(s, base) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0, m;
  const push = (text, o) => text && out.push({ text, options: { ...base, ...o } });
  while ((m = re.exec(s))) {
    push(s.slice(last, m.index), {});
    if (m[0].startsWith("**")) push(m[0].slice(2, -2), { bold: true });
    else push(m[0].slice(1, -1), { fontFace: MONO });
    last = m.index + m[0].length;
  }
  push(s.slice(last), {});
  return out.length ? out : [{ text: " ", options: base }];
}

// ---------------------------------------------------------------- build one language
async function build(lang, outDir) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.author = "Group05";
  pres.title = lang === "vi" ? "Kiểm thử bảo mật EShop" : "Security testing on EShop";
  const S = pres.SchemeColor;
  const TONE = { teal: S.accent1, teal2: S.accent2, orange: S.accent3, brick: S.accent4, slate: S.accent5, muted: S.accent6 };
  const FILL = { teal: TINT.mint, teal2: TINT.mint, orange: TINT.peach, brick: TINT.peach, slate: THEME.colors.lt2, muted: THEME.colors.lt2, plain: THEME.colors.lt2 };
  const footer = lang === "vi" ? "T09 Kiểm thử bảo mật  |  Group05" : "T09 Security Testing  |  Group05";
  const slideNumber = () => ({ x: W - X0 - 0.6, y: 7.0, w: 0.6, h: 0.3, fontSize: 11, color: S.accent6, align: "right" });

  // Layouts (pptxgenjs calls them masters): footer and slide number live here, never on a slide
  pres.defineSlideMaster({
    title: "Cover", background: { color: S.background1 },
    objects: [
      { placeholder: { options: { name: "kicker", type: "body", align: "left", x: X0 + 0.1, y: 1.15, w: 9.5, h: 0.4, fontSize: 16, bold: true, color: S.accent1, charSpacing: 4, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", align: "left", x: X0 + 0.1, y: 1.6, w: 10.2, h: 1.2, fontSize: 50, bold: true, color: S.text2, margin: 0, valign: "middle" }, text: "" } },
      { placeholder: { options: { name: "subtitle", type: "body", x: X0 + 0.1, y: 2.8, w: 10.2, h: 0.75, fontFace: HEADF, fontSize: 32, bold: true, color: S.accent1, margin: 0, valign: "middle" }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "Section", background: { color: THEME.colors.lt2 },
    objects: [
      { placeholder: { options: { name: "number", type: "body", x: 0.5, y: 1.6, w: 3.2, h: 3.6, fontFace: HEADF, fontSize: 200, bold: true, color: S.accent1, align: "center", valign: "middle", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "kicker", type: "body", align: "left", x: 4.5, y: 2.55, w: 8, h: 0.4, fontSize: 18, bold: true, color: S.accent1, charSpacing: 4, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 4.5, y: 3.0, w: 8.3, h: 1.1, fontSize: 48, bold: true, color: S.text2, margin: 0, valign: "middle" }, text: "" } },
      { placeholder: { options: { name: "tagline", type: "body", x: 4.5, y: 4.35, w: 8.3, h: 0.6, fontSize: 22, italic: true, color: S.accent5, margin: 0 }, text: "" } },
    ],
    slideNumber: slideNumber(),
  });
  pres.defineSlideMaster({
    title: "Content", background: { color: S.background1 },
    objects: [
      { placeholder: { options: { name: "kicker", type: "body", align: "left", x: X0, y: 0.38, w: CW, h: 0.35, fontSize: 14, bold: true, color: S.accent1, charSpacing: 3, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", align: "left", x: X0, y: 0.75, w: CW, h: 0.95, fontSize: 36, bold: true, color: S.text2, margin: 0, valign: "middle" }, text: "" } },
      { text: { text: footer, options: { x: X0, y: 7.0, w: 8, h: 0.3, fontSize: 11, color: S.accent6, margin: 0 } } },
    ],
    slideNumber: slideNumber(),
  });

  let n = 0;
  const name = (kind) => `${kind} ${++n}`;
  const card = (s, x, y, w, h, fill) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.08, objectName: name("Card") });
  const text = (s, str, opt, base) => s.addText(runs(str, base), { margin: 0, isTextBox: true, valign: "top", objectName: name("Text"), ...opt });
  async function iconCircle(s, iconName, tone, x, y, d) {
    const col = TONE[tone] || S.accent1;
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: col }, line: { color: col }, objectName: name("Icon circle") });
    const pad = d * 0.26;
    s.addImage({ data: await icon(iconName), x: x + pad, y: y + pad, w: d - 2 * pad, h: d - 2 * pad, objectName: name("Icon"), altText: iconName });
  }
  function numCircle(s, num, tone, x, y, d) {
    const col = TONE[tone] || S.accent1;
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: col }, line: { color: col }, objectName: name("Number circle") });
    s.addText(String(num), { x, y, w: d, h: d, fontFace: HEADF, fontSize: Math.round(d * 34), bold: true, color: S.background1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: name("Number") });
  }
  // lines -> one paragraph each; bullet and spacing on the first run only (see post-processing)
  function paras(lines, base, bullet = false) {
    const r = [];
    lines.forEach((line, k) => {
      const lr = runs(line, base);
      if (bullet) lr[0].options.bullet = true;
      lr[0].options.paraSpaceAfter = 6;
      lr[lr.length - 1].options.breakLine = k < lines.length - 1;
      r.push(...lr);
    });
    return r;
  }
  // monospace output panel; `mark` entries are "text" or ["text", row] and get a red frame
  const panelMetrics = (b) => {
    const pw = CW - 0.4, longest = Math.max(...b.lines.map((l) => l.length), 10);
    const pt = Math.min(b.size || 18, ((pw - 0.6) * 72) / (longest * 0.6)), lh = (pt * 1.25) / 72;
    return { pw, pt, lh, ph: b.lines.length * lh + 0.3, lab: b.label ? 0.38 : 0 };
  };
  const panelH = (b) => { const m = panelMetrics(b); return m.ph + m.lab; };
  function panel(s, b, y0) {
    const { pw, pt, lh, ph, lab } = panelMetrics(b);
    if (b.label) text(s, L(b.label, lang), { x: X0 + 0.2, y: y0, w: pw, h: 0.34, valign: "middle" }, { fontSize: 18, bold: true, color: S.accent5 });
    const y = y0 + lab;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: X0 + 0.2, y, w: pw, h: ph, fill: { color: TINT.code }, line: { color: TINT.line, width: 0.75 }, rectRadius: 0.04, objectName: name("Output panel") });
    s.addText(b.lines.join("\n"), { x: X0 + 0.45, y: y + 0.15, w: pw - 0.5, h: ph - 0.3, fontFace: MONO, fontSize: pt, color: S.text2, margin: 0, valign: "top", isTextBox: true, objectName: name("Output") });
    (b.mark || []).forEach((mk) => {
      const [m, want] = Array.isArray(mk) ? mk : [mk, -1];
      const row = want >= 0 ? want : b.lines.findIndex((l) => l.includes(m));
      if (row < 0 || !b.lines[row].includes(m)) return console.warn(`  mark not found: ${m}`);
      const col = b.lines[row].indexOf(m), cw = (pt * 0.55) / 72;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: X0 + 0.45 + col * cw - 0.06, y: y + 0.15 + row * lh - 0.03, w: m.length * cw + 0.12, h: lh + 0.04, fill: { type: "none" }, line: { color: TINT.mark, width: 2.5 }, rectRadius: 0.04, objectName: name("Highlight") });
    });
    return ph + lab;
  }

  const LAYOUT = {
    async cover(s, d) {
      s.addText(L(d.kicker, lang).toUpperCase(), { placeholder: "kicker" });
      s.addText(L(d.title, lang), { placeholder: "title" });
      s.addText(L(d.subtitle, lang), { placeholder: "subtitle" });
      if (d.members) text(s, L(d.members, lang), { x: X0 + 0.1, y: 4.25, w: 9.6, h: 0.45 }, { fontSize: 20, color: S.text1 });
      if (d.course) text(s, L(d.course, lang), { x: X0 + 0.1, y: 4.75, w: 9.6, h: 0.4 }, { fontSize: 16, color: S.accent5 });
      for (const [i, ic] of (d.icons || []).entries()) await iconCircle(s, ic.icon, ic.tone, 11.0, 1.3 + i * 1.6, 1.25);
    },
    async section(s, d) {
      s.addText(String(d.num), { placeholder: "number" });
      s.addText(L(d.kicker, lang).toUpperCase(), { placeholder: "kicker" });
      s.addText(L(d.title, lang), { placeholder: "title" });
      s.addText(L(d.tagline, lang), { placeholder: "tagline" });
    },
    // two or three big cards: icon + heading + 2–4 sentences
    async cards(s, d) {
      const items = d.cards, cols = items.length, gap = 0.4, w = (CW - gap * (cols - 1)) / cols;
      const top = 2.0, bottom = d.takeaway ? 5.85 : 6.75;
      const hs = d.headSize || 24, bs = d.size || 20; // three cards per slide use smaller type (headSize 20, size 18)
      const headLines = (c) => Math.max(1, Math.ceil((L(c.head, lang).length * hs * 0.52) / 72 / (w - 1.75)));
      const bodyLines = (c) => L(c.lines, lang).reduce((h, l) => h + Math.ceil((l.length * bs * 0.5) / 72 / (w - 1.0)), 0);
      const headH = Math.max(...items.map((c) => Math.max(0.85, 0.42 * headLines(c) + 0.05)));
      const need = Math.max(...items.map((c) => 0.6 + headH + 0.25 + bodyLines(c) * 0.38 + L(c.lines, lang).length * 0.13));
      const h = Math.min(bottom - top, Math.max(3.0, need));
      for (const [i, c] of items.entries()) {
        const x = X0 + i * (w + gap);
        card(s, x, top, w, h, FILL[c.tone || "plain"]);
        await iconCircle(s, c.icon, c.tone, x + 0.35, top + 0.35, 0.85);
        text(s, L(c.head, lang), { x: x + 1.4, y: top + 0.35, w: w - 1.7, h: headH, valign: "middle" }, { fontFace: HEADF, fontSize: hs, bold: true, color: TONE[c.tone] || S.accent1 });
        const y = top + 0.35 + headH + 0.25;
        const lines = L(c.lines, lang), r = [];
        lines.forEach((line, k) => {
          const lr = runs(line, { fontSize: bs, color: S.text1 });
          lr[0].options.bullet = true;            // bullet + spacing on the first run only (see post-processing)
          lr[0].options.paraSpaceAfter = 8;
          lr[lr.length - 1].options.breakLine = k < lines.length - 1;
          r.push(...lr);
        });
        s.addText(r, { x: x + 0.35, y, w: w - 0.7, h: top + h - y - 0.2, margin: 0, valign: "top", isTextBox: true, objectName: name("Card text") });
      }
    },
    async steps(s, d) {
      // `shot`: a real screenshot of a step's result under the cards ({file, px, w, caption, marks})
      const dy = d.sign ? SIGN_DY : 0, k = d.steps.length, gap = 0.4, w = (CW - gap * (k - 1)) / k, top = 2.0 + dy, h = (d.shot ? 3.45 : 4.0) - dy;
      for (const [i, st] of d.steps.entries()) {
        const x = X0 + i * (w + gap);
        card(s, x, top, w, h, THEME.colors.lt2);
        await iconCircle(s, st.icon, "teal", x + 0.35, top + 0.35, 0.85);
        text(s, `${i + 1}. ${L(st.head, lang)}`, { x: x + 1.4, y: top + 0.35, w: w - 1.7, h: 0.85, valign: "middle" }, { fontFace: HEADF, fontSize: 26, bold: true, color: S.text2 });
        if (st.cmd) {
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.35, y: top + 1.5, w: w - 0.7, h: 1.05, fill: { color: S.background1 }, line: { color: TINT.line, width: 0.75 }, rectRadius: 0.05, objectName: name("Command box") });
          s.addText(L(st.cmd, lang), { x: x + 0.5, y: top + 1.55, w: w - 1.0, h: 0.95, fontFace: MONO, fontSize: 14, color: S.text2, margin: 0, valign: "middle", isTextBox: true, objectName: name("Command") });
        }
        text(s, L(st.text, lang), { x: x + 0.35, y: top + (st.cmd ? 2.75 : 1.5), w: w - 0.7, h: d.shot ? 0.65 : 1.0 }, { fontSize: 20, color: S.text1 });
      }
      if (d.shot) {
        const im = d.shot, y = top + h + 0.3, iw = im.w, ih = (iw * im.px[1]) / im.px[0], x = W - X0 - iw;
        text(s, L(im.caption, lang), { x: X0, y, w: x - X0 - 0.3, h: ih, valign: "middle" }, { fontSize: 20, color: S.accent5 });
        s.addImage({ path: path.join(IMG, im.file), x, y, w: iw, h: ih, objectName: name("Screenshot"), altText: L(im.caption, lang) });
        (im.marks || []).forEach(([mx, my, mw, mh]) =>
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + (mx * iw) / im.px[0], y: y + (my * ih) / im.px[1], w: (mw * iw) / im.px[0], h: (mh * ih) / im.px[1], fill: { type: "none" }, line: { color: TINT.mark, width: 2.5 }, rectRadius: 0.04, objectName: name("Highlight") }));
      }
    },
    // real screenshots and saved output panels, stacked. Screenshot: {file, px:[w,h], w, marks:[[x,y,w,h] in image px],
    // caption, cap:"right"|"above"}. Panel: {lines, size, mark, label}. Screenshots shrink together if the stack is too tall.
    async images(s, d) {
      if (d.row) return LAYOUT.imageRow(s, d);
      let y = 1.95 + (d.sign ? SIGN_DY : 0);
      const bottom = d.takeaway ? 5.9 : 6.8, gap = 0.25, capH = 0.45;
      const pics = d.images.filter((im) => !im.lines);
      const fixed = d.images.reduce((a, im) => a + (im.lines ? panelH(im) : im.cap === "above" ? capH : 0), 0) + gap * (d.images.length - 1);
      const k = Math.min(1, (bottom - y - fixed) / pics.reduce((a, im) => a + (im.w * im.px[1]) / im.px[0], 0));
      for (const im of d.images) {
        if (im.lines) { y += panel(s, im, y) + gap; continue; }
        const w = im.w * k, h = ((im.w * im.px[1]) / im.px[0]) * k, x = X0;
        if (im.caption && im.cap === "above") {
          text(s, L(im.caption, lang), { x, y, w: CW, h: capH - 0.05, valign: "middle" }, { fontSize: 20, color: S.accent5 });
          y += capH;
        }
        s.addImage({ path: path.join(IMG, im.file), x, y, w, h, objectName: name("Screenshot"), altText: L(im.caption, lang) || im.file });
        const sx = w / im.px[0], sy = h / im.px[1];
        (im.marks || []).forEach(([mx, my, mw, mh]) =>
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + mx * sx, y: y + my * sy, w: mw * sx, h: mh * sy, fill: { type: "none" }, line: { color: TINT.mark, width: 2.5 }, rectRadius: 0.04, objectName: name("Highlight") }));
        if (im.caption && im.cap !== "above") text(s, L(im.caption, lang), { x: x + w + 0.35, y: y + Math.max(0, h / 2 - 0.45), w: W - X0 - (x + w + 0.35), h: 0.9, valign: "middle" }, { fontSize: 20, color: S.accent5 });
        y += h + gap;
      }
    },
    // screenshots side by side at one common height, each with its caption above
    async imageRow(s, d) {
      const top = 1.95, capH = 0.45, gap = 0.4, bottom = d.takeaway ? 5.9 : 6.8;
      const ratios = d.images.map((im) => im.px[0] / im.px[1]);
      const H = Math.min(bottom - top - capH, (CW - gap * (d.images.length - 1)) / ratios.reduce((a, r) => a + r, 0));
      let x = X0;
      d.images.forEach((im, i) => {
        const w = ratios[i] * H;
        text(s, L(im.caption, lang), { x, y: top, w, h: capH - 0.05, valign: "middle" }, { fontSize: 20, color: S.accent5 });
        s.addImage({ path: path.join(IMG, im.file), x, y: top + capH, w, h: H, objectName: name("Screenshot"), altText: L(im.caption, lang) });
        s.addShape(pres.shapes.RECTANGLE, { x, y: top + capH, w, h: H, fill: { type: "none" }, line: { color: TINT.line, width: 0.75 }, objectName: name("Screenshot frame") });
        x += w + gap;
      });
    },
    // saved tool output (no screenshot exists): monospace panels with red frames on key values
    async terminal(s, d) {
      let y = 2.0 + (d.sign ? SIGN_DY : 0);
      for (const b of d.blocks) y += panel(s, b, y) + 0.25;
      if (d.takeaway && y - 0.25 > 6.0) console.warn(`  [${lang}] output panels reach ${(y - 0.25).toFixed(2)} in and overlap the takeaway: ${L(d.title, lang)}`);
      if (d.stats) await LAYOUT.stats(s, d, y + 0.1);
    },
    // grid of cards: icon (or number) in a circle + heading + 1–3 short lines
    async grid(s, d) {
      const items = d.items, cols = d.cols || Math.min(items.length, 3), rows = Math.ceil(items.length / cols);
      const gap = 0.3, top = 1.95, bottom = d.takeaway || d.big ? 5.8 : 6.8;
      const w = (CW - gap * (cols - 1)) / cols, h = (bottom - top - gap * (rows - 1)) / rows, dd = d.iconSize || 0.8;
      for (const [i, it] of items.entries()) {
        const x = X0 + (i % cols) * (w + gap), y = top + Math.floor(i / cols) * (h + gap);
        card(s, x, y, w, h, FILL[it.tone || "plain"]);
        if (it.icon) await iconCircle(s, it.icon, it.tone, x + 0.3, y + 0.3, dd);
        else numCircle(s, it.num ?? i + 1, it.tone, x + 0.3, y + 0.3, dd);
        // two rows of 2–3 cards: text sits beside the icon (under the heading) to save height; otherwise under the icon
        const side = rows >= 2 && cols <= 3, tx = x + 0.55 + dd, tw = w - dd - 0.8;
        // one row: the heading goes under the icon at full card width (it may take two lines)
        const hs = d.headSize || 22, head = L(it.head, lang);
        const headH = Math.ceil((head.length * hs * 0.52) / 72 / (w - 0.6)) * (hs * 1.2) / 72 + 0.05;
        text(s, head, side ? { x: tx, y: y + 0.28, w: tw, h: 0.5 } : { x: x + 0.3, y: y + 0.3 + dd + 0.2, w: w - 0.6, h: headH }, { fontFace: HEADF, fontSize: hs, bold: true, color: TONE[it.tone] || S.accent1 });
        const ty = side ? y + 0.85 : y + 0.3 + dd + 0.2 + headH + 0.15;
        s.addText(paras(L(it.lines, lang), { fontSize: d.size || 18, color: S.text1 }), { x: side ? tx : x + 0.3, y: ty, w: side ? tw : w - 0.6, h: y + h - ty - 0.15, margin: 0, valign: "top", isTextBox: true, objectName: name("Card text") });
      }
      if (d.big) s.addText(L(d.big, lang), { x: X0, y: 5.95, w: CW, h: 0.85, fontFace: HEADF, fontSize: 40, bold: true, color: S.accent1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: name("Closing line") });
    },
    // left-to-right process: icon circles joined by arrows, heading and one line under each
    async flow(s, d) {
      const k = d.items.length, gap = 0.3, w = (CW - gap * (k - 1)) / k, top = 2.2, dd = 1.1;
      for (const [i, it] of d.items.entries()) {
        const x = X0 + i * (w + gap), cx = x + w / 2;
        await iconCircle(s, it.icon, it.tone || "teal", cx - dd / 2, top, dd);
        if (i < k - 1) s.addShape(pres.shapes.LINE, { x: cx + dd / 2 + 0.15, y: top + dd / 2, w: w + gap - dd - 0.3, h: 0, line: { color: TINT.line, width: 2.5, endArrowType: "triangle" }, objectName: name("Arrow") });
        text(s, L(it.head, lang), { x, y: top + dd + 0.25, w, h: 0.5, align: "center" }, { fontFace: HEADF, fontSize: 22, bold: true, color: TONE[it.tone] || S.accent1 });
        text(s, L(it.text, lang), { x: x + 0.05, y: top + dd + 0.8, w: w - 0.1, h: 1.4, align: "center" }, { fontSize: 18, color: S.text1 });
      }
    },
    // a list of labelled pills in two columns (column-major); `on` items are highlighted
    async pills(s, d) {
      const n = d.items.length, rows = Math.ceil(n / 2), gap = 0.22, top = 1.95, bottom = d.takeaway ? 5.85 : 6.8;
      const w = (CW - 0.4) / 2, h = (bottom - top - gap * (rows - 1)) / rows;
      d.items.forEach((it, i) => {
        const x = X0 + Math.floor(i / rows) * (w + 0.4), y = top + (i % rows) * (h + gap);
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: it.on ? TINT.mint : THEME.colors.lt2 }, line: { color: it.on ? THEME.colors.accent1 : THEME.colors.lt2, width: 1.5 }, rectRadius: 0.08, objectName: name("Pill") });
        text(s, it.code, { x: x + 0.25, y, w: 0.85, h, valign: "middle" }, { fontFace: HEADF, fontSize: 22, bold: true, color: it.on ? S.accent1 : S.accent6 });
        text(s, L(it.text, lang), { x: x + 1.15, y, w: w - (it.on ? 2.75 : 1.35), h, valign: "middle" }, { fontSize: 18, color: it.on ? S.text1 : S.accent6, bold: !!it.on });
        if (it.on) text(s, L(d.tag, lang), { x: x + w - 1.6, y, w: 1.4, h, valign: "middle", align: "right" }, { fontSize: 16, bold: true, color: S.accent1 });
      });
    },
    // native table; cells made only of ✓ ✗ → are drawn as colored symbols
    async table(s, d) {
      const C = THEME.colors, size = d.size || 18, colW = d.colW.map((f) => f * CW);
      const sym = (v) => /^[✓✗→ ]+$/.test(v);
      const cell = (v, r, c) => {
        const head = r < 0, fill = { color: head ? C.dk2 : r % 2 ? "FFFFFF" : C.lt2 };
        const o = { fill, valign: "middle", margin: [0.06, 0.12, 0.06, 0.12], border: { type: "solid", pt: 0.75, color: TINT.line }, align: c > 0 && (head || sym(v)) ? "center" : "left" };
        if (head) return { text: v, options: { ...o, bold: true, color: "FFFFFF", fontSize: size } };
        if (sym(v)) return { text: v.split(" ").filter(Boolean).map((t, i, a) => ({ text: t + (i < a.length - 1 ? " " : ""), options: { bold: true, fontSize: size + 4, color: t === "✓" ? C.accent1 : t === "✗" ? C.accent4 : C.accent6 } })), options: o };
        return { text: runs(v, { fontSize: size, color: C.dk1, bold: c === 0 && !d.plainFirst }), options: o };
      };
      const rows = [L(d.head, lang).map((v, c) => cell(v, -1, c)), ...L(d.rows, lang).map((row, r) => row.map((v, c) => cell(v, r, c)))];
      s.addTable(rows, { x: X0, y: 2.0, w: CW, colW, rowH: d.rowH || 0.55, objectName: name("Table") });
    },
    // QR placeholder on the left, numbered or icon items on the right (activity, video)
    async qr(s, d) {
      const top = 2.0, q = 3.7;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: X0, y: top, w: q, h: q, fill: { color: TINT.code }, line: { color: TINT.line, width: 2, dashType: "dash" }, rectRadius: 0.06, objectName: name("QR placeholder") });
      text(s, L(d.qr, lang), { x: X0 + 0.2, y: top, w: q - 0.4, h: q, valign: "middle", align: "center" }, { fontSize: 18, color: S.accent6 });
      const x = X0 + q + 0.6, w = CW - q - 0.6, k = d.items.length, ih = Math.min(1.25, (6.8 - top) / k), dd = 0.65;
      for (const [i, it] of d.items.entries()) {
        const y = top + i * ih;
        if (it.icon) await iconCircle(s, it.icon, it.tone || "teal", x, y, dd);
        else numCircle(s, i + 1, it.tone || "teal", x, y, dd);
        text(s, L(it.head, lang), { x: x + dd + 0.3, y: y - 0.02, w: w - dd - 0.3, h: 0.42 }, { fontFace: HEADF, fontSize: 22, bold: true, color: S.text2 });
        if (it.text) text(s, L(it.text, lang), { x: x + dd + 0.3, y: y + 0.42, w: w - dd - 0.3, h: ih - 0.5 }, { fontSize: 18, color: S.text1 });
      }
    },
    // big numbers (stat callouts) in a row
    async stats(s, d, y) {
      // aligned with the text inside the output panel above (panel at X0 + 0.2, its text at X0 + 0.45)
      const x0 = X0 + 0.45, k = d.stats.length, gap = 0.4, w = (CW - 0.9 - gap * (k - 1)) / k;
      d.stats.forEach((st, i) => {
        const x = x0 + i * (w + gap);
        s.addText(st.value, { x, y, w, h: 1.0, fontFace: HEADF, fontSize: 60, bold: true, color: TONE[st.tone] || S.accent1, margin: 0, valign: "bottom", isTextBox: true, objectName: name("Stat value") });
        text(s, L(st.label, lang), { x, y: y + 1.05, w, h: 0.85 }, { fontSize: 18, color: S.accent5 });
      });
    },
  };

  let section = null;
  for (const d of slides) {
    if (d.section && L(d.section, lang) !== section) {
      section = L(d.section, lang);
      pres.addSection({ title: section });
    }
    const masterName = d.layout === "cover" ? "Cover" : d.layout === "section" ? "Section" : "Content";
    const s = pres.addSlide({ masterName, sectionTitle: section || undefined });
    if (masterName === "Content") {
      s.addText(L(d.kicker, lang).toUpperCase(), { placeholder: "kicker" });
      const t = L(d.title, lang);
      if (t.length > TITLE_MAX) console.warn(`  [${lang}] title longer than ${TITLE_MAX} characters, may wrap: ${t}`);
      s.addText(t, { placeholder: "title" });
    }
    // `sign`: one line under the title that names what to look for (vulnerability slides); content moves down
    if (d.sign) text(s, L(d.sign, lang), { x: X0, y: 1.72, w: CW, h: 0.36, valign: "middle" }, { fontSize: 18, bold: true, color: S.accent3 });
    await LAYOUT[d.layout](s, d);
    if (d.takeaway) text(s, L(d.takeaway, lang), { x: X0, y: 6.05, w: CW, h: 0.7, valign: "middle" }, { fontSize: 20, italic: true, color: S.accent5 });
    if (d.notes) s.addNotes(L(d.notes, lang));
  }

  const suffix = lang === "vi" ? "_vi" : "";
  const file = path.join(outDir, `Seminar_Slides_final${suffix}.pptx`);
  // pptxgenjs writes one <a:pPr> per run; a run without a bullet adds <a:buNone/> in the middle of the paragraph,
  // which PowerPoint applies over the bullet of the first run. OOXML allows one pPr, first in <a:p>: keep only that.
  const zip = await JSZip.loadAsync(await pres.write({ outputType: "nodebuffer" }));
  for (const f of Object.keys(zip.files).filter((x) => /^ppt\/slides\/slide\d+\.xml$/.test(x))) {
    const xml = await zip.file(f).async("string");
    zip.file(f, xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (p, inner) => {
      let seen = false;
      return "<a:p>" + inner.replace(/<a:pPr(?=[\s>\/])[^>]*?(?:\/>|>[\s\S]*?<\/a:pPr>)/g, (pp) => (seen ? "" : ((seen = true), pp))) + "</a:p>";
    }));
  }
  // copy files only: folder entries in the ZIP make cloud services fail to open the deck (validate.py note)
  const clean = new JSZip();
  for (const [f, entry] of Object.entries(zip.files)) if (!entry.dir) clean.file(f, await entry.async("nodebuffer"));
  fs.writeFileSync(file, await clean.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  // theme colors and name (pptx skill): pptxgenjs cannot write them itself
  const skill = process.env.PPTX_SKILL_DIR;
  if (skill) await require(path.join(skill, "scripts", "apply_theme.js")).applyTheme(file, THEME);
  else console.warn("  PPTX_SKILL_DIR not set: theme colors not applied (scheme colors fall back to Office defaults)");
  fs.writeFileSync(path.join(outDir, `Seminar_Slides_final${suffix}.md`), toMarkdown(lang), "utf8");
  console.log(`${lang}: ${slides.length} slides -> ${file}`);
}

// ---------------------------------------------------------------- Markdown copy (submission item "slides as Markdown")
// cmd lines are wrapped to fit the PPTX box, sometimes inside a path or URL ("ghcr.io/zaproxy/" + "zaproxy:stable").
// A break next to "/" joins without a space, so a command copied from the .md still runs.
const joinCmd = (cmd) => cmd.replace(/(.)\n\s*(.)/g, (m, a, b) => (a === "/" || b === "/" ? a + b : a + " " + b));

function toMarkdown(lang) {
  const out = ["---", "marp: true", "theme: default", "paginate: true", "backgroundColor: \"#ffffff\"", "color: \"#1E333F\"", "---", "",
    lang === "vi" ? "<!-- Sinh bằng archive/slides/deck/build.js từ archive/slides/deck/content.js. Không sửa ở đây. -->" : "<!-- Generated by archive/slides/deck/build.js from archive/slides/deck/content.js. Do not edit here. -->"];
  slides.forEach((d, i) => {
    const b = [];
    if (i) b.push("---");
    if (d.kicker) b.push(`**${L(d.kicker, lang).toUpperCase()}**`, "");
    const title = d.layout === "section" ? `${d.num}. ${L(d.title, lang)}` : L(d.title, lang);
    if (title) b.push(`${d.layout === "cover" ? "#" : "##"} ${title}`, "");
    if (d.subtitle) b.push(`### ${L(d.subtitle, lang)}`, "");
    if (d.sign) b.push(`**${L(d.sign, lang)}**`, "");
    if (d.tagline) b.push(`*${L(d.tagline, lang)}*`, "");
    (d.cards || []).forEach((c) => b.push(`**${L(c.head, lang)}**`, ...L(c.lines, lang).map((l) => `- ${l}`), ""));
    (d.steps || []).forEach((st, k) => b.push(`${k + 1}. **${L(st.head, lang)}**${st.cmd ? `: \`${joinCmd(L(st.cmd, lang))}\`` : ""}. ${L(st.text, lang)}`));
    if (d.shot) b.push("", `![${L(d.shot.caption, lang)}](../../slides/deck/img/${d.shot.file})`, "");
    if (d.members) b.push(L(d.members, lang), "");
    if (d.course) b.push(L(d.course, lang), "");
    const block = (bl) => b.push(...(bl.label ? [`**${L(bl.label, lang)}**`, ""] : []), "```text", ...bl.lines, "```", "");
    (d.images || []).forEach((im) => (im.lines ? block(im) : b.push(`![${L(im.caption, lang) || im.file}](../../slides/deck/img/${im.file})`, "")));
    (d.blocks || []).forEach(block);
    (d.items || []).forEach((it, k) => {
      if (d.layout === "pills") return b.push(`- ${it.on ? "**" : ""}${it.code} ${L(it.text, lang)}${it.on ? `** (${L(d.tag, lang)})` : ""}`);
      const body = it.lines ? L(it.lines, lang).join(". ") : it.text ? L(it.text, lang) : "";
      b.push(`${k + 1}. **${L(it.head, lang)}**${body ? `: ${body}` : ""}`);
    });
    if (d.qr) b.push("", `*${L(d.qr, lang)}*`);
    if (d.head) {
      const head = L(d.head, lang);
      b.push(`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...L(d.rows, lang).map((r) => `| ${r.join(" | ")} |`));
    }
    if (d.big) b.push("", `**${L(d.big, lang)}**`);
    (d.stats || []).forEach((st) => b.push(`- **${st.value}** ${L(st.label, lang)}`));
    if (d.takeaway) b.push("", `*${L(d.takeaway, lang)}*`);
    if (d.notes) b.push("", `<!-- ${L(d.notes, lang)} -->`);
    out.push(b.join("\n"), "");
  });
  return out.join("\n");
}

(async () => {
  const outDir = path.resolve(process.argv[2] || path.join(__dirname, ".."));
  await build("en", outDir);
  await build("vi", outDir);
})();
