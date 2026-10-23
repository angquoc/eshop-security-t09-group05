# User Guide — Security Testing (SAST / DAST) on EShop

**Course:** CS423 / CSC13003 – Software Testing (AI-First 2026)
**Topic:** T09 Security Testing (DAST / SAST) · **Team:** Group05
**SUT:** [EShop](https://github.com/ttbhanh/eshop-sut) (Node + Express + SQLite / React + Vite)
**Scope:** Group A — A01, A05, A06, A10, A09, SSRF (split agreed with the other T09 team on 06/10/2026)
**Version:** Draft 0.1 (skeleton) · Last updated: 2026-10-15

| Student ID | Name | Owns |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST) · A05 Injection · A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP / Burp (DAST) · A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI triage (Claude) · A06 · A09 · SSRF · editing |

> **How to fill this skeleton:** Replace each `TODO(owner)` block with your content. Every claim must be reproducible (command, file:line, or screenshot in `report/img/`). Cite original sources (OWASP, CWE, tool docs), not the AI. Delete this note before submission.

---

## 1. Introduction
<!-- Owner: Ngọc (theory) · each member adds 2–3 lines for their tool -->

### 1.1 Why security testing
TODO(Ngọc): One paragraph — goal "find the bug before an attacker does"; cost of false positives.

### 1.2 Security principles
TODO(Ngọc): Short table of the 6 principles from lecture S11.1 — Confidentiality, Integrity, Authentication, Authorization, Availability, Non-repudiation — with one EShop example each.

### 1.3 Testing approaches: SAST · DAST · IAST · SCA
TODO(Ngọc): Comparison table (what it inspects, when it runs, strengths, blind spots). Map our tools: Semgrep = SAST, OWASP ZAP = DAST, `npm audit` / Snyk = SCA, IAST = mentioned only.

### 1.4 Tools covered in this guide
| Tool | Category | Role in this guide | Owner |
| --- | --- | --- | --- |
| Semgrep CE | SAST | Main static scanner, custom rules | An |
| OWASP ZAP | DAST | Baseline / active scan of running EShop | Hương |
| Claude (Anthropic) | AI | Triage SAST/DAST output, draft PoC + fix | Ngọc |

### 1.5 Responsibility line: tester vs developer vs SOC
TODO(Ngọc): Who finds, who fixes, who monitors (learning objective of T09).

---

## 2. Install
<!-- Demo scenario 1 per tool: installation -->

### 2.1 EShop (SUT)
TODO(Hương): Steps to run backend + frontend locally (ports, seed accounts for testing). Reference `eshop-sut/setup_guide.md`.

### 2.2 Semgrep CE
Semgrep is a static analysis (SAST) scanner: it inspects source code without
running it. Native Windows is unsupported, so we used the official Docker image
(reproducible across the team); pip is a fallback when a Docker daemon is not
available.

```bash
# Docker (primary) — from the repo root; Git Bash needs MSYS_NO_PATHCONV
docker run --rm semgrep/semgrep:1.180.0 semgrep --version          # -> 1.180.0
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
  semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten eshop-sut/

# pip fallback (Python 3.8+)
python -m pip install semgrep && semgrep --version                 # -> 1.182.1 here
```

Pin the version (`semgrep/semgrep:1.180.0`) so findings are comparable between
members and across weeks. Evidence: `admin/weekly/W04/23120017/01_semgrep_version.png`.

### 2.3 OWASP ZAP
TODO(Hương): Version, install, proxy/browser setup, screenshot.

### 2.4 AI tool setup
TODO(Ngọc): Claude access used, how scan output is passed in, link to `scripts/` prompt template.

---

## 3. First Test
<!-- Demo scenario 2 per tool: basic features -->

### 3.1 First Semgrep scan
Run the community OWASP ruleset over the three app folders:

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
  semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

Reading the output: Semgrep prints `Ran N rules on M files: K findings`, then one
block per finding with `rule-id`, the `file:line`, and the matched code. Our run:
**75 rules, 50 files, 3 findings** — all three were the same rule
`hardcoded-jwt-secret` (JWT key in `server.js:51/:105` and `test_profile.js:4`).

