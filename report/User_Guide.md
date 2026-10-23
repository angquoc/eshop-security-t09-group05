# User Guide — Security Testing (SAST / DAST) on EShop

**Course:** CS423 / CSC13003 – Software Testing (AI-First 2026)
**Topic:** T09 Security Testing (DAST / SAST) · **Team:** Group05
**SUT:** [EShop](https://github.com/ttbhanh/eshop-sut) (Node + Express + SQLite / React + Vite)
**Scope:** Group A — A01, A05, A06, A10, A09, SSRF (split agreed with the other T09 team on 06/10/2026)
**Version:** Draft 0.1 (skeleton) · Last updated: 2026-10-16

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

### 2.1 EShop (SUT) (huong)
EShop is cloned next to this repo as `eshop-sut/` (git-ignored, never committed). Steps follow `eshop-sut/setup_guide.md`; the only deviation is the Node version.

| Part | Folder | Command | URL |
| --- | --- | --- | --- |
| Backend API (Express + SQLite) | `backend/` | `npm install` → `node database.js` (create + seed DB) → `node server.js` | http://localhost:3000 |
| Web shop (React + Vite) | `frontend-web/` | `npm install` → `npm run dev` | http://localhost:5173 |
| Admin panel (React + Vite) | `frontend-admin/` | `npm install` → `npm run dev` | http://localhost:5174 |

- **Node version:** the backend runs on Node 18, but the current Vite needs **Node ≥ 20.19** (see §6). We run both frontends with Node 22 (`nvm use 22`).
- **Seeded test accounts:** `admin@eshop.com / Admin123!` (role `admin`) and `test@eshop.com / Test1234!` (role `user`).
- **Reset state:** `node database.js` drops and re-creates every table, so any test that changes data (new products, changed roles) is undone by running it again. All A01 tests in §4.5.2 do this before and after each run.
- Only ever test the **local** copy; every attack request in this guide targets `localhost`.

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

### 2.3 OWASP ZAP (huong)
**What it is:** OWASP ZAP (Zed Attack Proxy, now "ZAP by Checkmarx") is an open-source **DAST** tool. It sits between a client and the running app as an HTTP proxy, records traffic, and scans responses (passive) or sends crafted requests (active). It never reads source code — the complement of Semgrep (SAST).

**Install (used in this guide):** the official Docker image, so every member gets the same version without installing Java.

```bash
docker pull ghcr.io/zaproxy/zaproxy:stable          # ~1.5 GB, ZAP 2.17.0 at the time of writing
docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version   # → 2.17.0
```

- `--network host` lets the container reach EShop on `localhost:3000/5173` (Linux; on Windows/macOS Docker Desktop use `host.docker.internal` instead of `localhost`).
- Results are written to a mounted folder: `-v "$PWD":/zap/wrk:rw`.
- Add-ons used later are already in the image: Automation Framework, Requester, Fuzzer, Graal.js scripting.

**Desktop/proxy mode (for the live demo):** install the desktop app from zaproxy.org (needs Java 17+), then *Quick Start → Manual Explore* opens a browser that is already proxied through ZAP. Every request made while browsing EShop appears in the **History** tab and can be replayed from **Requester** or sent to the **Fuzzer**.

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

### 3.2 First ZAP baseline scan (huong)
A **baseline scan** = spider (discover URLs) + **passive** scan (inspect responses only). It sends no attack payloads and does not log in, so it is safe to run on any environment and finishes in about a minute.

```bash
# Web shop — it is a React SPA, so also run the AJAX spider (-j)
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:5173 -j -I \
  -r zap_baseline_web.html -J zap_baseline_web.json -w zap_baseline_web.md
# Backend API
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:3000/api/products -I \
  -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md
```

`-I` keeps the exit code 0 when there are only warnings; `-r/-J/-w` write HTML/JSON/Markdown reports.

**Result on EShop (16/10/2026, ZAP 2.17.0):**

| Target | URLs found | WARN | FAIL | PASS | Highest risk |
| --- | --- | --- | --- | --- | --- |
| Web `:5173` | 45 | 9 | 0 | 58 | Medium — CSP not set, anti-clickjacking header missing |
| API `:3000` | 6 | 6 | 0 | 61 | Medium — CORS `*` (Cross-Domain Misconfiguration), CSP |

![ZAP baseline report — web](img/zap/03_zap_report_web.png)

**How to read the report:**
1. *Summary of Alerts* — count per risk (High/Medium/Low/Informational). A **WARN** in the console is an alert whose rule is set to warn; **FAIL** would break a CI pipeline (configurable in a rules file).
2. Each alert lists the **rule id** (e.g. `10098`), **CWE**, affected URLs, and **evidence**. Always open the evidence before trusting the alert.
3. Triage on EShop (full table: `admin/weekly/W04/23120046/zap_triage.md`):
   - **True positives** (confirmed with `curl -I`): `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`, missing `X-Content-Type-Options` / `Permissions-Policy` → A02 Security Misconfiguration.
   - **False positives (3 of 16):** "Sensitive information in URL" is Vite's hot-reload WebSocket `?token=`; "Suspicious comments" and "Timestamp disclosure" are inside `node_modules`.
   - **Missed: all 5 A01 issues.** The API spider only reached `/`, `/api`, `/api/products` — no admin, order or profile routes — and a passive scan cannot compare what *different users* are allowed to do. §4.3 shows how to close this gap.

### 3.3 First AI triage
TODO(Ngọc): Feed a small set of findings into the prompt template; show classification real / false positive / need more info.

---

## 4. Advanced Usage
<!-- Demo scenario 3 per tool: complex flows on EShop -->

### 4.1 Record & Playback · Data-driven · Checkpoints
TODO(all): How each of the 3 parts is demonstrated (required by course spec):
| Part | Tool / feature | Where in this guide |
| --- | --- | --- |
| Record & Playback | (huong) ZAP Automation Framework `requestor` job replays 7 recorded A01 requests (`scripts/zap/a01_access_control.yaml`) | (huong) §4.3 |
| Data-driven | (huong) Second `requestor` job generated from `scripts/zap/a01_bola_orders.csv`: one `GET /api/orders/{id}` per row, expected code taken from the row (BOLA enumeration) | (huong) §4.3 |
| Data-driven | (An) `scripts/poc_injection.py` drives all SQLi/XSS cases from a `CASES` table — add a row, not code | (An) §4.5.1 |
| Checkpoints | (huong) `responseCode` expected per request; mismatch = finding; positive controls `GET /api/users/me` → 200 and the test user's own orders → 200 | (huong) §4.3, §4.5.2 |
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

### 4.3 Advanced ZAP (active scan, fuzzer, scripts) (huong)
The baseline scan cannot see access-control bugs (§3.2). Two ZAP features close the gap without any extra tool. Everything is in `scripts/zap/` and runs with one command:

```bash
scripts/zap/run_a01.sh                 # EShop backend must be running on :3000
```

| File | Purpose |
| --- | --- |
| `a01_access_control.yaml` | **Automation Framework** plan: replays 7 requests and states the code a *secure* server must return, plus a data-driven job filled from the CSV |
| `a01_bola_orders.csv` | **Test data** for the data-driven job: `order_id`, who places it (`admin` / `test` / `none` = never created), expected code for the test user |
| `password_in_response.js` | **Custom passive scan rule** (Graal.js): raises a High alert when a JSON response contains `"password"` |
| `run_a01.sh` | Reseeds the DB, logs in as `admin` and `test`, places the orders listed in the CSV, runs ZAP, prints the data-driven summary and the test user's role, reseeds again |
| `fix_a01.patch` | The fix used for the "after" run (§4.5.2, step 6) |
| `out/before/`, `out/after/` | Console log + HTML/JSON report of each run (JWTs are redacted in the log) |

**1. Requestor job = Record & Playback + Checkpoints.** Each request carries `responseCode:` — the expected *secure* answer (401 no login, 403 wrong role, 404 not your object, 400 forbidden field). ZAP prints `Difference in response code values … Expected : 403 Received : 200` whenever the server behaves insecurely, so every mismatch is a finding and the plan is a repeatable regression test:

```yaml
- name: STT1 admin users list with user token
  url: http://localhost:3000/api/admin/users
  method: GET
  headers: ["Authorization:Bearer ${USER_TOKEN}"]
  responseCode: 403        # checkpoint: a normal user must be refused
```

> ⚠️ ZAP replaces `${VAR}` in URLs but **not inside headers** — our first run silently sent the literal text `${USER_TOKEN}`, every call got 403 and STT 1 looked "secure". `run_a01.sh` now fills the values into a temporary copy of the plan. Always check that the *valid* control request (`GET /api/users/me` → 200) passes before trusting the other checkpoints.

**2. Script job = custom rule.** The plan loads `password_in_response.js` as a passive rule, so ZAP itself reports STT 5 as a normal alert (*"Password field exposed in API response (EShop custom rule)"*, High, CWE-200) — the DAST counterpart of a custom Semgrep rule.

![A01 checkpoints — before fix](img/a01/01_zap_a01_checkpoints.png)

**3. Data-driven = one request template × rows of a CSV.** The test logic is written once (`GET /api/orders/{order_id}` with the *test user's* token); the cases live in `a01_bola_orders.csv`. `run_a01.sh` places the orders in the order of the file (a fresh DB hands out ids 1, 2, … and the script stops if an id does not match the row), then expands the `# @BOLA_ROWS@` marker of the plan into one checkpointed request per row. Adding a case = adding a line to the CSV; the plan does not change.

```text
order_id,placed_by,expected_code
1,admin,404      # someone else's order -> must look like it does not exist
2,test,200       # own order -> positive control, proves the token works
7,none,404       # never created
```

| Rows (10) | Expected | Before fix | After `fix_a01.patch` |
| --- | --- | --- | --- |
| Admin's orders 1, 3, 4, 6 | 404 | **200 ×4** — every other customer's order is readable | 404 ✅ |
| Test user's orders 2, 5 (positive control) | 200 | 200 | 200 ✅ (the fix does not block the owner) |
| Missing ids 7–10 | 404 | 404 | 404 ✅ |
| **Summary printed by `run_a01.sh`** | | `10 rows, 4 checkpoint mismatches` | `10 rows, 0 checkpoint mismatches` |

Before the fix the difference between 200 (exists) and 404 (missing) also tells an attacker how many orders the shop has. Evidence: `scripts/zap/out/before/zap_a01_run.txt`, `scripts/zap/out/after/zap_a01_run.txt`.

*Interactive variant for the live demo:* right-click `GET /api/orders/1` in the History tab → **Fuzz…** → select the id → payload *Numberzz* 1…10 (or the `order_id` column of the CSV). The Fuzzer shows the same 200/404 pattern but has no expected-code checkpoint and cannot run headless, which is why the repeatable test is the requestor job.

**Active scan** (`zap-full-scan.py`) was not used for A01: its rules mostly target injection-style bugs and it would still lack the second user identity needed to judge authorization.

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

#### 4.5.2 A01 Broken Access Control — BFLA, BOLA, BOPLA (huong)
Scope: items **#1–#5** of `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md` (STT below). Every file:line was re-checked against `eshop-sut/backend/server.js`.

| STT | Type (OWASP API 2023) | EShop location | Spec rule broken |
| --- | --- | --- | --- |
| 1 | BFLA (API5) — admin APIs check the token but not `role` | `server.js:100-110` (`authenticateToken`), used alone on every `/api/admin/*` and category write route | SEC-03 |
| 2 | BFLA (API5) — product create/update/delete need no login at all | `server.js:167, 179, 191` | SEC-02 |
| 3 | BOLA (API1) — any order readable by id, no login, no owner check | `server.js:344-349` | SEC-02 |
| 4 | BOPLA (API3) — profile update accepts `role` from the body | `server.js:118-129` | SEC-06 |
| 5 | BOPLA (API3) — login and `/api/users/me` return the `password` column | `server.js:52, 112-115` | SEC-01 (+ data exposure) |

**1. What it is.** The server lets a caller do something their identity should not allow: call a function reserved for another role (BFLA), touch an object owned by someone else (BOLA), or read/write a property they should not see or set (BOPLA). Violated principle: **Authorization** (and **Confidentiality** for #3, #5; **Integrity** for #2, #4).

**2. Real-world example (CVE ≤ 5 years).**
- **CVE-2025-29927** — Next.js: a crafted `x-middleware-subrequest` header skips the middleware where apps put their authorization checks (CWE-285). Same root cause as #1: authorization lives in one middleware layer and nothing re-checks it.
- **CVE-2024-51479** — Next.js: pages directly under the app root could bypass pathname-based authorization in middleware (CWE-285).

**3. Manual detection.**
- *Code reading:* list every route and the middleware it uses, then ask "who may call this?" — `grep -nE '^app\.(get|post|put|delete)' backend/server.js`. Routes with no `authenticateToken` (#2, #3) and admin routes with `authenticateToken` only (#1) stand out at once; `const { …, role } = req.body` (#4) and `SELECT *` on `users` (#5) are found the same way.
- *Hand-crafted requests:* log in as `test@eshop.com`, copy the JWT, and repeat each admin/order/profile request with the *wrong* identity (user token, no token, someone else's id, extra `role` field) — e.g. `curl -H "Authorization: Bearer $USER_TOKEN" localhost:3000/api/admin/users` returns the full user list (200).

**4. Tool detection (1 traditional + 1 AI).**
- **ZAP baseline (traditional DAST): 0 / 5** — see §3.2; the spider never reaches the routes and passive rules cannot judge authorization.
- **ZAP Automation Framework (traditional DAST, §4.3): 5 / 5** — 6 checkpoint mismatches for #1–#4, and the custom passive rule raises a High alert for #5 on `GET /api/users/me`.
- **AI (Claude Code):** given the baseline output and `server.js`, Claude explained why the baseline missed A01, mapped each route to STT 1–5, drafted the requestor plan, the passive rule and the fix. Every AI claim was checked by running ZAP against the live app — this also exposed the AI's first plan bug (`${USER_TOKEN}` not expanded in headers, see §4.3). The shared prompt template run and agent comparison are in §4.4.

**5. Research (CORE A*, ≤ 5 years).**
- [P1] **BACScan** (CCS 2025) — black-box BAC detection; unlike older scanners that only check unauthorized *reads*, it also detects unauthorized *modifications* by watching pages that depend on an operation. Matches our #2 and #4 (writes), which a read-only check would miss.
- [P2] **BolaRay** (CCS 2024) — infers object-level authorization models from relations between database tables to find object accesses with no ownership check, i.e. our #3 (`SELECT * FROM orders WHERE id = ?` with no `user_id` condition).
- [P3] **Automated black-box testing of mass assignment in REST APIs** (ICSE 2023) — derives tests from the OpenAPI spec, finds read-only fields and tries to overwrite them; exactly #4 (`role`). EShop has no OpenAPI file, which is also why ZAP's spider could not find these routes.

**6. PoC on EShop + fix.** `scripts/zap/run_a01.sh` (DB reseeded before and after).

| STT | Request (identity) | Secure answer | EShop before | After `fix_a01.patch` |
| --- | --- | --- | --- | --- |
| 1 | `GET /api/admin/users`, `GET /api/admin/orders` (user token) | 403 | **200** — full user / order lists | 403 ✅ |
| 2 | `POST /api/products` (no token) | 401 | **200** — product created | 401 ✅ |
| 3 | `GET /api/orders/1` — admin's order (no token / user token) | 401 / 404 | **200 / 200** — order returned | 401 / 404 ✅ |
| 4 | `PUT /api/users/me` with `"role":"admin"` (user token) | 400 | **200** — role in DB becomes `admin` | 400 ✅, role stays `user` |
| 5 | `GET /api/users/me` (user token) | no `password` field | **High alert** — `password` in JSON | no alert ✅ |
| 3 (data-driven) | `GET /api/orders/1…10` from `a01_bola_orders.csv` (user token) | 404 for others' / missing orders, 200 for own | **4 / 10 mismatches** — orders 1, 3, 4, 6 readable | 0 / 10 ✅, own orders still 200 |

![ZAP A01 report — before fix](img/a01/02_zap_a01_report.png)

The fix (`scripts/zap/fix_a01.patch`, 51 added/removed lines in `server.js`):
- **#1, #2:** new `requireAdmin` middleware (`req.user.role !== "admin"` → 403) added after `authenticateToken` on all 10 admin/category routes and the 3 product write routes — this is literally SEC-03.
- **#3:** `GET /api/orders/:id` requires login and queries `WHERE id = ? AND user_id = ?` → another user's order is 404 (does not even reveal that it exists).
- **#4:** reject any body containing `role` with 400 (SEC-06).
- **#5:** `/api/users/me` selects an explicit column list; login strips `password` before `res.json`.
- Compatibility checked: the admin panel sends `Authorization` on every call after login (`frontend-admin/src/App.jsx:36`), and the web shop never calls `GET /api/orders/:id`, so neither UI breaks.

*AI fix vs. real fix:* the fix was drafted with Claude and accepted only after the "after" run passed all checkpoints. Reviewer notes: #4 could equally *ignore* `role` instead of rejecting it (both satisfy SEC-06; rejecting makes attacks visible in logs); `requireAdmin` trusts the role inside the JWT, which is only safe because #4 is fixed **and** the JWT secret is moved out of the source (A04, out of A01 scope). #5 does not fix plaintext storage (SEC-01) — that needs hashing (A04).

**7. Failure modes.**
- **Baseline scan = false sense of safety:** 0 alerts for A01 while all 5 issues are exploitable. Unauthenticated DAST without an API spec simply never sees the routes.
- **Checkpoint plan that tests nothing:** with the unexpanded `${USER_TOKEN}` every request got 403 and STT 1 *passed*. A checkpoint is only valid if a positive control (valid token → 200) passes in the same run.
- **Expected code too strict/loose:** checkpoints compare status codes only. A server that answers 200 with an empty list, or 403 but still performs the write, would be judged wrongly — #4 is therefore also verified by reading the role back.
- **Custom rule scope:** `password_in_response.js` only matches the exact key `"password"`; a field named `pwd` or a hash would pass silently.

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
| (huong) `npm run dev` fails: *"Vite requires Node.js version 20.19+"* / `CustomEvent is not defined` | EShop frontends | Machine default is Node 18 | Run the frontends with Node 22 (`nvm use 22`); the backend still works on 18 |
| (huong) `Cannot find module …rolldown-binding…` after switching Node | EShop frontends | `node_modules` installed under Node 18 skipped the native binding | `rm -rf node_modules && npm install` again with Node 22 |
| (huong) ZAP spider error *"status code returned : 404 expected 200"* on the API | ZAP baseline | The backend has no route at `/` | Harmless; target a real endpoint (`-t http://localhost:3000/api/products`) |
| (huong) Every authenticated requestor call returns 403 | ZAP Automation Framework | `${VAR}` is not expanded inside `headers:` → literal `${USER_TOKEN}` sent | Fill values into a temp copy of the plan (`run_a01.sh`); verify with a positive-control request |
| (huong) `mapping values are not allowed here` when loading the plan | ZAP Automation Framework | YAML reads `ECMAScript : Graal.js` as a key | Quote it: `engine: "ECMAScript : Graal.js"` |

---

## 7. References
TODO(all): IEEE style. Original sources only (OWASP Top 10 2025, OWASP WSTG v4.2, CWE, Semgrep docs, ZAP docs, EShop repo).

### 7.1 Research papers (step 5 of the audit frame)
TODO(all): ≥ 1 paper per vulnerability area — venue CORE/CCF rank ≥ B, published in the last 5 years; note the venue and its rank next to each entry.

A05 / A10 (An):
- [P4] H. Su et al., "Splendor: Static detection of stored XSS in modern web applications," in *Proc. 32nd ACM SIGSOFT Int. Symp. Software Testing and Analysis (ISSTA)*, 2023, doi: 10.1145/3597926.3598116. — **ISSTA: CORE A, CCF A** (A05/XSS)
- [P5] H. Zhang et al., "Detecting exception handling bugs in C++ programs," in *Proc. IEEE/ACM 45th Int. Conf. Software Engineering (ICSE)*, 2023, doi: 10.1109/ICSE48619.2023.00133. — **ICSE: CORE A\*, CCF A** (A10, applied to Node callback error handling)

A01 (huong):
- [P1] F. Liu, Y. Zhang, E. Li, W. Meng, Y. Shi, Q. Wang, C. Wang, Z. Lin, and M. Yang, "BACScan: Automatic black-box detection of broken-access-control vulnerabilities in web applications," in *Proc. ACM SIGSAC Conf. Computer and Communications Security (CCS '25)*, Taipei, Taiwan, 2025, pp. 1320–1333, doi: 10.1145/3719027.3744825. — **CCS: CORE A\*, CCF A**
- [P2] Y. Huang, C. Shi, J. Lu, H. Li, H. Meng, and L. Li, "Detecting broken object-level authorization vulnerabilities in database-backed applications," in *Proc. ACM SIGSAC Conf. Computer and Communications Security (CCS '24)*, 2024, pp. 2934–2948, doi: 10.1145/3658644.3690227. — **CCS: CORE A\*, CCF A**
- [P3] D. Corradini, M. Pasqua, and M. Ceccato, "Automated black-box testing of mass assignment vulnerabilities in RESTful APIs," in *Proc. IEEE/ACM 45th Int. Conf. Software Engineering (ICSE)*, 2023. Preprint: arXiv:2301.01261. — **ICSE: CORE A\*, CCF A**

### 7.2 CVE examples (step 2 of the audit frame)
TODO(all): CVE ID · product · year · link to cve.org / NVD.

A05 / A10 (An):
- CVE-2023-34362 · Progress MOVEit Transfer (SQL injection, CWE-89) · 2023 · https://www.cve.org/CVERecord?id=CVE-2023-34362
- CVE-2024-4439 · WordPress Core, Avatar block (stored XSS, CWE-79, CVSS 7.2) · 2024 · https://nvd.nist.gov/vuln/detail/CVE-2024-4439

A01 (huong):
- CVE-2025-29927 · Next.js (middleware authorization bypass, CWE-285) · 2025 · https://nvd.nist.gov/vuln/detail/CVE-2025-29927
- CVE-2024-51479 · Next.js (pathname-based authorization bypass, CWE-285) · 2024 · https://nvd.nist.gov/vuln/detail/CVE-2024-51479

---

## Appendix A — AI Disclosure
TODO(Ngọc): AI tools used for this guide, what they produced, how each output was reviewed. Full declaration: `admin/` AI Usage Declaration.

## Appendix B — Team contribution
TODO(Ngọc): Who wrote which section; link to git log.
