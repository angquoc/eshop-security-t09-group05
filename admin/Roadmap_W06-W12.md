# Kế hoạch W06 đến W12 (29/10 đến 12/12/2026): Hoàn thiện seminar T09

Mục tiêu: Từ bản nộp Lần 2 (90%) đi tới bản cuối 100%, theo đúng `admin/Yeu_cau_mon_hoc.md`, nhất là tinh thần **seminar để hướng dẫn người mới, ghi rõ từng bước**.
Lập: 29/10/2026 (Ngọc). **Lập lại lịch W08–W12 ngày 6/11** vì ngày trình bày đúng là T4 25/11 (không phải 2/12): Mọi mốc sớm lên 1 tuần, chạy lại paper dời sau buổi trình bày. **Lùi lịch W09–W12 ngày 20/11** (Ngọc): Lớp nghỉ tuần W09 nên lịch lớp lùi 1 tuần; buổi trình bày thành T4 2/12, các mốc chuẩn bị và S8 lùi 7 ngày; bản cuối vẫn T6 11/12, weekly vẫn nộp mỗi tuần và giữ số tuần. WeekID theo tuần thực hành (thư mục weekly); tuần lý thuyết = WeekID + 1. Mục có ⏳ là còn chờ thông tin hoặc quyết định (mục 4).
Ngày giao cho An và Hương là đề xuất; hai bạn chỉnh lại cho khớp lịch của mình.

## 1. Mốc cố định

| Ngày | Mốc |
| --- | --- |
| **CN 22/11** | **Demo nội bộ (tập dượt lần 1):** Kịch bản thuyết trình, slide đã sửa theo góp ý, activity chạy được (làm xong T6 20/11); mỗi người tự chạy được live demo. Video, WSTG và phần hoàn thiện khác làm T2 23/11 – T4 25/11 |
| **T2 23/11 – T3 24/11** | **Book lịch trình bày thử với GVTH** (sau buổi demo nội bộ). ⏳ Ngày trình bày thử do GVTH xếp, chưa biết; phải trước tuần seminar 30/11–4/12; không làm: −4/10 |
| **T5 26/11** | **Trễ nhất đẩy lên Moodle** (≥ 3 ngày làm việc trước buổi) + gửi slide cho GV. Bản đúng, không bản tạm |
| **T4 2/12** | **Trình bày** (15 phút gồm demo, activity, Q&A; lố tối đa 3–5 phút) |
| **T4 9/12** | **Trễ nhất nộp S8** (AI Audit, Disclosure ký tên, Reflection; 5 ngày làm việc sau buổi) |
| **W12 (7–11/12)** | **Nộp bản hiệu chỉnh cuối 100%** |
| T6 11/12 (24h, tức 00h 12/12) | Weekly cuối cùng |

**Mỗi tuần (từ thứ Bảy đến thứ Sáu):** Trước tối thứ Năm mỗi người đẩy `admin/weekly/W<ID>/<MSSV>.md` + `<MSSV>_prompt_log.md`; Ngọc gộp và nộp `Group05-<số tuần>.zip` (vd `Group05-06.zip`) trước **24h thứ Sáu**. Suốt kỳ: dự ≥ 8/10 buổi seminar của nhóm khác, điền Google Form mỗi buổi.

## 2. Hiện trạng sau Lần 2 (đối chiếu repo ngày 29/10)

| Phần | Đã có | Còn thiếu so với yêu cầu |
| --- | --- | --- |
| Slide | 15 slide EN + VI, PPTX sửa được (`slides/build_deck.js`) | Không có slide hướng dẫn từng bước; video chỉ có 1 dòng link, không tóm tắt từng video |
| Video | 1 video 7:23 (YouTube, Unlisted) | Không có timestamp; clip tua ×3 đến ×8, người mới không theo kịp; chưa có cảnh rõ ràng "tool không xử lý được" cho Semgrep và AI |
| User_Guide | Đủ mục theo Briefing, có lệnh cho Semgrep/ZAP | Phần AI thiếu lệnh quét 13 ruleset để tạo input; DOI [P5] sai (đúng: `10.1109/ICSE48619.2023.00098`) |
| Paper | 9 paper được trích ở bước 5 | **Chưa chạy lại paper nào**; Splendor và paper C++ không có code; SCLogger code dở dang |
| Activity | Worksheet + answer key (md + pdf), bản trên lớp 5 phút | Chưa có trang web; chưa cập nhật bộ slide activity theo mẫu môn (`InClass-Activities/T09_..._InClass.pptx`) |
| PoC | A05 (SQLi, XSS) 5/5; A01 5/5; A06 #38–#41 | A06 #42–#44 chưa chạy; A09 chưa thử đăng nhập sai; chưa có fix AI vs thật cho A06 |
| Repo | Lần 2 đã merge vào `main` | PR nhánh `ngoc/pdf` (PDF activity) chưa merge |

