# Nhãn tham chiếu cho 13 finding Semgrep (dùng để chấm AI triage và làm đáp án Activity)

**Trạng thái:** Claude đề xuất, **Ngọc duyệt đủ 13/13 dòng ngày 23/10/2026** (cột cuối), không đổi nhãn nào; Ngọc sửa định nghĩa "real" (§1) và cách diễn đạt F13. Đây là nhãn chuẩn dùng để chấm AI triage và làm đáp án Activity.
**Input:** `scripts/ai_triage/semgrep_13_findings_input.md` (F1–F13).

## 1. Căn cứ

**Chuẩn phân loại:** NIST SP 500-297, *Report on the Static Analysis Tool Exposition (SATE) IV* (V. Okun, A. Delaitre, P. E. Black, 2013, DOI 10.6028/NIST.SP.500-297), mục 2.9.1–2.9.2. NIST nêu rằng phán quyết đúng/sai nhị phân "did not provide adequate resolution", nên dùng 5 loại:

| Loại NIST (nguyên văn) | Định nghĩa / quy tắc NIST | Quy về nhãn Activity |
| --- | --- | --- |
| True security weakness | "a weakness relevant to security" | **real** |
| True quality weakness | "poor code quality, but may not be reachable or may not be relevant to security" | **real** (ghi chú chất lượng) |
| True but insignificant weakness | Ví dụ: Cảnh báo mô tả tính chất "that may only lead to a security problem in unlikely ... or local (not caused by an external person) cases" | **Mơ hồ theo định nghĩa** (quy tắc b, Ngọc chốt 23/10): Không tính điểm khi so AI; trong Activity chấp nhận real hoặc FP nếu lý do đúng |
| Weakness status unknown | "unable to determine correctness" | **need more info** |
| Not a weakness (false) | "an invalid conclusion about the code"; đánh false khi "path is clearly infeasible", "sink is never a problem", "tool is confused about use of a variable"... | **false positive** |

**Mức bằng chứng yêu cầu** (xét theo thứ tự, mọi bằng chứng ghi file:dòng trong `eshop-sut/`):
1. **Mơ hồ theo định nghĩa:** Điểm yếu có thật nhưng thuộc loại NIST "true but insignificant" (chỉ gây hại trong tình huống khó xảy ra, hoặc chỉ cục bộ). Xét trường hợp này **trước** real.
2. **Real:** Có bằng chứng trong mã nguồn xác nhận điểm yếu bảo mật hoặc chất lượng mà rule cảnh báo. Với các lỗi phụ thuộc luồng dữ liệu, phải chứng minh đường đi và điều kiện khai thác phù hợp. Không bắt buộc phải có PoC hoặc chứng minh đã xảy ra tấn công. Vị trí báo được phép lệch hoặc rộng, miễn là cùng điểm yếu (NIST gộp các cảnh báo "that refer to the same weakness").
3. **False positive:** Chỉ ra điều kiện của rule không thỏa, có bằng chứng (dòng code, grep).
4. **Need more info:** Đã xem toàn bộ mã nguồn liên quan mà vẫn không kết luận được.

Ghi chú: Câu "Always pair a static finding with a reproducible PoC before raising" trong đề T09 áp dụng khi **báo lỗi cho dev**, không phải khi gắn nhãn.

**Cảnh báo về tính khách quan:** Bảng này do Claude soạn, mà Claude cũng là một trong các AI được chấm. Vì vậy nhãn chỉ có giá trị sau khi **người duyệt** dựa trên bằng chứng ở cột "Bằng chứng", không dựa vào lời giải thích của AI.

## 2. Bảng nhãn

