---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#1E333F"
---

<!-- Sinh bằng archive/slides/deck/build.js từ archive/slides/deck/content.js. Không sửa ở đây. -->
**T09 SECURITY TESTING (SAST / DAST)**

# Kiểm thử bảo mật EShop

### Semgrep, OWASP ZAP và AI

Group05: Trần Thanh An, Hồ Thùy Hương, Nguyễn Thị Ánh Ngọc

CS423/CSC13003 Kiểm thử phần mềm (AI-First 2026)


<!-- Hệ thống được kiểm thử: EShop, commit 85af3ba (backend Node + Express + SQLite, hai frontend React). Repo: https://github.com/angquoc/eshop-security-t09-group05. Hướng dẫn đầy đủ: report/User_Guide.md. -->

---
**MỞ ĐẦU | OWASP TOP 10:2025**

## OWASP Top 10:2025: Nhóm phụ trách năm mục

- **A01 Broken Access Control** (Group05)
- A02 Security Misconfiguration
- A03 Software Supply Chain Failures
- A04 Cryptographic Failures
- **A05 Injection** (Group05)
- **A06 Insecure Design** (Group05)
- A07 Authentication Failures
- A08 Software or Data Integrity Failures
- **A09 Security Logging and Alerting Failures** (Group05)
- **A10 Mishandling of Exceptional Conditions** (Group05)

*Từ bản 2025, SSRF nằm trong A01. Nhóm kiểm riêng cả mục này.*

<!-- Tên các mục kiểm trên https://top10.owasp.org/2025 (06/11/2026). Nhóm T09 kia phụ trách A02, A03, A04, A07, A08 (chia việc chốt ngày 06/10/2026). -->

---
**MỞ ĐẦU | NỘI DUNG**

## Bài trình bày gồm sáu phần

1. **Kiến thức chung**: Mục tiêu, sáu nguyên lý, bốn hướng tiếp cận
2. **Semgrep**: SAST: Đọc mã nguồn
3. **OWASP ZAP**: DAST: Gửi request tới app đang chạy
4. **AI**: Phân loại kết quả của tool, đọc quy tắc nghiệp vụ
5. **Lỗ hổng**: A01, A05, A06, A09, A10 và SSRF trên EShop
6. **Tổng kết**: Ai tìm ra lỗi nào, activity, hỏi đáp

<!-- Phạm vi của nhóm (hai nhóm T09 chia các mục OWASP ngày 06/10/2026): A01, A05, A06, A09, A10 và SSRF. Mỗi chương tool đi cùng một đường: Thấy được gì, cài và chạy lần đầu, kết quả thật, tính năng nâng cao, và tool đã đánh lừa nhóm ra sao. Nguồn: slides/Khung_deck.md. -->

---
**PHẦN 1**

## 1. Kiến thức chung

*Tìm ra lỗ hổng trước kẻ tấn công*


<!-- Dự phòng cho phần lý thuyết chung (nhóm T09 kia trình bày). Nguồn: User_Guide §1; bài giảng S11.1. -->

---
**KIẾN THỨC CHUNG | MỤC TIÊU**

## Kiểm thử bảo mật: Tìm lỗi trước kẻ tấn công

1. **Tài sản**: Dữ liệu và chức năng cần bảo vệ
2. **Mối đe dọa**: Ai muốn tấn công, và bằng cách nào
3. **Điểm yếu**: Chỗ mà tấn công có thể thành công
4. **Rủi ro**: Nghiêm trọng ra sao nếu bị khai thác
5. **Sửa**: Sửa gốc lỗi, rồi kiểm lại

*Tìm ra chỉ là nửa dễ. Phân loại và chứng minh từng kết quả mới tốn công.*

<!-- Kiểm thử bảo mật là kiểm thử phi chức năng nhằm phát hiện lỗ hổng, mối đe dọa và rủi ro. Mục tiêu: Xác định tài sản, mối đe dọa và điểm yếu nhắm vào chúng, mức rủi ro, rồi thúc đẩy việc sửa. Nguồn: User_Guide §1.1; bài giảng S11.1. -->

---
**KIẾN THỨC CHUNG | NGUYÊN LÝ**

## Sáu nguyên lý mà kiểm thử bảo mật bảo vệ

1. **Confidentiality**: Chỉ người được phép mới xem được dữ liệu
2. **Integrity**: Người không có quyền không sửa được dữ liệu
3. **Authentication**: Xác minh đúng ai đang truy cập
4. **Authorization**: Mỗi vai trò chỉ làm được việc của mình
5. **Availability**: Hệ thống có sẵn khi cần dùng
6. **Non-repudiation**: Không chối được hành động đã làm

<!-- Mỗi lỗi trong phạm vi của nhóm phá ít nhất một nguyên lý; slide từng lỗ hổng ghi rõ nguyên lý nào. Ví dụ trên EShop (đã kiểm trong code) ở User_Guide §1.2: Đọc được mọi đơn hàng không cần đăng nhập (confidentiality), checkout lưu tổng tiền client gửi (integrity), khóa JWT viết cứng (authentication), không route nào kiểm role (authorization), không log sự kiện bảo mật (non-repudiation). -->

---
**KIẾN THỨC CHUNG | HƯỚNG TIẾP CẬN**

## Bốn hướng kiểm thử, mỗi hướng một điểm mù

1. **SAST**: Đọc mã nguồn khi chưa chạy. **Điểm mù:** Quy tắc nghiệp vụ. **Tool:** Semgrep
2. **DAST**: Gửi request tới app đang chạy. **Điểm mù:** Trang không đi tới được. **Tool:** OWASP ZAP
3. **IAST**: Theo dõi từ bên trong app đang chạy. **Điểm mù:** Code không được chạy tới. **Chỉ giới thiệu**
4. **SCA**: Kiểm thư viện bên thứ ba và CVE đã biết. **Điểm mù:** Lỗi trong code tự viết. **Chỉ giới thiệu**

*AI không thay các hướng này: AI đọc kết quả của chúng, và cũng phải được kiểm lại.*

<!-- Ví dụ SCA: npm audit. Các lỗi trong phạm vi của nhóm đều nằm trong code của EShop, nên SCA không phải nguồn tìm ra chúng. Nguồn: User_Guide §1.3, §1.4; bài giảng S11.1. -->

---
**KIẾN THỨC CHUNG | TRIAGE**

## Ba nhãn cho mỗi kết quả của tool

**REAL**
- Lỗi có thật trong code
- Chứng minh bằng PoC rồi sửa

**FALSE POSITIVE**
- Tool báo nhầm: Code không có lỗi đó
- Ghi lý do, không sửa

**NEED MORE INFO**
- Chưa đủ bằng chứng để kết luận
- Ghi rõ thiếu gì, rồi đi xem tiếp


<!-- Triage = quyết định mỗi finding mang nhãn nào, kèm lý do trích code. Nhãn tham chiếu của nhóm theo các nhóm của NIST SP 500-297 (thật, không phải lỗi, chưa rõ, thật nhưng không đáng kể). Ba nhãn này dùng cho cả prompt AI và activity trên lớp. Nguồn: User_Guide §1.1, §4.4; scripts/ai_triage/reference_labels.md. -->

---
**PHẦN 2**

## 2. Semgrep

*SAST: Đọc code mà không cần chạy app*


<!-- Nguồn của cả chương: User_Guide §2.2, §3.1, §4.1, §4.2, §5; scripts/semgrep_eshop_rules.yaml; scripts/tests/. -->

