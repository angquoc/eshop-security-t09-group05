# Kịch bản lời thuyết minh — video T09 (lý thuyết + demo)

> Tự sinh từ `fit-video-template/src/T09Demo/plan.ts` — sửa nội dung thì sửa trong `plan.ts` (hoặc gửi góp ý cho agent), không sửa file này.
> Giọng đọc: Edge TTS `en-US-AndrewNeural`, tốc độ +10%. Thời lượng là **ước tính** (~165 từ/phút, tốc độ +10%), số thật có sau khi sinh giọng.
> **Duyệt:** mỗi cảnh ghi người duyệt; đánh dấu [x] khi đồng ý hoặc ghi chú cần sửa ngay dưới cảnh.

## 1. Mở đầu — Ngọc duyệt

### t00_intro — Security Testing on EShop

- [ ] **Duyệt:** Ngọc · 37 từ · ~13s
- **Chữ trên màn hình:**
  - Find the bug before an attacker does
  - SUT: EShop, Node + React web shop
  - Tools: Semgrep, OWASP ZAP, Claude
- **Lời đọc (EN):**

  > Security testing is non-functional testing that uncovers vulnerabilities, threats and risks in an application. Its goal is simple: find the bug before an attacker does. Our system under test is EShop, a Node and React web shop.

### t01_principles_1 — Six security principles (1/2)

- [ ] **Duyệt:** Ngọc · 44 từ · ~16s
- **Chữ trên màn hình:**
  - Confidentiality: orders readable without login
  - Integrity: checkout trusts the client's total
  - Authentication: JWT key hardcoded in code
- **Lời đọc (EN):**

  > The lecture lists six security principles, and EShop breaks every one. Confidentiality: any order can be read without logging in. Integrity: checkout trusts the total sent by the client. Authentication: the signing key is hardcoded, so anyone with the code can forge a login.

### t01_principles_2 — Six security principles (2/2)

- [ ] **Duyệt:** Ngọc · 36 từ · ~13s
- **Chữ trên màn hình:**
  - Authorization: admin routes skip the role check
  - Availability: two wrong passwords lock accounts
  - Non-repudiation: no security events logged
- **Lời đọc (EN):**

  > Authorization: admin routes never check the user's role. Availability: two wrong passwords lock an account for three minutes, so anyone who knows an email can lock that user out. Non-repudiation: the application logs no security events.

### t02_approaches — SAST, DAST, IAST, SCA and AI

- [ ] **Duyệt:** Ngọc · 42 từ · ~15s
- **Chữ trên màn hình:**
  - SAST reads code at rest: Semgrep
  - DAST attacks the running app: ZAP
  - IAST combines both; SCA checks dependencies
  - AI triages and suggests fixes: Claude
- **Lời đọc (EN):**

  > SAST reads source code at rest; we use Semgrep. DAST attacks the running application; we use OWASP ZAP. IAST combines both, and SCA checks third-party dependencies. AI helps triage findings and suggest fixes, but every claim is checked by a real run.

## 2. Semgrep (SAST) — An duyệt

### t10_semgrep — Semgrep: rules over source code

- [ ] **Duyệt:** An · 36 từ · ~13s
- **Chữ trên màn hình:**
  - Parses code, never runs the app
  - Matches code against YAML rules
  - Pinned Docker image: Semgrep 1.180.0
- **Lời đọc (EN):**

  > Semgrep is a static analysis scanner. It parses the source code and matches it against rules, without running the application. We used the official Docker image, pinned to one version, so every member gets comparable results.

### t11_injection — A05 Injection and A10 error handling

- [ ] **Duyệt:** An · 39 từ · ~14s
- **Chữ trên màn hình:**
  - Injection: input parsed as code
  - SQLi: search SQL built by interpolation
  - XSS: user text rendered as raw HTML
  - A10: raw database errors reach the client
- **Lời đọc (EN):**

  > Injection means untrusted input is parsed as code. EShop builds its product search SQL by string interpolation, and renders some user text as raw HTML. Error handling is weak too: raw database errors are sent back to the client.

