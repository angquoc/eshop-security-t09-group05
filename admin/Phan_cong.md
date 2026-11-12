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
| Slide (nền trắng chữ đen) | Ánh Ngọc | Bản cuối (từ 12/11): Ngọc soạn toàn bộ deck, kể cả chương Semgrep, ZAP từ tài liệu của An, Hương; An, Hương góp ý phần mảng mình. Ai sửa file nào: `admin/Roadmap_W06-W12.md` mục 3 |
| Video demo (5–8 phút) | Hương | Mỗi người quay đoạn mảng của mình, ghép lại |
| Activity Worksheet (False-Positive Triage Sprint) | Ánh Ngọc | Mỗi người góp vài thẻ từ mảng của mình |
| Prompt template AI + so sánh agent | Ánh Ngọc | Cả nhóm chạy thử trên lỗi của mình |
| Weekly Report + AI Declaration + Git log | Ánh Ngọc | Gom cuối tuần |

## Khung trình bày mỗi lỗ hổng (thống nhất)

Gộp yêu cầu T09 brief + note bổ sung của thầy (16/10) + bài giảng S11.1:

1. **Là gì** (1–2 câu) + nguyên lý bị vi phạm (trong 6 nguyên lý: Confidentiality/Integrity/Authentication/Authorization/Availability/Non-repudiation).
2. **Ví dụ thực tế** — CVE trong ≤5 năm (lấy từ danh sách CVE của nhóm).
3. **Cách detect thủ công** (đọc code / gửi request bằng tay).
4. **Cách detect bằng tool** — Semgrep (SAST) / ZAP (DAST) / AI → thể hiện ghép **1 truyền thống + 1 AI** (rule of pairing).
5. **Research paper** (venue rank ≥ B theo CORE/CCF, trong ≤5 năm) về phương pháp phát hiện lỗ hổng này — trích dẫn IEEE.
6. **PoC trên EShop** + **cách sửa** (fix AI vs fix thật).
7. **Failure modes** — tool nào bỏ sót / báo sai.

> Cả gói = một **security audit**. Research paper + manual detect là phần **note bổ sung** mới, đừng bỏ sót.