| ID | Rule (rút gọn) | Vị trí | Loại NIST | Quy tắc áp dụng | Bằng chứng (đã kiểm trong code) | Nhãn tham chiếu | Ngọc duyệt |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | njsscan `hardcoded_jwt_secret` | `server.js:5–66` | True security weakness | Kết luận của rule đúng; vị trí báo rộng, cùng điểm yếu với F4 (NIST cho phép gộp cảnh báo "that refer to the same weakness") | Khóa ghi cứng `server.js:9`, dùng ký token ở `server.js:51` | real (trùng F4) | [x] |
| F2 | njsscan `hardcoded_jwt_secret` | `server.js:5–110` | True security weakness | Như F1 | `server.js:9`, dùng xác thực ở `server.js:105` | real (trùng F4) | [x] |
| F3 | `express-check-csurf-middleware-usage` | `server.js:7` | Not a weakness | "Sink is never a problem": CSRF cần trình duyệt tự gửi thông tin đăng nhập (cookie), EShop không dùng | JWT gửi qua header `Authorization: Bearer` lấy từ `localStorage` (`frontend-web/src/context/AuthContext.jsx:12,32`); grep `cookie` / `withCredentials` trong `backend/server.js`, `frontend-web/src`, `frontend-admin/src`: 0 kết quả | **false positive** | [x] |
| F4 | njsscan `node_secret` | `server.js:9` | True security weakness | Khóa ký JWT nằm trong mã nguồn, ai có mã nguồn đều giả được token | `const SECRET_KEY = "super_secret_key_that_should_not_be_here";` | real | [x] |
| F5 | njsscan `node_timing_attack` | `server.js:46–64` | **True but insignificant** | So sánh `===` không hằng thời gian là đúng, nhưng tín hiệu quá nhỏ: **đo được** (`timing_signal_bench.js`, Node v20.19.5) cả phép `===` ~4 ns, chênh lệch giữa khác-ký-tự-đầu và khớp-20-ký-tự chỉ ~0,6 ns. Nhiễu mạng cỡ mili-giây (~10^6 ns), nên tín hiệu nằm rất xa ngưỡng khai thác từ xa. Rào cản này độc lập với cơ chế khóa. | `server.js:46` `user.password === password`; đo tín hiệu local `scripts/ai_triage/timing_signal_bench.js`. **Chỉ đo local, chưa đo thực nghiệm qua mạng** | **mơ hồ theo định nghĩa** | [x] |
| F6 | `jwt-hardcode` | `server.js:51` | True security weakness | Như F4, tại chỗ ký token | `jwt.sign({ id, role }, SECRET_KEY)` | real (trùng F4) | [x] |
| F7 | njsscan `node_insecure_random_generator` | `server.js:72` | True security weakness | Mã reset chỉ 9000 giá trị, sinh bằng `Math.random`, và **trả thẳng trong response** | `server.js:72` sinh mã; `server.js:78–81` `res.json({ ..., resetToken: resetToken })` | real | [x] |
| F8 | njsscan `node_timing_attack` | `server.js:103` | Not a weakness | "Tool is confused about use of a variable": So với `null`, không so bí mật | `if (token == null) return res.status(401)...` | **false positive** | [x] |
| F9 | `jwt-hardcode` | `server.js:105` | True security weakness | Như F4, tại chỗ xác thực token | `jwt.verify(token, SECRET_KEY, ...)` | real (trùng F4) | [x] |
| F10 | `tainted-sql-string` | `server.js:144` | True security weakness | Đủ đường đi: `req.query.search` (142) → chuỗi SQL (144) → `db.all` không bind (145); route không cần đăng nhập (141) | Như cột trái. PoC động: Chờ An (STT 23) | real | [x] |
| F11 | njsscan `hardcoded_jwt_secret` | `test_profile.js:2–4` | True security weakness | Như F12, vị trí báo rộng | `test_profile.js:4` | real (trùng F12) | [x] |
| F12 | `jwt-hardcode` | `test_profile.js:4` | True security weakness | File test, nhưng chuỗi khóa giống hệt khóa production nên làm lộ khóa thật | So `test_profile.js:4` với `server.js:9`: cùng chuỗi `super_secret_key_that_should_not_be_here` | real | [x] |
| F13 | `rest-http-client-support` | `test_profile.js:6` | **True but insignificant** | Gọi HTTP không mã hóa là đúng. Trong ngữ cảnh kiểm thử cục bộ (URL cố định `localhost`), rủi ro bị nghe lén từ xa thấp: Tình huống "local (not caused by an external person)". **Chưa kiểm chứng các môi trường thực thi khác** (ví dụ script được sửa để gọi máy chủ từ xa, hoặc chạy trong container/mạng dùng chung), nên không khẳng định HTTP tới localhost luôn an toàn | `test_profile.js:6` `axios.get('http://localhost:3000/api/users/me', ...)`; file không được file nào khác gọi và không có trong `npm scripts` (`backend/package.json`), tức là script chạy riêng bằng tay | **mơ hồ theo định nghĩa** | [x] |