### t12_ruleset_gap — A ruleset's name is not its coverage

- [ ] **Duyệt:** An · 38 từ · ~14s
- **Chữ trên màn hình:**
  - OWASP ruleset: 0 of 7 in-scope bugs
  - Custom rules target EShop's own sinks
  - Pattern match beats a plain grep
- **Lời đọc (EN):**

  > The OWASP Top Ten ruleset reported none of our seven injection and error-handling bugs. So we wrote custom rules for EShop's own sinks. Unlike a plain grep, a Semgrep pattern can tell a safe constant from attacker-controlled data.

### 🎬 a_a01_install — Install: Semgrep

- [ ] **Duyệt:** An · 14 từ · ~5s
- **Clip:** `an_a01_install.mp4` giây 0–10.3, tốc độ ×1 · nhãn trên clip: "Install: Semgrep"
- **Lời đọc (EN):**

  > Semgrep is installed, and the version check prints one point one eighty-two point one.

### 🎬 a_a02_owasp — Basic: OWASP Top Ten ruleset

- [ ] **Duyệt:** An · 30 từ · ~11s
- **Clip:** `an_a02_scan_owasp.mp4` giây 0–15.9, tốc độ ×1 · nhãn trên clip: "Basic: OWASP Top Ten ruleset"
- **Lời đọc (EN):**

  > A basic scan with the OWASP Top Ten ruleset runs seventy-five rules on fifty files and reports only three findings, all a hardcoded JWT secret. No SQL injection, no XSS.

### 🎬 a_a03_custom — Complex: custom EShop rules

- [ ] **Duyệt:** An · 24 từ · ~9s
- **Clip:** `an_a03_more_rules.mp4` giây 0–25, tốc độ ×1.5 · nhãn trên clip: "Complex: custom EShop rules"
- **Lời đọc (EN):**

  > With the team's three custom rules, Semgrep reports twenty findings: the SQL injection in the product search, the dangerously-set-inner-HTML sinks, and leaked error messages.

### 🎬 a_a04_replay — Record & Playback: saved rule file

- [ ] **Duyệt:** An · 23 từ · ~8s
- **Clip:** `an_a04_replay.mp4` giây 0–17.9, tốc độ ×1.5 · nhãn trên clip: "Record & Playback: saved rule file"
- **Lời đọc (EN):**

  > Record and playback for SAST: the rules are saved in a file, so running the same command again gives the same twenty findings.

### 🎬 a_a05_test — Data-driven: semgrep --test

- [ ] **Duyệt:** An · 21 từ · ~8s
- **Clip:** `an_a05_rule_test.mp4` giây 0–28.2, tốc độ ×2.2 · nhãn trên clip: "Data-driven: semgrep --test"
- **Lời đọc (EN):**

  > Data-driven: semgrep test runs the rules against labelled sample files. Both test files pass, two of two and one of one.

### 🎬 a_a06_gate — Checkpoint: --error exit code

- [ ] **Duyệt:** An · 25 từ · ~9s
- **Clip:** `an_a06_error_gate.mp4` giây 0–15.9, tốc độ ×1 · nhãn trên clip: "Checkpoint: --error exit code"
- **Lời đọc (EN):**

  > Checkpoint: with the error flag, Semgrep reports sixteen findings in the backend and exits with code one, so a CI pipeline can block the build.

### 🎬 a_a07_sqli — PoC: SQL injection

- [ ] **Duyệt:** An · 26 từ · ~9s
- **Clip:** `an_a07_poc_sqli.mp4` giây 0–14.5, tốc độ ×1 · nhãn trên clip: "PoC: SQL injection"
- **Lời đọc (EN):**

  > Proof of concept: An's script runs the injection cases against the live EShop. All five checkpoints pass, and one of them returns the admin's plaintext password.

### 🎬 a_a08_xss — PoC: stored XSS through the user name

