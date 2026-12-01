// Xuất một deck HTML trong slides/ ra PDF và PPTX (chữ sửa được, kèm speaker notes).
// Cách chạy (từ thư mục gốc repo):
//   npm install --no-save --no-package-lock puppeteer-core@24.10.0 pptxgenjs@3.12.0
//   node slides/tools/export_deck.js slides/Seminar_Slides_vi.html [--png <thư mục>] [--out <đường dẫn không đuôi>] [--no-notes]
// Repo không có package.json: npm sẽ gỡ mọi gói không có tên trong lệnh, nên lệnh cài phải
// liệt kê lại các gói khác đang cần (vd react, react-dom, react-icons, sharp cho archive/).
// Cần Chrome cài sẵn; đổi đường dẫn bằng biến CHROME nếu không nằm ở chỗ mặc định.
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer-core");
const PptxGenJS = require("pptxgenjs");

const args = process.argv.slice(2);
const input = path.resolve(args[0] || "slides/Seminar_Slides_vi.html");
const pngDir = args.includes("--png") ? path.resolve(args[args.indexOf("--png") + 1]) : null;
const base = args.includes("--out") ? path.resolve(args[args.indexOf("--out") + 1]) : input.replace(/\.html$/i, "");
const noNotes = args.includes("--no-notes");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PX = 1 / 96; // inch

