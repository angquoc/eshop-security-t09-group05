# Phiếu hoạt động: False-Positive Triage Sprint

- **Seminar:** T09 Security Testing (DAST / SAST), Group05
- **Dành cho:** Các nhóm 3 bạn.
- **Thời gian:** 5 phút trên lớp (mục 0), hoặc 25 phút tự luyện (mục 1–8).
- **Cần Group05 hỗ trợ:** Không.
- **Đáp án:** Người điều phối giữ trong `Activity_Answer_Key.md`. Không mở trước khi được công bố.

Các bạn sẽ phân loại 12 finding thật mà công cụ SAST **Semgrep** báo trên **EShop**, ứng dụng bán hàng dùng làm hệ thống kiểm thử. Với mỗi finding, hãy quyết định: Đây là lỗi thật, báo động giả, hay chưa đủ thông tin để kết luận?

---

## 0. Bản trên lớp (5 phút, trên web)

Trên lớp làm trên trang web của activity (link và QR ở slide Activity), mỗi người hoặc mỗi nhóm trên máy của mình. Chơi theo nhóm hay cá nhân đều được. Chỉ có 5 phút, nên **không cần** làm hết 12 thẻ.

1. Đọc trước mục 2 (3 nhãn) ở nhà.
2. Nhập tên nhóm hoặc tên của bạn, bấm "Bắt đầu". Mỗi tên chỉ nộp được một lần.
3. Trang hiện từng thẻ theo **danh sách ưu tiên** bên dưới. Chọn một nhãn là sang thẻ sau. Ô lý do không bắt buộc nhưng nên ghi ngắn để so với đáp án. Làm **ít nhất P1 và P2**.
4. Bước cuối "Tìm lỗi trùng": Tích các thẻ do cùng một chỗ sai trong code gây ra.
5. Nộp bài. Hết 5 phút trang tự nộp. Trang hiện điểm, thứ hạng và đáp án từng thẻ; người điều phối chiếu bảng xếp hạng chung.

Điểm trên web: Mỗi nhãn được chấp nhận được 1 điểm. Tích đúng nhóm lỗi trùng được thêm 1 điểm, tích thừa thẻ ngoài nhóm thì không được. Bằng điểm thì ai nộp nhanh hơn xếp trên. Lý do không tính vào điểm web; rubric mục 6 vẫn dùng cho bản in và bản đầy đủ.

Mất mạng hoặc web lỗi: Dùng bản in phiếu này. Làm theo danh sách ưu tiên, ghi nhãn và một dòng lý do vào phiếu trả lời (mục 5), người điều phối công bố đáp án P1 đến P4 khi hết giờ.

**Danh sách ưu tiên:**

| Thứ tự | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 | P9 | P10 | P11 | P12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Thẻ | C03 | C07 | C05 | C08 | C06 | C04 | C01 | C02 | C11 | C09 | C12 | C10 |

Bản in: Tự chấm theo rubric ở mục 6, chỉ trên các thẻ đã làm. Bản đầy đủ (12 thẻ, 25 phút) dùng để luyện ở nhà, bắt đầu từ mục 1.

---

## 1. Cần chuẩn bị

- **Phiếu này**, xem trên máy hoặc in ra: Mỗi nhóm một bản, một người ghi.
- **Không bắt buộc, dùng ở bước công bố đáp án:** Bản clone EShop và terminal có `grep`, `sed` (trên Windows dùng Git Bash):

    ```bash
    git clone https://github.com/ttbhanh/eshop-sut
    cd eshop-sut    # mọi số dòng trong phiếu ứng với commit 85af3ba
    ```
- **Không bắt buộc:** Công cụ AI bất kỳ (bản miễn phí cũng được). Mọi câu trả lời của AI phải được đối chiếu với code trên thẻ.

## 2. Kiến thức nền (đọc trước buổi học, 2 phút)

**Semgrep** là công cụ SAST (Static Application Security Testing, kiểm thử bảo mật tĩnh): Đọc mã nguồn mà không chạy chương trình, rồi báo mọi chỗ khớp với một rule. Mỗi báo cáo gọi là một **finding**. Nhiều finding không phải lỗi thật, và việc kiểm tra tay chúng là chi phí lớn nhất trong kiểm thử bảo mật.

