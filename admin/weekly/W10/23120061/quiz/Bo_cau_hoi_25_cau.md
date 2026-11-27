# Bộ 25 câu hỏi quiz (ngân hàng câu hỏi)

Soạn 23/11/2026, sửa 24/11/2026, từ deck 46 slide trên `main` lúc đó (`2757453`) và `slides/Kich_ban_thuyet_trinh.md`. Số slide ở mục "Nguồn" là của deck 46 slide đó, không phải deck HTML hiện tại. 8 câu chơi trên lớp được chọn từ bộ này (xem `Quiz_Kahoot.md`). Ảnh kèm câu hỏi nằm trong `img/`.

Mã câu: L là lý thuyết, T là công cụ, P là thực hành (đọc kết quả, gắn nhãn, chọn cách sửa).

## 1. Lý thuyết

### L1. Tài khoản thường xem được danh sách user của admin. Nguyên lý nào bị vi phạm?

- A. Availability
- B. Authentication
- C. Authorization
- D. Non-repudiation

Đáp án: C

Giải thích: Server biết bạn là ai (đã đăng nhập) nhưng không kiểm bạn được làm gì.

Thời gian: 20 giây

Nguồn: Slide 6; lời mở đầu A01

### L2. Hướng kiểm thử nào đọc mã nguồn mà không cần chạy app?

- A. DAST
- B. SAST
- C. IAST
- D. Pentest

Đáp án: B

Giải thích: SAST kiểm tĩnh. DAST gửi request tới app đang chạy, IAST theo dõi từ bên trong app đang chạy.

Thời gian: 20 giây

Nguồn: Slide 7; lời phần Semgrep

### L3. Muốn biết thư viện đang dùng có lỗ hổng (CVE) đã công bố không, dùng hướng nào?

- A. SAST
- B. DAST
- C. IAST
- D. SCA

Đáp án: D

Giải thích: SCA kiểm thư viện bên thứ ba. Điểm mù của nó là lỗi trong code mình tự viết.

Thời gian: 20 giây

Nguồn: Slide 7

### L4. Chữ gõ ở ô tìm kiếm bị ghép thẳng vào câu SQL. Đây là mục OWASP nào?

- A. A05 Injection
- B. A06 Insecure Design
- C. A09 Logging and Alerting Failures
- D. A01 Broken Access Control

Đáp án: A

Giải thích: Input của người dùng bị chạy như một phần của lệnh.

Thời gian: 20 giây

Nguồn: Slide 2, 30; lời mở đầu A05

### L5. Server tin tổng tiền do trình duyệt gửi, trả 1 đồng vẫn đặt được đơn. Mục OWASP nào?

- A. A05 Injection
- B. A10 Mishandling of Exceptional Conditions
- C. A09 Logging and Alerting Failures
- D. A06 Insecure Design

Đáp án: D

Giải thích: Code chạy đúng như được viết, nhưng thiết kế thiếu quy tắc nghiệp vụ.

Thời gian: 20 giây

Nguồn: Slide 2, 30; lời mở đầu A06

### L6. Đăng nhập sai liên tục mà hệ thống không ghi lại dòng nào. Mục OWASP nào?

- A. A09 Logging and Alerting Failures
- B. A05 Injection
- C. A01 Broken Access Control
- D. A06 Insecure Design

Đáp án: A

Giải thích: Có sự kiện bảo mật mà không có log thì không ai biết đang bị tấn công.

Thời gian: 20 giây

Nguồn: Slide 2, 39; lời mở đầu A09

### L7. Trong OWASP Top 10:2025, SSRF nằm trong mục nào?

- A. A05 Injection
- B. A01 Broken Access Control
- C. A10 Mishandling of Exceptional Conditions
- D. Không còn trong danh sách

Đáp án: B

Giải thích: Từ bản 2025 SSRF được gộp vào A01.

Thời gian: 20 giây

Nguồn: Slide 2; lời mở đầu SSRF

### L8. Tool báo một chỗ, bạn chưa thấy đủ code để kết luận. Gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO

Đáp án: C

Giải thích: Ghi rõ còn thiếu gì rồi đi xem tiếp. Không đoán.

Thời gian: 20 giây

Nguồn: Slide 8

## 2. Tool

### T1. Ruleset OWASP của Semgrep đọc 50 file, không báo SQL injection. Kết luận nào đúng?

- A. App không có SQL injection
- B. Semgrep đã bỏ sót file khi quét
- C. Ruleset có thể thiếu rule cho mẫu lỗi đó
- D. Phải bật app lên rồi quét lại mới thấy được lỗi

Đáp án: C

Giải thích: 0 finding không có nghĩa là 0 lỗi. EShop có SQL injection ở `server.js:144` mà ruleset OWASP không báo.

