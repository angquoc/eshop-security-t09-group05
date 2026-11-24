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
---

<!--
Seminar slot: 20 minutes in total for Group05 (pitch ~8, demo ~5, activity ~5, Q&A ~2).
Every claim points to report/User_Guide.md (section given in each slide's note).
Vietnamese version: Seminar_Slides_vi.md.
-->

# T09: Security Testing (SAST / DAST)
## Auditing EShop with scanners and AI triage

Group05, CS423/CSC13003 Software Testing (AI-First 2026)

| Student ID | Name | Area |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST), A05 Injection, A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP (DAST), A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI triage, A06, A09, SSRF, coordination |

Lecturer: Dr. Lâm Quang Vũ. Lab instructor: Hồ Tuấn Thanh.

<!-- SUT: EShop, commit 85af3ba (Node + Express + SQLite / React). -->

---

## 1. Why security testing?

- Non-functional testing that uncovers **vulnerabilities, threats and risks**; goal: **find the bug before an attacker does**.
- Six principles, each broken somewhere in EShop:

| Principle | EShop example |
| --- | --- |
| Confidentiality | Any order readable without login |
| Integrity | Checkout trusts the client's total |
| Authentication | Hardcoded JWT key: anyone can forge a login |
| Authorization | Admin routes never check the role |
| Availability | Two wrong passwords lock an account (from the code) |
| Non-repudiation | No security events logged by the code |

<!-- Source: User_Guide §1.1, §1.2; lecture S11.1 p.4–6 -->

---

## 2. SAST, DAST, IAST, SCA

| Approach | Inspects | Blind spot seen on EShop | Our tool |
| --- | --- | --- | --- |
| **SAST** | Source code at rest | Business rules, missing code, rules it lacks | Semgrep CE |
| **DAST** | The running app | Flows it never reaches (baseline: GET only, no login) | OWASP ZAP |
| **IAST** | Static + dynamic, instrumented | Not used | Concept only |
| **SCA** | Third-party dependencies | Not the source of Group A findings | `npm audit` (mentioned) |

**Triage is the real cost:** 13 Semgrep findings = 9 real (only **3 root causes**), 2 false positives, 2 real but insignificant.

<!-- Source: User_Guide §1.3, §4.4; lecture S11.1 p.24–28 -->

---

## 3. Our toolset and the rule of pairing

| Tool | Type | Cost | Role |
| --- | --- | --- | --- |
| Semgrep CE 1.180.0 | Traditional, SAST | Free, open source | Rulesets + custom rules |
| OWASP ZAP 2.17.0 | Traditional, DAST | Free, open source | Baseline + Automation Framework |
| Claude (Claude Code) | AI | Paid plan used (Max) | Triage, business-logic review, fix drafts |

- **Rule of pairing:** Every demo pairs **1 traditional feature + 1 AI feature**.
- AI compared with ChatGPT and Gemini (free and paid plans) on the **same prompt**.

<!-- Source: User_Guide §1.4, §2.4 -->

---

## 4. Scope

| OWASP category | Lecture test-case group | Findings | Owner |
| --- | --- | --- | --- |
| A05 Injection (SQLi, XSS) | Input validation; other tests (XSS) | 4 | An |
| A01 Broken Access Control | Business logic: trust relationships | 5 | Hương |
| A06 Insecure Design | Business logic: client-side logic, multi-step flows | 7 | Ngọc |
| A10 Exceptional Conditions | Business logic: incomplete input handling | 4 | An |
| A09 Logging & Alerting | Report-style finding | 1 | Ngọc |
| SSRF | Theory only (no sink in EShop) | 0 | Ngọc |

