# S8: AI Audit, Disclosure, Reflection (mỗi người một bộ)

Bộ S8 nộp chung gói bản cuối (hạn T6 11/12/2026), trong hạng mục 7 (AI usage declaration). Mỗi thư mục `<MSSV>/` là bộ của một người:

| File | Template môn | Yêu cầu |
| --- | --- | --- |
| `AI-02_Audit_Report_<MSSV>.docx` | [AI-02] AI Audit Report | Mỗi artifact AI một dòng: prompt và output nguyên văn, nhãn VALID / INVALID / INCOMPLETE, lý do có trích slide môn, cách mình sửa. Bảng tổng, kết luận 80 đến 150 từ, câu Mandatory Disclosure. Cả nhóm ít nhất 600 từ |
| `AI-03_Disclosure_Form_<MSSV>.docx` | [AI-03] AI Disclosure Form | 6 câu hỏi, ký tên |
| `AI-04_Reflective_Statement_<MSSV>.docx` | [AI-04] Reflective Statement | 5 câu hỏi, khoảng 300 từ, đánh dấu Category, ký tên |
| `Final_Reflection.md` | Không có template | Khoảng 300 từ, tiếng Anh |

Viết bằng tiếng Anh, điền thẳng vào template, không đổi cấu trúc. Tên, MSSV, đề tài, GV, thành viên nhóm đã điền sẵn.

## Trạng thái

| MSSV | Người | Trạng thái |
| --- | --- | --- |
| 23120061 | Ngọc | Đã điền đủ 4 file, chờ Ngọc đọc lại, ghi ô Class, ngày và ký |
| 23120017 | An | Đã điền đủ 4 file và ngày, chờ An ký và xuất PDF |
| 23120046 | Hương | Đã điền đủ 4 file, đã ký (09/12), có bản Markdown và PDF |

## Còn trống trong mọi bộ

- Class / Cohort: Nhóm chưa có tên lớp chính thức (file contribution Lần 2 cũng để trống ô này).
- Date và Signature: Người ký tự ghi ngày và ký.

## Gợi ý nguồn cho An và Hương

- Prompt và output AI nguyên văn: `admin/weekly/W*/<MSSV>_prompt_log.md` và thư mục `admin/weekly/W*/<MSSV>/`.
- An: Rule Semgrep `scripts/semgrep_eshop_rules.yaml`, test `scripts/tests/`, PoC `scripts/poc_injection.py`, so sánh bản sửa `scripts/poc_fix_comparison.md`.
- Hương: Kế hoạch ZAP `scripts/zap/`.
- Trích slide môn: `S11.1_Security Testing.pdf`, ví dụ tr. 8 (input validation, SQL injection), tr. 9 (business logic), tr. 19 (penetration testing), tr. 25 (SAST), tr. 26 (DAST), tr. 27 (IAST giảm false positive).
- Xem bộ của Ngọc (`23120061/`) để biết cách ghi một dòng audit.

## Ký và xuất PDF

Ký bằng một trong hai cách:
- In ra, ký tay, scan thành PDF.
- Chèn ảnh chữ ký vào ô Signature trong Word, rồi Save as PDF.

Mỗi người nộp bản PDF đã ký vào thư mục của mình, cùng tên với file docx.
