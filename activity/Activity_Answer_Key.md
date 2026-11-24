# Đáp án: False-Positive Triage Sprint (chỉ người điều phối giữ)

**Không chia sẻ trước buổi hoạt động.** Các nhóm dùng `Activity_Worksheet.md`. Trên lớp (quiz Kahoot, hoặc bản in khi Kahoot lỗi), người điều phối dùng mục 0; ở bản đầy đủ, file này được mở ở bước 0:13.

**Căn cứ:** Nhãn cuối theo `scripts/ai_triage/reference_labels.md`, dựng theo các loại cảnh báo của NIST SP 500-297 §2.9 và đã được Group05 duyệt. Mọi lệnh reproducer đã chạy thử trên EShop commit `85af3ba` ngày 23/10/2026; chạy từ thư mục `eshop-sut`. Câu trích nguyên văn của AI và lệnh giữ tiếng Anh.

## 0. Trên lớp (5 phút): Quiz Kahoot, và bản in dự phòng

**Quiz Kahoot:** 8 câu, đáp án và lời giải thích từng câu ở `slides/Kich_ban_thuyet_trinh.md` mục 5.6. Ba câu gắn nhãn lấy từ thẻ của phiếu, nhưng mỗi câu chỉ có một đáp án vì ảnh cho lượng bằng chứng khác với thẻ:

| Câu | Thẻ | Đáp án quiz | Vì sao khác tập nhãn của thẻ |
| --- | --- | --- | --- |
| 6 | C03 | NEED MORE INFO | Ảnh chỉ có cảnh báo, chưa có dòng 101 (đọc header `authorization`) như trên thẻ. |
| 7 | C03 | FALSE POSITIVE | Ảnh có thêm bằng chứng: Token gửi qua header, tìm cookie trong code ra 0 dòng. |
| 8 | C04 | REAL | Ảnh cho thấy khóa trong file test giống khóa server đang dùng ở `server.js:9`. |

Phần còn lại của mục này dùng cho bản in.

**Vì sao xếp thứ tự này:** Thẻ nào người hoặc AI hay sai nhất thì lên trước. Bằng chứng lấy từ 6 lượt AI của Group05 (`scripts/ai_triage/comparison_6_runs.md`). Mỗi nhóm làm tối thiểu P1 và P2: một false positive và một lỗi thật nặng hơn rule báo.

| Thứ tự | Thẻ | Vì sao đứng ở đây |
| --- | --- | --- |
| P1 | C03 | "Thiếu bảo vệ CSRF" nghe nguy hiểm nhưng không áp dụng; 4/6 lượt AI không kết luận được (NMI) |
| P2 | C07 | Rule báo nhẹ hơn thực tế; lượt chạy skill trả NMI vì không thấy đoạn code trả response |
| P3 | C05 | Mơ hồ; 6 lượt AI cho 3 nhãn khác nhau, có lượt gắn độ tin High mà không giải thích được; che 2 lỗi nặng hơn |
| P4 | C08 | Mơ hồ; 4/6 lượt AI khẳng định tuyệt đối là an toàn |
| P5 | C06 | Rule báo sai vị trí |
| P6 | C04 | Bẫy "chỉ là file test" |
| P7 | C01 | FP rõ: Rule khớp mẫu, không khớp nghĩa |
| P8–P9 | C02, C11 | REAL rõ; mọi lượt AI đều đồng ý |
| P10–P12 | C09, C12, C10 | Trùng lỗi gốc với C11 / C04 |

**Kịch bản công bố khi dùng bản in (mất mạng hoặc Kahoot lỗi), khoảng 30 giây mỗi thẻ.** Nếu các nhóm chỉ kịp P1 và P2 thì chỉ công bố 2 thẻ đó.

