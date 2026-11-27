# Chạy thử 4 skill AI (25/11/2026)

Người làm: Nguyễn Thị Ánh Ngọc (23120061). Skill nằm ở `scripts/skills/` (PR #40), cách cài và chạy ở `scripts/skills/README.md`. Mỗi skill đóng gói một prompt của nhóm (`scripts/ai_prompt_template.md`) để người khác gọi lại được bằng một lệnh, thay cho việc tự dán code vào prompt:

| Skill | Prompt gốc | Việc |
| --- | --- | --- |
| `/phan-loai-canh-bao` | Prompt A | Gán nhãn REAL, FALSE POSITIVE, NEED MORE INFO cho cảnh báo của Semgrep, ZAP; gom cảnh báo cùng gốc lỗi |
| `/doi-chieu-yeu-cau` | Prompt D | Đối chiếu một yêu cầu nghiệp vụ (FR) với code, kết luận Sai, Một phần, Đúng, Chưa đủ thông tin, mỗi kết luận trích dòng code |
| `/viet-poc` | Prompt B | Viết ca kiểm (PoC) dạng JSON từ kết luận Sai; người chạy bằng `chay_poc.py` |
| `/de-xuat-sua` | Prompt C | Đề xuất bản sửa dạng diff từ các ca kiểm không đạt |

## 1. Cách thử

- Thư mục thử riêng trên máy, chỉ có mã nguồn EShop và skill, không có danh sách lỗi của nhóm, để AI không đọc được đáp án.
- Mỗi lượt là một phiên Claude Code mới.
- Kết luận "Sai" được kiểm bằng request thật trên bản sao EShop ở cổng riêng (3999, database mới), không đụng EShop đang dùng để demo.
- Bản sửa được áp vào một bản sao khác rồi chạy lại đúng các ca kiểm cũ.

## 2. Kết quả

Lượt thử đầu, đối chiếu yêu cầu:

| Yêu cầu | Số lượt | Thời gian | Skill thấy |
| --- | --- | --- | --- |
| FR-09 mã giảm giá | 4 | 35 đến 48 giây | Lượt nào cũng đủ #39 đến #42, và thấy cả #38 (đơn 1 đồng) |
| FR-08 thanh toán | 1 | 33 giây | #38, giỏ hàng không được xóa sau thanh toán |
| FR-10 trạng thái đơn | 1 | 35 giây | #44; đơn đã hủy vẫn chuyển thành đã giao; user thường đổi được trạng thái đơn |
| FR-19 quản lý user | 1 | 30 giây | #43, thiếu kiểm quyền admin |
| Lọc yêu cầu (không đưa mã FR) | 1 | 10 giây | Bảng yêu cầu theo 3 dạng (giá trị, giới hạn, trình tự), đề xuất FR-08, FR-09, FR-10 |

- Ở bản skill cuối (5 lượt đối chiếu), cả 50 trích dẫn code trong phần kết luận khớp nguyên văn `server.js`.
- Các kết luận "Sai" đều đúng khi gửi request thật, kể cả #43 và #44 mà trước đó nhóm mới chỉ đọc code.

Chạy đủ luồng của phần demo AI (Lỗ hổng 3 trong deck):

| Bước | Skill | Kết quả | Thời gian |
| --- | --- | --- | --- |
| Phân loại 13 cảnh báo Semgrep | `/phan-loai-canh-bao` | 2 lượt, 11/11 nhãn khớp | 37 đến 38 giây |
| Đối chiếu FR-09 | `/doi-chieu-yeu-cau` | 5 lượt ra cùng nhãn: #38, #39, #40, #41 | 36 đến 44 giây |
| Đối chiếu FR-08 | `/doi-chieu-yeu-cau` | #38 và giỏ không được xóa | 32 giây |
| Viết và chạy ca kiểm FR-09 | `/viet-poc` | 2 lượt cuối: Bản lỗi 1 đạt (ca đối chứng), 5 không đạt; bản sửa 6/6 đạt | 42 đến 43 giây |
| Đề xuất bản sửa | `/de-xuat-sua` | Bản sửa FR-09, FR-08 áp được, mọi ca kiểm của chúng chuyển sang đạt | 55 và 81 giây |

Sau khi bỏ các câu chỉ dành cho seminar khỏi skill (để người khác dùng được), chạy lại: `/doi-chieu-yeu-cau FR-09` 2 lượt, nhãn như cũ (37 và 46 giây); `/phan-loai-canh-bao` 11/11 nhãn khớp (35 giây); `/viet-poc FR-09` 2 lượt, 5 ca không đạt trên bản lỗi, 6/6 đạt trên bản sửa (41 và 46 giây).

## 3. Giới hạn

- Skill được sửa nhiều lần theo kết quả trên FR-09, nên FR-09 không còn là phép thử khách quan. FR-18 để dành, chưa chạy.
- Nhãn chưa hoàn toàn ổn định: Quy tắc ngưỡng 300.000 có lượt ghi "Sai", có lượt "Một phần"; số quy tắc đếm ra là 8 hoặc 9. Khi trình bày chỉ nêu lỗi, không nêu số đếm.
- Giữa chừng `/viet-poc` từng báo "không đạt" oan trên bản đã sửa; đã sửa skill và thử lại. Một lần ca đối chứng báo "không kết luận", chạy lại 4 lượt đều đạt, chưa rõ nguyên nhân (có thể do server vừa bật).
- AI chạy trên một app đã biết lỗi; chưa chứng minh được skill tìm ra lỗi trên app lạ.
- Bản sửa chưa kiểm trên giao diện web, mobile; skill tự cảnh báo app mobile sẽ nhận 401.
- Các lỗi #44 (trình tự) và "giỏ không được xóa" nhóm đã ghi từ trước, không phải phát hiện mới.

## 4. File trong folder này

| File | Là gì |
| --- | --- |
| `1_phan_loai_13_canh_bao.md` | Output của `/phan-loai-canh-bao` trên 13 cảnh báo Semgrep, lượt lúc 01:52 25/11 (trước bản skill cuối; bản quay video gom còn 3 gốc lỗi) |
| `2_doi_chieu_FR-09.md` | Output của `/doi-chieu-yeu-cau FR-09`, cùng lượt 01:52 25/11 |
| `3_ca_kiem_FR-09.json` | 6 ca kiểm do `/viet-poc` viết, lượt quay video 12:11 25/11 |
| `4_ban_sua_FR-09.diff` | Bản sửa do `/de-xuat-sua` viết từ các ca trên, lượt quay video 12:15 25/11 |

Kết quả chạy 6 ca kiểm của lượt quay video (bản lỗi 1 đạt, 5 không đạt; bản sửa 6 đạt, 0 không đạt) có trong video `ai_07_skills_sub.mp4`, mốc 4:18 và 5:35 (`../Video_AI_timeline.md`).