- [ ] **Duyệt:** An · 25 từ · ~9s
- **Clip:** `an_a08_poc_xss.mp4` giây 0–43.8, tốc độ ×3 · nhãn trên clip: "PoC: stored XSS through the user name"
- **Lời đọc (EN):**

  > Stored XSS: a user registers with an HTML name. After logging in, the header renders the name as raw HTML, and the injected script runs.

## 3. OWASP ZAP (DAST) — Hương duyệt

### t20_a01 — A01 Broken Access Control

- [ ] **Duyệt:** Hương · 43 từ · ~16s
- **Chữ trên màn hình:**
  - BFLA: user token calls admin APIs
  - BOLA: read any order by its id
  - BOPLA: set your own role, see passwords
- **Lời đọc (EN):**

  > Broken access control lets a caller do what their identity should not allow. Function level: a normal user calls admin APIs. Object level: anyone reads any order by its id. Property level: a user sets their own role, and the API returns passwords.

### t21_baseline_gap — Why a baseline scan misses A01

- [ ] **Duyệt:** Hương · 37 từ · ~13s
- **Chữ trên màn hình:**
  - Never logs in: one identity only
  - No API spec: spider misses routes
  - Passive rules cannot judge permissions
- **Lời đọc (EN):**

  > A ZAP baseline scan spiders the site and only inspects the responses. It never logs in, has no API specification, and cannot compare what two different users may do. So it finds none of the access-control bugs.

### 🎬 h_d01_install — Install: ZAP Docker image + ZAP Desktop

- [ ] **Duyệt:** Hương · 21 từ · ~8s
- **Clip:** `huong_d01_install-3.mp4` giây 0–34.5, tốc độ ×3 · nhãn trên clip: "Install: ZAP Docker image + ZAP Desktop"
- **Lời đọc (EN):**

  > We install ZAP from its official Docker image, and also start ZAP Desktop, which records every request sent through its proxy.

### 🎬 h_d02_baseline — Basic: baseline scan of the API

- [ ] **Duyệt:** Hương · 35 từ · ~13s
- **Clip:** `huong_d02_baseline.mp4` giây 30–134.5, tốc độ ×5 · nhãn trên clip: "Basic: baseline scan of the API"
- **Lời đọc (EN):**

  > A baseline scan of the API ends with header warnings only. The report lists no high alert, and not one alert says a normal user can call an admin API: a false sense of safety.

### 🎬 h_d03_manual — Manual check with curl

- [ ] **Duyệt:** Hương · 19 từ · ~7s
- **Clip:** `huong_d03_manual.mp4` giây 0–26.3, tốc độ ×2 · nhãn trên clip: "Manual check with curl"
- **Lời đọc (EN):**

  > By hand: with the test user's token, the admin users API answers two hundred instead of four oh three.

### t22_automation — ZAP Automation Framework

- [ ] **Duyệt:** Hương · 39 từ · ~14s
- **Chữ trên màn hình:**
  - Record & Playback: replay recorded requests
  - Checkpoints: the secure status code
  - Data-driven: one request per CSV row
  - Custom passive rule in JavaScript
- **Lời đọc (EN):**

  > The answer is identity-aware testing with ZAP's Automation Framework. A requestor job replays recorded requests. Each request states the status code a secure server must return, so every mismatch is a finding. A CSV file drives the order checks.

### 🎬 h_d04_record — Record & Playback in ZAP Desktop

- [ ] **Duyệt:** Hương · 27 từ · ~10s
- **Clip:** `huong_d04_record_replay.mp4` giây 0–78, tốc độ ×5 · nhãn trên clip: "Record & Playback in ZAP Desktop"
- **Lời đọc (EN):**

  > Record and playback: ZAP Desktop records every request of the admin panel in its History, and any recorded request can be replayed from the Manual Request Editor.

### 🎬 h_d05_checkpoints — Checkpoints: A01 plan before the fix

- [ ] **Duyệt:** Hương · 27 từ · ~10s
- **Clip:** `huong_d05_checkpoints-2.mp4` giây 5–68.5, tốc độ ×4 · nhãn trên clip: "Checkpoints: A01 plan before the fix"
- **Lời đọc (EN):**

  > The automation plan states the secure status code for each request. Every warning is a failed checkpoint: EShop answered two hundred, and the test user became admin.

