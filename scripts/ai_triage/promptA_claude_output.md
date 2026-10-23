# AI triage run 1: Prompt A (team template) on 13 Semgrep findings

| Field | Value |
| --- | --- |
| Date | 00:24 23/10/2026 |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), via Claude Code |
| Agent | Claude (Anthropic), model `claude-opus-5-5`, Claude Code subagent |
| Plan | Claude Max (trả phí), effort High |
| Prompt | Prompt A in `scripts/ai_prompt_template.md` §2, verbatim (`{TOOL_NAME}` = Semgrep, `SAST`) |
| Input | `scripts/ai_triage/semgrep_13_findings_input.md` (Semgrep output + code with real line numbers, **no human labels**) |
| Exact text sent | `scripts/ai_triage/promptA_sent_verbatim.txt`: An opening paragraph (no tools, reply with the table only) + Prompt A + the same 13 findings, each with rule, rulesets, severity and location on one line (content unchanged) |
| Isolation | Fresh subagent context, told to use no tools. Checked its transcript afterwards: The only tool call was the hand-back of the answer, no file was read. |
| Time | ~52 s |

## 1. Raw AI answer (verbatim)

| ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check |
|---|---|---|---|---|---|---|
| F1 | REAL (duplicate of F4) | The flagged range covers the login route. Line 9 has `const SECRET_KEY = "super_secret_key_that_should_not_be_here";` and line 51 uses it in `jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);`. Anyone with the source can forge tokens with any `role`. | backend/server.js:5–66 (root cause at :9) | A04:2025 Cryptographic Failures / CWE-321 (also CWE-798) | High | Confirm that the deployed server uses this literal and does not override it with an env var. Then forge a token with `role: "admin"` using this key and check whether a protected or admin endpoint accepts it. Fix together with F4 and count it once in the report. |
| F2 | REAL (duplicate of F4) | Same rule over a wider range that includes `authenticateToken`. Line 105 is `jwt.verify(token, SECRET_KEY, ...)`, which uses the hardcoded key from line 9. | backend/server.js:5–110 (root cause at :9) | A04:2025 / CWE-321 (also CWE-798) | High | Same as F1. Merge F1, F2, F4, F6 and F9 into one finding. |
| F3 | FALSE POSITIVE | The visible auth reads a bearer token from a header: `const token = authHeader && authHeader.split(" ")[1];` (line 102). The browser does not attach this automatically, so classic CSRF does not apply. No cookie or session middleware appears in the code shown. | backend/server.js:7 | N/A (would be CWE-352 if cookie auth exists) | Medium | Check that no route anywhere uses cookies or sessions for auth (`res.cookie`, `express-session`, `cookie-parser`). Also check that the frontend sends the token only in the `Authorization` header and never as a cookie. |
| F4 | REAL | Line 9 hardcodes the JWT signing key: `const SECRET_KEY = "super_secret_key_that_should_not_be_here";`. The same string appears in backend/test_profile.js:4, which shows that tokens can be forged with it. | backend/server.js:9 | A04:2025 Cryptographic Failures / CWE-321 (also CWE-798) | High | Forge a JWT with this key and a chosen `id`/`role`, then call an authenticated endpoint. Check git history for the secret and whether production reads it from env. |
| F5 | REAL (low exploitability; bigger issue implied) | `if (user.password === password)` (line 46) is a non-constant-time comparison of a secret, so the timing finding is technically true. Remote timing exploitation is hard, though. The more serious point is that this line compares the request password directly to the DB value, which suggests passwords are stored in plaintext. | backend/server.js:46 | CWE-208 (category not asserted). If plaintext storage is confirmed: A04:2025 / CWE-256 | Medium | Inspect database.js and the users table to see if `password` is plaintext or a hash. If plaintext, report CWE-256 as the main issue and fix with bcrypt/argon2 compare. Measuring timing over the network is optional. |
| F6 | REAL (duplicate of F4) | `const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` (line 51) signs with the hardcoded key. Also visible: no `expiresIn` option is set, and line 52 returns the whole `user` row (`res.json({ message: "Login successful", token, user })`). | backend/server.js:51 | A04:2025 / CWE-321 (also CWE-798) | High | Same as F4. Separately, check whether the login response includes `password`/`reset_token` fields from `SELECT *`, and whether tokens never expire (CWE-613). |
| F7 | REAL | `const resetToken = Math.floor(1000 + Math.random() * 9000).toString();` (line 72) uses a non-cryptographic PRNG. The bigger problem is that it only allows 9000 values, so the token can be brute-forced even without predicting the PRNG. | backend/server.js:72 | A04:2025 Cryptographic Failures / CWE-338 (also CWE-640 weak password recovery) | High | Find the endpoint that accepts the reset token. Check for rate limiting, attempt limits, expiry and single-use, and whether the token is returned in the HTTP response. Try brute-forcing 1000–9999 against a test account. |
| F8 | FALSE POSITIVE | `if (token == null) return res.status(401)...` (line 103) is a null/undefined check, not a comparison against a secret value, so it leaks nothing through timing. | backend/server.js:103 | N/A | High | Confirm no other comparison against a secret happens in `authenticateToken`. Signature checking is done by `jwt.verify` on line 105. |
| F9 | REAL (duplicate of F4) | `jwt.verify(token, SECRET_KEY, (err, user) => {` (line 105) verifies with the hardcoded key, so forged tokens pass and `req.user` takes attacker-chosen `id`/`role`. | backend/server.js:105 | A04:2025 / CWE-321 (also CWE-798) | High | Same as F4. Also check whether `jwt.verify` should pin `algorithms` (the library version is not shown, so this is not asserted here). |
| F10 | REAL | `req.query.search` is put directly into SQL: `` const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`; `` (line 144). It is then executed with `db.all(query, [], ...)` and no parameter binding. | backend/server.js:144, GET /api/products, param `search` | A05:2025 Injection / CWE-89 | High | Send `GET /api/products?search=' OR '1'='1` and a UNION payload (e.g. `' UNION SELECT ... FROM users--`, with the column count matched). Confirm extra rows or user data come back. Fix with `LIKE ?` and `['%'+searchQuery+'%']`. |
| F11 | REAL (low severity, same root cause as F4) | The test script hardcodes the production signing key: `jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');` (line 4). That is the same string as server.js:9, so the secret is exposed in a second place in the repo and the script shows how to forge a token. | backend/test_profile.js:4 (rule span 2–4) | A04:2025 / CWE-798 | Medium | Confirm the file is committed and reachable, for example in a public repo or a deployed image. Treat it as part of the F4 fix: rotate the key, load it from env, and remove the literal from tests. |
| F12 | REAL (duplicate of F11) | Same line 4 literal secret in `jwt.sign(...)`, reported by a second ruleset. | backend/test_profile.js:4 | A04:2025 / CWE-798 | Medium | Same as F11. Merge with F11 in the report. |
| F13 | FALSE POSITIVE | `axios.get('http://localhost:3000/api/users/me', ...)` (line 6) is a local test script talking to the loopback dev server. Plain HTTP to localhost does not cross a network an attacker can sniff. | backend/test_profile.js:6 | N/A | High | Confirm test_profile.js is a dev-only helper and not used against remote hosts or shipped as runtime code. Check separately that the production deployment serves the API over HTTPS. |

