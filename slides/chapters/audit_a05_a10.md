---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 28px; }
  h1, h2 { color: #000000; }
  table { font-size: 22px; }
  pre { font-size: 18px; }
---

<!--
Part 5 of the final deck (Audit Group A): An's area, A05 Injection and A10. Drafted by Ngọc on 12/11/2026 from An's material; An reviews.
Frame: 7 steps (what + principle, CVE, manual detection, tool detection, paper, PoC + fix, failure modes).
Sources: report/User_Guide.md §4.5.1, §4.5.3, §5; scripts/poc_fix_comparison.md; admin/weekly/W05/23120017/.
Paper (step 5) is one line per slide note only; paper re-runs come after the presentation (decision 6/11).
Vietnamese version: audit_a05_a10_vi.md.
-->

## A05 Injection: Input that becomes code

- **What:** Untrusted input is parsed as code. **SQLi:** The search builds SQL from a string, so input changes the query. **XSS:** User text is rendered as raw HTML, so a script runs in a victim's browser.
- **Violates:** Confidentiality and Integrity.
- **Real CVEs:** CVE-2023-34362, MOVEit Transfer (SQLi, CWE-89); CVE-2024-4439, WordPress Core (stored XSS, CWE-79; NVD: CWE-80).

| EShop | Flaw |
| --- | --- |
| #23 `server.js:144` | Product search: `` `... LIKE '%${searchQuery}%'` `` |
| #24–#26 `App.jsx:27`, `Home.jsx:64, 71`, admin `App.jsx:801` | `dangerouslySetInnerHTML` with data |

<!-- Source: User_Guide §4.5.1 steps 1–2, §7.2. Paper (step 5): Splendor, ISSTA 2023 (CORE A): static taint tracking for stored XSS -->

---

## A05: How to detect it by hand

- A grep for a SQL keyword followed by `${...}` inside a backtick string finds `server.js:144` only; every other query uses `?` placeholders.
- `grep -rn dangerouslySetInnerHTML frontend-web frontend-admin` finds the 4 XSS sinks, but cannot tell a safe constant from data.
- Then confirm each hit with a request (next slides): A grep hit is a lead, not a finding.

<!-- Source: User_Guide §4.5.1 step 3; exact grep commands in scripts/poc_fix_comparison.md -->

---

## A05: What the tools see

| Tool | Result |
| --- | --- |
| Semgrep `p/owasp-top-ten` | 0 |
| Semgrep custom rules | SQLi, error leak and all 4 XSS sinks |
| AI (prompt template) | Labels them REAL and proposes a parameterised query, but must be reminded of the error leak and of all 4 sinks |

Details of the custom rules: Semgrep chapter.

<!-- Source: User_Guide §4.5.1 step 4 -->

---

## A05: PoC with one command, and the fix

```bash
python scripts/poc_injection.py          # EShop backend on http://localhost:3000; Python 3, standard library only
```

| Case | Input | Observed |
| --- | --- | --- |
| SQLi-1 | `' OR '1'='1` | 1 → 5 products: the whole table |
| SQLi-2 | `'` | HTTP 500 + `SQLITE_ERROR`: the SQL error leaks |
| SQLi-3 | `UNION SELECT ... FROM users` | **Cleartext passwords, including the admin's** |
| XSS-1 | Name `<img src=x onerror=...>` | Stored and returned unescaped |

Result: `Total: 5/5 checkpoints passed`.
**Fix:** `LIKE '%' || ? || '%'` with a bound value (0 rows for the payloads) + a generic error message; render the name as text. **AI fix:** Right idea, but tends to miss the error leak or write `LIKE '%?%'`, which never binds.

<!-- Source: User_Guide §4.5.1 step 6; scripts/poc_fix_comparison.md §2, §3.1; admin/weekly/W05/23120017/poc_output.txt -->

---

## A10 Mishandling of Exceptional Conditions: When errors leak or half-finish

- **What:** The app reacts to errors in a way that leaks information or leaves data half-changed. **Violates:** Confidentiality, Integrity. Weakness classes: CWE-209 (error message disclosure), CWE-754.

| EShop | Found by |
| --- | --- |
| #59 SQL error sent to the client (`server.js:149`), then rendered as HTML (`Home.jsx:71`) | Semgrep custom rule `eshop-sql-error-leak`; PoC SQLi-2 |
| #60 CSV import without `BEGIN / ROLLBACK` | Reading the code |
| #61 Callbacks that ignore `err` (14 in `server.js`) | grep + reading the code |

<!-- Source: User_Guide §4.5.3 steps 1–3 -->

---

## A10: What the tools see, and the fix

- `p/owasp-top-ten` flagged none of A10. The AI labelled the leak REAL and the ignored `err` NEED MORE INFO: No security impact can be shown without a reproducer.
- **Fix:** Log the error on the server, send a generic message; wrap the import in a transaction; handle `err` before using the result.
- **Not every anomaly is a finding:** #62 (`200 {}` for a missing product) is an API bug, not a confirmed vulnerability.

<!-- Source: User_Guide §4.5.3. Paper (step 5): exception handling bugs in C++ programs, ICSE 2023 (CORE A*); no code published; An proposed ESSS (USENIX Security 2024, has code) as the replacement, not decided yet -->
