# Tổng hợp lỗ hổng OWASP & chia đôi cho T09

**Mục tiêu:** Mỗi nhóm trình bày **cách dùng tool để tìm ra từng loại lỗ hổng**. EShop là **nơi demo**, không phải đối tượng để liệt kê lỗi.<br>
**Nguồn:** OWASP Top 10 **2021**, OWASP Top 10 **2025**, OWASP **API Security** Top 10 **2023**; danh sách CVE thực tế (thành viên 1); danh sách lỗi trên EShop (thành viên 2, file `EShop_Vulnerability_List.md`).<br>
**Cập nhật:** 2026-10-06 — **Hạn chốt chia việc:** 06/10/2026.

> ✅ **Đã chốt 06/10/2026 với nhóm kia:** Group05 nhận **Nhóm A — Logic ứng dụng & truy cập dữ liệu** (A01, A05, A06, A10, A09, SSRF), theo [eshop_vuln_feasibility_vi.md](eshop_vuln_feasibility_vi.md). Cách chia "Phần A / Phần B" 8–8 ở mục 2–3 là bản đề xuất ban đầu, giữ lại để lưu vết; phần khảo sát từng loại lỗ hổng vẫn dùng được.

> ⚠️ Lỗi trên EShop được đối chiếu bằng **đọc mã nguồn** và **`npm audit`**, chưa chạy Semgrep / ZAP. Cần xác minh lại bằng tool. Số dòng code có thể lệch nếu EShop được cập nhật.

---

## 1. Danh sách 16 loại lỗ hổng

OWASP Top 10 chỉ có các bản 2017, 2021, 2025, nên "gần đây" là **2021 + 2025**. Bổ sung **API Security Top 10 (2023)** vì EShop chủ yếu là REST API. Gộp và loại trùng còn **16 loại**. Toàn bộ lỗi của hai thành viên đều xếp được vào 16 loại này, không phát sinh loại mới.

| # | Loại lỗ hổng | Top 10 2021 | Top 10 2025 | API 2023 | EShop |
| --- | --- | --- | --- | --- | --- |
| 1 | Injection (SQLi, XSS, OS command / code / template injection) | A03 | A05 | — | 🟢 |
| 2 | Security Misconfiguration | A05 | A02 | API8 | 🟢 |
| 3 | Mishandling of Exceptional Conditions | — | A10 | — | 🟢 |
| 4 | Insecure Design & Sensitive Business Flows | A04 | A06 | API6 | 🟢 |
| 5 | Unrestricted Resource Consumption | — | — | API4 | 🟢 |
| 6 | Vulnerable Components / Supply Chain | A06 | A03 | — | 🟢 |
| 7 | Improper Inventory Management | — | — | API9 | 🟡 |
| 8 | Unsafe Consumption of APIs | — | — | API10 | 🔴 |
| 9 | Broken Function Level Authorization (BFLA) | A01 | A01 | API5 | 🟢 |
| 10 | Broken Object Level Authorization (BOLA / IDOR) | A01 | A01 | API1 | 🟢 |
| 11 | Broken Object Property Level Authorization (BOPLA) | A01 | A01 | API3 | 🟢 |
| 12 | Cryptographic Failures | A02 | A04 | — | 🟢 |
| 13 | Authentication Failures | A07 | A07 | API2 | 🟢 |
| 14 | Software & Data Integrity Failures | A08 | A08 | — | 🟢 |
| 15 | Security Logging & Alerting Failures | A09 | A09 | — | 🟡 |
| 16 | SSRF & Path Traversal (truy cập tài nguyên ngoài phạm vi) | A10 / A01 | A01 | API7 | 🔴 |

**Mức có trên EShop:**
- 🟢 **Rõ** — có lỗi thật, tool tìm ra được trên EShop.
- 🟡 **Yếu** — chỉ có một phần, hoặc chủ yếu thấy qua đọc code, khó thấy bằng tool.
- 🔴 **Không có** — EShop không có lỗi này.

