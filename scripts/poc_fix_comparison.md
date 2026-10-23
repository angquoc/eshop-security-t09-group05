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

### 2.1 XSS — bước kiểm chứng trên trình duyệt
Script chỉ chứng minh **nửa phía server** (payload được lưu và trả về không escape). `alert()` chỉ nổ trong trình duyệt, nên kiểm tay như sau:
1. Mở web `http://localhost:5173`, **Đăng ký** tài khoản với **Tên** = `<img src=x onerror=alert(document.cookie)>`.
2. Đăng nhập. Header gọi `frontend-web/src/App.jsx:27`:
   `<span dangerouslySetInnerHTML={{ __html: \`Chào, ${user.name}\` }} />`.
3. `onerror` chạy → hộp `alert` hiện cookie. Đây là **stored XSS** (#25): nổ ở mọi trang có header, với mọi phiên đăng nhập của nạn nhân.
   (Tương tự: #24 phản chiếu ở ô tìm kiếm `Home.jsx:64`; #26 stored ở địa chỉ giao hàng, trang admin `App.jsx:801`.)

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

**Fix AI thường đề xuất** (dán finding Semgrep + code vào Claude/ChatGPT):
- Gần như luôn ra đúng ý chính: **parameterized query với `?`**. Đây là phần AI làm tốt.
- Khác biệt thường gặp phải tự sửa lại:
  1. Nhiều AI chỉ sửa dòng `query` mà **quên luôn phần lộ lỗi SQL** ở dòng 148 (lỗi #59) — vì prompt chỉ hỏi về SQLi. → Phải nhắc riêng.
  2. Có AI đề xuất **escape thủ công** (thay `'` bằng `''`) hoặc **whitelist ký tự** thay vì tham số hóa — chạy được nhưng yếu hơn và dễ sót. Tham số hóa mới là cách chuẩn.
  3. Có AI viết `LIKE '%?%'` → **sai**: dấu `?` trong chuỗi không phải placeholder, sẽ lỗi hoặc không bind. Phải dùng `'%' || ? || '%'` (hoặc truyền `%${q}%` vào mảng tham số).

**Kiểm chứng fix thật (chạy trên chính `database.sqlite`, 23/10/2026):** thay câu query bằng bản tham số hóa rồi gọi `db.all(q, [searchQuery], ...)`:

```
fixed + 'iPhone'            -> 1 rows    (tìm kiếm bình thường vẫn chạy)
fixed + "' OR '1'='1"       -> 0 rows    (payload bị coi là chuỗi literal)
fixed + UNION payload        -> 0 rows    (injection bị vô hiệu hóa)
```

→ Bản tham số hóa giữ đúng chức năng tìm kiếm nhưng vô hiệu hóa cả boolean lẫn UNION. (Đây là kiểm chứng tay trên DB; chưa gắn thành checkpoint tự động trong `poc_injection.py` — bước sau có thể thêm ca "scan bản đã fix phải trả 0 dòng".)

**Kết luận:** hướng fix của AI đúng, nhưng phải người kiểm: (a) nhắc nó xử lý luôn lỗi lộ thông báo, (b) loại các biến thể escape/whitelist, (c) bắt lỗi cú pháp placeholder trong `LIKE`.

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

**Fix AI thường đề xuất:**
- Hay gợi ý **DOMPurify**: `dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(user.name) }}`. Đúng về mặt an toàn **nhưng thừa**: ở đây `user.name` là text thuần, không cần HTML, nên cách gọn và đúng nhất là **bỏ hẳn `dangerouslySetInnerHTML`**, render `{user.name}`. Thêm thư viện sanitize chỉ hợp lý khi thật sự cần hiển thị HTML.
- Có AI chỉ sửa 1 trong các điểm sink (ví dụ chỉ `App.jsx`) mà bỏ sót `Home.jsx:64`, `frontend-admin/App.jsx:801`. → Phải đưa cả danh sách 4 sink (từ `grep dangerouslySetInnerHTML`) cho nó.

**Kết luận:** AI an toàn nhưng hay "fix thừa" (kéo DOMPurify vào) và dễ sót sink. Người phải chốt: ở đâu là text thì render text, và sửa **đủ cả 4 vị trí**.

---

## 4. Liên hệ bước sau
- Script + output này là nguyên liệu cho `report/User_Guide.md` §4.5.1 (PoC + fix) và §5 Failure Modes.
- Custom Semgrep rule (mục 2 của tuần) sẽ nhắm đúng 2 sink này: template string trong câu SQL và `dangerouslySetInnerHTML`.
