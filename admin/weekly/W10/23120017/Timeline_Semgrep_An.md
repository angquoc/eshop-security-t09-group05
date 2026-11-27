# Timeline video Semgrep (24/11/2026)

14 cảnh `[REC]` của phần Semgrep đã quay lại, **chèn sẵn sub tiếng Việt** và **ghép mỗi video thành 1 file**. File này ghi mốc từng đoạn để chèn các cảnh `[ANIM]` và lồng TTS (nếu dùng).

## 1. File gửi kèm (thư mục `ghep/`)

| File | Dài | Gồm cảnh `[REC]` | Cảnh `[ANIM]` cần chèn |
| --- | --- | --- | --- |
| `semgrep_02_setup_rec.mp4` | 0:52 | s2, s3 | ANIM 1 **trước** 0:00; ANIM 4 **sau** 0:51.9 |
| `semgrep_03_simple_demo_rec.mp4` | 2:29 | s1, s2, s3 | ANIM 4 **sau** 2:28.7 |
| `semgrep_04_complex_demo_rec.mp4` | 4:11 | s1, s2, s3, s4, s6 | ANIM 5 **chèn giữa, tại 3:06.9** (hết s4, trước s6) |
| `semgrep_05_data_driven_rec.mp4` | 2:09 | s2, s3, s4 | ANIM 1 **trước** 0:00; ANIM 5 **sau** 2:08.8 |
| `semgrep_06_failure_modes_rec.mp4` | 0:41 | s3 | ANIM 1, ANIM 2 **trước** 0:00; ANIM 4 **sau** 0:40.8 |
| `semgrep_00_why`, `semgrep_01_concepts` | | Không có (toàn `[ANIM]`) | Toàn bộ |

Số cảnh theo `demo/video-script.md` mục 2.

### Video full: `semgrep_full_An.mp4` (10:21, cả 14 cảnh)

Là 5 file trên nối liền theo thứ tự 02 → 06, không có `[ANIM]`. Dùng để xem trọn phần Semgrep một lần, hoặc khi dựng thành 1 video Semgrep chung thì chèn `[ANIM]` tại các mốc dưới.

| Mốc trong video full | Cảnh | Chèn `[ANIM]` ngay trước mốc này |
| --- | --- | --- |
| 0:00.0 | `semgrep_02` s2: kiểm phiên bản | `semgrep_00` (toàn bộ), `semgrep_01` (toàn bộ), `semgrep_02` ANIM 1 |
| 0:14.9 | `semgrep_02` s3: lỗi Docker chưa chạy | |
| 0:51.9 | `semgrep_03` s1: lệnh quét `p/owasp-top-ten` | `semgrep_02` ANIM 4 |
| 1:54.2 | `semgrep_03` s2: dòng tổng | |
| 2:13.4 | `semgrep_03` s3: đọc finding, mở code | |
| 3:20.6 | `semgrep_04` s1: `server.js:144` | `semgrep_03` ANIM 4 |
| 3:51.4 | `semgrep_04` s2: rule SQLi | |
| 4:24.4 | `semgrep_04` s3: rule XSS | |
| 4:49.8 | `semgrep_04` s4: chạy custom rule | |
| 6:27.5 | `semgrep_04` s6: PoC | `semgrep_04` ANIM 5 |
| 7:31.6 | `semgrep_05` s2: file test có nhãn | `semgrep_05` ANIM 1 |
| 7:56.8 | `semgrep_05` s3: `semgrep --test` | |
| 8:53.6 | `semgrep_05` s4: `--error`, `echo $?` | |
| 9:40.5 | `semgrep_06` s3: 2 false positive | `semgrep_05` ANIM 5, `semgrep_06` ANIM 1 và 2 |
| 10:21.3 (hết) | | `semgrep_06` ANIM 4 (sau mốc này) |

Mốc kết quả chính trong video full: 0:12 `1.180.0`; 0:23 lỗi docker API; 2:03 `Ran 75 rules on 50 files: 3 findings`; 3:11 khóa JWT ở `server.js:9`; 3:45 `${searchQuery}` ở `server.js:144`; 5:28 custom rule bắt SQLi; 6:15 `20 findings`; 7:07 PoC lộ mật khẩu admin; 7:28 `5/5 checkpoints passed`; 8:15 `2/2 ✓`; 8:46 `1/1 ✓`; 9:38 exit `1`; 10:04 CSRF là FP; 10:14 timing attack là FP.