<!-- Source: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md (#1–5, #6, #23–26, #38–44, #58, #59–62); lecture S11.1 p.7–10. Split with the other T09 team agreed on 06/10/2026. -->

---

## 5. Audit method: 7 steps per vulnerability

1. What it is + violated principle
2. Real-world example (CVE, ≤ 5 years)
3. Manual detection
4. Tool detection (traditional + AI)
5. Research paper (CORE/CCF ≥ B, ≤ 5 years)
6. PoC on EShop + fix (AI vs real)
7. Failure modes

<!-- Source: admin/Phan_cong.md (frame updated 16/10), lecture type "Security Auditing". This slide is complete; adjust wording only. -->

---

## 6. A05 Injection: SQLi + XSS

- **Violates:** Confidentiality + Integrity. CVE-2023-34362 (MOVEit, SQLi), CVE-2024-4439 (WordPress, stored XSS).
- **Detection:** `p/owasp-top-ten` missed **0/7** → custom rules caught **20** (SQLi + 4 XSS sinks + 15 error leaks). AI labels "real" + proposes fix.
- **PoC (localhost, 5/5 PASS):** `' OR '1'='1` dumps all rows; UNION exfiltrates the **cleartext admin password**; `<img onerror>` name stored unescaped.
- **Real vs AI fix:** parameterised `?` + render as text; AI is right but often misses the error leak / adds needless DOMPurify.
- **Paper:** Splendor, ISSTA 2023 (CORE A) — [P4].

<!-- Source: User_Guide §4.5.1 -->

---

## 7. A01 Broken Access Control: BFLA, BOLA, BOPLA

- **Authorization** broken: user token → admin APIs, no login → product writes, any order by id, `role` self-set, `password` returned (CVE-2025-29927, Next.js)
- **Detection:** code reading finds 5/5 · ZAP baseline **0/5** · ZAP Automation Framework checkpoints + custom rule **5/5**
- **PoC:** 6 checkpoints answer 200 instead of 401/403/404/400; data-driven CSV (10 order ids): 4 other customers' orders readable; test user becomes `admin`
- **Fix:** `requireAdmin` + ownership query + reject `role` + no `password` → all checkpoints pass
- **Papers:** BACScan [CCS'25], BolaRay [CCS'24], mass assignment [ICSE'23]

![h:230](../report/img/a01/01_zap_a01_checkpoints.png)

<!-- Owner: Hương (huong). Source: User_Guide §3.2, §4.3, §4.5.2 -->


---

## 8. A06 Insecure Design: Business flows

- **Violates:** Integrity, Authorization. 7 flaws vs EShop's own spec (FR-08, FR-09, FR-10). CVE-2025-6025 (WooCommerce: negative tip becomes a discount, CWE-602).
- **Tools:** Semgrep **0** findings on these lines; ZAP baseline never reached checkout. **AI (Prompt D: spec + code): 4/4 coupon flaws in ~40 s.**
- **PoC (localhost):** `SAVE10` on a 500,000 order, no login → discount **−4,500,000**, pay 5,000,000; total = minimum → rejected (`>` vs `>=`); checkout with `total_amount: 1` → **order stored with total 1**.
- **Fix:** Server takes prices from the DB, checks every coupon rule with the logged-in user, records usage atomically.
- **Paper:** YuraScanner, NDSS 2025 (CORE A\*): LLM agent reaches multi-step flows (tests XSS, not logic).

<!-- Source: User_Guide §4.5.4; docs/audit/A06_A09_SSRF.md §1; screenshots admin/weekly/W05/23120061/ -->

---

## 9. A10, A09, SSRF: Hard to scan

- **A10 (An):** SQL error leak `server.js:149` → caught by custom rule; missed by `p/owasp-top-ten`. CSV without rollback (#60), ignored `err` (#61) need code review/grep. Paper: ICSE 2023 [P5].
- **A09 (Ngọc):** The code logs no failed login, rejected token or admin deletion; no tool reports **missing** code. Test: list security events, grep each handler, trigger and watch the log. CVE-2022-30305. Paper: SCLogger, FSE 2024 (A\*).
- **SSRF (Ngọc):** No outbound request in EShop (checked by grep) → theory only. CVE-2025-57822 (Next.js). Papers: SSRF vs. Developers, USENIX Security 2024 (A\*); Artemis, OOPSLA 2025 (A, LLM-assisted taint analysis).

<!-- Source: User_Guide §4.5.3, §4.5.5, §4.5.6; ranks from the ICORE portal (CORE2023) -->

---

## 10. AI in the loop

- **One template, reused:** Semgrep or ZAP JSON → Prompt A → REAL / FALSE POSITIVE / NEED MORE INFO, reason quoting the code.
- **Reference first:** 13 labels built with NIST SP 500-297 categories, reviewed by a human.

| Same prompt, 11 clear findings | Claude | + Trail of Bits skill | ChatGPT Plus / Free | Gemini Plus / Pro |
| --- | --- | --- | --- | --- |
| Agreement | 11/11 | 10/11 | 10/11, 10/11 | 10/11, 10/11 |
| Wrong OWASP/CWE pairs | 3 | n/a | 1, 9 | 9, 1 |

- **Human had to correct:** "need more info" from missing code, overconfident "safe", wrong codes.

<!-- Source: User_Guide §4.4; scripts/ai_triage/comparison_6_runs.md. One run each: not a ranking of models. -->

---

## 11. Results: Who found what?

Marks: ✓ found · ✗ missed · ⚠ false positive / noisy

| Finding | Manual | Semgrep owasp | Semgrep custom | AI |
| --- | --- | --- | --- | --- |
| SQLi #23 | ✓ | ✗ | ✓ | ✓ |
| XSS #24–26 | ⚠ (safe vs unsafe) | ✗ | ✓ | ✓ |
| SQL error leak #59 | ✓ | ✗ | ✓ | ✓ |
| A01 #1–5 | ✓ | ✗ | n/a | ✓ |
| A06 #38–44 | ✓ | ✗ (logic bug) | n/a | ✓ coupon #39–42 |

- 3 parts: **Data-driven** + **Checkpoints** = `poc_injection.py`; **Record & Playback** = ZAP (Hương).

<!-- Source: User_Guide §4.1, §4.5. A01: ZAP Automation Framework 5/5 (slide 7); A06 AI = Prompt D on FR-09. -->

---

## 12. Failure modes: How the tools mislead

| Tool | What happened on EShop | Guard |
| --- | --- | --- |
| Semgrep | Ruleset name ≠ coverage: SQLi found only by `p/expressjs`; XSS missed by all 13 rulesets | Several rulesets + custom rules |
| Semgrep | 7 of 13 findings = 1 hardcoded key; one reported at the wrong line | Group by root cause, open the code |
| ZAP baseline | 0 A01 alerts while all 5 issues were exploitable | Authenticated checkpoints |
| AI | 4/6 runs called HTTP-to-localhost "safe" in absolute terms; all 5 runs that gave OWASP codes had at least one wrong CWE pair | Reviewed reference labels; look up codes |

<!-- Source: User_Guide §5 rows 3, 4, 8 (9 rows; required by the T09 brief); ZAP row from §4.5.2 (Hương) -->


---

## 13. Demo video → Live demo → Activity

- **Demo video (5–8 min, EN narration):** Semgrep (An), ZAP (Hương), Claude AI triage (Ngọc). **YouTube (7:23):** <https://www.youtube.com/watch?v=3zcaJJuI9Fg>. Clip list: `demo/Demo_Videos.md`.
- **Live demo:** Real terminal and IDE on EShop (no slides): 1 traditional + 1 AI feature.
- **Activity: False-Positive Triage Sprint**, 5 min in class: 12 real Semgrep finding cards, work down the priority list (at least P1, P2), label REAL / FP / NEED MORE INFO with a one-line reason.
- Worksheet: `activity/Activity_Worksheet.md` (full 25-min version for practice).

<!-- Clips: demo/Kich_ban_quay_video.md. Answer key: activity/Activity_Answer_Key.md (facilitator only). -->

---

## 14. Takeaways, references, team

- **Takeaways:** (1) Each tool sees part of the bugs: SAST reads code, DAST hits the running app, neither knows the business rules. (2) Triage, not scanning, is the main cost. (3) AI triages fast, but every claim needs a real check.
- **References:** OWASP Top 10:2025; NIST SP 500-297; NVD; papers in User_Guide §7.1 (all CORE A or A\*).
- **Team:** Contribution table in User_Guide Appendix B; commit history in `admin/seminar/Lan2/`.
- **AI disclosure:** Claude, ChatGPT, Gemini used; every output reviewed by a team member (User_Guide Appendix A).

**Q&A**

<!-- Debrief + Q&A, ~2 min -->
