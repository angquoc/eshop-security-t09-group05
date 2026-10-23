# AI Prompt Template: Security Finding Triage (Group05, T09)

**Status:** Draft 0.2 (2026-10-23). Prompt A tested on 13 real Semgrep findings (sections 6–8). Prompts B, C, D not run yet.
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
python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json \n    --out scripts/ai_triage/semgrep_13_findings_input.md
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
| Not run yet (waits for the SQLi / XSS PoC) | | | | | |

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

**Status:** Not run yet. Planned: Ngọc, on A06 findings #38–#44 in `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`, compared with our manual review.

---

## 6. Evidence log (one row per prompt run)

| # | Date | Member | Prompt (A/B/C/D) | Agent | Model + plan | Input file | Output saved at | AI label / result | Human verdict | AI correct? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 23/10/2026 00:24 | Ngọc | A | Claude, Claude Code subagent (fresh context, no tools) | `claude-opus-5-5`, Claude Max (paid), effort High | `scripts/ai_triage/semgrep_13_findings_input.md` (exact text sent: `promptA_sent_verbatim.txt`) | `scripts/ai_triage/promptA_claude_output.md` | 10 REAL, 3 FP | 9 real, 3 FP, 1 NMI | 12/13 (differs on F5) |
| 2 | 23/10/2026 09:08 | Ngọc | Skill `vulnerability-triage-brocards` 0.1.3 (Trail of Bits) instead of Prompt A | Claude, Claude Code subagent (fresh context, tools: skill + read input only) | `claude-opus-5-5`, Claude Max (paid), effort High | same as run 1 | `scripts/ai_triage/brocards_claude_output.md` | 8 ACCEPT, 4 DISMISS, 1 NEEDS-MORE-INFO | 9 real, 3 FP, 1 NMI | 11/13 (differs on F5, F7) |

Raw AI answers go in each member's weekly `<MSSV>_prompt_log.md`. This table is the summary for the report.

---

## 7. Agent comparison (same prompt, same input)

| Finding set | Metric | Claude (Prompt A) | Claude + brocards skill | ChatGPT (Prompt A) | Gemini (Prompt A) |
| --- | --- | --- | --- | --- | --- |
| 13 Semgrep findings (`semgrep_13_findings_input.md`) | Model + plan used | `claude-opus-5-5`, Max (paid) | same + skill 0.1.3 | Not run yet | Not run yet |
| | Correct labels / total | 12/13 | 11/13 | | |
| | False "REAL" (AI said real, human said FP) | 0 | 0 | | |
| | Missed real (AI said FP, human said real) | 0 | 0 | | |
| | Other disagreements | F5: Human NMI, AI REAL (low exploitability) | F5: Human NMI, AI DISMISS; F7: Human real, AI NEEDS-MORE-INFO | | |
| | Invented facts (fake line, CVE, file) | 0 found | 0 found | | |
| | Time to answer | ~52 s | ~111 s | | |

ChatGPT and Gemini must get the exact same text as Claude: `scripts/ai_triage/promptA_sent_verbatim.txt`. The skill column is not the same prompt (the skill replaces Prompt A), so it compares *method*, not *model*.

Results feed User_Guide §4.4, slide 10 and the Failure Modes section (§5).

---

## 8. Known risks of AI triage (to watch for, feeds Failure Modes)

**Observed in runs 1–2:**
- **Verdict limited by the context given.** The skill answered NEEDS-MORE-INFO on F7 because the code that returns the reset token in the response (`server.js:78–81`) was not in the input. A human with the whole file says real. Give enough code, or treat NEED MORE INFO as "go and look", not as "safe".
- **The label depends on the question asked.** F5 (`user.password === password`) got three labels: Human NMI, Prompt A REAL (low exploitability), skill DISMISS. All three pointed to the real issue (plaintext passwords), which the rule does not describe.
- **AI adds issues outside the rule.** Run 1 added: No `expiresIn` on the JWT, the login response returns the whole `SELECT *` user row; run 2 noted the login lockout. All were correct when checked in the code, but they are leads to verify, not findings.

**Not observed yet (keep watching):**
- AI agrees with the scanner's severity without checking the code.
- AI reports a line number or file that does not exist.
- AI marks a finding FP because sanitising code "probably" exists elsewhere.
- AI fix blocks one payload but leaves the root cause (needs Prompt C runs).
