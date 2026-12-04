# Yêu cầu môn học và quy ước nhóm (Group05, T09 Security Testing)

File gốc để cả nhóm đối chiếu trước khi làm và trước khi nộp. Mỗi yêu cầu ghi nguồn. Khi các nguồn mâu thuẫn, mục 7 ghi nhóm đã chốt theo hướng nào.
Cập nhật: 13/11/2026 (Ngọc). Có yêu cầu mới thì thêm vào đây trước, rồi mới sửa kế hoạch.

## 1. Tinh thần chấm điểm (yêu cầu bổ sung, 24/10/2026)

> Seminar là để **hướng dẫn những bạn chưa có thời gian tìm hiểu chủ đề**: cách tiếp cận hợp lý, kèm thể hiện trình độ của nhóm. Bài trình bày quá ngắn gọn, chỉ khoe kết quả, **không ghi rõ các bước thực hiện** sẽ không được điểm cao.

Hệ quả: Mọi sản phẩm (slide, video, User_Guide, activity) phải cho người mới **làm theo được từng bước**, không chỉ đọc kết quả.

## 2. Bốn yêu cầu cụ thể (yêu cầu bổ sung, 24/10/2026)

1. **Gửi slide hoặc gặp GV trước 3–4 ngày**, vì GV cần thời gian sắp xếp và nhóm cần thời gian sửa ra bản final.
2. **Nhiều video demo:** Setup, các khái niệm cơ bản trong tool, demo đơn giản, demo trường hợp phức tạp, demo các trường hợp tool **không xử lý được**. **Nhớ có data-driven.** Nếu chỉ làm 1 video thì phải **annotate timestamp rõ ràng**. Cả nhóm chỉ nộp 1 video 2–3 phút sẽ bị đánh giá thấp.
3. **GV đọc mọi thứ bắt đầu từ slide.** Slide không chỉ có lý thuyết mà phải **nhắc tới các video, có tóm tắt từng video** ngay trong slide.
4. **Không tự cài đặt lại paper.** Paper thường có sẵn source code: tìm, **chạy lại kết quả đã công bố**, thử trên một số trường hợp test thực tế. Paper không công bố code thì nên **tìm paper khác**. Tự cài đặt lại được từ nội dung paper thì cũng rất tốt.

## 3. Nộp bài seminar

**Danh sách file nộp** (Lần 2, 24/10; bản hiệu chỉnh cuối 100%, WeekID W12 = 7–11/12, nộp lại toàn bộ):

| # | Hạng mục | Định dạng |
| --- | --- | --- |
| 1 | Slide (GV bắt đầu đọc từ slide) | Markdown + PowerPoint + PDF |
| 2 | Báo cáo | Markdown + PDF |
| 3 | Demo video links | Markdown |
| 4 | Scripts / source codes | Mã nguồn |
| 5 | Seminar contribution | File Excel theo template môn `Seminars/2022-2023-HK2-GroupXX-Project Contribution.xlsx` |
| 6 | Git commit log | Markdown |
| 7 | AI usage declaration | Markdown + PDF |

- **Tên file nén:** `GroupID_ZipTool` (vd `Group05_7-Zip.zip`), ZipTool = công cụ nén để GV giải nén được.
- **File > 20 MB:** Dùng công cụ split and compress để chia file.
- **Chỉ nén đúng các file nộp**, xếp theo thứ tự danh sách trên, tên rõ ràng (vd `1_Slides/`, `2_Report/`…), không nén cả repo.
- **Link nộp bản cuối 100%** (Ngọc chép 4/12/2026): Tối đa **20 file**, mỗi file **≤ 20 MB**, tổng ≤ 400 MB; **không nộp Google Drive**. File > 20 MB thì dùng tool split and compress để chia, ghi rõ ZipTool trong tên file để GV giải nén được. Seminar contribution dùng template Google Sheet của môn (cùng mẫu `2022-2023-HK2-GroupXX-Project Contribution`: sheet Summary + Tasks). Slide PDF + PPTX đã khoảng 19 MB nên zip bản cuối phải chia nhiều phần (7-Zip, `Group05_7-Zip.zip.001`, `.002`...).
- **S8 không có mục nộp riêng** (Ngọc 4/12/2026): [AI-02], [AI-03], [AI-04], `Final_Reflection.md` đi chung gói bản cuối, trong hạng mục 7 (AI usage declaration).
- **Quyết định 4/12/2026 (Ngọc), cho bản cuối:** Không chạy lại paper (M1) và bỏ phần 10% tự đặt hồi Lần 2 (M2), vì không nằm trong các lỗi bị trừ tự động. Seminar contribution điền như Lần 2 (task của cả 3 người từ đầu dự án tới W12, hash commit làm minh chứng, giờ tính như Lần 2).

