# Rà User_Guide theo deck bản cuối: Phần OWASP ZAP và A01 (Hương, 20/11/2026)

Việc W09 trong `admin/Roadmap_W06-W12.md` (bản lùi lịch 20/11): "Rà User_Guide cho khớp slide (mỗi người mục của mình)". Mục của Hương: `report/User_Guide.md` §2.3, §3.2, §4.3, §4.5.2.

**Đối chiếu với:** Deck 46 slide `slides/deck/content.js` trên `main` (commit `577e38f`, Ngọc dựng 13/11): Phần 3 "OWASP ZAP" (5 slide) và 3 slide A01 ở phần 5, kể cả speaker notes; góp ý slide của Hương tuần W08 (`admin/weekly/W08/23120046/slide-review.md`, đã gửi trong PR #27); `scripts/zap/run_a01.sh`; `eshop-sut/backend/server.js` (EShop commit `85af3ba`); `admin/weekly/W04/23120046/zap_triage.md`.

**Kết quả:** Các lệnh, con số và failure mode trong 4 mục khớp với slide. 4 chỗ đã sửa trong User_Guide (commit `e292950`, nhánh `huong/w09`):

| # | Mục | Chỗ lệch | Đã sửa |
| --- | --- | --- | --- |
| 1 | §4.5.2, bảng lỗi, dòng #1 | Chỉ ghi `server.js:100-110`, là middleware `authenticateToken`, không phải các route admin (góp ý N5 cho slide) | Thêm 10 route admin và category chỉ có `authenticateToken`: `:199, 249, 257, 269, 457, 483, 494, 504, 510, 525` (đếm lại bằng `grep` trên `server.js`) |
| 2 | §4.3 | Lệnh `scripts/zap/run_a01.sh` không có tham số: mặc định ghi output vào `scripts/zap/out/`, cạnh bằng chứng đã commit (góp ý N2 cho slide) | Ghi cú pháp `run_a01.sh [path/to/eshop-sut] [output dir]` (theo dòng `Usage` của script) và lệnh tập thử `scripts/zap/run_a01.sh eshop-sut /tmp/zap_run` |
| 3 | §3.2 | Slide ghi số loại alert (web 10, API 6) và ngày 15/10 (giờ UTC trên report); User_Guide chỉ có số WARN và ngày 16/10 (giờ VN) | Thêm số loại alert theo mức độ; ghi rõ 16/10 giờ VN = 15/10 UTC trên report |
| 4 | §2.3 | Lệnh ZAP chỉ chạy trên Linux; chưa có ghi chú cho Git Bash như phần Semgrep §2.2 (góp ý N1 cho slide) | Thêm ghi chú `MSYS_NO_PATHCONV=1` và `$(pwd -W)`; ghi rõ lệnh chưa chạy thử trên Windows |

**Không cần sửa slide:** Ngày 15/10 trong notes slide "Baseline: Header warnings, no access bugs" là giờ UTC của report, User_Guide nay ghi cả hai.

**Cần Ngọc:** Xuất lại `report/User_Guide.pdf` sau khi PR này merge (bảng "Ai sửa file nào": Ngọc xuất PDF).
