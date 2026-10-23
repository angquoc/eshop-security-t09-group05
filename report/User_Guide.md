# User Guide: Security Testing (SAST / DAST) on EShop

**Course:** CS423 / CSC13003 Software Testing (AI-First 2026)
**Topic:** T09 Security Testing (DAST / SAST). **Team:** Group05
**SUT:** [EShop](https://github.com/ttbhanh/eshop-sut), commit `85af3ba` (Node + Express + SQLite / React + Vite)
**Scope:** Group A: A01, A05, A06, A10, A09, SSRF (split agreed with the other T09 team on 06/10/2026)
**Version:** Draft 0.2. Last updated: 2026-10-23

| Student ID | Name | Owns |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST), A05 Injection, A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP / Burp (DAST), A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI triage, A06, A09, SSRF, editing |

> **Status of this draft:** Sections marked `TODO(owner)` are still being written by that member. Every claim in the finished sections can be reproduced (command, file:line or screenshot). Sources are the original documents (OWASP, NIST, NVD, papers, tool docs), not the AI.

---

## 1. Introduction

### 1.1 Why security testing

Security testing is a type of non-functional testing that uncovers vulnerabilities, threats and risks in a software application. Its goal is to identify the assets worth protecting, the threats and vulnerabilities against them and the resulting risk, and then to drive remediation (lecture S11.1). In short: **find the bug before an attacker does.**

Finding is the easy half. Tools report many warnings, and deciding which ones are real is the main cost. On EShop, 13 Semgrep rulesets produced 13 unique findings: 9 were real but described only **3 root causes** (a hardcoded JWT key, a weak password-reset code and one SQL injection), 2 were false positives and 2 were real but insignificant (§4.4). This guide therefore treats **triage** (real, false positive or need more info) as a core skill, alongside running the tools.

### 1.2 Security principles

The six principles from lecture S11.1, each with an EShop example that we checked in the code.

| Principle | Meaning (lecture S11.1) | EShop example |
| --- | --- | --- |
| Confidentiality | Limiting access to sensitive data managed by a system | Any order can be read without login: `GET /api/orders/:id` has no middleware and no owner filter (`backend/server.js:344–348`) |
| Integrity | Data stays consistent and accurate and cannot be modified by unauthorized entities | Checkout stores the total sent by the client; our PoC stored an order with total 1 (§4.5.4) |
| Authentication | A mechanism verifies the identity of whoever accesses the system | The JWT signing key is hardcoded (`server.js:9`), so anyone who reads the code can forge a login token |
| Authorization | Access is controlled according to roles or permissions | No route checks the role: all `/api/admin/*` routes use only `authenticateToken` (`server.js:100–110`) |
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
| **Tester** | Finds weaknesses, separates real findings from false positives, proves real ones with a reproducible PoC | 13 Semgrep findings triaged against reference labels; A06 coupon and checkout flaws proven with requests (§4.5.4) |
| **Developer** | Fixes the root cause, not one payload | Recompute totals and discounts on the server instead of filtering one bad value (§4.5.4) |
| **SOC** (security operations) | Watches production and responds to attacks | Needs security logs and alerts, which EShop's code does not produce (§4.5.5); without them the SOC cannot see a brute-force or an abused coupon |

A tester's report is only useful to the other two roles if each finding is triaged and reproducible. A static finding without a PoC is a hypothesis.

---

## 2. Install
<!-- Demo scenario 1 per tool: installation -->

### 2.1 EShop (SUT)
TODO(Hương): Steps to run backend + frontend locally (ports, seed accounts for testing). Reference `eshop-sut/setup_guide.md`.

### 2.2 Semgrep CE
TODO(An): Install method used (pip / Docker / WSL), version, verify command, screenshot.

### 2.3 OWASP ZAP
TODO(Hương): Version, install, proxy/browser setup, screenshot.

### 2.4 AI tool setup

**What we used**

| Agent | Model and plan | How it was run |
| --- | --- | --- |
| Claude | `claude-opus-5-5`, Claude Max (paid), effort High | Claude Code; each experiment in a fresh subagent with no file access, so the AI saw only the prompt |
| Claude + Trail of Bits skill | Same model, skill `vulnerability-triage-brocards` 0.1.3 | Installed as a Claude Code plugin |
| ChatGPT | ChatGPT 6 (Plus, paid) and the Free plan with reasoning on | Web chat |
| Gemini | Gemini 3.1 Pro (Plus, student plan) and Gemini 4 Argon (Pro, paid) | Web chat |

