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
Chapter 2 of the final deck: Semgrep (SAST). Area owner: An. Drafted by Ngọc on 12/11/2026 from An's material (decision 12/11: Ngọc writes the tool chapters so slides are not blocked; An reviews).
Template: slides/Khung_deck.md §3 (7 parts). Every number points to report/User_Guide.md or a file in scripts/ / admin/weekly/ (see each slide's note).
★ = slide used in the 15-minute class path.
Vietnamese version: semgrep_vi.md.
-->

## ★ Semgrep (SAST): What it is and when to use it

Semgrep reads **source code without running the app** and reports code that matches a **rule** (a pattern over the code's syntax tree).

| Use it for | It cannot see |
| --- | --- |
| Code patterns: SQL built from strings, dangerous sinks, hardcoded secrets | Business rules ("the server must compute the total") |
| The whole codebase, with exact `file:line` | Missing code (no log call, no role check) |
| Every commit in CI, in seconds | Bugs no rule describes |

On EShop: The public OWASP ruleset found **0** of our 7 A05/A10 bugs; 3 custom rules found the SQL injection, all 4 XSS sinks and the SQL error leak (20 findings). The other 2 (CSV import without a transaction, ignored `err`) needed code review.

<!-- Source: User_Guide §1.3, §2.2, §3.1, §4.2 -->

---

## Semgrep: Four ideas you need first

1. **Rule:** A pattern + a message + metadata (CWE, OWASP), written in YAML.
2. **Ruleset:** A named group of rules from the Semgrep registry, used as `--config p/<name>` (for example `p/owasp-top-ten`). **A ruleset's name says nothing about its coverage.**
3. **Finding:** One match: rule id, `file:line`, the matched code.
4. **Triage:** Each finding is REAL, FALSE POSITIVE or NEED MORE INFO. Group findings by root cause before counting them.

<!-- Source: User_Guide §2.2, §3.1, §5 rows 1, 3, 4 -->

---

## Semgrep, step 1: Install (Docker)

Native Windows is not supported, so we use the official Docker image (Git Bash, repo root):

```bash
docker run --rm semgrep/semgrep:1.180.0 semgrep --version          # -> 1.180.0
```

- **Pin the version** (`1.180.0`): Findings stay comparable between members and weeks.
- Fallback without Docker: `python -m pip install semgrep` (Python 3.8+).
- `failed to connect to the docker API`: Docker Desktop is not running. Start it and run again.

<!-- Source: User_Guide §2.2, §6; screenshot admin/weekly/W04/23120017/01_semgrep_version.png -->

---

## Semgrep, step 2: First scan with the OWASP ruleset

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
  semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

- `MSYS_NO_PATHCONV=1` and `$(pwd -W)`: Git Bash on Windows would otherwise rewrite the paths.
- `-v ...:/src -w /src`: Mount the repo into the container and scan from there.

Expected: `Ran 75 rules on 50 files: 3 findings`, all `hardcoded-jwt-secret`.

<!-- Source: User_Guide §3.1; screenshot admin/weekly/W04/23120017/02_semgrep_scan_summary.png -->

---

## Semgrep, first scan: Read the output

| What you see | What it means |
| --- | --- |
| `Ran 75 rules on 50 files` | How much was checked |
| One block per finding: rule id, `file:line`, matched code | Open that line before you believe it |
| `Parsed lines ~100%` | Every file was read |
| 3 × `hardcoded-jwt-secret` (`server.js:51`, `:105`, `test_profile.js:4`) | One root cause: the JWT key in the source |

**What is missing matters most:** None of the 7 A05/A10 bugs in our scope was reported, although every file was parsed. "0 findings" never means "0 bugs".

<!-- Source: User_Guide §3.1; full triage admin/weekly/W04/23120017/semgrep_triage.md -->

---

## Semgrep, advanced 1: Write a custom rule

The public ruleset missed the search query at `server.js:144`, so An wrote a rule for that exact sink:

```yaml
rules:
  - id: eshop-sqli-template-string
    languages: [javascript]
    severity: ERROR
    message: SQL query built with a template string that interpolates a variable. Use ? placeholders.
    metadata: { cwe: "CWE-89: SQL Injection", owasp: "A05:2025 Injection" }
    patterns:
      - pattern-regex: '`[^`]*\b(SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{[^`]*`'
```

The XSS rule matches `dangerouslySetInnerHTML` with a **non-constant** value and excludes constants with `pattern-not`: That is what a plain `grep` cannot do.

<!-- Source: scripts/semgrep_eshop_rules.yaml (message shortened on the slide); User_Guide §4.2 -->

---

## Semgrep, advanced 2: Run the custom rules

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
  semgrep/semgrep:1.180.0 semgrep scan --metrics=off \
  --config scripts/semgrep_eshop_rules.yaml \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

| Rule | Catches | Findings |
| --- | --- | --- |
| `eshop-sqli-template-string` | SQL from a template string (CWE-89) | 1 (`server.js:144`) |
| `eshop-xss-dangerously-set-innerhtml` | Raw HTML from data (CWE-79) | 4 (`App.jsx:27`, `Home.jsx:64, 71`, admin `App.jsx:801`) |
| `eshop-sql-error-leak` | `err.message` sent to the client (CWE-209) | 15 |

**Before / after:** `p/owasp-top-ten` 0 in scope → custom rules **20**, 0 parse errors.

<!-- Source: User_Guide §4.2; scripts/semgrep_eshop_rules.yaml (run command in its header); admin/weekly/W05/23120017/semgrep_custom_rules.txt -->

---

## Semgrep: Record & Playback, Data-driven, Checkpoints

| Part | How we do it with Semgrep | File |
| --- | --- | --- |
| Record & Playback | The rule file + the pinned image version: Any member re-runs the same scan and gets the same findings | `scripts/semgrep_eshop_rules.yaml` |
| Data-driven | `semgrep --test`: Labelled sample lines, `// ruleid:` must match, `// ok:` must not | `scripts/tests/*.test.js(x)` |
| Checkpoints | `--error` makes the scan exit non-zero when it finds something, so CI can stop a merge | Scan command + `--error` |

On the PoC side, `scripts/poc_injection.py` is data-driven too: Every case is one row of its `CASES` table, each with a PASS/FAIL check.

<!-- Source: User_Guide §4.1; scripts/tests/README.md; demo/Demo_Videos.md section 2; scripts/poc_injection.py header -->

---

## Semgrep, data-driven: Test the rules with `semgrep --test`

```js
// ruleid: eshop-sqli-template-string
const bad = `SELECT * FROM products WHERE name LIKE '%${req.query.search}%'`;
// ok: eshop-sqli-template-string
const safe = `SELECT * FROM products WHERE name LIKE '%' || ? || '%'`;
```

```bash
semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js   # 2/2: ✓ All tests passed
semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_xss.test.jsx    # 1/1: ✓ All tests passed
```

**Run one file per command:** With a YAML config and a folder as target, `semgrep --test` crashes (`IndexError`, same in 1.180.0 and 1.182.1).

<!-- Source: scripts/tests/eshop_rules.test.js, scripts/tests/README.md, scripts/tests/test_output.txt -->

---

## When Semgrep misleads (1): A ruleset's name is not its coverage

| Step | On EShop |
| --- | --- |
| **Semgrep says** | `p/owasp-top-ten`: 0 findings on our 7 A05/A10 bugs, every file parsed |
| **Reality** | The SQL injection at `server.js:144` was found only by `p/expressjs`; none of 13 rulesets reported the 4 `dangerouslySetInnerHTML` uses |
| **Guard** | Run several rulesets, write custom rules for your framework's sinks, check known weak spots by hand |

<!-- Source: User_Guide §5 rows 1, 3 -->

---

## When Semgrep misleads (2): Count, location and context

| Step | On EShop |
| --- | --- |
| **Semgrep says** | 13 findings from 13 rulesets |
| **Reality** | 9 real, but only **3 root causes**; 7 of them are the same hardcoded JWT key. One rule reported the key as `server.js:5–66`; the key is on line 9 |
| **Semgrep says** | Missing CSRF middleware (`server.js:7`); timing attack (`server.js:103`) |
| **Reality** | False positives: The token travels in a header, not a cookie; `token == null` compares with `null`, not a secret |
| **Guard** | Group by root cause, open the code at each location, check the attack's precondition |

<!-- Source: User_Guide §5 rows 4, 5; scripts/ai_triage/reference_labels.md -->

---

## Video: Semgrep on EShop

Summary: <!-- TODO video link --> 2–3 lines after the video is edited.

Link: <!-- TODO video link -->

| Time | Part | Content |
| --- | --- | --- |
| <!-- TODO --> | Concepts | Rule, ruleset, finding, triage |
| <!-- TODO --> | Setup | Docker image, version check |
| <!-- TODO --> | Simple demo | `p/owasp-top-ten` on EShop and how to read it |
| <!-- TODO --> | Complex demo | Custom rules: 0 → 20 findings |
| <!-- TODO --> | Data-driven | `semgrep --test` on labelled cases |
| <!-- TODO --> | When Semgrep fails | Ruleset name vs coverage, false positives |

<!-- Link and timestamps filled on CN 15/11 after the videos are on YouTube (slides/Khung_deck.md §4) -->
