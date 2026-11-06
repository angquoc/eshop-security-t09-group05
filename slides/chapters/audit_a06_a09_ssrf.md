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
Part 5 of the final deck (Audit Group A): Ngọc's part, A06, A09, SSRF. Owner: Ngọc.
Frame: 7 steps (what + principle, CVE, manual detection, tool detection, paper, PoC + fix, failure modes).
Source for every claim: docs/audit/A06_A09_SSRF.md (EShop commit 85af3ba, lines checked 23/10/2026).
Paper (step 5) is one line per slide only; paper re-runs come after the presentation (decision 6/11).
Vietnamese version: audit_a06_a09_ssrf_vi.md.
-->

## A06 Insecure Design: The code works, the design is wrong

- **What:** A user can break a business rule because the server takes from the client a value it should compute, or never enforces a rule (who, when, how many times).
- **Violates:** Integrity (prices, orders, discounts) and Authorization (business rules).
- **Real CVE:** CVE-2025-6025, a WooCommerce tip plugin: No server-side check, so a negative tip becomes a discount, up to free orders (CWE-602).

| EShop (`server.js`) | Flaw | Rule broken |
| --- | --- | --- |
| #38 `:299, :303` | Checkout stores the total sent by the client | FR-08 |
| #39–#42 `:362–454` | Coupon: `>` vs `>=`, wrong % formula, no login, usage recorded by the client | FR-09 |
| #43 `:504–507`, #44 `:329` | Admin deletes own account; cancel while shipping | Business rule, FR-10 |

<!-- Source: docs/audit/A06_A09_SSRF.md §1.1, §1.2 (NVD, checked 23/10/2026) -->

---

## A06: How to detect it by hand

This is how #38–#44 were found:
1. Spec vs code: For every rule in the requirements, find the server line that enforces it.
2. Look for values the server should compute: Grep handlers for `req.body.` fields such as `total_amount`, `user_id`, `status`.
3. Tamper with requests (curl, ZAP Request Editor): Change `total_amount`, send the boundary value (exactly `min_order_amount`), drop `user_id`, skip a step (never call `/api/coupon-usage`), or change state at the wrong time (cancel a `shipping` order).

<!-- Source: docs/audit/A06_A09_SSRF.md §1.3 -->

---

## A06: What the tools see