**Mốc và điểm trừ** (`docs/de-bai/FITHCMUS-SoftwareTesting-SeminarRequirements.md`):
- Nộp bài chấm điểm (Lần 2) không đạt 90% nội dung chính thức: **−3/10**.
- **Trình bày thử trước Tuần seminar** với GVTH: không làm **−4/10**.
- **Nộp bài hiệu chỉnh cuối môn: Tuần 12** (Ngọc xác nhận 29/10: bản cuối 100% nộp ở **WeekID W12 = tuần lý thuyết W13 = 7–11/12**), nộp lại toàn bộ nội dung seminar.
- Slide là tài liệu đầu mối GV đọc, phải đầy đủ, tránh quá ngắn (5–10 trang). Slide chữ to, nền trắng chữ đen; video nền trắng chữ đen, có thuyết minh rõ ràng.
- Video quay clip, đăng YouTube, nộp link và **đề cập rõ ràng các clip demo trong slide**.
- Báo cáo, slide, demo phải do nhóm tự trải nghiệm và ghi nhận, không lấy tài liệu hay clip của người khác làm kết quả.

## 4. Seminar_Guide và Briefing (khung chung của môn)

**8 giai đoạn:** S1 proposal (xong), S2 duyệt (xong), S3 nghiên cứu + chạy trên EShop, S4 User_Guide + screencast, **S5 chia sẻ trước ≥ 3 ngày làm việc**, S6 trình bày, S7 feedback của lớp, **S8 AI Audit trong 5 ngày làm việc sau buổi trình bày**.

- **S3 (Briefing):** Mọi thành viên phải tự demo được tool, không cần người khác. Đo số liệu: thời gian cài, thời gian chạy, tỉ lệ flaky.
- **S4 User_Guide:**
  - **Mục bắt buộc:** Introduction, Installation (lệnh chính xác, ghi chú theo hệ điều hành, ≥ 1 ảnh), First Test (chạy trọn trên EShop trong ≤ 15 bước), Advanced Usage, Troubleshooting (≥ 3 lỗi thật + cách sửa), **Failure Modes (≥ 3 cách tool đánh lừa người dùng)**, References. Viết tiếng Anh.
  - **Screencast:** 5–8 phút, 1080p (tối thiểu 720p), ≤ 100 MB, thuyết minh tiếng Anh, không nhạc nền, terminal/IDE thật, không dựng giả.
- **S5:** Đẩy lên Moodle **User_Guide.md, Demo_Screencast.mp4, Activity_Worksheet.md, Seminar_Slides.pptx** ≥ 3 ngày làm việc trước buổi trình bày.
- **S6 (buổi trình bày):**
  - Live demo trên terminal/IDE thật (không chiếu slide, không phát video quay sẵn thay cho live; TA (trợ giảng, xem phân công trên Moodle) có kiểm), có video dự phòng nếu mất mạng.
  - **Rule of pairing:** Demo ít nhất 1 tính năng tool truyền thống + 1 tính năng AI.
  - *Gợi ý (tips) của Briefing, không phải yêu cầu chấm:* Phân vai (thuyết trình, demo, điều phối activity, bấm giờ); in worksheet cho nhóm không có laptop; phát cheat-sheet 1 trang. Nhóm làm activity trên web (mục 7), nên in worksheet chỉ là dự phòng.