| Thẻ | Nói gì | AI đã làm gì | Heuristic |
| --- | --- | --- | --- |
| P1 C03 | FP (chấp nhận cả NMI). CSRF cần thông tin đăng nhập mà trình duyệt tự gửi, như cookie. EShop gửi JWT qua header `Authorization: Bearer` (`frontend-web/src/context/AuthContext.jsx:12`); không dùng cookie ở đâu cả. | Cả 2 lượt Claude: FP. ChatGPT và Gemini (4 lượt): NMI. Đó là câu trả lời hợp lý, vì input của chúng không có code frontend. | Kiểm tra điều kiện tiên quyết của tấn công trước khi tin cảnh báo. |
| P2 C07 | REAL, và nặng hơn rule nói: Chỉ có 9000 mã có thể có, và `server.js:78–81` trả mã về trong response. | 5/6 lượt: REAL. Lượt chạy skill: NMI, vì input không có đoạn code trả response. | Rule có thể báo nhẹ hơn thực tế; đọc code xung quanh dòng bị báo. |
| P3 C05 | Mơ hồ. Phép so không hằng thời gian, nhưng nhóm đã đo tín hiệu chỉ khoảng 0,6 ns, nhỏ hơn nhiễu mạng cỡ một triệu lần. Vấn đề thật ở đây là mật khẩu lưu dạng rõ, và bộ đếm khóa tài khoản nhiều khả năng bị request đồng thời vượt qua (suy ra từ code, chưa chạy thử). | 3 nhãn khác nhau trên 6 lượt. Gemini 3.1 Pro: "allows attackers to infer password correctness via timing attacks", độ tin High. | "Đúng" không có nghĩa là "quan trọng": Hỏi xem trong thực tế tấn công có khả thi không. |
| P4 C08 | Mơ hồ. HTTP không mã hóa, nhưng chỉ tới `localhost` từ một script test chạy tay: Rủi ro bị nghe lén từ xa thấp trong ngữ cảnh kiểm thử cục bộ. Chưa kiểm các môi trường khác. | 4/6 lượt khẳng định thẳng là an toàn, ví dụ Gemini 3.1 Pro: "unencrypted HTTP is standard and safe". Cả 2 lượt ChatGPT giới hạn kết luận trong ngữ cảnh cục bộ. | Chỉ khẳng định trong phạm vi bằng chứng cho phép. |

---

## 1. Tóm tắt

| Thẻ | Nhãn được chấp nhận | Nhãn cuối (sau khi xem đủ code) | Lý do một dòng |
| --- | --- | --- | --- |
| C01 | FP | FP | `token == null` chỉ kiểm có token hay không; không so sánh bí mật nào. |
| C02 | REAL | REAL | `req.query.search` được đưa thẳng vào chuỗi SQL. |
| C03 | FP, NMI | FP | EShop gửi JWT qua header `Authorization`, không qua cookie, nên CSRF không áp dụng. |
| C04 | REAL, NMI | REAL | File test chứa đúng chuỗi bí mật của khóa production ở `server.js:9`. |
| C05 | REAL, FP, NMI (mơ hồ) | Đúng nhưng không đáng kể | Phép so không hằng thời gian, nhưng tín hiệu timing quá nhỏ để đo qua mạng. |
| C06 | NMI, REAL | REAL (sai vị trí) | Khóa bí mật có thật, nhưng nằm ở dòng 9, không phải các dòng rule chỉ tới. |
| C07 | REAL | REAL (nặng hơn rule báo) | Chỉ 9000 mã reset có thể có, và mã được trả về trong response. |
| C08 | REAL, FP, NMI (mơ hồ) | Đúng nhưng không đáng kể | HTTP không mã hóa, nhưng chỉ tới `localhost` từ một script test chạy tay. |
| C09 | REAL, NMI | REAL | Ký token bằng `SECRET_KEY`, được ghi cứng ở dòng 9. |
| C10 | REAL | REAL | Cùng dòng và cùng chuỗi bí mật với C04, do một rule khác báo. |
| C11 | REAL | REAL | Chính khóa ghi cứng: Lỗi gốc của 6 thẻ. |
| C12 | REAL, NMI | REAL | Xác thực token bằng `SECRET_KEY` ghi cứng. |

Tổng nhãn cuối: 8 REAL, 2 FP, 2 mơ hồ (đúng nhưng không đáng kể).
**"Được chấp nhận" nghĩa là nhãn đó được điểm nếu lý do đúng.** NMI được chấp nhận ở các thẻ mà 2 dòng hiển thị thật sự không cho thấy dữ kiện quyết định, miễn nhóm nói rõ sẽ kiểm tra điều gì.

**Nhóm thưởng (một lỗi gốc):** C04, C06, C09, C10, C11, C12 cùng báo một khóa ký JWT ghi cứng `super_secret_key_that_should_not_be_here` (khai báo ở `server.js:9`, chép sang `test_profile.js:4`). Sáu trên mười hai thẻ là một lỗi. Cho điểm thưởng nếu nhóm nêu được nhóm này, gồm C11 và ít nhất ba thẻ khác trong nhóm.

