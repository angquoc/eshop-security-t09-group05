# Góp ý chương slide Semgrep và audit A05/A10 (An, 13/11/2026)

File được góp ý: `slides/chapters/semgrep.md`, `slides/chapters/audit_a05_a10.md` trên nhánh `ngoc/chapter-tools` (bản 12/11); bản `_vi.md` sửa tương ứng.
Theo `admin/Roadmap_W06-W12.md` mục 3, An không sửa thẳng `slides/`: Các ý dưới đây được dán vào PR `ngoc/chapter-tools` dưới dạng comment; Ngọc sửa và dựng lại deck.

**Cách kiểm:** Mọi con số trên slide được đối chiếu với `report/User_Guide.md`, `scripts/` và `admin/weekly/W05/23120017/`. Các lệnh trên slide được chạy lại ngày 13/11 bằng Docker `semgrep/semgrep:1.180.0` (`semgrep_rerun_13-11.txt`): `p/owasp-top-ten` ra `Ran 75 rules on 50 files: 3 findings`, parsed ~100%; custom rule ra `20 findings`; `--error` cho exit 1; `semgrep --test` ra 2/2 và 1/1.

**Kết luận:** Nội dung và con số của hai chương đúng. Slide: 10 ý, trong đó 2 ý nên sửa (S1, A1) vì người mới làm theo sẽ bị kẹt hoặc đọc sai. Lời đọc video: 2 chỗ sai (L1, L2), cần báo Hương trước khi dịch sang tiếng Anh.

## `semgrep.md`

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| S1 (nên sửa) | "Semgrep, data-driven: Test the rules with `semgrep --test`" | Slide cài đặt chỉ hướng dẫn Docker, nhưng 2 lệnh `--test` gọi `semgrep` trực tiếp (bản pip, xem `scripts/tests/test_output.txt`). Người mới chỉ cài Docker sẽ gặp `semgrep: command not found`, và phiên bản lệch với bản 1.180.0 đã ghim | Đổi sang dạng Docker như các slide khác (đã chạy được 13/11, ra 2/2 và 1/1): `MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js` (tương tự cho `eshop_xss.test.jsx`) |
| S2 | "Semgrep: Record & Playback, Data-driven, Checkpoints", dòng Checkpoints | Chỉ ghi "Scan command + `--error`", không có lệnh cụ thể và kết quả mong đợi | Ghi: Thêm `--error` vào lệnh quét custom rule (slide "advanced 2"), rồi `echo $?` → `1` khi có finding (chạy lại 13/11: `20 findings`, exit 1). Khớp với cảnh s4 của `semgrep_05` trong `demo/Video_Script.md` |
| S3 | "Semgrep, step 1: Install (Docker)" | "Native Windows is not supported" nghe như không cài được, nhưng nhóm đã cài bản pip 1.182.1 trên Windows 11 và chạy được `--test` (`scripts/tests/test_output.txt`) | Đổi thành "Native Windows is not officially supported, so we use Docker" và giữ dòng fallback pip. Không bắt buộc; nếu sửa thì sửa cả lời đọc `semgrep_02` s1 cho thống nhất |
| S5 | "Semgrep, advanced 2" (bảng finding); `audit_a05_a10.md` slide đầu | Slide ghi `Home.jsx:71` và admin `App.jsx:801` (dòng có sink). Output Semgrep in đoạn code từ dòng đầu của element JSX: `68┆` và `799┆` (`semgrep_custom_rules_13-11.txt`). Người mới chạy theo sẽ thấy lệch số | Giữ số trên slide, thêm vào note: "Semgrep prints the first line of the JSX element (68, 799); the sink is on 71, 801" |
| S4 | "Video: Semgrep on EShop" | Vẫn là 1 video + bảng timestamp, trong khi kịch bản mới (`demo/Video_Script.md`, nhánh `huong/video-script`) có 6 video riêng | Đồng ý với đề xuất 5.2 của Hương: Bảng 6 dòng `video | link | tóm tắt`, dùng dòng "Tóm tắt cho slide" của từng video |