**Steps**

1. **Prepare the input.** Semgrep's JSON output (without login) replaces the code with the string `"requires login"`, so the code must be added back. Our script merges the JSON files, removes duplicates and copies the real code with line numbers:
   ```bash
   python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json \
       --out scripts/ai_triage/semgrep_13_findings_input.md
   ```
2. **Pick a prompt** from `scripts/ai_prompt_template.md`: Prompt A (triage), B (PoC draft), C (fix draft), D (business-logic review against the spec). Each prompt has a one-line Vietnamese summary.
3. **Optional skill.** In Claude Code: `/plugin marketplace add trailofbits/skills`, then install `vulnerability-triage-brocards` (we used `claude plugin install vulnerability-triage-brocards@trailofbits --scope user`). We read the plugin first: It contains only Markdown instructions, no hooks or scripts. License CC-BY-SA-4.0.
4. **Other agents.** Open a new chat (ChatGPT: Temporary Chat), keep web search off, paste `scripts/ai_triage/promptA_sent_verbatim.txt` without changes, and save the answer with the model name, plan and a share link.

**Rules:** Never paste secrets, tokens or student IDs; send at most about 20 findings per prompt; save every prompt and raw answer (`scripts/ai_triage/`).

---

## 3. First Test
<!-- Demo scenario 2 per tool: basic features -->

### 3.1 First Semgrep scan
TODO(An): `semgrep --config p/owasp-top-ten` on EShop; finding count by rule; how to read the output.

### 3.2 First ZAP baseline scan
TODO(Hương): Baseline scan on running EShop; alert counts by risk; how to read the report.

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

---

## 4. Advanced Usage
<!-- Demo scenario 3 per tool: complex flows on EShop -->

### 4.1 Record & Playback, Data-driven, Checkpoints
TODO(all): How each of the 3 parts is demonstrated (required by course spec):
| Part | Tool / feature | Where in this guide |
| --- | --- | --- |
| Record & Playback | TODO | TODO |
| Data-driven | TODO | TODO |
| Checkpoints | TODO | TODO |

### 4.2 Custom Semgrep rules
TODO(An): Rule file in `scripts/`, what it catches on EShop, before/after.

### 4.3 Advanced ZAP (active scan, fuzzer, scripts)
TODO(Hương)

### 4.4 AI-assisted triage, PoC and fix, audited

**Step 1: Build a reference you can defend.** Comparing AIs needs correct labels first. We used the warning categories of NIST SP 500-297 §2.9 [3], which says a binary true/false verdict "did not provide adequate resolution". Its five categories map to our three labels: true security or quality weakness = REAL, "not a weakness" = FALSE POSITIVE, "weakness status unknown" = NEED MORE INFO, and **"true but insignificant" = ambiguous, not scored**. Labels were drafted with Claude and then reviewed one by one by a team member against the code; result: 9 real, 2 FP, 2 ambiguous (`scripts/ai_triage/reference_labels.md`).

**Step 2: Same prompt, six setups** (`scripts/ai_triage/comparison_6_runs.md`). Scored on the 11 findings with a clear answer:

| Metric | Claude (Prompt A) | Claude + brocards skill | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Agreement with reference | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Opposite conclusion (real vs FP) | 0 | 0 | 0 | 0 | 0 | 0 |
| Wording on the ambiguous localhost finding | Absolute | Absolute | Hedged | Hedged | Absolute | Absolute |
| Wrong OWASP 2025 to CWE pairs | 3 | n/a | 1 | 9 | 9 | 1 |
| Invented line, file or CVE | 0 | 0 | 0 | 0 | 0 | 0 |

Every disagreement was NEED MORE INFO caused by missing code in the input, not a wrong conclusion. This is a small sample of one run each; it describes these runs and is not a ranking of models.