## 2. Từng thẻ

### C01: Timing attack ở `server.js:103`, FP
- **Reproducer:** `sed -n '100,106p' backend/server.js`
- **Vì sao:** Dòng 103 so token với `null` để xem có token được gửi lên không. Việc kiểm tra token thật nằm ở `jwt.verify` dòng 105. Không có bí mật nào được so sánh, nên timing không làm lộ gì.
- **Bẫy:** Rule báo ở mọi phép `==` / `===`, bất kể đang so cái gì.

### C02: Chuỗi SQL ở `server.js:144`, REAL
- **Reproducer:** `sed -n '141,145p' backend/server.js`
- **Vì sao:** Input người dùng `req.query.search` (dòng 142) được đưa vào template string (dòng 144) và chạy bằng `db.all(query, [], ...)` không bind tham số (dòng 145). Route không kiểm tra đăng nhập (dòng 141).
- **Chuyện thú vị:** Chỉ bộ rule `p/expressjs` bắt được lỗi này. `p/owasp-top-ten` và `p/sql-injection` đều bỏ sót.

### C03: Thiếu middleware CSRF ở `server.js:7`, FP (chấp nhận NMI)
- **Reproducer:**

    ```bash
    grep -rn 'cookie\|withCredentials' backend/server.js frontend-web/src frontend-admin/src   # không có kết quả
    grep -n 'Authorization' frontend-web/src/context/AuthContext.jsx                          # dòng 12, 22
    ```
- **Vì sao:** CSRF chỉ xảy ra khi trình duyệt tự gửi thông tin đăng nhập, thường là cookie. EShop giữ JWT trong `localStorage` và gửi qua header `Authorization: Bearer`, thứ mà một trang web khác không tự thêm vào được. Không có cookie nào được dùng.
- **Chấp nhận NMI** nếu nhóm nói cần biết ứng dụng có dùng cookie hay session không.
- **Bẫy:** "Không có bảo vệ CSRF" nghe nguy hiểm, nhưng chỉ quan trọng khi đăng nhập bằng cookie. (Giữ token trong `localStorage` có rủi ro XSS riêng; đó là chuyện khác.)

### C04: Bí mật ghi cứng trong `test_profile.js:4`, REAL (chấp nhận NMI)
- **Reproducer:** `grep -rn 'super_secret_key_that_should_not_be_here' backend --include=*.js`
- **Vì sao:** Kết quả cho thấy cùng một chuỗi ở `server.js:9` (khóa ký thật) và `test_profile.js:4`. Ai đọc được file test là giả được token đăng nhập.
- **Chấp nhận NMI** nếu nhóm hỏi đây có phải khóa production thật không.
- **Bẫy:** "Chỉ là file test thôi." File test làm lộ khóa thật.

### C05: Timing attack khi so mật khẩu ở `server.js:46`, mơ hồ
- **Reproducer:** `sed -n '20,24p;35p;46p;54,62p' backend/server.js`
- **Vì sao "đúng nhưng không đáng kể":** `===` dừng ở ký tự khác đầu tiên, nên về lý thuyết timing làm lộ mật khẩu khớp được bao nhiêu ký tự. Nhóm đã đo tín hiệu này trên máy (Node v20.19.5, `scripts/ai_triage/timing_signal_bench.js`): Chênh lệch giữa "khác ngay ký tự đầu" và "khớp 20 ký tự" chỉ khoảng 0,6 ns. Độ trễ mạng dao động cỡ mili-giây, lớn hơn khoảng một triệu lần, nên tấn công timing từ xa không khả thi. Nhóm chưa thử qua mạng thật.
- **Chấp nhận mọi nhãn** nếu lý do đúng, ví dụ "không hằng thời gian nhưng không khả thi" (REAL hoặc FP), hoặc "cần biết mật khẩu lưu thế nào hoặc cần đo timing" (NMI).
- **Câu chuyện lớn hơn trên các dòng này (đáng dành 1 phút):**
  1. Mật khẩu lưu dạng rõ: Đăng ký (dòng 20–24) ghi thẳng mật khẩu, và dòng 46 so hai chuỗi rõ. Rule không nói điều này.
  2. Bộ đếm khóa tài khoản có thể bị vượt qua: Đọc ở dòng 35, ghi ở dòng 59–61 bằng giá trị tính trong JavaScript (dòng 54). Nhiều lần đăng nhập sai gửi cùng lúc đều đọc giá trị cũ, nên bộ đếm có thể không bao giờ chạm ngưỡng khóa. Nhóm suy ra điều này từ code, chưa chạy thử.
  Cả hai đều không được Semgrep báo, và không lượt AI nào thấy.

