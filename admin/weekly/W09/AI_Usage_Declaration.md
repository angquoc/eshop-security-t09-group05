# AI Usage Declaration: Group05, tuần thực hành 09 (14/11 đến 20/11/2026)

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Phạm vi báo cáo:** Tuần thực hành 09 (thứ Bảy 14/11 đến thứ Sáu 20/11/2026).

> Khai báo chung cho cả nhóm, tách mục theo từng thành viên. Log đầy đủ: mỗi người một file `<MSSV>_prompt_log.md` đi kèm.

## 1. Tổng quan nhóm

| MSSV | Họ tên | Công cụ AI đã dùng | Cấp độ AI (1–5) | Log |
| --- | --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Claude Code (Anthropic, `claude-opus-5-5`) | Cấp 4: AI hỗ trợ sản xuất | `23120017_prompt_log.md` |
| 23120046 | Hồ Thùy Hương | Claude Code (Anthropic, `claude-opus-5-5`) | Cấp 4: AI hỗ trợ sản xuất | `23120046_prompt_log.md` |
| 23120061 | Nguyễn Thị Ánh Ngọc | Claude Code (Anthropic, `claude-opus-5-5`) | Cấp 4: AI hỗ trợ sản xuất | `23120061_prompt_log.md` |

## 2. Khai báo theo từng thành viên

### 2.1. Trần Thanh An (23120017)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`).
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [ ] Outline
    - [x] Viết nháp: Ghi chú tuần, tin nhắn góp ý gửi nhóm
    - [x] Phản hồi / review: Rà User_Guide và kịch bản video phần Semgrep
    - [x] Sửa chữa: Sửa User_Guide §2.2, §3.1, §4.2, §4.5.1, §4.5.3
    - [ ] Code
    - [x] Phân tích dữ liệu: Đối chiếu User_Guide với deck, `scripts/`, `server.js` và output chạy lại
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Đối chiếu bảng W09, W10 của Roadmap (bản lùi lịch 20/11) với repo và các nhánh để liệt kê việc và hạn của mình.
    - Rà `demo/video-script.md` xem góp ý W08 đã được áp dụng chưa.
    - Rà 5 mục User_Guide của mình với deck 46 slide và speaker notes, `scripts/`, `server.js`, output chạy lại 13/11; liệt kê chỗ lệch, sửa theo các dòng An duyệt.
    - Soạn tin nhắn góp ý, soạn nháp ghi chú tuần, trích prompt log.
4. **Phần cụ thể AI đóng góp:** Bản nháp các đoạn sửa trong `report/User_Guide.md`, `23120017/user-guide-review.md`, `23120017.md`. **AI không quyết định thay:** AI đề xuất 8 chỗ sửa, An duyệt 7 và bỏ 1 (paper A10, chờ nhóm chốt paper).
5. **Cách rà soát / xác minh:** Mọi con số và lệnh thêm vào User_Guide lấy từ lần chạy thật đã lưu (`admin/weekly/W08/23120017/semgrep_rerun_13-11.txt`, `scripts/tests/test_output.txt`). Các lệnh grep của slide A05, A10 chạy lại 20/11. An mở `server.js` kiểm lại các số dòng (142, 144, 149, 390, 391) và nhờ đó phát hiện câu sai ở §4.5.3 bước 6.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.2. Hồ Thùy Hương (23120046)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`).
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [ ] Outline
    - [x] Viết nháp: Ghi chú tuần
    - [x] Phản hồi / review: Rà User_Guide phần ZAP, A01
    - [x] Sửa chữa: Sửa User_Guide §2.3, §3.2, §4.3, §4.5.2
    - [ ] Code
    - [x] Phân tích dữ liệu: Đếm lại số dòng route trong `server.js`, kiểm cú pháp `run_a01.sh`
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Đối chiếu bảng W09, W10 của Roadmap với repo để liệt kê việc của mình.
    - Rà 4 mục User_Guide của mình với deck bản cuối và speaker notes; kiểm số dòng route và cú pháp script; đề xuất và sửa 4 chỗ lệch.
    - Trích prompt log, soạn nháp ghi chú tuần.
4. **Phần cụ thể AI đóng góp:** Bản nháp các đoạn sửa trong `report/User_Guide.md`, `23120046/user-guide-review.md`, `23120046.md`. **AI không quyết định thay:** Hương chọn phạm vi rà (đúng 4 mục của mình theo bảng "Ai sửa file nào").
5. **Cách rà soát / xác minh:** Mỗi chỗ sửa đối chiếu với file gốc: Số dòng route đếm lại bằng `grep` trên `eshop-sut/backend/server.js`, cú pháp lệnh lấy từ dòng `Usage` của `run_a01.sh`, ngày quét lấy từ `zap_triage.md` tuần W04. Ghi chú cho Windows ghi rõ là chưa chạy thử.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.3. Nguyễn Thị Ánh Ngọc (23120061)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`). Có đọc hai hướng dẫn có sẵn của Claude Code (thiết kế trang, khả năng lưu dữ liệu chung của Artifact) để chọn cách làm activity. Trình duyệt Edge chạy ẩn để chụp và bấm thử trang tự động.
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [x] Outline: Thiết kế activity bản web và luật tính điểm
    - [x] Viết nháp: File điều phối, worksheet và đáp án mục 0, mô tả PR, ghi chú và các file gộp weekly
    - [x] Phản hồi / review: Rà PR W09 của An, Hương
    - [x] Sửa chữa: Sửa giao diện activity qua nhiều vòng theo góp ý của Ngọc
    - [x] Code: `activity/web/` (script sinh trang, trang web, Google Apps Script, server chạy thử)
    - [x] Phân tích dữ liệu: Kiểm tiến độ tuần trên repo; chạy lại các lệnh trong PR của An, Hương
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Kiểm tiến độ tuần; lùi lịch W09 đến W12 và chia lại 15 phút trình bày theo yêu cầu của Ngọc, sửa các file điều phối cho khớp.
    - Làm activity bản web: Sinh trang từ worksheet và đáp án, Apps Script chấm điểm và lưu bảng xếp hạng, server chạy thử, hướng dẫn dựng; thử trên server giả lập và bằng trình duyệt tự bấm.
    - Rà PR #29, #30; soạn mô tả PR #31, #32; gộp weekly W09.
