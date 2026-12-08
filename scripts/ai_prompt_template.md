# AI Prompt Template: Security Finding Triage (Group05, T09)

**Status:** Draft 0.5 (2026-11-06). Prompt A tested on 13 real Semgrep findings with 6 agent/plan combinations, scored against human-reviewed reference labels (sections 6–8). Prompt D run on FR-09 (23/10) and on FR-08, FR-10, FR-19 (06/11). Prompt E (logging review, section 5b) added and run once (06/11). Prompt C run once during the demo recording, not isolated (`scripts/ai_triage/demo_n04_promptC_sqli_output.md`). Prompt B not run yet.
**Owner:** Ngọc. **Used by:** Whole team, each on their own findings.
**Main AI:** Claude (Anthropic). **Comparison agents:** ChatGPT (OpenAI), Gemini (Google).

> For every run, record the exact model name and plan (free / paid) in the log (section 6): Results differ between models and plans, so a comparison is only fair when each row says what was used.

> Purpose: One reusable set of prompts that takes output from any scanner (Semgrep JSON/SARIF, ZAP JSON) and asks the AI to:
> 1. Triage each finding as **real**, **false positive** or **need more info** (same labels as the activity worksheet).
> 2. Draft a PoC for real findings.
> 3. Draft a fix, which we then compare with the real fix.
> 4. Review business logic against the spec (for flaws scanners miss, e.g. A06).
>
> Every AI output is a draft. A team member must verify it against EShop code or a real EShop response before it goes into the report.

---

## 0. Rules before using any prompt

- **Do not paste:** Secrets, tokens, real passwords, student IDs or course-private content (Seminar_Guide, AI policy).
- **Keep it small:** Send at most ~20 findings per prompt. Larger scans: Split by rule or by file.
- **Same input for every agent:** When comparing agents, use the exact same prompt and the exact same input file.
- **Save everything:** Prompt, input file name, raw AI answer, and your verdict go into the log (section 6). This is our evidence.
- **Code context:** If the scanner output has no code snippet, add the lines yourself (copy from `eshop-sut/`, with file:line).

---

## 1. Input preparation

| Source | Format | Fields to keep | Owner |
| --- | --- | --- | --- |
| Semgrep | JSON (`--json`) or SARIF (`--sarif`) | `check_id`, `extra.message`, `extra.severity`, `path`, `start.line` / `end.line`, `extra.metadata.cwe` / `owasp`. Code snippet `extra.lines` is the string `"requires login"` when not logged in, so copy the code from the source | An |
| OWASP ZAP | JSON report (`-J`) | Per alert in `site[].alerts[]`: `name`, `riskdesc`, `confidence`, `cweid`, `solution`; per item in `instances[]`: `uri`, `method`, `param`, `attack`, `evidence` | Hương |
| Manual review | Markdown table | Finding, file:line, why it looks wrong | Each member |

Field names above were checked on real output: Semgrep 1.180.0 (`admin/weekly/W05/23120061/semgrep_*.json`) and ZAP 2.17.0 (`admin/weekly/W04/23120046/zap_baseline_api.json`).

**Semgrep helper script:** `scripts/ai_triage/build_semgrep_input.py` merges several Semgrep JSON files, drops duplicates, adds the real code around each line, and writes one Markdown input with no human labels:

```bash
python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json \
    --out scripts/ai_triage/semgrep_13_findings_input.md
```

ZAP: No helper script yet; copy the fields above by hand.

---

## 2. Prompt A: Triage

**When:** Right after a scan, to classify findings.
**Tóm tắt (VI):** Đưa output Semgrep/ZAP kèm code, AI gán nhãn REAL / FALSE POSITIVE / NEED MORE INFO cho từng finding, nêu lý do có trích dòng code và việc người phải kiểm lại.

