# Custom Semgrep rules — kết quả trước/sau trên EShop

**Người thực hiện:** Trần Thanh An (23120017) · **Ngày:** 23/10/2026
**Rule:** [`scripts/semgrep_eshop_rules.yaml`](../../../../scripts/semgrep_eshop_rules.yaml) (3 rule)
**Semgrep:** 1.182.1 (pip, Windows). *Lưu ý version:* lần quét baseline W04 dùng Docker `1.180.0`; hôm nay Docker Desktop không chạy nên mình dùng bản pip 1.182.1. Rule thuần cú pháp nên kết quả không phụ thuộc version.
**Output thật:** [`semgrep_custom_rules.txt`](semgrep_custom_rules.txt) · [`semgrep_custom_rules.json`](semgrep_custom_rules.json)

## 1. Vì sao viết custom rule
Lần quét W04 với `p/owasp-top-ten` bắt **0/7** lỗ hổng A05/A10 trong phạm vi của mình (xem `admin/weekly/W04/23120017/semgrep_triage.md`). 3 rule này nhắm đúng các sink mà ruleset mẫu bỏ sót.

## 2. Kết quả (20 finding, 0 lỗi parse)

| Rule | STT | Số finding | file:dòng | Khớp PoC / grep? |
|---|---|---|---|---|
| `eshop-sqli-template-string` | #23 | 1 | `backend/server.js:144` | Đúng sink SQLi (PoC SQLi-1/3) |
| `eshop-xss-dangerously-set-innerhtml` | #24/#25/#26 | 4 | `App.jsx:27`, `Home.jsx:64`, `Home.jsx:71`, admin `App.jsx:801` | 4 sink = grep G1; #25 PoC XSS-1 |
| `eshop-sql-error-leak` | #59 (+ cùng lớp) | 15 | `server.js:26,36,77,132,149,173,185,193,252,263,274,305,450,477,485` | #59 là PoC SQLi-2; 14 handler còn lại cùng CWE-209 |

> Rule lộ lỗi ban đầu chỉ bắt 1 dòng (`:149`, dạng `.send(\`...${err.message}...\`)`). Sau review mình mở rộng thêm dạng `res.status(500).json({ error: err.message })` → bắt đủ **15** chỗ lộ `err.message` ra client. Đây cũng là một bài học: rule hẹp tạo false negative.

## 3. So sánh trước / sau

| | `p/owasp-top-ten` (W04) | Custom rule (W05) |
|---|---|---|
| SQLi #23 | ✗ bỏ sót | ✓ `server.js:144` |
| Lộ lỗi SQL/err #59 | ✗ | ✓ 15 dòng (gồm `:149`) |
| 4 sink XSS #24/#25/#26 | ✗ | ✓ cả 4 (gồm `Home.jsx:71`) |
| Tổng | **0 finding trong phạm vi A05/A10** | **20 finding** (1 SQLi + 4 XSS + 15 lộ err) |

> *Làm rõ "0":* `p/owasp-top-ten` không phải trả về 0 tuyệt đối — nó báo **3 finding `hardcoded-jwt-secret`** (`server.js:51/105`, `test_profile.js:4`), nhưng cả 3 **ngoài phạm vi A05/A10** của mình (thuộc A04). Trong phạm vi A05/A10 thì đúng là 0. Kiểm lại hôm nay bằng pip 1.182.1 vẫn ra 3 finding ngoài phạm vi đó.

→ Custom rule biến kết quả "0 trong phạm vi" của ruleset mẫu thành 20 finding đúng. Minh chứng cho luận điểm: ruleset có chữ "OWASP" không phủ hết, nhưng Semgrep **có thể** bắt được nếu viết rule đúng sink.

## 4. Custom rule hơn grep (W04) ở đâu
- Rule XSS dùng **AST JSX**: có `pattern-not` loại trường hợp `__html` là chuỗi hằng (an toàn). grep G1 ở W04 thì không phân biệt được sink nguy hiểm với sink hằng → dễ báo thừa. (EShop không có sink hằng nào nên chưa quan sát được lần loại thật; đây là điểm rule tốt hơn về nguyên tắc.)
- Rule gắn sẵn CWE/OWASP + thông điệp sửa, chạy lại được trong CI; grep chỉ ra dòng.

## 5. Giới hạn (trung thực)
- Rule SQLi và error-leak dùng `pattern-regex` (khớp cú pháp template string), không phải taint thật. Với EShop là đủ và chính xác; ở codebase lớn nên nâng lên taint mode (`req.*` → sink `db.*`) để giảm phụ thuộc hình thức chuỗi.
- Chưa có rule cho #61 (callback bỏ `err`): Semgrep khó biểu diễn "err nhận nhưng không dùng" bằng pattern đơn giản; tạm để grep G5 (W04) lo phần này.
- Lần quét bỏ qua `node_modules` của backend (đã `npm install` để chạy PoC) vì Semgrep chỉ quét file git theo dõi; các file sink đều nằm trong 25 file được quét.
