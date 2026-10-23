# AI triage run 2: Trail of Bits skill `vulnerability-triage-brocards` on 13 Semgrep findings

| Field | Value |
| --- | --- |
| Date | 09:08 23/10/2026 |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), via Claude Code |
| Agent | Claude (Anthropic), model `claude-opus-5-5`, Claude Code subagent |
| Plan | Claude Max (trả phí), effort High |
| Skill | `vulnerability-triage-brocards` 0.1.3 by Trail of Bits (plugin marketplace `trailofbits/skills`, license CC-BY-SA-4.0). Brocards adapted from W. Woodruff, "Brocards for vulnerability triage" (2026), https://vulnbrocards.com/ |
| Workflow | Skill default: Brocards 1→7 in order, stop at the first DISMISS; skill's own output format |
| Input | `scripts/ai_triage/semgrep_13_findings_input.md` (same 13 findings as run 1, **no human labels**) |
| Isolation | Fresh subagent context. Allowed tools: Skill (this skill only) + Read (the input file only). Checked its transcript afterwards: Calls were Skill, Read on the input file, and the hand-back; no other file was read. |
| Time | ~111 s |

## 1. So sánh 3 cách phân loại

> **Đã thay thế (23/10):** Bảng dưới so với bản triage ngày 22/10 do Claude soạn, trước khi có nhãn tham chiếu. Kết quả chấm chính thức theo nhãn tham chiếu Ngọc đã duyệt (NIST SP 500-297): `scripts/ai_triage/comparison_6_runs.md`.

Nhãn tay: `admin/weekly/W05/23120061/semgrep_extended_triage.md`. Prompt A: `scripts/ai_triage/promptA_claude_output.md`. Quy đổi nhãn brocards: ACCEPT = real, DISMISS = false positive, NEEDS-MORE-INFO = need more info.

| ID | Nhãn tay | Prompt A (template nhóm) | Brocards (skill) | Brocard quyết định |
| --- | --- | --- | --- | --- |
| F1 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F2 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F3 | FP | FP ✅ | DISMISS ✅ | 1 Threat Model |
| F4 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F5 | **NMI** | **REAL (khai thác khó)** ❌ | **DISMISS** ❌ | 1 Threat Model |
| F6 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F7 | real | REAL ✅ | **NEEDS-MORE-INFO** ❌ | 3 Outside of Usage |
| F8 | FP | FP ✅ | DISMISS ✅ | 1 Threat Model |
| F9 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F10 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F11 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F12 | real | REAL ✅ | ACCEPT ✅ | all PASS |
| F13 | FP | FP ✅ | DISMISS ✅ | 1 Threat Model |
| | **Khớp nhãn tay** | **12/13** | **11/13** | |
| | Thời gian | ~52 s | ~111 s | |

**Kiểm chứng các nhận định mới của skill:**
- F5: "Có khóa tài khoản giới hạn số lần thử": Đúng, `server.js:54–58` cộng `login_attempts` và khóa 180 s khi ≥ 3.
- F10: "Route không có `authenticateToken`, ẩn danh cũng khai thác được": Đúng, `server.js:141` là `app.get("/api/products", (req, res) => {`.

**Nhận xét (nguyên liệu cho User_Guide §4.4, Failure Modes, Activity):**
1. **F5 có 3 câu trả lời khác nhau** cho cùng một dòng code (tay: NMI, Prompt A: real nhưng khó khai thác, brocards: DISMISS). Cả 3 đều chỉ ra lỗi thật là mật khẩu lưu dạng rõ, nằm ngoài phạm vi rule. Đây là thẻ thảo luận tốt nhất cho Activity: "Nhãn đúng phụ thuộc vào câu hỏi mình đang trả lời".
2. **F7: Skill thận trọng hơn vì thiếu ngữ cảnh.** Input chỉ có dòng 69–75, không có đoạn trả token trong response (`server.js:78–81`). Brocard 3 đòi bằng chứng đường khai thác nên trả NEEDS-MORE-INFO. Người xem đủ code kết luận real. → Failure mode: **AI triage chỉ tốt bằng ngữ cảnh được đưa vào.**
3. **Skill có cấu trúc, dễ audit hơn:** Mỗi kết luận chỉ rõ brocard nào quyết định. Nhưng mặc định dừng ở DISMISS đầu tiên nên không thấy các brocard sau.
4. **Prompt tự viết khớp nhãn tay nhiều hơn** trên bộ nhỏ này, nhưng chênh 1 finding trên 13 là quá ít để kết luận cái nào tốt hơn.

## 2. Raw AI answer (verbatim)

### Final table

