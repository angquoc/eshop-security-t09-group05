# Weekly Report: Group05, tuần thực hành 09

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Tuần báo cáo:** Thứ Bảy 14/11 đến thứ Sáu 20/11/2026. Lớp nghỉ tuần này.
- **Giai đoạn:** Hoàn thiện bản cuối 100% (W06 đến W12): Chuẩn bị buổi demo nội bộ CN 22/11. Lịch lùi 1 tuần: Moodle T5 26/11, trình bày T4 2/12, S8 T4 9/12, bản cuối T6 11/12.

## 1. Thành viên và phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP + dựng video |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối + slide + activity |

## 2. Công việc đã làm trong tuần

### Cả nhóm: Quyết định trong tuần (Ngọc chốt 20/11)
- Lớp nghỉ tuần này nên lịch lùi 1 tuần (`admin/Roadmap_W06-W12.md`, `admin/Yeu_cau_mon_hoc.md` mục 7). Nhóm vẫn làm: Việc chuẩn bị cho buổi demo nội bộ CN 22/11 làm trong T6 20/11; phần hoàn thiện (video, đối chiếu WSTG) làm T2 23/11 – T4 25/11. T2 23/11 – T3 24/11 book lịch trình bày thử với GVTH, ngày thử do GVTH xếp.
- Chia lại 15 phút trình bày: Mở đầu + demo khoảng 9 phút, tổng kết khoảng 30 giây, activity khoảng 5 phút, Q&A khoảng 30 giây. Tổng kết đặt trước activity.
- Activity làm thành trang web có bảng xếp hạng chung (chơi theo nhóm hay cá nhân đều được); bản 25 phút tự luyện vẫn là worksheet md.