// Chạy trong trang: đo mọi khối chữ, khung, ảnh của từng slide theo layout in (1280 x 720).
function extract() {
  const rgb = (c) => {
    const m = c && c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    if (m[4] !== undefined && +m[4] < 0.05) return null;
    return [m[1], m[2], m[3]].map((v) => (+v).toString(16).padStart(2, "0")).join("").toUpperCase();
  };
  const out = [];
  for (const sec of document.querySelectorAll("section.slide")) {
    const S = sec.getBoundingClientRect();
    const rel = (r) => ({ x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height });
    const shapes = [], texts = [], images = [];
    // Nhãn (.tag) và số (.nb) nằm giữa dòng chữ: Đưa chữ của chúng vào dòng, không vẽ ô riêng.
    // Vẽ ô riêng thì PowerPoint ngắt dòng khác trình duyệt, ô bị lệch hoặc đè lên chữ.
    const absorbed = new Set();
    const visible = (el) => {
      for (let e = el; e && e !== sec; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
      }
      return true;
    };
    for (const el of sec.querySelectorAll("*")) {
      if (el.closest("aside")) continue;
      if (absorbed.has(el)) continue;
      if (!visible(el)) continue;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (r.width < 0.5 || r.height < 0.5) continue;
      const b = rel(r);
      if (el.tagName === "IMG") { images.push({ ...b, src: el.getAttribute("src") }); continue; }
      const bg = rgb(cs.backgroundColor);
      const round = parseFloat(cs.borderTopLeftRadius) >= Math.min(r.width, r.height) / 2 - 1;
      const isInline = cs.display === "inline";
      if (bg && !isInline) shapes.push({ ...b, fill: bg, ellipse: round });
      const sides = [["Top", b.x, b.y, b.w, 0], ["Bottom", b.x, b.y + b.h, b.w, 0], ["Left", b.x, b.y, 0, b.h], ["Right", b.x + b.w, b.y, 0, b.h]];
      const bw = sides.map(([s]) => parseFloat(cs["border" + s + "Width"]) || 0);
      const bc = sides.map(([s]) => cs["border" + s + "Style"] !== "none" ? rgb(cs["border" + s + "Color"]) : null);
      if (round && bw[0] > 0 && bc[0]) { shapes.push({ ...b, line: bc[0], lineW: bw[0], ellipse: true }); }
      else sides.forEach(([s, x, y, w, h], k) => {
        if (!bw[k] || !bc[k] || isInline) return;
        const t = bw[k];
        if (w) shapes.push({ x, y: s === "Top" ? y : y - t, w, h: t, fill: bc[k] });
        else shapes.push({ x: s === "Left" ? x : x - t, y, w: t, h, fill: bc[k] });
      });
      if (el.classList.contains("arrow")) shapes.push({ x: b.x + b.w - 9, y: b.y - 6, w: 10, h: 13, fill: bg || "1F2D4D", tri: true });
      // Khối chữ: phần tử dạng khối có nội dung chữ nằm ngay trong nó (không tính khối con).
      if (/^inline/.test(cs.display) && cs.display !== "inline-block") continue;
      const runs = [], tnodes = [];
      let runLh = 0;
      const pre = /pre/.test(cs.whiteSpace);
      const walk = (node, st) => {
        for (const n of node.childNodes) {
          if (n.nodeType === 3) {
            let t = n.textContent;
            if (!pre) t = t.replace(/\s+/g, " ");
            if (st.upper) t = t.toUpperCase();
            if (t) runs.push({ t, ...st });
            if (n.textContent.trim()) {
              tnodes.push(n);
              const pc = getComputedStyle(n.parentElement);
              runLh = Math.max(runLh, pc.lineHeight === "normal" ? parseFloat(pc.fontSize) * 1.2 : parseFloat(pc.lineHeight));
            }
          } else if (n.nodeType === 1) {
            const c = getComputedStyle(n);
            if (c.display === "none") continue;
            if (n.tagName === "BR") { runs.push({ br: true }); continue; }
            if (!pre && c.display === "inline-block" && (n.classList.contains("tag") || n.classList.contains("nb")) && n.textContent.trim() && el.textContent.trim() !== n.textContent.trim()) {
              absorbed.add(n); n.querySelectorAll("*").forEach((d) => absorbed.add(d));
              runs.push({ t: " " + n.textContent.trim() + " ", size: parseFloat(c.fontSize), bold: +c.fontWeight >= 600, italic: false,
                color: rgb(c.color), mono: false, upper: false, href: null, hl: rgb(c.backgroundColor) || "E3E8F0" });
              runs.push({ t: " ", ...st });
              tnodes.push(n.firstChild);
              continue;
            }
            if (c.display !== "inline" || n.tagName === "IMG") continue;
            walk(n, {
              size: parseFloat(c.fontSize), bold: +c.fontWeight >= 600, italic: c.fontStyle === "italic",
              color: rgb(c.color), mono: /Mono|monospace/.test(c.fontFamily), upper: c.textTransform === "uppercase",
              href: n.tagName === "A" ? n.href : st.href, hl: rgb(c.backgroundColor) && n.parentElement.tagName === "PRE" ? rgb(c.backgroundColor) : st.hl,
            });
          }
        }
      };
      walk(el, { size: parseFloat(cs.fontSize), bold: +cs.fontWeight >= 600, italic: cs.fontStyle === "italic", color: rgb(cs.color),
        mono: /Mono|monospace/.test(cs.fontFamily), upper: cs.textTransform === "uppercase", href: null, hl: null });
      if (!runs.some((x) => x.t && x.t.trim())) continue;
      if (!pre) {
        while (runs.length && runs[0].t !== undefined && !runs[0].t.trim()) runs.shift();
        if (runs[0] && runs[0].t) runs[0].t = runs[0].t.replace(/^\s+/, "");
        while (runs.length && runs[runs.length - 1].t !== undefined && !runs[runs.length - 1].t.trim()) runs.pop();
        const L = runs[runs.length - 1]; if (L && L.t) L.t = L.t.replace(/\s+$/, "");
      } else {
        const L = runs[runs.length - 1]; if (L && L.t) L.t = L.t.replace(/\n+$/, "");
      }
      const pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), pr = parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth);
      const pt = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth), pb = parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth);
      const flexC = /flex/.test(cs.display) && cs.alignItems === "center";
      const lh = runLh || (cs.lineHeight === "normal" ? parseFloat(cs.fontSize) * 1.2 : parseFloat(cs.lineHeight));
      let align = cs.textAlign === "center" || (/flex/.test(cs.display) && cs.justifyContent === "center") ? "center" : cs.textAlign === "right" ? "right" : "left";
      // Khối vừa có khối con (vd tiêu đề in đậm display:block) vừa có chữ inline: chữ inline nằm dưới khối con,
      // không nằm ở đầu khung, nên lấy vị trí thật của các đoạn chữ.
      let ty = b.y + pt, th = b.h - pt - pb;
      if ([...el.children].some((c) => !/^inline/.test(getComputedStyle(c).display) && c.textContent.trim())) {
        const rs = tnodes.map((n) => { const r = document.createRange(); r.selectNodeContents(n); return r.getBoundingClientRect(); }).filter((r) => r.height);
        if (rs.length) {
          const top = Math.min(...rs.map((r) => r.top)), bot = Math.max(...rs.map((r) => r.bottom));
          const half = Math.max(0, (lh - parseFloat(cs.fontSize) * 1.15) / 2);
          ty = top - S.top - half; th = bot - top + 2 * half;
        }
      }
      texts.push({ x: b.x + pl, y: ty, w: b.w - pl - pr, h: th, runs, align, valign: flexC ? "middle" : "top", lh,
        bullet: cs.display === "list-item", pre, nowrap: cs.whiteSpace === "pre" });
    }
    const notes = sec.querySelector("aside.notes");
    const ps = notes ? [...notes.querySelectorAll("p")] : [];
    const clean = (e) => e.textContent.replace(/\s+/g, " ").trim();
    out.push({ shapes, texts, images, notes: !notes ? "" : ps.length ? ps.map(clean).join("\n") : clean(notes) });
  }
  return out;
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--allow-file-access-from-files"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.goto("file:///" + input.replace(/\\/g, "/"), { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  // Đi qua mọi slide để script của deck co chữ trong khối lệnh dài (hàm shrink) như khi chiếu.
  const n = await page.evaluate(() => document.querySelectorAll("section.slide").length);
  await page.keyboard.press("Home");
  for (let k = 1; k < n; k++) await page.keyboard.press("ArrowRight");

  await page.emulateMediaType("print");
  const over = await page.evaluate(() => [...document.querySelectorAll("section.slide")].map((s, k) => {
    const S = s.getBoundingClientRect(), bad = [];
    const c = s.querySelector(".content");
    for (const e of s.querySelectorAll(".content *, h2")) {
      const r = e.getBoundingClientRect();
      if (r.width && (r.right > S.right - 40 || r.bottom > (c ? c.getBoundingClientRect().bottom + 2 : S.bottom))) bad.push(e.tagName + "." + e.className);
      if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === "hidden") bad.push("cut:" + e.tagName);
    }
    return bad.length ? k + 1 + ": " + [...new Set(bad)].slice(0, 4).join(", ") : null;
  }).filter(Boolean));
  console.log(over.length ? "Có thể tràn:\n  " + over.join("\n  ") : "Không slide nào tràn khung.");

  if (pngDir) {
    fs.mkdirSync(pngDir, { recursive: true });
    const secs = await page.$$("section.slide");
    for (let k = 0; k < secs.length; k++) await secs[k].screenshot({ path: path.join(pngDir, String(k + 1).padStart(3, "0") + ".png") });
  }

  await page.pdf({ path: base + ".pdf", preferCSSPageSize: true, printBackground: true });
  console.log("PDF:", base + ".pdf");

  // Tỉ lệ bề rộng chữ Arial so với font của deck, để PowerPoint ngắt dòng gần giống trình duyệt.
  const [ratio, ratioMono] = await page.evaluate(() => {
    const s = "Kiểm thử bảo mật thử những việc app không được cho làm, mỗi lỗi một ví dụ trên EShop";
    const c = "docker run --rm -v \"$PWD:/src\" semgrep scan --config p/owasp-top-ten server.js:144";
    const m = (f, t) => { const x = document.createElement("canvas").getContext("2d"); x.font = "26px " + f; return x.measureText(t).width; };
    return [m("Arial", s) / m('"LM Sans"', s), m('"Courier New"', c) / m('"LM Mono"', c)];
  });
  const data = await page.evaluate(extract);
  const title = await page.title();
  await browser.close();

  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: "DECK", width: 1280 * PX, height: 720 * PX });
  pptx.layout = "DECK";
  pptx.title = title;
  pptx.author = "Group05";
  const dir = path.dirname(input);
  const k = 1 / Math.max(1, ratio), km = 1 / Math.max(1, ratioMono);
  for (const s of data) {
    const sl = pptx.addSlide();
    sl.background = { color: "FFFFFF" };
    for (const z of s.shapes) {
      const pos = { x: z.x * PX, y: z.y * PX, w: Math.max(z.w, 0.5) * PX, h: Math.max(z.h, 0.5) * PX };
      if (z.tri) sl.addShape(pptx.ShapeType.triangle, { ...pos, rotate: 90, fill: { color: z.fill }, line: { color: z.fill, width: 0 } });
      else if (z.line) sl.addShape(pptx.ShapeType.ellipse, { ...pos, fill: { type: "none" }, line: { color: z.line, width: z.lineW * 0.75 } });
      else sl.addShape(z.ellipse ? pptx.ShapeType.ellipse : pptx.ShapeType.rect, { ...pos, fill: { color: z.fill }, line: { type: "none" } });
    }
    for (const im of s.images) sl.addImage({ path: path.resolve(dir, im.src), x: im.x * PX, y: im.y * PX, w: im.w * PX, h: im.h * PX });
    for (const t of s.texts) {
      const runs = [];
      for (const r of t.runs) {
        if (r.br) { if (runs.length) runs[runs.length - 1].options.breakLine = true; continue; }
        const parts = t.pre ? r.t.split("\n") : [r.t];
        parts.forEach((p, i) => {
          const o = { fontSize: +(r.size * 0.75 * (r.mono ? km : k)).toFixed(1), bold: r.bold, italic: r.italic, color: r.color || "161A22",
            fontFace: r.mono ? "Courier New" : "Arial" };
          if (r.href && /^https?:/.test(r.href)) o.hyperlink = { url: r.href };
          if (r.hl) o.highlight = r.hl;
          if (i < parts.length - 1) o.breakLine = true;
          runs.push({ text: p, options: o });
        });
      }
      if (!runs.length) continue;
      const first = t.runs.find((r) => r.size) || { size: 20 };
      // Arial và Courier New vẫn rộng hơn font của deck một chút: nới khung chữ để PowerPoint không ngắt dòng sớm.
      const extra = t.w * 0.03 + 8;
      const x0 = t.bullet ? t.x - 24 : t.align === "center" ? t.x - extra / 2 : t.align === "right" ? t.x - extra : t.x;
      const w0 = Math.min(t.w + extra + (t.bullet ? 24 : 0), 1272 - x0);
      sl.addText(runs, {
        x: x0 * PX, y: t.y * PX, w: w0 * PX, h: Math.max(t.h, first.size * 1.1) * PX,
        margin: 0, align: t.align, valign: t.valign, wrap: !t.nowrap, autoFit: false,
        lineSpacing: +(t.lh * 0.75).toFixed(1), paraSpaceBefore: 0, paraSpaceAfter: 0,
        bullet: t.bullet ? { indent: 18 } : false,
      });
    }
    if (s.notes && !noNotes) sl.addNotes(s.notes);
  }
  await pptx.writeFile({ fileName: base + ".pptx" });
  console.log("PPTX:", base + ".pptx", "(" + data.length + " slide, tỉ lệ chữ " + ratio.toFixed(3) + ", chữ code " + ratioMono.toFixed(3) + ")");
})().catch((e) => { console.error(e); process.exit(1); });
