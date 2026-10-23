---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 30px; }
  h1, h2 { color: #000000; }
---

<!--
KHUNG, bản nháp 0.1 (2026-10-16). Phụ trách: Ngọc.
Ngôn ngữ: Tiếng Việt. Bản song song tiếng Anh: Seminar_Slides.md (sửa bản nào thì sửa luôn bản kia cho khớp).
Quy tắc:
- ≤ 15 slide, nền trắng, chữ đen, chữ to, tối đa ~5 ý mỗi slide, thuật ngữ chuyên môn giữ tiếng Anh.
- Mọi khẳng định trên slide phải trỏ được tới minh chứng trong report/User_Guide.md (mục ghi ở từng slide).
- Trích nguồn gốc (OWASP, CWE, CVE, bài báo, tài liệu công cụ), không trích AI.
Buổi seminar 45 phút (Seminar_Guide S6):
- Giới thiệu 0:00–0:10: Slide tiêu đề + slide 1–12.
- Demo trực tiếp 0:10–0:20: Không dùng slide; slide 13 là chuyển tiếp.
- Hoạt động 0:20–0:40: Deck hoạt động riêng.
- Tổng kết + hỏi đáp 0:40–0:45: Slide 14.
Xóa khối ghi chú này trước khi nộp.
-->

# T09: Security Testing (SAST / DAST)
## Kiểm định bảo mật EShop bằng công cụ quét và AI triage

Group05, CS423/CSC13003 Kiểm thử phần mềm (AI-First 2026)

TODO(Ngọc):
- Thành viên: MSSV, họ tên, mảng
- Giảng viên, ngày

<!-- Ghi chú: Chủ đề, nhóm, SUT EShop. -->

---

## 1. Vì sao cần kiểm thử bảo mật?

TODO(Ngọc):
- Mục tiêu theo bài giảng S11.1: Xác định tài sản, mối đe dọa/lỗ hổng, rủi ro, rồi khắc phục (2–3 ý).
- 6 nguyên lý: Confidentiality, Integrity, Authentication, Authorization, Availability, Non-repudiation.

<!-- Nguồn: User_Guide §1.1–1.2, bài giảng S11.1 tr.4–6 -->

---

## 2. SAST, DAST, IAST, SCA

TODO(Ngọc):
- Bảng 4 dòng, các cột: Kiểm tra cái gì, chạy lúc nào, điểm mạnh, điểm mù.
- Đánh dấu công cụ của nhóm: Semgrep = SAST, ZAP = DAST, npm audit/Snyk = SCA, IAST = chỉ nêu khái niệm.

<!-- Nguồn: User_Guide §1.3, bài giảng S11.1 tr.24–28 -->

---

## 3. Bộ công cụ và nguyên tắc ghép cặp

TODO(Ngọc):
- Bảng: Semgrep CE (truyền thống, SAST), OWASP ZAP (truyền thống, DAST), Claude (AI triage, PoC, fix).
- Mỗi công cụ: Lý do chọn, chi phí và giấy phép, ai dùng trong thực tế.
- Thông điệp chính: Mỗi demo ghép 1 tính năng truyền thống + 1 tính năng AI.

<!-- Nguồn: User_Guide §1.4, proposal Lần 1 -->

---

## 4. Phạm vi: Nhóm A trên EShop

TODO(Ngọc): Bảng gồm các cột loại OWASP, nhóm test case theo bài giảng, số lỗi, mức demo được, người phụ trách.
- A05 Injection: SQLi → Input Validation; XSS → Other tests (An)
- A01 Broken Access Control → App & Business Logic, trust relationships (Hương)
- A06 Insecure Design → App & Business Logic, logic phía client và quy trình nhiều bước (Ngọc)
- A10 Exceptional Conditions → App & Business Logic, incomplete input handling (An)
- A09 Logging, SSRF → Dạng báo cáo / lý thuyết (Ngọc)

<!-- Nguồn: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md, bài giảng S11.1 tr.7–10. Kiểm lại số lỗi trước khi điền. -->

---

## 5. Phương pháp kiểm định: 7 bước cho mỗi lỗ hổng

1. Là gì + nguyên lý bị vi phạm
2. Ví dụ thực tế (CVE, ≤ 5 năm)
3. Phát hiện thủ công
4. Phát hiện bằng công cụ (truyền thống + AI)
5. Bài báo nghiên cứu (CORE/CCF ≥ B, ≤ 5 năm)
6. PoC trên EShop + cách sửa (AI vs thật)
7. Failure modes

<!-- Nguồn: admin/Phan_cong.md (khung cập nhật 16/10), loại "Security Auditing" trong bài giảng. Slide này đã xong; chỉ chỉnh câu chữ. -->

---

## 6. A05 Injection: SQLi + XSS

- **Vi phạm:** Confidentiality + Integrity. CVE-2023-34362 (MOVEit, SQLi), CVE-2024-4439 (WordPress, stored XSS).
- **Phát hiện:** `p/owasp-top-ten` bỏ sót **0/7** → custom rule bắt **20** (SQLi + 4 sink XSS + 15 chỗ lộ err). AI phân loại "real" + gợi ý fix.
- **PoC (localhost, 5/5 PASS):** `' OR '1'='1` lộ cả bảng; UNION lấy **mật khẩu admin rõ**; tên `<img onerror>` lưu không escape.
- **Fix thật vs AI:** tham số hóa `?` + render text; AI đúng ý nhưng hay sót lỗ lộ lỗi / thêm DOMPurify thừa.
- **Paper:** Splendor, ISSTA 2023 (CORE A) — [P4].

<!-- Nguồn: User_Guide §4.5.1 -->

---

## 7. A01 Broken Access Control: BFLA, BOLA, BOPLA

- **Vi phạm Authorization:** token user → API admin, không đăng nhập → ghi sản phẩm, đọc đơn bất kỳ theo id, tự đặt `role`, lộ `password` (CVE-2025-29927, Next.js)
- **Phát hiện:** đọc code ra 5/5 · ZAP baseline **0/5** · ZAP Automation Framework (checkpoint + rule tự viết) **5/5**
- **PoC:** 6 checkpoint trả 200 thay vì 401/403/404/400; data-driven từ CSV (10 mã đơn): đọc được 4 đơn của khách khác; user thường thành `admin`
- **Sửa:** `requireAdmin` + truy vấn theo chủ sở hữu + chặn `role` + bỏ `password` → mọi checkpoint đạt
- **Bài báo:** BACScan [CCS'25], BolaRay [CCS'24], mass assignment [ICSE'23]

![h:230](../report/img/a01/01_zap_a01_checkpoints.png)

<!-- Phụ trách: Hương (huong). Nguồn: User_Guide §3.2, §4.3, §4.5.2 -->

---

## 8. A06 Insecure Design: Luồng nghiệp vụ

TODO(Ngọc):
- Nguyên lý bị vi phạm, ví dụ CVE
- Vì sao SAST/DAST khó bắt lỗi logic
- Phát hiện thủ công: Đối chiếu FR trong đặc tả với code
- Kết quả AI
- PoC tiêu biểu (vd tổng tiền do client gửi khi checkout) + cách sửa
- Trích bài báo [n]

<!-- Nguồn: User_Guide §4.5.4, lỗi #38–#44 -->

---

## 9. A10, A09, SSRF: Khó quét bằng công cụ

- **A10 (An):** lộ lỗi SQL `server.js:149` → custom rule bắt; `p/owasp-top-ten` sót. CSV không rollback (#60), callback bỏ `err` (#61) cần đọc code/grep. Paper: ICSE 2023 [P5].
- TODO(Ngọc): A09 lỗi ghi log; lỗi dạng báo cáo, cách kiểm tra.
- TODO(Ngọc): SSRF không có trong EShop; ví dụ CVE + cách SAST/DAST phát hiện.
- TODO: Trích bài báo [n].

<!-- Nguồn: User_Guide §4.5.3, §4.5.5, §4.5.6 -->

---

## 10. AI trong quy trình

TODO(Ngọc):
- Luồng prompt template: JSON/SARIF của Semgrep/ZAP → Claude → real / FP / need more info + PoC + fix.
- So sánh agent (cùng prompt, Claude vs AI khác): 1 bảng nhỏ.
- AI giúp được gì, chỗ nào người phải sửa lại.

<!-- Nguồn: User_Guide §4.4, prompt template trong scripts/ -->

---

## 11. Kết quả: Ai tìm ra gì?

Ký hiệu: ✓ tìm ra · ✗ bỏ sót · ⚠ báo sai/thừa

| Lỗi | Thủ công | Semgrep owasp | Semgrep custom | AI |
| --- | --- | --- | --- | --- |
| SQLi #23 | ✓ | ✗ | ✓ | ✓ |
| XSS #24–26 | ⚠ (không rõ an/nguy) | ✗ | ✓ | ✓ |
| Lộ lỗi SQL #59 | ✓ | ✗ | ✓ | ✓ |
| A01 (Hương) | … | … | — | … |
| A06 (Ngọc) | … | ✗ (lỗi logic) | — | … |

- 3 phần: **Data-driven** + **Checkpoints** = `poc_injection.py`; **Record & Playback** = ZAP (Hương).

<!-- Nguồn: User_Guide §4.1, §4.5 -->

---

## 12. Failure modes: Công cụ đánh lừa ta thế nào

TODO(cả nhóm): ≥ 3 trường hợp thật gặp trên EShop. Mỗi trường hợp gồm:
- Công cụ
- Chuyện gì xảy ra
- Cách phòng tránh

<!-- Nguồn: User_Guide §5 (bắt buộc theo T09 brief) -->

---

## 13. Video demo → demo trực tiếp → hoạt động

TODO(Hương): Danh sách clip lấy từ demo/README (tên, link, thời lượng, nội dung):
- Cài đặt & lần quét đầu
- Kịch bản nâng cao
- AI triage + PoC

Tiếp theo: Demo trực tiếp trên terminal / IDE thật với EShop (không dùng slide).

TODO(Ngọc): Hoạt động "False-Positive Triage Sprint": 25 phút, 12 thẻ finding, worksheet ở activity/Activity_Worksheet.md.

<!-- Yêu cầu môn: Slide phải nhắc rõ các clip demo. Chuyển sang demo trực tiếp 0:10–0:20, rồi hoạt động 0:20–0:40.
Slide hoạt động chi tiết: Deck riêng, dựa trên mẫu của môn T09_..._InClass.pptx. -->

---

## 14. Điều cần nhớ, tài liệu tham khảo, nhóm

- TODO(Ngọc): 3 điều cần nhớ.
- TODO(cả nhóm): Tài liệu chính: OWASP, CVE, bài báo nghiên cứu (danh sách đầy đủ ở User_Guide §7).
- TODO(Ngọc): Đóng góp của từng người (ai làm gì, link git log).
- TODO(Ngọc): Khai báo AI (công cụ đã dùng; mọi output đều được người review).

Hỏi đáp

<!-- Tổng kết + hỏi đáp 0:40–0:45 -->