| ID | Overall Verdict | Deciding brocard # | One-line reasoning |
|----|-----------------|--------------------|--------------------|
| F1 | ACCEPT | all PASS | Hardcoded JWT key (lines 9/51) enables token forgery; duplicate of the F4 root cause. |
| F2 | ACCEPT | all PASS | Same hardcoded key, reported around authenticateToken (line 105); duplicate of F4. |
| F3 | DISMISS | 1 | Auth is a header bearer token, not cookies, so there is no CSRF threat model in the shown code. |
| F4 | ACCEPT | all PASS | Root cause: literal SECRET_KEY on line 9 lets anyone with the source forge JWTs for any user. |
| F5 | DISMISS | 1 | String-compare timing over the network with lockout is not practically exploitable; file plaintext password storage separately. |
| F6 | ACCEPT | all PASS | jwt.sign uses the hardcoded key (line 51); duplicate of F4. |
| F7 | NEEDS-MORE-INFO | 3 | Weak 4-digit Math.random reset token, but the reset-token consumer endpoint, rate limiting and token delivery are missing from the input. |
| F8 | DISMISS | 1 | `token == null` compares against null, not a secret; false positive. |
| F9 | ACCEPT | all PASS | jwt.verify trusts the hardcoded key (line 105); duplicate of F4. |
| F10 | ACCEPT | all PASS | Unauthenticated req.query.search is interpolated into SQL (line 144), a clear SQL injection. |
| F11 | ACCEPT | all PASS | test_profile.js leaks the same live JWT key and demonstrates forgery; merge into F4. |
| F12 | ACCEPT | all PASS | Same line as F11 from another ruleset; merge into F4. |
| F13 | DISMISS | 1 | HTTP to localhost loopback has no network attacker on the path. |

### Per-finding summaries

#### F1 (nodejsscan hardcoded_jwt_secret, backend/server.js:5–66)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | Anyone who reads the source learns SECRET_KEY (line 9) and can forge a JWT with any id/role, which jwt.sign (line 51) and jwt.verify (line 105) treat as valid. |
| 2 | Exploit from the Heavens | PASS | Read access to the source does not already give an attacker an authenticated session as another user on the running app. |
| 3 | Outside of Usage | PASS | The signing key is used on the live login path (line 51) and in the authenticateToken middleware (line 105). |
| 4 | Standard Behavior | PASS | The JWT spec does not require an HMAC key stored as a literal in code; this is an implementation choice. |
| 5 | Documented Behavior | PASS | No documentation in the input warns about or accepts this; the literal's name ("should_not_be_here") is only a self-label. |
| 6 | Cure Worse Than Disease | PASS | Moving the key to an env var and rotating it is cheap and has a small blast radius. |
| 7 | Report Sufficiency | PASS | F1's own snippet hides the secret, but the lines it spans (9, 51) appear in F4/F6 and show the issue directly. |

**Overall Verdict:** ACCEPT
**Reasoning:** A real hardcoded JWT signing key enables token forgery and user impersonation. This is the same root cause as F4/F6/F9, and F1's wide 5–66 span is only the nodejsscan report of it.
**Next Step:** Merge into the F4 root-cause issue and escalate to PoC development (forge a token with the known key).

#### F2 (nodejsscan hardcoded_jwt_secret, backend/server.js:5–110)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | With the known literal key, an attacker can forge tokens that authenticateToken accepts at jwt.verify (line 105), which sets req.user (line 107). |
| 2 | Exploit from the Heavens | PASS | Knowing the source does not already grant an authenticated identity in the running app. |
| 3 | Outside of Usage | PASS | authenticateToken (lines 100–110) is the auth middleware, so the path is live. |
| 4 | Standard Behavior | PASS | Hardcoding the key is not behavior required by the JWT spec. |
| 5 | Documented Behavior | PASS | The input contains no documentation that accepts this behavior. |
| 6 | Cure Worse Than Disease | PASS | Externalizing and rotating the key is a low-cost fix. |
| 7 | Report Sufficiency | PASS | The span is coarse, but lines 9 and 105 (F4/F9) are concrete evidence. |

**Overall Verdict:** ACCEPT
**Reasoning:** This is the same hardcoded-key root cause, reported here around the verification middleware.
**Next Step:** Merge into the F4 root-cause issue; one PoC covers it.

#### F3 (express-check-csurf-middleware-usage, backend/server.js:7)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | DISMISS | The only auth shown is a bearer token read from the Authorization header (lines 101–102), which browsers do not attach cross-site, so no CSRF chain from attacker to harm exists. |
| 2–7 | | NOT EVALUATED | Stopped at first DISMISS. |

**Overall Verdict:** DISMISS
**Reasoning:** CSRF requires credentials the browser sends automatically (cookies or a session). The shown code uses header bearer tokens and no cookie or session middleware in lines 3–12.
**Next Step:** Close. Reopen only if any route is found that authenticates through cookies or a session (lines 1–2 and the remaining routes are not in the input).

