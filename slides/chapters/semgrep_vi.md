---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 28px; }
  h1, h2 { color: #000000; }
  table { font-size: 22px; }
  pre { font-size: 18px; }
---

<!--
Bản tiếng Việt của slides/chapters/semgrep.md (chương 2: Semgrep). Mảng của An; Ngọc soạn ngày 12/11/2026 từ tài liệu của An, An duyệt. Khớp từng slide với bản EN; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Lệnh, code, tên file, tên rule, nhãn REAL / FALSE POSITIVE / NEED MORE INFO, thuật ngữ (rule, ruleset, finding, sink).
★ = slide dùng trên lớp.
-->

## ★ Semgrep (SAST): Là gì và dùng khi nào

Semgrep đọc **mã nguồn mà không cần chạy app**, rồi báo những đoạn code khớp một **rule** (mẫu so trên cây cú pháp của code).

| Dùng cho | Không thấy được |
| --- | --- |
| Mẫu code: SQL ghép từ chuỗi, sink nguy hiểm, secret viết cứng | Quy tắc nghiệp vụ ("server phải tự tính tổng tiền") |
| Toàn bộ codebase, chỉ đúng `file:line` | Code bị thiếu (không có lệnh log, không kiểm role) |
| Mỗi lần commit trong CI, chỉ vài giây | Lỗi mà không rule nào mô tả |

Trên EShop: Ruleset OWASP công khai tìm ra **0** trong 7 lỗi A05/A10; 3 custom rule tìm ra lỗi SQL injection, cả 4 sink XSS và lỗi lộ thông báo SQL (20 finding). 2 lỗi còn lại (import CSV không có transaction, bỏ qua `err`) phải đọc code mới thấy.

<!-- Nguồn: User_Guide §1.3, §2.2, §3.1, §4.2 -->

---

## Semgrep: Bốn ý cần nắm trước

1. **Rule:** Một mẫu + thông báo + metadata (CWE, OWASP), viết bằng YAML.
2. **Ruleset:** Nhóm rule có tên trong registry của Semgrep, dùng bằng `--config p/<tên>` (ví dụ `p/owasp-top-ten`). **Tên ruleset không nói lên độ phủ của nó.**
3. **Finding:** Một chỗ khớp: rule id, `file:line`, đoạn code khớp.
4. **Triage:** Mỗi finding là REAL, FALSE POSITIVE hoặc NEED MORE INFO. Gộp theo gốc lỗi trước khi đếm.

<!-- Nguồn: User_Guide §2.2, §3.1, §5 dòng 1, 3, 4 -->

---

## Semgrep, bước 1: Cài đặt (Docker)

Semgrep không chạy trực tiếp trên Windows, nên dùng Docker image chính thức (Git Bash, thư mục gốc repo):

```bash
docker run --rm semgrep/semgrep:1.180.0 semgrep --version          # -> 1.180.0
```

- **Ghim phiên bản** (`1.180.0`): Kết quả giữa các thành viên và giữa các tuần so được với nhau.
- Không có Docker: `python -m pip install semgrep` (Python 3.8+).
- `failed to connect to the docker API`: Docker Desktop chưa chạy. Mở lên rồi chạy lại.

<!-- Nguồn: User_Guide §2.2, §6; ảnh admin/weekly/W04/23120017/01_semgrep_version.png -->

---

## Semgrep, bước 2: Quét lần đầu với ruleset OWASP

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
  semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

- `MSYS_NO_PATHCONV=1` và `$(pwd -W)`: Nếu thiếu, Git Bash trên Windows sẽ tự đổi đường dẫn.
- `-v ...:/src -w /src`: Gắn repo vào container và quét từ đó.

Kết quả mong đợi: `Ran 75 rules on 50 files: 3 findings`, cả 3 đều là `hardcoded-jwt-secret`.

<!-- Nguồn: User_Guide §3.1; ảnh admin/weekly/W04/23120017/02_semgrep_scan_summary.png -->

---

## Semgrep, lần quét đầu: Đọc output

| Thấy gì | Nghĩa là gì |
| --- | --- |
| `Ran 75 rules on 50 files` | Đã kiểm bao nhiêu |
| Mỗi finding một khối: rule id, `file:line`, đoạn code khớp | Mở đúng dòng đó ra xem trước khi tin |
| `Parsed lines ~100%` | Mọi file đều được đọc |
| 3 × `hardcoded-jwt-secret` (`server.js:51`, `:105`, `test_profile.js:4`) | Một gốc lỗi: khóa JWT nằm trong code |

**Cái không có mới quan trọng nhất:** Không lỗi nào trong 7 lỗi A05/A10 được báo, dù mọi file đều được đọc. "0 finding" không bao giờ có nghĩa là "0 lỗi".

<!-- Nguồn: User_Guide §3.1; triage đầy đủ admin/weekly/W04/23120017/semgrep_triage.md -->

---

## Semgrep, nâng cao 1: Viết custom rule

Ruleset công khai bỏ sót câu truy vấn tìm kiếm ở `server.js:144`, nên An viết rule nhắm đúng sink đó:

```yaml
rules:
  - id: eshop-sqli-template-string
    languages: [javascript]
    severity: ERROR
    message: SQL query built with a template string that interpolates a variable. Use ? placeholders.
    metadata: { cwe: "CWE-89: SQL Injection", owasp: "A05:2025 Injection" }
    patterns:
      - pattern-regex: '`[^`]*\b(SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{[^`]*`'
```

Rule XSS bắt `dangerouslySetInnerHTML` có giá trị **không phải hằng**, và loại hằng ra bằng `pattern-not`: Việc mà `grep` thường không làm được.

<!-- Nguồn: scripts/semgrep_eshop_rules.yaml (message rút gọn trên slide); User_Guide §4.2 -->

---

## Semgrep, nâng cao 2: Chạy custom rule

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
  semgrep/semgrep:1.180.0 semgrep scan --metrics=off \
  --config scripts/semgrep_eshop_rules.yaml \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

| Rule | Bắt gì | Finding |
| --- | --- | --- |
| `eshop-sqli-template-string` | SQL từ template string (CWE-89) | 1 (`server.js:144`) |
| `eshop-xss-dangerously-set-innerhtml` | HTML thô từ dữ liệu (CWE-79) | 4 (`App.jsx:27`, `Home.jsx:64, 71`, admin `App.jsx:801`) |
| `eshop-sql-error-leak` | `err.message` gửi cho client (CWE-209) | 15 |

**Trước / sau:** `p/owasp-top-ten` ra 0 trong phạm vi → custom rule ra **20**, 0 lỗi parse.

<!-- Nguồn: User_Guide §4.2; scripts/semgrep_eshop_rules.yaml (lệnh chạy ở đầu file); admin/weekly/W05/23120017/semgrep_custom_rules.txt -->

---

## Semgrep: Record & Playback, Data-driven, Checkpoints

| Phần | Cách làm với Semgrep | File |
| --- | --- | --- |
| Record & Playback | File rule + phiên bản image đã ghim: Ai chạy lại cũng ra đúng các finding đó | `scripts/semgrep_eshop_rules.yaml` |
| Data-driven | `semgrep --test`: Các dòng mẫu có nhãn, `// ruleid:` phải khớp, `// ok:` không được khớp | `scripts/tests/*.test.js(x)` |
| Checkpoints | `--error` làm lệnh quét trả exit code khác 0 khi có finding, để CI chặn merge | Lệnh quét + `--error` |

Ở phía PoC, `scripts/poc_injection.py` cũng là data-driven: Mỗi ca là một dòng trong bảng `CASES`, mỗi ca có kiểm PASS/FAIL.

<!-- Nguồn: User_Guide §4.1; scripts/tests/README.md; demo/Demo_Videos.md mục 2; đầu file scripts/poc_injection.py -->

---

## Semgrep, data-driven: Kiểm rule bằng `semgrep --test`

```js
// ruleid: eshop-sqli-template-string
const bad = `SELECT * FROM products WHERE name LIKE '%${req.query.search}%'`;
// ok: eshop-sqli-template-string
const safe = `SELECT * FROM products WHERE name LIKE '%' || ? || '%'`;
```

```bash
semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js   # 2/2: ✓ All tests passed
semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_xss.test.jsx    # 1/1: ✓ All tests passed
```

**Mỗi lệnh chạy một file:** Nếu config là một file YAML và target là một thư mục, `semgrep --test` bị crash (`IndexError`, bị cả ở 1.180.0 lẫn 1.182.1).

<!-- Nguồn: scripts/tests/eshop_rules.test.js, scripts/tests/README.md, scripts/tests/test_output.txt -->

---

## Khi Semgrep đánh lừa (1): Tên ruleset không phải độ phủ

| Bước | Trên EShop |
| --- | --- |
| **Semgrep nói** | `p/owasp-top-ten`: 0 finding trên 7 lỗi A05/A10, mọi file đều được đọc |
| **Thực tế** | Lỗi SQL injection ở `server.js:144` chỉ `p/expressjs` tìm ra; không ruleset nào trong 13 ruleset báo 4 chỗ dùng `dangerouslySetInnerHTML` |
| **Cách phòng** | Chạy nhiều ruleset, viết custom rule cho sink của framework mình, tự kiểm các điểm yếu đã biết |

<!-- Nguồn: User_Guide §5 dòng 1, 3 -->

---

## Khi Semgrep đánh lừa (2): Số lượng, vị trí và ngữ cảnh

| Bước | Trên EShop |
| --- | --- |
| **Semgrep nói** | 13 finding từ 13 ruleset |
| **Thực tế** | 9 finding thật nhưng chỉ có **3 gốc lỗi**; 7 finding là cùng một khóa JWT viết cứng. Một rule báo khóa ở `server.js:5–66`, trong khi khóa nằm ở dòng 9 |
| **Semgrep nói** | Thiếu middleware CSRF (`server.js:7`); timing attack (`server.js:103`) |
| **Thực tế** | False positive: Token gửi trong header, không phải cookie; `token == null` so với `null`, không phải so secret |
| **Cách phòng** | Gộp theo gốc lỗi, mở code ở từng vị trí, kiểm điều kiện để tấn công xảy ra |

<!-- Nguồn: User_Guide §5 dòng 4, 5; scripts/ai_triage/reference_labels.md -->

---

## Video: Semgrep trên EShop

Tóm tắt: <!-- TODO video link --> 2–3 dòng, viết sau khi dựng video.

Link: <!-- TODO video link -->

| Thời điểm | Đoạn | Nội dung |
| --- | --- | --- |
| <!-- TODO --> | Khái niệm | Rule, ruleset, finding, triage |
| <!-- TODO --> | Setup | Docker image, kiểm phiên bản |
| <!-- TODO --> | Demo đơn giản | `p/owasp-top-ten` trên EShop và cách đọc kết quả |
| <!-- TODO --> | Demo phức tạp | Custom rule: 0 → 20 finding |
| <!-- TODO --> | Data-driven | `semgrep --test` trên các ca có nhãn |
| <!-- TODO --> | Khi Semgrep không xử lý được | Tên ruleset và độ phủ, false positive |

<!-- Link và timestamp điền CN 15/11 sau khi video lên YouTube (slides/Khung_deck.md §4) -->
