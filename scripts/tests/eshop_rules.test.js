// Test fixtures for the SQLi and error-leak rules in semgrep_eshop_rules.yaml.
// Run (one target file per call; see scripts/tests/README.md):
//   semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js
//   semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_xss.test.jsx
// `ruleid:` = line MUST be flagged by that rule; `ok:` = line must NOT be flagged.
// This mirrors the real EShop sinks so `semgrep --test` proves the rules behave.

const db = { all() {}, run() {}, get() {} };
const req = { query: {}, body: {}, params: {} };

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

module.exports = { bad, safe, handler };