Tổng: **12 🟢 – 2 🟡 – 2 🔴**.

## 2. Chia đôi: 8 – 8, cân cả rủi ro

| | Phần A | Phần B |
| --- | --- | --- |
| Số loại lỗ hổng | 8 | 8 |
| 🟢 Rõ | 6 | 6 |
| 🟡 Yếu | 1 | 1 |
| 🔴 Không có | 1 | 1 |
| Mục nặng | Injection | BFLA |
| Số lỗi cụ thể trên EShop | ~21 (nhiều lỗi nghiệp vụ) | ~16 |

Hai bên ngang nhau về số loại và mức rủi ro. Phần A có nhiều lỗi cụ thể hơn do mục 4 (nghiệp vụ) dày; nếu cần cân lại thì chuyển bớt lỗi nghiệp vụ sang mục trình bày chung.

**Demo loại nào do mỗi nhóm tự quyết.** Chỉ demo trên EShop.

## 3. Chi tiết từng phần

Cột "Nguồn": **TV2-xx** là số lỗi trong file của thành viên 2; **bổ sung** là lỗi tìm thêm khi đối chiếu code.

### Phần A — Input, Configuration & Error Handling
*(Dữ liệu đầu vào, cấu hình & xử lý lỗi — đề xuất: Nhóm 05)*

