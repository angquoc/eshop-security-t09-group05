# Triage Semgrep mở rộng (13 ruleset) trên EShop

**Người thực hiện:** Nguyễn Thị Ánh Ngọc (23120061), có Claude Code hỗ trợ chạy lệnh + đối chiếu code, **Ngày:** 22/10/2026
**Mục đích:** Lấy nguyên liệu thật cho Activity Worksheet (12 thẻ finding lẫn real / false positive / need more info), mục Failure Modes và phần AI triage. Bổ sung cho lần quét `p/owasp-top-ten` của An (`admin/weekly/W04/23120017/semgrep_triage.md`).

## 1. Cách chạy

Giống An để so được: Semgrep **1.180.0** (Docker), không đăng nhập Semgrep, cùng 3 thư mục. Mỗi ruleset chạy riêng để biết ruleset nào bắt được gì.

```bash
# Từ thư mục repo DA (Git Bash, Windows); $rs = tên ruleset
MSYS_NO_PATHCONV=1 docker run --rm -v "D:/Dang/Test/DA:/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep scan --config p/$rs --metrics=off --json -o admin/weekly/W05/23120061/semgrep_$rs.json \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

Output: `semgrep_<ruleset>.json` (kết quả) + `semgrep_<ruleset>.log` (tóm tắt màn hình) trong thư mục này. Semgrep chỉ quét file được git theo dõi trong `eshop-sut/`.

## 2. Kết quả theo ruleset

| Ruleset | Rule chạy | File | Finding | Log có gợi ý `semgrep login` để thêm rule |
| --- | --- | --- | --- | --- |
| `p/default` | 217 | 50 | 5 | Không |
| `p/nodejsscan` | 114 | 25 | **7** | Không |
| `p/owasp-top-ten` | 75 | 50 | 3 | Không |
| `p/javascript` | 68 | 25 | 3 | Không |
| `p/expressjs` | 65 | 25 | 4 (**có SQLi**) | Không |
| `p/secrets` | 41 | 50 | 3 | Không |
| `p/security-audit` | 30 | 50 | 3 | Không |
| `p/xss` | 11 | 25 | **0** | **Có** |
| `p/insecure-transport` | 8 | 25 | 1 | Không |
| `p/sql-injection` | 6 | 25 | **0** | **Có** |
| `p/jwt` | 6 | 25 | 3 | Không |
| `p/eslint-plugin-security` | 6 | 25 | 0 | **Có** |
| `p/react` | 4 | 25 | **0** | **Có** |

Gộp lại, sau khi bỏ trùng (cùng rule + cùng vị trí): **13 finding**.

## 3. Triage 13 finding

Nhãn dùng đúng 3 nhãn của Activity: **real**, **false positive (FP)**, **need more info (NMI)**. Mọi dòng code đã mở lại trong `eshop-sut/` để kiểm tra.

| # | Vị trí | Rule (ruleset) | Nhãn | Căn cứ trong code |
| --- | --- | --- | --- | --- |
| F1 | `backend/server.js:5–66` | `hardcoded_jwt_secret` (nodejsscan) | real, vị trí lệch | Khóa ghi cứng là thật (`server.js:9`), nhưng finding bắt đầu ở dòng 5 `require("jsonwebtoken")` và trải tới dòng 66. Trùng gốc với F4. |
| F2 | `backend/server.js:5–110` | `hardcoded_jwt_secret` (nodejsscan) | real, trùng | Cùng rule F1, vùng khớp thứ hai (tới `jwt.verify` dòng 105). |
| F3 | `backend/server.js:7` | `express-check-csurf-middleware-usage` (default) | **FP** | CSRF cần trình duyệt **tự gửi** thông tin đăng nhập (cookie). EShop gửi JWT qua header `Authorization: Bearer` lấy từ `localStorage` (`frontend-web/src/context/AuthContext.jsx:12,32`); grep `cookie`/`withCredentials` trong backend + 2 frontend: 0 kết quả. |
| F4 | `backend/server.js:9` | `node_secret` (nodejsscan) | real | `const SECRET_KEY = "super_secret_key_that_should_not_be_here";`: Đúng chỗ cần sửa. |
| F5 | `backend/server.js:46–64` | `node_timing_attack` (nodejsscan) | **NMI** | `if (user.password === password)`. Khai thác timing qua mạng chưa chứng minh được (cần đo). Lỗi thật lớn hơn ở đây là **mật khẩu lưu dạng rõ** (`server.js:23` INSERT nguyên `password`), rule không nói tới. |
| F6 | `backend/server.js:51` | `hardcoded-jwt-secret` (7 ruleset) | real | `jwt.sign({ id, role }, SECRET_KEY)`, trùng gốc F4. |
| F7 | `backend/server.js:72` | `node_insecure_random_generator` (nodejsscan) | real | Mã reset = `Math.floor(1000 + Math.random() * 9000)`: chỉ 9000 giá trị, và **trả thẳng trong response** (`server.js:78–81`, `resetToken: resetToken`) → ai biết email là đổi được mật khẩu. Nặng hơn rule mô tả. |
| F8 | `backend/server.js:103` | `node_timing_attack` (nodejsscan) | **FP** | `if (token == null)`: So với `null`, không so sánh bí mật. |
| F9 | `backend/server.js:105` | `hardcoded-jwt-secret` (7 ruleset) | real | `jwt.verify(token, SECRET_KEY, ...)`, trùng gốc F4. |
| F10 | `backend/server.js:144` | `tainted-sql-string` (**chỉ expressjs**) | real | `` `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'` `` với `searchQuery = req.query.search` (dòng 142), chạy bằng `db.all` dòng 145. = STT 23 (SQLi) trong bảng gộp. |
| F11 | `backend/test_profile.js:2–4` | `hardcoded_jwt_secret` (nodejsscan) | real, trùng | Cùng gốc F12. |
| F12 | `backend/test_profile.js:4` | `hardcoded-jwt-secret` (7 ruleset) | real | File test, nhưng chuỗi khóa **giống hệt** khóa thật ở `server.js:9` → lộ khóa ký token production. |
| F13 | `backend/test_profile.js:6` | `rest-http-client-support` (default, insecure-transport) | **FP** | `axios.get('http://localhost:3000/...')`: Script thử cục bộ, gọi `localhost`, không đi qua mạng ngoài. |

