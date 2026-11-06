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
Chapter 4 of the final deck: AI (Claude). Owner: Ngọc. Template: slides/Khung_deck.md §3 (7 parts).
Every number points to report/User_Guide.md or a file in scripts/ai_triage/ (see each slide's note).
★ = slide used in the 15-minute class path.
-->

## ★ AI in security testing: What it can and cannot do

| AI can | AI cannot |
| --- | --- |
| Label each scanner finding REAL / FALSE POSITIVE / NEED MORE INFO, with a reason that quotes the code | See code you did not give it |
| Check code against a written requirement (business logic that scanners miss) | Prove anything: Every label is a hypothesis until a human checks it |
| Draft a PoC request or a fix | Replace the scanner: It reads the scanner's output |

- **Use it:** Right after a scan, to triage; on business rules (A06), where Semgrep and ZAP stay silent.
- **Main AI:** Claude (Claude Code). Compared with ChatGPT and Gemini on the same prompt.

<!-- Source: User_Guide §1.4, §2.4, §4.4; scripts/ai_prompt_template.md (purpose) -->

---

## AI: Four ideas you need first

1. **Prompt template:** 4 reusable prompts in `scripts/ai_prompt_template.md`: A = triage, B = PoC draft, C = fix draft, D = business-logic review.
2. **Input = finding + real code** with `file:line`. Without login, Semgrep's JSON replaces the code with `"requires login"`, so the code must be added back.
3. **Reference labels:** Before judging any AI, a human labels the same findings (NIST SP 500-297 categories: Real, not a weakness, unknown, true but insignificant).
4. **Human in the loop:** AI output is a draft. A team member checks it against the code or a real EShop response.

<!-- Source: User_Guide §2.4 step 2, §4.4 step 1; scripts/ai_triage/reference_labels.md -->

---

## AI, step 1: Scan EShop with 13 Semgrep rulesets

Goal: Get real findings to give the AI (Git Bash, repo root).

```bash
OUT=admin/weekly/W05/23120061
for rs in default eslint-plugin-security expressjs insecure-transport javascript jwt nodejsscan \
          owasp-top-ten react secrets security-audit sql-injection xss; do
  MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
    semgrep scan --config p/$rs --metrics=off --json -o $OUT/semgrep_$rs.json \
    eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
done
```

Expected: 13 JSON files, one per ruleset. One run per ruleset shows which ruleset finds what.

<!-- Source: User_Guide §2.4 step 1; results admin/weekly/W05/23120061/semgrep_extended_triage.md -->

---

## AI, step 2: Build the AI input

```bash
python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json \
    --out scripts/ai_triage/semgrep_13_findings_input.md
```

- The script merges the 13 files, drops duplicates and copies the real code with line numbers.
- Expected: One Markdown file with **13 unique findings, F1 to F13**, and no human labels.
- Rules: Never paste secrets, tokens or student IDs; at most about 20 findings per prompt; save every prompt and raw answer in `scripts/ai_triage/`.

<!-- Source: User_Guide §2.4 steps 2 and Rules; scripts/ai_triage/semgrep_13_findings_input.md -->

---

## AI, first run: Send Prompt A

1. Open a **new** chat or Claude Code session, so the AI sees only your prompt.
2. Paste Prompt A (`scripts/ai_prompt_template.md` §2) with `{TOOL_NAME}` = Semgrep, then the input file.
3. Prompt A asks, for each finding: Label, reason quoting the code, location, OWASP / CWE (only if confident), confidence, **what a human must check**.
4. Its rules: Use only the code given; answer NEED MORE INFO and say what is missing; do not invent CVE IDs, files or lines.

Exact text we sent: `scripts/ai_triage/promptA_sent_verbatim.txt`.

<!-- Source: User_Guide §3.3; scripts/ai_prompt_template.md §2 -->

---

## AI, first run: Read the answer

| ID | Finding | AI label | Reference | Why |
| --- | --- | --- | --- | --- |
| F10 | `tainted-sql-string`, `server.js:144` | REAL | REAL | `req.query.search` goes straight into the SQL string |
| F8 | Timing attack, `server.js:103` | FALSE POSITIVE | FP | `token == null` compares with `null`, not a secret |
| F3 | Missing CSRF middleware, `server.js:7` | FALSE POSITIVE | FP | The token is sent in the `Authorization` header, not in a cookie |

- About **52 s** for 13 findings; labels matched the reference on **11/11** scored findings (F5, F13 are "true but insignificant", not scored).
- Read the **Human check** column as your to-do list.

<!-- Source: User_Guide §3.3; scripts/ai_triage/promptA_claude_output.md; reference_labels.md -->

---

## ★ AI, advanced 1: Business-logic review (Prompt D)

Input: Coupon requirement FR-09 (`eshop-sut/README.md` lines 110–138) + coupon handlers `server.js:362–454`.

| Coupon flaw | Semgrep | ZAP baseline | AI (Prompt D) |
| --- | --- | --- | --- |
| #39 Minimum uses `>` instead of `>=` | ✗ | ✗ | ✓ |
| #40 Wrong percent formula | ✗ | ✗ | ✓ |
| #41 No login; usage checked by a client-sent `user_id` | ✗ | ✗ | ✓ |
| #42 Usage recorded only if the client calls `/api/coupon-usage` | ✗ | ✗ | ✓ |

About **40 s**, no wrong claim. It did not find #38 (client-trusted checkout total): That handler was not in the input. Given the checkout handler with FR-08 (6/11), it found #38 in about 27 s.

<!-- Source: User_Guide §4.4 step 3, §5 row 6; scripts/ai_triage/promptD_fr09_claude_output.md -->

---

## AI, advanced 2: Confirm with a real request

AI abuse requests are hypotheses. Replay them on a local EShop (PowerShell, server running):

```powershell
$base = "http://localhost:3000"
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" `
  -Body '{"code":"SAVE10","total_amount":500000}'
```

Observed: `success: True`, `discount_amount: -4500000`, `final_amount: 5000000`. No login, no `user_id`: #40 and #41 confirmed. Same request with `total_amount` 300000 (= the minimum): `HTTP 400`, #39 confirmed.

<!-- Source: docs/audit/A06_A09_SSRF.md §1 (PoC table and commands); screenshots admin/weekly/W05/23120061/01_, 02_ -->

---

## AI, advanced 3: AI fix vs real fix (Prompt C)

Finding: SQL injection at `server.js:144`.

| | AI fix | Real fix (An) |
| --- | --- | --- |
| Root cause | Binds the search term as a parameter | Same |
| Error message | Generic message instead of the SQL error | Same |
| Server-side log | None | Kept |
| Does the fix work? | "PoC checkpoints now fail": A prediction, not a run | Run on the real database: `'iPhone'` 1 row; `' OR '1'='1` and the UNION payload 0 rows |

This run could read the repository, so it is not used in the agent comparison.

<!-- Source: User_Guide §4.4 step 5; scripts/ai_triage/demo_n04_promptC_sqli_output.md; scripts/poc_fix_comparison.md §3.1 -->

---

## AI: Record & Playback, Data-driven, Checkpoints

| Part | How we do it with AI | File |
| --- | --- | --- |
| Record & Playback | The exact prompt sent is saved and replayed unchanged on other agents | `promptA_sent_verbatim.txt` |
| Data-driven | One template, many inputs: 13 Semgrep findings, then 4 ZAP alerts with no change to Prompt A | `semgrep_13_findings_input.md`, `promptA_zap_filled.txt` |
| Checkpoints | Each answer is scored against the reference labels: Agreement, opposite conclusions, wrong codes, invented facts | `comparison_6_runs.md` |

<!-- Source: User_Guide §4.4 step 2; scripts/ai_triage/ (files above); demo_n05_promptA_zap_output.md -->

---

## AI: Same prompt, six setups

| Metric (11 scored findings) | Claude | Claude + skill | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Agreement with reference | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Opposite conclusion | 0 | 0 | 0 | 0 | 0 | 0 |
| Wrong OWASP 2025 / CWE pairs | 3 | n/a | 1 | 9 | 9 | 1 |
| Invented line, file or CVE | 0 | 0 | 0 | 0 | 0 | 0 |

- Every disagreement was NEED MORE INFO caused by missing code, not a wrong conclusion.
- One run each: This describes these runs, it is not a ranking of models.

<!-- Source: User_Guide §4.4 step 2; scripts/ai_triage/comparison_6_runs.md. Skill = Trail of Bits vulnerability-triage-brocards 0.1.3 -->

---

## When AI misleads (1): Confident words, wrong codes

| Step | On EShop |
| --- | --- |
| **AI says** | The HTTP-to-localhost finding is "safe" (4 of 6 runs, in absolute terms) |
| **Reality** | "True but insignificant": Low risk in this local test script (`test_profile.js:6`); other environments were not checked, so "always safe" is not proven |
| **AI says** | OWASP 2025 category + CWE for each finding |
| **Reality** | All 5 runs that gave codes had at least one wrong pair; on ZAP output, 2 of 4 pairs were wrong |
| **Guard** | Score AI against reviewed reference labels; look up every code on top10.owasp.org |

<!-- Source: User_Guide §5 row 8; scripts/ai_triage/demo_n05_promptA_zap_output.md -->

---

## When AI misleads (2): Only as good as the input

| Step | On EShop |
| --- | --- |
| **AI says** | NEED MORE INFO, or nothing at all |
| **Reality** | Every disagreement came from missing code. No run saw the race on the login lockout counter (`server.js:35`, `:54`, `:60`, CWE-362): The input skipped those lines. A human found it by reading the whole function. Prompt D missed #38 for the same reason, and found it once the checkout handler was added |
| **Guard** | Give whole functions; treat NEED MORE INFO as "go and look", never as "safe" |

<!-- Source: User_Guide §5 row 9, §4.4 step 3; scripts/ai_triage/reference_labels.md §2.1 -->

---

## Video: AI triage on EShop

Summary: <!-- TODO video link --> 2–3 lines after the video is edited.

Link: <!-- TODO video link -->

| Time | Part | Content |
| --- | --- | --- |
| <!-- TODO --> | Concepts | Prompt template, input, reference labels |
| <!-- TODO --> | Setup | 13-ruleset scan and input script |
| <!-- TODO --> | Simple demo | Prompt A on 13 Semgrep findings |
| <!-- TODO --> | Complex demo | Prompt D on the coupon rules + confirm with a real request |
| <!-- TODO --> | Data-driven | Same Prompt A on ZAP alerts |
| <!-- TODO --> | When AI fails | Missing code, wrong OWASP/CWE pairs |

<!-- Link and timestamps filled on CN 15/11 after the videos are on YouTube (slides/Khung_deck.md §4) -->
