# Weekly Report: Group05, tuần thực hành 06

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Tuần báo cáo:** Thứ Bảy 24/10 đến thứ Sáu 30/10/2026.
- **Giai đoạn:** Bắt đầu hoàn thiện bản cuối 100% (W06 đến W12) sau Seminar Lần 2 (nộp 00h 24/10): Tổng hợp yêu cầu, lập kế hoạch, sửa các lỗi nhỏ còn sót từ Lần 2.

## 1. Thành viên và phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối |

## 2. Công việc đã làm trong tuần

### An (23120017): Sửa lỗi tồn đọng (M0), chọn paper A10

- Sửa 3 lỗi còn sót từ Lần 2 trong 1 PR (#16, `5ef36dc`):
  - DOI của paper [P5] trong `report/User_Guide.md` §7.1 thành `10.1109/ICSE48619.2023.00098`.
  - CWE của CVE-2024-4439: §4.5.1 ghi thêm "NVD: CWE-80" cho khớp §7.2.
  - Chú thích `// Run:` trong 2 file test Semgrep: Chạy `semgrep --test` từng file một (tránh lỗi đã ghi ở `scripts/tests/README.md`); chạy lại 2/2 + 1/1 PASS.
- Đề xuất paper thay cho paper C++ (không có code) ở mảng A10: ESSS (USENIX Security 2024, có code). Sẽ chốt ở buổi họp 3/11.

- Sinh lại prompt log W06 nguyên văn từ log phiên Claude Code (PR #18, `119b0a3`).

### Hương (23120046): Duyệt và merge PR

- Duyệt và merge 5 PR của nhóm: #14 `ngoc/pdf` (PDF activity, `48f02d5`), #15 `ngoc/guide-scan` (`7339454`), #16 `an/fixes` (`2ee4c16`), #17 `ngoc/pdf-fix` (`eae0df7`), #18 `an/fixes` (`ff809c7`).
- Ghi chú tuần W06 (PR #19, `827d2af`, `a44593b`).
- Việc tick các cảnh đã duyệt trong kịch bản lời đọc: Bỏ (nhóm chốt 30/10), vì video sẽ làm lại ở W09 và kịch bản sẽ sinh lại.

### Ngọc (23120061): Tổng hợp yêu cầu, lập kế hoạch, điều phối

- Rà bài Lần 2 theo yêu cầu bổ sung của môn ngày 24/10. Thiếu: Slide chưa có các bước thực hiện và chưa tóm tắt từng video; video không có timestamp và có đoạn tua ×3 đến ×8; chưa chạy lại paper nào; DOI [P5] sai.
- Tra code của 9 paper đã trích: 6 paper có code (3 chỉ chạy được trên PHP), 2 không có code, 1 code dở dang; đề xuất paper thay thế có code.
- `admin/Yeu_cau_mon_hoc.md` (`d17c405`): Mọi yêu cầu của môn kèm nguồn (danh sách file nộp, mốc, điểm trừ, phiếu đánh giá của lớp, quy định weekly).
- `admin/Roadmap_W06-W12.md` (`32d7880`): Kế hoạch từng tuần W06 đến W12 (thứ Bảy đến thứ Sáu), mốc trình bày 2/12, Moodle 26/11, S8 9/12, bản cuối 11/12; phân việc cho cả 3 người.
- User_Guide §2.4: Thêm bước "quét EShop với 13 ruleset" để người đọc tự tạo được input cho AI (PR #15). Chạy thử 2 ruleset, kết quả trùng từng rule, file, dòng với lần quét W05.
- Xuất lại `report/User_Guide.pdf` sau PR #16 vì PDF trên `main` vẫn mang DOI cũ (PR #17, `26b9747`).
- Kiểm từng PR của nhóm trước khi merge; merge PR #19.
- Gộp weekly W06.

## 3. Sản phẩm (trong repo)

- Yêu cầu và kế hoạch: `admin/Yeu_cau_mon_hoc.md`, `admin/Roadmap_W06-W12.md`.
- Báo cáo: `report/User_Guide.md` + `report/User_Guide.pdf` (bước quét 13 ruleset, DOI [P5], CWE-80).
- Scripts: `scripts/tests/eshop_rules.test.js`, `scripts/tests/eshop_xss.test.jsx` (chú thích lệnh chạy).
- Ghi chú tuần + log AI: `23120017.md`, `23120046.md`, `23120061.md` và các file `_prompt_log.md` đi kèm.

## 4. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: `Git_Commit_Log_Total.md` (mục 2 là commit của tuần này).
- PR đã merge trong tuần: #14 đến #19.

## 5. Kế hoạch tuần tới (W07: thứ Bảy 31/10 đến thứ Sáu 6/11)

| Người | Việc |
| --- | --- |
| Cả nhóm | Đọc paper đề xuất cho mảng của mình và README repo code; họp thứ Ba 3/11 chốt paper từng người và các mục còn mở |
| An | Cài tool của paper A05 / A10 đã chọn, chạy ví dụ đầu tiên |
| Hương | Thêm timestamp cho video 7:23; cài tool của paper A01 đã chọn |
| Ngọc | Khung deck mới + khuôn chương cho từng tool; thiết kế web activity; cài tool của paper A06 / SSRF |

## 6. Khó khăn và lưu ý

- Nhiều paper đã trích không chạy được trên EShop (code chỉ cho PHP, C/C++, Java, hoặc cần API LLM tính phí): Phải chọn lại paper hoặc chỉ chạy lại trên benchmark của paper. Chốt ở buổi họp 3/11.
- Video sẽ làm lại ở W09 theo yêu cầu bổ sung (tốc độ thường, có timestamp, đủ 6 loại), nên các sửa nhỏ trên video cũ chỉ làm ở mức cần thiết.