### An (23120017): Rà User_Guide phần Semgrep, A05, A10
- Rà User_Guide §2.2, §3.1, §4.2, §4.5.1, §4.5.3 với deck 46 slide, `scripts/`, `server.js` và lần chạy lại 13/11 (`23120017/user-guide-review.md`). Con số khớp slide; 7 chỗ đã sửa: Lệnh Docker và đoạn kiểm rule (`semgrep --test` 2/2, 1/1; `--error` exit 1) ở §4.2, lệnh grep thủ công ở §4.5.1 và §4.5.3, câu sai về dòng 390–391, lệnh mẫu §2.2 quét đúng 3 thư mục, thời gian quét thật (2m28s, 3m12s) ở §3.1.
- Rà kịch bản video trên `main`: Góp ý W08 chưa được áp dụng; gửi lại Hương, Ngọc 3 ý cần chốt trước CN 22/11 (chỉ chạy live custom rule vì mỗi lệnh quét 2,5–3 phút; bỏ chữ "vài giây" trong lời đọc; chốt Data-driven và Checkpoint của Semgrep).
- Commit: `8bb2d55`, `10098c0`, `27cc8d4`, `5007407`, `52b8315` (PR #30).

### Hương (23120046): Rà User_Guide phần ZAP, A01
- Rà User_Guide §2.3, §3.2, §4.3, §4.5.2 với chương OWASP ZAP và 3 slide A01 (`23120046/user-guide-review.md`). Lệnh, con số và 3 failure mode khớp slide; 4 chỗ đã sửa: 10 dòng route admin của lỗi #1, cú pháp `run_a01.sh` có thư mục output, số loại alert và ngày quét (giờ VN, giờ UTC) ở §3.2, ghi chú Git Bash ở §2.3 (ghi rõ chưa chạy thử trên Windows).
- Commit: `e292950`, `ca45271`, `38e0297` (PR #29).

### Ngọc (23120061): Lịch, activity web, điều phối
- Lùi lịch W09 đến W12 và chia lại 15 phút: Roadmap, file yêu cầu (`1552a03`, `4611bfd` trên `main`); README, kịch bản thuyết trình (`6bd3333`, `8f68f5f`, `34db3a3`, PR #31, Ngọc merge `be0a47e`).
- Activity bản web `activity/web/` (`10dad90`, `6ecf169`, PR #32, Ngọc merge `f6ef10f`): Trang sinh từ worksheet và đáp án; 5 phút, từng thẻ theo thứ tự ưu tiên, bước cuối "Tìm lỗi trùng"; nộp xong mới thấy điểm, hạng và đáp án; bảng xếp hạng chung qua Google Sheet + Apps Script (đáp án chỉ nằm trong script); server chạy thử trên máy. Kiểm trên server giả lập chạy đúng file Apps Script và bằng trình duyệt tự bấm; chưa deploy Apps Script thật. Mục 0 của worksheet và đáp án viết lại theo cách chơi trên web, giữ bản in làm dự phòng.
- Rà PR #29, #30 (chạy lại các lệnh grep và số dòng được trích, khớp), merge (`13d7e77`, `5bdc557`); gộp weekly W09.

## 3. Sản phẩm (trong repo)

- User_Guide: `report/User_Guide.md` (các mục của An, Hương đã sửa cho khớp deck; PDF chưa xuất lại).
- Activity: `activity/web/`, `activity/Activity_Worksheet.md`, `activity/Activity_Answer_Key.md`.
- Slide: Deck bản cuối 46 slide EN + VI (`slides/Seminar_Slides_final*`, nguồn `slides/deck/`, làm xong 13/11); tuần này chưa sửa. Góp ý đã có sẵn để sửa: An 8 ý (1 ý nên sửa), Hương 7 ý (3 ý nên sửa), trong `admin/weekly/W08/23120017/gop_y_slide.md` và `admin/weekly/W08/23120046/slide-review.md`.
- Kịch bản thuyết trình: `slides/Kich_ban_thuyet_trinh.md`, dàn ý có từ 6/11 (khung thời gian, phân vai, dàn ý 7 phần với ý chính, thao tác, dự phòng; thứ tự cắt khi trễ giờ); tuần này cập nhật lịch, chia lại 15 phút và đặt tổng kết trước activity. Còn viết bản đủ (lời nói từng câu, lệnh dán sẵn).
- Kế hoạch và yêu cầu: `admin/Roadmap_W06-W12.md`, `admin/Yeu_cau_mon_hoc.md`.
- Minh chứng của thành viên: `23120017/`, `23120046/` (bài rà User_Guide), `23120061/` (ảnh chụp activity bản web; ảnh bảng xếp hạng dùng bài nộp thử, không phải kết quả của lớp).
- Ghi chú tuần + log AI: `23120017.md`, `23120046.md`, `23120061.md` và các file `_prompt_log.md` đi kèm.

## 4. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: `Git_Commit_Log_Total.md` (mục 2 là commit của tuần này).
- PR đã merge trong tuần: #29 (`huong/w09`), #30 (`an/w09`), #31 (`ngoc/schedule-shift`), #32 (`ngoc/activity-web`).

## 5. Kế hoạch tuần tới (W10: thứ Bảy 21/11 đến thứ Sáu 27/11)

| Người | Việc |
| --- | --- |
| An | Tự chạy được live demo Semgrep trước CN 22/11; góp ý phần demo Semgrep khi có kịch bản bản đủ; chơi thử activity bản web; duyệt lời đọc khi Hương dựng video; chạy thử activity với 2–3 bạn ngoài nhóm (T4 25/11) |
| Hương | Tự chạy được live demo ZAP trước CN 22/11; dựng video từng tool + `Demo_Screencast.mp4` và danh sách video (T2 23/11 – T4 25/11); góp ý phần demo ZAP trong kịch bản; chạy thử activity với bạn ngoài nhóm |
| Ngọc | Trước CN 22/11 (các việc đã dời vào T6 20/11 nhưng chưa xong): Viết kịch bản bản đủ từ dàn ý có sẵn (thêm lời nói, lệnh dán sẵn cho 7 phần); sửa deck theo 15 góp ý của An, Hương (4 ý nên sửa: D1, N1, N2, N3), đảo slide tổng kết lên trước Activity; rà User_Guide phần mình (có §4.1 Checkpoint Semgrep theo đề nghị của An); tự cài Semgrep, ZAP như người mới; quay clip AI bản chậm gửi Hương. Sau đó: Dựng Apps Script thật và đăng trang activity, gắn link + QR vào slide Activity; book lịch GVTH (T2 23/11 – T3 24/11); đối chiếu WSTG; xuất lại PDF User_Guide và activity; đóng gói và đẩy Moodle T5 26/11 |
| Cả nhóm | Demo nội bộ (tập dượt lần 1) CN 22/11, bấm giờ 15 phút, chấm bằng phiếu của lớp; trình bày thử với GVTH theo lịch GVTH xếp |

## 6. Khó khăn và lưu ý

- Đầu tuần nhóm chưa làm được việc nào trên repo (không có commit từ 14/11 đến sáng 20/11). Việc chuẩn bị dồn vào T6 20/11; ngoài activity và phần rà User_Guide của An, Hương, các việc còn lại của Ngọc chưa xong và phải làm trong T7 21/11 trước buổi demo nội bộ. Slide và kịch bản đã có sườn (deck bản cuối 13/11, dàn ý kịch bản 6/11), nên phần còn lại là sửa theo góp ý có sẵn và viết tiếp trên khung, không làm mới.
- Video mới chỉ còn T2 23/11 – T4 25/11 để dựng, trong khi `Demo_Screencast.mp4` bắt buộc cho Moodle T5 26/11.
- Bảng xếp hạng activity cần Apps Script thật; nếu mất mạng trên lớp thì dùng bản in worksheet.
- Tuần W12 dồn việc: S8 (T4 9/12), chạy lại paper, phần 10% còn lại và đóng gói bản cuối (T6 11/12). Cần chốt có thu gọn phần chạy lại paper không (`admin/Roadmap_W06-W12.md` mục 4.5).