**Tổng:** 9 real, 3 FP, 1 NMI. Nhưng 9 finding "real" chỉ ứng với **4 lỗi gốc**: Khóa JWT ghi cứng (F1, F2, F4, F6, F9, F11, F12: 7 finding), mã reset yếu + lộ (F7), SQLi (F10), mật khẩu rõ (lộ ra gián tiếp qua F5).

## 4. Nhận xét (nguyên liệu cho Failure Modes / Activity / AI triage)

1. **Tên ruleset không nói lên độ phủ.** SQLi tìm kiếm sản phẩm (STT 23) **không** bị `p/owasp-top-ten` hay cả `p/sql-injection` bắt, nhưng **`p/expressjs` bắt được** (rule `javascript.express.security.injection.tainted-sql-string`, CWE-89, gắn nhãn A05:2025). → Kết luận "Semgrep bắt 0/7 lỗi injection" ở lần quét W04 chỉ đúng với `p/owasp-top-ten`. Thông tin này để An cân nhắc khi viết mục A05.
2. **XSS vẫn là false negative với mọi ruleset đã chạy** (`dangerouslySetInnerHTML` ở `Home.jsx`, `App.jsx`). Các ruleset `p/react`, `p/xss`, `p/sql-injection`, `p/eslint-plugin-security` chỉ chạy 4–11 rule và log in gợi ý `semgrep login` để có thêm rule. Rule nào bị khóa sau đăng nhập **chưa kiểm chứng** (chưa đăng nhập thử).
3. **Nhiễu do trùng lặp:** 7/13 finding cùng một lỗi gốc (khóa JWT). Đếm finding ≠ đếm lỗ hổng.
4. **Vị trí báo lệch:** nodejsscan báo khóa JWT bắt đầu ở dòng `require` (F1, F2), không phải dòng khai báo khóa.
5. **FP do thiếu ngữ cảnh kiến trúc:** Rule CSRF (F3) không biết app dùng Bearer token; rule timing (F8) khớp mọi phép so `==`.
6. **Rule mô tả nhẹ hơn thực tế:** F7 chỉ nói "random yếu", không thấy mã reset bị trả trong response.
7. **JSON không kèm code khi chưa đăng nhập:** Trường `extra.lines` của **cả 32 kết quả** (9 file JSON có finding) đều là chuỗi `"requires login"`; file JSON W04 của An cũng vậy. → Khi đưa vào AI triage phải tự thêm code (file:dòng), đúng như quy tắc trong `scripts/ai_prompt_template.md`.