```text
You are a security tester auditing EShop, a deliberately vulnerable web shop
(Node.js + Express + SQLite backend, React + Vite frontend).

Below are findings from {TOOL_NAME} ({SAST | DAST}). For EACH finding:
1. Label: REAL, FALSE POSITIVE, or NEED MORE INFO.
2. Reason: One or two sentences. Quote the exact code line(s) or HTTP evidence you rely on.
3. Location: file:line (SAST) or METHOD URL + parameter (DAST).
4. OWASP Top 10 2025 category and CWE ID, only if you are confident.
5. Confidence: High, Medium or Low.
6. What a human must check to confirm your label.

Rules:
- Use only the code and evidence given below. Do not assume code you cannot see.
- If the evidence is not enough, answer NEED MORE INFO and say exactly what is missing.
- Do not invent CVE IDs, file names, line numbers or library versions.

Answer as a Markdown table with columns:
ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check

Findings:
{PASTE FINDINGS HERE}

Relevant code (if not included above):
{PASTE CODE WITH file:line}
```

---

## 3. Prompt B: PoC draft

**When:** For a finding confirmed REAL by a human.
**Tóm tắt (VI):** Với finding người đã xác nhận là thật, AI viết nháp PoC tối thiểu (lệnh curl, response mong đợi khi còn lỗi và khi đã sửa), không dùng payload phá hoại.

```text
Context: EShop (Node.js + Express + SQLite), running locally for an authorised
classroom security test. Base URL: {BASE_URL}. Test account: {TEST_ACCOUNT_ROLE}.

Finding (confirmed by a human tester):
{FINDING: type, file:line, code snippet or HTTP request}

Write a minimal proof of concept that demonstrates the issue:
1. Exact request(s) as a curl command (or step-by-step browser actions).
2. Expected response that proves the vulnerability.
3. Expected response if the vulnerability were fixed.
4. Any precondition (logged in, role, existing data).

Keep it to the minimum needed to prove the issue. No destructive payloads.
```

**Status:** Not run yet. Planned: An (SQLi + 1 XSS), Hương (1 BFLA or BOLA).

---

## 4. Prompt C: Fix draft (AI fix vs real fix)

**When:** After the PoC works. The real fix is written or checked by a human.
**Tóm tắt (VI):** AI đề xuất bản sửa dạng diff, giải thích vì sao sửa đúng gốc lỗi, cái gì có thể hỏng và cách test lại; sau đó so với bản sửa thật do người viết.

```text
Finding: {TYPE} at {file:line}
Vulnerable code:
{PASTE CODE}

Propose a fix:
1. The changed code only (diff format).
2. Why it fixes the root cause, not just this one payload.
3. What could break (functionality, other callers).
4. How to test that the fix works (re-run the PoC, expected result).
```

Then fill the comparison:

| Finding | AI fix | Real fix | Same root cause fixed? | Side effects | Verdict |
| --- | --- | --- | --- | --- | --- |
| SQLi (A05, `server.js:144`) | Prompt C run of 23/10/2026 (`scripts/ai_triage/demo_n04_promptC_sqli_output.md`) | `scripts/poc_fix_comparison.md` §3.1 (An) | Yes | AI fix logs nothing on the server; its PoC result was a prediction, not a run | Same root-cause fix; not isolated (it read the repo) |

---

## 5. Prompt D: Business logic review (spec vs code)

**When:** For flaws that SAST/DAST rarely catch (A06 Insecure Design, part of A01). This is the "AI as reviewer" angle.
**Tóm tắt (VI):** Đưa một yêu cầu chức năng (FR) và đoạn code thực hiện nó, AI kiểm từng quy tắc có được code ép buộc không, chỉ ra cách lạm dụng và giá trị nào đang tin client.

```text
Here is a functional requirement from the EShop spec:
{PASTE FR-xx FROM eshop-sut README / api_specification.md}

Here is the code that implements it:
{PASTE HANDLER WITH file:line}

1. Does the code enforce every rule in the requirement? List each rule: Enforced / Not enforced / Partly.
2. For each rule not enforced: How could a user abuse it (one concrete request)?
3. Is any value trusted from the client that the server should compute or check itself?
4. Quote the exact lines that support each answer.

Use only the requirement and code above. If something depends on code not shown, say so.
```

