# Security Audit: A06 Insecure Design, A09 Logging & Alerting Failures, SSRF

**Team:** Group05 (T09 Security Testing). **Owner:** Nguyễn Thị Ánh Ngọc (23120061).
**System under test:** EShop, commit `85af3ba` (https://github.com/ttbhanh/eshop-sut). All line numbers refer to this commit and were checked in the source on 23/10/2026.
**Frame:** The 7-step frame in `admin/Phan_cong.md`: (1) Overview, (2) Real-world CVE (last 5 years), (3) Manual detection, (4) Tool detection (traditional + AI), (5) Research paper (CORE/CCF rank ≥ B, last 5 years), (6) PoC on EShop and fix, (7) Failure modes.
**Status:** Draft 0.3 (06/11/2026). Steps 1–5 and 7 complete. Step 6: A06 PoC run for #38–#41; A09 partly observed; #42–#44 not run yet. Step 4 (AI) extended on 06/11/2026: Prompt D run on FR-08, FR-10 and FR-19, and an AI logging review for A09.
**Vietnamese version:** `docs/audit/A06_A09_SSRF_vi.md` (same content; this English version feeds the User_Guide).

---

## 1. A06:2025 Insecure Design: Business-flow flaws

### 1.1 Overview

Insecure Design covers flaws in the **design** of a feature: The code does what it was written to do, but the design lets a user break a business rule. Typical signs are values the server should compute but takes from the client, and rules (who, when, how many times) that are not enforced on the server.
**Principles violated:** Integrity (prices, orders and discounts can be changed) and Authorization (business rules about who may do what, and when).

EShop findings (group list `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`, items #38–#44), each checked against the code and the EShop requirements (`README.md`):

| # | Flaw | Evidence (`backend/server.js` unless stated) | Requirement broken |
| --- | --- | --- | --- |
| 38 | Checkout stores the total sent by the client | Lines 299, 303 take `total_amount` from `req.body` and insert it; the web page lets users edit the total (`frontend-web/src/pages/Checkout.jsx:93–97`) | FR-08: "Backend phải tự tính lại tổng tiền; không chấp nhận giá trị `total_amount` do client gửi lên" |
| 39 | Coupon threshold uses `>` | Line 379 `if (total_amount > coupon.min_order_amount)` | FR-09 C3: total **>=** minimum |
| 40 | Wrong percent formula | Lines 399–401 and 419–421: `total_amount * (1 - coupon.discount_value)`; `SAVE10` is stored as `10` (`database.js:107`), so a 500,000 order gets a discount of −4,500,000 and pays 5,000,000 | FR-09: `total × discount_value / 100` |
| 41 | Coupon works without login; usage limit checked on a client-sent `user_id` | Line 363 has no `authenticateToken`; line 386 checks usage only `if (user_id)` | FR-09 C4 (logged in), C5 (usage limit) |
| 42 | Coupon usage recorded by a separate client request | Line 444 `/api/coupon-usage`; the client calls it after checkout (`Checkout.jsx:54–58`); skip the call and no usage is recorded | FR-09 C5 |
| 43 | An admin can delete their own account | Lines 504–507 delete by id with no check against the caller. **Wider than A06:** No route checks the role (`/api/admin/*` uses only `authenticateToken`, group list #1 BFLA), so any logged-in user can call this route; with #4 (role set from `PUT /api/users/me`, lines 119–126) a user can also make themselves admin. Those parts are A01, see below | Business rule (no self-delete) |
| 44 | A user can cancel an order that is being shipped | Line 329 only blocks `delivered` and `canceled`; the comment on line 328 states the intended rule. Ownership is checked (line 323 `WHERE id = ? AND user_id = ?`), so this is a pure state-machine flaw | FR-10: cancel only when `pending` or `confirmed` |

**Scope boundary with A01 (Broken Access Control):** This section covers business rules only. The access-control flaws below sit on routes this audit touches; they are A01, already in the group list and owned by Hương. They are referenced here, not re-audited, and not counted as A06. Each line was checked in the code on 23/10/2026.

| Group # | Flaw (A01 / OWASP API) | Evidence (`backend/server.js`) | Why it matters here |
| --- | --- | --- | --- |
| 1 | BFLA: Admin routes check only the token, never the role | `authenticateToken` (lines 100–110) only verifies the JWT; all 7 `/api/admin/*` routes (lines 199, 457, 483, 494, 504, 510, 525) and the category write routes (249, 257, 269) use nothing else; no line reads `req.user.role` | Any logged-in user can delete users (#43), change coupons or change order status |
| 2 | BFLA: Product create, update and delete need no login | Lines 167, 179, 191 have no middleware at all | Prices used by checkout can be changed by anyone, so even a server-computed total (fix for #38) relies on this being fixed |
| 3 | BOLA: Any order can be read without login | `GET /api/orders/:id` (lines 344–348) has no middleware and no owner filter | Exposes totals and shipping addresses of other users' orders |
| 4 | BOPLA: Users can set their own role | `PUT /api/users/me` takes `role` from the body (lines 119–126) | A user can become admin, which widens #43 |
| 5 | BOPLA: Responses include the password field | Login returns the full `SELECT *` user row (line 52); `GET /api/users/me` does the same (line 113) | Combined with plaintext storage (group list #21), passwords leave the server |

### 1.2 Real-world example (CVE, last 5 years)

**CVE-2025-6025**, Order Tip for WooCommerce (WordPress plugin), all versions up to 1.5.4. NVD description: "lack of server-side validation on the `data-tip` attribute, which makes it possible for unauthenticated attackers to apply an excessive or even negative tip amount, resulting in unauthorized discount up to free orders". Weakness CWE-602 (Client-Side Enforcement of Server-Side Security); CVSS 3.1 base score 7.5; published 15/08/2025. Source: NVD API, checked 23/10/2026.
**Link to EShop:** Same pattern as **#38**: The server trusts an amount sent by the client (CWE-602); our PoC set the checkout total to 1 and the order was stored with that total (§1.6). It is **not** the same as #40: There the server's own formula is wrong, and the negative "discount" makes the customer pay **more** (5,000,000 for a 500,000 order), so it gives an attacker no cheaper order. The group list records #40 as a functional bug whose security impact still has to be shown.

### 1.3 Manual detection

1. **Spec vs code review.** For every rule in the requirements, find the line that enforces it on the server. A rule with no enforcing line, or enforced only in the frontend, is a finding. This is how #38–#44 were found.
2. **Look for values the server should compute itself:** Prices, totals, discounts, user id, order status. Grep the handlers for `req.body.` fields with those names.
3. **Tamper with requests** (curl, Burp Repeater or ZAP Request Editor): Change `total_amount`, send a negative or boundary value (exactly `min_order_amount`), remove `user_id`, skip a step of the flow (never call `/api/coupon-usage`), or call a state change in the wrong state (cancel a `shipping` order).

### 1.4 Tool detection

| Tool | Result on the A06 lines | Why |
| --- | --- | --- |
| Semgrep CE 1.180.0 (SAST), 13 rulesets (`admin/weekly/W05/23120061/semgrep_extended_triage.md`) | **0 findings** on lines 297–309, 321–342, 362–454 or 504–507 | Rules match code patterns; they do not know the requirements |
| OWASP ZAP 2.17.0 baseline (DAST), run by Hương (`admin/weekly/W04/23120046/`) | **0 related alerts** | The API scan reached 5 endpoints, all with GET, without login; it never sent `POST /api/checkout` or `POST /api/apply-coupon` |
| Claude with Prompt D (AI business-logic review), `scripts/ai_triage/promptD_fr09_claude_output.md` | **Input:** The FR-09 text (`README.md` lines 110–138) and `server.js` lines 362–454 only (`/api/apply-coupon` and `/api/coupon-usage`); **not** the checkout handler (lines 297–309), the frontend or `database.js`. **Output:** All four coupon flaws (#39–#42) and the ignored-error crash risk (group list #61), with no wrong claims, in about 40 seconds. It did **not** find #38, because it never saw checkout; it only warned that the total comes from the client and that checkout "needs checking" | The prompt gives the AI the requirement, which no scanner has |
| Claude with Prompt D, one run per requirement (06/11/2026): `scripts/ai_triage/promptD_fr08_checkout_claude_output.md`, `promptD_fr10_cancel_claude_output.md`, `promptD_fr19_admin_delete_claude_output.md` | **FR-08 + checkout (lines 297–309):** Found #38 (~27 s). **FR-10 + cancel (lines 321–342):** Found #44 (~33 s), but line 328 is a comment that states the correct rule, so this run does not show that the AI can find #44 on its own. **FR-19 + admin delete (lines 504–507):** Found #43 (~21 s) and the missing role check (A01, group list #1). No wrong claims in any run. New leads, not verified yet: A race when canceling (the `UPDATE` on line 334 does not re-check the status) and `err.message` returned to the client on line 305 | Same prompt as above; #38 was missed on 23/10 only because its handler was not in the input |

**Pairing used (traditional + AI):** The AI reads the requirement next to the code and lists rule violations with concrete abuse requests; a person then confirms each one by replaying the request against EShop (curl, or ZAP/Burp), because the AI's abuse requests are only hypotheses until they run.

### 1.5 Research paper

- **A. Stafeev, T. Recktenwald, G. De Stefano, S. Khodayari, G. Pellegrino, "YuraScanner: Leveraging LLMs for Task-driven Web App Scanning", NDSS 2025** (DOI 10.14722/ndss.2025.240388). Venue rank: CORE2023 **A\*** (checked on the ICORE portal). The paper starts from the same problem we see in step 1.4: Conventional scanners do not understand multi-step workflows, so they rarely reach deep states such as a completed checkout. YuraScanner uses an LLM as a goal-based agent to carry out multi-step tasks; on 20 web apps it found 12 zero-day XSS, against 3 for Black Widow.
  **Limit, stated honestly:** YuraScanner tests the states it reaches for XSS, not for business-logic flaws. It addresses *reaching* business flows, which is the first half of detecting A06.
- **Gap:** We did not find a 2021–2026 paper at a CORE ≥ B venue that directly detects business-logic flaws such as price or coupon abuse. The closest work is older than five years and is listed only as background: G. Pellegrino and D. Balzarotti, "Toward Black-Box Detection of Logic Flaws in Web Applications", NDSS 2014; F. Sun, L. Xu, Z. Su, "Detecting Logic Vulnerabilities in E-Commerce Applications", NDSS 2014.

### 1.6 PoC on EShop and fix

**Status: Run by Ngọc on 23/10/2026 (~13:54) against a local EShop backend** (`node server.js`, fresh seed), from a PowerShell terminal in VS Code. Every result matched the expectation derived from the code. Screenshots: `admin/weekly/W05/23120061/01_…04_poc_a06_*.png`.

| # | Request | Expected (from code) | Observed |
| --- | --- | --- | --- |
| 40, 41 | `POST /api/apply-coupon` with `{"code":"SAVE10","total_amount":500000}`, no login, no `user_id` | Accepted; `discount_amount` −4,500,000; `final_amount` 5,000,000 | `success: True`, `discount_amount: -4500000`, `final_amount: 5000000` (screenshot 01) |
| 39 | Same, with `total_amount` 300000 (= the minimum) | Rejected, although FR-09 allows `>=` | `HTTP 400`, "Đơn hàng chưa đủ giá trị tối thiểu 300.000 ₫ để áp dụng mã này" (screenshot 02) |
| 38 | Log in as the demo user, then `POST /api/checkout` with `{"total_amount":1,"shipping_address":"test"}` | Order accepted with the client's total | `Checkout successful`, `orderId: 1` (screenshot 03) |
| 38 | `GET /api/orders/my-orders` | Stored total is 1 | Order 1: `total_amount 1`, `status pending` (screenshot 04) |

PowerShell commands used (any folder; the server must be running):

```powershell
$base = "http://localhost:3000"
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":500000}'
try { Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":300000}' } catch { "HTTP " + $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }
$login = Invoke-RestMethod -Method Post -Uri "$base/api/login" -ContentType "application/json" -Body '{"email":"test@eshop.com","password":"Test1234!"}'   # public demo account, database.js:93
$h = @{ Authorization = "Bearer $($login.token)" }
Invoke-RestMethod -Method Post -Uri "$base/api/checkout" -ContentType "application/json" -Headers $h -Body '{"total_amount":1,"shipping_address":"test"}'
Invoke-RestMethod -Uri "$base/api/orders/my-orders" -Headers $h | Format-Table id, total_amount, status, shipping_address
```

Not run yet: #42 (usage never recorded if the client skips `/api/coupon-usage`), #43 (admin self-delete), #44 (cancel while shipping).

**Fix direction (to compare with an AI fix from Prompt C later):**
**Checkout and coupon (#38–#42): The server must compute every amount itself.** Today the cart, with prices, lives in the frontend (`frontend-web/src/context/CartContext.jsx`), checkout stores only `total_amount` from the client, and the schema has no `order_items` table.
1. **Accept only what the client owns:** Product ids, quantities and an optional coupon code. Ignore any price, `total_amount`, `discount_amount`, `final_amount` or `user_id` sent by the client.
2. **Prices from the database:** Load each price from the `products` table, reject unknown products and quantities that are not positive integers, and compute the subtotal on the server.
3. **Coupon checked on the server:** With `req.user.id` and the server subtotal, check C1–C5 (C3 as `subtotal >= min_order_amount`) and compute the discount with the FR-09 formula (`subtotal × discount_value / 100` for percent, the fixed value otherwise), capped so the final amount is never negative.
4. **Usage recorded atomically:** Make "check the user's usage count" and "insert the `coupon_usage` row" one atomic step, for example a single `INSERT INTO coupon_usage ... SELECT ... WHERE (SELECT COUNT(*) FROM coupon_usage WHERE coupon_id = ? AND user_id = ?) < ?` statement, and only then insert the order with the server-computed total. EShop shares one sqlite3 connection (`database.js:5`), so a multi-step transaction spread over callbacks can interleave with other requests; a single atomic statement avoids that.
5. **Remove the client's role in recording:** `/api/apply-coupon` becomes a login-only preview that stores nothing, and the client-callable `/api/coupon-usage` is removed.
6. **Keep line items:** Add an `order_items` table (product id, quantity, unit price at purchase) so an order's total can be re-checked later.
- #43: Refuse `DELETE /api/admin/users/:id` when `id` equals `req.user.id`. This alone is not enough: The A01 fixes (a role check on every `/api/admin/*` route for #1, and ignoring `role` in `PUT /api/users/me` for #4) are needed first.
- #44: Allow cancel only when `status` is `pending` or `confirmed`.

### 1.7 Failure modes

1. **SAST has no specification.** Semgrep found nothing on any A06 line, because "total must be computed on the server" or "threshold is `>=`" is a business rule, not a code pattern.
2. **DAST baseline never reaches the flow.** An unauthenticated, GET-only crawl cannot submit a checkout or apply a coupon, so "no alerts" says nothing about A06.
3. **AI is only as good as the requirement and code it is given.** Prompt D needed FR-09 and the full handler. It also marked what it could not see ("depends on code not shown"), and its abuse requests must still be run before they count as findings. Evidence: #38 was missed when the checkout handler was left out (23/10) and found when it was given (06/11). Code comments can also give the answer away: Line 328 states the rule that #44 breaks.

---

## 2. A09:2025 Security Logging and Alerting Failures

### 2.1 Overview

Security-relevant events (failed logins, access denied, admin changes) are not recorded, or are recorded without anyone being alerted, so attacks go unnoticed and cannot be traced afterwards.
**Principle violated:** Non-repudiation (no record of who did what), which also weakens detection.

EShop (group list #58): In the application code, the backend logs only operational messages: server start (`server.js:571`) and database connection and seeding (`database.js:7, 9, 113`). There is no log on a failed login (`server.js:53–63`), on a rejected token (`server.js:106`), or on an admin deleting a user (`server.js:504–507`).

**What was checked, and what was not:**
- **Checked:** The application code (`server.js`, `database.js`), the backend dependencies in `package.json` (no logging library such as morgan, winston or pino, and nothing for monitoring or alerting), and the backend's console output during one local run.
- **Not checked:** Logs outside the application (reverse proxy, hosting platform, process manager, operating system) and any external monitoring or alerting. The repository contains none of these, but a real deployment could add them.
- **So the conclusion is limited to:** EShop's own code does not log or alert on security events. We do not claim that a deployed EShop has no logs at all.

### 2.2 Real-world example (CVE, last 5 years)

**CVE-2022-30305**, Fortinet FortiSandbox and FortiDeceptor (several 3.x and 4.x versions). NVD description: An insufficient logging vulnerability "may allow a remote attacker to repeatedly enter incorrect credentials without causing a log entry, and with no limit on the number of failed authentication attempts". Weakness CWE-778 (Fortinet) and CWE-307 (NVD); CVSS 3.1: 3.7 (Fortinet), 7.5 (NVD); published 06/12/2022. Source: NVD API, checked 23/10/2026.
**Link to EShop:** Same gap, within what we checked: A failed login on `/api/login` leaves no trace in the application's own logging (code and console).

### 2.3 Manual detection

1. List the security events that should be logged (failed and successful login, access denied, privilege or data changes by admins).
2. Find the handler for each event and check for a logging call: `grep -n "console\.\|logger" backend/server.js` returns only line 571.
3. Trigger each event (for example, a wrong password) and watch the server output for a record.

### 2.4 Tool detection

- **Semgrep (SAST):** None of the 13 rulesets reported missing logging. Pattern tools report code that exists; missing code needs a custom rule (for example, "a handler that returns 401 or 403 with no logging call"). Not written yet.
- **ZAP (DAST):** Sees only HTTP traffic, not the server's logs, so it cannot tell whether an event was logged.
- **AI:** Logging review run on 06/11/2026 (`scripts/ai_triage/promptE_a09_logging_claude_output.md`). The prompt does not say which events must be logged. Given the login handler, `authenticateToken` and the admin delete route, Claude listed 10 security events and marked all 10 as not logged in the code shown, while saying that logs outside the code cannot be ruled out: the same limit as §2.1. It also noted, correctly, that a successful login resets the failure counter (line 48), which erases the trace of a brute force that ends in success.

### 2.5 Research paper

- **Y. Li, Y. Huo, R. Zhong, Z. Jiang, J. Liu, J. Huang, J. Gu, P. He, M. R. Lyu, "Go Static: Contextualized Logging Statement Generation", FSE 2024** (arXiv 2402.12958). Venue rank: CORE2023 **A\*** (checked on the ICORE portal). SCLogger combines static analysis with an LLM to predict where a logging statement is needed and what it should contain; it improves logging position accuracy by 8.7% over the previous state of the art.
  **Limit:** It targets logging in general, not security events specifically.
- **Topic match, venue not ranked (not counted):** A. M. Azahari, D. Balzarotti, "An Automated Approach to Reveal Missing Logs Around Sensitive Operations", ACM Digital Threats: Research and Practice, published 7 May 2026 (DOI 10.1145/3812653). It is a journal, and CORE no longer ranks journals. Its tool, BlindSpot, uses static analysis to find sensitive operations with no log; in ten desktop applications, only 37 of 124 sensitive operations (29.8%) had any log.

### 2.6 PoC on EShop

- **Static evidence (done):** The grep in 2.3 shows no logging call in any authentication or admin handler.
- **Dynamic observation (23/10/2026):** During the A06 PoC run (coupon requests, a successful login and a checkout), the server's console showed nothing beyond its three start-up lines ("Database initialized and seeded", "Server is running", "Connected to database"). No request, login or order was logged.
- **Not run yet:** A failed login specifically. The code shows the same result is expected: The failed-login branch (`server.js:53–63`) has no logging call.

### 2.7 Failure modes

1. **Scanners report what exists, not what is missing.** No SAST or DAST result means nothing for A09.
2. **`console.log` is not security logging.** Where EShop's code logs at all, it prints plain text to the console: The code adds no timestamp, user or event type, writes nothing to a file and raises no alert. Whether a deployment captures the console elsewhere was not checked.

---

## 3. SSRF (Server-Side Request Forgery)

### 3.1 Overview

The server sends an HTTP request to a URL that the user controls, so an attacker can make it reach internal services or cloud metadata endpoints. CWE-918. It was A10:2021; in the OWASP Top 10 2025, CWE-918 is listed under **A01 Broken Access Control** (checked on top10.owasp.org); in the OWASP API Top 10 2023 it is API7.
**Principle violated:** Confidentiality (internal data is exposed through the server).

**EShop: No SSRF flow (theory only).** The backend never makes an outbound HTTP request: A grep for `http.request`, `https.request`, `axios`, `fetch(`, `got` and `request(` in `backend/` finds nothing except the manual test script `test_profile.js`, which calls a fixed `http://localhost` URL. This matches group list item #6.

### 3.2 Real-world example (CVE, last 5 years)

**CVE-2025-57822**, Next.js before 14.2.32 and 15.4.7. NVD description: When `next()` was used without explicitly passing the request object, "it could lead to SSRF in self-hosted applications that incorrectly forwarded user-supplied headers". CWE-918; CVSS 3.1: 6.5 (GitHub), 8.2 (NVD); published 29/08/2025. Source: NVD API, checked 23/10/2026.

### 3.3 Manual detection

1. Find every outbound request in the server code (HTTP clients, URL fetchers, webhooks, image or PDF fetchers).
2. Trace whether any part of the URL, host or forwarded headers comes from the request (query, body, headers).
3. If so, test with URLs pointing to `localhost`, private IP ranges or a callback server you control, and check allow-list logic for bypasses (redirects, alternative IP notations).

### 3.4 Tool detection

- **SAST:** Taint analysis from request input to an HTTP-client call. On EShop there is no such call, so no tool can report one; that empty result is correct here, but it has to be confirmed by the grep in 3.1, not assumed.
- **DAST:** Needs a parameter that accepts a URL, plus an out-of-band callback server to see whether the server made the request. EShop has no such parameter.
- **AI:** Recent research uses LLMs inside taint analysis for SSRF (Artemis, below).

### 3.5 Research papers

- **M. Wessels, S. Koch, G. Pellegrino, M. Johns, "SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications", USENIX Security 2024**. Venue rank: CORE2023 **A\*** (checked on the ICORE portal). Data-flow analysis from attacker-controlled input to server-side request functions across 27,078 open-source PHP applications, followed by manual review: "The hypermajority of our 237 detected data flows are vulnerable", and "only two analyzed applications implement safe SSR features".
- **Y. Ji, T. Dai, Z. Zhou, Y. Tang, J. He, "Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-Procedural Path-Sensitive Taint Analysis", OOPSLA 2025** (DOI 10.1145/3720488). Venue rank: CORE2023 **A** (checked on the ICORE portal). An LLM helps static taint analysis find SSRF sources and sinks; on 250 PHP applications it found 106 true SSRFs with 15 false positives, including 35 new ones, 24 of which received CVE IDs. This is the AI-assisted detection counterpart for SSRF.

### 3.6 PoC on EShop

Not applicable: EShop has no SSRF sink (see 3.1).

### 3.7 Failure modes

1. **"No findings" can mean "no sink" or "tool could not see the sink".** On EShop it means no sink, and we know that only because we checked the code by hand.
2. **SAST misses sinks it does not know** (custom HTTP wrappers, third-party libraries), and **DAST misses SSRF without an out-of-band callback**, because the response often looks normal.

---

## References

[1] OWASP Foundation, "OWASP Top 10:2025," https://top10.owasp.org/2025/ (A01, A06, A09 pages; accessed 23/10/2026).
[2] NIST, "National Vulnerability Database," entries CVE-2025-6025, CVE-2022-30305, CVE-2025-57822, https://nvd.nist.gov/ (accessed via the NVD API 2.0, 23/10/2026).
[3] A. Stafeev, T. Recktenwald, G. De Stefano, S. Khodayari, and G. Pellegrino, "YuraScanner: Leveraging LLMs for Task-driven Web App Scanning," in *Proc. NDSS*, 2025, doi: 10.14722/ndss.2025.240388.
[4] Y. Li *et al.*, "Go Static: Contextualized Logging Statement Generation," in *Proc. ACM Int. Conf. Foundations of Software Engineering (FSE)*, 2024.
[5] M. Wessels, S. Koch, G. Pellegrino, and M. Johns, "SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications," in *Proc. 33rd USENIX Security Symposium*, 2024.
[6] Y. Ji, T. Dai, Z. Zhou, Y. Tang, and J. He, "Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-Procedural Path-Sensitive Taint Analysis," in *Proc. ACM OOPSLA*, 2025, doi: 10.1145/3720488.
[7] A. M. Azahari and D. Balzarotti, "An Automated Approach to Reveal Missing Logs Around Sensitive Operations," *ACM Digital Threats: Research and Practice*, 2026, doi: 10.1145/3812653. (Background; journal not ranked by CORE.)
[8] G. Pellegrino and D. Balzarotti, "Toward Black-Box Detection of Logic Flaws in Web Applications," in *Proc. NDSS*, 2014. (Background; older than five years.)
[9] F. Sun, L. Xu, and Z. Su, "Detecting Logic Vulnerabilities in E-Commerce Applications," in *Proc. NDSS*, 2014. (Background; older than five years.)
[10] ICORE, "CORE Conference Portal," CORE2023 ranks for NDSS, USENIX Security, FSE, OOPSLA, https://portal.core.edu.au/conf-ranks/ (accessed 23/10/2026).
