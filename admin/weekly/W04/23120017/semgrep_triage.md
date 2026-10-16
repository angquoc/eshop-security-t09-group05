# Triage kết quả Semgrep — phạm vi An (A05 + A10)

**Người thực hiện:** Trần Thanh An (23120017) · **Ngày:** 15/10/2026
**Lần quét:** `semgrep/semgrep:1.180.0` (Docker), `--config p/owasp-top-ten`, trên `eshop-sut/backend`, `eshop-sut/frontend-web`, `eshop-sut/frontend-admin`.
**Kết quả gốc:** [semgrep_owasp.txt](semgrep_owasp.txt) · [semgrep_owasp.json](semgrep_owasp.json). Chạy 75 rule trên 50 file (backend 6, frontend-web 27, frontend-admin 17). Có 3 finding, 0 lỗi parse.
**Đối chiếu với:** [EShop_Danh_sach_loi_gop_nhom.md](../../../../docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md), STT 23–26 (A05) và 59–62 (A10).

Mỗi dòng code dưới đây đều đã được mở và đọc lại trong `eshop-sut/`. Số dòng là số dòng thực tế trong file tại thời điểm quét.

**Quy ước:**
- **FN** (false negative): lỗi có thật trong code nhưng Semgrep không báo.
- **FP** (false positive): Semgrep báo nhưng thực tế không có lỗi.
- **TP** (true positive): Semgrep báo đúng.
- **TN** (true negative): Semgrep không báo, và đó cũng không phải lỗ hổng.

## 1. Lỗi trong phạm vi (STT 23–26, 59–62)

| STT | Tên lỗi | Semgrep bắt được không (rule, file:dòng) | Đánh giá | Xác minh trong code |
|---|---|---|---|---|
| 23 | SQL injection qua tìm kiếm sản phẩm | **Không**, không có rule nào báo tại `backend/server.js` | **FN** | `server.js:142` lấy `req.query.search`. `server.js:144` ghép thẳng vào template string `` `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'` ``. `server.js:145` gọi `db.all(query, [], ...)` mà không có tham số bind. |
| 24 | DOM XSS qua từ khóa tìm kiếm | **Không** | **FN** | `Home.jsx:49` lấy giá trị ô input vào state `search`. `Home.jsx:64` render bằng `<span dangerouslySetInnerHTML={{ __html: search }} />`. |
| 25 | HTML không an toàn qua tên người dùng | **Không** | **FN** | Tên được lưu không qua lọc ở `server.js:20–24` (`POST /api/register`) và `server.js:118–122` (`PUT /api/users/me`). Tên được render ở `frontend-web/src/App.jsx:27`: `dangerouslySetInnerHTML={{ __html: `Chào, ${user.name}` }}`. |
| 26 | Stored XSS qua địa chỉ giao hàng | **Không** | **FN** | Lưu ở `server.js:297–303` (`POST /api/checkout`, INSERT `shipping_address` từ `req.body`). Đọc ra ở `server.js:510–522` (`GET /api/admin/orders`, `SELECT orders.*`). Render ở `frontend-admin/src/App.jsx:801–802`: `dangerouslySetInnerHTML={{ __html: o.shipping_address \|\| "Chưa cập nhật" }}`. |
| 59 | Lộ thông báo lỗi SQL | **Không** | **FN** | `server.js:146–149` trả `` .send(`<h1>Database Error</h1><p>${err.message}</p>`) ``. Frontend `Home.jsx:18–19` và `25–26` đưa chuỗi đó vào `errorHtml`, rồi `Home.jsx:71` render bằng `dangerouslySetInnerHTML={{ __html: errorHtml }}`. |
| 60 | Import sản phẩm không bảo đảm toàn bộ hoặc không gì cả | **Không** | **FN**, nhưng là lỗi logic/đặc tả mà rule mẫu thường không bắt được | `server.js:199–241`: `rows.forEach` (213) gọi `stmt.run` cho từng dòng (218). Không có `BEGIN`/`COMMIT`/`ROLLBACK`. Dòng lỗi chỉ được gom vào `errors` (215, 226), còn các dòng hợp lệ vẫn được ghi. Dòng 226 còn đưa `err.message` vào response. |
| 61 | Bỏ qua lỗi truy vấn trong callback | **Không** | **FN** | Có **14 callback** nhận `err` nhưng không dùng tới: `server.js:70, 113, 153, 160, 244, 315, 325, 345, 357, 372, 390, 498, 519, 531`. Ví dụ `113–114` gọi thẳng `res.json(user)`. Riêng `390` truy cập `result.usage_count` (391) khi chưa kiểm `err`, nên nếu truy vấn lỗi thì `result` là `undefined` và handler sẽ ném `TypeError`. |
| 62 | Sản phẩm không tồn tại trả HTTP 200 và đối tượng rỗng | **Không** | **TN** về bảo mật | `server.js:161`: `if (!row) return res.status(200).json({});`. Hành vi này có thật, nhưng bảng gộp ghi "chưa đủ căn cứ coi là lỗ hổng A10". Không có rule bảo mật nào nên báo, nên không tính là FN. |