The important reading is what is **absent**: none of our seven in-scope A05/A10
bugs were reported, even though `Parsed lines ~100%` means every file was read.
A ruleset named "OWASP Top 10" does not imply coverage of every OWASP bug class.
Full triage: `admin/weekly/W04/23120017/semgrep_triage.md`; evidence
`admin/weekly/W04/23120017/02_semgrep_scan_summary.png`.

### 3.2 First ZAP baseline scan
TODO(Hương): Baseline scan on running EShop; alert counts by risk; how to read the report.

### 3.3 First AI triage
TODO(Ngọc): Feed a small set of findings into the prompt template; show classification real / false positive / need more info.

---

## 4. Advanced Usage
<!-- Demo scenario 3 per tool: complex flows on EShop -->

### 4.1 Record & Playback · Data-driven · Checkpoints
TODO(all): How each of the 3 parts is demonstrated (required by course spec):
| Part | Tool / feature | Where in this guide |
| --- | --- | --- |
| Record & Playback | TODO(Hương): ZAP replay | TODO |
| Data-driven | (An) `scripts/poc_injection.py` drives all SQLi/XSS cases from a `CASES` table — add a row, not code | (An) §4.5.1 |
| Checkpoints | (An) each PoC case has a `check` asserting PASS/FAIL; non-zero exit on any failure | (An) §4.5.1 |

### 4.2 Custom Semgrep rules
Because `p/owasp-top-ten` missed every in-scope bug, we wrote three rules aimed
at the exact sinks: [`scripts/semgrep_eshop_rules.yaml`](../scripts/semgrep_eshop_rules.yaml).

