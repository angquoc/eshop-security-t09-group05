# Weekly Report: Group05, tuần thực hành 10

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Tuần báo cáo:** Thứ Bảy 21/11 đến thứ Sáu 27/11/2026.
- **Giai đoạn:** Hoàn thiện bản cuối 100% (W06 đến W12): Demo nội bộ, trình bày thử với GVTH, hoàn thiện trước buổi trình bày T4 2/12. Mốc tiếp theo: Gửi lại slide đã sửa cho GVTH sáng CN 29/11, trình bày T4 2/12, S8 T4 9/12, bản cuối T6 11/12.

## 1. Thành viên và phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP + dựng video + deck HTML |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối + kịch bản + activity |

## 2. Công việc đã làm trong tuần

### Cả nhóm
- Demo nội bộ (tập dượt lần 1) tối T2 23/11. Nhóm chốt đổi activity từ bản web sang quiz Kahoot chơi cá nhân, câu hỏi dùng ảnh bằng chứng thật để người chơi tự gán nhãn.
- Trình bày thử với GVTH lúc 9h T6 27/11, cả nhóm tham dự. Góp ý ở mục 3.
- Chủ đề T09 có hai nhóm; nhóm chưa liên lạc được với nhóm T09 kia để thống nhất 10 phút lý thuyết chung, nên làm thêm deck dự phòng có đủ phần lý thuyết và đã gửi GVTH.

