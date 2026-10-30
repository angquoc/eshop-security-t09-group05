# AI Usage Declaration: Group05, tuần thực hành 06 (24/10 đến 30/10/2026)

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Phạm vi báo cáo:** Tuần thực hành 06 (thứ Bảy 24/10 đến thứ Sáu 30/10/2026).

> Khai báo chung cho cả nhóm, tách mục theo từng thành viên. Log đầy đủ: mỗi người một file `<MSSV>_prompt_log.md` đi kèm.

## 1. Tổng quan nhóm

| MSSV | Họ tên | Công cụ AI đã dùng | Cấp độ AI (1–5) | Log |
| --- | --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Claude Code (Anthropic) | Cấp 4: AI hỗ trợ sản xuất | `23120017_prompt_log.md` |
| 23120046 | Hồ Thùy Hương | Claude Code (Anthropic), chỉ để soạn ghi chú tuần | Không dùng AI cho phần việc seminar | `23120046_prompt_log.md` (ghi "không có log") |
| 23120061 | Nguyễn Thị Ánh Ngọc | Claude Code (Anthropic), có 1 subagent tra web | Cấp 4: AI hỗ trợ sản xuất | `23120061_prompt_log.md` |

## 2. Khai báo theo từng thành viên

### 2.1. Trần Thanh An (23120017)

1. **Công cụ AI:** Claude Code (Anthropic).
2. **Giai đoạn có dùng AI:**
    - [x] Brainstorm
    - [ ] Outline
    - [ ] Viết nháp
    - [x] Phản hồi / review
    - [x] Sửa chữa
    - [x] Code: Sửa chú thích lệnh chạy `semgrep --test`
    - [ ] Phân tích dữ liệu
    - [x] Khác: Đọc kế hoạch của nhóm, tìm paper thay thế
3. **Nhiệm vụ chính giao cho AI:**
    - Đọc kế hoạch mới (`admin/Roadmap_W06-W12.md`, `admin/Yeu_cau_mon_hoc.md`) và tóm tắt phần việc của An.
    - Chỉ ra vị trí 3 lỗi M0 và hướng dẫn sửa, tạo nhánh `an/fixes`.
    - Tìm paper A10 có source code để thay paper C++.
    - Soạn ghi chú tuần và prompt log.
4. **Phần cụ thể AI đóng góp:** Vị trí và cách sửa 3 lỗi, bản tiếng Anh của chú thích lệnh chạy, đề xuất paper ESSS. **AI không quyết định thay:** Paper A10 cuối cùng chốt ở buổi họp nhóm 3/11.
5. **Cách rà soát / xác minh:** Tự đối chiếu 3 lỗi với mã nguồn và tài liệu (DOI [P5], CWE trên NVD, lệnh chạy test); chạy lại `semgrep --test`: 2/2 + 1/1 PASS; xác nhận nhánh `an/demo` đã merge nên cả 3 chỗ sửa đều làm trên `main` mới.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.2. Hồ Thùy Hương (23120046)

1. **Công cụ AI:** Claude Code (Anthropic).
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [ ] Outline
    - [x] Viết nháp: Ghi chú tuần W06
    - [ ] Phản hồi / review
    - [ ] Sửa chữa
    - [ ] Code
    - [ ] Phân tích dữ liệu
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:** Soạn ghi chú tuần, đối chiếu các PR đã duyệt với bảng W06 trong `admin/Roadmap_W06-W12.md`. Việc duyệt PR trong tuần Hương tự làm, không dùng AI.
4. **Phần cụ thể AI đóng góp:** Bản nháp `23120046.md`. **AI không quyết định thay:** Kết quả duyệt các PR.
5. **Cách rà soát / xác minh:** Đọc lại ghi chú trước khi commit; danh sách PR đối chiếu được với mục Reviews trên GitHub.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.3. Nguyễn Thị Ánh Ngọc (23120061)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`), có 1 subagent tra cứu web.
2. **Giai đoạn có dùng AI:**
    - [x] Brainstorm
    - [x] Outline
    - [x] Viết nháp
    - [x] Phản hồi / review
    - [x] Sửa chữa
    - [x] Code: Script xuất log tuần (tự che email), script đóng gói, vòng lặp quét 13 ruleset
    - [ ] Phân tích dữ liệu
    - [x] Khác: Tra code của paper, đối chiếu tài liệu môn
3. **Nhiệm vụ chính giao cho AI:**
    - Rà bài nộp Lần 2 theo yêu cầu bổ sung ngày 24/10, chỉ ra chỗ còn thiếu.
    - Subagent tra 9 paper đã trích: có code không, chạy được trên EShop không, gợi ý paper thay thế.
    - Tổng hợp yêu cầu của môn vào một file (mỗi dòng ghi nguồn); lập kế hoạch W06 đến W12.
    - Thêm bước quét 13 ruleset vào User_Guide §2.4 và chạy thử; xuất lại PDF.
    - Kiểm các PR của nhóm trước khi merge; gộp weekly W06.
4. **Phần cụ thể AI đóng góp:** Bản nháp `admin/Yeu_cau_mon_hoc.md`, `admin/Roadmap_W06-W12.md`, bước quét 13 ruleset trong User_Guide, các file gộp weekly. **AI không quyết định thay:** Các quyết định của nhóm (ngày trình bày, thời lượng 15 phút, activity làm trên web, bỏ giới hạn 15 slide, cách tính tuần từ thứ Bảy) do Ngọc chốt.
5. **Cách rà soát / xác minh:**
    - Tự kiểm 2 điểm quan trọng của báo cáo subagent: DOI [P5] qua Crossref (phát hiện DOI trong User_Guide sai) và README repo YuraScanner (cần OpenAI API key tính phí). Các link code khác chưa chạy thử, ghi rõ trong kế hoạch.
    - Đối chiếu từng yêu cầu với tài liệu gốc; sửa 5 chỗ AI suy diễn sai (gán yêu cầu cho một người cụ thể, quy đổi sai "Tuần 12" sang ngày, coi gợi ý là yêu cầu bắt buộc, ghi minute paper trong khi lớp dùng Google Form, tính tuần từ thứ Hai).
    - Chạy lại lệnh quét 13 ruleset với `default` và `jwt`: 5 và 3 finding, trùng từng rule, file, dòng với kết quả W05.
    - Kiểm PR #16 của An từng dòng (DOI, CWE-80, lệnh chạy test khớp `scripts/tests/README.md`); kiểm repo paper ESSS An đề xuất (code có thật, nhưng chỉ phân tích C/C++, không chạy trực tiếp trên EShop).
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

## 3. Cam đoan trung thực

Nhóm cam đoan thông tin khai báo ở trên là chính xác và đầy đủ.

| Thành viên | MSSV |
| --- | --- |
| Trần Thanh An | 23120017 |
| Hồ Thùy Hương | 23120046 |
| Nguyễn Thị Ánh Ngọc | 23120061 |
