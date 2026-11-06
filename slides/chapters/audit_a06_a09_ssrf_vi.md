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
Bản tiếng Việt của slides/chapters/audit_a06_a09_ssrf.md (phần 5: Audit Nhóm A, phần của Ngọc). Khớp từng slide; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Lệnh, code, tên file, tên tool, thuật ngữ (finding, PoC, fix, sink, failure mode).
Nguồn mọi khẳng định: docs/audit/A06_A09_SSRF_vi.md (EShop commit 85af3ba, dòng code kiểm 23/10/2026).
Paper (bước 5) chỉ ghi 1 dòng trong ghi chú; chạy lại paper làm sau buổi trình bày (quyết định 6/11).
-->

## A06 Insecure Design: Code chạy đúng, thiết kế sai

- **Là gì:** Người dùng phá được quy tắc nghiệp vụ, vì server lấy từ client một giá trị lẽ ra server phải tự tính, hoặc không ép buộc một quy tắc (ai, khi nào, bao nhiêu lần).
- **Vi phạm:** Integrity (giá, đơn hàng, giảm giá) và Authorization (quy tắc nghiệp vụ).
- **CVE thật:** CVE-2025-6025, plugin tip của WooCommerce: Không kiểm ở server, nên tip âm biến thành giảm giá, tới mức đơn miễn phí (CWE-602).

| EShop (`server.js`) | Lỗi | Quy tắc bị phá |
| --- | --- | --- |
| #38 `:299, :303` | Checkout lưu tổng tiền do client gửi | FR-08 |
| #39–#42 `:362–454` | Coupon: `>` thay vì `>=`, công thức % sai, không cần đăng nhập, client tự ghi lượt dùng | FR-09 |
| #43 `:504–507`, #44 `:329` | Admin tự xóa tài khoản mình; hủy đơn đang giao | Quy tắc nghiệp vụ, FR-10 |

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.1, §1.2 (NVD, kiểm 23/10/2026) -->

---

## A06: Phát hiện thủ công

Đây là cách đã tìm ra #38–#44:
1. Đối chiếu spec với code: Với mỗi quy tắc trong yêu cầu, tìm dòng code phía server ép buộc nó.
2. Tìm giá trị server lẽ ra phải tự tính: Grep các handler tìm trường `req.body.` như `total_amount`, `user_id`, `status`.
3. Sửa request (curl, ZAP Request Editor): Đổi `total_amount`, gửi giá trị biên (đúng bằng `min_order_amount`), bỏ `user_id`, bỏ qua một bước (không gọi `/api/coupon-usage`), hoặc đổi trạng thái sai lúc (hủy đơn đang `shipping`).

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.3 -->

---

## A06: Tool thấy được gì