| # | Loại lỗ hổng | Tool tìm ra bằng cách nào | Lỗi cụ thể trên EShop (vị trí · CWE · nguồn) |
| --- | --- | --- | --- |
| 1 | 🟢 **Injection** *(nặng)* | Semgrep: rule bắt nối chuỗi vào SQL, `dangerouslySetInnerHTML`. ZAP: Fuzzer bơm payload SQLi/XSS; ZAP dễ bỏ sót XSS DOM-based | • SQLi ở API tìm kiếm — [server.js:144](../../eshop-sut/backend/server.js#L144) · CWE-89 · TV2-01<br>• XSS từ khóa tìm kiếm — [Home.jsx:64](../../eshop-sut/frontend-web/src/pages/Home.jsx#L64) · CWE-79 · TV2-02<br>• XSS lưu trữ qua tên user — [App.jsx:27](../../eshop-sut/frontend-web/src/App.jsx#L27) · CWE-79 · TV2-03<br>• XSS lưu trữ qua địa chỉ giao hàng (admin) — [App.jsx:801](../../eshop-sut/frontend-admin/src/App.jsx#L801) · CWE-79 · TV2-04 |
| 2 | 🟢 **Security Misconfiguration** | ZAP baseline: kiểm header bảo mật, CORS | • CORS mở cho mọi origin — [server.js:11](../../eshop-sut/backend/server.js#L11) · CWE-942 · TV2-11<br>• Thiếu security header (không dùng helmet) · bổ sung |
| 3 | 🟢 **Mishandling of Exceptional Conditions** | Semgrep: custom rule bắt `err` bị bỏ qua / `err.message` gửi ra client. ZAP: gửi input lạ để gây lỗi | • Lộ lỗi SQL dạng HTML — [server.js:149](../../eshop-sut/backend/server.js#L149) · CWE-209 · TV2-05 (frontend render tiếp bằng `dangerouslySetInnerHTML` ở [Home.jsx:71](../../eshop-sut/frontend-web/src/pages/Home.jsx#L71))<br>• Import CSV lỗi giữa chừng không rollback — [server.js:199](../../eshop-sut/backend/server.js#L199) · CWE-460 · TV2-10<br>• Handler bỏ qua `err` — [server.js:113](../../eshop-sut/backend/server.js#L113), [345](../../eshop-sut/backend/server.js#L345) · bổ sung<br>• Trả `200 {}` khi không có sản phẩm — [server.js:161](../../eshop-sut/backend/server.js#L161) · bổ sung |
| 4 | 🟢 **Insecure Design & Business Flows** | ZAP/Burp: chặn và sửa request. Claude: đối chiếu code với đặc tả nghiệp vụ (FR-08/09/10) | • Checkout tin `total_amount` từ client — [server.js:297](../../eshop-sut/backend/server.js#L297), ô sửa được ở [Checkout.jsx:95](../../eshop-sut/frontend-web/src/pages/Checkout.jsx#L95) · CWE-602 · TV2-06<br>• Coupon dùng `>` thay `>=` — [server.js:379](../../eshop-sut/backend/server.js#L379) · CWE-697 · TV2-07<br>• Công thức giảm % sai, ra số âm — [server.js:399](../../eshop-sut/backend/server.js#L399) · CWE-682 · TV2-08<br>• Bỏ `user_id` là vượt giới hạn lượt dùng coupon; apply-coupon không cần đăng nhập — [server.js:386](../../eshop-sut/backend/server.js#L386), [363](../../eshop-sut/backend/server.js#L363) · CWE-840 · TV2-09<br>• Ghi nhận lượt dùng coupon do client tự gọi, bỏ qua là dùng mãi — [server.js:444](../../eshop-sut/backend/server.js#L444) · bổ sung<br>• Admin xóa được chính mình — [server.js:504](../../eshop-sut/backend/server.js#L504) · CWE-284 · TV2-20<br>• User hủy được đơn đang giao — [server.js:329](../../eshop-sut/backend/server.js#L329) · bổ sung |
| 5 | 🟢 **Unrestricted Resource Consumption** | ZAP Fuzzer / gửi hàng loạt request, xem server có chặn không | • Không API nào giới hạn số request, kể cả đăng nhập, quên mật khẩu, OTP · CWE-770 · bổ sung |
| 6 | 🟢 **Vulnerable Components / Supply Chain** | `npm audit` / Snyk: đối chiếu thư viện với cơ sở dữ liệu lỗ hổng | • Backend: 4 lỗi (critical `tar`, high `undici`, moderate `qs`, low `body-parser`); frontend: 0 · bổ sung |
| 7 | 🟡 Improper Inventory Management | ZAP spider dò endpoint, so với `api_specification.md` | • `POST /api/coupon-usage` có trong code nhưng không có trong đặc tả — [server.js:444](../../eshop-sut/backend/server.js#L444) · bổ sung<br>• File thử nghiệm [test_profile.js](../../eshop-sut/backend/test_profile.js) còn sót trong repo · bổ sung |
| 8 | 🔴 Unsafe Consumption of APIs | Semgrep: rule bắt dữ liệu từ API bên thứ ba dùng thẳng không kiểm tra | EShop không gọi API bên thứ ba |

### Phần B — Identity, Access & Secrets
*(Danh tính, phân quyền & bí mật — IAM & Secrets Management — đề xuất: nhóm còn lại)*

| # | Loại lỗ hổng | Tool tìm ra bằng cách nào | Lỗi cụ thể trên EShop (vị trí · CWE · nguồn) |
| --- | --- | --- | --- |
| 9 | 🟢 **BFLA** *(nặng)* | ZAP/Burp: gọi API admin bằng token user thường hoặc không token. Semgrep: rule bắt route thiếu middleware / thiếu kiểm role | • Middleware chỉ kiểm token, không kiểm `role` — [server.js:100](../../eshop-sut/backend/server.js#L100); áp cho mọi `/api/admin/*` (199, 457, 483, 494, 504, 510, 525) và `/api/categories` · CWE-285 · TV2-16<br>• Thêm/sửa/xóa sản phẩm không cần đăng nhập — [server.js:167](../../eshop-sut/backend/server.js#L167), 179, 191 · CWE-306 · TV2-17 |
| 10 | 🟢 **BOLA / IDOR** | ZAP/Burp: đổi `id` trong request để đọc dữ liệu người khác | • Xem đơn hàng bất kỳ không cần đăng nhập — [server.js:344](../../eshop-sut/backend/server.js#L344) · CWE-639 · TV2-19 |
| 11 | 🟢 **BOPLA** | ZAP/Burp: thêm trường lạ vào body, soi response. Semgrep: rule bắt gán thẳng body vào DB | • Tự gán `role` khi sửa hồ sơ — [server.js:118](../../eshop-sut/backend/server.js#L118) · CWE-915 · TV2-18<br>• Đăng nhập và `/api/users/me` trả về cả mật khẩu — [server.js:52](../../eshop-sut/backend/server.js#L52), [113](../../eshop-sut/backend/server.js#L113) · CWE-200 · TV2-15 |
| 12 | 🟢 **Cryptographic Failures** | Semgrep: rule secrets, so sánh mật khẩu thô, dùng HTTP | • Khóa JWT ghi cứng — [server.js:9](../../eshop-sut/backend/server.js#L9), [test_profile.js:4](../../eshop-sut/backend/test_profile.js#L4) · CWE-798 · TV2-13<br>• Mật khẩu lưu và so sánh dạng thô — [server.js:23](../../eshop-sut/backend/server.js#L23), [46](../../eshop-sut/backend/server.js#L46), [database.js:92](../../eshop-sut/backend/database.js#L92) · CWE-256 · TV2-14<br>• App mobile gọi API qua HTTP — [App.js:16](../../eshop-sut/frontend-mobile/App.js#L16) · CWE-319 · bổ sung |
| 13 | 🟢 **Authentication Failures** | ZAP Fuzzer: dò OTP / mật khẩu hàng loạt. Semgrep: rule bắt `Math.random` cho mã bảo mật. So sánh response để dò tài khoản | • Backend không kiểm độ mạnh mật khẩu; regex frontend sai — [server.js:20](../../eshop-sut/backend/server.js#L20), [Register.jsx:15](../../eshop-sut/frontend-web/src/pages/Register.jsx#L15) · CWE-521 · TV2-12<br>• OTP 4 chữ số dùng `Math.random`, trả thẳng về client — [server.js:72](../../eshop-sut/backend/server.js#L72), [80](../../eshop-sut/backend/server.js#L80) · CWE-640 · TV2-21<br>• OTP không hết hạn · CWE-613 · TV2-22<br>• Khóa tài khoản sai: +2 mỗi lần, khóa 3 phút — [server.js:54](../../eshop-sut/backend/server.js#L54) · CWE-307 · TV2-23<br>• Lộ email đã đăng ký ở quên mật khẩu — [server.js:71](../../eshop-sut/backend/server.js#L71) · CWE-204 · TV2-24<br>• JWT không có hạn — [server.js:51](../../eshop-sut/backend/server.js#L51) · CWE-613 · bổ sung |
| 14 | 🟢 **Software & Data Integrity Failures** | Semgrep tìm secret → tự ký token → gọi API bằng token giả | • Dùng khóa JWT bị lộ để giả token admin (hệ quả của TV2-13) · CWE-345 · bổ sung |
| 15 | 🟡 Security Logging & Alerting Failures | Đọc code / Semgrep rule tìm chỗ thiếu log; Claude rà soát | • Không ghi log sự kiện bảo mật, chỉ có `console.log` lúc khởi động — [server.js:571](../../eshop-sut/backend/server.js#L571) · CWE-778 · bổ sung |
| 16 | 🔴 SSRF & Path Traversal | Semgrep: rule bắt URL / đường dẫn từ người dùng đưa vào lệnh gọi HTTP hoặc đọc file. ZAP: active scan | EShop không gọi URL ra ngoài, không đọc file theo đường dẫn người dùng |

## 4. CVE thực tế làm ví dụ (thành viên 1)

Các CVE này là lỗi của **sản phẩm khác** (Fortinet, Ivanti, PHP…). EShop không dùng các sản phẩm này nên **không demo được**. Dùng trong **phần lý thuyết** để minh họa mức nghiêm trọng của từng loại.

| Loại | CVE | Sản phẩm | Kiểu lỗi · CWE |
| --- | --- | --- | --- |
| 1 Injection | CVE-2023-34362 | Progress MOVEit Transfer | SQLi · CWE-89 |
| | CVE-2024-29824 | Ivanti Endpoint Manager | SQLi · CWE-89 |
| | CVE-2023-48788 | Fortinet FortiClient EMS | SQLi · CWE-89 |
| | CVE-2024-6670 | Progress WhatsUp Gold | SQLi · CWE-89 |
| | CVE-2024-4577 | PHP-CGI (Windows) | OS command injection · CWE-78 |
| | CVE-2023-1671 | Sophos Web Appliance | Command injection · CWE-77 |
| | CVE-2023-20273 | Cisco IOS XE Web UI | OS command injection · CWE-78 |
| | CVE-2023-22527 | Atlassian Confluence | Template injection · CWE-74 |
| | CVE-2024-5217 | ServiceNow | Code injection · CWE-184 |
| | CVE-2025-4428 | Ivanti EPMM | Code injection · CWE-94 |
| | CVE-2023-24955 | Microsoft SharePoint | Code injection · CWE-94 |
| | CVE-2024-23113 ⚠️ | Fortinet FortiOS / FortiProxy | Format string · CWE-134 |
| 9 BFLA | CVE-2025-29927 | Next.js | Bypass authorization ở Middleware · CWE-285 |
| | CVE-2024-51479 | Next.js | Bypass authorization theo pathname · CWE-285 |
| 13 Authentication | CVE-2024-55591 | FortiOS / FortiProxy | Authentication bypass · CWE-288 |
| | CVE-2025-31161 | CrushFTP | Authentication bypass · CWE-305 |
| | CVE-2025-4427 | Ivanti EPMM | Authentication bypass · CWE-288 |
| | CVE-2023-7028 | GitLab | Reset mật khẩu gửi tới email chưa xác minh · CWE-640 |
| 14 Integrity | CVE-2025-55182 | React Server Components | Deserialization → RCE · CWE-502 |
| | CVE-2024-28986 | SolarWinds Web Help Desk | Deserialization · CWE-502 |
| 16 SSRF & Path Traversal | CVE-2025-57822 | Next.js | SSRF · CWE-918 |
| | CVE-2024-32113 | Apache OFBiz | Path traversal · CWE-22 |
| | CVE-2024-38816 | Spring Framework | Path traversal · CWE-22 |

**Lưu ý khi dùng:**
- **EShop không bị ảnh hưởng bởi các CVE cùng hệ JavaScript:** EShop là React SPA chạy bằng Vite, không dùng React Server Components hay Next.js (đã kiểm `package.json`).
- **Phân bố lệch:** 12/23 CVE là Injection; các loại 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 15 chưa có ví dụ. Nên bổ sung 1–2 CVE cho mỗi loại thay vì dồn vào Injection.
- **Gợi ý CVE gần EShop nhất:** 4 lỗi `npm audit` của backend (`tar`, `undici`, `qs`, `body-parser`) đều có mã CVE/GHSA thật — lấy mã từ `npm audit --json`. Đây là CVE vừa có thật vừa demo được trên EShop (loại 6).
- **Cần xác nhận trước khi đưa lên slide:** câu "đã được đưa vào CISA KEV" của từng CVE (mở trang NVD / CISA KEV); cách xếp CVE-2024-23113 (format string) vào Injection.

## 5. Ngoài phạm vi

| Mục | Lý do |
| --- | --- |
| CVE-2025-0282 (Ivanti Connect Secure) | Lỗi tràn bộ đệm (CWE-121), không phải Injection và không thuộc phạm vi OWASP web; EShop chạy Node.js nên không có kiểu lỗi này |
| Dashboard admin tính doanh thu ×2 — [App.jsx:218](../../eshop-sut/frontend-admin/src/App.jsx#L218) | Lỗi chức năng, không phải lỗi bảo mật |
| Admin chuyển đơn đã hủy sang đã giao — [server.js:550](../../eshop-sut/backend/server.js#L550) | Lỗi chức năng (state machine), không phải lỗi bảo mật |

## 6. Đính chính so với file của thành viên 2

| Lỗi | File TV2 ghi | Sửa thành | Lý do |
| --- | --- | --- | --- |
| Injection (01–04) | A03 Injection | **A05:2025** | A03 là số của bản 2021 |
| Insecure Design (06–09) | A04 Insecure Design | **A06:2025** | A04 là số của bản 2021; bản 2025 A04 là Cryptographic Failures |
| Supply chain (bảng tool) | A02 | **A03:2025** | A02:2025 là Security Misconfiguration |
| 10 — CSV không rollback | A04 Insecure Design | **A10:2025** Exceptional Conditions | Lỗi giữa chừng để lại dữ liệu dở dang (có thể bàn thêm) |
| 12 — Mật khẩu yếu | A02 Misconfiguration | **A07:2025** Authentication Failures (Phần B) | CWE-521 thuộc nhóm xác thực |
| 13 — JWT secret | `test_profile.js:123` | **`test_profile.js:4`** | File chỉ có 8 dòng |
| 15 — Lộ mật khẩu trong response | A04 Cryptographic Failures | **A01:2025** / API3 BOPLA | CWE-200 là lộ dữ liệu do thiếu kiểm soát thuộc tính, không phải lỗi mã hóa |
| 20 — Admin tự xóa mình | A01 Broken Access Control | **A06:2025** Insecure Design (Phần A) | Thiếu quy tắc nghiệp vụ, không phải lỗi phân quyền |
| Tiêu đề | "chia 2 nhóm 5-5" (bảng chia 12-12) | Chia theo **loại**, 8-8 | Khớp thỏa thuận với nhóm kia |

**Cần thống nhất với nhóm kia:** file TV2 dùng thêm CodeQL, Gitleaks, TruffleHog, Postman, DB Browser — ngoài bộ công cụ chung đã chốt (Semgrep, ZAP, Claude). Thầy muốn hai nhóm dùng chung tool.

**Lỗi chức năng được giữ trong mục 4:** TV2-07, TV2-08, TV2-20 và lỗi khóa tài khoản TV2-23 (mục 13) thiên về lỗi chức năng. Khi trình bày cần nhấn vào khía cạnh bị lợi dụng (ví dụ công thức giảm giá sai làm tổng tiền âm).

## 7. Việc cần làm

- [x] Hai nhóm thống nhất nhận Phần A / Phần B. → Đã chốt 06/10: Group05 nhận Nhóm A (xem ghi chú đầu file).
- [ ] Mỗi nhóm tự chọn loại nào để demo trên EShop.
- [ ] Thống nhất bộ công cụ (có thêm Gitleaks / Postman… hay không).
- [ ] Chạy Semgrep `p/owasp-top-ten` và ZAP baseline để xác nhận mức 🟢 / 🟡.
- [ ] Xác nhận thông tin CISA KEV của các CVE trước khi đưa lên slide; bổ sung CVE cho các loại còn trống.
- [ ] Đánh giá 4 lỗi `npm audit`: có khai thác được lúc chạy thật không (ví dụ tốt cho phần triage dương tính giả).

## Nguồn

- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [OWASP Top 10:2021](https://owasp.org/Top10/2021/)
- [OWASP API Security Top 10 (2023)](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)
- Danh sách CVE: thành viên 1 (tham chiếu NVD, Next.js / Spring security advisories)
- Danh sách lỗi EShop: thành viên 2 (`EShop_Vulnerability_List.md`)
