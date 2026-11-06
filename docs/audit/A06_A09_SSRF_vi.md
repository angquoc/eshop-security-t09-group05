# Security Audit: A06 Insecure Design, A09 Logging & Alerting Failures, SSRF (bản tiếng Việt)

**Nhóm:** Group05 (T09 Security Testing). **Người phụ trách:** Nguyễn Thị Ánh Ngọc (23120061).
**Hệ thống kiểm thử:** EShop, commit `85af3ba` (https://github.com/ttbhanh/eshop-sut). Mọi số dòng ứng với commit này và đã được kiểm trong mã nguồn ngày 23/10/2026.
**Khung:** Khung 7 bước trong `admin/Phan_cong.md`: (1) Tổng quan, (2) CVE thực tế (trong 5 năm), (3) Phát hiện thủ công, (4) Phát hiện bằng công cụ (truyền thống + AI), (5) Research paper (hạng CORE/CCF ≥ B, trong 5 năm), (6) PoC trên EShop và cách sửa, (7) Failure modes.
**Trạng thái:** Bản nháp 0.3 (06/11/2026). Bước 1–5 và 7 đã xong. Bước 6: Đã chạy PoC A06 cho #38–#41; A09 quan sát được một phần; #42–#44 chưa chạy. Bước 4 (AI) bổ sung ngày 06/11/2026: Chạy Prompt D với FR-08, FR-10, FR-19 và một lượt AI review log cho A09.
**Bản tiếng Anh:** `docs/audit/A06_A09_SSRF.md` (dùng để đưa vào User_Guide). Hai bản cùng nội dung; câu trích nguyên văn (mô tả CVE, abstract paper), code và lệnh giữ tiếng Anh.

---

## 1. A06:2025 Insecure Design: Lỗi trong luồng nghiệp vụ

### 1.1 Tổng quan

Insecure Design là lỗi nằm ở **thiết kế** của một tính năng: Code chạy đúng như được viết, nhưng thiết kế cho phép người dùng phá luật nghiệp vụ. Dấu hiệu thường gặp: Những giá trị lẽ ra server phải tự tính thì lại lấy từ client, và những quy tắc (ai, khi nào, bao nhiêu lần) không được server kiểm tra.
**Nguyên lý bị vi phạm:** Integrity (giá, đơn hàng, giảm giá bị thay đổi được) và Authorization (quy tắc nghiệp vụ về ai được làm gì, khi nào).

Các lỗi trên EShop (bảng nhóm `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`, mục #38–#44), mỗi lỗi đã đối chiếu với code và yêu cầu của EShop (`README.md`):

| # | Lỗi | Bằng chứng (`backend/server.js` nếu không ghi khác) | Yêu cầu bị vi phạm |
| --- | --- | --- | --- |
| 38 | Checkout lưu tổng tiền do client gửi | Dòng 299, 303 lấy `total_amount` từ `req.body` rồi ghi thẳng vào DB; trang web cho người dùng sửa tổng tiền (`frontend-web/src/pages/Checkout.jsx:93–97`) | FR-08: "Backend phải tự tính lại tổng tiền; không chấp nhận giá trị `total_amount` do client gửi lên" |
| 39 | Ngưỡng coupon dùng `>` | Dòng 379 `if (total_amount > coupon.min_order_amount)` | FR-09 C3: Tổng **>=** ngưỡng tối thiểu |
| 40 | Công thức giảm giá phần trăm sai | Dòng 399–401 và 419–421: `total_amount * (1 - coupon.discount_value)`; `SAVE10` lưu giá trị `10` (`database.js:107`), nên đơn 500.000 được "giảm" −4.500.000 và phải trả 5.000.000 | FR-09: `total × discount_value / 100` |
| 41 | Coupon dùng được khi chưa đăng nhập; giới hạn lượt dùng kiểm theo `user_id` do client gửi | Dòng 363 không có `authenticateToken`; dòng 386 chỉ kiểm lượt dùng `if (user_id)` | FR-09 C4 (đã đăng nhập), C5 (giới hạn lượt) |
| 42 | Lượt dùng coupon được ghi bằng một request riêng của client | Dòng 444 `/api/coupon-usage`; client gọi nó sau checkout (`Checkout.jsx:54–58`); bỏ qua request này là không có lượt nào được ghi | FR-09 C5 |
| 43 | Admin tự xóa được tài khoản của chính mình | Dòng 504–507 xóa theo id, không kiểm id có phải người gọi không. **Rộng hơn A06:** Không route nào kiểm vai trò (`/api/admin/*` chỉ dùng `authenticateToken`, mục #1 BFLA trong bảng nhóm), nên người dùng đã đăng nhập nào cũng gọi được route này; cộng với #4 (`role` lấy từ `PUT /api/users/me`, dòng 119–126), người dùng thường còn tự nâng mình lên admin được. Các phần đó thuộc A01, xem ghi chú bên dưới | Quy tắc nghiệp vụ (không tự xóa mình) |
| 44 | Người dùng hủy được đơn đang giao | Dòng 329 chỉ chặn `delivered` và `canceled`; comment ở dòng 328 ghi đúng quy tắc mong muốn. Có kiểm chủ sở hữu (dòng 323 `WHERE id = ? AND user_id = ?`), nên đây thuần là lỗi luật chuyển trạng thái | FR-10: Chỉ hủy khi `pending` hoặc `confirmed` |

**Ranh giới với A01 (Broken Access Control):** Mục này chỉ xét quy tắc nghiệp vụ. Các lỗi kiểm soát truy cập dưới đây nằm trên những route bài audit có nhắc tới; chúng thuộc A01, đã có trong bảng nhóm và thuộc phần của Hương. Ở đây chỉ dẫn chiếu, không audit lại, và không tính là A06. Mỗi dòng đã được kiểm trong code ngày 23/10/2026.

| Mục nhóm | Lỗi (A01 / OWASP API) | Bằng chứng (`backend/server.js`) | Vì sao liên quan |
| --- | --- | --- | --- |
| 1 | BFLA: Route admin chỉ kiểm token, không bao giờ kiểm vai trò | `authenticateToken` (dòng 100–110) chỉ xác thực JWT; cả 7 route `/api/admin/*` (dòng 199, 457, 483, 494, 504, 510, 525) và các route ghi category (249, 257, 269) không dùng gì thêm; không dòng nào đọc `req.user.role` | Người dùng đã đăng nhập nào cũng xóa được người dùng (#43), sửa coupon hay đổi trạng thái đơn |
| 2 | BFLA: Thêm, sửa, xóa sản phẩm không cần đăng nhập | Dòng 167, 179, 191 không có middleware nào | Ai cũng đổi được giá mà checkout dùng, nên ngay cả tổng tiền do server tính (bản sửa #38) cũng phụ thuộc vào việc sửa lỗi này |
| 3 | BOLA: Đọc được đơn bất kỳ mà không cần đăng nhập | `GET /api/orders/:id` (dòng 344–348) không middleware, không lọc chủ sở hữu | Lộ tổng tiền và địa chỉ giao hàng trong đơn của người khác |
| 4 | BOPLA: Người dùng tự đặt vai trò cho mình | `PUT /api/users/me` lấy `role` từ body (dòng 119–126) | Người dùng có thể thành admin, làm #43 rộng hơn |
| 5 | BOPLA: Response chứa trường mật khẩu | Đăng nhập trả cả dòng user từ `SELECT *` (dòng 52); `GET /api/users/me` cũng vậy (dòng 113) | Cộng với việc lưu mật khẩu dạng rõ (mục #21 trong bảng nhóm), mật khẩu bị gửi ra khỏi server |

### 1.2 Ví dụ thực tế (CVE, trong 5 năm)

**CVE-2025-6025**, plugin Order Tip for WooCommerce (WordPress), mọi phiên bản đến 1.5.4. Mô tả của NVD: "lack of server-side validation on the `data-tip` attribute, which makes it possible for unauthenticated attackers to apply an excessive or even negative tip amount, resulting in unauthorized discount up to free orders" (server không kiểm tra thuộc tính `data-tip`, nên kẻ tấn công chưa đăng nhập có thể nhập tiền tip quá lớn hoặc âm, thành giảm giá trái phép, có thể tới mức đơn miễn phí). Điểm yếu CWE-602 (Client-Side Enforcement of Server-Side Security); CVSS 3.1: 7.5; công bố 15/08/2025. Nguồn: NVD API, kiểm ngày 23/10/2026.
**Liên hệ với EShop:** Cùng kiểu với **#38**: Server tin số tiền do client gửi (CWE-602); PoC của nhóm đặt tổng tiền checkout là 1 và đơn được lưu đúng với tổng đó (§1.6). **Không** giống #40: Ở #40, chính công thức của server sai, và "giảm giá" âm khiến khách phải trả **nhiều hơn** (5.000.000 cho đơn 500.000), nên kẻ tấn công không được đơn rẻ hơn. Bảng nhóm ghi #40 là lỗi chức năng, tác động bảo mật còn phải chứng minh.

### 1.3 Phát hiện thủ công

1. **Đối chiếu đặc tả với code.** Với mỗi quy tắc trong yêu cầu, tìm dòng code ở server ép buộc quy tắc đó. Quy tắc không có dòng nào ép buộc, hoặc chỉ được kiểm ở frontend, là một lỗi. Nhóm tìm ra #38–#44 theo cách này.
2. **Tìm các giá trị lẽ ra server phải tự tính:** Giá, tổng tiền, giảm giá, user id, trạng thái đơn. Grep trong các handler những trường `req.body.` mang các tên đó.
3. **Sửa request** (curl, Burp Repeater hoặc ZAP Request Editor): Đổi `total_amount`, gửi giá trị âm hoặc giá trị biên (đúng bằng `min_order_amount`), bỏ `user_id`, bỏ qua một bước của luồng (không gọi `/api/coupon-usage`), hoặc đổi trạng thái sai thời điểm (hủy đơn đang `shipping`).

### 1.4 Phát hiện bằng công cụ

| Công cụ | Kết quả trên các dòng A06 | Vì sao |
| --- | --- | --- |
| Semgrep CE 1.180.0 (SAST), 13 bộ rule (`admin/weekly/W05/23120061/semgrep_extended_triage.md`) | **0 finding** ở dòng 297–309, 321–342, 362–454 và 504–507 | Rule khớp mẫu code; rule không biết yêu cầu nghiệp vụ |
| OWASP ZAP 2.17.0 baseline (DAST), Hương chạy (`admin/weekly/W04/23120046/`) | **0 cảnh báo liên quan** | Lần quét API chạm 5 endpoint, đều là GET, không đăng nhập; chưa từng gửi `POST /api/checkout` hay `POST /api/apply-coupon` |
| Claude với Prompt D (AI review logic nghiệp vụ), `scripts/ai_triage/promptD_fr09_claude_output.md` | **Input:** Đoạn FR-09 (`README.md` dòng 110–138) và **chỉ** `server.js` dòng 362–454 (`/api/apply-coupon` và `/api/coupon-usage`); **không có** handler checkout (dòng 297–309), frontend hay `database.js`. **Output:** Đủ 4 lỗi coupon (#39–#42) và nguy cơ crash do bỏ qua lỗi (mục #61 trong bảng nhóm), không có nhận định sai, trong khoảng 40 giây. AI **không** tìm ra #38 vì chưa từng thấy code checkout; nó chỉ cảnh báo tổng tiền đến từ client và checkout "needs checking" | Prompt đưa cho AI đặc tả, thứ mà không scanner nào có |
| Claude với Prompt D, mỗi yêu cầu một lượt (06/11/2026): `scripts/ai_triage/promptD_fr08_checkout_claude_output.md`, `promptD_fr10_cancel_claude_output.md`, `promptD_fr19_admin_delete_claude_output.md` | **FR-08 + checkout (dòng 297–309):** Tìm ra #38 (~27 giây). **FR-10 + hủy đơn (dòng 321–342):** Tìm ra #44 (~33 giây), nhưng dòng 328 là comment nói sẵn quy tắc đúng, nên lượt này không chứng minh được AI tự tìm ra #44. **FR-19 + admin xóa user (dòng 504–507):** Tìm ra #43 (~21 giây) và lỗi thiếu kiểm role (A01, mục #1 trong bảng nhóm). Không lượt nào có nhận định sai. Gợi ý mới, chưa kiểm chứng: Race khi hủy đơn (lệnh `UPDATE` ở dòng 334 không kiểm lại trạng thái) và `err.message` trả cho client ở dòng 305 | Cùng prompt như trên; ngày 23/10 bỏ sót #38 chỉ vì input không có handler của nó |

**Cách ghép đã dùng (truyền thống + AI):** AI đọc đặc tả cạnh code và liệt kê các vi phạm quy tắc kèm request lạm dụng cụ thể; sau đó người kiểm thử xác nhận từng cái bằng cách gửi lại request vào EShop (curl, hoặc ZAP/Burp), vì request lạm dụng do AI viết chỉ là giả thuyết cho tới khi chạy thật.

### 1.5 Research paper

- **A. Stafeev, T. Recktenwald, G. De Stefano, S. Khodayari, G. Pellegrino, "YuraScanner: Leveraging LLMs for Task-driven Web App Scanning", NDSS 2025** (DOI 10.14722/ndss.2025.240388). Hạng hội nghị: CORE2023 **A\*** (tra trên ICORE portal). Bài xuất phát từ đúng vấn đề nhóm thấy ở bước 1.4: Scanner thông thường không hiểu các luồng nhiều bước, nên hiếm khi đi tới các trạng thái sâu như một lần checkout hoàn tất. YuraScanner dùng LLM làm agent hướng mục tiêu để thực hiện các tác vụ nhiều bước; trên 20 ứng dụng web, nó tìm được 12 lỗ hổng XSS zero-day, so với 3 của Black Widow.
  **Giới hạn, nói rõ:** YuraScanner kiểm các trạng thái nó đi tới để tìm XSS, không tìm lỗi logic nghiệp vụ. Nó giải quyết việc *đi tới* được luồng nghiệp vụ, tức nửa đầu của bài toán phát hiện A06.
- **Khoảng trống:** Nhóm không tìm được paper nào trong 2021–2026, ở hội nghị CORE ≥ B, phát hiện trực tiếp lỗi logic nghiệp vụ như lạm dụng giá hay coupon. Các bài gần nhất đều cũ hơn 5 năm và chỉ được ghi làm tài liệu nền: G. Pellegrino và D. Balzarotti, "Toward Black-Box Detection of Logic Flaws in Web Applications", NDSS 2014; F. Sun, L. Xu, Z. Su, "Detecting Logic Vulnerabilities in E-Commerce Applications", NDSS 2014.

### 1.6 PoC trên EShop và cách sửa

**Trạng thái: Ngọc chạy ngày 23/10/2026 (~13:54) trên backend EShop chạy cục bộ** (`node server.js`, dữ liệu vừa tạo mới), bằng terminal PowerShell trong VS Code. Mọi kết quả đều khớp với kết quả suy ra từ code. Ảnh chụp: `admin/weekly/W05/23120061/01_…04_poc_a06_*.png`.

| # | Request | Mong đợi (theo code) | Quan sát được |
| --- | --- | --- | --- |
| 40, 41 | `POST /api/apply-coupon` với `{"code":"SAVE10","total_amount":500000}`, không đăng nhập, không `user_id` | Được chấp nhận; `discount_amount` −4.500.000; `final_amount` 5.000.000 | `success: True`, `discount_amount: -4500000`, `final_amount: 5000000` (ảnh 01) |
| 39 | Như trên, với `total_amount` 300000 (đúng bằng ngưỡng) | Bị từ chối, dù FR-09 cho phép `>=` | `HTTP 400`, "Đơn hàng chưa đủ giá trị tối thiểu 300.000 ₫ để áp dụng mã này" (ảnh 02) |
| 38 | Đăng nhập bằng tài khoản demo, rồi `POST /api/checkout` với `{"total_amount":1,"shipping_address":"test"}` | Đơn được chấp nhận với tổng tiền do client đặt | `Checkout successful`, `orderId: 1` (ảnh 03) |
| 38 | `GET /api/orders/my-orders` | Tổng lưu trong DB là 1 | Đơn 1: `total_amount 1`, `status pending` (ảnh 04) |

Lệnh PowerShell đã dùng (chạy ở thư mục nào cũng được; server phải đang chạy):

```powershell
$base = "http://localhost:3000"
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":500000}'
try { Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":300000}' } catch { "HTTP " + $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }
$login = Invoke-RestMethod -Method Post -Uri "$base/api/login" -ContentType "application/json" -Body '{"email":"test@eshop.com","password":"Test1234!"}'   # tài khoản demo công khai, database.js:93
$h = @{ Authorization = "Bearer $($login.token)" }
Invoke-RestMethod -Method Post -Uri "$base/api/checkout" -ContentType "application/json" -Headers $h -Body '{"total_amount":1,"shipping_address":"test"}'
Invoke-RestMethod -Uri "$base/api/orders/my-orders" -Headers $h | Format-Table id, total_amount, status, shipping_address
```

Chưa chạy: #42 (không lượt nào được ghi nếu client bỏ qua `/api/coupon-usage`), #43 (admin tự xóa mình), #44 (hủy đơn đang giao).

**Hướng sửa (để so với bản sửa do AI đề xuất bằng Prompt C sau này):**
**Checkout và coupon (#38–#42): Server phải tự tính mọi số tiền.** Hiện giỏ hàng (kèm giá) nằm ở frontend (`frontend-web/src/context/CartContext.jsx`), checkout chỉ lưu `total_amount` do client gửi, và DB không có bảng `order_items`.
1. **Chỉ nhận những gì thuộc về client:** Mã sản phẩm, số lượng và mã coupon (nếu có). Bỏ qua mọi giá, `total_amount`, `discount_amount`, `final_amount` hay `user_id` do client gửi.
2. **Giá lấy từ database:** Đọc giá từng sản phẩm trong bảng `products`, từ chối sản phẩm không tồn tại và số lượng không phải số nguyên dương, rồi tính tạm tính ở server.
3. **Coupon kiểm ở server:** Dùng `req.user.id` và tạm tính do server tính để kiểm C1–C5 (C3 là `tạm tính >= min_order_amount`), rồi tính giảm giá theo công thức FR-09 (`tạm tính × discount_value / 100` với loại phần trăm, giá trị cố định với loại còn lại), giới hạn để số tiền cuối không bao giờ âm.
4. **Ghi lượt dùng một cách nguyên tử:** Gộp "kiểm số lượt của người dùng" và "ghi dòng `coupon_usage`" thành một bước nguyên tử, ví dụ một câu lệnh duy nhất `INSERT INTO coupon_usage ... SELECT ... WHERE (SELECT COUNT(*) FROM coupon_usage WHERE coupon_id = ? AND user_id = ?) < ?`, rồi mới ghi đơn với tổng do server tính. EShop dùng chung một kết nối sqlite3 (`database.js:5`), nên một transaction nhiều bước trải qua nhiều callback có thể xen lẫn với request khác; một câu lệnh nguyên tử tránh được điều đó.
5. **Bỏ vai trò của client trong việc ghi lượt:** `/api/apply-coupon` chỉ còn là bước xem trước, bắt buộc đăng nhập, không ghi gì; bỏ endpoint `/api/coupon-usage` mà client đang gọi.
6. **Lưu chi tiết đơn:** Thêm bảng `order_items` (mã sản phẩm, số lượng, đơn giá lúc mua) để có thể kiểm lại tổng tiền của đơn về sau.
- #43: Từ chối `DELETE /api/admin/users/:id` khi `id` bằng `req.user.id`. Chỉ vậy là chưa đủ: Cần sửa phần A01 trước (kiểm vai trò ở mọi route `/api/admin/*` cho #1, và bỏ qua `role` trong `PUT /api/users/me` cho #4).
- #44: Chỉ cho hủy khi `status` là `pending` hoặc `confirmed`.

### 1.7 Failure modes

1. **SAST không có đặc tả.** Semgrep không báo gì ở bất kỳ dòng A06 nào, vì "tổng tiền phải do server tính" hay "ngưỡng là `>=`" là quy tắc nghiệp vụ, không phải mẫu code.
2. **DAST baseline không bao giờ chạm tới luồng.** Một lần crawl không đăng nhập, chỉ dùng GET thì không thể checkout hay áp coupon, nên "không có cảnh báo" không nói lên điều gì về A06.
3. **AI chỉ tốt bằng đặc tả và code được đưa vào.** Prompt D cần FR-09 và toàn bộ handler. AI cũng tự ghi rõ chỗ nó không thấy ("depends on code not shown"), và các request lạm dụng nó đưa ra vẫn phải chạy thật mới được tính là lỗi. Bằng chứng: #38 bị bỏ sót khi thiếu handler checkout (23/10) và được tìm ra khi có handler (06/11). Comment trong code cũng có thể lộ đáp án: Dòng 328 nói sẵn quy tắc mà #44 vi phạm.

---

## 2. A09:2025 Security Logging and Alerting Failures

### 2.1 Tổng quan

Các sự kiện liên quan bảo mật (đăng nhập sai, bị từ chối quyền, admin thay đổi dữ liệu) không được ghi lại, hoặc có ghi nhưng không ai được cảnh báo, nên tấn công diễn ra mà không ai biết và về sau không truy vết được.
**Nguyên lý bị vi phạm:** Non-repudiation (không có bản ghi ai đã làm gì), đồng thời làm yếu khả năng phát hiện tấn công.

EShop (mục #58 trong bảng nhóm): Trong code ứng dụng, backend chỉ ghi các thông điệp vận hành: Khởi động server (`server.js:571`), kết nối và tạo dữ liệu DB (`database.js:7, 9, 113`). Không có log khi đăng nhập sai (`server.js:53–63`), khi token bị từ chối (`server.js:106`), hay khi admin xóa người dùng (`server.js:504–507`).

**Đã kiểm gì và chưa kiểm gì:**
- **Đã kiểm:** Code ứng dụng (`server.js`, `database.js`), các thư viện backend trong `package.json` (không có thư viện log như morgan, winston hay pino, cũng không có gì cho giám sát hay cảnh báo), và output console của backend trong một lần chạy cục bộ.
- **Chưa kiểm:** Log ngoài ứng dụng (reverse proxy, nền tảng hosting, trình quản lý tiến trình, hệ điều hành) và mọi hệ thống giám sát hay cảnh báo bên ngoài. Repo không có những thứ này, nhưng một bản triển khai thật có thể thêm vào.
- **Vì vậy kết luận chỉ giới hạn ở:** Code của chính EShop không ghi log và không cảnh báo các sự kiện bảo mật. Nhóm không khẳng định một EShop đã triển khai hoàn toàn không có log.

### 2.2 Ví dụ thực tế (CVE, trong 5 năm)

**CVE-2022-30305**, Fortinet FortiSandbox và FortiDeceptor (nhiều phiên bản 3.x và 4.x). Mô tả của NVD: Một lỗ hổng ghi log không đầy đủ "may allow a remote attacker to repeatedly enter incorrect credentials without causing a log entry, and with no limit on the number of failed authentication attempts" (cho phép kẻ tấn công từ xa nhập sai thông tin đăng nhập liên tục mà không tạo bản ghi log nào, và không giới hạn số lần thử). Điểm yếu CWE-778 (theo Fortinet) và CWE-307 (theo NVD); CVSS 3.1: 3.7 (Fortinet), 7.5 (NVD); công bố 06/12/2022. Nguồn: NVD API, kiểm ngày 23/10/2026.
**Liên hệ với EShop:** Cùng lỗ hổng, trong phạm vi đã kiểm: Đăng nhập sai vào `/api/login` không để lại dấu vết nào trong phần ghi log của chính ứng dụng (code và console).

### 2.3 Phát hiện thủ công

1. Liệt kê các sự kiện bảo mật cần ghi log (đăng nhập sai và đúng, bị từ chối quyền, admin đổi quyền hoặc dữ liệu).
2. Tìm handler của từng sự kiện và kiểm xem có lệnh ghi log không: `grep -n "console\.\|logger" backend/server.js` chỉ trả về dòng 571.
3. Kích hoạt từng sự kiện (ví dụ nhập sai mật khẩu) và xem output của server có bản ghi nào không.

### 2.4 Phát hiện bằng công cụ

- **Semgrep (SAST):** Không bộ rule nào trong 13 bộ báo thiếu log. Công cụ khớp mẫu chỉ báo code *có tồn tại*; code *bị thiếu* cần rule tự viết (ví dụ "handler trả 401 hoặc 403 mà không có lệnh ghi log"). Chưa viết.
- **ZAP (DAST):** Chỉ thấy lưu lượng HTTP, không thấy log của server, nên không biết sự kiện có được ghi hay không.
- **AI:** Đã chạy một lượt review log ngày 06/11/2026 (`scripts/ai_triage/promptE_a09_logging_claude_output.md`). Prompt không nói sự kiện nào phải log. Với handler đăng nhập, `authenticateToken` và route admin xóa user, Claude tự liệt kê 10 sự kiện bảo mật và ghi cả 10 là không được log trong đoạn code được đưa, đồng thời nói không loại trừ được log bên ngoài code: Đúng giới hạn đã ghi ở §2.1. AI cũng chỉ ra đúng là đăng nhập thành công đặt lại bộ đếm sai (dòng 48), nên chuỗi dò mật khẩu kết thúc bằng một lần đúng bị xóa dấu vết.

### 2.5 Research paper

- **Y. Li, Y. Huo, R. Zhong, Z. Jiang, J. Liu, J. Huang, J. Gu, P. He, M. R. Lyu, "Go Static: Contextualized Logging Statement Generation", FSE 2024** (arXiv 2402.12958). Hạng hội nghị: CORE2023 **A\*** (tra trên ICORE portal). SCLogger kết hợp phân tích tĩnh với LLM để dự đoán chỗ nào cần câu lệnh log và câu lệnh đó nên ghi gì; độ chính xác vị trí log tăng 8,7% so với phương pháp tốt nhất trước đó.
  **Giới hạn:** Bài nhắm tới việc ghi log nói chung, không riêng sự kiện bảo mật.
- **Đúng chủ đề nhưng nơi đăng chưa xếp hạng (không tính):** A. M. Azahari, D. Balzarotti, "An Automated Approach to Reveal Missing Logs Around Sensitive Operations", ACM Digital Threats: Research and Practice, công bố 07/05/2026 (DOI 10.1145/3812653). Đây là tạp chí, và CORE hiện không xếp hạng tạp chí. Công cụ BlindSpot của bài dùng phân tích tĩnh để tìm các thao tác nhạy cảm không có log; trên 10 ứng dụng desktop, chỉ 37 trên 124 thao tác nhạy cảm (29,8%) có log.

### 2.6 PoC trên EShop

- **Bằng chứng tĩnh (đã xong):** Lệnh grep ở mục 2.3 cho thấy không handler xác thực hay admin nào có lệnh ghi log.
- **Quan sát khi chạy (23/10/2026):** Trong lúc chạy PoC A06 (các request áp coupon, một lần đăng nhập đúng và một lần checkout), console của server không hiện thêm gì ngoài 3 dòng khởi động ("Database initialized and seeded", "Server is running", "Connected to database"). Không request, lần đăng nhập hay đơn hàng nào được ghi log.
- **Chưa chạy:** Riêng trường hợp đăng nhập sai. Code cho thấy kết quả sẽ giống vậy: Nhánh đăng nhập sai (`server.js:53–63`) không có lệnh ghi log.

### 2.7 Failure modes

1. **Scanner báo những gì đang có, không báo những gì bị thiếu.** Không có kết quả SAST hay DAST không có nghĩa gì với A09.
2. **`console.log` không phải log bảo mật.** Ở những chỗ code EShop có ghi, nó chỉ in văn bản thường ra console: Code không thêm thời gian, người dùng hay loại sự kiện, không ghi ra file và không phát cảnh báo. Việc bản triển khai có thu console ở nơi khác hay không thì chưa kiểm.

---

## 3. SSRF (Server-Side Request Forgery)

### 3.1 Tổng quan

Server gửi request HTTP tới một URL do người dùng kiểm soát, nên kẻ tấn công có thể khiến server truy cập dịch vụ nội bộ hoặc endpoint metadata của cloud. CWE-918. Trước đây là A10:2021; trong OWASP Top 10 2025, CWE-918 được xếp vào **A01 Broken Access Control** (kiểm trên top10.owasp.org); trong OWASP API Top 10 2023 là API7.
**Nguyên lý bị vi phạm:** Confidentiality (dữ liệu nội bộ bị lộ qua server).

**EShop: Không có luồng SSRF (chỉ trình bày lý thuyết).** Backend không bao giờ gửi request HTTP ra ngoài: Grep `http.request`, `https.request`, `axios`, `fetch(`, `got` và `request(` trong `backend/` không ra kết quả nào, ngoại trừ script test chạy tay `test_profile.js`, vốn gọi một URL cố định `http://localhost`. Khớp với mục #6 trong bảng nhóm.

### 3.2 Ví dụ thực tế (CVE, trong 5 năm)

**CVE-2025-57822**, Next.js trước 14.2.32 và 15.4.7. Mô tả của NVD: Khi gọi `next()` mà không truyền rõ đối tượng request, "it could lead to SSRF in self-hosted applications that incorrectly forwarded user-supplied headers" (có thể dẫn tới SSRF ở các ứng dụng tự host chuyển tiếp sai header do người dùng gửi). CWE-918; CVSS 3.1: 6.5 (GitHub), 8.2 (NVD); công bố 29/08/2025. Nguồn: NVD API, kiểm ngày 23/10/2026.

### 3.3 Phát hiện thủ công

1. Tìm mọi chỗ server gửi request ra ngoài (HTTP client, hàm tải URL, webhook, hàm tải ảnh hoặc PDF).
2. Lần ngược xem có phần nào của URL, host hoặc header được chuyển tiếp đến từ request của người dùng không (query, body, header).
3. Nếu có, thử với URL trỏ tới `localhost`, dải IP nội bộ hoặc một server callback do mình kiểm soát, và kiểm tra logic danh sách cho phép có bị vượt qua không (chuyển hướng, cách viết IP khác).

### 3.4 Phát hiện bằng công cụ

- **SAST:** Phân tích taint từ input của request tới lệnh gọi HTTP client. Trên EShop không có lệnh gọi nào như vậy, nên không công cụ nào báo được; kết quả trống ở đây là đúng, nhưng phải được xác nhận bằng lệnh grep ở mục 3.1, không được mặc định.
- **DAST:** Cần một tham số nhận URL, cộng với một server callback ngoài luồng để xem server có thực sự gửi request không. EShop không có tham số nào như vậy.
- **AI:** Nghiên cứu gần đây dùng LLM bên trong phân tích taint để tìm SSRF (Artemis, bên dưới).

### 3.5 Research paper

- **M. Wessels, S. Koch, G. Pellegrino, M. Johns, "SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications", USENIX Security 2024**. Hạng hội nghị: CORE2023 **A\*** (tra trên ICORE portal). Phân tích luồng dữ liệu từ input do kẻ tấn công kiểm soát tới các hàm gửi request phía server trên 27.078 ứng dụng PHP mã nguồn mở, rồi kiểm tra tay: "The hypermajority of our 237 detected data flows are vulnerable" (phần lớn áp đảo trong 237 luồng dữ liệu phát hiện được là có lỗ hổng), và "only two analyzed applications implement safe SSR features" (chỉ 2 ứng dụng triển khai tính năng gửi request phía server một cách an toàn).
- **Y. Ji, T. Dai, Z. Zhou, Y. Tang, J. He, "Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-Procedural Path-Sensitive Taint Analysis", OOPSLA 2025** (DOI 10.1145/3720488). Hạng hội nghị: CORE2023 **A** (tra trên ICORE portal). LLM hỗ trợ phân tích taint tĩnh tìm nguồn và đích của SSRF; trên 250 ứng dụng PHP, công cụ tìm được 106 SSRF thật với 15 false positive, trong đó 35 lỗi mới, 24 lỗi đã được cấp mã CVE. Đây là phần phát hiện có AI hỗ trợ cho SSRF.

### 3.6 PoC trên EShop

Không áp dụng: EShop không có điểm gửi request ra ngoài nào (xem mục 3.1).

### 3.7 Failure modes

1. **"Không có finding" có thể là "không có điểm gửi request" hoặc "công cụ không nhìn thấy điểm đó".** Trên EShop, nó có nghĩa là không có điểm nào, và nhóm biết điều đó chỉ vì đã kiểm code bằng tay.
2. **SAST bỏ sót những điểm gửi request mà nó không biết** (hàm bọc HTTP tự viết, thư viện bên thứ ba), và **DAST bỏ sót SSRF nếu không có callback ngoài luồng**, vì response thường trông bình thường.

---

## Tài liệu tham khảo

[1] OWASP Foundation, "OWASP Top 10:2025," https://top10.owasp.org/2025/ (trang A01, A06, A09; truy cập 23/10/2026).
[2] NIST, "National Vulnerability Database," các mục CVE-2025-6025, CVE-2022-30305, CVE-2025-57822, https://nvd.nist.gov/ (truy cập qua NVD API 2.0, 23/10/2026).
[3] A. Stafeev, T. Recktenwald, G. De Stefano, S. Khodayari, and G. Pellegrino, "YuraScanner: Leveraging LLMs for Task-driven Web App Scanning," in *Proc. NDSS*, 2025, doi: 10.14722/ndss.2025.240388.
[4] Y. Li *et al.*, "Go Static: Contextualized Logging Statement Generation," in *Proc. ACM Int. Conf. Foundations of Software Engineering (FSE)*, 2024.
[5] M. Wessels, S. Koch, G. Pellegrino, and M. Johns, "SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications," in *Proc. 33rd USENIX Security Symposium*, 2024.
[6] Y. Ji, T. Dai, Z. Zhou, Y. Tang, and J. He, "Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-Procedural Path-Sensitive Taint Analysis," in *Proc. ACM OOPSLA*, 2025, doi: 10.1145/3720488.
[7] A. M. Azahari and D. Balzarotti, "An Automated Approach to Reveal Missing Logs Around Sensitive Operations," *ACM Digital Threats: Research and Practice*, 2026, doi: 10.1145/3812653. (Tài liệu nền; tạp chí không được CORE xếp hạng.)
[8] G. Pellegrino and D. Balzarotti, "Toward Black-Box Detection of Logic Flaws in Web Applications," in *Proc. NDSS*, 2014. (Tài liệu nền; cũ hơn 5 năm.)
[9] F. Sun, L. Xu, and Z. Su, "Detecting Logic Vulnerabilities in E-Commerce Applications," in *Proc. NDSS*, 2014. (Tài liệu nền; cũ hơn 5 năm.)
[10] ICORE, "CORE Conference Portal," hạng CORE2023 của NDSS, USENIX Security, FSE, OOPSLA, https://portal.core.edu.au/conf-ranks/ (truy cập 23/10/2026).
