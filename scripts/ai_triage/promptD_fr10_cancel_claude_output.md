# AI business-logic review: Prompt D on FR-10 (order cancel), Claude

| Field | Value |
| --- | --- |
| Date | 06/11/2026, 10:42:38 → about 10:43:12 (subagent duration ~33 s) |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), via Claude Code |
| Agent | Claude (Anthropic), model `claude-opus-5-5`, Claude Code subagent (fresh context, told to use no tools and read no files) |
| Plan | Claude Max (trả phí) |
| Prompt | Prompt D in `scripts/ai_prompt_template.md` §5, verbatim; one opening line asking for no tools |
| Exact text sent | `scripts/ai_triage/promptD_fr10_cancel_filled.txt` |
| Input | FR-10 copied from `eshop-sut/README.md` (lines 141–162) + `eshop-sut/backend/server.js` lines 321–342 with real line numbers |
| Isolation | The subagent made 1 tool call, the hand-back of its answer; it says it read no files, and the answer contains nothing outside the prompt |
| **Hint in the input** | Line 328 of the real code is a comment that states the correct rule (`// Lẽ ra phải là: if (order.status !== 'pending' && order.status !== 'confirmed')`). It was kept because it is the real code, but it gives the answer away; the AI quoted it. So this run does **not** show that the AI can find #44 on its own |

## 1. So sánh với bảng lỗ hổng nhóm (`docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`)

| Lỗi | AI có nêu? | Ghi chú kiểm chứng |
| --- | --- | --- |
| #44 User hủy được đơn đang `shipping` (`server.js:329`, FR-10) | ✅ (có gợi ý) | Đúng. Nhưng comment dòng 328 nói sẵn quy tắc đúng, nên không tính là AI tự phát hiện |
| #61 (A10, An) Bỏ qua `err` trong callback (`server.js:325`, `:336`) | ✅ (nêu thêm) | Đúng với bảng nhóm (#61 ghi "nhiều handler không xử lý err") |

**Gợi ý mới của AI, chưa kiểm chứng (không tính là phát hiện):**
- **Race (TOCTOU):** `UPDATE orders SET status = ? WHERE id = ?` (dòng 334) không kiểm lại trạng thái lúc ghi. Nếu admin chuyển đơn sang `shipping` hoặc `delivered` đúng lúc user gửi lệnh hủy, lệnh hủy có thể ghi đè trạng thái kết thúc. Suy luận hợp lý từ code, chưa chạy thử; chưa có trong bảng nhóm.
- **Admin chỉ hủy được đơn của chính mình qua route này** (dòng 323 lọc `user_id`): Đúng với đoạn code; có route admin khác hay không thì AI ghi rõ là không thấy. Chưa kiểm.
- **Spec mơ hồ:** FR-10 ghi "chỉ Admin mới có thể thao tác" khi `shipping` nhưng sơ đồ không có mũi tên `shipping` → `canceled`. Nhận xét đúng về câu chữ của spec.

**Không thấy nhận định sai.** Các chỗ AI không chắc đều ghi là phụ thuộc code không được đưa.

## 2. Raw AI answer (verbatim)

FR-10 vs `PUT /api/orders/:id/cancel` (backend/server.js 321–342). I used only the text provided. No files were read.

## 1. Rule-by-rule verdict

| # | Rule (FR-10) | Verdict |
|---|---|---|
| R1 | Cancel is allowed only from `pending` or `confirmed` (diagram) | **Partly.** The code blocks a list of bad states instead of allowing only the good ones. |
| R2 | `delivered` and `canceled` are final; no transition out of them | **Enforced** in this endpoint. Other endpoints are not shown. |
| R3 | When the order is `shipping`, the User cannot cancel it | **Not enforced** |
| R4 | Every invalid transition returns an error with a suitable message | **Partly** |
| R5 | Both User and Admin can cancel (`pending`/`confirmed`) | **Partly / depends on code not shown.** This route only reaches the caller's own orders. |
| R6 | Forward transitions pending→confirmed→shipping→delivered are Admin only | **Not shown.** No code for them is included, so I can't judge. |

