# AI Usage Declaration: Group05, tuần thực hành 11 (28/11 đến 4/12/2026)

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Phạm vi báo cáo:** Tuần thực hành 11 (thứ Bảy 28/11 đến thứ Sáu 4/12/2026).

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
    - [x] Outline: Kế hoạch sửa chương Injection theo góp ý GVTH
    - [x] Viết nháp: Slide chương Injection, kịch bản và thao tác phần mình, câu hỏi ôn vấn đáp, ghi chú tuần
    - [ ] Phản hồi / review
    - [x] Sửa chữa: Sửa từng phần chương Injection trên deck
    - [x] Code: 2 rule Semgrep cho A10 và file test; dựng ảnh code bằng pygments; xuất PDF, PPTX
    - [x] Phân tích dữ liệu: Chạy rule trên EShop, đếm lại số liệu trên slide
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Lập kế hoạch và sửa chương Injection theo góp ý GVTH: Định nghĩa và ví dụ cho từng lỗi, đưa cách tiếp cận lên trước phần chọn công cụ, thêm slide output tester cần, rule có sẵn, cấu trúc rule, tùy chỉnh rule, giải thích nhãn test.
    - Dựng ảnh code từ file thật, cắt ảnh terminal từ clip đã quay, xuất PDF, PPTX.
    - Viết thử 2 rule Semgrep cho #60, #61 kèm file test có nhãn, chạy trên EShop.
    - Soạn kịch bản, câu hỏi ôn vấn đáp (file nháp, không nộp); soạn ghi chú tuần, trích prompt log.
