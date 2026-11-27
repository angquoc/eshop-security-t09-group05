# Trình bày thử với GVTH và deck dự phòng (W10)

Người làm: Nguyễn Thị Ánh Ngọc (23120061), điều phối. Ghi lại cách nhóm book buổi trình bày thử, lý do làm deck dự phòng, góp ý của GVTH và kế hoạch sửa.

## 1. Book lịch trình bày thử

| Ngày | Việc |
| --- | --- |
| T2 23/11 | Nhóm demo nội bộ (tập dượt lần 1) |
| T3 24/11 | Đăng ký slot 08:00 thứ Sáu 27/11 (Google Meet) trên sheet lịch hẹn của GVTH; gửi thư báo slot đã đăng ký, kèm slide, và các buổi tối nhóm có thể gặp nếu GVTH cấn lịch |
| T4 25/11 | Ngọc chốt: Book GVTH xong, sửa theo góp ý rồi mới đẩy Moodle |
| T5 26/11 | GVTH trả lời hẹn 9h thứ Sáu 27/11. Nhóm trả lời trong cùng chuỗi thư: Xác nhận lịch, báo tình hình nhóm T09 kia, gửi deck dự phòng, xin góp ý nên trình bày bản nào và chia thời lượng ra sao |
| T6 27/11, 9h | Cả nhóm trình bày thử với GVTH |

## 2. Vì sao có deck dự phòng

- Chủ đề T09 có hai nhóm. Lúc đầu chia: Nhóm kia trình bày phần lý thuyết chung và demo 5 lỗ hổng; Group05 demo 5 lỗ hổng còn lại và tổ chức activity.
- Tới 26/11 nhóm vẫn chưa liên lạc được với nhóm kia để thống nhất phần lý thuyết chung.
- Để buổi 2/12 vẫn đủ nội dung, Ngọc làm thêm deck dự phòng có đủ lý thuyết; deck chính giữ nguyên.

Deck dự phòng (`slides/Seminar_Slides_backup_vi.html`, `.pdf`, `.pptx`, 91 slide, PR #41):

- Bìa, mục lục, 12 slide lý thuyết: Kiểm thử bảo mật là gì, OWASP Top 10, công cụ và cách cài, năm bước kiểm thử bảo mật một ứng dụng web. Sau đó là deck chính, bỏ các slide đã trùng với phần lý thuyết.
- Lý thuyết đan xen ví dụ: Nói tới khái niệm nào thì lấy ví dụ trên EShop ngay khi cần.
- Nguồn lý thuyết: Bài giảng S11.1, playlist bài giảng S17, trang OWASP Top 10:2025. Số liệu EShop chỉ lấy từ deck chính, User_Guide và code đã kiểm.
- Không đưa chuỗi tấn công SQL injection, lấy khóa JWT, giả token của playlist S17 vào, vì phần khóa và token thuộc nhóm T09 kia và nhóm chưa chạy thử chuỗi này trên EShop của mình.
- HTML và PPTX trong repo không có lời thoại (để gửi GV và lớp). Bản có thoại chỉ để trên máy người trình bày.
- Bộ xuất HTML sang PDF, PPTX: `slides/tools/export_deck.js`.

## 3. Góp ý của GVTH (27/11)

Chung cho cả deck:

- Slide dài, khó hiểu, trình bày lộn thứ tự.
- Mỗi lỗi phải nêu định nghĩa lỗi đó là gì.
- Quy trình phải bắt đầu từ việc tester cần output như thế nào thì mới có ích.
- Thêm hình chụp khi cần; bớt chữ do AI soạn.

Phần lý thuyết (của Ngọc):

- Nội dung ổn.
- Thuật ngữ (vd XSS) để tiếng Anh cho dễ hiểu, dễ tra.
- Nguồn trích P1, P2 phải ghi tên bài báo đầy đủ ngay dưới slide; chỉ liệt kê ở cuối deck thì người nghe khó theo dõi.

Phần Injection: Góp ý từng slide ở `../23120017.md`.

## 4. Kế hoạch sửa

| Việc | Ai | Hạn |
| --- | --- | --- |
| Sửa slide phần mình theo góp ý | Mỗi người phần mình (Ngọc: Lý thuyết, AI; An: Injection; Hương: ZAP, A01) | Trước sáng CN 29/11 |
| Gửi lại slide đã sửa cho GVTH | Ngọc | Sáng CN 29/11 |
| Đẩy Moodle, gửi slide cho GV | Ngọc | Sau khi sửa xong |
| Trình bày | Cả nhóm | T4 2/12 |
