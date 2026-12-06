# PoC A05 Injection — bằng chứng, cách chạy, và fix AI vs fix thật

**Người thực hiện:** Trần Thanh An (23120017) · **Ngày:** 23/10/2026
**Phạm vi:** chỉ chạy trên `http://localhost:3000` (EShop là SUT cố tình gài lỗi của môn).
**Script:** [`poc_injection.py`](poc_injection.py) · **Output thật:** [`../admin/weekly/W05/23120017/poc_output.txt`](../admin/weekly/W05/23120017/poc_output.txt)

Tài liệu này là phần **bằng chứng + so sánh fix** cho mục A05. Bản viết đầy đủ theo khung 7 bước nằm ở `report/User_Guide.md` §4.5.1 (làm ở bước sau).

---

## 1. Cách tái hiện (Record & Playback / Data-driven / Checkpoints)

```bash
# 1. Chạy SUT
cd eshop-sut/backend && npm install && node database.js && node server.js   # cổng 3000

# 2. Chạy PoC (thư mục gốc repo, cần Python 3, chỉ dùng thư viện chuẩn)
python scripts/poc_injection.py --out admin/weekly/W05/23120017/poc_output.txt
```

- **Data-driven:** mọi ca nằm trong danh sách `CASES` trong script; thêm lỗi = thêm 1 dòng.
- **Checkpoint:** mỗi ca có hàm `check` khẳng định PASS/FAIL; script trả exit code ≠ 0 nếu có ca hỏng.
- **Kết quả lần chạy thật:** `5/5 checkpoints passed` (xem file output).

---

## 2. Bằng chứng (trích từ lần chạy thật 23/10/2026)

| Ca | STT | Payload (ô `search`) | Kết quả quan sát |
| --- | --- | --- | --- |
| SQLi-1 | #23 | `' OR '1'='1` | 1 → **5 sản phẩm** (trả cả bảng) |
| SQLi-2 | #23/#59 | `'` | **HTTP 500** + `SQLITE_ERROR: unrecognized token: "'"` (lộ lỗi SQL) |
| SQLi-3 | #23 | `zzz' UNION SELECT id, email\|\|'\|'\|\|password\|\|'\|'\|\|role, 0, 'pwned', '', 0 FROM users -- ` | **Lấy được mật khẩu rõ**: `admin@eshop.com\|Admin123!\|admin`, `test@eshop.com\|Test1234!\|user` |
| XSS-1 | #25 | name = `<img src=x onerror=alert(document.cookie)>` | Server lưu + trả **nguyên văn không escape** trong response login |