## 2. So sánh với triage tay (`admin/weekly/W05/23120061/semgrep_extended_triage.md`)

> **Đã thay thế (23/10):** Bảng dưới so với bản triage ngày 22/10 do Claude soạn, trước khi có nhãn tham chiếu. Kết quả chấm chính thức theo nhãn tham chiếu Ngọc đã duyệt (NIST SP 500-297): `scripts/ai_triage/comparison_6_runs.md`.

| ID | Nhãn tay | Nhãn AI | Khớp? | Ghi chú kiểm chứng |
| --- | --- | --- | --- | --- |
| F1 | real (vị trí lệch) | REAL (trùng F4) | ✅ | AI tự chỉ ra gốc ở dòng 9 |
| F2 | real (trùng) | REAL (trùng F4) | ✅ | |
| F3 | FP | FP (Medium) | ✅ | Lý do giống tay: Bearer header, không cookie. AI để Medium vì không thấy frontend, đúng mức |
| F4 | real | REAL | ✅ | |
| F5 | **NMI** | **REAL (khai thác khó)** | ❌ | Lệch nhãn. Nhưng AI cũng suy ra mật khẩu lưu rõ, khớp code `server.js:23` |
| F6 | real | REAL (trùng F4) | ✅ | Thêm 2 ý đúng: Không có `expiresIn` (grep: 0 kết quả, = STT 50 bảng gộp) và response trả cả dòng `SELECT * FROM users` (`server.js:35`, = STT 5) |
| F7 | real | REAL | ✅ | AI nghi token bị trả trong response (chỉ ghi ở "Human check"): Đúng, `server.js:78–81` |
| F8 | FP | FP (High) | ✅ | |
| F9 | real | REAL (trùng F4) | ✅ | |
| F10 | real | REAL | ✅ | |
| F11 | real (trùng) | REAL (cùng gốc F4) | ✅ | |
| F12 | real | REAL (trùng F11) | ✅ | |
| F13 | FP | FP (High) | ✅ | |

**Kết quả:** Khớp 12/13. Lệch 1 (F5: NMI vs REAL). Không thấy dữ kiện bịa: CWE-321, 798, 208, 256, 338, 640, 613, 352, 89 đều là CWE có thật và đúng nghĩa; nhãn OWASP 2025 (A04 Cryptographic Failures, A05 Injection) khớp danh sách 2025. Các số dòng AI nêu đều có trong input.

**Nhận xét (nguyên liệu cho User_Guide §4.4 và Failure Modes):**
1. Khi input **có code kèm số dòng thật**, AI phân loại gần như trùng người, kể cả 3 FP cần hiểu ngữ cảnh (CSRF, `== null`, localhost).
2. AI **gộp trùng tốt hơn Semgrep**: Tự nhận 7 finding cùng một gốc khóa JWT.
3. AI **nhìn ra lỗi ngoài rule** (không `expiresIn`, response lộ dòng user), nhưng đó là gợi ý; phải đối chiếu code mới được tính.
4. Chỗ lệch F5 cho thấy ranh giới "real vs need more info" phụ thuộc tiêu chí của người chấm. Đây là thẻ tốt để thảo luận trong Activity.
5. Đây mới là **1 lần chạy**, 1 model, trên 13 finding. Chưa đủ để kết luận về độ ổn định.