### 🎬 h_d06_data_driven — Data-driven: order checks from a CSV

- [ ] **Duyệt:** Hương · 23 từ · ~8s
- **Clip:** `huong_d06_data_driven-1.mp4` giây 0–37.5, tốc độ ×2.5 · nhãn trên clip: "Data-driven: order checks from a CSV"
- **Lời đọc (EN):**

  > Data-driven: the order checks come from a CSV file. The admin's orders are readable by the test user: ten rows, four checkpoint mismatches.

### 🎬 h_d06_fuzzer — Data-driven: ZAP Fuzzer on order ids

- [ ] **Duyệt:** Hương · 23 từ · ~8s
- **Clip:** `huong_d06_data_driven-fuzzer.mp4` giây 40–146.5, tốc độ ×8 · nhãn trên clip: "Data-driven: ZAP Fuzzer on order ids"
- **Lời đọc (EN):**

  > The ZAP Fuzzer enumerates order ids one to ten: ids one to three return two hundred, four to ten return four oh four.

### 🎬 h_d07_rule — Custom passive rule: password in response

- [ ] **Duyệt:** Hương · 19 từ · ~7s
- **Clip:** `huong_d07_custom_rule.mp4` giây 6–40, tốc độ ×3 · nhãn trên clip: "Custom passive rule: password in response"
- **Lời đọc (EN):**

  > A custom passive rule flags JSON responses that contain a password field, and raises a high alert on EShop.

### 🎬 h_d08_patch — The fix

- [ ] **Duyệt:** Hương · 18 từ · ~7s
- **Clip:** `huong_d08_fix_after-1.mp4` giây 3–45, tốc độ ×4.5 · nhãn trên clip: "The fix"
- **Lời đọc (EN):**

  > The fix adds role and owner checks, rejects a role field in profile updates, and stops returning passwords.

### 🎬 h_d08_after — Same plan after the fix

- [ ] **Duyệt:** Hương · 16 từ · ~6s
- **Clip:** `huong_d08_fix_after-3.mp4` giây 3–40.8, tốc độ ×4 · nhãn trên clip: "Same plan after the fix"
- **Lời đọc (EN):**

  > After the patch, the same plan succeeds: zero mismatches, and the test user stays a user.

## 4. Claude (AI) — Ngọc duyệt

### t30_ai_template — One prompt template for every tool

- [ ] **Duyệt:** Ngọc · 33 từ · ~12s
- **Chữ trên màn hình:**
  - Input: Semgrep JSON or ZAP JSON
  - Label: real, false positive, need info
  - Every reason must quote the code
- **Lời đọc (EN):**

  > Our AI part reuses one prompt template for both SAST and DAST output. For each finding, the model answers real, false positive or need more info, and its reason must quote the code.

### 🎬 n_n01_template — The shared AI prompt template

- [ ] **Duyệt:** Ngọc · 26 từ · ~9s
- **Clip:** `ngoc_n01_template.mp4` giây 0–46.7, tốc độ ×3 · nhãn trên clip: "The shared AI prompt template"
- **Lời đọc (EN):**

  > The template in the repository holds four prompts: triage, proof of concept, fix, and business-logic review, plus rules such as never pasting secrets into the AI.

### 🎬 n_n02_triage — Prompt A: Claude triages 13 Semgrep findings

- [ ] **Duyệt:** Ngọc · 34 từ · ~12s
- **Clip:** `ngoc_n02_triage.mp4` giây 0–118.5, tốc độ ×6 · nhãn trên clip: "Prompt A: Claude triages 13 Semgrep findings"
- **Lời đọc (EN):**

  > A helper script merges thirteen Semgrep findings with the real code. In a fresh Claude session, Prompt A labels each one: the SQL injection is real, the CSRF and token-null findings are false positives.

### t31_ai_compare — Six AI setups, scored against references

