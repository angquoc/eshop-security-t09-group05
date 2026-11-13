# AI Usage Declaration: Group05, tuần thực hành 08 (07/11 đến 13/11/2026)

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Phạm vi báo cáo:** Tuần thực hành 08 (thứ Bảy 07/11 đến thứ Sáu 13/11/2026).

> Khai báo chung cho cả nhóm, tách mục theo từng thành viên. Log đầy đủ: mỗi người một file `<MSSV>_prompt_log.md` đi kèm.

## 1. Tổng quan nhóm

| MSSV | Họ tên | Công cụ AI đã dùng | Cấp độ AI (1–5) | Log |
| --- | --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Claude Code (Anthropic, `claude-opus-5-5`), có subagent đọc web và đánh giá lại file | Cấp 4: AI hỗ trợ sản xuất | `23120017_prompt_log.md` |
| 23120046 | Hồ Thùy Hương | Claude Code (Anthropic, `claude-opus-5-5`) | Cấp 4: AI hỗ trợ sản xuất | `23120046_prompt_log.md` |
| 23120061 | Nguyễn Thị Ánh Ngọc | Claude Code (Anthropic, `claude-opus-5-5`), có skill `pptx` (Anthropic) để dựng deck | Cấp 4: AI hỗ trợ sản xuất | `23120061_prompt_log.md` |

## 2. Khai báo theo từng thành viên

### 2.1. Trần Thanh An (23120017)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`); subagent đọc README và trang paper của Graph.js, ESSS; subagent đánh giá lại các file trước khi nộp.
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [ ] Outline
    - [x] Viết nháp: Ghi chú tuần, góp ý slide, kịch bản quay riêng
    - [x] Phản hồi / review: Góp ý chương slide và lời đọc phần Semgrep
    - [ ] Sửa chữa
    - [x] Code: Chạy lại các lệnh Semgrep bằng Docker
    - [x] Phân tích dữ liệu: Đọc paper và repo code cho A05, A10
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Liệt kê việc của mình trong tuần từ README W08 và Roadmap.
    - Đọc README, trang paper của Graph.js và ESSS, clone repo Graph.js để kiểm cấu trúc; tóm tắt chạy được không, cần gì.
    - Đối chiếu slide phần Semgrep, A05, A10 (deck 12/11, rồi deck mới 46 slide) và lời đọc phần Semgrep với User_Guide, `scripts/` và output W05; soạn góp ý.
    - Chạy lại mọi lệnh Semgrep sẽ quay và các lệnh grep trên slide A05, A10, đo thời gian quét; soạn kịch bản quay từng cảnh.
    - Soạn nháp ghi chú tuần, trích prompt log.
4. **Phần cụ thể AI đóng góp:** Bản nháp `23120017/paper_notes.md`, `23120017/gop_y_slide.md`, `23120017.md`; output chạy lại trong `23120017/`. **AI không quyết định thay:** Đề xuất chọn paper (ESSS cho A10, giữ Graph.js cho A05) chờ nhóm chốt.
5. **Cách rà soát / xác minh:** Con số trong góp ý và kịch bản lấy từ lần chạy thật 13/11, không lấy từ trí nhớ của AI. Subagent báo thư mục artifact của Graph.js trả 404; An kiểm lại bằng clone và xác nhận. An grep `server.js` để kiểm EShop không có sink thuộc 4 loại lỗi Graph.js hỗ trợ. Subagent đánh giá lại tìm thêm 2 lỗi trong lời đọc video và vài chỗ nói quá trong ghi chú paper; đã sửa. Lệnh chạy PoC bị chặn trong phiên AI, nên An tự chạy PoC khi quay clip (5/5 PASS). Góp ý ban đầu ghi nhầm dòng của `req.query.search` (141); Hương phát hiện khi duyệt PR, An kiểm lại `server.js` và sửa thành 142.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.2. Hồ Thùy Hương (23120046)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`).
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [x] Outline: Khung kịch bản video bản cuối
    - [x] Viết nháp: Kịch bản 22 video, bản tiếng Việt phần từng thành viên, ghi chú tuần
    - [x] Phản hồi / review: Góp ý deck 46 slide cho mảng ZAP, A01
    - [x] Sửa chữa: Cập nhật kịch bản theo deck mới
    - [ ] Code
    - [x] Phân tích dữ liệu: So phần lý thuyết của kịch bản với các chương slide
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Đối chiếu bảng W08 của Roadmap với repo để liệt kê việc của mình.
    - Đề xuất cách làm kịch bản video mới; soạn kịch bản từ các chương slide (cảnh, diagram, lý do từng bước, lời đọc); dịch phần của từng thành viên sang tiếng Việt.
    - So lý thuyết của kịch bản với slide, bổ sung ý thiếu; thêm video "vì sao chọn tool" và ghi chú cho live demo.
    - Soạn góp ý slide mảng ZAP, A01; trích prompt log, soạn nháp ghi chú tuần.
4. **Phần cụ thể AI đóng góp:** Bản nháp `demo/video-script.md`, `23120046/slide-review.md`, `23120046.md`. **AI không quyết định thay:** Khung kịch bản (1 file, chia theo phần của từng thành viên, mỗi video quay riêng, tên file tiếng Anh, hướng dẫn người mới có diagram và lý do từng bước), các yêu cầu bổ sung (đủ lý thuyết nền, phần mục đích và lý do chọn tool trước demo, dùng cho live demo, không bấm giờ cứng) do Hương quyết định; Hương tự sửa phần quy ước chung (`86851f3`, `561f077`).
5. **Cách rà soát / xác minh:** AI dẫn nguồn cho mọi con số trong lời đọc (chương slide, `scripts/zap/out/`, `scripts/ai_triage/`) để Hương đối chiếu khi review; số nào phải đo lại lúc quay được ghi ở mục 5 của kịch bản. Góp ý slide đối chiếu từng lệnh, con số với `scripts/zap/`, output trước và sau bản sửa, `server.js` và User_Guide.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.3. Nguyễn Thị Ánh Ngọc (23120061)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`); skill `pptx` (Anthropic) để dựng deck PowerPoint có theme, layout và kiểm tra file. Bố cục kiểm bằng PowerPoint thật (đo chữ tràn, xuất ảnh từng slide), không bằng AI.
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [x] Outline: Cấu trúc deck bản cuối
    - [x] Viết nháp: Deck EN + VI, file điều phối, ghi chú và các file gộp weekly
    - [x] Phản hồi / review: Rà gói weekly W07 trước khi nộp
    - [x] Sửa chữa: Sửa deck qua nhiều vòng theo góp ý của Ngọc
    - [x] Code: Script dựng deck (`slides/deck/build.js`), sửa script xuất log
    - [x] Phân tích dữ liệu: Chạy lại các lệnh grep tìm lỗi trên EShop
    - [x] Khác: Cắt ảnh kết quả thật từ minh chứng của nhóm cho slide