#### F4 (nodejsscan node_secret, backend/server.js:9)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | An attacker with read access to the repo/source gets SECRET_KEY and can sign arbitrary {id, role} tokens to impersonate any user (test_profile.js lines 4–6 does exactly this for id 2). |
| 2 | Exploit from the Heavens | PASS | Source read access does not already grant authenticated access to other users' accounts. |
| 3 | Outside of Usage | PASS | SECRET_KEY is used by jwt.sign (line 51) and jwt.verify (line 105) on live paths. |
| 4 | Standard Behavior | PASS | The JWT/HMAC standard does not dictate storing the key in source. |
| 5 | Documented Behavior | PASS | EShop is deliberately vulnerable, but no documentation in the input accepts this as safe behavior. |
| 6 | Cure Worse Than Disease | PASS | The env var/vault plus rotation fix is cheap and local. |
| 7 | Report Sufficiency | PASS | The literal key on line 9 is direct evidence regardless of the rule's ERROR severity. |

**Overall Verdict:** ACCEPT
**Reasoning:** This is the root-cause finding: a static, source-visible HMAC key enables forged JWTs and user impersonation.
**Next Step:** Escalate to PoC development (forge a token, call a protected endpoint) and use this as the canonical issue for F1/F2/F6/F9/F11/F12.

#### F5 (node_timing_attack, backend/server.js:46–64)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | DISMISS | The timing gap of a JS `===` string compare is negligible next to network jitter, and the login_attempts/locked_until lockout caps attempts, so no realistic chain to recover the password exists. |
| 2–7 | | NOT EVALUATED | Stopped at first DISMISS. |

**Overall Verdict:** DISMISS
**Reasoning:** The timing-attack claim as reported is not practically exploitable. However, line 46 (`user.password === password`) suggests passwords are stored in plaintext, which is a separate, more serious issue that this rule does not cover.
**Next Step:** Close as reported; file plaintext password storage as a separate finding to verify against the users table schema (not in the input).

#### F6 (jwt-hardcode, backend/server.js:51)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | Tokens signed at line 51 use the literal SECRET_KEY, so anyone holding the source can mint equivalent tokens for any id/role. |
| 2 | Exploit from the Heavens | PASS | Source access does not already confer an authenticated session. |
| 3 | Outside of Usage | PASS | Line 51 runs on every successful login. |
| 4 | Standard Behavior | PASS | The key storage is an implementation choice, not something the spec requires. |
| 5 | Documented Behavior | PASS | The input contains no documentation that accepts this behavior. |
| 6 | Cure Worse Than Disease | PASS | Loading the key from env is a trivial change. |
| 7 | Report Sufficiency | PASS | Lines 9 and 51 together prove the hardcoded key is used for signing. |

**Overall Verdict:** ACCEPT
**Reasoning:** This is a valid instance of the hardcoded JWT key root cause, at its signing site.
**Next Step:** Merge into F4 and cover it with the same PoC.

#### F7 (node_insecure_random_generator, backend/server.js:72)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | An attacker who knows a victim's email can trigger a reset and then predict or brute-force the 4-digit token (1000–9999) generated with Math.random to take over the account. |
| 2 | Exploit from the Heavens | PASS | Only the victim's email is needed, which is far less than account takeover. |
| 3 | Outside of Usage | NEEDS-MORE-INFO | The input omits the route that consumes reset_token (the check, any expiry or rate limit) and how the token is delivered, so the harm path cannot be confirmed. |
| 4 | Standard Behavior | PASS | No standard requires a weak, 4-digit reset token. |
| 5 | Documented Behavior | PASS | The input contains no documentation that accepts this behavior. |
| 6 | Cure Worse Than Disease | PASS | Switching to crypto.randomBytes with a longer token plus expiry and rate limiting is cheap. |
| 7 | Report Sufficiency | PASS | Line 72 shows weak, low-entropy generation on its own merits; the 9000-value keyspace is a bigger problem than the PRNG choice. |

**Overall Verdict:** NEEDS-MORE-INFO
**Reasoning:** Token generation is clearly weak, but exploitability depends on the reset-verification endpoint and its rate limiting, which are not in the input.
**Next Step:** Request the code of the endpoint that reads/compares reset_token, plus the route declaration around lines 67–68 and the response/delivery of the token. Then escalate to a brute-force PoC.

#### F8 (node_timing_attack, backend/server.js:103)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | DISMISS | `token == null` is a presence check against null, not a comparison with a secret, so timing reveals nothing an attacker does not already know. |
| 2–7 | | NOT EVALUATED | Stopped at first DISMISS. |

**Overall Verdict:** DISMISS
**Reasoning:** This is a pattern false positive: no secret value takes part in the comparison.
**Next Step:** Close.

