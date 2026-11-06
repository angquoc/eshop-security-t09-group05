# AI logging review (A09): Claude

| Field | Value |
| --- | --- |
| Date | 06/11/2026, 10:42:38 → about 10:43:56 (subagent duration ~78 s) |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), via Claude Code |
| Agent | Claude (Anthropic), model `claude-opus-5-5`, Claude Code subagent (fresh context, told to use no tools and read no files) |
| Plan | Claude Max (trả phí) |
| Prompt | New prompt in the style of Prompt D, planned in `docs/audit/A06_A09_SSRF.md` §2.4. EShop has no requirement about logging, so the prompt does **not** list which events must be logged: It asks the AI to list the security-relevant events itself, say whether each is logged or alerted, and say when logging may exist outside the code shown |
| Exact text sent | `scripts/ai_triage/promptE_a09_logging_filled.txt` |
| Input | `eshop-sut/backend/server.js` lines 32–66 (login), 100–110 (`authenticateToken`), 504–507 (admin deletes a user), real line numbers |
| Isolation | The subagent made 1 tool call, the hand-back of its answer; the answer contains nothing outside the prompt |

## 1. So sánh với bảng lỗ hổng nhóm và bài audit

| Lỗi | AI có nêu? | Ghi chú kiểm chứng |
| --- | --- | --- |
| #58 (A09) Không log sự kiện bảo mật | ✅ | Đúng. AI tự liệt kê 10 sự kiện (đăng nhập sai, khóa tài khoản, token sai, admin xóa user...) và ghi "Not logged" theo code; phần "Overall" ghi "Cannot tell" vì log ngoài app không loại trừ được. Khớp đúng giới hạn bài audit tự ghi (§2.1: Chỉ kết luận về code của EShop) |
| #48 Bộ đếm tăng +2, khóa sai số lần | ✅ (nêu thêm) | Đúng: Lần sai đầu ra 2 (< 3), lần thứ hai ra 4 (≥ 3) nên khóa sau 2 lần sai. AI cũng tính `locked_until` − 3 phút, đúng với `180000` ms (bảng nhóm #48 ghi 180 s so với 30 s của FR-02) |
| #5 (A01) Response đăng nhập trả cả dòng user | ✅ (nêu thêm) | Đúng (`server.js:52`); kèm #21 mật khẩu lưu dạng rõ, suy từ dòng 46 |
| #1 (A01) Route admin không kiểm role | ✅ (nêu thêm) | Đúng (`server.js:504`, middleware chỉ `jwt.verify`) |
| F6 (Prompt A) Token không có hạn | ✅ (nêu thêm) | Đúng (`jwt.sign` ở dòng 51 không có `expiresIn`) |
| #61 (A10) Bỏ qua `err` | ✅ (nêu thêm) | Đúng (dòng 505–506; `db.run` ở dòng 47, 59 không có callback) |

**Nhận định mới, đúng theo code (chưa có trong bảng nhóm):**
- Đăng nhập thành công đặt lại bộ đếm về 0 (dòng 48), nên chuỗi "sai nhiều lần rồi đúng" (dấu hiệu tài khoản bị chiếm) bị xóa dấu vết ngay khi nó xảy ra.
- `err.message` ở dòng 36 trả thẳng cho client: Cùng mẫu CWE-209 với #59 (bảng nhóm chỉ ghi dòng 149).

**AI không nêu (vì prompt không hỏi):** Race condition trên bộ đếm `login_attempts` (dòng 35, 54, 60; CWE-362, `reference_labels.md` §2.1), dù lần này input có đủ cả hàm.

**Không thấy nhận định sai.** AI ghi đúng là đoạn code dừng ở dòng 507, thiếu `});`, nên có thể còn code phía sau.

## 2. Raw AI answer (verbatim)

**Scope.** I only had lines 32–66, 100–110 and 504–507. The rest of `server.js` (lines 1–31, 67–99, 111–503) isn't shown. Request-logging middleware (e.g. `morgan` or a custom `app.use`), a reverse proxy, a process manager capturing stdout, or SQLite triggers could exist there or outside the app. So each answer has two parts: what the shown code does, and what can't be known without the missing code.

In the shown code there is no `console.*`, logger, audit-table insert, email, webhook or alert call anywhere. The only database writes are state updates on the `users` row (lines 47–50 and 59–62) and the delete (line 505). Those change state; they are not logs.

## 1–3. Events, logging, alerting, evidence

| # | Event | Logged (shown code) | Alerted (shown code) | Overall |
|---|---|---|---|---|
| 1 | Login with an email that doesn't exist | Not logged | No | Cannot tell |
| 2 | Database error during login lookup | Not logged | No | Cannot tell |
| 3 | Login attempt on a locked account | Not logged | No | Cannot tell |
| 4 | Failed login, wrong password | Not logged (counter only) | No | Cannot tell |
| 5 | Account lockout triggered | Not logged (state only) | No | Cannot tell |
| 6 | Successful login / token issued | Not logged (counter reset) | No | Cannot tell |
| 7 | Request with no token | Not logged | No | Cannot tell |
| 8 | Invalid, forged or tampered token | Not logged | No | Cannot tell |
| 9 | Request with a valid token | Not logged | No | Cannot tell |
| 10 | Admin deletes a user | Not logged | No | Cannot tell |
| 11 | Non-admin calls the admin endpoint | No such event exists | No | n/a |

"Cannot tell" means only that outside logging can't be ruled out.