## 3. Kế hoạch từng tuần

### Ai sửa file nào (bản cuối, từ 12/11/2026)

Ngọc chốt 12/11: Ngọc đã soạn toàn bộ slide (cả chương Semgrep, ZAP của An, Hương), nên từ nay **mỗi file chỉ một người sửa**, người khác góp ý; tránh hai người cùng sửa hoặc cùng sinh lại một file rồi xung đột khi merge.

| Hạng mục | File | Người sửa | Người góp ý / duyệt |
| --- | --- | --- | --- |
| Slide (chương, deck ghép, PPTX, PDF, script dựng) | `slides/` | **Ngọc** (chỉ Ngọc chạy `build_md_deck.py`, `build_pptx.js` và commit file sinh ra) | An: `semgrep*`, `audit_a05_a10*`; Hương: `zap*`, `audit_a01*` (comment trong PR, Ngọc sửa) |
| Kịch bản thuyết trình | `slides/Kich_ban_thuyet_trinh.md` | **Ngọc** soạn cả phần demo của An, Hương từ tài liệu hai bạn đã có (Ngọc chốt 20/11, để không bị chặn) | An, Hương review phần demo của mình (comment trong PR) |
| Video: kịch bản clip, dựng, YouTube, `Demo_Screencast.mp4`, danh sách video | `demo/` | **Hương** | Mỗi người duyệt lời đọc phần mình |
| Quay clip | (gửi Hương) | An: Semgrep; Hương: ZAP; Ngọc: AI + lý thuyết chung | Hương |
| User_Guide (phần chữ) | `report/User_Guide.md` | An: §2.2, §3.1, §4.2, §4.5.1, §4.5.3; Hương: §2.3, §3.2, §4.3, §4.5.2; Ngọc: phần còn lại | Ngọc rà toàn bài |
| User_Guide PDF | `report/User_Guide.pdf` | **Ngọc** xuất lại sau khi các PR đã merge | |
| Scripts | `scripts/` | An: `semgrep_eshop_rules.yaml`, `tests/`, `poc_injection.py`, `poc_fix_comparison.md`; Hương: `zap/`; Ngọc: `ai_triage/`, `ai_prompt_template.md` | |
| Activity | `activity/` + web hoặc quiz | **Ngọc** | An, Hương chạy thử với bạn ngoài nhóm |
| Ghi chú tuần + log AI | `admin/weekly/W<ID>/<MSSV>*` | Mỗi người file của mình | |
| File gộp weekly, kế hoạch, yêu cầu | `admin/` (trừ ghi chú tuần) | **Ngọc** | |
| S8, chạy lại paper (sau buổi trình bày) | Theo template môn; User_Guide §7.1 | Mỗi người phần mình | Ngọc soạn khung S8 |

Tuần tính **từ thứ Bảy đến thứ Sáu**, vì hạn weekly là **24h thứ Sáu**. Mỗi người đẩy ghi chú tuần + log trước tối thứ Năm; Ngọc gộp và nộp trước 24h thứ Sáu.

### W06 (T7 24/10 – T6 30/10): Tổng hợp yêu cầu, sửa sai nhỏ

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 24/10 – T5 29/10 | Rà bài Lần 2 theo yêu cầu bổ sung; tra code của 9 paper; tổng hợp yêu cầu; lập kế hoạch | Ngọc | `admin/Yeu_cau_mon_hoc.md`, file này |
| T5 29/10 | Gửi nhóm 2 file yêu cầu + kế hoạch | Ngọc → An, Hương | |
| T5 29/10 – T6 30/10 | M0: Sửa DOI [P5]; sửa chú thích `// Run:` trong 2 file test; kiểm CWE của CVE-2024-4439 (NVD: CWE-80, §4.5.1: CWE-79) | An | 1 PR `an/...` |
| T5 29/10 – T6 30/10 | M0: Duyệt PR `ngoc/pdf` (bỏ việc tick kịch bản lời đọc ngày 30/10: video làm lại ở W09, kịch bản sẽ sinh lại) | Hương | Duyệt PR |
| T5 29/10 – T6 30/10 | M0: User_Guide §2.4/§3.3 thêm lệnh quét 13 ruleset để tạo input; merge PR `ngoc/pdf` sau khi Hương duyệt | Ngọc | Nhánh `ngoc/...` |
| **T6 30/10 (24h)** | **Weekly W06** | Cả nhóm | `Group05-06.zip` |