#### F9 (jwt-hardcode, backend/server.js:105)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | jwt.verify at line 105 trusts any token signed with the literal SECRET_KEY, so forged tokens become req.user (line 107). |
| 2 | Exploit from the Heavens | PASS | Source access does not already grant an authenticated identity. |
| 3 | Outside of Usage | PASS | authenticateToken is the auth middleware for protected routes. |
| 4 | Standard Behavior | PASS | The spec does not mandate a hardcoded key. |
| 5 | Documented Behavior | PASS | The input contains no documentation that accepts this behavior. |
| 6 | Cure Worse Than Disease | PASS | The env-based key is a low-cost fix. |
| 7 | Report Sufficiency | PASS | Lines 9 and 105 show it concretely. |

**Overall Verdict:** ACCEPT
**Reasoning:** This is a valid instance of the hardcoded-key root cause, at its verification site.
**Next Step:** Merge into F4 and cover it with the same PoC.

#### F10 (tainted-sql-string, backend/server.js:144)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | A remote user controls req.query.search, which is interpolated unescaped into SQL (line 144) and run by db.all (line 145), allowing UNION-based extraction from other tables such as users. |
| 2 | Exploit from the Heavens | PASS | The route as shown (line 141) has no authenticateToken, so an anonymous request gains database read access. |
| 3 | Outside of Usage | PASS | GET /api/products with a search parameter is a normal shop search path. |
| 4 | Standard Behavior | PASS | SQL injection is an implementation flaw, not spec behavior. |
| 5 | Documented Behavior | PASS | The input contains no documentation that accepts this behavior. |
| 6 | Cure Worse Than Disease | PASS | A parameterized `LIKE ?` with `%${s}%` as the bound value is a one-line fix. |
| 7 | Report Sufficiency | PASS | The source-to-sink flow is fully visible in lines 142–145. |

**Overall Verdict:** ACCEPT
**Reasoning:** An unauthenticated, attacker-controlled query string flows directly into a SQL string, a clear SQL injection.
**Next Step:** Escalate to PoC development (e.g. a UNION SELECT payload in `search`).

#### F11 (nodejsscan hardcoded_jwt_secret, backend/test_profile.js:2–4)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | The script contains the same literal key as server.js line 9, so this file alone leaks the live signing key. It also shows forging a token for id 2 that is accepted by /api/users/me. |
| 2 | Exploit from the Heavens | PASS | Reading this file does not already grant an authenticated session in the app. |
| 3 | Outside of Usage | PASS | The script itself is a developer tool, but the key it exposes is the one actually used in production paths (lines 51/105). |
| 4 | Standard Behavior | PASS | This is not spec-mandated behavior. |
| 5 | Documented Behavior | PASS | The input contains no documentation that accepts this behavior. |
| 6 | Cure Worse Than Disease | PASS | Having the script read the key from env (or deleting it) is trivial. |
| 7 | Report Sufficiency | PASS | Line 4 shows the literal directly. |

**Overall Verdict:** ACCEPT
**Reasoning:** This is a second exposure point of the production JWT key and doubles as a ready-made forgery PoC.
**Next Step:** Merge into F4. The fix must also remove the key from test_profile.js and rotate it.

#### F12 (jwt-hardcode, backend/test_profile.js:4)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | PASS | The hardcoded literal on line 4 equals the server's SECRET_KEY, enabling forged tokens. |
| 2 | Exploit from the Heavens | PASS | Source access does not already confer user sessions. |
| 3 | Outside of Usage | PASS | The leaked value is the live key used at server.js lines 51/105. |
| 4 | Standard Behavior | PASS | This is not spec behavior. |
| 5 | Documented Behavior | PASS | The input contains no documentation that accepts this behavior. |
| 6 | Cure Worse Than Disease | PASS | It is a trivial fix. |
| 7 | Report Sufficiency | PASS | It is directly visible on line 4. |

**Overall Verdict:** ACCEPT
**Reasoning:** This duplicates F11 (same line, different ruleset) and shares the F4 root cause.
**Next Step:** Merge into F4/F11.

#### F13 (rest-http-client-support, backend/test_profile.js:6)

| # | Brocard | Verdict | Rationale |
|---|---------|---------|-----------|
| 1 | Threat Model | DISMISS | The request goes to http://localhost:3000 over loopback, so no network-path attacker can observe or tamper with it. |
| 2–7 | | NOT EVALUATED | Stopped at first DISMISS. |

**Overall Verdict:** DISMISS
**Reasoning:** Plaintext HTTP to loopback in a local developer script has no attacker on the transport path. Sniffing loopback would require local host access, which already gives more than this would.
**Next Step:** Close.

> Ghi chú biên tập: Với các finding dừng ở DISMISS, 6 dòng "NOT EVALUATED / Stopped at first DISMISS" giống hệt nhau được gộp thành một dòng "2–7" cho gọn; nội dung không đổi.