Mỗi thẻ dùng đúng một trong 3 nhãn:

| Nhãn | Dùng khi |
| --- | --- |
| **REAL** | Code trên thẻ cho thấy đúng điểm yếu mà rule mô tả (điểm yếu bảo mật hoặc chất lượng code). Không cần dựng exploit. |
| **FALSE POSITIVE (FP)** | Kết luận của rule sai với đoạn code này, ví dụ tình huống nguy hiểm mà rule cảnh báo không thể xảy ra ở đây. |
| **NEED MORE INFO (NMI)** | Thẻ chưa đủ bằng chứng để kết luận. Ghi rõ cần kiểm tra thêm điều gì. |

Cần biết:
- Mỗi thẻ có output thật của Semgrep và **2 dòng** code thật, đúng số dòng. Các dòng khác vẫn tồn tại nhưng được ẩn có chủ ý.
- **Một số thẻ chấp nhận nhiều nhãn** nếu lý do một dòng của bạn đúng. Lý do quan trọng hơn nhãn.
- **Nhiều thẻ có thể cùng báo một lỗi gốc.** Hãy thử phát hiện.
- Nguồn gốc: Semgrep 1.180.0, 13 bộ rule công khai, Group05 chạy trên EShop ngày 22/10/2026. Nhóm giữ 12 trên 13 finding không trùng và xáo thứ tự.

## 3. Lịch trình bản đầy đủ (tự luyện, 25 phút)

| Thời gian | Bước | Nhóm làm gì |
| --- | --- | --- |
| 0:00–0:03 | Bắt đầu | Mở mục 4. Chọn một người ghi. |
| 0:03–0:13 | Phân loại | Gắn nhãn cả 12 thẻ vào phiếu trả lời (mục 5), mỗi thẻ một dòng lý do. Khoảng 50 giây mỗi thẻ. Nếu bí, chọn NMI và ghi còn thiếu gì. |
| 0:13–0:18 | Công bố | Mở đáp án (người điều phối giữ; Group05 chia sẻ sau buổi seminar) và chạy các lệnh reproducer. Tự chấm theo rubric ở mục 6. |
| 0:18–0:23 | Thảo luận | Công cụ AI nào sẽ phân loại từng thẻ nhanh nhất, và sẽ sai ở đâu? Đáp án có bảng 6 lượt AI đã gắn nhãn chính các finding này. |
| 0:23–0:25 | Heuristic | Viết một heuristic nhận biết false positive (mục 7) và nộp phiếu 1 phút (mục 8). |

## 4. Mười hai thẻ

Nội dung thẻ là output nguyên văn của Semgrep và code nguyên văn của EShop, nên giữ tiếng Anh.

### C01

```text
Rule:     ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack
Severity: WARNING
Location: backend/server.js:103
Message:  String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208

Code:
 102 |   const token = authHeader && authHeader.split(" ")[1];
 103 |   if (token == null) return res.status(401).json({ error: "Unauthorized" });
```

### C02

```text
Rule:     javascript.express.security.injection.tainted-sql-string.tainted-sql-string
Severity: ERROR
Location: backend/server.js:144
Message:  Detected user input used to manually construct a SQL string. This is usually bad practice because manual construction could accidentally result in a SQL injection. An attacker could use a SQL injection to steal or modify contents of the database. Instead, use a parameterized query which is available by default in most database engines. Alternatively, consider using an object-relational mapper (ORM) such as Sequelize which will protect your queries.

Code:
 142 |   const searchQuery = req.query.search;
 144 |     const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
```

### C03

```text
Rule:     javascript.express.security.audit.express-check-csurf-middleware-usage.express-check-csurf-middleware-usage
Severity: INFO
Location: backend/server.js:7
Message:  A CSRF middleware was not detected in your express application. Ensure you are either using one such as `csurf` or `csrf` (see rule references) and/or you are properly doing CSRF validation in your routes with a token or cookies.

Code:
   7 | const app = express();
 101 |   const authHeader = req.headers["authorization"];
```

### C04

```text
Rule:     javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret
Severity: WARNING
Location: backend/test_profile.js:4
Message:  A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).

Code:
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
```

