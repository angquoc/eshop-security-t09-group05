# Weekly Report: Group05, tuần thực hành 11

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Tuần báo cáo:** Thứ Bảy 28/11 đến thứ Sáu 4/12/2026.
- **Giai đoạn:** Hoàn thiện bản cuối 100% (W06 đến W12): Sửa slide theo góp ý buổi trình bày thử, trình bày trên lớp T4 2/12. Mốc tiếp theo: S8 T4 9/12, bản cuối T6 11/12.

## 1. Thành viên và phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP + dựng video |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối + slide + activity |

## 2. Công việc đã làm trong tuần

### Cả nhóm
- Nhóm T09 kia bỏ seminar (đã xác nhận với GV), nên Group05 có 30 phút và tự trình bày phần lý thuyết chung. Deck có lý thuyết (trước là deck dự phòng) thành deck trình bày `slides/Seminar_Slides_vi.*`.
- Mỗi người sửa chương của mình theo góp ý buổi trình bày thử với GVTH (27/11); sau đó cả 3 chương lỗ hổng đi theo một khung chung.
- Gửi lại GVTH bản đã sửa (29/11); đăng tài liệu lên Moodle và Facebook lớp (1/12).
- Trình bày trên lớp T4 2/12: Ngọc phần lý thuyết, AI và activity; An phần Semgrep; Hương phần ZAP.