---
**SEMGREP | LÀ GÌ**

## Giỏi tìm mẫu code, mù với quy tắc nghiệp vụ

**Thấy được**
- Mẫu code nguy hiểm: SQL ghép từ chuỗi, HTML không an toàn, mật khẩu viết trong code
- Đúng file và dòng của từng chỗ lỗi
- Cả codebase mà không cần chạy app, ở mỗi lần commit

**Không thấy**
- Quy tắc nghiệp vụ, ví dụ "server phải tự tính tổng tiền"
- Code bị thiếu, ví dụ không ghi log, không kiểm quyền
- Lỗi mà chưa rule nào mô tả


<!-- Semgrep là phân tích tĩnh (SAST): đọc mã nguồn mà không chạy app, báo những đoạn code khớp một rule. Rule là một mẫu so trên cây cú pháp của code kèm thông báo; ruleset là nhóm rule có tên trong registry của Semgrep (ví dụ p/owasp-top-ten). Mỗi chỗ khớp là một finding: rule id, file:dòng, đoạn code khớp. Tốc độ: Qua Docker Desktop trên Windows, một lần quét EShop mất 2,5 đến 3 phút (13/11/2026), nên đừng hứa vài giây. Nguồn: User_Guide §1.3, §2.2, §3.1. -->

---
**SEMGREP | LÀM THỬ**

## Ba bước: Cài, quét, đọc kết quả

1. **Cài**: `docker run --rm semgrep/semgrep:1.180.0 semgrep --version`. Dùng Docker image, ghim một phiên bản
2. **Quét**: `semgrep scan --config p/owasp-top-ten eshop-sut/backend ...`. Chạy một ruleset trên các thư mục mã nguồn
3. **Đọc**: `rule id file:line matched code`. Mở đúng dòng đó trong code rồi mới tin

<!-- Lệnh quét đầy đủ (Git Bash, thư mục gốc repo): MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin. MSYS_NO_PATHCONV và pwd -W để Git Bash không tự đổi đường dẫn. Ghim phiên bản để cả nhóm ra cùng kết quả. Lỗi 'failed to connect to the docker API': mở Docker Desktop. Không có Docker: python -m pip install semgrep. Nguồn: User_Guide §2.2, §3.1, §6. -->

---
**SEMGREP | KẾT QUẢ THẬT**

## Ruleset OWASP chỉ báo một khóa viết cứng

![Mỗi finding: rule, file, dòng, code](../../slides/deck/img/semgrep_owasp_finding.png)

![Đọc hết mọi file. Không báo SQL injection, không báo XSS](../../slides/deck/img/semgrep_owasp_summary.png)


<!-- Cắt từ ảnh chụp thật admin/weekly/W04/23120017/02_semgrep_scan_summary.png (16/10/2026). Cả 3 finding đều là hardcoded-jwt-secret (server.js:51, :105, test_profile.js:4), cùng một gốc lỗi. Không lỗi nào trong 7 lỗi A05/A10 được báo dù parsed lines ~100%: '0 finding' không có nghĩa là '0 lỗi'. Nguồn: User_Guide §3.1. -->

---
**SEMGREP | TỰ VIẾT RULE**

## Tự viết rule: bắt được lỗi mà ruleset bỏ sót

```text
│ 20 Code Findings │

   ❯❯❱ scripts.eshop-sqli-template-string
          144┆ const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
   ...
   ❯❯❱ scripts.eshop-xss-dangerously-set-innerhtml
          801┆   dangerouslySetInnerHTML={{
```

- **1** Lỗi SQL injection
- **4** Chỗ in HTML không an toàn (XSS)
- **15** Chỗ lộ thông báo lỗi SQL

<!-- Trích từ output đã lưu admin/weekly/W05/23120017/semgrep_custom_rules.txt (dòng 4, 22, 28, 59, 67; bỏ qua các finding khác). Rule trong scripts/semgrep_eshop_rules.yaml: eshop-sqli-template-string (server.js:144), eshop-xss-dangerously-set-innerhtml (App.jsx:27, Home.jsx:64, 71, admin App.jsx:801; loại hằng bằng pattern-not, việc grep không làm được), eshop-sql-error-leak (15 chỗ). Ruleset công khai tìm ra 0 lỗi trong số này. Hai lỗi vẫn phải đọc code: import CSV không transaction, bỏ qua lỗi. Semgrep in element JSX từ dòng đầu của nó (799, 68); sink nằm ở dòng 801, 71. Kiểm rule kiểu data-driven: semgrep --test trên các dòng có nhãn, 2/2 và 1/1 passed (mỗi lệnh chạy một file). Checkpoint: Thêm --error thì lệnh quét trả exit code 1 khi có rule khớp, nên CI chặn merge. Nguồn: User_Guide §4.1, §4.2; scripts/tests/. -->

---
**SEMGREP | FAILURE MODES**

## Khi nào kết quả Semgrep dễ gây hiểu lầm

**Tên ruleset không nói lên độ phủ**
- Ruleset OWASP tìm ra 0 trong 7 lỗi A05/A10
- Chỉ ruleset Express tìm ra lỗi SQL injection
- **Cách phòng:** Chạy nhiều ruleset, tự viết rule

**Số finding không phải số lỗi**
- 9 finding thật chỉ từ 3 lỗi; 7 cùng một khóa
- Một rule báo khóa ở sai dòng
- **Cách phòng:** Gộp theo gốc lỗi, mở code kiểm

**Báo nhầm vì thiếu ngữ cảnh**
- Báo CSRF, nhưng token gửi trong header
- Báo timing attack ở `token == null`
- **Cách phòng:** Kiểm điều kiện của kiểu tấn công


<!-- Cả ba lấy từ User_Guide §5 (Failure Modes): trái = dòng 1 và 3 (p/owasp-top-ten ra 0/7 lỗi A05/A10 trong phạm vi dù file sink được parse ~100%; server.js:144 chỉ p/expressjs tìm ra; không ruleset nào trong 13 báo 4 chỗ dangerouslySetInnerHTML); giữa = dòng 4 (13 finding: 9 thật nhưng chỉ 3 gốc lỗi, 7 cùng khóa JWT viết cứng; một rule báo khóa ở server.js:5–66 trong khi khóa ở dòng 9); phải = dòng 5 (rule CSRF dù token gửi trong header Authorization, server.js:7; rule timing attack ở token == null, server.js:103). Dòng 6 và 7 (im lặng với logic nghiệp vụ, không báo code bị thiếu) cũng đúng với Semgrep: xem slide A06, A09 và bảng tổng kết. -->

---
**PHẦN 3**

## 3. OWASP ZAP

*DAST: Gửi request tới app đang chạy*


<!-- Nguồn của cả chương: User_Guide §2.3, §3.2, §4.3, §4.5.2, §5, §6; scripts/zap/. -->

---
**OWASP ZAP | LÀ GÌ**

## Thấy response thật, không biết ai được làm gì

**Thấy được**
- Response thật: Header, cookie, CORS, trang lỗi
- Gửi lại request với vai khách, user, admin
- Chạy lại nhiều lần như một bộ test hồi quy

**Không thấy**
- Trang spider không đi tới, ví dụ phải đăng nhập
- Lỗi phân quyền, nếu không được cho biết câu trả lời đúng
- Bất cứ gì khi app không chạy