### W07 (T7 31/10 – T6 6/11): Chốt quyết định, khởi động

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 31/10 – T2 2/11 | Đọc paper đề xuất cho mảng của mình (phụ lục A) và README repo code, ghi 3–5 dòng: chạy được không, cần gì; bổ sung việc dở của mình vào mục 4.3 | Mỗi người | Ghi chú mang tới họp 3/11 |
| T7 31/10 – T2 2/11 | ~~M0: Thêm timestamp cho video 7:23~~ Bỏ (Hương, ghi chú W07): Video làm lại toàn bộ theo quyết định họp 3/11 | Hương | |
| T3 3/11 | Họp nhóm. **Đã chốt:** Làm lại toàn bộ video (có cài đặt, từng demo riêng, làm bản dự phòng) và slide (đủ mọi phần, người mới tự làm theo được); thêm kịch bản thuyết trình; activity làm web nếu được, không thì quiz (`admin/Yeu_cau_mon_hoc.md` mục 7). **Chưa chốt:** Các mục ở mục 4 | Cả nhóm | Quyết định đã ghi |
| T4 4/11 – T6 6/11 | ~~M1: Cài tool của paper đã chọn, chạy được ví dụ đầu tiên~~ Dời sau buổi trình bày (W11–W12, Ngọc chốt 6/11) | Mỗi người | |
| T4 4/11 – T6 6/11 | M3: Khung deck mới + khuôn chương cho từng tool (phụ lục B) + dàn ý kịch bản thuyết trình (phụ lục E), gửi An và Hương | Ngọc | `slides/` bản khung |
| T5 5/11 – T6 6/11 | ~~M5: Thiết kế activity~~ Dời sang T5 12/11, sau khi Ngọc đã nắm slide, clip và cách dùng từng tool (Ngọc chốt 6/11) | Ngọc | |
| **T6 6/11 (24h)** | **Weekly W07** (An, Hương bỏ file trước 18h) | Cả nhóm | `Group05-07.zip` |

### W08 (T7 7/11 – T6 13/11): Slide bản đủ, quay clip

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 7/11 – T3 10/11 | M3: Viết chương slide của mình theo khuôn 7 mục (`slides/Khung_deck.md`) + slide audit lỗ hổng mảng mình, **bản đủ** | Ngọc soạn tất cả (AI, A06, A09, SSRF, mở đầu, kiến thức chung: 6/11; Semgrep + A05, A10 và ZAP + A01 từ tài liệu của An, Hương: 12/11, Ngọc chốt để slide không bị chặn) | Xong 12/11, PR `ngoc/chapter-tools` |
| T6 13/11 – T7 14/11 | Góp ý chương slide của mảng mình bằng comment trong PR `ngoc/chapter-tools` (không sửa thẳng file trong `slides/`); Ngọc sửa và dựng lại deck | An: `semgrep*`, `audit_a05_a10*`; Hương: `zap*`, `audit_a01*` | Danh sách góp ý trong PR |
| T7 7/11 – T3 10/11 | M4: Kịch bản clip theo 6 loại (phụ lục C), bám từng mục của chương slide, cho cả 3 tool + lý thuyết chung (Ngọc chốt 6/11) | Hương | Kịch bản clip |
| T3 10/11 – T6 13/11 | Ngọc tự cài và chạy Semgrep, ZAP theo chương slide, làm như người mới; chỗ nào không làm theo được thì sửa chương | Ngọc | Danh sách sửa |
| T4 11/11 – T6 13/11 | M4: Quay clip đủ 6 loại, tốc độ thường; **gửi Hương trễ nhất T6 13/11** | An: Semgrep, Hương: ZAP, Ngọc: AI + lý thuyết chung | Clip thô + mô tả |
| T5 12/11 – T6 13/11 | M3: Ghép deck bằng `slides/build_md_deck.py` + dựng PPTX bằng `slides/build_pptx.js`, xuất PDF: Xong 12/11, 69 slide EN + VI | Ngọc | `slides/Seminar_Slides_final*` (md, pptx, pdf) |
| T5 12/11 – T6 13/11 | M5: Quyết định activity làm gì, web hay quiz, thiết kế (lúc này Ngọc đã nắm chương slide, clip và cách dùng từng tool) | Ngọc | Bản thiết kế |
| **T6 13/11 (24h)** | **Weekly W08** | Cả nhóm | `Group05-08.zip` |