Thời gian: 30 giây

Nguồn: Slide 12, 14; lời phần Semgrep

Ảnh kèm câu hỏi: `cau_semgrep_owasp.png`

### T2. Vì sao nhóm tự viết thêm rule cho Semgrep?

- A. Vì Semgrep không có sẵn rule nào cho JavaScript
- B. Vì ruleset OWASP bỏ sót lỗi injection của EShop
- C. Vì rule tự viết quét được cả app đang chạy
- D. Vì rule có sẵn phải trả tiền

Đáp án: B

Giải thích: Trong 13 ruleset công khai nhóm chạy, chỉ ruleset cho Express bắt được SQL injection.

Thời gian: 20 giây

Nguồn: Slide 13, 14; lời phần Semgrep

### T3. Quét baseline của ZAP làm gì?

- A. Dò địa chỉ và xem response, không gửi tấn công
- B. Đọc mã nguồn backend để tìm lỗi
- C. Đăng nhập lần lượt bằng mọi vai trò rồi so kết quả
- D. Gửi SQL injection vào mọi ô nhập

Đáp án: A

Giải thích: Baseline không đăng nhập và không gửi dữ liệu tấn công, nên bỏ sót cả 5 lỗi phân quyền.

Thời gian: 20 giây

Nguồn: Slide 17, 18; lời phần ZAP

### T4. Trong plan ZAP, dòng responseCode: 403 nghĩa là gì?

- A. Server hiện đang trả mã 403
- B. ZAP bỏ qua request này
- C. ZAP tự chặn request này lại
- D. Server an toàn phải trả mã 403

Đáp án: D

Giải thích: Đó là checkpoint: Câu trả lời đúng do mình ghi sẵn. Mã thật khác đi thì ZAP báo.

Thời gian: 20 giây

Nguồn: Slide 19; lời phần ZAP

### T5. Vì sao Semgrep và ZAP baseline đều không thấy lỗi đơn hàng 1 đồng?

- A. Vì quét chưa đủ lâu
- B. Vì dữ liệu đơn hàng được mã hóa khi gửi đi
- C. Vì hai tool không biết quy tắc nghiệp vụ
- D. Vì lỗi chỉ nằm trên giao diện

Đáp án: C

Giải thích: Không tool nào biết server phải tự tính tổng tiền. Phải đặt yêu cầu cạnh code mà đọc.

Thời gian: 20 giây

Nguồn: Slide 10, 20, 42; lời tổng kết

### T6. Muốn AI tìm lỗi mã giảm giá như nhóm đã demo, cần đưa cho AI cái gì?

- A. Yêu cầu và đoạn code xử lý mã giảm giá
- B. Chỉ report của ZAP
- C. Chỉ tên file cần kiểm
- D. Tài khoản admin để AI tự đăng nhập vào EShop

Đáp án: A

Giải thích: AI đối chiếu code với yêu cầu viết sẵn. Thiếu một trong hai thì AI bỏ sót.

Thời gian: 20 giây

Nguồn: Slide 25; lời phần AI

### T7. AI kết luận: Mã giảm giá áp được mà không cần đăng nhập. Làm gì tiếp?

- A. Báo lỗi luôn vì AI đã trích đúng dòng code
- B. Hỏi thêm một AI khác, hai AI đồng ý là đủ
- C. Bỏ qua vì AI hay nói sai
- D. Gửi request thật không kèm token để kiểm

Đáp án: D

Giải thích: Kết luận của AI là giả thuyết cho tới khi kiểm bằng request thật.

Thời gian: 20 giây

Nguồn: Slide 22, 26; lời phần AI

## 3. Thực hành: Đọc kết quả, gắn nhãn, chọn cách sửa

### P1. ZAP gọi API admin bằng token của user thường, kết quả như trong ảnh. Nghĩa là gì?

- A. Server đã chặn đúng
- B. Server cho user thường xem dữ liệu của admin
- C. Token của user đã hết hạn
- D. ZAP gọi sai địa chỉ nên kết quả không dùng được

Đáp án: B

Giải thích: Mong server từ chối (403) nhưng server trả dữ liệu (200): Lỗi phân quyền A01.

Thời gian: 20 giây

Nguồn: Slide 19, 35; lời phần ZAP

Ảnh kèm câu hỏi: `zap_checkpoint_2_hang.png`

### P2. Gửi checkout với tổng tiền 1, đơn được lưu với tổng tiền 1. Cách sửa đúng?

- A. Ẩn ô tổng tiền trên giao diện
- B. Kiểm tổng tiền bằng JavaScript ở trình duyệt
- C. Server tự tính tổng tiền từ giá trong database
- D. Bắt người dùng đăng nhập lại trước khi thanh toán