<!-- ZAP đứng giữa client và app đang chạy như một HTTP proxy: Tìm URL (spider; app React một trang cần AJAX spider), kiểm response (passive scan, chạy ở đâu cũng an toàn), có thể gửi payload tấn công (active scan), và báo alert (rule id, mức rủi ro, CWE, URL, evidence: luôn mở evidence ra xem). Automation Framework chạy một plan YAML gồm các job, không cần giao diện. ZAP không đọc mã nguồn. Nguồn: User_Guide §1.3, §2.3. -->

---
**OWASP ZAP | LÀM THỬ**

## Ba bước: Cài, quét baseline, đọc report

1. **Cài**: `docker pull ghcr.io/zaproxy/zaproxy:stable`. Image có sẵn mọi add-on cần dùng
2. **Quét**: `zap-baseline.py -t http://localhost:3000/api/products -I`. Spider + passive scan, không tấn công
3. **Đọc**: `risk level alert name evidence`. Mở evidence ra xem rồi mới tin

<!-- Lệnh đầy đủ (Git Bash, backend đang chạy): docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://localhost:3000/api/products -I -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md. Web shop: -t http://localhost:5173 -j (AJAX spider). -I: Exit code 0 khi chỉ có cảnh báo. Lệnh ZAP mới chạy trên Linux. Windows (Git Bash, chưa chạy thử): Thêm MSYS_NO_PATHCONV=1 và mount "$(pwd -W)" thay cho "$PWD"; Docker Desktop mặc định không cho --network host gọi tới localhost, nên dùng host.docker.internal. Kiểm phiên bản: zap.sh -cmd -version → 2.17.0. Target API là /api/products vì backend không có route ở /. Cho live demo: ZAP Desktop (Java 17+), Quick Start → Manual Explore, mọi request hiện trong tab History. Nguồn: User_Guide §2.3, §3.2, §6. -->

---
**OWASP ZAP | KẾT QUẢ THẬT**

## Baseline chỉ báo header, bỏ sót lỗi phân quyền

![Web shop: 10 loại alert, không có High, không loại nào về phân quyền](../../slides/deck/img/zap_web_alerts.png)

![API: 6 loại alert, đều nói về header HTTP](../../slides/deck/img/zap_api_alerts.png)


<!-- Cắt từ report thật report/img/zap/03_zap_report_web.png và 04_zap_report_api.png (ZAP 2.17.0, 15/10/2026). Tóm tắt web: High 0, Medium 2, Low 4, Informational 4; API: High 0, Medium 2, Low 3, Informational 1. True positive đã kiểm bằng curl -I: Access-Control-Allow-Origin: *, X-Powered-By: Express, thiếu các header bảo mật. Baseline web (:5173): 45 URL, 9 WARN, Medium vì chưa đặt CSP và header chống clickjacking. False positive (3/16): ?token= trong WebSocket hot-reload của Vite, "suspicious comments" và "timestamp" trong node_modules. Bỏ sót: Cả 5 lỗi phân quyền; spider API chỉ tới được /, /api, /api/products. Nguồn: User_Guide §3.2; admin/weekly/W04/23120046/zap_triage.md. -->

---
**OWASP ZAP | CHECKPOINT**

## Checkpoint: Ghi sẵn câu trả lời an toàn

**Plan (YAML): User thường xin danh sách user của admin**

```text
- name: STT1 admin users list with user token
  url: http://localhost:3000/api/admin/users
  method: GET
  headers:
    - "Authorization:Bearer ${USER_TOKEN}"
  responseCode: 403
```

![Trên EShop: Mong đợi 403, nhận về 200](../../slides/deck/img/zap_a01_checkpoint_one.png)


<!-- Một lệnh khi backend đang chạy, ở thư mục gốc repo: scripts/zap/run_a01.sh eshop-sut /tmp/zap_run (tham số thứ hai để output không ghi vào scripts/zap/out/, nơi lưu sẵn lần chạy trước và sau khi sửa). Cần bash, curl, python3, node và Docker; mới chạy trên Linux, và plan ghi cứng localhost (với Docker Desktop xem slide cài đặt). Script tạo lại database, đăng nhập admin và test, tạo các đơn hàng test, chạy plan scripts/zap/a01_access_control.yaml, in tóm tắt rồi tạo lại database. Mỗi request mang responseCode, câu trả lời mà server an toàn phải đưa ra (401 chưa đăng nhập, 403 sai vai trò, 404 không phải đối tượng của mình, 400 trường bị cấm). Ảnh: Các dòng đầu của report/img/a01/01_zap_a01_checkpoints.png (16/10/2026). Nguồn: User_Guide §4.3. -->

---
**OWASP ZAP | FAILURE MODES**

## Khi nào kết quả ZAP dễ gây hiểu lầm

**Report sạch, app vẫn có lỗi**
- Baseline không báo lỗi phân quyền nào
- Cả 5 lỗi phân quyền đều khai thác được
- **Cách phòng:** Checkpoint với danh tính thứ hai

**Không đi tới luồng nghiệp vụ**
- Baseline chỉ gửi GET, không đăng nhập
- Chưa từng thử checkout hay coupon
- **Cách phòng:** Đối chiếu yêu cầu với code

**Plan chạy mà không kiểm gì**
- Mọi request có đăng nhập đều nhận 403, trông như an toàn
- ZAP gửi nguyên chuỗi `${USER_TOKEN}`, không phải token
- **Cách phòng:** Một request hợp lệ phải nhận 200


<!-- Trái: User_Guide §3.2 và §4.5.2 bước 7 (baseline 0/5 lỗi A01; spider API chỉ tới /, /api, /api/products). Giữa: §5 dòng 6 (baseline chỉ gửi GET không đăng nhập, nên không tới luồng checkout hay coupon; bốn lỗi coupon và lỗi tin tổng tiền client vẫn có thật). Phải: Khung cảnh báo §4.3 và §6 (ZAP không thay ${VAR} trong headers:; run_a01.sh điền vào bản sao tạm; đối chứng dương GET /api/users/me → 200 và đơn của chính user test → 200). Thêm ở §4.3: Checkpoint chỉ so mã trạng thái, nên một 403 mà vẫn ghi dữ liệu sẽ qua; rule password chỉ khớp đúng khóa "password". -->

---
**PHẦN 4**

## 4. AI (Claude)

*Đọc kết quả của tool kèm code, rồi phải được kiểm lại*


<!-- AI chính: Claude (Claude Code), so sánh với ChatGPT và Gemini trên cùng một prompt. Nguồn: User_Guide §2.4, §3.3, §4.4, §5; scripts/ai_prompt_template.md; scripts/ai_triage/. -->

---
**AI | LÀ GÌ**

## Nhanh khi phân loại, chưa chứng minh được gì

**Làm được**
- Gán nhãn từng finding, trích đúng dòng code
- Đối chiếu code với yêu cầu viết sẵn
- Soạn nháp request PoC hoặc bản sửa

**Không làm được**
- Thấy phần code không được đưa vào
- Chứng minh: Mọi nhãn chỉ là giả thuyết tới khi được kiểm
- Thay tool quét: AI đọc output của tool quét


<!-- Bốn prompt dùng lại trong scripts/ai_prompt_template.md: A = triage, B = nháp PoC, C = nháp fix, D = review logic nghiệp vụ. Input = finding + code thật kèm file:line (khi không đăng nhập, JSON của Semgrep thay code bằng "requires login", nên phải chép code vào lại). Trước khi chấm AI, người gán nhãn cho cùng các finding đó (nhãn tham chiếu). Dùng AI ngay sau khi quét, và cho quy tắc nghiệp vụ, chỗ Semgrep và ZAP im lặng. Nguồn: User_Guide §1.4, §2.4, §4.4. -->