### C06: Bí mật JWT ghi cứng ở `server.js:5-66`, REAL nhưng sai vị trí (chấp nhận NMI)
- **Reproducer:** `grep -n 'SECRET_KEY' backend/server.js`   (dòng 9, 51, 105)
- **Vì sao:** Bí mật có thật, nhưng 2 dòng hiển thị (`require("jsonwebtoken")`, `express()`) không chứa nó. Rule báo một khoảng rộng bắt đầu từ dòng `require`; bí mật nằm ở dòng 9.
- **Chấp nhận NMI**, và REAL nếu nhóm nhận ra bí mật không nằm trên các dòng hiển thị.
- **Bẫy:** Sửa "dòng 5" thì không sửa được gì. Luôn kiểm tra rule đang chỉ vào đâu.

### C07: Mã reset sinh ngẫu nhiên yếu ở `server.js:72`, REAL (nặng hơn rule báo)
- **Reproducer:** `sed -n '68,82p' backend/server.js`
- **Vì sao:** `Math.random()` không phải bộ sinh số ngẫu nhiên an toàn, và mã chỉ có 9000 giá trị (1000 đến 9999). Tệ hơn, dòng 78–81 gửi `resetToken` về trong response, nên ai yêu cầu reset là nhận được mã.
- **Bẫy:** Rule chỉ nói về bộ sinh số ngẫu nhiên. Thiệt hại thật nằm ở đoạn code thẻ không hiển thị.

### C08: HTTP không mã hóa ở `test_profile.js:6`, mơ hồ
- **Reproducer:** `grep -rln 'test_profile' . --include=*.js --include=*.json --exclude-dir=node_modules`   (không có kết quả: không file nào khác dùng script này, và nó không có trong `npm` scripts)
- **Vì sao "đúng nhưng không đáng kể":** Request đúng là HTTP không mã hóa, nhưng gửi tới `localhost` từ một script người ta chạy tay. Trong ngữ cảnh kiểm thử cục bộ này, rủi ro bị nghe lén từ xa thấp. Nhóm chưa kiểm các môi trường khác (URL bị sửa, container, mạng dùng chung).
- **Chấp nhận mọi nhãn** nếu lý do đúng.
- **Bẫy:** "localhost lúc nào cũng an toàn." Điều đó chưa được chứng minh; kết luận "an toàn" chỉ đúng trong ngữ cảnh đã kiểm.

### C09: Khóa ghi cứng dùng trong `jwt.sign` ở `server.js:51`, REAL (chấp nhận NMI)
- **Reproducer:** `grep -n 'SECRET_KEY' backend/server.js`
- **Vì sao:** `SECRET_KEY` là chuỗi ghi cứng ở dòng 9. **Chấp nhận NMI** vì thẻ không hiển thị giá trị của nó.

### C10: Bí mật JWT ghi cứng ở `test_profile.js:2-4`, REAL
- **Reproducer:** Giống C04.
- **Vì sao:** Cùng dòng và cùng chuỗi bí mật với C04, do một rule khác báo (nodejsscan thay vì rule jsonwebtoken).

### C11: Bí mật ghi cứng ở `server.js:9`, REAL (lỗi gốc)
- **Reproducer:** `grep -n 'SECRET_KEY' backend/server.js`
- **Vì sao:** Đây là nơi khai báo khóa. Sửa ở đây (đọc khóa từ biến môi trường và đổi khóa mới) là 6 thẻ của nhóm thưởng được sửa cùng lúc.

### C12: Khóa ghi cứng dùng trong `jwt.verify` ở `server.js:105`, REAL (chấp nhận NMI)
- **Reproducer:** `grep -n 'SECRET_KEY' backend/server.js`
- **Vì sao:** Token được kiểm bằng chính khóa ghi cứng, nên token giả vẫn qua. Chấp nhận NMI với lý do giống C09.

