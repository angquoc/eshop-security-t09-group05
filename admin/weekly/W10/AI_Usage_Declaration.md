# AI Usage Declaration: Group05, tuần thực hành 10 (21/11 đến 27/11/2026)

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Phạm vi báo cáo:** Tuần thực hành 10 (thứ Bảy 21/11 đến thứ Sáu 27/11/2026).

> Khai báo chung cho cả nhóm, tách mục theo từng thành viên. Log đầy đủ: mỗi người một file `<MSSV>_prompt_log.md` đi kèm.

## 1. Tổng quan nhóm

| MSSV | Họ tên | Công cụ AI đã dùng | Cấp độ AI (1–5) | Log |
| --- | --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Claude Code (Anthropic, `claude-opus-5-5`) | Cấp 4: AI hỗ trợ sản xuất | `23120017_prompt_log.md` |
| 23120046 | Hồ Thùy Hương | Claude Code (Anthropic, `claude-opus-5-5`); VieNeu-TTS, faster-whisper (chạy trên máy) | Cấp 4: AI hỗ trợ sản xuất | `23120046_prompt_log.md` |
| 23120061 | Nguyễn Thị Ánh Ngọc | Claude Code (Anthropic, `claude-opus-5-5`) | Cấp 4: AI hỗ trợ sản xuất | `23120061_prompt_log.md` |

## 2. Khai báo theo từng thành viên

### 2.1. Trần Thanh An (23120017)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`).
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [ ] Outline
    - [x] Viết nháp: Kịch bản quay từng cảnh, phụ đề, timeline video, hướng dẫn trình bày, ghi chú tuần
    - [x] Phản hồi / review: So clip Semgrep với kịch bản video; rà kịch bản thuyết trình §5.2; soát slide phần Injection
    - [ ] Sửa chữa
    - [x] Code: Lệnh ffmpeg chèn phụ đề, cắt đoạn chờ, ghép video
    - [x] Phân tích dữ liệu: Đối chiếu số liệu trên slide với `server.js`, output đã lưu và file rule
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - So 14 clip Semgrep đã quay với `demo/video-script.md`; đọc kịch bản thuyết trình §5.2, đánh giá phần còn thiếu.
    - Soạn kịch bản quay lại từng cảnh, kèm cấu hình OBS chống mờ (file nháp, không nộp).
    - Chèn phụ đề tiếng Việt cho 14 clip, cắt đoạn chờ quét, ghép 5 video và 1 bản full; soạn timeline và tin nhắn gửi Hương.
    - Soát slide phần mình ở deck chính và deck dự phòng; soạn hướng dẫn trình bày và lời nói gợi ý (file nháp, không nộp).
    - Soạn ghi chú tuần, trích prompt log.
4. **Phần cụ thể AI đóng góp:** 14 file phụ đề trong `23120017/srt/`, `23120017/Timeline_Semgrep_An.md`, bản nháp `23120017.md`. **AI không quyết định thay:** An tự quay lại 14 clip; AI chỉ chèn phụ đề và ghép, không sửa hình.
5. **Cách rà soát / xác minh:**
    - Mỗi câu phụ đề chỉ ghi con số thấy trên màn hình; An xem contact sheet và frame từng câu để so (75 rule / 50 file / 3 finding, 20 finding, 2/2 và 1/1, exit 1). Mốc phụ đề lệch 1–2 giây thì đo lại và dời.
    - PoC lần quay này ra 2 dòng credential, khác lần chạy 23/10 (6 dòng); An ghi rõ trong timeline, không sửa số cho khớp slide.
    - 2 lệnh đề xuất chạy live được đo thật trên máy An ngày 23/11 (5,4 giây, 16 finding; 3,1 giây, 2/2).
    - Số liệu trên slide đối chiếu với `server.js` (dòng 131, 144, 145), output đã lưu và file rule; lỗi tham chiếu ở slide 12 tìm ra nhờ mở đúng slide bài báo để kiểm.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.2. Hồ Thùy Hương (23120046)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`). VieNeu-TTS (giọng "Hải Đăng", chạy trên máy) đọc lời video lý thuyết; faster-whisper (chạy trên máy) nghe lại giọng đọc để bắt câu đọc sai.
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [x] Outline: Dàn cảnh video lý thuyết
    - [x] Viết nháp: Lời video lý thuyết, subtitle và timeline video ZAP, kịch bản nói phần ZAP, ghi chú tuần
    - [x] Phản hồi / review: Rà từng clip demo ZAP
    - [x] Sửa chữa: Sửa từng slide deck HTML theo góp ý của Hương, mỗi góp ý một commit
    - [x] Code: Deck HTML, xuất PDF, PPTX; dựng video
    - [x] Phân tích dữ liệu: Triage cảnh báo của lần quét baseline trang admin
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Dựng lại deck HTML tiếng Việt từ nội dung slide có sẵn, sửa từng slide theo góp ý, xuất PDF, PPTX.
    - Rà clip demo ZAP, làm subtitle từng bước (EN và VI), ghép video ZAP, viết timeline YouTube.
    - Viết lời, vẽ cảnh và dựng video lý thuyết chung, phụ đề tiếng Việt.
    - Quét baseline thêm trang admin, cập nhật slide và User_Guide.
    - Soạn kịch bản nói phần ZAP; giải thích baseline, spider, rule và cách chạy demo live.
    - Trích prompt log, soạn nháp ghi chú tuần.
4. **Phần cụ thể AI đóng góp:** Bản nháp `slides/Seminar_Slides_final_vi.html` và các đoạn sửa ở deck dự phòng, `report/User_Guide.md`, `23120046/zap_baseline_admin_triage.md`, subtitle và lời video, `23120046.md`. **AI không quyết định thay:** Hương duyệt từng thay đổi slide trên HTML trước khi commit; chọn giọng đọc; bỏ cảnh lặp lại demo, đổi giao diện, bỏ emoji trong video lý thuyết; revert hai passive rule AI đề xuất vì thấy không cần.
5. **Cách rà soát / xác minh:**
    - Sau mỗi lần xuất deck, so chữ từng trang PDF với bản cũ.
    - Video lý thuyết duyệt qua bản dàn cảnh HTML trước khi dựng; faster-whisper soát lại giọng đọc, các từ viết tắt bị đánh vần (GET, OWASP, ZAP) được đọc lại.
    - Số liệu quét trang admin lấy từ lần chạy thật (`23120046/zap_baseline_admin.*`), không lấy số từ AI.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.3. Nguyễn Thị Ánh Ngọc (23120061)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`). Có dùng ffmpeg để chèn phụ đề và ghép video, Chrome chạy ẩn (Puppeteer) để xuất deck HTML sang PDF, PPTX.
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [x] Outline: Kế hoạch deck dự phòng, khung kịch bản live
    - [x] Viết nháp: Kịch bản thuyết trình, bộ câu hỏi quiz, skill AI, thư gửi GVTH, mô tả PR, ghi chú và các file gộp weekly
    - [x] Phản hồi / review: Kiểm clip AI so với kịch bản video; rà PR #42, #44
    - [x] Sửa chữa: Sửa deck, User_Guide §4.1, kịch bản theo góp ý của An, Hương và của Ngọc
    - [x] Code: 4 skill và `chay_poc.py` trong `scripts/skills/`; bộ xuất `slides/tools/export_deck.js`; deck dự phòng HTML; lệnh ffmpeg dựng video
    - [x] Phân tích dữ liệu: Đối chiếu số dòng trong input AI với `server.js`; chạy thử skill trên bản sao EShop
    - [ ] Khác
