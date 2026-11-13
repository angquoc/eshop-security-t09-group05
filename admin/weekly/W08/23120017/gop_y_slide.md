# Góp ý slide và lời đọc video phần Semgrep, A05/A10 (An, 13/11/2026)

Theo `admin/Roadmap_W06-W12.md` mục 3, An không sửa thẳng `slides/` và `demo/`: Các ý dưới đây được dán vào PR của Ngọc (`ngoc/chapter-tools`) và PR của Hương (`huong/video-script`, #26) dưới dạng comment; chủ file sửa.

File này có 3 phần:
1. **Deck mới 46 slide** (`slides/deck/content.js`, Ngọc thay deck ngày 13/11, 19:35): Phần cần dùng.
2. **Lời đọc trong `demo/video-script.md`** (bản sau commit `fa6bb9d` của Hương).
3. **Deck 69 slide ngày 12/11** (`slides/chapters/semgrep.md`, `audit_a05_a10.md`): Góp ý viết trước khi deck được thay; giữ lại làm lịch sử, ý nào còn đúng với deck mới đã chuyển lên phần 1.

**Cách kiểm:** Đối chiếu với `report/User_Guide.md`, `scripts/`, `admin/weekly/W05/23120017/` và chạy lại lệnh ngày 13/11:
- Semgrep bằng Docker `semgrep/semgrep:1.180.0` (`semgrep_rerun_13-11.txt`): `p/owasp-top-ten` ra `Ran 75 rules on 50 files: 3 findings`; custom rule ra `20 findings`; `--error` cho exit 1; `semgrep --test` ra 2/2 và 1/1.
- Các lệnh grep trên slide A05, A10 (chạy trong `eshop-sut/` và ở gốc repo).
- Đo thời gian bằng `time` trên máy An (Windows 11, Docker Desktop), 13/11 tối: Quét `p/owasp-top-ten` có `--metrics=off` mất **2 phút 28 giây** (vẫn ra 75 / 50 / 3); quét custom rule mất **3 phút 12 giây**.

## 1. Deck mới 46 slide (`slides/deck/content.js`, nhánh `ngoc/chapter-tools`)

**Kết luận:** Con số và lệnh trên các slide Semgrep, A05, A10 đúng. Đã chạy lại và khớp:
- Lệnh grep SQL ghép chuỗi chỉ ra `backend/server.js:144`.
- Lệnh grep `dangerouslySetInnerHTML` ra đúng 4 dòng như slide.
- Lệnh grep + awk tìm callback bỏ qua `err` ra `14`.
- Lệnh grep `BEGIN|ROLLBACK|COMMIT` không in ra gì.
- `server.js:149` gửi lỗi SQL về client.
- `poc_output.txt` có `exfiltrated 6 credential rows` và `Total: 5/5 checkpoints passed`.
- `poc_fix_comparison.md` ghi bản sửa trả 0 dòng với cả 2 payload.

Có 8 ý; 1 ý nên sửa (D1).

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| D1 (nên sửa) | "PoC: Real input confirms the leads" (A05 PoC), notes bản VI | Notes tiếng Việt còn sót câu tiếng Anh: "SQLi-1 (' OR '1'='1) returns all 5 products. SQLi-1 (' OR '1'='1) trả về cả 5 sản phẩm." | Xóa câu tiếng Anh trong `T(..., vi)` |
| D2 | Cùng slide, dòng `exfiltrated 6 credential rows` | Số 6 lấy từ lần chạy 23/10, khi DB đã có user do các lần chạy trước đăng ký. Trên DB vừa reseed (clip `semgrep_04` s6 quay 13/11) chỉ ra **2** dòng. Người xem video hoặc chạy lại sẽ thấy lệch | Giữ ảnh output, thêm vào notes: "The row count grows with every run (the XSS case registers a user); on a freshly seeded DB it is 2." |
| D3 | Cùng slide, chú thích ảnh XSS | "A name with a script runs in the browser and reads the login token" đúng, nhưng PoC chỉ chứng minh **self-XSS** (chạy trong phiên của chính người đăng ký; `poc_output.txt`: "fires in own session") | Thêm "(self-XSS)" vào chú thích hoặc ghi ở notes |
| D4 | "A10: Find errors that leak or get ignored", notes | Ghi CWE-209, CWE-754; User_Guide §4.5.3 ghi thêm CWE-460 (Improper Cleanup on Thrown Exception), đúng với lỗi #60 (import CSV không rollback) | Đổi thành "CWE-209, CWE-460, CWE-754" |
| D5 | Cùng slide, khối 1 "Send one quote to the search box" | Khối chỉ có dòng `response`, không có lệnh gửi, nên người mới không làm lại được | Thêm dòng request thật của PoC phía trên: `GET /api/products?search="'"` (ca SQLi-2 của `scripts/poc_injection.py`) |
| D6 | "Record & Playback, Data-driven, Checkpoints" (slide thử) | Ô Checkpoints của Semgrep chỉ có `semgrep --test`. Video `semgrep_05` s4 dùng `--error` làm checkpoint cho CI | An đề xuất **giữ slide này**. Thêm vào ô: "`--error`: exit 1 when a rule matches, CI blocks the merge" (chạy lại 13/11: exit 1) |
| D7 | "Fast on code patterns..." ("The whole codebase in seconds") | Trên máy An, quét bằng Docker mất 2,5–3 phút (đo ở trên; có thể do Docker Desktop đọc thư mục Windows chậm, chưa kiểm). Nói "vài giây" thì người mới chạy thử sẽ tưởng bị treo | Đổi thành "The whole codebase without running the app" hoặc "in minutes"; nếu giữ "seconds" thì notes ghi rõ là bản cài trực tiếp, không qua Docker trên Windows |
| D8 | "Our own rules catch what the ruleset missed" (khung terminal) | Dòng `801┆ dangerouslySetInnerHTML={{` là đoạn trích; output thật in từ dòng đầu của element JSX (`799┆ <td`), tương tự `68┆` cho Home.jsx:71 | Không bắt buộc. Thêm vào notes: "Semgrep prints the JSX element from its first line (799, 68); the sink is on 801, 71." |

## 2. Lời đọc trong `demo/video-script.md` mục 2 (nhánh `huong/video-script`, PR #26)

Hương đã áp dụng góp ý L1, L2 và bỏ câu "Lần đầu sẽ tải image" (commit `fa6bb9d`). Kiểm phần mới:

| # | Chỗ | Ý |
| --- | --- | --- |
| V1 | Ô "Live demo trên lớp: Semgrep (0:30–3:00)" | **Thời gian không đủ:** Mỗi lệnh quét mất 2,5–3 phút trên máy An, gần bằng cả khung 2,5 phút. `--metrics=off` dùng được với `p/owasp-top-ten` (đã thử: Vẫn ra 75 / 50 / 3). Đề xuất: Enter lệnh custom rule ngay khi bắt đầu phần Semgrep, nói câu "Trên lớp" và mở `server.js:144` trong lúc chờ, rồi đọc kết quả; `p/owasp-top-ten` không chạy live, dùng slide "Kết quả thật" hoặc video `semgrep_03`. An tập lại ở buổi CN 15/11 để chốt |
| V2 | `semgrep_00_why` cảnh 2 và `semgrep_01` cảnh 1 ("quét cả EShop trong vài giây", "kiểm được mọi commit trong vài giây") | Cùng vấn đề D7. Đề xuất: "quét cả EShop mà không cần dựng app" và "kiểm được ở mỗi commit" |
| V3 | `semgrep_00_why` cảnh 2 (Snyk Code, Semgrep Multimodal) | Đúng với `docs/Group05_Tool_Survey_Proposal.md` (dòng 35, 36, 45). Không cần sửa |
| V4 | Mục 0.5 "Không để lộ token, khóa, MSSV" và cảnh `semgrep_04` s6 | `scripts/poc_injection.py` luôn in dòng `Author: Tran Thanh An (23120017)` (dòng 201) và ca XSS-1 in token JWT. Clip `semgrep_04_complex_demo_s6.mp4` cần làm mờ 2 chỗ này; An ghi thời điểm trong bảng mô tả gửi kèm clip |
| V5 | `semgrep_04` s1 (dòng 142), `semgrep_05` s3 (đếm theo rule) | Đã đúng sau commit `fa6bb9d` |

## 3. Deck 69 slide ngày 12/11 (đã được thay, giữ làm lịch sử)

File được góp ý: `slides/chapters/semgrep.md`, `slides/chapters/audit_a05_a10.md` trên nhánh `ngoc/chapter-tools` (bản 12/11). Ngày 13/11 Ngọc bỏ thư mục `chapters/` và thay bằng deck mới, nên các ý dưới đây không còn áp dụng; A2, A3 đã chuyển thành D3, D4 ở phần 1.

### `semgrep.md`

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| S1 | "Semgrep, data-driven: Test the rules with `semgrep --test`" | Slide cài đặt chỉ hướng dẫn Docker, nhưng 2 lệnh `--test` gọi `semgrep` trực tiếp (bản pip). Người mới chỉ cài Docker sẽ gặp `semgrep: command not found` | Đổi sang dạng Docker (đã chạy được 13/11, ra 2/2 và 1/1): `MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js` |
| S2 | "Semgrep: Record & Playback, Data-driven, Checkpoints", dòng Checkpoints | Chỉ ghi "Scan command + `--error`" | Ghi: Thêm `--error` vào lệnh quét custom rule rồi `echo $?` → `1` |
| S3 | "Semgrep, step 1: Install (Docker)" | "Native Windows is not supported" nghe như không cài được, nhưng nhóm đã cài bản pip 1.182.1 trên Windows 11 | "Native Windows is not officially supported, so we use Docker" |
| S4 | "Video: Semgrep on EShop" | 1 video + bảng timestamp, trong khi kịch bản của Hương tách thành nhiều video riêng | Bảng `video | link | tóm tắt` |
| S5 | "Semgrep, advanced 2" | Slide ghi dòng sink (71, 801); output in dòng đầu element JSX (68, 799) | Thêm vào note |

### `audit_a05_a10.md`

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| A1 | "A05: PoC with one command, and the fix" | Bảng có 4 ca nhưng ghi `5/5 checkpoints passed`: Thiếu ca SQLi-0 | Thêm dòng `SQLi-0 | iPhone | 1 row (baseline)` |
| A2 | Cùng slide, ca XSS-1 | PoC chứng minh self-XSS | Thêm "(self-XSS)" |
| A3 | Slide A10 | Thiếu CWE-460 so với User_Guide §4.5.3 | "CWE-209, CWE-460, CWE-754" |
| A4 | Note slide A05 (paper) | Graph.js không phát hiện SQLi, XSS (`paper_notes.md`) | Giữ Splendor trên slide |
| A5 | Note slide A10 | ESSS chỉ phân tích C/C++ | Giữ nguyên tới khi nhóm chốt |

### Lời đọc bản đầu (`demo/Video_Script.md`, trước khi Hương đổi tên thành `video-script.md`)

| Video, cảnh | Ý |
| --- | --- |
| **L1:** `semgrep_04` s1 | Ghi câu SQL có `${req.query.search}`, nhưng `server.js:144` thật là `${searchQuery}`, biến lấy từ `req.query.search` ở **dòng 142** (bản đầu của góp ý ghi nhầm dòng 141, Hương phát hiện; kịch bản đã dùng dòng 142) |
| **L2:** `semgrep_05` s3 | `semgrep --test` đếm theo **rule**: File thứ nhất kiểm 2 rule → 2/2; file thứ hai 1 rule → 1/1. Sửa: "File test thứ nhất kiểm 2 rule, SQL injection và lộ lỗi SQL: Đạt cả 2. File thứ hai kiểm rule XSS: Đạt" |
| `semgrep_02` s2 | Bỏ câu "Lần đầu sẽ tải image về" vì An pull image trước khi quay |
| `semgrep_04` s6 | Điền: "Tìm kiếm bình thường trả về 1 sản phẩm; payload `' OR '1'='1` trả về cả 5 sản phẩm; payload UNION trả về email và mật khẩu của mọi user, kể cả admin." |
| `semgrep_03` s2, s3; `semgrep_04` s4; `semgrep_05` s4 | Con số đúng (75 / 50 / 3; dòng 51, 105, 4; 20 finding; exit 1) |
