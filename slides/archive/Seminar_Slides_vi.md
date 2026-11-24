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
---

<!--
Thời lượng seminar: Group05 có tổng cộng 20 phút (trình bày ~8, demo ~5, hoạt động ~5, hỏi đáp ~2).
Mọi khẳng định trỏ về report/User_Guide.md (mục ghi trong ghi chú từng slide).
Bản tiếng Anh: Seminar_Slides.md (sửa bản nào thì sửa luôn bản kia cho khớp).
-->

# T09: Security Testing (SAST / DAST)
## Kiểm định bảo mật EShop bằng công cụ quét và AI triage

Group05, CS423/CSC13003 Kiểm thử phần mềm (AI-First 2026)

| MSSV | Họ tên | Mảng phụ trách |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST), A05 Injection, A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP (DAST), A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI triage, A06, A09, SSRF, điều phối |

Giảng viên lý thuyết: TS. Lâm Quang Vũ. Giảng viên thực hành: Hồ Tuấn Thanh.

<!-- SUT: EShop, commit 85af3ba (Node + Express + SQLite / React). -->

---

## 1. Vì sao cần kiểm thử bảo mật?

- Kiểm thử phi chức năng nhằm tìm **lỗ hổng, mối đe dọa và rủi ro**; mục tiêu: **tìm ra lỗi trước kẻ tấn công**.
- Sáu nguyên lý, nguyên lý nào cũng bị vi phạm ở đâu đó trong EShop:

| Nguyên lý | Ví dụ trong EShop |
| --- | --- |
| Confidentiality | Không đăng nhập vẫn đọc được mọi đơn hàng |
| Integrity | Checkout tin tổng tiền do client gửi |
| Authentication | Khóa JWT viết cứng: ai cũng giả được đăng nhập |
| Authorization | Route admin không hề kiểm tra role |
| Availability | Sai mật khẩu 2 lần là khóa tài khoản (theo code) |
| Non-repudiation | Code không ghi log sự kiện bảo mật nào |

<!-- Nguồn: User_Guide §1.1, §1.2; bài giảng S11.1 tr.4–6 -->

---

## 2. SAST, DAST, IAST, SCA

| Cách tiếp cận | Kiểm tra gì | Điểm mù thấy trên EShop | Công cụ nhóm dùng |
| --- | --- | --- | --- |
| **SAST** | Mã nguồn, không chạy app | Luật nghiệp vụ, code bị thiếu, rule không có | Semgrep CE |
| **DAST** | App đang chạy | Luồng không chạm tới (baseline: chỉ GET, không đăng nhập) | OWASP ZAP |
| **IAST** | Kết hợp tĩnh + động, cài vào app | Không dùng | Chỉ nêu khái niệm |
| **SCA** | Thư viện bên thứ ba | Không phải nguồn của lỗi Nhóm A | `npm audit` (chỉ nhắc đến) |

**Chi phí thật nằm ở triage:** 13 finding Semgrep = 9 lỗi thật (chỉ **3 nguyên nhân gốc**), 2 báo động giả, 2 đúng nhưng không đáng kể.

<!-- Nguồn: User_Guide §1.3, §4.4; bài giảng S11.1 tr.24–28 -->

---

## 3. Bộ công cụ và nguyên tắc ghép cặp

| Công cụ | Loại | Chi phí | Vai trò |
| --- | --- | --- | --- |
| Semgrep CE 1.180.0 | Truyền thống, SAST | Miễn phí, mã nguồn mở | Bộ rule + custom rule |
| OWASP ZAP 2.17.0 | Truyền thống, DAST | Miễn phí, mã nguồn mở | Baseline + Automation Framework |
| Claude (Claude Code) | AI | Dùng gói trả phí (Max) | Triage, rà logic nghiệp vụ, nháp bản sửa |

- **Nguyên tắc ghép cặp:** Mỗi demo ghép **1 tính năng truyền thống + 1 tính năng AI**.
- So sánh AI với ChatGPT và Gemini (gói miễn phí và trả phí) trên **cùng một prompt**.

<!-- Nguồn: User_Guide §1.4, §2.4 -->

---

## 4. Phạm vi

