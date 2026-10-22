# admin/seminar/ — Gói nộp seminar cho GV Lâm Quang Vũ

Khác với `admin/weekly/W<ID>/` (chỉ chứa **một tuần**), mỗi gói ở đây là **bản tổng hợp từ đầu dự án tới thời điểm nộp**.

| Thư mục | Đợt nộp | Hạn | Phạm vi tổng hợp |
| --- | --- | --- | --- |
| `Lan2/` | Seminar Lần 2 (≥ 90%) | 00h 24/10/2026 | Từ đầu → hết W05 |
| `Final/` | Bản hiệu chỉnh cuối môn | Tuần 12 | Từ đầu → W12 (tạo sau) |

## Mỗi gói gồm 7 hạng mục

| # | Hạng mục | Nằm ở đâu |
| --- | --- | --- |
| 1 | Slide (md + pptx/pdf) | `slides/` (tài liệu sống, cập nhật dần) |
| 2 | Báo cáo (md + pdf) | `report/` (+ `activity/`) |
| 3 | Demo video links (md) | `demo/` |
| 4 | Scripts / source | `scripts/` |
| 5 | Seminar contribution (xlsx) | `admin/seminar/<đợt>/` |
| 6 | Git commit log (md) | `admin/seminar/<đợt>/` — sinh từ `git log --all`, toàn bộ lịch sử |
| 7 | AI usage declaration (md + pdf) | `admin/seminar/<đợt>/` — gộp mục "AI usage" của **mọi** `admin/weekly/W*/<MSSV>.md` |

Hạng mục 1–4 là tài liệu chung của repo (không chép trùng vào đây); 5–7 là file tổng hợp riêng cho từng đợt. Trạng thái từng đợt: `<đợt>/Checklist.md`.
