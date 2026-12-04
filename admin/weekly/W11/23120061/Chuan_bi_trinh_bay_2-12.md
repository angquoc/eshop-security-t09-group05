# Chuẩn bị và trình bày trên lớp (1/12 đến 2/12/2026)

## 1. Rút đường đi chính còn 38 slide (tối 1/12, PR #50)

Khi trình bày, phím `M` chỉ đi qua các slide chính. Deck vẫn đủ 98 slide, slide chi tiết vẫn xem được bằng phím mũi tên ngoài chế độ `M`. Danh sách bỏ và thêm do mình chọn, qua 2 lượt:

| Lượt | Mình yêu cầu |
| --- | --- |
| 1 | Bỏ 8, 9, 12, 15; thêm 16, 37, 38; bỏ các slide giới hạn và best practice cuối mỗi chương. Khi AI hỏi lại, mình giữ 15 và 90. Ra 42 slide |
| 2 | Thêm 64; bỏ 84 đến 89 |

Kết quả:
- Bỏ khỏi đường chính: 8, 9 (so sánh SAST, DAST, AI và ví dụ), 12 (phân vai), 36, 63, 82 (giới hạn và best practice từng chương), 84 đến 87 (A10, A09, SSRF), 89 (chọn công cụ theo loại lỗi).
- Thêm vào: 16, 37, 64 (trang mở đầu ba chương), 38 (khái niệm lỗi phân quyền).
- Đường chính: 1 đến 7, 10, 11, 13, 14, 16 đến 18, 22 đến 25, 28, 33, 37 đến 39, 45, 49, 51, 61, 64 đến 66, 69, 72 đến 74, 83, 90, 92, 93.
- Kiểm bằng Chrome chạy ẩn: Bấm `M` rồi mũi tên phải đi đúng 38 slide này.
- PDF, PPTX không cần xuất lại vì script xuất không đọc class `main`.

Mô tả PR lúc mở có câu lý do "45 slide thì lố 30 phút" do AI tự suy ra, chưa kiểm; AI tự phát hiện và bỏ câu đó trên GitHub.

## 2. Tập phần live skill (sáng 2/12)

Kế hoạch của mình: Không chạy lại skill trên lớp, vì câu trả lời của Claude đã lưu, chỉ mở lên cho lớp xem. Trên terminal chỉ chạy 3 bước: Chạy ca kiểm FR-09 ra 1 đạt, 5 không đạt; áp bản sửa; chạy lại ra đạt hết.

Lúc tập gặp 3 lỗi, AI tìm nguyên nhân:

| Lúc | Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- | --- |
| 09:58 | Ca kiểm không ra 1 đạt, 5 không đạt | Backend EShop ở cổng 3000 đang tắt; 6 ca đều "không kết luận" | Bật backend. AI chạy lại hai lần liền: Cả hai lần ra `1 đạt, 5 không đạt` |
| 10:04 | Áp bản sửa bằng lệnh skill gợi ý, chạy lại vẫn 1 đạt, 5 không đạt | Lệnh `git apply` sửa code trong `skill_test`, còn server đang chạy là bản trong `DA` chưa sửa | Dùng lệnh dự phòng: Bản sửa áp vào bản sao ở cổng 3001, chạy lại ra `6 đạt, 0 không đạt` |
| 10:21 | `ap_ban_sua.cmd` báo "patch does not apply" | Code trong `skill_test` đã bị áp bản sửa từ lần tập trước | Trả `server.js` về bản gốc (so khớp với bản trong `DA`), chạy lại ra `6 đạt` |

Sau mỗi lần tập, AI trả `skill_test/eshop/backend/server.js` về bản gốc (lần cuối 10:46), để lúc lên lớp ca kiểm đầu tiên vẫn ra 1 đạt, 5 không đạt. Lệnh demo dùng file ca kiểm `skill_test/poc/FR-09.json` và bản sửa `skill_test/sua/FR-09.diff` có sẵn, nên phần chuẩn bị không được xóa hai file này.

Mình hỏi lại AI 2 chỗ trước khi làm theo:
- Vì sao phải đặt `NODE_PATH` khi bật server trong `skill_test`. AI giải thích: Chỉ mượn thư viện của `DA`, code vẫn là của `skill_test`; không có thì server không lên.
- Lưu bản gốc `server_goc.js` để làm gì. Vì mình không chạy lại skill, AI rút lại còn 2 việc: Trả `server.js` về bản gốc trước mỗi lần chạy, và không xóa file ca kiểm, bản sửa skill đã tạo.

12:20: Kiểm máy đã có Semgrep chưa. Semgrep chạy qua Docker, image `semgrep/semgrep:1.180.0` có sẵn, `semgrep --version` ra `1.180.0`; lệnh dùng `p/owasp-top-ten` nên máy cần có mạng.

## 3. Trình bày (T4 2/12)

Cả nhóm trình bày trên lớp với deck 98 slide, đi theo đường chính 38 slide. Phân phần:
- Ngọc: Lý thuyết, AI (có live skill), activity (quiz Kahoot).
- An: Semgrep.
- Hương: ZAP.