---
**AI | LÀM THỬ**

## Ba bước: Quét, tạo input, gửi prompt

1. **Quét**: `semgrep scan --config p/$rs --json # 13 rulesets`. Mỗi ruleset một file JSON
2. **Tạo input**: `python scripts/ai_triage/build_semgrep_input.py semgrep_*.json`. Gộp, bỏ trùng, chép code thật
3. **Gửi prompt**: `Prompt A + 13 finding → chat mới`. Lưu nguyên văn prompt và câu trả lời

<!-- Vòng quét (Git Bash): for rs in default eslint-plugin-security expressjs insecure-transport javascript jwt nodejsscan owasp-top-ten react secrets security-audit sql-injection xss; do MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 semgrep scan --config p/$rs --metrics=off --json -o $OUT/semgrep_$rs.json eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin; done. Input: python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json --out scripts/ai_triage/semgrep_13_findings_input.md → 13 finding không trùng F1 đến F13, không có nhãn của người. Quy tắc trong Prompt A: Chỉ dùng code được đưa; thiếu bằng chứng thì trả NEED MORE INFO và nói thiếu gì; không bịa CVE, file, dòng. Quy tắc cho nhóm: Không dán secret, token, MSSV; mỗi prompt tối đa khoảng 20 finding. Nguyên văn đã gửi: scripts/ai_triage/promptA_sent_verbatim.txt. Nguồn: User_Guide §2.4, §3.3. -->

---
**AI | KẾT QUẢ THẬT**

## Prompt A: 11/11 nhãn khớp với nhãn của người

```text
| F3 | FALSE POSITIVE | The visible auth reads a bearer token ...
| F8 | FALSE POSITIVE | `if (token == null) return res.status(401)...` ...
| F10 | REAL | `req.query.search` is put directly into SQL ...
```

- **11/11** Nhãn khớp với nhãn tham chiếu của người
- **52 s** Cho cả 13 finding
- **0** Dòng, file hoặc CVE bịa ra

<!-- Trích câu trả lời nguyên văn scripts/ai_triage/promptA_claude_output.md §1 (dòng F3, F8, F10, cắt sau vài chữ đầu của lý do). F3: Thiếu middleware CSRF, false positive vì token gửi trong header Authorization, không nằm trong cookie. F8: Timing attack, false positive vì token == null là so với null. F10: Chuỗi SQL bị nhiễm tại server.js:144, thật. F5 và F13 là "thật nhưng không đáng kể", không chấm. Cột Human check trong câu trả lời chính là danh sách việc tester phải làm. Nguồn: User_Guide §3.3; scripts/ai_triage/reference_labels.md; comparison_6_runs.md. -->

---
**AI | QUY TẮC NGHIỆP VỤ**

## Prompt D tìm ra 4 lỗi coupon mà tool bỏ sót

| Lỗi coupon | Semgrep | ZAP baseline | AI (Prompt D) |
| --- | --- | --- | --- |
| #39 Mức tối thiểu dùng > thay vì >= | ✗ | ✗ | ✓ |
| #40 Công thức giảm giá % sai | ✗ | ✗ | ✓ |
| #41 Không cần đăng nhập; đếm lượt theo user_id client gửi | ✗ | ✗ | ✓ |
| #42 Client tự ghi lượt dùng coupon | ✗ | ✗ | ✓ |

*Input: Đoạn yêu cầu coupon và đúng các handler coupon. Khoảng 40 giây, không có nhận định sai.*

<!-- Input: Yêu cầu FR-09 (eshop-sut/README.md dòng 110–138) + các handler server.js:362–454. Câu trả lời: scripts/ai_triage/promptD_fr09_claude_output.md. Tool quét không biết yêu cầu; prompt đưa cho AI đặc tả. Các lượt sau ngày 06/11, mỗi yêu cầu một lượt: FR-08 + checkout → #38 (~27 giây), FR-10 + hủy đơn → #44 (nhưng có comment trong code nói sẵn quy tắc), FR-19 + admin xóa user → #43. Nguồn: User_Guide §4.4 bước 3, §5 dòng 6; docs/audit/A06_A09_SSRF_vi.md §1.4. -->

---
**AI | KIỂM BẰNG REQUEST THẬT**

## Kiểm lại AI bằng request thật trên EShop

![Không đăng nhập, tổng tiền 500.000](../../slides/deck/img/a06_coupon_request.png)

![Giảm giá thành số âm: Tổng tiền tăng gấp 10](../../slides/deck/img/a06_coupon_response.png)

![Tổng tiền đúng bằng mức tối thiểu 300.000 bị từ chối](../../slides/deck/img/a06_coupon_threshold.png)


<!-- Cắt từ ảnh chụp thật admin/weekly/W05/23120061/01_ và 02_ (PowerShell, EShop chạy local, 23/10/2026). POST /api/apply-coupon {"code":"SAVE10","total_amount":500000} không có token → success True, discount_amount -4500000, final_amount 5000000: Xác nhận #40 (công thức) và #41 (không đăng nhập, không user_id). Cùng request với total_amount 300000 → HTTP 400: Xác nhận #39. #42 được xác nhận bằng đọc code, không bằng request. Nguồn: docs/audit/A06_A09_SSRF.md §1 (bảng PoC và lệnh). -->

---
**AI | SÁU LẦN CHẠY**

## Sáu lần chạy: Không lần nào kết luận ngược

| 11 finding được chấm | Claude | Claude + skill | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Đồng thuận với tham chiếu | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Kết luận ngược | 0 | 0 | 0 | 0 | 0 | 0 |
| Cặp OWASP 2025 / CWE sai | 3 | n/a | 1 | 9 | 9 | 1 |
| Bịa dòng, file hoặc CVE | 0 | 0 | 0 | 0 | 0 | 0 |

*Mọi chỗ lệch là NEED MORE INFO do thiếu code. Mỗi cách chạy một lần: Không phải xếp hạng model.*

<!-- Cùng Prompt A, cùng input 13 finding, chấm theo nhãn tham chiếu đã duyệt. Skill = Trail of Bits vulnerability-triage-brocards 0.1.3 (không ghi mã OWASP/CWE, nên n/a). Nguồn: User_Guide §4.4 bước 2; scripts/ai_triage/comparison_6_runs.md. -->

---
**AI | FAILURE MODES**

## Khi nào câu trả lời của AI dễ gây hiểu lầm

**Nói chắc hơn bằng chứng**
- Gọi một lệnh HTTP cục bộ là "an toàn" tuyệt đối
- 4 trong 6 lần chạy như vậy
- **Cách phòng:** Chấm theo nhãn của người

**Ghi sai mã OWASP hoặc CWE**
- Lần chạy nào ghi mã cũng có cặp sai
- Với alert ZAP: 2 trong 4 cặp sai
- **Cách phòng:** Tự tra lại từng mã

**Chỉ tốt bằng input**
- Bỏ sót race: Input thiếu các dòng đó
- Bỏ sót lỗi checkout: Không có handler checkout
- **Cách phòng:** Đưa nguyên hàm


