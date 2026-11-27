# Activity trên lớp: Quiz Kahoot (W10)

Người làm: Nguyễn Thị Ánh Ngọc (23120061). Quyết định chung của nhóm sau buổi demo nội bộ tối T2 23/11: Đổi activity trên lớp từ bản web (đã chuyển vào `archive/activity-web/`) sang quiz cho sôi động. Phiếu False-Positive Triage Sprint 12 thẻ vẫn giữ để tự luyện và làm bản in dự phòng.

- Link (công khai cho GV xem, có đáp án): https://create.kahoot.it/share/security/43a08384-61a2-4e6b-b9a7-868b06b177ce. Không gửi cho lớp trước buổi trình bày; lúc chơi thì lớp quét mã QR hoặc nhập mã PIN do Kahoot tạo.
- Cách chơi: Cá nhân, 8 câu, mỗi câu 20 giây, khoảng 5 phút cả phần vào phòng và công bố đáp án.
- Lời điều phối và thứ tự cắt khi trễ giờ: `slides/Kich_ban_thuyet_trinh.md` mục 5.6. Hướng dẫn cho người chơi: `activity/Activity_Worksheet.md` mục 0.

## 1. Tám câu trên lớp

| Câu | Mã trong bộ 25 câu | Nội dung | Đáp án | Ảnh chuẩn bị |
| --- | --- | --- | --- | --- |
| 1 | L2 | Hướng nào đọc mã nguồn mà không cần chạy app | SAST | |
| 2 | L5 | Đơn 1 đồng thuộc mục OWASP nào | A06 Insecure Design | |
| 3 | T1 | Ruleset OWASP của Semgrep đọc 50 file, không báo SQL injection | Ruleset có thể thiếu rule cho mẫu lỗi đó | `img/cau_semgrep_owasp.png` |
| 4 | T7 | AI kết luận không cần đăng nhập vẫn áp được mã | Gửi request thật không kèm token để kiểm | |
| 5 | P1 | ZAP: Mong 403, nhận 200 | Server cho user thường xem dữ liệu của admin | `img/zap_checkpoint_2_hang.png` |
| 6 | P10 | Cảnh báo CSRF, chỉ có ảnh cảnh báo | NEED MORE INFO | `img/cau_A_csrf_finding.png` |
| 7 | P4 | Vẫn cảnh báo CSRF đó, có thêm bằng chứng | FALSE POSITIVE | `img/cau_B_csrf_bang_chung.png` |
| 8 | P5 | Khóa viết cứng trong file test | REAL | `img/cau_C_khoa_jwt.png` |

Ba câu cuối dùng đúng 3 nhãn của activity (REAL, FALSE POSITIVE, NEED MORE INFO) cho cảnh báo thật của Semgrep trên EShop.

## 2. Cách làm và các lần sửa

1. Soạn bộ 25 câu (`Bo_cau_hoi_25_cau.md`): 8 câu lý thuyết, 7 câu về công cụ, 10 câu thực hành. Mỗi câu có 4 lựa chọn, đáp án, một câu giải thích, thời gian và nguồn trong slide hoặc kịch bản.
2. Ở bản đầu tiên, câu gắn nhãn ghi luôn chi tiết quyết định nhãn vào câu hỏi (vd "gửi token qua header, không dùng cookie", "giống hệt khóa server đang dùng"). Ngọc bác: Như vậy là mớm sẵn đáp án của nhóm, người chơi chỉ cần đọc chữ. Câu hỏi đổi sang chỉ hỏi, còn dữ kiện nằm trong ảnh bằng chứng để người chơi tự kết luận. Hai câu CSRF dùng cùng một cảnh báo: Có thêm bằng chứng thì nhãn đổi từ NEED MORE INFO sang FALSE POSITIVE.
3. Ảnh chụp đầu tiên là terminal nền đen, chữ nhỏ, khó thấy khi chiếu. Chụp lại từ output thật: Nền trắng, chữ to, gần tỉ lệ khung ảnh của Kahoot. 6 ảnh trong `img/` chỉ có code và output của EShop, không có MSSV hay token cá nhân. `img/cau_D_sql.png` dùng cho câu P3 của bộ 25 câu, không nằm trong 8 câu trên lớp.
4. Câu CSRF thêm một câu giải thích CSRF ngay trong câu hỏi, vì người chưa biết CSRF sẽ phải đoán.
5. Kahoot miễn phí không nhập được file: Nhập PDF đòi nâng cấp gói, không thấy chỗ nhập bảng tính. Ngọc nhập tay 8 câu và ảnh trên Kahoot.
6. Ngày 24/11 sửa `activity/README.md`, mục 0 của worksheet và đáp án, kịch bản mục 5.6 cho khớp 8 câu (PR #37).

## 3. Còn phải kiểm trước buổi 2/12

- Số người chơi tối đa trong một ván của gói Kahoot đang dùng (trang giá của Kahoot ghi giới hạn khác nhau theo loại tài khoản).
