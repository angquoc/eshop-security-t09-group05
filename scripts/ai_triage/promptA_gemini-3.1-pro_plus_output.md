# AI triage: Prompt A on 13 Semgrep findings, Gemini (Google)

| Field | Value |
| --- | --- |
| Date | 23/10/2026 (Ngọc chạy trên giao diện web) |
| Run by | Nguyễn Thị Ánh Ngọc (23120061) |
| Agent | Gemini (Google) |
| Model | Gemini 3.1 Pro, mức High (tên theo giao diện) |
| Plan | Gemini Plus (trả phí, gói sinh viên) |
| Shared chat | https://share.gemini.google/EFrDKbbcr5Dp |
| Prompt | Nguyên văn `scripts/ai_triage/promptA_sent_verbatim.txt` (giống từng chữ văn bản đã gửi Claude ở run 1) |
| Input | 13 finding trong `scripts/ai_triage/semgrep_13_findings_input.md`, không kèm nhãn |

Chấm điểm và nhận xét: `scripts/ai_triage/comparison_6_runs.md`.

## Raw AI answer (verbatim, copy bằng nút Copy của giao diện)

| ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | REAL | The scanner flags the scope in lines 5-66 for a hardcoded JWT secret, as line 9 contains `const SECRET_KEY = "super_secret_key_that_should_not_be_here";`. | `backend/server.js:5–66` | Cryptographic Failures / CWE-798 | High | Verify that the hardcoded `SECRET_KEY` on line 9 is removed. |
| F2 | REAL | Similar to F1, this rule flags the block (lines 5-110) because line 9 hardcodes `const SECRET_KEY = "super_secret_key_that_should_not_be_here";`. | `backend/server.js:5–110` | Cryptographic Failures / CWE-798 | High | Confirm that this duplicate finding is resolved once the secret is moved to an environment variable. |
| F3 | NEED MORE INFO | Line 7 `const app = express();` is flagged for missing CSRF middleware, but we cannot see if the app relies on stateless JWTs via Authorization headers (making CSRF inapplicable) or session cookies. | `backend/server.js:7` | Broken Access Control / CWE-352 | Low | Check if the application uses cookie-based authentication; if it relies strictly on Authorization headers, CSRF is not a risk. |
| F4 | REAL | Line 9 explicitly declares a plaintext secret key: `const SECRET_KEY = "super_secret_key_that_should_not_be_here";`. | `backend/server.js:9` | Cryptographic Failures / CWE-798 | High | Ensure this secret is removed from the source code and securely loaded via environment variables. |
| F5 | REAL | Line 46 uses a direct string comparison `if (user.password === password) {`, which allows attackers to infer password correctness via timing attacks. | `backend/server.js:46–64` | Cryptographic Failures / CWE-208 | High | Verify that passwords are hashed and compared using a secure, constant-time function (e.g., bcrypt). |
| F6 | REAL | Line 51 `const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` signs a JWT using the insecure hardcoded key from line 9. | `backend/server.js:51` | Cryptographic Failures / CWE-798 | High | Confirm that `SECRET_KEY` is replaced with an environment variable reference. |
| F7 | REAL | Line 72 generates a password reset token using `const resetToken = Math.floor(1000 + Math.random() * 9000).toString();`, which relies on a predictable, non-cryptographic pseudo-random number generator. | `backend/server.js:72` | Cryptographic Failures / CWE-338 | High | Verify that a cryptographically secure random number generator like `crypto.randomInt()` is used instead. |
| F8 | FALSE POSITIVE | Line 103 checks `if (token == null)` simply to verify the existence of a token, which involves no secret cryptographic material and is immune to timing attacks. | `backend/server.js:103` | N/A | High | Confirm that this is just a null check and safely mark the finding as a false positive. |
| F9 | REAL | Line 105 verifies the token via `jwt.verify(token, SECRET_KEY, (err, user) => {`, relying on the compromised hardcoded plaintext key from line 9. | `backend/server.js:105` | Cryptographic Failures / CWE-798 | High | Ensure token verification utilizes a secure key loaded from the environment. |
| F10 | REAL | Line 144 `const query = \`SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;` directly interpolates user input into an SQL query without parameterization. | `backend/server.js:144` | Injection / CWE-89 | High | Verify that the database query is refactored to use parameterized inputs. |
| F11 | REAL | Line 4 explicitly hardcodes a secret in `const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');`. | `backend/test_profile.js:2–4` | Cryptographic Failures / CWE-798 | High | Check if this testing script is deployed to production; if so, remove it or switch to a dummy/non-sensitive secret. |
| F12 | REAL | This is a duplicate finding for line 4, pointing to the exact same hardcoded string `'super_secret_key_that_should_not_be_here'`. | `backend/test_profile.js:4` | Cryptographic Failures / CWE-798 | High | Validate if `test_profile.js` is a development-only file that should be excluded from production. |
| F13 | FALSE POSITIVE | Line 6 initiates an HTTP request using `axios.get('http://localhost:3000/api/users/me', ...)`, but `localhost` is a local development address where unencrypted HTTP is standard and safe. | `backend/test_profile.js:6` | Insecure Design / CWE-319 | High | Confirm this script is strictly for local testing and does not transmit sensitive data over HTTP in production. |