**Step 3: Business-logic review (Prompt D).** Scanners do not know the requirements. Given the coupon requirement FR-09 and the coupon handlers (`server.js:362–454`), Claude listed all four coupon flaws in the group list (#39 to #42) in about 40 seconds, with no wrong claims, and marked what it could not see (`scripts/ai_triage/promptD_fr09_claude_output.md`). It did not see the checkout handler, so it could not find #38.

**Step 4: Confirm with a real request.** AI abuse requests are hypotheses. A team member replayed them against a local EShop, and every result matched (§4.5.4, screenshots in `admin/weekly/W05/23120061/`).

**Step 5: AI fix vs real fix.** Not done yet for Group A's own areas; Prompt C is ready in the template. The fix directions written by the team are in `docs/audit/A06_A09_SSRF.md` §1.6.

### 4.5 Vulnerability walkthroughs (Group A)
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
TODO(An)

#### 4.5.2 A01 Broken Access Control: BFLA, BOLA, BOPLA
TODO(Hương)

#### 4.5.3 A10 Mishandling of Exceptional Conditions
TODO(An)

#### 4.5.4 A06 Insecure Design: Business flows

Full audit: `docs/audit/A06_A09_SSRF.md` §1 (Vietnamese version: `A06_A09_SSRF_vi.md`).

1. **Overview.** The design lets users break business rules: values the server should compute come from the client, and rules about who, when and how many times are not enforced. Principles: Integrity, Authorization. Seven EShop findings (group list #38 to #44), each tied to a requirement in EShop's README: checkout trusts the client's total (FR-08); coupon threshold uses `>` instead of `>=`, the percent formula is wrong, coupons work without login and the usage limit trusts a client-sent `user_id` (FR-09); an admin can delete their own account; a user can cancel an order that is being shipped (FR-10). Access-control flaws on the same routes are A01 (§4.5.2), not counted here.
2. **CVE.** CVE-2025-6025, Order Tip for WooCommerce up to 1.5.4: no server-side validation of the tip, so a negative tip becomes an unauthorized discount (CWE-602, CVSS 7.5). Same pattern as EShop #38.
3. **Manual detection.** Put each requirement next to the code that should enforce it; list values the server should compute (price, total, discount, user id, status); tamper with requests (negative or boundary values, missing fields, skipped steps).
4. **Tools.** Semgrep: 0 findings on any A06 line. ZAP baseline: only GET requests without login, so it never reached checkout or coupons. AI (Prompt D): found the four coupon flaws in about 40 seconds (§4.4). **Pairing:** The AI reads spec and code; a person confirms each claim with a replayed request.
5. **Paper.** YuraScanner (NDSS 2025, CORE A\*) [6] uses an LLM agent to carry out multi-step web tasks that crawlers miss; it reaches business flows but tests them for XSS, not logic flaws. We found no 2021–2026 paper at a CORE ≥ B venue that directly detects price or coupon abuse; the closest are from 2014 [11], [12].
6. **PoC (run on a local EShop, 23/10/2026).** Coupon `SAVE10` on a 500,000 order without login returned a discount of −4,500,000 and a final amount of 5,000,000 (#40, #41); a total equal to the 300,000 minimum was rejected with HTTP 400 (#39); a checkout with `total_amount: 1` was stored with total 1 (#38). **Fix:** The client sends only product ids, quantities and a coupon code; the server takes prices from the database, checks every coupon rule with the logged-in user, and records coupon usage in one atomic step.
7. **Failure modes.** SAST has no specification; a DAST baseline never reaches the flow; AI is only as good as the requirement and code it is given.

#### 4.5.5 A09 Security Logging & Alerting Failures

Full audit: `docs/audit/A06_A09_SSRF.md` §2.

1. **Overview.** Security events are not recorded or not alerted on, so attacks go unnoticed. Principle: Non-repudiation. In EShop's code, the backend logs only start-up and database messages (`server.js:571`, `database.js:7, 9, 113`); nothing on a failed login, a rejected token or an admin deleting a user. **Scope:** We checked the application code, its dependencies (no logging library) and its console during a local run, not logs outside the application such as a proxy or hosting platform.
2. **CVE.** CVE-2022-30305, Fortinet FortiSandbox and FortiDeceptor: wrong credentials could be entered repeatedly without a log entry (CWE-778).
3. **Manual detection.** List the security events, check each handler for a logging call (`grep -n "console\.\|logger" backend/server.js` finds only line 571), then trigger the events and watch the output.
4. **Tools.** No Semgrep ruleset reports missing logging, and DAST cannot see server logs. A custom rule (a 401/403 handler without a log call) or an AI review is needed.
5. **Paper.** SCLogger (FSE 2024, CORE A\*) [7] combines static analysis and an LLM to predict where logging statements are needed; it targets logging in general, not security events.
6. **PoC.** During the A06 PoC run (login, checkout, coupon requests), the server's console showed nothing beyond its three start-up lines.
7. **Failure modes.** Scanners report code that exists, not code that is missing.

#### 4.5.6 SSRF (A10:2021, now CWE-918 under A01:2025)

Full audit: `docs/audit/A06_A09_SSRF.md` §3.

1. **Overview.** The server fetches a URL that the user controls, reaching internal services. Principle: Confidentiality. **EShop has no SSRF flow:** The backend makes no outbound HTTP request (searched for `http.request`, `axios`, `fetch(` and similar), so this section is theory.
2. **CVE.** CVE-2025-57822, Next.js before 14.2.32 and 15.4.7: misuse of `next()` in middleware could lead to SSRF in self-hosted apps (CWE-918).
3. **Manual detection.** Find every outbound request, trace whether the URL, host or forwarded headers come from the user, then test with internal addresses or a callback server.
4. **Tools.** SAST: taint analysis from input to an HTTP client; DAST: a URL parameter plus an out-of-band callback. On EShop neither has anything to find, and the empty result was confirmed by reading the code.
5. **Papers.** Wessels et al. (USENIX Security 2024, CORE A\*) [8] studied SSRF defenses in 27,078 PHP applications; Artemis (OOPSLA 2025, CORE A) [9] uses an LLM inside taint analysis and found 106 true SSRFs, 24 of which received CVE IDs.
6. **PoC.** Not applicable (no sink).
7. **Failure modes.** "No findings" can mean "no sink" or "the tool could not see the sink"; only a manual check tells them apart.

---

## 5. Failure Modes
<!-- REQUIRED by T09 brief: ≥ 3 real ways the tool can mislead users -->

| # | Tool | How it misleads | Evidence on EShop | How to guard against it |
| --- | --- | --- | --- | --- |
| 1 | Semgrep | **A ruleset's name says nothing about its coverage.** | The SQL injection at `server.js:144` was found only by `p/expressjs`, not by `p/owasp-top-ten` or `p/sql-injection`. None of the 13 rulesets reported the four `dangerouslySetInnerHTML` uses (`frontend-web/src/App.jsx:27`, `pages/Home.jsx:64, 71`, `frontend-admin/src/App.jsx:801`) | Run several rulesets, write custom rules for your framework, and check known weak spots by hand |
| 2 | Semgrep | **Finding count is not vulnerability count, and the location can be wrong.** | The 9 real findings were only 3 root causes; 7 of them were the same hardcoded JWT key. One rule reported the key as `server.js:5–66`, starting at the `require` line; the key is on line 9 | Group findings by root cause before reporting, and open the code at each location |
| 3 | Semgrep | **False positives from missing architecture context.** | A CSRF rule fired although EShop sends its token in a header, not a cookie (`server.js:7`); a timing-attack rule fired on `token == null` (`server.js:103`) | Check the attack's precondition: Are cookies used? Is a secret really compared? |
| 4 | Semgrep, ZAP | **Silent on business logic.** | 0 Semgrep findings on any checkout or coupon line; the ZAP baseline sent only GET requests without login, so it never reached those flows; four coupon flaws and the client-trusted total were still real (§4.5.4) | Review the requirements against the code (by hand or with Prompt D) and replay authenticated requests |
| 5 | Semgrep, ZAP | **Absence is not reported.** | No tool flagged that EShop logs no security events (§4.5.5) | Keep a checklist of events that must be logged and check each handler |
| 6 | AI (Claude, ChatGPT, Gemini) | **Confident wording beyond the evidence, and wrong reference codes.** | On the localhost HTTP finding, 4 of 6 runs said it is safe in absolute terms; all 5 runs that gave OWASP codes paired at least one CWE with the wrong OWASP 2025 category | Score AI against reviewed reference labels; look up every OWASP/CWE code on top10.owasp.org |
| 7 | AI | **Only as good as the input.** | Every AI disagreement was NEED MORE INFO caused by missing code; no run could see the race on the login lockout counter, because the input skipped those lines; a human found it by reading the whole function | Give whole functions, and treat NEED MORE INFO as "go and look", not as "safe" |

---

## 6. Troubleshooting

| Problem | Tool | Cause | Fix |
| --- | --- | --- | --- |
| `failed to connect to the docker API` when running Semgrep | Docker | Docker Desktop was not running | Start Docker Desktop, then rerun |
| Semgrep JSON shows `"requires login"` instead of the code | Semgrep | Semgrep CE without login hides the matched code | Copy the code from the source (`scripts/ai_triage/build_semgrep_input.py` does this) |
| `curl` commands fail in the VS Code terminal | Windows terminal | The terminal was Command Prompt, or PowerShell 5.1, where `curl` is an alias of another command | Use `Invoke-RestMethod` in PowerShell, or run the `curl` commands in Git Bash |
| EShop backend does not start | Node.js | Dependencies not installed | `cd eshop-sut/backend && npm install`, then `node server.js` |
| TODO(An, Hương): Add real problems hit during Semgrep and ZAP setup | | | |

---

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
TODO(all): Add Semgrep and ZAP documentation and the sources used in §2, §3, §4.2, §4.3, §4.5.1 to §4.5.3.

### 7.1 Research papers (step 5 of the audit frame)

| Area | Paper | Venue, year | CORE2023 rank |
| --- | --- | --- | --- |
| A06 | YuraScanner [6] (partial match: reaches business flows, tests for XSS) | NDSS 2025 | A\* |
| A09 | Go Static / SCLogger [7] (logging in general) | FSE 2024 | A\* |
| SSRF | SSRF vs. Developers [8] | USENIX Security 2024 | A\* |
| SSRF | Artemis [9] (LLM-assisted) | OOPSLA 2025 | A |
| A05, A10, A01 | TODO(An, Hương) | | |

Ranks were read from the ICORE portal [13] on 23/10/2026.

### 7.2 CVE examples (step 2 of the audit frame)

| Area | CVE | Product | Published | Source |
| --- | --- | --- | --- | --- |
| A06 | CVE-2025-6025 | Order Tip for WooCommerce ≤ 1.5.4 | 2025-08-15 | https://nvd.nist.gov/vuln/detail/CVE-2025-6025 |
| A09 | CVE-2022-30305 | Fortinet FortiSandbox, FortiDeceptor | 2022-12-06 | https://nvd.nist.gov/vuln/detail/CVE-2022-30305 |
| SSRF | CVE-2025-57822 | Next.js < 14.2.32, < 15.4.7 | 2025-08-29 | https://nvd.nist.gov/vuln/detail/CVE-2025-57822 |
| A05, A10, A01 | TODO(An, Hương): The group list already has candidates (`docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`) | | | |

---

## Appendix A: AI Disclosure

| AI tool | Used for | How the output was checked |
| --- | --- | --- |
| Claude Code (Anthropic), `claude-opus-5-5`, Claude Max | Drafting this guide's sections owned by Ngọc, the audit document, the activity worksheet and the prompt template; running Semgrep and helper scripts; drafting reference labels; triage experiments (Prompt A, Prompt D) | Every file:line was opened in the EShop source; CVEs were checked through the NVD API; paper venues and ranks on the publisher pages and the ICORE portal; reference labels were reviewed one by one by a team member; the timing claim for one finding was measured instead of assumed (`scripts/ai_triage/timing_signal_bench.js`) |
| Trail of Bits skill `vulnerability-triage-brocards` (in Claude Code) | One triage run, used as a comparison method | Scored against the reviewed reference labels; the plugin was read before installation |
| ChatGPT (Plus and Free), Gemini (3.1 Pro Plus and 4 Argon Pro) | Triage runs with the same prompt, for comparison only | Scored against the reference labels; OWASP/CWE codes checked on top10.owasp.org |

The AI did not decide labels, scope or tool choices; team members did. Full declaration: `admin/seminar/Lan2/AI_Usage_Declaration.md`.

## Appendix B: Team contribution

| Section | Written by |
| --- | --- |
| §1, §2.4, §3.3, §4.4, §4.5.4 to §4.5.6, §5, §6 (first rows), §7, Appendices | Nguyễn Thị Ánh Ngọc (with Claude, see Appendix A) |
| §2.2, §3.1, §4.2, §4.5.1, §4.5.3 | TODO(An) |
| §2.1, §2.3, §3.2, §4.3, §4.5.2 | TODO(Hương) |
| §4.1 | TODO(all) |

Commit history: `admin/seminar/Lan2/Git_Commit_Log_Total.md`.
