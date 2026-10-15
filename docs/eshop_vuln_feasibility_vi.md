# EShop — Đánh giá khả năng demo OWASP Top 10 (chỉ kết luận)

SUT: `ttbhanh/eshop-sut` (Node + Express + SQLite). Kết luận dựa trên rà soát mã nguồn, ngày 06/10/2026.

Chú thích: 🟢 dễ demo trực tiếp trên web · 🟡 trung bình / thủ công / dạng báo cáo · 🔴 không khai thác trực tiếp trên web được

| Mã | Lỗ hổng | Kết luận |
|---|---|---|
| A01:2025 | Broken Access Control (Kiểm soát truy cập bị phá vỡ) | 🟢 |
| A02:2025 | Security Misconfiguration (Cấu hình bảo mật sai) | 🟢 |
| A03:2025 | Software Supply Chain Failures (Lỗi chuỗi cung ứng phần mềm) | 🔴 trực tiếp / 🟡 báo cáo |
| A04:2025 | Cryptographic Failures (Lỗi mật mã) | 🟢 |
| A05:2025 | Injection (Chèn mã / lệnh) | 🟢 |
| A06:2025 | Insecure Design (Thiết kế không an toàn) | 🟡 |
| A07:2025 | Authentication Failures (Lỗi xác thực) | 🟢 |
| A08:2025 | Software or Data Integrity Failures (Lỗi toàn vẹn phần mềm hoặc dữ liệu) | 🟡 |
| A09:2025 | Security Logging and Alerting Failures (Lỗi ghi log và cảnh báo bảo mật) | 🔴 trực tiếp|
| A10:2025 | Mishandling of Exceptional Conditions (Xử lý sai các tình huống ngoại lệ) | 🟡 |
| A10:2021 → A01:2025 | Server-Side Request Forgery – SSRF (Giả mạo yêu cầu phía máy chủ) | 🔴 không demo được |
| A06:2021 → A03:2025 | Vulnerable and Outdated Components (Thành phần có lỗ hổng và lỗi thời) | 🟡 báo cáo |

**Tổng:** 🟢 dễ demo: 5 · 🟡 trung bình: 3 · 🟡 dạng báo cáo / 🔴 không demo trực tiếp: 4

## Phân chia giữa hai nhóm

### Nhóm A: Logic ứng dụng & truy cập dữ liệu

| Mã | Lỗ hổng | Kết luận | Số lỗi |
|---|---|---|---|
| A01:2025 | Broken Access Control | 🟢 Dễ | 6 |
| A05:2025 | Injection | 🟢 Dễ | 4 |
| A06:2025 | Insecure Design | 🟡 Trung bình | 9 |
| A10:2025 | Mishandling of Exceptional Conditions | 🟡 Trung bình | 3 |
| A09:2025 | Security Logging and Alerting Failures | 🟡/🔴 Khó | 1 |
| A10:2021 → A01:2025 | SSRF | 🔴 Khó | 0 |
| | **Tổng** | | **23** |

### Nhóm B: Định danh, mật mã & nền tảng

| Mã | Lỗ hổng | Kết luận | Số lỗi |
|---|---|---|---|
| A02:2025 | Security Misconfiguration | 🟢 Dễ | 3 |
| A04:2025 | Cryptographic Failures | 🟢 Dễ | 3 |
| A07:2025 | Authentication Failures | 🟢 Dễ | 8 |
| A08:2025 | Software or Data Integrity Failures | 🟡 Trung bình | 1 |
| A03:2025 | Software Supply Chain Failures | 🟡/🔴 Khó | 5 |
| A06:2021 → A03:2025 | Vulnerable and Outdated Components | 🟡 Khó | dùng chung 5 lỗi của A03 |
| | **Tổng** | | **20** |