## 2. Lưu ý khi dựng

- **Sub đã chèn sẵn vào hình** (tiếng Việt, chữ đen trong dải trắng 140 px ở đáy, hình thu còn 87%). Không chèn thêm dòng "Why" cho các cảnh này, nếu không sẽ có 2 dải chữ. Sub đã nói đủ: đang làm gì, vì sao, kết quả nghĩa là gì.
- **Clip không có tiếng.** Nếu lồng TTS tiếng Anh theo lời đọc trong `video-script.md`, canh theo cột "Cảnh" trong bảng mục 4: mỗi cảnh dài hơn hoặc bằng lời đọc dự kiến của cảnh đó.
- **Đã cắt sẵn đoạn chờ quét**, chỉ giữ 2–3 giây có sub "Đang quét… (khoảng 3 phút trên máy nhóm)" để người xem biết lệnh chạy lâu:
  - `semgrep_03` s1: bỏ 3:00 chờ (clip gốc 0:33 → 3:27) và 37 giây màn hình đứng yên sau khi quét xong (3:37 → 4:14).
  - `semgrep_04` s4: bỏ 2:27 chờ (0:08 → 2:35) và 32 giây đứng yên (2:47 → 3:19).
  - `semgrep_05` s4: bỏ 2:36 chờ (0:13.5 → 2:49) và 35 giây đứng yên (2:57 → 3:32).
  - Không tua nhanh đoạn thao tác nào. Không có hiệu ứng chuyển cảnh.
- **Cảnh `semgrep_04` s5 (`[ANIM]` Trước / sau)** chèn tại 3:06.9, ngay sau dòng sub "Parsed lines ~100%… 3 rule tự viết: 20".
- **Con số trên màn hình** (lời đọc chỉ nói các số này): `1.180.0`; 75 rule / 50 file / 3 finding / ~100%; dòng 51, 105, `test_profile.js:4`, dòng 9; 20 finding = 1 SQLi + 4 XSS + 15 lộ lỗi; PoC: 1 sản phẩm, 5 sản phẩm, HTTP 500 + `SQLITE_ERROR`, **2 dòng credential** (lần chạy 23/10 ra 6, nay ra 2 vì DB vừa tạo lại), 5/5 PASS; `--test` 2/2 và 1/1; exit 1.
- **Một chỗ khác kịch bản:** Ô Scan Status của `semgrep_03` có dòng "560 Code rules". Sub đã giải thích: 560 rule tải về, chỉ 75 rule hợp ngôn ngữ của file được chạy (6 multilang + 65 js + 3 json + 1 html). Lời đọc giữ con số 75.
- **Bảo mật:** Không có MSSV, token. Ở `semgrep_02` s3 (khoảng 0:26–0:31 trong file ghép) Start menu hiện tên tài khoản Windows; giữ nguyên, không che.

## 3. Mốc kết quả chính (dùng cho mô tả YouTube và timestamp)

| Video | Mốc | Kết quả |
| --- | --- | --- |
| `semgrep_02` | 0:12 | `1.180.0` |
| `semgrep_02` | 0:23 | Lỗi `failed to connect to the docker API` |
| `semgrep_02` | 0:46 | Bật Docker, chạy lại ra `1.180.0` |
| `semgrep_03` | 1:11 | `Ran 75 rules on 50 files: 3 findings.` |
| `semgrep_03` | 1:16 | `Parsed lines: ~100.0%` |
| `semgrep_03` | 2:19 | `server.js:9`, khóa JWT viết cứng (3 finding = 1 nguyên nhân gốc) |
| `semgrep_04` | 0:24 | `server.js:144`, `${searchQuery}` trong câu SQL |
| `semgrep_04` | 2:07 | Custom rule bắt SQLi `server.js:144` |
| `semgrep_04` | 2:54 | `Ran 3 rules on 25 files: 20 findings.` |
| `semgrep_04` | 3:46 | PoC SQLi-3: mật khẩu admin lộ ra |
| `semgrep_04` | 4:07 | `Total: 5/5 checkpoints passed` |
| `semgrep_05` | 0:44 | `2/2: ✓ All tests passed` |
| `semgrep_05` | 1:15 | `1/1: ✓ All tests passed` |
| `semgrep_05` | 2:06 | `echo $?` → `1` |
| `semgrep_06` | 0:24 | `server.js:101`: token trong header, CSRF là FP |
| `semgrep_06` | 0:34 | `server.js:103`: `token == null`, timing attack là FP |

