# Kế hoạch W06 đến W12 (29/10 đến 12/12/2026): Hoàn thiện seminar T09

Mục tiêu: Từ bản nộp Lần 2 (90%) đi tới bản cuối 100%, theo đúng `admin/Yeu_cau_mon_hoc.md`, nhất là tinh thần **seminar để hướng dẫn người mới, ghi rõ từng bước**.
Lập: 29/10/2026 (Ngọc). **Lập lại lịch W08–W12 ngày 6/11** vì ngày trình bày đúng là T4 25/11 (không phải 2/12): Mọi mốc sớm lên 1 tuần, chạy lại paper dời sau buổi trình bày. WeekID theo tuần thực hành (thư mục weekly); tuần lý thuyết = WeekID + 1. Mục có ⏳ là còn chờ thông tin hoặc quyết định (mục 4).
Ngày giao cho An và Hương là đề xuất; hai bạn chỉnh lại cho khớp lịch của mình.

## 1. Mốc cố định

| Ngày | Mốc |
| --- | --- |
| **CN 15/11** | **Xong mọi thứ:** Slide EN bản đủ, video đã đăng, activity bản đúng, kịch bản thuyết trình + live demo; tập dượt lần 1 |
| ⏳ T2 16/11 – T3 17/11 (dự kiến) | **Trình bày thử với GVTH** (phải trước tuần seminar 23–27/11; không làm: −4/10). Book sau khi đã xong mọi thứ |
| **T5 19/11** | **Trễ nhất đẩy lên Moodle** (≥ 3 ngày làm việc trước buổi) + gửi slide cho GV. Bản đúng, không bản tạm |
| **T4 25/11** | **Trình bày** (15 phút gồm demo, activity, Q&A; lố tối đa 3–5 phút) |
| **T4 2/12** | **Trễ nhất nộp S8** (AI Audit, Disclosure ký tên, Reflection; 5 ngày làm việc sau buổi) |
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

### W08 (T7 7/11 – T6 13/11): Viết chương slide, quay clip

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 7/11 – T3 10/11 | M3: Viết chương slide của mình theo khuôn 7 mục (`slides/Khung_deck.md`) + slide audit lỗ hổng mảng mình, **bản đủ** | Ngọc soạn tất cả (AI, A06, A09, SSRF, mở đầu, kiến thức chung: 6/11; Semgrep + A05, A10 và ZAP + A01 từ tài liệu của An, Hương: 12/11, Ngọc chốt để slide không bị chặn); **An duyệt Semgrep + A05, A10; Hương duyệt ZAP + A01** | Chương bản đủ (PR) |
| T7 7/11 – T3 10/11 | M4: Kịch bản clip theo 6 loại (phụ lục C), bám từng mục của chương slide, cho cả 3 tool + lý thuyết chung (Ngọc chốt 6/11) | Hương | Kịch bản clip |
| T3 10/11 – T6 13/11 | Ngọc tự cài và chạy Semgrep, ZAP theo chương slide, làm như người mới; chỗ nào không làm theo được thì sửa chương | Ngọc | Danh sách sửa |
| T4 11/11 – T6 13/11 | M4: Quay clip đủ 6 loại, tốc độ thường; **gửi Hương trễ nhất T6 13/11** | An: Semgrep, Hương: ZAP, Ngọc: AI + lý thuyết chung | Clip thô + mô tả |
| T5 12/11 – T6 13/11 | M3: Ghép deck (chương tool, audit, tổng hợp, kết thúc) bằng `slides/build_md_deck.py`: Xong 12/11, 69 slide EN + VI; PPTX dựng khi nội dung đã chốt | Ngọc | `slides/Seminar_Slides_final.md` + `_vi.md` |
| T5 12/11 – T6 13/11 | M5: Quyết định activity làm gì, web hay quiz, thiết kế (lúc này Ngọc đã nắm chương slide, clip và cách dùng từng tool) | Ngọc | Bản thiết kế |
| **T6 13/11 (24h)** | **Weekly W08** | Cả nhóm | `Group05-08.zip` |