## 2. Abuse for each rule that is not fully enforced

- **R3 (main bug):** the order's owner sends this while order 42 is in `shipping`:
  ```
  PUT /api/orders/42/cancel
  Authorization: Bearer <owner's token>
  ```
  `"shipping"` is not in the deny-list on line 329, so the request reaches the UPDATE. The server replies 200 `{"message":"Order canceled successfully"}` and the status becomes `canceled`. The user can keep goods that are already shipped and have the order marked canceled. Any refund or stock-restore logic would make this worse, but that code is not shown.
- **R1 (deny-list):** any status other than `delivered`/`canceled` can be canceled. That includes `shipping` and any unexpected value in the DB, such as a typo, a new status, or NULL. The request is the same as above.
- **R4:** the same `shipping` request gets a success response where FR-10 requires an error. Separately:
  - The DB error is ignored. If `err` is set and `order` is undefined, the client gets a 404 that hides the real failure.
  - The UPDATE's `err` is ignored, so the server reports success even when the update failed.
- **Race (TOCTOU, related to R2/R3):** the UPDATE does not re-check the status (`WHERE id = ?` only). Suppose the user sends the cancel just as the Admin moves the order to `shipping` or `delivered`. The SELECT can read `confirmed`, the Admin's change commits, and then the UPDATE overwrites it with `canceled`. A final state gets overwritten.
- **R5:** the SELECT filters on `user_id = req.user.id`. Through this route an Admin can only cancel orders the Admin placed. Whether a separate Admin cancel route exists is not shown.

## 3. Values trusted from the client

- **New status:** not taken from the client. The server hard-codes `"canceled"` (line 335). This is correct.
- **`req.params.id`:** comes from the client, but the SELECT checks it against the caller's `user_id`, so there is no IDOR here.
- **`req.user.id`:** set by `authenticateToken`, which is not shown. It is safe only if that middleware verifies the JWT signature and takes the id from the verified token.
- **Gap:** this is not a client-trust problem. The server never re-checks the current status at write time, so it relies on a status it read earlier, which can be stale.

Short answer: no client value is trusted that the server should compute. The bug is that the server's own status check is wrong (a deny-list) and not atomic.

## 4. Supporting lines

- **R1/R3/R4 (deny-list, `shipping` passes):**
  ```js
  328:       // Lẽ ra phải là: if (order.status !== 'pending' && order.status !== 'confirmed')
  329:       if (order.status === "delivered" || order.status === "canceled") {
  330:         return res.status(400).json({ error: "Cannot cancel this order." });
  ```
  The comment on line 328 already states the intended fix: allow only `pending` and `confirmed`.
- **R2 enforced:** lines 329–330 above.
- **Status set by the server; UPDATE with no status guard (race):**
  ```js
  334:         "UPDATE orders SET status = ? WHERE id = ?",
  335:         ["canceled", req.params.id],
  ```
- **Errors ignored:**
  ```js
  326:       if (!order) return res.status(404).json({ error: "Order not found" });
  336:         function (err) {
  337:           res.json({ message: "Order canceled successfully" });
  ```
- **Ownership check / Admin limited to own orders:**
  ```js
  323:     "SELECT * FROM orders WHERE id = ? AND user_id = ?",
  324:     [req.params.id, req.user.id],
  ```
- **Auth:** `321: app.put("/api/orders/:id/cancel", authenticateToken, ...`. The middleware is not shown.

**Suggested fix:**
```js
if (order.status !== 'pending' && order.status !== 'confirmed') return 400
```
Make the write atomic:
```sql
UPDATE orders SET status='canceled' WHERE id=? AND user_id=? AND status IN ('pending','confirmed')
```
Then check `this.changes === 1`, and handle `err` in both callbacks.

**Depends on code not shown:** the `authenticateToken` logic, the Admin status-update and Admin cancel routes (R5/R6, and whether they respect the final states), and any refund or stock-restore side effects.

**Ambiguity in the spec:** "chỉ Admin mới có thể thao tác" does not say whether the Admin may *cancel* a `shipping` order. The diagram has no shipping→canceled arrow.