4. **Phần cụ thể AI đóng góp:** Bản nháp các slide chương Injection (PR #46), 2 rule mới trong `scripts/semgrep_eshop_rules.yaml`, `scripts/tests/eshop_rules.test.js`, các README đi kèm, `23120017.md`. **AI không quyết định thay:** An phát hiện 2 chỗ AI giải thích sai khi đối chiếu (`2/2` của `semgrep --test` là số rule đạt, không phải số nhãn; "Blocking" là trạng thái chặn merge, không phải severity).
5. **Cách rà soát / xác minh:**
    - CVE-2023-34362 (MOVEit, SQLi) và CVE-2024-4439 (WordPress, Stored XSS) đối chiếu trên bản ghi CVE; ví dụ Reflected XSS chép đúng từ trang PortSwigger; câu về giới hạn phân tích trong một hàm của Semgrep bản miễn phí đối chiếu với tài liệu Semgrep.
    - Mọi con số trên slide đếm lại trên code (36 lệnh gọi database, 4 chỗ in HTML thô, dòng 131 an toàn); câu SQL trước và sau khi sửa chạy lại trên `database.sqlite`.
    - 2 rule mới chạy thật bằng Semgrep 1.180.0: Test đạt, rule #60 chỉ báo đúng `server.js:213`; output lưu ở `23120017/`.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.2. Hồ Thùy Hương (23120046)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`).
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [x] Outline: Sơ đồ các bước demo ZAP (Hương vẽ, AI soát)
    - [x] Viết nháp: Lời nói từng slide phần ZAP, hướng dẫn quay lại demo, timeline YouTube, ghi chú tuần
    - [x] Phản hồi / review: Rà phần ZAP của deck theo góp ý GVTH, đề xuất cách sửa từng slide
    - [x] Sửa chữa: Sửa từng slide theo lựa chọn của Hương, mỗi góp ý một commit; cập nhật kịch bản
    - [x] Code: Xuất PDF, PPTX; dựng video v3
    - [ ] Phân tích dữ liệu
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Rà phần ZAP theo góp ý GVTH, đề xuất và sửa từng slide; xuất deck; cập nhật kịch bản thuyết trình.
    - Giải thích khác nhau giữa BOLA và BOPLA, đề xuất cách viết lại slide 38.
    - Soạn lời nói từng slide, giải thích spider scan; viết hướng dẫn quay lại demo bằng thao tác tay (file cá nhân), hỗ trợ lúc quay, dựng video v3, viết timeline.
    - Trích prompt log, soạn nháp ghi chú tuần.
4. **Phần cụ thể AI đóng góp:** Bản nháp các slide phần ZAP (PR #48), slide 38, 40, 45 (PR #51), mục ZAP trong `slides/Kich_ban_thuyet_trinh.md`, timeline video, `23120046.md`. **AI không quyết định thay:** Câu định nghĩa lỗi phân quyền ở slide 38 do Hương viết; định nghĩa BOPLA Hương bắt đề xuất lại 2 lần, ví dụ `"role": "admin"` do Hương đưa; Hương gộp slide 56, 57; AI chỉ xuất PDF, PPTX khi Hương yêu cầu; ảnh ZAP Desktop cắt từ clip chỉ giữ trên máy.
5. **Cách rà soát / xác minh:**
    - AI đưa đề xuất trước, Hương chọn hoặc bắt đề xuất lại rồi mới cho sửa. Khi AI sửa lan sang slide Semgrep (phần của An), Hương bắt gỡ: 6 commit revert, PR không đổi slide Semgrep nào.
    - Ví dụ BOPLA được kiểm lại trong code EShop. Sơ đồ demo Hương tự vẽ, AI soát và tìm ra một nhãn sai.
    - Video: Hương tự quay lại bằng ZAP Desktop, xem từng bản dựng và yêu cầu không zoom, không tua nhanh, rút ngắn `docker pull`, cắt các đoạn chuyển cửa sổ, không ghi chú "đã cắt"; token và tên branch đã che.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.3. Nguyễn Thị Ánh Ngọc (23120061)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`). Chrome chạy ẩn (Puppeteer) để xuất deck HTML sang PDF, PPTX và kiểm đường đi phím `M`.
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [x] Outline: Khung chung 9 bước cho 3 chương lỗ hổng
    - [x] Viết nháp: Slide lý thuyết, Insecure Design, A09, SSRF; kịch bản; thư gửi GVTH; bài đăng Moodle, Facebook; mô tả PR; ghi chú và các file gộp weekly
    - [x] Phản hồi / review: Liệt kê slide cần sửa theo góp ý GVTH để Ngọc duyệt trước
    - [x] Sửa chữa: Sửa slide theo từng góp ý của Ngọc; gỡ conflict PR #47, #48
    - [x] Code: Deck HTML, CSS cho nhãn đánh số, bộ xuất PPTX
    - [x] Phân tích dữ liệu: Chụp ảnh terminal thật trên EShop chạy trên máy; gỡ lỗi khi tập live skill
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Đề xuất danh sách sửa theo góp ý GVTH, sửa các slide Ngọc duyệt; đổi deck dự phòng thành deck chính.
    - Dựng lại 3 chương lỗ hổng theo khung chung; rút đường đi chính còn 38 slide; xuất PDF, PPTX.
    - Gỡ conflict, soạn mô tả PR, liệt kê slide đã sửa để gửi GVTH, soạn thư.
    - So bài đăng của các nhóm khác, soạn bài đăng Moodle, Facebook của nhóm.
    - Gỡ lỗi phần live skill trước giờ trình bày; gộp weekly W11.
4. **Phần cụ thể AI đóng góp:** Bản nháp các thay đổi trong `slides/Seminar_Slides_vi.html` (phần lý thuyết, Insecure Design, A09, SSRF, khung chung của 3 chương, đường đi chính), `slides/Kich_ban_thuyet_trinh.md`, `slides/README.md`, bộ xuất `slides/tools/export_deck.js`; thư gửi GVTH; bài đăng; các file gộp weekly. **AI không quyết định thay:** Ngọc chốt deck có lý thuyết thành deck chính sau khi nhóm T09 kia bỏ seminar; slide của An, Hương để hai bạn tự sửa; giữ slide 4 và slide vòng đời; thứ tự slide 3, 4, 10, 11; slide nào ra khỏi, vào đường đi chính; không chạy lại skill trên lớp mà mở câu trả lời đã lưu.
5. **Cách rà soát / xác minh:**
    - Ngọc xem từng slide sửa trên HTML trước khi commit và trả lại nhiều lần (thứ tự, chữ viết tắt cùng dòng, chỉ rõ phần output, đổi màu phần dễ lẫn, bỏ khoanh rối mắt, chữ đè ở slide 17).
    - Ảnh trên slide là ảnh chụp thật: Output terminal chạy trên EShop ở máy, ảnh ZAP Desktop do Hương cung cấp; database EShop được trả về như cũ sau khi chụp.
    - Công cụ xuất báo không slide nào tràn khung; đường đi phím `M` được kiểm bằng Chrome chạy ẩn (đúng 38 slide).
    - Bài đăng Moodle, Facebook: Ngọc sửa lại mục tiêu (lý thuyết cho người mới rồi cụ thể hóa trên EShop), rút gọn, đánh số mục.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

## 3. Cam đoan trung thực

Nhóm cam đoan thông tin khai báo ở trên là chính xác và đầy đủ.

| Thành viên | MSSV |
| --- | --- |
| Trần Thanh An | 23120017 |
| Hồ Thùy Hương | 23120046 |
| Nguyễn Thị Ánh Ngọc | 23120061 |