### W09 (T7 14/11 – T6 20/11): Lớp nghỉ, nhóm vẫn làm

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T6 20/11 | Lùi lịch W09–W12 thêm 1 tuần vì lớp nghỉ tuần này (Ngọc 20/11). Nhóm vẫn làm tới buổi demo nội bộ CN 22/11, chỉ làm việc cần cho buổi demo; Ngọc làm ngay hôm nay các việc chuẩn bị bên dưới để có trong weekly W09; phần hoàn thiện khác dời sang T2 23/11 trở đi | Ngọc | File này, `admin/Yeu_cau_mon_hoc.md` |
| T6 20/11 | M6: Kịch bản thuyết trình bản đủ + kịch bản live demo từng bước (phụ lục E) | Ngọc soạn cả phần demo Semgrep, ZAP từ những gì An, Hương đã làm (slide, User_Guide, `scripts/`, `demo/recording-script-round2.md`, `demo/video-script.md`), không chờ hai bạn gửi; An, Hương review phần mình sau | Runbook |
| T6 20/11 | Slide: Sửa theo góp ý của An, Hương; dựng lại deck | Ngọc | Deck để demo |
| T6 20/11 | M5: Chọn web hay quiz; activity bản chạy được trên lớp (khoảng 5 phút); `activity/Activity_Worksheet.md` và đáp án khớp bản đó | Ngọc | Link chạy thử |
| T6 20/11 | Rà User_Guide cho khớp slide (mỗi người mục của mình, theo bảng "Ai sửa file nào") | Cả nhóm | Danh sách sửa |
| T6 20/11 | Tự cài Semgrep, ZAP như người mới theo deck + User_Guide §2–§3; quay bổ sung clip AI bản chậm có chú thích, gửi Hương | Ngọc | Danh sách sửa, clip |
| **T6 20/11 (24h)** | **Weekly W09** | Cả nhóm | `Group05-09.zip` |

### W10 (T7 21/11 – T6 27/11): Demo nội bộ, book GVTH, hoàn thiện, Moodle

Kịch bản, slide, activity đã chuyển lên T6 20/11 (W09). Tới CN 22/11 chỉ làm việc cần cho buổi demo nội bộ; phần hoàn thiện khác làm T2 23/11 – T4 25/11, xong trước Moodle (Ngọc 20/11).

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 21/11 – CN 22/11 | Mỗi người tự chạy được live demo tool của mình trên EShop theo kịch bản | An: Semgrep; Hương: ZAP; Ngọc: AI | |
| **CN 22/11** | **Demo nội bộ (tập dượt lần 1)**, bấm giờ 15 phút, chấm bằng phiếu của lớp; chạy thử activity | Cả nhóm | Danh sách sửa |
| T2 23/11 | Sửa theo buổi demo nội bộ | Cả nhóm | |
| T2 23/11 – T3 24/11 | **Book lịch trình bày thử với GVTH** | Ngọc liên hệ | Lịch hẹn |
| T2 23/11 – T4 25/11 | M4 (dời từ cuối tuần): Dựng video từng tool + video tổng quan, thuyết minh EN, timestamp; đăng YouTube; cắt bản `Demo_Screencast.mp4` (5–8 phút, ≤ 100 MB) cho Moodle. Clip AI bản chậm có chú thích: Ngọc gửi T6 20/11 | Hương (dựng), mỗi người duyệt lời đọc phần mình | Playlist + timestamp + mp4 |
| T2 23/11 – T4 25/11 | Hoàn thiện (dời từ cuối tuần): Danh sách video + timestamp (`demo/Demo_Videos.md`), điền vào slide video; rà lại User_Guide cho khớp video (mỗi người mục của mình); đối chiếu WSTG | Hương (danh sách video), Ngọc (slide, WSTG), mỗi người (User_Guide) | |
| ⏳ Ngày GVTH xếp (chưa biết) | **Trình bày thử với GVTH**; sau buổi thử, sửa theo góp ý (slide: Ngọc; User_Guide, scripts: mỗi người phần mình; video: Hương) | Cả nhóm | Góp ý GVTH |
| T4 25/11 | An, Hương chạy thử activity với 2–3 bạn ngoài nhóm; Ngọc dựng lại PPTX/PDF và xuất lại User_Guide PDF; đóng gói Moodle: User_Guide.md, Demo_Screencast.mp4, Activity_Worksheet.md, Seminar_Slides.pptx | Ngọc đóng gói, Hương xuất mp4 | Bộ file |
| **T5 26/11** | **Đẩy lên Moodle; gửi slide cho GV** | Ngọc | Đã đăng |
| **T6 27/11 (24h)** | **Weekly W10** | Cả nhóm | `Group05-10.zip` |