| Loại OWASP | Nhóm test case theo bài giảng | Số lỗi | Phụ trách |
| --- | --- | --- | --- |
| A05 Injection (SQLi, XSS) | Input validation; other tests (XSS) | 4 | An |
| A01 Broken Access Control | Business logic: trust relationships | 5 | Hương |
| A06 Insecure Design | Business logic: logic phía client, quy trình nhiều bước | 7 | Ngọc |
| A10 Exceptional Conditions | Business logic: xử lý input không đầy đủ | 4 | An |
| A09 Logging & Alerting | Lỗi dạng báo cáo | 1 | Ngọc |
| SSRF | Chỉ lý thuyết (EShop không có sink) | 0 | Ngọc |

<!-- Nguồn: docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md (#1–5, #6, #23–26, #38–44, #58, #59–62); bài giảng S11.1 tr.7–10. Chia phạm vi với nhóm T09 còn lại đã thống nhất ngày 06/10/2026. -->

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

- **Vi phạm:** Integrity, Authorization. 7 lỗi so với chính đặc tả của EShop (FR-08, FR-09, FR-10). CVE-2025-6025 (WooCommerce: tiền tip âm thành giảm giá, CWE-602).
- **Công cụ:** Semgrep **0** finding ở các dòng này; ZAP baseline không chạm tới checkout. **AI (Prompt D: đặc tả + code): 4/4 lỗi coupon trong ~40 giây.**
- **PoC (localhost):** `SAVE10` cho đơn 500.000, không đăng nhập → giảm **−4.500.000**, trả 5.000.000; tổng đúng bằng mức tối thiểu → bị từ chối (`>` thay vì `>=`); checkout với `total_amount: 1` → **đơn lưu với tổng 1**.
- **Sửa:** Server lấy giá từ DB, kiểm mọi luật coupon theo user đã đăng nhập, ghi lượt dùng trong một bước nguyên tử.
- **Bài báo:** YuraScanner, NDSS 2025 (CORE A\*): agent LLM đi được luồng nhiều bước (kiểm XSS, không kiểm logic).

<!-- Nguồn: User_Guide §4.5.4; docs/audit/A06_A09_SSRF_vi.md §1; ảnh chụp admin/weekly/W05/23120061/ -->

---

## 9. A10, A09, SSRF: Khó quét bằng công cụ

- **A10 (An):** lộ lỗi SQL `server.js:149` → custom rule bắt; `p/owasp-top-ten` sót. CSV không rollback (#60), callback bỏ `err` (#61) cần đọc code/grep. Paper: ICSE 2023 [P5].
- **A09 (Ngọc):** Code không ghi log khi đăng nhập sai, token bị từ chối hay admin xóa user; không công cụ nào báo **code bị thiếu**. Cách kiểm: liệt kê sự kiện bảo mật, grep từng handler, kích hoạt rồi xem log. CVE-2022-30305. Bài báo: SCLogger, FSE 2024 (A\*).
- **SSRF (Ngọc):** EShop không gửi request ra ngoài (đã kiểm bằng grep) → chỉ lý thuyết. CVE-2025-57822 (Next.js). Bài báo: SSRF vs. Developers, USENIX Security 2024 (A\*); Artemis, OOPSLA 2025 (A, taint analysis có LLM hỗ trợ).

<!-- Nguồn: User_Guide §4.5.3, §4.5.5, §4.5.6; hạng lấy từ cổng ICORE (CORE2023) -->

---

## 10. AI trong quy trình

- **Một template, dùng lại:** JSON của Semgrep hoặc ZAP → Prompt A → REAL / FALSE POSITIVE / NEED MORE INFO, lý do trích code.
- **Có nhãn tham chiếu trước:** 13 nhãn dựng theo các loại của NIST SP 500-297, người duyệt lại.

| Cùng prompt, 11 finding rõ ràng | Claude | + skill Trail of Bits | ChatGPT Plus / Free | Gemini Plus / Pro |
| --- | --- | --- | --- | --- |
| Khớp nhãn tham chiếu | 11/11 | 10/11 | 10/11, 10/11 | 10/11, 10/11 |
| Cặp OWASP/CWE ghép sai | 3 | n/a | 1, 9 | 9, 1 |

- **Người phải sửa lại:** "need more info" do thiếu code, nói chắc "an toàn" quá mức, mã tham chiếu sai.

<!-- Nguồn: User_Guide §4.4; scripts/ai_triage/comparison_6_runs.md. Mỗi cách chạy một lần: không dùng để xếp hạng model. -->

---

## 11. Kết quả: Ai tìm ra gì?

Ký hiệu: ✓ tìm ra · ✗ bỏ sót · ⚠ báo sai/thừa

| Lỗi | Thủ công | Semgrep owasp | Semgrep custom | AI |
| --- | --- | --- | --- | --- |
| SQLi #23 | ✓ | ✗ | ✓ | ✓ |
| XSS #24–26 | ⚠ (không rõ an/nguy) | ✗ | ✓ | ✓ |
| Lộ lỗi SQL #59 | ✓ | ✗ | ✓ | ✓ |
| A01 #1–5 | ✓ | ✗ | n/a | ✓ |
| A06 #38–44 | ✓ | ✗ (lỗi logic) | n/a | ✓ coupon #39–42 |

- 3 phần: **Data-driven** + **Checkpoints** = `poc_injection.py`; **Record & Playback** = ZAP (Hương).

<!-- Nguồn: User_Guide §4.1, §4.5. A01: ZAP Automation Framework 5/5 (slide 7); AI ở A06 = Prompt D trên FR-09. -->

---

## 12. Failure modes: Công cụ đánh lừa ta thế nào

| Công cụ | Chuyện xảy ra trên EShop | Cách phòng |
| --- | --- | --- |
| Semgrep | Tên ruleset ≠ độ phủ: SQLi chỉ `p/expressjs` bắt; XSS cả 13 ruleset đều sót | Chạy nhiều ruleset + custom rule |
| Semgrep | 7 trên 13 finding = 1 khóa viết cứng; một finding báo sai dòng | Gộp theo nguyên nhân gốc, mở code ra xem |
| ZAP baseline | 0 cảnh báo A01 trong khi cả 5 lỗi đều khai thác được | Checkpoint có đăng nhập |
| AI | 4/6 lượt nói gọi HTTP tới localhost "an toàn" một cách tuyệt đối; cả 5 lượt có ghi mã OWASP đều ghép sai ít nhất một CWE | Nhãn tham chiếu đã duyệt; tra lại mã |

<!-- Nguồn: User_Guide §5 dòng 3, 4, 8 (9 dòng; bắt buộc theo T09 brief); dòng ZAP lấy từ §4.5.2 (Hương) -->

---

## 13. Video demo → Demo trực tiếp → Hoạt động

- **Video demo (5–8 phút, thuyết minh tiếng Anh):** Semgrep (An), ZAP (Hương), Claude AI triage (Ngọc). **YouTube (7:23):** <https://www.youtube.com/watch?v=3zcaJJuI9Fg>. Danh sách clip: `demo/Demo_Videos.md`.
- **Demo trực tiếp:** Terminal và IDE thật trên EShop (không dùng slide): 1 tính năng truyền thống + 1 tính năng AI.
- **Hoạt động: False-Positive Triage Sprint**, 5 phút trên lớp: 12 thẻ finding Semgrep thật, làm theo danh sách ưu tiên (ít nhất P1, P2), gắn nhãn REAL / FP / NEED MORE INFO kèm lý do một dòng.
- Worksheet: `activity/Activity_Worksheet.md` (bản đầy đủ 25 phút để tự luyện).

<!-- Clip: demo/Kich_ban_quay_video.md. Đáp án: activity/Activity_Answer_Key.md (chỉ người điều phối). -->

---

## 14. Điều cần nhớ, tài liệu tham khảo, nhóm

- **Điều cần nhớ:** (1) Mỗi công cụ chỉ thấy một phần lỗi: SAST đọc code, DAST đánh vào app đang chạy, không công cụ nào biết luật nghiệp vụ. (2) Chi phí chính là triage, không phải quét. (3) AI triage nhanh, nhưng mọi khẳng định đều phải kiểm chứng thật.
- **Tài liệu:** OWASP Top 10:2025; NIST SP 500-297; NVD; bài báo ở User_Guide §7.1 (đều CORE A hoặc A\*).
- **Nhóm:** Bảng đóng góp ở User_Guide Phụ lục B; lịch sử commit ở `admin/seminar/Lan2/`.
- **Khai báo AI:** Có dùng Claude, ChatGPT, Gemini; mọi output đều được thành viên nhóm duyệt (User_Guide Phụ lục A).

**Q&A**

<!-- Tổng kết + hỏi đáp, ~2 phút -->