- **S7:** Lớp đánh giá nhóm trình bày (Briefing có mẫu minute paper (a)/(b)/(c), **thực tế đã thay bằng Google Form của Khoa**, xem ngay dưới). `Audience_Feedback_Aggregated.md` vẫn nằm trong danh sách deliverable của Seminar_Guide (mục 4). ⏳ Hỏi GV/TA: Nhóm còn phải nộp file này không, hay kết quả form đã thay; nếu phải nộp thì cần xin kết quả form của buổi Group05.
- **Phiếu đánh giá thật của lớp** (Google Form "2026-Software-Testing-LQVU-Seminar-Feedback Form" của Khoa CNTT, mỗi nhóm khán giả điền cho nhóm trình bày; Ngọc chép lại 29/10/2026). Thay cho mẫu minute paper trong Briefing:

  | # | Tiêu chí (thang 1–5: Cần cải thiện, Tạm được, Đạt yêu cầu, Tốt, Xuất sắc) |
  | --- | --- |
  | 1 | Phần mở đầu gây chú ý, thu hút người nghe |
  | 2 | Tổng quan về chủ đề rõ ràng, mạch lạc |
  | 3 | Cấu trúc hợp lý, dễ theo dõi từ đầu đến cuối |
  | 4 | Giải thích rõ, có ví dụ phù hợp và cụ thể |
  | 5 | Tài liệu trình chiếu (slide, demo) thiết kế chuyên nghiệp, dễ hiểu |
  | 6 | **Đúng giới hạn thời gian (trong vòng 30 phút)** |
  | 7 | Thông tin hữu ích, thực tiễn, gợi mở tư duy |
  | 8 | Kết thúc bằng phần tổng kết ngắn gọn, ý nghĩa |

  Câu hỏi mở: Phần ấn tượng hoặc đáng giá nhất (bắt buộc); 3 điều quan trọng học được (bắt buộc); góp ý cải thiện (không bắt buộc); **điểm tổng thể 1–10** (bắt buộc).
  Nhóm mình cũng phải điền phiếu này cho mỗi buổi của nhóm khác (tính điểm danh).
- **S8:** [AI-02] AI Audit Report (5 mục, ≥ 600 từ), [AI-03] AI Disclosure (PDF ký tên từng người), [AI-04] Reflective Statement (300 từ tiếng Anh); `Final_Reflection.md` (300 từ tiếng Anh). Template ở `Homeworks/AI Templates/_En/`: điền trực tiếp, không viết lại, ký tên thật.
- **Peer review:** Seminar_Guide mục 8 mô tả `Peer_Review.md` (nhóm đọc User Guide + video của 2 nhóm partner, viết ≥ 3 điểm mạnh, ≥ 3 góp ý, 1 câu hỏi). **Lớp mình làm peer review bằng chính Google Form đánh giá ở trên** (Ngọc xác nhận 29/10), không viết `Peer_Review.md` riêng. Mỗi buổi seminar của nhóm khác, Group05 điền form cho nhóm đó.
- **Dự khán:** Mỗi nhóm phải dự ≥ 8/10 buổi seminar và điền form đánh giá mỗi buổi; vắng > 2 buổi thì điểm seminar bị **chặn ở 70%**.
- **Rubric (20% môn):** Tool survey 10%, Depth of study 15%, **User guide 20%**, Live demo 15%, **Hands-on activity 20%**, Q&A 10%, AI Audit 10%.
- **6 lỗi bị trừ tự động:** Dán output AI không sửa; chỉ demo tool truyền thống hoặc chỉ AI; thiếu Failure Modes; quay sẵn thay cho live demo; activity không xong trong 25 phút; thiếu AI Disclosure hoặc [AI-02] trống.
- **AI policy (Category 5):** Mọi sản phẩm AI phải được người review và sửa; mọi khẳng định công khai phải kiểm chứng được và **trích nguồn gốc, không trích AI**; không dán key, MSSV, nội dung bí mật vào AI; không dùng AI bịa feedback hay điểm danh.

## 5. Đề T09 và note bổ sung (16/10)

- **Đề T09:** Chạy ZAP baseline và triage; Semgrep với ruleset OWASP Top 10; tái hiện ≥ 2 lỗi thật thành test case (SQLi, XSS hoặc auth yếu); dùng AI soạn PoC và bản sửa, **audit cả hai**; bàn về ranh giới tester, developer, SOC. Activity "False-Positive Triage Sprint": 12 finding, ≤ 25 phút, nhóm khác tự làm được không cần nhóm mình.
- **Note 16/10:** Mỗi lỗ hổng theo **khung 7 bước** (`admin/Phan_cong.md`): là gì + nguyên lý vi phạm, CVE ≤ 5 năm, phát hiện thủ công, phát hiện bằng tool (truyền thống + AI), **research paper CORE/CCF ≥ B, ≤ 5 năm**, PoC + fix (AI vs thật), failure modes.

