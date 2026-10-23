# AI business-logic review: Prompt D on FR-09 (coupon), Claude

| Field | Value |
| --- | --- |
| Date | 23/10/2026, 13:00:55 → 13:01:36 (~40 s) |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), via Claude Code |
| Agent | Claude (Anthropic), model `claude-opus-5-5`, Claude Code subagent (fresh context, told to use no tools) |
| Plan | Claude Max (trả phí), effort High |
| Prompt | Prompt D in `scripts/ai_prompt_template.md` §5, verbatim; one opening line asking for no tools |
| Input | FR-09 copied from `eshop-sut/README.md` (lines 110–138) + `eshop-sut/backend/server.js` lines 362–454 with real line numbers |
| Isolation | Checked the transcript afterwards: The only tool call was the hand-back of the answer; no file was read |

## 1. So sánh với bảng lỗ hổng nhóm (`docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`)

| Lỗi trong bảng | AI có nêu? | Ghi chú kiểm chứng |
| --- | --- | --- |
| #39 Ngưỡng coupon dùng `>` thay vì `>=` (`server.js:379`, FR-09 C3) | ✅ | Đúng |
| #40 Công thức giảm giá % sai (`server.js:399–401, 419–421`) | ✅ | AI tự suy ra giá trị lưu là `10` từ dòng 412; đúng với `database.js:107` (`SAVE10` lưu `10`). Ví dụ 400.000 → giảm −3.600.000, trả 4.000.000: Tính đúng |
| #41 `/api/apply-coupon` không cần đăng nhập; kiểm lượt theo `user_id` client gửi (`server.js:363, 386`, FR-09 C4, C5) | ✅ | Đúng |
| #42 Ghi lượt dùng bằng request riêng của client (`server.js:444`) | ✅ | Đúng; AI không thấy frontend nhưng nêu rõ phụ thuộc vào client gọi `/api/coupon-usage` (khớp `frontend-web/src/pages/Checkout.jsx:54–58`) |
| #38 Checkout tin `total_amount` từ client | ⚠️ Không tìm ra, chỉ cảnh báo | Input không có handler checkout (`server.js:297–309`), nên AI chỉ nói tổng tiền ở `apply-coupon` đến từ client và checkout "needs checking". Lỗi #38 là có thật (`server.js:299, 303`, PoC 23/10), nhưng không tính là AI phát hiện |
| #61 (A10, An) Bỏ qua `err`, dòng 391 có thể crash | ✅ (nêu thêm) | Đúng với bảng nhóm |

**Gợi ý mới, chưa kiểm chứng (không tính là phát hiện):** (1) Biên hết hạn: Code chấp nhận khi `expiry` bằng đúng thời điểm hiện tại, `new Date("2099-12-31")` hiểu là nửa đêm UTC. (2) Race: Nhiều lần áp mã đồng thời đều qua C5 trước khi lượt dùng được ghi.

**Không thấy nhận định sai** trong các phần AI khẳng định. Các chỗ AI không chắc đều được ghi là "depends on code not shown".

## 2. Raw AI answer (verbatim)

I used no tools. This analysis is based only on the FR-09 text and lines 362-454 you provided.

### 1. Is each rule enforced?

| Rule | Verdict | Why |
|---|---|---|
| C1 Code exists and is active | **Enforced** | The query filters on `is_active = 1` and returns 404 when nothing matches. |
| C2 Not expired | **Enforced** (small boundary differences) | The expiry date is compared with the current time. When the two are exactly equal the code is still accepted, but the spec says "now must be before `expired_at`". `new Date("2099-12-31")` is read as UTC midnight, so the cutoff may not match local time. How `expired_at` is stored is not shown. |
| C3 Order total >= minimum | **Partly** | (a) The code uses `>` where the spec says `>=`, so a total exactly equal to the minimum is wrongly rejected. (b) The total comes from the client and is never checked against the real cart, so the threshold can be bypassed. |
| C4 Logged in with a valid JWT | **Not enforced** | `/api/apply-coupon` has no `authenticateToken` middleware. When no `user_id` is sent, a separate branch applies the discount without any identity. |
| C5 Usage under the per-user limit | **Partly / bypassable** | The check runs only when the client sends a `user_id`, and the client chooses that value. Usage is recorded only when the client calls `/api/coupon-usage` separately afterwards. |
| Discount formula (percent) | **Not enforced (wrong)** | The code computes `total * (1 - discount_value)`; the spec says `total * discount_value / 100`. |
| Discount formula (fixed) and `final_amount` | **Enforced** | The fixed amount matches the spec. `Math.floor` is not in the spec but makes little difference. |

**The percent formula in practice:** the success message appends `"%"` to `discount_value`, which suggests it is stored as `10` for SAVE10, but the storage is not shown. If it is `10`, a 400,000 order gives `discount_amount = floor(400000 * (1 - 10)) = -3,600,000` and `final_amount = 4,000,000`. That is a negative discount, and the customer is quoted 10 times the price. If it is stored as `0.1`, the discount is 90% instead of 10%, which is abusable. It is wrong either way.

