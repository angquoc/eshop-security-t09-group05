# Security Testing

Bản chữ của `Seminar_Slides_vi.html`, sinh tự động bằng `slides/tools/export_md.py`. 98 slide, trong đó 38 slide chính (phím `M`). Ảnh nằm trong `slides/`.

## Slide 1: Security Testing

*slide chính (phím M)*

Security Testing

Semgrep, OWASP ZAP và AI

Group05

Nguồn: CS423/CSC13003 Kiểm thử phần mềm (AI-First 2026)

## Slide 2: Nội dung buổi hôm nay

*Mở đầu | slide chính (phím M)*

#### Phần 1: Lý thuyết

- Kiểm thử bảo mật là gì
- OWASP Top 10
- Công cụ và cách cài
- Các bước kiểm thử bảo mật một ứng dụng

#### Phần 2: Demo trên EShop

- Injection với Semgrep
- Broken Access Control với OWASP ZAP
- Insecure Design với AI
- Quiz và hỏi đáp

## Slide 3: Kiểm thử bảo mật là gì?

*Lý thuyết 1: Kiểm thử bảo mật là gì | slide chính (phím M)*

Kiểm thử chức năng: Người dùng làm đúng việc của mình

Người mua (tài khoản test) → Xem đơn số 2 (đơn của chính mình) → Server trả 200 (Đúng: Thấy đơn của mình)

Kiểm thử bảo mật: Người dùng cố làm việc bị cấm

Người mua (tài khoản test) → Xem đơn số 1 (đơn của admin) → Server trả 200 (Sai: Phải từ chối (404))

Test bảo mật **đạt** khi cuộc tấn công **bị chặn**.

## Slide 4: Sáu nguyên tắc bảo mật

*Lý thuyết 1: Kiểm thử bảo mật là gì | slide chính (phím M)*

#### Confidentiality

Chỉ người được phép mới thấy dữ liệu.

#### Integrity

Dữ liệu không bị sửa trái phép.

#### Authentication

Kiểm đúng người dùng là ai.

#### Authorization

Chỉ cho làm việc đúng quyền.

#### Availability

Ứng dụng vẫn chạy khi bị lạm dụng.

#### Non-repudiation

Truy được ai đã làm việc gì.

## Slide 5: OWASP Top 10

*Lý thuyết 2: OWASP Top 10 | slide chính (phím M)*

OWASP là một cộng đồng mở về bảo mật ứng dụng. Bản Top 10 mới nhất là **2025**, lần ra thứ tám.

- 2,8 triệu+: ứng dụng góp dữ liệu kiểm thử
- 8 + 2: 8 mục chọn từ dữ liệu, 2 mục do cộng đồng bầu
- 10: câu hỏi tối thiểu khi kiểm thử một ứng dụng web

## Slide 6: OWASP Top 10:2025 và phạm vi của nhóm

*Lý thuyết 2: OWASP Top 10 | slide chính (phím M)*

**A01** (Broken Access Control)

**A02** (Security Misconfiguration)

**A03** (Software Supply Chain Failures)

**A04** (Cryptographic Failures)

**A05** (Injection)

**A06** (Insecure Design)

**A07** (Authentication Failures)

**A08** (Software or Data Integrity Failures)

**A09** (Security Logging and Alerting Failures)

**A10** (Mishandling of Exceptional Conditions)

Ô màu đậm là mục nhóm phụ trách. Từ bản 2025, SSRF nằm trong A01, nhóm kiểm riêng cả mục này.

## Slide 7: Các cách kiểm thử trong vòng đời phần mềm

*Lý thuyết 3: Công cụ | slide chính (phím M)*

**Thiết kế**Viết yêu cầu bảo mật

**Viết code****SAST (Static Application Security Testing)**: Đọc mã nguồn, không cần chạy ứng dụng

**Build****SCA (Software Composition Analysis)**: Kiểm thư viện có lỗi đã biết

**Kiểm thử****DAST (Dynamic Application Security Testing)**: Gửi request vào ứng dụng đang chạy**IAST (Interactive Application Security Testing)**: Agent theo dõi bên trong ứng dụng

**Vận hành**Ghi log, giám sát, cảnh báo

Lỗi tìm ra càng muộn thì sửa càng tốn. Đưa việc kiểm tra về các bước sớm gọi là **shift-left**.

## Slide 8: So sánh SAST, DAST và AI

*Lý thuyết 3: Công cụ*

#### SAST

**Người đọc bản vẽ.**

Thấy chỗ xây sai mà không cần vào nhà.

Không biết chủ nhà muốn gì.

#### DAST

**Người thử từng cánh cửa.**

Thấy cửa nào mở được thật.

Không thử cửa mà mình không tìm ra.

#### AI

**Người đối chiếu hợp đồng với nhà.**

Thấy chỗ làm khác yêu cầu.

Có thể nói sai rất tự tin.

Ba cách bổ sung cho nhau, kết luận cuối cùng vẫn là của người kiểm thử.

## Slide 9: Ví dụ: Một lỗi qua SAST và DAST

*Lý thuyết 3: Công cụ*

#### SAST: Đọc mã nguồn

#### DAST: Gửi request vào ứng dụng

![Finding của Semgrep ở dòng 144](img_html/inj_finding_144_short.png)

Output của Semgrep

![Response chứa email, mật khẩu, vai trò](img_html/inj_out_union.png)

Response khi gửi payload UNION vào ô tìm kiếm

**Biết:** File và dòng cần sửa (dòng 144)

**Biết:** Lỗi là thật, lộ email, mật khẩu, vai trò

**Chưa biết:** Có khai thác được không

**Chưa biết:** Lỗi nằm ở dòng nào

## Slide 10: Công cụ cho từng cách kiểm

*Lý thuyết 3: Công cụ | slide chính (phím M)*

| Cách | Công cụ phổ biến | Nhóm dùng |
| --- | --- | --- |
| **SAST** | Semgrep, CodeQL, Snyk Code | Semgrep |
| **DAST** | OWASP ZAP, Burp Suite, nuclei | OWASP ZAP |
| **SCA** | npm audit, Snyk Open Source | Không dùng |
| **AI** | Claude, ChatGPT, Gemini | Claude, so với ChatGPT và Gemini |

AI giúp phân loại cảnh báo, so yêu cầu với code, viết nháp PoC. Kết luận của AI phải kiểm lại bằng request thật.

## Slide 11: Cách cài đặt công cụ bằng Docker

*Lý thuyết 3: Công cụ | slide chính (phím M)*

1. Semgrep

```
docker pull semgrep/semgrep:1.180.0
docker run --rm semgrep/semgrep:1.180.0 semgrep --version
```

2. OWASP ZAP

```
docker pull ghcr.io/zaproxy/zaproxy:stable
docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version
```

3. ZAP Desktop, nếu cần giao diện (zaproxy.org/download, Java 17 trở lên)

## Slide 12: Vai trò của từng thành viên trong team

*Lý thuyết 3: Công cụ*

**Developer**Sửa lỗi SAST ngay khi mở pull request

**Tester**Viết abuse case, chạy DAST, viết PoC trước khi phát hành

**Security team**Pentest, chấm mức rủi ro để quyết định sửa gì trước

**SOC (Security Operations Center)**Theo dõi log, cảnh báo khi ứng dụng chạy thật

## Slide 13: Các bước kiểm thử bảo mật một ứng dụng web

*Lý thuyết 4: Kiểm thử bảo mật một ứng dụng | slide chính (phím M)*

**1. Hiểu**Đọc yêu cầu: Ai được làm gì

**2. Liệt kê**Mọi chỗ ứng dụng nhận dữ liệu: Route, form, tham số

**3. Hỏi**Mỗi loại lỗi OWASP một câu hỏi

**4. Công cụ**Thu hẹp chỗ cần xem

**5. Chứng minh**Request thật, báo cáo, sửa, chạy lại

Không biết thế nào là đúng thì không nhận ra chỗ sai, nên luôn bắt đầu từ yêu cầu.

## Slide 14: Thuật ngữ cơ bản

*Hành trang | slide chính (phím M)*

| Khái niệm | Nghĩa |
| --- | --- |
| **Vulnerability** (lỗ hổng) | Điểm yếu trong code hoặc cấu hình |
| **Payload** | Dữ liệu cố tình nhập để thử tấn công |
| **Exploit** (khai thác) | Dùng payload để gây hại thật |
| **PoC** (Proof of Concept) | Bằng chứng cho thấy lỗi khai thác được, người khác làm lại được |
| **Finding** (cảnh báo) | Một chỗ công cụ báo là có thể có lỗi |
| **False positive** | Cảnh báo sai, thực ra không có lỗi |
| **Triage** | Xem từng cảnh báo, quyết định thật hay sai |

## Slide 15: Phân loại cảnh báo (triage)

*Hành trang*

Mỗi cảnh báo nhận một trong ba nhãn, kèm lý do trích từ code:

#### REAL

Dòng 144 ghép chữ tìm kiếm vào SQL.

Việc cần làm: Viết PoC rồi sửa.

#### FALSE POSITIVE

Báo thiếu chống CSRF, nhưng token nằm trong header.

Việc cần làm: Ghi lý do, bỏ qua.

#### NEED MORE INFO

Callback nhận `err` nhưng không xử lý.

Việc cần làm: Tìm cách tái hiện.

"Chưa đủ thông tin" nghĩa là phải đi xem tiếp, không có nghĩa là an toàn.

## Slide 16: Injection

*slide chính (phím M)*

Lỗ hổng 1

Injection

**Injection** (A05): Dữ liệu người dùng nhập bị ghép vào câu lệnh, rồi được chạy như một phần của lệnh. Trên EShop có hai dạng: SQL injection và XSS.