**Status:** Run once on 23/10/2026 (Claude, ~40 s) with FR-09 and `backend/server.js` lines 362–454: It reported the four coupon flaws in the group list (#39–#42) with no wrong claims; it did not see the checkout handler, so it could not find #38. Raw answer and comparison: `scripts/ai_triage/promptD_fr09_claude_output.md`.
**06/11/2026:** Run once per requirement, each with its own handler: FR-08 + checkout (#38 found), FR-10 + cancel (#44 found, but a code comment on line 328 states the rule), FR-19 + admin delete (#43 found, plus the missing role check). No wrong claims. Files: `promptD_fr08_checkout_*`, `promptD_fr10_cancel_*`, `promptD_fr19_admin_delete_*` (`_filled.txt` = exact text sent, `_claude_output.md` = answer + comparison).

---

## 5b. Prompt E: Logging review (missing security events, A09)

**When:** To check whether security events are logged. Scanners report code that exists, not code that is missing, so this needs a reviewer.
**Tóm tắt (VI):** Đưa các handler liên quan tới bảo mật, AI tự liệt kê sự kiện bảo mật, nói sự kiện nào được log hoặc cảnh báo, và điều tra viên sẽ không dựng lại được gì sau một vụ tấn công. Không liệt kê sẵn sự kiện cần log, để không gợi ý đáp án.

```text
Here is code from the backend of {APP}, {SHORT DESCRIPTION}. Real line numbers from {FILE}:

{PASTE HANDLERS WITH LINE NUMBERS: login, token check, admin actions}

1. List every security-relevant event that this code handles.
2. For each event: Is it logged? Is anyone alerted? Answer Logged / Not logged / Cannot tell.
3. Quote the exact lines that support each answer.
4. What would an investigator be unable to reconstruct after an attack, based on this code?

Use only the code above. If logging or monitoring may exist in code not shown (middleware, process manager, proxy), say so instead of assuming.
```

**Status:** Run once on 06/11/2026 (Claude, ~78 s) with `backend/server.js` lines 32–66, 100–110, 504–507: It listed 10 security events and marked all 10 not logged in the code shown, and said that outside logs cannot be ruled out. Raw answer and comparison: `scripts/ai_triage/promptE_a09_logging_claude_output.md`.

---

## 6. Evidence log (one row per prompt run)

Scoring uses the reference labels in `scripts/ai_triage/reference_labels.md` (NIST SP 500-297 §2.9, reviewed by Ngọc 13/13). Only 11 findings are scored: F5 and F13 are "true but insignificant" (ambiguous by definition) and are discussed separately.

| # | Date | Member | Prompt | Agent | Model + plan | Output saved at | Agreement (11 scored) | Disagreements |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 23/10/2026 00:24 | Ngọc | A | Claude, Claude Code subagent (fresh context, no tools) | `claude-opus-5-5`, Claude Max (paid), effort High | `promptA_claude_output.md` | 11/11 | None |
| 2 | 23/10/2026 09:08 | Ngọc | Skill `vulnerability-triage-brocards` 0.1.3 (Trail of Bits) | Claude, Claude Code subagent (tools: skill + read input only) | same as run 1 | `brocards_claude_output.md` | 10/11 | F7: NMI (input lacked the response code) |
| 3 | 23/10/2026 | Ngọc | A | ChatGPT (web) | ChatGPT 6, High, Plus (paid) | `promptA_chatgpt-6_plus_output.md` | 10/11 | F3: NMI (no frontend code in input) |
| 4 | 23/10/2026 | Ngọc | A | ChatGPT (web) | Model name not shown, reasoning on, Free | `promptA_chatgpt-free_reasoning_output.md` | 10/11 | F3: NMI (same) |
| 5 | 23/10/2026 | Ngọc | A | Gemini (web) | Gemini 3.1 Pro, High, Plus (student plan) | `promptA_gemini-3.1-pro_plus_output.md` | 10/11 | F3: NMI (same) |
| 6 | 23/10/2026 | Ngọc | A | Gemini (web) | Gemini 4 Argon, High, Pro (paid) | `promptA_gemini-4-argon_pro_output.md` | 10/11 | F3: NMI (same) |
| 7 | 23/10/2026 13:00 | Ngọc | D (FR-09 coupon) | Claude, Claude Code subagent (fresh context, no tools) | `claude-opus-5-5`, Claude Max (paid), effort High | `promptD_fr09_claude_output.md` | 4/4 coupon flaws (#39–#42), no wrong claims | Did not see checkout, so #38 not found |
| 8 | 06/11/2026 10:42 | Ngọc | D (FR-08 checkout) | Claude, Claude Code subagent (fresh context, no tools) | `claude-opus-5-5`, Claude Max (paid) | `promptD_fr08_checkout_claude_output.md` | #38 found, no wrong claims | None |
| 9 | 06/11/2026 10:42 | Ngọc | D (FR-10 cancel) | same as run 8 | same as run 8 | `promptD_fr10_cancel_claude_output.md` | #44 found, no wrong claims | Not independent: a code comment (line 328) states the rule |
| 10 | 06/11/2026 10:42 | Ngọc | D (FR-19 admin delete) | same as run 8 | same as run 8 | `promptD_fr19_admin_delete_claude_output.md` | #43 found (+ A01 #1), no wrong claims | None |
| 11 | 06/11/2026 10:42 | Ngọc | E (logging review) | same as run 8 | same as run 8 | `promptE_a09_logging_claude_output.md` | #58 found: 10 events, all not logged in the code shown | None |

All files are in `scripts/ai_triage/`. Runs 1 and 3–6 received the exact same text (`promptA_sent_verbatim.txt`). Shared chat links for runs 3–6 are in each output file.

---

## 7. Agent comparison (same prompt, same input)

Full scoring: `scripts/ai_triage/comparison_6_runs.md`. Summary on 13 Semgrep findings:

| Metric | 1 Claude A | 2 Claude + brocards | 3 ChatGPT 6 Plus | 4 ChatGPT Free | 5 Gemini 3.1 Pro | 6 Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Agreement with reference (11 scored) | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Opposite conclusion (real ↔ FP) | 0 | 0 | 0 | 0 | 0 | 0 |
| F13 wording (ambiguous case) | Absolute | Absolute | Hedged | Hedged | Absolute | Absolute |
| Wrong OWASP 2025 ↔ CWE pairs | 3 | n/a | 1 | 9 | 9 | 1 |
| Invented line, file or CVE | 0 | 0 | 0 | 0 | 0 | 0 |
| Time to answer | ~52 s | ~111 s | Not recorded | Not recorded | Not recorded | Not recorded |

This is a very small sample. It describes these runs only and must not be read as a ranking of models (NIST SP 500-297, p. 11: "Our goal was neither to evaluate nor choose the 'best' tools").

Results feed User_Guide §4.4, slide 10 and the Failure Modes section (§5).

---

## 8. Known risks of AI triage (to watch for, feeds Failure Modes)

**Observed in runs 1–6:**
- **Verdict limited by the context given.** Every disagreement was NEED MORE INFO caused by missing code: F3 (no frontend code, runs 3–6) and F7 (no response code, run 2). No run reached an opposite conclusion. Give enough code, or treat NEED MORE INFO as "go and look", not as "safe".
- **Overconfident wording on ambiguous findings.** On F13 (HTTP to localhost), 4 of 6 runs said it is safe in absolute terms; only the two ChatGPT runs limited the claim to the local test context. On F5, two Gemini runs gave High confidence without analysing exploitability, while the measured timing signal is ~0.6 ns (`timing_signal_bench.js`).
- **Wrong OWASP ↔ CWE pairs.** 5 of the 5 runs that output OWASP codes paired at least one CWE with a category that does not list it (1 to 9 rows). Always check codes against the official lists on top10.owasp.org.
- **The label depends on the question asked.** F5 (`user.password === password`) got three different labels across runs. The serious issue on those lines (plaintext passwords) is not what the rule describes.
- **AI adds issues outside the rule.** Run 1 added: No `expiresIn` on the JWT, the login response returns the whole `SELECT *` user row; run 2 noted the login lockout. All were correct when checked in the code, but they are leads to verify, not findings.
- **AI cannot see what the input leaves out.** The race on `login_attempts` (CWE-362) was found by a human reading the full handler; the input for F5 skipped those lines, so no run could see it. Prompt D missed #38 when the checkout handler was left out (run 7) and found it when the handler was given (run 8).
- **Code comments can give the answer away.** In run 9 the code had a comment stating the correct rule (`server.js:328`), and the AI quoted it. Such a run does not show that the AI can find the flaw on its own.

**Not observed yet (keep watching):**
- AI agrees with the scanner's severity without checking the code.
- AI reports a line number or file that does not exist.
- AI marks a finding FP because sanitising code "probably" exists elsewhere.
- AI fix blocks one payload but leaves the root cause (needs Prompt C runs).
