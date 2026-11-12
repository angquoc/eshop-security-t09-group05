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
Parts 6–8 of the final deck: Summary (1 slide), Activity (1 slide), Closing (2 slides). Owner: Ngọc. Kept short on purpose (slides/Khung_deck.md §2).
Sources: report/User_Guide.md §4.5, §5, §7, Appendix A, B; the audit slides of each area.
Vietnamese version: closing_vi.md.
-->

## ★ Three tools, Group A: Who found what?

| Finding | Manual | Semgrep (rulesets → custom) | ZAP (baseline → checkpoints) | AI |
| --- | --- | --- | --- | --- |
| A05 SQLi, 4 XSS sinks | ✓ | ✗ → ✓ | ✗ (passive, no attacks sent) | ✓ |
| A10 SQL error leak | ✓ | ✗ → ✓ | ✗ | ✓ |
| A01 #1–#5 | ✓ | ✗ | ✗ → ✓ 5/5 | ✓ |
| A06 #38–#44 | ✓ | ✗ | ✗ | ✓ with requirement + handler |
| A09 no security logging | ✓ grep | ✗ | ✗ | ✓ logging review |

<!-- Source: User_Guide §4.5, §5; audit slides of each area; A01 AI row from §4.5.2 step 4 (Claude explained the gap and drafted the plan; checked by running ZAP) -->

---

## How each tool misled us, and the guard

| Tool | How it misled us on EShop | Guard |
| --- | --- | --- |
| Semgrep | Ruleset name ≠ coverage; 13 findings were only 3 root causes | Several rulesets + custom rules; group by root cause |
| ZAP | A clean baseline while 5 access-control bugs were exploitable | Checkpoints with a second identity and a positive control |
| AI | Sure-sounding labels, wrong OWASP/CWE codes, blind to code it is not given | Reviewed reference labels; give whole handlers; replay its requests |

<!-- Source: User_Guide §5 -->

---

## ★ Activity: False-Positive Triage Sprint

<!-- TODO activity: link + QR after the activity is built (M5, decision 6/11: web or quiz) -->

Scan the QR code or open the link. Label each card REAL, FALSE POSITIVE or NEED MORE INFO with a one-line reason; work down the priority list. The rules and the answers are on the page.

Printed backup: `activity/Activity_Worksheet.md`.

---

## ★ Takeaways

1. **Each tool sees only part of the bugs.** SAST reads code, DAST hits the running app, neither knows the business rules: Read the requirement next to the code.
2. **Triage, not scanning, is the main cost.** 13 findings were 3 root causes; a clean report can hide 5 exploitable bugs.
3. **AI is fast, but every claim needs a real check.** Give it the requirement and the whole handler, then replay its requests on the running app.

**Questions?**

<!-- Source: User_Guide §1.1, §4.4, §5 -->

---

## References, videos and team

- **Videos:** Playlist <!-- TODO video link -->, one video per tool + overview; list in `demo/Demo_Videos.md`.
- **Standards and data:** OWASP Top 10:2025; NIST SP 500-297; NVD for every CVE; papers in User_Guide §7.1 (CORE A or A\*).
- **Repo:** <https://github.com/angquoc/eshop-security-t09-group05> (User_Guide, scripts, audit, AI prompts and raw answers).
- **AI disclosure:** Claude, ChatGPT and Gemini were used; every output was reviewed by a team member (User_Guide Appendix A; weekly AI Usage Declarations).
- **Team:** Trần Thanh An (Semgrep, A05, A10), Hồ Thùy Hương (ZAP, A01, video), Nguyễn Thị Ánh Ngọc (AI, A06, A09, SSRF, coordination). Contribution: User_Guide Appendix B.

<!-- Source: User_Guide §7, Appendix A, B -->
