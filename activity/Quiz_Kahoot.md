# Quiz Kahoot trên lớp: Câu hỏi và đáp án

Activity trên lớp của Group05 trong buổi trình bày 2/12/2026: Chơi cá nhân trên Kahoot, 8 câu, mỗi câu 20 giây, khoảng 5 phút. Ba câu cuối dùng đúng 3 nhãn của bài False-Positive Triage Sprint (REAL, FALSE POSITIVE, NEED MORE INFO) cho cảnh báo thật của Semgrep trên EShop, thêm lựa chọn "Không nhãn nào đúng".

Đề và đáp án chép từ bộ câu hỏi trên Kahoot (có đáp án): https://create.kahoot.it/share/security/43a08384-61a2-4e6b-b9a7-868b06b177ce

Phiếu triage 12 thẻ (`Activity_Worksheet.md`) là bài tập đề T09 yêu cầu, dùng để tự luyện và làm bản in dự phòng khi Kahoot lỗi.

## Câu 1. Hướng kiểm thử nào đọc mã nguồn mà không cần chạy app?

- A. DAST
- B. SAST
- C. IAST
- D. Pentest

Đáp án: B

Giải thích: SAST kiểm tĩnh. DAST gửi request tới app đang chạy, IAST theo dõi từ bên trong app đang chạy.

## Câu 2. Server tin tổng tiền do trình duyệt gửi, trả 1 đồng vẫn đặt được đơn. Thuộc mục OWASP nào?

- A. A05 Injection
- B. A10 Mishandling of Exceptional Conditions
- C. A09 Logging and Alerting Failures
- D. A06 Insecure Design

Đáp án: D

Giải thích: Code chạy đúng như được viết, nhưng thiết kế thiếu quy tắc nghiệp vụ.

## Câu 3. Ruleset OWASP của Semgrep đọc 50 file, không báo SQL injection. Kết luận nào sau đây là đúng?

- A. App không có SQL injection
- B. Semgrep đã bỏ sót file khi quét
- C. Ruleset có thể thiếu rule cho mẫu lỗi đó
- D. Phải bật app lên rồi quét lại mới thấy được lỗi

Đáp án: C

Giải thích: 0 finding không có nghĩa là 0 lỗi. EShop có SQL injection ở `server.js:144` mà ruleset OWASP không báo.

![Ảnh kèm câu 3](img/quiz/cau_semgrep_owasp.png)

## Câu 4. AI kết luận: Mã giảm giá áp được mà không cần đăng nhập. Chúng ta cần làm gì tiếp theo?

- A. Báo lỗi vì AI đã trích đúng dòng code
- B. Hỏi thêm một AI khác, hai AI đồng ý là đủ
- C. Bỏ qua vì AI hay nói sai
- D. Gửi request thật không kèm token để kiểm

Đáp án: D

Giải thích: Kết luận của AI là giả thuyết cho tới khi kiểm bằng request thật.

## Câu 5. ZAP gọi API admin bằng token user thường: Expected 403, Received 200. Nghĩa là gì?

- A. Server đã chặn đúng
- B. Server cho user thường xem dữ liệu của admin
- C. Token của user đã hết hạn
- D. ZAP gọi sai địa chỉ nên kết quả không dùng được

Đáp án: B

Giải thích: Mong server từ chối (403) nhưng server trả dữ liệu (200): Lỗi phân quyền A01.

![Ảnh kèm câu 5](img/quiz/zap_checkpoint_2_hang.png)

## Câu 6. CSRF: Trang lạ lợi dụng cookie đăng nhập của bạn để gửi request. Chỉ với cảnh báo trong ảnh, gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO
- D. Không nhãn nào đúng

Đáp án: C

Giải thích: Chưa biết app đăng nhập bằng cookie hay header, nên chưa kết luận được. Thẻ C03 của phiếu triage.

![Ảnh kèm câu 6](img/quiz/cau_A_csrf_finding.png)

## Câu 7. Vẫn cảnh báo CSRF đó, giờ có thêm bằng chứng trong ảnh. Gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO
- D. Không nhãn nào đúng

Đáp án: B

Giải thích: CSRF cần trình duyệt tự gửi cookie. EShop gửi token qua header, tìm cookie trong code: 0 dòng. Thẻ C03 của phiếu triage.

![Ảnh kèm câu 7](img/quiz/cau_B_csrf_bang_chung.png)

## Câu 8. Semgrep báo khóa viết cứng trong test_profile.js (file test). Dựa vào ảnh, gắn nhãn gì?

- A. REAL
- B. FALSE POSITIVE
- C. NEED MORE INFO
- D. Không nhãn nào đúng

Đáp án: A

Giải thích: Khóa trong file test giống hệt khóa server đang dùng ở server.js:9, ai đọc được cũng giả được token. Thẻ C04 của phiếu triage.

![Ảnh kèm câu 8](img/quiz/cau_C_khoa_jwt.png)
