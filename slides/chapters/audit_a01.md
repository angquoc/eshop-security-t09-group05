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
Part 5 of the final deck (Audit Group A): Hương's area, A01 Broken Access Control. Drafted by Ngọc on 12/11/2026 from Hương's material; Hương reviews.
Frame: 7 steps. Tool detection is shown in detail in the ZAP chapter (zap.md); here it is one line.
Source: report/User_Guide.md §4.5.2; scripts/zap/.
Paper (step 5) is one line in the slide notes only (decision 6/11).
Vietnamese version: audit_a01_vi.md.
-->

## A01 Broken Access Control: Doing what you may not

- **What:** The server lets a caller use a function of another role (BFLA), touch someone else's object (BOLA) or set a field they should not (BOPLA). **Violates:** Authorization, plus Confidentiality and Integrity.
- **Real CVE:** CVE-2025-29927, Next.js: A crafted header skips the authorization middleware (CWE-285), the same root cause as #1.

| # | Type | EShop (`server.js`) |
| --- | --- | --- |
| 1 | BFLA | Admin routes check the token, never the `role` (`:100–110`) |
| 2 | BFLA | Create, update, delete product need no login (`:167, 179, 191`) |
| 3 | BOLA | Any order readable by id, no login, no owner check (`:344–349`) |
| 4 | BOPLA | Profile update accepts `role` from the body (`:118–129`) |
| 5 | BOPLA | Login and `/api/users/me` return the `password` column (`:52, 112–115`) |

<!-- Source: User_Guide §4.5.2 table and steps 1–2. Papers (step 5): BACScan, CCS 2025; BolaRay, CCS 2024; mass assignment in REST APIs, ICSE 2023 -->

---

## A01: How to detect it by hand

1. **List every route and its middleware**, then ask "who may call this?":

```bash
grep -nE '^app\.(get|post|put|delete)' eshop-sut/backend/server.js
```

Routes with no `authenticateToken` (#2, #3) and admin routes with only `authenticateToken` (#1) stand out; so do `role` in `req.body` (#4) and `SELECT *` on `users` (#5).

2. **Repeat each request with the wrong identity:** Log in as `test@eshop.com`, copy the token, call admin, order and profile routes with it, with no token, with someone else's id, with an extra `role` field:

```bash
curl -H "Authorization: Bearer $USER_TOKEN" localhost:3000/api/admin/users    # -> 200, full user list
```

<!-- With tools: ZAP baseline 0/5; ZAP Automation Framework with checkpoints 5/5 (ZAP chapter). Source: User_Guide §4.5.2 steps 3–4 -->

---

## A01: PoC on EShop

`scripts/zap/run_a01.sh` (database reseeded before and after):

| # | Request (identity) | Secure answer | Before | After fix |
| --- | --- | --- | --- | --- |
| 1 | Admin user and order lists (user token) | 403 | **200** | 403 |
| 2 | Create product (no token) | 401 | **200** | 401 |
| 3 | Orders 1–10 from the CSV (user token) | 404 for others | **4/10 readable** | 0/10 |
| 4 | `"role":"admin"` in profile update | 400 | **200**, role becomes admin | 400 |
| 5 | `GET /api/users/me` | no `password` | **High alert** | no alert |

<!-- Source: User_Guide §4.5.2 step 6 -->

---

## A01: The fix, and what it does not fix

`scripts/zap/fix_a01.patch` (51 lines changed in `server.js`):

- **#1, #2:** A `requireAdmin` middleware (`role !== "admin"` → 403) on all 10 admin and category routes and the 3 product write routes.
- **#3:** Orders need login and are queried with `WHERE id = ? AND user_id = ?`: Someone else's order is 404.
- **#4:** Reject any body that contains `role` (400). **#5:** An explicit column list instead of `SELECT *`.

Drafted with AI, accepted only after the "after" run passed every checkpoint. **Still open:** `requireAdmin` trusts the role inside the JWT, which is safe only once the hardcoded JWT key is removed; passwords are still stored in plaintext (A04, the other T09 team).

<!-- Source: User_Guide §4.5.2 step 6 (fix list, reviewer notes) -->