3. **Nhiệm vụ chính giao cho AI:**
    - Viết kịch bản thuyết trình bản đủ, rồi soạn lại theo deck HTML mới; kịch bản live riêng của Ngọc (file nháp, không nộp).
    - Soạn kịch bản quay clip AI, chèn phụ đề, ghép video và timeline.
    - Soạn bộ câu hỏi quiz Kahoot, chụp ảnh bằng chứng từ terminal thật; sửa activity cho khớp.
    - Đóng gói 4 prompt của nhóm thành 4 skill, chạy thử, quay video skill.
    - Làm deck dự phòng có phần lý thuyết chung và bộ xuất PDF, PPTX.
    - Soạn thư book lịch GVTH; dọn file cũ vào `archive/`; gỡ conflict PR; gộp weekly W10.
4. **Phần cụ thể AI đóng góp:** Bản nháp `slides/Kich_ban_thuyet_trinh.md`, `slides/Seminar_Slides_backup_vi.html`, `slides/tools/export_deck.js`, `scripts/skills/`, đoạn sửa trong `activity/`, `report/User_Guide.md`, `README.md`; phụ đề hai video AI; các file minh chứng trong `23120061/`; các file gộp weekly. **AI không quyết định thay:** Ngọc chốt đổi activity sang Kahoot chơi cá nhân (cùng nhóm, sau buổi demo nội bộ 23/11), câu hỏi dùng ảnh bằng chứng; làm deck dự phòng khi chưa liên lạc được nhóm T09 kia, chỉ làm bản dự phòng, không đụng deck chính; bỏ chuỗi tấn công SQLi, khóa JWT khỏi deck vì thuộc nhóm kia; bỏ skill phân loại cảnh báo khỏi phần live; HTML và PPTX trong repo không có lời thoại.
5. **Cách rà soát / xác minh:**
    - Kịch bản: Ngọc bắt nói rõ từng mục OWASP là gì, ghi lý do chọn tool, tập trung vào phần mềm và kết quả thay vì đọc slide, viết lại các câu khó hiểu.
    - Quiz: Ngọc bác bản câu hỏi mớm sẵn nhãn của nhóm, đổi sang ảnh bằng chứng; bắt chụp lại ảnh nền trắng, chữ to; thêm câu giải thích CSRF vào câu hỏi.
    - Video: Ngọc bỏ phụ đề ghi chú dựng; phát hiện video skill bản đầu gần như toàn ảnh tĩnh (đo lại 12% quay thật), dựng lại còn 70% quay thật; AI xem khung đầu và cuối của cả 64 đoạn, Ngọc xem rồi duyệt (26/11).
    - Skill: Chạy thử trên bản sao EShop ở cổng khác: 5 ca kiểm lỗi của FR-09 không đạt trên bản lỗi, cả 6 ca đạt trên bản sửa. Ngọc bắt viết skill tổng quát, bỏ câu chỉ dành cho seminar.
    - Số dòng race `login_attempts`: Đối chiếu input đã gửi AI với `server.js`, sửa thành dòng 35, 59 đến 61 bị thiếu (PR #36, Hương duyệt).
    - Deck dự phòng: Ngọc sửa thứ tự, bỏ nội dung không liên quan kiểm thử, sửa font và khoảng cách; mở PPTX bằng PowerPoint để xem các slide lý thuyết và slide có sơ đồ.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

## 3. Cam đoan trung thực

Nhóm cam đoan thông tin khai báo ở trên là chính xác và đầy đủ.

| Thành viên | MSSV |
| --- | --- |
| Trần Thanh An | 23120017 |
| Hồ Thùy Hương | 23120046 |
| Nguyễn Thị Ánh Ngọc | 23120061 |