```bash
semgrep scan --config scripts/semgrep_eshop_rules.yaml \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

| Rule | Catches | Findings on EShop |
| --- | --- | --- |
| `eshop-sqli-template-string` | SQL built with an interpolated template string (CWE-89) | 1 — `server.js:144` |
| `eshop-xss-dangerously-set-innerhtml` | `dangerouslySetInnerHTML` with a non-constant value (CWE-79); a constant string is excluded via `pattern-not` | 4 — `App.jsx:27`, `Home.jsx:64`, `Home.jsx:71`, admin `App.jsx:801` |
| `eshop-sql-error-leak` | `err.message` sent to the client, via `.send(`…`)` or `res.json({ error: err.message })` (CWE-209) | 15 — `server.js:26,36,77,132,149,…,485` |

**Before / after:** in An's A05/A10 scope `p/owasp-top-ten` found **0** (it does
report 3 out-of-scope `hardcoded-jwt-secret` hits); the custom rules find
**20** (1 SQLi + 4 XSS sinks + 15 `err.message` leaks), 0 parse errors. The XSS
rule's AST match beats a plain `grep`, which cannot distinguish a safe constant
from attacker-controlled data. Evidence:
`admin/weekly/W05/23120017/semgrep_custom_rules.txt` / `.json` and
`semgrep_custom_rules_triage.md`.

### 4.3 Advanced ZAP (active scan, fuzzer, scripts)
TODO(Hương)

### 4.4 AI-assisted triage, PoC and fix — audited
TODO(Ngọc): Prompt template, agent comparison (same prompt, different AI), AI fix vs real fix.

### 4.5 Vulnerability walkthroughs (Group A)
Each vulnerability uses the same 7-step audit frame (see `admin/Phan_cong.md`):
1. What it is (1–2 sentences) + violated principle (Confidentiality / Integrity / Authentication / Authorization / Availability / Non-repudiation)
2. Real-world example — CVE from the last 5 years
3. Manual detection (code reading / hand-crafted requests)
4. Tool detection — Semgrep (SAST) / ZAP (DAST) / AI — pair 1 traditional + 1 AI feature
5. Research paper on detecting it (venue CORE/CCF rank ≥ B, last 5 years) — cite in §7
6. PoC on EShop + fix (AI fix vs real fix)
7. Failure modes — which tool missed it / reported it wrongly

**PoC commitment:** At least 2 reproduced findings — SQL Injection + XSS.

#### 4.5.1 A05 Injection — SQLi, XSS

1. **What it is.** Injection = untrusted input is parsed as code. **SQLi**: the
   product search builds SQL by string interpolation, so input alters the query
   (breaks **Confidentiality** + **Integrity**). **XSS**: user text is rendered as
   raw HTML, so a script runs in a victim's browser session (breaks **Integrity**).
2. **Real-world example.** SQLi — CVE-2023-34362 (Progress MOVEit Transfer, 2023,
   CWE-89). Stored XSS — CVE-2024-4439 (WordPress Core Avatar block, 2024, CWE-79,
   CVSS 7.2). Both in §7.2.
3. **Manual detection.** A regex grep for a SQL keyword followed by a `${...}`
   interpolation inside a backtick string finds `server.js:144` only (every other
   query uses `?` placeholders). `grep -rn dangerouslySetInnerHTML frontend-web
   frontend-admin` finds the 4 XSS sinks. (Exact commands: `scripts/poc_fix_comparison.md`.)
4. **Tool detection (1 traditional + 1 AI).** *Traditional:* `p/owasp-top-ten`
   found 0; our custom rule (§4.2) found the SQLi, the error leak and all 4 XSS
   sinks. *AI:* feeding the finding + code into the prompt template (§4.4)
   classifies each as *real* and proposes a parameterised query — correct, but it
   must be reminded about the error leak and about fixing all 4 XSS sinks.
5. **Research paper.** H. Su et al., "Splendor: Static Detection of Stored XSS in
   Modern Web Applications," **ISSTA 2023** (CORE A), DOI 10.1145/3597926.3598116 —
   static taint tracking through a Data Access Layer; motivates our sink-based rule.
6. **PoC + fix.** Reproduced live (`scripts/poc_injection.py`, 5/5 checkpoints):
   boolean `' OR '1'='1` dumps all products; `'` leaks the SQLite error; a UNION
   payload exfiltrates **cleartext credentials incl. the admin password**; a
   register-name payload is stored and returned unescaped (self-XSS #25; the
   cross-victim case is #26, shipping address → admin page). **Real fix:**
   parameterised `LIKE '%' || ? || '%'` with a bound value (verified to return 0
   rows for the payloads) + generic error message; render `{user.name}` as text
   instead of `dangerouslySetInnerHTML`. **AI fix:** right idea (parameterise /
   drop innerHTML) but tends to miss the error leak, propose needless DOMPurify,
   or write `LIKE '%?%'` (silently unbound). Details: `scripts/poc_fix_comparison.md`.
7. **Failure modes.** See §5 rows 1–2.

#### 4.5.2 A01 Broken Access Control — BFLA, BOLA, BOPLA
TODO(Hương)

#### 4.5.3 A10 Mishandling of Exceptional Conditions

1. **What it is.** The app reacts to error/edge conditions in a way that leaks
   information or leaves state half-done (breaks **Confidentiality** / **Integrity**).
2. **Real-world example.** No dedicated error-handling CVE is chosen here; as an
   illustration, CVE-2023-34362 shows how a verbose error path aids SQLi. The
   generic classes are CWE-209 (error-message disclosure) and CWE-460/754
   (improper error handling).
3. **Manual detection.** Send `search='` and read the 500 body; grep callbacks
   `(err, x) => {` whose next line never uses `err` (14 in `server.js`); read the
   CSV import for a missing `BEGIN/ROLLBACK`.
4. **Tool detection (1 traditional + 1 AI).** *Traditional:* custom rule
   `eshop-sql-error-leak` flags the `err.message` send at `server.js:149`;
   `p/owasp-top-ten` flagged none of A10. *AI:* the prompt template labels the
   error leak *real* and the ignored-`err` callbacks *need-more-info* (can't prove
   a security impact without a reproducer) — a useful, honest split.
5. **Research paper.** H. Zhang et al., "Detecting Exception Handling Bugs in C++
   Programs," **ICSE 2023** (CORE A*) — models exception control-flow to find
   mishandled error paths; the idea transfers to Node callbacks that ignore `err`.
6. **PoC + fix.** #59 reproduced (PoC `SQLi-2`): the raw `SQLITE_ERROR` is returned
   and then rendered via `dangerouslySetInnerHTML` (`Home.jsx:71`). **Fix:**
   `console.error` server-side + a generic client message. #60 (CSV import without
   a transaction) and #61 (ignored `err`) are read-only findings this round: wrap
   the import in `BEGIN/COMMIT/ROLLBACK`; handle `err` before using the result
   (`server.js:391` dereferences `result` before the callback at `:390` checks `err`).