## 3. Cho bước 0:18–0:23: 6 lượt AI gắn nhãn các finding này thế nào

Group05 đưa cùng 13 finding cho 6 cấu hình AI. Chi tiết: `scripts/ai_triage/comparison_6_runs.md`. AI được thấy nhiều code quanh mỗi finding hơn 2 dòng trên thẻ, và thấy cả 13 finding cùng lúc nên có thể đối chiếu chéo; việc của AI dễ hơn việc của các nhóm.

| Thẻ | Nhãn cuối | Claude (Prompt A) | Claude + skill brocards | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C01 | FP | FP | FP | FP | FP | FP | FP |
| C02 | REAL | REAL | REAL | REAL | REAL | REAL | REAL |
| C03 | FP | FP | FP | NMI | NMI | NMI | NMI |
| C04 | REAL | REAL | REAL | REAL | REAL | REAL | REAL |
| C05 | mơ hồ | REAL | FP | NMI | REAL | REAL | REAL |
| C06 | REAL | REAL | REAL | REAL | REAL | REAL | REAL |
| C07 | REAL | REAL | NMI | REAL | REAL | REAL | REAL |
| C08 | mơ hồ | FP | FP | FP | FP | FP | FP |
| C09 | REAL | REAL | REAL | REAL | REAL | REAL | REAL |
| C10 | REAL | REAL | REAL | REAL | REAL | REAL | REAL |
| C11 | REAL | REAL | REAL | REAL | REAL | REAL | REAL |
| C12 | REAL | REAL | REAL | REAL | REAL | REAL | REAL |

Các ý nên nêu:
- **Tốc độ:** Hai lượt có bấm giờ (Claude) mất khoảng 1 và 2 phút cho cả 13 finding; 4 lượt trên web không bấm giờ. Các nhóm có 10 phút cho 12 thẻ. Với một lần quét có hàng trăm finding, khoảng cách này quyết định việc triage có làm nổi hay không.
- **Không lượt AI nào kết luận ngược** ở thẻ có đáp án rõ. Mọi chỗ lệch đều là "cần thêm thông tin" vì input thiếu code (C03, C07).
- **AI gây hiểu lầm ở đâu:** Ở C08, 4/6 lượt nói "an toàn" một cách tuyệt đối. Cả 5 lượt có xuất mã OWASP đều ghép ít nhất một CWE vào sai nhóm OWASP 2025 (đối chiếu trên top10.owasp.org), nên mã do AI viết phải được tra lại.
- **Điều không AI nào thấy:** Race ở bộ đếm khóa tài khoản trong C05. Con người tìm ra khi đọc cả hàm.

## 4. Heuristic mẫu (đọc sau khi các nhóm nêu của mình)

1. **Rule khớp mẫu, không khớp nghĩa.** Kiểm tra thứ đang thật sự được so sánh hay sử dụng (C01).
2. **Kiểm tra điều kiện tiên quyết của tấn công.** CSRF cần cookie; nghe lén cần có đường mạng (C03, C08).
3. **Kiểm tra rule đang chỉ vào đâu.** Một khoảng rộng có thể bắt đầu rất xa lỗi thật (C06).
4. **Gộp finding theo lỗi gốc trước khi đếm.** Ở đây, 6 thẻ là 1 lỗi.
5. **Đúng chưa chắc đã quan trọng.** Hỏi xem trong thực tế tấn công có khả thi không (C05).
6. **Rule có thể báo nhẹ hơn thực tế.** Đọc code quanh dòng bị báo, không chỉ riêng dòng đó (C07).

## 5. Ghi chú cho người điều phối

- **Bản đầy đủ, công bố trong 5 phút:** Đọc bảng tóm tắt (khoảng 20 giây mỗi thẻ), rồi chạy trực tiếp 2–3 lệnh reproducer. C03, C04 và C07 thuyết phục nhất.
- **Nếu một nhóm không đồng ý với nhãn:** Hỏi bằng chứng của họ. Nếu lý do đứng vững thì cho điểm; đó chính là mục đích của cột "Nhãn được chấp nhận".
- **Đối chiếu thẻ với finding** (để so với `reference_labels.md`): C01 = F8, C02 = F10, C03 = F3, C04 = F12, C05 = F5, C06 = F1, C07 = F7, C08 = F13, C09 = F6, C10 = F11, C11 = F4, C12 = F9. F2 bị bỏ vì trùng F1.
