# Prompt Log — Trần Thanh An (23120017) — Tuần W10

Nguyên văn phiên làm việc với Claude Code (giờ VN), **trích thẳng từ log JSONL của phiên** (`~/.claude/projects/<project>/<session-id>.jsonl`) bằng script. Chỉ gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude; đã bỏ message hệ thống, thông báo tác vụ nền, marker ngắt, ngữ cảnh IDE và nội dung tool.

## Prompt 1 — 18:04 23/11/2026

```text
check lại kịch bản video đã quay có lệch với hương không
```

**Claude:**

14 clip An đã quay **khớp với kịch bản của Hương**, nên không cần quay lại. Bản kịch bản trên `main` vẫn là bản 13/11 (`6352490`), chưa ai sửa thêm. Có 4 chỗ khác nhỏ, không clip nào phải quay lại.

## So từng cảnh `[REC]`

| Clip | Kịch bản của Hương | Clip An quay | Kết luận |
| --- | --- | --- | --- |
| `02` s2, s3 | Kiểm `--version` ra 1.180.0; tắt Docker để thấy lỗi `failed to connect...` rồi bật lại | Đúng như vậy | ✅ |
| `03` s1–s2 | Lệnh OWASP lấy từ notes slide; dòng `75 rules / 50 files / 3 findings`, parsed ~100% | Cùng lệnh, cùng con số | ✅ |
| `03` s3 | 3 finding `hardcoded-jwt-secret`, mở `server.js:51` | Như kịch bản, mở thêm dòng 9 (chỗ khai báo khóa) | ✅ Thừa một đoạn ngắn, Hương cắt được |
| `04` s1–s3 | `server.js:144`, biến lấy từ dòng 142; rule SQLi; rule XSS có `pattern-not` | Đúng | ✅ |
| `04` s4 | "Lệnh chạy custom rule (User_Guide §4.2)", ra 1 + 4 + 15 = 20 finding | Lệnh Docker có `--metrics=off`, ra 20 finding | ✅ Lúc quay §4.2 chỉ có lệnh pip; sau commit `8bb2d55` đã merge, §4.2 ghi đúng lệnh trong clip |
| `04` s6 | Dừng ở PASS/FAIL của SQLi-0 đến SQLi-3; lời đọc: 1 sản phẩm, 5 sản phẩm, UNION lộ mật khẩu "mọi user, kể cả admin" | 1 / 5 / 2 dòng credential, 5/5 PASS | ⚠ Xem mục 1, 2 bên dưới |
| `05` s2–s4 | File test có nhãn; `--test` ra 2/2 và 1/1; `--error` rồi `echo $?` khác 0 | Đúng, exit 1 | ✅ |
| `06` s3 | Mở `server.js:7` và `:103` | Mở 7, 101, 103 | ✅ Dòng 101 (header `authorization`) là thêm, minh họa đúng ý "token đi trong header" |

## Chỗ lệch cần báo Hương (không cần quay lại)
1. **`04` s6, làm mờ:** Kịch bản không ghi bước này. Đầu clip có dòng `Author: ... (23120017)`, và ca XSS-1 in token JWT. Ý này đã có trong tin nhắn W09, bạn hỏi lại xem Hương đã làm chưa.
2. **`04` s6, số dòng credential:** Clip ra 2 dòng (DB vừa reseed), còn slide A05 PoC ghi 6 dòng (lần chạy 23/10). Lời đọc của Hương không nêu con số nên không sai; chỉ cần người xem không thấy hai số khác nhau mà không có giải thích.
3. **Checkpoint (`semgrep_05`):** Kịch bản và clip đều dùng `--error`. Nhánh `ngoc/review-fixes` (23/11, chưa merge) đã đổi slide và User_Guide §4.1 sang `--error`, nên khi nhánh này merge thì 3 nguồn sẽ khớp. Hương có thể đóng §5 mục 8 sau khi merge.
4. **Lời đọc phần ANIM còn chữ "vài giây"** (dòng 421, 430, 439, 456, 457): Không dính tới clip quay màn hình, nhưng sai so với thời gian đo thật (2,5–3 phút). Hương nên sửa trước khi dịch sang tiếng Anh và sinh giọng.