## 4. Timeline chi tiết từng câu sub

Cột "Trong file ghép" là mốc trong file `ghep/…_rec.mp4`. Cột "Clip gốc" là mốc trong clip quay `semgrep_XX_sY.mp4`, dùng khi cần lấy lại một đoạn từ bản gốc. Hai dòng liền nhau cùng câu sub nhưng mốc clip gốc nhảy cóc là chỗ đã cắt đoạn chờ.

### semgrep_02_setup (0:51.9)

| Trong file ghép | Cảnh | Clip gốc | Sub trên màn hình |
| --- | --- | --- | --- |
| 0:00.0–0:03.8 | s2 | 0:00.0–0:03.8 | Kiểm Semgrep chạy được trên Windows qua Docker |
| 0:03.8–0:07.2 | s2 | 0:03.8–0:07.2 | docker run --rm: chạy image rồi xóa container; tag :1.180.0 ghim đúng một phiên bản |
| 0:07.2–0:12.2 | s2 | 0:07.2–0:12.2 | semgrep --version chỉ hỏi phiên bản, không quét gì |
| 0:12.2–0:14.9 | s2 | 0:12.2–0:14.9 | Ra 1.180.0: đúng bản nhóm ghim, nên mọi thành viên quét ra cùng kết quả |
| 0:14.9–0:19.9 | s3 | 0:00.0–0:05.0 | Lỗi hay gặp nhất: Docker Desktop đang tắt |
| 0:19.9–0:23.4 | s3 | 0:05.0–0:08.5 | Chạy lệnh kiểm phiên bản khi Docker Desktop chưa bật |
| 0:23.4–0:27.4 | s3 | 0:08.5–0:12.5 | "failed to connect to the docker API": client không gọi được Docker Engine |
| 0:27.4–0:31.9 | s3 | 0:12.5–0:17.0 | Lỗi không do Semgrep hay lệnh sai. Cách sửa: mở Docker Desktop |
| 0:31.9–0:37.9 | s3 | 0:17.0–0:23.0 | Chờ Docker Desktop khởi động xong (Engine running) |
| 0:37.9–0:45.9 | s3 | 0:23.0–0:31.0 | Quay lại terminal, chạy lại đúng lệnh cũ (phím mũi tên lên) |
| 0:45.9–0:51.9 | s3 | 0:31.0–0:37.0 | Ra 1.180.0: chỉ cần bật Docker là chạy được |

### semgrep_03_simple_demo (2:28.7)