## 6. Báo cáo hằng tuần (GVTH)

- Mỗi tuần mỗi người bỏ vào `admin/weekly/W<ID>/`: `<MSSV>.md` (AI usage, công việc, minh chứng) + `<MSSV>_prompt_log.md` (log AI của riêng tuần đó) + thư mục ảnh. Chi tiết: `admin/README.md`.
- **Quy định file nộp weekly (form nộp bài của lớp, Ngọc chép lại 30/10):**
  - Tên file `GroupID-WeekID.zip`, WeekID là **số** tuần thực hành, không có chữ W (tuần 2 lý thuyết = tuần 1 thực hành). Ví dụ đúng: `Group02-03.zip`. Của nhóm: `Group05-06.zip`.
  - **AI Usage Declaration** (md **và** pdf/html/slide): Tool AI đã dùng trong tuần, quá trình dùng AI, chat log với AI. Không dùng AI thì vẫn phải có file này và ghi rõ là không dùng.
  - **Git Commit Log Total** (md **và** pdf/html/slide): Danh sách commit tổng cộng từ đầu project + của từng thành viên. **Đầu file ghi rõ git username nào ứng với MSSV và họ tên của SV nào.**
  - Các file báo cáo liên quan, screenshot app, video demo để minh chứng kết quả làm việc trong tuần.
  - **Cả 3 mục trên đều phải có file text cho AI quét VÀ file trình bày dễ đọc cho GV** (vd md + pdf).
- Ngọc gộp `AI_Usage_Declaration` + `Weekly_Report` + `Git_Commit_Log_Total`, xuất pdf cho mọi file md nộp kèm (kể cả ghi chú và chat log từng người), nén `Group05-<số tuần>.zip` bằng `draft/tools/package_weekly.py`, nộp trước **24h thứ Sáu**. Vì vậy **tuần tính từ thứ Bảy đến thứ Sáu** (Ngọc chốt 29/10). WeekID = tuần lý thuyết − 1 (W04 = 12–16/10).
- **Tuần đã nộp seminar thì không nộp weekly** (đã áp dụng W05).
- **Nộp mỗi tuần tới 12/12/2026** (Ngọc xác nhận 29/10). Tuần lý thuyết W06 không nộp vì đã nộp seminar Lần 2. ⏳ Còn hỏi: "trừ W12" ghi trước đây ứng với tuần nào, vì tuần 30/11–4/12 vẫn nộp. Tài liệu môn đánh số theo **tuần lý thuyết**, thư mục weekly của nhóm theo **WeekID = tuần lý thuyết − 1**:

  | Tuần lý thuyết | WeekID (thư mục) | Ngày | Weekly |
  | --- | --- | --- | --- |
  | W06 | W05 | T7 17/10 – T6 23/10 | Không nộp: đã nộp seminar Lần 2 |
  | W07 | W06 | T7 24/10 – T6 30/10 | Nộp |
  | W08–W11 | W07–W10 | T7 31/10 – T6 27/11 | Nộp |
  | W12 | W11 | T7 28/11 – T6 4/12 | Nộp |
  | W13 | W12 | T7 5/12 – T6 11/12 | Nộp, hạn cuối 24h T6 11/12 (00h 12/12); cùng tuần nộp bản cuối 100% |

- **Buổi trình bày của Group05: Thứ Tư 2/12/2026** (tuần weekly W11). Ngọc báo 20/11: Lớp nghỉ tuần W09 (14–20/11) nên lịch lớp lùi 1 tuần, buổi T4 25/11 dời sang T4 2/12. Trước đó (6/11) ngày trình bày là T4 25/11, theo bảng đăng ký chủ đề của lớp (T9, 2 nhóm: 2, 5, trình bày tuần lý thuyết 11). Mốc tính từ ngày này ở `admin/Roadmap_W06-W12.md` mục 1 và 3:
  - Trình bày thử với GVTH: Phải xong trước tuần seminar (30/11–4/12). Chưa book: Nhóm làm xong mọi thứ rồi mới book (Ngọc 6/11). Nhóm book lịch T2 23/11 – T3 24/11; ngày trình bày thử do GVTH xếp, chưa biết (Ngọc 20/11).
  - Moodle (≥ 3 ngày làm việc trước buổi, tức trước T6 27/11, T2 30/11, T3 1/12): Trễ nhất **T5 26/11**. Gửi slide cho GV (trước 3–4 ngày) cùng ngày.
  - S8 (5 ngày làm việc sau buổi: 3, 4, 7, 8, 9/12): Trễ nhất **T4 9/12**.
  - Không đổi theo lần lùi lịch (Ngọc 20/11): Bản cuối 100% vẫn nộp T6 11/12; weekly vẫn nộp mỗi tuần tới 12/12, giữ số tuần (tuần nghỉ vẫn nộp `Group05-09.zip`).

