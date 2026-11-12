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

<!--
Bản tiếng Việt của slides/chapters/audit_a05_a10.md (phần 5: Audit Nhóm A, mảng của An: A05, A10). Ngọc soạn ngày 12/11/2026 từ tài liệu của An, An duyệt. Khớp từng slide; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Lệnh, code, tên file, payload, tên rule, nhãn REAL / NEED MORE INFO.
Nguồn: report/User_Guide.md §4.5.1, §4.5.3, §5; scripts/poc_fix_comparison.md; admin/weekly/W05/23120017/.
-->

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
