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
Parts 0 and 1 of the final deck: Opening (3 slides) + Security testing basics (5 slides, backup for the shared 10-minute theory part given by the other T09 team). Owner: Ngọc.
Kept short on purpose: The main content is the 3 tool chapters and the Group A audit (slides/Khung_deck.md §2).
Sources: report/User_Guide.md §1; lecture S11.1; https://top10.owasp.org/2025 (checked 6/11/2026).
Vietnamese version: intro_vi.md.
-->

# ★ T09: Security Testing (SAST / DAST)
## Auditing EShop with Semgrep, OWASP ZAP and AI

Group05, CS423/CSC13003 Software Testing (AI-First 2026)

| Student ID | Name | Owns |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST), A05 Injection, A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP (DAST), A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI, A06, A09, SSRF, coordination |

**How to use this deck:** ★ = shown in class (15 minutes); every other slide is a step-by-step guide to read and follow. Repo: <https://github.com/angquoc/eshop-security-t09-group05> | Full guide: `report/User_Guide.md` | Videos: <!-- TODO video link -->

<!-- SUT: EShop, commit 85af3ba (Node + Express + SQLite / React) -->

---

## ★ One request, an order that costs 1

A logged-in user sends the checkout request with their own total:

```text
POST /api/checkout   {"total_amount": 1, "shipping_address": "test"}
→ "Checkout successful"     GET /api/orders/my-orders → total_amount 1
```

| Tool | What it said |
| --- | --- |
| Semgrep, 13 rulesets | 0 findings on the checkout code |
| OWASP ZAP baseline | 0 related alerts (it never sent a checkout) |

**Question of this talk:** Which tool finds which bug, and what do you still have to check by hand?

<!-- Source: PoC #38 run 23/10/2026, docs/audit/A06_A09_SSRF.md §1.4, §1.6; screenshots admin/weekly/W05/23120061/03_, 04_ -->

---

## Scope and map of this deck

**Group A** (split with the other T09 team on 06/10/2026): A01, A05, A06, A09, A10 and SSRF.

| Part | Content | Owner |
| --- | --- | --- |
| 1 | Security testing basics (backup for the shared theory part) | Ngọc |
| 2 | Semgrep (SAST): install, first scan, custom rules, failure modes | An |
| 3 | OWASP ZAP (DAST): install, baseline, Automation Framework, failure modes | Hương |
| 4 | AI (Claude): input, prompts, checking AI, failure modes | Ngọc |
| 5 | Group A audit: 7 steps per vulnerability | Each owner |
| 6 | Summary, activity, Q&A | All |

<!-- Source: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md; slides/Khung_deck.md §2 -->

---

## Security testing: What and why

- **What:** Non-functional testing that uncovers vulnerabilities, threats and risks in an application.
- **Goal:** Find the assets worth protecting, the threats and weaknesses against them and the risk, then drive the fix. In short: **find the bug before an attacker does.**
- **Finding is the easy half.** On EShop, 13 Semgrep rulesets gave 13 unique findings:
  - 9 real, but only **3 root causes** (hardcoded JWT key, weak reset code, one SQL injection)
  - 2 false positives, 2 real but insignificant
- So the core skill is **triage**: REAL, FALSE POSITIVE or NEED MORE INFO, then prove the real ones.

<!-- Source: User_Guide §1.1, §4.4; lecture S11.1 -->

---

## Six security principles, each broken in EShop

| Principle | Meaning | EShop example (checked in the code) |
| --- | --- | --- |
| Confidentiality | Only allowed people see the data | Any order readable without login (`server.js:344–348`) |
| Integrity | Data cannot be changed by the wrong people | Checkout stores the client's total: an order with total 1 |
| Authentication | Verify who is accessing | Hardcoded JWT key (`server.js:9`): anyone can forge a login |
| Authorization | Access follows roles | No route checks the role (`server.js:100–110`) |
| Availability | Available when needed | Two wrong passwords lock an account for 3 minutes (from the code) |
| Non-repudiation | Actions cannot be denied later | No security event is logged |

<!-- Source: User_Guide §1.2; lecture S11.1 -->

---

## Four approaches: SAST, DAST, IAST, SCA

| Approach | Inspects | Blind spot seen on EShop | Our tool |
| --- | --- | --- | --- |
| **SAST** | Source code at rest | Business rules, missing code, rules it does not have | Semgrep CE |
| **DAST** | The running app | Flows it never reaches (baseline: GET only, no login) | OWASP ZAP |
| **IAST** | Static + dynamic, inside the running app | Not used in this project | Mentioned only |
| **SCA** | Third-party libraries and their known CVEs | Not the source of Group A findings | `npm audit` (mentioned) |

**AI** sits on top: It reads the output of SAST or DAST plus the code, and must be checked like any other tool.

<!-- Source: User_Guide §1.3, §1.4; lecture S11.1 -->

---

## OWASP Top 10:2025 and who covers what

| Category | Covered by |
| --- | --- |
| A01 Broken Access Control (SSRF is listed here in 2025) | **Group05** |
| A02 Security Misconfiguration | Other T09 team |
| A03 Software Supply Chain Failures | Other T09 team |
| A04 Cryptographic Failures | Other T09 team |
| A05 Injection | **Group05** |
| A06 Insecure Design | **Group05** |
| A07 Authentication Failures | Other T09 team |
| A08 Software or Data Integrity Failures | Other T09 team |
| A09 Security Logging and Alerting Failures | **Group05** |
| A10 Mishandling of Exceptional Conditions | **Group05** |

<!-- Source: https://top10.owasp.org/2025 (names checked 6/11/2026); split agreed 06/10/2026 -->

---

## Who does what: Tester, developer, SOC

| Role | Responsibility | On EShop |
| --- | --- | --- |
| **Tester** | Finds weaknesses, separates real from false positives, proves real ones with a PoC | 13 Semgrep findings triaged; checkout and coupon flaws proven with requests |
| **Developer** | Fixes the root cause, not one payload | Compute totals and discounts on the server |
| **SOC** | Watches production and responds to attacks | Needs security logs and alerts, which EShop's code does not produce |

A static finding without a PoC is a hypothesis.

<!-- Source: User_Guide §1.5 -->