## 7. Quy ước nhóm và quyết định đã chốt

- **Git:** Việc trong phân công đi qua nhánh + PR (An hoặc Hương duyệt), merge kiểu "Create a merge commit". Chỉ file điều phối trong `admin/` mới commit thẳng `main`. Mỗi bước một commit, message tiếng Anh dạng `[khu vực] mô tả`. Ai làm người đó commit bằng tài khoản của mình.
- **Kiểm chứng:** Không bịa số liệu; mọi khẳng định trỏ được tới file, lệnh hoặc nguồn gốc; ghi rõ giới hạn (vd lượt chạy AI không độc lập).
- **Ngôn ngữ:** User_Guide, thuyết minh video, Final_Reflection: tiếng Anh. Slide làm 2 bản EN + VI, sinh từ cùng một nguồn `slides/deck/content.js` (Ngọc làm, 13/11). Cách cũ (mỗi người viết chương trong `slides/chapters/`, Ngọc chốt 6/11) đã bỏ cùng thư mục đó. Activity viết tiếng Việt, nội dung thẻ giữ tiếng Anh. Bài audit A06/A09/SSRF có 2 bản EN + VI, sửa bản nào sửa luôn bản kia.
- **Định dạng:** Không dùng "—" và "·" trong văn bản nhóm tự viết; viết hoa chữ đầu sau dấu ":".
- **Quyết định 29/10/2026 (Ngọc), cho bản cuối:**
  - **Bỏ giới hạn 15 slide** (Seminar_Guide chỉ là gợi ý) để slide hướng dẫn được người mới, theo mục 1 và 2.3. Lúc trình bày 20 phút vẫn cần một đường đi ngắn qua các slide chính.
  - **Activity làm thành trang web** cho lớp làm trực tiếp, thay cho phiếu giấy (vẫn giữ bản in cho nhóm không có laptop, theo Briefing). Đã sửa ở họp 3/11: Web nếu làm được, không thì quiz.
  - **Video demo phục vụ thuyết trình trên lớp:** Chi tiết, tốc độ thường, dễ theo; **tự làm cả phần lý thuyết, công cụ, cách cài** để dự phòng, không phụ thuộc nhóm T09 còn lại.
- **Quyết định họp nhóm 3/11/2026 (cả nhóm):**
  - **Quay lại toàn bộ video theo kịch bản mới:** Có phần cài đặt và từng bản demo chạy riêng, dùng làm bản dự phòng cho phần trình bày trên lớp.
  - **Làm lại slide:** Đầy đủ, chi tiết, dễ hiểu, để người mới hoàn toàn xem và tự làm theo được; có đủ mọi phần, kể cả phần lý thuyết đã chia cho nhóm T09 kia (chỉ làm bản dự phòng).
  - **Thêm kịch bản thuyết trình:** Gồm những phần nào, trình bày ra sao, thao tác gì ở từng bước.
  - **Activity:** Làm trang web cho lớp thực hành nếu làm được; nếu không thì dùng quiz. Chọn theo nội dung activity (thay cho quyết định 29/10 "activity làm thành trang web").
  - Các mục còn mở khác ở `admin/Roadmap_W06-W12.md` mục 4 chưa chốt trong buổi họp này.