Nếu trễ trong W08–W10: Giữ đủ chương tool, video, activity cho Moodle 26/11; phần tổng hợp và slide phụ làm gọn lại.

### W11 (T7 28/11 – T6 4/12): Trình bày

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 28/11 – T2 30/11 | Tập dượt cuối, bấm giờ 15 phút, chấm bằng phiếu của lớp; sửa nhỏ nếu GV góp ý | Cả nhóm | |
| T3 1/12 | Kiểm thiết bị; reset dữ liệu EShop; thử link/QR activity; video dự phòng offline; bản in worksheet dự phòng | Cả nhóm | Checklist buổi trình bày |
| **T4 2/12** | **Trình bày** | Cả nhóm | |
| T5 3/12 – T6 4/12 | S8: Ngọc soạn khung [AI-02] (≥ 600 từ, 5 mục) theo template môn; mỗi người bắt đầu phần mình; ⏳ `Audience_Feedback_Aggregated.md` nếu cần. M1: Bắt đầu chạy lại paper (phụ lục A) | Ngọc soạn khung, mỗi người viết phần mình | Bản nháp S8 |
| **T6 4/12 (24h)** | **Weekly W11** | Cả nhóm | `Group05-11.zip` |

### W12 (T7 5/12 – T6 11/12): S8, bản cuối 100%

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 5/12 – T3 8/12 | S8: Hoàn thiện [AI-02]; [AI-03] mỗi người ký tên PDF; [AI-04] + `Final_Reflection.md` (300 từ, tiếng Anh) | Mỗi người | Bộ S8 |
| **T4 9/12** | **Nộp S8** (trễ nhất) | Ngọc | Đã nộp |
| T7 5/12 – T3 8/12 | Sửa theo góp ý buổi 2/12 và kết quả form (slide: Ngọc; User_Guide, scripts: mỗi người phần mình; video: Hương) | Theo bảng "Ai sửa file nào" | |
| T7 5/12 – T3 8/12 | M1: Chạy lại paper trên benchmark của paper, thử trên EShop; Ngọc xem kết quả rồi quyết định đưa vào User_Guide và slide ở đâu | Mỗi người | Bảng so sánh + lệnh |
| T7 5/12 – T3 8/12 | M2 và phần 10% còn lại: PoC A06 #42–#44, A09 thử đăng nhập sai, Prompt C cho A06 (Ngọc); Prompt C cho A01 (Hương); `semgrep login` + `fp-check` (An); đưa kết quả vào slide (Ngọc) | Ngọc, An, Hương | Cho bản cuối |
| T4 9/12 – T5 10/12 | Đóng gói bản cuối: 7 hạng mục, chỉ file nộp, xếp theo thứ tự, tên `GroupID_ZipTool`, > 20 MB thì chia | Ngọc | Zip bản cuối |
| **T6 11/12** | **Nộp bản hiệu chỉnh cuối 100%** | Ngọc | Đã nộp |
| **T6 11/12 (24h)** | **Weekly W12 (cuối cùng)** | Cả nhóm | `Group05-12.zip` |

## 4. Còn mở ⏳

Các mục đã chốt (ngày trình bày, thời lượng, activity, quyết định họp 3/11) đã ghi ở `admin/Yeu_cau_mon_hoc.md` và trong lịch tuần, không nhắc lại ở đây. Họp 3/11 chưa chốt 4 mục dưới đây.