| Tool | Result on the A06 lines | Why |
| --- | --- | --- |
| Semgrep, 13 rulesets | 0 findings | Rules match code patterns, not requirements |
| ZAP baseline | 0 related alerts | GET only, no login: never sent a checkout or coupon request |
| AI, Prompt D | All 7 (#38–#44), one run per requirement: FR-08, FR-09, FR-10, FR-19 | It reads the requirement next to the code. #44 was helped by a code comment that states the rule |

**Pairing:** The AI lists rule violations with concrete abuse requests; a person replays each request on EShop before it counts.

<!-- Source: docs/audit/A06_A09_SSRF.md §1.3, §1.4. Paper (step 5): YuraScanner, NDSS 2025 (CORE A*), reaches multi-step flows with an LLM but tests XSS, not logic -->

---

## A06: PoC on EShop and the fix

PoC #38 (PowerShell, server running, public demo account from `database.js:93`):

```powershell
$base = "http://localhost:3000"
$login = Invoke-RestMethod -Method Post -Uri "$base/api/login" -ContentType "application/json" `
  -Body '{"email":"test@eshop.com","password":"Test1234!"}'
$h = @{ Authorization = "Bearer $($login.token)" }
Invoke-RestMethod -Method Post -Uri "$base/api/checkout" -ContentType "application/json" -Headers $h `
  -Body '{"total_amount":1,"shipping_address":"test"}'
Invoke-RestMethod -Uri "$base/api/orders/my-orders" -Headers $h | Format-Table id, total_amount, status
```

Observed: `Checkout successful`, then order 1 stored with `total_amount 1`. #39–#41 confirmed the same way (AI chapter). #42–#44 not run yet.
**Fix:** The client sends only product ids, quantities and a coupon code; the server takes prices from the database, checks every coupon rule with the logged-in user and records usage in one atomic step.

<!-- Source: docs/audit/A06_A09_SSRF.md §1.6; screenshots admin/weekly/W05/23120061/03_, 04_ -->

---

## A09 Logging & Alerting: No tool reports missing code

- **What:** Failed logins, denied access and admin changes leave no record, so attacks go unnoticed. **Violates:** Non-repudiation.
- **Real CVE:** CVE-2022-30305, Fortinet FortiSandbox and FortiDeceptor: Wrong passwords could be tried again and again with no log entry (CWE-778 by Fortinet, CWE-307 by NVD).
- **Tools:** Semgrep reports code that exists, ZAP sees only HTTP: Neither can say "this log is missing".
- **AI (logging review):** Listed 10 security events in login, token check and admin delete; all "not logged" in the code shown, and it said outside logs cannot be ruled out.

<!-- Source: docs/audit/A06_A09_SSRF.md §2.1, §2.2, §2.4 -->

---

## A09: How to check by hand

1. List the events that must be logged: Failed and successful login, access denied, admin changes.
2. Find each handler and look for a logging call:

```bash
grep -n "console\.\|logger" eshop-sut/backend/server.js
# 571:  console.log(`Server is running on http://localhost:${PORT}`);
```

3. Trigger each event and watch the server output: During the A06 PoC (coupon requests, a login, a checkout), the console showed only its 3 start-up lines.

**Limit:** EShop's own code logs no security event; logs outside the app (proxy, hosting) were not checked.

<!-- Source: docs/audit/A06_A09_SSRF.md §2 (grep re-run 6/11/2026, same result). Paper (step 5): SCLogger, FSE 2024 (CORE A*), logging in general, not security events -->

---

## SSRF: Theory only on EShop, and how we know

- **What:** The server fetches a URL the user controls, so an attacker reaches internal services. CWE-918, under A01 in OWASP Top 10 2025. **Violates:** Confidentiality.
- **Real CVE:** CVE-2025-57822, Next.js: Forwarding user-supplied headers through `next()` could lead to SSRF.
- **By hand:** Find every outbound request, then trace whether the URL comes from the request.

```bash
grep -rnE "http\.request|https\.request|axios|fetch\(|\bgot\b|request\(" eshop-sut/backend \
  --include=*.js --exclude-dir=node_modules
# Only backend/test_profile.js: a manual test script calling a fixed http://localhost URL
```

- **Failure mode:** "No findings" can mean "no sink" or "the tool could not see the sink". Here it means no sink, and only the grep proves it.

<!-- Source: docs/audit/A06_A09_SSRF.md §3 (grep re-run 6/11/2026, same result). Papers (step 5): SSRF vs. Developers, USENIX Security 2024 (A*); Artemis, OOPSLA 2025 (A, LLM-assisted) -->

---

## ★ A06, A09, SSRF: Who found what?

| Finding | Manual | Semgrep | ZAP baseline | AI |
| --- | --- | --- | --- | --- |
| #38 Checkout trusts the client's total | ✓ | ✗ | ✗ | ✓ Prompt D, FR-08 |
| #39–#42 Coupon rules | ✓ | ✗ | ✗ | ✓ Prompt D, FR-09 |
| #43, #44 Self-delete, cancel while shipping | ✓ code | ✗ | ✗ | ✓ FR-19, FR-10 (#44 hinted by a comment) |
| #58 A09 no logging | ✓ grep | ✗ | ✗ (cannot see logs) | ✓ logging review |
| SSRF | ✓ grep: no sink | n/a | n/a | n/a |

Takeaway: Scanners stay silent; AI finds these once given the right requirement and handler, and a person still checks each one.

<!-- Source: docs/audit/A06_A09_SSRF.md §1.4, §1.7, §2.4, §3.4; AI runs 23/10 (promptD_fr09) and 6/11 (promptD_fr08, promptD_fr10, promptD_fr19, promptE_a09) in scripts/ai_triage/ -->
