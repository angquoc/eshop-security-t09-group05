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

<!-- Sinh bằng slides/build_md_deck.py từ slides/chapters/*_vi.md. Không sửa trực tiếp ở đây: sửa file chương rồi chạy lại script. -->

# ★ T09: Security Testing (SAST / DAST)
## Kiểm thử bảo mật EShop với Semgrep, OWASP ZAP và AI

Group05, CS423/CSC13003 Software Testing (AI-First 2026)

| MSSV | Họ tên | Phụ trách |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST), A05 Injection, A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP (DAST), A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI, A06, A09, SSRF, điều phối |

**Cách dùng deck:** ★ = chiếu trên lớp (15 phút); các slide còn lại là hướng dẫn từng bước để đọc và làm theo. Repo: <https://github.com/angquoc/eshop-security-t09-group05> | Hướng dẫn đầy đủ: `report/User_Guide.md` | Video: <!-- TODO video link -->

<!-- SUT: EShop, commit 85af3ba (Node + Express + SQLite / React) -->

---

## ★ Một request, một đơn hàng giá 1

Người dùng đã đăng nhập gửi request checkout với tổng tiền tự đặt:

```text
POST /api/checkout   {"total_amount": 1, "shipping_address": "test"}
→ "Checkout successful"     GET /api/orders/my-orders → total_amount 1
```

| Tool | Kết quả |
| --- | --- |
| Semgrep, 13 ruleset | 0 finding ở code checkout |
| OWASP ZAP baseline | 0 alert liên quan (chưa từng gửi request checkout) |

**Câu hỏi của bài:** Tool nào tìm ra lỗi nào, và mình vẫn phải tự kiểm gì bằng tay?

<!-- Nguồn: PoC #38 chạy 23/10/2026, docs/audit/A06_A09_SSRF_vi.md §1.4, §1.6; ảnh admin/weekly/W05/23120061/03_, 04_ -->

---

## Phạm vi và bản đồ deck

**Nhóm A** (chia với nhóm T09 kia ngày 06/10/2026): A01, A05, A06, A09, A10 và SSRF.

| Phần | Nội dung | Phụ trách |
| --- | --- | --- |
| 1 | Kiến thức chung về kiểm thử bảo mật (dự phòng cho phần lý thuyết chung) | Ngọc |
| 2 | Semgrep (SAST): Cài, quét lần đầu, custom rule, failure modes | An |
| 3 | OWASP ZAP (DAST): Cài, baseline, Automation Framework, failure modes | Hương |
| 4 | AI (Claude): Input, prompt, kiểm AI, failure modes | Ngọc |
| 5 | Audit Nhóm A: 7 bước cho mỗi lỗ hổng | Từng người phụ trách |
| 6 | Tổng kết, activity, Q&A | Cả nhóm |

<!-- Nguồn: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md; slides/Khung_deck.md §2 -->

---

## Kiểm thử bảo mật: Là gì và để làm gì

- **Là gì:** Kiểm thử phi chức năng nhằm phát hiện lỗ hổng, mối đe dọa và rủi ro trong ứng dụng.
- **Mục tiêu:** Xác định tài sản cần bảo vệ, mối đe dọa và điểm yếu nhắm vào chúng, mức rủi ro, rồi thúc đẩy việc sửa. Nói ngắn gọn: **Tìm ra lỗi trước kẻ tấn công.**
- **Tìm ra mới là nửa dễ.** Trên EShop, 13 ruleset Semgrep cho ra 13 finding không trùng:
  - 9 finding thật, nhưng chỉ có **3 gốc lỗi** (khóa JWT viết cứng, mã đặt lại mật khẩu yếu, một lỗi SQL injection)
  - 2 false positive, 2 thật nhưng không đáng kể
- Vì vậy kỹ năng cốt lõi là **triage**: REAL, FALSE POSITIVE hay NEED MORE INFO, rồi chứng minh các lỗi thật.

<!-- Nguồn: User_Guide §1.1, §4.4; bài giảng S11.1 -->

---

## Sáu nguyên lý bảo mật, EShop vi phạm cả sáu

| Nguyên lý | Nghĩa | Ví dụ trên EShop (đã kiểm trong code) |
| --- | --- | --- |
| Confidentiality | Chỉ người được phép mới xem được dữ liệu | Đơn hàng nào cũng đọc được mà không cần đăng nhập (`server.js:344–348`) |
| Integrity | Người không có quyền không sửa được dữ liệu | Checkout lưu tổng tiền client gửi: Đơn hàng tổng tiền 1 |
| Authentication | Xác minh ai đang truy cập | Khóa JWT viết cứng (`server.js:9`): Ai cũng giả được token đăng nhập |
| Authorization | Quyền truy cập theo vai trò | Không route nào kiểm role (`server.js:100–110`) |
| Availability | Có sẵn khi cần dùng | Hai lần sai mật khẩu khóa tài khoản 3 phút (suy từ code) |
| Non-repudiation | Không chối được hành động đã làm | Không sự kiện bảo mật nào được log |

<!-- Nguồn: User_Guide §1.2; bài giảng S11.1 -->

---

## Bốn hướng tiếp cận: SAST, DAST, IAST, SCA

| Hướng | Kiểm cái gì | Điểm mù thấy trên EShop | Tool của nhóm |
| --- | --- | --- | --- |
| **SAST** | Mã nguồn khi chưa chạy | Quy tắc nghiệp vụ, code bị thiếu, rule mà tool không có | Semgrep CE |
| **DAST** | Ứng dụng đang chạy | Luồng tool không đi tới (baseline: Chỉ GET, không đăng nhập) | OWASP ZAP |
| **IAST** | Kết hợp tĩnh + động, bên trong app đang chạy | Không dùng trong dự án | Chỉ nhắc tới |
| **SCA** | Thư viện bên thứ ba và CVE đã biết của chúng | Không phải nguồn của các lỗi Nhóm A | `npm audit` (chỉ nhắc tới) |

**AI** đứng trên cùng: Đọc output của SAST hoặc DAST kèm code, và phải được kiểm lại như mọi tool khác.

<!-- Nguồn: User_Guide §1.3, §1.4; bài giảng S11.1 -->

---

## OWASP Top 10:2025 và ai phụ trách mục nào

| Mục | Phụ trách |
| --- | --- |
| A01 Broken Access Control (từ 2025, SSRF nằm trong mục này) | **Group05** |
| A02 Security Misconfiguration | Nhóm T09 kia |
| A03 Software Supply Chain Failures | Nhóm T09 kia |
| A04 Cryptographic Failures | Nhóm T09 kia |
| A05 Injection | **Group05** |
| A06 Insecure Design | **Group05** |
| A07 Authentication Failures | Nhóm T09 kia |
| A08 Software or Data Integrity Failures | Nhóm T09 kia |
| A09 Security Logging and Alerting Failures | **Group05** |
| A10 Mishandling of Exceptional Conditions | **Group05** |

<!-- Nguồn: https://top10.owasp.org/2025 (kiểm tên 6/11/2026); chia việc chốt ngày 06/10/2026 -->

---

## Ai làm gì: Tester, developer, SOC

| Vai trò | Trách nhiệm | Trên EShop |
| --- | --- | --- |
| **Tester** | Tìm điểm yếu, tách lỗi thật khỏi false positive, chứng minh lỗi thật bằng PoC | Triage 13 finding Semgrep; chứng minh lỗi checkout và coupon bằng request thật |
| **Developer** | Sửa gốc lỗi, không chỉ chặn một payload | Server tự tính tổng tiền và giảm giá |
| **SOC** | Theo dõi hệ thống thật và phản ứng khi bị tấn công | Cần log và cảnh báo bảo mật, thứ mà code EShop không có |

Finding tĩnh chưa có PoC thì mới chỉ là giả thuyết.

<!-- Nguồn: User_Guide §1.5 -->

---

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

---

## ★ OWASP ZAP (DAST): Là gì và dùng khi nào

ZAP đứng **giữa client và app đang chạy** như một HTTP proxy: Tìm URL, kiểm response, gửi lại hoặc sửa request. ZAP không đọc mã nguồn.

| Dùng cho | Không thấy được |
| --- | --- |
| Response thật: header, cookie, CORS, trang lỗi | Route mà nó không đi tới (không đăng nhập, không có API spec) |
| Gửi lại request với nhiều danh tính (user, admin, không đăng nhập) | Lỗi phân quyền, trừ khi được đưa danh tính thứ hai và câu trả lời đúng |
| Test hồi quy trên app đang chạy | Bất cứ gì khi app không chạy |

Trên EShop: Baseline scan tìm ra **0** trong 5 lỗi phân quyền; plan Automation Framework có checkpoint tìm ra **đủ 5**.

<!-- Nguồn: User_Guide §1.3, §2.3, §3.2, §4.3, §4.5.2 -->

---

## ZAP: Bốn ý cần nắm trước

1. **Spider:** Tìm URL bằng cách đi theo link. App React một trang cần thêm **AJAX spider** (`-j`).
2. **Passive và active scan:** Passive chỉ kiểm response (chạy ở đâu cũng an toàn); active gửi payload tấn công.
3. **Alert:** Rule id, mức rủi ro (High, Medium, Low, Informational), CWE, URL bị ảnh hưởng, **evidence**. Luôn mở evidence ra xem.
4. **Plan Automation Framework:** File YAML gồm các job (request, script, report) để ZAP chạy không cần giao diện: Dạng lặp lại được của một bài test thủ công.

<!-- Nguồn: User_Guide §2.3, §3.2, §4.3 -->

---

## ZAP, bước 1: Cài đặt (Docker)

```bash
docker pull ghcr.io/zaproxy/zaproxy:stable                            # ~1.5 GB
docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version   # -> 2.17.0
```

- Image đã có sẵn các add-on dùng sau này: Automation Framework, Requester, Fuzzer, Graal.js scripting.
- `--network host` cho container gọi được EShop ở `localhost`. Với Docker Desktop trên Windows hoặc macOS, dùng `host.docker.internal` nếu không gọi được `localhost`.
- Report ghi ra thư mục được gắn vào: `-v "$PWD":/zap/wrk:rw`.
- **Cho live demo:** Bản desktop (Java 17+), *Quick Start → Manual Explore*: Mọi request hiện trong tab **History**.

<!-- Nguồn: User_Guide §2.3 -->

---

## ZAP, bước 2: Baseline scan lần đầu

**Baseline scan** = spider + passive scan. Không gửi tấn công, không đăng nhập; khoảng một phút.

```bash
# Web shop (app React một trang, nên thêm AJAX spider: -j)
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:5173 -j -I \
  -r zap_baseline_web.html -J zap_baseline_web.json -w zap_baseline_web.md
# Backend API
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:3000/api/products -I \
  -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md
```

`-I`: Exit code 0 khi chỉ có cảnh báo. `-r` / `-J` / `-w`: Report HTML, JSON, Markdown.

<!-- Nguồn: User_Guide §3.2; target API là /api/products vì backend không có route ở / (§6) -->

---

## ZAP, lần quét đầu: Đọc report

| Target | URL tìm thấy | WARN | FAIL | PASS | Rủi ro cao nhất |
| --- | --- | --- | --- | --- | --- |
| Web `:5173` | 45 | 9 | 0 | 58 | Medium: Chưa đặt CSP, thiếu header chống clickjacking |
| API `:3000` | 6 | 6 | 0 | 61 | Medium: CORS `*`, CSP |

- **True positive** (đã kiểm bằng `curl -I`): `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`, thiếu các header bảo mật.
- **False positive (3/16):** `?token=` trong WebSocket hot-reload của Vite; "suspicious comments" và "timestamp" nằm trong `node_modules`.
- **Bỏ sót: Cả 5 lỗi phân quyền.** Spider API chỉ tới được `/`, `/api`, `/api/products`.

<!-- Nguồn: User_Guide §3.2 (chạy 16/10/2026, ZAP 2.17.0); triage admin/weekly/W04/23120046/zap_triage.md; ảnh report/img/zap/ -->

---

## ZAP, nâng cao 1: Checkpoint với Automation Framework

Một lệnh (backend EShop đang chạy ở `:3000`):

```bash
scripts/zap/run_a01.sh
```

Mỗi request ghi rõ câu trả lời mà một server **an toàn** phải đưa ra:

```yaml
- name: STT1 admin users list with user token
  url: http://localhost:3000/api/admin/users
  method: GET
  headers: ["Authorization:Bearer ${USER_TOKEN}"]
  responseCode: 403        # checkpoint: a normal user must be refused
```

Khi EShop trả lời sai, ZAP in ra: `Difference in response code values ... Expected : 403 Received : 200`.

<!-- Nguồn: User_Guide §4.3; scripts/zap/a01_access_control.yaml; scripts/zap/out/before/zap_a01_run.txt -->

---

## ZAP, nâng cao 2: Custom rule và lần chạy trước, sau khi sửa

- `scripts/zap/password_in_response.js`: Rule passive (Graal.js) báo alert **High** khi response JSON có `"password"`.
- `run_a01.sh` tạo lại database, đăng nhập `admin` và `test`, tạo các đơn hàng test, chạy ZAP, in tóm tắt, rồi tạo lại database.

| Kiểm tra (danh tính) | Câu trả lời an toàn | Trước | Sau `fix_a01.patch` |
| --- | --- | --- | --- |
| Danh sách user và đơn hàng của admin (token user) | 403 | **200** | 403 |
| Tạo sản phẩm (không token) | 401 | **200** | 401 |
| Đơn hàng của người khác (không token / token user) | 401 / 404 | **200 / 200** | 401 / 404 |
| Tự đặt `role` thành admin (token user) | 400 | **200** | 400 |
| `GET /api/users/me` | không có `password` | **Alert High** | không có alert |

<!-- Nguồn: User_Guide §4.3, §4.5.2 bước 6; scripts/zap/out/before/, out/after/ -->

---

## ZAP: Record & Playback, Data-driven, Checkpoints

| Phần | Cách làm với ZAP | File |
| --- | --- | --- |
| Record & Playback | Job `requestor` phát lại 7 request phân quyền đã ghi | `scripts/zap/a01_access_control.yaml` |
| Data-driven | Job thứ hai sinh từ file CSV: mỗi dòng một `GET /api/orders/{id}`, mã mong đợi lấy từ dòng đó | `scripts/zap/a01_bola_orders.csv` |
| Checkpoints | `responseCode` cho từng request; lệch là có lỗi. Đối chứng dương: `GET /api/users/me` → 200, đơn của chính user test → 200 | Cùng plan |

<!-- Nguồn: User_Guide §4.1, §4.3 -->

---

## ZAP, data-driven: Một mẫu request × các dòng CSV

```text
order_id,placed_by,expected_code
1,admin,404      # someone else's order -> must look like it does not exist
2,test,200       # own order -> positive control, proves the token works
7,none,404       # never created
```

| Dòng (10) | Mong đợi | Trước khi sửa | Sau khi sửa |
| --- | --- | --- | --- |
| Đơn của admin 1, 3, 4, 6 | 404 | **200 ×4** | 404 |
| Đơn của user test 2, 5 | 200 | 200 | 200 |
| Id không tồn tại 7–10 | 404 | 404 | 404 |
| **Tóm tắt** | | `10 rows, 4 checkpoint mismatches` | `10 rows, 0 checkpoint mismatches` |

Thêm ca = thêm một dòng vào CSV; plan không đổi.

<!-- Trong ZAP Desktop, Fuzzer cho thấy cùng kiểu 200/404, nhưng không có checkpoint mã mong đợi và không chạy không giao diện được. Nguồn: User_Guide §4.3 (trích CSV kèm chú thích như trong đó); scripts/zap/out/before/zap_a01_run.txt, out/after/zap_a01_run.txt -->

---

## Khi ZAP đánh lừa (1): Baseline scan sạch

| Bước | Trên EShop |
| --- | --- |
| **ZAP nói** | Baseline: 0 alert phân quyền |
| **Thực tế** | Cả 5 lỗi phân quyền đều khai thác được. Spider không tới được các route admin, đơn hàng, hồ sơ, và passive scan không so được người dùng nào được làm gì |
| **Cách phòng** | Checkpoint có đăng nhập với danh tính thứ hai (`run_a01.sh`); không bao giờ coi "không có alert" là "an toàn" |

<!-- Nguồn: User_Guide §3.2, §4.5.2 bước 7, §5 dòng 6 -->

---

## Khi ZAP đánh lừa (2): Plan checkpoint không kiểm gì cả

| Bước | Trên EShop |
| --- | --- |
| **ZAP nói** | Lần chạy đầu: Mọi request có đăng nhập đều nhận 403, nên kiểm tra admin "qua" |
| **Thực tế** | ZAP không thay `${VAR}` bên trong `headers:`; nó gửi nguyên chuỗi `${USER_TOKEN}` |
| **Cách phòng** | Điền giá trị vào một bản sao tạm của plan (`run_a01.sh` làm việc này); đối chứng dương (token hợp lệ → 200) phải qua trong cùng lần chạy |
| **Thêm** | Checkpoint chỉ so mã trạng thái: Một 403 mà vẫn ghi dữ liệu sẽ qua, nên việc đổi `role` được đọc lại để kiểm. Rule password chỉ khớp đúng khóa `"password"` |

<!-- Nguồn: User_Guide §4.3 (khung cảnh báo), §4.5.2 bước 7, §6 -->

---

## Video: OWASP ZAP trên EShop

Tóm tắt: <!-- TODO video link --> 2–3 dòng, viết sau khi dựng video.

Link: <!-- TODO video link -->

| Thời điểm | Đoạn | Nội dung |
| --- | --- | --- |
| <!-- TODO --> | Khái niệm | Spider, passive và active scan, alert, Automation Framework |
| <!-- TODO --> | Setup | Docker image, kiểm phiên bản, bản desktop |
| <!-- TODO --> | Demo đơn giản | Baseline scan và cách đọc report |
| <!-- TODO --> | Demo phức tạp | Checkpoint trước và sau khi sửa |
| <!-- TODO --> | Data-driven | Đơn hàng từ CSV, Fuzzer |
| <!-- TODO --> | Khi ZAP không xử lý được | Baseline sạch, plan không kiểm gì |

<!-- Link và timestamp điền CN 15/11 sau khi video lên YouTube (slides/Khung_deck.md §4) -->

---

## ★ AI trong kiểm thử bảo mật: Làm được và không làm được gì

| AI làm được | AI không làm được |
| --- | --- |
| Gán nhãn REAL / FALSE POSITIVE / NEED MORE INFO cho từng finding của tool quét, kèm lý do trích đúng dòng code | Thấy phần code mình không đưa vào |
| Đối chiếu code với một yêu cầu viết sẵn (lỗi logic nghiệp vụ mà tool quét bỏ sót) | Chứng minh: Mọi nhãn chỉ là giả thuyết cho tới khi người kiểm lại |
| Soạn nháp request PoC hoặc bản fix | Thay tool quét: AI đọc output của tool quét |

- **Dùng khi:** Ngay sau khi quét, để triage; với quy tắc nghiệp vụ (A06), chỗ Semgrep và ZAP im lặng.
- **AI chính:** Claude (Claude Code). So sánh với ChatGPT và Gemini trên cùng một prompt.

<!-- Nguồn: User_Guide §1.4, §2.4, §4.4; scripts/ai_prompt_template.md (mục đích) -->

---

## AI: Bốn ý cần nắm trước

1. **Prompt template:** 4 prompt dùng lại trong `scripts/ai_prompt_template.md`: A = triage, B = nháp PoC, C = nháp fix, D = review logic nghiệp vụ.
2. **Input = finding + code thật** kèm `file:line`. Khi không đăng nhập, JSON của Semgrep thay code bằng chuỗi `"requires login"`, nên phải chép code vào lại.
3. **Nhãn tham chiếu:** Trước khi chấm AI, người gán nhãn cho cùng các finding đó (theo nhóm của NIST SP 500-297: Thật, không phải lỗi, chưa rõ, thật nhưng không đáng kể).
4. **Người kiểm cuối:** Output của AI là bản nháp. Thành viên nhóm kiểm lại với code hoặc với response thật của EShop.

<!-- Nguồn: User_Guide §2.4 bước 2, §4.4 bước 1; scripts/ai_triage/reference_labels.md -->

---

## AI, bước 1: Quét EShop với 13 ruleset Semgrep

Mục tiêu: Có finding thật để đưa cho AI (Git Bash, ở thư mục gốc repo).

```bash
OUT=admin/weekly/W05/23120061
for rs in default eslint-plugin-security expressjs insecure-transport javascript jwt nodejsscan \
          owasp-top-ten react secrets security-audit sql-injection xss; do
  MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
    semgrep scan --config p/$rs --metrics=off --json -o $OUT/semgrep_$rs.json \
    eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
done
```

Kết quả mong đợi: 13 file JSON, mỗi ruleset một file. Chạy riêng từng ruleset để thấy ruleset nào tìm ra lỗi nào.

<!-- Nguồn: User_Guide §2.4 bước 1; kết quả admin/weekly/W05/23120061/semgrep_extended_triage.md -->

---

## AI, bước 2: Tạo input cho AI

```bash
python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json \
    --out scripts/ai_triage/semgrep_13_findings_input.md
```

- Script gộp 13 file, bỏ trùng và chép code thật kèm số dòng.
- Kết quả mong đợi: Một file Markdown có **13 finding không trùng, F1 đến F13**, không có nhãn của người.
- Quy tắc: Không dán secret, token, MSSV; mỗi prompt tối đa khoảng 20 finding; lưu mọi prompt và câu trả lời gốc vào `scripts/ai_triage/`.

<!-- Nguồn: User_Guide §2.4 bước 2 và mục Rules; scripts/ai_triage/semgrep_13_findings_input.md -->

---

## AI, lần chạy đầu: Gửi Prompt A

1. Mở chat **mới** hoặc phiên Claude Code mới, để AI chỉ thấy prompt của mình.
2. Dán Prompt A (`scripts/ai_prompt_template.md` §2) với `{TOOL_NAME}` = Semgrep, rồi dán file input.
3. Prompt A hỏi cho từng finding: Nhãn, lý do trích code, vị trí, OWASP / CWE (chỉ khi chắc), độ tin cậy, **người phải kiểm gì**.
4. Quy tắc trong prompt: Chỉ dùng code được đưa; thiếu bằng chứng thì trả NEED MORE INFO và nói thiếu gì; không bịa CVE, tên file, số dòng.

Nguyên văn đã gửi: `scripts/ai_triage/promptA_sent_verbatim.txt`.

<!-- Nguồn: User_Guide §3.3; scripts/ai_prompt_template.md §2 -->

---

## AI, lần chạy đầu: Đọc câu trả lời

| ID | Finding | Nhãn của AI | Tham chiếu | Lý do |
| --- | --- | --- | --- | --- |
| F10 | `tainted-sql-string`, `server.js:144` | REAL | REAL | `req.query.search` đi thẳng vào chuỗi SQL |
| F8 | Timing attack, `server.js:103` | FALSE POSITIVE | FP | `token == null` so với `null`, không phải so secret |
| F3 | Thiếu middleware CSRF, `server.js:7` | FALSE POSITIVE | FP | Token gửi trong header `Authorization`, không nằm trong cookie |

- Khoảng **52 giây** cho 13 finding; nhãn khớp tham chiếu **11/11** finding được chấm (F5, F13 là "thật nhưng không đáng kể", không chấm).
- Cột **Human check** chính là danh sách việc mình phải làm.

<!-- Nguồn: User_Guide §3.3; scripts/ai_triage/promptA_claude_output.md; reference_labels.md -->

---

## ★ AI, nâng cao 1: Review logic nghiệp vụ (Prompt D)

Input: Yêu cầu coupon FR-09 (`eshop-sut/README.md` dòng 110–138) + các handler coupon `server.js:362–454`.

| Lỗi coupon | Semgrep | ZAP baseline | AI (Prompt D) |
| --- | --- | --- | --- |
| #39 Ngưỡng tối thiểu dùng `>` thay vì `>=` | ✗ | ✗ | ✓ |
| #40 Công thức giảm giá % sai | ✗ | ✗ | ✓ |
| #41 Không cần đăng nhập; kiểm lượt dùng theo `user_id` client gửi | ✗ | ✗ | ✓ |
| #42 Chỉ ghi lượt dùng nếu client tự gọi `/api/coupon-usage` | ✗ | ✗ | ✓ |

Khoảng **40 giây**, không có nhận định sai. Không tìm ra #38 (checkout tin tổng tiền client gửi): Handler đó không có trong input. Khi được đưa handler checkout cùng FR-08 (6/11), AI tìm ra #38 trong khoảng 27 giây.

<!-- Nguồn: User_Guide §4.4 bước 3, §5 dòng 6; scripts/ai_triage/promptD_fr09_claude_output.md -->

---

## AI, nâng cao 2: Kiểm bằng request thật

Request khai thác do AI đưa ra chỉ là giả thuyết. Gửi lại trên EShop chạy local (PowerShell, server đang chạy):

```powershell
$base = "http://localhost:3000"
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" `
  -Body '{"code":"SAVE10","total_amount":500000}'
```

Kết quả: `success: True`, `discount_amount: -4500000`, `final_amount: 5000000`. Không đăng nhập, không `user_id`: Xác nhận #40 và #41. Cùng request với `total_amount` 300000 (= mức tối thiểu): `HTTP 400`, xác nhận #39.

<!-- Nguồn: docs/audit/A06_A09_SSRF.md §1 (bảng PoC và lệnh); ảnh admin/weekly/W05/23120061/01_, 02_ -->

---

## AI, nâng cao 3: Fix AI so với fix thật (Prompt C)

Finding: SQL injection tại `server.js:144`.

| | Fix AI | Fix thật (An) |
| --- | --- | --- |
| Gốc lỗi | Bind từ khóa tìm kiếm thành tham số | Giống |
| Thông báo lỗi | Thông báo chung thay cho lỗi SQL | Giống |
| Log phía server | Không có | Có giữ |
| Fix có chạy đúng không? | "Checkpoint của PoC giờ sẽ fail": Chỉ là dự đoán, chưa chạy | Chạy trên database thật: `'iPhone'` ra 1 dòng; `' OR '1'='1` và payload UNION ra 0 dòng |

Lần chạy này AI đọc được repo, nên không dùng trong phần so sánh agent.

<!-- Nguồn: User_Guide §4.4 bước 5; scripts/ai_triage/demo_n04_promptC_sqli_output.md; scripts/poc_fix_comparison.md §3.1 -->

---

## AI: Record & Playback, Data-driven, Checkpoints

| Phần | Cách làm với AI | File |
| --- | --- | --- |
| Record & Playback | Lưu nguyên văn prompt đã gửi, gửi lại y hệt cho các agent khác | `promptA_sent_verbatim.txt` |
| Data-driven | Một template, nhiều input: 13 finding Semgrep, rồi 4 alert ZAP, không sửa Prompt A | `semgrep_13_findings_input.md`, `promptA_zap_filled.txt` |
| Checkpoints | Chấm từng câu trả lời theo nhãn tham chiếu: Mức đồng thuận, kết luận ngược, mã sai, thông tin bịa | `comparison_6_runs.md` |

<!-- Nguồn: User_Guide §4.4 bước 2; scripts/ai_triage/ (các file trên); demo_n05_promptA_zap_output.md -->

---

## AI: Cùng prompt, sáu cách chạy

| Tiêu chí (11 finding được chấm) | Claude | Claude + skill | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Đồng thuận với tham chiếu | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Kết luận ngược | 0 | 0 | 0 | 0 | 0 | 0 |
| Cặp OWASP 2025 / CWE sai | 3 | n/a | 1 | 9 | 9 | 1 |
| Bịa dòng, file hoặc CVE | 0 | 0 | 0 | 0 | 0 | 0 |

- Mọi chỗ lệch đều là NEED MORE INFO do thiếu code, không phải kết luận sai.
- Mỗi cách chạy một lần: Đây là mô tả các lần chạy này, không phải xếp hạng model.

<!-- Nguồn: User_Guide §4.4 bước 2; scripts/ai_triage/comparison_6_runs.md. Skill = Trail of Bits vulnerability-triage-brocards 0.1.3 -->

---

## Khi AI đánh lừa (1): Nói quá chắc, ghi sai mã

| Bước | Trên EShop |
| --- | --- |
| **AI nói** | Finding gọi HTTP tới localhost là "an toàn" (4/6 lần chạy, khẳng định tuyệt đối) |
| **Thực tế** | "Thật nhưng không đáng kể": Rủi ro thấp trong script test cục bộ này (`test_profile.js:6`); các môi trường khác chưa kiểm, nên chưa chứng minh được "luôn an toàn" |
| **AI nói** | Mục OWASP 2025 + CWE cho từng finding |
| **Thực tế** | Cả 5 lần chạy có ghi mã đều có ít nhất một cặp sai; với output ZAP, 2/4 cặp sai |
| **Cách phòng** | Chấm AI theo nhãn tham chiếu đã duyệt; tra từng mã trên top10.owasp.org |

<!-- Nguồn: User_Guide §5 dòng 8; scripts/ai_triage/demo_n05_promptA_zap_output.md -->

---

## Khi AI đánh lừa (2): Chỉ tốt bằng input

| Bước | Trên EShop |
| --- | --- |
| **AI nói** | NEED MORE INFO, hoặc không nói gì |
| **Thực tế** | Mọi chỗ lệch đều do thiếu code. Không lần chạy nào thấy race condition trên bộ đếm khóa đăng nhập (`server.js:35`, `:54`, `:60`, CWE-362): Input bỏ qua các dòng đó. Người phát hiện ra nhờ đọc cả hàm. Prompt D bỏ sót #38 cũng vì lý do này, và tìm ra ngay khi được thêm handler checkout |
| **Cách phòng** | Đưa nguyên hàm; coi NEED MORE INFO là "phải đi xem", không bao giờ coi là "an toàn" |

<!-- Nguồn: User_Guide §5 dòng 9, §4.4 bước 3; scripts/ai_triage/reference_labels.md §2.1 -->

---

## Video: AI triage trên EShop

Tóm tắt: <!-- TODO video link --> 2–3 dòng, viết sau khi dựng video.

Link: <!-- TODO video link -->

| Thời điểm | Đoạn | Nội dung |
| --- | --- | --- |
| <!-- TODO --> | Khái niệm | Prompt template, input, nhãn tham chiếu |
| <!-- TODO --> | Setup | Quét 13 ruleset và script tạo input |
| <!-- TODO --> | Demo đơn giản | Prompt A trên 13 finding Semgrep |
| <!-- TODO --> | Demo phức tạp | Prompt D trên luật coupon + kiểm bằng request thật |
| <!-- TODO --> | Data-driven | Cùng Prompt A trên alert ZAP |
| <!-- TODO --> | Khi AI không xử lý được | Thiếu code, ghép sai OWASP/CWE |

<!-- Link và timestamp điền CN 15/11 sau khi video lên YouTube (slides/Khung_deck.md §4) -->

---

## A05 Injection: Input biến thành code

- **Là gì:** Input không tin cậy bị hiểu như code. **SQLi:** Ô tìm kiếm ghép SQL từ chuỗi, nên input đổi được câu truy vấn. **XSS:** Chữ của người dùng được hiển thị như HTML thô, nên script chạy trong trình duyệt của nạn nhân.
- **Vi phạm:** Confidentiality và Integrity.
- **CVE thật:** CVE-2023-34362, MOVEit Transfer (SQLi, CWE-89); CVE-2024-4439, WordPress Core (stored XSS, CWE-79; NVD: CWE-80).

| EShop | Lỗi |
| --- | --- |
| #23 `server.js:144` | Tìm sản phẩm: `` `... LIKE '%${searchQuery}%'` `` |
| #24–#26 `App.jsx:27`, `Home.jsx:64, 71`, admin `App.jsx:801` | `dangerouslySetInnerHTML` với dữ liệu |

<!-- Nguồn: User_Guide §4.5.1 bước 1–2, §7.2. Paper (bước 5): Splendor, ISSTA 2023 (CORE A): taint tracking tĩnh cho stored XSS -->

---

## A05: Phát hiện thủ công

- Grep một từ khóa SQL theo sau là `${...}` trong chuỗi backtick: Chỉ ra `server.js:144`; mọi câu truy vấn khác đều dùng `?`.
- `grep -rn dangerouslySetInnerHTML frontend-web frontend-admin` ra 4 sink XSS, nhưng không phân biệt được hằng an toàn với dữ liệu.
- Sau đó xác nhận từng chỗ bằng request (các slide sau): Kết quả grep là manh mối, chưa phải lỗi.

<!-- Nguồn: User_Guide §4.5.1 bước 3; lệnh grep đầy đủ trong scripts/poc_fix_comparison.md -->

---

## A05: Tool thấy được gì

| Tool | Kết quả |
| --- | --- |
| Semgrep `p/owasp-top-ten` | 0 |
| Semgrep custom rule | SQLi, lỗi lộ thông báo và cả 4 sink XSS |
| AI (prompt template) | Gán REAL và đề xuất truy vấn tham số hóa, nhưng phải nhắc thêm lỗi lộ thông báo và đủ 4 sink |

Chi tiết custom rule: Chương Semgrep.

<!-- Nguồn: User_Guide §4.5.1 bước 4 -->

---

## A05: PoC bằng một lệnh, và cách sửa

```bash
python scripts/poc_injection.py          # backend EShop ở http://localhost:3000; Python 3, chỉ thư viện chuẩn
```

| Ca | Input | Kết quả |
| --- | --- | --- |
| SQLi-1 | `' OR '1'='1` | 1 → 5 sản phẩm: Lấy cả bảng |
| SQLi-2 | `'` | HTTP 500 + `SQLITE_ERROR`: Lộ thông báo lỗi SQL |
| SQLi-3 | `UNION SELECT ... FROM users` | **Mật khẩu dạng rõ, có cả của admin** |
| XSS-1 | Tên `<img src=x onerror=...>` | Được lưu và trả về nguyên văn, không escape |

Kết quả: `Total: 5/5 checkpoints passed`.
**Cách sửa:** `LIKE '%' || ? || '%'` với giá trị bind (0 dòng với các payload) + thông báo lỗi chung; hiển thị tên như chữ thường. **Fix của AI:** Đúng hướng, nhưng hay quên lỗi lộ thông báo hoặc viết `LIKE '%?%'`, kiểu này không bao giờ bind.

<!-- Nguồn: User_Guide §4.5.1 bước 6; scripts/poc_fix_comparison.md §2, §3.1; admin/weekly/W05/23120017/poc_output.txt -->

---

## A10 Mishandling of Exceptional Conditions: Khi lỗi bị lộ hoặc làm dở

- **Là gì:** App phản ứng với lỗi theo cách làm lộ thông tin hoặc để dữ liệu thay đổi dở dang. **Vi phạm:** Confidentiality, Integrity. Nhóm điểm yếu: CWE-209 (lộ thông báo lỗi), CWE-754.

| EShop | Tìm ra bằng |
| --- | --- |
| #59 Lỗi SQL gửi cho client (`server.js:149`), rồi hiển thị như HTML (`Home.jsx:71`) | Semgrep custom rule `eshop-sql-error-leak`; PoC SQLi-2 |
| #60 Import CSV không có `BEGIN / ROLLBACK` | Đọc code |
| #61 Callback bỏ qua `err` (14 chỗ trong `server.js`) | grep + đọc code |

<!-- Nguồn: User_Guide §4.5.3 bước 1–3 -->

---

## A10: Tool thấy được gì, và cách sửa

- `p/owasp-top-ten` không báo lỗi A10 nào. AI gán lỗi lộ thông báo là REAL và các chỗ bỏ qua `err` là NEED MORE INFO: Chưa có reproducer thì chưa chứng minh được tác động bảo mật.
- **Cách sửa:** Log lỗi ở server, gửi thông báo chung; bọc import trong transaction; xử lý `err` trước khi dùng kết quả.
- **Không phải bất thường nào cũng là lỗi:** #62 (`200 {}` khi sản phẩm không tồn tại) là lỗi API, chưa phải lỗ hổng được xác nhận.

<!-- Nguồn: User_Guide §4.5.3. Paper (bước 5): lỗi xử lý exception trong chương trình C++, ICSE 2023 (CORE A*); không có code; An đề xuất thay bằng ESSS (USENIX Security 2024, có code), chưa chốt -->

---

## A01 Broken Access Control: Làm việc không được phép

- **Là gì:** Server để người gọi dùng chức năng của vai trò khác (BFLA), đụng vào đối tượng của người khác (BOLA) hoặc đặt một trường không được phép (BOPLA). **Vi phạm:** Authorization, kèm Confidentiality và Integrity.
- **CVE thật:** CVE-2025-29927, Next.js: Một header được chế sẵn bỏ qua middleware kiểm quyền (CWE-285), cùng gốc lỗi với #1.

| # | Loại | EShop (`server.js`) |
| --- | --- | --- |
| 1 | BFLA | Route admin kiểm token, không bao giờ kiểm `role` (`:100–110`) |
| 2 | BFLA | Tạo, sửa, xóa sản phẩm không cần đăng nhập (`:167, 179, 191`) |
| 3 | BOLA | Đơn hàng nào cũng đọc được theo id, không đăng nhập, không kiểm chủ (`:344–349`) |
| 4 | BOPLA | Cập nhật hồ sơ nhận `role` từ body (`:118–129`) |
| 5 | BOPLA | Đăng nhập và `/api/users/me` trả cả cột `password` (`:52, 112–115`) |

<!-- Nguồn: User_Guide §4.5.2 bảng và bước 1–2. Paper (bước 5): BACScan, CCS 2025; BolaRay, CCS 2024; mass assignment trong REST API, ICSE 2023 -->

---

## A01: Phát hiện thủ công

1. **Liệt kê mọi route và middleware của nó**, rồi hỏi "ai được gọi route này?":

```bash
grep -nE '^app\.(get|post|put|delete)' eshop-sut/backend/server.js
```

Route không có `authenticateToken` (#2, #3) và route admin chỉ có `authenticateToken` (#1) lộ ra ngay; `role` trong `req.body` (#4) và `SELECT *` trên `users` (#5) cũng vậy.

2. **Gửi lại từng request với danh tính sai:** Đăng nhập `test@eshop.com`, chép token, gọi các route admin, đơn hàng, hồ sơ bằng token đó, không token, id của người khác, thêm trường `role`:

```bash
curl -H "Authorization: Bearer $USER_TOKEN" localhost:3000/api/admin/users    # -> 200, cả danh sách user
```

<!-- Bằng tool: ZAP baseline 0/5; ZAP Automation Framework có checkpoint 5/5 (chương ZAP). Nguồn: User_Guide §4.5.2 bước 3–4 -->

---

## A01: PoC trên EShop

`scripts/zap/run_a01.sh` (database được tạo lại trước và sau khi chạy):

| # | Request (danh tính) | Câu trả lời an toàn | Trước | Sau khi sửa |
| --- | --- | --- | --- | --- |
| 1 | Danh sách user và đơn hàng của admin (token user) | 403 | **200** | 403 |
| 2 | Tạo sản phẩm (không token) | 401 | **200** | 401 |
| 3 | Đơn 1–10 từ CSV (token user) | 404 với đơn của người khác | **Đọc được 4/10** | 0/10 |
| 4 | `"role":"admin"` khi cập nhật hồ sơ | 400 | **200**, role thành admin | 400 |
| 5 | `GET /api/users/me` | không có `password` | **Alert High** | không có alert |

<!-- Nguồn: User_Guide §4.5.2 bước 6 -->

---

## A01: Cách sửa, và những gì chưa sửa

`scripts/zap/fix_a01.patch` (51 dòng thay đổi trong `server.js`):

- **#1, #2:** Middleware `requireAdmin` (`role !== "admin"` → 403) trên cả 10 route admin và danh mục, và 3 route ghi sản phẩm.
- **#3:** Đơn hàng cần đăng nhập và truy vấn bằng `WHERE id = ? AND user_id = ?`: Đơn của người khác trả 404.
- **#4:** Từ chối mọi body có `role` (400). **#5:** Liệt kê cột thay cho `SELECT *`.

Soạn cùng AI, chỉ chấp nhận khi lần chạy "sau" qua mọi checkpoint. **Còn mở:** `requireAdmin` tin role trong JWT, chỉ an toàn khi bỏ khóa JWT viết cứng; mật khẩu vẫn lưu dạng rõ (A04, phần của nhóm T09 kia).

<!-- Nguồn: User_Guide §4.5.2 bước 6 (danh sách sửa, ghi chú của người duyệt) -->

---

## A06 Insecure Design: Code chạy đúng, thiết kế sai

- **Là gì:** Người dùng phá được quy tắc nghiệp vụ, vì server lấy từ client một giá trị lẽ ra server phải tự tính, hoặc không ép buộc một quy tắc (ai, khi nào, bao nhiêu lần).
- **Vi phạm:** Integrity (giá, đơn hàng, giảm giá) và Authorization (quy tắc nghiệp vụ).
- **CVE thật:** CVE-2025-6025, plugin tip của WooCommerce: Không kiểm ở server, nên tip âm biến thành giảm giá, tới mức đơn miễn phí (CWE-602).

| EShop (`server.js`) | Lỗi | Quy tắc bị phá |
| --- | --- | --- |
| #38 `:299, :303` | Checkout lưu tổng tiền do client gửi | FR-08 |
| #39–#42 `:362–454` | Coupon: `>` thay vì `>=`, công thức % sai, không cần đăng nhập, client tự ghi lượt dùng | FR-09 |
| #43 `:504–507`, #44 `:329` | Admin tự xóa tài khoản mình; hủy đơn đang giao | Quy tắc nghiệp vụ, FR-10 |

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.1, §1.2 (NVD, kiểm 23/10/2026) -->

---

## A06: Phát hiện thủ công

Đây là cách đã tìm ra #38–#44:
1. Đối chiếu spec với code: Với mỗi quy tắc trong yêu cầu, tìm dòng code phía server ép buộc nó.
2. Tìm giá trị server lẽ ra phải tự tính: Grep các handler tìm trường `req.body.` như `total_amount`, `user_id`, `status`.
3. Sửa request (curl, ZAP Request Editor): Đổi `total_amount`, gửi giá trị biên (đúng bằng `min_order_amount`), bỏ `user_id`, bỏ qua một bước (không gọi `/api/coupon-usage`), hoặc đổi trạng thái sai lúc (hủy đơn đang `shipping`).

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.3 -->

---

## A06: Tool thấy được gì


| Tool | Kết quả trên các dòng A06 | Vì sao |
| --- | --- | --- |
| Semgrep, 13 ruleset | 0 finding | Rule so mẫu code, không biết yêu cầu nghiệp vụ |
| ZAP baseline | 0 alert liên quan | Chỉ GET, không đăng nhập: Chưa từng gửi request checkout hay coupon |
| AI, Prompt D | Đủ 7 lỗi (#38–#44), mỗi yêu cầu một lượt: FR-08, FR-09, FR-10, FR-19 | AI đọc yêu cầu đặt cạnh code. #44 được một comment trong code nói sẵn quy tắc |

**Ghép cặp:** AI liệt kê quy tắc bị vi phạm kèm request khai thác cụ thể; người gửi lại từng request trên EShop rồi mới tính là lỗi.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.3, §1.4. Paper (bước 5): YuraScanner, NDSS 2025 (CORE A*), dùng LLM đi tới các luồng nhiều bước nhưng chỉ test XSS, không test logic -->

---

## A06: PoC trên EShop và cách sửa

PoC #38 (PowerShell, server đang chạy, tài khoản demo công khai trong `database.js:93`):

```powershell
$base = "http://localhost:3000"
$login = Invoke-RestMethod -Method Post -Uri "$base/api/login" -ContentType "application/json" `
  -Body '{"email":"test@eshop.com","password":"Test1234!"}'
$h = @{ Authorization = "Bearer $($login.token)" }
Invoke-RestMethod -Method Post -Uri "$base/api/checkout" -ContentType "application/json" -Headers $h `
  -Body '{"total_amount":1,"shipping_address":"test"}'
Invoke-RestMethod -Uri "$base/api/orders/my-orders" -Headers $h | Format-Table id, total_amount, status
```

Kết quả: `Checkout successful`, rồi đơn 1 được lưu với `total_amount 1`. #39–#41 xác nhận cùng cách (chương AI). #42–#44 chưa chạy.
**Cách sửa:** Client chỉ gửi mã sản phẩm, số lượng và mã coupon; server lấy giá từ database, kiểm mọi quy tắc coupon theo người đang đăng nhập và ghi lượt dùng trong một bước nguyên tử.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.6; ảnh admin/weekly/W05/23120061/03_, 04_ -->

---

## A09 Logging & Alerting: Không tool nào báo "thiếu code"

- **Là gì:** Đăng nhập sai, bị từ chối truy cập, admin thay đổi dữ liệu mà không để lại dấu vết, nên tấn công không ai biết. **Vi phạm:** Non-repudiation.
- **CVE thật:** CVE-2022-30305, Fortinet FortiSandbox và FortiDeceptor: Có thể thử mật khẩu sai liên tục mà không có dòng log nào (CWE-778 theo Fortinet, CWE-307 theo NVD).
- **Tool:** Semgrep báo code đang có, ZAP chỉ thấy HTTP: Không tool nào nói được "chỗ này thiếu log".
- **AI (review log):** Tự liệt kê 10 sự kiện bảo mật ở đăng nhập, kiểm token, admin xóa user; cả 10 đều "không log" theo code được đưa, và AI ghi rõ không loại trừ được log bên ngoài.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §2.1, §2.2, §2.4 -->

---

## A09: Kiểm thủ công

1. Liệt kê các sự kiện phải log: Đăng nhập sai và đúng, bị từ chối truy cập, admin thay đổi dữ liệu.
2. Tìm từng handler và xem có lệnh log không:

```bash
grep -n "console\.\|logger" eshop-sut/backend/server.js
# 571:  console.log(`Server is running on http://localhost:${PORT}`);
```

3. Kích hoạt từng sự kiện rồi xem output của server: Trong lúc chạy PoC A06 (request coupon, một lần đăng nhập, một lần checkout), console chỉ có 3 dòng khởi động.

**Giới hạn:** Code của EShop không log sự kiện bảo mật nào; log bên ngoài app (proxy, hosting) chưa kiểm.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §2 (chạy lại grep 6/11/2026, cùng kết quả). Paper (bước 5): SCLogger, FSE 2024 (CORE A*), logging nói chung, không riêng sự kiện bảo mật -->

---

## SSRF: Trên EShop chỉ có lý thuyết, và vì sao biết vậy

- **Là gì:** Server tải một URL do người dùng điều khiển, nên kẻ tấn công với tới dịch vụ nội bộ. CWE-918, thuộc A01 trong OWASP Top 10 2025. **Vi phạm:** Confidentiality.
- **CVE thật:** CVE-2025-57822, Next.js: Chuyển tiếp header do người dùng gửi qua `next()` có thể dẫn tới SSRF.
- **Thủ công:** Tìm mọi request gọi ra ngoài, rồi lần xem URL có lấy từ request của người dùng không.

```bash
grep -rnE "http\.request|https\.request|axios|fetch\(|\bgot\b|request\(" eshop-sut/backend \
  --include=*.js --exclude-dir=node_modules
# Chỉ có backend/test_profile.js: script test chạy tay, gọi URL cố định http://localhost
```

- **Failure mode:** "Không có finding" có thể là "không có sink" hoặc "tool không thấy sink". Ở đây là không có sink, và chỉ lệnh grep chứng minh được điều đó.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §3 (chạy lại grep 6/11/2026, cùng kết quả). Paper (bước 5): SSRF vs. Developers, USENIX Security 2024 (A*); Artemis, OOPSLA 2025 (A, có LLM hỗ trợ) -->

---

## ★ A06, A09, SSRF: Ai tìm ra lỗi nào?

| Finding | Thủ công | Semgrep | ZAP baseline | AI |
| --- | --- | --- | --- | --- |
| #38 Checkout tin tổng tiền client gửi | ✓ | ✗ | ✗ | ✓ Prompt D, FR-08 |
| #39–#42 Quy tắc coupon | ✓ | ✗ | ✗ | ✓ Prompt D, FR-09 |
| #43, #44 Tự xóa tài khoản, hủy đơn đang giao | ✓ đọc code | ✗ | ✗ | ✓ FR-19, FR-10 (#44 có comment gợi ý) |
| #58 A09 không log | ✓ grep | ✗ | ✗ (không thấy log) | ✓ review log |
| SSRF | ✓ grep: không có sink | n/a | n/a | n/a |

Rút ra: Tool quét im lặng; AI tìm ra khi có đúng yêu cầu và handler, người vẫn phải kiểm từng kết quả.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.4, §1.7, §2.4, §3.4; lượt AI 23/10 (promptD_fr09) và 6/11 (promptD_fr08, promptD_fr10, promptD_fr19, promptE_a09) trong scripts/ai_triage/ -->

---

## ★ Ba tool, Nhóm A: Ai tìm ra lỗi nào?

| Lỗi | Thủ công | Semgrep (ruleset → custom) | ZAP (baseline → checkpoint) | AI |
| --- | --- | --- | --- | --- |
| A05 SQLi, 4 sink XSS | ✓ | ✗ → ✓ | ✗ (passive, không gửi tấn công) | ✓ |
| A10 Lộ thông báo lỗi SQL | ✓ | ✗ → ✓ | ✗ | ✓ |
| A01 #1–#5 | ✓ | ✗ | ✗ → ✓ 5/5 | ✓ |
| A06 #38–#44 | ✓ | ✗ | ✗ | ✓ khi có yêu cầu + handler |
| A09 Không log sự kiện bảo mật | ✓ grep | ✗ | ✗ | ✓ review log |

<!-- Nguồn: User_Guide §4.5, §5; slide audit của từng mảng; dòng AI của A01 lấy từ §4.5.2 bước 4 (Claude giải thích lỗ hổng của baseline và soạn plan; đã kiểm bằng cách chạy ZAP) -->

---

## Mỗi tool đánh lừa ra sao, và cách phòng

| Tool | Đánh lừa ra sao trên EShop | Cách phòng |
| --- | --- | --- |
| Semgrep | Tên ruleset không phải độ phủ; 13 finding chỉ có 3 gốc lỗi | Nhiều ruleset + custom rule; gộp theo gốc lỗi |
| ZAP | Baseline sạch trong khi 5 lỗi phân quyền khai thác được | Checkpoint với danh tính thứ hai và đối chứng dương |
| AI | Nhãn nghe rất chắc, ghi sai mã OWASP/CWE, không thấy code không được đưa | Nhãn tham chiếu đã duyệt; đưa nguyên handler; gửi lại request của AI |

<!-- Nguồn: User_Guide §5 -->

---

## ★ Activity: False-Positive Triage Sprint

<!-- TODO activity: link + QR sau khi làm xong activity (M5, quyết định 6/11: web hoặc quiz) -->

Quét mã QR hoặc mở link. Gán nhãn REAL, FALSE POSITIVE hoặc NEED MORE INFO cho từng thẻ, kèm lý do một dòng; làm theo thứ tự ưu tiên. Luật chơi và đáp án có sẵn trên trang.

Bản in dự phòng: `activity/Activity_Worksheet.md`.

---

## ★ Tổng kết

1. **Mỗi tool chỉ thấy một phần lỗi.** SAST đọc code, DAST gọi app đang chạy, không cái nào biết quy tắc nghiệp vụ: Hãy đặt yêu cầu cạnh code mà đọc.
2. **Triage, không phải quét, mới là phần tốn công.** 13 finding chỉ có 3 gốc lỗi; một report sạch có thể giấu 5 lỗi khai thác được.
3. **AI nhanh, nhưng mọi kết luận đều phải kiểm thật.** Đưa cho AI yêu cầu và nguyên handler, rồi gửi lại request của nó trên app đang chạy.

**Câu hỏi?**

<!-- Nguồn: User_Guide §1.1, §4.4, §5 -->

---

## Tài liệu tham khảo, video và nhóm

- **Video:** Playlist <!-- TODO video link -->, mỗi tool một video + video tổng quan; danh sách trong `demo/Demo_Videos.md`.
- **Chuẩn và dữ liệu:** OWASP Top 10:2025; NIST SP 500-297; NVD cho mọi CVE; paper trong User_Guide §7.1 (CORE A hoặc A\*).
- **Repo:** <https://github.com/angquoc/eshop-security-t09-group05> (User_Guide, scripts, audit, prompt AI và câu trả lời gốc).
- **Khai báo AI:** Có dùng Claude, ChatGPT và Gemini; mọi output đều được thành viên nhóm kiểm lại (User_Guide Phụ lục A; AI Usage Declaration hằng tuần).
- **Nhóm:** Trần Thanh An (Semgrep, A05, A10), Hồ Thùy Hương (ZAP, A01, video), Nguyễn Thị Ánh Ngọc (AI, A06, A09, SSRF, điều phối). Đóng góp: User_Guide Phụ lục B.

<!-- Nguồn: User_Guide §7, Phụ lục A, B -->
