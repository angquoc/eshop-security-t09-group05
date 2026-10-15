# Phân công — Group05 · T09 Security Testing

Phạm vi nhóm: **Nhóm A** (A01, A05, A06, A10, A09, SSRF). Tổng ~23 lỗi EShop + phần dùng chung.
Nguyên tắc: Mỗi người **sở hữu một mảng lỗ hổng + một công cụ** để hiểu sâu, nhưng vẫn phải biết trình bày cả phần của mình một mình (yêu cầu của môn).

## Chia theo người

| Người | Mảng lỗ hổng | Công cụ sở hữu | Việc dùng chung |
| --- | --- | --- | --- |
| **An** (Gaaus56) | **A05 Injection** (SQLi + 3 XSS) · **A10 Mishandling Exceptional** (lộ lỗi SQL, CSV rollback, bỏ err, 200 rỗng) | **Semgrep (SAST)** — cài đặt, viết hướng dẫn, custom rule | PoC **SQLi + XSS** (demo chính) |
| **Hương** (thhuon) | **A01 Broken Access Control** (BFLA, BOLA/IDOR, BOPLA) | **ZAP / Burp (DAST)** — cài đặt, viết hướng dẫn | Quay **video demo** |
| **Ánh Ngọc** (angquoc) | **A06 Insecure Design** (coupon, checkout, admin tự xóa, hủy đơn shipping) · **A09 Logging** · **SSRF** (lý thuyết) | **AI** — prompt template chung + so sánh agent | **Điều phối**, gom **báo cáo + slide**, **Activity Worksheet** |

## Phần dùng chung (cả nhóm góp)

| Hạng mục | Chủ trì | Ghi chú |
| --- | --- | --- |
| Lý thuyết SAST vs DAST, OWASP | Ánh Ngọc | Mỗi người viết lý thuyết cho mảng của mình |
| Báo cáo (gom) | Ánh Ngọc | Mỗi người nộp phần của mình theo khung chung |
| Slide (≤15, nền trắng chữ đen) | Ánh Ngọc | |
| Video demo (5–8 phút) | Hương | Mỗi người quay đoạn mảng của mình, ghép lại |
| Activity Worksheet (False-Positive Triage Sprint) | Ánh Ngọc | Mỗi người góp vài thẻ từ mảng của mình |
| Prompt template AI + so sánh agent | Ánh Ngọc | Cả nhóm chạy thử trên lỗi của mình |
| Weekly Report + AI Declaration + Git log | Ánh Ngọc | Gom cuối tuần |

## Khung trình bày mỗi lỗ hổng (thống nhất)

1. Cách hoạt động (1 câu).
2. Cách tool tìm ra (Semgrep / ZAP).
3. Cách AI tìm (prompt + kết quả).
4. PoC trên EShop.
5. Cách sửa (AI vs thật).
6. Công cụ nào bỏ sót / báo sai.