**1. Login with an email that doesn't exist**
```js
37:     if (!user)
38:       return res.status(401).json({ error: "Invalid email or password" });
```
The handler returns straight away with no write of any kind. Account-enumeration and credential-stuffing attempts against non-existent emails leave no trace in the app.

**2. Database error during login lookup**
```js
36:     if (err) return res.status(500).json({ error: err.message });
```
The error message goes to the client and is not recorded on the server. (Sending `err.message` to the client is also an information leak.)

**3. Login attempt on a locked account**
```js
40:     if (user.locked_until && new Date() < new Date(user.locked_until)) {
41:       return res
42:         .status(403)
```
The handler returns before any update. An attacker who keeps hitting a locked account is invisible, and even the counter stays the same.

**4. Failed login, wrong password**
```js
54:       const newAttempts = user.login_attempts + 2;
59:       db.run(
60:         "UPDATE users SET login_attempts = ?, locked_until = ? WHERE id = ?",
61:         [newAttempts, lockedUntil, user.id],
```
This overwrites one counter. It stores no timestamp per attempt, no IP and no user-agent. `db.run` has no callback, so a failed write is silent. The `+ 2` is a bug: the counter goes up by 2 per failure, so the account locks after the 2nd failure, not the 3rd, and the value is not an attempt count.

**5. Account lockout triggered**
```js
56:       if (newAttempts >= 3) {
57:         lockedUntil = new Date(Date.now() + 180000).toISOString();
```
Only a `locked_until` value is written. Nobody is notified that an account was locked.

**6. Successful login / token issued**
```js
47:       db.run(
48:         "UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?",
51:       const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);
52:       res.json({ message: "Login successful", token, user });
```
- No last-login time is stored.
- Line 48 erases the failure counter and the lock state.
- The token has no expiry (`exp`) and no ID (`jti`).
- Line 52 returns the whole user row. Line 46 compares `user.password === password`, so that row includes the plaintext password, and nothing records who received it.

**7. Request with no token**
```js
103:   if (token == null) return res.status(401).json({ error: "Unauthorized" });
```
Not recorded.

**8. Invalid, forged or tampered token**
```js
105:   jwt.verify(token, SECRET_KEY, (err, user) => {
106:     if (err) return res.status(403).json({ error: "Forbidden" });
```
`err` (bad signature, malformed token and so on) is thrown away. Token-forgery attempts leave no trace.

**9. Request with a valid token**
```js
107:     req.user = user;
108:     next();
```
Nothing ties a user ID or token to the action it performs.

**10. Admin deletes a user**
```js
504: app.delete("/api/admin/users/:id", authenticateToken, (req, res) => {
505:   db.run("DELETE FROM users WHERE id = ?", [req.params.id], function (err) {
506:     res.json({ message: "User deleted" });
```
- Nothing records who deleted whom, or when.
- `err` is ignored, and `this.changes` is never checked. The response always says "User deleted", even if the delete failed or no row matched.
- It is a hard delete, so the deleted user's `login_attempts` and `locked_until` are destroyed too.
- The snippet stops at line 507 without the closing `});`, so something may follow that I can't see.

**11. Non-admin calls the admin endpoint (authorization failure)**
Line 504 applies only `authenticateToken`, and nothing checks `req.user.role`. Any authenticated user can delete any user, admins included. Because there is no check, there is no "access denied" event to log at all. That role check might exist in middleware I can't see, but nothing in line 504 refers to it.

**What outside logging could and could not add.** If a proxy or `morgan`-style access log exists, it would typically capture method, path, status, IP and time. For example: `POST /api/login 401` or `DELETE /api/admin/users/42 200`. It would not capture:
- The email in the request body.
- The user ID inside the JWT, so not who did the delete.
- The difference between "unknown user" and "wrong password", since both return 401 with the same message.
- The reason for a 403.

## 4. What an investigator could not reconstruct

1. **A timeline of login attempts.** There is no per-attempt record, only a counter that gets overwritten. They couldn't tell which accounts were targeted, when, how often, or from which IP or client.
2. **Brute force followed by success.** Line 48 sets the counter to 0 on the successful login. A run of failures followed by a success, the typical sign of a compromised account, is erased by the very event that matters most.
3. **Enumeration and stuffing against non-existent emails** (lines 37–38). Nothing is written.
4. **Activity while an account was locked** (lines 40–44). Nothing is written.
5. **Whether lockouts happened, how many, and whether anyone reacted.** There are no lockout events and no alerts. Only the latest `locked_until` survives. The most an investigator could infer is the time of the last processed failure (`locked_until` − 3 minutes) and roughly how many failures happened since the last success (`login_attempts / 2`). Both are gone after a successful login or a delete.
6. **Which session or token did what.** Tokens have no `jti` and no `exp`, and use is never recorded. A stolen token works forever, and its use can't be told apart from the real user's. Forged-token attempts (line 106) are never recorded either.
7. **Who deleted which user, when, and what the record held.** Line 505 hard-deletes the row and nothing is recorded. Since there is no role check, the attacker could be any authenticated user. Line 506 ignores the result, so it isn't even certain the delete happened. Rebuilding the user list would depend on backups not shown here.
8. **Who received plaintext credentials** in the line 52 response.
9. **Failures in the security mechanisms themselves.** The lookup error at line 36 goes only to the client; the writes at lines 47–50 and 59–62 have no callback; the delete error at line 505 is ignored. A failed counter or lockout write would never be noticed.

Whether a proxy log, process-manager stdout capture, middleware in the missing lines, or SQLite triggers fill any of these gaps can't be judged from this excerpt. The handlers shown produce no audit trail or alert of their own.
