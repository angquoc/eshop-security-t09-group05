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
Bản tiếng Việt của slides/chapters/audit_a01.md (phần 5: Audit Nhóm A, mảng của Hương: A01). Ngọc soạn ngày 12/11/2026 từ tài liệu của Hương, Hương duyệt. Khớp từng slide; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Lệnh, code, tên file, tên loại lỗi (BFLA, BOLA, BOPLA).
Nguồn: report/User_Guide.md §4.5.2; scripts/zap/.
-->

## A01 Broken Access Control: Làm việc không được phép

- **Là gì:** Server để người gọi dùng chức năng của vai trò khác (BFLA), đụng vào đối tượng của người khác (BOLA) hoặc đặt một trường không được phép (BOPLA). **Vi phạm:** Authorization, kèm Confidentiality và Integrity.
- **CVE thật:** CVE-2025-29927, Next.js: Một header được chế sẵn bỏ qua middleware kiểm quyền (CWE-285), cùng gốc lỗi với #1.

| # | Loại | EShop (`server.js`) |
| --- | --- | --- |
| 1 | BFLA | Route admin kiểm token, không bao giờ kiểm `role` (`:100–110`) |
| 2 | BFLA | Tạo, sửa, xóa sản phẩm không cần đăng nhập (`:167, 179, 191`) |
| 3 | BOLA | Đơn hàng nào cũng đọc được theo id, không đăng nhập, không kiểm chủ (`:344–349`) |
| 4 | BOPLA | Cập nhật hồ sơ nhận `role` từ body (`:118–129`) |
| 5 | BOPLA | Đăng nhập và `/api/users/me` trả cả cột `password` (`:52, 112–115`) |

<!-- Nguồn: User_Guide §4.5.2 bảng và bước 1–2. Paper (bước 5): BACScan, CCS 2025; BolaRay, CCS 2024; mass assignment trong REST API, ICSE 2023 -->

---

## A01: Phát hiện thủ công

1. **Liệt kê mọi route và middleware của nó**, rồi hỏi "ai được gọi route này?":

```bash
grep -nE '^app\.(get|post|put|delete)' eshop-sut/backend/server.js
```

Route không có `authenticateToken` (#2, #3) và route admin chỉ có `authenticateToken` (#1) lộ ra ngay; `role` trong `req.body` (#4) và `SELECT *` trên `users` (#5) cũng vậy.

2. **Gửi lại từng request với danh tính sai:** Đăng nhập `test@eshop.com`, chép token, gọi các route admin, đơn hàng, hồ sơ bằng token đó, không token, id của người khác, thêm trường `role`:

```bash
curl -H "Authorization: Bearer $USER_TOKEN" localhost:3000/api/admin/users    # -> 200, cả danh sách user
```

<!-- Bằng tool: ZAP baseline 0/5; ZAP Automation Framework có checkpoint 5/5 (chương ZAP). Nguồn: User_Guide §4.5.2 bước 3–4 -->

---

## A01: PoC trên EShop

`scripts/zap/run_a01.sh` (database được tạo lại trước và sau khi chạy):

| # | Request (danh tính) | Câu trả lời an toàn | Trước | Sau khi sửa |
| --- | --- | --- | --- | --- |
| 1 | Danh sách user và đơn hàng của admin (token user) | 403 | **200** | 403 |
| 2 | Tạo sản phẩm (không token) | 401 | **200** | 401 |
| 3 | Đơn 1–10 từ CSV (token user) | 404 với đơn của người khác | **Đọc được 4/10** | 0/10 |
| 4 | `"role":"admin"` khi cập nhật hồ sơ | 400 | **200**, role thành admin | 400 |
| 5 | `GET /api/users/me` | không có `password` | **Alert High** | không có alert |

<!-- Nguồn: User_Guide §4.5.2 bước 6 -->

---

## A01: Cách sửa, và những gì chưa sửa

`scripts/zap/fix_a01.patch` (51 dòng thay đổi trong `server.js`):

- **#1, #2:** Middleware `requireAdmin` (`role !== "admin"` → 403) trên cả 10 route admin và danh mục, và 3 route ghi sản phẩm.
- **#3:** Đơn hàng cần đăng nhập và truy vấn bằng `WHERE id = ? AND user_id = ?`: Đơn của người khác trả 404.
- **#4:** Từ chối mọi body có `role` (400). **#5:** Liệt kê cột thay cho `SELECT *`.

Soạn cùng AI, chỉ chấp nhận khi lần chạy "sau" qua mọi checkpoint. **Còn mở:** `requireAdmin` tin role trong JWT, chỉ an toàn khi bỏ khóa JWT viết cứng; mật khẩu vẫn lưu dạng rõ (A04, phần của nhóm T09 kia).

<!-- Nguồn: User_Guide §4.5.2 bước 6 (danh sách sửa, ghi chú của người duyệt) -->