**Tổng trong phạm vi:**
- Có 7 lỗ hổng: Semgrep bắt được 0/7, tức **7 FN, 0 TP, 0 FP**.
- Hàng #62 là TN.

**Sai lệch nhỏ về số dòng so với bảng gộp** (để Ngọc sửa khi gom, file này không sửa bảng gộp):
- #26 ghi việc lưu dữ liệu ở `server.js:297`. Thực tế 297 chỉ là dòng khai báo route, lệnh INSERT nằm ở 301–303.
- #23 ghi `server.js:144`. Đúng là dòng ghép chuỗi, còn dòng thực thi truy vấn là 145.

## 2. Finding Semgrep báo ngoài phạm vi (tách riêng)

Cả 3 finding cùng một rule: `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` (mức WARNING, Semgrep gắn nhãn "Blocking").

| # | file:dòng | Code tại dòng | Đánh giá | Hàng tương ứng trong bảng gộp |
|---|---|---|---|---|
| S1 | `backend/server.js:51` | `jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` | **TP** | STT 20 (A04, khóa ký JWT ghi cứng). Liên quan STT 50 (JWT không có thời hạn, cùng dòng 51) và STT 55 (giả mạo JWT). |
| S2 | `backend/server.js:105` | `jwt.verify(token, SECRET_KEY, (err, user) => {` | **TP** | STT 20 |
| S3 | `backend/test_profile.js:4` | `jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');` | **TP** (file test, nhưng khóa giống hệt khóa thật) | STT 20, STT 65 (API9, file test còn trong repo) |

**Ghi chú:**
- Semgrep báo tại chỗ **dùng** khóa (51, 105), không báo tại chỗ **khai báo** khóa (`server.js:9`: `const SECRET_KEY = "super_secret_key_that_should_not_be_here";`). Kết luận vẫn đúng, nhưng vị trí cần sửa là dòng 9.
- Các lỗi này thuộc A04/A07/A08/API9, không thuộc mảng của An. Giữ ở đây làm minh chứng rằng Semgrep có báo được, và gửi cho người phụ trách.

## 3. Nhận xét cho mục "Công cụ nào bỏ sót" và Failure Modes

1. **Bộ `p/owasp-top-ten` không bắt được lỗi injection nào của EShop**, dù các file liên quan (`server.js`, `Home.jsx`, cả hai file `App.jsx`) đều có trong danh sách đã quét và không có lỗi parse. Như vậy ruleset có chữ "OWASP" trong tên không có nghĩa là phủ hết các lỗi OWASP.
2. **Nguyên nhân FN là giả thuyết, chưa kiểm chứng:**
   - Có thể bộ rule không có sink cho cách gọi `db.all`/`db.run` của sqlite3 dùng template string.
   - Có thể rule `dangerouslySetInnerHTML` nằm ở bộ `p/react`, không nằm trong `p/owasp-top-ten`.
   - Hướng kiểm chứng tiếp: quét lại bằng `p/react`, `p/javascript`, `p/nodejsscan`, rồi viết custom rule.