> SQLi-3 là bằng chứng nặng nhất: ghép với lỗi mật khẩu lưu dạng rõ (#14/#15), một request ẩn danh ở ô tìm kiếm lấy được mật khẩu admin.
> Lưu ý: ca XSS đăng ký một user mới mỗi lần chạy nên bảng `users` lớn dần — số dòng UNION ở SQLi-3 tăng theo (lần chụp là 4, lần sau có thể 5…); checkpoint vẫn đúng vì chỉ cần có mật khẩu admin.

### 2.1 XSS — phân biệt self-XSS (#25) và stored XSS chéo tài khoản (#26)
Script chỉ chứng minh **nửa phía server** (payload được lưu và trả về không escape). `alert()` chỉ nổ trong trình duyệt.

**#25 là stored *self*-XSS, không phải chéo tài khoản.** `frontend-web/src/App.jsx:27` render tên của **chính người đang đăng nhập** (`user` lấy từ `useAuth()`), nên payload chỉ nổ trong phiên của chính kẻ tấn công. Trang admin hiển thị tên khách bằng **text thuần** (`frontend-admin/src/App.jsx:795`, `{o.user_name}`), không phải `__html`. Điều này khớp với khảo sát nhóm (#25): *"màn hình này hiển thị tên của chính người đang đăng nhập. Chưa chứng minh stored XSS chéo tài khoản."* Kiểm tay:
1. Web `http://localhost:5173`, **Đăng ký** với **Tên** = `<img src=x onerror=alert(document.cookie)>`.
2. Đăng nhập → header gọi `App.jsx:27` → `onerror` chạy, `alert` hiện **trong phiên của chính mình**.
3. **Ảnh minh chứng (chạy thật qua Chrome):** `../admin/weekly/W05/23120017/03_xss_stored_alert.png` — payload nổ, banner đỏ hiện **JWT phiên bị đánh cắp** từ `localStorage` (EShop lưu token ở `localStorage` nên `document.cookie` rỗng; token mới là thứ bị lộ). Log: `03_xss_evidence.txt` (có text `alert()` bắt được). Tự động hóa: `scripts/poc_injection.py` chứng minh nửa server; ảnh này chứng minh JS thực thi trên UI.

**#26 mới là stored XSS chéo tài khoản (nguy hiểm hơn).** Đặt hàng với **địa chỉ giao hàng** chứa payload → admin mở trang đơn hàng, `frontend-admin/src/App.jsx:801` render `o.shipping_address` bằng `dangerouslySetInnerHTML` → payload nổ **trong phiên admin** (nạn nhân khác người tấn công).
(#24 là phản chiếu ở ô tìm kiếm `Home.jsx:64`, nổ trong phiên người nhập.)

---

## 3. Fix AI vs fix thật

### 3.1 SQL Injection — `backend/server.js:142–149`

**Code lỗi:**
```js
const searchQuery = req.query.search;
const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
db.all(query, [], (err, rows) => {
  if (err)
    return res.status(500).send(`<h1>Database Error</h1><p>${err.message}</p>`);
  res.json(rows);
});
```

**Fix thật (tham số hóa + bỏ lộ lỗi):**
```js
const searchQuery = req.query.search;
const query = `SELECT * FROM products WHERE name LIKE '%' || ? || '%'`;
db.all(query, [searchQuery], (err, rows) => {
  if (err) {
    console.error("product search failed:", err);        // log phía server
    return res.status(500).json({ error: "Internal error" }); // thông báo chung
  }
  res.json(rows);
});
```

**Fix AI (lần chạy có ghi lại):** Prompt C chạy một lần cho lỗi này, ngày 23/10/2026, Claude Opus 4.8 trong Claude Code (clip `ngoc_n04_ai_fix.mp4`, output: [`ai_triage/demo_n04_promptC_sqli_output.md`](ai_triage/demo_n04_promptC_sqli_output.md)).
- AI dùng `LIKE ?` và truyền `` `%${searchQuery}%` `` vào mảng tham số: cũng đúng gốc lỗi như fix thật.
- AI sửa luôn lỗi lộ thông báo SQL (#59), trả `{"error": "Database error"}`. Lần chạy này đọc được repo (nó gọi lỗi là "finding #59"), nên không phải kết quả độc lập.
- Khác fix thật: AI không ghi log phía server; phần "chạy lại PoC sẽ FAIL" chỉ là dự đoán, chưa chạy.

> Bản trước của mục này có liệt kê "fix AI thường đề xuất" (quên lỗi #59, escape thủ công, viết `LIKE '%?%'` sai âm thầm). Các ý đó không có lần chạy AI nào làm bằng chứng nên đã bỏ (xem AI-02 của An, Artifact #5). Riêng `LIKE '%?%'`: chạy thử bằng node-sqlite3 (06/12/2026), dấu `?` nằm trong chuỗi nên không phải tham số, và khi truyền giá trị vào thì lệnh **báo lỗi** `SQLITE_RANGE: column index out of range`, không im lặng. Vì vậy fix thật dùng `'%' || ? || '%'`.

**Kiểm chứng fix thật (chạy trên chính `database.sqlite`, 23/10/2026):** thay câu query bằng bản tham số hóa rồi gọi `db.all(q, [searchQuery], ...)`:

```
fixed + 'iPhone'            -> 1 rows    (tìm kiếm bình thường vẫn chạy)
fixed + "' OR '1'='1"       -> 0 rows    (payload bị coi là chuỗi literal)
fixed + UNION payload        -> 0 rows    (injection bị vô hiệu hóa)
```

→ Bản tham số hóa giữ đúng chức năng tìm kiếm nhưng vô hiệu hóa cả boolean lẫn UNION. (Đây là kiểm chứng tay trên DB; chưa gắn thành checkpoint tự động trong `poc_injection.py` — bước sau có thể thêm ca "scan bản đã fix phải trả 0 dòng".)

**Kết luận:** lần chạy có ghi lại cho ra cùng cách sửa gốc lỗi với fix thật. Fix chỉ được tính khi đã chạy kiểm chứng (bảng trên); dự đoán của AI về kết quả PoC chưa được tính.

### 3.2 Stored XSS — `frontend-web/src/App.jsx:27` (và `Home.jsx:64`)

**Code lỗi:**
```jsx
<span dangerouslySetInnerHTML={{ __html: `Chào, ${user.name}` }} />
```

**Fix thật (render như text, React tự escape):**
```jsx
<span>Chào, {user.name}</span>
```
Tương tự `Home.jsx:64` đổi thành `Kết quả tìm kiếm cho: {search}`. Phòng thủ nhiều lớp: backend cũng nên kiểm tra/lọc `name` lúc đăng ký, nhưng sửa ở sink là bắt buộc.

**Fix AI:** nhóm chưa chạy AI để đề xuất fix cho lỗi XSS, nên mục này không so sánh. (Bản trước có liệt kê "fix AI thường đề xuất" như DOMPurify, sót sink; các ý đó không có lần chạy nào làm bằng chứng nên đã bỏ.)

**Lưu ý khi sửa:**
- Ở đây `name` và `search` là text thuần, không cần HTML, nên bỏ hẳn `dangerouslySetInnerHTML` và render như text. Chỉ dùng thư viện lọc HTML (ví dụ DOMPurify) khi thật sự cần hiển thị HTML.
- Phải sửa **đủ cả 4 sink** mà rule `eshop-xss-dangerously-set-innerhtml` báo: `frontend-web/src/App.jsx:27`, `Home.jsx:64`, `Home.jsx:71`, `frontend-admin/src/App.jsx:801` (dòng có `dangerouslySetInnerHTML`; Semgrep báo ở dòng mở thẻ nên có thể lệch 2–3 dòng).

---

## 4. Liên hệ bước sau
- Script + output này là nguyên liệu cho `report/User_Guide.md` §4.5.1 (PoC + fix) và §5 Failure Modes.
- Custom Semgrep rule (mục 2 của tuần) sẽ nhắm đúng 2 sink này: template string trong câu SQL và `dangerouslySetInnerHTML`.
