// Local preview: serves index.html and runs leaderboard.gs against an in-memory sheet, so the
// leaderboard works before (or without) deploying Apps Script. Data is lost when the server stops.
// Run from the repo root:  node archive/activity-web/dev_server.js [port]
const fs = require("fs"), http = require("http"), path = require("path"), vm = require("vm");
const dir = __dirname;
const port = Number(process.argv[2]) || 8765;

const sheets = {};
function makeSheet() {
  const rows = [];
  // Sheets drops a leading apostrophe and keeps the rest as text.
  const norm = (v) => (typeof v === "string" && v.startsWith("'") ? v.slice(1) : v);
  return {
    appendRow: (r) => rows.push(r.map(norm)),
    getLastRow: () => rows.length,
    getRange: (r, c, nr, nc) => ({ getValues: () => rows.slice(r - 1, r - 1 + nr).map((x) => x.slice(c - 1, c - 1 + nc)) }),
    deleteRows: (start, n) => rows.splice(start - 1, n),
  };
}
const gs = {
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = makeSheet()) }) },
  ContentService: { createTextOutput: (s) => ({ s, setMimeType() { return this; } }), MimeType: { JSON: "json" } },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
};
vm.createContext(gs);
vm.runInContext(fs.readFileSync(path.join(dir, "leaderboard.gs"), "utf8"), gs);

http.createServer((req, res) => {
  const u = new URL(req.url, "http://localhost");
  if (u.pathname === "/exec") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    if (req.method === "GET") return res.end(gs.doGet({ parameter: Object.fromEntries(u.searchParams) }).s);
    let body = "";
    req.on("data", (d) => (body += d));
    req.on("end", () => res.end(gs.doPost({ postData: { contents: body } }).s));
    return;
  }
  if (u.pathname === "/clear") {
    gs.clearSubmissions();
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.end("Đã xóa bảng xếp hạng.");
  }
  if (u.pathname === "/" || u.pathname === "/index.html") {
    const page = fs.readFileSync(path.join(dir, "index.html"), "utf8").replace(/var API = "[^"]*";/, 'var API = "/exec";');
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.end(page);
  }
  res.statusCode = 404;
  res.end();
}).listen(port, () => {
  console.log("Trang:          http://localhost:" + port + "/");
  console.log("Bảng xếp hạng:  http://localhost:" + port + "/?board");
  console.log("Xóa bảng:       http://localhost:" + port + "/clear");
});