| Trong file ghép | Cảnh | Clip gốc | Sub trên màn hình |
| --- | --- | --- | --- |
| 0:00.0–0:03.8 | s1 | 0:00.0–0:03.8 | Quét backend và 2 frontend của EShop bằng ruleset p/owasp-top-ten |
| 0:03.8–0:06.8 | s1 | 0:03.8–0:06.8 | Lệnh đầy đủ chạy trong Git Bash, ở thư mục gốc của repo |
| 0:06.8–0:10.8 | s1 | 0:06.8–0:10.8 | MSYS_NO_PATHCONV=1: chặn Git Bash tự đổi đường dẫn /src thành đường dẫn Windows |
| 0:10.8–0:16.8 | s1 | 0:10.8–0:16.8 | $(pwd -W): đường dẫn repo dạng D:/..., Docker Desktop mới hiểu được |
| 0:16.8–0:21.2 | s1 | 0:16.8–0:21.2 | -v ...:/src gắn repo vào container; -w /src để Semgrep quét từ thư mục đó |
| 0:21.2–0:24.2 | s1 | 0:21.2–0:24.2 | --metrics=off: không gửi số liệu sử dụng về máy chủ Semgrep |
| 0:24.2–0:26.2 | s1 | 0:24.2–0:26.2 | --config p/owasp-top-ten: ruleset "OWASP Top Ten" tải từ registry (cần mạng) |
| 0:26.2–0:29.8 | s1 | 0:26.2–0:29.8 | Chỉ quét 3 thư mục source của app, không quét node_modules |
| 0:29.8–0:33.0 | s1 | 0:29.8–0:33.0 | Đang quét... (khoảng 3 phút trên máy nhóm) |
| 0:33.0–0:35.5 | s1 | 3:27.0–3:29.5 | Đang quét... (khoảng 3 phút trên máy nhóm) |
| 0:35.5–0:39.5 | s1 | 3:29.5–3:33.5 | Scan Status: Semgrep đã tải rule và bắt đầu đọc 50 file |
| 0:39.5–0:43.0 | s1 | 3:33.5–3:37.0 | Quét xong: 3 finding (đọc chi tiết ở clip sau) |
| 0:43.0–0:45.5 | s1 | 4:14.0–4:16.5 | Quét xong: 3 finding (đọc chi tiết ở clip sau) |
| 0:45.5–0:52.5 | s1 | 4:16.5–4:23.5 | Kéo xuống cuối: khối Scan Summary |
| 0:52.5–1:02.3 | s1 | 4:23.5–4:33.3 | 560 rule tải về, nhưng chỉ 75 rule hợp ngôn ngữ của file (js, json, html...) được chạy |
| 1:02.3–1:07.3 | s2 | 0:00.0–0:05.0 | Khối Scan Status: 50 file của app được quét |
| 1:07.3–1:10.8 | s2 | 0:05.0–0:08.5 | Scan Summary: đọc phần tổng trước khi tin con số finding |
| 1:10.8–1:16.3 | s2 | 0:08.5–0:14.0 | Ran 75 rules on 50 files: 3 findings: đã kiểm bao nhiêu và ra bao nhiêu |
| 1:16.3–1:21.4 | s2 | 0:14.0–0:19.1 | Parsed lines ~100%: mọi file đều đọc được, không có file nào bị bỏ sót vì lỗi parse |
| 1:21.5–1:27.0 | s3 | 0:00.0–0:05.5 | Đọc từng finding trong khối 3 Code Findings |
| 1:27.0–1:31.0 | s3 | 0:05.5–0:09.5 | Dòng đầu mỗi khối: file chứa finding |
| 1:31.0–1:34.0 | s3 | 0:09.5–0:12.5 | Rule id: hardcoded-jwt-secret (khóa JWT viết cứng trong code) |
| 1:34.0–1:37.0 | s3 | 0:12.5–0:15.5 | Message: lỗi gì và cách sửa (dùng biến môi trường hoặc vault) |
| 1:37.0–1:43.0 | s3 | 0:15.5–0:21.5 | server.js:51: số dòng và đoạn code khớp, ở đây là jwt.sign khi đăng nhập |
| 1:43.0–1:46.0 | s3 | 0:21.5–0:24.5 | server.js:105: jwt.verify dùng cùng biến SECRET_KEY |
| 1:46.0–1:49.0 | s3 | 0:24.5–0:27.5 | Dấu ⋮┆---- ngăn 2 chỗ khớp cùng rule trong cùng file |
| 1:49.0–1:53.0 | s3 | 0:27.5–0:31.5 | Finding thứ 3 nằm ở file khác: test_profile.js |
| 1:53.0–2:00.0 | s3 | 0:31.5–0:38.5 | test_profile.js:4 viết cứng lại đúng chuỗi khóa bí mật |
| 2:00.0–2:08.0 | s3 | 0:38.5–0:46.5 | Mở code ra trước khi tin finding: server.js trong VS Code |
| 2:08.0–2:19.0 | s3 | 0:46.5–0:57.5 | Dòng 51 không chứa chuỗi khóa, chỉ dùng biến SECRET_KEY |
| 2:19.0–2:28.7 | s3 | 0:57.5–1:07.2 | Dòng 9: khóa nằm thẳng trong source. 3 finding = 1 nguyên nhân gốc |