- **Quyết định 6/11/2026 (Ngọc), sau khi biết ngày trình bày là 25/11:**
  - **Tập trung vào các yêu cầu chính của seminar.** Chạy lại paper (M1) làm sau buổi trình bày, cho bản cuối 11/12. Kết quả paper đưa vào slide sau khi Ngọc đã xem.
  - **Deck tập trung vào tool kiểm thử:** Trọng tâm là 3 chương tool + audit Nhóm A; không có phần cài EShop; activity chỉ 1 slide link/QR; kết thúc gọn (`slides/Khung_deck.md`).
  - **Activity làm sau cùng**, khi Ngọc đã nắm slide, video và cách dùng từng tool, nhưng vẫn xong trước Moodle: **Đẩy lên Moodle bản đúng, không đẩy bản tạm.**
  - **Trình bày thử với GVTH:** Xong mọi thứ trước, rồi mới book lịch.
- **Quyết định 13/11/2026 (Ngọc), khi duyệt deck bản cuối (46 slide, `slides/README.md`):**
  - **Slide để trình chiếu:** Ít chữ, tiêu đề là câu kết luận, kết quả dùng ảnh thật (có ảnh thì ưu tiên ảnh, trừ các bước cài tool); lệnh đầy đủ và nguồn để trong speaker notes. Thay cho cách "slide là tài liệu tự học, nhiều chữ" của họp 3/11; phần hướng dẫn chi tiết nằm ở notes và User_Guide.
  - **Dạy cách tìm, không khoe kết quả:** GV không chấm theo số lỗi tìm được (mục 1). Phần lỗ hổng đổi tên "Lỗ hổng trên EShop" (không dùng "Nhóm A" trên slide), mở bằng bảng "dấu hiệu → cách tìm", mỗi lỗ hổng có slide cách tìm (lệnh + output thật) rồi PoC.
  - **Một slide video chung** ở cuối deck, không có slide video trong từng chương. **Một slide Record & Playback, Data-driven, Checkpoints chung** cho 3 tool (bản thử, chốt sau).
  - **Failure modes:** ≥ 3 trường hợp mỗi tool, lấy từ User_Guide §5.
  - **Việc treo (W09):** Đối chiếu OWASP Web Security Testing Guide với cách tìm từng loại lỗi; thiếu thì bổ sung vào slide và User_Guide.
- **Quyết định 20/11/2026 (Ngọc), khi lớp nghỉ tuần W09:** Lùi mọi mốc chuẩn bị và trình bày 1 tuần (tập dượt lần 1 CN 22/11, book lịch trình bày thử với GVTH T2 23/11 – T3 24/11 (ngày thử do GVTH xếp), Moodle T5 26/11, trình bày T4 2/12, S8 T4 9/12). Bản cuối giữ T6 11/12; weekly giữ số tuần, tuần nghỉ vẫn nộp. Lớp nghỉ nhưng nhóm vẫn làm: Tới CN 22/11 chỉ làm việc cần cho buổi demo nội bộ (tập dượt lần 1); Ngọc làm ngay T6 20/11 để có trong weekly W09: Kịch bản thuyết trình + live demo, sửa slide theo góp ý, activity bản chạy được + worksheet và đáp án, tự cài Semgrep và ZAP như người mới, quay bổ sung clip AI bản chậm; cả nhóm rà User_Guide mục của mình cùng ngày; phần hoàn thiện khác (video, WSTG) làm T2 23/11 – T4 25/11. Kịch bản: Ngọc soạn cả phần demo của An, Hương từ slide, User_Guide, `scripts/` và kịch bản quay đã có, rồi hai bạn review, để không bị chặn; book GVTH sau buổi demo nội bộ, thay cho "xong mọi thứ rồi mới book" của 6/11.
- **Thời lượng trình bày (Ngọc xác nhận 29/10):** Mỗi topic thường có 30 phút (đúng như phiếu đánh giá ghi), nhưng T09 có 2 nhóm nên thầy cho **40 phút cho cả topic, mỗi nhóm 20 phút**. Hai nhóm đã chia: **10 phút lý thuyết chung** + **15 phút demo riêng cho mỗi nhóm**. Phần lý thuyết, công cụ, cách cài do nhóm T09 kia lo; Group05 vẫn chuẩn bị bản dự phòng (mục quyết định ở trên). **15 phút của Group05 đã gồm demo, activity và Q&A**; nếu lố thì **chỉ được lố thêm 3–5 phút**. Tiêu chí "đúng giờ" của phiếu áp cho phần này.