1. **Weekly:** Ghi chú cũ "trừ W12" ứng với tuần nào (hiện tại: nộp mỗi tuần tới 24h T6 11/12).
2. **Cách chạy paper A06 (YuraScanner):** (a) trả phí OpenAI API, (b) API tương thích miễn phí hoặc model tự chạy, (c) đổi paper. Chi tiết ở phụ lục A.
3. **An và Hương:** Bổ sung việc dở của mình mà file này chưa thấy (file này chỉ dựa trên repo). Hương đã bổ sung trong `admin/weekly/W07/23120046.md` (6/11): Phần DAST chỉ dùng ZAP, không làm Burp (đề T09 mục 3 cho chọn một tool chính, đề xuất S1 đã duyệt); paper A01 chưa chọn giữa RestTestGen, BACScan hoặc paper khác có code; bỏ timestamp video cũ; lời đọc video Lần 2 đã được An, Ngọc duyệt. ⏳ An chưa bổ sung.
4. **Hỏi GV/TA:** Có cần nộp `Audience_Feedback_Aggregated.md` không.
5. **W12 dồn việc (từ lần lùi lịch 20/11):** Hoàn thiện S8 (hạn T4 9/12), sửa theo góp ý buổi 2/12, M1 chạy lại paper, M2 và đóng gói bản cuối (T6 11/12) cùng rơi vào T7 5/12 – T5 10/12. Cần chốt có thu gọn M1 hay không.

## Phụ lục: Chi tiết từng mạch việc

### A. Chạy lại paper có source code (M1)
Mỗi người 1 paper cho mảng của mình: chạy lại kết quả đã công bố, rồi thử trên EShop. Ghi lệnh, thời gian, kết quả, chỗ không chạy được vào User_Guide bước 5 + slide. Danh sách code đã tra ngày 24/10 (chưa chạy thử):

