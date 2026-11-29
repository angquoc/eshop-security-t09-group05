// Test fixtures for the SQLi, error-leak, ignored-err and loop-insert rules in
// semgrep_eshop_rules.yaml.
// Run (one target file per call; see scripts/tests/README.md):
//   semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js
//   semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_xss.test.jsx
// `ruleid:` = line MUST be flagged by that rule; `ok:` = line must NOT be flagged.
// This mirrors the real EShop sinks so `semgrep --test` proves the rules behave.

const db = { all() {}, run() {}, get() {}, serialize(f) { f(); }, prepare() { return { run() {} }; } };
const req = { query: {}, body: {}, params: {} };
const res = { json() {}, status() { return res; } };

// --- eshop-sqli-template-string (CWE-89) ---

// ruleid: eshop-sqli-template-string
const bad = `SELECT * FROM products WHERE name LIKE '%${req.query.search}%'`;

// ok: eshop-sqli-template-string
const safe = `SELECT * FROM products WHERE name LIKE '%' || ? || '%'`;

function handler(res, err) {
  // --- eshop-sql-error-leak (CWE-209) ---

  // ruleid: eshop-sql-error-leak
  res.status(500).send(`<h1>Database Error</h1><p>${err.message}</p>`);

  // ruleid: eshop-sql-error-leak
  res.status(500).json({ error: err.message });

  // ok: eshop-sql-error-leak
  res.status(500).json({ error: "Internal error" });
}

// --- eshop-ignored-callback-err (CWE-754) ---

// ruleid: eshop-ignored-callback-err
db.get("SELECT * FROM users WHERE id = ?", [1], (err, user) => {
  res.json(user);
});

// ruleid: eshop-ignored-callback-err
db.run("DELETE FROM users WHERE id = ?", [1], function (err) {
  res.json({ message: "User deleted" });
});

// The outer callback ignores its err; the inner one checks its own err.
// ruleid: eshop-ignored-callback-err
db.get("SELECT * FROM orders WHERE id = ?", [1], (err, order) => {
  db.run("UPDATE orders SET status = ?", ["canceled"], function (err) {
    if (err) return res.status(500).json({ error: "Internal error" });
    res.json(order);
  });
});

// ok: eshop-ignored-callback-err
db.get("SELECT * FROM users WHERE id = ?", [1], (err, user) => {
  if (err) return res.status(500).json({ error: "Internal error" });
  res.json(user);
});

// --- eshop-loop-insert-without-transaction (CWE-460) ---

const stmt = db.prepare("INSERT INTO products (name) VALUES (?)");
const rows = [{ name: "a" }, { name: "b" }];

// ruleid: eshop-loop-insert-without-transaction
rows.forEach((row) => {
  stmt.run(row.name);
});

db.serialize(() => {
  db.run("BEGIN");
  // ok: eshop-loop-insert-without-transaction
  rows.forEach((row) => {
    stmt.run(row.name);
  });
  db.run("COMMIT");
});

module.exports = { bad, safe, handler };