**Trang thông tin**[OWASP A05:2025 Injection](https://top10.owasp.org/2025/A05_2025-Injection/), [CWE-89](https://cwe.mitre.org/data/definitions/89.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html)

**Lỗ hổng thực tế**[CVE-2023-34362](https://nvd.nist.gov/vuln/detail/CVE-2023-34362) (MOVEit, SQL injection), [CVE-2024-4439](https://nvd.nist.gov/vuln/detail/CVE-2024-4439) (WordPress, XSS)

**Bài báo**[P1] Splendor: Static Detection of Stored XSS in Modern Web Applications, ISSTA 2023, [doi:10.1145/3597926.3598116](https://doi.org/10.1145/3597926.3598116)

## Slide 17: Khái niệm SQL injection và XSS

*Lỗ hổng 1: Injection | Loại lỗ hổng | slide chính (phím M)*

**SQL injection** (CWE-89): Nội dung người dùng gõ được ghép thẳng vào câu SQL, nên sửa được điều kiện của câu truy vấn.

#### Ví dụ trên EShop: Ô tìm kiếm sản phẩm (`server.js:144`)

```
const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
```

Gõ `' OR '1'='1` thì câu thành `... LIKE '%' OR '1'='1%'`: Điều kiện luôn đúng, trả về cả 5 sản phẩm.

**XSS** (Cross-site Scripting, CWE-79): Trang web in nội dung người dùng nhập ra như HTML, nên trình duyệt chạy nó như script. Có hai dạng:

#### Reflected XSS

Mã độc nằm trong link. Server in lại ngay trong trang trả về.

Ngoài EShopLink `/search?term=<script>...</script>`: Trang in lại `You searched for: <script>...</script>`, script chạy trên máy người bấm link. (Nguồn: [PortSwigger](https://portswigger.net/web-security/cross-site-scripting/reflected))

#### Stored XSS

Mã độc được lưu vào database. Trang in ra mỗi lần có người mở, kể cả người khác.

EShop (`App.jsx:27`): `__html: `Chào, ${user.name}``. Đặt tên là `<img src=x onerror=alert(1)>` thì script chạy mỗi lần trang hiện tên.

## Slide 18: Output tester cần

*Lỗ hổng 1: Injection | Output tester cần | slide chính (phím M)*

![Một finding của Semgrep ở server.js dòng 144](img_html/inj_finding_144_file_marked.png)

Ví dụ một output (finding) của Semgrep cho dòng 144.

|  | Output phải có | Trong ví dụ trên |
| --- | --- | --- |
| 1 | Đúng file và dòng | `eshop-sut/backend/server.js`, dòng `144` và đoạn code |
| 2 | Loại lỗi và mức độ | Tên rule `eshop-sqli-template-string`, mức `ERROR` (ba dấu `❯❯❱` trước tên rule). Dòng `Blocking` có ở mọi finding, không phải mức độ |
| 3 | Vì sao nguy hiểm | User input reaches the query unparameterised -> SQL injection |
| 4 | Cách sửa | Use a parameterised query with `?` placeholders |
| 5 | Chạy lại được mỗi khi code đổi | Gõ lại **một lệnh** là quét lại. Có lỗi thì lệnh báo thất bại (exit code `1`), nên CI tự chặn được. |

## Slide 19: Liệt kê chỗ dữ liệu đi vào câu lệnh

*Lỗ hổng 1: Injection | Cách tiếp cận*

Bước đầu là **liệt kê** mọi chỗ dữ liệu đi vào câu lệnh, vì:

- Dữ liệu đi đường nào cũng chỉ gây hại khi tới câu SQL hoặc HTML.
- Nhìn cách viết câu lệnh là biết dữ liệu bị ghép thẳng hay được gửi riêng.
- OWASP hướng dẫn: Trước khi thử, phải biết lúc nào ứng dụng làm việc với database ([WSTG-INPV-05](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/07-Input_Validation_Testing/05-Testing_for_SQL_Injection/)).

Lệnh liệt kê và kết quả: 36 lệnh gọi database, 4 chỗ in HTML thô

![Kết quả liệt kê 36 lệnh gọi database và 4 chỗ in HTML thô](img_html/inj_list_db_html.png)

## Slide 20: Lọc chỗ cần xem kỹ

*Lỗ hổng 1: Injection | Cách tiếp cận*

- **Loại:** Câu lệnh là chuỗi cố định, dữ liệu gửi riêng qua dấu `?`. Người dùng không sửa được câu lệnh.
- **Giữ lại xem kỹ:** Câu lệnh có phần ghép từ biến.
- **Lọc bằng gì:** Đọc output của `grep` và xem từng câu lệnh bằng mắt. Tiêu chí này sau đó được viết thành rule Semgrep (phần Tự viết rule) để máy lọc lại mỗi khi code đổi.
- **Kết quả:** 36 lệnh gọi database còn **2** chỗ; 4 chỗ in HTML thô giữ cả **4**.

| Chỗ | Code | Kết luận |
| --- | --- | --- |
| `server.js:144` | `LIKE '%${searchQuery}%'` | **Có lỗi**: Ghép thẳng từ khóa vào câu SQL |
| `server.js:131` | `query += " WHERE id = ?"; params.push(req.user.id);` | **An toàn**: Chỉ nối đoạn cố định, giá trị đi riêng qua `?` |
| `App.jsx:27` | `__html: `Chào, ${user.name}`` | **Có lỗi**: In tên người dùng như HTML |
| `Home.jsx:64` | `__html: search` | **Có lỗi**: In từ khóa tìm kiếm như HTML |
| `Home.jsx:71` | `__html: errorHtml` | **Có lỗi**: In thông báo lỗi như HTML |
| `admin App.jsx:801` | `__html: o.shipping_address` | **Có lỗi**: In địa chỉ giao hàng như HTML |

## Slide 21: Kết quả đúng theo đặc tả

*Lỗ hổng 1: Injection | Cách tiếp cận*

Với 5 chỗ có lỗi, tra đặc tả EShop để biết code đúng phải viết thế nào:

| Chỗ và code hiện tại | Đặc tả EShop | Code an toàn phải |
| --- | --- | --- |
| `server.js:144` `LIKE '%${searchQuery}%'` | SEC-05: Không nối chuỗi vào truy vấn | Gửi từ khóa riêng: `LIKE '%' \|\| ? \|\| '%'` |
| `App.jsx:27` `__html: `Chào, ${user.name}`` | SEC-04: Phải escape khi hiển thị | In dạng văn bản: `Chào, {user.name}` |
| `Home.jsx:64` `__html: search` | SEC-04, FR-05: Hiển thị an toàn | In dạng văn bản: `{search}` |
| `Home.jsx:71` `__html: errorHtml` | SEC-04: Không dùng `innerHTML` | Chỉ in một thông báo chung |
| `App.jsx:801` (admin) `__html: o.shipping_address` | SEC-04, FR-18: Hiển thị an toàn | In dạng văn bản: `{o.shipping_address}` |

## Slide 22: Tiêu chí chọn công cụ

*Lỗ hổng 1: Injection | Tiêu chí chọn công cụ | slide chính (phím M)*

Để ra được output tester cần, công cụ phải (theo tài liệu OWASP và các bài báo):

|  | Công cụ phải | Vì sao | Nguồn |
| --- | --- | --- | --- |
| **1** | Đọc mã nguồn, chỉ ra dòng cần xem | Kết hợp đọc code và kiểm thử là tốt nhất | [OWASP A05:2025](https://top10.owasp.org/2025/A05_2025-Injection/) |
| **2** | Soát hết các chỗ gọi database | Phải biết lúc nào ứng dụng gọi tới | [WSTG-INPV-05](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/07-Input_Validation_Testing/05-Testing_for_SQL_Injection/) |
| **3** | Theo dữ liệu từ ô nhập tới câu lệnh | Xét xem dữ liệu có đến từ người dùng | [[P10]](https://doi.org/10.1145/3656394) |
| **4** | Nối chỗ lưu với chỗ hiển thị | Stored XSS cần ít nhất hai request | [WSTG-INPV-02](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/07-Input_Validation_Testing/02-Testing_for_Stored_Cross_Site_Scripting/) |
| **5** | Hiểu ngôn ngữ, thư viện dự án | Mỗi nơi gọi database theo cách riêng | [[P1]](https://doi.org/10.1145/3597926.3598116) |

Semgrep đạt tiêu chí 1, 2, 5 và chạy ngay trên máy, nên nhóm chọn Semgrep.

[P1] Splendor: Static Detection of Stored XSS in Modern Web Applications, ISSTA 2023. [P10] Efficient Static Vulnerability Analysis for JavaScript with Multiversion Dependency Graphs (Graph.js), PLDI 2024.

## Slide 23: Cách Semgrep hoạt động

*Lỗ hổng 1: Injection | Công cụ | slide chính (phím M)*

Rule (mẫu code + lời khuyên) → Semgrep (đọc mã nguồn) → Finding (file, dòng, đoạn code)

#### Rule

Quy tắc công cụ dùng để quyết định khi nào báo cảnh báo. Với Semgrep: Một mẫu code nguy hiểm kèm lời khuyên cách sửa.

#### Ruleset

Một nhóm rule có sẵn, ví dụ `p/owasp-top-ten`.

#### Finding

Cảnh báo của Semgrep: Một chỗ trong code khớp với rule.

## Slide 24: Rule có sẵn của Semgrep

*Lỗ hổng 1: Injection | Rule có sẵn | slide chính (phím M)*

**Khái niệm:** Rule do Semgrep và cộng đồng viết sẵn, mỗi rule là một đoạn YAML (cùng dạng với rule nhóm tự viết). Nhiều rule gom lại thành **ruleset**.

**Nơi lấy:** Semgrep Registry ([semgrep.dev/r](https://semgrep.dev/r)), tìm theo ngôn ngữ, framework, loại lỗi.

**Cách dùng:** Đưa vào `--config` theo một trong hai cách:

| `p/owasp-top-ten` | Tên ruleset trên Registry |
| --- | --- |
| `scripts/semgrep_eshop_rules.yaml` | Đường dẫn tới file YAML trên máy |

**Cài đặt:** Không cần cài. Mỗi lần quét, Semgrep tải ruleset từ Registry nên cần có mạng. Bản miễn phí bỏ qua rule Pro: 2360 − 1800 = **560** rule, khớp dòng "560 Code rules" khi nhóm quét.

![Trang ruleset owasp-top-ten trên Semgrep Registry](img_html/inj_registry_owasp.png)

Trang ruleset `owasp-top-ten` trên Registry: Lệnh dùng ruleset, 1800 trên 2360 rule là Pro.

## Slide 25: Cấu trúc một rule

*Lỗ hổng 1: Injection | Cấu trúc rule | slide chính (phím M)*

Rule XSS của nhóm (`scripts/semgrep_eshop_rules.yaml`, dòng 41 đến 58):

![Rule XSS, các phần được khoanh và chú thích](img_html/inj_rule_xss_callout.png)

- Trong `pattern`: `$X` khớp với bất kỳ giá trị nào, `...` bỏ qua phần ở giữa.
- Bắt buộc: `id`, `message`, `severity`, `languages` và một mẫu. `metadata` (CWE, OWASP) không bắt buộc.
- Thử nhanh một rule trên [Semgrep Playground](https://semgrep.dev/playground).

## Slide 26: Quét bằng rule có sẵn

*Lỗ hổng 1: Injection | Demo 1: Lần quét đầu*

1. Vào thư mục gốc của repo, chạy Semgrep trên backend và hai frontend

```
docker run --rm -v "$PWD:/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep scan --config p/owasp-top-ten \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

2. Đọc khung **Scan Summary**: Số rule đã chạy, số file đã đọc, số finding

Kết quả: 75 rule, 50 file, 3 finding. Cả ba là cùng một khóa JWT viết cứng

![Kết quả: 75 rule, 50 file, 3 finding. Cả ba là cùng một khóa JWT viết cứng](deck/img/semgrep_owasp_summary_marked.png)

3. Mở đúng file và dòng của từng finding để xem code

## Slide 27: Lý do rule có sẵn bỏ sót dòng 144

*Lỗ hổng 1: Injection | Phân tích*

Lỗi SQL injection ở ô tìm kiếm sản phẩm (`server.js:144`) không có trong 3 finding. Semgrep chỉ báo những mẫu nó có rule.

![server.js dòng 142 đến 145](img_html/inj_code_144.png)

- 1 / 13: Ruleset công khai bắt được dòng 144 (chỉ `p/expressjs`)
- 0 / 13: Ruleset báo 4 chỗ in HTML thô

Tên bộ rule có chữ "OWASP" không có nghĩa nó bắt được mọi lỗi OWASP.

## Slide 28: Tự viết rule

*Lỗ hổng 1: Injection | Demo 2: Tự viết rule | slide chính (phím M)*

Rule SQL injection của nhóm: Tìm chuỗi trong dấu backtick có `SELECT`, `INSERT`, `UPDATE` hoặc `DELETE` và có `${`.

![Rule SQL injection của nhóm](img_html/inj_rule_sqli.png)

`scripts/semgrep_eshop_rules.yaml` dòng 20 đến 33. Dòng 24 đến 26 là lời khuyên cho tester, dòng 33 là mẫu cần tìm.

Quét EShop bằng file rule này: Dùng đúng lệnh ở slide **Quét bằng rule có sẵn**, chỉ đổi `--config p/owasp-top-ten` thành `--config scripts/semgrep_eshop_rules.yaml`. Kết quả lúc quay demo (file có 3 rule) là 20 finding; nay file có 5 rule, quét ra 39 finding:

- 1: SQL injection, dòng 144
- 4: Chỗ in HTML thô (XSS)
- 15: Chỗ gửi lỗi SQL về client (A10)

## Slide 29: Tùy chỉnh rule có sẵn

*Lỗ hổng 1: Injection | Tùy chỉnh rule*

Khi rule có sẵn bỏ sót hoặc báo nhầm, sửa lại cho khớp cách viết code của dự án. Nhóm không có rule gần đúng để sửa, nên viết mới. Ví dụ với rule XSS:

![Rule XSS của nhóm, dòng 41 đến 58](img_html/inj_rule_xss.png)

`scripts/semgrep_eshop_rules.yaml` dòng 41 đến 58

![File test của rule XSS](img_html/inj_test_xss.png)

`scripts/tests/eshop_xss.test.jsx`

| Bước tùy chỉnh | Rule XSS của nhóm |
| --- | --- |
| 1. Lấy YAML của rule gần đúng trên Registry | Bỏ qua: Các ruleset nhóm đã thử đều không bắt được 4 chỗ `dangerouslySetInnerHTML` |
| 2. Sửa mẫu cho đúng cách viết code | Dòng 55 đến 56: Tìm `dangerouslySetInnerHTML` có `__html` là giá trị bất kỳ (`$X`) |
| 3. Thêm `pattern-not` | Dòng 58: Bỏ qua khi `__html` là chữ viết sẵn, người dùng không sửa được |
| 4. Sửa `severity`, `message` | Dòng 43 đến 47: Mức `ERROR`, lời khuyên in bằng `{value}` |
| 5. Viết file test, chạy `semgrep --test` | 2 test case lỗi phải bị bắt (`ruleid`), 1 test case chữ viết sẵn không được bắt (`ok`): `1/1 All tests passed` |

## Slide 30: Kiểm thử rule

*Lỗ hổng 1: Injection | Demo 3: Data-driven*

Viết file code mẫu, gắn **nhãn** ở dòng ngay trên mỗi dòng cần kiểm:

![File test có nhãn](img_html/inj_test_labels.png)

`scripts/tests/eshop_rules.test.js` dòng 11 đến 17

| `// ruleid: <tên rule>` | Dòng dưới **phải** bị rule bắt. Không bắt là bỏ sót (false negative). |
| --- | --- |
| `// ok: <tên rule>` | Dòng dưới **không được** bị bắt. Bắt là báo nhầm (false positive). |

![semgrep --test ra 2/2](img_html/inj_test_2of2.png)

`semgrep --test` chạy rule trên file mẫu rồi so với từng nhãn. `2/2`: File này kiểm 2 rule (SQL injection, lộ lỗi SQL), cả 2 rule đều bắt đúng các dòng `ruleid` và bỏ qua các dòng `ok`.

## Slide 31: Record & Playback và Checkpoints với Semgrep

*Lỗ hổng 1: Injection | Demo 3: Record & Playback, Checkpoints*

**Record & Playback:** Rule lưu trong một file. Lần nào cũng quét lại y hệt bằng cùng file, cùng phiên bản Semgrep `1.180.0`.

**Checkpoints:** Thêm `--error`: Có finding thì lệnh báo thất bại (exit code `1`), CI dùng để chặn merge.

1. Quét bằng file rule của nhóm, thêm `--error`

```
docker run --rm -v "$PWD:/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep scan --error --config scripts/semgrep_eshop_rules.yaml \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

2. Xem exit code bằng `echo $?`: Có finding nên ra `1`

![20 finding, echo $? ra 1](img_html/inj_exit1_short.png)

## Slide 32: Xác nhận bằng PoC

*Lỗ hổng 1: Injection | Demo 4: Xác nhận bằng PoC*

1. Tạo lại dữ liệu và chạy backend

```
cd eshop-sut/backend && node database.js && node server.js
```

2. Mở terminal khác ở thư mục gốc repo, chạy PoC

```
python scripts/poc_injection.py
```

3. Đọc kết quả từng case: Mỗi case có một `CHECKPOINT`, cả 5 case đều `PASS`

![Kết quả PoC case SQLi-2 và SQLi-3](img_html/inj_poc_sqli.png)

## Slide 33: Kết quả: SQL injection

*Lỗ hổng 1: Injection | Kết quả | slide chính (phím M)*

EShop ghép thẳng nội dung người dùng gõ vào câu SQL:

```
`SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`   // server.js:144
```

| Người dùng gõ | Database hiểu thành | Kết quả thật (curl tới `/api/products`) |
| --- | --- | --- |
| `iPhone` | Tìm sản phẩm tên có "iPhone" | ![1 sản phẩm](img_html/inj_out_iphone.png) |
| `' OR '1'='1` | Tìm sản phẩm, hoặc điều luôn đúng | ![Cả 5 sản phẩm](img_html/inj_out_or.png) |
| `zzz' UNION SELECT ... FROM users` | Ghép thêm bảng người dùng | ![Email, mật khẩu, vai trò](img_html/inj_out_union.png) |

**UNION**: Ghép thêm kết quả của một câu `SELECT` khác vào kết quả trả về. Ở đây bảng `users` được ghép vào danh sách sản phẩm.

## Slide 34: Kết quả: Stored XSS

*Lỗ hổng 1: Injection | Kết quả*

**Bước 1:** Đăng ký tài khoản có tên chứa mã script. Tên được lưu vào database.

**Bước 2:** Đăng nhập. Trang in lời chào bằng HTML thô, nên trình duyệt chạy script nằm trong tên:

![App.jsx dòng 27](img_html/inj_html_27.png)

![Script chạy và đọc được token đăng nhập](img_html/xss_stored_banner_masked.png)

Kết quả: Script chạy và đọc được token đăng nhập (đã che MSSV và token)

Đây là self-XSS: Tên chỉ hiện cho chính người đặt tên, nên script chạy trong phiên của người đó.

## Slide 35: Sửa lỗi và kiểm lại

*Lỗ hổng 1: Injection | Sửa và kiểm lại*

#### Trước

```
LIKE '%${searchQuery}%'
```

Nội dung người dùng gõ trở thành một phần của lệnh.

#### Sau

```
LIKE '%' || ? || '%'
```

Dấu `?` giữ chỗ, giá trị được gửi riêng.

Chạy lại cùng các payload trên database mẫu: Tìm kiếm bình thường vẫn đúng, payload tấn công trả về **0 dòng**.

![Kết quả trước và sau khi sửa](img_html/inj_fix_check.png)

Chạy câu SQL cũ và câu đã sửa với cùng 3 input

Với XSS: In tên bằng `{user.name}` thay cho HTML thô, React tự escape.

## Slide 36: Giới hạn và best practice khi dùng Semgrep

*Lỗ hổng 1: Injection | Giới hạn và best practice*

| Dễ hiểu sai | Nên làm |
| --- | --- |
| **"0 finding" là an toàn**EShop: Ruleset OWASP im lặng với SQL injection dòng 144 và 4 chỗ XSS | Chạy nhiều ruleset; tự viết rule cho dự án và test rule |
| **Semgrep biết dữ liệu đến từ đâu**EShop: Báo cả 4 chỗ in HTML, không biết chỗ nào nhận dữ liệu người dùng | Mở code, chứng minh bằng PoC |
| **Rule bắt được mọi loại lỗi**EShop: Import dở dang, quên kiểm `err` không bắt được | Dùng thêm grep và đọc code cho lỗi logic |
| **Nối chuỗi là có lỗi**EShop: Câu SQL cập nhật hồ sơ có nối chuỗi, nhưng chỉ nối đoạn cố định nên an toàn | Xem thứ được nối có phải dữ liệu người dùng |

## Slide 37: Broken Access Control

*slide chính (phím M)*

Lỗ hổng 2

Broken Access Control

A01: Người dùng làm được việc mình không được phép

**Trang thông tin**[OWASP A01:2025 Broken Access Control](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/), [API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/), [CWE-285](https://cwe.mitre.org/data/definitions/285.html), [CWE-200](https://cwe.mitre.org/data/definitions/200.html)

**Lỗ hổng thực tế**[CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927), [CVE-2024-51479](https://nvd.nist.gov/vuln/detail/CVE-2024-51479) (Next.js)

**Bài báo**[P2] BACScan, CCS 2025, [doi:10.1145/3719027.3744825](https://doi.org/10.1145/3719027.3744825) [P3] BolaRay, CCS 2024, [doi:10.1145/3658644.3690227](https://doi.org/10.1145/3658644.3690227) [P4] Mass Assignment in RESTful APIs, ICSE 2023, [arXiv:2301.01261](https://arxiv.org/abs/2301.01261)

## Slide 38: Khái niệm lỗi phân quyền

*Lỗ hổng 2: Phân quyền | Loại lỗ hổng | slide chính (phím M)*

Người dùng làm được việc không đúng quyền của mình, vì server không kiểm tra người gửi request có được phép làm việc đó hay không. Có 3 dạng:

| Dạng | Nghĩa là | Ví dụ trên EShop |
| --- | --- | --- |
| **BFLA** (Broken Function Level Authorization) | Gọi được chức năng dành cho vai trò khác | User thường gọi `GET /api/admin/users`, server trả danh sách user |
| **BOLA** (Broken Object Level Authorization) | Đọc, sửa, xóa được dữ liệu của người khác chỉ bằng cách đổi id của dữ liệu trong request (trên URL, query hoặc body JSON) | Đăng nhập tài khoản B, gọi `GET /api/orders/1` (đơn của A), vẫn đọc được |
| **BOPLA** (Broken Object Property Level Authorization) | Đọc hoặc sửa được một **thuộc tính bị cấm** (như mật khẩu, vai trò) của dữ liệu, chỉ bằng cách xem response hoặc thêm thuộc tính đó vào request | Thêm một dòng `"role": "admin"` vào request sửa hồ sơ cá nhân (`PUT /api/users/me`): User thường trở thành admin |

## Slide 39: Output tester cần

*Lỗ hổng 2: Phân quyền | Output tester cần | slide chính (phím M)*

Ví dụ một output của ZAP: User thường xem được danh sách user của admin.

Dòng output của ZAP trong file kết quả đã lưu

![Output ZAP: GET /api/admin/users Expected 403 Received 200](img_html/zap_output_admin_users_marked.png)

|  | Output phải có | Trong ví dụ trên |
| --- | --- | --- |
| 1 | Request nào | `GET /api/admin/users` |
| 2 | Gửi bằng danh tính nào | Token của user thường |
| 3 | Kết quả mong đợi theo quy định | `403` (SEC-03: API admin phải kiểm vai trò admin) |
| 4 | Kết quả thực tế | `200`: Server trả danh sách user |
| 5 | Chạy lại được sau khi sửa | Chạy lại đúng plan đó; nhận `403` là đã hết lỗi |

## Slide 40: Dấu hiệu lỗi phân quyền

*Lỗ hổng 2: Phân quyền | Dấu hiệu*

| Nơi nhìn | Dấu hiệu | Ví dụ trên EShop |
| --- | --- | --- |
| **Đặc tả** | Quy định vai trò nào được dùng chức năng nào, được xem dữ liệu của ai. Hệ thống làm khác quy định là lỗi | SEC-03: Chỉ admin được xem danh sách user |
| **Giao diện** | Chức năng bị ẩn hoặc chặn theo vai trò. Chặn ở giao diện không có nghĩa là server cũng chặn | Trang admin từ chối user thường lúc đăng nhập, nhưng API admin vẫn trả dữ liệu |
| **Request, response** | Request chứa id dễ đoán của dữ liệu (như 1, 2, 3); body gửi được trường nhạy cảm; response trả thừa trường; đổi danh tính vẫn nhận 200 | `GET /api/orders/1`: Đổi 1 thành 2 vẫn đọc được đơn của người khác |
| **Code** | Route thiếu bước kiểm tra quyền | Thiếu kiểm tra vai trò, thiếu điều kiện chủ đơn |

Lỗi phân quyền lộ ra khi **so sánh**: Cùng một request, đổi **người gửi** hoặc đổi **dữ liệu được hỏi**, rồi xem server có trả lời khác đi không. Đáp án để so là **đặc tả**: Ai được làm gì, với dữ liệu nào.

## Slide 41: Dấu hiệu lỗi phân quyền trong code

*Lỗ hổng 2: Phân quyền | Dấu hiệu*

![server.js dòng 344 đến 349 và 494 đến 499](img_html/a01_code_344_494.png)

Đọc đơn hàng: Không kiểm tra đăng nhập, không kiểm tra chủ đơn

Xem danh sách user: Chỉ kiểm tra token, không kiểm tra vai trò admin

#### Trong code

Chỗ nguy hiểm là bước kiểm tra quyền bị **thiếu**, không phải một dòng viết sai. Muốn thấy, phải so từng route với quy định quyền của route đó.

## Slide 42: Liệt kê API

*Lỗ hổng 2: Phân quyền | Cách tiếp cận*

Bước đầu là **liệt kê** mọi API của backend, vì:

- Web shop và trang admin đều gọi chung một backend. Giấu nút trên giao diện không chặn được người gọi thẳng API.
- Lỗi cần tìm là một bước kiểm tra bị thiếu, nên phải có đủ danh sách chỗ cần kiểm.
- OWASP hướng dẫn liệt kê entry point trước khi kiểm thử ([WSTG-INFO-06](https://owasp.org/www-project-web-security-testing-guide/v42/4-Web_Application_Security_Testing/01-Information_Gathering/06-Identify_Application_Entry_Points)).

Lệnh liệt kê và kết quả: 31 route

![Kết quả liệt kê 31 route của backend](img_html/a01_routes_31.png)

## Slide 43: Chọn route cần kiểm

*Lỗ hổng 2: Phân quyền | Cách tiếp cận*

Phân loại 31 route vào 3 dạng lỗi, chọn 17 route liên quan đến quyền:

|  | Route có đặc điểm | Số |
| --- | --- | --- |
| 1 | Chức năng dành cho admin: **BFLA** | **13** |
| 2 | Có mã đơn hàng của người dùng: **BOLA** | **2** |
| 3 | Đọc, sửa hồ sơ của chính mình: **BOPLA** | **2** |

![17 route được chọn, đánh số theo dạng lỗi](img_html/a01_routes_17_marked.png)

Kiểm sai quyền ở 17 route này có thể làm lộ hoặc sửa dữ liệu của người dùng.

## Slide 44: Kết quả đúng theo đặc tả

*Lỗ hổng 2: Phân quyền | Cách tiếp cận*

Với mỗi route, kiểm tra đặc tả liên quan:

| Route | Đặc tả EShop | Server an toàn phải trả |
| --- | --- | --- |
| `GET /api/admin/users` | SEC-03: Phải kiểm vai trò admin | User thường: **403** |
| `POST /api/products` | SEC-02: Phải có token hợp lệ | Không đăng nhập: **401** |
| `GET /api/orders/:id` | SEC-02: Phải có token hợp lệ | Đơn của người khác: **404** |
| `PUT /api/users/me` | SEC-06: Không được đổi `role` | Gửi kèm `role`: **400** |

## Slide 45: Tiêu chí chọn công cụ

*Lỗ hổng 2: Phân quyền | Tiêu chí chọn công cụ | slide chính (phím M)*

Lấy từ hướng dẫn kiểm thử của OWASP và các bài báo về loại lỗi này:

|  | Công cụ phải | Vì sao | Nguồn |
| --- | --- | --- | --- |
| **1** | Gửi lại cùng request bằng danh tính khác | Lỗi chỉ lộ khi so câu trả lời giữa các người dùng | [WSTG-ATHZ-02](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/) |
| **2** | Đổi id của dữ liệu trong request | Thử đọc dữ liệu của người khác | [WSTG-ATHZ-04](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/04-Testing_for_Insecure_Direct_Object_References/) |
| **3** | Thêm, sửa trường trong request | Thử ghi trường chỉ được đọc | [[P4] Mass Assignment](https://arxiv.org/abs/2301.01261) |
| **4** | Kiểm cả thao tác sửa dữ liệu | Chỉ so nội dung trả về thì bỏ sót thao tác ghi | [[P2] BACScan](https://doi.org/10.1145/3719027.3744825) |
| **5** | Biết ai được làm gì với đối tượng nào | Phải có quy tắc đúng mới kết luận được | [[P3] BolaRay](https://doi.org/10.1145/3658644.3690227) |

ZAP đạt bốn trong năm tiêu chí và chạy lại được nhiều lần, nên nhóm chọn ZAP.

[P2] BACScan: Dò lỗi phân quyền từ bên ngoài, cả thao tác đọc lẫn sửa (CCS 2025) [P3] BolaRay: Tìm chỗ đọc đối tượng thiếu kiểm chủ sở hữu (CCS 2024) [P4] Mass Assignment: Thử ghi trường chỉ được đọc trong REST API (ICSE 2023)

## Slide 46: Cách ZAP hoạt động

*Lỗ hổng 2: Phân quyền | Công cụ*

ZAP đứng giữa trình duyệt và EShop: Ghi, xem, sửa và gửi lại mọi request.

Trình duyệt (hoặc script) → ZAP (ghi, xem, sửa, gửi lại) → EShop (đang chạy)

#### Spider

Đi tìm các URL của app.

Ví dụ: Từ `:3000` chỉ tìm ra `/`, `/api`, `/api/products`

#### Passive scan

Chỉ xem response, không tấn công.

Ví dụ: Thấy response của `/api/products` thiếu header `X-Content-Type-Options`

#### Active scan

Gửi dữ liệu tấn công vào app.

Ngoài EShopVí dụ: Gửi `' OR '1'='1` vào tham số để thử SQL injection. Nhóm không dùng cho A01

#### Alert

Cảnh báo, kèm mức rủi ro và evidence.

Ví dụ: "Password field exposed in API response", mức High, evidence `"password"`

## Slide 47: Quét baseline

*Lỗ hổng 2: Phân quyền | Demo 1: Baseline scan*

1. Quét API: ZAP tìm URL rồi chỉ xem response, không gửi dữ liệu tấn công

```
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:3000/api/products -I -r zap_baseline_api.html
```

`-t`: URL cần quét. `-r`: file report. `-I`: không báo lỗi khi chỉ có cảnh báo

Chạy ở thư mục gốc repo, khi backend đang chạy ở `:3000`. Report ghi vào thư mục đang đứng.

Windows, macOS: Bỏ `--network host`, thay `localhost` bằng `host.docker.internal`

2. Đọc bảng **Alerts** trong `zap_baseline_api.html`, rồi kiểm lại header bằng request thật

```
curl -I http://localhost:3000/api/products
```

Kết quả: 6 loại cảnh báo, đều về header HTTP

![Kết quả: 6 loại cảnh báo, đều về header HTTP](deck/img/zap_api_alerts.png)

Web shop `:5173` và trang admin `:5174` (thêm `-j`): 10 và 14 loại cảnh báo, 0 lỗi phân quyền.

## Slide 48: Giới hạn của quét baseline

*Lỗ hổng 2: Phân quyền | Baseline scan*

Vì sao baseline không thấy lỗi phân quyền nào?

EShop (API, web, admin) → Baseline scan (không đăng nhập, không tấn công) → Report (0/5 lỗi phân quyền)

▼

▼

**1. Spider**

Đi theo link để tìm URL của app.

Thiếu: API trả JSON, không có link, EShop không có OpenAPI. Chỉ tới `/`, `/api`, `/api/products`. Trang admin: Chưa đăng nhập, chỉ thấy form đăng nhập.

**2. Passive scan**

Chỉ đọc từng response, không gửi tấn công.

Thiếu: Không thử user khác, không biết ai được xem gì. "200 OK" trông hoàn toàn bình thường.

Muốn ZAP tìm ra, ta phải cho nó **2 thứ**: Thêm 1 danh tính, và câu trả lời mà server an toàn phải đưa ra.

Report không báo lỗi liên quan đến phân quyền không có nghĩa là app không có lỗi phân quyền.

## Slide 49: Record & Playback: Ghi lại request

*Lỗ hổng 2: Phân quyền | Demo 2: Record & Playback | slide chính (phím M)*

**Record:** ZAP ghi lại mọi request trình duyệt gửi qua nó (tab History).

**Playback:** Gửi lại đúng request đã ghi, có thể đổi một phần, ví dụ đổi token.

1. Mở trang admin `http://localhost:5174` qua ZAP Desktop: **Quick Start → Manual Explore** → **Launch Browser**

![Manual Explore trong ZAP Desktop](img_html/zap_manual_explore_marked.png)

2. **Record:** Đăng nhập admin, mở danh sách user. Tab History ghi lại request (dòng 451)

![ZAP History: GET /api/admin/users 200 OK, dòng 451](img_html/zap_a01_history_admin_users_marked.png)

## Slide 50: Record & Playback: Gửi lại request

*Lỗ hổng 2: Phân quyền | Demo 2: Record & Playback*

3. Đăng nhập user thường. Tab History: Chọn dòng `POST /api/login` → tab **Response** → sao chép giá trị `token`

4. **Playback:** Chuột phải request của admin → **Open in Requester Tab**, xóa `If-None-Match`, thay token rồi bấm **Send**

![Hộp thoại gửi lại request, nút Send](img_html/zap_requester_send_marked.png)

Server trả **200 OK**, đúng ra phải là **403**: Lỗi BFLA (lỗi chức năng)

## Slide 51: Checkpoints: Viết plan

*Lỗ hổng 2: Phân quyền | Demo 3: Checkpoints | slide chính (phím M)*

**Checkpoints:** Ghi sẵn mã trạng thái mong đợi cho mỗi request. Server trả mã khác thì ZAP báo lỗi. Công cụ: Automation Framework có sẵn trong ZAP, đọc file `plan.yaml`.

1. Lấy token của user thường, sao chép giá trị `token` trong kết quả

![Kết quả đăng nhập, khoanh giá trị token](img_html/zap_login_token_marked.png)

2. Tạo file `plan.yaml`, dán token thật vào header (ZAP không tự thay `${...}`)

```
jobs:
  - type: requestor
    requests:
      - url: http://localhost:3000/api/admin/users 1
        method: GET
        headers: ["Authorization:Bearer <dán token>"] 2
        responseCode: 403 3
```

1Request cần kiểm

2Gửi bằng token của user thường

3**Checkpoint:** Mã server an toàn phải trả. Nhận mã khác thì ZAP báo lỗi

## Slide 52: Checkpoints: Chạy plan

*Lỗ hổng 2: Phân quyền | Demo 3: Checkpoints*

3. Chạy plan ở thư mục chứa `plan.yaml`

```
docker run --rm --network host -v "$PWD":/zap/wrk ghcr.io/zaproxy/zaproxy:stable \
  zap.sh -cmd -autorun /zap/wrk/plan.yaml
```

`-autorun`: chạy plan rồi thoát. Windows, macOS: Bỏ `--network host`, thay `localhost` bằng `host.docker.internal`

4. Đọc output: Dòng `Expected … Received …` là chỗ lệch, tức là lỗi

Mong đợi 403, nhận về 200: Lỗi BFLA (lỗi chức năng), user thường xem được danh sách user

![Expected : 403 Received : 200](deck/img/zap_a01_checkpoint_one.png)

## Slide 53: Data-driven với Fuzzer: Chuẩn bị

*Lỗ hổng 2: Phân quyền | Demo 4: Data-driven*

**Data-driven:** Tách dữ liệu test ra file riêng, cùng 1 request chạy lần lượt với từng dòng. Thêm test case chỉ cần thêm dòng.

**Fuzzer:** Chức năng của ZAP gửi lại 1 request nhiều lần, mỗi lần thay một vị trí trong request (ví dụ mã đơn) bằng 1 giá trị lấy từ file, rồi liệt kê response của từng lần.

1. Chuẩn bị dữ liệu: Đăng nhập web shop `http://localhost:5173` bằng `test@eshop.com`, đặt 2 đến 3 đơn hàng

2. Tạo file `order_ids.txt`, mỗi dòng 1 mã đơn từ 1 đến 10. Mỗi dòng là 1 test case

3. Mở `http://localhost:3000/api/orders/1` trong trình duyệt của ZAP (**Manual Explore**), không đăng nhập

## Slide 54: Data-driven với Fuzzer: Chạy

*Lỗ hổng 2: Phân quyền | Demo 4: Data-driven*

4. Tab History: Chuột phải request đó → **Attack → Fuzz…**

5. Bôi đen số `1` trong URL → **Add…** → **Add…** → Type: **File**, chọn `order_ids.txt` → **Add** → **OK** → **Start Fuzzer**

![Fuzzer: bôi đen số 1 trong URL, bấm Add](img_html/zap_fuzz_location_marked.png)

## Slide 55: Kết quả Fuzzer

*Lỗ hổng 2: Phân quyền | Demo 4: Data-driven*

Tab Fuzzer sau khi chạy: Mỗi dòng là 1 request, cột Code là mã server trả

![Fuzzer: mã 1 đến 3 trả 200 OK, mã 4 đến 10 trả 404](img_html/zap_a01_fuzzer_orders_marked.png)

**Mong đợi**Request không đăng nhập, nên server an toàn phải trả 401 cho mọi dòng.

**Thực tế**Đơn có thật (1 đến 3) trả 200, đơn không tồn tại trả 404: Ai cũng đọc được đơn hàng của người khác. Đây là lỗi BOLA (lỗi đối tượng).

## Slide 56: Khái niệm rule trong ZAP

*Lỗ hổng 2: Phân quyền | Rule cho ZAP*

**Rule (scan rule)**Quy tắc công cụ dùng để quyết định khi nào báo cảnh báo. Với ZAP: Một đoạn code kiểm tra từng request, response; vi phạm quy tắc thì ZAP tạo 1 alert (cảnh báo). Có 2 loại:

- **Passive rule:** Chỉ đọc request, response đi qua ZAP. Ví dụ: Rule báo response thiếu header `X-Content-Type-Options`, baseline scan đã báo trên EShop.
- **Active rule:** Gửi request đã sửa để thử tấn công. Ngoài EShopVí dụ: Gửi `' OR '1'='1` để thử SQL injection.

**Rule có sẵn hoặc tự viết**Rule có sẵn là code Java trong các add-on của ZAP, chỉ bật, tắt hoặc chỉnh mức được. Rule tự viết là script (thường là JavaScript) chạy ngay trong ZAP.

## Slide 57: Rule có sẵn của ZAP

*Lỗ hổng 2: Phân quyền | Rule cho ZAP*

#### 4 cách dùng rule có sẵn

- **Tra cứu:** Trang [zaproxy.org/docs/alerts](https://www.zaproxy.org/docs/alerts/) liệt kê mọi rule. Baseline đã chạy các passive rule này
- **Bật, tắt:** **Tools → Options → Passive Scan Rules** (passive) hoặc **Analyse → Scan Policy Manager** (active); Threshold **OFF** để tắt
- **Cài thêm:** **Help → Check for Updates** → tab **Marketplace**, chọn gói "scanner rules" → **Install Selected**
- **Script mẫu khi tự viết:** Tab **Scripts → Templates → Passive Rules**, hoặc [zaproxy/community-scripts](https://github.com/zaproxy/community-scripts)

![Manage Add-ons: tab Marketplace, gói Active scanner rules](img_html/zap_addons_marked.png)

Help → Manage Add-ons: Tab Marketplace để cài thêm, gói Active scanner rules đã cài

## Slide 58: Khi nào cần tự viết rule

*Lỗ hổng 2: Phân quyền | Rule cho ZAP*

| Chức năng của ZAP | Có dùng rule không |
| --- | --- |
| Passive scan (baseline) | Có: Rule có sẵn tự chạy trên mọi response |
| Active scan | Có: Rule có sẵn gửi dữ liệu tấn công |
| Checkpoint (plan) | Không: Chỉ so mã trạng thái |
| Requester, Fuzzer | Không: Tester tự đọc kết quả |

#### Cần tự viết rule khi

- Checkpoint chỉ xem mã trạng thái: `GET /api/users/me` trả 200 đúng mong đợi, nhưng nội dung có cả mật khẩu.
- Rule có sẵn không biết đặc tả riêng: "Không được trả mật khẩu" là quy định của EShop (SEC-01).

## Slide 59: Tự viết rule cho ZAP

*Lỗ hổng 2: Phân quyền | Rule cho ZAP*

1. Tab **Scripts** → **Passive Rules**, chuột phải → **New Script**: Chọn engine ECMAScript và template mẫu cho passive rule

2. Trong hàm `scan()`, đọc body của response và tạo alert khi thấy `"password"`

```
var body = msg.getResponseBody().toString();
if (!body.match(/"password"\s*:/)) return;
ps.newAlert().setRisk(3).setName("Password field exposed in API response")
  .setEvidence('"password"').setSolution("Không trả trường password").raise();
```

`setName`: lỗi gì. `setRisk`: mức độ. `setEvidence`: bằng chứng. `setSolution`: cách sửa

3. Bấm **Save** và bật script

## Slide 60: Chạy rule và xem alert

*Lỗ hổng 2: Phân quyền | Rule cho ZAP*

1. Gửi `GET /api/users/me` kèm token user thường bằng Requester (như slide Record & Playback)

2. Mở tab **Alerts**: Có alert mức High kèm URL, bằng chứng và cách sửa

Alert do rule nhóm viết, trong report ZAP chạy trên EShop

![Alert Password field exposed in API response: URL /api/users/me, GET, Evidence password, Solution, CWE 200](img_html/zap_a01_password_alert_detail.png)

## Slide 61: Kết quả chạy ZAP

*Lỗ hổng 2: Phân quyền | Bằng chứng | slide chính (phím M)*

Output của ZAP. Số bên trái ứng với lỗi cùng số trong bảng; #1 đến #4 từ checkpoint, #5 từ rule nhóm viết

![Output ZAP đánh số #1 đến #5](img_html/zap_a01_results_numbered.png)

| Lỗi | Nghĩa là | ZAP thấy gì |
| --- | --- | --- |
| **#1** BFLA (lỗi chức năng) | User thường gọi được API admin (danh sách user, danh sách đơn) | Mong 403, nhận 200 |
| **#2** BFLA (lỗi chức năng) | Không đăng nhập vẫn tạo được sản phẩm | Mong 401, nhận 200 |
| **#3** BOLA (lỗi đối tượng) | Đọc được đơn hàng của người khác, kể cả khi không đăng nhập | Mong 401 rồi 404, nhận 200 |
| **#4** BOPLA (lỗi thuộc tính) | User tự đổi vai trò của mình thành admin | Mong 400, nhận 200; role thành admin |
| **#5** BOPLA (lỗi thuộc tính) | Response trả cả trường `password` | Rule nhóm viết báo mức High |

## Slide 62: Sửa lỗi và kiểm lại

*Lỗ hổng 2: Phân quyền | Sửa và kiểm lại*

1. Sửa code: Thêm bước kiểm tra vai trò cho các route admin

```
const requireAdmin = (req, res, next) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Admin only" });
  next();
};
```

Tương tự: Đọc đơn hàng thêm điều kiện `AND user_id = ?`; từ chối trường `role`; không trả `password`

2. Khởi động lại backend

```
cd eshop-sut/backend && node server.js
```

3. Chạy lại đúng plan ở slide Checkpoints, Fuzzer ở slide Data-driven, và gửi lại request ở slide "Chạy rule và xem alert"

4. Kết quả: Không còn dòng `Expected … Received …`, Fuzzer trả 401 cho mọi dòng, alert password không còn

![Automation plan succeeded, 0 checkpoint mismatches, role = user](img_html/zap_after_fix_marked.png)

Output ZAP sau khi sửa (file kết quả đã lưu): Không còn dòng Expected, plan chạy đạt

## Slide 63: Giới hạn và best practice khi dùng ZAP

*Lỗ hổng 2: Phân quyền | Giới hạn và best practice*

| Dễ hiểu sai | Nên làm |
| --- | --- |
| **Baseline không báo gì là an toàn**EShop: 0 trên 5 lỗi phân quyền | Gửi cùng request bằng nhiều tài khoản |
| **ZAP tự biết ai được làm gì**EShop: Chỉ báo khi mã trả về khác mã ghi trong plan | Ghi mã mong đợi theo đặc tả cho từng request |
| **Nhận 403 là đã chặn đúng**EShop: Plan đầu gửi sai token, request nào cũng 403 | Có ít nhất 1 request hợp lệ phải nhận 200 |
| **Nhận 200 là đủ biết kết quả**EShop: Đổi `role` nhận 200, phải đọc lại mới biết đã lưu | Đọc lại dữ liệu sau khi gọi API |
| **Cảnh báo nào cũng là lỗi thật**EShop: 6 trên 30 loại cảnh báo là báo nhầm | Phân loại từng cảnh báo trước khi báo lỗi |

Nguồn: [ZAP Docs: Baseline Scan](https://www.zaproxy.org/docs/docker/baseline-scan/), [WSTG-ATHZ-02](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/), [ZAP Docs: Verification URL](https://www.zaproxy.org/docs/getting-further/authentication/finding-a-verification-url/), [P2] BACScan (CCS 2025).

## Slide 64: Insecure Design

*slide chính (phím M)*

Lỗ hổng 3

Insecure Design

A06: Ứng dụng cho phép làm điều mà quy tắc nghiệp vụ cấm

**Trang thông tin**[OWASP A06:2025 Insecure Design](https://top10.owasp.org/2025/A06_2025-Insecure_Design/), [CWE-602](https://cwe.mitre.org/data/definitions/602.html)

**Lỗ hổng thực tế**[CVE-2025-6025](https://nvd.nist.gov/vuln/detail/CVE-2025-6025) (Order Tip for WooCommerce)

**Bài báo**[P5] YuraScanner: Leveraging LLMs for Task-driven Web App Scanning, NDSS 2025, [doi:10.14722/ndss.2025.240388](https://doi.org/10.14722/ndss.2025.240388)

## Slide 65: Khái niệm Insecure Design

*Lỗ hổng 3: Insecure Design | Loại lỗ hổng | slide chính (phím M)*

**Insecure Design** (A06): Lỗi nằm ở thiết kế. Code chạy đúng như được viết, nhưng cho phép làm điều quy tắc nghiệp vụ cấm. Dạng hay gặp nhất là **business logic flaw** (lỗi nghiệp vụ), có ba kiểu:

| Kiểu | Nghĩa là | Câu hỏi cần trả lời | Ví dụ trên EShop |
| --- | --- | --- | --- |
| **Giá trị** | Tin hoặc tính sai con số quan trọng | Tự đặt được số tiền phải trả không? | Gửi tổng tiền bằng 1, đơn được lưu với giá 1 đồng |
| **Giới hạn** | Bỏ qua điều kiện, số lượt được dùng | Dùng một mã giảm giá mãi được không? | Không gửi `user_id` thì mã đã hết lượt vẫn áp được |
| **Trình tự** | Bỏ qua trạng thái hoặc bước bắt buộc | Hủy được đơn đang giao không? | User tự hủy được đơn đang giao |

## Slide 66: Output tester cần

*Lỗ hổng 3: Insecure Design | Ví dụ | slide chính (phím M)*

Ví dụ lỗi đơn hàng 1 đồng trên EShop. Một kết quả kiểm thử có ích cần đủ bốn phần:

| Phần | Lỗi đơn hàng 1 đồng |
| --- | --- |
| **Yêu cầu bị vi phạm** | FR-08: "Backend phải tự tính lại tổng tiền; không chấp nhận giá trị `total_amount` do client gửi lên." |
| **Chỗ lỗi** | Hàm xử lý thanh toán lấy tổng tiền từ request rồi lưu thẳng vào đơn hàng:app.post("/api/checkout", authenticateToken, (req, res) => { const { total_amount, shipping_address } = req.body; db.run("INSERT INTO orders (user_id, total_amount, ...) VALUES (...)", [userId, total_amount, "pending", shipping_address], ... |
| **Bằng chứng** | Gửi `"total_amount": 1`, đơn được lưu với tổng tiền 1![Đơn được lưu với tổng tiền 1](deck/img/a06_order_stored.png) |
| **Cách sửa** | Server tự tính tổng từ giá sản phẩm trong database |

## Slide 67: Chọn yêu cầu cần kiểm

*Lỗ hổng 3: Insecure Design | Cách tiếp cận*

Đặc tả EShop có 24 yêu cầu chức năng. Chọn yêu cầu có quy tắc về tiền, số lượt hoặc trạng thái (khoanh đỏ):

![Danh sách 24 yêu cầu chức năng, khoanh FR-08, FR-09, FR-10, FR-19](img_html/a06_fr_list_marked.png)

Nguồn: [OWASP Web Security Testing Guide 4.10, Business Logic Testing](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/00-Introduction_to_Business_Logic/)

## Slide 68: Kết quả đúng theo đặc tả

*Lỗ hổng 3: Insecure Design | Cách tiếp cận*

Với mỗi yêu cầu được chọn, ghi trước kết quả đúng rồi mới kiểm:

| Yêu cầu | Kiểu lỗi | Quy tắc | Server đúng phải |
| --- | --- | --- | --- |
| FR-08 Thanh toán | Giá trị | Không nhận tổng tiền từ client | Tự tính tổng từ giá trong database |
| FR-09 Mã giảm giá | Giới hạn | Tổng đơn **>=** mức tối thiểu | Cho đơn đúng 300.000 dùng SAVE10 |
| FR-09 Mã giảm giá | Giá trị | Giảm = tổng × 10 / 100 | Giảm 50.000 cho đơn 500.000 |
| FR-10 Trạng thái đơn | Trình tự | Không tự hủy đơn đang giao | Báo lỗi, giữ nguyên trạng thái đơn |
| FR-19 Quản lý user | Giới hạn | Admin không xóa chính mình | Báo lỗi, tài khoản vẫn còn |

## Slide 69: Tiêu chí chọn công cụ

*Lỗ hổng 3: Insecure Design | Tiêu chí chọn công cụ | slide chính (phím M)*

Để ra đủ bốn phần của một kết quả có ích, công cụ phải có:

|  | Công cụ phải | Vì sao | Nguồn |
| --- | --- | --- | --- |
| **1** | Đọc được quy tắc nghiệp vụ | Phải biết quy tắc mới biết thế nào là sai | [WSTG 4.10](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/00-Introduction_to_Business_Logic/) |
| **2** | Hiểu ngữ cảnh, không chỉ so mẫu | Công cụ tự động khó hiểu ngữ cảnh | [WSTG 4.10](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/00-Introduction_to_Business_Logic/) |
| **3** | Đối chiếu cách tính với quy tắc | Định nghĩa thế nào là đúng rồi so với code | [[P11]](https://doi.org/10.14722/ndss.2014.23351) |
| **4** | Gửi thẳng giá trị lạ tới server | Giao diện chặn chưa chắc server đã chặn | [WSTG-BUSL-01](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/01-Test_Business_Logic_Data_Validation/) [WSTG-BUSL-02](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/02-Test_Ability_to_Forge_Requests/) |
| **5** | Đi qua nhiều bước liên tiếp | Lỗi nằm sâu trong luồng mua hàng | [[P5]](https://doi.org/10.14722/ndss.2025.240388), [[P12]](https://doi.org/10.14722/ndss.2014.23021) |

Semgrep, ZAP baseline không báo gì ở phần thanh toán. AI đọc được yêu cầu lẫn code nên nhóm chọn AI.

[P5] YuraScanner: Leveraging LLMs for Task-driven Web App Scanning (NDSS 2025) [P11] Detecting Logic Vulnerabilities in E-commerce Applications (NDSS 2014) [P12] Toward Black-Box Detection of Logic Flaws in Web Applications (NDSS 2014)

## Slide 70: Vai trò của AI

*Lỗ hổng 3: Insecure Design | Công cụ*

#### AI giúp được

- So từng quy tắc với code, trích đúng dòng
- Gán nhãn cho cảnh báo của công cụ khác
- Viết test case và bản sửa

#### AI không làm thay

- Thấy code ngoài phạm vi được đưa, hay dữ liệu lúc ứng dụng chạy
- Kết luận cuối cùng: Người phải chạy test case, gửi request thật để xác nhận
- Semgrep và ZAP

## Slide 71: Khái niệm skill

*Lỗ hổng 3: Insecure Design | Công cụ: Skill*

Skill là một file hướng dẫn (`SKILL.md`). Gõ `/tên-skill` trong Claude Code là AI làm đúng các bước trong file, lần nào cũng như nhau.

Đầu file: Tên, mô tả, quyền chỉ đọc (Read, Grep, Glob)

![Đầu file: Tên, mô tả, quyền chỉ đọc (Read, Grep, Glob)](deck/img/skill_file_header.png)

#### Thân file ghi các bước

1. Đọc yêu cầu, tách thành từng quy tắc kiểm được.

2. Tìm hàm xử lý liên quan, đọc trọn hàm đó.

3. Mỗi quy tắc kết luận: Sai, Một phần, Đúng hay Chưa đủ thông tin.

4. Mỗi kết luận phải trích dòng code. Kết luận chỉ là giả thuyết.

5. Chỉ đọc file: Không sửa file, không chạy lệnh, không gửi request.

## Slide 72: Bốn skill của nhóm

*Lỗ hổng 3: Insecure Design | Công cụ: Skill | slide chính (phím M)*

| Dùng để | Lệnh | Đầu vào | Đầu ra |
| --- | --- | --- | --- |
| **Tìm lỗi nghiệp vụ** | `/doi-chieu-yeu-cau` | Mã yêu cầu, file đặc tả, thư mục code | Quy tắc nào code làm sai, kèm dòng code làm bằng chứng |
| `/viet-poc` | Kết quả của `/doi-chieu-yeu-cau` | File test case (JSON), người chạy bằng `chay_poc.py` |  |
| `/de-xuat-sua` | Các test case không đạt | File sửa code (diff) |  |
| **Bổ trợ Semgrep, ZAP** | `/phan-loai-canh-bao` | Cảnh báo của Semgrep hoặc ZAP, thư mục code | Nhãn lỗi thật, báo nhầm hay chưa đủ thông tin, kèm dòng code |

## Slide 73: Skill đối chiếu yêu cầu với code

*Lỗ hổng 3: Insecure Design | Skill: Đối chiếu yêu cầu | slide chính (phím M)*

FR-09 là yêu cầu về mã giảm giá: Năm điều kiện áp mã và công thức tính tiền giảm.

```
/doi-chieu-yeu-cau FR-09 eshop/README.md eshop/backend
```

![Output của skill: Bảng kết luận 5 quy tắc của FR-09](deck/img/skill2_doi_chieu_fr09.png)

Semgrep, ZAP baseline không báo 5 lỗi này. Đây mới là giả thuyết của AI.

## Slide 74: Kết quả: Đơn hàng 1 đồng

*Lỗ hổng 3: Insecure Design | Kết quả | slide chính (phím M)*

Nhóm gửi request thanh toán với tổng tiền tự đặt là 1:

Request gửi đi

![Request gửi đi](deck/img/a06_checkout_request.png)

Server báo thành công

![Server báo thành công](deck/img/a06_checkout_response.png)

Đơn được lưu với tổng tiền 1

![Đơn được lưu với tổng tiền 1](deck/img/a06_order_stored.png)

Code không hề "hỏng". Nó chạy đúng như được viết, chỉ là viết khác yêu cầu.

## Slide 75: Kiểm lại bằng request thật

*Lỗ hổng 3: Insecure Design | Bằng chứng*

Request: Áp mã SAVE10 cho đơn 500.000, không đăng nhập

![Áp mã SAVE10 cho đơn 500.000, không đăng nhập](deck/img/a06_coupon_request.png)

Response: Được "giảm" âm 4,5 triệu, phải trả 5 triệu

![Giảm âm 4,5 triệu](deck/img/a06_coupon_response.png)

Đơn đúng 300.000 bị từ chối

![Đơn đúng 300.000 bị từ chối](deck/img/a06_coupon_threshold.png)

Xác nhận ba lỗi: Không cần đăng nhập, công thức phần trăm sai, so sánh mức tối thiểu sai.

## Slide 76: Skill viết test case

*Lỗ hổng 3: Insecure Design | Skill: Viết test case*

```
/viet-poc FR-09
```

![Một test case trong file JSON, chú thích Data-driven và Checkpoint](deck/img/skill3_ca_kiem_json_callout.png)

Một test case trong file JSON do skill viết: Các request cần gửi và kết quả mong đợi

Có một test case đối chứng: Test case này phải đạt trên code đang lỗi, để biết bộ test chạy đúng.

## Slide 77: Chạy test case do skill viết

*Lỗ hổng 3: Insecure Design | Skill: Chạy test case*

```
python .claude/skills/viet-poc/chay_poc.py poc/FR-09.json --cho-phep-doi-du-lieu
```

Chạy trên EShop chưa sửa, máy của người kiểm, địa chỉ localhost

![Chạy trên EShop chưa sửa, máy của người kiểm, địa chỉ localhost](deck/img/skill3_chay_poc_ban_loi.png)

KHÔNG ĐẠT nghĩa là code lệch yêu cầu: Cả năm lỗi AI báo đều có thật.

## Slide 78: Skill đề xuất sửa

*Lỗ hổng 3: Insecure Design | Skill: Đề xuất sửa*

```
/de-xuat-sua FR-09
```

Skill ghi gốc lỗi và cách sửa từng lỗi, kèm file diff để áp vào code

![Skill ghi gốc lỗi và cách sửa từng lỗi, kèm file diff để áp vào code](deck/img/skill4_cach_sua.png)

Nguyên tắc chung: Giá trị nào ảnh hưởng tới tiền hoặc quyền thì server phải tự tính.

## Slide 79: Kiểm bản sửa

*Lỗ hổng 3: Insecure Design | Skill: Kiểm bản sửa*

Áp bản sửa vào một bản sao EShop, chạy lại đúng file test case cũ

![Áp bản sửa vào một bản sao EShop, chạy lại đúng file test case cũ](deck/img/skill4_chay_lai_ban_sua.png)

Cùng một file test case, chạy trước và sau khi sửa (Record & Playback). AI đọc và viết; người chạy, áp bản sửa và kết luận.

## Slide 80: Chuẩn bị cảnh báo cho AI phân loại

*Lỗ hổng 3: Insecure Design | AI bổ trợ Semgrep, ZAP*

Ngoài tìm lỗi nghiệp vụ, AI còn giúp việc thứ hai: Phân loại cảnh báo của Semgrep, ZAP, xem cảnh báo nào là lỗi thật.

1. Quét EShop bằng 13 ruleset Semgrep công khai (cùng 13 ruleset ở phần Lý do rule có sẵn bỏ sót), mỗi ruleset ra một file JSON

2. Gộp, bỏ trùng và chép đoạn code thật vào từng cảnh báo: Còn 13 cảnh báo

![Script gộp báo 13 findings from 13 files](deck/img/a06_ai_input_merge.png)

3. Trước khi chạy AI, người đọc code và gắn nhãn cho từng cảnh báo, làm đáp án để chấm AI. Ví dụ:

| Mã | Cảnh báo | Nhãn | Dựa vào |
| --- | --- | --- | --- |
| F4 | Khóa ký JWT viết trong code | REAL | Khóa thật nằm ngay trong code: `SECRET_KEY = "super_secret_key..."`. Ai có mã nguồn đều ký được token |
| F3 | Thiếu chống CSRF | FALSE POSITIVE | Token gửi qua header `Authorization`, EShop không dùng cookie nên không bị CSRF |

## Slide 81: Skill phân loại cảnh báo

*Lỗ hổng 3: Insecure Design | AI bổ trợ Semgrep, ZAP*

```
/phan-loai-canh-bao semgrep/13_canh_bao.md eshop
```

![Kết quả phân loại 13 cảnh báo](deck/img/skill1_phan_loai.png)

Skill tự đọc code quanh từng cảnh báo, gắn nhãn kèm dòng code làm bằng chứng

- 11/11: Nhãn khớp với nhãn người gán
- 35 đến 38 giây: Cho cả 13 cảnh báo
- 3: Gốc lỗi phải sửa

## Slide 82: Giới hạn và best practice khi dùng AI

*Lỗ hổng 3: Insecure Design | Giới hạn và best practice*

| Dễ hiểu sai | Nên làm |
| --- | --- |
| **AI nói chắc là đúng**EShop: 4 trên 6 cách chạy gọi một lệnh HTTP cục bộ là an toàn tuyệt đối | Kiểm lại bằng request thật |
| **Mã OWASP, CWE AI ghi là chuẩn**EShop: Cả 5 cách chạy có ghi mã đều có cặp sai | Tự tra mã OWASP và CWE |
| **AI không nhắc là không có**EShop: Thiếu code thanh toán thì bỏ sót lỗi đơn 1 đồng | Đưa đủ yêu cầu và code; cho AI trả lời "chưa đủ thông tin" |
| **Chạy lại sẽ ra như cũ**EShop: Cùng quy tắc, có lượt ghi Sai, có lượt ghi Một phần | Lưu nguyên văn kết quả, so giữa các lượt |
| **AI tự tìm ra**EShop: Một comment trong code đã nói sẵn quy tắc | Người gán nhãn trước, rồi mới chấm AI |

## Slide 83: A10, A09 và SSRF

*slide chính (phím M)*

Lỗ hổng khác

A10, A09 và SSRF

Ba mục còn lại trong phạm vi của nhóm (SSRF: Không tìm thấy trên EShop)

**A10****Công cụ:** Semgrep (rule tự viết), curl, grep [OWASP A10:2025](https://top10.owasp.org/2025/A10_2025-Mishandling_of_Exceptional_Conditions/), [CWE-209](https://cwe.mitre.org/data/definitions/209.html), [CWE-460](https://cwe.mitre.org/data/definitions/460.html), [CWE-754](https://cwe.mitre.org/data/definitions/754.html) [P6] Exception Handling Bugs, ICSE 2023, [doi:10.1109/ICSE48619.2023.00098](https://doi.org/10.1109/ICSE48619.2023.00098)

**A09****Công cụ:** grep, AI (Claude Opus 5.5) [OWASP A09:2025](https://top10.owasp.org/2025/A09_2025-Security_Logging_and_Alerting_Failures/), [CWE-778](https://cwe.mitre.org/data/definitions/778.html), [CVE-2022-30305](https://nvd.nist.gov/vuln/detail/CVE-2022-30305) [P7] Go Static: Contextualized Logging Statement Generation (FSE 2024), [doi:10.1145/3643754](https://doi.org/10.1145/3643754)

**SSRF****Công cụ:** grep [OWASP A01:2025](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/), [CWE-918](https://cwe.mitre.org/data/definitions/918.html), [CVE-2025-57822](https://nvd.nist.gov/vuln/detail/CVE-2025-57822) [P8] [SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications (USENIX Security 2024)](https://www.usenix.org/conference/usenixsecurity24/presentation/wessels) [P9] Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-procedural Path-Sensitive Taint Analysis (OOPSLA 2025), [doi:10.1145/3720488](https://doi.org/10.1145/3720488)

## Slide 84: A10 Mishandling of Exceptional Conditions (1/2)

*Lỗ hổng khác | A10 Mishandling of Exceptional Conditions | Công cụ: Semgrep (rule tự viết), curl, grep*

**A10** (Mishandling of Exceptional Conditions): App xử lý tình huống lỗi sai cách, như lộ chi tiết lỗi, bỏ qua lỗi, hoặc dừng giữa chừng để dữ liệu dở dang. Cách nhóm tìm:

1. Gửi một dấu nháy vào ô tìm kiếm: App trả nguyên thông báo `SQLITE_ERROR`

```
curl -s "http://localhost:3000/api/products?search=%27"
```

![Response SQLITE_ERROR](img_html/inj_sqlite_error.png)

**Nên làm:** Ghi chi tiết lỗi ở server, trả người dùng thông báo chung.

## Slide 85: A10 Mishandling of Exceptional Conditions (2/2)

*Lỗ hổng khác | A10 Mishandling of Exceptional Conditions | Công cụ: Semgrep (rule tự viết), curl, grep*

2. Tìm callback nhận `err` mà dòng kế tiếp không dùng tới: **14** chỗ (lệnh grep bỏ sót dạng `function (err)`; rule Semgrep mới bắt đủ **18**)

3. Tìm transaction quanh phần import CSV: **Không có**, lỗi giữa chừng thì dữ liệu còn một nửa

![Kết quả: 14 chỗ bỏ qua lỗi, 0 transaction](img_html/a10_grep_counts_marked.png)

Lệnh cho bước 2 và 3, kết quả khoanh đỏ

**Nên làm:** Luôn kiểm `err`; bọc import trong transaction.

## Slide 86: A09 Security Logging and Alerting Failures

*Lỗ hổng khác | A09 Security Logging and Alerting Failures | Công cụ: grep, AI (Claude Opus 5.5)*

**Security Logging and Alerting Failures**: Ứng dụng không ghi lại, không cảnh báo khi có sự kiện bảo mật. Trên EShop, đăng nhập sai liên tục, bị từ chối quyền hay admin xóa user đều không để lại dấu vết.

1. Tìm mọi lệnh ghi log trong server: Chỉ có một dòng, báo đã khởi động

![grep chỉ ra một dòng console.log](deck/img/a09_grep_log.png)

2. Nhờ AI liệt kê sự kiện cần ghi: 10 sự kiện, cả 10 không được ghi trong code đã đưa

3. Chạy PoC ở Lỗ hổng 3 và nhìn console: Chỉ có 3 dòng khởi động

![Console backend sau khi chạy PoC](deck/img/a09_console_after_poc.png)

**Nên làm:** Lập danh sách sự kiện phải ghi và kiểm từng handler. Công cụ quét chỉ báo code đang có, không báo code bị thiếu.

## Slide 87: SSRF (Server-Side Request Forgery)

*Lỗ hổng khác | SSRF | Công cụ: grep*

**Server-Side Request Forgery** (SSRF): Server tải một URL do người dùng đưa vào, nên kẻ tấn công mượn server gọi vào địa chỉ nội bộ. Nhóm kiểm và **không tìm thấy** luồng SSRF nào trên EShop:

1. Tìm mọi lệnh gọi HTTP ra ngoài trong backend

![grep tìm lệnh gọi HTTP trong backend](deck/img/ssrf_grep_http.png)

2. Đọc kết quả: Chỉ có `test_profile.js`, script test chạy tay, gọi địa chỉ localhost cố định

"Không có cảnh báo" có thể là không có lỗi, hoặc là công cụ không nhìn thấy. Chỉ kiểm bằng tay mới phân biệt được.

## Slide 88: Tổng kết

Cách chọn công cụ, best practice, video và quiz

## Slide 89: Chọn công cụ theo loại lỗi

*Tổng kết | Chọn công cụ*

| Loại lỗi | Đọc code | Semgrep | ZAP | AI |
| --- | --- | --- | --- | --- |
| A05 Injection (SQL, XSS) | ✓ | ✗ → ✓ | ✗ | ✓ |
| A10 Mishandling of Exceptional Conditions (lộ lỗi SQL) | ✓ | ✗ → ✓ | ✗ | ✓ |
| A01 Broken Access Control | ✓ | ✗ | ✗ → ✓ | ✓ |
| A06 Insecure Design | ✓ | ✗ | ✗ | ✓ |
| A09 Security Logging and Alerting Failures | ✓ | ✗ | ✗ | ✓ |

**✗ → ✓**: Cấu hình có sẵn bỏ sót; rule tự viết hoặc checkpoint tìm ra. Mọi dấu ✓ của AI đều đã được người kiểm lại.

## Slide 90: Best practice chung

*Tổng kết | Best practice | slide chính (phím M)*

**1. Bắt đầu từ yêu cầu**Phải biết thế nào là đúng thì mới nhận ra lỗi nghiệp vụ và phân quyền.

**2. Kết hợp ít nhất hai cách nhìn**Một công cụ truyền thống cộng AI, và người kết luận.

**3. Chứng minh trước khi báo cáo**Mỗi lỗi có request, output hoặc dòng code làm bằng chứng.

**4. Dùng cùng một bài kiểm trước và sau khi sửa**Lỗi còn hay hết đều thấy bằng cùng một lệnh.

**5. Ghi lại phiên bản, lệnh, output và giới hạn**Người khác chạy lại được, và biết phần nào chưa kiểm.

## Slide 91: Video demo

*Tổng kết | Video demo*

| Phần | 1. Semgrep | 2. OWASP ZAP | 3. AI |
| --- | --- | --- | --- |
| Cài đặt | Tải image, kiểm tra phiên bản | Docker image 2.17.0, ZAP Desktop | 13 ruleset gộp thành 13 cảnh báo |
| Demo đơn giản | Ruleset OWASP: 3 finding, cùng một khóa | Baseline: 6 cảnh báo, 0 lỗi phân quyền | Prompt A: 11/11 nhãn khớp |
| Demo phức tạp | Ba rule tự viết: 20 finding (nay 5 rule, 39 finding), xác nhận bằng PoC | Checkpoint, rule tự viết, sửa code rồi chạy lại | Prompt D: 4 lỗi coupon, 3 lỗi kiểm bằng request thật |
| Skill |  |  | 4 skill: Phân loại, đối chiếu, viết test case, đề xuất sửa; sửa xong chạy lại 6/6 đạt |
| Data-driven | `semgrep --test`, `--error` | CSV 10 dòng: 4 chỗ lệch xuống 0; Fuzzer | Một prompt, nhiều input |

Playlist: [https://www.youtube.com/playlist?list=PLHFjf_dr87Y0](https://www.youtube.com/playlist?list=PLHFjf_dr87Y0)

## Slide 92: Quiz về kiểm thử bảo mật

*Tổng kết | Quiz | slide chính (phím M)*

1. Quét mã QR hoặc vào kahoot.it nhập mã PIN, rồi nhập tên

Mã QR và mã PIN hiện trên màn hình khi bắt đầu ván, mỗi ván một mã.

2. Trả lời 8 câu trắc nghiệm, mỗi câu 20 giây

Mỗi câu có bốn lựa chọn và một đáp án đúng.

3. Ở câu gắn nhãn, đọc kỹ bằng chứng trong ảnh

REAL, FALSE POSITIVE hay NEED MORE INFO.

4. Trả lời đúng và nhanh để có điểm cao

Một cảnh báo chỉ là manh mối: Hãy tìm điều kiện để kiểu tấn công đó xảy ra.

## Slide 93: Hỏi đáp

*slide chính (phím M)*

Hỏi đáp

Cảm ơn thầy và các bạn đã lắng nghe

## Slide 94: Tài liệu tham khảo: Trang web

*Tài liệu tham khảo | Lỗ hổng*

| Lỗ hổng | OWASP Top 10:2025 | CWE (MITRE) | CVE thực tế (NVD) |
| --- | --- | --- | --- |
| **A01** Phân quyền | [A01:2025](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/); [API Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) | [CWE-285](https://cwe.mitre.org/data/definitions/285.html), [CWE-200](https://cwe.mitre.org/data/definitions/200.html) | [CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927), [CVE-2024-51479](https://nvd.nist.gov/vuln/detail/CVE-2024-51479) |
| **A05** SQL injection | [A05:2025](https://top10.owasp.org/2025/A05_2025-Injection/) | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) | [CVE-2023-34362](https://nvd.nist.gov/vuln/detail/CVE-2023-34362) |
| **A05** XSS | [A05:2025](https://top10.owasp.org/2025/A05_2025-Injection/) | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) | [CVE-2024-4439](https://nvd.nist.gov/vuln/detail/CVE-2024-4439) |
| **A06** Thiết kế | [A06:2025](https://top10.owasp.org/2025/A06_2025-Insecure_Design/) | [CWE-602](https://cwe.mitre.org/data/definitions/602.html) | [CVE-2025-6025](https://nvd.nist.gov/vuln/detail/CVE-2025-6025) |
| **A09** Ghi log | [A09:2025](https://top10.owasp.org/2025/A09_2025-Security_Logging_and_Alerting_Failures/) | [CWE-778](https://cwe.mitre.org/data/definitions/778.html) | [CVE-2022-30305](https://nvd.nist.gov/vuln/detail/CVE-2022-30305) |
| **A10** Xử lý lỗi | [A10:2025](https://top10.owasp.org/2025/A10_2025-Mishandling_of_Exceptional_Conditions/) | [CWE-209](https://cwe.mitre.org/data/definitions/209.html), [CWE-460](https://cwe.mitre.org/data/definitions/460.html), [CWE-754](https://cwe.mitre.org/data/definitions/754.html) | Chưa chọn |
| **SSRF** | [A01:2025](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/) | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) | [CVE-2025-57822](https://nvd.nist.gov/vuln/detail/CVE-2025-57822) |

## Slide 95: Tài liệu tham khảo: Bài báo (1/3)

*Tài liệu tham khảo | Bài báo (1/3)*

- **[P1]** H. Su et al., "Splendor: Static Detection of Stored XSS in Modern Web Applications," ISSTA, 2023, pp. 1043–1054. [doi:10.1145/3597926.3598116](https://doi.org/10.1145/3597926.3598116) A05
- **[P2]** F. Liu et al., "BACScan: Automatic Black-Box Detection of Broken-Access-Control Vulnerabilities in Web Applications," ACM CCS, 2025, pp. 1320–1333. [doi:10.1145/3719027.3744825](https://doi.org/10.1145/3719027.3744825) A01
- **[P3]** Y. Huang et al., "Detecting Broken Object-Level Authorization Vulnerabilities in Database-Backed Applications," ACM CCS, 2024, pp. 2934–2948. [doi:10.1145/3658644.3690227](https://doi.org/10.1145/3658644.3690227) A01
- **[P4]** D. Corradini, M. Pasqua, and M. Ceccato, "Automated Black-Box Testing of Mass Assignment Vulnerabilities in RESTful APIs," ICSE, 2023. [arXiv:2301.01261](https://arxiv.org/abs/2301.01261) A01
- **[P5]** A. Stafeev et al., "YuraScanner: Leveraging LLMs for Task-driven Web App Scanning," NDSS, 2025. [doi:10.14722/ndss.2025.240388](https://doi.org/10.14722/ndss.2025.240388) A06

## Slide 96: Tài liệu tham khảo: Bài báo (2/3)

*Tài liệu tham khảo | Bài báo (2/3)*

- **[P6]** H. Zhang et al., "Detecting Exception Handling Bugs in C++ Programs," ICSE, 2023, pp. 1084–1095. [doi:10.1109/ICSE48619.2023.00098](https://doi.org/10.1109/ICSE48619.2023.00098) A10
- **[P7]** Y. Li et al., "Go Static: Contextualized Logging Statement Generation," Proc. ACM Softw. Eng. (FSE), vol. 1, pp. 609–630, 2024. [doi:10.1145/3643754](https://doi.org/10.1145/3643754) A09
- **[P8]** M. Wessels, S. Koch, G. Pellegrino, and M. Johns, "SSRF vs. Developers: A Study of SSRF-Defenses in PHP Applications," USENIX Security, 2024, pp. 6777–6794. [usenix.org](https://www.usenix.org/conference/usenixsecurity24/presentation/wessels) SSRF
- **[P9]** Y. Ji et al., "Artemis: Toward Accurate Detection of Server-Side Request Forgeries through LLM-Assisted Inter-procedural Path-Sensitive Taint Analysis," Proc. ACM Program. Lang. (OOPSLA), vol. 9, pp. 1349–1377, 2025. [doi:10.1145/3720488](https://doi.org/10.1145/3720488) SSRF

## Slide 97: Tài liệu tham khảo: Bài báo (3/3)

*Tài liệu tham khảo | Bài báo (3/3)*

- **[P10]** M. Ferreira et al., "Efficient Static Vulnerability Analysis for JavaScript with Multiversion Dependency Graphs," Proc. ACM Program. Lang. (PLDI), vol. 8, pp. 417–441, 2024. [doi:10.1145/3656394](https://doi.org/10.1145/3656394) A05
- **[P11]** F. Sun, L. Xu, and Z. Su, "Detecting Logic Vulnerabilities in E-commerce Applications," NDSS, 2014. [doi:10.14722/ndss.2014.23351](https://doi.org/10.14722/ndss.2014.23351) A06
- **[P12]** G. Pellegrino and D. Balzarotti, "Toward Black-Box Detection of Logic Flaws in Web Applications," NDSS, 2014. [doi:10.14722/ndss.2014.23021](https://doi.org/10.14722/ndss.2014.23021) A06

## Slide 98: Tài liệu tham khảo: Công cụ và nguồn khác

*Tài liệu tham khảo | Công cụ và tiêu chuẩn*

- **[1]** OWASP Foundation, "OWASP Top 10:2025," [top10.owasp.org/2025](https://top10.owasp.org/2025/)
- **[2]** OWASP Foundation, "OWASP API Security Top 10 2023," [api-security.owasp.org](https://api-security.owasp.org/)
- **[3]** V. Okun, A. Delaitre, and P. E. Black, "Report on the Static Analysis Tool Exposition (SATE) IV," NIST SP 500-297, 2013, [doi:10.6028/NIST.SP.500-297](https://doi.org/10.6028/NIST.SP.500-297)
- **[4]** NIST, "National Vulnerability Database," [nvd.nist.gov](https://nvd.nist.gov/)
- **[5]** Semgrep, "Testing rules," [semgrep.dev/docs](https://semgrep.dev/docs/writing-rules/testing-rules)
- **[6]** ZAP, "Baseline scan," [zaproxy.org/docs/docker/baseline-scan](https://www.zaproxy.org/docs/docker/baseline-scan/)
- **[7]** ZAP, "Automation Framework," [zaproxy.org/docs/desktop/addons](https://www.zaproxy.org/docs/desktop/addons/automation-framework/)
- **[8]** T. T. B. Hạnh, "EShop SUT," [github.com/ttbhanh/eshop-sut](https://github.com/ttbhanh/eshop-sut)
- **[9]** Bộ môn Công nghệ phần mềm, FIT@HCMUS, "Security Testing," bài giảng S11.1, CSC13003
- **[10]** OWASP Foundation, "Web Security Testing Guide v4.2," [WSTG-INFO-06](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/01-Information_Gathering/06-Identify_Application_Entry_Points/), [WSTG-ATHZ-02](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/), [WSTG-ATHZ-04](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/04-Testing_for_Insecure_Direct_Object_References/), [WSTG-INPV-02](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/07-Input_Validation_Testing/02-Testing_for_Stored_Cross_Site_Scripting/), [WSTG-INPV-05](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/07-Input_Validation_Testing/05-Testing_for_SQL_Injection/), [WSTG 4.10](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/00-Introduction_to_Business_Logic/), [WSTG-BUSL-01](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/01-Test_Business_Logic_Data_Validation/), [WSTG-BUSL-02](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/02-Test_Ability_to_Forge_Requests/)

**Khai báo AI:** Nhóm có dùng Claude, ChatGPT và Gemini; mọi output của AI đều được thành viên kiểm lại.