### An (23120017): Video Semgrep, soát slide phần Injection
- Kiểm 14 clip Semgrep cũ với kịch bản video, rồi quay lại cả 14 clip vì clip cũ bị mờ; chèn phụ đề tiếng Việt, cắt đoạn chờ quét, ghép 5 video và 1 bản full 10:21, soạn timeline gửi Hương (`23120017/Timeline_Semgrep_An.md`, `23120017/srt/`).
- Rà kịch bản thuyết trình §5.2: Số liệu đúng; đề xuất chạy live 1 lệnh ngắn (đo trên máy: Custom rule 5,4 giây, `semgrep --test` 3,1 giây); chuẩn bị thêm 4 câu Q&A.
- Soát slide phần mình ở deck chính và deck dự phòng; tìm ra 1 lỗi tham chiếu số slide bài báo ở slide 12.
- Ghi lại góp ý của GVTH cho phần Injection (`23120017.md`).
- Commit: `41d5351`, `9b7d0cb`, `1834922`, `373d1cd`, `470dbfd`, `ab3c2b6` (PR #44).

### Hương (23120046): Deck HTML, quét ZAP trang admin, video ZAP và video lý thuyết
- Dựng lại deck HTML tiếng Việt 84 slide quanh 3 lỗi thật trên EShop, mỗi lỗi kể theo phương pháp (dạng lỗi, dấu hiệu, tiêu chí chọn tool, chỗ tìm trên EShop); có bảng OWASP Top 10, best practice từng tool, trang tham chiếu và bài báo; xuất PDF, PPTX (PR #35). Sau đó đổi slide 80 sang quiz Kahoot, sửa slide 23 (Checkpoint Semgrep), slide 77 thành playlist video lý thuyết và demo.
- Phần ZAP trên cả deck chính và deck dự phòng: Ảnh code `server.js` ở slide 32 (PR #42); sơ đồ baseline scan (spider, passive scan) và sơ đồ request, response hai chiều; đưa 3 slide danh sách API ra sau phần baseline; ghi ai tìm ra từng lỗi phân quyền.
- Quét baseline thêm trang admin (27/11) và triage cảnh báo (`23120046/zap_baseline_admin*`): 18 endpoint, 14 loại cảnh báo (High 0, Medium 2, Low 6, Informational 6), 0/5 lỗi phân quyền vì chưa đăng nhập thì trang admin chỉ hiện form đăng nhập. Đã cập nhật slide, `report/User_Guide.md` và xuất lại PDF.
- Video: Phụ đề từng bước cho 15 clip ZAP, bản ghép `Group05_T09_ZAP_Demo_v1.mp4` (5:00) có timeline; video lý thuyết chung `Group05_T09_Theory_v1.mp4` (13:06, 9 chapter, phụ đề tiếng Việt). Video đưa lên playlist YouTube, không để trong repo.
- Rà và merge PR #35, #36, #39, #40, #41.
- Commit: PR #35, #42, #45; danh sách đủ ở `Git_Commit_Log_Total.md` mục 2.

### Ngọc (23120061): Kịch bản, activity, skill AI, deck dự phòng, điều phối
- Kịch bản thuyết trình bản đủ (lời nói, lệnh dán sẵn) (PR #33), sửa deck và User_Guide §4.1 theo góp ý của An, Hương (PR #34), rồi soạn lại kịch bản theo deck HTML mới của Hương (PR #37).
- Activity: Soạn bộ câu hỏi, dựng quiz Kahoot 8 câu, ảnh bằng chứng chụp từ terminal thật; sửa `activity/README.md`, mục 0 của worksheet và đáp án, xuất lại PDF (PR #37).
- Clip AI bản chậm: Quay 3 clip mới, dùng lại 3 clip của Lần 2, chèn phụ đề, ghép `ai_full_sub.mp4` (7:57) gửi Hương.
- 4 skill AI dùng lại được trong `scripts/skills/` (gán nhãn cảnh báo, đối chiếu yêu cầu với code, viết và chạy ca kiểm PoC, đề xuất bản sửa); chạy thử trên bản sao EShop; quay video skill 5:47 (PR #40).
- Deck dự phòng 91 slide có phần lý thuyết chung, xuất PDF, PPTX (PR #41).
- Sửa số dòng race trong input AI (PR #36), câu Q&A và câu giải thích A09 (PR #39); dọn file cũ vào `archive/` (PR #38).
- Book lịch trình bày thử với GVTH; rà và merge PR #42, #44, #45; gộp weekly W10.

## 3. Góp ý của GVTH (buổi trình bày thử 27/11)

Chung cho cả deck:
- Slide dài, khó hiểu, trình bày lộn thứ tự.
- Mỗi lỗi phải nêu định nghĩa lỗi đó là gì.
- Quy trình phải bắt đầu từ việc tester cần output như thế nào thì mới có ích.
- Thêm hình chụp khi cần; bớt chữ do AI soạn.
- Thuật ngữ (vd XSS) để tiếng Anh cho dễ hiểu, dễ tra.
- Nguồn trích P1, P2 phải ghi tên bài báo đầy đủ ngay dưới slide, không chỉ liệt kê ở cuối deck.

Phần lý thuyết: Nội dung ổn, chỉ sửa thuật ngữ như trên.

Phần Injection (số slide theo deck dự phòng, chi tiết ở `23120017.md`):
- Slide 17: Tách rõ XSS lưu trữ và XSS phản chiếu; thêm ví dụ, ghi rõ ví dụ nào lấy từ bên ngoài.
- Slide 19: Tên viết tắt của paper phải cho biết paper nói về gì.
- Slide 22, 23, 27: Giải thích vì sao còn 6 chỗ cần xem kỹ; ghi "từ khóa tìm kiếm"; nói rõ dòng 144 là lỗi gì, kèm ảnh chụp.
- Slide 30: Giải thích nhãn `ruleid`, `ok` khi test rule.
- Thêm slide: Cách viết rule, rule có sẵn lấy từ đâu, cách tùy chỉnh rule.

## 4. Sản phẩm (trong repo)

- Slide: Deck chính `slides/Seminar_Slides_final_vi.html` (PDF, PPTX: `slides/Seminar_Slides_html_vi.*`); deck dự phòng `slides/Seminar_Slides_backup_vi.html`, `.pdf`, `.pptx`; bộ xuất `slides/tools/export_deck.js`.
- Kịch bản thuyết trình: `slides/Kich_ban_thuyet_trinh.md`.
- Activity: `activity/README.md`, `activity/Activity_Worksheet.md`, `activity/Activity_Answer_Key.md` (quiz Kahoot); bản web cũ ở `archive/`.
- Skill AI: `scripts/skills/`.
- User_Guide: `report/User_Guide.md` (§4.1 và các mục AI, A06, A09, SSRF đã sửa).
- Minh chứng của thành viên: `23120017/` (timeline và phụ đề video Semgrep), `23120046/` (kết quả quét baseline trang admin và triage), `23120061/` (timeline và phụ đề video AI, quiz Kahoot, kết quả chạy thử skill, buổi trình bày thử với GVTH).
- Video: Playlist YouTube của nhóm (link ở slide 77 deck chính).
- Ghi chú tuần + log AI: `23120017.md`, `23120046.md`, `23120061.md` và các file `_prompt_log.md` đi kèm.

## 5. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: `Git_Commit_Log_Total.md` (mục 2 là commit của tuần này).
- PR đã merge trong tuần: #33 đến #42, #44 và #45.

## 6. Kế hoạch tuần tới (W11: thứ Bảy 28/11 đến thứ Sáu 4/12)

| Người | Việc |
| --- | --- |
| Cả nhóm | Sửa slide theo góp ý GVTH, mỗi người phần mình; gửi lại GVTH sáng CN 29/11. Tập dượt cuối, bấm giờ (T7 28/11 – T2 30/11). Kiểm thiết bị, reset EShop, thử QR Kahoot, video dự phòng offline (T3 1/12). **Trình bày T4 2/12** |
| An | Sửa slide phần Injection theo bảng góp ý (slide 17, 19, 22, 23, 27, 30, thêm slide viết và tùy chỉnh rule) |
| Hương | Sửa slide phần ZAP, A01 theo góp ý chung |
| Ngọc | Sửa phần lý thuyết (thuật ngữ tiếng Anh, tên paper dưới slide) và phần AI; xuất lại PDF, PPTX; đẩy Moodle và gửi slide cho GV sau khi sửa; soạn khung S8 [AI-02] (T5 3/12 – T6 4/12) |

## 7. Khó khăn và lưu ý

- Moodle và gửi slide cho GV (mốc cũ T5 26/11) dời tới sau khi sửa slide theo góp ý GVTH, để đẩy đúng bản cuối.
- Chưa liên lạc được với nhóm T09 kia; nếu tới buổi 2/12 vẫn chưa thống nhất thì dùng deck dự phòng.
- Đối chiếu OWASP WSTG với cách tìm lỗi nhóm đang dạy chưa làm; dời sang W11.
