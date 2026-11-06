# AI business-logic review: Prompt D on FR-08 (checkout), Claude

| Field | Value |
| --- | --- |
| Date | 06/11/2026, 10:42:38 → about 10:43:05 (subagent duration ~27 s) |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), via Claude Code |
| Agent | Claude (Anthropic), model `claude-opus-5-5`, Claude Code subagent (fresh context, told to use no tools and read no files) |
| Plan | Claude Max (trả phí) |
| Prompt | Prompt D in `scripts/ai_prompt_template.md` §5, verbatim; one opening line asking for no tools |
| Exact text sent | `scripts/ai_triage/promptD_fr08_checkout_filled.txt` |
| Input | FR-08 copied from `eshop-sut/README.md` (lines 102–108) + `eshop-sut/backend/server.js` lines 297–309 with real line numbers |
| Isolation | The subagent made 1 tool call, the hand-back of its answer; it says it read no files, and the answer contains nothing outside the prompt |

## 1. So sánh với bảng lỗ hổng nhóm (`docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`)

| Lỗi | AI có nêu? | Ghi chú kiểm chứng |
| --- | --- | --- |
| #38 Checkout tin `total_amount` client gửi (`server.js:299, 303`) | ✅ | Đúng (R2, R4). Request khai thác AI đưa ra (`{"total_amount": 1, ...}`) trùng PoC nhóm chạy ngày 23/10 (`docs/audit/A06_A09_SSRF.md` §1.6, ảnh 03, 04). Lần chạy Prompt D trên FR-09 (23/10) không thấy #38 vì input không có handler này; lần này có handler nên AI tìm ra |
| Không có bảng `order_items`, đơn không ghi sản phẩm (R3) | ✅ | Đúng: `database.js` chỉ có 6 bảng (`categories`, `coupons`, `coupon_usage`, `users`, `products`, `orders`), không có `order_items`. Bài audit đã ghi (§1.6, hướng sửa bước 6) |
| `err.message` trả thẳng cho client (`server.js:305`) | ✅ (nêu thêm) | Đúng theo code. Cùng mẫu với #59 (CWE-209), nhưng #59 trong bảng nhóm chỉ ghi `server.js:149`; dòng 305 chưa có trong bảng |

**Gợi ý của AI, đã kiểm nhưng không tính là lỗi mới:**
- **R5 "giỏ hàng không được xóa":** Đúng với code backend: `server.js:14` có giỏ hàng trong bộ nhớ `userCarts`, `/api/cart` (dòng 284–295) dùng nó, và checkout không xóa nó. Nhưng frontend web không gọi `/api/cart`; giỏ hàng nằm ở client (`frontend-web/src/context/CartContext.jsx`) và `Checkout.jsx` có dùng `clearCart`. Vì vậy với web, quy tắc "sau thanh toán, giỏ được xóa" vẫn được làm ở phía client. Không tính là lỗi mới.
- **`total_amount` âm hoặc bằng 0 cũng được chấp nhận:** Đúng theo code (không có kiểm tra), nhưng chưa chạy thử. Thuộc cùng gốc lỗi #38.
- **`shipping_address` không kiểm tra:** Đúng theo code, chưa chạy thử, chưa có trong bảng; mức độ thấp.

**Không thấy nhận định sai.** Các chỗ AI không chắc đều ghi là phụ thuộc code không được đưa (`authenticateToken`, schema, frontend).

## 2. Raw AI answer (verbatim)

## FR-08 Checkout: requirement vs code (backend/server.js 297–309)

I used only the requirement and code you gave. I did not use any tools to inspect other files.

### 1. Rule-by-rule verdict

| # | Rule | Verdict | Supporting lines |
|---|------|---------|------------------|
| R1 | Only logged-in users can check out | **Enforced** (but see note) | `297: app.post("/api/checkout", authenticateToken, (req, res) => {` and `298: const userId = req.user.id;` |
| R2 | Total is computed from the cart and the user cannot edit it | **Not enforced** on the backend | `299: const { total_amount, shipping_address } = req.body;` and `303: [userId, total_amount, "pending", shipping_address],` |
| R3 | The UI shows the full list of ordered products | **Cannot be determined** from this code (it is frontend). The backend part is **not enforced**: nothing reads the cart or records order items | Lines 301–303 write only to `orders`. No cart query and no `order_items` insert |
| R4 | Backend recomputes the total and rejects a client `total_amount` | **Not enforced** | `299` reads `total_amount` from `req.body`. `303` stores it unchanged |
| R5 | Cart is cleared after a successful checkout | **Not enforced** | `304: function (err) {` `305: if (err) return res.status(500)...` `306: res.json({ message: "Checkout successful", orderId: this.lastID });` The success path only sends a response. It never deletes from the cart |

Notes that depend on code not shown:
- **R1**: this is only as strong as `authenticateToken`. I can't see whether it verifies the JWT signature and expiry, or rejects `alg: none`. If it does those things correctly, R1 is enforced.
- **R2 (UI half)**: a read-only total field in the frontend can't be judged here. It wouldn't matter anyway, because the API accepts any value (R4).
- **R5**: the cart could only be cleared somewhere else, for example by a DB trigger or a separate frontend call to a cart endpoint. Neither is shown. A frontend-only clear is not a server guarantee.

### 2. One concrete abuse per unenforced rule

- **R2 / R4 (client-set total)**
  ```
  POST /api/checkout
  Authorization: Bearer <valid user token>
  Content-Type: application/json

  {"total_amount": 1, "shipping_address": "123 Test St"}
  ```
  An order is created with `total_amount = 1` whatever the cart holds. `0` or a negative value (`-500000`) also works. Lines 299 and 303 run no check.
- **R3 (backend part: no link to the cart)**: the same request with an **empty cart** still returns `"Checkout successful"` and an `orderId` (line 306). The server never reads the cart, so an order can exist with no products. The order also doesn't record which products were bought.
- **R5 (cart not cleared)**: send the request above, then send it again. Each call creates a new order (line 306 returns a new `this.lastID`) and the cart stays full. A user can re-checkout the same cart over and over, each time with a total they choose. Accidental double-submits also create duplicate orders.

### 3. Values trusted from the client

- **`total_amount`** (line 299 → line 303): fully trusted. The server should compute it as the sum of `products.price × cart.quantity` from the database, and ignore or reject the body field. This is the core flaw: a business-logic / price-tampering issue.
- **`shipping_address`** (line 299 → line 303): stored without any presence, type, or length check. It is not a computed value, but the server should validate it. Whether a missing value fails depends on the `orders` schema (e.g. `NOT NULL`), which is not shown.
- **Not trusted, which is correct**:
  - `user_id` comes from the token: `298: const userId = req.user.id;`
  - `status` is hard-coded: `"pending"` on line 303.
- **What is missing**:
  - Nothing reads the cart or product prices.
  - No stock check.
  - No transaction tying the order insert to a cart delete.

### 4. Side observations (outside FR-08)

- The queries use `?` placeholders (lines 302–303), so this endpoint shows no SQL injection.
- `305: return res.status(500).json({ error: err.message });` sends raw database error text to the client. This is information disclosure.
