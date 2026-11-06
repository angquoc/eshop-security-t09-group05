# AI business-logic review: Prompt D on FR-19 (admin deletes a user), Claude

| Field | Value |
| --- | --- |
| Date | 06/11/2026, 10:42:38 → about 10:43:00 (subagent duration ~21 s) |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), via Claude Code |
| Agent | Claude (Anthropic), model `claude-opus-5-5`, Claude Code subagent (fresh context, told to use no tools and read no files) |
| Plan | Claude Max (trả phí) |
| Prompt | Prompt D in `scripts/ai_prompt_template.md` §5, verbatim; one opening line asking for no tools |
| Exact text sent | `scripts/ai_triage/promptD_fr19_admin_delete_filled.txt` |
| Input | FR-19 copied from `eshop-sut/README.md` (lines 224–227) + `eshop-sut/backend/server.js` lines 504–507 with real line numbers (the user-list route was not included) |
| Isolation | The subagent made 1 tool call, the hand-back of its answer; the answer contains nothing outside the prompt |

## 1. So sánh với bảng lỗ hổng nhóm (`docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`)

| Lỗi | AI có nêu? | Ghi chú kiểm chứng |
| --- | --- | --- |
| #43 Admin tự xóa được tài khoản mình (`server.js:504–507`, FR-19) | ✅ | Đúng (R2). AI đưa request `DELETE /api/admin/users/1` với token của chính admin đó; chưa chạy thử (bảng nhóm ghi cần tài khoản demo riêng) |
| #1 (A01, Hương) BFLA: Route admin chỉ kiểm token, không kiểm role | ✅ (có rào đón) | Đúng. AI nói "phụ thuộc `authenticateToken` không được đưa"; đã kiểm `server.js:100–110`: Middleware chỉ `jwt.verify`, không đọc `role`, nên user thường gọi được route này |
| #61 (A10, An) Bỏ qua `err` (`server.js:505–506`) | ✅ (nêu thêm) | Đúng: Callback nhận `err` nhưng luôn trả "User deleted" |

**Không tính:** R3 "xem danh sách không lộ mật khẩu": AI ghi đúng là không đánh giá được vì input không có route danh sách người dùng.

**Không thấy nhận định sai.** AI nói đúng là id bind tham số (`?`), nên không có SQL injection ở đây.

## 2. Raw AI answer (verbatim)

**FR-19 vs backend/server.js lines 504–507 (based only on the snippet given)**

**1. Rule-by-rule verdict**

| # | Rule (from FR-19) | Verdict |
|---|---|---|
| R1 | Only an **Admin** may delete users ("Admin có thể xóa người dùng") | **Not enforced** in the code shown. Whether it is enforced elsewhere depends on `authenticateToken`, which is not shown. |
| R2 | Admin must **not delete the account currently logged in** | **Not enforced** |
| R3 | Admin views the user list **without exposing passwords** | **Can't judge.** The list endpoint is not in the snippet. |

Not a rule, but worth noting: the delete result is never checked. The server replies "User deleted" even when the query errors or no row matches.

**2. How each unenforced rule can be abused**

- **R2 (self-delete):** A logged-in admin whose own id is 1 sends:
  `DELETE /api/admin/users/1` with `Authorization: Bearer <admin_token>`
  → The account deletes itself. If it is the only admin, nobody can manage the system any more.
- **R1 (missing role check):** A normal customer logs in and sends:
  `DELETE /api/admin/users/1` with `Authorization: Bearer <customer_token>`
  → This deletes the admin, as long as `authenticateToken` only checks that the JWT is valid and does not check role = admin. That is a broken access control / privilege escalation (OWASP A01). It must be confirmed by reading `authenticateToken`, which is not shown.

**3. Values trusted from the client**

- **`req.params.id`** is the target id and comes straight from the URL (line 505). The server never compares it with the identity in the verified token (e.g. `req.user.id`). It should reject the request with 400/403 when `req.params.id == req.user.id`.
- **Role/authorization:** the handler never reads `req.user` at all. The server should check the role itself, from the verified token or a database lookup, before deleting anything.
- SQL injection is **not** a problem here: the id is passed as a bound parameter (`?`).

**4. Lines that support each answer**

- R1, only authentication and no role check:
  `504: app.delete("/api/admin/users/:id", authenticateToken, (req, res) => {`
  The only middleware is `authenticateToken`. No `isAdmin` or role check appears, and its body is not shown.
- R2 and Q3, no self-check, the client id goes straight into the query:
  `505:   db.run("DELETE FROM users WHERE id = ?", [req.params.id], function (err) {`
- Unconditional success reply (`err` and `this.changes` are never checked):
  `506:     res.json({ message: "User deleted" });`
- R3: the list endpoint and its SELECT are not in the shown code, so I can't say whether passwords are exposed.

**Depends on code not shown:** what `authenticateToken` does (signature check only, or also role), and how the user-list endpoint works.