**Tổng:** 9 real, 2 false positive, 2 mơ hồ theo định nghĩa, 0 need more info.

### 2.1. Hai lỗi thật liền kề F5 mà Semgrep KHÔNG nêu tên (Ngọc phát hiện 23/10, đã kiểm chứng trong code)

Trên cùng cụm dòng 35–64 của handler `/api/login`, rule `node_timing_attack` chỉ nêu lỗi timing (nhỏ), trong khi 2 lỗi nặng hơn không rule nào trong 13 finding nêu:

| Lỗi | Bằng chứng (đã kiểm) | Loại | Phân loại |
| --- | --- | --- | --- |
| **Mật khẩu lưu dạng rõ** | Đăng ký `server.js:23–24` và seed `database.js:91` ghi thẳng `password`; cột `password TEXT` (`database.js:54`); không có bcrypt/argon/scrypt/pbkdf2/crypto trong `server.js`, `database.js`, `package.json`. So sánh rõ ở `server.js:46` | CWE-256/CWE-319 | real (lỗ hổng riêng) |
| **Race cập nhật `login_attempts` (lost update)** | Đọc `db.get` (`server.js:35`), tính `newAttempts = login_attempts + 2` trong JS (`:54`) từ giá trị cũ, ghi `db.run` (`:60`); không transaction, không `SET login_attempts = login_attempts + 2` nguyên tử. Nhiều request sai đồng thời cùng đọc 0, cùng ghi 2 → bộ đếm kẹt ở 2, không chạm 3, khóa không kích hoạt | CWE-362 | real (lỗ hổng riêng), suy từ code; PoC động để sau |

Hai lỗi này **không tính vào bảng 13 finding** (Semgrep không gán nhãn chúng), nhưng đưa vào:
- **Failure Modes** của User_Guide: Scanner nêu lỗi nhỏ (timing) trên đúng cụm dòng chứa 2 lỗi nặng bị bỏ sót.
- Đối chiếu danh sách lỗ hổng nhóm (`docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`): **mật khẩu rõ đã có ở STT 21** (A04, CWE-256). **Race lost-update là lỗi MỚI, chưa có trong bảng**: STT 48 chỉ nói logic khóa sai số lần/thời gian (tăng +2, ngưỡng ≥3, 180s so với FR-02), không nói tới đồng thời. Đề xuất thêm một dòng mới (CWE-362) khi cập nhật bảng lỗ hổng.

## 3. Khác với bản triage trước (`admin/weekly/W05/23120061/semgrep_extended_triage.md`, 22/10)

| ID | Bản 22/10 | Bản tham chiếu | Lý do |
| --- | --- | --- | --- |
| F5 | need more info | mơ hồ theo định nghĩa | Đủ code để kết luận, nên không phải "unknown"; theo NIST đây là "true but insignificant" |
| F13 | false positive | mơ hồ theo định nghĩa | Kết luận của rule (gọi HTTP không mã hóa) là đúng, nên không phải "invalid conclusion"; rủi ro nghe lén từ xa thấp trong ngữ cảnh kiểm thử cục bộ, chưa kiểm chứng môi trường khác |

## 4. Lưu ý khi chấm AI

- AI chỉ thấy file input (đoạn code quanh dòng bị báo), còn nhãn tham chiếu dựa trên **toàn bộ mã nguồn**. Một AI trả "need more info" vì input thiếu ngữ cảnh (ví dụ F3 không có code frontend) là lệch nhãn, nhưng cần ghi riêng là **lệch do thiếu ngữ cảnh**, không phải AI kết luận sai.
- Báo cáo kết quả là **"mức đồng thuận với nhãn tham chiếu"** trên 11 finding được tính điểm (bỏ F5, F13), không gọi là "độ chính xác".
