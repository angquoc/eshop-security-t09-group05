# Góp ý chương slide OWASP ZAP và audit A01 (Hương, 13/11/2026)

File được góp ý: `slides/chapters/zap.md`, `slides/chapters/audit_a01.md` trên nhánh `ngoc/chapter-tools` (commit `7bc3af2`, bản 12/11); bản `_vi.md` sửa tương ứng.
Theo `admin/Roadmap_W06-W12.md` mục 3, Hương không sửa thẳng `slides/`: Các ý dưới đây được dán vào PR `ngoc/chapter-tools` dưới dạng comment; Ngọc sửa và dựng lại deck.

**Cách kiểm:** Mọi lệnh và con số trên slide được đối chiếu với `scripts/zap/` (`a01_access_control.yaml`, `a01_bola_orders.csv`, `run_a01.sh`, `password_in_response.js`, `fix_a01.patch`), output trước và sau bản sửa (`scripts/zap/out/before/`, `out/after/`), `eshop-sut/backend/server.js` (EShop commit `85af3ba`), `report/User_Guide.md` §2.3, §3.2, §4.3, §4.5.2, §6 và `admin/weekly/W04/23120046/zap_triage.md`. Bản `_vi.md` được so với bản EN: Cùng số slide (12 và 4), cùng số liệu và lệnh, chỉ dịch chú thích.

**Kết luận:** Nội dung và con số của hai chương đúng. Slide: 8 ý, trong đó 3 ý nên sửa (Z1, Z2, A1) vì người mới làm theo sẽ bị kẹt hoặc đọc sai.

## `zap.md`

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| Z1 (nên sửa) | "ZAP, step 1", "step 2", "advanced 1" | Lệnh chỉ chắc chạy được trên Linux; repo chưa có lần chạy nào trên Windows. Trên Git Bash, `-v "$PWD":/zap/wrk` dễ bị đổi đường dẫn (chương Semgrep phải thêm `MSYS_NO_PATHCONV=1` và `$(pwd -W)`). `--network host` trên Docker Desktop không chạy mặc định, trong khi URL `localhost` viết cứng trong `a01_access_control.yaml`. `run_a01.sh` cần `bash`, `curl`, `python3`, `node`, nhưng slide không ghi | Ghi rõ lệnh đã chạy trên Linux; thêm 1 dòng cho Windows: `MSYS_NO_PATHCONV=1 ... -v "$(pwd -W)":/zap/wrk`, bật host networking của Docker Desktop hoặc dùng `host.docker.internal` thay cho `localhost`, và liệt kê công cụ cần có. Nhờ An hoặc Ngọc chạy thử một lần trên Windows |
| Z2 (nên sửa) | "ZAP, advanced 1" | `scripts/zap/run_a01.sh` không kèm tham số ghi output vào `scripts/zap/out/`, cạnh output trước và sau đã commit: Người mới sẽ thấy file lạ trong repo | Ghi lệnh kèm thư mục output: `scripts/zap/run_a01.sh eshop-sut /tmp/zap_run` |
| Z3 | "ZAP, first scan: Read the report" | "3 of 16" trong khi bảng ngay trên có WARN 9 + 6 = 15; 16 là số loại alert (web 10, API 6, theo `zap_triage.md`) | "3 of 16 alerts (web 10, API 6)" |
| Z4 | "ZAP, data-driven" | Bản trích CSV có chú thích `# ...`, nhưng CSV không có chú thích; chép nguyên dòng thì `run_a01.sh` đọc "`404   # ...`" làm mã mong đợi | Ghi rõ chú thích không nằm trong file, hoặc đưa ra một cột riêng |
| Z5 | "ZAP, step 1: Install" | Khung deck §3 mục 2 yêu cầu có "lỗi cài hay gặp"; slide cài ZAP chưa có (chương Semgrep có) | Lấy từ User_Guide §6: Spider báo 404 ở `/` thì quét `/api/products`; lỗi YAML `mapping values` thì đặt `engine` trong dấu nháy |
| Z6 | "Video: OWASP ZAP on EShop" | Vẫn là 1 video + bảng timestamp, trong khi kịch bản mới (`demo/video-script.md`) có 7 video `00_why`–`06` | Bảng 7 dòng (video, link, tóm tắt) (đề xuất 5.2 của kịch bản; An đã đồng ý) |

## `audit_a01.md`

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| A1 (nên sửa) | "A01: PoC on EShop", dòng 3 | "**4/10 readable** → 0/10" dễ hiểu sai: 2 đơn của chính user test (2, 5) vẫn đọc được trước và sau khi sửa, và như vậy là đúng. Thực tế: 4/4 đơn của admin đọc được → 0/4. Dòng này cũng thiếu ca không token (401) mà plan có kiểm | "Đơn của admin đọc được: 4/4 → 0/4 (đơn của chính user 2, 5 vẫn 200)"; thêm ca "không token → 401" |
| A2 | "A01 Broken Access Control" (slide đầu), #1 | `:100–110` là middleware `authenticateToken`, không phải route admin | Thêm dòng các route admin: `:199`, `:249–269`, `:457–525` |

## Đã kiểm, đúng

- Image khoảng 1,5 GB, ZAP 2.17.0; baseline web 45 URL / 9 WARN / 58 PASS, API 6 / 6 / 61; spider API chỉ tới `/`, `/api`, `/api/products` (User_Guide §3.2, `zap_triage.md`).
- Plan có 7 request với đúng mã mong đợi (`a01_access_control.yaml`). Lần chạy trước: 6 checkpoint lệch + 4 dòng CSV, `10 rows, 4 checkpoint mismatches`, `role = admin`. Lần chạy sau: `Automation plan succeeded!`, `10 rows, 0 checkpoint mismatches`, `role = user` (`scripts/zap/out/before/zap_a01_run.txt`, `out/after/zap_a01_run.txt`).
- Rule password: Alert High "Password field exposed in API response" ở `/api/users/me` trước khi sửa, không còn sau khi sửa (`zap_a01_report.json`).
- `fix_a01.patch`: 51 dòng thay đổi (29 thêm, 22 bỏ); `requireAdmin` trên đúng 10 route admin + danh mục và 3 route ghi sản phẩm.
- Số dòng `server.js` của #2 (`:167, 179, 191`), #3 (`:344–349`), #4 (`:118–129`), #5 (`:52, 112–115`) đúng; lệnh `grep -nE '^app\.(get|post|put|delete)'` liệt kê đủ route.