| Tool | Kết quả trên các dòng A06 | Vì sao |
| --- | --- | --- |
| Semgrep, 13 ruleset | 0 finding | Rule so mẫu code, không biết yêu cầu nghiệp vụ |
| ZAP baseline | 0 alert liên quan | Chỉ GET, không đăng nhập: Chưa từng gửi request checkout hay coupon |
| AI, Prompt D | Đủ 7 lỗi (#38–#44), mỗi yêu cầu một lượt: FR-08, FR-09, FR-10, FR-19 | AI đọc yêu cầu đặt cạnh code. #44 được một comment trong code nói sẵn quy tắc |

**Ghép cặp:** AI liệt kê quy tắc bị vi phạm kèm request khai thác cụ thể; người gửi lại từng request trên EShop rồi mới tính là lỗi.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.3, §1.4. Paper (bước 5): YuraScanner, NDSS 2025 (CORE A*), dùng LLM đi tới các luồng nhiều bước nhưng chỉ test XSS, không test logic -->

---

## A06: PoC trên EShop và cách sửa

PoC #38 (PowerShell, server đang chạy, tài khoản demo công khai trong `database.js:93`):

```powershell
$base = "http://localhost:3000"
$login = Invoke-RestMethod -Method Post -Uri "$base/api/login" -ContentType "application/json" `
  -Body '{"email":"test@eshop.com","password":"Test1234!"}'
$h = @{ Authorization = "Bearer $($login.token)" }
Invoke-RestMethod -Method Post -Uri "$base/api/checkout" -ContentType "application/json" -Headers $h `
  -Body '{"total_amount":1,"shipping_address":"test"}'
Invoke-RestMethod -Uri "$base/api/orders/my-orders" -Headers $h | Format-Table id, total_amount, status
```

Kết quả: `Checkout successful`, rồi đơn 1 được lưu với `total_amount 1`. #39–#41 xác nhận cùng cách (chương AI). #42–#44 chưa chạy.
**Cách sửa:** Client chỉ gửi mã sản phẩm, số lượng và mã coupon; server lấy giá từ database, kiểm mọi quy tắc coupon theo người đang đăng nhập và ghi lượt dùng trong một bước nguyên tử.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.6; ảnh admin/weekly/W05/23120061/03_, 04_ -->

---

## A09 Logging & Alerting: Không tool nào báo "thiếu code"

- **Là gì:** Đăng nhập sai, bị từ chối truy cập, admin thay đổi dữ liệu mà không để lại dấu vết, nên tấn công không ai biết. **Vi phạm:** Non-repudiation.
- **CVE thật:** CVE-2022-30305, Fortinet FortiSandbox và FortiDeceptor: Có thể thử mật khẩu sai liên tục mà không có dòng log nào (CWE-778 theo Fortinet, CWE-307 theo NVD).
- **Tool:** Semgrep báo code đang có, ZAP chỉ thấy HTTP: Không tool nào nói được "chỗ này thiếu log".
- **AI (review log):** Tự liệt kê 10 sự kiện bảo mật ở đăng nhập, kiểm token, admin xóa user; cả 10 đều "không log" theo code được đưa, và AI ghi rõ không loại trừ được log bên ngoài.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §2.1, §2.2, §2.4 -->

---

## A09: Kiểm thủ công

1. Liệt kê các sự kiện phải log: Đăng nhập sai và đúng, bị từ chối truy cập, admin thay đổi dữ liệu.
2. Tìm từng handler và xem có lệnh log không:

```bash
grep -n "console\.\|logger" eshop-sut/backend/server.js
# 571:  console.log(`Server is running on http://localhost:${PORT}`);
```

3. Kích hoạt từng sự kiện rồi xem output của server: Trong lúc chạy PoC A06 (request coupon, một lần đăng nhập, một lần checkout), console chỉ có 3 dòng khởi động.

**Giới hạn:** Code của EShop không log sự kiện bảo mật nào; log bên ngoài app (proxy, hosting) chưa kiểm.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §2 (chạy lại grep 6/11/2026, cùng kết quả). Paper (bước 5): SCLogger, FSE 2024 (CORE A*), logging nói chung, không riêng sự kiện bảo mật -->

---

## SSRF: Trên EShop chỉ có lý thuyết, và vì sao biết vậy

- **Là gì:** Server tải một URL do người dùng điều khiển, nên kẻ tấn công với tới dịch vụ nội bộ. CWE-918, thuộc A01 trong OWASP Top 10 2025. **Vi phạm:** Confidentiality.
- **CVE thật:** CVE-2025-57822, Next.js: Chuyển tiếp header do người dùng gửi qua `next()` có thể dẫn tới SSRF.
- **Thủ công:** Tìm mọi request gọi ra ngoài, rồi lần xem URL có lấy từ request của người dùng không.

```bash
grep -rnE "http\.request|https\.request|axios|fetch\(|\bgot\b|request\(" eshop-sut/backend \
  --include=*.js --exclude-dir=node_modules
# Chỉ có backend/test_profile.js: script test chạy tay, gọi URL cố định http://localhost
```

- **Failure mode:** "Không có finding" có thể là "không có sink" hoặc "tool không thấy sink". Ở đây là không có sink, và chỉ lệnh grep chứng minh được điều đó.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §3 (chạy lại grep 6/11/2026, cùng kết quả). Paper (bước 5): SSRF vs. Developers, USENIX Security 2024 (A*); Artemis, OOPSLA 2025 (A, có LLM hỗ trợ) -->

---

## ★ A06, A09, SSRF: Ai tìm ra lỗi nào?

| Finding | Thủ công | Semgrep | ZAP baseline | AI |
| --- | --- | --- | --- | --- |
| #38 Checkout tin tổng tiền client gửi | ✓ | ✗ | ✗ | ✓ Prompt D, FR-08 |
| #39–#42 Quy tắc coupon | ✓ | ✗ | ✗ | ✓ Prompt D, FR-09 |
| #43, #44 Tự xóa tài khoản, hủy đơn đang giao | ✓ đọc code | ✗ | ✗ | ✓ FR-19, FR-10 (#44 có comment gợi ý) |
| #58 A09 không log | ✓ grep | ✗ | ✗ (không thấy log) | ✓ review log |
| SSRF | ✓ grep: không có sink | n/a | n/a | n/a |

Rút ra: Tool quét im lặng; AI tìm ra khi có đúng yêu cầu và handler, người vẫn phải kiểm từng kết quả.

<!-- Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.4, §1.7, §2.4, §3.4; lượt AI 23/10 (promptD_fr09) và 6/11 (promptD_fr08, promptD_fr10, promptD_fr19, promptE_a09) trong scripts/ai_triage/ -->