### An (23120017): Chương Injection
- Sửa chương Injection (slide 16 đến 43) và slide A10 của deck theo góp ý GVTH: Định nghĩa và ví dụ EShop cho từng lỗi, tách XSS phản chiếu và lưu trữ; đưa cách tìm lên trước phần chọn tool; thêm slide output tester cần, rule có sẵn, cấu trúc rule, tùy chỉnh rule, nhãn test; code và terminal dùng ảnh từ file và clip thật (PR #46, Ngọc merge 29/11).
- Thêm 2 rule Semgrep cho A10: `eshop-ignored-callback-err` (#61, 18 callback nhận `err` mà không kiểm tra; lệnh grep W04 chỉ ra 14 vì bỏ sót dạng `function (err)`) và `eshop-loop-insert-without-transaction` (#60, `server.js:213`). 6 test case mới, `semgrep --test` ra `4/4` và `1/1`; quét EShop ra 39 finding với 5 rule. Rule nhóm giờ bắt đủ 7 lỗi A05, A10 trong phạm vi (PR #52, Ngọc merge 4/12; output ở `23120017/`).
- Chuẩn bị phần trình bày: Kịch bản và thao tác theo deck cuối, phương án khi lệnh lỗi, 14 câu hỏi đáp.

### Hương (23120046): Phần ZAP, phân quyền
- Sửa phần ZAP (Lỗ hổng 2: Phân quyền) theo góp ý GVTH: 3 dạng lỗi phân quyền (BFLA, BOLA, BOPLA) có tên đầy đủ và ví dụ; nơi dấu hiệu xuất hiện; tiêu chí và lựa chọn tool; Record & Playback, Checkpoints, Data-driven với ZAP Fuzzer viết để người xem tự làm lại không cần script của nhóm; rule ZAP là gì, khi nào cần rule riêng; slide kết quả dẫn bằng ảnh chụp đánh số; best practice có nguồn; ảnh mới từ lần chạy thật. Cập nhật kịch bản cho deck chính (PR #48, Ngọc merge 29/11).
- Slide 38: Viết lại định nghĩa BOLA, BOPLA cho rõ là dữ liệu trong request API; ví dụ BOPLA đổi thành request sửa hồ sơ có thêm `"role": "admin"`, đã kiểm trong code EShop. Bỏ cụm "mã đối tượng" ở slide 40, 45 (PR #51, Ngọc merge 4/12).
- Video demo ZAP v3 (`Group05_T09_ZAP_Demo_v3.mp4`, 20:02, phụ đề tiếng Việt, timeline 10 mốc): Quay lại bằng thao tác tay trên ZAP Desktop thay cho script; thêm clip chạy lại plan, Fuzzer, Requester sau khi sửa code làm bằng chứng; đã che token và tên branch. Video để trên playlist, không đưa vào repo.
- Chuẩn bị demo live và Q&A: Sơ đồ các bước demo ZAP, lời nói từng slide, ôn spider scan, Requester, mã trạng thái HTTP.

### Ngọc (23120061): Deck chính, khung chung, điều phối
- Đổi deck dự phòng thành deck trình bày, sửa phần lý thuyết, Insecure Design, A09, SSRF theo góp ý GVTH (thuật ngữ tiếng Anh, tên paper đầy đủ dưới slide, định nghĩa và ví dụ trọn vẹn, ảnh terminal thật); phần AI viết lại quanh 4 skill; cập nhật kịch bản cho deck 91 slide, 30 phút (PR #47).
- Dựng lại 3 chương lỗ hổng theo một khung chung 9 bước (khái niệm, output tester cần, cách tìm, tiêu chí chọn tool, tool hoạt động ra sao, demo, kết quả và PoC, cách sửa, giới hạn và best practice), xuất lại PDF, PPTX 98 slide (PR #49). Rút đường đi chính (phím `M`) còn 38 slide (PR #50).
- Gỡ conflict, rà và merge PR #46, #48, #51, #52, #53; gửi lại GVTH; soạn và đăng bài Moodle, Facebook; tập phần live skill sáng 2/12; gộp weekly W11.

## 3. Sản phẩm (trong repo)

- Deck trình bày: `slides/Seminar_Slides_vi.html`, `.pdf`, `.pptx` (98 slide, đường đi chính 38 slide). Deck 84 slide cũ ở `archive/slides/deck84/`.
- Kịch bản thuyết trình: `slides/Kich_ban_thuyet_trinh.md`.
- Ảnh chụp thật dùng trong deck: `slides/img_html/`.
- Rule Semgrep của nhóm (5 rule) và test: `scripts/semgrep_eshop_rules.yaml`, `scripts/tests/eshop_rules.test.js`.
- Minh chứng của thành viên: `23120017/` (output quét và test 5 rule ngày 4/12); `23120061/` (sửa slide theo góp ý GVTH, đăng tài liệu, chuẩn bị trình bày).
- Ghi chú tuần + log AI: `23120017.md`, `23120046.md`, `23120061.md` và các file `_prompt_log.md` đi kèm.

## 4. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: `Git_Commit_Log_Total.md` (mục 2 là commit của tuần này).
- PR đã merge trong tuần: #46, #52, #53 (An); #48, #51 (Hương); #47, #49, #50 (Ngọc).
- Video: Playlist YouTube của nhóm (link trên slide playlist của deck).

## 5. Kế hoạch tuần tới (W12: thứ Bảy 5/12 đến thứ Sáu 11/12)

| Người | Việc |
| --- | --- |
| Cả nhóm | S8 (T4 9/12): [AI-02] Audit (≥ 600 từ), [AI-03] Disclosure ký từng người, [AI-04] và `Final_Reflection.md` (300 từ, tiếng Anh). Sửa theo góp ý buổi 2/12 và kết quả form của lớp. Bản cuối 100% và weekly W12 (T6 11/12) |
| An | Phần S8 của mình |
| Hương | Phần S8 của mình |
| Ngọc | Soạn khung S8 [AI-02]; chạy lại paper (M1) nếu kịp; phần 10% còn lại; đóng gói bản cuối (7 hạng mục) |

## 6. Khó khăn và lưu ý

- Tuần W12 dồn việc: S8, chạy lại paper, phần 10% còn lại và đóng gói bản cuối trong 1 tuần. Cần chốt có thu gọn phần chạy lại paper không (`admin/Roadmap_W06-W12.md` mục 4.5).
- Số slide trong kịch bản chưa khớp hẳn deck 98 slide (PR #49, #50 ghi rõ); cần cập nhật trước khi nộp bản cuối.