4. **Phần cụ thể AI đóng góp:** Toàn bộ code trong `activity/web/`; đoạn sửa trong `activity/Activity_Worksheet.md`, `activity/Activity_Answer_Key.md`, `admin/Roadmap_W06-W12.md`, `admin/Yeu_cau_mon_hoc.md`, `README.md`, `slides/Kich_ban_thuyet_trinh.md`; các file gộp weekly. **AI không quyết định thay:** Ngọc quyết định lịch lùi (nhóm vẫn làm, việc chuẩn bị dồn vào T6 20/11, book GVTH chứ không hẹn ngày thử), thứ tự và cách chia 15 phút, giữ slide so sánh trong tổng kết, tự soạn phần demo của An và Hương; chọn làm web, bảng xếp hạng công khai, bỏ chế độ tự luyện, 5 phút, kiểu quiz từng thẻ, màu trung tính cho nút chọn, tách bước "Tìm lỗi trùng", bỏ heuristic và nút dùng chung máy, cho chơi nhóm hay cá nhân.
5. **Cách rà soát / xác minh:**
    - Ngọc trả lại giao diện activity 4 lần (đơn sơ; màu mè, ép nền trắng, icon bừa; nhiều chữ, không điểm nhấn; màu đỏ, xanh ở nút chọn dễ bị hiểu là đúng, sai) và duyệt trên máy bằng server chạy thử.
    - Ngọc phát hiện ô "cùng lỗi gốc" không điền vẫn qua được thẻ, hỏi lại bước này để làm gì; sau khi AI giải thích bằng ví dụ 6 thẻ cùng một khóa JWT ghi cứng, Ngọc chọn tách thành bước riêng. Luật thêm của bản web (tích thừa thẻ ngoài nhóm thì không được thưởng) ghi rõ trong trang, README và đáp án.
    - Dữ liệu trên trang khớp đáp án 12/12 thẻ; file Apps Script được chạy trên server giả lập để thử chấm điểm, điểm thưởng, trùng tên, hết giờ tự nộp; chưa kiểm được Apps Script thật vì chưa deploy. Ảnh bảng xếp hạng trong minh chứng dùng bài nộp thử, ghi rõ trong ghi chú.
    - Rà PR của An, Hương: Chạy lại trên EShop commit `85af3ba` các lệnh grep A05, A10 và 10 dòng route A01, đều khớp; thời gian chạy Semgrep và số alert ZAP không chạy lại.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

## 3. Cam đoan trung thực

Nhóm cam đoan thông tin khai báo ở trên là chính xác và đầy đủ.

| Thành viên | MSSV |
| --- | --- |
| Trần Thanh An | 23120017 |
| Hồ Thùy Hương | 23120046 |
| Nguyễn Thị Ánh Ngọc | 23120061 |
