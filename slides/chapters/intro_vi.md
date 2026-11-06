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
Bản tiếng Việt của slides/chapters/intro.md (phần 0 Mở đầu + phần 1 Kiến thức chung). Khớp từng slide; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Tên mục OWASP, tên nguyên lý, tên tool, nhãn REAL / FALSE POSITIVE / NEED MORE INFO, code.
Nguồn: report/User_Guide.md §1; bài giảng S11.1; https://top10.owasp.org/2025 (kiểm 6/11/2026).
-->

# ★ T09: Security Testing (SAST / DAST)
## Kiểm thử bảo mật EShop với Semgrep, OWASP ZAP và AI

Group05, CS423/CSC13003 Software Testing (AI-First 2026)

| MSSV | Họ tên | Phụ trách |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST), A05 Injection, A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP (DAST), A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI, A06, A09, SSRF, điều phối |

**Cách dùng deck:** ★ = chiếu trên lớp (15 phút); các slide còn lại là hướng dẫn từng bước để đọc và làm theo. Repo: <https://github.com/angquoc/eshop-security-t09-group05> | Hướng dẫn đầy đủ: `report/User_Guide.md` | Video: <!-- TODO video link -->

<!-- SUT: EShop, commit 85af3ba (Node + Express + SQLite / React) -->

---

## ★ Một request, một đơn hàng giá 1

Người dùng đã đăng nhập gửi request checkout với tổng tiền tự đặt:

```text
POST /api/checkout   {"total_amount": 1, "shipping_address": "test"}
→ "Checkout successful"     GET /api/orders/my-orders → total_amount 1
```

| Tool | Kết quả |
| --- | --- |
| Semgrep, 13 ruleset | 0 finding ở code checkout |
| OWASP ZAP baseline | 0 alert liên quan (chưa từng gửi request checkout) |

**Câu hỏi của bài:** Tool nào tìm ra lỗi nào, và mình vẫn phải tự kiểm gì bằng tay?

<!-- Nguồn: PoC #38 chạy 23/10/2026, docs/audit/A06_A09_SSRF_vi.md §1.4, §1.6; ảnh admin/weekly/W05/23120061/03_, 04_ -->

---

## Phạm vi và bản đồ deck

**Nhóm A** (chia với nhóm T09 kia ngày 06/10/2026): A01, A05, A06, A09, A10 và SSRF.

| Phần | Nội dung | Phụ trách |
| --- | --- | --- |
| 1 | Kiến thức chung về kiểm thử bảo mật (dự phòng cho phần lý thuyết chung) | Ngọc |
| 2 | Semgrep (SAST): Cài, quét lần đầu, custom rule, failure modes | An |
| 3 | OWASP ZAP (DAST): Cài, baseline, Automation Framework, failure modes | Hương |
| 4 | AI (Claude): Input, prompt, kiểm AI, failure modes | Ngọc |
| 5 | Audit Nhóm A: 7 bước cho mỗi lỗ hổng | Từng người phụ trách |
| 6 | Tổng kết, activity, Q&A | Cả nhóm |

<!-- Nguồn: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md; slides/Khung_deck.md §2 -->

---

## Kiểm thử bảo mật: Là gì và để làm gì

- **Là gì:** Kiểm thử phi chức năng nhằm phát hiện lỗ hổng, mối đe dọa và rủi ro trong ứng dụng.
- **Mục tiêu:** Xác định tài sản cần bảo vệ, mối đe dọa và điểm yếu nhắm vào chúng, mức rủi ro, rồi thúc đẩy việc sửa. Nói ngắn gọn: **Tìm ra lỗi trước kẻ tấn công.**
- **Tìm ra mới là nửa dễ.** Trên EShop, 13 ruleset Semgrep cho ra 13 finding không trùng:
  - 9 finding thật, nhưng chỉ có **3 gốc lỗi** (khóa JWT viết cứng, mã đặt lại mật khẩu yếu, một lỗi SQL injection)
  - 2 false positive, 2 thật nhưng không đáng kể
- Vì vậy kỹ năng cốt lõi là **triage**: REAL, FALSE POSITIVE hay NEED MORE INFO, rồi chứng minh các lỗi thật.

