**Tóm tắt:** 13 cảnh báo gồm 11 REAL (2 ít đáng kể), 2 FALSE POSITIVE và 0 NEED MORE INFO; 11 REAL quy về 5 gốc lỗi.

### 1. Phân loại

Đường dẫn tính từ `eshop/`.

| Mã | Nhãn | Dòng code làm bằng chứng | Vì sao | Độ tin |
| --- | --- | --- | --- | --- |
| F1 | REAL | `backend/server.js:51` `const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` | Khóa ký là chuỗi cố định ở dòng 9. | Cao |
| F2 | REAL | `backend/server.js:105` `jwt.verify(token, SECRET_KEY, (err, user) => {` | Khóa kiểm token cũng là chuỗi cố định ở dòng 9. | Cao |
| F3 | FALSE POSITIVE | `backend/server.js:101` `const authHeader = req.headers["authorization"];`<br>`frontend-web/src/context/AuthContext.jsx:12` ``axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;`` | Token gửi qua header, trình duyệt không tự gắn. Không thấy dùng cookie (từ khóa ở mục 4). | Cao |
| F4 | REAL | `backend/server.js:9` `const SECRET_KEY = "super_secret_key_that_should_not_be_here";` | Khóa thật nằm trong code; ai đọc được có thể giả token. | Cao |
| F5 | REAL, ít đáng kể | `backend/server.js:46` `if (user.password === password) {` | So mật khẩu bằng `===`. Chênh lệch rất nhỏ, khóa sau hai lần sai nên khó đo. | Trung bình |
| F6 | REAL | `backend/server.js:51` `const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` | Cùng lời gọi với F1, ký bằng khóa cố định. | Cao |
| F7 | REAL | `backend/server.js:72` `const resetToken = Math.floor(1000 + Math.random() * 9000).toString();` | Mã đặt lại mật khẩu dùng bộ sinh yếu, chỉ 9000 giá trị. | Cao |
| F8 | FALSE POSITIVE | `backend/server.js:103` `if (token == null) return res.status(401).json({ error: "Unauthorized" });` | Chỉ kiểm token có tồn tại, không so với giá trị bí mật. | Cao |
| F9 | REAL | `backend/server.js:105` `jwt.verify(token, SECRET_KEY, (err, user) => {` | Cùng lời gọi với F2, kiểm bằng khóa cố định. | Cao |
| F10 | REAL | `backend/server.js:142` `const searchQuery = req.query.search;`<br>`backend/server.js:144` ``const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;``<br>`backend/server.js:145` `db.all(query, [], (err, rows) => {` | Tham số URL ghép thẳng vào SQL rồi chạy; route không cần đăng nhập. | Cao |
| F11 | REAL | `backend/test_profile.js:4` `const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');` | File thử, nhưng chuỗi trùng khóa thật của server. | Cao |
| F12 | REAL | `backend/test_profile.js:4` `const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');` | Cùng dòng với F11, lộ khóa thật. | Cao |
| F13 | REAL, ít đáng kể | `backend/test_profile.js:6` `axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})` | Có gửi token qua HTTP, nhưng chỉ tới localhost trong script thử. | Cao |

### 2. Cảnh báo cùng một gốc lỗi

- **G1, khóa JWT cố định:** F1, F2, F4, F6, F9, F11, F12. Sửa `backend/server.js:9` và `backend/test_profile.js:4`; phải đổi khóa mới.
- **G2, so mật khẩu trực tiếp:** F5. Sửa `backend/server.js:46`; mật khẩu đang lưu nguyên dạng ở `backend/server.js:24`, nên băm khi lưu và so bằng hàm của thư viện băm.
- **G3, mã đặt lại yếu:** F7. Sửa `backend/server.js:72`; chỉ đổi bộ sinh là chưa đủ vì `backend/server.js:80` `resetToken: resetToken,` trả mã cho người gọi.
- **G4, ghép chuỗi SQL:** F10. Sửa `backend/server.js:144-145` sang truy vấn có tham số.
- **G5, HTTP trong script thử:** F13. Sửa `backend/test_profile.js:6`, hoặc chấp nhận nếu chỉ chạy nội bộ.

### 3. Người cần kiểm gì

- **G1:** Tự ký token `{ id: 1, role: 'admin' }` bằng khóa trên, gọi `GET /api/users/me`; trả hồ sơ người dùng 1 là xác nhận.
- **G2 (F5, Trung bình):** Trên bản thử có tắt khóa tài khoản, đo nhiều lần thời gian với mật khẩu sai ở ký tự đầu và gần cuối; không thấy chênh rõ thì giữ "ít đáng kể".
- **G3:** Gọi `POST /api/forgot-password` nhiều lần với tài khoản thử; mã luôn từ 1000 đến 9999 và có trong response là xác nhận.
- **G4:** Gọi `GET /api/products?search='`, rồi `?search=zzz' OR 1=1 --` (mã hóa URL); lỗi SQL 500, rồi trả mọi sản phẩm là xác nhận.
- **G5:** Xem script có từng trỏ tới máy chủ khác localhost, hoặc có được đưa vào CI không.

### 4. Phạm vi đã đọc

- **Đã đọc:** Toàn bộ `backend/server.js`, `backend/database.js`, `backend/test_profile.js`, `backend/package.json`, `frontend-web/src/context/AuthContext.jsx`. Cho F3, tìm `cookie|csrf|csurf|withCredentials|credentials|session|passport|basic` trong `.js`, `.jsx`, `.html` của `eshop`: 0 kết quả; `cookie|csrf|csurf|session|passport` trong các `package.json`: 0 kết quả.
- **Chưa đọc:** Phần còn lại của `frontend-web`, `frontend-admin`, `frontend-mobile` (chỉ tìm từ khóa), thư viện cài ngoài, cấu hình triển khai; chưa chạy ứng dụng.