Đáp án: C

Giải thích: Mọi kiểm tra ở trình duyệt đều bị bỏ qua khi gửi thẳng request.

Thời gian: 30 giây

Nguồn: Slide 38

Ảnh kèm câu hỏi: `a06_order_stored.png`

### P3. Semgrep báo SQL injection ở ô tìm kiếm sản phẩm. Xem ảnh, gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO

Đáp án: A

Giải thích: Đủ đường đi từ input tới câu SQL, PoC đã lấy được mật khẩu admin. Thẻ C02 của bài triage.

Thời gian: 20 giây

Nguồn: Slide 13, 32; đáp án thẻ C02; server.js:142, 144

Ảnh kèm câu hỏi: `cau_D_sql.png`

### P4. Vẫn cảnh báo CSRF đó, giờ có thêm bằng chứng trong ảnh. Gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO

Đáp án: B

Giải thích: CSRF cần trình duyệt tự gửi cookie. EShop gửi token qua header, tìm cookie trong code: 0 dòng. Thẻ C03 của bài triage.

Thời gian: 30 giây

Nguồn: Slide 14; đáp án thẻ C03; AuthContext.jsx:12

Ảnh kèm câu hỏi: `cau_B_csrf_bang_chung.png`

### P5. Semgrep báo khóa viết cứng trong test_profile.js (file test). Xem ảnh, gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO

Đáp án: A

Giải thích: Khóa trong file test giống hệt khóa server đang dùng ở server.js:9, ai đọc được cũng giả được token. Thẻ C04 của bài triage.

Thời gian: 30 giây

Nguồn: Đáp án thẻ C04; test_profile.js:4, server.js:9, 51, 105

Ảnh kèm câu hỏi: `cau_C_khoa_jwt.png`

### P6. 3 finding cùng báo một khóa JWT viết cứng, ở 3 chỗ dùng khóa đó. Có mấy lỗi gốc?

- A. 3 lỗi
- B. 1 lỗi
- C. 0 lỗi
- D. 6 lỗi

Đáp án: B

Giải thích: Số finding không phải số lỗi. Gộp theo gốc lỗi trước khi đếm.

Thời gian: 20 giây

Nguồn: Slide 12, 14; lời phần Semgrep

Ảnh kèm câu hỏi: `semgrep_owasp_summary.png`

### P10. CSRF: Trang lạ lợi dụng cookie đăng nhập của bạn để gửi request. Chỉ với cảnh báo trong ảnh, gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO

Đáp án: C

Giải thích: Chưa biết app đăng nhập bằng cookie hay header, nên chưa kết luận được. Thẻ C03 của bài triage.

Thời gian: 30 giây

Nguồn: Slide 8, 14; đáp án thẻ C03 (chấp nhận NMI)

Ảnh kèm câu hỏi: `cau_A_csrf_finding.png`

### P7. Gõ một dấu nháy vào ô tìm kiếm, trang hiện SQLITE_ERROR. Điều này cho thấy gì?

- A. Server đã chặn được tấn công
- B. Chỉ là lỗi hiển thị, có thể bỏ qua
- C. Đã lấy được toàn bộ mật khẩu trong database
- D. Lộ lỗi database, và nghi có SQL injection

Đáp án: D

Giải thích: Lộ lỗi là A10. Dấu nháy làm hỏng câu SQL là manh mối SQL injection, cần PoC để xác nhận.

Thời gian: 30 giây

Nguồn: Slide 33

### P8. Đơn số 1 là của admin. User test gọi xem đơn này và nhận mã 200. Kết luận?

- A. User test đọc được đơn của người khác
- B. Đúng, vì user test đã đăng nhập hợp lệ rồi
- C. Đơn số 1 không tồn tại
- D. Đơn đã được chuyển sang cho user test

Đáp án: A

Giải thích: Phải là 404. Đăng nhập rồi không có nghĩa được xem đơn của người khác (BOLA, thuộc A01).

Thời gian: 30 giây

Nguồn: Lời phần ZAP (file CSV)

### P9. Mã giảm giá cho đơn từ 300.000 trở lên. Đơn đúng 300.000 bị từ chối. Code sai ở đâu?

- A. Dùng >= thay vì >
- B. Dùng < thay vì <=
- C. Dùng > thay vì >=
- D. Dùng = thay vì ==

Đáp án: C

Giải thích: Yêu cầu là lớn hơn hoặc bằng, code viết lớn hơn. Giá trị biên là nơi lỗi này lộ ra.

Thời gian: 30 giây

Nguồn: Slide 25, 26; lời phần AI

Ảnh kèm câu hỏi: `a06_coupon_threshold.png`