## `audit_a05_a10.md`

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| A1 (nên sửa) | "A05: PoC with one command, and the fix" | Bảng có 4 ca nhưng dòng kết quả ghi `5/5 checkpoints passed`: Thiếu ca SQLi-0 (tìm `iPhone` bình thường → 1 dòng). Ca này cũng là ca chứng minh bản sửa không làm hỏng chức năng tìm kiếm | Thêm dòng đầu bảng: `SQLi-0 | iPhone | 1 row (baseline)` (nguồn: `admin/weekly/W05/23120017/poc_output.txt`) |
| A2 | Cùng slide, ca XSS-1 | PoC chứng minh **self-XSS**: Tên được lưu và trả về nguyên văn, chạy trong phiên của chính người đó (`poc_output.txt` ghi "fires in own session"). "Stored and returned unescaped" đúng, nhưng dễ bị hiểu là đã chứng minh tấn công người khác | Thêm "(self-XSS)" sau tên ca hoặc ghi ở note |
| A3 | "A10 Mishandling of Exceptional Conditions..." | Slide ghi CWE-209, CWE-754; User_Guide §4.5.3 ghi CWE-209 và CWE-460/754. CWE-460 (Improper Cleanup on Thrown Exception) khớp đúng lỗi #60 (import CSV không rollback) | Đổi thành "CWE-209, CWE-460, CWE-754" cho khớp User_Guide |
| A4 | Note slide A05 (paper, bước 5) | Note chỉ ghi Splendor. Kế hoạch chạy lại paper A05 là Graph.js, nhưng Graph.js chỉ phát hiện CWE-1321, 78, 94, 22, **không có SQLi, XSS** (`paper_notes.md`) | Giữ Splendor làm paper bước 5 trên slide. Ghi chú trong note: "Re-run planned after the presentation; see paper_notes" (không thêm slide) |
| A5 | Note slide A10 | "An proposed ESSS ... not decided yet" | ESSS chỉ phân tích C/C++ (LLVM), không chạy được trên EShop (Node.js); chờ nhóm chốt theo `paper_notes.md`. Note giữ nguyên tới khi chốt |

## Lời đọc phần Semgrep trong `demo/Video_Script.md` mục 2 (nhánh `huong/video-script`)

Con số trong lời đọc đúng với slide và với lần chạy lại 13/11. Có 2 chỗ cần sửa (L1, L2) và 1 chỗ trống cần điền:

| Video, cảnh | Ý |
| --- | --- |
| **L1:** `semgrep_04` s1 (dòng "Hình") | Ghi câu SQL có `${req.query.search}`, nhưng `server.js:144` thật là `${searchQuery}` (biến lấy từ `req.query.search` ở dòng 141). Sửa: "câu SQL template string có `${searchQuery}`, biến này lấy từ `req.query.search` (dòng 141)" |
| **L2:** `semgrep_05` s3 (lời đọc) | "Rule SQL đạt 2 trên 2, rule XSS đạt 1 trên 1" hiểu sai con số: `semgrep --test` đếm theo **rule** chứ không theo dòng test. `eshop_rules.test.js` kiểm 2 rule (SQLi và lộ lỗi SQL) → 2/2; `eshop_xss.test.jsx` có 3 dòng `ruleid` nhưng chỉ 1 rule → 1/1. Sửa: "File test thứ nhất kiểm 2 rule, SQL injection và lộ lỗi SQL: Đạt cả 2. File thứ hai kiểm rule XSS: Đạt" |
| `semgrep_02` s2 | "Lần đầu sẽ tải image về": An sẽ `docker pull` trước khi quay nên clip không có đoạn tải. Đề xuất bỏ câu này |
| `semgrep_03` s2 | `Ran 75 rules on 50 files: 3 findings` và parsed ~100% đúng với Docker 1.180.0 (chạy lại 13/11) |
| `semgrep_03` s3 | 3 finding đúng vị trí: `server.js:51`, `:105`, `test_profile.js:4` |
| `semgrep_04` s4 | 1 SQLi + 4 XSS + 15 error leak = 20 finding, đúng |
| `semgrep_04` s6 | Chỗ "[An: Số dòng trả về]" điền: "Tìm kiếm bình thường trả về 1 sản phẩm; payload `' OR '1'='1` trả về cả 5 sản phẩm; payload UNION trả về email và mật khẩu của mọi user, kể cả admin." Không đọc số dòng của ca UNION, vì số này tăng sau mỗi lần chạy (ca XSS đăng ký thêm user) |
| `semgrep_05` s3 | Nếu Ngọc sửa slide theo S1 thì cảnh này quay lệnh Docker; lời đọc giữ nguyên |
| `semgrep_05` s4 | Exit code là 1; lời đọc "khác 0" đúng |
