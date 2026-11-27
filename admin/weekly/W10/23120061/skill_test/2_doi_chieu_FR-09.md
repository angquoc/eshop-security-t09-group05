**Tóm tắt:** FR-09 có 8 quy tắc, trong đó 4 Sai và 1 Một phần (giả thuyết từ đọc code, chưa chạy thật).

### 1. Kết luận

| Quy tắc | Kết luận | Dòng code làm bằng chứng | Vì sao |
| --- | --- | --- | --- |
| C3: Tổng đơn >= ngưỡng | Sai | `if (total_amount > coupon.min_order_amount) {` `server.js:379` | Dùng `>` thay vì `>=`, đơn đúng bằng ngưỡng bị từ chối. |
| C4: Phải có JWT hợp lệ | Sai | `app.post("/api/apply-coupon", (req, res) => {` `server.js:363` | Không có `authenticateToken`, chưa đăng nhập vẫn áp được mã. |
| C5: Chưa dùng hết lượt | Sai | `if (user_id) {` `server.js:386`<br>`const { code, total_amount, user_id } = req.body;` `server.js:364` | Bỏ `user_id` khỏi body thì không kiểm lượt. Gửi `user_id` người khác cũng né được. |
| Công thức `percent` | Sai | `total_amount * (1 - coupon.discount_value),` `server.js:400` (lặp ở `server.js:420`) | Mã 10% thành nhân `1 - 10 = -9`: giảm giá âm, khách phải trả gấp 10 lần. |
| `final_amount = total - discount_amount` | Một phần | `const final_amount = total_amount - discount_amount;` `server.js:406`<br>`[userId, total_amount, "pending", shipping_address],` `server.js:303` | Phép trừ đúng, nhưng checkout không dùng kết quả đó, lưu luôn số tiền client gửi. |
| C1: Mã tồn tại, đang hoạt động | Đúng | `"SELECT * FROM coupons WHERE code = ? AND is_active = 1",` `server.js:370` | Lọc đúng mã và `is_active`, không có thì trả 404. |
| C2: Còn hạn | Đúng | `if (expiry < now) {` `server.js:382` | Mã quá hạn bị từ chối. Hạn tính theo 0 giờ UTC, đặc tả không nêu múi giờ. |
| Công thức `fixed` | Đúng | `discount_amount = coupon.discount_value;` `server.js:403` | Giảm đúng bằng giá trị cố định của mã. |

### 2. Giá trị đang tin từ client

- `total_amount` khi áp mã: `server.js:364`, đáng lẽ server tự tính từ giỏ hàng.
- `user_id` khi áp mã: `server.js:364`, đáng lẽ lấy từ JWT.
- `total_amount` khi checkout: `server.js:299`, đáng lẽ server tự tính và tự trừ mã giảm.
- `coupon_id` khi ghi lượt dùng: `server.js:445`. Client tự gọi endpoint này; bỏ qua thì lượt không được ghi vì `/api/checkout` không ghi.

### 3. Request để người kiểm lại (chưa xác nhận)

Địa chỉ `http://localhost:3000`, dùng DB mẫu vừa khởi tạo. "Token" là header `Authorization: Bearer <token>` của `test@eshop.com` (giả định `id` = 2).

| Quy tắc | Request (method, đường dẫn, body) | Nếu lỗi có thật | Nếu code đúng |
| --- | --- | --- | --- |
| C3 | Có token. `POST /api/apply-coupon` `{"code":"VIP100","total_amount":300000,"user_id":2}` | 400, báo chưa đủ giá trị tối thiểu | 200, giảm 100000, còn 200000 |
| C4 | Không token. `POST /api/apply-coupon` `{"code":"BIGBUY","total_amount":600000}` | 200, giảm 50000 | 401 |
| C5 | Có token. Chuẩn bị: `POST /api/coupon-usage` `{"coupon_id":2}`. Rồi `POST /api/apply-coupon` `{"code":"BIGBUY","total_amount":600000}` | 200, vẫn giảm 50000 | 400, báo đã hết lượt |
| Công thức `percent` | Có token. `POST /api/apply-coupon` `{"code":"SAVE10","total_amount":1000000,"user_id":2}` | `discount_amount` = -9000000, `final_amount` = 10000000 | `discount_amount` = 100000, `final_amount` = 900000 |
| `final_amount` | Có token. Chuẩn bị: `POST /api/cart` `{"id":4,"price":6000000,"quantity":1}`. Rồi `POST /api/checkout` `{"total_amount":1,"shipping_address":"test"}`, xem lại bằng `GET /api/orders/my-orders` | Đơn được lưu với tổng tiền 1 | Từ chối, hoặc lưu tổng server tự tính (6000000) |

### 4. Phạm vi đã đọc

Đã đọc: `eshop/README.md` 85-140; `eshop/backend/server.js` 98-111, 282-310, 350-488; `eshop/backend/database.js` 1-119.
Chưa đọc: phần còn lại của `server.js` (đăng nhập, hàm xử lý `/api/orders/my-orders`, quản trị), `test_profile.js`, `package.json`, frontend và mobile (cách gọi áp mã, ghi lượt dùng).