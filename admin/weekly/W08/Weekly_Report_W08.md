# Weekly Report: Group05, tuần thực hành 08

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Tuần báo cáo:** Thứ Bảy 07/11 đến thứ Sáu 13/11/2026.
- **Giai đoạn:** Hoàn thiện bản cuối 100% (W06 đến W12): Làm slide bản đủ, kịch bản video, chuẩn bị quay clip. Buổi trình bày T4 25/11; Moodle T5 19/11.

## 1. Thành viên và phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP + dựng video |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối + slide |

## 2. Công việc đã làm trong tuần

### Cả nhóm: Quyết định trong tuần
- **12/11:** Slide là việc của Ngọc (để slide không bị chặn); mỗi file bản cuối chỉ một người sửa, người khác góp ý trong PR (bảng "Ai sửa file nào", `admin/Roadmap_W06-W12.md`).
- **13/11 (Ngọc duyệt deck):** Slide để trình chiếu (ít chữ, ảnh kết quả thật, chi tiết trong speaker notes); phần lỗ hổng dạy cách tìm thay vì liệt kê lỗi; một slide video chung; failure modes ≥ 3 mỗi tool (`admin/Yeu_cau_mon_hoc.md` mục 7).

### An (23120017): Paper, góp ý slide, quay clip Semgrep
- Đọc paper và repo code cho mảng mình (`23120017/paper_notes.md`): Graph.js (A05) không có SQLi, XSS nên dự kiến 0 finding trên EShop; ESSS (A10) có artifact đầy đủ nhưng chỉ phân tích C/C++. Đề xuất chọn paper chờ nhóm chốt.
- Góp ý slide phần Semgrep, A05, A10 (`23120017/gop_y_slide.md`): Deck 12/11 10 ý (giữ làm lịch sử vì deck đã thay); deck mới 46 slide 8 ý, 1 ý nên sửa (notes VI của slide A05 PoC còn sót câu tiếng Anh). Duyệt lời đọc phần Semgrep trong kịch bản video (2 chỗ cần sửa, Hương đã áp dụng ở `fa6bb9d`); đo thời gian quét 2,5–3 phút mỗi lệnh, nên đề xuất lại cách chạy live demo.
- Chạy lại mọi lệnh Semgrep sẽ quay bằng Docker 1.180.0 (`23120017/semgrep_rerun_13-11.txt`): `p/owasp-top-ten` 3 findings, custom rule 20 findings, `semgrep --test` 2/2 và 1/1, khớp slide.
- Quay 14 clip Semgrep (cảnh `[REC]` của `semgrep_02` đến `semgrep_06`, đủ các cảnh quay bổ sung), tự chạy PoC khi quay (5/5 PASS); clip để trong thư mục Drive chung, kèm bảng mô tả từng clip.
- Commit: `929a484` (PR #24), `52f181b`, `1cddda5`, `4c76ae1`, `09a1add`, `d92ca2a` (PR #28).

### Hương (23120046): Kịch bản video bản cuối, góp ý slide
- **Kịch bản video bản cuối** `demo/video-script.md` (PR #26): 22 video quay riêng (video lý thuyết chung; mỗi tool 1 video "vì sao chọn tool" và 6 video đúng 6 loại GV yêu cầu), mỗi cảnh ghi loại `[ANIM]` / `[REC]`, hình, lý do và lời đọc; dùng được cho cả live demo; bổ sung lý thuyết còn thiếu so với slide.
- Dùng lại 28 clip Lần 2 cho phần demo chính (An 8, Hương 15, Ngọc 5); bản quay chậm hơn bổ sung sau.
- Đổi tên file trong `demo/` sang tiếng Anh, chữ thường; gộp ghi chú lý thuyết và clip của Ngọc vào kịch bản quay Lần 2.
- Góp ý deck 46 slide cho mảng ZAP, A01 (`23120046/slide-review.md`, 7 ý, 3 ý nên sửa); cập nhật kịch bản theo deck mới (`6352490`).
- Duyệt và merge PR #24, #25, #27.

### Ngọc (23120061): Slide bản cuối, điều phối
- Dựng tuần W08 (`3bd0c5f`); ghi quyết định 12/11 và bảng "Ai sửa file nào" (`7bd0dee`, `223f76e`, `b5aa423`).
- **Deck bản 12/11** (69 slide, EN + VI): Soạn chương Semgrep, ZAP, audit A05/A10/A01 từ User_Guide và `scripts/` của An, Hương, cùng phần tổng kết; script ghép và dựng PPTX (7 commit `dcacd1d` → `7bc3af2`).
- **Deck bản cuối 13/11** (46 slide mỗi bản, Ngọc duyệt): Làm lại theo kiểu trình chiếu, một nguồn `slides/deck/content.js` cho cả EN và VI, 14 ảnh kết quả thật cắt từ minh chứng của nhóm; phần lỗ hổng mở bằng bảng "dấu hiệu → cách tìm", mỗi lỗ hổng có slide cách tìm (lệnh + output thật, chạy lại 13/11) rồi PoC; thay deck cũ, xuất PDF (`577e38f`, `810e63c`, `da6d5ce`, `b88490f`; PR #27).
- Ghi quyết định 13/11 (`b7d0b27`); merge PR #26; gộp weekly W08.

## 3. Sản phẩm (trong repo)

- Slide: `slides/Seminar_Slides_final.pptx` / `.pdf` / `.md` (EN) và `Seminar_Slides_final_vi.*` (VI), nguồn `slides/deck/`.
- Video: `demo/video-script.md` (kịch bản 22 video), `demo/demo-videos.md`.
- Kế hoạch và yêu cầu: `admin/Roadmap_W06-W12.md`, `admin/Yeu_cau_mon_hoc.md`, `slides/README.md`, `slides/Khung_deck.md`.
- Minh chứng của thành viên: `23120017/` (paper, góp ý slide, output Semgrep chạy lại 13/11), `23120046/` (góp ý slide).
- Ghi chú tuần + log AI: `23120017.md`, `23120046.md`, `23120061.md` và các file `_prompt_log.md` đi kèm.

## 4. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: `Git_Commit_Log_Total.md` (mục 2 là commit của tuần này).
- PR trong tuần, đều đã merge: #24 và #28 (`an/w08`), #25 (`huong/w08`), #26 (`huong/video-script`), #27 (`ngoc/chapter-tools`).

## 5. Kế hoạch tuần tới (W09: thứ Bảy 14/11 đến thứ Sáu 20/11)

| Người | Việc |
| --- | --- |
| An | Gửi lệnh + ý nói cho phần live demo Semgrep, chốt lệnh chạy live ở buổi tập CN 15/11; chạy thử activity với bạn ngoài nhóm (T4 18/11) |
| Hương | Dựng video từng tool + bản `Demo_Screencast.mp4` (T7 14 – CN 15/11); danh sách video + link; gửi phần live demo của mình; chạy thử activity với bạn ngoài nhóm |
| Ngọc | Tự cài và chạy Semgrep, ZAP như người mới theo deck; quay bổ sung clip AI bản chậm có chú thích; sửa slide theo góp ý của An, Hương; đối chiếu OWASP Web Security Testing Guide; activity bản đúng (web hoặc quiz); kịch bản thuyết trình bản đủ; điền link video vào slide; book và trình bày thử với GVTH; đẩy lên Moodle T5 19/11 |
| Cả nhóm | Tập dượt lần 1 CN 15/11 (bấm giờ, chấm bằng phiếu của lớp) |

## 6. Khó khăn và lưu ý

- Deck 12/11 quá nhiều chữ, không hợp để trình chiếu: Làm lại cả deck ngày 13/11; An, Hương đã góp ý lại cho deck mới.
- Mỗi lệnh quét Semgrep mất 2,5–3 phút trên máy An: Cần chốt lệnh nào chạy live, lệnh nào dùng video dự phòng (tập dượt CN 15/11).
- Kịch bản video xong ngày 13/11, trễ so với đề xuất T3 10/11; hạn gửi clip dời sang sáng T7 14/11. Thời gian dựng video và tập dượt trước CN 15/11 khá sát.
- Còn chốt: Slide video (4 nhóm video hay 22 video), activity web hay quiz, paper cho A05, A10.
