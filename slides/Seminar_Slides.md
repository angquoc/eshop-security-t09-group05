---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 30px; }
  h1, h2 { color: #000000; }
---

<!--
SKELETON, draft 0.1 (2026-10-16). Owner: Ngọc.
Language: English. Parallel Vietnamese version: Seminar_Slides_vi.md (keep both in sync).
Rules:
- ≤ 15 slides, white background, black text, large font, max ~5 bullets per slide.
- Every claim on a slide must point to evidence in report/User_Guide.md (section given per slide).
- Cite original sources (OWASP, CWE, CVE, papers, tool docs), not the AI.
Live seminar, 45 min (Seminar_Guide S6):
- Pitch 0:00–0:10: Title + slides 1–12.
- Live demo 0:10–0:20: No slides; slide 13 is the cue.
- Activity 0:20–0:40: Separate activity deck.
- Debrief + Q&A 0:40–0:45: Slide 14.
Delete this comment block before submission.
-->

# T09: Security Testing (SAST / DAST)
## Auditing EShop with scanners and AI triage

Group05, CS423/CSC13003 Software Testing (AI-First 2026)

TODO(Ngọc):
- Members: ID, name, area
- Instructors, date

<!-- Notes: Topic, team, SUT EShop. -->

---

## 1. Why security testing?

TODO(Ngọc):
- Goal per lecture S11.1: Identify assets, threats/vulnerabilities, risk, then remediate (2–3 bullets).
- The 6 principles: Confidentiality, Integrity, Authentication, Authorization, Availability, Non-repudiation.

<!-- Source: User_Guide §1.1–1.2, lecture S11.1 p.4–6 -->

---

## 2. SAST, DAST, IAST, SCA

TODO(Ngọc):
- 4-row table with columns: What it inspects, when it runs, strength, blind spot.
- Mark our tools: Semgrep = SAST, ZAP = DAST, npm audit/Snyk = SCA, IAST = concept only.

<!-- Source: User_Guide §1.3, lecture S11.1 p.24–28 -->

---

## 3. Our toolset and the rule of pairing

TODO(Ngọc):
- Table: Semgrep CE (traditional, SAST), OWASP ZAP (traditional, DAST), Claude (AI triage, PoC, fix).
- For each tool: Why chosen, cost and licence, who uses it in industry.
- Key message: Each demo pairs 1 traditional + 1 AI feature.

<!-- Source: User_Guide §1.4, proposal Lần 1 -->

---

## 4. Scope: Group A on EShop

TODO(Ngọc): Table with columns OWASP category, lecture test-case group, number of findings, demo feasibility, owner.
- A05 Injection: SQLi → Input Validation; XSS → Other tests (An)
- A01 Broken Access Control → App & Business Logic, trust relationships (Hương)
- A06 Insecure Design → App & Business Logic, client-side logic and multi-step flows (Ngọc)
- A10 Exceptional Conditions → App & Business Logic, incomplete input handling (An)
- A09 Logging, SSRF → Report / theory only (Ngọc)

<!-- Source: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md, lecture S11.1 p.7–10. Re-check counts before filling. -->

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

TODO(Ngọc):
- Violated principle, CVE example
- Why SAST/DAST rarely catch logic flaws
- Manual detection: Compare spec FRs with code
- AI result
- Best PoC (e.g. client-trusted total at checkout) + fix
- Paper citation [n]

<!-- Source: User_Guide §4.5.4, findings #38–#44 -->

---

## 9. A10, A09, SSRF: Hard to scan

- **A10 (An):** SQL error leak `server.js:149` → caught by custom rule; missed by `p/owasp-top-ten`. CSV without rollback (#60), ignored `err` (#61) need code review/grep. Paper: ICSE 2023 [P5].
- TODO(Ngọc): A09 logging failures; report-style finding, how to test.
- TODO(Ngọc): SSRF is not present in EShop; CVE example + how SAST/DAST would detect it.
- TODO: Paper citations [n].

<!-- Source: User_Guide §4.5.3, §4.5.5, §4.5.6 -->

---

## 10. AI in the loop

TODO(Ngọc):
- Prompt template flow: Semgrep/ZAP JSON/SARIF → Claude → real / FP / need more info + PoC + fix.
- Agent comparison (same prompt, Claude vs another AI): 1 small table.
- Where AI helped vs where a human had to correct it.

<!-- Source: User_Guide §4.4, prompt template in scripts/ -->

---

## 11. Results: Who found what?

Marks: ✓ found · ✗ missed · ⚠ false positive / noisy

| Finding | Manual | Semgrep owasp | Semgrep custom | AI |
| --- | --- | --- | --- | --- |
| SQLi #23 | ✓ | ✗ | ✓ | ✓ |
| XSS #24–26 | ⚠ (safe vs unsafe) | ✗ | ✓ | ✓ |
| SQL error leak #59 | ✓ | ✗ | ✓ | ✓ |
| A01 (Hương) | … | … | — | … |
| A06 (Ngọc) | … | ✗ (logic bug) | — | … |

- 3 parts: **Data-driven** + **Checkpoints** = `poc_injection.py`; **Record & Playback** = ZAP (Hương).

<!-- Source: User_Guide §4.1, §4.5 -->

---

## 12. Failure modes: How the tools mislead

TODO(all): ≥ 3 real cases observed on EShop. For each case:
- Tool
- What happened
- How to guard against it

<!-- Source: User_Guide §5 (required by T09 brief) -->

---

## 13. Demo videos → live demo → activity

TODO(Hương): Clip list from demo/README (title, link, length, what it shows):
- Install & first scan
- Advanced scenario
- AI triage + PoC

Next: Live demo in a real terminal / IDE on EShop (no slides).

TODO(Ngọc): Activity "False-Positive Triage Sprint": 25 min, 12 finding cards, worksheet in activity/Activity_Worksheet.md.

<!-- Course requirement: Demo clips must be referenced clearly in the slides. Cue for the 0:10–0:20 live demo, then the 0:20–0:40 activity.
Detailed activity slides: Separate deck based on the course sample T09_..._InClass.pptx. -->

---

## 14. Takeaways, references, team

- TODO(Ngọc): 3 takeaways.
- TODO(all): Key references: OWASP, CVEs, research papers (full list in User_Guide §7).
- TODO(Ngọc): Team contribution (who did what, link to git log).
- TODO(Ngọc): AI disclosure (tools used; all output human-reviewed).

Q&A

<!-- Debrief + Q&A 0:40–0:45 -->