### 2. How each gap can be abused (one request each)

- **C4, no login:**
  `POST /api/apply-coupon` with no `Authorization` header and body `{"code":"BIGBUY","total_amount":600000}` returns `success: true` with a 50,000 discount.
- **C5, unlimited reuse:**
  - Send `{"code":"SAVE10","total_amount":400000}` with no `user_id`, as many times as wanted. The usage check is skipped every time.
  - Or send `"user_id": 99999`, an ID with no usage rows. The count is 0, so the check passes.
  - Or, after checkout, simply never call `/api/coupon-usage`. Then no usage is ever recorded, even for a real user.
- **C3, threshold bypass:**
  Send `{"code":"BIGBUY","total_amount":100000000,"user_id":5}` while the real cart is 100,000. The server approves the coupon. Whether the actual order then gets the 50,000 off depends on the checkout or order endpoint, which is not shown. If that endpoint accepts `discount_amount` or `coupon_id` from the client, the attacker gets 50,000 off a 100,000 cart.
- **C3, legitimate user rejected (not abuse):**
  `{"code":"SAVE10","total_amount":300000}` returns 400, although the spec allows it.
- **Percent formula:**
  If `discount_value` is stored as a fraction, any `SAVE10` request gives about 90% off. Otherwise every percent coupon produces a negative discount.

### 3. Values trusted from the client that the server should compute or check

- **`total_amount`:** used for the threshold check and the discount calculation. It should be computed from the server-side cart or order. Its type and sign are never checked either.
- **`user_id`:** used to decide whether usage is checked at all, and whose usage is counted. It should be `req.user.id` from a verified JWT.
- **Whether usage gets recorded:** this depends on the client calling `/api/coupon-usage`. The server should record usage in the same transaction that creates the order. The endpoint also takes `coupon_id` from the client without checking that the coupon was actually used in an order, though it does use the authenticated user.
- **`discount_amount` and `final_amount`:** these are sent back to the client. Whether checkout trusts client-sent copies of them is not shown, and needs checking.

Robustness issues I noticed in passing:
- `err` is ignored at line 372 and again at line 390.
- If the second query fails, `result` is undefined, so `result.usage_count` at line 391 throws inside the callback. That could crash the process.
- There is a time-of-check/time-of-use race: concurrent applies all pass C5 before any usage is recorded.

### 4. Exact lines supporting each answer

- **C1:**
  - `370: "SELECT * FROM coupons WHERE code = ? AND is_active = 1",`
  - `373: if (!coupon) {` … `376: .json({ error: "Mã giảm giá không tồn tại hoặc đã bị vô hiệu hóa" });`
- **C2:**
  - `380: const now = new Date();`
  - `381: const expiry = new Date(coupon.expired_at);`
  - `382: if (expiry < now) {`
  - `383: return res.status(400).json({ error: "Mã giảm giá đã hết hạn" });`
- **C3:**
  - `364: const { code, total_amount, user_id } = req.body;`
  - `379: if (total_amount > coupon.min_order_amount) {`
  - `434: } else {` … `436: error: \`Đơn hàng chưa đủ giá trị tối thiểu ...`
- **C4:**
  - `363: app.post("/api/apply-coupon", (req, res) => {` (no `authenticateToken`; compare `444: app.post("/api/coupon-usage", authenticateToken, (req, res) => {`)
  - `386: if (user_id) {` … `416: } else {` … `426: return res.json({ success: true, ...`
- **C5:**
  - `386: if (user_id) {`
  - `388: "SELECT COUNT(*) as usage_count FROM coupon_usage WHERE coupon_id = ? AND user_id = ?",`
  - `389: [coupon.id, user_id],`
  - `391: if (result.usage_count >= coupon.max_uses_per_user) {`
  - `443: // POST save coupon usage (called after successful checkout)`
  - `445: const { coupon_id } = req.body;`
  - `447: "INSERT INTO coupon_usage (coupon_id, user_id) VALUES (?, ?)",`
- **Percent formula:**
  - `399: discount_amount = Math.floor(`
  - `400: total_amount * (1 - coupon.discount_value),`
  - `419: discount_amount = Math.floor(`
  - `420: total_amount * (1 - coupon.discount_value),`
  - `412: ... coupon.type === "percent" ? coupon.discount_value + "%" ...` (suggests the value is stored as 10, not 0.1)
- **Fixed formula and final amount:**
  - `403: discount_amount = coupon.discount_value;`
  - `406: const final_amount = total_amount - discount_amount;`
- **Ignored errors / crash risk:**
  - `372: (err, coupon) => {`
  - `390: (err, result) => {`
  - `391: if (result.usage_count >= ...`

### Depends on code not shown

- **Coupon data:** how `coupons.discount_value` and `expired_at` are stored.
- **Checkout/order endpoint:** whether it recomputes the cart total and discount on the server or trusts client values, and whether it is what calls `/api/coupon-usage`.
- **Frontend:** whether it sends `user_id` or a token to `/api/apply-coupon`.
- **`authenticateToken`:** its implementation.
- **Database:** whether `coupon_usage` has any unique constraint.