- [ ] **Duyệt:** Ngọc · 41 từ · ~15s
- **Chữ trên màn hình:**
  - Reference labels based on NIST SP 500-297
  - No opposite conclusion on 11 findings
  - Gaps: missing code, overconfidence, wrong codes
- **Lời đọc (EN):**

  > Before scoring the AI, we built reference labels based on NIST SP 500-297. Across six setups with Claude, ChatGPT and Gemini, no run reached the opposite conclusion. They differed where code was missing, wording was overconfident, or OWASP codes were wrong.

### 🎬 n_n03_compare — Six AI setups vs reference labels

- [ ] **Duyệt:** Ngọc · 22 từ · ~8s
- **Clip:** `ngoc_n03_compare.mp4` giây 0–38.1, tốc độ ×3 · nhãn trên clip: "Six AI setups vs reference labels"
- **Lời đọc (EN):**

  > In the comparison table, Claude matches eleven of eleven, the other setups ten of eleven, and no run reaches the opposite conclusion.

### 🎬 n_n04_fix — Prompt C: AI fix vs real fix (SQLi)

- [ ] **Duyệt:** Ngọc · 40 từ · ~15s
- **Clip:** `ngoc_n04_ai_fix.mp4` giây 0–42.8, tốc độ ×2.3 · nhãn trên clip: "Prompt C: AI fix vs real fix (SQLi)"
- **Lời đọc (EN):**

  > AI fix versus real fix for the SQL injection. Claude binds the search term as a parameter and stops leaking the database error, the same direction as An's real fix. The real fix also logs the error on the server.

### 🎬 n_n05_zap — Same Prompt A on ZAP alerts

- [ ] **Duyệt:** Ngọc · 33 từ · ~12s
- **Clip:** `ngoc_n05_zap_input.mp4` giây 0–64.9, tốc độ ×3.6 · nhãn trên clip: "Same Prompt A on ZAP alerts"
- **Lời đọc (EN):**

  > The same Prompt A, fed with Hương's ZAP alerts: Claude marks the CORS wildcard, the X-Powered-By header and the missing content-type header as real, and asks for more information on the password alert.

### t32_ai_logic — AI on business logic

- [ ] **Duyệt:** Ngọc · 33 từ · ~12s
- **Chữ trên màn hình:**
  - Input: coupon requirement plus code
  - Four coupon-rule violations in ~40 s
  - Missed by Semgrep and ZAP baseline
  - Confirmed with real requests
- **Lời đọc (EN):**

  > Given the coupon requirement and the code, Claude found four coupon-rule violations in about forty seconds. Semgrep and the ZAP baseline missed all of them, and we confirmed each one with real requests.

## 5. Tổng kết — cả nhóm

### t40_failure_modes — How the tools mislead

- [ ] **Duyệt:** All · 40 từ · ~15s
- **Chữ trên màn hình:**
  - Semgrep: ruleset name is not coverage
  - ZAP: clean baseline is false safety
  - AI: only as good as its input
  - All: silent on business logic
- **Lời đọc (EN):**

  > Every tool misled us somewhere. A ruleset's name says nothing about its coverage. A clean baseline scan is a false sense of safety. AI is only as good as the code it is given. And no scanner checks business logic.

### t41_outro — Pair every tool with a real run

- [ ] **Duyệt:** All · 29 từ · ~11s
- **Chữ trên màn hình:**
  - SAST, DAST and AI find different bugs
  - Confirm each finding with a PoC
  - Group05 · T09 Security Testing
- **Lời đọc (EN):**

  > SAST, DAST and AI each found bugs the others missed. Use them together, and confirm every finding with a real run before you report it. Thank you for watching.

---

**Tổng thời lượng lời đọc: ~6 phút 54 giây** (38 cảnh). Thời lượng video thật dài hơn vì cảnh demo kéo theo độ dài clip (xem bản render). Cảnh 🎬 = clip quay màn hình; lời đọc chỉ mô tả đúng những gì clip hiển thị.