### W09 (T7 14/11 – T6 20/11): Hoàn thiện, trình bày thử, Moodle

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 14/11 – CN 15/11 | M4: Dựng video từng tool + video tổng quan, thuyết minh EN, timestamp; đăng YouTube; cắt bản `Demo_Screencast.mp4` (5–8 phút, ≤ 100 MB) cho Moodle | Hương (dựng), mỗi người duyệt lời đọc phần mình | Playlist + timestamp + mp4 |
| T7 14/11 – CN 15/11 | M5: Activity bản đúng (web hoặc quiz) + `activity/Activity_Worksheet.md` và đáp án khớp với bản đó | Ngọc | Link chạy thử |
| T7 14/11 | M6: Kịch bản thuyết trình bản đủ + kịch bản live demo từng bước (phụ lục E); slide video (link + timestamp); `demo/Demo_Videos.md` | Mỗi người phần mình, Ngọc ghép | Runbook + deck có link video |
| **CN 15/11** | **Xong mọi thứ; tập dượt lần 1**, bấm giờ 15 phút, chấm bằng phiếu của lớp; chạy thử activity | Cả nhóm | Danh sách sửa |
| T2 16/11 | Sửa theo tập dượt; rà User_Guide cho khớp slide và video (mỗi người mục của mình); **book lịch trình bày thử với GVTH** | Cả nhóm; Ngọc liên hệ | Lịch hẹn |
| ⏳ T2 16/11 – T3 17/11 | **Trình bày thử với GVTH** (theo lịch book được) | Cả nhóm | Góp ý GVTH |
| T4 18/11 | Sửa theo góp ý GVTH; chạy thử activity với 2–3 bạn ngoài nhóm; xuất PPTX/PDF; đóng gói Moodle: User_Guide.md, Demo_Screencast.mp4, Activity_Worksheet.md, Seminar_Slides.pptx | Cả nhóm; Ngọc đóng gói, Hương xuất mp4 | Bộ file |
| **T5 19/11** | **Đẩy lên Moodle; gửi slide cho GV** | Ngọc | Đã đăng |
| **T6 20/11 (24h)** | **Weekly W09** | Cả nhóm | `Group05-09.zip` |

Nếu trễ trong W08–W09: Giữ đủ chương tool, video, activity cho Moodle 19/11; phần tổng hợp và slide phụ làm gọn lại.

### W10 (T7 21/11 – T6 27/11): Trình bày

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 21/11 – T2 23/11 | Tập dượt cuối, bấm giờ 15 phút, chấm bằng phiếu của lớp; sửa nhỏ nếu GV góp ý | Cả nhóm | |
| T3 24/11 | Kiểm thiết bị; reset dữ liệu EShop; thử link/QR activity; video dự phòng offline; bản in worksheet dự phòng | Cả nhóm | Checklist buổi trình bày |
| **T4 25/11** | **Trình bày** | Cả nhóm | |
| T5 26/11 – T6 27/11 | S8: Ngọc soạn khung [AI-02] (≥ 600 từ, 5 mục) theo template môn; mỗi người bắt đầu phần mình; ⏳ `Audience_Feedback_Aggregated.md` nếu cần | Ngọc soạn khung, mỗi người viết phần mình | Bản nháp |
| **T6 27/11 (24h)** | **Weekly W10** | Cả nhóm | `Group05-10.zip` |

### W11 (T7 28/11 – T6 4/12): S8, bắt đầu phần cho bản cuối

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 28/11 – T3 1/12 | S8: Hoàn thiện [AI-02]; [AI-03] mỗi người ký tên PDF; [AI-04] + `Final_Reflection.md` (300 từ, tiếng Anh) | Mỗi người | Bộ S8 |
| **T4 2/12** | **Nộp S8** | Ngọc | Đã nộp |
| T4 2/12 – T6 4/12 | Sửa slide, User_Guide, video theo góp ý buổi 25/11 và kết quả form; M1: Bắt đầu chạy lại paper (phụ lục A) | Mỗi người phần mình | |
| **T6 4/12 (24h)** | **Weekly W11** | Cả nhóm | `Group05-11.zip` |

### W12 (T7 5/12 – T6 11/12): Bản cuối 100%

