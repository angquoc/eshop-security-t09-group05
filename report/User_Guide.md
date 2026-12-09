# User Guide: Security Testing (SAST / DAST) on EShop

- **Course:** CS423 / CSC13003 Software Testing (AI-First 2026)
- **Topic:** T09 Security Testing (DAST / SAST)
- **Team:** Group05
- **SUT:** [EShop](https://github.com/ttbhanh/eshop-sut), commit `85af3ba` (Node + Express + SQLite / React + Vite)
- **Scope:** Group A: A01, A05, A06, A10, A09, SSRF (split agreed with the other T09 team on 06/10/2026)
- **Version:** Final (100% submission)
- **Last updated:** 2026-12-09

| Student ID | Name | Owns |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST), A05 Injection, A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP / Burp (DAST), A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI triage, A06, A09, SSRF, editing |

> **Status:** Final version. Every claim can be reproduced (command, file:line or screenshot). Sources are the original documents (OWASP, NIST, NVD, papers, tool docs), not the AI.

## 1. Introduction

### 1.1 Why security testing

Security testing is a type of non-functional testing that uncovers vulnerabilities, threats and risks in a software application. Its goal is to identify the assets worth protecting, the threats and vulnerabilities against them and the resulting risk, and then to drive remediation (lecture S11.1). In short: **find the bug before an attacker does.**

Finding is the easy half. Tools report many warnings, and deciding which ones are real is the main cost. On EShop, 13 Semgrep rulesets produced 13 unique findings: 9 were real but described only **3 root causes** (a hardcoded JWT key, a weak password-reset code and one SQL injection), 2 were false positives and 2 were real but insignificant (§4.4). This guide therefore treats **triage** (real, false positive or need more info) as a core skill, alongside running the tools.

### 1.2 Security principles

The six principles from lecture S11.1, each with an EShop example that we checked in the code.

| Principle | Meaning (lecture S11.1) | EShop example |
| --- | --- | --- |
| Confidentiality | Limiting access to sensitive data managed by a system | Any order can be read without login: `GET /api/orders/:id` has no middleware and no owner filter (`backend/server.js:344–349`) |
| Integrity | Data stays consistent and accurate and cannot be modified by unauthorized entities | Checkout stores the total sent by the client; our PoC stored an order with total 1 (§4.5.4) |
| Authentication | A mechanism verifies the identity of whoever accesses the system | The JWT signing key is hardcoded (`server.js:9`), so anyone who reads the code can forge a login token |
| Authorization | Access is controlled according to roles or permissions | No route checks the role: all `/api/admin/*` routes use only `authenticateToken` (for example `server.js:494`; routes listed in §4.5.2) |
| Availability | Systems and data are available to their users when needed | Two wrong passwords lock an account for 3 minutes (counter `+2`, threshold `>= 3`, `server.js:54–57`), so anyone who knows an email can keep a user locked out (derived from the code, not run) |
| Non-repudiation | Actions cannot be denied later | Failed logins, rejected tokens and admin deletions are not logged anywhere in the application code (§4.5.5) |

### 1.3 Testing approaches: SAST, DAST, IAST, SCA

| Approach | What it inspects (lecture S11.1) | When it runs | Strength | Blind spot seen on EShop | Tool in this guide |
| --- | --- | --- | --- | --- | --- |
| **SAST** | Source code at rest | Before the app runs | Whole codebase, exact file:line | Business rules (A06), missing code (A09), rules it does not have (XSS missed by all 13 rulesets) | Semgrep CE |
| **DAST** | The running application, often with fuzzing | App deployed and running | Sees real responses and runtime configuration | Flows it never reaches (the baseline scan sent only GET requests, without login) | OWASP ZAP |
| **IAST** | Static and dynamic together, instrumenting the running app | During runtime tests | Confirms whether a code flaw is exploitable; fewer false positives | Not used in this project | Mentioned only |
| **SCA** | Open-source components and their known vulnerabilities | On dependency files | Finds vulnerable library versions | Not a source of the Group A findings | `npm audit` (mentioned only) |

### 1.4 Tools covered in this guide

| Tool | Category | Role in this guide | Owner |
| --- | --- | --- | --- |
| Semgrep CE 1.180.0 | SAST | Main static scanner, rulesets, custom rules | An |
| OWASP ZAP 2.17.0 | DAST | Baseline and active scan of the running EShop | Hương |
| Claude (Anthropic) in Claude Code | AI | Triage of SAST output, business-logic review, drafts of PoC and fix | Ngọc |
| Trail of Bits skill `vulnerability-triage-brocards` | AI (skill) | Alternative triage method, compared with our own prompt | Ngọc |
| ChatGPT, Gemini | AI | Same prompt, used to compare agents and plans | Ngọc |

### 1.5 Responsibility line: Tester vs developer vs SOC