| Mảng | Đề xuất | Code | Lưu ý |
| --- | --- | --- | --- |
| A01 (Hương) | Mass assignment, RestTestGen (ICSE'23) | GitHub `SeUniVr/RestTestGen` + Zenodo | Java 11, có Docker, không cần LLM; phải viết `openapi.json` cho EShop. Phương án 2: BACScan (CCS'25), cần Elasticsearch |
| A05 (An) | Thay Splendor bằng Graph.js (PLDI'24) | GitHub `formalsec/graphjs`, có thư mục `artifact-evaluation` | Phân tích Node.js; có thể phải chỉnh để chạy trên route Express |
| A10 (An) | Bỏ hoặc thay paper C++ (không có code) | Chưa tìm được bài cùng chủ đề có code | ⏳ An chọn |
| A06 (Ngọc) | YuraScanner (NDSS'25) | GitHub `pixelindigo/yurascanner` (nhánh `ndss25`) | Là tool quét web hộp đen (Node.js 18 + trình duyệt): LLM tự đề ra và làm các "tác vụ" như người dùng (vd thêm hàng, thanh toán) để vào sâu trong app, rồi bắn payload **XSS** (reflected, stored) vào các form gặp được; không tìm lỗi logic. Bài báo: 20 web app, 12 XSS zero-day (Black Widow: 3). ⏳ Cần LLM (đã kiểm README nhánh `ndss25` 29/10): `OPENAI_API_KEY`, tính phí theo lượt gọi, khuyến nghị `--gpt4`; có thể thay bằng API tương thích OpenAI qua `--model` / `--model-endpoint` (vd FastChat). Môn cho dùng gói miễn phí/dùng thử, Khoa không cấp tài khoản AI trả phí. Quyết định: mục 4.2 |
| SSRF (Ngọc) | SSRF vs. Developers (USENIX Sec'24) | GitHub `SSRF-vs-Developers`, có Docker | Chỉ PHP: chạy lại trên benchmark của paper (EShop không có SSRF) |
| A09 (Ngọc) | SCLogger: code dở dang, Java | | ⏳ Tìm bài khác có code hoặc ghi rõ "không tìm được" |

### B. Slide bản hướng dẫn (M3)
Bỏ giới hạn 15 slide. Mỗi tool một chương theo cùng khuôn, người chưa học vẫn làm theo được:
1. Tool là gì, dùng khi nào, không dùng được khi nào.
2. Cài đặt: lệnh chính xác (Windows/Docker), ảnh kết quả.
3. Lần chạy đầu trên EShop: lệnh, ảnh output, cách đọc output.
4. Nâng cao: custom rule / Automation Framework / prompt template.
5. Record & Playback, Data-driven, Checkpoints.
6. Trường hợp tool không xử lý được (failure modes).
7. **Video của chương: tóm tắt + link + timestamp từng đoạn.**

Chương chung: Mở đầu (nguyên lý, SAST/DAST/IAST/SCA, OWASP; bản dự phòng cho phần lý thuyết chung 10 phút do nhóm kia trình bày), Audit Nhóm A (khung 7 bước), Activity, Tổng kết. Đánh dấu **đường trình bày 15 phút** qua các slide chính; phần còn lại để GV và lớp tự đọc.
Ngọc chốt 6/11 (chi tiết `slides/Khung_deck.md`): Trọng tâm là 3 chương tool + audit, chỉ các phần này làm nhiều slide; không có phần cài EShop; activity chỉ 1 slide link/QR; kết thúc 2 slide; paper đưa vào deck sau khi Ngọc xem kết quả M1.

### C. Video chi tiết (M4)
Họp 3/11: Quay lại toàn bộ theo kịch bản mới, không sửa trên video 7:23 cũ; có phần cài đặt và từng demo chạy riêng, làm bản dự phòng cho buổi trình bày.
Mỗi tool một bộ video (hoặc một video có chương), **tốc độ thường**, thuyết minh tiếng Anh, nền trắng, đủ 6 loại:
1. Setup.
2. Khái niệm cơ bản.
3. Demo đơn giản.
4. Demo phức tạp.
5. Trường hợp không xử lý được.
6. Data-driven (Semgrep `--test`, ZAP CSV/Fuzzer; AI: cùng prompt trên nhiều finding).

Thêm 1 video lý thuyết chung + cài đặt (dự phòng). Đăng YouTube thành playlist, mỗi video có timestamp trong mô tả; `demo/Demo_Videos.md` liệt kê đủ. Khi dựng lại, sửa câu sai ở cảnh t32 (#42 chỉ đọc code). Trên lớp gần như không có thời gian chiếu video: video chủ yếu là tài liệu xem trước và bản dự phòng khi live demo trục trặc.

### D. Activity: Web hoặc quiz (M5)
Họp 3/11: Làm web nếu làm được, không thì quiz, chọn theo nội dung. Phần dưới mô tả bản web.
- **Luồng:** 12 thẻ (output Semgrep + 2 dòng code), chọn REAL / FP / NEED MORE INFO + lý do 1 dòng, đồng hồ, thứ tự ưu tiên P1–P12, nộp theo nhóm, đáp án + reproducer có sẵn trên web hoặc quiz (không cần slide đáp án riêng), màn hình tổng hợp kết quả các nhóm để debrief (nếu làm web).
- **Vào được ngay** bằng QR/link chiếu sẵn, không đăng nhập: activity trên lớp chỉ có khoảng 5 phút.
- Giữ worksheet md/pdf làm tài liệu đọc trước và bản in dự phòng.
- Phiếu đánh giá buổi trình bày là Google Form của Khoa, không làm lại trên web của nhóm.

### E. Kịch bản thuyết trình, live demo và tập dượt (M6)
- **Kịch bản thuyết trình (họp 3/11):** Liệt kê từng phần theo thứ tự, ai trình bày, nói ý gì, thao tác gì (mở slide nào, chạy lệnh nào, chuyển sang video dự phòng lúc nào), thời gian mỗi phần. Dàn ý ở W07 cùng khung deck; bản đủ T7 14/11.
- **Chia 15 phút (Ngọc chốt 20/11, chỉnh khi tập dượt):** Mở đầu + demo ~9 phút (mở đầu 30 giây; Semgrep, ZAP, AI mỗi phần ~2 phút 50 giây, đủ 1 tính năng truyền thống + 1 tính năng AI) | Tổng kết ~30 giây | Activity ~5 phút | Q&A ~30 giây. Tổng kết đặt trước activity để phần trình bày xong hết rồi mới tới activity. Phần lố dồn vào Q&A, không kéo dài demo.
- Kịch bản live demo từng bước, lệnh dán sẵn, dữ liệu EShop reset trước buổi; video dự phòng nếu mất mạng.
- Phân vai (gợi ý của Briefing): thuyết trình, demo, điều phối activity, bấm giờ. Tùy chọn: cheat-sheet 1 trang.
- Mỗi người tự demo được tool của mình mà không cần người khác.
- **Mỗi buổi tập, người nghe chấm bằng đúng phiếu của lớp** (8 tiêu chí 1–5 + điểm tổng 1–10, `admin/Yeu_cau_mon_hoc.md` mục 4); sửa tiêu chí nào dưới 4.