7. **Failure modes.** #62 (`200 {}` for a missing product) is a semantic/API bug,
   not a confirmed A10 vulnerability — listed to show that not every anomaly is a
   finding. See §5.

#### 4.5.4 A06 Insecure Design — business flows
TODO(Ngọc): Items #38–#44 in `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md` (client-trusted total, coupon checks, admin self-delete, cancel while shipping). Re-verify file:line against `eshop-sut/` before writing.

#### 4.5.5 A09 Security Logging & Alerting Failures
TODO(Ngọc): Item #58 — report-style finding (not directly exploitable on the web UI).

#### 4.5.6 SSRF (A10:2021 → A01:2025)
TODO(Ngọc): Theory only — no SSRF flow found in EShop (item #6); illustrate with a public CVE and explain how SAST/DAST would detect it.

---

## 5. Failure Modes
<!-- REQUIRED by T09 brief: ≥ 3 real ways the tool can mislead users -->
| # | Tool | How it misleads | Evidence on EShop | How to guard against it |
| --- | --- | --- | --- | --- |
| 1 | Semgrep (SAST) | A ruleset named for a standard implies coverage it doesn't have | `p/owasp-top-ten` reported 0/7 in-scope A05/A10 bugs although all sink files parsed at ~100% | Confirm per-rule coverage; add custom rules for your sinks (§4.2); never read "0 findings" as "0 bugs" |
| 2 | grep / regex (manual SAST) | Matches the pattern but can't tell safe from unsafe; also silently wrong if the regex is loose | `grep` flags all 4 `dangerouslySetInnerHTML` sinks but would equally flag a safe constant; our ignored-`err` regex first matched 10/14 (hit the word `error`) until tightened | Treat regex hits as leads to verify, not findings; prefer AST rules that check the data source |
| 3 | TODO(Hương/Ngọc): one ZAP or AI failure mode | | | |

---

## 6. Troubleshooting
| Problem | Tool | Cause | Fix |
| --- | --- | --- | --- |
| TODO(all): Real problems hit during setup/scans | | | |

---

## 7. References
TODO(all): IEEE style. Original sources only (OWASP Top 10 2025, OWASP WSTG v4.2, CWE, Semgrep docs, ZAP docs, EShop repo).

### 7.1 Research papers (step 5 of the audit frame)
TODO(all): ≥ 1 paper per vulnerability area — venue CORE/CCF rank ≥ B, published in the last 5 years; note the venue and its rank next to each entry.

A05 / A10 (An):
- [P4] H. Su et al., "Splendor: Static detection of stored XSS in modern web applications," in *Proc. 32nd ACM SIGSOFT Int. Symp. Software Testing and Analysis (ISSTA)*, 2023, doi: 10.1145/3597926.3598116. — **ISSTA: CORE A, CCF A** (A05/XSS)
- [P5] H. Zhang et al., "Detecting exception handling bugs in C++ programs," in *Proc. IEEE/ACM 45th Int. Conf. Software Engineering (ICSE)*, 2023, doi: 10.1109/ICSE48619.2023.00133. — **ICSE: CORE A\*, CCF A** (A10, applied to Node callback error handling)

### 7.2 CVE examples (step 2 of the audit frame)
TODO(all): CVE ID · product · year · link to cve.org / NVD.

A05 / A10 (An):
- CVE-2023-34362 · Progress MOVEit Transfer (SQL injection, CWE-89) · 2023 · https://www.cve.org/CVERecord?id=CVE-2023-34362
- CVE-2024-4439 · WordPress Core, Avatar block (stored XSS, CWE-79, CVSS 7.2) · 2024 · https://nvd.nist.gov/vuln/detail/CVE-2024-4439

---

## Appendix A — AI Disclosure
TODO(Ngọc): AI tools used for this guide, what they produced, how each output was reviewed. Full declaration: `admin/` AI Usage Declaration.

## Appendix B — Team contribution
TODO(Ngọc): Who wrote which section; link to git log.
