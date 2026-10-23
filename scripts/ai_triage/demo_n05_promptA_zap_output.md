# Demo clip n05: Prompt A reused on ZAP output (4 alerts)

| Field | Value |
| --- | --- |
| Date | 23/10/2026, recorded as `ngoc_n05_zap_input.mp4` |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), screen-recorded for the demo video |
| Plan | Claude Max (trả phí) |
| Agent / model | Claude Code in VS Code, new session; model shown: Claude Opus 5.5, effort High |
| Prompt | `scripts/ai_triage/promptA_zap_filled.txt` (Prompt A with the 4 alerts of `scripts/zap/out/before/zap_a01_report.json`); the recording script asked for a "do not use tools" line on top (not checked from the recording) |
| Isolation | The answer contains nothing outside the prompt |

**Purpose:** Show that the same Prompt A works for DAST output, not only SAST.

## Check against what the team verified

| Alert | AI label | Team evidence | OWASP 2025 / CWE pair given by the AI |
| --- | --- | --- | --- |
| Z1 Password field in API response | NEED MORE INFO (leaning REAL) | REAL: Hương's run shows the `password` field (group list #5, `report/User_Guide.md` §4.5.2). The AI only had ZAP's one-word evidence, so asking for the body is fair | A01 / CWE-200: matches the official A01 list |
| Z2 `Access-Control-Allow-Origin: *` | REAL, impact not shown | Header present; EShop uses Bearer tokens, so impact is limited, as the AI says | A02 / CWE-942: matches the A02 list |
| Z3 `X-Powered-By: Express` | REAL | Header present | A02 / CWE-497: **wrong pair**, CWE-497 is listed under A01 |
| Z4 Missing `X-Content-Type-Options` | REAL (low impact) | Header missing | A02 / CWE-693: **wrong pair**, CWE-693 is not in the A02 list (and not in A01) |

**Takeaway:** The template transfers to ZAP output without changes. As with Semgrep, labels were sensible and the weak spots were the OWASP/CWE pairs (2 of 4) and a NEED MORE INFO caused by thin evidence.

## Raw answer (verbatim)

| ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check |
|---|---|---|---|---|---|---|
| Z1 | NEED MORE INFO (leaning REAL) | ZAP's only evidence is the token `"password"`. The quotes suggest a JSON key, but the response body isn't included. Without it I can't tell whether the field carries a value (plaintext or hash), is `null`/empty, or is a different key such as `password_updated_at`. Also missing: the `/api/users/me` route handler, so I can't confirm a `SELECT *` or a missing field strip. | GET http://localhost:3000/api/users/me (response body, no parameter) | A01:2025 Broken Access Control / CWE-200 | Medium | Log in as a normal user and run `GET /api/users/me` with the token. Check that `password` holds a real value and whether it's plaintext or a hash. Then read the handler: does it select every column, and does it strip `password` before `res.json()`? |
| Z2 | REAL (misconfiguration; exploitability not shown) | The header `Access-Control-Allow-Origin: *` is present on routes that serve user and order data. A wildcard alone doesn't let another site read credentialed responses: browsers refuse `*` together with credentials, and a Bearer token isn't sent automatically. So the impact depends on how the API authenticates. | GET /api/orders/1, /api/orders/4, /api/orders/5, /api/users/me; POST /api/products (all localhost:3000, response header) | A02:2025 Security Misconfiguration / CWE-942 (ZAP's CWE-264 is an outdated category) | High that the header is present; Medium that it matters | (1) Is auth a cookie or `Authorization: Bearer`? (2) Is `Access-Control-Allow-Credentials: true` ever sent? (3) Send `Origin: https://evil.example` and see whether it gets reflected. (4) Do any of these routes return data without auth? |
| Z3 | REAL | The response header `X-Powered-By: Express` reveals the server framework. That's information disclosure that helps an attacker pick framework-specific attacks, with no direct impact on its own. | GET /api/admin/orders, /api/orders/1, /api/orders/2, /api/users/me; PUT /api/users/me (localhost:3000, response header) | A02:2025 Security Misconfiguration / CWE-497 | High | Run `curl -i http://localhost:3000/api/users/me` and confirm the header. Check whether the app calls `app.disable('x-powered-by')` or uses `helmet` (I don't have that code). |
| Z4 | REAL (low impact) | The `x-content-type-options` header is missing (evidence `-`, meaning absent). For JSON API responses the risk of MIME sniffing is low, but it's still a missing hardening header. | GET /api/admin/users, /api/orders/4, /api/orders/5; POST /api/products; PUT /api/users/me (localhost:3000, response header) | A02:2025 Security Misconfiguration / CWE-693 | High that it's missing; Low impact | Check the response headers for `X-Content-Type-Options: nosniff` and confirm `Content-Type: application/json`. Check whether any security-header middleware (such as `helmet`) is configured. |

**Notes outside the table** (based only on the evidence above):
- ZAP lists only 5 instances per alert, so Z2–Z4 probably affect every endpoint on `localhost:3000`, not just the ones shown.
- Z2 and Z4 include `/api/orders/1`, `/4`, `/5` and `/api/admin/*`. Passive DAST can't tell whether those routes check ownership or roles (IDOR / broken access control). Test that by hand: request another user's order with your own token, and call `/api/admin/*` with a non-admin token.