### semgrep_04_complex_demo (4:11.0)

| Trong file ghép | Cảnh | Clip gốc | Sub trên màn hình |
| --- | --- | --- | --- |
| 0:00.0–0:05.0 | s1 | 0:00.0–0:05.0 | Bắt đầu từ một lỗi đọc code là hiểu: mở backend/server.js |
| 0:05.0–0:12.0 | s1 | 0:05.0–0:12.0 | Tìm tới API tìm kiếm sản phẩm |
| 0:12.0–0:16.0 | s1 | 0:12.0–0:16.0 | GET /api/products: ô tìm kiếm của web gọi vào đây |
| 0:16.0–0:21.0 | s1 | 0:16.0–0:21.0 | Dòng 142: searchQuery lấy thẳng từ ?search= trên URL, không lọc |
| 0:21.0–0:24.5 | s1 | 0:21.0–0:24.5 | Dòng 144: câu SQL ghép bằng template string |
| 0:24.5–0:30.8 | s1 | 0:24.5–0:30.8 | ${searchQuery} đưa chữ người dùng vào giữa câu SQL → SQL injection (CWE-89, A05) |
| 0:30.8–0:38.8 | s2 | 0:00.0–0:08.0 | Ruleset công khai bỏ sót dòng 144, nên nhóm tự viết rule: semgrep_eshop_rules.yaml |
| 0:38.8–0:44.8 | s2 | 0:08.0–0:14.0 | id, languages, severity: tên rule, chỉ chạy trên JavaScript, mức ERROR |
| 0:44.8–0:50.8 | s2 | 0:14.0–0:20.0 | message: lỗi gì và cách sửa (dùng ? và mảng giá trị) |
| 0:50.8–0:56.8 | s2 | 0:20.0–0:26.0 | metadata: gắn finding với CWE-89 và OWASP A05:2025 |
| 0:56.8–1:03.8 | s2 | 0:26.0–0:33.0 | pattern-regex: template string có từ SELECT/INSERT/UPDATE/DELETE và có ${...} |
| 1:03.8–1:08.3 | s3 | 0:00.0–0:04.5 | Rule thứ 2: XSS trong React |
| 1:08.3–1:15.8 | s3 | 0:04.5–0:12.0 | dangerouslySetInnerHTML chèn HTML thô, bỏ qua bước escape của React |
| 1:15.8–1:23.8 | s3 | 0:12.0–0:20.0 | pattern-either: khớp cả thẻ tự đóng lẫn thẻ có nội dung; $EL, $X khớp mọi thẻ, mọi giá trị |
| 1:23.8–1:29.2 | s3 | 0:20.0–0:25.5 | pattern-not loại chuỗi hằng "...": việc mà grep thông thường không làm được |
| 1:29.2–1:34.2 | s4 | 0:00.0–0:05.0 | Lệnh giống lần quét OWASP, chỉ thay --config bằng file rule của nhóm |
| 1:34.2–1:37.2 | s4 | 0:05.0–0:08.0 | Đang quét... (khoảng 3 phút trên máy nhóm) |
| 1:37.2–1:39.2 | s4 | 2:35.0–2:37.0 | Đang quét... (khoảng 3 phút trên máy nhóm) |
| 1:39.2–1:44.2 | s4 | 2:37.0–2:42.0 | Scan Status: 3 rule của nhóm chạy trên các file JavaScript |
| 1:44.2–1:49.2 | s4 | 2:42.0–2:47.0 | Quét xong. Có nhiều khối finding XSS và lộ lỗi |
| 1:49.2–1:50.2 | s4 | 3:19.0–3:20.0 | Quét xong. Có nhiều khối finding XSS và lộ lỗi |
| 1:50.2–1:59.2 | s4 | 3:20.0–3:29.0 | Scan Summary đã ra, kéo lên đọc từ đầu |
| 1:59.2–2:07.2 | s4 | 3:29.0–3:37.0 | Scanning 25 files with 3 js rules: rule chỉ dành cho JS nên bỏ file JSON, HTML |
| 2:07.2–2:15.2 | s4 | 3:37.0–3:45.0 | SQLi: server.js:144, đúng lỗi đọc tay, ruleset OWASP đã bỏ sót |
| 2:15.2–2:20.2 | s4 | 3:45.0–3:50.0 | 4 sink XSS (dangerouslySetInnerHTML) ở cả 2 frontend |
| 2:20.2–2:24.2 | s4 | 3:50.0–3:54.0 | frontend-web App.jsx:27: tên user hiển thị dạng HTML thô |
| 2:24.2–2:28.2 | s4 | 3:54.0–3:58.0 | Home.jsx:64: chữ tìm kiếm hiển thị dạng HTML thô |
| 2:28.2–2:30.7 | s4 | 3:58.0–4:00.5 | Home.jsx:71: errorHtml, HTML lỗi SQL gửi về từ server.js:149 |
| 2:30.7–2:38.2 | s4 | 4:00.5–4:08.0 | Admin App.jsx:801: thẻ bắt đầu ở 799 nên in từ 799, sink thật ở 801 (không báo sai) |
| 2:38.2–2:47.7 | s4 | 4:08.0–4:17.5 | Lộ lỗi (A10): server.js:149 gửi nguyên văn err.message về client |
| 2:47.7–2:54.2 | s4 | 4:17.5–4:24.0 | Cùng lỗi dạng JSON ở 14 chỗ khác (173, 185...): tổng 15 chỗ lộ lỗi SQL |
| 2:54.2–3:01.7 | s4 | 4:24.0–4:31.5 | Dòng tổng: Ran 3 rules on 25 files: 20 findings = 1 SQLi + 4 XSS + 15 lộ lỗi |
| 3:01.7–3:06.8 | s4 | 4:31.5–4:36.6 | Parsed lines ~100%. Ruleset OWASP: 0 lỗi trong phạm vi; 3 rule tự viết: 20 |
| 3:06.9–3:13.4 | s6 | 0:00.0–0:06.5 | Finding tĩnh chỉ là giả thuyết: chứng minh bằng request thật (PoC) |
| 3:13.4–3:19.4 | s6 | 0:06.5–0:12.5 | Script gửi payload vào API tìm kiếm của EShop và tự kiểm kết quả |
| 3:19.4–3:22.4 | s6 | 0:12.5–0:15.5 | Target: localhost:3000. Chỉ chạy trên EShop local |
| 3:22.4–3:28.4 | s6 | 0:15.5–0:21.5 | SQLi-0 (đối chứng): tìm "iPhone" ra đúng 1 sản phẩm |
| 3:28.4–3:33.4 | s6 | 0:21.5–0:26.5 | SQLi-1: payload ' OR '1'='1 làm điều kiện luôn đúng |
| 3:33.4–3:37.4 | s6 | 0:26.5–0:30.5 | Trả về cả 5 sản phẩm: input đã đổi được logic câu truy vấn |
| 3:37.4–3:46.4 | s6 | 0:30.5–0:39.5 | SQLi-2: một dấu ' làm hỏng câu SQL; lỗi SQLite gửi nguyên văn về client (A10) |
| 3:46.4–3:52.4 | s6 | 0:39.5–0:45.5 | SQLi-3: UNION đọc bảng users, ra email\|mật khẩu\|role của admin |
| 3:52.4–4:01.4 | s6 | 0:45.5–0:54.5 | 2 dòng credential, mật khẩu admin lưu dạng chữ thường |
| 4:01.4–4:07.4 | s6 | 0:54.5–1:00.5 | XSS-1: tên chứa <img onerror> được lưu và trả về nguyên văn |
| 4:07.4–4:11.1 | s6 | 1:00.5–1:04.3 | 5/5 checkpoint PASS: cả 3 lỗi tìm bằng Semgrep đều là lỗi thật |