3. **Nhiệm vụ chính giao cho AI:**
    - Rà gói weekly W07; tick checklist, dựng thư mục W08.
    - Soạn chương Semgrep, ZAP, audit A05/A10/A01 từ phần An, Hương đã viết; ghép deck 69 slide (12/11); sửa kế hoạch để mỗi file một người sửa.
    - Làm lại deck theo kiểu trình chiếu (13/11): Theme, layout, ảnh thật, nội dung EN + VI, lệnh và nguồn trong speaker notes; thay deck cũ, xuất PDF, viết hướng dẫn dựng lại.
    - Ghi quyết định 13/11 vào file yêu cầu; soạn mô tả PR; gộp weekly W08.
4. **Phần cụ thể AI đóng góp:** `slides/deck/content.js`, `slides/deck/build.js`, 14 ảnh cắt trong `slides/deck/img/`, các file `Seminar_Slides_final*`, đoạn sửa trong `slides/README.md`, `slides/Khung_deck.md`, `admin/Yeu_cau_mon_hoc.md`; các file gộp weekly. **AI không quyết định thay:** Ngọc yêu cầu làm lại deck theo kiểu trình chiếu và chọn bộ slide mẫu, duyệt mẫu một chương trước khi làm cả deck, đặt các quy tắc viết slide, yêu cầu failure modes đủ 3 trường hợp có nguồn, đổi phần lỗ hổng sang dạy cách tìm, đổi tên "Nhóm A", quyết định dùng ảnh nào và bỏ slide nào, thêm việc đối chiếu WSTG.
5. **Cách rà soát / xác minh:**
    - Ngọc duyệt từng vòng deck trên PowerPoint và sửa hướng AI: Bỏ ví dụ EShop trên slide khái niệm, bỏ tham chiếu và tên thành viên trên slide, thay chữ dựng lại bằng ảnh thật, bỏ các slide không có mục đích (slide mở đầu đặt sai chỗ, slide giới thiệu EShop chỉ vì có ảnh, slide video trong từng chương).
    - AI chỉ đưa 2 failure mode mỗi tool; Ngọc hỏi lại nguồn, AI xác nhận đã tự chọn bớt so với User_Guide §5. Sửa thành 3 trường hợp mỗi tool, nguồn từng trường hợp ghi trong notes.
    - Câu trên slide A05 nói "xác nhận bằng rule Semgrep và PoC" nhưng không có bằng chứng đi kèm: Sửa để output thật tự chứng minh, thêm ảnh XSS thật.
    - Mọi số liệu trên slide lấy từ User_Guide, `scripts/`, bài audit và output đã lưu; các lệnh grep chạy lại 13/11 trên EShop commit `85af3ba`, kết quả khớp tài liệu. Deck qua bộ kiểm tra của skill `pptx`; đo bằng PowerPoint không slide nào tràn chữ.
    - Log tuần: Phát hiện script xuất log bỏ sót tin nhắn gửi trong lúc AI đang làm; đã sửa và xuất lại.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

## 3. Cam đoan trung thực

Nhóm cam đoan thông tin khai báo ở trên là chính xác và đầy đủ.

| Thành viên | MSSV |
| --- | --- |
| Trần Thanh An | 23120017 |
| Hồ Thùy Hương | 23120046 |
| Nguyễn Thị Ánh Ngọc | 23120061 |