<!-- Nguồn: User_Guide §1.1, §4.4; bài giảng S11.1 -->

---

## Sáu nguyên lý bảo mật, EShop vi phạm cả sáu

| Nguyên lý | Nghĩa | Ví dụ trên EShop (đã kiểm trong code) |
| --- | --- | --- |
| Confidentiality | Chỉ người được phép mới xem được dữ liệu | Đơn hàng nào cũng đọc được mà không cần đăng nhập (`server.js:344–348`) |
| Integrity | Người không có quyền không sửa được dữ liệu | Checkout lưu tổng tiền client gửi: Đơn hàng tổng tiền 1 |
| Authentication | Xác minh ai đang truy cập | Khóa JWT viết cứng (`server.js:9`): Ai cũng giả được token đăng nhập |
| Authorization | Quyền truy cập theo vai trò | Không route nào kiểm role (`server.js:100–110`) |
| Availability | Có sẵn khi cần dùng | Hai lần sai mật khẩu khóa tài khoản 3 phút (suy từ code) |
| Non-repudiation | Không chối được hành động đã làm | Không sự kiện bảo mật nào được log |

<!-- Nguồn: User_Guide §1.2; bài giảng S11.1 -->

---

## Bốn hướng tiếp cận: SAST, DAST, IAST, SCA

| Hướng | Kiểm cái gì | Điểm mù thấy trên EShop | Tool của nhóm |
| --- | --- | --- | --- |
| **SAST** | Mã nguồn khi chưa chạy | Quy tắc nghiệp vụ, code bị thiếu, rule mà tool không có | Semgrep CE |
| **DAST** | Ứng dụng đang chạy | Luồng tool không đi tới (baseline: Chỉ GET, không đăng nhập) | OWASP ZAP |
| **IAST** | Kết hợp tĩnh + động, bên trong app đang chạy | Không dùng trong dự án | Chỉ nhắc tới |
| **SCA** | Thư viện bên thứ ba và CVE đã biết của chúng | Không phải nguồn của các lỗi Nhóm A | `npm audit` (chỉ nhắc tới) |

**AI** đứng trên cùng: Đọc output của SAST hoặc DAST kèm code, và phải được kiểm lại như mọi tool khác.

<!-- Nguồn: User_Guide §1.3, §1.4; bài giảng S11.1 -->

---

## OWASP Top 10:2025 và ai phụ trách mục nào

| Mục | Phụ trách |
| --- | --- |
| A01 Broken Access Control (từ 2025, SSRF nằm trong mục này) | **Group05** |
| A02 Security Misconfiguration | Nhóm T09 kia |
| A03 Software Supply Chain Failures | Nhóm T09 kia |
| A04 Cryptographic Failures | Nhóm T09 kia |
| A05 Injection | **Group05** |
| A06 Insecure Design | **Group05** |
| A07 Authentication Failures | Nhóm T09 kia |
| A08 Software or Data Integrity Failures | Nhóm T09 kia |
| A09 Security Logging and Alerting Failures | **Group05** |
| A10 Mishandling of Exceptional Conditions | **Group05** |

<!-- Nguồn: https://top10.owasp.org/2025 (kiểm tên 6/11/2026); chia việc chốt ngày 06/10/2026 -->

---

## Ai làm gì: Tester, developer, SOC

| Vai trò | Trách nhiệm | Trên EShop |
| --- | --- | --- |
| **Tester** | Tìm điểm yếu, tách lỗi thật khỏi false positive, chứng minh lỗi thật bằng PoC | Triage 13 finding Semgrep; chứng minh lỗi checkout và coupon bằng request thật |
| **Developer** | Sửa gốc lỗi, không chỉ chặn một payload | Server tự tính tổng tiền và giảm giá |
| **SOC** | Theo dõi hệ thống thật và phản ứng khi bị tấn công | Cần log và cảnh báo bảo mật, thứ mà code EShop không có |

Finding tĩnh chưa có PoC thì mới chỉ là giả thuyết.

<!-- Nguồn: User_Guide §1.5 -->