### semgrep_05_data_driven (2:08.8)

| Trong file ghép | Cảnh | Clip gốc | Sub trên màn hình |
| --- | --- | --- | --- |
| 0:00.0–0:09.0 | s2 | 0:00.0–0:09.0 | Data-driven: file test có nhãn eshop_rules.test.js |
| 0:09.0–0:16.0 | s2 | 0:09.0–0:16.0 | // ruleid: dòng dưới PHẢI bị rule báo (mẫu SQL ghép chuỗi như server.js:144) |
| 0:16.0–0:20.5 | s2 | 0:16.0–0:20.5 | // ok: dòng dưới KHÔNG được báo (câu SQL an toàn dùng placeholder ?) |
| 0:20.5–0:25.2 | s2 | 0:20.5–0:25.2 | Rule lộ lỗi: 2 ca phải khớp (HTML, JSON), 1 ca không được khớp. Thêm ca = thêm dòng |
| 0:25.2–0:30.7 | s3 | 0:00.0–0:05.5 | Chạy semgrep --test trên file test có nhãn |
| 0:30.7–0:34.7 | s3 | 0:05.5–0:09.5 | --test so từng nhãn ruleid/ok với kết quả thật, không quét EShop |
| 0:34.7–0:38.7 | s3 | 0:09.5–0:13.5 | Mỗi lệnh chỉ đưa 1 file test (cả thư mục sẽ lỗi IndexError) |
| 0:38.7–0:43.7 | s3 | 0:13.5–0:18.5 | Đang chạy... |
| 0:43.7–1:03.7 | s3 | 0:18.5–0:38.5 | 2/2 ✓: đếm theo rule (SQLi và lộ lỗi), cả 5 dòng nhãn đều đúng |
| 1:03.7–1:09.7 | s3 | 0:38.5–0:44.5 | Lệnh thứ 2: file test XSS |
| 1:09.7–1:14.7 | s3 | 0:44.5–0:49.5 | Đang chạy... |
| 1:14.7–1:22.0 | s3 | 0:49.5–0:56.8 | 1/1 ✓: rule XSS đúng ở cả 3 dòng nhãn, kể cả ca chuỗi hằng |
| 1:22.0–1:32.5 | s4 | 0:00.0–0:10.5 | Checkpoint: lệnh quét custom rule, thêm --error |
| 1:32.5–1:35.5 | s4 | 0:10.5–0:13.5 | Đang quét... (khoảng 3 phút trên máy nhóm) |
| 1:35.5–1:38.5 | s4 | 2:49.0–2:52.0 | Đang quét... (khoảng 3 phút trên máy nhóm) |
| 1:38.5–1:43.5 | s4 | 2:52.0–2:57.0 | Kết quả giống lần quét trước: 20 finding |
| 1:43.5–1:45.5 | s4 | 3:32.0–3:34.0 | Kết quả giống lần quét trước: 20 finding |
| 1:45.5–1:53.5 | s4 | 3:34.0–3:42.0 | Findings: 20 (20 blocking): mọi finding đều tính là chặn |
| 1:53.5–2:01.5 | s4 | 3:42.0–3:50.0 | Ran 3 rules on 25 files: 20 findings |
| 2:01.5–2:06.5 | s4 | 3:50.0–3:55.0 | echo $? in mã thoát của lệnh vừa chạy |
| 2:06.5–2:08.9 | s4 | 3:55.0–3:57.4 | Mã thoát 1 (khác 0): pipeline CI đánh trượt bước này và chặn merge |

### semgrep_06_failure_modes (0:40.8)

| Trong file ghép | Cảnh | Clip gốc | Sub trên màn hình |
| --- | --- | --- | --- |
| 0:00.0–0:07.0 | s3 | 0:00.0–0:07.0 | Báo động giả vì rule không biết ngữ cảnh: mở server.js |
| 0:07.0–0:14.0 | s3 | 0:07.0–0:14.0 | Dòng 7: rule báo app Express thiếu middleware chống CSRF |
| 0:14.0–0:19.0 | s3 | 0:14.0–0:19.0 | Các dòng app.use chỉ có cors và bodyParser, không có csurf |
| 0:19.0–0:24.0 | s3 | 0:19.0–0:24.0 | Nhưng EShop xác thực ra sao? Tới hàm authenticateToken |
| 0:24.0–0:34.0 | s3 | 0:24.0–0:34.0 | Dòng 101: token đi trong header Authorization, không phải cookie → CSRF không xảy ra |
| 0:34.0–0:40.8 | s3 | 0:34.0–0:40.8 | Dòng 103: rule timing attack báo, nhưng token so với null, không phải với secret → FP |