3. **Lỗi logic như #60 (thiếu transaction) và lỗi kiểu thiếu xử lý như #61 (bỏ `err`)** cần custom rule, hoặc phải review thủ công hay dùng DAST. Rule mẫu khó bắt được những lỗi này.
4. **Trong lần quét này không có FP.** Cả 3 finding đều đúng.

## 4. So sánh với SAST thủ công (grep)

**Nguồn lệnh:** mục 2 của file khảo sát cá nhân [23120017_EShop_Vulnerability_List.md](../../../../docs/khao-sat/23120017_EShop_Vulnerability_List.md), gồm 4 lệnh G1–G4. File này chỉ dùng để tham khảo, không phải nguồn chính thức. Mình bổ sung thêm G5–G6 cho STT 61–62, vì file khảo sát chưa có hai lỗi này.
**Cách chạy:** chạy trong thư mục `eshop-sut/` ngày 15/10/2026, bằng Git Bash. Không có `node_modules` nên grep không bị nhiễu.

### 4.1 Lệnh và kết quả

| Lệnh | Mục tiêu | Kết quả (file:dòng) |
|---|---|---|
| **G1** `grep -rn "dangerouslySetInnerHTML" frontend-web frontend-admin` | XSS #24, #25, #26 (và sink của #59) | `frontend-web/src/App.jsx:27` · `frontend-web/src/pages/Home.jsx:64` · `frontend-web/src/pages/Home.jsx:71` · `frontend-admin/src/App.jsx:801` (4 dòng) |
| **G2** `grep -n "SELECT \* FROM products WHERE name LIKE" backend/server.js` | SQLi #23 | `backend/server.js:144` |
| **G3** `grep -rn "SECRET_KEY" backend` | Khóa JWT ghi cứng (ngoài phạm vi, STT 20) | `backend/server.js:9` · `:51` · `:105` |
| **G4** `grep -n "password ===" backend/server.js` | Mật khẩu plaintext (ngoài phạm vi) | `backend/server.js:46` |
| **G5** (mới, #61) xem bên dưới | Callback nhận `err` mà dòng kế tiếp không dùng `err` | 14 dòng trong `backend/server.js`: `70, 113, 153, 160, 244, 315, 325, 345, 357, 372, 390, 498, 519, 531` |
| **G6** (mới, #62) `grep -nE "status\(200\)\.json\(\{\}\)" backend/server.js` | Trả 200 kèm đối tượng rỗng | `backend/server.js:161` |

Lệnh G5:

```bash
grep -nE -A1 "\(err, ?[A-Za-z_]+\) => \{" backend/server.js \
  | awk '/^[0-9]+:/{cb=$0; next} /^[0-9]+-/{ if ($0 !~ /(^|[^A-Za-z_])err([^A-Za-z_]|$)/) print cb }'
```

- Lệnh phải so khớp đúng **từ** `err`. Bản đầu tiên dùng `/err/` và chỉ ra 10/14 kết quả, vì nó khớp nhầm với chữ `error:` trong `res.status(404).json({ error: ... })`. Đây là một ví dụ grep cho kết quả sai nếu viết lệnh lỏng tay.
- G5 chỉ xét dòng ngay sau callback. Danh sách 14 dòng trùng khớp với danh sách đã kiểm tay ở mục 1 (đọc toàn bộ thân callback). Lệnh không bắt được callback viết dạng `function (err) {...}`, nhưng ở EShop các callback dạng này đều có kiểm `err`.

**Kiểm tra thêm cho G2:** lệnh G2 chỉ tìm được lỗi vì đã biết trước câu SQL cần tìm. Lệnh tổng quát hơn, tìm mọi template string SQL có `${`, là `` grep -nE '`(SELECT|INSERT|UPDATE|DELETE)[^`]*\$\{' backend/*.js ``. Lệnh này cũng chỉ ra đúng `backend/server.js:144`, nên các câu SQL còn lại trong backend đều đã dùng tham số `?`.

### 4.2 Đối chiếu grep với Semgrep (STT trong phạm vi)

| STT | Lỗi | grep | Semgrep `p/owasp-top-ten` | Kết luận |
|---|---|---|---|---|
| 23 | SQLi qua tìm kiếm | **Có** (G2, `server.js:144`) | Không | grep tìm được, Semgrep bỏ sót |
| 24 | DOM XSS qua tìm kiếm | **Có** (G1, `Home.jsx:64`) | Không | grep tìm được, Semgrep bỏ sót |
| 25 | XSS qua tên người dùng | **Có** (G1, `frontend-web/src/App.jsx:27`) | Không | grep tìm được, Semgrep bỏ sót |
| 26 | Stored XSS qua địa chỉ giao hàng | **Có** (G1, `frontend-admin/src/App.jsx:801`) | Không | grep tìm được, Semgrep bỏ sót |
| 59 | Lộ thông báo lỗi SQL | **Một phần**: G1 ra sink `Home.jsx:71`, nhưng mục 2 không có lệnh cho phía server (`server.js:149`) | Không | grep thấy một nửa luồng dữ liệu, Semgrep không thấy gì |
| 60 | Import CSV không rollback | **Không có lệnh** trong mục 2 | Không | Cả hai đều không bắt được, cần đọc code hoặc test bằng DAST |
| 61 | Bỏ qua `err` trong callback | **Có** (G5 mới, 14 dòng) | Không | grep tìm được, Semgrep bỏ sót |
| 62 | 200 kèm đối tượng rỗng | **Có** (G6 mới, `server.js:161`) | Không | grep tìm được hành vi này, nhưng đây không phải lỗ hổng xác nhận (xem mục 1) |

### 4.3 Ngoài phạm vi

| Lỗi | grep | Semgrep | Kết luận |
|---|---|---|---|
| Khóa JWT ghi cứng (STT 20) | G3: `server.js:9, 51, 105` | `server.js:51, 105`, `test_profile.js:4` | **grep tìm được dòng khai báo khóa** `server.js:9`, Semgrep thì không. **Semgrep tìm được** `test_profile.js:4`, grep bỏ sót vì ở đó khóa được viết thẳng dạng chuỗi, không qua tên biến `SECRET_KEY`. |
| So sánh mật khẩu plaintext | G4: `server.js:46` | Không | grep tìm được, Semgrep bỏ sót |

### 4.4 Nhận xét

1. **Ở mảng A05/A10 của An, grep tìm được nhiều hơn Semgrep**: 6/7 lỗ hổng tìm được hoàn toàn hoặc một phần, so với 0/7 của Semgrep. Lý do là grep được viết **sau khi đã biết lỗi nằm ở đâu**. Vì vậy grep là bằng chứng xác nhận, chưa phải phương pháp tìm lỗi độc lập. Lệnh G2 cần biết trước nội dung câu SQL, và G5 phải sửa một lần mới ra đúng kết quả.
2. **Semgrep chỉ hơn grep ở 1 điểm**: rule `hardcoded-jwt-secret` hiểu ngữ nghĩa của `jwt.sign`/`jwt.verify`, nên bắt được khóa viết thẳng dạng chuỗi trong `test_profile.js:4`. grep theo tên biến không làm được việc này.
3. **G1 không phân biệt được sink nguy hiểm với sink an toàn.** Cả 4 vị trí đều nguy hiểm vì dữ liệu ở đó đến từ người dùng hoặc từ DB. Nhưng nếu code có dùng `dangerouslySetInnerHTML` với chuỗi hằng, grep vẫn sẽ báo, tức là có thể sinh false positive. Đây là chỗ custom rule Semgrep (kiểm tra nguồn dữ liệu) có thể làm tốt hơn.
4. **Hướng viết custom rule Semgrep (ngày 18/10):** chuyển G1, G2 (bản tổng quát) và G5 thành rule Semgrep để có cả độ phủ của grep lẫn khả năng hiểu cú pháp.