### C05

```text
Rule:     ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack
Severity: WARNING
Location: backend/server.js:46-64
Message:  String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208

Code:
  35 |   db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
  46 |     if (user.password === password) {
```

### C06

```text
Rule:     ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret
Severity: ERROR
Location: backend/server.js:5-66
Message:  Hardcoded JWT secret was found. Store it properly in an environment variable.

Code:
   5 | const jwt = require("jsonwebtoken");
   7 | const app = express();
```

### C07

```text
Rule:     ajinabraham.njsscan.crypto.crypto_node.node_insecure_random_generator
Severity: WARNING
Location: backend/server.js:72
Message:  crypto.pseudoRandomBytes()/Math.random() is a cryptographically weak random number generator.

Code:
  71 |     if (!user) return res.status(404).json({ error: "User not found" });
  72 |     const resetToken = Math.floor(1000 + Math.random() * 9000).toString();
```

### C08

```text
Rule:     problem-based-packs.insecure-transport.js-node.rest-http-client-support.rest-http-client-support
Severity: WARNING
Location: backend/test_profile.js:6
Message:  Checks for requests to http (unencrypted) sites using some of node js's most popular REST/HTTP libraries, including node-rest-client, axios, and got.

Code:
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
```

### C09

```text
Rule:     javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret
Severity: WARNING
Location: backend/server.js:51
Message:  A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).

Code:
  51 |       const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);
  52 |       res.json({ message: "Login successful", token, user });
```

### C10

```text
Rule:     ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret
Severity: ERROR
Location: backend/test_profile.js:2-4
Message:  Hardcoded JWT secret was found. Store it properly in an environment variable.

Code:
   2 | const jwt = require('jsonwebtoken');
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
```

### C11

```text
Rule:     ajinabraham.njsscan.generic.hardcoded_secrets.node_secret
Severity: ERROR
Location: backend/server.js:9
Message:  A hardcoded secret is identified. Store it properly in an environment variable.

Code:
   8 | const PORT = 3000;
   9 | const SECRET_KEY = "super_secret_key_that_should_not_be_here";
```

### C12

```text
Rule:     javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret
Severity: WARNING
Location: backend/server.js:105
Message:  A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).

Code:
 105 |   jwt.verify(token, SECRET_KEY, (err, user) => {
 106 |     if (err) return res.status(403).json({ error: "Forbidden" });
```

## 5. Phiếu trả lời

| Thẻ | Nhãn (REAL / FP / NMI) | Lý do một dòng (trích code đã dùng) | Cùng lỗi gốc với thẻ... |
| --- | --- | --- | --- |
| C01 | | | |
| C02 | | | |
| C03 | | | |
| C04 | | | |
| C05 | | | |
| C06 | | | |
| C07 | | | |
| C08 | | | |
| C09 | | | |
| C10 | | | |
| C11 | | | |
| C12 | | | |

## 6. Rubric tự chấm

Trên lớp: Chỉ chấm các thẻ đã làm. Bản đầy đủ: Chấm cả 12 thẻ ở bước 0:13–0:18. Dùng đáp án:

| Điểm | Khi nào |
| --- | --- |
| 1 | Nhãn nằm trong tập được chấp nhận **và** lý do chỉ đúng bằng chứng. |
| 0,5 | Nhãn được chấp nhận nhưng lý do chung chung (ví dụ "trông nguy hiểm"). |
| 0 | Nhãn không nằm trong tập được chấp nhận. |
| +1 thưởng | Nhóm tìm ra nhóm thẻ cùng báo một lỗi gốc. |

Tối đa 13 điểm với bản đầy đủ. Tổng điểm: ______ điểm trên ______ thẻ

## 7. Một heuristic nhận biết false positive (bước 0:23–0:25)

Hoàn thành câu sau bằng điều nhóm vừa học được:

> "Một finding của Semgrep nhiều khả năng là false positive khi ________________________________________________."

## 8. Phiếu 1 phút (nộp cuối buổi)

1. Một điều nhóm học được: ____________________________________________
2. Một điều còn chưa rõ: ____________________________________________
3. Hoạt động này hữu ích thế nào? (1 = không hữu ích, 5 = rất hữu ích): ______