| Ngày | Việc | Ai | Kết quả |
| --- | --- | --- | --- |
| T7 5/12 – T3 8/12 | M1: Chạy lại paper trên benchmark của paper, thử trên EShop; Ngọc xem kết quả rồi quyết định đưa vào User_Guide và slide ở đâu | Mỗi người | Bảng so sánh + lệnh |
| T7 5/12 – T3 8/12 | M2 và phần 10% còn lại: PoC A06 #42–#44; A09 thử đăng nhập sai; Prompt C (fix AI vs fix thật) cho A06, A01; `semgrep login` + `fp-check`; bản slide VI | Ngọc, An, Hương | Cho bản cuối |
| T4 9/12 – T5 10/12 | Đóng gói bản cuối: 7 hạng mục, chỉ file nộp, xếp theo thứ tự, tên `GroupID_ZipTool`, > 20 MB thì chia | Ngọc | Zip bản cuối |
| **T6 11/12** | **Nộp bản hiệu chỉnh cuối 100%** | Ngọc | Đã nộp |
| **T6 11/12 (24h)** | **Weekly W12 (cuối cùng)** | Cả nhóm | `Group05-12.zip` |

## 4. Còn mở ⏳

Các mục đã chốt (ngày trình bày, thời lượng, activity, quyết định họp 3/11) đã ghi ở `admin/Yeu_cau_mon_hoc.md` và trong lịch tuần, không nhắc lại ở đây. Họp 3/11 chưa chốt 4 mục dưới đây.

1. **Weekly:** Ghi chú cũ "trừ W12" ứng với tuần nào (hiện tại: nộp mỗi tuần tới 24h T6 11/12).
2. **Cách chạy paper A06 (YuraScanner):** (a) trả phí OpenAI API, (b) API tương thích miễn phí hoặc model tự chạy, (c) đổi paper. Chi tiết ở phụ lục A.
3. **An và Hương:** Bổ sung việc dở của mình mà file này chưa thấy (file này chỉ dựa trên repo). Hương đã bổ sung trong `admin/weekly/W07/23120046.md` (6/11): Phần DAST chỉ dùng ZAP, không làm Burp (đề T09 mục 3 cho chọn một tool chính, đề xuất S1 đã duyệt); paper A01 chưa chọn giữa RestTestGen, BACScan hoặc paper khác có code; bỏ timestamp video cũ; lời đọc video Lần 2 đã được An, Ngọc duyệt. ⏳ An chưa bổ sung.
4. **Hỏi GV/TA:** Có cần nộp `Audience_Feedback_Aggregated.md` không.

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
- **Vào được ngay** bằng QR/link chiếu sẵn, không đăng nhập: activity trên lớp chỉ có khoảng 4 phút.
- Giữ worksheet md/pdf làm tài liệu đọc trước và bản in dự phòng.
- Phiếu đánh giá buổi trình bày là Google Form của Khoa, không làm lại trên web của nhóm.

### E. Kịch bản thuyết trình, live demo và tập dượt (M6)
- **Kịch bản thuyết trình (họp 3/11):** Liệt kê từng phần theo thứ tự, ai trình bày, nói ý gì, thao tác gì (mở slide nào, chạy lệnh nào, chuyển sang video dự phòng lúc nào), thời gian mỗi phần. Dàn ý ở W07 cùng khung deck; bản đủ T7 14/11.
- **Chia 15 phút (đề xuất, chốt khi tập dượt):** Demo + giải thích ~8 phút (Semgrep, ZAP, AI, mỗi phần ~2,5 phút, đủ 1 tính năng truyền thống + 1 tính năng AI) | Activity ~4 phút | Q&A + tổng kết ~3 phút. Phần lố dồn vào Q&A, không kéo dài demo.
- Kịch bản live demo từng bước, lệnh dán sẵn, dữ liệu EShop reset trước buổi; video dự phòng nếu mất mạng.
- Phân vai (gợi ý của Briefing): thuyết trình, demo, điều phối activity, bấm giờ. Tùy chọn: cheat-sheet 1 trang.
- Mỗi người tự demo được tool của mình mà không cần người khác.
- **Mỗi buổi tập, người nghe chấm bằng đúng phiếu của lớp** (8 tiêu chí 1–5 + điểm tổng 1–10, `admin/Yeu_cau_mon_hoc.md` mục 4); sửa tiêu chí nào dưới 4.