| Role | Responsibility | What it means on EShop |
| --- | --- | --- |
| **Tester** | Finds weaknesses, separates real findings from false positives, proves real ones with a reproducible PoC | 13 Semgrep findings triaged against reference labels; four A06 coupon and checkout flaws (#38 to #41) proven with requests (§4.5.4) |
| **Developer** | Fixes the root cause, not one payload | Recompute totals and discounts on the server instead of filtering one bad value (§4.5.4) |
| **SOC** (security operations) | Watches production and responds to attacks | Needs security logs and alerts, which EShop's code does not produce (§4.5.5); without them the SOC cannot see a brute-force or an abused coupon |

A tester's report is only useful to the other two roles if each finding is triaged and reproducible. A static finding without a PoC is a hypothesis.

## 2. Install
<!-- Demo scenario 1 per tool: installation -->

### 2.1 EShop (SUT)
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
  semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin   # §3.1

# pip fallback (Python 3.8+)
python -m pip install semgrep && semgrep --version                 # -> 1.182.1 here
```

Pin the version (`semgrep/semgrep:1.180.0`) so findings are comparable between
members and across weeks. Evidence: `admin/weekly/W04/23120017/01_semgrep_version.png`.

### 2.3 OWASP ZAP
**What it is:** OWASP ZAP (Zed Attack Proxy, now "ZAP by Checkmarx") is an open-source **DAST** tool. It sits between a client and the running app as an HTTP proxy, records traffic, and scans responses (passive) or sends crafted requests (active). It never reads source code — the complement of Semgrep (SAST).

**Install (used in this guide):** the official Docker image, so every member gets the same version without installing Java.

```bash
docker pull ghcr.io/zaproxy/zaproxy:stable          # ~1.5 GB, ZAP 2.17.0 at the time of writing
docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version   # → 2.17.0
```

- `--network host` lets the container reach EShop on `localhost:3000/5173` (Linux; on Windows/macOS Docker Desktop use `host.docker.internal` instead of `localhost`).
- Windows (Git Bash): the ZAP commands in this guide were run on Linux only. As for Semgrep (§2.2), prefix them with `MSYS_NO_PATHCONV=1` and mount `$(pwd -W)` instead of `$PWD`, otherwise Git Bash rewrites the `/zap/wrk` path.
- Results are written to a mounted folder: `-v "$PWD":/zap/wrk:rw`.
- Add-ons used later are already in the image: Automation Framework, Requester, Fuzzer, Graal.js scripting.

**Desktop/proxy mode (for the live demo):** install the desktop app from zaproxy.org (needs Java 17+), then *Quick Start → Manual Explore* opens a browser that is already proxied through ZAP. Every request made while browsing EShop appears in the **History** tab and can be replayed from **Requester** or sent to the **Fuzzer**.

### 2.4 AI tool setup

**What we used**

| Agent | Model and plan | How it was run |
| --- | --- | --- |
| Claude | `claude-opus-5-5`, Claude Max (paid), effort High | Claude Code; each experiment in a fresh subagent with no file access, so the AI saw only the prompt |
| Claude + Trail of Bits skill | Same model, skill `vulnerability-triage-brocards` 0.1.3 | Installed as a Claude Code plugin |
| Claude (Prompt C demo run, 23/10/2026) | Claude Opus 4.8 (model shown in Claude Code), Claude Max, effort High | Claude Code in VS Code with access to the repo, so not isolated and not scored (§4.4 step 5) |
| ChatGPT | ChatGPT 6 (Plus, paid) and the Free plan with reasoning on | Web chat |
| Gemini | Gemini 3.1 Pro (Plus, student plan) and Gemini 4 Argon (Pro, paid) | Web chat |

**Steps**

1. **Scan EShop with 13 public rulesets.** Same Semgrep image as §3.1, no Semgrep login, one run per ruleset so you can see which ruleset finds what, JSON output (run from the repo root in Git Bash):
   ```bash
   OUT=scratchpad/semgrep13; mkdir -p "$OUT"   # scratchpad/ is git-ignored and inside the Docker mount
   for rs in default eslint-plugin-security expressjs insecure-transport javascript jwt nodejsscan \
             owasp-top-ten react secrets security-audit sql-injection xss; do
     MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
       semgrep scan --config p/$rs --metrics=off --json -o $OUT/semgrep_$rs.json \
       eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
   done
   ```
   Result: 13 JSON files. Our saved run is in `admin/weekly/W05/23120061/`; do not write a new run there, it would overwrite that evidence. What each ruleset found, and which ones print a hint to log in for more rules, is in `admin/weekly/W05/23120061/semgrep_extended_triage.md`.

2. **Prepare the input.** Semgrep's JSON output (without login) replaces the code with the string `"requires login"`, so the code must be added back. Our script merges the JSON files, removes duplicates and copies the real code with line numbers:
   ```bash
   python scripts/ai_triage/build_semgrep_input.py "$OUT"/semgrep_*.json \
       --out "$OUT"/semgrep_findings_input.md
   ```
   The input we sent is `scripts/ai_triage/semgrep_13_findings_input.md`, built the same way from the saved run.

3. **Pick a prompt** from `scripts/ai_prompt_template.md`: Prompt A (triage), B (PoC draft), C (fix draft), D (business-logic review against the spec). Each prompt has a one-line Vietnamese summary.
4. **Optional skill.** In Claude Code: `/plugin marketplace add trailofbits/skills`, then install `vulnerability-triage-brocards` (we used `claude plugin install vulnerability-triage-brocards@trailofbits --scope user`). We read the plugin first: It contains only Markdown instructions, no hooks or scripts. License CC-BY-SA-4.0.
5. **Other agents.** Open a new chat (ChatGPT: Temporary Chat), keep web search off, paste `scripts/ai_triage/promptA_sent_verbatim.txt` without changes, and save the answer with the model name, plan and a share link.

**Rules:** Never paste secrets, tokens or student IDs; send at most about 20 findings per prompt; save every prompt and raw answer (`scripts/ai_triage/`).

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

Expect minutes, not seconds: on Windows through Docker Desktop this scan took
about 2.5 minutes (2m28s), and the custom rules of §4.2 about 3 minutes (3m12s),
measured with `time` on 13/11/2026. Adding `--metrics=off` (no usage data sent
to Semgrep) gives the same result: 75 rules, 50 files, 3 findings. Evidence:
`admin/weekly/W08/23120017/semgrep_rerun_13-11.txt`.

The important reading is what is **absent**: none of our seven in-scope A05/A10
bugs were reported, even though `Parsed lines ~100%` means every file was read.
A ruleset named "OWASP Top 10" does not imply coverage of every OWASP bug class.
Full triage: `admin/weekly/W04/23120017/semgrep_triage.md`; evidence
`admin/weekly/W04/23120017/02_semgrep_scan_summary.png`.

### 3.2 First ZAP baseline scan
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
# Admin panel (added 27/11/2026). The default -j browser spider hung in Docker,
# so this run uses the AJAX spider with Chrome (Troubleshooting, §6)
docker run --rm --shm-size=2g --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:5174 -j --ajax-spider -z "-config ajaxSpider.browserId=chrome-headless" -I \
  -r zap_baseline_admin.html -J zap_baseline_admin.json -w zap_baseline_admin.md
```

`-I` keeps the exit code 0 when there are only warnings; `-r/-J/-w` write HTML/JSON/Markdown reports.

**Result on EShop (ZAP 2.17.0; web and API on 16/10/2026 Vietnam time, the report header shows 15/10 in UTC; admin on 27/11/2026):**

| Target | URLs found | WARN | FAIL | PASS | Highest risk |
| --- | --- | --- | --- | --- | --- |
| Web `:5173` | 45 | 9 | 0 | 58 | Medium — CSP not set, anti-clickjacking header missing |
| API `:3000` | 6 | 6 | 0 | 61 | Medium — CORS `*` (Cross-Domain Misconfiguration), CSP |
| Admin `:5174` | 18 endpoints in the report | – | – | – | Medium — CSP not set, anti-clickjacking header missing |

The admin run wrote its three reports but ZAP did not exit, so there is no console summary (URLs, WARN, FAIL, PASS); the count is the report's "Count of total endpoints".

Alert types in the HTML reports (the screenshots on the slide "Baseline: Header warnings, no access bugs"): web 10 (High 0, Medium 2, Low 4, Informational 4), API 6 (High 0, Medium 2, Low 3, Informational 1), admin 14 (High 0, Medium 2, Low 6, Informational 6).

![ZAP baseline report — web](img/zap/03_zap_report_web.png)

**How to read the report:**

1. *Summary of Alerts* — count per risk (High/Medium/Low/Informational). A **WARN** in the console is an alert whose rule is set to warn; **FAIL** would break a CI pipeline (configurable in a rules file).
2. Each alert lists the **rule id** (e.g. `10098`), **CWE**, affected URLs, and **evidence**. Always open the evidence before trusting the alert.
3. Triage on EShop (full tables: `admin/weekly/W04/23120046/zap_triage.md` for web and API, `admin/weekly/W10/23120046/zap_baseline_admin_triage.md` for admin):
   - **True positives** (confirmed with `curl -I`): `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`, missing `X-Content-Type-Options` / `Permissions-Policy`; on the admin panel also missing CSP, `X-Frame-Options` and the three `Cross-Origin-*-Policy` headers (Vite dev server) → A02 Security Misconfiguration.
   - **False positives (6 of 30 alert types; web 3/10, API 0/6, admin 3/14):** "Sensitive information in URL" is Vite's hot-reload WebSocket `?token=`; "Suspicious comments" and "Timestamp disclosure" are inside `node_modules`. The same three appear on the web shop and on the admin panel.
   - **Missed: all 5 A01 issues.** The API spider only reached `/`, `/api`, `/api/products` — no admin, order or profile routes; the admin panel scan, not logged in, only saw the login form and called no API — and a passive scan cannot compare what *different users* are allowed to do. §4.3 shows how to close this gap.

### 3.3 First AI triage

Goal: Give the AI a small set of real findings and check its labels against a reference.

1. Scan EShop with Semgrep (13 public rulesets) and build the input as in §2.4. Result: 13 unique findings, F1 to F13.
2. Send Prompt A with the input. The AI answers one table row per finding: label (REAL / FALSE POSITIVE / NEED MORE INFO), reason quoting the code, location, OWASP/CWE, confidence and what a human must check.
3. Compare with the reference labels (§4.4).

Three rows from the Claude run (`scripts/ai_triage/promptA_claude_output.md`), shortened:

| ID | Finding | AI label | Reference | Why |
| --- | --- | --- | --- | --- |
| F10 | `tainted-sql-string` at `server.js:144` | REAL | REAL | `req.query.search` goes straight into the SQL string |
| F8 | Timing attack at `server.js:103` | FALSE POSITIVE | FP | `token == null` compares with `null`, not a secret |
| F3 | Missing CSRF middleware at `server.js:7` | FALSE POSITIVE | FP | The token is sent in the `Authorization` header, not in a cookie |

The run took about 52 seconds for 13 findings, and its labels matched the reference on all 11 scored findings. That is a good start, but §4.4 and §5 show where the same AI misleads.

## 4. Advanced Usage
<!-- Demo scenario 3 per tool: complex flows on EShop -->

### 4.1 Record & Playback, Data-driven, Checkpoints
How each of the 3 parts required by the course is shown with each tool:

| Part | Semgrep | OWASP ZAP | AI |
| --- | --- | --- | --- |
| Record & Playback | The rules are saved in `scripts/semgrep_eshop_rules.yaml` and run with the pinned image `semgrep/semgrep:1.180.0`, so every run gives the same 39 findings (§4.2) | The Automation Framework `requestor` job replays 7 recorded A01 requests (`scripts/zap/a01_access_control.yaml`, §4.3) | The prompt is saved verbatim (`scripts/ai_triage/promptA_sent_verbatim.txt`) and sent unchanged to the other agents (§2.4, §4.4) |
| Data-driven | `semgrep --test` on the test files in `scripts/tests/`: a line labelled `ruleid:` must match, a line labelled `ok:` must not; 2/2 and 1/1 passed (§4.2) | A second `requestor` job generated from `scripts/zap/a01_bola_orders.csv`: one `GET /api/orders/{id}` per row, expected code taken from the row (§4.3) | One prompt, many inputs: Prompt A on the 13 Semgrep findings (`scripts/ai_triage/semgrep_13_findings_input.md`), then on ZAP alerts (`scripts/ai_triage/promptA_zap_filled.txt`) (§4.4) |
| Checkpoints | `--error` on the custom-rule scan: exit code 1 when a rule matches, so a CI job can block the merge (§4.2). It only says whether any rule matched; the expected result of each labelled line is checked by `semgrep --test` | `responseCode` expected per request; mismatch = finding; positive controls `GET /api/users/me` → 200 and the test user's own orders → 200 (§4.3, §4.5.2) | Each answer is scored against the human-reviewed reference labels (`scripts/ai_triage/reference_labels.md`, §4.4) |

The PoC script `scripts/poc_injection.py` (§4.5.1) uses the same two ideas outside the tools: its SQLi and XSS cases come from a `CASES` table (add a row, not code), each case has a PASS/FAIL check, and any failure gives a non-zero exit code.

### 4.2 Custom Semgrep rules
Because `p/owasp-top-ten` missed every in-scope bug, we wrote three rules aimed
at the exact sinks, then two more for the A10 logic bugs #60 and #61, which were first
found with `grep` (§4.5.3): [`scripts/semgrep_eshop_rules.yaml`](../scripts/semgrep_eshop_rules.yaml).

```bash
# Docker (same image as §2.2), from the repo root in Git Bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
  semgrep/semgrep:1.180.0 semgrep scan --metrics=off \
  --config scripts/semgrep_eshop_rules.yaml \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin

# pip fallback: same arguments without the docker part
semgrep scan --config scripts/semgrep_eshop_rules.yaml \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

| Rule | Catches | Findings on EShop |
| --- | --- | --- |
| `eshop-sqli-template-string` | SQL built with an interpolated template string (CWE-89) | 1 — `server.js:144` |
| `eshop-xss-dangerously-set-innerhtml` | `dangerouslySetInnerHTML` with a non-constant value (CWE-79); a constant string is excluded via `pattern-not` | 4 — `App.jsx:27`, `Home.jsx:64`, `Home.jsx:71`, admin `App.jsx:801` |
| `eshop-sql-error-leak` | `err.message` sent to the client, via `.send(`…`)` or `res.json({ error: err.message })` (CWE-209) | 15 — `server.js:26,36,77,132,149,…,485` |
| `eshop-ignored-callback-err` | A callback receives `err` but never checks it (CWE-754, #61) | 18 (`server.js:70,92,113,…,562`) |
| `eshop-loop-insert-without-transaction` | Rows inserted one by one in a loop with no transaction, so a failure leaves half the data (CWE-460, #60) | 1 (`server.js:213`) |

**Before / after:** in An's A05/A10 scope `p/owasp-top-ten` found **0** (it does
report 3 out-of-scope `hardcoded-jwt-secret` hits); the custom rules find
**20** (1 SQLi + 4 XSS sinks + 15 `err.message` leaks), 0 parse errors. The XSS
rule's AST match beats a plain `grep`, which cannot distinguish a safe constant
from attacker-controlled data. Evidence:
`admin/weekly/W05/23120017/semgrep_custom_rules.txt` / `.json` and
`semgrep_custom_rules_triage.md`. With the two A10 rules the file has five rules
and finds **39** (the 20 above + 18 ignored-`err` callbacks + 1 loop insert
without a transaction); evidence: `admin/weekly/W11/23120017/semgrep_5_rules_scan.txt`.

**Test the rules (data-driven + checkpoint).** Each test file under
`scripts/tests/` labels code lines: a line under `// ruleid: <rule>` must match,
a line under `// ok: <rule>` must not. `semgrep --test` checks every label and
counts per rule. Run **one file per command**: passing the whole folder crashes
with `IndexError: tuple index out of range` (1.180.0 and 1.182.1).

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js
# -> 4/4: ✓ All tests passed   (SQLi, error-leak and the two A10 rules)
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_xss.test.jsx
# -> 1/1: ✓ All tests passed   (XSS rule)
```

Add `--error` to the scan command above and Semgrep exits with a non-zero code
(here `1`) whenever a rule matches, so a CI job can block the merge. Evidence:
`scripts/tests/test_output.txt`, `admin/weekly/W08/23120017/semgrep_rerun_13-11.txt`
(re-run 13/11/2026).

### 4.3 Advanced ZAP (active scan, fuzzer, scripts)
The baseline scan cannot see access-control bugs (§3.2). Two ZAP features close the gap without any extra tool. Everything is in `scripts/zap/` and runs with one command:

```bash
scripts/zap/run_a01.sh [path/to/eshop-sut] [output dir]   # EShop backend must be running on :3000
scripts/zap/run_a01.sh eshop-sut /tmp/zap_run             # your own run: output outside the repo
```

Without arguments the script uses `eshop-sut/` of the repo and writes to `scripts/zap/out/`, next to the committed evidence in `out/before/` and `out/after/`; pass an output folder so a practice run does not add files to the repo.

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
| Admin's orders 1, 3, 4, 6 | 404 | **200 ×4** — every other customer's order is readable | 404 |
| Test user's orders 2, 5 (positive control) | 200 | 200 | 200 (the fix does not block the owner) |
| Missing ids 7–10 | 404 | 404 | 404 |
| **Summary printed by `run_a01.sh`** | | `10 rows, 4 checkpoint mismatches` | `10 rows, 0 checkpoint mismatches` |

Before the fix the difference between 200 (exists) and 404 (missing) also tells an attacker how many orders the shop has. Evidence: `scripts/zap/out/before/zap_a01_run.txt`, `scripts/zap/out/after/zap_a01_run.txt`.

*Interactive variant for the live demo:* right-click `GET /api/orders/1` in the History tab → **Fuzz…** → select the id → payload *Numberzz* 1…10 (or the `order_id` column of the CSV). The Fuzzer shows the same 200/404 pattern but has no expected-code checkpoint and cannot run headless, which is why the repeatable test is the requestor job.

**Active scan** (`zap-full-scan.py`) was not used for A01: its rules mostly target injection-style bugs and it would still lack the second user identity needed to judge authorization.

### 4.4 AI-assisted triage, PoC and fix, audited

**Step 1: Build a reference you can defend.** Comparing AIs needs correct labels first. We used the warning categories of NIST SP 500-297 §2.9 [3], which says a binary true/false verdict "did not provide adequate resolution". Its five categories map to our three labels: true security or quality weakness = REAL, "not a weakness" = FALSE POSITIVE, "weakness status unknown" = NEED MORE INFO, and **"true but insignificant" = ambiguous, not scored**. Labels were drafted with Claude and then reviewed one by one by a team member against the code; result: 9 real, 2 FP, 2 ambiguous (`scripts/ai_triage/reference_labels.md`).

**Step 2: Same input, six runs** (five with Prompt A, one with the brocards skill; `scripts/ai_triage/comparison_6_runs.md`). Scored on the 11 findings with a clear answer:

| Metric | Claude (Prompt A) | Claude + brocards skill | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Agreement with reference | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Opposite conclusion (real vs FP) | 0 | 0 | 0 | 0 | 0 | 0 |
| Wording on the ambiguous localhost finding | Absolute | Absolute | Hedged | Hedged | Absolute | Absolute |
| Wrong OWASP 2025 to CWE pairs | 3 | n/a | 1 | 9 | 9 | 1 |
| Invented line, file or CVE | 0 | 0 | 0 | 0 | 0 | 0 |

Every disagreement was NEED MORE INFO caused by missing code in the input, not a wrong conclusion. This is a small sample of one run each; it describes these runs and is not a ranking of models.

**Step 3: Business-logic review (Prompt D).** Scanners do not know the requirements. Given the coupon requirement FR-09 and the coupon handlers (`server.js:362–454`), Claude listed all four coupon flaws in the group list (#39 to #42) in about 40 seconds, with no wrong claims, and marked what it could not see (`scripts/ai_triage/promptD_fr09_claude_output.md`). It did not see the checkout handler, so it could not find #38. On 06/11/2026 the same prompt was run once per requirement: With FR-08 and the checkout handler it found #38; with FR-19 it found #43; with FR-10 it found #44, but a code comment on line 328 states the rule, so that run does not count as an independent find (`scripts/ai_triage/promptD_fr08_*`, `promptD_fr10_*`, `promptD_fr19_*`).

**Step 4: Confirm with a real request.** AI abuse requests are hypotheses. A team member replayed the requests for #38 to #41 against a local EShop, and every result matched (§4.5.4, screenshots in `admin/weekly/W05/23120061/`). #42 was confirmed by reading the code; #43 and #44 have not been run.

**Step 5: AI fix vs real fix.** Prompt C was run once, for the SQL injection at `server.js:144`, during the demo recording, with Claude Opus 4.8 (`scripts/ai_triage/demo_n04_promptC_sqli_output.md`). The AI fix binds the search term as a parameter and replaces the SQL error message with a generic one, the same root-cause fix as An's real fix (`scripts/poc_fix_comparison.md` §3.1). Difference: The AI fix logs nothing on the server, while the real fix keeps a server-side log; the AI's claim that the PoC checkpoints would now fail was a prediction, not a run. This run had access to the repository, so it is not isolated and is not used in the agent comparison above. That access may explain why it also fixed the error leak: The answer calls the leak "finding #59", the number from our group list. For A06, A09 and SSRF, the fix directions written by the team are in `docs/audit/A06_A09_SSRF.md` §1.6.

### 4.5 Vulnerability walkthroughs
Each vulnerability uses the same 7-step audit frame (see `admin/Phan_cong.md`):

1. Overview (1–2 sentences) + violated principle (Confidentiality / Integrity / Authentication / Authorization / Availability / Non-repudiation)
2. Real-world example: CVE from the last 5 years
3. Manual detection (code reading, hand-crafted requests)
4. Tool detection: Semgrep (SAST), ZAP (DAST), AI; pair 1 traditional + 1 AI feature
5. Research paper on detecting it (venue CORE/CCF rank ≥ B, last 5 years), cited in §7
6. PoC on EShop + fix (AI fix vs real fix)
7. Failure modes: which tool missed it or reported it wrongly

**PoC commitment:** At least 2 reproduced findings: SQL Injection + XSS.

#### 4.5.1 A05 Injection: SQLi, XSS

1. **What it is.** Injection = untrusted input is parsed as code. **SQLi**: the
   product search builds SQL by string interpolation, so input alters the query
   (breaks **Confidentiality** + **Integrity**). **XSS**: user text is rendered as
   raw HTML, so a script runs in a victim's browser session (breaks **Integrity**).

2. **Real-world example.** SQLi — CVE-2023-34362 (Progress MOVEit Transfer, 2023,
   CWE-89). Stored XSS — CVE-2024-4439 (WordPress Core Avatar block, 2024, CWE-79; NVD: CWE-80,
   CVSS 7.2). Both in §7.2.

3. **Manual detection.** Run inside `eshop-sut/` (re-run 13/11/2026):

   ```bash
   # SQL keyword + ${...} inside a backtick string -> server.js:144 only
   # (every other query uses ? placeholders)
   grep -nE '`(SELECT|INSERT|UPDATE|DELETE)[^`]*\$\{' backend/*.js
   # raw-HTML sinks -> App.jsx:27, pages/Home.jsx:64, 71, admin App.jsx:801
   grep -rn "dangerouslySetInnerHTML" frontend-web/src frontend-admin/src
   ```

   The second grep also shows the value each sink prints (`user.name`, the search
   text, the SQL error; admin `App.jsx:801` prints `o.shipping_address` on the
   next line), but it cannot tell a safe constant from user data, so each hit is a
   lead until the PoC (step 6). More grep checks and how they compare with
   Semgrep: `admin/weekly/W04/23120017/semgrep_triage.md` §4.

4. **Tool detection (1 traditional + 1 AI).** *Traditional:* `p/owasp-top-ten`
   found 0; our custom rule (§4.2) found the SQLi, the error leak and all 4 XSS
   sinks. *AI:* feeding the finding + code into the prompt template (§4.4)
   labels the SQL injection at line 144 as *real*; the one recorded fix run
   (Prompt C, §4.4 Step 5) proposes a parameterised query.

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
   instead of `dangerouslySetInnerHTML`. **AI fix:** the one recorded run (§4.4
   Step 5) gives the same root-cause fix for the SQL injection and also hides the
   error, but logs nothing on the server; no AI fix was run for the XSS sinks.
   Details: `scripts/poc_fix_comparison.md`.

7. **Failure modes.** See §5 rows 1–2.

#### 4.5.2 A01 Broken Access Control: BFLA, BOLA, BOPLA
Scope: items **#1–#5** of `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md` (STT below). Every file:line was re-checked against `eshop-sut/backend/server.js`.

| STT | Type (OWASP API 2023) | EShop location | Spec rule broken |
| --- | --- | --- | --- |
| 1 | BFLA (API5) — admin APIs check the token but not `role` | `server.js:100-110` (`authenticateToken`), used alone on the 10 admin and category write routes (`:199, 249, 257, 269, 457, 483, 494, 504, 510, 525`) | SEC-03 |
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
- **How the papers were chosen (16/10 to 24/10/2026).** We looked for papers on detecting broken access control in web applications and kept those at a CORE A\* venue from the last 5 years. Authors, venue, pages and DOI were checked on the publisher pages; ranks were read from the ICORE portal [13]. On 24/10 we checked which papers publish code: [P3] has RestTestGen (GitHub `SeUniVr/RestTestGen`, Java 11, Docker image) and [P1] has code that needs Elasticsearch.
- **Presented in the talk (02/12/2026).** Slide 37 introduces A01 with BACScan and BolaRay. Slide 45 (tool criteria) cites one paper for each of criteria 3 to 5: add or change fields in the request (mass assignment), check write operations and not only the response (BACScan), know who may do what with which object (BolaRay). Both are main slides of the deck (key `M`); the full references are on slide 95. The deck numbers these papers [P2] to [P4].
- **Not re-run.** The papers' tools were not installed or run on EShop: the group left the paper re-run out of the final version on 04/12/2026 (`admin/Yeu_cau_mon_hoc.md`). Our ZAP setup applies the criteria the papers gave: checkpoints on write operations (#2, #4), one order id per row to check ownership (#3), and a request that adds `role` (#4).

**6. PoC on EShop + fix.** `scripts/zap/run_a01.sh` (DB reseeded before and after).

| STT | Request (identity) | Secure answer | EShop before | After `fix_a01.patch` |
| --- | --- | --- | --- | --- |
| 1 | `GET /api/admin/users`, `GET /api/admin/orders` (user token) | 403 | **200** — full user / order lists | 403 |
| 2 | `POST /api/products` (no token) | 401 | **200** — product created | 401 |
| 3 | `GET /api/orders/1` — admin's order (no token / user token) | 401 / 404 | **200 / 200** — order returned | 401 / 404 |
| 4 | `PUT /api/users/me` with `"role":"admin"` (user token) | 400 | **200** — role in DB becomes `admin` | 400, role stays `user` |
| 5 | `GET /api/users/me` (user token) | no `password` field | **High alert** — `password` in JSON | no alert |
| 3 (data-driven) | `GET /api/orders/1…10` from `a01_bola_orders.csv` (user token) | 404 for others' / missing orders, 200 for own | **4 / 10 mismatches** — orders 1, 3, 4, 6 readable | 0 / 10, own orders still 200 |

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

3. **Manual detection.** Three checks, from the repo root (steps 2 and 3 re-run
   13/11/2026):

   ```bash
   # 1. one quote in the search box -> HTTP 500 with the raw SQLITE_ERROR
   curl -s "http://localhost:3000/api/products?search='"
   # 2. callbacks that receive err but never use it on the next line -> 14
   grep -nE -A1 "\(err, ?[A-Za-z_]+\) => \{" eshop-sut/backend/server.js \
     | awk '/^[0-9]+:/{cb=$0; next} /^[0-9]+-/{ if ($0 !~ /(^|[^A-Za-z_])err([^A-Za-z_]|$)/) print cb }' \
     | wc -l
   # 3. a transaction around the CSV import -> prints nothing: there is none
   grep -nE "BEGIN|ROLLBACK|COMMIT" eshop-sut/backend/server.js
   ```

   The `awk` part matches the whole word `err`; a looser `/err/` also matches
   `error:` and finds only 10 of 14 (§5 row 2). The `grep` in step 2 misses
   callbacks written as `function (err, ...)`; the rule `eshop-ignored-callback-err`
   (§4.2) finds all 18.

4. **Tool detection (1 traditional + 1 AI).** *Traditional:* custom rule
   `eshop-sql-error-leak` flags the `err.message` send at `server.js:149`;
   `eshop-ignored-callback-err` flags the 18 ignored-`err` callbacks (#61) and
   `eshop-loop-insert-without-transaction` the CSV import at `server.js:213` (#60);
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
   (the callback at `server.js:390` receives `err` but `:391` reads
   `result.usage_count` without checking it, so a failed query throws).

7. **Failure modes.** #62 (`200 {}` for a missing product) is a semantic/API bug,
   not a confirmed A10 vulnerability — listed to show that not every anomaly is a
   finding. See §5.

#### 4.5.4 A06 Insecure Design: Business flows

Full audit: `docs/audit/A06_A09_SSRF.md` §1 (Vietnamese version: `A06_A09_SSRF_vi.md`).

1. **Overview.** The design lets users break business rules: values the server should compute come from the client, and rules about who, when and how many times are not enforced. Principles: Integrity, Authorization. Seven EShop findings (group list #38 to #44), each tied to a requirement in EShop's README: checkout trusts the client's total (FR-08); coupon threshold uses `>` instead of `>=`, the percent formula is wrong, coupons work without login and the usage limit trusts a client-sent `user_id`, and the client records coupon usage itself (FR-09); an admin can delete their own account (FR-19); a user can cancel an order that is being shipped (FR-10). Access-control flaws on the same routes are A01 (§4.5.2), not counted here.
2. **CVE.** CVE-2025-6025, Order Tip for WooCommerce up to 1.5.4: no server-side validation of the tip, so a negative tip becomes an unauthorized discount (CWE-602, CVSS 7.5). Same pattern as EShop #38.
3. **Manual detection.** Put each requirement next to the code that should enforce it; list values the server should compute (price, total, discount, user id, status); tamper with requests (negative or boundary values, missing fields, skipped steps). To list the values the server takes from the client: `grep -n "req.body" eshop-sut/backend/server.js` (for example `total_amount` on line 299, `user_id` on line 364).
4. **Tools.** Semgrep: 0 findings on any A06 line. ZAP baseline: only GET requests without login, so it never reached checkout or coupons. AI (Prompt D, one run per requirement): found all seven once it was given the requirement and the right handler; #44 was helped by a code comment that states the rule (§4.4). **Pairing:** The AI reads spec and code; a person confirms each claim with a replayed request.
5. **Paper.** YuraScanner (NDSS 2025, CORE A\*) [6] uses an LLM agent to carry out multi-step web tasks that crawlers miss; it reaches business flows but tests them for XSS, not logic flaws. We found no 2021–2026 paper at a CORE ≥ B venue that directly detects price or coupon abuse; the closest are from 2014 [11], [12].
6. **PoC (run on a local EShop, 23/10/2026).** Coupon `SAVE10` on a 500,000 order without login returned a discount of −4,500,000 and a final amount of 5,000,000 (#40, #41); a total equal to the 300,000 minimum was rejected with HTTP 400 (#39); a checkout with `total_amount: 1` was stored with total 1 (#38). #42 was confirmed by reading the code, not with a request; #43 and #44 were not run. **Fix:** The client sends only product ids, quantities and a coupon code; the server takes prices from the database, checks every coupon rule with the logged-in user, and records coupon usage in one atomic step.
7. **Failure modes.** SAST has no specification; a DAST baseline never reaches the flow; AI is only as good as the requirement and code it is given.

#### 4.5.5 A09 Security Logging & Alerting Failures

Full audit: `docs/audit/A06_A09_SSRF.md` §2.

1. **Overview.** Security events are not recorded or not alerted on, so attacks go unnoticed. Principle: Non-repudiation. In EShop's code, the backend logs only start-up and database messages (`server.js:571`, `database.js:7, 9, 113`); nothing on a failed login, a rejected token or an admin deleting a user. **Scope:** We checked the application code, its dependencies (no logging library) and its console during a local run, not logs outside the application such as a proxy or hosting platform.
2. **CVE.** CVE-2022-30305, Fortinet FortiSandbox and FortiDeceptor: wrong credentials could be entered repeatedly without a log entry (CWE-778 per Fortinet, CWE-307 per NVD).
3. **Manual detection.** List the security events, check each handler for a logging call (`grep -n "console\.\|logger" eshop-sut/backend/server.js` from the repo root finds only line 571), then trigger the events and watch the output.
4. **Tools.** No Semgrep ruleset reports missing logging, and DAST cannot see server logs. A custom rule (a 401/403 handler without a log call) or an AI review is needed. **AI logging review (06/11/2026):** Given the login, token-check and admin-delete code, Claude listed 10 security events and marked all of them not logged, while saying that logs outside the code cannot be ruled out (`scripts/ai_triage/promptE_a09_logging_claude_output.md`).
5. **Paper.** SCLogger (FSE 2024, CORE A\*) [7] combines static analysis and an LLM to predict where logging statements are needed; it targets logging in general, not security events.
6. **PoC.** During the A06 PoC run (login, checkout, coupon requests), the server's console showed nothing beyond its three start-up lines.
7. **Failure modes.** Scanners report code that exists, not code that is missing.

#### 4.5.6 SSRF (A10:2021, now CWE-918 under A01:2025)

Full audit: `docs/audit/A06_A09_SSRF.md` §3.

1. **Overview.** The server fetches a URL that the user controls, reaching internal services. Principle: Confidentiality. **EShop has no SSRF flow:** The server makes no outbound HTTP request. The only one in the backend folder is the hand-run test script `test_profile.js`, which calls a fixed localhost URL (`test_profile.js:6`). So this section is theory.
2. **CVE.** CVE-2025-57822, Next.js before 14.2.32 and 15.4.7: misuse of `next()` in middleware could lead to SSRF in self-hosted apps (CWE-918).
3. **Manual detection.** Find every outbound request, trace whether the URL, host or forwarded headers come from the user, then test with internal addresses or a callback server. On EShop, from the repo root: `grep -rnE "http\.request|https\.request|axios|fetch\(|\bgot\b|request\(" eshop-sut/backend --include=*.js --exclude-dir=node_modules` prints only `test_profile.js:1` and `:6`.
4. **Tools.** SAST: taint analysis from input to an HTTP client; DAST: a URL parameter plus an out-of-band callback. On EShop neither has anything to find, and the empty result was confirmed by reading the code.
5. **Papers.** Wessels et al. (USENIX Security 2024, CORE A\*) [8] studied SSRF defenses in 27,078 PHP applications; Artemis (OOPSLA 2025, CORE A) [9] uses an LLM inside taint analysis and found 106 true SSRFs, 24 of which received CVE IDs.
6. **PoC.** Not applicable (no sink).
7. **Failure modes.** "No findings" can mean "no sink" or "the tool could not see the sink"; only a manual check tells them apart.

## 5. Failure Modes
<!-- REQUIRED by T09 brief: ≥ 3 real ways the tool can mislead users -->

| # | Tool | How it misleads | Evidence on EShop | How to guard against it |
| --- | --- | --- | --- | --- |
| 1 | Semgrep (SAST) | A ruleset named for a standard implies coverage it doesn't have | `p/owasp-top-ten` reported 0/7 in-scope A05/A10 bugs although all sink files parsed at ~100% | Confirm per-rule coverage; add custom rules for your sinks (§4.2); never read "0 findings" as "0 bugs" |
| 2 | grep / regex (manual SAST) | Matches the pattern but can't tell safe from unsafe; also silently wrong if the regex is loose | `grep` flags all 4 `dangerouslySetInnerHTML` sinks but would equally flag a safe constant; our ignored-`err` regex first matched 10/14 (hit the word `error`) until tightened | Treat regex hits as leads to verify, not findings; prefer AST rules that check the data source |
| 3 | Semgrep | **A ruleset's name says nothing about its coverage.** | The SQL injection at `server.js:144` was found only by `p/expressjs`, not by `p/owasp-top-ten` or `p/sql-injection`. None of the 13 rulesets reported the four `dangerouslySetInnerHTML` uses (`frontend-web/src/App.jsx:27`, `pages/Home.jsx:64, 71`, `frontend-admin/src/App.jsx:801`) | Run several rulesets, write custom rules for your framework, and check known weak spots by hand |
| 4 | Semgrep | **Finding count is not vulnerability count, and the location can be wrong.** | The 9 real findings were only 3 root causes; 7 of them were the same hardcoded JWT key. One rule reported the key as `server.js:5–66`, starting at the `require` line; the key is on line 9 | Group findings by root cause before reporting, and open the code at each location |
| 5 | Semgrep | **False positives from missing architecture context.** | A CSRF rule fired although EShop sends its token in a header, not a cookie (`server.js:7`); a timing-attack rule fired on `token == null` (`server.js:103`) | Check the attack's precondition: Are cookies used? Is a secret really compared? |
| 6 | Semgrep, ZAP | **Silent on business logic.** | 0 Semgrep findings on any checkout or coupon line; the ZAP baseline sent only GET requests without login, so it never reached those flows; four coupon flaws and the client-trusted total were still real (§4.5.4) | Review the requirements against the code (by hand or with Prompt D) and replay authenticated requests |
| 7 | Semgrep, ZAP | **Absence is not reported.** | No tool flagged that EShop logs no security events (§4.5.5) | Keep a checklist of events that must be logged and check each handler |
| 8 | AI (Claude, ChatGPT, Gemini) | **Confident wording beyond the evidence, and wrong reference codes.** | On the localhost HTTP finding, 4 of 6 runs said it is safe in absolute terms; all 5 runs that gave OWASP codes paired at least one CWE with the wrong OWASP 2025 category; on ZAP alerts, 2 of 4 pairs were wrong (`scripts/ai_triage/demo_n05_promptA_zap_output.md`) | Score AI against reviewed reference labels; look up every OWASP/CWE code on top10.owasp.org |
| 9 | AI | **Only as good as the input.** | Every AI disagreement was NEED MORE INFO caused by missing code; no run could see the race on the login lockout counter, because the input skipped those lines; a human found it by reading the whole function. Prompt D missed #38 when the checkout handler was left out and found it once the handler was added | Give whole functions, and treat NEED MORE INFO as "go and look", not as "safe" |

## 6. Troubleshooting

| Problem | Tool | Cause | Fix |
| --- | --- | --- | --- |
| `failed to connect to the docker API` when running Semgrep | Docker | Docker Desktop was not running | Start Docker Desktop, then rerun |
| Semgrep JSON shows `"requires login"` instead of the code | Semgrep | Semgrep CE without login hides the matched code | Copy the code from the source (`scripts/ai_triage/build_semgrep_input.py` does this) |
| `curl` commands fail in the VS Code terminal | Windows terminal | The terminal was Command Prompt, or PowerShell 5.1, where `curl` is an alias of another command | Use `Invoke-RestMethod` in PowerShell, or run the `curl` commands in Git Bash |
| EShop backend does not start | Node.js | Dependencies not installed | `cd eshop-sut/backend && npm install`, then `node server.js` |
| `npm run dev` fails: *"Vite requires Node.js version 20.19+"* / `CustomEvent is not defined` | EShop frontends | Machine default is Node 18 | Run the frontends with Node 22 (`nvm use 22`); the backend still works on 18 |
| `Cannot find module …rolldown-binding…` after switching Node | EShop frontends | `node_modules` installed under Node 18 skipped the native binding | `rm -rf node_modules && npm install` again with Node 22 |
| ZAP spider error *"status code returned : 404 expected 200"* on the API | ZAP baseline | The backend has no route at `/` | Harmless; target a real endpoint (`-t http://localhost:3000/api/products`) |
| `zap-baseline.py -j` hangs after a Selenium `WebDriverException` (Client spider) or a Firefox `nssFailure2` page (`--ajax-spider`) | ZAP baseline | The browser in the container cannot load the page through ZAP's proxy | Add `--shm-size=2g` and use `-j --ajax-spider -z "-config ajaxSpider.browserId=chrome-headless"`. If ZAP still does not exit, the reports are already written: stop the container |
| Every authenticated requestor call returns 403 | ZAP Automation Framework | `${VAR}` is not expanded inside `headers:` → literal `${USER_TOKEN}` sent | Fill values into a temp copy of the plan (`run_a01.sh`); verify with a positive-control request |
| `mapping values are not allowed here` when loading the plan | ZAP Automation Framework | YAML reads `ECMAScript : Graal.js` as a key | Quote it: `engine: "ECMAScript : Graal.js"` |

## 7. References

[1] OWASP Foundation, "OWASP Top 10:2025," https://top10.owasp.org/2025/ (accessed 23/10/2026).

[2] OWASP Foundation, "OWASP API Security Top 10 2023," https://api-security.owasp.org/ (accessed 23/10/2026).

[3] V. Okun, A. Delaitre, and P. E. Black, "Report on the Static Analysis Tool Exposition (SATE) IV," NIST Special Publication 500-297, 2013, doi: 10.6028/NIST.SP.500-297.

[4] NIST, "National Vulnerability Database," https://nvd.nist.gov/ (CVE entries listed in §7.2; accessed via the NVD API 2.0, 23/10/2026).

[5] Department of Software Engineering, FIT@HCMUS, "Security Testing," lecture slides S11.1, Software Testing CSC13003.

[6] A. Stafeev, T. Recktenwald, G. De Stefano, S. Khodayari, and G. Pellegrino, "YuraScanner: Leveraging LLMs for Task-driven Web App Scanning," in *Proc. NDSS*, 2025, doi: 10.14722/ndss.2025.240388.

[7] Y. Li *et al.*, "Go Static: Contextualized Logging Statement Generation," in *Proc. ACM Int. Conf. Foundations of Software Engineering (FSE)*, 2024.

[8] M. Wessels, S. Koch, G. Pellegrino, and M. Johns, "SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications," in *Proc. 33rd USENIX Security Symposium*, 2024.

[9] Y. Ji, T. Dai, Z. Zhou, Y. Tang, and J. He, "Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-Procedural Path-Sensitive Taint Analysis," in *Proc. ACM OOPSLA*, 2025, doi: 10.1145/3720488.

[10] A. M. Azahari and D. Balzarotti, "An Automated Approach to Reveal Missing Logs Around Sensitive Operations," *ACM Digital Threats: Research and Practice*, 2026, doi: 10.1145/3812653. (Background; journal not ranked by CORE.)

[11] G. Pellegrino and D. Balzarotti, "Toward Black-Box Detection of Logic Flaws in Web Applications," in *Proc. NDSS*, 2014. (Background; older than five years.)

[12] F. Sun, L. Xu, and Z. Su, "Detecting Logic Vulnerabilities in E-Commerce Applications," in *Proc. NDSS*, 2014. (Background; older than five years.)

[13] ICORE, "CORE Conference Portal," https://portal.core.edu.au/conf-ranks/ (CORE2023 ranks; accessed 23/10/2026).

[14] Trail of Bits, "skills" (Claude Code plugins), https://github.com/trailofbits/skills, license CC-BY-SA-4.0; plugin `vulnerability-triage-brocards` 0.1.3, which adapts W. Woodruff, "Brocards for vulnerability triage," 2026.

[15] T. T. B. Hạnh, "EShop SUT," https://github.com/ttbhanh/eshop-sut, commit `85af3ba`.

[16] Semgrep, "Semgrep documentation," https://semgrep.dev/docs/ (incl. "Testing rules," https://semgrep.dev/docs/writing-rules/testing-rules; accessed 23/10/2026).

[17] ZAP, "Baseline scan," https://www.zaproxy.org/docs/docker/baseline-scan/ (accessed 23/10/2026).

[18] ZAP, "Automation Framework," https://www.zaproxy.org/docs/desktop/addons/automation-framework/ (accessed 23/10/2026).

Papers [P1] to [P3] are cited in §4.5.2; [P4] and [P5] are the papers for A05 and A10 (§4.5.1, §4.5.3). All five are listed in §7.1.

### 7.1 Research papers (step 5 of the audit frame)

| Area | Paper | Venue, year | CORE2023 rank |
| --- | --- | --- | --- |
| A06 | YuraScanner [6] (partial match: reaches business flows, tests for XSS) | NDSS 2025 | A\* |
| A09 | Go Static / SCLogger [7] (logging in general) | FSE 2024 | A\* |
| SSRF | SSRF vs. Developers [8] | USENIX Security 2024 | A\* |
| SSRF | Artemis [9] (LLM-assisted) | OOPSLA 2025 | A |
| A05 (XSS) | [P4] Splendor (H. Su *et al.*) | ISSTA 2023 | A |
| A10 | [P5] Detecting exception handling bugs in C++ programs (H. Zhang *et al.*), applied to Node callback error handling | ICSE 2023 | A\* |
| A01 | [P1] BACScan (F. Liu *et al.*) | CCS 2025 | A\* |
| A01 | [P2] BolaRay (Y. Huang *et al.*) | CCS 2024 | A\* |
| A01 | [P3] Mass assignment in REST APIs (D. Corradini *et al.*) | ICSE 2023 | A\* |

Ranks were read from the ICORE portal [13] on 23/10/2026. Full citations:

A06, A09, SSRF (Ngọc):

- [6] A. Stafeev, T. Recktenwald, G. De Stefano, S. Khodayari, and G. Pellegrino, "YuraScanner: Leveraging LLMs for Task-driven Web App Scanning," in *Proc. NDSS*, 2025, doi: 10.14722/ndss.2025.240388. **NDSS: CORE A\*** (A06, partial match: reaches business flows, tests for XSS)
- [7] Y. Li *et al.*, "Go Static: Contextualized Logging Statement Generation," in *Proc. ACM Int. Conf. Foundations of Software Engineering (FSE)*, 2024. **FSE: CORE A\*** (A09, logging in general)
- [8] M. Wessels, S. Koch, G. Pellegrino, and M. Johns, "SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications," in *Proc. 33rd USENIX Security Symposium*, 2024. **USENIX Security: CORE A\*** (SSRF)
- [9] Y. Ji, T. Dai, Z. Zhou, Y. Tang, and J. He, "Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-Procedural Path-Sensitive Taint Analysis," in *Proc. ACM OOPSLA*, 2025, doi: 10.1145/3720488. **OOPSLA: CORE A** (SSRF, LLM-assisted)

A05 / A10 (An):

- [P4] H. Su et al., "Splendor: Static detection of stored XSS in modern web applications," in *Proc. 32nd ACM SIGSOFT Int. Symp. Software Testing and Analysis (ISSTA)*, 2023, doi: 10.1145/3597926.3598116. **ISSTA: CORE A, CCF A** (A05/XSS)
- [P5] H. Zhang et al., "Detecting exception handling bugs in C++ programs," in *Proc. IEEE/ACM 45th Int. Conf. Software Engineering (ICSE)*, 2023, doi: 10.1109/ICSE48619.2023.00098. **ICSE: CORE A\*, CCF A** (A10, applied to Node callback error handling)

A01 (Hương):

- [P1] F. Liu, Y. Zhang, E. Li, W. Meng, Y. Shi, Q. Wang, C. Wang, Z. Lin, and M. Yang, "BACScan: Automatic black-box detection of broken-access-control vulnerabilities in web applications," in *Proc. ACM SIGSAC Conf. Computer and Communications Security (CCS '25)*, Taipei, Taiwan, 2025, pp. 1320–1333, doi: 10.1145/3719027.3744825. **CCS: CORE A\*, CCF A**
- [P2] Y. Huang, C. Shi, J. Lu, H. Li, H. Meng, and L. Li, "Detecting broken object-level authorization vulnerabilities in database-backed applications," in *Proc. ACM SIGSAC Conf. Computer and Communications Security (CCS '24)*, 2024, pp. 2934–2948, doi: 10.1145/3658644.3690227. **CCS: CORE A\*, CCF A**
- [P3] D. Corradini, M. Pasqua, and M. Ceccato, "Automated black-box testing of mass assignment vulnerabilities in RESTful APIs," in *Proc. IEEE/ACM 45th Int. Conf. Software Engineering (ICSE)*, 2023. Preprint: arXiv:2301.01261. **ICSE: CORE A\*, CCF A**

The 3 A01 papers were researched and presented in the talk (slides 37, 45 and 95 of the deck, numbered [P2] to [P4] there); their tools were not re-run. Details in §4.5.2, step 5.

### 7.2 CVE examples (step 2 of the audit frame)

| Area | CVE | Product | Published | Source |
| --- | --- | --- | --- | --- |
| A06 | CVE-2025-6025 | Order Tip for WooCommerce ≤ 1.5.4 | 2025-08-15 | https://nvd.nist.gov/vuln/detail/CVE-2025-6025 |
| A09 | CVE-2022-30305 | Fortinet FortiSandbox, FortiDeceptor | 2022-12-06 | https://nvd.nist.gov/vuln/detail/CVE-2022-30305 |
| SSRF | CVE-2025-57822 | Next.js < 14.2.32, < 15.4.7 | 2025-08-29 | https://nvd.nist.gov/vuln/detail/CVE-2025-57822 |
| A05 (SQLi) | CVE-2023-34362 | Progress MOVEit Transfer (CWE-89) | 2023-06-02 | https://nvd.nist.gov/vuln/detail/CVE-2023-34362 |
| A05 (XSS) | CVE-2024-4439 | WordPress Core, Avatar block (stored XSS; CWE-80 on NVD) | 2024-05-03 | https://nvd.nist.gov/vuln/detail/CVE-2024-4439 |
| A01 | CVE-2025-29927 | Next.js middleware authorization bypass (CWE-285) | 2025-03-21 | https://nvd.nist.gov/vuln/detail/CVE-2025-29927 |
| A01 | CVE-2024-51479 | Next.js pathname-based authorization bypass (CWE-285) | 2024-12-17 | https://nvd.nist.gov/vuln/detail/CVE-2024-51479 |

Publication dates and CWE IDs were checked through the NVD API on 23/10/2026.

## Appendix A: AI Disclosure

Every member used AI. Each row says who used it, for what, and how the output was checked.

| Member | AI tool | Used for | How the output was checked |
| --- | --- | --- | --- |
| Trần Thanh An | Claude Code (Anthropic) | Running EShop locally; running Semgrep and the manual grep checks; writing and running the data-driven PoC (SQLi + stored XSS) and the 3 custom Semgrep rules; drafting §4.5.1 and §4.5.3; finding CVEs and papers; two subagents to review the PoC | Re-ran the PoC (5/5 PASS) and the custom rules (20 findings, 0 parse errors); tested the real fix by hand (payloads return 0 rows, a normal keyword returns 1); every file:line was opened in `eshop-sut/` (this caught a wrong line number for #26); a loose grep (10/14 matches) was fixed by hand |
| Hồ Thùy Hương | Claude Code (Anthropic), `claude-opus-5-5` | Running EShop locally (Node version errors); explaining why the ZAP baseline missed A01; mapping each route to #1 to #5; drafting the ZAP Automation Framework plan (checkpoints, data-driven BOLA job), the passive rule and the A01 fix | Every claim was checked by running ZAP against the live app, which exposed the AI's first plan bug (`${USER_TOKEN}` not expanded, §6); ZAP alerts re-checked with `curl -I`; route positions opened in `server.js`; the fix was accepted only after the "after" run passed all checkpoints |
| Hồ Thùy Hương | Edge TTS, voice `en-US-AndrewNeural` (Microsoft); VieNeu-TTS and faster-whisper, run locally | English narration of the Lần 2 demo video; Vietnamese narration of the theory video, and a listening check for misread words | Reviewed the whole narration script; checked the Vietnamese voice with faster-whisper |
| Nguyễn Thị Ánh Ngọc | Claude Code (Anthropic), `claude-opus-5-5`; Claude Opus 4.8 for the Prompt C demo run (§4.4 step 5) | Drafting the sections listed for Ngọc in Appendix B, the audit document, the activity worksheet and the prompt template; running Semgrep and helper scripts; drafting reference labels; triage experiments (Prompt A, Prompt D); building the slide deck | Every file:line was opened in the EShop source; CVEs were checked through the NVD API; paper venues and ranks on the publisher pages and the ICORE portal; reference labels were reviewed one by one by a team member; the timing claim for one finding was measured instead of assumed (`scripts/ai_triage/timing_signal_bench.js`) |
| Nguyễn Thị Ánh Ngọc | Trail of Bits skill `vulnerability-triage-brocards` (in Claude Code) | One triage run, used as a comparison method | Scored against the reviewed reference labels; the plugin was read before installation |
| Nguyễn Thị Ánh Ngọc | ChatGPT (Plus and Free), Gemini (3.1 Pro Plus and 4 Argon Pro) | Triage runs with the same prompt, for comparison only | Scored against the reference labels; OWASP/CWE codes checked on top10.owasp.org |

The AI did not decide labels, scope or tool choices; team members did. Full declaration: `admin/seminar/Final/AI_Usage_Declaration.md` (in the submission package: `7_AI_Usage_Declaration/`).

## Appendix B: Team contribution

| Section | Written by |
| --- | --- |
| §1, §2.4, §3.3, §4.4, §4.5.4 to §4.5.6, §5 rows 3–9, §6 (first rows), §7, §4.1 (AI column), Appendices, merging all sections | Nguyễn Thị Ánh Ngọc |
| §2.2, §3.1, §4.2, §4.5.1, §4.5.3, §5 rows 1–2, §4.1 (Semgrep column, PoC note) | Trần Thanh An |
| §2.1, §2.3, §3.2, §4.3, §4.5.2, §6 (ZAP and frontend rows), §4.1 (ZAP column) | Hồ Thùy Hương |

Commit history: `6_Git_Commit_Log.md` in the submission package.