<!-- Trái và giữa: User_Guide §5 dòng 8 (với finding HTTP tới localhost, 4/6 lần chạy nói là an toàn tuyệt đối; thực tế là "thật nhưng không đáng kể" trong script test cục bộ này, test_profile.js:6, các môi trường khác chưa kiểm. Cả 5 lần chạy có ghi mã OWASP đều có ít nhất một cặp CWE ghép sai mục OWASP 2025; với output ZAP, 2/4 cặp sai, demo_n05_promptA_zap_output.md). Phải: §5 dòng 9 (mọi chỗ AI lệch đều là NEED MORE INFO do thiếu code; không lần nào thấy race ở bộ đếm khóa đăng nhập, server.js:35, :54, :60, CWE-362, vì input bỏ qua các dòng đó; người tìm ra nhờ đọc cả hàm. Prompt D bỏ sót #38 khi thiếu handler checkout và tìm ra ngay khi được thêm). NEED MORE INFO nghĩa là "phải đi xem", không bao giờ là "an toàn". -->

---
**PHẦN 5**

## 5. Lỗ hổng trên EShop

*Từng lỗ hổng: Là gì, cách tìm, PoC, cách sửa*


<!-- Mỗi lỗ hổng đi qua 7 bước: Định nghĩa, ví dụ trên EShop, phát hiện thủ công, tool, paper, PoC, cách sửa. Paper (bước 5) ghi trong ghi chú từng slide; chạy lại paper làm sau buổi trình bày (quyết định 6/11). Nguồn: User_Guide §4.5; docs/audit/. -->

---
**LỖ HỔNG | CÁCH TIẾP CẬN**

## Biết tìm gì: Mỗi mục OWASP có một dấu hiệu

| Mục | Dấu hiệu trong code | Tìm bằng |
| --- | --- | --- |
| A05 Injection | Input người dùng ghép thẳng vào câu SQL hoặc HTML | grep, rule Semgrep; gửi payload |
| A10 Ngoại lệ | Lỗi bị gửi ra client, bị bỏ qua, hoặc làm dở giữa chừng | Gửi input sai; grep `err` |
| A01 Phân quyền | Route không kiểm đăng nhập, vai trò hoặc người sở hữu | Liệt kê route; gọi lại bằng token sai (curl, ZAP) |
| A06 Thiết kế | Server lấy từ client giá trị lẽ ra phải tự tính | Đặt yêu cầu cạnh code; AI; sửa request |
| A09 Ghi log | Sự kiện bảo mật không có lệnh ghi log | grep lệnh log; AI review log |
| SSRF | Server gọi một URL lấy từ request | grep lệnh gọi HTTP ra ngoài |

*Dấu hiệu lấy từ phần mô tả của từng mục OWASP; lỗi logic cần thêm đặc tả của ứng dụng.*

<!-- Lúc đầu nhóm tìm ra các lỗi bằng cách đọc mã nguồn (thủ công và có AI hỗ trợ), đối chiếu với đặc tả EShop (README FR-01 đến FR-24, SEC-01 đến SEC-07), xem docs/khao-sat/EShop_Vulnerability_List.md. Mỗi dấu hiệu là dạng trong code của phần mô tả mục đó trong OWASP Top 10:2025 (top10.owasp.org/2025). Các slide sau biến từng dấu hiệu thành lệnh tìm mà người mới làm lại được, rồi xác nhận manh mối bằng PoC. Việc treo (W09): Đối chiếu với OWASP Web Security Testing Guide và bổ sung phần còn thiếu. -->

---
**LỖ HỔNG | A05 INJECTION**

## A05: Tìm chỗ ghép input vào SQL và HTML

**Dấu hiệu: Input người dùng ghép thẳng vào câu SQL hoặc HTML**

**1. Tìm câu SQL ghép chuỗi bằng ${...}**

```text
$ cd eshop-sut
$ grep -nE '`(SELECT|INSERT|UPDATE|DELETE)[^`]*\$\{' backend/*.js
backend/server.js:144:    const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
```

**2. Tìm chỗ in HTML thô, và giá trị được in ra**

```text
$ grep -rn "dangerouslySetInnerHTML" frontend-web/src frontend-admin/src | tr -s ' '
frontend-web/src/App.jsx:27: <span dangerouslySetInnerHTML={{ __html: `Chào, ${user.name}` }} />
frontend-web/src/pages/Home.jsx:64: <span dangerouslySetInnerHTML={{ __html: search }} />
frontend-web/src/pages/Home.jsx:71: dangerouslySetInnerHTML={{ __html: errorHtml }}
frontend-admin/src/App.jsx:801: dangerouslySetInnerHTML={{
```


*Mỗi chỗ in ra một giá trị từ người dùng: Phải gửi dữ liệu thật vào mới chứng minh được lỗi.*

<!-- Định nghĩa: Input không tin cậy bị hiểu như code. Vi phạm confidentiality và integrity. CVE thật: CVE-2023-34362 MOVEit Transfer (SQLi, CWE-89); CVE-2024-4439 WordPress Core (stored XSS, CWE-79; NVD: CWE-80). EShop: #23 server.js:144 `... LIKE '%${searchQuery}%'`; #24–#26 dangerouslySetInnerHTML ở App.jsx:27, Home.jsx:64, 71, admin App.jsx:801. Thủ công (chạy trong eshop-sut/, chạy lại 13/11/2026; tr -s ' ' chỉ rút gọn khoảng trắng đầu dòng): Lệnh grep đầu chỉ ra server.js:144 (mọi truy vấn khác dùng ?); lệnh thứ hai ra 4 sink và cho thấy giá trị được in ra (user.name, chữ tìm kiếm, thông báo lỗi SQL; admin App.jsx:801 in o.shipping_address ở dòng kế tiếp). grep không phân biệt hằng an toàn với dữ liệu người dùng, nên mỗi manh mối chỉ là giả thuyết cho tới PoC ở slide sau. Rule Semgrep eshop-xss-dangerously-set-innerhtml tự động hóa việc tìm này và loại hằng (chương Semgrep). Lệnh lấy từ admin/weekly/W04/23120017/semgrep_triage.md §4. p/owasp-top-ten: 0. AI gán REAL và đề xuất truy vấn tham số hóa nhưng phải được nhắc thêm lỗi lộ thông báo và đủ 4 sink. Paper: Splendor, ISSTA 2023. Nguồn: User_Guide §4.5.1, §7.2. -->

---
**LỖ HỔNG | A05 POC**

## PoC: Gửi dữ liệu thật để xác nhận manh mối

**SQL injection: Lấy được email, mật khẩu, vai trò từ bảng users**

```text
$ python scripts/poc_injection.py
[SQLi-3] #23  UNION injection -> exfiltrate email|password|role from users table
    response: [{"id":1,"name":"admin@eshop.com|Admin123!|admin","price":0, ...
    CHECKPOINT: PASS — exfiltrated 6 credential rows; admin password present = True
```

![XSS: Tên chứa mã script chạy trong trình duyệt và đọc được token đăng nhập (self-XSS)](../../slides/deck/img/xss_stored_banner.png)


*Sau khi sửa (bind tham số), cùng các payload trả về 0 dòng.*

<!-- SQL injection: Trích output đã lưu admin/weekly/W05/23120017/poc_output.txt (23/10/2026; có lược dòng); lần chạy kết thúc bằng 'Total: 5/5 checkpoints passed'. Số dòng tăng sau mỗi lần chạy (ca XSS đăng ký thêm user); trên database vừa tạo lại thì là 2. XSS: Cắt từ ảnh chụp thật admin/weekly/W05/23120017/03_xss_stored_alert.png: Một user đăng ký với tên chứa <img src=x onerror=...>; khi shop hiển thị tên, script chạy và vẽ banner này kèm token đăng nhập lấy từ localStorage (03_xss_evidence.txt). Python 3, chỉ thư viện chuẩn, backend ở http://localhost:3000. Script kiểu data-driven: Mọi ca SQLi/XSS lấy từ bảng CASES, mỗi ca một checkpoint. SQLi-1 (' OR '1'='1) trả về cả 5 sản phẩm. SQLi-2 (') → HTTP 500 kèm SQLITE_ERROR thô (A10 #59). XSS-1: Tên <img src=x onerror=...> được lưu và trả về nguyên văn. PoC chỉ chứng minh self-XSS: Script chạy trong phiên của chính người đăng ký tên đó. Cách sửa: LIKE '%' || ? || '%' với giá trị bind + thông báo lỗi chung. Fix của AI đúng hướng nhưng hay quên lỗi lộ thông báo hoặc viết LIKE '%?%', kiểu này không bao giờ bind. Nguồn: User_Guide §4.5.1 bước 6; scripts/poc_fix_comparison.md §2, §3.1. -->

---
**LỖ HỔNG | A10 EXCEPTIONAL CONDITIONS**

## A10: Tìm chỗ lỗi bị lộ ra hoặc bị bỏ qua

**Dấu hiệu: Lỗi bị gửi ra client, bị bỏ qua, hoặc làm dở giữa chừng**

**1. Gửi một dấu nháy vào ô tìm kiếm, đọc response**

```text
    GET /api/products?search="'"
    response: <h1>Database Error</h1><p>SQLITE_ERROR: unrecognized token: "'"</p>
```

**2. Tìm callback nhận err mà không dùng err**

```text
$ grep -nE -A1 "\(err, ?[A-Za-z_]+\) => \{" eshop-sut/backend/server.js \
  | awk '/^[0-9]+:/{cb=$0; next} /^[0-9]+-/{ if ($0 !~ /(^|[^A-Za-z_])err([^A-Za-z_]|$)/) print cb }' \
  | wc -l
14
```

**3. Tìm transaction quanh phần import CSV**

```text
$ grep -nE "BEGIN|ROLLBACK|COMMIT" eshop-sut/backend/server.js
$
```


<!-- Bước 1 là ca SQLi-2 của PoC (admin/weekly/W05/23120017/poc_output.txt): Chữ tìm kiếm là một dấu nháy '. Bước 2 và 3 chạy lại 13/11/2026 ở thư mục gốc repo; bước 3 không in ra gì, nghĩa là import không có transaction. Phần awk khớp đúng từ err: bản đầu dùng /err/ chỉ ra 10/14 vì khớp nhầm chữ 'error:' (User_Guide §5 dòng 2). Cách sửa: Log lỗi ở server, trả thông báo chung, bọc import trong transaction, xử lý err trước khi dùng kết quả. Định nghĩa: App phản ứng với lỗi theo cách làm lộ thông tin hoặc để dữ liệu thay đổi dở dang. Vi phạm confidentiality và integrity; CWE-209, CWE-460, CWE-754. #59: Lỗi SQL gửi cho client (server.js:149) rồi hiển thị như HTML (Home.jsx:71); rule eshop-sql-error-leak. #60: Import CSV không có BEGIN / ROLLBACK. #61: 14 chỗ trong server.js. p/owasp-top-ten không báo lỗi A10 nào. AI gán lỗi lộ thông báo là REAL và các chỗ bỏ qua err là NEED MORE INFO (chưa có reproducer). Không phải bất thường nào cũng là lỗ hổng: #62 (200 {} khi sản phẩm không tồn tại) là lỗi API. Paper: Lỗi xử lý exception trong C++, ICSE 2023 (không có code; ESSS, USENIX Security 2024, được đề xuất thay, chưa chốt). Nguồn: User_Guide §4.5.3. -->

---
**LỖ HỔNG | A01 BROKEN ACCESS CONTROL**

## A01: Hỏi từng route: Ai được gọi route này?

**Dấu hiệu: Route không kiểm đăng nhập, vai trò hoặc người sở hữu**

**1. Liệt kê mọi route và middleware của nó**

```text
$ grep -nE '^app\.(get|post|put|delete)' eshop-sut/backend/server.js
167:app.post("/api/products", (req, res) => {
...
344:app.get("/api/orders/:id", (req, res) => {
...
494:app.get("/api/admin/users", authenticateToken, (req, res) => {
```

**2. Gọi lại bằng danh tính sai, rồi tự động hóa bằng ZAP**

```text
$ curl -H "Authorization: Bearer $USER_TOKEN" localhost:3000/api/admin/users
$ scripts/zap/run_a01.sh eshop-sut /tmp/zap_run
```


<!-- Định nghĩa: Server để người gọi dùng chức năng của vai trò khác (BFLA), đụng vào đối tượng của người khác (BOLA) hoặc đặt một trường không được phép (BOPLA). Vi phạm authorization, kèm confidentiality và integrity. CVE thật: CVE-2025-29927 Next.js, một header chế sẵn bỏ qua middleware kiểm quyền (CWE-285), cùng gốc lỗi với #1. EShop (server.js): #1 route admin kiểm token, không kiểm role (các route admin và danh mục :199, :249–269, :457–525; phần kiểm token là middleware ở :100–110); #2 :167, 179, 191; #3 :344–349; #4 :118–129; #5 :52, 112–115. Output bước 1 chạy lại 13/11/2026 (31 route, hiện 3). Dòng 167 và 344 không có authenticateToken; route admin 494 có authenticateToken nhưng không kiểm vai trò. Bước 2: Đăng nhập test@eshop.com, chép token, gọi các route admin, đơn hàng, hồ sơ bằng token đó, không token, id của người khác, và thêm trường role. Thủ công: grep -nE '^app\.(get|post|put|delete)' eshop-sut/backend/server.js, rồi gửi lại từng request với danh tính sai (curl -H "Authorization: Bearer $USER_TOKEN" localhost:3000/api/admin/users → 200). Cách sửa: scripts/zap/fix_a01.patch (requireAdmin trên 10 route admin, danh mục và 3 route ghi sản phẩm; WHERE id = ? AND user_id = ?; từ chối body có role; liệt kê cột thay cho SELECT *). Còn mở: requireAdmin tin role trong JWT, chỉ an toàn khi bỏ khóa JWT viết cứng; mật khẩu vẫn lưu dạng rõ (A04, nhóm kia). Paper: BACScan CCS 2025; BolaRay CCS 2024; mass assignment trong REST API ICSE 2023. Nguồn: User_Guide §4.5.2. -->

---
**LỖ HỔNG | A01 POC**

## PoC: Trước khi sửa, ZAP chỉ ra cả 5 lỗi

![Checkpoint: Server cho phép điều lẽ ra phải từ chối](../../slides/deck/img/zap_a01_checkpoints.png)

![Rule tự viết: Response có trường password](../../slides/deck/img/zap_a01_password_alert.png)


<!-- report/img/a01/01_zap_a01_checkpoints.png (16/10/2026): 6 chỗ lệch ứng với lỗi #1 đến #4 (role = admin cho thấy đổi vai trò thành công). report/img/a01/02_zap_a01_report.png: Rule passive tự viết scripts/zap/password_in_response.js báo lỗi #5 thành alert High "Password field exposed in API response (EShop custom rule)". Job data-driven còn cho user test đọc được cả 4 đơn của admin (CSV 10 dòng, 4 checkpoint mismatches; 2 đơn của chính user test, số 2 và 5, trả 200 là đúng). Nguồn: User_Guide §4.3, §4.5.2 bước 6. -->

---
**LỖ HỔNG | A01 CÁCH SỬA**

## Sau khi sửa: Cùng lệnh, không còn chỗ lệch

**Bản sửa (trích scripts/zap/fix_a01.patch)**

```text
+const requireAdmin = (req, res, next) => {
+  if (req.user.role !== "admin") return res.status(403).json({ error: "Admin only" });
+  next();
+};
...
+  if ("role" in req.body) return res.status(400).json({ error: "role cannot be changed" });
```

**Chạy lại: scripts/zap/run_a01.sh eshop-sut /tmp/zap_run**

```text
Automation plan succeeded!
--- data-driven BOLA: 10 rows, 0 checkpoint mismatches
role = user
```


<!-- Trích bản sửa: dòng 17–21 và 35 của scripts/zap/fix_a01.patch. Bản đầy đủ (51 dòng thay đổi trong server.js) còn thêm requireAdmin cho 10 route admin, danh mục và 3 route ghi sản phẩm, truy vấn đơn bằng WHERE id = ? AND user_id = ? (đơn của người khác trả 404), và liệt kê cột thay cho SELECT * để mật khẩu không ra khỏi server. Output: Các dòng cuối của scripts/zap/out/after/zap_a01_run.txt. Bản sửa soạn cùng AI, chỉ được chấp nhận khi lần chạy này qua mọi checkpoint. Còn mở: requireAdmin tin role trong JWT, chỉ an toàn khi bỏ khóa JWT viết cứng; mật khẩu vẫn lưu dạng rõ (A04, nhóm kia). Nguồn: User_Guide §4.5.2 bước 6. -->

---
**LỖ HỔNG | A06 INSECURE DESIGN**

## A06: Đặt yêu cầu cạnh code mà đọc

**Dấu hiệu: Server lấy từ client giá trị lẽ ra phải tự tính**

1. **Đối chiếu**: `FR-08 → server.js:297 FR-09 → server.js:362`. Mỗi quy tắc: Tìm dòng code ở server ép buộc nó
2. **Tìm**: `grep -n "req.body" eshop-sut/backend/server.js`. Tìm giá trị lẽ ra server phải tự tính
3. **Sửa request**: `{"total_amount": 1} {"total_amount": 300000}`. Giá trị tự đặt, giá trị biên, bỏ qua một bước

*Tool quét không biết yêu cầu, nên lỗi thiết kế phải tìm bằng cách đọc và sửa request.*

<!-- Đây là cách đã tìm ra #38–#44. Trường cần tìm: total_amount, user_id, status. Sửa request: Đổi total_amount, gửi đúng min_order_amount, bỏ user_id, bỏ qua một bước (không gọi /api/coupon-usage), đổi trạng thái sai lúc (hủy đơn đang 'shipping'). Công cụ: curl hoặc ZAP Request Editor. Tool tìm ra 0 lỗi: Semgrep (13 ruleset) và ZAP baseline. AI với Prompt D tìm ra đủ 7, mỗi yêu cầu một lượt. Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.3, §1.4. Định nghĩa: Người dùng phá được quy tắc nghiệp vụ, vì server lấy từ client một giá trị lẽ ra phải tự tính, hoặc không ép buộc một quy tắc (ai, khi nào, bao nhiêu lần). Vi phạm integrity và authorization. CVE thật: CVE-2025-6025, plugin tip của WooCommerce: Không kiểm ở server, nên tip âm biến thành giảm giá, tới mức đơn miễn phí (CWE-602). EShop: #38 server.js:299, :303 (FR-08); #39–#42 :362–454 (FR-09); #43 :504–507 (FR-19); #44 :329 (FR-10). PoC #38 và #39–#41 đã xác nhận bằng request; #42–#44 chưa chạy. Paper: YuraScanner, NDSS 2025 (LLM đi tới các luồng nhiều bước nhưng chỉ test XSS, không test logic). Nguồn: docs/audit/A06_A09_SSRF_vi.md §1. -->

---
**LỖ HỔNG | A06 POC**

## PoC: Đơn hàng chỉ có giá 1 đồng

![1. Checkout với tổng tiền tự đặt là 1](../../slides/deck/img/a06_checkout_request.png)

![2. Server chấp nhận](../../slides/deck/img/a06_checkout_response.png)

![3. Đơn hàng được lưu với tổng tiền 1](../../slides/deck/img/a06_order_stored.png)


*Cách sửa: Client chỉ gửi sản phẩm và số lượng; server tự tính tổng tiền từ giá trong database.*

<!-- Cắt từ ảnh chụp thật admin/weekly/W05/23120061/03_ và 04_ (PoC #38, 23/10/2026, đăng nhập bằng tài khoản demo công khai test@eshop.com). Semgrep (13 rulesets) and the ZAP baseline reported nothing about this bug. Request: POST /api/checkout {"total_amount": 1, "shipping_address": "test"} → "Checkout successful"; GET /api/orders/my-orders → total_amount 1. Semgrep: 0 finding ở code checkout; ZAP baseline: 0 alert liên quan (chưa từng gửi request checkout). Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.4, §1.6. -->

---
**LỖ HỔNG | A09 LOGGING AND ALERTING**

## A09: Tìm lệnh ghi log trong server

**Dấu hiệu: Sự kiện bảo mật không có lệnh ghi log**

**Tìm mọi lệnh ghi log trong server**

```text
$ grep -n "console\.\|logger" eshop-sut/backend/server.js
571:  console.log(`Server is running on http://localhost:${PORT}`);
```

- **0** Dòng log cho đăng nhập, từ chối truy cập, thao tác admin
- **10** Sự kiện bảo mật AI liệt kê, cả 10 không được log
- **0** Cảnh báo từ Semgrep và ZAP

<!-- Chạy lại ngày 13/11/2026 trên EShop commit 85af3ba, cùng kết quả với 23/10 và 6/11. Định nghĩa: Đăng nhập sai, bị từ chối truy cập, admin thay đổi dữ liệu mà không để lại dấu vết, nên tấn công không ai biết. Vi phạm non-repudiation. CVE thật: CVE-2022-30305 Fortinet FortiSandbox và FortiDeceptor, thử mật khẩu sai liên tục mà không có dòng log nào (CWE-778 theo Fortinet, CWE-307 theo NVD). Tool: Semgrep báo code đang có, ZAP chỉ thấy HTTP, nên không tool nào nói được "chỗ này thiếu log". AI review log (promptE_a09_logging_claude_output.md): 10 sự kiện, cả 10 không được log trong code được đưa, và AI ghi rõ không loại trừ được log bên ngoài. Trong lúc chạy PoC A06, console chỉ có 3 dòng khởi động. Giới hạn: Log bên ngoài app (proxy, hosting) chưa kiểm. Paper: SCLogger, FSE 2024. Nguồn: docs/audit/A06_A09_SSRF_vi.md §2. -->

---
**LỖ HỔNG | SSRF**

## SSRF: Tìm mọi chỗ server tự gọi một URL

**Dấu hiệu: Server gọi một URL lấy từ request**

**Tìm mọi lệnh gọi HTTP ra ngoài trong backend**

```text
$ grep -rnE "http\.request|https\.request|axios|fetch\(|\bgot\b|request\(" \
    eshop-sut/backend --include=*.js --exclude-dir=node_modules
eshop-sut/backend/test_profile.js:1:const axios = require('axios');
eshop-sut/backend/test_profile.js:6:axios.get('http://localhost:3000/api/users/me', ...
```


*Chỉ có một script test chạy tay, gọi URL cố định. Ở đây "không có finding" là "không có sink", và grep chứng minh điều đó.*

<!-- Chạy lại ngày 13/11/2026 trên EShop commit 85af3ba (dòng 6 cắt sau URL). Định nghĩa: Server tải một URL do người dùng điều khiển, nên kẻ tấn công với tới dịch vụ nội bộ. CWE-918, thuộc A01 trong OWASP Top 10 2025. Vi phạm confidentiality. CVE thật: CVE-2025-57822 Next.js, chuyển tiếp header do người dùng gửi qua next() có thể dẫn tới SSRF. Failure mode: "Không có finding" có thể là "không có sink" hoặc "tool không thấy sink". Paper: SSRF vs. Developers, USENIX Security 2024; Artemis, OOPSLA 2025. Nguồn: docs/audit/A06_A09_SSRF_vi.md §3. -->

---
**TỔNG KẾT | CHỌN CÁCH TÌM**

## Loại lỗi nào thì dùng cách nào để tìm

| Lỗi | Grep, đọc code | Semgrep | ZAP | AI |
| --- | --- | --- | --- | --- |
| A05 SQL injection, XSS | ✓ | ✗ → ✓ | ✗ | ✓ |
| A10 Lộ lỗi SQL | ✓ | ✗ → ✓ | ✗ | ✓ |
| A01 Phân quyền (5 lỗi) | ✓ | ✗ | ✗ → ✓ | ✓ |
| A06 Thiết kế (7 lỗi) | ✓ | ✗ | ✗ | ✓ |
| A09 Không log sự kiện bảo mật | ✓ | ✗ | ✗ | ✓ |

*✗ → ✓: Ruleset công khai hoặc baseline bỏ sót; rule tự viết hoặc checkpoint tìm ra.*

<!-- ZAP ✗ ở A05/A10: Baseline là passive, không gửi tấn công. AI ✓ ở A06 chỉ khi được đưa yêu cầu và đúng handler; với A01, Claude giải thích vì sao baseline bỏ sót và soạn plan, đã kiểm bằng cách chạy ZAP. SSRF: Không có sink, chỉ grep chứng minh được. Mọi dấu ✓ của AI đều được người kiểm lại bằng code hoặc request thật. Nguồn: User_Guide §4.5, §5. -->

---
**TỔNG KẾT | RÚT RA**

## Ba điều cần nhớ khi kiểm thử bảo mật

1. **Mỗi tool thấy một phần**: SAST đọc code, DAST gọi app; không cái nào biết quy tắc nghiệp vụ
2. **Triage mới tốn công**: Nhiều finding có thể chỉ là vài lỗi; report sạch vẫn có thể giấu lỗi
3. **AI nhanh, nhưng phải kiểm**: Đưa AI yêu cầu và nguyên handler, rồi gửi lại request của nó

<!-- 13 finding Semgrep chỉ có 3 gốc lỗi; ZAP baseline sạch trong khi 5 lỗi phân quyền khai thác được. Nguồn: User_Guide §1.1, §4.4, §5. -->

---
**TỔNG KẾT | ACTIVITY**

## Activity: False-Positive Triage Sprint

1. **Quét mã QR hoặc mở link**
2. **Gán nhãn cho từng thẻ**: REAL, FALSE POSITIVE hoặc NEED MORE INFO
3. **Ghi lý do một dòng**: Luật chơi và đáp án có sẵn trên trang

*Mã QR (bổ sung sau)*

<!-- TODO activity: Link + QR sau khi làm xong activity (quyết định 3/11: Trang web, hoặc quiz). Bản in dự phòng: activity/Activity_Worksheet.md. -->

---
**TỔNG KẾT | TỰ ĐỘNG HÓA**

## Record & Playback, Data-driven, Checkpoints

|  | Semgrep | OWASP ZAP | AI |
| --- | --- | --- | --- |
| Record & Playback | Rule trong file YAML, image ghim phiên bản: Lần chạy nào cũng ra 20 finding | Plan phát lại 7 request phân quyền đã ghi | Lưu nguyên văn prompt, gửi lại y hệt cho agent khác |
| Data-driven | Các dòng test có nhãn, kiểm bằng `semgrep --test`: 2/2 và 1/1 đạt | File CSV: Mỗi dòng là một đơn hàng và mã mong đợi | Một prompt, nhiều input: Finding Semgrep, rồi alert ZAP |
| Checkpoints | `--error`: Exit code 1 khi có rule khớp, nên CI chặn merge | Mã trạng thái mong đợi cho từng request | Chấm từng câu trả lời theo nhãn của người |

<!-- File: Semgrep scripts/semgrep_eshop_rules.yaml chạy bằng image semgrep/semgrep:1.180.0 (20 finding), scripts/tests/eshop_rules.test.js và eshop_xss.test.jsx (nhãn ruleid: / ok:; chạy --test mỗi lệnh một file vì Semgrep bị crash), output scripts/tests/test_output.txt; cùng lệnh quét custom rule thêm --error trả exit 1 (chạy lại 13/11/2026). --error chỉ cho biết có rule khớp hay không; kết quả mong đợi của từng ca do semgrep --test kiểm. ZAP scripts/zap/a01_access_control.yaml (job requestor), scripts/zap/a01_bola_orders.csv (10 dòng: trước 4 chỗ lệch, sau 0), responseCode cho từng request kèm đối chứng dương. AI scripts/ai_triage/promptA_sent_verbatim.txt, semgrep_13_findings_input.md, promptA_zap_filled.txt, comparison_6_runs.md. Thêm data-driven + checkpoint: scripts/poc_injection.py (bảng CASES, PASS/FAIL từng ca, exit khác 0 khi có ca fail). Nguồn: User_Guide §4.1, §4.3, §4.4. -->

---
**TỔNG KẾT | VIDEO**

## Video demo: Cài đặt và chạy từng tool

1. **Cài Semgrep và OWASP ZAP**: Video semgrep_02, zap_02
2. **Semgrep trên EShop**: Quét lần đầu, tự viết rule, kiểm rule: semgrep_00 đến _06
3. **OWASP ZAP trên EShop**: Baseline, checkpoint trước và sau khi sửa: zap_00 đến _06
4. **AI trên EShop**: Kiến thức chung, Prompt A, Prompt D, request thật: theory_01, ai_00 đến _06

*Mã QR playlist (bổ sung sau)*

<!-- Tên video theo demo/video-script.md (mỗi demo một video, quyết định 3/11; video cài đặt là semgrep_02_setup và zap_02_setup). TODO: Link playlist, QR và timestamp khi video được đăng (danh sách trong demo/Demo_Videos.md). -->

---
**TỔNG KẾT | THAM KHẢO**

## Tài liệu và nhóm thực hiện

**Tài liệu**
- OWASP Top 10:2025
- NIST SP 500-297
- NVD cho mọi CVE
- Repo: github.com/angquoc/eshop-security-t09-group05

**Group05**
- Trần Thanh An: Semgrep, A05, A10
- Hồ Thùy Hương: OWASP ZAP, A01
- Nguyễn Thị Ánh Ngọc: AI, A06, A09, SSRF


*Nhóm có dùng Claude, ChatGPT và Gemini; mọi output của AI đều được thành viên kiểm lại.*

<!-- Paper (CORE A hoặc A*): User_Guide §7.1. Khai báo AI: User_Guide Phụ lục A và AI Usage Declaration hằng tuần. Đóng góp: User_Guide Phụ lục B. Ngọc kiêm điều phối nhóm. -->