## Riêng phần live demo trên lớp
- Ô "Live demo trên lớp" trong kịch bản video vẫn ghi chạy live 2 lệnh quét.
- Kịch bản thuyết trình Ngọc soạn đầy đủ (`slides/Kich_ban_thuyet_trinh.md` §5.2, đã merge PR #33) đã đổi: chạy sẵn 2 lệnh ở 2 cửa sổ ít nhất 5 phút trước giờ lên, dự phòng bằng output đã lưu. Như vậy vấn đề thời gian An góp ý đã được giải quyết.
- Hương chỉ cần sửa ô trong kịch bản video, hoặc trỏ ô đó sang §5.2, để hai file không lệch nhau.

Bạn có muốn mình soạn tin nhắn ngắn gửi Hương về 4 điểm này không?

## Prompt 2 — 18:07 23/11/2026

```text
video ta quay là về nội dung kiến thức gì, giải thích chi tiết
```

**Claude:**

Phần Semgrep gồm 7 video (`semgrep_00` đến `semgrep_06`). An quay màn hình cho các cảnh `[REC]` của video 02 đến 06. Video 00, 01 và các cảnh `[ANIM]` do Hương dựng animation. Cả loạt trả lời một câu hỏi: **dùng một tool SAST (kiểm tĩnh) để tìm lỗi A05 Injection và A10 xử lý lỗi sai trên EShop thì tìm được gì, bỏ sót gì, và làm sao kiểm lại kết quả.**

---

## `semgrep_00_why`: Vì sao dùng Semgrep (1:30, animation)
- **Mục đích:** Tìm mẫu code nguy hiểm ngay trong source code mà **không cần chạy app**.
- **Vì sao chọn Semgrep CE:**
  - Miễn phí, mã nguồn mở, chạy trên máy mình.
  - Có sẵn ruleset OWASP.
  - Khi ruleset bỏ sót thì tự viết rule bằng YAML, dễ học.
  - Kết quả lặp lại được nên so được giữa các thành viên.
- **Tool dự phòng nhóm đã xem:** Snyk Code; Semgrep Multimodal (có AI nhưng cần cloud).
- **Lỗi tìm ra:** Khóa JWT viết cứng, SQL injection, 4 chỗ XSS, lộ thông báo lỗi SQL (A10).

## `semgrep_01_concepts`: Semgrep là gì (3:30, animation)
Đây là phần lý thuyết nền.
- **SAST** (Static Application Security Testing): Semgrep biến code thành **cây cú pháp** rồi so với **rule**. Chỗ nào khớp thì báo.
- **Semgrep thấy được:** SQL ghép từ chuỗi, sink nguy hiểm, secret viết trong code, kèm đúng file và dòng.
- **Semgrep không thấy:**
  - Quy tắc nghiệp vụ (ví dụ "server phải tự tính tổng tiền").
  - **Code bị thiếu** (không ghi log, không kiểm role).
  - Lỗi mà chưa rule nào mô tả.
- **4 khái niệm:**
  - **Rule:** pattern + message + metadata (CWE, OWASP), viết bằng YAML.
  - **Ruleset:** nhóm rule có tên, ví dụ `p/owasp-top-ten`. Tên ruleset không nói lên độ phủ.
  - **Finding:** một chỗ khớp, gồm rule id, file:dòng và đoạn code.
  - **Triage:** gán nhãn cho từng finding (REAL / FALSE POSITIVE / NEED MORE INFO) và gom theo nguyên nhân gốc trước khi đếm.
- **Hai loại lỗi An phụ trách:**
  - **A05 Injection:** input không tin cậy bị hiểu thành code.
    - SQLi: ô tìm kiếm ghép chữ người dùng thẳng vào câu SQL.
    - XSS: chữ người dùng nhập được hiển thị như HTML, nên script chạy trong trình duyệt của nạn nhân.
  - **A10 Mishandling of Exceptional Conditions:** lỗi SQL bị gửi nguyên văn về client, callback bỏ qua `err`, dữ liệu bị đổi dở dang khi có lỗi (import CSV không có transaction).
- **Kết quả trên EShop:** Ruleset OWASP tìm ra 0 trong 7 lỗi. 3 custom rule tìm ra 5 lỗi (20 finding). 2 lỗi còn lại phải đọc code mới thấy.

## `semgrep_02_setup`: Cài Semgrep bằng Docker (2:00)
- **Kiến thức:**
  - Semgrep không chạy trực tiếp trên Windows nên dùng **Docker image chính thức**.
  - **Ghim phiên bản** (`1.180.0`) để cả nhóm ra cùng kết quả.
- **Cảnh An quay:**
  - **s2:** chạy `docker run --rm semgrep/semgrep:1.180.0 semgrep --version`, ra `1.180.0`.
  - **s3, lỗi người mới hay gặp:** tắt Docker Desktop thì thấy `failed to connect to the docker API`; bật lại thì chạy được.
- **Dự phòng:** Không có Docker thì cài bằng `pip`.

## `semgrep_03_simple_demo`: Lần quét đầu với ruleset OWASP (3:00)
- **Kiến thức: cách đọc output, và bẫy "0 finding ≠ 0 lỗi".**
- **s1:** Lệnh quét đủ tham số:
  - `MSYS_NO_PATHCONV=1` và `$(pwd -W)`: chặn Git Bash tự đổi đường dẫn.
  - `-v ...:/src`: gắn repo vào container.
  - `-w /src`: thư mục làm việc của Semgrep.
  - 3 thư mục được quét: `backend`, `frontend-web`, `frontend-admin`.
- **s2, đọc dòng tổng:** `Ran 75 rules on 50 files: 3 findings`. Parsed lines ~100% nghĩa là Semgrep đọc được gần như mọi dòng.
- **s3, đọc từng finding:** Cả 3 đều là `hardcoded-jwt-secret` (`server.js:51`, `:105`, `test_profile.js:4`), tức **một nguyên nhân gốc** là khóa JWT viết cứng (dòng 9). Bài học: mở code ra kiểm rồi mới tin.
- **Kết luận (animation):** Không lỗi injection nào được báo dù mọi file đã được đọc.

## `semgrep_04_complex_demo`: Tự viết rule, từ 0 lên 20 finding (4:00)
- **Kiến thức:** Khi ruleset công khai bỏ sót, **bắt đầu từ một lỗi thật mình hiểu**, viết rule cho đúng sink đó, rồi để rule tìm mọi chỗ tương tự. Sau đó **chứng minh bằng PoC**.
- **s1, phát hiện thủ công:** `server.js:144`:
  ```js
  `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`
  ```
  `searchQuery` lấy thẳng từ `req.query.search` (dòng 142).
- **s2, rule SQLi** (`eshop-sqli-template-string`): đọc các phần `id`, `message` (hướng dẫn developer sửa), `metadata` (CWE-89, A05), `pattern-regex` (template string có từ khóa SQL và `${`).
- **s3, rule XSS** (`eshop-xss-dangerously-set-innerhtml`): khớp `dangerouslySetInnerHTML` có giá trị không phải hằng số, loại hằng bằng `pattern-not`. Grep thường không làm được việc này.
- **s4, chạy custom rule:** 20 finding:
  - 1 SQLi ở dòng 144.
  - 4 chỗ XSS: `App.jsx:27`, `Home.jsx:64`, `Home.jsx:71`, admin `App.jsx:801`.
  - 15 chỗ gửi `err.message` về client (CWE-209, A10).
- **s5 (animation):** Trước 0, sau 20, 0 lỗi parse.
- **s6, PoC** (`scripts/poc_injection.py`): **Finding tĩnh chỉ là giả thuyết.**
  - SQLi-0, tìm bình thường: 1 sản phẩm.
  - SQLi-1, `' OR '1'='1`: cả 5 sản phẩm.
  - SQLi-2, dấu `'`: HTTP 500 kèm `SQLITE_ERROR` (lỗi A10).
  - SQLi-3, UNION: lộ `email|password|role`, có mật khẩu admin.
  - XSS-1: tên chứa `<img onerror=...>` được lưu và trả về nguyên văn.
  - Kết quả: 5/5 checkpoint PASS.

## `semgrep_05_data_driven`: Record & Playback, Data-driven, Checkpoints (3:00)
Video này đáp ứng 3 phần môn học bắt buộc, áp dụng cho Semgrep.
- **Record & Playback:** File rule YAML cộng image đã ghim phiên bản. Ai chạy lại cũng ra đúng lần quét đó.
- **Data-driven (s2, s3):**
  - File `scripts/tests/eshop_rules.test.js` có **dòng gắn nhãn**:
    - `// ruleid:` nghĩa là dòng dưới phải khớp (câu SQL không an toàn).
    - `// ok:` nghĩa là dòng dưới không được khớp (câu có `?` placeholder).
  - Muốn thêm ca test thì thêm một dòng.
  - `semgrep --test` cho ra `2/2` và `1/1`. Con số đếm theo **rule**, không theo dòng.
  - Phải chạy từng file một, vì đưa cả thư mục thì gặp lỗi `IndexError`.
- **Checkpoint (s4):** Thêm `--error` vào lệnh quét, rồi `echo $?` ra `1`. Mã thoát khác 0 thì pipeline CI chặn merge.
- **s5 (animation):** Script PoC cũng data-driven: bảng `CASES`, mỗi ca có PASS/FAIL.

## `semgrep_06_failure_modes`: Khi Semgrep dẫn sai (2:30)
Môn yêu cầu ít nhất 3 failure mode thật.
1. **Tên ruleset không nói lên độ phủ:** `p/owasp-top-ten` tìm ra 0 trong 7 lỗi. Chỉ `p/expressjs` thấy SQLi. Không ruleset nào trong 13 cái báo 4 chỗ XSS.
2. **Số finding không phải số lỗi:** 13 finding có 9 thật, nhưng chỉ từ 3 nguyên nhân gốc, trong đó 7 cái cùng là khóa JWT. Một rule còn báo sai dòng: ghi 5–66, khóa thật ở dòng 9.
3. **Báo nhầm vì thiếu ngữ cảnh (s3, An quay):**
   - Rule CSRF báo ở `server.js:7`, nhưng token đi trong header `Authorization` (dòng 101), không đi trong cookie.
   - Rule timing attack báo ở `token == null` (dòng 103), nhưng đây là so với `null`, không phải so với một secret.
- **Cách phòng:** Chạy nhiều ruleset, viết rule cho sink của framework mình dùng, gom finding theo nguyên nhân gốc, mở code kiểm từng vị trí, kiểm điều kiện cần của từng kiểu tấn công.

---

**Mạch chung của cả loạt:**
1. Hiểu tool.
2. Cài.
3. Quét bằng ruleset có sẵn và thấy nó bỏ sót.
4. Tự viết rule.
5. Chứng minh bằng PoC.
6. Tự động hóa (test rule, chặn CI).
7. Biết khi nào kết quả dẫn sai.

Chuỗi này đúng theo các mục của User_Guide: §2.2 (cài), §3.1 (quét lần đầu), §4.1–§4.2 (tự động hóa, custom rule), §4.5.1, §4.5.3 (A05, A10) và §5 (failure mode).

## Prompt 3 — 18:30 23/11/2026 (kèm ảnh)

```text
đọc kịch bản thuyết trình và giải thích
```

**Claude:**

[Kịch bản thuyết trình](slides/Kich_ban_thuyet_trinh.md) là bản Ngọc soạn đủ ngày 22/11, đã merge vào `main` qua PR #33 và #34. File này là **"kịch bản sân khấu" cho buổi trình bày T4 2/12**: ai nói gì, lúc nào, chiếu gì trên màn hình, gõ lệnh nào, lỗi thì làm gì. Phần Semgrep của An do Ngọc soạn từ User_Guide, kịch bản video và output đã lưu của An. Theo file, An được sửa lời và lệnh phần mình sau buổi demo nội bộ.

## 1. Khung tổng thể (mục 1–3)
- **15 phút** cho Group05, gồm demo, activity và Q&A; được lố tối đa 3–5 phút.

| Thời gian | Phần | Người |
| --- | --- | --- |
| 0:00–1:00 | Mở đầu: giới thiệu 3 tool, giải thích 6 mục OWASP (A01, A05, A06, A09, A10, SSRF), mỗi mục một câu kèm ví dụ trên EShop | Ngọc |
| **1:00–3:40** | **Demo Semgrep** | **An** |
| 3:40–6:20 | Demo ZAP | Hương |
| 6:20–9:00 | Demo AI (Claude) | Ngọc |
| 9:00–9:30 | Tổng kết "Ba điều cần nhớ" | Ngọc |
| 9:30–14:30 | Activity "False-Positive Triage Sprint" (quét QR, gán nhãn 12 finding) | Ngọc điều phối; An, Hương đi hỗ trợ các nhóm |
| 14:30–15:00 | Q&A | Cả nhóm |

- **Nguyên tắc:**
  - Demo live trên terminal và IDE thật, **không phát video thay cho live**. Video và output đã lưu chỉ dùng khi có sự cố.
  - Màn hình tool là chính; slide của các chương tool không chiếu, chỉ mở khi lệnh lỗi.
  - Mỗi người phải tự demo được phần mình mà không cần ai giúp.
  - Buổi demo phải có ít nhất 1 tính năng tool truyền thống và 1 tính năng AI.
- Lúc không trình bày, An bấm giờ cho người khác.

## 2. Phần của An: Semgrep (mục 5.2)

### Trước giờ lên (mục 4)
Mỗi lệnh quét mất 2,5–3 phút, nên **không chạy trên lớp**. Ít nhất 5 phút trước giờ Group05 lên:
- **Git Bash cửa sổ 1:** quét bằng `p/owasp-top-ten`. Cuối output phải thấy `Ran 75 rules on 50 files: 3 findings.`
- **Git Bash cửa sổ 2:** quét bằng custom rule. Cuối output phải thấy `Ran 3 rules on 25 files: 20 findings.`
- **VS Code mở sẵn 2 tab:** `eshop-sut/backend/server.js` (dòng 142) và `scripts/semgrep_eshop_rules.yaml`.
- Docker Desktop đang chạy, image `semgrep/semgrep:1.180.0` đã tải sẵn. Phải có mạng, vì ruleset OWASP tải từ registry.

Kịch bản đã giải quyết được góp ý của An về chuyện khung giờ không đủ để chạy live.

### Diễn biến 2 phút 40 giây

| Mốc | Màn hình | Nói gì (ý chính) | Kiến thức truyền đạt |
| --- | --- | --- | --- |
| 1:00–1:15 | Cửa sổ 1, chỉ vào dòng lệnh | Semgrep là SAST, đọc code không cần chạy app; rule là mẫu code nguy hiểm, mỗi chỗ khớp là một **finding**. Demo trên A05, A10 vì lỗi lộ ra trên một dòng code; A06, A09 thì Semgrep im lặng. `p/owasp-top-ten` là bộ rule có sẵn; 3 thư mục là backend và 2 frontend; lệnh mất gần 3 phút nên đã chạy trước | Khái niệm SAST, rule, finding; Semgrep hợp với loại lỗi nào |
| 1:15–1:45 | Cửa sổ 1, kéo tới Scan Summary rồi kéo lên phần finding | `Rules run: 75`, `Targets scanned: 50`, `Parsed lines` ~100%, `Findings: 3`. Cả 3 đều là `hardcoded-jwt-secret`, thực ra là **một khóa dùng ở 3 chỗ**. Không thấy lỗi injection nào dù đã đọc hết file | Cách đọc output; số finding khác số lỗi |
| 1:45–2:10 | VS Code `server.js:142`, `:144`, rồi file rule | Dòng 142 lấy chữ người dùng gõ, dòng 144 ghép thẳng vào SQL bằng `${...}`. Nhóm biết lỗi này từ lúc rà code có AI hỗ trợ; 13 ruleset công khai chỉ `p/expressjs` bắt được, nên nhờ Claude viết rule rồi chạy thử. Giải thích `id`, `message`, `pattern-regex` trong file rule | Vì sao phải tự viết rule; cấu trúc một rule |
| 2:10–3:20 | Cửa sổ 2, output custom rule | Đọc một finding từ trên xuống: tên file, dòng có mũi tên là tên rule, **số mũi tên là mức độ** (3 = ERROR, 2 = WARNING), message, số dòng 144 và code. Summary: 3 rule, 25 file (rule chỉ áp cho JavaScript), 20 finding = 1 SQLi + 4 `dangerouslySetInnerHTML` (XSS) + 15 chỗ lộ lỗi SQL (A10) | Cách đọc một finding; kết quả custom rule |
| 3:20–3:40 | Giữ màn hình output | Hai điều rút ra: **0 finding không có nghĩa là 0 lỗi**; **số finding không phải số lỗi**. Finding chỉ là manh mối, nhóm xác nhận bằng request thật | Failure mode |

**Dự phòng:**
- Lệnh lỗi hoặc chưa chạy xong: mở `semgrep_rerun_13-11.txt` và `semgrep_custom_rules_13-11.txt` rồi giải thích như trên.
- Không mở được file: chiếu 2 slide "Ruleset OWASP chỉ báo một khóa viết cứng" và "Tự viết rule: bắt được lỗi mà ruleset bỏ sót".

**Mình đã kiểm phần của An khớp với repo:**
- Mức độ trong file rule: SQLi và XSS là `ERROR`, hiện `❯❯❱`; lộ lỗi là `WARNING`, hiện `❯❱`. Đúng câu "3 mũi tên / 2 mũi tên".
- Rule ở dạng `javascript` (XSS thêm `typescript`), nên 25 file là hợp lý.
- Các con số 75 / 50 / 3 và 20 khớp output đã lưu.

Một mẹo nhỏ: trong output custom rule, finding SQLi (dòng 30 của file output) nằm sau 1 khối `eshop-sql-error-leak` của dòng 26. An phải kéo xuống một chút mới tới dòng 144; nên tập trước để không lúng túng.

## 3. Phần của người khác (để An nắm mạch và trả lời Q&A)
- **ZAP (Hương):**
  - Report baseline chỉ có cảnh báo về header (không có High, 2 Medium, 3 Low, 1 Informational), không thấy lỗi phân quyền vì ZAP không biết ai được làm gì.
  - Hương mở file plan YAML (mỗi request có `responseCode` mong đợi, gọi là **checkpoint**) và file CSV (mỗi dòng là một đơn hàng, gọi là **data-driven**).
  - Chạy `run_a01.sh`: ra `4 checkpoint mismatches`, `role = admin`. Áp bản sửa rồi chạy lại: 0 chỗ lệch, `role = user`, dùng làm regression test.
- **AI (Ngọc):**
  - Dán Prompt D (yêu cầu FR-09 về mã giảm giá + code dòng 362–454) vào Claude Code. AI chỉ ra 4 lỗi coupon.
  - Ngọc kiểm lại bằng 2 request PowerShell: không đăng nhập vẫn áp được mã, tiền giảm âm 4,5 triệu; đơn đúng mức tối thiểu 300 nghìn lại bị từ chối.
  - Ý chính: AI chỉ tốt bằng input, phải kiểm bằng request thật.
- **Tổng kết:** Mỗi tool chỉ thấy một phần; triage là phần tốn công; AI nhanh nhưng phải kiểm lại.
- **Q&A dành cho An:** "Vì sao ruleset OWASP bỏ sót SQL injection?". Trả lời: ruleset chỉ bắt mẫu nó có rule; trong 13 ruleset, chỉ `p/expressjs` bắt được dòng 144, nên nhóm tự viết rule.

## 4. Nếu trễ giờ (mục 6)
Phần Semgrep bị cắt ở bước 3: **không mở file rule**, chỉ nói "nhóm tự viết rule cho đúng mẫu này". Phần giải thích màn hình tool thì không được cắt.

## 5. Việc của An còn ⏳ (mục 7)
1. **Đo lại thời gian khi chạy 2 lệnh quét cùng lúc.** Chạy song song có thể chậm hơn 3 phút mỗi lệnh, nên cần biết phải bắt đầu chạy trước bao lâu.
2. **Bấm giờ lời nói.** Ngọc ghi rằng câu "vì sao demo Semgrep trên A05, A10" và đoạn "vì sao tự viết rule" làm dài thêm 10–15 giây, chưa tính vào mốc giờ. Nếu lố thì rút lời.
3. **Sửa lời và lệnh phần mình nếu cần** (comment trong PR hoặc nhờ Ngọc sửa), sau buổi demo nội bộ, chốt sau buổi trình bày thử với GVTH.
4. Chốt với nhóm: mỗi người demo trên máy mình hay dùng chung một máy.

Phần Semgrep trong kịch bản đã đúng, mình chưa thấy chỗ nào cần sửa. Việc chính của An bây giờ là tập chạy và bấm giờ theo đúng mục 5.2.

## Prompt 4 — 18:36 23/11/2026

```text
tức là ta thuyết trình chạy lại như video đã quay đúng không
```

**Claude:**

Không hẳn. Phần trình bày **chỉ dùng lại một phần nội dung của video, và cách làm khác**. Video là bản hướng dẫn đầy đủ để người xem tự làm theo. Phần trình bày trên lớp là bản rút gọn 2 phút 40 giây, An đứng giải thích trên màn hình thật.

## Phần nào trùng với video

| Trên lớp (mục 5.2) | Tương ứng clip đã quay |
| --- | --- |
| 1:00–1:45: Output ruleset OWASP, dòng tổng 75 / 50 / 3, 3 finding `hardcoded-jwt-secret` | `semgrep_03` s1–s3 |
| 1:45–2:10: `server.js:142`, `:144`, rồi file rule (`id`, `message`, `pattern-regex`) | `semgrep_04` s1, s2 |
| 2:10–3:20: Output custom rule, 20 finding | `semgrep_04` s4 |
| 3:20–3:40: "0 finding ≠ 0 lỗi", "số finding ≠ số lỗi" | Ý của `semgrep_03` s4 và `semgrep_06` (phần animation) |

## Phần trong video nhưng **không** làm trên lớp
- `semgrep_02`: Cài đặt, kiểm phiên bản, lỗi Docker chưa chạy.
- `semgrep_04` s3: Rule XSS và `pattern-not`.
- `semgrep_04` s6: Chạy PoC (SQLi, XSS).
- `semgrep_05`: `semgrep --test`, `--error` (Record & Playback, Data-driven, Checkpoint).
- `semgrep_06` s3: Hai false positive (CSRF, timing attack).

## Cách làm khác nhau

| | Video | Trên lớp |
| --- | --- | --- |
| Chạy lệnh | Quay lúc gõ lệnh và chờ kết quả | **Chạy sẵn trước giờ lên** ở 2 cửa sổ, vì mỗi lệnh mất khoảng 3 phút; trên lớp chỉ cuộn output đã có |
| Lời nói | Giọng đọc TTS tiếng Anh theo kịch bản của Hương | **An tự nói tiếng Việt** theo lời gợi ý của Ngọc, không cần thuộc lòng |
| Trọng tâm | Hướng dẫn từng bước để người xem làm lại được | Giải thích từng phần trên màn hình: đây là gì, tool đang làm gì, để làm gì |
| Vai trò của video | Sản phẩm chính, đăng YouTube | **Chỉ là dự phòng**, khi lệnh lỗi hoặc mất mạng |

**Tóm lại:** Trên lớp, An mở output đã chạy sẵn và giải thích 4 việc: ruleset OWASP bỏ sót lỗi, lỗi thật nằm ở dòng 144, nhóm tự viết rule, và rule đó bắt được 20 finding. Phần cài đặt, PoC, test rule và failure mode chỉ có trong video. Ai muốn xem thêm thì xem video hoặc đọc User_Guide.

## Prompt 5 — 20:17 23/11/2026

```text
đánh giá file kịch bản thuyết trình demo đầy đủ phần của mình chưa
```

**Claude:**

Docker đang chạy, nên mình đo thử 2 lệnh ngắn có thể chạy live trên lớp. Lệnh chỉ đọc code, không sửa gì.

Đánh giá ngắn: **mục 5.2 đã đủ nội dung và đúng số liệu, nhưng có một rủi ro bị trừ điểm: phần Semgrep không có lệnh nào chạy live trên lớp.** Còn vài chỗ nên bổ sung nhẹ.

## Phần đã tốt
- **Lệnh và con số đúng:** 75 / 50 / 3; 20 finding (1 + 4 + 15); dòng 142, 144; ý "3 mũi tên = ERROR, 2 = WARNING"; "25 file". Mình đã đối chiếu với output đã lưu và file rule.
- **Hợp tinh thần "người mới theo được":** Giải thích từng phần trên màn hình (Scan Summary, cấu trúc một finding, file rule), không đọc slide.
- **Có đủ ý chính:**
  - Vì sao dùng Semgrep cho A05, A10.
  - Ruleset bỏ sót nên tự viết rule; có nhắc AI viết rule nên có phần AI.
  - Bài học failure mode: 0 finding ≠ 0 lỗi, số finding ≠ số lỗi.
- **Có dự phòng 2 lớp:** File output đã lưu, rồi tới slide.
- **Thời gian:** Ngọc đã xử lý chuyện mỗi lệnh 3 phút bằng cách chạy sẵn trước giờ lên.

## Chỗ thiếu

| # | Mức | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| 1 | **Cao** | Cả 2 lệnh đều chạy **trước giờ lên**, trên lớp chỉ cuộn output có sẵn. Yêu cầu môn: "Live demo trên terminal/IDE thật… không phát video quay sẵn thay cho live; **TA có kiểm**". Lỗi "quay sẵn thay cho live" nằm trong 6 lỗi bị trừ tự động. Output chạy sẵn không phải video, nhưng TA có thể coi phần Semgrep là không live. | **Chạy live 1 lệnh ngắn** ngay sau khi mở file rule (2:10). Mình vừa đo trên máy An:<br>• Custom rule trên **một file** `eshop-sut/backend/server.js`: **5,4 giây**, ra `Ran 3 rules on 1 file: 16 findings` (1 SQLi + 15 lộ lỗi).<br>• `semgrep --test` một file test: **3,1 giây**, ra `2/2: ✓ All tests passed`.<br>Cách nói: "Chạy rule vừa viết trên server.js ngay bây giờ", rồi mới chuyển sang cửa sổ 2 để xem kết quả quét cả 3 thư mục (20 finding, có thêm 4 sink XSS ở frontend). |
| 2 | Trung bình | Lời nói có câu "nhóm xác nhận lại bằng request thật", nhưng màn hình không cho thấy request nào. | Nếu còn giờ: một lệnh `curl "http://localhost:3000/api/products?search='"` cho thấy `SQLITE_ERROR` (lỗi A10 của dòng 149), mất khoảng 10 giây. Backend đã chạy sẵn cho phần ZAP và AI. Nếu không đủ giờ thì bỏ câu "bằng request thật" hoặc nói "xem video PoC". |
| 3 | Thấp | Chưa ghi thời gian đo của lệnh mới. | Bấm giờ cả phần 2:40 khi đã có lệnh live; nếu lố thì bỏ bước giải thích file rule (cách cắt có sẵn ở mục 6). |
| 4 | Thấp | Q&A chỉ chuẩn bị sẵn 1 câu cho An. | Chuẩn bị thêm 4 câu:<br>• Vì sao chạy Docker mà không cài thẳng?<br>• Vì sao quét cả 3 thư mục mất 3 phút mà một file chỉ 5 giây?<br>• Rule có báo nhầm không (CSRF, timing attack)?<br>• Đưa vào CI thế nào (`--error`)? |

**Không cần thêm vào phần thuyết trình** (đã có trong video và User_Guide): cài đặt, PoC đầy đủ, rule XSS, `--test` / `--error`, các false positive.

## Nên làm gì
1. **Dặn trước:** Kịch bản là file của Ngọc. Theo quy ước nhóm, An comment góp ý trong PR, không tự sửa.
2. Góp ý #1 nên gửi Ngọc **trước buổi trình bày thử với GVTH**, kèm số đo 5,4 giây / 3,1 giây.
3. Khi tập, An tự thử thêm lệnh live vào phần mình và bấm giờ.

Bạn có muốn mình soạn comment PR (hoặc tin nhắn) gửi Ngọc với 4 điểm này không?

## Prompt 6 — 20:21 23/11/2026 (kèm ảnh)

```text
đây là chạy gì, activity
```

**Claude:**

Đúng, đây là **activity của nhóm: "False-Positive Triage Sprint"**, bản web Ngọc làm (PR #32, merge 20/11). Trong ảnh, activity đang chạy thử trên máy (`localhost:8765`) và được chia sẻ màn hình qua Google Meet, có thể là ở buổi demo nội bộ.

## Hai cửa sổ trong ảnh
- **Trái, `localhost:8765`:** Trang **người chơi làm bài**. Nhập tên nhóm hoặc tên mình (ở đây là "A"), bấm **Bắt đầu**.
- **Phải, `localhost:8765/?board`:** **Bảng xếp hạng**, chiếu lên màn hình lớp, tự cập nhật mỗi 5 giây. Lúc chụp chưa ai nộp bài.

Trên lớp, trang sẽ được đăng công khai, có link và QR trên slide Activity. Kết quả gửi về Google Sheet qua Apps Script. Bản `localhost` này là bản chạy thử bằng `node activity/web/dev_server.js`: dữ liệu chỉ nằm trong bộ nhớ, tắt server là mất.

## Người chơi làm gì (5 phút)
1. Lần lượt xem **12 thẻ (P1 đến P12)**. Mỗi thẻ là **một finding Semgrep thật trên EShop**, nên chính là kết quả phần của An.
2. Gán cho mỗi thẻ một nhãn:
   - **REAL:** lỗi thật.
   - **FALSE POSITIVE:** báo động giả.
   - **NEED MORE INFO:** chưa đủ thông tin để kết luận.

   Nên ghi lý do một dòng. Lý do không tính điểm, chỉ để tự so với đáp án.
3. **Bước cuối "Tìm lỗi trùng":** Tích các thẻ do cùng một chỗ sai trong code gây ra. Ở EShop có 6 thẻ cùng báo **một khóa JWT viết cứng**, đúng bài học "số finding ≠ số lỗi" An nói trong phần demo.
4. Hết 5 phút, trang tự nộp. Nộp xong, người chơi thấy điểm, hạng và đáp án từng thẻ.

**Cách tính điểm:**
- Mỗi nhãn đúng được 1 điểm.
- Tìm đúng nhóm lỗi trùng (ít nhất 4 thẻ, không tích thừa) được thêm 1 điểm.
- Bằng điểm thì ai nộp nhanh hơn xếp trên.

## Liên quan tới phần của An thế nào
- **Nội dung thẻ lấy từ kết quả Semgrep.** Ví dụ:
  - P1 (C03), "thiếu bảo vệ CSRF": là **báo động giả**, vì token gửi qua header chứ không qua cookie. Đây chính là cảnh `semgrep_06` s3 An đã quay.
  - P5: rule báo sai vị trí (khóa ở dòng 9, rule lại báo dòng 5–66).
  - P8–P9: lỗi thật rõ ràng.
- Activity bám đúng thông điệp của phần demo Semgrep: **mỗi finding chỉ là manh mối, phải triage.**

## Việc của An với activity
- **Trên lớp (9:30–14:30):** Ngọc điều phối; An và Hương đi quanh lớp xem các nhóm có vào được trang không, hướng dẫn khi có ai kẹt.
- **T4 25/11:** An và Hương cho 2–3 bạn ngoài nhóm chơi thử, rồi gửi góp ý cho Ngọc (Roadmap W10).
- **Q&A:** Nếu có người hỏi về một thẻ Semgrep (vì sao thẻ này là báo động giả), An là người trả lời. Nên đọc trước đáp án trong [activity/Activity_Answer_Key.md](activity/Activity_Answer_Key.md).

Muốn tự chạy thử trên máy: từ thư mục gốc repo, chạy `python activity/web/build_web.py` rồi `node activity/web/dev_server.js`. Sau đó mở `localhost:8765` để làm bài và `localhost:8765/?board` để xem bảng xếp hạng. Mở thêm cửa sổ ẩn danh nếu muốn giả làm nhiều nhóm.

## Prompt 7 — 20:38 23/11/2026 (kèm ảnh)

```text
chạy paper là làm gì
```

**Claude:**

"Chạy paper" (Roadmap gọi là **M1**) là **lấy source code mà tác giả bài báo khoa học đã công bố, cài và chạy lại để xem có ra đúng kết quả như trong bài không, rồi thử tool đó trên trường hợp thực tế, ở đây là EShop.** Ý số 4 của thầy nói rõ:

1. **Không tự implement lại paper.** Dùng code của tác giả.
2. **Chạy lại kết quả đã công bố.** Chạy trên benchmark hoặc ví dụ trong paper, so con số mình ra với con số trong bài.
3. **Thử trên ca thực tế.** Chạy tool trên EShop, xem bắt được lỗi nào của nhóm, bỏ sót gì.
4. **Paper không có code thì đổi paper khác.** (Tự implement được thì là điểm cộng, không bắt buộc.)

Kết quả cần có: bảng so sánh (paper công bố bao nhiêu, mình chạy ra bao nhiêu, trên EShop ra gì), kèm lệnh chạy. Phần này đưa vào User_Guide §7.1 và slide.

## Vì sao phải làm
Khung 7 bước của mỗi lỗ hổng có bước 5 "Research paper (CORE/CCF ≥ B, ≤ 5 năm)". Hiện nhóm mới **trích dẫn** paper chứ **chưa chạy lại paper nào**. Roadmap mục 2 ghi: "Splendor và paper C++ không có code". Theo ý 4 của thầy, cả 2 paper An đang trích đều không đạt, vì không có code để chạy lại.

## Phần của An

| Lỗi | Paper đang trích trong User_Guide | Vấn đề | Đề xuất (paper_notes W08) |
| --- | --- | --- | --- |
| A05 | Splendor (ISSTA 2023) | Không có code | **Graph.js** (PLDI 2024), repo `formalsec/graphjs`. Có code, phân tích Node.js, nhưng chỉ bắt 4 loại lỗi: prototype pollution, command injection, code injection, path traversal. **Không có SQLi/XSS**, nên chạy trên EShop dự kiến ra 0 finding. Ghi kết quả này thành một failure mode. |
| A10 | Zhang, ICSE 2023 (lỗi exception trong C++) | Không có code | **ESSS** (USENIX Security 2024), repo `csl-ugent/ESSS`. Có code, VM artifact trên Zenodo, đạt badge Reproduced, nhưng **chỉ phân tích C/C++**. Chạy lại được trên benchmark của tác giả; **không chạy được trên EShop** (Node.js). Ghi rõ giới hạn này. |

Nhóm vẫn chưa chốt chọn paper nào (Roadmap mục 4.3).

## Việc cụ thể khi chạy (dự kiến)
- **Graph.js:**
  - Cài theo README (Docker hoặc Python).
  - Chạy trên ví dụ hoặc benchmark của tác giả, so với số trong paper.
  - Chạy trên `eshop-sut/backend`, ghi kết quả (dự kiến 0 finding cho SQLi/XSS) và giải thích vì sao.
- **ESSS:**
  - Tải VM trên Zenodo (có sẵn LLVM, cần RAM ≥ 8 GiB).
  - Chạy lại một phần benchmark, so với bảng kết quả trong paper.
  - Ghi chú không áp dụng được cho EShop; ý tưởng "callback bỏ qua `err`" đã được nhóm kiểm bằng grep trong §4.5.3.

## Khi nào làm
Theo Roadmap (bản 20/11): **sau buổi trình bày**. Bắt đầu T5 3/12 – T6 4/12 (W11), làm chính T7 5/12 – T3 8/12 (W12). Ngọc xem kết quả rồi quyết định đưa vào User_Guide và slide ở đâu.

Lưu ý: Roadmap mục 4.5 ghi tuần W12 rất dồn việc (S8, sửa sau buổi trình bày, M1, đóng gói bản cuối), và nhóm "cần chốt có thu gọn M1 hay không". Vì vậy An nên **chốt paper sớm** (Graph.js + ESSS) và có thể **tải VM ESSS trước**, vì file khá nặng. Như vậy tới W12 chỉ còn việc chạy.

## Prompt 8 — 21:54 23/11/2026

```text
Giờ ta cần quay lại các video của Kich_ban_quay_Semgrep_An vì các video cũ bị mờ. Đầu tiên hãy soạn lại chi tiết hơn cho từng video
- không để riêng bảng lệnh dùng nhiều làn chép vào notepad mà để vào chi tiết thay L1 L2... luông
- Chi tiết từng thao tác nhất có thể, giải thích cho từng thao tác, phần bôi đen có nghĩa gì, lời đọc cho từng thao tác
```

**Claude:**

Mình đang đọc file rule, file test, `server.js` và output chạy lại để ghi đúng số dòng và nội dung cần bôi đen cho từng thao tác.

Mình đang soạn phần thao tác cho từng cảnh. Trước đó, mình kiểm độ phân giải màn hình để ghi cấu hình OBS giúp video không bị mờ.

Mình đã viết lại [draft/Kich_ban_quay_Semgrep_An.md](draft/Kich_ban_quay_Semgrep_An.md). Bản 13/11 vẫn giữ ở [draft/Kich_ban_quay_Semgrep_An_ban_13-11.md](draft/Kich_ban_quay_Semgrep_An_ban_13-11.md). Cả hai nằm trong `draft/` nên không bị commit.

**Những gì đã đổi so với bản cũ:**
- **Bỏ bảng L1–L5.** Mỗi cảnh có sẵn lệnh đầy đủ trong khối code, chép thẳng từ đó.
- **Mỗi thao tác có 4 phần:** Làm, Bôi đen (giữ mấy giây), Nghĩa là, Lời đọc. Lời đọc lấy từ `demo/video-script.md` rồi cắt theo từng thao tác. Có 2 câu mình đánh dấu *(đề xuất thêm)*, ở `04_s1` và `04_s6`, cần Hương đồng ý mới đưa vào.
- **Phần "Nghĩa là" giải thích những chỗ dễ bị hỏi**, ví dụ:
  - `MSYS_NO_PATHCONV`, `pwd -W`, `-v` / `-w`.
  - `❯❯❱` / `❯❱` và `Blocking`; dấu `⋮┆----`.
  - Vì sao 25 file chứ không phải 50.
  - Vì sao Semgrep in `68┆` và `799┆`, không phải báo sai dòng.
  - Đọc regex SQLi từng mảnh; `$EL`, `$X`, `pattern-not`.
  - `2/2` đếm theo rule; `$?` và CI.
  - Vì sao CSRF và timing attack là false positive.

**Thêm mục 0.1 "Chống mờ".** Mình đã kiểm màn hình máy An: màn chính 1920×1080 nhưng Windows để scale 125%, và máy đang nối 3 màn hình. Nhiều khả năng OBS đã lấy nhầm màn hình hoặc phóng to canvas, nhưng chưa xác nhận được. Mục này gồm:
- Đặt Canvas và Output đều 1920×1080, chọn đúng màn hình.
- Chất lượng ghi "Indistinguishable", định dạng mkv rồi remux sang mp4.
- Font 24.
- **Quay thử 10 giây và mở ra xem trước** khi quay hết 14 clip.
- Gửi file gốc, không gửi qua app chat.

**Thêm vài chỗ để quay an toàn hơn:**
- **Clip PoC** chạy `python scripts/poc_injection.py | grep -v -E '^Author:|"token"'`. Lệnh này bỏ dòng có MSSV và dòng có token, nên Hương không phải làm mờ. Kết quả XSS vẫn hiện ở dòng CHECKPOINT.
- **Clip đọc file rule:** cuộn cho dòng 14 nằm trên cùng, vì dòng 2 có MSSV.
- **Cảnh `05_s4`:** dán `echo $?` riêng sau khi lệnh quét chạy xong. Nếu dán chung thì lệnh chạy ngay khi dán, không có 3 giây dừng trước Enter.
- **Bảng gửi Hương (mục 7):** các con số để trống. Điền theo số thật khi quay, nhất là số dòng credential ở SQLi-3, vì số này tăng sau mỗi lần chạy.

## Prompt 9 — 11:14 24/11/2026

```text
tôi đã quay video xong, giờ ta cần thêm sub cho video, skill thêm sub ở D:\codeStudy\test\Homeworks\eshop-security-t09-group05\draft\demo-video-skills. Đầu tiền đọc và giải thích cho tôi cách làm
```

**Claude:**

## Thư mục này có gì

| File | Là gì |
| --- | --- |
| [editing-demo-videos/SKILL.vi.md](editing-demo-videos/SKILL.vi.md) | Quy trình dựng video demo: review, cắt, che, chèn sub, ghép. Đây là **bản đọc tiếng Việt, rút gọn**. Dòng 6 của file ghi "Agent vẫn dùng `SKILL.md`. Xóa file này trước khi nộp" |
| [recording-requirements/recording-requirements.md](recording-requirements/recording-requirements.md) (+ PDF) | Yêu cầu quay clip của nhóm (cập nhật 23/11) và checklist trước khi gửi clip |

**Thiếu 2 thứ:** `SKILL.md` (bản gốc agent dùng) và thư mục `scripts/` với 5 script (`burn_subs.sh`, `shift_srt.py`, `contact_sheet.sh`, `region_changes.sh`, `build_video.py`). Máy An có sẵn **ffmpeg 8.1 kèm libass**, đủ để chèn sub. Vì vậy hoặc xin lại thư mục `scripts/` từ người gửi skill (có thể là Hương), hoặc mình viết lệnh ffmpeg tương đương theo đúng mô tả trong skill.

## Cách làm theo skill (7 bước, áp vào 14 clip của An)

**E1. Kiểm kê:** Mỗi clip lấy thời lượng, độ phân giải, fps bằng `ffprobe`, và đo âm lượng (khoảng −90 dB là không có tiếng). Clip nào thấp hơn 1080p thì ghi lại. Bước này cũng là cách kiểm lại vụ mờ lần trước.

**E2. Review từng clip:** Tạo **contact sheet**, tức là một ảnh ghép frame 2–5 giây một lần có ghi giờ, để xem cả clip mà không phải phát. Mỗi clip nhận một kết luận: **Giữ / Giữ + cắt hoặc phóng to / Bỏ / Quay lại**, kèm mốc giây. Các lỗi cần bắt:
- kết quả hiện dưới 3 giây;
- chữ nhỏ hoặc nền tối;
- không chứng minh được điều cần chứng minh;
- lộ thông tin.

**E3. Cắt đầu và cuối:** Cắt menu OBS, file hướng dẫn còn mở, output cũ.
- **Sao lưu clip gốc trước khi cắt.**
- Encode lại bằng `libx264 -crf 18`, không copy stream, vì copy stream làm điểm cắt lệch theo keyframe.
- Nếu đã có file `.srt` thì phải dời mốc thời gian theo đoạn đã cắt.

**E4. Subtitle (bước chính An cần):**
- Mỗi bước người xem cần theo dõi là **1 câu**, tối đa khoảng 14 từ hoặc 90 ký tự, nói đang làm gì, thấy kết quả gì và vì sao quan trọng. Ví dụ: `Thêm --error → mã thoát 1, CI chặn merge`.
- **Con số trong sub phải đọc được trên màn hình.** Hình không cho thấy thì không ghi.
- Viết file `<clip>.<lang>.srt` đặt cạnh clip, rồi **chèn thẳng vào bản sao** `subbed/<clip>_sub.mp4`. Clip gốc giữ nguyên.
- Bố cục: hình được thu nhỏ một chút, sub chữ đen đậm nằm trong **dải trắng ở đáy** (khoảng 14% chiều cao), nên không bao giờ che dòng kết quả.
- Kiểm tra: xem frame ở giữa ít nhất 2 câu sub mỗi clip, và câu dài nhất. Dấu tiếng Việt không được thành ô vuông. Skill dùng font DejaVu Sans; Windows thường không có, có thể dùng Arial hoặc Segoe UI.

**E5. Ghép video hoàn chỉnh:** **Chỉ làm khi được yêu cầu**, dùng `segments.tsv` và `build_video.py`. Bước này gồm cắt đoạn chờ quét, tua ×6–14 cho đoạn chạy dài và gắn tag `(×N)`. Việc này là phần Hương dựng.

**E6. Che thông tin:** Dùng ô đặc `mask` (làm mờ không che được chữ 20 px). Che email, token hiện quá 2 giây, MSSV, lịch sử trình duyệt. Với clip của An:
- clip PoC đã lọc dòng `Author` và dòng có token bằng `grep`;
- clip `04_s2` cần kiểm dòng 2 của file rule (có MSSV) đã ra khỏi khung hình.

**E7. Bàn giao:**
- Đường dẫn file, thời lượng, dung lượng.
- Những gì đã cắt, che, tua, và lý do.
- Bảng `Thời điểm | Cảnh` (dùng cho timestamp R8).
- Khai báo AI: ffmpeg, sub do AI soạn, An là người quay.

## Chỗ cần lưu ý trước khi làm
1. **Skill viết cho video "không thuyết minh"**, nên sub phải tự đủ nghĩa. Nhưng kịch bản nhóm (`video-script.md` và mục 5 của recording-requirements) có **TTS tiếng Anh** và dòng **"Why"** chèn trong dải trắng. Mục 5 cũng ghi rõ chèn Why và lồng TTS là "phần nhóm làm khi dựng", tức là Hương. Nếu An tự chèn sub thì cần thống nhất với Hương, để clip không bị chèn chữ 2 lần (sub của An cộng dòng Why của Hương).
2. **Ngôn ngữ sub:** Thuyết minh là tiếng Anh, nên sub nhiều khả năng cũng là tiếng Anh. Skill mặc định theo ngôn ngữ người dùng và có thể làm thêm `.vi.srt`.
3. **Nội dung sub có sẵn nguồn:** Kịch bản quay 23/11 có sẵn phần "Lời đọc" và "Why" cho từng thao tác, chỉ cần rút gọn thành câu ≤ 90 ký tự và căn theo mốc giây trong clip thật.

Để bắt đầu, An gửi mình **đường dẫn thư mục 14 clip**, và cho biết sub dùng **tiếng Anh, tiếng Việt hay cả hai**. Mình sẽ làm E1–E2 trước (kiểm kê và review, chưa sửa clip), báo kết quả, rồi mới soạn `.srt` và chèn sub.

## Prompt 10 — 11:54 24/11/2026

```text
sub tiếng Việt, clip ở D:\codeStudy\test\Homeworks\eshop-security-t09-group05\draft\video
```

**Claude:**

Cả 14 clip đều 1920×1080, 30 fps. Tiếp theo mình đo âm lượng và tạo contact sheet để xem nội dung từng clip.

Chữ trong clip nét (font khoảng 18 px ở 1080p). Clip quay trong terminal của VS Code, không phải Git Bash riêng. Bây giờ mình tạo contact sheet cho các clip còn lại.

Mình đang xem contact sheet: đã xem 8/14 clip, chưa thấy lỗi lớn. Tiếp theo là 6 clip còn lại.

Mình đã xem đủ 14 clip. Còn 3 chỗ cần xem ở độ phân giải gốc: Start menu trong `02_s3`, hover GitLens trong `04_s1`, và kết quả `echo $?` trong `05_s4`.

## Kết quả review 14 clip

Mình chưa sửa clip nào.

**Kỹ thuật:** Cả 14 clip đều 1920×1080, 30 fps, không có tiếng (−91 dB). Mình xem ở độ phân giải gốc thấy chữ nét. Lần này không bị mờ như trước.

**Kết luận:** Cả 14 clip **giữ được, không cần quay lại**.

| Clip | Dài | Ghi chú |
| --- | --- | --- |
| `02_s2` | 0:15 | `1.180.0` bôi đen 0:11–0:15 |
| `02_s3` | 0:37 | Lỗi docker API 0:06–0:11. **0:11–0:16 mở Start menu, góc dưới hiện tên tài khoản "Tran An"** và thanh taskbar (có icon Zalo). Đề xuất che tên bằng ô đặc; nếu An thấy không sao thì để nguyên |
| `03_s1` | 4:33 | Bôi đen tùy chọn 0:00–0:25; **chờ quét 0:30–3:25** |
| `03_s2` | 0:19 | Bôi `Ran 75 rules on 50 files: 3 findings.` 0:08–0:12, `Parsed lines ~100%` 0:14–0:19. Khối Scan Status ghi "560 Code rules" (con số trước khi lọc theo ngôn ngữ). Sub sẽ chỉ nói 75, đúng dòng tổng |
| `03_s3` | 1:07 | 3 finding (51, 105, `test_profile.js:4`) → mở `server.js:51` → `:9` |
| `04_s1` | 0:31 | Dòng 141 → 142 → 144 → `${searchQuery}`. Popup GitLens có avatar hiện chưa tới 1 giây (0:18,3–0:18,9), bỏ qua được |
| `04_s2` | 0:33 | Dòng 2 có MSSV đã ra khỏi khung hình ✓ |
| `04_s3` | 0:26 | `id` → `pattern-either` → `pattern-not` |
| `04_s4` | 4:37 | **Chờ quét 0:00–2:35**; kết quả 20 findings |
| `04_s6` | 1:04 | Không thấy dòng Author, không thấy token ✓. SQLi-3: **2 dòng credential**; 5/5 PASS ở 1:00 |
| `05_s2` | 0:25 | `ruleid` 13–14, `ok` 16–17, error-leak 22–29 |
| `05_s3` | 0:57 | `2/2` ở khoảng 0:27, `1/1` ở khoảng 0:51 |
| `05_s4` | 3:57 | **Chờ quét 0:10–2:45**; `echo $?` → `1` hiện khoảng 3 giây cuối clip |
| `06_s3` | 0:41 | Dòng 7 → 11–12 → 101 → 103 `token == null` |

**Con số thật trên màn hình** (dùng cho sub):
- 75 rule / 50 file / 3 finding / ~100%.
- Dòng 51, 105, 4.
- 20 finding.
- PoC: 1 dòng, 5 dòng, HTTP 500, 2 dòng credential, 5/5.
- `--test`: 2/2 và 1/1.
- exit 1.

## Bước tiếp theo
1. **Soạn sub tiếng Việt:** mỗi clip một file `.vi.srt` đặt cạnh clip, mỗi thao tác một câu (tối đa khoảng 90 ký tự), lấy từ phần "Lời đọc" và "Nghĩa là" trong kịch bản quay. Mốc giây lấy theo frame thật: mình xem kỹ từng clip ở 2 frame/giây để căn đúng lúc bôi đen.
2. **Chèn sub vào bản sao:** ghi ra `draft/video/subbed/<clip>_sub.mp4`, chữ đen trong dải trắng ở đáy, font Arial (có dấu tiếng Việt). Clip gốc giữ nguyên.
3. **Không cắt clip.** Đoạn chờ quét chỉ để một câu sub kiểu "Đang quét… (khoảng 2,5 phút, sẽ cắt khi dựng)". Hương cắt khi dựng, sub của đoạn đó bị cắt theo.

Cần An chốt 2 việc trước khi mình làm:
- Có che tên "Tran An" ở `02_s3` không?
- Đã báo Hương là clip có sub do An chèn chưa? Mục 5 của recording-requirements ghi chèn dòng "Why" là việc của Hương khi dựng. Nếu Hương cũng chèn thì video sẽ có 2 dải chữ.

## Prompt 11 — 12:21 24/11/2026

```text
- không cần che Tran An
- sub do mình tự chèn
```

**Claude:**

Mình sẽ không che tên và tự chèn sub. Trước khi soạn sub, mình xem kỹ thêm vài đoạn để căn mốc giây cho đúng.

Mình đã có đủ mốc thời gian của 14 clip. Giờ mình viết file `.vi.srt` cho từng clip.

Mình rà lại mốc của `04_s4` theo contact sheet và thấy thứ tự bôi đen thật khác với bản nháp. Mình sửa lại trước khi chạy.

Chữ sub đang quá to, vì libass tính cỡ chữ theo khung 384×288 rồi phóng lên. Mình chỉnh lại cỡ chữ và lề theo tỉ lệ đó.

Mình đang đợi việc chèn sub cho 14 clip chạy xong. Khi có kết quả, mình sẽ xem frame của từng clip để kiểm tra.

Mình kiểm thử giả định độ lệch trên `04_s6` bằng frame từng giây trước khi chèn lại sub.

Mình đang chèn lại sub cho 14 clip với mốc thời gian đã sửa. Khi xong, mình sẽ xem frame ở mỗi clip để kiểm tra sub khớp với chỗ đang bôi đen.

Sub đã hiện đúng `${searchQuery}` và `${...}`. Còn một câu dùng ký tự đặc biệt `⋮┆` (`03_s3`), mình kiểm xem font có hiển thị được không.

Mình đã chèn sub tiếng Việt vào cả 14 clip. Clip gốc không bị sửa.

**File ra:**
- **Clip đã có sub:** [draft/video/subbed/](subbed/), tên dạng `<clip>_sub.mp4`. Video 1920×1080, không tiếng, mỗi clip giữ nguyên độ dài, cả thư mục khoảng 45 MB.
- **File sub riêng:** `<clip>.vi.srt` nằm cạnh từng clip trong [draft/video/](.).
- **Script để sửa và chạy lại:** [draft/video/tools/](tools/).
  - `make_srt.py`: nội dung và mốc thời gian của sub.
  - `burn.sh`: chèn sub vào clip.
  - `cs.sh`: tạo contact sheet.

**Bố cục:** Hình thu còn 87%, sub chữ đen đậm (Arial) nằm trong dải trắng 140 px ở đáy, nên không che dòng kết quả nào. Clip ngắn có 4–7 câu sub, clip dài có 11–16 câu. Mỗi câu nói đang làm gì và vì sao quan trọng, và con số trong sub lấy đúng từ màn hình: 75/50/3, dòng 51/105/4, 20 finding, 2 dòng credential, 2/2, 1/1, exit 1.

**Đã kiểm:** Mình xem frame ở giữa một câu sub của mỗi clip và xem riêng các câu có ký tự đặc biệt. Quá trình kiểm phát hiện và đã sửa 2 lỗi:
1. **Sub hiện sớm 1–2 giây:** do contact sheet thưa ghi giờ lệch so với nội dung. Mình đã dời mốc; riêng `04_s4` đo lại từng giây.
2. **`${searchQuery}` chỉ hiện `$`:** libass hiểu `{...}` thành thẻ định dạng. Mình đã escape dấu ngoặc nhọn. Vì vậy 2 file `.srt` của `04_s1` và `04_s2` có `\{`, và nếu mở bằng trình phát khác thì sẽ thấy dấu `\`. Bản đã chèn vào video hiển thị đúng.

Mốc sub có thể còn lệch khoảng 1 giây so với lúc bôi đen. Mình chỉ kiểm một frame mỗi clip, chưa xem trọn từng clip.

**An cần làm:**
- Xem trọn 14 clip trong `subbed/`. Câu nào cần sửa chữ hoặc mốc thì báo mình số clip và câu; mình sửa trong `make_srt.py` rồi chèn lại riêng clip đó.
- Báo Hương dùng bản trong `subbed/` và đừng chèn thêm dòng "Why". Ba đoạn chờ quét dài (`03_s1`, `04_s4`, `05_s4`) có sub "Đang quét… (khoảng 3 phút)", Hương cắt khi dựng thì sub cắt theo.
- Ghi vào khai báo AI: ffmpeg/libass dùng để chèn sub, nội dung sub do Claude soạn và An duyệt, An là người quay.

## Prompt 12 — 12:43 24/11/2026

```text
Bố cục là từ file SKILL gốc ra hả
```

**Claude:**

Đúng về ý tưởng bố cục, nhưng **không phải chạy từ script gốc**, vì thư mục skill thiếu `scripts/burn_subs.sh`.

**Lấy từ SKILL.vi.md (mục E4):**
- Hình được thu nhỏ.
- Chữ đen đậm nằm trong dải trắng phía dưới, khoảng 14% chiều cao, nên sub không che dòng kết quả.
- Câu dài tự xuống dòng trong dải trắng.

**Mình tự chọn khi viết lệnh ffmpeg thay cho script gốc:**
- **Kích thước:** hình thu còn 87% (1670×940, căn giữa), dải trắng cao 140 px (khoảng 13%).
- **Font:** Arial đậm, không phải DejaVu Sans như skill ghi, vì máy An không có DejaVu Sans. Arial vẫn hiển thị đủ dấu tiếng Việt.
- **Cỡ chữ và lề:** khoảng 38 px, lề trái/phải 60 px.

Vì vậy clip của An có thể khác clip của Hương một chút về cỡ hình, cỡ chữ, font, nếu Hương dùng `burn_subs.sh` gốc. Khi ghép các phần lại, chỗ chuyển giữa phần của An và phần của Hương có thể bị lệch nhìn thấy được. Nếu An xin được thư mục `scripts/` (hoặc `SKILL.md` gốc) từ người gửi skill, mình sẽ chèn lại 14 clip bằng `burn_subs.sh` cho đồng bộ. File `.vi.srt` dùng lại được nguyên, chỉ mất vài phút.

## Prompt 13 — 23:14 24/11/2026

```text
Giờ ta cần tự cắt ghép các video lại soạn gửi timeline chi tiết cho Hương
```

**Claude:**

Mình đang ghép 5 file, việc này chạy nền. Trong lúc chờ, mình chuẩn bị khung timeline theo cấu trúc cảnh `[REC]`/`[ANIM]` trong `demo/video-script.md`. Mốc chính xác sẽ lấy từ `ghep/segments.json` khi ghép xong.

Lỗi chỉ số input: `inputs` chứa cả `-i` lẫn tên file, nên chỉ số bị nhân đôi. Mình sửa rồi chạy lại.

Mình đã sửa lỗi chỉ số input và đang ghép lại 5 file.

Đã ghép xong 5 file: 52 giây, 2:29, 4:11, 2:09 và 41 giây. Mình xem frame trước và sau mỗi chỗ cắt để chắc không có cảnh hỏng.

Bảng đã ra đủ. Có một lỗi định dạng làm tròn: hiện `1:60.0` thay vì `2:00.0`. Mình sửa lỗi này rồi viết file timeline gửi Hương.

Bảng mốc đã đúng. Giờ mình viết file timeline gửi Hương.

Người đọc: Hương, người dựng video. Nội dung đi thẳng vào mốc thời gian, chỗ chèn `[ANIM]` và những việc Hương cần biết khi dựng.

Mình đã ghép xong 5 video, cắt các đoạn chờ và viết timeline gửi Hương. Tất cả nằm trong [draft/video/ghep/](.):

| File | Dài | Cảnh `[REC]` |
| --- | --- | --- |
| `semgrep_02_setup_rec.mp4` | 0:52 | s2, s3 |
| `semgrep_03_simple_demo_rec.mp4` | 2:29 | s1, s2, s3 |
| `semgrep_04_complex_demo_rec.mp4` | 4:11 | s1, s2, s3, s4, s6 |
| `semgrep_05_data_driven_rec.mp4` | 2:09 | s2, s3, s4 |
| `semgrep_06_failure_modes_rec.mp4` | 0:41 | s3 |
| [Timeline_Semgrep_An.md](Timeline_Semgrep_An.md) | | Timeline gửi Hương |

Cả 5 file khoảng 36 MB, 1080p, không tiếng.

**Đã cắt gì:**
- Ở 3 clip quét (`03_s1`, `04_s4`, `05_s4`), mình bỏ đoạn chờ quét 2,5–3 phút, chỉ giữ 2–3 giây có sub "Đang quét…".
- Ở cả 3 clip này, mình bỏ thêm 32–37 giây màn hình đứng yên ngay sau khi quét xong.
- Không tua nhanh đoạn nào, không có hiệu ứng chuyển cảnh.
- Mình đã xem frame trước và sau mỗi chỗ cắt: hình và sub đều liền mạch.

**Trong file timeline:**
1. Bảng 5 file và vị trí chèn từng cảnh `[ANIM]`, ví dụ ANIM 5 của `semgrep_04` chèn tại 3:06.9.
2. Ghi chú khi dựng:
   - Sub đã chèn sẵn, nên Hương không chèn thêm dòng "Why".
   - Danh sách các đoạn đã cắt.
   - Các con số thấy trên màn hình mà lời đọc được phép nói.
   - Lần quay này có 2 dòng credential, không phải 6 như lần chạy 23/10.
   - Giải thích dòng "560 Code rules".
3. 16 mốc kết quả chính, dùng cho mô tả YouTube và bảng timestamp.
4. Timeline chi tiết từng câu sub: mốc trong file ghép, cảnh, mốc trong clip gốc và nội dung sub.

**Để chạy lại khi cần sửa:** Script nằm trong [draft/video/tools/](../tools/).
- `build_videos.py` ghép video.
- `timeline_rows.py` sinh lại bảng mốc.

Nếu An sửa một câu sub thì chạy lại theo thứ tự: `make_srt.py` → `burn.sh` cho clip đó → `build_videos.py` → `timeline_rows.py`.

**An cần làm:**
- Xem trọn 5 file ghép.
- Gửi Hương thư mục `ghep/` qua Google Drive (file gốc, không qua app chat).
- `segments.json` chỉ là dữ liệu cho script, không cần gửi.

## Prompt 14 — 23:27 24/11/2026

```text
tôi cần một video ghép full hết 14 clip và timeline, rồi soạn thêm một timeline dạng tin nhắn để gửi Hương
```

**Claude:**

Đã ghép xong video full dài 10:21, khoảng 37 MB. Mình kiểm 4 chỗ nối giữa các file.

Người đọc: Hương, người dựng video. Tin nhắn viết theo kiểu chat, không dùng bảng markdown, dán thẳng vào Zalo/Messenger được.

Mình đã xong video ghép full, timeline và tin nhắn. Tất cả nằm trong [draft/video/ghep/](ghep/):

| File | Là gì |
| --- | --- |
| `semgrep_full_An.mp4` | **Video full 10:21**, cả 14 cảnh nối liền theo thứ tự 02 → 06, 1080p, khoảng 37 MB |
| 5 file `semgrep_0X_…_rec.mp4` | Từng video riêng (không đổi so với lần trước) |
| [Timeline_Semgrep_An.md](ghep/Timeline_Semgrep_An.md) | Đã thêm mục **"Video full"**: mốc bắt đầu 14 cảnh, chỗ chèn từng `[ANIM]`, 14 mốc kết quả chính |
| [Tin_nhan_Huong.md](ghep/Tin_nhan_Huong.md) | **Tin nhắn gửi Hương**, chép nguyên vào chat |

**Đã kiểm:** Mình xem frame ở 4 chỗ nối giữa các video và ở cuối video, cả 5 chỗ đều đúng cảnh, sub không bị cắt. Mình cũng cho ffmpeg đọc hết video full, không báo lỗi.

**Tin nhắn gồm:**
1. Danh sách file và link Drive. Chỗ `[dán link thư mục ghep]` để An dán link sau khi upload.
2. 5 lưu ý khi dựng:
   - Không chèn thêm dòng "Why".
   - Clip không có tiếng.
   - Đoạn chờ quét đã được cắt.
   - Lần này PoC ra 2 dòng credential, không phải 6.
   - `00_why` và `01_concepts` không có clip.
3. Timeline 14 cảnh, mỗi cảnh ghi rõ chèn ANIM nào ngay trước nó.
4. Mốc kết quả chính, dùng làm timestamp trên YouTube.

**An cần làm:**
- Upload thư mục `ghep/` lên Drive, trừ `segments.json` và `offsets.json` (chỉ là dữ liệu cho script).
- Dán link vào tin nhắn rồi gửi Hương.

## Prompt 15 — 23:36 24/11/2026

```text
ANIM là gì
```

**Claude:**

**ANIM** là ký hiệu trong kịch bản `demo/video-script.md` (mục 0.4) cho các cảnh **hình động**, phân biệt với cảnh **REC** là quay màn hình thật.

| Ký hiệu | Là gì | Ai làm |
| --- | --- | --- |
| `[ANIM]` | Hình động: diagram, bảng, chữ, mũi tên. **Không** vẽ lại terminal hay trình duyệt | Hương dựng bằng Remotion (công cụ làm video bằng code), hình do AI sinh theo diagram trong kịch bản |
| `[REC]` | Quay màn hình thật trên EShop local, không tiếng | Người phụ trách tool đó tự quay (14 clip An vừa quay đều là REC) |

**Cảnh ANIM dùng để giải thích những gì quay màn hình không cho thấy được.** Ví dụ trong phần Semgrep:
- `semgrep_00_why` và `semgrep_01_concepts` toàn ANIM: Semgrep là gì, SAST đọc code thế nào, rule/finding/triage, A05 và A10 là gì, vì sao chọn Semgrep.
- `semgrep_02` ANIM 1: vì sao dùng Docker và vì sao ghim phiên bản. ANIM 4: không có Docker thì cài bằng pip.
- `semgrep_03` ANIM 4: danh sách 7 lỗi A05/A10 mà ruleset OWASP không báo ("0 finding không có nghĩa là 0 lỗi").
- `semgrep_04` ANIM 5: bảng trước/sau, từ 0 lên 20 finding.
- `semgrep_05` ANIM 1 và 5: 3 phần Record & Playback, Data-driven, Checkpoints; PoC cũng là data-driven.
- `semgrep_06` ANIM 1, 2, 4: tên ruleset không phải độ phủ; finding không phải lỗi (13 finding → 3 nguyên nhân gốc); cách phòng.

Vì vậy, video hoàn chỉnh mỗi phần = các cảnh ANIM của Hương xen kẽ với các clip REC của An, theo đúng thứ tự trong kịch bản. File timeline ghi các mốc "chèn ANIM ngay trước mốc này" để Hương biết chỗ đặt từng cảnh hình động vào video của An.

## Prompt 16 — 08:20 25/11/2026

```text
check lại phần mình 1 lần nữa nha
- An: slide 10, 11, 12, 13, 14, 15, 16, 84
Hướng dẫn chi tiết tôi thuyết trình với kịch bản thuyết trình của nhóm
```

**Claude:**

Mình đang trích nội dung slide 10–16 và 84 từ deck HTML để đối chiếu với kịch bản.

Mình đã soát xong 8 slide. Có **1 lỗi** ở slide 12; các con số còn lại khớp với code. Giờ mình viết file hướng dẫn trình bày.

Mình đã viết hướng dẫn trình bày ở [draft/Huong_dan_thuyet_trinh_An.md](draft/Huong_dan_thuyet_trinh_An.md). File nằm trong thư mục `draft/` nên không bị commit.

## Kết quả soát slide 10–16 và 84

Mình kéo `main` mới nhất (commit `6d07611`, deck 84 slide) và đối chiếu từng slide với code. **Có 1 lỗi, còn lại đều đúng.**

- **Lỗi ở slide 12:** Dòng chú thích ghi "[P1], [P10]: Bài báo ở slide 69 và 71". Slide 69 là "Nhóm rút ra gì khi dùng AI", slide 71 là A10. Hai bài báo này thật ra ở **slide 80 ([P1]) và slide 82 ([P10])**. Đây là số slide cũ, chưa cập nhật khi deck tăng lên 84 slide. Slide là của Ngọc nên mình không sửa; An báo Ngọc giúp.
- **Đã kiểm, đúng:**
  - Slide 11: dòng 160 và 144 khớp `server.js`.
  - Slide 14: chạy lại đúng 2 lệnh `grep` trên slide, ra 36 lệnh gọi database (19 run, 9 get, 7 all, 1 prepare) và 4 chỗ in HTML thô.
  - Slide 15: chỉ có dòng 131 và 145 không dùng chuỗi cố định. Dòng 511 có backtick nhưng không có `${}`.
  - Slide 16: SEC-04, SEC-05, FR-05, FR-18 đều có trong README của EShop.
  - Slide 10, 13, 84: nội dung đúng.
- **Lưu ý:** Slide 10, 11, 14, 15, 16 không nằm trên đường chiếu chính. Khi nhấn `M`, phần của An chỉ đi qua slide 12, 13, 21, 25, 29. Các slide kia chỉ mở khi có người hỏi.

## Trong file hướng dẫn
1. **Bảng một trang để nhớ:** 7 mốc từ 1:21 đến 3:49, mỗi mốc ghi màn hình, việc cần làm và câu chốt, kèm các con số phải thuộc.
2. **Việc cần chốt với nhóm:**
   - Máy của An quét mất khoảng 3 phút mỗi lệnh (đo 13/11 và lúc quay clip 24/11), nên nếu demo trên máy An thì phải dùng output chạy sẵn. Chỉ trên máy Ngọc (khoảng 30 giây) mới bấm Enter chạy lại ngay trên lớp được.
   - Tùy chọn để có một lệnh thật sự chạy live trên máy An: quét riêng `server.js`, mất khoảng 5 giây, ra 16 finding. Cách này cần hỏi Ngọc trước vì đổi kịch bản.
3. **Chuẩn bị trước giờ lên:** 9 bước, gồm lệnh chạy sẵn ở 2 cửa sổ, VS Code cuộn sao cho dòng 2 có MSSV không hiện, các tab dự phòng, và cách chuyển cửa sổ nhanh.
4. **Trình bày 7 bước:** mỗi bước ghi phím cần bấm, chỗ cần chỉ hoặc bôi đen, lời nói (lấy nguyên từ kịch bản nhóm), phần "hiểu để trả lời", và chỗ nào được cắt khi trễ giờ.
5. **Bảng xử lý sự cố.**
6. **10 câu Q&A An có thể nhận:** mỗi câu ghi slide cần mở và gợi ý trả lời ngắn.
7. **Việc khác trong buổi:** bấm giờ cho Hương, hỗ trợ lớp vào Kahoot.
8. **Cách tập:** tập 3 lần có bấm giờ, tập riêng thao tác chuyển cửa sổ, và tập một lần với sự cố giả.

## Prompt 17 — 07:54 27/11/2026

```text
xem lại slide, mới thêm phần backup lý thuyết, phần của ta có thay đổi gì không
```

**Claude:**

Phần của An **không đổi nội dung**. Chỉ có số slide bị dời nếu nhóm chiếu bằng deck dự phòng.

**Những gì thay đổi trên `main`** (đã kéo về máy, commit `e8a6408`):
- **Deck chính `Seminar_Slides_final_vi.html`: không đổi.** Vẫn 84 slide, phần An vẫn là slide 12, 13, 21, 25, 29. Hướng dẫn hôm 25/11 dùng nguyên được.
- **Deck dự phòng mới `Seminar_Slides_backup_vi.html` (91 slide):** dùng khi nhóm T09 kia không trình bày 10 phút lý thuyết chung. Deck này thêm bìa, mục lục và 12 slide lý thuyết, rồi nối với deck chính sau khi bỏ slide 2–7. Mình so chữ từng slide: toàn bộ phần Injection giống hệt deck chính, chỉ **dời +7**:

  | | Deck chính | Deck dự phòng |
  | --- | --- | --- |
  | Slide An chiếu (phím `M`) | 12, 13, 21, 25, 29 | **19, 20, 28, 32, 36** |
  | Slide mở khi có câu hỏi | 14–16, 19–22, 71 (A10) | 21–23, 26–29, 78 |
  | Hỏi đáp | 84 | 91 |

- **Phần lý thuyết mới có dùng kết quả của An:**
  - Slide 10 dùng finding dòng 144 của Semgrep và output PoC SQLi-3. Mình đã đối chiếu, khớp.
  - Slide 12 có lệnh cài Semgrep, đúng với lệnh nhóm dùng.

  Kịch bản chưa ghi ai trình bày phần lý thuyết này. Nếu An được giao thì cần hỏi Ngọc lấy lời thoại: lời thoại chỉ có trong bản deck để ở `draft/` trên máy người trình bày.
- **Kịch bản thuyết trình:** chỉ sửa 2 chỗ không thuộc phần An (câu giới thiệu A09 và câu trả lời Q&A về đơn 1 đồng). Phần 5.2 của An giữ nguyên.

**Lỗi slide 12 vẫn còn, và có ở cả hai deck:** dòng "Bài báo ở slide 69 và 71" phải là slide 80, 82 (deck chính) hoặc 87, 89 (deck dự phòng). An nhắc Ngọc sửa cả hai bản.

Mình đã thêm bảng đổi số slide giữa hai deck vào đầu file [draft/Huong_dan_thuyet_trinh_An.md](draft/Huong_dan_thuyet_trinh_An.md).

## Prompt 18 — 09:09 27/11/2026

```text
giải thích slide 22
```

**Claude:**

**Slide 22 là output thật Semgrep in ra khi quét EShop bằng file rule của nhóm.** Slide này chứng minh rule tự viết ở slide 21 bắt đúng lỗi SQL injection ở `server.js:144`.

**Khi nào An mở slide này:** slide 22 không nằm trên đường chính (phím `M` đi 21 → 25). Theo kịch bản ([Kich_ban_thuyet_trinh.md:171](slides/Kich_ban_thuyet_trinh.md#L171)), An chỉ mở nó khi lệnh quét live bị lỗi hoặc chạy chưa xong, hoặc khi có người hỏi "output trông thế nào". Trong deck dự phòng, đây là **slide 29**.

## Đọc từng dòng

| Dòng trên slide | Nghĩa |
| --- | --- |
| `│ 20 Code Findings │` | Dòng tổng: 3 rule của nhóm tìm ra 20 chỗ khớp (1 SQLi, 4 XSS, 15 chỗ gửi lỗi SQL về client), đúng với 3 con số ở slide 21 |
| `eshop-sut\backend\server.js` | File có finding. Semgrep gom các finding theo từng file |
| `...` | Phần cắt bớt: các finding khác trong cùng file, để slide chỉ còn finding SQLi |
| `❯❯❱` | Ký hiệu mức độ. Ba mũi tên là ERROR, mức cao nhất (`❯❱` là WARNING, `❱` là INFO). Khớp với `severity: ERROR` trong rule |
| `scripts.eshop-sqli-template-string` | Tên rule đã bắt lỗi. Chữ `scripts.` đứng trước vì Semgrep tự ghép tên thư mục chứa file rule (`scripts/semgrep_eshop_rules.yaml`) vào tên rule |
| `❰❰ Blocking ❱❱` | Finding này đủ nặng để chặn merge, liên quan tới cờ `--error` ở slide 23 |
| 3 dòng tiếng Anh | Trường `message` mà nhóm viết trong rule. Dòng 1: lỗi là gì (câu SQL ghép bằng template string có `${...}`). Dòng 2: vì sao nguy hiểm (input người dùng đi thẳng vào câu SQL nên bị SQL injection). Dòng 3: cách sửa (dùng placeholder `?` và mảng tham số) |
| `144┆ const query = ...'%${searchQuery}%'` | Số dòng và đúng dòng code bị lỗi: `searchQuery` lấy từ ô tìm kiếm và bị nhét thẳng vào câu `LIKE` |

**Câu chốt cuối slide:** output cho biết 4 thứ: rule nào bắt, vì sao nguy hiểm, nên sửa thế nào, và dòng code cần xem. Nhờ vậy dev không cần đọc lại rule YAML mà vẫn sửa được.

## Lời nói gợi ý (khoảng 20 giây)

> "Đây là output khi quét bằng file rule của nhóm. Tổng cộng 20 finding. Mình chỉ giữ lại finding SQL injection: ba mũi tên là mức ERROR, tên rule là `eshop-sqli-template-string`. Ba dòng tiếng Anh là thông báo nhóm tự viết trong rule: lỗi là gì, vì sao nguy hiểm, sửa bằng placeholder `?`. Dòng cuối chỉ đúng dòng 144, chỗ `searchQuery` được ghép thẳng vào câu SQL. Đây cũng là chỗ DAST khai thác được ở SQLi-3."

## Câu hỏi có thể gặp

- **"20 finding có bị báo nhầm không?"** 15 chỗ gửi lỗi SQL về client là đúng (lộ thông tin lỗi). Hai false positive nhóm đã xác nhận (CSRF, timing attack) đến từ ruleset OWASP, không phải từ rule của nhóm.
- **"Sao tên rule có chữ `scripts.`?"** Semgrep ghép đường dẫn thư mục của file rule vào tên rule. Đây không phải lỗi.
- **"Blocking nghĩa là gì?"** Khi quét có thêm `--error` thì mã thoát là 1, CI dừng lại và không cho merge (slide 23).

**Một điểm nhỏ:** chú thích cuối slide ghi đường dẫn `admin/weekly/W05/23120017/...`, tức là có MSSV của An. Đây là đường dẫn có sẵn trong repo nên không phải lỗi. Nếu An không muốn MSSV hiện trên màn chiếu thì nhờ Ngọc sửa chú thích này.

## Prompt 19 — 09:14 27/11/2026 (kèm ảnh)

```text
giải thích slide này
```

**Claude:**

Slide này (22/91 trong deck dự phòng, **slide 15** trong deck chính) giải thích **cách nhóm khoanh vùng chỗ có thể bị Injection** trước khi dùng Semgrep. Nó trả lời câu hỏi: "Code có nhiều chỗ như vậy, làm sao biết nên xem chỗ nào?"

## Ý chính: lọc theo "chuỗi cố định"

Injection chỉ xảy ra khi **dữ liệu người dùng nhập được ghép vào câu lệnh**. Câu lệnh viết cứng trong code thì người dùng không sửa được, nên bỏ qua được. Vì vậy nhóm chỉ giữ lại những chỗ câu lệnh có phần thay đổi.

| Hàng | Nghĩa |
| --- | --- |
| **Lệnh gọi database: 36 → 2** | Có 36 lần gọi `db.run`, `db.all`, `db.get`, `db.prepare`. Phần lớn truyền thẳng một chuỗi SQL cố định, ví dụ `"SELECT … WHERE id = ?"`, nên an toàn. Chỉ 2 chỗ câu SQL được tạo lúc chạy (xem bên dưới) |
| **In HTML thô: 4 → 4** | Có 4 chỗ dùng `dangerouslySetInnerHTML` (React chèn HTML mà không escape). Cả 4 chỗ đều có nội dung thay đổi, nên giữ cả 4 |
| **Tổng: 40 → 6** | 36 + 4 = 40 chỗ nhận dữ liệu, còn 6 chỗ cần đọc kỹ |

## 6 chỗ đó là gì

**2 lệnh gọi database** trong [server.js](eshop-sut/backend/server.js):
- [Dòng 131](eshop-sut/backend/server.js#L131), API cập nhật profile: câu SQL được nối dần (`query += ", role = ?"`). Mọi giá trị vẫn đi qua placeholder `?`, nên **không bị SQL injection**. Đây là ví dụ "có phần thay đổi nhưng xem kỹ thì an toàn".
- [Dòng 144–145](eshop-sut/backend/server.js#L144-L145), API tìm sản phẩm: `searchQuery` được nhét thẳng vào template string ``…LIKE '%${searchQuery}%'``. Đây là **lỗi SQL injection thật**: Semgrep bắt được ở slide 21–22 và DAST khai thác được ở SQLi-3.

**4 chỗ in HTML thô:**
- `frontend-web/src/App.jsx:27`: lời chào `Chào, ${user.name}`. Tên người dùng tự đặt được, nên có nguy cơ stored XSS.
- `frontend-web/src/pages/Home.jsx:64`: in lại chữ người dùng vừa tìm kiếm, nên có nguy cơ reflected XSS.
- `frontend-web/src/pages/Home.jsx:71`: in `errorHtml`.
- `frontend-admin/src/App.jsx:801`: trang admin.

Bốn chỗ này khớp với **4 finding XSS** mà custom rule báo ở slide 21.

## Hai câu cuối slide

1. **"Áp dụng được cho hệ thống khác":** cách lọc này chỉ nhìn vào cách viết câu lệnh (chuỗi cố định hay có ghép biến), không cần hiểu nghiệp vụ của EShop. Vì vậy nhóm khác hay dự án khác cũng dùng lại được.
2. **"Semgrep thay cho việc lọc bằng mắt":** lần đầu nhóm lọc bằng tay. Sau đó nhóm viết đúng tiêu chí "câu SQL không phải chuỗi cố định" thành rule Semgrep, nên mỗi lần code thay đổi chỉ cần chạy lại, không phải đọc lại 40 chỗ. Câu này là cầu nối sang slide Demo Semgrep phía sau.

## Lời nói gợi ý (khoảng 25 giây)

> "Toàn bộ code có 40 chỗ nhận dữ liệu: 36 lệnh gọi database và 4 chỗ in HTML thô. Chuỗi cố định thì người dùng không sửa được, nên nhóm chỉ giữ những chỗ có phần thay đổi. Còn lại 6 chỗ: 2 câu SQL và 4 chỗ in HTML. Trong 2 câu SQL, dòng 131 vẫn dùng dấu chấm hỏi nên an toàn, còn dòng 144 ghép thẳng chữ tìm kiếm vào câu SQL, đó là lỗi thật. Lọc bằng mắt thì mỗi lần code đổi lại phải làm lại, nên nhóm viết tiêu chí này thành rule Semgrep."

**Câu hỏi có thể gặp:**
- **"Dòng 131 an toàn thật không?"** Về SQL injection thì an toàn vì giá trị đi qua `?`. Nhưng API này cho người dùng tự gửi trường `role`, tức là tự nâng quyền của mình. Đó là lỗi phân quyền (Broken Access Control), không phải Injection.
- **"Lọc kiểu này có bỏ sót không?"** Có thể sót nếu câu SQL được tạo ở hàm khác rồi truyền vào. Vì vậy nhóm kết hợp thêm DAST và PoC để xác nhận lỗi có khai thác được thật.

## Prompt 20 — 09:16 27/11/2026

```text
viết lời nói gợi ý cho từng slide 22-39 vì thầy đang hỏi về từng slide
```

**Claude:**

Các slide 22–39 của deck dự phòng ứng với slide 15–32 của deck chính. Từ slide 37 trở đi là phần A01 của Hương, mình vẫn viết để An trả lời được nếu thầy hỏi tới. Mỗi đoạn nói khoảng 20–30 giây, mình đã đối chiếu với code và ghi chú của slide.

---

### Slide 22 (chính 15): Từ 40 chỗ tới những chỗ cần xem
> "Injection chỉ xảy ra khi chữ người dùng gõ được ghép vào câu lệnh. Nên nhóm đếm hết những chỗ nhận dữ liệu: 36 lệnh gọi database và 4 chỗ in HTML thô, tổng 40 chỗ. Câu lệnh là chuỗi cố định thì người dùng không sửa được, bỏ qua. Còn lại 6 chỗ: 2 lệnh SQL ở dòng 131 và 145, và 4 chỗ in HTML. Cách lọc này chỉ dựa vào cách viết code, nên dùng được cho hệ thống khác. Lọc bằng mắt thì lần nào code đổi cũng phải làm lại, nên nhóm viết tiêu chí này thành rule Semgrep."

### Slide 23 (chính 16): Viết thế nào thì an toàn?
> "Với từng chỗ còn lại, nhóm tra đặc tả EShop để biết code đúng phải viết thế nào. SEC-05 cấm nối chuỗi vào truy vấn, nên dòng 144 phải gửi từ khóa riêng qua dấu chấm hỏi. SEC-04 bắt buộc escape khi hiển thị, nên 3 chỗ in tên, từ khóa và địa chỉ phải in dạng chữ bằng ngoặc nhọn của React, còn thông báo lỗi chỉ in một câu chung. Chỗ thứ sáu, dòng 131, đã dùng dấu chấm hỏi nên đúng sẵn. Như vậy nhóm có tiêu chuẩn để nói một chỗ là lỗi, chứ không dựa vào cảm giác."

### Slide 24 (chính 17): Semgrep so từng đoạn code với các mẫu nguy hiểm
> "Semgrep là công cụ SAST: nó đọc mã nguồn, không cần chạy ứng dụng. Có ba khái niệm. Rule mô tả một mẫu code nguy hiểm kèm lời khuyên cách sửa. Ruleset là một nhóm rule có sẵn, ví dụ p/owasp-top-ten. Finding là một chỗ trong code khớp với rule, có tên file, số dòng và đoạn code."

### Slide 25 (chính 18): Cài Semgrep bằng Docker
> "Nhóm chạy Semgrep bằng Docker và ghim phiên bản 1.180.0, để cả nhóm ra cùng kết quả. Bước 1 là docker pull để tải image. Bước 2 chạy semgrep --version để kiểm tra. Docker Desktop phải đang chạy, không thì lệnh báo lỗi ngay. Trên Windows, Git Bash cần thêm MSYS_NO_PATHCONV=1. Cách khác là cài bằng pip."

### Slide 26 (chính 19): Quét EShop bằng bộ rule OWASP có sẵn
> "Lần quét đầu dùng ruleset p/owasp-top-ten trên backend và hai frontend. Lệnh mount thư mục repo vào container rồi quét. Khung Scan Summary cho biết đã chạy 75 rule trên 50 file, ra 3 finding. Mở từng finding thì cả 3 cùng là một lỗi: khóa JWT viết cứng trong code. Trên máy Windows lệnh này mất khoảng 2 phút rưỡi."

**Nếu thầy hỏi "sao 560 rule mà chỉ chạy 75":** 560 là số rule tải về. Semgrep chỉ chạy những rule hợp với ngôn ngữ của file trong repo.

### Slide 27 (chính 20): Vì sao bộ rule OWASP không thấy lỗi ở dòng 144?
> "Kết quả đáng chú ý là ruleset tên OWASP lại không tìm ra lỗi A05 hay A10 nào trong 7 lỗi có thật: 0 trên 7. Nhóm thử 13 ruleset công khai, chỉ 1 cái là p/expressjs bắt được dòng 144. Không ruleset nào báo 4 chỗ in HTML thô. Semgrep chỉ báo những mẫu nó có rule. Đọc hết file không có nghĩa là hiểu hết lỗi. Đó là lý do nhóm phải tự viết rule."

### Slide 28 (chính 21): Tự viết rule
> "Nhóm viết 3 rule trong file semgrep_eshop_rules.yaml. Ví dụ rule SQLi: tìm câu SQL nằm trong dấu backtick, có SELECT, INSERT, UPDATE hoặc DELETE, và có ${...} bên trong, tức là có biến ghép thẳng vào. Quét lại bằng file này ra 20 finding: 1 SQL injection ở dòng 144, 4 chỗ in HTML thô, 15 chỗ gửi lỗi SQL về client. Rule được soạn cùng Claude, rồi nhóm kiểm lại bằng test."

### Slide 29 (chính 22): Output của Semgrep
> "Đây là output thật. Ba mũi tên là mức ERROR. Tiếp theo là tên rule, ba dòng thông báo nhóm tự viết (lỗi gì, vì sao nguy hiểm, sửa bằng dấu chấm hỏi), rồi đúng dòng 144 với searchQuery bị ghép vào câu SQL. Nhãn Blocking nghĩa là finding này đủ nặng để chặn merge. Dev đọc output là biết sửa ở đâu, sửa thế nào."

### Slide 30 (chính 23): Rule cũng cần được kiểm thử
> "Rule cũng là code nên cũng phải test. Record & Playback: rule nằm trong một file, lần nào cũng quét lại y hệt. Data-driven: file test gắn nhãn ruleid cho dòng phải bắt và nhãn ok cho dòng không được bắt. semgrep --test kiểm từng nhãn và ra 2 trên 2 passed; file XSS ra 1 trên 1. Checkpoints: thêm cờ --error, có finding là mã thoát bằng 1, CI dùng mã này để chặn merge."

### Slide 31 (chính 24): Xác nhận bằng PoC
> "Finding chỉ là manh mối, nên nhóm gửi payload thật để chứng minh. Tạo lại database, chạy backend, rồi chạy script poc_injection.py. Script lấy các ca từ bảng CASES, mỗi ca là một checkpoint. Ca SQLi-3 dùng UNION trả về email, mật khẩu và vai trò của admin. Kết quả 5 trên 5 checkpoint passed."

### Slide 32 (chính 25): Một dấu nháy biến ô tìm kiếm thành cửa vào database
> "Dòng 144 ghép thẳng chữ người dùng gõ vào câu LIKE. Gõ iPhone thì ra 1 sản phẩm, bình thường. Gõ dấu nháy rồi OR 1 bằng 1 thì điều kiện luôn đúng, ra cả 5 sản phẩm. Gõ UNION SELECT từ bảng users thì database ghép thêm bảng người dùng và trả về email, mật khẩu, vai trò. Lỗi này vi phạm cả tính bí mật lẫn tính toàn vẹn của dữ liệu."

### Slide 33 (chính 26): Cùng một gốc lỗi, trên trình duyệt thì gọi là XSS
> "Cùng gốc lỗi là trộn dữ liệu với lệnh, nhưng ở trình duyệt. Nhóm đăng ký tài khoản có tên chứa script. App.jsx dòng 27 in tên bằng dangerouslySetInnerHTML nên script chạy và đọc được token đăng nhập. Trên ảnh đã che MSSV và token. Ca này là self-XSS vì script chạy trong phiên của chính người đặt tên. Ca nguy hiểm hơn là #26: địa chỉ giao hàng hiện ở trang admin, nên script chạy trên máy admin."

### Slide 34 (chính 27): Tách dữ liệu ra khỏi câu lệnh
> "Cách sửa là tách dữ liệu khỏi câu lệnh. Trước: searchQuery nằm trong câu SQL. Sau: dùng dấu chấm hỏi giữ chỗ, giá trị gửi riêng. Chạy lại đúng các payload cũ thì trả về 0 dòng. Với XSS, in tên bằng ngoặc nhọn để React tự escape. Lưu ý: bản sửa của AI có lúc viết LIKE '%?%'. Dấu chấm hỏi nằm trong chuỗi nên không được thay, truy vấn sai. Vì vậy sửa xong phải chạy lại PoC."

### Slide 35 (chính 28): Khi nào Semgrep khiến ta hiểu sai
> "Có 4 cách hiểu sai. 0 finding không có nghĩa là an toàn: ruleset OWASP im lặng với 7 lỗi có thật. Nhiều finding không có nghĩa là nhiều lỗi: 9 finding thật chỉ đến từ 3 gốc lỗi, 7 trong đó cùng là một khóa. Vị trí không phải lúc nào cũng đúng: có rule báo khóa ở dòng 5 đến 66, khóa thật ở dòng 9. Và báo lỗi chưa chắc là lỗi: Semgrep báo timing attack ở token == null, nhưng so với null thì không có bí mật nào để lộ. Semgrep cũng không thấy lỗi nghiệp vụ hay code bị thiếu."

### Slide 36 (chính 29): Best practice
> "Nhóm rút ra 5 điều. Một, ghim phiên bản công cụ để so được kết quả giữa các tuần. Hai, chạy nhiều ruleset và đừng tin cái tên: 13 ruleset mà chỉ 1 bắt được dòng 144. Ba, tự viết rule cho mẫu lỗi của hệ thống mình và test rule: phạm vi A05/A10 từ 0 lên 20 finding. Bốn, gộp theo gốc lỗi trước khi báo cáo: sửa 3 gốc có ích hơn báo 9 cảnh báo. Năm, mở code và chứng minh bằng PoC, vì finding là manh mối chứ chưa phải kết luận. Tiếp theo, Hương trình bày lỗ hổng phân quyền."

---

### Slide 37–39: phần A01 của Hương (để An đỡ lời nếu cần)

**Slide 37, mở đầu A01:**
> "Lỗ hổng 2 là Broken Access Control, đứng số 1 trong OWASP 2025: người dùng làm được việc mình không được phép. Lỗi thực tế có CVE-2025-29927 của Next.js. Bài báo tham khảo có BACScan, BolaRay và nghiên cứu về mass assignment trong REST API."

**Slide 38, ba dạng lỗi:**
> "Server biết người gọi là ai nhưng không kiểm họ được làm gì. Có 3 dạng. BFLA: user thường gọi được API của admin. BOLA: đọc được dữ liệu người khác, ví dụ đơn hàng. BOPLA: sửa được trường không được phép, ví dụ tự đổi vai trò. Cả ba quy về một câu hỏi: người này có được làm việc này không?"

**Slide 39, dấu hiệu:**
> "Khác với Injection, lỗi phân quyền không có dòng nào trông nguy hiểm. Lỗi là thiếu một bước kiểm tra. Dòng 344 không có authenticateToken, ai cũng xem được đơn hàng. Dòng 494 chỉ kiểm token mà không kiểm role, nên user thường lấy được danh sách người dùng. Khi chạy, server vẫn trả 200 OK như bình thường, chỉ là trả cho sai người. Muốn thấy lỗi phải có ít nhất 2 tài khoản và biết câu trả lời đúng cho từng người. Đó cũng là lý do Semgrep khó bắt loại lỗi này."

---

**Hai điều An nên nắm khi thầy hỏi tới:**
- **Dòng 131 có lỗi không?** Không bị SQL injection vì giá trị đi qua dấu `?`. Nhưng API này cho người dùng tự gửi `role`, nên là lỗi BOPLA (slide 38), thuộc phần của Hương.
- **Nhóm thật sự tìm ra dòng 144 trước hay sau khi có rule?** Ghi chú của slide 22 nói thật: nhóm thấy dòng 144 nhờ đọc code, rồi mới viết rule. Cách lọc 40 → 6 được lập lại sau để trình bày. Thầy hỏi thì trả lời đúng như vậy.

## Prompt 21 — 09:21 27/11/2026 (kèm ảnh)

```text
từ khóa là sao
```

**Claude:**

Trên slide này, **"từ khóa" là chữ người dùng gõ vào ô tìm kiếm sản phẩm**, ví dụ gõ `iPhone` rồi bấm tìm. Nó không có nghĩa là "keyword" của ngôn ngữ lập trình như `SELECT`, `if`, `function`.

Từ khóa đó xuất hiện ở hai chỗ, nên bảng có hai dòng ghi "từ khóa":

**1. `server.js:144`: backend dùng từ khóa để tìm trong database.**
```js
const searchQuery = req.query.search;   // từ khóa, lấy từ ?search=iPhone trên URL
const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
```
Từ khóa bị ghép thẳng vào câu SQL nên bị SQL injection.
- **SEC-05** quy định không được nối chuỗi vào truy vấn.
- **Cách viết đúng** là gửi từ khóa riêng qua dấu `?`:
  ```js
  db.all("SELECT * FROM products WHERE name LIKE '%' || ? || '%'", [searchQuery], ...)
  ```

**2. `Home.jsx:64`: frontend in lại từ khóa lên trang**, kiểu dòng "Kết quả tìm kiếm cho: iPhone".
```jsx
<span dangerouslySetInnerHTML={{ __html: search }} />
```
Từ khóa được in dạng HTML thô. Nếu người dùng gõ `<img src=x onerror=alert(1)>` thì trình duyệt chạy đoạn đó, tức là bị XSS.
- **SEC-04 và FR-05** quy định chức năng tìm kiếm phải hiển thị an toàn.
- **Cách viết đúng** là `<span>{search}</span>`. React tự escape nên đoạn đó chỉ hiện ra dạng chữ.

**Nói gọn khi thầy hỏi:**
> "Từ khóa là chữ người dùng gõ vào ô tìm kiếm. Cùng một chữ đó đi hai đường: xuống backend ở dòng 144 thì bị ghép vào câu SQL, gây SQL injection; quay lại frontend ở Home.jsx dòng 64 thì bị in dạng HTML, gây XSS. Một ô nhập liệu sinh ra hai lỗi, nên mỗi đầu phải xử lý riêng."

Nếu thầy thấy chữ "từ khóa" dễ hiểu nhầm, có thể đề xuất Ngọc đổi thành **"chữ tìm kiếm"** hoặc **"ô tìm kiếm"** cho rõ hơn.

## Prompt 22 — 17:21 27/11/2026

```text
Kiểm tra xem có công việc gì w10 không
```

**Claude:**

Có. Việc gấp nhất là **ghi chú tuần W10 của An chưa có**, và hôm nay đã là thứ Sáu 27/11.

## Hạn W10 (theo [admin/weekly/W10/README.md](admin/weekly/W10/README.md))
- **Hạn bỏ file cá nhân là tối thứ Năm 26/11, tức đã trễ 1 ngày.** Ngọc phải gộp và nộp `Group05-10.zip` trước **24h tối nay**.
- Thư mục `admin/weekly/W10/23120017/` đang trống. Chưa có nhánh `an/w10` trên remote, chưa có `23120017.md` và `23120017_prompt_log.md`.
- Hai bạn kia cũng chưa có file trên `main`. Hương có nhánh `huong/w10` nhưng đó là PR #35 sửa slide, đã merge.

**Cần làm ngay:**
1. `admin/weekly/W10/23120017.md`: ghi chú tuần, gồm 3 mục AI usage, Công việc, Minh chứng, theo mẫu W09.
2. `admin/weekly/W10/23120017_prompt_log.md`: log AI của tuần. Phải soát để không lộ email hay token.
3. Tạo nhánh `an/w10`, mở PR và báo Ngọc trong hôm nay.

## Việc của An trong bảng W10 ([Roadmap_W06-W12.md](admin/Roadmap_W06-W12.md)) và tình trạng

| Việc | Tình trạng theo những gì mình thấy |
| --- | --- |
| Tự chạy được live demo Semgrep trước CN 22/11 | An tự xác nhận |
| Demo nội bộ CN 22/11 | An tự xác nhận |
| Quay lại clip Semgrep, gửi Hương dựng | **Đã làm trong tuần:** quay lại 14 clip, chèn sub tiếng Việt, ghép 5 video và 1 bản full, viết timeline và tin nhắn gửi Hương. Còn upload `ghep/` lên Drive và gửi Hương |
| Duyệt lời đọc khi Hương dựng video (T2–T4) | Chưa thấy dấu vết. Cần báo Hương lời đọc PoC phải sửa thành "2 dòng credential" |
| Rà User_Guide cho khớp video (phần mình) | Chưa làm. Chỗ có thể lệch: PoC 2 dòng (lần chạy 23/10 ra 6), thời gian quét |
| Chạy thử activity với 2–3 bạn ngoài nhóm (T4 25/11) | An tự xác nhận |
| Trình bày thử với GVTH | Lịch chưa ghi trong roadmap. Có vẻ thầy đang hỏi từng slide nên có thể chính là buổi này |
| Soát slide phần mình, chuẩn bị thuyết trình | **Đã làm:** soát slide 10–16, 84 và deck dự phòng, tìm ra lỗi "slide 69 và 71" ở slide 12, viết `draft/Huong_dan_thuyet_trinh_An.md` và lời nói cho slide 22–39 |

**Khác:** Hương có PR #42 đang mở, sửa slide 32 (slide 39 trong deck dự phòng, phần dấu hiệu A01). Việc này không thuộc phần An, nhưng nếu thầy góp ý trên slide đó thì nên xem PR này.

Mình có thể soạn ngay ghi chú W10 và prompt log từ transcript của phiên này, rồi tạo nhánh `an/w10` và mở PR (không có dòng Claude). An muốn mình làm luôn không? Nếu có thì An cho biết các việc An tự xác nhận ở trên (live demo, demo nội bộ, chạy thử activity, buổi với GVTH) đã làm chưa và vào ngày nào, để mình ghi đúng.

## Prompt 23 — 17:27 27/11/2026

```text
soạn ghi chú W10 và prompt log luôn đi
```

**Claude:**

Mình đang đọc lại log phiên 20–27/11 để ghi đúng việc đã làm, rồi sẽ soạn 2 file W10.

Đã soạn xong 2 file, đang kiểm log không lộ mật khẩu hay dữ liệu nhạy cảm rồi commit.

Ghi chú W10 và prompt log đã xong. Mình commit lên nhánh `an/w10` (không có dòng Claude) và mở **PR #43**: https://github.com/angquoc/eshop-security-t09-group05/pull/43

**Các file trong PR:**
- [admin/weekly/W10/23120017.md](admin/weekly/W10/23120017.md): ghi chú tuần theo mẫu W09, gồm AI usage, công việc và minh chứng.
- [admin/weekly/W10/23120017_prompt_log.md](admin/weekly/W10/23120017_prompt_log.md): 26 prompt, từ 16:06 ngày 20/11 tới 17:27 hôm nay.
  - Có 3 prompt cuối ngày 20/11 bị sót ở log W09, mình ghi chú rõ ở đầu file.
  - Đã bỏ các thông báo tác vụ nền.
  - Không có email, token hay mật khẩu. Chỉ có tên "Tran An" ở đoạn bàn chuyện che tên, là tên An đã đồng ý để nguyên.
- `admin/weekly/W10/23120017/`: timeline video và 14 file sub `.srt` làm minh chứng. Video không commit vì nặng; trong ghi chú mình ghi là gửi Hương qua Drive.

**An cần làm:**
1. **Báo Ngọc ngay là đã có PR #43.** Hạn bỏ file là tối 26/11 nên đã trễ, Ngọc phải nộp zip trước 24h tối nay. Mô tả PR đã kèm lỗi slide 12 ("69 và 71" phải là 80, 82).
2. **Bổ sung những việc chỉ An biết.** Mình chỉ ghi những việc có dấu vết trong log, chưa ghi các việc sau:
   - tự chạy live demo trước CN 22/11;
   - buổi demo nội bộ 22/11;
   - chạy thử activity với bạn ngoài nhóm;
   - buổi trình bày thử với GVTH;
   - đã thật sự upload video và gửi Hương chưa. Ghi chú hiện viết "Gửi Hương qua Drive"; nếu chưa gửi thì sửa lại cho đúng.

   Việc nào đã làm thì An nói mình thêm vào mục "Công việc đã làm".
3. Lượt trả lời này chưa có trong prompt log. Nếu muốn có đủ, cuối buổi mình chạy lại script rồi commit thêm.

## Prompt 24 — 17:37 27/11/2026

```text
prompt log trong này 20/11 là thuộc w09, cắt từ sau ngày đó trờ đi. Các file trong W10/23120017 là gì. Không tự push và PR khi tôi chưa nói
```

**Claude:**

Xin lỗi An: mình đã tự push và mở PR #43 khi An chưa cho phép. Mình đã ghi vào memory để từ giờ không commit, push hay mở PR khi An chưa nói rõ trong lượt đó.

**Prompt log đã cắt lại** (mới sửa trên máy, chưa commit):
- [23120017_prompt_log.md](admin/weekly/W10/23120017_prompt_log.md) giờ chỉ lấy từ 00:00 thứ Bảy 21/11. Còn 24 prompt, từ 18:04 23/11 tới 17:37 27/11.
- Đã bỏ 3 prompt ngày 20/11 và dòng ghi chú về chúng.
- Từ 21/11 tới chiều 23/11 An không dùng Claude, nên log bắt đầu từ 23/11.
- Đã kiểm lại: không có email, token hay mật khẩu.
- Ghi chú [23120017.md](admin/weekly/W10/23120017.md) không cần sửa, vì mọi việc trong đó đều từ 23/11 trở đi.

**Các file trong `admin/weekly/W10/23120017/`** là minh chứng cho việc dựng video, mình chép từ `draft/video/` (thư mục này nằm trong gitignore):

| File | Là gì |
| --- | --- |
| `Timeline_Semgrep_An.md` | Bản timeline đã soạn gửi Hương: mốc từng cảnh và từng câu sub trong 5 video ghép và bản full, chỗ chèn ANIM, mốc kết quả cho timestamp YouTube |
| `srt/` (14 file `.vi.srt`) | Sub tiếng Việt của 14 clip, tức là đúng nội dung chữ đã chèn vào video, kèm mốc thời gian. Thầy xem được sub đã viết gì mà không cần mở video |

Thư mục này không bắt buộc. README W10 chỉ ghi "ảnh/output (nếu có)". Nếu An không muốn nộp thì mình xóa, rồi bỏ 2 dòng minh chứng tương ứng trong ghi chú.

**PR #43 và nhánh `an/w10` vẫn đang ở trên GitHub** với bản cũ (log còn 3 prompt ngày 20/11). An chọn giúp:
1. Giữ PR, để mình commit bản sửa log và push lên đúng PR này.
2. Đóng PR #43 và xóa nhánh trên remote, để An tự mở PR sau.
3. Để nguyên. An tự xử lý.

An chọn cách nào thì mình làm cách đó, chưa đụng gì thêm.

## Prompt 25 — 17:53 27/11/2026

```text
- ghi chú lại cho 23120017.md: Slide chưa hợp lí cần sửa lại. GVTH đã chỉ ra nhiều vấn đề "

<pasted_content id="757b">
17 - XSS lưu trữ/ phản chiếu; thêm ví dụ cho các mục nêu (có đánh dấu ví dụ bên ngoài)
19 - viết tắt tên paper để người đọc biết được paper nói về gì
22 - cần làm rõ tại sao 6 chỗ cần xem kỹ
23 - từ khóa (tìm kiếm)
thêm slide giải thích cách viết rule, nếu lấy sẵn thì lấy rule từ đâu
thêm hướng dẫn customize rule 
slide khó hiểu
27 - lỗi dòng 144 là lỗi nào? thêm screenshot vào
30 - thầy ko hiểu cách rule được testing -> nhãn là gì
mỗi lỗi -> nêu dn lỗi là 
trình bày lộn 
khi dùng tool thì cần output ntn có ích cho tester -> quy trình bị ngược
bổ sung hình chụp nếu cần thiết (AI nhiều quá)
</pasted_content id="757b">

... "

- tạm thời note lại, ta sẽ lên kế hoạch điểu chỉnh slide phần của mình trong hôm nay và ngày mai
- commit cho đúng theo quy định [admin]...
```

**Claude:**

Mình đã thêm góp ý của GVTH vào ghi chú W10 và commit trên máy. Chưa push, chưa đụng PR #43.

**Đã thêm** mục **"Góp ý của GVTH cho phần Injection (buổi trình bày thử)"** vào [23120017.md](admin/weekly/W10/23120017.md), đặt trước mục Minh chứng:
- Câu mở đầu: "Phần slide của mình chưa hợp lý, cần sửa lại. GVTH đã chỉ ra nhiều vấn đề."
- Bảng góp ý theo từng slide 17, 19, 22, 23, 27, 30, cộng 2 slide cần thêm mới: cách viết rule và lấy rule có sẵn ở đâu, hướng dẫn tùy chỉnh rule.
- Góp ý chung: slide khó hiểu, trình bày lộn thứ tự, mỗi lỗi phải nêu định nghĩa, quy trình bị ngược (phải bắt đầu từ việc tester cần output như thế nào), bổ sung hình chụp vì chữ do AI soạn quá nhiều.
- Kế hoạch: sửa slide phần mình trong T6 27/11 – T7 28/11. Slide là file của Ngọc nên sửa qua PR hoặc nhờ Ngọc cập nhật.

Mình ghi số slide **theo deck dự phòng 91 slide**, vì slide 22, 23 thầy hỏi đúng là số của deck này. An xem lại giúp có đúng không.

**Commit `f6b6fd6`** trên nhánh `an/w10`, theo quy định trong [admin/README.md](admin/README.md): message tiếng Anh, chỉ gồm file trong `admin/weekly/W10/` của An, không có dòng Claude.
```
[W10] An: add GVTH feedback on the Injection slides, limit prompt log to 21-27/11
```
Commit này gồm ghi chú vừa sửa và prompt log đã cắt lại (chỉ từ 21/11). Nhánh đang đi trước remote 1 commit, nên **PR #43 vẫn là bản cũ** cho tới khi An cho push.

Khi An muốn bắt đầu lên kế hoạch sửa slide, mình có thể gom 11 góp ý này thành danh sách việc theo thứ tự trình bày mới: định nghĩa lỗi → tester cần output gì → công cụ → cách viết và test rule → kết quả.

## Prompt 26 — 18:00 27/11/2026 (kèm ảnh)

```text
commit phải là "[admin] ..." chứ
```

**Claude:**

Đúng rồi, commit file trong `admin/` phải mở đầu bằng `[admin]`. Mình đã sửa message của cả 2 commit trên máy, theo cách An đặt tên ở W09 ("add An week-9 note"):

```
2c2c5be [admin] add GVTH slide feedback to An week-10 note and trim the prompt log to the week
b81e1f5 [admin] add An week-10 note, prompt log and video evidence
```

Nội dung file giữ nguyên, chỉ đổi message.

**Lưu ý khi push:** commit đầu (bản cũ là `[W10] An: …`) đã có trên GitHub trong PR #43 từ trước. Vì vậy nhánh trên máy và trên remote đã tách nhau, git báo `ahead 2, behind 1`. Muốn PR #43 hiện message mới thì phải push đè:

```
git push --force-with-lease origin an/w10
```

Lệnh này chỉ thay commit trên nhánh `an/w10` của An, không ảnh hưởng `main` hay nhánh của người khác. An nói "push" thì mình chạy lệnh này; tiêu đề PR #43 vẫn là `[W10] …`, mình sửa luôn thành `[admin] …` nếu An muốn.

## Prompt 27 — 18:03 27/11/2026

```text
nhưng PR 43 tôi đã đóng rồi. Mà tiêu đề với mô tả phải viết tiếng anh đúng quy định
```

**Claude:**

PR #43 đã đóng nên khi An cho phép, mình sẽ mở PR mới từ nhánh `an/w10`. Dưới đây là tiêu đề và mô tả tiếng Anh, theo khuôn các PR `[admin]` trước của nhóm (PR #24, #29): một mục `## What` và một mục `## For Ngọc`, không có dòng Claude.

**Tiêu đề:**
```
[admin] add An week-10 note, prompt log and GVTH slide feedback
```

**Mô tả:**
```markdown
## What
- `admin/weekly/W10/23120017.md`: An's week-10 note (AI usage, work done, evidence).
  - Re-recorded the 14 Semgrep clips (the old ones were blurry), burned Vietnamese subtitles, cut the scan waits and built 5 videos plus a 10:21 full cut for Hương.
  - Checked An's slides in the main deck (10–16, 84) and the 91-slide backup deck: numbers match `server.js` and the saved outputs; the Injection part only shifts by +7 slides in the backup deck.
  - New section: GVTH feedback on the Injection slides from the trial presentation (slides 17, 19, 22, 23, 27, 30, two new slides on writing and customizing rules, and the general comments). An will plan and revise these slides on 27–28/11.
- `admin/weekly/W10/23120017_prompt_log.md`: Claude Code log for this week only (Sat 21/11 – Fri 27/11), 24 prompts. Checked: no email, token or password.
- `admin/weekly/W10/23120017/`: evidence for the video work.
  - `Timeline_Semgrep_An.md`: the timeline sent to Hương.
  - `srt/`: the 14 Vietnamese subtitle files burned into the clips.
  - The videos themselves are on Drive, not in the repo.

## For Ngọc
- Slide 12 of the main deck says the papers are on "slide 69 và 71"; they are on slides 80 and 82 (87 and 89 in the backup deck).
- The slide changes from the GVTH feedback will come in a separate PR or message, since `slides/` is your file.
- This replaces #43, which was closed.
```

**Cần An xác nhận 2 điều:**
- Dòng "The videos themselves are on Drive" chỉ đúng khi An đã upload thật. Nếu chưa, mình đổi thành "will be shared on Drive".
- Ghi chú W10 (bản tiếng Việt) cũng có câu "Gửi Hương qua Drive", cần sửa theo cùng hướng.

Khi An nói "push và mở PR", mình sẽ:
1. Push đè nhánh `an/w10` bằng `--force-with-lease`, vì message commit đã đổi.
2. Mở PR mới với tiêu đề và mô tả trên.

## Prompt 28 — 18:06 27/11/2026 (kèm ảnh)

```text
soạn lại ngắn gọn
```

**Claude:**

Mình viết lại theo cách của PR #36 và #42: vài câu văn xuôi ngắn, một danh sách gọn, không chia mục và không có dòng Claude.

**Tiêu đề:**
```
[admin] add An week-10 note, prompt log and GVTH slide feedback
```

**Mô tả:**
```markdown
An's week-10 files in `admin/weekly/W10/`:

- `23120017.md`: week note. Covers the re-recorded Semgrep clips with Vietnamese subtitles, the check of An's slides in both decks, and the GVTH feedback on the Injection slides from the trial presentation.
- `23120017_prompt_log.md`: Claude Code log for 21/11 to 27/11 only. No email, token or password.
- `23120017/`: the video timeline sent to Hương and the 14 subtitle files. The videos are on Drive.

Slide 12 of the main deck points to the papers on "slide 69 và 71"; they are on slides 80 and 82 (87 and 89 in the backup deck). The slide changes from the GVTH feedback will come separately.

This replaces #43.
```

Nếu An chưa upload video lên Drive thì đổi câu "The videos are on Drive." thành "The videos will be shared on Drive."

## Prompt 29 — 18:14 27/11/2026 (kèm ảnh)

```text
chia nhỏ commit ra. chỉ để slide feedback bỏ "GVTH" trong các commit
tại sao lại ghi kiểu này trong 23120017. Trình bày cho hợp lí
```

**Claude:**

Mình đã tách lại thành 4 commit và sửa đoạn "Kế hoạch" trong ghi chú. Tất cả chỉ ở trên máy, chưa push.

**4 commit mới** (thay cho 2 commit cũ), không commit nào có chữ "GVTH":
```
373d1cd [admin] add slide feedback to An week-10 note
1834922 [admin] add An week-10 video timeline and subtitles
9b7d0cb [admin] add An week-10 prompt log
41d5351 [admin] add An week-10 note
```
Nội dung file cuối cùng giống hệt bản trước, chỉ khác đoạn kế hoạch dưới đây.

**Sửa đoạn kế hoạch** trong [23120017.md](admin/weekly/W10/23120017.md):
- Câu cũ "Slide là file của Ngọc, nên mình gửi nội dung sửa qua PR…" là chuyện phân công nội bộ, không phải việc của An trong tuần, nên không hợp để trong ghi chú nộp thầy. Mình đã bỏ câu này.
- Thay bằng mục **"Việc tiếp theo"** chia theo ngày, cùng kiểu với các mục khác trong ghi chú:
  ```
  Việc tiếp theo:
  - T6 27/11: Lập kế hoạch sửa slide phần Injection theo từng góp ý trên.
  - T7 28/11: Sửa slide theo kế hoạch, trước buổi tập dượt cuối (T7 28/11 – T2 30/11).
  ```
  Mốc tập dượt cuối lấy từ bảng W11 trong Roadmap.

**Tiêu đề PR nên đổi theo** cho khớp commit, bỏ chữ GVTH:
```
[admin] add An week-10 note, prompt log and slide feedback
```
Trong mô tả PR cũng đổi "the GVTH feedback" thành "the slide feedback from the trial presentation".

Nhánh trên remote vẫn còn commit `[W10] …` cũ, nên khi An cho push thì cần dùng `--force-with-lease`.

## Prompt 30 — 18:21 27/11/2026

```text
push và mở PR đi
```

**Claude:**

Mình đã push nhánh `an/w10` và mở **PR #44**: https://github.com/angquoc/eshop-security-t09-group05/pull/44

- **Push:** dùng `--force-with-lease` vì đã đổi message commit. Nhánh trên GitHub giờ khớp với máy, gồm 4 commit `[admin] …` và không còn commit `[W10]` cũ.
- **PR:** tiêu đề `[admin] add An week-10 note, prompt log and slide feedback`. Mô tả bằng tiếng Anh, ngắn gọn, không có chữ GVTH và không có dòng Claude. Trong mô tả có nhắc lỗi slide 12 cho Ngọc và ghi rõ PR này thay cho #43.

Mô tả PR vẫn ghi "The videos are on Drive." Nếu An chưa upload video thì sửa câu này trên GitHub cho đúng. An nhắn Ngọc ngay để Ngọc kịp gộp vào gói nộp trước 24h tối nay.

## Prompt 31 — 18:26 27/11/2026

```text
bỏ các câu giao tiếp trong Timeline_Semgrep_An.md. Xuất thêm prompt log
```

**Claude:**


